---
id: evolved-cooperation
title: Evolved Cooperation
description: "An introduction to evolved cooperation: cooperative traits that arise and last through selection across generations, how this differs from learned cooperation, and the case studies."
sidebar_position: 1
slug: /evolved-cooperation
---

import EvolvedCooperationCaseStudiesTable from '@site/src/components/EvolvedCooperationCaseStudiesTable';

## Cooperation Across Generations

Evolved cooperation refers to cooperative behavior that becomes more common **through natural selection across generations**, rather than through adaptation during a single lifetime.

<div className="site-box">
  <p style={{ margin: '0' }}><strong style={{ color: '#0F3368' }}>Working definition.</strong> Evolved cooperation concerns how cooperative traits arise and last through differential survival and reproduction across generations, rather than through within-lifetime learning alone.</p>
</div>

In this framework, populations:

- contain heritable variation in behavior,
- differ in survival and reproductive success,
- pass on traits associated with higher fitness.

This process corresponds to **evolutionary dynamics** in biology and to **selection over inherited behavioral tendencies** in population-level models.

---

## From Adaptive Policies to Inherited Strategies

Classical evolutionary models treat cooperation as a trait or strategy that can spread when it improves reproductive success under specific ecological and social conditions.

Evolved cooperation differs fundamentally from learned cooperation:

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <colgroup>
        <col style={{ width: '50%' }} />
        <col style={{ width: '50%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Learned cooperation</th>
          <th>Evolved cooperation</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Policy changes within lifetime</td>
          <td>Strategy frequencies change across generations</td>
        </tr>
        <tr>
          <td>Learning acts across interactions</td>
          <td>Selection acts across generations</td>
        </tr>
        <tr>
          <td>Reward shapes behavior</td>
          <td>Fitness shapes trait prevalence</td>
        </tr>
        <tr>
          <td>Adaptation is individual-level</td>
          <td>Adaptation is population-level</td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> Learned cooperation and evolved cooperation compared.</figcaption>
</figure>

Thus, cooperation can persist even when individuals are not explicitly "trying" to cooperate, provided cooperative traits are favored by selection.

---

## Evolutionary Dynamics as a Model of Selection

Evolutionary models describe how cooperative and defective strategies change in frequency over time under selection pressure.

Key ingredients include:

- heritability of behavioral tendencies,
- differential reproductive success,
- ecological constraints on survival,
- interaction structure (who meets whom).

Because fitness depends on interactions with other individuals, the evolutionary problem is inherently social.

This creates:

- frequency-dependent selection,
- coexistence of strategies,
- evolutionary cycling,
- context-dependent stable equilibria.

---

## Evolved Cooperation in Social Dilemmas

Evolutionary game theory shows that:

- Cooperation can spread when it yields higher inclusive or long-term fitness
- It can be undermined by defectors exploiting cooperators
- Stability often depends on structure, repeated interaction, or assortment
- Population composition changes the payoffs of each strategy

Key mechanisms include:

### Kin Selection
Cooperation evolves when helping relatives increases inclusive fitness. This site uses the broad definition, with the helper's own offspring counted as relatives, and tracks progress towards it in a full ecological setting in a [stepwise table](/evolved-cooperation/kin-selection-progress).

### Direct and Indirect Reciprocity
Cooperation can be favored when repeated interactions or reputation make future benefits likely. In a fixed population, from a cooperative start and over 2,000 generations on the rebased q = 0.8 setting, the indirect-reciprocity ladder met its public-record maintenance endpoints with partial observation, execution and assessment error, unconditional cooperators and mutation (stage 7). In its first private-view test (stage 8) only 45/100 runs did, against 80 required (shuffled control 0/100), so the original line ended at stage 7, its last met stage. Separately registered follow-ups later met their bars with private views, when onlookers judged a refusal by the donor's view of the recipient (stage 10: 95/100), and on a grid with energy, food and starvation (stage 29: 100/100 against 0/100). These stages assume that help is worth three times its cost. In a screen in the PredPreyGrass world, and in one of two prey settings of a screen with living prey, helping also lasted with shuffled reputations, so reputations were not shown to be needed there. The ladder closed on 2026-12-02. A stepwise account is on [Indirect Reciprocity: Definition and Progress](/evolved-cooperation/indirect-reciprocity-progress). A direct-reciprocity ladder, in which predators share catches with partners they remember, met its maintenance tests through stage 20 (prey that eat grass and starve), with a gift assumed to be worth three times its cost; it closed on 2026-12-08, and a first screen for the PredPreyGrass implementation was not passed, so direct reciprocity is not established in the PredPreyGrass world ([Direct Reciprocity: Definition and Progress](/evolved-cooperation/direct-reciprocity-progress)).

### Spatial and Network Structure
Limited mixing can protect cooperative clusters from exploitation.

### Pair Bonding
Cooperation between the sexes: a male provides for a female and her children and fathers most of them. The puzzle is that a male who provides can pay for offspring fathered by others. A line of work on this ran until its fathers line closed (2026-12-10). In a rebuild of the model of Gavrilets (2012), three of the four runs in the paper's main figure were reproduced and the fourth was far behind the paper, so the replication was not met in full; in the one setting tested, faithfulness stayed near zero when pairs formed at random. In PredPreyGrass a first screen with fixed rules passed: providers fathered about twice as many children that grew up as keepers when the male who last fed a mother fathered her next child. That tie is imposed there; nothing was learned or evolved in an ecological setting. Three later screens did not pass: one in which the mother had to be near the male who fed her, and two in which a male held near the mother of his child by a fixed rule had fewer children that grew up than one that left, also when his way back was slower or free of movement cost. With that, the fathers line in this PredPreyGrass module is closed. A stepwise account is on [Pair Bonding: Definition and Progress](/evolved-cooperation/pair-bonding-progress).

## What the Closed Ladders Establish

Four stepwise lines, all now closed, give a clearer boundary than any one result alone (kin selection: ladder stopped 2026-11-26, PredPreyGrass kin line closed 2026-12-16; indirect reciprocity closed 2026-12-02; direct reciprocity closed 2026-12-08; the fathers line of pair bonding closed 2026-12-10). Costly kin-directed help can spread in fixed-population and empty-site island models, but the project has not yet shown it in a full ecology with energy, limited food, starvation and food-seeking movement. Reputation-guided helping met its maintenance endpoints with public records, missed them in the first private-view setting, and met them again with another way of judging refusals and on a grid with energy, food and starvation, each time with the benefit of help assumed; in PredPreyGrass it was not shown to depend on reputations. Direct reciprocity was likewise maintained up to prey that eat grass, with the gift's benefit assumed, and was not established in PredPreyGrass. In pair bonding, providers fathered more children only when a fixed rule tied fathering to feeding, and males held near the mother by a fixed rule had fewer children that grew up. No line establishes a general explanation of human cooperation. By the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md) (2026-12-19), the ladders themselves are partial tests: the kin steps and the pair-bonding choice test point to level 3 (cooperation arises), the reputation ladder to level 1 (arises and lasts; stages 20 to 29, with stages 2 to 19 pointing to level 2) and the memory ladder to level 2 (it lasts). Separately, later registered tests (full tests, not partial ones) took the reputation ladder's grid model (stages 20 to 29) to level 2 (it lasts, at 320 cells, 2026-12-22) and then to level 1 at 320 cells, first under the owner's reading that helping must hold once it has risen from a rare start, and on 2026-12-23 also strictly (from no helping at all, helping arose and held in 177 of 200 runs; under the owner's reading alone it rose in 30 of 200 runs and held in all 30, so only 15% of rare starts, 2026-12-22); the benefit of help is still assumed ([Experiment Map](/evidence-so-far#experiment-map)).

The ladders pointed to a new ecological test rather than another stage: one with movement and resource-limited births, a feedback route named in advance, and a control that removes that route without changing the rest of the ecology. A restart of the kin line in PredPreyGrass, where predators move and births need energy, stopped before a help gene was built and was closed on 2026-12-16 ([account](/evolved-cooperation/kin-selection-progress#predpreygrass-costly-help-by-fertile-adults-by-place-2026-12-15-to-2026-12-16)).

These mechanisms explain how cooperation can evolve without requiring centralized control.

---

## Sequential and Ecological Contexts

In natural systems, cooperation is often embedded in **sequences of actions** and changing environments rather than one-shot interactions.

This introduces:

- delayed fitness consequences,
- ecological feedback,
- population-level outcomes emerging from local interactions.

Such settings are better captured by ecological and evolutionary simulations than by static matrix games alone.

---

## Evolved Cooperation in Model Systems

Different model systems expose different mechanisms by which cooperative tendencies may be favored by selection across generations.

Examples on this site include:

- local altruism in a spatial patch lattice ([Spatial Altruism](/evolved-cooperation/spatial-altruism); in a pre-registered test against the site's kin-selection definition, costly help did not spread from rare),
- an inherited investment in coordinated hunting ([Cooperative Hunting](/evolved-cooperation/cooperative-hunting)),
- inherited same-versus-other response rules in local games ([Spatial Prisoner's Dilemma](/evolved-cooperation/spatial-prisoners-dilemma)),
- a cooperation trait whose benefit is routed partly back to cooperators ([Retained Benefit](/evolved-cooperation/retained-benefit)),
- helping guided by an inherited cue of shared descent (the ethnocentrism model on the [Kin Selection: the Moran Model](/evolved-cooperation/kin-selection#kin-cues-the-ethnocentrism-model) page).

In this view, cooperation is not only a behavioral pattern but also a target of **selection on underlying traits**.

---

## Instability and Evolutionary Social Dilemmas

Selected cooperation is also often fragile.

Populations can face:

- invasion by defectors,
- shifting ecological conditions,
- tradeoffs between short-term and long-term fitness,
- dependence on population density and assortment.

This leads to:

- cycles between cooperation and defection,
- polymorphic populations,
- collapses of cooperative regimes after environmental change.

Studying these instabilities is central to understanding when selection can sustain cooperation.

---

## Relation to Learned Cooperation

Selected cooperation operates on a **slower timescale** than learning within lifetimes.

This creates several possibilities:

- Evolution can shape the capacity to learn cooperative behavior.
- Learning can alter ecological conditions and therefore selection pressures.
- Plasticity can mediate the interaction between immediate adaptation and long-term evolution.

Ecological systems like [PredPreyGrass](/learning-selection-interaction/predpreygrass) provide one way to study both timescales together, while simpler spatial models isolate the selection logic more cleanly.

---

## Research Questions

The study of selected cooperation in the current model systems focuses on:

- Under what ecological conditions does cooperation spread through selection?
- How stable are cooperative traits against invasion by defectors?
- When do cooperative and defective strategies coexist evolutionarily?
- How does population structure affect evolutionary outcomes?
- How does plasticity influence the evolution of cooperation?

---

## Summary

Evolved cooperation is:

- a population-level adaptive process,
- driven by differential reproduction and survival,
- capable of stabilizing coordination under the right ecological and social conditions,
- often fragile when exploitative strategies can invade.

Understanding its dynamics is essential for explaining the **nature** component of cooperation and how it interacts with lifetime learning.

Across these model systems, evolved cooperation forms the **nature component** of a two-timescale theory of cooperation.

---

## What the Models Show {/* #what-the-models-show-so-far */}

Written in November 2026; updated in December 2026, when the kin, reciprocity and pair-bonding lines had closed. Each result holds only for the model and settings it was run with; the linked pages give the
controls and caveats.

- **Origin is harder than maintenance.** In the [Nowak Mechanisms](/evolved-cooperation/nowak-mechanisms) models,
  several mechanisms maintain cooperation once it is common, but fewer spread it from rare. Kin selection was the
  most biologically robust initiator tested, because its precondition, offspring staying near their parents, comes
  with local reproduction itself.
- **That spread was mostly weak altruism.** In the kin-selection model a helper keeps part of its own benefit, so
  helping has no net direct cost; by the site's definition that spread is a warm-up (step 1), not kin selection. Costly
  help spread only in later variants ([Kin Selection](/evolved-cooperation/kin-selection#later-tests-self-benefit-and-speed)).
- **Ethnocentrism tracked descent.** In a Python port of the Ethnocentrism model, the share of ethnocentric agents
  (who help only their own colour) fell from 75.5% to 12.9% when colour no longer passed from parent to offspring
  (how often help was given hardly changed, 77% vs 76% of meetings), and a
  Hamilton's-rule prediction made in advance got the direction of change in helper share right in all 8
  conditions far from the threshold and in 6 of 8 close to it, with none reversed
  ([Kin cues](/evolved-cooperation/kin-selection#kin-cues-the-ethnocentrism-model)).
- **Kin selection held with part of the ecology, not all of it.** By the site's
  [broad definition](/evolved-cooperation/kin-selection-progress) (costly help to relatives by descent, offspring included),
  costly care for one's own young spread from rare with energy, starvation and limited food on an almost-full grid, and
  costly help spread in a ported empty-site island model where births need free space; it was not shown with agents that
  move in search of food. Both kin lines are closed, the PredPreyGrass line on 2026-12-16 with its goal not reached. By the
  framework's levels no step reaches a level (steps 2 to 5 are partial tests pointing to level 3); Kanwal and Gardner's (2022)
  island model reached level 3 with a dilemma in a later test (2026-12-20). The full account, with
  the external checks of Mitteldorf and Wilson (2000), Kanwal and Gardner (2022) and Taylor-Davies et al. (2024), is on
  [Kin Selection: Definition and Progress](/evolved-cooperation/kin-selection-progress).
- **No cooperation without feedback.** Across the ecological case studies below, cooperation persists only where
  enough of the benefit it creates returns to cooperators or to copies of the cooperative rule; without that,
  selfish behaviour usually wins. A pre-registered sweep of the
  [Retained Benefit](/evolved-cooperation/retained-benefit#a-pre-registered-sweep-of-the-retained-fraction) model tested this:
  at its demo ratio, cooperation fell without retention and rose to about 0.8 with full retention, and, in an
  exploratory look, where the rise started lined up descriptively with whether a lone helper's own share covers its cost. By the site's kin-selection definition
  this does not count as kin selection (it sits with step 1 of the stepwise table).

Read together, and qualitatively: cooperation spread most often where local reproduction or interaction structure
created assortment (relatives as neighbours, partners or mates), and usually declined where the tests broke that link.

### In Plain Terms

In these models, **cooperation spread most reliably when helping paid the helper back.** Where the helper's own share of the good it does covered what helping cost it, cooperation usually spread; where the helper got back less than it paid, cooperation often faded, even when relatives nearby benefited. That is a pattern across the models, not proof that the helper's own return was the deciding cause: in several of them the design cannot fully separate it from the benefit to relatives or from local structure.

That distinction matters, because "cooperation" covers two quite different things:

- **Helping that pays for itself.** The helper ends up better off for helping, as with a shared hunt where the helper gets part of the kill. Biologists call this *weak altruism*. This is what spread in the [Moran kin-selection model](/evolved-cooperation/kin-selection#later-tests-self-benefit-and-speed), and where the rise started in the [Retained Benefit sweep](/evolved-cooperation/retained-benefit#a-pre-registered-sweep-of-the-retained-fraction) lined up with it. Neither counts as kin selection by the site's definition (step 1 of the [stepwise table](/evolved-cooperation/kin-selection-progress)).
- **Genuine sacrifice.** The helper ends up worse off and only others gain. This is the hard puzzle. In the kin ladder and island models, explicitly costly help to neighbours spread only under a narrow set of tested conditions: relatives living close together and a benefit 12 to 28 times the cost. Simpler threshold models without ecology found lower ratios: costly help to siblings evolved wherever b·r exceeded c (for example at a benefit 2.5 times the cost), and a single costly cooperator on a lattice was favoured above a benefit about 4.2 times the cost. Costly care for one's own young spread at every completed step of a stepwise move towards a more realistic ecology, up to energy, starvation and limited food, and, as help to own offspring after they settle (not care of dependent young), also with births into free space in a ported island model, at a benefit-to-cost ratio of 14 (20 of 20 runs, against 0 of 20 in a control that pools the gift to other patches); in the same model, help to patch-mates other than own offspring spread at 28 (20 of 20, control 0 of 20); that counts as kin selection through parental care under the site's [broad definition](/evolved-cooperation/kin-selection-progress), but it is the easier case, because the recipient is the helper's own offspring. And in the [ethnocentrism model](/evolved-cooperation/kin-selection#kin-cues-the-ethnocentrism-model), ethnocentrics (who help only their own colour) were much more common when colour tracked shared descent (75.5% of the population, against 12.9% with random colour), although how often help was given hardly changed; shuffling positions, which removed the excess relatedness among neighbours, went with helping falling from 76% to 11% of meetings. These comparisons do not rule out every other difference.

So, on this evidence, cooperation spread most often in these models where it reinforces itself: the helper, its offspring or close kin get the benefit back, and interaction stays local, among neighbours who are often relatives. Self-sacrificing help to others spread only under narrow conditions, with costly care for one's own offspring as the exception.

For humans, these results are compatible with a hypothesis, not evidence for it: that some cooperation began in arrangements where helping benefited the helper, close kin or offspring. They do not establish how human cooperation began. Large-scale, costly cooperation in humans may also depend on mechanisms these models do not include, such as reputation, norms, institutions and culture; which of them could move cooperation from "it pays me" to "I give even when it costs me" is a natural next question.

These are abstract models. Read this as a tentative pointer, not a settled law.

## Current Case Studies

The table below lists three ecological evolved-cooperation case studies; the spatial altruism lattice, the fourth
website-facing model, is described under [Published Models Rebuilt](/evolved-cooperation/spatial-altruism):

<EvolvedCooperationCaseStudiesTable displayNumber="2" />

## Moran Models

Alongside the ecological models, the sibling [`EvolvedCooperation`](https://github.com/doesburg11/EvolvedCooperation)
repository has a family of fixed-population models built on [the Moran process](/evolved-cooperation/moran-process):

- [Interaction Kernel](/evolved-cooperation/interaction-kernel), a general engine that separates trait-dependent
  production, positive and negative effect routing, fitness, local selection and inheritance;
- the [Nowak Mechanisms](/evolved-cooperation/nowak-mechanisms) pages, which run kin selection, direct and indirect
  reciprocity, network reciprocity and group selection on that engine under matched assumptions.

## References

- Hamilton, W. D. (1964). *The genetical evolution of social behaviour. I*. *Journal of Theoretical Biology*, 7(1), 1-16. https://doi.org/10.1016/0022-5193(64)90038-4
- Gavrilets, S. (2012). *Human origins and the transition from promiscuity to pair-bonding*. *Proceedings of the National Academy of Sciences*, 109(25), 9923-9928. https://doi.org/10.1073/pnas.1200717109
- Trivers, R. L. (1971). *The evolution of reciprocal altruism*. *The Quarterly Review of Biology*, 46(1), 35-57. https://doi.org/10.1086/406755
- Axelrod, R., & Hamilton, W. D. (1981). *The evolution of cooperation*. *Science*, 211(4489), 1390-1396. https://doi.org/10.1126/science.7466396
- Ohtsuki, H., Hauert, C., Lieberman, E., & Nowak, M. A. (2006). *A simple rule for the evolution of cooperation on graphs and social networks*. *Nature*, 441, 502-505. https://doi.org/10.1038/nature04605
- Nowak, M. A. (2006). *Five rules for the evolution of cooperation*. *Science*, 314(5805), 1560-1563. https://doi.org/10.1126/science.1133755
- West, S. A., Griffin, A. S., & Gardner, A. (2007). *Evolutionary explanations for cooperation*. *Current Biology*, 17(16), R661-R672. https://doi.org/10.1016/j.cub.2007.06.004
