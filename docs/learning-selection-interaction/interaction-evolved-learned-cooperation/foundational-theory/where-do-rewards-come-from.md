---
id: where-do-rewards-come-from
title: Where Do Rewards Come From?
description: "Singh, Lewis & Barto's Where Do Rewards Come From? (2009): evolving the internal reward that serves fitness, its two domains, and a single related run in this project."
sidebar_position: 12
slug: /learning-selection-interaction/where-do-rewards-come-from
---

import FounderEffectReplay from '@site/src/components/FounderEffectReplay';

# Where Do Rewards Come From?

<div className="site-box">Standard reinforcement learning takes the reward function as given — an agent maximizes whatever scalar signal it's handed, and RL theory has nothing to say about where that signal comes from. Singh, Lewis &amp; Barto's *"Where Do Rewards Come From?"* (2009) answers that question by placing reward itself inside an evolutionary loop: evolution searches for the internal reward function that best serves reproductive fitness, and the resulting reward — an agent's proximate, moment-to-moment motivation — need not resemble the ultimate fitness criterion it was selected for at all.</div>

This is the direct theoretical foundation for a question this site returns to repeatedly: [evolution shapes *what* an agent wants; within-lifetime learning shapes *how it gets it*](/learning-selection-interaction/theory). This paper gives that distinction a formal, computational framework; the authors name Ackley & Littman (1991) and Uchibe & Doya (2008) as earlier work closer to their aims.

## 1. The Question the Paper Asks

In computational RL, reward functions determine the problem an agent is trying to solve — but RL theory is "completely insensitive to the source of rewards." The paper argues this is misleading if you want to relate RL to real animal reward systems, for a specific reason: primary rewards in animals are hard-wired by evolution because of their relevance to reproductive success, but the precise *form* that hard-wiring takes is an open evolutionary design question, not something RL theory addresses.

The paper's proposal: treat reward-function design itself as something evolution optimizes, and formalize what an *optimal* reward function means once fitness — not reward — is evolution's actual currency.

## 2. All Reward Is Internal

Before formalizing anything, the paper makes an argument about *where* reward signals live at all. The usual RL picture shows an agent receiving reward from its environment. But for an animal, "environment" is misleading shorthand — reward signals (a dopamine response, a hunger signal) are always generated *inside* the organism, by systems that are themselves part of what the organism must adapt to. Once you accept that, the internal/external distinction that usually organizes discussions of "intrinsic vs. extrinsic" reward stops being about where the signal is generated (always internal) and becomes a question about *what part of the internal architecture generated it, and for what*.

<figure style={{ margin: '0 0 1.25rem 0', textAlign: 'center' }}>
  <div style={{ width: '100%', maxWidth: '1180px', margin: '0 auto', overflow: 'hidden' }}>
    <div className="blue-banner">
      <div className="blue-banner-title">All Reward Is Internal</div>
      <div className="blue-banner-subtitle">Recreated from Figure 1. Left: the usual textbook view, where primary reward comes from a critic in "the environment." Right: the paper's actual view — the environment is factored into an internal and external part, both inside the boundary of the organism itself for the internal part; every reward signal comes from the internal environment's critic, never directly from the external world.</div>
    </div>
    <img
      src="/img/learning-selection-interaction/interaction-evolved-learned-cooperation/where-do-rewards-come-from/figure-1-agent-environment.svg"
      alt="Display 1: Two-panel diagram. Left panel, 'Standard View': an Agent box and an Environment box exchange Actions and States; a Critic nested inside the Environment box sends Rewards to the Agent. Right panel, 'Organism View': a dashed boundary labeled Organism encloses an Agent box and an Internal Environment box (itself containing a Critic that sends Rewards to the Agent, and exchanging Decisions (Agent to Internal Environment) and States (Internal Environment to Agent)); outside the Organism boundary sits an External Environment box, connected to the Internal Environment (not the Agent directly) by Actions (Internal Environment to External Environment) and Sensations (External Environment to Internal Environment) — the Agent never interfaces with the External Environment directly, only through the Internal Environment."
      style={{ display: 'block', width: '100%', height: 'auto' }}
    />
  </div>
  <figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 1:</strong> Recreated from Singh, Lewis &amp; Barto's (2009) Figure 1.</figcaption>
</figure>

This reframing also dissolves a definitional headache. Psychologists distinguish *extrinsic* motivation (doing something for a specific rewarding outcome) from *intrinsic* motivation ("doing something because it is inherently interesting"), but the line between them is notoriously hard to draw precisely. The paper's move: both kinds of reward are primary, hard-wired signals — the only real difference is what regularity in the organism's evolutionary history each one tracks. Intrinsically motivated behaviors (exploration, play, manipulation) got wired in because *those behaviors themselves* paid off in fitness across generations, not because they were ever paired with satisfying a biological need in any individual's own lifetime.

## 3. The Optimal Reward Framework

The formal definition, stripped to its essentials:

- **A** — an adaptive RL agent, using some reward function $i_A$ drawn from a space $I_A$ of possible internal reward functions to drive its lifetime of learning.
- **$\mathcal{E}$** — a distribution over environments (formally, MDPs) the agent might encounter.
- **G** — a *fitness function*, mapping a whole lifetime history $h$ of agent-environment interaction to a scalar fitness value $G(h)$. G is deliberately unconstrained in form — it need not look anything like a discounted sum of rewards.
- **Optimal reward** $i_A^*$ — the reward function in $I_A$ that maximizes *expected fitness* $G$, averaged over sampled environments from $\mathcal{E}$, when the agent adapts to each one using ordinary RL driven by that reward.

The critical move is keeping **G** (fitness — evolution's actual currency) and **$i_A$** (reward — what the agent's own learning actually optimizes moment to moment) as two separate functions. Evolution's job is to search reward-function space for whatever $i_A^*$ produces the best G in expectation. Nothing requires $i_A^*$ to resemble G directly — and the paper's experiments (below) are built specifically to show that the two routinely diverge.

This yields a specific hypothesis about *what kind of information* ends up in each function: since $i_A^*$ is optimized across a whole *distribution* of environments, it should end up encoding **regularities that hold across environments** (and interactions between the environment distribution and the agent's own fixed structure) — while the **value function an agent learns within a single lifetime** captures regularities specific to *that* environment, which don't generalize and don't need to. That is the same fast-timescale/slow-timescale split this site's [two-timescale framework](/learning-selection-interaction/theory#fast-and-slow-dynamics) runs on throughout — here it's the *reward function itself*, not just the policy, that sits on the slow, evolutionary side.

## 4. Hungry-Thirsty Domain: An Emergent Drive for Water

The first experiment: a 6×6 gridworld (four 3×3 rooms connected by gaps in barriers), with one fixed food location and one fixed water location per sampled environment. An `eat` action only works at the food location; a `drink` action only works at the water location. Eating removes hunger for one step; **only not-being-hungry increments fitness** — there is *no* fitness credit anywhere for drinking. But thirst has a structural bite: a thirsty agent's `eat` action simply fails. An agent that ignores water eventually can't eat at all.

The agent learns within its lifetime via ε-greedy Q-learning; the paper searches (largely exhaustively) over a small parametric family of reward functions, run per candidate across many sampled environments and lifetimes, and reports the reward function with the highest resulting mean cumulative fitness.

**The best reward function found:** a small penalty for being hungry-and-thirsty, a smaller penalty for hungry-but-not-thirsty, a small *positive* reward for not-hungry-but-thirsty, and a large reward for not-hungry-and-not-thirsty. In other words: search discovered a reward that tracks thirst explicitly, purely because doing so serves the one thing that *does* count toward fitness (not being hungry) — an emergent drive for water despite water never appearing in the fitness function at all. Learned policies visibly reflect it: agents shuttle back and forth between food and water for their entire lifetime.

Two more findings from this experiment are worth carrying forward:

- **Many reward functions beat the fitness-based ones** (rewarding only the literal fitness event) in mean cumulative fitness over the whole lifetime, and the best simple fitness-based reward did very poorly; the 2009 paper reports these comparisons as significant at p < 10<sup>−5</sup> (paired t tests).
- Fitness as a function of the *size* of the thirst penalty is **sharply peaked**: a zero penalty (ignore thirst entirely) performs far worse, but so does too large a penalty. Only a narrow band of penalty magnitudes actually helps.

## 5. Boxes Domain: An Emergent Drive for Exploration and Manipulation

The second experiment isolates a different, more clearly *intrinsic*-flavored case. Two boxes sit at fixed locations; an `open` action opens a box, and food can only be eaten from a box that is both open *and* currently stocked. A closed box always has food; an open box only has food for one step right after being opened, then a 0.1 chance per step of swinging shut again. So getting fed requires: find a closed box, open it, eat *immediately*. Only eating increments fitness — opening a box, by itself, earns nothing under the literal fitness function.

The experiment ran two conditions. In **CONSTANT**, food is available in boxes for the agent's whole 10,000-step lifetime. In **STEP** — the more revealing condition — the lifetime is 20,000 steps and **no box contains food for the first 10,000 steps**; food only starts appearing after that. STEP simulates, in an extreme deliberately exaggerated form, a developmental period with no fitness-relevant activity available at all.

**The best reward function for STEP** gives 0.5 for not being hungry with both boxes open and 0.3 with one open; while hungry, it gives a small penalty of −0.01 when a box is half-open and a larger penalty of −0.05 otherwise. That is: by making the half-open state less bad than the rest when hungry, the best reward rewards **opening boxes as such**, independent of whether food is currently obtainable. The payoff shows up exactly where you'd predict: agents trained under this reward spend the food-free first half of their lives opening boxes anyway, so that the moment food starts appearing at step 10,000, they are already fluent box-openers and start converting that skill into fitness immediately — a nearly constant fitness-growth slope from that point on. Agents trained under the plain fitness-based reward have no signal to learn anything during the first half, so they only start learning to open boxes *after* food appears — a visibly slower, accelerating fitness curve that never catches up within the run.

This is the paper's clearest illustration of a reward that would ordinarily be called "intrinsically motivated" (curiosity about manipulating objects, entirely decoupled from any currently-available payoff) emerging from nothing but evolutionary optimization for fitness under a *distal*, delayed relationship to that fitness.

## 6. What the Two Experiments Show, Together

The paper draws two general conclusions that go beyond either individual experiment:

1. **A single evolved reward function can implicitly combine multiple, differently-related aspects of the domain.** In Hungry-Thirsty, one reward function balances a directly fitness-relevant component (hunger) against an indirectly relevant one (thirst) in a single scalar. In Boxes, it balances hunger against curiosity about box state. The precise shape of the optimal reward is determined by the single global goal of maximizing fitness, but its relationship to that goal can be as indirect as "reward curiosity about the very object that will matter later."
2. **Two genuinely different kinds of adaptation are doing the work, at two different timescales** — exactly the split named in §3 above: the *global*, cross-environment search for the reward function itself (evolution's job), and the *local*, within-lifetime adaptation of a value/policy function to the specifics of one sampled environment (ordinary RL's job). Neither one, alone, is what the paper is arguing for — it's their combination, with the reward function itself sitting on the slow, evolved side of the boundary rather than being handed to the agent from outside.

## 7. Where This Sits, and What It Connects to on This Site

This paper is a close cousin of [Ackley & Littman (1991)](/learning-selection-interaction/ackley-littman-1991) but answers a different question with a different method. Ackley & Littman ask whether combining *an* evolved reward function (their fixed "evaluation network") with lifetime learning beats either mechanism alone, in one ecological architecture — and demonstrate it empirically at scale. Singh, Lewis & Barto instead formalize *why* an evolved reward function should be expected to diverge from the fitness criterion it's selected for, and demonstrate that divergence directly, by exhaustively searching small hand-parameterized reward spaces in two transparent toy domains with ordinary Q-learning as the lifetime learner. Together they make the same underlying claim from two different directions: one architectural and large-scale, one formal and small-scale.

Put more sharply: 1991 is an early **existence proof** that an evolved reward distinct from fitness, paired with lifetime learning, works — Ackley & Littman never frame "what should a reward look like relative to fitness" as a question in its own right, never search reward-function space systematically, and never characterize *when or why* divergence from fitness helps. Their evolved evaluation network may well diverge from raw fitness; the paper touches this only through its shielding analysis (evaluation genes about carnivores drift once avoidance is innate; see [Ackley &amp; Littman, §8](/learning-selection-interaction/ackley-littman-1991#8-two-further-findings-beyond-the-basic-baldwin-effect)), not as directly as Hungry-Thirsty's four-number reward table makes it visible. 2009 is the **theory** that explains why 1991's architecture should be expected to work, made small enough to see the mechanism directly. Singh, Lewis & Barto do name Ackley & Littman as related work, but only briefly, as work that "directly evolves secondary reward functions and lacks a theoretical framework"; the detailed comparison below is this site's own reading.

**What the two papers share:**

- Reward and fitness are kept as two genuinely separate functions — neither paper ever conflates "what the agent optimizes" with "what evolution actually selects for."
- Within-lifetime behavior is driven by ordinary RL, using that individual's own fixed, evolved reward as its signal.
- Evolution acts on the *reward function itself*, and lifetime learning works out the behavior. (In Ackley &amp; Littman evolution also sets the action network's starting weights, so it acts on behavior too.)

**Where they differ:**

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--bordered site-table--striped">
    <colgroup>
      <col style={{ width: '18%' }} />
      <col style={{ width: '41%' }} />
      <col style={{ width: '41%' }} />
    </colgroup>
    <thead>
      <tr>
        <th></th>
        <th>Ackley &amp; Littman (1991)</th>
        <th>Singh, Lewis &amp; Barto (2009)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Headline claim</strong></td>
        <td>Combined evolution + learning beats either alone — a <em>performance</em> result</td>
        <td>The evolved reward diverges from fitness in an interpretable way — a <em>content</em> result</td>
      </tr>
      <tr>
        <td><strong>Domain</strong></td>
        <td>Full spatial ecology (100×100 grid, predators, plants, shelter)</td>
        <td>Small abstract gridworld (6×6, two toy tasks)</td>
      </tr>
      <tr>
        <td><strong>How the reward is found</strong></td>
        <td>Implicit — an ordinary population-based genetic algorithm (mutation, crossover, selection), never itself framed as &ldquo;searching reward-function space&rdquo;</td>
        <td>Explicit — a small, hand-parameterized reward-function family, searched (mostly) exhaustively over named candidates</td>
      </tr>
      <tr>
        <td><strong>Lifetime learning rule</strong></td>
        <td>CRBP (Complementary Reinforcement Back-Propagation)</td>
        <td>ε-greedy Q-learning</td>
      </tr>
      <tr>
        <td><strong>Formal framework</strong></td>
        <td>None — no defined space of reward functions, no stated optimality criterion</td>
        <td>The Optimal Reward Problem, formally defined ($A$, $I_A$, $\mathcal{E}$, $G$, $i_A^*$ — see §3)</td>
      </tr>
      <tr>
        <td><strong>Scale</strong></td>
        <td>This site's own replication: 500 runs, full statistical comparative study</td>
        <td>Original paper: mean cumulative fitness estimated over many sampled environments per candidate reward (best over a coarse grid of learning parameters); comparisons reported significant at p &lt; 10<sup>−5</sup> (paired t tests, 2009)</td>
      </tr>
    </tbody>
  </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 2:</strong> Where Ackley &amp; Littman (1991) and Singh, Lewis &amp; Barto (2009) share the same underlying claim and where their methods diverge.</figcaption>
</figure>

The 2009 paper names two works as closer to its aims: Ackley & Littman (1991), which "directly evolves secondary reward functions and lacks a theoretical framework", and Uchibe & Doya (2008), which proposes *embodied evolution* as a mechanism for evolving reward but stays tied to combining intrinsic and extrinsic rewards. This paper's framework dispenses with pre-defined extrinsic reward and aims for maximum generality instead. A companion, fuller treatment of the same framework, with the same coarse search over reward values, appeared the following year as Singh, Lewis, Barto & Sorg (2010), *"Intrinsically Motivated Reinforcement Learning: An Evolutionary Perspective"* (IEEE TAMD); it names Elfwing et al. as the study closest to its own.

This project's own work connects to this paper directly, not just by analogy: [Trial 12 of the Darwin/Baldwin Trial Log](/learning-selection-interaction/darwin-baldwin-trial-log) (the `eco_evolutionary_erl_baldwin` module, run in a rebuild of Ackley & Littman's world rather than in [PredPreyGrass](/learning-selection-interaction/predpreygrass)) already gives each agent an evolved, lifetime-fixed "evaluation network" — a reward function under genetic control, exactly as this paper formalizes — separate from a live action network adjusted by within-lifetime RL. Per-agent lineage logging now exists there specifically to ask this paper's question of that architecture directly: does the evolved reward converge on a dense, always-available proximate substitute (e.g. weighting immediate energy/health state heavily) rather than one that tracks reproduction events themselves — the same "food reward instead of maximize descendants" divergence this paper demonstrates in miniature. The result, at n=30, is in §8 below.

## 8. A Worked Example: Is a Sparse "Reproduction Only" Reward a Fitness Function in Disguise?

This project's shared-policy PredPreyGrass modules mostly train on a deliberately sparse reward: a fixed bonus paid only at a reproduction event, nothing paid for anything else (see [PredPreyGrass](/learning-selection-interaction/predpreygrass): "agents are rewarded only for reproducing — a deliberately sparse signal"). That reward is worth examining through this paper's lens, because it's a real example of the $i_A$ / $G$ distinction from §3 collapsing rather than holding.

A "reward only at reproduction, zero otherwise" signal is structurally almost identical in shape to a fitness function: both are defined by counting a single terminal, literally-fitness-relevant event, and neither differentiates any intermediate state — no partial credit for finding food, staying healthy, avoiding a predator, or approaching a mate. In this paper's terms, that reward is close to $i_A = G$ (reward mirroring fitness directly) rather than an $i_A^*$ genuinely free to diverge from it, the way the Hungry-Thirsty reward diverges from its own fitness function by tracking thirst even though thirst earns zero fitness.

That's not a design mistake — $i_A = G$ is a legitimate point in the space, and it's exactly what "test whether the ecosystem can sustain itself on survival and reproduction alone" (the aim of the base configuration as stated on the PredPreyGrass page) calls for. But it does mean sparse-reward PredPreyGrass trials aren't actually testing this paper's claim. That claim is specifically about a reward *found by search or evolution optimizing for real fitness outcomes* — not "any denser reward beats sparse." This project's own reward-density initiative (see the [Darwin/Baldwin Trial Log](/learning-selection-interaction/darwin-baldwin-trial-log)'s reward-density row) tested several *hand-shaped* denser reward variants — human-guessed bonus terms such as per-step energy gain, an eating bonus or a grandparent kick-back — against the sparse baseline, and sparse gave the most births of both species in every comparison (one training run per condition, evaluated on 3 seeds). That result and this paper aren't in tension: hand-designed shaping is a different generative process from the one this paper is about, and hand-shaping is notorious for producing exploitable reward hacking rather than better fitness. The reward-density result is consistent with naive, human-guessed shaping hurting here — not evidence against reward functions actually *found by* search or evolution.

The module that does test this paper's real mechanism is `eco_evolutionary_erl_baldwin` — [Trial 12 of the Darwin/Baldwin Trial Log](/learning-selection-interaction/darwin-baldwin-trial-log). Its `offspring_count` plays exactly the role of $G$ — same event-counting shape as the sparse PredPreyGrass reward above — while `genome.eval_weights` is a genuinely *evolved* reward, free to weight whatever selection finds useful, even though none of it appears in the fitness criterion itself. Concretely, `eval_weights` is a 7-number linear weighting over exactly the same channels the agent's own behavior network sees — four directional "something is there" signals (`visual_N`/`S`/`E`/`W`, decaying with distance, not distinguishing *what* was spotted), `in_tree` (sheltered or not), `health_norm`, and `energy_norm` — plus an 8th, `alarm_signal`, under the optional communication strategy. The layout (four directions, in-tree, health, energy) follows [Ackley & Littman's (1991) Figure 4](/learning-selection-interaction/ackley-littman-1991#2-world-al-the-environment), but not exactly: the paper gives a separate input per kind of object in each direction, so its agents can tell a plant from a carnivore, while here each direction gives one value for whatever is nearest. Whatever "drive" evolution ends up encoding has to be expressible as a weighted sum of just these channels.

**The search mechanism itself is not hypothetical — it is what ran in Trial 12, one of this project's two strongest results.** Selection on the genome, `eval_weights` included (survive, reproduce, pass the genome on), is part of the condition that gave Trial 12's headline finding, although the study does not separate the evolved reward from the evolved starting behaviour: combined evolution+learning significantly beats evolution-alone, learning-alone, and no-adaptation, at real statistical power (500 runs, 1,000,000-step ceiling). Trial 12's 500 runs themselves all predate the per-agent lineage logging this analysis needed, so none of them could be reused directly — but a fresh seed, run with logging enabled, now has.

**Result (2026-09-12/13), n=30:** one seed alone was a dramatic but equivocal signal — a second seed's replication attempt showed the same direction (`health_norm` still largest) but a much weaker magnitude, so 27 more seeds were run in parallel and all 30 completed the full 1,000,000-step budget. Pooled across all 30 (161.1 million logged agent lifetimes plus 13,408 right-censored survivors), the pattern holds: evolution consistently weights `health_norm` and `energy_norm` about 2.2–2.9× more heavily than the most heavily weighted of the five other observation channels, while every channel's raw correlation with realized `offspring_count` is at most 0.007 in size. That's the same qualitative pattern as the paper's own Hungry-Thirsty result, now consistent across independent random seeds rather than resting on one run: the evolved reward concentrates on dense, always-available internal state — health and energy, this world's closest analogue to "food reward" — rather than on whatever single channel happens to best predict the fitness event directly.

One caveat survives replication unchanged: single-channel correlation isn't the same as causal irrelevance — fitness depends on the whole policy learned against all channels jointly, not any one channel in isolation. The mismatch between evolved weight and marginal correlation is consistent across 30 seeds and consistent with divergence, but it was not tested against a neutral-drift control, and it is not a causal decomposition of the policy. When Trial 13 ported the same question into PredPreyGrass and did apply a drift-versus-selection test to the evolving weights, they were statistically indistinguishable from drift ([Trial Log](/learning-selection-interaction/darwin-baldwin-trial-log), Trial 13). (The 30-seed combined analysis also surfaced a real memory bug — an early version loaded all 161M rows as Python objects and got OOM-killed at 89GB RAM — fixed by parsing straight into numpy arrays instead.) Full numbers live in the module's [`RESULTS.md` §17](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/eco_evolutionary_erl_baldwin/RESULTS.md).

## 9. A Single Run: Does a Discovered Reward Survive as a Fixed Founder Reward? {/* #9-a-running-experiment-does-a-discovered-reward-survive-as-a-fixed-founder-reward */}

Section 8 established that `eval_weights` diverges from `offspring_count` at the population level. That raises a sharper, more literal question: take one specific, real evolved genome — not a statistical summary of many — and clone its `eval_weights` into every founder of a brand-new population, with evolution switched off (`L` strategy: the genome is copied exactly, no mutation; only within-lifetime RL learning still runs). Does a population survive on a reward function whose only claim to validity is that one individual, once, was selected while carrying it?

The genome tested here came from the `eco_evolutionary_erl_baldwin` seed-12000 run: a real agent with 33 confirmed offspring, among the highest realized fitness in that population. Its `eval_weights` — the same 7-channel layout as §8 (`visual_N`, `visual_S`, `visual_E`, `visual_W`, `in_tree`, `health_norm`, `energy_norm`) — are `[0.037, 0.022, 0.892, 0.324, 0.183, 0.707, 0.480]`. Unlike a population-level summary, this is one individual's actual weighting: it leans hardest on `visual_E` (0.892), with `health_norm` (0.707) and `energy_norm` (0.480) close behind — a specific, idiosyncratic drive, not a clean "reward health and energy" rule.

Seeded as every founder's fixed reward and run for the full 5,000-step budget, this genome's population not only survives but cycles the way a healthy ecology does — expansion, correction, recovery — rather than settling into either extinction or unchecked growth:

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
        <th>Step</th>
        <th>Agents</th>
        <th>Carnivores</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>0</td><td>60</td><td>5</td></tr>
      <tr><td>500</td><td>266</td><td>38</td></tr>
      <tr><td>1,000</td><td>98</td><td>13</td></tr>
      <tr><td>1,750</td><td>784</td><td>38</td></tr>
      <tr><td>2,000</td><td>573</td><td>105</td></tr>
      <tr><td>2,750</td><td>148</td><td>10</td></tr>
      <tr><td>3,500</td><td>439</td><td>74</td></tr>
      <tr><td>4,250</td><td>210</td><td>12</td></tr>
      <tr><td>5,000</td><td>499</td><td>30</td></tr>
    </tbody>
  </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 3:</strong> Population and carnivore counts at sampled steps, seed-12000 genome cloned into every founder, evolution switched off.</figcaption>
</figure>

<figure style={{ margin: '0 0 1.25rem 0', textAlign: 'center' }}>
  <div style={{ width: '100%', margin: '0 auto', overflow: 'hidden' }}>
    <div className="blue-banner">
      <div className="blue-banner-title">Founder Effect — a fixed, evolution-discovered reward run live</div>
      <div className="blue-banner-subtitle">126 frames, step 0 to 5,000: the seed-12000 champion genome's <code>eval_weights</code> cloned into every founder, with evolution switched off. Play, scrub, and watch the population cycle.</div>
    </div>
    <FounderEffectReplay />
  </div>
  <figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 4:</strong> Running grid replay of the seed-12000 founder-effect run, rendered directly from the simulation's own snapshot frames.</figcaption>
</figure>

This is a single case, not a systematic result — one real genome, tested once. What it shows is narrower than §8's population-level claim but complements it: a reward function evolution found useful for one individual's own reproductive success can, transplanted wholesale and stripped of any further evolutionary correction, still support a functioning population on its own. Whether that holds more generally — across more sampled genomes, more seeds, more founder counts — is open: no further runs are recorded (checked 2026-12-19), and this one run is documented on this page only, not in the module's RESULTS.md. The module's status is in the [Darwin/Baldwin Trial Log](/learning-selection-interaction/darwin-baldwin-trial-log#whats-next).

## References

- Singh, S., Lewis, R. L., & Barto, A. G. (2009). "Where Do Rewards Come From?" *Proceedings of the 31st Annual Conference of the Cognitive Science Society*, 2601–2606. [PDF](https://escholarship.org/content/qt2v29r0b6/qt2v29r0b6.pdf)
- Singh, S., Lewis, R. L., Barto, A. G., & Sorg, J. (2010). "Intrinsically Motivated Reinforcement Learning: An Evolutionary Perspective." *IEEE Transactions on Autonomous Mental Development*, 2(2), 70–82.
- Uchibe, E., & Doya, K. (2008). "Finding Intrinsic Rewards by Embodied Evolution and Constrained Reinforcement Learning." *Neural Networks*, 21(10), 1447–1455.
- Ackley, D. H., & Littman, M. L. (1991). "Interactions Between Learning and Evolution." In *Artificial Life II*, 487–509. Addison-Wesley.
