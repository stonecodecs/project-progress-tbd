---
layout: base.njk
title: Relational Density Fields for Visually Indistinguishable Mass Distributed Objects using Physically Grounded Scene Graphs
tabLabel: Main
order: 10
tags: [tab]
eyebrow: Current Project
description: 
---

<nav class="section-nav" aria-label="On this page">
  <a href="#motivations">Motivations</a>
  <a href="#prior-work">Prior work</a>
  <a href="#method">Method proposal</a>
  <a href="#datasets">Datasets</a>
  <a href="#benchmarks">Benchmarks</a>
  <a href="#experiments">Experiments</a>
  <a href="#ablations">Ablations</a>
</nav>

<h2 id="motivations"><span>01</span> Motivations</h2>
(WIP)
Robotic visuomotor policies and vision-language models (VLMs) have become increasingly impressive when predicting physical parameters of objects of differing texture, shape, and material. However, estimates from VLMs only provide an initial estimate of parameters with on over-reliance on visual sensors only. For more 'deceptive' objects, appearance, shape, and material can be virtually indistinguishable from each other through an RGB-D sensor alone. To identify the true physical behaviors of the object, we must inspect the object with the robot and correct physical priors through analyzing new observations during inspection.

<h2 id="prior-work"><span>02</span> Prior work</h2>
TODO.
<b>AP-SysID (Chen et al. 2026)</b> introduces the main problem statement of the varying physics of visually identical objects based on physical parameters such as friction and center of mass. They improve performance and integrate robot-object interaction feedback on a T-block move-to-goal task by regressing physical parameters via lightweight MLP and projecting onto a feasible assembly domain (to correct the unconstrained MLP outputs to the feasible domain) to model the object's physics for more accurate robot manipulation.

<h2 id="method"><span>03</span> Method proposal</h2>
TODO.

<h2 id="datasets"><span>04</span> Datasets</h2>
TODO.

<h2 id="benchmarks"><span>05</span> Benchmarks</h2>
TODO. 

<h2 id="experiments"><span>06</span> Experiments</h2>
TODO.

<h2 id="ablations"><span>07</span> Ablations</h2>
TODO.
