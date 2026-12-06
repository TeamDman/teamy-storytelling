import {Circle, Layout, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {
  all,
  createRef,
  createSignal,
  easeInOutCubic,
  easeOutCubic,
  easeOutExpo,
  waitFor,
} from '@motion-canvas/core';
import {
  COLORS,
  FONTS,
  createBackdrop,
  createChapterHeader,
  createPill,
} from '../theme';
import timing from '../timing.json';

export default makeScene2D(function* (view) {
  const leftCardRef = createRef<Rect>();
  const rightCardRef = createRef<Rect>();

  const toggleTrackRef = createRef<Rect>();
  const toggleKnobRef = createRef<Circle>();
  const chatToastRef = createRef<Rect>();
  const quietNoteRef = createRef<Rect>();

  const toggleLabel = createSignal('true (Default)');
  const frCount = createSignal(0);
  const ptCount = createSignal(259);

  view.add(
    <>
      {createBackdrop()}
      {createChapterHeader({
        chapterIndex: 5,
        chapterLabel: 'Client UX & Community Translations',
        issueTag: '#493 / #563 / #627',
        issueColor: COLORS.emerald,
        issueBg: COLORS.emeraldSoft,
        issueBorder: COLORS.emeraldBorder,
        title: 'Label Gun Chat Option & French / PT-BR Localizations',
        subtitle:
          'New client config to quiet Label Gun push/pull confirmations, plus full French translation and Brazilian Portuguese updates.',
      })}

      <Layout
        layout
        width={1760}
        height={810}
        y={78}
        direction={'row'}
        gap={28}
        alignItems={'start'}
      >
        {/* LEFT CARD: #493 Label Gun Push/Pull Chat Option (866 x 810) */}
        <Rect
          ref={leftCardRef}
          layout
          width={866}
          height={810}
          radius={18}
          fill={COLORS.card}
          stroke={COLORS.cyanBorder}
          lineWidth={2}
          padding={[30, 34]}
          direction={'column'}
          justifyContent={'space-between'}
          opacity={0}
        >
          <Layout layout width={'100%'} direction={'column'} gap={10} alignItems={'start'}>
            {createPill('#493  ·  SFMClientConfig', COLORS.cyan, COLORS.cyanSoft, COLORS.cyanBorder, 14)}
            <Txt
              text={'Configurable Label Gun Push/Pull Chat'}
              fontFamily={FONTS.sans}
              fontSize={32}
              fontWeight={700}
              fill={COLORS.ink}
            />
            <Txt
              text={
                'Keep confirmations enabled by default, or set false in your client config to silence repeated chat spam during big factory builds.'
              }
              fontFamily={FONTS.sans}
              fontSize={19}
              fill={COLORS.inkMuted}
              textWrap
              width={796}
            />
          </Layout>

          {/* Config Key + Interactive Switch Visualization */}
          <Rect
            width={798}
            height={146}
            radius={14}
            fill={COLORS.cardDark}
            stroke={COLORS.borderStrong}
            lineWidth={1.5}
            alignItems={'center'}
            justifyContent={'center'}
          >
            <Rect layout={false} width={798} height={146}>
            <Txt
              x={-370}
              y={-36}
              offset={[-1, 0]}
              text={'sfm-client.toml'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={700}
              fill={COLORS.inkMuted}
            />
            <Txt
              x={-370}
              y={2}
              offset={[-1, 0]}
              text={'showLabelGunPushPullMessages'}
              fontFamily={FONTS.mono}
              fontSize={22}
              fontWeight={700}
              fill={COLORS.cyan}
            />
            <Txt
              x={-370}
              y={38}
              offset={[-1, 0]}
              text={() => `Value: ${toggleLabel()}`}
              fontFamily={FONTS.mono}
              fontSize={17}
              fontWeight={600}
              fill={COLORS.inkSoft}
            />

            {/* Animated Toggle Switch */}
            <Rect
              ref={toggleTrackRef}
              x={318}
              y={4}
              width={92}
              height={48}
              radius={24}
              fill={COLORS.emerald}
              stroke={COLORS.emeraldBorder}
              lineWidth={2}
            />
            <Circle
              ref={toggleKnobRef}
              x={340}
              y={4}
              size={36}
              fill={COLORS.ink}
            />
            </Rect>
          </Rect>

          {/* Simulated Minecraft Chat Area */}
          <Rect
            width={798}
            height={230}
            radius={14}
            fill={'#0A0E14'}
            stroke={COLORS.border}
            lineWidth={1.5}
            alignItems={'center'}
            justifyContent={'center'}
            clip
          >
            <Rect layout={false} width={798} height={230}>
            <Txt
              x={-370}
              y={-82}
              offset={[-1, 0]}
              text={'MINECRAFT CLIENT CHAT PREVIEW'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={700}
              letterSpacing={1.2}
              fill={COLORS.inkDim}
            />

            {/* Chat message toast when true */}
            <Rect
              ref={chatToastRef}
              x={0}
              y={14}
              width={740}
              height={104}
              radius={10}
              fill={'rgba(15, 23, 36, 0.95)'}
              stroke={COLORS.cyanBorder}
              lineWidth={1.5}
              opacity={1}
            >
              <Txt
                x={-344}
                y={-18}
                offset={[-1, 0]}
                text={'[SFM] Pushed labels to Factory Manager'}
                fontFamily={FONTS.mono}
                fontSize={19}
                fontWeight={700}
                fill={COLORS.ink}
              />
              <Txt
                x={-344}
                y={18}
                offset={[-1, 0]}
                text={'Hold Ctrl + Right-Click to pull labels back from a manager.'}
                fontFamily={FONTS.mono}
                fontSize={15}
                fill={COLORS.inkMuted}
              />
            </Rect>

            {/* Quiet confirmation state when false */}
            <Rect
              ref={quietNoteRef}
              x={0}
              y={14}
              width={740}
              height={104}
              radius={10}
              fill={COLORS.emeraldSoft}
              stroke={COLORS.emeraldBorder}
              lineWidth={1.5}
              opacity={0}
            >
              <Txt
                x={0}
                y={-14}
                text={'Silent Mode Active — No Push/Pull Chat Messages'}
                fontFamily={FONTS.sans}
                fontSize={22}
                fontWeight={700}
                fill={'#86EFAC'}
              />
              <Txt
                x={0}
                y={20}
                text={'Checked in ClientLabelGunResponseChatHelper.handle()'}
                fontFamily={FONTS.mono}
                fontSize={15}
                fill={COLORS.inkSoft}
              />
            </Rect>
            </Rect>
          </Rect>

          <Txt
            text={'Applies across all 10 Minecraft targets (1.19.2 – 26.1.2) · Client-only preference.'}
            fontFamily={FONTS.sans}
            fontSize={17}
            fill={COLORS.inkMuted}
          />
        </Rect>

        {/* RIGHT CARD: #563 French & #627 PT-BR Localizations (866 x 810) */}
        <Rect
          ref={rightCardRef}
          layout
          width={866}
          height={810}
          radius={18}
          fill={COLORS.card}
          stroke={COLORS.emeraldBorder}
          lineWidth={2}
          padding={[30, 34]}
          direction={'column'}
          justifyContent={'space-between'}
          opacity={0}
        >
          <Layout layout width={'100%'} direction={'column'} gap={10} alignItems={'start'}>
            {createPill('#563 & #627  ·  LOCALIZATION', COLORS.emerald, COLORS.emeraldSoft, COLORS.emeraldBorder, 14)}
            <Txt
              text={'Expanded Community Translations'}
              fontFamily={FONTS.sans}
              fontSize={32}
              fontWeight={700}
              fill={COLORS.ink}
            />
            <Txt
              text={'Shipped in every 4.35.0 release JAR across all 10 supported Minecraft versions.'}
              fontFamily={FONTS.sans}
              fontSize={19}
              fill={COLORS.inkMuted}
            />
          </Layout>

          {/* French (fr_fr.json) block */}
          <Rect
            layout
            width={'100%'}
            padding={[22, 26]}
            radius={14}
            fill={COLORS.cardDark}
            stroke={COLORS.cyanBorder}
            lineWidth={1.5}
            direction={'column'}
            gap={14}
          >
            <Layout
              layout
              width={'100%'}
              direction={'row'}
              justifyContent={'space-between'}
              alignItems={'center'}
            >
              <Layout layout direction={'row'} alignItems={'center'} gap={12}>
                {createPill('NEW  ·  #563', COLORS.cyan, COLORS.cyanSoft, COLORS.cyanBorder, 13)}
                <Txt
                  text={'French  (fr_fr.json)'}
                  fontFamily={FONTS.sans}
                  fontSize={24}
                  fontWeight={700}
                  fill={COLORS.ink}
                />
              </Layout>
              <Txt
                text={() => `${Math.round(frCount())} / 277 entries`}
                fontFamily={FONTS.mono}
                fontSize={19}
                fontWeight={700}
                fill={COLORS.cyan}
              />
            </Layout>

            {/* Animated coverage bar */}
            <Rect width={746} height={14} radius={7} fill={'#162235'} alignItems={'center'} justifyContent={'center'}>
              <Rect layout={false} width={746} height={14}>
                <Rect
                  x={() => -373 + (746 * (frCount() / 277)) / 2}
                  width={() => Math.max(8, 746 * (frCount() / 277))}
                  height={14}
                  radius={7}
                  fill={COLORS.cyan}
                />
              </Rect>
            </Rect>

            <Layout layout width={'100%'} direction={'column'} gap={6} alignItems={'start'}>
              <Txt
                text={'block.sfm.manager  →  "Gestionnaire d\'usine"'}
                fontFamily={FONTS.mono}
                fontSize={16}
                fill={COLORS.inkSoft}
              />
              <Txt
                text={'block.sfm.cable    →  "Câble d\'inventaire"'}
                fontFamily={FONTS.mono}
                fontSize={16}
                fill={COLORS.inkSoft}
              />
              <Txt
                text={'block.sfm.buffer   →  "Tampon de ressources"'}
                fontFamily={FONTS.mono}
                fontSize={16}
                fill={COLORS.inkSoft}
              />
            </Layout>
          </Rect>

          {/* Brazilian Portuguese (pt_br.json) block */}
          <Rect
            layout
            width={'100%'}
            padding={[22, 26]}
            radius={14}
            fill={COLORS.cardDark}
            stroke={COLORS.emeraldBorder}
            lineWidth={1.5}
            direction={'column'}
            gap={14}
          >
            <Layout
              layout
              width={'100%'}
              direction={'row'}
              justifyContent={'space-between'}
              alignItems={'center'}
            >
              <Layout layout direction={'row'} alignItems={'center'} gap={12}>
                {createPill('UPDATED  ·  #627', COLORS.emerald, COLORS.emeraldSoft, COLORS.emeraldBorder, 13)}
                <Txt
                  text={'Portuguese (pt_br.json)'}
                  fontFamily={FONTS.sans}
                  fontSize={24}
                  fontWeight={700}
                  fill={COLORS.ink}
                />
              </Layout>
              <Txt
                text={() => `259 → ${Math.round(ptCount())} (+23)`}
                fontFamily={FONTS.mono}
                fontSize={19}
                fontWeight={700}
                fill={COLORS.emerald}
              />
            </Layout>

            <Rect width={746} height={14} radius={7} fill={'#10291B'} alignItems={'center'} justifyContent={'center'}>
              <Rect layout={false} width={746} height={14}>
                <Rect
                  x={() => -373 + (746 * Math.min(1, ptCount() / 282)) / 2}
                  width={() => Math.max(8, 746 * Math.min(1, ptCount() / 282))}
                  height={14}
                  radius={7}
                  fill={COLORS.emerald}
                />
              </Rect>
            </Rect>

            <Layout layout width={'100%'} direction={'column'} gap={6} alignItems={'start'}>
              <Txt
                text={'block.sfm.manager            →  "Gerenciador de Fábrica"'}
                fontFamily={FONTS.mono}
                fontSize={16}
                fill={COLORS.inkSoft}
              />
              <Txt
                text={'item.sfm.labelgun            →  "Pistola de Rótulos"'}
                fontFamily={FONTS.mono}
                fontSize={16}
                fill={COLORS.inkSoft}
              />
              <Txt
                text={'block.sfm.tunnelled_manager  →  "Gerenciador de Fábrica com Túnel"'}
                fontFamily={FONTS.mono}
                fontSize={15}
                fill={COLORS.inkSoft}
              />
            </Layout>
          </Rect>

          <Txt
            text={'Thank you to SFM’s localization contributors for keeping translations up to date!'}
            fontFamily={FONTS.sans}
            fontSize={17}
            fill={COLORS.inkMuted}
          />
        </Rect>
      </Layout>
    </>,
  );

  yield* all(
    leftCardRef().opacity(1, 0.55, easeOutCubic),
    rightCardRef().opacity(1, 0.65, easeOutCubic),
  );

  yield* all(
    frCount(276, 1.1, easeOutExpo),
    ptCount(282, 1.1, easeOutExpo),
  );

  yield* waitFor(1.6);

  // Flip showLabelGunPushPullMessages toggle from true -> false!
  yield* all(
    toggleKnobRef().x(296, 0.5, easeInOutCubic),
    toggleTrackRef().fill('#334155', 0.5),
    toggleTrackRef().stroke(COLORS.borderStrong, 0.5),
    chatToastRef().opacity(0, 0.45, easeOutCubic),
    quietNoteRef().opacity(1, 0.55, easeOutCubic),
  );
  toggleLabel('false (Silent Mode)');

  yield* waitFor(timing.chapters.uxAndLocalization.finalWaitSec);
});
