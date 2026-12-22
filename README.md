# Mehmet Arda Hakbilen (kael valen)

I work on ML systems: catching training runs before they fail, and changing what a deployed model knows without retraining it. Ankara, Türkiye.

[portfolio](https://kaelvalen.vercel.app) · [email](mailto:mehmetardahakbilen2005@gmail.com) · [linkedin](https://www.linkedin.com/in/mehmet-arda-hakbilen-12aba6269/)

## [RELIC](https://github.com/kaelvalen/relic)

Teaches a frozen language model a new fact and can later remove it exactly. Each fact is its own 373 KB adapter; the base model never changes and no stored text enters the prompt. A router applies at most one fact per question, so every answer can be traced to the fact behind it.

| Qwen2.5-1.5B-Instruct, 800 unseen facts | CounterFact | zsRE |
| :-- | --: | --: |
| Edit prompts answered | 99.5% | 97.8% |
| Paraphrases answered | 89.3% | 94.3% |
| Closely related questions that wrongly get the stored answer | 18.1% | not measured |

The last row is the open problem. Every experiment was pre-registered, and the [repo](https://github.com/kaelvalen/relic) records the predictions that failed too.

## [goodnight](https://github.com/kaelvalen/goodnight)

Runs your real PyTorch training script for a few minutes before the long run and tells you whether you can go to bed. It finds the line behind the first NaN, measures how close the learning rate is to diverging, and runs the checkpoint code before it matters.

```
pip install goodnight
goodnight train.py
```

## [Weightsmith](https://github.com/kaelvalen/weightsmith)

A visual workbench for model architectures: draw a typed graph, get readable PyTorch, train it on a local GPU. Its recorder, [trainscope](https://pypi.org/project/trainscope/), explains loss spikes and marks the node where the trouble started.

## Also

- [FC-NCA](https://github.com/kaelvalen/NCAMGP): wildfire spread with a small neural cellular automaton that cannot create or regrow fuel.
- [engram](https://github.com/kaelvalen/engram): one Mamba-2 and Gated Delta Rule backbone, tested on ECG, speech and images.
- [measure](https://github.com/kaelvalen/measure): Claude Code plugin that accepts a speedup only when an A/B benchmark proves it.
