---
id: mckee2023
title: The McKee et al. (2023) Reputation Replication
description: "A replication of McKee et al. (2023): whether an intrinsic motivation for reputation lets reinforcement learners in Cleanup show the group strategies seen in identifiable human groups."
sidebar_position: 3
slug: /learned-cooperation/mckee2023
---

import GithubLink from '@site/src/components/GithubLink';

# The McKee et al. (2023) Reputation Replication

<GithubLink href="https://github.com/doesburg11/SequentialSocialDilemmas" />

## 1. The Question the Paper Asks

<div className="site-box">McKee, Hughes, Zhu, Chadwick, Koster, Castañeda, Beattie, Graepel, Botvinick & Leibo (2023), *A Multi-Agent Reinforcement Learning Model of Reputation and Cooperation in Human Groups*, asks whether an intrinsic motivation for <strong>reputation</strong> — an aversion to having a worse standing than the group average — can, on its own, produce the same group coordination strategies that DeepMind's human participants showed when they could see each other's contributions (an <strong>identifiable</strong> condition) versus when they couldn't (<strong>anonymous</strong>).</div>

This is the **learned, reinforcement-learning analog of indirect reciprocity** — see [Indirect Reciprocity](/evolved-cooperation/indirect-reciprocity) for the evolutionary/analytical version of the same underlying idea (cooperation sustained by reputation rather than repeated one-on-one encounters), built with a Moran-process engine instead of deep RL. The paper found this in its agents and in groups of human participants: in the identifiable condition there was *more* cooperation, *less* territorial division of the shared resource and *more* turn-taking than in the anonymous condition — group-coordination strategies that emerge from reputation-seeking alone, with no other change to the environment or training setup.

It reuses the same **Cleanup** public-goods environment central to [Hughes et al. (2018)](/learned-cooperation/hughes2018) — a river that needs cleaning, an orchard whose regrowth depends on it — with an added reputation reward term and a manipulation of what each agent can observe about the group's contributions.

## 2. The Mechanism

Each agent's reward is its ordinary Cleanup reward plus a reputation term:

```
r_i = −α · max(c̄ − c_self, 0) − β · max(c_self − c̄, 0)
```

where `c_self` is the agent's own smoothed record of recent contributions (cleaning actions) and `c̄` is the group's mean. Falling behind the group average costs the larger `α`; exceeding it costs the smaller `β` — the term mostly punishes free-riding, with a lighter penalty for over-contributing. In the **identifiable** condition this term is added to reward as above; in **anonymous**, contributions are still tracked (for the metrics below) but this rebuild leaves the term out entirely. That is a simplification: in the paper the anonymous agents keep the term, but they only see the contributions of others within a limited distance.

Two metrics from the paper's own supplementary information are computed post-hoc from rollout trajectories to test the claim directly:

- **Territoriality** — whether the same group members tend to visit the same river locations (low) or whether agents stake out disjoint "territories" (high). The paper predicts identifiability *lowers* this.
- **Turn-taking** — a recency-weighted score over the sequence of agents entering the river. The paper predicts identifiability *raises* this, and that it's positively associated with collective return.

## 3. This Site's Replication

An implementation of the reputation mechanism and both metrics, layered on top of the [SequentialSocialDilemmas](https://github.com/doesburg11/SequentialSocialDilemmas) repository's Cleanup environment (an engineering port of the original open-source SSD codebase to Ray RLlib's current API stack — see that repository's own README for how it relates to [Leibo2017](/learned-cooperation/leibo2017) and [Hughes2018](/learned-cooperation/hughes2018)), is available there under `cleanup_reputation`.

## 4. Status: Training Collapsed Before Reputation Could Matter

<div className="site-box site-box--status">In the runs of 2026-09-09 this experiment did not produce meaningful cleaning behavior in <strong>either</strong> condition, so it could not test the paper's identifiable-vs-anonymous claim at all. A 6-run comparison (identifiable/anonymous × 3 repeat runs, training seed not set, PPO, 5 agents, 10M steps each) ends with near-zero return and near-zero successful cleaning across the board — split into two distinct patterns: total avoidance of the river (4 of 6 runs) versus agents occupying the river almost the entire episode and hardly cleaning it (the other 2: no successful cleaning in one, 3 successful cleanings in the other, in 1,000 steps). Investigation stopped there (2026-09-09).</div>

*Grade (2026-12-19).* By the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md), no level; dilemma not measured: arises inconclusive (cleaning never got started in any arm, so the claim could not be tested); lasts and level 1 not tested ([Experiment Map](/evidence-so-far#experiment-map), entry "McKee et al. (2023)").

Before this experiment could even be run, four real bugs in the underlying training/rollout pipeline had to be found and fixed — the pipeline had only ever been smoke-tested (random-policy only) before, never trained to completion. A control run of plain Cleanup, with the reputation mechanism entirely disabled, collapses the same way, so the collapse does not need the reputation term. The control used a different learning-rate schedule, so it is not a clean comparison. The environment's own punishment/sanctioning beam (firing costs the firer a small penalty; *being hit* costs the target a much larger one, roughly 50× an apple's reward) is a plausible explanation — an untrained, near-random policy would fire and get hit constantly, and that overwhelming penalty signal is a plausible route into a degenerate "never engage" policy before any cleaning behavior can be discovered — but this remains an unconfirmed hypothesis: no fire/hit telemetry was collected, and no ablation with the beam disabled has been run.

[Hughes et al. (2018)](/learned-cooperation/hughes2018)'s inequity aversion was tried in a different implementation of Cleanup, with a punishment beam of the same strength. There, in its earlier and shorter rounds, a plain baseline did learn to earn a small positive return, so the beam alone does not always block learning. That replication did not get a fair test either: its longer Cleanup run was stopped early, on 2026-12-17, before any registered test. Both cases are consistent with, but do not prove, a more basic lesson: a reward mechanism layered on an environment that a plain policy struggles to solve is unlikely to get a fair test.

## References

- McKee, K. R., Hughes, E., Zhu, T. O., Chadwick, M. J., Koster, R., Castañeda, A. G., Beattie, C., Graepel, T., Botvinick, M., & Leibo, J. Z. (2023). "A Multi-Agent Reinforcement Learning Model of Reputation and Cooperation in Human Groups." arXiv:2103.04982.
- Hughes, E., et al. (2018). "Inequity Aversion Improves Cooperation in Intertemporal Social Dilemmas." *NeurIPS 2018*.
- Nowak, M. A., & Sigmund, K. (1998). "Evolution of Indirect Reciprocity by Image Scoring." *Nature*, 393, 573–577.
