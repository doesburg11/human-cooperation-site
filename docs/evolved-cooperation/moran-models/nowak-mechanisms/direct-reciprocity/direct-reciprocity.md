---
id: direct-reciprocity
title: Direct Reciprocity
description: "Direct reciprocity in the Moran engine: cooperation sustained by repeated encounters, the re-encounter condition from Nowak (2006), and how the package implements it."
sidebar_position: 2
slug: /evolved-cooperation/direct-reciprocity
---

import GithubLink from '@site/src/components/GithubLink';

<GithubLink href="https://github.com/doesburg11/EvolvedCooperation/tree/main/moran_models/nowak_mechanisms/direct_reciprocity" />

<div className="site-box">Direct reciprocity is cooperation sustained by repeated encounters between the same individuals. A cooperator can punish a defector in the next round and reward a cooperator — but only if they meet again.</div>

## How It Is Implemented Here

The condition the models test, the payoff matrix and the strategies they use are set out below.

### The Condition

Cooperation is stable when the re-encounter probability $w$ is high enough. Nowak (2006) shows the condition is:

$$
w > \frac{T - R}{T - P}
$$

where $T$ is the temptation payoff (defecting against a cooperator), $R$ is the reward payoff (mutual cooperation), and $P$ is the punishment payoff (mutual defection).

With the default Prisoner's Dilemma payoffs ($T = 1.7$, $R = 1.0$, $P = 0.0$):

$$
w > \frac{1.7 - 1.0}{1.7 - 0.0} \approx 0.41
$$

**The re-encounter probability $w$ is the critical variable.** Everything below follows from whether it meets this threshold.

#### Stability vs. Origin — Two Separate Questions

This condition answers one specific question: *can ALLD invade a population already dominated by TFT?* If $w > 0.41$, the answer is no. TFT–TFT pairs accumulate mutual cooperation payoff ($R$ each round) and outcompete any defector that enters, because the defector's short-term gain from exploiting a cooperator is offset by the subsequent rounds of mutual punishment.

It does not answer a second, harder question: *can TFT invade a population already dominated by ALLD?*

When TFT is rare, it encounters mostly ALLD opponents. In that first interaction TFT cooperates and ALLD defects — TFT receives $S = -0.5$ while ALLD receives $T = 1.7$. TFT retaliates from the second encounter onward, so it loses no more to that partner, but it never wins the initial deficit back from it; only pairs with another TFT can make it up, and while TFT is rare in a well-mixed population such pairs are unlikely. Rare TFT rarely outcompetes common ALLD even when $w > 0.41$.

This is the core distinction: **direct reciprocity can maintain cooperation once it is common, but it cannot reliably originate cooperation from a population dominated by defectors.** The four steps below test both questions in sequence, and the results are consistent with this distinction.

#### Three Phases of Cooperation

This origin–stability distinction is an instance of a principle that runs through the Nowak mechanisms: the reciprocity conditions describe maintenance (ESS), not spread from rare, while the network and group conditions, as tested on these pages, concern a single cooperator's chance to take over. See [Nowak Mechanisms — Spread vs. maintenance](/evolved-cooperation/nowak-mechanisms#spread-vs-maintenance) for the full cross-mechanism comparison.

For direct reciprocity specifically, the three phases play out as follows. Initiation is easy — any finite population with at least two TFT agents can produce a cooperative TFT–TFT pair by chance. Spread is hard: the fitness advantage of that pair (4.0 vs. ALLD–ALLD 1.0) must survive long enough to propagate; spread from a foothold was seen under async replacement and weak selection, in runs without unconditional cooperators (ALLC). Maintenance has a clean condition: the Nowak condition $w > 0.41$ is the ESS condition, and in the well-mixed module's stability test (`coop_majority_no_allc`: 95% reciprocal, 5% ALLD, no unconditional cooperators) cooperation met the module's threshold in 100 of 100 seeds ([module README](https://github.com/doesburg11/EvolvedCooperation/blob/main/moran_models/nowak_mechanisms/direct_reciprocity/README.md)).

The simulation results below cover all three phases. Phase 3 met the module's threshold in 100 of 100 seeds, in a run that starts with cooperation common (not an invasion test). Phase 2 is stochastic: cooperation established from a 5% reciprocal foothold in 62 of 100 seeds, and from a single TFT invader in only 15 of 100. Phase 1 is not solved by the mechanism — the ignition is luck.

### Payoff Matrix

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
        <th>Actor / Partner</th>
        <th>Partner cooperates</th>
        <th>Partner defects</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Actor cooperates</strong></td>
        <td>$R$ = 1.0 (Reward)</td>
        <td>$S$ = −0.5 (Sucker)</td>
      </tr>
      <tr>
        <td><strong>Actor defects</strong></td>
        <td>$T$ = 1.7 (Temptation)</td>
        <td>$P$ = 0.0 (Punishment)</td>
      </tr>
    </tbody>
  </table>
</div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> Prisoner's Dilemma payoff matrix with default values ($T$ = 1.7, $R$ = 1.0, $S$ = −0.5, $P$ = 0.0).</figcaption>
</figure>

This satisfies $T > R > P > S$ — the standard definition of the Prisoner's Dilemma. Defection is individually tempting ($T > R$), mutual cooperation beats mutual defection ($R > P$), and defecting is the safe choice ($P > S$). The dilemma is that rational individuals defect even though both would be better off cooperating.

### Strategies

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
        <th>Strategy</th>
        <th>Full name</th>
        <th>Rule</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>ALLC</td>
        <td>Always Cooperate</td>
        <td>Cooperate unconditionally.</td>
      </tr>
      <tr>
        <td>ALLD</td>
        <td>Always Defect</td>
        <td>Defect unconditionally.</td>
      </tr>
      <tr>
        <td>TFT</td>
        <td>Tit for Tat</td>
        <td>Cooperate on the first round; then copy the partner's previous action.</td>
      </tr>
      <tr>
        <td>GTFT</td>
        <td>Generous Tit for Tat</td>
        <td>Like TFT, but forgive a defection with fixed probability.</td>
      </tr>
      <tr>
        <td>WSLS</td>
        <td>Win-Stay Lose-Shift</td>
        <td>Repeat the previous action if it paid at or above aspiration; otherwise switch.</td>
      </tr>
    </tbody>
  </table>
</div>
  <figcaption className="site-table-caption"><strong>Display 2:</strong> The five strategies implemented in the direct reciprocity models and their decision rules.</figcaption>
</figure>

## Simulation Results {/* #four-implementations */}

*Note, 2026-12-19.* "Maintenance", "spread from rare", "emerges" and "success" on this page mean that runs met this page's own thresholds; none reaches a level of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md). A run that starts with cooperation common and ends high is not an invasion test. The Nowak mechanisms as a whole are graded on the [Experiment Map](/evidence-so-far#experiment-map) (entry "Nowak mechanisms"): partial tests point to level 2 (cooperation lasts), from the threshold tests of direct and indirect reciprocity in which a rare defector lost ground, followed for one generation instead of being introduced rare and repeatedly and compared with neutral markers. Where a helper's own share of its benefit covers its cost, the help is not costly and there is no dilemma. A start from a small reciprocal cluster or foothold is spread from a foothold, which is not a level.

Four steps, on three models (the well-mixed model at two settings, then two scaffolds), test direct reciprocity progressively, adding one feature at a time.

### Step 1 — Pure Direct Reciprocity Fails

**Model:** [`well_mixed/`](https://github.com/doesburg11/EvolvedCooperation/tree/main/moran_models/nowak_mechanisms/direct_reciprocity/well_mixed) with `partner_persistence_probability = 0.0`

In a well-mixed population — where every agent can interact with any other agent with equal probability, with no spatial structure or fixed neighbors — of 200 agents with random re-pairing every step, the re-encounter probability is:

$$
w \approx \frac{1}{n - 1} \approx 0.005
$$

This is far below 0.41. Memory is useless: even if TFT punished a defector last round, it will almost certainly never meet that defector again. ALLD exploits every cooperator it encounters in round 1 and sweeps the population.

**Result: ALLD dominates. Cooperation cannot emerge.**

### Step 2 — Partner Persistence Is Necessary but Not Sufficient from a Random Start

**Model:** [`well_mixed/`](https://github.com/doesburg11/EvolvedCooperation/tree/main/moran_models/nowak_mechanisms/direct_reciprocity/well_mixed) with `partner_persistence_probability = 0.9`

`partner_persistence_probability` ($p$) is the probability that an existing pair stays together in the next step. Each step, for every pair $(i, j)$:

- with probability $p$: the pair is kept; $i$ and $j$ play together again
- with probability $1 - p$: the pair is dissolved; both agents are reshuffled into new random pairs

When $p = 0.9$, the effective re-encounter probability is $w \approx 0.9 > 0.41$. The theoretical condition is satisfied: TFT–TFT pairs that find each other can build mutual cooperation across rounds, and ALLD–TFT pairs degrade to mutual defection ($P = 0.0$ for both), removing the exploiter's advantage.

In practice, however, a simulation run of 500 steps from a random mixed start, with synchronous global replacement and strong selection, shows that ALLD still dominates. Cooperation collapses in all 5 seeds of each start tested in that run (final cooperation rate ≈0.008, ALLD frequency ≈0.99). High partner persistence is necessary for the mechanism to operate; the module's follow-up tests point to the replacement schedule and selection pressure as the bottleneck: strong selection amplifies ALLD's first-round gain, and synchronous replacement resets many pair histories before reciprocal pairs can build an advantage. With one birth and one death per step and weak selection, the same default mix (55% ALLD, 40% reciprocal, 5% ALLC) ended cooperative in 64 of 100 seeds ([module README](https://github.com/doesburg11/EvolvedCooperation/blob/main/moran_models/nowak_mechanisms/direct_reciprocity/README.md)).

This is precisely the stability vs. origin distinction playing out in simulation. The condition $w > 0.41$ is an evolutionary stability condition: it guarantees that *if the population were already dominated by TFT*, ALLD could not invade. But the population starts randomly. When TFT is rare, it mostly encounters ALLD — it cooperates in round 1, is exploited, and loses fitness before repeated interaction can compensate. ALLD spreads while TFT is still too rare to find other TFT partners. The mechanism that would protect cooperation cannot get started because there is not yet enough cooperation to protect.

Direct reciprocity, on its own, has no reliable answer to this. It is best read as a mechanism for *preserving* a cooperative norm, not a reliable one for *creating* it.

There is, however, a narrow exception under specific finite-population conditions. If replacement is asynchronous (one birth and one death per step rather than a simultaneous global reshuffle), selection is weak, partner persistence is high ($p = 0.9$), and there are no unconditional cooperators (ALLC) in the initial population, cooperation can sometimes emerge from a small reciprocal foothold. The module reads the whole process as finite-population stochastic basin crossing: by chance, a TFT–TFT pair forms in the initial random pairing, and that pair earns fitness $1.0 + 3R = 4.0$ per step while ALLD–ALLD pairs earn only $1.0 + 3P = 1.0$, a fitness gap large enough for drift and selection to sometimes push the population across the basin boundary. Proof results: starting from a 5% random reciprocal foothold (no ALLC), cooperation established in 62 of 100 seeds; starting from a single TFT invader in 199 ALLD, only 15 of 100 seeds. Both the ignition and the spread are stochastic, not a clean origin mechanism. Remove ALLC from the picture and give the right replacement dynamics, and direct reciprocity can carry cooperation from rare; but it cannot be relied upon to do so, and the origin problem is not cleanly solved.

**Result: With synchronous replacement and strong selection, cooperation does not emerge from a random start despite the condition being met; with async replacement and weak selection it emerged in 64 of 100 seeds from the default mix.** The $w > 0.41$ condition is necessary but not sufficient — it is a maintenance condition, not an emergence condition. Cooperation was reached in every seed only from a cooperative founding population (100 of 100; a maintenance test, not emergence) or on a fixed interaction graph (5 of 5 seeds, from a mixed start or a small reciprocal cluster).

### Step 3 — A Spatial Grid Fixes the Partners {/* #step-3-spatial-structure-adds-network-reciprocity */}

**Model:** [`scaffolds/spatial_clustering/`](https://github.com/doesburg11/EvolvedCooperation/tree/main/moran_models/nowak_mechanisms/direct_reciprocity/scaffolds/spatial_clustering)

Placing agents on a 2D grid and restricting both interactions and Moran replacement to local neighbors adds a second ingredient on top of direct reciprocity: a fixed set of partners, with cooperators that can sit together in spatial clusters. The module reads this as **network reciprocity** added on top of direct reciprocity, with spatial clustering also load-bearing. This page offers an alternative reading, not tested: Step 4 suggests that the permanence of the partners may do the work rather than the clustering (see the end of the [Summary](#summary)).

The grid addresses the *origin* problem — the one that direct reciprocity alone cannot solve. In a well-mixed population, rare TFT agents mostly encounter ALLD and are exploited before repeated interaction can help. On a grid, cooperators that happen to sit adjacent to one another interact mostly with each other. Within such a cluster, direct reciprocity operates effectively from the start: partners meet repeatedly, TFT–TFT pairs accumulate $R = 1.0$ each round, and the cluster grows. ALLD can only attack the cluster at its boundary, where it does gain a short-term advantage, but interior cooperators generate enough fitness to outpace boundary losses.

The two ingredients therefore work in sequence on two distinct problems:

- **The fixed grid** handles *emergence*: it creates the protected founding environment that TFT needs to become common (one plausible reading of Step 4: through partner permanence rather than clustering).
- **Direct reciprocity** (partner memory, repeated rounds) handles *maintenance*: once cooperation is established, it sustains cooperation within partnerships and punishes any defector that enters.

In the ablation tests, removing partner memory or reducing to one round per pair caused complete collapse: the grid without direct reciprocity did not sustain cooperation. Removing the grid was not ablated. Partner memory without the grid failed in the synchronous, strong-selection runs of Step 2, but not in the async weak-selection runs (64 of 100 seeds cooperative), and Step 4 shows a non-spatial fixed graph works as well.

Simulation runs of 500 steps are consistent with this. Cooperation reaches ≈98% from a random mixed start and ≈96% from a rare 5% reciprocal cluster, meeting this page's threshold in 5 of 5 seeds in both cases. Two ablation tests reveal what is essential: removing partner memory or reducing to a single round per pair both cause complete collapse (cooperation ≈0.7%, ALLD ≈99%) — similar to the well-mixed model without spatial structure (0.8–1.6%). The grid alone is not enough; memory and repeated rounds are required.

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--bordered site-table--striped">
    <colgroup>
      <col style={{ width: '34%' }} />
      <col style={{ width: '16%' }} />
      <col style={{ width: '18%' }} />
      <col style={{ width: '18%' }} />
      <col style={{ width: '14%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>Scenario</th>
        <th>Success rate</th>
        <th>Cooperation rate</th>
        <th>Reciprocal frequency</th>
        <th>ALLD</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Default mixed start</td>
        <td>1.00</td>
        <td>0.978</td>
        <td>0.893</td>
        <td>0.019</td>
      </tr>
      <tr>
        <td>Rare cluster start (5% reciprocal)</td>
        <td>1.00</td>
        <td>0.961</td>
        <td>0.889</td>
        <td>0.024</td>
      </tr>
      <tr>
        <td>No memory (ablation)</td>
        <td>0.00</td>
        <td>0.007</td>
        <td>0.008</td>
        <td>0.989</td>
      </tr>
      <tr>
        <td>One round per pair (ablation)</td>
        <td>0.00</td>
        <td>0.007</td>
        <td>0.008</td>
        <td>0.989</td>
      </tr>
    </tbody>
  </table>
</div>
  <figcaption className="site-table-caption"><strong>Display 3:</strong> Proof-of-mechanism results for the spatial clustering model (500 steps, 5 seeds each). Success criteria: cooperation ≥ 0.60, reciprocal frequency ≥ 0.50, ALLD ≤ 0.25.</figcaption>
</figure>

**Result: Cooperation met this page's threshold (≈96–98%) in 5 of 5 seeds from each starting condition tested. Removing partner memory or multiple rounds caused full collapse; removing the grid was not ablated.**

### Step 4 — A Random Fixed Graph Works as Well as a Kin-Biased One {/* #step-4-partner-permanence-not-spatial-clustering-is-the-origin-mechanism */}

**Model:** [`scaffolds/kin_clustering/`](https://github.com/doesburg11/EvolvedCooperation/tree/main/moran_models/nowak_mechanisms/direct_reciprocity/scaffolds/kin_clustering)

Step 3 showed that combining a fixed spatial graph with partner memory and multiple rounds produces robust cooperation. But it left open a question: is it the *spatial clustering* of cooperators that matters, or the *permanence* of the interaction graph itself?

To separate these, the kin-clustering scaffold replaces the 2D grid with a kin-biased interaction graph. At initialization, agents are assigned to lineages. Each agent's interaction partners are drawn with a bias toward same-lineage agents — controlled by `kin_interaction_fraction` — creating a genetic-clustering analog of the spatial grid. The graph is static (fixed at initialization, just like the grid), and all other parameters are identical to the spatial-clustering scaffold: same discrete strategies, same PD payoffs, same partner memory and replacement rule.

The result surprises and clarifies. Cooperation met the threshold from a random mixed start in 5 of 5 seeds. But when `kin_interaction_fraction` is set to 0.0 — removing all kin bias so the interaction graph is purely random — cooperation still emerges just as strongly (99.1%). A random fixed graph is sufficient.

A random fixed graph (replacement still local on the graph) worked as well as the kin-biased one in 5 of 5 seeds from a mixed start. One plausible reading (this page's, not the module's) is that **partner permanence** rather than kin clustering does the work; origin from rare on a random graph, and the role of clustering through local replacement (which this ablation keeps), were not tested. On that reading, what Step 3's grid accomplished was not the clustering of cooperators but the locking of interaction pairs. When the same agents face each other every step, a TFT agent that is exploited by ALLD in round 1 locks ALLD into mutual defection ($P = 0$) from round 2 onward, for as long as both occupants stay. Fixed edges do not stop all renewed exploitation: when a site is replaced, memory toward the newcomer is reset to cooperation (`reset_memory_on_replacement`), so ALLD can exploit a new neighbour once. Meanwhile TFT–TFT pairs keep accumulating $R = 1.0$ each round. TFT outcompetes ALLD in fitness not through clustering but through holding the punishment in place between the same occupants.

One plausible reading, not tested, of why Step 2's p = 0.9 fell short: with a 10% dissolution probability each step, ALLD could occasionally be reshuffled to a new cooperator and reset the exploitation cycle, which a static graph would prevent. The module itself points to synchronous replacement and strong selection, and Step 2 and Step 4 also differ in replacement (global vs. local), population size (200 vs. 576) and partners per agent (1 vs. 4); no run varied p alone.

The ablation tests confirm the same conclusions as in Step 3: memory is necessary (without it, cooperation collapses to ≈1.2%) and multiple rounds are necessary (one round per pair also collapses to ≈1.2%). The kin bias itself is not among the necessary conditions.

Measured against the site's [definition of kin selection](/evolved-cooperation/kin-selection-progress), this scaffold is not a kin-selection test: the kin bias was not needed, and the benefit is routed through reciprocal exchange rather than to relatives. It therefore has no place in that page's stepwise table.

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--bordered site-table--striped">
    <colgroup>
      <col style={{ width: '34%' }} />
      <col style={{ width: '16%' }} />
      <col style={{ width: '18%' }} />
      <col style={{ width: '18%' }} />
      <col style={{ width: '14%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>Scenario</th>
        <th>Success rate</th>
        <th>Cooperation rate</th>
        <th>Reciprocal frequency</th>
        <th>ALLD</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Default mixed start</td>
        <td>1.00</td>
        <td>0.977</td>
        <td>0.883</td>
        <td>0.022</td>
      </tr>
      <tr>
        <td>Rare lineage start (5% reciprocal)</td>
        <td>1.00</td>
        <td>0.988</td>
        <td>0.839</td>
        <td>0.021</td>
      </tr>
      <tr>
        <td>No memory (ablation)</td>
        <td>0.00</td>
        <td>0.012</td>
        <td>0.008</td>
        <td>0.990</td>
      </tr>
      <tr>
        <td>One round per pair (ablation)</td>
        <td>0.00</td>
        <td>0.012</td>
        <td>0.008</td>
        <td>0.990</td>
      </tr>
      <tr>
        <td>No kin bias — random fixed graph (ablation)</td>
        <td>1.00</td>
        <td>0.991</td>
        <td>0.880</td>
        <td>0.010</td>
      </tr>
    </tbody>
  </table>
</div>
  <figcaption className="site-table-caption"><strong>Display 4:</strong> Proof-of-mechanism results for the kin-clustering model (500 steps, 5 seeds each). Success criteria: cooperation ≥ 0.60, reciprocal frequency ≥ 0.50, ALLD ≤ 0.25.</figcaption>
</figure>

**Result: Cooperation met this page's threshold (≈98–99%) in 5 of 5 seeds under each starting condition tested, with or without kin bias, from mixed starts. One plausible reading is that partner permanence — a static interaction graph — does the work; origin from rare on a random graph was not tested. Removing memory or multiple rounds causes full collapse regardless of graph structure.**

### Threshold Test of w > c/b

A separate minimal model checks the rule itself. Tit-for-Tat (TFT) and Always-Defect (ALLD) play the repeated donation game in a well-mixed population of 1,000: every pair meets once per generation, a cooperating player pays `c` = 1 and the partner gains `b`, and after each round another follows with probability `w`. Fitness is `1 + 0.1·(average payoff)`, and the next generation is drawn in proportion to fitness (Wright-Fisher). From the expected payoffs, a rare ALLD (1% of the population) gains ground exactly when `w` is below `w* = 1 − (b − c)(N − n − 1)/(b(N − n) + c·n)`, which is 0.336 for `b` = 3 and 0.503 for `b` = 2, within 0.003 of Nowak's `c/b`. The same payoffs say a rare TFT (1%) can spread only if `w` exceeds about 0.98 for `b` = 3 and 0.99 for `b` = 2. Each cell has 20,000 one-generation runs from each start.

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <thead>
      <tr><th><em>b</em> (<em>c/b</em>)</th><th><em>w</em></th><th>Rare ALLD: change per generation</th><th>Predicted</th><th>Rare TFT: change per generation</th></tr>
    </thead>
    <tbody>
      <tr><td>3 (0.333)</td><td>0.15</td><td>+0.00049</td><td>+0.00053</td><td>−0.00093</td></tr>
      <tr><td>3 (0.333)</td><td>0.25</td><td>+0.00030</td><td>+0.00027</td><td>−0.00099</td></tr>
      <tr><td>3 (0.333)</td><td>0.30</td><td>+0.00010</td><td>+0.00012</td><td>−0.00101</td></tr>
      <tr><td>3 (0.333)</td><td>0.375</td><td>−0.00015</td><td>−0.00014</td><td>−0.00095</td></tr>
      <tr><td>3 (0.333)</td><td>0.45</td><td>−0.00045</td><td>−0.00045</td><td>−0.00100</td></tr>
      <tr><td>3 (0.333)</td><td>0.55</td><td>−0.00098</td><td>−0.00098</td><td>−0.00097</td></tr>
      <tr><td>2 (0.5)</td><td>0.30</td><td>+0.00051</td><td>+0.00050</td><td>−0.00101</td></tr>
      <tr><td>2 (0.5)</td><td>0.40</td><td>+0.00029</td><td>+0.00029</td><td>−0.00102</td></tr>
      <tr><td>2 (0.5)</td><td>0.45</td><td>+0.00020</td><td>+0.00016</td><td>−0.00098</td></tr>
      <tr><td>2 (0.5)</td><td>0.55</td><td>−0.00023</td><td>−0.00017</td><td>−0.00099</td></tr>
      <tr><td>2 (0.5)</td><td>0.60</td><td>−0.00038</td><td>−0.00038</td><td>−0.00098</td></tr>
      <tr><td>2 (0.5)</td><td>0.70</td><td>−0.00100</td><td>−0.00098</td><td>−0.00096</td></tr>
    </tbody>
  </table>
</div>
<figcaption className="site-table-caption"><strong>Display 5:</strong> TFT against ALLD in a well-mixed population of 1,000: mean one-generation change in frequency of a rare ALLD and of a rare TFT (each starting at 1%), with the expected-payoff prediction for ALLD. Details and intervals in the module's <a href="https://github.com/doesburg11/EvolvedCooperation/blob/main/threshold_models/direct_reciprocity_tft/RESULTS.md">RESULTS.md</a>.</figcaption>
</figure>

The rule held as registered. A rare ALLD rose in every cell below `w*` and fell in every cell above it, including the two cells on either side of 0.336, and the size of the change matched the prediction in 11 of 12 cells. A rare TFT lost about a tenth of its share per generation at every tested `w`: alone among defectors, it pays `c` in the first round against almost every partner and is repaid by almost none. The condition `w > c/b` is therefore a maintenance condition, as the steps above found in the richer models: once common, TFT holds; it does not get started on its own.

## Ecological Counterpart

The EvolvedCooperation repository also has an [ecological version](https://github.com/doesburg11/EvolvedCooperation/tree/main/ecological_models/nowak_mechanisms/direct_reciprocity) of direct reciprocity: a well-mixed population with births, deaths, energy budgets and sexual reproduction, a continuous inherited helping trait instead of discrete strategies, and dyadic partnerships with partner memory and conditional dissolution. Starting from 10% rare helpers, it passed its 10 proof-of-mechanism scenarios (5 seeds, 500 steps each), but the effect was the weakest of the five ecological Nowak models: the frequency of high helpers (the invasion measure) rose by 0.041, while the mean helping trait barely moved (+0.001).

Its ablations point the same way as the Moran results above, on average: with partners reshuffled every step the high-helper frequency fell by 0.038, and with memory frozen it stayed nearly flat (−0.002), against the rise of 0.041 in the baseline. These are means over 5 seeds, and the seeds differ more than the scenarios do (the baseline itself ran from −0.13 to +0.12, rising in 4 of 5 seeds). So the runs are consistent with partner fidelity and memory both mattering; they do not demonstrate it. Longer partnerships (persistence 0.97) gave about the same mean rise as the baseline (+0.049 against +0.041), with a lower value than the baseline in 4 of the 5 seeds, so these runs do not show a best partnership length (corrected 2026-12-18; this page said they did). Very long partnerships (0.99) and a higher benefit per step lowered the high-helper frequency in exploratory runs that are not in the proof table (a rerun on 2026-12-18: −0.042 and −0.051, below the baseline in 4 of 5 seeds each). The module's explanation, that a cooperator stays locked with a defector for longer before memory lets it leave, was not measured. Like the Moran model, this shows a modest rise in high-helper frequency from a 10% foothold under the right partnership structure, not a substantial spread of the helping trait or a reliable origin of cooperation.

**Stepwise ladder.** A separate, pre-registered ladder rebuilds direct reciprocity one ingredient at a time, from the async Moran model above towards a predator-prey-grass ecology in which solo hunters share catches with partners they remember. The base model reproduces the model above. Stages 1 to 5 are each tested against a shuffled-memory control, in which every reciprocal read uses the record of a random other partner, and each met the pass rule with 100/100 test runs against 0/100 shuffled: the control itself, donation payoffs, one-way acts taken in turn, failed help (the forgiving GTFT became dominant) and mutation. Stage 6 repeated stage 5 with 2,000 instead of 200 individuals and also met (100/100 against 0/100), and stage 7, which limits each individual's memory to its 5 most recent partners, met as well (100/100 against 0/100), and so did stage 8, in which reproduction depends on an energy store averaged over recent steps (100/100 against 0/100), stage 9, in which a birth costs the parent energy (100/100 against 0/100), stage 10, in which food arrives at random individuals instead of as a fixed income (100/100 against 0/100), stage 11, in which the same food arrives as catches of 20 units (100/100 against 0/100), and stage 12, in which an individual whose energy store falls below a line dies and is replaced (100/100 against 0/100). The later stages were also met, each against the shuffled control: a population size that follows food (stage 13), a grid with random movement and births on the parent's cell (stages 14 and 15), food from grass (stage 16), and predators that catch prey which breed, move, eat grass and starve (stages 17 to 20); from stage 14 on the results are reported as consistent with direct reciprocity, and the slow-movement side check was not met. The ladder was closed on 2026-12-08: every met stage assumes that a gift is worth three times its cost; gift rules for the step without that benefit were piloted three times and none kept reciprocity (the two pilots with gifts that only move energy lost to defectors; the first still kept the three-to-one benefit), so the last step, the predator-prey-grass implementation, was not built. A port into the PredPreyGrass world then stopped at its first screen, and a further stage, gifts tied to a catch (stage 21), was piloted only: gifts allowed only in the step after a catch or within 3 steps did not hold, a 7-step window held in 3 of 3 runs per arm, and the registered run was not made. Direct reciprocity is not established in the PredPreyGrass world. See [Direct Reciprocity: Definition and Progress](/evolved-cooperation/direct-reciprocity-progress).

## Python Module Layout

```text
moran_models/nowak_mechanisms/direct_reciprocity/
  __init__.py
  well_mixed/                       # steps 1 and 2
    __init__.py
    direct_reciprocity_well_mixed_model.py
    direct_reciprocity_well_mixed_async_model.py
    direct_reciprocity_well_mixed_pygame_ui.py
    direct_reciprocity_well_mixed_grid_pygame_ui.py
    direct_reciprocity_well_mixed_linked_pygame_ui.py
    config/
      direct_reciprocity_well_mixed_config.py
      direct_reciprocity_well_mixed_async_config.py
    utils/
      proof_of_mechanism.py
      proof_stability_vs_invasion.py
      proof_sync_vs_async_replacement.py
    data/
  scaffolds/
    spatial_clustering/             # step 3
      spatial_clustering_model.py
      spatial_clustering_pygame_ui.py
      config/
        spatial_clustering_config.py
      utils/
        proof_of_mechanism.py
      data/
    kin_clustering/                 # step 4
      kin_clustering_model.py
      config/
        kin_clustering_config.py
      utils/
        proof_of_mechanism.py
      data/
```

## Usage

```bash
./.conda/bin/python -m moran_models.nowak_mechanisms.direct_reciprocity.well_mixed.direct_reciprocity_well_mixed_model
./.conda/bin/python -m moran_models.nowak_mechanisms.direct_reciprocity.well_mixed.direct_reciprocity_well_mixed_async_model
```

Live viewer:

```bash
./.conda/bin/python -m moran_models.nowak_mechanisms.direct_reciprocity.well_mixed.direct_reciprocity_well_mixed_pygame_ui
```

Proof scenarios:

```bash
./.conda/bin/python -m moran_models.nowak_mechanisms.direct_reciprocity.well_mixed.utils.proof_of_mechanism
./.conda/bin/python -m moran_models.nowak_mechanisms.direct_reciprocity.scaffolds.spatial_clustering.utils.proof_of_mechanism
```

## Summary

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--bordered site-table--striped">
    <colgroup>
      <col style={{ width: '20%' }} />
      <col style={{ width: '20%' }} />
      <col style={{ width: '20%' }} />
      <col style={{ width: '20%' }} />
      <col style={{ width: '20%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>Property</th>
        <th>well_mixed p = 0.0</th>
        <th>well_mixed p = 0.9</th>
        <th>spatial_clustering</th>
        <th>kin_clustering</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Re-encounter probability w</td>
        <td>≈0.005</td>
        <td>≈0.9</td>
        <td>High (fixed neighbours; occupants change on replacement)</td>
        <td>High (fixed graph; occupants change on replacement)</td>
      </tr>
      <tr>
        <td>Condition w &gt; 0.41</td>
        <td>No</td>
        <td>Yes</td>
        <td>Yes</td>
        <td>Yes</td>
      </tr>
      <tr>
        <td>Static interaction graph</td>
        <td>No</td>
        <td>No</td>
        <td>Yes (grid)</td>
        <td>Yes (kin graph)</td>
      </tr>
      <tr>
        <td>Active mechanisms</td>
        <td>None</td>
        <td>Direct reciprocity</td>
        <td>Direct + network reciprocity (module); partner permanence + direct reciprocity (this page's reading)</td>
        <td>Fixed graph + direct reciprocity (partner permanence on this page's reading)</td>
      </tr>
      <tr>
        <td>Cooperation emerges</td>
        <td>No</td>
        <td>Sync, strong selection: no (collapses); async, weak: 64/100 seeds from the default mix</td>
        <td>Yes (≈96–98%)</td>
        <td>Yes (≈98–99%)</td>
      </tr>
    </tbody>
  </table>
</div>
  <figcaption className="site-table-caption"><strong>Display 6:</strong> Outcome comparison across all four direct reciprocity implementations (discrete strategies, Prisoner's Dilemma payoffs).</figcaption>
</figure>

The shared feature of the two models that met this page's threshold in every seed is a static interaction graph (fixed neighbours, high re-encounter probability). The kin_clustering no-kin-bias ablation (random fixed graph) produces the same outcome as the full kin-biased model, consistent with partner permanence being the load-bearing mechanism in these runs; clustering through local replacement on the graph was not removed.

The four steps together tell a single, coherent story — but it is not the story that a naive reading of the condition $w > 0.41$ would suggest.

**Direct reciprocity is a maintenance mechanism, not an origin mechanism.** The theoretical condition describes when a cooperating population resists invasion — when TFT is already common, when cooperative pairs already exist, when the norm is already in place. It says nothing about how that norm arrived. Step 1 and Step 2 make this concrete: even when $w$ is well above the threshold, ALLD dominates a random starting population under synchronous replacement and strong selection, and under async replacement and weak selection cooperation emerges only in some seeds. The mechanism that would protect cooperation cannot activate because it has nothing yet to protect.

This reveals a general principle that holds across evolutionary game theory. Evolutionary stability (ESS) and evolutionary origin are separate questions with separate answers. A strategy can be an ESS — impossible to invade once fixed — while simultaneously being unable to invade from rare. TFT is exactly such a strategy in a well-mixed population. It is both stable when common and rarely able to spread when rare (15 of 100 seeds for a single TFT here). Proving that direct reciprocity can sustain cooperation is therefore not the same as explaining how cooperation got started.

**Step 4 sharpens what Steps 1–3 revealed.** Step 3 showed that a spatial grid combined with partner memory and multiple rounds produces high cooperation in 5 of 5 seeds — but it left open whether it was the *clustering* of cooperators or the *permanence* of the interaction graph that mattered. Step 4 bears on this: the kin-clustering scaffold with zero kin bias (a purely random fixed graph) produces cooperation just as strongly as the kin-biased version. One plausible reading is that **partner permanence** — a static interaction graph — matters more than clustering; but local replacement on the graph was kept, so clustering through replacement was not removed, and origin from rare on a random graph was not tested.

One plausible reading of the logic: with a static graph, a TFT agent exploited by ALLD in round 1 locks ALLD into mutual defection ($P = 0$) from round 2 onward, for as long as both occupants stay (replacement resets memory, so a newcomer can be exploited once). TFT–TFT pairs keep accumulating $R = 1.0$ each round. TFT outcompetes ALLD in fitness not through geographic or genetic clustering but through holding the punishment in place between the same occupants. On this reading, Step 2's $p = 0.9$ may have fallen short because a 10% dissolution probability per step lets ALLD occasionally refresh the exploitation cycle against a new cooperating partner; this is untested, the module points to replacement schedule and selection pressure instead, and the models differ in several other respects.

**On this reading, what is required is partner permanence plus direct reciprocity.** Partner permanence would address the *origin* problem: it prevents ALLD from escaping the consequences of exploiting TFT. Direct reciprocity (partner memory + multiple rounds) solves the *maintenance* problem: it sustains cooperation within established pairs and ensures that TFT–TFT interactions remain more profitable than TFT–ALLD interactions. In the ablation tests of Steps 3 and 4, removing memory or repeated rounds caused full collapse; removing the fixed graph was not ablated.

The module itself reads the grid as network reciprocity acting together with direct reciprocity. This page's alternative reading, which is untested, distinguishes the two. Nowak's network reciprocity operates through spatial clustering *without* memory: cooperators survive on a lattice as long as the benefit-to-cost ratio exceeds the degree, $b/c > k$. Our payoffs ($T = 1.7$, $R = 1.0$, $P = 0.0$, $S = -0.5$) are not a donation game, so no single $b/c$ follows from them, and no comparison with $k = 4$ was made. The no-memory ablation is consistent with this reading: even on a static graph, removing partner memory caused full collapse. On this reading, the static graph does not supply cooperation through network reciprocity in Nowak's sense; it supplies a high re-encounter probability (fixed neighbours, though occupants change on replacement) that lets Nowak's Rule 2 (direct reciprocity) work, so the graph would be the delivery mechanism for Rule 2 rather than an independent instance of Rule 4. The module's own reading, network reciprocity plus direct reciprocity with spatial clustering also load-bearing, was not ruled out: no run removed clustering while keeping fixed partners and local replacement.

This suggests a possible biological reading, as a hypothesis rather than a result of these abstract models. In early human populations, small stable bands — where the same individuals interacted repeatedly over long periods — may have provided the partner permanence that makes direct reciprocity viable as a maintenance mechanism, and the bands themselves (created by geography, kinship, or social structure) may have acted as the origin mechanism. In these models, no single mechanism did everything: a fixed interaction graph (partner permanence, on this page's reading) enabled direct reciprocity, which then protected cooperation against the ALLD invaders tested here.

## References

- Axelrod, R., & Hamilton, W. D. (1981). *The evolution of cooperation*. *Science*, 211(4489), 1390–1396. https://doi.org/10.1126/science.7466396
- Nowak, M. A. (2006). *Five rules for the evolution of cooperation*. *Science*, 314(5805), 1560–1563. https://doi.org/10.1126/science.1133755
