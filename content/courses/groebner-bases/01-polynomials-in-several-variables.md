---
title: 여러 변수의 다항식환
summary: 지수 벡터 위의 함수로 부정원 n 개의 다항식환을 정의하고, 대입 준동형, 부정원 하나를 떼어 내는 동형, 정역·유일 인수분해 정역·뇌터 환이라는 성질이 물려받아지는 것, 전체 차수와 동차 부분을 다룬다. 무한 정역 위에서 값이 모두 같은 두 다항식이 같다는 것을 증명한다.
concepts:
  - exponent-vectors
  - polynomial-ring-in-several-variables
  - substitution-in-several-variables
  - separating-one-indeterminate
  - properties-of-polynomial-rings-in-several-variables
  - total-degree-and-homogeneous-polynomials
  - polynomials-vanishing-everywhere-in-several-variables
---

다항식환과 체 강의 2단원 "다항식환"에서 부정원이 하나인 다항식환 $R[X]$를 계수의 열로 정의했습니다. 환론 2 강의는 그 위에 다시 다항식환을 만든 $D[X][Y]$까지 다뤘습니다. 이 단원은 부정원이 $n$개인 다항식환을 한 번에 정의합니다. 다항식환과 체 강의의 [[evaluation-homomorphism|대입 준동형]]과 [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]], 환론 2 강의의 [[polynomial-ring-over-ufd-is-ufd|UFD 위의 다항식환은 UFD 이다]]와 [[hilbert-basis-theorem|힐베르트 기저 정리]]를 먼저 읽는다고 가정합니다. 이 단원의 계수환은 모두 단위원 $1 \ne 0$을 갖는 가환환입니다.

$X^2YZ^3$ 같은 단항식은 지수를 차례로 적은 $(2, 1, 3)$으로 정해집니다. [[exponent-vectors|지수 벡터]]는 이런 $0$ 이상인 정수의 열입니다. 단항식을 곱하는 것은 지수 벡터를 더하는 것이고, 나누어떨어지는 것은 성분마다 비교하는 순서입니다. 성분의 합인 전체 차수, 성분별 최댓값, 전체 차수가 정해진 수 이하인 것이 유한 개라는 사실도 여기서 정리합니다.

[[polynomial-ring-in-several-variables|여러 변수의 다항식환]] $R[X_1, \dots, X_n]$의 원소는 지수 벡터마다 계수를 하나씩 정한 함수 가운데 $0$이 아닌 계수가 유한 개인 것입니다. $0$이 아닌 계수가 있는 자리의 집합을 받침이라 합니다. 합과 곱의 받침이 어디에 들어가는지, 단항식이 다항식을 나누는 조건이 무엇인지를 받침의 말로 적어 둡니다.

[[substitution-in-several-variables|여러 변수의 대입 준동형]]은 부정원에 값을 넣는 일이 덧셈과 곱셈을 지킨다는 것입니다. 상수와 부정원을 어디로 보내는지가 준동형을 정한다는 성질이 뒤의 증명에서 자주 쓰입니다. 다항식에 다른 다항식을 넣는 것도 여기서 정합니다.

[[separating-one-indeterminate|부정원 하나 떼어 내기]]는 $R[X_1, \dots, X_n]$이 $R[X_1, \dots, X_{n-1}]$ 위의 한 변수 다항식환과 동형이라는 정리입니다. 두 환은 같은 집합이 아니므로 계수를 옮기는 동형사상을 적습니다. 부정원이 하나, 둘일 때 앞 강의들의 환과 어떻게 이어지는지, 마지막 부정원만 남기고 값을 넣은 한 변수 다항식 $f(a, \cdot)$, 한 부정원에 대한 차수와 모닉도 이 항목에 있습니다.

[[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]은 떼어 내기를 거듭 써서, 계수환이 정역, 유일 인수분해 정역, 뇌터 환이면 다항식환도 그렇다는 것을 보입니다. 주 아이디얼 정역이라는 성질은 물려받지 못합니다. 체 위에서도 부정원이 둘 이상이면 생성원 하나로 적을 수 없는 아이디얼이 있습니다.

[[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]은 다항식을 전체 차수가 같은 항끼리 묶습니다. 정역 위에서는 곱의 전체 차수가 전체 차수의 합이고, 이것은 가장 높은 동차 부분끼리의 곱이 $0$이 아니라는 데서 나옵니다.

[[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]은 다항식과 그것이 정하는 함수를 비교합니다. 무한 정역 위에서는 모든 점에서 $0$인 다항식이 $0$뿐이지만, 유한한 환 위에서는 그렇지 않습니다. 차수를 알면 부정원마다 차수보다 많은 값을 준비해 그 조합만 확인해도 됩니다.
