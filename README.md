# Remotion Studio — vidéos de présentation SaaS

Projet [Remotion](https://www.remotion.dev) (React → vidéo MP4).

## Compositions
| ID | Contenu |
|---|---|
| `LoveInfinityPromo` | Vidéo de présentation Love Infinity — 28 s, 1920×1080, 60 i/s, musique originale |
| `HelloWorld`, `Logo`, `Title` | Exemples Remotion |

## Utilisation
```bash
npm ci                     # installer
npm run dev                # Remotion Studio (aperçu)
npm run render:love        # rendu + mixage final → out/love-infinity-promo.mp4
```

## Structure
- `src/LoveInfinity/` : scènes et animations (`Scenes.tsx`, `helpers.tsx`)
- `public/li/` : captures de loveinfinity.app, logo, musique
- `public/fonts/` : Playfair Display + Nunito en local (rendu sans accès à Google Fonts)
- `scripts/music.py` : synthèse de la musique originale (numpy/scipy)
- `livrables/` : MP4 final et musique séparée

Licence Remotion : gratuite jusqu'à 3 personnes, licence entreprise au-delà.
