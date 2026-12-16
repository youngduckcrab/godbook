---
title: 비르팅거 부등식
title_en: Wirtinger's Inequality
aliases: [Wirtinger's inequality, 비르팅거의 부등식, 주기함수의 비르팅거 부등식]
kind: theorem
field: differential-geometry
msc: ["26D10", "42A16"]
level: undergrad
summary: "u 가 연속미분가능한 2π-주기 실함수이고 한 주기에서의 적분이 0 이면 한 주기에서 ∫u² ≤ ∫u′² 이고, 등호는 정확히 u 가 α cos x + β sin x 꼴일 때 성립한다. 증명은 실수 꼴 푸리에 계수로 두 적분을 급수로 쓰고 항마다 비교한다. 평균을 빼면 아무 연속미분가능한 2π-주기 실함수에도 쓸 수 있다."
requires: [function-composition, real-number-arithmetic, order-properties-of-reals, interval, continuous-function, continuity-of-sum-and-product, derivative, continuously-differentiable, riemann-integral, linearity-of-the-integral, continuous-implies-integrable, finite-sum-of-reals, series-and-partial-sums, sum-of-a-series, complex-number, complex-field, cosine-and-sine, derivative-of-complex-valued-function, periodic-function, integral-of-periodic-function, trigonometric-polynomial, fourier-coefficients, parseval-theorem, fourier-coefficients-of-derivative]
proof: full
sources:
  - ref: samarakkody-isoperimetric-formalization
    loc: "5 Wirtinger's Inequality, 5.1 Statement and Context 의 Theorem 5.1 (p.15); 5.2 Proof via Parseval (pp.15–16); 5.3 Lean Formalization (pp.16–17)"
    checked: original
    note: "출처 Theorem 5.1 은 연속인 도함수를 갖는 2π-주기 실함수 f 가 ∫_0^{2π} f = 0 을 만족하면 ∫_0^{2π} f² ≤ ∫_0^{2π} f′² 이고, 등호는 정확히 f(x) = a cos x + b sin x 일 때라고 진술한다. 이 항목의 (2), (3)이 그 진술이고, 적분 구간을 길이 2π 인 아무 구간으로 둔 것만 다르다. 출처의 증명(5.2)은 f 의 푸리에 급수가 f 로 고르게 수렴한다는 것과 항별 미분으로 f′ 의 급수를 얻은 뒤 두 함수에 파스발 정리를 쓰고, 항마다 a_n² + b_n² ≤ n²(a_n² + b_n²) 를 더한다. 이 항목의 증명은 고른 수렴과 항별 미분 대신 도함수의 푸리에 계수의 관계(fourier-coefficients-of-derivative 의 (3))로 (1)의 둘째 식을 얻고, 등호에서는 출처가 급수 (12)로 결론짓는 f = a₁ cos x + b₁ sin x 를 '계수가 같은 연속함수는 같다'(parseval-theorem 의 (3))로 얻는다. 출처는 ∫_0^{2π} f = 0 이 a₀ = (1/π)∫_{−π}^{π} f = 0 을 준다고 적는다. 두 적분 구간에서 값이 같은 근거는 주기함수의 적분이 구간에 무관하다는 것(integral-of-periodic-function 의 (5))이다. 또 출처는 f′ 의 사인 계수를 n a_n 이라 적지만 실제 값은 −n a_n 이다(제곱만 쓰이므로 결론에는 영향이 없다). (1)의 둘째 식은 출처 5.3(p.16)이 Lean 에서 'Wirtinger's identity' 라는 이름으로 진술하는 식 (1/π)∫_{−π}^{π} (f′)² = Σ_{n≥1} n²(a_n² + b_n²) 과 같은 식이다(출처는 이 식을 가정 h_int_sq 로 받는다). 예시 '진동수 2인 코사인'의 '부등식이 엄격한 것은 진동수 1 이 아닌 성분이 있기 때문'은 출처 5.2 의 Equality condition(p.16)이 n ≥ 2 이면 n² − 1 > 0 이어서 a_n = b_n = 0 이라고 적는 것과 같은 발상이다. 예시 '등호가 성립하는 함수'는 Theorem 5.1 의 등호 꼴 a cos x + b sin x 의 한 경우이다. (4)의 평균을 뺀 꼴은 출처가 정리로 진술하지 않는다. 출처 7.5(p.22)는 등주 부등식의 증명에서 곡선을 x 방향으로 옮겨 ∫_0^{2π} f = 0 으로 놓은 뒤 Theorem 5.1 을 쓴다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(반바퀴의 부호, 등호 경우)"
updated: 2026-12-16
---

:::statement
$2\pi$-주기는 [[periodic-function|주기함수]]의 것이고, 실함수의 연속미분가능과 도함수 $u'$은 [[continuously-differentiable|연속미분가능한 함수]]와 [[derivative|미분계수와 도함수]]의 것이며, 적분은 [[riemann-integral]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. 급수의 수렴과 합 $\sum_{k=1}^{\infty}$는 [[series-and-partial-sums|급수와 부분합]], [[sum-of-a-series|급수의 합의 기호]]의 것이다.

다음이 성립한다. 아래에서 $u : \mathbb{R} \to \mathbb{R}$는 연속미분가능하고 $2\pi$-주기인 함수이고, $a$는 실수이다. $u$, $u'$은 연속이고, 실함수 $u$, $u^2$, $u'^2$은 $2\pi$-주기이며 모든 닫힌구간에서 적분가능하고, 그 적분 $\int_a^{a + 2\pi}$는 $a$에 따르지 않는다. 정수 $k \ge 0$과 $m \ge 1$에 대하여 실수
$$
\begin{aligned}
\alpha_k &= \frac{1}{\pi}\int_{-\pi}^{\pi} u(x) \cos(kx)\,dx, \\
\beta_m &= \frac{1}{\pi}\int_{-\pi}^{\pi} u(x) \sin(mx)\,dx
\end{aligned}
$$
를 둔다(이 항목 안에서만 쓰는 이름이다).

1. (두 적분의 계수 꼴) 자연수 $k$에서의 값이 $\alpha_k^2 + \beta_k^2$인 실수열의 급수와 $k^2(\alpha_k^2 + \beta_k^2)$인 실수열의 급수는 수렴하고
   $$
   \begin{aligned}
   &\frac{1}{\pi}\int_a^{a + 2\pi} u(x)^2\,dx \\
   &\quad = \frac{\alpha_0^2}{2} + \sum_{k=1}^{\infty} (\alpha_k^2 + \beta_k^2), \\
   &\frac{1}{\pi}\int_a^{a + 2\pi} u'(x)^2\,dx \\
   &\quad = \sum_{k=1}^{\infty} k^2(\alpha_k^2 + \beta_k^2)
   \end{aligned}
   $$
   이다. 또 $\alpha_0 = \frac{1}{\pi}\int_a^{a + 2\pi} u$이다.
2. (비르팅거 부등식) 어떤 실수 $a_0$에서 $\int_{a_0}^{a_0 + 2\pi} u = 0$이면, 모든 실수 $a$에서 $\int_a^{a + 2\pi} u = 0$이고
   $$
   \begin{aligned}
   &\int_a^{a + 2\pi} u(x)^2\,dx \\
   &\quad \le \int_a^{a + 2\pi} u'(x)^2\,dx
   \end{aligned}
   $$
   이다.
3. (등호) (2)의 가정 아래에서 다음 셋은 서로 같다.
   - (가) 어떤 실수 $a$에서 (2)의 부등식이 등호이다.
   - (나) 모든 실수 $a$에서 (2)의 부등식이 등호이다.
   - (다) 실수 $\alpha$, $\beta$가 있어 모든 실수 $x$에서 $u(x) = \alpha\cos x + \beta\sin x$이다.

   (다)이면 $\alpha = \alpha_1$, $\beta = \beta_1$이다. 거꾸로 실수 $\alpha$, $\beta$로 $u(x) = \alpha\cos x + \beta\sin x$라 두면 $u$는 연속미분가능한 $2\pi$-주기함수이고 $\int_{-\pi}^{\pi} u = 0$이다.
4. (평균을 뺀 꼴) $\mu = \frac{1}{2\pi}\int_{-\pi}^{\pi} u$로 두면, 모든 실수 $a$에서
   $$
   \begin{aligned}
   &\int_a^{a + 2\pi} u(x)^2\,dx \\
   &\quad \le \int_a^{a + 2\pi} u'(x)^2\,dx + 2\pi\mu^2
   \end{aligned}
   $$
   이고, 이것이 등호인 것은 정확히 실수 $\alpha$, $\beta$가 있어 모든 실수 $x$에서 $u(x) = \mu + \alpha\cos x + \beta\sin x$일 때이다.
:::

:::english
$2\pi$-periodicity is as in "Periodic Functions"; continuous differentiability and the derivative $u'$ of a real function are as in "Continuously Differentiable Functions" and "Derivative", and integrals are Riemann integrals. Cosine and sine are as in "Cosine and Sine". Convergence and sums $\sum_{k=1}^{\infty}$ of series are as in "Series and Partial Sums" and "Sum of a Series".

The following hold, where $u : \mathbb{R} \to \mathbb{R}$ is continuously differentiable and $2\pi$-periodic and $a$ is a real number. $u$ and $u'$ are continuous, the real functions $u$, $u^2$, $u'^2$ are $2\pi$-periodic and integrable on every closed interval, and the integrals $\int_a^{a + 2\pi}$ do not depend on $a$. For integers $k \ge 0$ and $m \ge 1$ put $\alpha_k = \frac{1}{\pi}\int_{-\pi}^{\pi} u(x)\cos(kx)\,dx$ and $\beta_m = \frac{1}{\pi}\int_{-\pi}^{\pi} u(x)\sin(mx)\,dx$ (names used only in this entry).

1. (Coefficient form of the two integrals) The series with terms $\alpha_k^2 + \beta_k^2$ and $k^2(\alpha_k^2 + \beta_k^2)$ ($k \ge 1$) converge, and
   $\frac{1}{\pi}\int_a^{a + 2\pi} u(x)^2\,dx = \frac{\alpha_0^2}{2} + \sum_{k=1}^{\infty} (\alpha_k^2 + \beta_k^2)$, $\frac{1}{\pi}\int_a^{a + 2\pi} u'(x)^2\,dx = \sum_{k=1}^{\infty} k^2(\alpha_k^2 + \beta_k^2)$. Moreover $\alpha_0 = \frac{1}{\pi}\int_a^{a + 2\pi} u$.
2. (Wirtinger's inequality) If $\int_{a_0}^{a_0 + 2\pi} u = 0$ for some real $a_0$, then $\int_a^{a + 2\pi} u = 0$ for every real $a$ and $\int_a^{a + 2\pi} u(x)^2\,dx \le \int_a^{a + 2\pi} u'(x)^2\,dx$.
3. (Equality) Under the hypothesis of (2) the following are equivalent: (a) equality holds in (2) for some $a$; (b) equality holds in (2) for every $a$; (c) there are real $\alpha$, $\beta$ with $u(x) = \alpha\cos x + \beta\sin x$ for all real $x$. In case (c), $\alpha = \alpha_1$ and $\beta = \beta_1$. Conversely, for real $\alpha$, $\beta$ the function $u(x) = \alpha\cos x + \beta\sin x$ is continuously differentiable, $2\pi$-periodic and satisfies $\int_{-\pi}^{\pi} u = 0$.
4. (Form with the mean removed) With $\mu = \frac{1}{2\pi}\int_{-\pi}^{\pi} u$, for every real $a$ we have $\int_a^{a + 2\pi} u(x)^2\,dx \le \int_a^{a + 2\pi} u'(x)^2\,dx + 2\pi\mu^2$, with equality exactly when there are real $\alpha$, $\beta$ such that $u(x) = \mu + \alpha\cos x + \beta\sin x$ for all real $x$.
:::

## 직관

주기함수를 진동수가 $k = 1, 2, 3, \dots$인 코사인과 사인의 합으로 나누어 보자. 진동수 $k$인 성분 $\alpha_k \cos(kx) + \beta_k \sin(kx)$는 제곱의 적분에 $\pi(\alpha_k^2 + \beta_k^2)$를 보태고, 미분하면 진폭이 $k$배가 되므로 도함수의 제곱의 적분에는 $\pi k^2(\alpha_k^2 + \beta_k^2)$를 보탠다((1)). $k \ge 1$이면 $k^2 \ge 1$이므로 성분마다 도함수 쪽이 크거나 같다. 다만 진동수 $0$인 성분, 곧 상수 부분은 미분하면 사라지므로 이 비교에서 빠진다. 그래서 평균이 $0$이라는 가정이 필요하다((2)).

등호는 $k^2 = 1$인 성분만 남을 때, 곧 진동수 $1$인 성분만 있을 때이다((3)). 평균이 $0$이 아니면 상수 부분 $2\pi\mu^2$만큼을 오른쪽에 더하면 된다((4)).

## 증명

:::idea
$u$를 복소수값 함수 $f = \iota \circ u$로 옮기면 [[parseval-theorem|파스발 정리]]의 (4)가 $\int u^2$를 실수 꼴 계수의 급수로 준다. $f' = \iota \circ u'$에도 같은 정리를 쓰고, [[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]의 (3)으로 $f'$의 계수를 $f$의 계수로 바꾸면 (1)이 된다. 두 급수를 빼면 항이 $(k^2 - 1)(\alpha_k^2 + \beta_k^2) \ge 0$인 급수가 남는다. 등호이면 $k \ge 2$의 계수가 모두 $0$이므로 $u$와 $\alpha_1\cos x + \beta_1\sin x$의 푸리에 계수가 모두 같고, 둘 다 연속이므로 같은 함수이다.
:::

:::hint
$\alpha_0 = 0$일 때 두 급수의 차의 항은 $(k^2 - 1)(\alpha_k^2 + \beta_k^2)$이고, $k = 1$의 항은 $0$이다.
:::

:::proof
**처음 문단의 사실.** $u$는 연속미분가능하므로 $u$와 $u'$은 연속이다([[continuously-differentiable|연속미분가능한 함수]]의 정의와 (1)). [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $u^2$과 $u'^2$도 연속이고, [[continuous-implies-integrable|연속함수의 적분가능성]]의 (2)에 의해 세 함수는 모든 닫힌구간에서 적분가능하다. $f = \iota \circ u : \mathbb{R} \to \mathbb{C}$로 두자. [[periodic-function|주기함수]]의 (1)에 의해 $f$는 $2\pi$-주기이고, [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (3)에 의해 $f$는 연속미분가능하며 $f' = \iota \circ u'$이다. [[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]의 (1)에 의해 $f'$은 $2\pi$-주기이므로 다시 주기함수의 (1)에 의해 $u'$은 $2\pi$-주기이다. 모든 $x$에서 $u(x + 2\pi)^2 = u(x)^2$이고 $u'(x + 2\pi)^2 = u'(x)^2$이므로 $u^2$과 $u'^2$도 $2\pi$-주기이다. [[integral-of-periodic-function|주기함수의 적분]]의 (5)에 의해 이 세 함수에서 $\int_a^{a + 2\pi}$는 $\int_{-\pi}^{\pi}$와 같다. 아래에서는 $a = -\pi$인 경우만 보이면 된다.

**(1).** 도함수의 푸리에 계수의 (1)에 의해 $f$와 $f'$은 연속인 적분가능한 $2\pi$-주기함수이고 실숫값이다. [[fourier-coefficients|푸리에 계수]]의 (4)의 (ii)에 의해 $a_k(f)$는 실수 $\frac{1}{\pi}\int_{-\pi}^{\pi} u(x)\cos(kx)\,dx = \alpha_k$를 $\iota$로 옮긴 것이고 $b_m(f) = \iota(\beta_m)$이다. 같은 이유로 $f'$에 대하여 실수 $\alpha_k'$, $\beta_m'$이 있어 $a_k(f') = \iota(\alpha_k')$, $b_m(f') = \iota(\beta_m')$이다. [[parseval-theorem|파스발 정리]]의 (4)를 $f$와 $f'$에 쓰면, 자연수 $k$에서의 값이 $\alpha_k^2 + \beta_k^2$인 급수와 $\alpha_k'^2 + \beta_k'^2$인 급수가 수렴하고
$$
\begin{aligned}
\frac{1}{\pi}\int_{-\pi}^{\pi} u^2 &= \frac{\alpha_0^2}{2} + \sum_{k=1}^{\infty} (\alpha_k^2 + \beta_k^2), \\
\frac{1}{\pi}\int_{-\pi}^{\pi} u'^2 &= \frac{\alpha_0'^2}{2} + \sum_{k=1}^{\infty} (\alpha_k'^2 + \beta_k'^2)
\end{aligned}
$$
이다. 도함수의 푸리에 계수의 (3)에 의해 $\iota(\alpha_0') = a_0(f') = 0$이고, 자연수 $k$에서
$$
\begin{aligned}
\iota(\alpha_k') &= a_k(f') = k\,b_k(f) \\
&= \iota(k\beta_k), \\
\iota(\beta_k') &= b_k(f') = -k\,a_k(f) \\
&= \iota(-k\alpha_k)
\end{aligned}
$$
이다([[complex-field]]의 (2)와 (3)의 약속). $\iota$는 단사이므로 $\alpha_0' = 0$, $\alpha_k' = k\beta_k$, $\beta_k' = -k\alpha_k$이고 $\alpha_k'^2 + \beta_k'^2 = k^2(\alpha_k^2 + \beta_k^2)$이다. 따라서 둘째 급수는 $k^2(\alpha_k^2 + \beta_k^2)$의 급수이고 (1)의 두 식이 성립한다. 끝으로 [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $\cos(0x) = \cos 0 = 1$이므로 $\alpha_0 = \frac{1}{\pi}\int_{-\pi}^{\pi} u$이다.

**(2).** 처음 문단에 의해 $\int_a^{a + 2\pi} u = \int_{a_0}^{a_0 + 2\pi} u = 0$이므로 (1)에 의해 $\alpha_0 = 0$이다. 자연수 $k$에서 $t_k = \alpha_k^2 + \beta_k^2$, $w_k = (k^2 - 1)t_k$로 두자(이 증명 안에서만 쓰는 이름이다). (1)의 두 급수가 수렴하므로 [[sum-of-a-series|급수의 합의 기호]]의 (3)에 의해 $w_k = k^2 t_k - t_k$의 급수도 수렴하고
$$
\begin{aligned}
\sum_{k=1}^{\infty} w_k &= \sum_{k=1}^{\infty} k^2 t_k - \sum_{k=1}^{\infty} t_k \\
&= \frac{1}{\pi}\Bigl(\int_{-\pi}^{\pi} u'^2 - \int_{-\pi}^{\pi} u^2\Bigr)
\end{aligned}
$$
이다. 자연수 $k$에서 $1 \le k$이므로 $1 \le k^2$이고, $0 \le t_k$이므로 $0 \le w_k$이다. 급수의 합의 (4)의 (ii)에 의해 $0 \le \sum_{k=1}^{\infty} w_k$이다(빈 합 $k = 0$의 경우). $\pi > 0$을 곱하면 $\int_{-\pi}^{\pi} u^2 \le \int_{-\pi}^{\pi} u'^2$이다.

**(3).** (가)와 (나)가 같은 것은 처음 문단에 의해 두 적분이 $a$에 따르지 않기 때문이다.

(나)이면 (다): (2)의 증명의 이름으로 $\sum_{k=1}^{\infty} w_k = 0$이다. $k_0 \ge 2$인 정수라 하자. 급수의 합의 (4)의 (ii)에 의해 $0 \le \sum_{k=1}^{k_0 - 1} w_k \le 0$이고 $0 \le \sum_{k=1}^{k_0} w_k \le 0$이므로 두 유한 합은 $0$이다. [[finite-sum-of-reals|실수의 유한 합]]의 (3)에 의해 $\sum_{k=1}^{k_0} w_k = \sum_{k=1}^{k_0 - 1} w_k + w_{k_0}$이므로 $w_{k_0} = 0$이다. $k_0^2 - 1 > 0$이므로 $t_{k_0} = \alpha_{k_0}^2 + \beta_{k_0}^2 = 0$이고, 제곱은 $0$ 이상이므로 $\alpha_{k_0} = \beta_{k_0} = 0$이다. 또 $\alpha_0 = 0$이다.

$g(x) = \alpha_1\cos x + \beta_1\sin x$로 정한 실함수 $g : \mathbb{R} \to \mathbb{R}$와 $G = \iota \circ g$를 두자. [[trigonometric-polynomial|삼각다항식]]의 (4)의 (iii)을 $N = 1$, $a_0 = 0$, $a_1 = \alpha_1$, $b_1 = \beta_1$에 쓰면, $G$는
$$
\begin{gathered}
c_0 = 0, \quad c_1 = \frac{\alpha_1 - i\beta_1}{2}, \\
c_{-1} = \frac{\alpha_1 + i\beta_1}{2}
\end{gathered}
$$
이 나타내는 차수가 $1$ 이하인 삼각다항식이다. 같은 항목의 (1)의 (ii)에 의해 자연수 $M \ge 1$마다 $1 < |n| \le M$에서 계수를 $0$으로 늘려도 $G$를 나타내므로, [[fourier-coefficients|푸리에 계수]]의 (6)에 의해 $\hat{G}(0) = 0$, $\hat{G}(1) = c_1$, $\hat{G}(-1) = c_{-1}$이고 $|n| \ge 2$이면 $\hat{G}(n) = 0$이다. 한편 푸리에 계수의 (4)의 (i)에 의해 $\hat{f}(0) = a_0(f)/2 = \iota(\alpha_0)/2 = 0$이고, 자연수 $n$에서
$$
\begin{aligned}
\hat{f}(n) &= \frac{\iota(\alpha_n) - i\,\iota(\beta_n)}{2}, \\
\hat{f}(-n) &= \frac{\iota(\alpha_n) + i\,\iota(\beta_n)}{2}
\end{aligned}
$$
이다. $n = 1$이면 이것은 $c_1$, $c_{-1}$이고, $n \ge 2$이면 $\alpha_n = \beta_n = 0$이므로 $0$이다. 따라서 모든 정수 $n$에서 $\hat{f}(n) = \hat{G}(n)$이다. $f$는 연속이고(처음 문단) $G$는 삼각다항식의 (5)에 의해 연속이므로, 파스발 정리의 (3)에 의해 $f = G$이다. $\iota$가 단사이므로 $u = g$이고, (다)가 $\alpha = \alpha_1$, $\beta = \beta_1$로 성립한다.

(다)이면 (나)이고 $\alpha = \alpha_1$, $\beta = \beta_1$: $u(x) = \alpha\cos x + \beta\sin x$라 하자. 위와 같이 $f = \iota \circ u$는 $c_0 = 0$, $c_1 = (\alpha - i\beta)/2$, $c_{-1} = (\alpha + i\beta)/2$가 나타내는 삼각다항식이고, 푸리에 계수의 (6)에 의해 $\hat{f}$는 이 계수이며 $|n| \ge 2$에서 $0$이다. 푸리에 계수의 (4)의 (i)에 의해 $a_0(f) = 2\hat{f}(0) = 0$이고, 자연수 $n$에서 $a_n(f) = \hat{f}(n) + \hat{f}(-n)$, $b_n(f) = i(\hat{f}(n) - \hat{f}(-n))$이므로 $a_1(f) = \alpha$, $b_1(f) = i(-i\beta) = \beta$이고 $n \ge 2$에서 $a_n(f) = b_n(f) = 0$이다. 곧 $\alpha_0 = 0$, $\alpha_1 = \alpha$, $\beta_1 = \beta$이고 $k \ge 2$에서 $\alpha_k = \beta_k = 0$이다. 그러면 (1)의 두 급수는 첫째 항만 $0$이 아니므로, 급수의 합의 (2)와 (4)의 (ii)(항이 모두 $0$인 급수의 합은 부분합의 상한 $0$이다)에 의해 두 합은 모두 $\alpha^2 + \beta^2$이다. 따라서 (1)에 의해 $\int_{-\pi}^{\pi} u^2 = \pi(\alpha^2 + \beta^2) = \int_{-\pi}^{\pi} u'^2$이고, 처음 문단에 의해 모든 $a$에서 등호이다.

마지막 문장: $\alpha\cos x + \beta\sin x$는 $\iota$로 옮기면 삼각다항식이므로 삼각다항식의 (5)와 실변수 복소수값 함수의 미분의 (3), 주기함수의 (1)에 의해 연속미분가능한 $2\pi$-주기 실함수이다. 위에서 본 $\alpha_0 = 0$과 (1)의 마지막 식에 의해 $\int_{-\pi}^{\pi} u = \pi\alpha_0 = 0$이다.

**(4).** $v = u - \mu$로 두자. [[continuously-differentiable|연속미분가능한 함수]]의 (4)에 의해 값이 $\mu$인 상수함수는 연속미분가능하고 도함수는 값이 $0$인 상수함수이므로, 같은 항목의 (3)에 의해 $v$는 연속미분가능하고 $v' = u'$이며, 모든 $x$에서 $v(x + 2\pi) = v(x)$이다. [[linearity-of-the-integral|적분의 선형성]]의 (4)와 [[riemann-integral]]의 (5)에 의해 $\int_{-\pi}^{\pi} v = \int_{-\pi}^{\pi} u - 2\pi\mu = 0$이고
$$
\begin{aligned}
\int_{-\pi}^{\pi} v^2 &= \int_{-\pi}^{\pi} u^2 - 2\mu\int_{-\pi}^{\pi} u + 2\pi\mu^2 \\
&= \int_{-\pi}^{\pi} u^2 - 2\pi\mu^2
\end{aligned}
$$
이다. (2)를 $v$에 쓰면 $\int_{-\pi}^{\pi} u^2 - 2\pi\mu^2 \le \int_{-\pi}^{\pi} u'^2$이다. 등호인 것은 (3)에 의해 정확히 $v(x) = \alpha\cos x + \beta\sin x$인 실수 $\alpha$, $\beta$가 있을 때, 곧 $u(x) = \mu + \alpha\cos x + \beta\sin x$일 때이다. 처음 문단에 의해 $\int_{-\pi}^{\pi}$를 $\int_a^{a + 2\pi}$로 바꾸어도 같다.
:::

## 예시와 반례

:::example[진동수 2인 코사인]
$u(x) = \cos(2x)$는 $\int_{-\pi}^{\pi} u = 0$이고 $\int_{-\pi}^{\pi} u^2 = \pi$, $u'(x) = -2\sin(2x)$이므로 $\int_{-\pi}^{\pi} u'^2 = 4\pi$이다. (1)로 보면 $\alpha_2 = 1$이고 나머지 계수가 $0$이므로 두 값은 $\pi \cdot 1$과 $\pi \cdot 2^2$이다. 부등식이 엄격한 것은 진동수 $1$이 아닌 성분이 있기 때문이다.
:::

:::example[사인의 세제곱]
$u(x) = (\sin x)^3$은 $\int_{-\pi}^{\pi} u = 0$이고 $\int_{-\pi}^{\pi} u^2 = 5\pi/8$, $\int_{-\pi}^{\pi} u'^2 = 9\pi/8$이다. $(\sin x)^3 = \tfrac{3}{4}\sin x - \tfrac{1}{4}\sin(3x)$이므로 $\beta_1 = 3/4$, $\beta_3 = -1/4$이고, (1)에 의해 $\tfrac{1}{\pi}\int u^2 = \tfrac{9}{16} + \tfrac{1}{16} = \tfrac{5}{8}$, $\tfrac{1}{\pi}\int u'^2 = \tfrac{9}{16} + 9 \cdot \tfrac{1}{16} = \tfrac{9}{8}$이다.
:::

:::example[등호가 성립하는 함수]
$u(x) = 3\cos x - 4\sin x$는 $\int_{-\pi}^{\pi} u = 0$이고 $u'(x) = -3\sin x - 4\cos x$이다. $\int_{-\pi}^{\pi} u^2 = 25\pi$이고 $\int_{-\pi}^{\pi} u'^2 = 25\pi$이므로 (2)는 등호이다. (3)에 맞게 $\alpha_1 = 3$, $\beta_1 = -4$이고 두 값은 $\pi(\alpha_1^2 + \beta_1^2)$이다.
:::

:::counterexample[평균이 0 이 아닌 함수]
$u(x) = 1 + \cos x$는 $\int_{-\pi}^{\pi} u^2 = 3\pi$이지만 $u'(x) = -\sin x$이므로 $\int_{-\pi}^{\pi} u'^2 = \pi$이다. 그래서 (2)의 가정 $\int u = 0$을 빼면 부등식이 성립하지 않는다. 이 $u$의 평균은 $\mu = 1$이고 (4)의 오른쪽은 $\pi + 2\pi = 3\pi$이므로 (4)는 등호이다. 실제로 $u$는 (4)의 등호 꼴 $\mu + \alpha\cos x + \beta\sin x$($\alpha = 1$, $\beta = 0$)이다.
:::

## 역사와 맥락

Samarakkody 의 2026년 논문은 후르비츠(A. Hurwitz)가 1902년에 발표한, 푸리에 급수를 쓰는 등주 부등식 증명을 Lean 4 로 형식화하면서 이 부등식을 그 한 단계로 증명한다. 논문은 이 부등식의 진술에 브레지스(H. Brezis)의 함수해석 교재를 인용하고, 하디·리틀우드·폴리아의 *Inequalities* 도 함께 들며, 이것이 푸앵카레 부등식의 특수한 경우라고 적는다.

## 확인 질문

:::check[(2)의 가정 아래에서 $\int_a^{a + 2\pi} u'^2 = 0$이면 $u$는 어떤 함수인가?]
(2)에 의해 $0 \le \int u^2 \le 0$이므로 등호이고, (3)에 의해 $u(x) = \alpha_1\cos x + \beta_1\sin x$이다. 그러면 (3)의 증명에서처럼 $\int u'^2 = \pi(\alpha_1^2 + \beta_1^2) = 0$이므로 $\alpha_1 = \beta_1 = 0$, 곧 $u$는 영함수이다.
:::

:::check[$u(x) = \cos x + \tfrac{1}{2}\cos(2x)$에서 두 적분은 얼마인가?]
$\alpha_1 = 1$, $\alpha_2 = 1/2$이고 나머지 계수는 $0$이다. (1)에 의해 $\int_{-\pi}^{\pi} u^2 = \pi(1 + \tfrac{1}{4}) = \tfrac{5\pi}{4}$이고 $\int_{-\pi}^{\pi} u'^2 = \pi(1 + 4 \cdot \tfrac{1}{4}) = 2\pi$이다.
:::
