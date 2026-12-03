---
title: 이산 확률
title_en: Discrete Probability
summary: 표본공간이 유한집합이나 가산 무한 집합인 확률을 다루는 강의입니다. 가산집합 위의 합, 이산 확률공간, 세기, 조건부 확률과 독립, 확률변수와 분포, 기댓값과 분산, 체비쇼프 부등식과 약한 큰 수의 법칙, 확률 생성함수를 차례로 다룹니다.
level: undergrad
order: 12
track: 해석
requires: [language-of-math, number-theory-intro, abstract-algebra, group-actions-and-sylow, analysis-intro, topology-intro, linear-algebra, linear-algebra-2, riemann-integral, series-and-power-series, lebesgue-integration, combinatorics-and-graphs, polynomials-fields-and-galois]
status: complete
planned_units: []
---

동전을 던지거나 주사위를 굴리는 실험처럼 결과가 유한 개이거나, 앞면이 처음 나올 때까지 동전을 던지는 실험처럼 결과에 자연수로 번호를 붙일 수 있는 실험의 확률을 다룹니다. 결과마다 $0$ 이상인 수를 하나씩 주고 그 수들의 합이 $1$이 되게 하면, 결과들의 집합(사건)의 확률은 그 안의 결과에 준 수의 합입니다. 이 강의는 이 한 가지 정의에서 시작해 조건부 확률, 독립, 기댓값과 분산, 큰 수의 법칙을 거쳐, 분포를 멱급수의 계수로 담는 확률 생성함수까지 나아갑니다.

결과가 끝없이 많으면 "모든 결과에 준 수의 합"이 무엇인지부터 정해야 합니다. 결과의 집합에는 정해진 차례가 없는 일이 많으므로, 첫 단원은 늘어놓는 차례를 쓰지 않는 합을 정의하고, 차례를 바꾸거나 조각으로 나누어 더하거나 이중으로 더해도 합이 같다는 것을 증명합니다. 뒤의 단원들은 이 성질들을 근거로 확률과 기댓값을 계산합니다.

수학의 언어, 정수론 입문, 해석학 입문, 리만 적분, 급수와 멱급수, 르베그 적분과 측도론에서 배운 것 위에 서 있고, 유한집합 위의 합과 세기는 조합론과 그래프 이론 강의의 앞 단원을 먼저 읽는다고 가정합니다. 이항계수 $C(n, k)$는 다항식환과 체 강의 1단원의 [[binomial-coefficient|이항계수]]를 그대로 빌려 씁니다. 르베그 적분과 측도론의 $[0, \infty]$와 그 항의 합은 그대로 빌려 쓰고, 이 강의의 합이 그 강의의 합과 같은 수라는 것을 진술에 둡니다.

내용은 Charles M. Grinstead 와 J. Laurie Snell 의 *Introduction to Probability*(출처 항목 `grinstead-snell-introduction-to-probability`)를 바탕으로 합니다. 출처가 정의 없이 쓰는 합이나 증명을 넘긴 곳은 이 사이트가 정의하고 증명하며, 출처와 정의나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택 포함)를 쓰지 않습니다. 표본공간은 가산집합으로 한정합니다.
