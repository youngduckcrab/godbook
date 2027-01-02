---
title: 불 대수
summary: 명제와 집합에서 본 계산 법칙을 공리로 삼아 불 대수를 정하고, 법칙과 순서와 쌍대 원리를 이끌어 낸 뒤, 유한 불 대수가 모두 어떤 집합의 부분집합 전체와 같은 모양임을 증명한다.
concepts:
  - boolean-algebra
  - boolean-algebra-examples
  - duality-in-boolean-algebras
  - laws-of-boolean-algebra
  - order-of-a-boolean-algebra
  - boolean-algebra-isomorphism
  - atom-of-a-boolean-algebra
  - structure-of-finite-boolean-algebras
---

명제의 "또는, 그리고, 아니다"와 집합의 합집합, 교집합, 여집합은 같은 법칙을 따릅니다. 드 모르간 법칙을 두 번 증명해 본 사람이라면 한 번에 할 수 없는지 궁금했을 것입니다. 이 단원은 그 공통된 법칙 다섯 쌍만 공리로 삼아 [[boolean-algebra|불 대수]]를 정합니다. 원소가 무엇인지는 묻지 않으므로, 한 번 증명한 것은 명제에도 집합에도 0과 1의 열에도 통합니다.

[[boolean-algebra-examples|불 대수의 예]]에서는 집합의 부분집합, 0과 1로 된 열, 30의 약수를 나란히 놓습니다. 셋은 뒤에서도 계속 나오니 손으로 계산해 두면 좋습니다. 공리는 모두 쌍으로 되어 있습니다. [[duality-in-boolean-algebras|쌍대 원리]]는 두 연산과 0, 1을 맞바꾸어도 모든 것이 그대로라는 사실이고, 덕분에 [[laws-of-boolean-algebra|불 대수의 법칙]]은 쌍의 한쪽만 계산하면 됩니다.

이어서 연산만으로 [[order-of-a-boolean-algebra|순서]]를 정합니다. 그러면 두 연산은 두 원소의 상한과 하한이 되고, 원소가 여럿일 때의 분배법칙과 드 모르간 법칙도 얻습니다. 순서가 있으면 0 바로 위의 원소, 곧 [[atom-of-a-boolean-algebra|원자]]를 말할 수 있습니다. 원자는 집합의 점처럼 행동합니다.

마지막 [[structure-of-finite-boolean-algebras|구조 정리]]가 이 단원의 목적지입니다. 유한 불 대수는 원자들의 집합의 멱집합과 [[boolean-algebra-isomorphism|동형]]이고, 그래서 원소의 개수는 2의 거듭제곱이며 그 개수만으로 모양이 정해집니다. 유한하다는 가정이 왜 필요한지도 반례로 확인합니다.
