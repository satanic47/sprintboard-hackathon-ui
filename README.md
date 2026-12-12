# SprintBoard — Hackathon Submission & UI/UX Readiness

A clean, 3-screen hackathon readiness web app built for the **HackIndia UI/UX Skill (`Design a usable hackathon app`)**.

## 3 Working Screens & Flows

1. **Overview (`1. Overview`)**
   - 5-second visual hierarchy with 3 KPI cards, one primary action (**Start New Submission**), and search/status filtering.
   - Interactive **Preview Empty State** and **Simulate Sync Error** controls with clear recovery actions (**Restore Sample Data**, **Retry Sync**).
2. **Submit Project (`2. Submit Project`)**
   - Inline validation for project title, event name, public GitHub URL, optional HTTPS demo URL, and problem summary.
   - Error messages explain *what* is wrong and *how* to fix it instead of only highlighting a red border.
   - Supports **Save as Draft**, **Fill Valid Example**, and **Validate & Save Submission**.
3. **UI/UX Audit (`3. UI/UX Audit`)**
   - Live **WCAG 2.1 Contrast Checker** computing exact contrast ratios (`AA >= 4.5:1`, `AAA >= 7.0:1`) with real-time preview.
   - Interactive **7-Point Hackathon UI Checklist**.

## UI/UX Design Decisions

| Principle | Implementation in SprintBoard |
| :--- | :--- |
| **Visual Hierarchy** | Single primary CTA per screen, clear eyebrow/title/subtitle header, and 3-column KPI summary. |
| **Spacing & Alignment** | 8px spacing scale (`8px`, `16px`, `24px`, `32px`) in `styles.css`. |
| **Readable Type** | `28px` page titles, `20px` section headings, `16px` body text, `1.5` line-height. |
| **Accessible Contrast** | Explicit color tokens (`#0F172A` text on `#FFFFFF` = `17.85:1`, `#0F766E` primary button with white text = `5.4:1`). |
| **Empty & Error States** | Dedicated empty-state, sync-error, and inline form-error components with recovery actions. |
| **Clear UI Copy** | Action-specific buttons (*Start New Submission*, *Validate & Save Submission*, *Retry Sync*). |

## Run Locally

Open `index.html` directly in any browser, or serve locally:

```bash
npx serve .
```

## Run Automated Tests 

```bash
node --test test/logic.test.mjs
```
