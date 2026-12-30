---
id: ppo-study
title: PPO Study
description: "A case study of two independently trained PPO agents playing a finite repeated Prisoner's Dilemma, testing whether they converge to defection or keep cooperative patterns."
slug: /learned-cooperation/repeated-prisoners-dilemma/ppo-study
sidebar_position: 2
---

# Repeated Prisoner's Dilemma: PPO Study

This case study summarizes the [`LearnedCooperation`](https://github.com/doesburg11/LearnedCooperation) project, where two independently trained PPO agents repeatedly play a Prisoner's Dilemma game. The goal is to test whether learned behavior converges to persistent defection, cooperative conventions, or mixed horizon-dependent patterns.

## Environment and Learning Setup

- Environment: [`envs/repeated_prisoners_dilemma_env.py`](https://github.com/doesburg11/LearnedCooperation/blob/main/envs/repeated_prisoners_dilemma_env.py)
- Agents: `player_1` and `player_2`
- Actions: `0 = cooperate`, `1 = defect`
- Training algorithm: PPO (RLlib 2.54.0)
- Training style: independent learning with separate policies

Payoff matrix per round:

<figure style={{ textAlign: 'center' }}>
  <img src="/img/learned-cooperation/repeated-prisoners-dilemma/ppo-study/payoff-matrix.svg" alt="Prisoner's Dilemma payoff matrix" width="420" />
</figure>

Episodes run with a fixed horizon `n_rounds`, so each episode is a finite repeated game.

## Research Question and Hypotheses

The core question is whether independent PPO self-play recovers backward-induction-like defection in finite-horizon repeated play.

- H1 (game-theoretic target): behavior approaches early, persistent defection.
- H2 (RL behavior): cooperation may survive for substantial parts of an episode, with possible end-game defection or stable cooperative pockets.

A key caveat from the repository: independent PPO is not an equilibrium solver, so convergence to a Nash-consistent outcome is not guaranteed.

## Evaluation Strategy

The project reports:

- cooperation/defection rates,
- mean episode return,
- mean rounds per episode,
- multi-seed stability,
- unilateral defection-gain checks against fixed opponents.

It also includes two robustness workflows:

- `stability_sweep`: checks variance and stability across random seeds.
- `sweep_n_rounds_pd`: measures how cooperation changes as horizon length changes.

## Main Reported Fixed-Horizon Result (50 Rounds)

The README reports that for `n_rounds = 50`, both agents converge to all-defect behavior in evaluation:

- `mean_episode_reward`: `player_1 = 50.0`, `player_2 = 50.0`
- `cooperation_rate`: `player_1 = 0.0`, `player_2 = 0.0`
- `mean_rounds_per_episode`: `50.0`

This matches the finite-horizon all-defect baseline where each round yields `(D, D) -> (1, 1)`.

## Sweep Results: Cooperation vs Number of Rounds

The repository also reports a broader sweep across `n_rounds = 5..100` (step 5), using 20 seeds and 95% confidence intervals.

<figure style={{ textAlign: 'center' }}>
  <img src="/img/learned-cooperation/repeated-prisoners-dilemma/ppo-study/display-1.png" alt="Display 1: Mean cooperation rates across n_rounds with 95% confidence bands" width="1000" />
  <figcaption><strong>Display 1:</strong> Mean cooperation rates (20 seeds) across `n_rounds`, with 95% confidence bands.</figcaption>
</figure>

Key observations summarized from the README:

- Under two-sided testing against zero with Holm correction over 40 tests, no `(horizon, player)` result was significant at `alpha = 0.05` in the shown run.
- Mean cooperation stayed low at every horizon, at or below about 0.14.
- Somewhat higher means around `n=35`, `50`, `65`, and `75` are not significant after correction, and may be seed noise.
- The lowest settings were `n=5`, `10`, `15`, `25`.

*Grade (2026-12-19).* By the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md), no level, with a dilemma (by construction of the payoff matrix): arises failed (cooperation was not shown to rise); lasts and level 1 not tested ([Experiment Map](/evidence-so-far#experiment-map), entry "Repeated Prisoner’s Dilemma PPO").

## Interpretation

The sweep gives a null result: independent PPO self-play was not shown to learn cooperation at any horizon tested. The uneven pattern across horizons is not significant after correction, so it is not evidence of horizon-dependent conventions.

## Practical Takeaways

- Finite-horizon all-defect remains an important baseline and does emerge in some settings.
- Multi-seed analysis is necessary because single-seed outcomes can be misleading.
- Horizon length is worth treating as an experimental variable, although this sweep did not show a significant effect of it.
- Defection-gain checks are useful to test whether a policy pair is resistant to unilateral deviation.

## Limitations Noted by the Project

- Independent PPO optimizes against moving opponents and does not directly solve for Nash fixed points.
- Cooperation estimates are seed-sensitive at many horizons.
- Statistical correction across many tests can remove apparent single-condition significance.

Overall, the project supports a careful conclusion: in this finite repeated Prisoner's Dilemma, independent PPO was not shown to learn cooperation; the main 50-round run ended in all-defect, and no horizon in the sweep gave significant cooperation. This is a narrow setup, not a general impossibility result.

## Where to Go Next

If you want to continue from this MARL bridge toward broader cooperation questions:

1. [The Foerster et al. (2018) LOLA Replication](/learned-cooperation/foerster2018) — another version of the iterated Prisoner's Dilemma (discounted, with different payoffs), where agents that differentiate through their opponent's own learning step discover reciprocity instead of all-defect.
2. [Evolved Cooperation Theory](/evolved-cooperation) for inherited, across-generation dynamics.
3. [Nature and Nurture Combined: the Theory](/learning-selection-interaction/theory) for the full nature-nurture coupling.
4. [Cooperation](/cooperation-in-perspective) for a broader behavioral framing.

## References

- Foerster, J., Chen, R. Y., Al-Shedivat, M., Whiteson, S., Abbeel, P., and Mordatch, I. (2018). *Learning with opponent-learning awareness*. *Proceedings of AAMAS 2018*, 122–130.
- Schulman, J., Wolski, F., Dhariwal, P., Radford, A., & Klimov, O. (2017). *Proximal policy optimization algorithms*. arXiv:1707.06347. https://arxiv.org/abs/1707.06347
