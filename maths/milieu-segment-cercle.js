import { choice, startLesson, trueFalse, writtenQuestions } from "./quiz-lecon.js";

const definitions = writtenQuestions(`
Quel point d’un segment est à égale distance de ses extrémités ?|milieu|Le milieu partage le segment en deux longueurs égales.
Comment appelle-t-on le point à égale distance de tous les points d’un cercle ?|centre|Le centre est à la même distance de chaque point du cercle.
Quel segment joint le centre à un point du cercle ?|rayon|Un rayon a une extrémité au centre et l’autre sur le cercle.
Quel nom précis donne-t-on à une corde qui passe par le centre ?|diamètre|Les deux extrémités d’un diamètre sont sur le cercle et le segment passe par le centre.
Quel est le nom général d’un segment qui relie deux points du cercle ?|corde|Une corde a ses deux extrémités sur le cercle.
Comment s’appelle une portion courbe du cercle entre deux points ?|arc|Un arc suit le contour du cercle. Une corde relie les points en ligne droite.
Où doit se trouver le milieu de [AB] ?|Sur [AB]|Le milieu appartient au segment et se trouve à égale distance de A et de B.|Sur la droite (AB), au-delà de A|En dehors de la droite (AB)|À n’importe quel endroit de la figure
Quelle égalité traduit le fait que I est le milieu de [AB] ?|IA = IB|Les deux extrémités sont à égale distance de I.|IA = AB|IB = AB|IA = 2 × IB
Un point est à la même distance de A et de B mais se trouve en dehors de [AB]. Est-ce le milieu ?|Non|Le milieu doit aussi appartenir au segment.|Oui
Quelle extrémité de tout rayon est commune aux autres rayons du cercle ?|Le centre|Tous les rayons partent du même point.|Un point du contour|Le milieu de n’importe quelle corde|Aucune extrémité
Un diamètre a combien d’extrémités sur le cercle ?|Deux|Le diamètre joint deux points du cercle et passe par le centre.|Une|Aucune
Les rayons tracés dans un même cercle ont-ils tous la même longueur ?|Oui|Les points du cercle sont tous à la même distance du centre.|Non
Deux cercles de tailles différentes ont-ils forcément des rayons de même longueur ?|Non|L’égalité des rayons vaut pour les rayons d’un même cercle.|Oui
Quel point coupe chaque diamètre en deux rayons ?|Le centre|Le centre est le milieu de chaque diamètre.|Un point quelconque du cercle|L’une des extrémités du diamètre
Combien de rayons peut-on tracer dans un cercle ?|Une infinité|On peut relier le centre à chacun des points du cercle.|Un seul|Deux|Quatre
Combien de diamètres peut-on tracer dans un cercle ?|Une infinité|Une droite passant par le centre donne un diamètre, quelle que soit son orientation.|Un seul|Deux|Quatre
Un diamètre peut-il être oblique ?|Oui|L’orientation ne change rien si le segment joint deux points du cercle en passant par le centre.|Non
Une corde qui ne passe pas par le centre est-elle un diamètre ?|Non|Le diamètre passe obligatoirement par le centre.|Oui
Un rayon est-il une corde ?|Non|Une seule de ses extrémités est sur le cercle. Une corde en a deux.|Oui
Un diamètre est-il toujours une corde ?|Oui|C’est une corde particulière qui passe par le centre.|Non
Qu’est-ce qui distingue un arc de la corde ayant les mêmes extrémités ?|L’arc suit le contour du cercle.|L’arc est courbe et la corde est un segment droit.|L’arc passe toujours par le centre.|L’arc est un segment droit.|La corde suit le contour du cercle.
Combien de milieux un segment de longueur non nulle possède-t-il ?|Un seul|Un seul point du segment le partage en deux longueurs égales.|Deux|Aucun|Une infinité
Vrai ou faux ? Le diamètre est deux fois plus long que le rayon.|Vrai|Il est formé de deux rayons alignés.|Faux
Vrai ou faux ? Le rayon est la moitié du diamètre.|Vrai|Le rayon mesure autant que l’une des deux moitiés d’un diamètre.|Faux
Vrai ou faux ? Tout point à l’intérieur du cercle peut être son centre.|Faux|Le centre est le seul point à égale distance de tous les points du cercle.|Vrai
Vrai ou faux ? Le milieu est une longueur.|Faux|Le milieu est un point. La moitié de la longueur est une mesure.|Vrai
Le segment [OP] part du centre O mais s’arrête avant le cercle. Est-ce un rayon ?|Non|Pour former un rayon, P doit se trouver sur le cercle.|Oui
Vrai ou faux ? Trois rayons tracés donnent trois points différents au centre.|Faux|Tous les rayons du cercle ont le même centre pour extrémité.|Vrai
Quel segment obtient-on avec deux rayons alignés qui partent en sens opposés ?|Un diamètre|Les deux rayons forment un segment passant par le centre, avec deux extrémités sur le cercle.|Un arc|Un rayon|Un segment qui ne touche pas le cercle
Qu’est-ce qui distingue le milieu d’un segment du centre d’un cercle ?|Le milieu est défini par les extrémités du segment, le centre par les points du cercle.|Pour le milieu, on compare les distances aux deux extrémités. Pour le centre, on regarde tous les points du cercle.|Le milieu est toujours sur un cercle.|Le centre se trouve sur le contour du cercle.
`);

definitions[5].accept = ["arc de cercle"];
definitions[0].accept = ["milieu du segment"];

const letterSets = ["ABIO", "CDJP", "EFKQ", "GHLS", "MNTU"];
const kinds = ["centre", "rayon", "diamètre", "corde", "arc de cercle", "milieu d’un segment"];
const explanations = [
  "Le point orange est à la même distance de tous les points du cercle.",
  "Le trait orange va du centre jusqu’à un point du cercle.",
  "Le trait orange passe par le centre et joint deux points du cercle.",
  "Le trait orange joint deux points du cercle sans passer par le centre.",
  "Le trait orange suit une partie du contour du cercle.",
  "Le point orange partage le segment en deux longueurs égales. Les petits traits identiques le montrent.",
];

function line(a, b, highlight = false) {
  return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" ${highlight ? 'class="highlight" stroke-width="5"' : ""}/>`;
}

function point([x, y], letter, [dx, dy], highlight = false) {
  return `<circle cx="${x}" cy="${y}" r="${highlight ? 5 : 3}" fill="currentColor" ${highlight ? 'class="highlight" stroke-width="5"' : ""}/>
    <text x="${x + dx}" y="${y + dy}" fill="currentColor" stroke="none" text-anchor="middle">${letter}</text>`;
}

function svg(contents, description) {
  return `<svg viewBox="0 0 300 205" role="img" aria-label="${description}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${contents}</svg>`;
}

function circleFigure(kind, variant, reveal) {
  const [a, b, , o] = letterSets[variant];
  const center = [145 + (variant - 2) * 7, 100 + (variant % 2) * 5];
  const radius = 53 + variant * 5;
  const angle = (-48 + variant * 34) * Math.PI / 180;
  const onCircle = (theta, length = radius) => [
    center[0] + length * Math.cos(theta), center[1] + length * Math.sin(theta),
  ];
  const endAngle = angle + (kind === 2 ? Math.PI : 1.65);
  const aPoint = onCircle(angle);
  const bPoint = onCircle(endAngle);
  const offset = theta => [14 * Math.cos(theta), 15 * Math.sin(theta) + 4];
  const target = [
    "",
    line(center, aPoint, true),
    line(aPoint, bPoint, true),
    line(aPoint, bPoint, true),
    `<path class="highlight" stroke-width="5" d="M ${aPoint.join(" ")} A ${radius} ${radius} 0 0 1 ${bPoint.join(" ")}"/>`,
  ][kind];
  const showB = kind >= 2;
  const description = [
    `Cercle avec le point ${o} en orange à l’intérieur, à égale distance du contour.`,
    `Trait orange entre le point intérieur ${o} et le point ${a} situé sur le cercle.`,
    `Trait orange de ${a} à ${b} sur le cercle et passant par ${o}, le point central.`,
    `Trait droit orange de ${a} à ${b} sur le cercle, à côté du point central ${o}.`,
    `Trait orange courbe de ${a} à ${b} qui suit le contour du cercle.`,
  ][kind];
  return svg(`<circle cx="${center[0]}" cy="${center[1]}" r="${radius}"/>${target}
    ${point(center, o, [0, -13], kind === 0)}
    ${point(aPoint, a, offset(angle))}
    ${showB ? point(bPoint, b, offset(endAngle)) : ""}`,
  reveal ? `${kinds[kind]}. ${description}` : description);
}

function segmentFigure(variant, ratio, lengths, reveal = false) {
  const [a, b, i] = letterSets[variant];
  const angle = (-22 + variant * 11) * Math.PI / 180;
  const direction = [Math.cos(angle), Math.sin(angle)];
  const normal = [-direction[1], direction[0]];
  const extent = 73 + variant * 8;
  const center = [143 + variant * 3, 98];
  const at = (distance, lift = 0) => center.map((value, axis) =>
    value + distance * direction[axis] + lift * normal[axis]);
  const middle = extent * (2 * ratio - 1);
  const mark = distance => line(at(distance, -6), at(distance, 6));
  const measure = (distance, text) => {
    const [x, y] = at(distance, -21);
    return `<text x="${x}" y="${y}" text-anchor="middle" fill="currentColor" stroke="none">${text} cm</text>`;
  };
  const labels = lengths
    ? `${measure((-extent + middle) / 2, lengths[0])}${measure((extent + middle) / 2, lengths[1])}`
    : `${mark(-extent / 2)}${mark(extent / 2)}`;
  const description = lengths
    ? `Sur [${a}${b}], ${a}${i} = ${lengths[0]} cm et ${i}${b} = ${lengths[1]} cm.`
    : `Sur [${a}${b}], le point ${i} est en orange. Les deux parties portent le même petit trait.`;
  return svg(`${line(at(-extent), at(extent))}${labels}
    ${point(at(-extent), a, [0, 27])}${point(at(extent), b, [0, 27])}
    ${point(at(middle), i, [0, 27], true)}`, reveal && !lengths ? `Milieu. ${description}` : description);
}

const figures = kinds.flatMap((kind, index) => letterSets.map(([a, b, i, o], variant) => {
  const target = [o, `[${o}${a}]`, `[${a}${b}]`, `[${a}${b}]`, `entre ${a} et ${b}`, i][index];
  const prompts = [
    `Quel est le nom du point orange ${target} dans ce cercle ?`,
    `Comment appelle-t-on le segment orange ${target}, qui a une extrémité au point ${o} ?`,
    `Quel est le nom le plus précis du segment orange ${target} ?`,
    `Comment s’appelle le segment orange ${target} qui ne passe pas par ${o} ?`,
    `Comment s’appelle la portion orange ${target} ?`,
    `Quel nom donne-t-on au point orange ${target} sur le segment ?`,
  ];
  const alternatives = [
    ["milieu d’un segment", "extrémité d’un arc", "point du cercle"],
    ["corde", "diamètre", "arc de cercle"],
    ["rayon", "arc de cercle", "milieu d’un segment"],
    ["rayon", "diamètre", "arc de cercle"],
    ["corde", "diamètre", "rayon"],
    ["extrémité du segment", "centre d’un cercle", "point hors du segment"],
  ];
  return {
    ...choice(prompts[index], kind, explanations[index], alternatives[index]),
    figure: reveal => index === 5 ? segmentFigure(variant, 0.5, null, reveal) : circleFigure(index, variant, reveal),
  };
}));

const lengthQuestion = (prompt, answer, explanation) => ({ prompt, answer, explanation, unit: "cm" });
const cm = value => value.toLocaleString("fr-FR");
const doubles = Array.from({ length: 15 }, (_, index) => {
  const length = index + 3;
  return [
    lengthQuestion(`Le rayon mesure ${length} cm. Calcule le diamètre.`, length * 2,
      `On double le rayon : ${length} × 2 = ${length * 2} cm.`),
    lengthQuestion(`Le diamètre mesure ${length + 4} cm. Calcule le rayon.`, (length + 4) / 2,
      `Le rayon est la moitié du diamètre : ${length + 4} ÷ 2 = ${cm((length + 4) / 2)} cm.`),
  ];
}).flat();

const midpoints = letterSets.flatMap(([a, b, i], variant) => {
  const half = variant + 4;
  const total = 2 * half + 1;
  const other = half + variant + 1;
  const segment = `[${a}${b}]`;
  const equal = `${a}${i} = ${i}${b}`;
  return [
    lengthQuestion(`${i} est le milieu de ${segment} et ${a}${i} = ${half} cm. Combien mesure ${a}${b} ?`, 2 * half,
      `Les deux moitiés mesurent ${half} cm. On calcule ${half} × 2 = ${2 * half} cm.`),
    lengthQuestion(`${segment} mesure ${total} cm et ${i} en est le milieu. Combien mesure ${i}${b} ?`, total / 2,
      `On partage la longueur en deux : ${total} ÷ 2 = ${cm(total / 2)} cm.`),
    choice(`${i} est le milieu de ${segment}. Quelle égalité est vraie ?`, equal,
      `${i} se trouve à la même distance de ${a} et de ${b}.`,
      [`${a}${i} = ${a}${b}`, `${i}${b} = ${a}${b}`, `${a}${i} = 2 × ${i}${b}`]),
    {
      ...trueFalse(`Vrai ou faux ? ${i} est le milieu de ${segment} d’après les mesures de la figure.`, false,
        `${half} cm et ${other} cm sont deux longueurs différentes. ${i} ne partage pas le segment en deux longueurs égales.`),
      figure: () => segmentFigure(variant, half / (half + other), [half, other]),
    },
    {
      ...choice(`D’après la figure, le point ${i} de ${segment} est-il son milieu ?`, "Oui",
        `Oui, car ${i} appartient au segment et se trouve à ${half} cm de chaque extrémité.`, ["Non"]),
      figure: () => segmentFigure(variant, 0.5, [half, half]),
    },
    choice(`${a}${i} = ${i}${b} = ${half} cm. Quelle autre information suffit pour conclure que ${i} est le milieu de ${segment} ?`,
      `${i} appartient à ${segment}.`, "Il faut vérifier l’appartenance au segment en plus de l’égalité des distances.",
      [`${i} est en dehors de la droite (${a}${b}).`, `${i} est sur la droite (${a}${b}) au-delà de ${b}.`]),
  ];
});

const reasoning = [
  trueFalse("Vrai ou faux ? Avec un rayon de 6 cm, on peut tracer un diamètre de 3 cm.", false,
    "Le diamètre mesure deux rayons, soit 12 cm."),
  trueFalse("Vrai ou faux ? Si [AB] est un diamètre, son milieu est le centre du cercle.", true,
    "Le diamètre est coupé en deux rayons égaux par le centre."),
  choice("Un cercle a pour centre O. A et B sont sur le cercle et O appartient à [AB]. Que vaut OA ?", "La moitié de AB",
    "O est le milieu du diamètre [AB].", ["Le double de AB", "Toute la longueur AB", "Le quart de AB"]),
  choice("Le rayon d’un cercle mesure 5 cm. Peut-on tracer un autre diamètre qui mesure 12 cm dans ce cercle ?", "Non",
    "Tous les diamètres de ce cercle mesurent 2 × 5 = 10 cm.", ["Oui, s’il est penché", "Oui, s’il est vertical"]),
];
export const banks = [definitions, { groups: kinds.map((_, index) => figures.slice(index * 5, index * 5 + 5)) }, { groups: [doubles.filter((_, n) => n % 2 === 0), doubles.filter((_, n) => n % 2)] },
  { groups: [0, 1, 2, 3, 4, 5].map(kind => midpoints.filter((_, index) => index % 6 === kind)) },
  { groups: [definitions, figures, doubles, midpoints, reasoning] }];

if (typeof document !== "undefined") startLesson(banks);
