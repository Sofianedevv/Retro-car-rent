# Refonte UI — journal

Branche `redesign`. Front uniquement : aucun contrôleur, entité, route ni FormType modifié.

## Direction
- **Produit** : location de voitures, motos et vans de collection (mariages, tournages, balades).
- **Caractère** : patiné, exact, cérémonieux.
- **Univers** : catalogue de concours d'élégance : papier ivoire, encre brune, cuir cognac.
- **Palette** : rampe chaude papier → encre (`gray` remappé), accent unique `cognac` #8B4513 (couleur de marque existante).
- **Typo** : Newsreader (titres), Instrument Sans (interface), IBM Plex Mono (méta, fiche technique).
- **Signature** : la plaque de lot `N° 0042 · 1967` (`.rcr-lot`), uniquement sur cartes, fiche et réservation.

## Socle
- `public/template-html/assets/css/rcr.css` : tokens + composants (`rcr-btn`, `rcr-card`, `rcr-lot`, `rcr-specs`, champs, flatpickr).
- `templates/base.html.twig` : config Tailwind CDN (palette, polices, graisses ≤ 600, ombres neutres).
  Remapper `gray`, `indigo`, `amber`, `blue` et `yellow` restyle aussi les classes des FormTypes PHP sans les toucher.
- Passage global (41 templates) : `[#8B4513]` → `cognac`, suppression des `hover:scale`/`translate`, ombres colorées, `transition-all`.

## Partielles et mises en page communes
- `parts/_head_theme.html.twig` : config Tailwind + polices, incluse par `base` et `admin/base`
- `parts/_vehicle_card.html.twig` : la carte véhicule unique (caractéristiques, plaque de lot, cœur `fav` optionnel)
- `parts/_account_head.html.twig` : en-tête et sous-navigation du compte
- `vehicle/_listing_layout.html.twig` : listes voitures / motos / vans / disponibilités
- `security/_auth_layout.html.twig` : connexion / inscription

## Pages réécrites
header, footer, accueil, la maison, contact, collection, listes voitures/motos/vans, disponibilités,
fiche véhicule, réservation, mes réservations, favoris, factures, notifications, profil,
connexion, inscription, 404, compte suspendu, édition d'avis (espacement), pagination.
Admin : thème partagé, barre latérale sombre, majuscules et icônes colorées retirées (pages non réécrites).

## Correctifs front au passage
- `script.js` : gardes contre les éléments absents (2 erreurs console sur chaque page)
- Fiche véhicule : le bouton favori appelait `toggleFavorite`, jamais défini → lien vers `app_favorite_add`
- Mes réservations : `app.flashes('error')` était lu deux fois (messages jamais affichés)

## Invariants à respecter
- `total_price.js` lit le 1er `<form>`, `disabled_range_date.js` le 1er `button[type=submit]` de la page de réservation
- `#daysCount` ne contient que le nombre
- `sortFavorite.js` lit `data-price` sur les enfants directs de `#vehicles-list`
- `check_date.js` : `#search_btn`, `#search_start_date`, `#search_end_date`
- Test fonctionnel : `h1` « Connexion » sur `/login`
