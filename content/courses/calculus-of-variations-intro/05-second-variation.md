---
title: 둘째 변분
summary: 극값곡선이 정말 극소인지를 둘째 변분의 부호로 가린다. 르장드르 조건과 야코비 방정식을 거쳐 켤레점을 정의하고, 켤레점이 없으면 약한 극소이고 구간 안에 있으면 아님을 증명한 뒤 조화진동자, 구면의 적도, 현수선에서 켤레점을 구한다.
concepts:
  - second-variation
  - legendre-condition
  - jacobi-equation
  - conjugate-point
  - jacobi-sufficient-condition
  - jacobi-necessary-condition
  - conjugate-points-from-a-family
  - dirichlet-wirtinger-inequality
  - second-variation-examples
---

오일러–라그랑주 방정식의 해는 최소의 후보일 뿐입니다. 라그랑지언이 볼록하면 후보가 곧 최소이지만, 그렇지 않은 문제가 많습니다. 실수 하나의 함수에서는 이럴 때 이계 도함수의 부호를 봅니다. 이 단원은 범함수에 같은 일을 합니다.

[[second-variation|둘째 변분]]은 $\eta$에 대한 이차식의 적분입니다. 약한 극소이면 이 값이 모든 방향에서 $0$ 이상입니다. 좁고 뾰족한 $\eta$만 넣어 보아도 [[legendre-condition|르장드르 조건]]이라는 점마다의 부등식이 나옵니다. 거꾸로 이 부등식만으로 극소라고 할 수는 없습니다. 구간이 길면 천천히 변하는 $\eta$가 둘째 변분을 음수로 만들 수 있기 때문입니다.

구간의 길이가 어떻게 끼어드는지는 [[jacobi-equation|야코비 방정식]]이 알려 줍니다. 왼쪽 끝점에서 $0$인 해가 다시 $0$이 되는 곳이 [[conjugate-point|켤레점]]입니다. [[jacobi-sufficient-condition|야코비 충분조건]]은 켤레점이 오른쪽 끝점까지 하나도 없으면 엄격한 약한 극소라고 말하고, [[jacobi-necessary-condition|야코비 필요조건]]은 켤레점이 구간의 안쪽에 있으면 약한 극소가 아니라고 말합니다. 오른쪽 끝점이 바로 켤레점일 때는 두 정리 모두 답하지 않습니다.

켤레점을 구하려고 매번 야코비 방정식을 풀 필요는 없습니다. [[conjugate-points-from-a-family|극값곡선의 족과 켤레점]]에 따르면 이미 아는 해들을 매개변수로 미분하면 됩니다. [[dirichlet-wirtinger-inequality|끝값이 0인 함수의 비르팅거 부등식]]은 양 끝에서 $0$인 함수와 그 도함수의 크기를 가장 좋은 상수로 비교합니다. 마지막 [[second-variation-examples|켤레점의 예]]에서는 이 도구들로 조화진동자와 구면의 적도, 두 점을 지나는 현수선을 다룹니다. 두 현수선이 있을 때 어느 쪽이 약한 극소인지도 여기서 정해집니다.
