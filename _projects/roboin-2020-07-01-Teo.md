---
layout: page
title: "Autonomous Navigation with a Theo Jansen Mechanism"
description: "A camera-guided walking robot that recorded the fastest course completion time in the Computational Design Competition."
img: assets/img/roboin-teo/system.webp
hero_alt: "The walking robot rounds the opening turns of the competition course"
importance: 98
category: Undergraduate projects
kicker: ROBOT DESIGN · 2020
year: "2020"
sort_date: "2020-07-01"
venue: "Yonsei University · Roboin"
hero_video: assets/media/roboin-teo/course.mp4
hero_poster: assets/media/roboin-teo/course.webp
thumb_video: assets/media/roboin-teo/course.mp4
thumb_poster: assets/media/roboin-teo/course.webp
---

## Mechanical design

We built a walking robot around a Theo Jansen linkage. As the crank turns, the links guide each foot along a repeating path that supports the robot during one part of the cycle and lifts the foot during the next.

<div class="project-figure-pair">
<img src="/assets/img/roboin-teo/prototype.webp" alt="Early prototype of the leg linkage" loading="lazy">
<img src="/assets/img/roboin-teo/system.webp" alt="Assembled walking robot with its linkage and onboard electronics" loading="lazy">
</div>
<div class="caption">From the prototype to the assembled walking platform.</div>

## Vision-based navigation

A Raspberry Pi camera supplied the view ahead. The robot followed the path and used STOP signs and augmented reality markers to decide when to stop or turn.

<div class="project-motion-grid">
<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/roboin-teo/computer.webp">
    <source src="/assets/media/roboin-teo/computer.mp4" type="video/mp4">
  </video>
  <p class="caption">Onboard camera feed and navigation program during testing.</p>
</div>
<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/roboin-teo/field.webp">
    <source src="/assets/media/roboin-teo/field.mp4" type="video/mp4">
  </video>
  <p class="caption">Full course run. Watch the robot change direction at the junctions.</p>
</div>
</div>

## My contribution

I helped design and fabricate the robot and developed the vision algorithms for path following, sign detection and marker recognition.

## Competition result

Our robot placed **first for fastest course completion** in the Computational Design Competition.
