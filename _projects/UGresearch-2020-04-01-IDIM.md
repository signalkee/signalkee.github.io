---
layout: page
title: "Interoperable Smart Lab"
description: "Connecting a mobile manipulator to laboratory instruments to automate steps in a tensile test."
img: assets/img/idim/smart-lab.webp
hero_alt: "Smart Lab instruments linked to a mobile manipulator"
importance: 96
category: Undergraduate research projects
kicker: ROBOTIC LAB AUTOMATION · 2020
year: "2020"
sort_date: "2020-04-01"
venue: "Seoul National University"
---

## Automating a tensile test

A mobile manipulator can move a specimen between instruments, but it also needs to know when a machine is ready. During my 2020 internship at Seoul National University, I worked on coordinating these handoffs for tensile testing.

## System integration

Communication nodes in the Robot Operating System (ROS) linked the laboratory equipment to the robot. This let us coordinate the robot’s movements with the instrument sequence.

## Modular gripper

The modular gripper used interchangeable tools. Position control set how far the fingers moved, while torque control regulated the effort applied during a grasp.

<div class="project-motion-wrap">
  <video class="project-motion" controls preload="none" muted loop playsinline poster="/assets/media/idim/gripper-demo.webp">
    <source src="/assets/media/idim/gripper.mp4" type="video/mp4">
  </video>
  <p class="caption">Bench tests of the interchangeable gripper tools and their grasping motions.</p>
</div>

## My contribution

I developed the early tensile-test automation setup, connected the robot and instruments through ROS, and programmed the experimental sequences. I also adapted the modular gripper for position and torque control.

## Subsequent development

The team later published [SmartLab](https://doi.org/10.1093/jcde/qwaf034) in the _Journal of Computational Design and Engineering_ (2025). My involvement was in the early development phase in 2020. I was not a co-author of the 2025 article.

## Recognition

The broader project won **1st Place** in the 2020 International S.M.A.R.T Startup Competition.
