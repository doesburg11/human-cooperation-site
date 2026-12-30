---
id: simulations-model-3-extended
title: Model 3 - Extended (Reputation, Partner Choice, Forgiveness)
description: "Model 3 of the two-timescale simulations: Q-learning extended with reputation, partner choice through refusal, and forgiveness after betrayal."
sidebar_position: 4
slug: /learning-selection-interaction/simulations/model-3
---

# Model 3 - Extended (Reputation, Partner Choice, Forgiveness)

Model 3 ([`two_timescale_extended.py`](https://github.com/doesburg11/EvolvedAndLearnedCooperation/blob/main/two_timescale_extended.py)) adds three social mechanisms on top of Q-learning: reputation, partner choice (interaction refusal), and forgiveness after betrayal.

*Grade (2026-12-19).* By the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md), a demonstration with no level: neither part, cooperation arising or lasting, was tested by the framework's protocol. The run used one seed, did not start from low or rare cooperation, and introduced no named invaders ([Experiment Map](/evidence-so-far#experiment-map), entry "Two-timescale simulations").

## Key Findings

- The logged cooperation rate is 0.38 in repeated play (0.45 one-shot). It is a sample of each agent's next action toward each ring neighbour, drawn after the lifetime, and includes pairs that would refuse to play; it is not the share of cooperative actions in games actually played. That share, counted during play since 2026-12-20, is 0.82 in the last generation of repeated play (0.55 one-shot). Model 2 takes the same kind of post-lifetime sample: 0.48 in repeated play after its code was fixed (2026-12-19, see [Model 2](/learning-selection-interaction/simulations/model-2)). The two can be compared as such samples, with the caveat that Model 3's includes refused pairs. Model 2's in-play share (0.63) is not directly comparable with Model 3's 0.82: Model 2 has no refusal, so it counts all scheduled games.
- Although the rejection threshold evolved lenient (−0.69), 45% of scheduled neighbour games were refused in the final generation of repeated play (6.5% one-shot; one seed). A refused partner loses a little reputation.
- Why so many refusals (diagnosis, 11 seeds, 2026-12-20): the refused share is 0.38–0.46 over seeds (last 20 generations). With exploration and its mutation fixed at 0 it falls to 0.04, cooperation in games played rises to 0.99 and payoff nearly doubles (608 against 313); with smaller mutation steps it falls to 0.15. Removing the reputation loss for being refused leaves it almost unchanged. One reading, consistent with these interventions: mutation keeps giving offspring a positive exploration rate, random defections take an agent's reputation below a neighbour's threshold (first refusals around round 20 of 80), and since reputation can rise only through cooperation in games played, an agent refused by both ring neighbours stays excluded for the rest of its life. Refused agents explore about 4 times as much and earn about a quarter ([RESULTS.md](https://github.com/doesburg11/EvolvedAndLearnedCooperation/blob/main/RESULTS.md)).
- Forgiveness ends high (0.76 in repeated play; it started between 0 and 0.5). One reading is that agents that recover quickly from betrayals keep more cooperative relationships; it also rose in one-shot play (0.60), where it has little to act on, so drift is another possible reason (not tested).
- Reputation weight ends modest (0.38; it started between 0 and 1). In the code it shifts both action values for a partner by the same amount, so it does not change the first greedy choice; on Model 3's ring every partner is a fixed neighbour. The reading that reputation serves as a weak prior for strangers was not tested.
- Initial Q-bias goes negative (−0.52) in repeated play. It sets both action values alike, so it is not by itself a bias against cooperating; what it does to behaviour was not tested.

## Learning During a Lifetime

Agents still update partner-specific Q-values, but now also:

- **Reputation**: after each interaction both agents update a publicly visible reputation score for their partner. Other agents read this score before meeting a stranger.
- **Partner choice**: before accepting an interaction, an agent checks the partner's reputation against its evolved `rejection_threshold`. If the partner falls below it, the interaction is refused — the partner earns no payoff and loses further reputation.
- **Forgiveness**: after a betrayal the Q-value for the defecting partner is penalised. Each time the partner cooperates again, the penalty shrinks by the evolved `forgiveness_rate`, allowing the relationship to recover.

## Evolution Between Generations

Agents inherit Model 2 parameters plus three social parameters:

- `rejection_threshold`
- `forgiveness_rate`
- `reputation_weight`

### How the Social Parameters Interact

- **Reputation** alone has no teeth unless agents can act on it.
- **Partner choice** gives reputation teeth: agents below the rejection threshold receive no benefit and lose further reputation.
- **Forgiveness** lets agents who start cooperating again gradually recover their Q-value relationship with a betrayed partner. It acts on the Q-values only: refusal depends on reputation alone, so forgiveness does not by itself end an exclusion.

The intended design is a social-cognitive system: *assess strangers by reputation, exclude persistent defectors, repair relationships with those who reform.*

## Results Summary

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
        <th>Metric</th>
        <th>One-shot</th>
        <th>Repeated</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Final cooperation (post-lifetime sample, incl. refused pairs)</td>
        <td>0.450</td>
        <td><strong>0.380</strong></td>
      </tr>
      <tr>
        <td>Final cooperation in games played (share of acts)</td>
        <td>0.548</td>
        <td><strong>0.817</strong></td>
      </tr>
      <tr>
        <td>Final share of neighbour games refused</td>
        <td>0.065</td>
        <td><strong>0.449</strong></td>
      </tr>
      <tr>
        <td>Final mean payoff</td>
        <td>4.100</td>
        <td><strong>288.120</strong></td>
      </tr>
      <tr>
        <td>Final exploration rate</td>
        <td>0.717</td>
        <td>0.073</td>
      </tr>
      <tr>
        <td>Final learning rate</td>
        <td>0.353</td>
        <td>0.514</td>
      </tr>
      <tr>
        <td>Final discount factor</td>
        <td>0.395</td>
        <td>0.581</td>
      </tr>
      <tr>
        <td>Final initial Q-bias</td>
        <td>1.222</td>
        <td>−0.519</td>
      </tr>
      <tr>
        <td>Final rejection threshold</td>
        <td>−0.539</td>
        <td>−0.687</td>
      </tr>
      <tr>
        <td>Final forgiveness rate</td>
        <td>0.595</td>
        <td>0.761</td>
      </tr>
      <tr>
        <td>Final reputation weight</td>
        <td>0.522</td>
        <td>0.381</td>
      </tr>
      <tr>
        <td>Final mean reputation</td>
        <td>0.023</td>
        <td>0.016</td>
      </tr>
    </tbody>
  </table>
</div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> Evolved parameter values and cooperation outcomes for Model 3 (Extended) under one-shot and repeated interaction.</figcaption>
</figure>

### One-Shot Interaction

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/ext_one_shot_cooperation.png" width="70%" alt="Extended model one-shot cooperation"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 2:</strong> Model 3 in one-shot interaction: post-lifetime cooperation sample, cooperation in games played, share of games refused, and mean reputation (on its own scale from −1 to 1).</figcaption>
</figure>

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/ext_one_shot_ql_params.png" width="70%" alt="Extended model one-shot Q-learning parameters"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 3:</strong> Model 3 evolved Q-learning parameters in one-shot interaction.</figcaption>
</figure>

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/ext_one_shot_social_params.png" width="70%" alt="Extended model one-shot social parameters"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 4:</strong> Model 3 evolved social parameters in one-shot interaction.</figcaption>
</figure>

### Repeated Interaction

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/ext_repeated_cooperation.png" width="70%" alt="Extended model repeated cooperation"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 5:</strong> Model 3 in repeated interaction: post-lifetime cooperation sample, cooperation in games played, share of games refused, and mean reputation (on its own scale from −1 to 1).</figcaption>
</figure>

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/ext_repeated_ql_params.png" width="70%" alt="Extended model repeated Q-learning parameters"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 6:</strong> Model 3 evolved Q-learning parameters in repeated interaction.</figcaption>
</figure>

<figure style={{ width: '100%', margin: '0 0 1.25rem 0', textAlign: 'center' }}>
	<img src="/img/learning-selection-interaction/simulations/ext_repeated_social_params.png" width="70%" alt="Extended model repeated social parameters"/>
	<figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 7:</strong> Model 3 evolved social parameters in repeated interaction.</figcaption>
</figure>

## Summary

**The logged cooperation rate ends at 0.38 in repeated play.** It samples each agent's next action toward each neighbour after the lifetime, including pairs that would refuse to play, so it is not the cooperation rate in games played. Model 2's sample of the same kind is 0.48 (corrected code); Model 3's includes refused pairs. The rejection threshold evolved lenient (−0.69), yet 45% of neighbour games were refused in the final generation, and in the games that were played 0.82 of acts were cooperative (one seed). One reading is *conditional cooperation with active monitoring*; it was not tested. A diagnosis over 11 seeds found the refusals mainly associated with random moves (exploration), which mutation keeps reintroducing: with exploration and its mutation fixed at 0, only 4% of games were refused (see Key findings).

**Forgiveness ends high (0.76) in the repeated case.** One reading is that agents that recover quickly from betrayals keep more cooperative relationships, which would resemble how people forgive long-term partners; but forgiveness also rose in one-shot play (0.60, from a start of 0 to 0.5), where it has little to act on, so drift may contribute (not tested).

**Reputation weight ends modest (0.38).** It adds the same amount to both action values of a partner, so it does not change the first greedy choice, and on Model 3's ring every partner is a fixed neighbour. The reading that agents use reputation as a weak prior for unknowns, as humans use social proof, was not tested.

**Initial Q-bias goes negative (−0.52) in repeated play.** It lowers the starting value of cooperating and defecting alike, so it is not by itself suspicion of a partner; a reading as *calibrated suspicion* was not tested.

**The payoff (288 in repeated play) is lower than basic Q-learning's 403** after Model 2's code was fixed (2026-12-19); the two models schedule the same number of encounters and count payoffs the same way (one seed each). Refused interactions yield zero for both parties, which is one plausible reason. No run tests whether the mechanisms make cooperation more robust or exclude defectors early. One reading, not tested here, is that the three mechanisms resemble how human cooperation scales beyond small trusted groups.

## References

- No external references cited.
