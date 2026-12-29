---
layout: page
title: "Smart Lockout/Tagout System"
description: "A connected lockout device and a virtual plant interface for tracking equipment status during maintenance."
img: assets/img/kbd/overview.webp
hero_alt: "Connected locks, monitoring system and equipment status"
importance: 98
category: Undergraduate research projects
kicker: INDUSTRIAL SAFETY · 2019
year: "2019"
sort_date: "2019-06-01"
venue: "IEEE IEEM"
role: "Co-author"
card_label: "IEEE IEEM 2019 · Industrial Safety"
---

## Tracking a maintenance lock

When several people service the same equipment, how can they tell which equipment is locked out and who is responsible for it? We built a small-scale plant model that linked a physical lockout/tagout (LOTO) device to a supervisory monitoring system.

## From device to operator

<div class="project-main-figure"><img loading="lazy" src="/assets/img/kbd/system-schematic.webp" alt="A lockout device sends sensor readings and lock status to a database shared with a web interface."></div>

<div class="project-highlight-grid">
<div><strong>Device</strong><p>The lockout mechanism reports its state alongside process measurements such as pressure.</p></div>
<div><strong>Monitoring</strong><p>A shared database links equipment status to the assigned operator and manager approval.</p></div>
<div><strong>Interface</strong><p>A piping and instrumentation diagram (P&amp;ID) connects each device to its location in the plant.</p></div>
</div>

## Virtual demonstration

<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/kbd/overview.webp">
    <source src="/assets/media/kbd/overview.mp4" type="video/mp4">
  </video>
  <p class="caption">The Unity simulation shows a valve interaction in the virtual plant.</p>
</div>

## My contribution

I built the hardware and control system for the connected lockout device and integrated the real-time cloud controller with the P&ID visualization in Unity.

## Conference presentation

Our team presented **An Intelligent Lock-Out Tag-Out System for Monitoring and Control of the Locked Device** at IEEE IEEM 2019 (IEEM19-P-1164).
