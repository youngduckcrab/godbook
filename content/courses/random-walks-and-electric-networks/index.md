---
title: 랜덤워크와 전기회로망
title_en: Random Walks and Electric Networks
summary: 변마다 전도도가 붙은 회로망 위를 옮겨 다니는 무작위 걷기를 전압, 전류, 유효저항으로 읽는 강의이다. 최대 원리와 디리클레 문제에서 시작해 에너지와 단조성, 통근 시간, 무작위 생성나무를 다루고, 무한한 격자에서 출발점으로 되돌아오는지를 가르는 폴리아 정리를 증명한다. 끝으로 정수 위의 걷기의 정확한 계산과 유한 시각의 마팅게일을 다룬다.
level: undergrad
order: 56
track: 해석
requires: [language-of-math, number-theory-intro, analysis-intro, linear-algebra, linear-algebra-2, linear-algebra-4, riemann-integral, combinatorics-and-graphs, discrete-probability, markov-chains, graph-theory-2, lebesgue-integration, polynomials-fields-and-galois, central-limit-theorem, analytic-number-theory-intro, stirling-and-de-moivre-laplace, topology-intro, representation-theory-of-symmetric-groups, complex-numbers, differential-geometry-of-surfaces, series-and-power-series, abstract-algebra, field-theory-2]
status: in-progress
planned_units:
  - 무한 회로망과 폴리아 정리
  - 유한 시각의 마팅게일
---

바둑판 같은 길의 네거리마다 동전을 던져 네 방향 가운데 하나로 걷는다고 합시다. 오래 걸으면 출발한 네거리로 돌아올까요? 길이 평면이 아니라 공간의 격자라면 어떨까요? 이 물음은 걷기를 하나하나 따라가서는 답하기 어렵지만, 길을 전기가 흐르는 도선으로 바꾸어 놓으면 "출발점에서 먼 곳까지의 저항이 얼마인가"라는 물음이 됩니다. 저항은 도선을 더하거나 끊을 때 어느 쪽으로 변하는지 알 수 있어서, 복잡한 격자를 셈하기 쉬운 회로망과 견줄 수 있습니다.

이 강의의 대상은 회로망입니다. 점의 집합이 있고, 두 점마다 전도도라 불리는 $0$ 이상인 수가 붙어 있습니다. 회로망 위의 무작위 걷기는 지금 있는 점에서 전도도에 비례하는 확률로 다음 점을 고릅니다. 유한한 회로망에서 이것은 마르코프 연쇄 강의의 가역 연쇄와 같은 것이고, 회로망의 정의는 점이 무한히 많은 격자도 함께 담습니다.

여덟 단원으로 이루어집니다. 첫 단원은 회로망과 걷기를 정의하고, 이웃에서의 값의 평균과 같은 함수인 조화함수가 가장자리의 값으로 정해진다는 것을 보입니다. 둘째 단원부터 넷째 단원까지는 유효저항을 정의하고 계산하며, 에너지의 최솟값으로 읽고, 두 점을 오가는 데 걸리는 시간과 잇습니다. 다섯째 단원은 같은 유효저항이 무작위로 고른 생성나무에 변이 들어갈 확률이 된다는 것을 다룹니다. 여섯째 단원은 무한한 회로망에서 폴리아 정리를 증명합니다. 마지막 두 단원은 정수 위의 걷기의 경로를 직접 세는 방법과, 공정한 내기를 옮긴 마팅게일을 다룹니다.

확률은 언제나 유한한 시각까지의 경로로 된 확률공간에서만 말합니다. 끝없이 걷는 경로 전체에는 확률을 주지 않습니다. "언젠가 돌아온다"는 말은 "$N$ 걸음 안에 돌아올 확률"이 $N$이 커질 때 $1$로 간다는 뜻으로만 쓰고, 쓰는 자리마다 그 뜻을 밝힙니다. 전압과 전류, 저항은 정의된 수학의 대상의 이름이며, 이 강의의 정리는 실제 전기 회로에 관한 주장이 아닙니다. 벡터 미적분과 복소해석에도 조화함수와 최대 원리가 나오지만, 그것은 열린집합 위의 함수에 관한 다른 정의입니다.

내용은 Peter Doyle 과 Laurie Snell 의 *Random Walks and Electric Networks*(출처 항목 `doyle-snell-random-walks-and-electric-networks`)를 바탕으로 하고, 정수 위의 걷기에는 Charles Grinstead 와 Laurie Snell 의 *Introduction to Probability*(출처 항목 `grinstead-snell-introduction-to-probability`)를, 그 밖의 주제에는 공개된 논문과 형식 증명을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 무한 경로 공간 위의 확률, 브라운 운동과의 관계, 무한한 그래프의 무작위 생성숲, 최적 정지 문제는 다루지 않습니다.
