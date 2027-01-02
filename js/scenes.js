// Guided visual scenes: playing surfaces drawn once, with named regions that light up as a lesson reaches them.
// Region ids match tools/guided.py. Each region: n = name shown on screen, s = its shape (SVG), at = where its label sits.
const L = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const C = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
const R = (x, y, w, h, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
const P = d => `<path d="${d}"/>`;

// ---------- basketball court (NBA, 94 x 50 ft at 10 units a foot) ----------
const half = f => {   // one end of the court; f mirrors it to the right
  const x = v => f ? 940 - v : v, sw = f ? 1 : 0;
  return L(x(40), 220, x(40), 280) + C(x(52.5), 250, 7.5) + R(f ? 750 : 0, 170, 190, 160) + C(x(190), 250, 60)
    + L(x(0), 30, x(140), 30) + L(x(0), 470, x(140), 470) + P(`M${x(140)} 30 A237.5 237.5 0 0 ${1 - sw} ${x(140)} 470`) + P(`M${x(52.5)} 210 A40 40 0 0 ${1 - sw} ${x(52.5)} 290`);
};
const court = {
  spots: { pg: { n: 'Point guard', mk: 'PG', at: [310, 250] }, sg: { n: 'Shooting guard', mk: 'SG', at: [255, 85] }, sf: { n: 'Small forward', mk: 'SF', at: [255, 415] }, pf: { n: 'Power forward', mk: 'PF', at: [150, 345] }, c: { n: 'Centre', mk: 'C', at: [105, 215] } },
  vb: '-12 -12 964 524', cls: 'sc-court',
  base: R(0, 0, 940, 500) + L(470, 0, 470, 500) + C(470, 250, 60) + C(470, 250, 20) + half(0) + half(1),
  regions: {
    basket: { n: 'Basket and backboard', s: C(52.5, 250, 16) + R(34, 214, 12, 72, 3), at: [80, 160], mv: 'M230 330 Q120 200 55 250' },
    paint: { n: 'The paint (the key)', s: R(0, 170, 190, 160), at: [95, 360] },
    restricted: { n: 'Restricted area', s: P('M52.5 210 A40 40 0 0 1 52.5 290 Z'), at: [140, 205] },
    ftline: { n: 'Free-throw line', s: P('M190 170 L190 330') + C(190, 250, 60), at: [190, 155], mv: 'M200 250 L55 250' },
    three: { n: 'Three-point line', s: P('M0 30 L140 30 A237.5 237.5 0 0 1 140 470 L0 470'), at: [300, 120], mv: 'M300 160 Q170 120 55 250' },
    corner3: { n: 'Corner three', s: R(0, 0, 140, 30) + R(0, 470, 140, 30), at: [70, 455] },
    halfcourt: { n: 'Half-court line', s: R(464, 0, 12, 500), at: [470, 30], mv: 'M760 300 Q620 330 380 280' },
    center: { n: 'Centre circle', s: C(470, 250, 60), at: [470, 170] },
    sideline: { n: 'Sidelines and baselines', s: P('M0 0 H940 V500 H0 Z'), at: [700, 480] },
    wing: { n: 'The wing', s: P('M190 40 L320 70 L320 160 L190 170 Z') + P('M190 460 L320 430 L320 340 L190 330 Z'), at: [255, 60] },
    top: { n: 'Top of the key', s: C(310, 250, 45), at: [310, 315] },
  },
};

// ---------- hockey rink (200 x 85 ft at 5 units a foot, benches below) ----------
const rinkEnd = f => { const x = v => f ? 1000 - v : v;
  return L(x(55), 12, x(55), 413) + P(`M${x(55)} 182.5 A30 30 0 0 ${f ? 0 : 1} ${x(55)} 242.5`) + R(f ? 945 : 38, 197.5, 17, 30, 2)
    + C(x(155), 102.5, 75) + C(x(155), 322.5, 75) + C(x(155), 102.5, 4) + C(x(155), 322.5, 4) + C(x(320), 102.5, 4) + C(x(320), 322.5, 4); };
const rink = {
  spots: { c: { n: 'Centre', mk: 'C', at: [760, 212] }, lw: { n: 'Left wing', mk: 'LW', at: [780, 95] }, rw: { n: 'Right wing', mk: 'RW', at: [780, 330] }, ld: { n: 'Defence', mk: 'D', at: [650, 120] }, rd: { n: 'Defence', mk: 'D', at: [650, 305] }, g: { n: 'Goalie', mk: 'G', at: [80, 212] } },
  vb: '-10 -10 1020 500', cls: 'sc-rink',
  base: R(0, 0, 1000, 425, 140) + `<g class="red">${L(500, 0, 500, 425)}${rinkEnd(0).match(/<line[^>]*>/)[0]}${rinkEnd(1).match(/<line[^>]*>/)[0]}</g>` + `<g class="blue">${R(372, 0, 6, 425)}${R(622, 0, 6, 425)}</g>`
    + C(500, 212.5, 75) + C(500, 212.5, 4) + rinkEnd(0).replace(/<line[^>]*>/, '') + rinkEnd(1).replace(/<line[^>]*>/, '')
    + R(300, 438, 170, 34, 4) + R(530, 438, 170, 34, 4) + R(475, 438, 50, 34, 4)
    + '<text x="385" y="460" class="sl">Team benches</text><text x="615" y="460" class="sl">Team benches</text>',
  regions: {
    net: { n: 'The net', s: R(30, 192, 26, 40, 4), at: [130, 150], mv: 'M260 300 L45 212' },
    crease: { n: 'Goal crease', s: P('M55 182.5 A30 30 0 0 1 55 242.5 Z'), at: [150, 280] },
    blue: { n: 'Blue lines', s: R(366, 0, 18, 425) + R(616, 0, 18, 425), at: [375, 30], mv: 'M500 260 L720 260' },
    red: { n: 'Centre red line', s: R(494, 0, 12, 425), at: [500, 395] },
    goalline: { n: 'Goal lines', s: R(51, 12, 8, 401) + R(941, 12, 8, 401), at: [55, 395], mv: 'M300 150 L975 300' },
    faceoff: { n: 'Faceoff circles', s: C(155, 102.5, 75) + C(155, 322.5, 75) + C(845, 102.5, 75) + C(845, 322.5, 75) + C(500, 212.5, 75), at: [155, 205] },
    centre: { n: 'Centre ice', s: C(500, 212.5, 75), at: [500, 120] },
    neutral: { n: 'Neutral zone', s: R(378, 0, 244, 425), at: [440, 300] },
    ozone: { n: 'Offensive zone', s: P('M628 0 H860 A140 140 0 0 1 1000 140 V285 A140 140 0 0 1 860 425 H628 Z'), at: [800, 212] },
    dzone: { n: 'Defensive zone', s: P('M372 0 H140 A140 140 0 0 0 0 140 V285 A140 140 0 0 0 140 425 H372 Z'), at: [250, 212] },
    boards: { n: 'The boards', s: R(0, 0, 1000, 425, 140), at: [500, 15] },
    box: { n: 'Penalty box', s: R(475, 438, 50, 34, 4), at: [500, 400] },
    bench: { n: 'Team benches', s: R(300, 438, 170, 34, 4) + R(530, 438, 170, 34, 4), at: [385, 400] },
  },
};

// ---------- football (soccer) pitch (105 x 68 m at 10 units a metre) ----------
const pend = f => { const x = v => f ? 1050 - v : v;
  return R(f ? 885 : 0, 138.5, 165, 403) + R(f ? 995 : 0, 248.5, 55, 183) + C(x(110), 340, 3) + P(`M${x(165)} 267 A91.5 91.5 0 0 ${f ? 0 : 1} ${x(165)} 413`) + R(f ? 1050 : -20, 303.4, 20, 73.2)
; };
const pitch = {
  spots: { gk: { n: 'Goalkeeper', mk: 'GK', at: [35, 340] }, cb: { n: 'Centre-back', mk: 'CB', at: [230, 340] }, fb: { n: 'Full-back', mk: 'FB', at: [250, 130] }, mf: { n: 'Midfield', mk: 'MF', at: [470, 340] }, w: { n: 'Winger', mk: 'W', at: [720, 110] }, st: { n: 'Striker', mk: 'ST', at: [820, 340] } },
  vb: '-34 -14 1118 708', cls: 'sc-pitch',
  base: R(0, 0, 1050, 680) + P('M0 10 A10 10 0 0 0 10 0 M1040 0 A10 10 0 0 0 1050 10 M1050 670 A10 10 0 0 0 1040 680 M10 680 A10 10 0 0 0 0 670') + L(525, 0, 525, 680) + C(525, 340, 91.5) + C(525, 340, 3) + pend(0) + pend(1),
  regions: {
    goal: { n: 'The goal', s: R(-24, 296, 26, 88, 3), at: [40, 290] },
    box: { n: 'Penalty area', s: R(0, 138.5, 165, 403), at: [82, 125] },
    six: { n: 'Six-yard box (goal area)', s: R(0, 248.5, 55, 183), at: [100, 450] },
    spot: { n: 'Penalty spot', s: C(110, 340, 14), at: [110, 375], mv: 'M110 340 L-8 318' },
    centre: { n: 'Centre circle', s: C(525, 340, 91.5), at: [525, 230] },
    halfway: { n: 'Halfway line', s: R(519, 0, 12, 680), at: [525, 25] },
    wings: { n: 'The wings', s: R(165, 0, 720, 110) + R(165, 570, 720, 110), at: [350, 55] },
    corner: { n: 'Corner arcs', s: C(0, 0, 22) + C(1050, 0, 22) + C(0, 680, 22) + C(1050, 680, 22), at: [60, 25], mv: 'M8 8 Q130 200 70 330' },
    touch: { n: 'Touchlines', s: R(0, -6, 1050, 12) + R(0, 674, 1050, 12), at: [780, 660], mv: 'M600 680 Q560 560 470 520' },
    midfield: { n: 'Midfield', s: R(365, 110, 320, 460), at: [700, 300] },
    defence: { n: 'Defensive third', s: R(165, 110, 200, 460), at: [265, 590] },
    attack: { n: 'Attacking third', s: R(685, 110, 200, 460), at: [785, 590] },
  },
};

// ---------- gridiron (120 x 53.3 yd at 10 units a yard) ----------
const yards = Array.from({ length: 21 }, (_, i) => 100 + i * 50).map(x => L(x, 0, x, 533)).join('')
  + Array.from({ length: 99 }, (_, i) => 110 + i * 10).filter(x => x % 50).map(x => L(x, 200, x, 210) + L(x, 323, x, 333)).join('')
  + [10, 20, 30, 40, 50, 40, 30, 20, 10].map((n, i) => `<text x="${200 + i * 100}" y="80" class="yd">${n}</text><text x="${200 + i * 100}" y="470" class="yd">${n}</text>`).join('');
const gridiron = {
  spots: { qb: { n: 'Quarterback', mk: 'QB', at: [555, 266] }, rb: { n: 'Running back', mk: 'RB', at: [480, 266] }, wr: { n: 'Wide receiver', mk: 'WR', at: [625, 60] }, te: { n: 'Tight end', mk: 'TE', at: [628, 345] }, ol: { n: 'Offensive line', mk: 'OL', at: [628, 190] }, dl: { n: 'Defensive line', mk: 'DL', at: [705, 190] }, lb: { n: 'Linebacker', mk: 'LB', at: [775, 290] }, cbk: { n: 'Cornerback', mk: 'CB', at: [730, 60] }, s: { n: 'Safety', mk: 'S', at: [900, 230] } },
  vb: '-40 -12 1280 557', cls: 'sc-grid',
  base: R(0, 0, 1200, 533) + `<g class="ez">${R(0, 0, 100, 533)}${R(1100, 0, 100, 533)}</g>` + yards + `<g class="gp">${L(-20, 236, -20, 297) + L(-20, 266.5, -36, 266.5) + L(1220, 236, 1220, 297) + L(1220, 266.5, 1236, 266.5)}</g>`,
  regions: {
    endzone: { n: 'End zone', s: R(1100, 0, 100, 533), at: [1150, 270], mv: 'M800 300 Q950 360 1150 260' },
    posts: { n: 'Goalposts', s: R(1212, 228, 20, 78, 4), at: [1150, 215], mv: 'M850 266 Q1050 200 1225 266' },
    scrimmage: { n: 'Line of scrimmage', s: R(645, 0, 10, 533), at: [650, 140] },
    firstdown: { n: 'First-down line (10 yards to gain)', s: R(745, 0, 10, 533) + R(655, 255, 90, 22, 4), at: [750, 300], mv: 'M600 266 L760 266' },
    pocket: { n: 'Backfield and pocket', s: R(560, 190, 80, 150, 10), at: [580, 365] },
    deep: { n: 'Receivers and secondary', s: R(760, 30, 280, 473, 10), at: [900, 140], mv: 'M600 266 Q780 60 960 110' },
    midfield: { n: '50-yard line', s: R(594, 0, 12, 533), at: [600, 20] },
    redzone: { n: 'Red zone (inside the 20)', s: R(900, 0, 200, 533), at: [1000, 500] },
    hash: { n: 'Hash marks', s: R(105, 195, 990, 20) + R(105, 318, 990, 20), at: [300, 230] },
    sideline: { n: 'Sidelines', s: R(0, -8, 1200, 14) + R(0, 527, 1200, 14), at: [300, 515] },
  },
};

// ---------- baseball diamond ----------
const diamond = {
  spots: { p: { n: 'Pitcher', mk: 'P', at: [300, 379] }, ca: { n: 'Catcher', mk: 'C', at: [300, 518] }, b1: { n: 'First base', mk: '1B', at: [445, 350] }, b2: { n: 'Second base', mk: '2B', at: [360, 285] }, ss: { n: 'Shortstop', mk: 'SS', at: [240, 285] }, b3: { n: 'Third base', mk: '3B', at: [155, 350] }, lf: { n: 'Left field', mk: 'LF', at: [150, 235] }, cf: { n: 'Centre field', mk: 'CF', at: [300, 175] }, rf: { n: 'Right field', mk: 'RF', at: [450, 235] } },
  vb: '0 120 600 410', cls: 'sc-diamond', fs: 21,
  base: `<g class="grass">${P('M300 500 L64 264 A335 335 0 0 1 536 264 Z')}</g><g class="dirt">${P('M300 500 L415 385 A165 165 0 0 0 185 385 Z')}</g><g class="infg">${P('M300 470 L397 373 L300 276 L203 373 Z')}</g>` + P('M300 500 L0 200 M300 500 L600 200')
    + P('M300 500 L427 373 L300 246 L173 373 Z') + C(300, 379, 18) + R(420, 366, 14, 14) + R(293, 239, 14, 14) + R(166, 366, 14, 14) + P('M292 492 h16 v8 l-8 8 l-8 -8 Z')
    + R(450, 455, 90, 22, 4) + R(60, 455, 90, 22, 4) + '<text x="495" y="471" class="sl">Dugout</text><text x="105" y="471" class="sl">Dugout</text>',
  regions: {
    home: { n: 'Home plate', s: C(300, 500, 22), at: [300, 515] },
    mound: { n: "Pitcher's mound", s: C(300, 379, 22), at: [300, 350], mv: 'M300 379 L300 492' },
    first: { n: 'First base', s: C(427, 373, 20), at: [470, 360] },
    second: { n: 'Second base', s: C(300, 246, 20), at: [300, 220] },
    third: { n: 'Third base', s: C(173, 373, 20), at: [130, 360] },
    infield: { n: 'Infield', s: P('M300 500 L415 385 A165 165 0 0 0 185 385 Z'), at: [300, 420] },
    outfield: { n: 'Outfield', s: P('M64 264 A335 335 0 0 1 536 264 L415 385 A165 165 0 0 0 185 385 Z'), at: [300, 190] },
    fence: { n: 'Outfield fence', s: P('M64 264 A335 335 0 0 1 536 264 L528 256 A324 324 0 0 0 72 256 Z'), at: [300, 140], mv: 'M300 495 Q360 260 410 135' },
    foul: { n: 'Foul lines', s: P('M300 500 L0 200 L8 196 L300 488 L592 196 L600 200 Z'), at: [520, 250] },
    dugout: { n: 'Dugouts', s: R(450, 455, 90, 22, 4) + R(60, 455, 90, 22, 4), at: [495, 445] },
    paths: { n: 'Base paths', s: P('M300 500 L427 373 L300 246 L173 373 Z'), at: [380, 300], mv: 'M300 500 L427 373 L300 246 L173 373 L300 500' },
  },
};

// ---------- tennis court (23.77 x 10.97 m at 30 units a metre) ----------
const tennis = {
  vb: '-24 -24 761 377', cls: 'sc-tennis',
  base: R(0, 0, 713, 329) + L(0, 41, 713, 41) + L(0, 288, 713, 288) + L(164.5, 41, 164.5, 288) + L(548.5, 41, 548.5, 288) + L(164.5, 164.5, 548.5, 164.5) + L(0, 164.5, 8, 164.5) + L(705, 164.5, 713, 164.5) + `<g class="netl">${L(356.5, -14, 356.5, 343)}</g>`,
  regions: {
    baseline: { n: 'Baselines', s: R(-6, 0, 12, 329) + R(707, 0, 12, 329), at: [40, 345], mv: 'M20 250 Q356 120 690 80' },
    service: { n: 'Service boxes', s: R(164.5, 41, 192, 247) + R(356.5, 41, 192, 247), at: [260, 100], mv: 'M-10 200 Q250 60 480 100' },
    net: { n: 'The net', s: R(350, -14, 13, 357), at: [356.5, -2] },
    alley: { n: 'Doubles alleys', s: R(0, 0, 713, 41) + R(0, 288, 713, 41), at: [600, 20] },
    mark: { n: 'Centre marks', s: C(4, 164.5, 12) + C(709, 164.5, 12), at: [60, 164.5] },
    court: { n: 'The court', s: R(0, 0, 713, 329), at: [530, 310] },
  },
};


// ---------- human body (front view) ----------
const E = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
const body = {
  vb: '0 0 300 560', cls: 'sc-body', fs: 21,
  base: `<g class="skin">${P('M150 14 C176 14 190 34 190 58 C190 84 174 100 162 104 L164 118 C196 122 222 130 232 146 C242 170 248 220 254 268 C258 296 262 318 260 330 C256 338 246 336 244 326 L232 262 C228 238 222 210 216 196 L212 270 C214 300 214 320 210 336 L200 520 C200 536 186 540 176 536 L164 372 L156 340 L144 340 L136 372 L124 536 C114 540 100 536 100 520 L90 336 C86 320 86 300 88 270 L84 196 C78 210 72 238 68 262 L56 326 C54 336 44 338 40 330 C38 318 42 296 46 268 C52 220 58 170 68 146 C78 130 104 122 136 118 L138 104 C126 100 110 84 110 58 C110 34 124 14 150 14 Z')}</g>`
    + `<g class="spine">${L(150, 118, 150, 330)}</g>`,
  regions: {
    brain: { n: 'Brain', s: E(150, 46, 30, 22), at: [150, 84] },
    airway: { n: 'Airway (windpipe)', s: R(144, 100, 12, 46, 6), at: [200, 112] },
    thyroid: { n: 'Thyroid', s: E(150, 112, 14, 7), at: [215, 98] },
    lungs: { n: 'Lungs', s: E(124, 178, 22, 42) + E(176, 178, 22, 42), at: [150, 128] },
    heart: { n: 'Heart', s: P('M158 168 C166 156 184 160 182 176 C180 192 162 204 158 210 C154 204 136 192 134 176 C132 160 150 156 158 168 Z'), at: [235, 175] },
    liver: { n: 'Liver', s: P('M106 226 C120 214 168 216 172 230 C168 250 140 256 112 252 C104 246 102 234 106 226 Z'), at: [70, 225] },
    stomach: { n: 'Stomach', s: P('M178 226 C200 222 206 246 196 262 C186 274 166 270 166 256 C170 248 176 242 178 226 Z'), at: [238, 240] },
    pancreas: { n: 'Pancreas', s: E(158, 276, 26, 7), at: [235, 290] },
    kidneys: { n: 'Kidneys', s: E(122, 284, 10, 16) + E(178, 284, 10, 16), at: [70, 290] },
    intestines: { n: 'Intestines', s: P('M114 296 C140 288 166 288 188 296 C196 320 192 346 176 352 C160 358 140 358 124 352 C108 346 104 320 114 296 Z'), at: [150, 380] },
    bladder: { n: 'Bladder', s: E(150, 364, 13, 10), at: [215, 368] },
    spine: { n: 'Spine and spinal cord', s: R(146, 116, 8, 216, 4), at: [215, 320] },
    bones: { n: 'Bones (the femur)', s: R(110, 380, 16, 120, 8) + R(174, 380, 16, 120, 8), at: [70, 440] },
    muscles: { n: 'Muscles', s: E(76, 200, 13, 34) + E(224, 200, 13, 34), at: [76, 150] },
    skin: { n: 'Skin', s: E(52, 310, 12, 18), at: [50, 355] },
    blood: { n: 'Blood vessels', s: P('M156 186 L152 200 L150 330 M150 330 Q128 352 120 400 L114 520 M150 330 Q172 352 180 400 L186 520 M160 176 Q196 136 222 160 L240 290 M140 176 Q104 136 78 160 L60 290'), at: [235, 430], mv: 'M156 186 L150 330 Q128 352 120 400 L114 520' },
  },
};
export const SCENES = { court, rink, pitch, gridiron, diamond, tennis, body };
const reg = (sid, rid) => { const s = SCENES[sid]; return s && (s.regions[rid] || (s.spots || {})[rid]); };
export const sceneName = (sid, rid) => (reg(sid, rid) || {}).n || rid;
const geo = sid => { const v = SCENES[sid].vb.split(' ').map(Number); return { vx: v[0], vy: v[1], vw: v[2], vh: v[3], fs: SCENES[sid].fs || v[2] / (typeof innerWidth === 'number' && innerWidth <= 700 ? 29 : 34) }; };
const pl = h => h.replace(/<(path|circle|rect|line)\b/g, '<$1 pathLength="1"');   // outlines draw themselves on
// the whole scene: every region, the player spots, a ball for each play, and one label that moves between steps
export function sceneSVG(sid, on = [], label = '', opts = {}) {
  const s = SCENES[sid]; if (!s) return ''; const g = geo(sid), r0 = g.fs * 1.08;
  const regs = Object.entries(s.regions).map(([id, r]) => `<g class="rg${on.includes(id) ? ' on' : ''}" data-r="${id}">${pl(r.s)}${r.mv ? `<path class="trail" d="${r.mv}" pathLength="1"/><circle class="ball" r="${g.fs * 0.42}" style="offset-path:path('${r.mv}')"/>` : ''}</g>`).join('');
  const spots = Object.entries(s.spots || {}).map(([id, r]) => `<g class="rg mk${on.includes(id) ? ' on' : ''}" data-r="${id}" style="--x:${r.at[0]}px;--y:${r.at[1]}px"><circle cx="${r.at[0]}" cy="${r.at[1]}" r="${r0}"/><text x="${r.at[0]}" y="${r.at[1] + g.fs * 0.35}" font-size="${g.fs * 0.96}">${r.mk}</text></g>`).join('');
  return `<svg class="scene ${s.cls}${opts.spots ? ' withmk' : ''}" viewBox="${s.vb}" role="img" aria-label="Diagram"><g class="sbase">${s.base}</g>${regs}${spots}<g class="glab"><rect rx="1"/><text font-size="${g.fs}"></text></g></svg>`
    .replace('<g class="glab">', label === ' ' ? '<g class="glab" hidden>' : '<g class="glab">');
}
// light a step on a scene already on the page: regions fade, outlines draw, the label glides to its new place
export function sceneStep(svg, sid, on, label) {
  if (!svg || !SCENES[sid]) return;
  svg.querySelectorAll('.rg').forEach(e => e.classList.toggle('on', on.includes(e.dataset.r)));
  const lab = svg.querySelector('.glab'), first = on.map(r => [r, reg(sid, r)]).find(x => x[1]); if (!lab) return;
  if (!first) { lab.classList.remove('show'); return; }
  const g = geo(sid), [rid, r] = first, t = (label || r.n).slice(0, 40), w = t.length * g.fs * 0.56 + g.fs * 1.3, h = g.fs * 1.7;
  // the label takes the first nearby place that covers the fewest players (they only count when they are on show)
  const P = svg.classList.contains('withmk') ? Object.values(SCENES[sid].spots || {}) : r.mk ? [r] : [], m = g.fs * 1.1, d = g.fs * 2.1;
  const clampX = x => Math.min(Math.max(x, g.vx + w / 2 + 4), g.vx + g.vw - w / 2 - 4), clampY = y => Math.min(Math.max(y, g.vy + h / 2 + 2), g.vy + g.vh - h / 2 - 2);
  const side = w / 2 + m + 4; let best = null;
  (r.mk ? [[0, -d], [0, d], [side, 0], [-side, 0], [side * 0.8, -d], [-side * 0.8, -d], [side * 0.8, d], [-side * 0.8, d]] : [[0, 0], [0, -d], [0, d], [side, 0], [-side, 0], [side, -d], [-side, -d], [side, d], [-side, d], [0, -2 * d], [0, 2 * d]]).forEach(([dx, dy], i) => {
    const X = clampX(r.at[0] + dx), Y = clampY(r.at[1] + dy);
    const cost = P.reduce((n, o) => { const ox = w / 2 + m - Math.abs(o.at[0] - X), oy = h / 2 + m - Math.abs(o.at[1] - Y); return n + (ox > 2 && oy > 2 ? (o === r ? 2 : 1) * Math.min(1, 0.3 + oy / m) : 0); }, 0) + i * 0.02;
    if (!best || cost < best[0]) best = [cost, X, Y]; });
  const [, x, y] = best;
  const rect = lab.querySelector('rect'), tx = lab.querySelector('text');
  rect.setAttribute('x', -w / 2); rect.setAttribute('y', -h / 2); rect.setAttribute('width', w); rect.setAttribute('height', h); rect.setAttribute('rx', h / 2);
  tx.setAttribute('y', g.fs * 0.36); tx.textContent = t;
  lab.style.transform = `translate(${x}px, ${y}px)`; lab.classList.add('show');
}
