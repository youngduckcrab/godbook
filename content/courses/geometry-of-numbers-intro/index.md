---
title: 격자와 수의 기하
title_en: Lattices and the Geometry of Numbers
summary: 공간에 규칙적으로 놓인 점들인 격자를 다룬다. 쌍대 격자와 그람 행렬로 시작해 민코프스키의 두 정리, 에르미트 상수와 공 채우기, 부호에서 만드는 격자, 디오판토스 근사를 증명하고, 짧은 벡터를 찾는 LLL 축소와 격자의 계산 문제까지 나아간다.
level: undergrad
order: 84
track: 대수
requires: [free-groups-and-covering-spaces, ring-theory-2, combinatorics-and-graphs, elliptic-curves-intro, complex-linear-algebra, p-adic-numbers, complex-analysis, discrete-probability, prime-number-theorem, fourier-transform-and-zeta, convexity-and-linear-programming, vector-calculus, language-of-math, analysis-intro, linear-algebra, number-theory-intro, abstract-algebra, linear-algebra-2, topology-intro, linear-algebra-3, riemann-integral, polynomials-fields-and-galois, linear-algebra-4, series-and-power-series, complex-numbers, multivariable-analysis, modules-over-euclidean-domains, multivariable-analysis-2, number-theory-3, representation-theory-of-finite-groups, field-theory-2, analytic-number-theory-intro, coding-theory, differential-forms-and-stokes, quadratic-forms-and-hasse-minkowski, modular-forms-intro, transcendental-numbers, number-fields, dynamical-systems-intro, symmetry-of-plane-and-space, lie-algebras-and-root-systems, additive-combinatorics-intro, computational-complexity-intro, convex-polytopes-and-lattice-points, block-designs-and-finite-geometry]
status: in-progress
planned_units:
  - LLL
  - 격자의 계산 문제와 암호
---

평면의 정수점 전체는 가장 익숙한 격자입니다. 이것을 가역인 선형사상으로 늘이고 기울여도 점들은 여전히 규칙적으로 놓입니다. 이렇게 얻은 격자에서 원점에 가장 가까운 점은 얼마나 가까울 수 있을까요? 점들이 듬성듬성하면 멀 수도 있지만, 기본 칸의 부피를 정해 두면 한없이 멀 수는 없습니다. 이 짧은 관찰이 정수에 관한 문제를 도형의 문제로 바꾸어 줍니다. 이 방법을 수의 기하라고 합니다.

첫 단원은 격자를 다루는 말을 마련합니다. 부분공간으로 자른 격자, 쌍대 격자, 그람 행렬, 여부피가 $1$인 정수 격자를 정하고 근 격자를 예로 봅니다. 둘째 단원은 볼록체 안에 격자점이 언제 있는지를 묻고, 일차독립인 격자점을 차례로 얻으려면 볼록체를 얼마나 키워야 하는지를 연속 최소로 잽니다. 셋째 단원은 가장 짧은 벡터의 길이와 여부피의 비를 에르미트 상수로 정하고 낮은 차원에서 그 값을 구합니다. 넷째 단원에서는 같은 물음을 공 채우기의 말로 다시 읽습니다.

다섯째 단원은 오류정정부호에서 격자를 만들어, 모든 노름의 제곱이 짝수이고 쌍대 격자와 같은 격자가 어느 차원에 있는지를 봅니다. 여섯째 단원은 여러 실수를 같은 분모의 분수로 한꺼번에 근사하는 문제에 격자를 씁니다. 마지막 두 단원은 계산으로 넘어갑니다. 격자의 $\mathbb{Z}$-기저가 주어졌을 때 꽤 짧은 벡터를 빠르게 찾는 LLL 축소를 증명하고, 가장 가까운 격자점을 찾는 문제가 왜 어려운지, 격자로 만든 암호가 어떻게 바르게 풀리는지를 다룹니다.

격자의 정의와 기본 성질, 민코프스키의 볼록체 정리는 수체 강의의 것을 그대로 씁니다. 이 사이트에서 $\mathbb{R}^n$의 격자는 언제나 $\mathbb{R}^n$의 기저를 담고 있고, $\mathfrak{L}$로 적으며, 부피는 조르당 부피입니다. 차원이 더 낮은 부분공간에 놓인 것은 그 부분공간의 격자라고 따로 부릅니다. 근계, 이차형식의 힐베르트 기호, 모듈러 형식, 부호, 계산 복잡도는 필요한 곳에서 해당 강의의 정리를 빌립니다.

내용은 Nicolai Hähnle 의 강의 노트 *Lattices and Convex Bodies*(출처 항목 `hahnle-lattices-and-convex-bodies`), Chris Peikert 의 강의 노트 *Lattices in Cryptography*(출처 항목 `peikert-lattices-in-cryptography`), Henry Cohn 의 *Packing, coding, and ground states*(출처 항목 `cohn-packing-coding-ground-states`), Martin Henk 의 논문 *Successive Minima and Lattice Points*(출처 항목 `henk-successive-minima-and-lattice-points`), David de Laat 와 Frank Vallentin 의 *A Breakthrough in Sphere Packing: The Search for Magic Functions*(출처 항목 `de-laat-vallentin-breakthrough-in-sphere-packing`)를 주로 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 격자가 아닌 중심 배치까지 허용한 원 채우기의 투에 정리와 $8$차원과 $24$차원의 공 채우기 정리, 최대 밀도를 이루는 격자가 있다는 말러의 콤팩트성 정리, 가장 짧은 벡터를 찾는 문제의 난해성, 격자 암호의 안전성은 다루지 않습니다.
