---
id: prosser-2022
title: Prosser (2022)
description: "Prosser's 2022 thesis on learning that acts on correlated traits: its two models, correlated behaviours and environment selection, and this site's from-scratch replication."
sidebar_position: 13
slug: /learning-selection-interaction/prosser-2022
---

import GithubLink from '@site/src/components/GithubLink';

# Prosser (2022)

<GithubLink href="https://github.com/doesburg11/Prosser2022" />

## 1. The Question the Thesis Asks

<div className="site-box">Nearly every prior model of the Baldwin effect — [Hinton & Nowlan (1987)](/learning-selection-interaction/hinton-nowlan-1987) included, and [Ackley & Littman (1991)](/learning-selection-interaction/ackley-littman-1991) too — treats behavioural or genetic traits as independent: each locus, each weight, is mutated and potentially assimilated on its own. David Prosser's 2022 PhD thesis, *The Interaction Between Lifetime Learning and Evolution* (University of Southampton), asks what changes when learning instead acts on *correlated groups* of traits, with the correlation structure itself evolving alongside the traits it links.</div>

The thesis tests this question through two different causal mechanisms rather than one, because "learning acts on correlated traits" can mean genuinely different things depending on *what* learning is allowed to touch:

- **Correlated Behaviours (CB)** — learning directly re-tests combinations of innate behaviours together, biased by their evolving genetic correlation.
- **Environment Selection (ES)** — learning never touches behaviour directly; it only selects which of several candidate environments the individual develops in, indirectly changing which selection pressure acts on its genetically-determined behaviour.

Both, the thesis argues, relax the classical necessary conditions for genetic assimilation — a cost of learning, a correlation between genotype-space and phenotype-space movement, a stable learnt target — that models like Hinton & Nowlan's depend on. Whether that relaxation looks the same for both mechanisms is the thesis's central empirical question.

## 2. The Shared Substrate

Both models are built on the same underlying object and evaluated against the same pair of synthetic landscapes.

**The correlation matrix.** A population-mean correlation matrix `B` (n×n, one entry per pair of traits) is mutated under a strong-selection-weak-mutation (SSWM) regime: one mutation is tested at a time and kept only if it doesn't reduce fitness. This is what "the correlation structure evolves" means concretely — `B` itself is heritable material, not a fixed analysis artifact computed after the fact.

**Two fitness landscapes**, both borrowed from prior evolvability literature:

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <colgroup>
      <col style={{ width: '24%' }} />
      <col style={{ width: '40%' }} />
      <col style={{ width: '36%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>Landscape</th>
        <th>Structure</th>
        <th>Optima</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Modular Constraints (MC)</strong></td>
        <td><code>m</code> blocks of <code>k</code> traits; strong (1.0) connections within a block, weak signed connections (<code>p</code>) between blocks depending on whether the blocks' targets agree</td>
        <td>Local optima wherever a block is internally resolved but disagrees with other blocks; exactly <strong>two</strong> global optima (the target phenotype and its sign-flipped complement)</td>
      </tr>
      <tr>
        <td><strong>Concentric Squares (CS)</strong></td>
        <td>Target is an image of alternating-sign concentric square rings; connections are purely local (each cell's 4 grid neighbours)</td>
        <td>No explicit block hierarchy — a counterpoint to MC's clean modular structure</td>
      </tr>
    </tbody>
  </table>
</div>
<figcaption className="site-table-caption"><strong>Display 1:</strong> The two fitness landscapes of the thesis (the replication's runs use Modular Constraints only).</figcaption>
</figure>

**Fitness function:** `w(p) = p·C·pᵀ` — quadratic in the phenotype `p`, so it rewards correctly-signed *combinations* of traits acting together, not any single trait in isolation. `C` is the landscape's constraints matrix (MC's block structure or CS's local grid). This is what makes both landscapes genuinely multi-peaked rather than Hinton & Nowlan's single spike: a block (or ring) can lock onto either sign of its own local optimum independently of its neighbours, creating real local optima a single-trait search can get stuck in.

## 3. Model A: Correlated Behaviours (CB)

`B` starts as the **identity matrix** — no correlation beyond a trait with itself. Each generation, `n` mutations are tested (not `n²`). At the thesis's problem sizes that is roughly 100× fewer tested mutations than in its own earlier model (Chapter 5, inspired by Watson, Mills & Buckley 2011), although the learning trials need extra evaluations.

**The learning rule.** Within a lifetime, learning runs `η` trial-and-error steps. Each trial picks a random focal behaviour `c`; every other behaviour `y` whose correlation with `c` exceeds a random threshold has its sign flipped to match `c` ("trait flipping"), scaled by the correlation strength. With learning, a trial's change is kept only if it's fitter than what came before; without learning, every trial's change is kept unconditionally — so the no-learning control still *expresses* correlated behaviours, it simply never discards a worse combination once tried.

**Why correlation matters here:** as `B` strengthens through evolution, learning naturally scales up from flipping single behaviours to flipping whole correlated blocks at once. That's what lets it escape local optima that trial-and-error on independent traits, one at a time, cannot — a block stuck on the wrong internal sign can be flipped as a unit rather than needing each of its `k` traits to independently mutate the right way.

**Headline effect: the Baldwin Optimizing Effect.** With learning, evolution *reliably* reaches the global fitness optimum. Without it, evolution mostly ends at local optima, and needs about 130,000 generations to get there.

## 4. Model B: Environment Selection (ES)

`B` starts at **zero** — complete absence of correlation. Each generation, `n²` mutations are tested, a substantially more expensive search than CB's `n`.

**The learning rule.** Learning never modifies behaviour. Instead, it samples `m` candidate environments and picks whichever one — once the genetically-determined behaviour has developed within it, via `η` steps of `p ← (1−τ)p + tanh(pB)` — yields the highest fitness. Without learning, only one candidate environment is available (`m = 1`), so there's nothing to select among.

**Why the usual assimilation test doesn't apply.** Genetic correlations and learning operate in genuinely different spaces here — a correlation matrix versus an environment vector — so the standard move of comparing genotype and learnt-phenotype configurations directly, which is how genetic assimilation is normally detected, has no natural analogue. The thesis instead treats the *shrinking diversity of phenotypes* produced over evolutionary time as the relevant signal that learning's influence has been absorbed into the genome.

**Headline effect: the Baldwin Expediting Effect.** Learning accelerates evolution — reaching high fitness markedly faster — but does not guarantee optimality. With small enough mutations, evolution alone also reaches the optimum reliably, about seven times more slowly.

## 5. Why the Classical Assimilation Conditions Aren't Required

The textbook account of genetic assimilation (see [The Baldwin Effect, §10](/learning-selection-interaction/baldwin-effect#10-the-counter-hypothesis-the-mayr-effect) on the Mayr effect, and Mayley's cost argument) treats three ingredients as more or less necessary: a fitness cost to learning, a correlation between movement in genotype-space and movement in phenotype-space, and a stable target for the learnt trait to be assimilated toward. The thesis argues that its models relax these conditions: learning has no cost, the usual problem of neighbourhood correlation does not arise, and the learnt outcome may change from one lifetime to the next. Both models still show a learning–evolution interaction. In the thesis's account, the evolving correlation structure makes the difference.

## 6. Why Optimizing Differs from Expediting: A Causal-Space Distinction

The two effects are easy to read as different strengths of the same thing. The thesis interprets them as two different causal routes.

- **CB is direct.** Evolution changes the correlations; learning uses those correlations to change how the behaviours themselves are expressed. So what learning finds feeds straight back into which correlations are favoured. The thesis links this direct route to the **Optimizing Effect**. In this site's own replication (§8 below), the CB model reached the global optimum in all 30 runs with learning and in none of the 30 runs without it.
- **ES is indirect.** Learning never changes behaviour. It only chooses the environment in which the behaviour develops, and so changes the selection pressure on the genes. The thesis suggests that this indirect route has a weaker effect on the long-term outcome. It links it to the **Expediting Effect**: faster progress, while evolution alone gets there too in the end.

The two models differ in more than this route, so the comparison does not show that the route causes the difference.

## 7. Why This Is a Meaningfully Different Demonstration than Hinton & Nowlan or Ackley & Littman

All three sit in the same lineage, but each isolates something the others can't:

- Hinton & Nowlan's genome is a flat 20-bit string over an all-or-nothing single-optimum landscape (one spike and a featureless plain); Ackley & Littman's specifies two neural networks in a spatial ecology (the two are compared point by point on the [Hinton & Nowlan (1987)](/learning-selection-interaction/hinton-nowlan-1987#9-why-this-is-a-meaningfully-different-demonstration-than-ackley--littman) page). Prosser's genome is neither a raw bit-string nor a network — it's a correlation matrix over traits, tested against landscapes (MC, CS) engineered to contain genuine local optima a naive search can get trapped in.
- This is the first model in the lineage where escaping a local optimum, not merely finding a gradient where none existed, is the thing learning has to accomplish — Hinton & Nowlan's landscape has no local optima to escape, and Ackley & Littman's ecology doesn't isolate the question in landscape terms at all.
- Because the thesis publishes every equation it uses, this replication is implemented directly from the thesis's own numbered equations (§4.1, §5.3, §6.2–6.3, §7.2–7.3) rather than reconstructed from a verbal description — a higher-fidelity starting point than Ackley & Littman (1991), which leaves most of its own constants unpublished.
- The link with the two older papers is in the question, not in the design. The thesis cites Ackley & Littman once, in its literature review, and its models do not build on theirs.

## 8. This Site's From-Scratch Replication

A from-scratch Python replication of both models — Correlated Behaviours and Environment Selection, against the Modular Constraints landscape — is available in the [Prosser2022](https://github.com/doesburg11/Prosser2022) repository.

**What's matched vs. simplified.** Every mutation rule, learning-trial rule, and fitness function is implemented directly from the thesis's numbered equations. One genuine correction was made during implementation: the thesis's Modular-Constraints target-phenotype formula is written with 1-indexed notation but only produces the alternating block structure described in the text (and its Figure 4.1) when implemented 0-indexed — confirmed with a dedicated test before anything was built on top of it. Not implemented: the thesis's noise-in-fitness experiments (§5.3.4's `ψ` term), the `rHN-G` connection-density variant beyond the basic version, and the Environment Selection model's analysis of which correlation type (within-block vs. between-block) learning favours over evolutionary time.

**Results at reduced scale** (the thesis itself runs up to 250,000 generations at `n=100`/`n=60`; this rebuild checks the pattern at a scale that runs in minutes):

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <colgroup>
      <col style={{ width: '40%' }} />
      <col style={{ width: '20%' }} />
      <col style={{ width: '20%' }} />
      <col style={{ width: '20%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>Model</th>
        <th>With learning</th>
        <th>Without learning</th>
        <th>Global optimum</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Correlated Behaviours (<code>n=25</code>, 4000 generations)</td>
        <td><strong>130.0</strong> (optimum reached in 30 of 30 runs)</td>
        <td>21.2 (0 of 30)</td>
        <td>130.0</td>
      </tr>
      <tr>
        <td>Environment Selection (<code>n=12</code>, 1500 generations)</td>
        <td>47.7 (20 of 30)</td>
        <td>23.9 (6 of 30)</td>
        <td>48.96</td>
      </tr>
    </tbody>
  </table>
</div>
<figcaption className="site-table-caption"><strong>Display 2:</strong> Median final fitness over 30 runs, with and without learning, at reduced scale. In brackets: runs that reached the global optimum at some point.</figcaption>
</figure>

These are the results of 30 runs per condition (2026-12-17), the number the thesis uses. The first version of this table had one run each, with the same pattern.

- **Correlated Behaviours:** with learning every run reached the optimum, and 26 of 30 were exactly at it at the end. Without learning none came close in the same 4,000 generations. This fits the thesis's Optimizing Effect.
- **Environment Selection:** with learning all 30 runs ended within 5% of the optimum, without learning 2 of 30. This fits the Expediting Effect.

The runs are much shorter than the thesis's. They show that learning is faster, not what evolution alone reaches in the long run.

**An open question, not run (checked 2026-12-19).** The repository's own results notes flag it directly: if the correlation-structure idea is tested against the [PredPreyGrass ERL Baldwin genome](/learning-selection-interaction/darwin-baldwin-trial-log), the thesis's reading suggests that it matters which of the two routes, direct or indirect, it resembles. That test hasn't been run; this repository is a faithful, standalone replication baseline, not yet a component of the PredPreyGrass work.

## References

- Prosser, D. (2022). *The Interaction Between Lifetime Learning and Evolution.* PhD thesis, University of Southampton, School of Electronics and Computer Science.
- Watson, R. A., Mills, R., & Buckley, C. L. (2011). "Global adaptation in networks of selfish components: Emergent associative memory at the system scale." *Artificial Life*, 17(3), 147–166.
- Kounios, L., Clune, J., Kouvaris, K., Wagner, G. P., Pavlicev, M., Weinreich, D. M., & Watson, R. A. (2016). "Resolving the paradox of evolvability with learning theory: How evolution learns to improve evolvability on rugged fitness landscapes." arXiv:1612.05955.
- Hinton, G. E., & Nowlan, S. J. (1987). "How Learning Can Guide Evolution." *Complex Systems*, 1(3), 495–502.
- Ackley, D. H., & Littman, M. L. (1991). "Interactions Between Learning and Evolution." In C. G. Langton, C. Taylor, J. D. Farmer, & S. Rasmussen (Eds.), *Artificial Life II*, 487–509. Addison-Wesley.
