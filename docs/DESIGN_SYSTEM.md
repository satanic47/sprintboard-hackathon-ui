# SprintBoard Design System & UI/UX Audit Notes

## 1. Visual Hierarchy (5-Second Read Test)
- Every screen opens with a clear eyebrow (`Screen X of 3`), a `28px` bold title, a concise 1-line subtitle, and one primary action (`Start New Submission` or `Validate & Save Submission`).

## 2. Spacing & Alignment
- Built on an `8px` base unit (`--space-1: 8px`, `--space-2: 16px`, `--space-3: 24px`, `--space-4: 32px`).
- Cards, toolbars, and form fields align to a `1120px` max-width container.

## 3. Typography
- Page Title: `28px` (`font-weight: 700`, `line-height: 1.2`)
- Section Heading: `20px` (`font-weight: 700`)
- Body Copy: `16px` (`line-height: 1.5`)
- Helper / Error Copy: `14px`

## 4. Accessible Color Tokens (WCAG 2.1 AA/AAA)
- Primary text `#0F172A` on `#FFFFFF` = `17.85 : 1`
- Primary button `#FFFFFF` on `#0F766E` = `5.47 : 1`
- Error text `#B91C1C` on `#FEF2F2` = `6.1 : 1`
- Success text `#166534` on `#ECFDF5` = `6.8 : 1`

## 5. Empty & Error States
- **Overview Empty State:** Explains why no projects are shown and offers **Start New Submission** or **Restore Sample Data**.
- **Overview Sync Error:** Explains the timeout, reassures that local drafts are safe, and offers **Retry Sync**.
- **Form Inline Errors:** Explains *what* failed and *how* to fix it (e.g., exact GitHub URL format or 20-character summary minimum).
