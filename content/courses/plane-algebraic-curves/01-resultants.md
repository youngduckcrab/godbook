---
title: 종결식
summary: 두 다항식에 공통인수가 있는지를 계수만으로 알아보는 종결식을 정의하고, 나머지로 만든 행렬식과 근의 곱으로 바꾸어 쓰는 법을 배운다. 다항식의 판별식을 얻고, 연립방정식에서 변수 하나를 없애는 데 쓴다.
concepts:
  - sylvester-matrix-and-resultant
  - resultant-as-determinant-of-multiplication
  - resultant-and-roots
  - resultant-and-common-factors
  - discriminant-of-a-polynomial
  - elimination-by-resultants
  - resultant-examples
---

두 곡선이 만나는 점을 구하려면 연립방정식을 풀어야 하고, 그 첫걸음은 변수 하나를 없애는 일입니다. 이 단원은 두 다항식의 계수로 만든 행렬식 하나로 그 일을 합니다. 계수가 수일 때뿐 아니라 다른 변수의 다항식일 때도 쓸 것이므로, 행렬식의 정의는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]에서 가져옵니다.

[[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]은 두 다항식의 계수를 한 칸씩 밀어 적은 정사각행렬과 그 행렬식입니다. 행렬의 크기는 실제 차수가 아니라 미리 정한 형식적 차수 $m$, $n$으로 정합니다. 계수에 값을 넣다 보면 차수가 떨어질 수 있는데, 그때도 식이 그대로 성립하게 하려는 것입니다. 그 대신 $\mathfrak{R}_{m,n}$의 아래첨자를 빼놓을 수 없습니다.

정의대로 계산하면 행렬이 큽니다. [[resultant-as-determinant-of-multiplication|종결식은 곱하기 사상의 행렬식이다]]는 한쪽이 모닉일 때 나머지만 적은 $m \times m$ 행렬로 줄여 줍니다. 손으로 계산할 때 가장 자주 쓰는 방법이고, 체 위에서는 몫환에서 $g$를 곱하는 선형사상의 행렬식이라는 뜻도 줍니다. [[resultant-and-roots|근으로 쓴 종결식]]은 $f$의 근을 $g$에 넣어 모두 곱한 값이 종결식임을 보입니다. 종결식이 곱을 곱으로 바꾼다는 공식이 여기서 나옵니다.

[[resultant-and-common-factors|종결식과 공통인수]]가 이 단원의 중심입니다. 종결식은 언제나 $uf + vg$ 꼴로 쓸 수 있고, 그것이 $0$이라는 것은 공통인수가 있다는 것과 거의 같습니다. "거의"라고 한 것은 두 다항식의 형식적 차수의 계수가 함께 $0$인 경우 때문이고, 정리는 이 경우를 따로 적습니다. $g$ 자리에 $f$의 형식적 도함수를 넣으면 [[discriminant-of-a-polynomial|다항식의 판별식]]이 됩니다. 이차식의 $b^2 - 4c$와 [[discriminant-of-a-cubic|삼차식의 판별식]]이 모두 이것의 경우이고, 중근이 있는지를 근을 구하지 않고 알려 줍니다.

마지막 두 항목은 변수가 여럿인 경우입니다. [[elimination-by-resultants|종결식으로 변수 줄이기]]는 공통 영점의 앞 좌표가 종결식의 영점이라는 것과, 거꾸로 언제 공통 영점으로 이어지는지를 말합니다. 동차다항식의 종결식이 $mn$차 동차다항식이라는 것도 여기 있습니다. [[resultant-examples|종결식 계산의 예]]에서는 두 원, 쌍곡선과 원, 근의 합, 매개곡선의 네 문제를 풀어 봅니다. 두 원의 교점을 구할 때 종결식의 인수가 두 번 나오는 까닭과 접할 때 두 번 나오는 까닭이 다르다는 것을 눈여겨보세요.
