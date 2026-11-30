# Changelog

## [4.0.0](https://github.com/patternslib/pat-shopping-cart/compare/3.0.1...4.0.0) (2026-11-30)

### Breaking Changes

- **pat-shopping-cart:** Migrate to a class based pattern. ([ca22383](https://github.com/patternslib/pat-shopping-cart/commit/ca22383e43f13fcf0daf58e21243cbbb9eb36aea))

    pat-shopping-cart is now based on BasePattern:

    - The click and change listeners are registered via the Patternslib event
      registry and removed when the pattern is destroyed.

    - Emptying the cart now dispatches a native change event on the unchecked
      checkboxes, so native event listeners are notified too.

    - Add tests.

    Fix checkbox handling: the change handler now follows the checked state of
    the checkbox instead of toggling the cart state. Before, emptying the cart
    triggered the change handler of each unchecked checkbox, which added the
    item back to the cart. The checkbox kept the in-cart class and the action
    buttons were set to has-items although the cart was empty.

    Breaking change for JavaScript users: the default export is now the pattern
    class. The jQuery plugin and the static `init($el)` method are gone.
    `storage` is now an instance attribute instead of being shared on the
    prototype. The pattern instance is not stored in `$el.data()` anymore.

    Ref: Patternslib ADR 0009

    Assisted-by: Claude Opus 5.5

### Bug Fixes

- **pat-shopping-cart:** Fix label state, disabled actions and removing unknown items. ([ddc535d](https://github.com/patternslib/pat-shopping-cart/commit/ddc535d48cd5c1a2f6e6d86efe84afac5cdf495e))

    - Set the checked class only on the label of a checkbox which is in the
      cart. Before, a typo ("lable") set it on every ancestor up to <html>.

    - Disable the action buttons again after emptying the cart, as they are
      disabled on initialization with an empty cart.

    - Removing an item which is not in the cart does nothing. Before, it removed
      the last item from the cart, or emptied the cart if it contained one item.

    Assisted-by: Claude Opus 5.5

### Maintenance

- @patternslib/dev upgrade - ignore stats.json and stats.html. ([1d94058](https://github.com/patternslib/pat-shopping-cart/commit/1d94058483edeb5cb8a6c7f4d2c74a972d2a3a1c))
- @patternslib/dev upgrade - remove build:stats script in favor of make stats.json. ([1869cc5](https://github.com/patternslib/pat-shopping-cart/commit/1869cc56b2ca640f34cd5b4ea0ae1c2e882f8ab7))
- Update dependencies. ([65fb959](https://github.com/patternslib/pat-shopping-cart/commit/65fb959219bfb7e9007a35506115213591a22755))
- Update pnpm. ([29667c2](https://github.com/patternslib/pat-shopping-cart/commit/29667c2868d1972f45f6375591d532083a6091b1))

## [3.0.1](https://github.com/patternslib/pat-shopping-cart/compare/3.0.0...3.0.1) (2026-11-06)

### Maintenance

- @patternslib/dev upgrade - create eslint.config.js. ([a904fef](https://github.com/patternslib/pat-shopping-cart/commit/a904fef26d0c6929893e66b2c015628ca6ef4fca))
- @patternslib/dev upgrade - remove .husky directory in favor of git hooks. ([304efe3](https://github.com/patternslib/pat-shopping-cart/commit/304efe3dc79d5de3aa5c7c2e0aa0f9acfba3e445))
- @patternslib/dev upgrade - remove old .eslintrc.js. ([c6bd624](https://github.com/patternslib/pat-shopping-cart/commit/c6bd624aab3b7d6be143bf4937654118563f6a37))
- Fix bundle URL in demo. ([151d921](https://github.com/patternslib/pat-shopping-cart/commit/151d9218573554449b8ec1962df899f8d26153c9))
- Switch to pnpm. ([be1814a](https://github.com/patternslib/pat-shopping-cart/commit/be1814aa721dc66e8ad5748f9001769393247d44))
- Update dependencies. ([b131d1a](https://github.com/patternslib/pat-shopping-cart/commit/b131d1afb1d1aaa9a8639c3f3640feb7beed6174))
- Use submit event instead submit method which would not trigger a submit event. ([796ebb2](https://github.com/patternslib/pat-shopping-cart/commit/796ebb2a5ad309e662ee99694d0aa3de806d0906))

## [3.0.0](https://github.com/patternslib/pat-shopping-cart/compare/3.0.0-alpha.0...3.0.0) (2022-06-28)

### Maintenance

- @patternslib/patternslib needs to be installed. Adding to devDependencies to avoid version clashes with other packages depending on it. ([80766c2](https://github.com/patternslib/pat-shopping-cart/commit/80766c2e97ba1f1f2b5f24c42444c9f5a47fa135))

- Upgrade to @patternslib/dev 2.2.0 and adapt module federation config. ([5cd6a7b](https://github.com/patternslib/pat-shopping-cart/commit/5cd6a7b967cd1e573307fa9daabeb629326ab83b))

## [3.0.0-alpha.0](https://github.com/patternslib/pat-shopping-cart/compare/2.0.0...3.0.0-alpha.0) (2022-06-15)

### Features

- **Build:** Build module federation enabled bundles. ([fdf16a4](https://github.com/patternslib/pat-shopping-cart/commit/fdf16a4d191e3fa6180e73ef7dd75256550bf649))

### Breaking Changes

- Depend on @patternslib/dev and extend config from there. ([adc614a](https://github.com/patternslib/pat-shopping-cart/commit/adc614ac1b725d283ba86fac03e5546f73a705f3))

- Extend babel config from @patternslib/dev. ([f33e6fd](https://github.com/patternslib/pat-shopping-cart/commit/f33e6fd54c38664a00754ce50425e03c43df5578))

- Extend commitlint config from @patternslib/dev. ([46650d2](https://github.com/patternslib/pat-shopping-cart/commit/46650d26feb99beb5942e938b9ad861010284627))

- Extend eslint config from @patternslib/dev. ([3c4cb9a](https://github.com/patternslib/pat-shopping-cart/commit/3c4cb9aca3b76f3ac7c2d9697c07e11aee04efb6))

- Extend jest config from @patternslib/dev. ([fcdf079](https://github.com/patternslib/pat-shopping-cart/commit/fcdf07936eb9dbf32aa094bbf6bf631545542aad))

- Extend Makefile from @patternslib/dev. ([3847470](https://github.com/patternslib/pat-shopping-cart/commit/3847470af2b74af48aea8ea0953ce39beb0fedb2))

- Extend prettier config from @patternslib/dev. ([4e6c3bb](https://github.com/patternslib/pat-shopping-cart/commit/4e6c3bb44de093856f27a6a3295866e72d4192fc))

- Extend release-it config from @patternslib/dev. ([ffe1ada](https://github.com/patternslib/pat-shopping-cart/commit/ffe1adab398f92a9ea31cbf92b3c50e0fd96d8ec))

- Extend webpack config from @patternslib/dev. ([dd4a0a2](https://github.com/patternslib/pat-shopping-cart/commit/dd4a0a2b90b91b2ab1f4a3fb67813c3f348d6f22))

### Maintenance

- **build:** Add build:dev script to package.json to create a unminified development build. ([deaae50](https://github.com/patternslib/pat-shopping-cart/commit/deaae504701cc3d8385c45450626186a4459c2b3))

- **Build:** @patternslib/patternslib as peerDependency. ([ee61fff](https://github.com/patternslib/pat-shopping-cart/commit/ee61fff57175697ac00f30b672c6c00589a772cf))Move @patternslib/patternslib dependency to peerDependencies and set to any version to avoid version conflicts when this package is a dependency of another Patternslib based package.

- **Build:** Add @patternslib/patternslib also to devDependencies so that we get it installed. ([9d25a41](https://github.com/patternslib/pat-shopping-cart/commit/9d25a41c185ba8a24d2ff0877b4db3b07e5de209))

- **Build:** Add keyword "patternslib" to package.json. ([c1abab6](https://github.com/patternslib/pat-shopping-cart/commit/c1abab6d16a7f66ff46472f1cd32692a32bd60bb))

- **Build:** Explicitly add jquery as a dependency. ([2271120](https://github.com/patternslib/pat-shopping-cart/commit/227112080349e608f1df645534871bf340089180))

- **Build:** Extend jest.config.js from Patternslib and reuse their setupTests file too. ([4df0b70](https://github.com/patternslib/pat-shopping-cart/commit/4df0b701857036d5126727e3473ac4addab6908a))

- **Build:** Keep yarn.lock in repository. ([3435232](https://github.com/patternslib/pat-shopping-cart/commit/343523260dfba45556f429015a8cde4c98da26f0))

- **Build:** Makefile - Allow OTP when publishing to npm, build bundles and publish them on GitHub, add pre-release targets. ([9a8e530](https://github.com/patternslib/pat-shopping-cart/commit/9a8e530999af83e4230d9ba33c03e52fc0b08ff5))

- **Build:** Remove dependency regenerator-runtime except from test setup. The async/await runtime handling is already built-in in current Babel. ([b774693](https://github.com/patternslib/pat-shopping-cart/commit/b7746934b6b7014c3d476d865c5f26f85320ce2b))

- **Build:** Update GitHub actions setup. ([3cad038](https://github.com/patternslib/pat-shopping-cart/commit/3cad038d3f817bea0986fe19f9aad4f253e9f8e0))

- **Build:** Upgrade and cleanup dependencies. ([d4b68f1](https://github.com/patternslib/pat-shopping-cart/commit/d4b68f163c25a5a0c73cf39754a721c0f4bb6854))

- **webpack:** Configure devServer static directory. ([eebb62a](https://github.com/patternslib/pat-shopping-cart/commit/eebb62a347382772907e46ebe150f59b30a8fc14))

## [2.0.0](https://github.com/patternslib/pat-shopping-cart/compare/1.1.0...2.0.0) (2021-11-18)

### Breaking Changes

- Upgrade to Webpack 5. ([0381039](https://github.com/patternslib/pat-shopping-cart/commit/03810398869f343bbcfd45564706c13612644f40))

### Maintenance

- **build:** Extend Patternslib release-it config file. ([ade4792](https://github.com/patternslib/pat-shopping-cart/commit/ade4792d233591bfba2ac190b133d12960d653c3))

- **build:** Release on GitHub releases. ([0f7474d](https://github.com/patternslib/pat-shopping-cart/commit/0f7474df6d05bb75b1bb17efc40aebabf5433e53))

- Upgrade up to minor versions. ([1ab72bf](https://github.com/patternslib/pat-shopping-cart/commit/1ab72bffd0dec4e93669163b59aa3877fdad4bce))

## [1.1.0](https://github.com/patternslib/pat-shopping-cart/compare/1.0.0...1.1.0) (2021-06-15)

### Maintenance

- Test updates after jest upgrade. ([ed9c1df](https://github.com/patternslib/pat-shopping-cart/commit/ed9c1df78db7d64be40b1208e4903a2aa9e7cc2c))
- **dependencies:** Depend on Patternslib v4.4.0. ([4dc5ad7](https://github.com/patternslib/pat-shopping-cart/commit/4dc5ad7d1fc80af9673bb6bdc2be3688dd99ec01))
- **dependencies:** Upgrade dependencies on minor+patch level. ([cd98aa3](https://github.com/patternslib/pat-shopping-cart/commit/cd98aa316b1a1a2587d6e431f2098ead620be4be))
- **make release-patch:** Add missing patch for patch level releases. ([74a6289](https://github.com/patternslib/pat-shopping-cart/commit/74a6289f65af4efc0dbf72aedbb286b8ccbc778f))
- **Release:** Remove the release-web target. Only Patternslib releases are pushed to Patterns-releases on Github. ([4e91f8f](https://github.com/patternslib/pat-shopping-cart/commit/4e91f8fcd41000d27be008588f44b646b7c48d1a))
- **Release process:** Do not include the release commit in the changelog. ([3b50c53](https://github.com/patternslib/pat-shopping-cart/commit/3b50c53a11123f00eeabc495ce96c2049fb209cd))
- **webpack:** Adapt start script to recent dependency changes. ([dd67bc4](https://github.com/patternslib/pat-shopping-cart/commit/dd67bc4496f10a793841d8fd79b778fb9f2845f9))
- **webpack:** Simplify webpack. ([134ab1d](https://github.com/patternslib/pat-shopping-cart/commit/134ab1d7a6759066b30af02430d8951ae6727165))

## 1.0.0 (2021-04-20)

### Maintenance

- Prepare release, move repo to github/patternslib ([7a35d81](https://github.com/patternslib/pat-shopping-cart/commit/7a35d81df0a7f336798399f3d2f2d003b6c6a94c))
- **Tests:** Add basic tests. ([4c34331](https://github.com/patternslib/pat-shopping-cart/commit/4c3433104411823e203da24eb32b4047bb8dfa20))
- Upgrade to Patternslib v4 final - shoppingcart customizations. ([d3c815a](https://github.com/patternslib/pat-shopping-cart/commit/d3c815a298f20e897906790d911f6dc3b7a627d9))
- Upgrade to Patternslib v4 final. ([da4292f](https://github.com/patternslib/pat-shopping-cart/commit/da4292f59c3d946503e29bdb01b458a61c61daad))

## 1.0.0 - unreleased

- Upgrade to ES6.
