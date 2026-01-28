# Agent Loops & Relationships

**Visual guide to how the multi-agent system works**

---

## The Two Loops

### Outer Loop: Template Builder (Now)
We're building the BASE infrastructure. Happens once, then BASE is copied for each client.

### Inner Loop: Implementer Ralph (Future)
Using BASE to build landing pages for SMB clients. Happens many times per client.

---

## Complete System Diagram

```mermaid
flowchart TB
    subgraph OUTER["🔵 OUTER LOOP: Template Builder (Now)"]
        direction TB
        TB[Template Builder Ralph + Poyraz]

        TB -->|builds| BASE[BASE Project]
        TB -->|maintains| SPECS[specs/ library]
        TB -->|reviews| SHOP[spec-shop/]

        SHOP -->|approve| SPECS
        SPECS -.guides.-> TB

        BASE -->|test/refine| TB
    end

    subgraph INNER["🟢 INNER LOOP: Implementer Ralph (Future)"]
        direction TB

        USER[SMB User Request] -->|vague| ARCH[Architect Agent]

        ARCH -->|1. check| SPECS2[specs/]
        SPECS2 -->|spec exists?| ARCH

        ARCH -->|2. if missing| TRIGGER{Spec Exists?}
        TRIGGER -->|No| SB[Spec Builder Ralph]
        TRIGGER -->|Yes| TASKS

        SB -->|read similar| SPECS2
        SB -->|generate generic spec| SHOP2[spec-shop/]
        SHOP2 -.notify.-> TB
        SHOP2 -->|use immediately| ARCH

        ARCH -->|3. create| TASKS[TODO.md tasks]
        ARCH -->|4. write| PROMPT[prompt.md]

        PROMPT -->|spawn| R1[Implementer Ralph #1]
        R1 -->|read| TODO1[TODO.md<br/>5 done, 4 pending]
        R1 -->|read| SPECS2
        R1 -->|implement| CODE1[code]
        CODE1 -->|validate| V1{Pass?}
        V1 -->|Yes| COMMIT1[git commit]
        V1 -->|No| FAIL1[note in TODO]
        COMMIT1 --> DIE1[EXIT/DIE]
        FAIL1 --> DIE1

        DIE1 -->|spawn fresh| R2[Implementer Ralph #2]
        R2 -->|read| TODO2[TODO.md<br/>6 done, 3 pending]
        R2 -->|read| SPECS2
        R2 -->|implement| CODE2[code]
        CODE2 -->|validate| V2{Pass?}
        V2 -->|Yes| COMMIT2[git commit]
        V2 -->|No| FAIL2[note in TODO]
        COMMIT2 --> DIE2[EXIT/DIE]
        FAIL2 --> DIE2

        DIE2 -.repeat.-> R3[Implementer Ralph #3]
        R3 -.continues.-> DONE{TODO<br/>Complete?}

        DONE -->|Yes| DELIVER[Deliver to User]
        DONE -->|No| PROMPT

        ARCH -->|monitors| COMMIT1
        ARCH -->|monitors| COMMIT2
        ARCH -->|can revert| CODE1
    end

    OUTER ==>|produces| BASE2[BASE Copy]
    BASE2 ==>|used by| INNER
    SPECS ==>|guides| SPECS2

    style OUTER fill:#1a237e,stroke:#5c6bc0,color:#fff
    style INNER fill:#1b5e20,stroke:#66bb6a,color:#fff
    style TB fill:#3949ab,color:#fff,stroke:#7986cb
    style ARCH fill:#2e7d32,color:#fff,stroke:#66bb6a
    style R1 fill:#43a047,color:#fff,stroke:#81c784
    style R2 fill:#43a047,color:#fff,stroke:#81c784
    style R3 fill:#43a047,color:#fff,stroke:#81c784
    style SB fill:#f57c00,color:#fff,stroke:#ffb74d
    style SHOP fill:#4e342e,stroke:#a1887f,color:#fff
    style SHOP2 fill:#4e342e,stroke:#a1887f,color:#fff
```

---

## Inner Loop Detailed

```mermaid
sequenceDiagram
    participant U as SMB User
    participant A as Architect Agent
    participant S as specs/
    participant SB as Spec Builder Ralph
    participant SS as spec-shop/
    participant T as TODO.md
    participant R1 as Ralph #1
    participant R2 as Ralph #2
    participant G as Git

    U->>A: "I want cyberpunk aesthetic"
    A->>S: Check for cyberpunk spec
    S-->>A: Not found

    rect rgb(78, 52, 46)
        Note over A,SS: Spec Generation (when needed)
        A->>SB: Generate cyberpunk spec
        SB->>S: Read similar specs
        S-->>SB: brutalist, neon-effects, retro
        SB->>SS: Create cyberpunk-aesthetic.md
        SS-->>A: Spec ready (use immediately)
    end

    A->>T: Create TODO tasks
    A->>R1: Spawn (fresh context)

    rect rgb(27, 94, 32)
        Note over R1,G: Ralph #1 Lifecycle
        R1->>T: Read (5 done, 4 pending)
        R1->>S: Read cyberpunk spec
        R1->>R1: Implement
        R1->>R1: Validate
        R1->>G: git commit
        R1->>T: Update (6 done, 3 pending)
        R1->>R1: EXIT (die)
    end

    A->>R2: Spawn (fresh context)

    rect rgb(27, 94, 32)
        Note over R2,G: Ralph #2 Lifecycle
        R2->>T: Read (6 done, 3 pending)
        R2->>S: Read next spec
        R2->>R2: Implement
        R2->>R2: Validate
        R2->>G: git commit
        R2->>T: Update (7 done, 2 pending)
        R2->>R2: EXIT (die)
    end

    Note over A: Continues until TODO complete...

    A->>U: Check milestone
```

---

## Spec-Shop Trigger Flow

```mermaid
flowchart LR
    START[Architect needs spec] --> CHECK{Exists in<br/>specs/?}

    CHECK -->|Yes| USE[Use existing spec]
    CHECK -->|No| SPAWN[Spawn Spec Builder Ralph]

    SPAWN --> READ[Read similar specs<br/>from specs/]
    READ --> GEN[Generate generic spec<br/>NO customer details]
    GEN --> SAVE[Save to spec-shop/]

    SAVE --> NOTIFY[Notify Template Builder]
    SAVE --> URGENT{Urgent?}

    URGENT -->|Yes| USEDIRECT[Architect uses immediately]
    URGENT -->|No| WAIT[Wait for Poyraz review]

    USEDIRECT --> TASK[Create TODO task]
    USE --> TASK
    WAIT -.later.-> REVIEW[Poyraz reviews]
    REVIEW --> APPROVE{Approve?}
    APPROVE -->|Yes| MOVE[Move to specs/]
    APPROVE -->|No| DELETE[Delete or revise]

    TASK --> RALPH[Implementer Ralph]

    style SAVE fill:#4e342e,stroke:#a1887f,color:#fff
    style USEDIRECT fill:#2e7d32,stroke:#66bb6a,color:#fff
    style APPROVE fill:#1565c0,stroke:#64b5f6,color:#fff
```

---

## File-Based Communication

```mermaid
flowchart TB
    subgraph FILES["📁 Shared State (How Ralphs Don't Talk)"]
        TODO[TODO.md<br/>━━━━━━━<br/>✓ 6 completed<br/>⏳ 3 pending<br/>❌ 0 failed]

        SPECS[specs/<br/>━━━━━━━<br/>PHILOSOPHY.md<br/>glassmorphism.md<br/>hero-centered.md]

        GIT[Git Log<br/>━━━━━━━<br/>abc123: Add glass<br/>def456: Create hero<br/>ghi789: Fix tokens]

        PROMPT[prompt.md<br/>━━━━━━━<br/>study specs/X<br/>task: implement Y<br/>verify: test Z]
    end

    subgraph AGENTS["🤖 Agents (No Direct Communication)"]
        R1[Ralph #1<br/>Fresh Context]
        R2[Ralph #2<br/>Fresh Context]
        R3[Ralph #3<br/>Fresh Context]
    end

    TODO -.read.-> R1
    TODO -.read.-> R2
    TODO -.read.-> R3

    SPECS -.read.-> R1
    SPECS -.read.-> R2
    SPECS -.read.-> R3

    GIT -.state.-> R1
    GIT -.state.-> R2
    GIT -.state.-> R3

    PROMPT -.read.-> R1
    PROMPT -.read.-> R2
    PROMPT -.read.-> R3

    R1 -.write.-> TODO
    R2 -.write.-> TODO
    R3 -.write.-> TODO

    R1 -.commit.-> GIT
    R2 -.commit.-> GIT
    R3 -.commit.-> GIT

    R1 x--x R2
    R2 x--x R3
    R1 x--x R3

    style R1 fill:#43a047,color:#fff,stroke:#81c784
    style R2 fill:#43a047,color:#fff,stroke:#81c784
    style R3 fill:#43a047,color:#fff,stroke:#81c784
```

---

## Agent Boundaries

```mermaid
flowchart TB
    subgraph ARCH["🎯 Architect Agent"]
        AR[Can:<br/>✓ Read/edit specs/<br/>✓ Create TODO<br/>✓ Write prompt.md<br/>✓ Spawn Ralphs<br/>✓ git revert<br/><br/>Cannot:<br/>✗ See code directly]
    end

    subgraph RALPH["⚡ Implementer Ralph"]
        RA[Can:<br/>✓ Read specs/<br/>✓ Read/update TODO<br/>✓ Read/write code<br/>✓ git commit<br/><br/>Cannot:<br/>✗ Edit specs/<br/>✗ Survive past 1 task<br/>✗ Talk to other Ralphs]
    end

    subgraph SPEC["📝 Spec Builder Ralph"]
        SB[Can:<br/>✓ Read specs/<br/>✓ Write to spec-shop/<br/><br/>Cannot:<br/>✗ Write to specs/<br/>✗ See code<br/>✗ See customer details]
    end

    subgraph TEMPLATE["🔨 Template Builder Ralph"]
        TB[Can:<br/>✓ Everything<br/>✓ Review spec-shop/<br/>✓ Approve to specs/<br/>✓ Build BASE<br/>✓ Maintain system]
    end

    ARCH -->|spawns| RALPH
    ARCH -->|triggers| SPEC
    SPEC -->|outputs to| SHOP[spec-shop/]
    SHOP -->|reviewed by| TEMPLATE
    TEMPLATE -->|approves to| SPECS[specs/]
    SPECS -->|guides| ARCH
    SPECS -->|guides| RALPH

    style ARCH fill:#2e7d32,color:#fff,stroke:#66bb6a
    style RALPH fill:#43a047,color:#fff,stroke:#81c784
    style SPEC fill:#f57c00,color:#fff,stroke:#ffb74d
    style TEMPLATE fill:#3949ab,color:#fff,stroke:#7986cb
```

---

## Key Insights

### Fresh Context = No Context Pollution
```
Ralph #1 ────> commit ────> DIE (context destroyed)
                               │
                               └──> Ralph #2 (fresh 0 tokens)
```

Each Ralph is peak intelligence. No memory = no baggage.

### File-Based State = Communication Without Talking
```
Ralph #1 sees: TODO has 5 done, 4 pending
Ralph #1 does: Task, commits, updates TODO
Ralph #1 dies

Ralph #2 sees: TODO has 6 done, 3 pending
(No direct knowledge of Ralph #1's thoughts)
```

### Spec-Shop = Staging Area
```
Architect: "Need cyberpunk spec"
           ↓
Spec Builder: Generates generic spec
           ↓
spec-shop/: Staging (not yet approved)
           ↓
Architect: Uses immediately if urgent
           ↓
Poyraz: Reviews later, approves to specs/
```

Prevents customer pollution of base library.

---

**See PHILOSOPHY.md and ARCHITECTURE.md for detailed explanations.**
