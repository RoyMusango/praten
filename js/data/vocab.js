// Corpus de vocabulaire (débutant) : "néerlandais | français | synonymes (séparés par ;)"
// Les noms sont donnés avec leur article (de / het). (BE) = usage courant en Flandre.
(function (global) {
  const RAW = {
    basis: { label: 'Les bases : saluer, remercier', prio: 1, words: `
hallo | bonjour, salut | hoi; dag (BE)
dag | bonjour, au revoir (BE) | hallo; tot ziens
goedemorgen | bonjour (le matin) | morgen
goedemiddag | bonjour (l’après-midi) |
goedenavond | bonsoir |
goedenacht | bonne nuit | slaapwel
tot ziens | au revoir | dag; daag
tot straks | à tout à l’heure | tot zo
tot morgen | à demain |
dank je wel | merci (tu) | bedankt; merci (BE)
dank u wel | merci (vous) | bedankt
alsjeblieft | s’il te plaît, voilà (tu) | alstublieft (vous)
alstublieft | s’il vous plaît, voilà | alsjeblieft (tu)
graag gedaan | avec plaisir, de rien | geen dank
sorry | pardon, désolé | excuseer (BE); pardon
ja | oui |
nee | non | neen (BE)
oké | d’accord | goed; in orde
Hoe gaat het? | Comment ça va ? | Alles goed?
Goed, en met jou? | Bien, et toi ? | Prima, en jij?
Hoe heet je? | Comment t’appelles-tu ? | Wat is je naam?
Ik heet … | Je m’appelle… | Mijn naam is …
Aangenaam. | Enchanté. | Leuk je te ontmoeten.
Welkom! | Bienvenue ! |
` },
    zinnen: { label: 'Phrases de survie', prio: 1, words: `
Ik begrijp het niet. | Je ne comprends pas. | Ik versta het niet.
Kunt u dat herhalen? | Pouvez-vous répéter ? | Nog een keer, alstublieft?
Langzaam, alstublieft. | Lentement, s’il vous plaît. | Wat trager, alstublieft.
Spreekt u Frans? | Parlez-vous français ? |
Spreekt u Engels? | Parlez-vous anglais ? |
Ik spreek een beetje Nederlands. | Je parle un peu néerlandais. |
Ik leer Nederlands. | J’apprends le néerlandais. |
Hoe zeg je … in het Nederlands? | Comment dit-on … en néerlandais ? |
Wat betekent …? | Que signifie … ? |
Ik weet het niet. | Je ne sais pas. |
Geen probleem. | Pas de problème. | Geen zorgen.
Waar is …? | Où est … ? |
Hoeveel kost het? | Combien ça coûte ? | Wat kost het?
Ik wil graag … | Je voudrais… | Mag ik … ?
Mag ik …? | Puis-je… ? |
Ik ben Belg. | Je suis belge. |
Ik kom uit Brussel. | Je viens de Bruxelles. |
Ik ben student. | Je suis étudiant. |
` },
    getallen: { label: 'Nombres', prio: 1, words: `
nul | zéro |
een | un | één (avec accent quand on insiste)
twee | deux |
drie | trois |
vier | quatre |
vijf | cinq |
zes | six |
zeven | sept |
acht | huit |
negen | neuf |
tien | dix |
elf | onze |
twaalf | douze |
dertien | treize |
veertien | quatorze |
vijftien | quinze |
twintig | vingt |
eenentwintig | vingt et un (« un-et-vingt ») |
dertig | trente |
veertig | quarante |
vijftig | cinquante |
honderd | cent |
duizend | mille |
de euro | l’euro |
` },
    tijd: { label: 'Temps : jours, heures, moments', prio: 1, words: `
vandaag | aujourd’hui |
morgen | demain |
gisteren | hier |
nu | maintenant | nu meteen
straks | tout à l’heure | zo meteen
later | plus tard |
altijd | toujours |
nooit | jamais |
soms | parfois | af en toe
vaak | souvent |
de dag | le jour |
de week | la semaine |
het weekend | le week-end |
de maand | le mois |
het jaar | l’année |
maandag | lundi |
dinsdag | mardi |
woensdag | mercredi |
donderdag | jeudi |
vrijdag | vendredi |
zaterdag | samedi |
zondag | dimanche |
het uur | l’heure (om drie uur = à trois heures) |
Hoe laat is het? | Quelle heure est-il ? | Hoe laat?
half drie | deux heures et demie (pas trois !) | halfdrie
kwart over vier | quatre heures et quart |
de ochtend | le matin | de morgen
de middag | l’après-midi |
de avond | le soir |
de nacht | la nuit |
` },
    personen: { label: 'Personnes & famille', prio: 1, words: `
ik | je |
jij | tu | je
u | vous (politesse) |
hij | il |
zij | elle ; ils, elles | ze
wij | nous | we
jullie | vous (pluriel) |
de man | l’homme, le mari |
de vrouw | la femme |
het kind | l’enfant | de kinderen (pluriel)
de vriend | l’ami, le petit ami | de kameraad; de maat (familier)
de vriendin | l’amie, la petite amie |
de familie | la famille |
de vader | le père | papa
de moeder | la mère | mama
de broer | le frère |
de zus | la sœur | de zuster
de ouders | les parents |
de collega | le collègue |
de buur | le voisin | de buurman; de buurvrouw (la voisine)
` },
    werkwoorden: { label: 'Verbes essentiels', prio: 1, words: `
zijn | être |
hebben | avoir |
gaan | aller |
komen | venir |
doen | faire |
maken | faire, fabriquer |
kunnen | pouvoir (capacité), savoir faire |
willen | vouloir |
moeten | devoir |
mogen | avoir le droit de, pouvoir (permission) |
weten | savoir |
kennen | connaître |
zien | voir |
kijken | regarder |
horen | entendre |
luisteren | écouter |
spreken | parler (une langue) | praten (bavarder)
zeggen | dire |
vragen | demander |
antwoorden | répondre |
eten | manger |
drinken | boire |
werken | travailler |
wonen | habiter |
leren | apprendre |
studeren | étudier |
lezen | lire |
schrijven | écrire |
kopen | acheter |
betalen | payer |
wachten | attendre |
nemen | prendre |
geven | donner |
zoeken | chercher |
vinden | trouver, penser (= trouver que) |
begrijpen | comprendre | verstaan
helpen | aider |
` },
    bijvoeglijk: { label: 'Adjectifs de base', prio: 1, words: `
goed | bon, bien |
slecht | mauvais |
groot | grand |
klein | petit |
mooi | beau | schoon (BE)
lekker | bon (nourriture), délicieux |
leuk | sympa, chouette | plezant (BE); tof
duur | cher |
goedkoop | bon marché |
nieuw | nouveau |
oud | vieux |
jong | jeune |
warm | chaud |
koud | froid |
moe | fatigué |
blij | content | content (BE)
druk | occupé, chargé, animé |
rustig | calme |
snel | rapide |
traag | lent | langzaam
makkelijk | facile | gemakkelijk
moeilijk | difficile |
belangrijk | important |
` },
    vragen: { label: 'Mots interrogatifs', prio: 1, words: `
wie | qui |
wat | quoi, que |
waar | où |
wanneer | quand |
hoe | comment |
waarom | pourquoi |
hoeveel | combien |
welk / welke | quel, quelle |
hoe laat | à quelle heure |
waar … vandaan? | d’où ? | Waar kom je vandaan?
` },
    eten: { label: 'Manger et boire', prio: 2, words: `
de koffie | le café |
de thee | le thé |
het water | l’eau | plat water / bruiswater
het bier | la bière | een pintje (BE)
de wijn | le vin |
het brood | le pain |
het broodje | le sandwich, le petit pain |
de kaas | le fromage |
de friet | les frites | frietjes (BE)
de wafel | la gaufre |
de soep | la soupe |
het vlees | la viande |
de vis | le poisson |
de groenten | les légumes |
het fruit | les fruits |
de appel | la pomme |
het ontbijt | le petit-déjeuner |
de lunch | le déjeuner (repas de midi) | het middageten
het avondeten | le dîner, le souper (repas du soir) |
de rekening | l’addition |
Smakelijk! | Bon appétit ! | Eet smakelijk!
Gezondheid! | Santé ! (et « à vos souhaits ») | Santé! (BE)
Een koffie, alstublieft. | Un café, s’il vous plaît. |
Mag ik de rekening? | L’addition, s’il vous plaît ? | De rekening, alstublieft.
het café | le café (lieu) |
de bakker | la boulangerie, le boulanger | de bakkerij
de supermarkt | le supermarché |
` },
    stad: { label: 'En ville, se déplacer', prio: 2, words: `
de stad | la ville |
de straat | la rue |
het station | la gare |
de trein | le train |
de tram | le tram |
de bus | le bus |
de fiets | le vélo |
de auto | la voiture | de wagen (BE)
het kaartje | le ticket | het ticket; het biljet
enkel | aller simple (billet) | enkele reis
heen en terug | aller-retour | retour (Pays-Bas)
links | à gauche |
rechts | à droite |
rechtdoor | tout droit |
dichtbij | près |
ver | loin |
de halte | l’arrêt |
het perron | le quai | het spoor (la voie)
de winkel | le magasin |
de apotheek | la pharmacie |
de bank | la banque, le banc |
het ziekenhuis | l’hôpital |
de markt | le marché ; la grand-place |
` },
    huis: { label: 'Logement', prio: 2, words: `
het huis | la maison |
het appartement | l’appartement |
het kot | le kot, la chambre d’étudiant (BE) | de studentenkamer
de kamer | la chambre, la pièce |
de keuken | la cuisine |
de badkamer | la salle de bain |
het toilet | les toilettes | de wc
de tafel | la table |
de stoel | la chaise |
het bed | le lit |
de deur | la porte |
het raam | la fenêtre |
de sleutel | la clé |
de huur | le loyer |
` },
    werk: { label: 'Études & travail', prio: 2, words: `
het werk | le travail | de job (BE)
de universiteit | l’université | de unief (BE)
de student | l’étudiant |
de les | le cours |
het examen | l’examen |
de stage | le stage |
het kantoor | le bureau (lieu) |
de computer | l’ordinateur | de pc
de vergadering | la réunion |
de baas | le patron | de chef
de collega | le collègue |
het bedrijf | l’entreprise | de firma
het geld | l’argent | de centen (BE, familier)
de rekening | le compte (en banque), la facture |
de lening | le prêt |
de kunstmatige intelligentie | l’intelligence artificielle | artificiële intelligentie (BE); AI
de gegevens | les données | de data
het programma | le programme |
de ingenieur | l’ingénieur |
blokken | bloquer, réviser pour les examens (BE) | studeren
` },
    weer: { label: 'Météo', prio: 3, words: `
het weer | le temps (météo) |
de zon | le soleil |
de regen | la pluie |
het regent | il pleut |
de wind | le vent |
de sneeuw | la neige |
Het is koud. | Il fait froid. |
Het is warm. | Il fait chaud. |
Wat een weer! | Quel temps ! | Wat een rotweer! (sale temps)
` },
    voetbal: { label: 'Football & loisirs', prio: 3, words: `
het voetbal | le football |
de match | le match | de wedstrijd
de ploeg | l’équipe (BE) | het team; de club
het doelpunt | le but | de goal
scoren | marquer |
winnen | gagner |
verliezen | perdre |
het gelijkspel | le match nul |
de supporter | le supporter | de fan
de hobby | le hobby |
de film | le film |
de muziek | la musique |
sporten | faire du sport |
` },
    vlaams: { label: 'Le flamand du quotidien', prio: 3, words: `
amai | waouw, oh là là (BE) | wauw
allee | allez, bon (BE) | kom op
goesting hebben | avoir envie (BE) | zin hebben
efkes | un instant (BE) | even
ambetant | embêtant (BE) | vervelend
plezant | agréable, chouette (BE) | leuk; fijn
de gsm | le portable (BE) | de mobiele telefoon
een babbeltje slaan | taper la causette (BE) | wat praten
Santé! | Santé ! (BE) | Proost!; Gezondheid!
Merci! | Merci ! (BE) | Dank je wel!
` },
    winkel: { label: 'Faire les courses', prio: 2, words: `
de kassa | la caisse
met de kaart | par carte | met bancontact
contant | en liquide | cash
Hoeveel kost dat? | Combien ça coûte ? | Wat kost dat?
Dat is duur | C'est cher | prijzig
Dat is goedkoop | C'est bon marché | niet duur
de zak | le sac | het zakje; de tas
een kilo | un kilo
een stuk | un morceau | een stukje
Nog iets? | Autre chose ? | Anders nog iets?
Nee, dat is alles | Non, c'est tout | Dat was het
de slager | le boucher, la boucherie | de beenhouwer (Flandre)
open | ouvert
gesloten | fermé | dicht
de korting | la réduction | de promotie
het kasticket | le ticket de caisse (Flandre) | het bonnetje
Ik kijk even rond | Je regarde juste
Hebt u...? | Avez-vous... ? | Heeft u...?
` },
    lichaam: { label: 'Corps & santé', prio: 2, words: `
het hoofd | la tête
de arm | le bras
de hand | la main
het been | la jambe
de voet | le pied
de buik | le ventre
de rug | le dos
de keel | la gorge
het oog | l'œil | de ogen (les yeux)
de tand | la dent
Ik ben ziek | Je suis malade | Ik voel me niet goed
Ik heb pijn | J'ai mal
Ik heb hoofdpijn | J'ai mal à la tête
Ik heb koorts | J'ai de la fièvre
de dokter | le médecin | de huisarts
Beterschap! | Bon rétablissement ! | Word snel beter!
de neus | le nez
het oor | l'oreille | de oren (les oreilles)
` },
    kleren: { label: 'Vêtements & couleurs', prio: 2, words: `
de kleren | les vêtements | de kleding
de broek | le pantalon
het hemd | la chemise | het overhemd (Pays-Bas)
de trui | le pull
de jas | la veste, le manteau
de schoenen | les chaussures
de rok | la jupe
de jurk | la robe | het kleed (Flandre)
de sjaal | l'écharpe
de muts | le bonnet
rood | rouge
blauw | bleu
groen | vert
geel | jaune
zwart | noir
wit | blanc
grijs | gris
Mag ik dit passen? | Je peux essayer ceci ? | Kan ik dit passen?
Welke maat? | Quelle taille ?
` },
    vrijetijd: { label: 'Loisirs & sorties', prio: 2, words: `
de vrije tijd | le temps libre
wandelen | se promener | een wandeling maken
zwemmen | nager
naar muziek luisteren | écouter de la musique
een film kijken | regarder un film | naar een film kijken
uitgaan | sortir (le soir)
op café gaan | aller au café (Flandre) | iets gaan drinken
het concert | le concert
het museum | le musée
Ik doe graag... | J'aime faire...
Heb je zin om...? | Tu as envie de... ? | Zin in...?
Goed idee! | Bonne idée !
Ik kan niet | Je ne peux pas | Het lukt me niet
afspreken | se donner rendez-vous | een afspraak maken
Wanneer spreken we af? | On se voit quand ?
Tot dan! | À plus tard (au moment convenu) !
tennissen | jouer au tennis
koken | cuisiner
` },
    gevoel: { label: 'Émotions & réactions', prio: 2, words: `
boos | fâché | kwaad
verdrietig | triste
bang | qui a peur | Ik ben bang (j'ai peur)
nerveus | nerveux, stressé | gestrest
Ik heb het druk | Je suis occupé | Ik heb veel werk
Het gaat niet zo goed | Ça ne va pas très bien
Wat jammer! | Dommage ! | Jammer!
Wat leuk! | Super, chouette ! | Fijn!
Geen probleem | Pas de problème | Geen zorgen
Het maakt niet uit | Ça ne fait rien, peu importe | Dat maakt niet uit
Ik vind het leuk | J'aime bien ça
Ik vind het niet leuk | Je n'aime pas ça
Echt? | Vraiment ? | Meen je dat?
tevreden | satisfait
verrast | surpris
` },
    geld: { label: 'Banque & argent', prio: 2, words: `
de bankkaart | la carte bancaire | de bancontactkaart
de geldautomaat | le distributeur de billets | de bankautomaat
geld afhalen | retirer de l'argent
overschrijven | virer (de l'argent) | een overschrijving doen
sparen | épargner
lenen | emprunter, prêter
het loon | le salaire | het salaris
de prijs | le prix
het muntstuk | la pièce de monnaie | de munt
het briefje | le billet | het bankbiljet
de rente | les intérêts | de interest
gratis | gratuit
het wisselgeld | la monnaie (rendue)
de pincode | le code secret
de factuur | la facture
kosten | coûter
betalen met de gsm | payer avec le téléphone (Flandre) | betalen met je telefoon
` },
    verbinding: { label: 'Petits mots pour relier', prio: 2, words: `
en | et
maar | mais
of | ou
want | car
omdat | parce que
dus | donc
ook | aussi
eerst | d'abord
daarna | ensuite, après | dan; vervolgens
toen | alors, à ce moment-là (passé)
misschien | peut-être
natuurlijk | bien sûr | uiteraard
eigenlijk | en fait
bijvoorbeeld | par exemple
zeker | sûrement, certainement | zeker weten!
` },
  };

  const THEMES = {};
  const WORDS = [];
  for (const [id, t] of Object.entries(RAW)) {
    THEMES[id] = { id, label: t.label, course: !!t.course, prio: t.prio, count: 0 };
    for (const line of t.words.split('\n')) {
      if (!line.trim()) continue;
      const [tl, fr, syn] = line.split('|').map(s => (s || '').trim());
      WORDS.push({ id: id + ':' + tl, theme: id, tl, fr, syn: syn ? syn.split(';').map(s => s.trim()).filter(Boolean) : [] });
      THEMES[id].count++;
    }
  }
  global.VOCAB = { THEMES, WORDS };
})(typeof window !== 'undefined' ? window : globalThis);
