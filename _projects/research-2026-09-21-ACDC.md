---
layout: page
project_stylesheet: /assets/css/acdc.css
detail_title: "AC-DC: Adaptive Communication for Multi-Robot Search"
hero_video: assets/media/ac-dc/card.mp4
hero_alt: "Six drones share observations while searching two warehouses."
title: "AC-DC: Adaptive Communication for Scalable Dynamic Average Consensus"
detail_description: "I designed and implemented AC-DC so robots can coordinate a search by deciding what to share, when to send it, and whom to contact."
description: "Adaptive peer-to-peer communication for multi-robot ergodic search under finite range, finite rate, and receiver-side interference."
card_label: "arXiv 2026 · Multi-Robot Systems"
thumb_video: assets/media/ac-dc/card.mp4
thumb_poster: assets/media/ac-dc/card.webp
importance: 120
category: Current research
kicker: MULTI-ROBOT SYSTEMS · 2026
year: "2026"
sort_date: "2026-09-21"
venue: "arXiv preprint"
role: "Lead author"
arxiv: https://arxiv.org/abs/2609.24702
paper: https://arxiv.org/pdf/2609.24702
demo: https://signalkee.github.io/acdc-playground/depot.html
demo_featured: true
results_overview: assets/img/ac-dc/qualitative-overview.png
img: assets/img/ac-dc/summary.webp
metrics:
  - title: Search uncertainty
    description: Mean normalized covariance-trace AUC
    scale: 0.4
    rows:
      - { name: AC-DC, value: 0.254 }
      - { name: PP-ACDC, value: 0.348 }
      - { name: ADMM-DAC, value: 0.342 }
  - title: Communication payload
    description: Attempted modeled payload relative to AC-DC
    scale: 12
    unit: ×
    rows:
      - { name: AC-DC, value: 1.0 }
      - { name: PP-ACDC, value: 11.5 }
      - { name: ADMM-DAC, value: 5.8 }
---

<h2 id="motivation">Why adaptive communication?</h2>

When one drone scans a warehouse aisle, that update can help a teammate decide where to fly next. Limited radio range, bandwidth, and interference make it hard to share every observation. With AC-DC, each robot uses local information to decide what to share, when, and with whom.

<h2 id="proof">Lower uncertainty with less communication</h2>

AC-DC achieved the lowest mean search uncertainty and communication payload among the three decentralized methods in all 12 settings. Each setting used 20 paired trials.

{% include acdc-results-overview.liquid %}

<div class="caption">Lower is better for both measures. Each AUC bar averages the 12 setting means. Traffic ratios average each method’s payload relative to AC-DC within each setting. Payload counts attempted transmissions. The ideal centralized reference uses a separate communication model (AUC 0.110, payload 0.5×).</div>

## What makes an exchange useful?

Robots need to know where the team has searched and what it has sensed. Under limited radio range, rate and interference, each robot makes three decisions before receiving its neighbor’s current data.

<div class="project-highlight-grid">
  <div><strong>What</strong><p>Choose the block of the team estimate that would benefit most from an update.</p></div>
  <div><strong>When</strong><p>Request an exchange when its score is high enough. If no neighbor qualifies, use the age of stored information to decide when to refresh it.</p></div>
  <div><strong>Who</strong><p>Among eligible neighbors, contact the one with the highest score for that block.</p></div>
</div>

<details class="study-breakdown">
  <summary>How the controller uses two changing team averages</summary>
  <p>
    The trajectory stream summarizes visitation. The sensing stream combines observations to update uncertainty. Each robot uses its own estimates
    of both quantities to plan its next move. The paper holds the receding-horizon ergodic controller fixed across methods.
  </p>
  <p>
    On first successful contact for a stream, a pair exchanges the full stream to initialize neighbor memory. Later decisions use local changes,
    stored neighbor blocks and drift summaries. A successful ordinary two-way exchange averages the selected block and refreshes the corresponding
    memory.
  </p>
</details>

<h2 id="trial">When the search priority shifts</h2>

At 100 s, the search priority changes. These snapshots follow the same 11 robots in a 450 × 450 m area.

{% include acdc-maps.liquid %}

## How uncertainty changes over time

The main study spans four densities and three map sizes, with up to 80 robots. The curves show normalized priority-weighted remaining variance. Each run is summarized by the time-averaged area under its curve.

<div class="project-main-figure wide-figure">
  <img loading="lazy" src="/assets/img/ac-dc/representative-results.webp" alt="Remaining uncertainty over time for AC-DC and the comparison methods in four representative settings.">
</div>
<div class="caption">The dashed line marks the switch at 100 s. Shading shows one sample standard deviation. <a target="_blank" rel="noopener" href="/assets/img/ac-dc/representative-results.webp">Full-size curves ↗</a></div>

<details class="study-breakdown">
  <summary>Paired comparisons and the 120-robot scaling study</summary>
  <p>
    Paired aggregate AUC reductions were 29.5% versus ADMM-DAC and 24.5% versus PP-ACDC. These paired reductions use a different aggregation from
    the mean AUC bars above.
  </p>
  <p>
    In a separate 600 × 600 m study at 120 robots, AC-DC used 19.3 MB with an AUC of 0.129. The ideal centralized reference used 19.2 MB with an
    AUC of 0.041 and had exact team information outside the constrained mesh.
  </p>
</details>

<h2 id="takeaway">Takeaway</h2>

Communication shapes where robots search next. By adapting exchanges to where robots have been and what they have sensed, AC-DC achieved lower mean search uncertainty with less communication than PP-ACDC and ADMM-DAC in all 12 settings.

## My contribution

I conceived, designed, and implemented AC-DC, which lets each robot decide whom to contact, when to communicate, and which parts of its consensus state to share. I compared AC-DC with ADMM-DAC and PP-ACDC in 12 simulated search settings, running 20 paired trials per setting to measure search uncertainty and communication payload.
