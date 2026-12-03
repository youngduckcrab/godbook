---
title: 선형 연립 방정식
summary: 구간 위의 행렬값 함수의 연속, 미분, 적분을 성분마다 정의하고, 계수가 연속인 선형 연립 방정식 x′ = A(t)x + g(t) 의 초깃값 문제가 구간 전체에서 해를 하나 가진다는 것을 보인다. 동차 방정식의 해 공간이 n 차원이라는 것, 기본해 행렬과 s 에서 단위행렬인 행렬해 Ψ(t, s), 행렬해의 행렬식에 관한 리우빌 공식, 비동차 방정식의 해를 주는 매개변수 변환을 증명하고 계수가 변하는 방정식의 예에 써 본다.
concepts:
  - matrix-valued-functions
  - linear-system-existence-and-uniqueness
  - solution-space-of-linear-system
  - fundamental-matrix
  - liouville-formula
  - variation-of-parameters-for-systems
  - linear-system-examples
---

선형 연립 방정식은 변화율이 상태에 대하여 일차인 연립 방정식 $x' = A(t)x + g(t)$입니다. 계수 $A(t)$는 시각마다 정사각행렬 하나를 정하는 [[matrix-valued-functions|행렬값 함수]]이고, 그 연속, 미분, 적분은 모두 성분마다 정합니다. 곱의 미분에서는 실수의 곱과 달리 행렬의 곱의 순서를 지켜야 합니다. 이 단원은 2단원의 연립 방정식과 전역 존재 정리, 1단원의 [[first-order-linear-equation|1계 선형 방정식]], 선형대수 강의들의 행렬, 행렬식, 대각합, 차원을 씁니다. 3단원의 최대 해는 쓰지 않습니다.

[[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]은 계수와 외력이 연속이면 초깃값 문제의 해가 구간 전체에서 정확히 하나 있다는 것을 보입니다. 연속인 계수는 닫힌구간마다 연산자 노름이 유계이므로 2단원의 조건 (띠)가 성립하기 때문입니다. 동차 방정식 $x' = A(t)x$의 해는 더하고 실수배해도 해이므로 [[solution-space-of-linear-system|해 공간]]을 이루고, 해가 한 시각의 값으로 정해지므로 그 차원은 $n$입니다. 해들이 일차독립인지는 한 시각의 값만 보면 됩니다.

해 공간의 기저를 열로 늘어놓은 것이 [[fundamental-matrix|기본해 행렬]]입니다. 시각 $s$에서 단위행렬인 행렬해 $\Psi(t, s)$는 시각 $s$의 상태를 시각 $t$의 상태로 옮기는 행렬이고, 어느 기본해 행렬 $X$로든 $X(t)X(s)^{-1}$로 쓸 수 있습니다. [[liouville-formula|리우빌 공식]]은 행렬해를 구하지 않고도 그 행렬식이 대각합의 적분의 지수함수만큼 변한다는 것을 알려 줍니다. 그래서 행렬해의 행렬식은 한 시각에서 $0$이면 모든 시각에서 $0$이고, 기본해 행렬인지는 한 시각에서 확인하면 됩니다.

외력 $g$가 있는 방정식의 해는 [[variation-of-parameters-for-systems|연립 방정식의 매개변수 변환]]이 줍니다. 동차 방정식의 해 $X(t)c$의 상수 벡터 $c$를 시각에 따라 바꾸면 $x(t) = \Psi(t, t_0)x_0 + \int_{t_0}^t \Psi(t, s)g(s)\,ds$를 얻습니다. 계수가 시각에 따라 변하는 방정식의 해를 식으로 구하는 일반적인 방법은 없으므로, [[linear-system-examples|선형 연립 방정식의 예]]는 한 식씩 풀리는 삼각 꼴과 기본해 행렬을 먼저 정해 만든 방정식으로 이 단원의 항목들을 확인합니다.
