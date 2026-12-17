---
title: 가우스 적분과 Γ(1/2)
summary: 지수함수를 거듭제곱으로 끼워 ∫₀^∞ exp(−x²) dx 를 월리스 적분 √n W_(2n+1) 과 √n W_(2n−2) 사이에 넣고, 그 제곱을 π/4 근처에 끼워 값 √π/2 를 얻는다. 치환 t = x² 로 Γ(1/2) = √π 와 반정수에서의 감마함수 값을 구하고, 표준정규 밀도함수 φ(x) = exp(−x²/2)/√(2π) 를 정의해 넓이가 1 이라는 것, 도함수의 어림, 끝에서 0 으로 가는 빠르기와 적률을 보인다.
concepts:
  - exponential-and-power-squeeze
  - integral-of-inverse-powers-of-one-plus-square
  - gaussian-integral
  - gamma-of-one-half
  - standard-normal-density
  - gaussian-moments
  - gaussian-integral-examples
---

이 단원은 함수 $\exp(-x^2)$를 다룹니다. 그 원시함수를 알지 못한 채로 실수 전체 위의 적분 $\sqrt{\pi}$를 구하고, 그 값으로 감마함수의 $1/2$에서의 값과 표준정규 밀도함수를 세웁니다. 출발점은 $\exp(-x^2)$를 다항식과 다항식의 역수 사이에 끼우는 부등식입니다.

[[exponential-and-power-squeeze|지수함수를 거듭제곱으로 끼우기]]는 리만 적분 강의의 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4), 곧 $1 + t \le \exp(t)$를 $t = -x^2/n$과 $t = x^2/n$에 쓰고 $n$제곱해서
$$
\begin{aligned}
(1 - x^2/n)^n &\le \exp(-x^2) \\
&\le (1 + x^2/n)^{-n}
\end{aligned}
$$
을 얻습니다. 왼쪽 부등식은 밑 $1 - x^2/n$이 $0$ 이상인 곳, 곧 $|x| \le \sqrt{n}$에서만 진술합니다. $n$제곱하는 단계가 밑이 $0$ 이상이기를 요구하기 때문입니다.

[[integral-of-inverse-powers-of-one-plus-square|1 + t²의 음의 거듭제곱의 이상적분]]은 위 끝의 함수 $(1 + x^2/n)^{-n}$을 적분할 준비입니다. $[0, \pi/2)$ 위에서 $\sin\theta$를 $\cos\theta$로 나눈 함수로 치환하면 $(1 + t^2)^{-n}\,dt$가 $(\cos\theta)^{2n-2}\,d\theta$가 되어, $\int_0^\infty (1 + t^2)^{-n}\,dt$가 1단원의 월리스 적분 $W_{2n-2}$와 같아집니다. 끝이 없는 구간이 끝이 있는 구간으로 옮겨지는 것은, 치환한 함수가 $\pi/2$ 쪽 끝에서 $\infty$로 발산하기 때문입니다.

[[gaussian-integral|가우스 적분]]은 두 끼우는 함수를 적분해 $\int_0^\infty \exp(-x^2)\,dx$를 $\sqrt{n}\,W_{2n+1}$과 $\sqrt{n}\,W_{2n-2}$ 사이에 끼웁니다. 1단원의 [[limit-of-wallis-integrals|월리스 적분의 어림과 극한]]의 (5)를 쓰면 그 제곱이 $n \ge 2$에서 $(\pi/4)\,n/(n+1)$과 $(\pi/4)\,n/(n-1)$ 사이에 있고, 두 끝이 모두 $\pi/4$에 얼마든지 가까워지므로 값은 $\sqrt{\pi}/2$입니다. 수열의 극한을 쓰지 않고 아르키메데스 성질만으로 값을 정합니다. 일차 치환과 좌우 대칭으로 $\int_{-\infty}^{\infty}\exp(-\lambda x^2)\,dx = \sqrt{\pi/\lambda}$를 얻고, 특히 $\int_{-\infty}^{\infty}\exp(-x^2/2)\,dx = \sqrt{2\pi}$입니다.

[[gamma-of-one-half|감마함수의 1/2 에서의 값]]은 감마함수의 적분에 $t = x^2$를 넣어 $\int_0^\infty x^m\exp(-x^2)\,dx = \Gamma\bigl((m + 1)/2\bigr)/2$를 얻습니다. $m = 0$이면 왼쪽이 가우스 적분이므로 $\Gamma(1/2) = \sqrt{\pi}$이고, 점화식 $\Gamma(x + 1) = x\,\Gamma(x)$로 $\Gamma(n + 1/2) = (2n)!\sqrt{\pi}/(4^n n!)$가 따라옵니다.

[[standard-normal-density|표준정규 밀도함수]]는 $\varphi(x) = \exp(-x^2/2)/\sqrt{2\pi}$입니다. 앞의 상수는 가우스 적분의 $\int_{-\infty}^{\infty}\exp(-x^2/2)\,dx = \sqrt{2\pi}$에 맞춰 넓이를 $1$로 만든 것입니다. 그 항목은 넓이 말고도 뒤에서 쓸 성질을 번호로 모아 둡니다. 도함수가 $\varphi'(x) = -x\varphi(x)$이고 그 크기가 $1/\sqrt{2\pi}$를 넘지 않는다는 것, $|x|$가 커질수록 값이 작아진다는 것, 그리고 $x^m\varphi(x)$가 $|x| \ge 1$에서 $x^{-2}$의 상수배로 눌려 양 끝에서 $0$으로 간다는 것입니다.

[[gaussian-moments|표준정규 밀도함수의 적률]]은 $\int_{-\infty}^{\infty}x^m\varphi(x)\,dx$를 계산합니다. $m$이 홀수이면 좌우가 지워져 $0$이고, $m = 2k$이면 $(2k)!/(2^k k!)$, 곧 $1, 1, 3, 15, \dots$입니다. $x = \sqrt{2}\,t$로 늘여 감마함수의 값으로 돌아가는 계산입니다. 끝으로 [[gaussian-integral-examples|가우스 적분으로 구하는 적분]]은 옮기기, 제곱 완성, 늘이기를 일차 치환으로 처리합니다. $c^{-1}\varphi\bigl((x - a)/c\bigr)$의 넓이가 $1$이고, $x$를 곱한 적분이 $a$, $(x - a)^2$을 곱한 적분이 $c^2$이라는 것이 그 예입니다.
