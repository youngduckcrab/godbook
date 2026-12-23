---
title: 램지 이론과 확률론적 방법
title_en: Ramsey Theory and the Probabilistic Method
summary: 두 색과 여러 색의 램지 수, ℕ 의 무한 램지 정리와 유한 색칠의 콤팩트성, 합에 관한 슈어 정리, 단조 부분열과 볼록 다각형, 헤일스–주잇 정리와 판데르바르던 정리, 투란·스퍼너·에르되시–고–라도의 극값 정리, 확률을 세어 존재를 보이는 방법과 이차 적률, 체르노프 부등식, 로바스 국소 보조정리를 다루는 강의입니다.
level: undergrad
order: 45
track: 대수
requires: [language-of-math, number-theory-intro, analysis-intro, linear-algebra, linear-algebra-3, abstract-algebra, group-actions-and-sylow, number-theory-2, polynomials-fields-and-galois, riemann-integral, series-and-power-series, improper-integrals, topology-intro, set-theory-size-order-choice, combinatorics-and-graphs, analytic-number-theory-intro, discrete-probability, central-limit-theorem, representation-theory-of-finite-groups, convexity-and-linear-programming]
status: in-progress
planned_units:
  - 무한 램지 정리와 콤팩트성
  - 단조 부분열과 볼록 다각형
  - 확률론적 방법의 기초
  - 고쳐 쓰기와 이차 적률, 문턱
  - 꼬리 어림과 국소 보조정리
---

여섯 사람이 모이면 서로 아는 세 사람이나 서로 모르는 세 사람이 반드시 있습니다(두 사람이 아는 사이라는 것은 서로에게 같다고 봅니다). 이 말은 여섯 사람이 어떻게 아는 사이이든 참입니다. 이 강의의 앞부분은 이런 정리를 다룹니다. 충분히 큰 대상을 유한 개의 색으로 어떻게 칠해도 한 색으로 된 정해진 무늬가 나타난다는 정리들이고, 무늬는 서로 인접한 꼭짓점의 집합, $x + y = z$인 세 수, 등차수열처럼 정리마다 다릅니다.

뒷부분은 반대쪽 물음을 다룹니다. 그런 무늬가 없는 색칠이나 그래프를 찾고 싶은데 만드는 법을 모를 때, 무작위로 고른 것이 원하는 성질을 가질 확률이 $0$보다 크다는 것을 보이면 그런 것이 있다는 사실이 증명됩니다. 이것이 확률론적 방법입니다. 두 부분 사이에는 변이나 부분집합의 개수가 얼마까지 커질 수 있는지를 묻는 극값 문제가 있습니다.

내용은 Mitchel T. Keller 와 William T. Trotter 의 *Applied Combinatorics*(출처 항목 `keller-trotter-applied-combinatorics`), Darij Grinberg 의 *An Introduction to Graph Theory*(출처 항목 `grinberg-introduction-to-graph-theory`)와 정리마다의 공개 논문, 형식화된 증명을 바탕으로 합니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

그래프는 "조합론과 그래프 이론"의 유한 그래프이고, 확률은 "이산 확률"의 이산 확률공간에서만 다룹니다. 이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 무한집합의 램지 정리는 자연수의 무한 부분집합에서만 다룹니다.
