---
title: 월리스 적분과 월리스 곱
summary: 0 부터 π/2 까지의 (sin t)^n 의 적분인 월리스 적분 W_n 을 정의하고, 부분적분으로 점화식과 닫힌 꼴을 구한다. (W_n)^2 을 π/(2(n + 1)) 과 π/(2n) 사이에 끼워 √n W_n 의 극한을 구하고, 월리스 곱과 중심 이항계수 C(2n, n) 의 양쪽 어림 1/√(1 + 1/(2n)) ≤ √(nπ) C(2n, n)/4^n ≤ 1 을 얻는다.
concepts:
  - wallis-integrals
  - values-of-wallis-integrals
  - limit-of-wallis-integrals
  - wallis-product
  - central-binomial-coefficient-and-wallis
  - wallis-integral-examples
---

이 단원의 주인공은 하나의 적분입니다. $0$ 이상인 정수 $n$에 대하여 $[0, \pi/2]$ 위에서 $(\sin t)^n$을 적분한 수 [[wallis-integrals|월리스 적분]] $W_n$입니다. $W_0 = \pi/2$, $W_1 = 1$이고, 사인의 거듭제곱 하나를 떼어 부분적분하면 $n W_n = (n - 1) W_{n-2}$라는 점화식이 나옵니다. 이 점화식에서 바로 이웃한 두 값의 곱 $n W_n W_{n-1}$이 $n$에 상관없이 $\pi/2$라는 사실이 따라 나오는데, 이 단원의 나머지는 모두 이 한 줄에서 나옵니다. 같은 적분을 $(\cos t)^n$으로 써도 된다는 코사인 꼴도 함께 둡니다.

[[values-of-wallis-integrals|월리스 적분의 값]]은 점화식을 풀어 닫힌 꼴을 줍니다. 짝수 첨자는 $W_{2n} = \frac{\pi}{2}\cdot\frac{C(2n, n)}{4^n}$이고 홀수 첨자는 유리수 $W_{2n+1} = \frac{4^n}{(2n+1)C(2n, n)}$입니다. 여기에 중심 이항계수 $C(2n, n)$이 나타나는데, $C(2n, n)/4^n$은 공정한 동전을 $2n$번 던져 앞면이 정확히 $n$번 나올 확률입니다. 짝수 첨자에만 $\pi$가 붙어 있다는 차이가 이 단원의 끝에서 $\pi$를 이항계수로 잡아내는 열쇠가 됩니다.

[[limit-of-wallis-integrals|월리스 적분의 어림과 극한]]은 $W_n$이 감소한다는 사실과 곱 $n W_n W_{n-1} = \pi/2$를 엮어, $(W_n)^2$을 $\frac{\pi}{2(n+1)}$과 $\frac{\pi}{2n}$ 사이에 끼웁니다. 두 끝의 비가 $1$로 가므로 $\sqrt{n}\,W_n$은 $\sqrt{\pi/2}$로 수렴합니다. 첨자가 $2n$, $2n + 1$처럼 등차로 움직이는 수열의 극한도 함께 진술합니다.

이웃한 두 월리스 적분은 거의 같으므로 그 비 $W_{2n+1}/W_{2n}$은 $1$에 가깝습니다. 이 비에 $\pi/2$를 곱한 것이 [[wallis-product|월리스 곱]]의 부분곱 $\frac{2}{1}\cdot\frac{2}{3}\cdot\frac{4}{3}\cdot\frac{4}{5}\cdots$이고, 따라서 이 곱은 $\pi/2$로 수렴합니다. 같은 비를 $C(2n, n)$으로 쓰면 [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]
$$
\frac{1}{\sqrt{1 + \frac{1}{2n}}} \le \sqrt{n\pi}\cdot\frac{C(2n, n)}{4^n} \le 1
$$
을 얻습니다. 동전을 $2n$번 던져 앞면과 뒷면이 반씩 나올 확률이 $1/\sqrt{n\pi}$에 아주 가깝다는 뜻입니다. 정수론의 [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]이 정수만으로 얻은 $4^n/(2n) \le C(2n, n) \le 4^n$보다 훨씬 좁은 범위입니다.

[[wallis-integral-examples|월리스 적분의 계산 예]]에서는 $W_2$부터 $W_7$까지의 값, 사인과 코사인의 거듭제곱이 섞인 적분, $C(10, 5) = 252$의 어림을 계산하고, 월리스 곱의 다섯째 항으로 $\pi$를 $3.002$와 $3.276$ 사이에 가둡니다.
