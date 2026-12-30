---
id: simulations-experiment-network-diversity
title: Experiment - Network Diversity
description: An experiment that runs the three two-timescale models under varied stranger fractions, to see when partner memory stops sufficing and reputation-like mechanisms matter.
sidebar_position: 5
slug: /learning-selection-interaction/simulations/network-diversity
---

# Experiment - Network Diversity

This is not a new model architecture. The script re-implements simplified versions of the three models (80 generations, 40 rounds, two neighbour slots each, its own starting trait values, and its own copy of the Q-learning code, which never had Model 2's two bugs) and runs them under systematically varied network conditions via [`experiment_network_diversity.py`](https://github.com/doesburg11/EvolvedAndLearnedCooperation/blob/main/experiment_network_diversity.py), testing when simple partner-memory mechanisms stop being sufficient and social infrastructure mechanisms start to dominate.

*Grade (2026-12-19).* By the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md), a demonstration with no level: neither part, cooperation arising or lasting, was tested by the framework's protocol. Each model ran with one seed per stranger fraction, did not start from low or rare cooperation, and met no named invaders ([Experiment Map](/evidence-so-far#experiment-map), entry "Two-timescale simulations").

## Key Findings

- Trust learning collapses completely at high stranger exposure (0.0 payoff at 75–100% strangers); one plausible reading is that without repeated contact it has little to learn (one seed per setting).
- Q-learning is robust at intermediate stranger fractions (peak payoff 268 at 75%) but drops back at 100%.
- The extended model is the only one that holds payoff above 240 at 100% strangers, consistent with refusal of poorly-reputed partners before any personal interaction (not isolated: no run without reputation, one seed; in the code the reputation prior shifts both action values equally, so it does not change a greedy first move).
- **The best model changes with the share of strangers (one seed per setting).** At low shares trust learning and Q-learning alternated; trust learning paid best at 25% strangers and collapsed between 25% and 50%; the model with reputation and partner choice overtook Q-learning only between 75% and 100%, where it alone kept its payoff above 240.
- One reading, not tested here: this resembles the transition in human evolutionary history from small stable bands (direct reciprocity suffices) to anonymous market societies (reputation systems required).

## Hypothesis

In stable local neighborhoods, personal experience should be enough for cooperation. As `stranger_fraction` increases, reputation and partner choice should become more important, and the extended model should outperform simpler models.

## Design

The manipulated variable is `stranger_fraction`: the probability that each interaction slot is filled by a randomly chosen agent rather than the fixed ring neighbor.

<figure className="site-table-figure">
  <div className="site-table-scroll">
		<table className="site-table site-table--bordered site-table--striped">
			<colgroup>
				<col style={{ width: '30%' }} />
				<col style={{ width: '70%' }} />
			</colgroup>
			<thead>
				<tr>
					<th>Condition</th>
					<th>Meaning</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td>0%</td>
					<td>Pure ring: same local neighbors every round</td>
				</tr>
				<tr>
					<td>50%</td>
					<td>Half local, half strangers</td>
				</tr>
				<tr>
					<td>100%</td>
					<td>Fully anonymous — every interaction is with a stranger</td>
				</tr>
			</tbody>
		</table>
	</div>
	<figcaption className="site-table-caption"><strong>Display 1:</strong> Network-diversity experiment conditions.</figcaption>
</figure>

## Results

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--bordered site-table--striped">
    <colgroup>
      <col style={{ width: '25%' }} />
      <col style={{ width: '25%' }} />
      <col style={{ width: '25%' }} />
      <col style={{ width: '25%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>Stranger fraction</th>
        <th>Trust learning</th>
        <th>Q-learning</th>
        <th>Extended</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>0%</td>
        <td><strong>315.7</strong></td>
        <td>199.2</td>
        <td>191.8</td>
      </tr>
      <tr>
        <td>10%</td>
        <td>111.2</td>
        <td>185.9</td>
        <td>177.4</td>
      </tr>
      <tr>
        <td>25%</td>
        <td>297.3</td>
        <td>229.8</td>
        <td>169.3</td>
      </tr>
      <tr>
        <td>50%</td>
        <td>4.9</td>
        <td>232.9</td>
        <td>172.3</td>
      </tr>
      <tr>
        <td>75%</td>
        <td>0.0</td>
        <td>268.4</td>
        <td>251.5</td>
      </tr>
      <tr>
        <td>100%</td>
        <td>0.0</td>
        <td>168.1</td>
        <td><strong>242.5</strong></td>
      </tr>
    </tbody>
  </table>
</div>
  <figcaption className="site-table-caption"><strong>Display 2:</strong> Final mean payoff by model across network-diversity conditions after evolution.</figcaption>
</figure>

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/experiment_network_diversity.png" width="80%" alt="Payoff versus stranger exposure across models"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 3:</strong> Final payoff as stranger exposure increases across all three models.</figcaption>
</figure>

## Summary

**Trust learning collapses completely at high stranger exposure (0.0 payoff at 75–100%).** One plausible reading is that without repeated contact with the same partners, agents cannot build the personal trust that drives cooperation (one seed per setting; not tested).

**Q-learning is robust at intermediate stranger fractions (peak 268 at 75%), but drops back at 100%.** One plausible reading, not tested: Q-learning agents use partner-specific values well when they meet a mix of regulars and strangers, but in a fully random environment they cannot build partner-specific Q-histories either.

**The extended model is the only one that holds payoff above 240 at 100% strangers.** This is consistent with reputation letting agents refuse poorly-reputed strangers *before* any personal interaction. (In the code the reputation prior adds the same amount to both action values, so it does not make agents cooperate more with well-reputed strangers on a first greedy move.) It is not isolated: no run removes reputation, and there is one seed per setting. One plausible reading is that a similar mechanism lets humans trade with, lend to, and cooperate with people they have never met.

**The best model changes with the share of strangers, one seed per setting.** At low shares trust learning and Q-learning alternated. Trust learning paid best at 25% strangers, where personal history may be sufficient, and collapsed between 25% and 50%. Q-learning paid best at 50% and 75%; the extended model overtook it only between 75% and 100%, and at 100% strangers it alone kept its payoff above 240.

**One reading, not tested here: this resembles the transition in human evolutionary history.** Small stable bands (~50 people, same faces for life) → direct reciprocity and trust learning suffice. Villages, trading networks, cities (many strangers) → reputation systems, social exclusion, and forgiveness become necessary. Modern anonymous markets (completely novel partners) → reputation infrastructure (reviews, credit scores, brands, legal systems) is what makes cooperation possible at all. The simulation, with one seed per setting, is consistent with these mechanisms being adaptations to the problem of cooperating with strangers, but it does not separate evolved from cultural origins.

## References

- No external references cited.
