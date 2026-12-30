---
id: simulations-model-1-trust-learning
title: Model 1 - Trust Learning
description: "Model 1 of the two-timescale simulations: agents learn a trust value per partner while evolution selects the inherited parameters of that learning, in one-shot and repeated play."
sidebar_position: 2
slug: /learning-selection-interaction/simulations/model-1
---

# Model 1 - Trust Learning

Model 1 ([`two_timescale_reciprocity.py`](https://github.com/doesburg11/EvolvedAndLearnedCooperation/blob/main/two_timescale_reciprocity.py)) is the baseline two-timescale model: agents update a scalar trust value per partner within a lifetime, and evolution selects on the inherited parameters that shape that learning.

*Grade (2026-12-19).* By the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md), a demonstration with no level: neither part, cooperation arising or lasting, was tested by the framework's protocol. The run used one seed, started high (most agents cooperate with strangers from the start) and introduced no named invaders; the one-shot contrast below is consistent with a dilemma ([Experiment Map](/evidence-so-far#experiment-map), entry "Two-timescale simulations").

## Key Findings

- In one-shot interaction, cooperation falls to near zero (0.000 in the final generation, 0.01-0.10 in the ten before; one seed). Selection drives `trust_prior` strongly negative (−0.86) — innate suspicion is favored because unconditional cooperators are exploited with no chance to learn.
- In repeated interaction (80 rounds), cooperation reached about 98% within about 10 generations, crashed between about generations 29 and 52 (minimum 0.02 at generation 48), and stayed between about 90% and 99% from generation 53 on (one seed).
- `responsiveness` roughly doubled (from about 1.3 to ~2.46 in repeated play; `trust_prior` rose by a similar amount, from about 0.1 to 1.45). One reading is that agents who amplify learned trust reward cooperators and punish defectors more sharply, which helps lock in reciprocity; this was not tested (no ablation or lineage analysis).
- `learning_rate` stays low (0.10 one-shot, 0.19 repeated). One reading is that stable trust relationships are valuable, so fast forgetting is not favoured (not tested).
- One reading is that the two timescales reinforce each other: evolution shapes the parameters that make learning effective, and learning produces the cooperation signal that selection acts on. This was not tested (no run with learning or evolution switched off).

## Learning During a Lifetime

Each agent tracks partner-specific trust:

```python
learned_trust[i, j]
```

The decision score combines inherited tendency and learned partner history:

```python
score_i = trust_prior[i] + responsiveness[i] * learned_trust[i, j]
cooperate_i = score_i > 0.0
```

The trust update rule follows a Rescorla–Wagner style prediction-error update — see [Appendix: Rescorla–Wagner style learning](/learning-selection-interaction/simulations/appendices#rescorlawagner-style-learning).

## Evolution Between Generations

Agents with higher lifetime payoff are more likely to reproduce (a softmax of standardized payoff, selection strength 0.7). Offspring inherit and mutate:

- `trust_prior`
- `learning_rate`
- `responsiveness`

## Payoff Structure

Donation-game defaults:

- `benefit = 3.0`
- `cost = 1.0`

For ecological interpretation of why benefit can exceed cost in this abstraction, see [Appendix: Ecological realism of benefit > cost](./appendices#ecological-realism-of-benefit--cost).

For one-shot versus repeated scenario rationale, see [Appendix: Why compare one-shot and repeated interaction?](./appendices#why-compare-one-shot-and-repeated-interaction).

> **Cooperation theory context:** For how this model relates to direct/network reciprocity and which mechanisms are out of scope, see [Appendix: Cooperation mechanisms and model scope](/learning-selection-interaction/simulations/appendices#cooperation-mechanisms-and-model-scope).

## Results Summary

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--bordered site-table--striped">
    <colgroup>
      <col style={{ width: '33.33%' }} />
      <col style={{ width: '33.33%' }} />
      <col style={{ width: '33.33%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>Metric</th>
        <th>One-shot (<code>rounds=1</code>)</th>
        <th>Repeated (<code>rounds=80</code>)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Final cooperation rate</td>
        <td>0.000</td>
        <td><strong>0.979</strong></td>
      </tr>
      <tr>
        <td>Final mean payoff</td>
        <td>0.000</td>
        <td><strong>313.300</strong></td>
      </tr>
      <tr>
        <td>Final trust prior</td>
        <td>−0.864</td>
        <td>1.447</td>
      </tr>
      <tr>
        <td>Final learning rate</td>
        <td>0.095</td>
        <td>0.186</td>
      </tr>
      <tr>
        <td>Final responsiveness</td>
        <td>1.126</td>
        <td>2.459</td>
      </tr>
    </tbody>
  </table>
</div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> Evolved parameter values and cooperation outcomes for Model 1 (Trust Learning) under one-shot and repeated interaction.</figcaption>
</figure>

### One-Shot Interaction

Without repeated contact, agents cannot learn who cooperates. Reciprocity never gets off the ground and cooperation falls to near zero (0.000 in the final generation).

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/one_shot_cooperation.png" width="70%" alt="One-shot cooperation"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 2:</strong> Model 1 cooperation trajectory in one-shot interaction.</figcaption>
</figure>

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/one_shot_traits.png" width="70%" alt="One-shot traits"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 3:</strong> Model 1 evolved trait trajectories in one-shot interaction.</figcaption>
</figure>

### Repeated Interaction

With 80 rounds per generation, cooperation reached about 98% within about 10 generations, crashed between about generations 29 and 52, and stayed between about 90% and 99% from generation 53 on (one seed).

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/repeated_cooperation.png" width="70%" alt="Repeated cooperation"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 4:</strong> Model 1 cooperation trajectory in repeated interaction.</figcaption>
</figure>

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/repeated_traits.png" width="70%" alt="Repeated traits"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 5:</strong> Model 1 evolved trait trajectories in repeated interaction.</figcaption>
</figure>

## Summary

**In one-shot interaction, cooperation falls to near zero.** Evolution responds by driving `trust_prior` negative (−0.86): selection favors innate suspicion because unconditional cooperators are exploited. `responsiveness` stays moderate but is effectively irrelevant when there is nothing useful to learn in a single round.

**In repeated interaction, cooperation ends near 98%, after a crash between about generations 29 and 52 (one seed).** `trust_prior` rises to ~1.45 and `responsiveness` to ~2.46. One reading, not tested: agents who start out cooperative seed mutual cooperation with neighbors, and agents who amplify what they have learned become sharply conditional, rewarding cooperators and punishing defectors.

**The dip between about generations 29 and 52 (minimum 0.02 at generation 48) looks like an invasion, in this one seed.** One plausible reading: a defector lineage briefly spreads, trust collapses, and cooperation crashes; the population recovers, consistent with reciprocators with high `responsiveness` re-establishing cooperation faster than defectors can spread. Lineages were not tracked, so this reading was not tested.

**One reading is that the two timescales reinforce each other in the repeated case** (not tested: no run switches learning or evolution off). Learning makes cooperation individually rational *within* a lifetime. Evolution then favors the inherited traits (`trust_prior`, `responsiveness`) that make that learning work most effectively. In the one-shot case, the fast timescale provides no useful signal, so evolution strips away cooperative predispositions entirely.

## References

- No external references cited.
