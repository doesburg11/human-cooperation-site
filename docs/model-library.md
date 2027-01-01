---
id: model-library
title: Model Library
description: A catalog of the simulation models that have their own page on this site, sorted by the two questions on the front page, with what each one tests and a link to explore it.
slug: /model-library
---

# Model Library

[Evidence So Far](/evidence-so-far) tracks how confident the site is in each result. This page is the complementary map: the simulation models that have their own page, with what each one tests and a link to go read it. Use it to find a specific model rather than to judge how conclusive it is. Smaller screens, and published models rebuilt without a page of their own, such as Boyd et al. (2003) on punishment and Pepper and Smuts (2000) on restrained grazing, are listed only in Evidence So Far. For what the evolved-cooperation models suggest when read together, in plain terms, see [Evolved Cooperation](/evolved-cooperation#in-plain-terms).

## How to Read This Page

The models are sorted by the two questions of the [research map](/#the-research-map) on the front page:

1. **When does cooperation arise, and when does it last?** Models of cooperation through evolution alone or through learning alone.
2. **How do nature and nurture combine?** Models in which evolution and learning act together, about survival, bodies or abstract tasks, not about cooperation.

The PredPreyGrass worlds, in which experiments on both questions run, come first; the models that work toward the goal, cooperation from both together, come last.

Each table has a **Process** column that says how behavior changes in the model:

- **Evolution**: selection on an inherited trait or strategy across generations, with no within-lifetime learning.
- **Learning**: within-lifetime adaptation only, with no evolutionary component.
- **Evolution + Learning**: both act in the same model. That the two can work better together than either alone is the site's central two-timescale claim.

For the cooperation models, "met" in a row means the model met its own registered test. That is not a grade. This page gives no grades: the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md) (level 3: cooperation arises from rare; level 2: once common it lasts against the defectors tested; level 1: both, while defectors keep arising) are given in the [Experiment Map](/evidence-so-far#experiment-map), which can arrange the models by level, and the models that reach a level are described in [Highlights](/highlights#level-1-results).

Some tables list **published models rebuilt here** from scratch. Not every one of them reproduces its paper's main claim, and some did not test it; where that is so, the row says it.

## Behaviorally Anchored Model

The [Behaviorally Anchored Model](/behaviorally-anchored-model) is the historically informed companion to the minimal generative approaches catalogued below. Its small-scale family and foraging-band simulation tests which assumed social capacities are load-bearing. It has a Python implementation; the page documents its assumptions and scope rather than reporting a new research-matrix result.

## The PredPreyGrass Worlds

The two versions of the project's main world. Experiments on both questions run in them: the hunts in Display 5 and the evolving bodies in Display 7 use the continuous version.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <colgroup>
        <col style={{ width: '18%' }} />
        <col style={{ width: '15%' }} />
        <col style={{ width: '48%' }} />
        <col style={{ width: '19%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Model</th>
          <th>Process</th>
          <th>What it shows</th>
          <th>Explore</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>PredPreyGrass</td>
          <td>Evolution + Learning</td>
          <td>A predator-prey-grass ecology on a grid, the project's main world, in which predators stand for humans. Used to test whether the genome needs a direct channel into individual behavior for selection-driven behavioral evolution to become visible, and later whether costly cooperation can last there, which has <a href="/costly-cooperation-in-predpreygrass#conclusion">not been shown</a>.</td>
          <td><a href="/learning-selection-interaction/predpreygrass">PredPreyGrass</a></td>
        </tr>
        <tr>
          <td>PredPreyGrassContinuous</td>
          <td>Learning</td>
          <td>The same ecosystem in open space with physical movement. Asks how predators and prey that keep learning against each other develop, and which settings let both survive.</td>
          <td><a href="/learning-selection-interaction/predpreygrass-continuous">PredPreyGrassContinuous</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> The PredPreyGrass worlds, on a grid and in continuous space.</figcaption>
</figure>

## 1a. Evolved Cooperation {/* #1-cooperation-through-evolution */}

### Nowak Mechanisms {/* #nowak-mechanisms */}

Five models built on shared Moran-process code, one per classical mechanism for the evolution of cooperation identified in Nowak (2006). Four route the benefit of help through the same engine; the main Direct Reciprocity model plays repeated games instead and shares only the step that picks a parent.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <colgroup>
        <col style={{ width: '18%' }} />
        <col style={{ width: '15%' }} />
        <col style={{ width: '48%' }} />
        <col style={{ width: '19%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Model</th>
          <th>Process</th>
          <th>What it shows</th>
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
          <td>Cooperation sustained by repeated encounters: a cooperator can reward or punish the same partner next round, but only if they meet again. A stepwise ladder towards a predator-prey-grass ecology, each stage against a shuffled-memory control, is on <a href="/evolved-cooperation/direct-reciprocity-progress">Direct Reciprocity: Definition and Progress</a> (all main stages through stage 20 met their own tests, assuming a gift worth three times its cost; closed 2026-12-08 after gifts that only move energy failed in three pilots; a port into the PredPreyGrass world stopped at its first screen, so direct reciprocity is not established there).</td>
          <td><a href="/evolved-cooperation/direct-reciprocity">Direct Reciprocity</a></td>
        </tr>
        <tr>
          <td>Indirect Reciprocity</td>
          <td>Evolution</td>
          <td>Cooperation sustained by reputation: agents help others whose public reputation signals they are good cooperators, without needing repeated encounters. A stepwise ladder, with shuffled reputations as the control, is on <a href="/evolved-cooperation/indirect-reciprocity-progress">Indirect Reciprocity: Definition and Progress</a> (met its own tests through stage 29, a grid with energy, food and starvation, assuming a gift worth three times its cost; later registered tests in that grid model are described in <a href="/highlights#level-1-results">Highlights, item 1</a>; some stages were missed on the way, among them the first with private opinions; closed 2026-12-02 for the path to PredPreyGrass, after helping also lasted with shuffled reputations in a screen in the PredPreyGrass world and in one of two prey settings of a screen with living prey, so indirect reciprocity is not established there).</td>
          <td><a href="/evolved-cooperation/indirect-reciprocity">Indirect Reciprocity</a></td>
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
  <figcaption className="site-table-caption"><strong>Display 2:</strong> The five Nowak mechanisms, built on code from the shared <a href="/evolved-cooperation/interaction-kernel">Interaction Kernel</a>.</figcaption>
</figure>

### Ecological Models {/* #ecological-models */}

Three case studies that embed a cooperation problem inside a spatial, ecological setting rather than an abstract Moran process, plus the kin-selection ladder, which rebuilds the Moran kin-selection model step by step towards such a setting. (Spatial Altruism, once a fourth case study here, is now in Display 4, because it rebuilds the model of one named paper rather than an original scenario built for this site.)

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <colgroup>
        <col style={{ width: '18%' }} />
        <col style={{ width: '15%' }} />
        <col style={{ width: '48%' }} />
        <col style={{ width: '19%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Model</th>
          <th>Process</th>
          <th>What it shows</th>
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
          <td>A stepwise programme that rebuilds the kin-selection Moran model towards an ecological one, adding one pre-registered ingredient at a time (overlapping generations, costly help, parental care, survival, ages, energy, limited food, empty space; the empty-space step, step 5, did not meet its test on the lattice, and was later met three times in a ported empty-site island model: help to patch-mates, help among non-offspring relatives, and help to own offspring after they settle; the ladder ended there, 2026-11-26) and testing at each step whether helping spreads from rare under the tested settings. Movement in search of food, part of the stated goal, was never added; a later attempt in PredPreyGrass was closed on 2026-12-16 before a help gene was built. Its steps appear in the <a href="/evolved-cooperation/kin-selection-progress">stepwise table</a> on Kin Selection: Definition and Progress.</td>
          <td><a href="/evolved-cooperation/kin-selection-progress#the-ladder-in-detail">Kin Selection Ladder</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 3:</strong> Ecological evolved-cooperation models; the three case studies each have a browser replay, and the ladder is documented on <a href="/evolved-cooperation/kin-selection-progress#the-ladder-in-detail">Kin Selection: Definition and Progress</a>.</figcaption>
</figure>

### Published Models Rebuilt: Evolution

From-scratch rebuilds of named papers in which cooperation, or behavior close to it, changes by selection on inherited or cultural variants. One row is not a rebuild: for Kanwal and Gardner (2022) the authors' own code was run, and then a port of it checked against their runs.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <colgroup>
        <col style={{ width: '18%' }} />
        <col style={{ width: '15%' }} />
        <col style={{ width: '48%' }} />
        <col style={{ width: '19%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Model</th>
          <th>Process</th>
          <th>What it shows</th>
          <th>Explore</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Kanwal &amp; Gardner (2022) — Viscosity and Altruism</td>
          <td>Evolution</td>
          <td>Whether costly help to patch-mates can evolve when juveniles leave crowded patches more often, which relieves competition among relatives. The authors' code, run unchanged on their full grid, met all criteria set in advance. Later pre-registered tests with a port of that code, at 1,000 breeders with two and with five breeders per patch, asked whether helping arises from a single rare helper, lasts once common, and holds while defectors keep arriving; the outcomes, which differ between the two settings, are described in <a href="/highlights#level-1-results">Highlights, item 1</a>. The benefit of helping is assumed by the model's survival rule; the model has a fixed number of breeders, no energy and no movement.</td>
          <td><a href="/evolved-cooperation/kin-selection-progress#external-check-kanwal-and-gardner-2022">Kanwal &amp; Gardner (2022)</a></td>
        </tr>
        <tr>
          <td>Ackley &amp; Littman (1994)</td>
          <td>Evolution</td>
          <td>The same authors' follow-up, without any learning: whether useful signals can evolve and last with no reward for the speaker, when signals mostly reach relatives. Two of the paper's three cases have been run, once each. As in the paper, types that depend on signals evolved and persisted in the runs, but did not take over; whether they last against invaders was not tested. The third case, in which they do take over in the paper, has not been run.</td>
          <td><a href="/evolved-cooperation/ackley-littman-1994">Ackley &amp; Littman (1994)</a></td>
        </tr>
        <tr>
          <td>Spatial Altruism</td>
          <td>Evolution</td>
          <td>Mitteldorf &amp; Wilson's (2000) population-viscosity model: whether an altruistic inherited type can survive local exploitation once reproduction is local and empty space is a competitor. In all fifteen of the paper's settings with empty sites, the advantage passes from selfish to altruist close to the benefit the paper gives. See its own page for how the same result also reads as a group-selection and a kin-selection argument. A later pre-registered test of whether costly help spreads from a rare start was not met (0 of 50 runs).</td>
          <td><a href="/evolved-cooperation/spatial-altruism">Spatial Altruism</a></td>
        </tr>
        <tr>
          <td>Hammond &amp; Axelrod (2006) — Ethnocentrism</td>
          <td>Evolution</td>
          <td>A Python port of the NetLogo Ethnocentrism model, in which agents inherit a colour and rules for helping their own and other colours. The port passed its registered comparison with no large, clear difference from NetLogo across nine experiments; added lineage tracking and pre-registered experiments probe whether inherited colour acts as a cue of shared descent.</td>
          <td><a href="/evolved-cooperation/kin-selection#kin-cues-the-ethnocentrism-model">Ethnocentrism</a></td>
        </tr>
        <tr>
          <td>Gavrilets (2012) — Pair Bonding</td>
          <td>Evolution</td>
          <td>Whether males change from competing for mates to providing for a faithful partner. Three of the four runs in the paper's main figure were reproduced; in the fourth, with larger groups, the change was far behind the paper when the runs ended. Two possible reasons for this slower pace were tested; neither met the criteria. The page also covers the follow-up in PredPreyGrass, closed 2026-12-10.</td>
          <td><a href="/evolved-cooperation/pair-bonding-progress">Pair Bonding: Definition and Progress</a></td>
        </tr>
        <tr>
          <td>Boyd &amp; Richerson (2009) — Culture</td>
          <td>Evolution</td>
          <td>Whether culture can sustain a far lower migration/selection ratio than genetics, preserving the between-group variation that group selection needs. The qualitative pattern was reproduced: less migration relative to selection keeps more variation between groups. Two differences remain: the paper's boundary is not a sharp threshold in this rebuild (9 of 20 runs became uniform there), and at low migration the groups are close to a random mix, where the paper's figure shows clear patches. The paper gives no exact equations, so the rebuild cannot say where its threshold lies.</td>
          <td><a href="/evolved-cooperation/boyd-richerson-2009-culture">Boyd &amp; Richerson (2009) — Culture</a></td>
        </tr>
        <tr>
          <td>Boyd &amp; Richerson (2009) — Voting With Your Feet</td>
          <td>Evolution</td>
          <td>Whether payoff-biased migration reliably spreads group-beneficial behavior. The paper's main result was reproduced: with little migration the group-beneficial behavior becomes the more common one, and the other survives unless one society starts extremely small. Above a threshold one behavior takes over, depending on both its quality and the starting sizes. The threshold matches one of the paper's two figures, not the other. In the one setting checked, average payoff below the threshold did not rise along with the behavior.</td>
          <td><a href="/evolved-cooperation/boyd-richerson-2009-voting-with-feet">Voting With Your Feet</a></td>
        </tr>
        <tr>
          <td>Cohen et al. (2021) — Copying Your Partner</td>
          <td>Evolution</td>
          <td>Whether costly help spreads when individuals copy the behavior of the one they just interacted with. The rebuild agrees with the paper's equations, its three lattice maps and its example of a lasting mixture of helpers and defectors. As in the paper, where the two live side by side, individuals who copy their partner less do better, and helping then declines. Everybody copies at the same fixed rate, and the lattice starts with half helpers, so the rebuild does not show that helping arises from rare or lasts against individuals who refuse to copy. A <a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/evolving_willingness_to_copy/RESULTS.md">follow-up in which individuals may refuse to copy</a> tested both, and both passed in one setting with very cheap help.</td>
          <td><a href="https://github.com/doesburg11/EvolvedCooperation/tree/main/ecological_models/copying_your_partner">Code and results (GitHub)</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 4:</strong> Published models of evolved cooperation, rebuilt from scratch (Kanwal and Gardner: the authors' code and a port of it).</figcaption>
</figure>

## 1b. Learned Cooperation {/* #1-cooperation-through-learning */}

### Models Built for This Site

The [Prisoner's Dilemma](/learned-cooperation/prisoners-dilemma) and [Repeated Prisoner's Dilemma](/learned-cooperation/repeated-prisoners-dilemma) pages set up the game-theoretic background; the PPO Study is the model that actually runs it. The other three models are set in the continuous PredPreyGrass world. Nothing evolves in them: behavior changes only through learning.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <colgroup>
        <col style={{ width: '18%' }} />
        <col style={{ width: '15%' }} />
        <col style={{ width: '48%' }} />
        <col style={{ width: '19%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Model</th>
          <th>Process</th>
          <th>What it shows</th>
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
        <tr>
          <td>Searching for Emergent Cooperation</td>
          <td>Learning</td>
          <td>Five tests of whether cooperation arises when animals are rewarded only for births: prey swarming, predators holding back, group hunting, shared catches and large prey. No evidence of learned cooperation was found.</td>
          <td><a href="/learning-selection-interaction/predpreygrass-continuous/emergent-cooperation">Searching for Emergent Cooperation</a></td>
        </tr>
        <tr>
          <td>Stag Hunt and Restraint</td>
          <td>Learning</td>
          <td>Whether hunters learn to hunt together and to leave enough prey for later. Group hunting was learned where it paid, above chance; restraint never was.</td>
          <td><a href="/learning-selection-interaction/predpreygrass-continuous/stag-hunt">The Stag Hunt and Restraint</a></td>
        </tr>
        <tr>
          <td>Deer Stag Hunt</td>
          <td>Learning</td>
          <td>A repeat, set in advance, of the one world above where cooperation and coexistence went together: an adult deer can be caught only by two hunters. In six pre-registered training runs, hunters approached adult deer with a partner near more often than chance. Both hunters gain, so this is mutual benefit, not a test against cheaters.</td>
          <td><a href="/learning-selection-interaction/predpreygrass-continuous/deer-stag-hunt">A Replicated Stag Hunt</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 5:</strong> Models of learned cooperation built for this site, with no evolutionary component.</figcaption>
</figure>

### Published Models Rebuilt: Learning

From-scratch rebuilds of named papers in which agents learn to cooperate or fail to. None of them has an evolutionary component.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <colgroup>
        <col style={{ width: '18%' }} />
        <col style={{ width: '15%' }} />
        <col style={{ width: '48%' }} />
        <col style={{ width: '19%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Model</th>
          <th>Process</th>
          <th>What it shows</th>
          <th>Explore</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Leibo et al. (2017)</td>
          <td>Learning</td>
          <td>Whether independent reinforcement learners dropped into spatial, temporally extended social dilemmas still produce policies that behave like a classical matrix-game dilemma once cooperation is measured at the policy level, not the action level. The games and learners are built, but the paper's claim was not tested at its scale. One small payoff measurement in Wolfpack, with undertrained policies, did not form a dilemma.</td>
          <td><a href="/learned-cooperation/leibo2017">Leibo et al. (2017)</a></td>
        </tr>
        <tr>
          <td>Foerster et al. (2018)</td>
          <td>Learning</td>
          <td>Whether two learners who each take the other's next learning step into account (LOLA) reach cooperation where simple learners end in defection. Two such learners come close to the paper's result. Against a simple learner the advantage is as large as in the paper, though both learners earn more than they do there.</td>
          <td><a href="/learned-cooperation/foerster2018">Foerster et al. (2018)</a></td>
        </tr>
        <tr>
          <td>Hughes et al. (2018)</td>
          <td>Learning</td>
          <td>Whether an intrinsic aversion to unequal outcomes (inequity aversion) raises cooperation in Cleanup and Harvest. Neither game had a fair test; a longer Cleanup run was stopped early on 2026-12-17. In Cleanup, aversion to being ahead (guilt) gave no gain, but training was far shorter than in the paper. In Harvest, guilt made no difference and aversion to being behind (envy) raised the group's reward by about 3%, with episodes of 200 steps instead of 1,000. In both games, guilt and envy were also much weaker than in the paper.</td>
          <td><a href="/learned-cooperation/hughes2018">Hughes et al. (2018)</a></td>
        </tr>
        <tr>
          <td>McKee et al. (2023)</td>
          <td>Learning</td>
          <td>Whether an intrinsic reputation motivation — the learned analog of <a href="/evolved-cooperation/indirect-reciprocity">indirect reciprocity</a> — produces less territorial, more turn-taking behavior when agents are identifiable versus anonymous. In the runs of 2026-09-09, training collapsed before cleaning behavior emerged in either condition, so the claim could not be tested.</td>
          <td><a href="/learned-cooperation/mckee2023">McKee et al. (2023)</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 6:</strong> Published models of learned cooperation, rebuilt from scratch.</figcaption>
</figure>

## 2. Nature and Nurture Combined

Models in which an inherited genome evolves while individuals learn. They are **not about cooperation**: they study abstract search tasks, survival and bodies. The first three rebuild published models and are behind the site's two-timescale claim; see [The Baldwin Effect](/learning-selection-interaction/baldwin-effect) for the underlying concept. The direct tests of that claim, that the two can work better together than either alone, are the Ackley and Littman (1991) rebuild in Display 7 and Trial 14 in the [trial log](/learning-selection-interaction/darwin-baldwin-trial-log). The same log covers the other trials with inherited traits in PredPreyGrass, most of which found no reliable effect.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <colgroup>
        <col style={{ width: '18%' }} />
        <col style={{ width: '15%' }} />
        <col style={{ width: '48%' }} />
        <col style={{ width: '19%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Model</th>
          <th>Process</th>
          <th>What it shows</th>
          <th>Explore</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Hinton &amp; Nowlan (1987)</td>
          <td>Evolution + Learning</td>
          <td>The needle-in-a-haystack landscape that gave the Baldwin effect its modern computational footing: whether within-lifetime learning can manufacture a gradient where genetic search alone has none. The rebuild shows the paper's pattern, but not its final levels: about 75% of the genes end up correct, against about 55% in the paper. Includes an interactive demo.</td>
          <td><a href="/learning-selection-interaction/hinton-nowlan-1987">Hinton &amp; Nowlan (1987)</a></td>
        </tr>
        <tr>
          <td>Ackley &amp; Littman (1991)</td>
          <td>Evolution + Learning</td>
          <td>A neural-network-controlled creature that senses, moves, eats, fights, and reproduces, testing whether combining an evolving genome with within-lifetime reinforcement learning beats either alone. In the rebuild, which uses a different learning rule and genome encoding, it did: 83 of 100 populations with both lasted the full run, against 37 with learning alone and 33 with evolution alone. Surviving is much easier here than in the paper (7 of 100 with both), and agents cannot see what kind of object is near.</td>
          <td><a href="/learning-selection-interaction/ackley-littman-1991">Ackley &amp; Littman (1991)</a></td>
        </tr>
        <tr>
          <td>Prosser (2022)</td>
          <td>Evolution + Learning</td>
          <td>Tests what changes when learning acts on genetically correlated groups of traits, with the correlation structure itself evolving, instead of on independent single loci. Checked at reduced scale with 30 runs per condition, where the main pattern appeared.</td>
          <td><a href="/learning-selection-interaction/prosser-2022">Prosser (2022)</a></td>
        </tr>
        <tr>
          <td>Evolving Bodies</td>
          <td>Evolution + Learning</td>
          <td>Top speed, view distance and field of view are inherited, while behavior is learned. Asks whether learning changes how bodies evolve; from two starting points in one training run, it did for predator speed.</td>
          <td><a href="/learning-selection-interaction/predpreygrass-continuous/evolving-bodies">Learning Steers Body Evolution</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 7:</strong> Models that combine evolution and learning, outside cooperation.</figcaption>
</figure>

## Goal: Cooperation From Both Together

Models in which cooperation is both learned within a lifetime and shaped by selection between generations. They do not yet reach the goal. Models 1 to 3 do not test whether the two processes work better together than either alone: they compare one-shot with repeated interaction and have no version with evolution only or learning only.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <colgroup>
        <col style={{ width: '18%' }} />
        <col style={{ width: '15%' }} />
        <col style={{ width: '48%' }} />
        <col style={{ width: '19%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Model</th>
          <th>Process</th>
          <th>What it shows</th>
          <th>Explore</th>
        </tr>
      </thead>
      <tbody>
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
          <td>Adds reputation, partner choice, and forgiveness on top of Q-learning. In the one run shown, agents that met repeatedly cooperated less than in Model 2 (0.38 against 0.56), which its page reads as conditional cooperation with active monitoring.</td>
          <td><a href="/learning-selection-interaction/simulations/model-3">Model 3</a></td>
        </tr>
        <tr>
          <td>Network Diversity Experiment</td>
          <td>Evolution + Learning</td>
          <td>Not a new model — runs Models 1 through 3 under systematically varied network conditions to test when partner-memory alone stops being enough. One run per condition.</td>
          <td><a href="/learning-selection-interaction/simulations/network-diversity">Network Diversity</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 8:</strong> The two-timescale simulations, in which cooperation is learned and selected.</figcaption>
</figure>

Two more models combine both processes but have no page here: a [model of households](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/learning/README.md) in which care for kin is learned, and a [hunt](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/stag_hunt_forward_view_nature_nurture/README.md) in PredPreyGrass with a learned choice to join and an inherited tendency to cooperate. [Evidence So Far](/evidence-so-far#bottom-line) says where they stand.

## References

- Ackley, D. H., and Littman, M. L. (1991). *Interactions between learning and evolution*. In C. G. Langton, C. Taylor, J. D. Farmer, and S. Rasmussen (Eds.), *Artificial Life II*, 487–509. Addison-Wesley.
- Ackley, D. H., and Littman, M. L. (1994). *Altruism in the evolution of communication*. In R. A. Brooks and P. Maes (Eds.), *Artificial Life IV*, 40–48. MIT Press.
- Boyd, R., Gintis, H., Bowles, S., and Richerson, P. J. (2003). *The evolution of altruistic punishment*. *Proceedings of the National Academy of Sciences*, 100(6), 3531–3535. https://doi.org/10.1073/pnas.0630443100
- Boyd, R., and Richerson, P. J. (2009). *Culture and the evolution of human cooperation*. *Philosophical Transactions of the Royal Society B*, 364(1533), 3281–3288. https://doi.org/10.1098/rstb.2009.0134
- Boyd, R., and Richerson, P. J. (2009). *Voting with your feet: payoff biased migration and the evolution of group beneficial behavior*. *Journal of Theoretical Biology*, 257(2), 331–339. https://doi.org/10.1016/j.jtbi.2008.12.007
- Foerster, J., Chen, R. Y., Al-Shedivat, M., Whiteson, S., Abbeel, P., and Mordatch, I. (2018). *Learning with opponent-learning awareness*. *Proceedings of AAMAS 2018*, 122–130.
- Gavrilets, S. (2012). *Human origins and the transition from promiscuity to pair-bonding*. *Proceedings of the National Academy of Sciences*, 109(25), 9923–9928. https://doi.org/10.1073/pnas.1200717109
- Hammond, R. A., and Axelrod, R. (2006). *The evolution of ethnocentrism*. *Journal of Conflict Resolution*, 50(6), 926–936. https://doi.org/10.1177/0022002706293470
- Hinton, G. E., and Nowlan, S. J. (1987). *How learning can guide evolution*. *Complex Systems*, 1(3), 495–502.
- Hughes, E., Leibo, J. Z., Phillips, M., Tuyls, K., Dueñez-Guzmán, E., Castañeda, A. G., Dunning, I., Zhu, T., McKee, K. R., Koster, R., Roff, H., and Graepel, T. (2018). *Inequity aversion improves cooperation in intertemporal social dilemmas*. *Advances in Neural Information Processing Systems 31* (NeurIPS 2018).
- Leibo, J. Z., Zambaldi, V., Lanctot, M., Marecki, J., and Graepel, T. (2017). *Multi-agent reinforcement learning in sequential social dilemmas*. *Proceedings of AAMAS 2017*, 464–473. arXiv:1702.03037
- McKee, K. R., Hughes, E., Zhu, T. O., Chadwick, M. J., Koster, R., Castañeda, A. G., Beattie, C., Graepel, T., Botvinick, M., and Leibo, J. Z. (2023). *A multi-agent reinforcement learning model of reputation and cooperation in human groups*. arXiv:2103.04982
- Mitteldorf, J., and Wilson, D. S. (2000). *Population viscosity and the evolution of altruism*. *Journal of Theoretical Biology*, 204(4), 481–496. https://doi.org/10.1006/jtbi.2000.2007
- Nowak, M. A. (2006). *Five rules for the evolution of cooperation*. *Science*, 314(5805), 1560–1563. https://doi.org/10.1126/science.1133755
- Pepper, J. W., and Smuts, B. B. (2000). *The evolution of cooperation in an ecological context: an agent-based model*. In T. A. Kohler and G. J. Gumerman (Eds.), *Dynamics in Human and Primate Societies*. Oxford University Press. https://doi.org/10.1093/oso/9780195131673.003.0008
- Prosser, D. (2022). *The interaction between lifetime learning and evolution*. PhD thesis, University of Southampton.
