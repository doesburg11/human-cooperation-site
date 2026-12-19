---
id: foerster2018
title: The Foerster et al. (2018) LOLA Replication
description: "A replication of Foerster et al. (2018), LOLA: whether learners that account for their opponent's learning step reach reciprocity in the Iterated Prisoner's Dilemma."
sidebar_position: 1
slug: /learned-cooperation/foerster2018
---

import GithubLink from '@site/src/components/GithubLink';

# The Foerster et al. (2018) LOLA Replication

<GithubLink href="https://github.com/doesburg11/Foerster2018" />

## 1. The Question the Paper Asks

<div className="site-box">The [PPO case study](/learned-cooperation/repeated-prisoners-dilemma/ppo-study) above found that independent reinforcement learners on a finite repeated Prisoner's Dilemma ended in all-defect at 50 rounds, and no horizon gave cooperation significantly above zero. Foerster, Chen, Al-Shedivat, Whiteson, Abbeel & Mordatch (2018), *Learning with Opponent-Learning Awareness* (AAMAS 2018), ask why: is defection simply what repeated matrix games produce under learning, or is it an artifact of each agent treating the other as a fixed, non-learning part of its environment? What changes if an agent's own update explicitly accounts for the fact that its opponent is about to take a learning step too?</div>

Their answer: a single additional term is enough. A **naive learner (NL)** does plain gradient ascent on its own expected return and, paired against another NL on the Iterated Prisoner's Dilemma (IPD), reliably converges to mutual defection — the same failure mode the PPO study above finds under an unrelated learning algorithm on another version of the iterated Prisoner's Dilemma (finite rounds there; discounted, with different payoffs here). **LOLA (Learning with Opponent-Learning Awareness)** instead differentiates its own expected return *through* a one-step lookahead of the opponent's anticipated gradient update — a genuinely second-order term, since it requires the gradient of a gradient. Two LOLA agents playing each other discover tit-for-tat-like reciprocity purely out of self-interest, with no communication, no built-in fairness notion, and no change to the payoff matrix.

## 2. The Mechanism: Differentiating Through the Opponent's Own Update

Both update rules act on the same closed-form quantity: because a memory-one strategy loses no generality against a memory-one opponent in these games, each agent's exact discounted value is available analytically as the solution of a small linear system over the four joint-outcome states, rather than needing to be estimated. The naive update is plain gradient ascent on that value, $\theta_{i+1} = \theta_i + \delta \nabla_\theta V(\theta_i)$. LOLA's update adds a correction term built from $\nabla_{\theta_1}\nabla_{\theta_2} V_2$ — the mixed second derivative of the *opponent's* value with respect to both agents' parameters — which is what lets a LOLA agent's own gradient step account for how its move will shape the opponent's next move, rather than treating that opponent as static.

The paper also derives a policy-gradient (REINFORCE) version of the same two update rules for when neither agent can evaluate the value function or its gradients exactly — the realistic deep-RL setting — trading the exact method's precision for the noise of score-function estimation from sampled rollouts.

## 3. Two Repeated Matrix Games, One Memory-One Policy Class

Both experiments reused here are dyadic **repeated matrix games**: the Iterated Prisoner's Dilemma and Iterated Matching Pennies, each agent's policy fully specified by 5 probabilities (cooperate/heads at the empty start state, plus one probability per joint-outcome state from the previous round: CC, CD, DC, DD). This is the same memory-one strategy representation classical direct-reciprocity theory uses for Tit-for-Tat, and the paper leans on Press & Dyson (2012)'s zero-determinant-strategy result to justify that a memory-one strategy loses nothing against a memory-one opponent. The strategies on this site's [Direct Reciprocity](/evolved-cooperation/direct-reciprocity) page (ALLC, ALLD, TFT, GTFT, WSLS) are memory-one strategies of the same kind; that page does not use the Press & Dyson result.

## 4. Relation to Direct Reciprocity

This is the **learned, gradient-based analog of direct reciprocity** — see [Direct Reciprocity](/evolved-cooperation/direct-reciprocity) for the evolutionary/analytical version of the same underlying idea (repeated dyadic interaction with memory sustaining reciprocal cooperation), built there with population-level Moran and Wright-Fisher dynamics instead of individual learning. The classical treatment asks which strategies survive selection in a population; LOLA asks whether reciprocity emerges from a single pair of self-interested learners, with no population and no selection at all. Both answers turn out to require an extra ingredient beyond "the game is repeated": the evolutionary version needs reciprocal strategies to be able to invade and resist invasion, and the learned version needs something functionally equivalent to LOLA's opponent-anticipation term — plain repeated interaction under naive gradient ascent, run here on the identical game, still collapses to permanent defection.

## 5. This Site's From-Scratch Replication

A from-scratch reproduction of both the exact-gradient and policy-gradient methods, using an independent PyTorch autograd implementation with no dependency on the paper authors' own released code (consulted read-only, afterward, only to cross-check hyperparameters and the construction of the second-order term), is available in the [Foerster2018](https://github.com/doesburg11/Foerster2018) repository. It's a sibling to [Leibo2017](/learned-cooperation/leibo2017) and [Hughes2018](/learned-cooperation/hughes2018) in build philosophy — from scratch, honest about gaps — though it sits earlier in the same learned-cooperation lineage: a repeated matrix game rather than a spatial Markov game, and the first follow-up listed by this site's [Repeated Prisoner's Dilemma](/learned-cooperation/repeated-prisoners-dilemma) PPO study (in that study, independent PPO was not shown to learn cooperation).

**What's matched vs. simplified.** The game definitions, the memory-one policy parameterization, the exact value function's role in both update rules, and the paper's own $\gamma$ values are all matched directly from the paper's text. The exact-gradient IPD experiment's step size ($\delta=\eta=0.5$) was corrected mid-project to the value the paper's own Table 4 caption states. That caption had been missed on the first reading; the cross-check against the authors' released code led to a second reading of the paper (the released code's own default, 1.0, did not reproduce Table 4) — see the repository's README for that whole investigation. The policy-gradient version's baseline is a simpler batch-mean/leave-one-out baseline rather than the paper's own learned critic, which is the main suspected cause of its noisier results.

**Status.** With exact gradients, Matching Pennies is reproduced closely, and the Prisoner's Dilemma qualitatively, with numbers close to the paper's but not exact. With policy gradients the results are noisier.

- **Matching Pennies:** two LOLA learners settle at the Nash equilibrium with almost no spread, while two naive learners keep cycling (spread 0.395, against 0.37 in the paper).
- **Prisoner's Dilemma, same kind of learner:** two naive learners end in mutual defection (-2.00 per step; paper -1.98). Two LOLA learners come close to mutual cooperation (-1.12 to -1.15; paper -1.06).
- **Prisoner's Dilemma, LOLA against a naive learner:** LOLA earns on average 0.26 more per step than the naive learner, the same gap as in the paper's Table 4. Both earn about 0.3 more per step than in the paper. An earlier version of this page said that the effect was smaller than the paper's. That was wrong: it compared the levels, not the gap.
- **Policy gradients:** two LOLA learners come close to the paper (-1.25 to -1.28; paper -1.17). LOLA against a naive learner is noisy, and only some runs show the advantage. The paper does not report this pairing.

One difference is unexplained: in the paper 20.8% of the naive pairs end up playing something like tit-for-tat, here none do. The repository's README gives all numbers and lists what was checked against the authors' own code.

*Grade (2026-12-19).* By the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md), no level, with a dilemma (by construction of the game): partial tests point to level 3 (cooperation rose against a mechanism-off arm of two naive learners, but not from a low start and without a benefit-removal control), so arises is not established; lasts and level 1 not tested ([Experiment Map](/evidence-so-far#experiment-map), entry "Foerster et al. (2018) LOLA").

## References

- Foerster, J., Chen, R. Y., Al-Shedivat, M., Whiteson, S., Abbeel, P., & Mordatch, I. (2018). "Learning with Opponent-Learning Awareness." *Proceedings of the 17th International Conference on Autonomous Agents and MultiAgent Systems* (AAMAS 2018), 122–130.
- Press, W. H., & Dyson, F. J. (2012). "Iterated Prisoner's Dilemma contains strategies that dominate any evolutionary opponent." *PNAS*, 109(26), 10409–10413.
- Axelrod, R., & Hamilton, W. D. (1981). "The Evolution of Cooperation." *Science*, 211(4489), 1390–1396.
