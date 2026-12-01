---
name: create-skill
description: Create or update a reusable `SKILL.md` workflow for packaging and documenting a multi-step task.
user-invocable: true
---

# Create a Skill

## Purpose

This skill helps the user build a reusable `SKILL.md` file that captures a multi-step workflow, decision points, and completion criteria for agent customization.

## When to Use

Use this skill when:
- you need a workspace-scoped skill for a repeatable process
- you want to capture a workflow as a reusable VS Code agent skill
- you need guidance on where to place `SKILL.md` and what content it should include

## What It Produces

- a new `SKILL.md` file under `.github/skills/<skill-name>/`
- a structured workflow with:
  - scope choice
  - decision points
  - step-by-step actions
  - quality checks

## Workflow

1. Review the user request and the conversation for the task’s purpose and intended outcome.
2. Clarify if the workflow is unclear:
   - What exact outcome should the skill produce?
   - Should it be workspace-scoped or user-scoped?
   - Does it need a short checklist or a full multi-step workflow?
3. Choose the correct file location:
   - workspace-specific: `.github/skills/<name>/SKILL.md`
   - user-specific: `{{VSCODE_USER_PROMPTS_FOLDER}}/<name>.prompt.md` or similar
4. Draft the skill content using the template:
   - frontmatter with `name`, `description`, and optional `user-invocable`
   - purpose and when-to-use guidance
   - clear workflow steps
   - decision points and quality checks
5. Save the file and verify:
   - the file exists in the correct path
   - YAML frontmatter is valid
   - the description is meaningful and discoverable

## Decision Points

- If the task applies broadly across the repository, store it in `.github/skills/`.
- If the task is personal or local to the VS Code user, store it in `{{VSCODE_USER_PROMPTS_FOLDER}}/`.
- If the request is a single focused prompt, use a `.prompt.md` instead of a skill.
- If the request needs tool or context restrictions, consider a custom agent instead.

## Completion Criteria

- `SKILL.md` exists in the expected workspace path
- the skill text is actionable and easy to follow
- the frontmatter includes a useful `description`
- the workflow clearly states when and how to use it

## Example Prompts

- "Create a skill for converting SQL schema changes into migration scripts."
- "Generate a skill that guides me through adding a new API endpoint."
- "Help me make a reusable workflow for reviewing pull requests."
