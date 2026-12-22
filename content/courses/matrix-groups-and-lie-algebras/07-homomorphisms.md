---
title: 준동형과 리 대수
summary: 행렬군의 연속 준동형, 그것이 주는 리 대수 준동형, 핵과 유일성과 전사, 𝔰𝔲(2) 와 𝔰𝔬(3) 의 동형, 행렬군의 딸림 표현과 그 미분, 원에서 원으로의 연속 준동형.
concepts:
  - continuous-homomorphism-of-matrix-groups
  - derivative-of-a-continuous-homomorphism
  - kernel-and-uniqueness-of-homomorphisms
  - su2-and-so3-lie-algebras
  - adjoint-representation
  - adjoint-representation-of-lie-algebra
  - homomorphisms-from-the-circle
---

앞 단원은 닫힌 행렬군마다 리 대수를 하나씩 짝지었습니다. 이 단원은 군 사이의 함수에도 같은 일을 합니다. 연속인 군 준동형 하나에서 리 대수 사이의 선형사상 하나를 얻고, 그 선형사상이 원래의 준동형을 얼마나 정하는지 봅니다. 선형사상은 기저에서의 값만 알면 되므로, 군에 관한 물음이 유한 번의 계산으로 바뀝니다.

[[continuous-homomorphism-of-matrix-groups]]은 이 단원에서 다루는 함수를 정합니다. 군 준동형이면서 연속인 함수이고, 역함수까지 연속이면 행렬군의 동형사상이라 합니다. 단위행렬에서만 연속이면 충분하다는 것과, 정의역이 콤팩트할 때 상과 역함수가 잘 행동한다는 것을 함께 적었습니다. 정의역이 콤팩트하지 않으면 상이 닫힌 행렬군이 아닐 수 있다는 예도 있습니다.

[[derivative-of-a-continuous-homomorphism]]이 이 단원의 중심입니다. 준동형 $\varphi$에 $\exp(tX)$를 넣으면 다시 한 매개변수 부분군이 되고, 그 속도를 $\operatorname{Lie}(\varphi)X$라 합니다. 미분가능하다고 가정하지 않아도 되는 까닭은 5단원의 [[one-parameter-subgroup]]에 있습니다. $\operatorname{Lie}(\varphi)$가 덧셈을 지키는 데에는 [[lie-product-formula]]을, 리 괄호를 지키는 데에는 켤레의 식을 씁니다. 군이 복소 행렬로 되어 있어도 $\operatorname{Lie}(\varphi)$는 실수 위에서만 선형이라는 점에 주의하세요.

[[kernel-and-uniqueness-of-homomorphisms|준동형의 핵과 유일성]]은 $\operatorname{Lie}(\varphi)$를 보고 $\varphi$에 대해 말할 수 있는 것을 모읍니다. 정의역이 연결이면 $\operatorname{Lie}(\varphi)$가 $\varphi$를 정하고, 도착하는 군이 연결이고 $\operatorname{Lie}(\varphi)$가 전사이면 $\varphi$도 전사입니다. 어느 군이 연결이어야 하는지가 진술마다 다르므로 읽을 때 확인하세요.

[[su2-and-so3-lie-algebras|두 리 대수 𝔰𝔲(2) 와 𝔰𝔬(3) 을 비교하는 항목]]은 3단원에서 만난 두 겹 준동형을 이 눈으로 다시 봅니다. $\operatorname{SU}(2)$와 $\operatorname{SO}(3)$의 리 대수는 둘 다 외적을 괄호로 한 $\mathbb{R}^3$과 동형이지만, 두 군은 동형이 아닙니다. 리 대수가 단위행렬 근처만 본다는 것을 보여 주는 예입니다.

다음 두 항목은 군마다 저절로 따라오는 준동형을 다룹니다. [[adjoint-representation]]은 군의 원소가 켤레로 리 대수에 하는 일이고, [[adjoint-representation-of-lie-algebra]]은 그것을 미분하면 6단원의 $\operatorname{ad}$, 곧 리 괄호가 나온다는 것입니다. 이름이 비슷하지만 $\operatorname{Ad}$는 군에서, $\operatorname{ad}$는 리 대수에서 정의된 함수입니다. 연결인 행렬군이 아벨군인지, 중심의 리 대수가 무엇인지를 리 괄호만으로 알 수 있습니다.

끝으로 [[homomorphisms-from-the-circle]]은 원에서 원으로 가는 연속 준동형을 모두 찾습니다. 정수 거듭제곱뿐이므로, 리 대수 사이의 준동형 가운데에는 군의 준동형에서 오지 않는 것이 있습니다. 어떤 군에서 언제나 군의 준동형이 있는지를 말하는 정리에는 단일연결이라는 조건이 나오는데, 이 강의는 그 정리를 다루지 않습니다.
