---
layout: page
title: "Online Adaptive Control Barrier Functions"
detail_description: "I integrated the learning and control components of OA-CBF and evaluated how it adapts safety parameters across five nonlinear systems."
description: "Runtime CBF parameter adaptation under epistemic and aleatoric uncertainty, with local finite-horizon validation and task-progress-aware selection."
img: assets/img/oa-cbf/overview.webp
hero_alt: "Simulated VTOL landing with online CBF parameter updates"
hero_video: assets/media/oa-cbf/vtol-oacbf.mp4
hero_poster: assets/media/oa-cbf/vtol-oacbf.webp
thumb_video: assets/media/oa-cbf/quad3d-topdown.mp4
thumb_poster: assets/media/oa-cbf/quad3d-topdown.webp
card_label: "Preprint 2026 · Safe Learning & Control"
importance: 99
category: Graduate research projects
kicker: SAFE LEARNING & CONTROL · 2026
year: "2026"
sort_date: "2026-06-02"
venue: "arXiv preprint"
role: "Co-author"
arxiv: https://arxiv.org/abs/2504.03038
paper: https://arxiv.org/pdf/2504.03038
project_url: https://www.taekyung.me/oa-cbf
---

## Motivation

Control Barrier Functions provide a tractable safety layer, but their practical behavior depends strongly on the class-K parameters. Under input constraints, conservative parameters can preserve feasibility while slowing the robot down; aggressive parameters can improve nominal progress but become infeasible or unsafe near obstacles.

OA-CBF asks how those parameters can be **adapted at runtime without treating one learned prediction as automatically trustworthy**.

## From ICCBF to OA-CBF

Our [ICRA 2025 study](https://signalkee.github.io/projects/research-2024-02-01-Panagou-ICRA/) used an ensemble to screen candidate safety parameters for navigation. OA-CBF adds a graph representation of the robot, goal and obstacles, and checks candidates over a finite horizon around the current state.

## How OA-CBF selects parameters

<div class="project-v2-body-bleed project-main-figure">
  <img src="/assets/img/oa-cbf/overview.webp" alt="OA-CBF method overview">
</div>

<div class="oa-cbf-visual"><div class="oa-cbf-flow">
<div><strong>1 · Query candidates</strong><p>Sample candidate CBF parameters for the current robot state and environment.</p></div>
<div><strong>2 · Predict</strong><p>A probabilistic ensemble evaluates each queried parameter using a graph-attention representation of the robot, goal, and obstacles.</p></div>
<div><strong>3 · Validate</strong><p>Reject unreliable candidates using epistemic and aleatoric uncertainty and local finite-horizon validity.</p></div>
<div><strong>4 · Adapt</strong><p>Select the verified candidate with the best predicted task progress and update the CBF-based controller.</p></div>
</div></div>

The network evaluates many candidates at once. Ensemble disagreement flags unfamiliar situations, while a tail-risk test screens uncertain outcomes. The controller selects the candidate with the best predicted progress among those that pass.

## Quantitative results

With the graph attention network (GAT), goal-reaching rates ranged from **93.4% to 99.7%** across four simulated systems. Each method used the same 1,000 cases per system. The fully connected (FC) model provides a comparison for the encoder.

{% include oa-results.liquid %}

## VTOL quadplane case study

We apply OA-CBF to a **VTOL quadplane transition and landing scenario**. Fixed low CBF parameters can produce a large altitude detour, while fixed high parameters can become infeasible and eventually collide.

OA-CBF adapts the parameters with the aircraft state. At high speed it keeps lower parameters, encouraging the elevator to pitch up and generate additional drag; as the aircraft slows, the parameters increase to improve performance.

In the illustrated simulation, the adaptive controller reached the goal in about **9.95 s**, compared with **13.45 s** for fixed low parameters. The fixed high controller collided. These times describe a single maneuver, separate from the randomized trials above.

<div class="project-motion-grid oa-cbf-motion-grid" data-comparison="VTOL landing">
<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/oa-cbf/quadplane-low.webp">
    <source src="/assets/media/oa-cbf/quadplane-low.mp4" type="video/mp4">
  </video>
  <p class="caption">Fixed low CBF parameters remain feasible but produce a large altitude detour.</p>
</div>
<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/oa-cbf/quadplane-high.webp">
    <source src="/assets/media/oa-cbf/quadplane-high.mp4" type="video/mp4">
  </video>
  <p class="caption">Fixed high CBF parameters become infeasible and eventually lead to collision.</p>
</div>
<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/oa-cbf/quadplane-adaptive.webp">
    <source src="/assets/media/oa-cbf/quadplane-adaptive.mp4" type="video/mp4">
  </video>
  <p class="caption">OA-CBF adapts the CBF parameters with aircraft state to balance safety and task progress.</p>
</div>
</div>

<div class="caption">VTOL comparison from the <a href="https://www.taekyung.me/oa-cbf">authors’ project page</a>. The clips start together and hold their final frame until the longest clip ends.</div>

## Quad3D results

The Quad3D benchmark shows OA-CBF on a fully three-dimensional quadrotor model. The unified view compares methods in the same environment, while the OA-CBF view highlights the online adaptation behavior.

<div class="project-motion-grid">
<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/oa-cbf/quad3d-unified.webp">
    <source src="/assets/media/oa-cbf/quad3d-unified.mp4" type="video/mp4">
  </video>
  <p class="caption">Quad3D: unified view with compared methods.</p>
</div>
<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/oa-cbf/quad3d-oacbf.webp">
    <source src="/assets/media/oa-cbf/quad3d-oacbf.mp4" type="video/mp4">
  </video>
  <p class="caption">Quad3D: OA-CBF with graph-attention environment encoding.</p>
</div>
</div>

## Dynamic Parabolic CBF results

The project also evaluates OA-CBF with a **Dynamic Parabolic CBF (DPCBF)** for a kinematic bicycle in dynamic-obstacle environments. This benchmark uses a relative-velocity-based safety condition, showing that the adaptation framework is not restricted to distance-based barriers.

<div class="project-motion-grid">
<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/oa-cbf/dpcbf-unified.webp">
    <source src="/assets/media/oa-cbf/dpcbf-unified.mp4" type="video/mp4">
  </video>
  <p class="caption">Kinematic bicycle with DPCBF: unified view with compared methods.</p>
</div>
<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/oa-cbf/dpcbf-oacbf.webp">
    <source src="/assets/media/oa-cbf/dpcbf-oacbf.mp4" type="video/mp4">
  </video>
  <p class="caption">Kinematic bicycle with DPCBF: OA-CBF with graph-attention environment encoding.</p>
</div>
</div>

## Takeaway

A parameter that helps a robot slow down near an obstacle can also delay its progress later. Rechecking the candidates as the robot moves lets the controller adjust that trade-off. The validation covers a local, finite horizon.

## My contribution

I integrated the control and learning components, extended the implementation with graph attention and uncertainty-aware screening, and conducted the evaluation across five nonlinear systems.
