---
title: 타원곡선과 그 점
summary: 표수가 2도 3도 아닌 체 위에서 4a³ + 27b² ≠ 0 인 방정식 y² = x³ + ax + b 를 타원곡선으로 정하고, 이 조건이 삼차식에 중근이 없다는 것과 같음을 보인다. 방정식의 해에 무한원점을 더해 점의 집합을 만들고, 직선이 곡선과 만나는 점을 삼차식의 근으로 구하며, 유한체의 제곱인 원소를 세어 작은 체 위의 점을 모두 적는다.
concepts:
  - elliptic-curve
  - cubic-multiple-root-criterion
  - points-of-an-elliptic-curve
  - line-and-elliptic-curve
  - squares-in-a-finite-field
  - points-of-elliptic-curves-examples
---

이 단원은 추상대수의 [[field|체]]와 다항식환과 체 강의의 [[polynomial-ring|다항식환]], [[factor-theorem-for-polynomials|인수 정리]], [[multiple-roots-and-derivative|중근과 도함수]], [[order-of-a-finite-field|유한체]]를 먼저 읽는다고 가정합니다. 다섯째 항목에는 정수론 2 의 [[quadratic-residue|이차잉여]]와 [[legendre-symbol|르장드르 기호]]가 나옵니다. 판별식의 식 하나는 그뢰브너 기저 강의의 [[discriminant-of-a-cubic|삼차식의 판별식]]에서 가져옵니다.

[[elliptic-curve|타원곡선의 방정식]]에서는 표수가 $2$도 $3$도 아닌 체 $F$에서 $4a^3 + 27b^2 \ne 0$인 계수의 쌍 $(a, b)$를 타원곡선이라 부르기로 합니다. 곡선이라는 이름이 붙었지만 정의가 정하는 것은 방정식입니다. 해를 어느 체에서 찾는지는 나중에 정합니다. 체의 원소 앞에 적은 정수를 정수배로 읽는 약속과 분수의 표기도 이 항목에서 정합니다.

[[cubic-multiple-root-criterion|x³ + ax + b 의 중근과 4a³ + 27b²]]은 그 조건의 뜻을 밝힙니다. $4a^3 + 27b^2 = 0$인 것은 삼차식이 $F$ 안에 중근을 갖는 것과 같습니다. 그래서 타원곡선에서는 삼차식의 값과 도함수의 값이 함께 $0$이 되는 일이 없습니다. 이 사실은 접선을 다룰 때 꼭 필요합니다.

[[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]에서 점의 집합 $E_{a,b}(F)$를 만듭니다. 방정식의 해에 무한원점 $\mathbf{o}$ 하나를 더한 집합입니다. $P = (x, y)$의 $y$좌표의 부호를 바꾼 점이 $-P$이고, $x$좌표가 같은 점은 $P$와 $-P$뿐입니다. [[line-and-elliptic-curve|직선과 타원곡선이 만나는 점]]은 세로가 아닌 직선을 방정식에 넣어 얻는 삼차식을 봅니다. 만나는 점 둘을 알면 셋째 점의 $x$좌표가 $\lambda^2 - x_1 - x_2$로 정해지고, 한 점에서 접하는 직선의 기울기도 식 하나로 나옵니다.

남은 두 항목은 유한체로 갑니다. [[squares-in-a-finite-field|유한체의 제곱인 원소]]에서는 $y^2 = c$의 해가 몇 개인지를 제곱 판정값 $s_F(c)$로 적습니다. 원소가 $p$개인 체에서 이 값은 르장드르 기호입니다. [[points-of-elliptic-curves-examples|타원곡선의 점의 예]]에서는 원소가 $5$개, $7$개인 체에서 $x$를 하나씩 넣어 점을 모두 찾습니다. 같은 방정식 $y^2 = x^3 + x + 1$이 $\mathbb{Z}_5$에서는 점을 $9$개, $\mathbb{Z}_7$에서는 $5$개 가집니다.
