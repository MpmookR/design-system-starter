# Design system starter

A reusable set of React components to start a project from, with a reference site to browse them. Colours, fonts and corners live in one theme file, so the same parts can carry a different brand.

![The overview in the Signature theme, with a filter and groups on the left and a drawing for each part](doc/overview.png)

![The text field page in the Plain theme, found by filtering for “error”](doc/filter.png)

## What's inside

| Group | Parts |
| --- | --- |
| Foundations | Colour, type and corners |
| Components | Action row, address, button, card, card grid, product card, warning card, card details, checkbox, page overlay, steps, summary, text field and wallet buttons |
| Patterns | A gift card order in three steps, and a payment screen |
| Themes | Signature and Plain |

## Run it

You need an LTS version of Node.js, such as 24.15 or later.

```sh
git clone https://github.com/MpmookR/design-system-starter.git
cd design-system-starter
npm install
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

| Task | Command |
| --- | --- |
| Tests, including contrast for every theme | `npm test` |
| Types | `npm run typecheck` |
| Lint | `npm run lint` |
| Build | `npm run build` |

Built with React, TypeScript, Tailwind CSS 4 and Vitest.

## Find a part

Each part on the reference site has its own page and link, such as `#button`.

- **Filter** matches names and what's on the page, so "error" finds the text field.
- **Overview** shows every part as a drawing, in the same groups as the sidebar.
- **Display** changes the theme, corners and text size everywhere.

To add a part, write its page in `src/demo/pages`, draw it in `src/demo/illustrations.tsx`, and add an entry to `src/demo/catalogue.ts`. The sidebar, overview, filter and accessibility tests pick it up from there.

## Start a new brand

1. Copy `src/theme/plain.css`, rename it, and change the name in `[data-theme='…']`.
2. Change the values. Keep colours as six-digit hex, so the tests can read them.
3. Import the file in `src/index.css`.
4. In `index.html`, set `data-theme` to the new name, and `data-corners` to `pill` or `smooth`.
5. Run `npm test`. It fails if any text is under 4.5:1, or any edge or focus ring is under 3:1.

To reuse the components in another project, copy `src/components`, `src/lib/cn.ts`, `src/theme` and `src/index.css`. To run their tests there too, copy `src/lib/contrast.ts` and `src/test`.

They need `tailwindcss`, `class-variance-authority`, `clsx`, `tailwind-merge` and `lucide-react`, and the `@` import path from `vite.config.ts`.

## How each part behaves

### At different sizes

Components measure the space they're in, not the screen, so they also work in a side panel or a split view. The breakpoints are in `rem`, so enlarged text gets the narrow layout instead of being cut off.

| Component | Narrow | Wide |
| --- | --- | --- |
| `StepLayout` | A progress bar above the content, which opens the full list | From 56rem, the full list beside the content |
| `ActionRow` | Main button full width, with the way back under it | From 28rem, main button in the right half, way back on the left |
| `TextField` | Full width | Full width. Its text stays 16px, because iPhones zoom in on anything smaller |
| `AddressFields` | One field per row | From 24rem, town and postcode side by side |
| `CardDetails` | One field per row | From 24rem, expiry date and security code side by side |
| `Button` | At least 44px tall. The label wraps when text is enlarged | The same |

### Text field

- From top to bottom: label, input, hint, error. The hint stays when an error appears, because it often holds the limits.
- Use a hint for anything someone needs while they type. Use a `placeholder` only for an example of a familiar format, such as MM/YY, because it goes once they start.
- All four are linked, so screen readers read the hint and error with the field.
- `useField` shows an error when someone leaves a field with something wrong in it, not while they type for the first time. After that, it updates as they correct it.
- An empty field isn't wrong until someone tries to go on, such as by pressing Next.
- Labels and hints start 16px in, level with the text inside the field.

### Button

- **Not ready:** looks inactive but can still be pressed, so the form can explain what's missing. Screen readers call it unavailable, so the form must move focus to the first problem.
- **Loading:** ignores more presses, keeps focus and reads out its new label.
- **Disabled:** can't be pressed or focused. Use it only when the reason is already clear on screen.

### Summary

- The total always shows. The heading opens the full list.
- While closed, the list is hidden from the keyboard and screen readers too.

### Card details

- Examples sit inside the fields, and errors appear underneath. The labels always stay.
- `useCardDetails` holds the values, adds the spaces and slash, and checks length, check digit and expiry date.
- It lets browsers fill in a saved card, and knows Amex has 15 digits and a longer security code.
- For real payments, use your payment provider's own card fields, so card numbers never reach your code.

### Address

- UK addresses. `purpose` tells browsers whether to fill in the billing or delivery address.
- If you already have an address, offer it first with a `Checkbox`, as the payment pattern does.

### Checkbox

- One yes or no choice. The whole row can be pressed.

### Page overlay

- Opens over the page as a native `dialog`. Close it with its button, Escape or a press outside.
- Focus moves to the title, stays inside, and goes back to where it was.

### Card

- 20px of space inside, or 16px around fields and steps, which bring space of their own.

### Product card

- Put several in a `CardGrid`. It's a list with equal heights, so the prices line up and screen readers say how many there are.
- The name links to the product, and the whole card opens it.
- Once one is added, the plus becomes a quantity picker. The new number is read out.
- `isLoading` ignores more presses. `isSoldOut` fades the picture, adds a "Sold out" label and turns the add button off.

### Warning card

- A card for something people must not miss, such as an allergy. An icon and hidden text say it's a warning, as well as the colour.

### Wallet buttons

- Apple Pay and Google Pay buttons for demos. They can be pressed, but no payment starts.
- Google's script draws its button. If it's blocked, the button is left out.
- The colours and wording belong to Apple and Google. Only the corners follow the theme.

### Steps

- A step is to do, done or needs attention. Each has its own shape as well as colour.
- Choosing a step from the bar closes the list and returns focus to the bar.

### Payment pattern

- From top to bottom: summary, quick payment, card details, billing address, then the pay button.
- The billing address starts as the delivery address. Unticking it asks for another one.
- It's a demo. No payment starts, and nothing is sent or saved. 4242 4242 4242 4242 goes through and 4000 0000 0000 0002 is declined.

### Corners

- Cards have Figma's 60% corner smoothing, through CSS `corner-shape`. Browsers without it show a normal rounded corner of the same size.
- Fields and buttons are pills or smooth, set once with `data-corners`.

## Accessibility

The target is WCAG 2.2 AA. Focus uses an outline, so it also shows in Windows high contrast mode. Motion stops when someone asks for reduced motion.

## Structure

| Folder | What's in it |
| --- | --- |
| `src/theme` | One file per brand, and the contrast pairs and tests |
| `src/components` | The reusable parts. They know nothing about the demo |
| `src/demo` | The reference site: its catalogue, pages and patterns |
| `src/lib` | Small helpers for class names and contrast |
| `src/test` | Shared test setup. Each test sits beside the file it checks |
| `doc` | The pictures in this README |
