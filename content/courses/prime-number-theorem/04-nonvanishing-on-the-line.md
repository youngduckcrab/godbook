---
title: Re s = 1 위의 비소멸
summary: 코사인의 부등식 3 + 4cos x + cos 2x ≥ 0 을 제타 함수의 로그 도함수에 옮기고, 영점의 중복도를 로그 도함수의 극한으로 읽어, 실수부가 1 인 직선 위에서 제타 함수가 0 이 되지 않는다는 것을 증명한다. 그 결과로 로그 도함수에서 1/(s-1) 을 뺀 함수가 이 직선 위의 모든 점에서 정칙이 됨을 보인다.
concepts:
  - three-four-one-inequality
  - regularized-zeta-near-the-line
  - zeta-nonvanishing-on-the-line
  - regularized-log-derivative
---

2단원은 $1 < \operatorname{Re} s$에서 $-\zeta'(s)/\zeta(s)$가 $\Lambda(n)\,n^{-s}$의 합이라는 것을 보였고, 3단원은 $\zeta$를 $0 < \operatorname{Re} s$, $s \ne 1$인 곳으로 넓혔습니다. 넓힌 함수의 로그 도함수를 직선 $\operatorname{Re} s = 1$ 위에서도 쓰려면 분모인 $\zeta(s)$가 그 직선 위에서 $0$이 아니어야 합니다. 이 단원은 그것을 증명합니다.

첫 재료는 [[three-four-one-inequality|3-4-1 부등식]]입니다. $3 + 4\cos x + \cos(2x)$가 $2(1 + \cos x)^2$과 같다는 짧은 계산인데, $\Lambda(n)$이 $0$ 이상이므로 이것을 급수에 항마다 써서 $u$, $u + it$, $u + 2it$ 세 점에서의 로그 도함수를 묶는 부등식을 얻습니다.

둘째 재료는 [[regularized-zeta-near-the-line|Z 의 영점과 로그 도함수의 극한]]입니다. 함수 $\mathsf{Z}$의 로그 도함수에 거리 $v$를 곱하고 $v$를 $0$으로 보내면 영점의 중복도가 남습니다. 영점이 아닌 점에서는 $0$이 남습니다.

두 재료를 합친 것이 [[zeta-nonvanishing-on-the-line|직선 Re s = 1 위에서 제타 함수는 0이 아니다]]입니다. $1 + it$의 중복도를 $m$, $1 + 2it$의 중복도를 $m'$이라 하면 부등식은 $3 - 4m - m' \ge 0$이 되고, $m$은 $0$일 수밖에 없습니다. 여기서 $3$은 $\zeta$가 $1$에서 위수가 $1$인 극을 갖는다는 데에서 나옵니다. $t = 0$일 때는 이 논법을 쓸 수 없지만, 그 점에서는 $\mathsf{Z}(1) = 1$을 이미 압니다.

마지막 [[regularized-log-derivative|로그 도함수의 연장]]은 이 결과를 쓰기 좋은 꼴로 정리합니다. $-\zeta'(s)/\zeta(s)$에서 $1/(s - 1)$을 뺀 함수는 $1 \le \operatorname{Re} s$인 모든 점을 품는 열린집합 위의 정칙함수로 넓혀집니다. 변수를 $z = s - 1$로 옮기고 $1 + z$로 나눈 함수 $G$는 $\operatorname{Re} z \ge 0$인 모든 점에서 정칙이고, $G(0) = -1 - \gamma_E$입니다.

이 단원이 말하는 것은 직선 위의 점까지입니다. 직선의 왼쪽으로 어디까지 영점이 없는지는 말하지 않습니다.
