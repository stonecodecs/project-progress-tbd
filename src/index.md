---
layout: base.njk
title: Relational Density Fields for Visually Indistinguishable Mass Distributed Objects using Physically Grounded Scene Graphs
tabLabel: Main
order: 10
tags: [tab]
eyebrow: Current Project
description: A research plan for inferring hidden mass distributions from robot interactions and testing whether they improve manipulation.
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

Two objects can look identical to an RGB-D camera but respond differently to the same push because their internal mass or surface friction differs. Vision and vision-language models can provide a prior, but interaction is needed when appearance does not distinguish the objects.

**Research question:** Can robot interaction data improve physical estimates of mass, center of mass (CoM), and inertia, and does an explicit density field improve prediction or control over directly estimating those quantities?

**As a future extension:** When pairing multiple density-analyzed objects onto a parent object (i.e. a tray), can we quickly composite density fields to understand the mass distribution of the entire composition using structured scene graphs storing per-object physical parameters?

<h2 id="prior-work"><span>02</span> Prior work</h2>

### Explicit identification and active exploration

- [**AP-SysID**](https://arxiv.org/abs/2612.07122) (Chen et al., 2026 preprint): Uses probing and interaction history to estimate planar CoM and sliding friction with a lightweight MLP, then projects the output onto the feasible T-block assembly. Note: in their evaluations (VIP-Bench), they keep total mass fixed and do not explicitly regress the inertial vector.
- [**ASID**](https://iclr.cc/virtual/2024/oral/19732) (ICLR 2024): Learns an exploration policy in simulation that seeks informative interactions. Fits properties such as mass or articulation from real rollouts, then trains a task policy in the refined simulator.
- [**Phys2Real**](https://arxiv.org/abs/2510.11689) (ICRA 2026): Reconstructs a simulation mesh from segmented video using 3D Gaussian splatting, then trains a physics-conditioned policy in simulation. At deployment, it fuses VLM priors and interaction-based estimates by uncertainty; the pushing experiments estimate a one-axis CoM offset.
  - There are a few limitations to VLM-as-prior for physical parameter estimation.
  - Firstly, the VLM solely relies on visual information. At the best case, it can infer the physical properties of objects from its constituent part materials and reason about their relative placements to make a good educated guess based on the information it was given. However, VLMs are not trained with precise physical metrics attached to image descriptions and relies on general coarse image-text descriptions.
  - Phys2Real tackles this problem by generating a 3D Gaussian Splat for real-to-sim object transfer and then converting the object to a simulation-ready mesh. It then learns using RL in simualtion on how to handle the task, and then uses real-world interaction feedback in order to 

- [**Learning to Slide Unknown Objects with Differentiable Physics Simulations**](https://www.roboticsproceedings.org/rss16/p099.html) (RSS 2020): Fits cell-level masses and friction coefficients by matching simulated and observed pushes, then uses the estimates for planning.
- [**PhysCaP**](https://arxiv.org/abs/2608.21031) (2026 preprint): A code-as-policy agent decides when to probe and uses proprioceptive observations to estimate mass or stiffness properties.

### Implicit adaptation and learned dynamics

- [**DensePhysNet**](https://www.roboticsproceedings.org/rss15/p46.html) (RSS 2019): Uses sequences of visual observations from sliding and collisions to learn pixel-wise physical features. Its decoders recover object-level mass and friction.
- [**AdaptiGraph**](https://www.roboticsproceedings.org/rss20/p010.html) (RSS 2024): Learns property-conditioned particle graph dynamics, then fits material parameters from a few interactions without retraining the dynamics network.
- [**RoboPack**](https://www.roboticsproceedings.org/rss20/p130.html) (RSS 2024): Uses a recurrent graph model to combine visual and tactile observations into particle states and object-level physics latents. It predicts dynamics for packing and model-predictive control (MPC).
- [**Push Anything**](https://dairlab.github.io/push-anything/) (ICRA 2026): Uses reconstructed meshes and contact-implicit MPC to plan single- and multi-object pushes. It is a control reference that assumes mass and inertia for scanned objects, rather than a system identifier.

### Physical scene representation and relational planning

- [**PhysGraph**](https://arxiv.org/abs/2606.08655) (2026 preprint): Builds a hierarchical RGB-D scene graph with geometry and spatial relations at the object level, and physical and functional attributes at the part level. Its mass estimates come from inferred materials and reconstructed geometry.
- [**Sequential Manipulation Planning on Scene Graph**](https://arxiv.org/abs/2207.04364) (IROS 2022): Plans rearrangements by comparing contact graphs and applying temporal constraints to order actions.
- [**Planning for Multi-Object Manipulation with Graph Neural Network Relational Classifiers**](https://arxiv.org/abs/2209.11943) (ICRA 2023): Learns action-conditioned latent graph dynamics from partial point clouds to plan pushes and pick-and-place actions that achieve goal relations.
- [**Real-to-Sim via Physics-Consistent Inter-Object Reasoning**](https://arxiv.org/html/2602.12633v2) (RA-L 2026): Separates support from proximity in a contact graph and refines object poses and physical parameters with differentiable simulation.



<h2 id="method"><span>03</span> Method proposal</h2>
(WIP)
TBD.

<h2 id="datasets"><span>04</span> Datasets</h2>

### Core PushT candidates

- [**VIP-Bench**](https://arxiv.org/html/2612.07122v1#S4.SS1): A MuJoCo benchmark with paired visible- and hidden-counterweight T-block episodes. Only rendering differs within a pair; across episodes, CoM, inertia and table friction vary while total mass stays fixed. Would be great, but code and benchmark is not available to the public.
- [**Phys2Real Isaac Lab fork**](https://github.com/phys2real/isaaclab-phys2real): Public T-block and hammer pushing configurations for physics-conditioned RL. A simulator and reproduction reference, not a labeled density dataset (we need to curate these manually).
- [**ManiSkill PushT**](https://maniskill.readthedocs.io/en/latest/tasks/table_top_gripper/index.html#pusht-v1): A 3D Panda pushing task with randomized object poses and [public demonstrations](https://huggingface.co/datasets/haosulab/ManiSkill_Demonstrations/tree/main/demos/PushT-v1/rl). 
- [**LeRobot PushT**](https://huggingface.co/datasets/lerobot/pusht): 206 simulated 2D episodes with RGB, pusher state and actions. Might be useful for testing the imitation-learning pipeline quickly.

### Secondary data and environments
Potential datasets/simulation scenes to build off of. Another option is to build our own scenes under our own simulation (MuJoCo, IsaacSim, etc.)

- [**PhyDEX**](https://arxiv.org/html/2611.26565v1): 35,357 [simulated demonstrations](https://huggingface.co/datasets/haov3830/PhyDEX) across nine throwing tasks with uniform, irregular or changing mass distributions and single, multiple or moving destinations. Includes multi-view RGB, actions, robot state and wrist wrench. The simulator varies mass, CoM and friction which is essentially what we want. However, the tasks are all 'throwing' which fails on most policies regardless of physical parameters and mass distributions.
- [**SPOTS**](https://arxiv.org/html/2309.13937): Combines real-to-sim stability checks with semantic placement reasoning. The [public repository](https://github.com/joonhyung-lee/spots) provides MuJoCo scenes and notebooks for dish racks, bookshelves and category shelves. Good assets and setup, but tasks are focused on 'placing' and not directly relevant.

<h2 id="benchmarks"><span>05</span> Benchmarks</h2>

**Primary benchmark:** Pushing a T-block to a target pose. Maybe PhyDEX throwing tasks if good improvements.

**Notes on PhyDEX:** Its three tested VLAs each averaged below 3% success across the full randomized suite. In the single uniform-object/static-destination ablation, Figure 4 reports GR00T at 6% to 12.5%, ForceVLA at 10% to 24%, and DynamicVLA unchanged at 0%. Ground-truth properties were concatenated to the proprioception embedding as numeric inputs, not supplied as text. The low success rates even with ground truth show that parameter access alone was insufficient for those policies; they do not isolate the remaining cause.

### Metrics

- **Task:** Final translation error, shortest-angle yaw error, silhouette IoU (intersection over union), IoP (intersection divided by the predicted object silhouette area), and success rate.
- **Identification:** Absolute mass error, Euclidean CoM error and inertia-tensor error.
- **Field and dynamics:** L2 density error.

<h2 id="experiments"><span>06</span> Experiments</h2>
TODO.

<h2 id="ablations"><span>07</span> Ablations</h2>
TODO.