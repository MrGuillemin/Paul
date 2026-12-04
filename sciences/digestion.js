import { choice, startLesson, trueFalse, writtenQuestions } from "../maths/quiz-lecon.js";

const vocabulary = writtenQuestions(`
Comment appelle-t-on la transformation des aliments dans le corps ?|digestion|La digestion transforme les aliments en éléments plus simples que le corps peut utiliser.
Les aliments digérés donnent des éléments plus simples. Quel est leur nom ?|nutriments|Les nutriments sont les éléments plus simples que le corps peut utiliser.
Complète avec un mot : après avoir traversé la paroi de l’intestin grêle, la plupart des nutriments rejoignent le …|sang|Le sang transporte ensuite les nutriments dans l’organisme.
Comment appelle-t-on l’ensemble des organes qui interviennent dans la digestion ?|appareil digestif|Il comprend le tube parcouru par les aliments et des organes comme le foie et le pancréas.
Complète avec un mot : les pommes, le pain et les carottes que nous mangeons sont des …|aliments|Un aliment est ce que l’on mange avant sa transformation par la digestion.
Quel mot désigne le corps pris dans son ensemble ?|organisme|L’organisme, c’est le corps avec ses organes.|Nutriment|Aliment|Tube digestif
Quel couple associe correctement ce qu’on mange et ce que la digestion en tire ?|Aliments → nutriments|La digestion part des aliments et produit des nutriments.|Nutriments → organes|Aliments → sang|Sang → aliments
Dans « les nutriments circulent dans le sang », qu’est-ce qui circule avec le sang ?|Les nutriments|Le sang les emporte dans le corps.|Les morceaux d’aliments entiers|Les organes digestifs
Quel terme désigne le trajet continu que suivent les aliments dans le corps ?|Tube digestif|Le tube digestif est la suite d’organes réellement traversés par les aliments.|Sang|Nutriments|Foie
Dans la phrase « le sang achemine les nutriments », que veut dire « achemine » ?|Transporte|Il les transporte vers les différentes parties du corps.|Transforme|Fabrique|Mâche
Une bouchée de pain fait-elle déjà partie des nutriments qu’on retrouve dans le sang ?|Non|La bouchée est un aliment. Sa digestion fournit des nutriments.|Oui
Quel mot désigne un processus plutôt qu’un organe ou un liquide ?|Digestion|C’est une transformation qui se déroule dans le corps.|Estomac|Sang|Foie
Quel groupe contient uniquement des exemples d’aliments ?|Pain, riz, banane|Tous les trois sont des choses que l’on mange.|Pain, sang, foie|Riz, estomac, pomme|Intestin, foie, pancréas
Vrai ou faux ? Le mot « nutriments » désigne les organes digestifs.|Faux|Les nutriments sont des éléments issus des aliments, que notre corps utilise.|Vrai
Quel mot désigne un liquide qui circule dans le corps ?|Sang|Le sang circule dans les vaisseaux et emporte les nutriments.|Estomac|Aliments|Digestion
L’appareil digestif est-il un seul organe ?|Non|Il rassemble plusieurs organes qui participent à la digestion.|Oui
Quel mot convient pour parler d’une banane avant de la manger ?|Aliment|La banane est un aliment qui pourra être digéré.|Nutriment|Sang|Organe
La digestion commence-t-elle avant ou après que les nutriments rejoignent le sang ?|Avant|Les nutriments proviennent des aliments transformés pendant la digestion.|Après
Quel terme est le plus large : tube digestif ou appareil digestif ?|Appareil digestif|Il comprend le tube digestif et les organes qui l’aident.|Tube digestif
Quand on dit « les nutriments passent dans le sang », où arrivent-ils ?|Dans le sang|Ils entrent dans la circulation sanguine.|Dans les morceaux d’aliments|Dans la bouche
Quel mot complète « l’appareil … » quand il s’agit de transformer les aliments ?|digestif|L’appareil digestif est l’ensemble des organes qui participent à cette transformation.
Vrai ou faux ? L’estomac est un aliment.|Faux|L’estomac est un organe traversé par les aliments.|Vrai
Quel mot complète « l’organisme peut utiliser les … issus de la digestion » ?|nutriments|Les nutriments sont assez simples pour que le corps puisse les utiliser.
Que signifie « un aliment est digéré » ?|Il est transformé dans l’appareil digestif.|La digestion le décompose en éléments plus simples.|Il est transporté entier par le sang.|Il devient un organe digestif.
Quel mot désigne l’ensemble auquel appartiennent l’estomac et les intestins ?|Appareil digestif|L’estomac et les intestins sont plusieurs des organes reliés dans cet appareil.|Sang|Nutriments|Aliments
Dans « des nutriments sont absorbés », que veut dire « absorbés » ici ?|Ils traversent la paroi de l’intestin.|L’absorption leur permet de quitter l’intérieur du tube digestif pour rejoindre la circulation.|Ils remontent vers la bouche.|Ils deviennent des organes.|Ils redeviennent des aliments entiers.
Le mot « digestion » et le mot « transport » veulent-ils dire la même chose ici ?|Non|La digestion transforme les aliments. Le transport déplace les nutriments.|Oui
Vrai ou faux ? « Aliments » et « nutriments » désignent exactement la même chose.|Faux|On mange des aliments. La digestion en tire des nutriments.|Vrai
Quel mot complète « des nutriments … dans le sang » ?|passent|Ils traversent la paroi de l’intestin et rejoignent la circulation.
Complète la phrase avec un mot : ce sont nos … internes, comme l’estomac, qui participent à la digestion.|organes|L’estomac et les intestins sont des organes.
`);

const understanding = writtenQuestions(`
Dans quelle partie du corps la plupart des nutriments traversent-ils la paroi du tube digestif ?|Intestin grêle|La plupart quittent le tube digestif en traversant la paroi de l’intestin grêle.|Œsophage|Gros intestin|Bouche
Pourquoi le sang a-t-il un rôle après la digestion ?|Il transporte les nutriments.|Le sang distribue les nutriments aux diverses parties du corps.|Il mâche les aliments.|Il conduit la nourriture à l’estomac.
Avant qu’un nutriment circule dans le sang, quelle étape est nécessaire ?|Il traverse la paroi de l’intestin.|Il doit quitter l’intérieur du tube digestif pour pouvoir circuler.|Il repasse par la bouche.|Il quitte le corps par l’anus.
Que se passe-t-il pour les restes que le corps n’utilise pas ?|Ils poursuivent leur chemin vers le gros intestin puis les selles.|Les restes du repas qui ne sont pas absorbés continuent dans le tube digestif.|Ils rejoignent tous le sang.|Ils remontent vers l’œsophage.
Pourquoi un morceau de pomme ne circule-t-il pas entier vers les muscles ?|Le corps reçoit des nutriments après transformation.|La pomme est digérée et ce sont ses nutriments qui peuvent être transportés.|Le muscle reçoit la pomme par le gros intestin.|Le sang n’apporte rien aux muscles.
Après un repas, comment des nutriments arrivés dans le sang peuvent-ils atteindre un muscle du bras ?|En circulant dans les vaisseaux sanguins.|Le sang se déplace dans les vaisseaux et apporte des nutriments au muscle.|En remontant le long de l’œsophage.|En passant directement du gros intestin au bras.
Que peut faire l’organisme avec certains nutriments apportés par le sang ?|Les utiliser pour obtenir de l’énergie.|Certains nutriments donnent au corps l’énergie nécessaire pour bouger ou travailler.|Les transformer en nouveaux aliments entiers.|Les renvoyer dans la bouche pour les mâcher.
Quand le corps grandit, à quoi peuvent servir certains nutriments ?|À construire de nouvelles parties du corps.|Certains nutriments fournissent des matériaux utiles à la croissance.|À faire circuler des morceaux d’aliments entiers.|À remplacer le travail du sang.
Si l’intestin grêle absorbait beaucoup moins de nutriments, qu’en recevrait le corps ?|Moins|Moins de nutriments rejoindraient la circulation, donc moins seraient distribués.|Autant|Plus
Si des nutriments rejoignent le sang, est-ce que tout ce qui a été avalé passe dans le sang ?|Non|Ce qui n’est pas absorbé poursuit son trajet dans le tube digestif.|Oui
Vrai ou faux ? Quand nous digérons, ce sont tous les aliments entiers qui circulent dans les vaisseaux.|Faux|Ce sont les nutriments absorbés qui circulent, pas les morceaux entiers du repas.|Vrai
Le sang et les aliments suivent-ils le même chemin dans le corps ?|Non|Le sang circule dans les vaisseaux et les aliments suivent le tube digestif.|Oui
Un élève dit que l’appareil digestif sert seulement à déplacer ce qu’on mange. Quelle idée lui manque ?|Il transforme aussi les aliments en nutriments.|L’appareil digestif assure à la fois le déplacement et la transformation des aliments.|Il remplace les vaisseaux du corps.|Il produit des aliments entiers.
Pourquoi la digestion aide-t-elle le reste du corps à fonctionner ?|Elle fournit des nutriments utilisables.|Le corps peut utiliser les nutriments pour ses activités et sa croissance.|Elle permet aux aliments entiers de circuler.|Elle empêche le sang de se déplacer.
Une fois le repas arrivé à l’estomac, la digestion est-elle déjà terminée ?|Non|Le contenu continue vers l’intestin grêle, où la digestion se poursuit et où la plupart des nutriments sont absorbés.|Oui
Des aliments arrivent dans l’intestin grêle. Qu’arrive-t-il à une grande partie des nutriments qu’ils fournissent ?|Ils quittent l’intérieur du tube digestif.|Ils traversent la paroi de l’intestin et rejoignent la circulation.|Ils restent tous dans les restes du repas.|Ils retournent vers l’estomac.
Quel trajet explique comment un repas peut fournir des nutriments au pied ?|Appareil digestif → sang → pied|Le sang distribue les nutriments produits par la digestion jusque dans le pied.|Sang → bouche → pied|Pied → estomac → sang
Que se passerait-il si un nutriment restait à l’intérieur du tube digestif ?|Il ne serait pas transporté par le sang tant qu’il y resterait.|Pour circuler, il doit d’abord franchir la paroi du tube digestif.|Il circulerait déjà dans tous les vaisseaux.|Il deviendrait un organe.
Peut-on dire que l’intestin grêle absorbe la plupart des nutriments au moment où les aliments sont encore dans la bouche ?|Non|Les aliments doivent poursuivre leur chemin avant d’atteindre l’intestin grêle.|Oui
Après avoir quitté l’estomac, les aliments arrivent-ils entiers dans le sang ?|Non|Le contenu de l’estomac va dans l’intestin grêle. Ce sont des nutriments absorbés qui rejoignent le sang.|Oui
Quelle étape fournit au sang les éléments qu’il peut ensuite distribuer ?|L’absorption des nutriments|La digestion fournit des nutriments qui sont absorbés au niveau de l’intestin.|L’arrivée des restes à l’anus|Le passage des aliments dans l’œsophage
Vrai ou faux ? Les organes digestifs travaillent ensemble.|Vrai|Les aliments passent par plusieurs organes et d’autres aident à la digestion.|Faux
Quel fait explique que la digestion donne au corps des éléments utilisables ?|Les aliments sont transformés en éléments plus simples.|Ces éléments sont les nutriments.|Les aliments gardent toujours leur forme.|Les aliments atteignent directement chaque organe.
Quel organe faut-il placer entre le passage des aliments par l’estomac et l’absorption de la plupart des nutriments ?|Intestin grêle|C’est après l’estomac que le contenu arrive dans l’intestin grêle, où la plupart des nutriments sont absorbés.|Œsophage|Foie|Anus
Si un nutriment a rejoint le sang, peut-il être distribué loin de l’intestin ?|Oui|Le sang circule dans tout l’organisme.|Non
Pourquoi boire et manger apporte-t-il au corps des éléments utiles ?|Le corps peut absorber et utiliser des éléments de ce que l’on boit et mange.|L’eau et les nutriments absorbés sont utiles au fonctionnement du corps.|Tout reste dans l’estomac.|Les aliments sont transportés entiers dans le sang.
Quel rôle le foie et le pancréas ont-ils en commun dans cette leçon ?|Ils participent à la digestion sans être traversés par les aliments.|Ils aident à digérer. Les aliments circulent dans le tube digestif.|Ils sont deux étapes successives du trajet des aliments.|Ils font circuler les aliments jusqu’à la bouche.
Pourquoi ne retrouve-t-on pas tous les nutriments dans les selles ?|La plupart sont absorbés avant que les restes ne quittent le corps.|Les nutriments absorbés quittent le tube digestif et rejoignent la circulation.|Ils sont tous fabriqués dans le sang.|Ils retournent tous dans l’œsophage.
Vrai ou faux ? Les nutriments servent seulement aux organes qui digèrent.|Faux|Le sang les apporte aussi à d’autres parties du corps, comme les muscles.|Vrai
Quelles sont les deux grandes étapes entre le repas et la distribution des nutriments par le sang ?|La digestion des aliments puis l’absorption des nutriments.|La digestion fournit les nutriments et l’absorption les fait quitter le tube digestif.|L’absorption puis la mastication dans la bouche.|L’élimination des restes puis le retour du repas à l’estomac.
`);

vocabulary[4].accept = ["aliment"];
vocabulary[22].accept = ["nutriment"];
vocabulary[29].accept = ["organe"];

const organs = ["Bouche", "Œsophage", "Estomac", "Intestin grêle", "Gros intestin", "Anus", "Foie", "Pancréas"];
const route = organs.slice(0, 6);
const routeAnswer = route.join(" → ");
const routeExplanation = `Les aliments suivent ce parcours : ${routeAnswer.toLocaleLowerCase("fr")}.`;
const anatomy = [
  { shape: '<path d="M142 39 Q153 35 171 43 Q181 48 177 57 Q165 68 148 61 Q141 57 142 47 Z"/>', point: [150, 49], side: "left", row: 48,
    role: "La bouche est l’entrée du tube digestif." },
  { shape: '<path d="M168 60 Q178 87 170 130 L182 139 Q192 91 179 56 Q174 61 168 60 Z"/>', point: [177, 91], side: "right", row: 86,
    role: "L’œsophage conduit les aliments de la bouche à l’estomac." },
  { shape: '<path d="M171 126 L184 126 Q186 138 201 131 Q226 126 227 154 Q226 185 198 193 Q176 192 172 179 Q167 170 153 176 L151 163 Q169 161 173 150 Z"/>', point: [209, 157], side: "right", row: 143,
    role: "L’estomac reçoit les aliments après l’œsophage." },
  { shape: '<path d="M151 167 C136 167 133 193 153 199 C170 203 206 205 198 218 C191 227 147 211 137 232 C128 252 195 232 197 251 C199 266 134 251 139 269 C143 281 146 283 130 287" fill="none" style="fill:none;stroke-width:11;stroke-linecap:round"/>', point: [165, 244], side: "left", row: 242,
    role: "L’intestin grêle se replie au milieu du gros intestin. La plupart des nutriments y sont absorbés." },
  { shape: '<path d="M130 288 C109 301 101 282 102 265 L103 220 C103 205 113 201 127 202 Q165 211 200 200 Q223 194 225 219 L225 265 C225 291 207 306 189 300 Q171 292 171 316" fill="none" style="fill:none;stroke-width:17;stroke-linecap:round"/>', point: [225, 238], side: "right", row: 251,
    role: "Le gros intestin est plus large. Il entoure une grande partie de l’intestin grêle." },
  { shape: '<ellipse cx="171" cy="320" rx="8" ry="5"/>', point: [171, 321], side: "right", row: 323,
    role: "L’anus est l’ouverture située à l’extrémité du tube digestif." },
  { shape: '<path d="M93 132 Q96 113 118 115 Q139 116 171 130 Q161 149 143 149 Q132 161 101 156 Q91 153 93 132 Z"/>', point: [111, 134], side: "left", row: 133,
    role: "Le foie est près de l’estomac. Les aliments ne le traversent pas." },
  { shape: '<path d="M147 190 Q147 184 163 184 Q181 177 203 177 Q209 174 214 179 Q213 190 190 193 Q162 201 149 197 Q145 196 147 190 Z"/>', point: [188, 185], side: "right", row: 195,
    role: "Le pancréas est sous et derrière l’estomac sur ce schéma. Les aliments ne le traversent pas." },
];

function digestiveFigure(target, offset, revealed, showAll = false) {
  const marker = index => (index + offset) % organs.length + 1;
  const paths = [4, 3, 5, 1, 2, 6, 7, 0].map(index => {
    const organ = anatomy[index];
    const highlight = revealed && index === target;
    // The intestines follow continuous paths and use strokes of different widths.
    const color = highlight ? "var(--accent)" : index === 4 ? "#5d776e" : "#828e84";
    const style = index === 3 || index === 4 ? `style="color:${color}"` : "";
    return `<g class="organ${highlight ? " highlight" : ""}" ${style}>${organ.shape.replace("style=\"fill:none;", "style=\"fill:none;stroke:currentColor;")}</g>`;
  }).join("");
  const numbers = anatomy.map(({ point: [x, y], side, row }, index) => {
    if (!showAll && target !== index) return "";
    const left = side === "left";
    const anchor = left ? 39 : 277;
    const turn = left ? 80 : 249;
    const color = index === target ? "var(--teal)" : "var(--muted)";
    return `<g stroke="${color}" stroke-width="1.5">
      <path d="M ${anchor} ${row} H ${turn} L ${x} ${y}" fill="none"/>
      <circle cx="${x}" cy="${y}" r="2" fill="${color}"/>
      <circle cx="${anchor}" cy="${row}" r="12" fill="var(--card)"/>
      <text x="${anchor}" y="${row + 5}" text-anchor="middle" fill="${color}" stroke="none">${marker(index)}</text>
    </g>`;
  }).join("");
  return `<svg viewBox="0 24 316 317" role="img" aria-label="Schéma de l’appareil digestif. ${revealed ? anatomy[target].role : "Repères numérotés."}">
    ${paths}${numbers}
  </svg>`;
}

const clues = [
  "Par quel numéro les aliments entrent-ils dans le tube digestif ?",
  "Quel numéro correspond au tube qui relie la bouche à l’estomac ?",
  "Quel repère désigne la poche qui reçoit les aliments après l’œsophage ?",
  "Quel numéro correspond aux replis où sont absorbés la plupart des nutriments ?",
  "Quel numéro désigne le tube large qui encadre une grande partie des replis de l’intestin grêle ?",
  "Quel numéro indique l’ouverture à l’extrémité du tube digestif ?",
  "Quel numéro désigne le grand organe au-dessus de l’estomac que les aliments ne traversent pas ?",
  "Quel numéro indique l’organe allongé sous l’estomac que les aliments ne traversent pas ?",
];
const identification = organs.flatMap((organ, index) => {
  const number = offset => String((index + offset) % organs.length + 1);
  const alternatives = offset => [2, 4, 7].map(distance => String((Number(number(offset)) - 1 + distance) % 8 + 1));
  const neighbors = [1, 2, 5].map(distance => organs[(index + distance) % organs.length]);
  return [
    { ...choice(`Quel organe le repère ${number(0)} désigne-t-il ?`, organ, anatomy[index].role, neighbors),
      figure: revealed => digestiveFigure(index, 0, revealed) },
    { prompt: `Écris le numéro du repère qui désigne cet organe : ${organ.toLowerCase()}.`,
      answer: number(2), explanation: anatomy[index].role, figure: revealed => digestiveFigure(index, 2, revealed, true) },
    { ...choice(clues[index],
        number(5), anatomy[index].role, alternatives(5)),
      figure: revealed => digestiveFigure(index, 5, revealed, true) },
    { ...choice(`Le trajet des aliments et de leurs restes passe-t-il par le repère ${number(7)} ?`, index < 6 ? "Oui" : "Non", anatomy[index].role, [index < 6 ? "Non" : "Oui"]),
      figure: revealed => digestiveFigure(index, 7, revealed) },
  ];
});


const distractors = answer => {
  const nearby = {
    "Bouche": ["Œsophage", "Estomac", "Anus"],
    "Œsophage": ["Bouche", "Estomac", "Intestin grêle"],
    "Estomac": ["Œsophage", "Intestin grêle", "Foie"],
    "Intestin grêle": ["Gros intestin", "Estomac", "Pancréas"],
    "Gros intestin": ["Intestin grêle", "Anus", "Estomac"],
    "Anus": ["Gros intestin", "Intestin grêle", "Bouche"],
  };
  return nearby[answer];
};

const ordering = [
  { start: 0, end: 6, prompt: "Remets les six étapes du parcours des aliments dans l’ordre." },
  { start: 0, end: 3, prompt: "Replace dans l’ordre les trois premières étapes du parcours." },
  { start: 3, end: 6, prompt: "Replace dans l’ordre les trois dernières étapes du parcours." },
  { start: 1, end: 5, prompt: "Après la bouche et avant l’anus, dans quel ordre les aliments traversent-ils les quatre organes proposés ?" },
  { start: 2, end: 5, prompt: "Classe les trois organes proposés dans l’ordre où les aliments les traversent, en partant de l’estomac." },
].map(({ start, end, prompt }) => {
  const order = route.slice(start, end);
  return { prompt, order, answer: order.join(" → "), explanation: routeExplanation };
});

const gaps = route.map((organ, index) => ({
  prompt: `Écris l’étape manquante : ${route.map((step, position) => position === index ? "…" : step).join(" → ")}.`,
  answer: organ, explanation: routeExplanation,
}));

const beforeAfter = route.slice(0, -1).flatMap((organ, index) => {
  const next = route[index + 1];
  return [
    choice(`Quel organe les aliments traversent-ils juste après cette étape : ${organ.toLowerCase()} ?`, next, routeExplanation, distractors(next)),
    choice(`Quel organe les aliments traversent-ils juste avant cette étape : ${next.toLowerCase()} ?`, organ, routeExplanation, distractors(organ)),
  ];
});
const through = [
  ...organs.map((organ, index) => trueFalse(`Vrai ou faux ? Le trajet des aliments et de leurs restes passe par cet organe : ${organ.toLowerCase()}.`, index < 6, anatomy[index].role)),
  choice("Quels sont les deux organes de la liste qui aident à digérer sans être traversés par les aliments ?", "Foie et pancréas",
    "Le foie et le pancréas aident à la digestion. Ils sont situés à côté du tube digestif.",
    ["Foie et estomac", "Pancréas et œsophage", "Bouche et gros intestin"]),
  choice("Parmi ces paires, laquelle contient deux organes que les aliments traversent ?", "Estomac et gros intestin",
    "Les aliments traversent l’estomac, puis l’intestin grêle et le gros intestin.",
    ["Estomac et foie", "Gros intestin et pancréas", "Foie et pancréas"]),
];

export const banks = [vocabulary, { groups: organs.map((_, index) => identification.slice(index * 4, index * 4 + 4)) }, { groups: [ordering, gaps, beforeAfter, through] }, understanding,
  { groups: [vocabulary, identification, [...ordering, ...gaps, ...beforeAfter], understanding, through] }];

if (typeof document !== "undefined") startLesson(banks);
