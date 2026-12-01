---
id: indirect-reciprocity-progress
title: "Indirect Reciprocity: Definition and Progress"
sidebar_label: "Indirect Reciprocity: Definition and Progress"
sidebar_position: 1.6
slug: /evolved-cooperation/indirect-reciprocity-progress
---

<div style={{ backgroundColor: '#EAF2FB', border: '1px solid #D6E4F5', padding: '0.4rem 1.25rem', margin: '0 0 1.5rem 0', color: '#1F2D3D' }}>This page states what this site counts as indirect reciprocity and tracks, rung by rung, how far a stepwise ladder came from Nowak's threshold model towards indirect reciprocity in an ecological setting. The original ladder ended at rung 5a; a separately registered gossip follow-up also did not meet its maintenance criterion. An external check of the authors' own gossip model (Kawakatsu, Kessinger and Plotkin 2024) met its registered replication criteria. It is built like the <a href="/evolved-cooperation/kin-selection-progress">kin-selection ladder</a>. The basic model is on the <a href="/evolved-cooperation/indirect-reciprocity">Indirect Reciprocity</a> page.</div>

## Definition

Indirect reciprocity is helping guided by reputation: "I help you because you helped others." It is a candidate for a distinctly human route to cooperation, because reputations can be built from observation and spread by gossip. A result counts as **indirect reciprocity** on this ladder only if all three of these hold:

1. **A real cost.** Each act of help costs the donor and returns nothing to it from that recipient in that encounter.
2. **Return through reputation, not kin or personal experience.** Whether a donor helps depends on third-party information about the recipient (its reputation), earned by the recipient's own actions. It does not depend on what that recipient did *to this donor* (that would be direct reciprocity) or on relatedness.
3. **Against a control that removes the information.** The registered test compares a test arm with an arm in which reputations are **shuffled**: each donor sees the reputation of a random other individual, so the distribution of reputations is kept but its link to behaviour is cut.

In Nowak's simplest form indirect reciprocity is bistable: discriminators (who help only those in good standing) resist defectors once common, but a rare discriminator does not spread. So the ladder's main criterion is **maintenance**: discriminators (or, once unconditional cooperators are present, cooperators of both kinds) stay at 80% or more for 500 generations from a 90% cooperative start. Spread from rare is a separate question. Maintenance over a finite horizon shows only that, not general stability.

**The goal.** Indirect reciprocity in an **ecological setting**: energy reserves, limited renewable food, starvation, births that need free space, and individuals that move, so that population size follows resources; ultimately a world in which hunters share food according to reputation.

**Rules** (carried over from the kin ladder): one ingredient per rung; a theory screen (a calculation, no simulation) before any code; each rung pre-registered and reviewed before it is run; at most two attempts per rung, and a hard stop after that.

## Where It Stands

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Rung</th><th>Ingredient added</th><th>Result</th><th>Achieved</th></tr>
      </thead>
      <tbody>
        <tr><td style={{ textAlign: 'center' }}>0</td><td>Base: Nowak's threshold model (discriminators against defectors, probability <em>q</em> of knowing a reputation)</td><td>Reproduced: discriminators resist defectors exactly above the predicted threshold; a rare discriminator loses</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>1</td><td>Sampled encounters; reputation is still the strategy label</td><td>20/20 against 0/20 shuffled; a plumbing check, not indirect reciprocity by the definition</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓ (baseline)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>2</td><td>Reputation earned by actions (simple standing, public record, every act observed)</td><td>20/20 against 0/20; the first rung that meets the definition</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>2b</td><td>Partial observation (each act seen with probability 0.5)</td><td>20/20 against 0/20</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>3a</td><td>Execution errors (an intended help fails with probability 0.1)</td><td>19/20 against 0/20</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>3b</td><td>Assessment errors (a record is set wrongly with probability 0.02)</td><td>17/20 against 0/20 (narrowly)</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>4a</td><td>Unconditional cooperators (who help everyone) alongside discriminators and defectors (who never help)</td><td>On the original setting both permitted attempts failed: 14/20 and 11/20 (16 required). After a separately agreed rebase to <em>q</em> = 0.8 (below): 100/100 against 0/100</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓ (rebased)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>4b</td><td>Mutation among the three strategies (rate 0.001 per offspring)</td><td>96/100 against 0/100 shuffled, both endpoints (rebased setting)</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>5a</td><td>Private assessment (individuals keep their own views and can disagree)</td><td>45/100 against 0/100 shuffled; 80 needed (rebased setting)</td><td style={{ textAlign: 'center', backgroundColor: '#F8D7DA' }}>✗</td></tr>
        <tr><td style={{ textAlign: 'center' }}>5b</td><td>Separate follow-up: target-specific gossip after private assessment</td><td>44/100; 80 required. It beat the sham but not the paired no-gossip comparison</td><td style={{ textAlign: 'center', backgroundColor: '#F8D7DA' }}>✗</td></tr>
        <tr><td style={{ textAlign: 'center' }}>Ext.</td><td>External check (not a rung): the authors' own code for Kawakatsu, Kessinger and Plotkin (2024), opinion-copying gossip under private assessment, run unchanged (100 individuals, no mutation)</td><td>Registered criteria met. Stern judging: without gossip 300/300 runs fix defectors; with gossip the three predicted starts fix discriminators in 47, 43 and 44 of 50. Simple standing without gossip: defectors die out in 175/200 runs from the four starts predicted to lose them</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓ (external)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>B1-B2</td><td>Bridge after the external check (reopened for at most two steps): rung 5a with helping worth more (b/c 5), then also fewer failed helps (0.02) and reputations always checked (q = 1)</td><td>59/100 and 60/100 against 0/100 shuffled; 80 required. Nearly all runs were still cooperative at generation 500, but about 40 fell below the bar later</td><td style={{ textAlign: 'center', backgroundColor: '#F8D7DA' }}>✗</td></tr>
        <tr><td style={{ textAlign: 'center' }}>5a′</td><td>Reordered branch: private assessment on the last working base without mutation (rung 4a's setting), mutation left for later</td><td>94/100 against 0/100 shuffled. In all 94 passing runs defectors died out early (median generation 88); the six failures were the runs where they did not</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>5b′</td><td>Empathetic judging on rung 5a's setting (private views with mutation): onlookers judge a refusal by the donor's view of the recipient (Radzvilavicius, Stewart and Plotkin 2019)</td><td>95/100 against 0/100 shuffled (rung 5a: 45/100). Discriminators about 88% late in the runs</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>5c</td><td>Partial empathy: each onlooker judges by the donor's view only with probability p, otherwise by their own (rung 5b′ otherwise)</td><td>p = 0.5: 71/100, not met. p = 0.75: 92/100, met. Shuffled 0/100 in both. Lowest tested p that met: 0.75</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓ (p 0.75)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>6a</td><td>First ecological step: overlapping generations (half the population survives each generation, chosen at random; run lengthened to equal births), on rung 5c's setting with empathy 0.75</td><td>82/100 against 0/100 shuffled: met, narrowly (rung 5c: 92/100)</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓ (narrow)</td></tr>
        <tr><td style={{ textAlign: 'center' }}>6b</td><td>Survivor memory: survivors keep their views of other survivors into the next generation (rung 6a otherwise)</td><td>82/100 against 0/100 shuffled: met, the same count as without memory. Carried views about defectors were good 44% of the time</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>6b′</td><td>Rung 6b with a larger population (2,000 instead of 1,000), after a diagnostic at 500 (60/100)</td><td>98/100 against 0/100 shuffled: met, and higher than at 1,000 (82/100; one-sided p = 0.0001)</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>6c</td><td>An energy store (population 2,000): energy is this generation's payoff plus half of a survivor's previous energy, and reproduction depends on energy</td><td>100/100 against 0/100 shuffled: met</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>6d1</td><td>Preparation for birth costs: offspring drawn parent by parent (same probabilities), so each individual's number of offspring is known; small regression check</td><td>20/20 against 0/20 shuffled: met. About 61% of individuals have no offspring in a generation, 30% one, 9% two or more</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>6d2</td><td>Births that need energy: a parent can have as many offspring as whole units of energy it holds and pays 1 per birth</td><td>100/100 against 0/100 shuffled: met. Defectors were barred from breeding 36% of the time, discriminators 14%; defectors fell to 0.1% late in the runs</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>7</td><td>Food from the environment: each generation 2,000 food units (1 per individual on average) go to random individuals and add to their energy</td><td>100/100 against 0/100 shuffled: met. Fewer individuals were too poor to breed (defectors 10% of the time, against 36% in 6d2); defectors stayed rare (0.4% late in the runs)</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>8</td><td>Starvation: an individual with energy below 1 at reproduction cannot survive; the surviving half is drawn at random among the rest</td><td>100/100 against 0/100 shuffled: met. Defectors starved 11% of the time, discriminators 5%; defectors stayed rare (0.2% late in the runs); starvation never affected more than half the population</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>9</td><td>Births into free space: the population size is no longer fixed (at most 2,000); births fill empty places only as far as parents' energy pays for them (4 energy per birth)</td><td>100/100 against 0/100 shuffled: met, no extinctions. The cooperative populations settled near 1,080, the all-defector shuffled ones near 610; energy, not space, limited births</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>10</td><td>Movement in space: the 2,000 places become a 50 × 40 grid; donors meet a neighbour, offspring are born next to the parent, everyone takes a random step each generation (observation stays global)</td><td>100/100 against 0/100 shuffled: met, no extinctions. Unconditional cooperators became more common (14% against 2% in rung 9); defectors stayed rare (0.3%)</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>11</td><td>Local observation: only the donor's neighbours can see an act (about 2 observers per encounter instead of about 550)</td><td>100/100 against 0/100 shuffled: met, no extinctions. Unconditional cooperators rose further (20%); defectors stayed rare (0.4%)</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>12</td><td>Food located on cells: food falls on random cells and builds up to at most 4 units per cell; an individual eats what lies on its own cell</td><td>100/100 against 0/100 shuffled: met, no extinctions. Populations smaller (about 950; all-defector shuffled ones about 390, losing almost half the food to full cells); unconditional cooperators back to 3%</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>13</td><td>Help paid from stored food: individuals eat first; helping moves real energy from the donor's store (0.1 given, 0.3 received); a donor without enough food cannot help, and observers cannot tell that from a refusal</td><td>100/100 against 0/100 shuffled: met, no extinctions. About 2.4% of intended helps failed for lack of food; populations about 880</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>Side check</td><td>Spread from rare (screen only): the rung 13 setting started with few discriminators among defectors</td><td>From 1%, 5% or 20% discriminators no run became cooperative; from 50%, 3 of 4 did. Discriminators keep cooperation once common but do not spread from rare here</td><td style={{ textAlign: 'center', backgroundColor: '#EEEEEE' }}>–</td></tr>
        <tr><td style={{ textAlign: 'center' }}>14</td><td>Foraging movement: instead of a random step, each individual steps to the neighbouring empty cell holding the most food</td><td>100/100 against 0/100 shuffled: met, no extinctions. Populations larger (about 1,000; shuffled about 580) and much less food wasted; cooperators still sat among cooperators</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>15</td><td>Death by starvation or background risk: no more forced replacement of half the population; each individual that is not starving survives a step with probability 0.9</td><td>100/100 against 0/100 shuffled: met, no extinctions. The cooperative grid was full on average (2,000), with about 12% of individuals replaced per step; unconditional cooperators about 8%</td><td style={{ textAlign: 'center', backgroundColor: '#D6E4F5' }}>✓</td></tr>
        <tr><td style={{ textAlign: 'center' }}>16</td><td>Prey as large catches: food arrives in big chunks that one individual cannot use alone; then help as a plain transfer (no assumed threefold benefit), so any benefit of sharing has to come from the ecology</td><td>Planned</td><td style={{ textAlign: 'center', backgroundColor: '#EEEEEE' }}>–</td></tr>
        <tr><td style={{ textAlign: 'center' }}>17a</td><td>Evolving tendencies instead of three fixed strategies: each individual inherits how often it helps someone with a good and with a bad reputation</td><td>Planned</td><td style={{ textAlign: 'center', backgroundColor: '#EEEEEE' }}>–</td></tr>
        <tr><td style={{ textAlign: 'center' }}>17b</td><td>Learning within a lifetime: individuals adjust those tendencies from their own energy gains</td><td>Planned</td><td style={{ textAlign: 'center', backgroundColor: '#EEEEEE' }}>–</td></tr>
        <tr><td style={{ textAlign: 'center' }}>17c</td><td>Emergence: start with no discrimination at all and see whether reputation-based helping arises (the side check suggests this is the hard part)</td><td>Planned; the key test</td><td style={{ textAlign: 'center', backgroundColor: '#EEEEEE' }}>–</td></tr>
        <tr><td style={{ textAlign: 'center' }}>18a</td><td>Port to the predator-prey-grass model with fixed rules: predators see a reputation signal and can share catches</td><td>Planned</td><td style={{ textAlign: 'center', backgroundColor: '#EEEEEE' }}>–</td></tr>
        <tr><td style={{ textAlign: 'center' }}>18b</td><td>Predator-prey-grass with learning (reinforcement-learning) predators: do they learn to share with predators of good reputation?</td><td>Planned; the goal</td><td style={{ textAlign: 'center', backgroundColor: '#EEEEEE' }}>–</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> The indirect-reciprocity ladder. Every rung is a population of 1,000 with a fixed size (Wright-Fisher generations up to 5c; in 6a half the population survives each generation); from 6b′ on the population is 2,000, and from rung 9 on it varies up to 2,000; from rung 10 on individuals live on a grid; later steps are not built. The external-check row uses the authors' model instead (100 individuals, one imitation step per generation, no mutation; counts are runs reaching fixation of the named strategy) and is not a ladder rung. Counts are test-arm runs meeting the registered maintenance endpoint against shuffled-reputation runs. Rungs 1 to 3b and the first two attempts at 4a use a benefit-to-cost ratio of 3 and a consultation probability <em>q</em> = 0.6; the rebased results use <em>q</em> = 0.8. All results hold only at the settings tested.</figcaption>
</figure>

**What has been shown.** Under simple standing (helping a good recipient, or refusing a bad one, keeps a donor's standing good), reputation-guided helping was maintained against defectors while reputations became more realistic one ingredient at a time: earned from actions, only partly observed, with failed helps and with wrongly recorded actions. Each time, the shuffled-reputation control missed the maintenance endpoint. The margin narrowed as errors were added (20, 20, 20, 19, then 17 of 20 runs).

## Unconditional Cooperators and the Rebase

Adding unconditional cooperators, who help everyone, was the ladder's first major weak point, as theory warns: they pay for helping defectors, and while they are common they can feed them. On the first base (benefit-to-cost 3, *q* = 0.6), cooperation held in 14 of 20 runs with 10% unconditional cooperators and in 11 of 20 with 5%, short of the registered 16 of 20, and the rung reached its hard stop. Outcomes were all-or-nothing, so with 20 runs per condition the counts were noisy.

The user then chose (2026-11-26) to rebase: after the two failures were known, a theory screen identified a setting with more deterministic margin, a higher probability of consulting a reputation (*q* = 0.8, the benefit-to-cost ratio kept at 3), and the ladder re-ran rungs 2 to 3b on it before retrying rung 4a, with 100 runs per condition and the bar at 80 of 100. This branch was chosen after rung 4a had failed twice; those failures stand, and the new results hold only on the new setting.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Test on <em>q</em> = 0.8 (100 runs per arm)</th><th>Test arm at endpoint</th><th>Shuffled control at endpoint</th></tr>
      </thead>
      <tbody>
        <tr><td>Rungs 2, 2b, 3a and 3b, re-run</td><td style={{ textAlign: 'center' }}>100/100 each</td><td style={{ textAlign: 'center' }}>0/100 each</td></tr>
        <tr><td><strong>Rung 4a: 10% unconditional cooperators, 80% discriminators, 10% defectors</strong></td><td style={{ textAlign: 'center' }}><strong>100/100</strong></td><td style={{ textAlign: 'center' }}><strong>0/100</strong></td></tr>
        <tr><td>Reported: 5% unconditional cooperators</td><td style={{ textAlign: 'center' }}>100/100</td><td style={{ textAlign: 'center' }}>–</td></tr>
        <tr><td>Reported: 30% unconditional cooperators</td><td style={{ textAlign: 'center' }}>89/100 (defectors took over in the other 11)</td><td style={{ textAlign: 'center' }}>–</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 2:</strong> The rebase (2026-11-26): endpoint = cooperators (unconditional cooperators plus discriminators; discriminators alone for rungs 2 to 3b) at 80% or more after 500 generations from a 90% cooperative start. Unconditional cooperators declined towards zero wherever defectors were present; defectors rose slightly above their 10% start (mean peak about 11%) before dying out.</figcaption>
</figure>

As registered, rung 4a is **met** on the new setting: maintenance of cooperation with unconditional cooperators present from the start, over 500 generations, against a shuffled-reputation control that missed the endpoint in every run. It is not invasion from rare, and not resistance to defectors continuously reintroduced by mutation; that is the next rung.

## Mutation (Rung 4b)

With mutation, each strategy can reappear in any generation. A theory screen ([note](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung4b/THEORY_SCREEN_RUNG4B.md)) found a sharp cliff in the noise-free model: at a mutation rate of 0.001 per offspring, cooperators settle at about 99% of the population, and near a rate of 0.0046 the cooperative state disappears and the defector-dominated state is the only stable one left (the screen does not separate the two routes: mutation supplying unconditional cooperators, who can feed defectors, and reintroducing defectors directly). A defector-dominated state is stable even at low mutation, so the test asks about maintenance from a cooperative start, not recovery.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Condition (100 runs, 2,000 generations)</th><th>Runs meeting both endpoints</th><th>Mean share of cooperators, generations 1,501-2,000</th><th>Noise-free screen, same window</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>Mutation rate 0.001 (the test)</strong></td><td style={{ textAlign: 'center' }}><strong>96/100</strong></td><td style={{ textAlign: 'center' }}>0.95</td><td style={{ textAlign: 'center' }}>0.99</td></tr>
        <tr><td><strong>Same, reputations shuffled (the control)</strong></td><td style={{ textAlign: 'center' }}><strong>0/100</strong></td><td style={{ textAlign: 'center' }}>0.01</td><td style={{ textAlign: 'center' }}>0.01</td></tr>
        <tr><td>Mutation rate 0.002</td><td style={{ textAlign: 'center' }}>76/100</td><td style={{ textAlign: 'center' }}>0.76</td><td style={{ textAlign: 'center' }}>0.97</td></tr>
        <tr><td>Mutation rate 0.004</td><td style={{ textAlign: 'center' }}>10/100</td><td style={{ textAlign: 'center' }}>0.16</td><td style={{ textAlign: 'center' }}>0.90</td></tr>
        <tr><td>Mutation rate 0.005</td><td style={{ textAlign: 'center' }}>1/100</td><td style={{ textAlign: 'center' }}>0.08</td><td style={{ textAlign: 'center' }}>0.07</td></tr>
        <tr><td>Start with defectors only (rate 0.001)</td><td style={{ textAlign: 'center' }}>0/100</td><td style={{ textAlign: 'center' }}>0.015</td><td style={{ textAlign: 'center' }}>0.014</td></tr>
        <tr><td>Image scoring instead of standing, main start (rate 0.001)</td><td style={{ textAlign: 'center' }}>13/100</td><td style={{ textAlign: 'center' }}>0.19</td><td style={{ textAlign: 'center' }}>–</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 3:</strong> Rung 4b on the rebased setting (<em>q</em> = 0.8), start 10% unconditional cooperators, 80% discriminators, 10% defectors unless stated. Endpoints: cooperators at 80% or more at generation 500, and a mean share of 80% or more over generations 1,501-2,000, in the same run. Only the first two rows are the registered test; the others are reported for comparison.</figcaption>
</figure>

As registered, rung 4b is **met** ([results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/RESULTS.md)): with mutation active throughout, cooperative strategies (mostly discriminators, with about 8% unconditional cooperators present in the late window) met both registered endpoints in 96 of 100 runs from a cooperative start, while the shuffled-reputation control lost every run. In each of the 4 failed runs the population fell below half cooperators once, ended with 98-99% defectors and did not recover within the run. Starting from a population of defectors only, no run reached the cooperation endpoints: this is maintenance, not recovery or spread from rare. The stochastic runs were less favourable than the noise-free screen: runs escaped to the defector-dominated state at mutation rates well below the screen's cliff (10 of 100 runs held at a rate of 0.004, where the screen predicted 90% cooperators). Image scoring, which held without mutation, mostly did not hold with it. These comparisons are descriptive, at one setting.

## Private Assessment (Rung 5a) and the End of the Original Line

In rung 5a there is no public record: every individual keeps its own view of every other, and judges each act it observes by standing using its *own* view of the recipient. Views can then disagree: a discriminator that rightly refuses someone it sees as bad is judged bad by an observer who sees that person as good. A theory screen ([note](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung5a/THEORY_SCREEN_RUNG5A.md)) predicted a narrow margin: cooperation was lost at a mutation rate between 0.00116 and 0.00119 over a finite horizon (an equilibrium fold near 0.00128), against a fold near 0.0046 with public records, so the ladder's fixed rate of 0.001 was close to the private-assessment threshold. Under the line's agreed rule (no change of any setting), the test was run at that fixed rate.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Condition (100 runs, 2,000 generations, mutation 0.001)</th><th>Runs meeting both endpoints</th><th>Mean share of cooperators, generations 1,501-2,000</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>Private views (the test)</strong></td><td style={{ textAlign: 'center' }}><strong>45/100</strong></td><td style={{ textAlign: 'center' }}>0.48</td></tr>
        <tr><td><strong>Private views, reputations shuffled (the control)</strong></td><td style={{ textAlign: 'center' }}><strong>0/100</strong></td><td style={{ textAlign: 'center' }}>0.01</td></tr>
        <tr><td>For comparison: public records (rung 4b)</td><td style={{ textAlign: 'center' }}>96/100</td><td style={{ textAlign: 'center' }}>0.95</td></tr>
        <tr><td>Private views, start with discriminators only</td><td style={{ textAlign: 'center' }}>53/100</td><td style={{ textAlign: 'center' }}>0.61</td></tr>
        <tr><td>Private views, mutation 0.002</td><td style={{ textAlign: 'center' }}>4/100</td><td style={{ textAlign: 'center' }}>0.08</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 4:</strong> Rung 5a on the rebased setting (<em>q</em> = 0.8), start 10% unconditional cooperators, 80% discriminators, 10% defectors unless stated. The registered bar was 80 of 100 test runs meeting both endpoints. Rung 4b's runs used other seeds, so the comparison is descriptive. In 58% of the observations of a discriminator's deliberate refusal, the observer saw the recipient as good and so judged the discriminator bad.</figcaption>
</figure>

As registered, rung 5a is **not met** ([results](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/RESULTS.md)): 45 of 100 runs met both endpoints, well short of 80, while the shuffled control lost every run. In 57 runs cooperation fell below half at some point, and those runs ended with defectors in the majority. This is consistent with Hilbe et al. (2018)'s broader result that private, noisy information can destabilise reputation-based cooperation, but it does not establish a general effect across norms or information structures. The deterministic screen overestimated the stochastic late-window mean (0.93 predicted, 0.48 observed).

**The original line ends here.** As agreed before the rebase (2026-11-26), a valid failure with no permitted change of settings ended the original indirect-reciprocity line at rung 4b. A later, separately registered gossip follow-up is reported below; it does not change that original ladder boundary.

## Separate Gossip Follow-up (5b)

The follow-up retained rung 5a's private views and fixed base, but placed one target-specific gossip phase halfway through each generation: a receiver could copy one source's view of the same third party. It compared that rule with fresh no-gossip runs and with a wrong-target sham.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead><tr><th>Arm (100 runs)</th><th>Both endpoints</th><th>Mean cooperators, late window</th><th>Midpoint agreement, before / after</th></tr></thead>
      <tbody>
        <tr><td><strong>Target-specific gossip</strong></td><td style={{ textAlign: 'center' }}><strong>44/100</strong></td><td style={{ textAlign: 'center' }}>0.460</td><td style={{ textAlign: 'center' }}>0.703 / 0.893</td></tr>
        <tr><td>No gossip</td><td style={{ textAlign: 'center' }}>37/100</td><td style={{ textAlign: 'center' }}>0.387</td><td style={{ textAlign: 'center' }}>0.696 / 0.696</td></tr>
        <tr><td>Wrong-target sham</td><td style={{ textAlign: 'center' }}>11/100</td><td style={{ textAlign: 'center' }}>0.140</td><td style={{ textAlign: 'center' }}>0.604 / 0.844</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 5:</strong> The separately registered gossip follow-up on rung 5a's fixed base. Agreement is the share of sampled distinct observer pairs holding the same view of a third party immediately before and after the midpoint phase.</figcaption>
</figure>

The result is **not met**: 44 passes were below the registered 80-pass bar, and the paired advantage over no gossip was only 23 wins to 16 losses (p = 0.168), below the registered +20 and p < 0.01 criterion. Gossip did beat the sham (41 wins to 8 losses; p < 0.000001), supporting the narrower conclusion that copying the right target mattered in this design. It does not show that gossip generally fails, nor does it extend the model into ecology.

## External Check: the Authors' Own Gossip Model

As a separate external check (not a ladder rung), the authors' own code for Kawakatsu, Kessinger and Plotkin (2024) was run unchanged, with criteria registered in advance: 100 individuals, private views, opinion-copying gossip (an individual adopts another's view of a third party), no mutation, 50 runs per setting.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead>
        <tr><th>Setting</th><th>Without gossip</th><th>With gossip (τ = 0.4)</th></tr>
      </thead>
      <tbody>
        <tr><td>Stern judging, three starts predicted to reach discriminators</td><td style={{ textAlign: 'center' }}>0/150 runs fix discriminators</td><td style={{ textAlign: 'center' }}><strong>134/150</strong> runs fix discriminators</td></tr>
        <tr><td>Stern judging, all six starts</td><td style={{ textAlign: 'center' }}>300/300 runs fix defectors</td><td style={{ textAlign: 'center' }}>139/300 runs fix discriminators</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 6:</strong> External check of the authors' gossip model (Kawakatsu, Kessinger and Plotkin 2024), run unchanged: 100 individuals, private views, 50 runs per start and gossip level. Counts are runs in which the named strategy took over.</figcaption>
</figure>

The registered replication criteria were **met**: under stern judging, every run without gossip fixed defectors, while with gossip the three predicted starts fixed discriminators in 47, 43 and 44 of 50 runs. A graded dose check also held: from one mixed start, discriminators fixed in 0/50 runs at τ = 0.05 and 35/50 at τ = 0.30. Under simple standing, the bridge to rung 5a, defectors went extinct without gossip in 175 of 200 runs from the four starts predicted to lose them. Mean cooperation was 0.91–0.95 from three of those starts. Because the authors' model differs from the ladder in several ways at once (updating rule, mutation, observation rate, starts and success measure), this cannot say which difference explains the ladder's rung-5a result. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/kawakatsu2024_gossip/RESULTS.md).

## Bridge Back to Rung 5a (B1-B2)

After the external check, the ladder was reopened for at most two steps to test whether the authors' more favourable settings explain rung 5a's failure. Rung 5a was rerun unchanged except for those settings. **B1**, with helping worth more (b/c 5 instead of 3), reached 59/100 runs. **B2**, which also had fewer failed helps (0.02 instead of 0.1) and reputations always checked (q = 1 instead of 0.8), reached 60/100. Both were **not met** (80 required), with 0/100 in the shuffled control. Almost every run was still cooperative at generation 500 (97 and 98/100), but about 40 runs per step fell below the bar later. This is consistent with a slow erosion that a mean-field calculation predicting 0.97-0.98 cooperators does not capture. The hard stop has been reached and the line stays ended at rung 4b. What separates the authors' model from ours (population size, mutation, updating rule, observation rate) remains untested. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/bridge5a/RESULTS.md).

## Private Views Before Mutation (Rung 5a′)

The bridge runs that failed showed a two-phase collapse: unconditional cooperators first displaced discriminators, then defectors rose. Because the authors' model has no mutation, the ladder was reordered for one agreed step: private views were added to the last working base without mutation (rung 4a's setting, b/c 3), leaving mutation for later. The result was **met**: 94/100 test runs kept cooperation against 0/100 shuffled. In all 94 passing runs defectors died out early (median generation 88), and discriminators then made up about 92% of the population. The six failures were exactly the runs in which defectors survived. This shows maintenance under private, disagreeing views over 2,000 generations from a cooperative start. It does not show resistance to defectors that return: private views with mutation (rung 5a) remain the open problem. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung5a_nomut/RESULTS.md).

## Empathetic Judging With Mutation (Rung 5b′)

Rung 5a′ showed that private views can keep cooperation once defectors are gone, but with mutation they had failed (rung 5a, 45/100). The bridge diagnosis suggested why: a discriminator's justified refusal was often judged bad by onlookers who saw the recipient differently. Rung 5b′ ran rung 5a's exact setting, mutation included, with one change taken from Radzvilavicius, Stewart and Plotkin (2019): onlookers judge a refusal by the **donor's** view of the recipient, not their own. The result was **met**: 95/100 test runs kept cooperation against 0/100 shuffled, with discriminators about 88% of the population late in the runs. Onlookers still disagreed with the donor in about 59% of observed refusals, but under empathetic judging that disagreement was not used. This shows maintenance over 2,000 generations from a cooperative start, with recurrent mutation, under private and disagreeing views. It assumes onlookers know what the donor thought, an assumption that is neither costed nor evolved here. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung5b_empathy/RESULTS.md).

## Partial Empathy (Rung 5c)

Rung 5b′ assumed that onlookers always know what the donor thought of the recipient. Rung 5c relaxed that: each onlooker judged a refusal by the donor's view only with probability p, and otherwise by their own view. With half of the judgements empathetic (p = 0.5), 71/100 runs kept cooperation: **not met**, but well above rung 5a's 45/100 without empathy. With three quarters (p = 0.75), 92/100 kept it: **met**, close to full empathy's 95/100. The shuffled control was 0/100 in both. These are results at two tested settings (the second chosen by a pre-registered rule from the first), not an estimated threshold. Partial empathy is therefore enough at this setting, but more than half of the judgements must take the donor's view. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung5c_partial_empathy/RESULTS.md).

## First Ecological Step: Overlapping Generations (Rung 6a)

The first ecological rung changed only who is replaced: each generation half the population survives, chosen at random regardless of success, and the other half are offspring of the whole population in proportion to success, with mutation in the offspring only. Everything else was rung 5c's passing setting (private views, mutation, empathy 0.75). Because replacing half the population halves the births per generation, the run was doubled to 4,000 generations so that it contained the same number of births as before. The result was **met, narrowly**: 82/100 test runs kept cooperation against 0/100 shuffled, compared with 92/100 when everyone was replaced. More runs eroded late, and defectors made up 18% of the population late in the runs instead of 9%. With such a small margin, the next ecological step is kept small too. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung6a_overlap/RESULTS.md).

## Survivor Memory (Rung 6b)

In rung 6a every opinion reset to good at the start of each generation, so a surviving defector began each generation with a clean slate. Rung 6b let survivors keep their opinions of other survivors; opinions held by or about newborns still started good. The result was **met**: 82/100 test runs kept cooperation against 0/100 shuffled, exactly the same count as rung 6a without memory, with nearly the same population mix late in the runs. Memory did carry bad names forward: carried opinions about defectors were good only 44% of the time, against about 90% for cooperators. At this mutation rate that made no visible difference, as the theory screen expected; the screen showed a difference only at four times the mutation rate, which was not run. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung6b_memory/RESULTS.md).

## Diagnostic: Does Chance Drive the Late Erosion?

Since overlapping generations (rung 6a), about 18 runs in 100 have lost cooperation late, with defectors creeping up early. A diagnostic, not a rung, tested whether chance fluctuations are behind this: rung 6b was rerun unchanged with half the population (500 instead of 1,000), which makes chance swings in strategy shares larger. The pre-registered test compared pass rates. At 500, only **60/100** runs kept cooperation, against 82/100 at 1,000 (one-sided p = 0.0005), with more late collapses (57 against 27 runs dropped below the bar later on) and twice as many defectors late in the runs; the shuffled control was 0/100. This is consistent with chance fluctuations contributing to the erosion. It does not isolate drift, because halving the population also halves the onlookers per act and the number of mutants. A larger population is therefore a candidate to make the ladder more robust, which has not been tested. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/diag6b_n500/RESULTS.md).

## A Larger Population (Rung 6b at 2,000)

Following the diagnostic, rung 6b was rerun unchanged with a population of 2,000. The result was **met** with a wide margin: **98/100** runs kept cooperation against 0/100 shuffled, clearly more than at 1,000 (82/100; one-sided p = 0.0001). Across the three tested sizes the pass rate rose from 60 (500) to 82 (1,000) to 98 (2,000), and late collapses nearly disappeared (3 runs dropped below the bar after generation 1,000, against 27 at 1,000 and 57 at 500). This is consistent with smaller populations suffering more chance fluctuation, but it does not identify that as the cause, since population size also changes the number of onlookers and mutants. The price is compute: a 2,000-strong population costs about four times as much per run (204 CPU-hours for the 200 runs). Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung6b_n2000/RESULTS.md).

## An Energy Store (Rung 6c)

The next small ecological step gave every individual an energy value. At each generation's reproduction, energy is that generation's payoff plus half of the energy the individual had last time, if it survived; newborns start with none, and reproduction depends on energy instead of on the current payoff only. Survival is still random, and births do not yet cost energy. With the population at 2,000, the result was **met**: **100/100** runs kept cooperation against 0/100 shuffled, and defectors made up only 1% of the population late in the runs. Discriminators carried the most energy and defectors the least. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung6c_energy/RESULTS.md).

## Births That Need Energy (Rungs 6d1 and 6d2)

A flat cost per birth turned out to change nothing in theory, because every strategy has about the same number of births per individual. So the step was split in two. Rung 6d1 only changed how parents are drawn (one by one, with the same probabilities), so that each individual's number of offspring is known; a small check passed (20/20 against 0/20 shuffled). Rung 6d2 then made births need energy: a parent can have as many offspring as whole units of energy it holds, and pays 1 per birth. The result was **met**: **100/100** runs kept cooperation against 0/100 shuffled. Because defectors carry less energy, they were barred from breeding about 2.5 times as often as discriminators (36% against 14% of the time), had fewer offspring, and fell to 0.1% of the population late in the runs. This is consistent with the expectation that the rule works against defectors, though the experiment does not isolate that mechanism. In the shuffled runs, where cooperation was low, almost nobody could pay, and the fixed population size was kept by free births, a rule that a later step with free space would replace. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung6d2_birth_cost/RESULTS.md).


## Food From the Environment (Rung 7)

Until rung 7, all energy came from the social game: help received minus help given. Rung 7 added food from the environment: each generation 2,000 food units (one per individual on average), each worth one unit of energy, go one at a time to random individuals, whatever their strategy. A simple theory screen expected such strategy-blind income to weaken selection against defectors a little, because it makes everyone's energy more alike. The result was **met**: **100/100** runs kept cooperation against 0/100 shuffled. Defectors were somewhat more common late in the runs than in rung 6d2 (0.4% against 0.1%), but stayed rare. Fewer individuals were too poor to breed (defectors 10% of the time, against 36% in rung 6d2), so the birth gap between defectors and discriminators was smaller. This is consistent with the screen, though the experiment does not isolate the mechanism, and the comparison with rung 6d2 uses different seeds. The population size is still fixed, so the food total does not yet limit how many individuals there are. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung7_food/RESULTS.md).

## Starvation (Rung 8)

Rung 8 made survival depend on energy. Until then, the half of the population that survived each generation was a pure random draw. Now an individual whose energy at reproduction is below 1 starves and cannot survive; the surviving half is drawn at random among the rest. With this threshold, the starving individuals are exactly those too poor to fund a birth. The result was **met**: **100/100** runs kept cooperation against 0/100 shuffled. Defectors starved about twice as often as discriminators (11% against 5% of the time), and they were slightly rarer late in the runs than in rung 7 (0.2% against 0.4%, on other seeds); the experiment does not show that starvation caused this difference. Starvation never affected more than half the population, and the population size is still fixed: starvation changes who survives, not how many. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung8_starvation/RESULTS.md).

## Births into Free Space (Rung 9)

Rung 9 let the population size change. There are 2,000 places; each generation half of the population survives (still only among the non-starved), and births fill the empty places only as far as the parents can pay for them, at 4 energy per birth. When energy runs out, places stay empty. The result was **met**: **100/100** runs kept cooperation against 0/100 shuffled, and no population went extinct. The cooperative populations settled near 1,080 individuals and the all-defector shuffled populations near 610; in every generation of both arms, energy rather than space limited the births. The size difference fits cooperation raising energy income, but the two arms differ in their whole mix of strategies, so the experiment does not isolate that cause. The birth cost also changed (from 1 to 4), so differences from rung 8 cannot be put down to free space alone. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung9_free_space/RESULTS.md).

## Movement in Space (Rung 10)

Rung 10 put the population on a 50 × 40 grid that wraps around at the edges, one individual per cell. A donor now helps (or refuses) one of its neighbours, offspring are born next to their parent, and every individual takes one random step each generation; anyone can still observe any act, so reputations are not yet local. The result was **met**: **100/100** runs kept cooperation against 0/100 shuffled, and no population went extinct. Unconditional cooperators were more common than in rung 9 (14% against 2%, on other seeds), discriminators about 86%, defectors 0.3%. In the shuffled arm, where reputations carry no information, the full spatial setting did not maintain cooperation, though clustering slowed its collapse early on. This supports a role for reputations in this spatial model but does not exclude effects of living near relatives or their interaction with reputations. The model still has synchronous generations, food that is not located in space, help that is an abstract donation, and fixed rather than learned strategies, so it is not yet the predator-prey-grass setting. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung10_movement/RESULTS.md).

## Local Observation (Rung 11)

Rung 11 kept everything from rung 10 but made observation local: only the individuals in the 8 cells around the donor can see what it does, each with probability one half, so an act has about two observers instead of about 550. The result was **met**: **100/100** runs kept cooperation against 0/100 shuffled, and no population went extinct. Unconditional cooperators rose further (20% against 14% in rung 10, on other seeds), discriminators made up about 80%, and defectors stayed at 0.4%. Because encounters are also local, the few who see an act are largely the ones who will meet that donor later; this is consistent with local information being enough here, but the experiment does not test that mechanism, and information never has to travel. The growing share of unconditional cooperators could make cooperation more vulnerable to defectors over longer times than the 4,000 generations tested. The model is still not the predator-prey-grass setting: generations are synchronous, food is not located in space, help is an abstract donation, and strategies are fixed rather than learned. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung11_local_observation/RESULTS.md).

## Food Located on Cells (Rung 12)

Rung 12 kept everything from rung 11 but put the food in space: each generation the 2,000 food units fall on random cells, a cell holds at most 4 units (extra units are lost), food that is not eaten stays where it is, and each individual eats whatever lies on its own cell. Where an individual stands now matters for how much it eats. The result was **met**: **100/100** runs kept cooperation against 0/100 shuffled, and no population went extinct. Populations were smaller than in rung 11: about 950 cooperators, and about 390 in the all-defector shuffled runs, which left most cells empty and lost almost half the food to cells already at the cap. Unconditional cooperators, which had risen to 20% in rung 11, stayed at about 3% here, with discriminators at 97%; this experiment does not show why. Individuals still wander at random rather than seek food, and help is still an abstract donation rather than shared food, so this is not yet the predator-prey-grass setting. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung12_located_food/RESULTS.md).

## Help Paid from Stored Food (Rung 13)

Rung 13 made help real: individuals now eat first, and a help moves energy out of the donor's own store (0.1 given, worth 0.3 to the receiver). A donor without enough food cannot help, and observers cannot tell that apart from a refusal. The result was **met**: **100/100** runs kept cooperation against 0/100 shuffled, and no population went extinct. About 2.4% of intended helps failed for lack of food, yet all test runs kept cooperating. Populations were somewhat smaller than in rung 12 (about 880 against 950, on other seeds); discriminators made up about 95%. The value of a help to the receiver (three times its cost) is still assumed rather than coming from the ecology; a later rung with prey as large catches is meant to ground it. Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung13_food_sharing/RESULTS.md).

## Spread from Rare and Foraging (Side Check, Rung 14)

All rungs so far tested whether cooperation is kept from a cooperative start. A quick side check on the rung 13 setting asked whether discriminators can spread from rare: started at 1%, 5% or 20% among defectors, they never took over (4 short runs each); started at 50%, they took over in 3 of 4. This matches the known picture for indirect reciprocity: once common, discriminators hold; from rare, defectors win. It matters for the later learning step, where agents start without any reputation strategy.

Rung 14 then let individuals step towards food instead of wandering at random. The result was **met**: **100/100** runs kept cooperation against 0/100 shuffled, with no extinctions. Populations were larger (about 1,000 cooperators; about 580 in the all-defector shuffled runs, which had been about 390) and far less food went to waste on full cells. Foraging did not visibly break up the groups of cooperators. Details: [side check](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/side13_spread_from_rare/RESULTS.md), [rung 14](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung14_foraging/RESULTS.md).

## Death by Starvation or Background Risk (Rung 15)

Until rung 14, half the population was replaced at random every step, a leftover of the textbook model's generations. Rung 15 removed that: an individual now dies only if its energy falls below the starvation line, or by a 10% background risk per step that stands in for causes outside the model, such as predators. (With starvation alone, a screen showed the grid filling up and births almost stopping.) The result was **met**: **100/100** runs kept cooperation against 0/100 shuffled, with no extinctions. The cooperative populations were at full capacity on average, with about 12% of individuals replaced per step, mostly through the background risk; in the all-defector shuffled runs starvation was the main cause of death and about half the grid stayed empty. Unconditional cooperators were somewhat more common than before (about 8%). Details: [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/rung15_energy_death/RESULTS.md).

## Details and References

The plan, every pre-registration and all results are in the ladder's [README](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/README.md) and [RESULTS](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/nowak_mechanisms/indirect_reciprocity/ladder/RESULTS.md).

- Nowak, M. A., and Sigmund, K. (1998). *Evolution of indirect reciprocity by image scoring*. *Nature*, 393, 573–577. https://doi.org/10.1038/31225
- Leimar, O., and Hammerstein, P. (2001). *Evolution of cooperation through indirect reciprocity*. *Proceedings of the Royal Society B*, 268, 745–753. https://doi.org/10.1098/rspb.2000.1573
- Panchanathan, K., and Boyd, R. (2003). *A tale of two defectors: the importance of standing for evolution of indirect reciprocity*. *Journal of Theoretical Biology*, 224, 115–126. https://doi.org/10.1016/S0022-5193(03)00154-1
- Nowak, M. A., and Sigmund, K. (2005). *Evolution of indirect reciprocity*. *Nature*, 437, 1291–1298. https://doi.org/10.1038/nature04131
- Hilbe, C., Schmid, L., Tkadlec, J., Chatterjee, K., and Nowak, M. A. (2018). *Indirect reciprocity with private, noisy, and incomplete information*. *PNAS*, 115(48), 12241–12246. https://doi.org/10.1073/pnas.1810565115
- Kawakatsu, M., Kessinger, T. A., and Plotkin, J. B. (2024). *A mechanistic model of gossip, reputations, and cooperation*. *PNAS*. Preprint: https://arxiv.org/abs/2312.10821
- Radzvilavicius, A. L., Stewart, A. J., and Plotkin, J. B. (2019). *Evolution of empathetic moral evaluation*. *eLife*, 8, e44269. https://doi.org/10.7554/eLife.44269
