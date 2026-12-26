---
id: highlights
title: Highlights
description: What this project has and has not shown about evolution, learning and cooperation, in one short page, with a link to the details behind each result.
slug: /highlights
---

# Highlights

This page gives the main results in short form: what was shown, what was not, and how far each result reaches. Every item links to its details, and [Evidence So Far](/evidence-so-far) is the longer status overview. All results come from computer models. None of them is direct evidence about humans.

## In Short

**Shown, in the models tested**

- Evolution and learning together kept populations alive longer than either alone: 83 of 100 populations lasted the full run, against 37 with learning alone and 33 with evolution alone ([item 1](#1-evolution-and-learning-together-beat-either-alone)).
- Learning changed how a body trait evolved: from one branch point, predator speed rose in all six runs with learning and fell in all six without it ([item 2](#2-learning-changed-how-a-body-trait-evolved)).
- Learning hunters approached prey with a partner 12 to 23% more often than chance, in a hunt that needs two. Both hunters gain, so there is no dilemma; partial tests point to level 3 ([item 3](#3-hunters-approached-prey-in-pairs-where-a-catch-needs-two)).
- In simpler models, memory of partners and reputation kept costly help going, with help assumed to be worth three times its cost. Reputation reaches level 1, with a dilemma, in a grid model; for memory, partial tests point to level 2 ([item 5](#5-memory-and-reputation-kept-costly-help-going-in-simpler-models)).
- Costly help to relatives spread under narrow conditions, for example on islands where help was worth 28 times its cost; partial tests point to level 3 ([item 6](#6-costly-help-to-relatives-spread-under-narrow-conditions)).
- In the Ethnocentrism model, agents that help only their own colour fell from 75.5% to 12.9% of the population when colour stopped being inherited; partial tests point to level 2 ([item 7](#7-ethnocentrism-fell-when-colour-stopped-tracking-descent)).
- Help spread most reliably when it paid the helper back: in the Retained Benefit model, cooperation ended below neutral when no benefit stayed with the helper and at 0.79 when all did; partial tests point to level 3 ([item 8](#8-help-that-pays-the-helper-back-spread-most-reliably)).

**Not shown**

- **Costly cooperation that lasts in PredPreyGrass when cheating pays.** PredPreyGrass is the project's main world, in which predators stand for humans. Gifts of food were worth only about one to three times their cost, helping by reputation also lasted with reputations shuffled, and restraint in grazing came closest but its registered test was invalid ([item 4](#4-costly-cooperation-was-not-shown-to-last-in-predpreygrass)).
- Costly cooperation that starts rare in that world and spreads while cheaters keep arising: level 1 among predators in PredPreyGrass, the project's target.
- Any level by the framework's full test in PredPreyGrass. Outside PredPreyGrass one entry reaches level 1 (Kanwal and Gardner's island model, at 1,000 breeders, against the two defectors tested, [test of 2026-12-22](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level1_kg/RESULTS.md)) and a second level 1 (the indirect-reciprocity ladder's grid model at 320 cells, against the same two defectors, [test of 2026-12-22](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level1_ir/RESULTS.md); also from no helping at all: helping arose and held in 177 of 200 runs, [test of 2026-12-23](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung17c_emergence/RESULTS.md)); partial tests point to a level in 22 of the 56 cooperation entries of the Experiment Map; the [Experiment Map](/evidence-so-far#experiment-map) can arrange them by level.
- A finished model of human cooperation. Language, norms and institutions, among other things, are still missing.

Terms used below: *pre-registered* means that the test and its pass mark were written down before the run. A *control* is the same model with the mechanism under test switched off or scrambled. Cooperation results are graded with the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md): *level 3*, cooperation arises from rare; *level 2*, once common it lasts against the defectors tested; *level 1*, both, while defectors keep arising. A *partial test* passed only a weaker comparison than the framework asks for: it points to a level but is not the level. *No dilemma* means cheating did not pay, the easy case. The full list of terms is in [How Results Are Graded](/evidence-so-far#how-to-read-the-evidence).

## 1. Evolution and Learning Together Beat Either Alone

[Trial 12](/learning-selection-interaction/darwin-baldwin-trial-log) tests the main result of [Ackley and Littman (1991)](/learning-selection-interaction/ackley-littman-1991) in a rebuild of the artificial world that paper describes. Of 100 populations with both evolution and learning, 83 lasted the full million steps, against 37 with learning alone and 33 with evolution alone. The combination also beat populations that did not adapt and populations that acted at random (p < 0.00001 in all four comparisons). In a later world whose carnivores depend on their prey (Trial 14), it again beat evolution alone; its lead over learning alone depended on the setting.

**Limits.** This is about survival, not cooperation. The learning rule, the genome encoding and some constants differ from the paper's, and agents cannot see what kind of object is near. Surviving is also much easier here: in the paper 7 of 100 populations with both lasted the full run.

## 2. Learning Changed How a Body Trait Evolved

In [Trial 15](/learning-selection-interaction/predpreygrass-continuous/evolving-bodies), predators in a continuous version of PredPreyGrass inherit their top speed and share one policy. From one branch point, speed rose in all six runs where that policy kept learning and fell in all six where it was frozen. From a second, speed rose in most frozen runs too, but less than in every run with learning. One plausible route is that extra speed paid about twice as much under the learned policies.

**Limits.** Both branch points come from one training run. The learning is shared by the species, not individual, and the learned policies differ from the frozen one in more than their use of speed. No arms race between predator and prey bodies appeared.

## 3. Hunters Approached Prey in Pairs Where a Catch Needs Two

In a [deer hunt](/learning-selection-interaction/predpreygrass-continuous/deer-stag-hunt) in PredPreyGrass, an adult deer can be caught only by two hunters together. In six pre-registered training runs (two sets of three), hunters approached adult deer with a partner near 12 to 23% more often than chance in all six; five of the six met the three main registered tests (one fell short on coexistence; one of the five narrowly missed a secondary test by the deer's energy).

**Grade.** Partial tests point to level 3, no dilemma: chance ignores that hunters gather where the food is, and for adult deer there was no registered control in which hunting in pairs gives no extra benefit (a later control removed that benefit for deer of middle size only).

**Limits.** The effect is small, and a partner is required by rule. Both hunters gain, so this is mutual benefit, not cooperation against a temptation to cheat. In an [older hunt](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/stag_hunt_inherited_defectors/RESULTS.md) where predators can refuse to help, cheaters by birth were selected out, but refusing would have paid in only 0.09% of encounters.

## 4. Costly Cooperation Was Not Shown to Last in PredPreyGrass

The hard case is cooperation when cheating pays. In [every line tried in PredPreyGrass](/evidence-so-far#costly-cooperation-in-predpreygrass-conclusion), cheating did not pay (no dilemma), cooperation did not last (failed), or the test could not tell (inconclusive); where help was worth too little, the test was not reached. No PredPreyGrass experiment reaches a level; partial tests point to one in five, none with a dilemma shown for the part that passed.

- **Gifts of food** were worth only about one to three times their cost in several screens. Where they were worth more, they fell short in another way.
- **Reputation:** helping also lasted when reputations were shuffled.
- **Restraint in grazing** came closest. In one of 32 grass layouts it was kept in 18 of 20 runs (control: 0 of 20), but the registered test was invalid, and most kinds of over-grazer were not kept rare.

**Limits.** This does not show that costly cooperation is impossible in such a world.

## 5. Memory and Reputation Kept Costly Help Going in Simpler Models

Helpers who [remember their partners](/evolved-cooperation/direct-reciprocity-progress) held out against defectors in 100 of 100 runs, up to a grid world where predators catch living prey. With the memory shuffled they never did. Helpers who go by [reputation](/evolved-cooperation/indirect-reciprocity-progress) did the same on a grid with energy, food and starvation (100 of 100 runs, control 0 of 100); on a smaller grid, single unconditional defectors and half-helpers introduced rare never took over while neutral markers sometimes did, and with shuffled reputations both spread (level 2, [test of 2026-12-22](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level2_lasts_ir/RESULTS.md)); starting from 6 among defectors, with defectors arriving, helping rose in 30 of 200 runs and held in all 30, and in none with shuffled reputations (level 1 under the owner's reading; from no helping at all helping later arose and held in 177 of 200 runs, so level 1 also under the strict reading, [test of 2026-12-23](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung17c_emergence/RESULTS.md); [test of 2026-12-22](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level1_ir/RESULTS.md)).

**Grade.** With a dilemma. Memory: partial tests point to level 2, because defectors were not introduced rare and repeatedly and compared with neutral markers. Reputation: level 1 by the full test in the grid model at 320 cells ([test of 2026-12-22](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level1_ir/RESULTS.md), first under the owner's reading that helping must hold once it has risen; then also strictly: from no helping at all, helping arose and held to the end of 600,000 states in 177 of 200 runs, [test of 2026-12-23](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung17c_emergence/RESULTS.md)). The earlier spread from 2% (73 of 100 runs, 0 of 100 with shuffled reputations) remains a partial test: it was not the registered test of its stage and no neutral markers were used.

**Limits.** Help was assumed to be worth three times its cost. On the memory line, gifts that only move food from one animal to another failed. The tests of lasting start with helpers common. The first version with private opinions missed its pass mark (45 of 100 runs, 80 needed).

## 6. Costly Help to Relatives Spread Under Narrow Conditions

[Kin selection](/evolved-cooperation/kin-selection-progress) here means costly help that spreads because it goes to relatives, own offspring included. In an island model, help to neighbours other than own offspring, worth 28 times its cost, spread from a low start in 20 of 20 runs. When the gift was pooled for other islands, it did so in none. Care for own young also spread in a model with energy, starvation and limited food.

**Grade.** Partial tests point to level 3: for help on the islands with a dilemma, for care of own young with the dilemma not measured. The controls change several things at once, and whether help lasts against invaders was not tested.

**Limits.** These results are consistent with kin selection, but the controls change more than relatedness. Costly help to relatives has not been shown with agents that move in search of food; the line in PredPreyGrass was closed on 2026-12-16. The linked page has every step, including the failed ones.

## 7. Ethnocentrism Fell When Colour Stopped Tracking Descent

In a port of the [Ethnocentrism model](/evolved-cooperation/kin-selection#kin-cues-the-ethnocentrism-model) of Hammond and Axelrod (2006), agents that help only their own colour become about three quarters of the population. When colour was no longer inherited, their share fell from 75.5% to 12.9%, while help was given about as often. Shuffling positions, which brought relatedness among neighbours down to the level of random mixing, went with help falling from 75.6% to 11.0% of meetings. A pre-registered prediction from Hamilton's rule got the direction right in all 8 conditions far from the threshold; close to it the test was inconclusive (6 of 8 correct, 2 unclear, none wrong).

**Grade.** Partial tests point to level 2, with a dilemma: invaders were not introduced rare and repeatedly and compared with neutral markers.

**Limits.** This is one lattice model, in which kin selection and network reciprocity describe the same process. The experiments narrow other differences between conditions but do not remove them.

## 8. Help That Pays the Helper Back Spread Most Reliably

A pre-registered sweep of the [Retained Benefit](/evolved-cooperation/retained-benefit#a-pre-registered-sweep-of-the-retained-fraction) model varied how much of the benefit stays with the helper and its lineage. With a benefit of three times the cost, cooperation ended below the neutral level when none was kept (0.090 against 0.190) and at 0.792 when all was kept. At eight times the cost it rose at every setting. Read together with items 6 and 7, help spread most reliably when it paid the helper back.

**Grade.** Partial tests point to level 3; whether there is a dilemma depends on how much benefit is kept.

**Limits.** This is one abstract model. It cannot separate the helper's own share from benefit to relatives, and it does not show that keeping benefit is necessary.

## 9. Published Results Rebuilt Here

**Reproduced**

- Boyd and Richerson (2009), on [culture](/evolved-cooperation/boyd-richerson-2009-culture) and on [migration](/evolved-cooperation/boyd-richerson-2009-voting-with-feet): the main patterns were reproduced, with differences in the details. In the migration model, spreading the group-beneficial behavior did not reliably raise welfare.
- [Boyd et al. (2003)](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/altruistic_punishment/RESULTS.md) on punishment and [Pepper and Smuts (2000)](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/restrained_grazing/RESULTS.md) on restrained grazing: the patterns were reproduced. For punishment, the levels match the paper's figure only at twice the stated conflict rate. Restrained grazing came closest of all experiments to a level (partial tests point to level 1, with a dilemma in one setting), but follow-up tests did not give stable restraint: milder over-grazers took over.
- [Kanwal and Gardner (2022)](/evolved-cooperation/kin-selection-progress#external-check-kanwal-and-gardner-2022), on costly help to patch-mates.
- [Mitteldorf and Wilson (2000)](/evolved-cooperation/spatial-altruism), on help between neighbors: in all fifteen of the paper's settings with empty sites, the advantage passes from free-riders to helpers close to the benefit the paper gives. Help did not spread from a rare start in a later test.

**Reproduced in part**

- [Ackley and Littman (1994)](/evolved-cooperation/ackley-littman-1994), on the evolution of signals: in the two cases run here, types that depend on signals evolved and persisted in the runs, as in the paper; whether they last against invaders was not tested. The paper's third case, in which they take over, has not been run.
- [Foerster et al. (2018)](/learned-cooperation/foerster2018): two learners that anticipate each other come close to the paper's result. Against a simple learner their advantage is as large as in the paper, but both earn more than they do there.
- [Prosser (2022)](/learning-selection-interaction/prosser-2022), on learning that acts on linked traits: the main pattern appeared in 30 runs per condition, at a much smaller scale.
- [Gavrilets (2012)](/evolved-cooperation/pair-bonding-progress), on pair bonding: three of the four runs in the paper's main figure were reproduced; in the fourth the change came much later than in the paper. In PredPreyGrass one screen on males feeding mothers passed and three later ones did not.

**Not tested properly**

- [Hughes et al. (2018)](/learned-cooperation/hughes2018): in the game Cleanup, guilt gave no gain, but training was far shorter than in the paper. In the second game, Harvest, episodes were five times shorter than in the paper. In both, guilt and envy were also much weaker than in the paper.
- [McKee et al. (2023)](/learned-cooperation/mckee2023): not tested here. In the runs of 2026-09-09, training collapsed to almost no cooperation in every run, also with the reputation mechanism switched off.
- [Leibo et al. (2017)](/learned-cooperation/leibo2017): the games and learners are built, but the paper's claim has not been tested at its scale. One small payoff measurement did not show a dilemma.

## 10. Lessons for Building These Models

- **A hand-written reward can beat a reward for reproduction.** In [Trial 13](/learning-selection-interaction/darwin-baldwin-trial-log#trial-by-trial-ledger), a cautious strategy took over in 9 of 10 runs against a reckless one, and beat a reward given only at reproduction in 27 of 30. It was designed by hand. With a stronger, pooled learner, rewards left to evolve kept a large divergence in 3 of 30 runs, none close to it.
- **Sparse rewards did best in this setting.** In a [comparison of five reward designs](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/non_evolutionary/discrete_space/project_reward_shaping/README.md), a reward given only at reproduction led to the most births. Each design had one training run, so this supports a working baseline, not a general rule.
- **A changing trait is not yet selection.** A model-fitting test after Hunt (2006) and Lande (1976) is used in [several modules](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/README.md) to tell directional change from drift.

## What This Adds Up To

The strongest results are about evolution and learning working together, on survival and on bodies. For cooperation two models outside PredPreyGrass reach a level by the framework's full test: Kanwal and Gardner's island model level 1 (at 1,000 breeders, against the two defectors tested), with a dilemma, and the indirect-reciprocity ladder level 1 (at 320 cells, arising from no helping at all in 177 of 200 runs, with help assumed worth three times its cost), with a dilemma; in PredPreyGrass the best are partial tests, none with a dilemma. One reading across the lines, not a test, is this. Where costly cooperation clearly held against its control, the benefit of helping was assumed. Where the ecology had to produce that benefit, cooperation failed at least one registered test. Joining the two is the open problem; [What wore the protection away](/evidence-so-far#what-wore-the-protection-away) compares the lines in detail.

## References

- Ackley, D. H., and Littman, M. L. (1991). *Interactions between learning and evolution*. In C. G. Langton, C. Taylor, J. D. Farmer, and S. Rasmussen (Eds.), *Artificial Life II*, 487–509. Addison-Wesley.
- Ackley, D. H., and Littman, M. L. (1994). *Altruism in the evolution of communication*. In R. A. Brooks and P. Maes (Eds.), *Artificial Life IV*, 40–48. MIT Press.
- Boyd, R., Gintis, H., Bowles, S., and Richerson, P. J. (2003). *The evolution of altruistic punishment*. *Proceedings of the National Academy of Sciences*, 100(6), 3531–3535. https://doi.org/10.1073/pnas.0630443100
- Boyd, R., and Richerson, P. J. (2009). *Culture and the evolution of human cooperation*. *Philosophical Transactions of the Royal Society B*, 364(1533), 3281–3288. https://doi.org/10.1098/rstb.2009.0134
- Boyd, R., and Richerson, P. J. (2009). *Voting with your feet: payoff biased migration and the evolution of group beneficial behavior*. *Journal of Theoretical Biology*, 257(2), 331–339. https://doi.org/10.1016/j.jtbi.2008.12.007
- Foerster, J., Chen, R. Y., Al-Shedivat, M., Whiteson, S., Abbeel, P., and Mordatch, I. (2018). *Learning with opponent-learning awareness*. *Proceedings of AAMAS 2018*, 122–130.
- Gavrilets, S. (2012). *Human origins and the transition from promiscuity to pair-bonding*. *Proceedings of the National Academy of Sciences*, 109(25), 9923–9928. https://doi.org/10.1073/pnas.1200717109
- Hammond, R. A., and Axelrod, R. (2006). *The evolution of ethnocentrism*. *Journal of Conflict Resolution*, 50(6), 926–936. https://doi.org/10.1177/0022002706293470
- Hughes, E., Leibo, J. Z., Phillips, M., Tuyls, K., Dueñez-Guzmán, E., Castañeda, A. G., Dunning, I., Zhu, T., McKee, K. R., Koster, R., Roff, H., and Graepel, T. (2018). *Inequity aversion improves cooperation in intertemporal social dilemmas*. *Advances in Neural Information Processing Systems 31* (NeurIPS 2018).
- Hunt, G. (2006). *Fitting and comparing models of phyletic evolution: random walks and beyond*. *Paleobiology*, 32(4), 578–601. https://doi.org/10.1666/05070.1
- Kanwal, J., and Gardner, A. (2022). *Population viscosity promotes altruism under density-dependent dispersal*. *Proceedings of the Royal Society B: Biological Sciences*, 289(1970), 20212668. https://doi.org/10.1098/rspb.2021.2668
- Lande, R. (1976). *Natural selection and random genetic drift in phenotypic evolution*. *Evolution*, 30(2), 314–334. https://doi.org/10.1111/j.1558-5646.1976.tb00911.x
- Leibo, J. Z., Zambaldi, V., Lanctot, M., Marecki, J., and Graepel, T. (2017). *Multi-agent reinforcement learning in sequential social dilemmas*. *Proceedings of AAMAS 2017*, 464–473. arXiv:1702.03037
- McKee, K. R., Hughes, E., Zhu, T. O., Chadwick, M. J., Koster, R., Castañeda, A. G., Beattie, C., Graepel, T., Botvinick, M., and Leibo, J. Z. (2023). *A multi-agent reinforcement learning model of reputation and cooperation in human groups*. arXiv:2103.04982
- Mitteldorf, J., and Wilson, D. S. (2000). *Population viscosity and the evolution of altruism*. *Journal of Theoretical Biology*, 204(4), 481–496. https://doi.org/10.1006/jtbi.2000.2007
- Pepper, J. W., and Smuts, B. B. (2000). *The evolution of cooperation in an ecological context: an agent-based model*. In T. A. Kohler and G. J. Gumerman (Eds.), *Dynamics in Human and Primate Societies*. Oxford University Press. https://doi.org/10.1093/oso/9780195131673.003.0008
- Prosser, D. (2022). *The interaction between lifetime learning and evolution*. PhD thesis, University of Southampton.
- van Doesburg, P. (2026). *PredPreyGrass: reward-shaping investigation, methodology and results*. Project documentation. https://github.com/doesburg11/PredPreyGrass/blob/2563a083bb3feb6401b3830a6c89f293859b0f33/predpreygrass/non_evolutionary/discrete_space/project_reward_shaping/README.md
