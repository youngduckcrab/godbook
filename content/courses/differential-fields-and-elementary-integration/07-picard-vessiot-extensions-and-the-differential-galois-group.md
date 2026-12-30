---
title: 피카르–베시오 확대와 미분 갈루아 군
summary: 선형 미분방정식의 해를 붙이면서 새 상수는 만들지 않는 확대를 정의하고, 그것이 있고 하나뿐임을 증명한다. 그 확대의 미분 자기동형은 상수행렬의 군이 되고, 중간 미분체와 자리스키 닫힌 부분군이 대응한다. 지수함수, 거듭제곱 함수, 로그의 군을 구한다.
concepts:
  - linear-equations-on-a-disk
  - picard-vessiot-extension
  - picard-vessiot-extension-from-solutions
  - coordinate-ring-of-invertible-matrices
  - simple-differential-ring
  - existence-of-picard-vessiot-extensions
  - solution-ring-is-simple
  - differential-galois-group
  - fixed-field-of-the-differential-galois-group
  - differential-galois-correspondence
  - normal-subgroups-in-differential-galois-theory
  - differential-galois-group-examples
---

다항식의 갈루아 이론은 근을 모두 붙인 체와 그 자기동형을 봅니다. 이 단원은 다항식의 자리에 선형 미분방정식을, 근의 자리에 해를 놓습니다. 해는 무한히 많지만 상수 위의 유한차원 벡터공간을 이루므로, 근의 치환 대신 상수행렬이 해를 옮깁니다.

먼저 해가 실제로 있는 곳을 봅니다. [[linear-equations-on-a-disk|원판 위의 선형 미분방정식]]은 계수가 정칙인 방정식이 원판 전체에서 정칙인 해를 갖는다는 것을 멱급수로 증명합니다. 이 항목과 [[picard-vessiot-extension-from-solutions|해로 만든 피카르–베시오 확대]]에서는 복소해석을 쓰고, 그 뒤의 이론은 대수만으로 세웁니다. [[picard-vessiot-extension|피카르–베시오 확대]]는 해의 성분을 모두 붙이되 새 상수가 생기지 않은 확대입니다. 상수가 늘지 않는다는 조건이 분해체에서 쓸데없는 원소를 붙이지 않는다는 조건의 일을 합니다.

다음 네 항목은 존재와 유일성입니다. [[coordinate-ring-of-invertible-matrices|가역행렬의 좌표환]]은 부정원으로 된 행렬의 환을 준비하고, [[simple-differential-ring|단순 미분환]]은 상수체가 대수적으로 닫혔을 때 새 상수가 생기지 않는 까닭을 밝힙니다. 이 둘로 [[existence-of-picard-vessiot-extensions|피카르–베시오 확대의 존재]]를 증명합니다. [[solution-ring-is-simple|해가 생성하는 환과 피카르–베시오 확대의 유일성]]은 이 단원에서 가장 무거운 항목입니다. 해가 만족하는 관계 전체가 극대 미분 아이디얼이라는 것을 보이고, 두 확대를 잇는 동형을 상수행렬 하나로 만듭니다.

[[differential-galois-group|미분 갈루아 군]]은 다항식으로 정해지는 행렬군입니다. [[fixed-field-of-the-differential-galois-group|그 고정체]]가 바닥 미분체라는 것에서 [[differential-galois-correspondence|미분 갈루아 대응]]이 나오고, [[normal-subgroups-in-differential-galois-theory|정규부분군]]은 모든 자기동형이 보존하는 중간 미분체에 대응합니다. 마지막 [[differential-galois-group-examples|미분 갈루아 군의 계산]]에서는 $y' = y$의 군이 $\mathbb{C}^{\times}$이고 $y' = \dfrac{1}{2z}y$의 군이 $\{1, -1\}$이며 $\dfrac{1}{z}$의 원시함수의 군이 덧셈군 $\mathbb{C}$라는 것을 확인합니다.
