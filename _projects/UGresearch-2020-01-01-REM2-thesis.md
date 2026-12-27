---
layout: page
title: "Linear Motor Active Damping for Vibration Reduction in Precision Manufacturing"
description: "Using direct velocity feedback to suppress resonant vibration in a precision manufacturing test rig."
img: assets/img/rem2/setup.webp
fit_cover: true
importance: 97
category: Undergraduate thesis
kicker: UNDERGRADUATE THESIS · 2020
year: "2020"
sort_date: "2020-01-01"
venue: "Yonsei University"
---

## Motivation

During precision machining, vibration between a cutting tool and a workpiece can leave marks on the finished surface. For my undergraduate thesis, we asked whether a linear motor could suppress vibration at more than one resonant frequency.

## Active damping system

We mounted a linear motor and an accelerometer on an optical table. When the motor accelerates its moving mass, the reaction force acts on the table. By timing this force to oppose the table's motion, the motor acts as a damper.

<div class="project-main-figure">
  <img src="/assets/img/rem2/setup.webp" loading="lazy" alt="Optical table with the moving mass, accelerometer, motor driver and real-time controller labeled.">
</div>
<div class="caption">The real-time controller sampled acceleration at 10 kHz and sent a current command to the motor driver.</div>

## Modeling and control

We first modeled the table as a mass on a spring and damper with one degree of freedom (1-DOF). The controller integrated the measured acceleration to estimate velocity, then applied **direct velocity feedback** to drive that velocity toward zero.

<div class="project-main-figure">
  <img src="/assets/img/rem2/velocity-feedback.png" loading="lazy" alt="Closed loop from the velocity error through the controller and linear motor to the optical table, with acceleration integrated for feedback.">
</div>

Adding a **12 kg structure** introduced a second degree of freedom (2-DOF). The added structure could move relative to the table, creating a second resonance. We moved the accelerometer to the added structure while the motor remained on the table.

<div class="project-figure-pair">
  <img src="/assets/img/rem2/second-mode-setup.png" loading="lazy" alt="Additional vertical structure mounted on the optical table.">
  <img src="/assets/img/rem2/two-mass-model.png" loading="lazy" alt="Two masses connected by a spring and damper, representing the table and the additional structure.">
</div>
<div class="caption">The two-degree-of-freedom setup and its mechanical model.</div>

## Experimental validation

We excited the rig with a shaker and measured the acceleration response over a range of frequencies. Comparing the peaks with feedback switched on and off let us isolate the effect of active damping.

<div class="project-motion-wrap">
  <video class="project-motion" autoplay muted loop playsinline poster="/assets/media/rem2/final-result.webp">
    <source src="/assets/media/rem2/final-result.mp4" type="video/mp4">
  </video>
  <p class="caption">Free vibration decay and active damping under excitation at 9.8 and 31.3 Hz.</p>
</div>

## Results

The largest reduction occurred at the table's **9.8 Hz** resonance in the single-mass setup. With the added structure, feedback reduced the response at both measured resonances by more than half.

<div class="project-stat-grid damping-stats">
  <div class="project-stat"><strong>63.7%</strong><span>1-DOF peak reduction at 9.8 Hz</span></div>
  <div class="project-stat"><strong>51.4%</strong><span>2-DOF peak reduction at 9.8 Hz</span></div>
  <div class="project-stat"><strong>53.1%</strong><span>2-DOF peak reduction at 31.3 Hz</span></div>
</div>

<div class="project-figure-pair">
  <img src="/assets/img/rem2/response-single.png" loading="lazy" alt="Single-mass frequency response showing a smaller resonance peak with control enabled.">
  <img src="/assets/img/rem2/response-coupled.png" loading="lazy" alt="Coupled system frequency response showing reduced peaks at 9.8 and 31.3 Hz.">
</div>
<div class="caption">Frequency responses for the table alone and with the added structure. Solid curves show feedback on, dashed curves show feedback off.</div>

## My contribution

I worked on the experimental setup, mechatronic implementation and evaluation in Yonsei University's Research Laboratory of Manufacturing Mechatronics. Our team used the measurements to compare the response of the physical rig with our mechanical models.
