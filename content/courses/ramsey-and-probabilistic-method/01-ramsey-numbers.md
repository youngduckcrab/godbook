---
title: 램지 수
summary: 쌍의 색칠의 동질 부분집합과 그래프의 ω(G), α(G) 를 정의하고, 두 색의 램지 수 R(s, t) 의 존재와 점화식, 이항계수 상한, 짝홀로 1 을 줄이는 정리, R(3, 3) = 6, R(3, 4) = 9, R(3, 5) = 14, R(4, 4) = 18 의 증명, 여러 색의 램지 정리와 R₃(3) = 17 을 다룬다.
concepts:
  - graph-homogeneous-set
  - ramsey-number
  - ramsey-binomial-upper-bound
  - ramsey-recurrence-parity
  - small-ramsey-numbers
  - multicolor-ramsey-theorem
  - three-color-triangle-ramsey-number
---

이 단원은 "조합론과 그래프 이론" 강의의 [[graph|그래프]]와 [[subgraph|부분그래프]], [[graph-coloring|꼭짓점 색칠과 채색수]], [[generalized-pigeonhole-principle|일반화한 비둘기집 원리]]를 먼저 읽었다고 가정합니다. 그 강의의 [[pigeonhole-examples|비둘기집 원리의 예]]는 원소가 여섯인 집합의 쌍을 두 색으로 칠하면 세 쌍의 색이 같은 세 원소가 있다는 것을 보였습니다. 이 단원은 "여섯"과 "셋"을 다른 수로 바꾸면 어떻게 되는지 묻습니다.

[[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]는 두 가지 말을 이어 줍니다. 쌍마다 색을 주는 함수에서는 안의 쌍이 모두 한 색인 집합을 찾고, 그래프에서는 서로 인접한 꼭짓점의 집합이나 서로 인접하지 않은 꼭짓점의 집합을 찾습니다. 색이 둘이면 두 물음이 같습니다. 교재들은 뒤의 집합을 independent set 이라 부르지만, 이 사이트에서 "독립"은 사건과 벡터에 쓰는 말이므로 안정집합이라 부릅니다.

[[ramsey-number|두 색의 램지 수]]는 꼭짓점이 충분히 많은 그래프에 서로 인접한 $s$개나 서로 인접하지 않은 $t$개가 반드시 있다는 정리와, 얼마나 많아야 충분한지를 재는 수 $\operatorname{R}(s, t)$입니다. 한 꼭짓점의 이웃과 이웃이 아닌 꼭짓점으로 나누는 논법 하나가 존재와 점화식을 함께 줍니다. [[ramsey-binomial-upper-bound|램지 수의 이항계수 상한]]은 그 점화식을 파스칼 규칙과 견주어 얻습니다.

그다음 두 항목은 정확한 값을 구합니다. [[ramsey-recurrence-parity|램지 수의 점화식과 짝홀]]은 악수 보조정리로 상한을 $1$ 줄이는 경우를 다룹니다. [[small-ramsey-numbers|작은 램지 수]]는 상한이 더 줄어들 수 없음을 그래프 넷으로 보입니다. 상한은 모든 그래프에 대한 말이고 하한은 그래프 하나를 내놓는 일이어서, 두 쪽의 증명은 전혀 다른 모양입니다.

[[multicolor-ramsey-theorem|여러 색의 램지 정리]]는 색을 셋 이상으로 늘립니다. 그래프 하나로는 색을 셋으로 나눌 수 없으므로 색칠로 말하고, 두 색을 잠시 한 색으로 보는 방법으로 두 색의 경우에서 이끌어 냅니다. [[three-color-triangle-ramsey-number|세 색의 삼각형 램지 수]]는 세 색에서 같은 색의 세 쌍을 피할 수 있는 원소의 개수가 $16$까지임을 보입니다.
