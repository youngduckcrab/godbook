---
title: 전압, 전류, 유효저항
summary: 두 집합 사이에 전위차 1 을 걸었을 때 흐르는 전류의 합으로 유효 전도도와 유효저항을 정의하고, 이것이 출발점으로 돌아오기 전에 벗어날 확률과 방문 횟수의 기댓값을 나타낸다는 것을 증명한다. 점을 하나씩 지워 회로망을 줄이는 방법에서 직렬과 병렬, 별–삼각형 변환을 얻고 정육면체와 사다리의 유효저항을 구한다.
concepts:
  - greens-identity-on-a-network
  - effective-conductance
  - escape-probability-and-effective-conductance
  - voltage-and-expected-visits
  - eliminating-a-vertex-of-a-network
  - series-and-parallel-laws
  - star-triangle-transformation
  - effective-resistance-examples
---

첫 단원에서는 가장자리의 값을 정하면 안쪽에서 조화인 함수가 꼭 하나 있다는 것을 보았습니다. 이 단원은 그 함수를 전압으로 읽고, 전압이 흘려보내는 전류의 양으로 두 집합이 얼마나 잘 이어져 있는지를 수 하나로 잽니다. 넷째 항목은 마르코프 연쇄 강의의 [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]을 씁니다.

[[greens-identity-on-a-network|회로망의 부분합 공식]]은 계산의 도구입니다. 이웃한 두 점 사이의 차를 곱해 더한 것을 점마다 나가는 양의 합으로 바꿉니다. 점마다 나가는 전류를 모두 더하면 유한한 회로망에서 $0$이라는 것도 여기서 나옵니다.

[[effective-conductance|유효 전도도와 유효저항]]은 이 강의의 중심이 되는 정의입니다. 한 집합에서 $1$, 다른 집합에서 $0$인 전압을 걸었을 때 흐르는 전류의 합이 유효 전도도이고 그 역수가 유효저항입니다. 방향을 바꾸거나 점의 이름을 바꾸거나 고리를 더해도 값이 같다는 것을 확인합니다.

[[escape-probability-and-effective-conductance|벗어날 확률과 유효 전도도]]는 걷기와 전기를 잇는 정리입니다. 출발점으로 돌아오기 전에 상대 집합에 닿을 확률의 극한은 유효 전도도를 출발점의 전도도의 합으로 나눈 것입니다.

[[voltage-and-expected-visits|방문 횟수와 전압, 건넌 횟수와 전류]]는 전압과 전류를 걷기에서 직접 셀 수 있는 것으로 바꿉니다. 정해진 집합을 벗어나기 전에 점을 방문하는 횟수의 기댓값을 그 점의 전도도의 합으로 나누면 전압이 되고, 이웃한 두 점을 건넌 횟수의 차의 기댓값은 전류로 수렴합니다.

[[eliminating-a-vertex-of-a-network|꼭짓점 하나 지우기]]는 회로망을 줄이는 방법입니다. 점 하나를 지우고 그 점을 거쳐 가던 몫만큼 남은 점들 사이의 전도도를 늘리면, 남은 점들 사이의 유효 전도도가 그대로입니다. 걷기로 보면 지운 점에 머무는 시간을 건너뛴 것입니다.

[[series-and-parallel-laws|직렬과 병렬]]은 두 회로망을 붙일 때의 법칙입니다. 나란히 붙이면 전도도가 더해지고, 한 점에서 이어 붙이면 저항이 더해집니다. 한 점에 매달린 부분은 유효저항에 영향을 주지 않습니다.

[[star-triangle-transformation|별–삼각형 변환]]은 이웃이 셋인 점을 지우는 경우를 공식으로 적은 것이고, 이 경우에는 거꾸로 삼각형을 별로 되돌릴 수도 있습니다.

[[effective-resistance-examples|유효저항의 계산 예]]에서는 이 방법들로 한 줄, 둘러선 점들, 모두가 이웃인 회로망, 정육면체, 다리, 사다리의 유효저항을 구합니다. 길게 이은 사다리의 저항은 $0$이 아니라 $\sqrt{3} - 1$로 다가갑니다.
