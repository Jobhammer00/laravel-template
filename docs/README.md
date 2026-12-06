# Documentatie

Dit project is gemaakt uit de CODE14 Laravel-template (via Route14 of met
"Use this template" op GitHub). Lees eerst het harnas: `docs/harnas/CLAUDE.md`.

- `besluiten.md`: elk besluit met de reden en de datum.
- `openstaand.md`: open vragen.

## Wat er vanaf dag één in zit

- Laravel 13 met de React + Inertia-starterkit (Fortify, Wayfinder, TypeScript, Tailwind 4).
- Inloggen, wachtwoord vergeten, 2FA en passkeys via Fortify. Registratie staat uit: een admin nodigt gebruikers uit.
- Rollen en rechten met `spatie/laravel-permission`. Rechten staan als enum in `app/Enums/Permission.php`, rollen in `app/Enums/Role.php`. Admin krijgt altijd alle rechten. Een rol is een sjabloon: per gebruiker mag je afwijken.
- Horizon, Sentry, `spatie/laravel-data`, `spatie/laravel-activitylog` en de healthpagina (`spatie/laravel-health` op `/health`, alleen ingelogd). Oh Dear leest de checks op `/oh-dear-health-check-results` zodra `OH_DEAR_HEALTH_CHECK_SECRET` gezet is.
- Pest, Pint en PHPStan op level 8 (Larastan). Vitest met React Testing Library, ESLint en Prettier voor de frontend.
- shadcn/ui-componenten (React) in `resources/js/components/ui`, eigen componenten in `resources/js/components/<Naam>.tsx`, hooks in `resources/js/hooks`. React-schermen uit Route14 gebruiken dezelfde imports (`@/components/ui/...`, `@/components/<Naam>`, `@/lib/...`) en werken hier zonder ombouw.
- Storybook: `npm run storybook` (lokaal op poort 6006) en `npm run build-storybook`. Elk eigen component en elk gebruikt shadcn/ui-component heeft een story naast het component (`<Naam>.stories.tsx`). Storybook bouwt met `.storybook/vite.config.ts`, zonder backend; de Wayfinder-helpers moeten wel gegenereerd zijn (`php artisan wayfinder:generate --with-form`, of eerst `npm run build`).
- De hulpbestanden van de prototype-kit van Route14, op hetzelfde pad als daar: `reveal()`, `useReveal` en `useScrollProgress` (`resources/js/lib/reveal.ts`, `resources/js/hooks`, de looks in `resources/css/motion.css`), `SplitText`, `Marquee`, `Parallax` en `CountUp` (`resources/js/components/motion/*.tsx`), `BrandAsset` en `asset()` (de assets van het design system in `public/images/design`) en `stock` (stockfoto's in `public/images/stock`). Route14 is de bron: de design-system-export overschrijft ze, dus pas ze daar aan, niet hier. Daarom slaan ESLint en Prettier ze over. Elk heeft een story.
- Teksten via `trans('<bestand>.<sleutel>')` en `transChoice()` uit `@/lib/i18n`: ze lezen `lang/nl/<bestand>.php` (via de Vite-plugin `resources/js/lib/lang-plugin.ts`), dezelfde teksten als de backend. Een scherm uit Route14 krijgt zijn teksten zo.

## Thema

`resources/css/theme.css` bevat alleen de tokens van het design system: de shadcn-kleuren, `--radius`, `--shadow`, `success`/`warning`/`info`, de sidebar, `--font-sans`/`--font-display` en de typeschaal (`--type-<naam>-size|leading|weight|tracking|font`). `app.css` vertaalt die naar Tailwind en leidt er de afgeleide kleuren uit af.
Route14 vervangt `theme.css` per project met het design system van de klant (als PR). De waarden die er nu in staan zijn neutrale plaatshouders: nooit zo opleveren (`docs/harnas/rules/theming.md`).

## Nog per project te doen

- Thema (zie hierboven) en `APP_NAME`.
- Eigen rollen en rechten in de enums. `PermissionSeeder` maakt ze bij elke deploy aan.
- Healthchecks voor elke externe koppeling (`app/Providers/HealthServiceProvider.php`).
- Deploy en omgevingen: niet in de template, want dat verschilt per klant.
