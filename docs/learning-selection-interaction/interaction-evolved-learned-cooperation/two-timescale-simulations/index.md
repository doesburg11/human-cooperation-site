---
id: simulations-index
title: Two-Timescale Simulations
description: Overview of the two-timescale simulation suite, in which learning within lifetimes and selection across generations shape cooperation on a ring network, with the three models.
sidebar_position: 1
slug: /learning-selection-interaction/simulations
---

# Two-Timescale Simulations

These pages document the simulation suite implemented in the companion repository and summarize what each model contributes.

<div className="site-box">
	<p style={{ margin: '0' }}><strong style={{ color: '#0F3368' }}>Working definition.</strong> These simulations test how within-lifetime learning and between-generation selection jointly shape cooperation under controlled social interaction structures.</p>
</div>

The common architecture is:

1. Fast timescale: learning within lifetimes
2. Slow timescale: selection across generations
3. Shared topology: all three models place agents on a **ring network** — see [Appendix: The ring network](/learning-selection-interaction/simulations/appendices#the-ring-network) for the rationale and per-model neighbor counts.

## Model Progression

<figure className="site-table-figure">
  <div className="site-table-scroll">
		<table className="site-table site-table--bordered site-table--striped">
			<colgroup>
				<col style={{ width: '8%' }} />
				<col style={{ width: '30%' }} />
				<col style={{ width: '31%' }} />
				<col style={{ width: '31%' }} />
			</colgroup>
			<thead>
				<tr>
					<th>#</th>
					<th>Script</th>
					<th>Learning mechanism</th>
					<th>Extra social features</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td>1</td>
					<td><a href="https://github.com/doesburg11/EvolvedAndLearnedCooperation/blob/main/two_timescale_reciprocity.py">two_timescale_reciprocity.py</a></td>
					<td>Simple trust update (Rescorla-Wagner style)</td>
					<td>None</td>
				</tr>
				<tr>
					<td>2</td>
					<td><a href="https://github.com/doesburg11/EvolvedAndLearnedCooperation/blob/main/two_timescale_q_learning.py">two_timescale_q_learning.py</a></td>
					<td>Q-learning (action-value learning)</td>
					<td>None</td>
				</tr>
				<tr>
					<td>3</td>
					<td><a href="https://github.com/doesburg11/EvolvedAndLearnedCooperation/blob/main/two_timescale_extended.py">two_timescale_extended.py</a></td>
					<td>Q-learning</td>
					<td>Reputation, partner choice, forgiveness</td>
				</tr>
			</tbody>
		</table>
	</div>
	<figcaption className="site-table-caption"><strong>Display 1:</strong> Three-model progression in learning and social complexity.</figcaption>
</figure>

## Navigate the Simulation Docs

- [Model 1: Trust Learning](/learning-selection-interaction/simulations/model-1)
- [Model 2: Q-learning](/learning-selection-interaction/simulations/model-2)
- [Model 3: Extended (reputation, partner choice, forgiveness)](/learning-selection-interaction/simulations/model-3)
- [Network diversity experiment](/learning-selection-interaction/simulations/network-diversity)
- [Appendices](/learning-selection-interaction/simulations/appendices)

## Core Takeaway

Across all three models (one seed each), cooperation was not a fixed trait: it varied with interaction structure, learning and selection over generations. These runs are demonstrations, not tests of what causes it.

For which cooperation mechanisms are included and which are out of scope, see [Appendix: Cooperation mechanisms and model scope](/learning-selection-interaction/simulations/appendices#cooperation-mechanisms-and-model-scope).

---

## What the Theory Page Predicts — And What These Simulations Test

The [theory page](/learning-selection-interaction/theory) sets out a broader conceptual framework than any single simulation can cover. The table below maps each theoretical concept to its status in this simulation suite.

<figure className="site-table-figure">
  <div className="site-table-scroll">
		<table className="site-table site-table--bordered site-table--striped">
			<colgroup>
				<col style={{ width: '32%' }} />
				<col style={{ width: '18%' }} />
				<col style={{ width: '50%' }} />
			</colgroup>
			<thead>
				<tr>
					<th>Theoretical concept</th>
					<th>Status</th>
					<th>Notes</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td>Fast timescale — learning within lifetimes</td>
					<td>✅ Implemented</td>
					<td>All three models. Trust update (Model 1), Q-learning (Models 2–3).</td>
				</tr>
				<tr>
					<td>Slow timescale — selection across generations</td>
					<td>✅ Implemented</td>
					<td>All three models. Reproduction weighted by payoff (Model 1: softmax of standardized payoff; Models 2–3: proportional to payoff shifted above the minimum), with mutation.</td>
				</tr>
				<tr>
					<td>Selection on learning parameters</td>
					<td>✅ Implemented</td>
					<td>Evolution acts on <code>trust_prior</code>, <code>learning_rate</code>, <code>responsiveness</code>, <code>alpha</code>, <code>epsilon</code>, <code>gamma</code>, <code>initial_q_bias</code>, and social parameters.</td>
				</tr>
				<tr>
					<td>Fitness landscape smoothing by learning</td>
					<td>⚠️ Shown in the runs, not isolated</td>
					<td>In repeated play agents learn cooperation during life and inherited parameters shift (one seed). Whether learning smooths the fitness landscape was not tested: no run switches learning off.</td>
				</tr>
				<tr>
					<td>Interaction regimes (learning accelerates / masks / opposes evolution)</td>
					<td>⚠️ Partial</td>
					<td>The one-shot vs repeated comparison bears on the accelerating and masking regimes but does not separate them (no learning-off arm). The opposing regime (short-term defection winning) may appear in Model 1's crash between about generations 29 and 52, read as an invasion; lineages were not tracked, so this is not isolated.</td>
				</tr>
				<tr>
					<td>Baldwin effect — steps 1 &amp; 2 (plasticity enables cooperation; selection favors learnability)</td>
					<td>⚠️ Shown in the runs, not isolated</td>
					<td>Cooperation is learned during life, and in Model 1 selection raised <code>trust_prior</code> and <code>responsiveness</code> in repeated play (one seed). That selection favours learnability as such was not tested (no learning-off arm; <code>learning_rate</code> changed little).</td>
				</tr>
				<tr>
					<td>Baldwin effect — step 3 (genetic assimilation: learned behavior becomes innate)</td>
					<td>❌ Not implemented</td>
					<td>Offspring always start with reset memories. Cooperation is never directly encoded in genes — it must be relearned every generation. Assimilation would require heritable memory or a genetically fixed cooperative action.</td>
				</tr>
				<tr>
					<td>Testable prediction: repeated interaction → higher cooperation than one-shot</td>
					<td>⚠️ Model 1 only</td>
					<td>Clearly only in Model 1 (0.98 vs 0.00 of acts). Model 2, after its code was fixed (2026-12-19), cooperated in 0.63 of acts repeated against 0.62 one-shot (seed 42; over seeds 1 to 10, 0.62 against 0.58). Model 3's logged rate, a post-lifetime sample that includes refused pairs, is lower repeated (0.38 vs 0.45); in the games actually played it is higher repeated (0.82 vs 0.55 of acts), but 45% of repeated games were refused (6.5% one-shot). A diagnosis over 11 seeds found the refusals mainly associated with random moves (exploration), which mutation keeps reintroducing: with exploration and its mutation fixed at 0, 4% of games were refused (<a href="https://github.com/doesburg11/EvolvedAndLearnedCooperation/blob/main/RESULTS.md">RESULTS.md</a>; <a href="/learning-selection-interaction/simulations/model-3">Model 3</a>).</td>
				</tr>
				<tr>
					<td>Testable prediction: selection favors partner-discrimination parameters</td>
					<td>⚠️ Mixed</td>
					<td><code>responsiveness</code> evolves upward under repeated interaction (Model 1); <code>rejection_threshold</code> evolves downward, towards more lenient (Model 3, from a mean of 0 to −0.69).</td>
				</tr>
				<tr>
					<td>Testable prediction: reputation mechanisms outperform partner-memory in stranger-rich environments</td>
					<td>⚠️ Only at 100% strangers</td>
					<td>In the network diversity experiment the extended model is the best only at 100% strangers; Q-learning paid more at 50% and 75% (one seed per setting).</td>
				</tr>
				<tr>
					<td>Testable prediction: trust learning vs Q-learning produce different cooperation–payoff trade-offs</td>
					<td>❌ Not shown</td>
					<td>No trade-off in which Q-learning cooperates less but earns more: with Model 2's code fixed (2026-12-19), trust learning cooperated more in repeated play (0.98 vs 0.63 of acts) and earned more per act (1.96 vs 1.26), one seed each (see <a href="/learning-selection-interaction/simulations/model-2">Model 2</a>). In the network experiment, with the same accounting for all models, trust learning out-earned Q-learning at 0% strangers (315.7 vs 199.2, one seed).</td>
				</tr>
			</tbody>
		</table>
	</div>
	<figcaption className="site-table-caption"><strong>Display 2:</strong> Theory–simulation correspondence. "Shown in the runs" means seen in the simulations, which were not tests set in advance (one seed). By the levels of the <a href="https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md">research framework</a> these models are demonstrations and reach no level: cooperation did not start rare, and no named defectors were introduced (<a href="/evidence-so-far#experiment-map">Experiment Map</a>).</figcaption>
</figure>

## References

- No external references cited.
