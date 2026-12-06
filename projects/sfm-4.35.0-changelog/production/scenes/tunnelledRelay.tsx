import {Circle, Img, Layout, Line, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {
  all,
  createRef,
  createSignal,
  easeInOutCubic,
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
  createCodeLine,
  createPill,
} from '../theme';
import tunnel03 from '../../.captures/issue620/orbit-03.png';
import tunnel01 from '../../.captures/issue620/orbit-01.png';
import tunnel05 from '../../.captures/issue620/orbit-05.png';
import timing from '../timing.json';

export default makeScene2D(function* (view) {
  const diagCardRef = createRef<Rect>();
  const codeCardRef = createRef<Rect>();
  const mcCardRef = createRef<Rect>();
  const blocksCardRef = createRef<Rect>();

  const farBoxRef = createRef<Rect>();
  const tunnelBoxRef = createRef<Rect>();
  const consumerBoxRef = createRef<Rect>();
  const wave1Ref = createRef<Circle>();
  const wave2Ref = createRef<Circle>();
  const pendingPillRef = createRef<Rect>();
  const refreshedPillRef = createRef<Rect>();

  const img1Ref = createRef<Img>();
  const img2Ref = createRef<Img>();
  const img3Ref = createRef<Img>();

  const farState = createSignal('Provider: Furnace');
  const consumerState = createSignal('Cached: Furnace');
  const angleLabel = createSignal('Orbit 3/8  ·  Tunnelled Cable + Provider');

  const coveredBlocks = [
    'TunnelledCable',
    'TunnelledCableFacade',
    'TunnelledFancyCable',
    'TunnelledFancyCableFacade',
    'TunnelledManager',
  ];

  view.add(
    <>
      {createBackdrop()}
      {createChapterHeader({
        chapterIndex: 3,
        chapterLabel: 'NeoForge 1.20.3 – 26.1.2 Fix',
        issueTag: '#620',
        issueColor: COLORS.violet,
        issueBg: COLORS.violetSoft,
        issueBorder: COLORS.violetBorder,
        title: 'Tunnelled Cable Capability Cache Invalidation',
        subtitle:
          'TunnelledBlockCapabilityRelay forwards far-side NeoForge capability invalidations to consumers watching the tunnel.',
      })}

      <Layout
        layout
        width={1760}
        height={810}
        y={78}
        direction={'row'}
        gap={24}
        alignItems={'start'}
      >
        {/* LEFT COLUMN: Relay Wave Diagram + Code (1040 x 810) */}
        <Layout layout width={1040} height={810} direction={'column'} gap={24}>
          {/* Animated 3-Hop Relay Architecture Card (1040 x 455) */}
          <Rect
            ref={diagCardRef}
            width={1040}
            height={455}
            radius={16}
            fill={COLORS.card}
            stroke={COLORS.violetBorder}
            lineWidth={1.5}
            alignItems={'center'}
            justifyContent={'center'}
            clip
            opacity={0}
          >
            <Rect layout={false} width={1040} height={455}>
            <Txt
              x={-486}
              y={-198}
              offset={[-1, 0]}
              text={'3-HOP CAPABILITY INVALIDATION WAVE  ·  CYCLE-SAFE ACROSS ADJACENT TUNNELS'}
              fontFamily={FONTS.mono}
              fontSize={15}
              fontWeight={700}
              letterSpacing={1.2}
              fill={COLORS.inkMuted}
            />

            {/* Node 1: Far Provider (farPos) */}
            <Rect
              ref={farBoxRef}
              x={-368}
              y={-30}
              width={232}
              height={166}
              radius={14}
              fill={COLORS.cardDark}
              stroke={COLORS.amberBorder}
              lineWidth={2}
            />
            <Txt
              x={-368}
              y={-82}
              text={'FAR PROVIDER'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={800}
              fill={COLORS.amber}
            />
            <Txt
              x={-368}
              y={-48}
              text={'farPos'}
              fontFamily={FONTS.mono}
              fontSize={24}
              fontWeight={700}
              fill={COLORS.ink}
            />
            <Txt
              x={-368}
              y={-8}
              text={() => farState()}
              fontFamily={FONTS.sans}
              fontSize={16}
              fontWeight={600}
              fill={COLORS.inkSoft}
            />
            <Txt
              x={-368}
              y={26}
              text={'Block placed / removed'}
              fontFamily={FONTS.mono}
              fontSize={13}
              fill={COLORS.inkMuted}
            />

            {/* Edge 1 -> 2: registerCapabilityListener */}
            <Line
              points={[
                [-250, -30],
                [-124, -30],
              ]}
              stroke={COLORS.violet}
              lineWidth={3.5}
              endArrow
              arrowSize={13}
            />
            <Txt
              x={-187}
              y={-58}
              text={'1. listener'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={700}
              fill={COLORS.violet}
            />
            <Circle
              ref={wave1Ref}
              x={-250}
              y={-30}
              size={16}
              fill={COLORS.violet}
              shadowBlur={14}
              shadowColor={COLORS.violet}
              opacity={0}
            />

            {/* Node 2: Tunnelled Block Entity + Relay */}
            <Rect
              ref={tunnelBoxRef}
              x={0}
              y={-30}
              width={244}
              height={166}
              radius={14}
              fill={'rgba(167, 139, 250, 0.1)'}
              stroke={COLORS.violetBorder}
              lineWidth={2}
            />
            <Txt
              x={0}
              y={-82}
              text={'TUNNEL BLOCK ENTITY'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={800}
              fill={COLORS.violet}
            />
            <Txt
              x={0}
              y={-48}
              text={'CapabilityRelay'}
              fontFamily={FONTS.mono}
              fontSize={21}
              fontWeight={700}
              fill={COLORS.ink}
            />
            <Txt
              x={0}
              y={-8}
              text={'Strong ref per Direction'}
              fontFamily={FONTS.sans}
              fontSize={15}
              fill={COLORS.inkSoft}
            />
            <Txt
              x={0}
              y={26}
              text={'Defers to LevelTickEvent.Post'}
              fontFamily={FONTS.mono}
              fontSize={12}
              fill={COLORS.cyan}
            />

            {/* Pending queue pill below tunnel */}
            <Rect
              ref={pendingPillRef}
              x={0}
              y={104}
              width={368}
              height={46}
              radius={10}
              fill={COLORS.cyanSoft}
              stroke={COLORS.cyanBorder}
              lineWidth={1.5}
              opacity={0}
              scale={0.85}
            >
              <Txt
                text={'2. PENDING.add(relay) → flushPending(level)'}
                fontFamily={FONTS.mono}
                fontSize={14}
                fontWeight={700}
                fill={COLORS.cyan}
              />
            </Rect>

            {/* Edge 2 -> 3: invalidateCapabilities(pos) */}
            <Line
              points={[
                [124, -30],
                [250, -30],
              ]}
              stroke={COLORS.emerald}
              lineWidth={3.5}
              endArrow
              arrowSize={13}
            />
            <Txt
              x={187}
              y={-58}
              text={'3. invalidate'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={700}
              fill={COLORS.emerald}
            />
            <Circle
              ref={wave2Ref}
              x={124}
              y={-30}
              size={16}
              fill={COLORS.emerald}
              shadowBlur={14}
              shadowColor={COLORS.emerald}
              opacity={0}
            />

            {/* Node 3: Cached Consumer */}
            <Rect
              ref={consumerBoxRef}
              x={368}
              y={-30}
              width={232}
              height={166}
              radius={14}
              fill={COLORS.cardDark}
              stroke={COLORS.borderStrong}
              lineWidth={2}
            />
            <Txt
              x={368}
              y={-82}
              text={'CACHED CONSUMER'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={800}
              fill={COLORS.cyan}
            />
            <Txt
              x={368}
              y={-48}
              text={'BlockCapabilityCache'}
              fontFamily={FONTS.mono}
              fontSize={17}
              fontWeight={700}
              fill={COLORS.ink}
            />
            <Txt
              x={368}
              y={-8}
              text={() => consumerState()}
              fontFamily={FONTS.sans}
              fontSize={17}
              fontWeight={700}
              fill={COLORS.emerald}
            />
            <Txt
              x={368}
              y={26}
              text={'Zero stale null/old handles'}
              fontFamily={FONTS.mono}
              fontSize={13}
              fill={COLORS.inkMuted}
            />

            <Rect
              ref={refreshedPillRef}
              x={368}
              y={104}
              width={232}
              height={46}
              radius={10}
              fill={COLORS.emeraldSoft}
              stroke={COLORS.emeraldBorder}
              lineWidth={1.5}
              opacity={0}
              scale={0.85}
            >
              <Txt
                text={'CACHE REFRESHED ✓'}
                fontFamily={FONTS.mono}
                fontSize={15}
                fontWeight={800}
                fill={COLORS.emerald}
              />
            </Rect>

            {/* Footer explanation */}
            <Txt
              x={0}
              y={184}
              text={
                'Also watches initially absent providers so a cached null invalidates as soon as a block is placed.'
              }
              fontFamily={FONTS.sans}
              fontSize={18}
              fill={COLORS.inkMuted}
            />
            </Rect>
          </Rect>

          {/* Verbatim Code Card (1040 x 331) */}
          <Rect
            ref={codeCardRef}
            layout
            width={1040}
            height={331}
            radius={16}
            fill={COLORS.cardDark}
            stroke={COLORS.borderStrong}
            lineWidth={1.5}
            padding={[20, 24]}
            direction={'column'}
            gap={9}
            opacity={0}
          >
            <Layout
              layout
              width={'100%'}
              direction={'row'}
              justifyContent={'space-between'}
              alignItems={'center'}
            >
              <Txt
                text={'TunnelledBlockCapabilityRelay.java  ·  new 83-LOC class'}
                fontFamily={FONTS.mono}
                fontSize={16}
                fontWeight={700}
                fill={COLORS.violet}
              />
              {createPill('MC 1.20.3 – 26.1.2 NEOFORGE', COLORS.violet, COLORS.violetSoft, COLORS.violetBorder, 13)}
            </Layout>

            <Layout layout width={'100%'} direction={'column'} gap={3}>
              {createCodeLine('+', 'BlockPos farPos = tunnel.getBlockPos().relative(side.getOpposite());', 'add', 15)}
              {createCodeLine('+', 'level.registerCapabilityListener(farPos, () -> {', 'add', 15)}
              {createCodeLine('+', '    PENDING.computeIfAbsent(level, k -> new LinkedHashSet<>()).add(this);', 'add', 15)}
              {createCodeLine('+', '    return true; // defer query/invalidation out of callback', 'add', 15)}
              {createCodeLine('+', '});', 'add', 15)}
              {createCodeLine(' ', '// @SFMSubscribeEvent LevelTickEvent.Post → visited.add(pos) → invalidateCapabilities(pos)', 'comment', 14)}
            </Layout>
          </Rect>
        </Layout>

        {/* RIGHT COLUMN: Real Minecraft 1.21.1 Tunnelled Capture + 5 Covered Blocks */}
        <Layout layout width={696} height={810} direction={'column'} gap={24}>
          <Rect
            ref={mcCardRef}
            layout
            width={696}
            height={518}
            radius={16}
            fill={COLORS.card}
            stroke={COLORS.emeraldBorder}
            lineWidth={2}
            padding={[20, 22]}
            direction={'column'}
            gap={14}
            opacity={0}
          >
            <Layout
              layout
              width={'100%'}
              direction={'row'}
              justifyContent={'space-between'}
              alignItems={'center'}
            >
              <Layout layout direction={'row'} alignItems={'center'} gap={10}>
                <Rect width={10} height={10} radius={5} fill={COLORS.emerald} />
                <Txt
                  text={'REAL MINECRAFT 1.21.1 GAMETEST'}
                  fontFamily={FONTS.mono}
                  fontSize={15}
                  fontWeight={700}
                  fill={COLORS.ink}
                />
              </Layout>
              {createPill('PASS', COLORS.emerald, COLORS.emeraldSoft, COLORS.emeraldBorder, 14)}
            </Layout>

            <Rect
              width={652}
              height={376}
              radius={12}
              fill={'#000000'}
              stroke={COLORS.borderStrong}
              lineWidth={1.5}
              alignItems={'center'}
              justifyContent={'center'}
              clip
            >
              <Rect layout={false} width={652} height={376}>
                <Img ref={img1Ref} src={tunnel03} width={760} height={428} y={-20} opacity={1} />
                <Img ref={img2Ref} src={tunnel01} width={760} height={428} y={-20} opacity={0} />
                <Img ref={img3Ref} src={tunnel05} width={760} height={428} y={-20} opacity={0} />
                <Rect
                  x={-162}
                  y={154}
                  width={304}
                  height={34}
                  radius={8}
                  fill={'rgba(9, 13, 20, 0.86)'}
                  stroke={COLORS.border}
                  lineWidth={1}
                >
                  <Txt
                    text={() => angleLabel()}
                    fontFamily={FONTS.mono}
                    fontSize={13}
                    fontWeight={600}
                    fill={COLORS.inkSoft}
                  />
                </Rect>
              </Rect>
            </Rect>

            <Layout layout width={'100%'} direction={'column'} gap={4} alignItems={'start'}>
              <Txt
                text={'sfm:tunnelled_cable_cached_provider_appearance_removal_replacement'}
                fontFamily={FONTS.mono}
                fontSize={13}
                fontWeight={700}
                fill={COLORS.violet}
              />
              <Txt
                text={'Tests cached null → placement → removal → replacement across tunnelled cable'}
                fontFamily={FONTS.sans}
                fontSize={15}
                fill={COLORS.inkMuted}
              />
            </Layout>
          </Rect>

          {/* 5 Covered Block Entities */}
          <Rect
            ref={blocksCardRef}
            layout
            width={696}
            height={268}
            radius={16}
            fill={COLORS.card}
            stroke={COLORS.border}
            lineWidth={1.5}
            padding={[22, 24]}
            direction={'column'}
            justifyContent={'space-between'}
            opacity={0}
          >
            <Layout
              layout
              width={'100%'}
              direction={'row'}
              justifyContent={'space-between'}
              alignItems={'center'}
            >
              <Txt
                text={'ALL 5 TUNNELLED BLOCK ENTITIES WIRED'}
                fontFamily={FONTS.mono}
                fontSize={15}
                fontWeight={700}
                letterSpacing={1.1}
                fill={COLORS.inkMuted}
              />
              {createPill('5 / 5', COLORS.violet, COLORS.violetSoft, COLORS.violetBorder, 13)}
            </Layout>

            <Layout layout width={'100%'} direction={'row'} wrap={'wrap'} gap={12}>
              {coveredBlocks.map(block => (
                <Rect
                  layout
                  padding={[10, 16]}
                  radius={10}
                  fill={COLORS.cardDark}
                  stroke={COLORS.violetBorder}
                  lineWidth={1.5}
                >
                  <Txt
                    text={block}
                    fontFamily={FONTS.mono}
                    fontSize={16}
                    fontWeight={600}
                    fill={COLORS.inkSoft}
                  />
                </Rect>
              ))}
            </Layout>

            <Txt
              text={'LevelEvent.Unload clears pending entries — zero cross-world memory leaks.'}
              fontFamily={FONTS.sans}
              fontSize={16}
              fill={COLORS.inkMuted}
            />
          </Rect>
        </Layout>
      </Layout>
    </>,
  );

  yield* all(
    diagCardRef().opacity(1, 0.55, easeOutCubic),
    mcCardRef().opacity(1, 0.65, easeOutCubic),
  );
  yield* all(
    codeCardRef().opacity(1, 0.55, easeOutCubic),
    blocksCardRef().opacity(1, 0.55, easeOutCubic),
  );

  yield* waitFor(0.7);

  // Provider block replaced at farPos!
  farState('Provider: Replaced → Barrel!');
  yield* all(
    farBoxRef().stroke(COLORS.crimson, 0.35),
    wave1Ref().opacity(1, 0.15),
    wave1Ref().x(-124, 0.75, easeInOutCubic),
    img2Ref().opacity(1, 0.85, easeInOutCubic),
  );
  angleLabel('Orbit 1/8  ·  Top-Down Pass Beacon');
  yield* wave1Ref().opacity(0, 0.2);

  // Queued into PENDING -> flushed on LevelTickEvent.Post
  yield* all(
    pendingPillRef().opacity(1, 0.35, easeOutCubic),
    pendingPillRef().scale(1, 0.4, easeOutExpo),
  );
  yield* waitFor(0.5);

  // Wave 2 invalidates consumer cache
  yield* all(
    wave2Ref().opacity(1, 0.15),
    wave2Ref().x(250, 0.75, easeInOutCubic),
  );
  consumerState('Cached: Barrel (Live!)');
  yield* all(
    wave2Ref().opacity(0, 0.2),
    consumerBoxRef().stroke(COLORS.emerald, 0.35),
    refreshedPillRef().opacity(1, 0.35, easeOutCubic),
    refreshedPillRef().scale(1, 0.4, easeOutExpo),
    img3Ref().opacity(1, 0.85, easeInOutCubic),
  );
  angleLabel('Orbit 5/8  ·  Furnace & Cable Angle');

  yield* waitFor(timing.chapters.tunnelledRelay.finalWaitSec);
});
