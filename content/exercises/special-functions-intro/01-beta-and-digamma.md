---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[길이가 세 배인 올림 계승]
$a$는 복소수이고 $n$은 $0$ 이상인 정수이다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   a^{\overline{3n}} &= 27^n \Bigl(\frac{a}{3}\Bigr)^{\overline{n}} \\
   &\quad \cdot \Bigl(\frac{a + 1}{3}\Bigr)^{\overline{n}} \Bigl(\frac{a + 2}{3}\Bigr)^{\overline{n}}
   \end{aligned}
   $$
2. 다음 극한을 구하여라.
   $$
   \lim_{n \to \infty} \frac{n\,(3n)!}{27^n\,(n!)^3}
   $$
:::

:::solution
**1.** $n$에 대한 수학적 귀납법을 쓴다. $n = 0$이면 양쪽이 모두 빈 곱 $1$이다. $n$에서 성립한다고 하자. [[rising-factorial|올림 계승]]의 (1)을 세 번 쓰면
$$
\begin{aligned}
a^{\overline{3n+3}} &= a^{\overline{3n}}\,(a + 3n) \\
&\quad \cdot (a + 3n + 1)(a + 3n + 2)
\end{aligned}
$$
이다. 뒤의 세 인수는 차례로 $3\bigl(\frac{a}{3} + n\bigr)$, $3\bigl(\frac{a + 1}{3} + n\bigr)$, $3\bigl(\frac{a + 2}{3} + n\bigr)$이다. 귀납 가정을 넣고 올림 계승의 (1)로 각 인수를 해당하는 올림 계승에 붙이면 $n + 1$에서의 등식이 된다.

**2.** 1에 $a = 1$을 넣자. $1^{\overline{3n}} = (3n)!$이고 $1^{\overline{n}} = n!$이므로(올림 계승의 (1))
$$
(3n)! = 27^n \Bigl(\frac{1}{3}\Bigr)^{\overline{n}} \Bigl(\frac{2}{3}\Bigr)^{\overline{n}} n!
$$
이다. 따라서 자연수 $n$에서
$$
\begin{aligned}
&\frac{n\,(3n)!}{27^n\,(n!)^3} \\
&\quad = \frac{(1/3)^{\overline{n}}}{1^{\overline{n}}}\,n^{2/3} \cdot \frac{(2/3)^{\overline{n}}}{1^{\overline{n}}}\,n^{1/3}
\end{aligned}
$$
이다. 올림 계승의 (7)을 $b = 1$, $a = \frac{1}{3}$과 $a = \frac{2}{3}$에 쓰면 두 인수는 각각 $\Gamma(1)\,\mathsf{G}\bigl(\frac{1}{3}\bigr)$, $\Gamma(1)\,\mathsf{G}\bigl(\frac{2}{3}\bigr)$로 수렴한다. $\Gamma(1) = 1$이고 [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 (5)에 의해 $\Gamma\bigl(\frac{1}{3}\bigr)\Gamma\bigl(\frac{2}{3}\bigr) = \pi/\sin\frac{\pi}{3}$이며, [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)에 의해 $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$이다. 곱의 극한은 극한의 곱이므로([[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (2)) 구하는 극한은
$$
\begin{aligned}
\mathsf{G}\Bigl(\frac{1}{3}\Bigr)\,\mathsf{G}\Bigl(\frac{2}{3}\Bigr) &= \frac{1}{\pi}\sin\frac{\pi}{3} \\
&= \frac{\sqrt{3}}{2\pi}
\end{aligned}
$$
이다.
:::

:::exercise[안쪽에 거듭제곱이 있는 베타 적분]
1. $m$, $q \in \mathbb{H}_0$이고 $p$가 양의 실수이면 $(0, 1)$ 위의 다음 이상적분이 수렴하고
   $$
   \begin{aligned}
   &\int_0^1 x^{m-1}(1 - x^p)^{q-1}\,dx \\
   &\quad = \frac{1}{p}\,\operatorname{Beta}\Bigl(\frac{m}{p}, q\Bigr)
   \end{aligned}
   $$
   임을 보여라.
2. 다음 두 이상적분의 값을 구하여라.
   $$
   \begin{gathered}
   \int_0^1 \frac{dx}{(1 - x^3)^{1/3}}, \\
   \int_0^1 x^5\sqrt{1 - x^3}\,dx
   \end{gathered}
   $$
:::

:::solution
**1.** $\operatorname{Re}\frac{m}{p} = \frac{1}{p}\operatorname{Re} m > 0$이므로 $\frac{m}{p} \in \mathbb{H}_0$이다. $f(u) = u^{m/p-1}(1 - u)^{q-1}$으로 정한 $f : (0, 1) \to \mathbb{C}$는 연속이고 그 이상적분은 수렴하며 값은 $\operatorname{Beta}\bigl(\frac{m}{p}, q\bigr)$이다([[complex-beta-function|복소 변수의 베타 함수]]의 (1)).

$\varphi(x) = x^p$으로 정한 $\varphi : (0, 1) \to \mathbb{R}$는 연속미분가능하고 순증가하며 $\varphi'(x) = px^{p-1}$이다([[real-power|양수의 실수 거듭제곱]]의 (6), (7)). $0 < u < 1$이면 $u = (u^{1/p})^p$이고 $0 < u^{1/p} < 1$이므로 $\varphi$의 값 전체의 집합은 $(0, 1)$이다. 또 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (3)에 의해
$$
\begin{aligned}
&f(\varphi(x))\,\varphi'(x) \\
&\quad = x^{m-p}(1 - x^p)^{q-1}\,p\,x^{p-1} \\
&\quad = p\,x^{m-1}(1 - x^p)^{q-1}
\end{aligned}
$$
이다. [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (1)에 의해 이 함수의 이상적분은 수렴하고 값은 $\operatorname{Beta}\bigl(\frac{m}{p}, q\bigr)$이다. $p$로 나누면 구하는 식이다.

**2.** 첫째는 $m = 1$, $p = 3$, $q = \frac{2}{3}$인 경우이다. 복소 변수의 베타 함수의 (4)와 [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 (5), $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2))에 의해
$$
\begin{aligned}
\int_0^1 \frac{dx}{(1 - x^3)^{1/3}} &= \frac{1}{3}\cdot\frac{\Gamma(1/3)\,\Gamma(2/3)}{\Gamma(1)} \\
&= \frac{1}{3}\cdot\frac{2\pi}{\sqrt{3}} = \frac{2\pi}{3\sqrt{3}}
\end{aligned}
$$
이다.

둘째는 $m = 6$, $p = 3$, $q = \frac{3}{2}$인 경우이므로 값은 $\frac{1}{3}\operatorname{Beta}\bigl(2, \frac{3}{2}\bigr)$이다. 복소 변수의 베타 함수의 (3)과 (2)에 의해
$$
\begin{aligned}
\operatorname{Beta}\Bigl(2, \frac{3}{2}\Bigr) &= \frac{1}{1 + \frac{3}{2}}\,\operatorname{Beta}\Bigl(1, \frac{3}{2}\Bigr) \\
&= \frac{2}{5}\cdot\frac{2}{3} = \frac{4}{15}
\end{aligned}
$$
이고, 구하는 값은 $\frac{4}{45}$이다.
:::

:::exercise[탄젠트의 거듭제곱의 적분]
$0 < \theta < \frac{\pi}{2}$에서 $\tan\theta = \frac{\sin\theta}{\cos\theta}$로 쓴다.

1. $p$가 $-1 < p < 1$인 실수이면 $(0, \frac{\pi}{2})$ 위의 다음 이상적분이 수렴하고
   $$
   \int_0^{\pi/2} (\tan\theta)^p\,d\theta = \frac{\pi}{2\cos\frac{\pi p}{2}}
   $$
   임을 보여라. $p = \frac{1}{2}$일 때의 값을 구하여라.
2. $p = 1$이면 이 이상적분이 수렴하지 않음을 보여라.
:::

:::solution
**1.** $a = \frac{1 + p}{2}$, $b = \frac{1 - p}{2}$로 두면 $-1 < p < 1$이므로 $a$와 $b$는 모두 양수이고, $2a - 1 = p$, $2b - 1 = -p$, $a + b = 1$이다. $(\tan\theta)^p = (\sin\theta)^p(\cos\theta)^{-p}$이므로 [[other-forms-of-the-beta-integral|베타 적분의 다른 꼴]]의 (1)에 의해 이상적분은 수렴하고
$$
\begin{aligned}
&\int_0^{\pi/2} (\tan\theta)^p\,d\theta \\
&\quad = \frac{1}{2}\operatorname{Beta}(a, 1 - a) \\
&\quad = \frac{1}{2}\,\Gamma(a)\,\Gamma(1 - a)
\end{aligned}
$$
이다. 둘째 등호는 [[complex-beta-function|복소 변수의 베타 함수]]의 (4)와 $\Gamma(1) = 1$이다. $0 < a < 1$이므로 [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 (5)에 의해 이 값은 $\frac{\pi}{2\sin(\pi a)}$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해
$$
\begin{aligned}
\sin(\pi a) &= \sin\Bigl(\frac{\pi p}{2} + \frac{\pi}{2}\Bigr) \\
&= \cos\frac{\pi p}{2}
\end{aligned}
$$
이므로 구하는 식을 얻는다.

$p = \frac{1}{2}$이면 $\cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1)) 값은 $\frac{\pi}{\sqrt{2}}$이다.

**2.** $G(\theta) = -\ln(\cos\theta)$로 정한 $G : (0, \frac{\pi}{2}) \to \mathbb{R}$는 연속미분가능하고
$$
G'(\theta) = -\frac{-\sin\theta}{\cos\theta} = \tan\theta
$$
이다. $\theta$가 왼쪽에서 $\frac{\pi}{2}$로 가면 $\cos\theta$는 양수이면서 $0$으로 가고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $\ln$은 $0^+$에서 $-\infty$로 발산한다. 따라서 $G$는 오른쪽 끝에서 $\infty$로 발산하고 오른쪽 끝값이 없다. [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)에 의해 $G'$의 이상적분은 수렴하지 않는다.
:::

:::exercise[분모가 두 일차식의 곱인 급수]
1. $a$, $b \in P$이고 $a \ne b$이면 다음 급수가 수렴하고
   $$
   \begin{aligned}
   &\sum_{k=0}^{\infty} \frac{1}{(k + a)(k + b)} \\
   &\quad = \frac{\digamma(a) - \digamma(b)}{a - b}
   \end{aligned}
   $$
   임을 보여라.
2. 다음 두 합을 구하여라.
   $$
   \begin{gathered}
   \sum_{k=0}^{\infty} \frac{1}{(2k + 1)(k + 1)}, \\
   \sum_{k=0}^{\infty} \frac{1}{(3k + 1)(3k + 2)}
   \end{gathered}
   $$
:::

:::solution
**1.** [[digamma-function|디감마 함수]]의 (3)을 $s = a$와 $s = b$에 쓰고 빼자. 수렴하는 두 급수의 차이므로
$$
\begin{aligned}
&\digamma(a) - \digamma(b) \\
&\quad = \sum_{k=0}^{\infty} \Bigl(\frac{1}{k + b} - \frac{1}{k + a}\Bigr) \\
&\quad = \sum_{k=0}^{\infty} \frac{a - b}{(k + a)(k + b)}
\end{aligned}
$$
이고 오른쪽의 급수는 수렴한다. $a - b \ne 0$으로 나누면 된다.

**2.** 첫째 합의 항은 $\frac{1}{2}\cdot\frac{1}{(k + \frac{1}{2})(k + 1)}$이다. 1과 [[digamma-integral-and-special-values|디감마 함수의 적분 표시와 특수값]]의 (2)에 의해 합은
$$
\begin{aligned}
&\frac{1}{2}\cdot\frac{\digamma(\frac{1}{2}) - \digamma(1)}{-\frac{1}{2}} \\
&\quad = \digamma(1) - \digamma\Bigl(\frac{1}{2}\Bigr) = 2\ln 2
\end{aligned}
$$
이다.

둘째 합의 항은 $\frac{1}{9}\cdot\frac{1}{(k + \frac{1}{3})(k + \frac{2}{3})}$이다. 1에 의해 합은
$$
\begin{aligned}
&\frac{1}{9}\cdot\frac{\digamma(\frac{1}{3}) - \digamma(\frac{2}{3})}{-\frac{1}{3}} \\
&\quad = \frac{1}{3}\Bigl(\digamma\Bigl(\frac{2}{3}\Bigr) - \digamma\Bigl(\frac{1}{3}\Bigr)\Bigr)
\end{aligned}
$$
이다. 디감마 함수의 (4)를 $x = \frac{1}{3}$에 쓰면 괄호 안은 $\pi\cos\frac{\pi}{3}/\sin\frac{\pi}{3}$이고, 이것은 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)에 의해 $\frac{\pi}{\sqrt{3}}$이다. 따라서 합은 $\frac{\pi}{3\sqrt{3}}$이다.
:::

:::exercise[분모가 1 과 변수의 합인 적분]
1. $a \in \mathbb{H}_0$이면 $(0, 1)$ 위의 다음 이상적분이 수렴하고
   $$
   \begin{aligned}
   &\int_0^1 \frac{t^{a-1}}{1 + t}\,dt \\
   &\ = \frac{1}{2}\Bigl(\digamma\Bigl(\frac{a + 1}{2}\Bigr) - \digamma\Bigl(\frac{a}{2}\Bigr)\Bigr)
   \end{aligned}
   $$
   임을 보여라.
2. $a = 1$일 때와 $a = \frac{1}{2}$일 때의 값을 구하여라.
:::

:::solution
**1.** $s \in \mathbb{H}_0$이라 하자. [[digamma-integral-and-special-values|디감마 함수의 적분 표시와 특수값]]의 (1)의 적분에 $(0, 1)$을 $(0, 1)$로 옮기는 순증가 치환 $u = t^2$을 쓰면([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (1))
$$
\begin{aligned}
&\digamma(s) + \gamma_E \\
&\quad = \int_0^1 \frac{1 - t^{2s-2}}{1 - t^2}\,2t\,dt \\
&\quad = \int_0^1 \frac{2t - 2t^{2s-1}}{1 - t^2}\,dt
\end{aligned}
$$
이고 마지막 이상적분은 수렴한다.

$\operatorname{Re} a > 0$이므로 $\frac{a + 1}{2}$과 $\frac{a}{2}$는 모두 $\mathbb{H}_0$의 원소이다. 위 식을 $s = \frac{a + 1}{2}$과 $s = \frac{a}{2}$에 쓰면 분자는 각각 $2t - 2t^a$, $2t - 2t^{a-1}$이다. 수렴하는 두 이상적분을 빼면
$$
\begin{aligned}
&\digamma\Bigl(\frac{a + 1}{2}\Bigr) - \digamma\Bigl(\frac{a}{2}\Bigr) \\
&\quad = \int_0^1 \frac{2t^{a-1} - 2t^a}{1 - t^2}\,dt \\
&\quad = 2\int_0^1 \frac{t^{a-1}}{1 + t}\,dt
\end{aligned}
$$
이다. 마지막 등호는 $t^{a-1} - t^a = t^{a-1}(1 - t)$와 $1 - t^2 = (1 - t)(1 + t)$이다.

**2.** $a = 1$이면 디감마 함수의 적분 표시와 특수값의 (2)에 의해
$$
\begin{aligned}
\int_0^1 \frac{dt}{1 + t} &= \frac{1}{2}\Bigl(\digamma(1) - \digamma\Bigl(\frac{1}{2}\Bigr)\Bigr) \\
&= \ln 2
\end{aligned}
$$
이고, $\ln(1 + t)$의 두 끝의 값의 차와 맞는다.

$a = \frac{1}{2}$이면 [[digamma-function|디감마 함수]]의 (4)를 $x = \frac{1}{4}$에 쓰고 $\cos\frac{\pi}{4} = \sin\frac{\pi}{4}$([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1))를 쓰면
$$
\begin{aligned}
&\int_0^1 \frac{dt}{\sqrt{t}\,(1 + t)} \\
&\quad = \frac{1}{2}\Bigl(\digamma\Bigl(\frac{3}{4}\Bigr) - \digamma\Bigl(\frac{1}{4}\Bigr)\Bigr) \\
&\quad = \frac{\pi}{2}
\end{aligned}
$$
이다.
:::

:::exercise[로그의 볼록이 주는 부등식]
$x$는 양의 실수이고 $s$는 $0 < s < 1$인 실수이다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   x\,(x + s)^{s-1}\,\Gamma(x) &\le \Gamma(x + s) \\
   &\le x^s\,\Gamma(x)
   \end{aligned}
   $$
2. 다음을 보여라.
   $$
   1 - \frac{s}{x} \le \frac{\Gamma(x + s)}{x^s\,\Gamma(x)} \le 1
   $$
3. 모든 자연수 $n$에서 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   \frac{1}{\sqrt{\pi(n + \frac{1}{2})}} &\le \frac{1}{4^n}\binom{2n}{n} \\
   &\le \frac{1}{\sqrt{\pi n}}
   \end{aligned}
   $$
:::

:::solution
**1.** [[bohr-mollerup-theorem|보어–몰레루프 정리]]의 (1)에 의해 $\ln \circ \Gamma$는 볼록이다. 또 $\Gamma(x + 1) = x\,\Gamma(x)$이다([[gamma-functional-equation|감마함수의 점화식과 계승]]의 (1)).

$x + s = (1 - s)x + s(x + 1)$이므로
$$
\begin{aligned}
\ln\Gamma(x + s) &\le (1 - s)\ln\Gamma(x) \\
&\quad + s\ln\Gamma(x + 1)
\end{aligned}
$$
이다. 지수함수는 증가하므로
$$
\begin{aligned}
\Gamma(x + s) &\le \Gamma(x)^{1-s}\bigl(x\,\Gamma(x)\bigr)^s \\
&= x^s\,\Gamma(x)
\end{aligned}
$$
이다.

한편 $s(x + s) + (1 - s)(x + s + 1) = x + 1$이므로 같은 방법으로
$$
\begin{aligned}
x\,\Gamma(x) &= \Gamma(x + 1) \\
&\le \Gamma(x + s)^s\,\Gamma(x + s + 1)^{1-s} \\
&= (x + s)^{1-s}\,\Gamma(x + s)
\end{aligned}
$$
이다. 양쪽에 $(x + s)^{s-1}$을 곱하면 왼쪽 부등식이다.

**2.** 1을 양수 $x^s\,\Gamma(x)$로 나누면 가운데 식은 $1$ 이하이고, $x^{1-s}(x + s)^{s-1} = \bigl(\frac{x}{x + s}\bigr)^{1-s}$ 이상이다. $0 < \frac{x}{x + s} < 1$이고 $0 < 1 - s < 1$이므로
$$
\begin{aligned}
\Bigl(\frac{x}{x + s}\Bigr)^{1-s} &\ge \frac{x}{x + s} \\
&= 1 - \frac{s}{x + s} \\
&\ge 1 - \frac{s}{x}
\end{aligned}
$$
이다. 첫 부등호는 밑이 $1$보다 작은 거듭제곱이 지수에 대하여 감소하는 것이다([[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)).

**3.** [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (2)에 의해
$$
\begin{aligned}
\frac{1}{4^n}\binom{2n}{n} &= \frac{(2n)!}{4^n\,(n!)^2} \\
&= \frac{\Gamma(n + \frac{1}{2})}{\sqrt{\pi}\,n!}
\end{aligned}
$$
이다. 1에 $x = n$, $s = \frac{1}{2}$을 넣고 $n\,\Gamma(n) = n!$을 쓰면
$$
\begin{aligned}
\frac{n!}{\sqrt{n + \frac{1}{2}}} &\le \Gamma\Bigl(n + \frac{1}{2}\Bigr) \\
&\le \sqrt{n}\,\Gamma(n) = \frac{n!}{\sqrt{n}}
\end{aligned}
$$
이다. $\sqrt{\pi}\,n!$로 나누면 구하는 부등식이다.
:::

:::exercise[점화식과 증가로 디감마 함수를 알아보기]
1. $g : (0, \infty) \to \mathbb{R}$가 단조증가이고 $g(1) = -\gamma_E$이며, 모든 양의 실수 $x$에서
   $$
   g(x + 1) = g(x) + \frac{1}{x}
   $$
   이라 하자. 모든 양의 실수 $x$에서 $g(x) = \digamma(x)$임을 보여라.
2. 단조증가라는 가정을 빼면 1의 결론이 성립하지 않음을 보여라.
:::

:::solution
**1.** [[digamma-function|디감마 함수]]의 (2)에 의해 $\digamma$도 같은 점화식을 만족하므로, $d(x) = g(x) - \digamma(x)$로 두면 모든 양의 실수 $x$에서 $d(x + 1) = d(x)$이다. [[digamma-integral-and-special-values|디감마 함수의 적분 표시와 특수값]]의 (2)에 의해 $\digamma(1) = -\gamma_E = g(1)$이므로 $d(1) = 0$이고, 따라서 모든 자연수 $n$에서 $d(n) = 0$, 곧 $g(n) = \digamma(n)$이다.

$0 < x \le 1$이고 $n$이 자연수라 하자. $g$는 단조증가이므로
$$
\begin{aligned}
\digamma(n) = g(n) &\le g(n + x) \\
&\le g(n + 1) \\
&= \digamma(n + 1)
\end{aligned}
$$
이고, $\digamma$도 증가하므로(디감마 함수의 적분 표시와 특수값의 (4)) $\digamma(n) \le \digamma(n + x) \le \digamma(n + 1)$이다. $g(n + x)$와 $\digamma(n + x)$가 모두 길이 $\digamma(n + 1) - \digamma(n) = \frac{1}{n}$인 닫힌구간에 들어 있으므로
$$
|d(x)| = |d(n + x)| \le \frac{1}{n}
$$
이다. $n$은 아무 자연수나 되므로 $d(x) = 0$이다. $x > 1$이면 $0 < x - m \le 1$인 자연수 $m$이 있고 $d(x) = d(x - m) = 0$이다.

**2.** $h(x) = \digamma(x) + \sin(2\pi x)$로 두자. $\sin(2\pi(x + 1)) = \sin(2\pi x)$이고 $\sin(2\pi) = 0$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1), (2)) $h$는 같은 점화식을 만족하고 $h(1) = -\gamma_E$이다. 그러나 $h\bigl(\frac{1}{4}\bigr) = \digamma\bigl(\frac{1}{4}\bigr) + 1$이므로 $h \ne \digamma$이다. 1에 의해 $h$는 단조증가가 아니다.
:::
