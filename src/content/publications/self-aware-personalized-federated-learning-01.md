---
title: Self-Aware Personalized Federated Learning
pubtype: conf
year: 2022
image: /assets/images/publications/self-aware.webp
imagePage: 8
imageCaption: Figure 1. Weighted client-level test accuracy.
linkpdf: https://proceedings.neurips.cc/paper_files/paper/2022/file/8265d7bb2db42e86637001db2c46619f-Paper-Conference.pdf
authors: Huili Chen, Jie Ding, Eric W. Tramel, Shuang Wu, Anit Kumar Sahu, Salman Avestimehr, Tao Zhang
in: Advances in Neural Information Processing Systems (NeurIPS)
abstract: >
    In the context of personalized federated learning (FL), the critical challenge is to balance local model improvement and global model tuning when the personal and global objectives may not be exactly aligned. Inspired by Bayesian hierarchical models, we develop a self-aware personalized FL method where each client can automatically balance the training of its local personal model and the global model that implicitly contributes to other clients' training. Such a balance is derived from the inter-client and intra-client uncertainty quantification. A larger inter-client variation implies more personalization is needed. Correspondingly, our method uses uncertainty-driven local training steps an aggregation rule instead of conventional local fine-tuning and sample size-based aggregation. With experimental studies on synthetic data, Amazon Alexa audio data, and public datasets such as MNIST, FEMNIST, CIFAR10, and Sent140, we show that our proposed method can achieve significantly improved personalization performance compared with the existing counterparts.
link: https://doi.org/10.52202/068431-1503
star: true
topic: ai-privacy
bibtex: |
  @inproceedings{CDT2022,
    author = {Huili Chen and Jie Ding and {Eric W. Tramel} and Shuang Wu and Anit Kumar Sahu and Salman Avestimehr and Tao Zhang},
    booktitle = {Advances in Neural Information Processing Systems ({NeurIPS)}},
    doi = {10.52202/068431-1503},
    keywords = {ai-privacy},
    month = {December},
    pages = {20675--20688},
    title = {{\href{https://proceedings.neurips.cc/paper_files/paper/2022/hash/8265d7bb2db42e86637001db2c46619f-Abstract-Conference.html}{Self-Aware Personalized Federated Learning}}},
    volume = {35},
    year = {2022},
  }
---
