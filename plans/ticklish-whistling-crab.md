# Plan: Project Detail Pages — All Projects

## Context

The portfolio already has routing (`/project/:id`), a `ProjectPage` component with nav/hero/footer, and a full case study for GrubGo (id=1). However, **all project cards currently bypass the internal route and open Behance externally** because of a `behanceUrl` check in the click handlers. The goal is to make every card navigate to its own internal detail page, with the Behance link demoted to a secondary CTA inside the page itself. The user will supply content for each project one by one; this plan establishes the infrastructure and the repeatable pattern.

---

## What Already Exists (do not rebuild)

- `BrowserRouter` + `Routes` + `/project/:id` → `<ProjectPage>` — wired in `App.tsx`
- `ProjectNav`, `ContactSection`, `Footer`, `globalStyles` — in `App.tsx`
- `ProjectPage` — hero (back button, title, meta strip, hero image), "coming soon" placeholder, cross-nav, Contact, Footer
- `GrubGoCaseStudyContent` in `src/app/GrubGoCaseStudy.tsx` — the pattern for every future case study file
- 21 projects in `PROJECTS`, each with `id`, `title`, `subtitle`, `category`, `role`, `year`, `tools`, `behanceUrl`, `image`

---

## Step 1 — Fix card click handlers (`src/app/App.tsx`)

Currently every card has:
```tsx
onClick={() => project.behanceUrl
  ? window.open(project.behanceUrl, "_blank", "noreferrer")
  : navigate(`/project/${project.id}`)
}
```

Change **all three occurrences** to always navigate internally:
```tsx
onClick={() => navigate(`/project/${project.id}`)}
```

**Three locations:**
1. Mobile horizontal scroll strip — `ExpertiseSection` ~line 1048
2. Desktop 3-column grid — `ExpertiseSection` ~line 1088
3. `HeroProjectStack` active-card click — ~line 785 (the `else if (project.behanceUrl)` branch, replace with `navigate(\`/project/\${project.id}\`)`)

`behanceUrl` stays on `PROJECTS` — it is already used as the "View on Behance" CTA inside `ProjectPage`'s placeholder section.

---

## Step 2 — Adding content per project (repeatable pattern)

Each time the user provides content for a project:

1. **Create** `src/app/<ProjectName>CaseStudy.tsx`
2. **Export** `export function <ProjectName>CaseStudyContent() { ... }`
3. **Import images** from `@/imports/<FolderName>/` (Figma-exported assets)
4. **Style** with portfolio tokens (`bg-surf`, `text-ink`, `bg-card-bg`, `bg-card-subtle`) + project accent colour for section labels/headings
5. **Wire up** in `ProjectPage` inside `App.tsx`:

```tsx
// Grows as content is provided:
{project.id === 1 ? <GrubGoCaseStudyContent />
: project.id === 3 ? <RubBankCaseStudyContent />
: project.id === 7 ? <CraftPeedikaCaseStudyContent />
: (
  <section> {/* coming soon placeholder */} </section>
)}
```

---

## Standard case study section template

Include only sections the user provides content for:

| Section | Notes |
|---|---|
| Project Overview | Description + stat cards (duration, screens, etc.) + tool badges |
| Design Process | Horizontal step cards (Empathize → Define → Ideate → Design → Prototype → Test) |
| Problem & Solution | Two-column bordered cards |
| Research | Survey insights, respondent stats |
| Personas | Profile cards with goals + frustrations + problem statement |
| Competitive Audit | Comparison table |
| Wireframes / Storyboard | Full-width image(s) |
| Usability Findings | Before/After iteration cards |
| Design System | Colour swatches + typography |
| Final Screens | Horizontal scroll gallery of mockups |
| Accessibility | Checklist |
| Prototype CTA | Behance link as primary action |

Helper components (`SectionLabel`, `SectionHeading`) from `GrubGoCaseStudy.tsx` can be copied into each new file, or extracted into a shared `src/app/caseStudyHelpers.tsx` once three or more case studies exist.

---

## Files to Modify / Create

| File | Change |
|---|---|
| `src/app/App.tsx` | Remove `behanceUrl` check from 3 onClick handlers → always `navigate(\`/project/\${project.id}\`)` |
| `src/app/<ProjectName>CaseStudy.tsx` | New file per project as user provides content |
| `src/app/App.tsx` — `ProjectPage` | Add `project.id === N` branch per new case study |

---

## Verification

1. Clicking any project card navigates to `/project/{id}` — no external Behance tab opens
2. Browser back button returns to the portfolio homepage
3. GrubGo (id=1) still renders its full case study
4. All other projects show the "coming soon" placeholder with Behance as a secondary CTA
5. Cross-navigation (same-category + other disciplines) cards navigate correctly
6. Nav logo and "Works" link return to `/`
7. Mobile and desktop layouts work correctly
