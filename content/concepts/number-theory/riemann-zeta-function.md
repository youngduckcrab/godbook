---
title: 리만 제타 함수
title_en: Riemann Zeta Function
aliases: [제타 함수, ζ(s), 리만 제타함수, Riemann zeta function]
kind: definition
field: number-theory
msc: ["11M06"]
level: undergrad
summary: "실수부가 1 보다 큰 복소수 s 에서 n 의 -s 제곱을 모든 자연수에 걸쳐 더한 합이다. 그 반평면에서 정칙이고 항별로 미분할 수 있으며, 실수 u 에서의 값은 1/(u-1) 과 u/(u-1) 사이에 있고, 절댓값은 실수부에서의 값 이하이다."
requires: [arithmetic-function, dirichlet-series, product-of-dirichlet-series, dirichlet-convolution, natural-logarithm, real-power, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-power-of-a-positive-real, complex-series, absolute-convergence-of-complex-series, right-half-plane, complex-derivative, sum-of-a-series, p-series, integral-test-for-series, integrals-with-logarithm-and-exponential, derivative-and-monotonicity, limit-of-sequence, limit-is-unique, harmonic-series-diverges]
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "3절 식 (3.1)과 그 뒤의 계산, pp.5–6; Remark 3.8, p.7; Remark 5.6, p.11"
    checked: original
    note: "출처는 Re s > 1 에서 ζ(s) = Σ 1/n^s 로 정의하고, Re s ≥ σ > 1 이면 |n^s| = n^{Re s} ≥ n^σ 이므로 M 판정법에 의해 절대수렴하고 고르게 수렴하며, σ 가 임의이므로 합이 Re s > 1 에서 정칙이라고 한다. (1)의 수렴과 정칙이 같은 내용이다. (4)는 그 문단의 부등식 |Σ 1/n^s| ≤ Σ 1/n^σ 를 σ = Re s 로 쓴 것이다. 정칙을 출처는 analytic 이라 쓴다. s 가 1 로 갈 때 급수의 항이 조화급수의 항으로 간다는 것은 Remark 3.8 에 있고, 예시에 나오는 ζ(2) 는 Remark 5.6 이 π²/6 이라고 적는 값이다."
  - ref: mathlib4-zeta
    loc: "zeta_eq_tsum_one_div_nat_cpow 와 그 앞 주석, RiemannZeta.lean:204–210; tendsto_sub_mul_tsum_nat_rpow, 253–262; tsum_riemannZetaSummand, DirichletLSeries.lean:61–66"
    checked: original
    note: "출처는 제타 함수를 다른 식으로 정의하고 1 < Re s 에서 이 급수의 합과 같다는 것을 정리로 진술한다. 앞 주석은 Re s ≤ 1 이면 합이 발산하고 다른 정의를 쓴다고 적는다. 이 항목은 급수의 합을 정의로 삼고 1 < Re s 에서만 정한다. tendsto_sub_mul_tsum_nat_rpow 는 실수 s 가 1 보다 큰 쪽에서 1 로 갈 때 (s − 1)Σ 1/n^s 가 1 로 간다는 것이고, (3)의 마지막 부등식에서 나오는 결론과 같다."
  - ref: avigad-morris-dirichlet-character
    loc: "3.1절, p.13"
    checked: original
    note: "역사 절의 근거이다. 출처는 오일러의 증명이 실수 s 에서 정의한 ζ(s) = Σ n^{−s} 를 중심으로 한다고 적고, 괄호 안에서 리만이 뒤에 해석적 연속으로 복소평면 전체로 넓혔다고 적는다. 같은 쪽에서 이 급수가 1 보다 큰 a 마다 [a, ∞) 위에서 고르게 수렴한다고 증명 없이 적는다."
  - ref: stein-elementary-number-theory
    loc: "1.2.4 소절, 표 1.2 앞의 문장, pp.16–17"
    checked: original
    note: "출처는 ζ(s) 를 'a complex analytic function on C \\ {1} that extends the function' 뒤에 급수를 적어 소개한다. 이 항목이 정하는 것은 그 급수로 정한 쪽이다."
  - ref: hol-light-prime-number-theorem
    loc: "ZETA_CONVERGES 와 COMPLEX_DERIVATIVE_ZETA_CONVERGES, pnt.ml:172–184"
    checked: original
    note: "출처는 Re s > 1 에서 Σ 1/n^s 가 ζ(s) 로 수렴한다는 것과, n 번째 항이 −log n/n^s 인 급수가 ζ′(s) 로 수렴한다는 것을 진술한다. 뒤의 것이 (1)의 도함수의 식이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
산술함수 $\mathbf{1}$은 [[arithmetic-function|산술함수와 곱셈적 함수]], 디리클레 급수는 [[dirichlet-series|디리클레 급수]]의 것이고, 자연수 $n$과 복소수 $s$에 대한 $n^{-s}$은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 것이다. $\operatorname{Re}$는 [[complex-number]], 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 오른쪽 반평면 $\mathbb{H}_1 = \{s \in \mathbb{C} : 1 < \operatorname{Re} s\}$은 [[right-half-plane|오른쪽 반평면]], 정칙함수와 도함수는 [[complex-derivative|복소 미분]], 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

**리만 제타 함수.** $1 < \operatorname{Re} s$인 복소수 $s$에서 $\mathbf{1}$의 디리클레 급수는 절대수렴한다(아래 (1)). 그 합을
$$
\zeta(s) = \sum_{n=1}^{\infty} n^{-s}
$$
으로 쓴다. 이렇게 정한 함수 $\zeta : \mathbb{H}_1 \to \mathbb{C}$를 **리만 제타 함수**(Riemann zeta function)라 한다. 이 항목이 정하는 것은 $1 < \operatorname{Re} s$인 $s$에서의 값뿐이다. 실수 $u > 1$에 대하여 $\zeta(\iota(u))$를 $\zeta(u)$로도 쓴다.

다음이 성립한다. 아래에서 $s$는 $1 < \operatorname{Re} s$인 복소수이고 $u$는 $1 < u$인 실수이다.

1. (절대수렴과 정칙) $1 < c$인 모든 실수 $c$에서 $\sum n^{-c}$이 수렴하고, $\mathbf{1}$의 디리클레 급수는 $s$에서 절대수렴한다. $\zeta$는 $\mathbb{H}_1$ 위의 정칙함수이고, $n$번째 항이 $(\ln n)\,n^{-s}$인 복소수열의 급수는 절대수렴하며
   $$
   \zeta'(s) = -\sum_{n=1}^{\infty} (\ln n)\,n^{-s}
   $$
   이다.
2. (실수에서의 값) $\zeta(u)$는 실수인 복소수이고, $n$번째 항이 $n^{-u}$인 실수열의 급수의 합과 같다. 곧 $\zeta(\iota(u)) = \iota\bigl(\sum_{n=1}^{\infty} n^{-u}\bigr)$이다.
3. (실수에서의 크기)
   $$
   \frac{1}{u - 1} \le \zeta(u) \le \frac{u}{u - 1}
   $$
   이고 $1 \le \zeta(u)$이다. 따라서 $1 \le (u - 1)\,\zeta(u) \le u$이다.
4. (절댓값) $|\zeta(s)| \le \zeta(\operatorname{Re} s)$이다.
5. (켤레) $1 < \operatorname{Re} \overline{s}$이고 $\zeta(\overline{s}) = \overline{\zeta(s)}$이다.
:::

:::english
The arithmetic function $\mathbf{1}$ is that of the entry on arithmetic functions, Dirichlet series are those of their own entry, and $n^{-s}$ for a natural number $n$ and a complex number $s$ is that of the entry on complex powers of a positive real number. $\operatorname{Re}$, the function $\iota$, the convention of writing a real number in place of a complex number, conjugates and moduli are those of the entries on complex numbers. The right half-plane $\mathbb{H}_1 = \{s \in \mathbb{C} : 1 < \operatorname{Re} s\}$ is that of its own entry, holomorphic functions and derivatives are those of the entry on complex differentiation, and $\ln$ is the natural logarithm.

**Riemann zeta function.** At a complex number $s$ with $1 < \operatorname{Re} s$ the Dirichlet series of $\mathbf{1}$ converges absolutely (see (1) below). Its sum is written
$$
\zeta(s) = \sum_{n=1}^{\infty} n^{-s}.
$$
The function $\zeta : \mathbb{H}_1 \to \mathbb{C}$ defined in this way is called the **Riemann zeta function**. This entry defines only the values at $s$ with $1 < \operatorname{Re} s$. For a real number $u > 1$, $\zeta(\iota(u))$ is also written $\zeta(u)$.

The following hold. Below, $s$ is a complex number with $1 < \operatorname{Re} s$ and $u$ is a real number with $1 < u$.

1. (Absolute convergence and holomorphy) $\sum n^{-c}$ converges for every real $c$ with $1 < c$, and the Dirichlet series of $\mathbf{1}$ converges absolutely at $s$. $\zeta$ is a holomorphic function on $\mathbb{H}_1$, the series of the complex sequence whose $n$th term is $(\ln n)\,n^{-s}$ converges absolutely, and
   $$
   \zeta'(s) = -\sum_{n=1}^{\infty} (\ln n)\,n^{-s}.
   $$
2. (Values at real points) $\zeta(u)$ is a real complex number and equals the sum of the series of the real sequence whose $n$th term is $n^{-u}$; that is, $\zeta(\iota(u)) = \iota\bigl(\sum_{n=1}^{\infty} n^{-u}\bigr)$.
3. (Size at real points)
   $$
   \frac{1}{u - 1} \le \zeta(u) \le \frac{u}{u - 1}
   $$
   and $1 \le \zeta(u)$. Hence $1 \le (u - 1)\,\zeta(u) \le u$.
4. (Modulus) $|\zeta(s)| \le \zeta(\operatorname{Re} s)$.
5. (Conjugates) $1 < \operatorname{Re} \overline{s}$ and $\zeta(\overline{s}) = \overline{\zeta(s)}$.
:::

## 직관

계수가 모두 $1$인 디리클레 급수가 제타 함수입니다. [[product-of-dirichlet-series|디리클레 급수의 곱]]에 의해 $\zeta(s)$를 곱하는 일은 계수 쪽에서 $\mathbf{1}$과의 디리클레 곱을 만드는 일, 곧 약수 위의 합을 만드는 일에 해당합니다. 그래서 약수에 관한 등식을 $\zeta(s)$에 관한 등식으로 옮길 수 있습니다.

실수 $u > 1$에서 $\zeta(u)$는 $p$-급수의 합입니다. 적분 $\int_1^m x^{-u}\,dx$는 $m$이 커질 때 $1/(u - 1)$로 가고, (3)은 $\zeta(u)$가 이 값과 $1$ 이하로 차이 난다는 말입니다. $u$가 $1$에 가까워지면 $\zeta(u)$는 한없이 커지지만, 커지는 빠르기는 $1/(u - 1)$로 정해져 있습니다. $u - 1$을 곱하면 $1$과 $u$ 사이에 갇히기 때문입니다.

(4)는 $s$의 허수부가 무엇이든 $|\zeta(s)|$가 실수부에서의 값을 넘지 않는다는 것입니다. $s = \operatorname{Re} s$일 때는 모든 항이 양수라 서로 지우는 것이 없고, 허수부가 있으면 항들의 방향이 달라져 합이 작아질 수 있습니다.

## 증명

"급수 (n)"은 [[dirichlet-series|디리클레 급수]]의 번호입니다. $\mathbf{1}(n) = 1$이므로 $\mathbf{1}$의 $s$에서의 디리클레 급수의 $n$번째 항은 $n^{-s}$입니다.

:::proof
**1의 증명.** 급수 (2)를 $f = \mathbf{1}$, $A = 1$, $b = 0$으로 쓰면 $1 < c$인 모든 $c$에서 $\sum n^{-c}$이 수렴하고, $1 < \operatorname{Re} s$에서 절대수렴한다. 나머지는 급수 (3)의 (ii)를 $c_0 = 1$로 쓴 것이다.

**2의 증명.** (1)과 급수 (6)의 (i)이다.

**3의 증명.** $D = \{x \in \mathbb{R} : 1 \le x\}$ 위에서 $h(x) = x^{-u}$으로 정한 함수를 생각한다. [[real-power]]의 (4)의 (i)과 (6)의 (ii)에 의해 $0 < h(x)$이고 $h$는 순감소이므로 [[integral-test-for-series|급수의 적분 판정법]]의 가정을 만족한다. $-u \ne -1$이므로 [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (3)에 의해 자연수 $m$에서
$$
\begin{aligned}
I_m &= \int_1^m x^{-u}\,dx \\
&= \frac{m^{1 - u} - 1}{1 - u} \\
&= \frac{1}{u - 1} - \frac{(m^{u - 1})^{-1}}{u - 1}
\end{aligned}
$$
이다. $0 < u - 1$이므로 [[p-series]]의 (5)에 의해 $m$이 커질 때 $(m^{u-1})^{-1}$은 $0$으로 수렴하고, 따라서 $(I_m)$은 $L = 1/(u - 1)$로 수렴한다. (1)에 의해 $n^{-u}$의 급수가 수렴하므로 [[integral-test-for-series|급수의 적분 판정법]]의 (3)에 의해
$$
\frac{1}{u - 1} \le \sum_{n=1}^{\infty} n^{-u} \le 1 + \frac{1}{u - 1}
$$
이고, 오른쪽은 $u/(u - 1)$이다. 가운데는 (2)에 의해 $\zeta(u)$이다. 모든 항이 양수이고 첫 항이 $1$이므로 [[sum-of-a-series]]의 (4)의 (ii)에 의해 $1 \le \zeta(u)$이다. 부등식에 양수 $u - 1$을 곱하면 마지막 문장을 얻는다.

**4의 증명.** 급수 (1)을 $f = \mathbf{1}$, $c = \operatorname{Re} s$로 쓰면 $|\zeta(s)| \le \sum_{n=1}^{\infty} n^{-\operatorname{Re} s}$이고, 오른쪽은 (2)에 의해 $\zeta(\operatorname{Re} s)$이다.

**5의 증명.** [[complex-conjugate]]의 (1)에 의해 $\operatorname{Re} \overline{s} = \operatorname{Re} s$이다. 급수 (6)의 (ii)를 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[$u = 2$, $u = \tfrac{3}{2}$, $u = 1.01$에서의 값]
(3)에 의해 $1 \le \zeta(2) \le 2$, $2 \le \zeta(\tfrac{3}{2}) \le 3$, $100 \le \zeta(1.01) \le 101$입니다. 계산하면 $\zeta(2) = 1.6449\ldots$, $\zeta(\tfrac{3}{2}) = 2.6123\ldots$, $\zeta(1.01) = 100.5779\ldots$입니다.
:::

:::example[$s = 2 + 3i$에서의 값]
계산하면 $\zeta(2 + 3i) = 0.7980\ldots - 0.1137\ldots i$이고 $|\zeta(2 + 3i)| = 0.8060\ldots$입니다. (4)의 $|\zeta(2 + 3i)| \le \zeta(2) = 1.6449\ldots$과 맞습니다. (5)에 의해 $\zeta(2 - 3i) = 0.7980\ldots + 0.1137\ldots i$입니다. 실수 $u$에서는 $1 \le \zeta(u)$이지만 이 점에서는 절댓값이 $1$보다 작습니다.
:::

:::counterexample[$s = 1$에서는 급수로 값을 정할 수 없다]
$s = 1$이면 $n$번째 항이 $n^{-1}$인 조화급수가 되어 발산합니다([[harmonic-series-diverges|조화급수의 발산]]). $\operatorname{Re} s = 1$인 다른 점에서도 $|n^{-s}| = n^{-1}$이므로 급수는 절대수렴하지 않습니다. (1)의 가정 $1 < \operatorname{Re} s$를 $1 \le \operatorname{Re} s$로 바꿀 수 없습니다.
:::

## 역사와 맥락

Avigad와 Morris에 따르면 오일러가 소수의 역수의 합이 발산한다는 것을 증명할 때 중심에 놓은 것이 실수 $s$에서 정의한 $\zeta(s) = \sum n^{-s}$이고, 리만이 뒤에 이 함수를 복소평면으로 넓혔습니다.

## 확인 질문

:::check[(3)에서 $u$가 $1$보다 큰 채로 $1$로 가까워지면 $(u - 1)\zeta(u)$는 어떻게 되는가?]
$1 \le (u - 1)\zeta(u) \le u$이므로 $1$과의 차이가 $u - 1$ 이하입니다. 따라서 $u$가 $1$로 가까워지면 $(u - 1)\zeta(u)$는 $1$로 갑니다. $u = 1.01$이면 $0.01 \cdot 100.5779\ldots = 1.0057\ldots$로 $1$과 $1.01$ 사이에 있습니다.
:::

:::check[$\zeta$가 $\mathbb{H}_1$ 전체에서 정칙임을 보이는 데, 항을 $\mathbb{H}_1$ 전체에서 한꺼번에 누르는 수렴하는 급수가 있는가?]
없습니다. $M_n$이 $\mathbb{H}_1$의 모든 $s$에서 $|n^{-s}| \le M_n$을 만족하면, $1$에 얼마든지 가까운 $c > 1$에서 $n^{-c} \le M_n$이므로 $n^{-1} \le M_n$이어야 하고, 그러면 $M_n$의 급수는 발산합니다. 그래서 점마다 $1 < c < \operatorname{Re} s$인 $c$를 잡아 $\mathbb{H}_c$ 위에서 $n^{-c}$으로 누릅니다. 이것이 디리클레 급수의 (3)의 (ii)가 하는 일입니다.
:::
