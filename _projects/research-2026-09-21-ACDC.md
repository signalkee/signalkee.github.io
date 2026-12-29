---
layout: acdc
detail_title: "AC-DC: Adaptive Communication for Multi-Robot Search"
authors: "Robin Inho Kee, Begum Cannataro, Vasileios Tzoumas"
hero_video: assets/media/ac-dc/card.mp4
hero_alt: "Six drones share observations while searching two warehouses."
title: "AC-DC: Adaptive Communication for Scalable Dynamic Average Consensus"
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
demo_explore: https://signalkee.github.io/acdc-playground/?mode=explore
demo_preview: assets/img/ac-dc/warehouse-coordination.webp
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
