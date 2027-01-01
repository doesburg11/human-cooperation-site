---
id: evidence-so-far
title: Evidence So Far
description: A status overview of the evidence on the site's two questions, graded with the levels of the research framework, with the Experiment Map of all experiments.
sidebar_position: 3
slug: /evidence-so-far
---

import ResearchMapOutcomes from '@site/src/components/ResearchMapOutcomes';

# Evidence So Far

This page gives the status of the site's two questions. The record of each experiment, with its grade, what was missing and links to its code and results, is in the [Experiment Map](#experiment-map); this page does not repeat it. The conclusion for PredPreyGrass, with the readings across its lines, is on [Costly Cooperation in PredPreyGrass](/costly-cooperation-in-predpreygrass).

## Bottom Line

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead><tr><th>Question</th><th>Status (2026-12-31)</th><th>Closest result</th></tr></thead>
      <tbody>
        <tr><td><strong>1. When does cooperation arise, and when does it last?</strong></td><td><strong>Partly answered.</strong> Three entries reach level 1, with a dilemma, by the full test of the <a href="https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md">research framework</a>. All are outside PredPreyGrass, all were tested against unconditional defectors and half-helpers, and in all the size of the benefit of helping is set by hand (assumed outright in the first two; in the third, help saves energy at a fixed rate). In 21 of the 57 cooperation entries partial tests point to a level: 1 to level 1, 6 to level 2, 14 to level 3.</td><td>&bull; Kanwal and Gardner's (2022) island model (kinship), at 1,000 breeders (<a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level1_kg/RESULTS.md">test of 2026-12-22</a>; lasting passed at the second attempt).<br/>&bull; The indirect-reciprocity grid model (reputation), at 320 cells (from a rare start helping rose in only 30 of 200 runs, but then held in all 30; <a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level1_ir/RESULTS.md">test of 2026-12-22</a>), also from no helping at all: helping arose and held to the end of 600,000 states in 177 of 200 runs, and in none with shuffled reputations (<a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung17c_emergence/RESULTS.md">test of 2026-12-23</a>).<br/>&bull; The camp fire model (help that saves energy), at one fuel cost: single cheaters among helpers never took over, a single helper among non-helpers took over far more often than a neutral marker, and from no helping the fuel brought rose and held in 100 of 100 runs of 1,000,000 steps, in none of 100 in each control (<a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/camp_fire_level_test/RESULTS.md">test of 2026-12-31</a>).</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;In PredPreyGrass</td><td>No level. Partial tests point to one in 5 entries, none with a dilemma shown for the part that passed.</td><td>Pairs hunting adult deer (partial tests point to level 3, no dilemma); inherited cheaters selected out in the older stag hunt (point to level 2, no dilemma)</td></tr>
        <tr><td><strong>2. How do nature and nurture combine?</strong></td><td><strong>Shown outside cooperation.</strong> Not graded with the levels, which are about cooperation. Two results passed their registered comparisons.</td><td>Evolution and learning together beat either alone (Trial 12); learning changes how a body gene evolves (Trial 15)</td></tr>
        <tr><td><strong>Goal: both together</strong></td><td><strong>Not reached.</strong> The target is level 1 among predators in PredPreyGrass, by any process. Where evolution and learning act together on cooperation, as in the <a href="/learning-selection-interaction/simulations">two-timescale simulations</a>, they were not compared with either alone, and cooperation did not start rare.</td><td>None</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> Status of the two questions and the goal. Levels: level 3, cooperation arises from rare; level 2, once common it lasts against the defectors tested; level 1, both, while defectors keep arising.</figcaption>
</figure>

In plain terms: the site has strong computational evidence that evolution across generations and learning within lifetimes can work better together than either alone. For cooperation it has model results that reciprocity, reputation, kinship, partner choice and spatial structure can help cooperation spread or last under defined conditions. Three models outside PredPreyGrass passed the framework's full test for level 1: Kanwal and Gardner's kin model, the indirect-reciprocity grid model (also from no helping at all, in 177 of 200 runs), both with the benefit of helping assumed, and the camp fire model, in which help saves energy at a rate set by hand, at one fuel cost. The other results of this kind on these mechanisms passed only a weaker comparison than the framework asks for, or none. In PredPreyGrass, costly cooperation that lasts when cheating pays has not been shown ([conclusion](/costly-cooperation-in-predpreygrass)).

The expanded research matrix distinguishes cultural learning from genetic evolution. Existing cultural copying models are now assigned to that row. The grass-commons imitation and birth-based arms are displayed separately, not as new runs. No dedicated experiments in cumulative cultural cooperation (individual plus cultural learning with fixed biology) or the combined three-process row have been completed. No new cooperation level is claimed. The site does not have a human-specific model of cooperation and competition. The evidence concerns mechanisms that are relevant to human behaviour, not language, norms, institutions, moral psychology, culture or identity.

## How Results Are Graded {/* #how-to-read-the-evidence */}

Every experiment carries its own verdict, and every cooperation experiment also carries the two labels of the research framework. The words below are used in one sense only, on this page and in the map.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead><tr><th>Term</th><th>Meaning</th></tr></thead>
      <tbody>
        <tr><td><strong>Success / failure</strong> (green / red)</td><td>The experiment met, or did not meet, its own registered test, or reproduced its paper's main result. Green does not mean that a level was reached: badges in the map mark what a colour hides, such as an assumed benefit or no dilemma. The badge <em>copying</em> marks entries in which behaviour spreads, in all or part of the experiment, by individuals copying others instead of by births: culture, which is nurture passed on across generations (see <a href="/what-is-nature-what-is-nurture">What is Nature, What is Nurture?</a>).</td></tr>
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

- **On the research map** (the front page's [research map](/#the-research-map)): six research directions form the rows, and three worlds of rising realism form the columns. The bottom-right cell is the main goal; the other 17 are sub-goals. Existing cultural-copying models occupy the cultural-learning row; the cumulative-learning and three-process rows have no dedicated entries yet.
- **By level**: the cooperation entries grouped by the highest level their tests point to, then by what happened where no level is in sight (a part failed, inconclusive, not tested), each group sorted by dilemma.

Open an entry for its grade, what it shows, its main limitation, and links to the pages and the code and results behind it. Some notes:

- In the learning row nothing evolves; the family screens there used fixed rules of giving, to decide whether a training run was worthwhile.
- The nature-and-nurture row is mostly about survival and bodies, not about cooperation; the [trial log](/learning-selection-interaction/darwin-baldwin-trial-log) covers all fifteen trials. In that same genetic-evolution-plus-individual-learning row, the two-timescale simulations (formerly in the goal row) are the main models in which cooperation is both learned and selected; two smaller models (learned care for kin in households, and a hunt with a learned choice to join and an inherited tendency to cooperate) also combine both.
- The two Boyd entries are in cultural learning. The grass-commons track is shown in two entries, one for payoff-biased imitation (step 2) and one for birth-based transmission (step 3); both missed their registered maintenance test. This split adds one map entry, not a new experiment or a new grade. Mixed-process shared-policy PPG trials remain in their original row with copying badges.
- A ladder is split by the world its stages reached, so one text can serve several entries; an entry is a place on the map, not always one experiment.

<figure className="site-table-figure">
  <ResearchMapOutcomes />
  <figcaption className="site-table-caption"><strong>Display 3:</strong> The experiments on the research map, by outcome: green success, red failure, grey no verdict yet or a demonstration (labelled as such). "By level" regroups them with the research framework's grades (2026-12-19).</figcaption>
</figure>

## Question 1: Cooperation, by Level {/* #question-1-cooperation-by-level */}

Three of the 57 cooperation entries reach a level by the full test, all outside PredPreyGrass, all level 1. Most older tests did not make the comparisons the framework asks for. The groups below follow the "By level" arrangement of the map.

**Level 1 reached (three entries: two on 2026-12-22, the camp fire on 2026-12-31).** All passed the full test in one setting, in its three parts: helping arises from a rare start, it lasts against the defectors tested, and it holds in long runs while those defectors keep arriving. In each control, with the mechanism scrambled (juveniles shuffled across patches; reputations shuffled; the fire's warmth sent to a random camp, or newborns started in a random camp), rare helpers did not spread, the defectors spread when placed among helpers, and helping stayed low in the long runs. All have a dilemma: with the mechanism scrambled, helpers lose in mixed groups (in the camp fire: in mixed worlds), while a patch or world of helpers does better than one of defectors.

Limits of all three:

- only unconditional defectors and half-helpers were tested, so none is a general claim of stability;
- the control changes more than the mechanism it scrambles;
- the size of the benefit of helping is set by hand: assumed outright in the first two (a fixed survival rule in the island model, help worth three times its cost on the grid), and in the camp fire a fixed rule for how much upkeep a unit of fuel saves. This leaves open the case where the ecology must produce it ([What wore the protection away](/costly-cooperation-in-predpreygrass#what-wore-the-protection-away));
- none says anything yet about predators in PredPreyGrass.

The numbers of each part are in [Highlights, item 1](/highlights#level-1-results) and on the pages linked below.

**Kinship: Kanwal and Gardner's (2022) island model**, at 1,000 breeders with two per patch. A single rare helper among non-helpers left more descendants than a neutral marker. Single defectors placed among helpers grew more slowly than neutral markers and fixed less often. In 20 of 20 runs of 200,000 generations from no helping, with such a defector arriving every 200 generations, helping rose and stayed above the registered floor. Further limits: lasting passed at the second attempt, chosen after the first attempt's partial counts pointed the same way (disclosed); with five breeders per patch lasting failed against half-helpers, so that setting is not level 1; the model has a fixed number of breeders, no energy and no movement. Details and figures: [level 1](/evolved-cooperation/kin-selection-progress#level-1-at-1000-breeders), [lasting](/evolved-cooperation/kin-selection-progress#level-2-at-1000-breeders) and the earlier test of [arising alone](/evolved-cooperation/kin-selection-progress#level-3-by-the-full-test).

<figure style={{ margin: '0 0 1.25rem 0', textAlign: 'center' }}>
  <a href="/evolved-cooperation/kin-selection-progress#external-check-kanwal-and-gardner-2022">
    <img
      src="/img/evolved-cooperation/kin-selection/kanwal_gardner_level1.png"
      alt="Display 4: The Kanwal and Gardner level-1 test at 1,000 breeders, two per patch, in four panels: a rare helper's lineage outgrows a neutral marker's; with juveniles shuffled, helpers starting at half fall to about 4%; in 20 of 20 runs of 200,000 generations from no helping, with defectors arriving, mean helping stays near 0.38, above the floor of 0.24, against about 0.10 with the shuffle; and the first 5,000 generations of those runs."
      style={{ display: 'block', width: '100%', maxWidth: '620px', height: 'auto', margin: '0 auto' }}
    />
  </a>
  <figcaption className="site-table-caption"><strong>Display 4:</strong> The first level-1 entry, Kanwal and Gardner's island model (two breeders per patch): arises (A), dilemma (B), and arises and lasts while defectors arrive (C, D). Blue: patch-mates related; red: juveniles shuffled. The benefit of helping is assumed by the model's survival rule. Click for the full-size figure and its caption (Display 12 of the kin selection progress page), and the contrast with five breeders per patch (Display 13).</figcaption>
</figure>

**Reputation: the indirect-reciprocity ladder's grid model (stage 29)**, at 320 cells. Groups of 6 discriminators placed at random among defectors took over more often than groups of 6 neutral marker defectors. Single defectors placed among helpers never took over, while neutral markers sometimes did. In 200 long runs from 6 discriminators among 314 defectors, with such a defector arriving every 200 states, helping rose from the rare start in only 30 and held in all 30. This is level 1 **under the reading the owner chose before the run**: helping that has risen from a rare start must hold. Under a strict reading rare starts usually failed, so a second test was registered ([stage 31](/evolved-cooperation/indirect-reciprocity-progress#stage-31-helping-from-none), 2026-12-23, one attempt): from 320 defectors with no helping at all, helping arose and held without a break to the end of 600,000 states in 177 of 200 runs. By the registered rule, level 1 now holds under the strict reading as well. Further limits: the grid has 320 cells only; arising from the rare start is growth from a few scattered individuals, not invasion by single lineages. Details and figures: [the tests behind this level](/evolved-cooperation/indirect-reciprocity-progress#later-registered-tests).

<figure style={{ margin: '0 0 1.25rem 0', textAlign: 'center' }}>
  <a href="/evolved-cooperation/indirect-reciprocity-progress#later-registered-tests">
    <img
      src="/img/evolved-cooperation/indirect-reciprocity/indirect_reciprocity_level1.png"
      alt="Display 5: The indirect-reciprocity level-1 test at 320 cells in four panels: groups of 6 discriminators outgrow neutral marker groups with reputations intact and vanish with reputations shuffled; with reputations shuffled discriminators are lost in mixed groups while worlds of discriminators hold more individuals than worlds of defectors; in 200 long runs with defectors arriving, helping rose early in 30 and held in all of them, more rose later, and none passed the floor with reputations shuffled; and the first 5,000 states of those runs."
      style={{ display: 'block', width: '100%', maxWidth: '620px', height: 'auto', margin: '0 auto' }}
    />
  </a>
  <figcaption className="site-table-caption"><strong>Display 5:</strong> The second level-1 entry, the indirect-reciprocity grid model at 320 cells: arises (A), dilemma (B), and the run with defectors arriving (C, D). Here, level 1 under the owner's reading: 30 of 30 runs that rose held, 15% of all runs. The strict reading passed later, in a separate test from no helping at all (177 of 200 runs). Help is assumed worth three times its cost. Click for the full-size figure and its caption (Display 9 of the indirect reciprocity progress page).</figcaption>
</figure>

<figure style={{ margin: '0 0 1.25rem 0', textAlign: 'center' }}>
  <a href="/evolved-cooperation/indirect-reciprocity-progress#stage-31-helping-from-none">
    <img
      src="/img/evolved-cooperation/indirect-reciprocity/indirect_reciprocity_emergence.png"
      alt="Display 6: Stage 31 of the indirect-reciprocity ladder in three panels: from 320 defectors with no helping, helping with reputations intact rises run by run to full helping and stays there, while with reputations shuffled every run stays low; the share of intact runs in which helping is established climbs to 179 of 200 by state 450,000, and stays at zero when shuffled; 177 intact runs held, against none shuffled."
      style={{ display: 'block', width: '100%', maxWidth: '620px', height: 'auto', margin: '0 auto' }}
    />
  </a>
  <figcaption className="site-table-caption"><strong>Display 6:</strong> The strict reading of the same entry (stage 31): from 320 defectors with no helping at all, with defectors and half-helpers arriving, helping arose and held without a break to the end of 600,000 states in 177 of 200 runs (bar 160), and in none of 200 with reputations shuffled. Help is assumed worth three times its cost. Click for the full-size figure and its caption (Display 13 of the indirect reciprocity progress page).</figcaption>
</figure>

**Help that saves energy: the camp fire model**, at one fuel cost (1.90 times the warmth a helper gives itself). A predator pays energy for fuel, and everybody resting in its camp then loses less energy; predators hunt living prey and can starve. A single helper among non-helpers that follow warm camps left more descendants than a neutral marker and took over far more often. Single never-helpers and half-helpers placed among helpers never took over, while neutral markers sometimes did. In 100 of 100 runs of 1,000,000 steps from no helping, with mutation and such cheaters arriving, the fuel brought rose and held. Further limits: one fuel cost inside a narrow band (a screen of 2026-12-22 met all its checks only over costs a factor of 1.36 apart, short of the 1.5 required, and a follow-up with camps that refuse freeloaders did not widen the band: [results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/camp_fire_gate/RESULTS.md)); in the test of lasting all helpers brought the same fuel; kinship is not separated from predators following warm camps; and the level was shown with hunting on the 49 grounds around a camp (in a later step the screen's checks held with 25 grounds and not with 9: [results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/camp_fire_hunting_range/RESULTS.md); in a check after it they held with 9 grounds, and with the camp's own ground only, once nobody could follow warm camps: [results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/camp_fire_following_check/RESULTS.md); a limit on who may join a camp, tighter than its 14 places, met them with 9 grounds and not with the own ground only: [results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/camp_fire_join_limit/RESULTS.md); with the own ground only, helping arose and stayed when predators moved to camps drawn at random as often as they had moved to warmer camps at the most, and was lost again with moves to warmer camps: [results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/camp_fire_random_moves/RESULTS.md); a price in energy on a move to a warmer camp, up to the upkeep of 16 steps, did not bring helping back there: [results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/camp_fire_travel_cost/RESULTS.md)). Details: [the camp fire on the kin selection page](/evolved-cooperation/kin-selection-progress#camp-fire) and the [results of the level test](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/camp_fire_level_test/RESULTS.md).

**Partial tests point to level 1 (one entry).** This is restraint in grazing on small, well-separated grass patches, after Pepper and Smuts (2000), in a rule-based grid world: in one setting with a dilemma, single over-grazers that take 99% of a plant fixed in 0 of 6,000 introductions, but only while offspring stayed in their parent's patch, and milder over-grazers (60 to 90%) took over, so restraint is not stable there. A screen and a map of 32 layouts in PredPreyGrass grass got no further, partly because neutral trials did not finish. The [Experiment Map](#experiment-map) entries on restrained grazing and the module's [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/restrained_grazing/RESULTS.md) have the details.

**Partial tests point to level 2 (six entries).** The direct-reciprocity ladder up to a grid world with energy, food and starvation (stage 20; two entries), the indirect-reciprocity ladder's first stages (2 to 19), the Nowak mechanisms, the Ethnocentrism model's kin cues, and inherited cheaters in the older stag hunt in PredPreyGrass. On the direct-reciprocity ladder cooperation held once common and was lost with shuffled partner memory. What was missing: invaders were not introduced rare and repeatedly and compared with neutral markers. On that ladder help was also assumed to be worth three times its cost, and in the stag hunt refusing to help would have paid in only 0.09% of encounters, so no dilemma was found (consistent with mutual benefit).

**Partial tests point to level 3 (fourteen entries).** Among them the kin ladder in Moran and island models (stages 2 to 5), the retained-benefit sweep, punishment in a grass commons (spread from one cooperative group only), pair bonding after Gavrilets (2012), care for own young, calls to short-lived food, two opponent-aware learners in the repeated Prisoner's Dilemma after Foerster et al. (2018), and in PredPreyGrass pairs hunting adult deer (more often than chance, in a hunt that needs two) and the grazing screen and map. What was missing: rare cooperators' lineages were not compared with neutral markers introduced the same way, or there was no control with the mechanism removed; in learning, a rise above chance ignores that agents gather where the food is.

**One pattern among these.** Cooperation spread most reliably when helping paid the helper back (weak altruism). Help that leaves the helper worse off spread only under narrow conditions, such as close relatives as neighbours and a benefit far larger than the cost (14 or 28 times in the island models, where 3.5 and 5 were not enough). This is a pattern across abstract models, not proof that the helper's own return is the deciding cause ([Highlights, item 7](/highlights#7-help-that-pays-the-helper-back-spread-most-reliably); the fuller plain-language reading is on the [Evolved Cooperation](/evolved-cooperation#in-plain-terms) page).

**Where no level is in sight.** A part failed, that is, missed its registered criterion or showed no detectable effect in an exploratory test, in 13 entries, among them the gifts of rotting meat, the rescue-gift simulation, joint harvest, sharing among stag hunters, Mitteldorf and Wilson's (2000) model tested from a rare start, the [search for emergent cooperation](/learning-selection-interaction/predpreygrass-continuous/emergent-cooperation) in PredPreyGrass, where training added no measurable coordination (not pre-registered), and the [PPO study](/learned-cooperation/repeated-prisoners-dilemma/ppo-study) of the repeated Prisoner's Dilemma, where no (horizon, player) result was significant at `alpha = 0.05` after Holm correction across 40 comparisons. Three are inconclusive, among them the port of reputation-based helping into PredPreyGrass, where helping also lasted with shuffled reputations. One, Boyd and Richerson (2009), spread only from a foothold. In 15 neither part was tested: among them PredPreyGrass screens that stopped because help was worth too little compared with its cost, or was not shown to be repaid, and the demonstrations.

### The Three Ladders into PredPreyGrass

Kin selection, indirect reciprocity and direct reciprocity were each built up one ingredient at a time from an abstract model towards PredPreyGrass, and each stopped before it or at it.

- **Kin selection.** Costly help to own offspring and to other relatives spread in abstract and island models ([stepwise table](/evolved-cooperation/kin-selection-progress)); none of those models has agents that move in search of food. In PredPreyGrass, help to parents and children ended higher than in the controls but cost the helper about no births; food given between adult relatives by fixed rules lowered births by 10 to 27%; in a restart with costly help by fertile adults (2026-12-15 to 2026-12-16), gifts to young were worth about 1 to 3 times their cost against a bar of 8.8. The line was closed on 2026-12-16.
- **Indirect reciprocity.** Reputation-based helping was maintained against shuffled reputations through [stage 29](/evolved-cooperation/indirect-reciprocity-progress); in that model, at 320 cells, it reaches level 1, also under the strict reading: from no helping at all, helping arose and held in 177 of 200 runs ([strict test](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung17c_emergence/RESULTS.md); [level-1 test](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level1_ir/RESULTS.md); [lasts test](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level2_lasts_ir/RESULTS.md)). In the PredPreyGrass port helping lasted with shuffled reputations too, so reputations were not shown to be needed.
- **Direct reciprocity.** Helping was maintained against shuffled partner memory through [stage 20](/evolved-cooperation/direct-reciprocity-progress). Gifts that only move food failed; the port into PredPreyGrass stopped at its first screen.

What stood in the way on the two reciprocity lines: the benefit of help was assumed, not produced by the ecology; and with newborns next to their parent, much of the help could go to nearby relatives (about half of the gift turns in the direct-reciprocity screen; not measured in the reputation port), so the controls could not tell reciprocity or reputation apart from help to kin. How much the assumed benefit matters was measured afterwards in the reputation grid model (stages 32 to 34, 2026-12-23 and 2026-12-24): established helping lasted in none of 100 runs with help worth 1.5 or 1.25 times its cost, and the value modelled for PredPreyGrass, about 1.2 to 1.33, lies below 1.5 and around 1.25. With the gain to the population removed or reduced, helping became established and lasted less often than with the full gain; those tests changed more than the gain, so they do not show that it is the cause. This is consistent with a too-small benefit being enough to explain the failure of reputation in PredPreyGrass, but does not show it; the numbers and their limits are under [Value of Help and Gain to the Population](/costly-cooperation-in-predpreygrass#value-of-help-and-gain-to-the-population). On the kin line, help either cost nothing or was worth too little. Network reciprocity and group selection have not been taken through such a ladder, and no ladder used agents that learn to help, apart from copying a neighbour in one stage ([stage 30](/evolved-cooperation/indirect-reciprocity-progress#later-registered-tests)), where copying gave no improvement.

## Question 2: Nature and Nurture {/* #main-result */}

The strongest result is Trial 12: in a rebuild of the world of Ackley and Littman (1991), combined evolution and learning beat evolution alone, learning alone, no adaptation and random behaviour (`p < 0.00001` in each comparison; [details](/learning-selection-interaction/ackley-littman-1991#10-this-sites-from-scratch-replication)). In [Trial 15](/learning-selection-interaction/predpreygrass-continuous/evolving-bodies), predator speed in the continuous PredPreyGrass world rose more when the shared predator policy kept learning than when it was frozen, at both of two branch points of one training run (at the first, it rose in all six learning runs and fell in all six frozen ones), a case of learning changing how a gene evolves. [Highlights](/highlights) gives both in short, with their limits.

These results concern survival and the evolution of bodies, not cooperation. They support the two-timescale mechanism the cooperation argument depends on; they do not by themselves demonstrate cooperation.

**Nulls.** Trials 1 to 10 in [PredPreyGrass](/learning-selection-interaction/predpreygrass), under a policy shared by all animals of a species, showed no selection-driven change (seven null, one rejected, one paused, one stopped early), across several heritable traits. One plausible reading is that the genome needs a direct channel into individual behaviour, which Trial 15 fits for bodies; Trial 12 used a different world, so it does not show that the shared policy was the cause.

Read next: [Nature and Nurture Combined: the Theory](/learning-selection-interaction/theory), [Ackley & Littman (1991)](/learning-selection-interaction/ackley-littman-1991), [Darwin/Baldwin Trial Log](/learning-selection-interaction/darwin-baldwin-trial-log).

## Cooperation in PredPreyGrass {/* #costly-cooperation-in-predpreygrass-conclusion */}

<span id="why-the-lines-fell-short"></span><span id="moved-energy"></span><span id="what-wore-the-protection-away"></span><span id="what-a-design-would-need"></span>

The question was whether cooperation among predators, which stand for humans here, can last when cheating is tempting. **No line in PredPreyGrass has shown that.** In each, cheating did not pay (no dilemma), cooperation did not last (failed), or the test could not tell (inconclusive); where help was worth too little, the test was not reached (not tested). This does not show that costly cooperation is impossible in such a world.

The conclusion in full and the readings across the lines have their own page, [Costly Cooperation in PredPreyGrass](/costly-cooperation-in-predpreygrass):

- [what was shown and what was not](/costly-cooperation-in-predpreygrass#conclusion);
- [why the lines fell short](/costly-cooperation-in-predpreygrass#why-the-lines-fell-short), by what was missing in each group of lines;
- [moved energy](/costly-cooperation-in-predpreygrass#moved-energy): gifts that only move energy from one predator to another;
- [what wore the protection away](/costly-cooperation-in-predpreygrass#what-wore-the-protection-away), a comparison with the models in which costly cooperation did last, and the [proposed entry checks](/costly-cooperation-in-predpreygrass#entry-checks) for a next line;
- [what a design would need](/costly-cooperation-in-predpreygrass#what-a-design-would-need), a reading of tests, pilots and probes in the grid model of indirect reciprocity and of paper notes; in PredPreyGrass no helping was tested, only the relatedness of predators' neighbours was measured.

## Replications Without a Fair Test {/* #non-replications */}

Three of the published models rebuilt here did not test their paper's claim, two of them in the Cleanup environment. In [Hughes et al. (2018)](/learned-cooperation/hughes2018), guilt and the baseline were each ahead in 3 of 6 seed comparisons, but training lasted about 4.3 million steps against about 170 million in the paper, where most of guilt's lead appears after about 80 million, and guilt and envy were given much less weight than in the paper; a longer Cleanup run, registered at the paper's length, was stopped on 2026-12-17 before any test. In [McKee et al. (2023)](/learned-cooperation/mckee2023), training collapsed to near-zero cleaning in both the identifiable and anonymous conditions, also with the reputation mechanism switched off (runs of 2026-09-09; investigation stopped then). An environment that plain learners struggle to solve may not give a mechanism layered on top of it a fair test. In [Leibo et al. (2017)](/learned-cooperation/leibo2017), the two games and the learners are built and run end to end, but the paper-faithful set-up ran only at smoke-test scale, far below the paper's 40 million steps per condition; one longer Wolfpack run used a differently configured learner (RLlib, 120 million environment steps, but about 12.5 times fewer training samples than the repository's paper-faithful set-up at 40 million steps), so the paper's claim was not tested; one small payoff measurement in Wolfpack did not form a dilemma.

## Open Questions

- Can costly cooperation last in PredPreyGrass when cheating pays? Not shown in any line ([conclusion](/costly-cooperation-in-predpreygrass)). The [proposed entry checks](/costly-cooperation-in-predpreygrass#entry-checks) say what a next line should have.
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
