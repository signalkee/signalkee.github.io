---
layout: page
title: "Constraint-Aware Learning for Spacecraft Rendezvous"
detail_description: "I built an LSTM to predict the time shift for spacecraft rendezvous. It sped up the calculation in both simulated orbits, though the maneuvers required more ΔV."
description: "A neural network predicts how far to shift the reference trajectory. A Time Shift Governor checks the approach against mission constraints."
img: assets/img/scitech-2025/closed-loop.webp
hero_alt: "Simulated spacecraft approach to a moving target"
hero_video: assets/media/scitech-2025/card.mp4
detail_kicker: SAFE CONTROL
card_label: "AIAA SciTech 2025 · Safe Control"
thumb_video: assets/media/scitech-2025/card.mp4
thumb_poster: assets/media/scitech-2025/card.webp
importance: 99
category: Graduate research projects
kicker: AIAA SCITECH 2025 · SAFE CONTROL
year: "2025"
sort_date: "2025-01-01"
venue: "AIAA SciTech Forum"
role: "Co-first author"
arxiv: https://arxiv.org/abs/2412.05748
---

## Why accelerate the Time Shift Governor?

Spacecraft rendezvous and docking must satisfy line-of-sight, thrust, and approach constraints while still converging efficiently to the target. A Time Shift Governor (TSG) can enforce these constraints by modifying the commanded reference trajectory, but repeatedly computing the appropriate time shift can be expensive.

## What does the network learn?

We trained an LSTM on simulated rendezvous trajectories to predict the time shift that a conventional TSG computes by bisection. The inputs are recent states of the two spacecraft. The training loss penalizes errors more heavily when the predicted shift is too small in magnitude and could lead to a constraint violation.

Before using the prediction, the **learning-based Time Shift Governor (L-TSG)** simulates the approach and checks the known constraints. If the prediction fails this check, the governor falls back to bisection.

<div class="row">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/scitech-2025/closed-loop.webp" alt="Closed-loop architecture" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">Learning-assisted TSG architecture used to modify the reference while respecting mission constraints.</div>

<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/scitech-2025/overview.webp">
    <source src="/assets/media/scitech-2025/overview.mp4" type="video/mp4">
  </video>
  <p class="caption">Learning-assisted Time Shift Governor for constrained spacecraft rendezvous.</p>
</div>

## Computational performance

The learned predictor reduced mean computation time per time-shift calculation by **84.2% in low Earth orbit (LEO)** and **70.0% in the Molniya orbit**. Both simulations required a larger total velocity change (ΔV) with the learned predictor.

<table class="project-results-table study-table">
<thead><tr><th scope="col">Orbit</th><th scope="col">Method</th><th scope="col">Mean time<br>(ms)</th><th scope="col">ΔV<br>(km/s)</th></tr></thead>
<tbody>
<tr><th scope="rowgroup" rowspan="2">LEO</th><td>TSG</td><td>147.6</td><td>1.2939</td></tr>
<tr class="study-focus"><td>L-TSG</td><td>23.3</td><td>2.2477</td></tr>
<tr><th scope="rowgroup" rowspan="2">Molniya</th><td>TSG</td><td>85.2</td><td>0.3558</td></tr>
<tr class="study-focus"><td>L-TSG</td><td>25.6</td><td>0.9889</td></tr>
</tbody></table>
<div class="caption">Table 5 of the <a href="https://arxiv.org/pdf/2412.05748#page=14">SciTech paper</a>. Times refer to computing the reference shift. ΔV covers the maneuver.</div>

## Constraint satisfaction

The governor adjusts the reference to respect the line-of-sight cone, thrust limits and approach velocity as the spacecraft closes in.

<div class="row">
  <div class="col-sm mt-3 mt-md-0">{% include figure.liquid loading="lazy" path="assets/img/scitech-2025/constraints.png" alt="Constraint histories" class="img-fluid rounded z-depth-1" %}</div>
  <div class="col-sm mt-3 mt-md-0">{% include figure.liquid loading="lazy" path="assets/img/scitech-2025/time-shift.png" alt="Time shift history" class="img-fluid rounded z-depth-1" %}</div>
</div>

## Takeaway

Predicting the shift saved computation while retaining online constraint checks. The increase in ΔV matters for missions with tight propellant budgets.

## My contribution

I developed the LSTM prediction module for the hybrid governor, including a phase-adaptive sliding window and a constraint-specific training objective. I contributed to the rendezvous simulations for both orbits.
