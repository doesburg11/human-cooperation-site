---
id: boyd-richerson-2009-voting-with-feet
title: The Boyd & Richerson (2009) Voting With Your Feet Replication
sidebar_position: 4
slug: /evolved-cooperation/boyd-richerson-2009-voting-with-feet
---

import GithubLink from '@site/src/components/GithubLink';

# The Boyd & Richerson (2009) Voting With Your Feet Replication

<GithubLink href="https://github.com/doesburg11/BoydRicherson2009" />

## 1. The question the paper asks

<div style={{ backgroundColor: '#EAF2FB', border: '1px solid #D6E4F5', padding: '0.4rem 1.25rem', margin: '0 0 1.5rem 0', color: '#1F2D3D' }}>The companion paper to <a href="/evolved-cooperation/boyd-richerson-2009-culture">Culture and the Evolution of Human Cooperation</a> — same authors, same year, distinct model. Boyd & Richerson (2009), "Voting With Your Feet: Payoff Biased Migration and the Evolution of Group Beneficial Behavior" (<em>J. Theor. Biol.</em>), ask what happens when migration is <strong>nonrandom</strong>: people tend to move from societies they perceive as worse to ones they perceive as better, and — if migrants assimilate to their new society's norms rather than converting it to their own — does that payoff-biased migration reliably spread whichever behavior is actually group-beneficial?</div>

*Grade (2026-12-19).* By the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md), no level, no dilemma (a coordination game: each behavior does best when common, so there is no temptation to defect): arises only as spread from a foothold (the group-beneficial behavior spread from a society holding 14% of the population, about 40% at high migration, not from 1%); lasts and level 1 not tested ([Experiment Map](/evidence-so-far#experiment-map), entry "Boyd & Richerson (2009)").

## 2. The mechanism

Two subpopulations, each with a frequency of behavior 1. Within each, payoffs form a coordination game set by `d`, `h` and `g`: each behavior does best when it is common, and behavior 1 is the group-beneficial one, with the higher payoff when common. Each generation, individuals imitate a random group-mate with a probability proportional to the payoff difference (strength `beta`), which pulls each group toward its local majority. Then individuals migrate to the other subpopulation: `m0` sets the baseline migration rate, which is biased by `mu` toward the subpopulation with the higher average payoff ("voting with your feet"). Whether cultural diversity between the two societies survives, or one behavior sweeps the whole population, depends also on the payoff and bias parameters and the starting sizes; for fixed values of those, the comparison of migration with local imitation is summarized mainly by the ratio `m0 / beta`.

## 3. This site's replication

A from-scratch, independently reviewed reproduction of the paper's model, using its own Fig. 6 parameters, is available in the [BoydRicherson2009](https://github.com/doesburg11/BoydRicherson2009) repository's `voting_with_feet/` module.

Unlike the companion culture model, this paper gives closed-form equations and worked parameter values, so the replication is checked against concrete numbers. Two equations in the available (OCR'd) text of the paper were algebraically inconsistent with its own payoff definitions and were corrected; an independent review (Codex) found the author-hosted version of the paper and re-derived both. With the corrected formula for the tipping point the replication gives the paper's value for Fig. 6 (`x_hat = 0.4` at `d = 0.2, h = 0.2, g = 0.4`), and it matches Fig. 3 (only one-behavior equilibria are stable at `m0/beta = 0.04`) and Fig. 4 (two-behavior equilibria are stable at `m0/beta = 0.01`). It also found that the paper's symmetry statement for unbiased migration (`mu = 0`) holds exactly only when `g = h`, a condition the paper does not state. Details: the module's [README](https://github.com/doesburg11/BoydRicherson2009/blob/main/voting_with_feet/README.md).

Display 1 compares the highest migration at which the two societies still differ (`m0/beta`), with the paper's values read by eye from its Figures 6 and 7.

<figure className="site-table-figure">
  <div className="site-table-scroll">
  <table className="site-table site-table--striped">
    <thead>
      <tr>
        <th>Figure in the paper</th>
        <th>Source</th>
        <th><code>mu = 0</code> (no preference)</th>
        <th><code>mu = 1</code></th>
        <th><code>mu = 2</code></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Fig. 6 (<code>h = 0.2</code>)</td>
        <td>Paper</td>
        <td>0.043</td>
        <td>0.029</td>
        <td>0.020</td>
      </tr>
      <tr>
        <td>Fig. 6 (<code>h = 0.2</code>)</td>
        <td>Rebuild</td>
        <td>0.041–0.042</td>
        <td>0.027–0.028</td>
        <td>0.020</td>
      </tr>
      <tr>
        <td>Fig. 7 (<code>h = 0.7</code>)</td>
        <td>Paper</td>
        <td>0.044</td>
        <td>0.063</td>
        <td>0.028</td>
      </tr>
      <tr>
        <td>Fig. 7 (<code>h = 0.7</code>)</td>
        <td>Rebuild</td>
        <td>0.061–0.063</td>
        <td>0.087–0.091</td>
        <td>0.053–0.054</td>
      </tr>
    </tbody>
  </table>
  </div>
<figcaption className="site-table-caption"><strong>Display 1:</strong> The highest migration rate, relative to imitation (<code>m0/beta</code>), at which the two societies keep different behaviors (<code>d = 0.2</code>, <code>g = 0.4</code>). Figure 6 matches. Figure 7 does not.</figcaption>
</figure>

Figure 6 matches closely. For Figure 7 the order is the same, but the range is 1.4 to 1.9 times as wide in the rebuild. The reason is not known. The printed values may contain a misprint: they give a tipping point of 0.6, while the caption says 0.7.

## 4. Result: the paper's main claim holds for its Figure 6 settings, with a caveat about welfare

<div style={{ backgroundColor: '#EAF2FB', border: '1px solid #D6E4F5', padding: '0.4rem 1.25rem', margin: '0 0 1.5rem 0', color: '#1F2D3D' }}><strong>Key message:</strong> if groups keep their own culture well and migrants prefer the better society, the attractive institution ends up the more common one and the alternative survives, from a broad range of starting sizes. If one society starts extremely small, one institution can take over even then. If migration dominates, one institution takes over everywhere. Which one depends both on how attractive it is and on the starting sizes: a large, less attractive society can swamp a small attractive one.</div>

**Below the threshold** the two societies stay different. If migrants prefer the better society, its behavior ends up the more common one. Its final share is the same over a wide range of starting sizes: at `m0/beta = 0.005` it is 50% with no preference, 70% with `mu = 1` and 91% with `mu = 2`. Only extreme starts end differently. If the better society starts with 1% of the people, the worse behavior takes over, and if it starts with nearly everyone, the better behavior does. So the better behavior does not always gain: it loses some ground if it starts above that share. With more migration it spreads a little further into the other society, up to a sharp threshold where the differences disappear at once.

**Above the threshold** one behavior takes over everywhere. The better behavior can win even when its society starts as the smaller one. At `m0/beta = 0.045`, 14% of the population is enough. At high migration it needs about 40%. Below that size, the worse behavior takes over.

Checking the model's own payoff structure directly — not just which behavior label is more common — at the Fig. 6 parameters with `mu = 1` and equal starting sizes, shows something the paper's conclusion does not mention: population-wide **welfare** does not rise the same way frequency does. Migration pulls a growing minority of the other society into carrying the "better" behavior, but as long as they remain a minority there, they get the worse minority-carrier payoff — so more migration spreads the *label* further without raising average welfare, right up until the threshold is crossed and the population jumps straight to full homogenization. In this equal-size check it jumps to behavior 1; more generally, which outcome (better or worse) wins above the threshold depends strongly on the societies' starting sizes.

## References

- Boyd, R., & Richerson, P. J. (2009). "Voting With Your Feet: Payoff Biased Migration and the Evolution of Group Beneficial Behavior." *Journal of Theoretical Biology*, 257(2), 331–339. https://doi.org/10.1016/j.jtbi.2008.12.007
