---
title: 정규직교 기저와 직교 여공간
summary: 복소 내적공간에서 직교와 직교하는 열, 정규직교 기저와 푸리에 전개, 부분공간으로의 직교사영, 그람–슈미트 과정과 정규직교 기저의 존재, 직교 여공간과 차원 공식, 리스 표현 정리, 이산 푸리에 기저 같은 예를 다룬다.
concepts:
  - orthogonality-in-complex-inner-product-space
  - orthonormal-basis-of-complex-inner-product-space
  - complex-orthogonal-projection
  - complex-gram-schmidt-process
  - complex-orthogonal-complement
  - complex-riesz-representation
  - complex-orthonormal-examples
---

강의 "선형대수 3"의 2단원과 3단원은 실내적공간에서 직교, 정규직교 기저, 직교사영, 그람–슈미트 과정을 다뤘습니다. 이 단원은 같은 것을 3단원의 [[complex-inner-product-space|복소 내적공간]]에서 다시 세웁니다. 정의와 증명의 꼴은 실수의 경우와 거의 같고, 달라지는 곳은 내적의 둘째 자리가 켤레선형이라는 데서 나옵니다. 그래서 이 단원의 식에서는 어느 벡터가 내적의 첫째 자리에 오는지를 늘 지킵니다.

[[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]은 내적이 $0$인 두 벡터를 직교한다고 하고, 서로 직교하는 벡터의 열을 다룹니다. 직교하면 피타고라스 식이 성립하지만, 실수의 경우와 달리 피타고라스 식은 내적의 실수부가 $0$이라는 것만 알려 줍니다. 직교하는 열의 일차결합에서 계수는 그 일차결합을 첫째 자리에 둔 내적으로 꺼냅니다.

[[orthonormal-basis-of-complex-inner-product-space|정규직교 기저]]에서는 벡터 $v$의 좌표가 $\langle v, b_k \rangle$이고, 두 벡터의 내적은 둘째 벡터의 좌표에 켤레를 붙여 곱한 것의 합입니다. [[complex-orthogonal-projection|직교사영]]은 부분공간에서 주어진 벡터에 가장 가까운 원소이고, 영벡터가 없는 직교하는 열로 생성된 부분공간이면 계수를 내적으로 쓴 식으로 주어집니다. [[complex-gram-schmidt-process|그람–슈미트 과정]]은 일차독립인 열에서 그 식을 거듭 써서 정규직교 열을 만들고, 그 결과로 유한차원 복소 내적공간에 정규직교 기저가 있다는 것과, 정규직교 열을 정규직교 기저로 늘릴 수 있다는 것이 나옵니다.

[[complex-orthogonal-complement|직교 여공간]]은 부분집합의 모든 원소와 직교하는 벡터 전체입니다. 유한차원 부분공간과 그 직교 여공간은 공간 전체를 나누고, 공간이 유한차원이면 두 차원을 더한 것이 전체의 차원입니다. 영벡터가 아닌 벡터 하나의 직교 여공간은 차원이 하나 작고, 그 정규직교 기저에 그 벡터를 정규화해 덧붙이면 전체의 정규직교 기저가 됩니다. [[complex-riesz-representation|복소 리스 표현 정리]]는 유한차원 복소 내적공간 위의 선형 함수가 모두 어떤 벡터와의 내적이라는 것인데, 정규직교 기저에 관한 그 벡터의 좌표에는 기저 벡터에서의 함숫값의 켤레가 붙습니다. 마지막으로 [[complex-orthonormal-examples|복소 정규직교 기저의 예]]는 1 의 $n$제곱근으로 만든 이산 푸리에 기저와, 단원의 문장들이 복소수에서 어떻게 달라지는지를 보이는 예를 모읍니다.
