---
id: ackley-littman-1991
title: Ackley & Littman (1991)
sidebar_position: 11
slug: /learning-selection-interaction/ackley-littman-1991
---

import GithubLink from '@site/src/components/GithubLink';

# Ackley & Littman (1991)

<GithubLink href="https://github.com/doesburg11/AckleyLittman1991" />

## 1. The question the paper asks

<div style={{ backgroundColor: '#EAF2FB', border: '1px solid #D6E4F5', padding: '0.4rem 1.25rem', margin: '0 0 1.5rem 0', color: '#1F2D3D' }}>David Ackley and Michael Littman's *"Interactions Between Learning and Evolution"* (1991) asks a concrete version of the question the [Baldwin effect](/learning-selection-interaction/baldwin-effect) raises abstractly: if you give artificial agents **both** a genome that evolves across generations **and** a reinforcement-learning mechanism that adapts within a single lifetime, does the combination outperform either mechanism alone — or pure chance?</div>

Hinton & Nowlan's 1987 model (see [Hinton & Nowlan (1987)](/learning-selection-interaction/hinton-nowlan-1987)) had already answered a narrower version of this with a bit-string "needle in a haystack" landscape and blind-guess learning. Ackley & Littman replace that abstraction with something much closer to a real agent: a neural-network-controlled creature that senses a 2D world, moves, eats, fights, and reproduces, with reinforcement learning driven by its own internally generated signal rather than an externally supplied reward.

## 2. World AL: the environment

The paper's artificial world — "World AL" — is a **100×100 non-toroidal grid** (the edges are walls, not wraparound) populated by two structurally different kinds of creature:

- **Agents** — the single *adaptive* species. Omnivorous: they eat plants, dead agents, and dead carnivores. Every agent carries a genome and a learning mechanism (below).
- **Carnivores** — a permanently *non-adaptive* species. No genome, no network, no learning — a hard-coded finite-state rule that seeks out the nearest visible agent and attacks it. Carnivores exist purely as selection pressure on the agent population; a new one spawns automatically every 200 steps, regardless of how many currently exist.

The grid also contains three static or semi-static features:

- **Plants** — the agents' food supply, growing back over time up to a crowding limit, with a reseed floor of 50 plants so the world never runs out entirely.
- **Trees** — shelter. One agent can occupy a tree at a time; carnivores cannot climb into a tree or attack an agent sheltered inside one.
- **Walls** — permanent obstacles; colliding with one damages the agent that walked into it.

Agents sense **4 cells in each of the four compass directions**; carnivores sense **6** — carnivores are deliberately given a longer perceptual range than their prey. An agent's input tells it which kind of object is closest in each direction and how close it is, whether it is sheltered in a tree, and its own health and energy. Each kind of object (wall, tree, plant, carnivore, agent) has its own four inputs, so an agent can tell a plant from a carnivore.

**Actions** are the same four-directional move set for both species, with the effect of an action determined entirely by what occupies the target cell: entering an empty cell, eating a plant or corpse, climbing into a tree, taking damage from a wall, or attacking whatever creature is there. Carnivores are structurally incapable of targeting a wall or an occupied tree — the rule is enforced by what the world allows them to attempt, not by a choice they make.

<figure style={{ margin: '0 0 1.25rem 0', textAlign: 'center' }}>
  <div style={{ width: '100%', maxWidth: '1180px', margin: '0 auto', overflow: 'hidden' }}>
    <div className="blue-banner">
      <div className="blue-banner-title">Summary of World AL</div>
      <div className="blue-banner-subtitle">Ackley &amp; Littman's (1991) environment: entities, a landscape closeup, and the input each agent receives.</div>
    </div>
    <img
      src="/img/learning-selection-interaction/interaction-evolved-learned-cooperation/ackley-littman-1991/world-al-summary.svg"
      alt="Display 1: Three-panel recreation of Figure 4 — world entities (walls, trees, plants, carnivores, agents), a closeup grid view of the southwest corner showing how those entities are arranged, and the input each agent receives (the closest object north, south, east and west, with separate inputs for each kind of object, plus in-tree status, health, energy and a constant bias unit), with a unit-value legend showing how magnitude is encoded as dot size"
      style={{ display: 'block', width: '100%', height: 'auto' }}
    />
  </div>
  <figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 1:</strong> Recreated from Ackley &amp; Littman's (1991) Figure 4 — world entities, an example landscape closeup, and the input each agent receives, simplified and redrawn for legibility.</figcaption>
</figure>

## 3. Agent architecture: two networks, two very different fates

The central architectural idea is that **each agent carries two separate single-layer networks**, and the two are treated completely differently by the algorithm:

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <colgroup>
      <col style={{ width: '18%' }} />
      <col style={{ width: '32%' }} />
      <col style={{ width: '20%' }} />
      <col style={{ width: '30%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>Network</th>
        <th>What it does</th>
        <th>Where it comes from</th>
        <th>What happens to it</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Evaluation network</strong></td>
        <td>Maps the agent's observation to a scalar "goodness" value — its own internal sense of how good its current situation is</td>
        <td>Fully genetically specified</td>
        <td>Fixed for the agent's entire life; never touched by learning</td>
      </tr>
      <tr>
        <td><strong>Action network</strong></td>
        <td>Maps the observation to action probabilities — what the agent actually does</td>
        <td>Genetically specified <em>initial</em> weights</td>
        <td>A live copy is made at birth and adjusted every step by reinforcement learning</td>
      </tr>
    </tbody>
  </table>
</div>
<figcaption className="site-table-caption"><strong>Display 2:</strong> The two networks each agent carries, and how evolution and learning treat each of them.</figcaption>
</figure>

This split is the whole point. The evaluation network is the genetically inherited **goal** — an innate, unlearnable sense of what "good" looks like. The action network is the **behavior** — how to act on that goal — and it is exactly the part evolution leaves unfinished, handing it to lifetime learning to fill in.

## 4. The learning rule: reinforcement from the agent's own goal, not an external reward

Ackley & Littman's agents never receive a reward signal from the environment. Instead, the reinforcement signal is generated entirely from the agent's own evaluation network, one step to the next:

> **R(t) = E(t) − E(t−1)**

In words: *am I better off now than I was a moment ago, by my own inherited sense of what "better" means?* If the evaluation score just rose, the action that was just taken gets reinforced; if it fell, that action gets discouraged.

The paper's own learning algorithm for applying this signal is **CRBP** (Complementary Reinforcement Back-Propagation) — a stochastic, threshold-based variant of backpropagation with separate learning rates for positive and negative reinforcement (η₊ and η₋), so the two directions can be tuned independently. The mechanism is: sample an action from the network's output probabilities, observe the resulting change in evaluation score, then nudge the action network's weights toward that action if the reinforcement was positive and away from it if negative — a form of complementary reinforcement learning that predates, and is structurally close to, the modern REINFORCE policy-gradient family.

## 5. The evolutionary layer: what gets inherited

At the genome level, each agent's evaluation-network and action-network weights are the heritable material, encoded in the paper as **redundant 4-bit-per-weight bit strings** rather than raw real numbers (84 weights, 336 bits). Reproduction between agents combines and mutates these bit strings in the usual genetic-algorithm way: crossover between two parents' genomes, followed by random mutation.

The critical architectural rule, and the one that makes this a genuine test of the Baldwin effect rather than Lamarckism, is:

**Reproduction copies the genome record — never the live, learning-adjusted action network.**

Whatever an agent's action network has learned during its life is discarded at death. Only the pre-learning genome (its *initial* action-network weights, plus the never-touched evaluation network) is passed on, subject to crossover and mutation. No information from the phenotype's lifetime experience ever crosses back into the genotype — the loop closes entirely through differential survival and reproduction, exactly as [the Baldwin effect requires](/learning-selection-interaction/baldwin-effect#3-the-mechanism-step-by-step).

## 6. The five conditions of the comparative study

To isolate what evolution and learning each contribute, the paper (and later replications of it) run the same world under five strategies that switch each mechanism on or off independently:

- **ERL** — evolution **and** learning combined: the full mechanism described above.
- **E** — evolution only: genomes evolve across generations, but the action network is never adjusted within a lifetime.
- **L** — learning only: each founding agent has its own random genome, and offspring copy it without crossover or mutation. Only within-lifetime reinforcement learning changes behaviour.
- **F** — fixed: neither evolution nor learning. Agents behave according to a static, unadapted network for the entire run.
- **B** — behave randomly: pure chance, agents choose actions with no learning and no meaningful evolved structure. The luck baseline.

Survival time under this comparative design is the paper's headline dependent variable — how long a population lasts before it dies out, up to 1,000,000 steps. The world is harsh: no more than 18% of all populations reached 10,000 steps, and 1.8% reached the limit (7 of 100 with both evolution and learning).

## 7. The headline finding, and why it was surprising

**Combined evolution-and-learning (ERL) produced far more long-surviving populations than evolution alone, learning alone, or no adaptation at all.** That part matches the expected story. What was surprising, by the paper's own account, is that **evolution alone did badly**: worse than learning alone, and even worse than agents that moved at random.

Ackley & Littman explain why learning did so well by what genes have to specify. In their words:

> "it can be much easier to specify goals than implementations—assuming, of course, the existence of a search and learning process adequate to fill in the details."

One inherited evaluation weight, such as "plants are good", can have the effect of setting the eight action weights involved in responding to plants.

In short: **genes encode *what to want*; learning fills in *how to get it*.** A genome that only has to encode a goal is searching a small, forgiving space. A genome that has to encode a complete, correct behavior policy directly — as the evolution-only condition requires, since nothing adjusts it during life — is searching a much larger and less forgiving one. The paper adds a second reason why evolution alone did badly: most random action networks die quickly, so a population dies out before it can evolve, or descends from a single survivor with little variation left.

## 8. Two further findings beyond the basic Baldwin effect

The paper goes past demonstrating the effect and probes *how* it shows up mechanistically, using a technique it introduces for the purpose.

**Functional-constraint analysis.** The paper applies this to one long-lived population, which lasted almost 9 million steps. For groups of genes, it measures how fast they change over the generations. A site under strong selective pressure gets *purged* of mutation — its value stays nearly constant across descendants, because deviating from it is costly. A site that doesn't matter for fitness drifts freely instead. Tracking this separately for evaluation-network sites versus action-network sites over the course of a run revealed a shift: **early** in a run, evaluation-network sites were the constrained ones — the learned goal was doing the fitness-relevant work. **Later**, action-network sites became constrained instead — the behavior itself had been genetically assimilated, meaning agents were now approaching food (or avoiding carnivores) instinctively, without needing to learn it each generation. The paper reads this shift, together with fitness models it made by hand for these genes, as the Baldwin effect. It is evidence from a single population, for genes about plants; for the genes about carnivores, the authors say that their data do not make a strong case.

**Shielding.** A second, subtler phenomenon the paper identifies: when an innate ability is critical enough that agents effectively *must* be born with it already working — instinctive predator-avoidance is the paper's example — the corresponding evaluation-network genes for that domain stop mattering for fitness at all, because the action network reflexively avoids danger regardless of what the evaluation network says about it. Those evaluation-network sites can then drift freely; some agents can genuinely evolve to prefer the sight of a carnivore, by their own internal evaluation score, while remaining just as fit as agents that correctly regard carnivores as bad — because their hard-wired action network never gives that preference a chance to matter. Shielding is a Baldwin-effect side-consequence that a purely genotype-level analysis would never surface, and one Hinton & Nowlan's simpler model has no room to produce.

## 9. Why this is a meaningfully different demonstration than Hinton & Nowlan

Both papers demonstrate the same underlying phenomenon, but the differences matter for anyone deciding which one to model after:

- Hinton & Nowlan's genome is a flat bit-string mapped directly onto a single-optimum fitness landscape, with learning reduced to blind guessing. Ackley & Littman's genome specifies **two functionally distinct neural networks** — a goal and a policy — situated inside an actual spatial ecology with predation, food scarcity, and shelter.
- Learning in Hinton & Nowlan is undirected trial-and-error with a binary hit/miss outcome. Learning in Ackley & Littman is a genuine reinforcement-learning rule, driven by a continuously varying, agent-generated evaluation signal — structurally much closer to how biological learning (hunger, pain, dopaminergic reward-prediction-error) actually works.
- Ackley & Littman's five-condition design (ERL/E/L/F/B) isolates evolution's and learning's separate contributions explicitly, rather than comparing only "with learning" against "without."
- The functional-constraint and shielding analyses give the Baldwin effect a *measurable*, lineage-level genetic signature, rather than leaving genetic assimilation as something inferred only from aggregate population fitness curves.

This is why, in the wider literature on computational demonstrations of the Baldwin effect (see [The Baldwin Effect, §4](/learning-selection-interaction/baldwin-effect#computational-demonstrations-beyond-hinton-nowlan)), Ackley & Littman (1991) is treated as the model that moves the phenomenon from an abstract search-landscape toy into something structurally closer to an evolving population of RL-capable agents in an ecology — precisely the direction this site's own [PredPreyGrass](/learning-selection-interaction/predpreygrass) work continues.

## 10. This site's from-scratch replication

A ground-up rebuild of World AL and the ERL architecture described above — using the numbers the paper publishes for the world (grid size, sensing ranges, carnivore spawn interval, plant reseed floor) and chosen values where the paper only describes them in words — is available in the [AckleyLittman1991](https://github.com/doesburg11/AckleyLittman1991) repository. Run at the paper's own comparative-study scale (5 conditions × 100 seeds × 1,000,000-step ceiling), it reproduces the paper's central result: evolution and learning together beat evolution alone, learning alone, no adaptation and random behavior (p < 0.00001 against all four, Mann-Whitney U, n = 100 seeds per condition). Learning alone also beat evolution alone (p = 0.004), as in the paper.

**Where it differs from the paper** (checked again on 2026-12-17):

- **What agents see.** The paper's agents can tell the kinds of objects apart. Here each direction gives one number, how close the nearest object is, whatever it is. An inherited goal such as "plants are good" cannot be expressed through sight, so the rebuild supports the paper's main outcome but does not test its explanation.
- **Survival is much easier.** Here 83 of 100 populations with evolution and learning lasted the full million steps, against 7 of 100 in the paper. The paper does not publish its energy, damage and growth values. After a first full study in which no population lasted (0 of 500), several chosen values were changed.
- **Evolution alone did better than random behavior** (p = 0.0007). In the paper it did worse. The reason is not known.
- **The learning rule** is a standard REINFORCE update instead of the paper's CRBP, and **the genome** is a list of real numbers with Gaussian mutation instead of 4-bit weights.

The same architecture — an evolved evaluation network paired with a live-learned action network, reproduction reading only from the genome record — is used in the [Darwin/Baldwin Trial Log](/learning-selection-interaction/darwin-baldwin-trial-log), where the 500-run study above is Trial 12. It ran in this rebuilt World AL, not in the project's own predator-prey-grass ecology. It was the first trial in that log to produce a statistically decisive positive result, after ten null or inconclusive trials and one positive control with a weak signal, all on a different, shared-policy architecture. Trial 13 later carried the architecture into the project's own ecology, to ask a different question: whether the reward that evolves matches the fitness it is selected for.

## References

- Ackley, D. H., & Littman, M. L. (1991). "Interactions Between Learning and Evolution." In C. G. Langton, C. Taylor, J. D. Farmer, & S. Rasmussen (Eds.), *Artificial Life II*, 487–509. Addison-Wesley.
- Hinton, G. E., & Nowlan, S. J. (1987). "How Learning Can Guide Evolution." *Complex Systems*, 1(3), 495–502.
- Baldwin, J. M. (1896). "A New Factor in Evolution." *The American Naturalist*, 30(354), 441–451 & 536–553.
