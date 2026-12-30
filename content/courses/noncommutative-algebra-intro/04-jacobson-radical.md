---
title: 제이컵슨 근기
summary: 원소의 조건으로 제이컵슨 근기를 정의하고 양쪽 아이디얼이라는 것과 좌우 대칭을 증명한다. 극소 조건을 갖는 환에서 근기가 멱영이고 근기로 나눈 몫환이 반단순환임을 보인 뒤, 유한차원 대수의 근기와 대각합으로 반단순인지 판정하는 방법을 다룬다.
concepts:
  - jacobson-radical
  - radical-of-quotients-and-matrix-rings
  - radical-and-simple-modules
  - rings-with-the-minimal-condition
  - left-finite-length-rings
  - radical-of-a-finite-dimensional-algebra
  - trace-form-criterion
  - jacobson-radical-examples
---

반단순환이 되는 것을 무엇이 방해할까요? 위삼각행렬의 환에는 대각성분이 모두 $0$인 행렬들이 있습니다. 이들은 몇 번 곱하면 $0$이 되고, 어느 단순가군에나 $0$으로 작용합니다. 단순가군만 보아서는 있는지도 알 수 없는 원소들입니다. 이 단원에서는 이런 원소를 모읍니다.

그 모임이 [[jacobson-radical|제이컵슨 근기]]입니다. 모든 $r$에서 $1 - rx$가 왼쪽 역원을 갖는 원소 $x$를 모은 것이고, 오른쪽에서 정해도 같은 집합이 나옵니다. [[radical-of-quotients-and-matrix-rings|몫환과 직곱과 행렬환]]에서는 근기를 바로 읽을 수 있습니다. 근기로 나눈 환에는 근기가 더 남지 않습니다. [[radical-and-simple-modules|단순가군과의 관계]]에서는 근기의 원소가 모든 단순가군에 $0$으로 작용한다는 것과, 유한생성 가군에서 근기를 곱한 부분은 생성원을 고를 때 무시해도 된다는 나카야마 보조정리를 증명합니다.

근기가 $\{0\}$이라고 언제나 반단순환인 것은 아닙니다. 정수의 환이 그렇습니다. 그러나 [[rings-with-the-minimal-condition|극소 조건]]을 갖는 환에서는 근기가 유일한 장애물입니다. 이런 환에서 근기는 멱영이고, 근기로 나누면 반단순환이 됩니다. [[left-finite-length-rings|왼쪽 유한 길이인 환]]에서는 한 걸음 더 나아가 유한생성 가군이 반단순인지를 근기로 판정하고, 몫환의 멱등원을 원래 환으로 들어올립니다.

[[radical-of-a-finite-dimensional-algebra|유한차원 대수]]는 이 모든 조건을 저절로 만족하고, 그 근기는 가장 큰 멱영 아이디얼입니다. 반단순인지 확인하는 셈도 하나 얻습니다. 기저의 원소들을 둘씩 곱해 [[trace-form-criterion|대각합]]을 구하고 그것으로 만든 행렬식이 $0$이 아니면 반단순 대수입니다. 마지막 항목은 위삼각행렬, 다항식환의 몫, 법 $n$의 정수에서 구한 [[jacobson-radical-examples|근기의 예]]입니다.
