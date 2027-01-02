---
title: 집합의 분할과 스털링 수
summary: 집합을 비어 있지 않은 조각으로 나누는 방법의 수인 제2종 스털링 수와 전사의 개수의 관계, 거듭제곱을 내림 곱 다항식으로 펼치는 식, 치환을 궤도의 개수로 나누어 센 제1종 스털링 수, 두 종류의 스털링 수가 서로를 되돌리는 반전, 분할 전체의 수인 벨 수와 그 점화식, 이 수들의 생성함수를 다룬다.
concepts:
  - stirling-number-of-the-second-kind
  - surjections-and-stirling-numbers
  - falling-power-polynomial
  - stirling-number-of-the-first-kind
  - inversion-of-stirling-numbers
  - bell-number
  - generating-functions-of-stirling-numbers
---

이 단원은 셈으로 돌아와 "집합을 몇 개의 조각으로 나누는 방법은 몇 가지인가"를 묻습니다. 2단원의 [[number-of-subsets-of-given-size|부분집합의 개수]]는 집합에서 조각 하나를 떼어 내는 방법의 수였습니다. 여기서는 집합 전체를 이름 없는 조각들로 나눕니다. 1단원의 [[counting-by-fibres|섬유로 나누어 세기]], 3단원의 [[number-of-surjections|전사의 개수]], 5단원의 [[formal-power-series|형식적 멱급수]]를 쓰고, 6–8단원의 그래프는 쓰지 않습니다.

[[stirling-number-of-the-second-kind|제2종 스털링 수]] $S(n, k)$는 원소가 $n$개인 집합을 조각 $k$개로 나누는 분할의 수입니다. 새 원소가 혼자 조각을 이루는지, 이미 있는 조각에 들어가는지로 나누어 점화식을 얻습니다. [[surjections-and-stirling-numbers|전사와 제2종 스털링 수]]는 조각에 이름을 붙이면 전사가 된다는 것을 써서, 포함배제로 센 전사의 개수에서 $S(n, k)$의 식을 이끌어 냅니다.

같은 수가 다항식에도 나옵니다. [[falling-power-polynomial|내림 곱 다항식]] $X(X - 1) \cdots (X - k + 1)$들로 $X^n$을 펼치면 계수가 제2종 스털링 수입니다. 거꾸로 내림 곱을 거듭제곱으로 펼친 계수는 치환을 세어 나옵니다. [[stirling-number-of-the-first-kind|제1종 스털링 수]]는 궤도가 $k$개인 치환의 수에 부호를 붙인 것이고, 점화식은 호환을 곱하면 궤도의 개수가 하나 바뀐다는 군론의 정리로 증명합니다. 두 전개를 이어 쓰면 처음으로 돌아오므로 [[inversion-of-stirling-numbers|두 종류의 스털링 수의 반전]]이 나옵니다.

조각의 개수를 정하지 않고 분할을 모두 센 것이 [[bell-number|벨 수]]이고, 이것은 동치관계의 수이기도 합니다. 끝으로 [[generating-functions-of-stirling-numbers|스털링 수와 벨 수의 생성함수]]는 이 수들의 점화식을 형식적 멱급수의 등식으로 옮기고, 이름표가 붙은 것을 셀 때 쓰는 지수 생성함수를 정의합니다. 반전과 생성함수는 서로 기대지 않으므로 어느 쪽을 먼저 읽어도 됩니다.
