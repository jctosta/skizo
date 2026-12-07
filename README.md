<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/logo/skizo-lockup-dark.svg">
    <img src="docs/assets/logo/skizo-lockup.svg" alt="Skizo" height="64">
  </picture>
</p>

<p align="center">A small language to sketch user interfaces, made for coding agents.</p>

<p align="center">
  <a href="https://jctosta.github.io/skizo/">Documentation</a> ·
  <a href="https://jctosta.github.io/skizo/#elements">Elements</a> ·
  <a href="https://jctosta.github.io/skizo/#examples">Examples</a> ·
  <a href="packages/cli/GUIDE.md">Agent guide</a>
</p>

Skizo (Esperanto for *sketch*) is an indentation-based language for UI sketches. An agent writes one Element on each line. The `skizo` command checks the file, shows it as a clickable Preview page and exports it as shadcn React code.

> Skizo is in alpha. The language and the CLI can change before version 1.0.

## Why Skizo

When you ask a coding agent for a UI mockup, it usually writes full React or HTML. That output is long and slow to change, and the agent adds components, state and styles that you did not ask for. Skizo gives the agent a small, fixed vocabulary instead:

- A sketch is short. The Orders example below is 34 lines of Skizo. Its shadcn export is 264 lines of TSX.
- A Sidebar or a TabBar written one time, before the first Screen, goes on all Screens.
- One sketch fits phones, tablets and desktops. You write one layout. On a phone, a Grid shows one column, a Row puts the children that do not fit on a new line, and a Table scrolls horizontally. The Sidebar is hidden, and a menu button opens it from the left. On a tablet, a Grid shows a maximum of two columns. The export writes the same Tailwind classes. Thus your app changes in the same way.
- Skizo also sketches phone apps. A TabBar is the bottom navigation. `back=` puts a Back button on a Screen, a `floating` Button stays at the bottom right, and a Sheet with `side=bottom` comes up from the bottom. The Preview of a file with a TabBar opens at phone width.
- There is one way to write each thing. Skizo has 34 Element types, and `skizo check` rejects all other types. For a component that Skizo does not have, write `Custom "Name"`.
- `skizo check` shows all errors in one run, each with a hint. An agent can fix the file in one pass.
- The Preview is one HTML file that works offline. Links switch Screens. Buttons open Dialogs and Sheets. Tabs, Menus and Selects work. Charts show as SVG images. A toolbar shows the sketch at desktop, tablet or phone width.
- The export is code that you keep. It imports the shadcn components and the Custom components of your own project. With `--router`, the links use the `Link` component of Next.js or React Router.

## Example

```
Sidebar
  Link "Dashboard" icon=home to=dashboard
  Link "Orders" icon=package to=orders

Screen "Orders" id=orders subtitle="Manage and track customer orders"
  actions
    Button "New order" icon=plus opens=new-order
  Grid cols=3
    Card "Revenue" desc="Last 30 days"
      Stat "$12,450" hint="+12% vs last month" trend=up
    Card "Pending" desc="Awaiting payment"
      actions
        Menu "Pending actions" icon=ellipsis icon-only variant=ghost
          Item "Send reminders"
          Item "Cancel all" destructive
      Badge "18 orders" variant=secondary
    Card "Avg. order value"
      Stat "$86.20"
  Tabs
    Tab "All" active
      Table cols="Order,Customer,Status,Amount"
        | #1042 | Ana Souza | Paid | $120.00
        | #1041 | Bruno Lima | Open | $64.50
    Tab "Open"
      Table cols="Order,Customer,Amount" rows=5
  Dialog "New order" id=new-order desc="Create an order for a customer."
    Input "Customer name" placeholder="Jane Doe"
    Select "Status" options="Open,Paid" value=Open
```

`skizo preview` turns it into this page. The image shows the page at desktop width and at phone width:

<img src="docs/assets/preview-orders.png" alt="The Preview of the Orders Screen at desktop width and at phone width. On the desktop, a Sidebar is on the left and three cards are in one row. On the phone, a menu button replaces the Sidebar and the cards are in one column." width="100%">

The full file is [`examples/orders.skz`](examples/orders.skz). The [documentation](https://jctosta.github.io/skizo/#examples) shows it and five other sketches next to their live Preview and their shadcn export.

### Phone apps

Write a TabBar before the first Screen to sketch a phone app:

```
TabBar
  Link "Trips" icon=plane to=trips
  Link "Profile" icon=user to=profile

Screen "Trips" id=trips
  Card "Lisbon" desc="12 to 18 March"
    footer
      Button "View trip" variant=outline to=lisbon
  Button "New trip" icon=plus floating opens=new-trip
  Sheet "New trip" id=new-trip side=bottom
    Input "Destination"

Screen "Lisbon" id=lisbon back=trips
  List items="Day 1: Alfama,Day 2: Belém"

Screen "Profile" id=profile
  Button "Sign out" variant=outline
```

Each Screen shows the TabBar at the bottom, and the Link of the current Screen is active. The Lisbon Screen has a Back button before its title. The "New trip" Button stays at the bottom right, above the TabBar, and opens a Sheet from the bottom. A file can have a Sidebar and a TabBar. Then a phone shows the TabBar, and a tablet or a desktop shows the Sidebar. The full example is [`examples/trips.skz`](examples/trips.skz).

## Install

You need Node.js 22.12 or later and Git. Skizo installs from a Git tag. Always put the tag in the install command, so that each install gets the same release.

With pnpm (recommended):

```sh
pnpm add -g github:jctosta/skizo#v0.5.0-alpha.1
```

With npm:

```sh
npm install -g --allow-git=all github:jctosta/skizo#v0.5.0-alpha.1
```

The tag points to a commit on the `release` branch. That commit holds only the built CLI. It has no install scripts and no dependencies. To pin one exact build, use the commit hash of the tag instead of the tag. The [install section](https://jctosta.github.io/skizo/#getting-started) of the documentation shows how.

## Usage

The install gives two commands: `skizo` and its short alias `skz`.

```sh
skizo guide                                              # print the language reference for agents
skizo check orders.skz                                   # show all errors, each with a hint
skizo check orders.skz --json                            # the same errors as JSON
skizo preview orders.skz                                 # write orders.html, one offline page
skizo preview orders.skz --watch                         # serve the page and reload it on each save
skizo preview orders.skz --viewport phone                # open the page at phone width (desktop, tablet, phone)
skizo export orders.skz --target shadcn --out src/screens   # write one .tsx file for each Screen
skizo export orders.skz --target shadcn --router next       # write the links with Link from next/link
skizo export orders.skz --target shadcn --router react-router   # write the links with Link from react-router
```

A shared Sidebar becomes one more file, `app-sidebar.tsx`, and a TabBar becomes `app-tab-bar.tsx`. `preview` and `export` do not accept a file that fails `check`. The exit code is 0 for success, 1 when the file has errors, and 2 when the command is not correct or Skizo cannot read the file.

## Use Skizo with an agent

`skizo guide` prints the full language in about 1,350 tokens. Add these lines to the instructions for your agent, for example in `AGENTS.md` or `CLAUDE.md`:

```
Before you write UI code, make a sketch in Skizo:
1. Run `skizo guide` and read the Guide.
2. Write the sketch in <name>.skz.
3. Run `skizo check <name>.skz`. Fix all errors. Do this step again until the command shows no errors.
4. Run `skizo preview <name>.skz` and give me the HTML file.
```

While the agent works, keep `skizo preview <name>.skz --watch` open. The page reloads after each save that passes `check`.

## Elements

| Group | Element types |
|---|---|
| Screens and navigation | [Screen](https://jctosta.github.io/skizo/#screen), [Sidebar, Link](https://jctosta.github.io/skizo/#sidebar), [TabBar](https://jctosta.github.io/skizo/#tabbar) |
| Layout | [Stack, Row](https://jctosta.github.io/skizo/#stack), [Grid](https://jctosta.github.io/skizo/#grid), [Separator](https://jctosta.github.io/skizo/#separator), [Card](https://jctosta.github.io/skizo/#card), [Tabs, Tab](https://jctosta.github.io/skizo/#tabs) |
| Content | [Heading](https://jctosta.github.io/skizo/#heading), [Text](https://jctosta.github.io/skizo/#text), [Stat](https://jctosta.github.io/skizo/#stat), [Badge](https://jctosta.github.io/skizo/#badge), [Avatar](https://jctosta.github.io/skizo/#avatar), [Image](https://jctosta.github.io/skizo/#image), [Alert](https://jctosta.github.io/skizo/#alert), [Progress](https://jctosta.github.io/skizo/#progress), [Table](https://jctosta.github.io/skizo/#table), [List](https://jctosta.github.io/skizo/#list), [Chart](https://jctosta.github.io/skizo/#chart) |
| Actions and forms | [Button](https://jctosta.github.io/skizo/#button), [Input](https://jctosta.github.io/skizo/#input), [Textarea](https://jctosta.github.io/skizo/#textarea), [Select](https://jctosta.github.io/skizo/#select), [Checkbox, Switch](https://jctosta.github.io/skizo/#checkbox), [Radio](https://jctosta.github.io/skizo/#radio) |
| Overlays | [Dialog](https://jctosta.github.io/skizo/#dialog), [Sheet](https://jctosta.github.io/skizo/#sheet), [Menu, Item](https://jctosta.github.io/skizo/#menu) |
| Your components | [Custom](https://jctosta.github.io/skizo/#custom) |

The [Element reference](https://jctosta.github.io/skizo/#elements) shows the props, the rules and a live Preview for each type.

## How it works

```mermaid
flowchart LR
  source[".skz file"] --> parser["Parser"] --> ast["AST"] --> validator["Validator"]
  validator -- errors --> check["skizo check"]
  validator --> preview["Preview Backend"] --> html["One offline HTML page"]
  validator --> shadcn["shadcn Export target"] --> tsx["One .tsx file per Screen"]
```

The repository has two packages:

- `packages/core` holds the parser, the AST and the validator. It uses no Node.js APIs, so a browser can run it too. It is private and not published.
- `packages/cli` is `@jctosta/skizo`. It holds the commands, the two Backends and the Guide, and it bundles `core`.

The AST is the contract between the two. The Backends never read the source text, and the validator knows nothing about the Backends.

## Development

You need Node.js 22.18 or later and pnpm 12. The slow tests also need the Chromium build of Playwright.

```sh
pnpm install
pnpm exec playwright install chromium   # once, for the slow tests
pnpm test          # fast tests, in process (about 1 second)
pnpm test:slow     # browser, type-check and package tests
pnpm test:all      # all tests
pnpm typecheck
pnpm build         # build packages/cli/dist
pnpm build:docs    # build docs/index.html from docs/content.mjs, the schemas and examples/
```

The tests call the CLI in process and compare its output with golden files in `packages/cli/test/fixtures/`. [`packages/cli/GUIDE.md`](packages/cli/GUIDE.md) is the language reference that `skizo guide` prints. [`GLOSSARY.md`](GLOSSARY.md) defines the terms.

To make a release:

1. Change `version` in `packages/cli/package.json` and commit.
2. Run `pnpm release`. The command runs all tests, commits the built CLI to the `release` branch, tags it, and installs the tag from Git to make sure that it works.
3. Push the branch and the tag with the command that `pnpm release` prints.

## License

[MIT](LICENSE). The icons come from [Lucide](https://lucide.dev) (ISC license). The package includes the Lucide license as `assets/LICENSE-lucide.txt`.
