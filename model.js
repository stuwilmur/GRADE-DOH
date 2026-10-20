// **** add or update outcomes here ****
var outcomesList = [
  [
    '$-ALL',
    {
      name: 'All indicators',
      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 20000],
      desc: 'Government revenue per capita (improved)',
      isStockVar: true,
      isInterpolated: false,
      isPercentage: true,
      target: 100,
      dp: 2,
    },
  ],
  [
    'WATERBASIC',
    {
      name: 'Basic water (SDG 6)',
      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 100],
      desc: 'The percentage of the population drinking water from an improved source, provided collection time is not more than 30 minutes for a round trip.',
      isStockVar: true,
      isInterpolated: false,
      isPercentage: true,
      isStandardPopulationIndicator: true,
      target: 100,
      dp: 2,
      coeffs: new Map([
        [1, 0.0027770219504],
        [12, -0.0000816258002121],
        [14, 0.000788107014288],
        [15, 0.00101176301477],
        [2, -154.023241865],
        [22, 108.336113811],
        [24, 247.804425954],
      ]),
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        var l = this.coeffs;
        var res =
          100 /
          (1 +
            Math.exp(
              -(
                C(l, 1) +
                C(l, 12) * g('POLSTAB') +
                C(l, 14) * g('RULELAW') +
                C(l, 15) * g('GOVEFFECT')
              ) *
                (_grpc -
                  (C(l, 2) +
                    C(l, 22) * g('POLSTAB') +
                    C(l, 24) * g('RULELAW'))),
            ));
        return res;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        var l = this.coeffs;
        var A = -(
          C(l, 1) +
          C(l, 12) * g('POLSTAB') +
          C(l, 14) * g('RULELAW') +
          C(l, 15) * g('GOVEFFECT')
        );
        var B = C(l, 2) + C(l, 22) * g('POLSTAB') + C(l, 24) * g('RULELAW');
        var res = Math.log(100.0 / _target - 1.0) / A + B;
        return res;
      },
    },
  ],
  [
    'WATERSAFE',
    {
      name: 'Safe water (SDG 6)',
      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 100],
      desc: `The percentage of the population using drinking water from an 
            improved source that is accessible on premises, available when needed 
            and free from faecal and priority chemical contamination.`,
      isStockVar: true,
      isInterpolated: false,
      isPercentage: true,
      isStandardPopulationIndicator: true,
      target: 100,
      dp: 2,
      coeffs: new Map([
        [1, 0.00211451303265],
        [11, 0.00161631702456],
        [14, 0.00164245990855],
        [15, -0.00130743988612],
        [16, -0.000998711338049],
        [2, 593.101420816],
        [21, -228.009525552],
        [22, 57.8362351257],
        [23, -270.406995993],
        [25, 143.799468174],
        [26, 168.740964493],
      ]),
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        var l = this.coeffs;
        var res =
          100 /
          (1 +
            Math.exp(
              -(
                C(l, 1) +
                C(l, 11) * g('CORRUPTION') +
                0 * g('POLSTAB') +
                0 * g('REGQUALITY') +
                C(l, 14) * g('RULELAW') +
                C(l, 15) * g('GOVEFFECT') +
                C(l, 16) * g('VOICE')
              ) *
                (_grpc -
                  (C(l, 2) +
                    C(l, 21) * g('CORRUPTION') +
                    C(l, 22) * g('POLSTAB') +
                    C(l, 23) * g('REGQUALITY') +
                    0 * g('RULELAW') +
                    C(l, 25) * g('GOVEFFECT') +
                    C(l, 26) * g('VOICE'))),
            ));
        return res;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        var l = this.coeffs;
        var A = -(
          C(l, 1) +
          C(l, 11) * g('CORRUPTION') +
          0 * g('POLSTAB') +
          0 * g('REGQUALITY') +
          C(l, 14) * g('RULELAW') +
          C(l, 15) * g('GOVEFFECT') +
          C(l, 16) * g('VOICE')
        );
        var B =
          C(l, 2) +
          C(l, 21) * g('CORRUPTION') +
          C(l, 22) * g('POLSTAB') +
          C(l, 23) * g('REGQUALITY') +
          0 * g('RULELAW') +
          C(l, 25) * g('GOVEFFECT') +
          C(l, 26) * g('VOICE');
        var res = Math.log(100.0 / _target - 1.0) / A + B;
        return res;
      },
    },
  ],
  [
    'SANITBASIC',
    {
      name: 'Basic sanitation (SDG 6)',
      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 100],
      desc: `The percentage of the population using at least improved 
            sanitation facilities that are not shared with other households.`,
      isStockVar: true,
      isInterpolated: false,
      isPercentage: true,
      isStandardPopulationIndicator: true,
      target: 100,
      dp: 2,
      coeffs: new Map([
        [1, 0.00223958265099],
        [11, -0.00130802514504],
        [12, -0.000340907654608],
        [13, 0.000954578905538],
        [14, 0.000705231153421],
        [15, 0.000796386433038],
        [16, -0.000470340202599],
        [2, 233.94641541],
        [21, 235.059513198],
        [22, 75.4479473509],
        [23, -434.453582409],
        [25, -351.782351645],
        [26, 254.25607665],
      ]),
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        var l = this.coeffs;
        res =
          100 /
          (1 +
            Math.exp(
              -(
                C(l, 1) +
                C(l, 11) * g('CORRUPTION') +
                C(l, 12) * g('POLSTAB') +
                C(l, 13) * g('REGQUALITY') +
                C(l, 14) * g('RULELAW') +
                C(l, 15) * g('GOVEFFECT') +
                C(l, 16) * g('VOICE')
              ) *
                (_grpc -
                  (C(l, 2) +
                    C(l, 21) * g('CORRUPTION') +
                    C(l, 22) * g('POLSTAB') +
                    C(l, 23) * g('REGQUALITY') +
                    0 * g('RULELAW') +
                    C(l, 25) * g('GOVEFFECT') +
                    C(l, 26) * g('VOICE'))),
            ));
        return res;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        var l = this.coeffs;
        var A = -(
          C(l, 1) +
          C(l, 11) * g('CORRUPTION') +
          C(l, 12) * g('POLSTAB') +
          C(l, 13) * g('REGQUALITY') +
          C(l, 14) * g('RULELAW') +
          C(l, 15) * g('GOVEFFECT') +
          C(l, 16) * g('VOICE')
        );
        var B =
          C(l, 2) +
          C(l, 21) * g('CORRUPTION') +
          C(l, 22) * g('POLSTAB') +
          C(l, 23) * g('REGQUALITY') +
          0 * g('RULELAW') +
          C(l, 25) * g('GOVEFFECT') +
          C(l, 26) * g('VOICE');
        var res = Math.log(100.0 / _target - 1.0) / A + B;
        return res;
      },
    },
  ],
  [
    'SANITSAFE',
    {
      name: 'Safe sanitation (SDG 6)',
      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 100],
      desc: `The percentage of the population using improved sanitation 
            facilities that are not shared with other households and where 
            excreta are safely disposed of in situ or transported and treated 
            offsite.`,
      isStockVar: true,
      isInterpolated: false,
      isPercentage: true,
      isStandardPopulationIndicator: true,
      target: 100,
      dp: 2,
      coeffs: new Map([
        [1, 0.0000728527048502],
        [11, -0.0000597549843168],
        [13, 0.000101345075457],
        [16, -0.0000198813477065],
        [2, 4264.14183301],
        [21, 11489.1522222],
        [23, -3922.2505124],
        [24, -16243.7268368],
        [25, -4314.27110296],
        [26, 2870.70564325],
      ]),
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        var l = this.coeffs;
        var res =
          100 /
          (1 +
            Math.exp(
              -(
                C(l, 1) +
                C(l, 11) * g('CORRUPTION') +
                0 * g('POLSTAB') +
                C(l, 13) * g('REGQUALITY') +
                0 * g('RULELAW') +
                0 * g('GOVEFFECT') +
                C(l, 16) * g('VOICE')
              ) *
                (_grpc -
                  (C(l, 2) +
                    C(l, 21) * g('CORRUPTION') +
                    0 * g('POLSTAB') +
                    C(l, 23) * g('REGQUALITY') +
                    C(l, 24) * g('RULELAW') +
                    C(l, 25) * g('GOVEFFECT') +
                    C(l, 26) * g('VOICE'))),
            ));
        return res;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        var l = this.coeffs;
        var A = -(
          C(l, 1) +
          C(l, 11) * g('CORRUPTION') +
          0 * g('POLSTAB') +
          C(l, 13) * g('REGQUALITY') +
          0 * g('RULELAW') +
          0 * g('GOVEFFECT') +
          C(l, 16) * g('VOICE')
        );
        var B =
          C(l, 2) +
          C(l, 21) * g('CORRUPTION') +
          0 * g('POLSTAB') +
          C(l, 23) * g('REGQUALITY') +
          C(l, 24) * g('RULELAW') +
          C(l, 25) * g('GOVEFFECT') +
          C(l, 26) * g('VOICE');
        var res = Math.log(100.0 / _target - 1.0) / A + B;
        return res;
      },
    },
  ],
  [
    'U5MSURV',
    {
      name: 'Under-5 survival (SDG 3)',
      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 100],
      desc: 'Under-5 survival', //!! TODO review
      isStockVar: false,
      isInterpolated: false,
      isPercentage: true,
      isStandardPopulationIndicator: false,
      target: 99.9, // upper limit of mortality of 1 in 1000
      dp: 2,
      coeffs: new Map([
        [1, 0.000487660315618],
        [12, -0.0000292129327268],
        [15, -0.0000889823437485],
        [16, 0.0000441671186032],
        [2, 5986.3033303],
        [21, 295.792385161],
        [22, -218.908408761],
        [23, -307.070582687],
        [25, -1800.65834264],
        [26, 389.563410216],
      ]),
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        var l = this.coeffs;
        var res =
          100 /
          (1 +
            Math.exp(
              -(
                C(l, 1) +
                0 * g('CORRUPTION') +
                C(l, 12) * g('POLSTAB') +
                0 * g('REGQUALITY') +
                0 * g('RULELAW') +
                C(l, 15) * g('GOVEFFECT') +
                C(l, 16) * g('VOICE')
              ) *
                (_grpc -
                  (-C(l, 2) +
                    C(l, 21) * g('CORRUPTION') +
                    C(l, 22) * g('POLSTAB') +
                    C(l, 23) * g('REGQUALITY') +
                    0 * g('RULELAW') +
                    C(l, 25) * g('GOVEFFECT') +
                    C(l, 26) * g('VOICE'))),
            ));
        return res;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        var l = this.coeffs;
        var A = -(
          C(l, 1) +
          0 * g('CORRUPTION') +
          C(l, 12) * g('POLSTAB') +
          0 * g('REGQUALITY') +
          0 * g('RULELAW') +
          C(l, 15) * g('GOVEFFECT') +
          C(l, 16) * g('VOICE')
        );
        var B =
          -C(l, 2) +
          C(l, 21) * g('CORRUPTION') +
          C(l, 22) * g('POLSTAB') +
          C(l, 23) * g('REGQUALITY') +
          0 * g('RULELAW') +
          C(l, 25) * g('GOVEFFECT') +
          C(l, 26) * g('VOICE');
        var res = Math.log(100.0 / _target - 1.0) / A + B;
        return res;
      },
    },
  ],
  [
    'MMRSURV',
    {
      name: 'Maternal survival (SDG 3)',
      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 100],
      desc: 'Maternal survival', //!! TODO review
      isStockVar: false,
      isInterpolated: false,
      isPercentage: true,
      isStandardPopulationIndicator: false,
      target: 100,
      dp: 2,
      coeffs: new Map([
        [1, 0.00162428846511],
        [11, 0.000480954347841],
        [12, -0.000245303543036],
        [14, -0.000993435385523],
        [15, 0.000635303615423],
        [16, 0.000368281180655],
        [2, -1708.97971425],
        [21, 854.424918802],
        [22, -328.239576261],
        [23, -193.518329888],
        [24, -1354.51903559],
        [25, 488.294796998],
        [26, 451.468766258],
      ]),
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        var l = this.coeffs;
        var res =
          95 +
          (100 - 95) /
            (1 +
              Math.exp(
                -(
                  C(l, 1) +
                  C(l, 11) * g('CORRUPTION') +
                  C(l, 12) * g('POLSTAB') +
                  0 * g('REGQUALITY') +
                  C(l, 14) * g('RULELAW') +
                  C(l, 15) * g('GOVEFFECT') +
                  C(l, 16) * g('VOICE')
                ) *
                  (_grpc -
                    (C(l, 2) +
                      C(l, 21) * g('CORRUPTION') +
                      C(l, 22) * g('POLSTAB') +
                      C(l, 23) * g('REGQUALITY') +
                      C(l, 24) * g('RULELAW') +
                      C(l, 25) * g('GOVEFFECT') +
                      C(l, 26) * g('VOICE'))),
              ));
        return res;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        var l = this.coeffs;
        var A = -(
          C(l, 1) +
          C(l, 11) * g('CORRUPTION') +
          C(l, 12) * g('POLSTAB') +
          0 * g('REGQUALITY') +
          C(l, 14) * g('RULELAW') +
          C(l, 15) * g('GOVEFFECT') +
          C(l, 16) * g('VOICE')
        );
        var B =
          C(l, 2) +
          C(l, 21) * g('CORRUPTION') +
          C(l, 22) * g('POLSTAB') +
          C(l, 23) * g('REGQUALITY') +
          C(l, 24) * g('RULELAW') +
          C(l, 25) * g('GOVEFFECT') +
          C(l, 26) * g('VOICE');
        var res = Math.log((100.0 - 95.0) / (_target - 95) - 1) / A + B;
        return res;
      },
    },
  ],
  [
    'Neonatal survival',
    {
      name: 'Neonatal survival',

      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 100],
      desc: 'Neonatal survival', //!! TODO review
      isStockVar: false,
      isInterpolated: false,
      isPercentage: true,
      isStandardPopulationIndicator: false,
      target: 100,
      dp: 4,
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        const result = 
          100 / 
          (1 + 
            Math.exp(
              -(
                0.442132742509 + 
                0.0273863639337 * g('CORRUPTION') - 
                0.0140227554807 * g('POLSTAB') +
                0.0368588954695 * g('REGQUALITY') - 
                0.0362363522733 * g('RULELAW') + 
                0.0518882434461 * g('GOVEFFECT')  + 
                0.081985674477  * g('VOICE')
              ) * 
                (Math.log(_grpc) - 
                  (2.6023934309 + 
                  0.555729113849 * g('CORRUPTION') -
                  0.45918682053  * g('POLSTAB') + 
                  0.867300043806 * g('VOICE'))
                )
              )
            );
        
        return result;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        const A = -(
                    0.442132742509 + 
                    0.0273863639337 * g('CORRUPTION') - 
                    0.0140227554807 * g('POLSTAB') +
                    0.0368588954695 * g('REGQUALITY') - 
                    0.0362363522733 * g('RULELAW') + 
                    0.0518882434461 * g('GOVEFFECT')  + 
                    0.081985674477  * g('VOICE')
              );
        const B = 2.6023934309 + 
                  0.555729113849 * g('CORRUPTION') -
                  0.45918682053  * g('POLSTAB') + 
                  0.867300043806 * g('VOICE');
        const result = Math.exp(Math.log(100.0 / _target - 1.0) / A + B);
        return result;
      },
      transform: function (_value) {
        return 10 * _value - 900; // percentage -> survival per 1,000 in excess of 900
      },
      untransform: function (_value) {
        return (_value + 900) / 10.0;
      },
    },
  ],
  [
    'PRIMARYSCHOOL',
    {
      name: 'Primary school attendance',
      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 1],
      desc: 'Proportion of primary-school-age children who attend primary school',
      isStockVar: true,
      isInterpolated: false,
      isPercentage: false,
      isStandardPopulationIndicator: false,
      target: 1,
      dp: 4,
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        const result =
          1.0 /
          (1.0 +
            Math.exp(
              -(
                0.589328646943 +
                0.124605780877 * g('CORRUPTION') -
                0.022521406946 * g('POLSTAB') -
                0.0395534844738 * g('REGQUALITY') -
                0.0897099747213 * g('RULELAW') +
                0.155803357829 * g('GOVEFFECT') +
                0.168729825949 * g('VOICE')
              ) *
                (Math.log(_grpc) -
                  (2.19330330895 +
                    1.5612672242 * g('CORRUPTION') -
                    0.763089270327 * g('POLSTAB') -
                    0.749356781002 * g('RULELAW') +
                    1.67274041346 * g('VOICE'))),
            ));
        return result;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        const A = -(
          0.589328646943 +
          0.124605780877 * g('CORRUPTION') -
          0.022521406946 * g('POLSTAB') -
          0.0395534844738 * g('REGQUALITY') -
          0.0897099747213 * g('RULELAW') +
          0.155803357829 * g('GOVEFFECT') +
          0.168729825949 * g('VOICE')
        );
        const B =
          2.19330330895 +
          1.5612672242 * g('CORRUPTION') -
          0.763089270327 * g('POLSTAB') -
          0.749356781002 * g('RULELAW') +
          1.67274041346 * g('VOICE');
        const result = Math.exp(Math.log(1.0 / _target - 1.0) / A + B);
        return result;
      },
    },
  ],
  [
    'LOWERSCHOOL',
    {
      name: 'Lower-secondary school attendance',
      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 1],
      desc: 'Proportion of lower-school-age children who attend lower school',
      isStockVar: true,
      isInterpolated: false,
      isPercentage: false,
      isStandardPopulationIndicator: false,
      target: 1,
      dp: 4,
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        const result =
          1.0 /
          (1.0 +
            Math.exp(
              -(
                0.679930922743 +
                0.11304679055 * g('CORRUPTION') -
                0.0707268839476 * g('RULELAW') +
                0.223730449682 * g('GOVEFFECT') +
                0.109364715484 * g('VOICE')
              ) *
                (Math.log(_grpc) -
                  (3.85500426861 +
                    0.753438911315 * g('CORRUPTION') -
                    0.254913022991 * g('POLSTAB') +
                    0.104173700723 * g('REGQUALITY') -
                    0.516714762024 * g('RULELAW') +
                    0.709822881619 * g('GOVEFFECT') +
                    0.497976176438 * g('VOICE'))),
            ));
        return result;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        const A = -(
          0.679930922743 +
          0.11304679055 * g('CORRUPTION') -
          0.0707268839476 * g('RULELAW') +
          0.223730449682 * g('GOVEFFECT') +
          0.109364715484 * g('VOICE')
        );
        const B =
          3.85500426861 +
          0.753438911315 * g('CORRUPTION') -
          0.254913022991 * g('POLSTAB') +
          0.104173700723 * g('REGQUALITY') -
          0.516714762024 * g('RULELAW') +
          0.709822881619 * g('GOVEFFECT') +
          0.497976176438 * g('VOICE');
        const result = Math.exp(Math.log(1.0 / _target - 1.0) / A + B);
        return result;
      },
    },
  ],
  [
    'UPPERSCHOOL',
    {
      name: 'Upper-secondary school attendance',
      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 1],
      desc: 'Proportion of upper-school-age children who attend upper school',
      isStockVar: true,
      isInterpolated: false,
      isPercentage: false,
      isStandardPopulationIndicator: false,
      target: 1,
      dp: 4,
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        const result =
          1.0 /
          (1.0 +
            Math.exp(
              -(
                0.469760642832 -
                0.0249360651581 * g('POLSTAB') +
                0.123301081621 * g('REGQUALITY')
              ) *
                (Math.log(_grpc) -
                  (5.22968033236 +
                    0.236802808614 * g('CORRUPTION') -
                    0.14616763297 * g('POLSTAB') -
                    0.287536755867 * g('VOICE'))),
            ));
        return result;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        const A = -(
          0.469760642832 -
          0.0249360651581 * g('POLSTAB') +
          0.123301081621 * g('REGQUALITY')
        );
        const B =
          5.22968033236 +
          0.236802808614 * g('CORRUPTION') -
          0.14616763297 * g('POLSTAB') -
          0.287536755867 * g('VOICE');
        const result = Math.exp(Math.log(1.0 / _target - 1.0) / A + B);
        return result;
      },
    },
  ],
  [
    'INVPRIMARYTEACHERS',
    {
      name: 'Primary school teachers',

      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0.005, 0.2],
      desc: 'Number of primary school teachers per primary school-age child',
      isStockVar: true,
      isInterpolated: false,
      isPercentage: false,
      isNonSaturating: true,
      isStandardPopulationIndicator: false,
      target: 0.2,
      dp: 4,
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        const result =
          1.0 /
          (1.0 +
            Math.exp(
              -(
                0.235464224795 -
                0.00905813072628 * g('POLSTAB') +
                0.033709633743 * g('RULELAW') -
                0.0218140639331 * g('VOICE')
              ) *
                (Math.log(_grpc) -
                  (19.7561871646 +
                    0.678880371607 * g('POLSTAB') -
                    0.450545238623 * g('REGQUALITY') -
                    2.02637551438 * g('RULELAW') +
                    0.41977998279 * g('GOVEFFECT') +
                    1.13267641272 * g('VOICE'))),
            ));
        return result;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        const A = -(
          0.235464224795 -
          0.00905813072628 * g('POLSTAB') +
          0.033709633743 * g('RULELAW') -
          0.0218140639331 * g('VOICE')
        );
        const B =
          19.7561871646 +
          0.678880371607 * g('POLSTAB') -
          0.450545238623 * g('REGQUALITY') -
          2.02637551438 * g('RULELAW') +
          0.41977998279 * g('GOVEFFECT') +
          1.13267641272 * g('VOICE');
        const result = Math.exp(Math.log(1.0 / _target - 1.0) / A + B);
        return result;
      },
    },
  ],
  [
    'INVLOWERTEACHERS',
    {
      name: 'Lower secondary-school teachers',

      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0.005, 0.5],
      desc: 'Number of lower school teachers per lower school-age child',
      isStockVar: true,
      isInterpolated: false,
      isPercentage: false,
      isNonSaturating: true,
      isStandardPopulationIndicator: false,
      target: 0.5,
      dp: 4,
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        const result =
          1.0 /
          (1.0 +
            Math.exp(
              -(
                0.249125249935 -
                0.0380480729266 * g('REGQUALITY') -
                0.0232115856432 * g('RULELAW') +
                0.024632796074 * g('GOVEFFECT') +
                0.052699249015 * g('VOICE')
              ) *
                (Math.log(_grpc) -
                  (18.3150008653 -
                    0.450794543557 * g('CORRUPTION') +
                    0.377434867789 * g('POLSTAB') +
                    1.67273746972 * g('REGQUALITY') -
                    2.26693766319 * g('VOICE'))),
            ));
        return result;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        const A = -(
          0.249125249935 -
          0.0380480729266 * g('REGQUALITY') -
          0.0232115856432 * g('RULELAW') +
          0.024632796074 * g('GOVEFFECT') +
          0.052699249015 * g('VOICE')
        );
        const B =
          18.3150008653 -
          0.450794543557 * g('CORRUPTION') +
          0.377434867789 * g('POLSTAB') +
          1.67273746972 * g('REGQUALITY') -
          2.26693766319 * g('VOICE');
        const result = Math.exp(Math.log(1.0 / _target - 1.0) / A + B);
        return result;
      },
    },
  ],
  [
    'INVUPPERTEACHERS',
    {
      name: 'Upper secondary-school teachers',

      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0.005, 0.5],
      desc: 'Number of upper school teachers per upper school-age child',
      isStockVar: true,
      isInterpolated: false,
      isPercentage: false,
      isNonSaturating: true,
      isStandardPopulationIndicator: false,
      target: 0.5,
      dp: 4,
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        const result =
          1.0 /
          (1.0 +
            Math.exp(
              -(
                0.298043732869 +
                0.0412424811223 * g('CORRUPTION') +
                0.00859565812208 * g('POLSTAB') -
                0.0777401202 * g('RULELAW') -
                0.0207754476388 * g('GOVEFFECT') +
                0.0673886052541 * g('VOICE')
              ) *
                (Math.log(_grpc) -
                  (17.0358391075 -
                    1.18785253583 * g('CORRUPTION') +
                    1.65861596332 * g('RULELAW') +
                    0.85305123799 * g('GOVEFFECT') -
                    2.0226464466 * g('VOICE'))),
            ));
        return result;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        const A = -(
          0.298043732869 +
          0.0412424811223 * g('CORRUPTION') +
          0.00859565812208 * g('POLSTAB') -
          0.0777401202 * g('RULELAW') -
          0.0207754476388 * g('GOVEFFECT') +
          0.0673886052541 * g('VOICE')
        );
        const B =
          17.0358391075 -
          1.18785253583 * g('CORRUPTION') +
          1.65861596332 * g('RULELAW') +
          0.85305123799 * g('GOVEFFECT') -
          2.0226464466 * g('VOICE');
        const result = Math.exp(Math.log(1.0 / _target - 1.0) / A + B);
        return result;
      },
    },
  ],
  [
    'Access to clean fuels and technologies for cooking (% of population)',
    {
      name: 'Clean fuels',

      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 100],
      desc: 'Access to clean fuels and technologies for cooking (% of population)',
      isStockVar: true,
      isInterpolated: false,
      isPercentage: true,
      isStandardPopulationIndicator: true,
      target: 100,
      dp: 4,
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        const result =
          100.0 /
          (1.0 +
            Math.exp(
              -(
                1.55511127478 +
                0.265790910109 * g('CORRUPTION') -
                0.315071291181 * g('POLSTAB') +
                0.151636785162 * g('REGQUALITY') -
                0.487315267384 * g('RULELAW') +
                0.330790828876 * g('GOVEFFECT') +
                0.404068972394 * g('VOICE')
              ) *
                (Math.log(_grpc) -
                  (6.17253557414 +
                    0.301704182258 * g('CORRUPTION') +
                    0.194728909195 * g('POLSTAB') -
                    0.225270292475 * g('REGQUALITY') +
                    0.154546022443 * g('RULELAW') -
                    0.865272888517 * g('GOVEFFECT') +
                    0.368198713935 * g('VOICE'))),
            ));
        return result;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        const A = -(
          1.55511127478 +
          0.265790910109 * g('CORRUPTION') -
          0.315071291181 * g('POLSTAB') +
          0.151636785162 * g('REGQUALITY') -
          0.487315267384 * g('RULELAW') +
          0.330790828876 * g('GOVEFFECT') +
          0.404068972394 * g('VOICE')
        );
        const B =
          6.17253557414 +
          0.301704182258 * g('CORRUPTION') +
          0.194728909195 * g('POLSTAB') -
          0.225270292475 * g('REGQUALITY') +
          0.154546022443 * g('RULELAW') -
          0.865272888517 * g('GOVEFFECT') +
          0.368198713935 * g('VOICE');

        const result = Math.exp(Math.log(100.0 / _target - 1.0) / A + B);
        return result;
      },
    },
  ],
  [
    'Access to electricity (% of population)',
    {
      name: 'Electricity',

      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 100],
      desc: 'Access to electricity (% of population)',
      isStockVar: true,
      isInterpolated: false,
      isPercentage: true,
      isStandardPopulationIndicator: true,
      target: 100,
      dp: 4,
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        const result =
          100.0 /
          (1.0 +
            Math.exp(
              -(
                1.5019625456 -
                0.2578443514823 * g('CORRUPTION') +
                0.362341978581 * g('REGQUALITY') +
                0.465587308283 * g('GOVEFFECT')
              ) *
                (Math.log(_grpc) -
                  (5.27113495126 +
                    0.671315739474 * g('CORRUPTION') +
                    0.171880470512 * g('POLSTAB') +
                    0.348130495524 * g('REGQUALITY') -
                    0.30838918822 * g('RULELAW') -
                    0.79095443295 * g('GOVEFFECT') +
                    0.136955671243 * g('VOICE'))),
            ));
        return result;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        const A = -(
          1.5019625456 -
          0.2578443514823 * g('CORRUPTION') +
          0.362341978581 * g('REGQUALITY') +
          0.465587308283 * g('GOVEFFECT')
        );
        const B =
          5.27113495126 +
          0.671315739474 * g('CORRUPTION') +
          0.171880470512 * g('POLSTAB') +
          0.348130495524 * g('REGQUALITY') -
          0.30838918822 * g('RULELAW') -
          0.79095443295 * g('GOVEFFECT') +
          0.136955671243 * g('VOICE');
        const result = Math.exp(Math.log(100.0 / _target - 1.0) / A + B);
        return result;
      },
    },
  ],
  [
    'Stunting prevalence (% of population)',
    {
      name: 'Stunting',

      loCol: '#e09900',
      hiCol: '#dee5f8',
      fixedExtent: [0, 100],
      desc: 'Prevalence of stunting, height for age (% of children under 5)',
      isStockVar: true,
      isInterpolated: false,
      isPercentage: true,
      target: 0,
      isNegativeDeltaImprovement: true,
      isStandardPopulationIndicator: false,
      dp: 4,
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        const result =
          100.0 /
          (1.0 +
            Math.exp(
              -(
                0.615767523243 -
                0.136403617704 * g('CORRUPTION') -
                0.0690187386714 * g('POLSTAB') +
                0.362786997335 * g('GOVEFFECT') +
                0.0626787851051 * g('VOICE')
              ) *
                (Math.log(_grpc) -
                  (5.14643417028 -
                    0.272350860329 * g('POLSTAB') -
                    0.266201741521 * g('REGQUALITY') -
                    0.621311114237 * g('RULELAW') +
                    0.852663964988 * g('GOVEFFECT') +
                    0.221598174524 * g('VOICE'))),
            ));
        return result;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        const A = -(
          0.615767523243 -
          0.136403617704 * g('CORRUPTION') -
          0.0690187386714 * g('POLSTAB') +
          0.362786997335 * g('GOVEFFECT') +
          0.0626787851051 * g('VOICE')
        );
        const B =
          5.14643417028 -
          0.272350860329 * g('POLSTAB') -
          0.266201741521 * g('REGQUALITY') -
          0.621311114237 * g('RULELAW') +
          0.852663964988 * g('GOVEFFECT') +
          0.221598174524 * g('VOICE');
        const result = Math.exp(Math.log(100.0 / _target - 1.0) / A + B);
        return result;
      },
      // stunting should reduce with grpc, hence we transform the working variable
      transform: function (_value) {
        return 100.0 - (100.0 / 65.0) * _value;
      },
      untransform: function (_value) {
        return ((100.0 - _value) * 65) / 100;
      },
    },
  ],
  [
    'Hospital beds (per 1,000 people)',
    {
      name: 'Hospital beds',

      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 16],
      desc: 'Hospital beds (per 1,000 people)',
      isStockVar: true,
      isInterpolated: false,
      isPercentage: false,
      isStandardPopulationIndicator: false,
      target: 16,
      dp: 4,
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        const result =
          8.0 /
          (1.0 +
            Math.exp(
              -(
                0.197193860745 -
                0.0244300078342 * g('CORRUPTION') -
                0.103694236387 * g('RULELAW') +
                0.0362146804208 * g('GOVEFFECT') +
                0.0942335582254 * g('VOICE')
              ) *
                (Math.log(_grpc) -
                  (4.65656784328 +
                    0.958363387674 * g('CORRUPTION') -
                    0.808120140928 * g('POLSTAB') -
                    1.62279877246 * g('RULELAW') +
                    1.65628078968 * g('VOICE'))),
            ));
        return result;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        const A = -(
          0.197193860745 -
          0.0244300078342 * g('CORRUPTION') -
          0.103694236387 * g('RULELAW') +
          0.0362146804208 * g('GOVEFFECT') +
          0.0942335582254 * g('VOICE')
        );
        const B =
          4.65656784328 +
          0.958363387674 * g('CORRUPTION') -
          0.808120140928 * g('POLSTAB') -
          1.62279877246 * g('RULELAW') +
          1.65628078968 * g('VOICE');
        const result = Math.exp(Math.log(8 / _target - 1.0) / A + B);
        return result;
      },
      transform: function (_value) {
        return Math.log(_value) + 4;
      },
      untransform: function (_value) {
        return Math.exp(_value - 4.0);
      },
    },
  ],
  [
    'Nurses (per 1,000 people)',
    {
      name: 'Nurses',

      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 30],
      desc: 'Nurses (per 1,000 people)',
      isStockVar: true,
      isInterpolated: false,
      isPercentage: false,
      isStandardPopulationIndicator: false,
      target: 30,
      dp: 4,
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        const result =
          8 /
          (1 +
            Math.exp(
              -(
                0.302830708013 +
                0.0554357864654 * g('CORRUPTION') -
                0.0522345181898 * g('GOVEFFECT') +
                0.0158111987836 * g('VOICE')
              ) *
                (Math.log(_grpc) -
                  (5.44629383701 +
                    0.469540956936 * g('CORRUPTION') -
                    0.231057562813 * g('POLSTAB'))),
            ));
        return result;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        const A = -(
          0.302830708013 +
          0.0554357864654 * g('CORRUPTION') -
          0.0522345181898 * g('GOVEFFECT') +
          0.0158111987836 * g('VOICE')
        );
        const B =
          5.44629383701 +
          0.469540956936 * g('CORRUPTION') -
          0.231057562813 * g('POLSTAB');
        const result = Math.exp(Math.log(8.0 / _target - 1.0) / A + B);
        return result;
      },
      transform: function (_value) {
        return Math.log(_value) + 4;
      },
      untransform: function (_value) {
        return Math.exp(_value - 4.0);
      },
    },
  ],
  [
    'People with at least one social protection (% of population)',
    {
      name: 'Social protection',

      loCol: '#dee5f8',
      hiCol: '#e09900',
      fixedExtent: [0, 100],
      desc: 'People with at least one social protection (% of population)',
      isStockVar: true,
      isInterpolated: false,
      isPercentage: true,
      isStandardPopulationIndicator: true,
      target: 100,
      dp: 4,
      fn: function (_grpc, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov, _grpc);
        const result =
          100.0 /
          (1.0 +
            Math.exp(
              -(0.611213344183 + 0.164361481365 * g('VOICE')) *
                (Math.log(_grpc) -
                  (7.71444244182 +
                    0.799760860664 * g('CORRUPTION') +
                    0.440779040162 * g('POLSTAB') -
                    0.586592663312 * g('REGQUALITY') -
                    0.729156273136 * g('GOVEFFECT') -
                    0.841025766472 * g('VOICE'))),
            ));

        return result;
      },
      inv_fn: function (_target, _iso, _year, _gov) {
        g = (_type) => getGov(_type, _iso, _year, _gov);
        const A = -(0.611213344183 + 0.164361481365 * g('VOICE'));
        const B =
          7.71444244182 +
          0.799760860664 * g('CORRUPTION') +
          0.440779040162 * g('POLSTAB') -
          0.586592663312 * g('REGQUALITY') -
          0.729156273136 * g('GOVEFFECT') -
          0.841025766472 * g('VOICE');
        const result = Math.exp(Math.log(100.0 / _target - 1.0) / A + B);
        return result;
      },
    },
  ],
];

var outcomesMap = new Map(outcomesList);

function C(_coeffs, index) {
  return _coeffs.get(index);
}

function computegovernance(_iso, _year, _gov, _grpc) {
  var ret = new Map();
  govMeasures.forEach(function (measure, govtype) {
    var gov_value = getGov(govtype, _iso, _year, _gov, _grpc);
    ret.set(govtype, {
      desc: measure.desc,
      value: gov_value,
      delta: gov_value - getGov(govtype, _iso, _year, {model: null}, _grpc),
    });
  });
  return ret;
}

function getobservedgovernance(_iso, _year) {
  var ret = new Map();
  govMeasures.forEach(function (measure, govtype) {
    var gov_value = popdata.getvalue(_iso, _year, govtype);
    ret.set(govtype, {
      desc: `historical ${measure.desc}`,
      value: gov_value,
    });
  });
  return ret;
}

function compute(_iso, _year, _outcome, _grpc, _gov) {
  return outcomesMap.get(_outcome).fn(_grpc, _iso, _year, _gov);
}

function compute_inv(_iso, _year, _outcome, _target, _gov) {
  var pop = popdata.getrow(_iso, _year);
  if (!pop) return NaN;

  return outcomesMap.get(_outcome).inv_fn(_target, _iso, _year, _gov);
}

function computeTarget(_iso, _year, _outcome, _target, _grpcOrig) {
  // n.b. this calculation ignores changes in governance

  const constTarget = _target;

  const outcomeObject = outcomesMap.get(_outcome);
  const isTransformedVariable = outcomeObject.hasOwnProperty('transform');

  var fitted = compute(_iso, _year, _outcome, _grpcOrig, {model: null});
  var bInterp = outcomesMap.get(_outcome).isInterpolated;
  var original = popdata.getvalue(_iso, _year, _outcome, bInterp);
  const constOriginal = original;
  if (isTransformedVariable) {
    original = outcomeObject.transform(original);
    _target = outcomeObject.transform(_target);
  }
  var residual = original - fitted;
  var limit = outcomeObject.target;
  var dp = outcomeObject.dp;
  if (original > limit) {
    limit = outcomeObject.fixedExtent[1];
  }

  if (original > _target) {
    return {
      error: [
        'Target value (' +
          constTarget +
          '%) is worse than original (' +
          constOriginal.toFixed(dp) +
          '%)',
      ],
    };
  }
  if (_target < 0 || _target > limit) {
    return {error: ['Target value (' + constTarget + '%) is outside limits']};
  }
  // treat zero as "no data"
  if (original === 0 || isNaN(original)) {
    let outcome_name = outcomesMap.get(_outcome).name;
    return {error: [outcome_name + ' not available for ' + _year]};
  }

  // n.b. outcome = f(grpc) + residual => grpc = f^-1(outcome - residual)
  var target_grpc = compute_inv(_iso, _year, _outcome, _target - residual, {
    model: null,
  });
  if (isNaN(target_grpc) || !isFinite(target_grpc)) {
    var outcome_name = outcomesMap.get(_outcome).name;
    var errs = [
      'Unable to calculate ' +
        outcome_name +
        ': target may be out of achievable range',
    ];
    return {error: errs};
  }

  return {
    error: null,
    grpc: target_grpc,
    additional: computeAdditionalResults(
      _iso,
      _year,
      _outcome,
      constTarget,
      constOriginal,
    ),
    special: computeSpecialResults(
      _iso,
      _year,
      _outcome,
      constTarget,
      constOriginal,
      target_grpc - _grpcOrig,
    ),
  };
}

function computeAdditionalResults(_iso, _year, _outcome, improved, original) {
  var popTotal = popdata.getvalue(_iso, _year, 'Population, total');
  var popU5 = popdata.getvalue(_iso, _year, 'Pop < 5');
  var popU18 = popdata.getvalue(_iso, _year, 'Pop < 18');
  var popFemale15_49 = popdata.getvalue(
    _iso,
    _year,
    'Number of females aged 15-49',
  );
  var popChildrenSurvive1 = popdata.getvalue(
    _iso,
    _year,
    'Children survive to 1 year',
  );
  var popBirths = popdata.getvalue(_iso, _year, 'Number of births');
  var popChildrenSurvive5 = popdata.getvalue(
    _iso,
    _year,
    'Number of children surviving to five',
  );
  const outcomeObject = outcomesMap.get(_outcome);
  const outcomeName = outcomeObject.name;
  const peopleText = 'People';
  const childrenText = 'Children < 5';
  const femalesText = 'Females 15-49';
  const under18Text = 'People < 18';
  const withIncreasedAccessTo = ' with increased access to ';

  var additional = [];

  if (outcomeObject.isStandardPopulationIndicator) {
    additional.push({
      name: peopleText + withIncreasedAccessTo + outcomeName,
      value: ((improved - original) / 100) * popTotal,
      keyvariable: true,
      populationName: peopleText,
    });
    additional.push({
      name: childrenText + withIncreasedAccessTo + outcomeName,
      value: ((improved - original) / 100) * popU5,
      keyvariable: true,
      populationName: childrenText,
    });
    additional.push({
      name: femalesText + withIncreasedAccessTo + outcomeName,
      value: ((improved - original) / 100) * popFemale15_49,
      keyvariable: true,
      populationName: femalesText,
    });
    additional.push({
      name: under18Text + withIncreasedAccessTo + outcomeName,
      value: ((improved - original) / 100) * popU18,
      keyvariable: true,
      populationName: under18Text,
    });
  } else if (_outcome == 'IMUNISATION') {
    additional.push({
      name: 'Number of infants immunised',
      value: ((improved - original) / 100) * popChildrenSurvive1,
      keyvariable: true,
    });
  } else if (_outcome == 'SCHOOLPERC') {
    additional.push({
      name: 'Additional child school years',
      value: ((17 * (improved - original)) / 100) * popChildrenSurvive5,
      keyvariable: true,
    });
  } else if (_outcome == 'U5MSURV') {
    additional.push({
      name: 'Under-5 five deaths averted',
      value: ((improved - original) / 100) * popBirths,
      keyvariable: true,
    });
    additional.push({
      name: 'Under-5 deaths',
      value: (1 - original / 100) * popBirths,
      keyvariable: false,
    });
    additional.push({
      name: 'Under-5 deaths with additional revenue',
      value: (1 - improved / 100) * popBirths,
      keyvariable: false,
    });
  } else if (_outcome == 'MMRSURV') {
    additional.push({
      name: 'Maternal deaths averted',
      value: ((improved - original) / 100) * popBirths,
      keyvariable: true,
    });
    additional.push({
      name: 'Maternal deaths',
      value: (1 - original / 100) * popBirths,
      keyvariable: false,
    });
    additional.push({
      name: 'Maternal deaths with additional revenue',
      value: (1 - improved / 100) * popBirths,
      keyvariable: false,
    });
  } else if (_outcome == 'Neonatal survival') {
    additional.push({
      name: 'Neonatal deaths averted',
      value: ((improved - original) / 100) * popBirths,
      keyvariable: true,
    });
    additional.push({
      name: 'Neonatal deaths',
      value: (1 - original / 100) * popBirths,
      keyvariable: false,
    });
    additional.push({
      name: 'Neonatal deaths with additional revenue',
      value: (1 - improved / 100) * popBirths,
      keyvariable: false,
    });
  } else if (_outcome == 'PRIMARYSCHOOL') {
    additional.push({
      name: 'Additional children in primary education',
      value:
        (improved - original) *
        popdata.getvalue(
          _iso,
          _year,
          'School age population, primary education, both sexes (number)',
        ),
      keyvariable: true,
    });
    additional.push({
      name: 'Additional female children in primary education',
      value:
        (improved - original) *
        popdata.getvalue(
          _iso,
          _year,
          'School age population, primary education, female (number)',
        ),
      keyvariable: true,
    });
    additional.push({
      name: 'Additional male children in primary education',
      value:
        (improved - original) *
        popdata.getvalue(
          _iso,
          _year,
          'School age population, primary education, male (number)',
        ),
      keyvariable: true,
    });
  } else if (_outcome == 'LOWERSCHOOL') {
    additional.push({
      name: 'Additional children in lower secondary education',
      value:
        (improved - original) *
        popdata.getvalue(
          _iso,
          _year,
          'School age population, lower secondary education, both sexes (number)',
        ),
      keyvariable: true,
    });
    additional.push({
      name: 'Additional female children in lower secondary education',
      value:
        (improved - original) *
        popdata.getvalue(
          _iso,
          _year,
          'School age population, lower secondary education, female (number)',
        ),
      keyvariable: true,
    });
    additional.push({
      name: 'Additional male children in lower secondary education',
      value:
        (improved - original) *
        popdata.getvalue(
          _iso,
          _year,
          'School age population, lower secondary education, male (number)',
        ),
      keyvariable: true,
    });
  } else if (_outcome == 'UPPERSCHOOL') {
    additional.push({
      name: 'Additional children in upper secondary education',
      value:
        (improved - original) *
        popdata.getvalue(
          _iso,
          _year,
          'School age population, upper secondary education, both sexes (number)',
        ),
      keyvariable: true,
    });
    additional.push({
      name: 'Additional female children in upper secondary education',
      value:
        (improved - original) *
        popdata.getvalue(
          _iso,
          _year,
          'School age population, upper secondary education, female (number)',
        ),
      keyvariable: true,
    });
    additional.push({
      name: 'Additional male children in upper secondary education',
      value:
        (improved - original) *
        popdata.getvalue(
          _iso,
          _year,
          'School age population, upper secondary education, male (number)',
        ),
      keyvariable: true,
    });
  } else if (_outcome == 'INVPRIMARYTEACHERS') {
    additional.push({
      name: 'Additional primary-school teachers (number)',
      value:
        (improved - original) *
        popdata.getvalue(
          _iso,
          _year,
          'School age population, primary education, both sexes (number)',
        ),
      keyvariable: true,
    });
  } else if (_outcome == 'INVLOWERTEACHERS') {
    additional.push({
      name: 'Additional lower-school teachers (number)',
      value:
        (improved - original) *
        popdata.getvalue(
          _iso,
          _year,
          'School age population, lower secondary education, both sexes (number)',
        ),
      keyvariable: true,
    });
  } else if (_outcome == 'INVUPPERTEACHERS') {
    additional.push({
      name: 'Additional upper-school teachers (number)',
      value:
        (improved - original) *
        popdata.getvalue(
          _iso,
          _year,
          'School age population, upper secondary education, both sexes (number)',
        ),
      keyvariable: true,
    });
  } else if (_outcome == 'Stunting prevalence (% of population)') {
    additional.push({
      name: 'Children < 5 who no longer experience stunting',
      value: (-(improved - original) / 100) * popU5,
      keyvariable: true,
    }); // stunting goes the other way, i.e. improvement means a lower prevalence, so reverse the sign
  } else if (_outcome == 'Hospital beds (per 1,000 people)') {
    additional.push({
      name: 'Additional hospital beds',
      value: ((improved - original) / 1000) * popTotal,
      keyvariable: true,
    });
  } else if (_outcome == 'Nurses (per 1,000 people)') {
    additional.push({
      name: 'Additional nurses',
      value: ((improved - original) / 1000) * popTotal,
      keyvariable: true,
    });
  }

  return additional;
}

function computeSpecialResults(
  _iso,
  _year,
  _outcome,
  _improved,
  _original,
  _additionalGrpc,
) {
  var special_results = [];

  var popBirths = popdata.getvalue(_iso, _year, 'Number of births');
  var popTotal = popdata.getvalue(_iso, _year, 'Population, total');
  const outcomeObject = outcomesMap.get(_outcome);

  if (_outcome == 'U5MSURV') {
    let livesSaved = Math.round(((_improved - _original) / 100) * popBirths);
    let costPerLife =
      livesSaved > 0 ? (popTotal * _additionalGrpc) / livesSaved : NaN;
    special_results.push({
      name: 'Cost per under-5 life saved',
      value: costPerLife,
      dp: 0,
    });
  }
  if (_outcome == 'MMRSURV') {
    let livesSaved = Math.round(((_improved - _original) / 100) * popBirths);
    let costPerLife =
      livesSaved > 0 ? (popTotal * _additionalGrpc) / livesSaved : NaN;
    special_results.push({
      name: 'Cost per maternal life saved',
      value: costPerLife,
      dp: 0,
    });
  }
  if (_outcome == 'Neonatal survival') {
    let livesSaved = Math.round(((_improved - _original) / 100) * popBirths);
    let costPerLife =
      livesSaved > 0 ? (popTotal * _additionalGrpc) / livesSaved : NaN;
    special_results.push({
      name: 'Cost per neonatal life saved',
      value: costPerLife,
      dp: 0,
    });
  }
  if (_outcome == 'Hospital beds (per 1,000 people)') {
    let additionalHospitalBeds = Math.round(
      ((_improved - _original) / 1000) * popTotal,
    );
    let costPerBed =
      additionalHospitalBeds > 0
        ? (popTotal * _additionalGrpc) / additionalHospitalBeds
        : NaN;
    special_results.push({
      name: 'Cost per additional hospital bed',
      value: costPerBed,
      dp: 0,
    });
  }
  if (_outcome == 'Nurses (per 1,000 people)') {
    let additionalNurses = Math.round(
      ((_improved - _original) / 1000) * popTotal,
    );
    let costPerNurse =
      additionalNurses > 0
        ? (popTotal * _additionalGrpc) / additionalNurses
        : NaN;
    special_results.push({
      name: 'Cost per additional nurse',
      value: costPerNurse,
      dp: 0,
    });
  }
  if (
    outcomeObject.isStandardPopulationIndicator ||
    _outcome == 'PRIMARYSCHOOL' ||
    _outcome == 'LOWERSCHOOL' ||
    _outcome == 'UPPERSCHOOL' ||
    _outcome == 'U5MSURV' ||
    _outcome == 'Stunting prevalence (% of population)'
  ) {
    const maximum = outcomeObject.fixedExtent[1];
    let proportion = (_improved - _original) / (maximum - _original);
    let name;
    if (_outcome == 'Stunting prevalence (% of population)') {
      name = 'Reduction in stunting as a proportion of those who are stunted';
      proportion = (_improved - _original) / _original;
    } else if (_outcome == 'U5MSURV') {
      name = 'Proportion of under-5 children who do not survive';
    } else {
      name = `Proportion of those who do not have access to ${outcomeObject.name}`;
    }

    const result = {
      name: name,
      value: proportion,
      dp: 3,
    };
    special_results.push(result);
  }
  return special_results;
}

function getPopulationResults(_iso, _year, _outcome) {
  results = [];
  if (_outcome == 'PRIMARYSCHOOL') {
    results.push({
      name: 'School age population, primary education, both sexes (number)',
      value: popdata.getvalue(
        _iso,
        _year,
        'School age population, primary education, both sexes (number)',
      ),
    });
    results.push({
      name: 'School age population, primary education, female (number)',
      value: popdata.getvalue(
        _iso,
        _year,
        'School age population, primary education, female (number)',
      ),
    });
    results.push({
      name: 'School age population, primary education, male (number)',
      value: popdata.getvalue(
        _iso,
        _year,
        'School age population, primary education, male (number)',
      ),
    });
  } else if (_outcome == 'LOWERSCHOOL') {
    results.push({
      name: 'School age population, lower secondary education, both sexes (number)',
      value: popdata.getvalue(
        _iso,
        _year,
        'School age population, lower secondary education, both sexes (number)',
      ),
    });
    results.push({
      name: 'School age population, lower secondary education, female (number)',
      value: popdata.getvalue(
        _iso,
        _year,
        'School age population, lower secondary education, female (number)',
      ),
    });
    results.push({
      name: 'School age population, lower secondary education, male (number)',
      value: popdata.getvalue(
        _iso,
        _year,
        'School age population, lower secondary education, male (number)',
      ),
    });
  } else if (_outcome == 'UPPERSCHOOL') {
    results.push({
      name: 'School age population, upper secondary education, both sexes (number)',
      value: popdata.getvalue(
        _iso,
        _year,
        'School age population, upper secondary education, both sexes (number)',
      ),
    });
    results.push({
      name: 'School age population, upper secondary education, female (number)',
      value: popdata.getvalue(
        _iso,
        _year,
        'School age population, upper secondary education, female (number)',
      ),
    });
    results.push({
      name: 'School age population, upper secondary education, male (number)',
      value: popdata.getvalue(
        _iso,
        _year,
        'School age population, upper secondary education, male (number)',
      ),
    });
  }
  return results;
}

function coverageObject(_outcome, _original, _improved) {
  var outcome_name = outcomesMap.get(_outcome).name;
  return [
    {
      name: `historical ${outcome_name} coverage`,
      value: _original,
      keyvariable: true,
    },
    {
      name: `improved ${outcome_name} coverage`,
      value: _improved,
      keyvariable: true,
    },
  ];
}

function computeResult(
  _iso,
  _year,
  _outcome,
  _grpc,
  _grpcOrig,
  _govImprovement,
  _epsilon = 0,
) {
  let outcomeObj = outcomesMap.get(_outcome);
  var fitted = compute(_iso, _year, _outcome, _grpcOrig, {model: null});
  var bInterp = outcomeObj.isInterpolated;
  var original = popdata.getvalue(_iso, _year, _outcome, bInterp);

  // some outcomes require transformation to a different working quantity, e.g. their inverse:
  // apply this transformation for the original quantity
  if (outcomeObj.hasOwnProperty('transform')) {
    original = outcomeObj.transform(original);
  }
  let outcome_name = outcomeObj.name;

  // treat zero as "no data"
  if (original === 0 || isNaN(original)) {
    return {error: [outcome_name + ' not available for ' + _year]};
  }
  var improved = compute(_iso, _year, _outcome, _grpc, _govImprovement);
  if (isNaN(improved)) {
    let outcome_name = outcomeObj.name;
    var errs = ['Unable to calculate ' + outcome_name + ', ' + _year];
    // temporary hack to check governance values
    let govresults = computegovernance(_iso, _year, _govImprovement, _grpc);
    var hasNan = false;
    govresults.forEach(function (v) {
      hasNan = hasNan || isNaN(v);
    });
    if (hasNan) {
      errs.push('Governance measures data unavailable');
    }
    return {error: errs};
  }
  let govresults = computegovernance(_iso, _year, _govImprovement, _grpc);
  var residual = original - fitted;
  var limit = outcomeObj.target;

  // Transform the limit since it is applied to the transformed variable
  if (outcomeObj.hasOwnProperty('transform')) {
    limit = outcomeObj.transform(limit);
  }

  // If the observed value is greater than the target value,
  // set the limit to be the hard upper limit
  if (original > limit) {
    limit = outcomeObj.fixedExtent[1];
  }
  improved = Math.min(Math.max(improved + residual, 0), limit);
  if (Math.abs(improved - original) < _epsilon) {
    improved = original;
  }

  // For outcomes modelled using transformed quantities, we need
  // to convert back to the original quantity for the computed
  // results
  if (outcomeObj.hasOwnProperty('untransform')) {
    fitted = outcomeObj.untransform(fitted);
    improved = outcomeObj.untransform(improved);
    original = outcomeObj.untransform(original);
  }

  var ret = {
    error: null,
    original: original,
    improved: improved,
    fitted: fitted,
    population: popdata.getvalue(_iso, _year, 'Population, total'),
    additional: computeAdditionalResults(
      _iso,
      _year,
      _outcome,
      improved,
      original,
    ),
    special: computeSpecialResults(
      _iso,
      _year,
      _outcome,
      improved,
      original,
      _grpc - _grpcOrig,
    ),
    gov: govresults,
    incomelevel: popdata.getstring(_iso, _year, 'incomelevel'),
    region: popdata.getstring(_iso, _year, 'region'),
    coverage: coverageObject(_outcome, original, improved),
  };

  return ret;
}

function convertNumber(s) {
  // utility function; as +() but ensures null strings convert to NaN
  if (!s) {
    return NaN;
  } else return +s;
}

function typeAndSetPopulation(d) {
  var e = {};

  e.CORRUPTION = convertNumber(d['Control of Corruption: Estimate']);
  e.Country = d['countryname'];
  e.GOVEFFECT = convertNumber(d['Government Effectiveness: Estimate']);
  e.GRPERCAP = convertNumber(
    d['Government revenue per capita (constant 2015 USD)'],
  );
  if (e.GRPERCAP < 0.0001) {
    // zero GRPC indicates no data, so mark clearly by setting to NaN
    e.GRPERCAP = NaN;
  }
  e.IMUNISATION = convertNumber(
    d['Immunization, DPT (% of children ages 12-23 months)'],
  );
  e.ISO = d['countrycode'];
  e.POLSTAB = convertNumber(
    d['Political Stability and Absence of Violence/Terrorism: Estimate'],
  );
  e.REGQUALITY = convertNumber(d['Regulatory Quality: Estimate']);
  e.RULELAW = convertNumber(d['Rule of Law: Estimate']);
  e.SANITBASIC = convertNumber(
    d['People using at least basic sanitation services (% of population)'],
  );
  e.SANITSAFE = convertNumber(
    d['People using safely managed sanitation services (% of population)'],
  );
  e.SCHOOLPERC = convertNumber(d['School percent']);
  e.VOICE = convertNumber(d['Voice and Accountability: Estimate']);
  e.WATERBASIC = convertNumber(
    d['People using at least basic drinking water services (% of population)'],
  );
  e.WATERSAFE = convertNumber(
    d['People using safely managed drinking water services (% of population)'],
  );
  e.U5MSURV = convertNumber(d['U5 survival %']);
  e.MMRSURV = convertNumber(d['Maternal survival rate %']);
  e['Neonatal survival'] = convertNumber(d['Neonatal survival']);

  e['Population, total'] = convertNumber(d['Pop total']);
  e['Pop < 5'] = convertNumber(d['Pop<5']);
  e['Pop < 18'] = convertNumber(d['Pop <18']);
  e['Number of females aged 15-49'] = convertNumber(d['Female Pop15-49']);
  e['Children survive to 1 year'] = convertNumber(
    d['Number of infants surviving to 1yr'],
  );
  e['Number of births'] = convertNumber(d['Number of births']);
  e['countrycode'] = d['countrycode'];
  e['countryname'] = d['countryname'];
  e['year'] = convertNumber(d['year']);
  e['incomelevel'] = d['incomelevel'];
  e['Number of children surviving to five'] = convertNumber(
    d['Number of children surviving to five'],
  );
  e['region'] = d['region'];
  e.PRIMARYSCHOOL = convertNumber(d['In school: Primary school']);
  e.LOWERSCHOOL = convertNumber(d['In school: Lower school']);
  e.UPPERSCHOOL = convertNumber(d['In school: Upper school']);
  e['School age population, primary education, both sexes (number)'] =
    convertNumber(
      d['School age population, primary education, both sexes (number)'],
    );
  e['School age population, primary education, female (number)'] =
    convertNumber(
      d['School age population, primary education, female (number)'],
    );
  e['School age population, primary education, male (number)'] = convertNumber(
    d['School age population, primary education, male (number)'],
  );
  e['School age population, lower secondary education, both sexes (number)'] =
    convertNumber(
      d[
        'School age population, lower secondary education, both sexes (number)'
      ],
    );
  e['School age population, lower secondary education, female (number)'] =
    convertNumber(
      d['School age population, lower secondary education, female (number)'],
    );
  e['School age population, lower secondary education, male (number)'] =
    convertNumber(
      d['School age population, lower secondary education, male (number)'],
    );
  e['School age population, upper secondary education, both sexes (number)'] =
    convertNumber(
      d[
        'School age population, upper secondary education, both sexes (number)'
      ],
    );
  e['School age population, upper secondary education, female (number)'] =
    convertNumber(
      d['School age population, upper secondary education, female (number)'],
    );
  e['School age population, upper secondary education, male (number)'] =
    convertNumber(
      d['School age population, upper secondary education, male (number)'],
    );
  e['INVPRIMARYTEACHERS'] = convertNumber(
    d['Primary school teachers to pupils'],
  );
  if (e.INVPRIMARYTEACHERS < 0.0001) {
    // zero INVPRIMARYTEACHERS indicates no data, so mark clearly by setting to NaN
    e.INVPRIMARYTEACHERS = NaN;
  }
  e['PRIMARYTEACHERS'] = convertNumber(d['Primary school pupils to teachers']);
  e['INVLOWERTEACHERS'] = convertNumber(d['Lower school teachers to pupils']);
  if (e.INVLOWERTEACHERS < 0.0001) {
    // zero INVLOWERTEACHERS indicates no data, so mark clearly by setting to NaN
    e.INVLOWERTEACHERS = NaN;
  }
  e['LOWERTEACHERS'] = convertNumber(d['Lower school pupils to teachers']);
  e['INVUPPERTEACHERS'] = convertNumber(d['Upper school teachers to pupils']);
  if (e.INVUPPERTEACHERS < 0.0001) {
    // zero INVUPPERTEACHERS indicates no data, so mark clearly by setting to NaN
    e.INVUPPERTEACHERS = NaN;
  }
  e['UPPERTEACHERS'] = convertNumber(d['Upper school pupils to teachers']);
  e['Access to electricity (% of population)'] = convertNumber(
    d['Access to electricity (% of population)'],
  );
  e['Access to clean fuels and technologies for cooking (% of population)'] =
    convertNumber(
      d['Access to clean fuels and technologies for cooking (% of population)'],
    );
  e['Stunting prevalence (% of population)'] = convertNumber(
    d[
      'Prevalence of stunting, height for age (modeled estimate, % of children under 5)'
    ],
  );
  e['Hospital beds (per 1,000 people)'] = convertNumber(
    d['Hospital beds (per 1,000 people)'],
  );
  e['Nurses (per 1,000 people)'] = convertNumber(d['Nurses (per 1000 people)']);

  e['People with at least one social protection (% of population)'] = convertNumber(
    d['People with at least one social protection (% of population)'],
  );
  return e;
}

function getRevenue(_iso, _year, _revenue) {
  var ret;
  var grpercap = popdata.getvalue(_iso, _year, 'GRPERCAP', true);
  var total_population = popdata.getvalue(_iso, _year, 'Population, total');

  if (isNaN(grpercap) || grpercap == 0) {
    return undefined;
  }

  var method_to_use = _revenue.method;
  if (_revenue.method == 'file') {
    method_to_use = _revenue.file_method;
  }

  if (method_to_use == 'percentage') {
    var proportion_increase_grpc;
    if (_revenue.method == 'file') {
      proportion_increase_grpc =
        revdata.getvalue(_iso, _year, 'REVENUE') / 100.0;
      if (isNaN(proportion_increase_grpc)) {
        proportion_increase_grpc = 0;
      }
    } else {
      proportion_increase_grpc = _revenue.govRevenue;
    }
    let newAbsRev = grpercap * proportion_increase_grpc * total_population;
    let additionalPerCapita = grpercap * proportion_increase_grpc;
    ret = {
      'percentage increase': proportion_increase_grpc,
      'new absolute revenue': newAbsRev,
      'additional revenue per capita': additionalPerCapita,
      'new grpc': grpercap + additionalPerCapita,
      'historical grpc': grpercap,
      'historical total revenue': grpercap * total_population,
    };
  } else if (method_to_use == 'pc') {
    var additional_revenue_per_capita_dollars;
    if (_revenue.method == 'file') {
      additional_revenue_per_capita_dollars = revdata.getvalue(
        _iso,
        _year,
        'REVENUE',
      );
      if (isNaN(additional_revenue_per_capita_dollars)) {
        additional_revenue_per_capita_dollars = 0;
      }
    } else {
      additional_revenue_per_capita_dollars = _revenue.pcGovRev;
    }
    let newGRPC = grpercap + additional_revenue_per_capita_dollars;
    let newGovRev = newGRPC / grpercap - 1;
    let newAbsRev = grpercap * newGovRev * total_population;
    ret = {
      'percentage increase': newGovRev,
      'new absolute revenue': newAbsRev,
      'additional revenue per capita': additional_revenue_per_capita_dollars,
      'new grpc': newGRPC,
      'historical grpc': grpercap,
      'historical total revenue': grpercap * total_population,
    };
  } else {
    // method "absolute"

    let additional_revenue_dollars;
    if (_revenue.method == 'file') {
      additional_revenue_dollars = revdata.getvalue(_iso, _year, 'REVENUE');
      if (isNaN(additional_revenue_dollars)) {
        additional_revenue_dollars = 0;
      }
    } else {
      additional_revenue_dollars = _revenue.absGovRev;
    }
    let newGRPC = grpercap + additional_revenue_dollars / total_population;
    let newGovRev = newGRPC / grpercap - 1;
    var additionalPerCapita = additional_revenue_dollars / total_population;
    ret = {
      'percentage increase': newGovRev,
      'new absolute revenue': additional_revenue_dollars,
      'additional revenue per capita': additionalPerCapita,
      'new grpc': newGRPC,
      'historical grpc': grpercap,
      'historical total revenue': grpercap * total_population,
    };
  }

  return ret;
}

function hasCoverageValueReachedSaturation(value, outcomeObject) {
  if (
    outcomeObject.hasOwnProperty('isNonSaturating') &&
    outcomeObject.isNonSaturing
  ) {
    return false;
  }
  if (
    outcomeObject.hasOwnProperty('isNegativeDeltaImprovement') &&
    outcomeObject.isNegativeDeltaImprovement
  ) {
    return value <= outcomeObject.target;
  } else {
    return value >= outcomeObject.target;
  }
}

function getCoverageSaturationWarningText(outcomeObject) {
  var text = '';

  if (
    outcomeObject.hasOwnProperty('isNonSaturating') &&
    outcomeObject.isNonSaturing
  ) {
    return text;
  }

  var maxOrMin = '';
  var hasWarning = false;

  if (
    outcomeObject.hasOwnProperty('isNegativeDeltaImprovement') &&
    outcomeObject.isNegativeDeltaImprovement
  ) {
    maxOrMin = 'minimum';
  } else {
    maxOrMin = 'maximum';
  }

  var targetText = `${outcomeObject.target}${outcomeObject.isPercentage ? '%' : ''}`;
  text = `Warning: indicator base value saturates i.e. achieves ${maxOrMin} coverage (${targetText}) within projection period: population results may fall to zero`;

  return text;
}
