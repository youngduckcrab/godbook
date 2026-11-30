---
title: 체 위의 행렬과 선형사상
summary: 성분이 단위원을 갖는 가환환의 원소인 행렬과 그 곱과 전치를 정의하고, 체 위에서 선형사상의 공간과 행렬이 정하는 사상, 부분공간의 합과 교집합, 차원 정리, 가역행렬, 기저에 관한 행렬과 닮음, 고윳값과 대각화, 불변 부분공간을 다룬다.
concepts:
  - matrix-over-a-ring
  - matrix-product-over-a-ring
  - matrices-and-linear-maps-over-a-field
  - subspace-sum-over-a-field
  - rank-nullity-over-a-field
  - invertible-matrix-over-a-field
  - matrix-in-bases-over-a-field
  - eigenvalue-over-a-field
  - invariant-subspace-over-a-field
---

강의 "다항식환과 체"의 4단원은 스칼라가 아무 체 $F$의 원소인 [[vector-space-over-a-field|체 위의 벡터공간]]을 세우고 생성, 기저, 차원, 선형사상과 핵을 $F$ 위에서 다시 증명했습니다. 그 단원은 체 위의 행렬을 정의하지 않았습니다. 이 단원은 복소 행렬을 다루기 위한 도구를 그 위에 쌓습니다. 행렬과 그 연산은 체보다 넓은 단위원을 갖는 가환환 위에서 정의합니다. 성분이 다항식인 행렬처럼 성분이 체의 원소가 아닌 행렬도 같은 정의로 다루려는 것입니다.

[[matrix-over-a-ring|환 위의 행렬]]은 행렬과 그 덧셈과 스칼라배, 열과 행, 단위행렬을 정의하고, 성분을 함수로 옮긴 행렬을 정합니다. 실행렬을 복소 행렬로 옮기는 $\iota(A)$와 복소 행렬의 켤레 $\overline{M}$이 그 예입니다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]는 곱과 전치를 성분의 합으로 정의하고 결합법칙과 분배법칙, 곱의 전치, 그리고 환 준동형으로 성분을 옮겨도 곱이 맞물린다는 것을 증명합니다. 두 항목 모두 실수의 경우 선형대수 강의의 것과 같다는 것을 번호로 둡니다.

[[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]부터는 체 위에서 일합니다. 선형사상 전체가 벡터공간이고, $F^n$에서 $F^m$으로의 선형사상이 꼭 하나의 행렬로 주어지며, 합성이 행렬의 곱에 대응한다는 것입니다. [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]은 두 부분공간의 합을 정의하고, 교집합이 영벡터뿐인 두 부분공간의 기저를 이어 붙이면 합의 기저가 된다는 것을 보입니다.

뒤의 다섯 항목은 선형대수 강의들에서 실수 위에 세운 것을 체 위에서 다시 세웁니다. [[rank-nullity-over-a-field|체 위의 차원 정리]]는 핵의 차원과 상의 차원을 더하면 정의역의 차원이 된다는 것이고, [[invertible-matrix-over-a-field|체 위의 가역행렬]]은 역행렬과 그 판정을 다룹니다. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]은 아무 기저에 관한 선형사상의 행렬과 기저를 바꿀 때의 공식을 주고, 행렬이 위삼각이 되는 기저를 판정합니다. [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]는 고윳값과 고유벡터, 대각화를 정의하고, [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]은 선형사상을 그것이 밖으로 내보내지 않는 부분공간 위의 사상으로 제한합니다. 증명은 체의 계산 법칙과 차원으로 하고, 행 소거와 피벗은 쓰지 않습니다.
