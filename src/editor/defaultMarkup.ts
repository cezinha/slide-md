export const DEFAULT_MARKUP = `# Slide Editor with Presentation Mode

Click the "Present" button or go fullscreen to focus only on the content.

{layout: center, background: primary}

---

## Keyboard Navigation

- Right arrow or space → next slide
- Left arrow → previous slide
- Esc → exit presentation mode
- Home / End → first / last slide

---

## Smart Overlay

- Move the mouse to reveal the controls
- They hide after a few seconds of inactivity
- Click the right half of the screen to advance
- Click the left half to go back

---

## Ready to Present

Try it now by clicking "Present" in the editor!

{layout: center}

---

# 3 Phase Horizontal Timeline Template

\`\`\`component:timeline
{
  "milestones": [
    { "period": "JAN", "year": "2025", "title": "Your Text Here", "bullets": ["Key Objective: Insert brief statement of the main goal for this phase.", "Major Milestone: Insert brief description of a significant achievement in this phase."] },
    { "period": "FEB", "year": "2025", "title": "Your Text Here", "bullets": ["Key Objective: Insert brief statement of the main goal for this phase.", "Major Milestone: Insert brief description of a significant achievement in this phase."] },
    { "period": "MAR", "year": "2025", "title": "Your Text Here", "bullets": ["Key Objective: Insert brief statement of the main goal for this phase.", "Major Milestone: Insert brief description of a significant achievement in this phase."] },
    { "period": "APR", "year": "2025", "title": "Your Text Here", "bullets": ["Key Objective: Insert brief statement of the main goal for this phase.", "Major Milestone: Insert brief description of a significant achievement in this phase."] },
    { "period": "MAY", "year": "2025", "title": "Your Text Here", "bullets": ["Key Objective: Insert brief statement of the main goal for this phase.", "Major Milestone: Insert brief description of a significant achievement in this phase."] },
    { "period": "JUN", "year": "2025", "title": "Your Text Here", "bullets": ["Key Objective: Insert brief statement of the main goal for this phase.", "Major Milestone: Insert brief description of a significant achievement in this phase."] }
  ],
  "phases": [
    { "label": "Phase 1", "span": 2 },
    { "label": "Phase 2", "span": 2 },
    { "label": "Phase 3", "span": 2 }
  ],
  "gradientColors": ["#6D5BD0", "#2F6FED", "#12B981"]
}
\`\`\`

{variant: light}

---

# Contingency Plan PowerPoint Template

\`\`\`component:columnTable
{
  "columns": [
    { "icon": "alert", "label": "Risk Event", "color": "#3B2E68" },
    { "icon": "rocket", "label": "Response", "color": "#39519E" },
    { "icon": "shuffle", "label": "Contingency Plan", "color": "#1C8AA8" },
    { "icon": "megaphone", "label": "Trigger", "color": "#14A0AC" },
    { "icon": "user", "label": "Responsible", "color": "#3A5170" }
  ],
  "rows": [
    ["Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit."],
    ["Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit."],
    ["Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit."],
    ["Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit.", "Lorem ipsum dolor sit amet, consectetuer adipiscing elit."]
  ]
}
\`\`\`

{variant: light}

---

\`\`\`component:sidebarColumns
{
  "title": "Risks and Recommended Strategy",
  "sidebar": {
    "subtitle": "Main Risks",
    "bullets": [
      "Delay in delivery from key suppliers.",
      "Dependence on a single acquisition channel.",
      "Low team adoption of the new process.",
      "Insufficient budget for the second phase."
    ]
  },
  "content": {
    "subtitle": "Recommended Strategy",
    "text": "To mitigate the risks above, we propose a phased approach with monthly checkpoints and a defined contingency plan for each critical risk.",
    "bullets": [
      "Diversify suppliers by the end of the quarter.",
      "Set up a weekly follow-up committee.",
      "Reserve 15% of the budget as a contingency buffer."
    ]
  }
}
\`\`\`

{variant: light}
`;
