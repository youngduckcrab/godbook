---
written_by: Claude
status: reviewed
sources:
  - ref: mathlib4-fourier-gamma
    loc: "integral_cexp_quadratic (Mathlib/Analysis/SpecialFunctions/Gaussian/FourierTransform.lean:173–186) (이차식의 지수함수의 이상적분), Complex.deriv_Gamma_one_eq_integral_log (Mathlib/Analysis/SpecialFunctions/Gamma/Deriv.lean:68–70), Complex.deriv_Gamma_add_one (Deriv.lean:126–141) (감마함수의 1에서의 미분계수의 적분 꼴과 도함수의 점화식)"
  - ref: perez-marco-riemann-hypothesis
    loc: "p.4 (감마함수의 역수를 오일러 상수를 넣어 무한곱으로 쓴 식)"
added: 2026-12-22
---

:::exercise[로그의 거듭제곱의 이상적분]
$s$를 $\operatorname{Re} s > 0$인 복소수, $\lambda$를 양의 실수라 하자.

1. $(0, 1)$ 위의 다음 이상적분이 수렴하고
   $$
   \begin{aligned}
   &\int_0^1 (-\ln v)^{s-1}\,v^{\lambda - 1}\,dv \\
   &\quad = \lambda^{-s}\,\Gamma(s)
   \end{aligned}
   $$
   임을 보여라. $0 < v < 1$이면 $-\ln v > 0$이므로 $(-\ln v)^{s-1}$은 양수의 복소 거듭제곱이다.
2. $(0, 1)$ 위의 이상적분 $\int_0^1 (\ln v)^4\,v^2\,dv$와 $\int_0^1 \sqrt{-\ln v}\,dv$의 값을 구하여라.
:::

:::solution
1. $v$에서의 값이 $f(v) = (-\ln v)^{s-1}\,v^{\lambda - 1}$인 함수 $f : (0, 1) \to \mathbb{C}$는 연속이다. $\varphi(t) = \exp(-t)$로 정한 $\varphi : (0, \infty) \to \mathbb{R}$는 연속미분가능하고 순감소하며 값 전체의 집합이 $(0, 1)$이다. $-\ln \varphi(t) = t$이고 $|\varphi'(t)| = \exp(-t)$이므로
   $$
   \begin{aligned}
   &f(\varphi(t))\,|\varphi'(t)| \\
   &\ = t^{s-1}\exp\bigl(-(\lambda - 1)t\bigr) \\
   &\qquad \cdot \exp(-t) \\
   &\ = t^{s-1}\exp(-\lambda t)
   \end{aligned}
   $$
   이다. [[complex-gamma-function|복소 감마함수]]의 (6)에 의해 $(0, \infty)$ 위의 이 함수의 이상적분은 수렴하고 그 값은 $\lambda^{-s}\,\Gamma(s)$이다. [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (1)에 의해 $f$의 이상적분도 수렴하고 값이 같다.
2. $(\ln v)^4 = (-\ln v)^4$이므로 첫째는 $s = 5$, $\lambda = 3$인 경우이고, "복소 감마함수"의 (4)에 의해
   $$
   \int_0^1 (\ln v)^4\,v^2\,dv = \frac{4!}{3^5} = \frac{8}{81}
   $$
   이다. 둘째는 $s = \frac{3}{2}$, $\lambda = 1$인 경우이고, "복소 감마함수"의 (2), (4)에 의해
   $$
   \begin{aligned}
   \int_0^1 \sqrt{-\ln v}\,dv &= \Gamma\Bigl(\frac{3}{2}\Bigr) \\
   &= \frac{1}{2}\,\Gamma\Bigl(\frac{1}{2}\Bigr) \\
   &= \frac{\sqrt{\pi}}{2}
   \end{aligned}
   $$
   이다.
:::

:::exercise[실수부가 자연수인 점에서의 절댓값]
$y$를 $0$이 아닌 실수라 하자.

1. $|\Gamma(1 + iy)|^2 = \dfrac{\pi y}{\sinh(\pi y)}$임을 보여라.
2. $n$이 $0$ 이상인 정수이면
   $$
   \begin{aligned}
   &|\Gamma(n + 1 + iy)|^2 \\
   &\ = \frac{\pi y}{\sinh(\pi y)}\,(1 + y^2) \\
   &\qquad \cdot (4 + y^2) \cdots (n^2 + y^2)
   \end{aligned}
   $$
   임을 보여라. 오른쪽의 곱은 $k$번째 인수가 $k^2 + y^2$인 $n$개의 곱이고, $n = 0$이면 $1$이다.
:::

:::solution
1. $iy$는 정수가 아니므로 [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 (3)에 $s = iy$를 넣을 수 있다. $\exp(\pi i \cdot iy) = \exp(-\pi y)$이므로
   $$
   \begin{aligned}
   &\Gamma(iy)\,\Gamma(1 - iy) \\
   &\quad = \frac{2\pi i}{\exp(-\pi y) - \exp(\pi y)} \\
   &\quad = -\frac{\pi i}{\sinh(\pi y)}
   \end{aligned}
   $$
   이다. [[extended-gamma-function|감마함수의 연장과 극]]의 (2)의 (i)에 의해 $\Gamma(1 + iy) = iy\,\Gamma(iy)$이고, (iii)에 의해 $\Gamma(1 - iy) = \overline{\Gamma(1 + iy)}$이다. 따라서
   $$
   \begin{aligned}
   &|\Gamma(1 + iy)|^2 \\
   &\quad = \Gamma(1 + iy)\,\Gamma(1 - iy) \\
   &\quad = iy \cdot \Bigl(-\frac{\pi i}{\sinh(\pi y)}\Bigr) \\
   &\quad = \frac{\pi y}{\sinh(\pi y)}
   \end{aligned}
   $$
   이다.
2. "감마함수의 연장과 극"의 (2)의 (ii)에 $s = 1 + iy$, $N = n$을 넣으면
   $$
   \begin{aligned}
   &\Gamma(n + 1 + iy) \\
   &\ = (1 + iy)(2 + iy) \cdots (n + iy) \\
   &\qquad \cdot \Gamma(1 + iy)
   \end{aligned}
   $$
   이다. $|k + iy|^2 = k^2 + y^2$이므로 양쪽의 절댓값을 제곱하고 1번을 쓰면 된다.
:::

:::exercise[감마함수의 역수가 오른쪽에서 유계라는 주장]
다음 주장을 생각하자. "$\mathsf{G}$는 $1$ 이상인 실수 전체에서 유계이므로, $\operatorname{Re} s \ge 1$인 복소수 $s$ 전체에서도 유계이다."

1. $x$가 $1$ 이상인 실수이면 $0 < \mathsf{G}(x) \le e$임을 보여라. 곧 주장의 앞부분은 옳다.
2. $y$가 양의 실수이면
   $$
   \begin{aligned}
   |\mathsf{G}(1 + iy)|^2 &= \frac{\sinh(\pi y)}{\pi y} \\
   &\ge \frac{\pi^2 y^2}{12}
   \end{aligned}
   $$
   임을 보이고, 주장의 뒷부분이 틀렸음을 보여라.
:::

:::solution
1. $x \ge 1$이고 $t \ge 1$이면 $t^{x-1} \ge 1$이다. $t^{x-1}\exp(-t)$는 양수이므로 $(0, 1]$ 위의 이상적분을 버리면
   $$
   \begin{aligned}
   \Gamma(x) &\ge \int_1^\infty t^{x-1}\exp(-t)\,dt \\
   &\ge \int_1^\infty \exp(-t)\,dt \\
   &= \frac{1}{e}
   \end{aligned}
   $$
   이다. [[reciprocal-of-gamma-function|감마함수의 역수]]의 (3)에 의해 $\mathsf{G}(x) = 1/\Gamma(x)$이므로 $0 < \mathsf{G}(x) \le e$이다.
2. [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 (2)에 $s = iy$를 넣으면
   $$
   \begin{aligned}
   &\mathsf{G}(iy)\,\mathsf{G}(1 - iy) \\
   &\quad = \frac{\exp(-\pi y) - \exp(\pi y)}{2\pi i} \\
   &\quad = \frac{i\sinh(\pi y)}{\pi}
   \end{aligned}
   $$
   이다. [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (4)의 (i)과 (5)에 의해 $\mathsf{G}(iy) = iy\,\mathsf{G}(1 + iy)$이고 $\mathsf{G}(1 - iy) = \overline{\mathsf{G}(1 + iy)}$이므로, 양쪽을 $iy$로 나누면 등식이 된다.

   $u$가 양의 실수이면 [[exponential-power-series|지수함수의 멱급수]]의 (3)에 의해 $\exp(u) \ge 1 + \frac{u^3}{6}$이고 $\exp(-u) < 1$이므로
   $$
   \frac{\sinh u}{u} \ge \frac{1}{2u}\cdot\frac{u^3}{6} = \frac{u^2}{12}
   $$
   이다. $u = \pi y$를 넣으면 부등식이 된다.

   $M$이 양의 실수일 때 $y = 2M$으로 두면 $\pi^2 > 9$이므로
   $$
   |\mathsf{G}(1 + 2Mi)|^2 \ge \frac{4\pi^2 M^2}{12} > M^2
   $$
   이다. 곧 $|\mathsf{G}(1 + 2Mi)| > M$이고, $\mathsf{G}$는 실수부가 $1$인 직선 위에서도 유계가 아니다. 주장은 틀렸다.

[[complex-gamma-function|복소 감마함수]]의 (1)의 $|\Gamma(s)| \le \Gamma(\operatorname{Re} s)$를 역수로 옮기면 $|\mathsf{G}(s)| \ge \mathsf{G}(\operatorname{Re} s)$이다. 이것은 $|\mathsf{G}(s)|$를 아래에서 누르는 부등식이지 위에서 누르는 부등식이 아니다.
:::

:::exercise[이항계수를 붙인 부분분수의 합]
$m$을 $0$ 이상인 정수라 하고, $C(m, k)$를 [[binomial-coefficient|이항계수]]라 하자.

1. $\operatorname{Re} s > 0$이면
   $$
   \begin{aligned}
   &\sum_{k=0}^{m} \frac{(-1)^k\,C(m, k)}{s + k} \\
   &\quad = \frac{m!}{s(s + 1) \cdots (s + m)}
   \end{aligned}
   $$
   임을 보여라.
2. $0, -1, \dots, -m$이 아닌 모든 복소수 $s$에서 같은 등식이 성립함을 보여라.
3. 다음을 보여라.
   $$
   \begin{aligned}
   &\sum_{k=0}^{m} \frac{(-1)^k\,C(m, k)}{2k + 1} \\
   &\quad = \frac{4^m\,(m!)^2}{(2m + 1)!}
   \end{aligned}
   $$
:::

:::solution
1. [[binomial-theorem|이항정리]]의 (1)에 의해 $0 < v \le 1$에서
   $$
   \begin{aligned}
   &(1 - v)^m\,v^{s-1} \\
   &\quad = \sum_{k=0}^{m} (-1)^k\,C(m, k)\,v^{s+k-1}
   \end{aligned}
   $$
   이다. [[reciprocal-of-gamma-function|감마함수의 역수]]의 (1)의 (i)에서 $m = 0$으로 두고 $s$ 자리에 $s + k$를 넣으면
   $$
   \int_0^1 v^{s+k-1}\,dv = \frac{1}{s + k}
   $$
   이다. [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (5)에 의해 위의 등식을 $(0, 1]$에서 항마다 적분하면 왼쪽 합이 되고, "감마함수의 역수"의 (1)의 (i)에 의해 $(1 - v)^m\,v^{s-1}$의 이상적분은 오른쪽이다.
2. $0 \le k \le m$인 정수 $k$마다, $s, s + 1, \dots, s + m$에서 $s + k$를 뺀 $m$개의 곱을 $P_k(s)$로 쓰자. $P_k$는 복소 다항함수이므로
   $$
   \begin{aligned}
   Q(s) &= \sum_{k=0}^{m} (-1)^k\,C(m, k)\,P_k(s) \\
   &\quad - m!
   \end{aligned}
   $$
   로 정한 $Q : \mathbb{C} \to \mathbb{C}$도 복소 다항함수이고 정함수이다. 1번의 등식의 양쪽에 $s(s + 1) \cdots (s + m)$을 곱하면 $\operatorname{Re} s > 0$에서 $Q(s) = 0$이다. [[identity-theorem|일치 정리]]의 (3)에 의해 모든 복소수 $s$에서 $Q(s) = 0$이다. $s$가 $0, -1, \dots, -m$이 아니면 $s(s + 1) \cdots (s + m) \ne 0$이므로 이것으로 나누면 구하는 등식이 된다.
3. $s = \frac{1}{2}$을 넣으면 왼쪽은 구하는 합의 $2$배이고, $s + k = \frac{2k + 1}{2}$이므로 오른쪽은
   $$
   \frac{2^{m+1}\,m!}{1 \cdot 3 \cdots (2m + 1)}
   $$
   이다. 분모와 분자에 $2 \cdot 4 \cdots (2m) = 2^m\,m!$을 곱하면 분모는 $(2m + 1)!$이 되고 전체는
   $$
   \frac{2 \cdot 4^m\,(m!)^2}{(2m + 1)!}
   $$
   이다. $2$로 나누면 된다. $m = 0$이면 양쪽은 모두 $1$이다.
:::

:::exercise[거듭제곱을 곱한 감마함수와 두 감마함수의 곱의 유수]
$n$을 $0$ 이상인 정수라 하자.

1. $x$가 양의 실수일 때, $s$에서의 값이 $x^{-s}\,\Gamma(s)$인 함수의 $-n$에서의 유수를 구하고, $0$ 이상인 모든 정수 $n$에 걸친 이 유수들의 합을 구하여라.
2. $s$에서의 값이 $\Gamma(s)\,\Gamma\bigl(s + \frac{1}{2}\bigr)$인 함수의 $-\frac{n}{2}$에서의 유수가 $\dfrac{(-1)^n\,2^n\,\sqrt{\pi}}{n!}$임을 보여라.
3. $n = 2k$($k$는 $0$ 이상인 정수)일 때 2번의 값을 $\Gamma$의 $-k$에서의 유수와 $\Gamma\bigl(\frac{1}{2} - k\bigr)$에서 직접 구한 것과 견주어라.
:::

:::solution
세 물음 모두 [[computing-residues|유수의 계산]]의 (4)를 분자가 상수함수 $1$인 경우에 쓴다. 이렇게 얻는 것은 그 점을 가운데로 하는 작은 원판에서의 유수이고, [[residue|유수]]의 (2)에 의해 본래의 함수의 유수와 같다.

1. $q(s) = x^s\,\mathsf{G}(s)$로 두면 $q$는 정함수이고, $s$가 $0$ 이하의 정수가 아니면 $x^{-s}\,\Gamma(s) = 1/q(s)$이다. [[zeros-of-reciprocal-gamma|감마함수의 역수의 영점]]의 (1), (2)에 의해 $\mathsf{G}(-n) = 0$이고 $\mathsf{G}'(-n) = (-1)^n\,n!$이므로, 곱의 법칙에 의해 $q(-n) = 0$이고
   $$
   q'(-n) = x^{-n}\,(-1)^n\,n! \ne 0
   $$
   이다. 따라서 유수는
   $$
   \frac{1}{q'(-n)} = \frac{(-x)^n}{n!}
   $$
   이다. [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해 이 유수들의 합은 $\sum_{n=0}^{\infty} \frac{(-x)^n}{n!} = \exp(-x)$이다.
2. $q(s) = \mathsf{G}(s)\,\mathsf{G}\bigl(s + \frac{1}{2}\bigr)$로 두면 [[gamma-duplication-formula|감마함수의 배가 공식]]의 (1)에 의해
   $$
   q(s) = \frac{2^{2s-1}}{\sqrt{\pi}}\,\mathsf{G}(2s)
   $$
   이고, $2s$가 $0$ 이하의 정수가 아니면 $\Gamma(s)\,\Gamma\bigl(s + \frac{1}{2}\bigr) = 1/q(s)$이다. $q\bigl(-\frac{n}{2}\bigr) = 0$이고, 곱의 법칙과 연쇄법칙([[complex-derivative-rules|복소 미분의 법칙]]의 (2), (5))에 의해
   $$
   \begin{aligned}
   q'\Bigl(-\frac{n}{2}\Bigr) &= \frac{2^{-n-1}}{\sqrt{\pi}} \cdot 2\,\mathsf{G}'(-n) \\
   &= \frac{(-1)^n\,n!}{2^n\,\sqrt{\pi}}
   \end{aligned}
   $$
   이다. 이것은 $0$이 아니므로 유수는 그 역수
   $$
   \frac{(-1)^n\,2^n\,\sqrt{\pi}}{n!}
   $$
   이다.
3. $\frac{1}{2} - k$는 정수가 아니므로 $\mathsf{G}\bigl(\frac{1}{2} - k\bigr) \ne 0$이다. $q(s) = \mathsf{G}(s)\,\mathsf{G}\bigl(s + \frac{1}{2}\bigr)$에 곱의 법칙을 쓰면 $\mathsf{G}(-k) = 0$이므로
   $$
   q'(-k) = \mathsf{G}'(-k)\,\mathsf{G}\Bigl(\frac{1}{2} - k\Bigr)
   $$
   이고, 유수는 $\Gamma$의 $-k$에서의 유수와 $\Gamma\bigl(\frac{1}{2} - k\bigr)$의 곱이다. [[extended-gamma-function|감마함수의 연장과 극]]의 (3), (5)에 의해
   $$
   \begin{aligned}
   &\frac{(-1)^k}{k!} \cdot \frac{(-4)^k\,k!\,\sqrt{\pi}}{(2k)!} \\
   &\quad = \frac{4^k\,\sqrt{\pi}}{(2k)!}
   \end{aligned}
   $$
   이다. 2번의 값에 $n = 2k$를 넣은 것도 이 수이다.
:::

:::exercise[가우스 함수에 복소 지수함수를 곱한 이상적분]
1. 모든 복소수 $s$에서 이상적분
   $$
   \begin{aligned}
   &H(s) = \\
   &\ \int_{-\infty}^{\infty} \exp(-\pi t^2 + 2\pi s t)\,dt
   \end{aligned}
   $$
   가 절대수렴하고, 이렇게 정한 $H : \mathbb{C} \to \mathbb{C}$가 정함수임을 보여라.
2. 모든 복소수 $s$에서 $H(s) = \exp(\pi s^2)$임을 보여라.
3. 다음 두 이상적분의 값을 구하여라.
   $$
   \begin{gathered}
   \int_{-\infty}^{\infty} t\exp(-\pi t^2)\sinh(2\pi t)\,dt, \\
   \int_{-\infty}^{\infty} \exp(2\pi t - \pi t^2) \\
   \qquad\qquad \cdot \cos(2\pi t)\,dt
   \end{gathered}
   $$
:::

:::solution
1. $h(t, s) = \exp(-\pi t^2 + 2\pi s t)$로 정한 $h : \mathbb{R} \times \mathbb{C} \to \mathbb{C}$는 연속이고, $t$마다 $s$의 함수로서 [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)에 의해 정함수이다. $p$를 복소수라 하고 $R = |p| + 1$로 두자. $|s - p| < 1$이면 $|\operatorname{Re} s| \le R$이고, 모든 실수 $t$에서 $2R|t| \le \frac{t^2}{2} + 2R^2$이므로
   $$
   \begin{aligned}
   &|h(t, s)| \\
   &\ = \exp(-\pi t^2 + 2\pi t\operatorname{Re} s) \\
   &\ \le \exp(2\pi R^2)\exp\Bigl(-\frac{\pi t^2}{2}\Bigr)
   \end{aligned}
   $$
   이다. [[gaussian-integral|가우스 적분]]의 (5)에 의해 오른쪽의 $\mathbb{R}$ 위의 이상적분은 수렴한다. 따라서 [[holomorphic-improper-parameter-integral|매개변수에 대해 정칙인 이상적분]]의 (1)에 의해 $H(s)$의 이상적분은 절대수렴하고 $H$는 정함수이다.
2. $\xi$가 실수이면 [[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (2)에 의해
   $$
   \begin{aligned}
   &H(-i\xi) \\
   &\ = \int_{-\infty}^{\infty} \exp(-\pi t^2) \\
   &\qquad\qquad \cdot \exp(-2\pi i t\xi)\,dt \\
   &\ = \exp(-\pi \xi^2) \\
   &\ = \exp\bigl(\pi(-i\xi)^2\bigr)
   \end{aligned}
   $$
   이다. $H(s)$와 $\exp(\pi s^2)$은 정함수이고 실수부가 $0$인 모든 복소수에서 값이 같다. $0$은 그런 복소수 전체의 집합의 집적점이므로 [[identity-theorem|일치 정리]]의 (2)에 의해 두 함수는 $\mathbb{C}$ 전체에서 같다.
3. "매개변수에 대해 정칙인 이상적분"의 (3)에 의해
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} 2\pi t\exp(-\pi t^2 + 2\pi s t)\,dt \\
   &\quad = H'(s) = 2\pi s\exp(\pi s^2)
   \end{aligned}
   $$
   이다. $s = 1$에서의 식에서 $s = -1$에서의 식을 빼고 $4\pi$로 나누면 왼쪽의 피적분함수는 $t\exp(-\pi t^2)\sinh(2\pi t)$가 되므로
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} t\exp(-\pi t^2)\sinh(2\pi t)\,dt \\
   &\quad = \frac{2\pi\exp(\pi) + 2\pi\exp(\pi)}{4\pi} \\
   &\quad = \exp(\pi)
   \end{aligned}
   $$
   이다. 또 $s = 1 + i$이면 피적분함수의 실수부는 $\exp(-\pi t^2 + 2\pi t)\cos(2\pi t)$이고 $s^2 = 2i$이다. 따라서 둘째 이상적분의 값은 $\operatorname{Re}\exp(2\pi i) = 1$이다.
:::

:::exercise[감마함수의 1에서의 미분계수]
오일러–마스케로니 상수 $\gamma_E$는 [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]]의 것이고, $0$ 이상인 정수 $n$에 대하여 $\eta_n = \sum_{k=1}^{n} \frac{1}{k}$로 둔다($\eta_0 = 0$).

1. 자연수 $n$에 대하여
   $$
   \mathsf{G}_n'(1) = \frac{n + 1}{n}\,(\eta_{n+1} - \ln n)
   $$
   임을 보여라.
2. $\mathsf{G}'(1) = \gamma_E$이고
   $$
   \int_0^\infty (\ln t)\exp(-t)\,dt = -\gamma_E
   $$
   임을 보여라.
3. $0$ 이상인 모든 정수 $n$에서 $\Gamma'(n + 1) = n!\,(\eta_n - \gamma_E)$임을 보여라.
4. $\Gamma'\bigl(\frac{1}{2}\bigr) = -\sqrt{\pi}\,(\gamma_E + 2\ln 2)$임을 보여라.
:::

:::solution
1. $p_n(s) = s(s + 1) \cdots (s + n)$으로 두자. $0$ 이상인 모든 정수 $n$에서
   $$
   p_n'(1) = p_n(1)\,\eta_{n+1}
   $$
   임을 귀납으로 보인다. $n = 0$이면 $p_0(s) = s$이므로 양쪽이 $1$이다. $n$에서 성립하면 $p_{n+1}(s) = p_n(s)(s + n + 1)$이므로 곱의 법칙에 의해
   $$
   \begin{aligned}
   &p_{n+1}'(1) \\
   &\ = p_n'(1)(n + 2) + p_n(1) \\
   &\ = p_{n+1}(1)\Bigl(\eta_{n+1} + \frac{1}{n + 2}\Bigr) \\
   &\ = p_{n+1}(1)\,\eta_{n+2}
   \end{aligned}
   $$
   이다. 이제 $\mathsf{G}_n(s) = \frac{1}{n!}\,p_n(s)\,n^{-s}$이고, [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (1)에 의해 $n^{-s}$의 도함수는 $-(\ln n)\,n^{-s}$이다. $p_n(1) = (n + 1)!$이므로
   $$
   \begin{aligned}
   &\mathsf{G}_n'(1) \\
   &\ = \frac{1}{n!}\bigl(p_n'(1) - (\ln n)\,p_n(1)\bigr)n^{-1} \\
   &\ = \frac{n + 1}{n}\,(\eta_{n+1} - \ln n)
   \end{aligned}
   $$
   이다.
2. $\eta_{n+1} - \ln n = (\eta_n - \ln n) + \frac{1}{n + 1}$이므로 1번의 오른쪽은 $\gamma_E$로 수렴한다. [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (3)의 (ii)에 의해 $(\mathsf{G}_n)$은 $\mathsf{G}$로 국소적으로 고르게 수렴하므로, [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (2)에 의해
   $$
   \mathsf{G}'(1) = \lim_{n \to \infty} \mathsf{G}_n'(1) = \gamma_E
   $$
   이다. [[reciprocal-of-gamma-function|감마함수의 역수]]의 (3)에 의해 $\operatorname{Re} s > 0$에서 $\Gamma(s)\,\mathsf{G}(s) = 1$이다. 양쪽을 $1$에서 미분하면 $\Gamma'(1)\,\mathsf{G}(1) + \Gamma(1)\,\mathsf{G}'(1) = 0$이고, $\mathsf{G}(1) = \Gamma(1) = 1$이므로 $\Gamma'(1) = -\gamma_E$이다. [[complex-gamma-function|복소 감마함수]]의 (3)에 의해 이 수는 구하는 이상적분의 값이다.
3. "복소 감마함수"의 (4)의 $\Gamma(s + 1) = s\,\Gamma(s)$를 미분하면
   $$
   \Gamma'(s + 1) = \Gamma(s) + s\,\Gamma'(s)
   $$
   이다. $n = 0$인 경우는 2번이다. $n$에서 성립하면 $s = n + 1$을 넣어
   $$
   \begin{aligned}
   &\Gamma'(n + 2) \\
   &\quad = n! + (n + 1)\,n!\,(\eta_n - \gamma_E) \\
   &\quad = (n + 1)!\,(\eta_{n+1} - \gamma_E)
   \end{aligned}
   $$
   를 얻는다.
4. [[gamma-duplication-formula|감마함수의 배가 공식]]의 (2)에 의해 $\operatorname{Re} s > 0$에서
   $$
   \begin{aligned}
   &\Gamma(s)\,\Gamma\Bigl(s + \frac{1}{2}\Bigr) \\
   &\quad = 2^{1-2s}\,\sqrt{\pi}\,\Gamma(2s)
   \end{aligned}
   $$
   이다. 양쪽을 $\frac{1}{2}$에서 미분하자. 왼쪽의 미분계수는
   $$
   \begin{aligned}
   &\Gamma'\Bigl(\frac{1}{2}\Bigr)\Gamma(1) + \Gamma\Bigl(\frac{1}{2}\Bigr)\Gamma'(1) \\
   &\quad = \Gamma'\Bigl(\frac{1}{2}\Bigr) - \sqrt{\pi}\,\gamma_E
   \end{aligned}
   $$
   이고, 오른쪽의 미분계수는
   $$
   \begin{aligned}
   &\sqrt{\pi}\,\bigl(-2(\ln 2)\,\Gamma(1) + 2\,\Gamma'(1)\bigr) \\
   &\quad = -2\sqrt{\pi}\,(\ln 2 + \gamma_E)
   \end{aligned}
   $$
   이다. 두 값이 같으므로 $\Gamma'\bigl(\frac{1}{2}\bigr) = -\sqrt{\pi}\,(\gamma_E + 2\ln 2)$이다.
:::

:::exercise[감마함수의 세 배 공식]
자연수 $n$에 대하여
$$
c_n = \frac{(3n + 2)!}{3^{3n+3}\,(n!)^3\,n}
$$
으로 둔다.

1. 모든 복소수 $s$와 자연수 $n$에서
   $$
   \begin{aligned}
   &\mathsf{G}_n(s)\,\mathsf{G}_n\Bigl(s + \frac{1}{3}\Bigr)\,\mathsf{G}_n\Bigl(s + \frac{2}{3}\Bigr) \\
   &\quad = c_n\Bigl(3 + \frac{2}{n}\Bigr)^{3s}\,\mathsf{G}_{3n+2}(3s)
   \end{aligned}
   $$
   임을 보여라.
2. $s = \frac{1}{3}$을 넣어 $(c_n)$이 $\dfrac{1}{2\sqrt{3}\,\pi}$로 수렴함을 보여라.
3. $3s$가 $0$ 이하의 정수가 아니면
   $$
   \begin{aligned}
   &\Gamma(s)\,\Gamma\Bigl(s + \frac{1}{3}\Bigr)\,\Gamma\Bigl(s + \frac{2}{3}\Bigr) \\
   &\quad = 2\pi \cdot 3^{\frac{1}{2} - 3s}\,\Gamma(3s)
   \end{aligned}
   $$
   임을 보여라.
4. $n$번째 항이 $\dfrac{n\,(3n)!}{27^n\,(n!)^3}$인 수열이 $\dfrac{\sqrt{3}}{2\pi}$으로 수렴함을 보여라.
:::

:::solution
1. $0 \le k \le n$인 정수 $k$마다
   $$
   \begin{aligned}
   &(s + k)\Bigl(s + k + \frac{1}{3}\Bigr) \\
   &\qquad \cdot \Bigl(s + k + \frac{2}{3}\Bigr) \\
   &\ = \frac{1}{27}(3s + 3k)(3s + 3k + 1) \\
   &\qquad \cdot (3s + 3k + 2)
   \end{aligned}
   $$
   이다. $k$가 $0$부터 $n$까지일 때 $3k$, $3k + 1$, $3k + 2$는 $0$부터 $3n + 2$까지의 정수를 한 번씩 지나므로, 세 함수의 분자의 곱은
   $$
   \frac{3s(3s + 1) \cdots (3s + 3n + 2)}{3^{3n+3}}
   $$
   이다. $n$의 거듭제곱은 $n^{-s}\,n^{-s-1/3}\,n^{-s-2/3} = n^{-3s-1}$이다. 한편
   $$
   \begin{aligned}
   &3s(3s + 1) \cdots (3s + 3n + 2) \\
   &\ = (3n + 2)!\,(3n + 2)^{3s} \\
   &\qquad \cdot \mathsf{G}_{3n+2}(3s)
   \end{aligned}
   $$
   이다. 이것을 넣으면 왼쪽은
   $$
   \begin{aligned}
   &\frac{(3n + 2)!}{3^{3n+3}\,(n!)^3\,n} \\
   &\quad \cdot (3n + 2)^{3s}\,n^{-3s}\,\mathsf{G}_{3n+2}(3s)
   \end{aligned}
   $$
   이고, [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (3)의 (ii)에 의해 구하는 등식이다.
2. $s = \frac{1}{3}$일 때 왼쪽은 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (3)에 의해 $\mathsf{G}\bigl(\frac{1}{3}\bigr)\mathsf{G}\bigl(\frac{2}{3}\bigr)\mathsf{G}(1)$로 수렴한다. $\mathsf{G}(1) = 1$이고, [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 (5)와 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)에 의해
   $$
   \mathsf{G}\Bigl(\frac{1}{3}\Bigr)\mathsf{G}\Bigl(\frac{2}{3}\Bigr) = \frac{\sin(\pi/3)}{\pi} = \frac{\sqrt{3}}{2\pi}
   $$
   이다. 오른쪽은 $c_n\bigl(3 + \frac{2}{n}\bigr)\mathsf{G}_{3n+2}(1)$이고, $\mathsf{G}_{3n+2}(1) = \frac{3n + 3}{3n + 2}$이다. 곧
   $$
   c_n = \frac{\mathsf{G}_n\bigl(\frac{1}{3}\bigr)\,\mathsf{G}_n\bigl(\frac{2}{3}\bigr)\,\mathsf{G}_n(1)}{\bigl(3 + \frac{2}{n}\bigr)\cdot\frac{3n + 3}{3n + 2}}
   $$
   이고 분모는 $3$으로 수렴하므로 $(c_n)$은 $\frac{\sqrt{3}}{6\pi} = \frac{1}{2\sqrt{3}\,\pi}$로 수렴한다.
3. [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (2)에 의해 $x$에서의 값이 $x^{3s}$인 함수는 $3$에서 연속이므로 $\bigl(3 + \frac{2}{n}\bigr)^{3s}$은 $3^{3s}$으로 수렴한다. $\mathsf{G}_{3n+2}(3s)$는 $\mathsf{G}(3s)$로 수렴한다. 따라서 1번과 2번에서 $n$을 크게 하면 모든 복소수 $s$에서
   $$
   \begin{aligned}
   &\mathsf{G}(s)\,\mathsf{G}\Bigl(s + \frac{1}{3}\Bigr)\,\mathsf{G}\Bigl(s + \frac{2}{3}\Bigr) \\
   &\quad = \frac{3^{3s}}{2\sqrt{3}\,\pi}\,\mathsf{G}(3s)
   \end{aligned}
   $$
   이다. $3s$가 $0$ 이하의 정수가 아니면 [[zeros-of-reciprocal-gamma|감마함수의 역수의 영점]]의 (1)의 (i)에 의해 오른쪽은 $0$이 아니고, 따라서 왼쪽의 세 인수도 $0$이 아니다. 곧 $s$, $s + \frac{1}{3}$, $s + \frac{2}{3}$은 모두 $0$ 이하의 정수가 아니고, 양쪽의 역수를 쓰면
   $$
   \begin{aligned}
   &2\sqrt{3}\,\pi \cdot 3^{-3s}\,\Gamma(3s) \\
   &\quad = 2\pi \cdot 3^{\frac{1}{2} - 3s}\,\Gamma(3s)
   \end{aligned}
   $$
   이 구하는 곱이다.
4. $(3n + 2)! = (3n + 2)(3n + 1)\,(3n)!$이고 $3^{3n+3} = 27 \cdot 27^n$이므로
   $$
   \begin{aligned}
   &\frac{n\,(3n)!}{27^n\,(n!)^3} \\
   &\quad = \frac{27n^2}{(3n + 1)(3n + 2)}\,c_n
   \end{aligned}
   $$
   이다. 앞의 분수는 $3$으로 수렴하므로 2번에 의해 극한은 $\frac{3}{2\sqrt{3}\,\pi} = \frac{\sqrt{3}}{2\pi}$이다.
:::
