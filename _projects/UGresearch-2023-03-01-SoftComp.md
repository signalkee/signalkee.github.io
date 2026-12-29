---
layout: page
title: "Few-Shot and Continual Learning for In-Vehicle Noise Classification"
detail_description: "The IEEE Access study asks how to recognize a noise from a few recordings. The KDMS study asks how to learn new noise classes without forgetting earlier ones."
description: "Identifying cabin noises from a few labeled recordings and learning new noise classes while retaining earlier ones."
img: assets/img/softcomp/title.webp
hero_alt: "Cabin noise sources and learned feature embeddings"
detail_kicker: MACHINE LEARNING
card_label: "IEEE Access 2024 · KDMS 2023"
importance: 94
category: Selected research
kicker: IEEE ACCESS 2024 · KDMS 2023
year: "2023–2024"
sort_date: "2024-05-01"
venue: "IEEE Access · KDMS"
role: "First author (IEEE Access)"
use_journal_metadata: true
---

## Motivation

A rattle from a headrest can sound much like one from a seat back. How can a classifier tell them apart with only a few labeled recordings? And when a new source of noise appears, how can it learn that sound without forgetting the ones it already knows?

<div class="project-stat-grid study-pair">
<div class="project-stat"><strong>96.81%</strong><span>9-way, 1-shot accuracy · IEEE Access 2024</span></div>
<div class="project-stat"><strong>+6.38 pp</strong><span>Task 5 accuracy gain over standard replay · KDMS 2023</span></div>
</div>

## Acoustic signal processing

We converted short recordings into **Mel spectrograms** that show how energy in different frequency bands changes over time. A neural network mapped each spectrogram to a vector, or embedding, so we could compare sounds by their distance in that space.

## Few-shot learning · IEEE Access 2024

### Network architecture

We trained a convolutional network on triplets of sounds. For each reference sound, the training objective pulled a recording from the same class closer and pushed a different class farther away.

<div class="project-main-figure wide-figure">
  <img src="/assets/img/softcomp/few-shot-overview.webp" loading="lazy" alt="Recordings become Mel spectrograms, then a shared convolutional encoder learns to separate noise classes using triplet loss.">
</div>

At classification time, we averaged the labeled embeddings for each class to form its **prototype**. We assigned a new recording to the nearest prototype.

### Embedding visualization

<div class="project-main-figure compact-figure">
  <img src="/assets/img/softcomp/embedding-comparison.png" width="1194" height="1326" loading="lazy" alt="Vehicle sound locations above two embedding plots. The colored classes overlap before triplet training and separate into clusters afterward.">
</div>
<div class="caption">Each color represents a noise class. The triangles in the right plot mark the learned class prototypes.</div>

### Classification results

We evaluated nine noise classes with 10-fold cross-validation. In the **one-shot** setting, each class had just one labeled example to define its prototype. The triplet-trained model reached **96.81%** mean accuracy, up from **92.14%** for the standard prototypical network.

<table class="project-results-table noise-results">
  <thead><tr><th scope="col">Method</th><th scope="col">1-shot</th><th scope="col">5-shot</th><th scope="col">10-shot</th></tr></thead>
  <tbody>
    <tr><th scope="row">CNN</th><td>75.41%</td><td>79.47%</td><td>80.85%</td></tr>
    <tr><th scope="row">Prototypical networks</th><td>92.14%</td><td>94.02%</td><td>94.48%</td></tr>
    <tr><th scope="row">Triplet-trained model</th><td>96.81%</td><td>99.51%</td><td>99.57%</td></tr>
  </tbody>
</table>
<div class="caption">Mean accuracy for nine-way classification with one, five or ten labeled examples per class.</div>

## Continual learning · KDMS 2023

### Dynamic prototype memory

As new noise classes arrive, retraining on all past recordings becomes expensive. We used clustering to choose how many prototypes each class needed, then stored recordings near those prototypes. During later training, the model revisited those examples alongside new sounds.

<div class="project-main-figure wide-figure">
  <img src="/assets/img/softcomp/continual-learning-overview.webp" loading="lazy" alt="A sequence of classification tasks with prototype-based sample selection and a memory of representative past recordings.">
</div>

### Class-incremental results

By the fifth task, dynamic memory replay retained **84.22%** classification accuracy, compared with **77.84%** for standard prototype-guided replay. The difference was **6.38 percentage points**.

<div class="project-main-figure compact-figure">
  <img src="/assets/img/softcomp/replay-accuracy.png" width="1110" height="627" loading="lazy" alt="Across five tasks, dynamic prototype memory in red retains higher accuracy than standard replay and a CNN-Transformer trained without replay.">
</div>

The KDMS paper received the **SAS Student Paper Award** at the Korea Data Mining Society conference in 2023.

## Takeaway

Prototypes let us classify sounds from very few examples. For continual learning, storing examples near several prototypes helped retain accuracy as new classes arrived.

## My contribution

I was first author of the IEEE Access paper on triplet-trained prototypical networks and co-authored the KDMS paper on dynamic memory replay. I worked on prototype-based representations for classification with limited examples and on replay strategies for learning new classes.
