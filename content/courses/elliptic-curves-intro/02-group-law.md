---
title: 점의 덧셈과 군 구조
summary: 타원곡선의 두 점을 지나는 직선이나 한 점에서의 접선이 곡선과 다시 만나는 점의 부호를 바꾸어 두 점의 합을 정한다. 이 덧셈으로 점의 집합이 아벨군이 된다는 것을, 결합법칙까지 좌표의 식만으로 증명하고, 유리수체와 원소가 7개인 체 위에서 점의 정수배를 계산한다.
concepts:
  - slope-of-chord-or-tangent
  - addition-on-elliptic-curve
  - three-points-on-a-line-sum-to-zero
  - cancellation-for-elliptic-curve-addition
  - slope-identity-on-elliptic-curve
  - sum-of-three-points-on-elliptic-curve
  - group-law-on-elliptic-curve
  - group-law-examples
---

1단원에서 타원곡선의 점의 집합 $E_{a,b}(F)$를 만들었습니다. 이 단원은 그 집합에 덧셈을 정하고 아벨군이 됨을 증명합니다. 군은 추상대수의 [[group|군]]이고, 정수배와 위수에는 [[power-in-a-group|군의 거듭제곱]]과 [[order-of-an-element|원소의 위수]]를 덧셈 표기로 씁니다. 좌표로 하는 증명에 쓰는 도구는 주로 1단원의 [[line-and-elliptic-curve|직선과 타원곡선이 만나는 점]]과 [[formal-derivative|형식적 도함수]]입니다.

[[slope-of-chord-or-tangent|현과 접선의 기울기와 셋째 점]]은 두 점에 기울기 하나를 정합니다. 두 점이 다르면 두 점을 지나는 직선의 것이고, 같으면 접선의 것입니다. 그 직선이 곡선과 만나는 셋째 점의 좌표도 적습니다. [[addition-on-elliptic-curve|타원곡선의 덧셈]]은 셋째 점의 부호를 바꾼 것을 합으로 정합니다. 교환법칙과 항등원, 역원은 정의에서 바로 나오지만 결합법칙은 그렇지 않습니다. 그래서 결합법칙을 증명할 때까지는 세 점의 합에 괄호를 씁니다.

[[three-points-on-a-line-sum-to-zero|한 직선 위의 세 점의 합]]은 덧셈의 정의를 대칭적인 말로 바꿉니다. 겹친 횟수까지 맞게 한 직선 위에 있는 세 점은 합이 $\mathbf{o}$이고, 그 역도 성립합니다. 결합법칙의 증명에는 쓰지 않으므로 먼저 군의 증명을 따라가고 돌아와 읽어도 됩니다.

이어지는 네 항목이 결합법칙의 증명입니다. [[cancellation-for-elliptic-curve-addition|타원곡선의 덧셈의 소거]]는 더한 점을 빼면 돌아온다는 것을 결합법칙 없이 보입니다. [[slope-identity-on-elliptic-curve|두 기울기의 등식]]은 세 점을 차례로 더할 때 나오는 둘째 기울기를 처음 세 점의 기울기로 바꾸어 적고, [[sum-of-three-points-on-elliptic-curve|세 점의 합의 공식]]은 그것으로 $(P_1 + P_2) + P_3$의 좌표를 적습니다. 이 공식은 $P_1$과 $P_3$을 바꾸어도 그대로입니다. [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]에서 공식을 쓸 수 있는 경우와 없는 경우를 모두 모아 결합법칙을 끝냅니다. 공식을 쓸 수 없는 경우는 소거와 교환법칙, 합의 부호로 처리합니다.

[[group-law-examples|타원곡선의 덧셈의 예]]에서는 실제로 더해 봅니다. $y^2 = x^3 + 1$의 점 $(2, 3)$은 여섯 번 더하면 $\mathbf{o}$로 돌아오고, $y^2 = x^3 - 2$의 점 $(3, 5)$는 세 배만 해도 분모가 $5000211$인 좌표가 나옵니다. 결합법칙의 증명이 길게 느껴지면 이 항목의 (3)과 (4)를 먼저 보고 덧셈에 익숙해진 뒤 돌아가도 좋습니다.
