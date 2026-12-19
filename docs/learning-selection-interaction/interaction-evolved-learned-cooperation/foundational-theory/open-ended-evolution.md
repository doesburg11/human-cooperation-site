---
id: open-ended-evolution
title: Open-Ended Evolution and How to Measure It
description: What open-ended evolution means, why it matters for the emergence of cooperation, and how real novelty can be told apart from drift and turnover, as applied in this project.
sidebar_position: 12
slug: /learning-selection-interaction/open-ended-evolution
---

# Open-Ended Evolution and How to Measure It

## 1. The Core Idea in One Sentence

An evolving system is *open-ended* when it keeps producing new things, such as new
forms, behaviours and ways of living together, instead of settling into a fixed end
state.

The biosphere seems to have done this for billions of years. Many artificial evolving
systems show only bounded novelty or activity: they adapt for a while, and then the
measured process levels off. The hard part is
*measuring* which of the two is happening, because populations keep changing anyway.
Drift, mutation and turnover move a population even when nothing new and useful is
being found. This page explains how the field separates real novelty from that
background change, and how this project applies those ideas.

## 2. Why It Matters Here

The project asks whether cooperation, and eventually human-like behaviour, can emerge
in agents that both evolve and learn. Open-endedness matters for this in two ways.

- **As a goal.** Many people expect cooperation, culture and new social roles to
  appear only in systems that keep generating new behaviour, not in systems that
  lock into one strategy.
- **As a premise.** Some learning ideas assume the opposite, that selection settles a
  population. *Learning progress* (§6) rewards an agent for getting better at
  something it has not mastered yet. That signal has the most to offer where evolution
  has stopped moving. Before building such a signal, it is worth checking whether
  behaviour has in fact stopped moving.

## 3. What Counts as Open-Ended?

There is no single agreed definition. A workshop review (Taylor et al., 2016) lists
several *hallmarks* that are usually taken together:

- **ongoing novelty:** new kinds of things keep appearing;
- **ongoing change:** the population does not settle into a fixed state;
- **growing diversity:** more kinds coexist over time;
- **growing complexity:** individual things become more intricate;
- **major transitions:** new levels of individuality, such as cells forming
  organisms.

A system can show some hallmarks without others. A population can change forever by
cycling between the same few states, which is change without novelty. Or it can be
very diverse without anything new arising, which is ecology without innovation.

## 4. The Central Problem: Change Is Cheap

In any finite population, random genetic drift changes gene frequencies every
generation, even with no selection at all. Mutation keeps adding variants that are
soon lost. So "the population changed" or "a new variant appeared" proves very little
on its own. A useful measure has to ask whether there was **more change or novelty
than chance alone would produce**.

That needs a **neutral comparison**. One option is a selection-free shadow run of the
system. Another is a neutral marker that follows the actual family tree without ever
being expressed. Everything that follows is a different way of building that
comparison.

## 5. How the Field Measures It

### Evolutionary Activity Statistics (Bedau & Packard)

Bedau and Packard (1992) proposed measuring *evolutionary activity*.
- Choose **components**, for example alleles or genotypes.
- Track how long each component persists.
- Compare with a **shadow run**, in which selection outcomes are replaced by random
  choices while keeping the population process as close as the model allows.
- Activity above that neutral baseline is read as selection-associated activity.

The long-run pattern of these statistics sorts systems into classes (Bedau, Snyder &
Packard, 1998), from "no adaptive activity" to "bounded" to "unbounded" activity.
Later work refined both the classes and the statistics (Channon, 2003).

A known catch: a single component held in place by *stabilising* selection also counts
as long-lived activity. Persistence measures success; it does not by itself measure
novelty.

### The MODES Toolbox (Dolson Et Al., 2019)

MODES (Measurements of Open-ended Dynamics in Evolving Systems) defines four simple
metrics over components that pass a filter:

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <thead><tr><th>metric</th><th>question it answers</th></tr></thead>
    <tbody>
      <tr><td><strong>change</strong></td><td>How many filtered components are present now that were absent at the previous check?</td></tr>
      <tr><td><strong>novelty</strong></td><td>How many filtered components have never passed the filter before?</td></tr>
      <tr><td><strong>ecology</strong></td><td>How evenly are the carriers of filtered components spread over them (Shannon entropy)?</td></tr>
      <tr><td><strong>complexity</strong></td><td>How complex is the most complex filtered component, under the chosen complexity measure?</td></tr>
    </tbody>
  </table>
</div>
<figcaption className="site-table-caption"><strong>Display 1:</strong> The four MODES metrics (Dolson et al., 2019).</figcaption>
</figure>

The filter is a **persistence filter**: a component counts only if its lineage still
has descendants some generations later. This removes harmful mutants that appear and
vanish. The authors note that it does *not* fully remove neutral drift, unlike a
shadow run, and they see that partly as a feature. The toolbox is implemented in C++
in the Empirical library (`include/emp/Evolve/OEE.hpp`).

The trade-off matters in practice:
- Without a neutral comparison, MODES can count drift-driven novelty as novelty.
- With a shadow run, you need a faithful selection-free twin of your system, which can
  be hard to build.

### Open-Ended Learning Systems: POET and ANNECS

In machine learning, *POET* (Wang, Lehman, Clune & Stanley, 2019) generates new
training environments together with agents that solve them. *Enhanced POET* (Wang et
al., 2020) added a domain-general measure, **ANNECS**: the accumulated number of novel
environments that were created and solved. An environment counts only if it is novel,
passes a minimal "not too easy, not too hard" criterion, and is eventually solved by the
system. It is an example of a "novelty that matters" count.

## 6. Open-Ended *Learning*: Learning Progress

Oudeyer and colleagues (Oudeyer, Kaplan & Hafner, 2007) proposed that an agent can
drive its own development by seeking situations where its **learning progress** is
highest: where it is improving fastest, not where it is best or worst.
- Mastered tasks stop being interesting because progress is flat.
- Impossible tasks are also uninteresting, for the same reason.
- *ALP-GMM* (Portelas, Colas, Hofmann & Oudeyer, 2019) is a teacher method. It uses
  absolute learning progress to select tasks and build a curriculum for a deep
  reinforcement-learning student.

The connection to evolution is a hypothesis. If selection lets a population settle,
learning progress could restart exploration on the individual timescale. If the
population never settles, that motivation is weaker. Either way, it is worth knowing
which case you are in before adding such a signal.

## 7. Worked Example: Three Checks in PredPreyGrass

The [`eco_evolutionary_erl_coevolution`](https://github.com/doesburg11/PredPreyGrass/tree/main/predpreygrass/evolutionary/discrete_space/eco_evolutionary_erl_coevolution)
module (Trial 14 in the [trial log](/learning-selection-interaction/darwin-baldwin-trial-log))
runs prey with a genome and lifetime learning against evolving carnivores. Before
building a learning-progress signal, three checks asked the premise question: **does
the innate policy keep moving into new regions faster than drift?**

**What was measured.**
- Each animal's inherited action network was applied to a fixed set of test
  situations, its *probes*.
- **§11–12:** the average over each birth cohort was tracked through time. "Novelty"
  was the distance from each period to the nearest earlier one, scaled against
  shuffled periods.
- **§13:** each animal was reduced to a discrete *type*: its best action in each of 16
  test situations. MODES-style change, novelty and ecology were then counted.

**What served as the neutral comparison.**
- **Carnivores (§11):** a separate set of runs in which the genome is inherited but
  never expressed. This is shadow-run-like, not an identical counterfactual: the two
  arms differ in ecology and survival.
- **Prey (§12–13):** three **neutral marker genomes** carried by every prey in the
  *same* runs.
  - They follow the actual parents, matings, reproductive skew and bottlenecks of the
    real genome.
  - They are never expressed and have no direct fitness effect.
  - This is an in-run version of the shadow idea.
  - Only 1 in 20 prey were logged, and MODES's persistence filter was not rebuilt from
    these logs.
  - §13 used a simple occupancy filter instead: a type had to be carried by at least 2
    of the 300 sampled animals in a period.

**What was found.** All three verdicts were NOT_SHOWN.

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <thead><tr><th>check</th><th>comparison</th><th>result</th></tr></thead>
    <tbody>
      <tr><td>§11 carnivores, cohort mean</td><td>selected arm vs. separate neutral arm</td><td>median excess late novelty ratio 1.11; registered bar 1.25</td></tr>
      <tr><td>§12 prey, cohort mean</td><td>genome vs. in-run markers</td><td>median excess late novelty ratio 0.90; stopped at a registered interim check</td></tr>
      <tr><td>§13 prey, discrete types (secondary reanalysis)</td><td>genome vs. in-run markers</td><td>late novelty count higher for the genome in 33 of 49 runs, but the novelty <em>fraction</em> was not detectably higher; the required combination failed</td></tr>
    </tbody>
  </table>
</div>
<figcaption className="site-table-caption"><strong>Display 2:</strong> The three open-endedness checks in PredPreyGrass; all were NOT_SHOWN.</figcaption>
</figure>

**How to read this.**
- On these measures, across the late and final windows of the 20,000–60,000-step
  observation period, the innate policies did not show movement detectably faster than
  drift.
- The prey genome's flatter action preferences complicate both prey results. They can
  damp the averaged measure and make discrete types easier to flip.
- This is **not** evidence that evolution stagnates: "not shown" is not "shown to be
  absent". It also concerns innate policies, not what animals do after learning.
- Each check's rule was fixed before it ran (§13, a secondary reanalysis, was designed
  after §12's result), with an agreed stop after §13.
  Details, numbers and limits are in
  [RESULTS.md §11–13](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/eco_evolutionary_erl_coevolution/RESULTS.md).

## 8. Common Misconceptions

- **"The population is still changing, so evolution is open-ended."** Drift alone keeps
  populations changing. You need a neutral comparison.
- **"New genotypes keep appearing, so there is novelty."** With continuous or very
  large genomes almost every individual is new. Novelty needs a coarser unit, such as
  behaviour or function, and a filter.
- **"No detectable novelty means stagnation."** A measure can miss turnover, for
  example when an average hides individuals switching between strategies, and a short
  run can miss slow change.
- **"Persistence means adaptation."** Long-lived components can also be held in place
  by stabilising selection or by ecology.

## References

**Definitions and reviews**

- Taylor, T., Bedau, M., Channon, A., Ackley, D., Banzhaf, W., Beslon, G., et al. (2016). "Open-ended evolution: Perspectives from the OEE workshop in York." *Artificial Life*, 22(3), 408–423.

**Evolutionary activity statistics**

- Bedau, M. A., & Packard, N. H. (1992). "Measurement of evolutionary activity, teleology, and life." In C. G. Langton et al. (Eds.), *Artificial Life II* (pp. 431–461). Addison-Wesley.
- Bedau, M. A., Snyder, E., & Packard, N. H. (1998). "A classification of long-term evolutionary dynamics." In *Artificial Life VI* (pp. 228–237). MIT Press.
- Channon, A. (2003). "Improving and still passing the ALife test: Component-normalised activity statistics classify evolution in Geb as unbounded." In *Artificial Life VIII*. MIT Press.

**MODES**

- Dolson, E., Vostinar, A., Wiser, M. J., & Ofria, C. (2019). "The MODES toolbox: Measurements of open-ended dynamics in evolving systems." *Artificial Life*, 25(1), 50–73. Code: [devosoft/Empirical](https://github.com/devosoft/Empirical) (`include/emp/Evolve/OEE.hpp`); paper repository: [emilydolson/MODES-toolbox-paper](https://github.com/emilydolson/MODES-toolbox-paper).

**Open-ended learning**

- Wang, R., Lehman, J., Clune, J., & Stanley, K. O. (2019). "Paired Open-Ended Trailblazer (POET): Endlessly generating increasingly complex and diverse learning environments and their solutions." arXiv:1901.01753.
- Wang, R., Lehman, J., Rawal, A., Zhi, J., Li, Y., Clune, J., & Stanley, K. O. (2020). "Enhanced POET: Open-ended reinforcement learning through unbounded invention of learning challenges and their solutions." *Proceedings of the 37th International Conference on Machine Learning*, PMLR 119, 9940–9951.
- Oudeyer, P.-Y., Kaplan, F., & Hafner, V. V. (2007). "Intrinsic motivation systems for autonomous mental development." *IEEE Transactions on Evolutionary Computation*, 11(2), 265–286.
- Portelas, R., Colas, C., Hofmann, K., & Oudeyer, P.-Y. (2019). "Teacher algorithms for curriculum learning of deep RL in continuously parameterized environments." *CoRL 2019*. arXiv:1910.07224.
