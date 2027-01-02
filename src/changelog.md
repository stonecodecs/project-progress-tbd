---
layout: base.njk
title: Changelog
order: 20
tags: [tab]
eyebrow: Research log
description: A record of changes to the draft, experimental protocol, and published evidence.
---

<ol class="timeline">
  <li>
    <p class="eyebrow"><time datetime="2027-01-01">January 1, 2026</time></p>
    <h2>Literature Review 2 + IsaacSim scene building</h2>
    <p>Deeper dives into most relevant papers: Same physics, Different look and Phys2Real. Ported IsaacSim T-block and hammer tasks from Phys2Real for our rollouts. Spending time learning IsaacSim and how to integrate it into the model. Possible to re-implement baseline papers (no checkpoints, some no available code), but may take some time. Considering using the LeRobot 2D PushT for quick baseline and hypothesis testing and experimentation while fully setting up the official IsaacSim environment.</p>
  </li>
  <li>
    <p class="eyebrow"><time datetime="2026-12-31">December 31, 2026</time></p>
    <h2>Literature Review 1</h2>
    <p>Discovered a few papers related to physical identity, exploration, adaptation, learned dynamics, and then graph-based scene representation for robot manipulation. Since VIP-Bench and AP-SysID are not publically available, plan on using IsaacSim to setup manipulation environment.</p>
  </li>
  <li>
    <p class="eyebrow"><time datetime="2026-12-30">December 30, 2026</time></p>
    <h2>(PLAN TODO) New page on updated idea</h2>
    <p>Mass density field and physically-aware scene graphs for relational interaction between scene and policy. Will continue updating site main page with literature review, environment setup, initial experimentation of baselines (possible re-implement), new method formalization & figures, and main planned experiments and ablations to run.</p>
  </li>
  <li>
    <p class="eyebrow"><time datetime="2026-12-29">December 29, 2026</time></p>
    <h2>Ported GraphWAM explicit memory notes.</h2>
    <p>Added problem statement, motivations for better memory structures for long-horizon problems, and most relevant prior works.</p>
  </li>
</ol>
