---
title: 드무아브르–라플라스 국소 극한 정리
summary: 이항확률이 가장 큰 곳을 이웃한 확률의 비로 찾고, 로그 (1 + u)ln(1 + u) 를 u + u²/2 와 세제곱 오차로 견주는 어림을 세운 뒤, 스털링 공식으로 이항확률의 로그를 지수 부분, 제곱근 부분, 나머지의 세 덩어리로 정확히 쓴다.
concepts:
  - mode-of-binomial-distribution
  - logarithm-quadratic-bounds
  - stirling-bound-for-binomial-probability
---

이 단원은 이항확률 $b_{n,p}(k)$ 하나하나의 크기를 다룹니다. 2단원의 스털링 공식은 계승의 크기를 상수까지 밝혀 재었고, 3단원은 표준정규 밀도함수 $\varphi(x)$를 세웠습니다. 이 단원은 그 둘을 이어, $n$이 클 때 $\sqrt{npq}\,b_{n,p}(k)$가 $k$를 표준화한 자리 $x = (k - np)/\sqrt{npq}$에서의 $\varphi(x)$에 가깝다는 것을 향해 갑니다. 단원 전체에서 $p$는 $0 < p < 1$이고 $q = 1 - p$입니다.

[[mode-of-binomial-distribution|이항분포의 최빈값]]은 이항확률이 어디서 가장 큰지를 이웃한 두 확률의 비로 찾습니다. 비가 $1$ 이상인 것이 정확히 $j \le (n + 1)p$일 때이므로, 가장 큰 확률은 $m = \lfloor (n + 1)p \rfloor$에서 나오고 $(n + 1)p$가 정수이면 $m - 1$에서도 나옵니다. 이 $m$은 $np$와의 차가 $1$보다 작습니다. 표준화한 자리로 보면 가장 큰 확률이 있는 곳의 $x$는 절댓값이 $1/\sqrt{npq}$보다 작고, $\varphi(x)$가 가장 큰 곳은 $x = 0$입니다.

[[logarithm-quadratic-bounds|로그의 이차 어림]]은 급수와 멱급수 강의의 [[logarithm-power-series|로그함수의 멱급수]]의 나머지 어림에서, $-1 < u \le 1$이면 $(1 + u)\ln(1 + u)$와 $u + u^2/2$의 차가 $(3/2)|u|^3$ 이하라는 것과, $|u| \le 1/2$이면 $|\ln(1 + u)| \le 2|u|$라는 것을 얻습니다. 극한이나 $\sim$ 없이 상수를 밝힌 부등식이므로, 뒤의 어림에서 오차를 그대로 더해 갈 수 있습니다.

[[stirling-bound-for-binomial-probability|이항확률의 스털링 꼴]]은 $b_{n,p}(k)$의 세 계승을 [[logarithm-of-factorial-asymptotics|계승의 로그의 스털링 어림]]으로 바꿔 $\ln\bigl(\sqrt{npq}\,b_{n,p}(k)\bigr)$를 어림 없이 등식으로 씁니다. $k = np(1 + u)$, $n - k = nq(1 + v)$로 두면 그 로그는 $-\ln\sqrt{2\pi}$에서 지수 부분 $G = np(1 + u)\ln(1 + u) + nq(1 + v)\ln(1 + v)$, 제곱근 부분 $\frac12\ln\bigl((1 + u)(1 + v)\bigr)$을 빼고 스털링 공식의 나머지를 더한 것입니다. 이 등식은 $1 \le k \le n - 1$에서만 쓸 수 있습니다. $k = 0$이나 $k = n$이면 $u$나 $v$가 $-1$이 되어 로그가 정해지지 않기 때문입니다. 같은 항목의 등식 $np\,u + nq\,v = 0$과 $np\,u^2 + nq\,v^2 = x^2$이 로그의 이차 어림과 만나면 $G$가 $x^2/2$에 가깝다는 것이 나오고, $\varphi(x)$의 지수 $-x^2/2$는 여기서 나옵니다.
