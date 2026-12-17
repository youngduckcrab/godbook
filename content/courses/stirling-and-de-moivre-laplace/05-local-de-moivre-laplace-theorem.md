---
title: 드무아브르–라플라스 국소 극한 정리
summary: 이항확률이 가장 큰 곳을 이웃한 확률의 비로 찾고, 로그 (1 + u)ln(1 + u) 를 u + u²/2 와 세제곱 오차로 견주는 어림과 스털링 공식으로 이항확률의 로그를 세 덩어리로 정확히 쓴 뒤, √(npq) b_{n,p}(k) 와 φ(x_k) 의 비의 로그를 상수를 밝혀 어림하는 드무아브르–라플라스 국소 극한 정리를 증명하고, 가운데 이항확률의 극한과 동전·주사위의 계산 예로 쓴다.
concepts:
  - mode-of-binomial-distribution
  - logarithm-quadratic-bounds
  - stirling-bound-for-binomial-probability
  - local-de-moivre-laplace-theorem
  - central-binomial-probability-limit
  - local-de-moivre-laplace-examples
---

이 단원은 이항확률 $b_{n,p}(k)$ 하나하나의 크기를 다룹니다. 2단원의 스털링 공식은 계승의 크기를 상수까지 밝혀 재었고, 3단원은 표준정규 밀도함수 $\varphi(x)$를 세웠습니다. 이 단원은 그 둘을 이어, $n$이 클 때 $\sqrt{npq}\,b_{n,p}(k)$가 $k$를 표준화한 자리 $x = (k - np)/\sqrt{npq}$에서의 $\varphi(x)$에 가깝다는 것을 향해 갑니다. 단원 전체에서 $p$는 $0 < p < 1$이고 $q = 1 - p$입니다.

[[mode-of-binomial-distribution|이항분포의 최빈값]]은 이항확률이 어디서 가장 큰지를 이웃한 두 확률의 비로 찾습니다. 비가 $1$ 이상인 것이 정확히 $j \le (n + 1)p$일 때이므로, 가장 큰 확률은 $m = \lfloor (n + 1)p \rfloor$에서 나오고 $(n + 1)p$가 정수이면 $m - 1$에서도 나옵니다. 이 $m$은 $np$와의 차가 $1$보다 작습니다. 표준화한 자리로 보면 가장 큰 확률이 있는 곳의 $x$는 절댓값이 $1/\sqrt{npq}$보다 작고, $\varphi(x)$가 가장 큰 곳은 $x = 0$입니다.

[[logarithm-quadratic-bounds|로그의 이차 어림]]은 급수와 멱급수 강의의 [[logarithm-power-series|로그함수의 멱급수]]의 나머지 어림에서, $-1 < u \le 1$이면 $(1 + u)\ln(1 + u)$와 $u + u^2/2$의 차가 $(3/2)|u|^3$ 이하라는 것과, $|u| \le 1/2$이면 $|\ln(1 + u)| \le 2|u|$라는 것을 얻습니다. 극한이나 $\sim$ 없이 상수를 밝힌 부등식이므로, 뒤의 어림에서 오차를 그대로 더해 갈 수 있습니다.

[[stirling-bound-for-binomial-probability|이항확률의 스털링 꼴]]은 $b_{n,p}(k)$의 세 계승을 [[logarithm-of-factorial-asymptotics|계승의 로그의 스털링 어림]]으로 바꿔 $\ln\bigl(\sqrt{npq}\,b_{n,p}(k)\bigr)$를 어림 없이 등식으로 씁니다. $k = np(1 + u)$, $n - k = nq(1 + v)$로 두면 그 로그는 $-\ln\sqrt{2\pi}$에서 지수 부분 $G = np(1 + u)\ln(1 + u) + nq(1 + v)\ln(1 + v)$, 제곱근 부분 $\frac12\ln\bigl((1 + u)(1 + v)\bigr)$을 빼고 스털링 공식의 나머지를 더한 것입니다. 이 등식은 $1 \le k \le n - 1$에서만 쓸 수 있습니다. $k = 0$이나 $k = n$이면 $u$나 $v$가 $-1$이 되어 로그가 정해지지 않기 때문입니다. 같은 항목의 등식 $np\,u + nq\,v = 0$과 $np\,u^2 + nq\,v^2 = x^2$이 로그의 이차 어림과 만나면 $G$가 $x^2/2$에 가깝다는 것이 나오고, $\varphi(x)$의 지수 $-x^2/2$는 여기서 나옵니다.

[[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]가 이 단원의 중심입니다. $s = \sqrt{npq}$, $x_k = (k - np)/s$로 두면, $2|x_k| \le s$인 정수 $k$에서 비 $s\,b_{n,p}(k)/\varphi(x_k)$의 로그는 $\bigl(\frac32|x_k|^3 + |x_k|\bigr)/s + 1/(6s^2)$ 이하입니다. 이 어림의 세 항은 앞 항목의 세 덩어리에서 하나씩 나오고 모두 $s$로 나뉘어 있으므로, $|k - np| \le As$인 $k$ 전체에서 한꺼번에 작아집니다. 그래서 $A$와 $\varepsilon$을 정하면 식으로 쓴 $N$부터 그 범위의 모든 $k$에서 비가 $1 - \varepsilon$과 $1 + \varepsilon$ 사이에 있다는 고른 꼴이 나오고, 거기에 $\varphi$의 립시츠 부등식을 더하면 $x$를 하나 정했을 때 $\sqrt{npq}\,b_{n,p}(\lfloor np + x\sqrt{npq} \rfloor)$가 $\varphi(x)$로 수렴한다는 점별 꼴이 나옵니다. 고른 꼴과 곱의 꼴 $|s\,b_{n,p}(k) - \varphi(x_k)| \le \bigl(\exp(B_n(A)) - 1\bigr)\varphi(x_k)$는 확률을 여러 $k$에 걸쳐 더할 때 그대로 쓸 수 있게 진술해 두었습니다.

[[central-binomial-probability-limit|가운데 이항확률의 극한]]은 국소 극한 정리를 최빈값 $\lfloor (n + 1)p \rfloor$에 씁니다. 최빈값은 $np$와의 차가 $1$보다 작으므로 표준화한 자리가 $0$으로 가고, 가장 큰 확률에 $\sqrt{npq}$를 곱한 것은 $1/\sqrt{2\pi}$로 수렴합니다. $p = 1/2$이고 시행이 $2n$번이면 이것은 1단원에서 월리스 적분으로 얻은 $\sqrt{n\pi}\,C(2n, n)/4^n \to 1$과 같은 수열이어서, 같은 극한을 두 길로 얻은 셈입니다.

[[local-de-moivre-laplace-examples|국소 극한 정리의 계산 예]]는 동전 $100$번과 주사위 $36$번에서 정리가 상수로 보장하는 범위를 계산하고, 직접 계산한 확률과 나란히 둡니다. 정리의 상수는 넉넉해서, 세 예 모두에서 실제 비의 로그는 보장된 범위의 끝보다 훨씬 $0$에 가깝습니다. 주사위의 예에서는 $np = 6$의 양쪽에서 같은 거리에 있는 $b_{36,1/6}(4)$와 $b_{36,1/6}(8)$이 서로 달라서, 대칭인 $\varphi$의 어림이 한쪽은 크게, 다른 쪽은 작게 잡는다는 것도 보입니다.
