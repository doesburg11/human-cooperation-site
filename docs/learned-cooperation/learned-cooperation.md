---
id: learned-cooperation
title: Learned Cooperation
description: "An introduction to learned cooperation: cooperative behavior that arises within a lifetime through learning and plasticity, how it differs from evolved cooperation, and the case studies."
sidebar_position: 4
slug: /learned-cooperation
---

## Cooperation Within Lifetimes

Learned cooperation concerns how cooperative behavior can arise **within a lifetime** as agents adapt to repeated interaction, feedback, and changing local conditions.

<div className="site-box">
  <p style={{ margin: '0' }}><strong style={{ color: '#0F3368' }}>Working definition.</strong> Learned cooperation concerns the emergence and maintenance of cooperative behavior through within-lifetime learning and behavioral plasticity, rather than through differential survival and reproduction across generations alone.</p>
</div>

In this framework, agents:

- begin with no cooperative strategy,
- interact repeatedly with others,
- update their behavior based on experience and reward.

This process corresponds to **reinforcement learning (RL)** in artificial systems and **behavioral plasticity** in biological systems.

---

## From Fixed Strategies to Adaptive Policies

Classical evolutionary models of cooperation (e.g., kin selection, evolutionary game theory) assume that agents are born with **fixed strategies**. Cooperation spreads because cooperative strategies achieve higher reproductive success.

Learned cooperation differs fundamentally:

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <colgroup>
      <col style={{ width: '50%' }} />
      <col style={{ width: '50%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>Evolutionary cooperation</th>
        <th>Learned cooperation</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Strategy is fixed within lifetime</td>
        <td>Policy changes within lifetime</td>
      </tr>
      <tr>
        <td>Selection acts across generations</td>
        <td>Learning acts across interactions</td>
      </tr>
      <tr>
        <td>Fitness determines reproduction</td>
        <td>Reward shapes behavior</td>
      </tr>
      <tr>
        <td>Adaptation is population-level</td>
        <td>Adaptation is individual-level</td>
      </tr>
    </tbody>
  </table>
</div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> Contrasting features of evolutionary and learned cooperation.</figcaption>
</figure>

In principle, then, cooperation could emerge **without genetic relatedness or population selection**, through experience alone. On this site that has been supported only by partial tests (see [below](#learned-cooperation-in-predpreygrass) and the [Experiment Map](/evidence-so-far#experiment-map)).

---

## Reinforcement Learning as a Model of Plasticity

In reinforcement learning, an agent updates its policy $\pi(a \mid s)$ to maximize expected cumulative reward:

$$
\pi_{t+1} \leftarrow \pi_t + \alpha \nabla_\pi \mathbb{E}[R]
$$

Where:

- $s$ = state (local ecological context),
- $a$ = action (e.g., hunt, wait, share space),
- $R$ = reward (in PredPreyGrass: reproduction),
- $\alpha$ = learning rate.

Because reward depends on **interactions with other agents**, the learning problem is inherently social.

This creates:

- coordination dynamics,
- reciprocity-like behavior,
- role specialization,
- context-dependent cooperation.

---

## Learned Cooperation in Social Dilemmas

Multi-agent reinforcement learning studies suggest, in the settings they examine, that (a summary, not a systematic review; for two examples see [Leibo et al., 2017](/learned-cooperation/leibo2017) and [Foerster et al., 2018](/learned-cooperation/foerster2018)):

- Cooperation can emerge in repeated interactions
- It can be sensitive to exploration noise
- It may collapse under non-stationarity
- Stable cooperation may require spatial or temporal structure

Key mechanisms include:

### Direct Reciprocity Through Learning
Agents learn to cooperate because cooperative partners yield higher long-term reward.

### Coordination Learning
Agents learn complementary roles (e.g., blocking vs capturing).

### Conditional Cooperation
Policies become contingent on local context and recent interaction history.

These mechanisms do **not** require kinship or genetic selection.

---

## Sequential Social Dilemmas

In spatial and temporally extended environments, cooperation is not a single decision but a **policy over trajectories**.

This introduces:

- delayed benefits of cooperation,
- ecological feedback,
- group-level outcomes emerging from local learning.

Such settings are closer to natural systems than matrix games.

This distinction was formalized directly by Leibo, Zambaldi, Lanctot, Marecki & Graepel (2017): a **Sequential Social Dilemma** is a Markov game whose cooperative-vs-defecting *policies* — not atomic actions — reproduce the payoff inequalities of a classical matrix dilemma once you empirically extract them. See [The Leibo et al. (2017) Sequential Social Dilemmas](/learned-cooperation/leibo2017) for a from-scratch rebuild of their two environments (smoke-tested only; the paper's results not reproduced or tested) (Gathering, Wolfpack) and their independent-DQN method.

---

## Learned Cooperation in PredPreyGrass

[PredPreyGrass](/learning-selection-interaction/predpreygrass) studies learned cooperation under the constraint that:

> **Reproduction is the only reward.**

There are no explicit cooperation rewards.

Cooperation can therefore be learned only if it **increases survival and reproductive success during the agent’s lifetime**. What was tested (all three lines are closed):

- [Searching for Emergent Cooperation](/learning-selection-interaction/predpreygrass-continuous/emergent-cooperation) looked for prey swarming, predators holding back when prey are scarce, group hunting, a shared carcass and large prey that one predator cannot catch alone. No evidence of learned cooperation was found: cooperation did not arise (failed, in an exploratory test without a registered criterion).
- In [the stag hunt and restraint](/learning-selection-interaction/predpreygrass-continuous/stag-hunt), hunters learned to hunt together where it paid, above chance (a partial test pointing to level 3), but never learned to leave prey for later.
- In [a replicated stag hunt](/learning-selection-interaction/predpreygrass-continuous/deer-stag-hunt), an adult deer can be caught only by two hunters together, and in six pre-registered training runs hunters approached adult deer with a partner near more often than chance. Both hunters gain, so there is no dilemma: partial tests point to level 3 (arises).

The grades are in the [Experiment Map](/evidence-so-far#experiment-map).

---

## Instability and Social Dilemmas

Learned cooperation is often fragile.

Independent learners face:

- non-stationary environments (others are learning),
- credit assignment problems,
- temptation to defect.

This leads to:

- oscillations between cooperation and defection,
- metastable cooperative regimes,
- sensitivity to population density and resource levels.

Studying these instabilities is central to understanding when learning alone can sustain cooperation. For a fuller account of why multi-agent settings are structurally harder than single-agent RL — non-stationarity, credit assignment, partial observability, and more, worked through concretely in PredPreyGrass — see [Challenges of Multi-Agent Reinforcement Learning in PredPreyGrass](/learning-selection-interaction/marl-challenges-predpreygrass).

---

## Relation to Evolutionary Cooperation

Learned cooperation operates on a **faster timescale** than evolutionary selection.

This creates several possibilities:

- Learning can **enable** cooperation before evolution acts.
- Learning can **mask** fitness differences, slowing selection.
- Learning can **bias** evolutionary trajectories (Baldwin effect).

NB: The Baldwin effect describes how learning within lifetimes alters evolutionary selection across generations. Individuals that can learn beneficial behaviors achieve higher reproductive success, causing evolution to favor traits that make those behaviors easier to acquire. In this way, plasticity guides the direction of selection without requiring the inheritance of learned behavior.

PredPreyGrass provides a system in which both processes can be studied simultaneously.

---

## Research Questions

The study of learned cooperation in PredPreyGrass was organised around these questions:

- When does cooperation arise through learning alone, and when does it last, and under which ecological conditions? This is the framework's first question. On 2026-12-19 no learning experiment in PredPreyGrass reached a level; for two hunting lines partial tests point to level 3 (arises), and lasting was not tested.
- How stable is learned cooperation without selection?
- When do cooperative and defective policies coexist?
- How does population structure affect policy convergence?
- What role does plasticity play in enabling later evolutionary cooperation?

---

## Summary

Learned cooperation is:

- an individual-level adaptive process,
- driven by reinforcement from social interaction,
- capable of producing coordination and reciprocity without genetic relatedness,
- often unstable in the absence of evolutionary selection.

Understanding its dynamics is essential for explaining how cooperation can arise rapidly and how it interacts with slower evolutionary processes.

In PredPreyGrass, learned cooperation forms the **nurture component** of a two-timescale theory of cooperation.

## Learned Cooperation: From Defection to Cooperation

This section takes the **nurture** side of the nature and nurture of cooperation and competition: how cooperation can arise from learning.

### Why Start with Defection?

Cooperation is non-trivial. In many strategic settings, selfish behavior is the local default.
So the right starting point is:

- first explain why defection is often rational at first glance,
- then show when repeated interaction can change that logic,
- then test whether agents can discover that transition through learning.

### Logical Path for This Section

1. [Prisoner's Dilemma: defection as baseline](/learned-cooperation/prisoners-dilemma)
2. [Repeated Prisoner's Dilemma Theory: when reciprocity can become rational](/learned-cooperation/repeated-prisoners-dilemma)
3. [Repeated Prisoner's Dilemma PPO Study: independent PPO on the repeated game](/learned-cooperation/repeated-prisoners-dilemma/ppo-study)
4. [The Foerster et al. (2018) LOLA Replication: opponent-aware gradients turn another version of the iterated Prisoner's Dilemma into reciprocity](/learned-cooperation/foerster2018)
5. [The Leibo et al. (2017) Sequential Social Dilemmas: from atomic actions to policies over trajectories](/learned-cooperation/leibo2017)

### What This Gives You

By following this order, the reader sees:

- why cooperation is difficult,
- why repetition matters,
- how MARL can operationalize that theory,
- and where learned cooperation is stable vs fragile.

### Go Further Toward Cooperation

After this section, there are three natural directions:

1. **Toward broader social cooperation**: [Cooperation](/cooperation-in-perspective)
2. **Toward inherited cooperation (nature)**: [Evolved Cooperation Theory](/evolved-cooperation)
3. **Toward the bridge between both**: [Nature and Nurture Combined: the Theory](/learning-selection-interaction/theory)

## References

- Foerster, J., Chen, R. Y., Al-Shedivat, M., Whiteson, S., Abbeel, P., and Mordatch, I. (2018). *Learning with opponent-learning awareness*. *Proceedings of AAMAS 2018*, 122–130.
- Leibo, J. Z., Zambaldi, V., Lanctot, M., Marecki, J., and Graepel, T. (2017). *Multi-agent reinforcement learning in sequential social dilemmas*. *Proceedings of AAMAS 2017*, 464–473. arXiv:1702.03037
