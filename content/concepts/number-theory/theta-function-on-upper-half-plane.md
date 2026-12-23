---
title: 상반평면의 세타 함수
title_en: Theta Function on the Upper Half-Plane
aliases: [야코비 세타 함수, 제곱수의 합으로 쓰는 방법의 개수, 세타 함수의 거듭제곱, "Jacobi theta function", "representations as a sum of squares"]
kind: theorem
field: number-theory
msc: ["11F27", "11E25"]
level: undergrad
summary: "정수의 제곱을 지수로 하는 급수로 상반평면 위의 정칙함수를 정한다. 허수축에서는 실변수의 세타 함수이고 주기가 2 이다. s제곱을 𝗋 = exp(πiz) 의 급수로 펼치면 𝗋ⁿ 의 계수가 n 을 정수 s개의 제곱의 합으로 쓰는 방법의 개수이다."
requires: [upper-half-plane, absolutely-summable-complex-function, sum-of-nonnegative-terms-over-a-set, theta-function, complex-field, complex-exponential-function, definition-of-pi, addition-law-of-complex-exponential, power-of-a-complex-number, power-of-a-real-number, exponential-function, derivative-of-complex-exponential, complex-derivative-rules, series-of-holomorphic-functions, complex-series, absolute-convergence-of-complex-series, even-and-odd, finite-set, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, finite-sum-of-reals, linearity-and-order-of-finite-sums]
proof: full
sources:
  - ref: cohen-introduction-modular-forms
    loc: "1.1절 Fourier Series, Corollary 1.3, p.2–3; 6.3절, p.45; 6.3절 Exercise 6.6, pp.45–46; 6.5절, p.50; 6.7절, p.51"
    checked: original
    note: "정의와 (2), (3), (6)의 근거이다. 출처는 상반평면의 τ 에서 θ(τ) = Σ_{n∈ℤ} q^(n²), q = exp(2πiτ) 로 정한다. 이 항목의 𝚯 로 쓰면 θ(τ) = 𝚯(2τ) 이다. 출처의 T(a) = θ(ia/2) 는 (2)이고, θ(τ + 1) = θ(τ) 는 (3)이다. Exercise 6.6 은 r₄(n) 을 'the number of representations of n as a sum of 4 squares (in Z, all permutations counted)' 라 하고 θ⁴ 의 푸리에 전개에서 그 식을 구하게 하며, r₈(n) 을 θ⁸ 의 n번째 푸리에 계수로 쓴다. p.50 은 r₂(n) 을 n 을 두 제곱수의 합으로 쓰는 방법의 개수라 하고, p.51 은 정수의 쌍 (x, y) 에 대한 q^(x² + y²) 의 합이 θ² 이라고 적는다. 뒤의 것이 (6)의 s = 2 인 경우이다. T(a) 는 Corollary 1.3 에서 정한 함수이고, 그 등식 T(1/a) = a^(1/2)T(a) 를 출처는 'historically the first example of modularity' 라 적는다."
  - ref: eastwood-moore-four-squares
    loc: "1절 (1)과 (2), p.2; 8절, p.14; 8절 Corollary 2 의 증명, p.15"
    checked: original
    note: "출처는 p.2 에서 θ(q) = Σ_{n∈ℤ} q^(n²) 을 형식적 멱급수로 두고 네제곱의 계수를 네 제곱수의 합으로 쓰는 방법의 개수와 잇는다. p.14 에서 q = exp(2πiτ) 를 넣어 τ 의 정칙함수로 본다. (6)의 둘째 등식의 s = 4 인 경우에 해당하는 전개 1 − 8q + 24q² − 32q³ + ⋯ 이 Corollary 2 의 증명(p.15)에 있다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Remark 7, p.8"
    checked: original
    note: "출처는 격자 Λ 의 세타 함수를 q^(λ·λ/2) 의 합으로 정하고, q = exp(2πiτ) 로 둔다. Λ = ℤ 이면 이 항목의 𝚯(τ) 이다. 출처는 이 경우의 전개를 1 + 2q^(1/2) + 2q + 2q^(3/2) + ⋯ 로 인쇄했는데, 정의대로 쓰면 지수는 n²/2 이므로 1 + 2q^(1/2) + 2q² + 2q^(9/2) + ⋯ 이다."
  - ref: mathlib4-fourier-gamma
    loc: "jacobiTheta, jacobiTheta_two_add, norm_exp_mul_sq_le, jacobiTheta_eq_tsum_nat, norm_jacobiTheta_sub_one_le, differentiableAt_jacobiTheta (Mathlib/NumberTheory/ModularForms/JacobiTheta/OneVariable.lean:29, 34–35, 55–69, 84–87, 90–109, 121–124)"
    checked: original
    note: "출처의 jacobiTheta 는 이 항목의 𝚯 와 같은 식으로 정한 함수이다. (1)의 크기, 1 부터의 급수, 정칙이라는 것과 (3)이 이 줄들에 있다. 출처는 1 을 뺀 값의 크기를 2/(1 − exp(−π Im τ))·exp(−π Im τ) 로 어림한다. (7)의 상수는 𝖳(c) 로 적은 다른 꼴이다."
  - ref: stein-modular-forms
    loc: "1.5절 Applications of Modular Forms, (10) Lattices, p.11"
    checked: original
    note: "짝수 유니모듈러 격자 L 의 세타 급수를 q^(λ·λ) 의 합으로 정하고, q^m 의 계수가 길이의 제곱이 m 인 격자점의 개수라고 적는다. (6)의 r_s(n) 은 격자 ℤˢ 에서 같은 것을 센다. ℤˢ 에는 길이의 제곱이 1 인 점이 있으므로 출처가 말하는 짝수 격자는 아니다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 절대합가능하다는 것과 복소수값 함수의 합 $\sum_{n \in \mathbb{Z}}$는 [[absolutely-summable-complex-function|복소수값 함수의 합]], 실변수의 세타 함수 $\mathsf{T} : \mathbb{R}_{>0} \to \mathbb{R}$는 [[theta-function|세타 함수]]의 것이다. 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 거듭제곱은 [[power-of-a-complex-number]], 지수함수 $\exp$는 [[complex-exponential-function]]와 [[exponential-function]], 원주율은 [[definition-of-pi]]의 것이다. 급수의 합과 절대수렴은 [[complex-series]]와 [[absolute-convergence-of-complex-series]], 원소의 개수 $|A|$는 [[number-of-elements-is-unique]], 길이 $s$인 정수의 열 전체의 집합 $\mathbb{Z}^{\{1, \dots, s\}}$은 [[number-of-functions|함수의 개수]], $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$은 [[sum-of-nonnegative-terms-over-a-set]]의 것이다. $z \in \mathfrak{H}$에 대하여 $\mathsf{r} = \exp(\pi i z)$로 쓴다.

**상반평면의 세타 함수.** $z \in \mathfrak{H}$이면 $n$에서의 값이 $\exp(\pi i n^2 z)$인 함수는 $\mathbb{Z}$ 위에서 절대합가능하다(아래 (1)).
$$
\mathbf{\Theta}(z) = \sum_{n \in \mathbb{Z}} \exp(\pi i n^2 z)
$$
로 정한 함수 $\mathbf{\Theta} : \mathfrak{H} \to \mathbb{C}$를 **상반평면의 세타 함수**(theta function on the upper half-plane)라 한다.

**제곱수의 합으로 쓰는 방법의 개수.** $s$가 자연수이고 $n \in \mathbb{Z}_{\ge 0}$일 때, $x_1^2 + \cdots + x_s^2 = n$인 정수의 열 $(x_1, \dots, x_s)$ 전체의 집합은 유한집합이다(아래 (5)). 그 원소의 개수를
$$
\begin{aligned}
r_s(n) = \bigl|\{&x \in \mathbb{Z}^{\{1, \dots, s\}} : \\
&x_1^2 + \cdots + x_s^2 = n\}\bigr|
\end{aligned}
$$
으로 쓴다. $x_k$는 $x$의 $k$번째 항이다. 순서나 부호가 다른 열은 다른 것으로 센다.

다음이 성립한다. 아래에서 $z$는 $\mathfrak{H}$의 점이고 $s$는 자연수이다.

1. (수렴과 정칙) $0 < |\mathsf{r}| = \exp(-\pi \operatorname{Im} z) < 1$이고, 모든 정수 $n$에서 $\exp(\pi i n^2 z) = \mathsf{r}^{n^2}$이다. $n$에서의 값이 $\mathsf{r}^{n^2}$인 함수는 $\mathbb{Z}$ 위에서 절대합가능하고
   $$
   \begin{aligned}
   \mathbf{\Theta}(z) &= 1 + 2\sum_{n=1}^{\infty} \exp(\pi i n^2 z), \\
   |\mathbf{\Theta}(z)| &\le \mathsf{T}(\operatorname{Im} z)
   \end{aligned}
   $$
   이며, 오른쪽의 급수는 절대수렴한다. $\mathbf{\Theta}$는 정칙함수이다.
2. (허수축에서의 값) $t$가 양의 실수이면 $it \in \mathfrak{H}$이고 $\mathbf{\Theta}(it) = \mathsf{T}(t)$이다.
3. (주기) $\mathbf{\Theta}(z + 2) = \mathbf{\Theta}(z)$이다.
4. ($1$만큼 옮기기)
   $$
   \begin{aligned}
   &\mathbf{\Theta}(z + 1) \\
   &\quad = \sum_{n \in \mathbb{Z}} (-1)^n \exp(\pi i n^2 z) \\
   &\quad = 2\,\mathbf{\Theta}(4z) - \mathbf{\Theta}(z)
   \end{aligned}
   $$
   이다.
5. (방법은 유한 개) $n \in \mathbb{Z}_{\ge 0}$이면 $x_1^2 + \cdots + x_s^2 = n$인 $x \in \mathbb{Z}^{\{1, \dots, s\}}$ 전체의 집합은 유한집합이다. $r_s(0) = 1$이다.
6. (거듭제곱의 전개) $n$에서의 값이 $r_s(n)\,\mathsf{r}^n$인 함수는 $\mathbb{Z}_{\ge 0}$ 위에서 절대합가능하고
   $$
   \begin{aligned}
   \mathbf{\Theta}(z)^s &= \sum_{n=0}^{\infty} r_s(n)\,\mathsf{r}^n, \\
   \mathbf{\Theta}(z + 1)^s &= \sum_{n=0}^{\infty} (-1)^n r_s(n)\,\mathsf{r}^n
   \end{aligned}
   $$
   이다. 두 급수는 절대수렴한다.
7. ($1$과의 차이) $c$가 양의 실수이고 $\operatorname{Im} z \ge c$이면 $|\mathbf{\Theta}(z)| \le \mathsf{T}(c)$이고
   $$
   \begin{aligned}
   &|\mathbf{\Theta}(z)^s - 1| \le C\,|\mathsf{r}|, \\
   &|\mathbf{\Theta}(z + 1)^s - 1| \le C\,|\mathsf{r}|, \\
   &C = \exp(\pi c)\,\bigl(\mathsf{T}(c)^s - 1\bigr)
   \end{aligned}
   $$
   이다. $C$는 $c$와 $s$만으로 정해지는 실수이다.
:::

:::english
The upper half-plane $\mathfrak{H}$, absolute summability and the sum $\sum_{n \in \mathbb{Z}}$ of a complex-valued function, and the theta function $\mathsf{T} : \mathbb{R}_{>0} \to \mathbb{R}$ of a real variable are as in their entries. The operations of the field $\mathbb{C}$, the convention for writing real numbers in place of complex numbers, powers, the exponential function $\exp$ and the number $\pi$ are as in their entries. So are sums of series and absolute convergence, the number of elements $|A|$, the set $\mathbb{Z}^{\{1, \dots, s\}}$ of all sequences of integers of length $s$, and $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$. For $z \in \mathfrak{H}$ we write $\mathsf{r} = \exp(\pi i z)$.

**Theta function on the upper half-plane.** If $z \in \mathfrak{H}$, then the function whose value at $n$ is $\exp(\pi i n^2 z)$ is absolutely summable over $\mathbb{Z}$ (see (1) below). The function $\mathbf{\Theta} : \mathfrak{H} \to \mathbb{C}$ given by $\mathbf{\Theta}(z) = \sum_{n \in \mathbb{Z}} \exp(\pi i n^2 z)$ is called the **theta function on the upper half-plane**.

**Number of representations as a sum of squares.** If $s$ is a natural number and $n \in \mathbb{Z}_{\ge 0}$, the set of all sequences of integers $(x_1, \dots, x_s)$ with $x_1^2 + \cdots + x_s^2 = n$ is finite (see (5) below). Its number of elements is written $r_s(n)$. Here $x_k$ is the $k$th term of $x$. Sequences that differ in order or in signs are counted as different.

The following hold. Below, $z$ is a point of $\mathfrak{H}$ and $s$ is a natural number.

(1) (Convergence and holomorphy) $0 < |\mathsf{r}| = \exp(-\pi \operatorname{Im} z) < 1$, and $\exp(\pi i n^2 z) = \mathsf{r}^{n^2}$ for every integer $n$. The function whose value at $n$ is $\mathsf{r}^{n^2}$ is absolutely summable over $\mathbb{Z}$, and $\mathbf{\Theta}(z) = 1 + 2\sum_{n=1}^{\infty} \exp(\pi i n^2 z)$ and $|\mathbf{\Theta}(z)| \le \mathsf{T}(\operatorname{Im} z)$, where the series on the right converges absolutely. The function $\mathbf{\Theta}$ is holomorphic.

(2) (Values on the imaginary axis) If $t$ is a positive real number, then $it \in \mathfrak{H}$ and $\mathbf{\Theta}(it) = \mathsf{T}(t)$.

(3) (Period) $\mathbf{\Theta}(z + 2) = \mathbf{\Theta}(z)$.

(4) (Shift by $1$) $\mathbf{\Theta}(z + 1) = \sum_{n \in \mathbb{Z}} (-1)^n \exp(\pi i n^2 z) = 2\,\mathbf{\Theta}(4z) - \mathbf{\Theta}(z)$.

(5) (Finitely many representations) If $n \in \mathbb{Z}_{\ge 0}$, the set of all $x \in \mathbb{Z}^{\{1, \dots, s\}}$ with $x_1^2 + \cdots + x_s^2 = n$ is finite. We have $r_s(0) = 1$.

(6) (Expansion of powers) The function whose value at $n$ is $r_s(n)\,\mathsf{r}^n$ is absolutely summable over $\mathbb{Z}_{\ge 0}$, and $\mathbf{\Theta}(z)^s = \sum_{n=0}^{\infty} r_s(n)\,\mathsf{r}^n$ and $\mathbf{\Theta}(z + 1)^s = \sum_{n=0}^{\infty} (-1)^n r_s(n)\,\mathsf{r}^n$. Both series converge absolutely.

(7) (Distance from $1$) If $c$ is a positive real number and $\operatorname{Im} z \ge c$, then $|\mathbf{\Theta}(z)| \le \mathsf{T}(c)$, and $|\mathbf{\Theta}(z)^s - 1| \le C\,|\mathsf{r}|$ and $|\mathbf{\Theta}(z + 1)^s - 1| \le C\,|\mathsf{r}|$ with $C = \exp(\pi c)\,\bigl(\mathsf{T}(c)^s - 1\bigr)$. The real number $C$ is determined by $c$ and $s$ alone.
:::

## 직관

[[theta-function|세타 함수]] $\mathsf{T}(t)$는 양의 실수 $t$에서만 정한 함수였습니다. $\exp(-\pi n^2 t)$를 $\exp(\pi i n^2 z)$로 쓰고 $z = it$로 보면, 같은 급수가 허수축 밖의 점에서도 뜻을 갖습니다. $\operatorname{Im} z > 0$이면 항의 절댓값이 $\exp(-\pi n^2 \operatorname{Im} z)$이어서 아주 빠르게 작아지기 때문입니다. 이렇게 넓히면 $z$를 옆으로 옮기는 일, 곧 $z$를 $z + 1$이나 $z + 2$로 바꾸는 일을 말할 수 있습니다.

(6)은 세는 문제를 함수로 바꿉니다. $\mathsf{r}^{a^2}$과 $\mathsf{r}^{b^2}$을 곱하면 $\mathsf{r}^{a^2 + b^2}$입니다. 그래서 $\mathbf{\Theta}(z)^2$을 펼치면 정수의 쌍 $(a, b)$마다 항이 하나씩 생기고, $a^2 + b^2 = n$인 항을 모으면 $\mathsf{r}^n$이 $r_2(n)$번 나옵니다. $s$번 곱하면 $s$개의 제곱의 합이 됩니다. 함수 $\mathbf{\Theta}^s$을 잘 알게 되면 개수 $r_s(n)$을 모든 $n$에서 한꺼번에 알게 됩니다.

(4)의 부호 $(-1)^n$은 $n^2$과 $n$이 함께 짝수이거나 함께 홀수라는 데서 나옵니다. 짝수 번째 항만 모은 합은 $\mathbf{\Theta}(4z)$이므로, 부호를 붙인 합은 짝수 부분의 두 배에서 전체를 뺀 것입니다.

$\mathsf{r}$은 $z$를 $1$만큼 옮기면 부호가 바뀌고 $2$만큼 옮겨야 제자리로 옵니다. $\mathbf{\Theta}$의 주기가 $2$인 것이 이 때문입니다.

## 증명

:::idea
항의 절댓값이 실변수의 세타 함수 $\mathsf{T}(\operatorname{Im} z)$의 항과 같으므로 수렴은 이미 알고 있는 것에서 나온다. 거듭제곱의 전개는 $s$에 대한 귀납법으로 $\mathbf{\Theta}(z)^s$을 정수의 열 전체 위의 합으로 쓴 뒤, 제곱의 합이 같은 열끼리 모은 것이다.
:::

:::hint
$|\exp(\pi i n^2 z)|$를 $\operatorname{Im} z$로 써 보세요.
:::

:::hint
(4)에서는 $n(n - 1)$이 늘 짝수라는 것을 쓰고, 짝수 $n = 2m$인 항만 모은 합이 무엇인지 보세요.
:::

:::hint
(6)에서는 길이 $s + 1$인 열을 길이 $s$인 열과 정수 하나의 쌍으로 보고, 두 합의 곱을 곱집합 위의 합으로 바꾸세요.
:::

:::proof
**1의 증명.** $y = \operatorname{Im} z > 0$이라 하자. $n$이 정수이면 $\operatorname{Re}(\pi i n^2 z) = -\pi n^2 y$이므로 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해 $|\exp(\pi i n^2 z)| = \exp(-\pi n^2 y)$이다. 특히 $|\mathsf{r}| = \exp(-\pi y)$이고, 이 수는 양수이며 $1$보다 작다([[exponential-function|지수함수]]의 (1), (2)). 같은 덧셈 법칙의 (3)에 의해 $\exp(\pi i n^2 z) = \mathsf{r}^{n^2}$이다.

[[theta-function|세타 함수]]의 (1)에 의해 $n$에서의 값이 $\exp(-\pi n^2 y)$인 정수로 번호가 붙은 복소수열은 양쪽으로 절대수렴하고 그 양쪽 합의 극한은 $\mathsf{T}(y)$이다. [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (8)의 (i)에 의해 $n$에서의 값이 $\exp(-\pi n^2 y)$인 함수는 $\mathbb{Z}$ 위에서 절대합가능하고 합이 $\mathsf{T}(y)$이다. $\exp(\pi i n^2 z)$의 절댓값이 이 값이므로 $n$에서의 값이 $\exp(\pi i n^2 z)$인 함수도 절대합가능하고, 같은 항목의 (3)의 (i)에 의해 $|\mathbf{\Theta}(z)| \le \mathsf{T}(y)$이다. $n = 0$인 항은 $1$이고 $n$과 $-n$에서의 값이 같으므로, (8)의 (i)에 의해
$$
\begin{aligned}
\mathbf{\Theta}(z) &= 1 + \sum_{n=1}^{\infty} 2\exp(\pi i n^2 z) \\
&= 1 + 2\sum_{n=1}^{\infty} \exp(\pi i n^2 z)
\end{aligned}
$$
이고 급수는 절대수렴한다. 상수배를 밖으로 내는 것은 [[complex-series|복소 급수]]의 (5)이다.

(정칙) 자연수 $n$에 대하여 $f_n(z) = \exp(\pi i n^2 z)$라 하면 $f_n$은 $\mathfrak{H}$ 위의 정칙함수이다([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)). $a \in \mathfrak{H}$이고 $\delta = (\operatorname{Im} a)/2$라 하자. [[upper-half-plane|상반평면]]의 (4)에 의해 $\delta > 0$, $B(a, \delta) \subseteq \mathfrak{H}$이고 $B(a, \delta)$의 모든 $z$에서 $\delta \le \operatorname{Im} z$이다. 그러므로 이런 $z$와 모든 자연수 $n$에서 $|f_n(z)| \le \exp(-\pi n^2 \delta)$이고, 오른쪽을 항으로 하는 급수는 [[theta-function|세타 함수]]의 (1)에 의해 수렴한다. 곧 $(f_n)$은 $\mathfrak{H}$에서 [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 원판마다 누르는 조건을 만족하고, 그 (2)에 의해 급수의 합은 정칙함수이다. 여기에 $2$를 곱하고 $1$을 더한 $\mathbf{\Theta}$도 정칙함수이다([[complex-derivative-rules|복소 미분의 법칙]]의 (1)).

**2의 증명.** $\operatorname{Im}(it) = t > 0$이므로 $it \in \mathfrak{H}$이다. $\pi i n^2 (it) = -\pi n^2 t$이므로 (1)의 급수는 $1 + 2\sum_{n=1}^{\infty} \exp(-\pi n^2 t)$이고, 이것은 $\mathsf{T}(t)$의 정의이다. 실수 항의 급수를 복소수로 읽는 것은 [[complex-series|복소 급수]]의 (3)이다.

**4의 증명.** [[definition-of-pi|원주율]]의 (3)의 (ii)에 의해 $\exp(i\pi/2) = i$이므로 $\exp(\pi i) = i^2 = -1$이다([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)). $n$을 정수라 하자. 덧셈 법칙의 (1)과 (3)에 의해
$$
\begin{aligned}
&\exp(\pi i n^2 (z + 1)) \\
&\quad = \exp(\pi i n^2 z)\,(-1)^{n^2}
\end{aligned}
$$
이다. $n$과 $n - 1$ 가운데 하나는 짝수이므로 $n^2 - n = n(n - 1) = 2a$인 정수 $a$가 있고([[even-and-odd|짝수와 홀수]]), [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)에 의해 $(-1)^{n^2} = (-1)^{2a}(-1)^n = (-1)^n$이다. 이것을 모든 정수 $n$에 대해 더하면 첫째 등식이다.

$e(n) = \exp(\pi i n^2 z)$로 쓰고, 짝수 전체의 집합을 $E$라 하자. [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (5)의 (i)에 의해 $e$는 $E$와 $\mathbb{Z} - E$ 위에서 절대합가능하고
$$
\begin{aligned}
&\sum_{n \in \mathbb{Z}} (-1)^n e(n) \\
&\quad = \sum_{n \in E} e(n) - \sum_{n \in \mathbb{Z} - E} e(n) \\
&\quad = 2\sum_{n \in E} e(n) - \sum_{n \in \mathbb{Z}} e(n)
\end{aligned}
$$
이다. 짝수 $n$에서 $(-1)^n = 1$, 홀수 $n$에서 $(-1)^n = -1$임을 썼다. $m$을 $2m$으로 보내는 함수 $\mathbb{Z} \to E$는 전단사이고 $e(2m) = \exp(\pi i m^2 (4z))$이다. $4z \in \mathfrak{H}$이므로([[upper-half-plane|상반평면]]의 (3)) 같은 항목의 (4)에 의해 $\sum_{n \in E} e(n) = \mathbf{\Theta}(4z)$이다. 이것이 둘째 등식이다.

**3의 증명.** 위와 같이 $\exp(\pi i n^2 (z + 2)) = \exp(\pi i n^2 z)\,(-1)^{2n^2}$이고 $(-1)^{2n^2} = 1$이므로 두 합의 항이 모두 같다.

**5의 증명.** $x \in \mathbb{Z}^{\{1, \dots, s\}}$에 대하여 $\kappa_s(x) = \sum_{k=1}^{s} x_k^2$으로 둔다. $x_k^2$은 $0$ 이상인 정수이므로([[power-of-a-real-number|실수의 거듭제곱]]의 (7)) $\kappa_s(x) \in \mathbb{Z}_{\ge 0}$이고, $1 \le k \le s$인 모든 $k$에서
$$
x_k^2 \le \sum_{j=1}^{k} x_j^2 \le \kappa_s(x)
$$
이다. $0$ 이상인 항을 하나씩 더해 갈 때 합이 줄지 않기 때문이다([[finite-sum-of-reals|실수의 유한 합]]의 (3), [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (6)).

$\kappa_s(x) = n$이라 하자. $x_k$가 정수이므로 $|x_k| \le x_k^2 \le n$이다. 따라서 $x$는 집합 $Y = \{m \in \mathbb{Z} : -n \le m \le n\}$의 원소의 길이 $s$인 열이다. $Y$는 유한집합이므로 $Y^{\{1, \dots, s\}}$은 유한집합이고([[number-of-functions|함수의 개수]]의 (3)), 그 부분집합도 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 1). $n = 0$이면 모든 $x_k$가 $0$이고, 모든 항이 $0$인 열은 실제로 $\kappa_s(x) = 0$이므로 $r_s(0) = 1$이다.

**6의 증명.** (열 전체 위의 합) 모든 자연수 $s$에서 $x$에서의 값이 $\mathsf{r}^{\kappa_s(x)}$인 함수는 $\mathbb{Z}^{\{1, \dots, s\}}$ 위에서 절대합가능하고 그 합이 $\mathbf{\Theta}(z)^s$임을 $s$에 대한 귀납법으로 보인다. $s = 1$이면 $x$를 $x_1$로 보내는 함수가 $\mathbb{Z}^{\{1\}}$에서 $\mathbb{Z}$로의 전단사이고 $\kappa_1(x) = x_1^2$이므로, (1)과 [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (4)에서 나온다.

$s$에서 성립한다고 하자. $x \in \mathbb{Z}^{\{1, \dots, s+1\}}$에 처음 $s$개의 항의 열 $x'$과 $x_{s+1}$의 쌍을 대응시키는 함수는 $\mathbb{Z}^{\{1, \dots, s\}} \times \mathbb{Z}$로의 전단사이다([[number-of-functions|함수의 개수]]의 (2), [[finite-set|유한집합]]의 (F1)). $\kappa_{s+1}(x) = \kappa_s(x') + x_{s+1}^2$이므로
$$
\mathsf{r}^{\kappa_{s+1}(x)} = \mathsf{r}^{\kappa_s(x')} \cdot \mathsf{r}^{x_{s+1}^2}
$$
이다. [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (6)의 (ii)에 의해 오른쪽이 주는 함수는 $\mathbb{Z}^{\{1, \dots, s\}} \times \mathbb{Z}$ 위에서 절대합가능하고 합은 $\mathbf{\Theta}(z)^s\,\mathbf{\Theta}(z) = \mathbf{\Theta}(z)^{s+1}$이다. 그 (4)에 의해 $s + 1$에서도 성립한다.

(모으기) 같은 항목의 (5)의 (ii)를 함수 $\kappa_s : \mathbb{Z}^{\{1, \dots, s\}} \to \mathbb{Z}_{\ge 0}$에 쓴다. $n \in \mathbb{Z}_{\ge 0}$에 대하여 $\kappa_s(x) = n$인 $x$ 전체의 집합은 (5)에 의해 원소가 $r_s(n)$개인 유한집합이고, 그 위에서 $\mathsf{r}^{\kappa_s(x)}$의 값은 모두 $\mathsf{r}^n$이므로 그 위의 합은 $r_s(n)\,\mathsf{r}^n$이다(복소수값 함수의 합의 (1)의 (iii)). 따라서 $n$에서의 값이 $r_s(n)\,\mathsf{r}^n$인 함수는 $\mathbb{Z}_{\ge 0}$ 위에서 절대합가능하고 합은 $\mathbf{\Theta}(z)^s$이다. 이 합을 $0$부터의 절대수렴하는 급수로 쓰는 것이 복소수값 함수의 합의 (7)의 (iii)이다.

($z + 1$에서) $z + 1 \in \mathfrak{H}$이고 $\exp(\pi i (z + 1)) = -\mathsf{r}$이다. 이미 보인 등식을 $z + 1$에 쓰면 $\mathbf{\Theta}(z + 1)^s = \sum_{n=0}^{\infty} r_s(n)(-\mathsf{r})^n$이고 $(-\mathsf{r})^n = (-1)^n\,\mathsf{r}^n$이다.

**7의 증명.** [[theta-function|세타 함수]]의 (4)에 의해 $\mathsf{T}$는 순감소이므로 (1)에서 $|\mathbf{\Theta}(z)| \le \mathsf{T}(\operatorname{Im} z) \le \mathsf{T}(c)$이다.

$\rho = \exp(-\pi c)$라 하면 $0 < |\mathsf{r}| \le \rho < 1$이다. 점 $ic$에서는 $\exp(\pi i \cdot ic) = \rho$이므로 (2)와 (6)에 의해 $\mathsf{T}(c)^s = \sum_{n=0}^{\infty} r_s(n)\,\rho^n$이고, $r_s(0) = 1$이므로 $\sum_{n=1}^{\infty} r_s(n)\,\rho^n = \mathsf{T}(c)^s - 1$이다. $n \ge 1$이면 $|\mathsf{r}|^n = |\mathsf{r}|\,|\mathsf{r}|^{n-1} \le |\mathsf{r}|\,\rho^{n-1} = |\mathsf{r}|\,\rho^{-1}\rho^n$이다. 그러므로 (6)과 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3)에 의해
$$
\begin{aligned}
&|\mathbf{\Theta}(z)^s - 1| \\
&\quad = \Bigl|\sum_{n=1}^{\infty} r_s(n)\,\mathsf{r}^n\Bigr| \\
&\quad \le |\mathsf{r}|\,\rho^{-1} \sum_{n=1}^{\infty} r_s(n)\,\rho^n \\
&\quad = |\mathsf{r}|\,\exp(\pi c)\,\bigl(\mathsf{T}(c)^s - 1\bigr)
\end{aligned}
$$
이다. $\mathbf{\Theta}(z + 1)^s$의 전개는 항의 부호만 다르고 절댓값이 같으므로 같은 어림이 성립한다.
:::

## 예시와 반례

:::example[제곱수 두 개의 합]
$\mathbf{\Theta}(z) = 1 + 2\mathsf{r} + 2\mathsf{r}^4 + \cdots$을 제곱하면
$$
\begin{aligned}
\mathbf{\Theta}(z)^2 = {}&1 + 4\mathsf{r} + 4\mathsf{r}^2 \\
&+ 4\mathsf{r}^4 + 8\mathsf{r}^5 + \cdots
\end{aligned}
$$
입니다. $\mathsf{r}^5$의 계수 $8$은 $(\pm 1, \pm 2)$ 네 개와 $(\pm 2, \pm 1)$ 네 개를 센 것입니다. $\mathsf{r}^3$의 항이 없는 것은 $3$이 두 정수의 제곱의 합이 아니라는 뜻입니다.
:::

:::example[1 + i 에서의 값]
(4)에 $z = i$를 넣고 (2)를 쓰면 $\mathbf{\Theta}(1 + i) = 2\mathsf{T}(4) - \mathsf{T}(1)$입니다. $\mathsf{T}(4)$는 약 $1.0000070$이고 $\mathsf{T}(1)$은 약 $1.0864348$이므로 $\mathbf{\Theta}(1 + i)$는 약 $0.9135791$입니다. 부호를 붙인 급수 $1 - 2\exp(-\pi) + 2\exp(-4\pi) - \cdots$로 계산해도 같은 수가 나옵니다.
:::

:::counterexample[1 을 주기로 보기]
$\exp(2\pi i z)$는 $z$를 $1$만큼 옮겨도 그대로이므로 $\mathbf{\Theta}$도 그럴 것 같습니다. 그러나 $\mathbf{\Theta}(i) = \mathsf{T}(1)$은 $1$보다 크고, 위의 예에서 $\mathbf{\Theta}(1 + i)$는 $1$보다 작습니다. $\mathbf{\Theta}$의 급수에는 $\exp(2\pi i z)$가 아니라 $\mathsf{r} = \exp(\pi i z)$의 거듭제곱이 나오고, $\mathsf{r}$은 $z$를 $1$만큼 옮기면 부호가 바뀝니다.
:::

:::counterexample[순서와 부호를 무시하고 세기]
$5 = 1^2 + 2^2$이라는 식 하나만 보고 $5$를 두 제곱수의 합으로 쓰는 방법이 하나라고 말할 수도 있습니다. $r_2(5)$는 그렇게 센 수가 아닙니다. $(1, 2)$와 $(2, 1)$, $(-1, 2)$를 모두 다른 열로 세어 $r_2(5) = 8$입니다. 이렇게 세어야 $\mathbf{\Theta}(z)^2$의 계수와 맞습니다.
:::

## 확인 질문

:::check[$r_s(1)$과 $r_s(2)$는 얼마입니까?]
제곱의 합이 $1$이려면 항 하나가 $\pm 1$이고 나머지가 $0$이어야 하므로 $r_s(1) = 2s$입니다. 합이 $2$이려면 항 두 개가 $\pm 1$이고 나머지가 $0$이어야 합니다. 자리 두 개를 고르는 방법이 $s(s - 1)/2$가지이고 부호가 네 가지이므로 $r_s(2) = 2s(s - 1)$입니다. $s = 1$이면 $0$이고, 이것은 $2$가 정수의 제곱이 아니라는 것과 맞습니다.
:::

:::check[(7)에서 $c$를 $0$으로 바꿀 수 있습니까?]
바꿀 수 없습니다. $\mathsf{T}(0)$은 정해져 있지 않습니다. $z = it$에서 $t$가 $0$에 가까우면 $|\mathsf{r}|$은 $1$보다 작지만 $\mathbf{\Theta}(it) = \mathsf{T}(t)$는 얼마든지 커집니다. 예컨대 $\mathsf{T}(1/100)$은 $10$보다 큽니다. 그래서 $\mathfrak{H}$ 전체에서 통하는 상수 $C$는 없습니다.
:::
