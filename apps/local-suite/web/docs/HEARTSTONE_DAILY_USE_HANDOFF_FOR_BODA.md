# HeartStone Git Daily-Use Handoff For Boda

Date: 2026-06-24
Status: Reviewed working handoff / ready for Boda use
Authoring seat: BodaLantern, using SvoBuilder Packet 01C-R1 review signals

## Purpose

This note gives Boda one calm daily-use map for the new HeartStone Atlas Git source.

It explains:

- where the Git source lives
- what Git is for
- what Git is not for
- how to open and check the project
- what "clean" means
- what to avoid touching
- when to call SvoBuilder
- how this relates to First Breath standalone MVP

## Current Build Source

Current HeartStone Atlas local Git source:

`C:\Users\Boda's Book\Documents\Svobodaverse_Git\HeartStoneAtlas`

Current branch:

`main`

Current known commits:

- Commit 1: `af19c00` - initial curated HeartStone Atlas source import from Packet 01C-R1
- Commit 2: `5957642` - Git-native operating guidance and recovery tools

Current remote status:

- No remote is configured.
- No push has happened.
- No GitHub or cloud publishing has been authorized.

## What This Git Folder Is

This Git folder is the curated local build source for HeartStone Atlas.

It is the place for:

- HeartStone Atlas app/source files
- Git-tracked operational docs
- local run scripts
- health and audit scripts
- recovery guidance
- future carefully authorized HeartStone build changes

This folder is meant to become the reliable local recovery and build base for HeartStone Atlas after verification.

## What This Git Folder Is Not

This Git folder is not:

- a full OneDrive mirror
- the full Svobodaverse canon library
- the First Breath standalone MVP source
- a quarantine folder
- a chat archive vault
- a visual reference reservoir
- a place to drag random files into
- a place to store every old build, duplicate, checkpoint, image, or document

Git is for curated build source.

OneDrive remains the broader pre-Git sanctuary, canon library, governance library, archive, review hub, and human-visible home ground.

## Two-Platform Boundary

This is current TriBodas Build Truth:

- HeartStone Atlas is the reference, atlas, gateway, correspondence, mineral/body/oil/globe platform.
- First Breath standalone MVP remains its own protected ritual engine.
- The First Breath page inside HeartStone may point to, remember, and contextualize First Breath.
- HeartStone does not absorb or replace First Breath standalone unless a future TriBodas decision explicitly changes that.

For now:

- HeartStone Atlas Git work happens in `C:\Users\Boda's Book\Documents\Svobodaverse_Git\HeartStoneAtlas`.
- First Breath standalone R3.3 work must happen only against the true current First Breath standalone files, after a separate packet and authorization.

## Daily Use: Where To Start

Open this folder:

`C:\Users\Boda's Book\Documents\Svobodaverse_Git\HeartStoneAtlas`

Useful files inside that folder:

- `AGENTS.md`
  - Codex/SvoBuilder operating guidance for this Git source.

- `docs\HEARTSTONE_LOCAL_RUNBOOK.md`
  - practical run instructions.

- `docs\HEARTSTONE_RECOVERY_GUIDE.md`
  - recovery and checkpoint guidance.

- `docs\HEARTSTONE_EXECUTION_AUDIT_2026-06-24.md`
  - record of the Packet 01C-R1 execution and verification.

- `OPEN_UNIFIED_FIELD_ATLAS.cmd`
  - preferred daily opener; starts the local server at `http://127.0.0.1:4173/` and opens the browser.

- `START_ATLAS_LOCAL_SERVER.cmd`
  - starts the local server workflow.

- `RUN_ATLAS_HEALTH_CHECK.cmd`
  - runs the HeartStone health check.

- `RUN_CONTENT_AUDIT.cmd`
  - runs the content audit.

- `CREATE_ATLAS_CHECKPOINT.cmd`
  - creates a local checkpoint using the checkpoint script.

## Daily Use: Normal Safe Routine

For simple viewing:

1. Open the HeartStone Git source folder.
2. Use the runbook first.
3. Use the local open/server script that matches the runbook.
4. Do not edit source files unless a build move has been authorized.

For checking health:

1. Run `RUN_ATLAS_HEALTH_CHECK.cmd`.
2. Confirm health results are still clean.
3. Run `RUN_CONTENT_AUDIT.cmd` when content/source integrity needs review.

For recovery preparedness:

1. Run `CREATE_ATLAS_CHECKPOINT.cmd` before meaningful build work.
2. Treat checkpoints as recovery evidence, not canon replacement.
3. Do not overwrite OneDrive checkpoints.

## What "Clean" Means

In Git language, "clean" means:

- tracked files are not modified unexpectedly
- there are no unreviewed staged changes
- there are no accidental source files added outside the approved path
- ignored evidence such as checkpoints or QA screenshots can exist without being part of the commit

The current Git review found:

- 51 tracked entries
- no missing tracked files
- no real tracked content differences after Git-style LF normalization
- `.cmd` files are LF-only
- no remotes
- only local `main`

Line-ending caution:

- SvoBuilder observed that `.gitignore` and two CSV manifest files can appear as CRLF in the working tree while matching their Git blobs after LF normalization.
- This is not a blocker.
- Do not treat that specific line-ending note as corruption by itself.

## Git Command Caution

SvoBuilder's shell did not have `git` available on PATH during review.

Known Codex Git executable used in this environment:

`C:\Users\Boda's Book\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\git\cmd\git.exe`

Until Boda's installed Git path is confirmed, do not assume every shell can simply run:

`git status`

Safer future handoff wording should include either:

- the exact Git executable path Boda should use, or
- a confirmed Windows Git install path, or
- Git Bash / PowerShell instructions after verifying Boda's Git installation.

Codex ownership caution:

- When Codex runs Git against Boda-owned folders, Git may report `dubious ownership`.
- Do not run global `safe.directory` changes casually.
- SvoBuilder can use a temporary read-only `safe.directory` flag during review, or Boda can use Git from Boda's normal Windows account.

## What Not To Do Without TriBodas Approval

Do not do these casually:

- do not push to a remote
- do not create a remote
- do not merge First Breath into HeartStone
- do not import the whole OneDrive canon library into Git
- do not drag old duplicate folders into the Git source
- do not replace current files with older SvoArchitect patch files
- do not delete OneDrive evidence or checkpoints
- do not commit exploratory material without a packet
- do not treat HeartStone as the new home of every Svobodaverse artifact

## When To Call SvoBuilder

Call SvoBuilder when:

- a source edit is proposed
- a build patch is proposed
- the app does not open
- the health check changes
- Git reports modified tracked files
- a checkpoint or recovery question appears
- a commit is being considered
- a branch, remote, push, or GitHub step is being considered
- First Breath standalone and HeartStone boundaries feel unclear

SvoBuilder is Build Truth.

SvoBuilder should protect feasibility, architecture, platform truth, testing, recovery, build-scope integrity, and canon via grounded build truth.

## When To Call BodaLantern

Call BodaLantern when:

- a build move might affect canon
- a source decision might affect ancestry
- wording, labels, scope, or governance needs protection
- a prompt to SvoBuilder or TriLens needs drafting
- a parked item might be accidentally treated as forgotten
- Git source and OneDrive canon boundaries need clarifying

BodaLantern protects canon, continuity, ancestry, language, and scope.

## When To Call Boda

Boda holds final felt YES/NO.

Boda should be asked before:

- any build authorization
- any irreversible action
- any Git push or publication
- any deletion
- any platform merge
- any canon amendment
- any major scope expansion

## Current Recommended Sequence

1. Finalize this daily-use handoff note after SvoBuilder review.
2. Decide whether a copy belongs inside the Git repo docs after review.
3. Confirm Boda's normal Git executable / Git app path.
4. Then regenerate the R3.3 standalone First Breath patch packet against true current First Breath files.

## R3.3 Reminder

Before R3.3 standalone First Breath patch work, gather:

- true current First Breath app root path
- current `src\AppShell.jsx`
- current `src\screens\HomeScreen\HomeScreen.jsx`
- current `src\screens\HomeScreen\HomeScreen.module.css`
- current glow overlay / Ray Day overlay files if any
- screenshot of current broken HomeScreen glow behavior
- screenshot or reference target for desired full-viewport glow
- confirmation whether `HOME_RESTING` is current home state
- explicit authorization to edit standalone First Breath, not HeartStone

R3.3 is a standalone First Breath recovery task, not a HeartStone platform merge.

## Closing Law

Awareness is wide. Action is narrow.

Build the Breath, not the Universe.

Harmony is Never Broken.


