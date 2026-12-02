# Changelog

The AppShell component is the main outer frame of an application. It provides the basic architecture to build an application inside of our admin.

## Unreleased

#### 🎉 New features

- Added the Norte UI layout to `AppShell`, applied only under the `next-norteui` and `next-norteui-dark` themes. With a `menu`, the page content renders in a rounded content card that is the scroll container, and `AppShell.Chat` renders as a sibling card after it, even when nested in consumer wrappers. Below the `md` breakpoint both cards are edge to edge. ([#227](https://github.com/TiendaNube/nimbus-patterns/issues/227))
- Added the full-width chat mode to the Norte UI card layout: below `md`, and from `md` when `AppShell.Body` cannot hold the chat beside a content card of at least 320px, the chat takes the Body width and the content card is not displayed. The page content stays mounted and keeps its state and scroll position. ([#227](https://github.com/TiendaNube/nimbus-patterns/issues/227))
- Added optional `resizeHandle` prop to `AppShell.Chat` to render a consumer-owned resize handle right before the chat panel. It is not rendered while the chat is expanded or in the full-width chat mode. In the Norte UI card layout it is clipped to the 8px gap between the cards. ([#227](https://github.com/TiendaNube/nimbus-patterns/issues/227))
- `AppShell.Body` now forwards its `ref` to the Body element in every supported React version. ([#227](https://github.com/TiendaNube/nimbus-patterns/issues/227))

#### 💡 Others

- Under the Norte UI themes, the page content does not scroll while `AppShell.Chat` is expanded, and the chat content is rendered on the client only. ([#227](https://github.com/TiendaNube/nimbus-patterns/issues/227))
- Added `@nimbus-ds/styles` (`^9.7.0`, the first version that exports `useTheme`) as a peer dependency. ([#227](https://github.com/TiendaNube/nimbus-patterns/issues/227))
- `base`, `dark`, `next` and `next-dark` render exactly as before. ([#227](https://github.com/TiendaNube/nimbus-patterns/issues/227))

## 2026-06-25 `1.10.0`

#### 🎉 New features

- Added `collapsedWidth` prop to `AppShell.Chat` to allow consumer-controlled panel sizing, enabling patterns such as a drag-to-resize handle. ([#PR](https://github.com/TiendaNube/nimbus-patterns/pull/PR) by [@jffs](https://github.com/jffs))
- Exported `APPSHELL_CHAT_DEFAULT_WIDTH` constant so consumers can use the default panel width as a reference without hardcoding it. ([#PR](https://github.com/TiendaNube/nimbus-patterns/pull/PR) by [@jffs](https://github.com/jffs))

## 2026-05-04 `1.9.1`

#### 🐛 Bug fixes

- Fixed page scroll not being locked while `AppShellChat` is expanded in fullscreen mode. ([#167](https://github.com/TiendaNube/nimbus-patterns/pull/167) by [@jffs](https://github.com/jffs))

## 2026-03-11 `1.9.0`

#### 🎉 New features

- Added fullscreen expansion support to `AppShellChat` via `expanded` and `defaultExpanded` props. ([#157](https://github.com/TiendaNube/nimbus-patterns/pull/157) by [@jffs](https://github.com/jffs))

## 2026-03-04 `1.8.5`

#### 🐛 Bug fixes

- Fixed `className` prop not being passed through to the underlying element. ([#156](https://github.com/TiendaNube/nimbus-patterns/pull/156) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-15 `1.8.4`

#### 📚 3rd party library updates

- Extends support to React 19. ([#138](https://github.com/TiendaNube/nimbus-patterns/pull/138) by [@joacotornello](https://github.com/joacotornello))

## 2025-11-07 `1.8.3`

#### 💡 Others

- Updated `AppShell` chat component sizes for better layout consistency. ([#132](https://github.com/TiendaNube/nimbus-patterns/pull/132) by [@joacotornello](https://github.com/joacotornello))

## 2025-10-09 `1.8.2`

#### 💡 Others

- Updated collapsible menu story with improved UI interactions using `SidebarIcon` for menu toggle button. ([#129](https://github.com/TiendaNube/nimbus-patterns/pull/129) by [@joacotornello](https://github.com/joacotornello))
- Improved menu toggle button with hover state and icon transition between `TiendanubeIcon` and `SidebarIcon`. ([#129](https://github.com/TiendaNube/nimbus-patterns/pull/129) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-30 `1.8.1`

#### 🐛 Bug fixes

- Fixed `AppShell` component not showing scrollbar when content is taller than the viewport. ([#128](https://github.com/TiendaNube/nimbus-patterns/pull/128) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-27 `1.8.0`

#### 🎉 New features

- Added `enforce` parameter to `useAppShellMenuContext` hook to allow for optional use without a provider. ([#125](https://github.com/TiendaNube/nimbus-patterns/pull/125) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-27 `1.7.0`

#### 🎉 New features

- Extended `menuProperties` props to `AppShell` component. ([#124](https://github.com/TiendaNube/nimbus-patterns/pull/124) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-10 `1.6.1`

#### 🐛 Bug fixes

- Fixed default value for `menuExpanded` prop to be true. ([#121](https://github.com/TiendaNube/nimbus-patterns/pull/121) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-04 `1.6.0`

#### 💡 Others

- Added `Chat` and `Body` subcomponents. ([#119](https://github.com/TiendaNube/nimbus-patterns/pull/119) by [@joacotornello](https://github.com/joacotornello))
- Improved layout to better support fixed header and chat. ([#119](https://github.com/TiendaNube/nimbus-patterns/pull/119) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-08 `1.5.0`

#### 🎉 New features

- Added collapsible sidebar support via new props: `menuExpanded`, `menuExpandedWidth`, and `menuCollapsedWidth`. The sidebar width now transitions between expanded and a compact rail. A `MenuProvider` context is used to inform `Menu` descendants about expansion state. ([#117](https://github.com/TiendaNube/nimbus-patterns/pull/117) by [@joacotornello](https://github.com/joacotornello))

#### 💡 Others

- Storybook: added `expandableMenu` story demonstrating expand/collapse behavior and rail mode. ([#117](https://github.com/TiendaNube/nimbus-patterns/pull/117) by [@joacotornello](https://github.com/joacotornello))

## 2025-03-18 `1.4.2`

### 💡 Others

- Rebuild after build process changes to add support for modular imports and Server Components. ([#104](https://github.com/TiendaNube/nimbus-patterns/pull/104) by [@joacotornello](https://github.com/joacotornello))

## 2023-12-22 `1.4.1`

#### 🎉 New features

- Update `AppShell` component with new design requirements. ([#91](https://github.com/TiendaNube/nimbus-patterns/pull/91) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-07-18 `1.4.0`

#### 🎉 New features

- Added new `menuProperties` prop to control menu responsiveness. ([#69](https://github.com/TiendaNube/nimbus-patterns/pull/69) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-06-15 `1.3.2`

#### 💡 Others

- Removed module key from `package.json`. ([#62](https://github.com/TiendaNube/nimbus-patterns/pull/62) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-05-23 `1.3.0`

#### 💡 Others

- This component extends the properties of the `Box` component which has undergone some significant changes, so you should consult the `Box` component documentation when performing this update. ([#56](https://github.com/TiendaNube/nimbus-patterns/pull/56) by [@juniorconquista](https://github.com/juniorconquista))

#### 📚 3rd party library updates

- Updated `@nimbus-ds/components@4.x` to `@nimbus-ds/components@5.x`. ([#56](https://github.com/TiendaNube/nimbus-patterns/pull/56) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-04-17 `1.2.1`

### 💡 Others

- Extend `Box` properties inside `AppShell.Header` subcomponent API. ([#45](https://github.com/TiendaNube/nimbus-patterns/pull/45) by [@juanchigallego](https://github.com/juanchigallego))

### 🐛 Bug fixes

- Fixed a bug on `AppShell.Header` subcomponent where content on `rightSlot` would fall off to the left when `leftSlot` property was empty. ([#45](https://github.com/TiendaNube/nimbus-patterns/pull/45) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-04-04 `1.2.0`

#### 📚 3rd party library updates

- Updated `@nimbus-ds/components@4.x`. ([#32](https://github.com/TiendaNube/nimbus-patterns/pull/32) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@nimbus-ds/styles@7.0.0`. ([#32](https://github.com/TiendaNube/nimbus-patterns/pull/32) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-03-20 `1.1.2`

### 📚 3rd party library updates

- Updated `@nimbus-ds/components@3.0.0`. ([#27](https://github.com/TiendaNube/nimbus-patterns/pull/27) by [@juanchigallego](https://github.com/juanchigallego))
- Updated `@nimbus-ds/styles@7.0.0`. ([#27](https://github.com/TiendaNube/nimbus-patterns/pull/27) by [@juanchigallego](https://github.com/juanchigallego))

### 💡 Others

- Updated props to match current versions of `components` and `styles`. ([#27](https://github.com/TiendaNube/nimbus-patterns/pull/27) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-03-13 `1.1.1`

### 📚 Documentation

- Add props documentation. ([#26](https://github.com/TiendaNube/nimbus-patterns/pull/26) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-02-17 `1.1.0`

### 🎉 New features

- Removed external dependency from `@tiendanube/icons` package to now use internal `@nimbus-ds/icons` package. ([#20](https://github.com/TiendaNube/nimbus-patterns/pull/20) by [@juniorconquista](https://github.com/juniorconquista))

### 📚 3rd party library updates

- Added `@nimbus-ds/components@2.8.0`. ([#20](https://github.com/TiendaNube/nimbus-patterns/pull/20) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@nimbus-ds/styles@6.11.0`. ([#20](https://github.com/TiendaNube/nimbus-patterns/pull/20) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@nimbus-ds/icons@1.0.0`. ([#20](https://github.com/TiendaNube/nimbus-patterns/pull/20) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@nimbus-ds/button@2.1.0`. ([#20](https://github.com/TiendaNube/nimbus-patterns/pull/20) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@nimbus-ds/icon@2.0.0`. ([#20](https://github.com/TiendaNube/nimbus-patterns/pull/20) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@nimbus-ds/icon-button@3.3.0`. ([#20](https://github.com/TiendaNube/nimbus-patterns/pull/20) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@nimbus-ds/tag@2.0.0`. ([#20](https://github.com/TiendaNube/nimbus-patterns/pull/20) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@nimbus-ds/text@5.0.0`. ([#20](https://github.com/TiendaNube/nimbus-patterns/pull/20) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@tiendanube/icons@0.3.1`. ([#20](https://github.com/TiendaNube/nimbus-patterns/pull/20) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-14 `1.0.1`

### 💡 Others

- Add conditional rendering for `menu` attribute. ([#17](https://github.com/TiendaNube/nimbus-patterns/pull/17) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-02-10 `1.0.0`

### 📚 3rd party library updates

- Added `@nimbus-ds/box@2.5.0`. ([#16](https://github.com/TiendaNube/nimbus-patterns/pull/16) by [@juanchigallego](https://github.com/juanchigallego))

### 🎉 New features

- Added new `AppShell` component. ([#16](https://github.com/TiendaNube/nimbus-patterns/pull/16) by [@juanchigallego](https://github.com/juanchigallego))
- Added `children` and `menu` properties to the `AppShell` component API. ([#16](https://github.com/TiendaNube/nimbus-patterns/pull/16) by [@juanchigallego](https://github.com/juanchigallego))
- Added stories documentation for `AppShell` component. ([#16](https://github.com/TiendaNube/nimbus-patterns/pull/16) by [@juanchigallego](https://github.com/juanchigallego))
- Added new `AppShell.Header` subcomponent. ([#16](https://github.com/TiendaNube/nimbus-patterns/pull/16) by [@juanchigallego](https://github.com/juanchigallego))
- Added `leftSlot` and `rightSlot` properties to the `AppShell.Header` subcomponent API. ([#16](https://github.com/TiendaNube/nimbus-patterns/pull/16) by [@juanchigallego](https://github.com/juanchigallego))
