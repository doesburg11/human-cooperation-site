---
id: baldwin-effect
title: The Baldwin Effect
description: "The Baldwin effect: how learning within a lifetime can steer which genes selection favors, its history since 1896, and why it is more prominent in computer science than in biology."
sidebar_position: 8
slug: /learning-selection-interaction/baldwin-effect
---

import BeyondBaldwinDiagram from '@site/src/components/BeyondBaldwinDiagram';

# The Baldwin Effect

## Key Findings

What this project's own experiments found; the details are in the [Darwin/Baldwin Trial Log](/learning-selection-interaction/darwin-baldwin-trial-log).

- **Evolution and learning together kept populations alive longer than either alone (Trial 12).** In a rebuild of the world of [Ackley and Littman (1991)](/learning-selection-interaction/ackley-littman-1991), where each agent learns in its own lifetime, 83 of 100 populations with both lasted the full million steps, against 37 with learning alone and 33 with evolution alone (p < 0.00001 against all four other conditions).
- **Learned behaviour was not seen turning innate (Trial 12, long run):** in one population followed for 3 million steps, the sign of it that Ackley and Littman report did not appear.
- **Learning steered body evolution (Trial 15).** In the continuous PredPreyGrass world, from one branch point predator speed rose in all six runs where the predators' policy kept learning and fell in all six where it was frozen. From a second branch point of the same training run, speed rose in most frozen runs too, but less than in every run with learning.
- **This is learning steering evolution in a broad, Baldwin-style sense, not the classic Baldwin effect.** The learning is one policy shared by the species, and no animal learns on its own.
- **Ten earlier trials with a shared policy found no selection (Trials 1 to 10).** None showed a trait changing by selection rather than drift against a neutral control; seven came back null, one was rejected when its predators died out, and two were paused or stopped early. In nine of the ten the policy could not see the genes, so they could act on behaviour only indirectly (Trial 1 let it see the speed gene).

## 1. The Core Idea in One Sentence

An organism's ability to *learn* or *adapt within its own lifetime* can change which genes are favored by natural selection over subsequent generations — even though nothing the organism learns is ever written back into its DNA.

This sounds paradoxical at first. Learning is not inherited. So how could learning possibly steer evolution? The answer, first proposed by psychologist James Mark Baldwin in 1896, is that learning doesn't need to be inherited to matter — it only needs to change *who survives to reproduce*.

One caution before going further, expanded on in §11: this idea is considerably more prominent in computer science than in evolutionary biology, and that asymmetry is not an accident.

## 2. A Short History

The idea has been independently proposed several times, which is itself informative — it's the kind of insight that falls out naturally once you take both development and selection seriously.

- **1896 — James Mark Baldwin.** In *"A New Factor in Evolution,"* Baldwin called the process "organic selection": by its accommodations during its own life "the creature is kept alive" (p. 445), and "adaptations become congenital by further progress and refinement of variation in the same lines of function ... But there is no need in either case to assume the Lamarkian factor" (p. 447, quoting his own earlier paper). Read in modern terms, the habit itself isn't inherited, but it changes which genetic variants are advantageous; Baldwin himself, as Mayr (1963) points out, presented organic selection as an alternative to natural selection. Wikipedia places the idea against Darwin's use of *changes in habit*, such as flying squirrels and flightless beetles, which looked like Lamarckism (the inheritance of acquired characteristics); Baldwin's paper does not discuss those examples. Simpson (1953) says the idea was noted "independently and almost simultaneously" by Baldwin, Conwy Lloyd Morgan and Henry Fairfield Osborn; Mayr (1963) says Lloyd Morgan and Osborn "published the same thesis in the same year".
- **1942 — Julian Huxley** brought the idea into the Modern Synthesis, according to Simpson (1953) as an "unduly neglected" but "subsidiary factor" (see §11).
- **1953 — George Gaylord Simpson** gave the phenomenon its now-standard name ("I prefer the expression 'Baldwin effect'"), while doubting that it was common: "It probably has occurred, but there is singularly little concrete ground for the view that it is a frequent and important element in adaptation."
- **1963 — Ernst Mayr** named three assumptions "fatal to the hypothesis" (p. 611): the argument is stated for a single genotype, when what is exposed to selection is a phenotypically and genetically variable *population*; it does not stress enough that the degree of modification is itself genetically controlled; and it tacitly assumes that phenotypic rigidity is superior to flexibility. Elsewhere in the book (p. 147) he argued that plasticity "greatly reduces selection pressure" and so has "a retarding effect on evolution"; later authors describe this as plasticity masking genetic variation (see §10 and §11).
- **1987 — Geoffrey Hinton and Steven Nowlan**, working in early neural network research rather than biology, built a small computational model (described below) that demonstrated the effect "under some very specific and stringent limitations" (Puentedura 2003; see §4, and the criticism by Santos et al. 2015 in §11) and connected it explicitly to Baldwin's 1896 proposal — this paper is the reason the Baldwin effect is now a staple reference in evolutionary computation and artificial life research.
- **2007 — Erica Crispo** separated the Baldwin effect from Waddington's genetic assimilation, which "are often confused with one another", defined both in terms of genetic accommodation, and set out how they differ in their effect on plasticity (see §12).
- **2009 — Alexander Badyaev** argued, in a review, that observations of the house finch's colonization of North America are "consistent with" the process; it is not presented here as an experimental demonstration.

## 3. The Mechanism, Step by Step

The Baldwin effect requires three ingredients working together:

1. **Phenotypic plasticity.** Individuals can adjust their traits or behavior during their own lifetime in response to the environment — through learning, physiological acclimation, or developmental flexibility.
2. **A fitness benefit from that adjustment.** The individuals who successfully adapt survive and reproduce more than those who don't.
3. **Heritable variation in the *capacity* to adapt.** Some genotypes make the adjustment easier, faster, or more likely to succeed than others.

Given all three, the hypothesis says this can happen over generations (whether, and how often, it does is the subject of §10 and §11):

- In generation 1, most individuals only survive because they can *learn* the right behavior — it isn't innate yet. Learning is effortful, slow, and unreliable; many individuals fail to learn it in time and die before reproducing.
- Individuals whose genotype happens to make that learning slightly easier — faster, more reliable, requiring less trial and error — have a survival edge purely because they reach the adaptive behavior sooner.
- Over many generations, selection accumulates in favor of genotypes that make the trait easier to acquire.
- Eventually the trait can become so easy to acquire that it emerges automatically, with little or no learning required at all — it looks as if it has become "instinctive" or innate.

The philosopher Daniel Dennett summarized the logic memorably: "species can be said to pretest the efficacy of particular different designs by phenotypic (individual) exploration of the space of nearby possibilities. If a particularly winning setting is thereby discovered, this discovery will create a new selection pressure: organisms that are closer ..." (Dennett 1991, p. 186, quoted in Dennett 2003).

### Important: This Is *Not* Lamarckism

It's easy to mistake this for the inheritance of acquired characteristics, because the end result — a learned behavior becoming innate — looks exactly like what Lamarck proposed. The mechanism is entirely different, though:

- **Lamarckism** claims the *specific thing an individual learned* is transmitted to its offspring's genes.
- **The Baldwin effect** claims nothing of the sort. What's inherited is not the learned content — it's a genetic predisposition that happens to make the same learning easier for the next generation, arrived at purely through ordinary selection on existing genetic variation.

No information ever crosses from phenotype back into genotype. The loop closes entirely through differential survival and reproduction — standard natural selection, just applied to the capacity for adaptation rather than to a fixed trait.

## 4. The Classic Computational Demonstration: Hinton & Nowlan (1987)

The clearest illustration of the effect isn't biological at all — it's a small artificial model designed specifically to make the logic transparent: a 20-gene bit-string genome, an all-or-nothing needle-in-a-haystack fitness landscape, and learning reduced to its simplest possible form — blind guessing at the genome's undetermined (`?`) genes. With learning in the loop, a genome that's *close* to the single correct answer has a real, calculable chance of stumbling onto it within its own lifetime — turning an impossible spike into a landscape evolution can actually climb. Hinton and Nowlan reported that evolution without learning never solved the problem, while with learning incorrect alleles disappeared, correct alleles rose from about 25% to about 55%, and about 45% of alleles stayed plastic. This site's [rebuild](/learning-selection-interaction/hinton-nowlan-1987#10-this-sites-from-scratch-replication) shows the same pattern with different final levels (about 75% correct and 24% plastic).

*(The model shows the effect "under some very specific and stringent limitations" (Puentedura 2003): a single-spike fitness landscape, and no mutation mentioned. Its "persistent question marks", where the share of learnable alleles stops falling before all are fixed, were explained by Harvey (1993) as hitchhiking in the early sweep followed by genetic drift in a population of 1,000, once selection on the last few loci is weak. It is often used as an illustration, but its parameters are not biologically calibrated.)*

See **[Hinton & Nowlan (1987)](/learning-selection-interaction/hinton-nowlan-1987)** for the full mechanism, the algorithm step by step, and an interactive figure — three landscape shapes, the manufactured gradient in closed form, and a live genetic-algorithm race you can run yourself. A from-scratch reimplementation is available in the [HintonNowlan1987](https://github.com/doesburg11/HintonNowlan1987) repository.

### Computational Demonstrations Beyond Hinton-Nowlan

Hinton & Nowlan (1987) is the field's standard reference, but its abstract, single-optimum fitness landscape is a long way from a population of RL-capable agents in an ecology. Later work extends the model in several directions; some of it finds the effect, some finds conditions that limit it (Mayley 1996), and some a learning effect that works against it (Dopazo et al. 2001):

- **[Ackley & Littman (1991)](/learning-selection-interaction/ackley-littman-1991)** evolved populations of neural-network-controlled agents in an artificial environment, where each agent combined a fixed, genetically-specified network with a reinforcement-learning component. Populations with both learning and evolution together outperformed either mechanism alone. Each agent there has its own network, inherited and then adjusted during its own life — a genome-plus-individual-learning setup, closer to a learning ecology than Hinton & Nowlan's abstract bit-string landscape, but not the shared-policy design used in most of this project.
- **Mayley (1996)** named two conditions "necessary for the genetic assimilation of acquired characteristics": an evolutionary cost of learning, and "neighbourhood correlation" (individuals close in phenotype space are also close in genotype space). In his simulations, with cost-free learning about 15% of the population had the fully innate optimal genotype once the optimum was reached, against about 90% when learning carried a cost; on landscapes without neighbourhood correlation, evolution with and without learning "failed to find the optimum phenotype". Prosser (2022) re-ran the model on a smooth landscape with five traits changed per learning step, where Mayley had found no reliable assimilation: extended to 10,000 generations, assimilation did eventually occur, because the number of mutations per offspring varies by chance and is occasionally large enough to replace a learning step. With exactly one mutation per offspring it did not occur in all runs, as in Mayley's result; when the set of available learning moves was redrawn each generation, it occurred again. Prosser concludes that for a single-peaked landscape Mayley is "broadly correct", adding, from his reasoning about these runs, the caveat that neighbourhood correlation matters where each learning step has a minimum size and so a minimum fitness effect. A more nuanced result than Hinton & Nowlan's clean-cut demonstration, and relevant to the "learning masks selection" caveat in §10 below. (Checked against Mayley's preprint, Sussex report CSRP 409, February 1996.)
- **Arita & Suzuki (2000)** used the Iterated Prisoner's Dilemma to show strategies with enough plasticity first spreading through a population (shifting it from defection to cooperation) and then being replaced by a strategy with a modest amount of plasticity — one of the few models in this line to study a *dynamic* environment, where the best strategy depends on what the other agents do, rather than the fixed single-optimum landscape Hinton & Nowlan and most successors assume.
- **Watson & Wiles (2002)** modeled genetic assimilation explicitly, rather than the Baldwin effect in general, in a neural-network setting — useful given Crispo's point (§12 below) that the two are often confused.
- **Dopazo, Gordon, Perazzo & Risau-Gusman (2001)** extended Hinton & Nowlan's model to a perceptron: each of its connections is genetically fixed (+1 or −1) or flexible (?), and flexible connections are adjusted during life whenever the individual misclassifies one of M random patterns (in their example, fruits to eat or discard) against a fixed reference perceptron. Fitness rises with the fraction of patterns the individual did not need to learn, so misclassifications in the early stages of learning count against it; "except for this effect no explicit cost is assumed for the learning process". Unlike in Hinton & Nowlan's model, an individual with a few wrong fixed connections can still do well, so the fitness landscape has gradual slopes everywhere. They found a **halting effect**: "individuals that are allowed to learn have a reproductive success that outperforms that of individuals that do not learn. However, upon evolution, the latter get closer to the optimum", so that learning "gives rise to a halting of this process, in opposition of what is usually understood as the Baldwin effect". In the last stages "the overhead payed by the ? and −1 alleles that are left is so small that there is not an appreciable selection pressure to eliminate them"; the effect grows with more learning (M = 500 against M = 100), and in their comparison learning populations were "the best at eliminating the −1's" but less efficient at eliminating flexible ones. In an analytic limit with perfect learning, evolution stops before the optimum because flexible and correct alleles are "equally useful". They present this as the hindrance Mitchell (1996) had suggested, and name a cost of learning ("there are no 'free lunches' in nature") and a changing environment as extensions they were working on. Sznajder et al. (2012) list the model among those showing a decelerating effect of learning on genetic evolution. A useful reminder that the computational literature isn't uniformly supportive of the effect. (Checked against the paper.)
- **[Prosser (2022)](/learning-selection-interaction/prosser-2022)** moved from independent traits to *correlated* ones, with the correlation structure itself evolving, and argued that learning acting on correlated trait groups relaxes the classical prerequisites for genetic assimilation — producing either a hard "Optimizing Effect" (learning that directly re-tests correlated behaviours reliably reaches the global optimum) or a softer "Expediting Effect" (learning that only selects among environments merely accelerates evolution), depending on how directly learning engages the same representation evolution is searching.

A further extension worth noting is **Suzuki & Arita's (2004)** two-dimensional version, which, as the authors later summarised it, found that "a cooperative population more easily emerged through the interaction between evolution and learning called the Baldwin effect as the degree of the spatial locality became large" (Suzuki, Kato & Arita 2008) — connecting this line directly to the evolution of cooperation.

## 5. The Genotype–Phenotype Relation

To see exactly *where* in an organism's construction the Baldwin effect operates, it helps to be precise about what a phenotype actually is.

**Genotype** is an organism's hereditary information — its genes. **Phenotype** is the set of all its observable characteristics: morphology, physiology, biochemistry, and behavior. The naive way to relate them is:

> genotype (G) + environment (E) → phenotype (P)

But this is too passive. A genotype doesn't sit in an environment and simply get read off against it like a lookup table — it only ever interacts with the environment through a living, developing organism. Wikipedia's phenotype article puts the more accurate version this way:

> genotype (G) + organism & environment interactions (OE) → phenotype (P)

The **OE** term is doing real work here. It's not "environment" as a static backdrop — it's the *active, ongoing interaction* between the developing organism and its surroundings. This single term covers an enormous range of processes:

- **Non-agentic developmental plasticity** — no decision-making involved at all. Wikipedia's example is the plant *Hieracium umbellatum*, which grows bushy with broad leaves on rocky Swedish sea cliffs but prostrate with narrow leaves in sand dunes, the habitat the seed lands in determining the form.
- **Physiological acclimation** — UV exposure increasing melanin production, temperature affecting gene expression.
- **Learned behavior** — an animal acquiring a new foraging strategy, predator-avoidance tactic, or social behavior within its lifetime.

The Baldwin effect specifically concerns this last category: the *behavioral, learned* slice of OE. It's the part of phenotype construction where an agent, not just a developing body, is exploring options and being reinforced (or not) by outcomes.

## 6. Where Reinforcement Learning Fits — And Where It Doesn't

This is worth being precise about, because the analogy is genuinely illuminating but easy to overstate.

**Reinforcement learning (RL)** is a computational framework where an *agent* takes *actions* in an *environment*, receives *observations* and a *reward signal*, and updates a *policy* to improve its expected cumulative reward over time. Structurally, this maps well onto the **behavioral subset of OE**: an agent probing its environment, adjusting its behavior based on what happens, within its own lifetime — exactly the ingredient the Baldwin effect depends on.

**But it would be a mistake to think of RL as "OE minus the reward."** Two things push back on that framing:

1. **Biological learning is usually reward-driven too.** Trial-and-error learning in animals runs on reinforcement signals — hunger, pain, and dopaminergic reward-prediction-error are the biological originals that inspired the RL reward hypothesis in the first place. Strip the reward out of RL and you don't get closer to how animals learn; you get further away, landing on something closer to undirected random behavior — which is actually closer to what Hinton & Nowlan modeled (blind guessing, not reward-driven optimization) than to real animal learning.
2. **OE is broader than anything RL can represent.** The plasticity examples above — a plant's growth form, UV-triggered pigmentation — have no agent, no action, no policy. RL is a model of *agentic, behavioral* adaptation specifically; it says nothing about the large fraction of phenotypic plasticity that isn't behavioral at all.

So the more accurate statement is: **RL is a reasonable formal model of the agentic, reward-driven slice of organism–environment interaction — which is precisely the slice the Baldwin effect operates on for behavioral traits.** The reward function isn't an add-on to subtract for a "purer" biological analogy — it's the RL analogue of the fitness-linked reinforcement signals (hunger, pain, dopamine) that make biological learning directional in the first place.

This is why the Baldwin effect is often invoked in multi-agent reinforcement learning research: pair a genome (heritable parameters shaping an agent's physiology or starting conditions) with a shared or evolving RL policy (the "lifetime learning" layer), and you have a direct computational instantiation of the same G + OE → P loop biology describes.

### A Caveat Rarely Stated: The Reward Function Is Itself Evolved

In biology, reward is not given — it is an evolved proxy. Hunger, pain, curiosity and social approval are signals natural selection tuned precisely *because* fitness itself is too sparse and too delayed to learn from directly. An animal does not receive reinforcement for the abstract fact of reproducing; it receives it for eating, for warmth, for mating — proximate correlates of fitness that are dense enough to support learning.

Nearly every computational model hand-designs its reward function instead, which quietly moves a large piece of the adaptation out of the model and into the modeller. Making the reward function heritable and mutable would be a substantially more faithful model of the nature/nurture relationship — and would directly address the sparse-signal problems that simulations in this area routinely encounter.

## 7. Four Things That Are Not the Same

These are habitually conflated, and the distinctions determine whether a given setup *can* exhibit the Baldwin effect at all:

- **Genetic algorithm (GA)** — an optimization method. Population, fitness, selection, mutation, crossover. No lifetime, no learning.
- **Neuroevolution** — a GA whose genome *is* a neural network. The network evaluated is the network inherited; genotype and phenotype collapse into a single object.
- **NEAT** — neuroevolution with three biologically serious additions: *innovation numbers* that let crossover align genes by ancestry rather than by position (a homology mechanism, which is exactly what meiotic recombination does), *speciation* that shelters structural innovations from immediate competition, and *complexification* from minimal starting topologies. HyperNEAT adds indirect encoding via CPPNs — the only genuine *development* in this list, where a compact genome specifies a rule from which a large phenotype is constructed.
- **Multi-agent reinforcement learning (MARL)** — a learning method, with no genome and no inheritance.

**The Baldwin effect is none of these — it is a phenomenon**, not a method. It requires two genuinely separated timescales: slow generational change in an inherited genome, and fast within-lifetime adaptation that is *not* inherited. Plain GA has no learning. Plain neuroevolution has no lifetime distinct from the evolved object. Plain MARL has no genome. Each is individually incapable of producing the effect.

It appears only when a genome layer and a learning layer are combined **and kept architecturally distinct** — the learned adjustment must never be written back into the genome. Write it back and you have a memetic or Lamarckian algorithm: often better optimization, but no longer this phenomenon.

Two further observations. NEAT extended with evolved local Hebbian learning rules has been built and tested (Stanley, Bryant & Miikkulainen 2003): the genome specified the initial weights and the learning rules, and synapses were reset to those initial weights before each trial. In a foraging task that required a change of policy within a lifetime, networks with plastic synapses could solve it (3 of 5 runs), but fixed-weight recurrent networks solved it "faster and more reliably" — so the study shows that plasticity *can* be evolved in NEAT, not that a Baldwin effect occurred. And there is a real tension in NEAT more generally: complexification solves the multi-gene coadaptation problem by a *different* route, growing the search space incrementally rather than smoothing a fixed one. NEAT may therefore make the Baldwin effect less *necessary* rather than more available.

## 8. A Worked Example: Modeling the Baldwin Effect in Multi-Agent RL

To make this concrete, consider a predator–prey simulation where agents are trained with reinforcement learning (PPO) *and* carry a heritable genetic trait — say, a **metabolic rate** that scales how efficiently an agent converts food into energy, and how much energy it burns per step just staying alive.

**The genotype:** each agent inherits a `metabolic_rate` value from its parent, with small random mutations at each reproduction event.

**The OE loop:** the agent's RL policy — shared across its species, trained continuously via PPO — determines its actual foraging and hunting behavior. This is the "lifetime learning" layer. Crucially, the genome is never shown to the policy directly; it only ever expresses itself through the energy economics of every step the agent takes.

**Two directions of feedback, and this is the interesting part:**

- **Darwin direction:** as the policy gets better at foraging, some metabolic rates become more advantageous than others — an agent that burns energy fast needs to be very good at finding food to break even, so once the policy is competent, high-metabolism agents either thrive or starve much more sharply than before. This changes which genomes get selected across generations.
- **Baldwin direction:** the reverse leg — does the *resulting* shift in the population's genetic makeup then feed back and change what the shared policy needs to learn? This is the harder direction to demonstrate, because it requires showing that genome state causally shapes subsequent learning outcomes, not just that learning outcomes shape genome selection.

In practice, running this kind of experiment surfaces practical difficulties, one of which echoes Mayr's objection that plasticity weakens selection (§10): the signal is often weak until the policy is already competent, population crashes destroy usable data, and a population that starts near its fitness equilibrium may show no visible drift at all — even while selection pressure is technically present the whole time. Demonstrating a *complete*, causally verified Baldwin/Darwin loop — not just a plausible correlation — turns out to be a genuinely hard empirical bar to clear, in silico as much as in biology.

This loop is exactly what the site's [PredPreyGrass](/learning-selection-interaction/predpreygrass) simulations are built to probe: agents inherit a speed genome, a shared PPO policy supplies the lifetime learning layer, and ecological success determines which genomes reproduce.

The metabolic-rate scenario above is not hypothetical — it has been run for real, with a full neutral-drift control. The result: null, under the shared-PPO-policy architecture described in the previous paragraph; a later, deliberately extreme version of the same trait (Trial 11, a positive control) gave only a weak, predator-only signal. See the [Darwin/Baldwin Trial Log](/learning-selection-interaction/darwin-baldwin-trial-log) for that trial and the ten others that shared this architecture — and for the twelfth trial, which replaced it with a per-agent genome-and-network design and produced the track's first statistically decisive positive result (p < 0.00001 for combined evolution-and-learning against every degraded alternative), in a rebuild of Ackley & Littman's world rather than PredPreyGrass. A later trial (Trial 15) returned to a shared PPO policy, one that sees each animal's own genes, and found that whether the policy keeps learning changes how predator speed evolves (two branch points of one training run) — consistent with sharing the policy not being a barrier by itself; see [Learning Steers Body Evolution](/learning-selection-interaction/predpreygrass-continuous/evolving-bodies). This is learning steering evolution in a broad, Baldwin-style sense, not the classic Baldwin effect: the learning is one policy shared by the species, and no animal learns on its own.

## 9. Why Demonstrating It Is Hard

Worth stating plainly, since simulation results in this area are easy to over-read.

The **forward direction** — learning quality reshaping which genotypes are selected — is comparatively easy to observe. The **reverse leg** is the hard one: showing that the resulting genetic shift feeds back and changes what must be learned. A correlation between the two across a training run is weak evidence, because both series typically trend with overall training progress; a shared confound is at least as good an explanation as a causal loop.

Distinguishing a genuine bidirectional loop from a shared confound requires **intervention**, not observation:

- **Freeze the genome.** Run an identical experiment with mutation disabled and show the effect disappears.
- **Transplant the genome.** From a common policy checkpoint, continue one branch with the evolved genome distribution and one reset to the founder distribution, and show that learning outcomes diverge.
- **Look for temporal precedence.** In a lagged cross-correlation, causal influence should show one series *leading* the other, after detrending both.

Two further practical traps are worth naming. A population founded at its fitness optimum will show no directional drift even while selection pressure is present throughout — there is simply nothing to correct, and the absence of movement is not the absence of selection. And the selective signal may only be strong within a narrow window: early on, an incompetent policy makes all genotypes fare alike; later, the trait converges on a neutral point and the gradient exhausts itself.

## 10. The Counter-Hypothesis: The Mayr Effect

Any honest treatment must give the opposing prediction equal weight, because it is not a fringe objection.

Mayr's argument, labelled the **Mayr effect** by Lambert et al. (2025), who describe it as plasticity "masking genetic variation", is that plasticity therefore *slows* gene-level evolution: "The ability of the phenotype to respond to demands of the environment without mutation greatly reduces selection pressure. One must assume therefore that easy modifiability of the phenotype has a retarding effect on evolution, contrary to the claims of the adherents of the 'Baldwin effect'" (Mayr 1963, p. 147). The idea: if an organism can compensate for a suboptimal genotype, plasticity can reduce the selection pressure acting on genetic differences.

The logic is sound, and it is the exact mirror image of Baldwin's. Whether plasticity accelerates or retards genetic change is therefore **not settled by principle** — it depends on the balance between how much fitness advantage genetic differences confer and how completely plasticity papers over them. Mayley (1996) made a related point computationally: "For the genetic assimilation of a beneficial acquired characteristic, there must be an evolutionary cost to be paid for having that character adaptive over having it genetically specified"; in artificial systems where learning is assessed only after the lifetime and so carries no implicit cost, "genetic assimilation does not take place" (preprint, Sussex CSRP 409).

Recent modelling work putting both hypotheses into a single model (Lambert, Achaz, Le Rouzic & Loison 2025, a preprint), which "combines the minimal number of ingredients to account for extinction, selection, mutation and plasticity", finds that below a threshold level of plasticity more plasticity helps a population escape extinction, while at high levels it slows adaptation: by its title, *intermediate* levels of plasticity favour evolutionary rescue. Not maximal plasticity, and not none.

A similar shape appears elsewhere: Arita & Suzuki found populations settling on a modest rather than maximal level of plasticity. Cumulative culture may likewise need transmission fidelity in an intermediate band — too lossy and improvements are lost faster than they accumulate, too faithful and there is no selective filter (an argument this page makes, not a result it cites). These are a few cases, not a general law.

**A practical corollary for simulation designers:** making a genome trait visible to the policy's observation space is not unambiguously helpful. It may strengthen the Baldwin direction by letting the policy condition its behaviour on genotype, but it may also strengthen the Mayr direction by improving compensation. Which effect dominates is an empirical question, and the answer is not knowable in advance.

## 11. Status in Evolutionary Biology: Contested and Often Left Out {/* #11-status-in-evolutionary-biology-contested-and-marginal */}

Evolutionary biologists have treated the Baldwin effect with more scepticism than computer scientists, cognitive scientists and evolutionary psychologists, who often invoke it (Santos et al. 2015; see the last paragraphs of this section).

**The Modern Synthesis treated it as a subsidiary factor; later some of its leading figures turned against it, and several textbooks leave it out.** According to Simpson (1953), Huxley (1942) "brought the 'unduly neglected' Baldwin effect into the synthetic theory as a subsidiary factor", and most followers of the synthetic theory, Mayr (1951) among them, recognised it as such, "although it is seldom assigned a major role in evolution". Simpson himself found the soberer examples of Baldwin, Lloyd Morgan and Osborn "usually open to the objection" that there was "no evidence whatever" that the traits had occurred as accommodations before they became hereditary, but judged that in a few cases, such as callosities, the effect provided "a plausible explanation" of how natural selection could have produced the result, "not alternative to that of natural selection". Santos, Szathmáry and Fontanari (2015) sum up the reception: Simpson (1953) was "indulgent with the theoretical plausibility" of the effect, while Mayr (1963) and Dobzhansky (1970) were "utterly hostile towards it, recommending to discard this concept altogether". Several influential textbooks of the 2000s (Ridley 2004, Futuyma 2005, Barton et al. 2007) do not mention Baldwin at all. For Futuyma (2005) this was checked for this page: a search of the text layer of all 608 pages finds neither "Baldwin" nor "organic selection", while Waddington's genetic assimilation is discussed (p. 319). The scan's text has some recognition errors, so a missed word cannot be fully ruled out.

**Mayr's own words match that summary.** In *Animal Species and Evolution* (1963), a section headed "Baldwin Effect" (pp. 610–612) finds "that the conceptual assumptions underlying the hypothesis of the Baldwin effect make it desirable to discard this concept altogether", and names three assumptions that "seem to be fatal to the hypothesis" (p. 611). This appears to mark a change from the position Simpson attributed to Mayr in 1951, when he recognised the effect as a subsidiary factor. His verdict: "It seems to me that it has no validity, in the typological form originally proposed by Baldwin, and that it is not legitimate to transfer the term to the phenomenon of the selection of polygenic threshold shifts" (p. 612). He further writes that introducing the separate term "genetic assimilation" for the accumulation of polygenic threshold genes by selection "beclouds the issue", and that what Waddington designates as genetic assimilation "is one of the normal aspects of the process of natural selection" (p. 612).

**Dobzhansky's own words are milder than that summary.** The passages of his 1970 book checked for this page contain no explicit rejection of the ideas. Baldwin is not in the index. "Organic selection", the name Baldwin gave the effect in 1896, appears in a neutral definition: "The term organic selection has been coined to describe the parallelism between racial genotypic and environmental phenotypic variability" (p. 303). He calls Waddington's genetic assimilation "a similar tour de force" and qualifies its Lamarckian interpretation: "The analogy with alleged Lamarckian inheritance is superficial, at best, as Waddington clearly realizes" (p. 211). In 1951 he had called organic selection "a perhaps unnecessary term" for "this very real and important trend" (p. 155, quoted by Lewin 1998), a doubt about the name more than about the trend; whether he meant the Baldwin effect there is not clear. The pages checked were 40–41, 96–97, 210–211 and 302–307, so a rejection elsewhere in the book cannot be ruled out.

**What is missing is evidence, not plausibility.** Santos et al. note that "at present there appears to be **no clear empirical evidence** for Baldwin effects". The mechanism is coherent and widely accepted as a *possibility*; what is lacking is demonstrated cases in nature.

**Two laboratory experiments.** The two empirical studies this page cites are selection experiments with fruit flies, in which the experimenters chose which flies bred. Neither demonstrates the effect in nature.

- **Waddington (1953).** A wild strain bred at 25 °C produced no flies with a break in the posterior wing crossvein. A heat shock of the pupae (40 °C for four hours at an age of 21–23 hours) produced such flies in part of the population. Selection for and against this heat-induced trait made rapid progress in both directions. After about 14 generations, some flies in the selected line showed the break without the heat shock, and from these Waddington built lines that "threw a high proportion" of crossveinless flies at a constant 25 °C. Waddington interpreted this as genetic assimilation of a response to the environment; the response was not learned behaviour, and as section 12 explains, genetic assimilation is related to the Baldwin effect but not the same.
- **Mery & Kawecki (2004).** Fly populations were selected to lay their eggs on an orange or a pineapple medium, either with or without the chance to learn, by an aversion to quinine, which medium to avoid. Where selection favoured pineapple, the medium the flies preferred less at the start, lines that could learn evolved a stronger innate preference for it than lines that could not. Where selection favoured orange, already preferred at the start (58% of eggs), the innate preference evolved more slowly in lines that could learn. The results are consistent with the Baldwin direction in one case and the Mayr direction (section 10) in the other, but the authors could not exclude that the exposure to quinine, which only the learning lines met, added to the selection, although they saw no loss of fertility or survival from it.

**The surrounding question is very much alive.** Plasticity-led evolution is central to the Extended Evolutionary Synthesis debate — West-Eberhard, Pigliucci and Laland arguing for a larger causal role for plasticity, Futuyma and others pushing back. Whether plasticity and its evolutionary consequences are fully integrated into contemporary evolutionary theory remains genuinely open.

**But the terminology has moved on.** Following West-Eberhard and Crispo, **genetic accommodation** is the modern umbrella term ("the process of heritable changes that occur in response to a novel induction"), and **genetic assimilation** is one type of it, which "should act to decrease plasticity (i.e., increase canalization)" within a given range of environmental conditions, where that is adaptive (Crispo 2007). The Baldwin effect is now described in terms of accommodation: West-Eberhard (2003, p. 153) treats it as a type of genetic accommodation, while Crispo calls genetic accommodation "a key component" of it. Recent biological work, in this page's impression, more often speaks of "plasticity-first evolution" than of the "Baldwin effect."

**The disciplinary asymmetry is documented and pointed.** The tension among evolutionary biologists is unmatched by evolutionary computationalists, cognitive scientists and evolutionary psychologists, who invoke the effect as a major evolutionary force behind the emergence of mind and of language. One review makes the charge in its title, "the computational roots of an illusion": it shows that a standard population-genetics model solves Hinton and Nowlan's task without learning, and concludes that the Baldwin effect "is once again in need of convincing theoretical foundations" (Santos et al. 2015).

Together with the criticism of Hinton & Nowlan's assumptions (section 4) and the halting effect found by Dopazo et al., these points suggest one reading, offered here as this page's own: **computational demonstrations exist, several of them listed in section 4, but depend on the assumptions built into the models, the evidence from nature is thin, and evolutionary biologists disagree with computational and cognitive scientists on how much the demonstrations show.** Anyone building simulations in this space should keep all three in mind, which is an argument for doing the work carefully, not for abandoning it.

## 12. Common Misconceptions, Addressed Directly

- **"The Baldwin effect is just Lamarckism with extra steps."** No — see §3 above. The mechanism is entirely selectionist; nothing acquired is ever transmitted.
- **"If a trait becomes innate, that proves the Baldwin effect happened."** Not on its own. A trait becoming more heritable and less dependent on learning over generations — a process called **genetic assimilation** — is consistent with it, but not proof: the trait may have been selected directly without ever being learned first, which is Simpson's (1953) objection that for most proposed examples there was "no evidence whatever" that the traits had occurred as accommodations before they became hereditary (§11). Nor should the two be conflated. Crispo (2007) notes that the two "are often confused with one another" and separates them by what happens to plasticity. In the Baldwin effect, "selection may act to change mean trait values without changing the level of plasticity", or it can "result in increases in the level of plasticity"; in certain cases it could also include a decrease (her Table 1). Genetic assimilation, "conversely, should act to decrease plasticity (i.e., increase canalization)", while the mean phenotype in the inducing environment stays the same. "Both the Baldwin effect and genetic assimilation may occur simultaneously for a trait within a population."
- **"Learning always speeds up evolution."** Not necessarily — see §10. If a policy or developmental system becomes *too* good at compensating for a poor genotype, it masks genetic differences from selection rather than amplifying them.
- **"A simulation with agents that learn and reproduce demonstrates the effect."** Only if three conditions hold: genome and learning layer are architecturally separate, learned adjustments are genuinely lost at death rather than inherited, and — the hard part — the genome shift can be shown *causally* to have altered subsequent learning outcomes, rather than merely correlating with them. See §9.

## 13. Related but Distinct: Other Bridges Between Nature and Nurture

The Baldwin effect connects nature and nurture on one specific axis: the evolutionary timescale. Several other bridges exist, and for *human* behavior in particular the Baldwin effect is probably not the most promising of them.

- **Gene–culture coevolution (dual inheritance theory).** Culture treated as a second inheritance system with its own transmission rules — vertical, oblique, horizontal — its own selection, and its own rate. This has a well-studied empirical case: **lactase persistence**, "one of the clearest examples of niche construction in humans"; of the many cases in which culture has co-directed human evolution, Gerbault et al. (2011) write, "none are so well studied, clear-cut, widespread and well supported as the coevolution of lactase persistence (LP) and dairying". The allele most associated with it in Europeans was very rare or absent in early Neolithic central Europeans, and a simulation fitted to data on its frequency and on farming arrival dates across Europe infers that it first underwent selection among dairying farmers around 7,500 years ago (Itan et al. 2009). Because the trait is unlikely to give an advantage without a supply of fresh milk, the authors use a gene–culture coevolutionary model in which lactase persistence is favoured only in cultures practising dairying, and dairying is more favoured in lactase-persistent populations. Of the two explanations for why the trait and dairying occur together, Gerbault et al. report that the one in which lactase persistence was selected after milk production and dairy consumption spread is "better supported by recent findings from archaeological research" than the reverse, in which only populations already high in lactase persistence took up dairying: nurture and nature steering each other, with the archaeological evidence favouring dairying first.
- **Cultural evolution and iterated learning.** Linguistic structure emerges from repeated transmission through a **learning bottleneck**, with no genetic change and no individual insight required. This may actually *preempt* the Baldwin effect for language: cultural change is far too fast for genetic assimilation to track, so language plausibly adapts to brains rather than brains adapting to language.
- **Niche construction.** Organisms modify their environments, and those modifications become selection pressures on themselves and their descendants — "ecological inheritance" as a third channel alongside genes and culture. Any simulation where agents deplete or reshape a resource they also depend on already contains this.
- **Evolved inductive biases.** On this view the genome encodes not behavior but a *wiring rule* — a learning architecture with strong priors. Nature is the inductive bias; nurture is the data. Computationally this is meta-learning: an outer loop shaping what the inner loop finds easy to acquire. It has the same two-timescale structure as the Baldwin effect, but the object of selection is the *learning system* rather than a behavioral trait.

Two further mechanisms belong in this family and aren't reflected in the bullets above: **genetic accommodation** (West-Eberhard, 2003), which generalizes genetic assimilation into selection that can just as easily *increase* plasticity as remove it — in Crispo's (2007) table genetic accommodation can leave plasticity unchanged or move it either way, genetic assimilation decreases it, and the Baldwin effect leaves it unchanged or increases it (in certain cases, she adds, it could also decrease it); and **epigenetic inheritance** (Jablonka & Lamb, 1995), a third timescale of environmentally-induced marks on gene expression that outlive one lifetime without changing the DNA sequence. The diagram below places all six mechanisms — Baldwin included — on one map, showing which generalize it, which run in parallel through a different channel, and which invert its logic outright.

<BeyondBaldwinDiagram />

A structural note for anyone modelling these. Cultural transmission is **lossy**, and the loss is generative rather than merely degrading. A learner observes a finite sample of behavior, cannot see the reasoning behind it, and reconstructs the rest using their own inductive biases. That bottleneck acts as a *filter* selecting for whatever is learnable from partial data — which is exactly what structure provides. Remove the bottleneck and the pressure vanishes: lossless transmission preserves unstructured systems just as happily as structured ones. A model in which every agent shares one set of parameters therefore cannot exhibit cultural emergence — not because the transmission channel is weak, but because it is perfect, and there is no filter for anything to be selected through.

## References

**Primary theoretical sources**

- Baldwin, J. M. (1896). "A New Factor in Evolution." *The American Naturalist*, 30(354), 441–451 & 536–553.
- Morgan, C. L. (1896). "On modification and variation." *Science*, 4(99), 733–740.
- Darwin, C. (1859). *On the Origin of Species by Means of Natural Selection*. John Murray. *(Flying squirrels and flightless beetles: pp. 134–139, 179–186, as cited by Wikipedia's Baldwin effect article.)*
- Waddington, C. H. (1942). "Canalization of development and the inheritance of acquired characters." *Nature*, 150(3811), 563–565.
- Huxley, J. (1942). *Evolution: The Modern Synthesis*. Allen & Unwin. *(Cited here through Simpson 1953.)*
- Mayr, E. (1951). "Speciation in birds." *Proceedings of the Xth International Ornithological Congress*, 91–131. *(Cited here through Simpson 1953.)*
- Simpson, G. G. (1953). "The Baldwin Effect." *Evolution*, 7(2), 110–117.
- Mayr, E. (1963). *Animal Species and Evolution*. Harvard University Press. *(Masking: p. 147; section "Baldwin Effect": pp. 610–612.)*
- Dobzhansky, T. (1951). *Genetics and the Origin of Species* (3rd ed.). Columbia University Press.
- Dobzhansky, T. (1970). *Genetics of the Evolutionary Process*. Columbia University Press.
- Lewin, P. D. (1998). *Embryology and the Evolutionary Synthesis: Waddington, Development and Genetics*. PhD thesis, University of Leeds. https://etheses.whiterose.ac.uk/1455/
- Ridley, M. (2004). *Evolution* (3rd ed.). Blackwell. *(With Futuyma 2005 and Barton et al. 2007, cited by Santos et al. 2015 as textbooks that do not mention Baldwin.)*
- Futuyma, D. J. (2005). *Evolution*. Sinauer.
- Barton, N. H., Briggs, D. E. G., Eisen, J. A., Goldstein, D. B., & Patel, N. H. (2007). *Evolution*. Cold Spring Harbor Laboratory Press.
- West-Eberhard, M. J. (2003). *Developmental Plasticity and Evolution*. Oxford University Press.
- Crispo, E. (2007). "The Baldwin effect and genetic assimilation: revisiting two mechanisms of evolutionary change mediated by phenotypic plasticity." *Evolution*, 61(11), 2469–2479. *(A "Perspective" article — contains no simulations. The reference for disentangling the Baldwin effect, genetic assimilation and genetic accommodation; Table 1 compares their effect on plasticity. Checked for this page against the full text.)*

**Computational demonstrations**

- Hinton, G. E., & Nowlan, S. J. (1987). "How Learning Can Guide Evolution." *Complex Systems*, 1, 495–502.
- Ackley, D., & Littman, M. (1991). "Interactions between learning and evolution." In *Artificial Life II*, 487–509.
- Mayley, G. (1996). "Landscapes, Learning Costs, and Genetic Assimilation." *Evolutionary Computation*, 4(3), 213–234. Preprint: "No Pain, No Gain: Landscapes, Learning Costs and Genetic Assimilation", Cognitive Science Research Paper 409, University of Sussex, February 1996: https://www.sussex.ac.uk/informatics/cogslib/reports/csrp/csrp409.pdf *(Quotes on this page are from the preprint.)*
- Mitchell, M. (1996). *An Introduction to Genetic Algorithms*. Cambridge, MA: MIT Press. *(Not read for this page; cited as Dopazo et al. 2001 quote it.)*
- Turney, P. (1996). "Myths and Legends of the Baldwin Effect." *ICML-96 Workshop on Evolutionary Computing and Machine Learning*. *(On the conflation of the effect with mere synergy in evolutionary computation.)*
- Watson, R. A., & Pollack, J. B. (1999). "How symbiosis can guide evolution." *ECAL*, 29–38.
- Arita, T., & Suzuki, R. (2000). "Interactions between learning and evolution: the outstanding strategy generated by the Baldwin effect." *Artificial Life VII*, 196–205.
- Dopazo, H., Gordon, M. B., Perazzo, R., & Risau-Gusman, S. (2001). "A Model for the Interaction of Learning and Evolution." *Bulletin of Mathematical Biology*, 63(1), 117–134. https://doi.org/10.1006/bulm.2000.0207
- Watson, R. A., & Wiles, J. (2002). "The Rise and Fall of Learning: A Neural Network Model of the Genetic Assimilation of Acquired Traits." *CEC 2002*, 600–605.
- Stanley, K. O., & Miikkulainen, R. (2002). "Evolving Neural Networks Through Augmenting Topologies." *Evolutionary Computation*, 10(2), 99–127.
- Stanley, K. O., Bryant, B. D., & Miikkulainen, R. (2003). "Evolving Adaptive Neural Networks with and without Adaptive Synapses." *CEC 2003*, 2557–2564.
- Suzuki, R., & Arita, T. (2004). "Interactions between learning and evolution: the outstanding strategy generated by the Baldwin effect." *BioSystems*, 77(1–3), 57–71. *(Extends the IPD work with spatial locality.)*
- Suzuki, R., Kato, M., & Arita, T. (2008). "Cyclic coevolution of cooperative behaviors and network structures." *Physical Review E*, 77, 021911. *(Summarises the spatial result of Suzuki & Arita 2004 in its introduction.)*
- Lambert, A., Achaz, G., Le Rouzic, A., & Loison, L. (2025). "The Baldwin effect reloaded: Intermediate levels of phenotypic plasticity favor evolutionary rescue." bioRxiv 2025.01.17.633614. *(Preprint; names the "Mayr Effect".)*
- Houghton, C. (2024). "Cooperation as well as learning: A commentary on 'How learning can guide evolution' by Hinton and Nowlan." arXiv:2409.15609. *(Note: contains no learning mechanism — cooperation substitutes for it rather than interacting with it.)*
- Houghton, C. (2025). "Cooperation guides evolution in a minimal model of biological evolution." arXiv:2504.05096.
- Prosser, D. (2022). *The Interaction Between Lifetime Learning and Evolution*. PhD thesis, University of Southampton. https://eprints.soton.ac.uk/467571/
- Sznajder, B., Sabelis, M. W., & Egas, M. (2012). "How Adaptive Learning Affects Evolution: Reviewing Theory on the Baldwin Effect." *Evolutionary Biology*, 39, 301–310.

**Empirical**

- Waddington, C. H. (1953). "Genetic assimilation of an acquired character." *Evolution*, 7(2), 118–126.
- Mery, F., & Kawecki, T. J. (2004). "The effect of learning on experimental evolution of resource preference in *Drosophila melanogaster*." *Evolution*, 58(4), 757–767. Open copy: https://folia.unifr.ch/unifr/documents/299540
- Badyaev, A. V. (2009). "Evolutionary significance of phenotypic accommodation in novel environments: an empirical test of the Baldwin effect." *Philosophical Transactions of the Royal Society B*, 364(1520), 1125–1141.

**Critical perspectives**

- Santos, M., Szathmáry, E., & Fontanari, J. F. (2015). "Phenotypic plasticity, the Baldwin effect, and the speeding up of evolution: the computational roots of an illusion." *Journal of Theoretical Biology*, 371, 127–136. Preprint: arXiv:1411.6843.
- Futuyma, D. J. (2021). On the Extended Evolutionary Synthesis debate.
- Harvey, I. (1993). "The puzzle of the persistent question marks: A case study of genetic drift." In S. Forrest (ed.), *Proceedings of the Fifth International Conference on Genetic Algorithms (ICGA-93)*. Morgan Kaufmann.
- Dennett, D. C. (1991). *Consciousness Explained*. Little, Brown. *(The "pretest" passage, p. 186.)*
- Dennett, D. C. (2003). "The Baldwin Effect: A Crane, Not a Skyhook." In B. H. Weber & D. J. Depew (eds.), *Evolution and Learning: The Baldwin Effect Reconsidered*, 69–106. MIT Press.
- Puentedura, R. R. (2003). "The Baldwin Effect in the Age of Computation." In B. H. Weber & D. J. Depew (eds.), *Evolution and Learning: The Baldwin Effect Reconsidered*, 219–234. MIT Press.

**Bridges between nature and nurture**

- Cavalli-Sforza, L. L., & Feldman, M. W. (1981). *Cultural Transmission and Evolution: A Quantitative Approach*. Princeton University Press.
- Boyd, R., & Richerson, P. J. (1985). *Culture and the Evolutionary Process*. University of Chicago Press.
- Rogers, A. R. (1988). "Does biology constrain culture?" *American Anthropologist*, 90(4), 819–831.
- Kirby, S. (2002). "Natural language from artificial life." *Artificial Life*, 8, 185–215.
- Jablonka, E., & Lamb, M. J. (1995). *Epigenetic Inheritance and Evolution: The Lamarckian Dimension*. Oxford University Press.
- Odling-Smee, F. J., Laland, K. N., & Feldman, M. W. (2003). *Niche Construction: The Neglected Process in Evolution*. Princeton University Press.
- Itan, Y., Powell, A., Beaumont, M. A., Burger, J., & Thomas, M. G. (2009). "The origins of lactase persistence in Europe." *PLoS Computational Biology*, 5(8), e1000491. https://doi.org/10.1371/journal.pcbi.1000491 *(Checked against the abstract.)*
- Gerbault, P., Liebert, A., Itan, Y., Powell, A., Currat, M., Burger, J., Swallow, D. M., & Thomas, M. G. (2011). "Evolution of lactase persistence: an example of human niche construction." *Philosophical Transactions of the Royal Society B*, 366(1566), 863–877. https://doi.org/10.1098/rstb.2010.0268 *(Checked against the full text.)*
- Henrich, J. (2016). *The Secret of Our Success*. Princeton University Press.
- Zador, A. (2019). "A critique of pure learning and what artificial neural networks can learn from animal brains." *Nature Communications*, 10, 3770.

**Reference works**

- Weber, B. H., & Depew, D. J., eds. (2003). *Evolution and Learning: The Baldwin Effect Reconsidered*. MIT Press.
- Wikipedia contributors. ["Baldwin effect."](https://en.wikipedia.org/wiki/Baldwin_effect) *Wikipedia, The Free Encyclopedia*.
- Wikipedia contributors. ["Phenotype."](https://en.wikipedia.org/wiki/Phenotype) *Wikipedia, The Free Encyclopedia*.
