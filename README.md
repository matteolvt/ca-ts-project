# CA-TS Project — Technical Test

Application web front-end consommant l'API [restful-api.dev](https://api.restful-api.dev).

## Stack

- React 18 + Vite
- React Router DOM
- CSS vanilla (colocalisé par composant)

## Structure

src/
├── components/
│ ├── ProductCard/
│ └── ProductDetail/
├── pages/
│ ├── ListPage/
│ └── DetailPage/
└── services/
└── api.js

## Lancer le projet

```bash
npm install
npm run dev
```

L'application sera disponible sur `http://localhost:5173`.

## Choix techniques

- **Séparation des responsabilités** : les appels API sont centralisés dans `services/api.js`. Les composants ne savent pas d'où viennent les données.
- **Smart / Dumb components** : les pages (`ListPage`, `DetailPage`) gèrent le fetch et l'état. Les composants (`ProductCard`, `ProductDetail`) se contentent d'afficher les données reçues en props.
- **Gestion des erreurs** : chaque appel API gère les états `loading`, `error` et `data` explicitement.
- **Données hétérogènes** : le champ `data` de l'API variant selon les objets, l'affichage est dynamique via `Object.entries()`.

## Note

L'API publique est limitée à 50 requêtes/24h. En cas de dépassement, passer `USE_MOCK` à `true` dans `services/api.js` pour utiliser les données de test locales.
