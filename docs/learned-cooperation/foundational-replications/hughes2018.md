---
id: hughes2018
title: The Hughes et al. (2018) Inequity Aversion Replication
sidebar_position: 2
slug: /learned-cooperation/hughes2018
---

import GithubLink from '@site/src/components/GithubLink';

# The Hughes et al. (2018) Inequity Aversion Replication

<GithubLink href="https://github.com/doesburg11/Hughes2018" />

## 1. The question the paper asks

<div style={{ backgroundColor: '#EAF2FB', border: '1px solid #D6E4F5', padding: '0.4rem 1.25rem', margin: '0 0 1.5rem 0', color: '#1F2D3D' }}>[Leibo et al. (2017)](/learned-cooperation/leibo2017) showed that independent reinforcement learners dropped into a spatial social dilemma don't automatically cooperate — the environment's own structure decides whether cooperation or defection is the easy default. Hughes, Leibo, Phillips, Tuyls, Dueñez-Guzmán, Castañeda, Dunning, Zhu, McKee, Koster, Roff & Graepel (2018), *Inequity Aversion Improves Cooperation in Intertemporal Social Dilemmas* (NeurIPS 2018), ask whether giving agents an *intrinsic* motivation — an aversion to unequal outcomes, borrowed from behavioral-economics models of human fairness preferences — can push that default toward cooperation, without any change to the extrinsic reward structure itself.</div>

Their answer, in the paper: yes, and the mechanism matters in a specific, asymmetric way. An agent with **disadvantageous inequity aversion** feels bad about earning *less* than its groupmates (envy); one with **advantageous inequity aversion** feels bad about earning *more* (guilt). The paper's headline claim is that guilt — the advantageous term — is what actually drives cooperation up in **Cleanup**, a public-goods dilemma where apples only regrow if someone cleans a shared river that yields no reward itself. In **Harvest**, a tragedy-of-the-commons dilemma with no such division-of-labor structure, it is the other way round: the paper reports a small improvement from guilt and a much larger one from envy.

## 2. The mechanism: subjective reward, not objective reward

Each agent's actual training reward is not its raw extrinsic payoff `r_e` (apples eaten) but a modified subjective reward:

```
r_i = r_e^i − (α / (n−1)) · Σ max(r_e^j − r_e^i, 0) − (β / (n−1)) · Σ max(r_e^i − r_e^j, 0)
```

where the first sum (weighted by `α`) is the *disadvantageous* term — penalizing falling behind the group — and the second (weighted by `β`) is the *advantageous* term — penalizing exceeding it. Critically, this comparison is computed over each agent's own **temporally smoothed** trace of past extrinsic rewards, not the instantaneous per-step payoff — the paper's "intertemporal" framing: an agent compares its own recent trajectory to its groupmates', not this single step's payoff to this single step's payoff.

## 3. Two environments, one mechanism, opposite predicted roles

- **Cleanup.** Apples give reward; a shared river accumulates waste over time and stops producing apples once fully polluted. Cleaning the river costs an agent foraging time and yields no reward itself — a genuine public good. The paper's Fig. 3A claims **advantageous** inequity aversion (guilt), and not disadvantageous (envy), is what raises collective return over an unmodified baseline here, because guilt is what makes an agent willing to accept the personally costly, group-beneficial act of cleaning.
- **Harvest.** Apples regrow faster wherever more apples already stand nearby, so over-harvesting collapses local regrowth for everyone, the harvester included. There's no division of labor to protect — cooperation here just means restraint — and here the paper's Fig. 4 reports a small improvement from guilt and a much larger one from envy, which leads agents to fine those who over-harvest.

## 4. This site's from-scratch replication

A from-scratch reproduction of both environments and the inequity-aversion reward mechanism, with an independent actor-critic training loop (no dependency on any other author's or repository's code), is available in the [Hughes2018](https://github.com/doesburg11/Hughes2018) repository. It's a sibling to [Leibo2017](/learned-cooperation/leibo2017) in build philosophy (from-scratch, paper text only) and shares its environment family with the [SequentialSocialDilemmas](https://github.com/doesburg11/SequentialSocialDilemmas) engineering port, which includes a simpler, opt-in version of the same inequity-aversion mechanism and hosts [this site's McKee et al. (2023) reputation experiment](/learned-cooperation/mckee2023).

**What's matched vs. simplified.** Cross-checked directly against DeepMind's own dmlab2d reference implementation and Eugene Vinitsky's independent open-source port, both environments' core mechanics (action space, observation window, beam) follow the paper. The apple respawn probability in Cleanup follows those two implementations, which agree with each other but not with the paper's text. The subjective-reward formula above is implemented as published, including the intertemporal smoothing. Since 17 December 2026 Cleanup also uses the paper's map (Fig. 1A) and the paper's weights for guilt and envy; before that it did not (see section 5). Harvest still uses the repository's own map.

## 5. Status: the paper's claims have not had a fair test yet

<div style={{ backgroundColor: '#EAF2FB', border: '1px solid #D6E4F5', padding: '0.4rem 1.25rem', margin: '0 0 1.5rem 0', color: '#1F2D3D' }}>The runs so far neither confirm nor refute the paper. In <strong>Cleanup</strong>, guilt gave no gain, but training was far shorter than in the paper. In <strong>Harvest</strong>, guilt made no difference and envy a small one, but with episodes of 200 steps instead of the paper's 1,000. In both games guilt and envy were also much weaker than in the paper. A Cleanup run at the paper's length, with these faults corrected, started on 17 December 2026.</div>

**Cleanup.** In the two rounds that could be re-measured, with different environment settings, guilt and the unmodified baseline were each ahead in 3 of 6 seed comparisons. Envy stayed below the baseline in all six. These runs lasted about 4.3 million steps (about 21 million if the steps of all five agents are added up). The paper trained for about 170 million, and most of guilt's lead appears after about 80 million (Fig. 3A). So short training is a plausible reason for seeing no gain, and the headline claim has not been tested at its own scale.

**Harvest.** The longest runs had three seeds per condition and 65 to 94 million steps. That is about as many as in the paper, or more, depending on how the paper counts steps.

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
  <figcaption className="site-table-caption"><strong>Display 1:</strong> Harvest, mean collective return per 200-step episode, before any penalty for guilt or envy is subtracted (200 replayed episodes per trained policy).</figcaption>
</figure>

Envy was about 3% ahead of the baseline on average, and ahead in each of the three seeds. But three seeds are few, and there was little room to improve: the baseline already earned 85% of the most that five agents can eat in 200 steps. Short episodes may also hide the dilemma. Scripted agents that always take the nearest apple earned 885 in the first 200 steps of a 1,000-step episode, about as much as the best trained agents, and on average only 186 in the last 200.

**Correction (2026-12-17).** Earlier versions of this page said that the baseline beat guilt in 6 of 6 Cleanup comparisons, that envy lowered returns in Harvest, and that short training had been ruled out. All three were wrong. The first two compared returns after the guilt or envy penalty had been subtracted, which only the baseline does not pay. The third misread the axis of the paper's Fig. 3 by a factor of 100.

**More differences from the paper, found on 2026-12-17.** All runs above also differed from the paper in these ways:

- The weight of guilt was about 5 times too small (about 0.01 instead of 0.05), and that of envy about 30 times (about 0.16 instead of 5).
- A fining beam that hit nobody cost a point. In the paper a miss is free.
- In Cleanup, new waste appeared on almost every step instead of on half of them.
- In Cleanup, the river and the orchard were so far apart that an agent at one could not see the other. In Harvest, the apples grew in one open field instead of separate patches. Earlier versions of this page said that the paper does not publish its maps, but its Fig. 1 shows them.

**What a fair test needs.** For Cleanup, the settings that the paper states and training as long as the paper's. That test is under way, with a different learning algorithm and some settings that the paper leaves open: guilt against the baseline, six seeds each, 170 million steps, with the tests and the pass bars [fixed beforehand](https://github.com/doesburg11/Hughes2018/blob/main/PREREG_CLEANUP.md). It stops halfway if guilt is not ahead by then. For Harvest, episodes of 1,000 steps, the paper's weights and the paper's map, which is not built yet. The repository's [README](https://github.com/doesburg11/Hughes2018#known-gaps-from-the-paper) has the results of every round.

## References

- Hughes, E., Leibo, J. Z., Phillips, M., Tuyls, K., Dueñez-Guzmán, E., Castañeda, A. G., Dunning, I., Zhu, T., McKee, K. R., Koster, R., Roff, H., & Graepel, T. (2018). "Inequity Aversion Improves Cooperation in Intertemporal Social Dilemmas." *Advances in Neural Information Processing Systems 31* (NeurIPS 2018).
- Leibo, J. Z., Zambaldi, V., Lanctot, M., Marecki, J., & Graepel, T. (2017). "Multi-agent Reinforcement Learning in Sequential Social Dilemmas." *Proceedings of AAMAS 2017*.
