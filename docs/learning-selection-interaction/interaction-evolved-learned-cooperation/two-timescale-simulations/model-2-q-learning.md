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

*Correction (2026-12-19).* A fact check found two bugs in [`two_timescale_q_learning.py`](https://github.com/doesburg11/EvolvedAndLearnedCooperation/blob/main/two_timescale_q_learning.py): the logged "cooperation" averaged the action codes and, since `COOPERATE = 0`, was really the share of defections, and the partner's benefit and cost were added to its payoff twice per game. Both are fixed and covered by tests, and the model was rerun. Because selection acts on payoff, the whole run changed. The earlier numbers (0.445 and 0.560, payoff 611) and the comparisons built on them are withdrawn. The script now also logs the share of cooperative acts during play.

## Key Findings

- In repeated play agents cooperated in 63% of their acts during the last lifetime, about as often as in one-shot play (62%), in one seed. Across seeds 1 to 10 (descriptive) the means were 0.62 repeated and 0.58 one-shot, higher with repetition in 7 of 10 seeds: the observed mean difference was small in these ten seeds.
- Model 1's trust learners cooperated more in repeated play (98% of acts against 63%) and earned more per act (1.96 against 1.26), one seed each. Total payoffs (313 and 403) are not comparable, because Model 2 agents play about twice as many games (about 4 acts per round against about 2).
- Exploration fell to about 0.09 in repeated play and rose to about 0.61 in one-shot play (it started between 0.1 and 0.5).
- The one-shot case is not strictly one-shot: each pair meets twice per round, once in each direction, with a Q-update in between.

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
        <td>Cooperation during play (share of acts in the last lifetime)</td>
        <td>0.623</td>
        <td><strong>0.630</strong></td>
      </tr>
      <tr>
        <td>Cooperation, post-lifetime sample (one action per agent and neighbour)</td>
        <td>0.505</td>
        <td>0.480</td>
      </tr>
      <tr>
        <td>Final mean payoff (about 4 acts per round)</td>
        <td>4.980</td>
        <td><strong>403.120</strong></td>
      </tr>
      <tr>
        <td>Final exploration rate</td>
        <td>0.611</td>
        <td>0.091</td>
      </tr>
      <tr>
        <td>Final learning rate</td>
        <td>0.359</td>
        <td>0.209</td>
      </tr>
      <tr>
        <td>Final discount factor</td>
        <td>0.531</td>
        <td>0.469</td>
      </tr>
      <tr>
        <td>Final initial Q-bias</td>
        <td>−0.439</td>
        <td>0.729</td>
      </tr>
    </tbody>
  </table>
</div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> Evolved parameter values and cooperation outcomes for Model 2 (Q-Learning) under one-shot and repeated interaction, corrected code (2026-12-19), seed 42. Each cooperative act adds b − c = 2 to total payoff, so 403 over 80 rounds of about 4 acts is 1.26 per act.</figcaption>
</figure>

### One-Shot Interaction

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/q_one_shot_cooperation.png" width="70%" alt="Q-learning one-shot cooperation"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 2:</strong> Model 2 cooperation in one-shot interaction, corrected code: share of cooperative acts during play and the post-lifetime sample.</figcaption>
</figure>

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/q_one_shot_parameters.png" width="70%" alt="Q-learning one-shot parameters"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 3:</strong> Model 2 evolved Q-learning parameters in one-shot interaction.</figcaption>
</figure>

### Repeated Interaction

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/q_repeated_cooperation.png" width="70%" alt="Q-learning repeated cooperation"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 4:</strong> Model 2 cooperation in repeated interaction, corrected code: share of cooperative acts during play and the post-lifetime sample.</figcaption>
</figure>

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/q_repeated_parameters.png" width="70%" alt="Q-learning repeated parameters"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 5:</strong> Model 2 evolved Q-learning parameters in repeated interaction.</figcaption>
</figure>

## Summary

**Q-learning cooperated in about 60% of its acts, with or without repetition.** On seed 42 the share was 0.63 in repeated and 0.62 in one-shot play; over seeds 1 to 10 repetition raised it a little on average (0.62 against 0.58). Exploration in this code is a uniformly random action; one plausible reason cooperation stays well below Model 1's is that exploratory acts are coin flips, but this was not tested.

**No trade-off with Model 1 is shown.** Earlier versions of this page said Q-learning cooperates less but earns more than trust learning. That rested on the two bugs. With them fixed, trust learning cooperated more and earned more per act, one seed each.

**One reading, not tested here: humans may be closer to a learner that keeps some vigilance than to the trust model.** We don't cooperate unconditionally even with close partners, and we discount the future more heavily in unstable environments. These runs do not show that such vigilance pays.

For the broader interpretation, see [Appendix: Strategic and psychological interpretation](./appendices#strategic-and-psychological-interpretation).

## References

- No external references cited.
