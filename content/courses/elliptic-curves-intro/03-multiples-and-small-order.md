---
title: 배점과 위수가 작은 점
summary: 점을 두 배 하는 공식을 x좌표의 식으로 적고, 위수가 2 인 점과 3 인 점을 삼차식과 사차식의 근으로 구한다. 두 점의 합과 차의 x좌표를 함께 다루는 공식을 무한원점까지 포함하는 꼴로 증명하고, 좌표를 바꾸어 계수를 정수로 만드는 법과 위수가 작은 점의 예를 다룬다.
concepts:
  - doubling-formula
  - points-of-order-two
  - points-of-order-three
  - x-coordinates-of-sum-and-difference
  - change-of-coordinates-on-elliptic-curve
  - small-torsion-examples
---

2단원에서 타원곡선의 점의 집합이 아벨군임을 증명했습니다. 이 단원은 그 군에서 가장 먼저 할 수 있는 계산을 합니다. 점 하나를 두 배 하고, 두 배나 세 배가 무한원점 $\mathbf{o}$가 되는 점을 모두 찾습니다.

[[doubling-formula|배점 공식]]은 $2 \cdot P$의 좌표를 $P$의 좌표로 적습니다. 눈여겨볼 것은 $2 \cdot P$의 $x$좌표가 $P$의 $x$좌표만으로 정해진다는 것입니다. 이 공식에서 $2 \cdot P = \mathbf{o}$와 $3 \cdot P = \mathbf{o}$는 $x$의 다항식이 $0$이라는 조건으로 바뀝니다.

[[points-of-order-two|위수가 2인 점]]은 가로축 위의 점이고, $x^3 + ax + b$의 근마다 하나씩 있습니다. [[points-of-order-three|위수가 3인 점]]은 접선이 곡선과 다른 점에서 만나지 않는 점이고, $x$좌표가 어떤 사차식의 근입니다. 두 항목에서는 군론의 [[cauchy-theorem|코시 정리]]가 개수를 좁히는 데 쓰입니다. 두 배가 $\mathbf{o}$인 점은 $1$개, $2$개, $4$개 가운데 하나이고, 세 배가 $\mathbf{o}$인 점은 $1$개, $3$개, $9$개 가운데 하나입니다.

[[x-coordinates-of-sum-and-difference|합과 차의 x좌표]]는 이 단원에서 가장 긴 항목입니다. $P$와 $Q$의 $x$좌표만으로는 $P + Q$와 $P - Q$를 구별하지 못하지만, 이 두 점의 $x$좌표의 합과 곱은 정해집니다. 뒷부분은 $x$좌표를 분자와 분모의 쌍으로 적어 무한원점까지 한 식으로 다루는 꼴입니다. 처음 읽을 때는 (2)의 공식과 예시까지 읽고, (4)부터는 쓰이는 곳에서 돌아와 읽어도 됩니다.

[[change-of-coordinates-on-elliptic-curve|타원곡선의 좌표 바꾸기]]는 가로와 세로의 눈금을 바꾸어도 점의 군이 그대로임을 보입니다. 그래서 유리수 계수의 곡선은 정수 계수의 곡선으로 바꾸어 다룰 수 있습니다. [[small-torsion-examples|위수가 작은 점의 예]]는 앞의 공식들로 위수가 $2$, $3$, $4$, $6$, $7$인 점을 직접 확인합니다. 공식이 낯설면 이 항목의 (4)에서 점 하나를 일곱 번 더해 보는 것부터 시작해도 좋습니다.
