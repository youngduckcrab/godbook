---
title: 아르틴–웨더번 정리
summary: 자신 위의 가군으로서 반단순가군인 환을 반단순환이라 하고, 그것이 나눗셈환 위의 행렬환의 유한 직곱과 같은 것임을 증명한다. 그 분해가 하나뿐이라는 것과 좌우 대칭, 단순환의 모양, 아이디얼과 중심, 반단순 부분대수의 이중 중심화 정리를 다룬다.
concepts:
  - semisimple-ring
  - matrix-rings-over-division-rings
  - artin-wedderburn-theorem
  - uniqueness-in-artin-wedderburn
  - simple-ring
  - ideals-and-center-of-a-semisimple-ring
  - double-centralizer-theorem-for-semisimple-subalgebras
---

앞 단원에서는 가군 하나를 단순가군의 합으로 나누었습니다. 이 단원에서는 환 자신을 그렇게 나눕니다. 환을 자신 위의 왼쪽 가군으로 보았을 때 단순가군의 합이 된다면, 그 환은 어떤 환일까요?

그런 환이 [[semisimple-ring|반단순환]]입니다. 환 하나에 관한 조건이지만, 그 위의 모든 유한생성 가군이 단순가군의 합이 됩니다. 가장 중요한 예는 [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]입니다. 행렬환은 열의 가군 여러 개로 나누어지고, 다른 단순가군은 없습니다.

두 항목을 앞 단원의 자기준동형환의 셈과 합치면 [[artin-wedderburn-theorem|아르틴–웨더번 정리]]가 나옵니다. 반단순환은 나눗셈환 위의 행렬환 유한 개의 직곱이고 그것뿐입니다. [[uniqueness-in-artin-wedderburn|이 분해는 하나뿐]]입니다. 행렬의 크기와 나눗셈환을 환의 단순가군에서 읽을 수 있기 때문입니다. 덤으로, 왼쪽 가군으로 정한 반단순환이라는 조건이 오른쪽 가군으로 정한 것과 같다는 것도 알게 됩니다.

직곱의 인자가 하나인 경우가 [[simple-ring|단순환]]입니다. 양쪽 아이디얼이 둘뿐인 환에 극소 왼쪽 아이디얼이 하나만 있어도 행렬환이 됩니다. 인자가 여럿인 경우에는 [[ideals-and-center-of-a-semisimple-ring|아이디얼과 중심]]을 인자마다 읽습니다. 대수적으로 닫힌 체 위에서는 단순가군의 차원의 제곱을 더하면 대수의 차원이 되고, 단순가군의 종류의 수는 중심의 차원이 됩니다.

마지막 항목은 벡터공간에 작용하는 두 대수에 관한 것입니다. 반단순 대수 $A$와 교환하는 선형사상을 모두 모은 것을 $B$라 하면, [[double-centralizer-theorem-for-semisimple-subalgebras|이중 중심화 정리]]에 의해 $B$와 교환하는 것은 다시 $A$뿐입니다. 한 대수의 행렬의 크기가 다른 대수의 중복도로 나타납니다.

반단순환의 모양은 이것으로 다 알게 되었습니다. 그러나 정수의 환도, 위삼각행렬의 환도 반단순환이 아닙니다. 다음 단원에서는 반단순환이 되는 것을 무엇이 방해하는지 찾습니다.
