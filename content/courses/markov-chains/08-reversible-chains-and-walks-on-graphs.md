---
title: 가역 연쇄와 그래프 위의 걷기
summary: 처음 분포가 고정 확률벡터인 에르고딕 연쇄를 시간을 거꾸로 읽은 연쇄를 정하고, 그것이 처음 연쇄와 같은 가역 연쇄를 상세 균형 조건으로 판정한다.
concepts:
  - reversed-chain
  - reversible-chain
---

이 단원은 이 강의에서 1단원, 2단원, 5단원과 6단원의 항목을 씁니다. [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]], [[markov-chain|마르코프 연쇄]], [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]], [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]를 먼저 읽었다고 가정합니다.

[[reversed-chain|시간을 뒤집은 연쇄]]는 에르고딕 연쇄 $P$와 그 고정 확률벡터 $w$로 $\tilde{p}_{i,j} = w_j p_{j,i} / w_i$인 전이행렬 $\widetilde{P}$를 만듭니다. 처음 분포가 $w$인 연쇄를 시간을 거꾸로 읽으면 전이행렬 $\widetilde{P}$의 연쇄가 되고, 경로 하나의 확률은 그것을 거꾸로 읽은 경로의 $\widetilde{P}$에서의 확률과 같습니다. 처음 분포가 $w$가 아니면 거꾸로 본 한 단계의 확률이 시각에 따라 달라집니다.

[[reversible-chain|가역 연쇄]]는 $\widetilde{P} = P$인 에르고딕 연쇄입니다. 이것은 고정 확률벡터가 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 상세 균형 조건 $w_i p_{i,j} = w_j p_{j,i}$를 만족하는 것과 같고, 그 조건을 만족하는 양수 $d_1, \dots, d_r$를 하나 맞히면 가역 연쇄임과 $w$를 함께 얻습니다. 대칭인 전이행렬과 상태가 둘 이하인 에르고딕 연쇄는 가역 연쇄이고, 세 상태를 한 방향으로 도는 연쇄는 가역 연쇄가 아닙니다. 가역 연쇄는 가역행렬과 다른 말입니다.
