---
title: 로랑 급수의 항별 미분
title_en: Termwise Differentiation of Laurent Series
aliases: [로랑 전개의 미분, 로랑 급수의 미분, 로랑 급수의 원시함수, differentiation of Laurent series, antiderivative of a Laurent series]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "원환 영역 위의 정칙함수의 도함수의 로랑 계수는 원래 계수에 첨자를 곱해 한 칸 옮긴 것이고, 그래서 로랑 전개는 항마다 미분해도 도함수로 수렴한다는 것을 계수 공식과 닫힌 원 위의 부분적분으로 증명한다. 한 점을 뺀 원판 위의 판, 그리고 원환 영역 위의 정칙함수가 복소 원시함수를 갖는 것은 정확히 음의 첫째 거듭제곱의 계수가 0 일 때이고 그때 항마다 적분한 로랑 급수가 원시함수라는 것도 함께 진술한다."
requires: [complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, power-of-a-real-number, factorial-from-zero, complex-plane-as-metric-space, annulus, complex-derivative, complex-derivative-rules, derivative-of-complex-exponential, complex-exponential-function, holomorphic-derivatives-and-cauchy-estimates, primitive-and-path-integral, path-in-the-complex-plane, path-integral, definition-of-pi, complex-series, absolute-convergence-of-complex-series, laurent-series, convergence-of-laurent-series, laurent-expansion, laurent-expansion-on-punctured-disk]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.4절 Laurent series, Proposition 4.4.3 앞의 문단과 Proposition 4.4.3 (p.107–108), 연습문제 4.4.1 (p.108); 4.1.1 소절 The logarithm 첫 문단 (p.91); 3.2.1 소절, Corollary 3.2.6 (p.61), 연습문제 3.2.6 (p.62); 3.3.2 소절, Theorem 3.3.5 의 증명 뒤 문단 (p.76)"
    checked: original
    note: "출처 Proposition 4.4.3(p.107–108)은 0 ≤ r₁ < r₂ ≤ ∞ 이고 f 가 ann(p; r₁, r₂) 의 콤팩트 부분집합 위에서 고르게 수렴하는 로랑 급수 Σ_{n=−∞}^{∞} c_n (z − p)^n 으로 정의되면, (i) f 는 정칙이고 f′ 은 Σ n c_n (z − p)^{n−1} 로 콤팩트 부분집합 위에서 고르게 수렴하며, (ii) c₋₁ = 0 이면 Σ_{n≠−1} c_n (z − p)^{n+1}/(n + 1) 이 콤팩트 부분집합 위에서 고르게 수렴하고 그 F 에서 F′ = f 라고 진술한다. 바로 앞 문단(p.107)은 멱급수처럼 형식적으로 미분하고 원시함수를 구할 수 있되 c₋₁(z − p)⁻¹ 항의 원시함수는 구할 수 없다고 적고, 증명은 연습문제 4.4.1(p.108)로 남기며 그 힌트로 3.4.2 소절(정칙함수열의 수렴)을 가리킨다. 이 항목은 r₂ 가 실수인 경우만 다루고, 출처의 c_n(n ≥ 0)을 c_n, c_{−n}(n ≥ 1)을 d_n 으로 쓴다. 출처의 (i)이 이 항목의 (2)와 (3), 출처의 (ii)가 (5)의 '이면' 쪽이다. 출처 Proposition 4.4.3 은 (ii)에서 c₋₁ = 0 인 경우만 진술한다. (5)의 '원시함수가 있으면 d₁ = 0' 쪽은 출처 Corollary 3.2.6(p.61, 원시함수가 있는 연속함수의 사이클 위의 적분은 0)을 원 위에서 쓰는 것과 같은 방법으로 증명한다. 이 항목의 (1)의 증명은 고르게 수렴하는 함수열 대신 로랑 계수의 적분 공식과, 닫힌 원 위에서 f(z)(z − a)^j 의 도함수의 적분이 0 이라는 것(부분적분)으로 한다. 출처 4.1.1 소절의 첫 문단(p.91)은 n < −1 이면 zⁿ 이 구멍 뚫린 평면에서 원시함수 z^{n+1}/(n + 1) 을 갖고 1/z 는 구멍 뚫린 평면 전체에서 정의된 원시함수를 갖지 않는다고 적는다. 연습문제 3.2.6(p.62)은 Example 3.1.4 를 써서 1/z 가 ℂ ∖ {0} 에서 원시함수를 갖지 않는다는 것을 보이게 한다. 3.3.2 소절의 Morera 정리(Theorem 3.3.5) 증명 뒤 문단(p.76)도 1/z 가 ℂ ∖ {0} 에서 원시함수를 갖지 않는다고 적는다. 반례 '1/z² 에는 원시함수가 있고 1/z + 1/z² 에는 없다'는 이 사실들을 함께 놓은 것이다. 예시 'exp(1/z) 의 도함수의 로랑 계수'에서 쓰는 exp(1/z) 의 로랑 급수는 Proposition 4.4.3 앞의 문단들(p.107)의 e^{1/z} 의 급수와 같다."
  - ref: beck-first-course-complex-analysis
    loc: "Laurent Series 절, 첫 Example, source/sec_LaurentSeries.ptx:46–53; Antiderivatives 절의 Example ex_antiderivnotexist, source/sec_antiderivatives.ptx:142–155; 5장 연습문제 ex_5_2, source/exercises-chap5.ptx:262–271"
    checked: original
    note: "출처의 첫 Example(46–53줄)은 절 첫머리의 급수가 exp(1/z) 의 중심 0 의 로랑 급수라고 적는다. 예시 'exp(1/z) 의 도함수의 로랑 계수'는 이 함수의 도함수를 다룬다. 출처 Example ex_antiderivnotexist(sec_antiderivatives.ptx:142–155)는 단위원 위의 1/z 의 적분이 2πi ≠ 0 이므로 1/z 가 ℂ ∖ {0} 에서 원시함수를 갖지 않는다고 적는다. (5)의 '원시함수가 있으면 d₁ = 0' 쪽과 반례 '1/z² 에는 원시함수가 있고 1/z + 1/z² 에는 없다'의 둘째 함수는 같은 논법이다. 5장 연습문제 ex_5_2(exercises-chap5.ptx:262–271)는 exp(1/z) 가 원시함수를 갖는 영역을 될 수 있는 대로 크게 찾게 한다. 이 항목의 (5)는 exp(1/z) 의 d₁ 이 1 이므로 중심이 0 인 원환 영역이 그런 영역이 될 수 없다는 것을 준다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱(음의 정수 지수는 $0$이 아닌 복소수에만)은 [[power-of-a-complex-number]]의 것이다. 원환 영역 $\operatorname{ann}(a; R_1, R_2)$는 [[annulus|원환 영역]], 열린 공 $B(a, R)$와 열린집합은 [[complex-plane-as-metric-space|복소평면의 거리]], 정칙함수와 도함수 $f'$은 [[complex-derivative|복소 미분]], 복소 원시함수는 [[primitive-and-path-integral|원시함수와 경로 적분]]의 것이다. 로랑 급수, 그 두 부분, 수렴과 합, 나타내는 함수, "$E$ 위에서 $f$로 수렴한다"는 [[laurent-series|로랑 급수]], 로랑 계수와 로랑 전개는 [[laurent-expansion|로랑 전개]], 한 점에서의 로랑 계수는 [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 것이다. 실수의 거듭제곱은 [[power-of-a-real-number]]의 것이고 음의 지수는 쓰지 않는다.

아래 (1)–(3)과 (5)에서 $a$는 복소수, $R_1$, $R_2$는 $0 \le R_1 < R_2$인 실수, $U = \operatorname{ann}(a; R_1, R_2)$이다.

1. (도함수의 로랑 계수) $f : U \to \mathbb{C}$가 정칙함수이고 그 $U$ 위의 로랑 계수가 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$이라 하자. 그러면 $f'$은 $U$ 위의 정칙함수이고, $f'$의 $U$ 위의 로랑 계수 $(c'_k)_{k \ge 0}$, $(d'_k)_{k \ge 1}$은
   $$
   \begin{aligned}
   c'_k &= (k + 1)\,c_{k+1} \quad (k \ge 0), \\
   d'_1 &= 0, \\
   d'_k &= -(k - 1)\,d_{k-1} \quad (k \ge 2)
   \end{aligned}
   $$
   이다.
2. (**항별 미분**) (1)의 가정에서 $U$의 모든 점 $w$에서 아래 두 급수가 수렴하고
   $$
   \begin{aligned}
   f'(w) &= \sum_{k=0}^{\infty} (k + 1)\,c_{k+1} \\
   &\qquad \cdot (w - a)^k \\
   &\quad + \sum_{k=2}^{\infty} \bigl(-(k - 1)\,d_{k-1}\bigr) \\
   &\qquad \cdot (w - a)^{-k}
   \end{aligned}
   $$
   이다.
3. (수렴하는 로랑 급수의 미분) 중심이 $a$이고 계수가 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$인 로랑 급수가 $U$의 모든 점에서 수렴하고, 그것이 $U$ 위에 나타내는 함수가 $f$라 하자. 그러면 $f$는 정칙함수이고, 중심이 $a$이고 계수가 (1)의 식으로 정한 $(c'_k)_{k \ge 0}$, $(d'_k)_{k \ge 1}$인 로랑 급수는 $U$ 위에서 $f'$으로 수렴한다.
4. (한 점에서의 계수) $G$가 열린집합이고 $a \in G$이며 $f : G - \{a\} \to \mathbb{C}$가 정칙함수이고, 그 $a$에서의 로랑 계수가 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$이라 하자. 그러면 $f'$은 $G - \{a\}$ 위의 정칙함수이고, $f'$의 $a$에서의 로랑 계수는 (1)의 식으로 주어진다.
5. (**원시함수**) $f : U \to \mathbb{C}$가 정칙함수이고 그 $U$ 위의 로랑 계수가 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$이라 하자. $f$가 $U$ 위에서 복소 원시함수를 갖는 것은 정확히 $d_1 = 0$일 때이다. 이때 중심이 $a$이고 계수가
   $$
   \begin{aligned}
   C_0 &= 0, \\
   C_k &= k^{-1} c_{k-1} \quad (k \ge 1), \\
   D_k &= -k^{-1} d_{k+1} \quad (k \ge 1)
   \end{aligned}
   $$
   인 로랑 급수는 $U$의 모든 점에서 수렴하고, 그것이 $U$ 위에 나타내는 함수는 $U$ 위의 $f$의 복소 원시함수이다.
:::

:::english
In (1)–(3) and (5), $a$ is a complex number, $0 \le R_1 < R_2$ are real, and $U = \operatorname{ann}(a; R_1, R_2)$.

1. (Laurent coefficients of the derivative) Let $f : U \to \mathbb{C}$ be holomorphic with Laurent coefficients $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$ on $U$. Then $f'$ is holomorphic on $U$, and its Laurent coefficients on $U$ are $c'_k = (k + 1)\,c_{k+1}$ ($k \ge 0$), $d'_1 = 0$, $d'_k = -(k - 1)\,d_{k-1}$ ($k \ge 2$).
2. (**Termwise differentiation**) Under (1), for every $w \in U$ both series below converge and $f'(w) = \sum_{k=0}^{\infty} (k + 1)\,c_{k+1} (w - a)^k + \sum_{k=2}^{\infty} \bigl(-(k - 1)\,d_{k-1}\bigr) (w - a)^{-k}$.
3. (Differentiating a convergent Laurent series) If the Laurent series with center $a$ and coefficients $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$ converges at every point of $U$ and represents $f$ on $U$, then $f$ is holomorphic, and the Laurent series with center $a$ and the coefficients $(c'_k)_{k \ge 0}$, $(d'_k)_{k \ge 1}$ given by the formulas of (1) converges to $f'$ on $U$.
4. (Coefficients at a point) If $G$ is open, $a \in G$, and $f : G - \{a\} \to \mathbb{C}$ is holomorphic with Laurent coefficients $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$ at $a$, then $f'$ is holomorphic on $G - \{a\}$ and its Laurent coefficients at $a$ are given by the formulas of (1).
5. (**Primitives**) Let $f : U \to \mathbb{C}$ be holomorphic with Laurent coefficients $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$ on $U$. Then $f$ has a complex primitive on $U$ if and only if $d_1 = 0$. In that case the Laurent series with center $a$ and coefficients $C_0 = 0$, $C_k = k^{-1} c_{k-1}$ ($k \ge 1$), $D_k = -k^{-1} d_{k+1}$ ($k \ge 1$) converges at every point of $U$, and the function it represents on $U$ is a complex primitive of $f$ on $U$.
:::

## 직관

로랑 급수의 항을 하나씩 미분하면 $c_k (z - a)^k$는 $k c_k (z - a)^{k-1}$이 되고, $d_k (z - a)^{-k}$는 $-k d_k (z - a)^{-k-1}$이 됩니다. 이렇게 얻은 항을 거듭제곱의 지수로 다시 모으면 $(z - a)^k$의 계수는 $(k + 1)c_{k+1}$, $(z - a)^{-k}$의 계수는 $-(k - 1)d_{k-1}$입니다. $(z - a)^{-1}$은 어느 항을 미분해도 나오지 않으므로 그 계수는 $0$입니다. (1)과 (2)는 이 형식적인 계산이 실제로 맞다는 것입니다.

증명은 급수를 직접 미분하지 않고 계수를 원 위의 적분으로 읽습니다. 닫힌 원을 한 바퀴 돌면 $f(z)(z - a)^j$의 도함수의 적분은 $0$이므로, $f'$에 거듭제곱을 곱한 적분을 $f$에 한 차수 낮은 거듭제곱을 곱한 적분으로 옮길 수 있습니다. 실변수 함수의 부분적분과 같은 계산입니다.

(5)는 거꾸로 항마다 적분하는 것입니다. $(z - a)^{-1}$의 항만은 원시함수가 될 항이 없습니다. 그래서 원시함수가 있는 것은 정확히 그 계수 $d_1$이 $0$일 때입니다.

## 증명

:::idea
$z$에서의 값이 $f(z)(z - a)^j$인 함수는 $f'(z)(z - a)^j + j f(z)(z - a)^{j-1}$의 함수의 복소 원시함수이므로, 그 함수를 닫힌 원 위에서 적분하면 $0$이다. 이것을 $f'$의 로랑 계수의 적분 공식에 넣는다.
:::

:::hint
$j = -k - 1$로 두면 $\int f'(z)(z - a)^{-k-1}\,dz = (k + 1)\int f(z)(z - a)^{-k-2}\,dz$이다. $-k - 2 = -(k + 1) - 1$이다.
:::

:::hint
(5)에서 새 로랑 급수의 수렴은 $|C_k (w - a)^k|$를 $|w - a|$와 $|c_{k-1}(w - a)^{k-1}|$의 곱으로 누르는 비교 판정법으로 보인다. 그 뒤 (3)을 새 급수에 쓴다.
:::

:::proof
**준비.** 정수 $j$마다 $z$에서의 값이 $(z - a)^j$인 함수를 $U$로 제한한 것을 $p_j : U \to \mathbb{C}$라 하자. $a \notin U$이므로 $U \subseteq \mathbb{C} - \{a\}$이고, [[primitive-and-path-integral|원시함수와 경로 적분]]의 (4)의 (i)과 [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $p_j$는 정칙함수이다($U$는 [[annulus|원환 영역]]의 (2)에 의해 열린집합). $U$의 모든 점 $z$에서 $p_j'(z) = j\,(z - a)^{j-1}$임을 보인다. $j = 0$이면 [[power-of-a-complex-number]]의 (1)에 의해 $p_0$은 값이 $1$인 상수함수이므로 [[complex-derivative|복소 미분]]의 (5)에 의해 $p_0' = 0 = 0 \cdot (z - a)^{-1}$이다. $j \ne 0$이면 [[primitive-and-path-integral|원시함수와 경로 적분]]의 (4)의 (ii)를 $k = j - 1 \ne -1$로 쓰면 $z$에서의 값이 $(z - a)^j j^{-1}$인 함수의 도함수는 $(z - a)^{j-1}$이고, $p_j$는 그 함수의 $j$배이므로 [[complex-derivative-rules|복소 미분의 법칙]]의 (1)과 [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $p_j' = j\,p_{j-1}$이다.

**(1).** $f$는 정칙함수이므로 [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 $f'$은 정칙함수이다. 정수 $j$마다 $H_j = f p_j$로 두면 [[complex-derivative-rules|복소 미분의 법칙]]의 (2)에 의해 $H_j$는 정칙함수이고
$$
H_j' = f' p_j + j\, f p_{j-1}
$$
이다. 곧 $H_j$는 $U$ 위의 $\varphi_j = f' p_j + j f p_{j-1}$의 복소 원시함수이다. 같은 항목의 (1), (2)에 의해 $f' p_j$와 $f p_{j-1}$은 정칙함수이므로 연속이다([[complex-derivative|복소 미분]]의 (3)).

$R_1 < r < R_2$인 $r$을 잡는다. [[path-in-the-complex-plane|경로]]의 (3)에 의해 $\gamma_{a,r}$는 닫힌 C¹ 경로이고, [[annulus|원환 영역]]의 (4)에 의해 그 상은 $U$의 부분집합이다. $\varphi_j$는 연속이므로 [[primitive-and-path-integral|원시함수와 경로 적분]]의 (3)에 의해 $\int_{\gamma_{a,r}} \varphi_j = 0$이고, [[path-integral|경로 적분]]의 (1)에 의해
$$
\int_{\gamma_{a,r}} f' p_j = -j \int_{\gamma_{a,r}} f p_{j-1}
$$
이다. 이것을 (가)라 하자.

[[laurent-expansion|로랑 전개]]의 로랑 계수의 정의를 $f'$에 쓰면 $c'_k = (2\pi i)^{-1}\int_{\gamma_{a,r}} f' p_{-k-1}$, $d'_k = (2\pi i)^{-1}\int_{\gamma_{a,r}} f' p_{k-1}$이다. (가)를 $j = -k - 1$로 쓰면 $-j = k + 1$이고 $j - 1 = -(k + 1) - 1$이므로
$$
\begin{aligned}
c'_k &= (k + 1) \\
&\quad \cdot \frac{1}{2\pi i} \int_{\gamma_{a,r}} f p_{-(k+1)-1} \\
&= (k + 1)\,c_{k+1}
\end{aligned}
$$
이다. (가)를 $j = k - 1$로 쓰면 $d'_k = -(k - 1) \cdot (2\pi i)^{-1}\int_{\gamma_{a,r}} f p_{k-2}$이다. $k = 1$이면 앞의 수가 $0$이므로 $d'_1 = 0$이다. $k \ge 2$이면 $k - 2 = (k - 1) - 1$이고 $k - 1 \ge 1$이므로 적분의 $(2\pi i)^{-1}$배는 $d_{k-1}$이고 $d'_k = -(k - 1)\,d_{k-1}$이다.

**(2).** [[laurent-expansion|로랑 전개]]의 (2)를 정칙함수 $f'$에 쓰면, (1)의 계수의 로랑 급수는 $U$의 모든 점 $w$에서 두 부분이 수렴하고 그 합이 $f'(w)$이다. 음의 거듭제곱 부분의 첫째 항은 $d'_1 (w - a)^{-1} = 0$이므로 [[complex-series|복소 급수]]의 (4)를 $K = 1$로 쓰면 그 합은 $k \ge 2$의 항의 합과 같다.

**(3).** [[convergence-of-laurent-series|로랑 급수의 수렴]]의 (3)에 의해 $f$는 정칙함수이다. [[laurent-expansion|로랑 전개]]의 (2)의 둘째 문장에 의해 이 로랑 급수의 계수는 $f$의 $U$ 위의 로랑 계수이다. 따라서 (1)의 $(c'_k)$, $(d'_k)$는 $f'$의 $U$ 위의 로랑 계수이고, [[laurent-expansion|로랑 전개]]의 (2)에 의해 그 로랑 급수는 $U$ 위에서 $f'$으로 수렴한다.

**(4).** [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 $f'$은 정칙함수이다. $B(a, R) \subseteq G$인 양의 실수 $R$을 잡고 $U_R = B(a, R) - \{a\} = \operatorname{ann}(a; 0, R)$으로 둔다. [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $(f|_{U_R})' = f'|_{U_R}$이다. 정의에 의해 $f$의 $a$에서의 계수는 $f|_{U_R}$의 $U_R$ 위의 계수이고 $f'$의 $a$에서의 계수는 $f'|_{U_R}$의 $U_R$ 위의 계수이므로, (1)을 $f|_{U_R}$, $R_1 = 0$, $R_2 = R$에 쓰면 된다.

**(5).** $F$가 $U$ 위의 $f$의 복소 원시함수라 하자. $f$는 연속이므로 [[primitive-and-path-integral|원시함수와 경로 적분]]의 (3)에 의해 $R_1 < r < R_2$에서 $\int_{\gamma_{a,r}} f = 0$이다. [[laurent-expansion|로랑 전개]]의 계수 공식에서 $k = 1$이면 $(z - a)^0 = 1$이므로 $d_1 = (2\pi i)^{-1}\int_{\gamma_{a,r}} f = 0$이다.

거꾸로 $d_1 = 0$이라 하자. $w \in U$로 두고 $t = |w - a|$라 하면 $R_1 < t < R_2$이고 $0 < t$이다. [[laurent-expansion|로랑 전개]]의 (2)에 의해 실수 항 $|c_j (w - a)^j|$($j \ge 0$)의 급수와 $|d_j (w - a)^{-j}|$($j \ge 1$)의 급수는 수렴한다.

- 자연수 $k$에서 [[power-of-a-complex-number]]의 (4)와 $0 < k^{-1} \le 1$에 의해
  $$
  \begin{aligned}
  &|C_k (w - a)^k| \\
  &\quad = k^{-1}\,|c_{k-1}|\, t^{k-1} t \\
  &\quad \le t\,|c_{k-1} (w - a)^{k-1}|
  \end{aligned}
  $$
  이다. [[complex-series|복소 급수]]의 (1)에 의해 오른쪽에서 $t$를 뺀 항의 급수는 $|c_j (w - a)^j|$($j \ge 0$)의 급수를 1부터 다시 번호 붙인 것이므로 수렴하고, 같은 항목의 (3)과 (5)에 의해 오른쪽 항의 급수도 수렴한다. [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3)에 의해 $C_k (w - a)^k$($k \ge 1$)의 급수는 수렴하고, [[complex-series|복소 급수]]의 (4)를 $K = 0$으로 쓰면 멱급수 부분은 $w$에서 수렴한다.
- 자연수 $k$에서 [[power-of-a-complex-number]]의 (4)에 의해 $|(w - a)^{-k}| = (t^k)^{-1}$이므로
  $$
  \begin{aligned}
  &|D_k (w - a)^{-k}| \\
  &\quad = k^{-1}\,|d_{k+1}|\,(t^{k+1})^{-1}\, t \\
  &\quad \le t\,|d_{k+1} (w - a)^{-(k+1)}|
  \end{aligned}
  $$
  이다. $|d_j (w - a)^{-j}|$($j \ge 1$)의 급수가 수렴하므로 [[complex-series|복소 급수]]의 (3)과 (4)를 $K = 1$로 쓰면 $j \ge 2$의 항의 급수도 수렴하고, 같은 항목의 (1)에 의해 그것을 1부터 다시 번호 붙인 $|d_{k+1} (w - a)^{-(k+1)}|$($k \ge 1$)의 급수도 수렴한다. 위와 같이 비교 판정법에 의해 음의 거듭제곱 부분은 $w$에서 수렴한다.

따라서 계수가 $(C_k)$, $(D_k)$인 로랑 급수는 $U$의 모든 점에서 수렴한다. 그것이 $U$ 위에 나타내는 함수를 $F$라 하자. (3)에 의해 $F$는 정칙함수이고, 계수가
$$
\begin{aligned}
C'_k &= (k + 1)\,C_{k+1} = c_k \quad (k \ge 0), \\
D'_1 &= 0 = d_1, \\
D'_k &= -(k - 1)\,D_{k-1} = d_k \quad (k \ge 2)
\end{aligned}
$$
인 로랑 급수가 $U$ 위에서 $F'$으로 수렴한다. 여기서 $(k + 1)\,C_{k+1} = (k + 1)(k + 1)^{-1} c_k$이고, $k \ge 2$이면 $-(k - 1)\,D_{k-1} = (k - 1)(k - 1)^{-1} d_k$이다. 이 로랑 급수는 $f$의 $U$ 위의 로랑 전개이고, [[laurent-expansion|로랑 전개]]의 (2)에 의해 $U$ 위에서 $f$로 수렴한다. 한 점에서 급수의 합은 하나이므로 $U$의 모든 점 $w$에서 $F'(w) = f(w)$이고, $F$는 $U$ 위의 $f$의 복소 원시함수이다.
:::

## 예시와 반례

:::example[exp(1/z) 의 도함수의 로랑 계수]
$z \ne 0$에서 $g(z) = \exp(z^{-1})$로 정합니다. [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (ii)와 (5), [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)에 의해 $g : \mathbb{C} - \{0\} \to \mathbb{C}$는 정칙함수이고 $g'(z) = -\exp(z^{-1})\, z^{-2}$입니다.

[[complex-exponential-function|복소 지수함수]]의 정의와 [[power-of-a-complex-number]]의 (3)의 (ii)에 의해 $z \ne 0$에서 $g(z) = \sum_{n=0}^{\infty} z^{-n}/n!$이고, [[complex-series|복소 급수]]의 (4)를 $K = 0$으로 쓰면 이것은 $1 + \sum_{n=1}^{\infty} z^{-n}/n!$입니다. 그래서 $c_0 = 1$, $k \ge 1$에서 $c_k = 0$, $d_k = 1/k!$인 로랑 급수는 $\mathbb{C} - \{0\}$ 위에서 $g$로 수렴하고, [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (6)에 의해 이것이 $g$의 $0$에서의 로랑 계수입니다.

(4)에 의해 $g'$의 $0$에서의 계수는 $c'_k = (k + 1)c_{k+1} = 0$, $d'_1 = 0$이고, $k \ge 2$에서 [[factorial-from-zero]]의 (1)의 $(k - 1)! = (k - 2)! \cdot (k - 1)$에 의해
$$
\begin{aligned}
d'_k &= -(k - 1) \cdot \frac{1}{(k - 1)!} \\
&= -\frac{1}{(k - 2)!}
\end{aligned}
$$
입니다. 처음 몇 개는 $d'_2 = -1$, $d'_3 = -1$, $d'_4 = -1/2$입니다. 위의 $g'(z) = -z^{-2}\sum_{n=0}^{\infty} z^{-n}/n!$을 항마다 곱한 것과 같습니다. $d'_1 = 0$이므로 [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (3)에 의해 모든 양의 실수 $r$에서 $\int_{\gamma_{0,r}} g' = 0$입니다.
:::

:::counterexample[1/z² 에는 원시함수가 있고 1/z + 1/z² 에는 없다]
$U = \operatorname{ann}(0; 0, 1)$로 두고 $z \in U$에서 $f_1(z) = z^{-2}$, $f_2(z) = z^{-1} + z^{-2}$로 정합니다. 두 함수는 [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (ii)와 (1)에 의해 정칙함수입니다. 유한 개의 항만 있는 로랑 급수는 [[complex-series|복소 급수]]의 (4)에 의해 $U$의 모든 점에서 그 항들의 합으로 수렴하므로, [[laurent-expansion|로랑 전개]]의 (2)의 둘째 문장에 의해 $f_1$의 $U$ 위의 계수는 $d_2 = 1$이고 나머지가 모두 $0$이며, $f_2$의 계수는 $d_1 = d_2 = 1$이고 나머지가 모두 $0$입니다.

$f_1$은 $d_1 = 0$이므로 (5)에 의해 원시함수를 갖습니다. (5)의 계수는 $k = 1$에서 $k^{-1} = 1$이므로 $D_1 = -d_2 = -1$이고, 나머지가 모두 $0$이므로 원시함수는 $z$에서의 값이 $-z^{-1}$인 함수입니다. $f_2$는 $d_1 = 1 \ne 0$이므로 (5)에 의해 $U$ 위에서 복소 원시함수를 갖지 않습니다. 음의 거듭제곱의 항이 있는지가 아니라 $(z - a)^{-1}$의 계수가 원시함수를 막습니다.
:::

## 확인 질문

:::check[ann(0; 1, 2) 위에서 로랑 계수가 d₂ = 3 이고 나머지가 모두 0 인 f 의 도함수의 로랑 계수는 무엇인가?]
(1)에 의해 모든 $c_k$가 $0$이므로 $c'_k = 0$이고 $d'_1 = 0$입니다. $k \ge 2$에서 $d'_k = -(k - 1)d_{k-1}$이 $0$이 아닌 것은 $k - 1 = 2$일 때뿐이고 $d'_3 = -2 \cdot 3 = -6$입니다. (2)에 의해 $f'(w) = -6\,w^{-3}$입니다. $f(w) = 3w^{-2}$를 [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (ii)로 미분한 것과 같습니다.
:::

:::check[(5)의 원시함수 F 말고 U 위의 f 의 다른 복소 원시함수 H 의 로랑 계수는 F 의 것과 어떻게 다른가?]
[[annulus|원환 영역]]의 (2)에 의해 $U$는 영역이므로 [[primitive-and-path-integral|원시함수와 경로 적분]]의 (5)의 (ii)에 의해 어떤 복소수 $C$에서 $H = F + C$입니다. 계수가 $C_0$ 대신 $C$이고 나머지는 $F$의 것과 같은 로랑 급수는 [[laurent-series|로랑 급수]]의 (3)에 의해 $U$ 위에서 $H$로 수렴하므로, [[laurent-expansion|로랑 전개]]의 (2)의 둘째 문장에 의해 $H$의 계수는 $c_0$ 자리만 $C$이고 나머지는 $F$와 같습니다.
:::
