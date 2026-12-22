# Mehmet Arda Hakbilen (kael valen)

I work on ML systems: catching training runs before they fail, and changing what a deployed model knows without retraining it. Ankara, Türkiye.

[email](mailto:mehmetardahakbilen2005@gmail.com) · [linkedin](https://www.linkedin.com/in/mehmet-arda-hakbilen-12aba6269/) · [portfolio: kaelvalen.vercel.app](https://kaelvalen.vercel.app)

---

## Now

### [RELIC](https://github.com/kaelvalen/relic): transactional knowledge updates for frozen language models

Knowledge editing writes facts into a model's weights, but then a single fact cannot be removed, the fact behind an answer cannot be named, and an update's effect on unrelated questions is hard to bound. RELIC keeps the base model frozen and stores each new fact as its own entry: a rank-2 LoRA adapter of 373 KB, trained with a KL penalty toward the base. No stored text enters the prompt. An adapter is admitted only if its divergence on 40 held-out canary prompts stays below a limit; a rejected one is retrained. A router whose parameters are fixed before any fact is stored applies at most one entry per query, so removal and attribution are exact by construction.

Pre-registered study, Qwen2.5-1.5B-Instruct, 400 CounterFact and 400 zsRE facts that no design decision had seen:

| | CounterFact | zsRE |
| :-- | --: | --: |
| Edit prompts answered | 99.5% | 97.8% |
| Paraphrases answered | 89.3% | 94.3% |
| Other questions about a stored subject that get a stored answer | 4.3% | not measured |
| Natural questions about a closely related attribute that get a stored answer | 18.1% | not measured |

On a separate store of 1000 CounterFact facts, all 100 removed facts return to the base model's answer.

This store missed its registered margin against the earlier one, which also put each fact in the prompt as a note: 2.0 points lower on CounterFact paraphrases, with a lower bound of -4.5 against a margin of -3. It is the default anyway, for the simpler design and a cheaper wrong route. For comparison, under the same chat template GRACE answers 2.0% of CounterFact paraphrases and WISE 10.5% (EasyEdit, 200 sequential edits), and neither can remove a single edit. The open problem is the leakage in the last row. The paper and every pre-registration record are in the repo.

### [goodnight](https://github.com/kaelvalen/goodnight): find out before you go to bed whether the training run will survive the night

goodnight runs your real training script, with the command you are about to launch, for a few minutes under a set of probes. It finds the line where the first NaN appears, replays the script at the schedule's peak learning rate and at twice that to measure the margin, extrapolates memory and disk growth, and forces the end-of-epoch code and a checkpoint round trip in the first minutes. The report separates what failed, what is a measured risk, and what it could not check, and ends in `Safe to sleep.` or `Don't go to bed yet.` It works with plain PyTorch loops, the Hugging Face Trainer and Lightning on a single device; distributed runs are not supported yet. `pip install goodnight`.

### [Weightsmith](https://github.com/kaelvalen/weightsmith): build, train and diagnose models from a graph

The source of truth is a typed graph, not code: shapes are checked as you draw, the graph compiles to plain PyTorch you can read and export, and it trains on a local GPU with every run identified by the hashes of its graph, config, data and seed. Variants diff against each other, LoRA and adapters are modifiers on a node, and Llama, Mistral, Qwen2, Mixtral, GPT-2, BERT, MPNet and Mamba checkpoints open as editable graphs.

Every run is recorded by [trainscope](https://pypi.org/project/trainscope/), its flight recorder for loss spikes (still on PyPI on its own). A CUSUM change-point detector catches gradual loss drift 5 to 20 steps before it turns into a full spike, with 0.0% false positives across 280+ held-out noise scenarios and 100% detection for drift from 0.10σ to 0.50σ. When a run fails, Weightsmith shows which layer moved first, whether it was activation kurtosis or a gradient explosion, marks the node that holds it on the canvas, and across runs answers which setting the failed ones share. trainscope started as a tool I needed during ENGRAM runs.

---

## Projects

### Machine learning and research
- [relic](https://github.com/kaelvalen/relic): transactional knowledge updates for frozen LMs. One KL-gated LoRA adapter per fact, a router fixed before any fact is stored, exact removal and attribution. PyTorch, PEFT.
- [goodnight](https://github.com/kaelvalen/goodnight): pre-flight check that runs your PyTorch training script for a few minutes before the long run. On PyPI.
- [weightsmith](https://github.com/kaelvalen/weightsmith): visual ML workbench. Typed graph IR → readable PyTorch → local GPU training → loss-spike diagnosis that points at the node. PyTorch, FastAPI, React.
- [trainscope](https://pypi.org/project/trainscope/): the post-mortem flight recorder for LLM training loss spikes inside weightsmith, still installable on its own. CUSUM change-point detection, HF and Lightning callbacks, on PyPI.
- [FC-NCA](https://github.com/kaelvalen/NCAMGP): wildfire spread with a neural cellular automaton whose update rule cannot produce negative or regrowing fuel. In simulation, 16k parameters reach the same error as a 266k-parameter masked U-Net on partial fuel thinning. Tested on two satellite benchmarks (NDWS, WildfireSpreadTS).
- [engram](https://github.com/kaelvalen/engram): hybrid linear-recurrent backbone, Mamba-2 SSD blocks interleaved 3:1 with Gated Delta Rule blocks, applied to PTB-XL, Speech Commands and sCIFAR-10 (312 tests).

### Systems and tools
- [measure](https://github.com/kaelvalen/measure): Claude Code plugin for performance work — profile first, prove a speedup with an interleaved A/B benchmark and a bootstrap CI.

---

## Stack

PyTorch for ML work, with Hugging Face Transformers and PEFT for the language-model experiments and Triton when there is no way around it. Rust and Go for systems (now and then C++), TypeScript and React for frontends.

<p align="center">
  <img src="https://raw.githubusercontent.com/kaelvalen/kaelvalen/metrics/github-metrics.svg" width="85%" alt="GitHub metrics" />
</p>
