---
id: ackley-littman-1994
title: The Ackley & Littman (1994) Algorithm
description: "A rebuild of Ackley and Littman (1994), which asks whether arbitrary signals can evolve into useful communication when the speaker gets no direct benefit from them."
sidebar_position: 1
slug: /evolved-cooperation/ackley-littman-1994
---

import GithubLink from '@site/src/components/GithubLink';

# The Ackley & Littman (1994) Algorithm

<GithubLink href="https://github.com/doesburg11/AckleyLittman1994" />

<div className="site-box">David Ackley and Michael Littman's follow-up to their own 1991 paper, *"Altruism in the Evolution of Communication"* (1994), asks a different question than [Ackley & Littman (1991)](/learning-selection-interaction/ackley-littman-1991) did. That paper was about the interaction of learning and evolution. This one drops learning entirely and asks something else: **can arbitrary signals evolve into useful communication, and last, even when the speaker gets no direct benefit from them?**</div>

## 1. The Question the Paper Asks

Communication is a puzzle for Darwinian evolution: a warning call helps the listener, while the speaker gains nothing directly and may even pay a price (attention from a predator, energy, lost opportunity). In this model speaking has no price in the score; the speaker just gets no reward for it. Existing computational models of the time sidestepped the puzzle by building the payoff in directly: reward the speaker whenever a listener acts correctly on their signal, so "truthful speech" and "right action" simply rain fitness down on both parties by construction. Ackley & Littman set out to show the harder result: that altruistic signaling can emerge *without* any such built-in reward, from initially arbitrary genes, using only a structural fact about populations — that communication tends to reach nearby individuals, and nearby individuals tend to be relatives.

## 2. Individual Level: A Genome-Grown Network, and No Learning at All

Where 1991's agents carried two separate networks (an inherited *goal* and a lifetime-*learned* policy), this paper's agents have neither learning nor that split. Each individual is a single 32-unit linear-threshold network, entirely and permanently specified by a 448-bit genome, via an indirect, graph-traversal-style **developmental process** rather than a direct weight encoding:

- The genome's 405 synaptic-specification bits are read sequentially as fifty 8-bit connection specifiers (a 5-bit unit index plus a 3-bit weight specifier), operating a "current unit" pointer that starts in **source mode** at a genetically specified unit. Two of the eight weight-specifier values are mode-shift codes — one retargets the current unit and re-enters source mode, the other does the same for destination mode (except when the target is an input unit, where it does nothing, since growing an incoming connection into a unit whose value is always overwritten by the environment would be meaningless). The other six values each grow one new connection, in source or destination mode, at one of six fixed symmetric weights.
- The remaining 19 initial-state bits set each computed unit's starting value fresh at the beginning of every trial; 24 unused "pseudo genes" pad the genome to its full specified length so crossover operates over the whole thing, without ever being decoded into anything.
- Behavior is then completely fixed for that individual's entire life. There is no plasticity in this paper at all — a deliberate contrast with 1991, isolating a different question entirely: not what learning contributes, but what pure evolution plus population *structure* can do on its own.

## 3. Local Level: A Day in the Life of a Subpopulation

The environment ("World AL," reused and renamed from 1991, but restructured for this paper) is organized in three nested levels: individual, local, and global. The local level is a single subpopulation of 8 individuals living in a shared, partially-connected environment:

- Each individual lives in its own horizontal **track**, divided into 4 locations (L, 1, 2, R). Tracks block vision between individuals but let non-localized *sound* pass over — any individual may speak on any of 6 audio channels each step, and hear the sum of everything spoken by the whole subpopulation on the previous step.
- A **day** consists of 36 trials: the 9 possible combinations of a Pred/Food/nothing stimulus at each of the two track ends (L and R), repeated 4 times each. A Latin-square location-assignment scheme guarantees every individual starts at each of the 4 locations exactly once per stimulus pair, regardless of randomness — which makes a subpopulation's aggregate behavioral score, absent any actual communication, a fully deterministic function of the stimuli.
- Each trial runs 3 steps; an individual may move toward L or R (at a cost) and/or speak, and is scored at the trial's end from a fixed score-vector table keyed by final location and which stimuli were present.
- At day's end, a **local reproduction** may occur: individuals ranked by score, two parents drawn uniformly from the top half, one offspring produced by crossover, and one of the 8 killed uniformly at random and replaced.

The paper states two numbers that can be checked independently. The best score anyone can reach *without* using signals is **-12**, so any higher score proves that the individual benefited from the signals of others. And an individual that never moves at all — by far the most probable outcome of a random genome — scores **exactly -696** over a full day. Both follow from the score table and the fixed starting places alone, with nothing tuned to hit them, so they are real checks of a rebuild.

## 4. Global Level: The Paper's Actual Experimental Variable

Section 2.3 is where the paper's real content lives. A single subpopulation converges almost immediately to a degenerate, low-scoring strategy and stops changing — as the authors put it, "the tiny group converges, genetically, in a flash, usually with very poor behavioral scores." To get anywhere interesting, many subpopulations have to evolve at once, with individuals occasionally moving between them. That's the global level: a **128×128 torus** of these local subpopulations — 131,072 individuals in total — with two mechanisms, usable alone or combined, for letting individuals cross between cells.

<figure style={{ margin: '0 0 1.25rem 0', textAlign: 'center' }}>
  <div style={{ width: '100%', maxWidth: '1180px', margin: '0 auto', overflow: 'hidden' }}>
    <div className="blue-banner">
      <div className="blue-banner-title">Summary of World AL's global level</div>
      <div className="blue-banner-subtitle">Ackley &amp; Littman's (1994) Section 2.3: the 128×128 torus grid of local-level subpopulations, wind migration, and festival reproduction with its phase-shifted quad grouping.</div>
    </div>
    <img
      src="/img/evolved-cooperation/ackley-littman-1994/global-level-summary.svg"
      alt="Display 1: Three-panel summary of the global level — a torus grid of subpopulations with one quad (2x2 block) highlighted; wind migration, showing one individual per cell moving downwind into the exact slot its destination's own emigrant just vacated; and festival reproduction, showing a 32-individual quad tournament plus the four-phase quad-grouping shift that lets every cell eventually partner with all eight of its neighbors."
      style={{ display: 'block', width: '100%', height: 'auto' }}
    />
  </div>
  <figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 1:</strong> The global level (Section 2.3) — the grid, wind migration, and festival reproduction with its phase-shifted quad grouping.</figcaption>
</figure>

**Wind** is simple migration. On a windy day (its own periodic schedule — e.g. every 5th day), after that day's normal scoring: one global compass direction is drawn uniformly from the 8 possibilities, then independently in every cell one individual is picked uniformly at random to emigrate. All selected individuals move downwind simultaneously, and each immigrant lands in the *exact* slot its destination cell's own emigrant just vacated — a synchronized, population-preserving swap, not a sequential process and not an addition.

**Festival** combines migration with reproduction. On a festival day (its own periodic schedule — e.g. every 2nd day), instead of each cell reproducing locally, the grid's 4,096 non-overlapping 2×2 quads each hold their own tournament: the 32 individuals across the quad's 4 cells are ranked together by that day's score, two parents are drawn uniformly from the top quarter, one offspring is produced by crossover, and one of the 32 is killed uniformly at random and replaced — in whichever cell it happened to live in. On successive festival days, the quad grouping itself is **phase-shifted** — the same technique used for the Margolus neighborhood in block cellular automata — so that after 4 festivals, any given cell has been grouped, in some quad, with all 8 of its neighbors.

Both mechanisms exist for the same reason: to make **communication range** (who hears you) and **breeding range** (who you might reproduce with) *mostly, but not always,* the same population. The paper's kin-selection argument rests on that partial overlap.

The runs use **no mutation**: new genomes arise only by crossover. The authors call this the most striking aspect of the study. In their earlier runs, all with wind, even a low mutation rate destroyed communicating groups. They leave open whether some mutation would help with festivals only.

## 5. Why "Mostly, Not Always" — The Theoretical Payoff

If communication range and breeding range coincided perfectly, a subpopulation would converge to whatever it started with and never explore further — exactly the degenerate, single-cell failure mode the global level exists to avoid. If they were uncorrelated instead, an individual's signal would benefit strangers as often as kin, and ordinary kin selection (Hamilton's rule: help a relative in proportion to relatedness) would have nothing to grab onto: a signal that helps competitors just as much as relatives gives the signaler's genes no advantage. Migration that's frequent enough to prevent premature convergence, but structured enough that most of an individual's neighbors are still recent relatives, is what lets an initially arbitrary signal get a foothold through kin selection — "you'll be talking to family" most of the time, which is enough for the signal's benefit to redound, on average, to the signaler's own genetic line.

The paper is equally about the other side of that coin: **communicating subpopulations are chronically exploitable.** A non-communicating or actively deceptive genotype that happens to invade a communicating group can profit from the signals without giving any, or mislead the others — an "information parasite." Whether communicators can hold territory against these parasites, and for how long, turned out to depend heavily on *which* migration mechanism was in play.

## 6. Three Case Studies

The paper reports three cases at the full 128×128/131,072-individual scale. The first two are single runs; the third was run twice. The runs took, in the authors' words, "multiples of weeks" even on a dedicated parallel machine:

- **Case 1 — wind-only** (every 5th day windy, run 13,110 days): cautiously communicating subpopulations repeatedly emerge and expand, but are never able to hold more than a handful of cells at once — self-reliant, non-communicating "cheater" genotypes (scoring around -12, the best a non-communicator can do) keep re-invading and squeezing them out. Under pure wind, "you'll be talking to strangers" often enough that kin altruism has a hard time stabilizing.
- **Case 2 — wind and festival together** (festival every 2nd day, wind every 10th, run 14,580 days): festival's more localized, group-cohesive migration gives communicators noticeably more staying power — for a stretch around day 3,000-5,000, the population-wide *average* behavioral score briefly exceeds -12, the best score possible without signals. Still an ongoing back-and-forth between competing communicating and non-communicating lineages, not a stable endpoint.
- **Case 3 — festival-only** (festival every 2nd day, no wind, two runs, the longest 99,980 days): the paper's main positive result. Waves of communicating "species" (named by their score) rise, spread, are invaded by parasites and are replaced by better ones. The average score passes -12 around day 5,000 and later reaches almost 100. At the end one communicating type, with score 134, has conquered most of the world. In the authors' words: "Successful communication dominates." A second run of 26,400 days gave similar results.

So the outcome depends on how individuals move and breed. With wind, communicators keep appearing but do not hold much ground. With festivals only, they take over, although parasites keep attacking them along the way.

## 7. Why This Is a Different Kind of Demonstration than Ackley & Littman (1991) or Hinton & Nowlan (1987)

It's easy to assume a same-authors sequel demonstrates the same phenomenon at greater scale. It doesn't:

- [Hinton & Nowlan (1987)](/learning-selection-interaction/hinton-nowlan-1987) and [Ackley & Littman (1991)](/learning-selection-interaction/ackley-littman-1991) are both about the [Baldwin effect](/learning-selection-interaction/baldwin-effect) — lifetime learning smoothing a fitness landscape that pure evolution struggles to search. This paper's individuals have **no learning or plasticity whatsoever**; behavior is fully and permanently fixed by the genome's developmental process.
- The adaptive lever here is entirely different: not an individual capacity (learning), but a **population-structure** parameter — how migration correlates communication range with breeding range. The question shifts from "what does learning contribute?" to "what can spatial structure alone make possible?"
- Where 1991 varied a single population's internal mechanism (evolution vs. learning vs. both), this paper holds the individual level and local level fixed and varies the **global** level instead — the three case studies are a controlled comparison of *migration regimes*, not of *adaptive mechanisms*.

That's why this page is filed under **Evolved Cooperation** rather than alongside its same-authors predecessor: the adaptive mechanism under study is pure selection acting on population structure, not learning. Readers arriving from [Ackley & Littman (1991)](/learning-selection-interaction/ackley-littman-1991) should treat this as a related but structurally distinct sequel — same authors, same "World AL" lineage, a genuinely different question, and a useful contrast for this site's own replication work: what changes when you strip lifetime learning out of the picture entirely and vary reproductive and migratory structure instead.

## 8. This Site's From-Scratch Replication

*Grade (2026-12-19).* By the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md), the replication's result that signal users repeatedly emerged from random founders is a partial test pointing to level 3 (cooperation arises); whether they last against invaders was not tested, and a dilemma was not measured (speaking costs nothing in this rebuild) ([Experiment Map](/evidence-so-far#experiment-map), entry "Ackley & Littman (1994) signals").

A ground-up rebuild of the paper's individual, local, and global levels — matching every exact numeric constant it publishes (the 448-bit genome layout, the 36-trials-per-day structure, the scores of -696 for never moving and -12 for the best behavior without signals, the 128×128/131,072-individual grid scale, the 4,096-quad festival partition) — is available in the [AckleyLittman1994](https://github.com/doesburg11/AckleyLittman1994) repository.

**Local level**: unit-tested, including a direct, independent validation against the paper's own stated number — a never-moving individual scores exactly -696 over a full day, computed purely from the score-vector table and the Latin-square location-coverage scheme, with nothing fitted to reach it.

**Global level**: the grid, wind migration, and festival reproduction (with its phase-shifted quad grouping) are implemented and validated with tests (57 tests across both levels and the analysis tools, all passing on 2026-12-17), including deterministic checks that don't just run the mechanism but assert the specific properties that would only hold if it were implemented correctly — that wind migration is an exact, identity-tracked, population-preserving permutation; that a quad's parent pool is provably restricted to the top quarter; and that a given cell's quad-partners across the 4-phase cycle exactly equal its 8 Moore neighbors, matching the paper's own stated Margolus-neighborhood coverage guarantee.

Since even a modest-scale run is dominated by 131,072 individuals' worth of per-day scoring, the per-cell scoring step (independent by construction, since each cell owns its own random-number stream) is parallelized across worker processes — measured at a 7.7× wall-clock speedup on a 32-core machine, with byte-identical output to a single-threaded run confirming the parallelization changes nothing about the result.

Cases 1 and 2 have been run at the paper's full scale (one seed each); Case 3 (festival-only, 99,980 days) has not been launched. Both are single runs, so the results below describe one trajectory each, not a replicated pattern. Details are in the repository's [`RESULTS.md`](https://github.com/doesburg11/AckleyLittman1994/blob/master/RESULTS.md).

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <colgroup>
      <col style={{ width: '24%' }} />
      <col style={{ width: '38%' }} />
      <col style={{ width: '38%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>What</th>
        <th>Paper</th>
        <th>Rebuild</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Wind only: best score</td>
        <td>42 until about day 3,300, then 26 from about day 4,150</td>
        <td>58 until day 6,600, then 24–25 from day 8,800</td>
      </tr>
      <tr>
        <td>Wind only: average score</td>
        <td>about -19 to -20</td>
        <td>-17.7 to -20.3</td>
      </tr>
      <tr>
        <td>Wind and festival: best score</td>
        <td>58 for most of the run</td>
        <td>42 until about day 13,000, then 26</td>
      </tr>
      <tr>
        <td>Wind and festival: average score</td>
        <td>above -12 between about days 3,000 and 5,000, later about -20</td>
        <td>above -12 from about day 8,000 to the end (about -7 to -11)</td>
      </tr>
      <tr>
        <td>Festival only</td>
        <td>communicators take over; average almost 100</td>
        <td>not run</td>
      </tr>
    </tbody>
  </table>
  </div>
<figcaption className="site-table-caption"><strong>Display 2:</strong> The paper's three cases and the rebuild, one run each (the paper ran the festival-only case twice). The paper's values are read from its text and Figures 2 and 3. The best score without signals is -12.</figcaption>
</figure>

- **Case 1 (wind-only) follows the paper closely.** One type with a high score leads for thousands of days, then a type with a lower score takes over and lasts. The average stays about 6 to 8 points below -12 (-17.7 to -20.3 after the climb), as in the paper (about -19 to -20).
- **Case 2 (wind and festival): communicators did better late in the run than in the paper.** The largest group of subpopulations still scored exactly -12, a score that shows no benefit from signals. The main communicators scored 26 and held 10–28% of the subpopulations from day 3,000 on. The type with the best score (42) never held more than 261 of the 16,384. With one run each, chance alone can explain the difference from the paper.
- **The communicators depend on signals.** A check on 2026-12-17 switched hearing off for genomes from the saved snapshots. The 42's fell to -286. The 26's fell to exactly -12, and their gain came only from trials with a predator at both ends. These are the paper's "cautious communicators". No checked genome scored above -12 without hearing. An earlier version of this page said that the long-lived champion was not shown to use signals. That was wrong: the older check looked at whether hearing starts a move, not at whether it sets the direction.
- **Speech was selective.** Individuals spoke almost only when a predator was present. Borders between territories were genetically more mixed than their interiors, as the paper describes.

So the rebuild supports the paper's first two cases: types that depend on signals evolved without a reward for the speaker, and did not take over in either run. That is consistent with the paper's account that parasites hold them back, which was not tested separately. The paper's strongest claim, that communicators take over with festivals only, has not been tested here.

**Against the site's definition of kin selection.** The paper's argument is kin selection among relatives other than offspring: signals reach nearby individuals, who tend to be relatives through local breeding, and wind moves individuals between subpopulations. Measured against the site's [definition](/evolved-cooperation/kin-selection-progress), the replication does not test it: as in the paper, there is no explicit cost for speaking in the score table, so a real net cost to the signaller was not shown; the relatedness of listeners was not measured (lineages were tracked, not relatedness); and the cases are single runs with no endpoint set in advance and no control. Its migration is movement between subpopulations, not movement in search of food, and there is no energy budget. So it is not a row in the kin-selection stepwise table.

## References

- Ackley, D. H., & Littman, M. L. (1994). "Altruism in the Evolution of Communication." In R. A. Brooks & P. Maes (Eds.), *Artificial Life IV*, 40–48. MIT Press.
- Ackley, D. H., & Littman, M. L. (1991). "Interactions Between Learning and Evolution." In C. G. Langton, C. Taylor, J. D. Farmer, & S. Rasmussen (Eds.), *Artificial Life II*, 487–509. Addison-Wesley.
- Hinton, G. E., & Nowlan, S. J. (1987). "How Learning Can Guide Evolution." *Complex Systems*, 1(3), 495–502.
