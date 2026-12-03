---
title: 고계 편도함수와 이계 테일러 정리
summary: 이계 편도함수를 모은 헤세 행렬을 정의하고, 두 번 연속미분가능한 함수를 헤세 행렬의 이차형식으로 어림하는 이계 테일러 정리와, 편도함수가 0 인 점에서 헤세 행렬의 정부호로 엄격한 극소·극대를 가리는 이계 판정법을 증명한다. 이어서 k번 연속미분가능을 재귀로 정의하고, 그 성질이 합·곱·합성·역행렬의 성분에서 지켜진다는 것과 역함수 정리와 음함수 정리가 주는 함수도 k번 연속미분가능하다는 것을 증명한다.
concepts:
  - hessian-matrix
  - second-order-taylor-theorem-in-rn
  - second-derivative-test-in-rn
  - second-derivative-test-examples
  - k-times-continuously-differentiable
  - rules-for-k-times-continuously-differentiable-maps
  - k-times-differentiable-inverse-function-theorem
  - k-times-differentiable-implicit-function-theorem
---

다변수 해석학 강의는 한 점에서 함수를 선형사상으로 어림하는 전미분을 다루었고, 그 5단원에서 편도함수를 한 번 더 편미분한 [[second-partial-derivatives|이계 편도함수]]와 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]을 보았습니다. 이 단원은 그 이계 편도함수로 함수를 이차식까지 어림하고, 그 어림으로 극값을 가립니다. 한 변수에서 급수와 멱급수 강의의 [[taylor-theorem|테일러 정리]]와 [[second-derivative-test|이계도함수 판정법]]이 하던 일을 여러 변수로 옮기는 것입니다.

[[hessian-matrix|헤세 행렬]]은 한 점의 이계 편도함수를 모두 모은 정사각행렬입니다. 두 번 연속미분가능한 함수에서는 대칭행렬이고, 직선을 따라 걸으며 함숫값을 재는 한 변수 함수의 이계도함수가 이 행렬의 이차형식이 됩니다. 그래서 선형대수 3 의 [[quadratic-form|이차형식]]과 [[positive-definite-matrix|양의 정부호 행렬]]이 여기서 쓰입니다. [[second-order-taylor-theorem-in-rn|다변수 이계 테일러 정리]]는 그 한 변수 함수에 한 변수 테일러 정리를 써서 선분 위의 한 점에서의 헤세 행렬로 나머지항을 적고, 헤세 행렬이 점에 따라 연속으로 바뀐다는 것으로 그 점을 출발점으로 바꾼 이차 어림을 얻습니다.

[[second-derivative-test-in-rn|다변수 이계 판정법]]은 둘레의 다른 점보다 값이 정말로 작은 엄격한 극소와 엄격한 극대를 정의하고, 편도함수가 모두 $0$인 점에서 헤세 행렬이 양의 정부호이면 엄격한 극소, 음의 정부호이면 엄격한 극대, 부정부호이면 극값이 아님을 이차 어림으로 증명합니다. 극소인 점에서 헤세 행렬이 양의 준정부호라는 필요조건과, 두 변수에서 이계 편도함수의 식으로 판정하는 꼴도 함께 둡니다. [[second-derivative-test-examples|다변수 이계 판정법의 예]]는 편도함수가 $0$인 점을 찾아 판정하는 계산과 실베스터 판정법을 쓰는 세 변수의 예, 그리고 헤세 행렬이 같은 양의 준정부호 행렬인데 결론이 다른 두 함수를 봅니다.

뒤쪽 네 항목은 편도함수를 몇 번이든 되풀이합니다. [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]는 "연속이고 모든 편도함수가 있으며, 그 편도함수들이 한 번 덜 연속미분가능하다"는 재귀로 정의하고, $1$번과 $2$번이 앞 강의의 [[continuously-differentiable-map|연속미분가능]]과 두 번 연속미분가능과 같다는 것을 진술에 둡니다. [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]은 합, 곱, 역수, 합성, 행렬식, 역행렬의 성분이 그 차수를 지킨다는 것을 차수에 대한 귀납으로 보입니다. 이 규칙으로 [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]와 [[k-times-differentiable-implicit-function-theorem|k번 연속미분가능한 음함수 정리]]는 앞 강의의 두 정리가 주는 함수가 원래 사상과 같은 차수까지 연속미분가능하다는 것을 보이고, 역함수 정리 쪽은 사상이 열린집합 전체에서 단사일 때 역함수를 상 전체에서 다루는 꼴도 진술합니다.
