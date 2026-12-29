---
title: "단체 호몰로지 2: 위상 불변성과 브라우어 고정점 정리"
title_en: "Simplicial Homology II: Topological Invariance and the Brouwer Fixed Point Theorem"
summary: 단체 복합체의 무게중심 세분에서 시작해, 세분이 호몰로지를 바꾸지 않는다는 것과 단체 근사 정리로 실현 사이의 연속함수가 호몰로지의 준동형을 준다는 것을 보이고, 단체 호몰로지의 호모토피 불변성과 위상 불변성, 구면의 호몰로지, 모든 차원의 브라우어 고정점 정리와 구면 사이 사상의 사상도, 레프셰츠 고정점 정리에 이르는 강의입니다.
level: undergrad
order: 31
track: 해석
requires: [language-of-math, number-theory-intro, abstract-algebra, group-actions-and-sylow, polynomials-fields-and-galois, ring-theory-2, complex-numbers, analysis-intro, topology-intro, topology-2, linear-algebra, linear-algebra-2, linear-algebra-3, complex-linear-algebra, metric-spaces-and-completeness, multivariable-analysis, riemann-integral, combinatorics-and-graphs, modules-over-euclidean-domains, representation-theory-of-finite-groups, homotopy-and-fundamental-group, differential-geometry-of-curves, simplicial-homology, markov-chains]
status: complete
planned_units: []
---

단체 호몰로지 입문은 단체 복합체의 호몰로지를 정의하고 계산했지만, 같은 공간을 다르게 나눈 두 복합체의 호몰로지가 같은지는 다루지 않았습니다. 이 강의는 그 물음에서 출발합니다. 답은 단체 호몰로지가 복합체를 나눈 방법이 아니라 그 실현인 공간에, 더 정확히는 그 공간의 호모토피 동치류에 달려 있다는 것이고, 이 답이 구면과 공에 관한 정리들을 줍니다.

길은 다음과 같습니다. 먼저 복합체의 단체마다 가운데에 새 꼭짓점을 두어 잘게 나누는 무게중심 세분을 정의하고, 세분한 복합체의 실현이 처음 복합체의 실현과 위상동형이라는 것을 식으로 보입니다. 세분을 거듭하면 조각의 지름이 원하는 만큼 작아집니다. 이어서 세분이 호몰로지를 바꾸지 않는다는 것을 사슬 사상으로 보이고, 실현 사이의 연속함수를 충분히 잘게 나눈 뒤의 단체 사상으로 근사하는 단체 근사 정리를 증명합니다. 이 둘을 합치면 연속함수가 호몰로지 사이의 준동형을 주고, 호모토픽한 두 함수가 같은 준동형을 준다는 것이 나옵니다. 마지막으로 구면의 호몰로지를 계산해 차원이 다른 구면은 호모토피 동치가 아니라는 것, 모든 차원의 브라우어 고정점 정리, 구면 사이 사상의 사상도와 접벡터장, 레프셰츠 고정점 정리를 얻습니다. 브라우어 고정점 정리를 닫힌 공에서 콤팩트 볼록집합으로 옮기고, 그것으로 유한한 게임에 내시 균형이 있다는 것을 증명하는 일은 뒤의 강의 "게임이론 입문"이 합니다.

세분과 단체 근사는 Andrew J. Blumberg 와 Michael A. Mandell 의 *Quantitative homotopy theory in topological data analysis*(출처 항목 `blumberg-mandell-quantitative-homotopy`)의 복습 절과 Sanjay Mishra 의 *Subdivision of Simplicial Complex*(출처 항목 `mishra-subdivision`), Michael S. Postol 의 *Algebraic Topology for Data Scientists*(출처 항목 `postol-algebraic-topology-for-data-scientists`)를 바탕으로 합니다. Postol 의 책은 구면의 호몰로지와 브라우어 고정점 정리, 사상도와 접벡터장에도 씁니다. 단체 근사와 위상 불변성, 브라우어 고정점 정리에는 Nikolai V. Ivanov 의 *The lemmas of Alexander and Sperner*(출처 항목 `ivanov-alexander-sperner`)도, 브라우어 고정점 정리와 호프 대각합 공식, 레프셰츠 고정점 정리에는 Anders Björner, Jiří Matoušek, Günter M. Ziegler 의 *Using Brouwer's fixed point theorem*(출처 항목 `bjorner-brouwer`)도 함께 씁니다. 출처가 증명을 생략하거나 다른 책에 맡긴 곳은 이 강의가 직접 증명하고, 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다. 단체 복합체의 뜻과 기호는 단체 호몰로지 입문의 것 그대로이고 꼭짓점은 늘 정수입니다. 세분한 복합체의 꼭짓점도 정수여야 하므로 단체 $\sigma$마다 번호 $c(\sigma)$를 식으로 정해 씁니다. 그래서 처음 복합체의 꼭짓점과 세분의 꼭짓점은 같은 정수라도 다른 것을 가리킬 수 있습니다. 실현은 $X_K$로 쓰고, 세분의 실현과 처음 복합체의 실현은 같은 집합으로 보지 않고 위상동형사상 $\beta_K$로 잇습니다.

이 강의는 특이 호몰로지, 상대 호몰로지와 절제, 코호몰로지, 영역의 불변성, 복합체의 차원이 실현의 위상으로 정해진다는 것을 다루지 않습니다. 평면에서의 영역의 불변성은 뒤의 강의 "조르당 곡선 정리와 평면의 위상"에 있습니다. 위상공간의 호몰로지를 새로 정의하지 않고, 늘 어떤 단체 복합체의 실현을 거쳐 말합니다.

단체 호몰로지 입문을 배웠다고 가정합니다. 그 밖에 선형대수의 $\mathbb{R}^n$과 선형사상, 위상수학 입문의 콤팩트성과 위상동형사상을 자주 씁니다.
