# Changelog

The editor component was built using the [Lexical](https://lexical.dev) API and was developed to be used in rich text fields.

## Unreleased

#### 🐛 Bug fixes

- Fixed a stored XSS through link URLs. Links with a scheme other than `http`, `https`, `mailto`, `sms` or `tel` are replaced by `about:blank` when typed, pasted or loaded from HTML or JSON content.
- Fixed reverse tabnabbing: links that open in a new tab now use `noopener noreferrer`.

## 2026-03-04 `1.2.1`

#### 🐛 Bug fixes

- Fixed `className` prop not being passed through to the underlying element. ([#156](https://github.com/TiendaNube/nimbus-patterns/pull/156) by [@joacotornello](https://github.com/joacotornello))

## 2026-02-23 `1.2.0`

#### 🎉 New features

- Added `renderModules` prop to allow customization of the editor toolbar. (by [@edersoares](https://github.com/edersoares))

## 2026-01-15 `1.1.1`

#### 📚 3rd party library updates

- Extends support to React 19. ([#138](https://github.com/TiendaNube/nimbus-patterns/pull/138) by [@joacotornello](https://github.com/joacotornello))
- Fixes type conditional checks. ([#139](https://github.com/TiendaNube/nimbus-patterns/pull/139) by [@joacotornello](https://github.com/joacotornello))

## 2025-03-18 `1.1.0`

#### 🎉 New features

- Adds `use-client` directive to the build output in order to support NextJS applications. ([#104](https://github.com/TiendaNube/nimbus-patterns/pull/104) by [@joacotornello](https://github.com/joacotornello))

### 💡 Others

- Rebuild after build process changes to add support for modular imports and Server Components. ([#104](https://github.com/TiendaNube/nimbus-patterns/pull/104) by [@joacotornello](https://github.com/joacotornello))

## 2023-11-15 `1.0.1`

### 📚 3rd party library updates

- Updated `@nimbus-ds/tokens@9.0.0`. ([#85](https://github.com/TiendaNube/nimbus-patterns/pull/85) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-10-17 `1.0.0`

#### 📚 3rd party library updates

- Added `@lexical/react@0.12.2`. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added `lexical@0.12.2`. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))

#### 🎉 New features

- Added new `Bold` plugin to the editor. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added new `ClearFormatting` plugin to the editor. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added new `Header` plugin to the editor. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added new `History` plugin to the editor. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added new `Italic` plugin to the editor. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added new `Link` plugin to the editor. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added new `OrderedList` plugin to the editor. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added new `UnorderedList` plugin to the editor. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added new `Video` plugin to the editor. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added trasnlate suport to the editor. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
