---
id: testing-the-cultural-evolution-hypothesis
title: "Testing the Cultural Evolution Hypothesis"
description: "Proposed controlled PredPreyGrass experiments on individual learning, cultural transmission and genetic evolution."
slug: /testing-the-cultural-evolution-hypothesis
---

# Testing the Cultural Evolution Hypothesis

## Experimental Design in PredPreyGrass {/* #testing-the-hypothesis-in-predpreygrass */}

The [cultural evolution hypothesis](/from-cooperation-to-civilization) asks whether complex cooperation can emerge on an established biological substrate. [PredPreyGrass](/learning-selection-interaction/predpreygrass) provides a minimal ecological starting point. The proposed research extends the project's existing question of when cooperation arises and lasts. It asks whether organization itself becomes more complex and persistent when ecological interdependence and information transmission allow it.

The following are proposed experimental directions, not results from an implemented civilization model. They address the individual and cultural learning combinations in the [research map](/#the-research-map); the conditions below are controlled comparisons, not additional sub-goals or recorded results.

- Begin with individual energy budgets, survival and reproduction. Do not prescribe a cooperative strategy or introduce a reward for cooperation as a behavior.
- Vary resource abundance, spatial distribution, renewability and task complementarity. Include conditions permitting individual exploitation of resources as controls for jointly exploitable resources.
- Introduce social transmission as a separate mechanism, such as copying or teaching, and compare otherwise matched populations with and without that channel. Shared PPO training alone does not demonstrate cultural inheritance. The site's existing social learning studies are discussed in [What is Nature, What is Nurture?](/what-is-nature-what-is-nurture#where-culture-appears-in-the-experiments).
- Replicate from different initial strategies, population structures and independent random seeds; vary the conditions systematically rather than inspecting a single successful trajectory.
- Test resistance to invasion by defectors, environmental perturbation and generational turnover. Only then investigate longer-range features such as durable role differentiation, shared resources or institutions.

Define cooperative behavior relative to an explicit individual alternative: who acts, what it costs, who benefits and over which timescale. Measure net energy after action and coordination costs, reproductive output per agent or lineage over matched horizons, persistence of cooperative behavior, differentiation and stability of roles, and the distribution of gains. Count extinctions as outcomes, not as missing runs. Control for density and resource access so that a larger population or a higher training return cannot alone be interpreted as more cooperation.

### Is genetic change necessary in the model?

The distinction between genetic adaptation occurring and genetic adaptation being necessary motivates a controlled comparison in which the initial learning architecture and ecological parameters are matched, while heritable genetic variation and cultural transmission are independently enabled or disabled. Individual learning remains available in all four main conditions.

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--striped">
      <thead>
        <tr><th>Condition</th><th>Genetic evolution</th><th>Individual learning</th><th>Cross-generational cultural transmission</th></tr>
      </thead>
      <tbody>
        <tr><td>A — Learning alone</td><td>Off</td><td>On</td><td>Off</td></tr>
        <tr><td>B — Culture on a fixed biological substrate</td><td>Off</td><td>On</td><td>On</td></tr>
        <tr><td>C — Genetic evolution and learning</td><td>On</td><td>On</td><td>Off</td></tr>
        <tr><td>D — Gene–culture interaction</td><td>On</td><td>On</td><td>On</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> Proposed factorial experiment isolating cultural transmission and genetic evolution while keeping individual learning available. These are experimental conditions, not measured outcomes.</figcaption>
</figure>

In the fixed-biological conditions, agents begin with the same fixed inherited architecture and traits; reproduction does not transmit new genetic variation or learned internal state. In the no-transmission conditions, newborn agents do not inherit learned strategies, nor receive them indirectly through a globally updated shared policy. Individual learning must still be possible. In cultural conditions, specify an explicit, observable channel for transmitting acquired behavior (for example, teaching or copying strategies), distinct from genetic inheritance. Match exposure, starting conditions, ecological rules and computational resources as far as practicable. If material traces of previous behavior persist, hold this environmental inheritance constant or manipulate it separately.

The crucial comparison is B versus A. If complex cooperation grows and persists over successive cohorts in B but not A, without prescribing roles or directly rewarding cooperation, that would support the sufficiency of cultural transmission together with individual learning under a fixed biological substrate **in that model and ecology**. C versus A estimates the effect of genetic evolution alone in the absence of cultural inheritance; D allows their interaction to be investigated. Additional no-learning controls can separate learning from coordination produced by fixed rules.

Increasing group size or training returns alone would not demonstrate cumulative cultural evolution. The evidence would need to include retention and improvement of transmitted innovations across generational turnover; complementary, stable roles; measurable costs and benefits relative to individual alternatives; and resilience under perturbation. Record the energy and reproductive outcomes for participants and non-participants, including those exploited or displaced. Compare across ecological regimes and independent seeds.

A negative B-versus-A result would limit the proposed mechanism under the tested assumptions, not establish that genetic change was necessary in human history. A positive result would demonstrate a possible mechanism, not show that culture was historically the primary cause of civilization. Condition D can also investigate reciprocal feedback: whether the emergence of culturally transmitted practices changes the reproductive success of genetically different agents, and whether those inherited changes subsequently influence cultural development. Establishing temporal precedence and measuring trait-specific selection would be necessary to distinguish such feedback from parallel changes in culture and genotype.

The strongest result would be reproducible convergence across initial conditions and recovery after perturbation, with the mechanism isolated through appropriate ablations. Predefine the emergence and persistence criteria rather than choosing a threshold after observing the outcomes. Link the findings to the project's [evidence framework](/evidence-so-far) only when the relevant tests are actually completed.

## Limitations and Falsifiability

The operational hypothesis predicts that, under specified conditions, durable organization should emerge more often than in matched controls. If increasing interdependence or enabling cultural transmission shows no reproducible effect on the predefined outcomes, the proposed mechanism is not supported in that model. If the behavior disappears once engineered cooperation incentives or role assignments are removed, the result demonstrates the effect of those assumptions rather than spontaneous emergence.

Any simulation tests a particular mechanism under a set of assumptions; even a successful test cannot establish that the same mechanism caused the emergence of ancient civilizations. Nor does failure in a simplified model establish that the mechanism is impossible in human societies. As set out in the [project methodology](/nature-nurture-human-behavior#methodology), a useful account must ultimately generate predictions that can also be evaluated against independent historical, behavioral or cross-cultural evidence.

The research objective is therefore to identify conditions that make increasingly complex cooperation more likely, while allowing competition, exploitation, alternative forms of organization and collapse to emerge from the same processes.

## References

- No external references cited. See the [theoretical background and references](/from-cooperation-to-civilization#references) and [biological evidence](/biological-continuity-and-genetic-evolution#references).
