# Besluiten

| # | Besluit | Reden | Datum |
|---|---------|-------|-------|
| B1 | **Geen `code14/quality-watch-health`.** De healthchecks lopen via `spatie/laravel-health`, waar dat package op gebouwd was. Oh Dear leest ze op het eigen endpoint van spatie. Wijkt af van `docs/harnas/rules/packages.md`. | Keuze van de developer: geen privé GitLab-registry en geen token nodig om de template of een project te installeren. | 11-11-2026 |
| B2 | **React in plaats van Vue.** De template volgt de Laravel React + Inertia-starterkit met shadcn/ui en Storybook. De shadcn/ui-componenten zijn opnieuw gegenereerd; de shadcn-vue-componenten zonder React-tegenhanger (attachment, marker, questionnaire, stepper, tags-input, pin-input, range-calendar, number-field, combobox) zijn weg: input-otp, calendar `mode="range"` en popover + command dekken die rollen. | Route14 B242: designs uit Claude Design en de prototypes zijn React, dus ze gaan zonder vertaalslag de code in. Storybook laat de componenten lokaal zien, ook met lokale modellen; de repo blijft de enige bron. | 04-12-2026 |
