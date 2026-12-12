/* ============================================================
   L1 MATHS — SYNTHÈSE — fiches/logique.js
   Rendu + vérification des exercices de la fiche LOGIQUE.
   Tous les exercices sont des QCM à 3 réponses.
   Reconstruit intégralement à partir de « Raisonnement et ensembles »
   (L1 INU Champollion) : 6 chapitres (raisonnement,
   ensembles, fonctions/applications, injections/surjections/
   bijections, image directe/réciproque, relations d'équivalence).

   §I.6 (PGCD, PPCM) ajoutée le 21/10/2026, demande explicite. Source :
   « Formules à réviser (L1 Maths) - avec ensembles » (note Google Doc
   rédigée par Pierre lui-même le 12/10/2026, probablement une synthèse
   issue d'une conversation Claude antérieure) — PAS le document officiel
   « raisonnement_ensembles.pdf » (vérifié : ce document ne couvre pas
   le PGCD/PPCM/Bézout/Gauss du tout, uniquement la relation « divise »
   de base en §I.1). Une seconde source existe (« Algèbre - Bases
   small.pdf », Gaël) mais c'est un scan à l'OCR trop dégradé pour
   servir de texte (même limite que d'autres PDF de Gaël déjà notée
   ailleurs dans ce fichier/CLAUDE.md). Contenu mathématique standard
   et classique (arithmétique de base), pas de risque de contresens
   malgré l'absence de source officielle confirmée — à ajuster si un
   vrai document de cours sur ce sujet est identifié plus tard.
   ============================================================ */

const EXERCISES = [
  {
    id: "ex1", section: "assertions",
    statement: "Selon le cours, que signifie « b divise a » (noté \\(b \\mid a\\)) ?",
    options: ["Il existe un entier q tel que a = bq", "Il existe un entier q tel que b = aq", "a et b ont le même reste dans la division par un entier fixé"],
    correctIndex: 0,
    explain: "Par définition du cours, b|a signifie qu'il existe un entier q tel que a = bq (b est un diviseur de a).",
  },
  {
    id: "ex2", section: "connecteurs",
    statement: "D'après la table de vérité du cours, quand l'implication \\(s\\Rightarrow S\\) est-elle fausse ?",
    options: ["Uniquement quand s est vraie et S est fausse", "Quand s et S sont toutes les deux fausses", "Quand s est fausse, quelle que soit la valeur de S"],
    correctIndex: 0,
    explain: "Par définition, s⇒S est fausse exactement dans le seul cas où s est vraie et S est fausse ; dans tous les autres cas (y compris s fausse) elle est vraie.",
  },
  {
    id: "ex3", section: "connecteurs",
    statement: "Quelle est la négation de l'implication \\(s\\Rightarrow S\\) ?",
    options: ["s et ¬S", "¬s et S", "¬s ⇒ ¬S"],
    correctIndex: 0,
    explain: "Le cours établit que la négation de s⇒S est « s et ¬S » (s vraie, S fausse).",
  },
  {
    id: "ex4", section: "quantificateurs",
    statement: "Quelle est la négation de \\(\\forall x \\in E, s(x)\\) ?",
    options: ["∃x ∈ E, ¬s(x)", "∀x ∈ E, ¬s(x)", "∃x ∈ E, s(x)"],
    correctIndex: 0,
    explain: "La négation d'un ∀ est un ∃ portant sur la négation de l'assertion : ¬(∀x, s(x)) = ∃x, ¬s(x).",
  },
  {
    id: "ex5", section: "quantificateurs",
    statement: "D'après le cours, les assertions « \\(\\forall m \\in \\mathbb{R}, \\exists x \\in \\mathbb{R}, m = 2x+1\\) » et « \\(\\exists x \\in \\mathbb{R}, \\forall m \\in \\mathbb{R}, m = 2x+1\\) » sont-elles équivalentes ?",
    options: ["Non : la première est vraie (x dépend de m) mais la seconde est fausse (il faudrait un x fixe convenant à tout m)", "Oui, l'ordre des quantificateurs ∀ et ∃ ne change jamais le sens d'une assertion", "Non, c'est l'inverse : la première est fausse et la seconde est vraie"],
    correctIndex: 0,
    explain: "Le cours souligne que changer l'ordre des quantificateurs ∀∃ peut changer complètement le sens : ici seule la première assertion (où x peut dépendre de m) est vraie.",
  },
  {
    id: "ex6", section: "types-raisonnement",
    statement: "Pour démontrer une implication \\(s\\Rightarrow S\\) par contraposition, que doit-on démontrer ?",
    options: ["¬S ⇒ ¬s", "¬s ⇒ ¬S", "S ⇒ s"],
    correctIndex: 0,
    explain: "La contraposée de s⇒S est ¬S⇒¬s, et le cours montre qu'une implication est toujours équivalente à sa contraposée.",
  },
  {
    id: "ex7", section: "types-raisonnement",
    statement: "Dans la preuve de l'irrationalité de √2 donnée dans le cours, quel type de raisonnement est utilisé ?",
    options: ["Un raisonnement par l'absurde, en supposant √2 = a/b puis en aboutissant à une contradiction sur la parité de a et b", "Une récurrence forte sur les entiers a et b", "Une disjonction de cas sur le signe de a et de b"],
    correctIndex: 0,
    explain: "Le cours suppose √2 rationnel (a/b avec a,b non tous deux pairs), puis montre que a et b sont tous deux pairs, contredisant l'hypothèse — c'est un raisonnement par l'absurde.",
  },
  {
    id: "ex8", section: "recurrence",
    statement: "Dans une récurrence à deux pas pour montrer ∀n≥0, P(n), que doit-on vérifier à l'initialisation ?",
    options: ["P(0) ET P(1)", "Seulement P(0)", "P(0), P(1) et P(2)"],
    correctIndex: 0,
    explain: "Le cours précise que la récurrence à deux pas nécessite d'initialiser sur les deux premières valeurs P(0) et P(1), sinon l'hérédité ne s'amorce pas correctement (exemple des suites un+2=un+1+un).",
  },
  {
    id: "ex35", section: "arithmetique",
    statement: "Pour deux entiers \\(a,b\\), le produit \\(\\text{pgcd}(a,b)\\times\\text{ppcm}(a,b)\\) est égal à :",
    options: ["\\(a\\times b\\)", "\\(a+b\\)", "\\(\\max(a,b)\\)"],
    correctIndex: 0,
    explain: "Identité fondamentale reliant les deux notions : le produit du plus grand diviseur commun et du plus petit multiple commun redonne toujours le produit des deux nombres de départ.",
    wrongExplain: {
      1: "Cette identité relie un PRODUIT (pgcd×ppcm) à un produit (a×b), pas à une somme — ce n'est pas la bonne opération.",
      2: "\\(\\max(a,b)\\) ne fait intervenir qu'un des deux nombres, jamais leur relation de divisibilité mutuelle — ce n'est pas lié au pgcd ou au ppcm.",
    },
  },
  {
    id: "ex36", section: "arithmetique",
    statement: "Le \\(\\text{pgcd}(a,b)\\) (plus grand commun diviseur) est, par définition :",
    options: ["Le plus grand entier qui divise à la fois \\(a\\) et \\(b\\)", "Le plus petit entier qui divise à la fois \\(a\\) et \\(b\\)", "Le plus grand entier parmi \\(a\\) et \\(b\\)"],
    correctIndex: 0,
    explain: "C'est la définition même : parmi tous les diviseurs COMMUNS à \\(a\\) et \\(b\\), on prend le plus grand.",
    wrongExplain: {
      1: "Le plus PETIT diviseur commun à deux entiers est toujours 1 — ce n'est pas une notion utile, contrairement au plus GRAND.",
      2: "Cette option confond « le plus grand des deux nombres » avec « le plus grand DIVISEUR COMMUN » — ce sont deux notions totalement différentes.",
    },
  },
  {
    id: "ex37", section: "arithmetique",
    statement: "Le \\(\\text{ppcm}(a,b)\\) (plus petit commun multiple) est, par définition :",
    options: ["Le plus petit entier qui est multiple à la fois de \\(a\\) et de \\(b\\)", "Le plus grand entier qui est multiple à la fois de \\(a\\) et de \\(b\\)", "Le produit \\(a\\times b\\) toujours"],
    correctIndex: 0,
    explain: "Parmi tous les multiples COMMUNS à \\(a\\) et \\(b\\) (il y en a une infinité), on prend le plus PETIT strictement positif.",
    wrongExplain: {
      1: "Il n'existe pas de plus GRAND multiple commun : les multiples communs sont en nombre infini (on peut toujours en trouver un plus grand) — seul le plus PETIT a un sens.",
      2: "\\(a\\times b\\) n'est le ppcm que lorsque \\(a\\) et \\(b\\) sont premiers entre eux (pgcd=1) — en général \\(\\text{ppcm}(a,b)=\\dfrac{a\\times b}{\\text{pgcd}(a,b)}\\), pas simplement \\(a\\times b\\).",
    },
  },
  {
    id: "ex38", section: "arithmetique",
    statement: "Pour rendre une fraction \\(\\dfrac{a}{b}\\) irréductible, on divise le numérateur et le dénominateur par :",
    options: ["Leur pgcd", "Leur ppcm", "Un nombre premier quelconque"],
    correctIndex: 0,
    explain: "Diviser par le pgcd élimine TOUS les facteurs communs d'un coup — le résultat n'a alors plus aucun diviseur commun avec le dénominateur, c'est la définition d'une fraction irréductible.",
    wrongExplain: {
      1: "Le ppcm est généralement bien plus grand que \\(a\\) et \\(b\\) eux-mêmes — diviser par le ppcm donnerait des résultats non entiers dans la plupart des cas.",
      2: "Un nombre premier quelconque pourrait ne diviser ni \\(a\\) ni \\(b\\) — il faut spécifiquement LEUR plus grand diviseur commun, pas un nombre choisi au hasard.",
    },
  },
  {
    id: "ex39", section: "arithmetique",
    statement: "L'algorithme d'Euclide pour calculer \\(\\text{pgcd}(a,b)\\) repose sur l'identité : si \\(a=bq+r\\), alors :",
    options: ["\\(\\text{pgcd}(a,b)=\\text{pgcd}(b,r)\\)", "\\(\\text{pgcd}(a,b)=\\text{pgcd}(a,r)\\)", "\\(\\text{pgcd}(a,b)=q\\)"],
    correctIndex: 0,
    explain: "On remplace la paire \\((a,b)\\) par la paire \\((b,r)\\) (plus petite), qui a le MÊME pgcd — en répétant, le reste finit par s'annuler, et le pgcd est le dernier reste non nul.",
    wrongExplain: {
      1: "C'est \\(b\\) (pas \\(a\\)) qui doit rester dans la nouvelle paire avec \\(r\\) — garder \\(a\\) ne fait pas progresser l'algorithme vers des nombres plus petits.",
      2: "Le quotient \\(q\\) n'a aucune raison d'être le pgcd — c'est le RESTE \\(r\\) de la division, pas le quotient, qui intervient dans la relation de récurrence.",
    },
  },
  {
    id: "ex40", section: "arithmetique",
    statement: "D'après le théorème de Bézout, pour deux entiers \\(a,b\\), il existe toujours des entiers \\(u,v\\) tels que :",
    options: ["\\(au+bv=\\text{pgcd}(a,b)\\)", "\\(au+bv=0\\)", "\\(au+bv=\\text{ppcm}(a,b)\\)"],
    correctIndex: 0,
    explain: "Le théorème de Bézout garantit qu'une combinaison linéaire entière de \\(a\\) et \\(b\\) peut toujours atteindre exactement leur pgcd.",
    wrongExplain: {
      1: "\\(au+bv=0\\) a toujours une solution triviale (\\(u=v=0\\)), mais ce n'est pas ce qu'affirme Bézout — Bézout garantit d'atteindre le PGCD, pas zéro.",
      2: "Le ppcm est plus grand que le pgcd (sauf cas particulier) et n'est pas la quantité garantie par Bézout — c'est bien le pgcd qui est atteint.",
    },
  },
  {
    id: "ex41", section: "arithmetique",
    statement: "Le théorème de Gauss énonce : si \\(a\\) divise \\(b\\times c\\) et que \\(\\text{pgcd}(a,b)=1\\), alors :",
    options: ["\\(a\\) divise \\(c\\)", "\\(a\\) divise \\(b\\)", "\\(a=1\\) nécessairement"],
    correctIndex: 0,
    explain: "Puisque \\(a\\) n'a aucun facteur commun avec \\(b\\) (ils sont premiers entre eux), tout ce que \\(a\\) « apporte » dans le produit \\(b\\times c\\) doit venir de \\(c\\) — donc \\(a\\) divise \\(c\\).",
    wrongExplain: {
      1: "C'est précisément l'hypothèse \\(\\text{pgcd}(a,b)=1\\) qui EXCLUT que \\(a\\) divise \\(b\\) (sauf trivialement) — la conclusion porte sur \\(c\\), pas sur \\(b\\).",
      2: "Rien n'impose \\(a=1\\) : par exemple \\(a=5,b=3,c=10\\) vérifient les hypothèses (\\(5\\mid30\\), \\(\\text{pgcd}(5,3)=1\\)) avec \\(a=5\\neq1\\), et bien \\(5\\mid10\\).",
    },
  },
  {
    id: "ex42", section: "arithmetique",
    statement: "Deux entiers \\(a,b\\) sont dits « premiers entre eux » si et seulement si :",
    options: ["\\(\\text{pgcd}(a,b)=1\\)", "\\(a\\) et \\(b\\) sont tous deux des nombres premiers", "\\(\\text{ppcm}(a,b)=a\\times b\\) seulement"],
    correctIndex: 0,
    explain: "« Premiers entre eux » signifie qu'ils n'ont AUCUN diviseur commun autre que 1 — \\(a\\) et \\(b\\) eux-mêmes n'ont pas besoin d'être des nombres premiers (ex. 8 et 9 sont premiers entre eux, mais ni 8 ni 9 n'est premier).",
    wrongExplain: {
      1: "« Premiers ENTRE EUX » ne signifie pas que chacun est individuellement un nombre premier — ex. 8 et 9 sont premiers entre eux (pgcd=1) sans que 8 ou 9 soit un nombre premier.",
      2: "Cette égalité \\(\\text{ppcm}(a,b)=a\\times b\\) est en fait une CONSÉQUENCE de \\(\\text{pgcd}(a,b)=1\\), pas une définition indépendante — c'est circulaire de la poser comme condition seule.",
    },
  },
  {
    id: "ex9", section: "egalite-definir",
    statement: "Pour prouver que deux ensembles A et B sont égaux, quelle méthode le cours recommande-t-il en pratique ?",
    options: ["Prouver les deux inclusions A⊆B et B⊆A séparément", "Montrer qu'ils ont le même cardinal", "Vérifier qu'ils sont tous deux non vides"],
    correctIndex: 0,
    explain: "Le cours définit l'égalité de deux ensembles comme une double inclusion et recommande de prouver séparément A⊆B puis B⊆A.",
  },
  {
    id: "ex10", section: "egalite-definir",
    statement: "L'ensemble D des entiers impairs entre 0 et 9 s'écrit en compréhension dans le cours comme :",
    options: ["{d ∈ ℝ ; ∃k ∈ ℤ, d = 2k+1 et 0 ≤ d ≤ 9}", "{d ∈ ℝ ; ∀k ∈ ℤ, d = 2k+1}", "{2k+1 ; ∀k ∈ ℤ}"],
    correctIndex: 0,
    explain: "Le cours donne exactement cette écriture en compréhension, avec un quantificateur existentiel après le séparateur point-virgule (jamais avant).",
  },
  {
    id: "ex11", section: "inclusion",
    statement: "Si E = ∅, que vaut l'ensemble des parties P(E) selon le cours ?",
    options: ["{∅}, un ensemble à un élément (non vide)", "∅, l'ensemble vide lui-même", "Il n'est pas défini car E est vide"],
    correctIndex: 0,
    explain: "Le cours insiste : P(∅) = {∅}, qui contient exactement un élément (l'ensemble vide) et n'est donc pas vide.",
  },
  {
    id: "ex12", section: "operations-ensembles",
    statement: "D'après les lois de De Morgan du cours, \\(\\overline{A \\cap B}\\) est égal à :",
    options: ["\\(\\overline{A} \\cup \\overline{B}\\)", "\\(\\overline{A} \\cap \\overline{B}\\)", "\\(A \\cup B\\)"],
    correctIndex: 0,
    explain: "Le cours énonce : \\(\\overline{A\\cap B}=\\overline{A}\\cup\\overline{B}\\) — le complémentaire d'une intersection est la réunion des complémentaires.",
  },
  {
    id: "ex13", section: "operations-ensembles",
    statement: "Le cours démontre par double inclusion que :",
    options: ["A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)", "A ∩ (B ∪ C) = (A ∪ B) ∩ (A ∪ C)", "A ∩ (B ∪ C) = A ∩ B ∩ C"],
    correctIndex: 0,
    explain: "Le cours détaille cette preuve précise de distributivité de l'intersection sur la réunion, par double inclusion.",
  },
  {
    id: "ex14", section: "cardinal-produit",
    statement: "Selon le lemme des bergers, si E1,...,En sont des ensembles finis deux à deux disjoints de réunion E, alors :",
    options: ["|E| = |E1| + |E2| + ... + |En|", "|E| = |E1| × |E2| × ... × |En|", "|E| = max(|E1|,...,|En|)"],
    correctIndex: 0,
    explain: "Le lemme des bergers énonce que le cardinal d'une réunion d'ensembles finis deux à deux disjoints est la somme de leurs cardinaux.",
  },
  {
    id: "ex15", section: "cardinal-produit",
    statement: "Si E est un ensemble fini, quel est le cardinal de P(E) selon le cours ?",
    options: ["2 puissance |E|", "|E| au carré", "|E| factorielle"],
    correctIndex: 0,
    explain: "Le cours donne la formule |P(E)| = 2^|E|.",
  },
  {
    id: "ex16", section: "fonctions-def",
    statement: "Quelle est, selon le cours, la différence entre une fonction et une application de E vers F ?",
    options: ["Une application associe exactement une image à chaque élément de E, une fonction au plus une", "Une fonction est toujours injective, contrairement à une application", "Il n'y a aucune différence, ce sont des synonymes stricts"],
    correctIndex: 0,
    explain: "Le cours définit une fonction comme associant au plus une image, et une application comme en associant exactement une (une application est donc toujours une fonction, pas l'inverse).",
  },
  {
    id: "ex17", section: "fonctions-def",
    statement: "Pour la fonction f: ℝ → ℝ, x ↦ x², combien d'antécédents admet f(2)=4 ?",
    options: ["Deux : 2 et -2", "Un seul : 2", "Aucun"],
    correctIndex: 0,
    explain: "Le cours donne cet exemple précis : f(2)=4 admet deux antécédents, 2 et -2, ce qui montre qu'un élément peut avoir plusieurs antécédents même si f est une application.",
  },
  {
    id: "ex18", section: "fonctions-remarquables",
    statement: "Une fonction f: ℝ→ℝ est dite paire si :",
    options: ["∀x∈ℝ, f(-x) = f(x)", "∀x∈ℝ, f(-x) = -f(x)", "∃x∈ℝ, f(-x) = f(x)"],
    correctIndex: 0,
    explain: "Définition du cours : f est paire si f(-x)=f(x) pour tout x (son graphe est symétrique par rapport à l'axe des ordonnées).",
  },
  {
    id: "ex19", section: "composition",
    statement: "Si f(x) = x+1 et g(x) = 2x, que vaut \\((g \\circ f)(0)\\) selon le calcul du cours ?",
    options: ["2", "1", "0"],
    correctIndex: 0,
    explain: "Le cours calcule \\((g \\circ f)(x) = 2(x+1) = 2x+2\\), donc \\((g \\circ f)(0) = 2\\), différent de \\((f \\circ g)(0) = 1\\) (ce qui prouve \\(g \\circ f \\neq f \\circ g\\)).",
  },
  {
    id: "ex20", section: "restriction-prolongement",
    statement: "Si v: ℝ→ℝ, x↦|x|, quelle est sa restriction w = v restreinte à ℝ+ ?",
    options: ["w: ℝ+ → ℝ, x ↦ x", "w: ℝ+ → ℝ, x ↦ -x", "w n'est pas définie car ℝ+ n'est pas inclus dans ℝ"],
    correctIndex: 0,
    explain: "Le cours donne cet exemple exact : sur ℝ+, |x| = x, donc w: ℝ+→ℝ, x↦x.",
  },
  {
    id: "ex21", section: "injectivite",
    statement: "L'application f: [-2,+∞[ → ℝ, x↦x² est-elle injective selon le cours ?",
    options: ["Non, car f(-1) = f(1) alors que -1 ≠ 1", "Oui, car tout élément de l'arrivée admet un antécédent", "Oui, car f est strictement croissante sur tout son domaine"],
    correctIndex: 0,
    explain: "Le cours montre explicitement que f n'est pas injective : -1 et 1 sont distincts dans [-2,+∞[ et ont la même image 1.",
  },
  {
    id: "ex22", section: "injectivite",
    statement: "Pour prouver qu'une application f est injective, la bonne méthode selon le cours consiste à :",
    options: ["Se donner a,b∈E quelconques vérifiant f(a)=f(b), puis montrer a=b", "Se donner a=b et montrer que f(a)=f(b)", "Montrer que f est surjective"],
    correctIndex: 0,
    explain: "Le cours met en garde : partir de a=b pour montrer f(a)=f(b) ne prouve rien (c'est toujours vrai) ; il faut partir de f(a)=f(b) et en déduire a=b.",
  },
  {
    id: "ex23", section: "surjectivite",
    statement: "L'application g: [-2,+∞[ → [0,+∞[, x↦x² est-elle surjective selon le cours ?",
    options: ["Oui, car tout élément de [0,+∞[ admet au moins un antécédent dans [-2,+∞[", "Non, car -5 n'a pas d'antécédent", "Non, car certains éléments ont deux antécédents"],
    correctIndex: 0,
    explain: "Le cours confirme que g est surjective : contrairement à f:[-2,+∞[→ℝ (où -5 n'a pas d'antécédent), restreindre l'arrivée à [0,+∞[ rend l'application surjective.",
  },
  {
    id: "ex24", section: "bijections",
    statement: "Si f: E→F et g: F→G sont deux bijections, alors \\((g \\circ f)^{-1}\\) vaut :",
    options: ["\\(f^{-1} \\circ g^{-1}\\)", "\\(g^{-1} \\circ f^{-1}\\)", "\\((f \\circ g)^{-1}\\)"],
    correctIndex: 0,
    explain: "Le théorème du cours énonce \\((g \\circ f)^{-1} = f^{-1} \\circ g^{-1}\\) : on inverse chaque application ET on échange l'ordre de composition.",
  },
  {
    id: "ex25", section: "bijections",
    statement: "D'après le cours, une application f:E→F est bijective si et seulement si :",
    options: ["il existe g:F→E telle que \\(f \\circ g = \\mathrm{Id}_F\\) et \\(g \\circ f = \\mathrm{Id}_E\\)", "f est seulement injective", "f est seulement surjective"],
    correctIndex: 0,
    explain: "Le théorème du cours caractérise la bijectivité par l'existence d'une application g vérifiant ces deux égalités simultanément (et alors \\(g = f^{-1}\\)).",
  },
  {
    id: "ex26", section: "image-reciproque",
    statement: "Pour f: [-2,4] → ℝ+, x↦x², et B=[0,9], que vaut f⁻¹(B) selon l'exemple du cours ?",
    options: ["[-2,3]", "[0,3]", "[-3,3]"],
    correctIndex: 0,
    explain: "Le cours calcule f⁻¹([0,9]) = [-2,3] (les antécédents dans [-2,4] dont le carré est dans [0,9]).",
  },
  {
    id: "ex27", section: "image-reciproque",
    statement: "Que signifie l'écriture f⁻¹({m}) selon le cours ?",
    options: ["L'ensemble de tous les antécédents de m par f", "L'unique antécédent de m, ce qui suppose f bijective", "L'image de m par f"],
    correctIndex: 0,
    explain: "Le cours précise que f⁻¹({m}) désigne tous les antécédents de m ; il ne faut pas le confondre avec f⁻¹(m) qui suppose f bijective.",
  },
  {
    id: "ex28", section: "image-directe",
    statement: "Pour f: [-2,+∞[ → ℝ+, x↦x², et A=[-2,1], que vaut l'image directe f(A) selon le cours ?",
    options: ["[0,4]", "[-2,1]", "[0,1]"],
    correctIndex: 0,
    explain: "Le cours calcule f([-2,1]) = [0,4], l'ensemble des images des éléments de [-2,1].",
  },
  {
    id: "ex29", section: "image-directe",
    statement: "Que signifie Im f = f(E) selon le cours ?",
    options: ["L'ensemble des éléments de F qui admettent au moins un antécédent ; Im f = F ⇔ f surjective", "L'ensemble de départ E tout entier", "L'ensemble des points fixes de f"],
    correctIndex: 0,
    explain: "Le cours définit Im f comme l'image directe de E tout entier, et précise que Im f = F caractérise la surjectivité.",
  },
  {
    id: "ex30", section: "relations-equivalence",
    statement: "La relation R sur ℕ définie par xRy ⇔ y=x+1 ou y=x-1 (« être consécutifs ») est-elle une relation d'équivalence selon le cours ?",
    options: ["Non, elle n'est ni réflexive ni transitive", "Oui, elle vérifie les trois propriétés", "Oui, mais seulement parce qu'elle est symétrique"],
    correctIndex: 0,
    explain: "Le cours montre que cette relation n'est pas réflexive (42 n'est pas consécutif à lui-même) et pas transitive (2R3 et 3R4 mais pas 2R4), donc ce n'est pas une relation d'équivalence.",
  },
  {
    id: "ex31", section: "relations-equivalence",
    statement: "Une relation R définie par aRb ⇔ f(a)=f(b), pour une application f:E→F donnée, est :",
    options: ["Toujours une relation d'équivalence sur E", "Une relation d'équivalence seulement si f est bijective", "Jamais une relation d'équivalence"],
    correctIndex: 0,
    explain: "Le cours affirme que cette construction donne toujours une relation d'équivalence sur E, quelle que soit l'application f.",
  },
  {
    id: "ex32", section: "classes-equivalence",
    statement: "Pour la relation xRy ⇔ xy&gt;0 sur ℝ*, quelle est la classe d'équivalence de 2028 ?",
    options: ["ℝ*+ (tous les réels strictement positifs)", "ℝ*- (tous les réels strictement négatifs)", "{2028} seulement"],
    correctIndex: 0,
    explain: "Le cours calcule que la classe de 2028 est formée de tous les y tels que 2028y&gt;0, c'est-à-dire tous les y&gt;0, donc ℝ*+.",
  },
  {
    id: "ex33", section: "classes-equivalence",
    statement: "D'après le théorème du cours, l'ensemble des classes d'équivalence d'une relation d'équivalence sur E forme toujours :",
    options: ["Une partition de E", "Un sous-ensemble strict de E", "Une relation d'ordre sur E"],
    correctIndex: 0,
    explain: "Le théorème énoncé dans le cours établit que les classes d'équivalence forment toujours une partition de E (parties non vides, deux à deux disjointes, de réunion E).",
  },
  {
    id: "ex34", section: "classes-equivalence",
    statement: "Selon le cours, que signifie aRb en termes de classes d'équivalence ?",
    options: ["aRb ⇔ ā=b̄ (les classes de a et de b sont identiques)", "aRb ⇔ ā∩b̄=∅ (les classes de a et de b sont disjointes)", "aRb ⇔ ā⊊b̄ (la classe de a est strictement incluse dans celle de b)"],
    correctIndex: 0,
    explain: "Le cours démontre la chaîne d'équivalences aRb ⇔ a∈b̄ ⇔ b∈ā ⇔ ā=b̄ (en notant ā la classe de a).",
  },
  {
    id: 'ex43', section: 'injectivite',
    statement: "Pour prouver que f : x ↦ x/(x−1), définie sur ]0,1[ ∪ ]1,+∞[, est injective, on rédige :",
    options: [
      "« Soient x, y du domaine tels que f(x)=f(y). Montrons x=y. »",
      "« Soit y ∈ ℝ. Posons x = … Montrons f(x)=y. »",
      "« Soit x du domaine. Montrons f(x)=x. »",
    ],
    correctIndex: 0,
    explain: "Injectivité : on PREND deux éléments qui ont la même image et on montre qu'ils sont égaux (tableau de M. Meunier, Ex 29 chap. V).",
    wrongExplain: {
      1: "C'est le début d'une preuve de SURJECTIVITÉ : on part d'une valeur y de l'arrivée et on construit un antécédent.",
      2: "f(x)=x décrit les points fixes de f, ça n'a rien à voir avec l'injectivité.",
    },
  },
  {
    id: 'ex44', section: 'injectivite',
    statement: "Avec x, y ≠ 1 et x/(x−1) = y/(y−1), le produit en croix donne :",
    options: [
      "x(y−1) = y(x−1), donc xy − x = xy − y, donc x = y",
      "x(x−1) = y(y−1), donc x = y",
      "On ne peut pas conclure sans le tableau de variations de f",
    ],
    correctIndex: 0,
    explain: "Produit en croix : numérateur de gauche × dénominateur de droite = numérateur de droite × dénominateur de gauche. Les xy s'annulent et il reste −x = −y.",
    wrongExplain: {
      1: "Ce n'est pas le produit en croix (on a multiplié x par son PROPRE dénominateur). De plus x(x−1)=y(y−1) autorise aussi x+y=1 : on ne pourrait pas conclure x=y.",
      2: "Le calcul algébrique suffit ici, et c'est celui qui est attendu : au chapitre V, on ne prouve pas avec un tableau de variations (le graphe sert à conjecturer, le calcul à prouver).",
    },
  },
  {
    id: 'ex45', section: 'surjectivite',
    statement: "Pour montrer que f : x ↦ x/(x−1), de ]0,1[ ∪ ]1,+∞[ dans ℝ, n'est pas surjective, la rédaction du tableau est :",
    options: [
      "Choisir une valeur (1/2) et montrer par l'absurde qu'elle n'a pas d'antécédent : x/(x−1)=1/2 donne x=−1, qui n'est pas dans le domaine",
      "Montrer que f n'est pas injective",
      "Tracer le graphe et lire qu'il manque des valeurs",
    ],
    correctIndex: 0,
    explain: "Non-surjective : un contre-exemple chiffré. Si 1/2 avait un antécédent x, on aurait x/(x−1)=1/2 ⇔ 2x=x−1 ⇔ x=−1 ∉ domaine : contradiction.",
    wrongExplain: {
      1: "Injective et surjective sont deux propriétés indépendantes : f est ici injective ET non surjective.",
      2: "Le graphe sert à trouver la bonne valeur à tester, mais ne prouve rien : le calcul fait foi.",
    },
  },
  {
    id: 'ex46', section: 'surjectivite',
    statement: "Pour f(x) = x/(x−1), pourquoi la valeur 1 n'a-t-elle aucun antécédent ?",
    options: [
      "x/(x−1)=1 ⇔ x=x−1 ⇔ 0=−1 : impossible",
      "Son antécédent serait x=1, qui est exclu du domaine",
      "x/(x−1)=1 ⇔ x=1",
    ],
    correctIndex: 0,
    explain: "On résout f(x)=1 : en multipliant par x−1 (non nul) on obtient x=x−1, soit 0=−1. L'équation n'a aucune solution, pas même hors domaine (f(x) = 1 + 1/(x−1) ne vaut jamais 1).",
    wrongExplain: {
      1: "f(1) n'existe pas (division par 0) : x=1 n'est PAS un antécédent de 1, il n'a pas d'image du tout.",
      2: "En multipliant par x−1 on obtient x=x−1, pas x=1 : x est simplifié des deux côtés.",
    },
  },
  {
    id: 'ex47', section: 'surjectivite',
    statement: "Surjectivité sur ℝ² → ℝ : après « Soit m ∈ ℝ. », comment introduit-on les antécédents x et y ?",
    options: [
      "« Posons x = … et y = … », puis on vérifie que (x,y) est dans l'ensemble de départ ET que f(x,y)=m",
      "« Soient x, y ∈ ℝ », comme pour l'injectivité",
      "« Supposons x = … et y = … »",
    ],
    correctIndex: 0,
    explain: "Soit = on reçoit un objet quelconque ; Posons = on CHOISIT un objet. Le m est reçu, x et y sont choisis à partir de m.",
    wrongExplain: {
      1: "« Soient x, y » dit que x et y sont reçus : ce serait prouver une propriété pour tout couple, pas construire un antécédent.",
      2: "« Supposons » sert à poser une hypothèse (par l'absurde, ou dans une implication), pas à construire un objet.",
    },
  },
  {
    id: 'ex48', section: 'surjectivite',
    statement: "En cherchant (x,y) tel que f(x,y)=m, le calcul donne f(x,y)=m−1. Que faire ?",
    options: [
      "Ne pas conclure : remonter chercher l'erreur dans le choix de x et y",
      "Écrire « donc f est surjective »",
      "Écrire « donc f n'est pas surjective »",
    ],
    correctIndex: 0,
    explain: "Si le calcul ne redonne pas exactement m, la construction est fausse : on ne force JAMAIS le résultat attendu (erreur n°2 du journal : conclure alors que le calcul ne donne pas le résultat).",
    wrongExplain: {
      1: "Le calcul ne montre pas f(x,y)=m : conclure serait écrire une phrase fausse pour faire plaisir au correcteur.",
      2: "Un mauvais choix de (x,y) ne prouve pas l'absence d'antécédent : un autre choix peut marcher.",
    },
  },
  {
    id: 'ex49', section: 'composition',
    statement: "Si g∘f est injective, que peut-on affirmer ?",
    options: [
      "f est injective (c'est la PREMIÈRE fonction qui hérite)",
      "g est injective",
      "f et g sont toutes les deux injectives",
    ],
    correctIndex: 0,
    explain: "Si f(x)=f(y) alors g(f(x))=g(f(y)), donc x=y : f est injective. On entre par f.",
    wrongExplain: {
      1: "Faux : f : {0}→ℝ, 0↦1 et g : x↦x² donnent g∘f injective (un seul élément) alors que g(1)=g(−1).",
      2: "Même contre-exemple : g∘f injective n'impose rien à g sur ce qui n'est pas atteint par f.",
    },
  },
  {
    id: 'ex50', section: 'composition',
    statement: "Si g∘f est surjective, que peut-on affirmer ?",
    options: [
      "g est surjective (c'est la DERNIÈRE fonction qui hérite)",
      "f est surjective",
      "f et g sont toutes les deux surjectives",
    ],
    correctIndex: 0,
    explain: "Tout z de l'arrivée s'écrit g(f(x)) : c'est donc g(y) avec y=f(x), g atteint z. On sort par g.",
    wrongExplain: {
      1: "Faux : f(x)=eˣ et g(y)=ln|y| (g(0)=0) donnent g∘f = identité de ℝ, surjective, alors que f ne l'est pas (−1 n'est pas atteint).",
      2: "Même contre-exemple : f n'est pas surjective.",
    },
  },
  {
    id: 'ex51', section: 'image-directe',
    statement: "Quel exemple montre que f(A) ∩ f(B) ⊆ f(A ∩ B) est FAUX en général ?",
    options: [
      "f(x)=x², A={−1}, B={1} : f(A∩B)=∅ mais f(A)∩f(B)={1}",
      "f(x)=x, A=[0,1], B=[1,2]",
      "f(x)=2x+1, A=]0,2[, B=]1,3[",
    ],
    correctIndex: 0,
    explain: "L'inclusion dans l'autre sens, f(A∩B) ⊆ f(A)∩f(B), est toujours vraie. Pour la réciproque, f doit identifier deux éléments : x² envoie −1 et 1 sur 1, mais A∩B est vide.",
    wrongExplain: {
      1: "Ici f est injective : f(A∩B)={1}=f(A)∩f(B), l'inclusion réciproque est vraie. Un contre-exemple demande une f NON injective.",
      2: "f(x)=2x+1 est injective : f(A∩B)=]3,5[=f(A)∩f(B). Pas un contre-exemple.",
    },
  },
  {
    id: 'ex52', section: 'image-reciproque',
    statement: "Pour calculer f⁻¹(B) par une chaîne d'équivalences, on commence par :",
    options: [
      "« Soit x dans l'ensemble de départ. x ∈ f⁻¹(B) ⇔ f(x) ∈ B ⇔ … »",
      "« Soit y ∈ B. Posons x = … »",
      "« Soit y ∈ f(E). »",
    ],
    correctIndex: 0,
    explain: "f⁻¹(B) est un ensemble de x : on part d'un x quelconque et on traduit « x ∈ f⁻¹(B) » par « f(x) ∈ B », puis on résout.",
    wrongExplain: {
      1: "C'est la rédaction de l'image DIRECTE (⊇) : on part d'un y et on construit un antécédent.",
      2: "f(E) est l'image de f : ce n'est pas l'ensemble qu'on cherche.",
    },
  },
  {
    id: 'ex53', section: 'image-reciproque',
    statement: "Pour f(x)=x/(x−1) sur ]0,1[ ∪ ]1,+∞[ et B=[3/4, 3/2[, quel est A=f⁻¹(B) ? (on découpe x&lt;1 et x&gt;1)",
    options: [
      "]3, +∞[",
      "[3, +∞[",
      "]1, 3[",
    ],
    correctIndex: 0,
    explain: "Pour x&lt;1, f(x) ≤ 0 : aucune valeur dans B. Pour x&gt;1, f(x)=1+1/(x−1) &gt; 1, et f(x)&lt;3/2 ⇔ 1/(x−1)&lt;1/2 ⇔ x&gt;3. D'où A=]3,+∞[.",
    wrongExplain: {
      1: "x=3 donne f(3)=3/2, qui n'est PAS dans B=[3/4,3/2[ (borne ouverte) : 3 est exclu.",
      2: "Sur ]1,3[, f(x)&gt;3/2 : c'est l'ensemble des x dont l'image est AU-DESSUS de B.",
    },
  },
];

const SECTIONS = [
  {
    id: "assertions", title: "§I.1 — ASSERTIONS, ENSEMBLES",
    cours: "<span class=\"math\">Assertion</span> = proposition (logique) = énoncé qui a un sens et qui est vraie ou fausse (jamais les deux).<br>\\(b \\mid a\\) (« b divise a ») \\(\\Leftrightarrow \\exists q, a = bq\\) ; cas particulier : \\(n\\) pair \\(\\Leftrightarrow n=2q\\), \\(n\\) impair \\(\\Leftrightarrow n=2k+1\\).<br><span class=\"math\">Négation</span> d'une assertion \\(s\\) (notée \\(\\neg s\\)) inverse sa valeur de vérité et \\(\\neg\\neg s = s\\) ; cas des inégalités : \\(=\\to\\neq\\), \\(&lt;\\to\\geq\\), \\(&gt;\\to\\leq\\), \\(\\leq\\to&gt;\\), \\(\\geq\\to&lt;\\).<br><span class=\"math\">Ensemble</span> : \\(a\\in E\\) (négation \\(a\\notin E\\)) ; \\(\\emptyset\\) = unique ensemble sans élément, \\(\\forall x, x\\notin\\emptyset\\).<br>Ensembles usuels emboîtés : \\(\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}\\).",
  },
  {
    id: "connecteurs", title: "§I.2 — CONNECTEURS LOGIQUES",
    cours: "<span class=\"math\">Conjonction</span> \\(s \\text{ et } S\\) vraie ssi \\(s\\) et \\(S\\) vraies toutes les deux ; disjonction \\(s \\text{ ou } S\\) vraie ssi au moins une est vraie (ou inclusif).<br>Négation : \\(\\neg(s \\text{ ou } S) = \\neg s \\text{ et } \\neg S\\) ; \\(\\neg(s \\text{ et } S) = \\neg s \\text{ ou } \\neg S\\).<br><span class=\"math\">Implication</span> \\(s\\Rightarrow S\\) : fausse seulement si \\(s\\) vraie et \\(S\\) fausse ; si \\(S\\) est vraie, \\(s\\Rightarrow S\\) est automatiquement vraie (« du faux on déduit n'importe quoi »).<br>Négation de \\(s\\Rightarrow S\\) : \\(s \\text{ et } \\neg S\\). Réciproque de \\(s\\Rightarrow S\\) : \\(S\\Rightarrow s\\) (généralement pas équivalente à l'implication de départ).<br><span class=\"math\">Équivalence</span> \\(s\\Leftrightarrow S\\) vraie ssi \\(s\\Rightarrow S\\) et \\(S\\Rightarrow s\\) vraies toutes les deux ; se prouve aussi par une chaîne \\(s\\Leftrightarrow s_1\\Leftrightarrow\\cdots\\Leftrightarrow S\\).<br><span class=\"cours-crosslink\">↔ En code : ET/OU/NON se retrouvent tels quels en Python (<code>and</code>/<code>or</code>/<code>not</code>), voir <a href=\"python.html\">le chapitre Python, §3 — Conditions</a>.</span>",
  },
  {
    id: "quantificateurs", title: "§I.3 — QUANTIFICATEURS",
    cours: "<span class=\"math\">Quantificateur universel</span> \\(\\forall x\\in E, s(x)\\) vraie ssi \\(s(a)\\) vraie pour tout \\(a\\in E\\) (se lit « quel que soit »).<br><span class=\"math\">Quantificateur existentiel</span> \\(\\exists x\\in E, s(x)\\) vraie ssi au moins un \\(a\\in E\\) vérifie \\(s(a)\\) ; \\(\\exists! x\\) = existence et unicité.<br>Négation : \\(\\neg(\\forall x, s(x)) = \\exists x, \\neg s(x)\\) ; \\(\\neg(\\exists x, s(x)) = \\forall x, \\neg s(x)\\) (on échange les quantificateurs et on nie l'assertion finale).<br>La variable quantifiée est muette (renommable). L'ordre des quantificateurs compte : \\(\\forall m\\,\\exists x\\) n'est pas équivalent à \\(\\exists x\\,\\forall m\\) en général (le \\(x\\) peut dépendre de \\(m\\) dans le premier cas seulement).",
  },
  {
    id: "types-raisonnement", title: "§I.4 — TYPES DE RAISONNEMENT",
    cours: "<span class=\"math\">Raisonnement par l'absurde</span> : pour montrer \\(s\\), on suppose \\(\\neg s\\) vraie et on aboutit à une contradiction (une assertion \\(C\\) et \\(\\neg C\\) vraies simultanément) ; exemple classique : irrationalité de \\(\\sqrt{2}\\).<br><span class=\"math\">Raisonnement par contraposée</span> : pour montrer \\(s\\Rightarrow S\\), on montre l'assertion équivalente \\(\\neg S\\Rightarrow \\neg s\\) (utile quand la négation de la conclusion est plus maniable).<br>Disjonction de cas : on découpe l'hypothèse en plusieurs cas exhaustifs et on prouve la conclusion dans chacun. Contre-exemple : pour réfuter \\(\\forall x, s(x)\\), il suffit d'exhiber un \\(a\\) tel que \\(\\neg s(a)\\).<br>\\(S\\) est condition nécessaire pour \\(s\\) si \\(s\\Rightarrow S\\) ; condition suffisante si \\(S\\Rightarrow s\\) ; condition nécessaire et suffisante (CNS, « il faut et il suffit ») si \\(s\\Leftrightarrow S\\).<br><span class=\"math\">Analyse-synthèse</span> : pour montrer l'existence (et l'unicité) d'un objet, on suppose d'abord qu'il existe et on en déduit des contraintes (analyse), puis on vérifie que l'objet trouvé convient bien (synthèse).",
  },
  {
    id: "recurrence", title: "§I.5 — LA RÉCURRENCE",
    cours: "<span class=\"math\">Récurrence simple</span> pour montrer \\(\\forall n\\geq n_0, \\mathcal{P}(n)\\) : initialisation \\(\\mathcal{P}(n_0)\\) vraie ; hérédité \\(\\mathcal{P}(n)\\Rightarrow\\mathcal{P}(n+1)\\) pour \\(n\\geq n_0\\) quelconque.<br><span class=\"math\">Récurrence à deux pas</span> : initialisation sur \\(\\mathcal{P}(n_0)\\) ET \\(\\mathcal{P}(n_0+1)\\) ; hérédité \\(\\mathcal{P}(n)\\text{ et }\\mathcal{P}(n+1)\\Rightarrow\\mathcal{P}(n+2)\\) (utile pour les suites du type \\(u_{n+2}=u_{n+1}+u_n\\)).<br><span class=\"math\">Récurrence forte</span> : l'hérédité utilise TOUTES les valeurs \\(\\mathcal{P}(0),\\ldots,\\mathcal{P}(n)\\) pour prouver \\(\\mathcal{P}(n+1)\\), pas seulement le rang précédent.<br>Récurrence limitée : même principe restreint à une plage finie \\(n_0,\\ldots,N\\).<br>Erreur classique (paradoxe des crayons de couleur) : oublier de vérifier que l'hérédité est valable aussi pour les tout premiers rangs, pas seulement à partir d'un certain rang.<br><span class=\"cours-crosslink\">↔ En code : une récurrence qui construit \\(\\mathcal{P}(n+1)\\) à partir de \\(\\mathcal{P}(n)\\), c'est une boucle qui met à jour un accumulateur à chaque tour, voir <a href=\"python.html\">le chapitre Python, §4 — Boucle for</a>.</span>",
  },
  {
    id: "arithmetique", title: "§I.6 — ARITHMÉTIQUE : PGCD, PPCM",
    cours: "\\(\\text{pgcd}(a,b)\\) : le plus grand diviseur commun à \\(a\\) et \\(b\\) ; \\(\\text{ppcm}(a,b)\\) : le plus petit multiple commun<br>\\(\\text{pgcd}(a,b)\\times\\text{ppcm}(a,b)=a\\times b\\)<br>Fraction irréductible : diviser numérateur et dénominateur par leur pgcd<br><span class=\"math\">Algorithme d'Euclide</span> : \\(a=bq+r \\Rightarrow \\text{pgcd}(a,b)=\\text{pgcd}(b,r)\\), jusqu'à un reste nul (le pgcd est le dernier reste non nul)<br><span class=\"math\">Bézout</span> : \\(\\exists u,v\\in\\mathbb{Z}, au+bv=\\text{pgcd}(a,b)\\)<br><span class=\"math\">Gauss</span> : \\(a\\mid bc\\) et \\(\\text{pgcd}(a,b)=1 \\Rightarrow a\\mid c\\)<br>\\(a,b\\) <span class=\"math\">premiers entre eux</span> \\(\\Leftrightarrow \\text{pgcd}(a,b)=1\\) (ne veut pas dire que \\(a\\) ou \\(b\\) sont premiers)",
  },
  {
    id: "egalite-definir", title: "§II.1 — ÉGALITÉ ET DÉFINITION D'UN ENSEMBLE",
    cours: "<span class=\"math\">Égalité de deux ensembles</span> \\(A=B\\) \\(\\Leftrightarrow\\) double inclusion : tout élément de \\(A\\) est dans \\(B\\) ET tout élément de \\(B\\) est dans \\(A\\).<br>Pour prouver \\(A=B\\) : soit on montre les deux inclusions séparément (élément quelconque de \\(A\\) puis de \\(B\\)), soit on enchaîne une chaîne d'égalités \\(A=E_1=\\cdots=E_n=B\\).<br>Trois écritures d'un ensemble : en extension (liste, ex. \\(\\{1,3,5,7,9\\}\\)), en <span class=\"math\">compréhension</span> (\\(\\{x\\in E \\, ; \\, \\mathcal{P}(x)\\}\\), jamais de quantificateur avant le séparateur), par <span class=\"math\">paramètre</span> (\\(\\{\\varphi(t) \\, ; \\, t\\in E\\}\\)).<br>Équivalence fondamentale de la compréhension : \\(\\forall x\\in E, (x\\in F \\Leftrightarrow \\mathcal{P}(x))\\).",
  },
  {
    id: "inclusion", title: "§II.2 — INCLUSION ET ENSEMBLE DES PARTIES",
    cours: "<span class=\"math\">Inclusion</span> \\(A\\subseteq B\\) \\(\\Leftrightarrow\\) \\(\\forall x\\in A, x\\in B\\) ; négation \\(A\\not\\subseteq B \\Leftrightarrow \\exists x\\in A, x\\notin B\\). Inclusion stricte notée \\(A\\subsetneq B\\).<br>Propriétés : \\(\\emptyset\\subseteq E\\), \\(E\\subseteq E\\), transitivité (\\(E\\subseteq F\\) et \\(F\\subseteq G \\Rightarrow E\\subseteq G\\)) ; double inclusion \\(E\\subseteq F\\subseteq E \\Leftrightarrow E=F\\).<br>Si \\(A=\\{x\\in E;s(x)\\}\\) et \\(B=\\{x\\in E;S(x)\\}\\) alors \\(A\\subseteq B \\Leftrightarrow \\forall x\\in E, s(x)\\Rightarrow S(x)\\) (une inclusion se ramène à une implication).<br><span class=\"math\">Ensemble des parties</span> \\(\\mathcal{P}(E)\\) : \\(F\\subseteq E \\Leftrightarrow F\\in\\mathcal{P}(E)\\) ; toujours \\(\\emptyset, E\\in\\mathcal{P}(E)\\) ; si \\(E=\\emptyset\\) alors \\(\\mathcal{P}(E)=\\{\\emptyset\\}\\) (non vide !).",
  },
  {
    id: "operations-ensembles", title: "§II.3 — INTERSECTION, RÉUNION, DIFFÉRENCE",
    cours: "<span class=\"math\">Intersection</span> \\(A\\cap B=\\{x \\, ; \\, x\\in A \\text{ et } x\\in B\\}\\) (disjoints si \\(A\\cap B=\\emptyset\\)) ; réunion \\(A\\cup B=\\{x \\, ; \\, x\\in A \\text{ ou } x\\in B\\}\\).<br>Distributivités : \\(A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C)\\) et \\(A\\cup(B\\cap C)=(A\\cup B)\\cap(A\\cup C)\\), démontrées par double inclusion.<br><span class=\"math\">Différence</span> \\(A\\setminus B=\\{x \\, ; \\, x\\in A \\text{ et } x\\notin B\\}\\) ; complémentaire de \\(A\\) dans \\(E\\) : \\(\\overline{A}=E\\setminus A\\), avec \\(A\\cap\\overline{A}=\\emptyset\\), \\(A\\cup\\overline{A}=E\\), \\(\\overline{\\overline{A}}=A\\).<br><span class=\"math\">Lois de De Morgan</span> : \\(\\overline{A\\cap B}=\\overline{A}\\cup\\overline{B}\\) ; \\(\\overline{A\\cup B}=\\overline{A}\\cap\\overline{B}\\).",
  },
  {
    id: "cardinal-produit", title: "§II.4 — PRODUIT CARTÉSIEN, CARDINAL",
    cours: "<span class=\"math\">Produit cartésien</span> \\(A\\times B=\\{(a,b) \\, ; \\, a\\in A, b\\in B\\}\\) ; couples égaux ssi coordonnées égales une à une ; en général \\(A\\times B\\neq B\\times A\\).<br><span class=\"math\">Cardinal</span> \\(|E|\\) = nombre d'éléments (\\(|\\emptyset|=0\\)) ; si \\(A\\subseteq E\\) fini et \\(|A|=|E|\\) alors \\(A=E\\).<br><span class=\"math\">Lemme des bergers</span> : si \\(E_1,\\ldots,E_n\\) sont finis deux à deux disjoints de réunion \\(E\\), alors \\(|E|=\\sum |E_i|\\).<br>Formules : \\(|A\\cup B|=|A|+|B|-|A\\cap B|\\) ; \\(|\\overline{A}|=|E|-|A|\\) ; \\(|E\\times F|=|E|\\times|F|\\) ; \\(|\\mathcal{P}(E)|=2^{|E|}\\).",
  },
  {
    id: "fonctions-def", title: "§III.1 — DÉFINITIONS, VOCABULAIRE",
    cours: "<span class=\"math\">Fonction</span> \\(f:E\\to F\\) : à chaque \\(a\\in E\\) on associe au plus un \\(b\\in F\\), noté \\(b=f(a)\\), l'image de \\(a\\) ; \\(a\\) est un antécédent de \\(b\\).<br><span class=\"math\">Application</span> = fonction où chaque \\(a\\in E\\) admet exactement une image (toute application est une fonction, pas l'inverse).<br><span class=\"math\">Ensemble de définition</span> \\(D_f=\\{x\\in E \\, ; \\, f(x) \\text{ existe}\\}\\) ; \\(f\\) est une application ssi \\(D_f=E\\).<br>Deux applications \\(f,g:E\\to F\\) sont égales ssi \\(\\forall a\\in E, f(a)=g(a)\\) ; ne pas confondre \\(f\\) (la fonction) et \\(f(x)\\) (un élément de \\(F\\)).",
  },
  {
    id: "fonctions-remarquables", title: "§III.2 — FONCTIONS REMARQUABLES",
    cours: "<span class=\"math\">Identité</span> \\(\\mathrm{Id}_E:E\\to E, x\\mapsto x\\)<br><span class=\"math\">Application constante</span> \\(\\exists C, \\forall x, f(x)=C\\) ; nulle si \\(\\forall x, f(x)=0\\)<br><span class=\"math\">Affine</span> \\(f(x)=ax+b\\)<br><span class=\"math\">Polynomiale</span> \\(f(x)=a_0+a_1x+\\cdots+a_nx^n\\)<br><span class=\"math\">Homographique</span> \\(f(x)=\\frac{ax+b}{cx+d}\\)<br><span class=\"math\">Second degré</span> \\(ax^2+bx+c\\) (\\(a\\neq0\\))<br><span class=\"math\">Paire</span> \\(\\forall x, f(-x)=f(x)\\) (graphe symétrique par rapport à l'axe des ordonnées)<br><span class=\"math\">Impaire</span> \\(f(-x)=-f(x)\\) (graphe symétrique par rapport à l'origine)<br><span class=\"math\">Croissante</span> \\(a&lt;b\\Rightarrow f(a)\\leq f(b)\\)<br><span class=\"math\">Strictement croissante</span> \\(a&lt;b\\Rightarrow f(a)&lt;f(b)\\)<br>Monotone = croissante ou décroissante.",
  },
  {
    id: "composition", title: "§III.3 — COMPOSITION DES FONCTIONS",
    cours: "<span class=\"math\">Composée</span> \\(g\\circ f\\) : si \\(f:E\\to F\\), \\(g:G\\to H\\) avec \\(F\\subseteq G\\), alors \\((g\\circ f)(x)=g[f(x)]\\) ; \\(f\\) agit d'abord, puis \\(g\\) (ordre inverse de l'écriture).<br>En général \\(g\\circ f\\neq f\\circ g\\) (pas commutative) ; mais elle est <span class=\"math\">associative</span> : \\((h\\circ g)\\circ f = h\\circ(g\\circ f)\\), noté \\(h\\circ g\\circ f\\).<br>\\(f\\circ \\mathrm{Id}_E = \\mathrm{Id}_F\\circ f = f\\).<br><span class=\"math\">Composition itérée</span> \\(f^n = f\\circ\\cdots\\circ f\\) (n fois), \\(f^0=\\mathrm{Id}_E\\) ; \\(f^{n+p}=f^n\\circ f^p\\).",
  },
  {
    id: "restriction-prolongement", title: "§III.4 — RESTRICTION ET PROLONGEMENT",
    cours: "<span class=\"math\">Restriction au départ</span> \\(f|_A\\) : pour \\(A\\subseteq E\\), \\(g:A\\to F\\) définie par \\(g(x)=f(x)\\) sur \\(A\\) seulement ; \\(f\\) et \\(g\\) sont des applications distinctes (sauf \\(A=E\\)) et n'ont pas forcément les mêmes propriétés.<br><span class=\"math\">Restriction à l'arrivée</span> : si \\(\\forall x\\in E, f(x)\\in B\\), on peut restreindre l'arrivée à \\(B\\subseteq F\\).<br><span class=\"math\">Prolongement</span> \\(g\\) de \\(f:A\\to F\\) à \\(B\\supseteq A\\) : \\(g:B\\to G\\) telle que \\(\\forall a\\in A, g(a)=f(a)\\) (ex. le module ℂ→ℝ prolonge la valeur absolue ℝ→ℝ).",
  },
  {
    id: "injectivite", title: "§IV.1 — INJECTIVITÉ",
    cours: "<span class=\"math\">Injective</span> : \\(f:E\\to F\\) telle que \\(\\forall s,t\\in E, s\\neq t \\Rightarrow f(s)\\neq f(t)\\), soit, forme plus utile, \\(f(s)=f(t)\\Rightarrow s=t\\) : chaque élément de \\(F\\) admet au plus un antécédent.<br>Pour prouver l'injectivité : se donner \\(a,b\\in E\\) quelconques vérifiant \\(f(a)=f(b)\\), puis en déduire \\(a=b\\) (ne jamais partir de \\(a=b\\) pour montrer \\(f(a)=f(b)\\), c'est toujours vrai).<br>Pour réfuter l'injectivité : exhiber \\(a\\neq b\\) avec \\(f(a)=f(b)\\).<br>Interprétation graphique (fonctions réelles) : \\(f\\) injective ssi toute droite horizontale \\(y=m\\) coupe le graphe en au plus un point. Une fonction strictement monotone est toujours injective.",
  },
  {
    id: "surjectivite", title: "§IV.2 — SURJECTIVITÉ",
    cours: "<span class=\"math\">Surjective</span> : \\(f:E\\to F\\) telle que \\(\\forall m\\in F, \\exists s\\in E, f(s)=m\\) : chaque élément de l'arrivée admet au moins un antécédent.<br>Équivaut à : pour tout \\(m\\in F\\), l'équation \\(f(x)=m\\) admet au moins une solution \\(x\\in E\\).<br>Interprétation graphique : \\(f\\) surjective ssi toute droite horizontale \\(y=m\\) (\\(m\\in F\\)) coupe le graphe en au moins un point.<br>On parle d'une surjection DE E SUR F (pas « vers »).",
  },
  {
    id: "bijections", title: "§IV.3 — APPLICATIONS BIJECTIVES",
    cours: "<span class=\"math\">Bijective</span> : \\(f:E\\to F\\) injective ET surjective \\(\\Leftrightarrow\\) tout élément de \\(F\\) admet exactement un antécédent \\(\\Leftrightarrow\\) \\(\\forall m\\in F\\), \\(f(x)=m\\) a une unique solution.<br><span class=\"math\">Application réciproque</span> \\(f^{-1}:F\\to E\\) (si \\(f\\) bijective) : \\(f(x)=m \\Leftrightarrow f^{-1}(m)=x\\) ; le graphe de \\(f^{-1}\\) est le symétrique du graphe de \\(f\\) par rapport à la droite \\(y=x\\).<br>Propriétés : \\(f\\circ f^{-1}=\\mathrm{Id}_F\\), \\(f^{-1}\\circ f=\\mathrm{Id}_E\\), \\((f^{-1})^{-1}=f\\) ; \\(f\\) bijective \\(\\Leftrightarrow \\exists g, f\\circ g=\\mathrm{Id}_F \\text{ et } g\\circ f=\\mathrm{Id}_E\\) (alors \\(g=f^{-1}\\)).<br>Si \\(f:E\\to F\\) et \\(g:F\\to G\\) sont bijectives alors \\(g\\circ f\\) est bijective et \\((g\\circ f)^{-1}=f^{-1}\\circ g^{-1}\\) (on inverse ET on échange l'ordre).",
  },
  {
    id: "image-reciproque", title: "§V.1 — IMAGE RÉCIPROQUE",
    cours: "<span class=\"math\">Image réciproque</span> de \\(B\\subseteq F\\) par \\(f:E\\to F\\) (pas forcément bijective) : \\(f^{-1}(B)=\\{x\\in E \\, ; \\, f(x)\\in B\\}\\), l'ensemble de tous les antécédents des éléments de \\(B\\).<br>Équivalence clé : \\(a\\in f^{-1}(B) \\Leftrightarrow f(a)\\in B\\). On a toujours \\(f^{-1}(F)=E\\).<br>Attention : \\(f^{-1}(\\{m\\})\\) = tous les antécédents de \\(m\\) ; ne pas écrire \\(f^{-1}(m)\\) sauf si \\(f\\) est bijective.<br>Visualisation (fonction réelle) : \\(f^{-1}(B)\\) = abscisses des points du graphe dont l'ordonnée est dans \\(B\\).",
  },
  {
    id: "image-directe", title: "§V.2 — IMAGE DIRECTE",
    cours: "<span class=\"math\">Image directe</span> de \\(A\\subseteq E\\) par \\(f:E\\to F\\) : \\(f(A)=\\{f(a)\\in F \\, ; \\, a\\in A\\}\\), l'ensemble des images des éléments de \\(A\\).<br>Équivalence clé : \\(b\\in f(A) \\Leftrightarrow \\exists a\\in A, f(a)=b\\).<br>Cas particulier \\(A=E\\) : \\(f(E)=\\mathrm{Im}\\,f\\) ; \\(\\mathrm{Im}\\,f=F \\Leftrightarrow f\\) surjective.<br>Si \\(f\\) bijective, l'image directe de \\(B\\) par \\(f^{-1}\\) coïncide avec l'image réciproque de \\(B\\) par \\(f\\) (même notation \\(f^{-1}(B)\\), non ambiguë).",
  },
  {
    id: "relations-equivalence", title: "§VI.1 — RELATIONS D'ÉQUIVALENCE",
    cours: "<span class=\"math\">Relation binaire</span> R sur E : partie de E×E, notée xRy. Réflexive : ∀x, xRx ; symétrique : xRy⇒yRx ; transitive : xRy et yRz ⇒ xRz.<br><span class=\"math\">Relation d'équivalence</span> = réflexive + symétrique + transitive.<br>Exemples : l'égalité, xy&gt;0 sur ℝ* (même signe), la congruence modulo n ; la relation « définie par une application » aRb ⇔ f(a)=f(b) est toujours une relation d'équivalence sur E, quelle que soit f.<br>Contre-exemple classique : « être consécutifs » sur ℕ n'est ni réflexive ni transitive, donc pas une relation d'équivalence.",
  },
  {
    id: "classes-equivalence", title: "§VI.2 — CLASSES D'ÉQUIVALENCE, PARTITION",
    cours: "<span class=\"math\">Classe d'équivalence</span> de a modulo R : ā = {x∈E ; xRa}, jamais vide (a∈ā).<br>Équivalences fondamentales : aRb ⇔ a∈b̄ ⇔ b∈ā ⇔ ā=b̄ ; tout élément appartient à une unique classe.<br><span class=\"math\">Ensemble-quotient</span> E/R = ensemble de toutes les classes d'équivalence (un ensemble d'ensembles).<br><span class=\"math\">Partition</span> : parties non vides, deux à deux disjointes, de réunion E. Théorème : les classes d'équivalence d'une relation d'équivalence sur E forment toujours une partition de E.",
  },
];

initFiche({ STATE_KEY: CHAPTER_STATE_KEYS.logique, CHAPTER_ID: 'logique', EXERCISES, SECTIONS });
