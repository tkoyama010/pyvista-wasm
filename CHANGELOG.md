# Changelog

## [0.18.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.17.0...pyvista-wasm-v0.18.0) (2026-12-11)


### Features

* add manually triggered pi agent workflow ([#880](https://github.com/tkoyama010/pyvista-wasm/issues/880)) ([047cd4d](https://github.com/tkoyama010/pyvista-wasm/commit/047cd4d316ac5d7ed9e8a3b45ce7564427709453))


### Bug Fixes

* adapt lint setup for Biome 2.6.9 ([#914](https://github.com/tkoyama010/pyvista-wasm/issues/914)) ([f70dbf9](https://github.com/tkoyama010/pyvista-wasm/commit/f70dbf92ab096b5b03e6b0e8b77b6e3cbafb01b1))
* load contributors image from contrib.rocks directly ([#913](https://github.com/tkoyama010/pyvista-wasm/issues/913)) ([174abb1](https://github.com/tkoyama010/pyvista-wasm/commit/174abb1d7dcc246b078db5d2d6427f8ee2114058))

## [0.17.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.16.0...pyvista-wasm-v0.17.0) (2026-11-13)

### Features

- add Chart2D and Plotter.add_chart ([#806](https://github.com/tkoyama010/pyvista-wasm/issues/806)) ([b08985d](https://github.com/tkoyama010/pyvista-wasm/commit/b08985da3206c829ff024d4c87300cee17bd043e))
- add dataset family for VTK::CommonDataModel parity ([#802](https://github.com/tkoyama010/pyvista-wasm/issues/802)) ([1fd9812](https://github.com/tkoyama010/pyvista-wasm/commit/1fd9812393bb1ac77305c424b8f0f4ad7af9509e))
- Add native .vtp XML read/save ([#840](https://github.com/tkoyama010/pyvista-wasm/issues/840)) ([4a84a1a](https://github.com/tkoyama010/pyvista-wasm/commit/4a84a1a0a21a90c9d80f0238e11c706a484a175b))
- add PolyData.smooth Laplacian filter ([#810](https://github.com/tkoyama010/pyvista-wasm/issues/810)) ([13c84eb](https://github.com/tkoyama010/pyvista-wasm/commit/13c84eb9146abe892d296138bc011c44163cb2f6))
- Add Polygon, Triangle and Tetrahedron source meshes ([#842](https://github.com/tkoyama010/pyvista-wasm/issues/842)) ([072d9d4](https://github.com/tkoyama010/pyvista-wasm/commit/072d9d4209047614248c13687396e5e1f0d722a7))
- add Transform class and PolyData.transform ([#804](https://github.com/tkoyama010/pyvista-wasm/issues/804)) ([590e089](https://github.com/tkoyama010/pyvista-wasm/commit/590e08929d928ebf2e29a688ef21f62c16621e4b))
- add_mesh(transform=...) to apply Transform to actors ([#805](https://github.com/tkoyama010/pyvista-wasm/issues/805)) ([9e8459a](https://github.com/tkoyama010/pyvista-wasm/commit/9e8459a8a58716c14dacfef81ab09284fef71b91))
- set up Transifex sync for the docs translation project ([#809](https://github.com/tkoyama010/pyvista-wasm/issues/809)) ([8001bde](https://github.com/tkoyama010/pyvista-wasm/commit/8001bdefb59a90c51ccdf04932a3b46e63d776da))

### Bug Fixes

- adapt lint setup for Biome 2.6.5 ([#872](https://github.com/tkoyama010/pyvista-wasm/issues/872)) ([e7828aa](https://github.com/tkoyama010/pyvista-wasm/commit/e7828aa45fa7ca591decc8edd404dc0ec9876705))
- **biome:** enable all nursery rules except noUnsafeTypeAssertion and useConsistentFunctionStyle ([#823](https://github.com/tkoyama010/pyvista-wasm/issues/823)) ([4f517a9](https://github.com/tkoyama010/pyvista-wasm/commit/4f517a9aec3c2bf750165bc3d9c0b311ab092546))
- bump minimatch to ^11.0.1 (GHSA-g3hv-75wg-m249) ([#854](https://github.com/tkoyama010/pyvista-wasm/issues/854)) ([264ad32](https://github.com/tkoyama010/pyvista-wasm/commit/264ad320cec97c2670fa4ff85230f71b97b2f237))
- complete ADR-0015 ja translations and add translation-completeness CI ([#808](https://github.com/tkoyama010/pyvista-wasm/issues/808)) ([f3f50e2](https://github.com/tkoyama010/pyvista-wasm/commit/f3f50e2937aef5c41447801fdedbddbe7c0ad555))
- mount src into JupyterLite drive so docs examples can import pyvista_wasm ([#844](https://github.com/tkoyama010/pyvista-wasm/issues/844)) ([5ab8d3c](https://github.com/tkoyama010/pyvista-wasm/commit/5ab8d3c7374dfdb310081ff629f284a450413f4c))
- resolve Dependabot security alerts for tornado and vue-i18n ([#822](https://github.com/tkoyama010/pyvista-wasm/issues/822)) ([5810395](https://github.com/tkoyama010/pyvista-wasm/commit/5810395ddee9dea6c2849aa837a3b92a932d0b05))
- sync ja translation catalogs from Transifex ([#812](https://github.com/tkoyama010/pyvista-wasm/issues/812)) ([6be1931](https://github.com/tkoyama010/pyvista-wasm/commit/6be1931c7a3f75baa9c0667ee87b5c2ab6af6569))
- sync Transifex badge into README translations ([#850](https://github.com/tkoyama010/pyvista-wasm/issues/850)) ([8bcb870](https://github.com/tkoyama010/pyvista-wasm/commit/8bcb8707b5d2a77f23b6a423cbabbf4288a040e9))

### Reverts

- "fix(biome): enable all nursery rules except noUnsafeTypeAssertion and useConsistentFunctionStyle" ([#843](https://github.com/tkoyama010/pyvista-wasm/issues/843)) ([4c00476](https://github.com/tkoyama010/pyvista-wasm/commit/4c00476399c91d98d3e9765cc411b69041756a4b))

### Documentation

- add pre-commit as a contributor for maintenance ([#860](https://github.com/tkoyama010/pyvista-wasm/issues/860)) ([f5eb084](https://github.com/tkoyama010/pyvista-wasm/commit/f5eb0843f240e0448df5757bf31573778764f5b1))
- add transifex as a contributor for doc, and translation ([#858](https://github.com/tkoyama010/pyvista-wasm/issues/858)) ([3adc43f](https://github.com/tkoyama010/pyvista-wasm/commit/3adc43fbddb4155bc2ad86c37cc1bb710953c51b))
- ADR-0015 filter execution strategy on the vtk-wasm pipeline ([#807](https://github.com/tkoyama010/pyvista-wasm/issues/807)) ([81bbcf9](https://github.com/tkoyama010/pyvista-wasm/commit/81bbcf90bf27ae6d2a3de141732607042be629b1))
- document Transifex translation workflow in contributing guide ([#848](https://github.com/tkoyama010/pyvista-wasm/issues/848)) ([bbfd2e5](https://github.com/tkoyama010/pyvista-wasm/commit/bbfd2e5fc9111f3deb9cb39da26fe8a2232193b1))
- remove badge comment markers, keep badge only ([#861](https://github.com/tkoyama010/pyvista-wasm/issues/861)) ([0a8a840](https://github.com/tkoyama010/pyvista-wasm/commit/0a8a840168e1413dd5e42c958f3bb5473227e69e))
- Updates for project pyvista-wasm-doc ([#849](https://github.com/tkoyama010/pyvista-wasm/issues/849)) ([bd3a171](https://github.com/tkoyama010/pyvista-wasm/commit/bd3a171b36292b57d664145fb296ef7d81714c6d))
- Updates for project pyvista-wasm-doc ([#862](https://github.com/tkoyama010/pyvista-wasm/issues/862)) ([22c2de1](https://github.com/tkoyama010/pyvista-wasm/commit/22c2de19d61197ed44486c0899379af6fce8963b))
- use dynamic all-contributors badge count ([#859](https://github.com/tkoyama010/pyvista-wasm/issues/859)) ([51a7161](https://github.com/tkoyama010/pyvista-wasm/commit/51a7161d0f5940ba7ec8f5d5b3802e92ba5f7791))

## [0.16.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.15.4...pyvista-wasm-v0.16.0) (2026-10-24)

### Features

- test against Python 3.15 ([#772](https://github.com/tkoyama010/pyvista-wasm/issues/772)) ([99092d7](https://github.com/tkoyama010/pyvista-wasm/commit/99092d76a76421dbdc766837323ff3bc07de5585))

### Bug Fixes

- bump filelock to 4.2.4 to resolve Dependabot alerts ([#768](https://github.com/tkoyama010/pyvista-wasm/issues/768)) ([d9cd932](https://github.com/tkoyama010/pyvista-wasm/commit/d9cd932b540ef960ade2d33168998d143437f96b))
- bump virtualenv to 21.14.13 to resolve Dependabot alerts ([#769](https://github.com/tkoyama010/pyvista-wasm/issues/769)) ([16de6da](https://github.com/tkoyama010/pyvista-wasm/commit/16de6da0b7d3e5b8f58b43420d8eed2306b6dbad))
- bump zod to 4.6.7 to resolve Dependabot alert ([#770](https://github.com/tkoyama010/pyvista-wasm/issues/770)) ([675a35a](https://github.com/tkoyama010/pyvista-wasm/commit/675a35ac8a27359d06f49a24298ff04ad26984cb))

## [0.15.4](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.15.3...pyvista-wasm-v0.15.4) (2026-10-23)

### Bug Fixes

- bump dompurify to ^3.4.17 in slides overrides ([#766](https://github.com/tkoyama010/pyvista-wasm/issues/766)) ([1d6d808](https://github.com/tkoyama010/pyvista-wasm/commit/1d6d80815bb63849c6c501a43ee0016d8005fcce))

## [0.15.3](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.15.2...pyvista-wasm-v0.15.3) (2026-10-22)

### Bug Fixes

- **deps:** override katex to ^0.18.2 to fix GHSA-238p-pmpm-9mq7 ([#741](https://github.com/tkoyama010/pyvista-wasm/issues/741)) ([1798db3](https://github.com/tkoyama010/pyvista-wasm/commit/1798db3fde8138bc53c6bd294c297b89b8d144c2))
- remove vulnerable sprintf-js from slides dependencies ([#740](https://github.com/tkoyama010/pyvista-wasm/issues/740)) ([b5f0ac4](https://github.com/tkoyama010/pyvista-wasm/commit/b5f0ac430495e086094c0b1f66b6fc1fa00405d6))
- resolve Dependabot security alerts for Pillow, GitPython, nbconvert ([#764](https://github.com/tkoyama010/pyvista-wasm/issues/764)) ([409d77f](https://github.com/tkoyama010/pyvista-wasm/commit/409d77f435a0ab734e9194c36109c95b24cb0087))

## [0.15.2](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.15.1...pyvista-wasm-v0.15.2) (2026-10-04)

### Bug Fixes

- bump greenlet to 3.5.6 for Python 3.14 ([#726](https://github.com/tkoyama010/pyvista-wasm/issues/726)) ([67b21db](https://github.com/tkoyama010/pyvista-wasm/commit/67b21dbafd0733aeff0a28b4e788056cdb5073c0))

## [0.15.1](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.15.0...pyvista-wasm-v0.15.1) (2026-10-03)

### Bug Fixes

- bump jupyterlite-core to 0.8.5 for Dependabot alerts ([#724](https://github.com/tkoyama010/pyvista-wasm/issues/724)) ([2b5af04](https://github.com/tkoyama010/pyvista-wasm/commit/2b5af04e0db8dbb7a1fb5329c6f0512a101785dc))

### Reverts

- "chore: update VTK.wasm binary to 9.7.20260927" ([#725](https://github.com/tkoyama010/pyvista-wasm/issues/725)) ([6fb2438](https://github.com/tkoyama010/pyvista-wasm/commit/6fb2438b27e8a94880a6da5cb3288c59db98d136))

### Documentation

- improve AGENTS.md following GitHub's lessons from 2,500+ repositories ([#710](https://github.com/tkoyama010/pyvista-wasm/issues/710)) ([5e10410](https://github.com/tkoyama010/pyvista-wasm/commit/5e10410ea205b2fdb5f38459a11ca0e49129099e))

## [0.15.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.14.0...pyvista-wasm-v0.15.0) (2026-09-26)

### Features

- add GitHub CLI to devcontainer ([#706](https://github.com/tkoyama010/pyvista-wasm/issues/706)) ([60e0abd](https://github.com/tkoyama010/pyvista-wasm/commit/60e0abdc7099b24eec191192d86f412e2abd294e))
- forward OPENCODE_API env vars into devcontainer setup ([#704](https://github.com/tkoyama010/pyvista-wasm/issues/704)) ([42e72f0](https://github.com/tkoyama010/pyvista-wasm/commit/42e72f05b9e9d0ce1d798791d8a2042d13dc3140))

### Bug Fixes

- **deps:** bump image-size to fix Dependabot alerts [#132](https://github.com/tkoyama010/pyvista-wasm/issues/132) and [#133](https://github.com/tkoyama010/pyvista-wasm/issues/133) ([#707](https://github.com/tkoyama010/pyvista-wasm/issues/707)) ([e2d12c3](https://github.com/tkoyama010/pyvista-wasm/commit/e2d12c32851d27f41518bc89d322bc3bee8d9e70))

## [0.14.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.13.0...pyvista-wasm-v0.14.0) (2026-09-23)

### Features

- add download_venus_surface() to match pyvista.examples.planets ([#653](https://github.com/tkoyama010/pyvista-wasm/issues/653)) ([70dc4c3](https://github.com/tkoyama010/pyvista-wasm/commit/70dc4c3ada72603d6044a967375bac8e08f02d1c))
- add GitHub Codespaces devcontainer for pi coding agent ([#684](https://github.com/tkoyama010/pyvista-wasm/issues/684)) ([d579385](https://github.com/tkoyama010/pyvista-wasm/commit/d579385c3c12413cd02012127b9b24cfdb3d06b6))
- add load_earth() to match pyvista.examples.planets ([#634](https://github.com/tkoyama010/pyvista-wasm/issues/634)) ([e58f95f](https://github.com/tkoyama010/pyvista-wasm/commit/e58f95fd5b920bca7d67592ee1feb04f330d984c))
- add load_jupiter() and download_jupiter_surface() to match pyvista.examples.planets ([#673](https://github.com/tkoyama010/pyvista-wasm/issues/673)) ([d80fc53](https://github.com/tkoyama010/pyvista-wasm/commit/d80fc533afab96f7633e2283492f7a6aedd9bdaf))
- add load_mercury() and download_mercury_surface() to match pyvista.examples.planets ([#674](https://github.com/tkoyama010/pyvista-wasm/issues/674)) ([a76a4a6](https://github.com/tkoyama010/pyvista-wasm/commit/a76a4a6a3e7743ceffad4a0cf331e25f99a5c1e1))
- add load_moon() and download_moon_surface() to match pyvista.examples.planets ([#659](https://github.com/tkoyama010/pyvista-wasm/issues/659)) ([2a378c3](https://github.com/tkoyama010/pyvista-wasm/commit/2a378c3f7f78c816a9bddfa28145d6ccca762176))
- add load_moon() and download_moon_surface() to match pyvista.examples.planets ([#672](https://github.com/tkoyama010/pyvista-wasm/issues/672)) ([defd9c7](https://github.com/tkoyama010/pyvista-wasm/commit/defd9c7c3934f142d1934091f6178c0de7d5dbb5))
- add load_neptune() and download_neptune_surface() to match pyvista.examples.planets ([#675](https://github.com/tkoyama010/pyvista-wasm/issues/675)) ([e29afec](https://github.com/tkoyama010/pyvista-wasm/commit/e29afec5e79aa037eceb08e0c311c7465c63d29b))
- add load_pluto() and download_pluto_surface() to match pyvista.examples.planets ([#671](https://github.com/tkoyama010/pyvista-wasm/issues/671)) ([cd86c16](https://github.com/tkoyama010/pyvista-wasm/commit/cd86c16eb8749261a1f91d50804072cc70899889))
- add load_saturn() and download_saturn_surface() to match pyvista.examples.planets ([#678](https://github.com/tkoyama010/pyvista-wasm/issues/678)) ([688b866](https://github.com/tkoyama010/pyvista-wasm/commit/688b866522656a66182f9e14e1c83920bc0795c2))
- add load_sun() and download_sun_surface() to match pyvista.examples.planets ([#677](https://github.com/tkoyama010/pyvista-wasm/issues/677)) ([580ffed](https://github.com/tkoyama010/pyvista-wasm/commit/580ffed8272af2c64df46ada421d79c9bf78194d))
- add load_uranus() and download_uranus_surface() to match pyvista.examples.planets ([#658](https://github.com/tkoyama010/pyvista-wasm/issues/658)) ([53cb348](https://github.com/tkoyama010/pyvista-wasm/commit/53cb348b52394077a471012f9df7c15756df4f00))
- add load_venus() to match pyvista.examples.planets ([#649](https://github.com/tkoyama010/pyvista-wasm/issues/649)) ([d08423e](https://github.com/tkoyama010/pyvista-wasm/commit/d08423e3aa44d16b62606603cff81e5fee3e3613))
- add pretty-format-json hook to pre-commit ([#685](https://github.com/tkoyama010/pyvista-wasm/issues/685)) ([8320457](https://github.com/tkoyama010/pyvista-wasm/commit/8320457c8357046419f0729c2f201b24850bc52f))
- add Traditional Chinese (Taiwan Mandarin) README and slide locale ([#636](https://github.com/tkoyama010/pyvista-wasm/issues/636)) ([eadddb3](https://github.com/tkoyama010/pyvista-wasm/commit/eadddb3936bf9de744ab34a8abada53ac9910ead))
- default the Codespace pi agent to opencode glm-5.3-flash ([#689](https://github.com/tkoyama010/pyvista-wasm/issues/689)) ([bcd1d64](https://github.com/tkoyama010/pyvista-wasm/commit/bcd1d64954f838ec5877f67f0ac34a3c03274c19))
- install herdr in Codespaces so agent terminals survive reconnects ([#690](https://github.com/tkoyama010/pyvista-wasm/issues/690)) ([4417859](https://github.com/tkoyama010/pyvista-wasm/commit/4417859793e30c76cc601ce7e066cf3bc090dea8))
- prebuild Codespaces dev container image on main ([#687](https://github.com/tkoyama010/pyvista-wasm/issues/687)) ([b1d0514](https://github.com/tkoyama010/pyvista-wasm/commit/b1d0514911e3a8aed38ceb122077b94196662ff9))
- run pyadr pre-commit hooks on ADR files ([#656](https://github.com/tkoyama010/pyvista-wasm/issues/656)) ([c19e53d](https://github.com/tkoyama010/pyvista-wasm/commit/c19e53d273021908815dbab6095c1ec205b09640))

### Bug Fixes

- add download_earth_surface and wire texture to load_earth example ([#637](https://github.com/tkoyama010/pyvista-wasm/issues/637)) ([cab6bbe](https://github.com/tkoyama010/pyvista-wasm/commit/cab6bbed88a8d5a8639319d39cef1c40df400529))
- patch Dependabot security alerts for js-yaml and hono ([#647](https://github.com/tkoyama010/pyvista-wasm/issues/647)) ([6aac093](https://github.com/tkoyama010/pyvista-wasm/commit/6aac093a8d6587ad1c07b7f006c5950f8c1991dd))
- resolve 7 open dependabot security alerts ([#607](https://github.com/tkoyama010/pyvista-wasm/issues/607)) ([a8731f6](https://github.com/tkoyama010/pyvista-wasm/commit/a8731f679084cdb5130e7b9af668b8dcb2190791))
- show actionable error when WebGL2 is unavailable instead of blank canvas ([#680](https://github.com/tkoyama010/pyvista-wasm/issues/680)) ([f44a267](https://github.com/tkoyama010/pyvista-wasm/commit/f44a267dbd42423dd80493f2218a8849d9e8b760))
- **terraform:** ignore unreadable merge settings in least-privilege plan ([#688](https://github.com/tkoyama010/pyvista-wasm/issues/688)) ([2e0062c](https://github.com/tkoyama010/pyvista-wasm/commit/2e0062c90b72987c5e591df90cfd401790a33c18))

### Documentation

- add ADR on keeping Biome over xo as the JS/TS linter ([#652](https://github.com/tkoyama010/pyvista-wasm/issues/652)) ([90a8bce](https://github.com/tkoyama010/pyvista-wasm/commit/90a8bce6920ab789577c18ce4366ab9081a86d6c))
- add ADRs on the pi coding agent Codespace environment and Nix ([#670](https://github.com/tkoyama010/pyvista-wasm/issues/670)) ([5e68132](https://github.com/tkoyama010/pyvista-wasm/commit/5e681324c31bc93ed07034c31b73dcedd142eb8d))
- add load_earth and rotate_z to API reference ([#635](https://github.com/tkoyama010/pyvista-wasm/issues/635)) ([6f38e88](https://github.com/tkoyama010/pyvista-wasm/commit/6f38e887b5ecbd9fdd612d9aa79fd454dea2f3a7))

## [0.13.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.12.0...pyvista-wasm-v0.13.0) (2026-08-26)

### Features

- add download_mars_surface planet example helper ([#580](https://github.com/tkoyama010/pyvista-wasm/issues/580)) ([670957e](https://github.com/tkoyama010/pyvista-wasm/commit/670957e3aff3d7a9bf9096dfdcb42944c9167348))
- attach surface textures in vtk-wasm renderer ([#582](https://github.com/tkoyama010/pyvista-wasm/issues/582)) ([cc9aba9](https://github.com/tkoyama010/pyvista-wasm/commit/cc9aba9aedbe90372e4da29cc910237132888b72))

### Bug Fixes

- render surface textures via vtkImageData + SetTexture ([#584](https://github.com/tkoyama010/pyvista-wasm/issues/584)) ([6cf5ee9](https://github.com/tkoyama010/pyvista-wasm/commit/6cf5ee9ad82e1a178463683dfb3037f0f42e397e))

### Documentation

- add ADR-0010 to track PyVista API coverage matrix ([#567](https://github.com/tkoyama010/pyvista-wasm/issues/567)) ([a77df00](https://github.com/tkoyama010/pyvista-wasm/commit/a77df003feb0db391a4bda6d0171c2bda06861a6))
- add Google Colaboratory badge to README ([#573](https://github.com/tkoyama010/pyvista-wasm/issues/573)) ([74b09e3](https://github.com/tkoyama010/pyvista-wasm/commit/74b09e38e45b418424c34b53dc6231b1e77b598a))
- add tkoyama010 as a contributor for talk ([#577](https://github.com/tkoyama010/pyvista-wasm/issues/577)) ([f2b3121](https://github.com/tkoyama010/pyvista-wasm/commit/f2b3121d1ed3a33668a71d697cdec8aab04a489e))

### Continuous Integration

- add validate-pyproject pre-commit hook ([#576](https://github.com/tkoyama010/pyvista-wasm/issues/576)) ([9784bbd](https://github.com/tkoyama010/pyvista-wasm/commit/9784bbd3d5990f2626f3e59b661dd5fa1964accc))

## [0.12.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.11.0...pyvista-wasm-v0.12.0) (2026-08-21)

### Features

- add yamllint and yamlfmt for YAML formatting and linting ([#505](https://github.com/tkoyama010/pyvista-wasm/issues/505)) ([2aaefc9](https://github.com/tkoyama010/pyvista-wasm/commit/2aaefc98af7e373b468ad5a9be497d28708f5e08))
- **slides:** add Asia-targeted NPM binary mirror slide ([#563](https://github.com/tkoyama010/pyvista-wasm/issues/563)) ([133a8f9](https://github.com/tkoyama010/pyvista-wasm/commit/133a8f9b30e5759607e8eb32c0f03f1b27c344e2))
- support Google Colaboratory rendering via sandboxed iframe ([#571](https://github.com/tkoyama010/pyvista-wasm/issues/571)) ([aca085d](https://github.com/tkoyama010/pyvista-wasm/commit/aca085dd2cb750f07b8bcb43e69fcd4dfc9fa5b3))
- **terraform:** sync GitHub repo settings via Terraform per ADR-0009 ([#534](https://github.com/tkoyama010/pyvista-wasm/issues/534)) ([8be8cce](https://github.com/tkoyama010/pyvista-wasm/commit/8be8cce9ebf55bbf07d3395c6288112a42728677))

### Bug Fixes

- **ci:** authenticate git push with gh auth setup-git in terraform apply ([#543](https://github.com/tkoyama010/pyvista-wasm/issues/543)) ([affea12](https://github.com/tkoyama010/pyvista-wasm/commit/affea126983ebca19eeae923b4e2e858b38323a5))
- **ci:** enforce .pot/.po catalog parity in Docs Gettext Check ([#525](https://github.com/tkoyama010/pyvista-wasm/issues/525)) ([a18f1ed](https://github.com/tkoyama010/pyvista-wasm/commit/a18f1ed29d74e18d130c00bbbbe04d843a4c8e4f))
- **ci:** fetch ruleset detail to detect default-branch conditions ([#547](https://github.com/tkoyama010/pyvista-wasm/issues/547)) ([1d34171](https://github.com/tkoyama010/pyvista-wasm/commit/1d34171f0424ecbfe9eb94c6273e4bb85111cbdf))
- **ci:** grant terraform-apply App bypass on main ruleset to commit state ([#546](https://github.com/tkoyama010/pyvista-wasm/issues/546)) ([b7951f4](https://github.com/tkoyama010/pyvista-wasm/commit/b7951f4bce88295c9d3f948344169083fde07b90))
- **ci:** migrate create-github-app-token to client-id input ([#542](https://github.com/tkoyama010/pyvista-wasm/issues/542)) ([f197e4a](https://github.com/tkoyama010/pyvista-wasm/commit/f197e4ad04c75e8171ded3fe6c8bccf5d1a7f580))
- **ci:** normalize null integration_id in both ruleset verify snapshots ([#549](https://github.com/tkoyama010/pyvista-wasm/issues/549)) ([e862dcf](https://github.com/tkoyama010/pyvista-wasm/commit/e862dcf0aaa9d90fc0e5c382fdf894098da32657))
- **ci:** strip null integration_id from ruleset PUT payload ([#548](https://github.com/tkoyama010/pyvista-wasm/issues/548)) ([69c90e7](https://github.com/tkoyama010/pyvista-wasm/commit/69c90e7e38af27be120e596ef76edd4b6df305de))
- **deps:** bump nanoid from 3.3.17 to 3.3.18 in slides ([#529](https://github.com/tkoyama010/pyvista-wasm/issues/529)) ([6d22cea](https://github.com/tkoyama010/pyvista-wasm/commit/6d22ceaf037f2f900c75fa0d75b4d60a7609e898))
- **slides:** emphasize automatic fallback on WebGL/WebGPU switching slide ([#566](https://github.com/tkoyama010/pyvista-wasm/issues/566)) ([d2c1e8b](https://github.com/tkoyama010/pyvista-wasm/commit/d2c1e8b23485ff93ec7ffc60ff87e5a9b6cd2959))
- **terraform:** stop managing terraform-apply deployment branch policy ([#545](https://github.com/tkoyama010/pyvista-wasm/issues/545)) ([efad471](https://github.com/tkoyama010/pyvista-wasm/commit/efad471967345ed3489c1899a5855ff895127bd9))

### Documentation

- add ADR-0009 for syncing GitHub repo settings with Terraform ([#523](https://github.com/tkoyama010/pyvista-wasm/issues/523)) ([c008df8](https://github.com/tkoyama010/pyvista-wasm/commit/c008df8f114ea0e7f89caa907222087e50d57d66))
- add anticipated Q&A points to talk script ([#565](https://github.com/tkoyama010/pyvista-wasm/issues/565)) ([0005e6c](https://github.com/tkoyama010/pyvista-wasm/commit/0005e6c77215ec7e43c0dafcc8f8a3337aee2264))
- add tkoyama010 as a contributor for doc ([#503](https://github.com/tkoyama010/pyvista-wasm/issues/503)) ([3acd55b](https://github.com/tkoyama010/pyvista-wasm/commit/3acd55bd919dff41ae8b1fe0fdee05a3db34b0bc))
- add tkoyama010 as a contributor for infra ([#522](https://github.com/tkoyama010/pyvista-wasm/issues/522)) ([ea483a4](https://github.com/tkoyama010/pyvista-wasm/commit/ea483a44f236f44f93e18be9ac338c9d557de3af))
- add tkoyama010 as a contributor for security ([#512](https://github.com/tkoyama010/pyvista-wasm/issues/512)) ([a52230b](https://github.com/tkoyama010/pyvista-wasm/commit/a52230b689a2565076242779e6205fd8d346dfc1))
- add tkoyama010 as a contributor for test ([#517](https://github.com/tkoyama010/pyvista-wasm/issues/517)) ([8ddc402](https://github.com/tkoyama010/pyvista-wasm/commit/8ddc4027fbba1318958c64555ea42d717cc4f840))
- add tkoyama010 as a contributor for tool ([#520](https://github.com/tkoyama010/pyvista-wasm/issues/520)) ([ce71bb3](https://github.com/tkoyama010/pyvista-wasm/commit/ce71bb31cd02c9c55a0bcb622f9399d3da2199ac))
- add yamllint and yamlfmt badges to Code Quality Standards ([#511](https://github.com/tkoyama010/pyvista-wasm/issues/511)) ([64ca301](https://github.com/tkoyama010/pyvista-wasm/commit/64ca301cb73109f701a66a80e2409ca8407643df))
- move pyvista-wasm CLI slide to appendix ([#564](https://github.com/tkoyama010/pyvista-wasm/issues/564)) ([a9111da](https://github.com/tkoyama010/pyvista-wasm/commit/a9111dad0deb2211140c4370f587f2b85192552e))
- **slides:** move VTK usage examples slide to after PyVista intro ([#552](https://github.com/tkoyama010/pyvista-wasm/issues/552)) ([607f5e6](https://github.com/tkoyama010/pyvista-wasm/commit/607f5e62ddaf13a1e456458db88cddfe566bfef9))
- **slides:** swap SSR-vs-Wasm comparison before Wasm deep-dive ([#551](https://github.com/tkoyama010/pyvista-wasm/issues/551)) ([df4945a](https://github.com/tkoyama010/pyvista-wasm/commit/df4945a1fa2e84da8f7a9164d6ece01c7ffce2c4))

## [0.11.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.10.0...pyvista-wasm-v0.11.0) (2026-08-11)

### Features

- add API docs "Try it in JupyterLite!" slide to PyCon JP 2026 deck ([#493](https://github.com/tkoyama010/pyvista-wasm/issues/493)) ([78cb810](https://github.com/tkoyama010/pyvista-wasm/commit/78cb8109ef8e7959fb3411dfceb74090927ce5db))
- add localizable speaker notes to PyCon JP 2026 deck ([#496](https://github.com/tkoyama010/pyvista-wasm/issues/496)) ([80a8a71](https://github.com/tkoyama010/pyvista-wasm/commit/80a8a71b92e487b1b6f8479a24999e2d980089fe))
- add pyvista-wasm CLI slide to PyCon JP 2026 deck ([#488](https://github.com/tkoyama010/pyvista-wasm/issues/488)) ([fbd85b2](https://github.com/tkoyama010/pyvista-wasm/commit/fbd85b29128b2d2f7421facc91652edc755d1c3e))
- show skill icons on profile slide via skillicons.dev ([#495](https://github.com/tkoyama010/pyvista-wasm/issues/495)) ([761af04](https://github.com/tkoyama010/pyvista-wasm/commit/761af04245e61194b947662765b471da2d03d6d1))
- write English speaker script for all slides ([#501](https://github.com/tkoyama010/pyvista-wasm/issues/501)) ([5835c28](https://github.com/tkoyama010/pyvista-wasm/commit/5835c28451b986b73f80fe7576a109088a01b405))
- write Japanese speaker script for all slides ([#497](https://github.com/tkoyama010/pyvista-wasm/issues/497)) ([23d6ccf](https://github.com/tkoyama010/pyvista-wasm/commit/23d6ccf1c1f941ce5b787361c75ceb2c543f6097))

### Documentation

- add CLI reference documentation mirroring pyvista-js ([#489](https://github.com/tkoyama010/pyvista-wasm/issues/489)) ([bac6394](https://github.com/tkoyama010/pyvista-wasm/commit/bac63942527b34ce9e7119ba1ff4efda6e321f19))
- add tkoyama010 as a contributor for code ([#500](https://github.com/tkoyama010/pyvista-wasm/issues/500)) ([672fcef](https://github.com/tkoyama010/pyvista-wasm/commit/672fcef0d3f393b66e79a918f4bc79eb3f43b60e))
- add tkoyama010 as a contributor for translation ([#491](https://github.com/tkoyama010/pyvista-wasm/issues/491)) ([f555e93](https://github.com/tkoyama010/pyvista-wasm/commit/f555e935adbf0ccbdf628af2c4b4d354b60d66f5))

## [0.10.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.9.0...pyvista-wasm-v0.10.0) (2026-08-08)

### Features

- add pre-commit hook for JA/EN slide locale key-parity check ([#478](https://github.com/tkoyama010/pyvista-wasm/issues/478)) ([03cc7c8](https://github.com/tkoyama010/pyvista-wasm/commit/03cc7c8120b5694dc256909a4baf7d4052cd7f46))
- embed inline iframe previews on demo slides ([#419](https://github.com/tkoyama010/pyvista-wasm/issues/419)) ([8285b15](https://github.com/tkoyama010/pyvista-wasm/commit/8285b15f81812fe13bc44c357904540d8127db1a))
- implement README i18n drift-detection per ADR-0007 ([#457](https://github.com/tkoyama010/pyvista-wasm/issues/457)) ([b1cde31](https://github.com/tkoyama010/pyvista-wasm/commit/b1cde31ed41fc794741da6c6f33ff1263ee27d94))

### Bug Fixes

- **deps:** bump fast-uri from 3.1.4 to 3.1.5 in /slides ([#434](https://github.com/tkoyama010/pyvista-wasm/issues/434)) ([bc61543](https://github.com/tkoyama010/pyvista-wasm/commit/bc615438335a8f170e4207d72e1209758f0bd533))
- **deps:** bump GitPython to 3.1.58 ([#451](https://github.com/tkoyama010/pyvista-wasm/issues/451)) ([2f406ef](https://github.com/tkoyama010/pyvista-wasm/commit/2f406ef741e39501a84dada0e5966cd2a0b477b4))
- **deps:** bump hono in /slides to fix Dependabot alert [#86](https://github.com/tkoyama010/pyvista-wasm/issues/86) ([#438](https://github.com/tkoyama010/pyvista-wasm/issues/438)) ([cb31df7](https://github.com/tkoyama010/pyvista-wasm/commit/cb31df7c8d2ad903e7246307d06c5bcb57cda89f))
- **deps:** bump image-size, dompurify, js-yaml, mermaid in slides ([#453](https://github.com/tkoyama010/pyvista-wasm/issues/453)) ([1b84ccb](https://github.com/tkoyama010/pyvista-wasm/commit/1b84ccbffa0858f7f28ba0146c62e9de641bc411))
- **deps:** bump js-yaml to 4.3.1 in root ([#452](https://github.com/tkoyama010/pyvista-wasm/issues/452)) ([7439ba5](https://github.com/tkoyama010/pyvista-wasm/commit/7439ba55fcf2f9cd280d6fe8082c94d3dc16624a))
- **deps:** bump postcss in /slides to fix Dependabot alert [#90](https://github.com/tkoyama010/pyvista-wasm/issues/90) ([#436](https://github.com/tkoyama010/pyvista-wasm/issues/436)) ([0af5bea](https://github.com/tkoyama010/pyvista-wasm/commit/0af5bea17811ca16a0d2fdb46ec1c9a209e3b8dc))
- enable key-parity hook in pre-commit.ci ([#481](https://github.com/tkoyama010/pyvista-wasm/issues/481)) ([070d5c4](https://github.com/tkoyama010/pyvista-wasm/commit/070d5c42a8a1caae27703b273374d3f68d0be276))
- point JupyterLite links to pyvista-wasm readthedocs ([#454](https://github.com/tkoyama010/pyvista-wasm/issues/454)) ([0797636](https://github.com/tkoyama010/pyvista-wasm/commit/0797636c24c33179da6add00df411e32c22703e6))
- remove metavar from typer.Option for 0.27+ compat ([#485](https://github.com/tkoyama010/pyvista-wasm/issues/485)) ([923cce1](https://github.com/tkoyama010/pyvista-wasm/commit/923cce14a29160ae6fecc5fa938e3c154a0fac7d))

### Documentation

- add ADR-0008 deciding how to internationalize the ReadTheDocs documentation ([#440](https://github.com/tkoyama010/pyvista-wasm/issues/440)) ([758bdbb](https://github.com/tkoyama010/pyvista-wasm/commit/758bdbbd829bf65831afbdc3c93f606f23f5803f))
- add CITATION.cff and Citation section to README ([#433](https://github.com/tkoyama010/pyvista-wasm/issues/433)) ([fd868b9](https://github.com/tkoyama010/pyvista-wasm/commit/fd868b9eb4ffa46c95123dc7fe9b2c491354a4fd))
- add mermaid architecture and use case diagrams to the slide deck ([#421](https://github.com/tkoyama010/pyvista-wasm/issues/421)) ([e447acd](https://github.com/tkoyama010/pyvista-wasm/commit/e447acdb4b8eb06cfce25ff648c67256ad4c2a88))
- add PyCon JP 2026 pretalx talk page as reference ([#406](https://github.com/tkoyama010/pyvista-wasm/issues/406)) ([df4704e](https://github.com/tkoyama010/pyvista-wasm/commit/df4704eb873cf4ba3f5c004fb55dfe25b6dbec80))
- add translation contributor guide and configure RTD Japanese project ([#479](https://github.com/tkoyama010/pyvista-wasm/issues/479)) ([a3590f6](https://github.com/tkoyama010/pyvista-wasm/commit/a3590f648458538827791d1b877771a08fd3fc5b))
- apply 1-slide-1-message principle to slide deck ([#396](https://github.com/tkoyama010/pyvista-wasm/issues/396)) ([397643a](https://github.com/tkoyama010/pyvista-wasm/commit/397643ac8ea01f5944531c010bcc274905a0aed7))
- bootstrap Japanese translation catalogs with sphinx-intl ([#471](https://github.com/tkoyama010/pyvista-wasm/issues/471)) ([01a4496](https://github.com/tkoyama010/pyvista-wasm/commit/01a44963278e0a57f408ca61eb257e5cf9eb5e70))
- credit the vtk.wasm article the Slidev deck is inspired by ([#417](https://github.com/tkoyama010/pyvista-wasm/issues/417)) ([e0d9457](https://github.com/tkoyama010/pyvista-wasm/commit/e0d945795cd768f35bc1ee64d49a454dd80aac86))
- define title/subtitle guideline and align slide deck subtitles ([#402](https://github.com/tkoyama010/pyvista-wasm/issues/402)) ([6814d3d](https://github.com/tkoyama010/pyvista-wasm/commit/6814d3dc74e6d369010eca1832132ccb28ed550b))
- document ja.yml as authoritative locale for slide structure ([#482](https://github.com/tkoyama010/pyvista-wasm/issues/482)) ([e15f5e4](https://github.com/tkoyama010/pyvista-wasm/commit/e15f5e4cdbdaf7abe501222a43954867a8d4b6be))
- generate .pot templates from documentation source ([#470](https://github.com/tkoyama010/pyvista-wasm/issues/470)) ([45c3453](https://github.com/tkoyama010/pyvista-wasm/commit/45c34539b3452c306e45607e9e9510bd24d8c87d))
- translate Japanese .po files for ja locale ([#472](https://github.com/tkoyama010/pyvista-wasm/issues/472)) ([80954d8](https://github.com/tkoyama010/pyvista-wasm/commit/80954d8f51918fc26ae09c6b1cd19846e0a372d9))
- write ADR-0004 deciding to adopt the "1 slide, 1 message" principle for the slide deck ([#392](https://github.com/tkoyama010/pyvista-wasm/issues/392)) ([db87294](https://github.com/tkoyama010/pyvista-wasm/commit/db87294000f381019a625c388431168dc0b89b62))
- write ADR-0005 deciding how to verify AGENTS.md quality in CI ([#399](https://github.com/tkoyama010/pyvista-wasm/issues/399)) ([b33479f](https://github.com/tkoyama010/pyvista-wasm/commit/b33479f282b2edfec92d9270963aa258bf661674))
- write ADR-0006 deciding how to keep slide locale files in sync ([#447](https://github.com/tkoyama010/pyvista-wasm/issues/447)) ([d399b38](https://github.com/tkoyama010/pyvista-wasm/commit/d399b384963750a78d2bd687a69ed384e73e0992))
- write ADR-0007 for README i18n and sync strategy ([#446](https://github.com/tkoyama010/pyvista-wasm/issues/446)) ([c5cdcf1](https://github.com/tkoyama010/pyvista-wasm/commit/c5cdcf1f520cef5a9b16313d887bc501dbb31e2f))

## [0.9.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.8.0...pyvista-wasm-v0.9.0) (2026-07-31)

### Features

- add user-story-format issue template ([#272](https://github.com/tkoyama010/pyvista-wasm/issues/272)) ([8f7ec2d](https://github.com/tkoyama010/pyvista-wasm/commit/8f7ec2d3911aa642ade5785258a692cf990474ca))
- internationalize Slidev deck with slidev-addon-i18nb (JA/EN) ([#390](https://github.com/tkoyama010/pyvista-wasm/issues/390)) ([661c9bc](https://github.com/tkoyama010/pyvista-wasm/commit/661c9bce52578a178676e7133ba9fb64bc2235de))

### Bug Fixes

- bump GitPython to 3.1.55 in the lockfile ([#349](https://github.com/tkoyama010/pyvista-wasm/issues/349)) ([47ca090](https://github.com/tkoyama010/pyvista-wasm/commit/47ca09073d0f016a9132372369e99dcff9edd9ef))
- cap ruff below 0.16.0 in the tox lint env ([#346](https://github.com/tkoyama010/pyvista-wasm/issues/346)) ([72420f8](https://github.com/tkoyama010/pyvista-wasm/commit/72420f8463422df167d1266fc3b582211523ad9b))
- **deps:** override pymdown-extensions to >=11.0.0 to resolve GHSA-9xwg-3r6f-jcx2 ([#358](https://github.com/tkoyama010/pyvista-wasm/issues/358)) ([71b8262](https://github.com/tkoyama010/pyvista-wasm/commit/71b826276b4002a8f9d9cbafcbfce9ef416b1140))
- **deps:** pin fast-uri to 3.1.4 to resolve GHSA-v2hh-gcrm-f6hx ([#344](https://github.com/tkoyama010/pyvista-wasm/issues/344)) ([105a841](https://github.com/tkoyama010/pyvista-wasm/commit/105a841ba71e6509976815c8f81da552762a63a1))
- force dompurify to a patched version in slides deck ([#325](https://github.com/tkoyama010/pyvista-wasm/issues/325)) ([73c4b96](https://github.com/tkoyama010/pyvista-wasm/commit/73c4b961357470bca035b774bb4801b15af870bd))
- resolve remaining Dependabot security alerts ([#328](https://github.com/tkoyama010/pyvista-wasm/issues/328)) ([1e33c11](https://github.com/tkoyama010/pyvista-wasm/commit/1e33c115d4c2a70153449fc752e1edb2e7d775e7))
- show landing page at GitHub Pages root instead of redirecting to ReadTheDocs ([#375](https://github.com/tkoyama010/pyvista-wasm/issues/375)) ([155a51b](https://github.com/tkoyama010/pyvista-wasm/commit/155a51b403020eb6839d196c756670909129e847))

### Reverts

- "fix: show landing page at GitHub Pages root instead of redirecting to ReadTheDocs" ([#377](https://github.com/tkoyama010/pyvista-wasm/issues/377)) ([a1ecb7b](https://github.com/tkoyama010/pyvista-wasm/commit/a1ecb7b4d0ab2e6a3391228ca7f49b5f5bb24b16))

### Documentation

- add presentation link to README ([#376](https://github.com/tkoyama010/pyvista-wasm/issues/376)) ([c380c44](https://github.com/tkoyama010/pyvista-wasm/commit/c380c441a4e61f097d2865388fd6746f354967b7))
- add PyCon JP 2026 "Architecture: SSR vs Wasm" slide ([#299](https://github.com/tkoyama010/pyvista-wasm/issues/299)) ([#350](https://github.com/tkoyama010/pyvista-wasm/issues/350)) ([11f9fb8](https://github.com/tkoyama010/pyvista-wasm/commit/11f9fb8834bd91b563cce572b0888c13352210bd))
- add PyCon JP 2026 "Build & distribution mechanism" slide ([#355](https://github.com/tkoyama010/pyvista-wasm/issues/355)) ([731a8c9](https://github.com/tkoyama010/pyvista-wasm/commit/731a8c986f03f700312423880d75f7a3aae5153d))
- add PyCon JP 2026 "Capabilities & current limitations" slide ([#354](https://github.com/tkoyama010/pyvista-wasm/issues/354)) ([e67566e](https://github.com/tkoyama010/pyvista-wasm/commit/e67566eb63d27fb2f4f2bb5327714de904b62235))
- add PyCon JP 2026 "Demo: JupyterLite" slide ([#364](https://github.com/tkoyama010/pyvista-wasm/issues/364)) ([618eaa4](https://github.com/tkoyama010/pyvista-wasm/commit/618eaa401d93d29ba795080e3d37771bd17071df))
- add PyCon JP 2026 "Demo: marimo" slide ([#365](https://github.com/tkoyama010/pyvista-wasm/issues/365)) ([a4d00e2](https://github.com/tkoyama010/pyvista-wasm/commit/a4d00e22aee5203d932af9d95a92d74e059cefbe))
- add PyCon JP 2026 "Demo: stlite" slide ([#366](https://github.com/tkoyama010/pyvista-wasm/issues/366)) ([c2259e5](https://github.com/tkoyama010/pyvista-wasm/commit/c2259e5a319417e1e2d6bfaf4e8ad7bb32dd0667))
- add PyCon JP 2026 "Development & CI challenges" slide ([#362](https://github.com/tkoyama010/pyvista-wasm/issues/362)) ([6f442f8](https://github.com/tkoyama010/pyvista-wasm/commit/6f442f85a59105d94ebeaf226e9da6784a144cb3))
- add PyCon JP 2026 "Minimal sample: sphere rendering" slide ([#363](https://github.com/tkoyama010/pyvista-wasm/issues/363)) ([1ef43f2](https://github.com/tkoyama010/pyvista-wasm/commit/1ef43f27656bd98ff6490d22ec232ad7016e904c))
- add PyCon JP 2026 "Performance: Native vs Wasm" slide ([#367](https://github.com/tkoyama010/pyvista-wasm/issues/367)) ([781183d](https://github.com/tkoyama010/pyvista-wasm/commit/781183dab6e5eb9ae1d54d7d60b034ecc6ec3381))
- add PyCon JP 2026 "Pyodide + PyVista integration" slide ([#357](https://github.com/tkoyama010/pyvista-wasm/issues/357)) ([6a66020](https://github.com/tkoyama010/pyvista-wasm/commit/6a660208ccf052242a33809756f43aea6a3ffbeb))
- add PyCon JP 2026 "The problem" slide ([#297](https://github.com/tkoyama010/pyvista-wasm/issues/297)) ([#341](https://github.com/tkoyama010/pyvista-wasm/issues/341)) ([7010d64](https://github.com/tkoyama010/pyvista-wasm/commit/7010d647b60f5b31dee57191be7e165091bbcc6b))
- add PyCon JP 2026 "VTK Emscripten build pipeline" slide ([#356](https://github.com/tkoyama010/pyvista-wasm/issues/356)) ([43e9d79](https://github.com/tkoyama010/pyvista-wasm/commit/43e9d795cd104f570c78b6dd5feb17472b1d33f3))
- add PyCon JP 2026 "Wasm build history & current status" slide ([#353](https://github.com/tkoyama010/pyvista-wasm/issues/353)) ([c9650d7](https://github.com/tkoyama010/pyvista-wasm/commit/c9650d760c2116d112765be884365b5bdfdbb06d))
- add PyCon JP 2026 "WASM constraints & workarounds" slide ([#368](https://github.com/tkoyama010/pyvista-wasm/issues/368)) ([f089522](https://github.com/tkoyama010/pyvista-wasm/commit/f089522f5ea429f342fe904a5aa13aafcb84b158))
- add PyCon JP 2026 "WebGL/WebGPU rendering integration" slide ([#359](https://github.com/tkoyama010/pyvista-wasm/issues/359)) ([72de4e5](https://github.com/tkoyama010/pyvista-wasm/commit/72de4e5ace6f5272ea3d960fab48af2f5729b7fd))
- add PyCon JP 2026 "What is PyVista?" slide ([#330](https://github.com/tkoyama010/pyvista-wasm/issues/330)) ([0343d81](https://github.com/tkoyama010/pyvista-wasm/commit/0343d81fa3b576a38e23e72e2692d4f210f7b271))
- add PyCon JP 2026 "What is vtk.wasm?" slide ([#300](https://github.com/tkoyama010/pyvista-wasm/issues/300)) ([#351](https://github.com/tkoyama010/pyvista-wasm/issues/351)) ([854b542](https://github.com/tkoyama010/pyvista-wasm/commit/854b542f4c6cc3c0ae757a2a43e693151e6a09e0))
- add PyCon JP 2026 "Why WASM?" slide ([#298](https://github.com/tkoyama010/pyvista-wasm/issues/298)) ([#348](https://github.com/tkoyama010/pyvista-wasm/issues/348)) ([9870cc7](https://github.com/tkoyama010/pyvista-wasm/commit/9870cc7009a00d56d4bdd3623bc95d0289be1ddc))
- add PyCon JP 2026 agenda and speaker slide ([#322](https://github.com/tkoyama010/pyvista-wasm/issues/322)) ([f785a47](https://github.com/tkoyama010/pyvista-wasm/commit/f785a4760509b4873a362aff5c134a41a44380a7))
- add PyCon JP 2026 title slide ([#317](https://github.com/tkoyama010/pyvista-wasm/issues/317)) ([ff3a056](https://github.com/tkoyama010/pyvista-wasm/commit/ff3a056ddb8a69e59088f374d744319b4a1cdeb6))
- add slide 21 — Suitable & unsuitable use cases ([#371](https://github.com/tkoyama010/pyvista-wasm/issues/371)) ([61049f4](https://github.com/tkoyama010/pyvista-wasm/commit/61049f40b97cb6a477dec43ec0dce1ef1bedcfc1))
- add slide 22 — Future roadmap ([#372](https://github.com/tkoyama010/pyvista-wasm/issues/372)) ([0cc1cbe](https://github.com/tkoyama010/pyvista-wasm/commit/0cc1cbe216d31817b6f4eef4a67897e5c21dca21))
- add slide 23 — Call to action & Q&A ([#373](https://github.com/tkoyama010/pyvista-wasm/issues/373)) ([3e764c7](https://github.com/tkoyama010/pyvista-wasm/commit/3e764c7f68c060502059ec8399985850d60e3f6f))
- adopt MADR 4.0.0 for architectural decision records ([#289](https://github.com/tkoyama010/pyvista-wasm/issues/289)) ([43619c8](https://github.com/tkoyama010/pyvista-wasm/commit/43619c8f6c2ab39f56aaa963c6fcfcbf6eec69cd))
- decide slide preview and deployment strategy for GitHub Pages ([#319](https://github.com/tkoyama010/pyvista-wasm/issues/319)) ([2278d1d](https://github.com/tkoyama010/pyvista-wasm/commit/2278d1d68766dd178dcc26536dd678fdd759f83a))
- select Slidev for PyCon JP 2026 talk slides ([#291](https://github.com/tkoyama010/pyvista-wasm/issues/291)) ([40d19d7](https://github.com/tkoyama010/pyvista-wasm/commit/40d19d759037d28f92c71b35238d1ef59dee8eea))
- write ADR-0003 deciding how to internationalize the Slidev deck (JA/EN) ([#387](https://github.com/tkoyama010/pyvista-wasm/issues/387)) ([e0ff150](https://github.com/tkoyama010/pyvista-wasm/commit/e0ff150bbb940176f90b9e6fd44bab126d407499))

### Continuous Integration

- implement slide preview and deployment strategy for GitHub Pages ([#321](https://github.com/tkoyama010/pyvista-wasm/issues/321)) ([969ae36](https://github.com/tkoyama010/pyvista-wasm/commit/969ae36d1ae56535983b5b3270a63688c970d83e))

## [0.8.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.7.0...pyvista-wasm-v0.8.0) (2026-06-27)

### Features

- add shfmt to pre-commit for shell script formatting ([#175](https://github.com/tkoyama010/pyvista-wasm/issues/175)) ([0e29708](https://github.com/tkoyama010/pyvista-wasm/commit/0e297087c1947b826aab57181cf5ce4333f1fe15))
- replace generate_standalone_html() iframe with plotter.show() in marimo demo ([#171](https://github.com/tkoyama010/pyvista-wasm/issues/171)) ([399642f](https://github.com/tkoyama010/pyvista-wasm/commit/399642fc012b720179ae14b166aed20346755e3c))

### Bug Fixes

- **deps:** upgrade vulnerable dependencies for Dependabot alerts ([#245](https://github.com/tkoyama010/pyvista-wasm/issues/245)) ([b08a9df](https://github.com/tkoyama010/pyvista-wasm/commit/b08a9df80e2756dcad23c7cc431f627e255073e5))

## [0.7.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.6.0...pyvista-wasm-v0.7.0) (2026-05-02)

### Features

- add marimo preview GIF capture workflow and CLI command ([#144](https://github.com/tkoyama010/pyvista-wasm/issues/144)) ([8eeb2d4](https://github.com/tkoyama010/pyvista-wasm/commit/8eeb2d4c44833fd88e63beb247184c4f1e6f4201))
- support plotter.show() for automatic rendering in marimo ([#169](https://github.com/tkoyama010/pyvista-wasm/issues/169)) ([30d5a22](https://github.com/tkoyama010/pyvista-wasm/commit/30d5a2212cc0d6de6be17e2e89109d8dfe1594e5))

### Bug Fixes

- always normalize screenshot channels when creating GIF ([#148](https://github.com/tkoyama010/pyvista-wasm/issues/148)) ([1d6e8d8](https://github.com/tkoyama010/pyvista-wasm/commit/1d6e8d838bae3bc0be7ca0e94be2bf90ef8a8288))
- bump gitpython to 3.1.49 to resolve security vulnerability GHSA-rpm5-65cw-6hj4 ([#166](https://github.com/tkoyama010/pyvista-wasm/issues/166)) ([7a7d94b](https://github.com/tkoyama010/pyvista-wasm/commit/7a7d94b5351ffd6c7d02c3abee81afaa27b4ef61))
- **deps:** upgrade pygments to v2.20.0 to fix CVE-2026-4539 ([#167](https://github.com/tkoyama010/pyvista-wasm/issues/167)) ([2c4a2ea](https://github.com/tkoyama010/pyvista-wasm/commit/2c4a2eaf4ff153be5805ecfb0e1e5cbc242e4e8c))
- normalize screenshot sizes before creating GIF ([#146](https://github.com/tkoyama010/pyvista-wasm/issues/146)) ([c64db0a](https://github.com/tkoyama010/pyvista-wasm/commit/c64db0a8652a717a0903e03905d556aef77d36f1))
- resolve npm audit vulnerabilities ([#165](https://github.com/tkoyama010/pyvista-wasm/issues/165)) ([0f8f8fb](https://github.com/tkoyama010/pyvista-wasm/commit/0f8f8fb35588434c59aef45f4ab93ce13fde86b5))

### Documentation

- add AGENTS.md and CLAUDE.md for AI coding agents ([#142](https://github.com/tkoyama010/pyvista-wasm/issues/142)) ([46e1645](https://github.com/tkoyama010/pyvista-wasm/commit/46e164574c9f07efe497bf8df639e5c2d210bcea))
- add issue template instructions to AGENTS.md ([#153](https://github.com/tkoyama010/pyvista-wasm/issues/153)) ([f061ab5](https://github.com/tkoyama010/pyvista-wasm/commit/f061ab5e1d5f26fa26b10d98af692fbf017fdff4))
- add project goal to AGENTS.md ([#150](https://github.com/tkoyama010/pyvista-wasm/issues/150)) ([0d78779](https://github.com/tkoyama010/pyvista-wasm/commit/0d7877966928ad5a95c4713b3e29db9b6cdcc708))
- add test conventions to AGENTS.md ([#149](https://github.com/tkoyama010/pyvista-wasm/issues/149)) ([feb0e1e](https://github.com/tkoyama010/pyvista-wasm/commit/feb0e1eb0c7213d0ff04c712ea9d6a313a9d34d8))
- align PR template with why-focused writing guidelines ([#152](https://github.com/tkoyama010/pyvista-wasm/issues/152)) ([f9cb7c6](https://github.com/tkoyama010/pyvista-wasm/commit/f9cb7c68bd19bd53b71c62f48de34f879d6caa8b))
- clarify PR instructions for commit message content ([#145](https://github.com/tkoyama010/pyvista-wasm/issues/145)) ([6dac1dd](https://github.com/tkoyama010/pyvista-wasm/commit/6dac1dd9f9c4eda3e05c0c52d007098535bb4f3e))
- instruct agents to monitor CI after creating a PR ([#147](https://github.com/tkoyama010/pyvista-wasm/issues/147)) ([6fad018](https://github.com/tkoyama010/pyvista-wasm/commit/6fad018e357ed35e4c799c7edab70179f4d4d6ac))

## [0.6.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.5.1...pyvista-wasm-v0.6.0) (2026-04-16)

### Features

- add marimo badge and notebook for browser-based demo ([#115](https://github.com/tkoyama010/pyvista-wasm/issues/115)) ([d215fe2](https://github.com/tkoyama010/pyvista-wasm/commit/d215fe2730b38bf4cc804904b83d4f418a8d65a7))
- add marimo support like jupyterlite ([#120](https://github.com/tkoyama010/pyvista-wasm/issues/120)) ([93a12e9](https://github.com/tkoyama010/pyvista-wasm/commit/93a12e908f62faee4d6ea0ddd27e39ce881deab5))

### Bug Fixes

- add pytest-cov to dev and test dependencies ([#121](https://github.com/tkoyama010/pyvista-wasm/issues/121)) ([e89ffd1](https://github.com/tkoyama010/pyvista-wasm/commit/e89ffd1b9eb4c2b318a5b097e8ba0ccca79f0479))

## [0.5.1](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.5.0...pyvista-wasm-v0.5.1) (2026-04-13)

### Bug Fixes

- escape WASM_CONFIG JSON in standalone.html data-config attribute ([#113](https://github.com/tkoyama010/pyvista-wasm/issues/113)) ([1a3e5b4](https://github.com/tkoyama010/pyvista-wasm/commit/1a3e5b4a612bfce45963073fa326be0819c31bea))

## [0.5.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.4.0...pyvista-wasm-v0.5.0) (2026-04-12)

### Features

- add VTK.wasm configuration options (rendering backend and execution mode) ([#108](https://github.com/tkoyama010/pyvista-wasm/issues/108)) ([d5a3347](https://github.com/tkoyama010/pyvista-wasm/commit/d5a334773c462e95b3aaf3eaecd06087f090f2a8))
- mirror VTK.wasm binary to npm and serve via jsDelivr CDN ([#110](https://github.com/tkoyama010/pyvista-wasm/issues/110)) ([2c85e37](https://github.com/tkoyama010/pyvista-wasm/commit/2c85e379095f4017bb8333712fa49d7c2f6a74b4))

## [0.4.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.3.0...pyvista-wasm-v0.4.0) (2026-04-12)

### Features

- add loading overlay components for 3D rendering UX ([#107](https://github.com/tkoyama010/pyvista-wasm/issues/107)) ([a312ffd](https://github.com/tkoyama010/pyvista-wasm/commit/a312ffd40828ebba1af6163effdbbfe817d4cae8))

### Bug Fixes

- update preview workflow to use ReadTheDocs JupyterLite URL ([#90](https://github.com/tkoyama010/pyvista-wasm/issues/90)) ([fc695bb](https://github.com/tkoyama010/pyvista-wasm/commit/fc695bb823fa9fdc0c5a489c46c7d1f419a96d4b))
- **workflow:** remove --system flag from uv run to fix nightly tests ([#88](https://github.com/tkoyama010/pyvista-wasm/issues/88)) ([42526e5](https://github.com/tkoyama010/pyvista-wasm/commit/42526e5da211afa68fc497935a0ef090fe717fb2))

## [0.3.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.2.0...pyvista-wasm-v0.3.0) (2026-04-05)

### Features

- add __main__.py to enable python -m pyvista_wasm ([#80](https://github.com/tkoyama010/pyvista-wasm/issues/80)) ([d3f4346](https://github.com/tkoyama010/pyvista-wasm/commit/d3f4346cba0cdc32f20ec70fc255d5e09552ae82))
- add intro.ipynb notebook and update ReadTheDocs config for JupyterLite ([#83](https://github.com/tkoyama010/pyvista-wasm/issues/83)) ([291f90e](https://github.com/tkoyama010/pyvista-wasm/commit/291f90eba1dc81560615f12735d6d26b779168dd))
- Update Try Lite Now link to ReadTheDocs and remove JupyterLite deploy action ([#82](https://github.com/tkoyama010/pyvista-wasm/issues/82)) ([0baad4c](https://github.com/tkoyama010/pyvista-wasm/commit/0baad4cb91b420141149b1be159edab677903bf1))

### Bug Fixes

- **workflow:** add site verification step and increase timeout for preview capture ([#81](https://github.com/tkoyama010/pyvista-wasm/issues/81)) ([3d56501](https://github.com/tkoyama010/pyvista-wasm/commit/3d5650186de66ebc63d47529e5919d35895aa93d))

### Documentation

- add SECURITY.md ([#73](https://github.com/tkoyama010/pyvista-wasm/issues/73)) ([cce04b1](https://github.com/tkoyama010/pyvista-wasm/commit/cce04b18ccdc5677a932d3df5e7ea8f4abef4720))
- update stlite badge URL to new share.stlite.net domain ([#55](https://github.com/tkoyama010/pyvista-wasm/issues/55)) ([d55d33d](https://github.com/tkoyama010/pyvista-wasm/commit/d55d33d89f41fe69c8676682babb17136176c07a))

## [0.2.0](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.1.1...pyvista-wasm-v0.2.0) (2026-03-31)

### Features

- add "Try it with JupyterLite!" button to Sphinx docs ([#40](https://github.com/tkoyama010/pyvista-wasm/issues/40)) ([39de62b](https://github.com/tkoyama010/pyvista-wasm/commit/39de62ba611133660f5c78fd3430deb63f30fef9))
- add preview table and JupyterLite deployment ([#41](https://github.com/tkoyama010/pyvista-wasm/issues/41)) ([ed5d76c](https://github.com/tkoyama010/pyvista-wasm/commit/ed5d76c206ee5283db54c76a1e289297a2b91877))

### Bug Fixes

- resolve mypy type errors in mesh.py ([#48](https://github.com/tkoyama010/pyvista-wasm/issues/48)) ([f01c4a8](https://github.com/tkoyama010/pyvista-wasm/commit/f01c4a84dca1ef1c935aa545b3f8b2370514fc4f))

### Documentation

- add stlite badge to README ([#34](https://github.com/tkoyama010/pyvista-wasm/issues/34)) ([f68169a](https://github.com/tkoyama010/pyvista-wasm/commit/f68169a3ceda6cebb00dfedab2bfeb6306acd90d))

## [0.1.1](https://github.com/tkoyama010/pyvista-wasm/compare/pyvista-wasm-v0.1.0...pyvista-wasm-v0.1.1) (2026-03-25)

### Bug Fixes

- render mesh PolyData correctly in VTK.wasm ([#25](https://github.com/tkoyama010/pyvista-wasm/issues/25)) ([14a0ca3](https://github.com/tkoyama010/pyvista-wasm/commit/14a0ca391001a7c34d4a8a8c61165e7319da1c5a))

### Documentation

- add docs folder to satisfy PY004 requirement ([#27](https://github.com/tkoyama010/pyvista-wasm/issues/27)) ([9906767](https://github.com/tkoyama010/pyvista-wasm/commit/99067674fb17fb60b812fb8607ef1bfad26050ef))
- add PyPI badge to Install section ([#24](https://github.com/tkoyama010/pyvista-wasm/issues/24)) ([8e28c82](https://github.com/tkoyama010/pyvista-wasm/commit/8e28c82226ac902a26782744d7b52d8519792fd6))

### Continuous Integration

- add concurrency group to auto-cancel redundant runs (GH102) ([#28](https://github.com/tkoyama010/pyvista-wasm/issues/28)) ([3e82392](https://github.com/tkoyama010/pyvista-wasm/commit/3e82392622e19eca6075a9f515258f1f8000bb59))
- add Renovate for automated VTK.wasm CDN version updates ([#21](https://github.com/tkoyama010/pyvista-wasm/issues/21)) ([a0cec82](https://github.com/tkoyama010/pyvista-wasm/commit/a0cec8244ad6d62cb48db760fd031d920b44f75f))
- add workflow to update uv.lock on release-please PRs ([#30](https://github.com/tkoyama010/pyvista-wasm/issues/30)) ([39af99b](https://github.com/tkoyama010/pyvista-wasm/commit/39af99bcf4fefd8f0b5ba76db303b2604f4da61f))

## 0.1.0 (2026-03-25)

### Documentation

- add contributing guide ([#14](https://github.com/tkoyama010/pyvista-wasm/issues/14)) ([37737f7](https://github.com/tkoyama010/pyvista-wasm/commit/37737f7764eb7e920d201db45b138ba358404dce)), closes [#8](https://github.com/tkoyama010/pyvista-wasm/issues/8)
- add GitHub Sponsors funding configuration ([#22](https://github.com/tkoyama010/pyvista-wasm/issues/22)) ([a4f2fbb](https://github.com/tkoyama010/pyvista-wasm/commit/a4f2fbbb5aaae7c29cc75f62e84508879de8136c))
- add issue templates for bug reports, features, and documentation ([#12](https://github.com/tkoyama010/pyvista-wasm/issues/12)) ([1eab65d](https://github.com/tkoyama010/pyvista-wasm/commit/1eab65d2c07babbf7de3e41bec42efce4a8a43cc)), closes [#6](https://github.com/tkoyama010/pyvista-wasm/issues/6)
- add pull request template and code of conduct ([#13](https://github.com/tkoyama010/pyvista-wasm/issues/13)) ([853757b](https://github.com/tkoyama010/pyvista-wasm/commit/853757b97f94caaefeb4731a1560c46152253ad4)), closes [#7](https://github.com/tkoyama010/pyvista-wasm/issues/7)

### Continuous Integration

- add Dependabot for GitHub Actions and npm dependency updates ([#20](https://github.com/tkoyama010/pyvista-wasm/issues/20)) ([63d43ea](https://github.com/tkoyama010/pyvista-wasm/commit/63d43ea6970290f427435fa9429db69186cdddba))
- add nightly tests workflow (SPEC-0004) ([#11](https://github.com/tkoyama010/pyvista-wasm/issues/11)) ([186ab1e](https://github.com/tkoyama010/pyvista-wasm/commit/186ab1e163e11eabdb3190996b7dccbf2479fe29)), closes [#5](https://github.com/tkoyama010/pyvista-wasm/issues/5)
- add release-please workflow for automated releases ([#10](https://github.com/tkoyama010/pyvista-wasm/issues/10)) ([9fb1600](https://github.com/tkoyama010/pyvista-wasm/commit/9fb160083b0ac21f2d4e53c08fcb25bda30b8718))
