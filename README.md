# Mehmet Arda Hakbilen (kael valen)

I work on ML systems: catching training runs before they fail, and changing what a deployed model knows without retraining it. Ankara, Türkiye.

[portfolio](https://kaelvalen.vercel.app) · [email](mailto:mehmetardahakbilen2005@gmail.com) · [linkedin](https://www.linkedin.com/in/mehmet-arda-hakbilen-12aba6269/)

## [RELIC](https://github.com/kaelvalen/relic)

Teaches a frozen language model a new fact and can later remove it exactly. Each fact is its own 144 KB adapter; the base model never changes and no stored text enters the prompt. A router applies at most one fact per question, so every answer can be traced to the fact behind it.

| Qwen2.5-1.5B-Instruct, 800 unseen facts | CounterFact | zsRE |
| :-- | --: | --: |
| Edit prompts answered | 100% | 99.3% |
| Paraphrases answered | 78.3% | 93.0% |
| Questions about another relation of the subject that wrongly get the stored answer | 2.8% | not measured |

This test was pre-registered and missed one of its eight criteria: CounterFact paraphrases, where the bar was 80%. The previous version answers 8.5 points more of them, but does more damage when a question reaches the wrong fact: it keeps 57.8% of the base model's correct answers, against 79.7% now. The [repo](https://github.com/kaelvalen/relic) records the predictions that failed too.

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
