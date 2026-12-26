# KubeLab

Explore Kubernetes by breaking a simulated cluster and watching it recover. All state lives in the browser. No credentials, backend, or Kubernetes installation are needed.

[Download the standalone simulator](https://github.com/vinpuj/kubelab/raw/refs/heads/main/docs/index.html) and open the saved HTML file in your browser.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm test` to check the simulation and `npm run build` to generate a static site in `dist/`. For offline use, open `dist/KubeLab.html` directly in a browser.

## GitHub Pages

The Pages build lives in `docs/index.html`. After changes, run `npm run build` and copy `dist/KubeLab.html` to `docs/index.html`. Publish the `/docs` folder of the main branch in GitHub Pages settings.

## First experiment

1. Click a purple cube to inspect a frontend pod. Click its white box to inspect the container.
2. Choose **Kill pod** and delete that replica. Watch the endpoint disappear and look for the scheduler entry in **Event log**.
3. Open **Metrics**. Enable **Autoscale** for frontend and raise traffic to 900 req/s. Compare CPU and replica counts for the two services.
4. Switch to **Advanced** to see pod versions, change the autoscaler target or edit the replica count from a service while autoscaling is off.

The **Tutorials** and **Challenges** menus offer guided and independent exercises. Starting an exercise or reloading resets the cluster.

## Simulation model

- The lab has three workers, up to four apps and one container per pod. Each app gets a Deployment, Service and Ingress path. Requests split equally among paths, then among ready endpoints.
- Each ready pod serves up to 100 requests per second with a 100m CPU request. CPU is a linear estimate capped at 100%. Overflow requests are dropped. Animated dots indicate routing, not packet counts.
- Every simulated second each Deployment can add or remove one pod. The scheduler favors spreading replicas across healthy nodes. Startup takes three ticks. A rolling update allows one extra pod and waits for readiness before retiring an old replica.
- Node failure immediately evicts affected pods. Real clusters have detection and eviction delays. Workers here have unlimited placement capacity. Restoring a worker does not move existing pods back.
- Every four ticks the simplified HPA divides offered requests per second by target throughput per pod, rounds up and clamps to 1–9. It pauses during rollouts. Real Kubernetes uses sampled metrics, tolerance and stabilization policies. The lab omits a real API server, networking and container runtime.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). Project code and docs use the [MIT License](LICENSE). Bundled dependencies retain their [own licenses](public/THIRD-PARTY-NOTICES.txt). KubeLab is an independent educational project. Kubernetes is a trademark of The Linux Foundation. No endorsement is implied.
