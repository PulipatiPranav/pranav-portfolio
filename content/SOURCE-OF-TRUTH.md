# Source-of-truth matrix

Every load-bearing claim on the site, with where it comes from and whether it survived checking.
Compiled 2026-08-16 from: the resume PDF, local repository clones, live deployments, and the GitHub API.

Legend:
`VERIFIED` checked directly against code, git history or a live response.
`SOURCED` stated by a primary source (resume/README) and not contradicted, but not independently checkable.
`CONFLICT` two primary sources disagree. Never resolved silently.
`UNSUPPORTED` claimed somewhere but the evidence does not back it. Not used on the site.

---

## Person

| Claim | Source | Status |
|---|---|---|
| B.Tech Computer Science, Keshav Memorial Institute of Technology, Hyderabad, expected 2027 | resume | SOURCED |
| Software Development Intern, Eiger Tech Knowledge Services, Oct–Dec 2024 | resume | SOURCED |
| Email pranavpulipatix@gmail.com, github.com/PulipatiPranav, linkedin.com/in/pranavpulipati | resume | VERIFIED (GitHub API responds) |

Internship efficiency numbers (15% cycle reduction, 25% per-search reduction) are resume-only,
internal to a private company, and unverifiable. **Used with explicit "reported" framing, or omitted.**

---

## AgentDebuggerEnv

Repo: github.com/PulipatiPranav/AgentDebuggerEnv (a **fork**; canonical repo is the collaborator's)
Local clone inspected at `../AgentDebuggerEnv`.

### Attribution → RESOLVED
- Git history: Shashaank Jain 111 commits, Pranav 14. **This understates Pranav.**
- Pranav confirmed 2026-08-16: **equal contribution**; during the hackathon he frequently committed
  from Shashaank's laptop, so his work landed under Shashaank's identity. The site therefore says
  "co-built, equal contribution" and credits Shashaank by name, rather than inferring from commits.
- Site presents this as a two-person project, crediting Shashaank Jain by name.
- Pranav's commits under his own name: curating the 90-bug dataset, `docs/research_plan.md`,
  the CI workflow, TaskEnvironment tests, the macOS sandbox portability fix, release engineering.

### Verified in repo
| Claim | Status |
|---|---|
| Dense reward decomposed into 7 components, range `[-0.5, 1.0]` | VERIFIED `docs/report.md` + `tests/test_rewards.py` |
| Reward table: format 0.10 / hypothesis 0.20 / localization 0.15 / fix 0.35 / similarity 0.10 / efficiency 0.10 / penalties −0.55 | VERIFIED |
| 90-bug curriculum, 40 tier-1 + 30 tier-2 + 20 tier-3 | VERIFIED |
| Curriculum boundaries: tier 1 to step 150, tiers 1–2 to step 350, then all three | VERIFIED |
| Three hand-written tasks: off-by-one, red herring, race condition | VERIFIED |
| Hard task: all 8 tests pass on the buggy code | VERIFIED `docs/report.md` |
| Sandbox is 3 layers: AST static analysis, kernel rlimits, wall-clock deadline killing the process group | VERIFIED |
| 15 named escapes refused in `tests/test_sandbox.py` | VERIFIED |
| A fix is not executed unless accompanied by a hypothesis | VERIFIED |
| GRPO + LoRA, chosen over PPO to halve per-step memory (no value network) | VERIFIED |
| Training and evaluation call the same `score_response` | VERIFIED, asserted by a test |
| Core package pulls no third-party dependencies | VERIFIED `pyproject.toml` |
| CI runs ruff + pytest across Python 3.10–3.13 | VERIFIED |

### Published run results (`results/qwen2.5-coder-3b-grpo.json`)
| Metric | Value |
|---|---|
| Base model | Qwen2.5-Coder-3B-Instruct |
| Overall solve rate | 72/90 = 80% |
| Tier 1 | 40/40 = 100%, mean reward 1.0 |
| Tier 2 | 23/30 = 76.7%, mean reward 0.65 |
| Tier 3 | 9/20 = 45%, mean reward 0.175 |
| Oracle ceiling | mean score 0.9771, solve rate 1.0 |

**Mandatory caveat, stated by the repo itself and carried onto the site:** there is no train/held-out
split. Trainer and evaluator both draw from all 90 bugs, so the solve rate measures fit to the
training set, not generalisation. The repo says these numbers are "a record of a run, not evidence
for any of the project's claims."

### CONFLICT 1 — model size
| Source | Says |
|---|---|
| Resume | "Fine-tuned **Qwen2.5-Coder-7B** with GRPO" |
| Repo README + report + results JSON | Published run is **Qwen2.5-Coder-3B-Instruct** |
| Repo `docs/research_plan.md` | 7B is the *proposed* primary scale for experiments **not yet run** |

**Resolution: site uses 3B.** The 7B figure appears only as future work.

### UNSUPPORTED
| Claim | Finding |
|---|---|
| "~2.5x total-reward improvement within 250 training steps" (resume) | No occurrence of 2.5x, or of a 250-step figure, anywhere in the repo. The report describes the total reward as climbing steadily with a dip at the tier-2 boundary, without a multiplier. **Omitted from the site** unless a W&B run is supplied. |
| "Llama-3.1-70B" listed in the resume tech line | Appears in the README only as an example model you can *point the evaluator at*, not something trained. Site does not list it as part of the build. |

Reward-curve PNGs in `docs/images/` are **Git LFS pointer files**, not images. Real curves need
`git lfs pull` before they can be used on the site.

### Preprint (added 2026-09-06)

`public/paper_preprint.pdf`, 15 pages, LaTeX. **"When More Reward Signal Does Not Help: A
Controlled Study of Reward Decomposition for GRPO Debugging"**, Shashaank Jain and Pranav Pulipati.
Marked *Preprint. Under review.* Canonical code link on the title page is
`github.com/shasshaank/AgentDebuggerEnv`, which confirms the collaborator's repo is upstream of
Pranav's fork.

| Claim | Status |
|---|---|
| Qwen2.5-Coder-3B-Instruct, GRPO + LoRA, 90 single-function Python bugs | VERIFIED, abstract |
| Three reward arms R0 dense, R1 graded outcome, R2 dense minus reasoning components | VERIFIED |
| Held-out solve rates: R0 45.6%, R1 48.5%, R2 48.5% | VERIFIED, abstract |
| Paired bootstrap 95% interval for R0−R1 is [−8.5, +2.6] points | VERIFIED |
| Nine RL runs pooled 9.7 points [1.0, 18.5] above the 37.8% zero-shot structured baseline | VERIFIED |
| Dense reward produced fewer degenerate GRPO groups without improving solve rate | VERIFIED, conclusion |
| QuixBugs transfer 39.5% to 44.4%, descriptive only, no external zero-shot baseline | VERIFIED |
| Evaluation-harness error moved free-form solve rate 45.6% → 1.1%, a 44.5-point artefact | VERIFIED, conclusion |

**This supersedes the site's earlier framing.** The page previously said the environment's three
ideas were "claims rather than results" and that the experiment had not been run. It has now been
run, and the answer is negative: there is no evidence the dense reasoning-targeted reward improves
held-out debugging success. The case study was rewritten to report that, because linking a paper
whose title is the result while implying the opposite would be the exact failure this document
exists to prevent.

The paper's own "What this study does NOT establish" list is respected on the site. No claim is made
that dense shaping never helps, that outcome reward is universally sufficient, or that these 3B
results transfer to frontier models.

---

## JoyVerse

Repo: `Joyverse_Pilot` (a **fork**). Deployed source inspected at `../JoyvDeployed/Anvaya`.
Live: https://joyv.it.com — HTTP 200.
Name decision: **JoyVerse** throughout. "Anvaya" is an internal folder/brand name and does not appear.

### Attribution
Git history: Pranav 29 commits (largest contributor), Satwik Chittanuri 19, Shreyas Reddy 9.
**A team project with Pranav as lead contributor.** The resume's "architected the full-stack
application end to end" is presented on the site as leading the architecture of a three-person team,
not as solo authorship.

### Verified by counting the actual code
| Resume claim | Check | Status |
|---|---|---|
| 55 REST endpoints | `grep -c router.(get\|post\|put\|patch\|delete)` across `backend/Routes/` = **55** (35 GET, 16 POST, 3 PATCH, 1 DELETE) | VERIFIED exactly |
| 20 Mongoose data models | `ls backend/models/` = **20 files** | VERIFIED exactly |
| RBAC across 3 roles | `child`, `therapist`, `superadmin` in `middleware/auth.js` (`requireAuth`, `requireRole`, `requireOwnData`) | VERIFIED |
| 12 games across 8 reading-skill domains | 12 games confirmed in `DESIGN_DECISIONS.md` and route/model structure | VERIFIED |
| 52 blendshape coefficients → 6-class emotion vector | `useEmotionDetection.js` comments "52 ML blendshape coefficients"; 6 classes Happy/Sad/Neutral/Confused/Angry/Surprise | VERIFIED |
| EMA smoothing and hysteresis filtering | `emaAlpha` parameter and hysteresis logic present in `useEmotionDetection.js` | VERIFIED |
| Zero video or landmark data leaves the device | `ARCHITECTURE.md`: "There is no ML server"; MediaPipe runs in-browser | VERIFIED by architecture |
| SM-2 spaced repetition, written from scratch and unit-tested | `backend/utils/sm2.js` + `backend/test/sm2.test.js` | VERIFIED |
| Adaptive difficulty engine, unit-tested | `backend/utils/adaptiveDifficulty.js` | VERIFIED |
| Helmet, CORS allowlist, rate limiting | all present in `backend/app.js` | VERIFIED |
| Custom NoSQL sanitizer patching an Express 5 incompatibility | `app.js` comment: "express-mongo-sanitize v2 is incompatible with Express 5 (req.query is a getter)" | VERIFIED, and the most specific engineering detail in the whole resume |
| Dual test suite, node:test + Vitest | both configured | VERIFIED |
| ~16K LOC | 21,878 lines incl. CSS across 129 JS/JSX files; ~16K for JS/JSX alone | VERIFIED, resume figure is conservative |
| Docker + GitHub Actions CI/CD | `nginx/` dir, `.github/` workflows present | VERIFIED |

### CONFLICT 2 — pilot status → RESOLVED
| Source | Says |
|---|---|
| Resume | "in live clinical pilot", "piloting at Unique Intelligence Child Development Centre with real children and therapists" |
| Repo README | "an advanced, pilot-ready prototype… **not** a diagnostic tool and **not** yet clinically validated" |

**Resolved by Pranav 2026-08-16: the pilot is live and the README is stale.** The site says the
pilot is running at the centre. It still does **not** claim clinical validation or diagnostic
capability anywhere, and the case study's limitations say so explicitly. The README in the repo
should be updated to match.

### Not claimed
`transformer/` contains an abandoned TFLite-over-Flask emotion model, explicitly superseded by
on-device MediaPipe. The site does not present it as part of the shipped system.

### Evidence pending
NIEPID demonstrations (×3), CDAC official demonstration facilitated by NIEPID, and the validation
video from the Director of Unique Intelligence Child Development Centre are all **resume-sourced
and not yet on disk**. Media slots are built; captions will describe only what each asset shows.
A demonstration is not an endorsement and will not be captioned as one.

---

## IntellInspect

No source repository was supplied. Sources are the live deployment and the resume.
Live: https://intellispect.vercel.app — HTTP 200. Backend: `shashaank0707-intellispect.hf.space`
(**the collaborator's Hugging Face account**, currently sleeping). Treated as a collaboration.

Name: in-app it renders as **IntelliInspect**; the resume says "IntellInspect"; the domain is
"intellispect". Site uses **IntelliInspect**, matching the product itself.

### Verified from the deployment
| Claim | Status |
|---|---|
| Industrial anomaly detection, screws specifically ("Screw Anomaly Detection" in bundle) | VERIFIED |
| Synthetic training data from diffusion models | VERIFIED (About page) |
| Transformer-based detection | VERIFIED |
| Real-time dashboard with visual prediction overlays | VERIFIED ("Prediction Overlay", "Anomaly Detection Dashboard") |
| Auth with registration and role-based access | VERIFIED (`/login`, `/register`, role-based access on About page) |
| Report history | VERIFIED (`/get-reports`, "Anomaly Reports") |
| React frontend | VERIFIED (Create React App bundle) |

### CONFLICT 3 — model architecture
| Source | Says |
|---|---|
| Resume | "fine-tuned a **Vision Transformer (ViT)**" |
| Live site | "Detect industrial defects in real-time using **Swin Transformers**" |

Swin is a vision-transformer variant, so these are compatible in spirit but not identical claims.
**Site says "a Swin Transformer" and does not use the bare "ViT" label.** Confirm with Pranav.

### SOURCED, not verifiable without a login or the repo
90% defect-classification accuracy; 2,000+ synthetic defect images; the 320-vs-120 class imbalance;
MongoDB Atlas; Flask; Docker. All resume-only. The site either attributes them explicitly to the
resume or omits them. **The 90% figure is not stated as a bare fact.**

Note: a 320-good / ~120-anomalous split matches the MVTec AD "screw" category closely, which would
be a natural dataset choice. This is an inference and is **not stated anywhere on the site.**

---

## Orbital Guardian

Repo: github.com/PulipatiPranav/Guardians-Of-The-Galaxy (Pranav 6 commits, Shashaank 2).
Live: both https://orbital-guardian-2-0-1.onrender.com and
https://guardians-of-the-galaxy-phi.vercel.app return HTTP 200.

| Claim | Status |
|---|---|
| Ranked 8th of 380 teams, Thrust Tech Expo 2026, IIT Hyderabad | SOURCED (resume). Screenshot evidence pending. |
| SGP4 orbital propagation | VERIFIED, `sgp4==2.23` in requirements |
| Live TLE ingestion from Celestrak | VERIFIED `tle_fetcher.py` |
| Pairwise closest-approach collision scanning | VERIFIED `collision_detector.py` |
| Risk thresholds: CRITICAL < 10 km, WARNING < 50 km | VERIFIED, named constants |
| 3D trajectory visualisation with Three.js | VERIFIED |
| FastAPI backend | VERIFIED |

### UNSUPPORTED — "AI"
The resume calls it "an AI system"; the README calls the component an "AI Maneuver Advisor".
`backend/requirements.txt` is `fastapi, uvicorn, requests, sgp4, numpy, python-dotenv` — **no ML
library of any kind**. `maneuver_engine.py` is deterministic vector math: it normalises the threat
vector, computes a cross-track burn perpendicular to threat and velocity, scales delta-v by threat
distance, and derives fuel cost from a hardcoded `_TYPICAL_BUDGET_M_S = 200.0`. The
`confidence_score` is computed from a fixed `_MISS_DISTANCE_UNCERTAINTY = 0.15`, not learned.

**The site does not call Orbital Guardian AI.** It is described as orbital mechanics plus a
physics-based maneuver recommender, which is what it is and is impressive on its own terms.

---

## Circular Paper Economy

Repo: github.com/PulipatiPranav/waste-management. **21 commits, all Pranav.** 13–30 July 2026.
Not on the resume. Added to the archive at Pranav's direction.

| Fact | Status |
|---|---|
| 308 TypeScript/TSX files, 42,706 lines | VERIFIED by count |
| pnpm monorepo: `apps/api`, `apps/admin`, `apps/mobile`, `packages/shared-types` | VERIFIED |
| Kubernetes deploy via Kustomize, HPAs, PodDisruptionBudgets, liveness/readiness probes | VERIFIED in `infra/` and README |
| BullMQ worker as sole cron scheduler, Redis | VERIFIED |
| GitHub Actions: immutable images, auto-deploy to staging, manual gate before production | VERIFIED |
| `prisma migrate deploy` as a separate gated step | VERIFIED |
| Flutter mobile pipeline to store internal tracks behind a manual gate | VERIFIED |
| Secrets via External Secrets Operator, never in the repo | VERIFIED |
| OpenTelemetry traces, Prometheus `/metrics`, structured JSON logs with correlation ids, Sentry | VERIFIED (phase 14 doc) |
| Operational runbook | VERIFIED `docs/runbook.md` |

Its README states plainly that the wallet is not a licensed financial instrument and documents what
is and is not production ready. That candour is characteristic and is reflected on the site.

---

## Reconciliation Agent

Repo: github.com/PulipatiPranav/razorpay-reconciliation-agent. Public, not a fork.
**16 of 16 commits are Pranav's.** Built 4 to 5 September 2026 for the Razorpay AI Buildathon,
Track 04 (AI Finance Controller). No deployment; the audit report is a local HTML artefact.

Every figure on the site comes from the README's **generated** results block, which `make eval`
rewrites and `make eval-check` fails the build on if stale. Prose figures elsewhere in that README
were not used, for the reason in the conflict note below.

| Claim | Status |
|---|---|
| 600 payments, 380 dev and 220 held-out | VERIFIED, generated Corpus table |
| Identifier-join baseline 46.8% fully reconciled on held-out | VERIFIED, generated table |
| Layered matcher 99.5% on held-out, Wilson interval 97 to 100% | VERIFIED |
| Bank precision and recall both 100% on held-out | VERIFIED |
| Invoice precision 99.5%, recall 100% on held-out | VERIFIED |
| One false match in 220 held-out payments | VERIFIED |
| Every edge Layer 3 asserted on held-out was correct | VERIFIED, per-rule table (55 edges across four rule combinations, all 100%) |
| Ablation: `narration_opaque` and `unexplained_deduction` each cost about 11 points, nothing else clears the noise floor | VERIFIED, ablation table, 8 seeds |
| Three-layer matcher, nine Layer 2 rules, tolerances measured on dev | VERIFIED in prose and code |
| Held-out guard test, config-hash manifest, frozen replayed transcript | VERIFIED, `tests/test_holdout_guard.py` |

### CONFLICT — the README contradicts itself about Layer 3

| Location | Says |
|---|---|
| Status line, Gemini paragraph, generated results and cost tables | Layer 3 **was** recorded live on `gemini-3.6-flash`, asserts edges, and appears in the per-rule table |
| Limitations bullet | "Layer 3 has not been run live… **every figure above is Layers 1–2 only**" |

The limitations bullet is **stale**, describing the state before the Gemini transcript was
recorded. The generated block is authoritative and is what the site uses. **Pranav should delete
or rewrite that bullet**, because a judge reading top to bottom hits a direct contradiction of the
headline status.

### Figures deliberately not used

Two intro-prose numbers disagree with the generated tables and were omitted rather than repeated:
"Layer 3 asserted 51 links" (the per-rule table sums to 55) and "the LLM declined 11 of 18 prompts"
(the exception table records 6 `llm_declined` payments, a different unit). The defect-class count
also appears as both 14 and 17 in different parts of the README, so no count is stated on the site.

---

## Other archive entries

| Project | Facts | Attribution |
|---|---|---|
| TF-IDF patent search | Single `app1.py`, scikit-learn + Streamlit, TF-IDF with cosine similarity, built during the Eiger Tech internship | Pranav solo, 4 commits |
| NoiseAI | ARIMA + RandomForest noise forecasting, librosa audio classification, TensorFlow, React Native + Flask | Pranav 2 commits, Shashaank 2 — team project |
| CounselAI | Voice mental-health assistant on the Voila voice-language model, Next.js | **Pranav 2 of 366 commits.** Anish Peddi wrote 354. Listed last and minimal, explicitly as a team project. Its "195 ms latency" figure comes from the Voila paper, not from measurement, and is **not repeated.** |
| DSA / LeetCode | `DSA-Leetcode` (Java) plus two NeetCode submission repos | Pranav solo |

---

## Awards

| Award | Source | Status |
|---|---|---|
| Grand Finalist, Meta AI Hackathon 2026, top 2,000 of 72,000+ developers | resume | SOURCED, screenshot pending. Repo description independently corroborates a "Meta + PyTorch + HuggingFace Hackathon". |
| Ranked 8th of 380 teams, Thrust Tech Expo 2026, IIT Hyderabad | resume | SOURCED, screenshot pending |
| INSPIRE Award, Dept. of Science & Technology, Govt. of India — Arduino + GSM/GPS crash detection | resume | SOURCED, no artefact on disk |

No award is stated more strongly than the resume states it. None is decorated with invented detail.

---

## Open items for Pranav

Resolved on 2026-08-16: AgentDebuggerEnv attribution (equal contribution), JoyVerse pilot status
(live, README stale), JoyVerse naming (JoyVerse throughout), archive lineup, resume file, and
media permissions.

Still outstanding:

1. **The resume itself contradicts the repo in two places.** It says Qwen2.5-Coder-**7B** where the
   published run is **3B**, and it claims a **~2.5x total-reward improvement within 250 training
   steps** that appears nowhere in the repository. The site uses 3B and omits the 2.5x. **The resume
   should be corrected**, since it is the document most likely to be read alongside the repo.
2. **Orbital Guardian is described as AI on the resume.** The backend has no ML dependency of any
   kind. The deployed site already calls itself "physics-driven", which is accurate. The resume
   line should match.
3. **IntelliInspect architecture** — the live site says Swin Transformer, the resume says ViT. The
   site follows the live product. Confirm which is right and align the resume.
4. **IntelliInspect figures** — the 90% accuracy, the 2,000+ synthetic images and the 320-vs-120
   imbalance are resume-only and marked "from my records" on the site. If a notebook or run log
   exists, they can be stated more strongly.
5. **Award evidence** — four placeholder images are in `public/assets/evidence/`. Replace them
   using the same filenames. See the README there.
6. **JoyVerse product screenshots** — only the sign-in screen is public. Demo credentials would
   allow capturing the games and the therapist dashboard, which is the more interesting half.
