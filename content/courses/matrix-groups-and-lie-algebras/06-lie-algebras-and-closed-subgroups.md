---
title: 리 대수와 닫힌 부분군 정리
summary: 두 행렬의 곱의 순서를 바꾸었을 때의 차를 연산으로 삼은 리 대수, 닫힌 행렬군의 리 대수와 그 예, 닫힌 부분군 정리, 행렬군의 차원, 단위행렬의 경로 성분, 행렬 지수가 전사인 군과 아닌 군.
concepts:
  - lie-algebra
  - lie-algebra-of-a-matrix-group
  - lie-algebras-of-classical-groups
  - lie-algebra-examples
  - small-directions-lemma
  - closed-subgroup-theorem
  - dimension-of-a-matrix-group
  - identity-component-and-exponentials
  - exponential-map-surjectivity
---

행렬의 곱셈에서는 곱하는 순서가 중요합니다. $AB$와 $BA$의 차 $AB - BA$는 두 행렬이 얼마나 교환하지 않는지를 같은 크기의 행렬 하나로 나타냅니다. 이 연산은 결합법칙을 만족하지 않을 수 있지만, 언제나 야코비 항등식이라는 규칙을 만족합니다. 이 단원은 닫힌 행렬군마다 이런 연산을 가진 벡터공간 하나를 짝짓고, 그 벡터공간이 단위행렬 근처에서 군을 얼마나 정하는지 봅니다. 앞 단원의 [[one-parameter-subgroup]]과 [[local-matrix-logarithm]]를 계속 씁니다.

[[lie-algebra]]는 이 규칙만 남긴 정의입니다. 벡터공간에 쌍선형이고 $[x, x] = 0$이며 야코비 항등식을 만족하는 연산이 있으면 리 대수라 합니다. 행렬 전체뿐 아니라 대각합이 $0$인 행렬 전체, 외적을 연산으로 한 $\mathbb{R}^3$도 리 대수입니다. 읽을 때는 두 가지를 눈여겨보세요. 하나는 "아이디얼"이라는 말이 환에서와 다른 연산으로 정의된다는 것이고, 다른 하나는 복소수 위의 리 대수를 실수 위의 리 대수로도 볼 수 있다는 것입니다.

[[lie-algebra-of-a-matrix-group]]는 $\exp(tX)$가 모든 실수 $t$에서 군에 드는 행렬 $X$를 모은 것입니다. 정의에는 덧셈도 괄호도 나오지 않는데 결과는 실벡터공간이고 리 괄호에 닫혀 있습니다. 덧셈에 닫혀 있다는 데에 [[lie-product-formula]]이 쓰입니다. 복소 행렬의 군에서도 리 대수는 실수 위의 벡터공간일 뿐이라는 점에 주의하세요. [[lie-algebras-of-classical-groups]]는 직교군, 유니터리 군, 특수선형군의 리 대수와 그 차원을 구하고, [[lie-algebra-examples]]는 하이젠베르크 군과 유클리드 군을 더합니다. 3단원의 회전 $\operatorname{Rot}(u, \theta)$가 외적의 행렬의 지수라는 것도 여기서 확인합니다.

그다음 두 항목이 이 단원의 중심입니다. [[small-directions-lemma]]는 리 대수와 직교하는 방향으로는 단위행렬에 가까운 군의 원소가 없다는 보조정리이고, 닫혀 있다는 가정과 단위구면의 콤팩트성이 여기서 쓰입니다. [[closed-subgroup-theorem]]는 이것으로 단위행렬 근처의 원소가 모두 리 대수의 작은 원소의 지수임을 보입니다. 다른 책은 이 정리를 "리 군의 닫힌 부분군은 부분다양체이다"로 적기도 합니다. 이 강의는 다양체를 정의하지 않으므로, 행렬 지수가 두 근방 사이의 위상동형사상이라는 꼴로 말합니다. 좌표를 바꾸는 함수의 매끄러움은 다루지 않습니다.

나머지 세 항목은 이 정리를 쓰는 곳입니다. [[dimension-of-a-matrix-group]]은 군의 차원을 리 대수의 차원으로 정하고, 차원이 $0$이라는 것과 이산이라는 것이 같은 말임을 보입니다. [[identity-component-and-exponentials]]은 연결인 닫힌 행렬군의 원소가 지수 유한 개의 곱이고, 그런 군은 리 대수로 정해진다는 것입니다. [[exponential-map-surjectivity]]은 지수 하나로 충분한 군과 그렇지 않은 군을 나눕니다. $n \ge 4$인 $\operatorname{SO}(n)$에서 지수가 전사인지는 이 강의는 다루지 않습니다.
