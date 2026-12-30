# Design system starter

Accessible React components to start a project from. Colours, fonts and corners live in one theme file, so the same parts can carry a different brand.

**[See the live site](https://design-system-starter-theta.vercel.app/)** for every component, its states and how to use it.

[![The live site, with a filter on the left and a drawing for each part](doc/overview.png)](https://design-system-starter-theta.vercel.app/)

## What's inside

- **Components:** [button](https://design-system-starter-theta.vercel.app/#button), [text field](https://design-system-starter-theta.vercel.app/#text-field), [cards](https://design-system-starter-theta.vercel.app/#card), [steps](https://design-system-starter-theta.vercel.app/#steps), [page overlay](https://design-system-starter-theta.vercel.app/#overlay) and more
- **Patterns:** a [gift card order](https://design-system-starter-theta.vercel.app/#gift-order) and a [payment screen](https://design-system-starter-theta.vercel.app/#payment), both demos
- **Themes:** Signature and Plain, or [start a new brand](https://design-system-starter-theta.vercel.app/#new-brand)
- **Accessibility:** built to meet [WCAG 2.2 AA](https://design-system-starter-theta.vercel.app/#accessibility), with contrast tested in every theme

Built with React, TypeScript, Tailwind CSS 4 and Vitest.

## Run it

You need an LTS version of Node.js, such as 24.15 or later.

```sh
git clone https://github.com/MpmookR/design-system-starter.git
cd design-system-starter
npm install
npm run dev
```

Before you push, run `npm test`, `npm run typecheck` and `npm run lint`.

## Find your way around

| Folder | What's in it |
| --- | --- |
| `src/components` | The reusable parts, with their tests |
| `src/theme` | One file per brand, and the contrast tests |
| `src/demo` | The live site. Add new parts to `catalogue.ts` |
