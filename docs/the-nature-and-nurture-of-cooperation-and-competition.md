---
id: the-nature-and-nurture-of-cooperation-and-competition
title: The Nature and Nurture of Cooperation and Competition
description: A guided entry point to research on how evolution and lifetime learning interact to shape human cooperation and competition.
hide_title: true
sidebar_position: 1
slug: /
---
<figure className="home-hero-banner">
  <img
    src="/img/the-nature-and-nurture-of-cooperation-and-competition/display-0.svg"
    alt="Display 0: The Nature and Nurture of Cooperation and Competition"
    className="home-hero-banner__background"
  />
  <img
    src="/img/the-nature-and-nurture-of-cooperation-and-competition/logo-white.png"
    alt=""
    aria-hidden="true"
    className="home-hero-banner__logo"
  />
</figure>

<h1 className="sr-only">The Nature and Nurture of Cooperation and Competition</h1>

## How to Read This Site

This site asks how human cooperation and competition can be explained from simpler adaptive processes: how people learn to help, coordinate, reciprocate, punish, compete, and form stable social patterns when individual and collective incentives partly conflict.

### Nature and Nurture

*Nature* is what is passed on in the genes; *nurture* is everything else that shapes behavior. Each has several adaptive facets. The lists below name them and say, for each, how far this project has researched it so far; details are in [What is Nature, What is Nurture?](/what-is-nature-what-is-nurture).

**Nature** (passed on in the genes)

- **Genetic evolution** across generations: selection changes which inherited tendencies are common. *Researched throughout*: it drives the evolution experiments, apart from the few in which behavior spreads by copying instead.
- **Inherited rules that respond to conditions** (development and plasticity, "cooperate when ..."). *Researched in part*: inherited conditional strategies, such as helping only those in good standing in the [indirect-reciprocity ladder](/evolved-cooperation/indirect-reciprocity-progress).

**Nurture** (everything else)

- **Individual learning** within a life, by trial and error. *The main facet researched*: the learning agents of PredPreyGrass and the [learned-cooperation](/learned-cooperation) pages.
- **Social and cultural learning**: copying, teaching and norms, passed on without genes. *Researched in four kinds of experiment*: copying in a grass commons with punishment, copying a richer neighbor, an inherited degree of social learning in PredPreyGrass, and culture between groups ([list](/what-is-nature-what-is-nurture#where-culture-appears-in-the-experiments)).
- **Upbringing and development**: food in childhood, care by parents. *Researched a little*: in PredPreyGrass a parent pays its newborn's starting energy, and in the [fathers world](/evolved-cooperation/pair-bonding-progress) food is brought to mothers of dependent children.
- **The environment earlier generations leave behind** (niche construction). *Only implicitly*: in the grass worlds each generation finds the grass that earlier grazers left.
- **Property and wealth**: land, stores, bequests. *Not modeled yet.*
- **Epigenetic inheritance**: marks on gene expression that outlast a life. *Not modeled yet.*

So far the experiments join mainly two of these facets: genetic evolution and individual learning.

### Two Groups of Experiments

The long-term goal is to show how nature and nurture together give rise to cooperation: evolution shapes inherited tendencies and learning capacities, learning changes the social and ecological environment, and those changed environments alter what selection favors next. That is a distant goal, because it joins two questions that are each hard to answer. The experiments therefore fall into two groups:

1. **When does cooperation arise, and when does it last?** Here the behavior studied is always cooperation, and it comes from evolution alone or from learning alone. Results on it are graded by its two parts: **level 3** when cooperation arises from rare, **level 2** when it lasts against defectors once common, and **level 1**, the target, when it does both while defectors keep arising. A second label says whether cooperating was a real dilemma or a mutual benefit, the easier case.
2. **How do nature and nurture combine?** Here evolution and learning act in the same model. Most of these experiments are **not about cooperation**, but about survival or about inherited body traits such as speed and view distance.

The simulations test particular parts of the proposed feedback loop; their results do not establish that either process alone is insufficient to explain human cooperation.

## The Argument in Brief

Cooperation is treated here as a behavioral pattern that can emerge when helping, coordinating, or sharing creates enough future benefit to outweigh its immediate cost. The difficult case is not cooperation between already-aligned agents, but cooperation among agents whose interests partly conflict.

The project studies that human problem with agent-based models, evolutionary simulations, and reinforcement-learning agents. The current models are mechanism tests rather than complete descriptions of human social life. They isolate ingredients likely to matter for humans, including learning, selection, reciprocity, resource scarcity, reputation, partner choice, and ecological feedback.

A central question concerns motivation: **when does selection favor inherited rewards or predispositions that enable agents to learn cooperation?** Evolution can shape what agents find rewarding, while learning shapes how they pursue it. The project tests when this interaction supports cooperation, competition or exploitation, and how learned behavior changes subsequent selection. This is a research objective; which parts have been demonstrated is set out in [Evidence So Far](/evidence-so-far).

## The Research Map

Display 1 shows where the experiments belong. Its rows are the two questions, with the goal that joins them at the bottom. Its columns are worlds of rising realism: simple worlds that isolate one ingredient, ecological worlds with space and resources, and finally PredPreyGrass, the project's main world, in which predators stand for humans. Each row is a ladder from left to right, and the bottom-right cell is the goal: cooperation from evolution and learning together in PredPreyGrass. The project's target is level 1 there, cooperation among predators that arises from rare and lasts while defectors keep arising. It counts by any process, so it can also be reached in the evolution or learning row of the PredPreyGrass column.

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
  <a href="/evidence-so-far#experiment-map" aria-label="Open the colour map of all experiments"><img
    src="/img/the-nature-and-nurture-of-cooperation-and-competition/research-map.svg"
    alt="Display 1: Research map with two questions and one goal as rows, and simple worlds, ecological worlds and PredPreyGrass as columns"
    style={{ width: '100%' }}
  /></a>
  <figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 1:</strong> The research map: two questions and the goal that joins them, each studied in worlds of rising realism.</figcaption>
</figure>

**[Open the colour map of all experiments →](/evidence-so-far#experiment-map)** It shows the same map with every experiment placed in its cell, coloured by outcome (green success, red failure, grey no verdict yet), with each experiment's level and links to its code and results. Clicking Display 1 opens it too.

### Where Each Question Stands

**1. When does cooperation arise, and when does it last?** Partly answered. On the [Experiment Map](/evidence-so-far#experiment-map), graded strictly on 2026-12-19, none of the 55 cooperation entries passed the full test of arising (level 3) or of lasting (level 2). A [test of 2026-12-20](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level3_arises/RESULTS.md) added the missing comparisons for two of them, which reached level 3 in that test, both outside PredPreyGrass: Kanwal and Gardner's island model (with a dilemma) and the indirect-reciprocity ladder's grid model. A [lasts test of 2026-12-21](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level2_lasts_kg/RESULTS.md) then took Kanwal and Gardner's model to level 2 at 1,000 breeders (second attempt), and a [level-1 test of 2026-12-22](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level1_kg/RESULTS.md) to level 1 at that size, against the two defectors tested: the first entry at level 1, in an island model, not in PredPreyGrass. A [lasts test of 2026-12-22](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level2_lasts_ir/RESULTS.md) took the indirect-reciprocity grid model to level 2, at 320 cells, against the same two kinds of defector, and a [level-1 test of 2026-12-22](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level1_ir/RESULTS.md) to level 1 at that size, first under the owner's reading that helping must hold once it has risen from a rare start, and on 2026-12-23 also strictly ([test](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung17c_emergence/RESULTS.md): from no helping at all, helping arose and held in 177 of 200 runs). Under the owner's reading alone it rose in 30 of 200 runs and held in all 30, so only 15% of rare starts rose and held). For 22 of the 56 entries (one added on 2026-12-22), partial tests point to a level: tests that lack some of the comparisons the levels require, such as a rise above chance only.

- In simpler models, by those partial tests, costly help lasted or spread when it was assumed to be worth several times its cost and went mostly to other helpers or to relatives.
- In PredPreyGrass, learning hunters approached adult deer with a partner nearby more often than chance, in a [hunt that needs two](/learning-selection-interaction/predpreygrass-continuous/deer-stag-hunt) and so gives a mutual benefit. That is a partial test pointing to level 3: chance ignores that hunters gather where the deer are, and no world without the partner's benefit for adults was run.
- Costly cooperation that lasts there when cheating pays [has not been shown](/evidence-so-far#costly-cooperation-in-predpreygrass-conclusion). The owner stopped the search for it on 2026-12-14, with a few exceptions approved later; the last of those lines (gifts of meat that rots, between foragers) closed on 2026-12-17, goal not reached.

**2. How do nature and nurture combine?** This group has the project's strongest results on evolution and learning working together. They are about survival and bodies, not cooperation.

- In a rebuild of the world of [Ackley and Littman (1991)](/learning-selection-interaction/ackley-littman-1991), 83 of 100 populations with both evolution and learning lasted the full run, against 37 with learning alone and 33 with evolution alone.
- In PredPreyGrass, learning [changed how the speed of predators evolved](/learning-selection-interaction/predpreygrass-continuous/evolving-bodies). Most [earlier trials](/learning-selection-interaction/darwin-baldwin-trial-log) there found no reliable effect.

**Goal: cooperation from both together.** Not reached. No entry in any row has reached the target, level 1 among predators in PredPreyGrass.

- In the [two-timescale simulations](/learning-selection-interaction/simulations), evolution and learning act together on cooperation, but they were not compared with either process alone, and cooperation did not start rare.
- In a [model of households](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/learning/README.md) in which care for kin is learned, populations lasted no better than with a small fixed amount of care.
- In PredPreyGrass, most attempts stopped early or did not meet their tests. In one [hunt](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/stag_hunt_forward_view_nature_nurture/README.md), predators learn when to join and also inherit a tendency to cooperate, but whether selection favors that tendency was not tested against a control.

## Where to Start

### New to the Project

Read in this order:

1. [How Evolution and Learning Shape Cooperation and Competition](/nature-nurture-human-behavior) for the full conceptual argument.
2. [What is Nature, What is Nurture?](/what-is-nature-what-is-nurture) for what the two words cover and which parts the project models.
3. [Highlights](/highlights) for the strongest results in one short page, before the full audit.
4. [Evidence So Far](/evidence-so-far) for which tests passed, failed, were inconclusive or were not tested, which levels partial tests point to, and which results on the second question are null.
5. [What is Cooperation?](/what-is-cooperation) for the definition used across the site.
6. [Cooperation in Perspective](/cooperation-in-perspective) for where cooperation fits within human behavior more broadly.
7. [Evolved Cooperation](/evolved-cooperation) for cooperation shaped by selection across generations.
8. [Learned Cooperation](/learned-cooperation) for cooperation acquired through experience within a lifetime.
9. [Interaction Evolved-Learned Cooperation](/learning-selection-interaction/theory) for the two-timescale argument connecting both processes.
10. [Learning Steers Body Evolution](/learning-selection-interaction/predpreygrass-continuous/evolving-bodies) for an example of nature and nurture combined outside cooperation.

### Evidence First

Start with [Evidence So Far](/evidence-so-far) for the current status of the argument, or go straight to its [colour map of all experiments](/evidence-so-far#experiment-map): every experiment in its cell of the research map, green for success, red for failure, grey for no verdict, each with its level and links to its code and results. Then use the source pages for each question.

**1. When does cooperation arise, and when does it last?**

- [Kin Selection](/evolved-cooperation/kin-selection-progress), [Direct Reciprocity](/evolved-cooperation/direct-reciprocity-progress) and [Indirect Reciprocity](/evolved-cooperation/indirect-reciprocity-progress) follow three mechanisms step by step from simple models toward an ecology, including the steps that failed.
- [A Replicated Stag Hunt](/learning-selection-interaction/predpreygrass-continuous/deer-stag-hunt) documents learned partnering in PredPreyGrass where both hunters gain: a partial test pointing to level 3, with no dilemma.
- [Costly Cooperation in PredPreyGrass](/evidence-so-far#costly-cooperation-in-predpreygrass-conclusion) explains what was not shown there.

**2. How do nature and nurture combine?** (survival and bodies, not cooperation)

- [Ackley & Littman (1991)](/learning-selection-interaction/ackley-littman-1991) describes the survival world in which evolution and learning together beat either alone.
- [Learning Steers Body Evolution](/learning-selection-interaction/predpreygrass-continuous/evolving-bodies) covers the evolution of speed, view distance and field of view under learned behavior.
- [Darwin/Baldwin Trial Log](/learning-selection-interaction/darwin-baldwin-trial-log) gives the full trial history, including what did not work.

**Goal: cooperation from both together**

- [Two-Timescale Simulations](/learning-selection-interaction/simulations) documents the models in which cooperation is both learned and selected.

Read those pages as the evidential core of the site. Some model pages are demonstrations or conceptual probes; not every page is a final result.

### Models First

See the [Model Library](/model-library) for a catalog of the models that have their own page, sorted by the same two questions. Use this path instead if you want a guided reading order:

1. [Evolved Cooperation](/evolved-cooperation) for the evolutionary model overview.
2. [Nowak Mechanisms](/evolved-cooperation/nowak-mechanisms) for classical routes by which cooperation can spread.
3. [Cooperative Hunting](/evolved-cooperation/cooperative-hunting), [Spatial Prisoner's Dilemma](/evolved-cooperation/spatial-prisoners-dilemma), and [Retained Benefit](/evolved-cooperation/retained-benefit) for ecological model examples with browser replays, plus [Spatial Altruism](/evolved-cooperation/spatial-altruism), a foundational replication of the same flavor rather than an original scenario.
4. [PredPreyGrass](/learning-selection-interaction/predpreygrass) for the richer predator-prey-grass environment.
5. [Two-Timescale Simulations](/learning-selection-interaction/simulations) for models that explicitly combine learning and selection.

## How the Site Is Organized

The site mixes three kinds of material:

- **Concept pages** define the argument and vocabulary: [How Evolution and Learning Shape Cooperation and Competition](/nature-nurture-human-behavior), [What is Nature, What is Nurture?](/what-is-nature-what-is-nurture), [What is Cooperation?](/what-is-cooperation), [What is Adversarial Behavior?](/what-is-adversarial-behavior), [Cooperation in Perspective](/cooperation-in-perspective), [Evolved Cooperation](/evolved-cooperation), [Learned Cooperation](/learned-cooperation), and [Interaction Evolved-Learned Cooperation](/learning-selection-interaction/theory).
- **Evidence overview** gives the status of the two questions, grades every experiment with the research framework's levels, and holds the colour map of all experiments: [Evidence So Far](/evidence-so-far).
- **Model pages** describe simulation systems and what each one is meant to isolate — see the [Model Library](/model-library) for the full catalog: [Nowak Mechanisms](/evolved-cooperation/nowak-mechanisms), [Spatial Altruism](/evolved-cooperation/spatial-altruism), [Cooperative Hunting](/evolved-cooperation/cooperative-hunting), [Spatial Prisoner's Dilemma](/evolved-cooperation/spatial-prisoners-dilemma), [Retained Benefit](/evolved-cooperation/retained-benefit), [PredPreyGrass](/learning-selection-interaction/predpreygrass), and [Two-Timescale Simulations](/learning-selection-interaction/simulations).
- **Research-log pages** preserve trial history, null results, failures, and open questions: [Darwin/Baldwin Trial Log](/learning-selection-interaction/darwin-baldwin-trial-log) and [Related Research](/learning-selection-interaction/related-research-predpreygrass) (including a foldable Nature/Nurture mindmap).

For a first pass, read concept pages before model pages, and model pages before research logs. The logs are useful, but they are closer to lab notes than to the main argument.

## References

- Ackley, D. H., and Littman, M. L. (1991). *Interactions between learning and evolution*. In C. G. Langton, C. Taylor, J. D. Farmer, and S. Rasmussen (Eds.), *Artificial Life II*, 487–509. Addison-Wesley.
- Hinton, G. E., and Nowlan, S. J. (1987). *How learning can guide evolution*. *Complex Systems*, 1(3), 495–502.
- Nowak, M. A. (2006). *Five rules for the evolution of cooperation*. *Science*, 314(5805), 1560–1563. https://doi.org/10.1126/science.1133755
