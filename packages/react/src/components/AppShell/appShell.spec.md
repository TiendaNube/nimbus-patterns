# AppShell Component Contract

> This document defines the public and behavioral contract of the component independently of its implementation technology.

## 1. Purpose

AppShell is the outer frame of an application screen. It places an optional side navigation menu, a sticky header, the page content area and an optional side chat panel in one viewport-height frame, so that every screen built inside it shares the same structure.

Use it:

- as the single root frame of an application screen that needs a side menu, a header, a scrollable page area and, optionally, a side chat panel;
- with `AppShell.Body` wrapping both the page content and `AppShell.Chat`, so that both share the content row.

Do not use it:

- for a section inside a page (use `Page` or `Layout`);
- for transient side content that is not part of the permanent frame (use `SideModal`, which can be anchored to the page content area with its `root` prop).

Related components: `Menu` (passed as `menu`), `Page` (page content inside `AppShell.Body`), `SideModal`, `ChatInput` (content of `AppShell.Chat`).

**Theme groups used throughout this contract**

- _Norte UI themes_: the active Nimbus theme key is exactly `next-norteui` or `next-norteui-dark`.
- _Existing themes_: `base`, `dark`, `next` and `next-dark`.
- _Card layout_: a Norte UI theme is active **and** `AppShell` receives a `menu`.
- _Full-width chat mode_: under the card layout, the collapsed chat takes the Body width and the content card is not displayed. It applies below `md` (B-005) and, from `md`, when the Body cannot hold both cards (B-023).

---

## 2. Anatomy

| Part              | Required | Description                                                                                                                                                                    |
| ----------------- | -------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Root frame        |      Yes | Horizontal frame holding the menu area, the content container and, when open, the menu flyout.                                                                                 |
| Menu area         |       No | Rendered only when `menu` is provided. Sticky, viewport height, width from `menuExpanded`, `menuExpandedWidth` and `menuCollapsedWidth`.                                       |
| Menu flyout       |       No | Overlay copy of the menu, rendered only when `menuBehavior` is `"popover"` and the flyout is open.                                                                             |
| Content container |      Yes | Viewport-height grid (header row and content row) that holds `children`. Configurable through `contentProperties`.                                                             |
| `AppShell.Header` |       No | Sticky header with optional `leftSlot` and `rightSlot`.                                                                                                                        |
| `AppShell.Body`   |       No | Content row. Holds the page content and `AppShell.Chat`.                                                                                                                       |
| Content card      |       No | Under the card layout only: the surface inside `AppShell.Body` that holds the page content and is its scroll container.                                                        |
| `AppShell.Chat`   |       No | Side chat panel inside `AppShell.Body`; collapsed beside the content or expanded as an overlay over the Body area. Under the card layout it is a card beside the content card. |
| Resize handle     |       No | Consumer-owned element passed through `AppShell.Chat`'s `resizeHandle`; rendered right before the chat panel.                                                                  |

### Rules

- The content card exists only under the card layout (B-004). In existing themes `AppShell.Body` keeps its current structure (B-002).
- `AppShell.Chat` is supported inside `AppShell.Body` (§10).
- The resize handle's markup, role, accessible name and interaction belong to the consumer (B-013).
- Under a Norte UI theme `AppShell.Chat` is relocated in the DOM next to the page content; DOM-ancestor semantics of consumer wrappers do not reach it (B-022).

---

## 3. Public API

### Inputs

`AppShell`

| Name                  | Type                                                                                                          | Required | Default                                    | Description                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------------------- | -------: | ------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `children`            | `ReactNode`                                                                                                   |      Yes | —                                          | Content of the content container, normally `AppShell.Header` and `AppShell.Body`.           |
| `menu`                | `ReactNode`                                                                                                   |       No | —                                          | Side menu. Its presence also selects the card layout under Norte UI themes (B-004, B-006).  |
| `menuProperties`      | Box base properties without size, position, border and transition properties                                  |       No | `{ display: { xs: "none", md: "block" } }` | Responsive properties of the menu area. Unchanged.                                          |
| `menuExpanded`        | `boolean`                                                                                                     |       No | `true`                                     | Expanded or collapsed menu width. Unchanged.                                                |
| `menuExpandedWidth`   | Box `width`                                                                                                   |       No | `"240px"`                                  | Unchanged.                                                                                  |
| `menuCollapsedWidth`  | Box `width`                                                                                                   |       No | `"48px"`                                   | Unchanged.                                                                                  |
| `menuBehavior`        | `"inline" \| "popover"`                                                                                       |       No | `"inline"`                                 | Unchanged.                                                                                  |
| `menuFlyout`          | `{ trigger?, open?, defaultOpen?, onOpenChange?, hoverOpenDelayMs?, hoverCloseDelayMs? }` plus Box properties |       No | `{ trigger: "manual" }`                    | Flyout configuration. Unchanged.                                                            |
| `contentProperties`   | Box base properties                                                                                           |       No | —                                          | Properties of the content container; they take precedence over its defaults in every theme. |
| Other HTML attributes | `HTMLAttributes` (except `color`, `style`)                                                                    |       No | —                                          | Applied to the root frame.                                                                  |

`AppShell.Header`

| Name                                                                   | Type           | Required | Default                            | Description                                                       |
| ---------------------------------------------------------------------- | -------------- | -------: | ---------------------------------- | ----------------------------------------------------------------- |
| `leftSlot`                                                             | `ReactNode`    |       No | —                                  | Left content. Unchanged.                                          |
| `rightSlot`                                                            | `ReactNode`    |       No | —                                  | Right content. Unchanged.                                         |
| Box properties (except `display`, `justifyContent`, `position`, `top`) | Box properties |       No | Theme-dependent background (B-003) | Consumer values take precedence over the defaults in every theme. |

`AppShell.Body`

| Name                                            | Type                                          | Required | Default | Description                                                                                                |
| ----------------------------------------------- | --------------------------------------------- | -------: | ------- | ---------------------------------------------------------------------------------------------------------- |
| `children`                                      | `ReactNode`                                   |       No | —       | Page content and, optionally, `AppShell.Chat`.                                                             |
| `onScroll`                                      | scroll event handler                          |       No | —       | Called for scroll of the element that scrolls the page content (B-016).                                    |
| `ref`                                           | ref object or callback ref to an HTML element |       No | —       | Resolves to the Body element, which is not the page scroll container under the card layout (B-017, B-019). |
| Other Box properties (except `display`, `flex`) | Box properties                                |       No | —       | Applied to the Body element (B-018).                                                                       |

`AppShell.Chat`

| Name                                     | Type                 | Required | Default                                                    | Description                                                                                                                                                                                                 |
| ---------------------------------------- | -------------------- | -------: | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`                               | `ReactNode`          |       No | —                                                          | Chat content.                                                                                                                                                                                               |
| `expanded`                               | `boolean`            |       No | —                                                          | Controlled expanded (overlay) state.                                                                                                                                                                        |
| `defaultExpanded`                        | `boolean`            |       No | `false`                                                    | Initial expanded state for uncontrolled use.                                                                                                                                                                |
| `collapsedWidth`                         | Box `maxWidth` value |       No | `{ xs: "360px", xxl: "378px" }` maximum, `"360px"` minimum | Width of the collapsed panel. Unchanged, except under the card layout in the full-width chat mode (below `md`, and from `md` when the Body cannot hold both cards), where it is not applied (B-005, B-023). |
| `resizeHandle`                           | `ReactNode`          |       No | —                                                          | **New.** Consumer-owned resize handle rendered right before the chat panel (B-013, B-014, B-015).                                                                                                           |
| Other Box properties (except `position`) | Box properties       |       No | —                                                          | Applied to the chat panel.                                                                                                                                                                                  |

Exports: `AppShell` (default and named), `AppShellProps`, `useAppShellMenuContext`, `APPSHELL_CHAT_DEFAULT_WIDTH` (`"360px"`). Unchanged.

### Events

| Event                      | Payload                                            | Trigger                                                                                         |
| -------------------------- | -------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `AppShell.Body` `onScroll` | Scroll event whose target is the scrolling element | Scroll of the content card under the card layout; scroll of the Body element otherwise (B-016). |
| `menuFlyout.onOpenChange`  | `open: boolean`                                    | Flyout open state change. Unchanged.                                                            |

### API Rules

- The only new public input is `AppShell.Chat`'s optional `resizeHandle`; omitting it keeps the output unchanged in every theme (B-014).
- No input selects the Norte UI layout; it follows the active theme (B-001) and, for the card layout, the presence of `menu`.
- Consumer-supplied properties keep their current precedence over component defaults in every theme (B-003, B-018).
- AppShell adds no API for anchoring overlays to the content card (B-020).

---

## 4. Variants

| Variant               | Purpose                                                                               | When to use                                                       |
| --------------------- | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Existing-theme layout | Current frame, unchanged                                                              | Automatically under `base`, `dark`, `next`, `next-dark`.          |
| Norte UI card layout  | Page content in a rounded content card over the shell surface, chat as a sibling card | Automatically under a Norte UI theme when `menu` is provided.     |
| Norte UI plain layout | Norte UI shell surfaces without card chrome                                           | Automatically under a Norte UI theme when `menu` is not provided. |

### Rules

- Variants are selected only by the active theme and the presence of `menu`; there is no variant prop (B-001).
- Within the card layout, card chrome depends on the viewport: from the `md` breakpoint (B-004) and below it (B-005).

---

## 5. States

| State                 | Trigger                                                              | Expected behavior                                                                                                                                                                         |
| --------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default               | Render                                                               | Layout per active theme and `menu` presence (B-002 to B-006).                                                                                                                             |
| Menu present / absent | `menu` provided or removed after mount                               | Page and chat content stay mounted (B-009).                                                                                                                                               |
| Theme changed         | Active theme switches between a Norte UI theme and an existing theme | Target layout renders; page and chat content may remount (B-010).                                                                                                                         |
| Chat collapsed        | `expanded` false or unset with `defaultExpanded` false               | Chat panel beside the page content (B-007), or alone at the Body width in the full-width chat mode (B-005, B-023); resize handle rendered when provided, except in that mode (B-013).     |
| Chat expanded         | `expanded` true, or `defaultExpanded` true while uncontrolled        | Overlay over the Body area (B-011); under a Norte UI theme the page content scroll container is locked (B-011); resize handle not rendered (B-015); chat content keeps its state (B-012). |
| Menu flyout open      | `menuBehavior="popover"` and flyout open                             | Unchanged in every theme (B-003).                                                                                                                                                         |

---

## 6. Behavioral Contract

### B-001 - Theme scope

The Norte UI behaviors (B-003 to B-008, B-011's Norte UI branch, B-013's card-layout branch, B-022, B-023) MUST apply only when the active Nimbus theme key is exactly `next-norteui` or `next-norteui-dark`. Any other key, including `next`, `next-dark` and keys that merely start with `next-norteui`, MUST be treated as an existing theme.

### B-002 - Existing-theme invariance

Under `base`, `dark`, `next` and `next-dark`, with or without `menu`, with or without `AppShell.Header`, `AppShell.Body` and `AppShell.Chat` (collapsed or expanded), and with `resizeHandle` omitted, the rendered DOM structure and styles MUST be identical to the output before this contract revision (§15). No wrapper, slot or extra element is added.

### B-003 - Norte UI shell surfaces

Under a Norte UI theme, with or without `menu`:

- the content container background MUST be `neutral-surfaceDisabled`;
- `AppShell.Header` background MUST be `neutral-surfaceDisabled`;
- the menu area MUST have no right border.

Consumer-supplied `contentProperties` and `AppShell.Header` properties MUST keep precedence over these defaults. The menu flyout MUST keep its current appearance.

### B-004 - Card layout from `md`

Under the card layout, at viewport widths from the `md` breakpoint:

- the `AppShell.Body` element MUST show the `neutral-surfaceDisabled` surface, with a right and bottom gutter of spacing `2` and a gap of spacing `2` between its items, and MUST NOT scroll itself;
- the page content MUST be inside a content card with `neutral-background` background, a 1px solid `neutral-surfaceHighlight` border and border radius `3`;
- the content card MUST fill the available Body height and MUST be the scroll container of the page content.

### B-005 - Card layout below `md`

Under the card layout, at viewport widths below the `md` breakpoint:

- the content card and the chat card MUST render edge to edge: no border, no border radius, no gap between them and no gutters;
- the content card remains the scroll container of the page content;
- while a collapsed `AppShell.Chat` is rendered, the chat MUST take the full width of the Body and the content card MUST NOT be displayed. The page content MUST stay mounted (B-009) and MUST be excluded from the accessibility tree and from sequential focus while it is not displayed. `collapsedWidth` is not applied below `md`; from `md` it applies as defined in B-023;
- when the content card is displayed again (the chat stops being rendered, or the width changes), it MUST be at the scroll position it had when it stopped being displayed;
- when the chat is not rendered, the content card takes the full width of the Body.

At any width, AppShell MUST NOT leave the content card or the chat card partially clipped by the viewport or by the Body under the card layout (B-023 from `md`).

### B-006 - Norte UI without a menu

Under a Norte UI theme without `menu`, `AppShell.Body` MUST be a plain `neutral-background` area without card chrome (no border, radius, gap or gutters) and MUST be the scroll container of the page content. A collapsed `AppShell.Chat` MUST render without card chrome, keeping the existing-theme panel spacing (horizontal margin and vertical padding of spacing `2`).

### B-007 - Chat placement under Norte UI

Under a Norte UI theme, an `AppShell.Chat` rendered inside `AppShell.Body` MUST be placed after the page content in the Body, outside the content card, even when the consumer nests it inside its own wrapper elements or before other page content. Under the card layout the collapsed chat MUST be a card beside the content card with the same chrome as the content card (B-004, B-005), no outer margins, and its content clipped to the card shape. The collapsed width rules (`collapsedWidth` and its defaults) are unchanged from `md` while the Body can hold both cards (B-023; see B-005 below `md`). Consequences of this placement for consumer wrappers are defined in B-022.

### B-008 - Chat mounting under Norte UI

Under a Norte UI theme, the content of `AppShell.Chat` MUST mount once on the initial client render and MUST NOT be mounted, unmounted and mounted again as part of placing it (B-007). It MUST NOT appear in server-rendered HTML; it appears after the first client commit. In existing themes server rendering is unchanged (B-002).

### B-009 - Menu changes preserve content

In every theme, adding or removing `menu` after mount MUST keep the page content inside `AppShell.Body` and the content of `AppShell.Chat` mounted, preserving their component state. Under a Norte UI theme the layout MUST switch between the card layout (B-004/B-005) and the plain layout (B-006). Preservation of scroll position is not part of this guarantee.

### B-010 - Theme switch

When the active theme switches between a Norte UI theme and an existing theme after mount, AppShell MUST render the layout of the new theme (B-002 or B-003 to B-007). The page content and the chat content MAY be remounted, so their component state is not guaranteed to survive this switch.

### B-011 - Expanded chat overlay

When `AppShell.Chat` is expanded, the overlay MUST start at the left edge and top edge of its reference area, so that a visible menu and the header stay uncovered (non-zero left and top offsets when they are present), and MUST extend to the right and bottom of the viewport except for the gutters below. The reference area is the `AppShell.Body` element under a Norte UI theme, and the chat's containing element in existing themes (the Body when the chat is its direct child).

- Existing themes: geometry, padding and behavior unchanged (B-002).
- Norte UI without a menu: aligned to the `AppShell.Body` element, with the existing-theme padding and no card chrome.
- Card layout from `md`: aligned to the `AppShell.Body` element, with an 8px (spacing `2`) right and bottom gutter and the chat card chrome (B-007).
- Card layout below `md`: aligned to the `AppShell.Body` element, edge to edge without border or radius (B-005).

In every theme, while expanded, page scrolling on the document body stays locked and is restored on collapse, and a placeholder keeps the collapsed space in the content row.

Under a Norte UI theme, while expanded, the page content scroll container (the content card under the card layout, the Body otherwise) MUST NOT scroll by any input, and on collapse it MUST scroll again from the position it had before expanding. In the full-width chat mode (B-005, B-023) the content card stays not displayed after collapse; its position is observable when it is displayed again and MUST then be the position it had before expanding.

This lock covers only AppShell's own page content scroll container. Scrollable elements that the consumer renders inside the page content, including a host scroll container added for programmatic scrolling (§15), are not locked, restored or reported by AppShell: their scroll events, their lock while the chat is expanded and their scroll position are the consumer's responsibility.

One expanded `AppShell.Chat` per document is supported. With two or more simultaneously expanded chats (for example two `AppShell` instances), the document scroll lock behavior is not defined by this contract (§10).

### B-012 - Chat state across expand and collapse

In every theme, expanding and collapsing `AppShell.Chat` MUST keep its content mounted, preserving component state such as a draft text.

### B-013 - Resize handle placement

When `resizeHandle` is provided and the chat is collapsed:

- under the card layout from `md`, the handle MUST be rendered between the content card and the chat card, immediately before the chat card, without changing the distance between the two cards and without overlapping either card;
- under the card layout in the full-width chat mode (below `md`, and from `md` when the Body cannot hold both cards), the handle MUST NOT be rendered (B-005, B-023);
- otherwise (existing themes and Norte UI without a menu), the handle MUST be rendered inline immediately before the chat panel, as its preceding sibling.

AppShell MUST render the consumer's node as given and MUST NOT add a role, accessible name, tab stop or event handling to it.

A consumer that changes `collapsedWidth` from the handle MUST limit it to a width the Body can hold beside the content card (B-023). A larger value switches to the full-width chat mode, where the handle is not rendered.

### B-014 - Resize handle omitted

When `resizeHandle` is omitted (or `null`/`undefined`), the output MUST be the same as without the prop in every theme; in existing themes it equals the pre-revision output (B-002).

### B-015 - Resize handle while expanded

While `AppShell.Chat` is expanded, the resize handle MUST NOT be rendered. It is rendered again after collapse.

### B-016 - Scroll event routing

`onScroll` passed to `AppShell.Body` MUST be called when the element that scrolls the page content scrolls: the content card under the card layout, the Body element otherwise. It MUST NOT be attached to an element that does not scroll the page content. In the handler, `event.currentTarget` is that scroll container.

Scroll events of scrollable elements nested inside the page content follow React's event semantics: they also reach the handler in React 16 (scroll events bubble there) and do not reach it from React 17. Consumers that only need page scroll MUST compare `event.target` with `event.currentTarget`.

A scroll container that the consumer renders inside the page content (§15) is such a nested element: AppShell does not route its scroll to `onScroll` beyond these semantics, and the consumer listens to it directly.

### B-017 - Body ref

A `ref` passed to `AppShell.Body` MUST resolve to the Body element (the element that receives the other Body properties) in every theme and in every supported React version (16.8 to 19). This applies to ref objects and callback refs:

- a callback ref MUST be called with the Body element on mount and released on unmount, either by calling the cleanup function it returns (React 19) or by calling it with `null`;
- changing the ref after mount MUST release the previous ref and attach the new one.

Under the card layout the Body element is not the page content scroll container: `ref.current.scrollTo()` or `scrollTop` on it does not scroll the page content (B-019). AppShell's own Norte UI behavior (B-007, B-011) MUST keep working when a consumer ref is provided.

### B-018 - Body properties

All `AppShell.Body` properties other than `children`, `onScroll` and `ref` MUST be applied to the Body element in every theme, with their current precedence over the Body defaults.

### B-019 - Host scroll obligations

Under the card layout the page scrolls inside the content card, not the window: `window.scrollY` and document scroll do not reflect page scroll, and programmatic scrolling through the `AppShell.Body` ref does not move the page content (B-017).

The content card scrolls while its height is bounded. With the default viewport-height content container, the card keeps scrolling even if the consumer overrides `overflow` on `AppShell.Body`. When the consumer makes the height unbounded (for example `height: auto` through `contentProperties`, or a Body `height` that grows with its content), the card grows with the page content and no longer scrolls it; page scroll then moves to an ancestor such as the window.

Hosts that read window scroll, force window scroll or scroll the Body element programmatically MUST adapt (§15). AppShell MUST NOT change window or document scroll to compensate.

### B-020 - Overlay anchoring

AppShell adds no anchoring API. An overlay (for example `SideModal`) given a `root` element inside the scrolling content card is positioned relative to its containing block, and follows the card's scroll only when that containing block is inside the scrolled content of the card:

- when `root` establishes a positioning context (for example `position: relative`), the overlay is positioned relative to `root` and moves with the scrolled content of the card;
- when `root` is statically positioned and its nearest positioned ancestor is inside the scrolled content of the card, the overlay is positioned relative to that ancestor and also moves with the scrolled content;
- when `root` is statically positioned and its nearest positioned ancestor is the content card itself or an element outside it, the overlay is positioned relative to that ancestor and does not move with the scrolled content.

Choosing a `root`, and the positioned ancestors around it, that establish the intended positioning context is the consumer's responsibility.

### B-021 - Accessibility parity

AppShell MUST NOT add roles, accessible names, landmarks or tab stops in any theme; the content card has the same semantics as the current Body scroll container. The keyboard behavior of controls inside AppShell is unchanged. Under a Norte UI theme the chat content follows the page content in DOM order and sequential focus order (B-007).

### B-022 - Chat relocation and consumer wrappers

Under a Norte UI theme, `AppShell.Chat` is relocated in the DOM next to the page content (B-007), so DOM ancestors that the consumer renders around it do not contain it. Inside `AppShell.Body`:

- React context and React event propagation from consumer wrappers MUST still reach the chat content;
- DOM-ancestor semantics of those wrappers do not reach it: a `fieldset disabled` does not disable its controls, a `form` is not their implicit form owner, CSS inheritance and descendant selectors do not apply, and DOM queries such as `closest()` do not find the wrapper.

Consumer wrappers around `AppShell.Chat` are supported when they only contribute React behavior (context providers, components that render no DOM semantics the chat depends on). Controls inside the chat that need a form owner or a disabled state MUST set them explicitly (for example the `form` attribute or a `disabled` prop). In existing themes the chat keeps its DOM position (B-002).

### B-023 - Card layout from `md` when both cards do not fit

Under the card layout, at viewport widths from the `md` breakpoint, with a collapsed `AppShell.Chat` rendered, AppShell MUST compare the width of the `AppShell.Body` element with the _required width_: the chat's collapsed width, plus the gap and the right gutter (spacing `2` each, 16px), plus a minimum content card width of 320px. The chat's collapsed width is the minimum width given by B-007: `collapsedWidth` as it resolves at the current viewport and Body, or 360px by default.

- When the Body is at least as wide as the required width, both cards are displayed (B-004, B-007), `collapsedWidth` is honored and the content card is at least 320px wide.
- Otherwise the full-width chat mode applies: the chat card MUST take the Body width minus the right gutter and keep the card chrome and gutters of `md` (B-004, B-007); the content card MUST NOT be displayed, and its content stays mounted and excluded from the accessibility tree and from sequential focus, as in B-005; `collapsedWidth` is not applied; the resize handle is not rendered (B-013).

The comparison MUST be re-evaluated whenever the Body width or the chat's collapsed width changes (for example viewport resize, the menu expanding or collapsing, or a new `collapsedWidth`). Switching between the two results MUST NOT remount the page content or the chat content, and when the content card is displayed again it MUST be at the scroll position it had when it stopped being displayed (B-005).

Examples with a 240px menu: at a 672px viewport the Body is 432px, so the full-width chat mode applies with the default width (required 696px) and with `collapsedWidth="600px"` (required 936px); at a 936px viewport the Body is 696px, so both cards are displayed with the default width (content card 320px) and the full-width chat mode applies with `collapsedWidth="600px"`.

---

## 7. Interaction Contract

### Pointer

- Pointer interaction with the menu, flyout, header and chat is unchanged.
- Wheel or trackpad scrolling over page content scrolls the content card under the card layout and the Body otherwise (B-004, B-006, B-019).
- Pointer interaction with the resize handle is defined by the consumer (B-013).

### Keyboard

- AppShell defines no new key bindings. The existing `Escape` dismissal of the menu flyout is unchanged.
- Keyboard scrolling of page content (arrow keys, Page Up/Down, Space) follows the browser's handling of the focused element's scroll container; the content card behaves as the current Body scroll container does (B-021).

### Touch

- Touch scrolling of page content scrolls the content card under the card layout and the Body otherwise.

### Focus

- AppShell does not move, trap or restore focus, in any theme or state change.
- Under a Norte UI theme, sequential focus reaches chat controls after the page content controls, even when `AppShell.Chat` is nested earlier in the consumer tree (B-021). In existing themes the focus order is unchanged.
- Under a Norte UI theme, adding or removing `menu` keeps chat and page elements mounted, so a focused element inside them remains in the document (B-009). A theme switch may remount them, in which case focus is not restored (B-010).
- When the resize handle stops rendering on expand (B-015) or in the full-width chat mode (B-013), focus on it is not restored by AppShell.
- Under the card layout in the full-width chat mode, while the collapsed chat is displayed, focus cannot reach the hidden page content (B-005, B-023).

---

## 8. Content Contract

### Labels

- AppShell renders no text of its own.

### Supporting Content

- Header slots, page content, menu, chat content and resize handle are consumer content, rendered as given.

### Icons

- Not applicable — AppShell renders no icons.

### Long Content

- Page content taller than the available height scrolls inside the content card under the card layout and inside the Body otherwise (B-004, B-006).
- Chat content overflow is clipped to the chat card shape under the card layout (B-007).

### Localization

- Not applicable — no component text. Layout uses logical left/right placement as today; RTL mirroring is not part of this contract.

---

## 9. Layout and Responsive Behavior

### Sizing

- The root frame and content container are viewport height by default, which bounds the content card's height (B-019).
- Chat collapsed width rules are unchanged from `md` while the Body can hold the chat, the gap, the gutter and a 320px content card; otherwise, and below `md`, the collapsed chat takes the Body width under the card layout (B-005, B-007, B-023).

### Alignment

- The chat panel follows the page content in the row (B-007); the resize handle sits immediately before the chat panel (B-013).

### Overflow

- The scroll container of page content is the content card under the card layout and the Body otherwise (B-004, B-006, B-016).

### Responsive Behavior

| Condition                                                                               | Expected behavior                                                                                                                                                                                                                                                                                                                                       |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Existing theme, any width                                                               | Unchanged (B-002).                                                                                                                                                                                                                                                                                                                                      |
| Card layout, width ≥ `md`                                                               | Gray Body with right/bottom gutter and gap of spacing `2`; content card and chat card with border and radius `3` (B-004, B-007).                                                                                                                                                                                                                        |
| Card layout, width ≥ `md`, Body narrower than the chat's collapsed width + 16px + 320px | Full-width chat mode with the `md` chrome: chat card at the Body width minus the right gutter, content card not displayed, resize handle not rendered (B-023).                                                                                                                                                                                          |
| Card layout, width < `md`                                                               | Content card and chat card edge to edge; no border, radius, gap or gutters. A collapsed chat takes the full Body width and the content card is not displayed while it is open; the resize handle is not rendered (B-005, B-013). The menu area is hidden by the default `menuProperties`, but the card layout still applies because `menu` is provided. |
| Norte UI without menu, any width                                                        | Plain `neutral-background` Body without card chrome (B-006).                                                                                                                                                                                                                                                                                            |
| Chat expanded                                                                           | Overlay over the Body area per theme and width (B-011).                                                                                                                                                                                                                                                                                                 |

---

## 10. Composition Contract

### Supported Composition

- `AppShell` > `AppShell.Header` + `AppShell.Body`; `AppShell.Body` > page content (for example `Page`) + one `AppShell.Chat`.
- `AppShell.Chat` nested inside consumer wrappers within `AppShell.Body` that only contribute React behavior (B-007, B-022).
- `Menu` as `menu`; `SideModal` with a consumer-chosen `root` (B-020).

### Unsupported Composition

- `AppShell.Chat` placed outside `AppShell.Body` (for example as a direct child of `AppShell`), as stated in the published usage guidance: no placement, card or mounting guarantee of this contract applies to it.
- Under a Norte UI theme, relying on DOM-ancestor semantics of consumer wrappers around `AppShell.Chat` (for example a disabling `fieldset` or an enclosing `form`) (B-022).
- Two or more `AppShell.Chat` expanded at the same time in one document (B-011).

### Nesting Rules

- `AppShell.Body` and `AppShell.Chat` are used inside an `AppShell`. The card layout depends on the enclosing `AppShell`'s `menu`.

### Multiple Instances

- Each `AppShell` applies its own layout from its own `menu` and the active theme. One `AppShell.Chat` per `AppShell.Body` is the composition covered by this contract.

---

## 11. Accessibility Contract

### Semantics

- No roles or landmarks are added in any theme (B-021). Consumers provide landmarks through their content (for example a `nav` in the menu).

### Accessible Name

- AppShell exposes no accessible name. The content card has none, as the current Body scroll container has none (B-021). The resize handle's role and name are provided by the consumer (B-013).

### Keyboard Access

- Unchanged keyboard behavior of all controls; no new bindings (§7, B-021).

### Focus

- Visible focus indication is provided by the focused controls; AppShell does not alter it.
- Focus order: under a Norte UI theme the chat follows the page content (B-021); otherwise unchanged.
- AppShell performs no focus movement or restoration (§7).

### Screen Reader Behavior

- Reading order follows DOM order: under a Norte UI theme the chat content is read after the page content (B-007, B-021). Under the card layout, while the full-width chat is displayed (below `md`, or from `md` when both cards do not fit), the hidden page content is not announced (B-005, B-023). Server-rendered HTML under a Norte UI theme does not contain the chat content until the first client commit (B-008).

### Visual Accessibility

- Surfaces use theme tokens (`neutral-surfaceDisabled`, `neutral-background`, `neutral-surfaceHighlight`) so contrast follows the active theme, light or dark.
- Existing width transitions are unchanged; no new motion is added.
- Zoom and text resizing keep page content scrollable inside its scroll container.

---

## 12. Edge Cases

| Case                                                                                                                 | Expected behavior                                                                                                |
| -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Theme key similar but not equal to a Norte UI key                                                                    | Treated as an existing theme (B-001).                                                                            |
| `menu` provided but hidden below `md`                                                                                | Card layout still applies, edge to edge below `md` (B-005).                                                      |
| `menu` added or removed while chat is open                                                                           | Page and chat stay mounted; layout switches (B-009).                                                             |
| Theme switched while chat is open                                                                                    | Target layout renders; state may reset (B-010).                                                                  |
| `AppShell.Chat` nested before page content in a wrapper                                                              | Rendered after the content card under Norte UI (B-007); unchanged position in existing themes (B-002).           |
| Server rendering under a Norte UI theme                                                                              | Chat content absent from server HTML; appears after first client commit (B-008).                                 |
| `resizeHandle` provided while chat expanded                                                                          | Handle not rendered until collapse (B-015).                                                                      |
| `resizeHandle` omitted                                                                                               | No output change (B-014).                                                                                        |
| Consumer overrides `overflow` on `AppShell.Body` under the card layout with the default bounded height               | Content card keeps scrolling (B-019).                                                                            |
| Consumer makes the content height unbounded under the card layout                                                    | Content card grows with its content and does not scroll; page scroll moves to an ancestor (B-019).               |
| Host scrolls `AppShell.Body` through its ref under the card layout                                                   | Page content does not move; target the scroll container instead (B-017, B-019).                                  |
| Viewport below the chat width (for example 320px) under the card layout with the chat open                           | Chat takes the full Body width; content card not displayed and kept mounted (B-005).                             |
| Card layout at 672px with a 240px menu (Body 432px), chat open with the default width or `collapsedWidth="600px"`    | Full-width chat mode with the `md` chrome; no card clipped; content card not displayed and kept mounted (B-023). |
| Menu collapses or the viewport grows so that the Body fits both cards                                                | Content card displayed again at its previous scroll position; no remount (B-023).                                |
| Consumer raises `collapsedWidth` from the resize handle beyond what the Body can hold                                | Full-width chat mode applies and the handle is not rendered; the consumer limits the value (B-013, B-023).       |
| Host scroll container inside the page content while the chat is expanded                                             | Not locked or restored by AppShell; the consumer owns it (B-011).                                                |
| Chat collapsed and then removed in the full-width chat mode, page previously scrolled                                | Content card displayed again at the position it had before (B-005, B-011).                                       |
| `resizeHandle` provided in the full-width chat mode (below `md`, or from `md` when both cards do not fit)            | Handle not rendered (B-013).                                                                                     |
| `AppShell.Chat` inside a `fieldset disabled` or a `form` under a Norte UI theme                                      | Chat controls are not disabled by the fieldset and have no implicit form owner (B-022).                          |
| Nested scrollable element inside page content scrolls, React 16                                                      | Body `onScroll` is also called; `event.target` differs from `event.currentTarget` (B-016).                       |
| Chat expanded under a Norte UI theme and the user presses scroll keys                                                | Page content scroll container does not scroll (B-011).                                                           |
| Two chats expanded at the same time                                                                                  | Unsupported; scroll lock behavior not defined (B-011, §10).                                                      |
| Host reads `window.scrollY` under the card layout                                                                    | Does not reflect page scroll (B-019).                                                                            |
| `SideModal` with a positioned `root` inside the content card                                                         | Positioned relative to that element and moves with scrolled content (B-020).                                     |
| `SideModal` with a static `root` inside the content card, nearest positioned ancestor inside the scrolled content    | Positioned relative to that ancestor and moves with scrolled content (B-020).                                    |
| `SideModal` with a static `root` inside the content card, nearest positioned ancestor at or outside the content card | Positioned relative to that ancestor; does not move with scrolled content (B-020).                               |
| Consumer `ref` on `AppShell.Body` under the card layout                                                              | Resolves to the Body element; chat placement and overlay keep working (B-017).                                   |
| `AppShell.Body` without `AppShell.Chat`                                                                              | Card layout with only the content card (B-004).                                                                  |

---

## 13. Acceptance Criteria

### AC-001 - Norte UI scope by exact theme key

**Given** an `AppShell` with `menu`, `AppShell.Header`, and `AppShell.Body` containing page content and `AppShell.Chat`
**When** it is rendered under each of `next-norteui`, `next-norteui-dark`, `base`, `dark`, `next`, `next-dark` and an unknown key that starts with `next-norteui`
**Then** only `next-norteui` and `next-norteui-dark` render the Norte UI surfaces and content card; every other key renders the existing-theme output. (B-001)

### AC-002 - Existing-theme exact invariance

**Given** each existing theme (`base`, `dark`, `next`, `next-dark`), each combination of `menu` present/absent and `AppShell.Chat` absent/collapsed/expanded, with `AppShell.Header` and without `resizeHandle`
**When** AppShell is rendered
**Then** the rendered DOM and computed styles are identical to the pre-revision reference output (§15), with no added wrapper or slot element. (B-002, B-014)

### AC-003 - Norte UI shell surfaces

**Given** a Norte UI theme, with and without `menu`
**When** AppShell is rendered
**Then** the content container and `AppShell.Header` backgrounds are `neutral-surfaceDisabled`, the menu area (when present) has no right border, the open menu flyout keeps its existing appearance, and a consumer `backgroundColor` on `AppShell.Header` or in `contentProperties` still wins. (B-003)

### AC-004 - Card layout from `md`

**Given** a Norte UI theme, a `menu`, and a viewport at or above the `md` breakpoint
**When** AppShell is rendered with page content taller than the viewport
**Then** the Body shows `neutral-surfaceDisabled` with spacing `2` right and bottom gutters and gap, the page content is inside a card with `neutral-background`, a 1px solid `neutral-surfaceHighlight` border and radius `3` that fills the Body height, and scrolling moves the card's content while the Body itself does not scroll. (B-004)

### AC-005 - Edge to edge below `md`

**Given** a Norte UI theme, a `menu`, viewport widths of 320px, 375px and `md`, with a collapsed `AppShell.Chat` rendered and, separately, without a chat
**When** AppShell is rendered
**Then** below `md` both cards have no border, no radius, and no gap or gutters; with the chat rendered, the chat takes the full Body width, the content card is not displayed, its content stays mounted and is absent from the accessibility tree and focus order, and no card is partially clipped; without the chat, the content card takes the full Body width and scrolls the page; after scrolling the page, opening the chat and removing it, the content card is displayed at the same scroll position; at `md` the chrome of AC-004 applies and the chat width follows AC-023. (B-005)

### AC-006 - Norte UI without a menu

**Given** a Norte UI theme without `menu`, with a collapsed `AppShell.Chat`
**When** AppShell is rendered
**Then** the Body is a `neutral-background` area without border, radius, gap or gutters and is the scroll container, and the chat panel has no card chrome and keeps the spacing `2` horizontal margin and vertical padding. (B-006)

### AC-007 - Chat as sibling after the content

**Given** a Norte UI theme, with and without `menu`, and an `AppShell.Chat` placed (a) directly in `AppShell.Body` after the page and (b) inside a consumer wrapper placed before the page content
**When** AppShell is rendered
**Then** in both cases the chat is outside the content card (or page content), follows it in DOM order, and under the card layout it is a card with the content card's chrome and no outer margins, with its collapsed width rules unchanged from `md` while the Body holds both cards (AC-023). (B-007)

### AC-008 - Chat mounts once and is client-only under Norte UI

**Given** a Norte UI theme and chat content that counts its mounts and unmounts
**When** AppShell is rendered on the client, and separately rendered to a server HTML string
**Then** on the client the chat content mounts exactly once with no unmount; the server HTML does not contain the chat content, which appears after the first client commit. Under an existing theme the server HTML still contains the chat content. (B-008)

### AC-009 - Menu add/remove preserves page and chat state

**Given** each theme group (a Norte UI theme and an existing theme), a stateful input in the page content and another in a collapsed `AppShell.Chat`, both with typed values
**When** `menu` is removed and then added again
**Then** both inputs keep their values and are never remounted, and under the Norte UI theme the layout switches between the plain layout and the card layout. (B-009)

### AC-010 - Theme switch renders the target layout

**Given** a mounted AppShell with `menu` and a collapsed `AppShell.Chat`
**When** the theme switches from `next` to `next-norteui` and back
**Then** after each switch the layout of the active theme is rendered (content card present under `next-norteui`, existing-theme output under `next`) with the page and chat content present; preservation of their component state is not asserted. (B-010)

### AC-011 - Expanded overlay geometry

**Given** an expanded `AppShell.Chat` with an `AppShell.Header` (and a visible `menu` where the configuration has one), placed directly in `AppShell.Body` and, under a Norte UI theme, also nested in a consumer wrapper, in an existing theme, in a Norte UI theme without a menu, and in the card layout above and below `md`
**When** the overlay is shown
**Then** its left offset equals the Body's left edge and its top offset the Body's top edge (non-zero when a menu and the header are present), including the nested case under Norte UI; in existing themes geometry and padding equal the pre-revision output; in the card layout from `md` it keeps 8px right and bottom gutters and the chat card chrome; below `md` it is edge to edge; in every theme the document body scroll is locked while expanded and restored on collapse; under a Norte UI theme, with the page content scrolled to a non-zero position before expanding, keyboard, wheel and touch scroll inputs do not move the page content scroll container while expanded, and after collapse it is at the same position and scrolls again; in the full-width chat mode (375px, and 672px with a 240px menu), the position is verified after the chat is collapsed and then removed, when the content card is displayed again; a consumer scroll container inside the page content still scrolls while the chat is expanded. (B-011)

### AC-012 - Chat state across expand and collapse

**Given** a stateful input inside `AppShell.Chat` with a typed value, in an existing theme and in a Norte UI theme
**When** the chat is expanded and collapsed again
**Then** the input keeps its value. (B-012)

### AC-013 - Resize handle placement

**Given** a collapsed `AppShell.Chat` with `resizeHandle` set to a consumer element
**When** it is rendered in the card layout from `md` with both cards displayed, in the card layout at 375px, in the card layout at 672px with a 240px menu, in a Norte UI theme without a menu, and in an existing theme
**Then** in the card layout from `md` the handle is between the content card and the chat card, immediately before the chat card, overlaps neither card, and the distance between the cards stays spacing `2`; in the card layout at 375px and at 672px with a 240px menu the handle is absent from the DOM; otherwise it is the immediately preceding sibling of the chat panel; when rendered, the consumer element is unchanged, without added role, name or tab stop. (B-013)

### AC-014 - Resize handle omitted

**Given** each theme group and `AppShell.Chat` rendered once without `resizeHandle` and once with `resizeHandle={null}`
**When** AppShell is rendered
**Then** both outputs are identical, and in existing themes they equal the pre-revision output. (B-014)

### AC-015 - Resize handle hidden while expanded

**Given** `AppShell.Chat` with `resizeHandle`, in each theme group
**When** the chat is expanded and then collapsed
**Then** the handle is absent from the DOM while expanded and present again after collapse. (B-015)

### AC-016 - onScroll routing

**Given** an `onScroll` handler on `AppShell.Body`, page content taller than the available height, and a nested scrollable element inside the page content
**When** the page content is scrolled in the card layout, in a Norte UI theme without a menu, and in an existing theme, and separately the nested element is scrolled, under React 16 and React 19
**Then** page scroll calls the handler once per scroll event with `event.currentTarget` equal to the content card in the card layout and to the Body element otherwise; scrolling the nested element calls the handler with `event.target` different from `event.currentTarget` under React 16 and does not call it under React 19. (B-016)

### AC-017 - Body ref forwarding

**Given** under React 16.8, 17, 18 and 19, in each theme group: a ref object, a callback ref, and (React 19) a callback ref that returns a cleanup function, each passed to `AppShell.Body`
**When** AppShell is mounted, the ref is replaced by another one, and AppShell is unmounted
**Then** each ref resolves to the Body element (the element carrying a consumer `data-testid` passed to `AppShell.Body`) while attached; on replacement the previous ref is released and the new one attached; on unmount the cleanup function is called, or the callback ref is called with `null` when it returns none; in the card layout `ref.current` is not the content card; in the Norte UI themes chat placement (AC-007) and overlay geometry (AC-011) still hold. (B-017)

### AC-018 - Body properties stay on the Body element

**Given** `AppShell.Body` with `className`, `data-testid`, an `aria-*` attribute and `backgroundColor`
**When** rendered in each theme group
**Then** all of them are applied to the Body element and the consumer `backgroundColor` overrides the default Body background. (B-018)

### AC-019 - Host scroll obligations

**Given** the card layout in a browser with page content taller than the viewport
**When** (a) the user scrolls the page content, (b) the consumer sets `overflow="visible"` on `AppShell.Body` with the default content container height, (c) the consumer sets `height: auto` through `contentProperties`, and (d) the host calls `scrollTo` on the `AppShell.Body` ref element
**Then** in (a) and (b) the content card scrolls and `window.scrollY` stays 0; in (c) the content card grows with its content, does not scroll, and page scroll moves to the window; in (d) the page content does not move. (B-019)

### AC-020 - Overlay anchoring is consumer-owned

**Given** the card layout with a `SideModal` whose `root` is an element inside the scrolling content card: (a) `root` with `position: relative`; (b) a static `root` inside a `position: relative` wrapper that is part of the page content; (c) a static `root` with no positioned ancestor inside the page content
**When** the content card is scrolled and the `SideModal` is opened
**Then** in (a) the `SideModal` is positioned relative to `root` and moves with the card's scrolled content; in (b) it is positioned relative to the wrapper and also moves with the scrolled content; in (c) it is positioned relative to the nearest positioned ancestor at or outside the content card and does not move with the scrolled content; AppShell exposes no additional prop for anchoring. (B-020)

### AC-021 - Accessibility parity and focus order

**Given** each theme group, with an `AppShell.Chat` nested in a wrapper before the page content, both containing focusable controls
**When** the accessibility tree is inspected and the user tabs through the page
**Then** AppShell adds no role, landmark, accessible name or tab stop (the content card has none); controls keep their keyboard behavior; under a Norte UI theme focus reaches the chat controls after the page content controls, and in existing themes the order is unchanged; with focus outside the content card, keyboard scrolling of the page content behaves as it does for the existing Body scroll container. (B-021)

### AC-022 - Chat relocation and consumer wrappers

**Given** a Norte UI theme with and without `menu`, and an `AppShell.Chat` containing a button and an input, nested (a) inside a consumer context provider, (b) inside a `fieldset disabled` and (c) inside a `form`, all within `AppShell.Body`; and the same composition in an existing theme
**When** AppShell is rendered and the chat controls are used
**Then** under the Norte UI theme the chat content reads the consumer context and React events from it reach consumer handlers on the wrappers; the button inside the `fieldset disabled` is not disabled; the input has no implicit form owner unless it sets the `form` attribute; in the existing theme the chat keeps its DOM position and the `fieldset` and `form` apply as today. (B-022)

### AC-023 - Full-width chat from `md` when both cards do not fit

**Given** the card layout with a 240px menu and a collapsed `AppShell.Chat`, with the default width and with `collapsedWidth="600px"`, with and without `resizeHandle`, at viewport widths of 672px, 936px and 1280px
**When** AppShell is rendered, and then the viewport is resized across those widths and the menu is collapsed and expanded
**Then** at 672px (Body 432px) in both width cases the chat card takes the Body width minus the 8px right gutter with the `md` chrome, the content card is not displayed, its content is mounted and absent from the accessibility tree and focus order, the handle is absent from the DOM, and no card is clipped by the Body or the viewport; at 936px (Body 696px) the default-width chat is 360px beside a 320px content card and the `collapsedWidth="600px"` chat is in the full-width chat mode; at 1280px both cards are displayed in both cases and the chat is 600px wide in the second; across every change, page and chat state are kept without remount, and a page scrolled before its content card was hidden is at the same position when the card is displayed again. (B-023)

---

## 14. Origin of Guarantees

| Acceptance Criterion | Behavior or contract section                                                                    | Origin        | Contract basis | Source or proposal rationale                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------- | ----------------------------------------------------------------------------------------------- | ------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-001               | B-001                                                                                           | Supported     | established    | Confirmed scope requirement: Norte UI changes apply only under `next-norteui` and `next-norteui-dark` (exact key match). TiendaNube/nimbus-patterns#227, issue description (Proposed Solution).                                                                                                                                                                                                                                                                                       |
| AC-002               | B-002                                                                                           | Supported     | established    | Confirmed requirement: under `base`, `dark`, `next` and `next-dark` the rendered DOM and styles stay exactly as before, with or without a menu; the additional Norte UI structure is rendered only under the Norte UI themes.                                                                                                                                                                                                                                                         |
| AC-003               | B-003 (surfaces, menu border)                                                                   | Supported     | established    | Requested Norte UI shell direction confirmed for this revision; TiendaNube/nimbus-patterns#227, issue description (Proposed Contract Delta).                                                                                                                                                                                                                                                                                                                                          |
| AC-003               | B-003 (consumer precedence, flyout unchanged)                                                   | Design choice | —              | Serves the "same API, existing defaults unchanged" scope of the request: only the listed surfaces change and existing property precedence is kept.                                                                                                                                                                                                                                                                                                                                    |
| AC-004               | B-004                                                                                           | Supported     | established    | Confirmed card layout direction: gray Body row with gutter and gap `2`, content card `neutral-background`, 1px `neutral-surfaceHighlight` border, radius `3`, card as scroll container. TiendaNube/nimbus-patterns#227, issue description.                                                                                                                                                                                                                                            |
| AC-005               | B-005 (edge to edge)                                                                            | Supported     | established    | Confirmed requirement: below `md` both the content card and the chat card render edge to edge, without border, radius, gap or gutters.                                                                                                                                                                                                                                                                                                                                                |
| AC-005               | B-005 (full-width chat, hidden content card, no clipping)                                       | Supported     | established    | Confirmed requirement (revision 2): under the card layout below `md` the collapsed chat takes the full Body width and the content card is hidden while the chat is open. Scroll position kept when the card is displayed again: Design choice stated after engineering review (revision 3).                                                                                                                                                                                           |
| AC-005               | B-005 (hidden content excluded from accessibility tree and focus)                               | Design choice | —              | Serves the full-width requirement: content that is not displayed must not be reachable by focus or announced.                                                                                                                                                                                                                                                                                                                                                                         |
| AC-006               | B-006 (plain Body)                                                                              | Supported     | established    | Confirmed requirement: without a menu under Norte UI the Body is a plain `neutral-background` area without card chrome. TiendaNube/nimbus-patterns#227, issue description.                                                                                                                                                                                                                                                                                                            |
| AC-006               | B-006 (chat spacing without a menu)                                                             | Design choice | —              | Serves the "no card chrome without a menu" requirement; reuses the existing panel spacing instead of inventing a new one.                                                                                                                                                                                                                                                                                                                                                             |
| AC-007               | B-007 (card layout)                                                                             | Supported     | established    | Confirmed requirement: the chat is a sibling card next to the content card with the same chrome, placed after it regardless of consumer nesting; chat border uses `neutral-surfaceHighlight`. TiendaNube/nimbus-patterns#227, issue description.                                                                                                                                                                                                                                      |
| AC-007               | B-007 (placement without a menu)                                                                | Design choice | —              | Serves the confirmed requirement that adding or removing the menu under Norte UI keeps the chat content mounted (B-009): the chat keeps the same placement with and without a menu.                                                                                                                                                                                                                                                                                                   |
| AC-008               | B-008 (mounts once)                                                                             | Supported     | established    | Confirmed requirement: under Norte UI the chat content stays mounted and mounts once. TiendaNube/nimbus-patterns#227, issue description.                                                                                                                                                                                                                                                                                                                                              |
| AC-008               | B-008 (absent from server HTML)                                                                 | Design choice | —              | Consequence of placing the chat in a slot available only after the first client commit, required to meet B-007 and B-009; stated so hosts can rely on it.                                                                                                                                                                                                                                                                                                                             |
| AC-009               | B-009                                                                                           | Supported     | established    | Confirmed requirement: under Norte UI adding or removing the menu keeps the page content and the chat content mounted with their state; existing themes keep their current output (B-002).                                                                                                                                                                                                                                                                                            |
| AC-010               | B-010                                                                                           | Supported     | established    | Confirmed requirement: switching between a Norte UI theme and an existing theme may remount the page and chat.                                                                                                                                                                                                                                                                                                                                                                        |
| AC-011               | B-011 (alignment to Body, Norte gutter and card chrome, existing themes unchanged, scroll lock) | Supported     | established    | Confirmed requirement: the expanded overlay keeps the 8px gutter and card styling and measures the Body area. Scroll lock: `packages/react/src/components/AppShell/src/components/AppShellChat/appShellChat.spec.tsx` at `7c9d39d8e0e848973fec91372bd67b10667a6f9c`.                                                                                                                                                                                                                  |
| AC-011               | B-011 (edge to edge below `md`, Norte without menu padding)                                     | Design choice | —              | Applies the confirmed below-`md` edge-to-edge requirement and the no-menu plain layout requirement to the expanded state for consistency.                                                                                                                                                                                                                                                                                                                                             |
| AC-011               | B-011 (page content scroll locked under Norte UI while expanded)                                | Supported     | established    | Confirmed requirement (revision 2): while the chat is expanded the content card does not scroll and resumes at the same position on collapse. Applied to the Body under Norte UI without a menu as a Design choice for consistency. Limit to AppShell's own scroll container, consumer ownership of host scroll containers and verification when the hidden card is displayed again: Design choice stated after engineering review (revision 3).                                      |
| —                    | B-011, §10 (one expanded chat per document)                                                     | Supported     | established    | Confirmed requirement (revision 2): simultaneous expanded chats are unsupported in this contract; the existing scroll lock defect with several expanded chats is handled separately.                                                                                                                                                                                                                                                                                                  |
| AC-012               | B-012                                                                                           | Supported     | reconstructed  | `packages/react/src/components/AppShell/src/components/AppShellChat/appShellChat.spec.tsx` ("SHOULD preserve child component state across expand and collapse") at `7c9d39d8e0e848973fec91372bd67b10667a6f9c`.                                                                                                                                                                                                                                                                        |
| AC-013               | B-013                                                                                           | Supported     | established    | Confirmed additive prop `resizeHandle?: ReactNode`, consumer-owned, rendered right before the chat panel: in the gap between cards under the card layout, inline otherwise. TiendaNube/nimbus-patterns#227, issue description (Proposed Contract Delta). Not rendered under the card layout below `md`: confirmed requirement (revision 2). Not rendered in the full-width chat mode from `md`, and the consumer limit on `collapsedWidth`: Design choice serving B-023 (revision 3). |
| AC-014               | B-014                                                                                           | Supported     | established    | Same source: omitting `resizeHandle` keeps the current output in all themes.                                                                                                                                                                                                                                                                                                                                                                                                          |
| AC-015               | B-015                                                                                           | Design choice | —              | Serves the `resizeHandle` requirement: a handle has no panel edge to resize while the overlay covers the Body.                                                                                                                                                                                                                                                                                                                                                                        |
| AC-016               | B-016                                                                                           | Design choice | —              | Serves B-004: consumers listening to Body scroll keep receiving page scroll after the scroll container moves into the card. React 16 bubbling and `event.currentTarget` stated after engineering review (revision 2).                                                                                                                                                                                                                                                                 |
| AC-017               | B-017                                                                                           | Design choice | —              | Serves B-007/B-011 and the supported React range (^16.8 to ^19) declared by the package: a consumer ref, object or callback (including React 19 cleanup), must not depend on the React version or break internal measurement.                                                                                                                                                                                                                                                         |
| AC-018               | B-018                                                                                           | Design choice | —              | Serves the "same API" requirement: Body properties keep their target and precedence.                                                                                                                                                                                                                                                                                                                                                                                                  |
| AC-019               | B-019                                                                                           | Design choice | —              | Declares the observable consequence of B-004 for hosts: window scroll, bounded versus unbounded height, and programmatic scroll through the Body ref. Corrected after engineering review (revision 2): an `overflow` override on the Body does not defeat the card scroll.                                                                                                                                                                                                            |
| AC-020               | B-020                                                                                           | Supported     | established    | Confirmed requirement: overlay anchoring to the card is a consumer responsibility; AppShell adds no API. Published AppShell guidance relates `SideModal` anchoring through `root`. The positioning-context conditions, including a static `root` by the location of its nearest positioned ancestor, are a Design choice stated after engineering review (revisions 2 and 3).                                                                                                         |
| AC-021               | B-021                                                                                           | Design choice | —              | Serves the requirement of unchanged accessibility and keyboard behavior; states honestly the chat DOM/focus order consequence of B-007 and keeps the card at parity with the existing Body scroll container.                                                                                                                                                                                                                                                                          |
| AC-022               | B-022                                                                                           | Design choice | —              | States the observable consequence of B-007 for consumer wrappers, raised in engineering review (revision 2): DOM-ancestor semantics do not reach the relocated chat; React context and events do.                                                                                                                                                                                                                                                                                     |
| AC-023               | B-023 (full-width chat mode from `md` when both cards do not fit)                               | Supported     | established    | Confirmed requirement (revision 3): from `md`, when the Body cannot hold the chat and the content card, the same full-width chat behavior as below `md` applies instead of clipping or shrinking the chat. Raised in engineering review of revision 2 (672px viewport, `collapsedWidth="600px"`).                                                                                                                                                                                     |
| AC-023               | B-023 (320px minimum content card width, `md` chrome kept, re-evaluation without remount)       | Design choice | —              | Serves the confirmed requirement. 320px is the narrowest viewport width this contract verifies (AC-005), used as the narrowest usable content card; pending Design confirmation. Keeping the `md` chrome follows B-004; state and scroll preservation follow B-009 and B-005.                                                                                                                                                                                                         |

---

## 15. Compatibility and Migration

The pre-revision reference output is AppShell as published at commit `7c9d39d8e0e848973fec91372bd67b10667a6f9c` of TiendaNube/nimbus-patterns, which has no previous contract document.

| Area                           | Impact                                                                                                                                                                                                 | Affected contract reference       |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------- |
| Public API                     | Additive: optional `AppShell.Chat` `resizeHandle`. `AppShell.Body` `ref` now resolves to the Body element in React 16.8 to 18 as well as 19.                                                           | B-013 to B-017                    |
| Behavior and defaults          | Existing themes unchanged. Under Norte UI themes the page scroll container moves into the content card when a menu is present; the chat is placed after the page content; chat content is client-only. | B-002, B-004, B-007, B-008, B-019 |
| Layout and content             | Norte UI only: new surfaces, content card, chat card, edge to edge below `md`, full-width chat mode when both cards do not fit.                                                                        | B-003 to B-007, B-011, B-023      |
| Accessibility and interactions | No new roles or bindings. Under Norte UI the chat's DOM and focus order may change to after the page content, and DOM-ancestor semantics of wrappers no longer reach it.                               | B-021, B-022                      |
| Supported composition          | Unchanged; nesting `AppShell.Chat` in consumer wrappers inside `AppShell.Body` is supported.                                                                                                           | §10                               |

- Backward compatibility: compatible for existing themes (identical output). Under Norte UI themes, hosts that rely on window scroll, override `AppShell.Body` `overflow`/`height`, or depend on the chat's DOM position or server-rendered chat markup are affected.
- Dependencies: `@nimbus-ds/styles` (`^9`) is a peer dependency of the package, alongside the existing peers.
- Migration required: No for existing themes; Yes for hosts adopting a Norte UI theme with the behaviors listed above.
- Consumer migration steps, when required:
  1. Read page scroll from the content card through `AppShell.Body` `onScroll` (`event.currentTarget`) instead of `window.scrollY`.
  2. Remove unbounded heights (for example `height: auto` in `contentProperties`, or Body heights that grow with content) that force window scroll.
  3. Replace programmatic scrolling through the `AppShell.Body` ref (`scrollTo`, `scrollTop`) with a scroll container the host controls: for example, render the page content inside an element with `height: 100%` and `overflow: auto` and scroll that element. The host owns that element: it listens to its scroll events directly, and if the page must not scroll while the chat is expanded, the host locks it and restores its position from the `expanded` state it controls (B-011, B-016).
  4. Set the `form` attribute or `disabled` state explicitly on chat controls that relied on an enclosing `form` or `fieldset`.
  5. Choose a positioned `root` (for example `position: relative`) inside the content card for overlays that must stay within the page area, and check the positioned ancestors of a static `root` (B-020).
  6. Do not rely on chat markup in server-rendered HTML or on the chat preceding page content in focus order.
  7. Pass a resize handle through `resizeHandle` instead of positioning it manually beside the chat.
  8. Expand at most one chat per document at a time.
  9. Limit a resizable `collapsedWidth` to the Body width minus 336px (16px of gap and gutter plus the 320px minimum content card), and expect the chat to take the Body width when both cards do not fit (B-023).

---

## 16. Test Traceability

| Acceptance Criterion | Behavior or contract section | Verification scenario                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Storybook or preview reference                                                               | Automated test reference                                                                                                                                                                  |
| -------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-001               | B-001                        | Render the full composition under each theme key, including a `next-norteui`-prefixed unknown key; assert content card presence only for the two Norte UI keys.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | —                                                                                            | —                                                                                                                                                                                         |
| AC-002               | B-002                        | Snapshot DOM and computed styles under the four existing themes for the menu × chat-state matrix and compare with the reference output captured from the pre-revision commit; include AppShell in the base-invariance suite.                                                                                                                                                                                                                                                                                                                                                                                                                                                | —                                                                                            | `packages/react/src/components/AppShell/src/appShell.invariance.spec.tsx`                                                                                                                 |
| AC-003               | B-003                        | Under a Norte UI theme with and without menu, assert backgrounds of content container and header, absent menu right border, unchanged flyout styles, and consumer override precedence.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | —                                                                                            | —                                                                                                                                                                                         |
| AC-004               | B-004                        | Under the card layout at ≥ `md`, assert Body surface, gutters and gap, card chrome, card fills Body height, and that scrolling changes the card's `scrollTop` while the Body's stays 0. Visual check in a browser preview under `next-norteui` and `next-norteui-dark`.                                                                                                                                                                                                                                                                                                                                                                                                     | —                                                                                            | —                                                                                                                                                                                         |
| AC-005               | B-005                        | Browser preview with the real Norte UI `ThemeProvider` at 320px, 375px and `md`, with and without a chat: assert edge-to-edge chrome, full-width chat with the content card not displayed but mounted (state kept) and excluded from the accessibility tree and focus, no clipped card, and the scroll position kept after the chat is opened and removed.                                                                                                                                                                                                                                                                                                                  | `packages/react/src/components/AppShell/src/appShell.norteUi.stories.tsx` (`CardLayout`)     | `packages/react/src/components/AppShell/src/appShell.contract.spec.tsx` ("AC-005 …")                                                                                                      |
| AC-006               | B-006                        | Under a Norte UI theme without menu, assert plain Body surface, no card chrome, Body scrolls, chat spacing equals existing-theme spacing.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `packages/react/src/components/AppShell/src/appShell.norteUi.stories.tsx` (`CardLayout`)     | `packages/react/src/components/AppShell/src/appShell.norteUi.spec.tsx` ("AC-006 …")                                                                                                       |
| AC-007               | B-007                        | Render chat directly and inside a wrapper placed before the page, with and without `menu`; assert chat is outside the content card, after it in DOM order, with card chrome and no margins under the card layout. Include hydration of server HTML under the real Norte UI `ThemeProvider`, with and without `menu`.                                                                                                                                                                                                                                                                                                                                                        | `packages/react/src/components/AppShell/src/appShell.norteUi.stories.tsx` (`CardLayout`)     | `packages/react/src/components/AppShell/src/appShell.contract.spec.tsx` ("AC-007 …")                                                                                                      |
| AC-008               | B-008                        | Count mounts/unmounts of a chat child on client render; render to string under Norte UI and an existing theme and assert chat text absence/presence.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | —                                                                                            | `packages/react/src/components/AppShell/src/appShell.contract.spec.tsx`, `appShell.ssr.spec.tsx` ("AC-008 …")                                                                             |
| AC-009               | B-009                        | Type into page and chat inputs, remove and re-add `menu` under a Norte UI theme and an existing theme; assert values kept, no remount, and layout switch under Norte UI.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | —                                                                                            | `packages/react/src/components/AppShell/src/appShell.contract.spec.tsx` ("AC-009 …")                                                                                                      |
| AC-010               | B-010                        | Switch theme `next` → `next-norteui` → `next`; assert the layout of each active theme with content present.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | —                                                                                            | `packages/react/src/components/AppShell/src/appShell.norteUi.spec.tsx` ("AC-010 …")                                                                                                       |
| AC-011               | B-011                        | In a browser preview with menu and header, expand the chat in each configuration; assert left/top offsets equal the Body's edges, Norte gutters/chrome per width, existing-theme geometry equal to reference, body overflow lock/restore, and under Norte UI that the page content scroll container keeps its position and ignores scroll keys and wheel while expanded and scrolls again after collapse. In the full-width chat mode (375px, and 672px with a 240px menu), collapse and then remove the chat and assert the position once the content card is displayed. With a consumer scroll container inside the page content, assert it still scrolls while expanded. | `packages/react/src/components/AppShell/src/appShell.norteUi.stories.tsx` (`CardLayout`)     | `packages/react/src/components/AppShell/src/appShell.contract.spec.tsx`, `appShell.norteUi.spec.tsx` ("AC-011 …"); `components/AppShellChat/appShellChat.spec.tsx` (document scroll lock) |
| AC-012               | B-012                        | Type into a chat input, expand and collapse, assert value kept, under an existing theme and a Norte UI theme.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | —                                                                                            | `packages/react/src/components/AppShell/src/components/AppShellChat/appShellChat.spec.tsx` (existing theme only)                                                                          |
| AC-013               | B-013                        | Render with a `resizeHandle` element in the five configurations (card layout from `md` with both cards, at 375px and at 672px with a 240px menu, Norte without menu, existing theme); assert position, no overlap with either card, unchanged card distance, absence at 375px and at 672px, and no added attributes.                                                                                                                                                                                                                                                                                                                                                        | `packages/react/src/components/AppShell/src/appShell.norteUi.stories.tsx` (`CardLayout`)     | `packages/react/src/components/AppShell/src/appShell.contract.spec.tsx` ("AC-013 …")                                                                                                      |
| AC-014               | B-014                        | Compare output without the prop and with `null` per theme group; compare existing themes to the reference output.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | —                                                                                            | —                                                                                                                                                                                         |
| AC-015               | B-015                        | Expand and collapse with a handle; assert absence then presence.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `packages/react/src/components/AppShell/src/appShell.norteUi.stories.tsx` (`CardLayout`)     | `packages/react/src/components/AppShell/src/appShell.contract.spec.tsx` ("AC-015 …")                                                                                                      |
| AC-016               | B-016                        | Under React 16 and React 19, fire scroll on the page scroll container and on a nested scrollable element in each configuration; assert handler calls, `event.currentTarget` and `event.target`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | —                                                                                            | —                                                                                                                                                                                         |
| AC-017               | B-017                        | Ref matrix per React version (16.8, 17, 18, 19) and theme group: ref object, callback ref, React 19 callback with cleanup; mount, replace and unmount; assert attach, release and cleanup calls, and re-run AC-007/AC-011 assertions with the ref set.                                                                                                                                                                                                                                                                                                                                                                                                                      | —                                                                                            | `packages/react/src/components/AppShell/src/appShell.contract.spec.tsx` ("AC-017 …", React 19 only)                                                                                       |
| AC-018               | B-018                        | Pass `className`, `data-testid`, `aria-label` and `backgroundColor`; assert they land on the Body element with consumer precedence.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | —                                                                                            | —                                                                                                                                                                                         |
| AC-019               | B-019                        | Browser preview under the card layout: scroll page content and read `window.scrollY`; set `overflow="visible"` on `AppShell.Body` and confirm the card still scrolls; set `height: auto` through `contentProperties` and confirm window scroll; call `scrollTo` on the Body ref element and confirm the content does not move.                                                                                                                                                                                                                                                                                                                                              | `packages/react/src/components/AppShell/src/appShell.norteUi.stories.tsx` (`CardLayout`)     | —                                                                                                                                                                                         |
| AC-020               | B-020                        | Browser preview: `SideModal` with a `position: relative` `root`, with a static `root` inside a `position: relative` wrapper in the page content, and with a static `root` without a positioned ancestor in the page content; scroll the card, open the modal and compare its position; confirm no anchoring prop exists in the public types.                                                                                                                                                                                                                                                                                                                                | `packages/react/src/components/AppShell/src/appShell.norteUi.stories.tsx` (`SideModalRoots`) | —                                                                                                                                                                                         |
| AC-021               | B-021                        | Inspect the accessibility tree per theme group; tab through page and nested chat controls and record focus order; with focus outside the content card, press Page Down/arrow keys and compare page scrolling with the existing-theme Body. Keyboard scrolling is a manual browser check because it depends on browser scroll-target heuristics.                                                                                                                                                                                                                                                                                                                             | —                                                                                            | —                                                                                                                                                                                         |
| AC-022               | B-022                        | Render the chat inside a context provider, a `fieldset disabled` and a `form` under a Norte UI theme (with and without `menu`) and an existing theme; assert context value, React event propagation, disabled state and form owner of the chat controls.                                                                                                                                                                                                                                                                                                                                                                                                                    | —                                                                                            | `packages/react/src/components/AppShell/src/appShell.contract.spec.tsx` ("AC-022 …")                                                                                                      |
| AC-023               | B-023                        | Browser preview with the real Norte UI `ThemeProvider` and a 240px menu at 672px, 936px and 1280px, with the default width and `collapsedWidth="600px"`, with and without `resizeHandle`: measure Body, chat card and content card widths; assert the mode per width, chrome, handle presence, hidden content out of the accessibility tree and focus, no clipping; resize across the widths and toggle the menu, asserting state kept (typed input values) and scroll position restored.                                                                                                                                                                                   | `packages/react/src/components/AppShell/src/appShell.norteUi.stories.tsx` (`CardLayout`)     | `packages/react/src/components/AppShell/src/appShell.contract.spec.tsx` ("AC-023 …")                                                                                                      |
