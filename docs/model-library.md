---
id: model-library
title: Model Library
description: A complete catalog of every simulation model on the site, organized by family, with what each one tests and a link to explore it.
slug: /model-library
---

# Model Library

[Evidence So Far](/evidence-so-far) tracks how confident the site is in each result. This page is the complementary map: every simulation model on the site, organized by family, with what each one tests and a link to go read it. Use it to find a specific model rather than to judge how conclusive it is. For what the evolved-cooperation models suggest when read together, in plain terms, see [Evolved Cooperation](/evolved-cooperation#in-plain-terms).

## How to Read This Page

Each table has an **Adaptation** column that says what kind of process the model runs:

- **Evolution** — selection on an inherited trait or strategy across generations, with no within-lifetime learning.
- **Learning** — within-lifetime adaptation only, with no evolutionary component.
- **Evolution + Learning** — both act together, which is the site's central two-timescale claim.

## Nowak Mechanisms

Five thin wrappers over a shared Moran-process engine, one per classical mechanism for the evolution of cooperation identified in Nowak (2006).

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <colgroup>
        <col style={{ width: '13%' }} />
        <col style={{ width: '23%' }} />
        <col style={{ width: '44%' }} />
        <col style={{ width: '20%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Model</th>
          <th>Adaptation</th>
          <th>What it demonstrates</th>
          <th>Explore</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Kin Selection</td>
          <td>Evolution</td>
          <td>Cooperation spreads when benefit routed to relatives, weighted by relatedness, exceeds its private cost — Hamilton's rule <code>rB &gt; C</code>. In the original model's spread-from-rare runs a helper keeps part of its own benefit, so the result is weak altruism, which the site's definition does not count as kin selection (step 1 of the stepwise table); variants with a real net cost to the helper did not spread there, but did in later steps of the Kin Selection Ladder below (step 2, costly help to neighbours; steps 3 and 4, care for own offspring; step 5 in a ported empty-site island model). The site's broad definition of kin selection (offspring included), the stepwise table of what has and has not been achieved towards kin selection in a full ecological setting, and the ladder in detail are on <a href="/evolved-cooperation/kin-selection-progress">Kin Selection: Definition and Progress</a>.</td>
          <td><a href="/evolved-cooperation/kin-selection">Kin Selection: the Moran Model</a></td>
        </tr>
        <tr>
          <td>Direct Reciprocity</td>
          <td>Evolution</td>
          <td>Cooperation sustained by repeated encounters: a cooperator can reward or punish the same partner next round, but only if they meet again. A stepwise ladder towards a predator-prey-grass ecology, each rung against a shuffled-memory control, is on <a href="/evolved-cooperation/direct-reciprocity-progress">Direct Reciprocity: Definition and Progress</a> (all main rungs through 13d met with a gift worth three times its cost; closed 2026-12-08 after gifts that only move energy failed in three pilots; a port into the PredPreyGrass world stopped at its first screen, so direct reciprocity is not established there).</td>
          <td><a href="/evolved-cooperation/direct-reciprocity">Direct Reciprocity</a></td>
        </tr>
        <tr>
          <td>Indirect Reciprocity</td>
          <td>Evolution</td>
          <td>Cooperation sustained by reputation: agents help others whose public reputation signals they are good cooperators, without needing repeated encounters. In the ladder's fixed-population, cooperative-start test, public-record maintenance with mutation met its endpoint, while the tested private-view condition did not.</td>
          <td><a href="/evolved-cooperation/indirect-reciprocity-progress">Indirect Reciprocity</a></td>
        </tr>
        <tr>
          <td>Network Reciprocity</td>
          <td>Evolution</td>
          <td>Cooperation sustained by spatial structure: local-neighborhood interaction lets cooperator clusters form and shield each other from exploitation.</td>
          <td><a href="/evolved-cooperation/network-reciprocity">Network Reciprocity</a></td>
        </tr>
        <tr>
          <td>Group Selection</td>
          <td>Evolution</td>
          <td>A second level of selection on top of individual competition: the most successful group is periodically copied into the least successful group.</td>
          <td><a href="/evolved-cooperation/group-selection">Group Selection</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> The five Nowak mechanisms, all built on the shared <a href="/evolved-cooperation/interaction-kernel">Interaction Kernel</a> routing engine.</figcaption>
</figure>

## Ecological Models

Three case studies that embed a cooperation problem inside a spatial, ecological setting rather than an abstract Moran process, plus the kin-selection ladder, which rebuilds the Moran kin-selection model step by step towards such a setting. (Spatial Altruism, once a fourth case study here, moved to [Evolved Cooperation's Foundational Replications](/evolved-cooperation/spatial-altruism) — it is a faithful implementation of one named paper rather than an original scenario built for this site; see that page's own explanation.)

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <colgroup>
        <col style={{ width: '13%' }} />
        <col style={{ width: '23%' }} />
        <col style={{ width: '44%' }} />
        <col style={{ width: '20%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Model</th>
          <th>Adaptation</th>
          <th>What it demonstrates</th>
          <th>Explore</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Cooperative Hunting</td>
          <td>Evolution</td>
          <td>Whether an inherited, continuously-valued hunt-investment trait can spread when it costs the individual predator but pays off only through successful shared hunts.</td>
          <td><a href="/evolved-cooperation/cooperative-hunting">Cooperative Hunting</a></td>
        </tr>
        <tr>
          <td>Spatial Prisoner's Dilemma</td>
          <td>Evolution</td>
          <td>What inherited response rules spread when agents repeatedly play a local Prisoner's Dilemma and reproduce into nearby empty cells using accumulated energy.</td>
          <td><a href="/evolved-cooperation/spatial-prisoners-dilemma">Spatial Prisoner's Dilemma</a></td>
        </tr>
        <tr>
          <td>Retained Benefit</td>
          <td>Evolution</td>
          <td>The most abstract case study: strips away mechanism-specific structure to ask how much of the value cooperation creates has to be routed back to cooperators for it to spread. Includes a pre-registered sweep of that retained fraction against a neutral control. By the site's kin-selection definition the sweep does not count as kin selection: it cannot separate the helper's own share from benefit to relatives (it sits with step 1 of the stepwise table).</td>
          <td><a href="/evolved-cooperation/retained-benefit">Retained Benefit</a></td>
        </tr>
        <tr>
          <td>Kin Selection Ladder</td>
          <td>Evolution</td>
          <td>A stepwise programme that rebuilds the kin-selection Moran model towards an ecological one, adding one pre-registered ingredient at a time (overlapping generations, costly help, parental care, survival, ages, energy, limited food, empty space; the empty-space step, step 5, was not achieved on the lattice, and was later met three times in a ported empty-site island model: help to patch-mates, help among non-offspring relatives, and help to own offspring after they settle; the line then paused, 2026-11-26) and testing at each step whether helping spreads from rare under the tested settings. Movement, part of the stated goal, has not been added yet. Its steps appear in the <a href="/evolved-cooperation/kin-selection-progress">stepwise table</a> on Kin Selection: Definition and Progress.</td>
          <td><a href="/evolved-cooperation/kin-selection-progress#the-ladder-in-detail">Kin Selection Ladder</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 2:</strong> Ecological evolved-cooperation models; the three case studies each have a browser replay, and the ladder is documented on <a href="/evolved-cooperation/kin-selection-progress#the-ladder-in-detail">Kin Selection: Definition and Progress</a>.</figcaption>
</figure>

## Learning × Selection Interaction Models

The models that test the site's central claim directly: that within-lifetime learning and between-generation selection can work better together than either alone.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <colgroup>
        <col style={{ width: '13%' }} />
        <col style={{ width: '23%' }} />
        <col style={{ width: '44%' }} />
        <col style={{ width: '20%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Model</th>
          <th>Adaptation</th>
          <th>What it demonstrates</th>
          <th>Explore</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>PredPreyGrass</td>
          <td>Evolution + Learning</td>
          <td>A richer predator-prey-grass ecology used to test whether the genome needs a direct channel into individual behavior for selection-driven behavioral evolution to become visible.</td>
          <td><a href="/learning-selection-interaction/predpreygrass">PredPreyGrass</a></td>
        </tr>
        <tr>
          <td>Model 1: Trust Learning</td>
          <td>Evolution + Learning</td>
          <td>Baseline two-timescale model: agents learn a scalar trust value per partner within a lifetime, and evolution selects the inherited parameters that shape that learning.</td>
          <td><a href="/learning-selection-interaction/simulations/model-1">Model 1</a></td>
        </tr>
        <tr>
          <td>Model 2: Q-learning</td>
          <td>Evolution + Learning</td>
          <td>Same two-timescale framework as Model 1, but with action-value (Q-learning) reinforcement learning replacing scalar trust.</td>
          <td><a href="/learning-selection-interaction/simulations/model-2">Model 2</a></td>
        </tr>
        <tr>
          <td>Model 3: Extended</td>
          <td>Evolution + Learning</td>
          <td>Adds reputation, partner choice, and forgiveness on top of Q-learning, shifting the outcome toward conditional cooperation with active monitoring.</td>
          <td><a href="/learning-selection-interaction/simulations/model-3">Model 3</a></td>
        </tr>
        <tr>
          <td>Network Diversity Experiment</td>
          <td>Evolution + Learning</td>
          <td>Not a new model — runs Models 1 through 3 under systematically varied network conditions to test when partner-memory alone stops being enough.</td>
          <td><a href="/learning-selection-interaction/simulations/network-diversity">Network Diversity</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 3:</strong> The two-timescale simulation family plus PredPreyGrass, this site's largest evolution-and-learning case studies.</figcaption>
</figure>

## Learned Cooperation Models

The [Prisoner's Dilemma](/learned-cooperation/prisoners-dilemma) and [Repeated Prisoner's Dilemma](/learned-cooperation/repeated-prisoners-dilemma) pages set up the game-theoretic background; the PPO Study is the model that actually runs it.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <colgroup>
        <col style={{ width: '13%' }} />
        <col style={{ width: '23%' }} />
        <col style={{ width: '44%' }} />
        <col style={{ width: '20%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Model</th>
          <th>Adaptation</th>
          <th>What it demonstrates</th>
          <th>Explore</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>PPO Study</td>
          <td>Learning</td>
          <td>Two independently trained PPO agents repeatedly play a Prisoner's Dilemma, testing whether learned behavior converges to persistent defection, cooperative conventions, or mixed horizon-dependent patterns.</td>
          <td><a href="/learned-cooperation/repeated-prisoners-dilemma/ppo-study">PPO Study</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 4:</strong> The learned-cooperation model, with no evolutionary component.</figcaption>
</figure>

## Foundational Replications

From-scratch replications of specific named papers, kept separate from this site's own original models. Three established the two-timescale claim this site builds on (Evolution + Learning); the rest are faithful implementations covering pure evolution and pure learning — not every one of them reproduces its paper's headline claim, and that's recorded here too rather than only in each page's own status section. See [Evidence So Far](/evidence-so-far) for the cross-cutting status summary.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <colgroup>
        <col style={{ width: '17%' }} />
        <col style={{ width: '23%' }} />
        <col style={{ width: '40%' }} />
        <col style={{ width: '20%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Model</th>
          <th>Adaptation</th>
          <th>What it demonstrates</th>
          <th>Explore</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Ackley &amp; Littman (1991)</td>
          <td>Evolution + Learning</td>
          <td>A neural-network-controlled creature that senses, moves, eats, fights, and reproduces, testing whether combining an evolving genome with within-lifetime reinforcement learning beats either alone. This site's strongest confirmed result.</td>
          <td><a href="/learning-selection-interaction/ackley-littman-1991">Ackley &amp; Littman (1991)</a></td>
        </tr>
        <tr>
          <td>Hinton &amp; Nowlan (1987)</td>
          <td>Evolution + Learning</td>
          <td>The needle-in-a-haystack landscape that gave the Baldwin effect its modern computational footing: whether within-lifetime learning can manufacture a gradient where genetic search alone has none. Includes an interactive demo.</td>
          <td><a href="/learning-selection-interaction/hinton-nowlan-1987">Hinton &amp; Nowlan (1987)</a></td>
        </tr>
        <tr>
          <td>Prosser (2022)</td>
          <td>Evolution + Learning</td>
          <td>Tests what changes when learning acts on genetically correlated groups of traits, with the correlation structure itself evolving, instead of on independent single loci.</td>
          <td><a href="/learning-selection-interaction/prosser-2022">Prosser (2022)</a></td>
        </tr>
        <tr>
          <td>Ackley &amp; Littman (1994)</td>
          <td>Evolution</td>
          <td>The same authors' follow-up, with learning dropped entirely: whether costly, honest signaling can evolve and stabilize with no built-in reward, using only population viscosity and communication's naturally short reach to make signalers and listeners relatives.</td>
          <td><a href="/evolved-cooperation/ackley-littman-1994">Ackley &amp; Littman (1994)</a></td>
        </tr>
        <tr>
          <td>Spatial Altruism</td>
          <td>Evolution</td>
          <td>Mitteldorf &amp; Wilson's (2000) population-viscosity model: whether an altruistic inherited type can survive local exploitation once reproduction is local and empty space is a competitor. See its own page for how the same result also reads as a group-selection and a kin-selection argument.</td>
          <td><a href="/evolved-cooperation/spatial-altruism">Spatial Altruism</a></td>
        </tr>
        <tr>
          <td>Hammond &amp; Axelrod (2006) — Ethnocentrism</td>
          <td>Evolution</td>
          <td>A Python port of the NetLogo Ethnocentrism model, in which agents inherit a colour and rules for helping their own and other colours. The port passed its registered comparison with no large, clear difference from NetLogo across nine experiments; added lineage tracking and pre-registered experiments probe whether inherited colour acts as a cue of shared descent.</td>
          <td><a href="/evolved-cooperation/kin-selection#kin-cues-the-ethnocentrism-model">Ethnocentrism</a></td>
        </tr>
        <tr>
          <td>Leibo et al. (2017)</td>
          <td>Learning</td>
          <td>Whether independent reinforcement learners dropped into spatial, temporally extended social dilemmas still produce policies that behave like a classical matrix-game dilemma once cooperation is measured at the policy level, not the action level.</td>
          <td><a href="/learned-cooperation/leibo2017">Leibo et al. (2017)</a></td>
        </tr>
        <tr>
          <td>Boyd &amp; Richerson (2009) — Culture</td>
          <td>Evolution</td>
          <td>Whether culture can sustain a far lower migration/selection ratio than genetics, preserving the between-group variation that group selection needs. Reproduces, plus an independently confirmed refinement to the paper's own homogenization threshold.</td>
          <td><a href="/evolved-cooperation/boyd-richerson-2009-culture">Boyd &amp; Richerson (2009) — Culture</a></td>
        </tr>
        <tr>
          <td>Boyd &amp; Richerson (2009) — Voting With Your Feet</td>
          <td>Evolution</td>
          <td>Whether payoff-biased migration reliably spreads group-beneficial behavior. Reproduces the paper's own claim, plus a further finding — checking welfare directly, not just behavior frequency — that the paper's own conclusion glosses over.</td>
          <td><a href="/evolved-cooperation/boyd-richerson-2009-voting-with-feet">Voting With Your Feet</a></td>
        </tr>
        <tr>
          <td>Hughes et al. (2018)</td>
          <td>Learning</td>
          <td>Whether an intrinsic aversion to unequal outcomes (inequity aversion) raises cooperation in Cleanup and Harvest. Does not currently reproduce the paper's headline Cleanup claim; Harvest is inconclusive.</td>
          <td><a href="/learned-cooperation/hughes2018">Hughes et al. (2018)</a></td>
        </tr>
        <tr>
          <td>McKee et al. (2023)</td>
          <td>Learning</td>
          <td>Whether an intrinsic reputation motivation — the learned analog of <a href="/evolved-cooperation/indirect-reciprocity">indirect reciprocity</a> — produces less territorial, more turn-taking behavior when agents are identifiable versus anonymous. Training currently collapses before cleaning behavior emerges in either condition, so the claim can't yet be tested.</td>
          <td><a href="/learned-cooperation/mckee2023">McKee et al. (2023)</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 5:</strong> From-scratch replications this site's models are built on or checked against. The first three established this site's two-timescale claim — see <a href="/learning-selection-interaction/baldwin-effect">The Baldwin Effect</a> for that underlying concept; the rest are standalone replications of pure-evolution and pure-learning models elsewhere in this catalog, not all of which reproduce their paper's own headline result — see each row's own description and <a href="/evidence-so-far">Evidence So Far</a> for the honest status of each.</figcaption>
</figure>
