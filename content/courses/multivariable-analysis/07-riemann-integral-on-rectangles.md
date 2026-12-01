---
title: 직사각형 위의 리만 적분
summary: 곱집합 ℝ × ℝ 의 닫힌 직사각형 I × J 위에서 분할과 다르부 합으로 리만 적분을 정의하고, 적분가능성 판정, 연속함수의 적분가능성, 적분의 선형성과 단조성, 한 변수만의 함수와 일차식의 적분을 다룬다. 다르부 합은 반복 하한으로 한 변수의 다르부 합으로 다시 쓰여, 세분의 성질이 리만 적분 강의의 1차원 사실로 줄어든다.
concepts:
  - finite-double-sum-of-reals
  - partition-of-a-rectangle
  - darboux-sums-on-a-rectangle
  - refinement-and-darboux-sums-on-a-rectangle
  - riemann-integral-on-a-rectangle
  - integrability-criterion-on-a-rectangle
  - continuous-functions-on-a-rectangle-are-integrable
  - linearity-and-monotonicity-of-the-integral-on-a-rectangle
  - integrals-on-a-rectangle-examples
---

리만 적분 강의는 닫힌구간 $[a, b]$를 분할하고 작은 구간마다 함숫값의 하한과 상한으로 다르부 합을 만들어 적분을 정의했습니다. 이 단원은 같은 일을 곱집합 $\mathbb{R} \times \mathbb{R}$의 닫힌 직사각형 $I \times J$ 위의 함수에 대해 합니다. 이 강의의 앞 단원의 항목은 쓰지 않습니다. $\mathbb{R}^2$이 아니라 $\mathbb{R} \times \mathbb{R}$의 부분집합 위에서 다루므로, 주로 쓰는 것은 리만 적분 1–3단원의 분할, 다르부 합, 적분과, 거리공간과 완비성의 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]], 위상수학 입문의 콤팩트 거리공간 위의 고른 연속입니다.

먼저 [[finite-double-sum-of-reals|실수의 이중 합]]에서 두 첨자에 걸친 유한 합의 순서를 바꾸어도 값이 같다는 것을 리만 적분 강의의 유한 합으로 증명합니다. 다르부 합과 넓이의 합은 모두 이 이중 합으로 쓰입니다. [[partition-of-a-rectangle|직사각형의 분할]]은 $I \times J$의 분할을 두 구간의 분할의 순서쌍으로 정의하고, 작은 직사각형과 그 넓이, 세분을 정합니다.

[[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]이 이 단원의 중심입니다. 리만 적분 강의의 함숫값의 하한·상한에 관한 사실은 정의역이 $\mathbb{R}$의 부분집합인 함수에 대해 진술되어 있으므로, 이 항목은 그 사실들을 $I \times J$의 부분집합 위에서 다시 진술해 증명합니다. 여기에 더하는 것이 반복 하한입니다. 직사각형 위의 하한은 세로 선분마다의 하한을 다시 하한으로 모은 것과 같고, 그래서 다르부 합이 가로 띠마다의 1차원 다르부 합으로 다시 쓰입니다. [[refinement-and-darboux-sums-on-a-rectangle|직사각형의 세분과 다르부 합]]은 이 식으로, 분할을 한 변씩 세분하여 1차원의 세분 정리로 줄입니다.

이어서 [[riemann-integral-on-a-rectangle|직사각형 위의 리만 적분]]에서 하적분과 상적분, 적분을 정의하고, [[integrability-criterion-on-a-rectangle|직사각형 위의 적분가능성 판정]]에서 상합과 하합이 얼마든지 가까운 분할이 있는지로 적분가능성과 적분값을 판정합니다. [[continuous-functions-on-a-rectangle-are-integrable|직사각형 위의 연속함수의 적분가능성]]은 고른 연속으로 이 판정을 씁니다. 작은 직사각형마다 최댓값과 최솟값을 갖는 점을 고르지 않고, 모든 두 점의 값의 차로 천장과 바닥의 차를 누릅니다. [[linearity-and-monotonicity-of-the-integral-on-a-rectangle|직사각형 위의 적분의 선형성과 단조성]]을 거쳐 [[integrals-on-a-rectangle-examples|직사각형 위의 적분의 예]]에서 한 변수만의 함수의 적분이 1차원 적분에 변의 길이를 곱한 것임을 보이고, 그것으로 일차식의 적분을 구합니다.
