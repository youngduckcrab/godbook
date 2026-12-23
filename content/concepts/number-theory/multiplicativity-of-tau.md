---
title: τ 의 곱셈성
title_en: Multiplicativity of τ
aliases: [라마누잔 τ 함수의 곱셈성, τ 함수의 점화식과 곱셈성, multiplicativity of Ramanujan's tau function]
kind: theorem
field: number-theory
msc: ["11F30", "11F25", "11A25"]
level: undergrad
proof: full
summary: "모듈러 판별식 𝚫 는 헤케 고유형식이고 소수 p 의 고윳값은 τ(p) 이다. 그래서 m 과 n 이 서로소이면 τ(mn) = τ(m)τ(n) 이고, 소수의 거듭제곱에서는 τ(p^{r+1}) = τ(p)τ(p^r) − p¹¹τ(p^{r−1}) 이다. 소수에서의 값만 알면 모든 값을 셈할 수 있다."
requires: [modular-discriminant, ramanujan-tau-function, hecke-operator, hecke-eigenform, arithmetic-function, greatest-common-divisor, discriminant-from-e4-and-e6, strong-induction, prime-number]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "4절 Hecke Operators: Ramanujan's discoveries, p.31–33; 3.8절 Computational Aspects of the Ramanujan τ Function, p.25"
    checked: original
    note: "출처는 라마누잔이 𝚫 의 계수를 셈하여 이 성질들을 추측했고 한 해 뒤에 모델이 증명했다고 적는다(p.31). 모델의 생각이 이 작용소들을 쓰는 것이었다는 말은 p.32 에 있다. (2)와 (3)은 출처의 곱셈성과 소수의 거듭제곱의 점화식이다. 출처는 τ(6) = τ(2)τ(3) 과 τ(4) = τ(2)² − 2¹¹ 을 예로 든다. 무게 12 인 첨점 형식의 공간이 1차원이라는 것에서 𝚫 가 모든 T(n) 의 고유함수라는 것을 얻는 것도 (1)의 길과 같다. (4)에 해당하는 말로, p.31 은 소수의 거듭제곱에서의 값이 τ(p) 로 정해진다고, p.25 는 소수에서의 값만 셈하면 된다고 적는다. p.25 는 τ(n) ≠ 0 이라는 레머의 추측도 소개한다. 확인 질문 '$\\boldsymbol{\\tau}(p) = 0$인 소수 $p$가 있다면 $\\boldsymbol{\\tau}(p^2)$은 얼마인가?'와 이어진다."
  - ref: stein-modular-forms
    loc: "2.4절 Hecke Operators, Example 2.35, p.25"
    checked: original
    note: "𝐒₁₂ 가 𝚫 로 생성되는 1차원 공간이므로 𝚫 가 모든 T_n 의 고유벡터라는 것이 이 예의 내용이다. 이 예는 T_n 의 고윳값이 𝚫 의 n 번째 계수라는 것과 T_{nm} = T_nT_m 에서 (2)도 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
함수 $\mathbf{\Delta} : \mathfrak{H} \to \mathbb{C}$는 [[modular-discriminant|모듈러 판별식]], $\boldsymbol{\tau}(n)$은 [[ramanujan-tau-function|라마누잔 τ 함수]], 헤케 작용소 $\mathbf{T}_p$는 [[hecke-operator|헤케 작용소]], 헤케 고유형식은 [[hecke-eigenform|헤케 고유형식]], 곱셈적 산술함수는 [[arithmetic-function|산술함수와 곱셈적 함수]], $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이다. [[discriminant-from-e4-and-e6|1728Δ = E₄³ − E₆²]]의 (2)에 의해 $\boldsymbol{\tau}$의 값은 정수이므로 $\boldsymbol{\tau}$는 산술함수이다. $n/p$가 정수가 아니면 $\boldsymbol{\tau}(n/p)$를 $0$으로 읽는다.

다음이 성립한다. 아래에서 $m$, $n$, $r$은 자연수이고 $p$는 소수이다.

1. (고유형식) $\mathbf{\Delta}$는 무게 $12$인 헤케 고유형식이고
   $$
   \mathbf{T}_p\mathbf{\Delta} = \boldsymbol{\tau}(p)\,\mathbf{\Delta}
   $$
   이다.
2. (**곱셈성**) $\gcd(m, n) = 1$이면
   $$
   \boldsymbol{\tau}(mn) = \boldsymbol{\tau}(m)\,\boldsymbol{\tau}(n)
   $$
   이다. 곧 $\boldsymbol{\tau}$는 곱셈적이다.
3. (소수를 곱하기와 소수의 거듭제곱)
   $$
   \begin{aligned}
   \boldsymbol{\tau}(p)\,\boldsymbol{\tau}(n) &= \boldsymbol{\tau}(pn) + p^{11}\boldsymbol{\tau}(n/p), \\
   \boldsymbol{\tau}(p^{r+1}) &= \boldsymbol{\tau}(p)\,\boldsymbol{\tau}(p^r) \\
   &\quad - p^{11}\boldsymbol{\tau}(p^{r-1})
   \end{aligned}
   $$
   이다. 특히 $\boldsymbol{\tau}(p^2) = \boldsymbol{\tau}(p)^2 - p^{11}$이다.
4. (소수에서의 값이 정한다) $u : \mathbb{N} \to \mathbb{R}$이 곱셈적이고, 모든 소수 $p$와 자연수 $r$에서 $u(p) = \boldsymbol{\tau}(p)$이고 $u(p^{r+1}) = u(p)u(p^r) - p^{11}u(p^{r-1})$이면 $u = \boldsymbol{\tau}$이다.
:::

:::english
The function $\mathbf{\Delta} : \mathfrak{H} \to \mathbb{C}$ is that of the entry on the modular discriminant, $\boldsymbol{\tau}(n)$ that of the entry on Ramanujan's $\tau$ function, the Hecke operator $\mathbf{T}_p$ that of the entry on Hecke operators, Hecke eigenforms are those of the entry on Hecke eigenforms, multiplicative arithmetic functions those of the entry on arithmetic functions, and $\gcd$ is that of the entry on the greatest common divisor. By (2) of the entry on $1728\mathbf{\Delta} = \mathbf{E}_4^3 - \mathbf{E}_6^2$, the values of $\boldsymbol{\tau}$ are integers, so $\boldsymbol{\tau}$ is an arithmetic function. If $n/p$ is not an integer, $\boldsymbol{\tau}(n/p)$ is read as $0$.

The following hold. Here $m$, $n$, $r$ are natural numbers and $p$ is a prime number.

1. (Eigenform) $\mathbf{\Delta}$ is a Hecke eigenform of weight $12$, and
   $$
   \mathbf{T}_p\mathbf{\Delta} = \boldsymbol{\tau}(p)\,\mathbf{\Delta}.
   $$
2. (**Multiplicativity**) If $\gcd(m, n) = 1$, then
   $$
   \boldsymbol{\tau}(mn) = \boldsymbol{\tau}(m)\,\boldsymbol{\tau}(n).
   $$
   That is, $\boldsymbol{\tau}$ is multiplicative.
3. (Multiplying by a prime, and prime powers)
   $$
   \begin{aligned}
   \boldsymbol{\tau}(p)\,\boldsymbol{\tau}(n) &= \boldsymbol{\tau}(pn) + p^{11}\boldsymbol{\tau}(n/p), \\
   \boldsymbol{\tau}(p^{r+1}) &= \boldsymbol{\tau}(p)\,\boldsymbol{\tau}(p^r) \\
   &\quad - p^{11}\boldsymbol{\tau}(p^{r-1}).
   \end{aligned}
   $$
   In particular $\boldsymbol{\tau}(p^2) = \boldsymbol{\tau}(p)^2 - p^{11}$.
4. (The values at primes determine $\boldsymbol{\tau}$) If $u : \mathbb{N} \to \mathbb{R}$ is multiplicative and, for every prime $p$ and every natural number $r$, $u(p) = \boldsymbol{\tau}(p)$ and $u(p^{r+1}) = u(p)u(p^r) - p^{11}u(p^{r-1})$, then $u = \boldsymbol{\tau}$.
:::

## 직관

$\boldsymbol{\tau}(n)$은 무한곱을 펼쳐 얻은 계수입니다. 그 곱의 모양만 보아서는 $\boldsymbol{\tau}(6)$이 $\boldsymbol{\tau}(2)\boldsymbol{\tau}(3)$과 같을 까닭이 보이지 않습니다. 라마누잔은 값을 셈해 보고 이 성질을 알아챘고, 모델(Mordell)이 증명했습니다.

증명의 핵심은 공간이 좁다는 것입니다. 무게 $12$인 첨점 형식은 $\mathbf{\Delta}$의 상수배뿐입니다. 헤케 작용소는 첨점 형식을 첨점 형식으로 보내므로, $\mathbf{T}_p\mathbf{\Delta}$는 $\mathbf{\Delta}$의 상수배일 수밖에 없습니다. 그 상수가 무엇인지는 $q$의 계수 하나만 보면 압니다. 이 한 줄에서 계수들 사이의 관계가 모두 따라 나옵니다.

## 증명

:::idea
$\mathbf{S}_{12}$는 $1$차원이다. 헤케 고유형식의 (3)과 (6)을 $k = 12$에 쓴다.
:::

:::hint
(4)에서는 두 곱셈적 함수가 소수의 거듭제곱에서 같은지만 보면 된다. 지수에 대해 귀납한다.
:::

:::proof
**1의 증명.** 헤케 고유형식의 (6)에 의해 $\mathbf{\Delta}$는 무게 $12$인 헤케 고유형식이다. $a_1(\mathbf{\Delta}) = \boldsymbol{\tau}(1) = 1$이므로 같은 항목의 (3)의 (i)에 의해 $\mathbf{T}_p$에 대한 고윳값은 $\boldsymbol{\tau}(p)$이다.

**2와 3의 증명.** 헤케 고유형식의 (3)의 (iii), (ii), (iv)에 $k = 12$와 $a_n = \boldsymbol{\tau}(n)$을 넣는다. $\boldsymbol{\tau}(1) = 1$이므로 $\boldsymbol{\tau}$는 곱셈적이고, $r = 1$이면 $\boldsymbol{\tau}(p^2) = \boldsymbol{\tau}(p)^2 - p^{11}$이다.

**4의 증명.** 소수 $p$를 고정하고, $0$ 이상인 모든 정수 $r$에서 $u(p^r) = \boldsymbol{\tau}(p^r)$임을 강한 귀납으로 보인다. $r = 0$이면 둘 다 $1$이고, $r = 1$이면 가정이다. $r \ge 1$이고 지수가 $r$ 이하일 때 참이면, $u$와 $\boldsymbol{\tau}$가 같은 점화식을 만족하므로 $u(p^{r+1}) = \boldsymbol{\tau}(p^{r+1})$이다. 산술함수와 곱셈적 함수의 (5)에 의해 $u = \boldsymbol{\tau}$이다.
:::

## 예시와 반례

:::example[처음 열두 값에서 나오는 값들]
라마누잔 τ 함수의 (3)의 값만으로 더 큰 번호의 값을 셈합니다. (2)에 의해
$$
\begin{aligned}
\boldsymbol{\tau}(15) &= \boldsymbol{\tau}(3)\,\boldsymbol{\tau}(5) = 252 \cdot 4830 \\
&= 1217160, \\
\boldsymbol{\tau}(20) &= \boldsymbol{\tau}(4)\,\boldsymbol{\tau}(5) \\
&= -1472 \cdot 4830 = -7109760
\end{aligned}
$$
이고, (3)에 의해
$$
\begin{aligned}
\boldsymbol{\tau}(25) &= 4830^2 - 5^{11} \\
&= 23328900 - 48828125 \\
&= -25499225, \\
\boldsymbol{\tau}(16) &= \boldsymbol{\tau}(2)\,\boldsymbol{\tau}(8) - 2^{11}\boldsymbol{\tau}(4) \\
&= -2027520 + 3014656 \\
&= 987136
\end{aligned}
$$
입니다.
:::

:::counterexample[$\mathbf{\Delta}^2$의 계수]
첨점 형식의 계수가 곱셈적이지 않은 예입니다. $\mathbf{\Delta}^2 = q^2 - 48q^3 + \cdots$는 $q$의 계수가 $0$이므로 계수의 함수는 $1$에서의 값이 $1$인 조건부터 어깁니다. $2$와 $3$은 서로소이지만 $q^6$의 계수는
$$
\begin{aligned}
&2\boldsymbol{\tau}(1)\boldsymbol{\tau}(5) + 2\boldsymbol{\tau}(2)\boldsymbol{\tau}(4) + \boldsymbol{\tau}(3)^2 \\
&\quad = 9660 + 70656 + 63504 \\
&\quad = 143820
\end{aligned}
$$
이고, $q^2$과 $q^3$의 계수의 곱은 $-48$입니다.
:::

## 확인 질문

:::check[$\boldsymbol{\tau}(18)$을 $\boldsymbol{\tau}(2)$와 $\boldsymbol{\tau}(3)$에서 셈하면?]
$18 = 2 \cdot 3^2$이고 $2$와 $9$는 서로소입니다. $\boldsymbol{\tau}(9) = 252^2 - 3^{11} = 63504 - 177147 = -113643$이므로 $\boldsymbol{\tau}(18) = -24 \cdot (-113643) = 2727432$입니다. $18 = 3 \cdot 6$으로 나누어 $\boldsymbol{\tau}(3)\boldsymbol{\tau}(6)$을 셈하면 안 됩니다. $3$과 $6$은 서로소가 아닙니다.
:::

:::check[$\boldsymbol{\tau}(p) = 0$인 소수 $p$가 있다면 $\boldsymbol{\tau}(p^2)$은 얼마인가?]
(3)에 의해 $-p^{11}$입니다. 이 답은 그런 소수가 있다고 말하는 것이 아니라 있다면 어떤 값이어야 하는지를 말합니다.
:::
