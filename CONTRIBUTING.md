# Contributing

Thanks for helping! This list is **generated**. The list section in `README.md` (between `<!-- LIST:START -->` and `<!-- LIST:END -->`) and the tables in `games/play-now.md` and `games/revived.md` are rebuilt from [data/entries.json](data/entries.json). Don't edit those generated parts by hand; change the data and run the scripts.

## Add a project

Open a PR that adds an entry to the `entries` array in `data/entries.json`. If you don't want to touch JSON, open an issue with the project name and link instead; a maintainer can add it.

```json
{
  "id": "owner-repo",
  "section": "github",
  "category": "browser",
  "name": "Project Name",
  "game": "Game Name",
  "original_name": "Original Game",
  "status": "live",
  "access": "browser",
  "client": "own-client",
  "rights": "open-code",
  "rights_note": "Code is MIT; the original game data is not included.",
  "code_license": "MIT",
  "release_year": 1998,
  "summary": "One line about what this project is.",
  "links": [
    { "label": "GitHub", "url": "https://github.com/owner/repo" }
  ],
  "caution": "What to know before playing.",
  "reviewed": "2027-01-01"
}
```

- `id` must be unique.
- `section` is `online`, `github`, `shutdown`, `website` or `app`.
- `online` entries use `kind`: `platform` or `game`.
- `github` entries use `category`: `browser`, `engine-remake`, `mod`, `rom-hack`, `fan-game` or `tool`. The primary link must be the project page on `github.com`.
- GitHub-hosted game projects are shown in 线上即玩; `tool` projects are shown in 应用重制. There is no separate GitHub chapter.
- `shutdown` entries use `category`: `licensed`, `open`, `official` or `community`, and also need `shutdown_year`.
- `website` and `app` entries use `name` for the revival project, `original_name` for the original service, and the same `release_year` / `shutdown_year` pair. They do not use `kind`, `category` or `game`.
- Allowed values for `status`, `rights` and `client` are in the existing entries and in [docs/criteria.md](docs/criteria.md).
- `reviewed` is the date shown in the last-upload column.

## What qualifies

- **Online:** game sites or old-game archives, or browser/source ports and engine remakes of individual old games. A single game that is simply still running in its original form does not qualify here.
- **Shutdown revivals:** official or authorized relaunches, community servers, and single-player reimplementations of games that actually shut down. If it never shut down, it is not a revival.
- **GitHub projects:** browser ports and engine remakes, with a primary link to a `github.com` project page.
- **Mods, ROM hacks, fan games and tools:** accepted as GitHub projects. For a mod or ROM hack, put the original game in `game`; for a fan game or tool with no original game, use its own name. Link to the project page, not to a ROM, client or patch file.
- **Websites and apps:** services that actually shut down and now have a working remake, fork, community-run replacement, or official relaunch. Successor sites, mirrors, archive-only galleries, and new apps that only reuse an old name do not count. Include the original launch year and shutdown year.
- There must be at least one public, working page or repository. Official authorization is not required for community projects, but the rights status must be stated honestly.

## What is never accepted

- "Licensed" claims without a source. If you can't find one, use `unclear` or say so in `rights_note`.
- Duplicate entries.
- Still-running games, websites or apps presented as revivals.
- Successor sites, mirrors, archive-only pages, or unrelated new apps using an old name.

## Fix an entry

Find the entry's `id` in `data/entries.json`, update the fields, and set `reviewed` to the date of the change. Broken links, renamed projects, moved sites, stopped downloads and reclassified archives can all be updated directly. If you're not sure, open an issue.

## Run it locally

Node.js 20+ is required; there are no dependencies to install.

```bash
npm run build   # regenerate the README list and games pages
npm run check   # validate data, local links and generated files
npm run links   # check external links and write reports/link-check.md
```

## Rights holders

If you want an entry removed, open an issue and we'll take it down.
