---
title: Δ 는 무게 12 인 첨점 형식
title_en: The Discriminant Is a Cusp Form of Weight Twelve
aliases: [모듈러 판별식의 변환식, 판별식의 무게, weight of the discriminant, "Δ(−1/z) = z¹²Δ(z)"]
kind: theorem
field: number-theory
msc: ["11F11"]
level: undergrad
proof: full
summary: "𝚫(−1/z) = z¹²𝚫(z) 이고 𝚫 는 무게 12 인 첨점 형식이다. 두 변의 로그 도함수가 𝐄₂ 의 변환식에 의해 같으므로 두 변의 비는 상수이고, z = i 에서 그 상수가 1 이다. 상반평면에 영점이 없는, 상수함수가 아닌 모듈러 형식의 예이다."
requires: [definition-of-pi, complex-field, power-of-a-complex-number, complex-derivative, complex-derivative-rules, zero-derivative-on-a-region, upper-half-plane, modular-group-is-a-free-product, two-generators-of-sl2z, moebius-action-on-upper-half-plane, q-expansion, operations-on-q-expansions, modular-form, products-of-modular-forms, weight-two-eisenstein-series, transformation-of-weight-two-eisenstein-series, modular-discriminant]
sources:
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/Discriminant.lean:72–105 (logDeriv_eta_comp_eq_logDeriv_csqrt_eta, eta_comp_eqOn_const_mul_csqrt_eta), 130–148 (eta_comp_eq_csqrt_I_inv, discriminant_S_invariant), 248 (CuspForm.discriminant)"
    checked: original
    note: "증명의 길을 여기에서 가져왔다. 출처는 에타 함수 η(−1/z) 와 √z·η(z) 의 로그 도함수가 𝐄₂ 의 변환식 때문에 같다는 것을 보이고, 상수를 z = i 에서 정한 뒤 24제곱한다. 이 항목은 𝚫 의 로그 도함수에 바로 같은 논법을 써서 제곱근을 거치지 않는다."
  - ref: cohen-introduction-modular-forms
    loc: "3.6절, Theorem 3.21 의 증명의 뒷부분, p.21–22; 3.7절 Product Expansions and the Dedekind Eta Function, p.23"
    checked: original
    note: "출처도 곱 R(τ) 의 로그 도함수와 𝐄₂ 의 변환식을 견주어 적분한다. 아무 γ 에서 한꺼번에 견주고, 적분 상수가 1 인 까닭은 따로 적지 않는다. 이 항목은 S 에서만 견주고 z = i 를 넣어 상수를 정한다. 3.7절은 η 의 변환식에 남는 상수를 η(i) ≠ 0 이라는 것과 τ = i 를 넣는 것으로 정한다. 이 항목이 상수를 정하는 방법과 같다."
  - ref: stein-modular-forms
    loc: "2.1.1절 The Cusp Form ∆, p.14–15"
    checked: original
    note: "출처는 (60G₄)³ − 27(140G₆)² 이 무게가 12 이고 상수항이 0 이라는 것으로 첨점 형식임을 보인다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Definition 3 과 그 앞의 글, p.6"
    checked: original
    note: "출처는 E₄³ 과 E₆² 이 모두 무게 12 이고 상수항이 같다는 것으로 (E₄³ − E₆²)/1728 이 첨점 형식이라 하고, 이 함수를 판별식으로 정의한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
함수 $\mathbf{\Delta} : \mathfrak{H} \to \mathbb{C}$는 [[modular-discriminant|모듈러 판별식]], 모듈러 형식과 첨점 형식, $\mathbf{M}_k$와 $\mathbf{S}_k$는 [[modular-form|모듈러 형식과 첨점 형식]], $\infty$에서의 차수 $\operatorname{ord}_\infty$는 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 것이다. 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 군 $SL_2(\mathbb{Z})$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 아랫줄은 [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]], 작용 $\gamma \cdot z$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 것이다.

다음이 성립한다. 아래에서 $z \in \mathfrak{H}$이다.

1. ($S$에서의 등식) $\mathbf{\Delta}(-1/z) = z^{12}\,\mathbf{\Delta}(z)$이다.
2. (첨점 형식) $\mathbf{\Delta} \in \mathbf{S}_{12}$이다. 곧 $\mathbf{\Delta}$는 무게 $12$인 첨점 형식이고, $\gamma \in SL_2(\mathbb{Z})$의 아랫줄이 $(c, d)$이면
   $$
   \mathbf{\Delta}(\gamma \cdot z) = (cz + d)^{12}\,\mathbf{\Delta}(z)
   $$
   이다.
3. (허수축에서) $t$가 양의 실수이면 $\mathbf{\Delta}(i/t) = t^{12}\,\mathbf{\Delta}(it)$이다.
4. (거듭제곱) $0$ 이상인 모든 정수 $m$에서 $\mathbf{\Delta}^m \in \mathbf{M}_{12m}$이고 $\operatorname{ord}_\infty(\mathbf{\Delta}^m) = m$이며, $\mathbf{\Delta}^m$의 모든 값은 $0$이 아니다. $m \ge 1$이면 $\mathbf{\Delta}^m \in \mathbf{S}_{12m}$이다.
:::

:::english
The function $\mathbf{\Delta} : \mathfrak{H} \to \mathbb{C}$ is that of the entry on the modular discriminant; modular forms, cusp forms, $\mathbf{M}_k$ and $\mathbf{S}_k$ are those of the entry on modular forms, and the order at infinity $\operatorname{ord}_\infty$ is that of the entry on operations on $q$-expansions. The upper half-plane $\mathfrak{H}$ is that of the entry on it, the group $SL_2(\mathbb{Z})$ that of the entry on the modular group as a free product, the bottom row that of the entry on two matrices of $SL_2(\mathbb{Z})$, and the action $\gamma \cdot z$ that of the entry on the action on the upper half-plane.

The following hold. Below, $z \in \mathfrak{H}$.

1. (Equation for $S$) $\mathbf{\Delta}(-1/z) = z^{12}\,\mathbf{\Delta}(z)$.
2. (Cusp form) $\mathbf{\Delta} \in \mathbf{S}_{12}$. That is, $\mathbf{\Delta}$ is a cusp form of weight $12$, and if $\gamma \in SL_2(\mathbb{Z})$ has bottom row $(c, d)$, then
   $$
   \mathbf{\Delta}(\gamma \cdot z) = (cz + d)^{12}\,\mathbf{\Delta}(z).
   $$
3. (On the imaginary axis) If $t$ is a positive real number, then $\mathbf{\Delta}(i/t) = t^{12}\,\mathbf{\Delta}(it)$.
4. (Powers) For every integer $m \ge 0$ we have $\mathbf{\Delta}^m \in \mathbf{M}_{12m}$, $\operatorname{ord}_\infty(\mathbf{\Delta}^m) = m$, and no value of $\mathbf{\Delta}^m$ is $0$. If $m \ge 1$, then $\mathbf{\Delta}^m \in \mathbf{S}_{12m}$.
:::

## 직관

$\mathbf{\Delta}$는 $\mathbf{E}_2$를 로그 도함수로 갖도록 만든 함수입니다. 그러니 $\mathbf{E}_2$의 변환식은 $\mathbf{\Delta}$의 변환식을 미분한 모습이어야 합니다. $\mathbf{E}_2(-1/z)$에 남던 항 $\frac{12z}{2\pi i}$를 $2\pi i z^{-2}$과 곱하면 $\frac{12}{z}$가 되는데, 이것은 바로 $z^{12}$의 로그 도함수입니다. $\mathbf{E}_2$에서는 규칙을 깨뜨리던 항이 $\mathbf{\Delta}$에서는 무게 $12$가 됩니다. 무게 $12$의 $12$는 $\mathbf{E}_2$의 변환식에 있는 $12$입니다.

미분한 식이 같다는 것은 두 함수의 비가 상수라는 것까지만 말합니다. 상수가 $1$이라는 것은 $-1/z = z$인 점 $z = i$에서 정해집니다. 이때 $\mathbf{\Delta}(i) \ne 0$이 필요합니다.

## 증명

:::idea
$h(z) = z^{-12}\mathbf{\Delta}(-1/z)$의 도함수를 $\mathbf{E}_2$의 변환식으로 셈하면 $h' = 2\pi i\,\mathbf{E}_2 h$이다. $\mathbf{\Delta}$도 같은 식을 만족하므로 $h/\mathbf{\Delta}$의 도함수는 $0$이다.
:::

:::hint
$z$에서의 값이 $-1/z$인 함수의 도함수는 $1/z^2$입니다.
:::

:::hint
$z = i$를 넣을 때 $i^{-12} = 1$입니다.
:::

:::proof
**1의 증명.** $z$에서의 값이
$$
h(z) = z^{-12}\,\mathbf{\Delta}(-1/z)
$$
인 함수 $h : \mathfrak{H} \to \mathbb{C}$를 생각한다. $z \in \mathfrak{H}$이면 $z \ne 0$이고 $-1/z \in \mathfrak{H}$이다. [[modular-discriminant|모듈러 판별식]]의 (1)과 [[complex-derivative-rules|복소 미분의 법칙]]의 (2), (4)의 (ii), (5)에 의해 $h$는 정칙이고, $-1/z$의 도함수가 $z^{-2}$이므로
$$
\begin{aligned}
h'(z) &= -12z^{-13}\,\mathbf{\Delta}(-1/z) \\
&\quad + z^{-12} \cdot z^{-2}\,\mathbf{\Delta}'(-1/z)
\end{aligned}
$$
이다. [[modular-discriminant|모듈러 판별식]]의 (3)을 점 $-1/z$에서 쓰면 $\mathbf{\Delta}'(-1/z) = 2\pi i\,\mathbf{E}_2(-1/z)\,\mathbf{\Delta}(-1/z)$이므로
$$
\begin{aligned}
&h'(z) = h(z) \\
&\quad \cdot \Bigl(-\frac{12}{z} + 2\pi i\,z^{-2}\,\mathbf{E}_2(-1/z)\Bigr)
\end{aligned}
$$
이다. [[transformation-of-weight-two-eisenstein-series|E₂ 의 변환식]]의 (1)에 의해
$$
2\pi i\,z^{-2}\,\mathbf{E}_2(-1/z) = 2\pi i\,\mathbf{E}_2(z) + \frac{12}{z}
$$
이므로 $h'(z) = 2\pi i\,\mathbf{E}_2(z)\,h(z)$이다. $\mathbf{\Delta}'(z) = 2\pi i\,\mathbf{E}_2(z)\,\mathbf{\Delta}(z)$이고 $\mathbf{\Delta}$의 모든 값은 $0$이 아니므로([[modular-discriminant|모듈러 판별식]]의 (1)), [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)에 의해 $h/\mathbf{\Delta}$는 $\mathfrak{H}$ 위의 정칙함수이고
$$
\Bigl(\frac{h}{\mathbf{\Delta}}\Bigr)' = \frac{h'\,\mathbf{\Delta} - h\,\mathbf{\Delta}'}{\mathbf{\Delta}^2} = 0
$$
이다. $\mathfrak{H}$는 영역이므로([[upper-half-plane|상반평면]]의 (1)) [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (3)에 의해 $h/\mathbf{\Delta}$는 상수이다. $-1/i = i$이고 $i^{-12} = 1$이므로 $h(i) = \mathbf{\Delta}(i) \ne 0$이고 그 상수는 $1$이다. 따라서 $h = \mathbf{\Delta}$이고, 양변에 $z^{12}$을 곱하면 (1)이다.

**2의 증명.** $\mathbf{\Delta}$는 정칙이고 $\mathbf{\Delta}(z + 1) = \mathbf{\Delta}(z)$이며([[modular-discriminant|모듈러 판별식]]의 (1)), (1)과 함께 무게 $12$의 (M1)과 (M2)를 만족한다. [[modular-discriminant|모듈러 판별식]]의 (2)에 의해 $q$-전개를 가지므로 $\infty$에서 유계이고 $\mathbf{\Delta}(\infty) = 0$이다. 따라서 $\mathbf{\Delta} \in \mathbf{S}_{12}$이다. 나머지는 [[modular-form|모듈러 형식과 첨점 형식]]의 (1)이다.

**3의 증명.** [[modular-form|모듈러 형식과 첨점 형식]]의 (3)에 의해 $\mathbf{\Delta}(i/t) = (it)^{12}\,\mathbf{\Delta}(it)$이고 $i^{12} = 1$이다.

**4의 증명.** [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (2)에 의해 $\mathbf{\Delta}^m \in \mathbf{M}_{12m}$이다. $\operatorname{ord}_\infty(\mathbf{\Delta}) = 1$이므로 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (5)의 (iii)에 의해 $\operatorname{ord}_\infty(\mathbf{\Delta}^m) = m$이다. $0$이 아닌 복소수의 거듭제곱은 $0$이 아니므로 값은 모두 $0$이 아니다. $m \ge 1$이면 $\infty$에서의 차수가 $1$ 이상이므로 상수항이 $0$이고 $\mathbf{\Delta}^m \in \mathbf{S}_{12m}$이다.
:::

## 예시와 반례

:::example[$\mathbf{\Delta}(i/2)$와 $\mathbf{\Delta}(2i)$]
(3)에 $t = 2$를 넣으면 $\mathbf{\Delta}(i/2) = 2^{12}\,\mathbf{\Delta}(2i) = 4096\,\mathbf{\Delta}(2i)$입니다. $\mathbf{\Delta}(2i)$는 약 $3.48705 \cdot 10^{-6}$이고 $\mathbf{\Delta}(i/2)$는 약 $0.0142830$입니다. $\operatorname{Im} z$가 작은 점에서의 값을 $\operatorname{Im} z$가 큰 점에서의 값으로 바꾸어 셈할 수 있습니다.
:::

:::counterexample[곱을 빼고 $q$만 남긴 함수]
$g(z) = \exp(2\pi i z)$도 정칙이고 주기가 $1$이며 영점이 없고 상수항이 $0$입니다. 그러나 $z = 2i$에서 $g(-1/z) = g(i/2) = \exp(-\pi)$는 약 $0.0432$이고 $z^{12}g(z) = 4096\exp(-4\pi)$는 약 $0.0143$이므로 $g$는 무게 $12$인 모듈러 형식이 아닙니다. (1)이 성립하려면 $q$에 $\exp\bigl(-24\sum_{n=1}^{\infty} \frac{\sigma_1(n)}{n}q^n\bigr)$이 곱해져 있어야 합니다.
:::

## 확인 질문

:::check[정수 $k$에 대하여 무게 $k$인 모듈러 형식 $f$의 모든 값이 $0$이 아니면 $k$는 무엇의 배수인가?]
$12$의 배수입니다. $S \cdot i = i$이므로 $f(i) = i^k f(i)$이고 $f(i) \ne 0$이면 $i^k = 1$, 곧 $4 \mid k$입니다. $\rho = \exp(2\pi i/3)$에서는 $f(\rho) = f(\rho + 1) = f(-1/\rho) = \rho^k f(\rho)$이므로 $\rho^k = 1$, 곧 $3 \mid k$입니다. $\mathbf{\Delta}$는 무게가 $12$인 그런 예입니다.
:::

:::check[증명에서 $\mathbf{\Delta}(i) \ne 0$은 어디에 쓰이는가?]
두 곳입니다. 하나는 $h/\mathbf{\Delta}$를 만들 때이고(모든 점에서 $0$이 아니어야 합니다), 다른 하나는 $h(i) = \mathbf{\Delta}(i)$에서 상수가 $1$이라고 말할 때입니다. $\mathbf{\Delta}(i)$가 $0$이라면 $h(i) = C\,\mathbf{\Delta}(i)$는 모든 $C$에서 성립해 $C$를 정하지 못합니다.
:::
