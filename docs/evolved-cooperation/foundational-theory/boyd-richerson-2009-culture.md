---
id: boyd-richerson-2009-culture
title: The Boyd & Richerson (2009) Culture Replication
description: "A replication of Boyd and Richerson (2009) on culture and cooperation: how cultural transmission can keep groups different despite migration, with the model and its grade."
sidebar_position: 3
slug: /evolved-cooperation/boyd-richerson-2009-culture
---

import GithubLink from '@site/src/components/GithubLink';

# The Boyd & Richerson (2009) Culture Replication

<GithubLink href="https://github.com/doesburg11/BoydRicherson2009" />

*Grade (2026-12-19).* By the levels of the [research framework](https://github.com/doesburg11/PredPreyGrass/blob/main/RESEARCH_FRAMEWORK.md), no level, no dilemma. This culture model has no cooperation and no competition between groups, so it tests neither whether cooperation arises nor whether it lasts; the map entry, which also covers the companion voting-with-feet model, records arises as spread from a foothold only (from a seeded society) and lasts and level 1 as not tested ([Experiment Map](/evidence-so-far#experiment-map), entry "Boyd & Richerson (2009)").

## 1. The Question the Paper Asks

<div className="site-box">Ordinary group-selection theory has a well-known problem: migration between groups usually erases the between-group variation that selection needs something to act on. Boyd & Richerson (2009), "Culture and the Evolution of Human Cooperation" (<em>Phil. Trans. R. Soc. B</em>), ask why human societies nonetheless differ from each other far more than other primate groups do, and answer with a single ratio: culture can sustain a much lower migration/selection ratio than genetics ever could, preserving exactly the standing variation between groups that <a href="/evolved-cooperation/group-selection">group selection</a> requires as its raw material.</div>

## 2. The Mechanism: A Tug-of-War Between Two Forces

The model is a 256-subpopulation torus, each site holding a value on 3 frequency-dependent cultural traits. Two forces pull in opposite directions every generation:

- **Selection (`s`)** — each trait is frequency-dependent: whichever variant a subpopulation already has more of gets pulled further toward that side. This force *creates and preserves* differences between neighboring subpopulations.
- **Migration (`m`)** — a fraction of each subpopulation is replaced by immigrants from its 4 nearest neighbors each generation, pulling each subpopulation toward whatever its neighbors have. This force *erases* those differences.

Which force wins depends on the ratio `m/s`: high `m/s` homogenizes the whole population into one shared culture; low `m/s` preserves a lasting patchwork of different local norms. Genetics is stuck near `m/s ≈ 25` (fast dispersal, weak selection) — enough to homogenize primate groups before real differences can build up. Culture, the paper argues, gets both a faster effective `s` (rapid social learning) and a lower effective `m`: people who are absorbed into another group take over its norms by conformity or punishment, so people can move without their culture moving with them. (The paper says this about members of groups that lost a conflict.) That lets culture sustain a far lower ratio.

## 3. This Site's Replication

A from-scratch, independently reviewed reproduction of the paper's illustrative Section 3(b)-(c) model, with no author-released code to check against, is available in the [BoydRicherson2009](https://github.com/doesburg11/BoydRicherson2009) repository's `culture_human_cooperation/` module.

The model shows whether differences between groups last. It has no competition between groups and no cooperation, so it does not test group selection itself.

## 4. Result: The Pattern Reproduces, with Two Differences

The main pattern is the same as in the paper. The figure uses one chosen run per ratio:

- **`m/s = 5`** (migration dominates): one trait combination everywhere.
- **`m/s = 0.5`** (in between): two large regions with one clean border, as in the paper's middle panel. The shape of the border differs.
- **`m/s = 0.1`** (selection dominates): many combinations last side by side.

**First difference: the patches at `m/s = 0.1` are much weaker.** The paper's panel shows clear patches of neighbors that are alike. Here the groups are close to a random mix, even in the best of 30 runs. Neighbors have the same variant of a trait in 55% of cases, against about 84% in the paper (read from the printed colors) and 50% by chance. They have the same combination of all three traits in 21% of cases, against about 59% in the paper and 12.5% by chance.

**Second difference: no sharp threshold.** In this implementation, the paper's stated boundary for homogenization (`m ≥ s`) does not act as a sharp threshold. Across 20 random seeds per ratio (20,000 generations), the share of runs that fully homogenized fell steadily as `m/s` fell — 20/20 at `m/s = 5`, 11/20 at 2, 9/20 at 1, 6/20 at 0.5 and 0/20 at 0.1 — and an independent review (Codex) running its own 20-seed sweep found the same split at `m/s` 2 and 1. So at the paper's own boundary, `m/s = 1`, whether a population homogenizes is close to a coin flip that depends on the starting condition. For seed 0, `m/s = 1` still had not homogenized after 300,000 generations, 15× the figure's run length, and repeated runs show a numerically stationary state (residual 0.0) rather than slow convergence.

This supports the paper's qualitative claim, that less migration relative to selection preserves more variation between groups, through the distribution of outcomes across seeds. It does not pin down where the threshold lies, or how large the patches should be: the paper publishes no exact recursion, so the replication uses the simplest standard bistable selection map and stepping-stone migration, and another reasonable choice could give other values.

## References

- Boyd, R., & Richerson, P. J. (2009). "Culture and the Evolution of Human Cooperation." *Philosophical Transactions of the Royal Society B*, 364, 3281–3288. https://doi.org/10.1098/rstb.2009.0134
