# OriaConnect Technologies

Site Next.js App Router bilingue français / anglais américain.

## Développement

```bash
npm ci
npm run dev
```

Le site est servi sur `http://localhost:3000`. Les routes publiques sont :

- `/fr` et `/fr/contact` pour le français ;
- `/en` et `/en/contact` pour l’anglais américain.

La racine redirige vers la langue préférée enregistrée. Sans préférence, elle
utilise la langue du navigateur (`Accept-Language`) et choisit le français par
défaut si aucune langue prise en charge n’est détectée.

## Traductions et langue

- `src/messages/fr.json` et `src/messages/en.json` contiennent les textes
  visibles, les libellés accessibles et les métadonnées localisées.
- `src/lib/i18n.ts` définit les langues, les dictionnaires, la détection et les
  constantes de préférence.
- `src/proxy.ts` gère les redirections, le cookie de préférence et le contexte
  de langue des pages introuvables.
- `src/components/language-switcher.tsx` permet de changer de langue et de
  mémoriser le choix pendant un an.

Les nouveaux textes visibles doivent être ajoutés aux deux dictionnaires, puis
consommés par les composants via le dictionnaire fourni par la route.

## SEO et contrôles

Les métadonnées, URL canoniques, liens `hreflang`, plan du site et aperçus
Open Graph/Twitter sont localisés. Les images Open Graph sont générées par
`src/app/[lang]/opengraph-image.tsx`.

```bash
npm run lint
npm run build
```

Le rapport d’audit des textes localisés est dans
[`docs/i18n-audit.md`](./docs/i18n-audit.md).
