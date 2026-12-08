---
title: 로랑 급수의 수렴
title_en: Convergence of Laurent Series
aliases: [로랑 급수의 수렴 영역, 로랑 급수의 유일성, 로랑 계수의 적분 공식, uniqueness of Laurent series, convergence of a Laurent series]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "로랑 급수가 원환 영역의 모든 점에서 수렴할 조건을 멱급수 부분과 짝 멱급수의 수렴 반지름으로 적고, 그때 멱급수 부분은 바깥 원 안의 열린 원판 전체에서, 음의 거듭제곱 부분은 안쪽 원 밖 전체에서 수렴한다는 것을 증명한다. 두 부분이 닫힌 원환과 원 위에서 고르게 수렴한다는 것, 로랑 급수가 나타내는 함수가 정칙이라는 것, 계수가 원 위의 적분으로 정해진다는 것과 그 따름인 유일성도 증명한다."
requires: [complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, power-of-a-real-number, complex-finite-sum, complex-series, absolute-convergence-of-complex-series, complex-power-series, radius-of-convergence-of-complex-power-series, complex-power-series-is-holomorphic, laurent-series, annulus, complex-plane-as-metric-space, open-ball-is-open, open-set-in-metric-space, complex-derivative, complex-derivative-rules, uniform-convergence-and-complex-valued-integrals, path-in-the-complex-plane, path-integral, length-of-path-and-ml-inequality, integrals-over-circles, definition-of-pi, complex-exponential-function]
proof: full
sources:
  - ref: beck-first-course-complex-analysis
    loc: "Laurent Series 절, 수렴하는 곳의 문단, source/sec_LaurentSeries.ptx:63–100, Corollary laurentunique, 317–327, Corollary cor_firstresidue, 349–366; 8장 연습문제 ex_laurentconvergenceradius, source/exercises-chap8.ptx:529–546, 그리고 565–581 의 연습문제"
    checked: original
    note: "출처의 문단(63–100줄)은 로랑 급수의 0 이상인 첨자 쪽이 수렴 반지름 R₂ 의 멱급수이므로 |z − z₀| < R₂ 에서 수렴하고 r₂ < R₂ 인 닫힌 원판에서 고르게 수렴한다고 적고, 음의 첨자 쪽은 어떤 R₁ 에 대해 1/|z − z₀| < 1/R₁ 에서 수렴하고 r₁ > R₁ 인 {|z − z₀| ≥ r₁} 에서 고르게 수렴한다는 것을 연습문제 ex_laurentconvergenceradius(exercises-chap8.ptx:529–546)로 넘긴 뒤, 로랑 급수가 원환 R₁ < |z − z₀| < R₂ 에서 수렴하고 R₁ < r₁ < r₂ < R₂ 인 닫힌 원환에서 고르게 수렴한다고 결론짓는다. 그 연습문제가 이 항목의 (1)의 (ii)와 (2)의 (iv)에 해당한다. 이 항목은 수렴 반지름에 ∞ 를 쓰지 않으므로 '모든 복소수에서 수렴하는 복소 멱급수'인 경우를 따로 적고, 음의 첨자 쪽을 짝 멱급수로 읽어 연습문제를 멱급수의 진술로 증명한다. 출처는 그 뒤 문단(188–190줄)에서 thm_powerholomorphic 으로 로랑 급수가 수렴하는 원환에서 정칙함수를 나타낸다고 적는다((3)). 8장 연습문제(source/exercises-chap8.ptx:565–581)는 3/((1 − z)(z + 2)) 의 중심 0 의 로랑 급수를 |z| < 1, 1 < |z| < 2, 2 < |z| 에서 부분분수로 구하게 한다. 예시 '두 반지름으로 수렴하는 원환 영역을 읽는 예'가 가운데 영역과 같은 꼴(두 점 사이에서 한 부분분수는 멱급수 부분, 다른 하나는 음의 거듭제곱 부분)이다. Corollary laurentunique(317–327줄)는 R₁ < |z − z₀| < R₂ 에서 같은 함수로 수렴하는 두 로랑 급수의 계수가 같다고 진술하고 증명을 적지 않는다. (5)의 (i)이 그것이다. 출처의 두 번째 Example(54–61줄)이 모든 멱급수를 로랑 급수로 보므로 (5)의 (ii)도 같은 진술의 경우이다. Corollary cor_firstresidue(349–366줄)는 원환 위의 정칙함수를 그 안의 z₀ 를 둘러싼 단순 닫힌 경로를 따라 적분하면 2πi c_{−1} 이라고 진술한다. 그 경로가 원 C[z₀, r] 일 때 (4)의 (ii)의 d₁ = (2πi)⁻¹∫_{γ_{a,r}} f 와 같은 내용이다."
  - ref: lebl-guide-complex-analysis
    loc: "4.4절 Laurent series, Theorem 4.4.2 뒤의 문단 (p.104), 그 증명의 수렴과 유일성 부분 (p.106–107), Proposition 4.4.3 (p.107–108), Theorem 4.4.2 의 증명 뒤 e^{1/z} 의 예 (p.107), 연습문제 4.4.5 와 4.4.9 (p.108); 3.1절 연습문제 3.1.2 (p.54)"
    checked: original
    note: "출처는 Theorem 4.4.2 뒤의 문단(p.104)에서 로랑 급수의 0 이상인 쪽은 어떤 원판 Δ_{r₂}(p) 에서, 음의 쪽은 ℂ ∖ Δ_{r₁}(p) 에서 수렴하므로 r₁ < r₂ 이면 ann(p; r₁, r₂) 에서 콤팩트 부분집합 위에서 고르게 절대수렴한다고 적는다. 증명의 수렴 부분(p.106)도 두 부분을 각각 z − p 와 1/(z − p) 의 멱급수로 다룬다. 이 항목의 (1)과 (2)가 그것이다. 유일성 부분(p.106–107)은 다른 계수 d_n 의 로랑 급수가 같은 f 로 수렴하면 원 ∂Δ_s(p) 위에서 f(ζ)/(ζ − p)^{m+1} 을 적분하고 급수와 적분의 순서를 바꾸어(원 위의 고른 수렴) (ζ − p)^{n−m−1} 의 적분이 n = m 에서만 2πi 라는 것으로 c_m = d_m 을 얻는다. 이 항목의 (4)와 (5)의 증명이 같은 길이다. Proposition 4.4.3(p.107–108)의 (i)은 로랑 급수가 나타내는 함수가 정칙이고 항별로 미분된다고 진술한다. (3)은 그 앞부분(정칙)이다. 연습문제 4.4.9(p.108)는 0 < |z₁ − p| < |z₂ − p| 인 두 점에서 수렴하면 ann(p; |z₁ − p|, |z₂ − p|) 의 콤팩트 부분집합 위에서 고르게 절대수렴한다는 것을 보이게 한다. (1)과 (2)가 같은 발상(두 부분을 멱급수의 한 점 판정으로 따로 다룬다)이다. 3.1절의 연습문제 3.1.2(p.54)는 반지름 r 인 원 위에서 유한 합 Σ_{n=−d}^{d} c_n zⁿ 의 적분을 구하게 한다. (4)는 같은 계산을 무한 급수와 모든 첨자의 계수로 넓힌 것이다. 예시 '두 반지름으로 수렴하는 원환 영역을 읽는 예'의 합 3/(3 − z) + 1/(z − 1) 은 연습문제 4.4.5(p.108)의 b)(1/((z − 1)(z − 2)) 를 ann(0; 1, 2) 에서 전개하기)처럼, 두 점 사이의 원환 영역에서 바깥 점의 부분분수가 멱급수 부분이 되고 안쪽 점의 부분분수가 음의 거듭제곱 부분이 되는 꼴이다. 확인 질문 'd_k = 1/k! 인 음의 거듭제곱 부분은 어디서 수렴하는가?'의 합 exp((z − a)⁻¹) − 1 은 Theorem 4.4.2 의 증명 뒤(p.107)에서 출처가 드는 e^{1/z} 의 로랑 급수에서 상수항을 뺀 것이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
로랑 급수, 그 멱급수 부분과 음의 거듭제곱 부분, 짝 멱급수, 로랑 급수의 수렴·발산·절대수렴과 합, 나타내는 함수는 [[laurent-series|로랑 급수]]의 것이다. 복소 멱급수, 그 $z$에서의 항, 집합 $A$, 수렴 반지름, 모든 복소수에서 수렴하는 복소 멱급수는 [[complex-power-series|복소 멱급수]], 복소 멱급수가 나타내는 함수와 집합 $D$는 [[radius-of-convergence-of-complex-power-series|복소 멱급수의 수렴 반지름]]의 (7)의 것이다. 원환 영역 $\operatorname{ann}(a; R_1, R_2)$는 [[annulus|원환 영역]], 열린 공 $B(a, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. 함수항 급수의 고른 수렴은 [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]], 원 경로 $\gamma_{a,r}$와 그 상은 [[path-in-the-complex-plane|경로]], 경로 적분은 [[path-integral|경로 적분]], $\pi$는 [[definition-of-pi|원주율]]의 것이다. 실수의 거듭제곱은 [[power-of-a-real-number]]의 것이고 음의 지수는 쓰지 않는다. 양의 실수 $s$의 역수는 $s^{-1}$이다.

아래에서 "로랑 급수"는 중심이 $a$이고 계수가 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$인 로랑 급수이다. 그 멱급수 부분의 집합 $A$와 수렴 반지름을 $A_+$, $\rho_+$로, 짝 멱급수의 집합 $A$와 수렴 반지름을 $A_-$, $\rho_-$로 쓴다(이 항목 안의 이름). $R_1$, $R_2$는 $0 \le R_1 < R_2$인 실수이고,
$$
\begin{gathered}
U = \operatorname{ann}(a; R_1, R_2), \\
V = \{z \in \mathbb{C} : R_1 < |z - a|\}
\end{gathered}
$$
이다.

1. (어디서 수렴하는가)
   - (i) 멱급수 부분이 $B(a, R_2)$의 모든 점에서 수렴하는 것은 정확히 $A_+$가 위로 유계가 아니거나 $R_2 \le \rho_+$일 때이다. 이때 멱급수 부분은 $B(a, R_2)$의 모든 점에서 절대수렴한다.
   - (ii) 음의 거듭제곱 부분이 $V$의 모든 점에서 수렴하는 것은 정확히 $A_-$가 위로 유계가 아니거나 $1 \le \rho_- R_1$일 때이다. 이때 음의 거듭제곱 부분은 $V$의 모든 점에서 절대수렴한다. 특히 $R_1 = 0$이면 $V = \mathbb{C} - \{a\}$이고, 음의 거듭제곱 부분이 $V$의 모든 점에서 수렴하는 것은 정확히 짝 멱급수가 모든 복소수에서 수렴하는 복소 멱급수일 때이다.
   - (iii) 로랑 급수가 $U$의 모든 점에서 수렴하는 것은 정확히 멱급수 부분이 $B(a, R_2)$의 모든 점에서 수렴하고 음의 거듭제곱 부분이 $V$의 모든 점에서 수렴할 때이다. 이때 로랑 급수는 $U$의 모든 점에서 절대수렴한다.

   아래 (2)–(5)에서는 로랑 급수가 $U$의 모든 점에서 수렴한다고 한다.
2. (어림과 고른 수렴)
   - (i) $0 \le s < R_2$인 모든 실수 $s$에서 실수 항 $|c_k|\,s^k$($k \ge 0$)의 급수는 수렴한다.
   - (ii) $R_1 < s$인 모든 실수 $s$에서 실수 항 $|d_k|\,(s^{-1})^k$($k \ge 1$)의 급수는 수렴한다.
   - (iii) $0 \le s < R_2$이면 $|z - a| \le s$인 모든 $z$와 $0$ 이상인 모든 정수 $k$에서 $|c_k (z - a)^k| \le |c_k|\,s^k$이다. 따라서 $k$에서의 값이 "$z$에서의 값이 $c_k (z - a)^k$인 함수"인 0부터 번호가 붙은 함수의 열의 함수항 급수는 $\{z \in \mathbb{C} : |z - a| \le s\}$ 위에서 멱급수 부분의 합으로 고르게 수렴한다.
   - (iv) $R_1 < s$이면 $|z - a| \ge s$인 모든 $z$와 모든 자연수 $k$에서 $|d_k (z - a)^{-k}| \le |d_k|\,(s^{-1})^k$이다. 따라서 $k$번째 항이 "$z$에서의 값이 $d_k (z - a)^{-k}$인 함수"인 함수의 열의 함수항 급수는 $\{z \in \mathbb{C} : s \le |z - a|\}$ 위에서 음의 거듭제곱 부분의 합으로 고르게 수렴한다.
   - (v) 특히 $R_1 < r < R_2$이면 두 함수항 급수는 원 경로 $\gamma_{a,r}$의 상 위에서 고르게 수렴한다.
3. (나타내는 함수는 정칙이다) $z$에서의 값이 멱급수 부분의 합인 함수 $g : B(a, R_2) \to \mathbb{C}$, 음의 거듭제곱 부분의 합인 함수 $h : V \to \mathbb{C}$, 로랑 급수가 $U$ 위에 나타내는 함수 $f : U \to \mathbb{C}$는 모두 정칙함수이고, $U$의 모든 점 $z$에서 $f(z) = g(z) + h(z)$이다. $V$는 열린집합이다.
4. (계수 공식) $f$를 (3)의 함수라 하자. $R_1 < r < R_2$인 모든 실수 $r$에 대하여 다음이 성립한다. 모든 정수 $m$에서 $z$에서의 값이 $f(z)(z - a)^m$인 함수 $U \to \mathbb{C}$는 정칙이고 $\gamma_{a,r}$의 상 위에서 연속이다.
   - (i) $0$ 이상인 모든 정수 $k$에서
     $$
     \begin{aligned}
     c_k &= \frac{1}{2\pi i} \int_{\gamma_{a,r}} f(z) \\
     &\qquad \cdot (z - a)^{-k-1}\,dz
     \end{aligned}
     $$
     이다.
   - (ii) 모든 자연수 $k$에서
     $$
     \begin{aligned}
     d_k &= \frac{1}{2\pi i} \int_{\gamma_{a,r}} f(z) \\
     &\qquad \cdot (z - a)^{k-1}\,dz
     \end{aligned}
     $$
     이다. 특히 $d_1 = (2\pi i)^{-1} \int_{\gamma_{a,r}} f$이다.
5. (**유일성**)
   - (i) 중심이 $a$이고 계수가 $(c'_k)_{k \ge 0}$, $(d'_k)_{k \ge 1}$인 로랑 급수도 $U$의 모든 점에서 수렴하고, $U$의 모든 점에서 두 로랑 급수의 합이 같으면, $0$ 이상인 모든 정수 $k$에서 $c'_k = c_k$이고 모든 자연수 $k$에서 $d'_k = d_k$이다.
   - (ii) (복소 멱급수와 비교) 중심이 $a$이고 계수가 $(b_k)_{k \ge 0}$인 복소 멱급수가 $U$의 모든 점에서 수렴하고, $U$의 모든 점에서 그 합이 로랑 급수의 합과 같으면, $0$ 이상인 모든 정수 $k$에서 $b_k = c_k$이고 모든 자연수 $k$에서 $d_k = 0$이다.
:::

:::english
Below, "the Laurent series" has center $a$ and coefficients $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$; write $A_+$, $\rho_+$ for the set $A$ and radius of its power series part and $A_-$, $\rho_-$ for those of its companion power series. Let $0 \le R_1 < R_2$ be real, $U = \operatorname{ann}(a; R_1, R_2)$ and $V = \{z \in \mathbb{C} : R_1 < |z - a|\}$.

1. (Where it converges)
   - (i) The power series part converges at every point of $B(a, R_2)$ exactly when $A_+$ is unbounded above or $R_2 \le \rho_+$; then it converges absolutely there.
   - (ii) The negative power part converges at every point of $V$ exactly when $A_-$ is unbounded above or $1 \le \rho_- R_1$; then it converges absolutely there. If $R_1 = 0$, then $V = \mathbb{C} - \{a\}$, and this happens exactly when the companion power series converges at every complex number.
   - (iii) The Laurent series converges at every point of $U$ exactly when the power series part converges on $B(a, R_2)$ and the negative power part on $V$; then it converges absolutely on $U$.

   In (2)–(5) the Laurent series is assumed to converge at every point of $U$.
2. (Estimates and uniform convergence)
   - (i) For every real $0 \le s < R_2$ the series of $|c_k|\,s^k$ ($k \ge 0$) converges.
   - (ii) For every real $s > R_1$ the series of $|d_k|\,(s^{-1})^k$ ($k \ge 1$) converges.
   - (iii) If $0 \le s < R_2$, then $|c_k (z - a)^k| \le |c_k|\,s^k$ whenever $|z - a| \le s$, so the series of the functions with value $c_k (z - a)^k$ at $z$ converges uniformly on $\{|z - a| \le s\}$ to the sum of the power series part.
   - (iv) If $s > R_1$, then $|d_k (z - a)^{-k}| \le |d_k|\,(s^{-1})^k$ whenever $|z - a| \ge s$, so the series of the functions with value $d_k (z - a)^{-k}$ at $z$ converges uniformly on $\{s \le |z - a|\}$ to the sum of the negative power part.
   - (v) In particular both converge uniformly on the image of $\gamma_{a,r}$ for $R_1 < r < R_2$.
3. (The represented function is holomorphic) The sum $g : B(a, R_2) \to \mathbb{C}$ of the power series part, the sum $h : V \to \mathbb{C}$ of the negative power part, and the function $f : U \to \mathbb{C}$ represented by the Laurent series are holomorphic, and $f(z) = g(z) + h(z)$ on $U$. The set $V$ is open.
4. (Coefficient formula) For every real $r$ with $R_1 < r < R_2$ and every integer $m$, the function on $U$ with value $f(z)(z - a)^m$ at $z$ is holomorphic and continuous on the image of $\gamma_{a,r}$, and
   - (i) $c_k = \dfrac{1}{2\pi i} \displaystyle\int_{\gamma_{a,r}} f(z)\,(z - a)^{-k-1}\,dz$ for every integer $k \ge 0$;
   - (ii) $d_k = \dfrac{1}{2\pi i} \displaystyle\int_{\gamma_{a,r}} f(z)\,(z - a)^{k-1}\,dz$ for every integer $k \ge 1$; in particular $d_1 = (2\pi i)^{-1} \int_{\gamma_{a,r}} f$.
5. (**Uniqueness**)
   - (i) If a Laurent series with center $a$ and coefficients $(c'_k)_{k \ge 0}$, $(d'_k)_{k \ge 1}$ also converges at every point of $U$ with the same sums, then $c'_k = c_k$ and $d'_k = d_k$ for all $k$.
   - (ii) (Comparison with a complex power series) If a complex power series with center $a$ and coefficients $(b_k)_{k \ge 0}$ converges at every point of $U$ with the same sums as the Laurent series, then $b_k = c_k$ for all $k \ge 0$ and $d_k = 0$ for all $k \ge 1$.
:::

## 직관

멱급수 부분은 중심 $a$의 복소 멱급수이므로 중심에서 수렴 반지름 $\rho_+$보다 가까운 곳에서 수렴하고, 짝 멱급수는 $u = (z - a)^{-1}$의 복소 멱급수이므로 $|u| < \rho_-$, 곧 ($\rho_- > 0$이면) $|z - a| > 1/\rho_-$인 곳에서 수렴합니다. 두 반지름이 양의 실수로 정해지면, 로랑 급수가 수렴하는 곳은 그 둘이 겹치는 곳, 곧 안쪽 반지름 $1/\rho_-$와 바깥 반지름 $\rho_+$ 사이의 원환을 품고 그 원환의 두 경계 원 사이에 있습니다. 이 사이트는 반지름에 $\infty$를 쓰지 않으므로, (1)은 이것을 "원환 영역 $U$의 모든 점에서 수렴하는 것은 언제인가"로 바꾸어 적습니다. 예를 들어 (ii)의 조건 $1 \le \rho_- R_1$은 $R_1 > 0$이고 $\rho_- > 0$일 때 $1/\rho_- \le R_1$과 같고, $\rho_- = 0$이거나 $R_1 = 0$이면 성립하지 않습니다. 그래서 $R_1 = 0$이면 짝 멱급수가 모든 복소수에서 수렴해야 합니다.

$U$ 위에서 수렴하기만 하면 두 부분은 따로 더 넓은 곳에서 수렴합니다. 멱급수 부분은 바깥 원 안의 원판 전체에서, 음의 거듭제곱 부분은 안쪽 원 밖 전체에서 수렴합니다. 원환 영역이 두 부분의 수렴 영역이 겹치는 곳이기 때문입니다.

계수 공식 (4)는 복소 멱급수의 계수를 원 위의 적분으로 읽던 것과 같은 계산입니다. 원 위에서 $f(z)(z - a)^m$을 항별로 적분하면, 원 경로 위의 적분에 의해 $(z - a)^{-1}$이 되는 항 하나만 $2\pi i$를 남기고 나머지는 모두 $0$이 됩니다. 계수가 적분으로 정해지므로 같은 함수를 나타내는 로랑 급수는 하나뿐입니다. 이것이 (5)입니다.

## 증명

:::idea
(1)과 (2)는 멱급수 부분과 짝 멱급수에 복소 멱급수의 수렴 반지름의 진술을 쓰고, 조건이 깨지면 원환 영역 안의 실수 축 위의 한 점에서 발산한다는 것을 보인다. (3)은 짝 멱급수가 나타내는 함수와 $z$에서의 값이 $(z - a)^{-1}$인 함수의 합성이 음의 거듭제곱 부분이라는 것과 연쇄법칙을 쓴다. (4)는 원 위의 고른 수렴과 항별 경로 적분, 원 경로 위의 $(z - a)^k$의 적분으로 계수를 하나씩 꺼낸다. (5)는 (4)를 두 로랑 급수에 쓴다.
:::

:::hint
(1)의 (iii)의 "정확히 … 일 때"의 앞 방향은, 예컨대 $A_-$가 위로 유계이고 $\rho_- R_1 < 1$이면 $R_1 < s < R_2$이고 $\rho_- s < 1$인 실수 $s$를 식으로 하나 잡아 $z = a + s$에서 짝 멱급수가 $u = s^{-1}$에서 발산한다는 것을 보인다.
:::

:::hint
(4)에서 정수 $m$을 고정하면 원 위의 $|(z - a)^m|$은 상수이다. 항 $c_k (z - a)^{k+m}$과 $d_k (z - a)^{m-k}$에 (2)의 어림을 곱해 M 판정법과 함께 항별 경로 적분을 쓰면, 적분이 $0$이 아닌 항은 지수가 $-1$인 항 하나뿐이다.
:::

:::proof
아래에서 실수 $s$를 복소수 자리에 쓰면 $\iota(s)$이고, $0 \le s$이면 $|s| = s$이다([[complex-field]], [[modulus-of-complex-number]]).

**1의 (i)의 증명.** $A_+$가 위로 유계가 아니면 [[radius-of-convergence-of-complex-power-series|복소 멱급수의 수렴 반지름]]의 (3)에 의해 멱급수 부분은 모든 복소수에서 절대수렴한다. $A_+$가 위로 유계이고 $R_2 \le \rho_+$이면, $z \in B(a, R_2)$에서 $|z - a| < R_2 \le \rho_+$이므로 같은 항목의 (1)에 의해 멱급수 부분은 $z$에서 절대수렴한다. 거꾸로 $A_+$가 위로 유계이고 $\rho_+ < R_2$이면 $s = (\rho_+ + R_2)/2$로 두자. $\rho_+ \ge 0$이므로 $0 \le \rho_+ < s < R_2$이고, $z = a + s$는 $|z - a| = s < R_2$이므로 $B(a, R_2)$의 점이며 $|z - a| > \rho_+$이므로 같은 항목의 (2)에 의해 멱급수 부분은 $z$에서 발산한다. 따라서 멱급수 부분이 $B(a, R_2)$의 모든 점에서 수렴하면 $A_+$가 위로 유계가 아니거나 $R_2 \le \rho_+$이다.

**1의 (ii)의 증명.** $z \in V$이면 $z \ne a$이고, $u = (z - a)^{-1}$로 두면 $|u| = |z - a|^{-1}$이다([[laurent-series|로랑 급수]]의 (1)의 증명과 같다). 로랑 급수의 (1)에 의해 음의 거듭제곱 부분이 $z$에서 (절대)수렴하는 것은 정확히 짝 멱급수가 $u$에서 (절대)수렴할 때이다.

$A_-$가 위로 유계가 아니면 수렴 반지름 (3)에 의해 짝 멱급수는 모든 복소수에서 절대수렴하므로, 음의 거듭제곱 부분은 $V$의 모든 점에서 절대수렴한다. $A_-$가 위로 유계이고 $1 \le \rho_- R_1$이면 $R_1 > 0$이고 $\rho_- > 0$이다. $z \in V$에서 $R_1 < |z - a|$이므로 $|u| = |z - a|^{-1} < R_1^{-1} \le \rho_-$이고, 수렴 반지름 (1)에 의해 짝 멱급수는 $u$에서 절대수렴한다.

거꾸로 $A_-$가 위로 유계이고 $\rho_- R_1 < 1$이라 하자. $\rho_- = 0$이면 $s = R_1 + 1$로 두고, $\rho_- > 0$이면 $R_1 < \rho_-^{-1}$이므로 $s = (R_1 + \rho_-^{-1})/2$로 둔다. 두 경우 모두 $R_1 < s$이고 $\rho_- s < 1$이며 $s > 0$이다. $z = a + s$는 $|z - a| = s > R_1$이므로 $V$의 점이고, $u = s^{-1}$은 $|u| = s^{-1} > \rho_-$를 만족하므로 수렴 반지름 (2)에 의해 짝 멱급수는 $u$에서 발산하고, 음의 거듭제곱 부분은 $z$에서 발산한다.

$R_1 = 0$이면 [[annulus|원환 영역]]의 (7)의 (iii)에 의해 $V = \mathbb{C} - \{a\}$이고, $1 \le \rho_- \cdot 0 = 0$은 거짓이므로 조건은 "$A_-$가 위로 유계가 아니다"가 된다. 이것은 [[complex-power-series|복소 멱급수]]의 정의대로 짝 멱급수가 모든 복소수에서 수렴하는 복소 멱급수라는 것이다.

**1의 (iii)의 증명.** 원환 영역의 정의에서 $U$의 점 $z$는 $R_1 < |z - a| < R_2$이므로 $U \subseteq B(a, R_2)$이고 $U \subseteq V$이다. 따라서 멱급수 부분이 $B(a, R_2)$의 모든 점에서, 음의 거듭제곱 부분이 $V$의 모든 점에서 수렴하면, $U$의 모든 점 $z$($z \ne a$)에서 두 부분이 수렴하므로 로랑 급수가 $z$에서 수렴한다. 이때 (i)과 (ii)에 의해 두 부분이 $z$에서 절대수렴하므로 로랑 급수도 $z$에서 절대수렴한다.

거꾸로 로랑 급수가 $U$의 모든 점에서 수렴한다고 하자. $A_+$가 위로 유계이고 $\rho_+ < R_2$라 하면, $\rho_+$와 $R_1$ 가운데 작지 않은 쪽을 $t$라 하고 $s = (t + R_2)/2$로 둔다. $t < R_2$이므로 $R_1 \le t < s < R_2$이고 $\rho_+ < s$이다. $z = a + s$는 $U$의 점이고 $|z - a| > \rho_+$이므로 수렴 반지름 (2)에 의해 멱급수 부분이 $z$에서 발산한다. 이것은 로랑 급수가 $z$에서 수렴한다는 것에 어긋난다. 따라서 $A_+$가 위로 유계가 아니거나 $R_2 \le \rho_+$이고, (i)에 의해 멱급수 부분은 $B(a, R_2)$의 모든 점에서 수렴한다.

$A_-$가 위로 유계이고 $\rho_- R_1 < 1$이라 하자. $\rho_- = 0$이면 $s = (R_1 + R_2)/2$로 둔다. $\rho_- > 0$이면 $R_1 < \rho_-^{-1}$이므로, $R_2$와 $\rho_-^{-1}$ 가운데 크지 않은 쪽을 $t$라 하면 $R_1 < t$이고 $s = (R_1 + t)/2$로 둔다. 두 경우 모두 $R_1 < s < R_2$이고 $\rho_- s < 1$이다. $z = a + s$는 $U$의 점이고, (ii)의 증명과 같이 짝 멱급수가 $u = s^{-1}$에서 발산하므로 음의 거듭제곱 부분이 $z$에서 발산한다. 이것도 어긋난다. 따라서 $A_-$가 위로 유계가 아니거나 $1 \le \rho_- R_1$이고, (ii)에 의해 음의 거듭제곱 부분은 $V$의 모든 점에서 수렴한다.

**2의 증명.** (1)의 (iii)에 의해 멱급수 부분은 $B(a, R_2)$의 모든 점에서, 음의 거듭제곱 부분은 $V$의 모든 점에서 절대수렴한다.

(i): $z = a + s$는 $|z - a| = s < R_2$이므로 $B(a, R_2)$의 점이고, [[complex-power-series|복소 멱급수]]의 (1)에 의해 $|c_k (z - a)^k| = |c_k|\,s^k$이다. 멱급수 부분이 $z$에서 절대수렴하므로 실수 항 $|c_k|\,s^k$의 급수가 수렴한다.

(ii): $z = a + s$는 $|z - a| = s > R_1$이므로 $V$의 점이고, [[laurent-series|로랑 급수]]의 (1)에 의해 $|d_k (z - a)^{-k}| = |d_k|\,(s^{-1})^k$이다. 음의 거듭제곱 부분이 $z$에서 절대수렴하므로 실수 항 $|d_k|\,(s^{-1})^k$의 급수가 수렴한다.

(iii): $|z - a| \le s$이면 [[power-of-a-real-number]]의 (6)의 (ii)에 의해 $|z - a|^k \le s^k$이므로 $|c_k (z - a)^k| = |c_k|\,|z - a|^k \le |c_k|\,s^k$이다. (i)과 [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (3)의 (iv)(0부터 번호가 붙은 열의 복소 M 판정법)를 집합 $\{z : |z - a| \le s\}$ 위의 함수들에 쓰면 함수항 급수가 합 사상으로 고르게 수렴하고, 그 합 사상의 $z$에서의 값은 멱급수 부분의 합이다.

(iv): $s > R_1 \ge 0$이고 $|z - a| \ge s$이면 $z \ne a$이고 $|z - a|^{-1} \le s^{-1}$이므로, 같은 거듭제곱의 순서에 의해 $(|z - a|^{-1})^k \le (s^{-1})^k$이고 로랑 급수의 (1)에 의해 $|d_k (z - a)^{-k}| \le |d_k|\,(s^{-1})^k$이다. (ii)와 복소 M 판정법((3)의 (ii))으로 고른 수렴이 나온다.

(v): $R_1 < r < R_2$이면 $\gamma_{a,r}$의 상은 $\{z : |z - a| = r\}$이고([[path-in-the-complex-plane|경로]]의 (3)), 이것은 $\{z : |z - a| \le r\}$과 $\{z : r \le |z - a|\}$의 부분집합이다. (iii)과 (iv)를 $s = r$로 쓰고 부분집합으로 제한하면 된다(고른 수렴은 부분집합 위에서도 성립한다).

**3의 증명.** [[annulus|원환 영역]]의 (2)에 의해 $U$는 열린집합이고, (7)의 (i)에 의해 $V$는 열린집합이며 $U \subseteq V$이다. $B(a, R_2)$는 [[open-ball-is-open|열린 공은 열린집합]]의 (1)에 의해 열린집합이다.

$g$: (1)의 (i)에 의해 $A_+$가 위로 유계가 아니거나 $R_2 \le \rho_+$이다. 앞의 경우 [[radius-of-convergence-of-complex-power-series|복소 멱급수의 수렴 반지름]]의 (7)의 (i)의 $D$는 $\mathbb{C}$이고, 뒤의 경우 $0 < R_2 \le \rho_+$이므로 $D = B(a, \rho_+) \supseteq B(a, R_2)$이다. [[complex-power-series-is-holomorphic|복소 멱급수가 나타내는 함수는 정칙]]의 (2)에 의해 멱급수 부분이 $D$ 위에 나타내는 함수 $F$는 정칙함수이고, $g$는 그 제한 $F|_{B(a, R_2)}$이다. [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $g$는 정칙함수이다.

$h$: (1)의 (ii)에 의해 $A_-$가 위로 유계가 아니거나 $1 \le \rho_- R_1$이다. 짝 멱급수의 $D$를 $D_-$라 하자. 앞의 경우 $D_- = \mathbb{C}$이고, 뒤의 경우 $\rho_- \ge R_1^{-1} > 0$이므로 $D_- = B(0, \rho_-)$이다. 짝 멱급수가 $D_-$ 위에 나타내는 함수를 $F_-$라 하면 복소 멱급수의 정칙성 (2)에 의해 $F_-$는 정칙함수이다. $z \in V$에서의 값이 $(z - a)^{-1}$인 함수를 $q : V \to \mathbb{C}$라 하자. $z \in V$이면 $|q(z)| = |z - a|^{-1} < R_1^{-1} \le \rho_-$($R_1 > 0$일 때)이거나 $D_- = \mathbb{C}$이므로 $q(z) \in D_-$이다. $z \in V$에서의 값이 $z - a$인 함수는 [[complex-derivative|복소 미분]]의 (5)에 의해 정칙함수이고 그 값은 열린집합 $\mathbb{C} - \{0\}$에 있으며, $w$에서의 값이 $w^{-1}$인 함수 $\mathbb{C} - \{0\} \to \mathbb{C}$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (ii)에 의해 정칙함수이므로, 연쇄법칙 (5)에 의해 $q$는 정칙함수이다. 로랑 급수의 (1)에 의해 모든 $z \in V$에서 $h(z) = F_-(q(z))$이므로 $h = F_- \circ q$이고, 연쇄법칙 (5)에 의해 $h$는 정칙함수이다.

$f$: $z \in U$에서 로랑 급수의 합은 두 부분의 합의 합이므로 $f(z) = g(z) + h(z)$이다. 복소 미분 (4)의 (i)에 의해 $g|_U$와 $h|_U$는 정칙함수이고, 복소 미분의 법칙 (1)에 의해 그 합 $f$는 정칙함수이다.

**4의 증명.** $R_1 < r < R_2$인 $r$과 정수 $m$을 고정하고 $K = \{z : |z - a| = r\}$를 $\gamma_{a,r}$의 상이라 하자. $z \in U$에서 $z - a \ne 0$이므로 $(z - a)^m$이 정해지고, $z$에서의 값이 $(z - a)^m$인 함수 $U \to \mathbb{C}$는 (3)의 $q$와 같은 까닭으로(값이 $z - a$인 함수와 복소 미분의 법칙 (4)의 (i) 또는 (ii)의 함수의 합성, 연쇄법칙 (5)) 정칙함수이다. 복소 미분의 법칙 (2)(곱의 법칙)에 의해 $z$에서의 값이 $f(z)(z - a)^m$인 함수는 $U$ 위의 정칙함수이고, [[complex-derivative|복소 미분]]의 (3)에 의해 연속이며, $K \subseteq U$([[annulus|원환 영역]]의 (4))이므로 $K$ 위에서 연속이다.

$z \in K$이면 $|(z - a)^m|$은 $z$에 따르지 않는 양의 실수이다. $m \ge 0$이면 $r^m$이고, $m < 0$이면 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)에 의해 $(r^{-m})^{-1}$이다. 이 값을 $C$라 하자.

0부터 번호가 붙은 함수의 열 $\varphi_k(z) = c_k (z - a)^{k+m}$과 함수의 열 $\psi_k(z) = d_k (z - a)^{m-k}$($k \ge 1$)를 $U$ 위에서 정한다. 둘 다 정칙함수이므로 $K$ 위에서 연속이다. 거듭제곱의 지수법칙(복소수의 거듭제곱 (3)의 (ii))에 의해 $\varphi_k(z) = c_k (z - a)^k (z - a)^m$, $\psi_k(z) = d_k (z - a)^{-k} (z - a)^m$이고, (2)를 $s = r$로 쓰면 $z \in K$에서
$$
\begin{gathered}
|\varphi_k(z)| \le C\,|c_k|\,r^k, \\
|\psi_k(z)| \le C\,|d_k|\,(r^{-1})^k
\end{gathered}
$$
이며(곧 (2)의 (iii), (iv)의 어림에 $C$를 곱한 것), 오른쪽의 실수 항의 급수는 (2)의 (i), (ii)에 의해 수렴한다. [[length-of-path-and-ml-inequality|경로의 길이와 ML 부등식]]의 (4)의 (ii)에 의해, $z \in K$에서의 값이 $T_1(z) = \sum_{k=0}^{\infty} \varphi_k(z)$, $T_2(z) = \sum_{k=1}^{\infty} \psi_k(z)$인 함수 $T_1$, $T_2 : K \to \mathbb{C}$는 연속이고
$$
\begin{aligned}
\int_{\gamma_{a,r}} T_1 &= \sum_{k=0}^{\infty} \int_{\gamma_{a,r}} \varphi_k, \\
\int_{\gamma_{a,r}} T_2 &= \sum_{k=1}^{\infty} \int_{\gamma_{a,r}} \psi_k
\end{aligned}
$$
이다. [[complex-series|복소 급수]]의 (5)에 의해 $z \in K$에서 $T_1(z) = g(z)(z - a)^m$, $T_2(z) = h(z)(z - a)^m$이므로 $T_1(z) + T_2(z) = f(z)(z - a)^m$이고, [[path-integral|경로 적분]]의 (1)에 의해
$$
\begin{aligned}
&\int_{\gamma_{a,r}} f(z)(z - a)^m\,dz \\
&\quad = \int_{\gamma_{a,r}} T_1 + \int_{\gamma_{a,r}} T_2
\end{aligned}
$$
이다. 경로 적분 (1)과 [[integrals-over-circles|원 경로 위의 적분]]의 (1)에 의해
$$
\begin{aligned}
\int_{\gamma_{a,r}} \varphi_k &= c_k \int_{\gamma_{a,r}} (z - a)^{k+m}\,dz, \\
\int_{\gamma_{a,r}} \psi_k &= d_k \int_{\gamma_{a,r}} (z - a)^{m-k}\,dz
\end{aligned}
$$
이고, 앞의 것은 $k + m = -1$일 때 $2\pi i\,c_k$, 그 밖에는 $0$이며, 뒤의 것은 $m - k = -1$일 때 $2\pi i\,d_k$, 그 밖에는 $0$이다.

(i): $k_0 \ge 0$이고 $m = -k_0 - 1$이라 하자. $\int \varphi_k$가 $0$이 아닐 수 있는 것은 $k = k_0$뿐이다. [[complex-series|복소 급수]]의 (4)로 $\sum_{k=0}^{\infty} \int \varphi_k$를 $k \le k_0$의 유한 합과 $k \ge k_0 + 1$의 꼬리로 나누면, 꼬리는 모든 항이 $0$이므로 같은 항목의 (3)에 의해 $0$이고, 유한 합은 [[complex-finite-sum]]의 (8)과 (2)에 의해 마지막 항 $2\pi i\,c_{k_0}$이다. $\int \psi_k$가 $0$이 아니려면 $k = m + 1 = -k_0 \le 0$이어야 하는데 $k \ge 1$이므로 모두 $0$이고, 합도 $0$이다. 따라서 $\int_{\gamma_{a,r}} f(z)(z - a)^{-k_0-1}\,dz = 2\pi i\,c_{k_0}$이다.

(ii): $k_0 \ge 1$이고 $m = k_0 - 1 \ge 0$이라 하자. $\int \varphi_k$가 $0$이 아니려면 $k = -m - 1 < 0$이어야 하므로 모두 $0$이다. $\int \psi_k$가 $0$이 아닐 수 있는 것은 $k = k_0$뿐이므로, (i)과 같은 계산(첫 번호가 $1$인 유한 합은 [[complex-finite-sum]]의 (2))으로 $\sum_{k=1}^{\infty} \int \psi_k = 2\pi i\,d_{k_0}$이다. 따라서 $\int_{\gamma_{a,r}} f(z)(z - a)^{k_0-1}\,dz = 2\pi i\,d_{k_0}$이다. $k_0 = 1$이면 $(z - a)^0 = 1$이므로 $d_1 = (2\pi i)^{-1} \int_{\gamma_{a,r}} f$이다.

**5의 증명.** (i): $r = (R_1 + R_2)/2$로 두면 $R_1 < r < R_2$이다. 두 로랑 급수가 $U$ 위에 나타내는 함수는 가정에 의해 같은 함수 $f$이다. (4)를 두 로랑 급수에 쓰면 $c_k$와 $c'_k$가 같은 적분 $(2\pi i)^{-1} \int_{\gamma_{a,r}} f(z)(z - a)^{-k-1}\,dz$와 같고, $d_k$와 $d'_k$도 같은 적분과 같다.

(ii): 중심이 $a$이고 계수가 $(b_k)_{k \ge 0}$과 모든 항이 $0$인 복소수열인 로랑 급수를 보자. [[laurent-series|로랑 급수]]의 (2)에 의해 이 로랑 급수는 $U$의 모든 점에서 수렴하고 그 합은 복소 멱급수의 합, 곧 처음 로랑 급수의 합과 같다. (i)에 의해 $b_k = c_k$이고 $0 = d_k$이다. $\blacksquare$
:::

## 예시와 반례

:::example[두 반지름으로 수렴하는 원환 영역을 읽는 예]
중심 $0$, 계수 $c_k = 3^{-k}$(곧 $(1/3)^k$), $d_k = 1$인 로랑 급수를 봅시다. 멱급수 부분은 $\sum_{k=0}^{\infty} (z/3)^k$이므로 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)에 의해 $|z| < 3$에서만 수렴하고 합은 $1/(1 - z/3) = 3/(3 - z)$입니다. $(1/3)^k r^k$이 유계인 것은 $r \le 3$일 때이므로 $A_+ = [0, 3]$이고 $\rho_+ = 3$입니다. 짝 멱급수의 계수는 $0, 1, 1, 1, \dots$이므로 $A_- = [0, 1]$이고 $\rho_- = 1$입니다. (1)의 조건은 $R_2 \le 3$과 $1 \le R_1$이므로, 이 로랑 급수는 $\operatorname{ann}(0; 1, 3)$의 모든 점에서 수렴하고, $1 < |z|$에서 음의 거듭제곱 부분의 합은 $\sum_{k=1}^{\infty} z^{-k} = 1/(z - 1)$입니다. 그래서 $U = \operatorname{ann}(0; 1, 3)$ 위에서
$$
f(z) = \frac{3}{3 - z} + \frac{1}{z - 1}
$$
입니다. (4)의 (ii)를 $r = 2$로 확인해 보면, [[integrals-over-circles|원 경로 위의 적분]]의 (4)에 의해 $\int_{\gamma_{0,2}} (z - 3)^{-1}\,dz = 0$이고 (3)에 의해 $\int_{\gamma_{0,2}} (z - 1)^{-1}\,dz = 2\pi i$이므로, $(2\pi i)^{-1} \int_{\gamma_{0,2}} f = 0 + 1 = 1 = d_1$입니다.
:::

:::counterexample[두 부분이 따로 수렴하는 곳이 있어도 어디서도 수렴하지 않는 예]
중심 $0$, 계수 $c_k = 1$, $d_k = 2^k$인 로랑 급수에서 멱급수 부분은 $|z| < 1$에서만, 음의 거듭제곱 부분은 [[laurent-series|로랑 급수]]의 예시 '음의 거듭제곱 부분만 있는 로랑 급수'처럼 $|z| > 2$에서만 수렴합니다. 여기서 $\rho_+ = 1$, $\rho_- = 1/2$이므로 (1)의 두 조건 $R_2 \le 1$과 $2 \le R_1$을 함께 만족하는 $0 \le R_1 < R_2$는 없습니다. 실제로 두 부분이 함께 수렴하는 점이 없어, 이 로랑 급수는 $0$이 아닌 모든 점에서 발산합니다. 안쪽 반지름이 바깥 반지름보다 작아야 원환 영역이 생깁니다.
:::

## 확인 질문

:::check[d_k = 1/k! 인 음의 거듭제곱 부분은 어디서 수렴하는가?]
짝 멱급수의 계수는 $0, 1/1!, 1/2!, \dots$이고, [[complex-exponential-function|복소 지수함수]]의 (5)에 의해 그 급수는 모든 복소수 $u$에서 수렴하며 합이 $\exp(u) - 1$입니다. [[radius-of-convergence-of-complex-power-series|복소 멱급수의 수렴 반지름]]의 (3)에 의해 $A_-$는 위로 유계가 아닙니다. (1)의 (ii)에 의해 음의 거듭제곱 부분은 모든 $R_1 \ge 0$에서 $\{R_1 < |z - a|\}$의 모든 점에서, 특히 $R_1 = 0$으로 $\mathbb{C} - \{a\}$의 모든 점에서 수렴합니다. [[laurent-series|로랑 급수]]의 (1)에 의해 그 합은 $\exp\bigl((z - a)^{-1}\bigr) - 1$입니다.
:::

:::check[멱급수 부분의 계수가 모두 0 이고 U 위에서 합이 0 이면 d_k 는?]
(5)의 (ii)를 모든 계수가 $0$인 복소 멱급수(합이 $0$)와 비교하면 모든 $d_k$가 $0$입니다. 곧 원환 영역 위에서 영함수가 되는 음의 거듭제곱 부분은 계수가 모두 $0$인 것뿐입니다. (4)의 (ii)로 보면 $d_k$는 영함수의 적분이므로 $0$이라는 것과 같습니다.
:::
