---
title: 푸리에 급수와 원판의 디리클레 문제
title_en: Fourier Series and the Dirichlet Problem on a Disc
aliases: [원판의 조화함수의 급수 전개, 조화다항식, harmonic polynomials, series solution of the Dirichlet problem on a disc]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "42A16", "31A05"]
level: undergrad
summary: "원판의 디리클레 문제의 해를 경계값의 푸리에 계수로 펼친다. 안에서는 급수가 절대수렴하고 나머지를 명시적으로 누를 수 있다. rⁿ cos nθ 와 rⁿ sin nθ 가 좌표의 다항식이고 조화함수라는 것을 재귀식으로 보이고, 경계값이 유한 삼각합이면 해가 다항식이라는 것, 푸리에 급수가 수렴하는지 몰라도 rⁿ 을 곱한 급수는 경계값으로 고르게 다가간다는 것을 증명한다."
requires: [real-function-space, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, mathematical-induction, recursion-theorem, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, interior-and-closure, continuous-map, continuity-in-metric-spaces, continuity-of-maps-into-rn, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, circle-curve, periodic-function, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, monotonicity-of-the-integral, integration-by-parts, fundamental-theorem-of-calculus-first-form, finite-sum-of-reals, sum-of-a-series, series-indexed-from-zero, absolute-convergence, series-of-functions, weierstrass-m-test, uniform-limit-of-continuous-maps, partial-derivative, second-partial-derivatives, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, fourier-coefficients, mean-value-property-of-harmonic-functions, maximum-principle-on-a-compact-set, poisson-kernel, dirichlet-problem-on-a-disc]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "4.10.2소절 Series solution (pp.265–268), Example 4.10.1 (pp.266–267), Example 4.10.2 (pp.267–268); 4.10.3소절 Poisson kernel (pp.269–271); 4.10.4소절 Exercises, Exercise 4.10.3, Exercise 4.10.6, Exercise 4.10.8, Exercise 4.10.9 (pp.271–272)"
    checked: original
    note: "출처는 변수분리로 rⁿ cos nθ, rⁿ sin nθ 를 얻고 급수해 a_0/2 + Σ(a_n rⁿ cos nθ + b_n rⁿ sin nθ) 를 적은 다음 핵을 끌어낸다. 이 항목은 거꾸로 푸아송 적분에서 급수를 얻으므로 급수가 해라는 것과 나머지의 어림이 함께 나온다. 상수항을 a_0/2 로 쓰는 것이 (1)과 같다. Example 4.10.1 은 경계값이 cos 10θ 인 해 r¹⁰ cos 10θ 를 구하고 원점 가까이에서 값이 0 에 가깝다고 적는다. 확인 질문 '경계값의 진동수가 10 인 해는 반지름이 절반인 원 위에서 얼마나 작아지는가?'가 같은 해를 다룬다. Example 4.10.2 의 경계값은 위쪽 반원에서만 0 이 아니고, 그 급수에는 예시 '경계값이 |y₁| 인 해'의 급수처럼 분모 4n² − 1 이 나온다. Exercise 4.10.6 은 경계값 xy 의 해가 xy 임을(확인 질문 '단위원에서 경계값이 y₁y₂ 인 해는 무엇인가?'와 같은 물음이다), Exercise 4.10.9 는 경계값이 다항식일 때 해도 다항식임을 다루고, 예시 '경계값이 y₁² 과 y₂³ 인 해'가 뒤의 것과 같은 종류이다. Exercise 4.10.3 의 d)는 경계값이 sin²θ 인 경우이다. Exercise 4.10.8 은 반지름이 ρ 인 원판의 급수를 묻는다."
  - ref: trench-differential-equations-bvp
    loc: "Laplace's Equation in Polar Coordinates 절, 유한 합의 해, book/chapters/12/12.4.tex:114–122; Definition 12.4.1 과 그 다음 문단, book/chapters/12/12.4.tex:125–155; Example 12.4.1, book/chapters/12/12.4.tex:157–171"
    checked: original
    note: "출처는 이 급수를 'bounded formal solution' 이라 하고, 경계값이 연속이고 조각마다 매끄러우며 양 끝에서 값이 같으면 실제 해라고 적는다. 출처의 α_0 은 1/(2π) 를 곱한 적분이므로 (1)의 α_0/2 와 같은 수이다. Example 12.4.1 의 경계값 θ(π² − θ²) 의 전개식은 이 판에 12Σ((−1)ⁿ/n³) sin nθ 로 적혀 있는데, 예시 'θ(π² − θ²) 의 급수'에서 계산하듯이 부호는 (−1)ⁿ⁺¹ 이다."
  - ref: lebl-guide-complex-analysis
    loc: "7.2.1소절 The Dirichlet problem in a disc and the Poisson kernel, Theorem 7.2.3 의 증명 (pp.172–174)"
    checked: original
    note: "증명의 끝에서 반지름 r 인 원 위의 해가 r → 1 일 때 경계값으로 θ 에 대하여 고르게 다가간다는 것을 보인다. (4)는 그 진술을 급수로 적은 것이다."
  - ref: dionne-partial-differential-equations
    loc: "Harmonic Polynomials 절, laplace.tex:3115–3173 (정의, 다항식의 분해와 단위 구면 위의 따름정리); Cylindrical and Spherical Coordinates 소절, laplace.tex:5726–5743"
    checked: original
    note: "출처의 H_k 는 ℝⁿ 의 k 차 동차다항식 가운데 라플라시안이 0 인 것의 공간이다. n = 2 이면 hc_k 와 hs_k 는 H_k 에 든다. 출처의 따름정리는 동차다항식의 단위 구면으로의 제한이 조화다항식들의 제한의 합이라는 것이고, 예시 '경계값이 y₁² 과 y₂³ 인 해'가 그 분해를 평면에서 셈한 것이다. 5726–5743행은 변수분리로 얻는 해를 (A_n rⁿ + B_n r⁻ⁿ)cos nθ 와 (C_n rⁿ + D_n r⁻ⁿ)sin nθ 의 꼴로 적는다."
  - ref: arcozzi-functional-analysis
    loc: "1.4절 Basic theory of harmonic functions, (i) (p.17), (ix) (p.22)"
    checked: original
    note: "(i)은 원판 위의 조화함수를 r^{|n|}e^{int} 의 양쪽 급수로 펼치는 것이고, 정칙함수의 실수부라는 것으로 증명한다. (1)은 이것을 실수 꼴로 적고 경계값의 계수로 말한 것이다. (ix)는 안쪽 원에서의 값이 경계값으로 고르게 다가간다는 것을 써서 삼각다항식으로 근사한다. (4)에 해당하는 사실이다."
  - ref: laugesen-harmonic-analysis
    loc: "2장의 Abel mean 식 (2.12) (pp.20–21), Theorem 2.6 (p.21)"
    checked: original
    note: "출처는 푸리에 급수의 항에 r^{|j|} 을 곱해 더한 것을 아벨 평균이라 하고 푸아송 핵과의 합성곱으로 적으며, 연속함수이면 고르게 수렴한다고 적는다. (4)에 해당한다."
  - ref: beck-first-course-complex-analysis
    loc: "Harmonic Functions 장의 연습문제, source/exercises-chap6.ptx:128–136"
    checked: original
    note: "r²cos(2φ) 가 조화함수임을 보이고 일반화하게 하는 연습문제이다. (2)의 hc_2 와 hc_n 에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$p \in \mathbb{R}^2$이고 $R$는 양수이며 $S = \{y : \lVert y - p \rVert = R\}$이고 $\varphi : S \to \mathbb{R}$는 연속이라 하자. $C(p, R)$에서 경계값이 $\varphi$인 [[maximum-principle-on-a-compact-set|디리클레 문제]]의 해를 $u$라 하고, 각의 함수 $\tilde{\varphi}(t) = \varphi(p_1 + R\cos t,\ p_2 + R\sin t)$는 [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 것이다. 유한 합은 [[finite-sum-of-reals|실수의 유한 합]], 급수의 합은 [[sum-of-a-series|급수의 합의 기호]]의 것이고, 실수의 거듭제곱에서 $r^0 = 1$이다.

$0$ 이상인 정수 $n$에 대하여 실수
$$
\begin{aligned}
\alpha_n &= \frac{1}{\pi}\int_{-\pi}^{\pi}\tilde{\varphi}(t)\cos(nt)\,dt, \\
\beta_n &= \frac{1}{\pi}\int_{-\pi}^{\pi}\tilde{\varphi}(t)\sin(nt)\,dt
\end{aligned}
$$
를 정한다. $\beta_0 = 0$이다. $\tilde{\varphi}$를 복소수값 함수로 본 것의 [[fourier-coefficients|푸리에 계수]] 가운데 실수 꼴 계수 $a_n$, $b_n$이 이 실수들이다(그 (4)의 (ii)).

**조화다항식.** 함수 $\operatorname{hc}_n, \operatorname{hs}_n : \mathbb{R}^2 \to \mathbb{R}$를 $\operatorname{hc}_0 = 1$, $\operatorname{hs}_0 = 0$과
$$
\begin{aligned}
\operatorname{hc}_{n+1}(x) &= x_1\operatorname{hc}_n(x) - x_2\operatorname{hs}_n(x), \\
\operatorname{hs}_{n+1}(x) &= x_2\operatorname{hc}_n(x) + x_1\operatorname{hs}_n(x)
\end{aligned}
$$
로 재귀적으로 정한다.

다음이 성립한다. $B$는 $S$에서 $|\varphi| \le B$인 실수이다.

1. (안에서의 급수) $0 \le r < 1$이고 $\theta$가 실수이면
   $$
   \begin{aligned}
   &u(p_1 + rR\cos\theta,\ p_2 + rR\sin\theta) \\
   &= \frac{\alpha_0}{2} + \sum_{n=1}^{\infty} r^n\bigl(\alpha_n\cos(n\theta) \\
   &\qquad\qquad + \beta_n\sin(n\theta)\bigr)
   \end{aligned}
   $$
   이다. 이 급수는 절대수렴하고, 모든 자연수 $n$에서 $|\alpha_n\cos(n\theta) + \beta_n\sin(n\theta)| \le 2B$이다. $0 \le \rho < 1$이고 $0 \le r \le \rho$이면 $0$ 이상인 모든 정수 $N$에서 왼쪽과 오른쪽의 $n = N$까지의 합의 차의 절댓값은 $2B\rho^{N+1}/(1 - \rho)$ 이하이다.
2. (좌표로) $0$ 이상인 모든 정수 $n$과 $r \ge 0$인 모든 실수 $r$, 모든 실수 $\theta$에서
   $$
   \begin{aligned}
   &\operatorname{hc}_n(r\cos\theta, r\sin\theta) \\
   &\quad = r^n\cos(n\theta), \\
   &\operatorname{hs}_n(r\cos\theta, r\sin\theta) \\
   &\quad = r^n\sin(n\theta)
   \end{aligned}
   $$
   이다. $\operatorname{hc}_n$과 $\operatorname{hs}_n$은 $x_1$, $x_2$의 다항식으로 주어지는 함수이고 $\mathbb{R}^2$ 위의 [[mean-value-property-of-harmonic-functions|조화함수]]이며, $n \ge 1$이면
   $$
   \begin{aligned}
   \partial_1\operatorname{hc}_n &= n\operatorname{hc}_{n-1}, \\
   \partial_2\operatorname{hc}_n &= -n\operatorname{hs}_{n-1}, \\
   \partial_1\operatorname{hs}_n &= n\operatorname{hs}_{n-1}, \\
   \partial_2\operatorname{hs}_n &= n\operatorname{hc}_{n-1}
   \end{aligned}
   $$
   이다. $x \in B(p, R)$이면
   $$
   \begin{aligned}
   u(x) &= \frac{\alpha_0}{2} + \sum_{n=1}^{\infty} R^{-n} \\
   &\quad \cdot \bigl(\alpha_n\operatorname{hc}_n(x - p) \\
   &\qquad + \beta_n\operatorname{hs}_n(x - p)\bigr)
   \end{aligned}
   $$
   이다.
3. (유한 삼각합) $N$이 $0$ 이상인 정수이고 $a_0, \dots, a_N$, $b_1, \dots, b_N$이 실수이며 모든 실수 $t$에서
   $$
   \begin{aligned}
   \tilde{\varphi}(t) &= \frac{a_0}{2} + \sum_{n=1}^{N}\bigl(a_n\cos(nt) \\
   &\qquad + b_n\sin(nt)\bigr)
   \end{aligned}
   $$
   라 하자. 그러면 $C(p, R)$의 모든 점 $x$에서
   $$
   \begin{aligned}
   u(x) &= \frac{a_0}{2} + \sum_{n=1}^{N} R^{-n} \\
   &\quad \cdot \bigl(a_n\operatorname{hc}_n(x - p) \\
   &\qquad + b_n\operatorname{hs}_n(x - p)\bigr)
   \end{aligned}
   $$
   이다. 따라서 이 해는 $x_1$, $x_2$의 다항식으로 주어진다.
4. ($r$이 $1$에 가까워질 때) 모든 양수 $\varepsilon$에 대하여 $0 \le r_0 < 1$인 $r_0$이 있어, $r_0 \le r < 1$인 모든 $r$와 모든 실수 $\theta$에서
   $$
   \begin{aligned}
   &\Bigl|\frac{\alpha_0}{2} + \sum_{n=1}^{\infty} r^n\bigl(\alpha_n\cos(n\theta) \\
   &\qquad + \beta_n\sin(n\theta)\bigr) - \tilde{\varphi}(\theta)\Bigr| < \varepsilon
   \end{aligned}
   $$
   이다. $r = 1$일 때의 급수가 수렴한다는 것은 가정하지 않는다.
5. (계수의 급수가 수렴할 때) $|\alpha_n| + |\beta_n|$의 급수가 수렴하면, (2)의 마지막 급수는 $C(p, R)$의 모든 점에서 절대수렴하고 $C(p, R)$ 위에서 $u$로 고르게 수렴한다. 특히 모든 실수 $\theta$에서
   $$
   \begin{aligned}
   \tilde{\varphi}(\theta) &= \frac{\alpha_0}{2} + \sum_{n=1}^{\infty}\bigl(\alpha_n\cos(n\theta) \\
   &\qquad + \beta_n\sin(n\theta)\bigr)
   \end{aligned}
   $$
   이다.
6. (안쪽 원의 계수) $0 < r < 1$이면 $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   &r^n\alpha_n = \frac{1}{\pi}\int_{-\pi}^{\pi} \\
   &\quad u(p_1 + rR\cos t,\ p_2 + rR\sin t) \\
   &\quad \cdot \cos(nt)\,dt, \\
   &r^n\beta_n = \frac{1}{\pi}\int_{-\pi}^{\pi} \\
   &\quad u(p_1 + rR\cos t,\ p_2 + rR\sin t) \\
   &\quad \cdot \sin(nt)\,dt
   \end{aligned}
   $$
   이다. 따라서 (2)의 마지막 급수의 계수 $R^{-n}\alpha_n$과 $R^{-n}\beta_n$은, 중심이 $p$이고 반지름이 $rR$인 원에서 $u$의 값으로 셈해도 같은 수이다.
:::

:::english
Let $p \in \mathbb{R}^2$, $R > 0$, $S = \{y : \lVert y - p \rVert = R\}$ and let $\varphi : S \to \mathbb{R}$ be continuous. Let $u$ be the solution of the Dirichlet problem on $C(p, R)$ with boundary values $\varphi$, and $\tilde{\varphi}(t) = \varphi(p_1 + R\cos t,\ p_2 + R\sin t)$. For integers $n \ge 0$ put
$$
\begin{aligned}
\alpha_n &= \frac{1}{\pi}\int_{-\pi}^{\pi}\tilde{\varphi}(t)\cos(nt)\,dt, \\
\beta_n &= \frac{1}{\pi}\int_{-\pi}^{\pi}\tilde{\varphi}(t)\sin(nt)\,dt.
\end{aligned}
$$
So $\beta_0 = 0$. These are the Fourier coefficients of $\tilde{\varphi}$ in real form.

**Harmonic polynomials.** Define $\operatorname{hc}_n, \operatorname{hs}_n : \mathbb{R}^2 \to \mathbb{R}$ recursively by $\operatorname{hc}_0 = 1$, $\operatorname{hs}_0 = 0$ and
$$
\begin{aligned}
\operatorname{hc}_{n+1}(x) &= x_1\operatorname{hc}_n(x) - x_2\operatorname{hs}_n(x), \\
\operatorname{hs}_{n+1}(x) &= x_2\operatorname{hc}_n(x) + x_1\operatorname{hs}_n(x).
\end{aligned}
$$

Let $B$ be a real number with $|\varphi| \le B$ on $S$.

1. (Series inside) For $0 \le r < 1$ and real $\theta$
   $$
   \begin{aligned}
   &u(p_1 + rR\cos\theta,\ p_2 + rR\sin\theta) \\
   &= \frac{\alpha_0}{2} + \sum_{n=1}^{\infty} r^n\bigl(\alpha_n\cos(n\theta) \\
   &\qquad\qquad + \beta_n\sin(n\theta)\bigr).
   \end{aligned}
   $$
   The series converges absolutely, and $|\alpha_n\cos(n\theta) + \beta_n\sin(n\theta)| \le 2B$ for every natural number $n$. If $0 \le r \le \rho < 1$, then for every integer $N \ge 0$ the left side differs from the sum of the terms up to $n = N$ on the right by at most $2B\rho^{N+1}/(1 - \rho)$.
2. (In coordinates) For every integer $n \ge 0$, real $r \ge 0$ and real $\theta$ we have $\operatorname{hc}_n(r\cos\theta, r\sin\theta) = r^n\cos(n\theta)$ and $\operatorname{hs}_n(r\cos\theta, r\sin\theta) = r^n\sin(n\theta)$. The functions $\operatorname{hc}_n$ and $\operatorname{hs}_n$ are given by polynomials in $x_1$, $x_2$ and are harmonic on $\mathbb{R}^2$, and for $n \ge 1$
   $$
   \begin{aligned}
   \partial_1\operatorname{hc}_n &= n\operatorname{hc}_{n-1}, \\
   \partial_2\operatorname{hc}_n &= -n\operatorname{hs}_{n-1}, \\
   \partial_1\operatorname{hs}_n &= n\operatorname{hs}_{n-1}, \\
   \partial_2\operatorname{hs}_n &= n\operatorname{hc}_{n-1}.
   \end{aligned}
   $$
   For $x \in B(p, R)$
   $$
   \begin{aligned}
   u(x) &= \frac{\alpha_0}{2} + \sum_{n=1}^{\infty} R^{-n} \\
   &\quad \cdot \bigl(\alpha_n\operatorname{hc}_n(x - p) \\
   &\qquad + \beta_n\operatorname{hs}_n(x - p)\bigr).
   \end{aligned}
   $$
3. (Finite trigonometric sums) If $N \ge 0$ and $\tilde{\varphi}(t) = \frac{a_0}{2} + \sum_{n=1}^{N}(a_n\cos(nt) + b_n\sin(nt))$ for all real $t$, with real $a_n$, $b_n$, then for every $x \in C(p, R)$
   $$
   \begin{aligned}
   u(x) &= \frac{a_0}{2} + \sum_{n=1}^{N} R^{-n} \\
   &\quad \cdot \bigl(a_n\operatorname{hc}_n(x - p) \\
   &\qquad + b_n\operatorname{hs}_n(x - p)\bigr).
   \end{aligned}
   $$
   So this solution is given by a polynomial in $x_1$, $x_2$.
4. (As $r$ approaches $1$) For every $\varepsilon > 0$ there is $r_0$ with $0 \le r_0 < 1$ such that for all $r_0 \le r < 1$ and all real $\theta$
   $$
   \begin{aligned}
   &\Bigl|\frac{\alpha_0}{2} + \sum_{n=1}^{\infty} r^n\bigl(\alpha_n\cos(n\theta) \\
   &\qquad + \beta_n\sin(n\theta)\bigr) - \tilde{\varphi}(\theta)\Bigr| < \varepsilon.
   \end{aligned}
   $$
   Convergence of the series at $r = 1$ is not assumed.
5. (When the series of coefficients converges) If the series of $|\alpha_n| + |\beta_n|$ converges, then the last series in (2) converges absolutely at every point of $C(p, R)$ and uniformly to $u$ on $C(p, R)$. In particular, for every real $\theta$
   $$
   \begin{aligned}
   \tilde{\varphi}(\theta) &= \frac{\alpha_0}{2} + \sum_{n=1}^{\infty}\bigl(\alpha_n\cos(n\theta) \\
   &\qquad + \beta_n\sin(n\theta)\bigr).
   \end{aligned}
   $$
6. (Coefficients on a smaller circle) For $0 < r < 1$ and every integer $n \ge 0$
   $$
   \begin{aligned}
   &r^n\alpha_n = \frac{1}{\pi}\int_{-\pi}^{\pi} \\
   &\quad u(p_1 + rR\cos t,\ p_2 + rR\sin t) \\
   &\quad \cdot \cos(nt)\,dt, \\
   &r^n\beta_n = \frac{1}{\pi}\int_{-\pi}^{\pi} \\
   &\quad u(p_1 + rR\cos t,\ p_2 + rR\sin t) \\
   &\quad \cdot \sin(nt)\,dt.
   \end{aligned}
   $$
   Hence the coefficients $R^{-n}\alpha_n$ and $R^{-n}\beta_n$ in the last series of (2) are the same numbers when they are computed from the values of $u$ on the circle with centre $p$ and radius $rR$.
:::

## 직관

원 위의 경계값을 여러 진동수의 파동으로 나누었다고 생각합시다. 진동수가 $n$인 파동 $\cos(nt)$를 경계값으로 하는 해는 $r^n\cos(n\theta)$입니다. 진동수가 클수록 안쪽으로 들어갈 때 빨리 작아집니다. 해는 경계값의 파동마다 $r^n$을 곱해 다시 더한 것이고, (1)이 그것을 말합니다. 안쪽의 해가 경계값보다 매끄러운 까닭도 여기에서 볼 수 있습니다. 높은 진동수의 파동이 모두 줄어들기 때문입니다.

$r^n\cos(n\theta)$는 각으로 적으면 중심에서 이상해 보이지만, 좌표로 적으면 다항식입니다. 예를 들어 $r^2\cos(2\theta) = x_1^2 - x_2^2$입니다. (2)의 재귀식은 코사인과 사인의 덧셈정리를 좌표로 옮긴 것입니다.

연속함수의 푸리에 급수가 모든 점에서 수렴한다는 보장은 없습니다. 그래도 $r^n$을 곱하면 급수가 수렴하고, $r$을 $1$로 보내면 원래의 함수로 고르게 다가갑니다. 급수의 수렴을 따지지 않고 푸아송 적분의 어림을 쓰기 때문입니다.

## 증명

:::idea
(1)은 푸아송 핵의 코사인 급수를 $\tilde{\varphi}$에 곱해 적분한 것입니다. (2)는 귀납으로 셈합니다. (3)은 오른쪽의 함수가 해임을 확인하고 유일성을 씁니다. (4)는 앞 항목의 어림을 (1)의 급수로 적은 것이고, (5)는 급수의 합이 닫힌 원판에서 연속이고 안에서 $u$와 같다는 것에서 나옵니다. (6)은 (1)의 유한 합을 삼각함수의 곱의 적분으로 셈한 것입니다.
:::

:::hint
$\cos(n(\theta - t)) = \cos(n\theta)\cos(nt) + \sin(n\theta)\sin(nt)$입니다. 핵의 급수를 $N$에서 자르고, 자른 나머지는 [[poisson-kernel|원판의 푸아송 핵]]의 (2)로 누르세요.
:::

:::hint
(5)에서는 경계의 점마다 안쪽에서 다가가는 점들을 생각하고, 두 연속함수가 안에서 같다는 것을 쓰세요.
:::

:::proof
**1의 증명.** $0 \le r < 1$이고 $\theta$가 실수라 하자. $0$ 이상인 정수 $N$에 대하여 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)와 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해
$$
\begin{aligned}
&\frac{1}{2\pi}\int_{-\pi}^{\pi}\Bigl(1 + 2\sum_{n=1}^{N} r^n \\
&\qquad \cdot \cos(n(\theta - t))\Bigr)\tilde{\varphi}(t)\,dt \\
&= \frac{\alpha_0}{2} + \sum_{n=1}^{N} r^n\bigl(\alpha_n\cos(n\theta) \\
&\qquad\qquad + \beta_n\sin(n\theta)\bigr)
\end{aligned}
$$
이다. 이 수를 $T_N$이라 하자. 원판의 디리클레 문제의 (2)와 원판의 푸아송 핵의 (2), [[monotonicity-of-the-integral|적분의 단조성]]의 (5)에 의해
$$
\begin{aligned}
&|u(p_1 + rR\cos\theta,\ p_2 + rR\sin\theta) \\
&\qquad - T_N| \\
&\le \frac{1}{2\pi}\int_{-\pi}^{\pi}\frac{2r^{N+1}}{1 - r}\,B\,dt \\
&= \frac{2Br^{N+1}}{1 - r}
\end{aligned}
$$
이다. 오른쪽은 $N$이 커지면 $0$으로 수렴하므로 등식을 얻고, $0 \le r \le \rho$이면 오른쪽은 $2B\rho^{N+1}/(1 - \rho)$ 이하이다. 또
$$
\begin{aligned}
&|\alpha_n\cos(n\theta) + \beta_n\sin(n\theta)| \\
&= \Bigl|\frac{1}{\pi}\int_{-\pi}^{\pi}\tilde{\varphi}(t)\cos(n(\theta - t))\,dt\Bigr| \\
&\le 2B
\end{aligned}
$$
이므로 $n$째 항의 절댓값은 $2Br^n$ 이하이고, 급수의 합의 기호의 (4)의 (iii)과 (6)의 (iii)에 의해 급수는 절대수렴한다.

**2의 증명.** $(\operatorname{hc}_n, \operatorname{hs}_n)$은 함수의 순서쌍의 열이고, 재귀식의 오른쪽은 앞의 쌍으로 정해지므로 [[recursion-theorem|재귀 정리]]의 (2)에 의해 잘 정해진다. 귀납으로 두 함수는 다항식으로 주어진다. 극좌표의 식은 $n = 0$이면 맞고, $n$에서 맞으면 덧셈정리의 (1)에 의해
$$
\begin{aligned}
&\operatorname{hc}_{n+1}(r\cos\theta, r\sin\theta) \\
&= r^{n+1}(\cos\theta\cos(n\theta) \\
&\qquad - \sin\theta\sin(n\theta)) \\
&= r^{n+1}\cos((n + 1)\theta)
\end{aligned}
$$
이고, $\operatorname{hs}_{n+1}$에서도 $r^{n+1}(\sin\theta\cos(n\theta) + \cos\theta\sin(n\theta)) = r^{n+1}\sin((n + 1)\theta)$이다.

편도함수의 식을 귀납으로 보이자. $\operatorname{hc}_1(x) = x_1$이고 $\operatorname{hs}_1(x) = x_2$이므로 $n = 1$이면 맞다. $n \ge 1$에서 네 식이 맞다고 하자. 재귀식을 미분하고 $\operatorname{hc}_n = x_1\operatorname{hc}_{n-1} - x_2\operatorname{hs}_{n-1}$과 $\operatorname{hs}_n = x_2\operatorname{hc}_{n-1} + x_1\operatorname{hs}_{n-1}$을 쓰면
$$
\begin{aligned}
&\partial_1\operatorname{hc}_{n+1} \\
&= \operatorname{hc}_n + n(x_1\operatorname{hc}_{n-1} - x_2\operatorname{hs}_{n-1}) \\
&= (n + 1)\operatorname{hc}_n, \\
&\partial_2\operatorname{hc}_{n+1} \\
&= -\operatorname{hs}_n - n(x_1\operatorname{hs}_{n-1} + x_2\operatorname{hc}_{n-1}) \\
&= -(n + 1)\operatorname{hs}_n, \\
&\partial_1\operatorname{hs}_{n+1} \\
&= \operatorname{hs}_n + n(x_2\operatorname{hc}_{n-1} + x_1\operatorname{hs}_{n-1}) \\
&= (n + 1)\operatorname{hs}_n, \\
&\partial_2\operatorname{hs}_{n+1} \\
&= \operatorname{hc}_n + n(x_1\operatorname{hc}_{n-1} - x_2\operatorname{hs}_{n-1}) \\
&= (n + 1)\operatorname{hc}_n
\end{aligned}
$$
이다. 다항식으로 주어지는 함수는 두 번 연속미분가능하다([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]와 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]). $n \ge 2$이면 네 식을 두 번 써서
$$
\begin{aligned}
\partial_1\partial_1\operatorname{hc}_n &= n(n - 1)\operatorname{hc}_{n-2} \\
&= -\partial_2\partial_2\operatorname{hc}_n, \\
\partial_1\partial_1\operatorname{hs}_n &= n(n - 1)\operatorname{hs}_{n-2} \\
&= -\partial_2\partial_2\operatorname{hs}_n
\end{aligned}
$$
이므로 조화함수이다. $n \le 1$이면 상수함수이거나 좌표 함수이므로 조화함수의 평균값 성질의 (4)의 (ii)에 의해 조화함수이다.

$x \in B(p, R)$이면 $x = (p_1 + rR\cos\theta, p_2 + rR\sin\theta)$인 $0 \le r < 1$과 $\theta$가 있고, 극좌표의 식에 의해 $R^{-n}\operatorname{hc}_n(x - p) = r^n\cos(n\theta)$이며 $\operatorname{hs}_n$에서도 같다. 이것을 (1)에 넣는다.

**3의 증명.** 오른쪽을 $v(x)$라 하자. $v$는 다항식으로 주어지므로 연속이고, (2)와 조화함수의 평균값 성질의 (4)의 (i), [[second-partial-derivatives|이계 편도함수]]에 의해 조화함수이다($x$를 $x - p$로 옮겨도 편도함수의 식은 같다). 극좌표의 식에서 $r = R$로 두면 경계의 점 $(p_1 + R\cos t, p_2 + R\sin t)$에서의 $v$의 값은 $\tilde{\varphi}(t)$이다. 따라서 $v$는 같은 디리클레 문제의 해이고, 원판의 디리클레 문제의 (2)에 의해 $v = u$이다.

**4의 증명.** 원판의 디리클레 문제의 (3)의 마지막 문장에 (1)의 식을 넣은 것이다.

**5의 증명.** 극좌표의 식에 의해 $C(p, R)$의 모든 점에서 $R^{-n}|\operatorname{hc}_n(x - p)| \le 1$이고 $R^{-n}|\operatorname{hs}_n(x - p)| \le 1$이다. 따라서 $n$째 항의 절댓값은 $|\alpha_n| + |\beta_n|$ 이하이고, [[weierstrass-m-test|바이어슈트라스 M 판정법]]의 (1)과 (2)에 의해 급수는 $C(p, R)$의 모든 점에서 절대수렴하고 고르게 수렴한다. 그 합에 $\alpha_0/2$를 더한 함수를 $w$라 하자. 부분합은 연속이므로 $w$는 연속이다([[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (2)). (2)에 의해 $B(p, R)$에서 $w = u$이다. $y \in S$이고 $0 < s < 1$이면 $p + s(y - p) \in B(p, R)$에서 $w$와 $u$의 값이 같다. $s$를 $1$로 보내면 두 함수가 $y$에서 연속이므로 $w(y) = u(y) = \varphi(y)$이다. 따라서 $C(p, R)$에서 $w = u$이고, 경계의 점에서 쓰면 마지막 식이다.

**6의 증명.** $n$과 $k$가 $0$ 이상인 정수라 하자. 덧셈정리에 의해
$$
\begin{aligned}
&2\cos(kt)\cos(nt) \\
&= \cos((k + n)t) + \cos((k - n)t), \\
&2\sin(kt)\sin(nt) \\
&= \cos((k - n)t) - \cos((k + n)t), \\
&2\sin(kt)\cos(nt) \\
&= \sin((k + n)t) + \sin((k - n)t)
\end{aligned}
$$
이다. $m$이 $0$이 아닌 정수이면 $\cos(mt)$와 $\sin(mt)$의 $[-\pi, \pi]$ 위의 적분은 $0$이다([[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (1)). 그래서 $k \ne n$이면 $\cos(kt)\cos(nt)$와 $\sin(kt)\sin(nt)$의 적분은 $0$이고, $\sin(kt)\cos(nt)$의 적분은 늘 $0$이며, $n \ge 1$이면 $(\cos(nt))^2$과 $(\sin(nt))^2$의 적분은 $\pi$이다.

$N \ge n$이라 하고 (1)의 급수의 $N$까지의 합을 $T_N(t)$라 하자. 위의 적분값에 의해 $\frac{1}{\pi}\int_{-\pi}^{\pi}T_N(t)\cos(nt)\,dt = r^n\alpha_n$이고($n = 0$이면 상수항에서 $\alpha_0$이 나온다) $\frac{1}{\pi}\int_{-\pi}^{\pi}T_N(t)\sin(nt)\,dt = r^n\beta_n$이다. (1)을 $\rho = r$로 쓰면 $u$의 값과 $T_N(t)$의 차는 모든 $t$에서 $2Br^{N+1}/(1 - r)$ 이하이므로, 두 등식의 오른쪽 적분과 $r^n\alpha_n$, $r^n\beta_n$의 차는 $4Br^{N+1}/(1 - r)$ 이하이다. $N$은 $n$ 이상인 아무 정수이므로 차는 $0$이다. 마지막 문장은 첫 식의 양쪽에 $(rR)^{-n}$을 곱한 것이다.
:::

## 예시와 반례

:::example[경계값이 y₁² 과 y₂³ 인 해]
단위원에서 $\varphi(y) = y_1^2$이면 $\tilde{\varphi}(t) = (\cos t)^2 = \frac{1}{2} + \frac{1}{2}\cos(2t)$이고 $\operatorname{hc}_2(x) = x_1^2 - x_2^2$이므로, (3)에 의해
$$
u(x) = \frac{1 + x_1^2 - x_2^2}{2}
$$
입니다. $\varphi(y) = y_2^3$이면 $(\sin t)^3 = \frac{3}{4}\sin t - \frac{1}{4}\sin(3t)$이고 $\operatorname{hs}_3(x) = 3x_1^2x_2 - x_2^3$이므로
$$
u(x) = \frac{3x_2 - 3x_1^2x_2 + x_2^3}{4}
$$
입니다. $x_1^2$과 $x_2^3$은 조화함수가 아니지만, 원 위에서 같은 값을 가지는 조화함수가 있습니다.
:::

:::example[경계값이 |y₁| 인 해]
단위원에서 $\varphi(y) = |y_1|$이면 $\tilde{\varphi}(t) = |\cos t|$입니다. 짝함수이므로 $\beta_n = 0$이고, $\alpha_0 = 4/\pi$입니다. 적분을 셈하면 홀수 $n$에서 $\alpha_n = 0$이고 $n = 2k$($k \ge 1$)에서
$$
\alpha_{2k} = \frac{4}{\pi} \cdot \frac{(-1)^{k+1}}{4k^2 - 1}
$$
입니다. $\frac{1}{4k^2 - 1} \le \frac{1}{3k^2}$이므로 계수의 급수가 수렴하고, (5)에 의해 $C((0, 0), 1)$의 모든 점에서
$$
\begin{aligned}
u(x) &= \frac{2}{\pi} + \frac{4}{\pi}\sum_{k=1}^{\infty} \\
&\quad \frac{(-1)^{k+1}}{4k^2 - 1}\operatorname{hc}_{2k}(x)
\end{aligned}
$$
입니다. 경계의 점 $(1, 0)$에서 쓰면 $1 = \frac{2}{\pi} + \frac{4}{\pi}\sum_{k=1}^{\infty}\frac{(-1)^{k+1}}{4k^2 - 1}$입니다.
:::

:::example[θ(π² − θ²) 의 급수]
$[-\pi, \pi]$에서 $g(\theta) = \theta(\pi^2 - \theta^2)$이고 $2\pi$-주기인 함수 $g$는 $g(-\pi) = g(\pi) = 0$이므로 연속입니다. 홀함수이므로 $\alpha_n = 0$이고, [[integration-by-parts|부분적분]]을 세 번 하면 $\beta_n = 12(-1)^{n+1}/n^3$입니다. 이 계수의 급수는 절대수렴하므로 (5)에 의해 $[-\pi, \pi]$에서
$$
\theta(\pi^2 - \theta^2) = 12\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n^3}\sin(n\theta)
$$
이고, 단위원에서 이것을 경계값으로 하는 해는 $n$째 항에 $r^n$을 곱한 것입니다. 부호는 $\theta$가 작은 양수일 때 왼쪽이 양수이고 $n = 1$인 항 $12\sin\theta$도 양수라는 것과 맞습니다.
:::

:::counterexample[r = 1 에서 발산하는데 r 이 1 로 갈 때 극한이 있는 급수]
푸아송 핵의 급수에서 $\theta = \pi$로 두면 $0 \le r < 1$에서
$$
1 + 2\sum_{n=1}^{\infty}(-1)^nr^n = \frac{1 - r}{1 + r}
$$
이고, $r$이 $1$에 가까워지면 $0$으로 갑니다. 그러나 $r = 1$로 둔 급수 $1 - 2 + 2 - 2 + \cdots$는 부분합이 $1$과 $-1$을 번갈아 가지므로 발산합니다. $r^n$을 곱한 급수의 극한이 있다는 것에서 원래의 급수가 수렴한다는 것을 끌어낼 수 없습니다. (4)가 $r = 1$에서의 수렴을 말하지 않는 까닭입니다.
:::

## 확인 질문

:::check[단위원에서 경계값이 y₁y₂ 인 해는 무엇인가?]
$x$에서의 값이 $x_1x_2$인 함수입니다. $\operatorname{hs}_2(x) = 2x_1x_2$이므로 $x_1x_2$는 이미 조화함수이고, 유일성에 의해 이것이 해입니다. 각으로 셈해도 $\cos t\sin t = \frac{1}{2}\sin(2t)$에서 $\frac{1}{2}\operatorname{hs}_2(x)$를 얻습니다.
:::

:::check[경계값의 진동수가 10 인 해는 반지름이 절반인 원 위에서 얼마나 작아지는가?]
단위원에서 $\tilde{\varphi}(t) = \cos(10t)$이면 해는 $r^{10}\cos(10\theta)$이고, $r = 1/2$에서 크기는 $2^{-10} = 1/1024$ 이하입니다. $\tilde{\varphi}(t) = \cos t$라면 같은 원에서 크기가 $1/2$까지 됩니다.
:::
