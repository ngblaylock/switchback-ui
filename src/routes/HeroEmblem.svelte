<script lang="ts">
  const uid = $props.id();

  const mountainGradId = `${uid}-mountain`;

  const OUTLINE_PATH =
    'M903.774,10915.925L607.033,10735.277C580.031,10718.839 561.926,10691.056 557.791,10659.715C553.657,10628.375 563.939,10596.847 585.755,10573.97L1174.857,9956.196C1203.345,9926.321 1242.825,9909.416 1284.106,9909.416C1325.386,9909.416 1364.866,9926.321 1393.355,9956.196L1520.551,10089.582C1555.191,10077.284 1588.546,10063.821 1619.716,10048.792C1702.36,10008.947 1785.949,10047.364 1825.794,10130.008C1848.843,10177.814 1848.309,10225.626 1831.236,10264.268C1818.216,10293.734 1795.43,10320.05 1758.974,10337.627L1757.678,10338.251L1982.099,10573.594C2003.996,10596.558 2014.269,10628.23 2010.017,10659.675C2005.766,10691.12 1987.451,10718.928 1960.241,10735.252L1410.016,11065.347C1342.193,11106.036 1260.121,11112.324 1187.917,11084.293C1170.47,11098.546 1154.769,11114.208 1141.674,11131.751C1087.164,11204.777 993.584,11207.746 920.558,11153.236C876.982,11120.708 856.287,11078.304 854.157,11036.449C852.576,11005.387 860.575,10972.283 884.714,10939.944C890.814,10931.772 897.172,10923.767 903.774,10915.925Z';

  const MOUNTAIN_PATH =
    'M968.939,10906.815L628.7,10699.687C612.468,10689.806 601.585,10673.106 599.1,10654.266C596.615,10635.427 602.796,10616.476 615.909,10602.724L1205.011,9984.95C1225.636,9963.322 1254.219,9951.082 1284.106,9951.082C1313.992,9951.082 1342.575,9963.322 1363.2,9984.95L1508.843,10137.681C1554.135,10122.54 1597.706,10105.661 1637.812,10086.324C1698.493,10057.068 1759.005,10087.422 1788.262,10148.104C1805.32,10183.484 1805.759,10218.831 1793.123,10247.428C1783.744,10268.657 1767.143,10287.432 1740.879,10300.095C1723.39,10308.527 1705.278,10316.535 1686.674,10324.168L1951.944,10602.349C1965.107,10616.152 1971.282,10635.191 1968.726,10654.092C1966.171,10672.994 1955.162,10689.709 1938.806,10699.522L1388.581,11029.617C1325.325,11067.567 1247.234,11069.706 1182.335,11036.127C1153.807,11056.626 1128.419,11079.853 1108.284,11106.827C1068.21,11160.513 999.168,11159.92 945.482,11119.846C913.398,11095.897 897.338,11065.148 895.77,11034.331C894.63,11011.942 900.705,10988.178 918.105,10964.868C933.382,10944.4 950.424,10925.068 968.939,10906.815Z';

  const TRAIL_PATH =
    'M1552.928,10183.912C1591.485,10170.395 1628.59,10155.53 1663.146,10138.869C1693.137,10124.409 1721.257,10143.446 1735.717,10173.437C1750.177,10203.429 1745.536,10233.09 1715.545,10247.55C1692.483,10258.669 1668.318,10269.026 1643.359,10278.744C1480.842,10342.02 1284.683,10378.183 1140.43,10420.992C1091.239,10435.589 1048.7,10450.682 1017.491,10468.913C1009.196,10473.759 1001.445,10478.033 995.505,10482.803C1024.204,10491.107 1085.527,10507.592 1138.768,10513.471C1190.974,10519.235 1248.819,10523.442 1306.854,10527.565C1451.337,10537.832 1596.711,10549.147 1669.6,10577.826C1731.362,10602.128 1755.72,10642.983 1753.187,10684.117C1751.873,10705.458 1742.387,10727.525 1719.725,10747.072C1697.765,10766.012 1654.508,10785.543 1597.102,10804.589C1504.186,10835.418 1368.305,10870.797 1247.824,10930.262C1205.029,10951.383 1164.119,10975.489 1128.485,11003.943C1103.077,11024.231 1080.351,11046.73 1061.538,11071.933C1041.621,11098.615 1007.058,11093.016 980.376,11073.1C953.695,11053.183 944.934,11026.443 964.851,10999.761C981.261,10977.777 999.942,10957.284 1020.44,10938.167C1069.971,10891.973 1130.107,10853.813 1194.424,10822.069C1320.305,10759.939 1462.027,10722.286 1559.108,10690.075C1568.694,10686.894 1578.709,10683.102 1588.312,10679.217C1582.527,10677.904 1576.482,10676.653 1570.204,10675.449C1468.763,10655.999 1314.114,10650.635 1181.468,10638.902C1064.587,10628.564 963.484,10610.654 916.794,10581.34C873.725,10554.3 858.438,10518.239 865.745,10477.702C876.154,10419.949 931.906,10368.601 1025.909,10332.219C1157.212,10281.401 1371.196,10247.623 1552.928,10183.912Z';
</script>

<div
  class="emblem-stage"
  aria-hidden="true"
>
  <div class="emblem-glow"></div>

  <svg
    class="emblem-svg"
    viewBox="0 0 1455 1282"
    fill-rule="evenodd"
    clip-rule="evenodd"
    stroke-linejoin="round"
    stroke-miterlimit="2"
  >
    <defs>
      <linearGradient
        id={mountainGradId}
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop
          offset="0%"
          style="stop-color: var(--emblem-mtn-top)"
        />
        <stop
          offset="52%"
          style="stop-color: var(--emblem-mtn-mid)"
        />
        <stop
          offset="100%"
          style="stop-color: var(--emblem-mtn-bottom)"
        />
      </linearGradient>
    </defs>

    <g transform="matrix(1,0,0,1,5967.565656,-7864.726496)">
      <g transform="matrix(1,0,0,1,-23.282672,-1057.607036)">
        <g transform="matrix(1,0,0,1,-6501.176532,-987.082231)">
          <path
            d={OUTLINE_PATH}
            class="emblem-outline-shape"
          />
        </g>

        <g transform="matrix(1,0,0,1,-6501.176526,-987.860919)">
          <path
            d={MOUNTAIN_PATH}
            class="emblem-mountain-shape"
            fill={`url(#${mountainGradId})`}
          />
        </g>

        <g transform="matrix(1,0,0,1,-6501.176526,-987.860919)">
          <path
            d={TRAIL_PATH}
            class="emblem-trail-shape"
          />
        </g>
      </g>
    </g>
  </svg>
</div>

<style>
  .emblem-stage {
    --emblem-glow-brand: color-mix(in oklch, var(--s-brand) 30%, transparent);
    --emblem-glow-accent: color-mix(in oklch, var(--s-accent) 24%, transparent);
    --emblem-sticker-fill: var(--s-surface);
    --emblem-sticker-stroke: var(--s-border-color);
    --emblem-mtn-top: var(--s-brand-500);
    --emblem-mtn-mid: var(--s-brand);
    --emblem-mtn-bottom: var(--s-brand-700);
    --emblem-trail-fill: var(--s-brand-on);

    position: relative;
    display: grid;
    place-items: center;
    inline-size: 100%;
    max-inline-size: 24rem;
    aspect-ratio: 1 / 1;
    margin-inline: auto;
    user-select: none;
  }

  :global([data-theme='dark']) .emblem-stage {
    --emblem-glow-brand: color-mix(in oklch, var(--s-brand-400) 55%, transparent);
    --emblem-glow-accent: color-mix(in oklch, var(--s-accent) 42%, transparent);
    --emblem-sticker-fill: var(--s-brand-100);
    --emblem-sticker-stroke: var(--s-brand-300);
  }

  :global([data-theme='dark']) .emblem-mountain-shape {
    fill: var(--s-accent);
  }

  @media (prefers-color-scheme: dark) {
    :global(:root:not([data-theme])) .emblem-stage,
    :global([data-theme='system']) .emblem-stage {
      --emblem-glow-brand: color-mix(in oklch, var(--s-brand-400) 55%, transparent);
      --emblem-glow-accent: color-mix(in oklch, var(--s-accent) 42%, transparent);
      --emblem-sticker-fill: var(--s-brand-100);
      --emblem-sticker-stroke: var(--s-brand-300);
    }

    :global(:root:not([data-theme])) .emblem-mountain-shape,
    :global([data-theme='system']) .emblem-mountain-shape {
      fill: var(--s-accent);
    }
  }

  .emblem-glow {
    position: absolute;
    inset: 12%;
    border-radius: 50%;
    background: linear-gradient(
      135deg,
      var(--emblem-glow-brand) 30%,
      var(--emblem-glow-accent) 70%
    );
    filter: blur(56px);
    pointer-events: none;
  }

  .emblem-svg {
    position: relative;
    display: block;
    inline-size: 76%;
    max-inline-size: 18rem;
    block-size: auto;
    overflow: visible;
    filter: drop-shadow(0 16px 28px color-mix(in oklch, var(--s-brand-900) 20%, transparent));
  }

  .emblem-outline-shape {
    fill: var(--emblem-sticker-fill);
    stroke: var(--emblem-sticker-stroke);
    stroke-width: 6;
  }

  .emblem-trail-shape {
    fill: var(--emblem-trail-fill);
  }
</style>
