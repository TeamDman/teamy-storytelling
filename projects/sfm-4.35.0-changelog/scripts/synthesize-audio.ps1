param(
    [string]$ProjectDir = (Split-Path -Parent $PSScriptRoot),
    [string]$MusicTrack = 'D:\OneDrive\Music\Free to use\SuloSounds_Xmas_MusicPack_2022\chill-electric-background.wav',
    [string]$AltMusicTrack = 'D:\OneDrive\Music\Free to use\SuloSounds_Xmas_MusicPack_2022\space-elevator-background-loop.wav'
)

$ErrorActionPreference = 'Stop'

$scriptPath = Join-Path $ProjectDir 'production\script.json'
$timingPath = Join-Path $ProjectDir 'production\timing.json'
$audioRoot = Join-Path $ProjectDir '.captures\audio'
New-Item -ItemType Directory -Force -Path $audioRoot | Out-Null

$spec = Get-Content -Raw -LiteralPath $scriptPath | ConvertFrom-Json
$leadIn = [double]$spec.leadInSec
$tailPad = [double]$spec.tailPadSec

$voices = @(
    @{ id = 'glados-p2'; kind = 'teamy-tts'; voice = 'p2'; speed = '1.05'; label = 'GLaDOS Portal 2 (teamy-tts CUDA)' },
    @{ id = 'glados-p1'; kind = 'teamy-tts'; voice = 'p1'; speed = '1.05'; label = 'GLaDOS Portal 1 (teamy-tts CUDA)' },
    @{ id = 'narrator-mark'; kind = 'sapi'; voice = 'Microsoft Mark'; rate = 1; label = 'Microsoft Mark (Windows OneCore)' },
    @{ id = 'narrator-zira'; kind = 'sapi'; voice = 'Microsoft Zira'; rate = 1; label = 'Microsoft Zira (Windows OneCore)' }
)

Add-Type -AssemblyName System.Speech

function Get-WavDuration([string]$path) {
    $raw = ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $path
    if (-not $raw) { throw "ffprobe failed for $path" }
    return [double]::Parse($raw.Trim(), [System.Globalization.CultureInfo]::InvariantCulture)
}

$durationsByChapter = @{}
foreach ($ch in $spec.chapters) {
    $durationsByChapter[$ch.id] = @{}
}

foreach ($v in $voices) {
    $vDir = Join-Path $audioRoot $v.id
    New-Item -ItemType Directory -Force -Path $vDir | Out-Null
    Write-Output ("=== Synthesizing voice: {0} ({1}) ===" -f $v.id, $v.label)

    if ($v.kind -eq 'sapi') {
        $synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
        $synth.SelectVoice($v.voice)
        $synth.Rate = [int]$v.rate
        $synth.Volume = 100
    }

    $idx = 1
    foreach ($ch in $spec.chapters) {
        $rawWav = Join-Path $vDir ("{0:D2}_{1}_raw.wav" -f $idx, $ch.id)
        $cleanWav = Join-Path $vDir ("{0:D2}_{1}.wav" -f $idx, $ch.id)

        if ($v.kind -eq 'teamy-tts') {
            & teamy-tts write --voice $v.voice --speed $v.speed --output $rawWav $ch.text 2>&1 | Out-Null
            if ($LASTEXITCODE -ne 0 -or -not (Test-Path $rawWav)) {
                throw "teamy-tts failed for $($v.id) / $($ch.id)"
            }
        } elseif ($v.kind -eq 'sapi') {
            $synth.SetOutputToWaveFile($rawWav)
            $synth.Speak($ch.text)
            $synth.SetOutputToNull()
        }

        # Resample uniformly to 48 kHz stereo, trim leading/trailing dead silence gently, and normalize voice clarity (-16 LUFS)
        $af = "silenceremove=start_periods=1:start_duration=0.02:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_duration=0.02:start_threshold=-50dB,areverse,highpass=f=75,acompressor=threshold=-20dB:ratio=2.5:attack=10:release=120,loudnorm=I=-16:TP=-1.5:LRA=7"
        & ffmpeg -y -loglevel error -i $rawWav -af $af -ar 48000 -ac 2 -c:a pcm_s16le $cleanWav
        if ($LASTEXITCODE -ne 0) {
            throw "ffmpeg normalize failed for $rawWav"
        }

        $dur = Get-WavDuration $cleanWav
        $durationsByChapter[$ch.id][$v.id] = [math]::Round($dur, 3)
        Write-Output ("  [{0}] {1,-18} -> {2:N2}s" -f $v.id, $ch.id, $dur)
        $idx++
    }

    if ($v.kind -eq 'sapi') {
        $synth.Dispose()
    }
}

# Build unified chapter timeline so every voice candidate aligns cleanly to exact scene boundaries!
$timingChapters = @{}
$cursor = 0.0
foreach ($ch in $spec.chapters) {
    $maxVoiceDur = ($durationsByChapter[$ch.id].Values | Measure-Object -Maximum).Maximum
    $targetDur = [math]::Max([double]$ch.minDurationSec, [math]::Ceiling(($leadIn + $maxVoiceDur + $tailPad) * 10.0) / 10.0)
    $finalWait = [math]::Round([math]::Max(0.8, $targetDur - [double]$ch.animationSec), 3)
    $timingChapters[$ch.id] = [ordered]@{
        startSec = [math]::Round($cursor, 3)
        durationSec = [math]::Round($targetDur, 3)
        animationSec = [double]$ch.animationSec
        finalWaitSec = $finalWait
        voiceDurations = $durationsByChapter[$ch.id]
    }
    $cursor += $targetDur
}

$timingDoc = [ordered]@{
    generatedAt = (Get-Date).ToString('o')
    leadInSec = $leadIn
    tailPadSec = $tailPad
    totalDurationSec = [math]::Round($cursor, 3)
    chapters = $timingChapters
}

$timingDoc | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath $timingPath -Encoding utf8
Write-Output ("=== Wrote {0} (total={1:N2}s) ===" -f $timingPath, $cursor)

# Assemble continuous full-length voice tracks & ducked music mixes for each voice candidate
function Build-VoiceTrack([string]$voiceId, [string]$outVoiceWav) {
    $inputs = @()
    $filterParts = @()
    $mixInputs = @()
    $idx = 0
    $chNum = 1
    foreach ($ch in $spec.chapters) {
        $wavPath = Join-Path $audioRoot ("$voiceId\{0:D2}_{1}.wav" -f $chNum, $ch.id)
        $delayMs = [int][math]::Round(($timingChapters[$ch.id].startSec + $leadIn) * 1000.0)
        $inputs += @('-i', $wavPath)
        $filterParts += ("[{0}:a]adelay={1}|{1}[v{0}]" -f $idx, $delayMs)
        $mixInputs += ("[v{0}]" -f $idx)
        $idx++
        $chNum++
    }
    $totalSec = [string]::Format([System.Globalization.CultureInfo]::InvariantCulture, "{0:F3}", $cursor)
    $filter = ($filterParts -join ';') + ";" + ($mixInputs -join '') + "amix=inputs=$($idx):duration=longest:dropout_transition=0:normalize=0,apad=whole_dur=$totalSec,atrim=0:$totalSec[out]"
    $args = @('-y', '-loglevel', 'error') + $inputs + @('-filter_complex', $filter, '-map', '[out]', '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', $outVoiceWav)
    & ffmpeg @args
    if ($LASTEXITCODE -ne 0) { throw "Failed building continuous voice track for $voiceId" }
}

function Build-MixedAudio([string]$voiceWav, [string]$musicPath, [string]$outMixedWav, [double]$musicGainDb = -17.5) {
    $totalSec = [string]::Format([System.Globalization.CultureInfo]::InvariantCulture, "{0:F3}", $cursor)
    $fadeOutStart = [string]::Format([System.Globalization.CultureInfo]::InvariantCulture, "{0:F3}", ([math]::Max(0.5, $cursor - 2.4)))
    $gainStr = [string]::Format([System.Globalization.CultureInfo]::InvariantCulture, "{0:F1}dB", $musicGainDb)

    # Loop music cleanly if shorter than video, carve subtle vocal-presence dip around 1.8 kHz,
    # fade in/out smoothly, and sidechain-duck gently whenever voice speaks!
    $filter = @(
        "[0:a]asplit=2[v_main][v_sc]",
        "[1:a]aresample=48000,aformat=channel_layouts=stereo,aloop=loop=-1:size=2e+09,atrim=0:${totalSec},asetpts=N/SR/TB,equalizer=f=1800:t=q:w=1.2:g=-3.5,volume=${gainStr},afade=t=in:st=0:d=1.2,afade=t=out:st=${fadeOutStart}:d=2.4[m_bed]",
        "[m_bed][v_sc]sidechaincompress=threshold=0.025:ratio=4.5:attack=45:release=380:makeup=1[m_ducked]",
        "[v_main][m_ducked]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.92:attack=5:release=50[out]"
    ) -join ';'

    & ffmpeg -y -loglevel error -i $voiceWav -i $musicPath -filter_complex $filter -map '[out]' -ar 48000 -ac 2 -c:a pcm_s16le $outMixedWav
    if ($LASTEXITCODE -ne 0) { throw "Failed mixing $voiceWav + $musicPath" }
}

foreach ($v in $voices) {
    $voiceTrack = Join-Path $audioRoot ("$($v.id)_voice_full.wav")
    Build-VoiceTrack -voiceId $v.id -outVoiceWav $voiceTrack

    $chosenMusic = if ($v.id -like 'glados*') { $AltMusicTrack } else { $MusicTrack }
    if (-not (Test-Path $chosenMusic)) { $chosenMusic = $MusicTrack }
    $bedDb = if ($chosenMusic -eq $AltMusicTrack) { -19.5 } else { -18.5 }
    $mixedTrack = Join-Path $audioRoot ("$($v.id)_mixed.wav")
    Build-MixedAudio -voiceWav $voiceTrack -musicPath $chosenMusic -outMixedWav $mixedTrack -musicGainDb $bedDb
    Write-Output ("  Mixed: {0} (music={1}, bed={2}dB)" -f $mixedTrack, (Split-Path $chosenMusic -Leaf), $bedDb)

    # Also build a GLaDOS P2 variant with chill-electric-background so user can compare music vibes if desired
    if ($v.id -eq 'glados-p2' -and (Test-Path $MusicTrack) -and $chosenMusic -ne $MusicTrack) {
        $mixedAlt = Join-Path $audioRoot "glados-p2-chill_mixed.wav"
        Build-MixedAudio -voiceWav $voiceTrack -musicPath $MusicTrack -outMixedWav $mixedAlt -musicGainDb -18.0
        Write-Output ("  Mixed: {0} (music={1}, bed=-18.0dB)" -f $mixedAlt, (Split-Path $MusicTrack -Leaf))
    }
}
