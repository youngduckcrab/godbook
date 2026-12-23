---
title: 약수의 거듭제곱의 합의 항등식
title_en: Convolution Identities for Divisor Power Sums
aliases: [σ₃ 과 σ₇ 의 항등식, 약수의 합의 합성곱 항등식, convolution identities for divisor sums, "σ₇(n) = σ₃(n) + 120 Σ σ₃(m)σ₃(n−m)"]
kind: theorem
field: number-theory
msc: ["11F11"]
level: undergrad
proof: full
summary: "약수의 세제곱의 합, 다섯제곱의 합, 일곱제곱의 합, 아홉제곱의 합, 열세제곱의 합 사이에 모든 자연수에서 성립하는 등식 네 개를 증명한다. 정수에 관한 등식이지만 증명은 무게 8, 10, 14 인 모듈러 형식의 공간이 1차원이라는 것뿐이다. 아이젠슈타인 급수의 곱의 등식에서 계수를 견주면 된다."
requires: [divisibility, even-and-odd, complex-finite-sum, divisor-power-sums, q-expansion, operations-on-q-expansions, modular-form, q-expansion-of-eisenstein-series, eisenstein-series-examples, modular-discriminant, cusp-forms-are-multiples-of-discriminant, modular-forms-of-small-weight]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "2절 Elliptic Functions, Proposition 2.4 와 그 뒤의 글, p.8; 3.4절 Fourier Expansions, p.17, Exercise 3.14, p.17"
    checked: original
    note: "(1)의 진술과 증명의 근거이다. 출처는 σ₃(0) = 1/240 이라는 약속을 두고 곱의 계수를 한 줄로 적으며, 모듈러 형식을 쓰지 않고 직접 증명하는 것은 어렵지만 불가능하지는 않다고 적는다. Exercise 3.14 는 E₁₀ = E₄E₆ 으로 σ₉ 의 비슷한 식을 찾으라는 문제이고, 답이 (2)이다. p.8 의 G₈ = 3G₄²/7 과 G₁₀ = 5G₄G₆/11 은 ℘ 함수의 미분방정식에서 얻은 것이고, 상수항을 1 로 맞추면 (1)과 (2)의 증명에 쓰는 두 등식이다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Proposition 5, p.8"
    checked: original
    note: "(1)과 같은 진술이고, E₈ = E₄² 에서 바로 따른다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
자연수 $r$, $n$에 대하여 $\sigma_r(n)$은 [[divisor-power-sums|약수의 거듭제곱의 합]]의 것, 곧 $n$의 양의 약수 $d$ 전체에 걸친 $d^r$의 합이다. 합 $\sum_{m=1}^{n-1}$은 [[complex-finite-sum|복소수의 유한 합]]의 것이고, $n = 1$이면 빈 합 $0$이다.

모든 자연수 $n$에서 다음이 성립한다.

1. ($\sigma_7$)
   $$
   \begin{aligned}
   &\sigma_7(n) \\
   &\quad = \sigma_3(n) \\
   &\quad + 120 \sum_{m=1}^{n-1} \sigma_3(m)\,\sigma_3(n - m)
   \end{aligned}
   $$
   이다.
2. ($\sigma_9$)
   $$
   \begin{aligned}
   &11\,\sigma_9(n) \\
   &\quad = 21\,\sigma_5(n) - 10\,\sigma_3(n) \\
   &\quad + 5040 \sum_{m=1}^{n-1} \sigma_3(m)\,\sigma_5(n - m)
   \end{aligned}
   $$
   이다.
3. ($\sigma_{13}$의 두 식)
   $$
   \begin{aligned}
   &\sigma_{13}(n) \\
   &\quad = 21\,\sigma_5(n) - 20\,\sigma_7(n) \\
   &\ \ + 10080 \sum_{m=1}^{n-1} \sigma_5(m)\,\sigma_7(n - m), \\
   &\sigma_{13}(n) \\
   &\quad = 11\,\sigma_9(n) - 10\,\sigma_3(n) \\
   &\ \ + 2640 \sum_{m=1}^{n-1} \sigma_3(m)\,\sigma_9(n - m)
   \end{aligned}
   $$
   이다.
4. (배수) $\sigma_7(n) - \sigma_3(n)$은 $120$의 배수이고, $11\,\sigma_9(n) - 21\,\sigma_5(n) + 10\,\sigma_3(n)$은 $5040$의 배수이다.
:::

:::english
For natural numbers $r$, $n$, $\sigma_r(n)$ is that of the entry on divisor power sums, that is, the sum of $d^r$ over all positive divisors $d$ of $n$. The sum $\sum_{m=1}^{n-1}$ is that of the entry on finite sums of complex numbers; for $n = 1$ it is the empty sum $0$.

The following hold for every natural number $n$.

1. ($\sigma_7$)
   $$
   \begin{aligned}
   &\sigma_7(n) \\
   &\quad = \sigma_3(n) \\
   &\quad + 120 \sum_{m=1}^{n-1} \sigma_3(m)\,\sigma_3(n - m).
   \end{aligned}
   $$
2. ($\sigma_9$)
   $$
   \begin{aligned}
   &11\,\sigma_9(n) \\
   &\quad = 21\,\sigma_5(n) - 10\,\sigma_3(n) \\
   &\quad + 5040 \sum_{m=1}^{n-1} \sigma_3(m)\,\sigma_5(n - m).
   \end{aligned}
   $$
3. (Two formulas for $\sigma_{13}$)
   $$
   \begin{aligned}
   &\sigma_{13}(n) \\
   &\quad = 21\,\sigma_5(n) - 20\,\sigma_7(n) \\
   &\ \ + 10080 \sum_{m=1}^{n-1} \sigma_5(m)\,\sigma_7(n - m), \\
   &\sigma_{13}(n) \\
   &\quad = 11\,\sigma_9(n) - 10\,\sigma_3(n) \\
   &\ \ + 2640 \sum_{m=1}^{n-1} \sigma_3(m)\,\sigma_9(n - m).
   \end{aligned}
   $$
4. (Divisibility) $\sigma_7(n) - \sigma_3(n)$ is a multiple of $120$, and $11\,\sigma_9(n) - 21\,\sigma_5(n) + 10\,\sigma_3(n)$ is a multiple of $5040$.
:::

## 직관

(1)의 왼쪽은 $n$의 약수만 봅니다. 오른쪽의 합은 $n$을 두 자연수의 합 $m + (n - m)$으로 나누는 모든 방법과 그 두 수의 약수를 봅니다. 곱셈으로 정해지는 수가 덧셈으로 나눈 조각들로 셈해지는데, 정의만 보아서는 둘이 왜 맞아떨어지는지 알기 어렵습니다.

모듈러 형식의 말로 바꾸면 까닭이 보입니다. $\sigma_3(n)$들을 계수로 하는 $\mathbf{E}_4$를 제곱하면 곱의 계수로 오른쪽의 합이 나타납니다. 그 결과는 무게 $8$인 모듈러 형식이고, 상수항이 $1$인 그런 형식은 하나뿐입니다. 그런데 $\sigma_7(n)$들을 계수로 하는 $\mathbf{E}_8$도 그런 형식입니다. 두 급수가 같으니 계수도 모두 같습니다.

무한히 많은 $n$에 대한 등식을 한꺼번에 얻었지만 우리가 한 일은 공간의 차원을 센 것입니다.

## 증명

:::idea
$\mathbf{E}_4^2 = \mathbf{E}_8$, $\mathbf{E}_4\mathbf{E}_6 = \mathbf{E}_{10}$, $\mathbf{E}_6\mathbf{E}_8 = \mathbf{E}_4\mathbf{E}_{10} = \mathbf{E}_{14}$의 양변에서 $q^n$의 계수를 견준다.
:::

:::hint
$\bigl(1 + 240\sum_{n=1}^{\infty} \sigma_3(n)q^n\bigr)^2$에서 $q^n$의 계수에는 상수항 $1$과 곱해지는 항이 두 번 나온다.
:::

:::proof
$\mathbf{E}_k$는 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 정규화한 아이젠슈타인 급수이다. 두 함수의 $q$-전개의 상수항이 $1$이고 $n \ge 1$에서 $n$번째 계수가 각각 $\alpha\,\sigma_r(n)$, $\beta\,\sigma_s(n)$이라 하자($\alpha$, $\beta$는 상수). 곱의 계수의 식([[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (1)의 (ii))에서 양 끝의 두 항을 떼면, $n \ge 1$에서 곱의 $n$번째 계수는
$$
\begin{aligned}
&\alpha\,\sigma_r(n) + \beta\,\sigma_s(n) \\
&\quad + \alpha\beta \sum_{m=1}^{n-1} \sigma_r(m)\,\sigma_s(n - m)
\end{aligned}
$$
이다. 아래에서 쓰는 계수는 모두 아이젠슈타인 급수의 q-전개의 (5)의 것이고, 함수의 등식은 [[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (6)이다.

**1의 증명.** $\mathbf{E}_4^2 = \mathbf{E}_8$에서 $\alpha = \beta = 240$이고 $\mathbf{E}_8$의 계수는 $480\,\sigma_7(n)$이다. 따라서
$$
\begin{aligned}
&480\,\sigma_7(n) = 480\,\sigma_3(n) \\
&\quad + 57600 \sum_{m=1}^{n-1} \sigma_3(m)\,\sigma_3(n - m)
\end{aligned}
$$
이고, 양변을 $480$으로 나눈다.

**2의 증명.** $\mathbf{E}_4\mathbf{E}_6 = \mathbf{E}_{10}$에서 $\alpha = 240$, $\beta = -504$이고 $\mathbf{E}_{10}$의 계수는 $-264\,\sigma_9(n)$이다. $240 \cdot 504 = 120960$이므로
$$
\begin{aligned}
&-264\,\sigma_9(n) \\
&\quad = 240\,\sigma_3(n) - 504\,\sigma_5(n) \\
&\qquad - 120960 \sum_{m=1}^{n-1} \sigma_3(m)\,\sigma_5(n - m)
\end{aligned}
$$
이고, 양변을 $-24$로 나눈다.

**3의 증명.** $\mathbf{E}_{14}$의 계수는 $-24\,\sigma_{13}(n)$이다. $\mathbf{E}_6\mathbf{E}_8 = \mathbf{E}_{14}$에서는 $\alpha = -504$, $\beta = 480$이고 $504 \cdot 480 = 241920 = 24 \cdot 10080$이다. $\mathbf{E}_4\mathbf{E}_{10} = \mathbf{E}_{14}$에서는 $\alpha = 240$, $\beta = -264$이고 $240 \cdot 264 = 63360 = 24 \cdot 2640$이다. 두 등식의 계수를 $-24$로 나눈다.

**4의 증명.** $\sigma_r(n)$은 자연수이므로 (1)과 (2)의 오른쪽 합은 정수이다. 두 식을 옮겨 적으면 된다.
:::

## 예시와 반례

:::example[$n = 2$와 $n = 3$]
$\sigma_3(1) = 1$, $\sigma_3(2) = 9$, $\sigma_3(3) = 28$입니다. (1)의 오른쪽은 $n = 2$에서 $9 + 120 \cdot 1 = 129$이고 $\sigma_7(2) = 1 + 128 = 129$입니다. $n = 3$에서는 $28 + 120\,(1 \cdot 9 + 9 \cdot 1) = 2188$이고 $\sigma_7(3) = 1 + 2187 = 2188$입니다. (2)는 $n = 2$에서 $11 \cdot 513 = 5643$과 $21 \cdot 33 - 10 \cdot 9 + 5040 \cdot 1 = 5643$으로 맞습니다.
:::

:::counterexample[무게 $12$에서 같은 논법을 쓴 식]
$\mathbf{E}_6^2$과 $\mathbf{E}_{12}$는 무게가 $12$이고 상수항이 $1$입니다. 두 함수가 같다고 하고 $q$의 계수를 견주면 $-1008 = \frac{65520}{691}$이 되어 거짓입니다. $\mathbf{M}_{12}$는 $1$차원이 아니어서 상수항만으로 함수가 정해지지 않습니다. $\mathbf{E}_{12} - \mathbf{E}_6^2$은 $\mathbf{S}_{12}$의 원소이고 영함수가 아니므로 $\mathbf{\Delta}$의 상수배입니다([[cusp-forms-are-multiples-of-discriminant|첨점 형식은 Δ 의 배수]]의 (4)). 그래서 $\sigma_{11}$에 대한 비슷한 식에는 $\mathbf{\Delta}$의 계수가 더 들어갑니다.
:::

## 확인 질문

:::check[(1), (2), (3)에 $n = 1$을 넣으면 무엇이 되는가?]
합은 빈 합이고 $\sigma_r(1) = 1$이므로 $1 = 1$, $11 = 21 - 10$, $1 = 21 - 20$, $1 = 11 - 10$입니다. 네 식의 계수가 맞는지 빠르게 살피는 방법이 됩니다.
:::

:::check[$n$이 홀수이면 $\sigma_7(n) - \sigma_3(n)$은 $240$의 배수인가?]
그렇습니다. $n$이 홀수이면 $1 \le m \le n - 1$에서 $m \ne n - m$이므로 (1)의 합의 항은 $m$과 $n - m$에서 같은 값이 둘씩 짝을 이루고, 합은 짝수입니다. $n = 2$이면 차가 $120$이므로 짝수에서는 성립하지 않을 수 있습니다.
:::
