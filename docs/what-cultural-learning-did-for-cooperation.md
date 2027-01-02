---
id: what-cultural-learning-did-for-cooperation
title: What Cultural Learning Did for Cooperation
description: "Culture is behaviour that is copied from others. In this project's models it let skill build up over generations, and in two simple models it helped cooperation arise and last. In PredPreyGrass, the main world, copying spread but no design for cooperation is ready. This page puts the findings side by side."
slug: /what-cultural-learning-did-for-cooperation
---

# What Cultural Learning Did for Cooperation

<div className="site-box">Culture, on this page, is behaviour that individuals copy from others instead of inheriting it in their genes or finding it out alone. The page puts the project's experiments with copying side by side and asks what they say about cooperation. It adds no new results; the record of each cooperation experiment, with its grade, is in the <a href="/evidence-so-far#experiment-map">Experiment Map</a>.</div>

## In Short

- **Copying can carry cooperation, in simple models.** In two models outside PredPreyGrass cooperation started rare, spread, and lasted while cheaters kept arising (level 1, the highest level of the project's [framework](/evidence-so-far#how-to-read-the-evidence)). In one, individuals copied the partner they had just met; in the other, they copied what most of their group did. Each worked in the one setting tested.
- **It matters who is copied.** When individuals copied someone at random instead, cooperation was lost in both.
- **In PredPreyGrass, culture works, but not for cooperation so far.** Learned hunting skill built up over generations when it was copied, and a gene for copying one's parent spread. What was copied there fed the copier. Helping feeds somebody else.
- **No design for cooperation through copying is ready for PredPreyGrass.** A check on paper in January 2027 found none.

## Who Is Copied?

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead><tr><th>Individuals copy...</th><th>What happened to cooperation</th><th>What to keep in mind</th></tr></thead>
      <tbody>
        <tr><td><strong>The partner they just met</strong>, on a lattice</td><td><strong>Arose and lasted</strong> (level 1): 60 of 60 long runs, against 0 of 60 when anyone could be copied. It also held against cheaters who take help and never copy</td><td>Helping cost only 2.3% of what it gave. At 3.8% it held in 34 of 60 runs, at 7.7% it was mostly lost</td></tr>
        <tr><td><strong>The majority of their group</strong>, in a grass commons with punishment</td><td><strong>Arose and lasted</strong> (level 1): 59 of 60 long runs, against 0 of 60 with random copying. First cheating fell part of the way, then the habit of copying the majority spread</td><td>The habit keeps whatever is common. In an earlier test, groups that started with cheaters stayed mostly cheaters</td></tr>
        <tr><td><strong>Whoever does better</strong>, in the same commons, with punishment</td><td><strong>Did not last well enough</strong>: cheaters fell from about 0.7 to about 0.2, but only 9 of 20 runs held (15 needed)</td><td>Inside a mixed group, the cheater often does better</td></tr>
        <tr><td><strong>A richer neighbour</strong>, in the reputation model</td><td><strong>No gain shown</strong>: helpers took over in 71 of 100 runs with copying and 73 of 100 without</td><td>Reputation did the work in this model</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 1:</strong> Copying in the cooperation experiments, all outside PredPreyGrass. In all of them costs and benefits follow rules set by hand.</figcaption>
</figure>

In the two that reached level 1, copying makes individuals who deal with each other more alike. A helper then meets helpers more often, and a cheater is soon surrounded by cheaters. That is one plausible reading of why they worked, and it is how [Cohen et al. (2021)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8150029) explain partner copying; the experiments did not test it separately.

Details: partner copying ([rebuild of the paper](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/copying_your_partner/RESULTS.md), [test with cheaters who never copy](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/evolving_willingness_to_copy/RESULTS.md)); copying the majority ([cooperation already common](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/conformist_punishment/RESULTS.md), [from cheaters only](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/conformity_after_cooperation/RESULTS.md)); [punishment in a grass commons](https://github.com/doesburg11/EvolvedCooperation/blob/main/ecological_models/altruistic_punishment/RESULTS.md); [stage 30 of the reputation ladder](/evolved-cooperation/indirect-reciprocity-progress#stage-30-learning-by-imitation).

## Culture in PredPreyGrass

These experiments ask whether culture itself can work among the predators, who stand for humans here. **None of them tests cooperation.**

<figure className="site-table-figure">
  <div className="site-table-scroll">
    <table className="site-table site-table--bordered site-table--striped">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>Is it worth walking to where another predator just made a kill?</td><td><strong>No.</strong> By the time a predator could arrive, there was on average 18% less food there than at places equally far away</td></tr>
        <tr><td>Does hunting skill build up when newborns copy a predator that survived?</td><td><strong>Yes.</strong> After ten generations they ate about 1.3 times as much as newborns who copied only what the survivors were born with. Copying once gave little</td></tr>
        <tr><td>Does a gene for copying one's parent spread?</td><td><strong>Yes.</strong> From 10% it reached 39% on average in about 20 generations, against 11% for a gene that does nothing. These predators were born with a tenth of the normal hunting rule</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption className="site-table-caption"><strong>Display 2:</strong> Copying among predators, at the world's own learning speed.</figcaption>
</figure>

In the last two, predators were born with little or no skill, which is not normal in that world, and copying cost nothing. Two earlier trials with an inherited degree of social learning stayed flat. The results are in [erl_skill_copying](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/erl_skill_copying/RESULTS.md) and [erl_evolving_skill_copying](https://github.com/doesburg11/PredPreyGrass/blob/main/predpreygrass/evolutionary/discrete_space/erl_evolving_skill_copying/RESULTS.md). More on all of these, and on a small model of when copying pays, is in [Where Culture Appears in the Experiments](/what-is-nature-what-is-nurture#where-culture-appears-in-the-experiments).

## Why Cooperation Does Not Simply Follow

*A reading on paper, made after the results; no experiment has tested it.*

- **Copying is a channel, not a reason.** It passes on what is there, cheating as well as helping. The gene for copying spread among predators in a setup where the copied behaviour fed the copier.
- **Help in PredPreyGrass is worth too little.** Gifts of food were worth about 1 to 5 times what they cost the giver. In the lattice model, partner copying passed its test where help was worth 43 times its cost, just missed at 26 and mostly failed at 13. The two worlds differ in many ways, so this comparison is rough.
- **The other routes need groups.** Copying the majority worked where groups replaced each other by an assumed rule. Predators in PredPreyGrass have no such groups.
- **Teaching is the one new idea, and it is open.** A skill is not used up when it is shared, so a short lesson could be worth much more than it costs. But no gain to the whole group has been shown: where copying could spread, hunting improved, but the number of predators was about the same at the world's own learning speed and 23% lower with learning made ten times faster. Teaching itself was not tested.

The sums and sources are in the [paper note](https://github.com/doesburg11/PredPreyGrass/blob/main/research_notes/copied_behaviour_and_cooperation/README.md). Why other kinds of help fell short in this world is on [Costly Cooperation in PredPreyGrass](/costly-cooperation-in-predpreygrass).

## What This Does Not Show

- That culture cannot carry cooperation in PredPreyGrass. No experiment there has tried it.
- That the two successes hold more widely. Each is one setting of one simple model, and pilots in the same model had shown most of the result.
- Anything about language, institutions or deliberate teaching, which are not in these models.
