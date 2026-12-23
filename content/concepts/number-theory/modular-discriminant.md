---
title: 모듈러 판별식
title_en: The Modular Discriminant
aliases: [𝚫, 라마누잔 델타 함수, 판별식 함수, modular discriminant, Ramanujan delta function, discriminant function]
kind: definition
field: number-theory
msc: ["11F11"]
level: undergrad
proof: full
summary: "𝚫(z) 를 exp(2πiz − 24Σ(σ₁(n)/n)qⁿ) 으로 정한다. 지수함수의 값이므로 상반평면에 영점이 없고, 주기가 1 이며, q-전개의 상수항은 0, q 의 계수는 1 이다. (1/(2πi))·𝚫′ = 𝐄₂·𝚫 를 만족한다."
requires: [exponential-function, definition-of-pi, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, complex-exponential-function, addition-law-of-complex-exponential, complex-series, absolute-convergence-of-complex-series, complex-derivative-rules, derivative-of-complex-exponential, divisor-functions, divisor-power-sums, upper-half-plane, q-expansion, operations-on-q-expansions, weight-two-eisenstein-series]
sources:
  - ref: eastwood-moore-four-squares
    loc: "10절 The Ramanujan ODE, Lemma 3, p.17–18"
    checked: original
    note: "급수의 지수함수로 정하는 발상을 여기에서 가져왔다. 출처는 g(τ) = e^{−πiτ/6} exp(2Σ(σ(n)/n)qⁿ) 이 영점이 없는 정칙함수라는 것과 E₂ = −(6/(πi)) g′/g 를 쓴다. 이 항목의 𝚫 는 이 g 의 −12제곱이다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/Discriminant.lean:47 (discriminant), 120 (discriminant_ne_zero), 124 (discriminant_T_invariant), 153 (normalizedDerivOfComplex_discriminant), 223 (discriminant_qExpansion_coeff_one)"
    checked: original
    note: "출처는 데데킨트 에타 함수의 24제곱으로 정의하고, (1), (2), (3)에 해당하는 성질을 무한곱에서 이끌어 낸다. 이 항목의 정의와 곱이 같은 함수를 준다는 것은 항목 Δ 의 곱 공식의 (2)이다."
  - ref: cohen-introduction-modular-forms
    loc: "3.6절 The Ramanujan Delta Function, p.19–20; Exercise 3.25, p.22; 3.7절 Product Expansions and the Dedekind Eta Function, p.23"
    checked: original
    note: "출처는 무게 12 인 첨점 형식의 1차원 공간에서 q 의 계수가 1 인 것으로 정의한다. (3)의 등식 D(Δ) = E₂Δ 는 Exercise 3.25 에 적혀 있다. 3.7절에는 η(τ + 1) = e^{2πi/24}η(τ) 가 있다. 확인 질문의 지수를 반으로 줄인 함수 f 는 η 의 12제곱이고, 그 부호 −1 은 이 식의 12제곱에서도 나온다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Definition 3, p.6; 1.6절 Exercises, 연습문제 5, p.21"
    checked: original
    note: "이름 modular discriminant 의 근거이다. 출처는 (E₄³ − E₆²)/1728 로 정의한다. 연습문제 5 는 E₂ 가 Δ 의 로그 도함수라는 것을 보이라는 문제로, (3)에 해당한다. 출처의 식에는 1/(2πi) 가 없다."
  - ref: stein-modular-forms
    loc: "2.1.1절 The Cusp Form ∆, p.14–15"
    checked: original
    note: "판별식이라는 이름의 유래이다. 출처는 복소수 위의 타원곡선을 주는 삼차식의 판별식에서 출발해 상수배를 맞춘다. (1)의 영점이 없다는 것은 출처의 Lemma 2.3 이고, 출처는 타원곡선의 판별식이 0 이 아니라는 것으로 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 약수의 합 $\sigma_1(n)$은 [[divisor-functions|약수의 개수와 합]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 급수의 합과 절대수렴은 [[complex-series]]와 [[absolute-convergence-of-complex-series]]의 것이다. "$q$-전개를 갖는다"와 $f(\infty)$는 [[q-expansion|주기함수의 q-전개]], 작용소 $\mathbf{D}$와 $\infty$에서의 차수 $\operatorname{ord}_\infty$는 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]], 함수 $\mathbf{E}_2$는 [[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 것이다. $z \in \mathfrak{H}$에 대하여 $q = \exp(2\pi i z)$로 쓴다.

**정의.** $z \in \mathfrak{H}$이면 $n$번째 항이 $\dfrac{\sigma_1(n)}{n}\,q^n$인 급수는 절대수렴한다(아래 (1)).
$$
\mathbf{\Delta}(z) = \exp\Bigl(2\pi i z - 24 \sum_{n=1}^{\infty} \frac{\sigma_1(n)}{n}\,q^n\Bigr)
$$
인 함수 $\mathbf{\Delta} : \mathfrak{H} \to \mathbb{C}$를 **모듈러 판별식**(modular discriminant)이라 한다. 다항식이나 이차 수체의 판별식과는 다른 말이고, 굵은 글자 $\mathbf{\Delta}$는 이 함수에만 쓴다.

다음이 성립한다. 아래에서 $z \in \mathfrak{H}$이다.

1. (정칙이고 영점이 없다) 위의 급수는 절대수렴하고 $\mathbf{\Delta}$는 정칙함수이다. 모든 $z$에서 $\mathbf{\Delta}(z) \ne 0$이고 $\mathbf{\Delta}(z + 1) = \mathbf{\Delta}(z)$이다.
2. ($q$-전개의 첫 항) $q$-전개를 갖는 함수 $V : \mathfrak{H} \to \mathbb{C}$가 있어 $V(\infty) = 1$이고 모든 $z$에서
   $$
   \mathbf{\Delta}(z) = q\,V(z)
   $$
   이다. 따라서 $\mathbf{\Delta}$는 $q$-전개를 갖고, 그 상수항은 $\mathbf{\Delta}(\infty) = 0$, $q$의 계수는 $1$이며, $\operatorname{ord}_\infty(\mathbf{\Delta}) = 1$이다.
3. (로그 도함수) $\mathbf{D}\mathbf{\Delta} = \mathbf{E}_2\mathbf{\Delta}$이다. 곧 모든 $z$에서 $\mathbf{\Delta}'(z) = 2\pi i\,\mathbf{E}_2(z)\,\mathbf{\Delta}(z)$이다.
4. (켤레와 허수축) $\mathbf{\Delta}(-\overline{z}) = \overline{\mathbf{\Delta}(z)}$이다. $t$가 양의 실수이면 $\mathbf{\Delta}(it)$는 양의 실수이다.
:::

:::english
The upper half-plane $\mathfrak{H}$ is that of the entry on it, the sum of divisors $\sigma_1(n)$ that of the entry on the number and the sum of divisors, the complex exponential function $\exp$ that of the entry on it, and sums of series and absolute convergence are those of the entries on complex series and their absolute convergence. "Having a $q$-expansion" and $f(\infty)$ are those of the entry on $q$-expansions, the operator $\mathbf{D}$ and the order at infinity $\operatorname{ord}_\infty$ those of the entry on operations on $q$-expansions, and the function $\mathbf{E}_2$ is that of the entry on the Eisenstein series of weight two. For $z \in \mathfrak{H}$ write $q = \exp(2\pi i z)$.

**Definition.** If $z \in \mathfrak{H}$, the series with $n$th term $\dfrac{\sigma_1(n)}{n}\,q^n$ converges absolutely (see (1) below). The function $\mathbf{\Delta} : \mathfrak{H} \to \mathbb{C}$ given by
$$
\mathbf{\Delta}(z) = \exp\Bigl(2\pi i z - 24 \sum_{n=1}^{\infty} \frac{\sigma_1(n)}{n}\,q^n\Bigr)
$$
is called the **modular discriminant**. This is a different notion from the discriminant of a polynomial or of a quadratic field, and the bold letter $\mathbf{\Delta}$ is used only for this function.

The following hold. Below, $z \in \mathfrak{H}$.

1. (Holomorphic without zeros) The series above converges absolutely and $\mathbf{\Delta}$ is holomorphic. For all $z$ we have $\mathbf{\Delta}(z) \ne 0$ and $\mathbf{\Delta}(z + 1) = \mathbf{\Delta}(z)$.
2. (First term of the $q$-expansion) There is a function $V : \mathfrak{H} \to \mathbb{C}$ having a $q$-expansion such that $V(\infty) = 1$ and, for all $z$,
   $$
   \mathbf{\Delta}(z) = q\,V(z).
   $$
   Hence $\mathbf{\Delta}$ has a $q$-expansion, its constant term is $\mathbf{\Delta}(\infty) = 0$, its coefficient of $q$ is $1$, and $\operatorname{ord}_\infty(\mathbf{\Delta}) = 1$.
3. (Logarithmic derivative) $\mathbf{D}\mathbf{\Delta} = \mathbf{E}_2\mathbf{\Delta}$; that is, $\mathbf{\Delta}'(z) = 2\pi i\,\mathbf{E}_2(z)\,\mathbf{\Delta}(z)$ for all $z$.
4. (Conjugation and the imaginary axis) $\mathbf{\Delta}(-\overline{z}) = \overline{\mathbf{\Delta}(z)}$. If $t$ is a positive real number, then $\mathbf{\Delta}(it)$ is a positive real number.
:::

## 직관

[[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]] $\mathbf{E}_2$는 모듈러 형식이 되기에는 조금 어긋나 있습니다. 그런데 $\mathbf{E}_2$를 어떤 함수의 로그 도함수로 보면 이 어긋남이 쓸모가 있습니다. $\mathbf{D}f = \mathbf{E}_2 f$인 함수 $f$를 만들어 봅시다. $f = \exp(2\pi i g)$ 꼴로 찾으면 $g' = \mathbf{E}_2$이면 되고, $\mathbf{E}_2 = 1 - 24\sum \sigma_1(n)q^n$을 항마다 적분하면 $2\pi i g = 2\pi i z - 24\sum \frac{\sigma_1(n)}{n}q^n$입니다. 정의의 지수에 있는 식이 이것입니다.

이렇게 정하면 영점이 없다는 것은 따로 증명할 것이 없습니다. 지수함수의 값은 $0$이 아니기 때문입니다. $\operatorname{Im} z$가 커지면 급수는 $0$으로 가고, 그래서 $\mathbf{\Delta}(z)$는 $q$와 거의 같아집니다. 허수부가 큰 쪽에서만 $0$에 가까워지고 $\mathfrak{H}$ 안에서는 $0$이 되지 않는 함수입니다.

## 증명

:::idea
급수를 $U$라 하면 $U$는 상수항이 $0$인 $q$-전개를 갖고 $\mathbf{D}U = \sum \sigma_1(n)q^n$이다. $\mathbf{\Delta} = q\exp(-24U)$에서 나머지가 모두 나온다.
:::

:::hint
$|\sigma_1(n)/n| \le \sigma_1(n)$이므로 급수의 수렴은 [[divisor-power-sums|약수의 거듭제곱의 합]]의 (5)에서 나옵니다.
:::

:::hint
$V = \exp(-24U)$의 상수항은 $\operatorname{Im} z$가 커질 때 $V(z)$가 어디로 가는지로 정합니다. $|\exp(w) - 1| \le \exp(|w|) - 1$을 쓰세요.
:::

:::proof
$z \in \mathfrak{H}$에 대하여 $U(z) = \sum_{n=1}^{\infty} \frac{\sigma_1(n)}{n}q^n$, $V(z) = \exp(-24U(z))$로 쓴다.

**1의 증명.** $0 < |q| < 1$이고([[q-expansion|주기함수의 q-전개]]의 (1)) $\bigl|\frac{\sigma_1(n)}{n}q^n\bigr| \le \sigma_1(n)|q|^n$이다. $\sigma_1(n)|q|^n$의 급수는 [[divisor-power-sums|약수의 거듭제곱의 합]]의 (1)과 (5)에 의해 수렴하므로 $U(z)$의 급수는 절대수렴한다. $0 < |q| < 1$인 모든 $q$에서 그러하므로 [[q-expansion|주기함수의 q-전개]]의 (5)에 의해 $U$는 $q$-전개를 갖고, 그 상수항은 $0$, $n \ge 1$에서 $n$번째 계수는 $\sigma_1(n)/n$이다. 특히 $U$는 정칙이고 $U(z + 1) = U(z)$이다. $\mathbf{\Delta}$는 정칙함수 $2\pi i z - 24U(z)$와 $\exp$의 합성이므로 정칙이다([[complex-derivative-rules|복소 미분의 법칙]]의 (5)). [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)에 의해 $\mathbf{\Delta}(z) \ne 0$이고, (1)에 의해
$$
\begin{aligned}
\mathbf{\Delta}(z) &= \exp(2\pi i z)\exp(-24U(z)) \\
&= q\,V(z)
\end{aligned}
$$
이다. $z$를 $z + 1$로 바꾸면 $q$와 $U(z)$가 그대로이므로 $\mathbf{\Delta}(z + 1) = \mathbf{\Delta}(z)$이다.

**2의 증명.** $V$는 정칙이고 $V(z + 1) = V(z)$이다. $\varepsilon$을 $\varepsilon \le 1$인 양의 실수라 하자. $U(\infty) = 0$이므로 [[q-expansion|주기함수의 q-전개]]의 (6)의 (iii)에 의해 실수 $Y$가 있어 $\operatorname{Im} z \ge Y$이면 $|24U(z)| < \varepsilon$이다. 이때 [[complex-exponential-function|복소 지수함수]]의 (5)에 의해
$$
\begin{aligned}
|V(z) - 1| &\le \exp(|24U(z)|) - 1 \\
&\le \exp(\varepsilon) - 1
\end{aligned}
$$
이다. $\varepsilon = 1$일 때를 보면 $V$는 $\infty$에서 유계이므로 $q$-전개를 갖는다. 같은 (6)의 (iii)을 $V$에 쓰면 허수부가 충분히 큰 $z$에서 $|V(z) - V(\infty)| < \varepsilon$이기도 하므로 $|V(\infty) - 1| < \varepsilon + \exp(\varepsilon) - 1$이다. 실수의 지수함수는 $0$에서 연속이고 $\exp(0) = 1$이므로 $\varepsilon$을 작게 잡으면 오른쪽은 얼마든지 작아진다. 따라서 $V(\infty) = 1$이다.

$z$에서의 값이 $q$인 함수는 $q$-전개를 갖고 그 계수는 $1$번째만 $1$, 나머지는 $0$이다([[q-expansion|주기함수의 q-전개]]의 (5)). [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (1)의 (ii)에 의해 두 함수의 곱 $\mathbf{\Delta}$는 $q$-전개를 갖고, $V$의 계수를 $(v_n)_{n \ge 0}$이라 하면 $\mathbf{\Delta}$의 상수항은 $0$, $n \ge 1$에서 $n$번째 계수는 $v_{n-1}$이다. $v_0 = V(\infty) = 1$이므로 $q$의 계수는 $1$이고 $\operatorname{ord}_\infty(\mathbf{\Delta}) = 1$이다.

**3의 증명.** [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (2)의 (ii)에 의해 $(\mathbf{D}U)(z) = \sum_{n=1}^{\infty} \sigma_1(n)q^n$이다. $2\pi i z - 24U(z)$의 도함수를 $2\pi i$로 나누면
$$
1 - 24\,(\mathbf{D}U)(z) = \mathbf{E}_2(z)
$$
이다. $\exp' = \exp$이므로([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)) [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 $\mathbf{\Delta}'(z) = 2\pi i\,\mathbf{E}_2(z)\,\mathbf{\Delta}(z)$이다.

**4의 증명.** $z$를 $-\overline{z}$로 바꾸면 $2\pi i z$는 $\overline{2\pi i z}$로, $q$는 $\overline{q}$로 바뀐다. $\sigma_1(n)/n$은 실수이므로 [[complex-series|복소 급수]]의 (6)에 의해 $U(-\overline{z}) = \overline{U(z)}$이고, [[complex-exponential-function|복소 지수함수]]의 (4)에 의해 $\mathbf{\Delta}(-\overline{z}) = \overline{\mathbf{\Delta}(z)}$이다. $z = it$이면 $2\pi i z = -2\pi t$와 $U(it)$는 실수이므로 $\mathbf{\Delta}(it)$는 실수의 지수함수의 값이고 양수이다([[complex-exponential-function|복소 지수함수]]의 (2)).
:::

## 예시와 반례

:::example[$z = i$에서의 값]
$q = \exp(-2\pi)$는 약 $0.00186744$이고 $U(i) = q + \frac32 q^2 + \frac43 q^3 + \cdots$은 약 $0.00187268$입니다. $\exp(-24U(i))$는 약 $0.956051$이므로 $\mathbf{\Delta}(i)$는 약 $0.00178537$입니다. $q$보다 $4$퍼센트 남짓 작습니다.
:::

:::counterexample[$\rho = \exp(2\pi i/3)$에서의 부호]
$\mathbf{\Delta}$가 허수축에서 양수라고 해서 다른 곳에서도 양의 실수인 것은 아닙니다. $\rho = \frac{-1 + \sqrt3\,i}{2}$이면 $q = \exp(-\pi i - \sqrt3\,\pi) = -\exp(-\sqrt3\,\pi)$는 음의 실수이고 $U(\rho)$는 실수이므로 $\mathbf{\Delta}(\rho) = q\exp(-24U(\rho))$는 음의 실수입니다. 그 값은 약 $-0.00480514$입니다.
:::

## 확인 질문

:::check[지수를 반으로 줄인 함수 $f(z) = \exp\bigl(\pi i z - 12\sum_{n=1}^{\infty} \frac{\sigma_1(n)}{n}q^n\bigr)$은 주기가 $1$인가?]
아닙니다. $z$를 $z + 1$로 바꾸면 급수는 그대로이고 $\pi i z$는 $\pi i z + \pi i$가 되므로 $f(z + 1) = -f(z)$입니다. $f(z) \ne 0$이므로 $f(z + 1) \ne f(z)$입니다. $f^2 = \mathbf{\Delta}$이고 $f$의 주기는 $2$입니다.
:::

:::check[$\mathbf{\Delta}$의 도함수가 $0$이 되는 점은 어떤 점인가?]
(1)과 (3)에 의해 $\mathbf{\Delta}'(z) = 0$인 것은 정확히 $\mathbf{E}_2(z) = 0$일 때입니다. $\mathbf{\Delta}(z)$가 $0$이 아니기 때문입니다.
:::
