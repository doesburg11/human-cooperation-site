---
id: evidence-so-far
title: Evidence So Far
description: A status overview of the evidence on the site's two questions, graded with the levels of the research framework, with the Experiment Map of all experiments and a reading of why costly cooperation has not lasted in PredPreyGrass.
sidebar_position: 3
slug: /evidence-so-far
---

import ResearchMapOutcomes from '@site/src/components/ResearchMapOutcomes';

# Evidence So Far

This page gives the status of the site's two questions and the reading across the experiments. The record of each experiment, with its grade, what was missing and links to its code and results, is in the [Experiment Map](#experiment-map); this page does not repeat it.

## Bottom Line

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead><tr><th>Question</th><th>Status (2026-12-19)</th><th>Closest result</th></tr></thead>
      <tbody>
        <tr><td><strong>1. When does cooperation arise, and when does it last?</strong></td><td>No experiment reaches a level by the full test of the <a href="https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md">research framework</a>. In 23 of the 55 cooperation entries partial tests point to a level: 2 to level 1, 6 to level 2, 15 to level 3.</td><td>Restrained grazing after Pepper and Smuts (2000): partial tests point to level 1, with a dilemma in one setting, but milder over-grazers took over</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;In PredPreyGrass</td><td>No level. Partial tests point to one in 5 entries, none with a dilemma shown for the part that passed.</td><td>Pairs hunting adult deer (partial tests point to level 3, no dilemma); inherited cheaters selected out in the older stag hunt (point to level 2, no dilemma)</td></tr>
        <tr><td><strong>2. How do nature and nurture combine?</strong></td><td>Not graded with the levels, which are about cooperation. Two results passed their registered comparisons.</td><td>Evolution and learning together beat either alone (Trial 12); learning changes how a body gene evolves (Trial 15)</td></tr>
        <tr><td><strong>Goal: both together</strong></td><td>Not reached. The target is level 1 among predators in PredPreyGrass, by any process.</td><td>None</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> Status of the two questions and the goal. Levels: level 3, cooperation arises from rare; level 2, once common it lasts against the defectors tested; level 1, both, while defectors keep arising.</figcaption>
</figure>

In plain terms: the site has strong computational evidence that evolution across generations and learning within lifetimes can work better together than either alone. For cooperation it has model results that reciprocity, reputation, kinship, partner choice and spatial structure can help cooperation spread or last under defined conditions, but each passed only a weaker comparison than the framework asks for. In PredPreyGrass, costly cooperation that lasts when cheating pays has not been shown ([conclusion](#costly-cooperation-in-predpreygrass-conclusion)).

The site does not have a human-specific model of cooperation and competition. The evidence concerns mechanisms that are relevant to human behaviour, not language, norms, institutions, moral psychology, culture or identity.

## How Results Are Graded {/* #how-to-read-the-evidence */}

Every experiment carries its own verdict, and every cooperation experiment also carries the two labels of the research framework. The words below are used in one sense only, on this page and in the map.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead><tr><th>Term</th><th>Meaning</th></tr></thead>
      <tbody>
        <tr><td><strong>Success / failure</strong> (green / red)</td><td>The experiment met, or did not meet, its own registered test, or reproduced its paper's main result. Green does not mean that a level was reached: badges in the map mark what a colour hides, such as an assumed benefit or no dilemma.</td></tr>
        <tr><td><strong>Demonstration / no verdict</strong> (grey)</td><td>A model that shows a mechanism without a test set in advance, or a replication whose main case was not run.</td></tr>
        <tr><td><strong>Level 1, 2, 3</strong></td><td>The framework's full test was passed. Level 3 (arises): cooperation rising from rare beats both neutral markers introduced the same way and a control with the mechanism removed (in learning: a same-batch control in which cooperating gives no extra benefit). Level 2 (lasts): each named invader, introduced rare and repeatedly, does no better than neutral, and does take over with the mechanism removed. Level 1: both in the same setting while defectors keep arising.</td></tr>
        <tr><td><strong>Partial test</strong></td><td>A part passed only a weaker comparison, such as a rise above chance in learning, or a control without neutral markers. It points to a level but is not the level.</td></tr>
        <tr><td><strong>Not established</strong></td><td>The grade of a part (arises, lasts or level 1) for which only a partial test passed: the result supports the part, but a comparison the framework requires is missing (each entry lists what). It is not a pass.</td></tr>
        <tr><td><strong>Foothold only</strong></td><td>The grade of "arises" when cooperation spread only from a seeded group or cluster, not from rare cooperators placed as single mutants or a few scattered ones. It is reported by that name and is weaker than "arises".</td></tr>
        <tr><td><strong>Dilemma / no dilemma</strong></td><td>With the protecting mechanism switched off, inside a mixed group a defector does better than a cooperator, while a group of cooperators does better than a group of defectors. No dilemma (mutual benefit) counts, but it is the easy case.</td></tr>
        <tr><td><strong>Failed</strong></td><td>The test of arising or lasting ran and missed its registered criterion, or, in an exploratory test without one, showed no detectable effect against its control or null baseline. That does not always mean cooperation was gone: under punishment, defectors stayed below neutral but not by the required margin; some tests measured a stand-in for the cooperative act. The entry says what was measured.</td></tr>
        <tr><td><strong>Inconclusive</strong></td><td>The test ran but could not tell, for example because neutral trials did not finish in time.</td></tr>
        <tr><td><strong>Not tested</strong></td><td>The line stopped before the test, often at a screen that found help worth too little, or the model is a demonstration.</td></tr>
        <tr><td><strong>Null</strong></td><td>Used only for effect tests outside cooperation (question 2): the tested design showed no reliable effect.</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 2:</strong> The words used to grade results. Records before 2026-12-19 keep their own wording; the levels were set afterwards by reading them, without new runs (<a href="https://github.com/doesburg11/PredPreyGrass/blob/main/REGRADE_2026-12-19.md">re-grade</a>).</figcaption>
</figure>

## Experiment Map

Display 3 holds every experiment of the site. Two arrangements are offered:

- **On the research map** (the front page's [research map](/#the-research-map)): rows are the two questions and the goal, columns are worlds of rising realism, from simple worlds to PredPreyGrass.
- **By level**: the cooperation entries grouped by the highest level their tests point to, then by what happened where no level is in sight (a part failed, inconclusive, not tested), each group sorted by dilemma.

Open an entry for its grade, what it shows, its main limitation, and links to the pages and the code and results behind it. Some notes:

- In the learning row nothing evolves; the family screens there used fixed rules of giving, to decide whether a training run was worthwhile.
- The nature-and-nurture row is mostly about survival and bodies, not about cooperation; the [trial log](/learning-selection-interaction/darwin-baldwin-trial-log) covers all fifteen trials. In the goal row only the two-timescale simulations have cooperation that is both learned and selected.
- A ladder is split by the world its rungs reached, so one text can serve several entries; an entry is a place on the map, not always one experiment.

<figure className="site-table-figure">
  <ResearchMapOutcomes />
  <figcaption className="site-table-caption"><strong>Display 3:</strong> The experiments on the research map, by outcome: green success, red failure, grey no verdict yet or a demonstration (labelled as such). "By level" regroups them with the research framework's grades (2026-12-19).</figcaption>
</figure>

## Question 1: Cooperation, by Level {/* #question-1-cooperation-by-level */}

None of the 55 cooperation entries reaches a level by the full test. Most older tests did not make the comparisons the framework asks for. The groups below follow the "By level" arrangement of the map.

**Partial tests point to level 1 (two entries).** The first is restraint in grazing on small, well-separated grass patches, after Pepper and Smuts (2000), in a rule-based grid world with energy stores, births at an energy threshold, starvation and newborns next to their parent. In one setting, over-grazing paid the individual (a dilemma), yet single over-grazers that take 99% of a plant fixed in 0 of 6,000 introductions, against 39 for a neutral label, and took over with the mechanism off. But the growth of their lineages was not compared with neutral markers, the result held only while offspring stayed in their parent's patch, and over-grazers taking 60 to 90% took over; the evolving rate settled at about 86%. Restraint is not stable there. A first screen and a map of 32 layouts in PredPreyGrass grass did not get further: in the one layout where restraint held although over-grazing paid, the registered test was invalid because neutral trials did not finish.

The second is the indirect-reciprocity ladder up to a grid world with energy, food and starvation (rungs 17a2 and 17b, relabelled later on 2026-12-19). Once common, helpers who go by reputation held out in 100 of 100 runs and lost in all 100 with shuffled reputations. In the same model, with defectors arising by mutation, 2% of them placed at random took over in 73 of 100 runs, against 0 of 100 with shuffled reputations. But that spread was not the registered test of its rung, the shuffled arm differed in two things, no neutral markers were introduced, the two parts started from different mixes, and help was assumed to be worth three times its cost.

**Partial tests point to level 2 (six entries).** The direct-reciprocity ladder up to a grid world with energy, food and starvation (rung 13d), the Nowak mechanisms, the Ethnocentrism model's kin cues, and inherited cheaters in the older stag hunt in PredPreyGrass. On the direct-reciprocity ladder cooperation held once common and was lost with shuffled partner memory. What was missing: invaders were not introduced rare and repeatedly and compared with neutral markers. On that ladder help was also assumed to be worth three times its cost, and in the stag hunt refusing to help would have paid in only 0.09% of encounters, so there was no dilemma.

**Partial tests point to level 3 (fifteen entries).** Among them the kin ladder in Moran and island models (steps 2 to 5), Kanwal and Gardner's (2022) model, the retained-benefit sweep, punishment in a grass commons (spread from one cooperative group only), pair bonding after Gavrilets (2012), care for own young, calls to short-lived food, two opponent-aware learners in the repeated Prisoner's Dilemma after Foerster et al. (2018), and in PredPreyGrass pairs hunting adult deer (more often than chance, in a hunt that needs two) and the grazing screen and map. What was missing: rare cooperators' lineages were not compared with neutral markers introduced the same way, or there was no control with the mechanism removed; in learning, a rise above chance ignores that agents gather where the food is.

**One pattern among these.** Cooperation spread most reliably when helping paid the helper back (weak altruism). Help that leaves the helper worse off spread only under narrow conditions, such as close relatives as neighbours and a benefit far larger than the cost (14 or 28 times in the island models, where 3.5 and 5 were not enough). Costly care for one's own young spread at every tested step up to energy, starvation and limited food. This is a pattern across abstract models, not proof that the helper's own return is the deciding cause. The fuller plain-language reading is on the [Evolved Cooperation](/evolved-cooperation#in-plain-terms) page.

**Where no level is in sight.** A part failed, that is, missed its registered criterion or showed no detectable effect in an exploratory test, in 13 entries, among them the gifts of rotting meat, the rescue-gift simulation, joint harvest, sharing among stag hunters, Mitteldorf and Wilson's (2000) model tested from a rare start, the [search for emergent cooperation](/learning-selection-interaction/predpreygrass-continuous/emergent-cooperation) in PredPreyGrass, where training added no measurable coordination (not pre-registered), and the [PPO study](/learned-cooperation/repeated-prisoners-dilemma/ppo-study) of the repeated Prisoner's Dilemma, where no (horizon, player) result was significant at `alpha = 0.05` after Holm correction across 40 comparisons. Three are inconclusive, among them the port of reputation-based helping into PredPreyGrass, where helping also lasted with shuffled reputations. One, Boyd and Richerson (2009), spread only from a foothold. In 15 neither part was tested: among them PredPreyGrass screens that stopped because help was worth too little compared with its cost, or was not shown to be repaid, and the demonstrations.

### The Three Ladders into PredPreyGrass

Kin selection, indirect reciprocity and direct reciprocity were each built up one ingredient at a time from an abstract model towards PredPreyGrass, and each stopped before it or at it.

- **Kin selection.** Costly help to own offspring and to other relatives spread in abstract and island models ([stepwise table](/evolved-cooperation/kin-selection-progress)); none of those models has agents that move in search of food. In PredPreyGrass, help to parents and children ended higher than in the controls but cost the helper about no births; food given between adult relatives by fixed rules lowered births by 10 to 27%; in a restart with costly help by fertile adults (2026-12-15 to 2026-12-16), gifts to young were worth about 1 to 3 times their cost against a bar of 8.8. The line was closed on 2026-12-16.
- **Indirect reciprocity.** Reputation-based helping was maintained against shuffled reputations through [rung 17a2](/evolved-cooperation/indirect-reciprocity-progress). In the PredPreyGrass port helping lasted with shuffled reputations too, so reputations were not shown to be needed.
- **Direct reciprocity.** Helping was maintained against shuffled partner memory through [rung 13d](/evolved-cooperation/direct-reciprocity-progress). Gifts that only move food failed; the port into PredPreyGrass stopped at its first screen.

What stood in the way on the two reciprocity lines: the benefit of help was assumed, not produced by the ecology; and with newborns next to their parent, help went largely to nearby relatives, so the controls could not tell reciprocity or reputation apart from help to kin. On the kin line, help either cost nothing or was worth too little. Network reciprocity and group selection have not been taken through such a ladder, and no ladder used agents that learn to help, apart from copying a neighbour in one rung ([17b](/evolved-cooperation/indirect-reciprocity-progress#learning-by-imitation-rung-17b)), where copying gave no improvement.

## Question 2: Nature and Nurture {/* #main-result */}

The strongest result is Trial 12, which tests the main result of Ackley and Littman (1991) in a rebuild of the artificial world that paper describes, with a different learning rule, genome encoding and simpler vision. With five conditions, 100 seeds each and a 1,000,000-step ceiling, combined evolution and learning beat evolution alone, learning alone, no adaptation and random behaviour, with `p < 0.00001` in each comparison (Mann-Whitney U, `n = 100` per condition). The site's human claim is not "nature alone" or "nurture alone" but a coupled system, and Trial 12 is the cleanest evidence for it.

In [Trial 15](/learning-selection-interaction/predpreygrass-continuous/evolving-bodies), animals in the continuous PredPreyGrass world carry heritable body genes (top speed, view distance, field of view) and share one learning policy per species. Branched from one run, predator speed rose in all six runs where the predator policy kept learning and fell in all six where it was frozen (+0.18 on the gene's log scale, 95% CI +0.14 to +0.22, exact `p = 0.005`, a contrast fixed in advance); from a second branch point of the same run the contrast was +0.19 (`p = 0.005`). With speeds set by hand, extra speed paid about twice as much under the learned policies as under the frozen one. Trial 15 shows learning changing how a gene evolves, the Baldwin-style link itself. Both branch points come from one training run, the learned policies differ from the frozen one in more than their use of speed, and the learning is shared across a species.

These results concern survival and the evolution of bodies, not cooperation. They support the two-timescale mechanism the cooperation argument depends on; they do not by themselves demonstrate cooperation.

**Nulls.** Trials 1 to 10 in [PredPreyGrass](/learning-selection-interaction/predpreygrass), under a policy shared by all animals of a species, were null or inconclusive for selection-driven change, across several heritable traits. One plausible reading is that the genome needs a direct channel into individual behaviour, which Trial 15 fits for bodies; Trial 12 used a different world, so it does not show that the shared policy was the cause.

Read next: [Interaction Evolved-Learned Cooperation](/learning-selection-interaction/theory), [Ackley & Littman (1991)](/learning-selection-interaction/ackley-littman-1991), [Darwin/Baldwin Trial Log](/learning-selection-interaction/darwin-baldwin-trial-log).

## Cooperation in PredPreyGrass: Conclusion {/* #costly-cooperation-in-predpreygrass-conclusion */}

*Written 2026-12-13, when the search was closed. It was reopened the same day, stopped by the owner on 2026-12-14 with a few exceptions approved later, and its last line (gifts of meat that rots) closed on 2026-12-17; the screens of that period were added here up to 2026-12-17.*

The question was whether cooperation among predators, which stand for humans here, can last when cheating is tempting. **No line in PredPreyGrass has shown that.** In each, at least one of three things happened, matching three outcomes of Display 2: cheating did not pay (no dilemma), cooperation did not last (failed), or the test could not tell (inconclusive). Where help was worth too little, the test was not reached (not tested).

**What was shown.** Both results are consistent with mutual benefit: helping pays the helper too.

- **Hunters approach prey in pairs when both hunters gain.** An adult deer can be caught only by two hunters together. In six pre-registered training runs (two sets of three), hunters approached adult deer with a partner near 12 to 23% more often than chance in all six; five of the six met the three main registered tests (one fell short on coexistence; one of the five narrowly missed a secondary test by the deer's energy). Partial tests point to level 3, no dilemma. Only hunters who touch the deer get food, so this does not test free riding ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/non_evolutionary/continuous_space/deer_stag_hunt/RESULTS.md)).
- **Cheaters lose when cheating does not pay.** In the hunt of the repository's front-page animation, predators may refuse to help and still get 10% of the catch. Cheaters by birth were selected out (partial tests point to level 2, no dilemma), but refusing would have paid in only 0.09% of encounters ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/stag_hunt_inherited_defectors/RESULTS.md)).

**What was not shown.**

- **Cooperation that stays once common although cheating pays.** Closest came restraint in grazing (one of 32 layouts, 18 of 20 runs against 0 of 20 in the control, registered test invalid, four of five over-grazers not kept below a quarter) and food gifts to starving predators (giving lasted in 1 of 28 runs at best).
- **Cooperation that starts rare and spreads while cheaters keep arising.** No valid test with a temptation to cheat showed this.
- **A working reputation or memory mechanism.** With reputations, helping also lasted when they were shuffled; the memory version stopped at its first screen.

**Later screens (2026-12-14 to 2026-12-17).** None changed the conclusion. A larger share for those who do not help in the older hunt created a temptation: from a share of 50%, cheaters that step back when not needed spread, and no protection was tested. Gifts in a world with two necessary foods, and between born hunters and gatherers, were worth 1.3 to 2.6 times their cost and were not shown to be repaid; with a wait between births or with seasons, specialists' gifts were repaid by a rough guide but no cost to the giver was shown, so no dilemma. Calls to short-lived food, outside PredPreyGrass, lasted only as a minority of about 6%. Gifts of meat that partly rots, outside PredPreyGrass, are in [What wore the protection away](#what-wore-the-protection-away).

**What this does not mean.** It does not show that costly cooperation is impossible in such a world. Not tried, among other things: cheaters that learn to cheat better, and human features such as language or institutions. In simpler models costly cooperation did last, but there its benefit was assumed rather than produced by the ecology.

### Why the Lines Fell Short

*A reading across lines that were each designed for their own question, made after the results; no experiment has tested it.*

For costly help to last, two things have to be true at once: helping must create clearly more than it costs, and enough of that gain must land on other helpers instead of on cheaters. A mechanism that worked in a simpler model tended to fall short once the model had what PredPreyGrass has: individual energy stores, births at an energy threshold, starvation, and newborns next to their parent.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead><tr><th>What was missing</th><th>Where</th><th>Evidence</th></tr></thead>
      <tbody>
        <tr><td>A dilemma: cheating mostly did not pay</td><td>Deer hunting in pairs; the older stag hunt with inherited cheaters; restraint on small patches (first grid setting and the PredPreyGrass screen); most joint-harvest settings; specialists' gifts with a birth wait</td><td>Switching to over-grazing cost the forager 0.6 to 0.8 offspring in the grid and 0.34 in PredPreyGrass; 481 of the 513 joint-harvest settings that held posed no dilemma as registered</td></tr>
        <tr><td>The ecology made help worth too little</td><td>Sharing as insurance; time-limited births; gifts to the starving; food given within families; kin gifts to young</td><td>Estimated benefit 0.9 to 1.7 times the cost in the reciprocity and time-limited-birth screens, against an assumed 3 on the reciprocity ladders; kin gifts 1 to 3 times, against 8.8 needed</td></tr>
        <tr><td>Protection against every kind of cheater, over a range of settings</td><td>Punishment in a commons; costly restraint; joint harvest; gifts of rotting meat</td><td>Punishment kept defectors at about 0.2 (0.7 without) but missed its bar; restraint held against the 99% over-grazer, not against those taking 60 to 90%; no joint-harvest setting was robust</td></tr>
        <tr><td>A control that shows which mechanism did the work</td><td>Reciprocity and reputation moved into PredPreyGrass</td><td>Helping lasted with shuffled reputations too; in the direct-reciprocity screen about half of the giving turns were between close relatives</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 4:</strong> What was missing, by group of lines (a reading, 2026-12-12, updated 2026-12-19). Some lines belong in more than one group.</figcaption>
</figure>

Two further readings, each consistent with part of the evidence and not tested as such. **Newborns next to their parent blur the controls**: help goes largely to relatives, so shuffling reputations or memory does not remove it, and kin structure is a likely confound when testing reciprocity in PredPreyGrass. **Regulation by starvation may strengthen selection within groups**: only the punishment line looked at this, through design estimates that were never run.

### Moved Energy

*A reading made after the results, 2026-12-16; not tested.*

No costly gift that only moves energy from one predator to another both passed its registered tests and clearly raised the number of predators. In most screens a gift was worth one to three times its cost: kin gifts to newborns and to dependent or hungry infants 2.9, 1.7 and 1.0 (8.8 needed); gifts to the starving about 1 with births as they are; gifts in a world with two necessary foods 1.3 to 1.6 where everybody gives. Where a gift was worth clearly more, it fell short in another way: no cost to the giver was shown (specialists with a birth wait or with seasons; meat gifts in the two-food world), it was too seldom or not stable (fruit gifts worth 6 to 7 times), or the population hardly gained: with all predators giving, the same food supported only 0.7 to 1.2% more of them ([rescue_gift_simulation](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/continuous_space/rescue_gift_simulation/RESULTS.md)). One plausible reason lies in the energy rules: a birth costs the parent exactly what the child receives and a starved predator has almost nothing left, so saving a life frees almost no food. Help that brings in more food instead of moving it is outside this reading.

### What Wore the Protection Away

*A comparison of finished lines made after their results, 2026-12-13, updated 2026-12-17; not a test. The lines differ in many ways at once, so no single difference is shown to be the cause.*

In several lines cooperators could keep out a single cheater of one kind, and still lost, or kept a sizeable share of cheaters, in a harder test. Display 5 puts them next to three models in which costly cooperation did last.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead><tr><th>Line</th><th>Benefit compared with the cost</th><th>Cheaters it faced</th><th>How often the protection could act</th><th>What happened</th></tr></thead>
      <tbody>
        <tr><td><strong>Held</strong>: helping by reputation, on a grid (rung 17a2)</td><td>3 times the cost, assumed</td><td>Chances to help evolve in small steps; mutation in 1 of 1,000 births</td><td>About 70 decisions to help per life</td><td>Kept in 100 of 100 runs; 0 of 100 with shuffled reputations (<a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung17a2_random_placement/RESULTS.md">results</a>)</td></tr>
        <tr><td><strong>Held</strong>: helping by memory of the partner, with living prey (rung 13d)</td><td>3 times, assumed</td><td>Five fixed strategies; mutation in 1 of 100 births</td><td>About 300 gifts per life</td><td>Kept in 100 of 100 runs; 0 of 100 with shuffled memory (<a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/direct_reciprocity/ladder/RESULTS.md">results</a>)</td></tr>
        <tr><td><strong>Held</strong>: help to relatives on islands (step 5)</td><td>14 or 28 times, assumed</td><td>Amount of help evolves in small steps; mutation in 1 of 50 births</td><td>No recognition needed: help stays in the patch</td><td>Rose from a low start in 20 of 20 runs; 0 of 20 when pooled for others (<a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/RESULTS.md">results</a>)</td></tr>
        <tr><td>Punishment in a grass commons</td><td>From the grass; ratio not measured</td><td>Defectors and cooperators who do not punish; mutation</td><td>Every period</td><td>Partly: defectors about 0.2 against 0.7 without punishment, but the bar was missed (9 and 12 of 20 runs) (<a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/altruistic_punishment/RESULTS.md">results</a>)</td></tr>
        <tr><td>Costly restraint in grazing, grid</td><td>From the grass; ratio not measured</td><td>First one type taking 99% of a plant, then types taking 60 to 90%, then an evolving rate</td><td>No recognition: damage falls on relatives in the patch</td><td>The 99% type was kept out, also with mutation. The 60 to 90% types took over; the evolving rate settled at about 86% (<a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/restrained_grazing/RESULTS.md">results</a>)</td></tr>
        <tr><td>Restraint in grazing, PredPreyGrass layout</td><td>From the grass; ratio not measured</td><td>Five over-grazing types, and an evolving stop level; mutation</td><td>No recognition</td><td>Single over-grazers disappeared in all 30,000 trials, but with mutation four of the five types held 0.26 to 0.32 on average. With an evolving level restraint was kept in 18 of 20 runs, as a mixture (registered test invalid) (<a href="https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/continuous_space/restrained_grazing_map/RESULTS.md">results</a>)</td></tr>
        <tr><td>Joint harvest, work that depends on the partner</td><td>From the harvest curve: 1.5 to 27 times at the best effort for a pair, middle value 4.4; lower efforts not calculated</td><td>Effort, demands and forgiveness all evolve; mutation in 1 of 100 births</td><td>2 to 20 rounds with the same partner</td><td>Kept in no run. With demands and forgiveness both fixed, work lasted in 63% of runs in selected settings (<a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/joint_harvest_reciprocity/RESULTS.md">results</a>)</td></tr>
        <tr><td>Food gifts to predators in good, inherited standing</td><td>From the food, with a birth wait set by hand: 4.4 times when all give, 2.3 when nobody else does</td><td>Never-givers, half-givers and always-givers; mutation in 1 of 100 births</td><td>Asked about 0.3 times per birth</td><td>Single non-givers were kept out (0.6% took over, 1.9% for a neutral mutant). With mutation giving lasted in 0 of 40 runs, and in 1 of 28 after a repair of the rules (<a href="https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/continuous_space/rescue_gift_simulation/RESULTS.md">results</a>)</td></tr>
        <tr><td>Gifts of meat that rots, between lasting partners who keep count</td><td>From the rotting: 3 to 14 times in a calculation with one fixed type; not measured at the levels that evolved</td><td>How much to keep, how far a partner may fall behind and how fast that is forgotten all evolve; mutation in 1 of 50 births. Both never-givers and stingy givers arise</td><td>2 to 4 gifts per life among generous givers; 25 to 43 in a later trial</td><td>Giving held by the registered bar in none of 24 settings (2026-12-17). It wore down to 2 to 53% of the generous start; never-givers made up 14 to 95%, and givers had become stingy. Giving was higher than with shuffled memory in 22 settings, but in the populations that evolved memory did not select cheaters out. These are the results of a second run: in the first, a fault made the never-givers pay gifts back; giving held in none of the 24 there either. In a short trial with lives about 11 times as long, giving did not last by the registered bar either (0 of 8 settings), but with partnerships of about 60 days it averaged 94 to 105% of the generous start, against 1 to 6% with shuffled memory. About a third of the foragers stayed cheaters (<a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/rotting_meat_exchange/RESULTS.md">results</a>)</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 5:</strong> Benefit, cheaters and protection in lines that held and lines that did not (2026-12-13; gifts of rotting meat added 2026-12-17). "Held" means the line met its own registered test; by the framework's levels these are partial tests (Experiment Map). Decisions and gifts per life are rough estimates from the reported turnover. The joint-harvest ratio was calculated afterwards: what the partner gains when you work instead of idling, divided by what that costs you.</figcaption>
</figure>

**What the comparison suggests**

1. **No line has had both halves.** Where costly cooperation clearly held against its control, the benefit was assumed. Where the ecology or the harvest had to produce it, cooperation failed at least one registered test.
2. **A large benefit is not enough.** In 48 of the 69 joint-harvest settings working at the best effort for a pair was worth at least three times its cost to the partner, and work was still lost. Gifts worth over four times their cost were lost too.
3. **Continuing mutation is not what separates them.** All three models that held faced it, and in two of them the trait itself could evolve by degrees.
4. **One fixed cheater is a weak test.** The most extreme over-grazer was the easiest to keep out; milder ones took over. Single non-givers were kept out where a steady supply of them was not.
5. **The protection has to pay for itself.** In joint harvest work was almost always lost once either demands or forgiveness could evolve. In the reputation model, in contrast, help to those with a bad reputation fell to almost nothing (0.003), which is consistent with selection for strictness.
6. **The protection has to act often.** A predator in the gift world was asked for help about 0.3 times per birth; in the two reciprocity models that held, a life contained tens to hundreds of decisions. A later test inside the first of those models (2026-12-13) found that helping was kept in 20 of 20 runs when neighbours saw at least 5% of acts, and in 0 of 20 at 2% or less ([results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/diag_decisions_per_life/RESULTS.md)). Joint harvest shows that many rounds alone do not help. In the model with rotting meat, lives 11 times as long went with two to three times as much giving (2026-12-17), but cheaters were still not selected out.

**Proposed entry checks for a next line.** Each item comes from something that went wrong, or was missing, in an earlier line. They are priorities for screening, not proven conditions: a line could work without one of them, and meeting them all does not guarantee success.

1. **Cheating pays at the level of cooperation the population really reaches**, not only at the best level. Where joint work partly survived, idling was clearly tempting in only 0.5% of the moments checked.
2. **The ecology produces the benefit**, clearly above the cost, both when cooperators are rare and when they are common.
3. **Cooperation brings in more food**, instead of moving it. With all predators giving, the same food supported only about 1% more of them. That limits the gain for the group; it does not by itself show that givers lose.
4. **The protection acts many times per life**, and if possible before a cheater has reproduced.
5. **Strict cooperators do at least as well as lenient ones** among cooperators, with errors included.
6. **The first screen already has evolving traits and continuing mutation:** cooperation by degrees, every part of the protection, and half-hearted cheaters. Before it is registered, the traits evolve in a few settings with the screen's own mutation, to see whether cooperation is left there (changed 2026-12-17). Following small steps in each trait by hand, until they stop paying, is not enough: tried before the second run of gifts of rotting meat, it foresaw giving in 18 of 24 settings, and giving lasted in none. Whether a short evolving trial lets a design through in which cooperation does last has not been tested.
7. **Protection that has run down can recover**, for example when nobody has a good reputation left.
8. **The control loses cooperation**, also when newborns start next to their parent, **and the tests can finish:** neutral trials did not resolve in time in two grazing screens.

## Replications Without a Fair Test {/* #non-replications */}

Three foundational replications did not test their paper's claim, two of them in the Cleanup environment. In [Hughes et al. (2018)](/learned-cooperation/hughes2018), guilt and the baseline were each ahead in 3 of 6 seed comparisons, but training lasted about 4.3 million steps against about 170 million in the paper, where most of guilt's lead appears after about 80 million, and guilt and envy were given much less weight than in the paper; a longer Cleanup run, registered at the paper's length, was stopped on 2026-12-17 before any test. In [McKee et al. (2023)](/learned-cooperation/mckee2023), training collapsed to near-zero cleaning in both the identifiable and anonymous conditions, also with the reputation mechanism switched off (runs of 2026-09-09; investigation stopped then). An environment that plain learners struggle to solve may not give a mechanism layered on top of it a fair test. In [Leibo et al. (2017)](/learned-cooperation/leibo2017), the two games and the learners are built and run end to end, but the paper-faithful set-up ran only at smoke-test scale, far below the paper's 40 million steps per condition; one longer Wolfpack run used a differently configured learner (RLlib, 120 million environment steps, but about 12.5 times fewer training samples than the repository's paper-faithful set-up at 40 million steps), so the paper's claim was not tested; one small payoff measurement in Wolfpack did not form a dilemma.

## Open Questions

- Can costly cooperation last in PredPreyGrass when cheating pays? Not shown in any line ([conclusion](#costly-cooperation-in-predpreygrass-conclusion)). The entry checks above say what a next line should have.
- Can kin selection be shown in a full ecological setting, with energy, limited food, starvation and agents that move, for care of own offspring and for help to other relatives? The PredPreyGrass line was [closed on 2026-12-16](/evolved-cooperation/kin-selection-progress#predpreygrass-costly-help-by-fertile-adults-by-place-2026-12-15-to-2026-12-16).
- Can the shared-policy PredPreyGrass architecture be given a direct heritable behavioural channel? Trial 15 does this for bodies; open is whether the two species' bodies respond to each other.
- What explains Trial 12's differences from Ackley and Littman's result? Survival is much easier here (83 of 100 populations with both evolution and learning lasted the full run, against 7 of 100), and here agents see only that something is near, not what. Does the paper's longitudinal genetic-assimilation pattern reproduce? A first run of one seed did not show it ([results, section 15](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/eco_evolutionary_erl_baldwin/RESULTS.md)).
- Does the drive-conditioned observation system improve learning? One comparison, one seed per arm, gave a 6.0% higher pooled return, not replicated ([Trial Log](/learning-selection-interaction/darwin-baldwin-trial-log#whats-next)).
- Which mechanism-level results still hold when explicitly human layers are added, such as social learning, norms, institutions, language, punishment, group identity and moral cognition?

## References

- Ackley, D. H., and Littman, M. L. (1991). *Interactions between learning and evolution*. In C. G. Langton, C. Taylor, J. D. Farmer, and S. Rasmussen (Eds.), *Artificial Life II*, 487–509. Addison-Wesley.
- Ackley, D. H., and Littman, M. L. (1994). *Altruism in the evolution of communication*. In R. A. Brooks and P. Maes (Eds.), *Artificial Life IV*, 40–48. MIT Press.
- Alizon, S., and Taylor, P. (2008). *Empty sites can promote altruistic behavior*. *Evolution*, 62(6), 1335–1344. https://doi.org/10.1111/j.1558-5646.2008.00369.x
- Baldwin, J. M. (1896). *A new factor in evolution*. *The American Naturalist*, 30(354), 441–451. https://doi.org/10.1086/276408
- Boyd, R., Gintis, H., Bowles, S., and Richerson, P. J. (2003). *The evolution of altruistic punishment*. *Proceedings of the National Academy of Sciences*, 100(6), 3531–3535. https://doi.org/10.1073/pnas.0630443100
- Boyd, R., and Richerson, P. J. (2009). *Culture and the evolution of human cooperation*. *Philosophical Transactions of the Royal Society B*, 364(1533), 3281–3288. https://doi.org/10.1098/rstb.2009.0134
- Boyd, R., and Richerson, P. J. (2009). *Voting with your feet: payoff biased migration and the evolution of group beneficial behavior*. *Journal of Theoretical Biology*, 257(2), 331–339. https://doi.org/10.1016/j.jtbi.2008.12.007
- Gavrilets, S. (2012). *Human origins and the transition from promiscuity to pair-bonding*. *Proceedings of the National Academy of Sciences*, 109(25), 9923–9928. https://doi.org/10.1073/pnas.1200717109
- Hamilton, W. D. (1964). *The genetical evolution of social behaviour. I*. *Journal of Theoretical Biology*, 7(1), 1–16. https://doi.org/10.1016/0022-5193(64)90038-4
- Hammond, R. A., and Axelrod, R. (2006). *The evolution of ethnocentrism*. *Journal of Conflict Resolution*, 50(6), 926–936. https://doi.org/10.1177/0022002706293470
- Hughes, E., Leibo, J. Z., Phillips, M., Tuyls, K., Dueñez-Guzmán, E., Castañeda, A. G., Dunning, I., Zhu, T., McKee, K. R., Koster, R., Roff, H., and Graepel, T. (2018). *Inequity aversion improves cooperation in intertemporal social dilemmas*. *Advances in Neural Information Processing Systems 31* (NeurIPS 2018).
- Kanwal, J., and Gardner, A. (2022). *Population viscosity promotes altruism under density-dependent dispersal*. *Proceedings of the Royal Society B: Biological Sciences*, 289(1970), 20212668. https://doi.org/10.1098/rspb.2021.2668
- Leibo, J. Z., Zambaldi, V., Lanctot, M., Marecki, J., and Graepel, T. (2017). *Multi-agent reinforcement learning in sequential social dilemmas*. *Proceedings of AAMAS 2017*, 464–473. arXiv:1702.03037
- McKee, K. R., Hughes, E., Zhu, T. O., Chadwick, M. J., Koster, R., Castañeda, A. G., Beattie, C., Graepel, T., Botvinick, M., and Leibo, J. Z. (2023). *A multi-agent reinforcement learning model of reputation and cooperation in human groups*. arXiv:2103.04982
- Mitteldorf, J., and Wilson, D. S. (2000). *Population viscosity and the evolution of altruism*. *Journal of Theoretical Biology*, 204(4), 481–496. https://doi.org/10.1006/jtbi.2000.2007
- Nowak, M. A. (2006). *Five rules for the evolution of cooperation*. *Science*, 314(5805), 1560–1563. https://doi.org/10.1126/science.1133755
- Pepper, J. W., and Smuts, B. B. (2000). *The evolution of cooperation in an ecological context: an agent-based model*. In T. A. Kohler and G. J. Gumerman (Eds.), *Dynamics in Human and Primate Societies*. Oxford University Press. https://doi.org/10.1093/oso/9780195131673.003.0008
- Taylor, P. D. (1992). *Altruism in viscous populations — an inclusive fitness model*. *Evolutionary Ecology*, 6(4), 352–356. https://doi.org/10.1007/BF02270971
- Taylor-Davies, M., Hamon, G., Boulet, T., and Moulin-Frier, C. (2024). *Emergent kin selection of altruistic feeding via non-episodic neuroevolution*. arXiv:2411.10536. Published 2025 in *Applications of Evolutionary Computation* (Lecture Notes in Computer Science), 496–509. https://doi.org/10.1007/978-3-031-90062-4_31
- Torney, C. J., Berdahl, A., and Couzin, I. D. (2011). *Signalling and the evolution of cooperative foraging in dynamic environments*. *PLoS Computational Biology*, 7(9), e1002194. https://doi.org/10.1371/journal.pcbi.1002194
- Wilensky, U. (2003). *NetLogo Ethnocentrism model*. Center for Connected Learning and Computer-Based Modeling, Northwestern University. http://ccl.northwestern.edu/netlogo/models/Ethnocentrism
