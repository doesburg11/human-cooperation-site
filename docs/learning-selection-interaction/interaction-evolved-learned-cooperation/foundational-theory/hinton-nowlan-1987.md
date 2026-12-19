---
id: hinton-nowlan-1987
title: Hinton & Nowlan (1987)
description: "Hinton & Nowlan (1987), How Learning Can Guide Evolution: the needle-in-a-haystack model, why blind guessing creates a gradient, its critics, and this site's replication."
sidebar_position: 9
slug: /learning-selection-interaction/hinton-nowlan-1987
---

import BaldwinNeedleHaystack from '@site/src/components/BaldwinNeedleHaystack';
import GithubLink from '@site/src/components/GithubLink';

# Hinton & Nowlan (1987)

<GithubLink href="https://github.com/doesburg11/HintonNowlan1987" />

## 1. The Question the Paper Asks

<div className="site-box">Geoffrey Hinton and Steven Nowlan's *"How Learning Can Guide Evolution"* (1987) asks the question that gives the [Baldwin effect](/learning-selection-interaction/baldwin-effect) its modern computational footing: if a fitness landscape is so unforgiving that a genetic search has no gradient to climb at all — a single needle in an astronomically large haystack — can within-lifetime learning manufacture a gradient where none exists, purely by changing which genotypes survive to reproduce?</div>

The paper answers with the smallest model that can make the point unambiguously: a flat bit-string genome, an all-or-nothing fitness function, and learning reduced to its most minimal possible form — blind, undirected guessing. There's no neural network, no environment, no agent behavior for the result to hide behind; everything interesting follows purely from how spare the setup is.

## 2. The Genome and the Needle-in-a-Haystack Landscape

Each individual's genome is a string of 20 genes, each taking one of three values:

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <colgroup>
      <col style={{ width: '15%' }} />
      <col style={{ width: '85%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>Symbol</th>
        <th>Meaning</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><code>1</code></td>
        <td>correct allele, fixed by genetics — "innate knowledge"</td>
      </tr>
      <tr>
        <td><code>0</code></td>
        <td>incorrect allele, fixed by genetics</td>
      </tr>
      <tr>
        <td><code>?</code></td>
        <td>plastic allele — left undetermined, resolved by learning during the individual's life</td>
      </tr>
    </tbody>
  </table>
</div>
<figcaption className="site-table-caption"><strong>Display 1:</strong> The three gene values of the Hinton and Nowlan genome.</figcaption>
</figure>

Of the 2²⁰ possible phenotypes (each gene read out as correct or incorrect), exactly **one** — all 20 genes correct — receives high fitness. Every other phenotype, including one that is wrong on a single gene, receives the same low baseline fitness. There is no partial credit for being close: a genome with 19 of 20 genes correct scores identically to one with none correct, so a pure genetic search — no learning at all — has no slope to follow. It has to land on the exact answer by chance, in a space of over a million possibilities.

## 3. The Learning Mechanism: Blind Guessing, Not Directed Search

This is what makes the model a clean test of the *general* principle rather than a demonstration tied to some particular learning algorithm. Within its lifetime, an individual with any fixed-incorrect (`0`) gene can never express the correct phenotype, no matter how much it learns — that gene is wrong forever. But an individual whose non-plastic genes are all correct has a real, calculable shot: it can try random 0/1 settings for its `?` genes, up to roughly 1,000 trials, and if any trial happens to land on all-correct, that setting is adopted (learned) for the rest of its life.

With *k* plastic genes remaining, each trial succeeds with probability 0.5^k, independently. Fitness is then a function of how many trials it took to succeed:

- succeeds on trial 1 (few or no plastic genes needed) → fitness at or near the maximum of 20
- succeeds late in the 1,000-trial budget → fitness barely above baseline
- never succeeds within the budget → fitness = 1, the same baseline as a fixed-wrong genome

## 4. Why This Manufactures a Gradient

This is the mechanism's entire payoff, worth stating precisely: **genomes with fewer plastic genes remaining are more likely to solve the puzzle quickly, so genomes closer to the answer score higher on average — smoothly, not in an all-or-nothing spike.** A genome three genes away from the answer (k=3 remaining) has a 1-in-8 chance per trial and will typically succeed within a handful of tries; a genome ten genes away has roughly a 1-in-1,024 chance per trial, so within the 1,000-trial budget it succeeds only about 60% of the time, and late, so it gains little fitness. Expected fitness climbs continuously as k falls, even though the underlying phenotype-level fitness function never stopped being all-or-nothing. Learning is what turns that spike into a slope selection can climb one step at a time.

<BaldwinNeedleHaystack />

## 5. The Algorithm: Holland's GA, with One Twist in the Fitness Function

The reproduction machinery is a standard generational genetic algorithm — fitness-proportionate (roulette-wheel) selection, single-point crossover, and per-gene mutation, exactly as described in Holland's *Adaptation in Natural and Artificial Systems* (1975). Hinton & Nowlan didn't invent a new algorithm; their contribution is the plastic-allele fitness landscape laid on top of it, which is what turns an otherwise hopeless needle-in-a-haystack search into something Holland's GA can make visible progress on.

1. **Initialize** a population of 1,000 individuals. Each gene is independently correct with probability 0.25, incorrect with probability 0.25, and plastic with probability ≈0.5.
2. **Evaluate fitness** of every individual through the learning process above.
3. **Select** parents by fitness-proportionate selection.
4. **Crossover**: single-point crossover between parent pairs.
5. **Mutate**: each gene independently has a small probability of becoming a random allele (correct/incorrect/plastic).
6. **Repeat** for 50 generations, tracking the population-wide proportion of correct, incorrect, and plastic alleles at each step.

## 6. The Headline Finding

Running this site's rebuild for 50 generations gives the trajectory below (the numbers are from its default run). The pattern is the paper's, but the final levels are not: the paper's own figure levels off at about 55% correct and 45% plastic alleles from around generation 20 (see §10).

- **Incorrect alleles collapse almost to zero** by around generation 15 — a fixed-wrong gene dooms an individual no matter how well it learns, so selection purges it fast and early.
- **Correct alleles rise** from ~25% at initialization to ~75% by the end of the run, driven entirely by the fitness gradient learning creates around the single correct genotype.
- **Plastic alleles decline but never disappear**, standing at roughly 24% after 50 generations in the rebuild and at about 45% in the paper. This is the paper's central and most quoted finding: learning smooths the landscape enough for evolution to make real progress, but genetic assimilation — genes taking over what learning used to do — is only ever partial.
- **Mean population fitness** climbs from 1 to roughly 19 over the run, while **best-individual fitness** reaches the maximum of 20 as soon as one low-plasticity, high-fitness individual appears for selection to amplify — typically around generation 15.

## 7. Why This Is a Genuine Baldwin Effect, Not Lamarckism

The architectural rule that makes this a real test of Baldwin's proposal, rather than the inheritance of acquired characteristics, is easy to state and easy to miss: **nothing learned during a lifetime is ever written back into the genome.** An individual that succeeds in learning its plastic genes' correct settings does not pass those settings on — it passes on the same genome it was born with (`1`, `0`, `?` at each locus), subject only to ordinary crossover and mutation. What's inherited is never the *answer* an individual found; it's a genetic predisposition — fewer plastic genes, more of them already fixed correct — that happens to make the same answer easier for its offspring to find on their own. The loop closes entirely through differential survival and reproduction, exactly as [the Baldwin effect requires](/learning-selection-interaction/baldwin-effect#3-the-mechanism-step-by-step).

## 8. A Model Built to Be Extreme — And Criticized for It

Hinton & Nowlan's landscape is deliberately the harshest possible case: truly zero partial credit anywhere except the single optimum. That's what makes the result unambiguous, but it also limits how far the result reaches. Puentedura (2003) sums the model up as showing the Baldwin effect "under some very specific and stringent limitations". Its best-known puzzle, the "persistent question marks" (the share of `?` alleles stops falling before every `?` is replaced by a correct allele), was explained by Harvey (1993) as hitchhiking followed by genetic drift. In the early sweep, the genes of the first successful genotypes take over much of the population, `?`s included; once most `?`s are gone, selection on the last few is weak, and in a population of 1,000 drift can fix a locus on `?`. In his re-implementation 6 to 20% of alleles were still `?` after 500 generations (20 runs), and 19 of his 20 runs had at least one locus fixed on `?`. Hinton & Nowlan mention no mutation. Puentedura (2003) adds that "even a minute amount" of mutation "quickly rectifies the situation"; Harvey's own analysis is more cautious: with m the mutation rate per locus and N the population size, a locus tends to drift to one allele or the other when 2mN < 1, and settles around a mixture only when 2mN > 1. It is often used to illustrate the Baldwin effect because it isolates the mechanism so cleanly, but its numeric parameters shouldn't be read as biologically calibrated.

## 9. Why This Is a Meaningfully Different Demonstration than Ackley & Littman

Both this paper and [Ackley & Littman (1991)](/learning-selection-interaction/ackley-littman-1991) demonstrate the same underlying phenomenon, but from opposite ends of the abstraction spectrum:

- Hinton & Nowlan's genome is a flat 20-bit string mapped directly onto a single-optimum landscape. Ackley & Littman's genome specifies two functionally distinct neural networks embedded in an actual spatial ecology with predation, food scarcity, and shelter.
- Learning here is undirected trial-and-error with a binary hit/miss outcome per trial — the simplest possible learning rule, chosen specifically to show the effect doesn't depend on anything sophisticated. Ackley & Littman's learning is a genuine reinforcement-learning rule driven by a continuously varying, agent-generated evaluation signal — structurally much closer to how biological learning (hunger, pain, dopaminergic reward-prediction-error) actually works.
- This model has, in effect, one condition: learning is either in the loop (plastic genes present) or not, and the contrast is implicit in the fitness formula itself. Ackley & Littman's five-condition design (ERL/E/L/F/B) isolates evolution's and learning's separate contributions explicitly.
- Nothing here is spatial, social, or behavioral — it's a pure demonstration of gradient manufacture. Ackley & Littman add functional-constraint and shielding analyses that give the effect a measurable, lineage-level genetic signature within a population of agents that actually move, eat, and fight, rather than leaving genetic assimilation as something inferred only from aggregate population fitness curves.

The two papers are usually cited together for exactly this reason: Hinton & Nowlan shows the logic at work in its purest, least contestable form, in one idealised model; Ackley & Littman shows the same logic survives being embedded in something structurally much closer to an evolving population of situated, behaving creatures.

This is why, in the wider literature on computational demonstrations of the Baldwin effect (see [The Baldwin Effect, §4](/learning-selection-interaction/baldwin-effect#computational-demonstrations-beyond-hinton-nowlan)), Ackley & Littman (1991) is treated as the model that moves the phenomenon from an abstract search-landscape toy into something structurally closer to an evolving population of RL-capable agents in an ecology — precisely the direction this site's own [PredPreyGrass](/learning-selection-interaction/predpreygrass) work continues.

## 10. This Site's From-Scratch Replication

A from-scratch Python reimplementation of this exact model — matching the paper's population size, generation count, gene count, and initialization probabilities — is available in the [HintonNowlan1987](https://github.com/doesburg11/HintonNowlan1987) repository. It reproduces the paper's pattern: incorrect alleles collapse to near zero, correct alleles spread, and plastic alleles decline but do not disappear.

**The final levels do not match the paper** (checked 2026-12-17; an earlier version of this page said they did). In the paper's Figure 2, correct alleles level off at about 55% and plastic ones at about 45%, both flat from around generation 20. In 20 runs of the rebuild with different seeds, 70 to 81% of alleles were correct and 19 to 30% plastic after 50 generations, and correct alleles were still rising. The paper does not mention mutation, which the rebuild has at a low rate (0.001 per gene). Without it the result was nearly the same: 73 to 81% correct in 20 runs. The reason for the difference has not been found. Harvey (1993) could not reproduce the paper's level either: in his re-implementation 6 to 20% of alleles were still `?` after 500 generations (20 runs), and he suggests the paper's 45% may come from a programming idiosyncrasy, or that the hand-drawn graph is meant only as a rough indication. **The rebuild does match Harvey's re-implementation** (checked 2026-12-19, 20 seeds, 500 generations, no mutation): 6 to 20% of alleles were still `?` (median 10.5%, Harvey 11%), 18 of 20 runs fell in Harvey's range, and 17 of 20 had a locus fixed on `?` (Harvey 19 of 20); details in the repository's [RESULTS.md](https://github.com/doesburg11/HintonNowlan1987/blob/main/RESULTS.md). This is consistent with the gap lying in the paper's figure rather than in the rebuild, but the cause is not established. The script also has no version without learning, while the paper reports that evolution without learning never solved the problem.

One implementation choice worth flagging: fitness evaluation is vectorized using a closed-form geometric-distribution calculation rather than literally simulating up to 1,000 random guesses per individual per generation — statistically equivalent to the paper's procedure and substantially faster to run, not a change to the underlying algorithm.

The interactive figure in §4 above runs the same 20-locus lock and the same learning-vs-no-learning contrast live in the browser — at a smaller population size chosen for real-time responsiveness — rather than replaying a pre-rendered plot.

## References

- Hinton, G. E., & Nowlan, S. J. (1987). "How Learning Can Guide Evolution." *Complex Systems*, 1(3), 495–502.
- Holland, J. H. (1975). *Adaptation in Natural and Artificial Systems*. University of Michigan Press.
- Baldwin, J. M. (1896). "A New Factor in Evolution." *The American Naturalist*, 30(354), 441–451 & 536–553.
- Santos, M., Szathmáry, E., & Fontanari, J. F. (2015). "Phenotypic plasticity, the Baldwin effect, and the speeding up of evolution: the computational roots of an illusion." *Journal of Theoretical Biology*. Preprint: arXiv:1411.6843.
- Ackley, D. H., & Littman, M. L. (1991). "Interactions Between Learning and Evolution." In C. G. Langton, C. Taylor, J. D. Farmer, & S. Rasmussen (Eds.), *Artificial Life II*, 487–509. Addison-Wesley.
- Harvey, I. (1993). "The puzzle of the persistent question marks: A case study of genetic drift." In S. Forrest (ed.), *Proceedings of the Fifth International Conference on Genetic Algorithms (ICGA-93)*. Morgan Kaufmann.
- Puentedura, R. R. (2003). "The Baldwin Effect in the Age of Computation." In B. H. Weber & D. J. Depew (eds.), *Evolution and Learning: The Baldwin Effect Reconsidered*, 219–234. MIT Press.
