---
title: 스펙트럼 정리
summary: 자기수반작용소에 연속함수를 대입하고, 그것으로 제곱근과 극분해와 스펙트럼 족을 만든다. 순환벡터가 있는 작용소는 변수를 곱하는 작용소로 보인다.
concepts:
  - stone-weierstrass-theorem
  - continuous-functional-calculus-for-self-adjoint-operators
  - square-root-and-polar-decomposition
  - spectral-theorem-for-bounded-self-adjoint-operators
  - cyclic-vectors-and-multiplication-form
---

콤팩트 자기수반작용소는 고유벡터로 된 정규직교 기저로 대각화됩니다. 콤팩트가 아니면 고유벡터가 하나도 없을 수 있습니다. 이 단원은 그때에도 남는 대각화를 찾습니다. 출발점은 행렬을 대각화하지 않고도 할 수 있는 일, 곧 작용소에 함수를 대입하는 일입니다.

다항식은 어느 작용소에나 대입할 수 있습니다. 다항식에서 연속함수로 넘어가려면 두 가지가 필요합니다. 하나는 연속함수를 다항식으로 근사하는 것으로, [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]가 콤팩트 공간마다 그런 근사가 언제 되는지 말해 줍니다. 다른 하나는 가까운 다항식이 가까운 작용소를 준다는 것입니다. 자기수반작용소에서는 다항식을 대입한 작용소의 노름이 스펙트럼 위의 최댓값과 같아서 이것이 성립합니다. [[continuous-functional-calculus-for-self-adjoint-operators|자기수반작용소의 연속 함수 계산]]은 이 등식에서 나옵니다. 정칙함수만 대입할 수 있던 일반 바나흐 대수의 원소보다 훨씬 많은 함수를 쓸 수 있게 됩니다.

함수 계산의 첫 쓰임은 제곱근입니다. [[square-root-and-polar-decomposition|양의 작용소의 제곱근과 극분해]]는 작용소의 절댓값을 정의하고, 두 힐베르트 공간 사이의 모든 유계 작용소를 절댓값과 길이를 지키는 부분으로 나눕니다. 콤팩트 작용소에서는 이것이 특잇값 분해가 됩니다.

[[spectral-theorem-for-bounded-self-adjoint-operators|유계 자기수반작용소의 스펙트럼 정리]]는 함수 계산을 연속이 아닌 계단 모양의 함수까지 밀고 갑니다. 얻는 것은 실수마다 하나씩 정해진 직교사영이고, 작용소는 이 사영들의 차에 수를 곱한 합으로 근사됩니다. 사영이 뛰는 곳이 고윳값이고 변하는 곳이 스펙트럼입니다. [[cyclic-vectors-and-multiplication-form|순환벡터와 곱셈 꼴]]은 같은 내용을 다른 모습으로 적습니다. 벡터 하나가 공간을 채우면 작용소는 연속함수에 변수를 곱하는 것으로 보이고, 가분인 공간은 그런 조각 가산 개로 나뉩니다.
