# Site BDE Pôle Sup — front (React + Vite)

Intégration de la maquette Figma « Site BDE Pôle Sup » : site public responsive (mobile et desktop) et espace d'administration.

## Lancer en local
```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # vérification TypeScript + build de production dans dist/
```
Par défaut (`VITE_API_URL=mock` ou absent), le site tourne en **mode démo** : données de `src/mocks/`, et l'admin (`/admin`) accepte n'importe quel identifiant.
Pour utiliser l'API Symfony (`../api`) : créer `.env.local` avec `VITE_API_URL=` (vide). Vite relaie alors `/api` et `/uploads` vers `http://127.0.0.1:8000` (modifiable avec `API_PROXY_TARGET`).

## Pages
| Adresse | Page |
|---|---|
| `/` | Accueil : annonce importante, À la une, compte à rebours croisière, à venir, sondage, photos, raccourcis |
| `/agenda`, `/agenda/:slug` | Agenda (filtres, mois, événements passés, abonnement .ics) et fiche événement (billetterie HelloAsso) |
| `/vie-etudiante` | Hub Vie étudiante |
| `/vie-etudiante/:slug` | Pages de contenu : `guide-de-rentree` (étapes, plan des locaux, contacts), `prevention`, `bons-plans`, `faq`, `bureaux-et-clubs` |
| `/le-bde`, `/le-bde/equipe` | Le BDE ; équipe et référents par filière |
| `/le-bde/:slug` | `qui-sommes-nous`, `nous-rejoindre`, `anciens-bureaux` |
| `/ton-avis` | Sondage en cours (vote), boîte à idées, résultats publiés |
| `/contact` | Formulaire de contact, autres moyens, formulaires de réservation |
| `/mentions-legales`, 404 | |
| `/admin` | Administration (connexion requise) |

## Structure
- `src/pages` : pages du site ; `src/pages/admin` : écrans d'administration (chargés à la demande)
- `src/components` : en-tête, menu, pied de page, billet, compte à rebours, FAQ, blocs de contenu (`Blocks.tsx`), formulaires d'admin (`admin/`)
- `src/api` : `client.ts` (fetch + cookies), `index.ts` (site public), `admin.ts` (administration). C'est le seul endroit à brancher sur Symfony.
- `src/types` : modèles partagés avec l'API (`BdeEvent`, `Poll`, `ContentPage`/`Block`…)
- `src/mocks` : données de démonstration (reprises de la maquette)
- `src/styles` : `tokens.css` (variables Figma), `base.css`, `ui.css` (composants), `layout.css`, `pages.css`, `admin.css`

Les pages de contenu (guide, prévention, BDE…) sont des **blocs** (`text`, `steps`, `bullets`, `numbers`, `callout`, `cards`, `faq`, `map`, `contacts`, `stats`, `links`, `timeline`, `cta`), stockés en JSON côté API et éditables dans l'admin. Le bloc `map` affiche « Plan à venir » tant qu'aucune image n'est envoyée.

## Endpoints attendus côté Symfony
Public :
| Méthode | Route | Usage |
|---|---|---|
| GET | /api/announcements | annonces (`important`, `publishedAt`, `expiresAt`, `link`) |
| GET | /api/events?from=&to=&past=1 | événements (BDE et établissement) |
| GET | /api/events/{slug} | fiche événement |
| GET | /api/events/featured | événement « À la une » |
| GET | /api/events.ics | flux iCalendar (abonnement à l'agenda) |
| GET | /api/pages/{slug} | page de contenu (blocs) |
| GET | /api/countdown | compte à rebours croisière |
| GET | /api/album | photos « En images » |
| GET | /api/team | équipe et référents |
| GET | /api/links | liens contact, formulaires, réseaux |
| GET | /api/polls | sondages (`status`: open/closed, `decision`) |
| POST | /api/polls/{id}/votes | voter `{ optionId }` (un vote par personne, anonyme) |
| POST | /api/ideas | boîte à idées `{ text }` |
| POST | /api/contact | formulaire `{ subject, message, email }` |

Administration (session Symfony, `ROLE_ADMIN`, en-tête `X-Requested-With: fetch` sur les écritures) :
| Méthode | Route |
|---|---|
| POST | /api/login, /api/logout ; GET /api/me |
| GET, POST | /api/admin/{announcements,events,polls,team,links,pages} |
| PUT, DELETE | /api/admin/{ressource}/{id} (pages : `{slug}`) |
| GET, PUT | /api/admin/countdown, /api/admin/album |
| GET | /api/admin/messages ; PATCH, DELETE /api/admin/messages/{id} |
| POST | /api/admin/uploads (multipart `file`, renvoie `{ url }`) |

Sécurité côté API (détails dans `../api/README.md`) : rate limiting sur `/api/login`, `/api/contact`, `/api/ideas` et les votes ; validation et assainissement côté serveur (le front ne rend jamais de HTML brut) ; images limitées en type et en taille ; cookies `Secure`, `HttpOnly`, `SameSite=Lax`.

## Assistance prioritaire

L'admin affiche en permanence un bouton « Assistance du site » (badge « Prioritaire ») vers la page de contact du développeur. Le lien ajoute ces paramètres, sans aucune donnée personnelle :
`?site=bde_sd&priorite=prioritaire&origine=admin&section=<écran admin ouvert>`.
L'adresse et l'identifiant se règlent dans `.env.local` (`VITE_ASSISTANCE_URL`, `VITE_ASSISTANCE_SITE`) ; valeurs par défaut dans `src/config/site.ts`.

## Version de test sur GitHub Pages

GitHub Pages ne sert que des fichiers statiques : la version publiée tourne en **mode démo** (données de la maquette, sans API). L'admin y est accessible avec n'importe quel e-mail, et les modifications sont perdues au rechargement.

1. Crée un dépôt GitHub (public, ou privé avec un compte Pro) et pousse ce dossier sur la branche `main`.
2. Dans le dépôt : Settings → Pages → Source : **GitHub Actions**.
3. Le workflow `.github/workflows/pages.yml` construit et publie le site à chaque push. Adresse : `https://<ton-compte>.github.io/<nom-du-depot>/`.

`VITE_BASE` donne le sous-dossier de publication, et `404.html` (copie d'`index.html`) permet d'ouvrir directement une adresse comme `/agenda/...`.
