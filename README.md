<div align="center">
  <img src="./assets/img/profile.webp" width="112" alt="Daniels Soares" />

  <h1>Daniels Soares | Portfolio</h1>
  <p><strong>Web, Android and desktop development for Windows and Linux</strong></p>
  <p>
    I built this site to show what I work on, how I approach development and what I learned during my internships.
    I study multimedia and internet technologies in Haguenau, France, where I specialise in web development and interactive applications.
  </p>
  <p>
    I lead development and maintenance of <strong>N-Zik</strong>, an open-source Android music player.
    The portfolio also covers my web projects, desktop software and work on industrial inspection tools.
  </p>
</div>

## ✨ Features

- **Project gallery**. Browse GitHub previews, watch video demos and open the source code. N-Zik and its development workspace appear together.
- **Education and experience**. Expand a timeline entry to read about a course, internship or technical assignment. Dates, qualifications and specialisations remain visible when collapsed.
- **Skills**. Explore development tools, languages and methods by topic. The site distinguishes technologies I use in projects from those I am learning in class.
- **Certifications**. A separate gallery shows training dates and supporting documents where available.
- **How I work**. Three examples cover code review on N-Zik, scheduled project updates and the performance of the homepage animation.
- **Contact**. Copy either email address or prepare a message in your own email app. The site has no mail server and sends nothing automatically.

## 🌍 Languages and appearance

The site supports **French and English**. The language and theme settings are saved in the browser. The layout adapts to desktop and mobile screens, and the interface respects reduced motion preferences for dialogs and expandable sections.

## 🛠️ How the site works

The portfolio is a single static page built with **HTML, CSS and JavaScript**. It runs without a build step. Swiper handles the galleries, and the native video players request playback on demand. Local WebP previews keep the slides visible while the videos load.

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, French fallback text, project media and metadata |
| `assets/newcss.css` | Base styles, typography, theme colours and icons |
| `assets/interface.css` | Responsive layouts, timelines, dialogs and gallery controls |
| `assets/ptj.js` | Navigation, theme selection, galleries and contact actions |
| `assets/language-system.js` | Translations and language preferences |
| `assets/catalog.js` | Owner groups, hidden repositories, featured descriptions and fallback data |
| `assets/projects.js` | GitHub discovery, category controls, caching and repository slides |
| `assets/img/` | Portrait, project previews, certification images and animated background |

## Managing the project gallery

The gallery separates open source, personal, academic and professional work. Each group starts with hand-picked projects from `index.html`. Projects with a video keep a local poster and stream the MP4 from the corresponding GitHub repository at a pinned commit. All other slides use the GitHub repository preview and fall back to the repository name if the image cannot load. In every category, visible repositories named `Project-Main` and `Project-Daniels` under the same owner share one slide with a source selector. A single visible repository links directly to its code. Hand-picked slides take priority.

Additional projects appear in the same carousel after the featured slides. They use public GitHub data. GitHub Actions checks public repositories every six hours and when the catalogue configuration changes. It uses the temporary workflow token and publishes only changed metadata to the separate `project-feed` branch. A failed check leaves the previous file intact.

When the gallery approaches the viewport, the browser requests a single static JSON file. It keeps the last valid response locally and uses the bundled snapshot on a first offline visit. No GitHub API token or API quota is needed in the browser.

To refresh immediately, open **Actions**, select **Refresh public projects** and choose **Run workflow**. For a local preview of the feed, run `node scripts/projects.mjs` with Node.js 22 or later. Unauthenticated local runs use the public API quota.

- Map GitHub accounts to groups in `owners`. New organisations default to the open source group.
- Use `hidden` for repositories that should stay out of the gallery. The automatic list skips unselected archives, empty or disabled repositories, unselected forks and repositories already linked in a slide.
- Use `entries` to set a title, translated description, ranking, stack or group. A higher rank places a slide earlier in the list.
- Keep `snapshot` in sync with curated public entries so the first visit works without the GitHub API.

## 🚀 Local preview

Open `index.html` directly or run the following command from the repository root with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open localhost on port 8000 in your browser. External video demonstrations and shared documents require an internet connection.

## 🧪 Before publishing

1. Check the header, timelines and galleries on a narrow phone screen and a desktop browser.
2. Switch languages and themes, then reload to verify that both preferences persist.
3. Open and close each dialog with the keyboard. Check that the gallery controls stay in place as descriptions change.
4. Verify the project previews, certificate documents and email draft.

The production site is hosted on **Vercel**.

## Credits

- **MiSans Latin** by Xiaomi for the main typeface and **Minecraft Enchantment** for the optional footer effect.
- **Keyline Icons** for interface controls and **Bootstrap Icons** for the GitHub and LinkedIn marks.
- **Swiper** for both galleries.
- **N-Zik** for the project artwork and screenshots. I adapted the navigation and footer from my N-Zik website.

## 📄 License

The portfolio code is distributed under the MIT license in `LICENSE`. The icon licenses are included in `assets/keyline/LICENSE` and `assets/brands/LICENSE`. Third-party fonts and artwork retain their respective licenses.
