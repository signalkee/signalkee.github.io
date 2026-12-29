---
layout: page
title: "Time Shift Governor-Guided MPC-CBF for Safe Adaptive Cruise Control"
detail_description: "How can a car follow a lead vehicle that suddenly slows or reverses while avoiding moving obstacles on a curved road?"
description: "Reference adaptation, MPC, and relaxed Collision Cone CBFs for adaptive cruise control with rapidly changing lead-vehicle behavior and moving obstacles."
img: assets/img/ccta-2025/control-architecture.webp
hero_alt: "Feedback loop from the time shift governor to the MPC controller"
detail_kicker: SAFE CONTROL
card_label: "IEEE CCTA 2025 · Safe Control"
importance: 98
category: Graduate research projects
kicker: CCTA 2025 · SAFE CONTROL
year: "2025"
sort_date: "2025-08-01"
venue: "IEEE CCTA"
role: "Co-first author"
paper: https://ieeexplore.ieee.org/abstract/document/11151321/
---

## The problem

Adaptive cruise control becomes difficult when the lead vehicle changes speed or direction abruptly while other obstacles are also moving. We study safe curved-road tracking with a potentially non-cooperative lead vehicle and dynamic obstacles, while jointly optimizing control inputs and a time-shifted reference.

## Control architecture

The **Time Shift Governor (TSG)** adapts the reference rather than replacing the nominal controller. It shifts the observed lead-vehicle trajectory backward in time, projects that shifted trajectory onto the road reference, and exposes the time shift as an additional optimization variable. The resulting virtual target gives the ego vehicle room to respond before a rapidly changing reference makes the short-horizon MPC-CBF problem infeasible.

For safety, the controller combines a CBF for adaptive cruise control with a **relaxed Collision Cone CBF (C3BF)** for moving obstacles. The relaxation uses a non-negative slack variable that is penalized in the MPC cost, improving feasibility when strict collision-cone enforcement would otherwise become too restrictive.

<div class="project-highlight-grid">
<div><strong>Reference adaptation</strong><p>TSG changes the virtual lead-vehicle target online without extending the prediction horizon.</p></div>
<div><strong>Safe following</strong><p>An ACC CBF constrains the ego vehicle relative to the virtual target, with a separate hard geometric separation from the actual lead vehicle.</p></div>
<div><strong>Dynamic obstacles</strong><p>A relaxed C3BF uses relative motion while allowing tightly penalized slack when strict enforcement would become infeasible.</p></div>
</div>

## Simulation study

We evaluate the controller on a circular road with a fluctuating-speed lead vehicle and **2–5 moving obstacles**. The lead vehicle exhibits sinusoidal speed changes, sudden reversals, and off-track deviations, while the obstacles move along randomized radial trajectories.

### Lead vehicle reversal

The baseline reacts too late when the lead vehicle reverses. The shifted reference gives the ego vehicle room to respond.

<div class="trajectory-pair">
<figure><img src="/assets/img/ccta-2025/reversal-baseline.webp" loading="lazy" alt="Baseline trajectory ending in a collision during the reversal trial"><figcaption>Baseline MPC-CBF</figcaption></figure>
<figure><img src="/assets/img/ccta-2025/reversal-tsg.webp" loading="lazy" alt="TSG-guided trajectory completing the reversal trial with a virtual target"><figcaption>TSG-guided MPC-CBF</figcaption></figure>
</div>

### Crossing obstacle

The baseline collides with a moving obstacle. Adjusting the time shift lets the controller avoid the crossing path.

<div class="trajectory-pair">
<figure><img src="/assets/img/ccta-2025/crossing-baseline.webp" loading="lazy" alt="Baseline trajectory ending in a collision during the crossing trial"><figcaption>Baseline MPC-CBF</figcaption></figure>
<figure><img src="/assets/img/ccta-2025/crossing-tsg.webp" loading="lazy" alt="TSG-guided trajectory completing the crossing trial with a virtual target"><figcaption>TSG-guided MPC-CBF</figcaption></figure>
</div>

<div class="caption">Representative trials from Fig. 2A–B of the <a href="https://ieeexplore.ieee.org/abstract/document/11151321/">CCTA paper</a>. Each pair shows the same scenario. Axis limits differ between panels.</div>

## Results

<div class="study-bars" role="group" aria-label="Successful trials out of 50 randomized simulations">
<div><span>Baseline MPC-CBF</span><strong>41/50 · 82%</strong><i style="--rate:82%" aria-hidden="true"></i></div>
<div><span>TSG-guided MPC-CBF</span><strong>50/50 · 100%</strong><i style="--rate:100%" aria-hidden="true"></i></div>
</div>
<div class="caption">Successful runs in 50 randomized simulations (Table I). The baseline collided six times with the lead vehicle and three times with other obstacles. The TSG-guided controller had no collisions in these trials.</div>

## Takeaway

The study shows how a lightweight reference-governor layer can complement MPC-CBF control when the environment changes faster than a fixed reference can safely accommodate. TSG adds a scalar time-shift decision, while the relaxed C3BF helps preserve feasibility around moving obstacles.

## My contribution

I designed and implemented the TSG-guided MPC-CBF controller for dynamic curved-road scenarios and co-wrote the paper as a joint first author.
