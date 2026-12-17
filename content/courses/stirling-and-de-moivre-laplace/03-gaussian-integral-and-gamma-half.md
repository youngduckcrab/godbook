---
title: 가우스 적분과 Γ(1/2)
summary: 부등식 1 + t ≤ exp(t) 를 n제곱해, |x| ≤ √n 에서 (1 − x²/n)ⁿ ≤ exp(−x²) 이고 모든 실수 x 에서 exp(−x²) ≤ (1 + x²/n)^(−n) 임을 보인다.
concepts:
  - exponential-and-power-squeeze
  - integral-of-inverse-powers-of-one-plus-square
  - gaussian-integral
---

이 단원은 함수 $\exp(-x^2)$를 다룹니다. 지금 있는 항목은 $\exp(-x^2)$를 다항식과 다항식의 역수 사이에 끼우는 부등식입니다.

[[exponential-and-power-squeeze|지수함수를 거듭제곱으로 끼우기]]는 리만 적분 강의의 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4), 곧 $1 + t \le \exp(t)$를 $t = -x^2/n$과 $t = x^2/n$에 쓰고 $n$제곱해서
$$
(1 - x^2/n)^n \le \exp(-x^2) \le (1 + x^2/n)^{-n}
$$
을 얻습니다. 왼쪽 부등식은 밑 $1 - x^2/n$이 $0$ 이상인 곳, 곧 $|x| \le \sqrt{n}$에서만 진술합니다. $n$제곱하는 단계가 밑이 $0$ 이상이기를 요구하기 때문입니다.

[[integral-of-inverse-powers-of-one-plus-square|1 + t²의 음의 거듭제곱의 이상적분]]은 위 끝의 함수 $(1 + x^2/n)^{-n}$을 적분할 준비입니다. $[0, \pi/2)$ 위에서 $\sin\theta$를 $\cos\theta$로 나눈 함수로 치환하면 $(1 + t^2)^{-n}\,dt$가 $(\cos\theta)^{2n-2}\,d\theta$가 되어, $\int_0^\infty (1 + t^2)^{-n}\,dt$가 1단원의 월리스 적분 $W_{2n-2}$와 같아집니다. 끝이 없는 구간이 끝이 있는 구간으로 옮겨지는 것은, 치환한 함수가 $\pi/2$ 쪽 끝에서 $\infty$로 발산하기 때문입니다.

[[gaussian-integral|가우스 적분]]은 두 끼우는 함수를 적분해 $\int_0^\infty \exp(-x^2)\,dx$를 $\sqrt{n}\,W_{2n+1}$과 $\sqrt{n}\,W_{2n-2}$ 사이에 끼웁니다. 1단원의 [[limit-of-wallis-integrals|월리스 적분의 어림과 극한]]의 (5)를 쓰면 그 제곱이 $n \ge 2$에서 $(\pi/4)\,n/(n+1)$과 $(\pi/4)\,n/(n-1)$ 사이에 있고, 두 끝이 모두 $\pi/4$에 얼마든지 가까워지므로 값은 $\sqrt{\pi}/2$입니다. 수열의 극한을 쓰지 않고 아르키메데스 성질만으로 값을 정합니다. 일차 치환과 좌우 대칭으로 $\int_{-\infty}^{\infty}\exp(-\lambda x^2)\,dx = \sqrt{\pi/\lambda}$를 얻고, 특히 $\int_{-\infty}^{\infty}\exp(-x^2/2)\,dx = \sqrt{2\pi}$입니다.
