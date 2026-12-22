---
id: pair-bonding-progress
title: "Pair Bonding: Definition and Progress"
description: "What this site counts as pair bonding, and a step-by-step record of a line asking when males provide food for the mothers of their children, from a Gavrilets (2012) rebuild onwards."
sidebar_label: "Pair Bonding: Definition and Progress"
sidebar_position: 5.4
slug: /evolved-cooperation/pair-bonding-progress
---

<div className="site-box">This page states what this site counts as pair bonding and tracks, step by step, a line of work that asks when males come to provide food for the mothers of their children. Stage 1, a rebuild of the model of Gavrilets (2012), reproduced three of the four runs in the paper's main figure; in the fourth the shift was under way but far behind the paper, so the replication was not met in full. Traits rise more slowly in the rebuild than in the paper; two possible reasons were tested and neither met the criteria. A test added here was met: without a preference that pairs providers with faithful females, faithfulness stayed near zero and mean provisioning was lower; looked at afterwards, only the weakest males provided. Stage 2, a screen in the PredPreyGrass world without training, passed its registered tests: with providers and keepers mixed, providers fathered about twice as many children that grew up per male as keepers when the male who last fed a mother fathered her next child (ratio 2.16), a larger lead than when the nearest male was the father (1.68). The tie between feeding and fathering is a fixed rule there; no male or female learned or evolved it. Stage 3 began with a screen in which the mother has to be near that male: it was stopped early, because she seldom was, and the heritable traits were not built. Stages 4 and 5, screens in which a male stays near the mother of his child, were not met: a staying provider had about half the children that grew up of one that left (0.56 and 0.54 times), and by the rule agreed in advance the fathers line in that PredPreyGrass module closed on 2026-12-10. Status: 2026-12-10; stage 1 checked again on 2026-12-17. By the levels of the <a href="https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md">research framework</a>, the choice test is a partial test pointing to level 3 (cooperation arises), and the PredPreyGrass screens test no level. Grades: <a href="/evidence-so-far#experiment-map">Experiment Map</a>.</div>

## Definition

Pair bonding here means a lasting tie between one male and one female in which the male gives food to the female or her children and fathers most of them. It is cooperation between the sexes, and in the accounts of human origins it is the step that makes fathers, and through them wider kin, recognisable (Lovejoy 2009; Chapais 2008; Gavrilets 2012).

The puzzle is the **male's dilemma** (Hawkes, Rogers and Charnov 1995). A male can spend his effort on competing for matings or on providing. If he provides and the female's children can be fathered by others, he pays for offspring that are not his, and males that only compete do better.

A result counts as **pair bonding** on this page only if all three of these hold:

1. **Males differ in what they give.** Some provide and some do not, or each male can give more or less. If every male gives by a fixed rule there is nothing to select.
2. **Giving is tied to fathering.** A male that provides fathers more children that grow up than a male that does not, because females end up with, or stay with, the males that provide.
3. **Against a control that cuts the tie.** The registered test compares the tested arm with an arm in which who fathers a child does not depend on who provided: pairs formed at random, or the father being whichever male is nearest.

Food that reaches mothers by a rule that every male follows, as in the fathers world described below, shows that provisioning helps children survive. By this definition it is not pair bonding.

### The Plan

Three stages were agreed at the start, each with a hard stop; stages 4 and 5 were added later (below):

1. **Rebuild a published model.** Check that the model of Gavrilets (2012) can be rebuilt from the paper and gives the published outcomes.
2. **A screen without training in PredPreyGrass.** In the continuous world with two sexes and dependent children, mix males that bring food home with males that keep it, and compare two rules for who fathers a child.
3. **Heritable traits.** Only if stage 2 passes: the kind of male and the mother's rule become heritable; learning is used only for movement.

Each step is pre-registered and reviewed before it is run, and its open choices are not tuned afterwards. One exception is marked below: the amendment of the engine check was written after its first data. Stages 3, 4 and 5 were designed after the stage before them (see below): stage 3 as planned, stages 4 (a male that stays near the mother) and 5 (a gentler way back) after stage 3's screen was stopped. Stage 5 was the last: the fathers line closed after it on 2026-12-10.

## The Stages at a Glance {/* #where-it-stands */}

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Stage</th><th>What is added or tested</th><th>Result</th><th>Met its own test</th></tr>
      </thead>
      <tbody>
        <tr><td style={{ textAlign: 'center' }}>1, part one</td><td>Engine check: the paper's simpler mate-provisioning model (its Figure S3), two settings, 12 runs</td><td>First check (4,000 generations) not met: runs that started low had not arrived. Amended check (20,000 generations, written after seeing those data): 12 of 12 runs in band, mean provisioning 0.84 and 0.56 against the paper's 0.84 and 0.57</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>Passed (amended)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>1, part two</td><td>Replication of the pair-bonding model (the paper's Figure 1), four settings, 10 seeds each</td><td>Three settings reproduced in 10 of 10 seeds. The fourth (groups of 16, shift to pair bonding) counted in 2 of 10: the shift was under way but far behind the paper at the same number of generations</td><td style={{ textAlign: 'center', backgroundColor: '#F8D7DA' }}>Not passed (not in full)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>1, part three</td><td>Our addition: the shift setting with groups of 8, with pairs formed at random</td><td>Faithfulness stayed low in 10 of 10 seeds (0.06 against 0.85) and provisioning was 0.44 lower (0.34 against 0.78). Repeated with the gene copies added instead of averaged (2026-12-17): the same test met again, 10 of 10 seeds</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>Passed</td></tr>
        <tr><td style={{ textAlign: 'center' }}>2</td><td>PredPreyGrass screen without training: providers and keepers mixed; the father is the nearest male, or the male who last fed her</td><td>Passed (2026-12-09), 300 episodes per arm. Children that grew up per provider against per keeper: 2.16 times (1.91 to 2.45) when the male who last fed her is the father, 1.68 times (1.51 to 1.87) when the nearest male is; the first lead is 1.28 times the second (1.18 to 1.40). Fixed rules, kinds not inherited</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>Passed</td></tr>
        <tr><td style={{ textAlign: 'center' }}>3</td><td>Heritable kind of male and mother's rule in PredPreyGrass</td><td>Its first part, a screen without heredity in which the male who fed her is the father only if he is within 100 units of her: stopped by a futility rule after 1,000 of 6,000 episodes (2026-12-09). The rule changed the father in 0.9% of conceptions (bar 2%). Its second part, the heritable traits, was not built</td><td style={{ textAlign: 'center', backgroundColor: '#F8D7DA' }}>Stopped (futility rule)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>4</td><td>PredPreyGrass screen without training: a male that stays near the mother of his dependent child; the father is the nearest male</td><td>Not passed (2026-12-09), 4,000 episodes. After a staying provider the same father recurred somewhat more often (by 0.056, bar 0.10), but a staying provider had 0.56 times (0.53 to 0.59) the children that grew up of a provider that did not stay</td><td style={{ textAlign: 'center', backgroundColor: '#F8D7DA' }}>Not passed</td></tr>
        <tr><td style={{ textAlign: 'center' }}>5</td><td>PredPreyGrass screen without training: stage 4's staying male, with a gentler way back (half speed) and, as a check, a way back that costs him no movement energy</td><td>Not met (2026-12-10), 2,000 episodes per arm on the same seeds. At half speed a staying provider had 0.54 times (0.50 to 0.58) the children that grew up of a provider that did not stay (bar 1.10); with a free way back 0.67 times. The fathers line in this module closes, as agreed in advance</td><td style={{ textAlign: 'center', backgroundColor: '#F8D7DA' }}>Not passed</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> The pair-bonding line. Stage 1 is an abstract model with groups, generations and genes, without space or food. Stage 2 is the first stage in the PredPreyGrass world.</figcaption>
</figure>

## Where It Ended

*Note, 2026-12-19.* By the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md), the rebuild's choice test (provisioning and faithfulness rose from near zero; with pairs formed at random faithfulness stayed near zero and provisioning reached only about a third) is a partial test that points to level 3 (cooperation arises): it had no neutral comparison and one setting, and whether providing was a dilemma was not measured. The PredPreyGrass screens used fixed rules and test no level. The grade of each entry is on the [Experiment Map](/evidence-so-far#experiment-map).

**What has been shown.** In a rebuild of Gavrilets' abstract model, the shift from fighting to providing appeared in the setting with groups of 8 where the paper shows it, did not appear in the two settings where the paper shows none, and came later than in the paper, a little with groups of 8 and much with groups of 16. In that rebuild, most males provided in the arm with the pairing preference and only the weakest in the arm with random pairs; this comparison was run at one setting, with gene copies averaged and with gene copies added. In a world with space, food and movement, the PredPreyGrass screen of stage 2 showed that providers father about twice as many children that grow up as keepers when a fixed rule ties fathering to feeding; that the tie arises, or that staying near the mother pays a male, was not shown (stages 3 to 5).

**Closing decision (2026-12-10).** Under the hard-coded rule of stages 4 and 5, at this mix of kinds and with frozen policies, staying went with about half as many children that grew up, at either speed. As agreed in advance, the fathers line in this PredPreyGrass module closes here: no further fixed rules, rewards or settings for fathers' giving or staying are proposed. This does not show that staying cannot pay in another form, in a world where children cost more, or under learned behaviour.

## The Model of Gavrilets (2012)

Groups of N males and N females. Each generation every male draws a fighting strength, which gives him a rank in his group. He divides his effort between providing for one female and fighting for matings. Two genes are inherited, with two copies each:

- a **provisioning gene**, used by males: one value between 0 and 1 for each rank a male can hold, the share of his effort that goes to providing at that rank;
- a **faithfulness gene**, used by females: one value between 0 and 1.

The paired male fathers a share of the female's offspring that rises with his provisioning and her faithfulness; the rest is divided among all males of the group by fighting strength and effort. Provisioning raises her number of offspring; faithfulness lowers it a little (the benefit of mating with several males). Pairs form with a preference: a faithful female and a providing male are more likely to end up together. Sons stay in their group, daughters move to a random group, and genes change by rare small mutations.

The paper's claim is that provisioning does not spread in simpler models under the conditions it takes as realistic, because the extra offspring can be fathered by others, and that it can spread once three things are added: males of unequal strength, faithfulness that can evolve, and the pairing preference. Weak males switch first.

The paper's main figure shows four runs. Its supplement shows 162, one for each of 54 settings at three group sizes, with those four among them. The shift came in all 54 runs with very unequal males, in 45 of 54 with moderately unequal males and in 14 of 54 with nearly equal males (three more were in between). The rebuild tested only the four settings of the main figure.

The paper came without code, so the model was rebuilt from the text and its supplement. Nine points the text leaves open (for example how one-to-one pairs are drawn) were fixed before any registered run and are listed in the module's README.

## Stage 1, Part One: The Engine Check {/* #step-1a-the-engine-check */}

Before the pair-bonding model, the rebuild was checked on the paper's simpler model without ranks, faithfulness or preference, for which the paper gives two outcomes and a formula.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Setting</th><th>Paper</th><th>Band</th><th>First check, generation 4,000: runs from a low start</th><th>First check: runs from a high start</th><th>Amended check, 20,000 generations: all six runs</th></tr>
      </thead>
      <tbody>
        <tr><td>Efficiency of provisioning 0.8</td><td style={{ textAlign: 'center' }}>0.84</td><td style={{ textAlign: 'center' }}>0.78-0.90</td><td>0.79, 0.83, 0.70</td><td>0.84, 0.84, 0.85</td><td>0.84 to 0.85</td></tr>
        <tr><td>Efficiency of provisioning 0.6</td><td style={{ textAlign: 'center' }}>0.57</td><td style={{ textAlign: 'center' }}>0.45-0.70</td><td>0.40, 0.31, 0.36</td><td>0.56, 0.57, 0.56</td><td>0.56</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 2:</strong> Mean provisioning effort in the engine check. Runs started with every male at 0.2 (low) or 0.8 (high). An arm was met with at least 5 of 6 runs in the band. The first check was not met for the second setting (3 of 6); the amended check was met for both (6 of 6).</figcaption>
</figure>

The first check was not met, and by the registered rule the pair-bonding runs were not started. The runs that began near the paper's value stayed on it; those that began low were still rising. The paper's own low start was lower (about 0.1, read from its figure) and passed 0.8 by about generation 1,500, where the rebuild needed 3,500 to 5,000. An amended check, with the same runs continued to 20,000 generations, was agreed and then met. Because the amendment was written after seeing the first data, this pass is weaker evidence than a first-time pass, and it covers where the model ends, not how fast it gets there. In the amended runs the second setting also showed the split the paper describes: gene values in two clusters, about 44% near 0 (fighters) and 56% near 1 (providers).

## Stage 1, Part Two: The Pair-Bonding Model {/* #step-1b-the-pair-bonding-model */}

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Arm</th><th>Setting</th><th>Paper (one run): provisioning, faithfulness</th><th>Here (mean of 10 seeds)</th><th>Seeds that count</th><th>Verdict</th></tr>
      </thead>
      <tbody>
        <tr><td style={{ textAlign: 'center' }}>A</td><td>Groups of 8, males nearly equal</td><td>0.01, 0.08: no shift</td><td>0.003, 0.13</td><td style={{ textAlign: 'center' }}>10 of 10</td><td>Met</td></tr>
        <tr><td style={{ textAlign: 'center' }}>B</td><td>Groups of 8, males very unequal</td><td>0.80, 0.85: shift</td><td>0.78, 0.85</td><td style={{ textAlign: 'center' }}>10 of 10</td><td>Met</td></tr>
        <tr><td style={{ textAlign: 'center' }}>C</td><td>Groups of 16, males nearly equal</td><td>0.01, 0.07: no shift</td><td>0.002, 0.09</td><td style={{ textAlign: 'center' }}>10 of 10</td><td>Met</td></tr>
        <tr><td style={{ textAlign: 'center' }}>D</td><td>Groups of 16, males very unequal</td><td>0.65, 0.70: shift</td><td>0.27, 0.49</td><td style={{ textAlign: 'center' }}>2 of 10</td><td>Not met (8 needed)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>E</td><td>Arm B with pairs formed at random (not in the paper)</td><td>–</td><td>0.34, 0.06</td><td style={{ textAlign: 'center' }}>faithfulness low in 10 of 10</td><td>Choice test met</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 3:</strong> The pair-bonding model, means over the last 10% of each run. Runs lasted as long as in the paper's figure (145,000 to 260,000 generations) and started with provisioning and faithfulness at 0. A seed counts for a shift if both means pass a threshold set before the runs, and for no shift if both stay below one.</figcaption>
</figure>

- **Replication: not met in full.** Arms A, B and C were reproduced in every seed, arm B to within 0.02 of the paper's values. Arm D counted in 2 of 10 seeds.
- **Rank pattern.** In arm B the weaker half of the ranks provided almost fully (0.99) and the top rank little (0.08 to 0.26), in all 10 seeds. The registered test also needed arm D and was therefore not met.
- **Looked at afterwards, not registered.** In arm D provisioning and faithfulness were still rising in all 10 seeds when the runs ended, and the ranks that had switched (none in two seeds, up to nine in one) were all among the ten weakest of the 16. The paper's own run was not finished either: two of its 16 ranks were still on their way up. Arm D was not run longer.
- **Slower than the paper (checked 2026-12-17 against the curves in its figures).** Faithfulness passed 0.25 at about generation 20,500 in the paper's run with groups of 8, and between 24,000 and 40,500 here. With groups of 16 it did so at about 26,500 in the paper; here nine of ten runs needed 54,500 to 141,000 and one never got there. The starting values are not the reason: in the paper's figure the traits also start at about 0.
- **Two possible reasons tested (2026-12-17, registered beforehand): neither met the criteria.** In the first, the two copies of a gene are added instead of averaged (the paper's text fits both); a mutation then has twice the effect. All four runs of the main figure were then reproduced in 10 of 10 seeds, also the one with groups of 16, but with groups of 8 the change came about twice as fast as in the paper (faithfulness passed 0.25 at 8,500 to 14,000 generations, against 20,500). In the second, groups with more sons fill more places; this hardly changed the pace. So the cause of the different pace is still not known. The verdict above stays, because the first change was made after the first result was known.

## Stage 1, Part Three: Without the Pairing Preference {/* #step-1c-without-the-pairing-preference */}

Arm E is arm B with pairs formed at random. The paper's analysis for small provisioning suggests that faithfulness then has nothing to gain. The registered expectation was that faithfulness would stay low and provisioning would be clearly lower than in arm B.

Both held: faithfulness 0.06 against 0.85, and mean provisioning 0.34 against 0.78. Looked at afterwards and not registered: the weakest ranks still switched to providing (the three weakest of eight in 7 of 10 seeds, only the two weakest in the other 3), and the five stronger ranks stayed at 0, where arm B has six ranks providing. The paired male fathered about 0.2 of his female's offspring, against about 0.9 in arm B.

**Repeated with added gene copies (2026-12-17, registered beforehand): met again.** With the two copies of a gene added instead of averaged, the change in arm B came about three times as fast as before (median time until faithfulness passed 0.25: 10,750 generations against 31,750). Faithfulness in arm E was 0.07 against 0.85, low in 10 of 10 seeds, and mean provisioning was 0.39 against 0.79. Three ranks provided at the end in nine seeds and four in one. So the result passes the same bars with both ways of combining the copies.

So in this rebuild weak males provide even without the preference, because fighting gains them almost nothing. The arm with the preference is the one in which faithfulness rose and provisioning reached most ranks. This is one setting (groups of 8, one value of each parameter), in a rebuild whose replication was not met in full.

## What Came Before in PredPreyGrass

Two earlier lines in PredPreyGrass looked at provisioning by males, without the tie between giving and fathering:

- **Sexual reproduction on the grid** (`predator_sexual_reproduction`). A male and a female mated whenever both had enough energy and stood close. Learned policies differed by sex under some reward settings, and with a learned gift action males asked to give more often when a needy mate was near and visible. Mating needed only energy and nearness, so a gift could not buy access to a mate; whether giving follows the mate's need was not shown (`predator_compound_provisioning`, Iterations 22-23).
- **The fathers world** (`aging_family_provisioning`, continuous space). With dependent children and mothers slowed while they carry a child, a fixed rule in which fathers bring surplus food to the mother made the world viable in 171 of 200 episodes against 109 without it, with 10.6 against 3.2 children growing up per episode. In one pair of training runs, food from fathers reached mothers under learned policies and all three registered tests were met; a second pair met them at an earlier checkpoint under an amended rule. In that world the father is the nearest fertile male at conception, and every male follows the same rule.

## Stage 2. The Screen in PredPreyGrass {/* #step-2-the-screen-in-predpreygrass */}

The fathers world, with two changes. Every male is a provider (he follows the bring-it-home rule) or a keeper (he never gives); the kind is not inherited. Two arms differ only in who the father of a child is: the nearest fertile male, or the male whose food the mother last received, if he is alive and fertile.

The measure is the number of children that grow up per male, by kind. The registered tests ask whether providers lead by at least a fifth when the male who fed her fathers her next child, and whether that lead is larger than under the nearest-male rule. 300 episodes per arm, no training, hard stop either way.

**Result (2026-12-09): passed.** All three registered tests held.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Measure</th><th>Father: the nearest male (comparison)</th><th>Father: the male who last fed her (tested)</th></tr>
      </thead>
      <tbody>
        <tr><td>Males that could be a father: providers, keepers</td><td style={{ textAlign: 'center' }}>1,169, 1,148</td><td style={{ textAlign: 'center' }}>1,130, 1,123</td></tr>
        <tr><td>Children that grew up: of providers, of keepers</td><td style={{ textAlign: 'center' }}>1,347, 787</td><td style={{ textAlign: 'center' }}>1,376, 634</td></tr>
        <tr><td>Provider lead: children per provider over children per keeper (95% interval)</td><td style={{ textAlign: 'center' }}>1.68 (1.51 to 1.87)</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>2.16 (1.91 to 2.45)</td></tr>
        <tr><td>Tested lead over comparison lead (95% interval)</td><td style={{ textAlign: 'center' }}></td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>1.28 (1.18 to 1.40)</td></tr>
        <tr><td>Conceptions per male: providers, keepers</td><td style={{ textAlign: 'center' }}>2.23, 1.97</td><td style={{ textAlign: 'center' }}>2.46, 1.63</td></tr>
        <tr><td>Share of children with a known fate that grew up: of providers, of keepers</td><td style={{ textAlign: 'center' }}>57%, 38%</td><td style={{ textAlign: 'center' }}>54%, 38%</td></tr>
        <tr><td>Children that grew up per episode</td><td style={{ textAlign: 'center' }}>7.11</td><td style={{ textAlign: 'center' }}>6.70</td></tr>
        <tr><td>Conceptions in which the father was not the nearest male</td><td style={{ textAlign: 'center' }}>0%</td><td style={{ textAlign: 'center' }}>10.9%</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 4:</strong> The stage 2 screen, summed over 300 episodes per arm with the same seeds. The registered tests: at least 100 children per kind and arm; a provider lead of at least 1.20 with its interval above 1 in the tested arm; and the interval of the ratio of the two leads above 1. Intervals are bootstrap intervals over episodes. The rows below the two ratios were reported and not tested.</figcaption>
</figure>

What the rows show beyond the tests, without having been tested:

- **Providers led under the nearest-male rule as well.** There the two kinds had a similar number of conceptions per male, and the lead went with the fate of the children: more of the providers' children grew up.
- **The larger lead in the tested arm coincided with a change in who fathered, not with more children growing up.** Providers had more conceptions and keepers fewer, the share of children that grew up stayed about the same for both kinds, and the total number of children that grew up was somewhat lower.

By the definition above the three conditions hold in this screen: males differ, providers father more children that grow up, and the comparison arm cuts the tie. They hold by construction of fixed rules. The kind of a male was drawn at random and not inherited, the rule made the male who fed her the father at any distance, and nobody chose, searched or returned by a policy. The screen therefore estimates how many more children that grow up a provider fathers per male than a keeper when this tie is imposed, in this world. It does not show that the tie arises.

Limits stated in advance, which still hold: the provider kind also hunts more and walks to the mother, so the part of the lead that comes from the food itself is not separated; the rule assigns a father and is not a behaviour, nobody has to find anybody; it decides the father of a female's next child, not her first, so it is not courtship; each child has one certain father, so the cost of providing is food and time and not offspring fathered by others, unlike in Gavrilets' model; and all males hunt equally well. Giving before a first child (courtship feeding) as a sign of later provisioning was not tested before the line closed.

## Stage 3. The Mother Has to Be Near Him (Stopped) {/* #step-3a-the-mother-has-to-be-near-him-stopped */}

Stage 3 was registered in two parts: first a screen without heredity, then heritable traits over many rounds of episodes, built only if the screen passed. In the screen the rule of stage 2 was made local: the male who last fed a mother fathers her next child only if he is within 100 units of her when she conceives. Half of the females, drawn at random, followed that rule (returners) and half took the nearest male, so that the two kinds of female could be compared within the same episodes.

A calculation from stage 2's numbers, made before the run, had already suggested that a mother's gain from the rule would be small (2 to 3%), and that providers lead without any rule of the mothers, since each child has one certain father.

The run was stopped after the first 1,000 of 6,000 episodes by a futility rule. That rule was added before the run, after a test on 20 other episodes, and was not part of the agreed text: stop if the rule changes the father in fewer than 2% of the returners' conceptions. It changed the father in 0.9% (69 of 7,796). In about a quarter of their conceptions a returner remembered a male who could be a father; in three quarters of those he was farther than 100 units away, and when he was near he was nearly always the nearest male anyway.

The registered tests were not applied. As a description of the 1,000 episodes: the two kinds of female raised about the same number of children (ratio 1.00, interval 0.94 to 1.07, so a difference of a few percent is not excluded), and providers led keepers by 1.71 on these new seeds, close to stage 2's 1.68.

What this suggests, without showing it: in this world nothing keeps a mother and the male who fed her together. The policies were trained without sexes or children, and a provider walks to her only while he carries food. A tie that requires nearness then has few occasions to act. The larger provider lead in stage 2 came with a rule that worked at any distance.

## Stage 4. A Male That Stays (Not Passed) {/* #step-4-a-male-that-stays-not-passed */}

After stage 3's screen the question became whether a male who stays near the mother of his child would be there when she conceives again. In stage 4 the special rule for the father was dropped: the father of every child is the nearest fertile male, as in the fathers world. Four kinds of male were mixed in the same episodes: they give or keep, and they stay or leave. Staying is a fixed rule: while a male has a living dependent child and is more than 100 units from the mother who carries his youngest one, he is steered back to her at top speed. 4,000 episodes, no training, kinds drawn at random and not inherited, hard stop either way.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Kind of male</th><th>Children that grew up, per male</th><th>Same father at her next conception</th><th>Share of steps with a child more than 100 units from her</th><th>Food handed over, per male</th><th>Mean age at death</th></tr>
      </thead>
      <tbody>
        <tr><td>Stays and gives</td><td style={{ textAlign: 'center' }}>0.63</td><td style={{ textAlign: 'center' }}>57%</td><td style={{ textAlign: 'center' }}>36%</td><td style={{ textAlign: 'center' }}>4.3</td><td style={{ textAlign: 'center' }}>5,194</td></tr>
        <tr><td>Leaves and gives</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>1.14</td><td style={{ textAlign: 'center' }}>52%</td><td style={{ textAlign: 'center' }}>86%</td><td style={{ textAlign: 'center' }}>13.4</td><td style={{ textAlign: 'center' }}>6,003</td></tr>
        <tr><td>Stays and keeps</td><td style={{ textAlign: 'center' }}>0.44</td><td style={{ textAlign: 'center' }}>52%</td><td style={{ textAlign: 'center' }}>36%</td><td style={{ textAlign: 'center' }}>0</td><td style={{ textAlign: 'center' }}>5,324</td></tr>
        <tr><td>Leaves and keeps</td><td style={{ textAlign: 'center' }}>0.61</td><td style={{ textAlign: 'center' }}>41%</td><td style={{ textAlign: 'center' }}>95%</td><td style={{ textAlign: 'center' }}>0</td><td style={{ textAlign: 'center' }}>5,993</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 5:</strong> The stage 4 screen, summed over 4,000 episodes (about 6,100 males of each kind). The registered tests asked that after a male who stays and gives the same father recur at least 0.10 more often than after one who leaves and gives (0.056, interval 0.039 to 0.072: not met), and that he have at least 1.10 times the children that grew up of that male (0.56: not met) and 1.20 times those of each kind of keeper (1.04: not met; 1.45 would have met its bar; so this test was not met). The last three columns were reported and not tested.</figcaption>
</figure>

What the rows show beyond the tests, without having been tested:

- **Staying went with fewer children that grew up, for givers and keepers alike.** Males that stayed had a lower mean age at death and ate less per step, and those that gave handed over about a third as much food per male. Two possible reasons, not separated: the rule sends him back at top speed, which may cost energy, and he hunts where she hunts.
- **Where the pair were still together, the same father recurred more often in the cases where the earlier father had stayed** (82% against 57% when he was alive and fertile and she carried his youngest child). But more of the males who stayed were dead or past fertility by her next conception.
- **Giving went with more children that grew up** among males that stayed (1.45 times) and among males that left (1.86 times, close to stage 2's 1.68).

So this hard-coded staying rule did not meet the registered tests, and at this mix of kinds the males it held near the mother had fewer children that grew up than those that left. Another way of staying, for example one that does not run at top speed or keeps hunting on the way, was not tested.

## Stage 5. A Gentler Way Back (Not Passed) {/* #step-5-a-gentler-way-back-not-met */}

Stage 4 left open whether the rush back to her was what cost a staying male. Stage 5 played stage 4's world again with three versions of staying, on the same 2,000 seeds each: stage 4's rule (back at top speed), a gentler rule (back at half speed), and, as a check rather than a behaviour, the top-speed rule with the way back free of movement energy. Halving the speed saves no energy on the same path (a distance costs the same at any speed), so the check was added to take that cost away directly. Also agreed in advance: if staying at half speed did not pay a male in his own children that grew up, the fathers line in this module would close.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Way back</th><th>Children that grew up, staying provider against leaving provider</th><th>Children that grew up per male: stays and gives / leaves and gives</th><th>Share of steps with a child more than 100 units from her (staying provider)</th></tr>
      </thead>
      <tbody>
        <tr><td>Top speed (stage 4's rule)</td><td style={{ textAlign: 'center' }}>0.57 (0.53 to 0.61)</td><td style={{ textAlign: 'center' }}>0.64 / 1.12</td><td style={{ textAlign: 'center' }}>36%</td></tr>
        <tr><td>Half speed</td><td style={{ textAlign: 'center' }}>0.54 (0.50 to 0.58)</td><td style={{ textAlign: 'center' }}>0.61 / 1.13</td><td style={{ textAlign: 'center' }}>58%</td></tr>
        <tr><td>Top speed, no movement cost (check)</td><td style={{ textAlign: 'center' }}>0.67 (0.63 to 0.72)</td><td style={{ textAlign: 'center' }}>0.69 / 1.03</td><td style={{ textAlign: 'center' }}>36%</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 6:</strong> The stage 5 screen, 2,000 episodes per row on the same seeds, intervals 95% paired bootstrap. The registered tests asked that the free way back and the half-speed way back each raise the first column by at least a fifth against stage 4's rule (1.18, interval 1.08 to 1.29, and 0.94: both not met), and that at half speed a staying provider have at least 1.10 times the children of a leaving one (0.54: not met). The last two columns were reported and not tested.</figcaption>
</figure>

- **The gentler way back did not help.** At half speed a staying male was far from her for more of his time and paid about the same movement energy, spread over more steps.
- **The free way back helped somewhat, below the bar.** Part of that change came from males that left doing a little worse when staying males paid nothing for the way back (they share the world), and a staying provider was still about a third behind one that left. Which other cost of staying matters most (time steered instead of hunting, hunting where she hunts) is not separated.

## What Was Not Shown {/* #what-is-not-shown-yet */}

- **Pair bonding that arises in an ecology.** In PredPreyGrass the tie between feeding and fathering has only been imposed by a fixed rule (stage 2). Whether it evolves or is learned and whether providers spread from being rare were not tested before the fathers line closed. With nearness required the rule hardly acted (stage 3), and in screens where a fixed rule held a male near the mother, he had fewer children that grew up, also when the way back was slower or free of movement cost (stages 4 and 5).
- **The paper's speed and its larger groups.** The shift in groups of 16 was not completed within the paper's number of generations, and the rebuild was slower than the paper throughout.
- **How far the choice result reaches.** It was run at one setting.
- **Courtship.** Whether what a male gives before any child can tell a female that he will provide later has not been modelled here. Published models of that idea exist (Wachtmeister and Enquist 1999; Sozou and Seymour 2005; McNamara et al. 2009).
- **Other routes.** Pair bonds may also come from males guarding mates when females are scarce (Schacht and Bell 2016), or from foods that make male and female work complementary (Alger et al. 2020). Neither is tested here.

Full pre-registrations, results and reviews: stage 1 [README](https://github.com/doesburg11/EvolvedCooperation/tree/main/pair_bonding/gavrilets2012) and [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/pair_bonding/gavrilets2012/RESULTS.md); stages 2 to 5 and the fathers world: sections 15, 17, 18 and 22 and sections 11 to 14 of [RESULTS](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/non_evolutionary/continuous_space/aging_family_provisioning/RESULTS.md).

## References

- Alger, I., Hooper, P. L., Cox, D., Stieglitz, J., & Kaplan, H. S. (2020). Paternal provisioning results from ecological change. *Proceedings of the National Academy of Sciences*, 117(20), 10746-10754.
- Chapais, B. (2008). *Primeval Kinship: How Pair-Bonding Gave Birth to Human Society*. Harvard University Press.
- Gavrilets, S. (2012). Human origins and the transition from promiscuity to pair-bonding. *Proceedings of the National Academy of Sciences*, 109(25), 9923-9928.
- Hawkes, K., Rogers, A. R., & Charnov, E. L. (1995). The male's dilemma: increased offspring production is more paternity to steal. *Evolutionary Ecology*, 9, 662-677.
- Lovejoy, C. O. (2009). Reexamining human origins in light of *Ardipithecus ramidus*. *Science*, 326(5949), 74e1-74e8.
- McNamara, J. M., Fromhage, L., Barta, Z., & Houston, A. I. (2009). The optimal coyness game. *Proceedings of the Royal Society B*, 276(1658), 953-960.
- Schacht, R., & Bell, A. V. (2016). The evolution of monogamy in response to partner scarcity. *Scientific Reports*, 6, 32472.
- Sozou, P. D., & Seymour, R. M. (2005). Costly but worthless gifts facilitate courtship. *Proceedings of the Royal Society B*, 272(1575), 1877-1884.
- Wachtmeister, C.-A., & Enquist, M. (1999). The evolution of female coyness: trading time for information. *Ethology*, 105(11), 983-992.
