---
title: 초기하급수
summary: 이웃한 두 항의 비가 번호의 유리식인 급수 가운데 매개변수가 셋인 초기하급수를 정의하고, 수렴과 매개변수에 대한 정칙성, 만족하는 미분방정식을 보인다. 1 에서의 합을 감마함수로 쓰는 가우스의 공식, 오일러의 적분 표시, 파프와 오일러의 변환을 증명하고, 이항계수의 합에 관한 항등식과 로그, 역삼각함수, 타원적분의 급수를 얻는다.
concepts:
  - hypergeometric-series
  - hypergeometric-series-on-the-unit-circle
  - hypergeometric-equation-at-zero
  - gauss-summation-theorem
  - euler-integral-for-hypergeometric-function
  - pfaff-and-euler-transformations
  - pfaff-saalschutz-identity
  - hypergeometric-series-examples
---

앞 단원의 [[rising-factorial|올림 계승]]과 [[complex-beta-function|복소 변수의 베타 함수]]를 재료로 씁니다. 복소해석에서는 멱급수의 항별 미분과 계수의 유일성, [[identity-theorem|일치 정리]], [[principal-logarithm|주 로그]]를 자주 씁니다. 일치 정리가 하는 일은 늘 같습니다. 조건을 붙여 증명한 등식에서 그 조건을 떼어 냅니다.

[[hypergeometric-series|초기하급수]] $F(a, b; c; z)$는 이웃한 두 항의 비가 $\frac{(a + n)(b + n)}{(c + n)(n + 1)}z$인 급수입니다. $a$나 $b$가 $0$ 이하의 정수이면 다항식으로 끝나고, 그렇지 않으면 수렴 반지름이 $1$입니다. $c$는 $0$ 이하의 정수일 수 없는데, $1/\Gamma(c)$를 곱한 정규화한 급수에는 이 제한이 없습니다. 같은 항목에서 $(1 - z)^{-a}$의 이항급수를 복소수 지수까지 넓혀 둡니다. 이 단원의 여러 증명이 이 급수를 거칩니다.

[[hypergeometric-series-on-the-unit-circle|수렴원 위의 초기하급수]]는 원판의 가장자리를 봅니다. 계수의 크기는 $c - a - b$ 하나로 정해지고, 그 실수부가 양수이면 급수는 가장자리까지 수렴합니다. [[hypergeometric-equation-at-zero|초기하 방정식의 0 에서의 해]]는 이 급수를 미분방정식으로 붙잡습니다. $0$에서 정칙이고 이 방정식을 만족하는 함수는 초기하급수의 상수배뿐입니다. 그래서 두 함수가 같은지를 알아볼 때 급수를 펼치는 대신 방정식과 $0$에서의 값만 견주면 됩니다.

세 가지 큰 공식이 이어집니다. [[gauss-summation-theorem|가우스의 합 공식]]은 $z = 1$에서의 합을 감마함수 넷으로 씁니다. 급수가 유한 합이면 두 모둠에서 사람을 뽑는 방법을 세는 방데르몽드 항등식이 됩니다. [[euler-integral-for-hypergeometric-function|초기하함수의 오일러 적분]]은 급수를 적분 하나로 바꾸어, 급수가 수렴하지 않는 곳까지 함수를 넓힙니다. [[pfaff-and-euler-transformations|파프 변환과 오일러 변환]]은 $1 - z$의 거듭제곱을 꺼내면서 매개변수나 변수를 바꿉니다. 여기서 앞의 미분방정식이 쓰입니다.

마지막 두 항목은 쓰임입니다. [[pfaff-saalschutz-identity|파프–잘쉬츠 항등식]]은 오일러 변환의 계수를 견주어 얻는 유한 합의 공식이고, 이항계수가 여럿 곱해진 합을 계산해 줍니다. [[hypergeometric-series-examples|초기하급수로 쓰는 함수들]]은 로그와 역삼각함수가 모두 이 급수의 특별한 경우임을 보이고, 초등함수로 쓸 수 없는 적분의 예로 제1종 완전 타원적분 $K(k)$를 다룹니다. $k$가 $1$로 갈 때 $K(k)$가 한없이 커지는 것은 가장자리에서의 계수의 크기로 설명됩니다.
