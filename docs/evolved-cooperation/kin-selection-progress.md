---
id: kin-selection-progress
title: "Kin Selection: Definition and Progress"
description: "What this site counts as kin selection, and a step-by-step record of how far the experiments came towards establishing it in a full ecological setting; both kin lines are closed."
sidebar_label: "Kin Selection: Definition and Progress"
sidebar_position: 5.1
slug: /evolved-cooperation/kin-selection-progress
---

<div className="site-box">This page states what this site counts as kin selection and tracks, step by step, how far the experiments have come towards establishing it in a full ecological setting. The kin selection ladder is described below; the other experiments are on their own pages: the <a href="/evolved-cooperation/kin-selection">Moran kin-selection model</a> (with the ethnocentrism model), the ecological kin model, and the <a href="/evolved-cooperation/network-reciprocity#ecological-counterpart">ecological network model</a>. By the levels of the <a href="https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md">research framework</a>, no step reaches a level: steps 2 to 5, with costly help, met their own tests and are partial tests pointing to level 3 (cooperation arises); step 1, without a net cost to the helper, is a warm-up, and whether help lasts against invaders was not tested. Both kin lines are closed: the EvolvedCooperation kin ladder stopped at its agreed hard stop on 2026-11-26, after its last two rungs in the island model met, and the PredPreyGrass kin line was closed on 2026-12-16, goal not reached (no help gene was built). Goals A and B, help with full ecology including movement, were not reached. Grades: <a href="/evidence-so-far#experiment-map">Experiment Map</a>.</div>

## Definition

**The definition used on this site.** In the broad sense used here, kin selection means: *a helping trait spreads because its benefits go to individuals related to the helper by common descent, the helper's own offspring included, even though helping costs the helper some of its own survival or reproduction.* This is deliberately broad. In standard inclusive-fitness terms, benefits to one's own offspring count as *direct* fitness and benefits to other relatives as *indirect* fitness; this site groups both under one label and always says which one a result belongs to. A result counts as kin selection here only if all three of these hold:

1. **A real cost.** Counting any share of the benefit that comes back to the helper itself, helping leaves the helper with less survival or reproduction of its own than not helping. Helping that pays for itself (weak altruism, the case in the [Moran kin-selection runs](/evolved-cooperation/kin-selection#later-tests-self-benefit-and-speed)) does not count.
2. **The benefit goes to relatives by descent.** The recipients are the helper's offspring or other relatives by common descent, not the helper itself and not unrelated individuals who happen to be nearby. In these models inheritance is clonal, so offspring carry the parent's helping trait apart from mutation.
3. **Spread from rare, against a control.** Helping rises from a rare start to an endpoint set in advance, and a comparison registered in advance shows that it does not when the benefit no longer goes to relatives (or their relatedness is removed). Where that comparison changes several things at once, the result is reported as *consistent with* kin selection, not as proof that relatedness alone caused it.

These are the ingredients of a test of Hamilton's rule, $rB > C$: the relatedness-weighted benefit $rB$ exceeds the helper's net cost $C$. The broad definition has two sub-cases, and every result on this site says which one it belongs to:

- **Kin selection through parental care:** the recipients are the helper's own offspring.
- **Kin selection among non-offspring relatives:** the recipients are siblings, cousins or neighbours who share descent. This is the classic indirect-fitness case at the centre of Hamilton's theory. Much of the literature (for example West, Griffin and Gardner 2007) keeps the name "kin selection" for this sub-case alone and treats care for one's own offspring as direct fitness. This site uses the broad definition.

**The goal (not reached when the lines closed; the last, in PredPreyGrass, on 2026-12-16).** To establish kin selection, in this broad sense, in an **ecological setting**: individuals with energy reserves, a limited renewable food supply, death by starvation, births that need resources and go into free space, and individuals that move in search of food, so that population size and empty space follow resources rather than a fixed replacement rule.

## The Ladder at a Glance

Each row is one step. The rows are grouped by how the population is regulated: in the first block, a Moran-style replacement rule keeps the population size fixed (every death is refilled at once by a neighbour's offspring, so the grid stays full); in the second, population size is not fixed and follows births, deaths and resources, as the goal requires. The Yes/No columns show which elements its model contains, and the last two columns say whether the step met its own registered test and where the experiment is. Yes/No = the element is in the model or not; Passed = met its registered test, Not passed = not met, Not run = not reached when the line closed.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr>
          <th rowSpan={2}>Step</th>
          <th rowSpan={2}>Population size</th>
          <th colSpan={3}>The help</th>
          <th colSpan={4}>Ecology</th>
          <th rowSpan={2}>Met its own test</th>
          <th rowSpan={2}>Experiment</th>
        </tr>
        <tr>
          <th>Costly to the helper</th>
          <th>To own offspring</th>
          <th>To other relatives</th>
          <th>Energy budget</th>
          <th>Limited food</th>
          <th>Births need free space</th>
          <th>Agents move</th>
        </tr>
      </thead>
      <tbody>
        <tr><td colSpan={11} style={{ backgroundColor: '#EAF2FB' }}><strong>Fixed population size (replacement rule, or fixed breeder slots)</strong></td></tr>
        <tr><td style={{ textAlign: 'center' }}>1</td><td style={{ textAlign: 'center' }}>Fixed</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>Passed</td><td><a href="/evolved-cooperation/kin-selection#later-tests-self-benefit-and-speed">Moran kin selection</a> (warm-up)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>2</td><td style={{ textAlign: 'center' }}>Fixed</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>Passed</td><td><a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/RESULTS.md">Ladder K0</a></td></tr>
        <tr><td style={{ textAlign: 'center' }}>Ref.</td><td style={{ textAlign: 'center' }}>Fixed (<em>n</em> breeders per patch, refilled each generation)</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Partly (patch-wide benefit)</td><td style={{ textAlign: 'center' }}>Yes (patch-mates)</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>Partly (one dispersal step after birth)</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>Passed</td><td><a href="#external-check-kanwal-and-gardner-2022">Kanwal and Gardner (2022)</a> (external check and test; consistent with)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>3</td><td style={{ textAlign: 'center' }}>Fixed</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>Passed</td><td><a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/RESULTS.md">Ladder K1</a></td></tr>
        <tr><td style={{ textAlign: 'center' }}>4</td><td style={{ textAlign: 'center' }}>Fixed</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>Passed</td><td><a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/RESULTS.md">Ladder R1-R4</a></td></tr>
        <tr><td style={{ textAlign: 'center' }}>5 (first attempts)</td><td style={{ textAlign: 'center' }}>Fixed</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Tried (grid stayed almost full)</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center', backgroundColor: '#F8D7DA' }}>Not passed</td><td><a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/RESULTS.md">Ladder R5a-R7b</a></td></tr>
        <tr><td colSpan={11} style={{ backgroundColor: '#EAF2FB' }}><strong>Ecological: population size not fixed</strong></td></tr>
        <tr><td style={{ textAlign: 'center' }}>5 (R8)</td><td style={{ textAlign: 'center' }}>Not fixed (births into free sites)</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center', backgroundColor: '#F8D7DA' }}>Not passed</td><td><a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/RESULTS.md">Ladder R8</a></td></tr>
        <tr><td style={{ textAlign: 'center' }}>5 (restart, no energy)</td><td style={{ textAlign: 'center' }}>Not fixed (births into free sites)</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center', backgroundColor: '#F8D7DA' }}>Not passed</td><td><a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/RESULTS.md">Step-5 restart</a> (2026-11-24)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>5 (empty-site islands)</td><td style={{ textAlign: 'center' }}>Not fixed (births into empty sites of 10-site patches)</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Partly (own offspring not excluded; about 4% of gifts)</td><td style={{ textAlign: 'center' }}>Yes (patch-mates)</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Partly (offspring leave patches more than half full)</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>Passed</td><td><a href="#step-5-in-empty-site-islands-2026-11-25">Alizon and Taylor (2008) port</a> (2026-11-25; consistent with)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>5 (islands, own offspring excluded)</td><td style={{ textAlign: 'center' }}>Not fixed (births into empty sites of 10-site patches)</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No (own offspring excluded)</td><td style={{ textAlign: 'center' }}>Yes (patch-mates other than own offspring)</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Partly (offspring leave patches more than half full)</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>Passed</td><td><a href="#step-5-among-non-offspring-relatives-2026-11-26">Alizon and Taylor (2008) port</a> (2026-11-26; consistent with)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>5 (islands, help to own offspring)</td><td style={{ textAlign: 'center' }}>Not fixed (births into empty sites of 10-site patches)</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes (own offspring at home, after they settle)</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Partly (offspring leave patches more than half full)</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>Passed</td><td><a href="#step-5-through-parental-care-2026-11-26">Alizon and Taylor (2008) port</a> (2026-11-26; consistent with)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>Ref.</td><td style={{ textAlign: 'center' }}>Not fixed (empty sites compete in the local lottery)</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Partly (help goes to the four neighbours)</td><td style={{ textAlign: 'center' }}>Probably (neighbours; not tracked)</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center', backgroundColor: '#F8D7DA' }}>Not passed</td><td><a href="/evolved-cooperation/spatial-altruism">Mitteldorf and Wilson (2000)</a> model, tested 2026-11-25 (<a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/spatial_altruism/RESULTS_KIN_TEST.md">not met</a>)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>Ref.</td><td style={{ textAlign: 'center' }}>Not fixed (follows prey; population cap)</td><td style={{ textAlign: 'center' }}>Partly (costs energy, but about no births)</td><td style={{ textAlign: 'center' }}>Yes (children)</td><td style={{ textAlign: 'center' }}>Yes (parents; most helps)</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No (continuous space, no sites)</td><td style={{ textAlign: 'center' }}>Yes (frozen learned policies)</td><td style={{ textAlign: 'center', backgroundColor: '#F8D7DA' }}>Not passed</td><td><a href="#predpreygrass-help-to-parents-and-children-2026-12-04">PredPreyGrass kin module</a> (2026-12-04; start not rare, cost about free)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>6 <strong>Goal A</strong></td><td style={{ textAlign: 'center' }}>Not fixed (follows food)</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center', backgroundColor: '#EEEEEE' }}>Not run</td><td>Not reached; not built (Taylor-Davies et al. 2024 replication stopped before any test, 2026-11-25; PredPreyGrass kin line closed 2026-12-16 before a help gene was built)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>7</td><td style={{ textAlign: 'center' }}>Not fixed (cap 320)</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center', backgroundColor: '#F8D7DA' }}>Not passed</td><td><a href="https://github.com/doesburg11/EvolvedCooperation/tree/main/ecological_models/nowak_mechanisms/kin_selection">Ecological kin model</a> (inconclusive)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>8</td><td style={{ textAlign: 'center' }}>Not fixed (cap 400)</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Probably (not measured)</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>Partly (one jump at maturity)</td><td style={{ textAlign: 'center', backgroundColor: '#F8D7DA' }}>Not passed</td><td><a href="/evolved-cooperation/network-reciprocity#ecological-counterpart">Ecological network model</a> (not a kin test)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>9 <strong>Goal B</strong></td><td style={{ textAlign: 'center' }}>Not fixed (follows food)</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>No</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center' }}>Yes</td><td style={{ textAlign: 'center', backgroundColor: '#EEEEEE' }}>Not run</td><td>Not reached; not built (both kin lines closed: ladder 2026-11-26, PredPreyGrass 2026-12-16)</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> Steps towards kin selection, as defined above, in an ecological setting. Steps 1 to 4 have a fixed population size. Goal A: care for own offspring with full ecology, including movement; goal B: help to other relatives with full ecology, including movement. All results hold only at the settings tested.</figcaption>
</figure>

**Notes to Display 1.** In the second block, step 5 met its registered criteria on 2026-11-25 in a ported published model (empty-site islands, Alizon and Taylor 2008), for costly help to patch-mates with own offspring not excluded, read as consistent with kin selection (see The Ladder in Detail); on 2026-11-26 it was also met in the same model for help among non-offspring relatives, with the helper's own offspring excluded, and for help to own offspring after they settle (kin selection through parental care, not care of dependent young; both consistent with kin selection); every earlier second-block attempt failed. Step 5 is split into its first attempts, which kept the replacement rule, its R8 attempt, which dropped it, and a restart on the step-3 base without energy (2026-11-24): there, care for own offspring at b/c 6 was still rising at the end of the runs but reached the endpoint in only 4 of 20 (a fixed-occupancy version of the same rule did no better, 2 of 20); at higher benefit it spread, but the empty space then largely disappeared.

The rows marked Ref. are not steps but published models placed against the definition. In the first block, Kanwal and Gardner (2022, see below): in a pre-registered test (2026-11-26), costly help to patch-mates rose from no helping to above Taylor's cancellation value in 10 of 10 runs at each of two settings and stayed near the predicted mutation-only floor (<em>A</em> about 0.11) when juveniles were shuffled across patches (0 of 10); the shuffle also changes dispersal evolution and competition, so the row is marked Passed and read as consistent with kin selection among non-offspring relatives, with a fixed population size. In the second block, Mitteldorf and Wilson (2000): tested against the definition on 2026-11-25 and not met (see The Ladder in Detail), so it is marked Not passed. The PredPreyGrass row (2026-12-04) has the goal's ecology and movement, and helping to parents and children ended above neutral and global-recipient controls, but it does not meet the definition: helping started at 0.5, not rare, and the help cost the helper about no births (see below), so it is marked Not passed.

Steps 7 and 8 cap the population with density-dependent mortality, not a replacement rule. Step 7 also included care for own young (household juveniles). Step 8 was built as a network-reciprocity test: help goes to everyone nearby, relatedness was not tracked, and its rise was too small to count (mean trait +0.013 over 500 steps, 5 seeds).

## Where It Ended

*Note, 2026-12-19.* In most steps helping rose from a low start in the whole population, not from a few rare helpers. By the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md), the achieved steps are therefore partial tests that point to level 3 (cooperation arises): the framework asks that rare helpers' lineages outgrow neutral markers introduced the same way. No step tested whether helping lasts against invading non-helpers (level 2). The grade of each entry is on the [Experiment Map](/evidence-so-far#experiment-map).

The transition from the first block to the second succeeded in a ported published model with empty-site islands, three times: help to patch-mates (2026-11-25), help among non-offspring relatives with own offspring excluded, and help to own offspring after they settle (both 2026-11-26; see The Ladder in Detail); every attempt built on the site's own lattice failed. A restart of step 5 on the step-3 base, without energy (2026-11-24), also missed its endpoint and reached its agreed hard stop, which closes the route of rebuilding the Moran model step by step.

An attempt to replicate a published model that already has goal A's ecology, Taylor-Davies et al. (2024), in which parents evolve to feed their own infants on a grid with energy, regrowing food, births into free tiles and movement, stopped before any test (2026-11-25): with the authors' public code, neither the settings stated in the paper (4 of 24 populations survived 10,000 steps) nor the code's default settings (3 of 24) kept populations alive, while the paper reports surviving populations in all its runs. The settings the authors actually used could not be recovered, so their feeding results were not tested here.

On the lattice, step 5 failed once births needed free space; a theory screen of Alizon and Taylor (2008) suggests a possible reason: births there were limited by free space next to the parent rather than by fecundity, which resembles the case in which their analysis says extra fecundity mostly competes with relatives (a hypothesis, not tested).

The ladder paused there on 2026-11-26, as agreed in advance, after its two last rungs in the island model both met; energy, limited food, starvation and movement have not been added to that model. A restart in PredPreyGrass with costly help by fertile adults (2026-12-15) stopped before a help gene was built, and the line was closed on 2026-12-16, goal not reached ([account](#predpreygrass-costly-help-by-fertile-adults-by-place-2026-12-15-to-2026-12-16)).

## The Ladder in Detail

The [Moran kin-selection model](/evolved-cooperation/kin-selection) is a full grid where every site is refilled each step by a neighbour's offspring. An earlier [ecological kin-selection model](https://github.com/doesburg11/EvolvedCooperation/tree/main/ecological_models/nowak_mechanisms/kin_selection) (sexual reproduction, households, care for juveniles) let helping rise from rare in some runs (2 of 5 in its proof suite), also when relatedness cues were shuffled. But its controls did not separate that spread from population survival: populations persisted with helper care, while no tested survival floor (up to 0.4) kept populations without helpers alive. So it is not an established kin-selection result. In a follow-up, learned instead of inherited helping gave no detectable persistence benefit over a small constant care effort. A separate line of work, the [kin selection ladder](https://github.com/doesburg11/EvolvedCooperation/tree/main/ecological_models/nowak_mechanisms/kin_selection/ladder), asked whether kin selection survives as the model becomes more like a real ecology. Starting from the Moran model, it added one ingredient at a time (each pre-registered, with at most two attempts and its own control), and required helping to spread from rare at every step.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered">
      <colgroup>
        <col style={{ width: '28%' }} />
        <col style={{ width: '72%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Stage</th>
          <th>What happened</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Moran level, costly help</td>
          <td>Helping spread only when the helper got part of its own benefit back. Help with a real net cost to the helper failed in every arm (0/20 runs).</td>
        </tr>
        <tr>
          <td>Overlapping generations, costly help to neighbours</td>
          <td style={{ backgroundColor: '#D6E4F5' }}>At benefit-to-cost ratios of 12 and 24, costly help spread in 20/20 runs when offspring settled locally (not at 3 or 6); at 12 it spread in 0/20 under the global-competitor control, where the parent for each vacancy was drawn from five random sites anywhere on the grid. This is consistent with kin selection through viscosity (relatives stay close, so help reaches relatives), but the test does not separate it from network reciprocity, which also works through helpers clustering with helpers, and the control changes several things at once.</td>
        </tr>
        <tr>
          <td>Care for own offspring, then survival, ages, energy, birth costs, starvation and limited food</td>
          <td style={{ backgroundColor: '#D6E4F5' }}>Care for one's own young spread at every step (18 to 20 of 20 runs at a benefit-to-cost ratio of 6, against 0/20 for the same help to neighbours, or to young neighbours from the ages step on); at the survival step only in the second registered version, after 0/20 when care acted on survival alone. It also spread when offspring settled anywhere on the grid, so this site counts it as kin selection through parental care (see <a href="/evolved-cooperation/kin-selection-progress">Kin Selection: Definition and Progress</a>), not kin selection among non-offspring relatives; it did not depend on relatives living close together, and the comparison does not isolate parentage alone.</td>
        </tr>
        <tr>
          <td>Empty space</td>
          <td style={{ backgroundColor: '#F8D7DA' }}>Not reached. Several attempts left the grid almost full, and one breeding-age setting could not sustain a population. When parents gave birth into nearby free sites, a screen with fixed traits showed substantial empty space in one of two versions (77% of sites occupied without care, 95% with care), but in that version's 20-run test the grid was about 99% occupied again. In both versions care for own young settled near a third of its maximum with local births and the main test missed the endpoint (one higher-benefit arm reached it in 4/20 runs).</td>
        </tr>
        <tr>
          <td>Empty space, restart on the parental-care base without energy (2026-11-24)</td>
          <td style={{ backgroundColor: '#F8D7DA' }}>Not met. Births went into free neighbouring sites, deaths were independent of helping, and there was no energy. Care for own young at a benefit-to-cost ratio of 6 was still rising when the runs ended (mean 0.47 at update 6,000) but reached the endpoint in only 4/20 runs; a version of the same birth rule with the grid kept full did no better (2/20), so free space was not identified as the blocker. At ratios of 12 and 24 care spread (18/20 and 20/20), but the empty space then largely disappeared. Both registered attempts were used, so this route is closed.</td>
        </tr>
        <tr>
          <td>Empty space in empty-site islands, a port of Alizon and Taylor (2008) (2026-11-25/26)</td>
          <td style={{ backgroundColor: '#D6E4F5' }}>Met three times, each against a control that delivers the gift outside the helper's own patch (shared with everyone in the first test, pooled to other patches of the same size in the two follow-ups): help to patch-mates (benefit-to-cost 14; 20/20 runs, control 0/20), help to patch-mates other than own offspring (28; 20/20, control 0/20) and help to own offspring after they settle (14; 20/20, control 0/20; not care of dependent young). Each read as consistent with kin selection, since the controls also change what a patch's gifts do for itself and how gifts are distributed; no energy, limited food, starvation or movement. The ladder paused there, as agreed (sections below).</td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 2:</strong> The kin selection ladder, from the Moran model toward an ecological model (20 seeds per arm; a run meets the endpoint when final mean helping ≥ 0.60). Details and all numbers are in the module's <a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/RESULTS.md">RESULTS.md</a>.</figcaption>
</figure>

**What the ladder adds.** In the lattice steps, kin selection among non-offspring relatives, with a real cost to the helper, appeared outside the simplest model in one step only, at the higher benefit-to-cost ratios tested (12 and 24), and only while offspring stayed near their parents. Kin selection through parental care was more robust across those variants, but in these tests it did not require offspring to stay near their parents. One late result points in an unexpected direction. Once births went into free sites, in one of the two versions of that step (a free endowment for the newborn) care for own young spread much further when offspring dispersed across the whole grid (to near-maximum in 20/20 runs) than when they stayed local (mean 0.35, 0/20). In the other version (the parent's energy split with the newborn) care stayed low either way (0.31 grid-wide, 0.36 local). That pattern is consistent with kin competition (relatives competing with each other for the same nearby space, which in theory can cancel the benefit of helping them; Taylor 1992), but it was not tested directly. A follow-up measurement on the same runs (diagnostic DR8, exploratory) looked at the neighbourhoods of would-be parents. With local births, about two thirds of breeding opportunities found no free neighbouring site, for strong and weak helpers alike (strong helpers were blocked only 0.6 percentage points more often), and a parent's own offspring made up about 12% of its neighbours in both groups. With grid-wide dispersal, none of the measured opportunities was blocked. So, locally, space was often short for strong and weak helpers alike, not specifically around helpers; the idea that helpers' own young fill the space around them is not supported in size. Why care spread further under grid-wide dispersal remains open. In the empty-site island model that followed (2026-11-25/26), both sub-cases met step 5: help among non-offspring relatives at a benefit-to-cost ratio of 28 and help to own offspring after they settle at 14 (sections below).

**Mitteldorf and Wilson (2000): the empty-site model the ladder planned to use.** The ladder's original plan named this model, which the site replicates as [Spatial Altruism](/evolved-cooperation/spatial-altruism), as its template for a variable population with empty sites, and as a fallback base; neither use happened, because the later empty-space attempts (R5a to R8 and the 2026-11-24 restart) were built on the site's own engine. The harsh demo setting on its site page (not a setting from the paper) looked like the closest result the site had to what step 5 is missing. Each altruist pays a cost and shares a benefit with the five sites of its neighbourhood, itself included; at the settings of the page's main run (benefit 0.468, cost 0.156, so a benefit-to-cost ratio of 3) its own share, 0.094, is below its cost, so this is costly help in the sense of the definition, not weak altruism. Empty sites compete in the local birth lottery (`harshness` 0.96, `disease` 0.213), and in that run altruists, after losing ground early, became the majority of the remaining occupied sites (from 37.5% at step 25 to 59.4% at step 100); with either `harshness` or `disease` set to 0, altruists were extinct by step 200. It does not count as a step: it is one seeded run that starts with 39% altruists rather than rare, relatedness is not tracked, there is no control that removes it, and the occupied population shrinks as the empty space spreads. A separate culling sweep on the same page (5 runs per setting) found regions where altruists and selfish individuals coexist, but was not designed as a test of this definition. It was therefore tested against the definition on 2026-11-25, with a pre-registered design ([results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/spatial_altruism/RESULTS_KIN_TEST.md)). A screen first ran all-altruist and all-selfish populations on their own: at the setting of the page's main run (harshness 0.96, disease 0.213; a site demo setting, not taken from the paper, which tested harshness 0.8 to 0.95 at settings where all-selfish populations persist) all 10 all-selfish populations went extinct, so there altruism can win simply by being the only kind of population that survives; the test ran at 0.9, the closest setting where both kinds persist. There, costly help starting rare (5% of sites, scattered) reached the endpoint (altruists at least 60% of the occupied sites) in 0 of 50 runs, and altruists were essentially gone in 49 of them, although empty space was present throughout and occupied neighbours were strongly clustered by descent. Help that pays for itself (benefit 1.0) spread in all 50 runs at the same setting. This does not contradict the paper: the tested benefit (0.468) was below the stalemate benefit the paper's Table 2 implies for that cost (roughly 0.59, interpolated, at disease 0.2), and the test also differs from the paper's runs in disease (0.213) and in its rare start. At the demo setting, from a rare start, 42 of 50 populations went extinct and the 8 survivors were entirely altruist. So in this model costly help did not spread from rare where selfish populations can persist; the row is marked Not passed. These results hold for this model and these settings (two fixed types, no mutation, 1,000 steps).

### Step 5 in Empty-Site Islands (2026-11-25)

A theory screen of [Alizon and Taylor (2008)](https://doi.org/10.1111/j.1558-5646.2008.00369.x) ([note](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/theory/THEORY_SCREEN_ALIZON_TAYLOR.md)) re-derived their model's main figure from the paper's appendix and pointed to a condition the lattice attempts did not meet. In their model, patches of 10 sites hold breeders or empty sites, deaths do not depend on the trait, and every offspring competes for the empty sites, so a patch with more fecund breeders fills its gaps faster; there, a fecundity gift to patch-mates carries almost no kin-competition cost. On the lattice, an offspring could only take a free site next to its parent, and in the step-5 restart (a descriptive measure) 39% of individuals had no free neighbour at 86% occupancy, so births were limited by space rather than fecundity. That resembles the case in which the authors say extra fecundity given to one breeder mostly lowers the chances of the others; whether it caused the lattice failures was not tested. The paper's population rule was then ported as an individual-based model and tested with a pre-registered design ([pre-registration](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/STEP5_EMPTY_SITES.md), [results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/RESULTS.md)). A first stage checked the port against the theory without helping: patch-type distribution, occupancy (0.534 against 0.535) and patch relatedness (0.146 to 0.148 against 0.147) all matched.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Arm (20 runs each)</th><th>Helping goes to</th><th>Reached helping ≥ 0.60</th><th>Mean final helping</th><th>Against the neutral arm, seed by seed</th></tr>
      </thead>
      <tbody>
        <tr><td>Neutral (no benefit, no cost)</td><td>–</td><td style={{ textAlign: 'center' }}>8/20</td><td style={{ textAlign: 'center' }}>0.53</td><td>–</td></tr>
        <tr><td><strong>Test (benefit-to-cost 14)</strong></td><td>patch-mates</td><td style={{ textAlign: 'center' }}><strong>20/20</strong></td><td style={{ textAlign: 'center' }}><strong>0.82</strong></td><td>higher in 19/20</td></tr>
        <tr><td>Own offspring excluded (14)</td><td>patch-mates that are not own offspring</td><td style={{ textAlign: 'center' }}>14/20</td><td style={{ textAlign: 'center' }}>0.65</td><td>higher in 11/20</td></tr>
        <tr><td>Control (14)</td><td>everyone in the population, equally</td><td style={{ textAlign: 'center' }}>0/20</td><td style={{ textAlign: 'center' }}>0.13</td><td>–</td></tr>
        <tr><td>Below the predicted threshold (3.5)</td><td>patch-mates</td><td style={{ textAlign: 'center' }}>0/20</td><td style={{ textAlign: 'center' }}>0.17</td><td>lower in 20/20</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 3:</strong> Step 5 in empty-site islands (ported from Alizon and Taylor 2008): costly fecundity gifts, low-helping start (mean 0.05), 100,000 time units (about 50,000 generations). The theory predicts spread at benefit-to-cost 14 and decline at 3.5.</figcaption>
</figure>

As registered, this is **met**: costly help to patch-mates spread from a low-helping start in a population whose size is not fixed and whose births need free space, and it stayed low when the gift was shared among everyone in the population instead (which also delivers the gifts of lone donors that the test arm loses). It is the first result in the second block to meet its registered criteria. The neutral arm drifted widely (8 of 20 runs above 0.60 at the end), so the seed-by-seed comparison with it, not the endpoint alone, is what separates the test arm. The predicted direction also held below the threshold. Three limits. The sub-case was not separated: only about 4% of the test arm's gifts reached the helper's own offspring, yet the arm that excluded them missed the registered bars, so the result is help to patch-mates with own offspring not excluded, not help among non-offspring relatives alone (a follow-up separated it, below). The control changes several things at once (who receives the gift, and the local boost a helping patch gives itself), so the result is *consistent with* kin selection, not proof that relatedness alone caused it. And the model has islands rather than a grid, and no energy, limited food, starvation or movement; the ladder paused before adding them (2026-11-26).

### Step 5 Among Non-Offspring Relatives (2026-11-26)

A theory screen ([note](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/theory/THEORY_SCREEN_NO_OFFSPRING.md)) measured why the arm that excluded own offspring fell short. Own offspring are only 2 to 7% of a helper's patch-mates but carry about a third of its relatedness to them, so at benefit-to-cost 14 the push towards more helping was much weaker and stopped near a helping level of 0.8. At benefit-to-cost 28 the theory predicts spread at every level of helping. A new pre-registered test ([plan](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/STEP5_NONOFFSPRING.md), [results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/RESULTS.md)) used that ratio, fresh seeds and a new control: the same gift goes into a pool shared by breeders in *other* patches with the same number of breeders, so the gift per breeder in each patch size stays the same while recipients are no more related than random breeders elsewhere (measured: relatedness along the gift routes 0.066 in the test arm, 0.0001 in the control).

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Arm (20 runs each)</th><th>Helping goes to</th><th>Reached helping ≥ 0.60</th><th>Mean final helping</th><th>Against the neutral arm, seed by seed</th></tr>
      </thead>
      <tbody>
        <tr><td>Neutral (no benefit, no cost)</td><td>–</td><td style={{ textAlign: 'center' }}>3/20</td><td style={{ textAlign: 'center' }}>0.43</td><td>–</td></tr>
        <tr><td><strong>Test (benefit-to-cost 28)</strong></td><td>patch-mates that are not own offspring</td><td style={{ textAlign: 'center' }}><strong>20/20</strong></td><td style={{ textAlign: 'center' }}><strong>0.81</strong></td><td>higher in 20/20</td></tr>
        <tr><td>Control (28)</td><td>breeders in other patches of the same size (pooled)</td><td style={{ textAlign: 'center' }}>0/20</td><td style={{ textAlign: 'center' }}>0.14</td><td>lower in 20/20</td></tr>
        <tr><td>Below the predicted threshold (5)</td><td>patch-mates that are not own offspring</td><td style={{ textAlign: 'center' }}>0/20</td><td style={{ textAlign: 'center' }}>0.17</td><td>lower in 18/20</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 4:</strong> Step 5 among non-offspring relatives in empty-site islands: costly fecundity gifts that exclude the helper's own offspring, low-helping start (mean 0.05), 100,000 time units. The theory predicts spread at benefit-to-cost 28 and decline at 5 and in the control.</figcaption>
</figure>

As registered, this is **met: among non-offspring relatives**. Help to patch-mates other than the helper's own offspring rose from the low start in all 20 runs, most of it within the first tenth of the run, and stayed low in the control and below the threshold. It is the first result in the second block for help among non-offspring relatives (goal B's sub-case), in a population whose size is not fixed and whose births need free space. The control also stops a helping patch from benefiting from its own gifts and changes how gifts are spread within a patch size, so the result is *consistent with* kin selection, not proof that relatedness alone caused it. The recipients include the helper's parent, siblings and more distant kin; relatedness comes from limited dispersal, not from recognising kin. The predicted directions held at the two tested ratios, which does not locate the threshold. Limits as before: islands rather than a grid, and no energy, limited food, starvation or movement.

### Step 5 Through Parental Care (2026-11-26)

The last agreed rung mirrors the one above with one change, the recipient: a helper's gift goes only to its own offspring that settled in its patch, and is lost if it has none at home. A theory screen ([note](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/theory/THEORY_SCREEN_OWN_OFFSPRING.md)) found that only about a fifth of breeders have an offspring at home at any time, but those offspring are near-clones, so the screen's break-even lies near a benefit-to-cost ratio of 5.4. The test ([plan](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/STEP5_OWNOFFSPRING.md), [results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/RESULTS.md)) used benefit-to-cost 14, the value of the first island test, with the same kind of pooled control as above.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Arm (20 runs each)</th><th>Helping goes to</th><th>Reached helping ≥ 0.60</th><th>Mean final helping</th><th>Against the neutral arm, seed by seed</th></tr>
      </thead>
      <tbody>
        <tr><td>Neutral (no benefit, no cost)</td><td>–</td><td style={{ textAlign: 'center' }}>5/20</td><td style={{ textAlign: 'center' }}>0.41</td><td>–</td></tr>
        <tr><td><strong>Test (benefit-to-cost 14)</strong></td><td>own offspring at home</td><td style={{ textAlign: 'center' }}><strong>20/20</strong></td><td style={{ textAlign: 'center' }}><strong>0.89</strong></td><td>higher in 20/20</td></tr>
        <tr><td>Control (14)</td><td>breeders in other patches of the same size (pooled)</td><td style={{ textAlign: 'center' }}>0/20</td><td style={{ textAlign: 'center' }}>0.14</td><td>lower in 19/20</td></tr>
        <tr><td>Below the predicted threshold (3.5)</td><td>own offspring at home</td><td style={{ textAlign: 'center' }}>0/20</td><td style={{ textAlign: 'center' }}>0.22</td><td>lower in 16/20</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 5:</strong> Step 5 through parental care in empty-site islands: costly fecundity gifts to the helper's own offspring living in its patch (about 81% of the gift amount found no recipient), low-helping start (mean 0.05), 100,000 time units. The theory screen predicts spread at benefit-to-cost 14 and disfavours help at 3.5 and in the control.</figcaption>
</figure>

As registered, this is **met: through parental care, as help to own offspring after they settle**. Mean helping rose from the low start in all 20 runs, most of it within the first tenth of the run, although about four-fifths of the gift amount found no recipient, and it stayed low in the control (gift-route relatedness 0.999 in the test arm against −0.0003 in the control) and below the threshold (16 of 20 pairs, exactly the registered bar). It is the first result in the second block for help to own offspring. What it is not: care for dependent young, since the model has no juvenile stage; offspring are near-clones of their parent. As above, the control also stops a patch from benefiting from its own gifts, so the result is *consistent with* kin selection, not proof that relatedness alone caused it, and the predicted directions at the two tested ratios do not locate the threshold. With this rung the ladder paused, as agreed before both rungs were run.

### PredPreyGrass: Help to Parents and Children (2026-12-04)

A separate line in [PredPreyGrass](https://github.com/doesburg11/PredPreyGrass/tree/main/predpreygrass/evolutionary/continuous_space/eco_evolutionary_kin_selection) asked the same question in the continuous predator-prey world, where hunters have energy, eat prey that must be caught, starve, give birth when their energy allows (up to a population cap) and move. Their movement and hunting policies were trained earlier and kept frozen; only an inherited helping gene $h$ evolved (start 0.5, small mutations, 200 consecutive episodes). When a hunter caught prey it helped with probability $h$: it paid 0.5 energy and a recipient gained 2.27 times that. Recipients were drawn by an idealised label: in the test arm a living parent or child, in one control any other hunter, and in a neutral control the gene had no effect. Each step was pre-registered ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/continuous_space/eco_evolutionary_kin_selection/RESULTS.md)).

- **Helping ended higher with parent-and-child recipients** than in the neutral control (5 of 6 checkpoints) and lower with random recipients (6 of 6), four replicate runs per checkpoint. Most helps (83%) went to parents.
- **The birth accounting:** relatedness on the helping gene was only 0.27, no higher than on a neutral gene. The 0.5 energy cost the helper about no births within 1000 steps (why it cost none was not established), while the helped hunter's family had 0.29 more births within 1000 steps, almost all through the parent line, that is, the helper's siblings. Counted in births, the benefit was positive and the cost about zero.
- **A cost charged to births:** when the cost was instead held back from the helper's next birth, the result held (6 of 6 against both controls), but 77% of that debt was never paid, mostly because helpers died before reaching the birth threshold again.

Against the definition on this page this is not kin selection: helping did not start rare, and the cost to the helper's own reproduction was about zero or mostly not collected, closer to the self-sustaining help that criterion 1 excludes. It shows that in a world with the goal's ecology and movement, help to parents and children can be maintained against controls when it costs little in births. The line was closed on 2026-12-04. Open: a cost that is clearly paid, a rare start, help to relatives other than parents and children, recognition that is not given, and policies that learn with helping switched on.

### PredPreyGrass: Food Given Within Families (2026-12-08)

A further line in [PredPreyGrass](https://github.com/doesburg11/PredPreyGrass/tree/main/predpreygrass/non_evolutionary/continuous_space/family_reward_continuous) started from a different idea: instead of letting a helping gene evolve, pay every member of a family for each birth in the family, and then train hunters to see whether they give food to relatives. That is a reward imposed by hand, so it could not have shown kin selection as defined on this page. The training was registered to run only if a screen without training first showed that giving food to family can pay in this world. Two such screens were run; neither was passed, so the giving training was not run. A later training run without giving is described in the [next section](#predpreygrass-a-family-reward-without-giving-2026-12-10) ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/non_evolutionary/continuous_space/family_reward_continuous/RESULTS.md)).

In both screens the world started with nine hunters in three families of three, and a newborn belonged to its parent's family. The hunters' movement and hunting policies were trained earlier, without families or giving, and kept frozen. A hunter that gave passed a little energy per step to the nearest family member within reach that was not full, and never gave below a set level of its own energy. Whether it gave was set by a fixed rule, decided anew at each of its decisions. Each screen was pre-registered with its threshold.

**Screen 1: everybody gives.** All hunters followed the same rule, and the measure was the number of hunter births per episode against a world without giving (200 episodes per rule). The bar was 10% more births.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Rule</th><th>Hunter births per episode</th><th>Difference from no giving (95% interval)</th></tr>
      </thead>
      <tbody>
        <tr><td>No giving</td><td>32.1</td><td></td></tr>
        <tr><td>Always give</td><td>24.6</td><td>−23.4% (−27.4 to −19.3)</td></tr>
        <tr><td>Give to a hungrier member</td><td>23.5</td><td>−26.6% (−30.4 to −22.7)</td></tr>
        <tr><td>Give only to a member about to starve</td><td>29.0</td><td>−9.6% (−13.9 to −5.3)</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 6:</strong> Screen 1 (everybody gives): hunter births per episode under three fixed rules of giving food to family, against no giving. Frozen policies, 200 episodes per rule; the registered bar was 10% more births.</figcaption>
</figure>

Every rule lowered births. With giving, fewer hunters starved and fewer were born, and the mean number of hunters stayed at 12 under every rule. This is consistent with gifts keeping alive hunters that would otherwise have starved, while the number of hunters is set by the prey available; the screen cannot tell this explanation from others.

**Screen 2: one family gives.** The first screen measured whether giving makes the whole population more productive. Kin selection is about something else: whether those that give to relatives do better than those that do not. So in the second screen only one of the three families gave, and the measure was that family's share of the hunters alive at the end of the episode (400 episodes per rule). The bar was a share 10% larger than without giving.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Rule</th><th>Giving family's share at the end</th><th>Difference from no giving (95% interval)</th></tr>
      </thead>
      <tbody>
        <tr><td>No giving</td><td>0.340</td><td></td></tr>
        <tr><td>Give only to a member about to starve</td><td>0.336</td><td>−1.3% (−9.7 to +8.3)</td></tr>
        <tr><td>Give to a hungrier member</td><td>0.334</td><td>−1.6% (−12.2 to +10.6)</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 7:</strong> Screen 2 (one family of three gives): that family's share of the hunters alive at the end of the episode, against the same family without giving. Frozen policies, 400 episodes per rule; the registered bar was a share 10% larger.</figcaption>
</figure>

Neither rule gave the registered gain; the observed differences are near zero, with wide intervals. Under the second rule the giving family had fewer births (7.9 against 10.3 per other family) and fewer deaths by starvation (6.7 against 9.1), and a similar number alive at the end. That is a description, not a registered test.

Both screens are compatible with the obstacle named below (Taylor 1992): relatives live off the same prey, so food moved from one to another might change who lives more than how many. The screens do not show that this is the cause. The limits are those of the screens. The policies never adapted to gifts, only fixed rules and one setting of the gift were tried, and the second screen cannot exclude a gain or a loss of a few percent. The line is closed for giving among adult relatives in this world, for these frozen policies and fixed rules. Not tested here is giving to dependent young; food brought to the mothers of dependent children is followed on the [pair bonding page](/evolved-cooperation/pair-bonding-progress).

### PredPreyGrass: A Family Reward Without Giving (2026-12-10)

The screens above only asked whether moving food between relatives helps. A family reward could also change other things, such as whether a hunter keeps away from relatives or stays with them, with no food passed at all. So the same family world was trained without the give action, in two runs side by side: one in which each hunter is paid for its own births only (share 0), and one in which the reward for every birth is split equally over the members of the parent's family then alive, the parent included (share 1). Hunters could see, for each animal in view, whether it was family. This is still a reward imposed by hand, not kin selection as defined on this page ([results](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/non_evolutionary/continuous_space/family_reward_continuous/RESULTS.md)).

Where relatives stand also depends on things other than behaviour: newborns start beside their parent, and family sizes differ between runs. So each trained run was played twice on the same episodes, once with the true family inputs and once with inputs from fake families, each mixing one founder from every true family. The measure, the kin index, is how much more often a hunter's nearest hunter is a relative than chance would give. The kin effect of a run is its kin index with true inputs minus with fake ones: how much the hunters' behaviour depends on knowing who is family. The registered test was the difference in kin effect between the two runs. Training was registered with a halfway check: the pair would be stopped if the difference at iteration 1,500 (of 3,000) was below 0.015 in either direction, or if either run kept both species to the end in fewer than half the episodes (both runs were above that floor).

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Run</th><th>Kin index, true inputs</th><th>Kin index, fake inputs</th><th>Kin effect</th></tr>
      </thead>
      <tbody>
        <tr><td>Paid for own births (share 0)</td><td>0.027</td><td>0.034</td><td>−0.008</td></tr>
        <tr><td>Paid for family births (share 1)</td><td>0.020</td><td>0.032</td><td>−0.012</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 8:</strong> Halfway check of the family reward training (iteration 1,500, 100 episodes per play). Difference in kin effect, share 1 minus share 0: −0.004 (95% interval −0.015 to +0.007); the registered halfway check asked for at least 0.015 either way.</figcaption>
</figure>

The pair was stopped at the halfway check, so the result is not met and no second pair was trained under the registration. In this pair, paying the whole family for every birth did not change how the hunters' behaviour depended on knowing who is family, by the amount the check asked, as seen in which hunter stands nearest. Both runs had a small negative kin effect, alike in both, so it does not indicate an effect of the shared reward in this pair. The check covers one pair, halfway through training, and one measure; it does not exclude a smaller or later effect, or one in where hunters hunt or which prey they take.

A second pair was later trained to the end at the owner's request, outside the registration (which runs a second pair only if the first passes), so it does not change the verdict. At the end of training (iteration 3,000, 200 episodes per play) the kin effect was +0.001 when paid for own births and +0.006 when paid for family births: a difference of +0.004 (95% interval −0.003 to +0.012), against a registered bar of 0.03. Both runs kept both species to the end in most episodes (176 and 175 of 200), and hunter births were not detectably higher with the family reward (+2.1%, interval −1.8% to +6.1%). At its own halfway point this pair's difference had the other sign (−0.009). So neither pair showed, by the registered amount, that the family reward changed how the hunters' behaviour depended on knowing who is family, as seen in which hunter stands nearest.

**The line was closed on 2026-12-11** ([closing decision](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/non_evolutionary/continuous_space/family_reward_continuous/RESULTS.md#5-closing-decision-2026-12-11-line-closed-not-met)). Neither giving screen passed; the registered training pair failed its halfway check, and a second pair outside the registration also missed its bar. And even a pass would not have shown cooperation that lasts: the training measured whether a hunter's nearest hunter is a relative; it tested no costly cooperative act and had no defectors or within-group dilemma; and the shared reward was set by hand for every hunter, not selected. One plausible reason the giving screens failed, as sharing screens did in other lines, is that a birth follows when stored energy crosses a threshold, so energy may be worth about as much to the giver as to the receiver. Untested: shares between 0 and 1 in training, other measures (where hunters hunt), training with giving, and a share that evolves.

### PredPreyGrass: Costly Help by Fertile Adults, by Place (2026-12-15 to 2026-12-16)

The kin line was restarted on 2026-12-15 with new goals, set down in one file ([GOALS_KIN.md](https://github.com/doesburg11/PredPreyGrass/blob/research/kin-selection-ks00-02/predpreygrass/evolutionary/discrete_space/eco_evolutionary_kin_selection/GOALS_KIN.md)). The planned help was costly help by fertile predators, so that the helper loses offspring by helping (the screens tested whether such a cost occurs). It goes to neighbours, with no recognition of relatives; relatives are neighbours because newborns start next to their mother. The world is a smaller PredPreyGrass world, so that the tests can finish. A help gene was to be built only after a first milestone showed that one form of help could meet Hamilton's rule, with competition between relatives counted. This work is on a research branch that is not merged into the main code.

- **The small world works** ([results](https://github.com/doesburg11/PredPreyGrass/blob/research/kin-selection-ks00-02/predpreygrass/evolutionary/discrete_space/kin_selection_small_world/RESULTS.md)). Predators persisted in 40 of 40 runs. The planned test of whether rare families grow was estimated to fit in one night. Predators born next to their mother live among relatives (relatedness 0.30, against 0.005 with random birth places).
- **No gift was shown to meet the bar.** The bar, with competition between relatives counted, was a benefit at least 8.8 times the cost (b/c ≥ 8.8), both counted in descendants 750 steps later. Three screens with copied worlds gave energy to some predators in one copy and took it from fertile adults in another. All three were stopped at halfway by their registered kill rule:

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Gift of 2.5 energy to</th><th>b/c (95% interval)</th><th>Reading</th></tr>
      </thead>
      <tbody>
        <tr><td>Newborn neighbours, who hunt for themselves</td><td>2.9 (upper end 34; lower end undefined, because the cost interval included 0)</td><td>Inconclusive</td></tr>
        <tr><td>A neighbour's dependent infant (a new life history: infants cannot catch prey for 60 steps; about a third starve)</td><td>1.7 (0.6 to 9.3)</td><td>Inconclusive</td></tr>
        <tr><td>A neighbour's hungry infant (below 2.5 energy)</td><td>1.0 (0.6 to 2.9)</td><td>This gift falls short</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 9:</strong> Gift screens of the restarted kin line. Bar: b/c ≥ 8.8 (relatedness 0.30 measured, relatedness of competitors 0.21 assumed).</figcaption>
</figure>

- **Rescuing hungry infants gained too little** ([results](https://github.com/doesburg11/PredPreyGrass/blob/research/kin-selection-ks00-02/predpreygrass/evolutionary/discrete_space/kin_selection_helpless_young/RESULTS.md)). This was a measurement, not a registered test. Rescuing randomly chosen hungry infants (giving them enough energy to wean without feeding; median 1.15 energy) gained about 2.3 descendants per extra infant weaned (interval 1.1 to 3.6). This is a measured gain per extra weaning, not the value of survival alone. Even at the lower of the two costs measured in the screens with infants (1.7 descendants per 2.5 energy taken from an adult), the bar needed about 15.

In the two screens with infants, the halfway interval of the cost to fertile adults lay above 0, so a real dilemma appears possible here. The benefit of the gift to hungry infants was too small; the other two screens were inconclusive. One tentative reading, not demonstrated: in this world a saved life is worth roughly as much as the energy it costs, and competition nearby takes part of the gain.

**The line was closed by the owner on 2026-12-16, goal not reached** ([closing decision](https://github.com/doesburg11/PredPreyGrass/blob/research/kin-selection-ks00-02/predpreygrass/evolutionary/discrete_space/eco_evolutionary_kin_selection/GOALS_KIN.md#closing-decision-2026-12-16-line-closed-by-the-user-goal-not-reached)). No help gene was built or tested. The closure covers energy gifts to neighbours chosen by place (and hunger), not every form of help.

## External Check: Kanwal and Gardner (2022)

**Why it was run.** Step 5 failed once births needed free space, possibly because relatives born close together compete for the same space (kin competition). This is the classic obstacle: Taylor (1992) showed that when offspring disperse with a fixed probability, the benefit of living among relatives is exactly cancelled by competing with them, so population viscosity alone does not favour altruism. [Kanwal and Gardner (2022)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8905158/) argue that the cancellation breaks when dispersal depends on density: juveniles leave crowded patches more often, which relieves competition among relatives. To check that claim before building on it, their own simulation code ([jkanwal/viscosity-promotes-altruism](https://github.com/jkanwal/viscosity-promotes-altruism)) was run unchanged on their full grid, with the criteria written down before the runs (2026-11-21).

**The model.** 50,000 breeders live on patches of $n$ breeders. Each breeder has 100 offspring that copy its genes, apart from rare mutations. A juvenile's helping trait $z$ lowers its own survival, and the patch average of $z$ raises the survival of every juvenile on the patch. Each patch also draws a random survival factor, so the number of surviving juveniles differs between patches. Each juvenile then disperses with a probability that depends on how many juveniles survived on its patch, through an evolving rule, and pays a dispersal cost $c$ (the chance of dying on the way). Finally, each patch gets $n$ new breeders, drawn from the juveniles present (with repeats if there are fewer than $n$; an empty patch is refilled with new random individuals). The measure is the paper's *potential for altruism* $A$, computed as $A = z/(1-z)$ and averaged over the last 1,000 of 20,000 generations, as in the authors' analysis notebook (`data_analysis_and_figs.ipynb`). Under Taylor's cancellation, $A = 1/n$; the paper predicts $A$ above $1/n$ and rising with $c$. Grid: $n \in \{1, 2, 3, 5, 10\}$ × $c \in \{0, 0.2, 0.4, 0.6, 0.8\}$, one run per cell (25 runs, about 3 days each).

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr>
          <th rowSpan={2}>Breeders per patch <em>n</em></th>
          <th rowSpan={2}>Taylor's value 1/<em>n</em></th>
          <th colSpan={3}>Simulated <em>A</em> at dispersal cost <em>c</em></th>
          <th rowSpan={2}>Paper's analytic <em>A</em> at <em>c</em> = 0.8</th>
        </tr>
        <tr><th>0</th><th>0.4</th><th>0.8</th></tr>
      </thead>
      <tbody>
        <tr><td style={{ textAlign: 'center' }}>2</td><td style={{ textAlign: 'center' }}>0.50</td><td style={{ textAlign: 'center' }}>0.51</td><td style={{ textAlign: 'center' }}>0.56</td><td style={{ textAlign: 'center' }}>0.62</td><td style={{ textAlign: 'center' }}>0.63</td></tr>
        <tr><td style={{ textAlign: 'center' }}>3</td><td style={{ textAlign: 'center' }}>0.33</td><td style={{ textAlign: 'center' }}>0.36</td><td style={{ textAlign: 'center' }}>0.46</td><td style={{ textAlign: 'center' }}>0.54</td><td style={{ textAlign: 'center' }}>0.56</td></tr>
        <tr><td style={{ textAlign: 'center' }}>5</td><td style={{ textAlign: 'center' }}>0.20</td><td style={{ textAlign: 'center' }}>0.25</td><td style={{ textAlign: 'center' }}>0.37</td><td style={{ textAlign: 'center' }}>0.45</td><td style={{ textAlign: 'center' }}>0.51</td></tr>
        <tr><td style={{ textAlign: 'center' }}>10</td><td style={{ textAlign: 'center' }}>0.10</td><td style={{ textAlign: 'center' }}>0.16</td><td style={{ textAlign: 'center' }}>0.28</td><td style={{ textAlign: 'center' }}>0.33</td><td style={{ textAlign: 'center' }}>0.47</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 10:</strong> Potential for altruism <em>A</em> in the Kanwal and Gardner grid (authors' code, one run per cell, mean of the last 1,000 of 20,000 generations). Columns <em>c</em> = 0.2 and 0.6 are left out for space; they lie in between. With one breeder per patch (<em>n</em> = 1, a check), <em>A</em> was 0.94 to 0.98, close to the expected 1.</figcaption>
</figure>

**Result: all criteria set in advance were met.** All 20 runs with $n > 1$ have $A$ above Taylor's $1/n$. The mixed-effects regression of $A$ on the realised dispersal rate from the authors' analysis notebook gives a slope of −0.177 (the notebook's published output: −0.178; the paper's text reports no slope). The permutation test gives $p = 10^{-5}$, and $p = 0.001$ in the notebook's own variant, which shuffles the median-based $A$ (the paper reports $p < 0.001$ from $10^5$ permutations). Beyond the registered test, $A$ rises with $c$ at every $n > 1$; it tracks the analytic curve closely for $n = 2$ and 3 but falls below it at larger $n$ and higher $c$ (for example 0.33 against 0.47 at $n = 10$, $c = 0.8$), while staying well above $1/n$.

**What the replication does and does not show.** It is an independent check on a published result: in the authors' model, with viscosity and evolving density-dependent dispersal, costly help to patch-mates (the sub-case *among non-offspring relatives*) is kept above Taylor's cancellation value. These runs started the helping trait at random values and included neither a fixed-dispersal control nor a control that removes relatedness; the test below adds a start with no helping and both controls. The number of breeders is fixed ($n$ per patch), so the model belongs to the first block of Display 1, as a reference row, not a numbered step. What it suggests for step 5 is a concrete ingredient to try: let offspring leave crowded neighbourhoods more often than sparse ones. The step-5 restart (2026-11-24) tried this only loosely, in one exploratory arm: offspring with no free neighbouring site moved to a random empty site anywhere (surviving the move with probability 0.8), a fixed rule rather than the evolving density-dependent dispersal of Kanwal and Gardner. Care reached the endpoint in 8 of 20 runs there, against 4 of 20 with local births only (one-sided Fisher exact test, p = 0.15; not significant). So the ingredient has been tried, loosely, with an inconclusive result; a step-5 test with evolving density-dependent dispersal has not been run.

**Test from no helping, with controls (pre-registered, 2026-11-26).** To place the model against the definition, a port of the authors' code to a faster language, first validated against their runs on all 25 cells, was run from no helping ($z = 0$ everywhere, so helping enters only by mutation) at dispersal cost $c = 0.8$, with $n = 2$ and $n = 5$ breeders per patch, 10 seeds each, in three arms: the authors' model (T); a control in which all juveniles are shuffled across patches before helping, which breaks up patch-level kin clustering (X); and fixed, density-independent dispersal, Taylor's setting (F) ([results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/density_dependent_dispersal/RESULTS_KIN_TEST.md)).

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Breeders per patch <em>n</em></th><th>Endpoint (<em>A</em> ≥ 1/<em>n</em>)</th><th>T: runs at endpoint, mean <em>A</em></th><th>X (shuffled): runs at endpoint, mean <em>A</em></th><th>F (fixed dispersal): mean <em>A</em></th><th>T above F (seed pairs)</th></tr>
      </thead>
      <tbody>
        <tr><td style={{ textAlign: 'center' }}>2</td><td style={{ textAlign: 'center' }}>0.50</td><td style={{ textAlign: 'center' }}>10/10, 0.62</td><td style={{ textAlign: 'center' }}>0/10, 0.11</td><td style={{ textAlign: 'center' }}>0.53</td><td style={{ textAlign: 'center' }}>10/10</td></tr>
        <tr><td style={{ textAlign: 'center' }}>5</td><td style={{ textAlign: 'center' }}>0.20</td><td style={{ textAlign: 'center' }}>10/10, 0.44</td><td style={{ textAlign: 'center' }}>0/10, 0.11</td><td style={{ textAlign: 'center' }}>0.30</td><td style={{ textAlign: 'center' }}>10/10</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 11:</strong> Kanwal and Gardner model from no helping, dispersal cost 0.8, 10 seeds per arm, mean <em>A</em> over the last 1,000 of 20,000 generations. In every T run, all helping was given at a net cost to the helper's own survival.</figcaption>
</figure>

As registered, this is **met** in both cells. Helping rose from none to levels comparable to the authors' random-start runs (0.62 and 0.45), always at a net cost to the helper's own survival, and was about 0.11, close to the predicted mutation-only floor, when juveniles were shuffled across patches. The shuffle changes more than relatedness: dispersal also evolved to about zero there, and the genotype mix and competition within patches change with it, so the result is *consistent with* kin selection among non-offspring relatives, not an isolation of relatedness. The authors' model (density-dependent dispersal) ended with more helping than the fixed-dispersal arm in 10 of 10 seed pairs at both settings, consistent with the paper's mechanism but not a causal test of it, since dispersal also evolves differently under F. Under F, helping also ended above $1/n$, so in these runs fixed dispersal did not bring it down to the cancellation value; why was not tested. Before the final runs, while a faster shuffle was being benchmarked, values at $n = 2$ were seen at 3.5-6.5% of the run: T and F slightly above the endpoint, X near the floor. None were seen for $n = 5$, which gave the same classification; the amendment to the pre-registration discloses this. The population size is fixed, so the row stays in the first block and does not bear on step 5.

**Level 3 by the full test (2026-12-20).** The test above started the whole population low, which by the research framework is a partial test of arising. A [second pre-registered test](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level3_arises/RESULTS.md) placed 500 helpers, each alone in its patch, and 500 neutral markers the same way into a population without helping (dispersal genes first evolved under the authors' density-dependent rule; mutation off). After 100 generations helper lineages had 64 times as many breeders as marker lineages at *n* = 2 and 7.7 times at *n* = 5; with juveniles shuffled across patches, 1.8 and 1.25 times, with 95% intervals that include 1. With the shuffle and helpers starting at half the population, they fell to 9-12%: a dilemma. So the model reaches level 3 (arises) with a dilemma.

**Level 2 at 1,000 breeders (2026-12-21).** A [pre-registered lasts test](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/level2_lasts_kg/RESULTS.md) started from populations of 1,000 breeders in which helping had evolved, and in each trial placed one rare invader and one neutral marker, with mutation off. With two breeders per patch, unconditional defectors fixed 0 times against 64 marker fixations (growth by generation 50: 0.26 of the markers'), and half-helpers 12 times against 60 (growth 0.90); with juveniles shuffled across patches both spread (in that control helping among the residents also declines by itself, so it shows invasion of a collapsing helping population). All registered criteria were met in this cell, at the second attempt: the first was stopped at its budget check because censored trials in the shuffled control cost far more than planned, and the second was chosen after the first's partial counts pointed the same way (disclosed). With five breeders per patch defectors were also kept out, but half-helpers were not shown to grow more slowly. So the model reaches level 2 at 1,000 breeders; not level 1, since arising and lasting were tested at different sizes and no run had defectors arising by mutation. The shuffle also removes the helper's cost when helpers are scattered and changes kin competition, so relatedness is not isolated; helper outcomes were seen in a pilot before registration (disclosed).

## What Was Not Shown

Not reached when the lines closed: steps 6 to 9, and step 5 with energy and limited food and for care of dependent young (help to own offspring after they settle met step 5 in the island model on 2026-11-26).

Costly help to relatives has not been shown with agents that move in search of food: in the models of steps 1 to 5 adults stay on their site for life, step 7 has no space at all, and in step 8 a few adults make one random jump when they mature. The PredPreyGrass experiments do have hunters that move, but there the first kind of help cost the helper about no births, and the later screens of food gifts and the training with a family reward did not meet their bars (see the PredPreyGrass sections above). A planned movement step on the ladder (R5b) was skipped because the grid was almost full.

Step 9 (goal B) is the harder track, help to relatives other than offspring; steps 7 and 8 mix help to own young and to other relatives. Help among non-offspring relatives worked once at step 5, in the island model (2026-11-26). Before that, step 2 worked only at benefit-to-cost ratios of 12 and 24, and its control changes local settling and relatedness together; the ladder never added ecology to it; the ecological kin model (step 7) rose in some runs, but that could not be separated from the population's survival; and the ecological network model (step 8) has costly help with no return to the helper, but tracks no relatedness and showed only a very small rise.

Two non-kin models have more of the goal's ecology: [Cooperative Hunting](/evolved-cooperation/cooperative-hunting) has an energy budget, regrowing grass, starvation and agents that move, but returns the shared kill to the hunters and has no births into free space; the [Spatial Prisoner's Dilemma](/evolved-cooperation/spatial-prisoners-dilemma) has births into adjacent empty cells and some movement, but no limited food. Neither tracks relatedness.

## References

- Alizon, S., and Taylor, P. (2008). *Empty sites can promote altruistic behavior*. *Evolution*, 62(6), 1335–1344. https://doi.org/10.1111/j.1558-5646.2008.00369.x
- Hamilton, W. D. (1964). *The genetical evolution of social behaviour. I*. *Journal of Theoretical Biology*, 7(1), 1–16. https://doi.org/10.1016/0022-5193(64)90038-4
- Kanwal, J., and Gardner, A. (2022). *Population viscosity promotes altruism under density-dependent dispersal*. *Proceedings of the Royal Society B: Biological Sciences*, 289(1970), 20212668. https://doi.org/10.1098/rspb.2021.2668
- Mitteldorf, J., and Wilson, D. S. (2000). *Population viscosity and the evolution of altruism*. *Journal of Theoretical Biology*, 204(4), 481–496. https://doi.org/10.1006/jtbi.2000.2007
- Taylor, P. D. (1992). *Altruism in viscous populations — an inclusive fitness model*. *Evolutionary Ecology*, 6(4), 352–356. https://doi.org/10.1007/BF02270971
- Taylor-Davies, M., Hamon, G., Boulet, T., and Moulin-Frier, C. (2024). *Emergent kin selection of altruistic feeding via non-episodic neuroevolution*. arXiv:2411.10536. Published 2025 in *Applications of Evolutionary Computation* (Lecture Notes in Computer Science), 496–509. https://doi.org/10.1007/978-3-031-90062-4_31
- West, S. A., Griffin, A. S., and Gardner, A. (2007). *Social semantics: altruism, cooperation, mutualism, strong reciprocity and group selection*. *Journal of Evolutionary Biology*, 20(2), 415–432. https://doi.org/10.1111/j.1420-9101.2006.01258.x
