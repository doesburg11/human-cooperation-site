---
id: kin-selection
title: "Kin Selection: the Moran Model"
description: "Kin selection in the Moran engine: Hamilton's rule, how relatedness is routed in the model, and how this model fits the site's kin-selection definition and ladder."
sidebar_label: "Kin Selection: the Moran Model"
sidebar_position: 1
slug: /evolved-cooperation/kin-selection
---

import KinSelectionLiveGrid from '@site/src/components/KinSelectionLiveGrid';
import KinSelectionComparison from '@site/src/components/KinSelectionComparison';
import GithubLink from '@site/src/components/GithubLink';

<GithubLink href="https://github.com/doesburg11/EvolvedCooperation/tree/main/moran_models/nowak_mechanisms/kin_selection" />

<div className="site-box">Kin selection is the first of Nowak's five mechanisms for the evolution of cooperation. Cooperation spreads when the benefit delivered to a recipient, weighted by genetic relatedness, exceeds the private cost paid by the actor — Hamilton's rule: $rB > C$.</div>

## How It Is Implemented Here

Relatedness is operationalised through **lineage labels**. Every site carries an inherited lineage identifier. The positive routing kernel assigns higher weight to same-lineage neighbors than to other-lineage neighbors:

$$
K^+_{j \to i} \propto
\begin{cases}
w_{\text{same}} & \text{if lineage}_j = \text{lineage}_i \\
w_{\text{other}} & \text{otherwise}
\end{cases}
$$

with row normalization applied afterward. Because offspring inherit the parent's lineage label, cooperator clusters accumulate same-lineage neighbors over time, which progressively recirculates more of the cooperative benefit back toward cooperators, a positive feedback that can speed up the spread of cooperation (later tests found that a helper keeps part of its own benefit, so this spread is weak altruism; see [Later tests](#later-tests-self-benefit-and-speed)).

### One Step

One full synchronous kin-selection update runs as follows. All sites update simultaneously.

<figure style={{ margin: '0 0 1.25rem 0' }}>
<div style={{ border: '1px solid #d6e4f5', overflow: 'hidden' }}>

<div style={{ background: '#0f3368', padding: '1rem 1.5rem' }}>
<div style={{ color: '#ffffff', fontWeight: 700, fontSize: '1.15rem', marginBottom: '0.2rem' }}>Kin Selection Simulation Step</div>
<div style={{ color: '#ccdcef', fontSize: '0.9rem' }}>One synchronous grid update from step t to step t + 1 under kin-selection routing.</div>
</div>

<div style={{ display: 'flex', borderBottom: '1px solid #d6e4f5', background: '#eaf2fb' }}>
<div style={{ width: '6px', background: '#0f3368', flexShrink: 0 }} />
<div style={{ display: 'flex', gap: '1rem', padding: '0.9rem 1.25rem', alignItems: 'flex-start', flex: 1 }}>
<div style={{ minWidth: '42px', width: '42px', height: '42px', background: '#1c4b8f', color: '#ffffff', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '1rem' }}>1</div>
<div style={{ flex: 1 }}>
<p style={{ fontWeight: 700, color: '#0f3368', margin: '0 0 0.35rem' }}>Start from the current grid state</p>

Each site stores one cooperation trait $h$ and one inherited lineage label.

</div>
</div>
</div>

<div style={{ textAlign: 'center', padding: '2px 0', color: '#1c4b8f', fontSize: '1.5rem', lineHeight: 1, borderTop: '1px solid #d6e4f5', borderBottom: '1px solid #d6e4f5', background: '#ffffff' }}>↓</div>

<div style={{ display: 'flex', borderBottom: '1px solid #d6e4f5', background: '#eaf2fb' }}>
<div style={{ width: '6px', background: '#0f3368', flexShrink: 0 }} />
<div style={{ display: 'flex', gap: '1rem', padding: '0.9rem 1.25rem', alignItems: 'flex-start', flex: 1 }}>
<div style={{ minWidth: '42px', width: '42px', height: '42px', background: '#1c4b8f', color: '#ffffff', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '1rem' }}>2</div>
<div style={{ flex: 1 }}>
<p style={{ fontWeight: 700, color: '#0f3368', margin: '0 0 0.35rem' }}>Compute cooperative output and private cost</p>

$$B_i^+ = B_{\text{plus}} \cdot h_i, \qquad C_i = C_{\text{scale}} \cdot h_i$$

</div>
</div>
</div>

<div style={{ textAlign: 'center', padding: '2px 0', color: '#1c4b8f', fontSize: '1.5rem', lineHeight: 1, borderTop: '1px solid #d6e4f5', borderBottom: '1px solid #d6e4f5', background: '#ffffff' }}>↓</div>

<div style={{ display: 'flex', borderBottom: '1px solid #d6e4f5', background: '#eaf2fb' }}>
<div style={{ width: '6px', background: '#0f3368', flexShrink: 0 }} />
<div style={{ display: 'flex', gap: '1rem', padding: '0.9rem 1.25rem', alignItems: 'flex-start', flex: 1 }}>
<div style={{ minWidth: '42px', width: '42px', height: '42px', background: '#1c4b8f', color: '#ffffff', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '1rem' }}>3</div>
<div style={{ flex: 1 }}>
<p style={{ fontWeight: 700, color: '#0f3368', margin: '0 0 0.35rem' }}>Build the kin-weighted routing kernel</p>

Assign raw weight $w_{\text{same}}$ to same-lineage neighbors and $w_{\text{other}}$ to other-lineage neighbors, then row-normalize:

$$w_{ij} = \begin{cases} w_{\text{same}} & \text{if } \text{lineage}_i = \text{lineage}_j \\ w_{\text{other}} & \text{otherwise} \end{cases} \qquad K_{ij}^+ = \frac{w_{ij}}{\sum_k w_{ik}}$$

</div>
</div>
</div>

<div style={{ textAlign: 'center', padding: '2px 0', color: '#1c4b8f', fontSize: '1.5rem', lineHeight: 1, borderTop: '1px solid #d6e4f5', borderBottom: '1px solid #d6e4f5', background: '#ffffff' }}>↓</div>

<div style={{ display: 'flex', borderBottom: '1px solid #d6e4f5', background: '#eaf2fb' }}>
<div style={{ width: '6px', background: '#0f3368', flexShrink: 0 }} />
<div style={{ display: 'flex', gap: '1rem', padding: '0.9rem 1.25rem', alignItems: 'flex-start', flex: 1 }}>
<div style={{ minWidth: '42px', width: '42px', height: '42px', background: '#1c4b8f', color: '#ffffff', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '1rem' }}>4</div>
<div style={{ flex: 1 }}>
<p style={{ fontWeight: 700, color: '#0f3368', margin: '0 0 0.35rem' }}>Accumulate lineage-weighted receipts</p>

Each site sums the kin-weighted share of cooperative benefit received from its neighbors:

$$R_i^+ = \sum_j K_{ji}^+ \cdot B_j^+$$

</div>
</div>
</div>

<div style={{ textAlign: 'center', padding: '2px 0', color: '#1c4b8f', fontSize: '1.5rem', lineHeight: 1, borderTop: '1px solid #d6e4f5', borderBottom: '1px solid #d6e4f5', background: '#ffffff' }}>↓</div>

<div style={{ display: 'flex', borderBottom: '1px solid #d6e4f5', background: '#eaf2fb' }}>
<div style={{ width: '6px', background: '#0f3368', flexShrink: 0 }} />
<div style={{ display: 'flex', gap: '1rem', padding: '0.9rem 1.25rem', alignItems: 'flex-start', flex: 1 }}>
<div style={{ minWidth: '42px', width: '42px', height: '42px', background: '#1c4b8f', color: '#ffffff', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '1rem' }}>5</div>
<div style={{ flex: 1 }}>
<p style={{ fontWeight: 700, color: '#0f3368', margin: '0 0 0.35rem' }}>Compute site fitness</p>

$$W_i = w_0 + R_i^+ - C_i$$

Baseline fitness $w_0$ dampens selection intensity.

</div>
</div>
</div>

<div style={{ textAlign: 'center', padding: '2px 0', color: '#1c4b8f', fontSize: '1.5rem', lineHeight: 1, borderTop: '1px solid #d6e4f5', borderBottom: '1px solid #d6e4f5', background: '#ffffff' }}>↓</div>

<div style={{ display: 'flex', background: '#eaf2fb' }}>
<div style={{ width: '6px', background: '#0f3368', flexShrink: 0 }} />
<div style={{ display: 'flex', gap: '1rem', padding: '0.9rem 1.25rem', alignItems: 'flex-start', flex: 1 }}>
<div style={{ minWidth: '42px', width: '42px', height: '42px', background: '#1c4b8f', color: '#ffffff', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '1rem' }}>6</div>
<div style={{ flex: 1 }}>
<p style={{ fontWeight: 700, color: '#0f3368', margin: '0 0 0.35rem' }}>Sample a local parent by softmax over fitness, copy trait and lineage</p>

Parent selection is restricted to the site's local neighborhood. The offspring inherits trait $h$ (with small Gaussian mutation) and lineage label — same-lineage clusters grow when cooperators reproduce locally.

</div>
</div>
</div>

</div>
<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 1:</strong> One synchronous kin-selection update from step <code>t</code> to step <code>t + 1</code>.</figcaption>
</figure>

Variables in Display 1 (the row-normalized weights in step 3 sum to 1 for each producer):

- $h_i$ is site $i$'s cooperation trait in [0, 1]
- $B_i^+$ is the cooperative benefit produced by site $i$
- $C_i$ is the private cost paid by site $i$
- $K_{ij}^+$ is the normalized routing weight from producer $i$ to recipient $j$
- $R_i^+$ is the total routed benefit received by site $i$
- $W_i$ is the fitness score used for local replacement
- $w_0$ is the fixed baseline fitness shared by all sites, which dampens selection intensity

### Worked Example

Consider a focal site $i$ with four von Neumann neighbors, two same-lineage (A) and two other-lineage (B):

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--bordered site-table--striped">
    <colgroup>
      <col style={{ width: '33.33%' }} />
      <col style={{ width: '33.33%' }} />
      <col style={{ width: '33.33%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>Site</th>
        <th>Lineage</th>
        <th>Trait $h$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$i$</td>
        <td>A</td>
        <td>0.8</td>
      </tr>
      <tr>
        <td>$j_1$</td>
        <td>A</td>
        <td>0.7</td>
      </tr>
      <tr>
        <td>$j_2$</td>
        <td>A</td>
        <td>0.6</td>
      </tr>
      <tr>
        <td>$j_3$</td>
        <td>B</td>
        <td>0.9</td>
      </tr>
      <tr>
        <td>$j_4$</td>
        <td>B</td>
        <td>0.5</td>
      </tr>
    </tbody>
  </table>
</div>
  <figcaption className="site-table-caption"><strong>Display 2:</strong> Worked example: trait values and lineage assignments for focal site $i$ and its four von Neumann neighbors.</figcaption>
</figure>

**Production**

$$B_i^+ = 1.0 \times 0.8 = 0.80, \qquad C_i = 0.2 \times 0.8 = 0.16$$

**Outgoing kernel row for site $i$**

Raw weights: $w_{\text{same}} = 0.8$ for $j_1, j_2$; $w_{\text{other}} = 0.2$ for $j_3, j_4$. For simplicity this example leaves out the self term: in the code the focal site belongs to its own neighbourhood and receives a same-lineage share of its own output (see [the self-routing advantage](#why-kin-bias-speeds-up-spread-the-self-routing-advantage) below), so the numbers here show only the routing between neighbours. Row sum = 2.00, so normalized weights are 0.40 for same-lineage and 0.10 for other-lineage.

**What $i$ sends**

$$i \to j_1: \ 0.80 \times 0.40 = 0.32 \qquad i \to j_3: \ 0.80 \times 0.10 = 0.08$$

Same-lineage neighbors receive 4× more benefit than other-lineage neighbors.

**What $i$ receives** (assuming symmetric neighborhood structure)

$$R_i^+ = \underbrace{0.7 \times 0.40}_{j_1} + \underbrace{0.6 \times 0.40}_{j_2} + \underbrace{0.9 \times 0.10}_{j_3} + \underbrace{0.5 \times 0.10}_{j_4} = 0.66$$

**Fitness**

$$W_i = 1.0 + 0.66 - 0.16 = 1.50$$

**Why kinship helps**

If $i$ were surrounded by four other-lineage neighbors with the same traits, all incoming weights would be 0.10:

$$R_i^+ = (0.7 + 0.6 + 0.9 + 0.5) \times 0.10 = 0.27, \qquad W_i = 1.0 + 0.27 - 0.16 = 1.11$$

The lineage cluster raises fitness from 1.11 to 1.50 in this one-step example; part of that gain is the helper's own extra self-return, which the later tests did not separate from the kin bias.

## Key Parameters

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--bordered site-table--striped">
    <colgroup>
      <col style={{ width: '33.33%' }} />
      <col style={{ width: '33.33%' }} />
      <col style={{ width: '33.33%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>Parameter</th>
        <th>Default</th>
        <th>Role</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><code>kin_weight_same_lineage</code></td>
        <td><code>0.8</code></td>
        <td>Routing weight toward same-lineage neighbors</td>
      </tr>
      <tr>
        <td><code>kin_weight_other_lineage</code></td>
        <td><code>0.2</code></td>
        <td>Routing weight toward other-lineage neighbors</td>
      </tr>
      <tr>
        <td><code>B_plus_scale</code></td>
        <td><code>1.0</code></td>
        <td>Scales cooperative benefit produced per unit trait</td>
      </tr>
      <tr>
        <td><code>C_scale</code></td>
        <td><code>0.2</code></td>
        <td>Private cost per unit trait</td>
      </tr>
    </tbody>
  </table>
</div>
  <figcaption className="site-table-caption"><strong>Display 3:</strong> Key parameters controlling kin-selection routing weights and payoff scaling.</figcaption>
</figure>

Hamilton's rule maps onto these parameters as $r \approx w_{\text{same}} / (w_{\text{same}} + w_{\text{other}})$, $B = $ `B_plus_scale`, $C = $ `C_scale`.

## Simulation Results

*Note, 2026-12-19.* "Maintenance", "spread from rare", "emerges" and "success" on this page mean that runs met this page's own thresholds; none reaches a level of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md). A run that starts with cooperation common and ends high is not an invasion test. The Nowak mechanisms as a whole are graded on the [Experiment Map](/evidence-so-far#experiment-map) (entry "Nowak mechanisms"): partial tests point to level 2 (cooperation lasts), from the threshold tests of direct and indirect reciprocity in which a rare defector lost ground, followed for one generation instead of being introduced rare and repeatedly and compared with neutral markers. Where a helper's own share of its benefit covers its cost, the help is not costly and there is no dilemma. Two other map entries link to this page and grade the later kin tests: "Kin selection, Moran and islands (steps 2 to 5)" (no level, with a dilemma: partial tests point to level 3, cooperation arises, because costly help rose from a low start in 20 of 20 runs against 0 of 20 with the gift pooled, but that control changes more than relatedness; lasts and level 1 not tested) and "Kin selection, care for own young (R1 to R4)" (no level, dilemma not measured: partial tests point to level 3, care reached the endpoint in 18 to 20 of 20 runs per step; lasts and level 1 not tested).

The [Nowak Mechanisms overview](/evolved-cooperation/nowak-mechanisms#spread-vs-maintenance) reports kin selection as **Yes** for both spread from rare and maintenance. The runs below meet this page's thresholds for both and show how the mechanism operates; the spread from a low start is weak altruism (the helper keeps part of its own benefit), which the site's [definition of kin selection](/evolved-cooperation/kin-selection-progress) counts as a warm-up.

<div className="site-box">
<strong>Robust spread from a low start.</strong> Of the five Nowak mechanisms, kin selection spread cooperation from a low start most reliably in these runs, as weak altruism (see the qualification below). It works because offspring inherit the parent's cooperative trait and stay nearby — automatically clustering cooperators together. This spatial proximity is a trivial consequence of reproduction itself, requiring no additional biological conditions. Other mechanisms that also spread cooperation from a low start (direct reciprocity with a spatial scaffold, from a seeded 5% cluster) depend on partner stability and memory that are not automatically given. The <a href="/evolved-cooperation/nowak-mechanisms#spread-vs-maintenance">Nowak Mechanisms overview</a> maps this distinction across all five mechanisms. In these runs, though, a helper keeps part of its own benefit (weak altruism) and help with a real net cost did not spread (<a href="#later-tests-self-benefit-and-speed">Later tests</a>), so by the site's <a href="/evolved-cooperation/kin-selection-progress">definition</a> this spread is step 1 of the stepwise table, a warm-up, not kin selection itself. Where costly help did spread, and how much narrower the result is with energy, limited food and births into free space, is in <a href="/evolved-cooperation/kin-selection-progress#the-ladder-in-detail">The Ladder in Detail</a>.
</div>

Scripts: [`utils/proof_of_mechanism.py`](https://github.com/doesburg11/EvolvedCooperation/blob/main/moran_models/nowak_mechanisms/kin_selection/utils/proof_of_mechanism.py) and [`well_mixed/utils/proof_of_mechanism.py`](https://github.com/doesburg11/EvolvedCooperation/blob/main/moran_models/nowak_mechanisms/kin_selection/well_mixed/utils/proof_of_mechanism.py). 5 seeds per scenario, 1000 steps each. Success threshold: mean final cooperation trait ≥ 0.60.

### Step 1 — Maintenance: Cooperation Holds When Common

Starting cooperation trait ≈ 0.90 (high), default kin bias (same-lineage weight 0.8, other-lineage weight 0.2), $B/C = 5$.

**Result: 5/5 seeds successful. Mean final trait = 0.984.**

Cooperation not only persists but rises slightly as the Moran process filters out low-trait agents. The kin-weighted routing recirculates benefit preferentially back toward same-lineage cooperators, and the population stays near maximum cooperation. At these settings a helper keeps at least as much of its own benefit as it pays (weak altruism, see [Later tests](#later-tests-self-benefit-and-speed)), so helping has no net direct cost; this is not a test of Hamilton's rule for costly help.

### Step 2 — Spread from Rare: Cooperation Spreads from a Low Start (Weak Altruism)

Starting cooperation trait ≈ 0.05 (rare), same kin bias and $B/C$ as above.

**Result: 5/5 seeds successful. Mean final trait = 0.872.**

From a starting frequency of 5%, cooperation spreads to 87% on average across seeds. Offspring inherit the parent's lineage and stay local, automatically clustering same-lineage cooperators together. The kin-biased routing then preferentially recirculates benefit within those clusters, which went with faster growth. This spread is weak altruism (no net direct cost to the helper); the label bias sped it up, but the later tests did not separate the bias from its extra self-return, and uniform routing also spread by 3000 steps ([Later tests](#later-tests-self-benefit-and-speed)). The ablation below isolates how much each component contributes.

### Step 3 — Ablations: What Breaks the Mechanism

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered">
      <colgroup>
        <col style={{ width: '30%' }} />
        <col style={{ width: '18%' }} />
        <col style={{ width: '16%' }} />
        <col style={{ width: '36%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Scenario</th>
          <th>Success rate</th>
          <th>Mean trait</th>
          <th>Interpretation</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>maintenance_common_start</td>
          <td style={{ backgroundColor: '#D6E4F5' }}>5 / 5</td>
          <td style={{ backgroundColor: '#D6E4F5' }}>0.984</td>
          <td>Maintenance threshold met. Kin-biased routing locks cooperation near maximum.</td>
        </tr>
        <tr>
          <td>spread_from_rare_kin_bias</td>
          <td style={{ backgroundColor: '#D6E4F5' }}>5 / 5</td>
          <td style={{ backgroundColor: '#D6E4F5' }}>0.872</td>
          <td>Spread threshold met from a low start. Cooperation rose from 5% in 5 of 5 seeds with kin bias.</td>
        </tr>
        <tr>
          <td>no_kin_bias_ablation (spatial)</td>
          <td style={{ backgroundColor: 'rgba(120, 170, 230, 0.16)' }}>1 / 5</td>
          <td style={{ backgroundColor: 'rgba(120, 170, 230, 0.16)' }}>0.488</td>
          <td>Equal kin weights on the same spatial grid — network reciprocity alone. Spread is partial and stochastic at this run length (1/5, against 5/5 with the kin bias); in later, longer tests uniform routing caught up. Spatial structure supported spread in these tests, faster with the kin bias.</td>
        </tr>
        <tr>
          <td>well_mixed_control (kin preference, no kin proximity)</td>
          <td style={{ backgroundColor: '#F8D7DA' }}>0 / 5</td>
          <td style={{ backgroundColor: '#F8D7DA' }}>0.006</td>
          <td>Fully connected population — kin preference active but offspring scattered globally, so no kin proximity. Indistinguishable from the no-kin-bias control (0.005). Consistent with kin proximity (provided automatically by local reproduction) being what makes the effect work in this model.</td>
        </tr>
        <tr>
          <td>below_hamiltons_rule (spatial)</td>
          <td style={{ backgroundColor: '#FFFFFF' }}>0 / 5</td>
          <td style={{ backgroundColor: '#FFFFFF' }}>0.008</td>
          <td>$B/C = 0.25$ ($rB$ &lt; $C$). Cooperation collapses from 90% to near zero, consistent with Hamilton's rule boundary within the spatial model.</td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 4:</strong> Results of steps 1 to 3, scored against this page's threshold, not a level. 5 seeds per scenario, 1000 steps. Success = mean final trait ≥ 0.60.</figcaption>
</figure>

**What the ablations show.** The no-kin-bias ablation removes lineage weighting while keeping local reproduction, leaving only the spatial assortment from offspring proximity. The result — 1/5 seeds, mean 0.488 — is the baseline from local reproduction alone. Kin-biased routing raised that to 5/5 at this run length by preferentially recirculating benefit within same-lineage clusters, including back to the helper itself; later, longer tests found uniform routing also spreading (see Later tests below). The well-mixed control shows the other side: kin preference without kin proximity produced no detectable effect (0/5, mean 0.006 — identical to the no-kin-bias well-mixed control at 0.005). Kin proximity — automatically provided by local reproduction — was required in the tested controls (well-mixed 0/5 here; global-competitor replacement 1/20 in the later tests); kin-biased routing made spread faster on top of it, without being separated from the extra self-return it brings.

### Why Kin Bias Speeds up Spread: The Self-Routing Advantage

The cluster-growth story — cooperators form patches, patches expand — explains maintenance. It does not explain why the kin-biased arm formed patches more reliably than spatial structure alone at the proof's run length. A lone cooperator on the grid surrounded entirely by other-lineage defectors would seem to gain little from kin routing.

The key is the self-routing term. Because self is always same-lineage and the neighbourhood includes self, the kernel routes approximately 50% of a cooperator's own output back to itself ($K^+_{i \to i} = w_\text{same} / (w_\text{same} + 4 \cdot w_\text{other}) = 0.8 / 1.6 = 0.5$ when all spatial neighbours are other-lineage). Fitness for that lone cooperator becomes:

$$W_i = 1 + 0.5 \cdot h_i \cdot B_\text{plus} - 0.2 \cdot h_i = 1 + 0.3 h_i > 1$$

here with the default benefit scale $B_\text{plus} = 1$ and cost $0.2 \cdot h_i$.

Even before a cluster forms, a lone cooperator on the spatial grid already outcompetes local defectors. Network reciprocity without kin bias lacks this: a lone cooperator with uniform routing gets back 0.2·h of its own benefit, exactly its cost, so it gains nothing on net and its fate is left to drift until a cluster forms. This is consistent with the kin-biased arm's faster early spread: it reached 5/5 in the proof run, against network reciprocity's stochastic 1/5, plausibly by shortening the vulnerable solo-cooperator phase; uniform routing was slower but later also spread (see below). In a well-mixed population this advantage disappears: the self-routing benefit is diffused across 575 neighbours rather than concentrated in a local neighbourhood, and the local kin-bias advantage is absent in the well-mixed control.

### Later Tests: Self-Benefit and Speed

Later matched tests (20 runs per arm, 2026-11-19) qualify the 1/5 versus 5/5 contrast above. Label-biased routing spread in 14/20 runs at 1000 steps, uniform routing in 3/20; but by 3000 steps uniform routing had also spread in 20/20 runs, as far as label-biased routing. So the label-biased arm spread faster, and these tests do not separate the bias from the extra self-return it brings; in the arm with self removed from routing (which also changes how the benefit is distributed), label-biased routing spread in 0/20 runs. With uniform routing, a lone helper keeps 0.2·h of its own benefit, exactly its cost; with the label bias it keeps 0.5·h. Where helping had a net direct cost at some number of related neighbours, it failed in every arm (0/20). The spread in this model is therefore consistent with weak altruism (no net direct cost to the helper) in a population where offspring stay near their parents; there was no sign of kin *discrimination* making costly helping pay. Details: the caveat in the [Moran kin-selection README](https://github.com/doesburg11/EvolvedCooperation/tree/main/moran_models/nowak_mechanisms/kin_selection) and the ladder's [RESULTS.md](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/kin_selection/ladder/RESULTS.md) (steps 0-0c).

### Live Simulation

Both grids below start from the **same random initial state** — roughly 5% cooperators, 18 lineages, kin bias 0.8/0.2. Left satisfies Hamilton's rule ($B/C = 5$, $rB > C$). Right violates it ($B/C = 0.2$, $rB < C$) — cost swamps benefit even with kin-biased routing. Press **Play** to watch spatial kin clusters grow on the left and collapse on the right. Press **Reset** to start a new random configuration.

<figure style={{ margin: '0 0 1.25rem 0' }}>
<KinSelectionComparison />
<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 5:</strong> Live kin-selection comparison. Both grids start from the same random initial state (~5% cooperators, 18 lineages, kin bias 0.8/0.2). Left: Hamilton's rule satisfied ($B/C = 5$, $rB$ &gt; $C$ — cooperation spreads). Right: Hamilton's rule violated ($B/C = 0.2$, $rB$ &lt; $C$ — cooperation collapses).</figcaption>
</figure>

## Ecological Counterpart

The site's definition of kin selection and the steps from this Moran model towards an ecological model are tracked on their own page, [Kin Selection: Definition and Progress](/evolved-cooperation/kin-selection-progress).

### What Counts as Kin Selection Here

The site's definition of kin selection, its goal (kin selection in a full ecological setting) and the stepwise table of which steps met their registered tests (the goal was not reached when the lines closed) are on their own page: **[Kin Selection: Definition and Progress](/evolved-cooperation/kin-selection-progress)**. In short: a result counts only if helping has a real net cost to the helper, the benefit goes to relatives by descent (own offspring included), and helping spreads from rare against a registered control. The Moran model on this page has a fixed population size and its spread from rare is weak altruism, so it is step 1 there, a warm-up; the kin selection ladder below supplies steps 2 to 5. That table also lists two published models: Kanwal and Gardner (2022) as a reference row (tested from no helping and met, consistent with kin selection among non-offspring relatives, with a fixed population size), and Mitteldorf and Wilson (2000), tested and not met.

### From the Moran Model to an Ecological Model

How far kin selection has been taken from this Moran model towards an ecological model is tracked in one place, on [Kin Selection: Definition and Progress](/evolved-cooperation/kin-selection-progress): the stepwise table, the kin selection ladder in detail ([The Ladder in Detail](/evolved-cooperation/kin-selection-progress#the-ladder-in-detail)), the earlier ecological kin-selection model, the step-5 restart, an external check and test of Kanwal and Gardner (2022) (met, consistent with kin selection among non-offspring relatives, fixed population size), Mitteldorf and Wilson's (2000) empty-site model, tested against the definition on 2026-11-25 (not met: costly help did not spread from rare), and step 5 in a ported empty-site island model after Alizon and Taylor (2008), met three times (2026-11-25/26). Both kin lines are now closed: the ladder on 2026-11-26 and the PredPreyGrass line on 2026-12-16, without a costly-help result.

## Related Models

Two separate models test kin selection outside the Moran engine: one with a visible kin cue, one with Hamilton's rule where it is exact.

### Kin Cues: The Ethnocentrism Model

The models above track lineage directly. Real organisms usually cannot see relatedness; at most they see a cue that tends to go with it. Hammond and Axelrod's (2006) ethnocentrism model is a simple test case. Agents on a 51×51 torus have an inherited colour (one of four) and two inherited flags: help neighbours of the same colour or not, and help neighbours of another colour or not. Helping costs the helper 0.01 and gives the neighbour 0.03 in chance to reproduce; offspring are placed next to the parent, and agents die at random (10% per tick), which keeps empty space available. In the original model, ethnocentrics (who help only their own colour) become the most common strategy, at about three quarters of the population.

We ported the NetLogo version of the model (Wilensky 2003) to Python, checked it against the NetLogo runs (nine experiments, no clear difference), and added a pedigree so the relatedness of neighbours can be measured. Six pre-registered experiments followed, with 30 runs per condition (60 in the last). The model's inner loops were later compiled with Numba, which made a run about 4 to 7 times faster (about 0.5–0.8 s instead of 3.4 s for a 2,000-tick run on the 51×51 grid). The random draws happen in the same order as before, so every committed run reproduces exactly, and all results below are unchanged.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered">
      <colgroup>
        <col style={{ width: '28%' }} />
        <col style={{ width: '72%' }} />
      </colgroup>
      <thead>
        <tr>
          <th>Experiment</th>
          <th>What happened</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Who is helped (standard model)</td>
          <td style={{ backgroundColor: '#D6E4F5' }}>Same-colour neighbours were usually kin: 90% shared a founder (the immigrant their line descends from), against 18% of different-colour neighbours, and 43% of same-colour neighbour pairs were at most two births apart (parent and offspring, siblings, or grandparent and grandchild). Colour worked as a strong but imperfect cue of descent.</td>
        </tr>
        <tr>
          <td>Random colour: children get a random colour, so colour no longer tracks descent</td>
          <td style={{ backgroundColor: '#D6E4F5' }}>Ethnocentrics fell from 75.5% to 12.9% of the population; strategies that help regardless of colour became more common. How often help was given hardly changed (77% vs 76% of meetings), while neighbours remained related through local birth (70% shared a founder).</td>
        </tr>
        <tr>
          <td>Random colour with own-colour meetings approximately matched: children get a random colour, but one colour is drawn far more often, so about 80% of meetings are with the own colour, as with inherited colour</td>
          <td style={{ backgroundColor: '#D6E4F5' }}>Ethnocentrics made up 32.4% of the population, against 75.5% with inherited colour and 12.9% with uniform random colour. So most of the fall under random colour remained when the mean own-colour meeting share was approximately matched (80% vs 81% of ethnocentrics’ neighbours). Altruists were again the most common strategy.</td>
        </tr>
        <tr>
          <td>Lower viscosity: offspring placed anywhere in the world with probability d</td>
          <td style={{ backgroundColor: '#F8D7DA' }}>Cooperation fell as d rose: with random colour from 76% to 4% of meetings at d = 1. Inherited colour did not prevent this: at d = 1 both colour rules gave about 4%, with egoists at about 90%. At intermediate dispersal inherited colour went with more cooperation (45% vs 29% at d = 0.25; descriptive only).</td>
        </tr>
        <tr>
          <td>Shuffle: with random colour, at the end of every tick the agents swap places at random among the occupied cells, so neighbours who meet share a founder only as often as under random mixing; offspring are still born next to their parent</td>
          <td style={{ backgroundColor: '#D6E4F5' }}>Founder sharing among neighbours who meet fell to the level of random mixing (from 0.64 above it to 0.00). Cooperation fell from 76% to 11% of meetings, and egoists rose from 8% to 76% of the population. The drop was in which strategies existed, not in whom they met: each strategy still met its own colour 25% of the time. Shuffling a tenth of the cells per tick already brought cooperation down to 22% (descriptive only).</td>
        </tr>
        <tr>
          <td>Hamilton's-rule prediction: one colour, so helping is a single inherited trait; relatedness r first measured without selection at four shuffle levels, then the benefit set so that r × benefit / cost = k</td>
          <td style={{ backgroundColor: '#D6E4F5' }}>Relatedness measured in advance predicted whether helpers became more or less common than without selection in all 8 cells far from the threshold (k = 0.5 and 2), across relatedness from 0.79 to 0.23. Near the threshold (k = 0.8 and 1.25), 6 of 8 cells went the predicted way and 2 were unclear; none went the opposite way (Display 7).</td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 6:</strong> Kin cues in the ethnocentrism model (Experiment 104 settings, 30 runs per condition; 60 in the Hamilton's-rule test). Blue: the pre-registered expectation was met (for the Hamilton's-rule test, the main hypothesis; the near-threshold one was inconclusive); red: the test that the colour cue can stand in for local birth was not met. Details and all numbers are in the module's <a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/ethnocentrism/RESULTS.md">RESULTS.md</a>.</figcaption>
</figure>

**What this adds to the picture above.** In this model, cooperation was highest when offspring stayed near their parents, so that neighbours were often related, as in the viscosity results above. With inherited colour acting as a cue of descent, help went to same-colour neighbours, who were closer kin while offspring stayed local. At full dispersal, inherited colour did not produce more cooperation than random colour: egoists of the same colour could collect help from ethnocentrics they settled next to, and cooperation fell to about 4% of meetings under both colour rules. Random colour also made same-colour meetings rarer (25% instead of 80%); bringing the average own-colour meeting share back to about 80% with still-random colour restored only part of the ethnocentric share (32% instead of 76%). Two limits apply. That third experiment matches the average meeting share, not the colour structure (one dominant colour rather than four local colour clusters), so it narrows this confound rather than removing it. The dispersal experiment changes relatedness together with how often births are blocked, how large the population grows and whom agents meet.

The shuffle experiment addresses that last limit. It keeps local birth and leaves the occupied cells occupied at each shuffle, but brings founder sharing among neighbours who meet down to the random-mixing level. Cooperation then collapsed as it did under full dispersal. Of these experiments, it is the clearest test of whether removing spatial assortment lowers cooperation. The result is consistent with cooperation being supported by assortment through local birth (the kin-selection reading). It still does not show that relatedness alone is the cause. Because strategies are inherited, neighbours also stop sharing strategies, and that cannot be separated from shared descent here. Competition among relatives for nearby empty cells changes too, and the population shrank (from about 1,620 to 870) as cooperation fell.

The last experiment asks a sharper question: not only whether helping depends on relatedness, but whether Hamilton's rule, r × benefit > cost, predicts the direction of change in the share of helpers on either side of the threshold. With one colour, helping is a single inherited trait. Relatedness r among neighbours who meet was measured first in runs without selection, at four shuffle levels, and the benefit was then set so that r × benefit / cost = k. The rule predicts that helpers become more common than in the neutral runs when k > 1, and less common when k < 1.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered">
      <thead>
        <tr>
          <th>k = r × benefit / cost</th>
          <th>r = 0.79 (no shuffle)</th>
          <th>r = 0.51</th>
          <th>r = 0.35</th>
          <th>r = 0.23</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>0.5</td><td style={{ backgroundColor: '#D6E4F5' }}>−0.11</td><td style={{ backgroundColor: '#D6E4F5' }}>−0.11</td><td style={{ backgroundColor: '#D6E4F5' }}>−0.14</td><td style={{ backgroundColor: '#D6E4F5' }}>−0.16</td></tr>
        <tr><td>0.8</td><td style={{ backgroundColor: '#D6E4F5' }}>−0.05</td><td style={{ backgroundColor: '#D6E4F5' }}>−0.07</td><td style={{ backgroundColor: '#D6E4F5' }}>−0.07</td><td style={{ backgroundColor: '#D6E4F5' }}>−0.10</td></tr>
        <tr><td>1.25</td><td style={{ backgroundColor: '#D6E4F5' }}>+0.04</td><td style={{ backgroundColor: '#D6E4F5' }}>+0.05</td><td>+0.03</td><td>+0.01</td></tr>
        <tr><td>2</td><td style={{ backgroundColor: '#D6E4F5' }}>+0.17</td><td style={{ backgroundColor: '#D6E4F5' }}>+0.21</td><td style={{ backgroundColor: '#D6E4F5' }}>+0.19</td><td style={{ backgroundColor: '#D6E4F5' }}>+0.16</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 7:</strong> Hamilton's-rule prediction test in the one-colour ethnocentrism model: share of helpers in the last 100 ticks minus the share without selection at the same relatedness (60 runs per cell). Blue: the predicted direction, with p &lt; 0.01; white: unclear. No cell went the opposite way. Details in section 7 of the module's <a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/ethnocentrism/RESULTS.md">RESULTS.md</a>.</figcaption>
</figure>

Far from the threshold the prediction held at every relatedness level. Near it, it held at the two higher relatedness levels and was unclear, but not reversed, at the two lower ones. The descriptive crossing of the helper-share difference (interpolated from the four k values) lay slightly above k = 1 and rose as relatedness fell, from about 1.02 to 1.21. This supports the pre-registered quantitative benchmark: relatedness measured in advance, with the raw payoffs, predicted the direction of the late-run change in the share of helpers far from the threshold. Two limits remain. In a lattice model like this, kin selection and spatial (network) reciprocity are two descriptions of the same process, so no result here can favour one over the other. And why the crossing lies above 1 and rises with shuffling was not tested. Relatedness under selection was somewhat lower than without it, which could explain the rise; competition among relatives for empty cells is another possible, untested contributor.

### Hamilton's Rule in a Minimal Sibling Model

The models above test kin selection in lattices and ecologies, where it is hard to tell the helper's own return, the benefit to relatives and local structure apart. As a clean reference, a minimal model checks the rule itself where it is exact: costly help to siblings, with kin association built in and global competition. It follows Primer's sibling alarm-call simulation (2021), rebuilt from the video's transcript.

Each generation, every puddle of `n` siblings visits a random tree; on one in four trees a predator waits. One random sibling notices it. A coward runs and survives while the other `n − 1` are eaten; an altruist sounds the alarm, saving the other `n − 1`, and is eaten itself with probability `c`. Survivors win homes by lottery and found the next generation (asexual: clones; sexual: two parents, each child copying one of them). So the benefit is `b = n − 1` saved siblings, the cost is `c`, and the relatedness by descent is `r = 1` (asexual) or `r = ½` (sexual). The expected one-generation change in the altruist allele's frequency `f` is then exactly `a·f(1 − f)·(b·r − c)/D` (`a` = attack probability, `D` = expected survivors per puddle), so its sign is the sign of `b·r − c`.

A tempting shortcut uses `p`, the probability that a sibling carries the altruist allele, in place of `r`. At a 50/50 start `p = 0.75`, so the shortcut predicts spread in cells where Hamilton's rule predicts loss. The registered test (pre-registered before any code) separates the two.

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <thead>
      <tr><th>Reproduction, <em>n</em>, <em>c</em></th><th><em>b·r − c</em></th><th>Shortcut <em>b·p − c</em></th><th>Runs up / down (200 generations)</th><th>One-generation change: predicted / realised</th></tr>
    </thead>
    <tbody>
      <tr><td>sexual, 3, 0.80</td><td>+0.20</td><td>+0.70</td><td>40 / 0</td><td>+0.0047 / +0.0045</td></tr>
      <tr><td>sexual, 3, 0.90</td><td>+0.10</td><td>+0.60</td><td>39 / 1</td><td>+0.0024 / +0.0022</td></tr>
      <tr><td>sexual, 3, 1.00</td><td>0</td><td>+0.50</td><td>22 / 18</td><td>0 / +0.0000</td></tr>
      <tr><td>sexual, 2, 0.30</td><td>+0.20</td><td>+0.45</td><td>40 / 0</td><td>+0.0068 / +0.0068</td></tr>
      <tr><td>sexual, 2, 0.40</td><td>+0.10</td><td>+0.35</td><td>40 / 0</td><td>+0.0034 / +0.0031</td></tr>
      <tr><td>sexual, 2, 0.50</td><td>0</td><td>+0.25</td><td>22 / 18</td><td>0 / +0.0003</td></tr>
      <tr><td><strong>sexual, 2, 0.60</strong></td><td><strong>−0.10</strong></td><td><strong>+0.15</strong></td><td><strong>1 / 39</strong></td><td>−0.0035 / −0.0036</td></tr>
      <tr><td><strong>sexual, 2, 0.70</strong></td><td><strong>−0.20</strong></td><td><strong>+0.05</strong></td><td><strong>0 / 40</strong></td><td>−0.0070 / −0.0066</td></tr>
      <tr><td>asexual, 2, 0.80</td><td>+0.20</td><td>+0.20</td><td>40 / 0</td><td>+0.0070 / +0.0067</td></tr>
      <tr><td>asexual, 2, 1.00</td><td>0</td><td>0</td><td>24 / 16</td><td>0 / +0.0003</td></tr>
    </tbody>
  </table>
</div>
<figcaption className="site-table-caption"><strong>Display 8:</strong> Hamilton's rule in the sibling alarm-call model (500 puddles, start 50/50; 40 runs of 200 generations and 4,000 one-generation runs per cell). Bold: the cells where the shortcut with <em>p</em> predicts spread and Hamilton's rule predicts loss. Every registered test held; details in the module's <a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/threshold_models/kin_selection_siblings/RESULTS.md">RESULTS.md</a>.</figcaption>
</figure>

Altruism spread wherever `b·r − c` was positive, drifted without direction where it was 0, and was lost where it was negative, including the two cells where the shortcut predicts spread. The measured relatedness between an alarm-sounder and the siblings it saved was 0.500 in every sexual cell, while the share of those siblings carrying the allele was 0.75: saving copies that are not identical by descent does not change the allele's share of a capped population. The realised one-generation change matched the exact expression in every cell. This is a demonstration under the conditions where the rule is exact, with kin association built in and competition global; it says nothing about when relatives meet or compete in an ecology, which is what the ladder tests.

## Python Module Layout

```text
moran_models/nowak_mechanisms/kin_selection/
  __init__.py
  kin_selection_model.py
  kin_selection_pygame_ui.py
  kin_selection_invasion_pygame_ui.py
  config/
    kin_selection_config.py
  utils/
    proof_of_mechanism.py
    sweep_kin_selection_phase.py
    plot_invasion_trajectories.py
  data/                       # proof, sweep and chart outputs
  well_mixed/                 # well-mixed control, no spatial structure
    __init__.py
    config/
      kin_selection_well_mixed_config.py
    utils/
      proof_of_mechanism.py
    data/
```

## Usage

```bash
./.conda/bin/python -m moran_models.nowak_mechanisms.kin_selection.kin_selection_model
```

Live viewer:

```bash
./.conda/bin/python -m moran_models.nowak_mechanisms.kin_selection.kin_selection_pygame_ui
```

Parameter sweep over kin bias and benefit-cost ratio:

```bash
./.conda/bin/python -m moran_models.nowak_mechanisms.kin_selection.utils.sweep_kin_selection_phase
```

## In Plain Terms

Read together with the ladder results on the [progress page](/evolved-cooperation/kin-selection-progress#the-ladder-in-detail), the results suggest that **cooperation spread most reliably when the benefit came back to the helper or to its own offspring**; costly help to other relatives spread only under narrower conditions. This fits the wider pattern described on the [Evolved Cooperation](/evolved-cooperation#in-plain-terms) page.

- **Moran model.** In the tested runs, helping spread from rare when the helper kept enough of its own benefit to cover its cost (weak altruism). Help with a real net cost to the helper failed in every tested arm (0/20 runs). In the [stepwise table](/evolved-cooperation/kin-selection-progress) this is step 1, a warm-up, not kin selection.
- **Beyond the Moran model.** Costly help to neighbours, care for one's own young and the free-space step (not reached on the lattice; met three times in a ported empty-site island model, 2026-11-25/26; the kin lines are closed, the PredPreyGrass line on 2026-12-16 without a costly-help result) are summarised on [Kin Selection: Definition and Progress](/evolved-cooperation/kin-selection-progress), with the ladder in detail there.
- **Kin cues.** In the ethnocentrism model, ethnocentrics (who help only their own colour) were much more common when colour tracked shared descent: 75.5% of the population, against 12.9% with random colour. How often help was given hardly changed (77% vs 76% of meetings). These comparisons do not rule out every other difference.

So, on this evidence, living among relatives went with cooperation spreading mainly where the benefit came back to the helper or its own young. These designs do not fully separate the helper's own return from the benefit to relatives or from local structure, and these are abstract models: read this as a tentative pointer, not a settled law.

## See Also

- [Spatial Altruism](/evolved-cooperation/spatial-altruism) — Mitteldorf & Wilson's (2000) baseline, no-`harshness`/no-`disease` case is a concrete historical instance of exactly the "stochastic 1/5" scenario named above in [Why kin bias speeds up spread](#why-kin-bias-speeds-up-spread-the-self-routing-advantage): a lone cooperator recaptures `1/5` of its own benefit purely because it is one of five participants in its own neighbourhood lottery, with no lineage bias at all. That paper places its threshold `b > 5c` at the boundary between weak and strong altruism, because the altruist itself enjoys `1/5` of its benefit; it can be read as Hamilton's rule `rB > C` with `r = 1/5`, which gives `b/5 > c`, i.e. `b > 5c`. Where this page's kin bias, by explicitly routing benefit toward same-lineage neighbours (and back to the helper), coincided with `5/5` success at the proof run's duration (later tests showed uniform routing could catch up), Spatial Altruism's harsher, lower-density variants (where altruist patches sustain higher local density) were described as favouring altruists through a different route entirely — differential group/patch density rather than lineage-biased routing; in its pre-registered rare-start test at harshness 0.9, though, costly help reached the endpoint in 0/50 runs, the same as the shuffled control, so no comparable boost was shown for help with a real net cost — which is also why that page's own "See Also" section treats it as closer to Group Selection than to Kin Selection once `harshness` and `disease` are turned on.

## References

- Hamilton, W. D. (1964). *The genetical evolution of social behaviour. I*. *Journal of Theoretical Biology*, 7(1), 1–16. https://doi.org/10.1016/0022-5193(64)90038-4
- Hammond, R. A., and Axelrod, R. (2006). *The evolution of ethnocentrism*. *Journal of Conflict Resolution*, 50(6), 926–936. https://doi.org/10.1177/0022002706293470
- Mitteldorf, J., and Wilson, D. S. (2000). *Population viscosity and the evolution of altruism*. *Journal of Theoretical Biology*, 204(4), 481–496. https://doi.org/10.1006/jtbi.2000.2007
- Nowak, M. A. (2006). *Five rules for the evolution of cooperation*. *Science*, 314(5805), 1560–1563. https://doi.org/10.1126/science.1133755
- Primer (2021). *Simulating the evolution of sacrificing for family* [Video]. YouTube. https://www.youtube.com/watch?v=iLX_r_WPrIw
- Taylor, P. D. (1992). *Altruism in viscous populations — an inclusive fitness model*. *Evolutionary Ecology*, 6(4), 352–356. https://doi.org/10.1007/BF02270971
- Wilensky, U. (2003). *NetLogo Ethnocentrism model*. Center for Connected Learning and Computer-Based Modeling, Northwestern University. http://ccl.northwestern.edu/netlogo/models/Ethnocentrism
