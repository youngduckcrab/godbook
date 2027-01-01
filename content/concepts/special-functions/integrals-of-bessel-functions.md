---
title: 베셀 함수가 든 적분
title_en: Integrals Involving Bessel Functions
aliases: [베셀 함수의 라플라스 적분, 베버의 적분, "Laplace transform of Bessel functions", "Weber's integral", "integrals of Bessel functions"]
kind: theorem
field: special-functions
msc: ["33C10", "44A10"]
level: undergrad
summary: "베셀 함수에 거듭제곱, 지수함수, 가우스 함수를 곱한 세 적분의 값을 구한다. 첫째는 점화식을 적분한 것이고, 둘째 exp(−sx)J_n(ax) 의 적분은 베셀 적분을 넣고 적분의 순서를 바꾸어 얻으며, 셋째는 급수를 항별로 적분해 얻는다."
requires: [bessel-function, bessel-recurrence-relations, bessel-generating-function, complex-number, complex-field, modulus-of-complex-number, complex-exponential-function, addition-law-of-complex-exponential, exponential-power-series, real-power, square-root-exists, interval, unbounded-interval-notation, chain-rule, cosine-and-sine, limits-of-exponential-logarithm-and-powers, one-sided-limit, derivative-of-complex-valued-function, integral-of-complex-valued-function, improper-integral-of-complex-valued-function, calculus-of-complex-valued-improper-integrals, swapping-improper-integrals, termwise-integration-of-improper-integrals, uniform-convergence-and-complex-valued-integrals, absolute-convergence-of-complex-series, absolutely-convergent-trigonometric-series, fourier-coefficients, complex-gamma-function, extended-gamma-function]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절, 식 (4.66) (p.123); Problem 4.11 의 (i) (p.127)"
    checked: original
    note: "(1)은 이 연습문제의 위쪽 부호의 도함수를 적분한 것이고 (3)은 이 급수에서 출발한다. (2)와 (3)의 증명은 출처에서 가져온 것이 아니다."
  - ref: mathlib4-special-functions
    loc: "Complex.besselJ 의 정의, Mathlib/Analysis/SpecialFunctions/Bessel.lean:52; mul_deriv_besselJ_eq_besselJ_sub_one, Bessel.lean:158"
    checked: original
    note: "베셀 함수의 급수와, (1)의 증명에서 쓰는 도함수의 식에 해당하는 정리이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
베셀 함수 $\operatorname{J}_\nu$와 정수 $n$에 대한 정함수 $\operatorname{J}_n$은 [[bessel-function|베셀 함수]]의 것이다. 양수의 실수 거듭제곱은 [[real-power]], 제곱근은 [[square-root-exists]]의 것이다. 지수함수 $\exp$는 [[complex-exponential-function]]의 것을 실수에서 쓴 것이다. 구간은 [[interval]]과 [[unbounded-interval-notation|유계가 아닌 구간의 기호]], 이상적분과 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다. 아래에서 $\int_0^r$는 $(0, r]$ 위의, $\int_0^\infty$는 $(0, \infty)$ 위의 이상적분이다.

다음이 성립한다.

1. (**점화식의 적분**) $\nu > -1$인 실수 $\nu$와 양수 $a$, $r$에서 다음 이상적분은 수렴하고
   $$
   \begin{aligned}
   &\int_0^r x^{\nu+1}\operatorname{J}_\nu(ax)\,dx \\
   &\quad = \frac{r^{\nu+1}}{a}\operatorname{J}_{\nu+1}(ar)
   \end{aligned}
   $$
   이다.
2. (**라플라스 적분**) $s$와 $a$가 양수이면
   $$
   q = \frac{\sqrt{s^2 + a^2} - s}{a}
   $$
   은 $0 < q < 1$을 만족한다. $0$ 이상인 모든 정수 $n$에서 다음 이상적분은 절대수렴하고
   $$
   \begin{aligned}
   &\int_0^\infty \exp(-sx)\operatorname{J}_n(ax)\,dx \\
   &\quad = \frac{q^n}{\sqrt{s^2 + a^2}}
   \end{aligned}
   $$
   이다. 특히 $n = 0$이면 값은 $\frac{1}{\sqrt{s^2 + a^2}}$이다.
3. (**가우스 함수와의 적분**) $\nu > -1$인 실수 $\nu$와 양수 $p$, $a$에서 다음 이상적분은 절대수렴하고
   $$
   \begin{aligned}
   &\int_0^\infty \exp(-p^2x^2)\operatorname{J}_\nu(ax)\,x^{\nu+1}\,dx \\
   &\quad = \frac{a^\nu}{(2p^2)^{\nu+1}}\exp\Bigl(-\frac{a^2}{4p^2}\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
The Bessel functions $\operatorname{J}_\nu$ and the entire functions $\operatorname{J}_n$ for integers $n$ are those of the entry on Bessel functions. Real powers of positive numbers and square roots are those of their entries. The exponential function $\exp$ is the complex one, used at real numbers. Intervals, and improper integrals with their absolute convergence, are those of their entries. Below, $\int_0^r$ is an improper integral on $(0, r]$ and $\int_0^\infty$ one on $(0, \infty)$.

The following hold.

1. (Integrating the recurrence) For real $\nu > -1$ and positive $a$, $r$ the following improper integral converges and
   $$
   \begin{aligned}
   &\int_0^r x^{\nu+1}\operatorname{J}_\nu(ax)\,dx \\
   &\quad = \frac{r^{\nu+1}}{a}\operatorname{J}_{\nu+1}(ar) .
   \end{aligned}
   $$
2. (Laplace integral) If $s$ and $a$ are positive, then
   $$
   q = \frac{\sqrt{s^2 + a^2} - s}{a}
   $$
   satisfies $0 < q < 1$. For every integer $n$ at least $0$ the following improper integral converges absolutely and
   $$
   \begin{aligned}
   &\int_0^\infty \exp(-sx)\operatorname{J}_n(ax)\,dx \\
   &\quad = \frac{q^n}{\sqrt{s^2 + a^2}} .
   \end{aligned}
   $$
   In particular, for $n = 0$ the value is $\frac{1}{\sqrt{s^2 + a^2}}$.
3. (Integral with a Gaussian) For real $\nu > -1$ and positive $p$, $a$ the following improper integral converges absolutely and
   $$
   \begin{aligned}
   &\int_0^\infty \exp(-p^2x^2)\operatorname{J}_\nu(ax)\,x^{\nu+1}\,dx \\
   &\quad = \frac{a^\nu}{(2p^2)^{\nu+1}}\exp\Bigl(-\frac{a^2}{4p^2}\Bigr) .
   \end{aligned}
   $$
:::

## 직관

세 적분은 저마다 베셀 함수의 다른 얼굴을 씁니다. (1)은 점화식, (2)는 베셀 적분, (3)은 급수입니다.

(2)에서 $n = 0$인 경우를 봅시다. $\operatorname{J}_0(ax)$는 $\theta$에 따라 진동수가 다른 $\exp(iax\sin\theta)$들의 평균입니다. 하나하나에 $\exp(-sx)$를 곱해 적분하면 $\frac{1}{s - ia\sin\theta}$이므로, 답은 이 수들의 평균입니다. 떨림이 없으면 적분은 $\frac{1}{s}$이고, 떨림이 있으면 지워지는 만큼 작아져 $\frac{1}{\sqrt{s^2 + a^2}}$이 됩니다.

(3)은 가우스 함수가 베셀 함수와의 적분을 거쳐도 가우스 함수로 남는다는 뜻입니다. $p$가 크면 $\exp(-p^2x^2)$은 좁고, 오른쪽을 $a$의 함수로 보면 넓습니다. 푸리에 변환에서 좁은 종 모양이 넓은 종 모양으로 바뀌는 것과 같은 현상입니다.

## 증명

:::idea
(1)은 원시함수를 바로 적는다. (2)는 베셀 적분을 넣고 두 적분의 순서를 바꾼다. 남는 $\frac{1}{s - ia\sin\theta}$의 푸리에 계수는 등비급수로 구한다. (3)은 항별로 적분하면 감마함수가 지워진다.
:::

:::hint
(1)에서는 $G(x) = \frac{1}{a}x^{\nu+1}\operatorname{J}_{\nu+1}(ax)$를 미분해 보자.
:::

:::hint
(2)에서 $u = q\exp(i\theta)$, $v = -q\exp(-i\theta)$로 두고 $\frac{1 - uv}{(1 - u)(1 - v)}$를 계산해 보자. $q$는 $aq^2 + 2sq - a = 0$을 만족한다.
:::

:::proof
증명에서 복소수와 $i$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이고, $\int_{-\pi}^{\pi}$는 닫힌구간 위의 [[integral-of-complex-valued-function|복소수값 함수의 적분]]이다.

**1단계: (1).** $(0, r]$에서 $G(x) = \frac{1}{a}x^{\nu+1}\operatorname{J}_{\nu+1}(ax)$로 두자. $G(x) = a^{-\nu-2}(ax)^{\nu+1}\operatorname{J}_{\nu+1}(ax)$이므로 [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (1)의 첫 식을 차수 $\nu + 1$에 쓰고 [[chain-rule]]의 (2)를 쓰면
$$
\begin{aligned}
G'(x) &= a^{-\nu-1}(ax)^{\nu+1}\operatorname{J}_\nu(ax) \\
&= x^{\nu+1}\operatorname{J}_\nu(ax)
\end{aligned}
$$
이다. [[bessel-function|베셀 함수]]의 (2)에 의해 $G$는 연속미분가능하다. $\nu + 1 > 0$이므로 그 항목의 (4)의 (ii)에 의해 $\operatorname{J}_{\nu+1}(ax)$는 $0^+$에서 $0$으로 수렴하고, $x^{\nu+1}$도 그렇다([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)). [[one-sided-limit|한쪽 극한]]의 (5)와 (8)에 의해 $G$의 왼쪽 끝값은 $0$이고, 오른쪽 끝값은 $G(r)$이다. [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)에 의해 $G'$의 이상적분은 수렴하고 값은 $G(r)$이다.

**2단계: (2)의 $q$.** $\rho = \sqrt{s^2 + a^2}$으로 쓰자. $s < \rho < s + a$이므로 $0 < q < 1$이다. $\rho = s + aq$를 제곱하면 $s^2 + a^2 = s^2 + 2saq + a^2q^2$이므로 $a = aq^2 + 2sq$이다. 따라서
$$
\begin{aligned}
1 - q^2 &= \frac{2sq}{a}, \\
1 + q^2 &= \frac{2(s + aq)q}{a} = \frac{2\rho q}{a}
\end{aligned}
$$
이다. 둘째 줄은 첫 줄에 $2q^2$을 더한 것이다.

**3단계: $\frac{1}{s - ia\sin\theta}$의 푸리에 계수.** 실수 $\theta$에서 $u = q\exp(i\theta)$, $v = -q\exp(-i\theta)$로 두자. $|u| = |v| = q < 1$이므로 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)의 (i)에 의해
$$
\begin{aligned}
&1 + \sum_{n=1}^{\infty} (u^n + v^n) \\
&\quad = 1 + \frac{u}{1 - u} + \frac{v}{1 - v} \\
&\quad = \frac{1 - uv}{(1 - u)(1 - v)}
\end{aligned}
$$
이다. $uv = -q^2$이고 [[cosine-and-sine|코사인과 사인]]의 (1)과 (3)에 의해 $u + v = 2iq\sin\theta$이므로, 2단계에 의해
$$
\begin{aligned}
1 - uv &= 1 + q^2 = \frac{2\rho q}{a}, \\
(1 - u)(1 - v) &= 1 - q^2 - 2iq\sin\theta \\
&= \frac{2q}{a}(s - ia\sin\theta)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\frac{1}{s - ia\sin\theta} \\
&\quad = \frac{1}{\rho}\Bigl(1 + \sum_{n=1}^{\infty} q^n\bigl(\exp(in\theta) \\
&\qquad + (-1)^n\exp(-in\theta)\bigr)\Bigr)
\end{aligned}
$$
이다. 계수의 절댓값의 급수는 $q^n$의 등비급수로 눌리므로 [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (4)에 의해, $0$ 이상인 정수 $n$에서 이 함수의 $n$번째 [[fourier-coefficients|푸리에 계수]]는 $\frac{q^n}{\rho}$이다.

**4단계: (2).** $\theta \in [-\pi, \pi]$와 $x \in (0, \infty)$에서
$$
\begin{aligned}
&K(\theta, x) \\
&\ = \frac{1}{2\pi}\exp(-sx) \\
&\quad \cdot \exp\bigl(i(ax\sin\theta - n\theta)\bigr)
\end{aligned}
$$
로 두자. $K$는 연속이고 $|K(\theta, x)| \le \exp(-sx)$이며, [[complex-gamma-function|복소 감마함수]]의 (6)을 $1 \in \mathbb{H}_0$에 쓰면 오른쪽의 이상적분은 수렴한다. [[swapping-improper-integrals|두 이상적분의 순서 바꾸기]]의 (1)에 의해 다음 두 반복적분은 같다.
$$
\begin{aligned}
&\int_0^\infty \Bigl(\int_{-\pi}^{\pi} K(\theta, x)\,d\theta\Bigr)\,dx \\
&\quad = \int_{-\pi}^{\pi} \Bigl(\int_0^\infty K(\theta, x)\,dx\Bigr)\,d\theta
\end{aligned}
$$

왼쪽의 안쪽 적분은 [[bessel-generating-function|베셀 함수의 생성함수와 베셀 적분]]의 (3)에 의해 $\exp(-sx)\operatorname{J}_n(ax)$이고, 순서 바꾸기의 (1)에 의해 그 이상적분은 절대수렴한다. 오른쪽을 구하자. $c = s - ia\sin\theta$로 두면 $\operatorname{Re} c = s > 0$이므로 $c \ne 0$이다. $H(x) = -\frac{1}{c}\exp(-cx)$의 도함수는 $\exp(-cx)$이고([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (4)와 (8)), $|H(x)| = \frac{1}{|c|}\exp(-sx)$는 $\infty$에서 $0$으로 수렴한다([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6), [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)). $H$의 왼쪽 끝값은 $-\frac{1}{c}$이므로 치환과 부분적분의 (4)에 의해 $\int_0^\infty \exp(-cx)\,dx = \frac{1}{c}$이다. 따라서 오른쪽은
$$
\frac{1}{2\pi}\int_{-\pi}^{\pi} \frac{\exp(-in\theta)}{s - ia\sin\theta}\,d\theta
$$
이고, 이것은 3단계의 $n$번째 푸리에 계수 $\frac{q^n}{\rho}$이다.

**5단계: (3).** $(0, \infty)$에서
$$
\begin{aligned}
f_k(x) &= \frac{(-1)^k\,\mathsf{G}(\nu + k + 1)}{k!} \\
&\quad \cdot \Bigl(\frac{a}{2}\Bigr)^{\nu+2k} \\
&\quad \cdot x^{2(\nu+k)+1}\exp(-p^2x^2)
\end{aligned}
$$
로 두면($k \ge 0$), $\operatorname{J}_\nu$의 정의에 의해 $\sum_{k=0}^{\infty} f_k(x)$는 (3)의 피적분함수이다.

$0 < c < d$라 하자. $[c, d]$에서 연속함수 $\bigl(\frac{a}{2}\bigr)^\nu x^{2\nu+1}\exp(-p^2x^2)$은 어떤 수 $B$ 이하이다. 베셀 함수의 (1)의 (iv)에 의해 $\mathsf{G}(\nu + k + 1) > 0$이므로
$$
|f_k(x)| \le B\,\frac{\mathsf{G}(\nu + k + 1)}{k!}\Bigl(\frac{a^2d^2}{4}\Bigr)^k
$$
이다. 오른쪽의 급수는 베셀 함수의 (1)의 (i)에 의해 수렴하므로, [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (3)의 (iv)에 의해 $(f_k)$의 급수는 $[c, d]$ 위에서 고르게 수렴한다.

$\nu + k + 1 > 0$이므로 복소 감마함수의 (6)에 의해 $t^{\nu+k}\exp(-p^2t)$의 $(0, \infty)$ 위의 이상적분은 $p^{-2(\nu+k+1)}\,\Gamma(\nu + k + 1)$이다. 치환과 부분적분의 (1)을 $t = x^2$에 쓰면
$$
\begin{aligned}
&\int_0^\infty x^{2(\nu+k)+1}\exp(-p^2x^2)\,dx \\
&\quad = \frac{1}{2}\,p^{-2(\nu+k+1)}\,\Gamma(\nu + k + 1)
\end{aligned}
$$
이다. [[extended-gamma-function|감마함수의 연장과 극]]의 (1)의 (ii)에 의해 $\Gamma(\nu + k + 1)\,\mathsf{G}(\nu + k + 1) = 1$이므로
$$
\begin{aligned}
&\int_0^\infty f_k(x)\,dx \\
&\quad = \frac{1}{2p^{2\nu+2}}\Bigl(\frac{a}{2}\Bigr)^\nu \\
&\qquad \cdot \frac{1}{k!}\Bigl(-\frac{a^2}{4p^2}\Bigr)^k
\end{aligned}
$$
이고, $|f_k|$의 적분은 이 값의 절댓값이다. 그 급수는 [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해 수렴한다. [[termwise-integration-of-improper-integrals|이상적분의 항별 적분]]의 (4)에 의해 (3)의 이상적분은 절대수렴하고 값은
$$
\begin{aligned}
&\frac{1}{2p^{2\nu+2}}\Bigl(\frac{a}{2}\Bigr)^\nu\exp\Bigl(-\frac{a^2}{4p^2}\Bigr) \\
&\quad = \frac{a^\nu}{(2p^2)^{\nu+1}}\exp\Bigl(-\frac{a^2}{4p^2}\Bigr)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[$\nu = \frac{1}{2}$에서 (1)을 확인하기]
$\operatorname{J}_{1/2}(x) = \sqrt{\frac{2}{\pi x}}\,\sin x$이므로 $a = 1$일 때 (1)의 왼쪽은
$$
\begin{aligned}
&\sqrt{\frac{2}{\pi}}\int_0^r x\sin x\,dx \\
&\quad = \sqrt{\frac{2}{\pi}}\,(\sin r - r\cos r)
\end{aligned}
$$
입니다. 오른쪽은 $r^{3/2}\operatorname{J}_{3/2}(r)$이고, $\operatorname{J}_{3/2}(r) = \sqrt{\frac{2}{\pi r}}\bigl(\frac{\sin r}{r} - \cos r\bigr)$을 넣으면 같은 값입니다.
:::

:::example[자기 자신으로 돌아오는 가우스 함수]
(3)에서 $p^2 = \frac{1}{2}$로 두면
$$
\begin{aligned}
&\int_0^\infty \exp\Bigl(-\frac{x^2}{2}\Bigr)\operatorname{J}_\nu(ax)\,x^{\nu+1}\,dx \\
&\quad = a^\nu\exp\Bigl(-\frac{a^2}{2}\Bigr)
\end{aligned}
$$
입니다. $h(x) = x^\nu\exp\bigl(-\frac{x^2}{2}\bigr)$으로 쓰면, $h$에 $x\operatorname{J}_\nu(ax)$를 곱해 적분한 값이 다시 $h(a)$입니다.
:::

:::counterexample[라플라스 적분을 항별로 계산하기]
(2)를 (3)처럼 급수의 항마다 적분해 구할 수는 없습니다. $n = 0$이면 $k$번째 항의 적분은
$$
\begin{aligned}
&\frac{(-1)^k}{(k!)^2}\Bigl(\frac{a}{2}\Bigr)^{2k}\int_0^\infty x^{2k}\exp(-sx)\,dx \\
&\quad = \frac{(-1)^k\,(2k)!}{4^k\,(k!)^2}\cdot\frac{a^{2k}}{s^{2k+1}}
\end{aligned}
$$
입니다. 이웃한 두 항의 절댓값의 비 $\frac{2k + 1}{2k + 2}\cdot\frac{a^2}{s^2}$은 $\frac{a^2}{s^2}$으로 수렴하므로, $a > s$이면 이 급수는 발산합니다. 그래도 (2)의 적분은 수렴하고 값이 $\frac{1}{\sqrt{s^2 + a^2}}$입니다.
:::

:::counterexample[$\nu = -1$에서의 (1)]
(1)에서 $\nu > -1$을 $\nu = -1$로 바꾸면 거짓입니다. $a = 1$일 때 $\operatorname{J}_{-1} = -\operatorname{J}_1 = \operatorname{J}_0'$이므로 왼쪽은 $\int_0^r \operatorname{J}_0'(x)\,dx = \operatorname{J}_0(r) - 1$이고, 오른쪽은 $\operatorname{J}_0(r)$입니다. 원시함수 $\operatorname{J}_0$이 $0$에서 $0$이 아니라 $1$이기 때문에 생긴 차이입니다.
:::

## 확인 질문

:::check[$n = 0$의 값에서 $n = 1$의 값 얻기]
$\int_0^\infty \exp(-x)\operatorname{J}_0(x)\,dx = \frac{1}{\sqrt{2}}$만 알고 $\int_0^\infty \exp(-x)\operatorname{J}_1(x)\,dx$를 구하고, (2)의 값과 견주십시오.

**답.** $\operatorname{J}_1 = -\operatorname{J}_0'$이므로 부분적분을 합니다. $\exp(-x)\operatorname{J}_0(x)$는 $0^+$에서 $1$로, $\infty$에서 $0$으로 수렴하므로
$$
\begin{aligned}
&\int_0^\infty \exp(-x)\operatorname{J}_0'(x)\,dx \\
&\quad = 0 - 1 + \int_0^\infty \exp(-x)\operatorname{J}_0(x)\,dx \\
&\quad = -1 + \frac{1}{\sqrt{2}}
\end{aligned}
$$
입니다. 답은 $1 - \frac{1}{\sqrt{2}}$입니다. (2)에서는 $q = \sqrt{2} - 1$이고 $\frac{q}{\sqrt{2}} = 1 - \frac{1}{\sqrt{2}}$로 같습니다.
:::

:::check[음의 정수 차수]
$n$이 자연수일 때 $\int_0^\infty \exp(-sx)\operatorname{J}_{-n}(ax)\,dx$의 값은 무엇입니까? (2)의 식에 $-n$을 그대로 넣은 $\frac{q^{-n}}{\sqrt{s^2 + a^2}}$과 같습니까?

**답.** $\operatorname{J}_{-n} = (-1)^n\operatorname{J}_n$이므로 값은 $\frac{(-1)^nq^n}{\sqrt{s^2 + a^2}}$입니다. $0 < q < 1$이므로 그 절댓값은 $\frac{1}{\sqrt{s^2 + a^2}}$보다 작고, $\frac{q^{-n}}{\sqrt{s^2 + a^2}}$은 그보다 큽니다. 같지 않습니다.
:::
