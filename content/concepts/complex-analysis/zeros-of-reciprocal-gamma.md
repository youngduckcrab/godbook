---
title: 감마함수의 역수의 영점
title_en: The Zeros of the Reciprocal of the Gamma Function
aliases: [함수 𝖦 의 영점, 1/Γ 의 영점, "zeros of 1/Gamma"]
kind: theorem
field: complex-analysis
msc: ["33B15", "30D20"]
level: undergrad
summary: "감마함수의 역수를 넓힌 정함수 𝖦 가 0 이 되는 점은 정확히 0, −1, −2, … 이고, 모두 중복도 1 인 영점이다. 점 −n 에서의 미분계수는 (−1)ⁿ n! 이다. 관계식 𝖦(s) = s𝖦(s + 1) 로 오른쪽 반평면으로 옮겨 감마함수와의 곱이 1 이라는 것을 쓴다."
requires: [complex-number, complex-field, modulus-of-complex-number, gamma-limit-product, zeros-of-holomorphic-functions, complex-derivative, factorial-from-zero, right-half-plane, reciprocal-of-gamma-function, archimedean-property, complex-factor-theorem, complex-derivative-rules, addition-law-of-complex-exponential]
proof: full
sources:
  - ref: perez-marco-riemann-hypothesis
    loc: "1절 Euler transalgebraic world, p.4; 6절 Appendix. Euler's Γ-function, p.52"
    checked: original
    note: "출처 p.4 는 극한식으로 적은 감마함수에 영점이 없고 극이 0 이하의 정수뿐이라고 적는다. p.52 는 감마함수가 0 과 음의 정수에서 단순극을 갖고 그 밖에서 0 이 되지 않으며, 1/Γ(s) 가 정함수이고 그 영점이 0 과 음의 정수라고 적는다. (1)과 (2)가 그것에 대응한다. 출처는 증명을 자세히 적지 않는다. (2)의 미분계수 (−1)^n n! 은 출처가 적는 유수 (−1)^n/n! 의 역수이다."
  - ref: mathlib4-fourier-gamma
    loc: "Complex.Gamma_ne_zero (Mathlib/Analysis/SpecialFunctions/Gamma/Beta.lean:418–438), Gamma_eq_zero_iff (Beta.lean:440–444), Real.Gamma_ne_zero (Mathlib/Analysis/SpecialFunctions/Gamma/Basic.lean:490–520), Complex.Gammaℝ_eq_zero_iff (Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean:80–81)"
    checked: original
    note: "출처는 감마함수의 값을 0 과 음의 정수에서 0 으로 약속하고, Γ(s) = 0 인 것이 정확히 s 가 그런 정수일 때임을 증명한다. (1)의 (i)과 같은 집합을 말한다. 출처의 증명은 허수부가 0 이 아닌 s 에서 보완 공식과 사인함수의 영점을, 실수 s 에서는 양의 실수에서의 부호와 점화식을 쓰고, 이 항목은 관계식으로 오른쪽 반평면에 옮긴다. 이 정리들은 영점의 중복도를 말하지 않는다. 확인 질문 '$\\mathsf{G}(s/2)$의 영점에서의 미분계수'의 영점 −2n 은, 출처의 Gammaℝ_eq_zero_iff 가 π^(−s/2) Γ(s/2) 에 대해 적는 점들과 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 정함수 $\mathsf{G} : \mathbb{C} \to \mathbb{C}$는 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 것이다. 영점과 그 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]], 도함수는 [[complex-derivative|복소 미분]], 계승은 [[factorial-from-zero|0부터의 계승]]의 것이다. 다음이 성립한다.

1. (**영점의 자리**)
   - (i) 복소수 $s$에 대하여, $\mathsf{G}(s) = 0$인 것은 정확히 $s = -n$인 $0$ 이상의 정수 $n$이 있을 때이다.
   - (ii) $n$이 $0$ 이상인 정수이고 $0 < |s + n| < 1$이면 $\mathsf{G}(s) \ne 0$이다.
2. (**미분계수와 중복도**) $0$ 이상인 모든 정수 $n$에서
   $$
   \mathsf{G}'(-n) = (-1)^n\,n!
   $$
   이다. 따라서 $-n$은 $\mathsf{G}$의 중복도 $1$인 영점이다.
:::

:::english
Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, the absolute value that of the entry on the modulus, and the entire function $\mathsf{G} : \mathbb{C} \to \mathbb{C}$ that of the entry on the limit giving the reciprocal of the gamma function. Zeros and their multiplicities are those of the entry on zeros of holomorphic functions, derivatives those of the entry on the complex derivative, and factorials those of the entry on factorials from zero. The following hold.

1. (Location of the zeros)
   - (i) For a complex number $s$, $\mathsf{G}(s) = 0$ exactly when there is an integer $n$ at least $0$ with $s = -n$.
   - (ii) If $n$ is an integer at least $0$ and $0 < |s + n| < 1$, then $\mathsf{G}(s) \ne 0$.
2. (Derivatives and multiplicities) For every integer $n$ at least $0$,
   $$
   \mathsf{G}'(-n) = (-1)^n\,n! .
   $$
   Hence $-n$ is a zero of $\mathsf{G}$ of multiplicity $1$.
:::

## 직관

$\mathsf{G}$는 $s(s + 1) \cdots (s + n)\,n^{-s}/n!$의 극한입니다. 유한 단계의 함수는 $0, -1, \dots, -n$에서만 $0$이 됩니다. 그러면 극한 $\mathsf{G}$는 $0, -1, -2, \dots$에서만 $0$이 되리라고 짐작하게 됩니다. 하지만 $0$이 아닌 수들의 극한은 $0$일 수 있으므로 이것은 증명이 필요합니다.

오른쪽 반평면에서는 이미 답을 압니다. 그곳에서는 $\Gamma(s)\,\mathsf{G}(s) = 1$이므로 $\mathsf{G}(s) \ne 0$입니다. 왼쪽의 점 $s$는 $\mathsf{G}(s) = s(s + 1) \cdots (s + N - 1)\,\mathsf{G}(s + N)$으로 오른쪽 반평면까지 옮깁니다. 옮기는 데 드는 인수가 $0$이 되는 것이 $s$가 $0$ 이하의 정수일 때뿐입니다.

중복도는 미분계수로 봅니다. $\mathsf{G}(s) = s\,\mathsf{G}(s + 1)$을 미분하고 $s = -(n + 1)$을 넣으면 한 항이 사라지고 $-n$에서의 미분계수에 $-(n + 1)$을 곱한 것만 남습니다. 계승이 부호를 번갈아 바꾸며 나타나는 까닭입니다.

## 증명

:::idea
$\operatorname{Re} s + N > 0$인 자연수 $N$을 잡아 $\mathsf{G}(s)$를 $\mathsf{G}(s + N) \ne 0$과 $N$개의 인수의 곱으로 쓴다. 미분계수는 $\mathsf{G}(s) = s\,\mathsf{G}(s + 1)$을 미분해 $n$에 대한 귀납법으로 구한다.
:::

:::hint
$\operatorname{Re} s > 0$이면 $\mathsf{G}(s) \ne 0$이다. $s$를 오른쪽으로 몇 칸 옮기면 이 경우가 되는가?
:::

:::hint
$\mathsf{G}'(s) = \mathsf{G}(s + 1) + s\,\mathsf{G}'(s + 1)$에 $s = 0$과 $s = -(n + 1)$을 넣어 보자.
:::

:::proof
**1단계: (1).** $n$이 $0$ 이상인 정수이면 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (6)의 (i)에 의해 $\mathsf{G}(-n) = 0$이다.

거꾸로 $\mathsf{G}(s) = 0$이라 하자. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $-\operatorname{Re} s < N$인 자연수 $N$이 있다. $0 < \operatorname{Re}(s + N)$, 곧 $s + N \in \mathbb{H}_0$이므로([[right-half-plane|오른쪽 반평면]]) [[reciprocal-of-gamma-function|감마함수의 역수]]의 (3)에 의해 $\mathsf{G}(s + N) \ne 0$이다. [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (4)의 (ii)에 의해
$$
\begin{aligned}
0 &= \mathsf{G}(s) \\
&= s(s + 1) \cdots (s + N - 1) \\
&\quad \cdot \mathsf{G}(s + N)
\end{aligned}
$$
이므로 $s(s + 1) \cdots (s + N - 1) = 0$이다. [[complex-factor-theorem|복소 인수 정리와 인수분해]]의 (1)의 (ii)에 의해 $s + k - 1 = 0$인 $k \in \{1, \dots, N\}$이 있고, $n = k - 1$은 $s = -n$인 $0$ 이상의 정수이다. 이것이 (i)이다.

(ii)를 보이자. $0 < |s + n| < 1$이고 $\mathsf{G}(s) = 0$이라 가정하면 (i)에 의해 $s = -m$인 $0$ 이상의 정수 $m$이 있고 $0 < |n - m| < 1$이다. $|n - m|$은 정수이므로 이것은 불가능하다.

**2단계: (2).** $s$에서의 값이 $\mathsf{G}(s + 1)$인 함수는 [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 정함수이고 그 도함수의 값은 $\mathsf{G}'(s + 1)$이다. [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (4)의 (i)과 [[complex-derivative-rules|복소 미분의 법칙]]의 (2)에 의해 모든 복소수 $s$에서
$$
\mathsf{G}'(s) = \mathsf{G}(s + 1) + s\,\mathsf{G}'(s + 1)
$$
이다. $n$에 대한 귀납법으로 $\mathsf{G}'(-n) = (-1)^n\,n!$을 보인다. $s = 0$으로 두면 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (6)의 (ii)에 의해 $\mathsf{G}'(0) = \mathsf{G}(1) = 1$이고, 이것이 $n = 0$의 경우이다. $n$에서 성립한다고 하고 $s = -(n + 1)$로 두면 $\mathsf{G}(-n) = 0$이므로
$$
\begin{aligned}
\mathsf{G}'(-(n + 1)) &= -(n + 1)\,\mathsf{G}'(-n) \\
&= -(n + 1)\,(-1)^n\,n! \\
&= (-1)^{n+1}\,(n + 1)!
\end{aligned}
$$
이다.

$\mathsf{G}(-n) = 0$이고 $\mathsf{G}'(-n) \ne 0$이므로 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (iii)에 의해 $-n$은 중복도 $1$인 영점이다.
:::

## 예시와 반례

:::example[두 영점 사이에서 $\mathsf{G}$의 부호]
실수 $x$에서 $\mathsf{G}(x)$는 실수입니다. $\mathsf{G}(1/2) = 1/\Gamma(1/2) = 1/\sqrt{\pi}$에서 시작해 $\mathsf{G}(s) = s\,\mathsf{G}(s + 1)$을 쓰면
$$
\begin{aligned}
\mathsf{G}\Bigl(-\frac{1}{2}\Bigr) &= -\frac{1}{2\sqrt{\pi}}, \\
\mathsf{G}\Bigl(-\frac{3}{2}\Bigr) &= \frac{3}{4\sqrt{\pi}}, \\
\mathsf{G}\Bigl(-\frac{5}{2}\Bigr) &= -\frac{15}{8\sqrt{\pi}}
\end{aligned}
$$
입니다. 부호가 영점 하나를 지날 때마다 바뀝니다. 미분계수 $\mathsf{G}'(0) = 1$, $\mathsf{G}'(-1) = -1$, $\mathsf{G}'(-2) = 2$, $\mathsf{G}'(-3) = -6$의 부호가 번갈아 나오는 것과 맞습니다.
:::

:::counterexample[영점과 중복도가 같은 $\exp(s)\,\mathsf{G}(s)$]
$0, -1, -2, \dots$에서만 $0$이 되고 그 중복도가 모두 $1$인 정함수가 $\mathsf{G}$ 하나인 것은 아닙니다. $F(s) = \exp(s)\,\mathsf{G}(s)$로 정한 정함수 $F$를 봅시다. $\exp(s)$는 $0$이 되지 않으므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)) $F$의 영점은 $\mathsf{G}$의 영점과 같습니다. $-n$에서는 $\mathsf{G}(-n) = 0$이므로
$$
\begin{aligned}
F'(-n) &= \exp(-n)\,\mathsf{G}'(-n) \\
&\ne 0
\end{aligned}
$$
이고 중복도도 $1$입니다. 그러나 $F(1) = \exp(1) \ne 1 = \mathsf{G}(1)$입니다. 영점의 자리와 중복도만으로는 함수가 정해지지 않습니다.
:::

## 확인 질문

:::check[$\mathsf{G}(s)\,\mathsf{G}(s + 1)$의 영점과 중복도]
$F(s) = \mathsf{G}(s)\,\mathsf{G}(s + 1)$의 영점을 모두 찾고 중복도를 말하십시오.

**답.** $F(s) = 0$인 것은 $s$나 $s + 1$이 $0$ 이하의 정수일 때, 곧 $s$가 $0$ 이하의 정수일 때입니다. $s = 0$에서는 $\mathsf{G}(0) = 0$이 중복도 $1$인 영점이고 $\mathsf{G}(1) = 1 \ne 0$이므로 $F$의 중복도는 $1$입니다. $n$이 자연수일 때 $s = -n$에서는 두 인수가 모두 $0$입니다. $\mathsf{G}(s) = (s + n)\,g_1(s)$, $\mathsf{G}(s + 1) = (s + n)\,g_2(s)$이고 $g_1(-n) \ne 0$, $g_2(-n) \ne 0$인 정함수 $g_1$, $g_2$가 있으므로 $F(s) = (s + n)^2\,g_1(s)\,g_2(s)$이고 중복도는 $2$입니다.
:::

:::check[$\mathsf{G}(s/2)$의 영점에서의 미분계수]
$F(s) = \mathsf{G}(s/2)$로 정한 정함수 $F$의 영점은 어디이고, 그곳에서 미분계수는 얼마입니까?

**답.** $s/2 = -n$, 곧 $s = -2n$($n$은 $0$ 이상인 정수)입니다. 연쇄법칙에 의해 $F'(s) = \frac{1}{2}\,\mathsf{G}'(s/2)$이므로
$$
F'(-2n) = \frac{(-1)^n\,n!}{2}
$$
입니다. $0$이 아니므로 영점은 모두 중복도 $1$입니다.
:::
