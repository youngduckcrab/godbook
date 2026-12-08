---
title: 구멍 뚫린 원판 위의 로랑 전개
title_en: Laurent Expansion on a Punctured Disc
aliases: [중심을 뺀 원판 위의 로랑 전개, 한 점에서의 로랑 전개, 한 점에서의 로랑 계수, Laurent expansion at a point, Laurent series on a punctured disc]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "열린집합에서 한 점을 뺀 곳의 정칙함수에 대해, 그 점을 중심으로 열린집합 안에 드는 원판에서 중심을 뺀 원환 영역의 로랑 계수가 원판의 반지름에 따르지 않음을 보이고 이것을 그 점에서의 로랑 계수라 한다. 로랑 전개가 그 원판에서 중심을 뺀 곳에서 함수로 수렴하고 음의 거듭제곱 부분은 중심을 뺀 평면 전체에서 정칙함수를 정한다는 것, 작은 원 위의 적분이 계수 하나로 정해진다는 것, 거듭제곱을 곱하면 계수의 첨자가 옮겨진다는 것, 열린집합 전체의 정칙함수로 채워지면 음의 거듭제곱의 계수가 모두 0 이라는 것, 유일성과 선형성을 함께 진술한다."
requires: [complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, power-of-a-real-number, adding-or-removing-an-element, open-set-in-metric-space, open-sets-of-a-metric-space, complex-plane-as-metric-space, annulus, complex-derivative, complex-derivative-rules, primitive-and-path-integral, path-in-the-complex-plane, path-integral, definition-of-pi, complex-series, absolute-convergence-of-complex-series, complex-power-series, uniform-convergence-and-complex-valued-integrals, laurent-series, convergence-of-laurent-series, laurent-expansion, holomorphic-functions-have-power-series]
proof: full
sources:
  - ref: beck-first-course-complex-analysis
    loc: "Laurent Series 절, Corollary laurentunique, source/sec_LaurentSeries.ptx:317–327, 그 뒤의 이름 없는 Corollary, 328–340, Corollary cor_firstresidue, 349–366; 8장 연습문제 ex_8_7, source/exercises-chap8.ptx:340–351"
    checked: original
    note: "출처의 이름 없는 Corollary(328–340줄)는 G 가 영역이고 z₀ ∈ G 이며 f 가 G ∖ {z₀} 에서 정칙이면 f 는 z₀ 를 중심으로 하고 0 < |z − z₀| < R 에서 수렴하는 로랑 급수로 전개되며, R 은 적어도 z₀ 에서 ∂G 까지의 거리라고 진술한다. 이 항목은 G 를 열린집합으로 두고 B(a, R) ⊆ G 인 R 마다 (2)를 진술한다. 출처는 Corollary laurentunique(317–327줄)와 이 Corollary 를 'two samples'(314–316줄)로 들고 증명을 적지 않는다. (6)이 유일성을 이 꼴로 옮긴 것이다. 출처 Corollary cor_firstresidue(349–366줄)는 R₁ < |z − z₀| < R₂ 에서 정칙인 f 와, 그 안에 있고 z₀ 를 안에 두는 단순 닫힌 조각마다 매끄러운 경로 γ 에서 ∫_γ f = 2πi c₋₁ 이라고 진술하고, 그 앞 문단(341–348줄)에서 이것이 holomorphiclaurent 의 k = −1 인 경우라고 적는다. 이 항목의 (3)은 경로를 원 γ_{a,r} 로 좁힌 것이다. 출처의 c₋₁ 을 이 사이트는 d₁ 로 쓴다."
  - ref: lebl-guide-complex-analysis
    loc: "4.4절 Laurent series, Definition 4.4.1 뒤의 문단 (p.104), Theorem 4.4.2 의 증명 뒤 1/(1 − z) 의 전개 (p.107), 연습문제 4.4.2 와 4.4.3 (p.108); 3.2절 Starter versions of Cauchy, Theorem 3.2.15 (p.69); 5.2.2 소절 Singularities and the Laurent series, Proposition 5.2.5 뒤의 문단 (p.127); 5.3절 Residue theorem, Definition 5.3.1 과 그 뒤 (p.131)"
    checked: original
    note: "출처는 Definition 4.4.1 뒤(p.104)에서 r₁ = 0 인 경우 ann(p; 0, r) = Δ_r(p) ∖ {p} 를 구멍 뚫린 원판(punctured disc)이라 부른다. 이 사이트의 원환 영역 (3)과 같은 사실이다. 이 항목의 로랑 계수는 출처 Theorem 4.4.2 를 이 원환 영역에 쓴 것이다. 출처는 5.2.2 소절의 Proposition 5.2.5 뒤 문단(p.127)에서 구멍 뚫린 원판 위의 로랑 급수가 하나뿐이므로 특이점이 제거가능하면 채운 함수의 멱급수가 로랑 급수와 같아야 한다고 적는다. (5)와 (6)이 그것이다. 연습문제 4.4.2(p.108)는 원판 위의 정칙함수를 원환 영역에서 전개하면 음의 계수가 모두 0 이고 나머지가 멱급수의 계수라는 것을 보이게 하고, (5)가 이것을 구멍 뚫린 원판에 쓴 꼴이다. 연습문제 4.4.3(p.108)은 원환 영역 위의 두 정칙함수의 일차결합의 로랑 계수가 계수의 일차결합이라는 것을 보이게 한다. (7)이 그것을 구멍 뚫린 원판에서 진술한 것이다. 출처 Definition 5.3.1(p.131)은 유수를 구멍 뚫린 원판 Δ_r(p) ∖ {p} 의 로랑 급수의 c₋₁ 로 정의하고, 바로 뒤에서 충분히 작은 s > 0 에서 그것이 (2πi)⁻¹∫_{∂Δ_s(p)} f 라고 적는다. (3)이 이 계산을 0 < r < R 인 모든 r 에서 진술한 것이다. 예시 '1/z + 1/z² 에 z² 를 곱하면'은 유한 개의 항만 있는 로랑 급수를 읽는다는 점에서 Beck 8장 연습문제 ex_8_7(source/exercises-chap8.ptx:340–351, (z − 2)/(z + 1) 의 z = −1 에서의 로랑 급수)과 같은 발상이다. 반례 '0 에서의 로랑 전개가 정의역의 점 2 에서 발산하는 예'의 함수 1/(z − 1) 은 Theorem 4.4.2 의 증명 뒤(p.107)에서 출처가 ann(0; 1, ∞) 에서 전개하는 1/(1 − z) 의 −1 배이다. 확인 질문 'G 위의 정칙함수 F 를 G − {a} 로 제한한 f 에 (z − a)⁻¹ 을 곱해 반지름 r 인 원 위에서 적분하면 무엇인가? (B(a, R) ⊆ G, 0 < r < R)'의 답 2πi F(a) 는 출처 Theorem 3.2.15(원판의 코시 적분 공식, p.69)를 원의 중심에서 쓴 것과 같은 결론이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱(음의 정수 지수는 $0$이 아닌 복소수에만)은 [[power-of-a-complex-number]]의 것이다. $\mathbb{C}$의 거리와 위상, 열린 공 $B(a, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 원환 영역 $\operatorname{ann}(a; R_1, R_2)$는 [[annulus|원환 영역]], 정칙함수는 [[complex-derivative|복소 미분]], 함수의 제한 $f|_A$는 [[adding-or-removing-an-element]]의 것이다. 원 경로 $\gamma_{a,r}$와 그 상은 [[path-in-the-complex-plane|경로]], "상 위에서 연속"과 경로 적분은 [[path-integral|경로 적분]], $\pi$는 [[definition-of-pi|원주율]]의 것이다. 로랑 급수, 그 멱급수 부분과 음의 거듭제곱 부분, 짝 멱급수, 수렴과 합, "$E$ 위에서 $f$로 수렴한다"는 [[laurent-series|로랑 급수]]의 것이고, 로랑 계수와 로랑 전개는 [[laurent-expansion|로랑 전개]]의 것이다. 모든 복소수에서 수렴하는 복소 멱급수는 [[complex-power-series|복소 멱급수]], 함수항 급수의 고른 수렴은 [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 것이다. 실수의 거듭제곱은 [[power-of-a-real-number]]의 것이고 음의 지수는 쓰지 않는다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합, $a \in G$이고, $f : G - \{a\} \to \mathbb{C}$는 정칙함수이다. $G$가 열린집합이므로 $B(a, R) \subseteq G$인 양의 실수 $R$이 있다. 그런 $R$마다 $U_R = B(a, R) - \{a\}$로 둔다(이 항목 안의 이름). [[annulus|원환 영역]]의 (3)에 의해 $U_R = \operatorname{ann}(a; 0, R)$이고, $U_R \subseteq G - \{a\}$이며 $f|_{U_R}$는 정칙함수이다(아래 증명).

**한 점에서의 로랑 계수.** $B(a, R) \subseteq G$인 양의 실수 $R$에 대하여 $f|_{U_R}$의 $U_R$ 위의 로랑 계수를 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$이라 하자. 아래 (1)에 의해 이 수들은 $R$에 따르지 않는다. 이것들을 $f$의 **$a$에서의 로랑 계수**라 하고, 중심이 $a$이고 계수가 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$인 로랑 급수를 $f$의 **$a$에서의 로랑 전개**라 한다.

1. (계수 공식) $B(a, R) \subseteq G$이고 $0 < r < R$이라 하자. 모든 정수 $m$에서 $z$에서의 값이 $f(z)(z - a)^m$인 함수 $G - \{a\} \to \mathbb{C}$는 정칙함수이고 $\gamma_{a,r}$의 상 위에서 연속이며,
   $$
   \begin{aligned}
   c_k &= \frac{1}{2\pi i} \int_{\gamma_{a,r}} f(z) \\
   &\qquad \cdot (z - a)^{-k-1}\,dz \\
   &\qquad (k \ge 0), \\
   d_k &= \frac{1}{2\pi i} \int_{\gamma_{a,r}} f(z) \\
   &\qquad \cdot (z - a)^{k-1}\,dz \\
   &\qquad (k \ge 1)
   \end{aligned}
   $$
   이다. 따라서 $f|_{U_R}$의 $U_R$ 위의 로랑 계수는 $B(a, R) \subseteq G$인 양의 실수 $R$을 어떻게 잡아도 같다. 또 $G'$이 $a \in G' \subseteq G$인 열린집합이면, $f|_{G' - \{a\}}$의 $a$에서의 로랑 계수는 $f$의 $a$에서의 로랑 계수와 같다.
2. (**로랑 전개**) $B(a, R) \subseteq G$이면 $f$의 $a$에서의 로랑 전개는 $U_R$ 위에서 $f$로 수렴한다. 그 멱급수 부분은 $B(a, R)$의 모든 점에서 절대수렴한다. 음의 거듭제곱 부분은 $\mathbb{C} - \{a\}$의 모든 점에서 절대수렴하고, 짝 멱급수는 모든 복소수에서 수렴하는 복소 멱급수이며, 모든 양의 실수 $\rho$에서 실수 항 $|d_k|\,(\rho^{-1})^k$($k \ge 1$)의 급수가 수렴한다. $z$에서의 값이 음의 거듭제곱 부분의 합인 함수 $h : \mathbb{C} - \{a\} \to \mathbb{C}$는 정칙함수이고, 모든 양의 실수 $\rho$에서 $k$번째 항이 "$z$에서의 값이 $d_k (z - a)^{-k}$인 함수"인 함수의 열의 함수항 급수는 $\{z \in \mathbb{C} : \rho \le |z - a|\}$ 위에서 $h$로 고르게 수렴한다.
3. (원 위의 적분) $B(a, R) \subseteq G$이고 $0 < r < R$이면 $\int_{\gamma_{a,r}} f = 2\pi i\, d_1$이다.
4. (거듭제곱을 곱한 함수의 계수) 정수 $m$에 대하여 $z$에서의 값이 $(z - a)^m f(z)$인 함수 $G - \{a\} \to \mathbb{C}$는 (1)에 의해 정칙함수이다. 그 $a$에서의 로랑 계수를 $(c'_k)_{k \ge 0}$, $(d'_k)_{k \ge 1}$이라 하자(이 번호 안의 이름).
   - (i) $m \ge 0$이면 $k \ge m$에서 $c'_k = c_{k-m}$, $0 \le k < m$에서 $c'_k = d_{m-k}$이고, 모든 자연수 $k$에서 $d'_k = d_{k+m}$이다.
   - (ii) $n$이 자연수이고 $m = -n$이면 $0$ 이상인 모든 정수 $k$에서 $c'_k = c_{k+n}$이고, $1 \le k \le n$에서 $d'_k = c_{n-k}$, $k > n$에서 $d'_k = d_{k-n}$이다.
5. (열린집합 전체의 정칙함수로 채워지는 경우) $F : G \to \mathbb{C}$가 정칙함수이고 $G - \{a\}$의 모든 점 $z$에서 $F(z) = f(z)$이면, 모든 자연수 $k$에서 $d_k = 0$이다. 또 $0$ 이상인 모든 정수 $k$에서 $c_k$는 [[holomorphic-functions-have-power-series|정칙함수의 멱급수 전개]]의 (1)을 $F$, $G$, $a$와 $B(a, R) \subseteq G$인 양의 실수 $R$로 쓴 계수 $c_k$와 같고, $c_0 = F(a)$이다.
6. (**유일성**) $B(a, R) \subseteq G$이고 중심이 $a$인 로랑 급수가 $U_R$ 위에서 $f$로 수렴하면, 그 계수는 $f$의 $a$에서의 로랑 계수이다.
7. (선형성) $g : G - \{a\} \to \mathbb{C}$도 정칙함수이고 그 $a$에서의 로랑 계수가 $(c'_k)_{k \ge 0}$, $(d'_k)_{k \ge 1}$이며(이 번호 안의 이름) $\lambda$가 복소수이면, $z$에서의 값이 $\lambda f(z) + g(z)$인 함수 $G - \{a\} \to \mathbb{C}$는 정칙함수이고 그 $a$에서의 로랑 계수는 $(\lambda c_k + c'_k)_{k \ge 0}$, $(\lambda d_k + d'_k)_{k \ge 1}$이다.
:::

:::english
Let $G$ be an open subset of $\mathbb{C}$, $a \in G$, and $f : G - \{a\} \to \mathbb{C}$ holomorphic. Since $G$ is open there is a real $R > 0$ with $B(a, R) \subseteq G$; for each such $R$ put $U_R = B(a, R) - \{a\} = \operatorname{ann}(a; 0, R)$. Then $U_R \subseteq G - \{a\}$ and $f|_{U_R}$ is holomorphic.

**Laurent coefficients at a point.** For real $R > 0$ with $B(a, R) \subseteq G$, let $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$ be the Laurent coefficients of $f|_{U_R}$ on $U_R$. By (1) they do not depend on $R$. They are the **Laurent coefficients of $f$ at $a$**, and the Laurent series with center $a$ and these coefficients is the **Laurent expansion of $f$ at $a$**.

1. (Coefficient formula) Let $B(a, R) \subseteq G$ and $0 < r < R$. For every integer $m$ the function on $G - \{a\}$ with value $f(z)(z - a)^m$ at $z$ is holomorphic and continuous on the image of $\gamma_{a,r}$, and $c_k = \frac{1}{2\pi i}\int_{\gamma_{a,r}} f(z)(z - a)^{-k-1}\,dz$ ($k \ge 0$), $d_k = \frac{1}{2\pi i}\int_{\gamma_{a,r}} f(z)(z - a)^{k-1}\,dz$ ($k \ge 1$). Hence the Laurent coefficients of $f|_{U_R}$ on $U_R$ are the same for every admissible $R$. If $G'$ is open with $a \in G' \subseteq G$, then $f|_{G' - \{a\}}$ has the same Laurent coefficients at $a$ as $f$.
2. (**Laurent expansion**) If $B(a, R) \subseteq G$, the Laurent expansion of $f$ at $a$ converges to $f$ on $U_R$. Its power series part converges absolutely at every point of $B(a, R)$. Its negative power part converges absolutely at every point of $\mathbb{C} - \{a\}$, its companion power series converges at every complex number, and for every real $\rho > 0$ the series of the real terms $|d_k|\,(\rho^{-1})^k$ ($k \ge 1$) converges. The function $h : \mathbb{C} - \{a\} \to \mathbb{C}$ whose value at $z$ is the sum of the negative power part is holomorphic, and for every real $\rho > 0$ the series of functions whose $k$-th term has value $d_k (z - a)^{-k}$ at $z$ converges uniformly to $h$ on $\{z \in \mathbb{C} : \rho \le |z - a|\}$.
3. (Integral over a circle) If $B(a, R) \subseteq G$ and $0 < r < R$, then $\int_{\gamma_{a,r}} f = 2\pi i\, d_1$.
4. (Coefficients after multiplying by a power) For an integer $m$ the function on $G - \{a\}$ with value $(z - a)^m f(z)$ is holomorphic by (1). Let $(c'_k)_{k \ge 0}$, $(d'_k)_{k \ge 1}$ be its Laurent coefficients at $a$.
   - (i) If $m \ge 0$, then $c'_k = c_{k-m}$ for $k \ge m$, $c'_k = d_{m-k}$ for $0 \le k < m$, and $d'_k = d_{k+m}$ for all $k \ge 1$.
   - (ii) If $n$ is a positive integer and $m = -n$, then $c'_k = c_{k+n}$ for all $k \ge 0$, $d'_k = c_{n-k}$ for $1 \le k \le n$, and $d'_k = d_{k-n}$ for $k > n$.
5. (Extension to a holomorphic function on the open set) If $F : G \to \mathbb{C}$ is holomorphic and $F = f$ on $G - \{a\}$, then $d_k = 0$ for all $k \ge 1$; moreover, for $k \ge 0$, $c_k$ is the coefficient $c_k$ of (1) of the entry on power series expansions of holomorphic functions applied to $F$, $G$, $a$ and a real $R > 0$ with $B(a, R) \subseteq G$, and $c_0 = F(a)$.
6. (**Uniqueness**) If $B(a, R) \subseteq G$ and a Laurent series with center $a$ converges to $f$ on $U_R$, then its coefficients are the Laurent coefficients of $f$ at $a$.
7. (Linearity) If $g : G - \{a\} \to \mathbb{C}$ is also holomorphic with Laurent coefficients $(c'_k)_{k \ge 0}$, $(d'_k)_{k \ge 1}$ at $a$ and $\lambda$ is a complex number, then the function on $G - \{a\}$ with value $\lambda f(z) + g(z)$ is holomorphic and its Laurent coefficients at $a$ are $(\lambda c_k + c'_k)_{k \ge 0}$, $(\lambda d_k + d'_k)_{k \ge 1}$.
:::

## 직관

[[laurent-expansion|로랑 전개]]는 원환 영역 하나를 정해 놓고 그 위의 정칙함수를 다뤘습니다. 한 점 $a$에서만 정의되지 않는 함수에서는 원환 영역을 하나로 고를 까닭이 없습니다. $a$ 둘레에 $G$ 안에 드는 원판은 여럿이고, 그 가운데 어느 것에서 중심을 빼도 원환 영역 $\operatorname{ann}(a; 0, R)$이 됩니다. 이 항목의 요점은 그 어느 것을 골라도 계수가 같다는 것입니다. 계수 공식의 원을 둘 다에 드는 작은 반지름으로 잡으면 같은 적분이 되기 때문입니다. 그래서 계수는 함수 $f$와 점 $a$만으로 정해지고, 그것도 $a$ 가까이의 값만으로 정해집니다(1).

안쪽 반지름이 $0$이므로 음의 거듭제곱 부분은 $a$를 뺀 평면 전체에서 수렴합니다(2). 멱급수 부분이 수렴하는 곳은 일반적으로 $G$ 안의 원판에서 그칩니다. 아래 반례가 그런 경우입니다.

(4)는 계수를 원 위의 적분으로 읽으면 곧바로 나옵니다. $(z - a)^m$을 곱하면 적분 안의 지수가 $m$만큼 옮겨지므로 계수의 첨자도 옮겨집니다. 다만 이 사이트는 계수를 $c$와 $d$ 두 수열로 쓰므로, 옮긴 첨자가 $0$을 넘어가는지에 따라 $c$에서 $d$로, 또는 $d$에서 $c$로 건너갑니다.

## 증명

:::idea
$f$를 $U_R = \operatorname{ann}(a; 0, R)$로 제한해 [[laurent-expansion|로랑 전개]]를 쓴다. 계수가 $R$에 따르지 않는 것과 첨자를 옮기는 것은 모두 계수를 원 위의 적분으로 쓴 식에서 읽는다.
:::

:::hint
두 반지름 $R$, $R'$이 있으면 $r$을 둘 다보다 작게 잡는다. 그 원 위에서는 두 제한이 $f$와 같은 값을 가진다.
:::

:::hint
$(z - a)^m (z - a)^{-k-1} = (z - a)^{m-k-1}$이다. 지수 $m - k - 1$을 $-j - 1$($j \ge 0$) 꼴이나 $j - 1$($j \ge 1$) 꼴로 쓰면 어느 계수인지 정해진다.
:::

:::proof
**준비.** 정수 $j$마다 $z$에서의 값이 $(z - a)^j$인 함수를 생각한다. [[primitive-and-path-integral|원시함수와 경로 적분]]의 (4)의 (i)에 의해 이 함수는 $j \ge 0$이면 $\mathbb{C}$ 위에서, $j < 0$이면 $\mathbb{C} - \{a\}$ 위에서 정칙함수이고, 같은 번호에 의해 $\mathbb{C} - \{a\}$는 열린집합이다. [[open-sets-of-a-metric-space]]의 (3)에 의해 $G - \{a\} = G \cap (\mathbb{C} - \{a\})$는 열린집합이고, [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 그 함수를 $G - \{a\}$로 제한한 $p_j$는 정칙함수이다. [[complex-derivative-rules|복소 미분의 법칙]]의 (2)에 의해 $z$에서의 값이 $f(z)(z - a)^j$인 함수 $F_j = f p_j : G - \{a\} \to \mathbb{C}$는 정칙함수이다. 체 $\mathbb{C}$의 곱셈은 교환법칙을 만족하므로([[complex-field]]) $z$에서의 값이 $(z - a)^j f(z)$인 함수도 $F_j$이다.

$B(a, R) \subseteq G$인 양의 실수 $R$에 대하여 $U_R = \operatorname{ann}(a; 0, R)$은 [[annulus|원환 영역]]의 (2)에 의해 열린집합이고, $U_R \subseteq B(a, R) \subseteq G$이며 $a \notin U_R$이므로 $U_R \subseteq G - \{a\}$이다. [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $f|_{U_R}$는 정칙함수이다. $0 < r < R$이면 [[annulus|원환 영역]]의 (4)에 의해 $\gamma_{a,r}$의 상 $K$는 $U_R$의 부분집합이다. 정칙함수는 연속이므로([[complex-derivative|복소 미분]]의 (3)) $F_j$는 $K$ 위에서 연속이다([[path-integral|경로 적분]]의 정의 뒤 문장).

**(1).** 위 준비가 첫 문장이다. [[laurent-expansion|로랑 전개]]의 로랑 계수의 정의를 $f|_{U_R}$, $R_1 = 0$, $R_2 = R$, 반지름 $r$로 쓰면, $f|_{U_R}$의 $U_R$ 위의 계수 $c_k$는 $z$에서의 값이 $f|_{U_R}(z)(z - a)^{-k-1}$인 함수 $U_R \to \mathbb{C}$를 $\gamma_{a,r}$를 따라 적분한 값의 $(2\pi i)^{-1}$배이다. 이 함수는 $K$의 모든 점에서 $F_{-k-1}$과 같은 값을 가지므로 [[path-integral|경로 적분]]의 (1)에 의해 그 적분은 $\int_{\gamma_{a,r}} F_{-k-1}$과 같다. 이것이 $c_k$의 식이다. $d_k$도 $F_{k-1}$로 같다.

$B(a, R) \subseteq G$이고 $B(a, R') \subseteq G$이면 $r$을 $R$과 $R'$의 작은 쪽의 절반으로 잡는다. $0 < r < R$이고 $0 < r < R'$이므로, 방금 보인 식에 의해 $f|_{U_R}$의 계수와 $f|_{U_{R'}}$의 계수는 모두 같은 적분 $(2\pi i)^{-1}\int_{\gamma_{a,r}} F_{-k-1}$, $(2\pi i)^{-1}\int_{\gamma_{a,r}} F_{k-1}$이다.

$G'$이 $a \in G' \subseteq G$인 열린집합이면 $B(a, R) \subseteq G'$인 양의 실수 $R$이 있고([[open-set-in-metric-space]]의 정의), 그 $R$에서 $B(a, R) \subseteq G$이다. $f|_{G' - \{a\}}$를 $U_R$로 제한한 함수와 $f|_{U_R}$는 같은 함수이므로, 정의에 의해 두 함수의 $a$에서의 로랑 계수는 같은 $U_R$ 위의 로랑 계수이다.

**(2).** [[laurent-expansion|로랑 전개]]의 (2)를 $f|_{U_R}$, $R_1 = 0$, $R_2 = R$로 쓴다. 이때 그 항목의 $V$는 $\{z : 0 < |z - a|\}$이고 [[annulus|원환 영역]]의 (7)의 (iii)에 의해 $\mathbb{C} - \{a\}$이다. 그래서 $f$의 $a$에서의 로랑 전개는 $U_R$ 위에서 $f|_{U_R}$로, 곧 $U_R$의 모든 점 $z$에서 $f(z)$로 수렴하고, 멱급수 부분은 $B(a, R)$의 모든 점에서, 음의 거듭제곱 부분은 $\mathbb{C} - \{a\}$의 모든 점에서 절대수렴하며, $0 < \rho$인 모든 실수 $\rho$에서 실수 항 $|d_k|\,(\rho^{-1})^k$의 급수가 수렴한다.

이 로랑 급수는 $U_R$의 모든 점에서 수렴하므로 [[convergence-of-laurent-series|로랑 급수의 수렴]]을 $R_1 = 0$, $R_2 = R$로 쓸 수 있다. 그 항목의 (1)의 (ii)의 마지막 문장에 의해 짝 멱급수는 모든 복소수에서 수렴하는 복소 멱급수이다. 그 항목의 (3)에 의해 음의 거듭제곱 부분의 합인 함수 $h : \mathbb{C} - \{a\} \to \mathbb{C}$는 정칙함수이고, 그 항목의 (2)의 (iv)를 $s = \rho$로 쓰면($R_1 = 0 < \rho$) 고른 수렴이 나온다.

**(3).** (1)에서 $k = 1$이면 $d_1 = (2\pi i)^{-1}\int_{\gamma_{a,r}} F_0$이다. [[power-of-a-complex-number]]의 (1)에 의해 $(z - a)^0 = 1$이므로 $F_0 = f$이고, 양변에 $2\pi i$를 곱하면 된다.

**(4).** 준비에서 본 것처럼 $(z - a)^m f(z)$의 함수는 $F_m$이다. $B(a, R) \subseteq G$이고 $0 < r < R$이라 하자. (1)을 $F_m$에 쓰면(정칙인 $F_m$은 $f$의 자리에 들어갈 수 있다)
$$
\begin{aligned}
c'_k &= \frac{1}{2\pi i} \int_{\gamma_{a,r}} F_m(z) \\
&\qquad \cdot (z - a)^{-k-1}\,dz, \\
d'_k &= \frac{1}{2\pi i} \int_{\gamma_{a,r}} F_m(z) \\
&\qquad \cdot (z - a)^{k-1}\,dz
\end{aligned}
$$
이다. $z \ne a$에서 $F_m(z)(z - a)^{-k-1} = f(z)(z - a)^{m-k-1}$이고 $F_m(z)(z - a)^{k-1} = f(z)(z - a)^{m+k-1}$이므로([[power-of-a-complex-number]]의 (3)의 (ii)), [[path-integral|경로 적분]]의 (1)에 의해 $c'_k = (2\pi i)^{-1}\int_{\gamma_{a,r}} F_{m-k-1}$, $d'_k = (2\pi i)^{-1}\int_{\gamma_{a,r}} F_{m+k-1}$이다. (1)에 의해 $j \ge 0$이면 $(2\pi i)^{-1}\int_{\gamma_{a,r}} F_{-j-1} = c_j$이고, $j \ge 1$이면 $(2\pi i)^{-1}\int_{\gamma_{a,r}} F_{j-1} = d_j$이다.

(i) $m \ge 0$이라 하자. $k \ge m$이면 $m - k - 1 = -(k - m) - 1$이고 $k - m \ge 0$이므로 $c'_k = c_{k-m}$이다. $0 \le k < m$이면 $m - k - 1 = (m - k) - 1$이고 $m - k \ge 1$이므로 $c'_k = d_{m-k}$이다. 자연수 $k$에서 $m + k - 1 = (k + m) - 1$이고 $k + m \ge 1$이므로 $d'_k = d_{k+m}$이다.

(ii) $m = -n$이라 하자. $k \ge 0$이면 $m - k - 1 = -(k + n) - 1$이고 $k + n \ge 0$이므로 $c'_k = c_{k+n}$이다. 자연수 $k$에서 $m + k - 1 = k - n - 1$이다. $k > n$이면 이것은 $(k - n) - 1$이고 $k - n \ge 1$이므로 $d'_k = d_{k-n}$이다. $1 \le k \le n$이면 이것은 $-(n - k) - 1$이고 $n - k \ge 0$이므로 $d'_k = c_{n-k}$이다.

**(5).** $B(a, R) \subseteq G$인 $R$을 잡는다. [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $F|_{B(a,R)} : B(a, R) \to \mathbb{C}$는 정칙함수이고, $U_R$의 모든 점에서 $f|_{U_R}$와 같은 값을 가진다. [[laurent-expansion|로랑 전개]]의 (4)를 $f|_{U_R}$와 $F|_{B(a,R)}$에 쓰면 모든 자연수 $k$에서 $d_k = 0$이고, $c_k$는 [[holomorphic-functions-have-power-series|정칙함수의 멱급수 전개]]의 (1)을 $F|_{B(a,R)}$, $B(a, R)$, $R$로 쓴 계수이다. 그 계수는 $0 < r < R$에서 $z$에서의 값이 $F|_{B(a,R)}(z)/(z - a)^{k+1}$인 함수의 $\gamma_{a,r}$ 위의 적분의 $(2\pi i)^{-1}$배이고, 이 함수는 $\gamma_{a,r}$의 상의 모든 점에서 $F(z)/(z - a)^{k+1}$의 함수와 같은 값을 가지므로 [[path-integral|경로 적분]]의 (1)에 의해 같은 적분이다. 따라서 $c_k$는 그 항목의 (1)을 $F$, $G$, $a$, $R$로 쓴 계수 $c_k$와 같다. 그 항목의 (1)에 의해 이 계수는 $B(a, R) \subseteq G$인 $R$을 어떻게 잡아도 같다.

그 항목의 (2)를 $z = a$에서 쓰면 $F(a) = \sum_{k=0}^{\infty} c_k (a - a)^k$이다. [[power-of-a-complex-number]]의 (1)과 (3)의 (i)에 의해 $0^0 = 1$이고 $k \ge 1$이면 $0^k = 0$이므로, [[complex-series|복소 급수]]의 (4)를 $K = 0$으로 쓰면 이 합은 $c_0$에 부분합이 모두 $0$인 급수의 합 $0$을 더한 것, 곧 $c_0$이다.

**(6).** 그 로랑 급수는 $U_R$ 위에서 $f|_{U_R}$로 수렴하므로, [[laurent-expansion|로랑 전개]]의 (2)의 둘째 문장에 의해 그 계수는 $f|_{U_R}$의 $U_R$ 위의 로랑 계수, 곧 $f$의 $a$에서의 로랑 계수이다.

**(7).** [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 $\lambda f + g$는 정칙함수이다. $B(a, R) \subseteq G$, $0 < r < R$로 두고 (1)을 $\lambda f + g$에 쓴다. $z \ne a$에서 $(\lambda f(z) + g(z))(z - a)^j = \lambda f(z)(z - a)^j + g(z)(z - a)^j$이므로, [[path-integral|경로 적분]]의 (1)의 선형성에 의해 $\lambda f + g$의 계수 공식의 적분은 $f$의 것의 $\lambda$배와 $g$의 것의 합이다. 양변에 $(2\pi i)^{-1}$을 곱하면 된다.
:::

## 예시와 반례

:::example[1/z + 1/z² 에 z² 를 곱하면]
$G = \mathbb{C}$, $a = 0$으로 두고 $z \ne 0$에서 $f(z) = z^{-1} + z^{-2}$로 정합니다. [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (ii)와 (1)에 의해 $f : \mathbb{C} - \{0\} \to \mathbb{C}$는 정칙함수입니다. 중심이 $0$이고 모든 $c_k$가 $0$이며 $d_1 = d_2 = 1$, $k \ge 3$에서 $d_k = 0$인 로랑 급수를 봅니다. $z \ne 0$에서 멱급수 부분은 부분합이 모두 $0$이므로 수렴하고 합이 $0$입니다. 음의 거듭제곱 부분의 항은 $z^{-1}$, $z^{-2}$, $0$, $0$, …이므로 [[complex-series|복소 급수]]의 (4)를 $K = 2$로 쓰면 수렴하고 합이 $z^{-1} + z^{-2}$입니다. 그래서 이 로랑 급수는 $\mathbb{C} - \{0\}$ 위에서 $f$로 수렴합니다. 모든 양의 실수 $R$에서 $B(0, R) \subseteq \mathbb{C}$이므로 (6)에 의해 이것이 $f$의 $0$에서의 로랑 계수이고, (3)에 의해 모든 양의 실수 $r$에서 $\int_{\gamma_{0,r}} f = 2\pi i$입니다.

(4)의 (i)을 $m = 2$로 쓰면 $z^2 f(z)$의 함수의 계수는 $c'_0 = d_2 = 1$, $c'_1 = d_1 = 1$, $k \ge 2$에서 $c'_k = c_{k-2} = 0$, 모든 자연수 $k$에서 $d'_k = d_{k+2} = 0$입니다. 실제로 [[power-of-a-complex-number]]의 (3)의 (ii)에 의해 $z \ne 0$에서 $z^2 f(z) = z + 1$이고, $z$에서의 값이 $1 + z$인 정함수를 $F$로 두면 (5)에 의해 $c'_0 = F(0) = 1$이어서 맞습니다.
:::

:::counterexample[0 에서의 로랑 전개가 정의역의 점 2 에서 발산하는 예]
$G = \mathbb{C} - \{1\}$, $a = 0$으로 둡니다. [[primitive-and-path-integral|원시함수와 경로 적분]]의 (4)의 (i)을 그 번호의 $a$를 $1$로, $k = -1$로 두고 쓰면 $G$는 열린집합이고, $z$에서의 값이 $(z - 1)^{-1}$인 함수 $F : G \to \mathbb{C}$는 정칙함수입니다. $f = F|_{G - \{0\}}$로 둡니다. $|z| < 1$이면 $z \ne 1$이므로 $B(0, 1) \subseteq G$이고, $R > 1$이면 $1 \in B(0, R)$이므로 $B(0, R) \subseteq G$인 것은 정확히 $R \le 1$일 때입니다.

$0 < |z| < 1$이면 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)의 (i)을 $a = -1$로 쓴 등비급수에 의해 $\sum_{k=0}^{\infty} (-1) z^k = -1/(1 - z) = 1/(z - 1)$입니다. 그래서 모든 $c_k$가 $-1$이고 모든 $d_k$가 $0$인 로랑 급수는 [[laurent-series|로랑 급수]]의 (2)에 의해 $U_1$ 위에서 $f$로 수렴하고, (6)에 의해 이것이 $f$의 $0$에서의 로랑 전개입니다. (5)와도 맞습니다. $d_k = 0$이고 $c_0 = F(0) = -1$입니다.

그런데 $2 \in G - \{0\}$이고 $f(2) = 1$인데, $2$에서 멱급수 부분의 항 $(-1) 2^k$은 같은 번호의 (ii)에 의해($|2| \ge 1$, $-1 \ne 0$) $0$으로 수렴하지 않고 그 급수는 발산합니다. 따라서 이 로랑 전개는 정의역의 점 $2$에서 발산합니다. (2)가 보장하는 곳은 $B(0, R) \subseteq G$인 원판에서 중심을 뺀 곳뿐이고, 이 예에서 그런 원판은 $2$를 품지 않습니다.
:::

## 확인 질문

:::check[a 에서의 로랑 계수가 c₀ = 2, d₁ = 3 이고 나머지가 모두 0 인 f 에 대해 (z − a)f(z) 의 a 에서의 로랑 계수는 무엇인가?]
(4)의 (i)을 $m = 1$로 씁니다. $c'_0 = d_1 = 3$, $c'_1 = c_0 = 2$이고 $k \ge 2$에서 $c'_k = c_{k-1} = 0$이며, 모든 자연수 $k$에서 $d'_k = d_{k+1} = 0$입니다. (2)에 의해 $B(a, R) \subseteq G$인 $R$에서 $U_R$의 모든 점 $z$에서 $(z - a)f(z) = 3 + 2(z - a)$입니다.
:::

:::check[G 위의 정칙함수 F 를 G − {a} 로 제한한 f 에 (z − a)⁻¹ 을 곱해 반지름 r 인 원 위에서 적분하면 무엇인가? (B(a, R) ⊆ G, 0 < r < R)]
$z$에서의 값이 $(z - a)^{-1} f(z)$인 함수를 $g$라 하면 (3)에 의해 $\int_{\gamma_{a,r}} g = 2\pi i\, d'_1$이고, $d'_1$은 $g$의 $a$에서의 계수입니다. (4)의 (ii)를 $n = 1$로 쓰면 $d'_1 = c_{1-1} = c_0$이고, (5)에 의해 $c_0 = F(a)$입니다. 그래서 적분은 $2\pi i\, F(a)$입니다.
:::
