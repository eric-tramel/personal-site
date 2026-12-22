// Original pen drawings in a 144 × 108 space. Each capital M is a pen lift.
// Keep the strokes in drawing order, including construction lines and hatching.
export const pens = {
  ink:    ['#1a365d', 3.55, .97],
  bold:   ['#172f4b', 4.5, .95],
  fine:   ['#1c385d', 2.1, .88],
  pencil: ['#254063', 1.6, .63],
  red:    ['#b83821', 3, .93],
  wash:   ['#ecb23d', 8, .50],
} as const;

export type Stroke = [keyof typeof pens, string];
export type Drawing = Stroke[];

const robot: Drawing = [
  ['ink', 'M40 35 Q40 30 45 30 Q66 27 85 28 Q92 28 92 34 L93 54 Q93 59 89 59 Q68 62 44 61 Q40 61 40 56 L40 34'],
  ['fine', 'M42 31 L48 27 Q62 25 82 25 L90 28 M41 32 L35 36 Q34 48 35 57 L41 61 M36 52 L39 48 M36 47 L39 43 M36 42 L39 39'],
  ['ink', 'M34 40 Q28 40 30 50 L35 51 M93 38 Q100 36 98 47 L94 49'],
  ['wash', 'M50 43 L82 40 M53 48 L80 46'],
  ['ink', 'M50 39 C42 41 45 53 53 53 L82 51 C92 49 87 36 81 37 Q59 37 50 39'],
  ['bold', 'M56 44 Q56 48 57 47 L57 44 M77 43 L77 46 L78 43'],
  ['fine', 'M64 46 Q67 50 70 46 M46 57 l1 -.3 M86 55 l1 -.2'],
  ['ink', 'M64 26 L60 14' + node(59, 10, 4)],
  ['fine', 'M57 62 L57 66 M73 61 L73 65'],
  ['ink', 'M49 68 Q69 65 83 66 L84 86 Q67 89 49 88 Q47 80 49 68 L44 71 L45 86 L49 88'],
  ['pencil', 'M45 76 l3 -3 M45 81 l4 -5 M46 84 l3 -3 M53 92 l-12 4 M67 93 L52 98 M81 92 L65 99 M87 93 l-8 3'],
  ['red', 'M54 73 l6 4 -6 5 M64 82 L71 82'],
  ['fine', 'M77 72 l3 0 M77 76 l3 -.2 M77 80 l2.5 -.3'],
  ['ink', 'M44 74 Q35 74 35 84 M44 78 Q40 77 39 84 M31 91 C27 82 44 80 42 91 L39 88 L34 90 L34 93 Z'],
  ['ink', 'M84 70 Q98 76 106 56 M84 76 Q101 82 111 58 M105 57 C98 48 106 41 107 45 L108 50 L113 51 L117 45 Q122 54 111 59 L105 57'],
  ['fine', 'M88 72 l-1 5 M93 72 l0 5 M98 69 l2 5 M102 65 l3 4 M105 61 l3 3 M39 75 l2 4 M35 79 l5 2'],
  ['ink', 'M55 89 L55 93 Q47 93 47 98 L62 98 L62 88 M72 88 L73 97 Q79 98 89 96 Q87 91 80 92 L79 87'],
  ['red', 'M102 33 l-5 -7 M109 32 q0 -4 2 -10 M117 36 l7 -5'],
  ['fine', 'M22 54 l-4 -4 M22 60 l-6 1 M94 98 q-46 4 -58 1'],
];

// A corgi delivering a dual-fan GPU. Draw the ears and ruff first so
// the card can slip under the jowls in the last few strokes.
const corgi: Drawing = [
  ['ink', 'M36 40 C27 32 19 6 26 6 Q39 7 54 24 Q72 19 88 24 Q101 7 118 5 C125 7 117 34 108 41'],
  ['wash', 'M35 21 L49 33 L38 29 L50 41 L41 44 L59 31 L53 42 M106 21 L91 34 L107 29 L96 44 L103 46 L84 32 L89 45'],
  ['fine', 'M39 36 Q31 21 31 15 Q38 17 47 28 L41 27 L44 33 M104 36 Q112 23 113 14 Q105 15 96 28 L102 25 L98 32'],
  ['ink', 'M36 39 Q31 44 28 56 L32 54 L28 65 L35 68 L33 72 L39 75 M108 39 Q113 45 115 54 L111 52 L116 63 L109 66 L112 69 L105 74'],
  ['pencil', 'M67 25 Q67 36 59 49 M74 25 Q75 38 82 48 M47 45 l-6 6 M48 49 L40 57 M100 46 l5 5 M97 49 l7 8'],
  ['bold', 'M50 43 Q54 38 58 43 Q56 48 52 45 L54 42 M86 42 Q90 38 94 42 Q92 48 88 45 L90 41'],
  ['fine', 'M49 36 l6 -2 M87 34 l6 1 M59 55 l.2 0 M54 57 l.2 0 M86 54 l.2 0 M90 57 l.2 0'],
  ['ink', 'M64 49 Q70 46 78 48 Q79 52 72 56 Q65 54 64 49 M72 55 L72 59 M49 58 Q55 68 72 59 Q86 67 95 57'],
  ['bold', 'M68 50 L75 50 L71 52'],
  ['ink', 'M54 63 L21 64 Q19 79 21 93 L121 91 L122 62 L90 62 M59 64 Q72 73 85 63'],
  ['fine', 'M25 85 L26 69 L42 69 M115 85 L116 68 L101 68 M15 62 l0 35 5 0 M21 75 L16 75 M21 84 L15 84'],
  ['ink', node(46, 78, 10) + node(94, 77, 10)],
  ['fine', 'M41 71 Q49 75 46 78 T39 84 M54 80 Q45 82 46 78 L49 71 M88 71 Q97 74 94 77 L87 82 M102 79 Q92 82 94 77 L97 70'],
  ['red', 'M66 73 l-3 10 8 -8 -3 10 9 -7'],
  ['wash', 'M46 96 L78 95 M88 95 L101 95'],
  ['fine', 'M41 94 L41 99 L82 98 L82 93 M87 93 L87 98 L104 98 L104 93 M49 95 l0 3 M55 94 l0 3 M62 94 l0 3 M69 94 l0 3'],
  ['red', 'M18 35 l-7 -6 M19 44 l-10 -1 M126 33 l7 -8 M124 42 l11 -3'],
];

const saturn: Drawing = [
  ['wash', 'M53 50 Q72 49 90 34 M46 59 Q67 58 97 39 M48 65 Q79 59 98 46'],
  ['ink', 'M45 67 C32 29 79 7 98 41 Q100 44 100 47 M100 54 C100 78 70 95 50 74'],
  ['fine', 'M43 61 Q37 38 57 28 M85 80 Q96 75 101 59 M46 42 Q60 43 77 26 M43 51 C62 50 77 43 87 30 M61 52 Q82 46 93 35 M86 67 Q71 75 60 75'],
  ['ink', 'M42 51 C-27 93 42 92 105 52 C139 31 139 19 94 33 M100 38 C135 24 103 50 67 62 C21 79 18 75 43 59'],
  ['fine', 'M39 58 C13 75 13 84 55 70 M74 72 Q130 49 131 30 M110 29 L119 27'],
  ['pencil', 'M64 80 l6 -5 M68 81 l9 -8 M73 82 l12 -11 M79 81 l14 -14 M88 76 l10 -12 M94 66 l6 -7 M46 61 l5 -4 M48 64 l7 -6 M54 64 l6 -5'],
  ['red', 'M29 17 Q30 28 38 28 Q30 30 29 39 Q28 29 21 29 Q29 28 29 17 M118 64 l0 13 M111 71 l13 -1'],
  ['fine', 'M15 46 l1 -1 M45 18 l1 0 M86 16 l6 1 M89 13 l-.4 7 M105 87 l.6 -.7 M123 55 l.5 -.4 M43 91 l1 -1'],
];

const paperPlane: Drawing = [
  ['ink', 'M66 37 Q84 32 132 17 Q125 27 108 67 Q100 60 90 52 L79 58 L80 44 L66 37'],
  ['fine', 'M80 44 L128 19 M80 57 L86 48 L122 24 M85 48 L94 54 M79 42 Q105 31 118 24'],
  ['wash', 'M93 49 L108 59 L119 34 L106 52 L112 41'],
  ['pencil', 'M82 45 L81 52 M85 44 L83 50 M88 42 L87 46 M92 40 l-1 3 M106 42 L100 49 M115 35 L103 51 M110 48 L106 54 M111 52 l-3 5'],
  ['red', 'M71 56 q-3 3 -7 5 M58 65 q-4 3 -10 3 M41 68 C30 64 37 49 47 56 M51 62 C57 84 26 96 17 77 M15 70 q0 -7 -6 -10'],
  ['fine', 'M60 28 l15 -4 M72 21 l22 -5 M110 79 l7 -12 M118 71 l4 -9 M76 69 l-5 5'],
];

// Tramel, Tian & Fowler, Compressed-Sensing Recovery of Multiview Image
// and Video Sequences using Signal Prediction (ttf2014 manuscript, p. 3).
// y = Φx
const sensing: Drawing = [
  ['fine', 'M13 48 Q47 47 129 49 M122 45 l8 4 -8 3 M17 54 Q18 33 17 13 l-3 7 M17 13 l4 7'],
  ['ink', 'M19 47 l5 0 2 -3 3 4 6 -1 1 -18 1 18 7 0 2 2 5 -2 2 -7 1 8 7 -1 1 -4 2 5 6 -1 2 -33 1 34 4 -1 3 1 1 -3 2 3 7 -1 1 -10 2 11 6 -1 3 1 5 -1 1 -23 1 24 8 -1 2 2 5 -1'],
  ['red', 'M70 9 Q63 10 65 17 Q68 23 78 19 Q85 10 72 9 M87 12 Q100 6 105 17 M99 15 l7 3 -1 -7'],
  ['wash', 'M37 80 Q63 77 110 76'],
  ['ink', 'M38 70 C34 87 45 82 49 69 Q47 91 38 95 Q30 96 36 89 M57 75 l11 -.6 M56 81 L67 80'],
  ['ink', 'M84 68 C71 68 69 83 83 83 C94 83 100 67 84 68 M86 62 Q84 76 81 88 M80 62 l12 0 M75 88 l12 0'],
  ['ink', 'M100 72 Q106 68 107 77 T114 81 M115 70 Q111 68 105 79 Q101 86 98 83'],
];

// Gabrié, Tramel & Krzakala, NeurIPS 2015 (gtk2015 poster, left column).
// F = −ln Z, with a double well in the margin.
const freeEnergy: Drawing = [
  ['fine', 'M15 55 Q42 56 131 54 l-6 -3 M131 54 l-6 4 M21 59 Q20 22 22 11 l-4 7 M22 11 l4 7'],
  ['ink', 'M26 19 C36 22 36 46 51 46 C65 46 60 26 73 26 C88 26 83 51 100 50 Q115 50 123 13'],
  ['pencil', 'M50 48 l0 6 M73 27 l0 6 M74 37 l0 5 M74 46 l0 7 M100 50 l0 4 M27 23 Q31 26 34 34 M101 52 Q116 51 121 24'],
  ['red', 'M52 37 C47 33 44 40 48 42 Q54 45 54 39 L51 37 M58 20 Q75 4 95 35 l-1 -7 M95 35 l-8 -2'],
  ['ink', 'M31 70 Q30 77 26 92 M27 70 Q34 68 44 68 M28 80 l11 -2 M49 77 l12 -.4 M49 83 L60 82 M69 80 L78 79'],
  ['ink', 'M85 86 C94 74 96 58 91 66 C87 72 82 95 92 86 M96 77 l-3 12 Q103 70 103 79 Q101 92 107 85 M112 69 Q118 69 128 67 L109 89 Q117 87 125 88 M115 78 l9 -.7'],
  ['red', 'M82 96 Q99 92 123 93 M90 98 L113 95'],
];

// Diao, Tramel, Ding & Zhang, Semi-Supervised Federated Learning for
// Keyword Spotting (ICMEW 2023, p. 2). θᵗ = 1/Mₜ ∑ₘ₌₁ᴹᵗ θᵗₘ.
const federated: Drawing = [
  ['ink', 'M64 26 C52 28 55 15 62 16 C63 3 80 5 81 13 Q92 10 91 19 Q99 25 89 26 Q76 25 64 26'],
  ['fine', 'M25 28 l13 2 -3 21 -13 -2 3 -21 M24 44 l11 2 M28 47 l1 .2 M63 39 l20 -1 0 12 -20 0 -1 -11 M63 50 l-5 4 30 -.5 -5 -4 M109 32 l12 -4 5 20 -12 3 -5 -19 M113 46 l11 -3 M118 47 l1 -.3'],
  ['red', 'M41 37 Q43 28 55 24 l-6 -1 M55 24 l-3 6 M73 35 l.2 -6 -3 3 M73 29 l3 3 M106 36 Q103 29 95 27 l2 6 M95 27 l6 -1'],
  ['ink', 'M27 70 C21 64 11 89 19 90 C25 91 31 70 26 69 M17 80 l9 -1'],
  ['fine', 'M35 61 Q30 73 35 71 M31 65 l7 -1'],
  ['ink', 'M39 77 l11 -.5 M39 82 L50 81 M63 72 l5 -6 -1 9 M55 79 Q64 78 78 78'],
  ['fine', 'M55 94 L59 83 L61 92 L70 83 L68 94 M76 90 Q72 99 77 97 M72 93 l7 -.5'],
  ['ink', 'M103 74 Q94 73 84 74 L92 81 L82 90 Q95 88 102 89'],
  ['fine', 'M85 69 L88 60 L91 67 L98 59 L96 68 M103 64 Q99 73 104 71 M99 66 l8 -.4 M79 95 l-1 6 q4 -10 4 0 q5 -11 5 -1 M91 96 l6 0 M91 99 l6 0 M101 97 l4 -4 -.8 8'],
  ['ink', 'M121 70 C114 65 106 89 113 90 C119 91 126 70 120 69 M111 79 l9 -1'],
  ['fine', 'M130 61 Q125 73 130 71 M126 65 l7 -1 M122 87 l-1 6 q4 -10 4 0 q6 -12 6 -1'],
];

function node(x: number, y: number, r: number) {
  return `M${x} ${y-r} c${-1.32*r} 0 ${-1.4*r} ${2*r} 0 ${2*r} c${1.3*r} .2 ${1.38*r} ${-2.12*r} -.7 ${-2*r}`;
}

function network(): Drawing {
  const columns = [[31, 56, 83], [16, 42, 68, 93], [40, 70]];
  const lines: Drawing = [];
  for (const [i, column] of columns.entries()) {
    const x = 24 + i * 48;
    for (const y of column) {
      if ((i === 0 && y === 56) || (i === 1 && y === 16) || (i === 2 && y === 40)) {
        lines.push(['wash', `M${x-4} ${y+1} l8 -2`]);
      }
      lines.push(['ink', node(x, y, 7)]);
      for (const z of columns[i+1] ?? []) {
        const t = 7 / Math.hypot(48, z - y);
        lines.push(['pencil', `M${x+48*t} ${y+(z-y)*t} Q${x+25} ${(y+z)/2 + Math.sin(y+z)*3} ${x+48*(1-t)} ${z+(y-z)*t}`]);
      }
    }
  }
  lines.push(['red', 'M30 51 Q50 36 66 21 l-3 7 M65 21 l-8 1 M79 19 Q94 29 113 37 l-7 -1 M113 37 l-4 -6 M128 31 l5 -5 M131 38 l7 -1 M130 45 l4 2']);
  return lines;
}

const descent: Drawing = [
  ['fine', 'M38 24 C49 8 116 3 123 25 C130 45 93 46 103 69 C117 101 36 112 21 76 C8 47 25 46 38 24'],
  ['ink', 'M67 19 C99 15 132 26 96 45 C75 55 111 83 72 90 C20 101 18 57 40 36 Q49 23 67 19'],
  ['fine', 'M48 38 Q62 21 95 27 C116 31 79 41 81 55 C83 65 98 81 64 84 C34 87 26 58 48 38 M59 41 C81 26 67 49 73 57 Q89 77 59 77 C37 77 39 54 59 41 M54 57 C64 44 60 58 67 62 Q72 70 59 70 Q48 68 54 57'],
  ['wash', 'M56 65 l8 -3'],
  ['red', 'M129 25 Q117 11 111 17 L94 40 L73 32 L52 50 L67 57 L61 63 M56 60 l8 7 M56 68 L65 59'],
  ['bold', 'M111 17 l1 0 M94 40 l1 .2 M73 32 l.7 0 M52 50 l.8 .2 M67 57 l.6 0'],
  ['red', 'M119 69 Q122 82 104 89 l7 -1 M104 89 l3 -6'],
];

const coffee: Drawing = [
  ['ink', 'M34 43 C30 32 98 31 99 42 C100 54 37 54 34 43 M34 43 C35 75 43 84 59 84 Q87 87 93 69 Q98 60 99 42'],
  ['wash', 'M45 45 Q68 40 91 44'],
  ['fine', 'M38 46 C46 40 90 39 96 46 M50 48 Q69 44 81 47 M96 39 Q71 30 43 36'],
  ['ink', 'M99 49 C125 33 130 66 92 72 M98 56 C116 41 119 60 95 66'],
  ['pencil', 'M37 57 l5 -5 M38 62 l8 -9 M39 66 l10 -11 M41 70 l11 -13 M43 73 l10 -11 M45 76 l8 -9 M46 79 l8 -7 M50 81 l6 -5 M54 83 l4 -4 M58 83 l3 -3'],
  ['red', 'M63 56 Q68 51 71 61 Q76 76 82 71 M71 61 L61 74'],
  ['fine', 'M42 75 C-5 83 62 99 107 85 C121 81 104 76 92 76 M21 83 Q26 95 68 95 Q107 95 112 83 M95 82 L102 81 M33 84 L41 86'],
  ['ink', 'M57 32 C41 19 77 25 58 9 M77 27 C72 20 88 19 78 12'],
  ['pencil', 'M66 27 Q76 22 69 15 M37 94 Q64 99 91 94 M29 97 L56 99'],
  ['red', 'M31 32 l-7 -6 M27 39 l-11 -1 M101 27 l6 -7 M107 33 l10 -3'],
];

// Model-amplified data. Rework one seed into prose, a Q&A and code.
// Inspired by Synthetic Data Powering Pretraining (Berkeley, 2026).
const synthesis: Drawing = [
  ['ink', 'M10 39 L25 38 L32 45 L31 68 L9 69 L10 39 M25 39 L24 46 L31 45'],
  ['fine', 'M15 50 l10 -.5 M14 55 l12 0 M15 61 l7 -.5'],
  ['ink', 'M37 53 L47 52 l-4 -4 M47 52 l-4 5'],
  ['wash', 'M55 52 Q60 44 65 42 M58 60 L72 43 M65 62 L77 49'],
  ['ink', 'M52 41 L80 40 L81 65 L52 66 L52 41 L59 34 L87 34 L80 41 M87 34 L88 58 L81 65'],
  ['ink', 'M57 64 C64 65 60 43 68 46 M57 52 l10 -1 M75 50 C69 48 66 61 71 61 Q76 60 76 51 M70 55 l6 -1'],
  ['red', 'M92 45 Q96 20 107 19 L102 16 M107 19 l-3 6 M93 51 l14 0 -5 -4 M107 51 l-5 5 M92 58 Q96 85 108 85 l-5 -6 M108 85 l-5 3'],
  ['fine', 'M113 8 l19 0 0 22 -19 0 0 -22 M117 14 l11 -1 M117 19 l11 0 M117 24 l7 -.5 M113 40 l19 -1 0 23 -19 0 0 -22 M119 47 C120 42 128 43 126 48 L122 52 M122 56 l0 .3 M113 74 l21 -.5 -.5 23 -20 -1 -.5 -22 M119 82 l-4 4 4 3 M126 79 l-5 13 M128 82 l4 3 -4 4'],
  // seed
  ['fine', 'M19 80 q-7 -1 -6 3 l4 5 q-1 3 -7 1 M21 86 q11 -4 5 -6 q-5 1 -5 7 q1 5 8 1 M31 86 q11 -4 5 -6 q-6 2 -5 8 q2 4 8 -1 M47 81 c-6 -5 -10 11 -4 8 q5 -2 7 -16 l-3 16'],
];

// Autoregressive pretraining. The highlighted token is the prediction target.
const nextToken: Drawing = [
  ['ink', 'M13 37 L33 36 L33 57 L13 57 L13 37 M40 36 L60 36 L60 57 L39 57 L40 36 M68 36 L88 35 L88 56 L68 57 L68 36'],
  ['fine', 'M18 44 l9 6 M26 43 l-8 8 M46 44 l8 6 M54 43 l-8 8 M74 44 l8 5 M81 43 l-8 8'],
  ['bold', 'M95 47 l.3 0 M101 47 l.2 0 M107 47 l.2 0'],
  ['wash', 'M117 47 l10 -8 M119 53 l12 -9'],
  ['red', 'M114 36 l20 -1 -.4 22 -20 -.4 .4 -21 M119 43 q3 -6 9 -2 q2 4 -4 7 M124 52 l0 .5'],
  ['fine', 'M22 31 C39 2 101 1 124 28 l-9 -3 M124 28 l-1 -8 M49 30 Q81 2 114 28 M78 30 Q95 17 109 29'],
  ['ink', 'M27 75 L22 98 M27 81 C38 64 42 84 27 87 M50 68 Q33 82 45 95 M52 77 l9 10 M62 76 l-11 12'],
  ['fine', 'M68 82 Q62 96 70 90 M63 86 l9 -1'],
  ['ink', 'M79 69 L76 94 M87 77 l9 9 M97 76 l-11 11'],
  ['fine', 'M107 85 l-8 4 6 4 M114 83 Q108 97 116 91 M109 87 l10 -1'],
  ['ink', 'M123 68 Q132 81 119 95'],
];

// Double descent, complete with a skier just past the interpolation peak.
const downhill: Drawing = [
  ['fine', 'M14 90 L136 89 l-7 -4 M136 89 l-7 4 M18 95 L17 19 l-4 7 M17 19 l4 7'],
  ['ink', 'M23 35 Q31 65 48 64 C61 63 66 36 71 14 C79 53 92 78 132 79'],
  ['pencil', 'M72 24 l0 10 M72 40 l.4 8 M72 55 l0 8 M72 70 l.2 7 M72 83 l.2 8 M24 45 Q31 68 46 68'],
  ['wash', 'M106 78 Q117 82 130 83'],
  ['red', 'M77 37 Q87 59 105 62 M88 35 Q95 37 100 45 L92 45 L94 53 M90 36 L86 45 L77 43 M86 44 L68 34'],
  ['ink', node(94, 29, 4) + ' M97 31 l5 1'],
  ['fine', 'M81 48 l-8 -1 M84 54 l-6 0 M80 61 l-4 3 M93 60 l-5 5 M72 14 l-1 -10 14 3 -13 5'],
  ['red', 'M111 27 l8 -6 M114 35 l14 -3 M112 42 l7 1'],
];

const lighthouse: Drawing = [
  ['ink', 'M20 86 L35 78 L44 78 L50 71 L61 70 L65 66 L83 68 L97 76 L105 75 L124 85 M56 70 Q61 55 62 31 M79 31 Q80 49 85 69'],
  ['wash', 'M68 21 L74 21 M85 21 L121 14 M85 23 L132 29'],
  ['ink', 'M62 31 L56 26 Q68 27 85 25 L79 31 L62 31 M63 25 L63 17 L79 16 L79 25 M59 17 Q65 12 70 9 L83 16 L58 17 M70 9 L70 5'],
  ['fine', 'M68 17 L68 26 M74 17 L74 25 M57 26 l-1 -5 6 0 M80 20 l6 0 -1 5 M87 18 L129 8 M88 26 L121 33 M45 80 l7 -6 M55 79 l6 -8 M76 75 l5 -6 M92 81 l4 -4 M95 84 l5 -6 M107 84 l2 -3'],
  ['red', 'M62 39 L79 35 L80 41 L61 46 L77 38 L65 43 M59 56 L81 50 L82 55 L58 61 L80 53 L63 57'],
  ['bold', 'M70 66 l.5 -6 3 .3 .4 6 M70 36 l0 -2'],
  ['fine', 'M17 86 Q38 89 60 87 T100 87 L127 86 M36 92 Q53 94 80 92 M91 92 l20 -1 M59 97 L90 97 M20 40 Q25 37 30 43 Q32 34 42 34 M30 55 Q35 53 38 56 Q40 49 45 49'],
];

const router: Drawing = [
  ['ink', 'M11 44 l20 -3 -1 21 -19 2 -.5 -20 M36 51 L51 51 l-4 -4 M51 51 l-5 4'],
  ['fine', 'M16 48 l9 -1 M16 52 l6 -1 M16 56 l8 -1'],
  ['ink', 'M53 51 Q60 44 67 34 L83 50 L67 68 L53 51'],
  ['wash', 'M61 52 l8 -10 M64 57 l10 -10 M109 21 l15 -2 M108 51 l15 -2'],
  ['red', 'M77 42 Q83 21 100 20 l-6 -3 M100 20 l-5 5 M86 50 L101 50 l-4 -4 M101 50 l-5 4'],
  ['pencil', 'M78 60 l4 7 M85 71 l6 6 M95 79 l6 2 -5 -5 M101 81 l-7 2'],
  ...[12,42,73].map((y): Stroke => ['ink', `M106 ${y} l21 -1 0 17 -21 1 0 -17 6 -5 21 -.5 -6 5 M133 ${y-5} l.2 16 -6 5`]),
  ['fine', 'M114 17 l3 -1 -1 8 M113 24 l6 -1 M113 48 q5 -6 6 -1 l-7 7 8 -.5 M113 79 q9 -5 3 1 q8 3 -3 5'],
  // top-k
  ['ink', 'M23 78 Q16 96 25 89 M17 83 l10 -.5 M33 82 c-6 -1 -9 12 -2 9 q7 -4 2 -9 M40 83 l-4 16 M40 86 c13 -12 8 8 -1 4 M52 87 l7 -.4 M67 74 l-5 17 M73 81 l-9 6 8 5'],
  ['red', 'M47 76 Q45 66 57 63 l-5 5 M57 63 l-7 -.5'],
];

const attention: Drawing = [
  ['ink', 'M43 24 L37 24 Q36 55 38 86 L45 86 M102 23 L109 23 Q111 57 109 86 L104 86'],
  ['wash', 'M47 33 l5 -1 M59 44 l5 -1 M70 55 l5 -1 M82 67 l5 -1 M95 78 l5 -1'],
  ['fine', 'M44 37 L102 37 M44 49 L102 49 M44 61 L102 61 M45 73 L103 72 M55 26 L55 81 M67 26 L67 81 M79 26 L79 81 M91 26 L91 81'],
  ['pencil', 'M45 36 l7 -8 M49 36 l5 -6 M56 48 l7 -9 M60 48 l5 -6 M69 59 l7 -8 M72 59 l6 -6 M81 71 l7 -9 M85 71 l5 -6 M94 81 l6 -7 M98 81 l3 -3'],
  ['bold', 'M48 43 l1 -.5 M60 54 l3 .6 M49 66 l1 1 M72 68 l1 -3 M62 76 l-1 3 M84 78 l2 -1'],
  ['red', 'M46 55 l5 -4 -3 7 5 -5 M58 68 l5 -5 -3 8 6 -7 M70 79 l5 -5 -3 7 M45 78 l6 -3 -4 5 6 -2'],
  ['ink', 'M26 47 C16 44 10 69 22 64 C29 61 33 45 26 47 M20 58 L29 67 M68 7 L65 20 M78 7 L67 14 L76 20'],
  ['fine', 'M119 41 Q124 54 119 68 l-2 -7 M119 68 l6 -6 M53 94 Q77 98 98 93'],
];

// Gibbs sampling. Only edges between the v and h layers are allowed.
// Show a visible sample, its hidden state, then a reconstruction.
const visible = [30, 60, 90, 120];
const hidden = [44, 76, 108];
const rbm: Drawing = [
  ['ink', 'M15 6 L10 29 C13 21 23 13 21 22 L20 28 M7 68 Q8 77 11 81 Q17 78 18 67'],
  ['ink', visible.map(x => node(x, 74, 8)).join('')],
  ['ink', hidden.map(x => node(x, 20, 8)).join('')],
  ...visible.flatMap(x => hidden.map((z): Stroke => {
    const t = 8 / Math.hypot(z - x, 54);
    return ['pencil', `M${x+(z-x)*t} ${74-54*t} L${z+(x-z)*t} ${20+54*t}`];
  })),
  ['fine', 'M52 102 L53 89 C65 87 63 96 53 96 L61 102 M67 90 L66 102 C78 102 77 95 68 96 C77 95 76 87 66 89 M79 101 L81 89 L86 99 L94 88 L94 101'],
];
function sample(xs: number[], y: number): Drawing {
  return xs.flatMap((x): Drawing => [
    ['wash', `M${x-4} ${y+1} l8 -2`],
    ['red', `M${x-2} ${y-1} l4 2 -3 1`],
  ]);
}

const satellite: Drawing = [
  ['ink', 'M54 14 L75 9 L88 19 L85 36 L63 41 L51 30 L54 14 L66 24 L88 19 M66 24 L63 41'],
  ['fine', 'M60 15 l13 -3 7 6 -13 3 -7 -6 M55 24 L59 28 M55 29 L59 33'],
  ['ink', 'M51 21 L45 19 M12 7 L45 11 L42 29 L9 24 L12 7 M88 26 L96 25 M96 17 L133 12 L135 30 L97 35 L96 17'],
  ['fine', 'M11 15 L43 20 M23 9 l-3 16 M34 11 L31 27 M97 26 L134 21 M108 15 l2 17 M121 14 l2 17'],
  ['ink', 'M68 40 L69 47 Q74 51 82 46 L81 38 M72 43 L80 42'],
  ['fine', 'M79 12 l5 -6 M91 10 q7 0 9 -5 M93 15 q8 0 14 -7'],
  // A patchwork of fields crossed by a river.
  ['ink', 'M10 89 L40 59 L134 70 L104 101 L10 89'],
  ['fine', 'M25 74 L118 85 M64 62 L35 92 M88 65 L57 95 M113 68 L83 98'],
  ['pencil', 'M41 65 l11 1 M36 69 l12 1 M72 90 l13 2 M99 73 l21 3 M96 78 l20 3 M27 81 l12 2 M24 85 l12 2'],
  ['ink', 'M18 80 C39 73 51 89 71 79 S104 76 124 77'],
];
function swath(x: number, y: number): Drawing {
  return [
    ['wash', `M${x+3} ${y} l-29 29`],
    ['red', `M71 49 L${x-29} ${y+29} L${x} ${y} L79 48`],
  ];
}

// A pixel through wavelength in the hyperspectral scene cube, after the
// classification work in the 2012 dissertation. Illustrative spectra only.
const datacube: Drawing = [
  ['ink', 'M9 31 L43 12 L80 28 L45 48 L9 31 L9 68 L45 87 L80 66 L80 28 M45 48 L45 87'],
  ['fine', 'M10 40 L45 57 L79 37 M10 49 L45 67 L79 46 M10 58 L45 77 L79 56'],
  ['pencil', 'M12 63 L41 78 M50 80 L77 64 M14 37 L40 49 M48 53 L75 37'],
  ['fine', 'M22 25 L59 40 M36 17 L71 33 M25 37 L58 19 M37 43 L72 24'],
  ['ink', 'M20 30 C31 28 46 38 53 31 Q59 24 72 27'],
  ['fine', 'M93 32 L92 83 L136 83 l-5 -4 M93 31 l-4 7 M123 91 Q127 89 129 94 T135 99 M129 94 L123 100'],
];
function spectrum(x: number, y: number, curve: string): Drawing {
  return [
    ['wash', `M${x-4} ${y} l8 -.2`],
    ['red', `M${x-7} ${y} l7 -4 7 4 -7 4 -7 -4`],
    ['fine', `M${x+5} ${y-4} Q88 0 102 30 l-7 -4 M102 30 l1 -7`],
    ['red', curve],
  ];
}

// Limited-angle discrete tomography (Heidelberg, 2015). Generate both
// projections from the inked cells so that the line sums stay exact.
const phantom = [
  [0, 1, 0, 0],
  [1, 1, 1, 0],
  [0, 1, 1, 0],
  [0, 0, 1, 1],
];
const tomography: Drawing = [
  ['ink', 'M31 16 L91 16 L91 76 L31 76 L31 16'],
  ['fine', 'M31 31 L91 31 M31 46 L91 46 M31 61 L91 61 M46 16 L46 76 M61 16 L61 76 M76 16 L76 76'],
  ...phantom.flatMap((row, j) => row.flatMap((cell, i): Drawing => cell ? [
    ['wash', `M${36+15*i} ${26+15*j} l5 -5`],
    ['ink', `M${34+15*i} ${23+15*j} l4 -4 -2 9 7 -9 -1 8`],
  ] : [])),
  ['fine', 'M7 31 Q5 10 26 8 l-6 -4 M26 8 l-6 5 M23 19 C17 15 12 33 18 33 C24 33 27 19 23 19 M16 26 l8 -.5'],
];
function projection(across: boolean): Drawing {
  const lines: Drawing = [];
  for (let i = 0; i < 4; i++) {
    const sum = phantom.reduce((n, row, j) => n + (across ? phantom[i][j] : row[i]), 0);
    const x = 38.5 + i * 15;
    const y = 23.5 + i * 15;
    lines.push(
      ['pencil', across ? `M17 ${y} L100 ${y}` : `M${x} 5 L${x} 82`],
      ['wash', across ? `M102 ${y} l${sum*10-4} 0` : `M${x} 85 l0 ${sum*6-4}`],
      ['red', across ? `M100 ${y} l${sum*10} 0` : `M${x} 83 l0 ${sum*6}`],
    );
  }
  return lines;
}

// Two exposures of the depth-separated spatial light modulators from
// "Compressive Lightfield Imaging". The gaps pick out different angles
// from the same scene point. Stopped rays end at the blocking mask.
const lightfield: Drawing = [
  ['ink', 'M21 22 L9 43 L16 41 L6 57 L16 55 L6 72 L35 72 L26 56 L34 58 L26 43 L31 45 L21 22 M21 72 L21 84'],
  ['fine', 'M9 85 L33 85 M21 38 l0 20 M14 63 l6 -5 M22 53 l4 2'],
  ['ink', 'M126 11 L126 87 L135 87 L135 11 L126 11'],
  ['pencil', 'M127 21 l7 -5 M127 32 l7 -5 M127 43 l7 -5 M127 54 l7 -5 M127 65 l7 -5 M127 76 l7 -5 M127 85 l7 -5'],
  ['fine', 'M70 8 L70 84 M98 8 L98 84 M70 95 L98 95 l-5 -4 M98 95 l-5 4 M70 95 l5 -4 M70 95 l5 4 M105 91 l9 0 -10 10 9 -1'],
  ['wash', 'M19 22 l5 -.5'],
];

export const passes: Partial<Record<Subject, Drawing[]>> = {
  rbm: [
    [...sample([30, 90], 74), ['red', 'M20 58 Q12 42 30 29 l-8 1 M30 29 l-1 8']],
    [...sample([76, 108], 20), ['red', 'M123 28 Q138 43 128 59 l-3 -8 M128 59 l7 -4']],
    [...sample([30, 90, 120], 74)],
  ],
  satellite: [swath(48, 61), swath(85, 65), swath(126, 70)],
  datacube: [
    spectrum(38, 33, 'M94 65 Q101 58 105 66 T120 78 L135 78'),
    spectrum(44, 21, 'M94 72 L100 66 L106 71 L112 46 Q118 41 122 46 L126 54 L130 44 L136 49'),
  ],
  tomography: [projection(true), projection(false)],
  lightfield: [
    [
      ['bold', 'M70 10 L70 26 M70 42 L70 47 M70 55 L70 83 M98 10 L98 27 M98 34 L98 55 M98 75 L98 83'],
      ['fine', 'M22 22 L70 19 M22 22 L98 42'],
      ['red', 'M22 22 L125 81 l-8 0 M125 81 l-4 -7'],
      ['wash', 'M130 78 l0 5'],
    ],
    [
      ['bold', 'M70 10 L70 13 M70 25 L70 31 M70 41 L70 83 M98 10 L98 26 M98 32 L98 35 M98 49 L98 83'],
      ['fine', 'M22 22 L70 50 M22 22 L98 18'],
      ['red', 'M22 22 L125 50 l-8 2 M125 50 l-6 -6'],
      ['wash', 'M130 48 l0 5'],
    ],
  ],
};

export const doodles = {
  rbm, satellite, datacube, tomography, lightfield,
  robot, corgi, saturn, paperPlane, sensing, freeEnergy, federated,
  network: network(), descent, coffee, synthesis, nextToken, downhill, lighthouse, router, attention,
};
export type Subject = keyof typeof doodles;
