## New Mini App Submission

<!-- Example contribution: [#1](https://github.com/nimiq/awesome/pull/1) -->

### App Details

- **Name**: 
- **URL**: 
- **Type**: <!-- nimiq or evm -->
- **Category**: <!-- Games, Social, Earning, Marketplaces, Productivity, Creator tools, Education, Health & fitness, Food & dining, Shopping & deals, Lifestyle, or On-chain services -->
- **Description**: <!-- One-line description (under 200 chars) -->
- **Logo**: <!-- SVG file in src/data/assets/mini-apps/ named {developer}-{appName}.svg (e.g. albermote-nimiq-wallet.svg). Must be a simple icon that works at small sizes. Leave empty if not provided. -->
- **Source Code**: <!-- GitHub/GitLab repo URL, or N/A -->
- **Developer**: <!-- GitHub handle with @ prefix (e.g. @user), or N/A -->

### Optional App Page Media

Use the [Nimiq Pay submission form](https://nimpay.app/miniapps/submit) to upload files, or include them in this PR. Add the chosen fields to the entry's `media` object in `src/data/nimiq-mini-apps.json`.

- `description` holds the full description, up to 2,000 characters.
- `cover` points to a 1200 × 1800 portrait cover.
- `wide` points to a 1920 × 1080 wide cover.
- `screenshots` lists up to five 1080 × 2340 screenshots in display order.

Save PNG, JPEG, or WebP files up to 1 MB each in `src/data/assets/mini-apps/{type}-{appName}/`. Use `cover`, `wide`, and `screenshot-1` through `screenshot-5` as filenames, plus the image extension. Paths in `media` are relative to `src/data`, such as `./assets/mini-apps/nimiq-example/cover.webp`.

### Checklist

- [ ] App is accessible and functional at the provided URL
- [ ] Description is concise (under 200 characters)
- [ ] Type is either `nimiq` or `evm`
- [ ] Category is exactly one of `Games`, `Social`, `Earning`, `Marketplaces`, `Productivity`, `Creator tools`, `Education`, `Health & fitness`, `Food & dining`, `Shopping & deals`, `Lifestyle`, or `On-chain services`
- [ ] Entry added to `src/data/nimiq-mini-apps.json` **in alphabetical order** (by name, case-insensitive)
- [ ] Any logo is an SVG named `{developer}-{appName}.svg` in `src/data/assets/mini-apps/`
- [ ] Any app page media follows the dimensions, size limits, and paths above
- [ ] `featured` flag is set to `false` (only maintainers can feature apps)
- [ ] Build passes locally (`cd src && pnpm run build`)
