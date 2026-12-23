---
title: 라마누잔의 합동식
title_en: Ramanujan's Congruence Modulo 691
aliases: [τ 와 σ₁₁ 의 합동, 법 691 의 합동식, Ramanujan congruence, tau congruence modulo 691]
kind: theorem
field: number-theory
msc: ["11F33", "11F30", "11A07"]
level: undergrad
proof: full
summary: "모든 자연수 n 에서 τ(n) 과 n 의 약수의 11제곱의 합 σ₁₁(n) 은 법 691 로 합동이다. 무게 12 인 두 모듈러 형식 𝐄₁₂ 와 𝐄₄³ 의 차가 𝚫 의 상수배라는 것과, 𝐄₁₂ 의 계수의 분모에 소수 691 이 나타난다는 것에서 나온다."
requires: [ramanujan-tau-function, divisor-power-sums, congruence-modulo-n, modular-discriminant, q-expansion-of-eisenstein-series, discriminant-from-e4-and-e6, products-of-modular-forms, eisenstein-series-examples, cusp-forms-are-multiples-of-discriminant, operations-on-q-expansions, euclids-lemma, prime-number, divisibility, modular-form, q-expansion]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.4절 Fourier Expansions, p.17; 3.6절 The Ramanujan Delta Function, Exercise 3.20, p.20"
    checked: original
    note: "출처는 이 절에서 E₁₂ = (441E₄³ + 250E₆²)/691 을 적는다. (1)의 등식은 이 식의 E₆² 을 1728Δ = E₄³ − E₆² 으로 바꾼 것과 같다. Exercise 3.20 의 3 은 τ(n) 과 약수의 거듭제곱의 합 사이의, 법이 다른 합동식 둘을 다른 등식에서 얻게 한다. 같은 식의 E₄³ 을 E₆² + 1728Δ 로 바꾸면 확인 질문 '증명에서 $\\mathbf{E}_4^3$ 대신 $\\mathbf{E}_6^2$을 써도 되는가?'의 등식이 된다."
  - ref: stein-modular-forms
    loc: "2.1.2소절 Fourier Expansions of Eisenstein Series, p.16; 2.8절 Exercise 2.7, p.33 과 그 풀이, p.194"
    checked: original
    note: "상수항을 1 로 맞춘 아이젠슈타인 급수의 계수가 늘 정수인지를 묻는다. 풀이는 k = 12 에서 q 의 계수가 65520/691 이라 정수가 아니라고 답한다. 이 수의 분모가 (2)의 법이다. p.16 의 표에 B₁₂ = −691/2730 이 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\boldsymbol{\tau}(n)$은 [[ramanujan-tau-function|라마누잔 τ 함수]], 약수의 $11$제곱의 합 $\sigma_{11}(n)$은 [[divisor-power-sums|약수의 거듭제곱의 합]], 합동은 [[congruence-modulo-n|합동 (mod n)]]의 것이다. 함수 $\mathbf{\Delta}$는 [[modular-discriminant|모듈러 판별식]], 정규화한 아이젠슈타인 급수 $\mathbf{E}_4$, $\mathbf{E}_{12}$는 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 것이다. $\boldsymbol{\tau}(n)$은 정수이다([[discriminant-from-e4-and-e6|1728Δ = E₄³ − E₆²]]의 (2)).

1. (무게 $12$의 등식)
   $$
   691\,\mathbf{E}_{12} = 691\,\mathbf{E}_4^3 - 432000\,\mathbf{\Delta}
   $$
   이다.
2. (**라마누잔의 합동식**) 모든 자연수 $n$에서
   $$
   \boldsymbol{\tau}(n) \equiv \sigma_{11}(n) \pmod{691}
   $$
   이다.
3. (소수에서) 모든 소수 $p$에서 $\boldsymbol{\tau}(p) \equiv 1 + p^{11} \pmod{691}$이다.
:::

:::english
$\boldsymbol{\tau}(n)$ is that of the entry on Ramanujan's $\tau$ function, the sum $\sigma_{11}(n)$ of the $11$th powers of the divisors that of the entry on sums of powers of divisors, and congruence that of the entry on congruence modulo $n$. The function $\mathbf{\Delta}$ is that of the entry on the modular discriminant, and the normalized Eisenstein series $\mathbf{E}_4$, $\mathbf{E}_{12}$ are those of the entry on the $q$-expansion of Eisenstein series. The $\boldsymbol{\tau}(n)$ are integers (by (2) of the entry on $1728\mathbf{\Delta} = \mathbf{E}_4^3 - \mathbf{E}_6^2$).

1. (An identity in weight $12$)
   $$
   691\,\mathbf{E}_{12} = 691\,\mathbf{E}_4^3 - 432000\,\mathbf{\Delta}.
   $$
2. (**Ramanujan's congruence**) For every natural number $n$
   $$
   \boldsymbol{\tau}(n) \equiv \sigma_{11}(n) \pmod{691}.
   $$
3. (At primes) For every prime $p$, $\boldsymbol{\tau}(p) \equiv 1 + p^{11} \pmod{691}$.
:::

## 직관

$\boldsymbol{\tau}(2) = -24$와 $\sigma_{11}(2) = 2049$는 전혀 닮지 않았지만 차가 $2073 = 3 \cdot 691$입니다. 이런 일이 모든 $n$에서 일어납니다.

$691$은 $\mathbf{E}_{12}$의 계수의 분모에서 옵니다. $\mathbf{E}_{12}$는 $\sigma_{11}(n)$을 계수로 담고 있고 $\mathbf{\Delta}$는 $\boldsymbol{\tau}(n)$을 담고 있습니다. 무게 $12$인 공간은 좁아서 $\mathbf{E}_{12}$, $\mathbf{E}_4^3$, $\mathbf{\Delta}$ 사이에 관계식이 있습니다. 분모 $691$을 없애려고 양변에 $691$을 곱하면, 계수가 정수인 $\mathbf{E}_4^3$은 $691$의 배수만 보태므로 법 $691$에서 사라집니다. 남는 두 항에는 $\sigma_{11}(n)$과 $\boldsymbol{\tau}(n)$이 있고, 앞에 붙은 수 $65520$과 $-432000$은 법 $691$로 합동이며 $691$의 배수가 아닙니다. 그래서 그 수를 지울 수 있습니다.

## 증명

:::idea
$\mathbf{E}_{12} - \mathbf{E}_4^3$은 무게 $12$인 첨점 형식이므로 $\mathbf{\Delta}$의 상수배이다. $q$의 계수로 상수를 정하고, $q^n$의 계수를 법 $691$로 본다.
:::

:::hint
$n$번째 계수를 견주면 $65520\bigl(\sigma_{11}(n) - \boldsymbol{\tau}(n)\bigr)$이 $691$의 배수라는 식이 나온다. $691$은 소수이고 $65520$을 나누지 않는다.
:::

:::proof
**1의 증명.** $\mathbf{E}_{12}$와 $\mathbf{E}_4^3$은 $\mathbf{M}_{12}$의 원소이고([[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (3)) 상수항이 $1$이므로 $g = \mathbf{E}_{12} - \mathbf{E}_4^3 \in \mathbf{S}_{12}$이다. $\mathbf{E}_{12}$의 $q$의 계수는 $65520/691$이고(아이젠슈타인 급수의 q-전개의 (5)), $\mathbf{E}_4^3$의 $q$의 계수는 $720$이다([[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (2)). [[cusp-forms-are-multiples-of-discriminant|첨점 형식은 Δ 의 배수]]의 (4)에 의해 $g = \bigl(\tfrac{65520}{691} - 720\bigr)\mathbf{\Delta}$이고, $65520 - 691 \cdot 720 = 65520 - 497520 = -432000$이다.

**2의 증명.** $\mathbf{E}_4^3$의 $q^n$의 계수를 $e_n$이라 하자. $\mathbf{E}_4$의 계수가 정수이므로 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (1)의 (ii)에 의해 $e_n$은 정수이다. (1)의 양변의 $q^n$의 계수를 견주면
$$
\begin{aligned}
&65520\,\sigma_{11}(n) \\
&\quad = 691\,e_n - 432000\,\boldsymbol{\tau}(n)
\end{aligned}
$$
이다. 양변에서 $65520\,\boldsymbol{\tau}(n)$을 빼고 $432000 + 65520 = 691 \cdot 720$을 쓰면
$$
\begin{aligned}
&65520\bigl(\sigma_{11}(n) - \boldsymbol{\tau}(n)\bigr) \\
&\quad = 691\bigl(e_n - 720\,\boldsymbol{\tau}(n)\bigr)
\end{aligned}
$$
이다. 따라서 $691$은 왼쪽을 나눈다.

$691$은 소수이다. 소수가 아니라면 $691 = ab$, $2 \le a \le b$인 정수 $a$, $b$가 있고 $a^2 \le 691 < 27^2 = 729$이므로 $a < 27$이다. $a$를 나누는 소수는 $2$, $3$, $5$, $7$, $11$, $13$, $17$, $19$, $23$ 가운데 하나이고 $691$도 나눈다. 그러나 $691$을 이 아홉 소수로 나눈 나머지는 차례로 $1$, $1$, $1$, $5$, $9$, $2$, $11$, $7$, $1$이다.

$65520 = 691 \cdot 94 + 566$이므로 $691 \nmid 65520$이다. [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $691 \mid \sigma_{11}(n) - \boldsymbol{\tau}(n)$이다.

**3의 증명.** $\sigma_{11}(p) = 1 + p^{11}$이다(약수의 거듭제곱의 합의 (3)).
:::

## 예시와 반례

:::example[$n = 3$과 $n = 4$]
$\sigma_{11}(3) - \boldsymbol{\tau}(3) = 177148 - 252 = 176896 = 691 \cdot 256$입니다. $\sigma_{11}(4) = 1 + 2^{11} + 4^{11} = 4196353$이고 $\boldsymbol{\tau}(4) = -1472$이므로 차는 $4197825 = 691 \cdot 6075$입니다.
:::

:::counterexample[법 $691^2$과 $n = 2$]
(2)의 법을 $691^2$으로 바꾸면 $n = 2$에서 성립하지 않습니다. $\sigma_{11}(2) - \boldsymbol{\tau}(2) = 2049 + 24 = 2073 = 3 \cdot 691$은 $691^2 = 477481$의 배수가 아닙니다.
:::

## 확인 질문

:::check[증명에서 $\mathbf{E}_4^3$ 대신 $\mathbf{E}_6^2$을 써도 되는가?]
됩니다. 필요한 것은 $\mathbf{M}_{12}$의 원소이고 상수항이 $1$이며 계수가 모두 정수라는 것뿐입니다. $\mathbf{E}_6^2$의 $q$의 계수는 $-1008$이므로 $691\,\mathbf{E}_{12} = 691\,\mathbf{E}_6^2 + 762048\,\mathbf{\Delta}$이고, 나머지 셈은 같습니다. $762048 = 65520 + 691 \cdot 1008$입니다.
:::

:::check[소수 $1381$에서 (3)은 $\boldsymbol{\tau}(1381)$에 대해 무엇을 말하는가?]
$1381 = 2 \cdot 691 - 1$이므로 $1381 \equiv -1 \pmod{691}$이고 $1 + 1381^{11} \equiv 1 + (-1) = 0$입니다. 그래서 $691$은 $\boldsymbol{\tau}(1381)$을 나눕니다. $1381$이 소수라는 것은 $38^2 = 1444 > 1381$이고 $37$ 이하의 소수가 모두 $1381$을 나누지 않는다는 것으로 확인합니다.
:::
