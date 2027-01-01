---
id: behaviorally-anchored-model
title: "Behaviorally Anchored Model"
description: "Historically informed target capacities and the Python implementation of the small-scale family and foraging-band model."
slug: /behaviorally-anchored-model
---

# Behaviorally Anchored Model

The behaviorally anchored model is designed to reproduce and investigate recurring features of human social behavior, rather than to explain the origin of cooperation from minimal assumptions. Its historical targets come from [The History of Human Cooperation and Competition](/history-of-human-cooperation-and-competition).

## What the Behaviorally Anchored Model Should Capture

The behaviorally anchored model should therefore begin from a historically informed picture of human social life. It should not assume that humans are simply cooperative, selfish, peaceful, violent, egalitarian, hierarchical, altruistic, or competitive. Human social behavior contains all of these tendencies, expressed conditionally.

A useful model should include at least some of the following capacities:

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <colgroup>
      <col style={{ width: '30%' }} />
      <col style={{ width: '38%' }} />
      <col style={{ width: '32%' }} />
    </colgroup>
    <thead>
      <tr>
        <th>Capacity</th>
        <th>Why it matters historically</th>
        <th>Modeling implication</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Repeated interaction</td>
        <td>Small-scale social life often involved known partners and remembered histories.</td>
        <td>Agents should update expectations from past encounters.</td>
      </tr>
      <tr>
        <td>Reputation</td>
        <td>Language and memory allow information about behavior to travel beyond direct interaction.</td>
        <td>Agents should respond to observed and reported reliability.</td>
      </tr>
      <tr>
        <td>Norm enforcement</td>
        <td>Groups stabilize cooperation by sanctioning cheats, free riders, and rule-breakers.</td>
        <td>Punishment and exclusion should be possible, even when costly.</td>
      </tr>
      <tr>
        <td>Group boundaries</td>
        <td>Cooperation often expands within social boundaries and weakens across them.</td>
        <td>Agents should distinguish partners, allies, strangers, and rivals.</td>
      </tr>
      <tr>
        <td>Social learning</td>
        <td>Human behavior is transmitted culturally as well as learned individually.</td>
        <td>Agents should learn from others, not only from private reward.</td>
      </tr>
      <tr>
        <td>Ecological pressure</td>
        <td>Scarcity, risk, mobility, and resource distribution change the payoff of cooperation.</td>
        <td>Cooperation should vary with environmental conditions.</td>
      </tr>
    </tbody>
  </table>
</div>
<figcaption className="site-table-caption"><strong>Display 1:</strong> Historically important capacities for a behaviorally anchored model of cooperation and competition.</figcaption>
</figure>

## Python Implementation

The corresponding Python implementation lives in the [`EvolvedCooperation`](https://github.com/doesburg11/EvolvedCooperation)
repository:

- package: [`behaviorally_anchored_model/`](https://github.com/doesburg11/EvolvedCooperation/tree/main/behaviorally_anchored_model)
- runtime: [`behaviorally_anchored_model/behaviorally_anchored_model.py`](https://github.com/doesburg11/EvolvedCooperation/blob/main/behaviorally_anchored_model/behaviorally_anchored_model.py)
- config and proof scenarios: [`behaviorally_anchored_model/config/behaviorally_anchored_config.py`](https://github.com/doesburg11/EvolvedCooperation/blob/main/behaviorally_anchored_model/config/behaviorally_anchored_config.py)

That model implements the small-scale family and foraging-band layer of the
[historical account](/history-of-human-cooperation-and-competition): repeated interaction, reputation, norm enforcement, group boundaries,
kin/household child care, ecological pressure, and social learning. It does not
try to model the later institutional layers discussed in the historical account, such as
agriculture, states, law, money, writing, bureaucracy, markets, or formal
education.

## Methodological Role

This model supports the richer side of the [dual modeling strategy](/nature-nurture-human-behavior#a-dual-modeling-strategy). The minimal generative model asks how far cooperation can emerge from sparse assumptions. The behaviorally anchored model asks what happens when agents are given capacities that human social history suggests are important.

The role of the behaviorally anchored model is not to prove how cooperation originally evolved. Its role is to generate realistic cooperative and competitive behavior, then test which assumptions are actually necessary. If reputation, norm enforcement, group boundaries, or social learning can be removed without changing the results, they are not load-bearing in that model. If removing them destroys cooperation, they become candidates for deeper investigation in the minimal model.

In that sense, the two approaches should discipline each other. The behaviorally anchored model keeps the project close to recognizable human behavior. The minimal generative model keeps the project honest about what has actually been explained.

For the comparative question of why complex societies emerge repeatedly, and how this might be investigated through computational experiments, see [From Cooperation to Civilization](/from-cooperation-to-civilization).

## References

- Boehm, C. (1999). *Hierarchy in the Forest: The Evolution of Egalitarian Behavior*. Harvard University Press.
- Boyd, R., & Richerson, P. J. (1985). *Culture and Evolutionary Process*. University of Chicago Press. https://press.uchicago.edu/ucp/books/book/chicago/C/bo5970597.html
- Gurven, M., & Hill, K. (2009). Why Do Men Hunt? *Current Anthropology*, 50(1), 51-74. https://doi.org/10.1086/595620
- Henrich, J. (2015). *The Secret of Our Success: How Culture Is Driving Human Evolution, Domesticating Our Species, and Making Us Smarter*. Princeton University Press.
- Hrdy, S. B. (2009). *Mothers and Others: The Evolutionary Origins of Mutual Understanding*. Harvard University Press.
- Kelly, R. L. (2013). *The Lifeways of Hunter-Gatherers: The Foraging Spectrum* (2nd ed.). Cambridge University Press.
- Tomasello, M. (2009). *Why We Cooperate*. MIT Press. https://mitpress.mit.edu/9780262013598/why-we-cooperate/
