---
layout: page
title: "Online Adaptive Input-Constrained Control Barrier Functions"
detail_description: "I built a probabilistic ensemble to predict navigation performance and risk, then integrated uncertainty checks into the controller’s online parameter selection."
description: "Uncertainty-aware online adaptation of ICCBF parameters for safe, input-constrained robot navigation."
img: assets/img/icra-2025/overview.webp
hero_alt: "Robot navigation shown alongside the corresponding simulation"
hero_video: assets/media/icra-2025/card.mp4
detail_kicker: SAFE LEARNING & CONTROL
card_label: "IEEE ICRA 2025 · Safe Learning & Control"
thumb_video: assets/media/icra-2025/card.mp4
thumb_poster: assets/media/icra-2025/card.webp
importance: 97
category: Graduate research projects
kicker: ICRA 2025 · SAFE LEARNING & CONTROL
year: "2025"
sort_date: "2025-05-01"
venue: "IEEE ICRA"
role: "Co-author"
arxiv: https://arxiv.org/abs/2409.14616
paper: https://ieeexplore.ieee.org/abstract/document/11128840/
code: https://github.com/tkkim-robot/online_adaptive_cbf
project_url: https://www.taekyung.me/online-adaptive-cbf
---

## Motivation

Control Barrier Functions can enforce safety, but their class-K parameters strongly affect controller behavior under input constraints. A parameter that is too conservative can produce deadlock or slow progress; a parameter that is too aggressive can make the safety filter infeasible and lead to a collision.

A single fixed parameter choice therefore does not work equally well across all robot states and nearby environments.

## Online Adaptive ICCBF

We developed an online adaptation framework that evaluates candidate ICCBF parameters from the current robot state and local environment. Instead of committing to one parameter setting offline, the controller repeatedly asks which candidates are both reliable and useful **now**.

<div class="row"><div class="col-sm mt-3 mt-md-0">{% include figure.liquid loading="lazy" path="assets/img/icra-2025/overview.webp" alt="Candidate CBF parameters pass through risk prediction and two uncertainty checks before the controller updates." class="img-fluid rounded z-depth-1" %}</div></div>
<div class="caption">Predict candidate performance and risk, verify uncertainty, then adapt the safety-controller parameters online.</div>

<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/icra-2025/overview.webp">
    <source src="/assets/media/icra-2025/overview.mp4" type="video/mp4">
  </video>
  <p class="caption">Online parameter adaptation with uncertainty-aware prediction and verification.</p>
</div>

The method uses a **Probabilistic Ensemble Neural Network (PENN)** to predict performance and risk metrics for candidate parameters while representing both epistemic and aleatoric uncertainty.

## Two-step uncertainty verification

<div class="project-highlight-grid">
<div><strong>1 · Epistemic uncertainty</strong><p>Jensen-Rényi Divergence identifies candidate predictions with high disagreement across the probabilistic ensemble.</p></div>
<div><strong>2 · Aleatoric risk</strong><p>Distributionally robust CVaR screens the remaining candidates against predicted risk.</p></div>
<div><strong>3 · Online refinement</strong><p>The controller selects a verified parameter using the current state and nearby environment, then updates the ICCBF-based controller.</p></div>
</div>

<div class="row">
<div class="col-sm mt-3 mt-md-0">{% include figure.liquid loading="lazy" path="assets/img/icra-2025/prediction.webp" alt="Predicted risk of candidate parameters near obstacles" class="img-fluid rounded z-depth-1" %}</div>
<div class="col-sm mt-3 mt-md-0">{% include figure.liquid loading="lazy" path="assets/img/icra-2025/cvar.webp" alt="Risk distribution and tail-risk threshold used to screen candidates" class="img-fluid rounded z-depth-1" %}</div>
</div>

## Experiments

<div class="project-motion-grid">
<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/icra-2025/realtime-1.webp">
    <source src="/assets/media/icra-2025/realtime-1.mp4" type="video/mp4">
  </video>
  <p class="caption">Online adaptation in a representative navigation trial.</p>
</div>
<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/icra-2025/realtime-2.webp">
    <source src="/assets/media/icra-2025/realtime-2.mp4" type="video/mp4">
  </video>
  <p class="caption">A second real-time adaptation example.</p>
</div>
</div>

### Navigation results

In both simulated environments, the adaptive controller reached every goal without a collision. The optimal-decay QP avoided collisions in the first environment but never reached the goal there.

{% include navigation-results.liquid %}

<div class="caption">Table I in <a href="https://arxiv.org/abs/2409.14616v2">the revised manuscript</a>. Times average successful trials only. A dash means no trial reached the goal.</div>

## Takeaway

The project turns CBF parameter selection from a one-time tuning problem into an **online, uncertainty-aware decision**. The controller adapts its safety parameters to the current state and environment while restricting updates to candidates that pass the verification pipeline.

Our [OA-CBF follow-up](https://signalkee.github.io/projects/research-2026-04-01-OA-CBF/) extends this approach with graph attention and local validation over a finite horizon.

## My contribution

I developed and implemented the probabilistic ensemble model for real-time ICCBF adaptation, integrated the uncertainty-verification pipeline, and contributed to the simulation and robot-navigation experiments.
