# About

Repository of [cafournier.com](https://cafournier.com)

## Develop locally

Use Ruby 4.0, matching GitHub Actions, and Bundler 4.0.20. The Gemfile requires Ruby 3.3 or newer. On Apple Silicon Macs with Homebrew Ruby, select it before running Bundler:

```sh
export PATH="/opt/homebrew/opt/ruby/bin:$PATH"
ruby --version
gem install bundler --version 4.0.20
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve --host 127.0.0.1 --port 4000
```

Open [localhost:4000](http://127.0.0.1:4000). Local bundle configuration and installed gems are ignored by Git.

Build and check the production output before publishing:

```sh
JEKYLL_ENV=production bundle exec jekyll build --strict_front_matter
python3 tests/site-output.test.py _site
git diff --check
```

The output is `_site/`. GitHub Actions deploys it to GitHub Pages on pushes to `master`. Do not edit generated files.

## Project structure

- `index.html` serves the apps-first homepage. `_layouts/default.html` and `assets/css/home.css` provide the shared personal-site header, footer, colors, and typography. Curate featured cards in `_data/home_apps.yml`; More to explore sorts by `updated_at` (newest App Store release first), with undated apps last; a row's optional `page` links to the app's page on this site instead of the App Store. Optimized artwork is stored in `assets/home/`.
- `blog.html` provides the full writing archive at `/blog/`. Existing post URLs and `/page:num/` archive pages are preserved; the homepage automatically shows only the newest post beneath the apps.
- `_posts/`, `_layouts/post.html`, and `assets/css/content.css` serve the articles with responsive reading layouts and syntax highlighting. The blog, tag archives, and rides use the same theme as the homepage; the former Horace layouts, sidebar, CSS, JavaScript, and icon font have been removed.
- `_includes/head-seo.html` uses Jekyll SEO Tag for ordinary pages and articles, and `_includes/archive-seo.html` supplies metadata for generated topic and paginated archives.
- `_apps-pages/` contains app landing pages, guides, and legal pages. `apps.md` redirects the legacy `/apps/` URL to `/#apps`; the homepage is the only app catalog to maintain.
- Every app page has the same head, `_includes/app-head.html`. What only FridgeBuddy or FitnessStats needs (fonts, styles, structured data) is in `_includes/<app>-head-extras.html`, and their names, icons and App Store ids in `_data/<app>.yml`.
- Every app page has the same footer, `_includes/app-footer.html`, with its styles in `assets/css/app-footer.css`. Links come from `footer_links` and `footer_support`: in `_data/<app>_i18n.yml`, or in the page's front matter on `_layouts/modern-app-*`.
- FridgeBuddy has dedicated layouts, SEO includes, and English/French/German content under `_apps-pages/fridgebuddy/`. Shared translations and comparison data live in `_data/`.
- FitnessStats has a landing page per language, `_apps-pages/fitnessstats/index.md`, `fr/index.md` and `de/index.md`, on `_layouts/fitnessstats-landing.html`, with its own dark styles in `assets/css/fitnessstats.css` (the look of the app's 3.0). App Store version and rating data live in `_data/fitnessstats.yml`. The dials draw `_data/fitnessstats_dial.yml`: fictional workouts from the app's screenshot data, never real ones. Captures and videos are in `assets/fitnessstats/<language>/`. `assets/js/fitnessstats-landing.js` ties the dial and the route in relief to the scroll: `position: sticky` keeps them in place, and only under `.fs-live` (motion allowed, window at least 520 px high); otherwise everything shows finished. The route is the hike of `workout-relief.webp`, drawn on its exact pixels: replace that capture with another workout and the route in the script has to change too.
- Every app page has the same header, `_includes/app-header.html`: icon, name, links, App Store URL and campaign token are its parameters. Its styles are in `assets/css/app-header.css` and its scroll state in `assets/js/app-header.js`, for all apps at once; an app only brings its colours, by the `--modern-*` variables.
- FitnessStats guides, its privacy policy and its terms use `_layouts/fitnessstats-page.html` and the same stylesheet. `hero_shot` is the phone beside the title, `ct` the App Store campaign of the page, and `fitnessstats-shots.html` lays out captures in the text. Their captures come from `assets/fitnessstats/<language>/` too, all from the app's 3.0. The header's pages (`nav`) and the footer's guides (`guides`) are in `_data/fitnessstats_i18n.yml`.
- The wide FitnessStats card on the homepage is `spotlight` in `_data/home_apps.yml`.
- What to write next for FitnessStats, and why: `fitnessstats-seo-plan.md` (not published).
- `_data/rides.yml` and `assets/rides/` supply the Leaflet bike-rides map.
- `teletravail/` is the standalone telework planner. Run `node tests/teletravail-core.test.js` when changing its logic.

Deployment builds refresh the app release dates from Apple's public US lookup API using `bundle exec ruby scripts/update-app-dates.rb`. Run that command before a local build to refresh the saved dates too. The script preserves authored names, descriptions, icons, and featured order, and keeps the saved dates if the API is unavailable. Updates appear on the next site deployment; there is no scheduled refresh or visitor-side lookup.

FridgeBuddy download links use the App Store Connect campaign `cafournier` (`pt=2162580`, `ct=cafournier`, `mt=8`). Keep the three landing-page `app_store_url` fields, `_data/fridgebuddy_i18n.yml`, and the original FridgeBuddy blog post aligned when changing campaigns. The Safari Smart App Banner derives its `affiliate-data` from the localized App Store URL. Results are available in FridgeBuddy's App Store Connect Analytics under Acquisition → Campaigns. A FridgeBuddy page with a `ct` in its front matter adds the placement to it (`page-compare-header`, `page-shared-bottom`), as the storage guides do with `guide`. FitnessStats blog posts use the same campaign; its landing page has one `ct` per placement (`landing-banner`, `landing-header`, `landing-hero`, `landing-bottom`), and each guide adds the placement to its own `ct` (`guide-strava-header`).

## Dependency maintenance

Ruby dependencies are locked in `Gemfile.lock`; update them with `bundle update --all` and rerun the production checks. Keep macOS and Linux platforms in the lockfile for local development and GitHub Actions.

The browser dependencies are pinned separately: jQuery 4.0.0 is vendored under `assets/js/` and loaded once through `_includes/jquery.html`; Font Awesome 7.3.1 and Inter are shared through `_includes/app-fonts.html`; Leaflet remains on its current stable release, 1.9.4, in `rides.md`. When changing Font Awesome, update the integrity hash and check existing icon aliases. App Store lookups explicitly use JSONP; they supplement static app content.

## Generate new app page

Use the interactive makefile to generate a new app page with customizable sections:

```bash
make new-app
```

The script will prompt you for:
- **App Name**: The name of your app
- **App ID**: The App Store ID (used for fetching app icon and details)
- **Create app page?**: Whether to create a full modern app page or just a redirect
- **Create privacy policy?**: Whether to include a privacy policy page
- **Create terms?**: Whether to include a terms of service page  
- **Create changelog?**: Whether to include a changelog page

If you choose to create a full app page, you'll also be asked which sections to include:
- **Hero section**: App title, subtitle, and preview
- **Features section**: Key features list with icons
- **Testimonials section**: User reviews and feedback
- **Screenshots section**: App screenshots gallery
- **FAQ section**: Frequently asked questions

### Output Structure

The script creates a directory in `_apps-pages/[AppName]/` with the appropriate files based on your selections:

- `index.md`: Either a full modern app page or a redirect to its App Store listing, excluded from the sitemap
- `privacypolicy.md`: Privacy policy page (if selected)
- `terms.md`: Terms of service page (if selected)
- `changelog.md`: Changelog page (if selected)

Use an unused app directory: the generator can overwrite files in an existing one. Fill in `page_title`, `app_description`, and a local `app_icon`. Previews start disabled; set a real `preview_file` and `show_preview: true` to enable one. The generator creates the shared modern app layout; use FridgeBuddy's dedicated pages as a reference for localized guides and structured data.

### Section Formatting Examples

After generating your app page, you can customize each section in the `index.md` file:

#### Hero Section
```yaml
show_hero: true
hero_title: "Stop Wasting Food Organize Your Kitchen"
hero_subtitle: "Track expiration dates, manage pantry, fridge, and freezer items, and get alerts before food goes bad."
show_preview: true
```

#### Features Section
```yaml
show_features: true
features_title: "Key Features"
features:
  - title: Fast Input with Barcode & Date Scan
    description: Quickly add items by scanning barcodes or expiration dates. FridgeBuddy auto-fills product details and sorts your inventory.
    fontawesome_icon_name: camera

  - title: iCloud Sync Across All Devices
    description: Your inventory syncs instantly across iPhone, iPad via iCloud, so your lists are always up to date.
    fontawesome_icon_name: sync
```

#### Testimonials Section
```yaml
show_testimonials: true
testimonials_title: "Real Reviews from the App Store"
testimonials:
  - text: "I really like this app so far! I love being able to upload photos of my favorite foods."
    author: "Jupiter Tanks"
    role: "App Store Review"
    
  - text: "Really cool, simple app. Does what it's supposed to do."
    author: "NenaLinda82pr"
    role: "App Store Review"
```

#### Screenshots Section
```yaml
show_screenshots: true
screenshots_title: "See It In Action"
screenshots:
  - image: "/assets/app-pages/screenshots/app_main.png"
    alt: "App main dashboard"
    caption: "Main overview with key features"
    
  - image: "/assets/app-pages/screenshots/app_details.png"
    alt: "App details view"
    caption: "Detailed item management"
```

#### FAQ Section
```yaml
show_faq: true
faq_title: "Frequently Asked Questions"
faq:
  - question: "How does the app help reduce food waste?"
    answer: "The app sends you smart notifications before your food expires and tracks your consumption patterns with detailed analytics."
    
  - question: "Can I share my inventory with family members?"
    answer: "Yes! The app supports shared lists that sync across multiple users."
```

## Optimize video assets for app pages

```
ffmpeg -i input.mp4 -vcodec h264 -acodec mp2 output.mp4
```
