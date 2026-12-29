---
title: 아이디얼과 몫
summary: 리 대수의 아이디얼을 더하고 겹치고 괄호로 묶는 법, 중심과 중심화·정규화 부분 리 대수를 정리하고, 몫 리 대수와 준동형 정리, 직합, 미분을 차례로 만든 뒤, 더 나눌 수 없는 단순 리 대수를 정의한다.
concepts:
  - ideals-and-centralizers-in-a-lie-algebra
  - quotient-lie-algebra
  - homomorphism-theorems-for-lie-algebras
  - direct-sum-of-lie-algebras
  - derivation-of-a-lie-algebra
  - simple-lie-algebra
---

강의 "행렬군과 리 대수 입문"에서 리 대수는 행렬군을 이해하는 도구였습니다. 이제 리 대수를 그 자체로 봅니다. 군을 공부할 때 정규부분군으로 나누어 몫군을 만들었듯이, 리 대수도 아이디얼로 나누어 더 작은 리 대수로 바꾸어 봅니다. 이 단원은 그 나누는 일에 필요한 도구를 한곳에 모읍니다. 기저체는 아무 체나 됩니다.

첫 항목은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산]]입니다. 두 아이디얼의 합과 교집합, 괄호 $[I, J]$가 모두 아이디얼이고, 그 가운데 $[L, L]$은 가환에서 얼마나 벗어났는지를 재는 아이디얼입니다. 같은 항목에서 중심 $Z(L)$, 중심화 부분 리 대수, 정규화 부분 리 대수도 정합니다. 계산의 핵심은 어디서나 야코비 항등식입니다. 몇 개의 원소가 생성하는 부분 리 대수의 원소를 되풀이한 괄호로 쓰는 법도 여기에 있습니다.

아이디얼이 있으면 [[quotient-lie-algebra|몫 리 대수]]를 만들 수 있고, 거꾸로 괄호가 몫에서 정해지려면 아이디얼이어야 합니다. [[homomorphism-theorems-for-lie-algebras|준동형 정리와 동형 정리]]는 군이나 가군에서 본 것과 모양이 같습니다. 벡터공간에 관한 부분은 가군의 정리에서 그대로 받고, 괄호가 보존되는지만 확인합니다. 처음 읽을 때는 $L/\operatorname{Ker} \varphi \cong \operatorname{Ran} \varphi$와, 몫의 아이디얼이 원래의 아이디얼과 짝을 이룬다는 것만 가져가도 됩니다.

[[direct-sum-of-lie-algebras|직합]]은 가장 잘 나뉜 경우입니다. 벡터공간으로 나뉜 조각이 모두 아이디얼이면 조각끼리의 괄호가 저절로 $0$이 되고, 리 대수는 조각마다 따로 이해할 수 있습니다. [[derivation-of-a-lie-algebra|미분]]은 곱의 미분법과 같은 등식을 만족하는 선형사상입니다. 원소 $x$와 괄호를 취하는 사상 $\operatorname{ad}(x)$가 그 예이고, 고윳값이 $\lambda$, $\mu$인 두 고유벡터의 괄호가 고윳값 $\lambda + \mu$ 쪽으로 간다는 규칙이 여기서 나옵니다.

마지막으로 더 나눌 아이디얼이 없는 [[simple-lie-algebra|단순 리 대수]]를 정합니다. 차원이 $2$ 이하인 리 대수를 모두 적어 보면 단순인 것이 하나도 없고, $3$차원에서 $\mathfrak{sl}_2$가 처음 나타납니다. 체에서 $1 + 1 = 0$이면 $\mathfrak{sl}_2$조차 단순이 아니라는 것도 눈여겨보세요. 기저체가 무엇인지가 중요하다는 첫 신호입니다.
