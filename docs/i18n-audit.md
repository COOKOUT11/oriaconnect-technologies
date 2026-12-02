# Audit des textes traduisibles

## Résultat

Les textes visibles des pages d’accueil, contact, navigation, formulaire,
pied de page, page 404 et métadonnées sont fournis par les dictionnaires
`src/messages/fr.json` et `src/messages/en.json`. Les clés et la structure des
deux fichiers ont été comparées ; aucune clé ne manque dans l’une des langues.

Les composants parcourus sont :

- `src/components/home-page.tsx`
- `src/components/site-header.tsx`
- `src/components/site-footer.tsx`
- `src/components/language-switcher.tsx`
- `src/components/contact-form.tsx`
- `src/app/[lang]/contact/page.tsx`
- `src/app/global-not-found.tsx`
- les routes localisées et la génération des métadonnées sociales

## Corrections réalisées

- Les textes des pages et formulaires sont reliés aux dictionnaires français
  et anglais américain.
- Les libellés de navigation, les textes alternatifs et les commandes
  accessibles (menu, langue, carte) utilisent les traductions.
- Les SVG visibles ne contiennent plus de texte intégré ; les noms de marque
  sont rendus depuis le dictionnaire.
- L’ancienne image sociale française a été remplacée par une image Open Graph
  générée à partir des métadonnées de la langue de la page.
- Les routes de contact et les liens de navigation conservent la langue
  sélectionnée.

Les nombres d’illustration, pictogrammes et signes purement visuels (flèches,
cases cochées, icônes) ne sont pas des libellés à traduire. Les valeurs
dynamiques telles que l’adresse courriel et le numéro de téléphone restent
partagées entre les langues.

## Vérifications

- Parité des clés JSON entre `fr.json` et `en.json`.
- Recherche de texte dans les composants TSX et les SVG référencés.
- `npm run lint`.
- `npm run build`.
- Vérification HTTP des redirections, des deux pages d’accueil et de contact,
  des métadonnées localisées, des images Open Graph, du plan du site et de la
  page 404.
