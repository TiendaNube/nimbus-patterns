# Changelog

This is the log of notable changes to the Nimbus Patterns that are developer-facing.
Package-specific changes not released in any package will be added here just before the release. Until then, you can find them in changelogs of the individual packages (see [packages](./packages) directory).

## 2026-12-15

#### 📚 3rd party library updates

- Updated the `@nimbus-ds/components` devDependency to `5.74.0`, `@nimbus-ds/styles` to `9.81.0`, `@nimbus-ds/tokens` to `9.8.0` and `@nimbus-ds/icons` to `1.28.0`, and deduplicated them in the lockfile so every pattern is built and tested with the same versions. ([#263](https://github.com/TiendaNube/nimbus-patterns/pull/263) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-11-25

#### 📚 3rd party library updates

- Updated the `@nimbus-ds/styles` devDependency to `9.74.0`, so Storybook renders the `next-norteui` and `next-norteui-dark` themes. ([#228](https://github.com/TiendaNube/nimbus-patterns/pull/228) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))

#### 🐛 Bug fixes

- The Jest module mapping now resolves `@nimbus-ds/menubutton` to its own source instead of the `Menu` package. ([#228](https://github.com/TiendaNube/nimbus-patterns/pull/228) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))

## 2026-11-10

#### 🎉 New features

- Exported the `@nimbus-ds/patterns/next` subpath (`@nimbus-ds/patterns` minor). ([#215](https://github.com/TiendaNube/nimbus-patterns/pull/215))
- Storybook: 6-theme selector with side-by-side mode and an interactive token catalog. ([#215](https://github.com/TiendaNube/nimbus-patterns/pull/215))
- Added the base-invariance gates `check:base-invariance`, `check:next-breaking` and `check:no-rc-deps`. ([#215](https://github.com/TiendaNube/nimbus-patterns/pull/215))

#### 🐛 Bug fixes

- Webpack aliases now register an exact match (`$`) for parent paths that have subpaths, avoiding prefix collisions between `@nimbus-ds/patterns` and `@nimbus-ds/patterns/next`. ([#215](https://github.com/TiendaNube/nimbus-patterns/pull/215))

## 2026-07-30

#### 🐛 Bug fixes

- Re-triggered the release of `@nimbus-ds/patterns` as `1.38.0`. The `1.37.0` (`NavTabs.Item` `appearance`) and `1.38.0` (`BottomSheet`) releases never reached npm: the automated `feat: publish release` pull requests were left unmerged, so `master` stayed on `1.36.0` and every publish run recomputed the same `1.36.0`, which `--tolerate-republish` then skipped silently. ([#177](https://github.com/TiendaNube/nimbus-patterns/pull/177) by [@harrytiendanube](https://github.com/harrytiendanube))

## 2026-01-15

#### 🎉 New features

- Updated Storybook to version 8.6.14. ([#137](https://github.com/TiendaNube/nimbus-patterns/pull/137) by [@joacotornello](https://github.com/joacotornello))
- Applies a patch to `typescript-json-schema` to fix unsupported bigint type. ([#139](https://github.com/TiendaNube/nimbus-patterns/pull/139) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-08

#### 🎉 New features

- Added `publish-rc` script to publish Release Candidate versions of Nimbus packages. ([#116](https://github.com/TiendaNube/nimbus-patterns/pull/116) by [@joacotornello](https://github.com/joacotornello))

## 2025-04-25

#### 🎉 New features

- Added Cursor Rules to the project. ([#109](https://github.com/TiendaNube/nimbus-patterns/pull/109) by [@joacotornello](https://github.com/joacotornello))
- Added CodeRabbit config to the project. ([#109](https://github.com/TiendaNube/nimbus-patterns/pull/109) by [@joacotornello](https://github.com/joacotornello))

## 2025-04-24

#### 🎉 New features

- Added a [workflow](https://github.com/TiendaNube/nimbus-patterns/blob/master/.github/workflows/preview-storybook.yml) to build and deploy a Storybook preview to an S3 bucket when a pull request is opened, synchronized, or reopened. ([#110](https://github.com/TiendaNube/nimbus-patterns/pull/110) by [@harrytiendanube](https://github.com/harrytiendanube))

## 2023-12-22

### 🎉 New features

- Changed `Geist-Bold` font to `SemiBold` variant. ([#91](https://github.com/TiendaNube/nimbus-patterns/pull/91) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-12-06

#### 📚 3rd party library updates

- Updated `@nimbus-ds/icons@1.x`. ([#89](https://github.com/TiendaNube/nimbus-patterns/pull/89) by [@hrchioest](https://github.com/hrchioest))

## 2023-11-15

#### 📚 3rd party library updates

- Updated `@nimbus-ds/tokens@9.x`. ([#85](https://github.com/TiendaNube/nimbus-patterns/pull/85) by [@juanchigallego](https://github.com/juanchigallego))
- Updated `@nimbus-ds/styles@9.x`. ([#85](https://github.com/TiendaNube/nimbus-patterns/pull/85) by [@juanchigallego](https://github.com/juanchigallego))
- Updated `@nimbus-ds/components@5.x`. ([#85](https://github.com/TiendaNube/nimbus-patterns/pull/85) by [@juanchigallego](https://github.com/juanchigallego))
- Replaced `Centranube` font with `Geist`. ([#85](https://github.com/TiendaNube/nimbus-patterns/pull/85) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-10-17

### 🎉 New features

- Updated storybook to new version. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))

#### 📚 3rd party library updates

Updated `@storybook/addon-docs@7.5.1`. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
Updated `@storybook/addon-essentials@7.5.1`. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
Updated `@storybook/addon-interactions@7.5.1`. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
Updated `@storybook/addon-links@7.5.1`. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
Updated `@storybook/addon-mdx-gfm@7.5.1`. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
Updated `@storybook/react@7.5.1`. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
Updated `@storybook/react-webpack5@7.5.1`. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
Updated `@storybook/testing-library@0.2.2`. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
Updated `eslint-plugin-storybook@0.6.15`. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
Updated `storybook@.5.1`. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
Updated `storybook-dark-mode@3.0.1`. ([#80](https://github.com/TiendaNube/nimbus-patterns/pull/80) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-06-21

#### 📚 3rd party library updates

- Updated `@nimbus-ds/components@5.x`. ([#66](https://github.com/TiendaNube/nimbus-patterns/pull/66) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@nimbus-ds/styles@9.x`. ([#66](https://github.com/TiendaNube/nimbus-patterns/pull/66) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@nimbus-ds/tokens@8.x`. ([#66](https://github.com/TiendaNube/nimbus-patterns/pull/66) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-06-12

#### 🎉 New features

- Added stories documentation for templates. ([#60](https://github.com/TiendaNube/nimbus-patterns/pull/#60) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-06-06

#### 🎉 New features

- Added new github action to comment quality checklist on every pull request. ([#59](https://github.com/TiendaNube/nimbus-patterns/pull/#59) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-06-02

### 🎉 New features

- Updated storybook version to new major. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))

#### 📚 3rd party library updates

- Added `eslint-plugin-storybook@0.6.12`. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))
- Added `storybook@7.0.18`. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@storybook/blocks@7.0.18`. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@storybook/react-webpack5@7.0.18`. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@storybook/testing-library@7.0.18`. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@storybook/addon-essentials@7.0.18`. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@storybook/addon-interactions@7.0.18`. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@storybook/addon-links@7.0.18`. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@storybook/react@7.0.18`. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `storybook-dark-mode@3.0.0`. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@storybook/addon-a11y@6.0.13`. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@storybook/addon-controls@6.0.13`. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@storybook/addon-actions@6.0.13`. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@storybook/builder-webpack5@6.0.13`. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@storybook/manager-webpack5@6.0.13`. ([#58](https://github.com/TiendaNube/nimbus-patterns/pull/#58) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-04-10

#### 🎉 New features

- Creating a build script to build documentation for components and subcomponents. ([#34](https://github.com/TiendaNube/nimbus-patterns/pull/#34) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-04-06

#### 🎉 New features

- Added and configured turborepo to project. ([#33](https://github.com/TiendaNube/nimbus-patterns/pull/33) by [@juniorconquista](https://github.com/juniorconquista))
- Creating build script for building packages to parts of release versions. ([#33](https://github.com/TiendaNube/nimbus-patterns/pull/#33) by [@juniorconquista](https://github.com/juniorconquista))

#### 📚 3rd party library updates

- Updated `@nimbus-ds/components@4.1.0`. ([#33](https://github.com/TiendaNube/nimbus-patterns/pull/33) by [@juniorconquista](https://github.com/juniorconquista))
- Added `ts-loader@9.4.2`. ([#33](https://github.com/TiendaNube/nimbus-patterns/pull/33) by [@juniorconquista](https://github.com/juniorconquista))
- Added `turbo@1.8.8`. ([#33](https://github.com/TiendaNube/nimbus-patterns/pull/33) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@parcel/packager-ts@2.8.3`. ([#33](https://github.com/TiendaNube/nimbus-patterns/pull/33) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@parcel/transformer-typescript-tsc@2.8.0`. ([#33](https://github.com/TiendaNube/nimbus-patterns/pull/33) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@parcel/transformer-typescript-types@2.8.3`. ([#33](https://github.com/TiendaNube/nimbus-patterns/pull/33) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `parcel@2.8.0`. ([#33](https://github.com/TiendaNube/nimbus-patterns/pull/33) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-04-04

#### 📚 3rd party library updates

- Updated `@nimbus-ds/components@4.0.0`. ([#32](https://github.com/TiendaNube/nimbus-patterns/pull/32) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@nimbus-ds/styles@8.0.0`. ([#32](https://github.com/TiendaNube/nimbus-patterns/pull/32) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@nimbus-ds/tokens@7.0.0`. ([#32](https://github.com/TiendaNube/nimbus-patterns/pull/32) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-03-20

### 📚 3rd party library updates

- Updated `@nimbus-ds/styles@7.0.0`. ([#27](https://github.com/TiendaNube/nimbus-patterns/pull/27) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-02-27

### 📚 3rd party library updates

- Updated `@nimbus-ds/styles@6.13.0`. ([#22](https://github.com/TiendaNube/nimbus-patterns/pull/22) by [@juanchigallego](https://github.com/juanchigallego))
- Updated `@nimbus-ds/tokens@6.0.2`. ([#22](https://github.com/TiendaNube/nimbus-patterns/pull/22) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-02-17

### 🎉 New features

- Added dark mode support to storybook documentation. ([#20](https://github.com/TiendaNube/nimbus-patterns/pull/20) by [@juniorconquista](https://github.com/juniorconquista))

### 💡 Others

- Remove deprecated set-output usage in github actions. ([#20](https://github.com/TiendaNube/nimbus-patterns/pull/20) by [@juniorconquista](https://github.com/juniorconquista))

### 💡 Others

- Remove deprecated set-output usage in github actions. ([#20](https://github.com/TiendaNube/nimbus-patterns/pull/20) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-10

### 📚 3rd party library updates

- Updated `@nimbus-ds/styles@6.9.0`. ([#9](https://github.com/TiendaNube/nimbus-patterns/pull/9) by [@juanchigallego](https://github.com/juanchigallego))
- Updated `@nimbus-ds/styles@6.10.0`. ([#16](https://github.com/TiendaNube/nimbus-patterns/pull/16) by [@juanchigallego](https://github.com/juanchigallego))

### 💡 Others

- Update Storybook Webpack configuration to resolve local imports. ([#16](https://github.com/TiendaNube/nimbus-patterns/pull/16) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-02-02

### 📚 3rd party library updates

- Added `@nimbus-ds/styles` as dependency. ([#8](https://github.com/TiendaNube/nimbus-patterns/pull/8) by [@juanchigallego](https://github.com/juanchigallego))

### 💡 Others

- Added `CentraNube-Medium` font to Storybook. ([#8](https://github.com/TiendaNube/nimbus-patterns/pull/8) by [@juanchigallego](https://github.com/juanchigallego))

## 2022-11-09

### 🎉 New features

- Added github action responsible for validating the versions to be published of each component. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Added github action responsible for ensuring the quality of open pull requests. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Added github action responsible for sending the coverage code to codecov. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Added github action responsible for publishing nbo packages npm package manager. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Added github action responsible for updating `storybook` documentation. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Added `parcel` configuration to generate the builds of each package. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))

### 📚 3rd party library updates

- Added `ts-node@10.9.1`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-11-07

### 📚 3rd party library updates

- Updated `@babel/core@7.20.2`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@mdx-js/react@1.6.22`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@storybook/addon-a11y@6.5.13`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@storybook/addon-actions@6.5.13`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@storybook/addon-docs@6.5.13`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@storybook/addon-essentials@6.5.13`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@storybook/addon-interactions@6.5.13`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@storybook/addon-links@6.5.13`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@storybook/builder-webpack5@6.5.13`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@storybook/manager-webpack5@6.5.13`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@storybook/react@6.5.13`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@storybook/testing-library@0.0.13`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@svgr/webpack@6.5.1`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@types/babel__core@7`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `babel-loader@8.3.0`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `copy-webpack-plugin@11.0.0`. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))

### 🎉 New features

- Added `storybok` configuration to create component usage documentation. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))

### 💡 Others

- Added theme for storybook stories. ([#2](https://github.com/TiendaNube/nimbus-patterns/pull/2) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-11-02

### 📚 3rd party library updates

- Added `react@18.2.0`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `react-dom@18.2.0`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@commitlint/cli@17.2.0`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@commitlint/config-conventional@17.2.0`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@tiendanube/eslint-config@0.3.2`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@typescript-eslint/eslint-plugin@5.42.0`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@typescript-eslint/parser@5.42.0`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@jest/types@29.2.1`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))- Added `@testing-library/react@13.4.0`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@types/jest@29.2.1`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@types/react@18.0.24`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@types/react-dom@18.0.8`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `jest@29.2.2`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `jest-environment-jsdom@29.2.2`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `husky@8.0.1`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `eslint@8.26.0`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `eslint-config-airbnb@19.0.4`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `eslint-config-prettier@8.5.0`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `eslint-plugin-babel@5.3.1`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `eslint-plugin-import@2.26.0`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `eslint-plugin-jest@27.1.3`. ([#6](https://github.com/TiendaNube/nimbus-patterns/pull/6) by [@juniorconquista](https://github.com/juniorconquista))
- Added `eslint-plugin-jsx-a11y@6.6.1`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `eslint-plugin-mdx@2.0.5`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `eslint-plugin-prettier@4.2.1`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `eslint-import-resolver-typescript@3.5.2`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `eslint-plugin-react@7.31.10`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `eslint-plugin-react-hooks@4.6.0`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `eslint-plugin-sonarjs@0.16.0`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `eslint-plugin-spellcheck@0.0.19`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `eslint-plugin-testing-library@5.9.1`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `lint-staged@13.0.3`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `prettier@2.7.1`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `ts-jest@29.0.3`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `typescript@4.7.4`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))

### 🎉 New features

- Added yarn package manager settings. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `.editorconfig`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `.gitignore`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `CHANGELOG.md`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `CONTRIBUTING.md`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `README.md`. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))

### 💡 Others

- Added bug and new request issue templates. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added pull request template. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `Husky` configuration to automate local tasks. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `commitlint` configuration for commit message standardization. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `Eslint` configuration for local rule enforcement. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `Jest` configuration to run unit tests. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))
- Added `lint-staged` configuration to run quality rules on commit. ([#1](https://github.com/TiendaNube/nimbus-patterns/pull/1) by [@juniorconquista](https://github.com/juniorconquista))

<!-- ### 🛠 Breaking changes -->

<!-- ### 🐛 Bug fixes -->

<!-- ### ⚠️ Notices -->
