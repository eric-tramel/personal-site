---
title: Siloed Federated Learning for Multi-Centric Histopathology Datasets
pubtype: conf
year: 2020
image: /assets/images/publications/siloed.webp
imagePage: 12
imageCaption: Figure 4. Whole-slide images from centers in the CAMELYON16 and CAMELYON17 datasets.
linkpdf: https://arxiv.org/pdf/2008.07424
authors: Mathieu Andreux, Jean Ogier du Terrail, Constance Beguier, Eric W. Tramel
in: MICCAI Workshop on Distributed and Collaborative Learning (DCL)
abstract: >
    While federated learning is a promising approach for training deep learning models over distributed sensitive datasets, it presents new challenges for machine learning, especially when applied in the medical domain where multi-centric data heterogeneity is common. Building on previous domain adaptation works, this paper proposes a novel federated learning approach for deep learning architectures via the introduction of local-statistic batch normalization (BN) layers, resulting in collaboratively-trained, yet center-specific models. This strategy improves robustness to data heterogeneity while also reducing the potential for information leaks by not sharing the center-specific layer activation statistics. We benchmark the proposed method on the classification of tumorous histopathology image patches extracted from the Camelyon16 and Camelyon17 datasets. We show that our approach compares favorably to
link: https://doi.org/10.1007/978-3-030-60548-3_13
topic: ai-healthcare
bibtex: |
  @inproceedings{ATB2020,
    author = {Mathieu Andreux and Jean Ogier du Terrail and Constance Beguier and {Eric W. Tramel}},
    booktitle = {{MICCAI} Workshop on Distributed and Collaborative Learning ({DCL})},
    doi = {10.1007/978-3-030-60548-3_13},
    keywords = {ai-healthcare},
    month = {October},
    note = {\textbf{Winner: Best Paper Award}},
    pages = {129--139},
    title = {Siloed Federated Learning for Multi-Centric Histopathology Datasets},
    year = {2020},
  }
---
