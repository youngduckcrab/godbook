---
title: 감마함수의 배가 공식
title_en: The Duplication Formula for the Gamma Function
aliases: [르장드르의 배가 공식, 감마함수의 두 배 공식, "Legendre duplication formula", "doubling formula for the gamma function"]
kind: theorem
field: complex-analysis
msc: ["33B15"]
level: undergrad
summary: "Γ(s)Γ(s + 1/2) = 2^(1 − 2s) √π Γ(2s) 를 증명한다. 유한 단계의 곱에서 s, s + 1/2, s + 1, … 이 2s, 2s + 1, 2s + 2, … 의 절반이라는 것을 쓰면 𝖦ₙ(s)𝖦ₙ(s + 1/2) 가 𝖦 의 2n + 1 번째 단계로 정확히 바뀌고, 남는 상수의 극한은 중심 이항계수의 월리스 어림이 준다. 모든 복소수에서 성립하는 𝖦 의 등식으로 먼저 쓰고 감마함수의 등식으로 옮긴다."
requires: [complex-number, complex-field, complex-power-of-a-positive-real, gamma-limit-product, extended-gamma-function, factorial-from-zero, square-root-exists, complex-factor-theorem, central-binomial-coefficient-and-wallis, limit-of-sum-and-product, basic-limits, limit-laws-for-complex-sequences, calculus-of-complex-powers, continuity-of-complex-operations, convergence-of-complex-sequences, gamma-of-one-half, zeros-of-reciprocal-gamma]
proof: full
sources:
  - ref: perez-marco-riemann-hypothesis
    loc: "2.3절 First proof of the functional equation, p.12; 6절 Appendix. Euler's Γ-function, p.52"
    checked: original
    note: "출처는 Γ(s/2)Γ((s + 1)/2) = 2^(1 − s) √π Γ(s) 를 적는다. (3)의 꼴이다. 출처는 두 쪽의 극과 차수가 같고 s → 1 에서의 모양이 같다는 것을 확인하면 된다고 하고, 이 항목은 유한 단계의 등식의 극한으로 증명한다. p.12 는 Γ(1 − s) = 2^(−s) π^(−1/2) Γ(1/2 − s/2) Γ(1 − s/2) 를 함수 방정식에 쓴다. (3)의 s 자리에 1 − s 를 넣은 것이다. p.52 는 이어서 Γ(s/n), Γ((s + 1)/n), …, Γ((s + n − 1)/n) 의 곱에 대한 가우스의 공식을 적는데, n = 2 인 경우가 (3)이다."
  - ref: mathlib4-fourier-gamma
    loc: "Complex.Gamma_mul_Gamma_add_half (Mathlib/Analysis/SpecialFunctions/Gamma/Beta.lean:571–601), Real.Gamma_mul_Gamma_add_half (Beta.lean:609–613), Complex.Gammaℝ_mul_Gammaℝ_add_one (Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean:160–172)"
    checked: original
    note: "출처의 진술은 (2)의 등식이다(0 과 음의 정수에서의 값을 0 으로 약속하므로 모든 s 에서 적혀 있다). 출처는 먼저 1/Γ 의 등식으로 바꾸고, 두 쪽이 정함수이며 양의 실수에서 같다는 것과 일치 정리로 증명한다. 1/Γ 의 등식으로 먼저 쓰는 것은 (1)과 같고, 그 등식을 얻는 길은 다르다. Real.Gamma_mul_Gamma_add_half 는 실수에서의 같은 식이고, Gammaℝ_mul_Gammaℝ_add_one 은 (3)을 Gammaℝ(s)·Gammaℝ(s + 1) = 2(2π)^(−s) Γ(s) 로 고쳐 쓴 것이다. 여기서 Gammaℝ(s) 는 π^(−s/2) Γ(s/2) 이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 양수의 복소 거듭제곱 $2^s$는 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]], 정함수 $\mathsf{G}$와 $\mathsf{G}_n$은 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 것이다. $0$ 이하의 정수가 아닌 복소수 $s$에서의 $\Gamma(s)$는 [[extended-gamma-function|감마함수의 연장과 극]], 계승은 [[factorial-from-zero|0부터의 계승]], 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다. 다음이 성립한다.

1. (**$\mathsf{G}$의 등식**) 모든 복소수 $s$에서
   $$
   \begin{aligned}
   &\mathsf{G}(s)\,\mathsf{G}\Bigl(s + \frac{1}{2}\Bigr) \\
   &\quad = \frac{2^{2s-1}}{\sqrt{\pi}}\,\mathsf{G}(2s)
   \end{aligned}
   $$
   이다.
2. (**배가 공식**) $2s$가 $0$ 이하의 정수가 아닌 것은 정확히 $s$와 $s + \frac{1}{2}$이 모두 $0$ 이하의 정수가 아닐 때이고, 이때
   $$
   \begin{aligned}
   &\Gamma(s)\,\Gamma\Bigl(s + \frac{1}{2}\Bigr) \\
   &\quad = 2^{1-2s}\,\sqrt{\pi}\,\Gamma(2s)
   \end{aligned}
   $$
   이다.
3. (절반으로 쓴 꼴) $s$가 $0$ 이하의 정수가 아니면
   $$
   \begin{aligned}
   &\Gamma\Bigl(\frac{s}{2}\Bigr)\,\Gamma\Bigl(\frac{s + 1}{2}\Bigr) \\
   &\quad = 2^{1-s}\,\sqrt{\pi}\,\Gamma(s)
   \end{aligned}
   $$
   이다.
4. (유한 단계) 모든 복소수 $s$와 자연수 $n$에서
   $$
   \begin{aligned}
   &\mathsf{G}_n(s)\,\mathsf{G}_n\Bigl(s + \frac{1}{2}\Bigr) \\
   &\quad = \frac{(2n + 1)!}{2^{2n+2}\,(n!)^2\,\sqrt{n}} \\
   &\qquad \cdot \Bigl(2 + \frac{1}{n}\Bigr)^{2s}\,\mathsf{G}_{2n+1}(2s)
   \end{aligned}
   $$
   이다.
:::

:::english
Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, the complex powers $2^s$ of positive numbers those of the entry on complex powers of a positive real, and the entire functions $\mathsf{G}$ and $\mathsf{G}_n$ those of the entry on the limit giving the reciprocal of the gamma function. $\Gamma(s)$ for a complex number $s$ that is not an integer at most $0$ is that of the entry on the extension of the gamma function and its poles, factorials are those of the entry on factorials from zero, and square roots those of the entry on the existence of square roots. The following hold.

1. (Identity for $\mathsf{G}$) For every complex number $s$,
   $$
   \begin{aligned}
   &\mathsf{G}(s)\,\mathsf{G}\Bigl(s + \frac{1}{2}\Bigr) \\
   &\quad = \frac{2^{2s-1}}{\sqrt{\pi}}\,\mathsf{G}(2s) .
   \end{aligned}
   $$
2. (Duplication formula) $2s$ is not an integer at most $0$ exactly when neither $s$ nor $s + \frac{1}{2}$ is an integer at most $0$, and then
   $$
   \begin{aligned}
   &\Gamma(s)\,\Gamma\Bigl(s + \frac{1}{2}\Bigr) \\
   &\quad = 2^{1-2s}\,\sqrt{\pi}\,\Gamma(2s) .
   \end{aligned}
   $$
3. (The form with halves) If $s$ is not an integer at most $0$, then
   $$
   \begin{aligned}
   &\Gamma\Bigl(\frac{s}{2}\Bigr)\,\Gamma\Bigl(\frac{s + 1}{2}\Bigr) \\
   &\quad = 2^{1-s}\,\sqrt{\pi}\,\Gamma(s) .
   \end{aligned}
   $$
4. (Finite stage) For every complex number $s$ and every natural number $n$,
   $$
   \begin{aligned}
   &\mathsf{G}_n(s)\,\mathsf{G}_n\Bigl(s + \frac{1}{2}\Bigr) \\
   &\quad = \frac{(2n + 1)!}{2^{2n+2}\,(n!)^2\,\sqrt{n}} \\
   &\qquad \cdot \Bigl(2 + \frac{1}{n}\Bigr)^{2s}\,\mathsf{G}_{2n+1}(2s) .
   \end{aligned}
   $$
:::

## 직관

$s$에서 시작해 $1$씩 더한 수 $s, s + 1, s + 2, \dots$와 $s + \frac{1}{2}$에서 시작해 $1$씩 더한 수를 한 줄로 섞어 놓으면 $s, s + \frac{1}{2}, s + 1, s + \frac{3}{2}, \dots$입니다. 이것은 $2s, 2s + 1, 2s + 2, 2s + 3, \dots$의 절반입니다. $\mathsf{G}_n(s)$의 분자가 앞의 열의 곱이고 $\mathsf{G}_n(s + \frac{1}{2})$의 분자가 뒤의 열의 곱이므로, 두 분자를 곱하면 $\mathsf{G}_{2n+1}(2s)$의 분자가 $2$의 거듭제곱을 빼고 그대로 나옵니다.

분자를 맞추고 나면 계승과 $n^{-s}$ 꼴의 인수가 남습니다. 그 가운데 $s$에 따르는 부분은 $(2 + 1/n)^{2s}$로 모이고 이것은 $2^{2s}$로 갑니다. $s$에 따르지 않는 상수는 $(2n + 1)!/(n!)^2$ 꼴이라 중심 이항계수로 쓸 수 있고, 여기서 $\sqrt{\pi}$가 나옵니다.

(1)의 등식에는 나눗셈이 없어서 $s$가 $0$ 이하의 정수이거나 $s + \frac{1}{2}$이 $0$ 이하의 정수인 경우에도 그대로 성립합니다. 이때는 양쪽이 모두 $0$입니다.

## 증명

:::idea
$s(s + 1) \cdots (s + n)$과 $(s + \frac{1}{2}) \cdots (s + \frac{1}{2} + n)$의 곱은 $2^{-(2n+2)} \cdot 2s(2s + 1) \cdots (2s + 2n + 1)$이다. 이것으로 (4)를 얻고, $n$을 키워 (1)을 얻는다. (2)는 (1)의 역수이고 (3)은 $s$를 $s/2$로 바꾼 것이다.
:::

:::hint
$n$을 하나 늘릴 때 왼쪽에 새로 생기는 두 인수의 곱을 $\frac{1}{4}(2s + 2n + 2)(2s + 2n + 3)$으로 쓴다.
:::

:::hint
$\dfrac{(2n + 1)!}{2^{2n+2}\,(n!)^2\,\sqrt{n}}$을 $\dfrac{4^n\,(n!)^2}{\sqrt{n}\,(2n)!}$으로 나타내 보자. 뒤의 것은 $\sqrt{\pi}$로 수렴한다.
:::

:::proof
$0$ 이상인 정수 $m$과 복소수 $z$에 대하여 $P_m(z) = z(z + 1) \cdots (z + m)$으로 둔다.

**1단계: 두 곱을 합치기.** $0$ 이상인 모든 정수 $n$에서
$$
P_n(s)\,P_n\Bigl(s + \frac{1}{2}\Bigr) = \frac{P_{2n+1}(2s)}{2^{2n+2}}
$$
임을 $n$에 대한 귀납법으로 보인다. $n = 0$이면 $s(s + \frac{1}{2}) = \frac{1}{4} \cdot 2s(2s + 1)$이다. $n$에서 성립한다고 하자. [[complex-factor-theorem|복소 인수 정리와 인수분해]]의 (1)의 (i)에 의해 $n + 1$로 갈 때 왼쪽에는
$$
\begin{aligned}
&(s + n + 1)\Bigl(s + n + \frac{3}{2}\Bigr) \\
&\quad = \frac{(2s + 2n + 2)(2s + 2n + 3)}{4}
\end{aligned}
$$
가 곱해지고, $P_{2n+3}(2s) = P_{2n+1}(2s)(2s + 2n + 2)(2s + 2n + 3)$이므로 $n + 1$에서도 성립한다.

**2단계: (4).** $n$을 자연수라 하자. $\mathsf{G}_n(z) = P_n(z)\,n^{-z}/n!$이므로 1단계와 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (3)의 (i)에 의해
$$
\begin{aligned}
&\mathsf{G}_n(s)\,\mathsf{G}_n\Bigl(s + \frac{1}{2}\Bigr) \\
&\quad = \frac{P_{2n+1}(2s)}{2^{2n+2}\,(n!)^2}\,n^{-2s-\frac{1}{2}}
\end{aligned}
$$
이다. 또 $P_{2n+1}(2s) = (2n + 1)!\,(2n + 1)^{2s}\,\mathsf{G}_{2n+1}(2s)$이다. $n^{-1/2} = 1/\sqrt{n}$이고, 같은 항목의 (3)의 (ii)에 의해 $(2n + 1)^{2s}\,n^{-2s} = (2 + 1/n)^{2s}$이므로 (4)가 나온다.

**3단계: 상수의 극한.** 자연수 $n$에 대하여
$$
\begin{aligned}
a_n &= \frac{(2n + 1)!}{2^{2n+2}\,(n!)^2\,\sqrt{n}}, \\
\beta_n &= \frac{4^n\,(n!)^2}{\sqrt{n}\,(2n)!}
\end{aligned}
$$
로 둔다. $(2n + 1)! = (2n + 1)\,(2n)!$이므로
$$
\begin{aligned}
a_n\,\beta_n &= \frac{2n + 1}{4n} \\
&= \frac{1}{2} + \frac{1}{4n}
\end{aligned}
$$
이다. [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (3)에 의해 $(\beta_n)$은 $\sqrt{\pi}$로 수렴하고 모든 $\beta_n$과 $\sqrt{\pi}$는 양수이므로, [[basic-limits|기본적인 극한]]의 (2)와 [[limit-of-sum-and-product|극한의 사칙연산]]의 (4)와 (5)에 의해 $(a_n)$은 $1/(2\sqrt{\pi})$로 수렴한다.

**4단계: (1).** $s$를 복소수라 하자. $x$에서의 값이 $x^{2s}$인 함수 $\mathbb{R}_{>0} \to \mathbb{C}$는 [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (2)에 의해 $2$에서 연속이고 $(2 + 1/n)$은 $2$로 수렴하므로, [[continuity-of-complex-operations|복소수 연산의 연속]]의 (6)의 (ii)에 의해 $\bigl((2 + 1/n)^{2s}\bigr)$은 $2^{2s}$로 수렴한다. $n$번째 항이 $\mathsf{G}_{2n+1}(2s)$인 열은 $(\mathsf{G}_n(2s))$의 부분수열이므로 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (2)에 의해 $\mathsf{G}(2s)$로 수렴한다. (4)의 양변에서 극한을 잡으면 [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (2)와 (6)의 (i)에 의해
$$
\begin{aligned}
&\mathsf{G}(s)\,\mathsf{G}\Bigl(s + \frac{1}{2}\Bigr) \\
&\quad = \frac{1}{2\sqrt{\pi}} \cdot 2^{2s} \cdot \mathsf{G}(2s) \\
&\quad = \frac{2^{2s-1}}{\sqrt{\pi}}\,\mathsf{G}(2s)
\end{aligned}
$$
이다.

**5단계: (2)와 (3).** [[zeros-of-reciprocal-gamma|감마함수의 역수의 영점]]의 (1)의 (i)에 의해, 복소수 $z$가 $0$ 이하의 정수가 아닌 것은 정확히 $\mathsf{G}(z) \ne 0$일 때이다. $2^{2s-1}/\sqrt{\pi} \ne 0$이므로 (1)에 의해 $\mathsf{G}(2s) \ne 0$인 것은 정확히 $\mathsf{G}(s) \ne 0$이고 $\mathsf{G}(s + \frac{1}{2}) \ne 0$일 때이다. 이때 (1)의 양변의 역수를 잡으면 $1/2^{2s-1} = 2^{1-2s}$이므로 (2)를 얻는다. $s$가 $0$ 이하의 정수가 아니면 (2)를 $s/2$에 쓸 수 있고, 그것이 (3)이다.
:::

## 예시와 반례

:::example[$\Gamma(1/4)\,\Gamma(3/4)$]
(2)에서 $s = 1/4$로 두면
$$
\begin{aligned}
&\Gamma\Bigl(\frac{1}{4}\Bigr)\,\Gamma\Bigl(\frac{3}{4}\Bigr) \\
&\quad = 2^{1/2}\,\sqrt{\pi}\;\Gamma\Bigl(\frac{1}{2}\Bigr) \\
&\quad = \sqrt{2}\,\pi
\end{aligned}
$$
입니다. $\Gamma(1/4) \approx 3.6256$과 $\Gamma(3/4) \approx 1.2254$를 따로 간단한 식으로 쓰지 않아도 곱은 정확히 알 수 있습니다.

$s$를 자연수 $n$으로 두면 $(n - 1)!\,\Gamma(n + \frac{1}{2}) = 2^{1-2n}\sqrt{\pi}\,(2n - 1)!$이고, 정리하면 $\Gamma(n + \frac{1}{2}) = (2n)!\,\sqrt{\pi}/(4^n\,n!)$입니다. [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (2)와 같은 식입니다.
:::

:::counterexample[$\Gamma(s + \frac{1}{2})$을 빼고 쓴 식]
$\Gamma(2s)$가 $s$의 지수함수와 $\Gamma(s)$만으로 나타나기를 기대해 $\Gamma(2s) = c\,b^s\,\Gamma(s)$($b$는 양수, $c$는 상수)라는 식을 시험해 봅시다. 자연수 $s = 1, 2, 3$에서 $\Gamma(2s)/\Gamma(s)$의 값은 $1$, $6$, $60$입니다. 이웃한 값의 비가 $6$과 $10$으로 다르므로 $c\,b^s$ 꼴일 수 없습니다. 배가 공식의 둘째 인수 $\Gamma(s + \frac{1}{2})$이 이 어긋남을 메웁니다. $s$가 $1$만큼 늘면 $\Gamma(s + \frac{1}{2})$은 $s + \frac{1}{2}$배가 되므로, $4^s\,\Gamma(s + \frac{1}{2})$은 $4s + 2$배가 됩니다. $s = 1, 2$에서 이것이 $6$과 $10$입니다.
:::

## 확인 질문

:::check[$s = 0$과 $s = -1/2$에서 (1)의 양변]
$s = 0$과 $s = -1/2$에서 (1)의 양변의 값을 구하십시오. 이 두 점에서 (2)를 쓸 수 있습니까?

**답.** $s = 0$이면 왼쪽은 $\mathsf{G}(0)\,\mathsf{G}(1/2) = 0$이고 오른쪽은 $\mathsf{G}(0) = 0$을 인수로 가지므로 $0$입니다. $s = -1/2$이면 왼쪽의 둘째 인수가 $\mathsf{G}(0) = 0$이고 오른쪽은 $\mathsf{G}(-1) = 0$을 인수로 가지므로 역시 양변이 $0$입니다. $2s$가 각각 $0$과 $-1$이므로 (2)는 쓸 수 없습니다. $\Gamma(0)$과 $\Gamma(-1)$은 정의되지 않습니다.
:::

:::check[$\Gamma(1/6)\,\Gamma(2/3)$을 $\Gamma(1/3)$으로]
$\Gamma(1/6)\,\Gamma(2/3)$을 $\Gamma(1/3)$으로 나타내십시오.

**답.** $\frac{1}{6} + \frac{1}{2} = \frac{2}{3}$이므로 (2)에서 $s = 1/6$으로 두면
$$
\begin{aligned}
&\Gamma\Bigl(\frac{1}{6}\Bigr)\,\Gamma\Bigl(\frac{2}{3}\Bigr) \\
&\quad = 2^{2/3}\,\sqrt{\pi}\;\Gamma\Bigl(\frac{1}{3}\Bigr)
\end{aligned}
$$
입니다.
:::
