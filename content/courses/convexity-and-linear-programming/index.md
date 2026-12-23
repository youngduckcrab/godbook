---
title: 볼록집합과 선형계획법
title_en: Convex Sets and Linear Programming
summary: 볼록 껍질과 카라테오도리·라돈·헬리의 정리, 가장 가까운 점과 분리 정리, 극점과 크레인–밀만 정리, 볼록함수와 옌센 부등식, 푸리에–모츠킨 소거와 파르카스 보조정리, 선형계획법의 쌍대성, 심플렉스 방법, 행렬 게임과 조합 응용을 다룬다. 선택 공리를 쓰지 않고 증명 없이 새로 받아들이는 사실을 두지 않는다.
level: undergrad
order: 32
track: 대수
requires: [language-of-math, number-theory-intro, abstract-algebra, group-actions-and-sylow, polynomials-fields-and-galois, linear-algebra, linear-algebra-2, linear-algebra-3, linear-algebra-4, complex-linear-algebra, analysis-intro, topology-intro, metric-spaces-and-completeness, riemann-integral, series-and-power-series, lebesgue-integration, multivariable-analysis, multivariable-analysis-2, combinatorics-and-graphs, graph-theory-2, modules-over-euclidean-domains, representation-theory-of-finite-groups, simplicial-homology, discrete-probability, markov-chains, set-theory-size-order-choice]
status: complete
planned_units: []
---

두 점을 품으면 두 점을 잇는 선분도 품는 집합이 볼록집합입니다. 정의는 한 줄이지만, 볼록집합에서는 유한 개의 점으로 하는 계산과 집합 전체의 모양이 가깝게 이어집니다. 이 강의는 그 연결을 볼록 껍질에서 시작해 일차부등식계와 선형계획법까지 따라갑니다.

앞부분은 $\mathbb{R}^n$의 볼록집합의 기하입니다. 주어진 점들의 볼록 결합으로 만든 볼록 껍질을 정의하고, 필요한 점의 개수를 차원으로 누르는 카라테오도리의 정리와 라돈의 정리, 헬리의 정리를 봅니다. 이어 닫힌 볼록집합의 가장 가까운 점으로 분리 정리와 받침 초평면 정리를 얻고, 콤팩트 볼록집합이 극점의 볼록 껍질이라는 크레인–밀만 정리를 증명합니다. 볼록함수의 판정과 옌센 부등식도 다룹니다. 뒷부분은 일차부등식입니다. 변수를 하나씩 없애는 푸리에–모츠킨 소거로 파르카스 보조정리를 증명하고, 그것으로 선형계획법의 쌍대성을 얻습니다. 심플렉스 방법과 행렬 게임, 이분 그래프의 매칭이 그 응용이고, 이중확률행렬은 볼록 껍질과 극점으로 다룹니다. 행렬 게임은 한 사람이 얻는 만큼 다른 사람이 잃는 두 사람의 게임입니다. 두 사람의 이득을 따로 정하는 게임과 사람이 셋 이상인 게임의 균형은 뒤의 강의 "게임이론 입문"이 다룹니다.

내용은 여러 공개 문헌을 바탕으로 합니다. 볼록집합의 기하에는 Jean Gallier 의 노트(출처 항목 `gallier-convex-sets`)를, 볼록함수에는 Andreas Habring 의 강의록(출처 항목 `habring-convex-optimization`)을 주로 쓰고, 형식 증명 라이브러리 mathlib 의 볼록성 파일(출처 항목 `mathlib4-convexity`)을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의의 약속은 넷입니다. 첫째, 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다. 둘째, $\infty$를 값으로 쓰지 않습니다. 볼록함수의 값은 실수이고, 최댓값이 없는 문제는 "위로 유계가 아니다"처럼 말로 적습니다. 셋째, 행렬을 곱하거나 내적하는 벡터는 $\mathbb{R}^n$의 원소로 쓰고 행벡터를 따로 두지 않습니다. 넷째, 문자 $C$는 거리공간의 닫힌 공 $C(p, r)$에 쓰므로 볼록집합은 $K$나 $D$로 적습니다.

"수학의 언어", 정수론 입문, 추상대수, 군의 작용과 실로우 정리, 다항식환과 체, 선형대수부터 선형대수 4까지, 복소 선형대수, 해석학 입문, 위상수학 입문, 거리공간과 완비성, 리만 적분, 급수와 멱급수, 르베그 적분과 측도론, 다변수 해석학, 다변수 해석학 2, 조합론과 그래프 이론, 그래프 이론 2, 가군과 유클리드 정역 위의 구조 정리, 유한군의 표현론, 단체 호몰로지 입문, 이산 확률, 마르코프 연쇄, "집합론 기초"를 선행으로 합니다. 이 가운데 볼록집합의 기하에서 가장 많이 쓰는 것은 선형대수의 일차독립과 차원, 다변수 해석학의 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]], 단체 호몰로지 입문의 [[geometric-simplex|기하적 단체]]이고, 나머지 강의에서는 필요한 항목을 몇 개씩 빌립니다.
