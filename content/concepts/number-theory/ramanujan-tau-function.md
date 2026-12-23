---
title: 라마누잔 τ 함수
title_en: The Ramanujan Tau Function
aliases: [라마누잔 타우 함수, τ(n), 판별식의 푸리에 계수, Ramanujan tau function, coefficients of the modular discriminant]
kind: theorem
field: number-theory
msc: ["11F30", "11A25"]
level: undergrad
proof: full
summary: "𝚫 의 q-전개에서 qⁿ 의 계수를 𝛕(n) 으로 쓴다. 𝛕(1) = 1 이고 (n − 1)𝛕(n) = −24Σσ₁(m)𝛕(n − m) (1 ≤ m ≤ n − 1) 이다. 이 점화식이 모든 값을 차례로 정하고, 𝛕(2) = −24, 𝛕(3) = 252, …, 𝛕(12) = −370944 를 얻는다. 모든 값은 유리수이다."
requires: [strong-induction, real-number-arithmetic, rational-and-irrational-numbers, complex-field, complex-finite-sum, complex-series, divisor-functions, upper-half-plane, q-expansion, operations-on-q-expansions, weight-two-eisenstein-series, modular-discriminant]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.6절 The Ramanujan Delta Function, p.19–20; Exercise 3.20, p.20, Exercise 3.25, p.22; 3.7절, Exercise 3.29, p.24; 4절 Hecke Operators: Ramanujan’s discoveries, p.31"
    checked: original
    note: "정의와 이름의 근거이다. (2)의 점화식이 Exercise 3.25 이고, D(Δ) = E₂Δ 의 양변의 푸리에 전개를 견주라는 것이 출처의 안내이다. 출처는 q − 24q² + 252q³ − 1472q⁴ 까지의 계수를 적는다. Exercise 3.20 의 2 는 τ(n) 을 σ₃ 과 σ₅ 의 합으로 나타내는 공식이고, Exercise 3.29 는 에타 함수의 전개로 얻는 다른 점화식 둘이다. p.31 은 τ(6) = −6048 = τ(2)τ(3) 과 τ(4) = −1472 = τ(2)² − 2¹¹ 을 적는다. 예시 '$\\boldsymbol{\\tau}(6)$의 셈' 의 값과 반례 '$\\boldsymbol{\\tau}(2)^2$과 $\\boldsymbol{\\tau}(4)$' 의 차 2¹¹ 이 거기에 있다."
  - ref: eastwood-moore-four-squares
    loc: "10절 The Ramanujan ODE, Lemma 3 의 증명 뒤의 글, (27), p.18"
    checked: original
    note: "출처의 (27)은 ψ(q) = exp(2Σ(σ(n)/n)qⁿ) 의 계수 b_n 의 점화식이고, (2)와 같은 방법(로그 도함수의 계수 비교)으로 얻는다. 𝚫 = qψ⁻¹² 이다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Definition 3 뒤의 글, p.6"
    checked: original
    note: "q⁷ 의 계수 −16744 까지의 전개를 적는다. (3)의 처음 일곱 값과 같다."
  - ref: stein-modular-forms
    loc: "2.1.1절 The Cusp Form ∆, Remark 2.5, p.15; 2.4절 Hecke Operators, Example 2.35, p.25; 2.6절 Fast Computation of Fourier Coefficients, p.29"
    checked: original
    note: "Remark 2.5 는 프로그램으로 셈한 q⁵ 의 계수까지를 적는다. Example 2.35 는 𝚫 의 n번째 계수를 주는 함수를 라마누잔 함수 τ(n) 이라 부른다. 같은 예는 m, n 이 서로소이면 τ(nm) = τ(n)τ(m) 이라는 것도 적는다. 2.6절은 q⁶ 의 계수 −6048 까지를 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
함수 $\mathbf{\Delta} : \mathfrak{H} \to \mathbb{C}$는 [[modular-discriminant|모듈러 판별식]], $q$-전개와 그 계수는 [[q-expansion|주기함수의 q-전개]], 약수의 합 $\sigma_1(n)$은 [[divisor-functions|약수의 개수와 합]], 복소수의 유한 합은 [[complex-finite-sum]], 유리수는 [[rational-and-irrational-numbers]]의 것이다. 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]]의 것이고, $z \in \mathfrak{H}$에 대하여 $q = \exp(2\pi i z)$로 쓴다.

**정의.** $\mathbf{\Delta}$는 $q$-전개를 갖고 그 상수항은 $0$이다. 자연수 $n$에 대하여 $q^n$의 계수를 $\boldsymbol{\tau}(n)$으로 쓴다. 곧 모든 $z \in \mathfrak{H}$에서
$$
\mathbf{\Delta}(z) = \sum_{n=1}^{\infty} \boldsymbol{\tau}(n)\,q^n
$$
이다. $n$에서의 값이 $\boldsymbol{\tau}(n)$인 함수를 **라마누잔 $\boldsymbol{\tau}$ 함수**(Ramanujan's tau function)라 한다. 굵은 글자 $\boldsymbol{\tau}$는 이 함수에만 쓴다.

다음이 성립한다. 아래에서 $n$은 자연수이다.

1. (첫 값) $\boldsymbol{\tau}(1) = 1$이다.
2. (**점화식**)
   $$
   \begin{aligned}
   &(n - 1)\,\boldsymbol{\tau}(n) \\
   &\quad = -24 \sum_{m=1}^{n-1} \sigma_1(m)\,\boldsymbol{\tau}(n - m)
   \end{aligned}
   $$
   이다. $n = 1$이면 오른쪽은 빈 합이다. $n \ge 2$이면 양변을 $n - 1$로 나누어 $\boldsymbol{\tau}(1), \dots, \boldsymbol{\tau}(n - 1)$에서 $\boldsymbol{\tau}(n)$을 얻으므로, 이 식과 (1)이 $\boldsymbol{\tau}$의 모든 값을 정한다. 모든 $\boldsymbol{\tau}(n)$은 유리수이다.
3. (처음 열두 값)
   $$
   \begin{aligned}
   \boldsymbol{\tau}(1) &= 1 \\
   \boldsymbol{\tau}(2) &= -24 \\
   \boldsymbol{\tau}(3) &= 252 \\
   \boldsymbol{\tau}(4) &= -1472 \\
   \boldsymbol{\tau}(5) &= 4830 \\
   \boldsymbol{\tau}(6) &= -6048 \\
   \boldsymbol{\tau}(7) &= -16744 \\
   \boldsymbol{\tau}(8) &= 84480 \\
   \boldsymbol{\tau}(9) &= -113643 \\
   \boldsymbol{\tau}(10) &= -115920 \\
   \boldsymbol{\tau}(11) &= 534612 \\
   \boldsymbol{\tau}(12) &= -370944
   \end{aligned}
   $$
   이다.
:::

:::english
The function $\mathbf{\Delta} : \mathfrak{H} \to \mathbb{C}$ is that of the entry on the modular discriminant, $q$-expansions and their coefficients are those of the entry on $q$-expansions, the sum of divisors $\sigma_1(n)$ is that of the entry on the number and the sum of divisors, finite sums of complex numbers are those of the entry on them, and rational numbers those of the entry on rational and irrational numbers. The upper half-plane $\mathfrak{H}$ is that of the entry on it, and for $z \in \mathfrak{H}$ we write $q = \exp(2\pi i z)$.

**Definition.** The function $\mathbf{\Delta}$ has a $q$-expansion with constant term $0$. For a natural number $n$ we write $\boldsymbol{\tau}(n)$ for the coefficient of $q^n$. That is, for all $z \in \mathfrak{H}$,
$$
\mathbf{\Delta}(z) = \sum_{n=1}^{\infty} \boldsymbol{\tau}(n)\,q^n.
$$
The function whose value at $n$ is $\boldsymbol{\tau}(n)$ is called **Ramanujan's tau function**. The bold letter $\boldsymbol{\tau}$ is used only for this function.

The following hold. Below, $n$ is a natural number.

1. (First value) $\boldsymbol{\tau}(1) = 1$.
2. (**Recursion**)
   $$
   \begin{aligned}
   &(n - 1)\,\boldsymbol{\tau}(n) \\
   &\quad = -24 \sum_{m=1}^{n-1} \sigma_1(m)\,\boldsymbol{\tau}(n - m).
   \end{aligned}
   $$
   If $n = 1$, the right side is an empty sum. If $n \ge 2$, dividing both sides by $n - 1$ gives $\boldsymbol{\tau}(n)$ from $\boldsymbol{\tau}(1), \dots, \boldsymbol{\tau}(n - 1)$, so this equation together with (1) determines all values of $\boldsymbol{\tau}$. Every $\boldsymbol{\tau}(n)$ is a rational number.
3. (The first twelve values)
   $$
   \begin{aligned}
   \boldsymbol{\tau}(1) &= 1 \\
   \boldsymbol{\tau}(2) &= -24 \\
   \boldsymbol{\tau}(3) &= 252 \\
   \boldsymbol{\tau}(4) &= -1472 \\
   \boldsymbol{\tau}(5) &= 4830 \\
   \boldsymbol{\tau}(6) &= -6048 \\
   \boldsymbol{\tau}(7) &= -16744 \\
   \boldsymbol{\tau}(8) &= 84480 \\
   \boldsymbol{\tau}(9) &= -113643 \\
   \boldsymbol{\tau}(10) &= -115920 \\
   \boldsymbol{\tau}(11) &= 534612 \\
   \boldsymbol{\tau}(12) &= -370944.
   \end{aligned}
   $$
:::

## 직관

$\mathbf{\Delta}$를 $q$의 급수로 펼쳤을 때의 계수에 이름을 붙인 것입니다. [[modular-discriminant|모듈러 판별식]]의 정의에 있는 지수함수를 그대로 펼쳐 계수를 구하려면 급수를 거듭 곱해야 합니다. 등식 $\mathbf{D}\mathbf{\Delta} = \mathbf{E}_2\mathbf{\Delta}$를 쓰면 훨씬 간단합니다. 왼쪽에서 $q^n$의 계수는 $n\,\boldsymbol{\tau}(n)$이고, 오른쪽은 두 급수의 곱이라 앞의 값들과 $\sigma_1$의 값만으로 적힙니다. 두 계수를 견준 것이 (2)입니다.

(2)는 $n - 1$로 나누어야 $\boldsymbol{\tau}(n)$을 줍니다. 그래서 이 식에서 바로 읽을 수 있는 것은 값이 유리수라는 것입니다. (3)의 열두 값은 모두 정수로 나왔지만, 그것은 하나씩 셈해서 본 것입니다.

## 증명

:::idea
$\mathbf{D}\mathbf{\Delta} = \mathbf{E}_2\mathbf{\Delta}$의 양변의 $q$-전개에서 $q^n$의 계수를 견준다.
:::

:::hint
$\mathbf{E}_2$의 상수항은 $1$이므로 오른쪽의 $q^n$의 계수에는 $\boldsymbol{\tau}(n)$이 한 번 들어 있습니다.
:::

:::proof
**1의 증명.** [[modular-discriminant|모듈러 판별식]]의 (2)에서 $q$의 계수가 $1$이라고 한 것이다. 계수는 하나뿐이므로([[q-expansion|주기함수의 q-전개]]의 (4)) $\boldsymbol{\tau}(n)$은 잘 정해진다.

**2의 증명.** [[modular-discriminant|모듈러 판별식]]의 (3)에 의해 $\mathbf{D}\mathbf{\Delta} = \mathbf{E}_2\mathbf{\Delta}$이다. [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (2)의 (ii)에 의해 왼쪽의 $n$번째 계수는 $n\,\boldsymbol{\tau}(n)$이다. [[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 (1)에 의해 $\mathbf{E}_2$의 상수항은 $1$, $m \ge 1$에서 $m$번째 계수는 $-24\sigma_1(m)$이고, $\mathbf{\Delta}$의 상수항은 $0$이다. 따라서 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (1)의 (ii)에 의해 오른쪽의 $n$번째 계수는
$$
\boldsymbol{\tau}(n) - 24 \sum_{m=1}^{n-1} \sigma_1(m)\,\boldsymbol{\tau}(n - m)
$$
이다. $m = n$인 항은 $\mathbf{\Delta}$의 상수항 $0$이 곱해져 사라진다. $q$-전개의 계수는 하나뿐이므로 두 계수가 같고, $\boldsymbol{\tau}(n)$을 옮기면 (2)의 식이다.

유리수라는 것은 $n$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $\boldsymbol{\tau}(1) = 1$은 유리수이다. $n \ge 2$이고 $1 \le k \le n - 1$인 모든 $k$에서 $\boldsymbol{\tau}(k)$가 유리수이면, $\sigma_1(m)$은 자연수이므로 (2)의 오른쪽은 유리수이고, 그것을 자연수 $n - 1$로 나눈 $\boldsymbol{\tau}(n)$도 유리수이다.

**3의 증명.** $\sigma_1(1), \dots, \sigma_1(11)$은 차례로 $1$, $3$, $4$, $7$, $6$, $12$, $8$, $15$, $13$, $18$, $12$이다. $s_n = \sum_{m=1}^{n-1} \sigma_1(m)\,\boldsymbol{\tau}(n - m)$으로 두면 $\boldsymbol{\tau}(n) = -24 s_n/(n - 1)$이다. 차례로
$$
\begin{aligned}
s_2 &= 1, \\
s_3 &= -24 + 3 = -21, \\
s_4 &= 252 - 72 + 4 = 184, \\
s_5 &= -1472 + 756 - 96 + 7 \\
&= -805
\end{aligned}
$$
이므로 $\boldsymbol{\tau}(2) = -24$, $\boldsymbol{\tau}(3) = \frac{24 \cdot 21}{2} = 252$, $\boldsymbol{\tau}(4) = -\frac{24 \cdot 184}{3} = -1472$, $\boldsymbol{\tau}(5) = \frac{24 \cdot 805}{4} = 4830$이다. 같은 셈을 이어 가면
$$
\begin{aligned}
s_6 &= 1260, & s_7 &= 4186, \\
s_8 &= -24640, & s_9 &= 37881, \\
s_{10} &= 43470, & s_{11} &= -222755, \\
s_{12} &= 170016
\end{aligned}
$$
이고, $-24s_n$을 $n - 1$로 나누면 나머지 일곱 값이다.
:::

## 예시와 반례

:::example[$\boldsymbol{\tau}(6)$의 셈]
$$
\begin{aligned}
s_6 = {}&1 \cdot 4830 + 3 \cdot (-1472) \\
&+ 4 \cdot 252 + 7 \cdot (-24) + 6 \cdot 1 \\
= {}&4830 - 4416 + 1008 - 168 + 6 \\
= {}&1260
\end{aligned}
$$
이므로 $\boldsymbol{\tau}(6) = -\frac{24 \cdot 1260}{5} = -6048$입니다.
:::

:::example[처음 몇 항으로 어림한 $\mathbf{\Delta}(i)$]
$q = \exp(-2\pi)$일 때 $q - 24q^2 + 252q^3$은 약 $0.00178538764$이고, $-1472q^4$까지 더하면 약 $0.00178536974$입니다. $\mathbf{\Delta}(i)$는 약 $0.00178536985$입니다.
:::

:::counterexample[$\boldsymbol{\tau}(2)^2$과 $\boldsymbol{\tau}(4)$]
$\boldsymbol{\tau}(2)^2 = 576$이지만 $\boldsymbol{\tau}(4) = -1472$입니다. 모든 자연수 $m$, $n$에서 $\boldsymbol{\tau}(mn) = \boldsymbol{\tau}(m)\boldsymbol{\tau}(n)$인 것은 아닙니다. 두 수의 차 $576 - (-1472) = 2048$은 $2^{11}$입니다.
:::

## 확인 질문

:::check[(2)에 $n = 1$을 넣으면 $\boldsymbol{\tau}(1)$이 정해지는가?]
정해지지 않습니다. 양변이 모두 $0$입니다. $\mathbf{\Delta}$에 $0$이 아닌 상수를 곱한 함수도 $\mathbf{D}f = \mathbf{E}_2 f$를 만족하므로, 이 등식만으로는 첫 계수를 알 수 없습니다. $\boldsymbol{\tau}(1) = 1$은 $\mathbf{\Delta}$의 정의에서 옵니다.
:::

:::check[$\mathbf{E}_2\mathbf{\Delta}$의 $q$-전개에서 $q^3$의 계수는 얼마인가?]
$\boldsymbol{\tau}(3) - 24\bigl(\sigma_1(1)\boldsymbol{\tau}(2) + \sigma_1(2)\boldsymbol{\tau}(1)\bigr) = 252 - 24(-24 + 3) = 756$입니다. $\mathbf{D}\mathbf{\Delta}$로 셈하면 $3\,\boldsymbol{\tau}(3) = 756$으로 같습니다.
:::
