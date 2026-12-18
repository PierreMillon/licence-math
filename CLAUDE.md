# Mémo projet — L1 Maths Synthèse (licence-math)

Notes destinées à Claude Code, relues automatiquement en début de
session sur ce repo. Vient compléter les commentaires déjà très
détaillés en tête de chaque fichier JS — sert surtout à garder les
préférences de Pierre qui ne se déduisent pas juste en lisant le code,
et qui se perdent sinon dans les résumés de contexte des sessions trop
longues (ça a déjà été perdu une fois, cf. ci-dessous).

## Préférences durables de Pierre (ne jamais redemander)

- **Auteurs/références pour les phrases de la mascotte (bulle de
  l'oiseau, taquinerie sur l'absence)** : toujours piocher dans CETTE
  liste précise, ne pas en inventer une autre ni la compléter sans
  demander — Isaac Asimov, Shakespeare, Edgar Allan Poe, Woody Allen,
  Lovecraft, Monty Python. (Donnée le 11/08/2026 — perdue une première
  fois dans un résumé de contexte, redonnée une deuxième fois avec la
  demande explicite de ne plus l'oublier.)

## À traiter plus tard, sur demande explicite : "échec du shell en arrière-plan"

- Pierre a signalé (capture à l'appui, 18/08/2026) une erreur "Échec du
  shell en arrière-plan" visible dans l'historique d'exécution de
  cette session Claude Code — ce n'est PAS la première fois qu'il en
  parle, une mention précédente a été perdue (probablement dans un
  résumé de contexte, même mécanisme que la note sur les auteurs de la
  mascotte ci-dessous). Pas encore de détail exploitable sur la cause
  exacte (le message était tronqué dans la capture) — à creuser
  vraiment la prochaine fois que Pierre le redemande explicitement,
  pas maintenant (demande explicite de reporter). Ne pas re-perdre
  cette note une deuxième fois.

## Format des notes de version (ne jamais redemander)

- Très court, juste le "quoi", jamais le "comment"/"pourquoi" (donné le
  11/08/2026, appliqué rétroactivement aux entrées v117-121 en plus
  des suivantes). Exemple donné par Pierre : « Bulle de l'oiseau
  redessinée façon bande dessinée : fond noir, bord et texte blancs —
  fusionne le marqueur d'absence et la phrase taquine, qui alternent
  au hasard » devient « Bulle de l'oiseau redessinée avec phrase
  taquine ». Une poignée de mots par ligne, pas une phrase complète.
  Les versions plus anciennes que 117 n'ont pas été reprises (pas
  demandé explicitement, risque de perte d'info sans gain réel vu
  qu'elles sont peu consultées) — à refaire sur demande explicite si
  besoin un jour.

## Système chevalier / dragon — contexte narratif (voir aussi scene.js, weekly.js, creature.js)

- Lore : le chevalier descend du château pour affronter le dragon qui
  vit dans la grotte sous ses fondations — métaphore assumée (on ne se
  bat pas contre quelqu'un d'autre, on va chercher en soi-même quelque
  chose qu'il faut mériter).
- Refonte du 11/08/2026 (livrée) : l'oiseau (`creature.js`) est
  maintenant la mascotte PERMANENTE, ne se transforme plus jamais en
  dragon — il porte la bulle d'alerte d'absence (`bubbleText`,
  inchangée) et une phrase taquine (`BIRD_TEASE_PHRASES`, voix fictive
  unique "Le Scribe aux Six Voix" fondant Asimov/Shakespeare/Poe/
  Lovecraft/Woody Allen/Monty Python — PUNCHLINES COURTES qui
  capturent juste l'ambiance de chacun, jamais une citation/tournure
  reconnaissable d'un auteur précis, retour explicite du 11/08/2026
  après une 1re version jugée trop littérale).
- Le dragon de la semaine (`scene.js`/`renderWeekDragon`) sort de la
  grotte et s'approche un palier par jour, lundi → samedi (voir
  `WEEK_DRAGON_TIERS`) : lundi il est ENDORMI (`DRAGON_SVG`, roulé en
  boule, à peine visible dans le noir de la porte de la grotte) ; à
  partir de mardi il est RÉVEILLÉ ET DEBOUT (`DRAGON_VICTORIOUS_SVG`,
  silhouette dressée, tournée vers la droite — vers le chevalier).
  Combat déclenché samedi minuit (`weekly.js`/`isWeeklyRestDay`,
  dimanche = repos, le score ne bouge plus) ; résultat affiché en
  statique toute la journée de dimanche (`ensureSundayOutcomeShown`,
  réutilise le même drapeau/affichage que le reset du lundi,
  `victory.js` inchangé).
- Semaine calendaire (affichage, countdown "il reste Xj Yh") : lundi →
  dimanche minuit, INCHANGÉE. Seule l'évaluation du combat (score,
  victoire/défaite) s'arrête de facto le samedi minuit — la remise à
  zéro réelle des données reste le lundi comme avant.
- Difficulté adaptative (11/08/2026, livrée) : WEEKLY_THRESHOLD
  (weekly.js) n'est plus une constante à 60% mais varie de ±10 points
  selon les résultats — défaite hebdo OU réinitialisation complète du
  site (les deux comptent pareil, choix explicite) baissent l'objectif
  de la semaine suivante ; une victoire le fait monter. Bornée 30%-90%
  (WEEKLY_THRESHOLD_MIN/MAX).
- Lune en "éclipse à deux cercles" (11/08/2026, demande explicite,
  livrée) : remplace le clip-path (inset) par deux disques identiques
  superposés — `.moon-disc` (blanc, fixe) et `.moon-occluder` (couleur
  du fond, glisse via `translateX`). Décalé à 100% de sa largeur =
  disque entièrement visible (pleine lune) ; décalé à 0% = parfaitement
  superposé = disque entièrement recouvert (nouvelle lune). Donne un
  vrai croissant (intersection de deux cercles), pas un rectangle
  coupé droit. `applyMoonPhase()` (scene.js) pose juste le %.
- Bulle de l'oiseau redessinée façon BD (11/08/2026, demande
  explicite, livrée) : fond noir opaque + bord blanc + texte blanc
  (avant : texte rouge sur fond transparent). Fusionne ce qui étaient
  DEUX blocs séparés (le marqueur d'absence `bubbleText` — "?"/"!"/
  "×N" — et la phrase taquine `BIRD_TEASE_PHRASES`) en une seule bulle
  `#creatureBubble`, qui alterne au hasard (50/50, une fois par
  rendu) entre les deux. `#creatureTease` retiré (n'existe plus).
  Piège CSS rencontré : `width:max-content` + `max-width` sur la bulle
  ne suffit pas à faire wrapper le contenu correctement (le texte
  débordait de son propre cadre) — retiré `width:max-content`, gardé
  seulement `max-width` (avec un plafond `calc(100vw - 24px)` en plus,
  leçon de la fragilité des positions absolues ci-dessus).
- Pièces d'armure "forgées" (11/08/2026, livrée) : une pièce n'apparaît
  plus jamais partiellement sur le grand chevalier — rien avant 100%
  de progression hebdo dans le chapitre, entière d'un coup une fois
  atteint (knight.js/renderKnight, `if(fraction<1) return ''`). La
  révélation progressive bas→haut reste sur la petite icône de la
  carte de chapitre (app.js) — mécanisme déjà existant, inchangé, pas
  de nouveau système à construire pour ça.

## Fragilité des positions absolues (retenir pour la suite)

- Principe : ne jamais positionner "en dur" (position absolute + un
  nombre de pixels choisi à l'œil) un élément qui partage son espace
  avec du contenu dont la longueur peut varier (texte, phrases). Ça a
  cassé une fois avec la bulle de l'oiseau (chevauchait le décor du
  dessus) — corrigé en sortant l'élément variable du flux figé plutôt
  qu'en ajustant les coordonnées.
- Vraie cause trouvée pour un bug "lune hors champ" signalé plusieurs
  fois sur mobile (jamais reproduit avec les largeurs testées jusque
  là, ≥320px) : `.scene-plan2 svg` avait une largeur FIXE (280px) qui
  déborde horizontalement sous ~312px de large — un écran plus étroit
  que prévu suffit à décaler tout élément calé sur `right:0` ailleurs
  sur la page. Corrigé (`width:min(280px, calc(100vw - 32px))`).
  Leçon : toujours tester des largeurs sous 320px, pas seulement
  320-430px comme fait jusqu'ici.
- `#sceneMoon` a son `top` calculé depuis la position réelle mesurée
  de `#sceneCastle` (scene.js/`alignSceneMoon`) plutôt que deux
  nombres indépendants en CSS, pour ne plus pouvoir dériver l'un sans
  l'autre silencieusement — position horizontale (`right:0`) laissée
  telle quelle, la vraie cause étant le débordement de plan2 ci-dessus.
- Même technique appliquée à `#scenePlan2` (11/08/2026) :
  `alignScenePlan2()` centre la bande verticalement entre le bas
  mesuré du château et le bas mesuré des pieds du chevalier, plutôt
  qu'un `top` fixe. Largeur aussi passée de fixe (280px) à 100% du
  conteneur (`.battle-scene`, déjà dans la marge standard du site via
  le padding de `.crt` — pas besoin d'un décalage propre à plan2).
  Signalé une nouvelle fois "trop bas" par Pierre après coup (pas
  reproduit malgré vérification mathématique exacte via
  getBoundingClientRect) — implémentation laissée telle quelle
  (vérifiée correcte), à reconfirmer sur son appareil réel.
- **Nouvelle classe de bug trouvée le 11/08/2026 : `min-width:auto`
  par défaut sur les enfants directs d'un flex container.** `.crt`
  est `display:flex; flex-direction:column` — n'importe quel
  descendant contenant un texte non cassable (ex. une longue chaîne
  jointe par des `/` sans espaces, comme "Asimov/Shakespeare/...")
  peut floorer la largeur de TOUTE la page, même à travers plusieurs
  niveaux d'ancêtres, même avec `overflow:hidden` posé sur l'élément
  fautif lui-même (ça ne suffit pas : il faut `min-width:0` sur
  l'ITEM FLEX réel, qui peut être plusieurs niveaux au-dessus).
  Corrigé par une règle générale `.crt > *{ min-width:0; }` plutôt
  que du cas par cas. Un `max-width + margin:auto` sans `width:100%`
  explicite a le même symptôme (shrink-to-fit au lieu de stretch) —
  corrigé sur `.changelog`, `.demo-wrap`, `.mistakes-page`,
  `.notation-page`, `.progression-page`, `.revision-page`. Et pour le
  contenu : toujours mettre un espace autour des `/` dans une liste
  jointe (ex. "Asimov / Shakespeare"), sinon c'est un seul "mot"
  incassable pour le navigateur — `overflow-wrap:anywhere` posé sur
  `.changelog__desc` en filet de sécurité pour la suite.

## PWA (icône écran d'accueil + pull-to-refresh)

- Icône d'écran d'accueil (11/08/2026) : générée à partir de
  `BIRD_SVG` (creature-svgs.js), pas dessinée à part — carré noir +
  silhouette de l'oiseau (contour blanc aux grandes tailles 180/192/
  512px, silhouette pleine blanche aux petites tailles 16/32px où le
  contour fin devient illisible). Fichiers dans `icons/`, référencés
  par `manifest.json` (racine) et par un bloc de balises `<head>`
  identique sur toutes les pages (`apple-touch-icon`, favicons,
  `apple-mobile-web-app-capable`, `theme-color`). Si l'oiseau change
  de dessin un jour, les icônes ne se régénèrent pas toutes seules —
  il faudra relancer le script de rendu (voir session du 11/08/2026).
- Pull-to-refresh (11/08/2026) : `pwa.js`, nouveau fichier, chargé sur
  toutes les pages juste après menu.js. Ne s'active QUE si le site
  tourne en mode « ajouté à l'écran d'accueil » (`navigator.standalone`
  ou `display-mode:standalone`) — sur un onglet de navigateur classique
  le spinner natif suffit déjà, pas de doublon. Geste suivi au doigt
  (touchstart/touchmove/touchend), seuil 70px avant que le relâchement
  déclenche `location.reload()`. La pièce n'anime (spin CSS accéléré)
  qu'à partir de 35% du seuil de tir (`SPIN_START_FRACTION`), pas dès
  le premier pixel de glissement — sinon ça tournait au rythme du
  doigt au lieu de tourner "toute seule" comme une toupie. Ignore le
  geste si une sélection de texte est en cours (`hasActiveSelection`)
  ou si le toucher démarre sur une zone qui a déjà son propre geste
  tactile (`PULL_REFRESH_IGNORE_SELECTOR` : barre de progression,
  zones `data-tooltip`) — sinon les deux gestes se déclenchent en même
  temps.

## Boutons fixes tout en bas d'écran inertes au tactile réel (11/08/2026)

- Signalé : appui sur l'épée (`.scroll-top-btn`, bas-droite) sans aucune
  réaction visuelle, uniquement sur iPhone réel, jamais reproduit en
  simulation (clic programmatique Playwright fonctionnait très bien,
  y compris coordonnée brute + `elementsFromPoint`). "Aucune réaction
  du tout" (pas même le flash au toucher) pointe vers un toucher qui
  n'atteint jamais la page plutôt qu'un bug de handler JS.
- Hypothèse retenue (pas confirmée à 100%, mais corrigée par prudence
  car sans coût) : `.scroll-top-btn` et `.version-badge` étaient à
  `bottom:14px`, hauteur 42px — leur bord bas ne finit qu'à ~56px du
  bord réel de l'écran. Sur un iPhone à indicateur d'accueil (sans
  bouton physique), iOS réserve ~34px tout en bas pour le geste
  "glisser pour revenir à l'accueil" — un appui qui atterrit dedans
  peut être intercepté par le système avant même d'arriver à la page.
- Corrigé avec `bottom:calc(14px + env(safe-area-inset-bottom))` sur
  ces deux boutons (0 sur navigateur classique, la vraie hauteur de la
  zone réservée en PWA plein écran sur iPhone à encoche/indicateur).
  Nécessite `viewport-fit=cover` dans le `<meta viewport>` de TOUTES
  les pages, sinon `env(safe-area-inset-bottom)` vaut toujours 0 et le
  correctif ne fait rien — ajouté aux 15 pages en même temps.
  `.wander-monster` (décoratif, non cliquable) avait été laissé tel
  quel à l'époque, pas concerné puisqu'il n'y avait rien à taper
  dessus — fonctionnalité retirée depuis (voir plus bas), la remarque
  ne s'applique donc plus qu'à titre historique.

## `preventDefault()` sur `touchstart` bloque les clics des enfants (11/08/2026)

- Trouvé sur `#exoProgressBar` (tooltips.js) : un `touchstart` qui
  appelle `e.preventDefault()` pour ouvrir une infobulle tactile
  supprime aussi l'événement `click` synthétique que le navigateur
  aurait généré ensuite — donc TOUT bouton/lien à l'intérieur de cette
  zone devient injoignable au tactile, même si rien dans le code ne
  cible ce bouton explicitement. `tooltips.js` ignore maintenant
  `preventDefault()` (et le déclenchement de l'infobulle) dès que la
  cible du toucher est/contient `button, a, input, select, textarea`
  — règle générale, pas un correctif au cas par cas. Par prudence et
  parce que c'était redondant avec le texte déjà affiché en dessous,
  l'infobulle d'`#exoProgressBar` a aussi été retirée complètement.
  Après ce nettoyage il ne reste qu'UNE seule zone `data-tooltip` sur
  le site : le dragon de la semaine (`#sceneDragon`) — choix explicite
  de Pierre après une liste de toutes les infobulles créées cette
  session (réponse : tout retirer sauf celle-là).
- Encore une instance de `min-width:auto` (voir plus haut) : la boîte
  de formule scrollable (`.math-scroll`) était en `inline-flex`/
  `inline-block` sans `min-width:0`, donc débordait de son cadre au
  lieu de scroller dedans. Passée en `display:block; width:100%;
  min-width:0`. Au passage, l'icône "↔" qui indiquait "ça scrolle" a
  été retirée (demande explicite, deux captures annotées à l'appui) :
  le cadre en pointillés déborde maintenant jusqu'au bord du cadre de
  page, ce débordement visuel suffit à suggérer qu'on peut glisser
  dedans — pas besoin d'une icône séparée.

## Zoom (pincement/double-tap) désactivé (11/08/2026, décision inversée)

- Une décision précédente (10/08/2026) avait explicitement gardé le
  zoom actif. Pierre est revenu dessus après un exemple concret sur
  iPhone (le re-zoom retombe au mauvais endroit, gênant) : zoom
  désormais désactivé partout (`maximum-scale=1.0,
  user-scalable=no` dans le `<meta viewport>` des 15 pages, et
  `pinch-zoom` retiré des valeurs `touch-action`). Si Pierre redemande
  un jour à le réactiver, c'est un aller-retour déjà fait une fois,
  pas une nouveauté à re-designer.
- Question ouverte non résolue côté accessibilité : le réglage iOS
  système « Taille du texte » (Dynamic Type) ne s'applique pas au
  contenu web classique comme il s'applique aux apps natives — ce
  n'est pas un bug corrigible par du CSS/JS côté site, c'est une
  limite de la plateforme. Expliqué à Pierre le 11/08/2026.

## État hebdo vs état "vie entière" — piège pour tout ce qui touche à la progression

- Le site a DEUX couches de state par chapitre : le state "vie
  entière" (`CHAPTER_STATE_KEYS`/`l1maths_progress`, menu.js/
  progression.js) et le state "hebdo" (`weeklyStateKey(chapterId)`/
  `WEEKLY_PROGRESS_KEY`, weekly.js) dont dépendent les pièces
  d'armure et le score du combat de la semaine. Écrire dans l'une
  sans l'autre les désynchronise silencieusement. Trouvé sur l'import
  de code de progression (`progression.js`/`applyChapterLevel`) qui
  ne mettait à jour QUE le state vie entière — l'armure ne se
  reconstituait jamais après un import. Corrigé en écrivant les deux
  systématiquement à cet endroit. Réflexe à avoir pour toute future
  fonctionnalité qui touche la progression par chapitre : vérifier
  si elle doit aussi toucher la couche hebdo.
- L'export/import (mot de passe-phrase) inclut maintenant aussi les
  préférences de réglages (`l1maths_notation` — dérivation u/v vs
  f/g, confirmation de réponse, mode page/continu, musique), packées
  dans un 9e "code" ajouté après les 8 codes de chapitres. Rétro-
  compatible : une ancienne phrase n'a simplement pas ce 9e code
  (`decoded.codes[8] === undefined`), donc rien n'essaie de
  l'appliquer.
- Même mécanisme étendu à un 10e code (11/08/2026) : la pile de
  crânes vie entière (`l1maths_skull_pile`, réinitialisations
  complètes du site) est maintenant exportée elle aussi, plafonnée à
  15 (une seule pile visible reste lisible au-delà, perdre le compte
  exact n'a pas d'impact pratique). Choix explicite : seule la pile
  vie entière est exportée, PAS les pertes/victoires hebdomadaires
  (`creatureLosses`/`knightCoins`, weekly.js) — elles se
  réinitialisent de toute façon chaque lundi, les exporter n'aurait
  aucun sens. Lu/écrit directement en localStorage dans
  `progression.js` plutôt que via `window.loadSkullPile()`
  (creature.js) : `progression.js` tourne aussi sur des pages qui ne
  chargent pas creature.js (`progression.html`), pas de dépendance de
  chargement de script à gérer.

## Mesure de largeur AVANT que les polices custom soient chargées (11/08/2026)

- Bug réel trouvé (signalé par Pierre, capture à l'appui) : une
  formule KaTeX dans une option de QCM débordait complètement de
  l'écran (texte coupé net au bord), et le geste pour la faire
  glisser déplaçait TOUTE LA PAGE horizontalement au lieu de rester
  contenu dans le petit cadre prévu — l'écran restait ensuite décalé,
  plus moyen de scroller normalement.
- Cause : `wrapOverflowingMath()` (menu.js) décide d'envelopper une
  formule dans `.math-scroll` en comparant sa largeur mesurée à celle
  de son conteneur — mais si cette mesure a lieu AVANT que Jersey 10
  (police custom, plus large que la police de secours) soit
  effectivement chargée (`font-display: optional` dans le lien
  Google Fonts), la formule "tient" au moment du calcul avec la
  police de secours étroite, puis déborde une fois Jersey 10 en place
  — sans jamais se faire rattraper, puisque `wrapOverflowingMath` ne
  revient jamais sur ce qu'il a déjà jugé correct.
- Corrigé en rejouant `wrapOverflowingMath` une seconde fois une fois
  `document.fonts.ready` résolu (dans `typesetMath`, menu.js) — la
  fonction ignore déjà ce qui est correctement enveloppé, donc ce
  second passage ne fait rien sur ce qui était déjà bon, et rattrape
  ce qui a été mal jugé au premier passage.
- Pas confirmé à 100 % comme LA cause exacte (comportement de
  `font-display:optional` notoirement variable entre moteurs/versions
  iOS), mais correction sans risque et qui couvre exactement cette
  classe de problème — à garder si le symptôme réapparaît.

## Point orphelin après une formule dans les textes d'explication (11/08/2026)

- Trouvé (signalé par Pierre, capture à l'appui) : certaines phrases
  `explain` se terminaient par `\)."`  — un point juste après le
  délimiteur de fermeture LaTeX, donc EN DEHORS de la formule, en
  texte normal. Invisible tant que la formule tient sur une ligne
  (le point suit juste derrière) ; mais dès que la formule est assez
  large pour être enveloppée dans `.math-scroll` (devient un bloc),
  ce point se retrouve seul sur la ligne suivante, orphelin.
  29 occurrences trouvées (`probabilites.js`, `statistiques.js`,
  uniquement ces deux fichiers) — point supprimé partout par recherche
  globale (`\).` en fin de chaîne → `\)`), aucune n'avait de texte
  après le point donc aucun risque de casser une phrase plus longue.
  Réflexe pour du contenu futur : ne jamais mettre de ponctuation
  juste après un `\)` fermant si la formule peut potentiellement
  déborder — soit la mettre DANS la formule, soit la retirer.

## Rythme du cœur du menu (11/08/2026, demande explicite)

- Idée initiale de Pierre (capteur de bruit ambiant ou capteur de
  vibrations du téléphone pour capter le vrai rythme cardiaque) —
  expliqué que la vraie technique pour ça sur téléphone est
  caméra+flash (PPG), pas l'accéléromètre, et que dans tous les cas
  ça demande une permission caméra/micro pour un simple détail
  décoratif — jugé disproportionné, pas implémenté.
- Version retenue à la place (bien plus simple, pas de capteur) : le
  rythme varie selon le taux de bonnes réponses réel du site
  (correct/répondu, toutes fiches confondues — PAS la complétion/
  progression, juste la précision). 0% ou pas encore de données =
  rythme "pas sportif" (88 BPM) ; 100% = rythme "sportif au repos"
  (50 BPM). `computeAccuracyPercent()`/`applyHeartRate()` dans
  menu.js (chargé partout, contrairement à weekly.js/CHAPTER_TOTALS
  absents de changelog/mistakes/notation.html) — lit directement
  `l1maths_progress`, ne dépend d'aucun total par chapitre donc
  fonctionne identiquement sur toutes les pages sans dégradation à
  gérer. `animation-duration` posé en `style.` inline par-dessus le
  raccourci CSS `animation:` existant (même technique déjà utilisée
  pour la pièce du pull-to-refresh).

## Espaces vides dans la scène + pied de page recouvert par les boutons du bas (11/08/2026)

- Signalé (captures annotées à l'appui) : deux grands espaces vides
  dans la scène de combat (au-dessus du château, et entre le texte du
  combat hebdo et le pied de page), plus le texte de fin de page qui
  passait sous les boutons fixes du bas sur iPhone en scroll normal
  (le contournement manuel de Pierre : tirer un peu la page vers le
  bas avec le doigt pour "lever" artificiellement le contenu au-delà
  du rebond élastique iOS — pas praticable au quotidien).
- Cause de l'espace au-dessus du château : `.scene-castle{top:90px}`
  (poussé vers le bas le 10/08/2026 pour rapprocher château+lune des
  personnages) alors que `.battle-scene{padding-top:152px}` réservait
  toujours autant de place qu'avant ce décalage — un vide de 90px
  entre le haut de la scène et le château. Corrigé en réduisant les
  deux du même écart (90px→20px et 152px→82px) pour garder EXACTEMENT
  le même chevauchement château/personnages qu'avant (calculé :
  toujours 59,4px), juste sans le vide au-dessus. Leçon : quand deux
  valeurs sont liées (un offset + une réserve d'espace dimensionnée
  pour cet offset), les retoucher séparément au fil des sessions finit
  par les désynchroniser silencieusement.
- Cause du pied de page recouvert : `.crt` (le conteneur flex qui
  encadre toute la page) n'avait que 48px de padding-bottom — pas
  assez pour dégager `.scroll-top-btn`/`.version-badge` (42px de haut,
  `bottom:14px + env(safe-area-inset-bottom)`, cf. leçon plus haut sur
  ces mêmes boutons). Corrigé en portant le padding-bottom de `.crt` à
  `calc(84px + env(safe-area-inset-bottom))` — dégage largement les
  boutons quel que soit l'appareil, pas seulement les iPhone à
  indicateur d'accueil.

## Petit monstre errant retiré + dragon caché derrière la barrière (11/08/2026)

- Retiré sur demande explicite : le petit monstre qui traversait
  l'écran après 3 minutes d'inactivité (`.wander-monster`,
  `initWanderMonster()`/`scene.js`, `MONSTER_WALK_SVG`/
  `creature-svgs.js`, page de démo `demo-monstre.html` — supprimée,
  n'était liée depuis aucune autre page). Fonctionnalité entièrement
  retirée, pas juste masquée — plus aucune trace dans le HTML/JS/CSS.
  Curseur clignotant retiré aussi des phrases de sagesse en bas de
  fiche (`#ficheEndPhrase`) sur les 8 pages, demande explicite.
- Signalé au passage : le dragon de la semaine (`#sceneDragon`)
  s'affichait DERRIÈRE la barrière de campagne (`#scenePlan2`) au lieu
  de devant. Cause : les deux étaient à `z-index:0` — à égalité de
  z-index, l'ordre de peinture retombe sur l'ordre du DOM, et
  `.scene-plan2` est déclaré après `.scene-dragon` dans index.html,
  donc peint par-dessus. Corrigé en passant `.scene-dragon` à
  `z-index:1`. Réflexe à garder pour tout futur élément du système de
  plans de la scène (voir les autres notes sur château/lune/plan2
  plus haut) : un `z-index` explicite et distinct par plan évite ce
  genre de piège lié à l'ordre de déclaration dans le HTML, qui peut
  changer sans rapport avec l'intention visuelle.

## Taille du dragon du samedi + oiseau caché derrière le chevalier (11/08/2026)

- Signalé : le dragon du samedi (palier final, `WEEK_DRAGON_TIERS[5]`)
  paraissait "tout petit" — demande explicite : sa poitrine doit
  arriver à la hauteur de la tête du chevalier. Repère anatomique
  trouvé en affichant DRAGON_VICTORIOUS_SVG seul avec une grille de
  repère (viewBox 100×95) : le bas du cou / haut de la poitrine tombe
  vers y≈34, soit ~36% de la hauteur totale du dessin. Palier samedi
  recalé pour que ce point tombe exactement sur le haut de tête mesuré
  du chevalier (`#knightGirl svg`, `getBoundingClientRect`), vérifié
  par capture d'écran plutôt que par le calcul seul — le calcul pur
  (poitrine à hauteur de tête, PIEDS gardés au niveau d'avant) aurait
  fait dépasser le dragon très largement au-dessus de la scène
  (~70px), recouvrant la grille de chapitres au-dessus. Palier samedi
  final : pieds remontés par rapport au palier vendredi (228px contre
  280px) plutôt que gardés fixes — lu comme le dragon qui se dresse de
  toute sa hauteur, pas un recul. Paliers mardi-vendredi remis à
  l'échelle par le même facteur (240/175 ≈ 1,37) que l'ancien palier
  samedi, pour une progression cohérente sur toute la semaine.
- Piège retrouvé une fois de plus (voir "toujours tester sous 320px"
  plus haut) : les largeurs/positions de `WEEK_DRAGON_TIERS` sont
  calibrées à l'œil sur un écran de 390px — le palier samedi agrandi
  (left:85 + width:240 = 325px) déborde horizontalement dès que la
  scène mesure moins de ~330px de large, débordement réel confirmé par
  test automatisé à 310/320px (pas juste théorique). Corrigé dans
  `renderWeekDragon()` (scene.js) par un filet générique : après avoir
  posé `left`/`width` du palier, mesure la largeur réelle de
  `#battleScene` et rétrécit `width` si `left + width` dépasse le bord
  — ne touche jamais `left`, cohérent avec les correctifs déjà
  appliqués à `.scene-plan2`/`.scene-castle` pour le même genre de
  débordement.
- Nouvelle fonctionnalité liée (même demande) : à partir du palier où
  le dragon "a passé la barrière" (choisi comme vendredi-samedi,
  index 4-5 de `WEEK_DRAGON_TIERS` — les deux paliers où sa largeur
  fait un vrai bond et où il domine visuellement la scène ; un seuil
  basé sur la position du dragon par rapport à `#scenePlan2` ne
  marchait pas, la barrière est déjà dépassée en pixels dès mardi),
  l'oiseau se cache derrière le chevalier et regarde vers le dragon.
  Implémenté avec un second élément (`#birdPeek`, dans `#knightZone`)
  plutôt qu'en déplaçant `#creatureFigure` : la pile de crânes et les
  défaites hebdo restent à leur place habituelle (à gauche), seul
  l'oiseau lui-même change de position — `updateBirdHiding()`
  (scene.js) bascule une classe `.bird-hiding` sur `#battleZone` qui
  passe `#creatureFigure` à `opacity:0` et affiche `#birdPeek`. Pas de
  miroir nécessaire : `BIRD_SVG` regarde déjà vers la gauche par
  défaut, donc vers le dragon une fois posé sur le flanc gauche du
  chevalier. z-index négatif sur `.bird-peek` pour se dessiner
  derrière `.knight-girl` (non positionné) — attention : ce négatif
  s'échappe du `.knight-zone` qui l'entoure (position:relative SEUL ne
  crée pas de contexte d'empilement, il faut aussi un z-index non-auto)
  et remonte jusqu'au contexte de `.battle-zone` (qui, lui, a bien
  z-index:1 explicite) ; ça n'a pas posé de problème ici car rien
  d'autre à ce niveau ne se trouve sur le passage du petit oiseau, mais
  à garder en tête pour la prochaine fois qu'un z-index négatif est
  posé sur un descendant profond.

## Dragon en couleurs inversées + épaisseur de contour proportionnelle (11/08/2026, demande explicite)

- Demande : "tout ce qui est blanc devient noir, tout ce qui est noir
  devient blanc" sur le dragon, pour qu'il ait des contours blancs et
  paraisse "plus impressionnant". Techniquement : `.scene-dragon`
  passe de `color:var(--fg)` (rempli en blanc) à `color:var(--bg)`
  (rempli en noir, donc invisible sur le fond noir de la scène) + un
  filtre `drop-shadow` (8 copies cardinales/diagonales, même technique
  que `.knight-piece-wrap svg`) en blanc sur `.scene-dragon svg`, qui
  trace TOUT le contour (extérieur + chaque trou interne, le filtre
  suit le canal alpha exact) — donne exactement l'effet inverse :
  silhouette noire, le détail qui était en creux ressort en traits
  blancs.
- Épaisseur du contour rendue PROPORTIONNELLE (demande explicite
  séparée, "aussi fin que le contour de l'oiseau, proportionnellement")
  : un `drop-shadow` à 1px fixe en CSS aurait donné un contour trop
  épais sur le grand dragon du samedi (240px) et trop fin sur le petit
  dragon du mardi (69px) relativement à leur propre détail. Corrigé en
  postant l'épaisseur via une variable CSS `--dragon-outline`, calculée
  en JS (`renderWeekDragon`, scene.js) à CHAQUE rendu : largeur affichée
  du dragon ÷ largeur de son viewBox source × 1 unité cible — donne un
  contour toujours "1 pixel du dessin" quelle que soit la taille
  affichée, au lieu d'un 1px écran fixe. Cible de 1 unité choisie par
  approximation du halo blanc de l'oiseau (BIRD_SVG, dessiné en dur
  dans sa grille, pas mesuré au pixel exact — c'est un halo à la main,
  pas uniforme partout).
- Piège trouvé en cours de route : la pose "endormi roulé en boule"
  (DRAGON_SVG, palier lundi) est trop pleine (peu de trous internes)
  pour que la technique du contour fonctionne — à sa taille minuscule
  (~30px pour un viewBox 60, donc ~0,5px/unité), les 8 copies décalées
  du filtre se recouvrent presque entièrement et remplissent toute la
  silhouette au lieu de tracer un contour creux, donnant un gros blob
  blanc plein (signalé par Pierre, capture à l'appui : "ça fait une
  grosse masse blanche"). Pas de vrai contour creux possible pour cette
  pose à cette échelle sans reconstruire un système différent — corrigé
  pragmatiquement en baissant l'opacité de `#sceneDragon` à 0.4
  UNIQUEMENT pour ce palier (`tier.svg === 'sleeping'`), ce qui
  assourdit le blob en un gris discret plutôt qu'un blanc éclatant —
  cohérent avec l'intention d'origine ("à peine visible dans le noir
  de la porte de la grotte"), qui s'était perdue en passant du
  remplissage blanc plein d'avant à l'inversion noir+contour. Les
  autres paliers (dessin détaillé, DRAGON_VICTORIOUS_SVG) restent à
  pleine opacité, le contour y trace correctement le détail.

## Clignement de l'oiseau à durée variable (11/08/2026, demande explicite)

- Le clignement rapide (140ms, `BIRD_SVG_BLINK`) reste le comportement
  par défaut, mais devient parfois un clignement long (`LONG_BLINK_MS`
  = 1000ms, œil gardé fermé une seconde entière) — réutilise le MÊME
  sprite `BIRD_SVG_BLINK` (pas de nouveau dessin), seule la durée
  pendant laquelle il reste affiché change. Fréquence du clignement
  long PAS fixe : retirée au hasard entre 10% et 50%
  (`LONG_BLINK_CHANCE_MIN`/`MAX`) À CHAQUE clignement plutôt qu'un seul
  taux constant pour toute la session — collait à la formulation de
  Pierre ("varie... entre une fois sur deux et une fois sur dix au
  hasard") prise au pied de la lettre plutôt qu'interprétée comme un
  taux moyen unique.

## Historique des versions : retrait du badge « ACTUELLE » + simplification rétroactive (11/08/2026, demande explicite)

- Le cadre de la dernière version avait un bord plus clair
  (`.changelog__entry.current{border-color:var(--fg)}`, vs
  `var(--fg-dim)` pour les autres) et un badge « ACTUELLE » — perçu par
  Pierre comme un cadre "légèrement plus épais" (optiquement vrai même
  si l'épaisseur en px était identique, un bord blanc plein paraissant
  plus présent qu'un bord gris terne). Retiré : classe `.current` et
  badge supprimés de `changelog.js`, règle CSS et `.changelog__tag`
  (devenue inutile) supprimées de `changelog.html` — toutes les cartes
  ont maintenant exactement le même style.
- Reprise du ménage "notes de version courtes" (voir plus haut, format
  du 11/08/2026) au-delà du cutoff v117 posé la première fois — cette
  fois sur demande EXPLICITE ("refais un tour des commentaires de
  version les plus longs"), donc plus de raison de s'arrêter à v117.
  Repassé sur ~50 entrées (v55 à v116), converties en phrases courtes
  sans "comment/pourquoi", ou en listes à puces terses quand plusieurs
  faits distincts. Remarques de remerciement (« Merci XXX ! ») gardées
  telles quelles — c'est une fonctionnalité à part (créditer les
  contributeurs), pas de la prose à raccourcir. Entrées déjà courtes
  (v1-v54 pour l'essentiel, une ligne factuelle) laissées telles
  quelles, pas de gain à les retoucher. Mentions de fonctionnalités
  depuis retirées (ex. le petit monstre, v74/v77) volontairement
  gardées : le changelog est un historique, pas une description de
  l'état actuel — le réécrire pour effacer ce qui a existé serait
  malhonnête.

## Scène de combat simplifiée : plus de château/grotte/lune (18/08/2026, demande explicite)

- Chantier de simplification évoqué en exploration le 12/08/2026
  (exemple jamais mis en prod à l'époque), demandé pour de vrai cette
  fois : retire entièrement château (`CASTLE_SVG`), grotte (`CAVE_SVG`)
  et lune (`MOON_SVG`, sa phase réelle, sa rotation) — plus aucune
  trace dans le HTML/CSS/JS ni dans `creature-svgs.js`. Remplacés par
  une seule bande compacte (`.battle-strip`/`#battleStrip`) : un sol
  (`.battle-ground`, simple ligne), le dragon de la semaine à gauche
  qui avance jour après jour, le chevalier à droite qui se dresse là
  où il était déjà (système d'armure knight.js inchangé — 100%
  compatible, positions en % relatives à sa propre grille).
- Hauteur de la bande = hauteur d'une carte de chapitre (demande
  explicite, précisée par question : "une carte entière", pas les
  11px de la mini-barre de progression d'une carte). MESURÉE
  (`alignBattleStripHeight`, scene.js) sur une vraie `.chapter-card`
  plutôt que codée en dur — implique que `app.js` (qui construit la
  grille) doit s'exécuter AVANT `scene.js` : réordonnancement des
  balises `<script>` dans index.html (app.js juste avant scene.js,
  après tout le reste), inhabituel sur ce site où scene.js passait
  systématiquement avant app.js jusqu'ici.
- `WEEK_DRAGON_TIERS` entièrement repensé : positions/tailles en
  FRACTION de la largeur/hauteur réelle de la bande (`heightFrac`/
  `leftFrac`), plus en pixels calibrés à l'œil sur un écran de 390px.
  Corrige par construction toute la classe de bugs de débordement sous
  ~320px rencontrée plusieurs fois avec l'ancien système (voir plus
  haut, "toujours tester sous 320px") — vérifié à 310px et 320px après
  coup, aucun débordement, plus besoin du filet de sécurité ad hoc
  que ça demandait avant.
- Technique du contour du dragon (copies DOM, 12/08/2026) reprise à
  l'identique, juste réalimentée par les nouvelles dimensions
  mesurées — aucune régression attendue, confirmée par test.
- Mécanique "l'oiseau se cache derrière le chevalier" (11-12/08/2026,
  `#birdPeek`/`updateBirdHiding`/`BIRD_HIDE_FROM_TIER`) retirée
  entièrement : n'a plus de sens une fois l'oiseau isolé (voir plus
  bas), il n'est plus jamais à proximité du chevalier.
- L'oiseau (`creature.js`, `#creatureZone`) déplacé tel quel (aucun
  changement de code dans creature.js — juste son emplacement dans le
  HTML) tout en bas de la page, après la scène de combat, avant le
  pied de page. Totalement indépendant de la scène de combat
  maintenant. La pile de crânes vie entière (`#skullPile`) part avec
  lui (conceptuellement liée à l'oiseau/à l'historique de réinitial-
  isation du site, pas au combat hebdo) ; les victoires/défaites de la
  semaine (`#knightCoins`/`#creatureLosses`, weekly.js) restent avec
  la scène de combat, regroupées sous la bande (`.battle-meta`) —
  distinction faite sur la base de ce que chaque compteur représente
  réellement (vie entière vs hebdomadaire), pas sur leur emplacement
  visuel d'avant.

## Scène remontée sous les barres + dragon à taille fixe (18/08/2026, demande explicite, juste après la refonte ci-dessus)

- Trois retouches rapides sur la refonte du jour, dans la foulée :
  1. `.battle-scene` déplacée dans le HTML pour se retrouver juste
     sous les deux barres du header (barre totale + barre hebdo),
     AVANT `<main>`/la grille de chapitres — elle avait été placée
     après la grille par erreur lors de la première implémentation,
     alors que la demande d'origine (12/08/2026) disait bien "avant
     les trucs de chapitre". Aucun impact sur `alignBattleStripHeight`
     (scene.js) : la mesure de `.chapter-card` se fait par
     `getBoundingClientRect`, indépendant de la position de l'élément
     dans le DOM — seul l'ORDRE D'EXÉCUTION des scripts compte (déjà
     bon, app.js avant scene.js), pas l'ordre de déclaration HTML.
  2. Variation de taille du dragon supprimée ("grand tout le temps") :
     `DRAGON_HEIGHT_FRAC` devient une constante unique (1.0) au lieu
     d'un champ par palier dans `WEEK_DRAGON_TIERS` — seule la position
     (`leftFrac`, l'approche) varie encore d'un jour à l'autre.
  3. Conséquence trouvée en testant la taille max sur le palier lundi
     (endormi, `DRAGON_SVG`) : gros blob gris plutôt qu'un contour net
     (capture envoyée à Pierre). Confirme que le problème identifié le
     11/08/2026 ("pas assez de trous internes pour la technique du
     contour") n'était PAS qu'une question de petite échelle comme
     supposé alors — cette pose ne fonctionnera JAMAIS avec la
     technique du contour, quelle que soit sa taille affichée. Question
     posée à Pierre plutôt que de deviner : réponse = même pose dressée
     (DRAGON_VICTORIOUS_SVG) tous les jours y compris le lundi, plus de
     dessin "endormi roulé en boule" du tout. `DRAGON_SVG` retiré
     entièrement de `creature-svgs.js` (plus aucun usage). L'opacité
     réduite du lundi (assourdir pour dire "pas encore réveillé"),
     ajoutée dans la foulée puis retirée par une demande explicite
     suivante ("oublie assombri aussi") : le dragon a maintenant EXACTE-
     MENT le même rendu tous les jours, seule sa position le distingue.

## Bulle de l'oiseau redirigée sous lui + bouton reset semaine (18/08/2026, signalé capture à l'appui)

- Depuis que l'oiseau est isolé tout en bas de page (refonte du
  18/08/2026 ci-dessus), sa bulle BD (position:absolute, grandit vers
  le haut, voir plus haut) se retrouvait à recouvrir la carte du
  dernier chapitre (PYTHON) — au-dessus de l'oiseau il y a maintenant
  la grille de chapitres, plus le décor de la scène de combat comme
  avant. Basculée sous l'oiseau (`top:100%` au lieu de `bottom:100%`,
  pointe retournée) : en dessous il n'y a que la pile de crânes et le
  pied de page, un endroit sûr pour du texte de longueur variable.
- Signalé au même moment : "gardé le score hebdo" après une opération
  d'import de phrase. Cause réelle, pas un bug — `applyChapterLevel`
  (progression.js) écrit délibérément la même fraction dans la couche
  vie entière ET la couche hebdo à l'import (corrigé le 11/08/2026,
  voir plus haut : sans ça l'armure ne se reconstituait jamais après
  import). Donc réimporter une phrase "reforge" l'armure d'un coup —
  comportement voulu dans le cas général, mais gênant si on veut
  restaurer sa progression permanente SANS repartir avec l'armure
  complète. Pas de solution via la phrase elle-même (les codes
  n'encodent qu'un niveau par chapitre, pas une couche hebdo séparée)
  — ajouté à la place un bouton dédié sur progression.html,
  « RÉINITIALISER MA SEMAINE » (`resetWeekOnly()`, weekly.js) : vide
  uniquement l'état hebdo par chapitre + `WEEKLY_PROGRESS_KEY`, sans
  toucher au score cumulé (wins/losses, jamais remis à zéro par
  design), au seuil adaptatif, ni à `WEEKLY_META_KEY` (le vrai lundi
  suivant continue de se déclencher normalement). À utiliser après un
  import si on veut repartir sur une semaine vierge.

## Bulle de l'oiseau remise au-dessus + oiseau qui ne disparaît plus au tap (18/08/2026, demande explicite, juste après)

- Retour de Pierre sur le choix "bulle sous l'oiseau" du même jour :
  "plus logique" de la garder au-dessus, plutôt lever l'oiseau. Bulle
  remise en `bottom:100%` (pointe vers le bas, comme à l'origine du
  11/08/2026) — mais pour ne plus jamais recouvrir la carte du dernier
  chapitre au-dessus (raison du changement précédent), `#creatureZone`
  reçoit maintenant un `margin-top` calculé en JS
  (`applyCreatureZoneSpacing`, creature.js) : mesure la hauteur RÉELLE
  de la bulle dès qu'elle devient visible et pousse toute la colonne
  (oiseau + pile de crânes) vers le bas d'autant, plutôt qu'une marge
  fixe (le texte est de longueur variable — voir la note plus haut sur
  la fragilité des positions codées en dur). Appelée depuis les trois
  helpers de contenu de la bulle (`showBubblePhrase`/`showBubbleGlyph`/
  `hideBubble`), donc à jour quel que soit l'appelant (rendu
  automatique au chargement, ou appui sur l'oiseau).
- Signalé au même moment : appuyer sur l'oiseau le fait "disparaître,
  devenir noir" — comportement en fait volontaire depuis le
  11/08/2026 (`.creature-figure.peeking{opacity:0}`, l'oiseau
  s'effaçait pour laisser toute la place à sa bulle), mais jugé
  "chelou" maintenant que la bulle est repositionnée. Retiré
  entièrement (classe `.peeking` et sa règle CSS supprimées) :
  l'oiseau reste visible en permanence, tap ou pas — la bulle
  apparaît simplement au-dessus de lui comme une vraie bulle de BD.

## Libellés des deux barres du haut (18/08/2026, demande explicite)

- Nommage demandé pour distinguer clairement les deux nouvelles barres
  (v132/v133) sans avoir à ouvrir un tooltip : « PROGRESSION TOTALE »
  au-dessus de la barre vie entière (`.bar-label`, index.html), «
  PROGRESSION HEBDOMADAIRE » au-dessus de la barre qui se remet à zéro
  chaque lundi — demande explicite "vraiment hyper claire" pour cette
  dernière, donc un libellé littéral plutôt qu'un nom thématique
  (chevalier/dragon).
- Nuance demandée pour la barre totale, glissée dans son tooltip
  existant (`gradeTooltip`, app.js/renderGlobalProgress) plutôt que
  dans le libellé lui-même : elle ne se remet JAMAIS à zéro d'elle-
  même, seule une réinitialisation complète du site (pile de crânes,
  creature.js) y touche — contrairement à la barre hebdomadaire,
  remise à zéro chaque lundi par design.

## Dragon et chevalier posés au pixel près sur le sol (18/08/2026, demande explicite)

- Demande : le bas du dragon ET le bas du chevalier (bottes ou pas)
  doivent être posés exactement sur la ligne de sol, sans le moindre
  vide visible, dans les deux cas.
- Cause trouvée par mesure (`getBBox()`) plutôt qu'à l'œil : le
  chevalier (`KNIGHT_GIRL_SVG`) remplit exactement son propre viewBox
  (aucune marge), donc `bottom:0` seul le posait déjà pile sur le sol
  — mais `DRAGON_VICTORIOUS_SVG` a une marge vide d'environ 7% de sa
  hauteur en bas de SON viewBox (le dessin ne descend pas jusqu'au
  bord du cadre) : `bottom:0` sur le cadre laissait donc un vide
  visible sous la queue, invisible dans le CSS/JS (qui ne voit que la
  boîte, pas le dessin réel dedans).
- Corrigé avec deux nouvelles fonctions dans scene.js :
  `groundOffsetPx(svgEl, hauteurAffichée)` mesure cette marge via
  `getBBox()` vs `viewBox` (en unités du dessin, convertie en px selon
  la taille affichée — pas une valeur codée en dur, s'adapterait tout
  seul si un des deux dessins était retracé un jour) ;
  `groundLineHeightPx(strip)` mesure la hauteur réelle de la ligne de
  sol elle-même (`.battle-ground`, 2px) plutôt que de la dupliquer en
  dur — le "sol" réel est son bord HAUT, pas son bord bas. `bottom` du
  cadre = hauteur du sol MOINS la marge du dessin (pas plus — piège
  rencontré en cours de route : additionner les deux pousse le dessin
  trop haut, laissant justement le vide qu'on cherchait à corriger ;
  il faut soustraire pour que le dessin RECULE dans son cadre jusqu'à
  ce que son propre bord réel touche le sol). Le chevalier (marge
  nulle) n'a rien laissé paraître de cette erreur de signe lors des
  premiers tests — seul le dragon (marge non nulle) l'a révélée.
  Nouvelle fonction `alignKnightFeet()` (chevalier) + calcul ajouté en
  fin de `renderWeekDragon()` (dragon), toutes deux appelées après
  `alignBattleStripHeight()` (l'ordre compte : il faut connaître la
  hauteur de la bande avant de mesurer quoi que ce soit), et
  réappelées au resize/load comme le reste des alignements de la
  scène. Vérifié à 0,00px d'écart (chevalier) et 0,02px (dragon,
  arrondi) à 310/320/390/430px de large.

## Bouton "réinitialiser le site" du menu masqué sous l'indicateur d'accueil iPhone (18/08/2026)

- Nouvelle occurrence de la classe de bug déjà rencontrée sur
  `.scroll-top-btn`/`.version-badge` (voir plus haut) : le bouton
  `.drawer__reset` ("RÉINITIALISER LA PROGRESSION DE TOUT LE SITE",
  poussé en bas du tiroir de menu via `margin-top:auto`) passe en mode
  "REGRETS ? (Ns)" (rouge) après un clic — capture envoyée par Pierre
  montrant ce bouton rouge coupé net en bas de l'écran.
- Cause : `.drawer` a `overflow-y:auto` mais son `padding-bottom`
  (18px) ne réservait pas la zone d'indicateur d'accueil iOS
  (`env(safe-area-inset-bottom)`) — le bouton se retrouvait avec ses
  derniers pixels sous cette zone système, et comme c'était déjà le
  tout bas du contenu défilable, il n'y avait rien de plus à faire
  défiler pour le révéler. Corrigé en portant le padding-bottom du
  tiroir à `calc(18px + env(safe-area-inset-bottom))`, même technique
  que les deux boutons fixes déjà corrigés pour la même raison —
  `viewport-fit=cover` déjà présent sur toutes les pages depuis ce
  premier correctif, rien à ajouter côté `<meta viewport>`.

## `calc(var(--x))` dans un `drop-shadow` invisible sur Safari réel (12/08/2026)

- Signalé par Pierre sur iPhone réel (capture à l'appui) : le dragon
  inversé (voir plus haut) restait presque entièrement noir — contour
  blanc quasi invisible. Jamais reproduit en simulation Chromium/
  Playwright malgré plusieurs vérifications avant le ship (même bug de
  classe que celui déjà noté une fois sur ce projet : un souci visible
  seulement sur Safari réel, invisible en simulation). Cause suspectée
  (pas confirmée à 100%, corrigée par prudence) : le filtre utilisait
  `drop-shadow(var(--dragon-outline, 1px) ... )` et
  `drop-shadow(calc(var(--dragon-outline, 1px) * -1) ...)` — support
  fragile sur WebKit de `var()`/`calc()` utilisés comme valeur de
  DÉCALAGE (pas de couleur) à l'intérieur d'un `drop-shadow`.
- Corrigé en sortant tout le calcul en JS (`renderWeekDragon`,
  scene.js) : la valeur `outlinePx` est calculée normalement, puis
  formatée en chaîne de caractères AVEC l'unité déjà résolue
  (`${off}px`), et le filtre complet est posé directement en
  `dragonSvgEl.style.filter = ...` — plus aucun `var()`/`calc()` dans
  le filtre pour les décalages, seule la COULEUR reste en `var(--fg)`
  (usage standard et sans risque, `var()` pour une couleur est très
  répandu et ne pose pas ce genre de problème). Le fallback CSS
  statique (`.scene-dragon svg{filter:...}`, 1px fixe) ne sert plus
  qu'avant le tout premier rendu JS.
- Réflexe à garder : pour tout futur filtre CSS (`drop-shadow`,
  `blur`, etc.) dont un paramètre NUMÉRIQUE doit varier dynamiquement,
  préférer calculer la valeur complète en JS et l'injecter déjà
  résolue plutôt que de faire porter le calcul par `calc()`/`var()`
  directement dans la propriété `filter` — pas de garantie de test
  réel sur Safari dans ce projet (pas d'accès à un vrai appareil Apple
  depuis l'environnement de dev), donc mieux vaut éviter par
  construction les coins connus pour être fragiles sur ce moteur.

## Phrase de sagesse + ligne de séparation révélées en tirant tout en bas (12/08/2026, demande explicite)

- Demande : la phrase de sagesse/étiquette de pied de page et la ligne
  `.pixel-rule` juste au-dessus ne doivent plus apparaître dans l'usage
  normal de la page — seulement en "forçant le déplacement" au-delà du
  vrai bas de la page (le rebond natif iOS/Android quand on continue de
  glisser le doigt alors qu'il n'y a plus rien à faire défiler).
  Explicitement PAS un tiré-pour-rafraîchir (`initPullToRefresh`,
  pwa.js) : pas de rechargement de page déclenché, geste totalement
  indépendant. Confirmé par Pierre : marche partout (onglet classique
  ET mode PWA), contrairement au pull-to-refresh du haut de page qui
  lui reste réservé au mode plein écran (voir plus haut, pwa.js).
- Implémenté avec un nouveau wrapper `.footer-reveal` (CSS :
  `max-height:0; overflow:hidden;` par défaut) posé autour de
  `.pixel-rule` + la phrase/étiquette SEULEMENT — pas le reste du pied
  de page quand il y en a plus (boutons chapitre précédent/suivant et
  reset sur les fiches, lien CODE SOURCE sur changelog.html, laissés
  hors du wrapper, toujours visibles). `max-height:0` plutôt que
  `display:none`/`opacity:0` : ne réserve AUCUN espace en usage normal
  — sinon le vrai bas de page se retrouverait toujours "avant" ce bloc
  et un simple scroll suffirait à le révéler, sans avoir besoin de
  forcer le geste au-delà.
- Nouvelle fonction `initFooterReveal()` (pwa.js, à côté de
  `initPullToRefresh` mais SANS la garde `isStandaloneWebApp()`) :
  au `touchstart`, arme le geste seulement si on est déjà au vrai bas
  mesuré de la page (`scrollHeight` vs `scrollY + innerHeight`) ; au
  `touchmove`, calcule `dy = startY - clientY` (positif si le doigt
  continue de "pousser" vers le bas malgré l'absence de contenu
  restant) et pose `max-height` proportionnellement, plafonné à
  `wrap.scrollHeight` (hauteur réelle du contenu, texte variable donc
  pas de valeur fixe possible) ; au relâchement, remonte TOUJOURS à 0
  avec une transition — aucune action n'est jamais déclenchée, quelle
  que soit la distance tirée, contrairement au pull-to-refresh qui
  déclenche un reload au-delà d'un seuil. Reprend la même garde
  `hasActiveSelection()` que le pull-to-refresh (sélection de texte en
  cours) pour la même raison.
- Appliqué sur les 14 pages du site (accueil, 8 fiches, mes erreurs,
  progression, révision ciblée, historique, réglages) — sur les fiches
  le wrapper n'entoure que `.pixel-rule` + `#ficheEndPhrase`, PAS
  `.chapter-nav`/`.reset-btn` qui suivent juste après dans le pied de
  page ; sur changelog.html il n'entoure pas le lien "CODE SOURCE ↗".

## Barrière de campagne retirée + contour du dragon reconstruit sans filtre (12/08/2026, demande explicite)

- Barrière de campagne (plan 2, `.scene-plan2`/`#scenePlan2`,
  `PLAN2_SVG`) retirée entièrement — jugée "vraiment moche" par Pierre.
  Fonctionnalité entièrement retirée, pas juste masquée : HTML
  (index.html), CSS (`.scene-plan2`), JS (`renderScenePlan2()`/
  `alignScenePlan2()`, scene.js) et l'asset (`PLAN2_SVG`,
  creature-svgs.js) supprimés, plus aucune trace dans le code actif.
- Le correctif du contour blanc du dragon posé en v129 (filtre
  `drop-shadow` avec valeurs déjà résolues en JS, pour éviter
  `var()`/`calc()` dans le filtre) n'a PAS marché — Pierre a signalé
  le dragon toujours presque tout noir sur son iPhone réel, capture à
  l'appui, juste après le ship. Deux correctifs différents ont donc
  échoué sur ce même bug (`var()`/`calc()` dans le filtre d'abord,
  valeurs pré-résolues ensuite) sans jamais être reproductibles en
  simulation Chromium — signe que le problème n'est pas dans la façon
  de fournir les valeurs au filtre, mais dans `drop-shadow` lui-même
  chaîné 8 fois sur ce moteur, quelle que soit sa configuration.
- Plutôt que tenter un 3e correctif sur la même technique, changement
  d'approche complet : la technique du contour est reconstruite en
  VRAIES COPIES DOM plutôt qu'en filtre CSS. `renderWeekDragon()`
  (scene.js) construit maintenant 9 `<div>` superposés dans
  `#sceneDragon` — 8 copies blanches (`.dragon-copy--outline`)
  légèrement décalées via `transform:translate()` (une par direction
  cardinale/diagonale), et 1 copie noire sans décalage
  (`.dragon-copy--main`) par-dessus. Les bords des copies blanches qui
  dépassent, sur le pourtour extérieur et dans chaque trou du dessin,
  forment le contour — même effet visuel que le filtre, sans lui.
  `transform:translate()` est une des propriétés CSS les plus
  élémentaires et les mieux supportées, sans le passif de fragilité de
  `drop-shadow` chaîné plusieurs fois observé ici. Pas de garantie à
  100% que ce soit LA cause exacte du bug (toujours pas d'accès à un
  vrai appareil Apple pour vérifier), mais le changement de technique
  élimine par construction toute la classe de risque identifiée.
- Réflexe à renforcer : après un 2e échec consécutif d'un même
  correctif sur un bug non reproductible en simulation, arrêter
  d'itérer sur la même technique (chaque itération coûte un cycle
  complet de ship + attente de retour utilisateur sur un vrai
  appareil) et changer d'approche structurellement plutôt que de
  continuer à ajuster les paramètres de la technique suspecte.

## Dragon confirmé corrigé sur iPhone réel + 3 ajustements mineurs (12/08/2026, demande explicite)

- Pierre a confirmé sur son iPhone réel que le contour en copies DOM
  (v130) fonctionne parfaitement — clôt le feuilleton du contour
  invisible (3 tentatives : `var()`/`calc()` dans le filtre, valeurs
  pré-résolues dans le filtre, puis abandon du filtre pour de vraies
  copies DOM).
- Seuil de `BIRD_HIDE_FROM_TIER` abaissé de vendredi à mercredi (index
  4 → 2) : Pierre a jugé, capture à l'appui un mercredi, que l'oiseau
  devait déjà être caché derrière le chevalier à ce stade ("le dragon
  s'approche et ça fait peur"). Pas de nouvelle logique, juste la
  constante changée.
- Lune : légère rotation (`transform:rotate(-25deg)` sur `.scene-moon`,
  donc sur le disque ET le cache ensemble comme un seul bloc rigide,
  pour ne pas désaligner leur décalage horizontal relatif) — demande
  explicite avec croquis fourni (angle approximatif, "juste une
  rotation légère"). La technique à deux cercles (voir plus haut) ne
  peut naturellement produire qu'un croissant aux pointes verticales ;
  une rotation d'ensemble était le seul moyen simple de l'incliner
  sans toucher au calcul de phase.
- Phrase de sagesse : le geste de révélation en tirant tout en bas
  (v129, voir plus haut) recharge maintenant une NOUVELLE phrase à
  chaque relâchement (au lieu de rester figée jusqu'au rechargement de
  page) — demande explicite, effet "loterie" assumé ("à chaque fois on
  a envie de tirer"). `reloadFooterPhrase()` (pwa.js) appelle
  `window.renderEndPhrase`/`window.renderFooterCycle`, celle qui
  existe sur la page courante (l'autre est simplement absente de
  `window` — pas de branchement par page à maintenir). Seuil
  `PHRASE_RELOAD_MIN_DRAG` (20px) avant de déclencher : un tremblement
  de doigt qui arme puis relâche tout de suite ne doit pas gâcher une
  phrase pour rien. Posée AVANT le repli du bloc (pas après), pour que
  le changement soit visible un instant pendant que ça se referme —
  retour visuel immédiat que le geste a "fait quelque chose".

## Mode hors-ligne : service worker (19/08/2026, demande explicite)

- Demande d'origine, à partir d'un prompt générique uploadé par Pierre
  jugé pertinent : « le minimum pour un mode hors-ligne fonctionnel qui
  se reconnecte juste pour les mises à jour si réseau. Sinon sans
  réseau, ça reste fonctionnel. Gratuit toujours ! » — puis, une fois
  validé, réappliquer le même dispositif sur les autres sites du même
  auteur (`alice-et-sophie` en premier, en attendant confirmation/accès
  pour d'éventuels autres dépôts).
- Nouveau fichier `sw.js` (n'existait pas avant — PWA jusque-là limitée
  au manifest + icônes + meta iOS, cf. notes du 11/08/2026). Stratégie
  cache-first, cohérente avec un site 100% statique sans API : `install`
  précharge tout (14 pages HTML, tout le CSS/JS versionné avec son
  `?v=`, KaTeX vendorisé, manifest, icônes) ; `activate` supprime les
  caches des versions précédentes ; `fetch` sert le cache en priorité,
  ne retombe sur le réseau que si l'entrée n'existe pas en cache.
  Google Fonts et le script goatcounter (analytics) volontairement
  exclus du cache et de l'interception fetch (`url.origin !==
  self.location.origin` → laissé passer tel quel) : ressources externes
  non essentielles, le site doit rester utilisable sans elles (police
  de secours déjà gérée par ailleurs).
- `self.skipWaiting()` + `self.clients.claim()` à l'installation/
  activation : une nouvelle version prend la main dès qu'elle a fini de
  s'installer, sans attendre la fermeture de tous les onglets — cohérent
  avec « se reconnecte juste pour les mises à jour » plutôt qu'un
  service worker qui resterait bloqué sur l'ancienne version. La
  détection elle-même (le navigateur va chercher un `sw.js` à jour) est
  un comportement natif à chaque navigation avec réseau, rien à coder
  pour ça — mais dans la pratique un navigateur donné ne relance pas
  forcément cette vérification à CHAQUE rechargement consécutif rapide
  (throttling interne au navigateur, observé en test) ; un appel
  explicite à `registration.update()` la déclenche à coup sûr, mais pas
  besoin d'aller jusque-là ici puisque l'usage réel (visites espacées
  dans le temps, pas des rechargements en rafale) suffit largement.
- Enregistré depuis `pwa.js` (`registerServiceWorker()`, appelé au
  `DOMContentLoaded` comme le reste du fichier) plutôt que menu.js :
  pwa.js est déjà le fichier dédié à tout ce qui touche au comportement
  PWA/plein écran, chargé sur toutes les pages. Garde standard
  `'serviceWorker' in navigator`, échec silencieux si l'enregistrement
  échoue (le site continue de fonctionner normalement, juste sans mode
  hors-ligne) — pas de message d'erreur affiché, ce serait plus gênant
  qu'utile pour une dégradation qui n'empêche rien.
- **`sw.js` a sa propre constante `VERSION`, à faire avancer EN MÊME
  TEMPS que `SITE_VERSION` (menu.js) à chaque ship** — sinon soit le
  service worker sert indéfiniment une vieille version en cache
  (`VERSION` pas montée), soit il précache des `?v=` qui ne
  correspondent plus à rien de servi par le site (versionnage
  désynchronisé). `scripts/check-versions.sh` vérifie maintenant aussi
  cette valeur en plus des `?v=` habituels — un décalage fait échouer
  le script comme un `?v=` désynchronisé.
- Testé via Playwright (`context.setOffline(true)` après un premier
  chargement en ligne) : page d'accueil ET navigation vers une autre
  page fonctionnent entièrement hors-ligne, contenu identique. Testé
  aussi l'invalidation du cache lors d'un changement de `VERSION`
  (ancien cache bien supprimé par `activate`, uniquement le nouveau
  cache présent après mise à jour) — confirmé via un appel explicite à
  `registration.update()` dans le test, pour ne pas dépendre du
  throttling de détection automatique évoqué plus haut. Pas de test
  possible sur un vrai iPhone/Safari depuis cet environnement (WebKit
  non installé ici) — comportement standard de Service Worker,
  implémentation volontairement simple (pas de usage de fonctionnalités
  exotiques), risque jugé faible.

## Barre "progression totale" retirée du haut de l'accueil (19/08/2026, demande explicite, discutée avant de coder)

- Demande d'origine : simplifier/clarifier les textes d'explication des
  deux barres du haut, et envisager n'en garder qu'une avec "les mêmes
  options". Discuté avant d'implémenter (Pierre l'a explicitement
  demandé) : 3 options proposées (bascule bouton, texte + une seule
  barre, barre à deux niveaux) — Pierre a choisi la 2e, reformulée :
  la barre hebdomadaire (liée au dragon/combat) reste seule affichée,
  la barre "vie entière" est entièrement retirée de l'accueil (pas
  reléguée en texte non plus, contrairement à ma proposition initiale
  — "on enlève les deux", confirmé explicitement après ma proposition
  d'afficher au moins un chiffre "12,4/20" en texte).
- Retrait complet, pas juste masqué (cohérent avec la convention du
  projet) : `.grade-block-wrap`/`#globalProgressBar`/`#gradeTooltip`
  retirés d'index.html ; `renderGlobalProgress()`,
  `globalProgressSquaresHTML()`, `updateGlobalProgressSpacing()`,
  `initGradeTooltip()` et leurs appels retirés d'app.js ; CSS associé
  (`.grade-block-wrap`, `.grade-block`, `.global-progress-bar` et ses
  variantes `.seg-spaced`, `.grade-tooltip`) retiré de style.css ;
  référence dans `PULL_REFRESH_IGNORE_SELECTOR` (pwa.js) et commentaire
  d'en-tête de tooltips.js mis à jour (ne mentionnaient que l'ancien
  système). La note théorique sur 20 et la précision "ne se remet à
  zéro qu'en cas de réinitialisation complète" existaient uniquement
  dans ce tooltip retiré — elles ne sont donc plus affichées nulle
  part sur le site (pas déplacées vers progression.html, décision
  explicite). `.progress-bar`/`.progress-bar__seg` (classes de base,
  partagées avec les petites barres de chaque carte de chapitre) NON
  touchées — seules les règles spécifiques à `.global-progress-bar`
  ont été retirées.
- Texte du tooltip de la barre hebdomadaire simplifié à la demande
  explicite de Pierre, formulation donnée mot pour mot : « Objectif :
  60%. Remise à zéro chaque dimanche minuit — il reste 5j. » (remplace
  l'ancien « Chaque lundi à minuit, cette barre repart à zéro, ainsi
  que tous les chapitres et toutes les questions de la semaine.
  Objectif actuel : 60% — il reste 5j 16h. »). Le libellé au-dessus
  reste « PROGRESSION HEBDOMADAIRE » (Pierre a explicitement refusé la
  version raccourcie « CETTE SEMAINE » que j'avais proposée).
- **Piège de formulation "dimanche" vs "lundi" — à ne pas re-corriger
  par erreur** : Pierre a écrit "chaque dimanche minuit" alors que
  toute la logique réelle (weekly.js : `mondayOf()`,
  `resolveAndResetWeek()`, `ensureWeekCurrent()`) est câblée sur le
  lundi — la remise à zéro réelle des données a TOUJOURS lieu le
  lundi, inchangé. Question posée explicitement avant de coder
  ("tu voulais dire lundi, ou tu veux vraiment déplacer la remise à
  zéro au dimanche ?"), et la réponse ("dimanche, vraiment") a d'abord
  semblé entraîner un vrai conflit avec l'écran de résultat figé
  affiché toute la journée du dimanche (`ensureSundayOutcomeShown`,
  livré le 11/08/2026) — puisque "dimanche minuit" au sens strict
  (00h00 dimanche) tombe au MÊME instant que "samedi minuit" (fin du
  combat), ce qui aurait fait disparaître l'écran de résultat avant
  qu'on ait pu le voir. Reposé la question, réponse finale de Pierre :
  "combat samedi minuit, affichage tout le dimanche, dimanche minuit
  remise à 0" — ce qui décrit en réalité EXACTEMENT le comportement
  déjà en place (le "minuit" du dimanche soir = la transition vers le
  lundi = ce que le code appelle "lundi 00h00"), "dimanche minuit"
  étant juste la façon courante de dire "la nuit de dimanche à lundi"
  plutôt que la formulation stricte "lundi minuit". **Donc : AUCUN
  changement de comportement, seulement le texte affiché** — la vraie
  remise à zéro reste le lundi comme avant, weekly.js entièrement
  inchangé sur ce point. Commentaire ajouté dans
  `weeklyTimeRemainingText()` (weekly.js) pour éviter qu'une future
  session ne "corrige" ce texte vers "lundi" en pensant réparer une
  coquille.

## Chapitres masqués tant que pas encore donnés (19/08/2026, demande explicite, discutée avant de coder)

- Contexte : Pierre redouble sa L1 cette année, donc reprend les cours
  depuis le début — mais avait pris de l'avance l'année dernière et le
  site contenait déjà tous les chapitres. Demande : masquer tout ce
  qui n'est pas encore donné par les profs, débloquer chapitre par
  chapitre au fil de l'année à la demande. Explicitement "vraiment
  invisible, peu importe qu'on ait le lien ou pas" — pas juste retiré
  de la grille, aussi bloqué en accès direct par URL. Discuté avant de
  coder (Pierre l'a demandé) : confirmé que c'était au niveau du
  chapitre entier (pas de sous-partie à l'intérieur d'une fiche), et
  que les fiches masquées doivent rediriger même par lien direct.
- **Refactor préalable nécessaire** : avant cette demande, la liste des
  8 chapitres existait en TROIS exemplaires à resynchroniser à la main
  (`CHAPTERS` dans app.js, `MENU_CHAPTERS` dans menu.js,
  `CHAPTER_TOTALS` dans weekly.js) — ajouter un simple booléen à un
  seul de ces trois aurait laissé les deux autres incohérents (ex.
  chapitre caché de la grille mais toujours compté dans le score
  hebdo, ou toujours atteignable via le bouton chapitre suivant).
  Regroupées en une seule source de vérité, nouveau fichier
  `chapters.js` : `const CHAPTERS = [{id, name, file, total, active}]`.
  `menu.js` garde le nom `MENU_CHAPTERS` par alias (`const
  MENU_CHAPTERS = CHAPTERS`) pour ne pas devoir toucher tous les
  appels existants (mistakes.js, progression-page.js, revision.js).
- `chapters.js` chargé EN PREMIER dans `<head>`, avant même le CSS,
  sur les 14 pages du site (11/08/2026 avait déjà établi le principe
  "toujours tester sous 320px" — même logique ici : ce fichier doit
  s'exécuter avant que quoi que ce soit puisse s'afficher). Contient
  aussi la garde d'accès direct, une IIFE qui compare le nom de
  fichier courant à la liste des chapitres et redirige immédiatement
  vers l'accueil (`location.replace`) si le chapitre correspondant a
  `active:false` — zéro flash de contenu, puisque rien n'a encore été
  peint à ce stade du chargement de la page.
- **Où le filtre `active` s'applique** (partout où un chapitre est
  affiché ou compté) : grille de l'accueil (app.js/renderChapters),
  tiroir de menu (menu.js/buildDrawer), navigation précédent/suivant
  en bas de fiche (menu.js/renderChapterNav — masquée entièrement si
  moins de 2 chapitres actifs, pointer vers soi-même n'aurait aucun
  sens), total de la barre hebdomadaire/combat (weekly.js/
  CHAPTER_TOTALS, désormais dérivé de CHAPTERS.filter(active) plutôt
  que codé en dur), liste des erreurs fréquentes (mistakes.js), file
  de révision ciblée (revision.js), radar + grille de progression.html
  (progression-page.js + progression.js/overallMasteryPercent).
- **Où le filtre `active` NE s'applique PAS, volontairement** :
  `exportProgressPhrase`/`importProgressPhrase`/`applyChapterLevel`
  (progression.js) continuent d'utiliser `CHAPTER_STATE_KEYS` en
  entier (les 8 chapitres, jamais filtré) — la phrase encode un nombre
  FIXE de codes dans un ordre fixe ; la filtrer changerait de forme
  dès qu'un chapitre est masqué/démasqué et casserait la compatibilité
  avec une phrase déjà exportée. `performSiteReset` (menu.js) nettoie
  aussi le state hebdo de TOUS les chapitres, actifs ou non — une
  réinitialisation complète doit tout effacer, y compris un chapitre
  actuellement caché.
- `buildRadarSVG` (progression.js) rendait déjà `''` en dessous de 3
  axes (protection préexistante, pas ajoutée pour l'occasion) — donc
  avec un seul chapitre actif (PYTHON, au démarrage), le radar de
  progression.html est simplement vide plutôt que déformé. Redeviendra
  normal dès que 3 chapitres ou plus seront actifs.
- Testé (Playwright) : grille d'accueil et tiroir de menu n'affichent
  que PYTHON ; les 7 fiches inactives redirigent vers l'accueil en
  visite directe (testé une par une), zéro erreur ; la fiche PYTHON
  elle-même reste pleinement accessible et fonctionnelle ; la barre
  hebdomadaire ne compte que les 43 exercices de PYTHON ; la
  navigation précédent/suivant est bien vide sur python.html (rien
  d'autre à proposer) ; radar de progression.html vide comme prévu,
  grille de détail n'affiche que PYTHON, % de maîtrise globale basé
  uniquement sur PYTHON (pas de zéros fantômes des 7 chapitres
  masqués qui feraient chuter artificiellement la moyenne).
- Pour débloquer un chapitre plus tard : changer uniquement son
  `active` en `true` dans `chapters.js`, rien d'autre à toucher —
  c'est tout l'intérêt d'avoir centralisé la liste. La progression
  déjà éventuellement présente en localStorage pour ce chapitre (si
  Pierre avait pris de l'avance dessus avant de le masquer) réapparaît
  intacte, rien n'est jamais supprimé par le masquage lui-même.

## Lecture à voix haute des formules à leur première apparition (19/08/2026, demande explicite, discutée avant de coder)

- Demande : quand un symbole mathématique apparaît pour la première
  fois dans une fiche, expliquer comment TOUTE LA PHRASE se lit à voix
  haute en français (pas juste le nom du symbole isolé) — précisé
  explicitement après question : "la phrase entière... mais juste la
  première fois... si le même symbole revient par la suite on répète
  pas".
- Pas de détection automatique du "premier symbole" : la lecture orale
  d'une formule entière ne se déduit pas fiablement du LaTeX seul (ex.
  "∀x ∈ ℝ" peut se lire "pour tout x appartenant à R" ou "quel que
  soit x réel" selon le contexte) — décision éditoriale manuelle, au
  moment d'écrire/relire le contenu d'une fiche. Convention documentée
  en tête de `fiches/fiche-engine.js` : un marqueur `<span
  class="symbol-read" data-tooltip="...">ⓘ</span>` posé juste après la
  formule concernée, réutilisant le système générique d'infobulles
  (tooltips.js) plutôt qu'un nouveau mécanisme.
- **Vérifié avant d'écrire du contenu** : PYTHON (seul chapitre actif,
  voir plus haut) n'a en réalité aucun symbole mathématique de ce
  genre à annoter — ses `%`/`×`/`↔`/`→` sont soit l'opérateur modulo
  Python (déjà expliqué en ligne dans le texte lui-même), soit des
  flèches structurelles de renvoi vers un autre chapitre
  (`.cours-crosslink`, existant, ne pas confondre avec ce nouveau
  système). Les vrais candidats (∈, ∀, ∃, ⊂, ⇒...) sont dans les
  chapitres encore masqués (LOGIQUE, ALGÈBRE...) — rien à retrofiter
  sur PYTHON pour l'instant. Le mécanisme est prêt, le contenu
  s'ajoutera fiche par fiche à mesure que les chapitres seront
  réactivés et que leur contenu symbolique réel sera sous les yeux.
- **Bug latent trouvé et corrigé en construisant ce mécanisme** :
  `tooltips.js` posait ses écouteurs une seule fois au chargement de
  la page, sur un instantané figé de `document.querySelectorAll(
  '[data-tooltip]')` — une zone ajoutée APRÈS coup (ex. un marqueur
  `.symbol-read` sur la page 2+ d'une fiche paginée,
  fiche-engine.js/renderPage reconstruit le contenu à chaque
  changement de page) ne recevait jamais ses écouteurs, donc jamais
  cliquable. Corrigé à la racine par délégation sur `document`
  (`e.target.closest('[data-tooltip]')` au moment du clic/toucher,
  plutôt qu'un binding par zone à l'avance) — corrige aussi tout futur
  cas similaire, pas seulement celui-ci. Testé : une zone ajoutée
  dynamiquement en JS après le chargement fonctionne immédiatement,
  sans rien de spécial à faire ; les deux tooltips existants (dragon,
  barre hebdomadaire) inchangés après le refactor.
- `#infoTooltip` élargi de 220px à `min(260px, calc(100vw - 24px))` :
  les lectures orales sont des phrases complètes, plus longues que les
  courtes phrases d'origine (dragon, barre hebdo) — plafond
  `calc(100vw - 24px)` en plus, même leçon que la bulle de l'oiseau
  (jamais de largeur fixe qui peut déborder sous ~280px d'écran).

## Trois retouches rapides sur les fiches et les réglages (19/08/2026, demandes explicites)

- **Badge d'équipement masqué à 0% de progression hebdo** :
  `.fiche-piece-block` (nom + pièce + libellé "ÉQUIPEMENT GAGNÉ CETTE
  SEMAINE", en haut de chaque fiche) ne s'affiche plus que dès qu'au
  moins une réponse correcte a été donnée cette semaine sur ce
  chapitre (`weeklyChapterFraction > 0`) — avant, affiché même à 0%
  (juste un nom + un cadre vide, comportement délibéré à l'origine du
  11/08/2026, mais jugé confus). `hidden` (pas opacity/visibility) sur
  le bloc entier pour que l'espace se referme et que les exercices
  remontent, comme demandé explicitement — `renderFichePieceBadge()`
  (fiche-engine.js) pose l'attribut avant tout le reste, sort tôt si
  la fraction est nulle.
- **Seuil de disparition de l'indice "cliquer un carré" corrigé** :
  `EXO_HINT_DISMISS_THRESHOLD` (fiche-engine.js) était à 10, alors que
  la demande d'origine du 11/08/2026 disait 2 — décalage jamais
  remarqué jusqu'à ce que Pierre le signale de nouveau. Repassé à 2
  (compteur global de clics sur un carré, peu importe le chapitre ou
  qu'il s'agisse du même carré deux fois).
- **Musique de fond + % de progression dans le tiroir de menu absents
  sur 4 pages** : `music.js` n'était chargé que sur les fiches, la
  page de révision et l'accueil (limite documentée à l'origine, pas un
  bug) — Pierre a explicitement demandé que la musique, une fois
  activée, joue partout, "spécialement dans les réglages" (impossible
  de vérifier que le réglage marchait sans changer de page). Ajouté à
  changelog.html/mistakes.html/notation.html/progression.html (+
  `weekly.js`, sa dépendance pour le niveau via le combat hebdo, sur
  les 3 premières qui ne l'avaient pas encore — progression.html
  l'avait déjà). Aucune dépendance DOM dans music.js (vérifié), donc
  rien à craindre sur des pages sans scène de combat.
  Au passage, même cause racine trouvée pour un symptôme signalé au
  même moment : le % à côté du nom d'un chapitre dans le tiroir de
  menu restait vide sur ces mêmes 4 pages, faute de `CHAPTER_TOTALS`
  (weekly.js) pour connaître le total de questions. Corrigé plus
  proprement plutôt que par le même ajout de script : `chapterCompletedPercent`
  (menu.js) lit maintenant le total directement dans `CHAPTERS`
  (chapters.js, chargé sur les 14 pages depuis la v144) — n'a plus
  besoin de weekly.js du tout pour ça, corrige la cause plutôt que de
  rajouter une dépendance de plus.

## Contenu de fiche extrait d'une vraie feuille de TD (08/09/2026, demande explicite)

- Nouvelle année universitaire de Pierre (il redouble sa L1) : au lieu
  d'écrire du contenu de mémoire, méthode adoptée pour CE genre de
  demande — aller chercher le vrai sujet de TD (énoncé + corrigé) sur
  le Drive partagé, l'utiliser comme source, puis écrire le cours et
  les questions à partir de ce qui y est réellement écrit. Ne PAS
  recopier le PDF tel quel : la feuille de TD ne donne que des titres
  de règles ("— Partie conjuguée.", sans la formule) — le texte de
  cours et les questions sont rédigés à partir de ces titres, en
  connaissance mathématique standard, pas extraits mot pour mot.
- Première application : §1 de CALCULUS (« Fractions, coefficients
  binomiaux, puissances et radicaux »), à partir de « Séance 1_
  Calculus_2026_2027_coef binomiaux.pdf » (énoncé) et « TD1
  correction.pdf » (corrigé), dossier `TD1` du Drive de Pierre. Les 16
  exercices de la feuille ne sont pas repris un par un dans le QCM
  (ce sont des calculs longs à la main, pas des QCM) — seulement les
  RÈGLES qu'ils mobilisent, une question de cours par règle (cas
  général), plus une question de cas particulier pour les points
  identifiés comme les plus piégeux par Pierre : quantité conjuguée
  (rationaliser un dénominateur avec des racines), puissances
  fractionnaires (\(x^{1/n} = \sqrt[n]{x}\)), et le piège de signe de
  l'exercice 14 de la feuille ("Attention, piège !", \(A^2>0\)
  n'implique pas \(A>0\)). Résultat : section passée de 3 à 19
  exercices, total de la fiche 27 → 43 (`chapters.js`, seul endroit à
  mettre à jour — les autres exercices du fichier, séances 2 à 8,
  inchangés, juste renumérotés en conséquence).
- Chapitre CALCULUS reste `active:false` (pas encore donné cette
  année, voir plus haut) — contenu préparé à l'avance, testé
  localement en bousculant temporairement `active` à `true` puis
  remis à `false` avant de livrer (jamais poussé activé : le
  déblocage reste une décision explicite de Pierre, chapitre par
  chapitre, au moment annoncé par les profs).
- Reste à faire, prochaine session sur ce sujet (mentionné par Pierre,
  pas encore traité) : même traitement pour le chapitre ALGÈBRE à
  partir de `algebre_lineaire1.pdf` (dossier `Math` du Drive,
  "Algèbre linéaire 1", L1 mathématiques, Pascal Ortiz, INU
  Champollion) — un vrai polycopié de cours complet (I. Nombres
  complexes, II. Polynômes, III. Espaces vectoriels, + annexes
  binôme de Newton et pivot de Gauss), largement plus long que la
  feuille de TD de Calculus. Vu la taille, prévoir de le traiter par
  sous-partie plutôt qu'en un seul passage — au minimum un chapitre
  (I. Nombres complexes) à la fois, avec au moins une question de
  cours par paragraphe comme demandé explicitement par Pierre, pas
  tout le polycopié d'un coup.

## Explication de la mauvaise réponse choisie, pas juste la bonne (21/09/2026, demande explicite)

- Demande (formulation garbled mais claire sur le fond) : « il faut
  expliquer pourquoi les réponses fausses sont fausses si on les
  choisit, qu'on comprenne et ne recommence pas » — le feedback
  d'erreur existant (`ex.explain`, fiche-engine.js) justifiait déjà la
  BONNE réponse en général, mais jamais pourquoi le choix PRÉCIS fait
  par l'élève était faux (ex. confondre la règle du produit et celle
  du quotient sur les puissances — deux erreurs différentes, une seule
  explication générique pour les deux).
- Nouveau champ optionnel par exercice, `wrongExplain` : objet indexé
  par la position d'ORIGINE de l'option dans `options` (même index que
  `correctIndex`, PAS l'ordre mélangé à l'affichage — voir
  `shuffledIndices`, fiche-engine.js) donnant une explication courte et
  SPÉCIFIQUE à ce choix précis. `wrongAnswerExplainLine()` (nouvelle
  fonction, fiche-engine.js) l'utilise à la place de `explain` si elle
  existe pour l'option choisie, sinon retombe sur `explain` comme
  avant — rétro-compatible, aucun exercice existant cassé. Branchée
  aux deux endroits qui affichaient déjà un `explainLine` : la réponse
  en direct (`applyFeedback`) ET le rendu au retour sur une fiche déjà
  répondue (`restoreState`, qui connaît `selectedIndex` grâce au state
  déjà sauvegardé). Convention documentée en tête de fiche-engine.js
  (même endroit que la convention `symbol-read` du 19/08/2026).
- Variante u/v (dérivation, calculus.js, 3 exercices) : `wrongExplainUv`
  séparé, repris par `applyNotationPreference` comme les autres champs
  Uv — texte identique au fond, juste reformulé avec u/v au lieu de f/g.
- **Contenu rédigé pour les deux chapitres ACTIFS en entier** (pas un
  chantier "engine only" laissé vide) : les 51 exercices de CALCULUS et
  les 38 d'ALGÈBRE ont chacun une explication par option fausse (2 par
  exercice, questions à 3 réponses) — 178 explications au total, une
  par erreur/confusion représentée par chaque distracteur (erreur de
  signe, règle confondue avec une autre, cas particulier oublié...),
  jamais une reformulation générique du type "ce n'est pas la bonne
  réponse". Les autres chapitres (`active:false`) n'ont pas encore ce
  contenu — `explain` générique reste affiché pour eux en attendant,
  comportement inchangé, à compléter chapitre par chapitre au moment
  de leur activation (même méthode que le reste du contenu).
- **Un cas particulier noté explicitement en tête d'algebre.js** :
  ALGÈBRE ex12 (« \\(\\text{Re}(kz)\\) pour \\(k\\) réel ») a une option
  fausse, \\(\\text{Re}(k)\\times\\text{Re}(z)\\), qui coïncide
  NUMÉRIQUEMENT avec la bonne réponse dans ce cas précis (puisque
  \\(k\\) est réel, \\(\\text{Re}(k)=k\\)) — remarqué en écrivant le
  wrongExplain, pas une nouveauté introduite par ce chantier (l'énoncé
  existant depuis le 08/09/2026 a ce défaut latent). Plutôt que
  d'affirmer une contre-vérité mathématique ("cette option est
  fausse"), le texte explique en quoi cette formulation induit en
  erreur (elle suggère à tort une règle générale valable même pour un
  \\(k\\) complexe, ce qui serait faux) sans jamais dire que la valeur
  numérique obtenue est incorrecte ici. Pas retouché plus loin (changer
  `options`/`correctIndex` d'un exercice déjà actif est plus risqué
  pour la progression déjà enregistrée que documenter la nuance) — à
  signaler à Pierre si l'occasion se présente.
- Testé (Playwright) : réponse en direct sur une option fausse précise
  → explication spécifique affichée (vérifié KaTeX inclus, ex. avec
  une formule dans le texte de l'explication) ; réponse correcte →
  toujours "✓ BRAVO !" sans changement ; retour sur une fiche déjà
  répondue (rechargement de page) → `restoreState` affiche la même
  explication spécifique via `selectedIndex` sauvegardé ; fallback
  vérifié directement sur un exercice sans `wrongExplain` (donne bien
  `explain`) ; zéro débordement à 320/390px ; zéro erreur console.

## Barre hebdomadaire pas remise à zéro le lundi (21/09/2026, bug signalé capture à l'appui)

- Signalé (capture à l'appui) : barre hebdomadaire encore à 56%, cartes
  CALCULUS (20/51) et ALGÈBRE (30/38) inchangées, alors qu'on est
  lundi. Les deux chiffres par carte sont en réalité la progression
  VIE ENTIÈRE (jamais remise à zéro par design, voir plus haut "État
  hebdo vs état vie entière") — pas un bug. La vraie anomalie est
  uniquement la barre hebdomadaire (56%, devrait être 0%).
- Cause trouvée en lisant weekly.js : `ensureWeekCurrent()` (le check
  "est-on encore dans la même semaine calendaire que la dernière fois
  vue") ne tournait QUE sur `DOMContentLoaded`, comme tous les rendus
  qui en dépendent (`renderWeeklyScore` ici, mais aussi `renderKnight`/
  `renderWeekDragon`/`syncBattleOutcome`/`renderChapters` ailleurs). Si
  l'appli reste ouverte sans être rechargée à cheval sur le passage de
  minuit lundi (cas normal en PWA "ajoutée à l'écran d'accueil", faite
  pour rester ouverte), rien ne redéclenche jamais ce check tant que la
  page n'est pas complètement rechargée — même symptôme de fond que le
  bug déjà rencontré et corrigé sur `mistakes.js` (liste des erreurs
  figée sur un onglet resté en arrière-plan), pas reconnu comme le même
  problème avant de relire ce fichier.
- Corrigé en reprenant EXACTEMENT la même technique que `mistakes.js` :
  nouvelle fonction `refreshWeeklyState()` (weekly.js), qui regroupe
  `ensureWeekCurrent`/`ensureSundayOutcomeShown`/`renderWeeklyScore`
  PLUS les rendus dépendants d'autres fichiers (`renderChapters` sur
  app.js, `renderKnight`/`alignKnightFeet` sur knight.js/scene.js,
  `renderWeekDragon` sur scene.js, `syncBattleOutcome` sur victory.js —
  chacun exposé sur `window` pour l'occasion, appelé derrière une
  vérification d'existence donc sans effet sur les pages qui ne les
  chargent pas). Appelée sur `DOMContentLoaded` comme avant, MAIS
  aussi sur `pageshow` (retour arrière/bfcache) et `visibilitychange`
  dès que l'onglet redevient visible (PWA rouverte sans avoir jamais
  été fermée) — donc réévaluée à chaque fois qu'on revient sur la page,
  pas seulement au tout premier chargement.
- Testé (Playwright) : seedé un `l1maths_weekly_meta` de la semaine
  PRÉCÉDENTE avec une vraie progression hebdo (calculus/algebre à
  100%), forcé l'affichage de la barre à une valeur périmée (56%/77%)
  SANS recharger la page, puis déclenché `visibilitychange`/`pageshow`
  synthétiques — confirmé que `weekStart` se met à jour, que la
  progression hebdo est bien vidée, que la barre revient à 0%, et que
  l'écran de victoire (déclenché par la vraie résolution du combat de
  la semaine précédente, 100% > seuil) s'affiche correctement sans
  rechargement. Zéro débordement à 320/390px, zéro erreur console
  imputable au correctif.

## Écran de victoire/défaite : équipement invisible + épée mal placée (21/09/2026, bug signalé capture à l'appui)

- Signalé sur l'écran "VICTOIRE !" (capture à l'appui) : "les
  équipements sont pas visibles sur le chevalier et l'épée doit être
  dans la main droite". Deux causes distinctes trouvées en lisant
  victory.js/knight.js :
  1. `renderVictoryScene()`/`renderDefeatScene()` écrivaient juste
     `KNIGHT_GIRL_SVG` (silhouette nue) dans `#victoryKnight`/
     `#defeatKnight` — jamais l'équipement. La scène de combat
     habituelle (`#knightZone`) sépare depuis toujours la silhouette
     de base (`.knight-girl`) de la surimpression des pièces
     (`.knight-figure`, remplie par `renderKnight()`/knight.js), mais
     les scènes de victoire/défaite n'avaient jamais cette 2e couche.
  2. L'épée de la scène de victoire (`#victorySword`, SWORD_SVG) était
     un élément à part, positionné en CSS PRÈS DU DRAGON (`.victory-
     sword{left:38%}`, proche de `.victory-dragon{left:34%}`) pour
     représenter "l'épée plantée sur le dragon vaincu" — mais une fois
     pivotée (58deg) elle traversait visuellement tout le buste du
     chevalier, donnant l'impression trompeuse d'une épée mal tenue.
- Corrigé en donnant à `#victoryKnight`/`#defeatKnight` la MÊME
  structure imbriquée que `#knightZone` (`.knight-girl` + `.knight-
  figure`, index.html) et en extrayant de `renderKnight()` une
  fonction réutilisable `knightPiecesOverlayHTML()` (knight.js) qui
  construit le HTML des pièces sans toucher au DOM — appelée
  maintenant aussi par victory.js pour remplir `#victoryKnightFigure`/
  `#defeatKnightFigure`. Retiré `#victorySword` : à la place, une
  nouvelle fonction `knightTrophySwordHTML()` place une épée-trophée
  (SWORD_SVG, PAS KNIGHT_EPEE_SVG — objet narratif fixe, pas une pièce
  d'équipement) exactement à l'emplacement/la rotation déjà utilisés
  pour la pièce d'équipement PYTHON (`KNIGHT_GIRL_OVERLAY.python`/
  `KNIGHT_HELD_ROTATION.python`) — cohérent avec "la main droite"
  utilisée partout ailleurs sur le site, et TOUJOURS visible (pas liée
  à la progression du chapitre PYTHON, actuellement masqué).
- Épée-trophée en couleur blanche (`--fg`, nouvelle classe `.victory-
  sword-held`) plutôt que gris/argent (`.knight-piece-wrap`, réservée
  aux vraies pièces d'armure) — c'est une lame brandie, pas du métal
  porté sur le corps.
- Défaite : équipement affiché aussi (même correctif), MAIS pas
  d'épée-trophée — le chevalier est au sol, terrassé, ça n'aurait pas
  de sens narratif qu'il brandisse encore son épée.
- Testé (Playwright, captures) : avec CALCULUS à 100% hebdo, les
  gantelets apparaissent bien sur le chevalier de victoire (avant :
  silhouette nue) ; l'épée-trophée est visible dans la main droite,
  au même endroit que la pièce python sur la scène de combat normale ;
  scène de défaite affiche aussi l'équipement, sans épée ; bouton
  CONTINUER (dismiss) toujours fonctionnel après la restructuration du
  DOM ; zéro débordement à 320/390px.

## CALCULUS §2 (trinôme) étoffée depuis un vrai TD + rebase sur v153 (15/09/2026)

- Demande explicite, fichiers envoyés en pièce jointe directement dans
  le chat (pas via Drive cette fois) : « TD_02_Trinôme.pdf » (énoncé,
  Séance 2, mêmes auteurs M. Leroux/M. Pascaud que Séance 1) et son
  corrigé. Contrairement à la feuille de Séance 1, celle-ci donne ses
  « Éléments de cours » sous forme de règles COMPLÈTES, pas seulement
  des titres — travail plus direct, presque pas de reformulation à
  partir de connaissance générale nécessaire.
- §2 passée de 3 à 11 questions : 3 déjà couvertes (discriminant,
  somme/produit, forme factorisée) laissées telles quelles (mêmes
  `id` ex20/ex21/ex22, jamais renommées), 6 nouvelles règles ajoutées
  (carré de réel toujours \(\geq0\)/faux pour \(\mathbb{C}\),
  \(x^2=y^2\Leftrightarrow x=\pm y\), factoriser/racine évidente AVANT
  \(\Delta\), forme canonique, définition d'une racine), 2 questions
  de cas particulier à partir du corrigé (piège \(A^4=B^2\Rightarrow
  A=\pm B\), TD Exercice 7 ; reconnaissance de \(A^2-B^2\) dans un
  calcul de \(\Delta\), TD Exercice 11).
- **Réflexe de numérotation à garder** : les 8 nouvelles questions ont
  reçu des `id` `ex44`-`ex51` (à la suite du dernier id existant du
  fichier, 43), PAS `ex23`-`ex30` en décalant tout ce qui suit — décaler
  les `id` des exercices déjà existants (explog, derivation, trigo...)
  aurait désynchronisé silencieusement la progression déjà enregistrée
  par Pierre en localStorage (`l1maths_progress`/mistakes), puisque
  CALCULUS est actif depuis le 08/09/2026 et peut déjà avoir de vraies
  réponses stockées. Les nouvelles questions sont insérées dans le
  tableau juste après ex21 (regroupement visuel avec les autres
  questions de §2), mais leur `id` n'a aucun rapport avec leur position
  — seul `section: 'trinome'` compte pour le regroupement à l'affichage
  (`EXERCISES.filter(e => e.section === sec.id)`, pas l'ordre du
  tableau). Le numéro affiché "EXERCICE i/N" décale pour les sections
  suivantes (position dans le tableau), mais ça n'affecte qu'un
  compteur, jamais une donnée stockée.
- **Rebase découvert en cours de route** : au moment de shipper,
  `origin/main` avait déjà avancé à v153 (une AUTRE session Claude,
  le 13/09/2026, avait retiré les liens vers les autres sites du menu)
  — mon travail local partait encore de v152. `git stash` du travail
  en cours, `git merge --ff-only origin/main`, puis `git stash pop`
  (fusion automatique propre, aucun conflit — v153 ne touchait pas
  `fiches/calculus.js` ni `chapters.js`) avant de reprendre le ship
  normalement (version 154, pas 153, déjà prise). Réflexe à généraliser
  : toujours `git fetch`/comparer avec `origin/main` avant de bumper la
  version, ce projet évolue aussi via d'autres sessions.

## ANALYSE étoffée : Suites et Séries numériques (09/09/2026, demande explicite « dossier math analyse y'a 4 feuilles à ajouter et mettre à jour »)

- Nouvelle session (09/09/2026). Demande initiale ambiguë : Pierre
  parlait d'un dossier `Math/Analyse` sur le Drive — trouvé (créé le
  jour même), mais VIDE. Signalé à Pierre, qui a répondu juste
  « Regarde » — les 4 fichiers réels n'étaient pas dans ce dossier
  mais partagés directement par Gaël (gaelboury@gmail.com, le tuteur
  de Pierre, déjà croisé comme source d'autres PDF type « Algèbre -
  Bases PEMDAS »/« Algèbre - Bases small ») : « Analyse - Suites
  small.pdf », « Analyse - Séries fiche mémo.pdf », « Analyse - Suites
  récurrence échelle.pdf », « Analyse - Suites récurrence - Pour
  l'hérédité.pdf ». Recherche par titre (`title contains 'Analyse'`)
  plutôt que par dossier pour les retrouver. **Réflexe à garder** :
  quand une recherche par dossier ne donne rien, chercher aussi par
  titre/mot-clé avant de conclure que le contenu n'existe pas — le
  dossier mentionné par Pierre n'est pas toujours le bon conteneur.
- Qualité très inégale des 4 sources : 3 sont des scans manuscrits à
  l'OCR fortement dégradé (illisibles en l'état, juste utilisés pour
  confirmer les notions attendues — suites majorées/minorées/bornées,
  suites adjacentes, point fixe, méthode de l'hérédité). La 4e
  (« Séries fiche mémo », Université Claude Bernard Lyon 1) est une
  vraie fiche mémo propre, 17 théorèmes + 2 définitions numérotés sur
  la convergence des suites et séries — utilisée comme source
  structurée principale, même logique que le mémento d'ALGÈBRE
  chapitre I (un théorème numéroté = une question de cours).
- §8 (SUITES, 11 questions) et §9 (SÉRIES NUMÉRIQUES, 10 questions)
  ajoutées à `fiches/analyse.js`, qui ne couvrait jusque-là que
  limites/continuité/dérivation/fonctions usuelles/DL/intégration/
  primitives (écrit de mémoire, avant la méthode "extraire d'un vrai
  document" adoptée le 08/09/2026 pour CALCULUS/ALGÈBRE) — total de
  la fiche 21 → 42 (`chapters.js` + `fiches/analyse.html`, comme
  d'habitude). Récurrence (la TECHNIQUE de preuve — initialisation/
  hérédité) déjà couverte dans LOGIQUE §recurrence, vérifié avant
  d'écrire pour ne pas dupliquer : seuls les théorèmes propres aux
  suites/séries (convergence monotone, géométrique, gendarmes,
  suites adjacentes, o/∼, séries géométriques/Riemann/alternées,
  d'Alembert/Cauchy...) sont repris ici.
- 2 questions « cas particulier »/piège ajoutées sur les points
  identifiés comme les plus piégeux dans le mémento lui-même :
  \\(\\rho=1\\) pour une série géométrique (converge pour une SUITE,
  diverge pour une SÉRIE — contraste explicite) et \\(L=1\\) dans la
  règle de d'Alembert (cas indéterminé, exemple des séries de Riemann
  \\(\\sum 1/n\\) vs \\(\\sum 1/n^2\\)) — même format que les questions
  de cas particulier de CALCULUS/ALGÈBRE.
- Chapitre ANALYSE laissé `active:false` (pas encore donné cette
  année) — testé localement en bousculant temporairement `active` à
  `true` (42 questions/9 sections rendues, 9 titres de section
  confirmés dans l'ordre, KaTeX sans erreur y compris les notations
  \\(o(v_n)\\)/\\(\\sim\\)/\\(\\sqrt[n]{u_n}\\), zéro débordement à
  320/390px en mode page ET continu, interaction/validation vérifiée
  sur la question du piège \\(L=1\\)), puis remis à `false` avant de
  livrer — même méthode que CALCULUS et ALGÈBRE.

## PYTHON masqué de nouveau (08/09/2026, demande explicite « Cache python »)

- Juste après avoir débloqué CALCULUS/ALGÈBRE (voir juste en dessous),
  Pierre redemande de masquer PYTHON — `active: false` dans
  `chapters.js`, retiré d'`ACTIVE_CHAPTER_IDS` (sw.js). Aucune raison
  donnée, pas demandé — pas la peine de deviner (probablement plus au
  programme du moment, à débloquer de nouveau sur demande explicite le
  jour venu). Comme pour tout masquage : la progression déjà faite sur
  PYTHON reste intacte en localStorage, rien n'est supprimé, elle
  réapparaîtra telle quelle dès que `active` repasse à `true`.
  Vérifié (Playwright) : grille et tiroir n'affichent plus que
  CALCULUS/ALGÈBRE, `fiches/python.html` redirige de nouveau vers
  l'accueil même en accès direct, navigation précédent/suivant sur
  calculus.html ne boucle plus qu'entre CALCULUS et ALGÈBRE, et la
  progression déjà présente pour PYTHON n'est pas effacée par le
  masquage.

## CALCULUS et ALGÈBRE débloqués + nouveau rythme d'ajout de contenu (08/09/2026, demande explicite)

- Pierre a confirmé que les profs ont bien donné les documents déjà
  utilisés pour rédiger CALCULUS §1 (v147) et ALGÈBRE chapitre I
  (v148) — les deux chapitres passent donc `active: true` dans
  `chapters.js` (et `ACTIVE_CHAPTER_IDS` dans `sw.js`, pour rester
  synchronisé avec le précache hors-ligne, voir plus haut). Avant de
  livrer, revérifié sur le Drive que les fichiers sources
  (`algebre_lineaire1.pdf`, « Séance 1_Calculus_2026_2027_coef
  binomiaux.pdf », « TD1 correction.pdf ») n'avaient pas changé depuis
  leur traitement — mêmes horodatages, rien à retraiter.
- **Changement de méthode pour la suite de l'année, demande explicite
  de Pierre** : jusqu'ici, le contenu d'un chapitre était préparé à
  partir d'un document qui couvre TOUTE l'année (ex. le polycopié
  `algebre_lineaire1.pdf`, qui contient déjà les 3 chapitres + 2
  annexes) — "fonctionnel mais un gros morceau". À partir de
  maintenant, Pierre fournira les documents AU FUR ET À MESURE, au
  rythme réel où les profs les donnent (pas plus vite) — donc le
  contenu des fiches sera étoffé PROGRESSIVEMENT, section par section
  ou TD par TD, plutôt que par gros blocs préparés à l'avance. Pierre
  a explicitement anticipé que certains documents déjà fournis
  pourraient être révisés/remplacés plus tard dans l'année (d'autres
  non) — réflexe à garder : au moment de traiter un nouveau document
  pour un chapitre déjà partiellement actif, vérifier s'il s'agit
  d'un AJOUT (nouvelle section/TD) ou d'une VERSION RÉVISÉE d'un
  document déjà traité (comparer date de modification Drive + contenu
  avant de retravailler).
- Chapitres II (Polynômes) et III (Espaces vectoriels)
  d'`algebre_lineaire1.pdf` restent non traités pour l'instant, malgré
  leur présence dans le même PDF déjà entièrement disponible — cohérent
  avec le nouveau rythme ci-dessus : ne pas les préparer à l'avance
  seulement parce que le texte source les contient déjà, attendre que
  Pierre les redemande (probablement quand les profs les donneront
  réellement, séance par séance).

## Optimisations issues d'un audit qualité (08/09/2026, feu vert explicite de Pierre)

- Audit demandé par Pierre (licence-math + fiche-de-math-gael) : pas de
  bug trouvé, mais deux pistes d'optimisation sûres identifiées côté
  licence-math, appliquées après son "Fait" (feu vert explicite).
- **`creature-svgs.js` retiré des 8 pages de fiches** (gardé sur
  index.html) : ses constantes (`BIRD_SVG`, `SKULL_SMALL_SVG`...) ne
  sont utilisées que dans des chemins de code déjà protégés par
  `if(!zone) return` / `if(lossesEl)` dans `creature.js`/`weekly.js` —
  sur une fiche, `#creatureZone`/`#creatureLosses` n'existent pas, donc
  ces constantes n'étaient jamais lues. Vérifié avant retrait (grep
  exhaustif de tous les appelants) que `creature.js` lui-même DOIT
  rester chargé sur les fiches — `fiche-engine.js` appelle
  `window.decrementLateness()` à la première bonne réponse, donc l'état
  de l'oiseau doit pouvoir avancer même sans afficher l'oiseau. Seul le
  fichier de dessins (40 Ko) est concerné, pas la logique d'état.
- **Le service worker ne précharge plus que le(s) chapitre(s) actif(s)**
  (`ACTIVE_CHAPTER_IDS`, sw.js) au lieu des 8 systématiquement — les
  chapitres masqués sont de toute façon bloqués en accès direct par la
  garde de chapters.js (voir plus haut), les précharger ne servait qu'à
  gonfler le tout premier téléchargement (mesuré : ~1,4 Mo avant, 59
  entrées/nettement moins après, avec un seul chapitre actif). Table
  `CHAPTER_FICHE_FILES` dans sw.js : PAS un `importScripts('chapters.js')`
  (chapters.js contient une garde qui utilise `window`, absent dans un
  service worker — planterait l'installation), donc une copie séparée,
  délibérément commentée comme telle, à tenir synchronisée avec
  `CHAPTERS.filter(active)` à chaque activation/désactivation de
  chapitre. **`scripts/check-versions.sh` vérifie maintenant aussi
  cette synchronisation** (compare `ACTIVE_CHAPTER_IDS` de sw.js aux
  ids `active: true` de chapters.js) — un oubli lors d'une future
  activation de chapitre fera échouer le script, comme un `?v=`
  désynchronisé.
- Conséquence acceptée, testée et documentée pour ne pas être reprise
  comme un bug plus tard : un chapitre masqué n'est plus précaché, donc
  taper son URL directement EN ÉTANT DÉJÀ HORS-LIGNE peut échouer
  (erreur réseau native au lieu d'un redirect propre vers l'accueil) —
  alors qu'avant, il était précaché "gratuitement" avec les autres et
  la redirection fonctionnait même hors-ligne. Accepté car ce chemin
  n'est de toute façon jamais exposé par l'interface (aucun lien nulle
  part) : seul un favori/lien tapé à la main y mène, et seulement
  hors-ligne — un cas marginal contre un vrai gain sur CHAQUE premier
  chargement. Testé (Playwright) : le chapitre actif fonctionne
  intégralement hors-ligne (page + score + KaTeX), le cache ne contient
  plus aucune entrée des chapitres masqués, les 8 fiches se chargent
  sans erreur console. Note technique : dans cet environnement de dev,
  ni `context.setOffline()` ni `context.route()` de Playwright
  n'interceptent de façon fiable les requêtes émises depuis le service
  worker lui-même (`fetch()` interne au SW) — seule l'inspection
  directe de `caches.match()`/`caches.keys()` donne un résultat de
  confiance pour vérifier ce qui est réellement précaché ; à refaire de
  la même façon si ce point doit être revérifié un jour.

## Chapitre I d'ALGÈBRE (nombres complexes) rédigé à partir du polycopié (08/09/2026)

- Suite immédiate du chantier CALCULUS ci-dessus, même session. Source :
  chapitre I ("Nombres complexes") de `algebre_lineaire1.pdf`, et plus
  précisément sa section 5 « Résultats à connaître, mémento des
  formules » — choix de s'appuyer sur le mémento plutôt que sur
  l'exposé détaillé du chapitre, parce qu'il EST déjà le condensé
  section par section dont a besoin un QCM, alors que le sommaire du
  chapitre mélange définition et forme algébrique en une seule
  section. `fiches/algebre.js` passe de 12 à **38 exercices**, de 4 à
  **6 sections** (mêmes noms que le mémento : formules générales /
  forme algébrique / conjugaison / module / forme trigo-expo /
  racines & équations) — au moins une question de cours par
  paragraphe du mémento, comme demandé explicitement. `chapters.js`
  (`algebre.total`) et `fiches/algebre.html` (`SCORE : 0/38`) mis à
  jour en conséquence.
- Chapitres II (Polynômes) et III (Espaces vectoriels) du même
  document, plus les annexes (binôme de Newton, pivot de Gauss),
  **toujours pas traités** — explicitement prévu pour une prochaine
  session sur ce sujet, un chapitre à la fois comme pour celui-ci, pas
  demandé de le faire d'un coup.
- Chapitre ALGÈBRE laissé `active:false` (pas encore donné cette
  année) — testé localement en bousculant temporairement `active` à
  `true` (38 exercices/6 sections rendus, KaTeX correct y compris les
  formules les plus chargées du chapitre — \(\mathbb{C}\), fractions,
  \(\overline{z}\), \(\varrho e^{i\theta}\) — zéro erreur console
  imputable au contenu), puis remis à `false` avant de livrer, comme
  pour CALCULUS.

## Grosse compilation autonome : LOGIQUE/ANALYSE/PYTHON débloqués + contenu étoffé (21/10/2026, demande explicite, faite de nuit en autonomie)

- Demande d'origine (vocal, retranscrit approximativement) : les cours
  de CALCULUS/ALGÈBRE/ANALYSE/PYTHON/LOGIQUE ont tous avancé depuis la
  rentrée — compiler tous les exercices/TD/bonnes pratiques/cours
  disponibles (Drive ET « discussions Claude »), savoir où en est
  chaque cours exactement, et refaire les fiches avec des questions
  VRAIMENT ciblées sur les micro-détails à connaître par cœur, plus
  des questions de méthode/bonnes pratiques tirées des TD — en
  autonomie pendant la nuit, pour un retour le lendemain matin.
- **Limite d'accès signalée, importante pour la suite** : « les
  discussions Claude » dont parle Pierre sont des conversations
  ouvertes sur claude.ai (web), PAS accessibles depuis cette session
  (aucun outil de lecture de l'historique claude.ai d'un autre compte/
  conversation). Tout le contenu de cette session a donc été construit
  uniquement à partir du Drive (PDF de cours/TD/corrections, photos
  prises en classe, et la propre note Google Doc de Pierre « Formules
  à réviser (L1 Maths) — avec ensembles » utilisée comme proxy pour
  LOGIQUE §PGCD en l'absence de tout autre document couvrant ce point).
  Si Pierre veut que le contenu de ces discussions claude.ai soit
  intégré un jour, il faudra qu'il en partage un lien/export — à ne
  pas supposer déjà fait.
- Clarifications obtenues avant de lancer le travail (questions posées
  explicitement, comme demandé) : les 14 photos/1 capture uploadées le
  jour même sont bien du contenu de cours/TD à exploiter ; profondeur
  ANALYSE/LOGIQUE = aussi exhaustif que possible, même méthode que
  CALCULUS/ALGÈBRE (une question par règle/théorème + pièges tirés des
  TD/corrections), sans point d'arrêt artificiel.
- Précisions arrivées en cours de route (messages suivants de Pierre,
  pas prévues au départ) :
  - PYTHON ne se limite pas à la réactivation telle quelle : le cours
    couvre maintenant aussi les boucles imbriquées (en plus de while
    et des fonctions, déjà couverts) — contenu à ajouter, pas juste
    débloquer.
  - Questions à rendre **particulièrement détaillées** ("qu'il n'y ait
    rien qui m'échappe"), et terminer chaque bloc de sections par une
    petite **synthèse/compilation** de questions plus complexes qui
    COMBINENT plusieurs techniques déjà vues — nouvelle convention de
    contenu, appliquée pour l'instant seulement au nouveau bloc
    préliminaire d'ANALYSE (`synthese-prelim`, 6 questions) : pas une
    reprise rétroactive des sections déjà existantes, juste le
    standard à suivre pour tout nouveau contenu à partir de maintenant.
  - Pierre a partagé sa copie réelle du premier contrôle d'ALGÈBRE
    linéaire 1 (9,75/20, annotation du correcteur : « Très bien dans
    l'ensemble. Ce qu'il manque : de la rapidité certainement et de la
    confiance... ») — bonne compréhension/rédaction, mais trop LENT.
    Objectif qu'il a formulé : remplir un contrôle "comme on remplit
    son nom et prénom", par réflexe. Pas une demande de fonctionnalité
    précise (pas de mode chronométré demandé) — gardé comme contexte
    qui VALIDE le format QCM micro-questions déjà en place (entraîner
    le réflexe plutôt que la seule compréhension) ; à proposer
    explicitement à Pierre si l'occasion se présente, pas construit
    sans qu'il le demande.
  - Pierre a précisé que son cours le plus difficile est l'ANALYSE
    (pas l'ALGÈBRE comme dit d'abord, autocorrigé) — cohérent avec le
    traitement déjà en cours (bloc de 5 nouvelles sections + synthèse,
    le plus gros ajout de la nuit).
- **`fiches/analyse.js`** : 5 nouvelles sections insérées AVANT les 9
  sections existantes (renumérotées §1→§6 … §9→§14, texte seulement,
  aucun id/exercice déplacé) — §1 Intervalles/inégalités, §2 Partie
  entière/valeur absolue, §3 Croissances comparées, §4 Méthodes
  d'inéquations (tirées des corrigés de TD1/TD2/CC1), §5 synthèse
  (compilation combinée, cf. ci-dessus). Sources Drive : cours
  « cours analyse L1 p1-9 12 10 26 moodle.pdf » (A. CHARRON), TD1 et
  TD2 avec corrections, épreuve CC1 + sa correction. 36 nouveaux
  exercices (`ex43`-`ex84`, ids continuant après le dernier existant —
  jamais les ids existants, pour ne pas désynchroniser la progression
  déjà enregistrée). Total : 42 → **84 exercices**, 9 → **14
  sections**. `chapters.js`/`fiches/analyse.html` mis à jour
  (`total:84`), `active: true`.
- **`fiches/algebre.js`** : nouvelle section « §7 — POLYNÔMES
  (CHAPITRE II) », sourcée depuis 9 photos de tableau prises par
  Pierre en cours le jour même (pas de PDF cette fois) — équation
  fonctionnelle à racines infinies, substitution (X+3)P(X)=XP(X+1),
  formules de Viète degré 3, calcul de \(a^3+b^3+c^3\) par deux
  méthodes, division euclidienne en un point, construction d'un
  polynôme à 100 racines, cos n'est pas un polynôme (racines
  infinies). 12 nouveaux exercices (`ex39`-`ex50`). Total : 38 → **50
  exercices**, 6 → **7 sections**. Chapitres II/III du polycopié
  restent pour le reste non traités (cf. note plus haut, inchangée) —
  seule la partie Polynômes vue en photo ce jour a été ajoutée.
- **`fiches/logique.js`** : nouvelle section « §I.6 — ARITHMÉTIQUE :
  PGCD, PPCM » (pgcd×ppcm=a×b, algorithme d'Euclide, Bézout, Gauss,
  fraction irréductible, définition "premiers entre eux") — **sourcée
  depuis la propre note Drive de Pierre** (le PDF officiel
  `raisonnement_ensembles.pdf` a été vérifié par recherche de texte et
  NE couvre PAS ce sujet du tout ; le PDF de Gaël sur le même thème
  s'est révélé être un scan OCR illisible, écarté). 8 nouveaux
  exercices (`ex35`-`ex42`). Les 34 exercices déjà présents ont été
  revérifiés fidèles au sommaire officiel (aucune réécriture
  nécessaire, juste réactivation + cet ajout). Total : 34 → **42
  exercices**, 19 → **21 sections**, `active: true`.
- **`fiches/python.js`** : nouvelle section « §7 — BOUCLES
  IMBRIQUÉES » (nombre d'itérations = produit pas somme, ordre
  d'exécution, accumulateur non réinitialisé entre tours de boucle
  externe, indentation qui détermine le placement d'un print,
  `break` ne sort que de la boucle interne, technique `range(i+1,n)`
  pour les paires uniques i<j) — déclenchée par la précision de Pierre
  sur l'étendue réelle du cours. 6 nouveaux exercices (`ex44`-`ex49`).
  Total : 43 → **49 exercices**, 8 → **9 sections**, `active: true`.
- Les 36+12+8+6 = 62 nouveaux exercices de ce chantier ont tous
  `wrongExplain` (convention du 21/09/2026, v157) — PAS de retrofit
  rétroactif des exercices déjà existants dans ANALYSE/LOGIQUE (scope
  trop large pour cette nuit, à faire une autre fois sur demande
  explicite si besoin, même logique que les autres retrofits partiels
  du projet).
- `chapters.js` : `logique`/`analyse`/`python` passés à `active:true`
  (en plus d'ALGÈBRE/CALCULUS déjà actifs) — les 5 chapitres donnés à
  ce jour sont donc tous visibles. `sw.js` (`ACTIVE_CHAPTER_IDS`) mis à
  jour en même temps, comme toujours (vérifié par
  `scripts/check-versions.sh`).
- **Bug CSS trouvé et corrigé en ajoutant le contenu ANALYSE** : une
  nouvelle formule inline assez longue (la chaîne d'inclusions
  \(N\subset Z\subset D\subset Q\subset R\subset C\)) a fait déborder
  la page de 9px à 320px au lieu de se faire envelopper par
  `wrapOverflowingMath()`. Cause : `.qcm-options label` (l'item flex
  RÉEL de `.qcm-options{display:flex;flex-direction:column}`) n'avait
  pas `min-width:0` — seul son `span` enfant l'avait, insuffisant.
  Même classe de bug que `.crt > *` (voir plus haut, "Fragilité des
  positions absolues"/`min-width:auto`), juste à un niveau différent
  de l'arbre. Corrigé par la règle générale `min-width:0` sur `.qcm-
  options label` (`style.css`) plutôt qu'au cas par cas — vérifié :
  débordement 9px → 0, formule bien enveloppée dans `.math-scroll`.
- **Faux positif investigué et écarté** : un débordement de 18px sur
  LOGIQUE en mode continu à 320px, visible seulement lors du TOUT
  PREMIER rendu KaTeX-lourd de la page dans un contexte de navigateur
  neuf (42 exercices rendus d'un coup en continu, contre 6 par page en
  mode paginé) — confirmé par un test isolé qu'il disparaît tout seul
  dès que `document.fonts.ready` se résout (mécanisme déjà existant,
  `typesetMath()`/menu.js, qui rejoue `wrapOverflowingMath` une
  seconde fois après ce signal). Dans cet environnement de dev,
  Google Fonts est bloqué par la politique réseau du bac à sable —
  donc `document.fonts.ready` met plusieurs secondes à se résoudre
  (timeout réseau) avant que le deuxième passage ne corrige
  l'affichage, artefact qui n'a aucune raison de se produire en
  production avec un vrai réseau (succès ou repli rapide sur la police
  de secours). Pas un vrai bug, pas de correctif nécessaire — à
  retenir si le même symptôme ressort un jour sur ce type de contenu
  très chargé en mode continu, pour ne pas le re-diagnostiquer depuis
  zéro.
- Testé (Playwright, 320/390px × paginé/continu, les 5 chapitres) :
  zéro débordement réel une fois le point ci-dessus pris en compte,
  zéro erreur console imputable au contenu, scores/compteurs de
  carrés corrects sur les 4 fiches modifiées, accueil affiche bien les
  5 chapitres actifs, réponse (fausse puis correcte) vérifiée sur un
  nouvel exercice d'ANALYSE et un nouvel exercice d'ALGÈBRE —
  `wrongExplain`/`explain` corrects dans les deux cas.

## Nouvelle page RÉFLEXE : session chronométrée (21/10/2026, demande explicite)

- Suite immédiate de la compilation ci-dessus, même journée : retour
  de Pierre sur sa copie de contrôle d'ALGÈBRE (bonne compréhension,
  trop lent) — demande une page à part dans le menu, « les réflexes
  qui viennent des TD », chronométrée. Pas de mode de ce type avant
  (`revision.html`/« révision ciblée » existait déjà mais rejoue les
  pires scores, pas chronométré, et n'est pas dans le tiroir de menu
  — accessible seulement depuis mistakes.html/progression.html).
- **Contrainte d'architecture retrouvée (déjà documentée, menu.js/
  progression.js)** : chaque `fiches/*.js` déclare `const EXERCISES`/
  `const SECTIONS` en haut de fichier — deux fiches ne peuvent JAMAIS
  être chargées sur la même page (collision de nom), donc une page
  transverse multi-chapitres ne peut pas charger les fichiers des
  chapitres directement. `revision.js` contourne déjà ça en
  travaillant sur un instantané séparé (`l1maths_mistakes`, rempli au
  fil des vraies erreurs) plutôt que sur les données vivantes — repris
  à l'identique ici, en substituant la source : **`reflexe-data.js`**
  (nouveau fichier), un pool `REFLEX_EXERCISES` figé, COPIE (pas
  référence vivante) d'exercices déjà présents dans les fiches, avec
  un `chapterId` ajouté à chacun.
- **Sélection du pool** (« qui viennent des TD » pris au pied de la
  lettre, pas toutes les questions actives du site) : seulement les
  sections dont la source documentée est un vrai TD/corrigé/exercice
  de tableau — PAS les sections cours/mémento (même si elles aussi
  demandent de bien connaître une règle, ce n'est pas le même usage) :
  CALCULUS §1 algébrique (19) + §2 trinome (11), ANALYSE §4
  méthodes-inéquations (8) + §5 synthèse (6), ALGÈBRE §7 polynomes
  (12), LOGIQUE §I.6 arithmétique PGCD/PPCM (8). Total 64 questions,
  PYTHON absent du pool (aucune section de ce chapitre n'est
  TD-sourcée à ce jour). Extraction faite via un script Node (`vm`
  sandbox chargeant chaque fiches/*.js avec `initFiche` neutralisé en
  no-op, pour capturer `EXERCISES` sans dépendre du DOM) plutôt qu'une
  recopie manuelle — zéro risque de coquille de transcription sur les
  64 objets (statements/options/LaTeX/wrongExplain).
- Session : 12 questions tirées au hasard du pool filtré (ou moins si
  le chapitre choisi en a moins — ex. LOGIQUE seul, 8 disponibles),
  sélecteur de chapitre (« tous » ou un chapitre actif précis) sur
  l'écran de départ. Chronomètre en minutes:secondes, affiché en
  direct (mis à jour toutes les 500ms) à côté de « Question i/N »
  pendant toute la session.
- Répondre ici écrit le résultat dans la MÊME couche de state que la
  fiche d'origine (`writeExerciseResult`/`recordMistake`/
  `improveMistake`, menu.js/progression.js — même mécanisme que
  revision.js) : une bonne réponse en réflexe compte aussi pour la
  progression normale du chapitre. `wrongExplain` (explication de la
  mauvaise réponse précise) fonctionne aussi ici — petite fonction
  dédiée recopiée depuis `wrongAnswerExplainLine` (fiche-engine.js,
  3 lignes) plutôt que de charger tout fiche-engine.js (560 lignes,
  `initFiche`/`applyNotationPreference` inutiles sur cette page).
- **Record personnel** (`l1maths_reflex_best`, clé par
  chapitre+taille de session) : un temps ne devient record QUE sur une
  session sans aucune erreur — sinon le chronomètre entraînerait à
  répondre vite au hasard plutôt qu'à être rapide sur un réflexe déjà
  maîtrisé, à l'opposé du but recherché par Pierre. Affiché sur l'écran
  de départ avant de relancer une session sur la même sélection.
- Lien « RÉFLEXE CHRONOMÉTRÉ » ajouté au tiroir de menu (`buildDrawer`,
  menu.js), juste avant « MES ERREURS FRÉQUENTES » — demande explicite
  « page à part dans le menu », contrairement à révision ciblée qui
  n'y a jamais été.
- `reflexe.html`/`reflexe.js`/`reflexe-data.js` ajoutés au précache du
  service worker (`sw.js`, STATIC_FILES/VERSIONED_FILES) pour rester
  utilisables hors-ligne comme le reste du site. Ship en tant que
  version séparée (v159) de la compilation de contenu ci-dessus (v158)
  — fonctionnalité distincte, livrée dans la foulée le même jour.
- **Limite d'accès reprécisée par Pierre** : les « discussions Claude »
  dont il parlait sont dans l'app Claude sur son iPhone, pas sur le
  web — mais ça ne change rien à la limite déjà documentée plus haut :
  aucun outil de cette session ne donne accès à l'historique de
  conversation de l'app mobile claude.ai, peu importe l'appareil que
  Pierre utilise pour y accéder lui-même. Pas traité cette session —
  Pierre devra exporter/partager le contenu utile directement si
  besoin.
- Testé (Playwright, 320/390px) : lien du tiroir de menu présent,
  sélecteur de chapitre liste bien tous les chapitres actifs ayant du
  contenu réflexe, session complète de 12 questions (bonnes et
  mauvaises réponses, feedback `wrongExplain` avec KaTeX compris) sans
  erreur console ni débordement, chronomètre qui avance bien en direct
  pendant la session, écran de fin correct (temps/score/moyenne),
  session sans aucune erreur enregistrée comme record et affichée au
  prochain passage sur la même sélection, filtre par chapitre single
  (LOGIQUE, pool réduit à 8) fonctionnel.

## Formules affichées en texte brut : deux bugs distincts trouvés et corrigés (22/10/2026, signalés capture à l'appui)

- Signalé par Pierre le lendemain de la compilation ANALYSE/LOGIQUE/
  PYTHON (captures à l'appui, plusieurs messages) : des QCM affichaient
  du LaTeX brut (`\(...\)` jamais transformé en formule) à la place
  d'une formule rendue, parfois avec des options carrément absentes ou
  dans le désordre. Deux causes DISTINCTES trouvées, aucun rapport
  entre elles — les deux corrigées, et un script de vérification créé
  pour ne plus jamais les rater en silence.
- **Bug 1 (le plus large, 194 occurrences sur 8 fichiers) : `<`/`>`
  bruts utilisés comme signes mathématiques (ex. "ad<bc") dans un
  texte inséré via `innerHTML`.** Le PARSEUR HTML voit ce texte AVANT
  que KaTeX n'existe — un `<` suivi d'une lettre plausible (`<b`,
  `<n`...) est pris pour le début d'une balise, qui peut avaler tout
  le texte jusqu'au PROCHAIN `>` trouvé n'importe où plus loin (y
  compris un `<br>` ou un `<span>` entier), rendant silencieusement
  illisible une partie du texte — jamais d'erreur console, rien à
  repérer sans lire le rendu final à l'œil. Trouvé d'abord sur
  ANALYSE (nouvellement ajouté la veille), puis confirmé bien plus
  ancien/large en élargissant la recherche : CALCULUS (16 occurrences,
  contenu depuis v147/v154), JAVA (37, contenu jamais encore activé)
  — ALGÈBRE/LOGIQUE/PROBABILITÉS/STATISTIQUES n'en avaient aucune
  (déjà écrites avec `\leq`/`\geq`/`\Leftrightarrow`, jamais de
  comparaison stricte en brut). PYTHON : 0 une fois les `<code>`
  légitimes exclus (ses nombreux `<`/`>` de comparaison Python, ex.
  `i < n`, sont du texte normal hors tout délimiteur KaTeX — mais
  AURAIENT eu exactement le même problème de parsing HTML si jamais
  laissés bruts, corrigés par prudence/cohérence au passage).
- **Corrigé par la règle générale, pas au cas par cas** : tout `<`/`>`
  utilisé comme signe (pas comme vraie balise HTML) doit être écrit
  `&lt;`/`&gt;` — une entité HTML se décode en caractère littéral
  APRÈS le parsing HTML, dans le nœud de texte, donc ni le parseur
  HTML ni KaTeX (qui lit ensuite ce texte déjà décodé) ne sont jamais
  perturbés. Script Node ponctuel (pas conservé, un seul usage) :
  protège d'abord les VRAIES balises déjà utilisées dans le contenu
  (`<br>`, `<span class="...">`, `<code>`, `<a href="...">`, les
  quatre seules trouvées dans les 8 fichiers de fiches — vérifié par
  recherche exhaustive avant d'écrire le script) derrière un
  placeholder, échappe TOUT `<`/`>` restant, puis restaure les
  balises protégées. Validé avant d'écrire sur les vrais fichiers :
  testé sur une copie, comptes d'exercices/sections inchangés après
  coup, contenu `<code>`/`<a>` intact, formules de comparaison
  Python bien transformées en `&lt;=`/`&lt;` (toujours du texte
  normal à l'écran, pas une entrée KaTeX). `reflexe-data.js`
  (copie figée d'exercices, voir plus haut) regénéré après coup
  depuis les fichiers sources désormais corrigés — sa propre note
  d'en-tête prévenait déjà qu'une correction en amont ne se répercute
  pas automatiquement, exactement ce cas de figure.
- **Bug 2 (séparé, trouvé en vérifiant le 1er sur PYTHON) :
  `fiches/python.html` et `fiches/java.html` ne chargeaient JAMAIS
  KaTeX** (ni `katex.min.css`, ni `katex.min.js`, ni
  `auto-render.min.js`) — ces deux chapitres n'ayant historiquement
  aucune formule mathématique (programmation pure), personne n'avait
  jamais eu besoin d'ajouter ces balises à l'origine. Resté invisible
  jusqu'à l'ajout, la veille, d'un renvoi `.cours-crosslink` PYTHON→
  LOGIQUE contenant une vraie formule (`\(\mathcal{P}(n)\Rightarrow
  \mathcal{P}(n+1)\)`, "l'esprit d'une récurrence") — restée en texte
  brut, sans AUCUNE erreur console (`window.katex`/
  `window.renderMathInElement` simplement jamais définis, pas une
  erreur de chargement visible). Corrigé en ajoutant le même bloc de
  3 balises que toutes les autres fiches (déjà présentes sur les 6
  autres) à python.html ET java.html (ce dernier n'a encore aucune
  formule, mais corrigé par cohérence/prévention — `scripts/check-
  content-escaping.js` l'aurait laissé passer tel quel puisqu'il
  vérifie "KaTeX chargé SI au moins une formule existe", pas l'inverse).
- **Nouveau script `scripts/check-content-escaping.js`** (demande
  explicite de Pierre, "corrige partout à l'avenir" compris comme
  "empêche que ça revienne", pas juste "corrige ce qui est visible
  aujourd'hui") : vérifie les deux bugs ci-dessus sur l'ensemble des
  fiches à chaque lancement — zéro `<`/`>` brut hors balise connue
  dans le contenu (`const EXERCISES` et au-delà, pas les commentaires
  d'en-tête), et KaTeX chargé sur toute fiche dont le JS contient au
  moins un délimiteur `\(`/`\[`. Sort en erreur (exit 1) si l'un des
  deux échoue, comme `scripts/check-versions.sh` — réflexe à prendre
  : lancer les deux avant de shipper tout contenu touchant une fiche.
  Pas encore appelé automatiquement par check-versions.sh (scripts
  séparés, responsabilités différentes) — à enchaîner manuellement
  pour l'instant, fusion éventuelle si ça s'avère oublié trop souvent.
- Testé (Playwright, 320/390px, paginé/continu, les 8 chapitres y
  compris les inactifs) après correction : zéro texte `\(`/`\)` brut
  visible nulle part, zéro élément `.katex-error`, `window.katex`
  bien défini sur python.html/java.html désormais, le renvoi croisé
  PYTHON→LOGIQUE s'affiche correctement en formule rendue, zéro
  régression de débordement par rapport à l'état d'avant (le seul
  18px résiduel observé une fois sur LOGIQUE en continu à 320px est
  l'artefact de timing déjà documenté la veille, pas un nouveau
  problème).

## Titres de cours collés à leur liste de formules (04/11/2026, signalé capture à l'appui)

- Signalé par Pierre (capture à l'appui, LOGIQUE §III.2 « Fonctions
  remarquables ») : des formules qui débordent avec des virgules, des
  titres « pas pile poil à la ligne au-dessus des formules ». Pas un
  bug CSS — le contenu lui-même empilait plusieurs notions nommées
  (« affine, polynomiale, homographique, polynôme du second degré »)
  dans UNE seule phrase à virgules sur une seule ligne de `cours`, au
  lieu d'une ligne par notion. Une des formules de la liste
  (`a_0+a_1x+\cdots+a_nx^n`) est assez large pour se faire envelopper
  dans `.math-scroll` (comportement normal, voir plus haut) — mais
  comme le label du notion SUIVANTE ("polynomiale") était collé juste
  avant cette boîte sans retour à la ligne, il se retrouvait associé
  visuellement à la formule précédente plutôt qu'à la sienne.
- **Pas un correctif CSS généralisable** (contrairement à la plupart
  des bugs de ce fichier) : chaque section `cours` est rédigée à la
  main, donc chaque liste à virgules de ce type doit être repérée et
  réécrite une par une. Repéré par un script Playwright qui rend
  chaque section en mode continu et signale tout `.math-scroll` dont
  le voisin DOM immédiat (avant ou après, hors `<br>`) contient du
  texte non trivial — ~30 occurrences trouvées sur les 5 chapitres
  actifs, mais la plupart sont des formules suivies de LEUR PROPRE
  explication (ex. « (graphe symétrique...) » juste après sa formule
  — motif déjà établi et correct, pas une liste à virgules). Seules 3
  correspondaient vraiment au symptôme signalé (plusieurs notions
  nommées différentes empilées dans UNE phrase) : LOGIQUE
  `fonctions-remarquables` (le cas signalé), ANALYSE `usuelles`
  (arccos/arcsin/arctan, même motif), ALGÈBRE `general` (« Somme
  géométrique, binôme de Newton » — label orphelin sans sa propre
  balise `<span class="math">`, corrigé en l'enveloppant plutôt qu'en
  réécrivant le contenu). Les ~27 autres occurrences laissées telles
  quelles : réécrire du contenu qui fonctionne déjà pour un symptôme
  qu'il ne présente pas serait un risque sans bénéfice.
- Corrigé en donnant à CHAQUE notion nommée sa propre balise
  `<span class="math">Nom</span>` suivie directement de sa formule,
  puis un `<br>` avant la notion suivante — un bloc par notion, jamais
  plusieurs notions par ligne. Repris de ce que faisaient déjà
  correctement « Identité »/« Paire »/« impaire » dans la même
  section (badge + formule), juste étendu à TOUTES les notions au
  lieu de seulement certaines.
- Testé (Playwright, 320/390px, les 3 sections touchées) : chaque
  notion sur sa propre ligne avec son badge directement collé à sa
  formule, zéro débordement, zéro erreur console, comptes d'exercices/
  sections inchangés sur les 3 fichiers (logique 42/21, analyse
  84/14, algèbre 50/7) — confirmé que seul le texte `cours` a changé,
  aucun `id`/exercice touché.
- **Demande en attente, pas encore traitée** : Pierre a aussi signalé
  "on a avancé dans chaque matière" (formulation imprécise, probablement
  vocal) — besoin de lui demander explicitement QUELS chapitres ont
  avancé et avec quel contenu/document avant de toucher à quoi que ce
  soit, pas assez d'information pour agir seul sur ce point.

## ALGÈBRE Chapitre III (Espaces vectoriels), 54 questions (06/11/2026, demande explicite)

- Suite de la demande du 04/11/2026 : Pierre a précisé où en est
  chaque cours (vocal, reformulé en cours de message) — ANALYSE : sur
  les suites (déjà couvert, §13 suites/§14 séries depuis le
  09/09/2026, rien à ajouter faute de nouveau document/signalement de
  problème) ; ALGÈBRE : Polynômes (chapitre II) fait, et « on est en
  train de faire » Espaces vectoriels (chapitre III). Demande
  explicite en plus : questions « vachement précises », « il faut que
  je maîtrise chaque ligne » — pris au pied de la lettre, une
  question par définition/théorème/remarque testable du cours, pas
  seulement les plus importantes.
- Source : même document que les chapitres I et II, `algebre_lineaire1.pdf`
  (Pascal Ortiz, Drive) — chapitre III (p.70-94), 7 sections numérotées
  par l'auteur (46 à 123 en numérotation continue du cours) :
  structure d'espace vectoriel, exemples, sous-espaces vectoriels,
  sous-espace engendré, intersection/somme, familles génératrices/
  libres/liées, bases/coordonnées. Contrairement aux chapitres I et
  II, ce chapitre n'a PAS de section « mémento des formules » séparée
  — l'exposé complet (texte rédigé, pas juste des titres) a servi
  directement de source, section par section.
- `fiches/algebre.js` : 7 nouvelles sections (§8 à §14, ids
  `ev-structure`/`ev-exemples`/`ev-sev`/`ev-engendre`/`ev-somme`/
  `ev-familles`/`ev-bases`), 54 nouveaux exercices (`ex51`-`ex104`,
  continuant après le dernier id existant). Répartition : §8 (5),
  §9 (7), §10 (8), §11 (8), §12 (6), §13 (10), §14 (10) — à peu près
  une question par définition/théorème numéroté du cours, plus
  quelques pièges explicitement signalés comme tels dans le
  polycopié lui-même (ex. §98 « ne pas confondre \\(\\exists\\) et
  \\(\\forall\\) » dans la définition de famille libre ; §117 « \\(n+1\\)
  polynômes et non \\(n\\) » dans la base canonique de \\(K_n[X]\\)) et 2-3
  questions tirées des « petits exercices d'entraînement » corrigés
  dans le cours (ex. deux vecteurs colinéaires n'engendrent jamais
  \\(\\mathbb{R}^2\\)). Total ALGÈBRE : 50 → **104 exercices**, 7 → **14
  sections**.
- `chapters.js` (`algebre.total: 104`) et `fiches/algebre.html`
  (`SCORE : 0/104`) mis à jour. Chapitre ALGÈBRE déjà `active:true`
  (donné depuis le 08/09/2026) — ce nouveau contenu est donc visible
  immédiatement, pas de bascule à faire comme pour un chapitre encore
  masqué.
- **Piège d'insertion mécanique rencontré en écrivant le script de
  fusion** : le fichier source se terminait déjà par une virgule de
  fin de tableau (`  },\n];`) avant le dernier exercice/la dernière
  section existante — un premier essai d'insertion du nouveau contenu
  a ajouté une virgule SUPPLÉMENTAIRE avant le nouveau bloc,
  produisant `},,` (double virgule), syntaxiquement invalide en JS
  mais qui aurait pu silencieusement créer un objet `{}` fantôme sans
  `id` dans le tableau si la suite du parsing l'avait toléré (repéré
  avant livraison par le script de validation : 105 exercices au lieu
  des 104 attendus, avec un id vide dans la liste). Corrigé en
  retirant la virgule en trop à l'identique aux deux endroits
  touchés (fin du tableau `EXERCISES`, fin du tableau `SECTIONS`).
  Réflexe à garder pour toute future insertion mécanique en fin de
  tableau JS : vérifier s'il y a déjà une virgule de fin avant
  d'en ajouter une soi-même.
- `reflexe-data.js` PAS régénéré cette fois : ce nouveau contenu est
  ajouté à la fin du fichier (`ex51` et au-delà), les exercices déjà
  copiés dans le pool réflexe (`ex39`-`ex50`, section `polynomes`)
  n'ont pas été modifiés — rien à resynchroniser, contrairement au
  22/10/2026 où le contenu COPIÉ avait lui-même été corrigé.
- Testé (Playwright, 320/390px, paginé/continu) : 104 exercices
  rendus, 14 sections, zéro `<`/`>` brut, zéro `.katex-error`, zéro
  débordement, `scripts/check-content-escaping.js` et la validation
  Node (comptage, ids dupliqués, sections orphelines, `wrongExplain`
  manquant) toutes au vert ; réponse fausse vérifiée sur le piège de
  quantificateur (§13) avec explication spécifique affichée
  correctement (formule KaTeX incluse), réponse correcte vérifiée sur
  le piège \\(n+1\\) polynômes (§14).
- **Rebase découvert au moment de shipper** (même situation que le
  15/09/2026, voir plus haut « toujours fetch avant de bumper ») :
  `origin/main` avait déjà avancé à v162 via une AUTRE session Claude
  (PR #7, même jour) qui a traité EXACTEMENT la partie ANALYSE/suites
  du message de Pierre — confirmant que ce point n'avait pas besoin
  d'être retraité ici (cf. note plus haut). `git stash`, fast-forward
  sur `origin/main`, `git stash pop` — 2 conflits (`chapters.js` :
  fusion des deux nouveaux totaux `algebre.total:104` ET
  `analyse.total:103` ; `changelog.js` : mes deux entrées replacées en
  v163/v162 dans l'ordre), tous les fichiers `?v=` et `menu.js`/`sw.js`
  fusionnés automatiquement sans conflit. Version finale livrée : v163
  (pas v162, déjà pris).

## Nouveau chapitre RÉFLEXES LÉVY (14/11/2026, demande explicite)

- Demande (en plein milieu d'une recherche de nouveau contenu sur le
  Drive, voir plus bas) : « ajoute une catégorie chapitre réflexes M.
  Lévy avec des notions qu'il me fait travailler ». M. Lévy est un
  tuteur qui donne à Pierre des séances individuelles le vendredi
  soir, indépendantes du programme officiel des autres chapitres —
  réflexes de rédaction mathématique et astuces de calcul récurrentes,
  avec des pièges relevés en direct sur ses propres copies (pas un
  cours suivi en amphi comme les autres chapitres).
- Source : deux docs Drive rédigés par Pierre lui-même à partir de ces
  séances — « Fiches Lévy — Réflexes à savoir par cœur » (Fiche 0 à
  5 : discours formel — fixer une variable, exhiber un ∃, bon signe
  entre deux affirmations, ordre des quantificateurs, conclure ;
  l'équivalence \(&lt;\varepsilon\)/\(\leq\varepsilon\) et l'astuce
  \(\varepsilon/2\) ; la quantité conjuguée ; majorer une fraction en
  encadrant numérateur/dénominateur ; une fonction comme ensemble de
  couples (image/antécédent) ; la règle des entiers \(a&gt;b\Rightarrow
  a\geq b+1\)) et « Fiches Lévy — Partie 2 : tableau Miro » (Fiche 6 et
  7, déchiffrées du tableau Miro des séances : l'image d'un intervalle
  par une fonction continue — corrigée en direct par M. Lévy, verdict
  « TROP RAPIDE » sur un tableau de variations seul, jugé insuffisant
  sans les 4 justifications complètes ; les deux écritures d'ensemble
  type-condition/forme-type). Les deux docs se terminent explicitement
  par « à compléter après chaque séance » — chapitre destiné à
  grossir au fil de l'année, comme CALCULUS/ALGÈBRE/ANALYSE.
- Nouveau fichier `fiches/levy.js` (44 questions, 9 sections : les 8
  fiches sources + une section finale `synthese-levy` qui combine
  explicitement deux fiches entre elles dans une même question —
  convention du 21/10/2026 pour tout nouveau bloc de contenu, reprise
  ici des liens que les docs sources signalent déjà eux-mêmes : la
  Fiche 3 réutilise la Fiche 2, la Fiche 6 réutilise la Fiche 4).
  `wrongExplain` sur les 44 questions (2 options fausses chacune),
  convention du 21/09/2026.
- Chapitre ajouté à `chapters.js` (`id: 'levy'`, `active: true`
  d'emblée — contrairement aux chapitres de cours classiques, ce
  chapitre n'a pas de notion de "pas encore donné cette année" : les
  séances avec M. Lévy sont déjà en cours). Suit exactement le même
  câblage que tout nouveau chapitre : `CHAPTER_STATE_KEYS` (menu.js,
  `l1maths_levy_state`), `CHAPTER_FICHE_FILES`/`ACTIVE_CHAPTER_IDS`
  (sw.js), `fiches/levy.html` cloné du gabarit standard (même bloc
  KaTeX, même bloc armure/pièce hebdo, même pied de page). `app.js`/
  `weekly.js`/`progression.js` n'ont rien demandé de plus : tout est
  dérivé automatiquement de `chapters.js` (voir refactor du
  19/08/2026) — seul `CHAPTER_STATE_KEYS`, resté un objet écrit à la
  main (pas dérivé de `chapters.js`), a dû être complété manuellement.
- Convention `&lt;`/`&gt;` (22/10/2026) particulièrement sollicitée
  ici : le contenu Lévy est très riche en inégalités strictes
  (définitions \(\varepsilon\)-\(N\), \(a&gt;b\), \(x&gt;1\)…) — chaque
  occurrence écrite en entité, y compris dans les COMMENTAIRES de
  section du fichier (`scripts/check-content-escaping.js` scanne tout
  le texte après `const EXERCISES`, commentaires inclus, sans
  distinguer code mort de contenu réellement affiché — deux `<`/`>`
  bruts trouvés dans des commentaires de séparation de section lors de
  la vérification, reformulés pour ne plus en contenir du tout plutôt
  que de les échapper inutilement dans un commentaire).
- Testé (Playwright, 320/390px, paginé/continu) : 44 exercices/9
  sections rendus, zéro `\(`/`\)` brut, zéro `.katex-error`, zéro
  débordement horizontal ; grille d'accueil et tiroir de menu
  affichent bien RÉFLEXES LÉVY ; navigation précédent/suivant boucle
  correctement (dernier chapitre actif, revient à LOGIQUE) ; réponse
  testée en direct (option fausse → `wrongExplain` affiché avec KaTeX
  rendu, mode confirmation avec bouton VALIDER comme les autres
  fiches) ; `scripts/check-versions.sh` et
  `scripts/check-content-escaping.js` au vert.
- Reste à faire, sur demande explicite de Pierre (« à compléter après
  chaque séance avec M. Lévy ») : pas un chantier figé — revenir
  ajouter des fiches à ce chapitre après de nouvelles séances, comme
  pour tout chapitre de cours classique qui avance au fil de l'année.

## CALCULUS étoffée : systèmes linéaires + sommes, Séance 8 (14/11/2026, suite autonome après le chapitre Lévy)

- Suite directe de la demande "regarde les dernières notions
  abordées... et avance sur les quiz" (même session que le chapitre
  RÉFLEXES LÉVY ci-dessus) : recherche Drive élargie après ce premier
  chantier, qui a trouvé plusieurs documents de la Séance 8 de
  CALCULUS (Champollion, M. Leroux/M. Meunier/M. Pascaud), jamais
  traités alors que les sections §6 SOMMES et §9 SYSTÈMES LINÉAIRES
  existaient déjà dans `fiches/calculus.js` mais réduites à 3 questions
  génériques chacune (écrites de mémoire, avant la méthode "extraire
  d'un vrai document" du 08/09/2026).
- Sources : « Fiche à imprimer — Systèmes linéaires : de zéro à
  au-delà du TD (Séance 8) V2 » (Google Doc rédigé par Pierre
  lui-même, synthèse structurée en « Niveaux » 0 à 8 — même format
  pédagogique que les fiches Lévy), plus en vérification croisée
  « TD 08 - Systèmes linéraires.pdf », son corrigé et « Annexe
  Systèmes linéaires.pdf » (la fiche de Pierre cite elle-même ces
  deux PDF comme ses propres sources). Pour les sommes :
  « TD 08 - Sommes.pdf » (« Séance 8, deuxième partie — Sommes »,
  notation \(\Sigma\), changement d'indice, télescopage) et sa
  correction (« TD 08 - systèmes - sommes corr.pdf », qui contient en
  réalité les deux corrigés dans le même fichier).
- **Les 6 exercices génériques déjà présents (`ex32`-`ex34` sommes,
  `ex41`-`ex43` systèmes) laissés inchangés** (corrects, juste moins
  détaillés) — nouveau contenu ajouté À LA SUITE avec des ids
  continuant après le dernier existant (`ex52` et au-delà), jamais de
  renumérotation, même réflexe que tous les chantiers de contenu
  précédents (ALGÈBRE Ch. III, CALCULUS §2...).
- **§9 SYSTÈMES LINÉAIRES** : 23 nouvelles questions (`ex52`-`ex74`)
  suivant la structure « Niveaux » de la fiche source — vocabulaire
  (solution, linéarité), les 3 gestes autorisés et l'interdiction de
  multiplier par 0, le pivot de Gauss (règle d'or : une ligne-pivot ne
  change plus), élimination sans fraction (\(aL_k-bL_i\), avec
  l'exemple exact du cours \(3L_1+2L_2\)), les 3 issues possibles et
  le piège \(0=0\) vs \(0=C\), cas 2×2, système à paramètre \(m\) avec
  séparation en cas, interprétation géométrique (droites sécantes/
  parallèles/confondues), piège des « systèmes fragiles » (TD Ex.6,
  un coefficient \(40\to41\) change tout), check-list de rédaction,
  échange de colonnes. Total CALCULUS systèmes : 3 → **26 questions**.
- **§6 SOMMES** : 16 nouvelles questions (`ex75`-`ex90`) — notation
  \(\Sigma\), changement d'indice (justification : mêmes termes,
  bornes décalées), piège du nombre de termes (\(q-p+1\), pas
  \(q-p\)), somme d'une constante répétée, parité pour une somme
  alternée, formule du binôme appliquée à \(a=b=1\) (\(2^n\)) et à
  \(a=1,b=-1\) (\(0\), SAUF \(n=0\) où \(0^0=1\) — piège signalé
  explicitement dans la correction du TD), changement d'indice sur
  deux exercices réels du TD (Ex.3), télescopage (\((k+1)^3-k^3\),
  calculé des deux façons pour retrouver la formule de \(\sum k^2\) —
  exactement la méthode du TD Ex.6), somme géométrique, piège du signe
  alterné dépendant de la parité de \(n\) (Ex.1, \(S_5\)). Total
  CALCULUS sommes : 3 → **19 questions**.
- Total CALCULUS : 51 → **90 exercices** (23+16=39 nouvelles
  questions). `chapters.js` (`calculus.total:90`) et
  `fiches/calculus.html` (`SCORE : 0/90`) mis à jour — seul endroit à
  toucher en plus du fichier de contenu lui-même, CALCULUS étant déjà
  `active:true` depuis le 08/09/2026.
- `cours` des deux sections réécrit pour refléter la nouvelle
  profondeur (règle d'or du pivot, télescopage...), toujours un bloc
  par notion avec `<span class="math">` + `<br>`, jamais de liste à
  virgules (convention du 04/11/2026).
- `reflexe-data.js` PAS régénéré : les exercices déjà copiés dans le
  pool réflexe (`ex20`-`ex21`/`ex44`-`ex51`, section `trinome`
  uniquement) n'ont pas été modifiés — rien à resynchroniser. Les
  nouvelles sections `sommes`/`systemes`, elles, ne sont pas
  « TD-sourcées » au sens strict du pool réflexe (défini le
  21/10/2026 comme les sections dont la source documentée est un
  TD/corrigé) — en fait elles LE SONT maintenant (Séance 8 du TD,
  comme §1/§2) : à ajouter au pool réflexe sur demande explicite si
  Pierre le souhaite, pas fait d'office ici (changement de périmètre
  d'une fonctionnalité existante, pas juste un ajout de contenu).
- Testé (Playwright, 320/390px, mode continu) : 90 exercices rendus,
  9 sections, zéro `<`/`>` brut, zéro `.katex-error`, zéro
  débordement ; `scripts/check-versions.sh` et
  `scripts/check-content-escaping.js` au vert ; comptage Node (ids
  dupliqués, sections orphelines, `wrongExplain` manquant, options≠3)
  tous à zéro.

## ANALYSE étoffée : relations/ordre, fonctions de référence, suites extraites, borne sup/inf (14/11/2026, suite autonome)

- Suite directe du chantier CALCULUS ci-dessus, même recherche Drive :
  « COURS ANALYSE L1 14 novembre 2025 2026.pdf » (A. CHARRON, INU
  Champollion), un document bien plus récent/étoffé que le cours déjà
  utilisé le 21/10/2026 (« cours analyse L1 p1-9 12/10/26 moodle.pdf »),
  organisé en 4 « Parties » : Relations binaires, Fonctions de
  référence, Suites numériques, Borne supérieure/inférieure.
- **Vérifié avant d'écrire du contenu** (réflexe du 08/09/2026, "AJOUT
  vs VERSION RÉVISÉE") : chaque partie comparée section par section au
  contenu déjà présent dans `fiches/analyse.js`, pour n'ajouter QUE ce
  qui manque réellement, jamais redonder :
  - Partie 1 (Relations binaires, ordre sur ℝ, applications) :
    entièrement NOUVELLE, rien d'équivalent déjà présent.
  - Partie 2 (Fonctions de référence : parité, périodicité, exp/ln
    approfondis) : le cœur des croissances comparées exp/ln/puissance
    était déjà couvert (§3, compilation du 21/10/2026) — seuls les
    points vraiment absents ont été ajoutés (parité/périodicité
    générales, tangente de exp en 0, dérivée de ln, log de base a).
  - Partie 3 (Suites extraites, suites négligeables/équivalentes) :
    la quasi-totalité était DÉJÀ couverte par §17/§18 (suites-cours/
    suites, compilation du 09/09/2026) — seuls l'extractrice \(\sigma\)
    elle-même (définition, \\(\\sigma(n)\\geq n\\)), le caractère
    réflexif/symétrique/transitif de \\(\\sim\\), et deux pièges
    explicitement signalés dans ce cours (addition/soustraction
    d'équivalents interdite ; composition avec exp/ln interdite)
    manquaient — ajoutés comme EXERCICES SUPPLÉMENTAIRES dans la
    section `suites` existante (`ex175`-`ex182`), pas une section à
    part : inutile de dupliquer une section déjà riche de 19+19
    questions pour quelques pièges isolés.
  - Partie 4 (Borne supérieure, borne inférieure) : entièrement
    NOUVELLE, aucune section équivalente n'existait.
- 3 nouvelles sections ajoutées **après** §19 SÉRIES (pas insérées au
  milieu comme les sections préliminaires du 21/10/2026) — réflexe
  délibérément différent cette fois : avec 19 sections déjà en place,
  insérer au début aurait exigé de renuméroter tous les titres
  existants (§1→§4, etc.), un risque inutile pour un contenu qui n'est
  pas un prérequis des sections précédentes (contrairement au bloc
  préliminaire d'ANALYSE du 21/10/2026, qui lui précédait logiquement
  la suite). Numérotation choisie : §20/§21/§22.
- **§20 — RELATIONS, ORDRE SUR ℝ, APPLICATIONS** (14 questions,
  `ex150`-`ex163`) : stabilité de ℚ (et non-stabilité des irrationnels,
  contre-exemples \\(\\pi+(1-\\pi)=1\\) et \\(\\sqrt2\\times\\sqrt2=2\\)),
  partie entière (existence/unicité, croissance non stricte), piège
  \\(\\mathbb{R}^*\\) n'est pas un intervalle (la règle de composition
  par une fonction monotone — ici l'inverse — ne s'y applique pas
  globalement), définition d'une application (différente d'une
  fonction partielle), valeur approchée à \\(\\varepsilon\\) près,
  deuxième inégalité triangulaire.
- **§21 — FONCTIONS DE RÉFÉRENCE** (11 questions, `ex164`-`ex174`) :
  parité/périodicité générales (domaine symétrique obligatoire, mais
  pas suffisant pour garantir parité/imparité), tangente de \\(\\exp\\)
  en 0 (\\(y=x+1\\)), dérivée de \\(\\ln\\), primitive de \\(1/(x-a)\\)
  (piège : valeur absolue nécessaire pour couvrir tout
  \\(\\mathbb{R}\\setminus\\{a\\}\\)), \\(a^x\\) et \\(\\log_a\\).
- **Suites, compléments** (8 questions, `ex175`-`ex182`, ajoutées à la
  section `suites` existante) : extractrice \\(\\sigma\\) strictement
  croissante, relation d'équivalence symétrique, les deux pièges
  signalés explicitement dans le cours (addition/soustraction et
  composition exp/ln d'équivalents), opérations sur les suites
  divergentes (\\(1/u_n\\to0\\) si \\(u_n\\to\\pm\\infty\\) ; \\(1/u_n\\)
  diverge si \\(u_n\\to0\\)).
- **§22 — BORNE SUPÉRIEURE, BORNE INFÉRIEURE** (8 questions,
  `ex183`-`ex190`) : définitions (plus petit majorant / plus grand
  minorant), théorème d'existence (admis), distinction max/sup
  (max toujours atteint, sup pas forcément — exemple
  \\([a;b]\\cup[c;d[\\)), caractérisation par les \\(\\varepsilon\\)
  (un SEUL élément de \\(A\\) suffit à chaque fois, pas tous).
- Total ANALYSE : 149 → **190 exercices**, 19 → **22 sections**.
  `chapters.js` (`analyse.total:190`) et `fiches/analyse.html`
  (`SCORE : 0/190`) mis à jour.
- **Débordement de 123px/53px détecté puis écarté comme non-bug**
  (mode continu, 320/390px) : enquête complète via Playwright montre
  qu'il s'agit entièrement d'artefacts KaTeX internes déjà PRÉEXISTANTS
  (chaîne \\(\\mathbb{N}\\subset\\mathbb{Z}\\subset\\cdots\\) du §1,
  compilation du 21/10/2026 — déjà documentée à l'époque comme un 9px
  résiduel à 320px — plus des `.pstrut` KaTeX de largeur NULLE, des
  éléments de positionnement interne invisibles utilisés pour l'aligne-
  ment vertical des radicaux/fractions) répartis dans des sections que
  je n'ai PAS touchées (croissances-comparees, valeur-absolue-td,
  partie-entiere-td, limites-reflexes, derivation, dl, primitives,
  suites-cours, suites). Confirmé par comparaison : en mode PAGINÉ (le
  mode par défaut, ce que voient réellement les visiteurs), le
  débordement retombe à 9px/0px — exactement la valeur déjà connue et
  acceptée en 2026-10-21, inchangée par ce chantier. Aucune de mes 3
  nouvelles sections n'apparaît dans la liste des éléments en cause.
  Pas de régression introduite — réflexe à garder : avant de conclure
  qu'un débordement mesuré en mode continu est un bug, toujours
  vérifier (1) s'il existe déjà en mode paginé par défaut, et (2) si
  l'élément en cause est à l'intérieur d'un `.math-scroll` (overflow-x
  scrollable, contenu intentionnellement plus large que la boîte
  visible — pas un bug) avant de chercher plus loin.
- Testé (Playwright, 320/390px, mode continu) : 190 exercices/22
  sections rendus, zéro `\\(`/`\\)` brut, zéro `.katex-error` ;
  `scripts/check-versions.sh` et `scripts/check-content-escaping.js`
  au vert ; comptage Node (ids dupliqués, sections orphelines,
  `wrongExplain` manquant, options≠3) tous à zéro sur le contenu
  ajouté ; réponse testée en direct sur `ex190` (option fausse →
  `wrongExplain` affiché, KaTeX rendu).

## ALGÈBRE §7 POLYNÔMES étoffée depuis un bilan de révision CC2 (14/11/2026, suite autonome)

- Dernier document Drive trouvé dans cette même recherche élargie :
  « Bilan de révisions pour le CC2.pdf » (Algèbre linéaire 1) — PAS un
  cours ni un TD, mais un tableau de compétences attendues pour le
  contrôle, chacune renvoyant à des numéros d'exercices de TD
  (auxquels je n'ai pas accès directement, seulement la liste des
  intitulés). Même méthode que CALCULUS §1 le 08/09/2026 (feuille qui
  ne donne que des titres de règles) : contenu rédigé à partir des
  intitulés de compétences, en connaissance mathématique standard, pas
  extrait d'un corrigé.
- Comparé aux 12 exercices déjà présents en §7 POLYNÔMES (photos de
  tableau, 21/10/2026) : 4 compétences du bilan déjà couvertes
  (trouver un polynôme vérifiant des conditions, prouver qu'un
  polynôme en divise un autre via l'évaluation, déterminer si un
  nombre est racine, division euclidienne via l'astuce
  \(A(\alpha)=R(\alpha)\)) — rien ajouté pour celles-là. 2 compétences
  manquaient entièrement : **ordre de multiplicité d'une racine**
  et **décomposition dans \(\mathbb{R}[X]\) et \(\mathbb{C}[X]\)** —
  jamais mentionnées jusque-là. 2 autres étaient seulement partielles :
  **degré d'un polynôme à paramètre** (discuter l'annulation du
  coefficient dominant) et **division euclidienne posée en toute
  généralité** (condition \(\deg(R)&lt;\deg(B)\), pas seulement
  l'astuce d'évaluation).
- 11 nouveaux exercices (`ex105`-`ex115`) : degré paramétré (2,
  exemple concret \(P=(m-2)X^3+X+1\)), preuve de divisibilité
  générale + cas particulier \((X-a)\) (2), condition sur le reste de
  la division euclidienne (1), multiplicité — définition par
  factorisation ET caractérisation par les dérivées successives (2),
  théorème fondamental de l'algèbre dans \(\mathbb{C}[X]\) (1),
  décomposition dans \(\mathbb{R}[X]\) + racines complexes conjuguées
  d'un polynôme réel + irréductibilité d'un facteur du second degré
  (discriminant négatif) (3). Total ALGÈBRE : 104 → **115 exercices**
  (§7 POLYNÔMES : 12 → 23). `chapters.js` (`algebre.total:115`) et
  `fiches/algebre.html` (`SCORE : 0/115`) mis à jour.
- Testé (Playwright, 320/390px, mode continu) : 115 exercices/14
  sections rendus, zéro `\(`/`\)` brut, zéro `.katex-error`, zéro
  erreur console ; `scripts/check-versions.sh` et
  `scripts/check-content-escaping.js` au vert ; comptage Node (ids
  dupliqués, sections orphelines, `wrongExplain` manquant, options≠3)
  tous à zéro.

## Signes mathématiques bruts dans un TITRE de section (15/11/2026, signalé capture à l'appui)

- Signalé par Pierre (capture à l'appui, chapitre RÉFLEXES LÉVY,
  §2) : les signes \(\leq\), \(&lt;\), \(\geq\) et la fraction
  \(\varepsilon/2\) dans le TITRE de section s'affichaient en
  caractères Unicode bruts rendus par la police pixel du site
  (Jersey 10/Silkscreen), pas par KaTeX — résultat illisible/moche
  (glyphes « doublés », mal espacés). Demande explicite, formulée
  comme une règle durable : « les signes \(\geq\) et \(/2\) doivent
  être en LaTeX toujours ».
- Cause : les TITRES de section (`SECTIONS[i].title`) sont bien
  passés à `typesetMath()` comme le reste du contenu (même conteneur
  `#sectionsContainer`), donc tout `\(...\)` qu'on y met EST rendu
  par KaTeX — mais seuls deux titres, dans `fiches/levy.js`
  (`limite-epsilon` et `entiers-superieur`), contenaient des signes
  mathématiques écrits en Unicode brut au lieu de LaTeX (hérité du
  style « citation entre guillemets » utilisé dans les docs Lévy
  source). Vérifié par grep : AUCUN autre titre de section sur tout
  le site (40+ titres, tous chapitres confondus) ne contient de signe
  mathématique — ils sont tous en toutes lettres. Ce n'était donc pas
  une classe de bug généralisée, juste ces deux titres-ci.
- **Premier correctif essayé et rejeté** : entourer les signes de
  `\(...\)` directement dans le titre (ex. `« \(\leq\varepsilon\) »
  OU « \(&lt;\varepsilon\) », L'ASTUCE \(\varepsilon/2\)`) — rend
  bien chaque fragment en KaTeX isolément, MAIS casse la mise en
  page : plusieurs petits blocs KaTeX (insécables) entrecoupés de
  guillemets français « » et de tirets dans un titre déjà long
  provoquent un retour à la ligne complètement désordonné sur mobile
  (les guillemets fermants se retrouvent seuls sur leur propre
  ligne, les mots réordonnés visuellement) — capture vérifiée,
  illisible.
- **Corrigé en reformulant les deux titres entièrement en mots**,
  sans AUCUN signe mathématique, plutôt qu'en forçant du LaTeX dans
  un titre : « §2 — LIMITE : INÉGALITÉ LARGE OU STRICTE, L'ASTUCE DU
  DEMI-EPSILON (FICHE 1) » et « §6 — ENTIERS : D'UNE INÉGALITÉ
  STRICTE À UN ÉCART D'AU MOINS UN (FICHE 5) » — cohérent avec le
  style de TOUS les autres titres du site (jamais de symbole), évite
  par construction le piège de mise en page ci-dessus. Les signes
  eux-mêmes restent présents (et déjà correctement en LaTeX) dans le
  texte `cours` et les exercices juste en dessous, qui sont l'endroit
  normal pour les formules — seul le TITRE est désormais 100% verbal.
- **Règle à suivre pour tout nouveau titre de section à l'avenir** :
  ne jamais mettre de signe mathématique (\(\leq,\geq,&lt;,&gt;\),
  fraction, etc.) dans un `SECTIONS[i].title`, ni en Unicode brut
  (illisible, police pixel) ni en LaTeX (casse le retour à la ligne
  sur mobile) — reformuler le titre entièrement en mots, comme les
  40+ titres déjà sur le site. Les signes ont leur place dans
  `cours`/`statement`/`options`, jamais dans un titre.
- Testé (Playwright, 320/390px, mode continu) : les deux titres
  corrigés s'affichent sur plusieurs lignes proprement (pas de retour
  à la ligne désordonné), zéro débordement, zéro erreur console ;
  `scripts/check-versions.sh` et `scripts/check-content-escaping.js`
  au vert ; formules de `cours`/exercices juste en dessous toujours
  rendues correctement en KaTeX (vérifié capture d'écran).

## Mise à jour du 12/12/2026 (v170) : documents du Drive des 9–12/12, demande « Met à jour le site L1 math »

- Sources (Drive de Pierre, documents transcrits des photos de tableau,
  tous postérieurs à la dernière mise à jour du 15/11) : « MODÈLE DES
  PROFS — méthodes de résolution à anticiper » (conventions de
  rédaction de M. Ortiz/M. Meunier, journal d'erreurs de Pierre, programmes
  des CC), « Journal d'erreurs — Maths L1 », « Analyse – CC2 sujet
  d'entraînement + corrigé (Marius Meunier) », TD Analyse du 09/12
  (exercices 8 et 9 : équivalents, encadrement de 1/√n et télescopage),
  photos Analyse du 10/12 (Ex 5 borne sup/inf d'un ancien CC), TD AL1 du
  09/12 (Ex 14 famille libre, Ex 38 plan engendré), TD R&E du 10/12
  (Ex 29 chap. V, f(x)=x/(x−1)), photos Calculus du 10/12 (tableau des
  dérivées au programme du CC2).
- 53 questions ajoutées, dans des sections existantes sauf deux nouvelles
  pour ANALYSE : LOGIQUE ex43–53 (injective/surjective/composées/images,
  rédaction Soit/Posons), CALCULUS ex91–101 (dérivées du CC2, IPP, sommes
  et indexation — erreurs les plus fréquentes du journal), ALGÈBRE
  ex116–122 (famille libre (u+v,u−v), Vect d'un plan), ANALYSE ex191–214
  (§22 borne sup/inf étoffée, **§23 équivalents**, **§24 suite du sinus et
  suites extraites**). Totaux : LOGIQUE 53, CALCULUS 101, ALGÈBRE 122,
  ANALYSE 214 (`chapters.js` + `SCORE : 0/N` des fiches).
- **Convention du modèle des profs à respecter dans tout nouveau contenu** :
  « Soit » = objet reçu, « Posons » = objet qu'on construit ; en
  surjectivité « Soit m » SEUL puis « Posons x = … » ; objets reçus d'un ∃
  indexés 0 ; ⇔ seulement si la réciproque est vraie ; entre deux
  expressions, « = » (jamais ⇒/⇔) ; **la dimension n'est pas au cours
  d'AL1** (ne jamais l'utiliser dans une réponse ou un contre-exemple) ;
  pas de TVI ni de tableau de variations comme preuve au chap. V de R&E.
- Une partie du contenu (rédaction attendue, programme des CC) a une
  fiabilité « moyenne » selon le modèle lui-même (reconstruit à partir de
  tableaux, pas de corrigé officiel de CC) — ne pas la présenter comme
  officielle. Les corrigés sont des calculs refaits et vérifiés, pas des
  recopies : l'ensemble f⁻¹([3/4, 3/2[) = ]3, +∞[ de la question LOGIQUE
  n'a pas été lu au tableau (la photo s'arrêtait avant la correction).
- Pas fait volontairement : PYTHON (programme du CC3 : récursivité, numpy,
  chaînes — pas de transcription de TP dans cette série de documents),
  `reflexe-data.js` (session RÉFLEXE) et le chapitre RÉFLEXES LÉVY, non
  touchés. Le journal d'erreurs de Pierre pourrait alimenter la page
  `mistakes.html` : pas demandé, non fait.
- Formules : pas de formule inline plus large que l'écran à 390 px dans le
  contenu ajouté (comparé avant/après sur 4 fiches, 0 nouveau débordement) ;
  les débordements déjà présents ailleurs (61 formules à 320 px sur
  ANALYSE avant cette version) ne sont pas de ce chantier.
- Testé : `scripts/check-versions.sh` et `scripts/check-content-escaping.js`
  au vert ; `node -c` sur les 4 fiches ; comptage Node (ids uniques,
  sections non vides, 3 options, explication de chaque mauvaise réponse) ;
  Playwright 320/390 px mode continu : 0 `.katex-error`, 0 `\(` brut, 0
  erreur JS ; réponse fausse validée sur ex200 : « INCORRECT » + explication
  de ce choix.

## PROBABILITÉS, STATISTIQUES, JAVA réactivés + bug `<b>` cassé trouvé sur JAVA (18/12/2026, demande explicite)

- Demande : réactiver tous les chapitres désactivés depuis le semestre
  2 de l'année dernière (PROBABILITÉS, STATISTIQUES, JAVA — les 3
  seuls encore `active:false`). `chapters.js` + `sw.js`
  (`ACTIVE_CHAPTER_IDS`) mis à jour, les 9 chapitres sont maintenant
  tous actifs.
- **Bug réel trouvé en testant JAVA** (jamais activé avant, donc jamais
  rendu à un vrai visiteur) : débordement horizontal franc (32px à
  320px, 67px à 390px, mode continu) — pas l'artefact KaTeX connu
  (9-18px, déjà documenté plusieurs fois comme non-bug). Cause
  trouvée par mesure (`el.scrollWidth - el.clientWidth` sur chaque
  élément, pas juste `getBoundingClientRect` qui ne voyait rien) :
  9 énoncés d'exercice contenaient `&lt;b&gt;terme&lt;/b&gt;`
  (littéralement affiché « <b>terme</b> » à l'écran, pas mis en gras)
  au lieu de vraies balises `<b>`/`</b>`.
- **Cause racine, remontée au 22/10/2026** : le script d'échappement
  `<`/`>` de cette date-là protégeait une liste de balises « réellement
  utilisées » (`br`, `span`, `code`, `a`) avant d'échapper tout le
  reste — `b` n'y figurait pas, probablement parce que l'audit de
  l'époque n'avait cherché que dans le contenu des chapitres actifs
  à CE moment-là (JAVA était déjà `active:false` depuis le début,
  donc ses balises `<b>` n'ont jamais été vues par cette recherche,
  et ont été échappées par erreur en même temps que les vrais signes
  `<`/`>` mathématiques du fichier). Resté invisible 2 mois, puisque
  personne ne pouvait tomber dessus.
- Corrigé : les 9 occurrences dans `fiches/java.js` reconverties de
  `&lt;b&gt;`/`&lt;/b&gt;` en `<b>`/`</b>` ; `scripts/check-content-
  escaping.js` (`TAG_RE`) mis à jour pour protéger aussi `b` désormais
  — un futur passage d'échappement automatique ne recassera plus ce
  genre de balise.
- Testé (Playwright, 320/390px, paginé/continu, les 9 chapitres) :
  JAVA passe de 32px/67px de débordement à 0px, `<b>` bien rendu en
  gras (vérifié capture d'écran) ; accueil et tiroir de menu
  affichent bien les 3 chapitres réactivés ; `scripts/check-
  versions.sh` et `scripts/check-content-escaping.js` au vert ; les
  3 résidus de 9-18px sur LOGIQUE/CALCULUS/ANALYSE à 320px sont
  l'artefact KaTeX déjà documenté (disparaît à 390px et en production
  avec un vrai réseau), inchangés par ce ship.

## Nouveau chapitre TOPOLOGIE, amorce minimale pour la L2 (18/12/2026, demande explicite)

- Demande (vocal, reformulé) : réactiver PROBABILITÉS/STATISTIQUES/JAVA
  (fait ci-dessus, v171) « et on va en rajouter un minimal sur les 4-5
  premières pages de la topologie pour la L2 ». Aucun document de
  topologie trouvé sur le Drive (recherche par titre et par recherche
  plein texte sur "topologie"/"espace métrique") — question posée
  explicitement à Pierre plutôt que de deviner/écrire du contenu
  standard sans source (discipline du projet depuis le premier
  chantier de contenu, jamais transgressée) : il a choisi de partager
  lui-même un document plutôt que de me laisser rédiger du contenu
  générique ou reporter. Document reçu en pièce jointe directe dans le
  chat (pas via Drive cette fois) : « Introduction à la Topologie »,
  Francis Nier & Dragoş Iftimie, Licence de Mathématiques, Université
  de Rennes 1 (150 pages).
- Scope volontairement réduit à "4-5 pages" (demande explicite
  "minimal") : tout le §1.1 "Espaces métriques" du Chapitre 1 (pages 1
  à 6 du polycopié) — Définitions de la distance, Propriétés de la
  distance, Boules (ouvertes/fermées), Parties bornées/fonctions
  bornées, Exemples (distances usuelles sur \(\mathbb{K}^n\), distance
  triviale...), Distance entre deux parties/diamètre, Norme/espaces
  vectoriels normés. Arrêt volontaire juste avant §1.2 "Espaces
  topologiques" (page 7) — borné à la fin d'une sous-section complète
  plutôt que coupé en plein milieu d'une notion, cohérent avec la
  méthode déjà suivie sur tous les chantiers de contenu précédents.
- Nouveau fichier `fiches/topologie.js` (13 questions, 5 sections — une
  question par définition/proposition du §1.1, pas de section de
  synthèse combinée cette fois, contenu trop réduit pour que ça ait un
  sens). Deux pièges du cours repris explicitement en question : la
  positivité \(d(x,y)\geq0\) (et \(\|x\|\geq0\) pour la norme, Exemple
  symétrique) n'est PAS un axiome indépendant mais une conséquence des
  trois autres ; \(d(A,B)=0\) entre deux parties n'implique PAS
  \(A=B\) (exemple \(A=\{0\}\), \(B=\{1/(n+1)\}\) du cours).
- Nouveau chapitre câblé exactement comme RÉFLEXES LÉVY (14/11/2026,
  le précédent chapitre ajouté) : entrée dans `chapters.js`
  (`active:true` d'emblée — contrairement aux chapitres de cours
  classiques, pas de notion de "pas encore donné cette année" ici),
  `CHAPTER_STATE_KEYS` (menu.js, `l1maths_topologie_state`, resté un
  objet à compléter à la main, pas dérivé de chapters.js),
  `CHAPTER_FICHE_FILES`/`ACTIVE_CHAPTER_IDS` (sw.js),
  `fiches/topologie.html` cloné du gabarit standard. **Pas de nouvelle
  pièce d'armure du chevalier** (knight.js/`KNIGHT_PIECES`) : comme
  RÉFLEXES LÉVY, l'armure complète (8 pièces) existe déjà pour les 8
  premiers chapitres — un 9e/10e chapitre "bonus" n'a simplement pas de
  pièce associée, `app.js`/`renderChapters` gère déjà ce cas sans rien
  à ajouter (`pieceHTML` reste vide si aucune pièce ne correspond).
- Piège de syntaxe rencontré en écrivant le contenu : plusieurs options
  utilisaient une notation avec "prime" (\(x_0'\), \(r'\)) — une
  apostrophe DROITE à l'intérieur d'une chaîne JS elle-même délimitée
  par des apostrophes droites casse la chaîne (`SyntaxError` à la
  compilation, détecté par `node -c` avant même de tester dans un
  navigateur). Corrigé en renommant \(x_0'\)/\(r'\) en \(x_1\)/\(r_1\)
  (évite complètement l'apostrophe) plutôt qu'en échappant — plus
  propre et sans risque de récidive sur ce fichier. Réflexe à garder
  pour tout futur contenu utilisant une notation "prime" en LaTeX :
  préférer un indice différent (\(x_1\), \(r_2\)...) à l'apostrophe
  dans la chaîne JS source.
- Testé (Playwright, 320/390px, paginé/continu) : 13 exercices/5
  sections rendus, zéro `\(`/`\)` brut, zéro `.katex-error`, zéro
  débordement ; accueil, tiroir de menu et navigation précédent/suivant
  (TOPOLOGIE entre RÉFLEXES LÉVY et LOGIQUE, qui boucle) affichent bien
  le nouveau chapitre ; réponse testée en direct sur l'exercice 1
  (option fausse \(d(x,y)\geq0\) → `wrongExplain` spécifique affiché,
  KaTeX et l'entité `&gt;` d'une autre option rendus correctement) ;
  validation Node (13 exercices, 5 sections, aucun id dupliqué, aucune
  section orpheline/vide, 3 options partout, `wrongExplain` complet) ;
  `scripts/check-versions.sh` et `scripts/check-content-escaping.js`
  au vert. Ship en v172 (séparé de la v171 réactivation/bugfix JAVA,
  faite juste avant dans la même session).
- Signalé par Pierre pendant ce chantier : « Java disparaît » — pas
  reproduit (JAVA s'affiche normalement partout dans un test propre,
  localStorage vide, zéro erreur console ; code source revérifié
  correct : `active:true` partout, `node -c`/les deux scripts de
  vérification au vert). Hypothèse la plus probable, pas confirmée :
  latence normale de mise à jour du service worker en PWA (déjà
  documentée, cf. section "Mode hors-ligne" plus haut) — son téléphone
  a pu charger une version mise en cache d'avant la réactivation
  (v171 shippée ~11h avant son message) avant que le service worker
  n'ait eu l'occasion de se mettre à jour avec du réseau. Pas de
  correctif de code à ce stade faute de pouvoir reproduire — à
  reprendre si Pierre confirme que ça persiste après un rechargement
  forcé (fermer complètement l'app et la rouvrir, ou forcer un
  rafraîchissement navigateur).
