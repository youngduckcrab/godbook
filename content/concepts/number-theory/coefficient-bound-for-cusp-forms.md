---
title: 첨점 형식의 계수의 어림
title_en: A Bound for the Coefficients of Cusp Forms
aliases: [헤케의 계수 어림, 첨점 형식의 계수의 크기, Hecke bound, trivial bound for cusp form coefficients]
kind: theorem
field: number-theory
msc: ["11F30", "11F11"]
level: undergrad
proof: full
summary: "무게 2h 인 첨점 형식 f 에서 (Im z)^h|f(z)| 는 SL₂(ℤ) 의 작용으로 바뀌지 않고 상반평면 전체에서 유계이다. 코시 부등식을 쓰면 n번째 계수의 절댓값은 f 에만 달린 상수와 n^h 의 곱 이하이다. 특히 |τ(n)| ≤ Cn⁶ 이다. 상수항이 0 이 아닌 형식에서는 이런 어림이 성립하지 않는다."
requires: [modular-form, upper-half-plane, moebius-action-on-upper-half-plane, q-expansion, ramanujan-tau-function, exponential-function, definition-of-pi, dimension-of-spaces-of-modular-forms, exponential-power-series, fundamental-domain-of-sl2z, taylor-coefficients-of-complex-power-series, complex-power-series-is-holomorphic, holomorphic-derivatives-and-cauchy-estimates, discriminant-is-a-cusp-form, q-expansion-of-eisenstein-series, divisor-power-sums, square-root-exists, modulus-of-complex-number, factorial-from-zero, archimedean-property]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "5.2절 Analytic Properties of L-Functions, Proposition 5.4 와 그 증명, Remark 5.6, p.36"
    checked: original
    note: "(1)–(3)의 길이 출처의 증명과 같다. 출처는 허수부가 커질 때 g 가 0 으로 간다는 것에서 기본 영역 위에서 유계라는 것이 바로 나온다고 적고 계수를 적분으로 어림한다. 이 항목은 기본 영역의 허수부가 √3/2 이상이라는 것과 q-전개의 어림으로 한 번에 얻고, 계수에는 코시 부등식을 쓴다. y = 1/n 으로 잡는 것과 상수 e^{2π} 은 출처와 같다. Remark 5.6 은 들리뉴의 결과에서 나오는 더 강한 어림을 소개하지만 이 항목은 다루지 않는다."
  - ref: mathlib4-modular-forms
    loc: "CuspFormClass.petersson_bounded_left, Mathlib/NumberTheory/ModularForms/Bounds.lean:195–209; CuspFormClass.exists_bound, Mathlib/NumberTheory/ModularForms/Bounds.lean:219–224; qExpansion_coeff_isBigO_of_norm_isBigO, Mathlib/NumberTheory/ModularForms/Bounds.lean:433–465; ModularFormClass.qExpansion_isBigO, Mathlib/NumberTheory/ModularForms/Bounds.lean:476–487; CuspFormClass.qExpansion_isBigO, Mathlib/NumberTheory/ModularForms/Bounds.lean:494–502"
    checked: original
    note: "494 줄의 정리가 첨점 형식의 계수를 n^{k/2} 의 상수배로 누르는 (3)의 내용이고, 219 줄의 exists_bound 는 (2)에 해당한다. 195 줄은 (2)의 함수의 제곱을 포함하는 곱이 유계라는 것이고, 433 줄의 증명은 허수부를 1/n 으로 잡는다. 476 줄은 첨점 형식이라는 가정이 없는 모듈러 형식의 계수를 nᵏ 의 상수배로 누른다. 출처의 진술은 다른 산술적 부분군까지 다룬다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{M}_k$와 $\mathbf{S}_k$는 [[modular-form|모듈러 형식과 첨점 형식]], 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], $\gamma \cdot z$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]], $q$-전개와 그 계수, $f(\infty)$는 [[q-expansion|주기함수의 q-전개]], $\boldsymbol{\tau}(n)$은 [[ramanujan-tau-function|라마누잔 τ 함수]], 실수의 지수함수는 [[exponential-function|지수함수]], 원주율은 [[definition-of-pi|원주율]]의 것이다. $q$-전개를 갖는 함수 $h$의 $n$번째 계수를 $a_n(h)$로 쓴다.

$l$을 $0$ 이상인 정수라 하고 $k = 2l$이라 하자. $k$가 음수이거나 홀수이면 $\mathbf{M}_k = \{0\}$이므로([[dimension-of-spaces-of-modular-forms|모듈러 형식의 공간의 차원]]의 (1)) 이 경우만 다룬다.

1. (불변) $f \in \mathbf{M}_k$이면 모든 $\gamma \in SL_2(\mathbb{Z})$와 $z \in \mathfrak{H}$에서
   $$
   \begin{aligned}
   &(\operatorname{Im}(\gamma \cdot z))^l\,|f(\gamma \cdot z)| \\
   &\quad = (\operatorname{Im} z)^l\,|f(z)|
   \end{aligned}
   $$
   이다.
2. (유계) $f \in \mathbf{S}_k$이면 $0$ 이상인 실수 $C$가 있어 모든 $z \in \mathfrak{H}$에서
   $$
   (\operatorname{Im} z)^l\,|f(z)| \le C
   $$
   이다.
3. (**계수의 어림**) $f \in \mathbf{S}_k$이고 $C$가 (2)의 부등식을 만족하는 실수이면, 모든 자연수 $n$에서
   $$
   |a_n(f)| \le C\exp(2\pi)\,n^l
   $$
   이다. $C$는 $f$에 따라 정해지고 $n$과는 상관없다.
4. ($\boldsymbol{\tau}$의 어림) 실수 $C$가 있어 모든 자연수 $n$에서 $|\boldsymbol{\tau}(n)| \le Cn^6$이다.
5. (첨점 형식이 아닐 때) $l \ge 2$이고 $f \in \mathbf{M}_k$이며 $f(\infty) \ne 0$이라 하자. 모든 실수 $C$에 대하여 $|a_n(f)| > Cn^l$인 자연수 $n$이 있다.
:::

:::english
$\mathbf{M}_k$ and $\mathbf{S}_k$ are those of the entry on modular forms and cusp forms, the upper half-plane $\mathfrak{H}$ is that of the entry on the upper half-plane, $\gamma \cdot z$ that of the entry on the action of $SL_2(\mathbb{Z})$ on the upper half-plane, the $q$-expansion, its coefficients and $f(\infty)$ are those of the entry on the $q$-expansion of a periodic function, $\boldsymbol{\tau}(n)$ is that of the entry on Ramanujan's $\tau$ function, the real exponential function that of the entry on the exponential function, and $\pi$ that of the entry on the definition of $\pi$. For a function $h$ having a $q$-expansion, $a_n(h)$ denotes its $n$th coefficient.

Let $l$ be an integer with $l \ge 0$ and let $k = 2l$. If $k$ is negative or odd, then $\mathbf{M}_k = \{0\}$ (by (1) of the entry on dimensions of spaces of modular forms), so only this case is treated.

1. (Invariance) If $f \in \mathbf{M}_k$, then for all $\gamma \in SL_2(\mathbb{Z})$ and $z \in \mathfrak{H}$
   $$
   \begin{aligned}
   &(\operatorname{Im}(\gamma \cdot z))^l\,|f(\gamma \cdot z)| \\
   &\quad = (\operatorname{Im} z)^l\,|f(z)|.
   \end{aligned}
   $$
2. (Boundedness) If $f \in \mathbf{S}_k$, then there is a real number $C \ge 0$ such that for every $z \in \mathfrak{H}$
   $$
   (\operatorname{Im} z)^l\,|f(z)| \le C.
   $$
3. (**Bound for the coefficients**) If $f \in \mathbf{S}_k$ and $C$ is a real number satisfying the inequality in (2), then for every natural number $n$
   $$
   |a_n(f)| \le C\exp(2\pi)\,n^l.
   $$
   Here $C$ depends on $f$ but not on $n$.
4. (Bound for $\boldsymbol{\tau}$) There is a real number $C$ such that $|\boldsymbol{\tau}(n)| \le Cn^6$ for every natural number $n$.
5. (Forms that are not cusp forms) Let $l \ge 2$, $f \in \mathbf{M}_k$ and $f(\infty) \ne 0$. For every real number $C$ there is a natural number $n$ with $|a_n(f)| > Cn^l$.
:::

## 직관

모듈러 형식 $f(z)$는 $z$가 실수축에 다가가면 커질 수 있습니다. 얼마나 커지는지는 대칭이 알려 줍니다. $\gamma \cdot z$로 옮기면 $|f|$에는 $|cz + d|^k$이 곱해지고 허수부는 $|cz + d|^2$으로 나누어집니다. 그래서 허수부의 $k/2$제곱을 곱해 두면 두 변화가 상쇄됩니다. 이 곱은 기본 영역에서만 알면 되고, 첨점 형식은 기본 영역의 위쪽에서 매우 빠르게 $0$에 가까워지므로 유계입니다.

이제 $n$번째 계수를 봅니다. 계수는 원 $|q| = r$ 위의 값으로 어림할 수 있습니다. $r$을 $1$에 가깝게 잡을수록 $r^{-n}$은 작아지지만 $f$의 값은 커질 수 있습니다. 허수부가 $1/n$인 곳, 곧 $r = \exp(-2\pi/n)$으로 잡으면 $r^{-n}$이 상수가 되고 $f$의 값은 $n^{k/2}$의 상수배 이하입니다.

## 증명

:::idea
모든 점을 기본 영역으로 옮겨 (2)를 얻는다. (3)은 $q$의 멱급수에 코시 부등식을 쓰되 원의 반지름을 $n$에 맞추어 고른다.
:::

:::hint
$z$가 기본 영역의 점이면 $\operatorname{Im} z \ge \sqrt3/2$이다. 이 범위에서 $|f(z)| \le C_1\exp(-2\pi\operatorname{Im} z)$인 $C_1$이 있다. $y^l\exp(-2\pi y)$는 $l!$ 이하이다.
:::

:::hint
(5): $f - f(\infty)\mathbf{E}_k$는 첨점 형식이다. $\mathbf{E}_k$의 $n$번째 계수의 절댓값은 $n^{k-1}$의 상수배 이상이다.
:::

:::proof
**1의 증명.** $\gamma$의 아랫줄을 $(c, d)$라 하자. 상반평면 위의 SL₂(ℤ) 의 작용의 (2)와 모듈러 형식과 첨점 형식의 (1)에 의해 $\operatorname{Im}(\gamma \cdot z) = \operatorname{Im} z/|cz + d|^2$이고 $|f(\gamma \cdot z)| = |cz + d|^{2l}|f(z)|$이다. 곱하면 $|cz + d|^{2l}$이 약분된다.

**2의 증명.** 주기함수의 q-전개의 (6)의 (ii)를 양의 실수 $\sqrt3/2$에 쓰고 $f(\infty) = 0$을 넣으면, 실수 $C_1$이 있어 $\operatorname{Im} w \ge \sqrt3/2$인 모든 $w$에서 $|f(w)| \le C_1\exp(-2\pi\operatorname{Im} w)$이다. 왼쪽이 $0$ 이상이므로 $C_1 \ge 0$이다. $y > 0$이면 $2\pi \ge 1$이므로 [[exponential-power-series|지수함수의 멱급수]]의 (3)에 의해
$$
\frac{y^l}{l!} \le \frac{(2\pi y)^l}{l!} \le \exp(2\pi y)
$$
이고 $y^l\exp(-2\pi y) \le l!$이다. $z \in \mathfrak{H}$이면 [[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]]의 (2)와 (1)에 의해 $w = \gamma \cdot z$의 허수부가 $\sqrt3/2$ 이상인 $\gamma \in SL_2(\mathbb{Z})$가 있다. (1)에 의해
$$
\begin{aligned}
&(\operatorname{Im} z)^l\,|f(z)| = (\operatorname{Im} w)^l\,|f(w)| \\
&\quad \le C_1(\operatorname{Im} w)^l\exp(-2\pi\operatorname{Im} w) \\
&\quad \le C_1\,l!
\end{aligned}
$$
이다. $C = C_1\,l!$로 두면 된다.

**3의 증명.** $a_m = a_m(f)$라 하자. 주기함수의 q-전개의 (1)에 의해 $0 < |q| < 1$인 $q$는 $z \in \mathfrak{H}$에서의 $\exp(2\pi iz)$이므로, 중심이 $0$이고 계수가 $(a_m)_{m \ge 0}$인 복소 멱급수는 $B(0, 1)$의 모든 점에서 수렴한다. [[taylor-coefficients-of-complex-power-series|복소 멱급수의 계수와 도함수]]의 (5)의 (i)과 [[complex-power-series-is-holomorphic|복소 멱급수의 항별 미분]]의 (2)에 의해 그 합 $g : B(0, 1) \to \mathbb{C}$는 정칙함수이다. $z \in \mathfrak{H}$이면 $g(\exp(2\pi iz)) = f(z)$이고, 복소 멱급수의 계수와 도함수의 (4)에 의해 $a_n = g^{(n)}(0)/n!$이다.

$n$을 자연수라 하고 $r = \exp(-2\pi/n)$이라 하자. $0 < r < 1$이다. $|q| = r$이면 $q = \exp(2\pi iz)$인 $z \in \mathfrak{H}$에서 $\exp(-2\pi\operatorname{Im} z) = r$이므로 $\operatorname{Im} z = 1/n$이고, (2)의 부등식에 의해 $|g(q)| = |f(z)| \le Cn^l$이다. [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (3)을 $a = 0$, $R = 1$에 쓰면 $|g^{(n)}(0)| \le n!\,Cn^l r^{-n}$이고 $r^{-n} = \exp(2\pi)$이다. $n!$로 나누면 (3)이다.

**4의 증명.** $\mathbf{\Delta} \in \mathbf{S}_{12}$이고([[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]]의 (2)) 그 계수가 $\boldsymbol{\tau}(n)$이므로 (2)와 (3)을 $l = 6$에 쓴다.

**5의 증명.** $b = f(\infty) \ne 0$이라 하고 $g = f - b\,\mathbf{E}_k$라 하자. $\mathbf{E}_k(\infty) = 1$이므로 $g \in \mathbf{S}_k$이고, (2), (3)에 의해 실수 $C_2$가 있어 모든 자연수 $n$에서 $|a_n(g)| \le C_2n^l$이다. [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (4)에 의해 $0$이 아닌 $c_k$가 있어 $a_n(\mathbf{E}_k) = c_k\sigma_{k-1}(n)$이고, $\sigma_{k-1}(n) \ge n^{k-1}$이다([[divisor-power-sums|약수의 거듭제곱의 합]]의 (2)). $l \ge 2$이므로 $k - 1 = 2l - 1 \ge l + 1$이고
$$
\begin{aligned}
|a_n(f)| &\ge |b\,c_k|\,n^{k-1} - C_2n^l \\
&\ge \bigl(|b\,c_k|\,n - C_2\bigr)\,n^l
\end{aligned}
$$
이다. $C$가 주어지면 $|b\,c_k|\,n > C + C_2$인 자연수 $n$에서 오른쪽은 $Cn^l$보다 크다.
:::

## 예시와 반례

:::example[$|\boldsymbol{\tau}(n)|/n^6$의 처음 값]
$n = 1, 2, 3$에서 $1$, $24/64 = 0.375$, $252/729 = 0.3456\cdots$이고, $n = 11$에서 $534612/1771561 = 0.3017\cdots$입니다. (4)는 이 비가 모든 $n$에서 하나의 상수 이하라고 말합니다. $n = 1$에서 비가 $1$이므로 그 상수는 $1$보다 작을 수 없습니다.
:::

:::counterexample[$\mathbf{E}_4$의 계수]
$\mathbf{E}_4$는 $l = 2$인 모듈러 형식이지만 첨점 형식이 아닙니다. $q^{10}$의 계수는 $240\,\sigma_3(10) = 240 \cdot 1134 = 272160$이고, 이것을 $10^2$으로 나누면 $2721.6$입니다. $n$번째 계수는 $240n^3$ 이상이므로 $n^2$으로 나눈 값은 $240n$ 이상이고, 한 상수 이하에 머물지 않습니다.
:::

## 확인 질문

:::check[(3)의 $C$를 무게 $12$인 모든 첨점 형식에 통하게 하나로 잡을 수 있는가?]
없습니다. $f = c\,\mathbf{\Delta}$이면 $a_1(f) = c$이고 $c$는 얼마든지 클 수 있습니다. $C$는 형식마다 정해집니다.
:::

:::check[$z$가 실수축에 다가갈 때 (2)는 $|f(z)|$에 대해 무엇을 말하는가?]
허수부가 $y$인 점에서 $|f(z)| \le Cy^{-l}$이라는 것입니다. $y$가 작을 때 $f$가 커질 수는 있지만 $y^{-l}$의 상수배보다 빠르게 커지지는 않습니다.
:::
