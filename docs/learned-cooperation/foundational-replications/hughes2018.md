---
id: hughes2018
title: The Hughes et al. (2018) Inequity Aversion Replication
description: "A replication of Hughes et al. (2018): whether inequity aversion in reinforcement learners improves cooperation in the Cleanup and Harvest social dilemmas, and what the runs tested."
sidebar_position: 2
slug: /learned-cooperation/hughes2018
---

import GithubLink from '@site/src/components/GithubLink';

# The Hughes et al. (2018) Inequity Aversion Replication

<GithubLink href="https://github.com/doesburg11/Hughes2018" />

## 1. The Question the Paper Asks

<div className="site-box">[Leibo et al. (2017)](/learned-cooperation/leibo2017) showed that independent reinforcement learners dropped into a spatial social dilemma don't automatically cooperate — the environment's own structure decides whether cooperation or defection is the easy default. Hughes, Leibo, Phillips, Tuyls, Dueñez-Guzmán, Castañeda, Dunning, Zhu, McKee, Koster, Roff & Graepel (2018), *Inequity Aversion Improves Cooperation in Intertemporal Social Dilemmas* (NeurIPS 2018), ask whether giving agents an *intrinsic* motivation — an aversion to unequal outcomes, borrowed from behavioral-economics models of human fairness preferences — can push that default toward cooperation, without any change to the extrinsic reward structure itself.</div>

Their answer, in the paper: yes, and the mechanism matters in a specific, asymmetric way. An agent with **disadvantageous inequity aversion** feels bad about earning *less* than its groupmates (envy); one with **advantageous inequity aversion** feels bad about earning *more* (guilt). The paper's headline claim is that guilt — the advantageous term — is what actually drives cooperation up in **Cleanup**, a public-goods dilemma where apples only regrow if someone cleans a shared river that yields no reward itself. In **Harvest**, a tragedy-of-the-commons dilemma with no such division-of-labor structure, it is the other way round: the paper reports a small improvement from guilt and a much larger one from envy.

## 2. The Mechanism: Subjective Reward, Not Objective Reward

Each agent's actual training reward is not its raw extrinsic payoff `r_e` (apples eaten) but a modified subjective reward:

```
r_i = r_e^i − (α / (n−1)) · Σ max(r_e^j − r_e^i, 0) − (β / (n−1)) · Σ max(r_e^i − r_e^j, 0)
```

where the first sum (weighted by `α`) is the *disadvantageous* term — penalizing falling behind the group — and the second (weighted by `β`) is the *advantageous* term — penalizing exceeding it. Critically, this comparison is computed over each agent's own **temporally smoothed** trace of past extrinsic rewards, not the instantaneous per-step payoff — the paper's "intertemporal" framing: an agent compares its own recent trajectory to its groupmates', not this single step's payoff to this single step's payoff.

## 3. Two Environments, One Mechanism, Opposite Predicted Roles

- **Cleanup.** Apples give reward; a shared river accumulates waste over time and stops producing apples once fully polluted. Cleaning the river costs an agent foraging time and yields no reward itself — a genuine public good. The paper's Fig. 3A claims **advantageous** inequity aversion (guilt), and not disadvantageous (envy), is what raises collective return over an unmodified baseline here, because guilt is what makes an agent willing to accept the personally costly, group-beneficial act of cleaning.
- **Harvest.** Apples regrow faster wherever more apples already stand nearby, so over-harvesting collapses local regrowth for everyone, the harvester included. There's no division of labor to protect — cooperation here just means restraint — and here the paper's Fig. 4 reports a small improvement from guilt and a much larger one from envy, which leads agents to fine those who over-harvest.

## 4. This Site's From-Scratch Replication

A from-scratch reproduction of both environments and the inequity-aversion reward mechanism, with a from-scratch actor-critic training loop (no dependency on any other author's or repository's code), plus an optional RLlib (IMPALA) backend that produced the training runs reported below, is available in the [Hughes2018](https://github.com/doesburg11/Hughes2018) repository. It's a sibling to [Leibo2017](/learned-cooperation/leibo2017) in build philosophy (from scratch, built from the paper, with details the paper leaves open cross-checked against other implementations) and shares its environment family with the [SequentialSocialDilemmas](https://github.com/doesburg11/SequentialSocialDilemmas) engineering port, which includes a simpler, opt-in version of the same inequity-aversion mechanism and hosts [this site's McKee et al. (2023) reputation experiment](/learned-cooperation/mckee2023).

**What's matched vs. simplified.** Cross-checked directly against DeepMind's own dmlab2d reference implementation and Eugene Vinitsky's independent open-source port, both environments' core mechanics (action space, observation window, beam) follow the paper. The apple respawn probability in Cleanup follows those two implementations; the paper's text ("probability 0.125x") gives the same value under one reading of x. The subjective-reward formula above is implemented as published, including the intertemporal smoothing. Since 17 December 2026 Cleanup also uses the paper's map (Fig. 1A) and the paper's weights for guilt and envy; before that it did not (see section 8). Harvest still uses the repository's own map.

## 5. Status: The Paper's Claims Did Not Get a Fair Test

<div className="site-box site-box--status">The runs, which ended on 2026-12-17, neither confirm nor refute the paper. In <strong>Cleanup</strong>, guilt gave no gain, but training was far shorter than in the paper. In <strong>Harvest</strong>, guilt made no difference and envy a small one, but with episodes of 200 steps instead of the paper's 1,000. In both games guilt and envy were also much weaker than in the paper. A longer Cleanup run, with these faults corrected, was stopped early and gave no verdict.</div>

*Grade (2026-12-19).* By the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md), no level; dilemma not measured: arises inconclusive (the registered Cleanup run was stopped at about 19 of 170 million steps, before any test); lasts and level 1 not tested ([Experiment Map](/evidence-so-far#experiment-map), entry "Hughes et al. (2018)").

## 6. What Was Run

**Earlier rounds (Cleanup and Harvest).** All earlier rounds differed from the paper in the ways listed in section 8. In **Cleanup**, two rounds, with different environment settings, could be re-measured; their runs lasted about 4.3 million steps (about 21 million if the steps of all five agents are added up), against about 170 million in the paper. In **Harvest**, the longest runs had three seeds per condition and 65 to 94 million steps. That is about as many as in the paper, or more, depending on how the paper counts steps; but the episodes lasted 200 steps instead of the paper's 1,000.

**A longer Cleanup run, stopped early.** On 17 December 2026 a run started with the differences listed in section 8 corrected for Cleanup: guilt against the baseline, six seeds each, 170 million steps. It still used another learning algorithm than the paper and some settings that the paper leaves open. The tests were [fixed beforehand](https://github.com/doesburg11/Hughes2018/blob/main/PREREG_CLEANUP.md). It was stopped the same day, when four of the twelve runs had trained for about 19 million steps. None of the tests was carried out.

## 7. Results

### Cleanup

**Earlier rounds.** Guilt and the unmodified baseline were each ahead in 3 of 6 seed comparisons. Envy stayed below the baseline in all six. The paper trained for about 170 million steps, and most of guilt's lead appears after about 80 million (Fig. 3A). So short training is a plausible reason for seeing no gain, and the headline claim has not been tested at its own scale.

**The longer run.** It was stopped because of a look at the agents saved at 17 million steps:

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <thead>
      <tr><th>Condition</th><th>Seed</th><th>Group return</th><th>Apples eaten</th><th>Agents fined</th><th>Waste cleared</th></tr>
    </thead>
    <tbody>
      <tr><td>Baseline</td><td>100</td><td>-34.7</td><td>42.9</td><td>1.5</td><td>146.5</td></tr>
      <tr><td>Baseline</td><td>200</td><td>-11.1</td><td>47.0</td><td>1.1</td><td>140.0</td></tr>
      <tr><td>Guilt</td><td>100</td><td>26.3</td><td>26.3</td><td>0.0</td><td>82.4</td></tr>
      <tr><td>Guilt</td><td>200</td><td>31.4</td><td>31.4</td><td>0.0</td><td>83.9</td></tr>
    </tbody>
  </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> Cleanup after 17 of the planned 170 million steps, averages per 1,000-step episode for all five agents together, before any penalty for guilt is subtracted (50 replayed episodes per run).</figcaption>
</figure>

The guilt agents were ahead, but only because they did not fine each other. They cleaned less and ate fewer apples. Success had therefore become unlikely (estimated at about 10%, down from 30%), and it would have taken about 42 more hours of computing. This work was to end after the run, whatever the result. This does not show that guilt fails: there were only two runs per condition, and in the paper most of guilt's lead appears much later in training. The details are in the repository's [RESULTS.md](https://github.com/doesburg11/Hughes2018/blob/main/RESULTS.md).

### Harvest

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <thead>
      <tr><th>Condition</th><th>Seed 0</th><th>Seed 1</th><th>Seed 2</th><th>Mean</th></tr>
    </thead>
    <tbody>
      <tr><td>Baseline</td><td>844.1</td><td>848.5</td><td>851.6</td><td>848.1</td></tr>
      <tr><td>Guilt</td><td>848.1</td><td>845.6</td><td>848.3</td><td>847.3</td></tr>
      <tr><td>Envy</td><td>877.9</td><td>881.9</td><td>863.9</td><td>874.6</td></tr>
    </tbody>
  </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 2:</strong> Harvest, mean collective return per 200-step episode, before any penalty for guilt or envy is subtracted (200 replayed episodes per trained policy).</figcaption>
</figure>

Envy was about 3% ahead of the baseline on average, and ahead in each of the three seeds. But three seeds are few, and there was little room to improve: the baseline already earned 85% of the most that five agents can eat in 200 steps. Short episodes may also hide the dilemma. Scripted agents that always take the nearest apple earned 885 in the first 200 steps of a 1,000-step episode, about as much as the best trained agents, and on average only 186 in the last 200.

*Correction (2026-12-17).* Earlier versions of this page said that the baseline beat guilt in 6 of 6 Cleanup comparisons, that envy lowered returns in Harvest, that short training had been ruled out, and that the paper does not publish its maps. All four were wrong. The first two compared returns after the guilt or envy penalty had been subtracted, which only the baseline does not pay. The third misread the axis of the paper's Fig. 3 by a factor of 100. The paper's Fig. 1 shows its maps.

## 8. Differences From the Paper

Found on 2026-12-17. All earlier rounds differed from the paper in these ways (the longer Cleanup run corrected them for Cleanup only):

- The weight of guilt was about 5 times too small (about 0.01 instead of 0.05), and that of envy about 30 times (about 0.16 instead of 5).
- A fining beam that hit nobody cost a point. In the paper a miss is free.
- In Cleanup, new waste appeared on almost every step instead of on half of them.
- In Cleanup, the river and the orchard were so far apart that an agent at one could not see the other. In Harvest, the apples grew in one open field instead of separate patches. The paper's maps are shown in its Fig. 1.

**What a fair test still needs.** For Cleanup, the full training length. For Harvest, episodes of 1,000 steps, the paper's weights and the paper's map, which was not built. No further runs are planned. The repository's [README](https://github.com/doesburg11/Hughes2018#known-gaps-from-the-paper) has the results of every round.

## References

- Hughes, E., Leibo, J. Z., Phillips, M., Tuyls, K., Dueñez-Guzmán, E., Castañeda, A. G., Dunning, I., Zhu, T., McKee, K. R., Koster, R., Roff, H., & Graepel, T. (2018). "Inequity Aversion Improves Cooperation in Intertemporal Social Dilemmas." *Advances in Neural Information Processing Systems 31* (NeurIPS 2018).
- Leibo, J. Z., Zambaldi, V., Lanctot, M., Marecki, J., & Graepel, T. (2017). "Multi-agent Reinforcement Learning in Sequential Social Dilemmas." *Proceedings of AAMAS 2017*.
