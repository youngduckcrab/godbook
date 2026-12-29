---
title: 극값곡선의 장과 바이어슈트라스의 조건
summary: 기울기가 크게 다른 함수와도 견주는 강한 극소를 다룬다. 초과함수로 필요조건을 얻고, 극값곡선을 장 안에 넣어 충분조건을 증명한다. 장의 두 등식을 해밀턴–야코비 방정식으로 바꾸고, 완전적분에서 극값곡선을 얻는다.
concepts:
  - weierstrass-excess-function
  - weierstrass-necessary-condition
  - field-of-extremals
  - field-from-a-family
  - weierstrass-sufficient-condition
  - hamilton-jacobi-equation
  - jacobi-complete-integral
  - field-examples
---

둘째 변분은 값과 기울기가 모두 가까운 함수와 견줄 때의 도구입니다. 값만 가깝고 기울기는 크게 다른 함수까지 이기는지는 알려 주지 않습니다. $L = p^2 + p^3$에서 상수함수 $0$은 약한 극소이지만 톱니 모양의 함수에게 집니다. 이 단원은 이런 함수까지 견주는 강한 극소를 다룹니다.

먼저 라그랑지언의 그래프가 접선에서 얼마나 떨어져 있는지를 [[weierstrass-excess-function|초과함수]]로 잽니다. 극값곡선의 한 도막을 다른 기울기로 바꾸었을 때의 손익이 바로 이 수입니다. 그래서 [[weierstrass-necessary-condition|바이어슈트라스 필요조건]]은 강한 극소의 그래프 위에서 초과함수가 $0$ 이상이라고 말합니다. 둘째 변분이 보지 못한 톱니를 이 조건은 한눈에 가려냅니다.

충분조건은 다른 생각에서 나옵니다. 극값곡선 하나를 [[field-of-extremals|극값곡선의 장]] 안에 넣는 것입니다. 장 안에서는 범함수의 값이 끝점만으로 정해지는 부분과 초과함수의 적분으로 나뉘므로, 초과함수의 부호가 곧 답입니다. [[field-from-a-family|극값곡선의 족이 만드는 장]]은 서로 만나지 않는 극값곡선의 다발에서 장을 얻는 방법이고, 켤레점이 없으면 그런 다발이 있다는 것이 [[weierstrass-sufficient-condition|강한 극소의 충분조건]]의 핵심입니다. 약한 극소에서 켤레점이 하던 일이 여기서는 장이 있느냐는 물음이 됩니다.

장에서 기울기를 지우고 함수 $S$만 남기면 [[hamilton-jacobi-equation|해밀턴–야코비 방정식]]이라는 일계 편미분방정식이 됩니다. 이 방정식의 해 하나가 극값곡선의 다발 하나를 줍니다. 매개변수가 든 해, 곧 완전적분을 알면 [[jacobi-complete-integral|완전적분과 극값곡선]]의 정리에 따라 미분과 방정식 풀이만으로 극값곡선을 얻습니다.

[[field-examples|장의 예]]에서는 자유 입자, 조화진동자, 길이, 회전면의 넓이의 장을 식으로 적습니다. 조화진동자에서는 구간의 길이가 반주기에 이르는 순간 띠 전체를 덮는 장이 사라집니다. 켤레점이 나타나는 바로 그 길이입니다.
