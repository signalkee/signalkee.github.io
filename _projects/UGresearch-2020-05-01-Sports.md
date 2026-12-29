---
layout: page
title: "Portable Real-Time Ankle Motion Analysis"
description: "A wearable system for real-time ankle feedback, evaluated against optical motion capture in 50 running trials."
img: assets/img/sport/feedback.webp
hero_alt: "Wearable ankle sensors and real-time feedback during running"
importance: 95
category: Undergraduate research projects
kicker: WEARABLE SENSING · 2020–2021
year: "2021"
sort_date: "2020-05-01"
venue: "Sensors"
use_journal_metadata: true
role: "Co-author"
card_label: "Sensors 2021 · Wearable Sensing"
---

## Measuring ankle motion during running

Can wearable sensors capture how the ankle moves throughout a running stride? We developed a portable system that displays ankle angles as the wearer moves and provides audiovisual feedback.

## Wearable sensing and feedback

Inertial measurement units (IMUs) track the motion of the foot and lower leg. Their relative orientation lets us estimate ankle motion in two planes.

<div class="project-main-figure"><img loading="lazy" src="/assets/img/sport/setup.webp" alt="Sensor placement and measurement setup for ankle motion analysis"></div>

<div class="project-motion-grid">
<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/sport/trial-1.webp">
    <source src="/assets/media/sport/trial-1.mp4" type="video/mp4">
  </video>
  <p class="caption">A participant wearing the portable sensors during a movement trial.</p>
</div>
<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/sport/trial-n.webp">
    <source src="/assets/media/sport/trial-n.mp4" type="video/mp4">
  </video>
  <p class="caption">The feedback software displays segment orientations and plots ankle angles over time.</p>
</div>
</div>

## Validation against motion capture

For our study at Yonsei University, ten participants each completed five running trials. We synchronized the wearable measurements with an eight-camera Vicon system and compared ankle angles over the gait cycle.

<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/sport/experiment.webp">
    <source src="/assets/media/sport/experiment.mp4" type="video/mp4">
  </video>
  <p class="caption">A running trial through the motion-capture area.</p>
</div>

## Results

<div class="project-figure-pair ankle-curves">
  <img src="/assets/img/sport/sagittal.png" loading="lazy" width="3268" height="2341" alt="Sagittal angle over the gait cycle. The IMU follows the Vicon pattern but reads lower through much of mid-stride.">
  <img src="/assets/img/sport/frontal.png" loading="lazy" width="3246" height="2281" alt="Frontal angle over the gait cycle. Both curves peak late in the stride, with a larger peak for the IMU.">
</div>
<div class="caption">Vicon in blue and IMU in orange. The vertical scales differ. Figures 3 and 4 from <a href="https://www.mdpi.com/1424-8220/21/12/4240">Kim et al., Sensors (2021)</a>, reproduced under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</div>

<table class="project-results-table study-table" aria-label="Ankle angle measurements across 50 running trials">
<thead><tr><th scope="col">Measure</th><th scope="col">Sagittal</th><th scope="col">Frontal</th></tr></thead>
<tbody>
<tr><th scope="row">IMU repeatability (ICC)</th><td>0.974</td><td>0.900</td></tr>
<tr><th scope="row">Correlation with Vicon (r)</th><td>0.821</td><td>0.835</td></tr>
</tbody>
</table>
<div class="caption">Tables 1 and 2. ICC measures consistency across repeated trials. The correlation coefficient measures how the two systems’ angle patterns vary together.</div>

## Takeaway

The IMUs tracked the timing of ankle motion in both planes. The curves also show why correlation alone cannot tell us whether the two systems give the same angle at every point in a stride.

## My contribution

In 2020–2021, I developed the hardware and software for real-time ankle-angle analysis and audiovisual feedback. I also validated the IMU measurements against Vicon motion capture.
