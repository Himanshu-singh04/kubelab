# Contributing to KubeLab

Open an issue with a reproducible sequence, expected outcome and observed behavior. Include the browser and viewport for visual issues.

For changes, fork the repository, create a branch and follow the README setup. Keep the simulator usable offline. The simulation lives in `engine.js`, the SVG topology in `Map.jsx`, and the controls and learning exercises in `main.jsx`.

Add a regression test in `engine.test.js` for model changes. Run `npm test` and `npm run build`. For UI changes, check both desktop and phone layouts and include screenshots in the pull request. Explain any intentional differences from Kubernetes behavior.

You retain copyright in your original work. By submitting a contribution you confirm you have the right to contribute it under the project's MIT license. Include attribution and license terms for any third-party material. Do not submit credentials or private cluster data.
