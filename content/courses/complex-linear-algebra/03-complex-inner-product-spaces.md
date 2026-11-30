---
title: 복소 내적공간
summary: 복소 벡터공간 위의 내적을 켤레대칭, 첫째 자리의 선형성, 음이 아님, 영벡터에서만 0 이라는 네 조건으로 정의하고, ℂⁿ 의 표준내적, 노름과 극화 항등식, 코시–슈바르츠 부등식과 삼각부등식, 자기 자신과의 내적으로 선형사상을 정하는 극화 항등식, 복소 내적의 예를 다룬다.
concepts:
  - complex-inner-product-space
  - standard-complex-inner-product
  - norm-in-complex-inner-product-space
  - complex-cauchy-schwarz-inequality
  - triangle-inequality-in-complex-inner-product-space
  - complex-polarization-identity
  - complex-inner-product-examples
---

강의 "선형대수 3"은 실벡터공간 위의 내적으로 길이와 직교를 다뤘습니다. 이 단원은 같은 일을 복소 벡터공간에서 합니다. 이 단원은 강의 "다항식환과 체" 4단원의 [[vector-space-over-a-field|체 위의 벡터공간]]과 강의 "복소수"의 켤레와 절댓값 위에 섭니다. 강의 "복소수"처럼 실수 $x$를 복소수 자리에 쓰면 $\iota(x)$로 읽고 부등식은 실수 사이에만 쓴다는 약속을 따르며, 그 약속은 첫 항목의 첫머리에 다시 밝혀 둡니다.

[[complex-inner-product-space|복소 내적과 복소 내적공간]]이 출발점입니다. 실수의 경우와 달리 두 자리를 바꾸면 값이 켤레가 되므로, 둘째 자리에서는 스칼라가 켤레가 되어 나옵니다. 자기 자신과의 값은 $0$ 이상인 실수를 옮긴 복소수이고, 이 사실을 조건에 적을 때 복소수에 부등식을 쓰지 않으려고 "옮겨 준 실수가 $0$ 이상"이라고 씁니다. 그 항목은 일차결합의 내적, 부분공간에 제한한 내적, 모든 벡터와의 내적으로 벡터와 함수가 정해진다는 것을 진술에 모아 두고, 뒤의 항목들은 이것을 번호로 인용합니다.

[[standard-complex-inner-product|ℂⁿ 의 표준내적]]은 둘째 벡터의 성분에 켤레를 붙여 곱해 더한 것입니다. 성분이 모두 실수인 두 벡터를 복소수로 옮기면 그 표준내적은 $\mathbb{R}^n$의 표준내적을 옮긴 값이어서, 두 강의의 표준내적이 맞물립니다.

[[norm-in-complex-inner-product-space|복소 내적공간의 노름]]은 자기 자신과의 내적을 옮겨 준 실수의 제곱근입니다. 합과 차의 노름의 제곱을 펼치면 내적의 실수부만 나오므로, 실내적공간의 극화 항등식과 같은 식으로는 실수부만 되찾고, 허수부를 되찾으려면 $x + iy$와 $x - iy$의 노름이 더 필요합니다.

[[complex-cauchy-schwarz-inequality|코시–슈바르츠 부등식]]은 내적의 절댓값이 두 노름의 곱을 넘지 못한다는 것이고, 실수부도 같은 곱을 넘지 못합니다. 등호는 한쪽이 다른 쪽의 복소수배일 때입니다. [[triangle-inequality-in-complex-inner-product-space|삼각부등식]]은 그 실수부의 부등식에서 나오는데, 등호는 한쪽이 다른 쪽의 $0$ 이상인 실수배일 때로 좁아집니다. 영벡터가 아닌 $x$와 $y = ix$는 앞의 등호를 주고 뒤의 등호는 주지 않습니다.

[[complex-polarization-identity|선형사상의 복소 극화 항등식]]은 노름의 극화 항등식에 선형사상을 끼운 것입니다. 복소 내적공간에서는 모든 $x$에서의 $\langle Tx, x \rangle$만으로 사상 $T$가 정해지고, 실내적공간에서는 평면의 90도 회전처럼 그렇지 않은 예가 있습니다. 마지막으로 [[complex-inner-product-examples|복소 내적의 예]]는 같은 공간 위의 여러 복소 내적과, 켤레를 빼면 내적이 되지 못하는 합을 보입니다.
