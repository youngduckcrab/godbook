---
title: 1728Δ = E₄³ − E₆²
title_en: The Discriminant in Terms of E₄ and E₆
aliases: [판별식과 아이젠슈타인 급수, 라마누잔 τ 함수의 값은 정수, "1728𝚫 = 𝐄₄³ − 𝐄₆²", integrality of the tau function]
kind: theorem
field: number-theory
msc: ["11F11"]
level: undergrad
proof: full
summary: "모듈러 판별식은 두 아이젠슈타인 급수로 1728𝚫 = 𝐄₄³ − 𝐄₆² 라고 쓸 수 있다. 오른쪽은 무게 12 인 첨점 형식이고 그런 형식은 𝚫 의 상수배뿐이기 때문이다. 오른쪽의 계수를 정수의 계산으로 살피면 모두 1728 의 배수이고, 따라서 라마누잔 τ 함수의 값은 모두 정수이다."
requires: [divisibility, complex-finite-sum, divisor-power-sums, power-of-a-complex-number, upper-half-plane, q-expansion, operations-on-q-expansions, modular-form, products-of-modular-forms, equivalent-points-in-fundamental-domain, q-expansion-of-eisenstein-series, eisenstein-series-examples, modular-discriminant, ramanujan-tau-function, cusp-forms-are-multiples-of-discriminant]
sources:
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/LevelOne/GradedRing.lean:73–117 (E₄CubeSubE₆SqForm, discriminant_eq_E₄_cube_sub_E₆_sq)"
    checked: original
    note: "(1)의 증명의 길을 여기에서 가져왔다. 𝚫 를 곱으로 먼저 정의해 두고, E₄³ − E₆² 이 첨점 형식이라는 것과 q 의 계수가 1728 이라는 것으로 등식을 얻는다."
  - ref: cohen-introduction-modular-forms
    loc: "3.2절 Basic Results, p.12–13; 3.4절 Fourier Expansions, p.17; 3.6절 The Ramanujan Delta Function, p.20 과 Exercise 3.20, p.20; 3.9절 Modular Functions and Complex Multiplication, p.26, p.28"
    checked: original
    note: "(1)의 등식의 근거이다. 3.6절은 이 등식으로 τ(n) 을 σ₃ 과 σ₅ 의 식으로 나타낼 수 있지만 계산하는 데 좋은 방법은 아니라고 적는다. Exercise 3.20 의 2 의 공식에 나오는 5σ₃(n) + 7σ₅(n) 은 (2)의 증명에 나오는 수와 같다. 3.2절은 ∆ 가 G₄³ 과 G₆² 의 일차결합이라는 것을 공간의 차원에서 먼저 말한다. Exercise 3.20 의 3 은 τ(n) 의 5 와 7 을 법으로 한 합동식이다. 3.9절은 j = E₄³/∆ 로 두고 j(i) = 1728, j((1 + i√3)/2) = 0 을 적는다. 앞의 것은 (3)의 첫째 식과 같은 사실이다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Definition 3, p.6"
    checked: original
    note: "출처는 (1)의 등식을 판별식의 정의로 삼고, 곱의 꼴과 같다는 것을 증명 없이 적는다. 이 사이트에서는 거꾸로 (1)이 정리이다."
  - ref: stein-modular-forms
    loc: "2.1.1절 The Cusp Form ∆, p.14–15; 2.3절 The Miller Basis, Lemma 2.20 의 증명, p.20–21; 2.5절 Computing Hecke Operators, Example 2.38, p.26–27"
    checked: original
    note: "출처는 ∆ 를 G₄ 와 G₆ 의 식으로 정의한다. Lemma 2.20 의 증명은 ∆ 의 계수가 정수라는 것을 쓴다. Example 2.38 은 상수항을 1 로 맞춘 E₄ 와 E₆ 으로 1 + 720q + 179280q² + ⋯ 과 q − 24q² + ⋯ 을 셈한다. 예시 '$q^2$과 $q^3$의 계수로 셈한 $\\boldsymbol{\\tau}(2)$와 $\\boldsymbol{\\tau}(3)$' 의 앞부분과 같은 셈이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
함수 $\mathbf{\Delta} : \mathfrak{H} \to \mathbb{C}$는 [[modular-discriminant|모듈러 판별식]], $\boldsymbol{\tau}(n)$은 [[ramanujan-tau-function|라마누잔 τ 함수]], 정규화한 아이젠슈타인 급수 $\mathbf{E}_4$, $\mathbf{E}_6$은 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 것이다. 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 점 $\rho = \exp(2\pi i/3)$은 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 것이고, 함수의 곱과 거듭제곱은 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 뜻이다.

1. (판별식의 식)
   $$
   1728\,\mathbf{\Delta} = \mathbf{E}_4^3 - \mathbf{E}_6^2
   $$
   이다.
2. ($\boldsymbol{\tau}$의 값은 정수) 모든 자연수 $n$에서 $\boldsymbol{\tau}(n)$은 정수이다. 따라서 $\mathbf{\Delta}$의 $q$-전개의 계수는 모두 정수이다.
3. (두 급수의 영점) $\mathbf{E}_4(z) = \mathbf{E}_6(z) = 0$인 $z \in \mathfrak{H}$는 없다. 특히
   $$
   \begin{aligned}
   \mathbf{E}_4(i)^3 &= 1728\,\mathbf{\Delta}(i) \ne 0, \\
   \mathbf{E}_6(\rho)^2 &= -1728\,\mathbf{\Delta}(\rho) \ne 0
   \end{aligned}
   $$
   이다.
:::

:::english
The function $\mathbf{\Delta} : \mathfrak{H} \to \mathbb{C}$ is that of the entry on the modular discriminant, $\boldsymbol{\tau}(n)$ that of the entry on Ramanujan's tau function, and the normalized Eisenstein series $\mathbf{E}_4$, $\mathbf{E}_6$ those of the entry on the $q$-expansion of Eisenstein series. The upper half-plane $\mathfrak{H}$ is that of its entry, and the point $\rho = \exp(2\pi i/3)$ is that of the entry on equivalent points in the fundamental domain. Products and powers of functions are meant as in the entry on operations on $q$-expansions.

1. (Formula for the discriminant)
   $$
   1728\,\mathbf{\Delta} = \mathbf{E}_4^3 - \mathbf{E}_6^2.
   $$
2. (The values of $\boldsymbol{\tau}$ are integers) For every natural number $n$, $\boldsymbol{\tau}(n)$ is an integer. Hence all coefficients of the $q$-expansion of $\mathbf{\Delta}$ are integers.
3. (Zeros of the two series) There is no $z \in \mathfrak{H}$ with $\mathbf{E}_4(z) = \mathbf{E}_6(z) = 0$. In particular
   $$
   \begin{aligned}
   \mathbf{E}_4(i)^3 &= 1728\,\mathbf{\Delta}(i) \ne 0, \\
   \mathbf{E}_6(\rho)^2 &= -1728\,\mathbf{\Delta}(\rho) \ne 0.
   \end{aligned}
   $$
:::

## 직관

$\mathbf{E}_4^3$과 $\mathbf{E}_6^2$은 둘 다 무게가 $12$이고 상수항이 $1$입니다. 빼면 상수항이 지워져 첨점 형식이 됩니다. 무게 $12$인 첨점 형식은 $\mathbf{\Delta}$의 상수배뿐이므로, 그 상수만 알면 됩니다. $q$의 계수를 보면 $720 - (-1008) = 1728$입니다.

이 등식은 $\mathbf{\Delta}$를 보는 두 방법을 이어 줍니다. 지수함수로 만든 쪽에서는 영점이 없다는 것이 바로 보이지만 계수가 정수인지는 보이지 않습니다. 정의에 $\sigma_1(n)/n$이라는 분수가 들어 있기 때문입니다. 아이젠슈타인 급수로 쓴 쪽에서는 계수가 정수라는 것이 거의 보이지만 영점이 없다는 것은 보이지 않습니다. 같은 함수이므로 두 성질을 모두 갖습니다.

"거의"라고 한 까닭은 $1728$로 나누는 일이 남기 때문입니다. $\mathbf{E}_4^3$의 $q$의 계수 $720$처럼, 따로 보면 $1728$의 배수가 아닌 계수가 있습니다. 두 거듭제곱의 차에서는 나머지가 언제나 지워지고, 그것은 $5d^3 + 7d^5$이 언제나 $12$의 배수라는 작은 사실로 돌아갑니다.

## 증명

$q$-전개를 갖는 함수 $h$의 $n$번째 계수를 $a_n(h)$로 쓴다.

:::idea
(1)은 차가 $\mathbf{S}_{12}$의 원소라는 것과 $q$의 계수 하나로 끝난다. (2)는 $\mathbf{E}_4 = 1 + 240A$, $\mathbf{E}_6 = 1 - 504B$로 두고 (1)의 오른쪽을 펼쳐, $1728$로 나누어떨어지는 것이 바로 보이지 않는 항만 따로 살핀다.
:::

:::hint
$(1 + 240A)^3 - (1 - 504B)^2$을 펼치면 $240^2 \cdot 3$, $240^3$, $504^2$은 $1728$로 나누어떨어지는가?
:::

:::hint
남는 $720A + 1008B = 144(5A + 7B)$에서, 정수 $d$에 대하여 $5d^3 + 7d^5$을 $3$과 $4$로 나눈 나머지를 구해 본다.
:::

:::proof
**1의 증명.** $g = \mathbf{E}_4^3 - \mathbf{E}_6^2$이라 하자. $\mathbf{E}_4^3$과 $\mathbf{E}_6^2$은 $\mathbf{M}_{12}$의 원소이고 상수항이 $1$, $q$의 계수가 각각 $720$, $-1008$이다([[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (2)). 따라서 $g \in \mathbf{M}_{12}$이고([[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (1)) $g(\infty) = 0$이므로 $g \in \mathbf{S}_{12}$이며 $a_1(g) = 1728$이다. [[cusp-forms-are-multiples-of-discriminant|첨점 형식은 Δ 의 배수]]의 (4)에 의해 $g = 1728\,\mathbf{\Delta}$이다.

**2의 증명.** 두 함수 $A = \frac{1}{240}(\mathbf{E}_4 - 1)$과 $B = -\frac{1}{504}(\mathbf{E}_6 - 1)$은 $q$-전개를 갖고, 상수항은 $0$이며 $n \ge 1$에서 $a_n(A) = \sigma_3(n)$, $a_n(B) = \sigma_5(n)$이다([[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (5)). 여기서 $\sigma_3$, $\sigma_5$는 [[divisor-power-sums|약수의 거듭제곱의 합]]의 것이고 그 값은 자연수이다. (1)의 오른쪽은
$$
\begin{aligned}
&(1 + 240A)^3 - (1 - 504B)^2 \\
&\quad = 720A + 172800A^2 \\
&\qquad + 13824000A^3 \\
&\qquad + 1008B - 254016B^2
\end{aligned}
$$
이다. $172800 = 1728 \cdot 100$, $13824000 = 1728 \cdot 8000$, $254016 = 1728 \cdot 147$이다. $A$와 $B$의 계수가 정수이므로 $A^2$, $A^3$, $B^2$의 계수도 정수의 곱의 유한 합, 곧 정수이다([[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (1)의 (ii)). $720 = 144 \cdot 5$이고 $1008 = 144 \cdot 7$이므로, 자연수 $n$에서 어떤 정수 $e_n$이 있어
$$
\begin{aligned}
1728\,\boldsymbol{\tau}(n) &= 144\,\bigl(5\sigma_3(n) + 7\sigma_5(n)\bigr) \\
&\quad + 1728\,e_n
\end{aligned}
$$
이다. $1728 = 144 \cdot 12$이므로 $5\sigma_3(n) + 7\sigma_5(n)$이 $12$의 배수임을 보이면 된다. 이 수는 $n$의 양의 약수 $d$에 걸친 $5d^3 + 7d^5 = d^3(5 + 7d^2)$의 합이므로, 모든 정수 $d$에서 $d^3(5 + 7d^2)$이 $12$의 배수임을 보인다.

- ($3$의 배수) $d$가 $3$의 배수이면 $d^3$이 $3$의 배수이다. 아니면 $d = 3e \pm 1$인 정수 $e$가 있어 $d^2 = 3(3e^2 \pm 2e) + 1$이므로 $5 + 7d^2$은 $12$와 $3$의 배수의 합이고 $3$의 배수이다.
- ($4$의 배수) $d$가 짝수이면 $d^3$이 $8$의 배수이다. $d = 2e + 1$이면 $d^2 = 4(e^2 + e) + 1$이므로 $5 + 7d^2$은 $12$와 $4$의 배수의 합이고 $4$의 배수이다.

어떤 정수가 $3$의 배수이고 $4$의 배수이면 $12$의 배수이다. $N = 4u = 3v$이면 $u = 4u - 3u = 3(v - u)$이므로 $N = 12(v - u)$이기 때문이다. 상수항은 $0$이므로 $\mathbf{\Delta}$의 계수는 모두 정수이다.

**3의 증명.** $\mathbf{\Delta}(z) \ne 0$이므로([[modular-discriminant|모듈러 판별식]]의 (1)) (1)에 의해 $\mathbf{E}_4(z)^3 \ne \mathbf{E}_6(z)^2$이고, 두 값이 함께 $0$일 수 없다. $\mathbf{E}_6(i) = 0$이고 $\mathbf{E}_4(\rho) = 0$이므로(아이젠슈타인 급수의 예의 (4)) (1)에 $z = i$와 $z = \rho$를 넣으면 두 등식을 얻는다.
:::

## 예시와 반례

:::example[$q^2$과 $q^3$의 계수로 셈한 $\boldsymbol{\tau}(2)$와 $\boldsymbol{\tau}(3)$]
[[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (2)에 적힌 계수를 빼면
$$
\begin{aligned}
&179280 - 220752 \\
&\quad = -41472 = 1728 \cdot (-24), \\
&16954560 - 16519104 \\
&\quad = 435456 = 1728 \cdot 252
\end{aligned}
$$
입니다. [[ramanujan-tau-function|라마누잔 τ 함수]]의 (3)에 적힌 $\boldsymbol{\tau}(2) = -24$, $\boldsymbol{\tau}(3) = 252$와 같습니다.
:::

:::counterexample[$1728$로 나누어떨어지지 않는 $720$과 $-1008$]
$\mathbf{E}_4^3$과 $\mathbf{E}_6^2$의 $q$의 계수 $720$과 $-1008$은 어느 쪽도 $1728$의 배수가 아닙니다. 두 수의 차 $1728$만 배수입니다. (2)의 증명에서 $720A$와 $1008B$를 따로 두지 않고 묶어서 살핀 까닭입니다.
:::

## 확인 질문

:::check[$\mathbf{E}_4(i)$와 $\mathbf{\Delta}(i)$ 가운데 하나를 알면 다른 하나를 알 수 있는가?]
그렇습니다. $\mathbf{E}_4(i)$는 $1$보다 큰 실수이고([[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (5)의 (i)) (3)에 의해 $\mathbf{E}_4(i)^3 = 1728\,\mathbf{\Delta}(i)$이므로, $\mathbf{E}_4(i)$는 양수 $1728\,\mathbf{\Delta}(i)$의 세제곱근입니다. $\mathbf{\Delta}(i)$는 약 $0.00178537$이고 $1728$을 곱하면 약 $3.08512$, 그 세제곱근은 약 $1.45576$입니다.
:::

:::check[(1)을 $\mathbf{\Delta}$의 정의로 삼으면 (2)의 증명은 달라지는가?]
계산은 그대로입니다. (2)의 증명이 쓰는 것은 (1)의 등식과 두 아이젠슈타인 급수의 계수뿐입니다. 달라지는 것은 (3)입니다. $\mathbf{\Delta}$에 영점이 없다는 것을 지수함수의 성질로 바로 알 수 없으므로 따로 증명해야 합니다.
:::
