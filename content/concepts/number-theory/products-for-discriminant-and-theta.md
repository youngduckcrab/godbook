---
title: "모듈러 판별식과 세타 함수의 곱"
title_en: "Products for the Modular Discriminant and the Theta Function"
aliases: ["Δ 와 Θ 의 곱", "세타 함수의 곱 공식", "product formulas for Delta and theta"]
kind: proposition
field: number-theory
msc: ["11F27", "11F20", "05A30"]
level: undergrad
summary: "형식적 무한곱에 수를 넣어, 모듈러 판별식의 전개의 계수가 정수라는 것과 상반평면의 세타 함수가 무한곱이어서 0 이 되지 않는다는 것을 얻는다."
requires: [number-of-elements-is-unique, even-and-odd, finite-products-in-a-commutative-ring, ring, formal-power-series, summable-family-of-power-series, formal-infinite-product, rescaling-substitution-of-power-series, q-shifted-factorial, gauss-square-and-triangular-identities, jacobi-cube-identity, two-squares-lambert-identity, jacobi-two-square-theorem, values-of-formal-infinite-products, geometric-series, sum-of-nonnegative-terms-over-a-set, complex-field, power-of-a-complex-number, convergence-of-complex-sequences, complex-series, absolute-convergence-of-complex-series, complex-exponential-function, addition-law-of-complex-exponential, absolutely-summable-complex-function, infinite-product, upper-half-plane, theta-function-on-upper-half-plane, q-expansion, modular-discriminant, product-formula-for-discriminant, ramanujan-tau-function, discriminant-from-e4-and-e6]
proof: full
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.6 The Ramanujan Delta Function, pp. 19–20, Theorem 3.21, p. 20; 3.7 Product Expansions and the Dedekind Eta Function, Theorem 3.27, p. 23; Corollary 3.28, pp. 23–24; 6.5 Modular Forms with Characters, pp. 49–50"
    checked: original
    note: "Theorem 3.21 이 𝚫 의 곱이고, Theorem 3.27 은 |q| < 1 인 수 q 에 대한 야코비 삼중곱이다. Corollary 3.28 은 오각수 정리와 세제곱 등식이고, 출처는 그 아래에 (q; q)_∞³ 의 처음 몇 항을 적는다(p. 24). 예시 '세제곱 등식으로 구한 $\\boldsymbol{\\tau}(2)$와 $\\boldsymbol{\\tau}(3)$'은 그 등식을 쓰고, 두 값은 출처 p. 20 의 전개 q − 24q² + 252q³ − ⋯ 에도 있다. 6.5절은 세타 함수의 제곱을 약수에 부호를 붙여 더한 수의 급수로 적어 (4)와 같은 내용을 무게 1 의 모듈러 형식으로 얻는다. 출처의 θ(τ) 는 exp(2πiτ) 의 급수이므로 이 항목의 𝚯(2τ) 이다."
  - ref: gasper-q-series-lecture-notes
    loc: "2.2 Jacobi’s triple product identity and theta functions, (2.2.4)–(2.2.9), pp. 10–11"
    checked: original
    note: "(2)의 두 등식은 출처의 ϑ₃과 ϑ₄의 곱 (2.2.8), (2.2.9)에서 x = 0 인 경우이다. 출처는 삼중곱에 z 의 값을 넣어 얻는다."
  - ref: afp-partitions-and-q-series
    loc: "jacobi_theta_nome_triple_product_complex, Theta_Functions/Jacobi_Triple_Product.thy:32; jacobi_theta_nome_1_left_nonzero_complex, Theta_Functions/Jacobi_Triple_Product.thy:913"
    checked: original
    note: "앞의 것은 |q| < 1 에서의 삼중곱이고, w = 1 로 두면 (2)의 첫째 등식이다. 뒤의 것은 |q| < 1 이면 세타 함수의 값이 0 이 아니라는 것으로 (3)에 해당한다."
  - ref: defranco-two-squares
    loc: "1 Introduction, (2), p. 1"
    checked: original
    note: "(4)의 분수꼴의 급수이다. 출처는 멱급수로 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$z$는 [[upper-half-plane|상반평면]] $\mathfrak{H}$의 점이다. $q$는 형식적 멱급수의 부정원이고, 수로는 $\mathsf{r} = \exp(\pi i z)$를 쓴다. $\mathsf{r}^2 = \exp(2\pi i z)$이고 $0 < |\mathsf{r}| < 1$이다. 형식적 멱급수의 값 $\operatorname{val}_x$는 [[values-of-formal-infinite-products|형식적 무한곱의 값]], 함수 $\mathbf{\Delta}$는 [[modular-discriminant|모듈러 판별식]], $\boldsymbol{\tau}(n)$은 [[ramanujan-tau-function|라마누잔 τ 함수]], $\mathbf{\Theta}$는 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]], $d_1(n)$과 $d_3(n)$은 [[jacobi-two-square-theorem|야코비의 두 제곱수 정리]]의 것이다.

1. ($\mathbf{\Delta}$의 곱과 $\boldsymbol{\tau}$) $D = q\,(q; q)_{\infty}^{24}$를 정수 계수의 형식적 멱급수로 보면
   $$
   \begin{aligned}
   \mathbf{\Delta}(z) &= \operatorname{val}_{\mathsf{r}^2}(D) \\
   &= \mathsf{r}^2 \Bigl( \prod_{n=1}^{\infty} (1 - \mathsf{r}^{2n}) \Bigr)^{24}
   \end{aligned}
   $$
   이다. 모든 자연수 $n$에서 $\boldsymbol{\tau}(n)$은 $D$의 $n$차 계수이고, 따라서 정수이다.
2. ($\mathbf{\Theta}$의 곱)
   $$
   \begin{aligned}
   &\mathbf{\Theta}(z) \\
   &\ = \prod_{n=1}^{\infty} (1 - \mathsf{r}^{2n})(1 + \mathsf{r}^{2n-1})^2, \\
   &\mathbf{\Theta}(z + 1) \\
   &\ = \prod_{n=1}^{\infty} (1 - \mathsf{r}^{2n})(1 - \mathsf{r}^{2n-1})^2
   \end{aligned}
   $$
   이다. 두 무한곱은 절대수렴한다.
3. ($0$이 아니다) $\mathbf{\Theta}(z) \ne 0$이다.
4. ($\mathbf{\Theta}^2$의 전개)
   $$
   \begin{aligned}
   &\mathbf{\Theta}(z)^2 \\
   &\ = 1 + 4 \sum_{n=1}^{\infty} \bigl(d_1(n) - d_3(n)\bigr) \mathsf{r}^n \\
   &\ = 1 + 4 \sum_{n=1}^{\infty} \Bigl( \frac{\mathsf{r}^{4n-3}}{1 - \mathsf{r}^{4n-3}} \\
   &\qquad\qquad\quad - \frac{\mathsf{r}^{4n-1}}{1 - \mathsf{r}^{4n-1}} \Bigr)
   \end{aligned}
   $$
   이다. 두 급수는 절대수렴한다.
:::

:::english
$z$ is a point of the upper half-plane $\mathfrak{H}$. The letter $q$ is the indeterminate of formal power series; as a number we use $\mathsf{r} = \exp(\pi i z)$. We have $\mathsf{r}^2 = \exp(2\pi i z)$ and $0 < |\mathsf{r}| < 1$. The value $\operatorname{val}_x$ of a formal power series, the modular discriminant $\mathbf{\Delta}$, Ramanujan's $\boldsymbol{\tau}(n)$, the theta function $\mathbf{\Theta}$ on the upper half-plane, and $d_1(n)$, $d_3(n)$ are as in the entries on those topics.

1. (Product for $\mathbf{\Delta}$, and $\boldsymbol{\tau}$) Regard $D = q\,(q; q)_{\infty}^{24}$ as a formal power series with integer coefficients. Then
   $$
   \begin{aligned}
   \mathbf{\Delta}(z) &= \operatorname{val}_{\mathsf{r}^2}(D) \\
   &= \mathsf{r}^2 \Bigl( \prod_{n=1}^{\infty} (1 - \mathsf{r}^{2n}) \Bigr)^{24} .
   \end{aligned}
   $$
   For every natural number $n$, $\boldsymbol{\tau}(n)$ is the coefficient of degree $n$ of $D$, hence an integer.
2. (Products for $\mathbf{\Theta}$)
   $$
   \begin{aligned}
   &\mathbf{\Theta}(z) \\
   &\ = \prod_{n=1}^{\infty} (1 - \mathsf{r}^{2n})(1 + \mathsf{r}^{2n-1})^2, \\
   &\mathbf{\Theta}(z + 1) \\
   &\ = \prod_{n=1}^{\infty} (1 - \mathsf{r}^{2n})(1 - \mathsf{r}^{2n-1})^2 ,
   \end{aligned}
   $$
   and both infinite products converge absolutely.
3. (No zeros) $\mathbf{\Theta}(z) \ne 0$.
4. (Expansions of $\mathbf{\Theta}^2$)
   $$
   \begin{aligned}
   &\mathbf{\Theta}(z)^2 \\
   &\ = 1 + 4 \sum_{n=1}^{\infty} \bigl(d_1(n) - d_3(n)\bigr) \mathsf{r}^n \\
   &\ = 1 + 4 \sum_{n=1}^{\infty} \Bigl( \frac{\mathsf{r}^{4n-3}}{1 - \mathsf{r}^{4n-3}} \\
   &\qquad\qquad\quad - \frac{\mathsf{r}^{4n-1}}{1 - \mathsf{r}^{4n-1}} \Bigr) ,
   \end{aligned}
   $$
   and both series converge absolutely.
:::

## 직관

이 강의의 형식적인 등식에 수를 넣으면 모듈러 형식 입문에서 만난 함수들이 나옵니다. $q(q; q)_{\infty}^{24}$에 $\exp(2\pi i z)$를 넣은 것이 모듈러 판별식이고, 가우스의 제곱수 등식에 $\exp(\pi i z)$를 넣은 것이 세타 함수의 곱입니다. 앞 항목이 수를 넣어도 되는 조건을 맡았으므로, 여기서는 그 조건을 확인하고 값을 읽으면 됩니다.

곱으로 쓰면 합으로는 보이지 않던 것이 보입니다. $\sum_{n \in \mathbb{Z}} \mathsf{r}^{n^2}$이라는 합이 $0$이 되는지는 바로 알기 어렵습니다. 절대수렴하는 무한곱은 인수 가운데 $0$이 있을 때에만 $0$이고, $|\mathsf{r}| < 1$이면 인수 $1 - \mathsf{r}^{2n}$과 $1 + \mathsf{r}^{2n-1}$은 $0$이 아닙니다. 그래서 $\mathbf{\Theta}$는 상반평면에서 $0$이 되지 않습니다.

$\boldsymbol{\tau}(n)$이 정수라는 것도 곱에서 바로 보입니다. $(1 - q)(1 - q^2)\cdots$를 펼치는 데에는 정수의 덧셈과 곱셈만 쓰이기 때문입니다.

## 증명

:::idea
형식적 무한곱의 값의 (4)로 $q$-포흐하머 기호의 값을 구하고, 앞 단원과 이 단원의 형식적인 등식에 $\mathsf{r}^2$이나 $\mathsf{r}$을 넣는다.
:::

:::hint
(1)의 계수는 $q$-전개의 계수가 하나뿐이라는 것으로 견준다.
:::

:::hint
(2)의 둘째 등식은 $\sum_{n \in \mathbb{Z}} (-1)^n q^{n^2}$이 첫째 급수의 $q$에 $-q$를 넣은 것임을 쓴다.
:::

:::proof
$0 < |\mathsf{r}| < 1$은 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (1)이 말하고, $\mathsf{r}^2 = \exp(2\pi i z)$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)이다.

**1의 증명.** 형식적 무한곱의 값의 (4)에서 $c = j = k = 1$로 두면 $(q; q)_{\infty}$의 $\mathsf{r}^2$에서의 값은 $\prod_{n=1}^{\infty} (1 - \mathsf{r}^{2n})$이다. 형식적 무한곱의 값의 (1)에 의해 $\operatorname{val}_{\mathsf{r}^2}(D)$가 정해지고 오른쪽의 수와 같다. 무한곱의 값은 $(1 - \mathsf{r}^2) \cdots (1 - \mathsf{r}^{2N})$의 극한이므로, 복소수열의 곱의 극한에서 오른쪽의 수는
$$
\mathsf{r}^2\bigl( (1 - \mathsf{r}^2) \cdots (1 - \mathsf{r}^{2N}) \bigr)^{24}
$$
의 극한이고, 이것은 [[product-formula-for-discriminant|Δ 의 곱 공식]]의 (2)에 의해 $\mathbf{\Delta}(z)$이다.

$D$의 $n$차 계수를 $D_n$이라 하면 $D_n$은 정수이고 $D_0 = 0$이다. 지금 보인 것은 모든 $z \in \mathfrak{H}$에서 $\mathbf{\Delta}(z) = \sum_{n=0}^{\infty} D_n \exp(2\pi i z)^n$이라는 것이다. 라마누잔 τ 함수의 정의에 의해 $\boldsymbol{\tau}(n)$을 계수로 하는 급수도 $\mathbf{\Delta}(z)$이고, 이런 계수는 하나뿐이므로([[q-expansion|주기함수의 q-전개]]의 (4)) 모든 자연수 $n$에서 $\boldsymbol{\tau}(n) = D_n$이다.

**2의 증명.** $P = \sum_{n \in \mathbb{Z}} q^{n^2}$이라 하고 $r = |\mathsf{r}|$이라 하자. $M_r(q^{n^2}) = r^{n^2}$이고 이들의 $\mathbb{Z}$ 위의 합은 상반평면의 세타 함수의 (1)에 의해 유한하다. 따라서 형식적 무한곱의 값의 (2)에 의해
$$
\operatorname{val}_{\mathsf{r}}(P) = \sum_{n \in \mathbb{Z}} \mathsf{r}^{n^2} = \mathbf{\Theta}(z)
$$
이다. [[gauss-square-and-triangular-identities|가우스의 제곱수와 삼각수 등식]]의 (2)에 의해 $P = (q^2; q^2)_{\infty} (-q; q^2)_{\infty}^2$이다. 형식적 무한곱의 값의 (4)를 $(c, j, k) = (1, 2, 2)$와 $(-1, 1, 2)$로 쓰면 두 인수의 값은 $\prod_{n=1}^{\infty} (1 - \mathsf{r}^{2n})$과 $\prod_{n=1}^{\infty} (1 + \mathsf{r}^{2n-1})$이다. 형식적 무한곱의 값의 (1)과 [[infinite-product|절대수렴하는 무한곱]]의 (5)의 (i)에서 첫째 등식이 나온다.

$P' = \sum_{n \in \mathbb{Z}} (-1)^n q^{n^2}$이라 하자. 같은 까닭으로 $\operatorname{val}_{\mathsf{r}}(P') = \sum_{n \in \mathbb{Z}} (-1)^n \mathsf{r}^{n^2}$이고, 이것은 상반평면의 세타 함수의 (4)에 의해 $\mathbf{\Theta}(z + 1)$이다. 가우스의 등식의 (4)에 의해 $P'$은 $P$의 $q$에 $-q$를 넣은 것이므로, [[q-shifted-factorial|q-포흐하머 기호]]의 (6)을 $m = 2$, $c = -1$로 쓰면 $P' = (q^2; q^2)_{\infty} (q; q^2)_{\infty}^2$이다. $(q; q^2)_{\infty}$의 값은 $\prod_{n=1}^{\infty} (1 - \mathsf{r}^{2n-1})$이므로 둘째 등식도 같은 방법으로 나온다.

**3의 증명.** $n \ge 1$이면 $|\mathsf{r}^{2n}| < 1$이고 $|\mathsf{r}^{2n-1}| < 1$이므로 $1 - \mathsf{r}^{2n} \ne 0$이고 $1 + \mathsf{r}^{2n-1} \ne 0$이다. 따라서 (2)의 첫째 무한곱의 인수는 모두 $0$이 아니고, 절대수렴하는 무한곱의 (3)에 의해 값도 $0$이 아니다.

**4의 증명.** 상반평면의 세타 함수의 (6)에서 $s = 2$로 두면 $\mathbf{\Theta}(z)^2 = \sum_{n=0}^{\infty} r_2(n)\,\mathsf{r}^n$이고 이 급수는 절대수렴한다. $r_2(0) = 1$이고 $n \ge 1$에서 $r_2(n) = 4(d_1(n) - d_3(n))$이므로(야코비의 두 제곱수 정리의 (2)) 첫째 등식이 나온다.

자연수 $m$에 대하여 $g_m = q^m (1 - q^m)^{-1} = \sum_{i \ge 1} q^{mi}$이라 하자. $M_r(g_m) = r^m / (1 - r^m) \le r^m / (1 - r)$이므로 $M_r(g_m)$의 $\mathbb{N}$ 위의 합은 유한하고, $M_r\bigl((1 - q^m)^{-1}\bigr)$도 유한하다. 형식적 무한곱의 값의 (1)에 의해 $\operatorname{val}_{\mathsf{r}}(g_m) = \mathsf{r}^m / (1 - \mathsf{r}^m)$이다. [[two-squares-lambert-identity|제곱수의 급수의 제곱]]의 (1)은
$$
P^2 = 1 + 4 \sum_{n \ge 1} (g_{4n-3} - g_{4n-1})
$$
이다. $M_r(g_{4n-3} - g_{4n-1}) \le M_r(g_{4n-3}) + M_r(g_{4n-1})$이고 이들의 합은 유한하므로 형식적 무한곱의 값의 (1)과 (2)로 양쪽의 $\mathsf{r}$에서의 값을 구하면 둘째 등식과 절대수렴이 나온다. 왼쪽의 값은 (2)의 증명에서 본 대로 $\mathbf{\Theta}(z)^2$이다.
:::

## 예시와 반례

:::example[세제곱 등식으로 구한 $\boldsymbol{\tau}(2)$와 $\boldsymbol{\tau}(3)$]
$(q; q)_{\infty}^{24}$는 $(q; q)_{\infty}^3$의 $8$제곱입니다. [[jacobi-cube-identity|야코비의 세제곱 등식]]에서 $2$차까지 $(q; q)_{\infty}^3 = 1 - 3q$이므로, $8$제곱은 $2$차까지 $1 - 24q + 28 \cdot 9q^2 = 1 - 24q + 252q^2$입니다. (1)에서 $q$를 곱해 $\boldsymbol{\tau}(1) = 1$, $\boldsymbol{\tau}(2) = -24$, $\boldsymbol{\tau}(3) = 252$를 얻습니다.
:::

:::example[$z = i$에서의 값]
$\mathsf{r} = \exp(-\pi)$는 약 $0.0432139$입니다. 합으로는 $1 + 2\mathsf{r} + 2\mathsf{r}^4 + \cdots$이 약 $1.0864348$입니다. 곱의 첫 인수들을 곱해도 $(1 - \mathsf{r}^2)(1 + \mathsf{r})^2(1 - \mathsf{r}^4)(1 + \mathsf{r}^3)^2 \cdots$이 같은 수가 됩니다.
:::

:::counterexample[수렴하는 합이 $0$이 되는 일]
(3)을 "항의 절댓값이 빠르게 줄어드니 합은 $0$이 아니다"로 설명할 수는 없습니다. $1 - 2x$는 $x = \frac{1}{2}$에서 $0$이고, 항이 둘뿐인 합입니다. $\mathbf{\Theta}(z)$가 $0$이 아닌 까닭은 합의 모양이 아니라 곱의 모양에 있습니다.
:::

:::counterexample[$\mathbf{\Theta}(z)$의 곱에 $\mathsf{r}$ 대신 $\mathsf{r}^2$을 넣기]
(2)의 $\mathsf{r}$ 자리에 $\mathsf{r}^2$을 넣으면 $\mathbf{\Theta}(z)$가 아니라 $\mathbf{\Theta}(2z)$가 됩니다. $z = i$에서 $\mathbf{\Theta}(i)$는 약 $1.08643$이고 $\mathbf{\Theta}(2i)$는 약 $1.00373$입니다. $\mathbf{\Delta}$에는 $\exp(2\pi i z)$를, $\mathbf{\Theta}$에는 $\exp(\pi i z)$를 넣는다는 것을 가려야 합니다.
:::

## 확인 질문

:::check[$\boldsymbol{\tau}(n)$이 정수라는 것을 앞에서도 본 적이 있는가? 두 증명은 어떻게 다른가?]
[[discriminant-from-e4-and-e6|1728Δ = E₄³ − E₆²]]의 (2)가 같은 것을 말합니다. 그 증명은 아이젠슈타인 급수의 계수를 견주고, 이 항목의 증명은 정수 계수의 형식적 무한곱에 수를 넣습니다.
:::

:::check[(2)에서 $\mathbf{\Theta}(z + 1) \ne 0$도 따라 나오는가?]
나옵니다. $z + 1$도 상반평면의 점이므로 (3)을 $z + 1$에 쓰면 됩니다. 둘째 곱의 인수 $1 - \mathsf{r}^{2n-1}$이 $0$이 아니라는 것을 직접 보아도 됩니다.
:::
