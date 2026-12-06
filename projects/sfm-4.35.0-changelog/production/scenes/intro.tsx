import {Layout, Line, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {
  all,
  chain,
  createRef,
  createSignal,
  easeOutCubic,
  easeOutExpo,
  sequence,
  waitFor,
} from '@motion-canvas/core';
import {COLORS, FONTS, createBackdrop, createPill} from '../theme';
import timing from '../timing.json';

export default makeScene2D(function* (view) {
  const badgeRef = createRef<Rect>();
  const titleRef = createRef<Txt>();
  const versionRef = createRef<Rect>();
  const subtitleRef = createRef<Txt>();
  const dividerRef = createRef<Line>();
  const statsRowRef = createRef<Layout>();
  const agendaRef = createRef<Layout>();

  const targetCount = createSignal(0);
  const junitCount = createSignal(0);
  const gametestCount = createSignal(0);

  const statCardRefs = [createRef<Rect>(), createRef<Rect>(), createRef<Rect>()];
  const agendaItems = [
    {tag: '#610', label: 'Energy Progress', color: COLORS.cyan},
    {tag: '#620', label: 'Tunnel Relay', color: COLORS.violet},
    {tag: '#621', label: 'Recipe Namespace', color: COLORS.amber},
    {tag: '#583', label: 'Buffer Loot Fix', color: COLORS.emerald},
    {tag: '#493', label: 'Label Gun Chat', color: COLORS.cyan},
    {tag: '#563/#627', label: 'FR & PT-BR', color: COLORS.emerald},
  ];

  view.add(
    <>
      {createBackdrop()}

      {/* Subtle center hero wash */}
      <Rect
        width={1360}
        height={320}
        y={-190}
        radius={160}
        fill={'rgba(245, 158, 11, 0.028)'}
      />

      {/* Top release eyebrow */}
      <Rect
        ref={badgeRef}
        layout
        y={-350}
        padding={[10, 24]}
        radius={999}
        fill={COLORS.amberSoft}
        stroke={COLORS.amberBorder}
        lineWidth={1.5}
        gap={12}
        alignItems={'center'}
        opacity={0}
      >
        <Rect width={10} height={10} radius={5} fill={COLORS.amber} />
        <Txt
          text={'RELEASE CHANGELOG  ·  VERIFIED EVIDENCE SUMMARY'}
          fontFamily={FONTS.mono}
          fontSize={18}
          fontWeight={700}
          letterSpacing={2}
          fill={COLORS.amber}
        />
      </Rect>

      {/* Main title + version badge */}
      <Layout
        layout
        y={-215}
        direction={'row'}
        alignItems={'center'}
        gap={28}
      >
        <Txt
          ref={titleRef}
          text={'Super Factory Manager'}
          fontFamily={FONTS.sans}
          fontSize={86}
          fontWeight={800}
          fill={COLORS.ink}
          opacity={0}
        />
        <Rect
          ref={versionRef}
          layout
          padding={[12, 28]}
          radius={16}
          fill={COLORS.amber}
          shadowBlur={36}
          shadowColor={'rgba(245, 158, 11, 0.35)'}
          opacity={0}
          scale={0.85}
        >
          <Txt
            text={'4.35.0'}
            fontFamily={FONTS.mono}
            fontSize={52}
            fontWeight={800}
            fill={'#090D14'}
          />
        </Rect>
      </Layout>

      {/* Subtitle */}
      <Txt
        ref={subtitleRef}
        y={-110}
        text={
          'Quantized energy reliability, NeoForge tunnelled capability relays, recipe namespace cleanup & localizations'
        }
        fontFamily={FONTS.sans}
        fontSize={28}
        fontWeight={400}
        fill={COLORS.inkMuted}
        opacity={0}
      />

      {/* Accent divider */}
      <Line
        ref={dividerRef}
        points={[
          [-640, -40],
          [640, -40],
        ]}
        stroke={COLORS.borderStrong}
        lineWidth={2}
        end={0}
      />

      {/* 3 verified KPI cards */}
      <Layout
        ref={statsRowRef}
        layout
        y={135}
        width={1560}
        direction={'row'}
        justifyContent={'space-between'}
        gap={32}
      >
        <Rect
          ref={statCardRefs[0]}
          layout
          width={498}
          height={235}
          radius={18}
          fill={COLORS.card}
          stroke={COLORS.cyanBorder}
          lineWidth={2}
          padding={[30, 34]}
          direction={'column'}
          justifyContent={'space-between'}
          alignItems={'start'}
          opacity={0}
          y={28}
        >
          {createPill('RELEASE MATRIX', COLORS.cyan, COLORS.cyanSoft, COLORS.cyanBorder, 15)}
          <Txt
            text={() => `${Math.round(targetCount())} Targets`}
            fontFamily={FONTS.mono}
            fontSize={56}
            fontWeight={800}
            fill={COLORS.ink}
          />
          <Txt
            text={'MC 1.19.2 → 26.1.2  ·  Forge & NeoForge'}
            fontFamily={FONTS.sans}
            fontSize={21}
            fill={COLORS.inkMuted}
          />
        </Rect>

        <Rect
          ref={statCardRefs[1]}
          layout
          width={498}
          height={235}
          radius={18}
          fill={COLORS.card}
          stroke={COLORS.emeraldBorder}
          lineWidth={2}
          padding={[30, 34]}
          direction={'column'}
          justifyContent={'space-between'}
          alignItems={'start'}
          opacity={0}
          y={28}
        >
          {createPill('UNFILTERED JUNIT', COLORS.emerald, COLORS.emeraldSoft, COLORS.emeraldBorder, 15)}
          <Txt
            text={() => `${Math.round(junitCount()).toLocaleString('en-US')} Passed`}
            fontFamily={FONTS.mono}
            fontSize={56}
            fontWeight={800}
            fill={COLORS.emerald}
          />
          <Txt
            text={'159 tests × 10 targets  ·  0 failures'}
            fontFamily={FONTS.sans}
            fontSize={21}
            fill={COLORS.inkMuted}
          />
        </Rect>

        <Rect
          ref={statCardRefs[2]}
          layout
          width={498}
          height={235}
          radius={18}
          fill={COLORS.card}
          stroke={COLORS.amberBorder}
          lineWidth={2}
          padding={[30, 34]}
          direction={'column'}
          justifyContent={'space-between'}
          alignItems={'start'}
          opacity={0}
          y={28}
        >
          {createPill('FULL GAMETEST SWEEP', COLORS.amber, COLORS.amberSoft, COLORS.amberBorder, 15)}
          <Txt
            text={() => `${Math.round(gametestCount()).toLocaleString('en-US')} Passed`}
            fontFamily={FONTS.mono}
            fontSize={56}
            fontWeight={800}
            fill={COLORS.amber}
          />
          <Txt
            text={'Real Forge & NeoForge worlds  ·  0 failures'}
            fontFamily={FONTS.sans}
            fontSize={21}
            fill={COLORS.inkMuted}
          />
        </Rect>
      </Layout>

      {/* Bottom agenda bar */}
      <Layout
        ref={agendaRef}
        layout
        y={380}
        width={1680}
        direction={'row'}
        justifyContent={'center'}
        gap={16}
        opacity={0}
      >
        {agendaItems.map(item => (
          <Rect
            layout
            padding={[12, 20]}
            radius={12}
            fill={COLORS.cardDark}
            stroke={COLORS.border}
            lineWidth={1.5}
            direction={'row'}
            alignItems={'center'}
            gap={10}
          >
            <Txt
              text={item.tag}
              fontFamily={FONTS.mono}
              fontSize={17}
              fontWeight={700}
              fill={item.color}
            />
            <Txt
              text={item.label}
              fontFamily={FONTS.sans}
              fontSize={18}
              fontWeight={600}
              fill={COLORS.inkSoft}
            />
          </Rect>
        ))}
      </Layout>

      {/* Bottom progress hairline (1/6) */}
      <Rect width={1920} height={6} y={537} fill={COLORS.cardDark} />
      <Rect width={320} height={6} x={-800} y={537} fill={COLORS.amber} />
    </>,
  );

  yield* all(
    badgeRef().opacity(1, 0.45, easeOutCubic),
    titleRef().opacity(1, 0.55, easeOutCubic),
    versionRef().opacity(1, 0.55, easeOutCubic),
    versionRef().scale(1, 0.6, easeOutExpo),
  );

  yield* all(
    subtitleRef().opacity(1, 0.5, easeOutCubic),
    dividerRef().end(1, 0.65, easeOutCubic),
  );

  yield* sequence(
    0.14,
    all(
      statCardRefs[0]().opacity(1, 0.45, easeOutCubic),
      statCardRefs[0]().y(0, 0.45, easeOutCubic),
      targetCount(10, 0.9, easeOutExpo),
    ),
    all(
      statCardRefs[1]().opacity(1, 0.45, easeOutCubic),
      statCardRefs[1]().y(0, 0.45, easeOutCubic),
      junitCount(1590, 1.0, easeOutExpo),
    ),
    all(
      statCardRefs[2]().opacity(1, 0.45, easeOutCubic),
      statCardRefs[2]().y(0, 0.45, easeOutCubic),
      gametestCount(2355, 1.0, easeOutExpo),
    ),
  );

  yield* agendaRef().opacity(1, 0.5, easeOutCubic);
  yield* waitFor(timing.chapters.intro.finalWaitSec);
});
