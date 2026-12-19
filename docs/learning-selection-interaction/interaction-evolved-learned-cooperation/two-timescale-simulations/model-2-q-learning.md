---
id: simulations-model-2-q-learning
title: Model 2 - Q-learning
description: "Model 2 of the two-timescale simulations: the same framework as Model 1 with action-value (Q) learning instead of scalar trust, in one-shot and repeated play."
sidebar_position: 3
slug: /learning-selection-interaction/simulations/model-2
---

# Model 2 - Q-learning

Model 2 ([`two_timescale_q_learning.py`](https://github.com/doesburg11/EvolvedAndLearnedCooperation/blob/main/two_timescale_q_learning.py)) keeps the same two-timescale framework as Model 1 but replaces scalar trust with action-value learning, giving agents a more principled reinforcement-learning algorithm.

*Grade (2026-12-19).* By the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md), a demonstration with no level: neither part, cooperation arising or lasting, was tested by the framework's protocol. The run used one seed, did not start from low or rare cooperation, and introduced no named invaders ([Experiment Map](/evidence-so-far#experiment-map), entry "Two-timescale simulations").

*Status (2026-12-19): code faults found.* A fact-check found three faults in [`two_timescale_q_learning.py`](https://github.com/doesburg11/EvolvedAndLearnedCooperation/blob/main/two_timescale_q_learning.py). (1) The code sets `COOPERATE = 0` and `DEFECT = 1` and logs the mean action as "cooperation", so the logged value is the share of **defect** actions (sampled once per neighbour after the lifetime); the share of cooperative actions in that sample is 0.555 one-shot and 0.440 repeated. (2) In each game the partner's payoff gets the benefit and the cost twice. (3) Each agent plays about 4 games per round, against about 2 in Model 1. So Model 2's payoffs are on a different scale, and its comparisons with Models 1 and 3 are not valid until the code is fixed and rerun. The numbers and figures below are left as the code produced them.

## Key Findings

- The logged value the code calls "cooperation" (the share of defect actions, see the status note) ends at 0.445 one-shot and 0.560 repeated, in one seed.
- The repeated-play mean payoff is 611, but it is double counted and comes from about twice as many games as in Model 1, so it cannot be compared with Model 1's 313.
- Exploration stays fairly high in repeated play (ε about 0.11 at the end).
- In one-shot play, `initial_q_bias` evolved negative (−0.509). It sets the starting value of both actions, so it cannot favour cooperating by itself; untried partners default to cooperating only through the tie-break (`q_coop >= q_defect`).

## Learning During a Lifetime

Each agent stores partner-specific Q-values for both actions:

```python
Q[i, j, COOPERATE]
Q[i, j, DEFECT]
```

Updates follow temporal-difference learning:

```text
new Q = old Q + alpha * (reward + gamma * max future Q - old Q)
```

Action selection is epsilon-greedy: with probability ε the agent tries a random action, otherwise it picks the higher Q-value for that partner.

## Evolution Between Generations

Agents inherit and mutate four RL parameters:

- `exploration_rate` (`epsilon`)
- `learning_rate` (`alpha`)
- `discount_factor` (`gamma`)
- `initial_q_bias`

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
        <th>One-shot</th>
        <th>Repeated</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Final share of defect actions (the code labels it "cooperation rate")</td>
        <td>0.445</td>
        <td><strong>0.560</strong></td>
      </tr>
      <tr>
        <td>Final mean payoff (double counted, about 4 games per round)</td>
        <td>8.150</td>
        <td><strong>611.350</strong></td>
      </tr>
      <tr>
        <td>Final exploration rate</td>
        <td>0.581</td>
        <td>0.109</td>
      </tr>
      <tr>
        <td>Final learning rate</td>
        <td>0.353</td>
        <td>0.180</td>
      </tr>
      <tr>
        <td>Final discount factor</td>
        <td>0.621</td>
        <td>0.360</td>
      </tr>
      <tr>
        <td>Final initial Q-bias</td>
        <td>−0.509</td>
        <td>0.889</td>
      </tr>
    </tbody>
  </table>
</div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> Evolved parameter values and cooperation outcomes for Model 2 (Q-Learning) under one-shot and repeated interaction. The first row is the share of defect actions and the payoffs are double counted (see the status note); one seed.</figcaption>
</figure>

### One-Shot Interaction

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/q_one_shot_cooperation.png" width="70%" alt="Q-learning one-shot cooperation"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 2:</strong> Model 2 trajectory of the logged value in one-shot interaction. The figure's axis says cooperation, but because of the code fault it shows the share of defect actions; the figure is left as produced.</figcaption>
</figure>

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/q_one_shot_parameters.png" width="70%" alt="Q-learning one-shot parameters"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 3:</strong> Model 2 evolved Q-learning parameters in one-shot interaction.</figcaption>
</figure>

### Repeated Interaction

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/q_repeated_cooperation.png" width="70%" alt="Q-learning repeated cooperation"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 4:</strong> Model 2 trajectory of the logged value in repeated interaction. The figure's axis says cooperation, but because of the code fault it shows the share of defect actions; the figure is left as produced.</figcaption>
</figure>

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/q_repeated_parameters.png" width="70%" alt="Q-learning repeated parameters"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 5:</strong> Model 2 evolved Q-learning parameters in repeated interaction.</figcaption>
</figure>

## Summary

**What the run shows, as the code stands.** The logged value (the share of defect actions) ends at 0.445 one-shot and 0.560 repeated, and the mean payoff at 8.15 and 611, in one seed. Because the metric is inverted and the payoffs are double counted and come from about twice as many games, these numbers cannot be compared with Model 1 (0.98 cooperation, payoff 313) or Model 3. Earlier versions of this page drew such comparisons (Q-learning "nearly doubles" Model 1's payoff, cooperates less but earns more); they are withdrawn until the code is fixed and rerun.

**Exploration stays fairly high (ε about 0.11 at the end of repeated play).** Exploration in this code picks a uniformly random action. Nothing in the repository measures whether agents probe partners on purpose, detect or punish defectors faster, or value relationships more accurately.

**One reading, not tested here: humans may be closer to a learner that keeps some vigilance than to the trust model.** We don't cooperate unconditionally even with close partners, and we discount the future more heavily in unstable environments. This run cannot support or weaken that reading until Model 2 is fixed and rerun.

For the broader interpretation, see [Appendix: Strategic and psychological interpretation](./appendices#strategic-and-psychological-interpretation).

