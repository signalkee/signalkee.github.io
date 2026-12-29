---
layout: page
title: "Linear Motor Active Damping for Vibration Reduction in Precision Manufacturing"
description: "Direct velocity feedback reduced the resonance peak of an optical table by 63.7% at 9.8 Hz in the single-mass experiment."
img: assets/img/rem2/setup.webp
hero_alt: "Optical table with the accelerometer, moving mass and motor driver labeled"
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

The controller sampled acceleration at 10 kHz and sent a current command to the motor driver.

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

<div class="project-motion-wrap compact-figure">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/rem2/damping-comparison.webp">
    <source src="/assets/media/rem2/damping-comparison.mp4" type="video/mp4">
  </video>
  <p class="caption">Once the shaker stops, the oscillations die out faster with active damping (right) than with natural decay (left). Red and white traces show non-collocated and collocated measurements, respectively. Playback is at half speed.</p>
</div>

## Results

We measured the drop in each resonance peak relative to the same setup with feedback off.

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

## Takeaway

Adding a second mass introduced a second resonance. With the motor still mounted on the table, feedback from the added structure reduced both measured peaks by more than half.

## My contribution

At Yonsei’s Research Laboratory of Manufacturing Mechatronics, I helped build the test rig, integrate the motor and sensing hardware, and evaluate the vibration response. We compared the measurements with our one- and two-mass models.
