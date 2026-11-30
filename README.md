# CraftQuiz Edu — Minecraft Education Block Coding Quiz

30 elementary-friendly MakeCode block coding questions with hints, searchable student dropdown, per-student private results, and Teacher Admin Mode (`Mr. Aan`, `Mr. Rizqi`, `Mr. Ghana`).

## Deploying to Vercel

1. Push or upload the `minecraft-education-quiz` folder as the project root on Vercel (or run `vercel` inside this folder).
2. **Optional (Recommended for multi-device classrooms):**
   - In your Vercel Project Dashboard, go to **Storage / Integrations → Marketplace → Upstash Redis** (`vercel integration add upstash`) and connect it to the project.
   - Vercel automatically injects `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
   - Redeploy once: all student laptops will then automatically sync their quiz scores to the **Teacher Admin Dashboard**!
   - Without Redis, the app still works seamlessly using browser `localStorage`.
