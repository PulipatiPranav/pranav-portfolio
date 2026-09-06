/**
 * Every claim here is traceable to content/SOURCE-OF-TRUTH.md.
 * `provenance` marks how a fact was established, and the site shows it where
 * credibility depends on it. Nothing is stated more strongly than its source.
 */

export type Provenance = 'verified' | 'resume' | 'reported';

export type Fact = {
  value: string;
  label: string;
  provenance?: Provenance;
};

export type Block =
  | { kind: 'prose'; heading?: string; body: string[] }
  | { kind: 'pipeline'; heading: string; note?: string; steps: { name: string; detail: string }[] }
  | { kind: 'table'; heading: string; note?: string; columns: string[]; rows: string[][] }
  | { kind: 'layers'; heading: string; note?: string; layers: { order: string; name: string; detail: string }[] }
  | { kind: 'callout'; heading: string; body: string[] }
  | { kind: 'code'; heading: string; note?: string; language: string; code: string }
  | { kind: 'shot'; src: string; alt: string; caption: string; width?: number; height?: number; narrow?: boolean }
  | {
      kind: 'evidence';
      note?: string;
      items: (
        | { type: 'video'; src: string; poster: string; title: string; caption: string }
        | {
            type: 'image';
            src: string;
            alt: string;
            title: string;
            caption: string;
            width?: number;
            height?: number;
          }
      )[];
    };

export type Project = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  years: string;
  role: string;
  collaborators?: string;
  context?: string;
  stack: string[];
  links: { label: string; href: string; note?: string }[];
  /** Level 1: understood in five seconds. */
  summary: string;
  /** Level 2: why it exists. */
  problem: string[];
  facts: Fact[];
  /** Levels 3 to 5. */
  blocks: Block[];
  limitations: string[];
};

export const projects: Project[] = [
  /* ====================================================================== */
  {
    slug: 'agentdebuggerenv',
    index: '01',
    name: 'AgentDebuggerEnv',
    tagline: 'A reinforcement-learning environment that pays a language model to think before it patches.',
    years: '2026',
    role: 'Built with Shashaank Jain',
    collaborators: 'With Shashaank Jain',
    context: 'Built for the Meta AI Hackathon 2026',
    stack: ['Python', 'PyTorch', 'TRL (GRPO)', 'PEFT / LoRA', 'FastAPI', 'Docker', 'Weights & Biases'],
    links: [
      { label: 'Repository', href: 'https://github.com/PulipatiPranav/AgentDebuggerEnv' },
      { label: 'Training space', href: 'https://huggingface.co/spaces/agentDebugger/AgentDebugger-training-v3', note: 'Hugging Face' },
      { label: 'Preprint', href: '/paper_preprint.pdf', note: 'PDF, 15 pages' },
    ],
    summary:
      'Ask a model to fix a bug and it will hand you something plausible. This environment refuses to run a fix unless the model first says what it thinks is broken, then scores what actually happened in a sandbox.',
    problem: [
      'A language model asked to fix a bug will almost always return a fix. On easy bugs it is usually right. On subtle ones it produces a confident patch that does not address the cause, because nothing in how it was trained rewards it for checking.',
      'That is an incentive problem rather than an intelligence one. Models are trained to complete text, not to reason under a test harness that pushes back. So we built the harness that pushes back.',
    ],
    facts: [
      { value: '90', label: 'hand-checked bugs, three tiers', provenance: 'verified' },
      { value: '7', label: 'reward components', provenance: 'verified' },
      { value: '15', label: 'sandbox escapes refused by test', provenance: 'verified' },
      { value: '0', label: 'third-party deps in the core package', provenance: 'verified' },
    ],
    blocks: [
      {
        kind: 'prose',
        heading: 'The constraint that makes it work',
        body: [
          'A fix is not executed unless it arrives with a hypothesis. That single rule is the hardest constraint in the design and everything else follows from it.',
          'The agent replies in a fixed shape: observation, hypothesis, confidence, action, detail. The response gets parsed, any proposed fix runs against the bug\'s test cases, and a dense reward prices the result. Reasoning is not a preamble the model can skip. It is the thing being paid for.',
        ],
      },
      {
        kind: 'pipeline',
        heading: 'One path to "did this work?"',
        note: 'Two environments share a single core, so the reward function, the graders and the dataset validator can never disagree about what a passing test means.',
        steps: [
          { name: 'Agent', detail: 'Oracle, any OpenAI-compatible model, or the GRPO policy being trained' },
          { name: 'Protocol', detail: 'Parses the structured response into actions and observations' },
          { name: 'Sandbox', detail: 'Static analysis, then kernel limits, then a wall-clock deadline' },
          { name: 'Test runner', detail: 'Executes the candidate against the bug\'s real cases' },
          { name: 'Reward', detail: 'Seven itemised components, floored at −0.5, capped at 1.0' },
          { name: 'Training', detail: 'GRPO with LoRA, scored by the same function the evaluator uses' },
        ],
      },
      {
        kind: 'layers',
        heading: 'Running model-written code is a remote-code-execution problem',
        note: 'Three layers, in the order they take effect.',
        layers: [
          {
            order: '01',
            name: 'Static analysis, before anything spawns',
            detail:
              'The candidate source is parsed and its AST walked for blocked imports, blocked builtins and blocked dunder attributes. The escapes a model actually reaches for, importing os, opening /etc/passwd, calling eval, walking __class__.__subclasses__, are refused without ever running.',
          },
          {
            order: '02',
            name: 'Kernel limits, applied in the child',
            detail:
              'Address space, CPU time, a zero file-write budget, no core dumps. These hold even if the child stops responding to signals. A limit the kernel will not accept is skipped rather than treated as fatal, and the code records where the ceiling genuinely holds so no claim rests on a limit that is not real.',
          },
          {
            order: '03',
            name: 'A wall-clock deadline in the parent',
            detail:
              'Kills the child\'s entire process group, so a fix that spawns threads or grandchildren still dies.',
          },
        ],
      },
      {
        kind: 'callout',
        heading: 'The version that broke everything',
        body: [
          'An early sandbox nullified eval and exec in builtins to block injection. That also broke CPython\'s lazy import machinery, so any not-yet-loaded module failed to import and the two harder tasks became literally unsolvable.',
          'The current sandbox blocks imports by name at the source level instead. A fix that legitimately needs hashlib, threading or super() runs unimpeded. The test suite covers both halves: the named escapes stay refused, and the standard library a real fix needs still works.',
        ],
      },
      {
        kind: 'table',
        heading: 'The reward, itemised',
        note: 'A purely execution-based reward is almost always zero for a weak model, which gives the policy nothing to climb. Decomposing it means a bad answer still gets a gradient.',
        columns: ['Component', 'Max', 'Pays for'],
        rows: [
          ['Format compliance', '0.10', 'Emitting the five required fields'],
          ['Hypothesis quality', '0.20', 'A specific, grounded, calibrated hypothesis'],
          ['Localization', '0.15', 'Naming the function and line that broke'],
          ['Fix quality', '0.35', 'The fix passing the bug\'s test cases'],
          ['Semantic similarity', '0.10', 'Resembling the canonical fix'],
          ['Efficiency', '0.10', 'Solving while turns remain'],
          ['Penalties', '−0.55', 'Giving up, breaking passing tests, malformed output'],
        ],
      },
      {
        kind: 'prose',
        heading: 'Three properties the tests defend',
        body: [
          'A perfect first-turn solve scores exactly 1.0 and the total is floored at −0.5. Those two bounds are what the advertised range means, and a test asserts both.',
          'Fix quality is the largest single lever, and nothing else can substitute for it. In particular, similarity to the reference fix cannot. That closes the obvious reward-hacking route of pasting canonical-looking code that does not run.',
          'Confidence is calibrated, so a confident wrong hypothesis scores below a cautious wrong one.',
        ],
      },
      {
        kind: 'table',
        heading: 'Three tasks, three ways debugging fails',
        note: 'Chosen so a strong general model cannot pass all three by doing the same thing.',
        columns: ['Tier', 'The bug', 'What it measures'],
        rows: [
          [
            'Easy',
            'Off-by-one in binary search. The error output names the symptom precisely.',
            'A floor. An agent that reads a stack trace solves it in one attempt.',
          ],
          [
            'Medium',
            'Four of ten tests fail and every message names authenticate_user, which is correct. The bug is one call down in hash_password, wrapping its hex digest in str(bytes(...)).',
            'Whether the agent traces a symptom to its cause or stops at the frame the error mentions. Blaming only authenticate_user earns nothing.',
          ],
          [
            'Hard',
            'A race condition in a connection counter. All eight tests pass on the buggy code.',
            'Whether the agent knows a green suite is not proof of thread safety. An agent that trusts it scores zero.',
          ],
        ],
      },
      {
        kind: 'callout',
        heading: 'Why the hard task races at all',
        body: [
          'A bare self.count += 1 does not race on CPython 3.12 and later, because the interpreter only checks for a thread switch at calls and backward jumps, never between the load and the store of an in-place add.',
          'The race is real because increment calls a helper to clamp the value, and a thread can be preempted at that call. It is exactly the kind of innocuous helper that hides a race in production. The grader confirms it empirically, hammering the submitted counter from many threads with a reduced GIL switch interval.',
        ],
      },
      {
        kind: 'shot',
        src: '/assets/agentdebugger/cli-episode.png',
        alt: 'Terminal output of the AgentDebuggerEnv CLI solving the race-condition task: the hypothesis, sandbox result of 8 of 8 tests in 34ms, a step reward of +0.50, and a grader score of 1.00.',
        caption:
          'The reference agent on the hard task, run from the CLI. The hypothesis names the read-modify-write, the sandbox reports 8 of 8 in 34ms, and the grader scores the episode. This runs on CPU with no GPU and no API key, which is deliberate: anyone can watch the environment work before believing anything about the training.',
        width: 810,
        height: 682,
      },
      {
        kind: 'prose',
        heading: 'Curriculum, and why GRPO',
        body: [
          'Training on the full bug distribution from step zero collapses the policy onto the single easiest bug type. The curriculum introduces difficulty in stages: tier 1 only until step 150, tiers 1 and 2 until step 350, then all three. The environment samples only from active tiers and the trainer swaps the pool at each boundary.',
          'Every one of the 90 records is checked by execution rather than by hand. The validator runs each reference fix and each buggy implementation through the sandbox, and asserts the fix passes all its cases while the buggy version fails at least one. If that check is green, the reported numbers measure something real.',
          'GRPO rather than PPO for a concrete reason: it scores a group of sampled completions against each other instead of learning a value network, which roughly halves memory per step. That is the difference between training and not training on a 16GB T4.',
        ],
      },
      {
        kind: 'table',
        heading: 'The published run',
        note: 'Qwen2.5-Coder-3B-Instruct, GRPO with LoRA, evaluated across all 90 curriculum bugs. Read the note below before citing any of it.',
        columns: ['Tier', 'Solved', 'Solve rate', 'Mean reward'],
        rows: [
          ['Tier 1', '40 / 40', '100%', '1.00'],
          ['Tier 2', '23 / 30', '76.7%', '0.65'],
          ['Tier 3', '9 / 20', '45%', '0.175'],
          ['Overall', '72 / 90', '80%', ''],
        ],
      },
      {
        kind: 'callout',
        heading: 'What these numbers do not show',
        body: [
          'There is no train and held-out split. The trainer and the evaluator both draw from all 90 bugs, so the solve rate measures how well the policy fit the training set, not whether it learned to debug.',
          'This is stated in the repository too, next to the results themselves. Fixing the split was a precondition for the controlled study rather than part of it, and the study below reports held-out numbers instead.',
        ],
      },
      {
        kind: 'prose',
        heading: 'We ran the experiment, and the answer was no',
        body: [
          'The environment rests on a claim: that paying a model for structured reasoning, on top of paying it for a fix that passes, produces a better debugger. I wrote the research plan that stated that as a falsifiable hypothesis with a null, a metric and an acceptance criterion. Then we ran it, and wrote up what came back.',
          'Three reward configurations, sharing the same model, data, prompts, optimiser, curriculum and evaluation procedure. On 90 held-out bugs the seven-component dense reward solved 45.6%. A plain graded outcome reward with regression penalties solved 48.5%. A paired bootstrap puts the difference between them at −8.5 to +2.6 points, which is no evidence that the dense reward helps at all.',
          'The part worth sitting with is that the dense reward did change the optimisation. It produced far fewer degenerate GRPO groups, the ones where every sampled fix scores the same and there is nothing to learn from. It simply did not convert that into a better policy. Reward resolution inside a group and the usefulness of the resulting gradient turn out to be two different things.',
          'So the practical finding is the opposite of the design: if a code RL system already gets real executable feedback from a decent base model, show that the outcome reward is insufficient before you go and engineer reasoning rewards on top of it.',
        ],
      },
      {
        kind: 'shot',
        src: '/assets/agentdebugger/paper-page1.webp',
        alt: 'First page of the preprint titled "When More Reward Signal Does Not Help: A Controlled Study of Reward Decomposition for GRPO Debugging" by Shashaank Jain and Pranav Pulipati, showing the abstract and a link to the code, dataset, per-bug results and pre-registration.',
        caption:
          'The write-up, under review. Its title is the result. Code, dataset, per-bug results and the pre-registration are linked from the first page, which is the part that makes the negative result checkable rather than just asserted.',
        width: 1200,
        height: 1568,
        narrow: true,
      },
      {
        kind: 'callout',
        heading: 'The bug that was bigger than the finding',
        body: [
          'While measuring all of this, an error in the evaluation harness dropped the observed free-form solve rate from 45.6% to 1.1%. That is a 44.5-point apparent difference, produced entirely by our own tooling, and far larger than any of the reward effects the study set out to measure.',
          'It is in the paper because it is the most useful thing in it. A reward effect of a few points is invisible next to a harness that is quietly broken, and the only reason we could tell them apart is that the evaluation path was itself under test.',
        ],
      },
      {
        kind: 'evidence',
        note: 'Built as Team Endurance at the Meta PyTorch OpenEnv Hackathon, run with Scaler School of Technology in Bangalore, April 2026.',
        items: [
          {
            type: 'image',
            src: '/assets/evidence/meta-hackathon-ranking.jpg',
            alt: 'Finalist card reading "Team Endurance, you have made it to the finale. Out of 31,000+ registered teams, your team has made it to the top 800 finalists." Bangalore, 25 to 26 April.',
            title: 'Top 800 of 31,000+ teams',
            caption:
              'The finalist notification. My resume states this as the top 2,000 of 72,000+ developers, which is the same result counted by people rather than by team.',
            width: 1284,
            height: 1284,
          },
          {
            type: 'image',
            src: '/assets/evidence/meta-hackathon-team.jpg',
            alt: 'Two people seated in front of a banner reading "Welcome to India\'s biggest AI hackathon, Meta PyTorch OpenEnv Hackathon with Scaler School of Technology, Grand Finale".',
            title: 'At the Grand Finale',
            caption: 'Shashaank and me at the venue in Bangalore.',
            width: 1280,
            height: 960,
          },
        ],
      },
    ],
    limitations: [
      'The controlled study is narrow by construction: one model at 3B, one algorithm, a group size of two, single-function and single-turn bugs, and three seeds per arm. Large paired effects are detectable at that scale; effects of a few points are not.',
      'The study tests one particular handcrafted dense reward. It does not show that dense rewards fail in general, only that this decomposition did not improve this task.',
      'The earlier published run reported on this page has no held-out split, so its 80% is a measure of fit. The 45.6% and 48.5% figures from the study are the held-out ones.',
      'The environment operates on isolated functions, not multi-file repositories. Real bugs rarely present this cleanly, and this is the primary limit on real-world transfer.',
      'The sandbox is a workstation-grade defence. It safely runs the code a language model actually produces on a dev machine or CI box. It is not a substitute for a container or a VM when running deliberately adversarial code.',
      'The hard-task grader detects the race by stress testing, so it can demonstrate the presence of a lost update but never its absence in general.',
    ],
  },

  /* ====================================================================== */
  {
    slug: 'joyverse',
    index: '02',
    name: 'JoyVerse',
    tagline:
      'Reading practice for dyslexic children that adapts to the child, and never lets their face leave the browser.',
    years: '2025 to 2026',
    role: 'Full-stack architecture',
    collaborators: 'With Satwik Chittanuri and Shreyas Reddy',
    context: 'Piloting at Unique Intelligence Child Development Centre, Hyderabad',
    stack: ['React 19', 'Vite', 'Node.js / Express 5', 'MongoDB / Mongoose', 'MediaPipe Face Landmarker', 'JWT / RBAC', 'Docker', 'GitHub Actions'],
    links: [
      { label: 'Live site', href: 'https://joyv.it.com' },
      { label: 'Repository', href: 'https://github.com/PulipatiPranav/Joyverse_Pilot' },
    ],
    summary:
      'Twelve games covering the reading skills dyslexia actually affects: phonics, phonological awareness, fluency, sight words, rapid naming, morphology, b/d/p/q reversal and working memory. A difficulty engine reacts to how a child is really doing, and the expression sensing that feeds it runs entirely in the browser, because sending a child\'s face to a server was never going to be acceptable.',
    problem: [
      'Practice software for dyslexia tends to fail in one of two directions. Either it is a fixed difficulty curve that leaves a struggling child stuck on something too hard, or it adapts on accuracy alone and cheerfully keeps pushing a child who has stopped trying.',
      'Therapists also cannot see much. A child practises at home, and what arrives at the next session is a parent\'s summary. We wanted the system to know when a child was frustrated, act on it in the moment, and leave the therapist a record worth reading.',
    ],
    facts: [
      { value: '12', label: 'games across 8 reading-skill domains', provenance: 'verified' },
      { value: '55', label: 'REST endpoints', provenance: 'verified' },
      { value: '20', label: 'Mongoose data models', provenance: 'verified' },
      { value: '0', label: 'video or landmark data leaving the device', provenance: 'verified' },
    ],
    blocks: [
      {
        kind: 'prose',
        heading: 'Sensing without collecting',
        body: [
          'The obvious build is a camera in the browser and a model on a server. We did not do that, and the earlier prototype that did is still in the repository as an abandoned directory: a TFLite emotion model served over Flask.',
          'Everything now runs on-device through MediaPipe Face Landmarker. The browser produces 52 blendshape coefficients per frame, a classifier maps them to a six-class emotion vector, and the raw frames never leave the machine. No video, no landmarks, nothing to breach. Expression sensing is also off by default and opt-in.',
        ],
      },
      {
        kind: 'pipeline',
        heading: 'From a face to a difficulty change',
        note: 'Everything left of the difficulty engine happens in the browser and stays there.',
        steps: [
          { name: 'Camera frame', detail: 'Never transmitted, never stored' },
          { name: '52 blendshapes', detail: 'MediaPipe Face Landmarker, on-device' },
          { name: 'Classifier', detail: 'Six-class emotion probability vector' },
          { name: 'EMA + hysteresis', detail: 'Smoothing and a switching threshold to stop the label flickering' },
          { name: 'Difficulty engine', detail: 'Combines live accuracy with the frustration signal' },
          { name: 'Therapist view', detail: 'Per-skill trends and a recommended next focus' },
        ],
      },
      {
        kind: 'callout',
        heading: 'The flicker problem',
        body: [
          'A per-frame classifier is unusable on its own. Read it raw and the label changes several times a second, so the interface twitches and any signal you derive from it is noise.',
          'Two things fixed it. An exponential moving average smooths the probability vector across frames, and hysteresis means switching away from the current emotion requires more evidence than staying on it. Frames where the tracker loses the face get skipped rather than fed to the classifier as noise.',
        ],
      },
      {
        kind: 'prose',
        heading: 'Two algorithms written from scratch',
        body: [
          'The spaced-repetition scheduler is SM-2, implemented as a pure function and unit tested, deciding when a sight word is due again based on how confidently the child recalled it.',
          'The adaptive difficulty engine takes live accuracy and the frustration signal and decides where to go next. The ordering inside it matters more than the algorithm: it checks whether the child is struggling before it considers whether the child is bored. Protecting a child who is having a bad time takes precedence over optimally challenging one who is not.',
          'Both live in backend/utils as plain functions with no database access, which is what makes them testable at all.',
        ],
      },
      {
        kind: 'callout',
        heading: 'A security library that quietly did nothing',
        body: [
          'The standard NoSQL-injection sanitiser for Express, express-mongo-sanitize v2, is incompatible with Express 5. In Express 5, req.query became a getter, so the middleware could no longer write back the values it had cleaned. It ran, it reported success, and it sanitised nothing.',
          'This is the failure mode that worries me most, because nothing breaks. I wrote a replacement sanitiser that handles the getter correctly. It sits alongside Helmet, a CORS allowlist, body-size limits, and separate rate limiters for login and general traffic.',
        ],
      },
      {
        kind: 'layers',
        heading: 'Who can see what',
        note: 'Three roles, encoded in the JWT and enforced by middleware rather than by the frontend hiding buttons.',
        layers: [
          { order: '01', name: 'requireAuth', detail: 'Verifies the bearer token and attaches the user to the request.' },
          { order: '02', name: 'requireRole', detail: 'Gates a route to child, therapist or superadmin.' },
          { order: '03', name: 'requireOwnData', detail: 'A child may only read their own records. Therapists and admins may read any. This is the guard that matters, and it is applied at the route rather than trusted to the client.' },
        ],
      },
      {
        kind: 'table',
        heading: 'What is actually in there',
        note: 'Counted from the deployed source rather than estimated.',
        columns: ['', 'Count', 'Note'],
        rows: [
          ['REST endpoints', '55', '35 GET, 16 POST, 3 PATCH, 1 DELETE'],
          ['Mongoose models', '20', 'Sessions, content and users'],
          ['Games', '12', 'Across 8 reading-skill domains'],
          ['User roles', '3', 'Child, therapist, superadmin'],
          ['Test suites', '2', 'node:test for backend logic, Vitest for classifier regressions'],
        ],
      },
      {
        kind: 'shot',
        src: '/assets/joyverse/live-landing.webp',
        alt: 'The JoyVerse sign-in screen as deployed, showing the JoyVerse wordmark, username and password fields, and an accessibility settings control.',
        caption:
          'The live sign-in screen at joyv.it.com. The control in the corner opens text size, contrast and motion settings, which sit in front of the login rather than buried in a menu, because a child who needs them needs them before they can read the form.',
        width: 1800,
        height: 1126,
      },
      {
        kind: 'prose',
        heading: 'Accessibility was a constraint, not a pass at the end',
        body: [
          'The OpenDyslexic typeface is a fixed requirement rather than a style choice, so it survived every design revision. Line length is capped around 64 characters because unbounded lines are one of the most documented reading-comfort problems for dyslexic readers: the eye loses the line on the return sweep.',
          'Reduced motion is honoured globally, which matters more here than on most sites. Many neurodivergent and vestibular-sensitive children are made anxious by motion, and the app had been ignoring the setting entirely.',
          'The emotion system also changes intensity and not just colour. When the signal reads frustration, the interface desaturates, lightens and slows its celebratory motion. A frustrated child used to get the same animation energy as a delighted one, which is precisely backwards.',
        ],
      },
      {
        kind: 'evidence',
        note: 'JoyVerse is in a pilot at Unique Intelligence Child Development Centre in Hyderabad, and has been demonstrated three times to NIEPID, with an official demonstration to CDAC facilitated by NIEPID. These assets show a discussion and a visit. They are not a clinical result and are not presented as one.',
        items: [
          {
            type: 'video',
            src: '/assets/evidence/joyverse-testimonial.mp4',
            poster: '/assets/evidence/joyverse-testimonial-poster.jpg',
            title: 'Unique Intelligence Child Development Centre',
            caption:
              'The Director of the centre where JoyVerse is piloting, speaking about it to camera. Forty seconds, no autoplay. The remainder of the original recording shows a child using the app and is deliberately not published here.',
          },
          {
            type: 'image',
            src: '/assets/evidence/niepid-visit.webp',
            alt: 'Seven adults standing in a meeting room in front of a signboard reading National Institute for the Empowerment of Persons with Intellectual Disabilities, Secunderabad.',
            title: 'NIEPID, Secunderabad',
            caption:
              'At the National Institute for the Empowerment of Persons with Intellectual Disabilities, a body under the Ministry of Social Justice and Empowerment. This records a visit and a demonstration, not an endorsement.',
            width: 1400,
            height: 1050,
          },
        ],
      },
    ],
    limitations: [
      'It is practice software and a progress record. It is not a diagnostic tool, and nothing in it should be read as a clinical assessment.',
      'The expression classifier is geometric, working from blendshape coefficients rather than a trained emotion model. It is good enough to drive a difficulty decision and is not a measurement of what a child feels.',
      'The pilot is small and the population is specific. Nothing here has been through a controlled study.',
    ],
  },

  /* ====================================================================== */
  {
    slug: 'intelliinspect',
    index: '03',
    name: 'IntelliInspect',
    tagline: 'Finding defects when almost all your training data is of things that are fine.',
    years: '2025',
    role: 'Built with Shashaank Jain',
    collaborators: 'With Shashaank Jain',
    stack: ['Swin Transformer', 'Diffusion-based augmentation', 'React', 'Flask', 'MongoDB Atlas', 'Docker'],
    links: [{ label: 'Live site', href: 'https://intellispect.vercel.app' }],
    summary:
      'A screw inspection system built around a problem that shows up in every real manufacturing dataset: there are far more good parts than bad ones, so a model can score well by learning to say "fine" every time.',
    problem: [
      'Manufacturing defect data is imbalanced by construction. A production line that mostly works produces mostly good parts, so the defective examples are the rare ones, and they are exactly what you need the model to recognise.',
      'Train naively on that and you get a classifier with a good-looking accuracy number that has quietly learned the majority class. The interesting engineering is upstream of the model, in what you do about the shape of the data.',
    ],
    facts: [
      { value: 'Swin', label: 'transformer backbone', provenance: 'verified' },
      { value: '2,000+', label: 'synthetic defect images generated', provenance: 'resume' },
      { value: '90%', label: 'defect-classification accuracy', provenance: 'resume' },
    ],
    blocks: [
      {
        kind: 'prose',
        heading: 'Generating the minority class',
        body: [
          'Rather than reweighting the loss or oversampling the handful of real defects, the pipeline generates new ones with a diffusion model and trains on the combination of real and synthetic images.',
          'The bet is that a generative model can produce defects that vary in the ways real defects vary, rather than the near-duplicates you get from oversampling. That is a bet worth stating as a bet: without a held-out set of only real defects, synthetic augmentation can flatter itself.',
        ],
      },
      {
        kind: 'pipeline',
        heading: 'The pipeline',
        steps: [
          { name: 'Imbalanced set', detail: 'Many good parts, few defective ones' },
          { name: 'Diffusion augmentation', detail: 'Synthesises additional defect examples' },
          { name: 'Swin Transformer', detail: 'Fine-tuned on real plus synthetic' },
          { name: 'Prediction overlay', detail: 'Shows where on the part the model is reacting' },
          { name: 'Report history', detail: 'Stored per user behind role-based access' },
        ],
      },
      {
        kind: 'shot',
        src: '/assets/intelliinspect/live-landing.webp',
        alt: 'The IntelliInspect landing page as deployed, describing anomaly detection using Swin Transformers and synthetic data, with sections on transformer-based detection, real-time insights and edge or cloud deployment.',
        caption:
          'The deployed application. Its own description names a Swin Transformer, where my resume says Vision Transformer. Swin is a vision transformer variant, so the two are compatible, but they are not the same claim and I have gone with what the running product says.',
        width: 1800,
        height: 1126,
      },
      {
        kind: 'prose',
        heading: 'Showing the operator where, not just what',
        body: [
          'A defect classifier that returns a label and a confidence score is not much use to someone standing at a line. The deployed app renders a prediction overlay on the input image, so the answer is a location on the part rather than a number in a box.',
          'Around that sits the unglamorous half: registration, login, role-based access, and a stored history of past inspections.',
        ],
      },
      {
        kind: 'callout',
        heading: 'What I can and cannot show you here',
        body: [
          'The source for this one is not public, so the case study is built from the deployed application and my own notes rather than from a repository you can read.',
          'The architecture, the diffusion-generated training data, the overlay and the role-based access are all visible in the running app. The accuracy figure and the size of the synthetic set are from my own records and are marked as such. I would rather flag that than present them as though you could check them.',
        ],
      },
    ],
    limitations: [
      'Accuracy on a rebalanced set including synthetic data is not the same as accuracy on real defects in the field, and only the latter matters to a factory.',
      'The system is trained on one part type. Nothing here demonstrates transfer to a different component.',
      'The hosted inference backend sleeps when idle, so a first request after a quiet period is slow.',
    ],
  },
  /* ====================================================================== */
  {
    slug: 'reconciliation-agent',
    index: '04',
    name: 'Reconciliation Agent',
    tagline:
      'Three financial systems that disagree for good reasons, reconciled into matched sets with evidence, and an honest list of what could not be matched.',
    years: '2026',
    role: 'Solo',
    context: 'Razorpay AI Buildathon, Track 04',
    stack: ['Python', 'Decimal arithmetic', 'pydantic', 'Gemini', 'Claude', 'uv', 'Make'],
    links: [
      { label: 'Repository', href: 'https://github.com/PulipatiPranav/razorpay-reconciliation-agent' },
    ],
    summary:
      'A gateway settlement report, a bank statement of bundled credits and an ERP invoice ledger never line up, and mostly not because anything is broken. This ties them together, shows its working for every link it asserts, and refuses to guess on the rest.',
    problem: [
      'One bank credit can cover sixty payments. Tax is withheld mid-flow, refunds land days later, and a payout due on a Friday arrives the following Wednesday because the RBI calendar says so. The three systems disagree for entirely legitimate reasons, which is why matching them on amount and date does not work.',
      'The harder problem is not the matching. It is knowing whether your matcher is any good, because a reconciliation tool that confidently ties the wrong records together silently closes a real discrepancy, and looks identical to one that works.',
    ],
    facts: [
      { value: '46.8%', label: 'the baseline worth beating, held-out', provenance: 'verified' },
      { value: '99.5%', label: 'fully reconciled, held-out', provenance: 'verified' },
      { value: '1', label: 'false match in 220 payments', provenance: 'verified' },
      { value: '600', label: 'payments, 380 dev and 220 held-out', provenance: 'verified' },
    ],
    blocks: [
      {
        kind: 'prose',
        heading: 'Picking a baseline that could actually beat me',
        body: [
          'The brief specifies an amount-and-date baseline. On the bank leg it scores zero, and not because I implemented it badly. One credit bundles between four and sixty payments, so no individual payment amount ever equals a credit. Exact amount matching cannot work there in principle.',
          'Reporting that as the thing I beat would have been a strawman. So the number I hold myself to is an identifier join, matching UTR to the bank statement and order id to the gateway, which is what a competent finance person does first. On held-out data that scores 46.8%. Beating zero proves nothing. Beating 46.8% is a claim worth making.',
        ],
      },
      {
        kind: 'layers',
        heading: 'Three layers, and the model only sees what is left',
        note: 'Each layer passes its residue down. A rule that finds several candidates falls through rather than guessing, and a counterpart can only be claimed once on any layer.',
        layers: [
          {
            order: '01',
            name: 'Exact, deterministic',
            detail:
              'UTR and order id joins, resolved once per settlement batch and propagated to every payment in it. The bank leg is a batch-level question, and asking it sixty times invites the layers to disagree with themselves.',
          },
          {
            order: '02',
            name: 'Fuzzy, with measured tolerances',
            detail:
              'Nine rules in descending order of reliability, first unique candidate wins. Every tolerance came from measuring the dev split rather than guessing: invoice lag at the 99th percentile was 12 days, so the window is 14. The worst batch residual was 5 paise, so the tolerance is 10.',
          },
          {
            order: '03',
            name: 'A language model, on the residue only',
            detail:
              'What reaches it is a batch whose credit carries no usable reference and whose total does not tie. Declining is a first-class answer in the schema, its confidence is capped at 0.85 of whatever it claims so it can never outrank a measured rule, and an id outside the candidate list is treated as a decline rather than trusted.',
          },
        ],
      },
      {
        kind: 'callout',
        heading: 'The corpus was too easy, and that was my fault',
        body: [
          'On the first version of the data, layers one and two alone reached 98.7% and the model inherited a residue of a single record. That looked like success and was actually a data failure: every defect had an exact deterministic inverse, because I had written both the corruption and its cure.',
          'I added three classes with no mechanical inverse, and correlated opaque narrations with unexplained deductions rather than sampling them independently, since both follow from a payout leaving the normal automated path. Modelled independently the genuinely hard case turned up about 4% of the time, too rare to measure anything with. The old corpus and its flattering scores are in git history rather than quietly overwritten.',
        ],
      },
      {
        kind: 'table',
        heading: 'Held-out results',
        note: '220 payments. Fully reconciled means both legs simultaneously correct, counting a correctly empty prediction on an unmatchable payment as correct. False matches are links asserted on payments that have no counterpart at all, which is the number that matters most and the one precision alone hides.',
        columns: ['Matcher', 'Bank recall', 'Invoice precision', 'Fully reconciled', 'False matches'],
        rows: [
          ['amount + date', '0.0%', '86.7%', '0.0%', '0'],
          ['amount only', '0.0%', '100.0%', '1.8%', '0'],
          ['identifier join', '49.1%', '100.0%', '46.8%', '0'],
          ['layered, with the model', '100.0%', '99.5%', '99.5%', '1'],
        ],
      },
      {
        kind: 'shot',
        src: '/assets/reconciliation/audit-headline.webp',
        alt: 'The reconciliation audit report header, showing 99.5% fully reconciled on 219 of 220 payments with a 95% confidence interval of 97 to 100%, bank precision 100%, invoice precision 99.5%, and one false match, above a table of every matching rule with its edges asserted, edges correct and precision.',
        caption:
          'The audit report the run writes. It carries the corpus hash and the commit that produced it, and the rule table is ordered so a rule that fires often and is wrong cannot hide in an average.',
        width: 1700,
        height: 578,
      },
      {
        kind: 'prose',
        heading: 'Measuring the thing that actually hurts',
        body: [
          'Precision and recall are counted over edges rather than payments, because a split settlement legitimately maps one payment to two credits and payment-level scoring would force an all-or-nothing verdict on part of the corpus.',
          'Hallucination gets its own row rather than being folded into precision. Confidently matching a payment that has no counterpart does not just cost a point, it closes a discrepancy that a human needed to see. On held-out, the layered matcher asserted one such link in 220 payments, and every edge the model itself asserted was correct.',
          'Every rate carries a Wilson interval, because 220 payments is small enough that a bare point estimate would overstate what the evaluation supports.',
        ],
      },
      {
        kind: 'table',
        heading: 'Which defects actually cost anything',
        note: 'Each class is switched off in the generator, the corpus regenerated and the matcher re-run, paired per seed and averaged over eight seeds. A per-defect table without this is observational: batch-level defects attach to every payment in their batch, so classes co-occur constantly and correlation says almost nothing. Only two classes clear the noise floor.',
        columns: ['Defect switched off', 'Delta (points)', 'Std. error', 'Beats noise'],
        rows: [
          ['narration_opaque', '+10.97', '2.22', 'yes'],
          ['unexplained_deduction', '+10.97', '2.23', 'yes'],
          ['chargeback_adjustment', '+2.95', '2.20', 'no'],
          ['refund_full', '+2.12', '3.41', 'no'],
          ['split_settlement', '−1.60', '2.50', 'no'],
        ],
      },
      {
        kind: 'prose',
        heading: 'Not tuning on the held-out set, enforced rather than promised',
        body: [
          'A test fails the build if any module outside the evaluation harness references the held-out split by path or name, or if any matcher module touches the filesystem at all. The matching layers take parsed records and return values, which is also what makes them testable as pure functions.',
          'Each split carries a manifest with its seed and a hash of the generator config, so tuning the generator against held-out results changes that hash visibly in git history.',
          'The model transcript is recorded once, before any held-out score is read, and replayed on every run. Replay is keyed on a hash of the model and both prompts, so editing a prompt makes the transcript miss loudly instead of serving a stale answer.',
        ],
      },
      {
        kind: 'prose',
        heading: 'Numbers that cannot go stale',
        body: [
          'The results section of the README is written by the evaluation run, not typed. A separate check fails the build when the committed numbers no longer match what the code produces, so the document cannot drift away from the thing it describes.',
          'Alongside it, a self-contained HTML page renders every asserted match with its inputs, the layer and rule that made the call, the confidence, and the reasoning in plain English, for example that a narration carries a truncated prefix of the full UTR. In evaluation mode it checks each row against ground truth and labels it, because a demo that shows matches without showing which ones are wrong is asking to be taken on trust. CSS and JavaScript are inlined and nothing is fetched, so it opens from a filesystem and survives being emailed.',
        ],
      },
      {
        kind: 'shot',
        src: '/assets/reconciliation/audit-wrong-match.webp',
        alt: 'An expanded row from the audit report showing a payment matched to an invoice, labelled wrong, with a ground truth column reading "expected no counterpart at all", the rule and confidence that produced it, and the three pieces of evidence the rule relied on.',
        caption:
          'The one false match on held-out, expanded. The rule found a single invoice for the right amount inside the fourteen-day window, which was reasonable and still wrong: that payment had no counterpart at all. The report labels it rather than burying it, which is the point of rendering ground truth at all.',
        width: 1700,
        height: 556,
      },
    ],
    limitations: [
      'The data is synthetic. It is modelled on real settlement structure, but no real merchant book was used, and a generator I wrote cannot surprise me the way production data would.',
      'Dev and held-out are one universe split two ways. They share customers and generator parameters, so the held-out score measures generalisation to unseen records, not to an unseen merchant.',
      'Some defect rates were raised above realistic prevalence so they occur often enough to measure. Chargebacks went from 2% to 12% of batches. Prevalence was traded for measurability, deliberately.',
      'The ablation perturbs the whole corpus rather than one defect, since switching a class off changes the random stream. Pairing per seed and averaging over eight seeds shrinks that to roughly two points of standard error, which is why only the two dominant classes clear it.',
      'Tax is modelled as a column on the payment row. Real settlement reports surface it as a separate adjustment entry, which makes reconstructing gross from net slightly easier here than in reality.',
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
