import {Circle, Img, Layout, Line, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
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
  createCodeLine,
  createPill,
} from '../theme';
import orbit03 from '../../.captures/issue610/orbit-03.png';
import orbit04 from '../../.captures/issue610/orbit-04.png';
import orbit01 from '../../.captures/issue610/orbit-01.png';
import timing from '../timing.json';

export default makeScene2D(function* (view) {
  const simCardRef = createRef<Rect>();
  const diffCardRef = createRef<Rect>();
  const mcCardRef = createRef<Rect>();
  const metricsCardRef = createRef<Rect>();

  const pulse434Ref = createRef<Circle>();
  const pulse435ARef = createRef<Circle>();
  const pulse435BRef = createRef<Circle>();
  const badge434Ref = createRef<Rect>();
  const badge435Ref = createRef<Rect>();
  const strikeLineRef = createRef<Line>();

  const img1Ref = createRef<Img>();
  const img2Ref = createRef<Img>();
  const img3Ref = createRef<Img>();

  const destB435Fe = createSignal(0);
  const angleLabel = createSignal('Orbit 3/8  ·  3/4 Isometric');

  view.add(
    <>
      {createBackdrop()}
      {createChapterHeader({
        chapterIndex: 2,
        chapterLabel: 'Core Bug Fix',
        issueTag: '#610',
        issueColor: COLORS.cyan,
        issueBg: COLORS.cyanSoft,
        issueBorder: COLORS.cyanBorder,
        title: 'Quantity-Sensitive Energy Extraction Progress',
        subtitle:
          'When a source refuses a tiny extraction (e.g. 1 FE), SFM no longer marks the source exhausted for later machines.',
      })}

      {/* Main 2-column canvas (y = +78, total 1760 x 810) */}
      <Layout
        layout
        width={1760}
        height={810}
        y={78}
        direction={'row'}
        gap={24}
        alignItems={'start'}
      >
        {/* LEFT COLUMN: Simulation + Code Diff (1040 x 810) */}
        <Layout layout width={1040} height={810} direction={'column'} gap={24}>
          {/* Simulation card (1040 x 470) */}
          <Rect
            ref={simCardRef}
            width={1040}
            height={470}
            radius={16}
            fill={COLORS.card}
            stroke={COLORS.border}
            lineWidth={1.5}
            alignItems={'center'}
            justifyContent={'center'}
            clip
            opacity={0}
          >
            <Rect layout={false} width={1040} height={470}>
            {/* Header strip inside simulation */}
            <Txt
              x={-488}
              y={-205}
              offset={[-1, 0]}
              text={'BEFORE (4.34.0) vs AFTER (4.35.0)  ·  QUANTIZED ENERGY SOURCE'}
              fontFamily={FONTS.mono}
              fontSize={16}
              fontWeight={700}
              letterSpacing={1.4}
              fill={COLORS.inkMuted}
            />

            {/* === TOP LANE: 4.34.0 BUGGY BEHAVIOR === */}
            <Rect
              x={0}
              y={-82}
              width={984}
              height={162}
              radius={12}
              fill={'rgba(239, 68, 68, 0.065)'}
              stroke={COLORS.crimsonBorder}
              lineWidth={1.5}
            />
            <Txt
              x={-468}
              y={-138}
              offset={[-1, 0]}
              text={'4.34.0  ·  STARVES LATER MACHINE'}
              fontFamily={FONTS.mono}
              fontSize={15}
              fontWeight={700}
              fill={COLORS.crimson}
            />

            {/* 4.34.0 Source box */}
            <Rect
              x={-355}
              y={-65}
              width={215}
              height={92}
              radius={10}
              fill={COLORS.cardDark}
              stroke={COLORS.crimsonBorder}
              lineWidth={1.5}
            />
            <Txt
              x={-355}
              y={-86}
              text={'Quantized Source'}
              fontFamily={FONTS.sans}
              fontSize={19}
              fontWeight={700}
              fill={COLORS.ink}
            />
            <Txt
              x={-355}
              y={-58}
              text={'Refuses 1 FE · Has 5M FE'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fill={COLORS.inkMuted}
            />
            <Txt
              x={-355}
              y={-34}
              text={'source.setDone() !'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={700}
              fill={COLORS.crimson}
            />

            {/* 4.34.0 Wire to Dest A */}
            <Line
              points={[
                [-247, -65],
                [-95, -65],
              ]}
              stroke={COLORS.crimson}
              lineWidth={3}
              endArrow
              arrowSize={12}
            />
            <Txt
              x={-172}
              y={-88}
              text={'ask 1 FE → 0'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={700}
              fill={'#FCA5A5'}
            />

            {/* 4.34.0 Dest A */}
            <Rect
              x={22}
              y={-65}
              width={220}
              height={92}
              radius={10}
              fill={COLORS.cardDark}
              stroke={COLORS.borderStrong}
              lineWidth={1.5}
            />
            <Txt
              x={22}
              y={-86}
              text={'Dest A (Dropper)'}
              fontFamily={FONTS.sans}
              fontSize={18}
              fontWeight={700}
              fill={COLORS.ink}
            />
            <Txt
              x={22}
              y={-58}
              text={'99,999 / 100,000 FE'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fill={COLORS.amber}
            />
            <Txt
              x={22}
              y={-35}
              text={'only 1 FE free'}
              fontFamily={FONTS.mono}
              fontSize={13}
              fill={COLORS.inkMuted}
            />

            {/* 4.34.0 Blocked wire to Dest B */}
            <Line
              points={[
                [132, -65],
                [248, -65],
              ]}
              stroke={COLORS.crimson}
              lineWidth={3}
              lineDash={[8, 8]}
            />
            <Rect
              ref={badge434Ref}
              x={190}
              y={-65}
              width={86}
              height={32}
              radius={8}
              fill={COLORS.crimson}
              opacity={0}
              scale={0.7}
            >
              <Txt
                text={'HALTED'}
                fontFamily={FONTS.mono}
                fontSize={14}
                fontWeight={800}
                fill={COLORS.ink}
              />
            </Rect>

            {/* 4.34.0 Dest B (Starved) */}
            <Rect
              x={365}
              y={-65}
              width={220}
              height={92}
              radius={10}
              fill={COLORS.cardDark}
              stroke={COLORS.crimsonBorder}
              lineWidth={2}
            />
            <Txt
              x={365}
              y={-86}
              text={'Dest B (Later)'}
              fontFamily={FONTS.sans}
              fontSize={18}
              fontWeight={700}
              fill={COLORS.ink}
            />
            <Txt
              x={365}
              y={-58}
              text={'0 / 100,000 FE'}
              fontFamily={FONTS.mono}
              fontSize={16}
              fontWeight={700}
              fill={COLORS.crimson}
            />
            <Rect x={365} y={-32} width={180} height={10} radius={5} fill={'#29161B'} />

            {/* Moving 4.34.0 refusal pulse */}
            <Circle
              ref={pulse434Ref}
              x={-245}
              y={-65}
              size={14}
              fill={COLORS.crimson}
              opacity={0}
            />

            {/* === BOTTOM LANE: 4.35.0 FIXED BEHAVIOR === */}
            <Rect
              x={0}
              y={112}
              width={984}
              height={186}
              radius={12}
              fill={'rgba(34, 197, 94, 0.065)'}
              stroke={COLORS.emeraldBorder}
              lineWidth={1.5}
            />
            <Txt
              x={-468}
              y={46}
              offset={[-1, 0]}
              text={'4.35.0  ·  SKIPS ONLY THIS 1 FE TRANSFER, FILLS LATER MACHINE'}
              fontFamily={FONTS.mono}
              fontSize={15}
              fontWeight={700}
              fill={COLORS.emerald}
            />

            {/* 4.35.0 Source box */}
            <Rect
              x={-355}
              y={128}
              width={215}
              height={102}
              radius={10}
              fill={COLORS.cardDark}
              stroke={COLORS.emeraldBorder}
              lineWidth={1.5}
            />
            <Txt
              x={-355}
              y={104}
              text={'Quantized Source'}
              fontFamily={FONTS.sans}
              fontSize={19}
              fontWeight={700}
              fill={COLORS.ink}
            />
            <Txt
              x={-355}
              y={132}
              text={'Refuses 1 FE · Has 5M FE'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fill={COLORS.inkMuted}
            />
            <Txt
              x={-355}
              y={158}
              text={'stays active ✓'}
              fontFamily={FONTS.mono}
              fontSize={15}
              fontWeight={700}
              fill={COLORS.emerald}
            />

            {/* 4.35.0 Wire to Dest A (skipped) */}
            <Line
              points={[
                [-247, 108],
                [-95, 108],
              ]}
              stroke={COLORS.amber}
              lineWidth={2.5}
              lineDash={[6, 6]}
              endArrow
              arrowSize={10}
            />
            <Txt
              x={-172}
              y={88}
              text={'skip 1 FE'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={700}
              fill={COLORS.amber}
            />

            {/* 4.35.0 Dest A */}
            <Rect
              x={22}
              y={104}
              width={220}
              height={66}
              radius={10}
              fill={COLORS.cardDark}
              stroke={COLORS.borderStrong}
              lineWidth={1.5}
            />
            <Txt
              x={22}
              y={93}
              text={'Dest A (Dropper)'}
              fontFamily={FONTS.sans}
              fontSize={17}
              fontWeight={700}
              fill={COLORS.inkSoft}
            />
            <Txt
              x={22}
              y={118}
              text={'99,999 / 100,000 FE'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fill={COLORS.amber}
            />

            {/* 4.35.0 Bypass bus straight to Dest B */}
            <Line
              points={[
                [-247, 158],
                [248, 158],
              ]}
              stroke={COLORS.emerald}
              lineWidth={4}
              endArrow
              arrowSize={14}
            />
            <Rect
              ref={badge435Ref}
              x={22}
              y={158}
              width={210}
              height={30}
              radius={8}
              fill={COLORS.emerald}
              opacity={0}
              scale={0.8}
            >
              <Txt
                text={'TRANSFER 100,000 FE'}
                fontFamily={FONTS.mono}
                fontSize={13}
                fontWeight={800}
                fill={'#052E16'}
              />
            </Rect>

            {/* 4.35.0 Dest B (Filled!) */}
            <Rect
              x={365}
              y={128}
              width={220}
              height={102}
              radius={10}
              fill={COLORS.cardDark}
              stroke={COLORS.emeraldBorder}
              lineWidth={2}
            />
            <Txt
              x={365}
              y={102}
              text={'Dest B (Later)'}
              fontFamily={FONTS.sans}
              fontSize={18}
              fontWeight={700}
              fill={COLORS.ink}
            />
            <Txt
              x={365}
              y={130}
              text={() => `${Math.round(destB435Fe()).toLocaleString('en-US')} / 100,000 FE`}
              fontFamily={FONTS.mono}
              fontSize={15}
              fontWeight={700}
              fill={COLORS.emerald}
            />
            {/* Progress track + animated bar */}
            <Rect x={365} y={160} width={180} height={12} radius={6} fill={'#10291B'} />
            <Rect
              x={() => 365 - 90 + (180 * (destB435Fe() / 100000)) / 2}
              y={160}
              width={() => Math.max(4, 180 * (destB435Fe() / 100000))}
              height={12}
              radius={6}
              fill={COLORS.emerald}
            />

            {/* Moving 4.35.0 pulses */}
            <Circle
              ref={pulse435ARef}
              x={-245}
              y={108}
              size={12}
              fill={COLORS.amber}
              opacity={0}
            />
            <Circle
              ref={pulse435BRef}
              x={-245}
              y={158}
              size={16}
              fill={COLORS.emerald}
              shadowBlur={14}
              shadowColor={COLORS.emerald}
              opacity={0}
            />
            </Rect>
          </Rect>

          {/* Verbatim Code Diff Card (1040 x 316) */}
          <Rect
            ref={diffCardRef}
            layout
            width={1040}
            height={316}
            radius={16}
            fill={COLORS.cardDark}
            stroke={COLORS.borderStrong}
            lineWidth={1.5}
            padding={[20, 24]}
            direction={'column'}
            gap={10}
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
                text={'OutputStatement.java  ·  lines 315–320'}
                fontFamily={FONTS.mono}
                fontSize={16}
                fontWeight={700}
                fill={COLORS.cyan}
              />
              {createPill('EXACT SOURCE DIFF', COLORS.emerald, COLORS.emeraldSoft, COLORS.emeraldBorder, 13)}
            </Layout>

            <Layout layout width={'100%'} direction={'column'} gap={4}>
              {createCodeLine(' ', 'if (resourceType.isEmpty(extracted)) {', 'context', 17)}
              {createCodeLine('-', '    source.setDone();', 'del', 17)}
              {createCodeLine(
                '+',
                '    // Refusing this quantity does not prove larger requests cannot succeed.',
                'add',
                16,
              )}
              {createCodeLine(
                '+',
                '    context.getLogger().trace(x -> x.accept(LOG_..._EXTRACTED_NOTHING_FOR_QUANTITY.get()));',
                'add',
                15,
              )}
              {createCodeLine(' ', '    return;', 'context', 17)}
              {createCodeLine(' ', '}', 'context', 17)}
            </Layout>
          </Rect>
        </Layout>

        {/* RIGHT COLUMN: Real Minecraft 1.21.1 Footage + Test Evidence (696 x 810) */}
        <Layout layout width={696} height={810} direction={'column'} gap={24}>
          {/* Minecraft Live Screenshot Card (696 x 518) */}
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

            {/* Clipped 16:9 viewport showing real cropped Minecraft captures */}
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
                <Img ref={img1Ref} src={orbit03} width={760} height={428} y={-20} opacity={1} />
                <Img ref={img2Ref} src={orbit04} width={760} height={428} y={-20} opacity={0} />
                <Img ref={img3Ref} src={orbit01} width={760} height={428} y={-20} opacity={0} />
                {/* Overlay tag */}
                <Rect
                  x={-188}
                  y={154}
                  width={252}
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

            <Layout
              layout
              width={'100%'}
              direction={'column'}
              gap={4}
              alignItems={'start'}
            >
              <Txt
                text={'sfm:release_energy_extraction_progress'}
                fontFamily={FONTS.mono}
                fontSize={16}
                fontWeight={700}
                fill={COLORS.amber}
              />
              <Txt
                text={'Green GameTest beacon confirms quantized extraction succeeds across all passes'}
                fontFamily={FONTS.sans}
                fontSize={16}
                fill={COLORS.inkMuted}
              />
            </Layout>
          </Rect>

          {/* Verified Numbers Card (696 x 268) */}
          <Rect
            ref={metricsCardRef}
            layout
            width={696}
            height={268}
            radius={16}
            fill={COLORS.card}
            stroke={COLORS.border}
            lineWidth={1.5}
            padding={[22, 26]}
            direction={'column'}
            justifyContent={'space-between'}
            opacity={0}
          >
            <Txt
              text={'OBSERVED MULTI-PASS SERVER LOG (MC 1.21.1)'}
              fontFamily={FONTS.mono}
              fontSize={15}
              fontWeight={700}
              letterSpacing={1.2}
              fill={COLORS.inkMuted}
            />

            <Layout layout width={'100%'} direction={'column'} gap={12}>
              <Rect
                layout
                width={'100%'}
                padding={[12, 16]}
                radius={10}
                fill={COLORS.cardDark}
                stroke={COLORS.border}
                lineWidth={1}
                direction={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
              >
                <Txt
                  text={'Pass 1 (Initial Fill)'}
                  fontFamily={FONTS.sans}
                  fontSize={18}
                  fontWeight={600}
                  fill={COLORS.inkSoft}
                />
                <Txt
                  text={'Dropper 99,999 FE · Machine 100,000 FE'}
                  fontFamily={FONTS.mono}
                  fontSize={15}
                  fontWeight={700}
                  fill={COLORS.cyan}
                />
              </Rect>

              <Rect
                layout
                width={'100%'}
                padding={[12, 16]}
                radius={10}
                fill={COLORS.crimsonSoft}
                stroke={COLORS.crimsonBorder}
                lineWidth={1}
                direction={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
              >
                <Txt
                  text={'Pass 2 in 4.34.0'}
                  fontFamily={FONTS.sans}
                  fontSize={18}
                  fontWeight={700}
                  fill={'#FCA5A5'}
                />
                <Txt
                  text={'Later machine: 0 FE (STARVED)'}
                  fontFamily={FONTS.mono}
                  fontSize={15}
                  fontWeight={700}
                  fill={COLORS.crimson}
                />
              </Rect>

              <Rect
                layout
                width={'100%'}
                padding={[12, 16]}
                radius={10}
                fill={COLORS.emeraldSoft}
                stroke={COLORS.emeraldBorder}
                lineWidth={1}
                direction={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
              >
                <Txt
                  text={'Pass 2 in 4.35.0'}
                  fontFamily={FONTS.sans}
                  fontSize={18}
                  fontWeight={700}
                  fill={'#86EFAC'}
                />
                <Txt
                  text={'Later machine: 100,000 FE (FIXED)'}
                  fontFamily={FONTS.mono}
                  fontSize={15}
                  fontWeight={700}
                  fill={COLORS.emerald}
                />
              </Rect>
            </Layout>
          </Rect>
        </Layout>
      </Layout>
    </>,
  );

  // Entrance
  yield* all(
    simCardRef().opacity(1, 0.55, easeOutCubic),
    mcCardRef().opacity(1, 0.65, easeOutCubic),
  );
  yield* all(
    diffCardRef().opacity(1, 0.55, easeOutCubic),
    metricsCardRef().opacity(1, 0.55, easeOutCubic),
  );

  // Beat 1: Demonstrate 4.34.0 failure
  yield* pulse434Ref().opacity(1, 0.15);
  yield* pulse434Ref().x(-95, 0.8, easeInOutCubic);
  yield* all(
    pulse434Ref().opacity(0, 0.25),
    badge434Ref().opacity(1, 0.35, easeOutCubic),
    badge434Ref().scale(1, 0.4, easeOutExpo),
  );

  yield* waitFor(0.8);

  // Beat 2: Demonstrate 4.35.0 skip + bypass fill + Minecraft orbit angle 2
  yield* all(
    pulse435ARef().opacity(1, 0.15),
    pulse435ARef().x(-95, 0.65, easeInOutCubic),
    img2Ref().opacity(1, 0.85, easeInOutCubic),
  );
  angleLabel('Orbit 4/8  ·  Pass Beacon View');
  yield* pulse435ARef().opacity(0, 0.2);

  yield* all(
    pulse435BRef().opacity(1, 0.15),
    badge435Ref().opacity(1, 0.35, easeOutCubic),
    badge435Ref().scale(1, 0.4, easeOutExpo),
    pulse435BRef().x(245, 1.35, easeInOutCubic),
    destB435Fe(100000, 1.45, easeOutExpo),
  );
  yield* pulse435BRef().opacity(0, 0.25);

  yield* waitFor(1.6);

  // Beat 3: Orbit to angle 3 while viewer reads diff & server log evidence
  yield* img3Ref().opacity(1, 0.85, easeInOutCubic);
  angleLabel('Orbit 2/8  ·  Manager & Blocks');
  yield* waitFor(timing.chapters.energyProgress.finalWaitSec);
});
