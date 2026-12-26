# Contributing to KubeLab

Run the [playground](https://vinpuj.github.io/kubelab/) and try a tutorial. A confusing sentence, an inaccessible control or a surprising scheduler decision can all make good first contributions.

## Pick a task

- Browse [good first issues](https://github.com/vinpuj/kubelab/contribute) or the [roadmap](ROADMAP.md). Check the conversation and linked pull requests before starting. Comment with your plan to avoid duplicate work.
- Ask setup questions in the [welcome thread](https://github.com/vinpuj/kubelab/issues/1). Use [issue forms](https://github.com/vinpuj/kubelab/issues/new/choose) for bugs, lesson ideas and features. For security concerns follow [SECURITY.md](SECURITY.md).
- Small fixes can go straight to a pull request. For a large feature, describe the learning goal, observable behavior and any Kubernetes simplifications before coding.

## Make a change

For a small documentation edit, use GitHub’s pencil button and preview your change before proposing it. You can skip local setup for Markdown-only changes.

For code, [fork KubeLab](https://github.com/vinpuj/kubelab/fork) and use Node.js 24 and npm. Replace YOUR-USERNAME with your GitHub handle.

```sh
git clone https://github.com/YOUR-USERNAME/kubelab.git
cd kubelab
git switch -c improve-pod-lesson
npm ci
npm run dev
```

Open the URL printed by Vite. No Kubernetes tools, API keys or environment files are needed.

| File | Responsibility |
| --- | --- |
| `engine.js` | Cluster state and simulated controller ticks |
| `engine.test.js` | Deterministic simulation tests |
| `main.jsx` | Controls, dialogs, lessons and challenge completion |
| `Map.jsx`, `style.css` | SVG topology, animation and responsive layout |
| `offline.js` | Bundles the application, fonts and notices into one HTML file |
| `scripts/browser-check.mjs` | Exercises the offline build in Chromium |

Keep lessons usable offline. Avoid real credentials, external services and telemetry. For a model change, test an initial state, advance ticks and assert the final state. Link the relevant Kubernetes documentation and explain any shortcut. For a new exercise, include a clear success condition, reset behavior and a browser check.

## Verify and submit

```sh
npm test
npm run build:pages
npm run test:browser
```

The browser check uses installed Google Chrome by default. For Chromium set `CHROME_PATH` to its executable, for example `CHROME_PATH=/usr/bin/chromium npm run test:browser` on Linux. CI also runs these checks. Check phone and desktop layouts, keyboard operation and the effect of pausing or resetting during your change.

Commit the regenerated `docs/index.html` when it changes. Never edit it by hand. If you change bundled dependencies, review the licenses in `public/THIRD-PARTY-NOTICES.txt`.

```sh
git add -p
git commit -m "Explain when a replacement pod becomes ready"
git push -u origin HEAD
```

Stage any new files explicitly with `git add path/to/file`. Open a pull request against **vinpuj/kubelab → main**. Link the issue with `Closes #123`, describe what learners see and include checks you ran. Screenshots help reviewers understand visual changes. Keep feedback on the change and follow our [code of conduct](CODE_OF_CONDUCT.md).

Maintainers review scope, accuracy, accessibility, licensing and passing checks before merging. Anyone can help by reproducing an issue or testing a pull request.

## Rights

You retain copyright in your original work. By submitting a contribution, you confirm that you have the right to contribute it under the [MIT license](LICENSE). Include attribution and license terms for third-party material.
