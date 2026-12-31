---
layout: base.njk
title: Archive
order: 30
tags: [tab]
eyebrow: Earlier ideas
description: Older research directions kept here so the main page can stay current.
---

<nav class="section-nav archive-toc" aria-label="Archived ideas">
  <a href="#graphwam">GraphWAM</a>
</nav>

<section class="archive-entry" id="graphwam">
<h2>GraphWAM: Long-Horizon Robot Manipulation in Partially Occluded Scenes using Predictive Scene Graphs</h2>
<p class="archive-entry-lede">Explicit memory augmentation of a World Action Model for long-horizon planning and predictive scene structure via Scene Graphs.</p>

<nav class="section-nav" aria-label="On this archived page">
  <a href="#graphwam-motivations">Motivations</a>
  <!-- <a href="#graphwam-research-question">Question</a> -->
  <a href="#graphwam-prior-work">Prior work</a>
  <a href="#graphwam-method">Method</a>
  <a href="#graphwam-results">Results</a>
</nav>

<h3 id="graphwam-motivations"><span>01</span> Motivations</h3>
Modern robotic policies from imitation-based visuomotor models are largely improving across diverse and complex scenarios. However, most of these improvements are demonstrated over small spatial scales and small single-task time horizons. For long-horizon tasks where spatial scales and necessary time horizons get larger, these policies frequently deteriorate in performance. A key reason for this is partial observability, where a policy may only rely on sensor data and "forget" task-relevant information (a lack of object permanence).

A common solution to this problem is to record relevant task information (text [MEM], Scene Graphs [Qian]) into an explicit data store to call back later when necessary. uses ControlNet to incorporate state information into the model. Qian's Expanding Scene Graph encodes both large-scale spatial and temporal context as input representations to DP and does not learn over spatiotemporal information.

<h3 id="graphwam-prior-work"><span>02</span>Compared to Prior Work</h3>


<b>MEM (Torne and Pertsch et al. 2026)</b> constructs a memory architecture overlaid onto VLA models with two main levels of abstraction: video-based short-term memory compressed via video encoder and text-based long-term memory that captures abstract semantic concepts with much coarser granularity. 

<b>Expanding Spatial and Temporal Context for Robotic Imitation Learning With Scene Graphs (Qian et al. 2026)</b> builds an explicit task-relevant 3D scene graph and stores object instances via its 2D bounding box, DINO encodings, and 3D centroid in a shared coordinate space.


Popular policies already use explicit memory to improve the long-horizon performance of visuomotor policies  <b></b>

<h3 id="graphwam-method"><span>04</span> Method</h3>
A rough WIP architecture is listed as:


<h3 id="graphwam-results"><span>05</span> Experimental results</h3>
TODO.
</section>
