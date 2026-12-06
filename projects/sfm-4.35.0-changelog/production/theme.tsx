import {Grid, Layout, Line, Rect, Txt} from '@motion-canvas/2d';
import {Node, SignalValue} from '@motion-canvas/core';

export const COLORS = {
  bg: '#090D14',
  bgAccent: '#0F1622',
  grid: '#162235',
  card: '#111824',
  cardElevated: '#162031',
  cardDark: '#0C121B',
  border: '#24344D',
  borderStrong: '#334B6E',

  ink: '#F1F5F9',
  inkSoft: '#CBD5E1',
  inkMuted: '#94A3B8',
  inkDim: '#64748B',

  amber: '#F59E0B',
  amberSoft: 'rgba(245, 158, 11, 0.16)',
  amberBorder: 'rgba(245, 158, 11, 0.45)',

  cyan: '#38BDF8',
  cyanSoft: 'rgba(56, 189, 248, 0.14)',
  cyanBorder: 'rgba(56, 189, 248, 0.45)',

  emerald: '#22C55E',
  emeraldSoft: 'rgba(34, 197, 94, 0.15)',
  emeraldBorder: 'rgba(34, 197, 94, 0.48)',

  crimson: '#EF4444',
  crimsonSoft: 'rgba(239, 68, 68, 0.16)',
  crimsonBorder: 'rgba(239, 68, 68, 0.48)',

  violet: '#A78BFA',
  violetSoft: 'rgba(167, 139, 250, 0.15)',
  violetBorder: 'rgba(167, 139, 250, 0.45)',
};

export const FONTS = {
  sans: '"Segoe UI", system-ui, sans-serif',
  mono: '"Cascadia Code", "Cascadia Mono", Consolas, monospace',
};

export interface ChapterChromeProps {
  chapterIndex: number;
  totalChapters?: number;
  chapterLabel: string;
  issueTag: string;
  issueColor?: string;
  issueBg?: string;
  issueBorder?: string;
  title: string;
  subtitle: string;
}

export function createBackdrop() {
  return (
    <>
      <Rect width={1920} height={1080} fill={COLORS.bg} />
      <Grid
        width={1920}
        height={1080}
        spacing={64}
        stroke={COLORS.grid}
        lineWidth={1}
        opacity={0.42}
      />
      <Rect
        width={1920}
        height={240}
        y={-420}
        fill={'rgba(56, 189, 248, 0.035)'}
      />
    </>
  );
}

export function createChapterHeader(props: ChapterChromeProps) {
  const total = props.totalChapters ?? 6;
  const accentColor = props.issueColor ?? COLORS.cyan;
  const accentBg = props.issueBg ?? COLORS.cyanSoft;
  const accentBorder = props.issueBorder ?? COLORS.cyanBorder;

  return (
    <>
      {/* Top navigation / telemetry bar */}
      <Rect
        width={1920}
        height={64}
        y={-508}
        fill={'rgba(12, 18, 27, 0.92)'}
        stroke={COLORS.border}
        lineWidth={1}
      >
        <Layout
          layout
          width={1800}
          height={64}
          direction={'row'}
          alignItems={'center'}
          justifyContent={'space-between'}
        >
          <Layout layout direction={'row'} alignItems={'center'} gap={14}>
            <Rect width={12} height={12} radius={3} fill={COLORS.amber} />
            <Txt
              text={'SUPER FACTORY MANAGER'}
              fontFamily={FONTS.mono}
              fontSize={18}
              fontWeight={700}
              letterSpacing={2}
              fill={COLORS.ink}
            />
            <Rect
              padding={[4, 12]}
              radius={6}
              fill={COLORS.amberSoft}
              stroke={COLORS.amberBorder}
              lineWidth={1}
            >
              <Txt
                text={'v4.35.0'}
                fontFamily={FONTS.mono}
                fontSize={16}
                fontWeight={700}
                fill={COLORS.amber}
              />
            </Rect>
          </Layout>

          <Layout layout direction={'row'} alignItems={'center'} gap={16}>
            <Txt
              text={props.chapterLabel.toUpperCase()}
              fontFamily={FONTS.mono}
              fontSize={15}
              fontWeight={600}
              letterSpacing={1.5}
              fill={COLORS.inkMuted}
            />
            <Rect
              padding={[4, 12]}
              radius={6}
              fill={COLORS.cardElevated}
              stroke={COLORS.border}
              lineWidth={1}
            >
              <Txt
                text={`0${props.chapterIndex} / 0${total}`}
                fontFamily={FONTS.mono}
                fontSize={15}
                fontWeight={700}
                fill={COLORS.inkSoft}
              />
            </Rect>
          </Layout>
        </Layout>
      </Rect>

      {/* Chapter title block */}
      <Layout
        layout
        width={1760}
        y={-416}
        direction={'row'}
        alignItems={'center'}
        justifyContent={'space-between'}
      >
        <Layout layout direction={'column'} gap={8} alignItems={'start'}>
          <Layout layout direction={'row'} alignItems={'center'} gap={16}>
            <Rect
              padding={[6, 16]}
              radius={8}
              fill={accentBg}
              stroke={accentBorder}
              lineWidth={1.5}
            >
              <Txt
                text={props.issueTag}
                fontFamily={FONTS.mono}
                fontSize={20}
                fontWeight={700}
                fill={accentColor}
              />
            </Rect>
            <Txt
              text={props.title}
              fontFamily={FONTS.sans}
              fontSize={42}
              fontWeight={700}
              fill={COLORS.ink}
            />
          </Layout>
          <Txt
            text={props.subtitle}
            fontFamily={FONTS.sans}
            fontSize={22}
            fontWeight={400}
            fill={COLORS.inkMuted}
          />
        </Layout>
      </Layout>

      {/* Bottom progress hairline */}
      <Rect width={1920} height={6} y={537} fill={COLORS.cardDark} />
      <Rect
        width={(1920 * props.chapterIndex) / total}
        height={6}
        x={-960 + (1920 * props.chapterIndex) / total / 2}
        y={537}
        fill={accentColor}
      />
    </>
  );
}

export function createPill(
  text: SignalValue<string>,
  color: string,
  bg: string,
  border: string,
  fontSize = 16,
) {
  return (
    <Rect
      layout
      padding={[5, 14]}
      radius={999}
      fill={bg}
      stroke={border}
      lineWidth={1.5}
      alignItems={'center'}
      justifyContent={'center'}
    >
      <Txt
        text={text}
        fontFamily={FONTS.mono}
        fontSize={fontSize}
        fontWeight={700}
        fill={color}
      />
    </Rect>
  );
}

export function createCodeLine(
  prefix: string,
  code: string,
  kind: 'context' | 'del' | 'add' | 'comment' = 'context',
  fontSize = 18,
) {
  const rowBg =
    kind === 'del'
      ? 'rgba(239, 68, 68, 0.16)'
      : kind === 'add'
        ? 'rgba(34, 197, 94, 0.15)'
        : 'rgba(0, 0, 0, 0)';
  const textColor =
    kind === 'del'
      ? '#FCA5A5'
      : kind === 'add'
        ? '#86EFAC'
        : kind === 'comment'
          ? '#7DD3FC'
          : COLORS.inkSoft;
  const prefixColor =
    kind === 'del'
      ? COLORS.crimson
      : kind === 'add'
        ? COLORS.emerald
        : COLORS.inkDim;

  return (
    <Rect
      layout
      width={'100%'}
      padding={[5, 14]}
      radius={6}
      fill={rowBg}
      direction={'row'}
      gap={14}
      alignItems={'center'}
    >
      <Txt
        text={prefix}
        fontFamily={FONTS.mono}
        fontSize={fontSize}
        fontWeight={700}
        fill={prefixColor}
        width={22}
      />
      <Txt
        text={code}
        fontFamily={FONTS.mono}
        fontSize={fontSize}
        fontWeight={kind === 'add' || kind === 'del' ? 600 : 400}
        fill={textColor}
      />
    </Rect>
  );
}
