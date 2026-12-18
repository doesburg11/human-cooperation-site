---
id: evidence-so-far
title: Evidence So Far
description: A status overview of the current evidence for the site's claims about human cooperation and competition, including confirmed results, replications still untested, null results, demonstrations, and open questions.
sidebar_position: 3
slug: /evidence-so-far
---

# Evidence So Far

This page is the status overview for the site. It separates confirmed results from model demonstrations, null results, and open questions, so the argument can be read without treating every model page as equally conclusive.

The current bottom line is this: the site has strong computational evidence for the core two-timescale claim that evolution across generations and learning within lifetimes can work better together than either process alone. It also has cooperation-specific model evidence that reciprocity, reputation, partner choice, spatial structure, and selection can sustain or spread cooperation under defined conditions.

What it does not yet have is a complete human-specific model of cooperation and competition. The current evidence supports mechanism-level claims that are relevant to human behavior, not a finished account of language, norms, institutions, moral psychology, culture, or identity.

## Main Result

The strongest result is Trial 12, which tests the main result of Ackley & Littman (1991) in a rebuild of the artificial world that paper describes, with a different learning rule, genome encoding and simpler vision: combined evolution and learning outperform evolution alone, learning alone, no adaptation, and random behavior.

In Trial 12, the full comparative study used five conditions, 100 seeds per condition, and a 1,000,000-step ceiling. The combined evolution-and-learning condition beat all four degraded alternatives with `p < 0.00001` in each comparison (Mann-Whitney U, `n = 100` per condition).

This matters because the site's human claim is not "nature alone" or "nurture alone." The claim is that inherited tendencies and lifetime learning can form a coupled adaptive system. Trial 12 is the cleanest current evidence for that coupled system.

A second positive result, of a different kind, now holds at two branch points of one run. In [Trial 15](/learning-selection-interaction/predpreygrass-continuous/evolving-bodies), animals in the continuous PredPreyGrass world carry heritable body genes (top speed, view distance, field of view) and share one learning policy per species. Branched from one run, predator speed rose in all six runs where the predator policy kept learning and fell in all six where it was frozen (+0.18 on the gene's log scale, 95% CI +0.14 to +0.22, exact `p = 0.005`, a contrast fixed in advance); from a second branch point of the same run the contrast was +0.19 (`p = 0.005`). With speeds set by hand and the same starting prey, extra speed paid about twice as much under the learned predator policies as under the frozen one. Trial 12 shows that evolution and learning together outperform either; Trial 15 shows learning changing how a gene evolves (its direction from the first branch point, its rate from the second), the Baldwin-style link itself. Both branch points come from one training run, the learned policies differ from the frozen one in more than their use of speed, and the learning is shared across a species rather than individual.

There is an important limit: these results concern survival and the evolution of bodies in simulated ecologies, not cooperation specifically. They support the two-timescale mechanism that the human cooperation argument depends on; they do not, by themselves, demonstrate human cooperation.

Read next:

- [Interaction Evolved-Learned Cooperation](/learning-selection-interaction/theory)
- [Ackley & Littman (1991)](/learning-selection-interaction/ackley-littman-1991)
- [Darwin/Baldwin Trial Log](/learning-selection-interaction/darwin-baldwin-trial-log)

## Cooperation Results

The cooperation-specific results are strongest in the smaller, more controlled models.

The [Two-Timescale Simulations](/learning-selection-interaction/simulations) show that cooperation depends on interaction structure, learning rules, and selection acting across generations:

- [Model 1: Trust Learning](/learning-selection-interaction/simulations/model-1) shows cooperation collapse in one-shot interaction, but repeated interaction stabilizes cooperation near 98%.
- [Model 2: Q-learning](/learning-selection-interaction/simulations/model-2) shows higher repeated-interaction payoff with more strategic exploration and a lower final cooperation rate.
- [Model 3: Extended](/learning-selection-interaction/simulations/model-3) adds reputation, partner choice, and forgiveness, shifting the model toward conditional cooperation with active monitoring.

The [Nowak Mechanisms](/evolved-cooperation/nowak-mechanisms) pages provide proof-of-mechanism simulations for classical evolutionary routes to cooperation. Their main lesson is not simply that cooperation can persist. It is that origin and maintenance are different problems. A mechanism can maintain cooperation once it is common while still failing to produce cooperation from rare.

Kin selection was the most robust initiator among them, but with a qualification found later: in that model a helper keeps part of its own benefit, so the spread from rare was weak altruism (no net direct cost to the helper), and help with a real net cost failed. By the site's [definition of kin selection](/evolved-cooperation/kin-selection-progress), which requires a real net cost, that spread is step 1 of the stepwise table, a warm-up, not kin selection itself. With overlapping generations, costly help to neighbours did spread at benefit-to-cost ratios of 12 and 24 when offspring settled locally, and at 12 failed under global-competitor replacement (step 2; no ecology was added to it). This is consistent with kin selection through viscosity but was not separated from network reciprocity ([Kin Selection](/evolved-cooperation/kin-selection#later-tests-self-benefit-and-speed)).

One of the most thoroughly tested evolved-cooperation results so far comes from a Python port of the Ethnocentrism model, tested in six pre-registered experiments including a lineage measurement ([Kin cues](/evolved-cooperation/kin-selection#kin-cues-the-ethnocentrism-model)). When colour no longer passed from parent to offspring, the share of ethnocentric agents fell from 75.5% to 12.9% (how often help was given hardly changed, 77% vs 76% of meetings), and it stayed 43 points lower when the own-colour meeting share was matched. Shuffling positions, which removed the excess relatedness among interacting neighbours but also changed other conditions, went with cooperation falling from 75.6% to 11.0% of meetings. A Hamilton's-rule prediction made in advance from measured relatedness got the direction of change in helper share right in all 8 conditions far from the threshold and in 6 of 8 close to it, with none reversed. In a lattice model like this, kin selection and network reciprocity describe the same process, and the experiments narrow other differences between conditions rather than removing them.

The ecological model pages — [Cooperative Hunting](/evolved-cooperation/cooperative-hunting), [Spatial Prisoner's Dilemma](/evolved-cooperation/spatial-prisoners-dilemma), and [Retained Benefit](/evolved-cooperation/retained-benefit) — plus the foundational replication [Spatial Altruism](/evolved-cooperation/spatial-altruism), are best read as mechanism demonstrations (Spatial Altruism has since also been tested against the site's kin-selection definition; see Null Results). They show how spatial structure, ecological feedback, costs, benefits, and local interaction can change cooperative dynamics, but they are not yet the final evidential core of the human argument.

One of them has since been tested directly. A pre-registered sweep of the [Retained Benefit](/evolved-cooperation/retained-benefit#a-pre-registered-sweep-of-the-retained-fraction) model varied how much of a cooperator's benefit is retained for its own lineage, at three benefit-to-cost ratios, against a neutral control with no benefit and no cost (330 swept runs plus 10 neutral runs, one-sided paired tests at p < 0.01). All four registered predictions were met. At the model's demo ratio (b/c = 3), cooperation fell below neutral without retention (0.090 against 0.190) and rose to 0.792 with full retention; at b/c = 8 it rose at every retained fraction. As registered, this is consistent with cooperation needing enough retained benefit in this model, but does not show that retention is necessary. In an exploratory look, not a registered test, where the rise started lined up descriptively with the sign of a lone helper's direct payoff (its own return minus its cost); the design does not separate that self-return from benefit to relatives. By the site's kin-selection definition the sweep therefore does not count as kin selection; it sits with step 1 of the stepwise table. The sweep also showed that the page's earlier single demo run, whose rise stayed within neutral drift, was not evidence on its own.

Read together with the kin-selection and ethnocentrism results above, the current evolved-cooperation model results suggest one pattern, in plain terms: cooperation spread most reliably when helping paid the helper back (weak altruism), while help that leaves the helper worse off spread only under narrow conditions, such as close relatives as neighbours and a benefit far larger than the cost. The exception is costly care for one's own offspring, which the site counts as kin selection through parental care: it spread at every tested step up to energy, starvation and limited food, and, as help to own offspring after they settle (not care of dependent young), also in a ported island model with births into free space (benefit-to-cost 14: 20 of 20 runs, against 0 of 20 in a control that pools the gift to other patches); in the same model, help to patch-mates other than own offspring (help among non-offspring relatives) spread at a benefit-to-cost ratio of 28 (20 of 20 runs, control 0 of 20). This is a pattern across abstract models, not proof that the helper's own return is the deciding cause, since several designs cannot separate it from benefit to relatives. For humans it is compatible with, but not evidence for, the idea that some cooperation began where helping benefited the helper, its offspring or close kin; large-scale sacrificial cooperation may depend on reputation, norms, institutions and culture, which these models do not include. The fuller plain-language reading is on the [Evolved Cooperation](/evolved-cooperation#in-plain-terms) page.

## Null Results

The site deliberately preserves null results because they narrow the problem.

**Key messages: what has not been achieved so far**

- **None of the three cooperation mechanisms taken through a stepwise ladder has been established in the PredPreyGrass ecology.** Kin selection, indirect reciprocity and direct reciprocity were each built up one ingredient at a time from an abstract model towards a predator-prey-grass world, and each stopped before it or at it.
- **Kin selection: not established in PredPreyGrass.** Costly help to own offspring and to other relatives spread in abstract and island models (steps 2 to 5 of the [stepwise table](/evolved-cooperation/kin-selection-progress); the help in step 1 was not costly). None of those models has agents that move in search of food. In PredPreyGrass, where hunters do move, help to parents and children ended higher than in the controls, but it cost the helper about no births, so it does not meet the site's definition. Two pre-registered [screens](/evolved-cooperation/kin-selection-progress#predpreygrass-food-given-within-families-2026-12-08) of food given between adult family members, by fixed rules under frozen policies, were not passed (2026-12-08): with everybody giving, hunter births fell (by 10 to 27%), and a single giving family did not gain share (−1 to −2%, intervals about 10% either way). The planned training with a reward shared within the family was not run. A restart (2026-12-15 to 2026-12-16), with costly help by fertile adults given to neighbours, stopped before any help gene was built. For energy gifts to newborns and to dependent or hungry infants, the point estimates of benefit over cost were about 1 to 3, against a bar of 8.8. Only the gift to hungry infants was shown to fall short; the other two screens were inconclusive. Rescuing hungry infants gained about 2.3 descendants per extra infant weaned, where about 15 was needed. The line was closed on 2026-12-16 ([page](/evolved-cooperation/kin-selection-progress#predpreygrass-costly-help-by-fertile-adults-by-place-2026-12-15-to-2026-12-16); [closing decision on the research branch](https://github.com/doesburg11/PredPreyGrass/blob/research/kin-selection-ks00-02/predpreygrass/evolutionary/discrete_space/eco_evolutionary_kin_selection/GOALS_KIN.md#closing-decision-2026-12-16-line-closed-by-the-user-goal-not-reached)).
- **Indirect reciprocity: not established in PredPreyGrass.** With help assumed to be worth three times its cost, reputation-based helping was maintained against shuffled reputations through [rung 17a2](/evolved-cooperation/indirect-reciprocity-progress) (a grid with energy, food, starvation and movement). In the PredPreyGrass port helping was maintained with shuffled reputations too, so it gives no evidence that reputations were needed; it is consistent with help to nearby relatives or spatial assortment. A screen with living prey before it was mixed: shuffled reputations kept helping in one prey setting and lost about half of the population to defectors in the other (two seeds each; corrected 2026-12-18). The ladder is closed.
- **Direct reciprocity: not established in PredPreyGrass.** With the same assumed threefold benefit, cooperation was maintained against shuffled partner memory through [rung 13d](/evolved-cooperation/direct-reciprocity-progress) (predators on a grid living on prey that breed, move, eat grass and starve). Gifts that only move food failed in three pilots; gifts allowed only in the step after a catch failed in a pilot, while a window of 7 steps after a catch held in a pilot (three runs per arm; not run as a registered rung); the port into the PredPreyGrass world stopped at its first screen. The ladder is closed.
- **What stood in the way on the two reciprocity lines.** (1) The benefit of help is assumed, not produced by the ecology: on both lines help is worth three times its cost by assumption, and on the direct-reciprocity line food that is only moved from one animal to another did not sustain helping. (2) In the PredPreyGrass ports of both lines, newborns start next to the parent and help went largely to nearby relatives, so the controls could not tell reciprocity or reputation apart from help to kin or spatial clustering. (3) On the direct-reciprocity line, cooperation was lost when a gift was allowed only in the step after a catch.
- **What stood in the way on the kin line** was different: the models in which costly help spread have no agents that move in search of food, and in PredPreyGrass, where hunters do move, the help at first did not carry a real cost in births. In the restart, the halfway cost intervals in two screens lay above 0, so a cost appears possible, but the measured benefits were below the bar (two of three screens inconclusive). In the family screens, food moved between adult relatives did not raise births or a giving family's share; this is compatible with relatives living off the same prey, which the screens do not show to be the cause.
- **Punishment with group conflict: maintenance not met in a grass commons** (2026-12-11, outside PredPreyGrass). The pattern of Boyd et al.'s (2003) model was replicated (its levels match the paper's figure only at twice the stated conflict rate). With grazing restraint as the cooperative act, punishment held defectors at about 0.2, well below the punishment-off control (0.70 to 0.76) and below neutral drift (0.33), but not by the registered margin in enough runs: 9 of 20 with imitation and 12 of 20 with births at an energy threshold (15 needed). With births, a single cooperative group did spread through defector groups by the registered test (16 of 20 runs), which is not spread from rare mutants. A next step with starvation and variable group size was stopped at the design stage for futility (about 8% predicted chance of passing) and the line closed ([results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/altruistic_punishment/RESULTS.md)).
- **Not attempted in this way:** network reciprocity and group selection have no stepwise ladder; spread of direct reciprocity from rare was never run as a registered test; no ladder used agents that learn to help, apart from copying a neighbour in one rung of the indirect-reciprocity ladder. That rung ([17b](/evolved-cooperation/indirect-reciprocity-progress#learning-by-imitation-rung-17b)) started from 2% reputation-based helpers, with help assumed to be worth three times its cost. They took over in 73 of 100 runs without copying and 71 of 100 with it, and never with shuffled reputations; the registered question was whether copying helped, and no improvement was found.
- **Earlier nulls, described below:** PredPreyGrass Trials 1 to 10 (no selection-driven drift under a shared policy) and the PPO study (no significant effect).

What was achieved is in [Main Result](#main-result) and [Cooperation Results](#cooperation-results) above; the details behind each bullet follow here and on the linked pages.

The clearest null history is in [PredPreyGrass](/learning-selection-interaction/predpreygrass). Trials 1-10 under the shared-policy architecture were null or inconclusive for selection-driven drift, despite testing multiple heritable traits and running statistical replications. The later Trial 12 result is consistent with a structural limitation behind the earlier nulls: the genome may need a direct channel into individual behavior for selection-driven behavioral evolution to become visible. Trial 12 also used a different world, so it does not show that the shared policy was the cause. Trial 15 fits that reading too: under a shared policy again, but with genes that shape each animal's body and that the policy observes, selection on the genes was persistent and its direction or size depended on whether the policy learned.

The [PPO Study](/learned-cooperation/repeated-prisoners-dilemma/ppo-study) is also a limiting result. Under the reported two-sided tests with Holm correction across 40 comparisons, no `(horizon, player)` result was significant at `alpha = 0.05` in the shown run.

Several cooperation mechanisms also have built-in limits. Direct reciprocity can maintain cooperation once reciprocal behavior is common, but it does not reliably originate cooperation from a defector-dominated population without a foothold or scaffold. Indirect reciprocity depends on a reputation system that itself has to bootstrap. Network reciprocity and group selection can be stochastic rather than automatic.

Kin selection, in the site's [broad definition](/evolved-cooperation/kin-selection-progress) (costly help to relatives by descent, the helper's offspring included), has been shown only partly in a model with more ecology. The goal is to establish it in a full ecological setting: energy reserves, limited renewable food, starvation, births that need free space, and agents that move in search of food. Of the nine steps towards that goal in the [stepwise table](/evolved-cooperation/kin-selection-progress), steps 1 to 4 are achieved and step 5 (births need free space) has met its registered criteria three times, in a ported empty-site island model: for help to patch-mates with own offspring not excluded, and (2026-11-26) for help among non-offspring relatives with own offspring excluded and for help to own offspring after they settle (not care of dependent young), all read as consistent with kin selection (see the Experiment Map); both goal rows, care for own offspring (goal A) and help to other relatives (goal B), are not, and costly help to relatives has not been shown in a model whose agents move in search of food. In a model with sexual reproduction, households and juvenile care, helping rose from rare in some runs, but the controls could not separate that from population survival: no tested survival floor up to 0.4 kept populations without helpers alive. A stepwise rebuild from the Moran model towards ecology found that costly care for one's own young spread at every step tested through energy, starvation and limited food (steps 3 and 4), also without local settlement (kin selection through parental care, not among non-offspring relatives), and did not reach its agreed endpoint in a lattice model with substantial empty space (step 5) before its hard stop (one version produced substantial empty space, but its main test missed the endpoint); a planned step with movement was skipped because the grid was almost full ([The Ladder in Detail](/evolved-cooperation/kin-selection-progress#the-ladder-in-detail)). A restart of that step on the parental-care base without energy (2026-11-24) also missed its endpoint: care at a benefit-to-cost ratio of 6 was still rising when the runs ended but reached the endpoint in 4 of 20 runs, and a version with the grid kept full did no better (2 of 20). Two published models were then placed against the definition. Kanwal and Gardner's (2022) own code, run unchanged, replicated their result by pre-registered criteria: with density-dependent dispersal, costly help to patch-mates stayed above Taylor's cancellation value in all 20 runs with more than one breeder per patch. A pre-registered test of a validated port (2026-11-26) then added a start with no helping and controls: costly help rose above that value in 10 of 10 runs at each of two settings and stayed near the predicted mutation-only floor (A about 0.11) when juveniles were shuffled across patches (0 of 10). The shuffle also changes dispersal evolution and competition, and the number of breeders is fixed, so it reads as consistent with kin selection among non-offspring relatives, in a fixed population. Mitteldorf and Wilson's (2000) empty-site model was tested from a rare start and not met ([results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/spatial_altruism/RESULTS_KIN_TEST.md)): at the site's demo setting, harsher than any the paper tested, all-selfish populations died out even on their own, and at the nearest setting where all-selfish populations persisted on their own, costly help reached the endpoint in 0 of 50 runs while help that pays for itself spread in all 50; the tested benefit (0.468) was below the stalemate benefit the paper's Table 2 implies for that cost (roughly 0.59, interpolated, at disease 0.2), so the result does not contradict the paper. A replication of Taylor-Davies et al. (2024), a published model that is a candidate for goal A's ecology, stopped before any test because neither its stated settings nor its code's defaults kept populations alive (4 and 3 of 24). The stepwise ladder paused on 2026-11-26, as agreed, after the island results, before energy, limited food, starvation and movement were added to the island model. In PredPreyGrass, two [screens](/evolved-cooperation/kin-selection-progress#predpreygrass-food-given-within-families-2026-12-08) on 2026-12-08 asked whether food given between adult family members can pay at all, before training hunters with a reward shared within the family. Hunters' policies were frozen and giving followed fixed rules. With every hunter giving, births per episode were 10 to 27% lower than without giving (bar: 10% higher); with one family of three giving, its share of the hunters at the end was 1 to 2% lower (bar: 10% higher; intervals about 10% either way). Neither was passed and nothing was trained. The policies never adapted to gifts and only fixed rules were tried, so this closes giving among adult relatives only for that world and those rules. A restart in PredPreyGrass with costly help by fertile adults (2026-12-15) stopped before a help gene was built, and the line was closed on 2026-12-16, goal not reached ([page](/evolved-cooperation/kin-selection-progress#predpreygrass-costly-help-by-fertile-adults-by-place-2026-12-15-to-2026-12-16)).

## Costly Cooperation in PredPreyGrass: Conclusion

*Added 2026-12-13, when the search was closed. It summarises finished lines; the sections after it give the details.*

The question was whether cooperation among predators, which stand for humans here, can last when cheating is tempting. **No line in PredPreyGrass has shown that.** In each, at least one of three things happened: cheating did not pay, cooperation did not last, or the test could not tell.

**What was shown**

- **Hunting together emerges when both hunters gain.** Pairs hunting adult deer emerged in 3 of 3 training runs ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/non_evolutionary/continuous_space/deer_stag_hunt/RESULTS.md)). Only hunters who touch the deer get food, so this does not test free riding.
- **Cheaters lose when cheating does not pay.** In an older hunt, shown in the repository's front-page animation, predators may refuse to help and still share 10% of the catch. Cheaters by birth were selected out, but refusing would have paid a joiner more in only 0.09% of encounters ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/stag_hunt_inherited_defectors/RESULTS.md)).

Both are consistent with mutual benefit: helping pays the helper too. Neither tests cooperation against a real temptation to cheat.

**What was not shown**

- **Cooperation that stays once it is common, although cheating pays.** Closest came restraint in grazing: in one of 32 grass layouts it was kept in 18 of 20 runs, against 0 of 20 in the control. But the registered test was invalid, and four of the five kinds of over-grazer were not kept below a quarter of the population ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/continuous_space/restrained_grazing_map/RESULTS.md)). Food gifts to starving predators lasted in 1 of 28 runs at best ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/continuous_space/rescue_gift_simulation/RESULTS.md)).
- **Cooperation that starts rare and spreads while cheaters keep arising.** No valid test with a temptation to cheat showed this.
- **A working reputation or memory mechanism.** With reputations, helping also lasted when they were shuffled, so they were not shown to be needed. The version with memory of the partner stopped at its first screen, before memory itself was tested.

**Why, as far as the results suggest**

1. **Giving food created little extra.** In most screens a gift was worth less than twice its cost. Where it was worth more, gifts still mostly moved births from one predator to another: the same food supported only about 1% more predators. One plausible reason is that births and deaths waste almost no energy under these rules.
2. **Protection against cheaters was narrow.** In grazing, milder over-grazers were not kept down. With gifts, single non-givers were kept out, but giving was lost when non-givers kept arising.
3. **Relatives live close together.** Newborns start next to their parent, and in the first screen of the memory version, where neighbours shared by a fixed rule, about half of the giving turns were between close relatives. That makes it hard to see what another mechanism adds.

These are readings across lines that differ in many ways, not tested causes.

**What this does not mean.** It does not show that costly cooperation is impossible in such a world. Not tried, among other things: cheaters that learn to cheat better, and human features such as language or institutions. In simpler models outside PredPreyGrass costly cooperation did last, but there its benefit was assumed rather than produced by the ecology (Display 3).

### Three follow-up screens

*Added 2026-12-14. The search was reopened the same day it was closed, with changes to the environment itself. Each screen was pre-registered and stopped after one round. None changes the conclusion above.*

- **A larger share for those who do not help in the older hunt.** At the original 10%, refusing would have paid a joiner in 0.07% of encounters; at 30% in 25%, and from 50% in about 41%. Cheaters that step back only when they are not needed were tested in two kinds: at 10% one was selected out and the other did as well as labelled predators; both were neither selected out nor shown to spread at 30%, and both spread from 50%, with 1.4 to 1.75 times the offspring of the same predators when only labelled. In this model the larger share thus created a temptation to cheat, and from 50% these two kinds of cheater spread; predators that never help did not. No protection against them was tested, and the joiners of this one trained model do not adapt ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/stag_hunt_bystander_share/RESULTS.md)).
- **Gifts in a world with two necessary foods.** Predators there need both meat and fruit. A gift of 2 units was followed by 0.3 to 0.9 more births of the receiver, but no kind of gift cleared the registered bars. For meat no cost to the giver was shown, which is consistent with mutual benefit or with a cost too small to measure. Most of these gifts went from males to females, and a male's births can include those he has with the female he fed. For fruit a cost was measured, but such gifts were possible too seldom or the result was not stable ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/non_evolutionary/discrete_space/complementary_gift_screen/RESULTS.md)).
- **Calling others to short-lived food**, in a simple model outside PredPreyGrass, rebuilt after [Torney et al. (2011)](https://doi.org/10.1371/journal.pcbi.1002194). Calling lasted only as a small minority, about 6%, in the one setting tested further. When everybody called, foragers that never called spread ([results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/food_calls/RESULTS.md)).

## A Pattern Across the Lines

*Added 2026-12-12. This is a reading across lines that were each designed to answer their own question; no experiment has tested the pattern itself.*

Across the lines aimed at cooperation among predators, a mechanism that worked in a simpler model tended to fall short, or became impossible to tell apart from other explanations, once the model had what PredPreyGrass has: individual energy stores, births when energy reaches a threshold, starvation, and newborns that start next to their parent. The one kind of cooperation that did emerge in PredPreyGrass had no dilemma to solve. A rule-based grid world with those ingredients and food in small regrowing patches is a counterpoint: there, restraint in grazing held against over-grazers and spread from rare, but in the first setting tested restraint paid the restrainer over its life, so that success came close to the easy case. A later map of 80 settings gave two candidates where restraint is costly and was still kept; on fresh seeds one of them held: over-grazing pays the individual at its patch-mates' expense, and rare over-grazers that strip the plants are still selected out. But a follow-up found that milder over-grazers take over in that same setting, so costly restraint is not stable there, and costly restraint spreading from rare was not shown.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead><tr><th>Line</th><th>Where it worked</th><th>Where it fell short</th></tr></thead>
      <tbody>
        <tr><td>Kin selection</td><td>Abstract and island models: costly help to relatives spread in steps 2 to 5 of the <a href="/evolved-cooperation/kin-selection-progress">stepwise table</a>, although the full kin goals remain unmet</td><td>In PredPreyGrass, help cost the helper about no births; food given between adult relatives by fixed rules lowered hunter births by 10 to 27%; in the restart (2026-12-16) gifts to young had point estimates of 1 to 3 times their cost (8.8 needed); none passed</td></tr>
        <tr><td>Indirect and direct reciprocity</td><td>Grid worlds with energy, food and starvation: helping maintained against shuffled reputations or partner memory, with help assumed to be worth three times its cost</td><td>In the port into PredPreyGrass, helping was also maintained with the information shuffled, consistent with help to nearby relatives or spatial assortment; the reputation screen with living prey was mixed (shuffled reputations kept helping in one of two prey settings)</td></tr>
        <tr><td>Sharing as insurance (four screens)</td><td>No screen established sharing as a cooperation mechanism</td><td>Sharing among stag hunters, targeted and with diminishing returns, helped only at stag-to-hare ratios of 1.25 and 1.5, not at 0.8, 1 or 2; untargeted sharing never helped (<a href="https://github.com/doesburg11/EvolvedCooperation/tree/main/ecological_models/stag_hunt_sharing">stag_hunt_sharing</a>); a gift that only moves energy gave a benefit-to-cost ratio near 1 (direct-reciprocity rung 9b); giving only surplus above a cap gave about 1.2 to 1.33 against about 1.6 needed (indirect-reciprocity rung 18b); food for predators close to starving (PredPreyGrass payoff model, 2026-12-13, not passed) was worth about its cost with births as today (<a href="https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/non_evolutionary/continuous_space/rescue_gift_screen/RESULTS.md">rescue_gift_screen</a>)</td></tr>
        <tr><td>Provisioning of children</td><td>Not passed</td><td>A reward for food handed to mothers raised the food handed over (1.66 times) but fewer children came of age than in the reference arm (12.14 against 13.65 per episode; <code>aging_family_provisioning</code> section 21)</td></tr>
        <tr><td>Punishment with group conflict</td><td>Pattern of Boyd et al. (2003) replicated; in a grass commons with fixed group size, defectors about 0.2 against 0.70 to 0.76 with punishment off</td><td>Maintenance bar missed twice (9 and 12 of 20 runs, 15 needed); with starvation, the designs closest to the earlier steps were estimated at about an 8% chance of passing (one design with other rules at about 28%), and the step was not run</td></tr>
        <tr><td>Restraint on patchy, regrowing food (counterpoint)</td><td>Pepper and Smuts (2000) replicated, then (2026-12-12) maintained against over-grazers arising by mutation, and spreading from rare, in a grid world with energy stores, births at an energy threshold, starvation and newborns next to their parent (<a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/restrained_grazing/RESULTS.md">restrained_grazing</a>)</td><td>Rule-based foragers. In the first setting restraint pays the restrainer over its life (closer to the easy case). In one other setting restraint costs the individual and held against over-grazers that take 99% of a plant, but only while offspring stayed in their parent's patch, and over-grazers taking 60 to 90% took over. A first rule-based screen on PredPreyGrass grass (2026-12-12) did not pass: its tests of maintenance and spread were invalid because neutral trials did not resolve in time, and over-grazing lowered the over-grazer's own births, so there was no dilemma (<a href="https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/continuous_space/restrained_grazing_screen/RESULTS.md">restrained_grazing_screen</a>). A map of 32 grass layouts with a freely evolving stop level (2026-12-13) found one where restraint held although over-grazing paid. On fresh seeds restraint was kept in 18 of 20 runs there and lost in 20 of 20 in the control, but the registered test of maintenance was invalid because neutral trials did not finish, and it could not have passed: four of five kinds of over-grazer were not kept below a quarter of the population, and the line was closed (<a href="https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/continuous_space/restrained_grazing_map/RESULTS.md">restrained_grazing_map</a>)</td></tr>
        <tr><td>Joint harvest (counterpoint)</td><td>In PredPreyGrass, hunting adult deer in pairs emerged and replicated in 3 of 3 runs (<code>deer_stag_hunt</code>)</td><td>Both hunters gained directly, so this was mutual benefit, not a test against defectors. In an older stag hunt where predators may refuse to help and still get a small share, cheaters by birth were selected out (2026-12-13), but refusing would have paid in only 0.09% of encounters, so that too fits mutual benefit (<a href="https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/stag_hunt_inherited_defectors/RESULTS.md">results</a>). A payoff calculation without prey (2026-12-12, no simulation) did not pass: with kinship of 0.2 among group members and half of competition within the group (an assumption), none of 1,350 ecologies robustly kept joint work when slacking paid (68 needed); where joint work held (513), it mostly did so without a dilemma (481) (<a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/joint_harvest_screen/RESULTS.md">joint_harvest_screen</a>). Letting pairs leave a slacker, with choosiness evolving too (2026-12-12, deterministic calculation), did not pass either: none of 1,296 ecologies was robust (65 needed), although 9 kept joint work in all eight variants of mutation and selection (<a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/joint_harvest_partner_choice/RESULTS.md">joint_harvest_partner_choice</a>). Work that depends on what the partner did last, with effort, demands and forgiveness all evolving (2026-12-13, simulated populations of 200), did not pass: none of 414 ecologies was robust (83 needed), and work was kept in none of the runs. In a follow-up in selected settings, work lasted in 63% of runs when demands and forgiveness were both kept fixed, and in at most 0.2% when either could evolve (<a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/joint_harvest_reciprocity/RESULTS.md">joint_harvest_reciprocity</a>)</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> Cooperation lines, where each mechanism worked and where it fell short (2026-12-13; kin selection updated 2026-12-16).</figcaption>
</figure>

Three readings, each consistent with part of the table; none has been tested as such:

1. **The ecology has not produced a large benefit of help.** On the reciprocity ladders, helping was maintained with a benefit assumed to be three times its cost. In the direct- and indirect-reciprocity screens where the benefit had to come from food and births, it was estimated near the cost; targeted stag sharing was an exception under restricted conditions. One plausible explanation is that with births at an energy threshold, a unit of energy is worth about as much to the giver as to the receiver. A world where births are limited by time instead of by stored energy, so that surplus energy may be worth little to its holder, was screened in PredPreyGrass with a payoff model calibrated on trained predators ([`time_limited_births_screen`](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/non_evolutionary/continuous_space/time_limited_births_screen/RESULTS.md), pre-registered 2026-12-11; not passed, 2026-12-12). The time limit raised the estimated value of a gift from about 0.9 to about 1.7 times its cost, but 3 was needed, and a predator held surplus energy it could give in only about 1% of its time steps (5% needed). This partly supports the explanation, but the benefit the ecology produced was still small and rarely available.
2. **Newborns that start next to their parent blur the controls.** In the reciprocity ports, help went largely to nearby relatives, so shuffling reputations or memory did not remove it. In PredPreyGrass this makes kin structure a likely confound when testing reciprocity or reputation mechanisms.
3. **Regulation by starvation may strengthen selection within groups.** Only the punishment line looked at this, and only through design estimates that were never run: one design estimated selection against a lone over-grazer at about 0.75 per generation under starvation, against about 0.18 in the earlier step with fixed group size.

### Why the lines fell short

*Added 2026-12-12: a comparison made after the results, not a test. The map of grazing over 32 grass layouts in PredPreyGrass finished later; its outcome is in Display 1.*

For costly help to last, two things have to be true at once: helping must create clearly more than it costs, and enough of that gain must land on other helpers instead of on cheaters. Sorted by which part was missing, the lines fall into four groups.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead><tr><th>What was missing</th><th>Where</th><th>Evidence</th></tr></thead>
      <tbody>
        <tr><td>A dilemma: cheating mostly did not pay</td><td>Deer hunting in pairs; the older stag hunt with inherited cheaters; restraint on small patches (first grid setting and the PredPreyGrass screen); most joint-harvest settings</td><td>Switching to over-grazing cost the forager 0.6 to 0.8 offspring in the grid and 0.34 in PredPreyGrass; 481 of the 513 joint-harvest settings that held posed no dilemma as registered (in 10 of them cheating paid, but without the registered harm)</td></tr>
        <tr><td>The ecology made help worth too little</td><td>Sharing as insurance; time-limited births; food given within families</td><td>Estimated benefit 0.9 to 1.7 times the cost in the reciprocity and time-limited-birth screens, against an assumed 3 on the reciprocity ladders; giving between adult relatives lowered births</td></tr>
        <tr><td>Protection against every kind of cheater, over a wide range of settings</td><td>Punishment in a commons; costly restraint; joint harvest, also with the option to leave</td><td>Punishment kept defectors low but missed its bar; costly restraint held against over-grazers taking 99%, while those taking 60 to 90% took over; no joint-harvest setting was robust, and with the option to leave, most settings lost too little effort without it to test it. That too much of the gain reached cheaters is one possible reason, not shown</td></tr>
        <tr><td>The control could not show which mechanism did the work</td><td>Reciprocity and reputation moved into PredPreyGrass</td><td>With help assumed to be worth three times its cost, helping lasted with shuffled reputations too; in the direct-reciprocity screen about half of the donor turns were between close relatives</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 2:</strong> What was missing in each group of lines (a reading, 2026-12-12). Some lines belong in more than one group.</figcaption>
</figure>

**What the gift-based successes shared.** In the simpler models where costly gifts held against a control, the benefit was set by hand and was large: three times the cost for reciprocity and reputation, and 14 or 28 times for help to relatives in the island models, where ratios of 3.5 and 5 were not enough. Help also went mainly to other helpers, through memory, reputation or kinship, and cooperation failed in the controls that broke that link (the island controls changed other conditions too, so they are consistent with kin selection rather than isolating it). None of these gift models had to obtain the benefit from the ecology. Costly restraint in grazing did, but held only against the most extreme over-grazer.

**The closest result in PredPreyGrass** is a side finding of the reputation line (unregistered screens, 2026-12-02, [results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/eco_evolutionary_ir_sharing/RESULTS.md)). Help went to a neighbour and was assumed to be worth three times its cost. Defectors introduced at about 30% disappeared in all 13 runs that reached that point with the help genes expressed, real and shuffled reputations together. When the recipient was drawn from the whole grid, defectors held all 14 surviving runs at the end. That is not a matched comparison: the whole-grid rule applied from the start, and defectors were already the majority before the introduction in most of those runs. Neighbours tended to carry the same helping gene (association 0.88, against 0.08 for random recipients), which is consistent with help to kin or local clustering. It also falls short of the goal: the benefit was assumed, the defectors were not rare, and in the neutral comparison they disappeared in 3 of 4 runs too, mostly later (steps 29,000 to 33,000, against 20,500 to 31,000).

**What this suggests.** For giving, the missing piece may be a benefit that the ecology itself produces and that is large enough. Help among relatives does not clearly lower that bar. Parents and children in the continuous PredPreyGrass world were related by about 0.58 when nobody helped, for which Hamilton's rule asks a benefit of about 1.7 times the cost; once helping was at work, the relatedness of those helped was only about 0.27, which would ask about 3.7. Helping did spread there at a ratio of 2.27, but it cost the helper about no births, so that does not show that a lower ratio is enough for costly help. The time-limited-birth screen estimated about 1.7, and 3.4 in one reported cell with a wait twice as long, and in both few predators had surplus to give. A follow-up looked only at gifts to predators close to starving ([rescue_gift_screen](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/non_evolutionary/continuous_space/rescue_gift_screen/RESULTS.md), pre-registered; not passed, 2026-12-13). With births as today such a gift was worth about its cost. With at most one birth per 1,120 steps, gifts worth four times their cost existed but were too rare. With one per 2,240 steps, a wait set by hand, many gift rules met the bars, but the registered candidate was not stable when the data were resampled (63 of 100, 95 needed). An unregistered check afterwards found 492 of 1,536 rules that did hold; it does not change the verdict. A simulation in which predators share a fixed food supply ([rescue_gift_simulation](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/continuous_space/rescue_gift_simulation/RESULTS.md), pre-registered; not passed, 2026-12-13) then found that gifts mostly moved births from some predators to others: with all giving, the same food supported only 0.7 to 1.2% more predators (2% needed). A gift was worth 2.3 to 3.1 times its cost where nobody else gave and 4.4 to 5.1 times where everybody did. One reason lies in the energy rules: a birth costs the parent exactly what the child receives and a starved predator has almost nothing left, so a death wastes almost no food and saving a life frees almost none. A second check in that world (not passed, 2026-12-13) let predators who help only those in good standing compete with non-givers. When newborns inherit their parent's standing, a single non-giver took over in 0.6% of trials, against 1.9% for a neutral mutant and 9.8% when standing was shuffled. But when non-givers kept arising by mutation, giving lasted in none of the 40 runs; under the rules chosen, standing could not recover once nobody was in good standing. A pilot without that flaw was stopped as well: giving lasted in 1 of 28 runs (14 needed), although non-givers and half-givers held less than with shuffled standing (58% against 83%). These figures come from different worlds, so they point to what to measure next and are not a result.

If these readings hold, they predict that a mechanism may be more likely to carry into PredPreyGrass when the ecology itself makes help worth clearly more to the receiver than to the giver, and when its control separates it from help to kin. The joint-harvest and gift results of 2026-12-13 show that such a benefit is not enough by itself; [What wore the protection away](#what-wore-the-protection-away) compares what else was missing.

### Moved energy

*Added 2026-12-16. A reading across lines that were each designed for their own question, made after the results; no experiment has tested it.
The two patterns below are not exhaustive.*

The first reading above (a unit of energy may be worth about as much to the giver as to the receiver) has since come up again in the lines that
moved energy from one predator to another. No costly gift both passed its registered tests and clearly raised the number of predators.

**In several screens, a costly gift was worth only about one to three times its cost.**
- *Kin selection with helpless infants* (2026-12-16, on an unmerged research branch, [closing decision](https://github.com/doesburg11/PredPreyGrass/blob/research/kin-selection-ks00-02/predpreygrass/evolutionary/discrete_space/eco_evolutionary_kin_selection/GOALS_KIN.md#closing-decision-2026-12-16-line-closed-by-the-user-goal-not-reached)):
  - gifts to newborns and to dependent or hungry infants had point estimates of 2.9, 1.7 and 1.0 times their cost (two of these screens
    inconclusive), while 8.8 was needed;
  - rescuing hungry infants gained about 2.3 descendants per extra infant weaned, where about 15 was needed.
- *Gifts to predators close to starving*, in a payoff screen ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/non_evolutionary/continuous_space/rescue_gift_screen/RESULTS.md),
  2026-12-13): a gift was worth about its cost with births as they are.
- *Gifts in a world with two necessary foods* (second run, on a larger grid): 1.3 to 1.6 times the cost where everybody gives
  ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/direct_reciprocity_two_foods/RESULTS.md)).
- *Equally able predators* paid a cost and were not shown to be repaid: with a wait between births
  ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/specialist_exchange/RESULTS.md)), and with seasons and a store of fruit
  ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/seasonal_exchange/RESULTS.md)).

**Where a gift was worth clearly more than its cost, it fell short in another way.**
- *No cost to the giver was shown, so no dilemma was demonstrated:*
  - specialist hunters and gatherers with a wait between births, and with seasons and a store of fruit, where gifts were repaid by a rough guide;
  - meat gifts in a world with two necessary foods ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/non_evolutionary/discrete_space/complementary_gift_screen/RESULTS.md)).
- *Not shown to be repaid:* specialists without the wait, where a gift was worth 2.2 to 2.4 times its cost.
- *Too seldom, or not stable:* fruit gifts in the same two-food world, worth about 6 to 7 times their cost. Spare fruit next to a predator running
  out was too seldom (1.8% of predator-steps, 5% needed), and for a predator short of fruit the bars held in 92 of 100 resamples (95 needed).
- *Little gain for the population:* in a simulation of rescue gifts with shared, fixed food
  ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/continuous_space/rescue_gift_simulation/RESULTS.md), 2026-12-13):
  - the receiver's measured benefit was 2.3 to 3.1 times the giver's cost when giving was rare, and 4.4 to 5.1 times when everybody gave;
  - but gifts let the same food support only about 0.7 to 1.2% more predators, and lives hardly became longer;
  - this is consistent with a saved predator eating food that another then lacks.

One plausible reading, not demonstrated: energy that is only moved between predators seldom creates new value in these energy rules. What a
receiver gains is small, or it costs the giver little, or it is lost again to other predators. Help that brings in more food instead of moving it
is outside this reading; joint harvest is discussed in Display 1, and gifts of meat that would otherwise partly rot in Display 3.

### What wore the protection away

*Added 2026-12-13: a comparison of finished lines made after their results, not a test. The lines differ in many ways at once, so no single difference below is shown to be the cause.*

In several recent lines cooperators could keep out a single cheater of one kind, and still lost, or kept a sizeable share of cheaters, in a harder test. Display 3 puts them next to three models in which costly cooperation did last.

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
  <figcaption className="site-table-caption"><strong>Display 3:</strong> Benefit, cheaters and protection in lines that held and lines that did not (2026-12-13; gifts of rotting meat added 2026-12-17). Decisions and gifts per life are rough estimates from the reported turnover. The joint-harvest ratio was calculated afterwards: what the partner gains when you work instead of idling, divided by what that costs you.</figcaption>
</figure>

**What the comparison suggests**

1. **No line has had both halves.** Where costly cooperation clearly held against its control, the benefit was assumed. Where the ecology or the harvest had to produce it, cooperation failed at least one registered test.
2. **A large benefit is not enough.** In 48 of the 69 joint-harvest settings working at the best effort for a pair was worth at least three times its cost to the partner, and work was still lost. The ratio at the lower efforts people ended up with was not calculated. Gifts worth over four times their cost were lost too.
3. **Continuing mutation is not what separates them.** All three models that held faced it, and in two of them the trait itself could evolve by degrees.
4. **One fixed cheater is a weak test.** The most extreme over-grazer was the easiest to keep out; milder ones took over. Single non-givers were kept out where a steady supply of them was not.
5. **The protection has to pay for itself.** In joint harvest work was almost always lost once either demands or forgiveness could evolve. In the reputation model, in contrast, help to those with a bad reputation fell to almost nothing (0.003), which is consistent with selection for strictness.
6. **The protection has to act often.** A predator in the gift world was asked for help about 0.3 times per birth, so refusals were rarely seen. When newborns started in good standing, that protected givers hardly at all; inherited standing helped against single non-givers. In the two reciprocity models that held, a life contained tens to hundreds of decisions. A later test inside the first of those models (2026-12-13) found that it depends on how often behaviour is seen: helping was kept in 20 of 20 runs when neighbours saw at least 5% of acts, and in 0 of 20 at 2% or less ([results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/diag_decisions_per_life/RESULTS.md)). That does not show that rare refusals caused the loss in the gift world, and joint harvest shows that many rounds alone do not help. In the model with rotting meat, lives 11 times as long went with two to three times as much giving (2026-12-17), most where partners stayed together longest; larger stores, which average out luck, may have played a part, and cheaters were still not selected out.

**Proposed entry checks for a next line.** Each item comes from something that went wrong, or was missing, in an earlier line. They are priorities for screening, not proven conditions: a line could work without one of them, and meeting them all does not guarantee success.

1. **Cheating pays at the level of cooperation the population really reaches**, not only at the best level. Where joint work partly survived, idling was clearly tempting in only 0.5% of the moments checked.
2. **The ecology produces the benefit**, clearly above the cost, both when cooperators are rare and when they are common.
3. **Cooperation brings in more food**, instead of moving it. With all predators giving, the same food supported only about 1% more of them. That limits the gain for the group; it does not by itself show that givers lose.
4. **The protection acts many times per life**, and if possible before a cheater has reproduced.
5. **Strict cooperators do at least as well as lenient ones** among cooperators, with errors included.
6. **The first screen already has evolving traits and continuing mutation:** cooperation by degrees, every part of the protection, and half-hearted cheaters. Before it is registered, the traits evolve in a few settings with the screen's own mutation, to see whether cooperation is left there (changed 2026-12-17). Following small steps in each trait by hand, until they stop paying, is not enough: tried before the second run of gifts of rotting meat, it foresaw giving in 18 of 24 settings, and giving lasted in none. Whether a short evolving trial lets a design through in which cooperation does last has not been tested.
7. **Protection that has run down can recover**, for example when nobody has a good reputation left.
8. **The control loses cooperation**, also when newborns start next to their parent, **and the tests can finish:** neutral trials did not resolve in time in two grazing screens.

## Replications Without a Fair Test Yet {/* #non-replications */}

Two of this site's foundational replications have not yet been able to test their paper's claim: one was trained far too briefly, and in the other training collapsed. Both use the Cleanup environment, in different implementations.

[Hughes et al. (2018)](/learned-cooperation/hughes2018)'s headline claim is that advantageous inequity aversion (guilt) raises cooperation in Cleanup over an unmodified baseline. Here guilt gave no gain: it and the baseline were each ahead in 3 of 6 seed comparisons. But training lasted about 4.3 million steps against about 170 million in the paper, where most of guilt's lead appears after about 80 million. In the paper's second game, Harvest, guilt made no difference, and aversion to being behind (envy) raised the return by about 3% on average, with a gain in each of the three seeds. Those runs used episodes of 200 steps instead of 1,000, which may hide the cost of over-harvesting, so that game is undecided too. In both games, guilt and envy were also given much less weight than in the paper (about 5 and 30 times less). (Corrected 2026-12-17: this page used to call Cleanup a non-replication, with the baseline ahead in 6 of 6 comparisons and short training ruled out. Returns had been compared after the guilt penalty was subtracted, and the paper's training length had been misread.)

[McKee et al. (2023)](/learned-cooperation/mckee2023)'s reputation claim can't be tested at all here: training collapses to near-zero cleaning in both the identifiable and anonymous conditions before reputation dynamics could ever matter. A control run with the reputation mechanism entirely disabled collapses the same way, so reputation shaping isn't the cause — the environment's punishment beam is a plausible, unconfirmed hypothesis instead.

An environment that plain learners struggle to solve may not give a mechanism layered on top of it a fair test.

## Open Questions

The main open question is how to move from mechanism tests to models that are explicitly about human cooperation and competition.

Concrete next questions include:

- Can the shared-policy PredPreyGrass architecture be given a direct heritable behavioral channel without losing the advantages of the richer ecological environment? Trial 15 does this for bodies, and its predator-speed effect holds from two starting points, with speed paying more under learned behavior; open is whether the two species' bodies can be made to respond to each other (so far both show the same qualitative change in vision).
- What explains Trial 12's differences from the original Ackley & Littman result? Evolution alone beats random behavior here but not in the paper, and survival is much easier here (83 of 100 populations with both evolution and learning lasted the full run, against 7 of 100). In the paper agents can see what kind of object is near; here they only see that something is near. Whether that matters has not been tested.
- Does the deeper longitudinal genetic-assimilation result from Ackley & Littman also reproduce in the current implementation? A first run (one seed, 3 million steps, analyzed 2026-08-26) did not show the paper's pattern; whether other seeds or longer runs would is open ([results, section 15](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/eco_evolutionary_erl_baldwin/RESULTS.md)).
- Does the drive-conditioned observation system improve learning, and can it support an evolutionary extension? In the one comparison run so far (one seed per arm) it gave a 6.0% higher pooled return; that has not been replicated ([Trial Log](/learning-selection-interaction/darwin-baldwin-trial-log#whats-next)).
- Can costly cooperation last in PredPreyGrass when cheating pays? Not shown in any line. The search was first [closed on 2026-12-13](#costly-cooperation-in-predpreygrass-conclusion); the three [follow-up screens](#three-follow-up-screens), the later gift screens (next question) and the restarted kin line did not change that.
- Can a world with two necessary foods, meat and fruit, make giving to a partner worth its cost? In one rule-based screen (2026-12-14) a gift was worth more than its cost in births: 2.1 to 2.6 times where nobody gives, 1.3 to 1.6 times where everybody does. That was below the registered three times, and favours were not shown to come back often enough to repay the cost, so the screen stopped before testing whether giving lasts against cheaters. A follow-up in which a hungry predator could call its partner from farther away did not pass either: more calls were later followed by a call the other way, but that was not shown to repay the cost of giving ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/direct_reciprocity_two_foods/RESULTS.md)). Exchange between born hunters and born gatherers came closer: a gift was worth 2.2 to 2.4 times its cost where everybody gives, and half of the requests were later followed by one the other way, both more than between equally able predators. It was still not shown to repay the cost, the difference in skill was extreme and set by hand, and cheaters were not tested. When these predators also had to wait 200 steps after each birth, later requests the other way were enough to repay a gift by the same rough guide, but giving was no longer shown to cost the giver anything, so this screen did not pass either: without a clear cost it shows no dilemma. Equally able predators with the same wait showed the other half of the problem: giving cost them births and was not repaid by the same rough guide ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/specialist_exchange/RESULTS.md)). A last screen added seasons, a large store of fruit and a wait of 100 steps (2026-12-15). Specialists again repaid gifts by the rough guide, but giving was again not shown to cost them anything, so it did not pass. Equally able predators again paid a cost and were not shown to be repaid, and seasons were not shown to improve repayment ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/seasonal_exchange/RESULTS.md)).
- Can kin selection be shown in a full ecological setting? Births into free space are now covered for both sub-cases in a ported island model (step 5, met 2026-11-25/26); still open are energy, limited food, starvation and agents that move, for care of own offspring (goal A) and for costly help to relatives other than offspring (goal B). A restart in PredPreyGrass stopped before a help gene was built, and the kin line was [closed on 2026-12-16](/evolved-cooperation/kin-selection-progress#predpreygrass-costly-help-by-fertile-adults-by-place-2026-12-15-to-2026-12-16).
- Which mechanism-level results still hold when explicitly human layers are added, such as social learning, norms, institutions, language, punishment, group identity, and moral cognition?

## How to Read the Evidence

Use these labels when moving through the site:

- **Confirmed result** means the result survived a specified statistical comparison or a focused control test.
- **Demonstration** means the model shows a mechanism clearly, but the page should not be read as a broad replicated claim.
- **Null result** means the tested design did not produce a reliable directional result under the reported conditions.
- **Open question** means the issue is identified but not yet resolved by the current simulations.

## Experiment Map

The tables below give the current status of the site's main evidence tracks. They are sorted by the two questions of the [research map](/#the-research-map) on the front page, in the same groups as the [Model Library](/model-library): cooperation through evolution or through learning, nature and nurture combined, and the goal that joins the two questions.

### 1. Cooperation Through Evolution

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped site-table--evidence-map">
      <thead>
        <tr>
          <th>Track</th>
          <th>Current status</th>
          <th>What it shows</th>
          <th>Main limitation</th>
          <th>Read next</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Nowak mechanisms</td>
          <td>Proof-of-mechanism</td>
          <td>Classical cooperation mechanisms can maintain, spread, or fail under clearly separated conditions; origin from rare is harder than maintenance, and kin selection was the most robust initiator.</td>
          <td>Mechanism isolation is not the same as a full human explanation; the kin-selection spread was weak altruism (no net cost to the helper), which the site's definition does not count as kin selection (step 1, a warm-up).</td>
          <td><a href="/evolved-cooperation/nowak-mechanisms">Nowak Mechanisms</a></td>
        </tr>
        <tr>
          <td>Ethnocentrism kin cues</td>
          <td>Confirmed (pre-registered, one model)</td>
          <td>Ethnocentrism fell sharply when colour no longer tracked descent: random colour cut it from 75.5% to 12.9%, though how often help was given hardly changed; shuffling positions, which removed excess relatedness among neighbours, went with cooperation falling from 75.6% to 11.0%; a Hamilton's-rule prediction got the direction right far from the threshold (8/8).</td>
          <td>One lattice model, where kin selection and network reciprocity coincide; near the threshold 6/8 correct and 2 unclear; other differences between conditions narrowed, not removed.</td>
          <td><a href="/evolved-cooperation/kin-selection#kin-cues-the-ethnocentrism-model">Kin cues</a></td>
        </tr>
        <tr>
          <td>Kin selection: Moran to ecology</td>
          <td>Mixed (pre-registered steps)</td>
          <td>Costly help to neighbours spread with local settlement (b/c 12 and 24) and failed at b/c 12 under global-competitor replacement; care for own young spread at every tested ecological step (R1-R4).</td>
          <td>The care result is kin selection through parental care (broad definition), on an almost-full grid, not among non-offspring relatives; an earlier ecological model could not separate helping from population survival; the step with substantial empty space did not reach its endpoint on the lattice, nor did its 2026-11-24 restart (it was later met in the island model, rows below); costly help to relatives has not been shown with agents that move in search of food, so both goals (A and B) are still open; the line was closed on 2026-12-16.</td>
          <td><a href="/evolved-cooperation/kin-selection-progress">Kin Selection</a></td>
        </tr>
        <tr>
          <td>Indirect-reciprocity ladder (rungs 2-17a2; rung 1 is a baseline)</td>
          <td>Met through rung 17a2, with some rungs missed on the way; not established in PredPreyGrass; ladder closed 2026-12-02</td>
          <td>Rungs 2-3b met on the original setting (reputation earned by actions; partial observation; execution and assessment errors; 17-20/20 against 0/20 shuffled). Rung 4a (unconditional cooperators) failed both permitted attempts there (14/20 and 11/20), then met after a separately agreed rebase to <em>q</em> = 0.8 (100/100 against 0/100 shuffled); with mutation (rung 4b) at rate 0.001 on the rebased setting, 96/100 met both endpoints against 0/100 for the shuffled-reputation control over 2,000 generations. With private views (rung 5a), 45/100 test runs met both endpoints against a bar of 80 (shuffled control: 0/100), and the original line ended there, as agreed in advance. Separately registered follow-ups went further. With private views the bar was met when onlookers judged a refusal by the donor's view of the recipient (rung 5b′: 95/100). Energy stores, food, starvation and a grid were then added step by step, and at rung 17a2 helping was kept in 100/100 runs against 0/100 with shuffled reputations.</td>
          <td>Help is assumed to be worth three times its cost; as a plain transfer of energy, cooperation collapsed (rung 16b, screen only). Maintenance from a cooperative start, not spread from rare; population size fixed up to rung 8; the rebase was chosen after the two failures. In the PredPreyGrass port (a screen) helping also lasted with shuffled reputations, so reputations were not shown to be needed there; in the screen with living prey (rung 18a) it lasted with shuffled reputations in one of two prey settings (corrected 2026-12-18).</td>
          <td><a href="/evolved-cooperation/indirect-reciprocity-progress">Indirect Reciprocity</a></td>
        </tr>
        <tr>
          <td>Direct-reciprocity ladder (rungs 1-13d; rung 0 is a baseline)</td>
          <td>Met through rung 13d (pre-registered); not established in PredPreyGrass; ladder closed 2026-12-08</td>
          <td>With partner-specific records, reciprocators kept cooperation against defectors in 100/100 runs at every rung, against 0/100 when each record was read for a random other partner (shuffled memory): with donation payoffs, one-way acts taken in turn, failed help (5%; the forgiving GTFT became dominant) and mutation (0.01 per offspring; unconditional cooperators reached at least 15% in 20 runs; in one, defectors rose to 53%, but reciprocators pushed them back to 6% by the end). The same held at 2,000 individuals (rung 6a: 100/100 against 0/100; ALLC never reached 15%), with a memory of only the 5 most recent partners (rung 6b: 100/100 against 0/100), with reproduction from an energy store averaged over about 100 steps (rung 7a: 100/100 against 0/100), and with births that cost the parent energy (rung 7b: 100/100 against 0/100; a population of only unconditional sharers lost its sharing in 100/100 runs), with food dealt out at random each step in place of the fixed income (rung 8a: 100/100 against 0/100), with the same food arriving as catches of 20 units (rung 8b: 100/100 against 0/100), and with death by starvation below a store of 25 (rung 9a: 100/100 against 0/100; starvation was rare in the test arm: 0.9 deaths per run on average, at most 3). The later rungs were met too, 100/100 against 0/100 each: a population size that follows food (rung 10), a grid with random movement (11a, 11b), food from grass (12), and predators that catch prey which breed, move, eat grass and starve (13a to 13d); from rung 11a on reported as consistent with direct reciprocity. Side rung 11c (slower movement) was not met.</td>
          <td>Fixed, well-mixed population of 200 (2,000 in rungs 6a to 9a) with imposed payoffs; from rung 10 on a population that follows food, from 11a on a grid; maintenance from a 95% reciprocal start, not spread from rare; the shuffled control also cuts how long a record persists. Every met rung assumes a gift worth three times its cost: gifts that only move energy lost to defectors in three pilots, and the predator-prey-grass implementation was not built. A port into the PredPreyGrass world then stopped at its first screen, and a further rung, gifts tied to a catch (14a), was piloted only: gifts allowed only in the step after a catch or within 3 steps did not hold, a 7-step window held in 3 of 3 runs per arm, and the registered run was not made. Direct reciprocity is not established in the PredPreyGrass world.</td>
          <td><a href="/evolved-cooperation/direct-reciprocity-progress">Direct Reciprocity</a></td>
        </tr>
        <tr>
          <td>Pair-bonding line (step 1: rebuild of Gavrilets 2012)</td>
          <td>Replication not met in full; choice test met (pre-registered); PredPreyGrass part closed 2026-12-10</td>
          <td>Three of the four runs in the paper's main figure were reproduced in 10/10 seeds (shift to provisioning and faithfulness in groups of 8: 0.78 and 0.85 against the paper's 0.80 and 0.85); the shift in groups of 16 was under way but far behind the paper (2/10). With pairs formed at random, the registered choice test found faithfulness at 0.06 against 0.85 and lower mean provisioning (0.34 against 0.78); the same test was met again with the gene copies added instead of averaged. Looked at afterwards, only the two to four weakest of eight ranks provided.</td>
          <td>An abstract model with groups and genes, without space or food; rebuilt from the text; four of the paper's 162 published settings tested; traits rise more slowly than in the paper, and a change tried afterwards (gene copies added, not averaged) reproduced all four runs but made groups of 8 about twice as fast as in the paper; the engine check passed only after an amendment written after its first data; the choice test is one setting. In PredPreyGrass a screen with fixed rules passed (providers fathered 2.16 times as many children that grew up per male as keepers when the male who last fed a mother fathered her next child, 1.68 times under the nearest-male rule); the tie is imposed there, not learned or evolved. Three later screens did not pass. One, which required the mother to be near the male who fed her, was stopped early. In the other two a fixed rule held the male near her, and he had fewer children that grew up than a provider that did not stay.</td>
          <td><a href="/evolved-cooperation/pair-bonding-progress">Pair Bonding</a></td>
        </tr>
        <tr>
          <td>Kanwal &amp; Gardner (2022) replication and kin test</td>
          <td>Replicated; test met (pre-registered)</td>
          <td>With density-dependent dispersal, costly help to patch-mates stayed above Taylor's cancellation value 1/<em>n</em> in 20/20 runs; slope on the dispersal rate −0.177 (authors' notebook −0.178). From no helping, it rose above 1/<em>n</em> in 10/10 runs at <em>n</em> = 2 and 5, against 0/10 with juveniles shuffled across patches.</td>
          <td>Fixed number of breeders (first block); the shuffle control also changes dispersal evolution and competition, so consistent with kin selection among non-offspring relatives, not an isolation of relatedness; early values at <em>n</em> = 2 were seen before the final runs (disclosed).</td>
          <td><a href="/evolved-cooperation/kin-selection-progress#external-check-kanwal-and-gardner-2022">External check</a></td>
        </tr>
        <tr>
          <td>Mitteldorf &amp; Wilson (2000) as a kin test</td>
          <td>Not met (pre-registered)</td>
          <td>From a rare start, costly help (benefit-to-cost 3) reached the endpoint in 0/50 runs at the nearest setting where all-selfish populations persist; help that pays for itself spread in 50/50. The rebuild itself agrees with the paper: in all fifteen settings of its Table 2 the advantage passes from selfish to altruist between 0.9 and 1.1 times the printed benefit (checked 2026-12-17).</td>
          <td>At the site's demo setting, harsher than any the paper tested, all-selfish populations die out on their own, so it could not be tested there; the tested benefit was below the paper's stalemate value for that cost; two fixed types, no mutation, 1,000 steps.</td>
          <td><a href="/evolved-cooperation/spatial-altruism">Spatial Altruism</a></td>
        </tr>
        <tr>
          <td>Step 5 in empty-site islands (Alizon &amp; Taylor 2008 port)</td>
          <td>Met (pre-registered; consistent with)</td>
          <td>Costly help to patch-mates (benefit-to-cost 14) spread from a low-helping start to the endpoint in 20/20 runs, above the neutral reference in 19/20 seed pairs; with the gift shared among everyone, 0/20; at benefit-to-cost 3.5 (below the predicted break-even of about 7-10), helping ended below neutral in 20/20 pairs.</td>
          <td>Own offspring not excluded (the exclusion arm reached the endpoint in 14/20, short of its bar; the sub-cases were separated in the two follow-ups below); the control changes several things at once; islands rather than a grid; no energy, limited food or movement.</td>
          <td><a href="/evolved-cooperation/kin-selection-progress#step-5-in-empty-site-islands-2026-11-25">Definition and Progress</a></td>
        </tr>
        <tr>
          <td>Step 5 among non-offspring relatives (islands, own offspring excluded)</td>
          <td>Met (pre-registered; consistent with)</td>
          <td>Costly help to patch-mates other than own offspring (benefit-to-cost 28, set by a theory screen) spread from a low-helping start to the endpoint in 20/20 runs, above neutral in 20/20 seed pairs; with the gift pooled to breeders in other patches of the same size, 0/20 reached the endpoint; at benefit-to-cost 5, below neutral in 18/20 pairs.</td>
          <td>The control also removes a patch's benefit from its own gifts; relatedness from limited dispersal, not kin recognition; islands rather than a grid; no energy, limited food or movement.</td>
          <td><a href="/evolved-cooperation/kin-selection-progress#step-5-among-non-offspring-relatives-2026-11-26">Definition and Progress</a></td>
        </tr>
        <tr>
          <td>Step 5 through parental care (islands, help to own offspring)</td>
          <td>Met (pre-registered; consistent with)</td>
          <td>Costly help to own offspring that settled at home (benefit-to-cost 14) spread from a low-helping start to the endpoint in 20/20 runs, above neutral in 20/20 seed pairs, although about 81% of the gift amount found no recipient; with the gift pooled to breeders in other patches of the same size, 0/20 reached the endpoint; at benefit-to-cost 3.5, below neutral in 16/20 pairs.</td>
          <td>Help to offspring after they settle, not care of dependent young (no juvenile stage); near-clonal offspring; the control also removes a patch's benefit from its own gifts; islands rather than a grid; no energy, limited food or movement.</td>
          <td><a href="/evolved-cooperation/kin-selection-progress#step-5-through-parental-care-2026-11-26">Definition and Progress</a></td>
        </tr>
        <tr>
          <td>Retained Benefit sweep</td>
          <td>Confirmed (pre-registered, one model)</td>
          <td>In this model, cooperation was associated with how much of its benefit returned to the cooperator and its lineage: at b/c = 3 it fell below neutral without retention (0.090 vs 0.190) and rose to 0.792 with full retention; at b/c = 8 it rose at every retained fraction.</td>
          <td>One abstract lattice model; consistent with, not proof of, retention being necessary; the retained share includes the helper's own, so self-return and benefit to relatives are not separated; by the site's definition not kin selection (sits with step 1).</td>
          <td><a href="/evolved-cooperation/retained-benefit#a-pre-registered-sweep-of-the-retained-fraction">Retained Benefit</a></td>
        </tr>
        <tr>
          <td>Ecological evolved-cooperation models</td>
          <td>Demonstrations</td>
          <td>Spatial and ecological constraints can change cooperation, altruism, hunting, and benefit-retention dynamics.</td>
          <td>Useful model behavior, but not yet a replicated human-evidence layer.</td>
          <td><a href="/evolved-cooperation">Evolved Cooperation</a></td>
        </tr>
        <tr>
          <td>Ackley &amp; Littman (1994) rebuild</td>
          <td>Two of three cases match in outline; main positive case not run</td>
          <td>Signals evolved without any reward for the speaker. Types that score above -12, the best score possible without signals, lasted for thousands of days. With hearing switched off they fell to -12 or far lower. As in the paper's first two cases, they did not take over.</td>
          <td>One run per case. With wind and festival, signal users did better late in the run than in the paper. In the paper's third case (festival only) they take over; that case has not been run. The relatedness of listeners was not measured, and speaking has no cost.</td>
          <td><a href="/evolved-cooperation/ackley-littman-1994">Ackley &amp; Littman (1994)</a></td>
        </tr>
        <tr>
          <td>Boyd &amp; Richerson (2009) replications</td>
          <td>Main patterns reproduced, with differences</td>
          <td>Culture: less migration relative to selection keeps more variation between groups. Migration: when groups keep their own culture well, the group-beneficial behavior becomes the more common one and the other survives, unless one society starts extremely small. The thresholds match the paper's Figure 6.</td>
          <td>Culture: the model shows variation between groups, not group selection itself. The paper's boundary is not a sharp threshold here (9 of 20 runs became uniform there), and at low migration the groups are close to a random mix, where the paper shows clear patches. Migration: the thresholds do not match the paper's Figure 7 (1.4 to 1.9 times as high here, cause unknown), and more of the group-beneficial behavior did not mean a higher average payoff.</td>
          <td><a href="/evolved-cooperation/boyd-richerson-2009-culture">Culture</a>, <a href="/evolved-cooperation/boyd-richerson-2009-voting-with-feet">Voting With Your Feet</a></td>
        </tr>
        <tr>
          <td>Altruistic punishment, Boyd et al. (2003), then a grass commons (2026-12-11)</td>
          <td>Replication met (pattern); maintenance test not met twice; spread from one cooperative group met (with births)</td>
          <td>Replication: without punishment, group conflict kept cooperation only in small groups (0.61 at group size 4, about 0.1 from 32); with punishment 0.69 at 32 and 0.51 at 64. The paper's figure shows more cooperation (about 0.83 and 0.80); at twice the stated conflict rate the rebuild follows all six of its curves closely (checked 2026-12-17). Commons steps (restraint in grazing regrowing grass; groups with better grass tend to win conflicts): defectors about 0.2 with punishment, against 0.70 to 0.76 with punishment off and 0.33 under neutral drift, both when types pass by imitation and when they pass by births at an energy threshold. With births, one punisher group among 127 defector groups spread in 16 of 20 runs (15 needed; 0 of 20 with punishment off).</td>
          <td>The registered maintenance test (defectors at least 0.1 below neutral, also in the last 200 periods, with punishers kept) was met in 9 of 20 runs with imitation and 12 of 20 with births; 15 needed. The spread is from one whole cooperative group, not from rare mutants. Births ran slower than registered. Fixed group size, no starvation; whole groups are replaced after conflicts; not tested in PredPreyGrass. A step with starvation and variable group size was stopped at the design stage (2026-12-12): design estimates put selection against defectors inside a group at about 4 times the earlier step's, and the designs closest to the earlier steps predicted about an 8% chance of passing, so the line was closed without a run.</td>
          <td><a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/altruistic_punishment/RESULTS.md">results</a></td>
        </tr>
        <tr>
          <td>Restrained grazing, Pepper and Smuts (2000) (2026-12-12)</td>
          <td>Replication met; maintenance (level 2) with a real dilemma met against one extreme over-grazer, not against milder ones; emergence from rare (level 1) met only where restraint pays the rare restrainer</td>
          <td>Foragers that take half a plant against foragers that take 99%, on plants that regrow. With food in small, well-separated patches, restraint spread to fixation in the paper's cells (compared with Pepper's four-page workshop paper on the same model, not with the book chapter), with offspring born next to the parent and also with offspring placed at random (10 runs per cell; the paper ran one). In a world with food everywhere, restraint was lost in every run that did not go extinct. Pre-registered goal test (2026-12-12, patches 4 cells wide, gaps of 5): with over-grazers arising by mutation (1 in 100 births), they stayed at about 1% in 20 of 20 runs, whether restrainers started common or rare; single over-grazers introduced into restrained populations died out in all 2,000 trials with offspring next to the parent and all 2,000 with random placement (a neutral label fixed 18 and 11 times), while with wide patches (the control) they took over 98% of the time. A single restrainer among over-grazers took over 42% of the time (neutral 5%); 26% with offspring placed at random (neutral 3%). Because restraint turned out to pay the restrainer in that setting (next column), 80 settings were then mapped and two confirmed on fresh seeds (2026-12-12). With patches 5 cells wide, gaps of 6 and offspring next to the parent, a forager that switched to over-grazing gained 0.64 offspring over its remaining life and its patch-mates lost 0.78 each, a dilemma; yet none of 6,000 single over-grazers took over (neutral label 39; wide-patch control 98%), and they stayed at about 6% in 20 of 20 runs.</td>
          <td>In most cells where restraint fixed, over-grazers placed on their own also died out, so restraint's win there may owe something to over-grazers persisting poorly. In 5 cells (offspring next to the parent) and 9 (placed at random), restraint fixed although over-grazers persisted on their own. Two fixed types and no learning, so this is not a general stability result. A pre-registered dilemma test in the first setting (2026-12-12) found that selection within mixed patches favours over-grazers over short spans, as Pepper and Smuts reported, but a forager switched to over-grazing ended its life with 0.6 to 0.8 fewer offspring than the same forager left restrained, and in wide patches over-grazing paid. On those small patches restraint therefore pays the restrainer over its life, closer to the easy case. In the mapped settings over-grazing posed a dilemma in 57 of 80; restraint was kept in 4 of these, and in only 2 could over-grazers also live on their own, so the band is narrow. The second confirmed setting failed: over-grazers persisted as a minority. In both, a lone forager among over-grazers gains by switching to restraint, so costly restraint spreading from rare is not shown. A follow-up in the successful setting (2026-12-12) found that keeping the 99% over-grazer out needs offspring to stay in their parent's patch: with newborns exchanged between patches it took over in 20 of 20 runs, with the same exchange within patches in none. Over-grazers taking 60, 70, 80 or 90% took over in 20 of 20 runs each, and a freely evolving harvest rate settled at about 86%, so restraint at half a plant is not stable there. A first PredPreyGrass screen (2026-12-12) did not pass (see Display 1).</td>
          <td><a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/restrained_grazing/RESULTS.md">results</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 4:</strong> Status of the tracks on cooperation through evolution.</figcaption>
</figure>

### 1. Cooperation Through Learning

Nothing evolves in these tracks. The first row is a screen with fixed rules of giving, made to decide whether a training run was worthwhile.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped site-table--evidence-map">
      <thead>
        <tr>
          <th>Track</th>
          <th>Current status</th>
          <th>What it shows</th>
          <th>Main limitation</th>
          <th>Read next</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>PredPreyGrass: food given within families (screens)</td>
          <td>Not passed (pre-registered; two screens, no training)</td>
          <td>With frozen hunting policies and fixed rules of giving food to family members: when every hunter gave, births per episode were 10 to 27% lower than without giving (bar: 10% higher; 200 episodes per rule); when one family of three gave, its share of the hunters at the end was 1 to 2% lower (bar: 10% higher; 400 episodes per rule).</td>
          <td>Screens only: the policies never adapted to gifts, and only fixed rules and one setting of the gift were tried; the second screen's intervals are about 10% either way; a reward imposed by hand, so not kin selection by the site's definition even if passed; the planned training was not run.</td>
          <td><a href="/evolved-cooperation/kin-selection-progress#predpreygrass-food-given-within-families-2026-12-08">Definition and Progress</a></td>
        </tr>
        <tr>
          <td>PredPreyGrass: family reward without giving (training)</td>
          <td>Not met (pre-registered; stopped at the halfway check); line closed 2026-12-11</td>
          <td>Hunters trained with every family member paid for each birth in the family, against hunters paid for their own births only; each run played with true and with fake family inputs. The difference in kin effect (how much more often the nearest hunter is a relative with true inputs than with fake ones) was −0.004 (95% interval −0.015 to +0.007) at iteration 1,500; the halfway check asked for at least 0.015. A second pair, trained to the end outside the registration, gave +0.004 (−0.003 to +0.012) against a bar of 0.03.</td>
          <td>One registered pair, stopped halfway, and one further pair outside the registration; one measure (which hunter stands nearest); a reward imposed by hand, so not kin selection by the site's definition even if met.</td>
          <td><a href="/evolved-cooperation/kin-selection-progress#predpreygrass-a-family-reward-without-giving-2026-12-10">Definition and Progress</a></td>
        </tr>
        <tr>
          <td>Repeated Prisoner's Dilemma PPO</td>
          <td>Null / limiting</td>
          <td>The shown PPO sweep did not produce Holm-significant cooperation results.</td>
          <td>Narrow reported setup; not a general impossibility result.</td>
          <td><a href="/learned-cooperation/repeated-prisoners-dilemma/ppo-study">PPO Study</a></td>
        </tr>
        <tr>
          <td>PredPreyGrass stag hunt (continuous)</td>
          <td>Mostly null (one run per world)</td>
          <td>Hunters learn group hunting readily where it pays, but never restraint; only one world gave both coexistence and cooperation above chance, one where a fat rabbit needs two hunters together, and calls there gained no detectable use.</td>
          <td>One seed per world; in the one passing world a partner was required by rule, and calls and the rule were changed together; the commons-dilemma reading is untested.</td>
          <td><a href="/learning-selection-interaction/predpreygrass-continuous/stag-hunt">The Stag Hunt and Restraint</a></td>
        </tr>
        <tr>
          <td>PredPreyGrass deer stag hunt (continuous)</td>
          <td>Replicated twice (2 × 3 runs, pre-registered)</td>
          <td>Where an adult deer needs two hunters touching it together, hunters approach adults with a partner near 15-23% more often than chance in all three runs; calls are not needed; two of three runs met every test. With only touching counting, all three new runs met every test (12-21% above chance), and hunters also paired up on large young deer, where a partner pays but is not required (2 of 3 runs).</td>
          <td>For adults a partner is required by rule (coordination, not the strict stag hunt); the strict-stag-hunt sign is small, its tests were informed by interim checkpoints, and place or generalisation from adults is not ruled out; small effect; adult catches fell late in training; approach with a partner near is not proof of seeking one.</td>
          <td><a href="/learning-selection-interaction/predpreygrass-continuous/deer-stag-hunt">A Replicated Stag Hunt</a></td>
        </tr>
        <tr>
          <td>Leibo et al. (2017) replication</td>
          <td>Built; the paper's claim not yet tested at its scale</td>
          <td>The two games, the independent DQN learners and the analysis scripts run end to end. In one small payoff measurement in Wolfpack (20,000 training steps per policy) the payoffs did not form a dilemma: mutual cooperation paid best, and neither fear nor greed pulled agents away from it.</td>
          <td>Far below the paper's 40 million steps per condition; one measurement, with the variation between seeds not checked.</td>
          <td><a href="/learned-cooperation/leibo2017">Leibo et al. (2017)</a></td>
        </tr>
        <tr>
          <td>Hughes et al. (2018) replication</td>
          <td>Not yet tested at the paper's scale</td>
          <td>In Cleanup, guilt gave no gain over the baseline (each ahead in 3 of 6 seed comparisons). In Harvest, guilt made no difference and envy raised the return by about 3% on average.</td>
          <td>Cleanup: about 4.3 million training steps against about 170 million in the paper. Harvest: episodes of 200 steps instead of 1,000. Both: guilt and envy weighted about 5 and 30 times less than in the paper; three seeds per condition.</td>
          <td><a href="/learned-cooperation/hughes2018">Hughes et al. (2018)</a></td>
        </tr>
        <tr>
          <td>McKee et al. (2023) / reputation</td>
          <td>Blocked — training collapse</td>
          <td>Training collapses to near-zero cleaning in both conditions before reputation dynamics can matter; the claim can't yet be tested.</td>
          <td>Punishment-beam hypothesis for the collapse is plausible but unconfirmed — no ablation run.</td>
          <td><a href="/learned-cooperation/mckee2023">McKee et al. (2023)</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 5:</strong> Status of the tracks on cooperation through learning.</figcaption>
</figure>

### 2. Nature and Nurture Combined

These tracks ask how evolution and learning work together, mostly on survival and bodies and **not on cooperation**. The [trial log](/learning-selection-interaction/darwin-baldwin-trial-log) covers all fifteen trials, including those without a row here.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped site-table--evidence-map">
      <thead>
        <tr>
          <th>Track</th>
          <th>Current status</th>
          <th>What it shows</th>
          <th>Main limitation</th>
          <th>Read next</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Ackley &amp; Littman replication / Trial 12</td>
          <td>Main result confirmed; details differ from the paper</td>
          <td>Evolution plus learning beats either alone in the reported survival task.</td>
          <td>About survival, not cooperation. Surviving is much easier than in the paper (83 of 100 populations with both lasted the full run, against 7 of 100), agents cannot see what kind of object is near, and evolution alone beat random behavior, which it did not in the paper.</td>
          <td><a href="/learning-selection-interaction/theory">Theory</a>, <a href="/learning-selection-interaction/darwin-baldwin-trial-log">Trial Log</a></td>
        </tr>
        <tr>
          <td>Trial 12's world with predators that depend on prey / Trial 14</td>
          <td>Confirmed against evolution alone; conditional against learning alone</td>
          <td>Prey with evolution and learning died out in 1 of 20 runs, against 10 of 20 with evolution alone (p = 0.003). Once no new carnivores were added, carnivores never died out alongside such prey (0 of 230 runs), but sometimes did alongside prey that only learn (16 of 229; three settings pooled).</td>
          <td>Against learning alone, the prey themselves clearly survived better only in a smaller, harsher world (died out in 3 of 20 runs against 13 of 20). Why the carnivores died out is not known, and it was not shown that learning steers evolution here. About survival, not cooperation.</td>
          <td><a href="/learning-selection-interaction/darwin-baldwin-trial-log#trial-by-trial-ledger">Trial Log</a>, <a href="https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/eco_evolutionary_erl_coevolution/RESULTS.md">results</a></td>
        </tr>
        <tr>
          <td>PredPreyGrass continuous traits / Trial 15</td>
          <td>Confirmed (two branch points of one training run)</td>
          <td>Whether predator behavior keeps learning changes how predator speed evolves: at the first branch point it reversed the direction, at the second it made a rise larger; at each, all six runs with learning predators exceeded all six with frozen ones.</td>
          <td>One training run; speed pays more under learned policies, but not shown to be adaptation to speed specifically; learning shared across a species, not individual; no arms race in bodies.</td>
          <td><a href="/learning-selection-interaction/predpreygrass-continuous/evolving-bodies">Learning Steers Body Evolution</a>, <a href="/learning-selection-interaction/darwin-baldwin-trial-log">Trial Log</a></td>
        </tr>
        <tr>
          <td>Inherited rewards in PredPreyGrass / Trial 13</td>
          <td>Mixed: a reward designed by hand won; evolution seldom found one like it</td>
          <td>Prey inherit what they find rewarding and learn from it. A cautious reward, designed by hand, took over in 9 of 10 runs against a reckless one, and beat a reward given only at reproduction in 27 of 30.</td>
          <td>The winning reward came from the designer. Rewards left to evolve showed no consistent direction across 30 runs. With a stronger learner, 3 of 30 populations reached something like the cautious reward, and larger populations did not improve that (0 of 10). Not about cooperation.</td>
          <td><a href="/learning-selection-interaction/darwin-baldwin-trial-log#trial-by-trial-ledger">Trial Log</a>, <a href="https://github.com/doesburg11/PredPreyGrass-archive/blob/main/eco_evolutionary_erl_flagship/README.md">results</a></td>
        </tr>
        <tr>
          <td>PredPreyGrass shared-policy trials</td>
          <td>Null / inconclusive</td>
          <td>Trials 1-10 did not show reliable selection-driven drift under the shared-policy design.</td>
          <td>Genome influenced behavior only indirectly, through population-level economics.</td>
          <td><a href="/learning-selection-interaction/evolution-boundary-predpreygrass">Evolution Boundary</a>, <a href="/learning-selection-interaction/darwin-baldwin-trial-log">Trial Log</a></td>
        </tr>
        <tr>
          <td>Hinton &amp; Nowlan (1987) rebuild</td>
          <td>Reproduced in part</td>
          <td>On a task that only one combination of 20 genes solves, learning gives evolution a slope to climb. As in the paper, wrong genes disappear, correct genes spread, and some genes stay open to learning.</td>
          <td>The levels differ from the paper. After 50 generations, 70 to 81% of the genes are correct in 20 runs, against about 55% in the paper's figure. The reason is not known; leaving out mutation did not close the gap. The script has no version without learning. An abstract search task, not cooperation.</td>
          <td><a href="/learning-selection-interaction/hinton-nowlan-1987">Hinton &amp; Nowlan (1987)</a></td>
        </tr>
        <tr>
          <td>Prosser (2022) rebuild</td>
          <td>Main pattern reproduced at reduced scale</td>
          <td>Learning acts here on groups of linked traits. With learning, evolution reached the best possible score (130) in 30 of 30 runs; without learning in 0 of 30 (median 21). In a second model, where learning only selects the environment, 30 of 30 runs with learning ended within 5% of the best score, against 2 of 30 without.</td>
          <td>Smaller problems and far fewer generations than in the thesis, so it shows that learning is faster, not what evolution alone reaches in the long run. Abstract models, not cooperation.</td>
          <td><a href="/learning-selection-interaction/prosser-2022">Prosser (2022)</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 6:</strong> Status of the tracks on nature and nurture combined.</figcaption>
</figure>

### Goal: Cooperation From Both Together

Only one track with a row here has cooperation that is both learned and selected. The front page says [where the other attempts stand](/#where-each-question-stands).

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped site-table--evidence-map">
      <thead>
        <tr>
          <th>Track</th>
          <th>Current status</th>
          <th>What it shows</th>
          <th>Main limitation</th>
          <th>Read next</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Abstract two-timescale simulations</td>
          <td>Confirmed / model-specific</td>
          <td>Cooperation changes with repeated interaction, learning rules, selection, reputation, partner choice, and forgiveness.</td>
          <td>Abstract donation-game setting on simplified interaction networks.</td>
          <td><a href="/learning-selection-interaction/simulations">Simulations</a></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 7:</strong> Status of the track on cooperation from evolution and learning together.</figcaption>
</figure>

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
