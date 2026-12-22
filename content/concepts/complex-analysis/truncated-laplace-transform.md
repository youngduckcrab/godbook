---
title: 잘린 라플라스 변환
title_en: Truncated Laplace Transform
aliases: [유한 구간 위의 라플라스 변환, 라플라스 변환, truncated Laplace transform, finite Laplace transform]
kind: definition
field: complex-analysis
msc: ["30", "44"]
level: undergrad
summary: "[0, ∞) 에서 국소 적분가능한 실함수 f 와 양의 실수 T 에 대하여, 복소수 z 에서의 값이 f(t)exp(−zt) 를 0 에서 T 까지 적분한 것인 함수 g_T 를 f 의 T 에서 잘린 라플라스 변환이라 한다. g_T 는 정함수이다. |f| ≤ B 이면 z 의 실수부 x 가 양수일 때 T 를 키우면 값이 복소수 하나로 수렴하고 남은 차이는 B exp(−Tx)/x 이하이며, x 가 음수일 때 |g_T(z)| 는 B exp(−Tx)/|x| 이하임을 증명한다."
requires: [improper-integral, riemann-integral, unbounded-interval-notation, real-valued-function, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, uniform-convergence-and-complex-valued-integrals, product-is-integrable, monotonicity-of-the-integral, derivative-of-complex-valued-function, continuous-implies-integrable, fundamental-theorem-for-complex-valued-functions, complex-exponential-function, addition-law-of-complex-exponential, exponential-function, limits-of-exponential-logarithm-and-powers, complex-power-series, radius-of-convergence-of-complex-power-series, complex-power-series-is-holomorphic, complex-derivative, convergence-of-complex-sequences, power-of-a-complex-number, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, archimedean-property, cosine-and-sine]
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "10절 Newman's Tauberian Theorem, (10.2) (p.16), Step 1 과 (10.4), Step 2 와 (10.5) (p.17), Remark 10.14 (p.20); 9절 Laplace Transforms, Theorem 9.1 (p.15)"
    checked: original
    note: "출처의 (10.2)는 유계이고 조각마다 연속인 f : [0, ∞) → ℂ 에 대하여 g_T 를 이 항목과 같은 식으로 정하고, 이름은 붙이지 않는다. 'Laplace transform'은 9절에서 0 부터 ∞ 까지의 적분에 쓰는 이름이다. 이 항목은 f 를 실함수로 하고, 조각마다 연속 대신 국소 적분가능을 가정한다. (3)의 계산은 Step 1 과 (10.4), (4)의 계산은 Step 2 와 (10.5)의 것이다. 출처의 (10.4)는 g 가 0 부터 ∞ 까지의 적분일 때의 |g(z) − g_T(z)| 의 어림이고, 이 항목은 복소수값 함수의 이상적분을 정의하지 않고 (3)에서 T 와 T' 의 차를 어림한 뒤 (5)에서 T' 을 키운다. (2)의 증명은 Remark 10.14 의 둘째 방법(지수함수를 멱급수로 쓰고 적분과 합의 순서를 바꾸는 것)이고, 거기서는 수렴 반지름을 코시–아다마르 공식으로 구하지만 여기서는 모든 점에서 수렴한다는 것을 바로 쓴다. 출처 Theorem 9.1 은 |f(t)| ≤ A exp(Bt) 이면 0 부터 ∞ 까지의 라플라스 변환이 Re z > B 에서 정칙이라는 정리이다."
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 연습문제 3.4.20, trench_real_analysis.tex:12167–12175"
    checked: original
    note: "연습문제 3.4.20 (a)는 [0, ∞) 에서 연속인 h 에 대하여 e^{−s₀x}h(x) 의 이상적분이 절대수렴하면 s > s₀ 인 실수 s 에서도 e^{−sx}h(x) 의 이상적분이 절대수렴한다는 것을, (b)는 절대수렴을 모두 수렴으로 바꾼 것을 증명하게 한다. (5)는 유계인 f 를 가정하고 복소수 z 에서 쓰는 닮은 사실이며, 남은 차이의 어림을 함께 적는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
구간 $[0, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이고, 실함수와 제한은 [[real-valued-function]], 국소 적분가능은 [[improper-integral|이상적분]], 실함수의 적분은 [[riemann-integral]]의 것이다. 복소수값 함수의 적분가능과 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 복소 지수함수 $\exp$는 [[complex-exponential-function]], 실수의 지수함수는 [[exponential-function]], 정함수는 [[complex-derivative|복소 미분]]의 것이다.

아래에서 $f : [0, \infty) \to \mathbb{R}$는 $[0, \infty)$에서 국소 적분가능한 실함수이고, $T$는 양의 실수이다.

**잘린 라플라스 변환.** 복소수 $z$마다 $t$에서의 값이 $f(t)\exp(-zt)$, 곧 $\iota(f(t))\exp(-z\,\iota(t))$인 함수 $[0, T] \to \mathbb{C}$는 적분가능하다(아래 (1)). $z$에서의 값이
$$
g_T(z) = \int_0^T f(t)\exp(-zt)\,dt
$$
인 함수 $g_T : \mathbb{C} \to \mathbb{C}$를 $f$의 **$T$에서 잘린 라플라스 변환**(Laplace transform of $f$ truncated at $T$)이라 한다. 기호 $g_T$는 어느 $f$의 것인지 분명할 때 이 뜻으로 쓴다.

다음이 성립한다. (3)–(5)에서 $B$는 $[0, \infty)$의 모든 $t$에서 $|f(t)| \le B$인 실수이고, $z$는 복소수, $x = \operatorname{Re} z$이다.

1. (**적분가능**) 모든 복소수 $z$에서 $t$에서의 값이 $f(t)\exp(-zt)$인 함수는 $[0, T]$에서 적분가능하다.
2. (**정함수**) $g_T$는 정함수이다. $f$가 $[0, \infty)$에서 유계가 아니어도 된다.
3. (**실수부가 양수인 곳의 차이**) $0 < x$이고 $T \le T'$인 실수 $T'$에 대하여
   $$
   |g_{T'}(z) - g_T(z)| \le \frac{B\exp(-Tx)}{x}
   $$
   이다.
4. (**실수부가 음수인 곳의 크기**) $x < 0$이면
   $$
   |g_T(z)| \le \frac{B\exp(-Tx)}{|x|}
   $$
   이다.
5. (**$T$를 키울 때의 극한**) $0 < x$라 하자. 복소수 $L$에 대하여 다음 조건을 생각하자.

   (가) 모든 양의 실수 $\varepsilon$에 대하여 실수 $K$가 있어, $0 < T$이고 $K < T$인 모든 실수 $T$에서 $|g_T(z) - L| < \varepsilon$이다.
   - (i) (가)를 만족하는 복소수 $L$이 정확히 하나 있다.
   - (ii) $L$이 (가)를 만족하면 모든 양의 실수 $T$에서
     $$
     |L - g_T(z)| \le \frac{B\exp(-Tx)}{x}
     $$
     이다.
6. (**$0$에서의 값**) $g_T(0) = \displaystyle\int_0^T f(t)\,dt$, 곧 $g_T(0) = \iota\bigl(\int_0^T f\bigr)$이다.
:::

:::english
The interval $[0, \infty)$ is that of the entry on notation for unbounded intervals; real-valued functions and restrictions are those of the entry on real-valued functions; local integrability is that of the entry on improper integrals; and integrals of real-valued functions are those of the entry on the Riemann integral. Integrability and integrals of complex-valued functions are those of the entry on the integral of a complex-valued function. Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$ and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$ and the convention for writing real numbers in place of complex numbers are those of the entry on the field of complex numbers; and absolute values are those of the entry on the modulus of a complex number. The complex exponential function $\exp$ and the real exponential function are those of their entries, and entire functions are those of the entry on the complex derivative.

Below, $f : [0, \infty) \to \mathbb{R}$ is a real-valued function that is locally integrable on $[0, \infty)$, and $T$ is a positive real number.

**Truncated Laplace transform.** For each complex number $z$, the function $[0, T] \to \mathbb{C}$ whose value at $t$ is $f(t)\exp(-zt)$, that is $\iota(f(t))\exp(-z\,\iota(t))$, is integrable (see (1) below). The function $g_T : \mathbb{C} \to \mathbb{C}$ whose value at $z$ is
$$
g_T(z) = \int_0^T f(t)\exp(-zt)\,dt
$$
is called the **Laplace transform of $f$ truncated at $T$**. The symbol $g_T$ is used with this meaning when it is clear which $f$ is meant.

The following hold. In (3)–(5), $B$ is a real number with $|f(t)| \le B$ for every $t$ in $[0, \infty)$, $z$ is a complex number, and $x = \operatorname{Re} z$.

1. (**Integrability**) For every complex number $z$, the function whose value at $t$ is $f(t)\exp(-zt)$ is integrable on $[0, T]$.
2. (**Entire function**) $g_T$ is an entire function. Here $f$ need not be bounded on $[0, \infty)$.
3. (**The difference where the real part is positive**) If $0 < x$ and $T'$ is a real number with $T \le T'$, then
   $$
   |g_{T'}(z) - g_T(z)| \le \frac{B\exp(-Tx)}{x}.
   $$
4. (**The size where the real part is negative**) If $x < 0$, then
   $$
   |g_T(z)| \le \frac{B\exp(-Tx)}{|x|}.
   $$
5. (**The limit as $T$ grows**) Let $0 < x$. For a complex number $L$, consider the following condition.

   (A) For every positive real number $\varepsilon$ there is a real number $K$ such that $|g_T(z) - L| < \varepsilon$ for every real number $T$ with $0 < T$ and $K < T$.
   - (i) There is exactly one complex number $L$ satisfying (A).
   - (ii) If $L$ satisfies (A), then for every positive real number $T$
     $$
     |L - g_T(z)| \le \frac{B\exp(-Tx)}{x}.
     $$
6. (**The value at $0$**) $g_T(0) = \displaystyle\int_0^T f(t)\,dt$, that is, $g_T(0) = \iota\bigl(\int_0^T f\bigr)$.
:::

## 직관

$g_T(z)$는 $f$에 무게 $\exp(-zt)$를 곱해 $0$부터 $T$까지 모은 것입니다. $z = 0$이면 무게가 $1$이어서 $\int_0^T f$ 자신이 나옵니다. 우리가 알고 싶은 것이 $T$를 키울 때의 $\int_0^T f$라면, 그것은 함수 $g_T$의 $0$에서의 값이 어디로 가는지를 묻는 것과 같습니다. 이렇게 바꾸면 $0$ 하나가 아니라 복소평면 전체에서 $g_T$를 다룰 수 있고, $g_T$는 정함수이므로 코시 정리 같은 도구를 쓸 수 있습니다.

무게의 크기는 $|\exp(-zt)| = \exp(-xt)$입니다. $x > 0$이면 $t$가 클수록 무게가 작아지므로, $T$ 뒤의 남은 부분은 아무리 길게 모아도 $B\exp(-Tx)/x$를 넘지 못합니다. $x < 0$이면 거꾸로 $t$가 클수록 무게가 커져서, $0$부터 $T$까지 모은 것의 크기를 끝점 $T$에서의 무게 $\exp(-Tx)$가 정합니다. 두 어림이 부호만 다르고 같은 꼴이라는 점을 뒤에서 함께 씁니다.

$x = 0$이면 두 어림 모두 분모가 $0$이 되어 뜻이 없습니다. 무게의 크기가 늘 $1$이므로 $f$가 유계라는 것만으로는 $T$를 키울 때 $g_T(z)$가 어떻게 되는지 알 수 없습니다. $z = 0$도 이 경우에 듭니다.

(1), (2), (6)의 증명은 닫힌구간 $[0, T]$ 위에서만 이루어지므로 상계 $B$를 쓰지 않습니다. $B$는 $T$를 움직이는 (3)–(5)에서 쓰입니다.

## 증명

:::idea
(2)는 $\exp(-zt)$를 멱급수로 펴서 항마다 적분하면 $z$의 멱급수가 된다는 것이고, 그 급수가 모든 $z$에서 수렴하므로 정함수이다. (3)과 (4)는 적분의 절댓값을 절댓값의 적분으로 누르고 $\exp(-xt)$를 직접 적분한다. (5)는 (3)에서 나오는 코시 수열과 $\mathbb{C}$의 완비성이다.
:::

:::hint
(2)에서 $[0, T]$ 위의 $|f|$의 상계를 $C$라 하면, $n$번째 항 $f(t)(-z)^n t^n / n!$의 절댓값은 $t$와 상관없이 $C(|z|T)^n / n!$ 이하이다.
:::

:::proof
[[integral-of-complex-valued-function|복소수값 함수의 적분]]을 "적분", [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]을 "성질"로 줄여 쓴다. $[0, T] \subseteq [0, \infty)$이고 $f$가 국소 적분가능하므로 $f$는 $[0, T]$에서 적분가능하고, [[riemann-integral]]의 (6)에 의해 $[0, T]$의 모든 $t$에서 $|f(t)| \le C$인 실수 $C$가 있다($0 \le |f(0)| \le C$이다).

**1의 증명.** $e_z(t) = \exp(-zt)$로 두자. [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)을 $c_0 = -z$로 쓰면 $e_z$는 연속미분가능하므로 $\operatorname{Re} e_z$와 $\operatorname{Im} e_z$는 연속인 실함수이고, $[0, T]$에서 적분가능하다([[continuous-implies-integrable]]). [[complex-field]]의 (2)의 (ii)에 의해 $f(t)e_z(t)$의 실수부는 $f(t)\operatorname{Re} e_z(t)$, 허수부는 $f(t)\operatorname{Im} e_z(t)$이고, [[product-is-integrable|곱의 적분가능성]]의 (1)에 의해 둘 다 $[0, T]$에서 적분가능하다. 적분의 정의에 의해 결론을 얻는다.

**2의 증명.** $0$ 이상인 정수 $n$마다
$$
a_n = \frac{(-1)^n}{n!} \int_0^T f(t)\,t^n\,dt
$$
로 둔다. $t^n$의 함수는 연속이므로 곱의 적분가능성의 (1)에 의해 이 적분이 정해진다. 복소수 $z$를 하나 잡고
$$
f_n(t) = f(t)\,\frac{(-z)^n\,t^n}{n!}
$$
로 둔다($0 \le t \le T$). $f_n$은 실함수 $f(t)\,t^n$을 $\iota$로 옮긴 함수의 복소수배이므로, 적분의 (2)와 성질의 (1)에 의해 적분가능하고 $\int_0^T f_n = \iota(a_n)\,z^n$이다. 여기서 $(-z)^n = (-1)^n z^n$이다([[power-of-a-complex-number]]의 (3)).

$[0, T]$의 모든 $t$에서 [[modulus-of-complex-number]]의 (3)과 (5)에 의해
$$
|f_n(t)| \le M_n, \qquad M_n = C\,\frac{(|z|T)^n}{n!}
$$
이고, [[complex-exponential-function]]의 (1)을 복소수 $\iota(|z|T)$에 쓰면 $(M_n)_{n \ge 0}$의 급수는 수렴한다. 따라서 [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (3)의 (iv)에 의해 $(f_n)_{n \ge 0}$의 함수항 급수는 $[0, T]$ 위에서 합 사상으로 고르게 수렴한다. 복소 지수함수의 정의에 의해 그 합 사상의 $t$에서의 값은 $f(t)\exp(-zt)$이다. 같은 항목의 (5)에 의해 항별로 적분할 수 있어서
$$
g_T(z) = \sum_{n=0}^{\infty} \int_0^T f_n = \sum_{n=0}^{\infty} a_n z^n
$$
이다. $a_n$은 $z$와 상관없고 $z$는 임의의 복소수였으므로, 중심이 $0$이고 계수가 $(a_n)_{n \ge 0}$인 [[complex-power-series|복소 멱급수]]는 모든 복소수에서 수렴하고 $g_T$는 그것이 $\mathbb{C}$ 위에 나타내는 함수이다([[radius-of-convergence-of-complex-power-series|복소 멱급수의 수렴 반지름]]의 (3), (7)). [[complex-power-series-is-holomorphic|복소 멱급수가 나타내는 함수의 미분]]의 (4)에 의해 $g_T$는 정함수이다.

**절댓값의 적분.** $x = \operatorname{Re} z \ne 0$이고 $0 \le \alpha < \beta$인 실수 $\alpha$, $\beta$에 대하여
$$
\begin{aligned}
&\left| \int_\alpha^\beta f(t)\exp(-zt)\,dt \right| \\
&\quad \le B\,\frac{\exp(-x\alpha) - \exp(-x\beta)}{x}
\end{aligned}
$$
임을 보인다. (1)을 $T = \beta$로 쓰고 적분의 (4)를 쓰면 왼쪽의 적분이 정해진다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해 $|\exp(-zt)| = \exp(-xt)$이므로 $[\alpha, \beta]$의 모든 $t$에서 $|f(t)\exp(-zt)| \le B\exp(-xt)$이다. 성질의 (2), (3)과 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)에 의해 왼쪽은 $B\int_\alpha^\beta \exp(-xt)\,dt$ 이하이다. [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (4)의 (i)을 $c_0 = \iota(-x)$로 쓰고 복소 지수함수의 (2)와 적분의 (2)로 실수의 식으로 옮기면
$$
\begin{aligned}
&\int_\alpha^\beta \exp(-xt)\,dt \\
&\quad = \frac{\exp(-x\alpha) - \exp(-x\beta)}{x}
\end{aligned}
$$
이므로 주장이 성립한다. $0 \le |f(0)| \le B$이므로 $B$는 $0$ 이상이다.

**3의 증명.** $T' = T$이면 왼쪽이 $0$이고 오른쪽은 $0$ 이상이다. $T < T'$이면 적분의 (4)의 (iii)에 의해 $g_{T'}(z) - g_T(z) = \int_T^{T'} f(t)\exp(-zt)\,dt$이다. 위의 부등식을 $\alpha = T$, $\beta = T'$로 쓰고 $\exp(-xT') > 0$, $x > 0$을 쓰면 결론을 얻는다.

**4의 증명.** 위의 부등식을 $\alpha = 0$, $\beta = T$로 쓰면 $x = -|x|$이고 $\exp(0) = 1$이므로
$$
\begin{aligned}
|g_T(z)| &\le B\,\frac{\exp(-Tx) - 1}{|x|} \\
&\le \frac{B\exp(-Tx)}{|x|}
\end{aligned}
$$
이다.

**5의 증명.** *있다는 것.* 자연수 $n$에 대하여 $z_n = g_n(z)$로 둔다($T = n$). $\varepsilon > 0$이라 하자. $x > 0$이므로 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 실수 $K$가 있어 $K < T$이면 $B\exp(-Tx)/x < \varepsilon$이다. [[archimedean-property]]의 (1)에 의해 $K < M$인 자연수 $M$을 잡으면, $M \le n \le k$인 자연수 $n$, $k$에서 (3)에 의해 $|z_k - z_n| \le B\exp(-nx)/x < \varepsilon$이다. 따라서 $(z_n)$은 코시 수열이고 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (5)에 의해 어떤 복소수 $L$로 수렴한다.

$T$를 양의 실수, $\eta$를 양의 실수라 하자. $(z_n)$이 $L$로 수렴하므로 $T \le n$이고 $|z_n - L| < \eta$인 자연수 $n$이 있고, 삼각부등식([[complex-triangle-inequality]]의 (2))과 (3)에 의해
$$
\begin{aligned}
&|L - g_T(z)| \\
&\quad \le |L - g_n(z)| + |g_n(z) - g_T(z)| \\
&\quad < \eta + \frac{B\exp(-Tx)}{x}
\end{aligned}
$$
이다. $\eta$는 임의의 양의 실수이므로 $|L - g_T(z)| \le B\exp(-Tx)/x$이다. 위의 $K$에 대하여 $0 < T$이고 $K < T$이면 이 값이 $\varepsilon$보다 작으므로 $L$은 (가)를 만족한다.

*하나뿐이고 (ii)가 성립한다는 것.* $L_1$이 (가)를 만족한다고 하자. $\eta > 0$에 대하여 $L$과 $L_1$의 (가)에서 얻은 두 실수보다 큰 양의 실수 $T$를 잡으면 $|L - L_1| \le |L - g_T(z)| + |g_T(z) - L_1| < 2\eta$이다. $\eta$는 임의이므로 $L_1 = L$이다. 따라서 (가)를 만족하는 복소수는 위의 $L$ 하나뿐이고, 그 $L$에 대해 (ii)의 부등식은 이미 보였다.

**6의 증명.** $z = 0$이면 복소 지수함수의 (3)에 의해 모든 $t$에서 $\exp(-zt) = 1$이므로 피적분함수는 $f$를 $\iota$로 옮긴 함수이고, 적분의 (2)에 의해 그 적분은 $\iota\bigl(\int_0^T f\bigr)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[값이 1 인 상수함수]
모든 $t$에서 $f(t) = 1$이라 합시다. (6)에 의해 $g_T(0) = T$이고, $z \ne 0$이면 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (4)의 (i)에 의해
$$
g_T(z) = \frac{1 - \exp(-Tz)}{z}
$$
입니다. 식만 보면 $0$에서 문제가 있을 것 같지만 (2)에 의해 $g_T$는 정함수입니다. $B = 1$로 두면 $\operatorname{Re} z = x > 0$일 때 $|g_T(z) - 1/z| = \exp(-Tx)/|z|$이고, $|z| \ge x$이므로 (5)의 (ii)와 맞습니다. 이때 (5)의 $L$은 $1/z$입니다.
:::

:::counterexample[f = cos 이고 z = i 이면 값이 유계가 아니다]
$f(t) = \cos t$이고 $z = i$라 합시다. $|f(t)| \le 1$이고 $\operatorname{Re} z = 0$입니다. [[cosine-and-sine|코사인과 사인]]의 (1)과 (3)에서 $\cos t = \bigl(\exp(it) + \exp(-it)\bigr)/2$이므로 $\cos t \exp(-it) = \bigl(1 + \exp(-2it)\bigr)/2$이고
$$
g_T(i) = \frac{T}{2} + \frac{1 - \exp(-2iT)}{4i}
$$
입니다. 둘째 항의 절댓값은 $1/2$ 이하이므로 $T$를 키우면 $|g_T(i)|$는 어떤 실수보다도 커집니다. 실수부가 $0$인 점에서는 $f$가 유계여도 (5)의 (가)를 만족하는 복소수가 없을 수 있습니다.
:::

## 확인 질문

:::check[$x > 0$일 때 $T$와 상관없는 $|g_T(z)|$의 상계가 있는가?]
있습니다. 증명의 부등식을 $\alpha = 0$, $\beta = T$로 쓰면 $|g_T(z)| \le B(1 - \exp(-Tx))/x \le B/x$입니다. $x < 0$일 때의 (4)의 상계 $B\exp(-Tx)/|x|$는 $T$와 함께 커집니다.
:::

:::check[$f(t) = t$이면 (2)와 (3)은 어떻게 되는가?]
$f$는 $[0, \infty)$에서 연속이므로 국소 적분가능하고, (2)에 의해 $g_T$는 정함수입니다. 그러나 모든 $t \ge 0$에서 $t \le B$인 실수 $B$는 없으므로 (3)–(5)는 이 $f$에 대해 아무것도 말하지 않습니다.
:::
