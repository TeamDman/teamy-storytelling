import {Layout, Line, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {
  all,
  createRef,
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
  createPill,
} from '../theme';
import timing from '../timing.json';

export default makeScene2D(function* (view) {
  const leftCardRef = createRef<Rect>();
  const rightCardRef = createRef<Rect>();
  const arrowLineRef = createRef<Line>();
  const datapackWarnRef = createRef<Rect>();
  const strikeRef = createRef<Line>();
  const fixedBadgeRef = createRef<Rect>();

  const movedRecipesLeft = [
    'disk_reset.json',
    'label_gun_reset.json',
    'tough_cable_horizontal.json',
    'tough_cable_vertical.json',
    'tough_fancy_cable_horizontal.json',
    'uncraft_tunnelled_manager.json',
  ];
  const movedRecipesRight = [
    'tunnelled_cable_horizontal.json',
    'tunnelled_cable_vertical.json',
    'tunnelled_fancy_cable_horizontal.json',
    'tunnelled_fancy_cable_vertical.json',
    'tunnelled_manager_horizontal.json',
    'tunnelled_manager_vertical.json',
  ];

  view.add(
    <>
      {createBackdrop()}
      {createChapterHeader({
        chapterIndex: 4,
        chapterLabel: 'Datapack Hygiene & Boot Cleanliness',
        issueTag: '#621 / #583',
        issueColor: COLORS.amber,
        issueBg: COLORS.amberSoft,
        issueBorder: COLORS.amberBorder,
        title: 'Recipe Namespace Cleanup & Buffer Loot Fix',
        subtitle:
          'All SFM recipes now live cleanly under data/sfm/, and the invalid itemless buffer loot table is gone.',
      })}

      {/* 2-column content layout */}
      <Layout
        layout
        width={1760}
        height={810}
        y={78}
        direction={'row'}
        gap={28}
        alignItems={'start'}
      >
        {/* LEFT CARD: #621 / #527 Recipe Namespace Cleanup (1060 x 810) */}
        <Rect
          ref={leftCardRef}
          layout
          width={1060}
          height={810}
          radius={18}
          fill={COLORS.card}
          stroke={COLORS.amberBorder}
          lineWidth={2}
          padding={[28, 32]}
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
            <Layout layout direction={'column'} gap={6} alignItems={'start'}>
              <Txt
                text={'12 Recipes + 10 Unlock Advancements Moved'}
                fontFamily={FONTS.sans}
                fontSize={30}
                fontWeight={700}
                fill={COLORS.ink}
              />
              <Txt
                text={'Previously emitted into minecraft: namespace by datagen'}
                fontFamily={FONTS.sans}
                fontSize={19}
                fill={COLORS.inkMuted}
              />
            </Layout>
            {createPill('BREAKING FOR DATAPACKS', COLORS.amber, COLORS.amberSoft, COLORS.amberBorder, 14)}
          </Layout>

          {/* Animated Namespace Migration Box */}
          <Rect
            width={996}
            height={116}
            radius={14}
            fill={COLORS.cardDark}
            stroke={COLORS.borderStrong}
            lineWidth={1.5}
            alignItems={'center'}
            justifyContent={'center'}
          >
            <Rect layout={false} width={996} height={116}>
            <Rect
              x={-278}
              y={0}
              width={384}
              height={72}
              radius={10}
              fill={COLORS.crimsonSoft}
              stroke={COLORS.crimsonBorder}
              lineWidth={1.5}
            >
              <Txt
                text={'data/minecraft/recipe/*.json'}
                fontFamily={FONTS.mono}
                fontSize={18}
                fontWeight={700}
                fill={'#FCA5A5'}
              />
            </Rect>

            <Line
              ref={arrowLineRef}
              points={[
                [-72, 0],
                [72, 0],
              ]}
              stroke={COLORS.amber}
              lineWidth={4}
              endArrow
              arrowSize={15}
              end={0}
            />
            <Txt
              x={0}
              y={-26}
              text={'MOVED'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={800}
              letterSpacing={1.5}
              fill={COLORS.amber}
            />

            <Rect
              x={278}
              y={0}
              width={384}
              height={72}
              radius={10}
              fill={COLORS.emeraldSoft}
              stroke={COLORS.emeraldBorder}
              lineWidth={1.5}
            >
              <Txt
                text={'data/sfm/recipe/*.json'}
                fontFamily={FONTS.mono}
                fontSize={19}
                fontWeight={700}
                fill={'#86EFAC'}
              />
            </Rect>
            </Rect>
          </Rect>

          {/* Exact 12 moved recipes in 2 clean columns */}
          <Rect
            layout
            width={'100%'}
            padding={[20, 24]}
            radius={14}
            fill={COLORS.cardDark}
            stroke={COLORS.border}
            lineWidth={1.5}
            direction={'column'}
            gap={14}
          >
            <Txt
              text={'EXACT 12 MOVED RECIPE IDs (NOW sfm:*)'}
              fontFamily={FONTS.mono}
              fontSize={15}
              fontWeight={700}
              letterSpacing={1.2}
              fill={COLORS.inkMuted}
            />
            <Layout layout width={'100%'} direction={'row'} gap={24}>
              <Layout layout width={'50%'} direction={'column'} gap={9} alignItems={'start'}>
                {movedRecipesLeft.map(name => (
                  <Txt
                    text={`• sfm:${name.replace('.json', '')}`}
                    fontFamily={FONTS.mono}
                    fontSize={17}
                    fontWeight={600}
                    fill={COLORS.inkSoft}
                  />
                ))}
              </Layout>
              <Layout layout width={'50%'} direction={'column'} gap={9} alignItems={'start'}>
                {movedRecipesRight.map(name => (
                  <Txt
                    text={`• sfm:${name.replace('.json', '')}`}
                    fontFamily={FONTS.mono}
                    fontSize={17}
                    fontWeight={600}
                    fill={COLORS.inkSoft}
                  />
                ))}
              </Layout>
            </Layout>
          </Rect>

          {/* Datapack upgrade note */}
          <Rect
            ref={datapackWarnRef}
            layout
            width={'100%'}
            padding={[18, 22]}
            radius={12}
            fill={COLORS.amberSoft}
            stroke={COLORS.amberBorder}
            lineWidth={1.5}
            direction={'column'}
            gap={6}
            alignItems={'start'}
            opacity={0}
          >
            <Txt
              text={'UPGRADE NOTE FOR MODPACKS & DATAPACKS'}
              fontFamily={FONTS.mono}
              fontSize={15}
              fontWeight={800}
              fill={COLORS.amber}
            />
            <Txt
              text={
                'Crafting ingredients and outputs are unchanged. Update custom datapacks, KubeJS scripts, or /recipe commands from minecraft:<id> to sfm:<id>.'
              }
              fontFamily={FONTS.sans}
              fontSize={18}
              fill={COLORS.ink}
              textWrap
              width={948}
            />
          </Rect>
        </Rect>

        {/* RIGHT CARD: #583 Itemless Buffer Loot Table Removal (672 x 810) */}
        <Rect
          ref={rightCardRef}
          layout
          width={672}
          height={810}
          radius={18}
          fill={COLORS.card}
          stroke={COLORS.emeraldBorder}
          lineWidth={2}
          padding={[28, 30]}
          direction={'column'}
          justifyContent={'space-between'}
          opacity={0}
        >
          <Layout layout width={'100%'} direction={'column'} gap={10} alignItems={'start'}>
            {createPill('#583  ·  STARTUP LOG FIX', COLORS.emerald, COLORS.emeraldSoft, COLORS.emeraldBorder, 14)}
            <Txt
              text={'Invalid Buffer Loot Table Removed'}
              fontFamily={FONTS.sans}
              fontSize={30}
              fontWeight={700}
              fill={COLORS.ink}
            />
            <Txt
              text={
                'SFM’s buffer block has no registered item form, so its generated block loot table logged errors on world boot.'
              }
              fontFamily={FONTS.sans}
              fontSize={19}
              fill={COLORS.inkMuted}
              textWrap
              width={610}
            />
          </Layout>

          {/* Deleted file box with animated crimson strike */}
          <Rect
            width={612}
            height={176}
            radius={14}
            fill={COLORS.cardDark}
            stroke={COLORS.crimsonBorder}
            lineWidth={1.5}
            alignItems={'center'}
            justifyContent={'center'}
          >
            <Rect layout={false} width={612} height={176}>
            <Txt
              x={-278}
              y={-56}
              offset={[-1, 0]}
              text={'DELETED IN 4.35.0'}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={800}
              fill={COLORS.crimson}
            />
            <Txt
              x={0}
              y={-6}
              text={'data/sfm/loot_tables/blocks/buffer.json'}
              fontFamily={FONTS.mono}
              fontSize={20}
              fontWeight={700}
              fill={'#FCA5A5'}
            />
            <Line
              ref={strikeRef}
              points={[
                [-275, -6],
                [275, -6],
              ]}
              stroke={COLORS.crimson}
              lineWidth={3.5}
              end={0}
            />
            <Txt
              x={0}
              y={44}
              text={'Referenced unregistered item "sfm:buffer"'}
              fontFamily={FONTS.mono}
              fontSize={16}
              fill={COLORS.inkMuted}
            />
            </Rect>
          </Rect>

          {/* Boot-log contrast box */}
          <Rect
            layout
            width={'100%'}
            padding={[22, 24]}
            radius={14}
            fill={COLORS.cardDark}
            stroke={COLORS.border}
            lineWidth={1.5}
            direction={'column'}
            gap={14}
          >
            <Txt
              text={'WORLD LOAD / DATAPACK VALIDATION'}
              fontFamily={FONTS.mono}
              fontSize={15}
              fontWeight={700}
              letterSpacing={1.2}
              fill={COLORS.inkMuted}
            />
            <Rect
              layout
              width={'100%'}
              padding={[12, 16]}
              radius={10}
              fill={COLORS.crimsonSoft}
              stroke={COLORS.crimsonBorder}
              lineWidth={1}
              direction={'column'}
              gap={4}
              alignItems={'start'}
            >
              <Txt
                text={'4.34.0  ·  ERROR ON BOOT'}
                fontFamily={FONTS.mono}
                fontSize={14}
                fontWeight={700}
                fill={COLORS.crimson}
              />
              <Txt
                text={'Unknown registry key in item: sfm:buffer'}
                fontFamily={FONTS.mono}
                fontSize={15}
                fill={'#FCA5A5'}
              />
            </Rect>

            <Rect
              ref={fixedBadgeRef}
              layout
              width={'100%'}
              padding={[14, 16]}
              radius={10}
              fill={COLORS.emeraldSoft}
              stroke={COLORS.emeraldBorder}
              lineWidth={1.5}
              direction={'column'}
              gap={4}
              alignItems={'start'}
              opacity={0}
            >
              <Txt
                text={'4.35.0  ·  CLEAN STARTUP'}
                fontFamily={FONTS.mono}
                fontSize={14}
                fontWeight={800}
                fill={COLORS.emerald}
              />
              <Txt
                text={'Zero broken loot table entries across all 10 targets'}
                fontFamily={FONTS.sans}
                fontSize={17}
                fontWeight={600}
                fill={'#86EFAC'}
              />
            </Rect>
          </Rect>

          {/* Vanilla tags note */}
          <Txt
            text={'Note: vanilla mineable block tags (axe/pickaxe) intentionally stay in data/minecraft/tags/.'}
            fontFamily={FONTS.sans}
            fontSize={16}
            fill={COLORS.inkDim}
            textWrap
            width={610}
          />
        </Rect>
      </Layout>
    </>,
  );

  yield* all(
    leftCardRef().opacity(1, 0.55, easeOutCubic),
    rightCardRef().opacity(1, 0.65, easeOutCubic),
  );
  yield* arrowLineRef().end(1, 0.7, easeInOutCubic);
  yield* datapackWarnRef().opacity(1, 0.5, easeOutCubic);

  yield* waitFor(1.2);

  yield* strikeRef().end(1, 0.55, easeOutExpo);
  yield* fixedBadgeRef().opacity(1, 0.5, easeOutCubic);

  yield* waitFor(timing.chapters.recipesAndLoot.finalWaitSec);
});
