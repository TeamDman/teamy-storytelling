import {Layout, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {
  all,
  createRef,
  easeOutCubic,
  easeOutExpo,
  sequence,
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

interface TargetRow {
  mc: string;
  loader: 'Forge' | 'NeoForge';
  gametests: number;
  hasTunnelRelay: boolean;
}

const TARGETS: TargetRow[] = [
  {mc: '1.19.2', loader: 'Forge', gametests: 255, hasTunnelRelay: false},
  {mc: '1.19.4', loader: 'Forge', gametests: 226, hasTunnelRelay: false},
  {mc: '1.20', loader: 'Forge', gametests: 226, hasTunnelRelay: false},
  {mc: '1.20.1', loader: 'Forge', gametests: 240, hasTunnelRelay: false},
  {mc: '1.20.2', loader: 'Forge', gametests: 226, hasTunnelRelay: false},
  {mc: '1.20.3', loader: 'NeoForge', gametests: 233, hasTunnelRelay: true},
  {mc: '1.20.4', loader: 'NeoForge', gametests: 233, hasTunnelRelay: true},
  {mc: '1.21.0', loader: 'NeoForge', gametests: 233, hasTunnelRelay: true},
  {mc: '1.21.1', loader: 'NeoForge', gametests: 249, hasTunnelRelay: true},
  {mc: '26.1.2', loader: 'NeoForge', gametests: 234, hasTunnelRelay: true},
];

export default makeScene2D(function* (view) {
  const tileRefs = TARGETS.map(() => createRef<Rect>());
  const footerRef = createRef<Rect>();

  const renderTile = (t: TargetRow, idx: number) => {
    const isNeo = t.loader === 'NeoForge';
    const accent = isNeo ? COLORS.violet : COLORS.cyan;
    const accentSoft = isNeo ? COLORS.violetSoft : COLORS.cyanSoft;
    const accentBorder = isNeo ? COLORS.violetBorder : COLORS.cyanBorder;

    return (
      <Rect
        ref={tileRefs[idx]}
        layout
        width={334}
        height={224}
        radius={16}
        fill={COLORS.card}
        stroke={accentBorder}
        lineWidth={2}
        padding={[22, 24]}
        direction={'column'}
        justifyContent={'space-between'}
        alignItems={'start'}
        opacity={0}
        scale={0.92}
      >
        <Layout
          layout
          width={'100%'}
          direction={'row'}
          justifyContent={'space-between'}
          alignItems={'center'}
        >
          <Txt
            text={`MC ${t.mc}`}
            fontFamily={FONTS.mono}
            fontSize={28}
            fontWeight={800}
            fill={COLORS.ink}
          />
          {createPill(t.loader, accent, accentSoft, accentBorder, 13)}
        </Layout>

        <Layout layout width={'100%'} direction={'column'} gap={6} alignItems={'start'}>
          <Txt
            text={`159 / 159 JUnit`}
            fontFamily={FONTS.mono}
            fontSize={16}
            fontWeight={600}
            fill={COLORS.emerald}
          />
          <Txt
            text={`${t.gametests} / ${t.gametests} GameTests`}
            fontFamily={FONTS.mono}
            fontSize={16}
            fontWeight={700}
            fill={COLORS.inkSoft}
          />
        </Layout>

        <Rect
          layout
          width={'100%'}
          padding={[6, 12]}
          radius={8}
          fill={t.hasTunnelRelay ? COLORS.violetSoft : COLORS.emeraldSoft}
          stroke={t.hasTunnelRelay ? COLORS.violetBorder : COLORS.emeraldBorder}
          lineWidth={1}
          justifyContent={'center'}
        >
          <Txt
            text={t.hasTunnelRelay ? 'All Fixes + #620 Relay' : 'All 6 Universal Changes'}
            fontFamily={FONTS.mono}
            fontSize={13}
            fontWeight={700}
            fill={t.hasTunnelRelay ? COLORS.violet : COLORS.emerald}
          />
        </Rect>
      </Rect>
    );
  };

  view.add(
    <>
      {createBackdrop()}
      {createChapterHeader({
        chapterIndex: 6,
        chapterLabel: 'Verified 10-Target Release Matrix',
        issueTag: 'v4.35.0',
        issueColor: COLORS.amber,
        issueBg: COLORS.amberSoft,
        issueBorder: COLORS.amberBorder,
        title: '10 Minecraft Targets · Zero Test Failures',
        subtitle:
          'Every JAR verified across 1,590 unfiltered JUnit tests and 2,355 headless GameTests before release.',
      })}

      {/* 2 x 5 matrix grid */}
      <Layout
        layout
        width={1760}
        y={10}
        direction={'column'}
        gap={24}
        alignItems={'center'}
      >
        <Layout layout width={1760} direction={'row'} justifyContent={'space-between'}>
          {TARGETS.slice(0, 5).map((t, i) => renderTile(t, i))}
        </Layout>
        <Layout layout width={1760} direction={'row'} justifyContent={'space-between'}>
          {TARGETS.slice(5, 10).map((t, i) => renderTile(t, i + 5))}
        </Layout>
      </Layout>

      {/* Closing summary banner */}
      <Rect
        ref={footerRef}
        layout
        y={395}
        width={1760}
        height={138}
        radius={18}
        fill={COLORS.cardElevated}
        stroke={COLORS.amberBorder}
        lineWidth={2}
        padding={[24, 36]}
        direction={'row'}
        justifyContent={'space-between'}
        alignItems={'center'}
        opacity={0}
      >
        <Layout layout direction={'column'} gap={8} alignItems={'start'}>
          <Layout layout direction={'row'} alignItems={'center'} gap={16}>
            <Txt
              text={'Super Factory Manager 4.35.0'}
              fontFamily={FONTS.sans}
              fontSize={34}
              fontWeight={800}
              fill={COLORS.ink}
            />
            {createPill('MODRINTH · CURSEFORGE · GITHUB', COLORS.amber, COLORS.amberSoft, COLORS.amberBorder, 14)}
          </Layout>
          <Txt
            text={'#610 Energy Progress  ·  #620 Tunnel Relay  ·  #621/#527 Recipes  ·  #583 Loot  ·  #493 Chat  ·  #563/#627 i18n'}
            fontFamily={FONTS.mono}
            fontSize={16}
            fill={COLORS.inkSoft}
          />
        </Layout>

        <Layout layout direction={'column'} gap={4} alignItems={'end'}>
          <Txt
            text={'1,590 JUnit  ·  2,355 GameTests'}
            fontFamily={FONTS.mono}
            fontSize={22}
            fontWeight={800}
            fill={COLORS.emerald}
          />
          <Txt
            text={'Rendered programmatically with SFM Toolchain + Motion Canvas'}
            fontFamily={FONTS.sans}
            fontSize={16}
            fill={COLORS.inkMuted}
          />
        </Layout>
      </Rect>
    </>,
  );

  yield* sequence(
    0.09,
    ...tileRefs.map(ref =>
      all(ref().opacity(1, 0.38, easeOutCubic), ref().scale(1, 0.42, easeOutExpo)),
    ),
  );

  yield* footerRef().opacity(1, 0.55, easeOutCubic);
  yield* waitFor(timing.chapters.outro.finalWaitSec);
});
