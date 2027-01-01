---
id: nature-nurture-human-behavior
title: How Nature and Nurture Shape Cooperation and Competition
description: The full conceptual argument for how nature and nurture jointly shape cooperation and competition, worked out for the two processes the project models most, evolution across generations and learning within lifetimes.
sidebar_position: 2
slug: /nature-nurture-human-behavior
---

# How Nature and Nurture Shape Cooperation and Competition

This project studies how nature and nurture interact to shape human behavior, so far mainly through two processes: natural selection across generations and learning within lifetimes. Its central hypothesis is that inherited predispositions, learning and ecological feedback jointly help explain when cooperation and competition emerge.

A [replication of a landmark 1991 evolutionary-computation experiment](/learning-selection-interaction/ackley-littman-1991) provides one model-specific result: combined evolution and lifetime learning improved population survival over evolution alone, learning alone, no adaptation and random behavior in the tested World AL task (p < 0.00001 against each control, n = 100 seeds per condition, a 1,000,000-step ceiling). This supports combining the mechanisms in that model. It does not establish that either process alone is insufficient to explain human cooperation, or directly demonstrate cooperation in humans.

- **Nature** → what is passed on in the genes: traits and tendencies shaped across generations by natural selection, including inherited rules that respond to conditions

- **Nurture** → what shapes an individual through its surroundings: learning (individual learning, culture) and circumstances (the conditions of growing up, what parents provide, the world earlier generations leave behind, property, epigenetic marks)

Of nurture, the argument below concentrates on individual learning, the part this project models most. Where it speaks of learning, it means that part, not all of nurture. See [What is Nature, What is Nurture?](/what-is-nature-what-is-nurture) for which other parts the project models, and the [full Nurture taxonomy](/learning-selection-interaction/related-research-predpreygrass#mindmap) for how they fit together.

Cooperation is this project's flagship case study of that mechanism. It is one of the most distinctively human behavioral patterns — the load-bearing pattern behind families, institutions, and large-scale society — and one of the richest testbeds for watching nature and nurture interact in practice. The rest of this site develops that case study in depth: how cooperative tendencies can evolve, how they can be learned, and how the two timescales combine to produce it.

A central question is **when selection favors inherited rewards or predispositions that enable agents to learn cooperation**. In models with evolvable motivations, the inherited reward system shapes which outcomes an agent learns to pursue; learning determines how it pursues them in its environment. Reproductive success determines which inherited variants spread, and need not be identical to the reward used for learning. The project asks when these levels align, when they conflict, and whether learned behavior changes the selection pressures acting on motivations.

### What Cooperation Means Here

In this project, cooperation means behavior that aligns with other actors through accommodation, support, or shared coordination rather than obstruction or opposition. For the fuller definition and the boundary with adversarial behavior, see [What is Cooperation?](/what-is-cooperation) and [What is Adversarial Behavior?](/what-is-adversarial-behavior).

## Why Cooperation Is a Puzzle

Cooperation is easy to observe, but hard to explain. In many environments, individual incentives and collective outcomes pull in different directions. The same behavior may look cooperative at one timescale and exploitative at another.

- Individual and collective interests often diverge in the short run.

- Repeated interaction, memory, and expectation matter, so behavior depends on history rather than only on the present moment.

- Ecological structure changes what cooperation costs, what it returns, and who benefits from it.

- Some behavioral capacities are inherited, while specific strategies are still learned during life.

Any serious explanation of cooperation therefore has to account for both fast and slow adaptation: how agents change within a lifetime, and how populations change across generations.

### Behavior as a Cost-Benefit Investment

Underlying this puzzle is a more basic question: what is behavior for in the first place? At the broadest level, behavior can be understood as action taken to benefit an individual's well-being — a well-being that can itself be increased by improving the well-being of others, including relatives and social partners. Every behavior, cooperative or otherwise, can be viewed as an investment with an uncertain payoff: agents weigh alternative actions against their probable returns before acting, consciously or not, and natural selection favors those that achieve the greatest payoff for the least cost. Cooperation is a specific case of this general logic — a bet that helping, sharing, or coordinating with others will return more than it costs, whether through reciprocity, reputation, kin benefit, or shared access to resources.

### Nature and Nurture as Intertwined Sources of Cooperation

Most research has focused either on evolutionary explanations for the emergence of cooperation or on learning-based explanations in isolation. This project's working hypothesis is that in natural systems cooperation arises from their interaction across two timescales.

Human cooperative behavior can be understood as present-day action running on ancestral hardware. Its origins span multiple timescales, from evolutionary changes millions of years ago to learning processes unfolding fractions of a second ago.

<figure style={{ textAlign: 'center' }}>
  <img src="/img/the-nature-and-nurture-of-cooperation-and-competition/display-1.png" alt="Display 1: Origins of cooperative behavior by Nature and Nurture" width="1000" />
  <figcaption><strong>Display 1:</strong> Cooperation explained across evolutionary and learning timescales</figcaption>
</figure>

Display 1 frames the central hypothesis of the site: inherited tendencies and learning can interact to shape cooperation. Removing either process in a controlled model tests what it contributes under that model's assumptions; extending the explanation to humans requires independent behavioral evidence.

Rather than prescribing cooperative behavior through direct engineering, this project asks under which minimal constraints cooperative behavior emerges and persists in a multi-agent ecosystem. Nature and nurture are treated here as dynamically coupled processes rather than separate explanatory boxes.

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <colgroup>
      <col style={{ width: '28%' }} />
      <col style={{ width: '36%' }} />
      <col style={{ width: '36%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>Dimension</th>
        <th>Nature</th>
        <th>Nurture</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Timescale</td>
        <td>Generations</td>
        <td>Lifetime</td>
      </tr>
      <tr>
        <td>Adaptive process</td>
        <td>Selection</td>
        <td>Learning</td>
      </tr>
      <tr>
        <td>What changes</td>
        <td>Inherited tendencies</td>
        <td>Policy and behavior</td>
      </tr>
      <tr>
        <td>Main signal</td>
        <td>Fitness</td>
        <td>Reward and experience</td>
      </tr>
      <tr>
        <td>Core question</td>
        <td>Which traits spread?</td>
        <td>What does an agent learn to do?</td>
      </tr>
    </tbody>
  </table>
</div>
<figcaption className="site-table-caption"><strong>Display 2:</strong> Evolution sets the conditions for cooperation; learning turns those conditions into behavior. The Nurture column describes lifetime learning only: culture is also nurture but is passed on across generations (see <a href="/what-is-nature-what-is-nurture">What is Nature, What is Nurture?</a>).</figcaption>
</figure>

Display 2 gives the broad nature-versus-nurture split. The next section shows why that split matters for plasticity.

## Plasticity: The Missing Link Between Evolved and Learned Cooperation

Plasticity is the bridge between nature and nurture: evolution shapes the capacity to adapt, and learning uses that capacity to produce behavior. Here, it means an inherited capacity to adjust behavior in response to local conditions, social feedback, and accumulated experience.

Plasticity is neither learning itself nor a fixed instinct. It is the machinery that makes learning possible: how quickly agents update from experience, how much they remember, how strongly they react to reward or punishment, and how readily they revise trust after cooperation or betrayal. Evolution therefore does not need to hard-code a single cooperative rule such as "always help" or "never trust strangers." Instead, it can shape the capacities that make different responses easier, harder, faster, or slower to learn.

Consider a person entering a new workplace team. They do not arrive with a fully fixed cooperative script. They bring mechanisms for attending to reputation, remembering earlier exchanges, and updating expectations about others. If teammates share work fairly and return favors, that person is likely to become more open and cooperative over time. If teammates free-ride or exploit helpful behavior, the same person may become more cautious. What is inherited is not the exact final strategy, but the capacity to adjust strategy from experience.

A familiar analogy comes from language acquisition. Chomsky argued, first against behaviorist accounts in 1959 and then more systematically in 1965, that children are not born already speaking a particular language, but with an innate capacity for language that develops through environmental input. The same logic applies here: humans may not be born with one fixed cooperative strategy, but with capacities that allow cooperation to be shaped by experience.

<figure style={{ textAlign: 'center' }}>
  <img src="/img/the-nature-and-nurture-of-cooperation-and-competition/display-2.png" alt="Display 3: Plasticity as the bridge between inherited structure and learned behavior" width="400" />
  <figcaption><strong>Display 3:</strong> Plasticity as the bridge between inherited structure and learned behavior</figcaption>
</figure>

Display 3 is the conceptual hinge of the page. Evolution does not need to encode a fixed cooperative act directly. Instead, it can shape the architecture through which cooperation later becomes easier, harder, faster, or slower to learn.

The next display zooms in on plasticity itself: the specific learning machinery that evolution can tune and learning can use.

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <colgroup>
      <col style={{ width: '28%' }} />
      <col style={{ width: '36%' }} />
      <col style={{ width: '36%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>Plasticity parameter</th>
        <th>What evolution tunes</th>
        <th>What learning uses it for</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Learning rate</td>
        <td>How quickly a policy can update from experience.</td>
        <td>How quickly behavior shifts when cooperation starts to pay off.</td>
      </tr>
      <tr>
        <td>Memory capacity</td>
        <td>How much past interaction can be retained in the learning system.</td>
        <td>How much earlier cooperation, defection, or reward history can still influence current action.</td>
      </tr>
      <tr>
        <td>Exploratory bias</td>
        <td>How much variation is available for trying new behavior.</td>
        <td>How readily an agent tests new cooperative strategies or role patterns.</td>
      </tr>
      <tr>
        <td>Social-feedback sensitivity</td>
        <td>How strongly selection can favor responsiveness to cues from others.</td>
        <td>How strongly praise, punishment, reputation, or reward alter current behavior.</td>
      </tr>
      <tr>
        <td>Robustness under changing environments</td>
        <td>How well plasticity can remain useful when ecological conditions shift.</td>
        <td>How well cooperation can persist when partners, costs, or opportunities change.</td>
      </tr>
    </tbody>
  </table>
</div>
<figcaption className="site-table-caption"><strong>Display 4:</strong> Evolution tunes plasticity parameters; learning uses them to adjust cooperation in context.</figcaption>
</figure>

### Why the Feedback Loop Matters

The relationship does not stop there. Learning changes ecological structure, ecological structure changes selection pressures, and selection changes which forms of plasticity persist.

<figure style={{ margin: '0 0 2rem', textAlign: 'center' }}>
  <div style={{ width: '100%', maxWidth: '1180px', margin: '0 auto', overflow: 'hidden' }}>
    <div className="blue-banner">
      <div className="blue-banner-title">Nature and Nurture Feedback Loop</div>
      <div className="blue-banner-subtitle">Learning changes ecological structure, ecological structure changes selection pressures, and selection changes which forms of plasticity persist.</div>
    </div>
    <img
      src="/img/the-nature-and-nurture-of-cooperation-and-competition/display-5.svg"
      alt="Display 5: Eco-evolutionary feedback loop connecting evolution, learning, ecological structure, selection gradients, and environment-dependent plasticity"
      style={{ display: 'block', width: '100%', height: 'auto' }}
    />
  </div>
  <figcaption style={{ marginTop: '0.6rem', textAlign: 'center' }}><strong>Display 5:</strong> The interaction between nature and nurture.</figcaption>
</figure>

- Evolution shapes learning capacities.

- Learning reshapes ecological structure.

- Ecological structure changes which traits selection favors.

Plasticity closes that loop. In unstable environments, high plasticity may be favored because it supports rapid adjustment. In stable environments, lower plasticity may be favored because it reduces cost and preserves reliable behavior.

## Research Tools and Questions

**Tools**

This project studies both processes, evolution and learning, with Artificial Intelligence (AI), mainly reinforcement learning, and with Agent-Based Modeling (ABM).

**Questions**

- When does cooperation arise, and when does it last, and under which ecological conditions? This is the project's first question. On 2026-12-19 no experiment reached a level of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md) on it; since 2026-12-20 models outside PredPreyGrass reach a level, five of them by 2027-01-02 (Kanwal and Gardner's, level 1 since 2026-12-22, at 1,000 breeders, against the two defectors tested; the indirect-reciprocity ladder's grid model, also level 1 since 2026-12-22, at 320 cells, since 2026-12-23 also under the strict reading: from no helping at all, helping arose and held in 177 of 200 runs; the camp fire model, in which help saves energy, level 1 since 2026-12-31 at one fuel cost; and punishment followed by copying the majority in a grass commons, level 1 since 2027-01-01 in one setting; and copying the partner one interacts with, level 1 since 2027-01-02 in one setting with very cheap help), and for 21 of the 59 cooperation entries partial tests point to one ([Evidence So Far](/evidence-so-far)).

- When should selection favor fixed cooperative tendencies, and when should it favor plasticity?

- When do inherited rewards or predispositions enable agents to learn cooperation, and how does learning change which motivations selection favors?

- When does learning stabilize cooperation, and when does it undermine it?

- How do repeated interaction, population structure, and resource dynamics change the answer?

- Can cooperative behavior emerge from minimal rules without being explicitly engineered?

## Methodology

### The Limits of Verification in Evolutionary Research

A fundamental constraint runs through all research on the evolution of cooperation: it is not possible to prove that any particular mechanism was causally responsible for the emergence of cooperative behavior in human evolutionary history. Evolutionary history is unrepeatable. The selection pressures, population structures, and ecological conditions that shaped human behavior over millions of years cannot be reconstructed with sufficient precision to support the kind of controlled, statistical verification that would settle causal claims. This is sometimes called the historical sciences problem — the evidential record is always incomplete, events branch contingently, and retrospective inference is underdetermined no matter how rich the comparative or archaeological data. Kinship, reciprocity, reputation, punishment, and group selection are all plausible candidates, but demonstrating that any one of them was *necessary* for human cooperation to emerge, rather than merely consistent with it, lies beyond what current evidence can deliver.

### From Historical Proof to Predictive Modeling

Given this constraint, the most defensible scientific strategy shifts from verification of past causes to prediction of present behavior. A model earns credibility not by reconstructing what happened but by generating specific, falsifiable predictions about what should be observable in human cooperative behavior today — and under which conditions those patterns should change. This is the standard the project aims for: models should eventually make ex ante predictions that can be tested against controlled laboratory experiments, field data, or cross-cultural comparisons of cooperative behavior. As of 2026-12-19 no model of the project has been tested against such data. The verification happens in the present, even if the mechanisms being modeled operate across evolutionary time.

### The Descriptive Agenda

The multi-agent reinforcement learning literature has a name for this stance: the *descriptive agenda*, one of several distinct agendas a MARL project can pursue (Shoham, Powers, & Grenager, 2007; Albrecht, Christianos, & Schäfer, 2024). Rather than treating a learning algorithm as a tool to solve a task, the descriptive agenda uses it as an idealized model of how a real agent — human or animal — adapts its behavior from experience, and then asks whether a population of such agents converges to patterns that match controlled experiments or field data on the real thing. This project's use of PPO-trained agents in [PredPreyGrass](/learning-selection-interaction/predpreygrass) and the other simulations follows that agenda directly: the learning rule is a claim about how real adaptation works, and that claim is falsifiable exactly where model and observation disagree.

### The Tension Between Abstraction and Behavioral Fit

This creates a genuine methodological tension. On one side, abstract models with few prior assumptions have the greatest inferential discipline. When cooperation emerges from a model that assumes very little about human nature, the result is informative precisely because little was smuggled in. Axelrod's tournament models and Nowak's five mechanisms work this way: their value comes from parsimony. On the other side, a model that closely mirrors known features of human behavior — social preferences, reputation, language, institutions, cultural norms, and group structure — may fit observed patterns well but explain less, because part of the explanation has already been built into the assumptions. This is the overfitting problem in a theoretical register: a model calibrated to reproduce what we already know about human cooperation has fewer degrees of freedom left to surprise us. It becomes descriptively rich but explanatorily constrained.

### A Dual Modeling Strategy

To navigate this tension, this project plans two modeling approaches rather than choosing between them. As of 2026-12-19 only the first has results: the behaviorally anchored model has a first implementation in [EvolvedCooperation](https://github.com/doesburg11/EvolvedCooperation/tree/main/behaviorally_anchored_model), but no registered tests or published results, and neither approach has been tested against human data.

The first approach is a **minimal generative model**. It starts with agents that have no pre-specified social preferences, interact under simple ecological rules, and possess only the capacity to learn from local experience. From this sparse starting point, the goal is to build upward: add structure only when its absence prevents the emergence of cooperation or produces behavior that is clearly unlike the target phenomenon. This approach is theoretically disciplined because every added assumption has to earn its place. Its weakness is practical: a model can be elegant and still fail to generate the kinds of cooperative and competitive behavior that human societies actually display.

The second approach is a [**behaviorally anchored model**](/behaviorally-anchored-model). It starts from a richer description of human cooperation: agents endowed with cognitive, social, and ecological capacities that are strongly associated with human social life, especially in small-scale foraging societies where human cooperation operated for most of our species' history. These include repeated interaction, reputation sensitivity, norm enforcement, kinship or coalition structure, role differentiation, social learning, and shared access to resources. From this detailed starting point, the goal is to simplify downward: identify which assumptions can be removed without destroying recognizably human cooperative outcomes. Its strength is practical behavioral fit. Its weakness is theoretical risk: if too much human behavior is assumed in advance, the model may reproduce cooperation without explaining its emergence.

The logic of running both approaches is that convergence is more trustworthy than single-model conclusions. If the minimal generative model and the behaviorally anchored model produce overlapping predictions about when cooperation stabilizes and when it breaks down, those predictions do not depend on one particular set of assumptions. Where the two approaches diverge, the divergence itself is informative: it identifies which assumptions are doing the explanatory work. The richer model can also guide the sparse model by showing which missing capacities may be necessary, while the sparse model disciplines the richer one by testing whether those capacities are truly needed.

### Computational Experiments as a Substitute for Natural Experiments

Because evolutionary history cannot be replayed and the conditions that shaped human cooperation cannot be held constant in the field, this project uses computational experiments to substitute for natural ones. Agent-based simulations and reinforcement learning environments allow conditions to be set precisely, varied one parameter at a time, and replicated across thousands of runs. This makes it possible to ask causal questions — does cooperation increase when relatedness increases, or when memory extends, or when group size shrinks — under controlled conditions that field observation cannot provide. The predictions those experiments generate are then the empirical targets: patterns that should appear in human cooperative behavior if the model captures something real, and whose absence would count against it.

## Why AI and Agent-Based Models?

If cooperation depends on both lifetime learning and longer-run selection, then the research tools need to represent both timescales at once. That is why AI and agent-based modeling enter the picture here. They do not appear as add-ons to the argument; they follow from the structure of the problem itself.

- Reinforcement learning provides a concrete model of plasticity within lifetimes: how agents update behavior from reward, punishment, memory, and repeated interaction.

- Agent-based modeling provides a concrete model of ecology: who interacts with whom, how often they meet again, how resources flow, and how population structure shapes incentives.

- Together they make it possible to study how individual adaptation scales up into collective patterns such as trust, reciprocity, free-riding, or stable cooperation.

- They also allow systematic comparison across conditions, helping us ask when cooperation is fragile, when it stabilizes, and when selection should favor more or less plasticity.

Multi-agent settings add something single-agent reinforcement learning does not have: every agent is adapting to other agents who are simultaneously adapting to it. This can produce *autocurricula* — self-generated sequences of increasingly sophisticated strategy, where each adaptation on one side creates new pressure the other side has to answer in turn, without any external change to the task itself (Baker et al., 2020). It is why studying cooperation and competition here needs genuinely multi-agent tools, not just a harder single-agent problem.

## Where to Go Next

- [**The Nature and Nurture of Cooperation and Competition:**](/) gives first-time readers a guided path through the argument, evidence, model pages, and research logs.

- [**What is Cooperation?**](/what-is-cooperation) gives the broad definition used throughout the site.

- [**What is Adversarial Behavior?**](/what-is-adversarial-behavior) explains the main opposing category.

- [**Cooperation in Perspective:**](/cooperation-in-perspective) places cooperation within the broader landscape of human behavior and clarifies what makes it a distinct behavioral pattern.

- [**From Cooperation to Civilization:**](/from-cooperation-to-civilization) asks whether complex social organization is a recurrent outcome of cultural evolution under particular ecological conditions.

- [**Evolved Cooperation:**](/evolved-cooperation) asks how cooperative tendencies can spread across generations through evolution.

- [**Learned Cooperation:**](/learned-cooperation) asks how cooperative behavior can be acquired within a lifetime through adaptation and experience.

- [**Nature and Nurture Combined: the Theory:**](/learning-selection-interaction/theory) connects those two timescales and explores how evolution and learning interact.

---

## References

- Albrecht, S. V., Christianos, F., & Schäfer, L. (2024). *Multi-Agent Reinforcement Learning: Foundations and Modern Approaches*. Cambridge, MA: MIT Press. https://www.marl-book.com
- Baker, B., Kanitscheider, I., Markov, T., Wu, Y., Powell, G., McGrew, B., & Mordatch, I. (2020). *Emergent tool use from multi-agent autocurricula*. International Conference on Learning Representations (ICLR 2020). https://arxiv.org/abs/1909.07528
- Chomsky, N. (1959). *Review of B. F. Skinner's Verbal Behavior*. *Language*, 35(1), 26-58. https://doi.org/10.2307/411334
- Chomsky, N. (1965). *Aspects of the Theory of Syntax*. Cambridge, MA: MIT Press. https://mitpress.mit.edu/9780262527408/aspects-of-the-theory-of-syntax/
- Shoham, Y., Powers, R., & Grenager, T. (2007). *If multi-agent learning is the answer, what is the question?* *Artificial Intelligence*, 171(1), 365-377. https://doi.org/10.1016/j.artint.2006.02.006
