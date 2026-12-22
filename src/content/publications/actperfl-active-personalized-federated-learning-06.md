---
title: 'ActPerFL: Active Personalized Federated Learning'
authors: Huili Chen, Jie Ding, Eric W. Tramel, Shuang Wu, Anit Kumar Sahu, Salman Avestimehr, Tao Zhang
pubtype: conf
year: 2022
image: /assets/images/publications/actperfl.webp
imagePage: 4
imageCaption: Figure 1. Training and test accuracy on Sent140.
linkpdf: https://aclanthology.org/2022.fl4nlp-1.1.pdf
in: Proc. First Workshop on Federated Learning for Natural Language Processing (FL4NLP)
link: https://doi.org/10.18653/v1/2022.fl4nlp-1.1
abstract: >
    In the context of personalized federated learning (FL), the critical challenge is to balance local model improvement and global model tuning when the personal and global objectives may not be exactly aligned. Inspired by Bayesian hierarchical models, we develop Act-PerFL, a self-aware personalized FL method where each client can automatically balance the training of its local personal model and the global model that implicitly contributes to other clients' training. Such a balance is derived from the inter-client and intra-client uncertainty quantification. Consequently, Act-PerFL can adapt to the underlying clients' heterogeneity with uncertainty-driven local training and model aggregation. With experimental studies on Sent140 and Amazon Alexa audio data, we show that ActPerFL can achieve superior personalization performance compared with the existing counterparts.
topic: ai-privacy
bibtex: |
  @inproceedings{Chen2022,
    author = {Huili Chen and Jie Ding and {Eric W. Tramel} and Shuang Wu and Anit Kumar Sahu and Salman Avestimehr and Tao Zhang},
    booktitle = {Proc. First Workshop on Federated Learning for Natural Language Processing ({FL4NLP})},
    doi = {10.18653/v1/2022.fl4nlp-1.1},
    keywords = {ai-privacy},
    month = {May},
    pages = {1--5},
    title = {{\href{https://aclanthology.org/2022.fl4nlp-1.1/}{{ActPerFL}: Active Personalized Federated Learning}}},
    year = {2022},
  }
---
