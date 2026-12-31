# Long-Horizon Robot Manipulation in Partially Occluded Scenes using 3D Geometry-Aware Scene Graph Futures

Site design inspired by [Skild AI’s Steel article](https://www.skild.ai/blogs/steel).

## Preview locally

```sh
npm ci
npm run dev
```

Open the URL printed by Eleventy (normally `http://localhost:8080`). Run `npm test` to check navigation and asset paths both at the domain root and under a GitHub Pages repository path.

## Edit the paper, changelog, and archive

- `src/index.md` is the paper. Update its `title` and `description`, then replace the starter copy under each section.
- `src/changelog.md` is the dated log. Add the newest entry first.
- `src/archive.md` is the Archive tab. Move older ideas there when the main page changes direction. Add each idea as a `<section class="archive-entry" id="short-name">` block, then add a matching `<a href="#short-name">` link in the contents list at the top. Prefix that idea’s section IDs, such as `short-name-method`, so links stay unique.
- `src/_data/site.json` controls the site name, status label, and teaser. Put your video, poster, and optional English WebVTT captions in `src/assets/media/`, then set the corresponding `teaser.src`, `teaser.poster`, and `teaser.captions` paths (for example, `/assets/media/demo.mp4`). Update the label and caption. Set `showTeaser: false` on the paper page if you don't want a video yet.
- Add figures, PDFs, or other downloads under `src/assets/` and link to them with `/assets/...` URLs. The build adjusts those URLs for a GitHub Pages project subpath.

## Add a tab

Create `src/artifacts.md` (or any other name) with this header and write the rest of the page in Markdown:

```yaml
---
layout: base.njk
title: Research Artifacts
tabLabel: Artifacts
order: 30
tags: [tab]
---
```

It will appear in the navigation and have its own URL, `/artifacts/`. `order` controls placement, and `tabLabel` is optional if the heading and navigation label should match.

## Publish on GitHub Pages

1. Commit the site on `main` and push it to a **public** GitHub repository. If using the GitHub CLI, `gh repo create research-paper --public --source=. --remote=origin --push` creates the remote and pushes the initial commit.
2. Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The CLI equivalent for initial setup is `gh api --method POST 'repos/{owner}/{repo}/pages' -f build_type=workflow`.
3. If the first push ran before Pages was enabled, dispatch the workflow again with `gh workflow run pages.yml --ref main`. After a successful deployment, the workflow reports the Pages URL. Subsequent pushes to `main` rebuild and publish the site.

A project site normally lives at `https://OWNER.github.io/REPOSITORY/`. The build also works for user sites and custom domains because the workflow passes the base path reported by GitHub Pages.

## Post an update to the live site

On GitHub, open `src/changelog.md` and click the pencil to edit it. Duplicate the most recent dated entry, put the new entry above it, and update the date, heading, and text. To update the main paper, edit `src/index.md` the same way. Commit to `main` for an immediate deployment trigger, or open a pull request if you'd like to review the update before it goes public.

After editing locally, run this from the project directory:

```sh
./scripts/publish.sh "Update experimental results"
```

The script stages all non-ignored changes (including additions and deletions), commits them, pulls any changes made on GitHub, and pushes to `main`. The commit message is optional. If Git reports a conflict, resolve it and finish the rebase before running the script again.

Check **Actions → Deploy research site** for the build and deployment status. The public site updates once the workflow succeeds; saving a file locally does not publish it.
