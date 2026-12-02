---
title: 평균값 부등식과 이계 편도함수
summary: 편도함수를 한 번 더 편미분한 이계 편도함수와 두 번 연속미분가능한 함수를 정의하고, 편미분하는 순서를 바꾸면 값이 달라지는 함수를 본 뒤, 한쪽 혼합 편도함수가 연속이면 두 혼합 편도함수가 같다는 정리를 증명한다.
concepts:
  - second-partial-derivatives
  - mixed-partials-not-symmetric-example
  - symmetry-of-mixed-partial-derivatives
---

4단원의 [[partial-derivative|편도함수와 방향 미분계수]]는 점마다 수 하나를 주므로, 편도함수가 열린집합 전체에서 있으면 그것 자체가 다시 여러 변수의 함수가 되고 한 번 더 편미분할 수 있습니다. 이 단원은 그렇게 얻는 이계 편도함수를 다룹니다. 변수의 번호를 둘 고르므로, 같은 두 변수라도 편미분하는 순서에 따라 서로 다른 두 수가 생깁니다.

[[second-partial-derivatives|이계 편도함수]]는 $\partial_\ell g$를 다시 $m$번째 변수로 편미분한 $\partial_m \partial_\ell g$를 정의하고, 그 값이 $\partial_\ell g$를 계산한 열린집합에 무관하다는 것과 선 위의 함수의 미분, 합과 상수배의 규칙을 봅니다. 모든 일계·이계 편도함수가 있고 함수와 함께 연속인 것을 두 번 연속미분가능하다고 합니다.

[[mixed-partials-not-symmetric-example|혼합 편도함수가 다른 예]]는 원점에서 $\partial_2 \partial_1 g$와 $\partial_1 \partial_2 g$가 $0$과 $1$로 갈리는 함수를 계산합니다. 이 함수의 혼합 편도함수는 모든 점에서 있지만 원점에서 연속이 아닙니다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]은 바로 그 연속이 열쇠라는 정리입니다. 한 점 둘레에서 한쪽 혼합 편도함수가 있고 그 점에서 연속이면 다른 쪽도 그 점에서 있고 값이 같으며, 따라서 두 번 연속미분가능한 함수에서는 편미분의 순서를 바꿔도 됩니다. 증명은 직사각형의 네 꼭짓점에서의 값으로 만든 수에 평균값 정리를 두 번 쓰고, 두 변수의 극한 대신 한 변수의 극한만 씁니다.
