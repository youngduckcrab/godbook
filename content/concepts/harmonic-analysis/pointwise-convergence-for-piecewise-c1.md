---
title: 조각마다 연속미분가능한 함수의 점별 수렴
title_en: Pointwise Convergence for Piecewise Continuously Differentiable Functions
aliases: [조각마다 매끄러운 함수의 푸리에 급수, 조각마다 C1 인 함수의 수렴, pointwise convergence for piecewise smooth functions, Fourier series of piecewise smooth functions]
kind: theorem
field: harmonic-analysis
msc: ["42A20"]
level: undergrad
summary: "닫힌구간 위의 연속미분가능한 복소수값 함수는 |φ(y) − φ(z)| ≤ C|y − z| 를 만족한다. 이것으로, 적분가능한 2π-주기함수 f 가 x 의 왼쪽과 오른쪽 닫힌구간에서 각각 연속미분가능한 함수 u, v 와 (x 를 뺀 곳에서) 같으면 f 의 푸리에 급수는 x 에서 (u(x) + v(x))/2 로 수렴하고, 특히 f 를 두 쪽 닫힌구간으로 제한한 것이 연속미분가능하거나 x 근처의 분할의 조각마다 연속미분가능하면 f(x) 로 수렴한다."
requires: [interval, addition-law-of-complex-exponential, order-properties-of-reals, well-ordering-principle, absolute-value, continuous-function, continuous-on-closed-interval-is-bounded, derivative, mean-value-theorem, continuously-differentiable, complex-number, complex-field, modulus-of-complex-number, derivative-of-complex-valued-function, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, dirichlet-convergence-theorem, dirichlet-convergence-at-a-jump]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.5소절 Localization, continuous piecewise smooth 의 정의와 Corollary 11.8.11 (p.202); 11.8.7소절 Exercises, Exercise 11.8.2, 11.8.3 (p.206), Exercise 11.8.12 (p.207); 8.4절 Continuity and the derivative, 8.4.1소절 Bounding the derivative, Lemma 8.4.1 (p.46); 11.1절 Complex numbers, 11.1.4소절 Exercises, Exercise 11.1.8 (p.143)"
    checked: original
    note: "출처(p.202)는 f : [a, b] → ℂ 가 연속이고 점 a = x₀ < x₁ < ⋯ < x_k = b 가 있어 모든 j 에서 f 를 [x_j, x_{j+1}] 로 제한한 것이 (끝점까지) 연속미분가능하면 continuous piecewise smooth 라 하고, Corollary 11.8.11 은 2π-주기이고 [−π, π] 에서 리만 적분가능한 f 가 [x − δ, x + δ] 에서 continuous piecewise smooth 이면 lim s_N(f; x) = f(x) 라고 진술한다. 출처는 그 증명을 Exercise 11.8.3(p.206)으로 남기고, 그 힌트는 Exercise 11.8.2(어떤 열린구간 (a, b) 에서 연속미분가능한 f 는 (a, b) 의 모든 점에서 수렴한다)를 가리킨다. (4)가 Corollary 11.8.11 이다. 조각들이 f 의 제한이므로 이웃한 두 조각은 나눔점에서 같은 값 f(x_j) 를 갖고, 그래서 (4)의 진술에는 연속을 따로 두지 않았다. Exercise 11.8.12(p.207)의 (b)는 연속미분가능한 g : [x − δ, x] → ℂ, h : [x, x + δ] → ℂ 가 [x − δ, x) 에서 f = g, (x, x + δ] 에서 f = h 이면 lim s_N(f; x) = (g(x) + h(x))/2 임을 증명하게 한다. (2)가 이것이다(이 항목은 왼쪽 함수를 u, 오른쪽 함수를 v 로 쓴다). Lemma 8.4.1(p.46)은 [a, b] 에서 연속이고 (a, b) 에서 미분가능한 φ : [a, b] → ℝⁿ 에 대하여 ‖φ(b) − φ(a)‖ ≤ (b − a)‖φ′(t₀)‖ 인 t₀ ∈ (a, b) 가 있다고 진술한다. 이것을 ℝ² 와 ℂ 의 같은 거리로 읽으면 (1)과 같은 어림이 나온다. 이 항목의 증명은 ℂ 를 ℝ² 로 보지 않고 실수부와 허수부에 평균값 정리를 따로 쓰므로 상수가 도함수의 실수부와 허수부의 절댓값의 상계의 합이다. Exercise 11.1.8(p.143)의 (b)는 [a, b] 에서 연속이고 (a, b) 에서 미분가능한 f : [a, b] → ℂ 가 (a, b) 에서 |f′| ≤ M 이면 |f(b) − f(a)| ≤ M|b − a| 임을 증명하게 한다. (1)은 같은 꼴의 어림을 더 큰 상수 A₁ + A₂ 로 얻는 것이다."
  - ref: lebl-basic-analysis
    loc: "4.2절 Mean value theorem, 4.2.6소절 Exercises, Exercise 4.2.3 (p.169)"
    checked: original
    note: "출처의 Exercise 4.2.3(p.169)은 도함수가 유계인 미분가능한 f : ℝ → ℝ 가 립시츠 연속임을 증명하게 한다. (1)은 닫힌구간 위의 연속미분가능한 복소수값 함수에 대한 같은 꼴의 어림이고, 도함수의 유계는 닫힌구간 위의 연속함수가 유계라는 것에서 얻는다."
  - ref: lebl-diffyqs
    loc: "4.3절 More on the Fourier series, 4.3.2소절 Convergence, piecewise smooth 의 정의, Example 4.3.2, Example 4.3.3, Theorem 4.3.1 (p.211); 4.4절 Sine and cosine series, 4.4.2소절 Sine and cosine series, Example 4.4.2 (p.221)"
    checked: original
    note: "출처(p.211)는 [a, b] 를 유한 개의 점으로 나눈 열린구간마다 연속이고 나눔점에서의 한쪽 극한이 모두 있는 함수를 piecewise continuous, 거기에 더해 유한 개의 점을 빼고 미분가능하고 도함수가 piecewise continuous 인 함수를 piecewise smooth 라 하고, Theorem 4.3.1 은 2L-주기이고 piecewise smooth 인 함수의 푸리에 급수가 연속인 점에서 f(t) 로, 그렇지 않은 점에서 (f(t−) + f(t+))/2 로 수렴한다고 진술한다. 출처의 piecewise smooth 는 이 항목의 '조각마다 연속미분가능'과 다른 정의이다(조각의 끝점에서 미분가능을 요구하지 않고 한쪽 극한만 요구한다). Example 4.3.3 은 f(t) = |t| 가 piecewise smooth 라고 적는다. 확인 질문 '절댓값 함수의 0 에서는 (4)를 어떻게 쓰는가?'가 같은 함수를 다룬다. Example 4.3.2 는 사각파가 piecewise smooth 라고 적는다. 반례 '두 조각의 끝값이 다른 계단함수'의 h 는 (π/2)(1 + h) 가 π 의 정수배를 뺀 곳에서 이 사각파와 같은 함수이다. Example 4.4.2(p.221)는 [0, π] 의 t² 를 짝 주기함수로 늘인 함수의 급수를 구하고, 그 함수가 점프는 없지만 꺾인 점(corners)을 가진다고 적는다. 예시 '제곱 함수의 π 에서의 수렴'의 q 가 이 함수이고, 그 예시는 꺾인 점 π 에서 (3)을 쓴다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 지수함수 예의 0 과 π(점프)에서의 값(Σ(−1)ⁿ/(1+n²) = π/sinh π, Σ1/(1+n²) = π coth π)을 다시 계산하고 π 오른쪽의 함수 exp(−2π)exp(y) 를 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
닫힌구간과 분할의 점은 [[interval]], 실함수의 연속미분가능은 [[continuously-differentiable]], 실변수 복소수값 함수의 미분가능, 도함수, 연속미분가능과 제한은 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 적분가능한 $2\pi$-주기함수는 [[fourier-coefficients|푸리에 계수]], 부분합 $s_N(f; x)$와 푸리에 급수가 $x$에서 수렴한다는 것은 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다.

다음이 성립한다.

1. (연속미분가능한 함수의 어림) $c < d$이고 $\varphi : [c, d] \to \mathbb{C}$가 연속미분가능하면, $0$ 이상인 실수 $C$가 있어 $[c, d]$의 모든 $y$, $z$에서 $|\varphi(y) - \varphi(z)| \le C|y - z|$이다. $C$로는 $[c, d]$에서 $|(\operatorname{Re} \varphi)'| \le A_1$, $|(\operatorname{Im} \varphi)'| \le A_2$인 $0$ 이상인 실수 $A_1$, $A_2$의 합 $A_1 + A_2$를 잡을 수 있다.
2. (값이 뛰는 점) $f$가 적분가능한 $2\pi$-주기함수, $x$가 실수, $\delta$가 양의 실수이고, 연속미분가능한 $u : [x - \delta, x] \to \mathbb{C}$와 $v : [x, x + \delta] \to \mathbb{C}$가 있어
   $$
   \begin{aligned}
   f(y) &= u(y) \quad (x - \delta \le y < x), \\
   f(y) &= v(y) \quad (x < y \le x + \delta)
   \end{aligned}
   $$
   라 하자. 그러면 $f$의 푸리에 급수는 $x$에서 $(u(x) + v(x))/2$로 수렴한다. $f(x)$는 어떤 복소수여도 된다.
3. (양쪽에서 연속미분가능) $f$가 적분가능한 $2\pi$-주기함수, $x$가 실수, $\delta$가 양의 실수이고, $f$를 $[x - \delta, x]$로 제한한 것과 $[x, x + \delta]$로 제한한 것이 둘 다 연속미분가능하면, $f$의 푸리에 급수는 $x$에서 $f(x)$로 수렴한다.
4. (조각마다 연속미분가능) $f$가 적분가능한 $2\pi$-주기함수, $x$가 실수, $\delta$가 양의 실수이고, 실수 $y_0 < y_1 < \cdots < y_k$($k \ge 1$)가 $y_0 = x - \delta$, $y_k = x + \delta$를 만족하며, $1 \le j \le k$인 모든 정수 $j$에서 $f$를 $[y_{j-1}, y_j]$로 제한한 것이 연속미분가능하다고 하자. 그러면 $f$의 푸리에 급수는 $x$에서 $f(x)$로 수렴한다.
:::

:::english
Closed intervals and points of a partition are those of the entry on intervals; continuous differentiability of real functions is that of the entry on continuously differentiable functions, and differentiability, derivatives, continuous differentiability and restrictions of complex-valued functions of a real variable are those of the entry on derivatives of such functions. Complex numbers, $\operatorname{Re}$ and $\operatorname{Im}$ are those of the entry on complex numbers, and the modulus is that of the entry on the modulus of a complex number. Integrable $2\pi$-periodic functions are those of the entry on Fourier coefficients; partial sums $s_N(f; x)$ and convergence of a Fourier series at $x$ are those of the entry on partial sums of a Fourier series.

The following hold.

1. (An estimate for continuously differentiable functions) If $c < d$ and $\varphi : [c, d] \to \mathbb{C}$ is continuously differentiable, then there is a real number $C \ge 0$ such that $|\varphi(y) - \varphi(z)| \le C|y - z|$ for all $y$, $z$ in $[c, d]$. One may take $C = A_1 + A_2$ for real numbers $A_1, A_2 \ge 0$ with $|(\operatorname{Re} \varphi)'| \le A_1$ and $|(\operatorname{Im} \varphi)'| \le A_2$ on $[c, d]$.
2. (A point where the value jumps) Let $f$ be an integrable $2\pi$-periodic function, $x$ a real number and $\delta$ a positive real number, and suppose there are continuously differentiable $u : [x - \delta, x] \to \mathbb{C}$ and $v : [x, x + \delta] \to \mathbb{C}$ with
   $$
   \begin{aligned}
   f(y) &= u(y) \quad (x - \delta \le y < x), \\
   f(y) &= v(y) \quad (x < y \le x + \delta).
   \end{aligned}
   $$
   Then the Fourier series of $f$ converges at $x$ to $(u(x) + v(x))/2$. The value $f(x)$ may be any complex number.
3. (Continuously differentiable on both sides) If $f$ is an integrable $2\pi$-periodic function, $x$ a real number and $\delta$ a positive real number, and the restrictions of $f$ to $[x - \delta, x]$ and to $[x, x + \delta]$ are both continuously differentiable, then the Fourier series of $f$ converges at $x$ to $f(x)$.
4. (Piecewise continuously differentiable) Let $f$ be an integrable $2\pi$-periodic function, $x$ a real number and $\delta$ a positive real number, and let real numbers $y_0 < y_1 < \cdots < y_k$ ($k \ge 1$) satisfy $y_0 = x - \delta$ and $y_k = x + \delta$, such that for every integer $j$ with $1 \le j \le k$ the restriction of $f$ to $[y_{j-1}, y_j]$ is continuously differentiable. Then the Fourier series of $f$ converges at $x$ to $f(x)$.
:::

## 직관

[[dirichlet-convergence-at-a-jump|점프에서의 수렴]]은 $x$의 오른쪽에서 $|f(x + t) - L_+| \le Mt$, 왼쪽에서 $|f(x - t) - L_-| \le Mt$인 어림을 요구합니다. 오른쪽에서 $f$가 연속미분가능한 $v$와 같으면 $L_+ = v(x)$로 두면 되고, 이 어림은 (1)에서 나옵니다. 도함수가 닫힌구간에서 유계이므로 함숫값의 차가 거리의 상수배로 눌리기 때문입니다.

(2)에서 $u(x)$와 $v(x)$는 $f$의 값이 아니라 두 조각을 $x$까지 이어 붙인 값입니다. $u(x) \ne v(x)$이면 $f$는 $x$에서 값이 뛰고, 급수는 두 값의 한가운데로 갑니다. (3)은 두 조각이 모두 $f$의 제한이어서 $u(x) = v(x) = f(x)$인 경우입니다. $f$가 $x$에서 꺾여 미분가능하지 않아도 됩니다. (4)는 $x$가 조각의 안쪽에 있든 나눔점에 있든 (3)으로 돌아온다는 것입니다.

어디서나 조건이 필요한 것은 아닙니다. 가정은 $x$ 근처의 $[x - \delta, x + \delta]$에만 걸리고, 그 밖에서는 $f$가 적분가능하기만 하면 됩니다.

## 증명

:::idea
(1)은 $\operatorname{Re}\varphi$와 $\operatorname{Im}\varphi$에 각각 평균값 정리를 쓰고, 도함수가 닫힌구간 위의 연속함수라 유계라는 것을 씁니다. (2)는 (1)로 [[dirichlet-convergence-at-a-jump|점프에서의 수렴]]의 (1)의 가정을 만들고, (3)은 (2)의 특수한 경우, (4)는 $x$가 놓인 조각을 찾아 (3)을 씁니다.
:::

:::hint
(4)에서 $x \le y_j$인 가장 작은 $j$를 잡으면 $y_{j-1} < x \le y_j$입니다. $x < y_j$이면 $x$는 한 조각의 안쪽에 있고, $x = y_j$이면 $j < k$이므로 $x$의 오른쪽에 조각 $[y_j, y_{j+1}]$이 있습니다.
:::

:::proof
"점프 (n)"은 [[dirichlet-convergence-at-a-jump]], "미분 (n)"은 [[derivative-of-complex-valued-function]], "절댓값 (n)"은 [[modulus-of-complex-number]]의 번호이다.

**1의 증명.** 연속미분가능의 정의에 의해 실함수 $\operatorname{Re}\varphi$와 $\operatorname{Im}\varphi$는 [[continuously-differentiable]]의 뜻으로 연속미분가능하다. 곧 둘은 미분가능한 함수이고 도함수 $(\operatorname{Re}\varphi)'$, $(\operatorname{Im}\varphi)' : [c, d] \to \mathbb{R}$는 연속함수이다. [[continuous-on-closed-interval-is-bounded|닫힌구간 위의 연속함수의 유계성]]의 (1)에 의해 $[c, d]$의 모든 $s$에서 $|(\operatorname{Re}\varphi)'(s)| \le A_1$, $|(\operatorname{Im}\varphi)'(s)| \le A_2$인 실수 $A_1$, $A_2$가 있다. 이들은 절댓값의 상계이므로 $0$ 이상이다. $C = A_1 + A_2$로 두자.

$y$, $z \in [c, d]$라 하자. $y = z$이면 양변이 $0$이다. $y < z$라 하자($z < y$이면 둘을 바꾼다). $\operatorname{Re}\varphi$를 $[y, z]$로 제한한 것은 연속이고([[continuously-differentiable]]의 (1)) $(y, z)$에서 미분가능하므로([[derivative]]의 (2)) [[mean-value-theorem|평균값 정리]]에 의해 $\operatorname{Re}\varphi(z) - \operatorname{Re}\varphi(y) = (\operatorname{Re}\varphi)'(s)(z - y)$인 $s \in (y, z)$가 있고, 따라서 [[absolute-value]]의 (4)에 의해 $|\operatorname{Re}\varphi(z) - \operatorname{Re}\varphi(y)| \le A_1(z - y)$이다. 같은 방법으로 $|\operatorname{Im}\varphi(z) - \operatorname{Im}\varphi(y)| \le A_2(z - y)$이다. 절댓값 (6)에 의해
$$
\begin{aligned}
&|\varphi(z) - \varphi(y)| \\
&\quad \le |\operatorname{Re}\varphi(z) - \operatorname{Re}\varphi(y)| \\
&\qquad + |\operatorname{Im}\varphi(z) - \operatorname{Im}\varphi(y)| \\
&\quad \le C(z - y) = C|y - z|
\end{aligned}
$$
이다.

**2의 증명.** (1)을 $u$와 $v$에 써서 상수 $C_u$, $C_v$를 얻고 $M = \max(C_u, C_v)$로 두자. $0 < t < \delta$라 하자. $x < x + t \le x + \delta$이므로 $f(x + t) = v(x + t)$이고, (1)에 의해 $|f(x + t) - v(x)| = |v(x + t) - v(x)| \le C_v t \le Mt$이다. 같은 방법으로 $x - \delta \le x - t < x$이므로 $|f(x - t) - u(x)| = |u(x - t) - u(x)| \le C_u t \le Mt$이다. 따라서 점프 (1)의 가정이 $L_+ = v(x)$, $L_- = u(x)$, $M$, $\delta$로 성립하고, $f$의 푸리에 급수는 $x$에서 $(v(x) + u(x))/2$로 수렴한다.

**3의 증명.** $u$, $v$를 $f$를 $[x - \delta, x]$, $[x, x + \delta]$로 제한한 것이라 하면 (2)의 가정이 성립하고 $u(x) = v(x) = f(x)$이다. 따라서 $f$의 푸리에 급수는 $x$에서 $(f(x) + f(x))/2 = f(x)$로 수렴한다.

**4의 증명.** $y_k = x + \delta > x$이므로 $x \le y_j$인 $1$ 이상 $k$ 이하의 정수 $j$의 집합은 $k$를 원소로 갖는 $\mathbb{N}$의 공집합이 아닌 부분집합이다. [[well-ordering-principle|정렬 원리]]의 (2)에 의해 그 최소 원소 $j$가 있다. $y_0 = x - \delta < x$이므로, $j = 1$이면 $y_{j-1} < x$이고, $j \ge 2$이면 $j - 1$이 그 집합에 속하지 않으므로 $y_{j-1} < x$이다. 곧 $y_{j-1} < x \le y_j$이다.

*$x < y_j$인 경우.* $\eta = \min(x - y_{j-1}, y_j - x)$로 두면 $\eta > 0$이고 $[x - \eta, x]$와 $[x, x + \eta]$는 $[y_{j-1}, y_j]$ 안에 있다. $f$를 $[y_{j-1}, y_j]$로 제한한 것이 연속미분가능하므로, 미분 (2)에 의해 그것을 다시 $[x - \eta, x]$, $[x, x + \eta]$로 제한한 것, 곧 $f$를 두 구간으로 제한한 것도 연속미분가능하다. (3)을 $\delta$ 대신 $\eta$로 쓴다.

*$x = y_j$인 경우.* $y_j = x < y_k$이므로 $j < k$이다. $\eta = \min(y_j - y_{j-1}, y_{j+1} - y_j)$로 두면 $\eta > 0$이고 $[x - \eta, x] \subseteq [y_{j-1}, y_j]$, $[x, x + \eta] \subseteq [y_j, y_{j+1}]$이다. 앞의 경우와 같이 미분 (2)에 의해 $f$를 두 구간으로 제한한 것은 연속미분가능하다. (3)을 $\eta$로 쓴다.
:::

## 예시와 반례

:::example[제곱 함수의 π 에서의 수렴]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (5)의 $q$는 $[-\pi, \pi]$에서 $q(y) = y^2$인 연속인 $2\pi$-주기함수입니다. $[0, \pi]$에서 $q(y) = y^2$이고, $[\pi, 2\pi]$에서는 $y - 2\pi \in [-\pi, 0]$이므로 주기성에 의해 $q(y) = (y - 2\pi)^2$입니다. 두 식은 모두 연속미분가능한 실함수([[continuously-differentiable]]의 (3), (4))를 $\iota$로 옮긴 것이므로([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (3)) $q$를 $[0, \pi]$, $[\pi, 2\pi]$로 제한한 것은 연속미분가능하고, (3)이 $x = \pi$, $\delta = \pi$로 성립합니다. 따라서 $q$의 푸리에 급수는 $\pi$에서 $q(\pi) = \pi^2$으로 수렴합니다. $q$의 도함수는 $\pi$의 왼쪽에서 $2\pi$에, 오른쪽에서 $-2\pi$에 가까워지므로 $q$는 $\pi$에서 꺾여 있습니다.
:::

:::counterexample[두 조각의 끝값이 다른 계단함수]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)의 계단함수 $h$는 $[-\pi, 0)$에서 $-1$, $[0, \pi)$에서 $1$입니다. $u$를 $[-\pi, 0]$ 위의 값이 $-1$인 상수함수, $v$를 $[0, \pi]$ 위의 값이 $1$인 상수함수로 두면 (2)의 가정이 $x = 0$, $\delta = \pi$로 성립하고, $h$의 푸리에 급수는 $0$에서 $(u(0) + v(0))/2 = 0$으로 수렴합니다. 그러나 $h(0) = 1$입니다. $h$를 $[-\pi, 0]$으로 제한한 것은 $0$에서 값이 $1$이라 $[-\pi, 0]$에서 연속이 아니고, 따라서 연속미분가능하지 않으므로, 어떤 양수 $\delta$로도 (3)의 가정은 $x = 0$에서 성립하지 않습니다. 이처럼 (2)의 극한은 $u(x) \ne v(x)$이면 $f(x)$와 다를 수 있습니다.
:::

## 확인 질문

:::check[절댓값 함수의 0 에서는 (4)를 어떻게 쓰는가?]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (3)의 $g$는 $[-\pi, 0]$에서 $-y$, $[0, \pi]$에서 $y$입니다. $k = 2$, $y_0 = -\pi$, $y_1 = 0$, $y_2 = \pi$로 두면 두 조각에서 $g$의 제한은 일차함수를 $\iota$로 옮긴 것이라 연속미분가능하고, (4)가 $x = 0$, $\delta = \pi$로 성립합니다. 따라서 $g$의 푸리에 급수는 $0$에서 $g(0) = 0$으로 수렴합니다. 이 경우는 $x = y_1$이 나눔점인 경우입니다.
:::

:::check[$\varphi(y) = \exp(iy)$로 정한 $\varphi : [0, 1] \to \mathbb{C}$에서 (1)의 $C$는?]
[[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)에 의해 $\varphi$는 연속미분가능하고 $\varphi'(y) = i\exp(iy)$입니다. 도함수의 정의에 의해 $(\operatorname{Re}\varphi)'(y) = \operatorname{Re}\varphi'(y)$, $(\operatorname{Im}\varphi)'(y) = \operatorname{Im}\varphi'(y)$이고, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해 $|\varphi'(y)| = |i|\,|\exp(iy)| = 1$이므로 [[modulus-of-complex-number|복소수의 절댓값]]의 (6)에 의해 두 도함수의 절댓값은 $1$ 이하입니다. 따라서 $A_1 = A_2 = 1$로 잡을 수 있고 (1)은 $C = 2$를 줍니다.
:::
