# BuilderFlow

BuilderFlow is a lightweight workflow for AI-assisted software development.

It is designed for solo founder-builders and small projects where the goal is to preserve context, reduce repeated explanations, avoid unnecessary questions, and keep one living spec per feature.

## What it installs

BuilderFlow adds a small set of reusable files to a target repository:

```txt
AGENTS.md
docs/
  CONTEXT.md
  ADR.md
  builderflow/
    decisoes.md
    painel-decisoes.html
.agents/
  skills/
    builderflow/
      SKILL.md
specs/
  artifacts/
    .gitkeep
  .gitkeep
```

If files already exist, the installer preserves them. It appends a BuilderFlow section to `AGENTS.md` when needed and creates missing docs/templates without replacing project-specific content.

## Install into a repository

From a checked-out copy of this project:

```bash
node src/cli.js install --target /path/to/your/repo
```

Or from the target repository:

```bash
node /path/to/builder-flow/src/cli.js install
```

After publishing to npm or using `npx` from GitHub, the intended command is:

```bash
npx builder-flow install
```

## How to use

After installation, tell Codex or another compatible agent:

```txt
Use BuilderFlow para implementar [tarefa].
```

The agent should:

1. Read project context.
2. Classify the task.
3. Decide if questions are needed.
4. Create or update one living spec in `specs/`.
5. Implement when safe.
6. Update the spec during the work.
7. Add ADR entries only for architectural or hard-to-reverse decisions.
8. For frontend-impacting work, run the local app, manually test changed screens, capture screenshots in `specs/artifacts/<spec-slug>/`, stop the server, and record the evidence in the living spec.
9. Finish with validation and a clear next step.

## Project-specific domain skills

BuilderFlow is the process layer. A target repository can still have additional skills for domain rules.

Example:

- `builderflow`: planning, Grill Gate, specs, ADRs, validation, final summary.
- `payments-domain`: payment-specific safety rules.
- `crm-domain`: CRM data model and privacy rules.

Do not create a second planning workflow unless the project explicitly needs one.

## Files

- `templates/agents/skills/builderflow/SKILL.md`: reusable BuilderFlow skill.
- `templates/docs/CONTEXT.md`: generic project context template.
- `templates/docs/ADR.md`: generic ADR file with BuilderFlow adoption ADR.
- `templates/specs/artifacts/.gitkeep`: placeholder for frontend validation screenshots grouped by spec slug.
- `templates/AGENTS.section.md`: section appended to existing `AGENTS.md`.
- `templates/AGENTS.md`: full AGENTS file for repositories that do not have one.
- `src/cli.js`: installer.

## Development

Validate the CLI syntax:

```bash
npm run check
```

Run the installer against the current directory:

```bash
npm run install:local
```
