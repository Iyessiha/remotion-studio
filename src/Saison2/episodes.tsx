import React from "react";
import { Beat, Episode, FlagCard, NumberItem, Shot, Statement } from "./kit";
import { FiveLikes, IntentTiles, Letter, MotifReel, PromptList, VoiceCard } from "./parts";

const D = true; // fond sombre
const L = false; // fond clair
const pat = (pattern: string, light = false) => ({ pattern, light });
const ILLU = "Profils d’illustration.";

/* 01 · MANIFESTE — l'identité */
const ep01: Beat[] = [
  {
    bg: "plum",
    node: (t) => (
      <Statement t={t} dark={D} kicker="Manifeste" size={76} step={0.5}
        lines={[{ text: "Les faux profils.", strike: true }, { text: "Les messages vides.", strike: true }, { text: "« Envoie de l’argent. »", strike: true }]} />
    ),
  },
  { bg: pat("kente"), node: (t) => <Statement t={t} dark={D} lines={["On en a eu assez.", "Alors on a construit", { text: "autre chose.", gold: true }]} /> },
  { bg: "cream", node: (t) => <Statement t={t} dark={L} lines={["Ici, chaque profil", { text: "est vérifié", gold: true }, "à la main."]} /> },
  { bg: pat("zellige"), node: (t) => <Statement t={t} dark={D} lines={["Ici, on dit", { text: "ce qu’on cherche.", gold: true }]} sub="Relation sérieuse, mariage, amitié ou découverte." /> },
  { bg: pat("berbere", true), node: (t) => <Statement t={t} dark={L} lines={["Ici, nos cultures", "sont une", { text: "fierté.", gold: true }]} /> },
  { bg: "plum", node: (t) => <Statement t={t} dark={D} size={88} lines={["Ce n’est pas", "une appli de plus.", { text: "C’est une promesse.", gold: true }]} /> },
];

/* 02 · COULISSES — la vérification */
const ep02: Beat[] = [
  { bg: "plum", node: (t) => <Statement t={t} dark={D} kicker="Coulisses" lines={["Comment un profil", "est vérifié", { text: "sur loveinfinity.", gold: true }]} /> },
  { bg: pat("sahel"), node: (t) => <NumberItem t={t} dark={D} n={1} total={3} tag="Pour entrer" title="Des photos contrôlées" sub="Notre équipe les regarde. Une vraie personne, un vrai visage." /> },
  { bg: "cream", node: (t) => <NumberItem t={t} dark={L} n={2} total={3} tag="Pour écrire" title="Un selfie vidéo" sub="Sans selfie vidéo vérifié, impossible d’envoyer un message." /> },
  { bg: pat("mandala"), node: (t) => <NumberItem t={t} dark={D} n={3} total={3} tag="Le badge le plus fort" title="La pièce d’identité" sub="En option. Elle donne le badge Certifié." /> },
  { bg: "cream", node: (t) => <Shot t={t} dark={L} src="li/verif.png" ratio={1430 / 548} wV={940} wS={900} kicker="Sur le site" caption="Les badges se gagnent. Ils ne se déclarent pas." /> },
  { bg: "plum", node: (t) => <Statement t={t} dark={D} size={84} lines={["Et ton nom, ton numéro", { text: "ne s’affichent jamais", gold: true }, "sur ton profil."]} /> },
];

/* 03 · BOUCLIER — 5 signes d'un faux profil (contenu à partager / enregistrer) */
const signs: [string, string][] = [
  ["On te demande de l’argent.", "Même « juste pour une urgence ». C’est non, toujours."],
  ["Les photos sont trop parfaites.", "Mannequin, uniforme, décor de rêve : prudence."],
  ["On veut vite te faire quitter l’appli.", "« Viens sur WhatsApp » dès le premier jour."],
  ["Jamais d’appel vidéo.", "Toujours une excuse pour ne pas se montrer."],
  ["« Je t’aime » au bout de 48 h.", "Un amour vrai prend le temps."],
];
const ep03: Beat[] = [
  { bg: "plum", node: (t) => <Statement t={t} dark={D} kicker="Bouclier" lines={[{ text: "5 signes", gold: true }, "d’un faux profil."]} sub="Enregistre cette vidéo. Envoie-la à quelqu’un que tu aimes." /> },
  ...signs.map(([title, sub], i): Beat => ({
    bg: i % 2 ? "cream" : pat(["batik", "kente", "zellige"][i / 2]),
    node: (t) => <NumberItem t={t} dark={i % 2 === 0} n={i + 1} total={5} title={title} sub={sub} />,
  })),
  { bg: "plum", node: (t) => <Statement t={t} dark={D} size={80} lines={["Sur loveinfinity,", "les demandes d’argent", { text: "sont bloquées", gold: true }, "dans les messages."]} sub="Et tout se signale en un geste." /> },
];

/* 04 · FLAG OU PAS FLAG — format jeu, commentaires */
const flags: [string, boolean][] = [
  ["Avant de demander ton numéro, la personne te laisse écouter sa voix.", true],
  ["Dès la première semaine, la conversation tourne autour de l’argent.", false],
  ["La personne propose un premier rendez-vous dans un lieu public.", true],
  ["La personne esquive toutes tes questions sur sa vie.", false],
  ["La personne dit clairement ce qu’elle cherche, dès le début.", true],
  ["« Tu es la femme / l’homme de ma vie »… au bout de deux jours.", false],
];
const ep04: Beat[] = [
  { bg: "plum", node: (t) => <Statement t={t} dark={D} kicker="Flag ou pas flag ?" lines={[{ text: "Green flag", color: "#4FC484" }, { text: "ou red flag ?", color: "#F0644E" }]} sub="Réponds avant la révélation. Compte tes points." /> },
  ...flags.map(([text, green], i): Beat => ({ bg: pat(["kente", "zellige", "batik", "mandala", "sahel", "berbere"][i]), node: (t) => <FlagCard t={t} text={text} green={green} n={i + 1} /> })),
  { bg: "cream", node: (t) => <Statement t={t} dark={L} lines={["Ton score ?", { text: "Dis-le en commentaire.", gold: true }]} sub="Sur loveinfinity, les intentions sont claires dès le profil." /> },
];

/* 05 · PROTECTIONS — ce que l'app fait en silence */
const ep05: Beat[] = [
  { bg: "plum", node: (t) => <Statement t={t} dark={D} kicker="Protections" lines={["Ce que tu ne vois pas", { text: "te protège.", gold: true }]} /> },
  { bg: "cream", node: (t) => <NumberItem t={t} dark={L} n={1} total={4} title="Selfie vidéo obligatoire" sub="Pas de selfie vidéo vérifié, pas de message." /> },
  { bg: pat("emeraude"), node: (t) => <NumberItem t={t} dark={D} n={2} total={4} title="Argent et crypto : bloqués" sub="Un message qui en demande n’est pas envoyé." /> },
  { bg: "cream", node: (t) => <NumberItem t={t} dark={L} n={3} total={4} title="Numéros et liens en attente" sub="Autorisés seulement après quelques échanges." /> },
  { bg: pat("damas"), node: (t) => <NumberItem t={t} dark={D} n={4} total={4} title="Une alerte claire" sub="Si la personne n’a pas vérifié sa pièce d’identité, tu es prévenu(e)." /> },
  { bg: "plum", node: (t) => <Statement t={t} dark={D} lines={["Un doute ?", { text: "Signale et bloque", gold: true }, "en un geste."]} /> },
];

/* 06 · INTENTIONS */
const ep06: Beat[] = [
  { bg: "plum", node: (t) => <Statement t={t} dark={D} kicker="Dis-le clairement" size={82} step={0.45} lines={["Tu veux du sérieux.", "L’autre veut juste s’amuser.", { text: "Résultat : du temps perdu.", gold: true }]} /> },
  { bg: "cream", node: (t) => <IntentTiles t={t} /> },
  { bg: pat("vagues"), node: (t) => <Statement t={t} dark={D} lines={["Tu ne vois que", "les personnes qui", { text: "cherchent la même chose.", gold: true }]} /> },
];

/* 07 · LA VOIX */
const ep07: Beat[] = [
  { bg: "plum", node: (t) => <Statement t={t} dark={D} kicker="Nouveau réflexe" step={0.4} lines={["Une photo,", "ça peut tromper.", { text: "Une vraie voix,", gold: true }, { text: "ça rassure.", gold: true }]} /> },
  { bg: pat("pivoine"), node: (t) => <VoiceCard t={t} /> },
  { bg: "cream", node: (t) => <PromptList t={t} dark={L} /> },
  { bg: "plum", node: (t) => <Statement t={t} dark={D} size={82} lines={["Rien ne crée plus vite", "la confiance qu’une", { text: "vraie voix chaleureuse.", gold: true }]} /> },
];

/* 08 · L'AMOUR A DES MOTIFS */
const ep08: Beat[] = [
  { bg: "plum", node: (t) => <Statement t={t} dark={D} kicker="Nos cultures" size={104} lines={["L’amour", "a des", { text: "motifs.", gold: true }]} /> },
  { bg: "plum", node: (t) => <MotifReel t={t} dur={6.2} /> },
  { bg: "cream", node: (t) => <Statement t={t} dark={L} lines={["Habille ton profil", "aux couleurs", { text: "de ta culture.", gold: true }]} sub="10 thèmes à motifs, inclus dans Premium." /> },
];

/* 09 · LE LIKE QUI COMPTE */
const ep09: Beat[] = [
  { bg: "cream", node: (t) => <Statement t={t} dark={L} step={0.45} lines={[{ text: "Swiper 100 fois", strike: true }, { text: "par jour,", strike: true }, { text: "sans rien ressentir.", strike: true }, { text: "Très peu pour nous.", gold: true }]} /> },
  { bg: "plum", node: (t) => <FiveLikes t={t} /> },
  { bg: pat("kente"), node: (t) => <Statement t={t} dark={D} lines={["Alors choisis-les", { text: "avec le cœur.", gold: true }]} /> },
  { bg: "cream", note: ILLU, node: (t) => <Shot t={t} dark={L} src="li/like-msg.png" ratio={700 / 584} wV={820} wS={560} caption="Et glisse un mot avec ton like." /> },
];

/* 10 · LETTRE */
const LETTRE = `À toi que je ne connais pas encore,

Je ne cherche pas la perfection.
Je cherche quelqu’un de vrai.
Quelqu’un qui dit ce qu’il veut,
et qui fait ce qu’il dit.

Si tu lis ces mots,
on se croisera peut-être bientôt.`;
const ep10: Beat[] = [
  { bg: pat("pivoine", true), node: (t) => <Letter t={t} text={LETTRE} /> },
  { bg: "plum", node: (t) => <Statement t={t} dark={D} align="center" lines={["Ta lettre commence", "par un", { text: "profil vrai.", gold: true }]} /> },
];

type Def = { id: string; label: string; beats: Beat[]; end: string[] };
export const S2: Def[] = [
  { id: "S2-01-Manifeste", label: "Manifeste", beats: ep01, end: ["L’amour sans limites."] },
  { id: "S2-02-Coulisses", label: "Coulisses", beats: ep02, end: ["Vérifié, pour de vrai."] },
  { id: "S2-03-FauxProfils", label: "Bouclier", beats: ep03, end: ["Rencontre en confiance."] },
  { id: "S2-04-Flags", label: "Flag ou pas", beats: ep04, end: ["Que des green flags."] },
  { id: "S2-05-Protections", label: "Protections", beats: ep05, end: ["Ta sécurité d’abord."] },
  { id: "S2-06-Intentions", label: "Intentions", beats: ep06, end: ["Dis ce que tu cherches."] },
  { id: "S2-07-Voix", label: "Ta voix", beats: ep07, end: ["Fais-toi entendre."] },
  { id: "S2-08-Motifs", label: "Nos cultures", beats: ep08, end: ["L’amour a des motifs."] },
  { id: "S2-09-LikeQuiCompte", label: "5 likes", beats: ep09, end: ["Chaque like compte."] },
  { id: "S2-10-Lettre", label: "Lettre", beats: ep10, end: ["Et si c’était toi ?"] },
];

export const makeEpisode = (d: Def): React.FC => {
  const Comp: React.FC = () => <Episode id={d.id} label={d.label} beats={d.beats} end={{ lines: d.end }} />;
  Comp.displayName = d.id;
  return Comp;
};
