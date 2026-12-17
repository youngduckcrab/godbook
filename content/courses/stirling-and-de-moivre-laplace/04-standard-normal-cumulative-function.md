---
title: 표준정규 누적함수
summary: 표준정규 밀도함수의 −∞ 부터 x 까지의 이상적분으로 표준정규 누적함수 Φ(x) 를 정의하고, Φ(b) − Φ(a) 가 a 부터 b 까지의 적분이라는 것, 대칭 Φ(−x) = 1 − Φ(x), Φ′ = φ, 끝에서의 극한을 보인다. 부분적분으로 꼬리 1 − Φ(x) 를 xφ(x)/(1 + x²) 와 φ(x)/x 사이에 끼우고, exp(−t²/2) 의 멱급수를 항별로 적분해 Φ(x) 의 급수와 그 부분합의 어림을 얻는다. 끝으로 이 두 도구로 Φ(1), Φ(2), Φ(3) 근처의 값을 유리수 사이에 넣는다.
concepts:
  - standard-normal-cumulative-function
  - gaussian-tail-bounds
  - power-series-of-normal-cumulative-function
  - normal-cumulative-function-values
---

3단원에서 표준정규 밀도함수 $\varphi(x) = \exp(-x^2/2)/\sqrt{2\pi}$를 세웠습니다. 이 단원은 그 넓이를 왼쪽 끝부터 쌓은 함수 $\Phi(x)$를 다룹니다. 뒤의 드무아브르–라플라스 정리는 이항확률의 합이 $\Phi$의 차로 수렴한다는 정리이므로, 이 단원의 성질들이 그 정리의 결론을 읽는 말이 됩니다.

[[standard-normal-cumulative-function|표준정규 누적함수]]는 $\Phi(x) = \int_{-\infty}^{x}\varphi(t)\,dt$로 정의합니다. 3단원의 [[standard-normal-density|표준정규 밀도함수]]의 (2)가 이 이상적분이 수렴한다는 것을 보장합니다. 차 $\Phi(b) - \Phi(a)$가 $a$부터 $b$까지의 넓이라는 것, $\varphi$가 짝함수라서 $\Phi(-x) = 1 - \Phi(x)$이고 $\Phi(0) = 1/2$라는 것, 미적분의 기본정리로 $\Phi$가 미분가능하고 $\Phi' = \varphi$라는 것, 그리고 $\Phi(x)$가 $\infty$에서 $1$로, $-\infty$에서 $0$으로 간다는 것을 보입니다. 기울기가 $1/\sqrt{2\pi}$ 이하라는 립시츠 부등식도 진술에 둡니다.

$\Phi$의 값은 기본 함수로 쓸 수 없으므로 어림이 필요합니다. 이 단원은 두 가지 어림을 줍니다. [[gaussian-tail-bounds|가우스 꼬리의 어림]]은 $x > 0$에서 꼬리 $1 - \Phi(x)$를 다룹니다. $t\varphi(t)$와 $(1 + t^{-2})\varphi(t)$는 원시함수가 각각 $-\varphi(t)$와 $-\varphi(t)/t$여서 $x$부터 $\infty$까지의 적분이 $\varphi(x)$와 $\varphi(x)/x$로 계산됩니다. 이 둘과 비교해
$$
\frac{x\,\varphi(x)}{1 + x^2} \le 1 - \Phi(x) \le \frac{\varphi(x)}{x}
$$
를 얻습니다. 두 끝의 비는 $x^2/(1 + x^2)$이므로 $x$가 클수록 어림이 정확해집니다. 반대로 $x$가 $0$에 가까우면 위 끝 $\varphi(x)/x$는 $1$보다도 커서 쓸모가 없습니다.

[[power-series-of-normal-cumulative-function|표준정규 누적함수의 멱급수]]는 $0$ 근처를 맡습니다. 급수와 멱급수 강의의 [[exponential-power-series|지수함수의 멱급수]]에 $-t^2/2$를 넣고, 모든 실수에서 수렴하는 멱급수를 항별로 적분하면 $\Phi(x)$가 $1/2$에 $1/\sqrt{2\pi}$와 급수 $x - x^3/6 + x^5/40 - x^7/336 + \cdots$의 합을 곱한 것을 더한 수입니다. $0$부터 센 번호 $k$의 항은 $(-1)^k x^{2k+1}/\bigl(2^k\,k!\,(2k + 1)\bigr)$입니다. $0 < x$이면 이 급수의 항은 부호가 번갈아 바뀌고, $x^2 \le 6$이면 항의 크기가 처음부터 늘지 않으므로 이웃한 두 부분합 $A_N(x)$, $A_{N+1}(x)$가 $\Phi(x)$를 끼웁니다. $x^2 > 6$이면 항이 처음에는 커지므로 이 어림은 진술하지 않습니다.

[[normal-cumulative-function-values|표준정규 누적함수의 값 어림]]은 두 도구를 구체적인 점에 씁니다. $x = 1$에서는 부분합으로 $\Phi(1)$을 폭이 $10^{-5}$보다 좁은 두 수 사이에 넣고, $x = 2, 3$에서는 꼬리의 위 끝으로 $1 - \Phi(2) < 1/32$, $1 - \Phi(3) < 1/600$을 얻습니다. 모든 값에 $1/\sqrt{2\pi}$가 들어 있어서, 복소수 강의의 $\pi$의 어림 $3 < \pi < 16/5$가 얼마나 정확한지가 $1/\sqrt{2\pi}$를 지운 부등식의 정확도를 정합니다.
