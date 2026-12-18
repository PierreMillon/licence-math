/* ============================================================
   L1 MATHS — SYNTHÈSE — fiches/topologie.js
   Fiche TOPOLOGIE — amorce minimale en préparation de la L2 (demande
   explicite de Pierre, 18/12/2026 : « rajouter un minimal sur les
   4-5 premières pages de la topologie pour la L2 »).

   Source : « Introduction à la Topologie », Francis Nier & Dragoş
   Iftimie, Licence de Mathématiques, Université de Rennes 1 (document
   partagé en pièce jointe par Pierre) — Chapitre 1, §1.1 « Espaces
   métriques » en entier (pages 1 à 6 du polycopié : Définitions,
   Propriétés de la distance, Boules, Parties bornées/fonctions
   bornées, Exemples, Distance entre deux parties/diamètre, Norme/
   espaces vectoriels normés). Arrêt volontaire avant §1.2 « Espaces
   topologiques » (page 7) : scope délibérément réduit à "4-5 pages",
   borné à la fin d’une sous-section complète plutôt que coupé en plein
   milieu d’une notion.

   QCM à 3 réponses, wrongExplain pour chaque option fausse (convention
   du 21/09/2026). Pas de section de synthèse combinée (convention du
   21/10/2026) : contenu volontairement minimal, une seule notion par
   question, pas de combinaison de techniques à ce stade.

   &lt;/&gt; partout où `<`/`>` est un signe (jamais le caractère brut —
   voir CLAUDE.md, convention du 22/10/2026). */

const EXERCISES = [
  // ---------- §1 — Distance : définition et propriétés ----------
  {
    id: 'ex1', section: 'distance-def',
    statement: 'Une application \\(d:X\\times X\\to\\mathbb{R}\\) vérifie déjà \\(d(x,y)=0\\Leftrightarrow x=y\\) et la symétrie \\(d(x,y)=d(y,x)\\). Quel troisième axiome manque pour que \\(d\\) soit une distance ?',
    options: [
      'L’inégalité triangulaire : \\(\\forall x,y,z\\in X,\\ d(x,z)\\leq d(x,y)+d(y,z)\\)',
      '\\(d(x,y)\\geq0\\) pour tous \\(x,y\\in X\\)',
      '\\(d(x,x)&gt;0\\) pour tout \\(x\\in X\\)',
    ],
    correctIndex: 0,
    explain: 'Les trois axiomes d’une distance sont : \\(d(x,y)=0\\Leftrightarrow x=y\\), la symétrie, et l’inégalité triangulaire — c’est elle qui manque ici.',
    wrongExplain: {
      1: 'La positivité \\(d(x,y)\\geq0\\) est vraie, mais ce n’est PAS un axiome indépendant : elle se déduit des trois autres (voir Prop. 1.1.4), donc elle ne peut pas être « le troisième axiome manquant ».',
      2: 'Ceci contredit directement l’axiome déjà acquis \\(d(x,y)=0\\Leftrightarrow x=y\\) appliqué à \\(y=x\\) : on a toujours \\(d(x,x)=0\\), jamais \\(d(x,x)&gt;0\\).',
    },
  },
  {
    id: 'ex2', section: 'distance-def',
    statement: 'La Proposition 1.1.4 b) dit : « la distance entre les distances est plus petite que la distance ». Quelle inégalité traduit exactement cette phrase, pour \\(x,y,z\\in X\\) ?',
    options: [
      '\\(|d(x,y)-d(x,z)|\\leq d(y,z)\\)',
      '\\(d(x,y)-d(x,z)\\leq d(y,z)\\) (sans valeur absolue)',
      '\\(d(x,y)+d(x,z)\\leq d(y,z)\\)',
    ],
    correctIndex: 0,
    explain: 'La valeur absolue est essentielle : on obtient \\(d(x,z)-d(x,y)\\leq d(y,z)\\) par l’inégalité triangulaire, puis \\(d(x,y)-d(x,z)\\leq d(z,y)=d(y,z)\\) par symétrie — les deux sens combinés donnent la valeur absolue.',
    wrongExplain: {
      1: 'Cette inégalité n’est vraie que dans un sens (c’est la moitié de la preuve) — sans la valeur absolue, rien n’empêche \\(d(x,z)-d(x,y)\\) d’être la quantité positive, pas \\(d(x,y)-d(x,z)\\).',
      2: 'Une somme de deux distances positives est en général bien plus grande que \\(d(y,z)\\) seul (prendre \\(y=z\\) : le membre de droite est nul, mais la somme de gauche ne l’est pas forcément) — ce n’est pas la bonne opération.',
    },
  },

  // ---------- §2 — Boules, parties et fonctions bornées ----------
  {
    id: 'ex3', section: 'boules-bornees',
    statement: 'Dans un espace métrique \\((X,d)\\), quelle est la définition de la boule OUVERTE \\(B(x,r)\\) ?',
    options: [
      '\\(B(x,r)=\\{y\\in X,\\ d(x,y)&lt;r\\}\\)',
      '\\(B(x,r)=\\{y\\in X,\\ d(x,y)\\leq r\\}\\)',
      '\\(B(x,r)=\\{y\\in X,\\ d(x,y)=r\\}\\)',
    ],
    correctIndex: 0,
    explain: 'L’inégalité STRICTE caractérise la boule ouverte — c’est la seule différence avec la boule fermée.',
    wrongExplain: {
      1: 'Cette inégalité large définit la boule FERMÉE \\(B_f(x,r)\\), pas la boule ouverte : l’inégalité stricte est exactement ce qui distingue les deux.',
      2: 'Cet ensemble (\\(d(x,y)=r\\) exactement) est la sphère de centre \\(x\\) et de rayon \\(r\\) — les boules se définissent par une inégalité, jamais par une égalité.',
    },
  },
  {
    id: 'ex4', section: 'boules-bornees',
    statement: 'Pour \\(0&lt;r&lt;r_2\\), quelle inclusion est toujours vraie entre les boules de centre \\(x\\) ?',
    options: [
      '\\(B(x,r)\\subset B_f(x,r)\\subset B(x,r_2)\\)',
      '\\(B_f(x,r)\\subset B(x,r)\\)',
      '\\(B(x,r_2)\\subset B(x,r)\\)',
    ],
    correctIndex: 0,
    explain: 'La boule ouverte est toujours incluse dans la boule fermée de même rayon (inégalité stricte ⇒ inégalité large), elle-même incluse dans la boule ouverte d’un rayon strictement plus grand.',
    wrongExplain: {
      1: 'C’est l’inverse : \\(B(x,r)\\subset B_f(x,r)\\) (l’inégalité stricte implique la large), jamais le contraire en général — un point à distance exactement \\(r\\) est dans \\(B_f(x,r)\\) mais pas dans \\(B(x,r)\\).',
      2: 'Un rayon plus grand donne une boule plus grande, pas plus petite : c’est \\(B(x,r)\\subset B(x,r_2)\\) qui est vrai quand \\(r&lt;r_2\\).',
    },
  },
  {
    id: 'ex5', section: 'boules-bornees',
    statement: 'Une partie \\(A\\subset X\\) est dite bornée s’il existe une boule fermée \\(B_f(x_0,r)\\) telle que \\(A\\subset B_f(x_0,r)\\). Pourquoi ce caractère borné ne dépend-il pas du choix du centre \\(x_0\\) ?',
    options: [
      'Par inégalité triangulaire : avec un autre centre \\(x_1\\), il suffit de remplacer \\(r\\) par \\(r_1=r+d(x_0,x_1)\\) pour que \\(A\\subset B_f(x_1,r_1)\\) aussi',
      'Parce que toutes les boules fermées de \\(X\\) sont en réalité égales entre elles',
      'Ce n’est vrai que si \\(X=\\mathbb{R}^n\\), pas dans un espace métrique quelconque',
    ],
    correctIndex: 0,
    explain: 'Si \\(A\\subset B_f(x_0,r)\\), tout point de \\(A\\) est à distance \\(\\leq r\\) de \\(x_0\\), donc à distance \\(\\leq r+d(x_0,x_1)\\) de \\(x_1\\) par l’inégalité triangulaire — on peut donc toujours recentrer la boule englobante.',
    wrongExplain: {
      1: 'Des boules fermées de centres ou de rayons différents sont en général des ensembles distincts — l’argument ne repose pas sur une égalité entre boules mais sur l’inégalité triangulaire.',
      2: 'Le résultat est énoncé pour un espace métrique \\((X,d)\\) quelconque, pas seulement \\(\\mathbb{R}^n\\) : seule l’inégalité triangulaire (valable dans toute distance) est utilisée.',
    },
  },
  {
    id: 'ex6', section: 'boules-bornees',
    statement: 'Soit \\(X\\) un ensemble et \\((Y,d)\\) un espace métrique. Qu’est-ce qui rend une fonction \\(f:X\\to Y\\) bornée ?',
    options: [
      'Son image \\(f(X)\\) est une partie bornée de \\(Y\\)',
      'L’ensemble de départ \\(X\\) doit lui-même être une partie bornée',
      'La distance \\(d\\) sur \\(Y\\) doit être une distance bornée',
    ],
    correctIndex: 0,
    explain: 'La définition porte uniquement sur l’image \\(f(X)\\subset Y\\) : c’est elle qui doit être bornée au sens de la Définition 1.1.6, aucune condition n’est posée sur \\(X\\) ou sur \\(d\\) elle-même.',
    wrongExplain: {
      1: '\\(X\\) est ici un ensemble quelconque, sans structure métrique propre dans cette définition — seul \\(Y\\) (l’espace d’arrivée) a une distance, et c’est l’image dans \\(Y\\) qui doit être bornée.',
      2: 'Rien n’exige que \\(d\\) elle-même soit une distance bornée (beaucoup de distances usuelles, comme \\(|x-y|\\) sur \\(\\mathbb{R}\\), ne le sont pas) — seule l’image \\(f(X)\\) doit l’être.',
    },
  },

  // ---------- §3 — Exemples : distances usuelles sur Kⁿ ----------
  {
    id: 'ex7', section: 'exemples-distances',
    statement: 'Sur \\(\\mathbb{K}^n\\), on pose \\(d_1(x,y)=\\sum_{i=1}^n|y_i-x_i|\\), \\(d_2(x,y)=\\big(\\sum_{i=1}^n|y_i-x_i|^2\\big)^{1/2}\\) et \\(d_\\infty(x,y)=\\max_i|y_i-x_i|\\). Laquelle est la distance EUCLIDIENNE usuelle ?',
    options: [
      '\\(d_2\\)',
      '\\(d_1\\)',
      '\\(d_\\infty\\)',
    ],
    correctIndex: 0,
    explain: '\\(d_2\\) est la racine carrée d’une somme de carrés des écarts — exactement la distance euclidienne de la géométrie usuelle.',
    wrongExplain: {
      1: '\\(d_1\\) est une simple somme des écarts (sans carré ni racine) — c’est la distance « en taxi » (Manhattan), pas la distance euclidienne.',
      2: '\\(d_\\infty\\) est le plus grand des écarts composante par composante, pas une somme quadratique — ce n’est pas non plus la distance euclidienne.',
    },
  },
  {
    id: 'ex8', section: 'exemples-distances',
    statement: 'On munit un ensemble \\(X\\) (ayant au moins 2 éléments) de la distance triviale : \\(d(x,y)=0\\) si \\(x=y\\), \\(1\\) sinon. Que vaut la boule FERMÉE \\(B_f(x,1)\\) ?',
    options: [
      '\\(X\\) tout entier',
      '\\(\\{x\\}\\) seulement',
      'L’ensemble vide',
    ],
    correctIndex: 0,
    explain: 'Pour tout \\(y\\in X\\), \\(d(x,y)\\) vaut \\(0\\) ou \\(1\\), donc toujours \\(\\leq1\\) : l’inégalité large de la boule fermée est vérifiée par tout point de \\(X\\).',
    wrongExplain: {
      1: '\\(\\{x\\}\\) est la boule OUVERTE \\(B(x,1)\\) : l’inégalité stricte \\(d(x,y)&lt;1\\) exclut tout point à distance exactement \\(1\\). La boule FERMÉE, elle, inclut aussi ces points, donc \\(X\\) tout entier.',
      2: '\\(x\\) lui-même vérifie \\(d(x,x)=0\\leq1\\), donc \\(x\\in B_f(x,1)\\) : une boule fermée n’est jamais vide, elle contient toujours son centre.',
    },
  },

  // ---------- §4 — Distance entre deux parties, diamètre ----------
  {
    id: 'ex9', section: 'distance-parties',
    statement: 'On pose \\(d(A,B)=\\inf\\{d(x,y),\\ x\\in A,y\\in B\\}\\) pour deux parties \\(A,B\\) de \\(X\\). Avec \\(A=\\{0\\}\\subset\\mathbb{R}\\) et \\(B=\\{1/(n+1),n\\in\\mathbb{N}\\}\\), on trouve \\(d(A,B)=0\\) bien que \\(A\\neq B\\). Que montre cet exemple ?',
    options: [
      'Que \\(d(A,B)\\) n’est PAS une vraie distance sur \\(\\mathcal{P}(X)\\) : \\(d(A,B)=0\\) n’implique pas \\(A=B\\)',
      'Que la distance entre deux parties est toujours strictement positive si elles sont distinctes',
      'Que \\(A\\) et \\(B\\) sont en réalité le même ensemble',
    ],
    correctIndex: 0,
    explain: 'C’est précisément la mise en garde du cours : \\(d(A,B)\\) est un abus de notation, pas une distance au sens de la Définition 1.1.1 sur \\(\\mathcal{P}(X)\\) — deux parties distinctes peuvent être « à distance nulle » l’une de l’autre si elles s’accumulent l’une sur l’autre.',
    wrongExplain: {
      1: 'C’est l’inverse de ce que montre l’exemple : \\(A\\) et \\(B\\) sont clairement distincts (\\(A\\) ne contient que \\(0\\), \\(B\\) ne contient aucun \\(1/(n+1)\\) égal à \\(0\\)) et pourtant \\(d(A,B)=0\\).',
      2: '\\(A=\\{0\\}\\) et \\(B=\\{1/(n+1),n\\in\\mathbb{N}\\}\\) sont deux parties différentes de \\(\\mathbb{R}\\) (par exemple \\(0\\notin B\\)) — seule leur distance au sens de \\(d(A,B)\\) est nulle, pas les ensembles eux-mêmes.',
    },
  },
  {
    id: 'ex10', section: 'distance-parties',
    statement: 'On définit le diamètre d’une partie \\(A\\) par \\(\\text{Diam}(A)=\\sup\\{d(x,y),\\ x,y\\in A\\}\\). Quel lien relie \\(A\\) bornée et \\(\\text{Diam}(A)\\) ?',
    options: [
      '\\(A\\) est bornée si et seulement si \\(\\text{Diam}(A)\\) est fini',
      '\\(A\\) est bornée si et seulement si \\(\\text{Diam}(A)=0\\)',
      'Le diamètre n’a de sens que si \\(A\\) est déjà bornée',
    ],
    correctIndex: 0,
    explain: 'C’est l’équivalence énoncée juste après la Définition 1.1.10 : partie bornée et diamètre fini sont deux façons de dire la même chose.',
    wrongExplain: {
      1: '\\(\\text{Diam}(A)=0\\) signifierait que tous les points de \\(A\\) sont à distance nulle les uns des autres, donc que \\(A\\) est un singleton (ou vide) — une partie bornée bien plus grosse (un segment, une boule) a un diamètre fini mais non nul.',
      2: '\\(\\text{Diam}(A)=\\sup\\{d(x,y),x,y\\in A\\}\\) est défini pour toute partie \\(A\\), bornée ou non (il vaut alors \\(+\\infty\\) si \\(A\\) n’est pas bornée) — ce n’est pas une hypothèse préalable.',
    },
  },

  // ---------- §5 — Norme et espace vectoriel normé ----------
  {
    id: 'ex11', section: 'norme-evn',
    statement: 'Une norme \\(\\|\\cdot\\|\\) sur un \\(\\mathbb{K}\\)-espace vectoriel \\(E\\) vérifie l’homogénéité \\(\\|\\lambda x\\|=|\\lambda|\\,\\|x\\|\\), l’inégalité triangulaire, et \\(\\|x\\|=0\\Rightarrow x=0\\). Laquelle de ces propriétés, bien que toujours vraie, n’est PAS un axiome indépendant de la norme ?',
    options: [
      '\\(\\|x\\|\\geq0\\) pour tout \\(x\\in E\\)',
      'L’homogénéité \\(\\|\\lambda x\\|=|\\lambda|\\,\\|x\\|\\)',
      'L’inégalité triangulaire \\(\\|x+y\\|\\leq\\|x\\|+\\|y\\|\\)',
    ],
    correctIndex: 0,
    explain: 'Exactement comme pour les distances (Prop. 1.1.4), la positivité \\(\\|x\\|\\geq0\\) se déduit des trois axiomes (ici via \\(\\lambda=0\\) et \\(\\lambda=-1\\)) — ce n’est pas un axiome à part entière.',
    wrongExplain: {
      1: 'L’homogénéité fait bien partie des 3 axiomes indépendants de la définition d’une norme — ce n’est pas elle qui se déduit des autres.',
      2: 'L’inégalité triangulaire fait aussi partie des 3 axiomes indépendants — elle ne se déduit pas des deux autres, c’est l’inverse qui est vrai pour la positivité.',
    },
  },
  {
    id: 'ex12', section: 'norme-evn',
    statement: 'La Proposition 1.1.13 affirme que si \\((E,\\|\\cdot\\|)\\) est un espace vectoriel normé, alors \\(d(x,y)=\\|y-x\\|\\) définit une distance sur \\(E\\). Quel axiome de la norme entraîne l’axiome \\(d(x,y)=0\\Rightarrow x=y\\) de cette distance induite ?',
    options: [
      '\\(\\|x\\|=0\\Rightarrow x=0\\), appliqué à \\(x\\) remplacé par \\(y-x\\)',
      'L’homogénéité \\(\\|\\lambda x\\|=|\\lambda|\\,\\|x\\|\\)',
      'L’inégalité triangulaire \\(\\|x+y\\|\\leq\\|x\\|+\\|y\\|\\)',
    ],
    correctIndex: 0,
    explain: 'Si \\(d(x,y)=\\|y-x\\|=0\\), l’axiome \\(\\|z\\|=0\\Rightarrow z=0\\) appliqué à \\(z=y-x\\) donne \\(y-x=0\\), donc \\(x=y\\).',
    wrongExplain: {
      1: 'L’homogénéité sert à établir la symétrie de \\(d\\) (via \\(\\lambda=-1\\) : \\(\\|x-y\\|=\\|-(y-x)\\|=|-1|\\,\\|y-x\\|=\\|y-x\\|\\)), pas l’implication \\(d(x,y)=0\\Rightarrow x=y\\).',
      2: 'L’inégalité triangulaire de la norme sert à établir l’inégalité triangulaire de la distance induite, pas l’implication \\(d(x,y)=0\\Rightarrow x=y\\).',
    },
  },
  {
    id: 'ex13', section: 'norme-evn',
    statement: 'Sur \\(\\mathbb{K}^n\\), pour \\(1\\leq p&lt;+\\infty\\) on pose \\(\\|x\\|_p=\\big(\\sum_{i=1}^n|x_i|^p\\big)^{1/p}\\). Quelle est la formule de \\(\\|x\\|_\\infty\\) (cas \\(p=+\\infty\\)) ?',
    options: [
      '\\(\\|x\\|_\\infty=\\max_{i\\in\\{1,\\ldots,n\\}}|x_i|\\)',
      '\\(\\|x\\|_\\infty=\\sum_{i=1}^n|x_i|\\)',
      '\\(\\|x\\|_\\infty=\\big(\\sum_{i=1}^n|x_i|^2\\big)^{1/2}\\)',
    ],
    correctIndex: 0,
    explain: 'Le cas \\(p=+\\infty\\) est défini à part, directement comme le maximum des valeurs absolues des composantes — pas comme une limite calculée de la formule en \\(p\\) fini.',
    wrongExplain: {
      1: 'Cette formule (somme des valeurs absolues) est \\(\\|x\\|_1\\) (cas \\(p=1\\)), pas \\(\\|x\\|_\\infty\\).',
      2: 'Cette formule (racine carrée d’une somme de carrés) est \\(\\|x\\|_2\\) (cas \\(p=2\\), la norme euclidienne), pas \\(\\|x\\|_\\infty\\).',
    },
  },
];

const SECTIONS = [
  {
    id: 'distance-def', title: '§1 — DISTANCE : DÉFINITION ET PROPRIÉTÉS',
    cours: '<span class="math">Distance</span> \\(d:X\\times X\\to\\mathbb{R}\\) vérifie \\(d(x,y)=0\\Leftrightarrow x=y\\), symétrie \\(d(x,y)=d(y,x)\\), inégalité triangulaire \\(d(x,z)\\leq d(x,y)+d(y,z)\\)<br>Un couple \\((X,d)\\) est appelé <span class="math">espace métrique</span><br><span class="math">Positivité</span> \\(d(x,y)\\geq0\\) n’est pas un axiome indépendant : elle se déduit des trois autres<br><span class="math">Distance entre les distances</span> \\(|d(x,y)-d(x,z)|\\leq d(y,z)\\)',
  },
  {
    id: 'boules-bornees', title: '§2 — BOULES, PARTIES ET FONCTIONS BORNÉES',
    cours: '<span class="math">Boule ouverte</span> \\(B(x,r)=\\{y\\in X,\\ d(x,y)&lt;r\\}\\) ; <span class="math">boule fermée</span> \\(B_f(x,r)=\\{y\\in X,\\ d(x,y)\\leq r\\}\\)<br>Pour \\(0&lt;r&lt;r_2\\) : \\(B(x,r)\\subset B_f(x,r)\\subset B(x,r_2)\\)<br><span class="math">Partie bornée</span> : \\(A\\subset X\\) telle qu’il existe \\(B_f(x_0,r)\\) avec \\(A\\subset B_f(x_0,r)\\) — ne dépend pas du choix de \\(x_0\\)<br><span class="math">Fonction bornée</span> \\(f:X\\to Y\\) : son image \\(f(X)\\) est bornée dans \\(Y\\)',
  },
  {
    id: 'exemples-distances', title: '§3 — EXEMPLES : DISTANCES USUELLES SUR Kⁿ',
    cours: 'Sur \\(\\mathbb{K}^n\\) : \\(d_1(x,y)=\\sum|y_i-x_i|\\), \\(d_2(x,y)=(\\sum|y_i-x_i|^2)^{1/2}\\) (distance euclidienne), \\(d_\\infty(x,y)=\\max_i|y_i-x_i|\\)<br><span class="math">Distance triviale</span> sur un ensemble \\(X\\) quelconque : \\(d(x,y)=0\\) si \\(x=y\\), \\(1\\) sinon',
  },
  {
    id: 'distance-parties', title: '§4 — DISTANCE ENTRE DEUX PARTIES, DIAMÈTRE',
    cours: '<span class="math">Distance entre deux parties</span> \\(d(A,B)=\\inf\\{d(x,y),\\ x\\in A,y\\in B\\}\\) — abus de notation, pas une vraie distance sur \\(\\mathcal{P}(X)\\) : \\(d(A,B)=0\\) n’implique pas \\(A=B\\)<br><span class="math">Diamètre</span> \\(\\text{Diam}(A)=\\sup\\{d(x,y),\\ x,y\\in A\\}\\) ; \\(A\\) bornée \\(\\Leftrightarrow\\) \\(\\text{Diam}(A)\\) fini',
  },
  {
    id: 'norme-evn', title: '§5 — NORME ET ESPACE VECTORIEL NORMÉ',
    cours: '<span class="math">Norme</span> \\(\\|\\cdot\\|:E\\to\\mathbb{R}_+\\) vérifie homogénéité \\(\\|\\lambda x\\|=|\\lambda|\\,\\|x\\|\\), \\(\\|x\\|=0\\Rightarrow x=0\\), inégalité triangulaire \\(\\|x+y\\|\\leq\\|x\\|+\\|y\\|\\)<br>\\(\\|x\\|\\geq0\\) n’est pas non plus un axiome indépendant (même remarque que pour les distances)<br><span class="math">Distance induite</span> \\(d(x,y)=\\|y-x\\|\\) est une distance sur \\(E\\)<br>\\(\\|x\\|_\\infty=\\max_i|x_i|\\) sur \\(\\mathbb{K}^n\\) (cas \\(p=+\\infty\\) de \\(\\|x\\|_p\\))',
  },
];

initFiche({ STATE_KEY: CHAPTER_STATE_KEYS.topologie, CHAPTER_ID: 'topologie', EXERCISES, SECTIONS });
