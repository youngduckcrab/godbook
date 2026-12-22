---
title: sl₂(ℂ), SU(2), SO(3)의 기약 표현
summary: 리 대수의 원소를 선형사상으로 옮기는 표현. 대각합이 0인 2 × 2 복소 행렬의 리 대수의 기약 표현을 모두 찾고, 그것으로 SU(2)와 SO(3)의 기약 연속 표현을 모두 찾는다.
concepts:
  - representation-of-a-lie-algebra
  - sl2-weight-vectors
  - irreducible-representations-of-sl2
  - continuous-representation-and-lie-algebra
  - irreducible-representations-of-su2
  - irreducible-representations-of-so3
---

[[representation-of-a-lie-algebra|리 대수의 표현]]은 리 대수의 원소마다 복소 벡터공간 위의 선형사상을 하나씩 대응시키되 괄호를 지키는 것입니다. 유한군의 표현과 낱말은 같지만 정의가 다릅니다. 군의 표현은 곱을 합성으로 옮기고 값이 모두 가역인데, 리 대수의 표현은 선형이고 괄호를 두 합성의 차로 옮깁니다. 불변 부분공간, 기약 표현, 동형은 두 쪽에서 같은 모양의 조건으로 정의됩니다.

대각합이 $0$인 $2 \times 2$ 복소 행렬의 리 대수 $\mathfrak{sl}_2(\mathbb{C})$에서는 표현 하나가 관계식 세 개를 만족하는 선형사상 세 개와 같습니다. [[sl2-weight-vectors|H의 고유벡터에 관한 보조정리]]는 그 가운데 하나의 고유벡터를 나머지 둘이 어떻게 옮기는지 계산합니다. 옮긴 벡터가 영벡터가 아니면, 하나는 고윳값을 $2$만큼 올리고 다른 하나는 $2$만큼 내립니다.

이 계산만으로 [[irreducible-representations-of-sl2|기약 표현]]이 모두 정해집니다. 자연수 $n$마다 $n$차원 기약 표현이 동형을 무시하면 정확히 하나씩 있고, 그 식도 적을 수 있습니다. 차원이 $1$, $2$, $3$인 것은 차례로 자명한 표현, 표준 표현, 딸림 표현입니다.

여기서 군으로 돌아갑니다. 행렬군의 [[continuous-representation-and-lie-algebra|연속 표현]]은 가역인 복소 행렬의 군으로 가는 연속 준동형이고, 미분하면 리 대수의 표현이 됩니다. 군이 연결이면 불변 부분공간과 기약과 동형을 리 대수의 표현에서 판정할 수 있습니다. $\operatorname{SU}(n)$의 리 대수는 실수 위의 것이지만, 그 표현은 대각합이 $0$인 복소 행렬의 리 대수의 표현으로 하나로 넓혀집니다. 그래서 앞에서 찾은 $\mathfrak{sl}_2(\mathbb{C})$의 목록을 $\operatorname{SU}(2)$에 쓸 수 있습니다.

[[irreducible-representations-of-su2|SU(2)의 기약 연속 표현]]은 두 복소 변수의 $m$차 동차 다항함수의 공간 위에 직접 만듭니다. $m = 0, 1, 2, \dots$에 대한 이 표현들의 차원은 $1, 2, 3, \dots$이고, 기약 연속 표현은 동형을 무시하면 이것이 전부입니다.

[[irreducible-representations-of-so3|SO(3)의 기약 연속 표현]]은 그 가운데 $-I_2$를 단위행렬로 보내는 것, 곧 $m$이 짝수인 것에서 나옵니다. 그래서 차원은 홀수뿐입니다. 3차원인 것은 공간의 회전을 복소 행렬로 본 것입니다. $\operatorname{SU}(2)$와 $\operatorname{SO}(3)$은 리 대수가 동형인데도 기약 연속 표현의 목록이 다르고, 그 차이는 두 겹 준동형의 핵 $\{I_2, -I_2\}$에서 생깁니다.

이 강의는 모든 표현이 기약 표현의 직합으로 쪼개진다는 정리와 표현의 텐서곱을 다루지 않습니다. 연속 표현의 지표와 행렬군 위의 적분(하르 측도)도 다루지 않습니다.
