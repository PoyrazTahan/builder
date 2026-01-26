# Multi-Agent Architecture

**Version:** 1.0
**Date:** 2026-01-26
**Purpose:** Technical details of how the agent system works

**Read PHILOSOPHY.md first** - this document assumes you understand the mental models.

---

## System Overview

```
┌────────────────────────────────────────────────────────────┐
│                        SMB USER                            │
│  "I want a services page with glassmorphism"              │
└───────────────────────┬────────────────────────────────────┘
                        │
                        ▼
┌────────────────────────────────────────────────────────────┐
│                   ARCHITECT AGENT                          │
│  Role: Translator, Planner, Orchestrator                  │
│  ─────────────────────────────────────────────────────────│
│  Input: User request (natural language)                   │
│  Context: specs/ folder, current git state                │
│  Output: TODO tasks, prompt.md for Implementer Ralph      │
│  ─────────────────────────────────────────────────────────│
│  Workflow:                                                 │
│  1. Parse user request                                    │
│  2. Check specs/ for matching specs                       │
│  3. If no match → spawn Spec Builder Ralph                │
│  4. Ensure no conflicting specs in folder                 │
│  5. Gather content/images from user (or generate)         │
│  6. Write customer-specific details to specs              │
│  7. Create TODO with atomic tasks                         │
│  8. Write prompt.md (what to study, what to do)           │
│  9. Spawn Implementer Ralph #1                            │
│  10. Monitor git log                                       │
│  11. Repeat step 9-10 until TODO complete                 │
│  12. Check with user at milestones                        │
│  ─────────────────────────────────────────────────────────│
│  Powers:                                                   │
│  ✓ Read/edit specs/ (add customer details)               │
│  ✓ Create/update TODO.md                                  │
│  ✓ Write prompt.md                                         │
│  ✓ Spawn Implementer Ralphs (external process)           │
│  ✓ git revert (if stuck)                                  │
│  ✓ Generate images (Flux API)                             │
│  ✗ Never sees code directly                               │
└───────────────────────┬────────────────────────────────────┘
                        │ spawns (external bash loop)
                        ▼
┌────────────────────────────────────────────────────────────┐
│             IMPLEMENTER RALPH #N (Fresh Context)           │
│  Role: Atomic Task Executor                                │
│  Lifespan: ONE task, then dies                            │
│  ─────────────────────────────────────────────────────────│
│  Workflow:                                                 │
│  1. Read TODO.md                                           │
│     → Sees: X completed tasks, Y pending tasks            │
│  2. Pick ONE highest priority pending task                │
│  3. Read specs/README.md (entry point)                     │
│  4. ls specs/ to discover relevant specs                  │
│  5. Read specific specs for this task                     │
│  6. Implement in code                                      │
│  7. Validation:                                            │
│     → bun run typecheck (must pass)                       │
│     → bun run build (must succeed)                        │
│     → Visual check at /dev/[component] (manual)           │
│  8. If ALL pass:                                           │
│     → git commit -m "Task description"                    │
│     → Update TODO.md (mark task complete)                 │
│  9. If ANY fail:                                           │
│     → Add failure note to TODO.md                         │
│     → No commit                                            │
│  10. EXIT (context destroyed)                              │
│  ─────────────────────────────────────────────────────────│
│  Boundaries:                                               │
│  ✓ Read: TODO.md, specs/, src/, all code                  │
│  ✓ Write: src/, TODO.md (completion status)               │
│  ✓ Execute: git commit                                     │
│  ✗ FORBIDDEN: Touch specs/ folder                         │
│  ✗ FORBIDDEN: Survive past one task                       │
│  ─────────────────────────────────────────────────────────│
│  Memory:                                                   │
│  ✓ Git repo state                                          │
│  ✓ TODO.md (what's complete)                              │
│  ✓ Specs (what to build)                                  │
│  ✗ Previous Ralph's thoughts/attempts                     │
│  ✗ Conversation history                                   │
└────────────────────────────────────────────────────────────┘
                        │
                        ▼ (spawns next Ralph)
┌────────────────────────────────────────────────────────────┐
│             IMPLEMENTER RALPH #N+1 (Fresh Context)         │
│  Sees: TODO shows (X+1) completed, (Y-1) pending          │
│  [Repeats same workflow...]                                │
└────────────────────────────────────────────────────────────┘

                     (triggered by Architect when needed)
                                    ↓
┌────────────────────────────────────────────────────────────┐
│              SPEC BUILDER RALPH (On-Demand)                │
│  Role: Generate missing specs                             │
│  ─────────────────────────────────────────────────────────│
│  Trigger: Architect can't find matching spec              │
│  Example: User wants "cyberpunk aesthetic", no spec exists│
│  ─────────────────────────────────────────────────────────│
│  Workflow:                                                 │
│  1. Receive request from Architect: "Create cyberpunk     │
│     aesthetic spec"                                        │
│  2. Search specs/ for similar patterns:                   │
│     → brutalist-design.md                                 │
│     → neon-effects.md                                     │
│     → retro-futurism.md                                   │
│  3. Synthesize generic spec (NO customer details)         │
│  4. Save to spec-shop/ (staging, not specs/)              │
│  5. Note to Template Builder: "cyberpunk-aesthetic.md     │
│     generated, needs review"                              │
│  6. Architect can use immediately if urgent               │
│  7. Poyraz reviews later, approves to specs/              │
│  ─────────────────────────────────────────────────────────│
│  Critical Rule: No customer-specific pollution            │
│  - Bad: "Acme Gaming wants purple neon..."               │
│  - Good: "Cyberpunk uses neon accents, dark bg..."       │
└────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────┐
│          TEMPLATE BUILDER RALPH (Us + Poyraz)             │
│  Role: Build the BASE infrastructure                      │
│  ─────────────────────────────────────────────────────────│
│  Workflow:                                                 │
│  1. Review spec-shop/ for new generated specs             │
│  2. Approve/edit/reject specs                             │
│  3. Move approved to specs/                               │
│  4. Build BASE templates iteratively                      │
│  5. Dogfood Implementer Ralph workflow                    │
│  6. Identify friction points                              │
│  7. Refine BASE structure                                 │
│  8. Document patterns                                      │
└────────────────────────────────────────────────────────────┘
```

---

## Data Flow

### File-Based State (How Ralphs Communicate Without Talking)

```
TODO.md
┌─────────────────────────────────────────────────┐
│ ## Completed (6)                                │
│ - [x] Set up tokens - Ralph #1 (commit: a1b2c) │
│ - [x] Add glassmorphism - Ralph #2 (e4f5g6)    │
│ ...                                             │
│                                                 │
│ ## Pending (3)                                  │
│ - [ ] Create services page (Priority: High)    │
│   Study: specs/sections/services-layout.md     │
│   Study: specs/design-systems/glassmorphism.md │
│ - [ ] Add contact form (Priority: Medium)      │
│ - [ ] Footer section (Priority: Low)           │
└─────────────────────────────────────────────────┘
                        ↓
              Ralph #7 reads this
                        ↓
              Sees: 6 done, 3 pending
                        ↓
       Picks: "Create services page" (highest priority)
                        ↓
              Reads specified specs
                        ↓
                   Implements
                        ↓
                  Git commits
                        ↓
              Updates TODO: 7 done, 2 pending
                        ↓
                      Dies
                        ↓
              Ralph #8 spawns fresh
                        ↓
              Sees: 7 done, 2 pending
                        ↓
                    (Repeats)
```

### Spec Flow

```
User Request: "I want glassmorphism"
           ↓
Architect checks specs/design-systems/
           ↓
   Found: glassmorphism.md
           ↓
Architect adds customer details:
  - Colors: #FF006E, #8338EC
  - Blur: 40px
  - Cards only (not buttons)
           ↓
Writes to TODO:
  - [ ] Apply glassmorphism to cards
    Study: specs/design-systems/glassmorphism.md
           ↓
Implementer Ralph reads spec
           ↓
Implements glass effect
           ↓
Commits
```

```
User Request: "I want cyberpunk aesthetic"
           ↓
Architect checks specs/design-systems/
           ↓
   NOT Found: cyberpunk-aesthetic.md
           ↓
Architect spawns Spec Builder Ralph
           ↓
Spec Builder reads:
  - brutalist-design.md
  - neon-effects.md
  - retro-futurism.md
           ↓
Generates: spec-shop/cyberpunk-aesthetic.md
           ↓
Architect uses immediately (if urgent)
           ↓
Poyraz reviews later, approves to specs/
           ↓
Future clients can use cyberpunk spec
```

---

## File Structure (Detailed)

```
/builder
├── PHILOSOPHY.md              # Read first (guiding principles)
├── ARCHITECTURE.md            # This file (system details)
├── DECISIONS.md               # Decision log (what & why)
├── REQUIREMENTS.md            # What we're building
│
├── specs/                     # ← Implementer Ralph reads from here
│   ├── README.md              # Entry point (Ralph starts here)
│   │                          # Lists all available specs
│   │
│   ├── design-systems/        # Aesthetic/design approaches
│   │   ├── brutalist-design.md
│   │   ├── glassmorphism.md
│   │   ├── minimalism.md
│   │   ├── neon-effects.md
│   │   └── ...
│   │
│   ├── sections/              # Page sections (hero, features, etc.)
│   │   ├── hero-centered.md
│   │   ├── hero-split.md
│   │   ├── features-grid.md
│   │   ├── services-layout.md
│   │   ├── contact-form.md
│   │   ├── testimonials.md
│   │   ├── cta-section.md
│   │   └── footer.md
│   │
│   ├── components/            # Individual components
│   │   ├── button.md
│   │   ├── card.md
│   │   ├── form.md
│   │   ├── nav.md
│   │   └── ...
│   │
│   └── integrations/          # Third-party integrations
│       ├── stripe-payment.md
│       ├── mailchimp.md
│       ├── google-analytics.md
│       └── ...
│
├── spec-shop/                 # ← Spec Builder Ralph writes here
│   ├── cyberpunk-aesthetic.md # Generated, awaiting review
│   ├── art-deco-design.md     # Generated, awaiting review
│   └── ...                    # Poyraz reviews, approves to specs/
│
├── TODO.md                    # ← All Ralphs read/update
│   # Format:
│   # ## Completed (N)
│   # - [x] Task - Ralph #X (commit: hash)
│   #
│   # ## Pending (M)
│   # - [ ] Task (Priority: High/Medium/Low)
│   #   Study: spec1.md
│   #   Study: spec2.md
│   #
│   # ## Failed/Blocked
│   # - [-] Task - reason for failure
│   #
│   # ## Notes
│   # - Learnings, issues discovered, etc.
│
├── prompt.md                  # ← Architect writes, Implementer Ralph reads
│   # Format:
│   # study specs/README.md
│   # study specs/sections/services-layout.md
│   # study specs/design-systems/glassmorphism.md
│   # task: Apply glassmorphism to services cards
│   # verify: Visual check at /dev/services
│   # commit if passing
│
└── base/                      # ← The BASE project
    ├── package.json
    ├── vite.config.ts
    ├── tsconfig.json
    │
    ├── src/
    │   ├── routes/            # TanStack Router (file-based)
    │   │   ├── __root.tsx     # Root layout
    │   │   ├── index.tsx      # Home page (production)
    │   │   ├── about.tsx      # About page (production)
    │   │   ├── services.tsx   # Services page (production)
    │   │   │
    │   │   └── dev/           # ← ISOLATION ROUTES
    │   │       ├── hero.tsx       # Preview hero only
    │   │       ├── features.tsx   # Preview features only
    │   │       ├── services.tsx   # Preview services only
    │   │       ├── button.tsx     # Preview button states
    │   │       ├── card.tsx       # Preview card variants
    │   │       └── ...            # One route per component/section
    │   │
    │   ├── components/
    │   │   ├── ui/            # Base components (Shadcn UI)
    │   │   │   ├── button.tsx
    │   │   │   ├── card.tsx
    │   │   │   ├── input.tsx
    │   │   │   └── ...        # Never modified by Implementer Ralph
    │   │   │
    │   │   └── sections/      # Built templates
    │   │       ├── HeroCentered.tsx
    │   │       ├── HeroSplit.tsx
    │   │       ├── FeaturesGrid.tsx
    │   │       ├── ContactForm.tsx
    │   │       └── ...        # Implementer Ralph composes these
    │   │
    │   ├── styles/
    │   │   └── tokens.css     # ← Design tokens (CSS variables)
    │   │                      # Implementer Ralph edits values here
    │   │
    │   └── lang/              # ← i18n content
    │       ├── en.json        # English (default)
    │       ├── fr.json        # French (when needed)
    │       └── es.json        # Spanish (when needed)
    │
    ├── templates/             # Template library (Shadcn-style)
    │   ├── sections/
    │   │   ├── HeroCentered.tsx    # Copy to src/components/sections/
    │   │   ├── HeroSplit.tsx
    │   │   └── ...
    │   └── components/
    │       ├── Button.tsx
    │       └── ...
    │
    └── scripts/
        └── add-section.sh     # Copy template to project
                               # Usage: ./scripts/add-section.sh hero-split
```

---

## Implementer Ralph Spawning Mechanism

### External Bash Loop (Correct)

```bash
#!/bin/bash
# run-implementer-ralph.sh

while true; do
  # Fresh process each iteration
  cat prompt.md | claude-code

  # Check if TODO complete
  if grep -q "## Pending (0)" TODO.md; then
    echo "All tasks complete!"
    break
  fi

  # Small delay to prevent thrashing
  sleep 2
done
```

**Why external loop?**
- Each `claude-code` invocation is fresh process
- Context fully destroyed between iterations
- No context accumulation
- No compaction needed
- Consistent quality

**Why NOT internal loop?**
- If loop runs inside Claude Code session:
  - Context accumulates
  - Hits 150k limit eventually
  - Auto-compaction kicks in
  - Loses benefits of fresh context

### Architect's Control

```bash
# Architect spawns Ralph:
./run-implementer-ralph.sh &

# Monitors git log:
git log --oneline -5

# If stuck, kills and reverts:
killall claude-code
git revert HEAD
```

---

## Validation Gates

### Every Implementer Ralph Must Pass:

1. **Type Checking**
   ```bash
   bun run typecheck
   ```
   - Must have zero errors
   - Catches type mismatches, missing imports
   - TanStack Router type errors (invalid routes)

2. **Build Success**
   ```bash
   bun run build
   ```
   - Must compile without errors
   - Ensures production-ready code

3. **Visual Verification**
   - Navigate to `/dev/[component]`
   - Manual check (for now)
   - Future: Screenshot comparison

### Only If All Pass:
```bash
git commit -m "Add glassmorphism to services cards"
# Update TODO.md
# Exit
```

### If Any Fail:
```markdown
# TODO.md
## Failed/Blocked
- [-] Apply glassmorphism to services cards
  Reason: TypeScript error - missing blur property
  Next: Fix type definition in tokens.css
```

No commit. Exit. Next Ralph will see this and address.

---

## Isolation Route Pattern

### Why Isolation?

**Problem:** Full page has too much context
- Hero section + Features + Testimonials + Footer
- Hard to give specific feedback
- Ralph might break unrelated sections

**Solution:** Work on ONE thing at a time

```tsx
// routes/dev/hero.tsx
import { HeroSection } from '@/components/sections/HeroSection'
import { content } from '@/lang/en.json'

export default function DevHero() {
  return (
    <div className="preview-container">
      <HeroSection {...content.hero} />
    </div>
  )
}
```

**Benefits:**
- User sees ONLY hero section
- Clear feedback: "hero is good" or "hero needs fixing"
- Ralph has minimal context
- Atomic commits: one section per commit

### When to Use Isolation

**Default:** Build inline (assume good defaults)
- Example: "Add modern reveal animation" → apply to all sections

**Isolate when:**
- User says: "I don't like the buttons" → `/dev/button`
- User says: "Hero has a bug" → `/dev/hero`
- Iterating on specific animations/effects
- Testing hover states

**Rule:** Don't isolate preemptively. Isolate when focus needed.

---

## Spec Structure (Template)

### Generic Spec (In Library)

```markdown
# Glassmorphism Design System

**Status:** Approved
**Category:** Design Systems
**Tags:** aesthetic, glass, blur, transparency

---

## Overview

Glassmorphism creates a frosted glass effect using transparency,
backdrop blur, and subtle borders.

## Principles

- Semi-transparent backgrounds (10-20% opacity)
- Backdrop blur for frosted effect
- Subtle border (1px, low opacity)
- Works on both dark and light backgrounds
- High contrast text for readability

## Visual Characteristics

- **Background:** `rgba(255, 255, 255, 0.1)` to `0.2`
- **Blur:** `backdrop-filter: blur(10px)` to `blur(20px)`
- **Border:** `1px solid rgba(255, 255, 255, 0.18)`
- **Shadow:** Soft, subtle (optional)

## Usage Guidelines

- Best for: Cards, modals, overlays
- Avoid: Full-page backgrounds (readability issues)
- Ensure: Content behind glass has enough contrast
- Test: Dark and light backgrounds

## Accessibility

- Ensure text contrast meets WCAG AA (4.5:1 minimum)
- Test with screen readers (semantic HTML)
- Keyboard navigation should work normally

## Implementation Notes

- CSS `backdrop-filter` requires modern browser
- Fallback: Solid background with lower opacity
- Performance: Use sparingly (GPU-intensive)

## Examples

[Include code examples, screenshots]
```

### Customer-Specific Spec (Architect Adds)

```markdown
# Glassmorphism Design System

[... generic section above ...]

---

## Customer Specifications (Acme Gaming)

### Scope
- Apply to: Service cards, pricing cards
- Do NOT apply to: Buttons, nav bar

### Colors
- Background base: `rgba(255, 0, 110, 0.15)` (brand pink at 15%)
- Secondary: `rgba(131, 56, 236, 0.15)` (brand purple at 15%)
- Border: `1px solid rgba(255, 255, 255, 0.2)`

### Blur Intensity
- Cards: `backdrop-filter: blur(40px)` (stronger than default)
- Reason: User wants "heavy frosted" look

### Background
- Neon clouds running behind cards (see specs/design-systems/neon-effects.md)
- Clouds should be visible through glass

### Test At
- `/dev/services` - Services page preview
- Light and dark modes
- Mobile (blur may be reduced for performance)
```

**Architect never generates generic section. Only adds customer details.**

---

## Git Workflow

### Commit Pattern

```bash
# Each Ralph makes ONE atomic commit
git commit -m "Add glassmorphism to services cards"

# Commit message format:
# - Imperative mood ("Add", "Fix", "Update")
# - Specific (not "Update styles")
# - References task from TODO if helpful
```

### Commit Frequency

- One commit per task
- One task per Ralph
- Ralph commits only if validation passes

### History Example

```
abc123 - Add footer section (Ralph #8)
def456 - Add contact form (Ralph #7)
ghi789 - Create services page layout (Ralph #6)
jkl012 - Add glassmorphism to cards (Ralph #5)
mno345 - Implement neon background (Ralph #4)
pqr678 - Create hero section (Ralph #3)
stu901 - Implement brutalist design tokens (Ralph #2)
vwx234 - Set up design token system (Ralph #1)
```

Clean, linear, atomic.

### Architect's Revert Power

If Ralph makes bad commit:
```bash
git revert abc123
# Or if last commit:
git reset --hard HEAD~1

# Update TODO:
# ## Failed/Blocked
# - [-] Task name - reason for revert
```

---

## Communication Boundaries

### Who Sees What

| Agent | TODO.md | specs/ | Code | Git | prompt.md |
|-------|---------|--------|------|-----|-----------|
| **Architect** | ✅ Write | ✅ Edit | ❌ No | ✅ Read log | ✅ Write |
| **Implementer Ralph** | ✅ Read/Update | ✅ Read | ✅ Full | ✅ Commit | ✅ Read |
| **Spec Builder** | ❌ No | ✅ Write (spec-shop) | ❌ No | ❌ No | ❌ No |
| **Template Builder** | ✅ Full | ✅ Full | ✅ Full | ✅ Full | ✅ Full |

### Forbidden Interactions

❌ Implementer Ralph → specs/ (can read, cannot edit)
❌ Architect → src/ (never sees code directly)
❌ Spec Builder → specs/ (writes to spec-shop only)
❌ Ralphs → Each other (no cross-talk, no shared memory)

---

## Scaling Considerations

### Multiple Projects

**Current:** One BASE, many client copies
```
/clients
├── acme-gaming/     (copy of base/)
├── blue-widgets/    (copy of base/)
└── red-services/    (copy of base/)
```

**Each client project:**
- Separate git repo
- Separate Implementer Ralph loops
- Share spec library (or copy?)

**Question for later:** How to propagate BASE updates to existing clients?

### Spec Library Growth

**As library grows:**
- specs/README.md becomes more important (catalog)
- Categorization helps (design-systems/, sections/, components/)
- Search becomes necessary (grep, tags?)

**Management:**
- Template Builder reviews spec-shop/ regularly
- Approve useful specs to library
- Reject customer-specific or low-quality specs

---

## Error Handling

### When Implementer Ralph Fails

**Scenario:** Ralph can't complete task

**Ralph's response:**
```markdown
# TODO.md
## Failed/Blocked
- [-] Apply glassmorphism to services cards
  Reason: Services section doesn't exist yet. Need to create it first.
  Next: Create services page layout, then apply glassmorphism.
```

**Architect sees this:**
- Adjusts TODO order (create services page before applying glassmorphism)
- Spawns new Ralph with corrected task

### When Spec Is Unclear

**Scenario:** Spec doesn't provide enough detail

**Ralph's response:**
```markdown
# TODO.md
## Failed/Blocked
- [-] Implement cyberpunk aesthetic
  Reason: spec/design-systems/cyberpunk-aesthetic.md doesn't specify
         color values. Generic principles only.
  Next: Architect needs to add customer color values to spec.
```

**Architect sees this:**
- Adds customer details to spec
- Spawns new Ralph

### When Build Breaks

**Scenario:** Ralph's code doesn't compile

**Ralph's response:**
```markdown
# TODO.md
## Failed/Blocked
- [-] Add neon background effect
  Reason: TypeScript error - Property 'blur' does not exist on type 'CSSProperties'
  Next: Fix type definition or use inline styles
```

**Architect sees this:**
- Decides: revert commit? Try again? Adjust approach?
- Updates prompt.md with specific instructions
- Spawns new Ralph

---

## Success Metrics

### For Template Builder (Now)

- ✅ BASE project compiles and runs
- ✅ Isolation routes work (`/dev/hero`, etc.)
- ✅ First template successfully built using Implementer Ralph workflow
- ✅ Documentation is comprehensive
- ✅ Spec library has 5-10 initial specs

### For Implementer Ralph (Future)

- ✅ >90% of tasks complete on first try (low failure rate)
- ✅ Average task completion < 10 minutes
- ✅ No context pollution (fresh every time)
- ✅ Git history is clean (atomic commits)

### For Architect (Future)

- ✅ User requests → TODO tasks without confusion
- ✅ Spec selection is accurate
- ✅ Minimal back-and-forth with user
- ✅ Can handle vague requests

---

**Last updated:** 2026-01-26
**Next review:** After first template built (validate architecture)
