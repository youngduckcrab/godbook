---
title: 통계역학과 스며들기 입문
title_en: Introduction to Statistical Mechanics and Percolation
summary: 유한집합 위의 깁스 분포에서 시작해 이징 모형과 스며들기를 증명과 함께 다룬다. 상관 부등식으로 무한 격자의 극한과 자발 자화를 만들고, 고온에서는 자화가 사라지고 저온에서는 남는다는 것을 두 전개로 보인다. 퀴리–바이스 모형을 끝까지 풀고 리–양의 원 정리를 증명한 뒤, 평면 격자의 스며들기의 임계 확률이 1/2이라는 해리스–케스텐 정리와 두 모형을 잇는 무작위 덩어리 모형에 이른다.
level: undergrad
order: 95
track: 해석
requires: [language-of-math, analysis-intro, linear-algebra, linear-algebra-2, riemann-integral, improper-integrals, series-and-power-series, combinatorics-and-graphs, graph-theory-2, spectral-graph-theory, ramsey-and-probabilistic-method, discrete-probability, information-theory-intro, convexity-and-linear-programming, differential-geometry-of-surfaces, hyperbolic-geometry-intro, field-theory-2, transcendental-numbers, number-theory-intro, lebesgue-integration, random-walks-and-electric-networks, stochastic-processes-intro, polynomials-fields-and-galois, ergodic-theory-intro]
status: in-progress
planned_units:
  - 전개, 쌍대성, 페이얼스 논증
  - 퀴리–바이스 모형과 리–양 정리
  - 베르누이 스며들기
  - 급격한 전이와 p_c = 1/2
  - 무작위 덩어리 모형과 동역학
---

자석을 달구면 어느 온도를 넘는 순간 자성이 사라집니다. 통계역학은 이런 급격한 변화를 아주 많은 작은 부품의 확률 모형으로 설명합니다. 부품 하나하나의 규칙은 온도에 따라 부드럽게 변하는데, 부품의 수를 끝없이 늘린 극한에서는 성질이 갑자기 바뀔 수 있습니다. 이 강의는 그런 일이 언제 일어나고 언제 일어나지 않는지를 두 모형에서 증명합니다.

첫 모형은 이징 모형입니다. 격자의 점마다 $+1$이나 $-1$인 스핀을 놓고, 이웃한 두 스핀이 같을수록 확률이 커지게 합니다. 둘째 모형은 스며들기입니다. 격자의 변마다 동전을 던져 열거나 닫고, 열린 변을 따라 끝없이 멀리 갈 수 있는지를 묻습니다. 물리의 말은 이름으로만 쓰입니다. 에너지는 유한집합 위의 함수이고, 온도는 실수 매개변수이며, 상전이는 극한으로 정한 함수의 성질입니다.

강의의 앞부분은 이징 모형을 다룹니다. 유한집합 위의 확률에서 시작해 1차원의 경우를 완전히 풀고, 상관 부등식을 증명해 무한 격자로 가는 극한을 만듭니다. 이어서 온도가 높으면 경계의 영향이 사라지고, 2차원 이상에서 온도가 낮으면 남는다는 것을 보입니다. 모든 스핀이 서로 영향을 주는 퀴리–바이스 모형은 식으로 끝까지 풀 수 있어서 전이의 모습을 자세히 볼 수 있습니다. 리–양의 정리는 외부장이 $0$이 아니면 전이가 없다는 것을 다항식의 근의 자리로 설명합니다.

뒷부분은 스며들기를 다룹니다. 임계 확률의 아래와 위에서 덩어리의 크기가 어떻게 다른지를 보고, 평면 격자의 임계 확률이 정확히 $1/2$이라는 것을 증명합니다. 마지막에는 두 모형을 한 틀에 넣는 무작위 덩어리 모형과, 깁스 분포를 만들어 내는 마르코프 연쇄를 봅니다.

이산 확률공간과 기댓값, 그래프, 엔트로피, 마르코프 연쇄, 볼록함수, 복소다항식의 근을 배웠다고 가정합니다. 한 권의 책을 따르지 않고 공개된 강의록과 논문 여럿을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다. 무한 격자의 이징 모형은 유한한 상자에서 얻은 수의 극한으로 다루고, 무한 격자 위의 깁스 측도의 일반론은 정의하지 않습니다. 다음은 이 강의에서 증명하지 않습니다: 평면 이징 모형의 임계 역온도의 정확한 값, 변마다 독립이 아닌 무작위 덩어리 모형의 임계점, 이징 모형의 전이의 급격함과 연속성, 무한 덩어리가 하나뿐이라는 것, 3차원 이상에서 임계점의 스며들 확률이 $0$인지, 평면 격자의 도미노 덮기의 개수.
