# Atelier OS — The Emerald Thread

[View the live publication](https://nishitakacanva-cmd.github.io/) · [Visual audit](VISUAL_AUDIT.md)

A continuous-scroll case study for Farah Khan World × ISDI. Sixty narrative sections connect brand understanding, research, strategy, system structure, design evolution and the detailed Sales experience.

## Develop

Node.js 22.12+ and pnpm are required.

```sh
pnpm install
pnpm dev
```

## Build

```sh
pnpm build
pnpm preview
```

The build checks TypeScript, bundles the publication, prerenders all sixty sections and verifies linked local assets. Essential content is available without JavaScript.

## Publish on GitHub Pages

```sh
pnpm build
pnpm package:pages
```

Commit the generated `docs/` directory. GitHub Pages serves `main` → `/docs` at the account's root Pages domain. All assets and fonts are hosted locally.

## Source organization

- `src/App.tsx` assembles the publication.
- `src/components/` contains the editorial compositions, research graphics, design evolution, original-library icon presentation and product specimens.
- `src/data/` contains sixty narrative records, source mappings, exact product tokens and original crop coordinates.
- `public/assets/` retains original Figma and research images, campaign imagery, Indian textile references, fonts, licenses and a source manifest.
- `scripts/` contains the prerender, static verification and Pages packaging steps.
- `docs/` is the checked, publishable static site.

## Design and evidence

Publication typography follows the supplied pitch: Instrument Serif and Montserrat. Product specimens retain Source Serif 4 and Poppins. The four-stage process distinguishes twelve initial role explorations from the two detailed Sales perspectives. Original product pixels are preserved; source crops remain inspectable at full resolution.

Research reports, design examples and proposed evaluation are identified in the narrative. Image provenance and credits are included in the asset manifest and Sources & credits section. Brand imagery and product designs retain their owners' rights. Font licenses are bundled. Historical textile images are credited to The Metropolitan Museum of Art's Open Access collection.

The supplied research documents and private working notes are excluded from this repository.
