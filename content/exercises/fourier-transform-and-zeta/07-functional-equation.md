---
written_by: Claude
status: reviewed
sources:
  - ref: perez-marco-riemann-hypothesis
    loc: "2.3절 First proof of the functional equation, pp.11–12, 식 (2.1); 2.4절 Second proof of the functional equation, pp.12–13 (문제 '허수축 위의 제타 함수의 절댓값'이 쓰는 함수 방정식과, 문제 '적분을 나누는 자리를 바꾸기'가 1 대신 a 에서 나누는 세타 함수의 적분)"
added: 2026-12-22
---

:::exercise[s = 6 에서 시작하는 값들]
다음 값을 구하여라.

1. $\Upsilon(6)$과 $\Upsilon(-5)$
2. $\mathsf{W}(6)$과 $E(6)$. 여기서 $E(s) = s(s - 1)\,\mathsf{W}(s) + 1$은 [[entire-form-of-completed-zeta|극을 없앤 완비 제타 함수]]의 함수이다.
3. $\Gamma\bigl(-\frac{5}{2}\bigr)$과 $\zeta(-5)$
:::

:::solution
1. $\Gamma(3) = 2$이고 $\zeta(6) = \frac{\pi^6}{945}$이므로([[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 (4)) [[completed-zeta-function|완비 제타 함수]]의 (3)에 의해
   $$
   \begin{aligned}
   \Upsilon(6) &= \pi^{-3} \cdot 2 \cdot \frac{\pi^6}{945} \\
   &= \frac{2\pi^3}{945}
   \end{aligned}
   $$
   이다. "완비 제타 함수"의 (2)에 의해 $\Upsilon(-5) = \Upsilon(1 - 6)$도 같은 수이다.
2. $6 \cdot (1 - 6) = -30$이므로 "완비 제타 함수"의 (1)에 의해 $\Upsilon(6) = \mathsf{W}(6) + \frac{1}{30}$이고
   $$
   \mathsf{W}(6) = \frac{2\pi^3}{945} - \frac{1}{30}
   $$
   이다. "극을 없앤 완비 제타 함수"의 (2)의 (i)에 의해
   $$
   \begin{aligned}
   E(6) &= 6 \cdot 5 \cdot \Upsilon(6) \\
   &= \frac{60\pi^3}{945} = \frac{4\pi^3}{63}
   \end{aligned}
   $$
   이다.
3. [[extended-gamma-function|감마함수의 연장과 극]]의 (5)에 $k = 3$을 넣으면
   $$
   \begin{aligned}
   \Gamma\Bigl(-\frac{5}{2}\Bigr) &= \frac{(-4)^3 \cdot 3!\,\sqrt{\pi}}{6!} \\
   &= -\frac{8\sqrt{\pi}}{15}
   \end{aligned}
   $$
   이다. $-5$는 $0, -2, -4, \dots$ 가운데 어느 것도 아니므로 [[zeta-on-the-punctured-plane|제타 함수를 ℂ − {1} 로 넓히기]]의 (2)의 (ii)에 의해
   $$
   \Upsilon(-5) = \pi^{5/2}\,\Gamma\Bigl(-\frac{5}{2}\Bigr)\,\zeta(-5)
   $$
   이다. 오른쪽에서 $\zeta(-5)$ 앞의 수는 $-\frac{8\pi^3}{15}$이므로 1번에 의해
   $$
   \begin{aligned}
   \zeta(-5) &= \frac{2\pi^3}{945} \cdot \Bigl(-\frac{15}{8\pi^3}\Bigr) \\
   &= -\frac{1}{252}
   \end{aligned}
   $$
   이다.
:::

:::exercise[부호를 번갈아 붙인 세타 급수의 멜린 적분]
양의 실수 $t$에 대하여
$$
\begin{aligned}
A(t) &= \frac{\mathsf{T}(t) - 1}{2} \\
&\qquad - \bigl(\mathsf{T}(4t) - 1\bigr)
\end{aligned}
$$
로 두자.

1. $n$번째 항이 $(-1)^{n-1}\exp(-\pi n^2 t)$인 급수가 수렴하고 그 합이 $A(t)$임을 보여라.
2. $\operatorname{Re} s > 1$이면 다음 이상적분이 절대수렴하고
   $$
   \begin{aligned}
   &\int_0^\infty A(t)\,t^{s/2 - 1}\,dt \\
   &\ = (1 - 2^{1-s})\,\pi^{-s/2} \\
   &\qquad \cdot \Gamma\Bigl(\frac{s}{2}\Bigr)\,\zeta(s)
   \end{aligned}
   $$
   임을 보여라.
3. $\int_0^\infty A(t)\,dt$와 $\int_0^\infty t\,A(t)\,dt$의 값을 구하여라.
:::

:::solution
1. $a_n = \exp(-\pi n^2 t)$로 두자. [[theta-function|세타 함수]]의 정의에 의해 $\sum_{n=1}^{\infty} a_n = \frac{\mathsf{T}(t) - 1}{2}$이고, $a_{2m} = \exp(-\pi m^2 \cdot 4t)$이므로 $\sum_{m=1}^{\infty} a_{2m} = \frac{\mathsf{T}(4t) - 1}{2}$이다. $|(-1)^{n-1}a_n| = a_n$이므로 [[sum-of-a-series|급수의 합의 기호]]의 (5)에 의해 $(-1)^{n-1}a_n$의 급수는 수렴한다. 모든 자연수 $M$에서
   $$
   \begin{aligned}
   &\sum_{n=1}^{2M} (-1)^{n-1}a_n \\
   &\quad = \sum_{n=1}^{2M} a_n - 2\sum_{m=1}^{M} a_{2m}
   \end{aligned}
   $$
   이다. 짝수 번째 항의 부호를 $+$에서 $-$로 바꾸면 그 항의 두 배가 빠지기 때문이다. $M$을 크게 하면 오른쪽은 $\frac{\mathsf{T}(t) - 1}{2} - (\mathsf{T}(4t) - 1) = A(t)$로 수렴한다. 왼쪽은 수렴하는 급수의 부분합의 부분수열이므로 급수의 합으로 수렴한다. 두 극한이 같다.
2. $f(t) = (\mathsf{T}(t) - 1)\,t^{s/2 - 1}$로 두자. [[mellin-transform-of-theta-function|세타 함수의 멜린 적분]]의 (2)에 의해 $f$의 $(0, \infty)$ 위의 이상적분은 절대수렴하고, $\int_0^\infty f(t)\,dt$는 $2\pi^{-s/2}\,\Gamma\bigl(\frac{s}{2}\bigr)\zeta(s)$이다. [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (3)에 의해
   $$
   \begin{aligned}
   f(4t) &= 4^{s/2 - 1}\bigl(\mathsf{T}(4t) - 1\bigr) \\
   &\qquad \cdot t^{s/2 - 1}, \\
   4^{s/2 - 1} &= \frac{2^s}{4}
   \end{aligned}
   $$
   이다. $f$는 연속이므로("세타 함수"의 (4)) [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)의 (i)에 의해 $\int_0^\infty f(4t)\,dt = \frac{1}{4}\int_0^\infty f(t)\,dt$이고, 따라서
   $$
   \begin{aligned}
   &\int_0^\infty \bigl(\mathsf{T}(4t) - 1\bigr)\,t^{s/2 - 1}\,dt \\
   &\quad = 2^{-s}\int_0^\infty f(t)\,dt
   \end{aligned}
   $$
   이다. $|f|$에 같은 치환을 쓰면 이 이상적분도 절대수렴한다. [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (5)와 (6)에 의해 구하는 이상적분은 절대수렴하고 그 값은
   $$
   \begin{aligned}
   &\Bigl(\frac{1}{2} - 2^{-s}\Bigr)\int_0^\infty f(t)\,dt \\
   &\ = (1 - 2^{1-s})\,\pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)\,\zeta(s)
   \end{aligned}
   $$
   이다.
3. $s = 2$를 넣으면 $t^{s/2 - 1} = 1$이고 $\Gamma(1) = 1$, $\zeta(2) = \frac{\pi^2}{6}$이므로
   $$
   \int_0^\infty A(t)\,dt = \frac{1}{2} \cdot \frac{1}{\pi} \cdot \frac{\pi^2}{6} = \frac{\pi}{12}
   $$
   이다. $s = 4$를 넣으면 $t^{s/2 - 1} = t$이고 $\Gamma(2) = 1$, $\zeta(4) = \frac{\pi^4}{90}$이므로
   $$
   \begin{aligned}
   \int_0^\infty t\,A(t)\,dt &= \frac{7}{8} \cdot \frac{1}{\pi^2} \cdot \frac{\pi^4}{90} \\
   &= \frac{7\pi^2}{720}
   \end{aligned}
   $$
   이다. 제타 함수의 값은 [[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 (4)이다.
:::

:::exercise[실수에서 W 가 가장 작은 점]
실수 $x$에서 $\mathsf{W}(x)$는 실수이다([[theta-tail-integral|1 부터의 세타 적분]]의 (4)).

1. $x$, $y$가 실수이고 $\bigl|x - \frac{1}{2}\bigr| < \bigl|y - \frac{1}{2}\bigr|$이면 $\mathsf{W}(x) < \mathsf{W}(y)$임을 보여라.
2. $\mathsf{W}$는 실수 가운데 $\frac{1}{2}$에서만 최솟값을 갖고, 그 값은 $0 < \mathsf{W}\bigl(\frac{1}{2}\bigr) < \frac{1}{30}$을 만족함을 보여라.
3. $-4 < \Upsilon\bigl(\frac{1}{2}\bigr) < -4 + \frac{1}{30}$이고 $\zeta\bigl(\frac{1}{2}\bigr) < 0$임을 보여라.
:::

:::solution
1. $r = \bigl|x - \frac{1}{2}\bigr|$로 두자. $\frac{x}{2} - 1 = -\frac{3}{4} + \frac{1}{2}\bigl(x - \frac{1}{2}\bigr)$이고 $\frac{1 - x}{2} - 1 = -\frac{3}{4} - \frac{1}{2}\bigl(x - \frac{1}{2}\bigr)$이므로, $x - \frac{1}{2}$의 부호와 관계없이 $t \ge 1$에서
   $$
   \begin{aligned}
   &t^{x/2 - 1} + t^{(1 - x)/2 - 1} \\
   &\quad = t^{-3/4}\bigl(t^{r/2} + t^{-r/2}\bigr)
   \end{aligned}
   $$
   이다. $r' = \bigl|y - \frac{1}{2}\bigr|$로 두면 $0 \le r < r'$이다. $t > 1$이면 $a = t^{r/2}$, $b = t^{r'/2}$는 $1 \le a < b$를 만족하므로
   $$
   \begin{aligned}
   &\Bigl(b + \frac{1}{b}\Bigr) - \Bigl(a + \frac{1}{a}\Bigr) \\
   &\quad = (b - a)\Bigl(1 - \frac{1}{ab}\Bigr) > 0
   \end{aligned}
   $$
   이다. $t = 1$이면 두 값이 같다. $\mathsf{T}(t) - 1 > 0$이므로([[theta-function|세타 함수]]의 (1)) $\mathsf{W}(y) - \mathsf{W}(x)$는, $[1, \infty)$에서 $0$ 이상이고 $t > 1$에서 양수인 연속함수
   $$
   \begin{aligned}
   h(t) &= \frac{1}{2}\bigl(\mathsf{T}(t) - 1\bigr)\,t^{-3/4} \\
   &\ \cdot \bigl(t^{r'/2} + t^{-r'/2} \\
   &\qquad - t^{r/2} - t^{-r/2}\bigr)
   \end{aligned}
   $$
   의 이상적분이다. $h$는 $[2, 3]$에서 양수인 최솟값 $m$을 가지므로([[extreme-value-theorem|최대·최소 정리]]의 (2)) 그 이상적분은 $\int_2^3 h \ge m > 0$ 이상이다.
2. $x \ne \frac{1}{2}$이면 $0 = \bigl|\frac{1}{2} - \frac{1}{2}\bigr| < \bigl|x - \frac{1}{2}\bigr|$이므로 1번에 의해 $\mathsf{W}\bigl(\frac{1}{2}\bigr) < \mathsf{W}(x)$이다. $0 < \mathsf{W}\bigl(\frac{1}{2}\bigr)$은 "1 부터의 세타 적분"의 (4)이다. 또 $\Upsilon(2) = \pi^{-1}\,\Gamma(1)\,\zeta(2) = \frac{\pi}{6}$이고 $\frac{1}{2(1 - 2)} = -\frac{1}{2}$이므로([[completed-zeta-function|완비 제타 함수]]의 (3)과 (1), [[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 (4)) $\mathsf{W}(2) = \frac{\pi}{6} - \frac{1}{2}$이다. $\pi < \frac{16}{5}$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3))
   $$
   \begin{aligned}
   \mathsf{W}\Bigl(\frac{1}{2}\Bigr) &< \mathsf{W}(2) \\
   &< \frac{16}{30} - \frac{1}{2} = \frac{1}{30}
   \end{aligned}
   $$
   이다.
3. $\frac{1}{2}\bigl(1 - \frac{1}{2}\bigr) = \frac{1}{4}$이므로 "완비 제타 함수"의 (1)에 의해 $\Upsilon\bigl(\frac{1}{2}\bigr) = \mathsf{W}\bigl(\frac{1}{2}\bigr) - 4$이고, 2번에서 앞의 부등식이 나온다. [[zeta-on-the-punctured-plane|제타 함수를 ℂ − {1} 로 넓히기]]의 (2)의 (ii)에 의해
   $$
   \Upsilon\Bigl(\frac{1}{2}\Bigr) = \pi^{-1/4}\,\Gamma\Bigl(\frac{1}{4}\Bigr)\,\zeta\Bigl(\frac{1}{2}\Bigr)
   $$
   이다. $\pi^{-1/4} > 0$이고, $\Gamma\bigl(\frac{1}{4}\bigr)$은 양수인 함수의 이상적분이라 $0$ 이상이며 $0$이 아니므로([[extended-gamma-function|감마함수의 연장과 극]]의 (1)의 (ii)) 양수이다. 왼쪽이 음수이므로 $\zeta\bigl(\frac{1}{2}\bigr) < 0$이다.
:::

:::exercise[허수축 위의 제타 함수의 절댓값]
$y$를 $0$이 아닌 실수라 하자.

1. 다음 두 등식을 보여라.
   $$
   \begin{aligned}
   &\Bigl|\Gamma\Bigl(\frac{iy}{2}\Bigr)\Bigr|^2 \\
   &\quad = \frac{4\pi}{y\,(\exp(\frac{\pi y}{2}) - \exp(-\frac{\pi y}{2}))}, \\
   &\Bigl|\Gamma\Bigl(\frac{1 - iy}{2}\Bigr)\Bigr|^2 \\
   &\quad = \frac{2\pi}{\exp(\frac{\pi y}{2}) + \exp(-\frac{\pi y}{2})}
   \end{aligned}
   $$
2. 다음을 보여라.
   $$
   \begin{aligned}
   &|\zeta(iy)|^2 \\
   &\ = \frac{y}{2\pi} \cdot \frac{\exp(\frac{\pi y}{2}) - \exp(-\frac{\pi y}{2})}{\exp(\frac{\pi y}{2}) + \exp(-\frac{\pi y}{2})} \\
   &\qquad \cdot |\zeta(1 + iy)|^2
   \end{aligned}
   $$
3. $\zeta(iy) \ne 0$이고 $|\zeta(iy)| < \sqrt{\frac{|y|}{2\pi}}\;|\zeta(1 + iy)|$임을 보여라.
:::

:::solution
$X = \exp\bigl(\frac{\pi y}{2}\bigr)$로 두면 $X$는 $1$이 아닌 양수이고 $\exp\bigl(-\frac{\pi y}{2}\bigr) = \frac{1}{X}$이다.

1. $\pi i \cdot \frac{iy}{2} = -\frac{\pi y}{2}$이다. $\frac{iy}{2}$는 정수가 아니므로 [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 (3)에 의해
   $$
   \begin{aligned}
   &\Gamma\Bigl(\frac{iy}{2}\Bigr)\,\Gamma\Bigl(1 - \frac{iy}{2}\Bigr) \\
   &\quad = \frac{2\pi i}{\frac{1}{X} - X}
   \end{aligned}
   $$
   이다. [[extended-gamma-function|감마함수의 연장과 극]]의 (2)의 (i)과 (iii)에 의해
   $$
   \begin{aligned}
   \Gamma\Bigl(1 - \frac{iy}{2}\Bigr) &= -\frac{iy}{2}\,\Gamma\Bigl(-\frac{iy}{2}\Bigr) \\
   &= -\frac{iy}{2}\,\overline{\Gamma\Bigl(\frac{iy}{2}\Bigr)}
   \end{aligned}
   $$
   이므로 $-\frac{iy}{2}\,\bigl|\Gamma\bigl(\frac{iy}{2}\bigr)\bigr|^2 = -\frac{2\pi i}{X - 1/X}$이고, 양쪽을 $-\frac{iy}{2}$로 나누면 첫째 등식이다.

   "사인의 곱과 반사 공식"의 (4)에 $s = \frac{iy}{2}$를 넣으면 $\frac{iy}{2} + \frac{1}{2}$이 정수가 아니므로
   $$
   \begin{aligned}
   &\Gamma\Bigl(\frac{1 + iy}{2}\Bigr)\,\Gamma\Bigl(\frac{1 - iy}{2}\Bigr) \\
   &\quad = \frac{2\pi}{X + \frac{1}{X}}
   \end{aligned}
   $$
   이다. 두 인수는 서로 켤레이므로 왼쪽은 $\bigl|\Gamma\bigl(\frac{1 - iy}{2}\bigr)\bigr|^2$이다.
2. $iy$는 $0$도 $1$도 아니고 실수가 아니므로 [[functional-equation-of-zeta|제타 함수의 함수 방정식]]의 (2)를 쓸 수 있다. $|\pi^{-iy/2}| = 1$이고 $|\pi^{-(1 - iy)/2}| = \pi^{-1/2}$이므로([[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (2)) 절댓값의 제곱을 비교하면
   $$
   \begin{aligned}
   &\Bigl|\Gamma\Bigl(\frac{iy}{2}\Bigr)\Bigr|^2\,|\zeta(iy)|^2 \\
   &\ = \frac{1}{\pi}\,\Bigl|\Gamma\Bigl(\frac{1 - iy}{2}\Bigr)\Bigr|^2 \\
   &\qquad \cdot |\zeta(1 - iy)|^2
   \end{aligned}
   $$
   이다. $\zeta(1 - iy) = \overline{\zeta(1 + iy)}$이므로([[zeta-on-the-punctured-plane|제타 함수를 ℂ − {1} 로 넓히기]]의 (5)) $|\zeta(1 - iy)| = |\zeta(1 + iy)|$이다. 1번의 값을 넣으면
   $$
   \begin{aligned}
   &|\zeta(iy)|^2 \\
   &\ = \frac{1}{\pi} \cdot \frac{2\pi}{X + \frac{1}{X}} \cdot \frac{y\,(X - \frac{1}{X})}{4\pi} \\
   &\qquad \cdot |\zeta(1 + iy)|^2
   \end{aligned}
   $$
   이고, 정리하면 구하는 등식이다.
3. $y > 0$이면 $X > \frac{1}{X} > 0$이고 $y < 0$이면 $0 < X < \frac{1}{X}$이므로, 어느 쪽이든 $y\bigl(X - \frac{1}{X}\bigr) > 0$이고 $\bigl|X - \frac{1}{X}\bigr| < X + \frac{1}{X}$이다. [[zeta-nonvanishing-on-the-line|직선 Re s = 1 위에서 제타 함수는 0이 아니다]]의 (1)에 의해 $\zeta(1 + iy) \ne 0$이므로 2번의 오른쪽은 양수이고 $\frac{|y|}{2\pi}\,|\zeta(1 + iy)|^2$보다 작다. 제곱근을 취하면 된다.

두 직선 $\operatorname{Re} s = 0$과 $\operatorname{Re} s = 1$은 함수 방정식이 서로 옮기는 직선이다. 한쪽에서 $0$이 아니라는 사실이 다른 쪽으로 넘어왔다.
:::

:::exercise[적분을 나누는 자리를 바꾸기]
$s$를 $0$도 $1$도 아닌 복소수, $a$를 양의 실수라 하고
$$
\begin{aligned}
\Phi(a) &= \frac{1}{2}\int_a^\infty \bigl(\mathsf{T}(t) - 1\bigr)\,t^{s/2 - 1}\,dt \\
&\ + \frac{1}{2}\int_{1/a}^\infty \bigl(\mathsf{T}(t) - 1\bigr) \\
&\qquad\qquad \cdot t^{(1 - s)/2 - 1}\,dt \\
&\ - \frac{a^{s/2}}{s} - \frac{a^{-(1 - s)/2}}{1 - s}
\end{aligned}
$$
로 두자.

1. 두 이상적분이 모두 수렴함을 보여라.
2. $\Phi$의 도함수가 $(0, \infty)$에서 $0$임을 보여라.
3. 모든 양의 실수 $a$에서 $\Phi(a) = \Upsilon(s)$임을 보여라.
:::

:::solution
$u(t) = (\mathsf{T}(t) - 1)\,t^{s/2 - 1}$, $w(t) = (\mathsf{T}(t) - 1)\,t^{(1 - s)/2 - 1}$로 두자. 둘 다 $(0, \infty)$에서 연속이다([[theta-function|세타 함수]]의 (4), [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (2)).

1. [[theta-tail-integral|1 부터의 세타 적분]]의 (1)에 의해 $\int_1^\infty u$가 수렴하고, 같은 번호를 $1 - s$에 쓰면 $\int_1^\infty w$도 수렴한다. 연속함수는 두 양수 사이에서 적분가능하므로 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (7)에 의해 $\int_a^\infty u$와 $\int_{1/a}^\infty w$도 수렴한다. 이때 방향 있는 적분으로
   $$
   \begin{aligned}
   \int_a^\infty u &= \int_1^\infty u - \int_1^a u, \\
   \int_{1/a}^\infty w &= \int_1^\infty w - \int_1^{1/a} w
   \end{aligned}
   $$
   이다.
2. 1번의 등식과 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]], 실수부와 허수부마다 쓴 연쇄 법칙에 의해 $\Phi$의 처음 두 항의 도함수는 차례로
   $$
   -\frac{1}{2}\,u(a), \qquad \frac{1}{2a^2}\,w\Bigl(\frac{1}{a}\Bigr)
   $$
   이다. [[theta-transformation-formula|세타 함수의 변환식]]의 (1)에 의해 $\mathsf{T}\bigl(\frac{1}{a}\bigr) = a^{1/2}\,\mathsf{T}(a)$이고, $a$의 지수를 모으면 $-2 - \frac{1 - s}{2} + 1 = \frac{s - 3}{2}$이므로
   $$
   \begin{aligned}
   &\frac{1}{2a^2}\,w\Bigl(\frac{1}{a}\Bigr) \\
   &\ = \frac{1}{2}\bigl(a^{1/2}\,\mathsf{T}(a) - 1\bigr)\,a^{(s - 3)/2} \\
   &\ = \frac{1}{2}\,\mathsf{T}(a)\,a^{s/2 - 1} - \frac{1}{2}\,a^{(s - 3)/2}
   \end{aligned}
   $$
   이다. 여기에 $-\frac{1}{2}u(a) = -\frac{1}{2}\,\mathsf{T}(a)\,a^{s/2 - 1} + \frac{1}{2}\,a^{s/2 - 1}$을 더하면 세타 함수가 지워지고
   $$
   \frac{1}{2}\,a^{s/2 - 1} - \frac{1}{2}\,a^{(s - 3)/2}
   $$
   이 남는다. $\Phi$의 나머지 두 항은 $-\frac{1}{s}a^{s/2}$과 $-\frac{1}{1 - s}a^{(s - 1)/2}$이고, "양수의 복소 거듭제곱의 미분과 적분"의 (2)에 의해 도함수는 차례로
   $$
   -\frac{1}{2}\,a^{s/2 - 1}, \qquad \frac{1}{2}\,a^{(s - 3)/2}
   $$
   이다. 모두 더하면 $0$이다.
3. [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (7)에 의해 $\Phi$는 상수함수이다. $a = 1$이면 두 이상적분의 합의 절반은 $\mathsf{W}(s)$이고 나머지는 $-\frac{1}{s} - \frac{1}{1 - s}$이므로 $\Phi(1) = \Upsilon(s)$이다.

나누는 자리로 $1$을 고른 것은 두 적분의 범위가 같아져 대칭이 눈에 보이기 때문이고, 값은 어디서 나누어도 같다.
:::

:::exercise[함수 방정식과 극만으로 제타 함수가 정해진다는 주장]
$c$를 실수라 하고 $1$이 아닌 복소수 $s$에서
$$
\begin{aligned}
g_c(s) = \bigl(1 + c\,s(1 - s)\bigr)\,\zeta(s)
\end{aligned}
$$
로 정한 함수를 $g_c : \mathbb{C} - \{1\} \to \mathbb{C}$라 하자.

1. $g_c$는 정칙함수이고, $1$은 $g_c$의 단순극이며 $\operatorname{Res}(g_c, 1) = 1$임을 보여라.
2. $1$이 아닌 모든 $s$에서 $\overline{g_c(s)} = g_c(\overline{s})$임을 보여라. 또 $0$도 $1$도 아닌 모든 $s$에서, [[functional-equation-of-zeta|제타 함수의 함수 방정식]]의 (1)의 $\zeta$를 $g_c$로 바꾼 등식이 성립함을 보여라.
3. $c \ne 0$이면 $g_c \ne \zeta$임을 보여라. 또 $\frac{1}{4}$이 $g_c$의 영점이 되는 $c$를 구하고, 그때 $\frac{3}{4}$도 $g_c$의 영점임을 보여라.
4. "$\mathbb{C} - \{1\}$ 위의 정칙함수 가운데 1번과 2번의 성질을 모두 갖는 것은 $\zeta$뿐이다"는 주장이 거짓임을 확인하고, $\zeta$를 하나로 정하는 조건 하나를 이 단원의 항목에서 찾아라.
:::

:::solution
$p(s) = 1 + c\,s(1 - s)$로 두면 $p$는 정함수이고 $p(1 - s) = p(s)$, $p(0) = p(1) = 1$이다.

1. $g_c = p\,\zeta$는 정칙함수의 곱이므로 정칙함수이다([[complex-derivative-rules|복소 미분의 법칙]]의 (2)). [[zeta-on-the-punctured-plane|제타 함수를 ℂ − {1} 로 넓히기]]의 (3)에 의해 $1$은 $\zeta$의 단순극이고 $p(1) = 1 \ne 0$이므로, [[pole-and-its-order|극과 극의 위수]]의 (4)에 의해 $1$은 $g_c$의 단순극이다. [[computing-residues|유수의 계산]]의 (3)에 의해
   $$
   \begin{aligned}
   &\operatorname{Res}(g_c, 1) \\
   &\ = \lim_{s \to 1} p(s)\,(s - 1)\,\zeta(s) \\
   &\ = p(1)\operatorname{Res}(\zeta, 1) = 1
   \end{aligned}
   $$
   이다.
2. $c$가 실수이므로 $\overline{p(s)} = p(\overline{s})$이고, "제타 함수를 ℂ − {1} 로 넓히기"의 (5)와 곱하면 앞의 등식이다. 뒤의 등식은 "제타 함수의 함수 방정식"의 (1)의 양쪽에 $p(s) = p(1 - s)$를 곱한 것이다.
3. $c \ne 0$이면 $p(2) = 1 - 2c \ne 1$이고 $\zeta(2) \ne 0$이므로 $g_c(2) \ne \zeta(2)$이다. $\frac{1}{4} \cdot \frac{3}{4} = \frac{3}{16}$이므로 $p\bigl(\frac{1}{4}\bigr) = 0$인 것은 정확히 $c = -\frac{16}{3}$일 때이다. $c$가 이 값이 아니면 $g_c\bigl(\frac{1}{4}\bigr)$은 $0$이 아닌 수에 $\zeta\bigl(\frac{1}{4}\bigr)$을 곱한 것이다. [[entire-form-of-completed-zeta|극을 없앤 완비 제타 함수]]의 (4)와 (2)의 (ii)에 의해 $\zeta\bigl(\frac{1}{4}\bigr) \ne 0$이므로 그때 $\frac{1}{4}$은 영점이 아니다. 따라서 구하는 $c$는 $-\frac{16}{3}$ 하나이다. 이때 $p\bigl(\frac{3}{4}\bigr) = p\bigl(\frac{1}{4}\bigr) = 0$이므로 $\frac{3}{4}$도 $g_c$의 영점이다.
4. $c \ne 0$인 $g_c$는 1번과 2번의 성질을 모두 갖지만 $\zeta$가 아니므로 주장은 거짓이다. 하나로 정하는 조건은 "제타 함수를 ℂ − {1} 로 넓히기"의 (1)의 (iii)에 있다. $\mathbb{C} - \{1\}$ 위의 정칙함수가 $1 < \operatorname{Re} s$에서 급수의 합 $\sum_{n=1}^{\infty} n^{-s}$과 같으면 그 함수는 $\zeta$이다. 위의 $g_c$는 $c \ne 0$이면 $s = 2$에서 이 조건을 어긴다.

3번의 함수는 함수 방정식을 만족하면서 $\operatorname{Re} s = \frac{1}{2}$ 위에 있지 않은 두 점에서 $0$이 된다. 함수 방정식만 써서는 영점이 놓인 자리에 대해 대칭보다 많은 것을 알 수 없다.
:::
