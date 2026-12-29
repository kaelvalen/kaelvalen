# Mehmet Arda Hakbilen (kael valen)

I work on ML systems: catching training runs before they fail, and changing what a deployed model knows without retraining it. Ankara, Türkiye.

[portfolio](https://kaelvalen.vercel.app) · [email](mailto:mehmetardahakbilen2005@gmail.com) · [linkedin](https://www.linkedin.com/in/mehmet-arda-hakbilen-12aba6269/)

## [RELIC](https://github.com/kaelvalen/relic)

Gives a frozen language model a new fact and can take it back exactly. A second network reads the fact once and writes two things: a small weight part that makes the model say it, and a key that decides which questions switch the part on. The base model never changes and no text is added to its prompt. A fact takes about 57 KB and 0.11 s to write.

| Gemma 2 2B, 2000 facts stored at once | RELIC | Unedited |
| :-- | --: | --: |
| Says the fact on the sentence it was written with | 100% | 1.2% |
| Says it in another wording | 99.0% | 0.8% |
| Same subject, another fact: answer unchanged | 96.0% | |
| All facts removed: every answer is the unedited one | 100% | |

These are development readings; this version's exam on untouched facts is still to come. It is weaker on answers it never saw in training, where the network alone manages about half and the rest have to be trained, and on questions in Turkish, which it was never trained on, where 68% get the fact (823 other facts). The [repo](https://github.com/kaelvalen/relic) records the predictions that failed too.

## [goodnight](https://github.com/kaelvalen/goodnight)

Runs your real PyTorch training script for a few minutes before the long run and tells you whether you can go to bed. It finds the line behind the first NaN, measures how close the learning rate is to diverging, and runs the checkpoint code before it matters.

```
pip install goodnight
goodnight train.py
```

## [Weightsmith](https://github.com/kaelvalen/weightsmith)

A visual workbench for model architectures: draw a typed graph, get readable PyTorch, train it on a local GPU. Its recorder, [trainscope](https://pypi.org/project/trainscope/), explains loss spikes and marks the node where the trouble started.

## Also

- [FC-NCA](https://github.com/kaelvalen/NCAMGP): a small neural cellular automaton that models wildfire, tested inside a planner that decides where to clear fuel. Its plans had the lowest regret of six models in two simulators.
- [engram](https://github.com/kaelvalen/engram): one Mamba-2 and Gated Delta Rule backbone, tested on ECG, speech and images.
- [measure](https://github.com/kaelvalen/measure): Claude Code plugin that accepts a speedup only when an A/B benchmark proves it.
