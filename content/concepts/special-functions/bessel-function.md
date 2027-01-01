---
title: 베셀 함수
title_en: Bessel Function of the First Kind
aliases: [제1종 베셀 함수, "Bessel function", "Bessel function of the first kind", "Bessel–Clifford function"]
kind: definition
field: special-functions
msc: ["33C10"]
level: undergrad
summary: "실수 차수 ν 의 베셀 함수를 (x/2)^ν 와 모든 복소수에서 수렴하는 멱급수의 곱으로 정하고, 정수 차수에서는 정함수로 넓힌다. 0 근처에서의 크기, 차수의 부호를 바꿀 때의 관계, 값의 어림, 처음 양수인 구간을 얻는다."
requires: [complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-power-series, complex-power-series-is-holomorphic, complex-derivative, complex-derivative-rules, real-power, gamma-limit-product, zeros-of-reciprocal-gamma, complex-gamma-function, gamma-function, extended-gamma-function, rising-factorial, factorial-from-zero, exponential-function, exponential-power-series, absolute-convergence-of-complex-series, complex-series, limits-preserve-inequalities, higher-derivative, derivative-rules, chain-rule, one-sided-limit, function-diverges-to-infinity, limits-of-exponential-logarithm-and-powers, square-root-exists, gamma-of-one-half]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절 The Frobenius method for second-order equations, 베셀 방정식의 보기, 식 (4.66) (p.123), 식 (4.79) (p.125)"
    checked: original
    note: "정의의 급수가 식 (4.66)이고 (3)의 (ii)가 식 (4.79)이다. 출처는 차수와 변수를 복소수로 두고 급수를 미분방정식에서 끌어낸다. 이 항목은 차수를 실수로, 정수가 아닌 차수에서는 변수를 양수로 두고 급수로 먼저 정의한다."
  - ref: lebl-diffyqs
    loc: "7.3.3소절 Bessel functions (p.348)"
    checked: original
    note: "쪽수는 6.12판 PDF 로 확인했다. 출처도 1/Γ 를 0 이하의 정수에서 0 으로 두고 차수 p 와 −p 의 두 급수를 정의하며, 정수 차수에서 두 함수가 부호를 빼고 같다는 것을 증명 없이 적는다."
  - ref: zakrzewski-zoladek-hypergeometric
    loc: "Example 2.4, 식 (2.15) (p.9)"
    checked: original
    note: "같은 급수를 적고, 거듭제곱과 감마함수를 앞으로 뺀 나머지를 초기하함수로 쓴다. 이 항목의 𝒞_ν 는 그 나머지를 Γ(ν + 1) 로 나누고 변수를 −z²/4 대신 w 로 쓴 것이다."
  - ref: mathlib4-special-functions
    loc: "Complex.besselJ 의 정의, Mathlib/Analysis/SpecialFunctions/Bessel.lean:52; besselJ_int_neg, Bessel.lean:59; besselJ_neg_int, Bessel.lean:81; analyticAt_besselJ_int, Bessel.lean:102; besselJ_zero, Bessel.lean:116"
    checked: original
    note: "정의, (3)의 (i) 가운데 정함수라는 것, (ii)–(iv)에 해당하는 정리의 형식 증명이 있다. 출처는 복소수의 거듭제곱을 써서 모든 복소수 차수와 변수에서 한꺼번에 정의하고 x = 0 에서의 값도 준다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속과 실수인 복소수는 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소수의 거듭제곱은 [[power-of-a-complex-number]]의 것이다. 복소 멱급수는 [[complex-power-series|복소 멱급수]], 급수의 합은 [[complex-series|복소 급수]], 정함수와 그 도함수는 [[complex-derivative|복소 미분]], 정함수 $\mathsf{G} = 1/\Gamma$는 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 것이다. 양수의 실수 거듭제곱은 [[real-power]], 계승은 [[factorial-from-zero]], 실수의 $\exp$는 [[exponential-function]], 제곱근은 [[square-root-exists]]의 것이다. 무한 번 미분가능은 [[higher-derivative|고계 도함수]], $0$에서의 오른쪽 극한과 $0^+$에서의 발산은 [[one-sided-limit|한쪽 극한]]과 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이다.

**함수 $\mathcal{C}_\nu$.** $\nu$가 실수일 때
$$
\mathcal{C}_\nu(w) = \sum_{k=0}^{\infty} \frac{\mathsf{G}(\nu + k + 1)}{k!}\,w^k
$$
로 정한 함수를 $\mathcal{C}_\nu : \mathbb{C} \to \mathbb{C}$라 하자. 아래 (1)에 의해 이 급수는 모든 복소수 $w$에서 수렴한다.

**베셀 함수.** $\nu$가 실수이고 $x$가 양수일 때
$$
\begin{aligned}
\operatorname{J}_\nu(x) &= \Bigl(\frac{x}{2}\Bigr)^{\nu}\,\mathcal{C}_\nu\Bigl(-\frac{x^2}{4}\Bigr) \\
&= \sum_{k=0}^{\infty} \frac{(-1)^k\,\mathsf{G}(\nu + k + 1)}{k!} \\
&\qquad \cdot \Bigl(\frac{x}{2}\Bigr)^{2k+\nu}
\end{aligned}
$$
로 정한다. 아래 (1)에 의해 이 값은 실수이다. 함수 $\operatorname{J}_\nu : (0, \infty) \to \mathbb{R}$를 차수가 $\nu$인 (제1종) **베셀 함수**(Bessel function of the first kind)라 한다.

**정수 차수.** $n$이 $0$ 이상인 정수이고 $z$가 복소수일 때
$$
\begin{aligned}
\operatorname{J}_n(z) &= \Bigl(\frac{z}{2}\Bigr)^{n}\,\mathcal{C}_n\Bigl(-\frac{z^2}{4}\Bigr), \\
\operatorname{J}_{-n}(z) &= (-1)^n \operatorname{J}_n(z)
\end{aligned}
$$
로 정한다. $n = 0$이면 두 식은 같은 값을 준다. $z$가 양수이면 이 값은 아래 (3)에 의해 앞의 정의의 값과 같으므로 같은 기호를 쓴다. 차수가 정수가 아니면 $\operatorname{J}_\nu$는 양수에서만 정의한다.

다음이 성립한다. 아래에서 $\nu$는 실수, $w$와 $z$는 복소수, $x$는 양수, $n$과 $k$는 $0$ 이상인 정수이다.

1. (**$\mathcal{C}_\nu$의 성질**)
   - (i) $\mathcal{C}_\nu$의 급수는 모든 복소수에서 절대수렴하는 복소 멱급수이다. $\mathcal{C}_\nu$는 정함수이고 $\mathcal{C}_\nu' = \mathcal{C}_{\nu+1}$, $\mathcal{C}_\nu(0) = \mathsf{G}(\nu + 1)$이며, $w$가 실수이면 $\mathcal{C}_\nu(w)$도 실수이다.
   - (ii) $\mathcal{C}_{\nu-1}(w) = \nu\,\mathcal{C}_\nu(w) + w\,\mathcal{C}_{\nu+1}(w)$이다.
   - (iii) $\mathcal{C}_{-n}(w) = w^n\,\mathcal{C}_n(w)$이다.
   - (iv) $\nu > -1$이면
     $$
     \begin{aligned}
     0 &< \mathsf{G}(\nu + k + 1) \\
     &\le \frac{\mathsf{G}(\nu + 1)}{(\nu + 1)^k}, \\
     |\mathcal{C}_\nu(w)| &\le \mathsf{G}(\nu + 1) \\
     &\quad \cdot \exp\Bigl(\frac{|w|}{\nu + 1}\Bigr)
     \end{aligned}
     $$
     이고, $w$가 $0$ 이상인 실수이면 $\mathcal{C}_\nu(w) \ge \mathsf{G}(\nu + 1) > 0$이다.
2. (매끄러움) $\operatorname{J}_\nu : (0, \infty) \to \mathbb{R}$는 무한 번 미분가능하다.
3. (**정수 차수**)
   - (i) 모든 정수 $m$에서 $\operatorname{J}_m : \mathbb{C} \to \mathbb{C}$는 정함수이고, 양수에서의 값은 $(0, \infty)$ 위의 베셀 함수의 값과 같다. $z$가 실수이면 $\operatorname{J}_m(z)$도 실수이다.
   - (ii) 모든 정수 $m$에서 $\operatorname{J}_{-m}(z) = (-1)^m \operatorname{J}_m(z)$이다.
   - (iii) 모든 정수 $m$에서 $\operatorname{J}_m(-z) = (-1)^m \operatorname{J}_m(z)$이다.
   - (iv) $\operatorname{J}_0(0) = 1$이고, $0$이 아닌 모든 정수 $m$에서 $\operatorname{J}_m(0) = 0$이다.
4. (**$0$ 근처**)
   - (i) $0$에서 오른쪽에서 $x^{-\nu}\operatorname{J}_\nu(x)$는 $2^{-\nu}\,\mathsf{G}(\nu + 1)$로, $x^{1-\nu}\operatorname{J}_\nu'(x)$는 $\nu\,2^{-\nu}\,\mathsf{G}(\nu + 1)$로 수렴한다. $\nu$가 음의 정수가 아니면 $\mathsf{G}(\nu + 1) \ne 0$이다.
   - (ii) $0$에서 오른쪽에서 $\operatorname{J}_\nu(x)$는 $\nu > 0$이면 $0$으로, $\nu = 0$이면 $1$로 수렴한다. $\nu < 0$이고 $\nu$가 정수가 아니면 $|\operatorname{J}_\nu|$는 $0^+$에서 $\infty$로 발산한다.
5. (**값의 어림**) $\nu > -1$이면
   $$
   \begin{aligned}
   |\operatorname{J}_\nu(x)| &\le \Bigl(\frac{x}{2}\Bigr)^{\nu}\,\mathsf{G}(\nu + 1) \\
   &\quad \cdot \exp\Bigl(\frac{x^2}{4(\nu + 1)}\Bigr)
   \end{aligned}
   $$
   이고, 모든 복소수 $z$에서
   $$
   \begin{aligned}
   |\operatorname{J}_n(z)| &\le \frac{1}{n!}\Bigl(\frac{|z|}{2}\Bigr)^{n} \\
   &\quad \cdot \exp\Bigl(\frac{|z|^2}{4(n + 1)}\Bigr)
   \end{aligned}
   $$
   이다.
6. (**처음에는 양수**) $\nu > -1$이고 $0 < x \le 2\sqrt{\nu + 1}$이면 $\operatorname{J}_\nu(x) > 0$이다.
:::

:::english
Complex numbers are those of the entry on complex numbers; the convention for writing real numbers in the place of complex numbers and the real complex numbers are those of the entry on the field of complex numbers; absolute values and powers of complex numbers are those of their entries. Complex power series and sums of complex series are those of their entries, entire functions and their derivatives those of the entry on the complex derivative, and the entire function $\mathsf{G} = 1/\Gamma$ that of the entry on the limit producing the reciprocal of the gamma function. Real powers of positive numbers, factorials, the real function $\exp$ and square roots are those of their entries. Infinitely differentiable is as in the entry on higher derivatives, and right-hand limits at $0$ and divergence at $0^+$ are as in the entries on one-sided limits and on functions diverging to infinity.

**The function $\mathcal{C}_\nu$.** For real $\nu$ let $\mathcal{C}_\nu : \mathbb{C} \to \mathbb{C}$ be given by
$$
\mathcal{C}_\nu(w) = \sum_{k=0}^{\infty} \frac{\mathsf{G}(\nu + k + 1)}{k!}\,w^k .
$$
By (1) below the series converges for every complex number $w$.

**Bessel functions.** For real $\nu$ and positive $x$ put
$$
\begin{aligned}
\operatorname{J}_\nu(x) &= \Bigl(\frac{x}{2}\Bigr)^{\nu}\,\mathcal{C}_\nu\Bigl(-\frac{x^2}{4}\Bigr) \\
&= \sum_{k=0}^{\infty} \frac{(-1)^k\,\mathsf{G}(\nu + k + 1)}{k!} \\
&\qquad \cdot \Bigl(\frac{x}{2}\Bigr)^{2k+\nu} .
\end{aligned}
$$
By (1) below this value is real. The function $\operatorname{J}_\nu : (0, \infty) \to \mathbb{R}$ is called the Bessel function (of the first kind) of order $\nu$.

**Integer order.** For an integer $n$ at least $0$ and a complex number $z$ put
$$
\begin{aligned}
\operatorname{J}_n(z) &= \Bigl(\frac{z}{2}\Bigr)^{n}\,\mathcal{C}_n\Bigl(-\frac{z^2}{4}\Bigr), \\
\operatorname{J}_{-n}(z) &= (-1)^n \operatorname{J}_n(z) .
\end{aligned}
$$
For $n = 0$ the two formulas give the same value. For positive $z$ the value equals that of the preceding definition by (3) below, so the same symbol is used. When the order is not an integer, $\operatorname{J}_\nu$ is defined only at positive numbers.

The following hold. Here $\nu$ is real, $w$ and $z$ are complex, $x$ is positive, and $n$ and $k$ are integers at least $0$.

1. (Properties of $\mathcal{C}_\nu$)
   - (i) The series of $\mathcal{C}_\nu$ is a complex power series converging absolutely at every complex number. $\mathcal{C}_\nu$ is entire, $\mathcal{C}_\nu' = \mathcal{C}_{\nu+1}$, $\mathcal{C}_\nu(0) = \mathsf{G}(\nu + 1)$, and $\mathcal{C}_\nu(w)$ is real when $w$ is real.
   - (ii) $\mathcal{C}_{\nu-1}(w) = \nu\,\mathcal{C}_\nu(w) + w\,\mathcal{C}_{\nu+1}(w)$.
   - (iii) $\mathcal{C}_{-n}(w) = w^n\,\mathcal{C}_n(w)$.
   - (iv) If $\nu > -1$, then
     $$
     \begin{aligned}
     0 &< \mathsf{G}(\nu + k + 1) \\
     &\le \frac{\mathsf{G}(\nu + 1)}{(\nu + 1)^k}, \\
     |\mathcal{C}_\nu(w)| &\le \mathsf{G}(\nu + 1) \\
     &\quad \cdot \exp\Bigl(\frac{|w|}{\nu + 1}\Bigr),
     \end{aligned}
     $$
     and $\mathcal{C}_\nu(w) \ge \mathsf{G}(\nu + 1) > 0$ when $w$ is a real number at least $0$.
2. (Smoothness) $\operatorname{J}_\nu : (0, \infty) \to \mathbb{R}$ is infinitely differentiable.
3. (Integer order)
   - (i) For every integer $m$, $\operatorname{J}_m : \mathbb{C} \to \mathbb{C}$ is entire, and its values at positive numbers are those of the Bessel function on $(0, \infty)$. If $z$ is real, so is $\operatorname{J}_m(z)$.
   - (ii) $\operatorname{J}_{-m}(z) = (-1)^m \operatorname{J}_m(z)$ for every integer $m$.
   - (iii) $\operatorname{J}_m(-z) = (-1)^m \operatorname{J}_m(z)$ for every integer $m$.
   - (iv) $\operatorname{J}_0(0) = 1$, and $\operatorname{J}_m(0) = 0$ for every nonzero integer $m$.
4. (Near $0$)
   - (i) From the right at $0$, $x^{-\nu}\operatorname{J}_\nu(x)$ converges to $2^{-\nu}\,\mathsf{G}(\nu + 1)$ and $x^{1-\nu}\operatorname{J}_\nu'(x)$ converges to $\nu\,2^{-\nu}\,\mathsf{G}(\nu + 1)$. If $\nu$ is not a negative integer, $\mathsf{G}(\nu + 1) \ne 0$.
   - (ii) From the right at $0$, $\operatorname{J}_\nu(x)$ converges to $0$ if $\nu > 0$ and to $1$ if $\nu = 0$. If $\nu < 0$ is not an integer, $|\operatorname{J}_\nu|$ diverges to $\infty$ at $0^+$.
5. (Bounds) If $\nu > -1$, then
   $$
   \begin{aligned}
   |\operatorname{J}_\nu(x)| &\le \Bigl(\frac{x}{2}\Bigr)^{\nu}\,\mathsf{G}(\nu + 1) \\
   &\quad \cdot \exp\Bigl(\frac{x^2}{4(\nu + 1)}\Bigr),
   \end{aligned}
   $$
   and for every complex number $z$
   $$
   \begin{aligned}
   |\operatorname{J}_n(z)| &\le \frac{1}{n!}\Bigl(\frac{|z|}{2}\Bigr)^{n} \\
   &\quad \cdot \exp\Bigl(\frac{|z|^2}{4(n + 1)}\Bigr) .
   \end{aligned}
   $$
6. (Positive at first) If $\nu > -1$ and $0 < x \le 2\sqrt{\nu + 1}$, then $\operatorname{J}_\nu(x) > 0$.
:::

## 직관

지수함수의 급수 $\sum_k \frac{w^k}{k!}$에서 항마다 분모에 $\Gamma(\nu + k + 1)$을 하나 더 넣은 것이 $\mathcal{C}_\nu$입니다. 분모가 더 빨리 커지므로 급수는 어디서나 수렴합니다. 베셀 함수는 여기에 $w = -\frac{x^2}{4}$을 넣고 앞에 $\bigl(\frac{x}{2}\bigr)^\nu$을 곱한 것입니다. 부호가 번갈아 바뀌는 점은 $\cos x = \sum_k \frac{(-1)^k x^{2k}}{(2k)!}$과 같습니다. 차수가 음의 정수가 아니면 $\operatorname{J}_\nu$의 그래프는 $0$ 근처에서 거듭제곱 $x^\nu$의 상수배를 닮고, $x$가 커지면 코사인처럼 오르내립니다.

두 부분을 나누어 두면 편합니다. $0$에서 터질 수 있는 부분은 $\bigl(\frac{x}{2}\bigr)^\nu$뿐이고, $\mathcal{C}_\nu$는 $0$에서도 아무 문제가 없는 정함수입니다. 미분하면 차수가 하나 오르는 등식 $\mathcal{C}_\nu' = \mathcal{C}_{\nu+1}$은 베셀 함수의 미분방정식과 점화식을 모두 낳습니다.

분모에 $\Gamma$ 대신 $\mathsf{G} = 1/\Gamma$를 쓰는 까닭은 차수가 음의 정수일 때에 있습니다. $\Gamma$는 $0$ 이하의 정수에서 정의되지 않지만 $\mathsf{G}$는 거기서 $0$입니다. 차수가 $-n$이면 처음 $n$개의 항이 사라지고, 남은 급수는 번호를 $n$만큼 민 $\operatorname{J}_n$의 급수입니다.

책에서는 보통 $J_\nu(x)$로 씁니다. 이 사이트는 다른 강의의 $J$와 헷갈리지 않도록 로만체 $\operatorname{J}_\nu$를 씁니다. $\mathcal{C}_\nu$는 베셀–클리퍼드 함수라고 부르기도 하는데, 이 강의에서 계산을 줄이려고 쓰는 보조함수입니다.

## 성질의 증명

:::idea
$\mathsf{G}(s) = s\,\mathsf{G}(s + 1)$을 계수에 쓴다. 이 등식은 모든 복소수에서 성립하므로 음의 정수 차수를 따로 다룰 일이 없다.
:::

:::hint
$\mathcal{C}_\nu$의 급수를 항별로 미분하면 $\frac{k}{k!}$이 $\frac{1}{(k - 1)!}$이 된다. 번호를 하나 밀어 보자.
:::

:::hint
(6)에서는 이웃한 두 항의 비를 구해 보자. 비가 $1$ 이하이면 부호가 번갈아 바뀌는 항을 둘씩 묶을 수 있다.
:::

:::proof
$g_k = \mathsf{G}(\nu + k + 1)$로 쓴다. [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (5)에 의해 $g_k$는 실수이다. 먼저 $b > 0$이면 $\mathsf{G}(b) > 0$이라는 것을 적어 둔다. [[extended-gamma-function|감마함수의 연장과 극]]의 (1)에 의해 $\Gamma(b)\,\mathsf{G}(b) = 1$이고, [[complex-gamma-function|복소 감마함수]]의 (2)와 [[gamma-function|감마함수]]의 (3)에 의해 $\Gamma(b) > 0$이다.

**1단계: 급수의 수렴.** $\nu + N \ge 0$인 $0$ 이상의 정수 $N$을 잡고 $b = \nu + N + 1 \ge 1$로 두자. $j \ge 0$이면 [[rising-factorial|올림 계승]]의 (2)에 의해 $\mathsf{G}(b) = b^{\overline{j}}\,\mathsf{G}(b + j)$이고, $b^{\overline{j}}$은 $1$ 이상인 수의 곱이므로 $0 < g_{N+j} \le g_N$이다. 따라서 $|g_0|, \dots, |g_N|$ 가운데 가장 큰 수를 $M$이라 하면 모든 $k$에서 $|g_k| \le M$이다. [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해 $\sum_k \frac{M|w|^k}{k!} = M\exp(|w|)$이므로 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3)에 의해 $\mathcal{C}_\nu$의 급수는 모든 $w$에서 절대수렴한다.

**2단계: (1)의 (i).** [[complex-power-series-is-holomorphic|복소 멱급수의 항별 미분]]의 (4)와 (2)에 의해 $\mathcal{C}_\nu$는 정함수이고, $\mathcal{C}_\nu'$의 $k$번째 계수는
$$
\begin{aligned}
&(k + 1)\,\frac{g_{k+1}}{(k + 1)!} \\
&\quad = \frac{\mathsf{G}((\nu + 1) + k + 1)}{k!}
\end{aligned}
$$
이다. 이것은 $\mathcal{C}_{\nu+1}$의 계수이다. $\mathcal{C}_\nu(0)$은 $0$번째 계수 $g_0$이다. 계수가 실수이므로 [[complex-power-series|복소 멱급수]]의 (5)의 (ii)에 의해 실수에서의 값은 실수이다.

**3단계: (1)의 (ii)와 (iii).** [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (4)의 (i)을 $s = \nu + k$에 쓰면 $\mathsf{G}(\nu + k) = (\nu + k)\,g_k$이다. 양변에 $\frac{w^k}{k!}$을 곱해 더하면
$$
\begin{aligned}
\mathcal{C}_{\nu-1}(w) &= \nu\sum_{k=0}^{\infty} \frac{g_k}{k!}w^k \\
&\quad + w\sum_{k=1}^{\infty} \frac{g_k}{(k - 1)!}w^{k-1}
\end{aligned}
$$
이고 뒤의 급수는 2단계에 의해 $\mathcal{C}_\nu'(w) = \mathcal{C}_{\nu+1}(w)$이다.

$\nu = -n$이면 $k < n$에서 $-n + k + 1$은 $0$ 이하의 정수이므로 같은 항목의 (6)의 (i)에 의해 $g_k = 0$이다. $k = n + j$로 두면 (6)의 (ii)에 의해 $g_{n+j} = \mathsf{G}(j + 1) = \frac{1}{j!}$이다. 한편 $\mathcal{C}_n$의 $j$번째 계수는 $\frac{\mathsf{G}(n + j + 1)}{j!} = \frac{1}{j!\,(n + j)!}$이므로
$$
\begin{aligned}
\mathcal{C}_{-n}(w) &= \sum_{j=0}^{\infty} \frac{w^{n+j}}{(n + j)!\,j!} \\
&= w^n\,\mathcal{C}_n(w)
\end{aligned}
$$
이다.

**4단계: (1)의 (iv).** $\nu > -1$이라 하자. $a = \nu + 1 > 0$이고 $g_k = \mathsf{G}(a + k) > 0$이다. [[rising-factorial|올림 계승]]의 (2)에 의해 $\mathsf{G}(a) = a^{\overline{k}}\,g_k$이고, $a^{\overline{k}}$은 $a$ 이상인 수 $k$개의 곱이므로 $a^{\overline{k}} \ge a^k$이다. 따라서 $g_k \le \mathsf{G}(a)\,a^{-k}$이다. [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3)에 의해
$$
\begin{aligned}
|\mathcal{C}_\nu(w)| &\le \sum_{k=0}^{\infty} \frac{\mathsf{G}(a)}{k!}\Bigl(\frac{|w|}{a}\Bigr)^k \\
&= \mathsf{G}(a)\exp\Bigl(\frac{|w|}{a}\Bigr)
\end{aligned}
$$
이다. $w \ge 0$이면 모든 항이 $0$ 이상이므로 합은 $0$번째 항 $\mathsf{G}(a)$ 이상이다.

**5단계: (2).** 실수 $a$, $b$에 대하여 $x > 0$에서 $f_{a,b}(x) = x^a\,\mathcal{C}_b\bigl(-\frac{x^2}{4}\bigr)$으로 두자. [[complex-derivative|복소 미분]]의 (6)에 의해 $\mathcal{C}_b$를 실수로 제한한 실함수의 도함수는 $\mathcal{C}_{b+1}$을 제한한 것이다. [[real-power]]의 (7), [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4), [[chain-rule]]의 (2)에 의해
$$
\begin{aligned}
f_{a,b}'(x) &= a\,x^{a-1}\,\mathcal{C}_b\Bigl(-\frac{x^2}{4}\Bigr) \\
&\quad - \frac{x^{a+1}}{2}\,\mathcal{C}_{b+1}\Bigl(-\frac{x^2}{4}\Bigr) \\
&= a\,f_{a-1,b}(x) - \frac{1}{2}f_{a+1,b+1}(x)
\end{aligned}
$$
이다. 곧 $f_{a,b}$ 꼴 함수의 유한 개의 일차결합은 미분가능하고 도함수도 같은 꼴이다. 귀납법과 [[higher-derivative]]의 (2)에 의해 이런 함수는 무한 번 미분가능하다. $\operatorname{J}_\nu = 2^{-\nu}f_{\nu,\nu}$이다.

**6단계: (3).** $z$에서의 값이 $-\frac{z^2}{4}$인 함수와 $\bigl(\frac{z}{2}\bigr)^n$인 함수는 정함수이므로 [[complex-derivative-rules|복소 미분의 법칙]]의 (1), (2), (5)에 의해 $\operatorname{J}_n$은 정함수이고, $\operatorname{J}_{-n}$도 그렇다. 차수가 $n$일 때 양수에서의 두 정의는 같은 식이다. 차수가 $-n$이고 $x > 0$이면 (1)의 (iii)에 의해
$$
\begin{aligned}
&\Bigl(\frac{x}{2}\Bigr)^{-n}\mathcal{C}_{-n}\Bigl(-\frac{x^2}{4}\Bigr) \\
&\quad = \Bigl(\frac{x}{2}\Bigr)^{-n}(-1)^n\Bigl(\frac{x}{2}\Bigr)^{2n}\mathcal{C}_n\Bigl(-\frac{x^2}{4}\Bigr) \\
&\quad = (-1)^n\operatorname{J}_n(x)
\end{aligned}
$$
이므로 역시 일치한다. 실수 $z$에서 실수라는 것은 (1)의 (i)에서 나온다.

(ii)는 $m \ge 0$이면 정의이고, $m = -n < 0$이면 정의의 양변에 $(-1)^n$을 곱한 것이다. (iii)은 $(-z)^2 = z^2$이고 $(-z)^n = (-1)^nz^n$이므로 $m = n \ge 0$에서 성립하고, (ii)에 의해 음의 정수에서도 성립한다. (iv)는 $n = 0$이면 $\operatorname{J}_0(0) = \mathcal{C}_0(0) = \mathsf{G}(1) = 1$이고, $n \ge 1$이면 $0^n = 0$이기 때문이다.

**7단계: (4).** $x^{-\nu}\operatorname{J}_\nu(x) = 2^{-\nu}\,\mathcal{C}_\nu\bigl(-\frac{x^2}{4}\bigr)$이고, 5단계에 의해
$$
\begin{aligned}
x^{1-\nu}\operatorname{J}_\nu'(x) &= 2^{-\nu}\nu\,\mathcal{C}_\nu\Bigl(-\frac{x^2}{4}\Bigr) \\
&\quad - 2^{-\nu}\,\frac{x^2}{2}\,\mathcal{C}_{\nu+1}\Bigl(-\frac{x^2}{4}\Bigr)
\end{aligned}
$$
이다. 오른쪽의 두 식은 모든 실수 $x$에서 정해지는 연속함수이므로 $0$에서 오른쪽에서 $x = 0$에서의 값으로 수렴한다. 그 값이 (i)의 두 수이다. $\nu$가 음의 정수가 아니면 $\nu + 1$은 $0$ 이하의 정수가 아니므로 [[zeros-of-reciprocal-gamma|감마함수의 역수의 영점]]의 (1)에 의해 $\mathsf{G}(\nu + 1) \ne 0$이다.

(ii)는 $\operatorname{J}_\nu(x) = x^\nu \cdot x^{-\nu}\operatorname{J}_\nu(x)$에서 나온다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)에 의해 $x^\nu$은 $0^+$에서 $\nu > 0$이면 $0$으로 수렴하고 $\nu < 0$이면 $\infty$로 발산한다. $\nu = 0$이면 극한은 $\mathsf{G}(1) = 1$이다. $\nu < 0$이고 정수가 아니면 $x^{-\nu}|\operatorname{J}_\nu(x)|$의 극한 $2^{-\nu}|\mathsf{G}(\nu + 1)|$은 양수이므로 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (9)의 (iii)에 의해 $|\operatorname{J}_\nu|$는 $\infty$로 발산한다.

**8단계: (5).** (1)의 (iv)에 $w = -\frac{x^2}{4}$을 넣고 $\bigl(\frac{x}{2}\bigr)^\nu$을 곱한다. 둘째 식은 $\nu = n$, $w = -\frac{z^2}{4}$으로 두고 $\mathsf{G}(n + 1) = \frac{1}{n!}$을 쓴 것이다.

**9단계: (6).** $u = \frac{x^2}{4}$이라 하면 $0 < u \le \nu + 1$이다. $t_k = \frac{g_k u^k}{k!}$으로 두면 (1)의 (iv)에 의해 $t_k > 0$이고 $\mathcal{C}_\nu(-u) = \sum_{k=0}^{\infty} (-1)^kt_k$이다. $g_k = (\nu + k + 1)\,g_{k+1}$이므로
$$
\begin{aligned}
\frac{t_{k+1}}{t_k} &= \frac{u}{(k + 1)(\nu + k + 1)} \\
&\le \frac{\nu + 1}{(k + 1)(\nu + k + 1)}
\end{aligned}
$$
이다. 오른쪽은 $k = 0$이면 $1$이고 $k \ge 1$이면 $1$보다 작다. 따라서 $t_0 \ge t_1 > t_2 > t_3 > \cdots$이고, $m \ge 1$이면
$$
\begin{aligned}
&\sum_{k=0}^{2m+1} (-1)^kt_k \\
&\quad = (t_0 - t_1) + (t_2 - t_3) + \cdots \\
&\qquad + (t_{2m} - t_{2m+1}) \\
&\quad \ge t_2 - t_3
\end{aligned}
$$
이다. [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $\mathcal{C}_\nu(-u) \ge t_2 - t_3 > 0$이고, 여기에 양수 $\bigl(\frac{x}{2}\bigr)^\nu$을 곱한 것이 $\operatorname{J}_\nu(x)$이다.
:::

## 예시와 반례

:::example[차수 $0$과 $1$의 급수]
$\mathsf{G}(k + 1) = \frac{1}{k!}$이고 $\mathsf{G}(k + 2) = \frac{1}{(k + 1)!}$이므로
$$
\begin{aligned}
\operatorname{J}_0(x) &= 1 - \frac{x^2}{4} + \frac{x^4}{64} - \cdots, \\
\operatorname{J}_1(x) &= \frac{x}{2} - \frac{x^3}{16} + \frac{x^5}{384} - \cdots
\end{aligned}
$$
입니다. $x = 1$에서 처음 세 항의 합은 $\operatorname{J}_0$이 $\frac{49}{64} = 0.765625$, $\operatorname{J}_1$이 $\frac{169}{384} = 0.44010\ldots$이고, 실제 값은 $0.76519\ldots$와 $0.44005\ldots$입니다.
:::

:::example[차수 $-2$에서 앞의 항이 사라지는 모습]
$\nu = -2$이면 계수 $\mathsf{G}(k - 1)$은 $k = 0, 1$에서 $\mathsf{G}(-1) = \mathsf{G}(0) = 0$입니다. 그래서 급수는 $k = 2$부터 시작하고, 그 첫 항은
$$
\frac{\mathsf{G}(1)}{2!}\Bigl(\frac{x}{2}\Bigr)^{4-2} = \frac{x^2}{8}
$$
입니다. $\operatorname{J}_2$의 첫 항 $\mathsf{G}(3)\bigl(\frac{x}{2}\bigr)^2 = \frac{x^2}{8}$과 같고, (3)의 (ii)의 $\operatorname{J}_{-2} = \operatorname{J}_2$와 맞습니다. 음의 거듭제곱 $x^{-2}$과 $x^0$의 항은 계수가 $0$이라 나타나지 않습니다.
:::

:::counterexample[차수가 정수가 아닐 때의 $\operatorname{J}_{-\nu}$와 $\operatorname{J}_\nu$]
(3)의 (ii)는 정수 차수에서만 성립합니다. $\nu = \frac{1}{2}$이면 (4)의 (ii)에 의해 $x$가 $0$으로 갈 때 $\operatorname{J}_{1/2}(x)$는 $0$으로 수렴하고 $|\operatorname{J}_{-1/2}(x)|$는 $\infty$로 발산합니다. 그러므로 어떤 실수 $c$를 곱해도 $\operatorname{J}_{-1/2} = c\operatorname{J}_{1/2}$이 되지 않습니다.
:::

:::counterexample[차수가 $-1$ 이하일 때의 (6)]
(6)의 가정 $\nu > -1$은 뺄 수 없습니다. $\nu = -1$이면 $\operatorname{J}_{-1} = -\operatorname{J}_1$이고, (6)을 차수 $1$에 쓰면 $0 < x \le 2\sqrt{2}$에서 $\operatorname{J}_1(x) > 0$이므로 $\operatorname{J}_{-1}(x) < 0$입니다. $-2 < \nu < -1$이면 $\mathsf{G}(\nu + 1) = (\nu + 1)\,\mathsf{G}(\nu + 2)$가 음수이므로, (4)의 (i)에 의해 $0$에 가까운 양수 $x$에서 $\operatorname{J}_\nu(x) < 0$입니다.
:::

## 확인 질문

:::check[$\operatorname{J}_0(2)$의 부호]
$\operatorname{J}_0(2)$가 양수라는 것을 (6)으로 설명하고, 급수의 처음 네 항으로 값을 어림하십시오.

**답.** $\nu = 0$이면 $2\sqrt{\nu + 1} = 2$이므로 $x = 2$는 (6)의 범위의 오른쪽 끝입니다. 따라서 $\operatorname{J}_0(2) > 0$입니다. $\frac{x}{2} = 1$이므로 급수는 $\sum_k \frac{(-1)^k}{(k!)^2}$이고 처음 네 항의 합은
$$
1 - 1 + \frac{1}{4} - \frac{1}{36} = \frac{2}{9} = 0.222\ldots
$$
입니다. 실제 값은 $0.22389\ldots$입니다.
:::

:::check[$\operatorname{J}_\nu'$의 $0$ 근처]
$\nu = \frac{1}{2}$일 때 $x$가 $0$으로 가면 $\operatorname{J}_{1/2}(x)$는 $0$으로 수렴합니다. $\operatorname{J}_{1/2}'(x)$는 어떻게 됩니까?

**답.** (4)의 (i)에 의해 $x^{1/2}\operatorname{J}_{1/2}'(x)$는 $\frac{1}{2}\cdot 2^{-1/2}\,\mathsf{G}(\frac{3}{2})$로 수렴합니다. [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (2)에 의해 $\Gamma(\frac{3}{2}) = \frac{\sqrt{\pi}}{2}$이므로 이 극한은 $\frac{1}{\sqrt{2\pi}}$이고 양수입니다. 따라서 $\operatorname{J}_{1/2}'(x)$는 $0^+$에서 $\infty$로 발산합니다. 함숫값은 $0$으로 가지만 그래프는 점점 가팔라집니다.
:::
