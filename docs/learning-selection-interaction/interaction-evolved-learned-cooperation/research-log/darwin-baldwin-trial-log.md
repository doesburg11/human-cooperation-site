---
id: darwin-baldwin-trial-log
title: Darwin/Baldwin Trial Log
description: A ledger of fifteen trials testing whether learning and genome selection together produce a selection-driven Baldwin loop, mostly in PredPreyGrass, with each trial's outcome and status.
sidebar_position: 7
slug: /learning-selection-interaction/darwin-baldwin-trial-log
---

# Darwin/Baldwin Trial Log

Fifteen trials, most of them in [PredPreyGrass](/learning-selection-interaction/predpreygrass), test whether within-lifetime learning and between-generation genome selection can jointly produce a real, selection-driven Baldwin loop in a predator-prey ecology — not just sustainable coexistence, but a heritable trait that drifts because of selection rather than chance. The first eleven share one architecture (a single PPO policy per species, genome as a side-channel scalar the policy does not see, except in Trial 1, whose default configuration let the policy see its speed gene); the twelfth switches architecture entirely, and runs in a rebuild of the world of Ackley & Littman (1991) instead of PredPreyGrass's own ecology — and that is where the track's first clean, statistically decisive positive result came from. The thirteenth ports that same architecture's reward-divergence question into the project's richer flagship ecology, with a null result: there the evolving reward weights were statistically indistinguishable from drift, and even with a stronger, pooled learner only 3 of 30 populations kept a large divergence in reward weights, none close to the hand-designed reward that won in competition. The fourteenth extends that architecture, in the same rebuilt world as the twelfth, toward predator–prey coevolution and replicates its advantage over evolution alone. The fifteenth returns to a shared PPO policy, in the continuous world, but lets bodies evolve: there, whether the policy keeps learning reversed the direction in which predator speed evolved at one branch point and made its rise larger at a second branch point of the same training run (a reproduction within one trajectory, not an independent replication), the project's first result in which learning changes the direction of genetic change (earlier positives showed that learning plus evolution outperforms either, not that learning steers the genes).

<div className="site-box">
  <p style={{ margin: '0' }}><strong style={{ color: '#0F3368' }}>Working definition.</strong> A trial counts as a working Darwin/Baldwin loop only if it clears all three criteria together: (1) <strong>sustainability</strong> — most episodes reach full length rather than ending early in collapse or extinction; (2) <strong>coexistence</strong> — both species persist together, neither chronically crashing nor eliminating the other; (3) <strong>selection-driven drift</strong> — the evolving trait shows genuine directional change that survives a head-to-head statistical comparison against a neutral-drift control (mutation active, reproduction decoupled from the trait), not just an eyeballed trend in a genome-mean plot.</p>
</div>

## Key Findings

- **Trial 15: learning steers body evolution, at two branch points of one training run — with Trial 12, one of the track's two strongest results.** Where Trial 12 shows that evolution and learning together outperform either, Trial 15 shows learning changing the direction in which a gene evolves: predator speed rose in all six branch runs where the shared predator policy kept learning and fell in all six where it was frozen (+0.18, exact p = 0.005, a contrast fixed in advance; +0.19 from a second branch point of the same training run). It is a Baldwin-style result under the shared-policy design, with genes the policy does observe; it does not show adaptation to speed specifically, and there is no arms race in bodies yet. Details: [Trial 15 note](#trial-15-continuous-traits) and [Learning Steers Body Evolution](/learning-selection-interaction/predpreygrass-continuous/evolving-bodies).
- **Trial 12 is the track's first clean positive result.** A per-agent genome-network architecture replicating [Ackley & Littman (1991)](/learning-selection-interaction/ackley-littman-1991), run in a rebuild of that paper's world rather than PredPreyGrass's own ecology, in 500 runs at the paper's own scale: combined evolution-and-learning significantly outperformed evolution alone, learning alone, no adaptation, and pure random behavior, **p < 0.00001 against all four (Mann-Whitney U, n = 100 per condition)** ([Trial 12 note](#trial-12-erl-baldwin)).
- None of the ten trials under the shared-policy architecture (1–10) showed selection-driven drift against a neutral control, across seven trait designs and four full real-vs-control replications (Trials 3, 4, 6 and 7): seven came back null (one at pilot level only), one rejected (predators went extinct), one paused and one stopped early. Trial 12's result is consistent with those trials having pointed at a structural limitation, rather than each trait individually being the wrong idea; Trial 15, a shared PPO policy that does see each animal's genes, suggests the limitation is the genome's lack of a direct route to behaviour rather than sharing the policy as such — see [Two structural findings](#two-structural-findings-that-outlast-any-single-trial) below.
- Sustainability and predator-prey coexistence — criteria 1 and 2 of 3 — are solved and stable across nearly every trait tried; it was specifically criterion 3 (selection-driven drift) that failed repeatedly under the shared-policy architecture.
- One trait (nuptial-gift donation rate) shows a dramatic real fitness landscape at its extremes — 0 vs. 34.5 reproduction events per 60 iterations at donation rate 0.0 vs. 1.0 — but replication stopped early after an intermediate founder value produced too few reproductions to test drift ([Trial 8 note](#trial-8-nuptial-gift)).
- A deliberately extreme positive-control trait (a 16x efficiency gradient), still under the shared-policy architecture, produced a weak predator-only signal in single-seed pilots, pointing at population size — not trait design or effect size — as a candidate constraint (a fourfold lower mutation standard deviation did not help) on *that* architecture specifically ([Trial 11 note](#trial-11-metabolic-rate-positive-control)).

## Why This Page Exists

Two other tracks on this site — the [Moran-model implementation of Nowak's five mechanisms](/evolved-cooperation/nowak-mechanisms) and the [abstract two-timescale simulations](/learning-selection-interaction/simulations) — are demonstrations that came quickly inside their original design; by the site's research framework neither reaches a cooperation level (see the [Experiment Map](/evidence-so-far#experiment-map)). This track took twelve trials to get its first clean positive result, and the path matters as much as the destination: ten trials under one architecture, spanning seven trait designs and four full real-vs-control replications, showed no selection-driven drift. One plausible reason is that the architecture had no mechanism for an individual's genome to shape its own behavior directly. Trial 12 changed the architecture, and the world with it, and produced the track's first statistically decisive result. This page logs that whole arc trial by trial, including the ten trials without a positive result that came before it — not smoothed over, because the nulls are what pointed at that possible limitation.

All work described here lives under [`predpreygrass/evolutionary/`](https://github.com/doesburg11/PredPreyGrass/tree/main/predpreygrass/evolutionary) in the sibling [PredPreyGrass](https://github.com/doesburg11/PredPreyGrass) repository. The authoritative, continuously-updated version of this log is that repository's own [`RESULTS.md`](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/RESULTS.md) — this page is a curated summary of it, not a replacement.

Modules that closed without a usable result — a null, a rejection, or a run stopped before it could produce a signal — have been moved out of the main repository into [PredPreyGrass-archive](https://github.com/doesburg11/PredPreyGrass-archive), where each keeps its full code, history, and own `RESULTS.md`. Links for those trials below point there.

## Trial-by-Trial Ledger

Each trial's number links to its note below the table, which holds the detail.

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <colgroup>
      <col style={{ width: '5%' }} />
      <col style={{ width: '24%' }} />
      <col style={{ width: '19%' }} />
      <col style={{ width: '18%' }} />
      <col style={{ width: '34%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>#</th>
        <th>Module</th>
        <th>Trait tested</th>
        <th>Verdict</th>
        <th>Note</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><a href="#trial-1-movement-frequency-genome">1</a></td>
        <td><a href="https://github.com/doesburg11/PredPreyGrass-archive/tree/main/eco_evolutionary_cadence"><code>eco_evolutionary_cadence</code></a></td>
        <td>Movement-frequency ("speed") genome</td>
        <td><strong>Rejected</strong></td>
        <td>Predators extinct in 30/30 sampled seeds.</td>
      </tr>
      <tr>
        <td><a href="#trial-2-offspring-investment-first-runs">2</a></td>
        <td><code>eco_evolutionary_investment</code> (R1–R3)</td>
        <td>Offspring-investment fraction</td>
        <td><strong>Paused</strong></td>
        <td>R1's early drift signal was never checked against a neutral-drift control.</td>
      </tr>
      <tr>
        <td><a href="#trial-3-metabolic-rate">3</a></td>
        <td><a href="https://github.com/doesburg11/PredPreyGrass-archive/tree/main/eco_evolutionary_metabolic_rate"><code>eco_evolutionary_metabolic_rate</code></a></td>
        <td>Sub-linear food→energy efficiency</td>
        <td><strong>Null</strong></td>
        <td>Full 3-seed real-vs-control replication, both species, at two gradient steepnesses.</td>
      </tr>
      <tr>
        <td><a href="#trial-4-offspring-investment-resumed">4</a></td>
        <td><a href="https://github.com/doesburg11/PredPreyGrass-archive/tree/main/eco_evolutionary_investment"><code>eco_evolutionary_investment</code></a> (R4–R7), resumed</td>
        <td>Offspring-investment fraction</td>
        <td><strong>Null</strong></td>
        <td>A real fitness gradient exists, but real-vs-control drift was statistically indistinguishable (Mann-Whitney p = 0.5–0.65).</td>
      </tr>
      <tr>
        <td><a href="#trial-5-cooperation-rate">5</a></td>
        <td><a href="https://github.com/doesburg11/PredPreyGrass-archive/tree/main/eco_evolutionary_cooperation"><code>eco_evolutionary_cooperation</code></a></td>
        <td>Cooperation rate</td>
        <td><strong>Null (pilot only)</strong></td>
        <td>Paused after a pilot-level null rather than fully replicated.</td>
      </tr>
      <tr>
        <td><a href="#trial-6-offspring-investment-at-larger-population">6</a></td>
        <td><code>eco_evolutionary_investment</code>, ~2x population</td>
        <td>Offspring-investment fraction at larger population</td>
        <td><strong>Null</strong></td>
        <td>A prey signal at n=3 did not hold at n=6 (p = 0.12) and was retracted.</td>
      </tr>
      <tr>
        <td><a href="#trial-7-metabolic-code">7</a></td>
        <td><a href="https://github.com/doesburg11/PredPreyGrass-archive/tree/main/eco_evolutionary_metabolic_code"><code>eco_evolutionary_metabolic_code</code></a></td>
        <td>CORRECT/WRONG/PLASTIC combinatorial genome</td>
        <td><strong>Null</strong></td>
        <td>Reversed on the headline metric in both species: the cleanest null of the series.</td>
      </tr>
      <tr>
        <td><a href="#reward-density-comparison">—</a></td>
        <td>Reward-density comparison (5 <a href="https://github.com/doesburg11/PredPreyGrass/tree/main/predpreygrass/non_evolutionary/discrete_space/project_reward_shaping"><code>project_reward_shaping</code></a> modules)</td>
        <td>Sparse vs. dense/shaped reward</td>
        <td><strong>Sparse wins</strong></td>
        <td>Sparse reward beat all four denser variants; two RLlib bugs were found and fixed (whether they were present in Trials 1–7 is unconfirmed).</td>
      </tr>
      <tr>
        <td><a href="#trial-8-nuptial-gift">8</a></td>
        <td><a href="https://github.com/doesburg11/PredPreyGrass-archive/tree/main/eco_evolutionary_nuptial_gift"><code>eco_evolutionary_nuptial_gift</code></a></td>
        <td>Obligate male nuptial-gift donation rate</td>
        <td><strong>Dramatic effect, replication stopped early</strong></td>
        <td>0 vs. 34.5 reproduction events/60 iterations at donation rate 0.0 vs. 1.0, but too few reproductions at 0.5 to test drift.</td>
      </tr>
      <tr>
        <td><a href="#trial-9-cultural-plasticity">9</a></td>
        <td><a href="https://github.com/doesburg11/PredPreyGrass-archive/tree/main/eco_evolutionary_cultural_plasticity"><code>eco_evolutionary_cultural_plasticity</code></a></td>
        <td>Dual-inheritance social-learning propensity</td>
        <td><strong>Null</strong></td>
        <td>Flat across all 3 real seeds; stopped before the neutral-control replication.</td>
      </tr>
      <tr>
        <td><a href="#trial-10-seasonal-cultural-plasticity">10</a></td>
        <td><a href="https://github.com/doesburg11/PredPreyGrass-archive/tree/main/eco_evolutionary_cultural_plasticity_seasonal"><code>eco_evolutionary_cultural_plasticity_seasonal</code></a></td>
        <td>Same trait, cyclical target dialect</td>
        <td><strong>Null</strong></td>
        <td>The same flat result as Trial 9 in a changing environment (one seed).</td>
      </tr>
      <tr>
        <td><a href="#trial-11-metabolic-rate-positive-control">11</a></td>
        <td><a href="https://github.com/doesburg11/PredPreyGrass/tree/main/predpreygrass/evolutionary/discrete_space/eco_evolutionary_metabolic_rate_positive_control"><code>eco_evolutionary_metabolic_rate_positive_control</code></a></td>
        <td>Deliberately extreme (16x) efficiency gradient</td>
        <td><strong>Weak signal, predator only</strong></td>
        <td>Points at population size as a candidate constraint, not effect size.</td>
      </tr>
      <tr>
        <td><a href="#trial-12-erl-baldwin">12</a></td>
        <td><a href="https://github.com/doesburg11/PredPreyGrass/tree/main/predpreygrass/evolutionary/discrete_space/eco_evolutionary_erl_baldwin"><code>eco_evolutionary_erl_baldwin</code></a></td>
        <td>Per-agent genome-network architecture, replicating Ackley &amp; Littman (1991)</td>
        <td><strong>Positive — ERL beats E, L, F, and B (p &lt; 0.00001 each)</strong></td>
        <td>500 runs at the paper's own scale; combined evolution+learning's median survival time is the step ceiling itself.</td>
      </tr>
      <tr>
        <td><a href="#trial-13-erl-flagship">13</a></td>
        <td><a href="https://github.com/doesburg11/PredPreyGrass-archive/tree/main/eco_evolutionary_erl_flagship"><code>eco_evolutionary_erl_flagship</code></a></td>
        <td>Trial 12's proximate-vs-ultimate reward question, ported to the richer flagship ecology</td>
        <td><strong>Null — evolved reward weights indistinguishable from drift; archived 2026-10-03</strong></td>
        <td>A hand-designed cautious reward won decisively once it had to compete, but this trial's evolutionary process does not reliably discover it.</td>
      </tr>
      <tr>
        <td><a href="#trial-14-erl-coevolution">14</a></td>
        <td><a href="https://github.com/doesburg11/PredPreyGrass/tree/main/predpreygrass/evolutionary/discrete_space/eco_evolutionary_erl_coevolution"><code>eco_evolutionary_erl_coevolution</code></a></td>
        <td>Trial 12's architecture extended step by step toward predator–prey coevolution</td>
        <td><strong>Positive — nature + nurture beats nature alone</strong></td>
        <td>Prey with genome and learning went extinct in 1 of 20 runs against 10 of 20 for evolution alone (p = 0.003); no coevolution yet.</td>
      </tr>
      <tr>
        <td><a href="#trial-15-continuous-traits">15</a></td>
        <td><a href="https://github.com/doesburg11/PredPreyGrass/tree/main/predpreygrass/evolutionary/continuous_space/eco_evolutionary_continuous_traits"><code>eco_evolutionary_continuous_traits</code></a></td>
        <td>Heritable top speed, view distance and field of view</td>
        <td><strong>Positive — learning changes how bodies evolve, at two branch points of one training run</strong></td>
        <td>At the first branch point, predator speed rose in all six runs where predators kept learning and fell in all six where they were frozen (+0.18, p = 0.005); learning also gave the larger rise at the second.</td>
      </tr>
    </tbody>
  </table>
</div>
<figcaption className="site-table-caption"><strong>Display 1:</strong> Every trial up to 2026-12-19, with the trait it tested and its verdict.</figcaption>
</figure>

## Trial Notes

The detail behind each row of the ledger, in the ledger's order.

### Trial 1: Movement-Frequency Genome

Predators extinct in 30/30 sampled seeds — the mechanic itself, not tuning, structurally prevented predator sustainability.

### Trial 2: Offspring Investment, First Runs

R1's early drift signal (both species) was never checked against a neutral-drift control before an unrelated checkpoint-resume bug stalled the run.

### Trial 3: Metabolic Rate

Full 3-seed real-vs-control replication (Mann-Whitney U), both species, at two gradient steepnesses; individual-level correlation also flat. This is where the trial series' rigorous replication methodology was built.

### Trial 4: Offspring Investment, Resumed

R6 (fixed-genome sweep) confirmed a real fitness gradient exists; R7, the actual selection test, found real-vs-control drift statistically indistinguishable (Mann-Whitney p = 0.5–0.65).

### Trial 5: Cooperation Rate

Paused after a pilot-level null rather than fully replicated.

### Trial 6: Offspring Investment at Larger Population

Predator: no signal. Prey: the strongest possible n=3 directional separation, read at first as a hint that population size matters; extended to n=6 (2026-10-03) it did not hold (p = 0.12), so it was retracted and the trial closed as null.

### Trial 7: Metabolic Code

The genome is a CORRECT/WRONG/PLASTIC combinatorial genome, modeled on Hinton & Nowlan (1987). Reversed on the headline metric in both species after full 3-seed replication — the cleanest null of the series; purpose-built to fix two structural gaps identified after Trial 3.

### Reward-Density Comparison

Sparse reward beat all four denser variants on reproduction rate and population balance (one training run per condition, evaluated on 3 seeds); it had no extinctions, and neither did three of the four variants (only pure dense lost a predator population). Also surfaced and fixed two silent RLlib data-integrity bugs, possibly present in Trials 1–7 (not confirmed) — see [Two structural findings](#two-structural-findings-that-outlast-any-single-trial) below.

### Trial 8: Nuptial Gift

0 vs. 34.5 reproduction events/60 iterations at donation rate 0.0 vs. 1.0 — the sharpest fitness landscape of any trait tried. But an intermediate founder value (0.5) produced only 18.6 reproduction events over a full 1000-iteration run, too few to test drift; stopped by explicit decision rather than completed.

### Trial 9: Cultural Plasticity

Flat across all 3 real seeds (plasticity stayed within ~1 founder-std of its starting value); stopped before the neutral-control replication.

### Trial 10: Seasonal Cultural Plasticity

Tested whether a *changing* environment — rather than Trial 9's static local-majority game — gives social learning a real fitness advantage. The completed seed (1000/1000 iterations) showed the same flat result as Trial 9, and the trial was closed without further seeds. Rogers' paradox (Rogers 1988) was given earlier as the explanation; that was a misreading, corrected on 2027-01-01. In his model copying does spread, until copiers do no better than individual learners. Neither trial let agents find anything out for themselves, so neither tests it.

### Trial 11: Metabolic-Rate Positive Control

Rules out "the pipeline can't detect selection at all." Rules out "effect size is the only bottleneck" — a 16x gradient should dominate fast if it were. Points at population size as a candidate constraint instead (a fourfold lower mutation standard deviation did not help).

### Trial 12: ERL Baldwin

A structurally different architecture — each agent with its own genome-initialized network and its own lifetime of local reinforcement learning, replicating [Ackley & Littman (1991)](/learning-selection-interaction/ackley-littman-1991) rather than this codebase's usual shared-PPO-policy design — was run, in a rebuild of the world that paper describes rather than PredPreyGrass's own ecology. Full 500-run comparative study (5 conditions × 100 seeds × 1,000,000-step ceiling, matching the original paper's own scale) on a from-scratch rebuild of the paper's actual world mechanics. Combined evolution and learning significantly outperformed evolution alone, learning alone, no adaptation, and pure random behavior: p < 0.00001 against all four (Mann-Whitney U, n = 100 per condition). Combined evolution+learning's median survival time is the step ceiling itself (83% of runs reached it).

Internal structure substantially reproduces the paper too — learning-alone significantly beats evolution-alone (p = 0.004); no-adaptation is statistically indistinguishable from luck (p = 0.97). One open discrepancy: evolution-alone significantly *beats* luck here (p = 0.0007), the reverse of the paper's own finding — candidate explanations recorded, not yet confirmed. A separate follow-on analysis on this same architecture, at n=30, is consistent with Singh, Lewis, Barto & Sorg (2010)'s Optimal Reward Problem: evolved reward weights concentrate on health and energy, which barely correlate with offspring; it had no neutral-drift control — see [Where Do Rewards Come From?](/learning-selection-interaction/where-do-rewards-come-from), §8.

<figure style={{ margin: '0 0 1.25rem 0', textAlign: 'center' }}>
  <div style={{ width: '100%', maxWidth: '1180px', margin: '0 auto', overflow: 'hidden' }}>
    <div className="blue-banner">
      <div className="blue-banner-title">Nature and Nurture Combined Beat Either Alone</div>
      <div className="blue-banner-subtitle">Per-seed survival time across all 500 runs of the comparative study — ERL (evolution + learning combined), L (learning alone), E (evolution alone), F (neither — no learning, no evolutionary variation), B (luck alone, random behavior); n=100 seeds each.</div>
    </div>
    <img
      src="/img/learning-selection-interaction/interaction-evolved-learned-cooperation/darwin-baldwin-trial-log/erl-survival-by-strategy.png"
      alt="Display 2: Per-seed survival time (log scale) for all 500 Trial 12 runs, grouped by condition ERL, L, E, F, B — ERL clusters at the 1,000,000-step ceiling, while the other four conditions spread across a long tail of much earlier extinctions"
      style={{ display: 'block', width: '100%', height: 'auto' }}
    />
  </div>
  <figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 2:</strong> Every one of the 500 runs behind Trial 12's ledger row, not just its medians — nature and nurture combined (ERL) piling up at the step ceiling, versus either alone (L, E), neither (F), or pure luck (B) spread across a much shorter, longer-tailed distribution.</figcaption>
</figure>

### Trial 13: ERL Flagship

**Key message: caution beats recklessness, decisively, once they actually have to compete — and beats the project's own literal fitness signal too** — a reward that makes prey reckless around predators looks fine in isolation (more total offspring, deeper lineages, from benefiting off its own predation losses' freed-up food) but was excluded outright in 9 of 10 seeds, within ~27 generations, once it competed against a cautious strategy for the same resources (in the tenth it took over), and the cautious strategy even beats flagship's own literal "+10 on reproduction" reward 27/30 times. One precision worth stating plainly: the cautious strategy was hand-designed by a human, not evolved — this trial's own evolutionary process does not reliably discover it on its own, so this shows a good reward has real power once supplied, not that evolution here is what supplies it; there's no single abstract "optimal reward" for evolution to converge on here, because a strategy's value isn't fixed in isolation (it resolves only once the actual competition is run), and because this trial's own search doesn't reliably find a good answer even when one demonstrably exists.

Only prey get an evolved reward genome; predators went through three diagnosed-in-sequence designs (frozen PPO checkpoint — didn't transfer, root-caused via action-distribution entropy; rule-based hunter — worked but unstable; centralized online-learning policy, the current default, with two reward-design bugs found and fixed along the way). Two systematic calibration sweeps and a real shared-code RNG bug fix (flagship's own spawn-fallback was silently non-reproducible by seed) preceded three independent n=15/n=30 batches at increasing generational depth (up to mean 222 generations), each showing real divergence from random init but a *different* "winning" reward channel each time.

Resolved with the project's Hunt (2006)/Lande (1976) drift-vs-selection model-fitting tool applied to per-generation `eval_weights`: across 30 seeds at mean 439 generations, Stasis is rejected 0/30 (genomes always move) but directional selection (GRW) is not reliably favored over drift (URW) for any channel, and — decisively — even where GRW wins, the sign of its trend is a near-coin-flip across independent seeds (43-57% positive, every channel). No channel shows the sign-consistency real selection would produce. Conclusion: for this feature set, there is no optimal reward function evolution converges on — the process generating the weights is statistically indistinguishable from neutral drift, not selection honing an imperfect-but-real proxy.

A follow-up positive control found no fitness difference between extreme, deliberately opposed fixed reward vectors, and an initial small-sample (n=5) behavioral check found no significant behavioral difference either — but this second finding turned out to be a false negative: a properly powered, paired recheck (n=30) found the reward genome DOES measurably reach behavior, even at the architecture's default learning rate (p=0.0155), growing to a large, highly significant effect as learning rate increases (p < 0.0001 at 5-20x). Archived 2026-10-03, after stronger pooled learning (sustained large divergence in 3 of 30 populations) and a larger population (0 of 10) did not make evolutionary reward discovery dependable; full history in the module's [README](https://github.com/doesburg11/PredPreyGrass-archive/blob/main/eco_evolutionary_erl_flagship/README.md).

### Trial 14: ERL Coevolution

Trial 12's architecture was extended step by step toward predator–prey coevolution: prey-regulated carnivores, then carnivores with a genome, then learning carnivores. With prey-regulated carnivores, prey with genome and learning went extinct in 1 of 20 runs against 10 of 20 for evolution alone (p = 0.003). Against learning alone the advantage is conditional: prey survival in a harsh world, and in an easier one carnivores died out only alongside learning-alone prey (16 of 229 against 0 of 230). Predators evolved and a better hunting strategy exists, but neither evolution from near zero nor the paper's lifetime learning reached it: no coevolution yet.

Three later analyses asked whether the innate birth-cohort policy, measured on fixed test situations, moves into new regions faster than neutral drift. The first was a pre-registered carnivore test against a separate neutral control. The second was a pre-registered prey test against neutral markers carried on the same family tree. The third was a secondary MODES-style reanalysis of the same prey data. None met its registered rule (all NOT_SHOWN). The reanalysis did find more new prey policy types for the genome than for the markers, but not a detectably higher fraction of new types. These results concern innate policies, not learned behaviour, and are not evidence that evolution stagnates ([RESULTS.md §11–13](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/eco_evolutionary_erl_coevolution/RESULTS.md); background: [Open-Ended Evolution and How to Measure It](/learning-selection-interaction/open-ended-evolution)).

### Trial 15: Continuous Traits

Heritable top speed, view distance and field of view, with one shared PPO policy per species, in the continuous world. Branched from one run into learning and frozen arms, 3 seeds each: predator speed rose in all six runs where predators kept learning and fell in all six where they were frozen (+0.18, 95% CI +0.14 to +0.22, exact p = 0.005, tested as fixed in advance); from a second branch point +0.19 (p = 0.005). With speeds set by hand and the same starting prey, extra speed paid about twice as much under the learned predator policies, which turn more of faster lineages' extra offspring into survivors; with both policies frozen, more births and lower survival largely cancel. Bodies evolved under persistent selection; with cheaper capacity both species coexisted in every test episode. Not shown: adaptation to speed specifically, generality beyond one training run; no arms race in bodies. See [Learning Steers Body Evolution](/learning-selection-interaction/predpreygrass-continuous/evolving-bodies).

## Two Structural Findings That Outlast Any Single Trial

**A shared-policy blind spot runs through Trials 1–10 — and the trial that bypassed it worked.** Every one of those trials uses a single PPO policy shared across an entire species; the genome is a side-channel scalar the policy never observes directly (Trial 1 is an exception: its default configuration let the policy see the speed gene). Apart from that, it can act on genome differences only indirectly, through population-level energy economics. Whether that architecture could support a detectable Baldwin signal at all was an open, untested hypothesis through Trial 11 (the extreme positive-control gradient) — Trial 12 tested it directly by removing the constraint entirely, giving each agent its own genome-initialized network, and got the track's first statistically decisive positive result. That doesn't retroactively prove the shared-policy architecture was *the* cause of every earlier null — many other things differ between Trial 12 and Trials 1–10 besides the policy architecture, the world itself among them — but it is consistent with the architecture, rather than any individual trait's design, being the binding constraint. Trial 15 narrows that reading: a shared PPO policy that sees each animal's own genes gave a positive result, which is consistent with sharing the policy not being the obstacle by itself (Trial 15 also differs in world, trait type and test, and comes from one training run); one plausible reading is that what Trials 2–10 lacked was a direct route from genome to behaviour (Trial 1 had one, for speed, and was also null). In the terms laid out in [What Counts as Evolution in PredPreyGrass?](/learning-selection-interaction/evolution-boundary-predpreygrass), Trials 1–10 never leave the "ecology + learning + morphological evolution" tier no matter which trait is varied, because the policy itself stays shared; Trial 12, and Trials 13 and 14 which reuse its architecture, cross into genuine behavioral (policy) evolution.

**A possible identity-conflation bug in Trials 1–7.** While investigating reward density ([note](#reward-density-comparison)), two RLlib data-integrity bugs were found: a termination-reporting timing bug, and an agent-ID reuse bug that — combined with the first — silently stitched two unrelated individuals' trajectories into one fabricated episode roughly 75% of the time an agent was born. Both were fixed in three new `base_environment_*` reward-shaping modules and later in `base_environment` itself, but no check is recorded for the `eco_evolutionary_*` trial modules, except `eco_evolutionary_nuptial_gift`, which had its own independent fix. The archived code of the base `eco_evolutionary` module and of `eco_evolutionary_cadence` (Trial 1) allocates agent IDs that are never reused, which would prevent the second bug there; the other trial modules were not checked. Whether the bug was present in, or affected, Trials 1–7 is unconfirmed: a possible confound, not an established one.

**Population size is the recurring suspect, not trait design (unconfirmed).** [Trial 11](#trial-11-metabolic-rate-positive-control) (extreme gradient) points this way (its second pilot reduced the mutation standard deviation fourfold without improvement, which gives no support for mutation noise as the main bottleneck in these single-seed pilots), and [Trial 6](#trial-6-offspring-investment-at-larger-population) (larger population) did at first, though its prey signal did not hold at n=6: Trial 11's predator/prey split is the clearest version of this — predator reproduction is tightly bottlenecked on scarce, effortful catches, where a real efficiency advantage compounds visibly; prey reproduction runs on locally-abundant grass, where the same edge barely shows up. A trait's fitness leverage may be real and still be undetectable if too few individuals reproduce per generation for an advantage to compound into visible drift.

## Status (2026-12-19) {/* #whats-next */}

- **Trial 15** (learning steers body evolution): done 2026-10-26, at two branch points of one training run. Its follow-up, giving a narrow forward field of view its own advantage ([`eco_evolutionary_continuous_fov`](https://github.com/doesburg11/PredPreyGrass/tree/main/predpreygrass/evolutionary/continuous_space/eco_evolutionary_continuous_fov)), ran and closed on 2026-10-31: predators evolved mostly binocular fields and prey panoramic ones, but no coevolution of bodies was detected; the mirror test (predators frozen) was stopped early and has no result. Still open: why predator speed fell when only predators were frozen, and a branch point outside the same training run.
- **Trial 14**: closed 2026-10-02 as positive; its three open-endedness analyses (all NOT_SHOWN) ended at their hard stop.
- **Trial 13**: archived 2026-10-03 (null; see its [trial note](#trial-13-erl-flagship)).
- **Trial 12**: the proximate-reward analysis at n=30 is in [Where Do Rewards Come From?](/learning-selection-interaction/where-do-rewards-come-from), §8. Open, with no run recorded since: the one discrepancy with the paper (evolution alone beats luck here), the genetic-assimilation crossover (not seen in one 3-million-step run, [RESULTS.md §15](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/eco_evolutionary_erl_baldwin/RESULTS.md)), and recalibration toward the paper's difficulty and vision.
- **Shared-policy traits (Trials 2–6)**: closed 2026-10-03, when Trial 6's directional prey signal did not hold at n=6. A separate population-size pilot on the shared-policy design was not run.
- **Drive-conditioned observations** (non-evolutionary, [`drive_conditioned_environment`](https://github.com/doesburg11/PredPreyGrass/tree/main/predpreygrass/non_evolutionary/discrete_space/drive_conditioned_environment)): one comparison with one seed per arm gave a 6.0% higher pooled return, mostly through predators; not replicated. The `energy_only` ablation and further seeds are implemented but not run.

## Summary

**This track now has a clean positive result for its own question, nature and nurture — but it took twelve trials and an architecture change to get there, and that path is the actual finding worth remembering.** The [Moran-model implementation of Nowak's five mechanisms](/evolved-cooperation/nowak-mechanisms) and the [abstract two-timescale ring-network simulations](/learning-selection-interaction/simulations) produced their demonstrations quickly, inside their original design, though by the research framework neither reaches a cooperation level (the Moran models test arising and lasting in different settings; the two-timescale simulations are one seed, without a rare start or named invaders; see the [Experiment Map](/evidence-so-far#experiment-map)). PredPreyGrass did not — ten trials spanning seven trait designs and four full real-vs-control replications, all under one shared-policy architecture, showed no selection-driven drift. The eventual positive result (Trial 12, p < 0.00001 against every degraded condition) came only with a per-agent architecture in a rebuild of Ackley & Littman's world, not from tuning any further trait within the old design.

**This is consistent with the site's own methodology, not a contradiction of it.** The page on [how nature and nurture combine](/nature-nurture-human-behavior#a-dual-modeling-strategy) frames a deliberate trade-off between minimal generative models (few assumptions, easier to prove something clean) and behaviorally-anchored models (richer, harder to prove anything about in isolation). The Moran and ring-network models sit firmly in the first category — small state spaces, few free parameters, results provable in tens of seeds. PredPreyGrass sits in the second — full ecological energy economics, satiation dynamics, population dynamics all entangled at once. Trial 12 left that ecology: it got its clean result in a rebuild of Ackley & Littman's world, with one adaptive species and hard-coded carnivores, and it also gave the genome a direct, individual channel to behavior, where the shared-policy design only lets it act indirectly through population-level energy economics. Both changed at once, so the result does not show which of the two made the effect visible.

**The ten prior nulls were not wasted motion — they pointed at a possible limitation.** The clearest piece of evidence for this, from before Trial 12: Trial 11's deliberately overwhelming 16x fitness gradient, still under the shared-policy architecture, produced only a weak, predator-only signal rather than failing completely or succeeding cleanly. That is what a real but structurally bottlenecked effect could look like. Trial 12 is consistent with it: with a direct channel from genome to behavior, nature and nurture combined clearly beat either alone. Because Trial 12 also changed the world, it does not confirm that the shared policy was the bottleneck.

**The Baldwin effect itself was never in question — see [The Baldwin Effect](/learning-selection-interaction/baldwin-effect) and its [worked example](/learning-selection-interaction/baldwin-effect#8-a-worked-example-modeling-the-baldwin-effect-in-multi-agent-rl) for the theoretical case, and [Nature and Nurture Combined: the Theory](/learning-selection-interaction/theory) for the abstract simulation suite, which illustrates it in a simpler setting (one seed, without evolution-only or learning-only arms).** What was open is narrower: whether a genome needs a direct behavioral channel — not just an indirect, population-level economic one — for the effect to become statistically visible at reachable population sizes. Trial 12 shows that the effect is visible with such a channel, in the rebuilt world; it does not show that the channel is needed. Genuinely open questions that remain: whether the shared-policy architecture used everywhere else in this project can be given a similar direct channel (Trial 15, where the shared policy sees each animal's genes, is a first positive case; see [Status](#whats-next)), and the handful of Trial 12-specific gaps (a calibration and one directional discrepancy against the original paper) documented in the [Trial 12 note](#trial-12-erl-baldwin) above.

## References

- Baldwin, J. M. (1896). "A New Factor in Evolution." *The American Naturalist*, 30(354), 441–451.
- Hinton, G. E., & Nowlan, S. J. (1987). "How Learning Can Guide Evolution." *Complex Systems*, 1, 495–502.
- Ackley, D., & Littman, M. (1991). "Interactions between learning and evolution." In *Artificial Life II*, 487–509.
- Ng, A. Y., Harada, D., & Russell, S. (1999). "Policy Invariance Under Reward Transformations: Theory and Application to Reward Shaping." *Proceedings of the 16th International Conference on Machine Learning (ICML)*.
- Wolpert, D. H., & Tumer, K. (1999). "An Introduction to Collective Intelligence." NASA Ames Research Center Technical Report.
- Singh, S., Lewis, R. L., Barto, A. G., & Sorg, J. (2010). "Intrinsically Motivated Reinforcement Learning: An Evolutionary Perspective." *IEEE Transactions on Autonomous Mental Development*, 2(2), 70–82.
- Rogers, A. R. (1988). "Does biology constrain culture?" *American Anthropologist*, 90(4), 819–831.
- Boyd, R., & Richerson, P. J. (1995). "Why does culture increase human adaptability?" *Ethology and Sociobiology*, 16(2), 125–143.
- Enquist, M., Eriksson, K., & Ghirlanda, S. (2007). "Critical Social Learning: A Solution to Rogers's Paradox of Nonadaptive Culture." *American Anthropologist*, 109(4), 727–734.
- Foerster, J., Farquhar, G., Afouras, T., Nardelli, N., & Whiteson, S. (2018). "Counterfactual Multi-Agent Policy Gradients." *Proceedings of the AAAI Conference on Artificial Intelligence*, 32(1).
- [PredPreyGrass repository](https://github.com/doesburg11/PredPreyGrass) — canonical code and the live [`evolutionary/RESULTS.md`](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/RESULTS.md) trial log this page summarizes.
