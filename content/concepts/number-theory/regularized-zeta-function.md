---
title: 함수 Z
title_en: The Function Z
aliases: [제타 함수에 s-1 을 곱한 함수, 정칙이 되게 고친 제타 함수, "(s-1)ζ(s)", regularized zeta function]
kind: definition
field: number-theory
msc: ["11M06"]
level: undergrad
summary: "실수부가 양수인 모든 복소수 s 에서 1 에 합과 적분의 차 c_n(s) 를 모두 더한 값으로 정한 정칙함수이다. s = 1 에서의 값은 1 이고, 실수부가 1 보다 크면 s-1 과 리만 제타 함수의 값의 곱과 같다."
requires: [zeta-comparison-terms, riemann-zeta-function, right-half-plane, complex-power-of-a-positive-real, real-power, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, complex-plane-as-metric-space, complex-derivative, complex-derivative-rules, series-of-holomorphic-functions, complex-series, complex-finite-sum, absolute-convergence-of-complex-series, convergence-of-complex-sequences, limit-laws-for-complex-sequences, sum-of-a-series, p-series]
sources:
  - ref: hol-light-prime-number-theorem
    loc: "NEARZETA_CONVERGES, pnt.ml:257–265 (진술); HOLOMORPHIC_NEARZETA, 326–332 (진술); NEARZETA_BOUND_SHARP, pnt.ml:2569–2576 (진술)"
    checked: original
    note: "출처의 NEARZETA_CONVERGES 를 n = 1 로 읽으면 0 < Re s 에서 c_m(s) 의 급수가 (s − 1)(ζ(s) − 1/(s − 1)) 로 수렴한다는 것이고, 이것이 𝖹(s) − 1 이다. 출처는 제타 함수를 다른 파일에서 먼저 정하고 이 등식을 정리로 보인다. 이 항목은 급수의 합으로 𝖹 를 정한다. HOLOMORPHIC_NEARZETA 는 같은 식이 아무 집합 위에서나 정칙이라는 것이고, n = 1 일 때 (1)의 정칙에 해당한다. NEARZETA_BOUND_SHARP 는 꼬리의 합을 |s(s − 1)|(1/n + 1/Re s)/n^{Re s} 로 누르고, 이 항목의 (4)는 꼬리의 급수를 그대로 둔다."
  - ref: garcia-prime-number-theorem-capstone
    loc: "8절 Theorem 8.2 의 증명의 끝부분, p.14"
    checked: original
    note: "출처는 'ζ(s) = (s−1)^{−1}Z(s), Z(1) = 1, in which Z(s) is analytic near s = 1' 이라고 적는다. 이 항목의 𝖹 는 그 Z 를 0 < Re s 전체에서 정한 것이다. 글자는 정수의 집합 ℤ 와 구별하려고 산세리프체로 쓴다."
  - ref: mathlib4-zeta
    loc: "riemannZeta₁, ZetaAsymp.lean:558–559; riemannZeta₁_one, 564–565; differentiable_riemannZeta₁, 583–585"
    checked: original
    note: "출처는 '(s-1) * riemannZeta s' 를 s = 1 에서 채운 함수를 riemannZeta₁ 이라 하고, 그 1 에서의 값이 1 이라는 것과 복소평면 전체에서 미분가능하다는 것을 보인다. 0 < Re s 에서 이 항목의 𝖹 와 같은 함수이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
함수 $c_n$은 [[zeta-comparison-terms|합과 적분의 차]], 리만 제타 함수 $\zeta : \mathbb{H}_1 \to \mathbb{C}$는 [[riemann-zeta-function|리만 제타 함수]]의 것이다. 오른쪽 반평면 $\mathbb{H}_c = \{s \in \mathbb{C} : c < \operatorname{Re} s\}$는 [[right-half-plane|오른쪽 반평면]], 자연수의 복소 거듭제곱은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 것이다. $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 정칙함수와 도함수는 [[complex-derivative|복소 미분]], 복소 급수의 합과 절대수렴은 [[complex-series|복소 급수]]와 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]], 실수 항의 급수의 합은 [[sum-of-a-series]]의 것이다.

**함수 $\mathsf{Z}$.** $0 < \operatorname{Re} s$인 복소수 $s$에서 $n$번째 항이 $c_n(s)$인 복소수열의 급수는 절대수렴한다(아래 (1)). 함수 $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$를
$$
\mathsf{Z}(s) = 1 + \sum_{n=1}^{\infty} c_n(s)
$$
로 정한다.

다음이 성립한다. 아래에서 $s$는 $0 < \operatorname{Re} s$인 복소수이고 $N$은 자연수이다.

1. (절대수렴과 정칙) $c_n(s)$의 급수는 절대수렴한다. $\mathsf{Z}$는 $\mathbb{H}_0$ 위의 정칙함수이고, $c_n'(s)$의 급수도 절대수렴하며 $\mathsf{Z}'(s) = \sum_{n=1}^{\infty} c_n'(s)$이다.
2. ($1$에서의 값) $\mathsf{Z}(1) = 1$이다.
3. (**제타 함수와의 관계**) $1 < \operatorname{Re} s$이면 $\mathsf{Z}(s) = (s - 1)\,\zeta(s)$이다.
4. (유한 합으로 어림하기) 복소수
   $$
   \begin{aligned}
   \mathsf{Z}_N(s) &= (s - 1) \sum_{n=1}^{N} n^{-s} \\
   &\quad + (N + 1)^{1 - s}
   \end{aligned}
   $$
   은 $1 + \sum_{n=1}^{N} c_n(s)$와 같고, $N$번째 항이 $\mathsf{Z}_N(s)$인 복소수열은 $\mathsf{Z}(s)$로 수렴하며
   $$
   \begin{aligned}
   &|\mathsf{Z}(s) - \mathsf{Z}_N(s)| \\
   &\quad \le |s|\,|s - 1| \sum_{n=N+1}^{\infty} n^{-\operatorname{Re} s - 1}
   \end{aligned}
   $$
   이다. 오른쪽의 실수 항의 급수는 수렴한다.
5. (켤레) $0 < \operatorname{Re} \overline{s}$이고 $\mathsf{Z}(\overline{s}) = \overline{\mathsf{Z}(s)}$이다. 특히 $u$가 양의 실수이면 $\mathsf{Z}(u)$는 실수인 복소수이다.
:::

:::english
The functions $c_n$ are those of the entry on differences between sum and integral, and the Riemann zeta function $\zeta : \mathbb{H}_1 \to \mathbb{C}$ is that of its own entry. The right half-planes $\mathbb{H}_c = \{s \in \mathbb{C} : c < \operatorname{Re} s\}$ and complex powers of natural numbers are those of their own entries. $\operatorname{Re}$, the convention of writing a real number in place of a complex number, conjugates and moduli are those of the entries on complex numbers. Holomorphic functions and derivatives are those of the entry on complex differentiation, and sums and absolute convergence of complex series and sums of series with real terms are those of their own entries.

**The function $\mathsf{Z}$.** At a complex number $s$ with $0 < \operatorname{Re} s$ the series of the complex sequence whose $n$th term is $c_n(s)$ converges absolutely (see (1) below). The function $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$ is defined by
$$
\mathsf{Z}(s) = 1 + \sum_{n=1}^{\infty} c_n(s).
$$

The following hold. Below, $s$ is a complex number with $0 < \operatorname{Re} s$ and $N$ is a natural number.

1. (Absolute convergence and holomorphy) The series of the $c_n(s)$ converges absolutely. $\mathsf{Z}$ is a holomorphic function on $\mathbb{H}_0$, the series of the $c_n'(s)$ also converges absolutely, and $\mathsf{Z}'(s) = \sum_{n=1}^{\infty} c_n'(s)$.
2. (Value at $1$) $\mathsf{Z}(1) = 1$.
3. (**Relation to the zeta function**) If $1 < \operatorname{Re} s$, then $\mathsf{Z}(s) = (s - 1)\,\zeta(s)$.
4. (Approximation by finite sums) The complex number
   $$
   \begin{aligned}
   \mathsf{Z}_N(s) &= (s - 1) \sum_{n=1}^{N} n^{-s} \\
   &\quad + (N + 1)^{1 - s}
   \end{aligned}
   $$
   equals $1 + \sum_{n=1}^{N} c_n(s)$, the complex sequence whose $N$th term is $\mathsf{Z}_N(s)$ converges to $\mathsf{Z}(s)$, and
   $$
   \begin{aligned}
   &|\mathsf{Z}(s) - \mathsf{Z}_N(s)| \\
   &\quad \le |s|\,|s - 1| \sum_{n=N+1}^{\infty} n^{-\operatorname{Re} s - 1}.
   \end{aligned}
   $$
   The series of real terms on the right converges.
5. (Conjugates) $0 < \operatorname{Re} \overline{s}$ and $\mathsf{Z}(\overline{s}) = \overline{\mathsf{Z}(s)}$. In particular, if $u$ is a positive real number, then $\mathsf{Z}(u)$ is a real complex number.
:::

## 직관

제타 함수의 급수 $\sum n^{-s}$은 $s = 1$에서 발산하므로 급수만으로는 $\operatorname{Re} s = 1$인 직선을 넘어가기 어렵습니다. 그런데 이 급수에서 발산하는 부분은 적분 $\int_1^{N+1} x^{-s}\,dx$로 잘 어림되고, 적분은 식으로 계산할 수 있습니다. 가계부에서 해마다 되풀이되는 큰 지출을 따로 계산해 두고 나머지 잔돈만 더하는 것과 비슷합니다. 큰 지출에 해당하는 것이 적분이고, 잔돈에 해당하는 것이 $c_n(s)$입니다.

$c_n(s)$는 $n^{-\operatorname{Re} s - 1}$ 크기로 작아서, 더한 급수가 $\operatorname{Re} s = 1$을 지나 $0 < \operatorname{Re} s$인 곳까지 수렴합니다. $1 < \operatorname{Re} s$에서는 (4)의 $(N + 1)^{1 - s}$이 $0$으로 가므로 남는 것은 $(s - 1)\,\zeta(s)$입니다. 곧 $\mathsf{Z}$는 $(s - 1)\,\zeta(s)$를 식의 모양을 바꾸어 더 넓은 곳에서도 뜻이 있게 한 것입니다.

$\mathsf{Z}(1) = 1$은 $s = 1$에서 $c_n$이 모두 $0$이라는 데에서 나옵니다. $u > 1$일 때 $(u - 1)\,\zeta(u)$가 $1$과 $u$ 사이에 있다는 것([[riemann-zeta-function|리만 제타 함수]]의 (3))과도 맞습니다.

## 증명

"차 (n)"은 [[zeta-comparison-terms|합과 적분의 차]]의, "양복소 (n)"은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의, "절대 (n)"은 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 번호입니다.

:::proof
**1의 증명.** 차 (1)에 의해 $c_n$은 정함수이므로 그 $\mathbb{H}_0$으로의 제한은 정칙함수이고 도함수는 $c_n'$의 제한이다([[complex-derivative|복소 미분]]의 (4)의 (i)). 이 제한의 열이 [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 원판마다 누르는 조건을 만족함을 보인다. $a \in \mathbb{H}_0$이라 하고 $r = (\operatorname{Re} a)/2$로 두자. [[right-half-plane|오른쪽 반평면]]의 (3)을 $c = 0$으로 쓰면 $r > 0$이고 $B(a, r) \subseteq \mathbb{H}_0$이며, $B(a, r)$의 모든 $z$에서 $r < \operatorname{Re} z$이고 $|z| < |a| + r$이다. 이때 $|z - 1| \le |z| + 1 < |a| + r + 1$이고([[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)), $1 \le n$이고 $-\operatorname{Re} z - 1 < -r - 1$이므로 [[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)에 의해 $n^{-\operatorname{Re} z - 1} \le n^{-r - 1}$이다($n = 1$이면 둘 다 $1$이다). 따라서 차 (3)에 의해
$$
\begin{aligned}
|c_n(z)| &\le M_n, \\
M_n &= (|a| + r)(|a| + r + 1) \\
&\quad \cdot n^{-(r + 1)}
\end{aligned}
$$
이다. $1 < r + 1$이므로 [[p-series|p-급수]]의 (1)과 [[sum-of-a-series|급수의 합의 기호]]의 (3)에 의해 $(M_n)$의 급수는 수렴한다. 그러므로 [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 (1)과 (2)에 의해 $\mathbb{H}_0$의 모든 $s$에서 $c_n(s)$의 급수와 $c_n'(s)$의 급수가 절대수렴하고, $s$에서의 값이 $\sum_{n=1}^{\infty} c_n(s)$인 함수는 정칙이며 그 도함수의 값은 $\sum_{n=1}^{\infty} c_n'(s)$이다. 상수함수 $1$을 더해도 정칙이고 도함수는 같다([[complex-derivative|복소 미분]]의 (5), [[complex-derivative-rules|복소 미분의 법칙]]의 (1)).

**2의 증명.** 차 (1)에 의해 모든 $n$에서 $c_n(1) = 0$이므로 급수의 합은 $0$이다.

**4의 증명.** 차 (4)의 양변에 $1$을 더하면 $1 + \sum_{n=1}^{N} c_n(s) = \mathsf{Z}_N(s)$이다. [[complex-series|복소 급수]]의 (1)에 의해 $c_n(s)$의 급수의 부분합은 $\sum_{n=1}^{\infty} c_n(s)$로 수렴하므로 $(\mathsf{Z}_N(s))$는 $\mathsf{Z}(s)$로 수렴한다([[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (2)). [[complex-series|복소 급수]]의 (4)에 의해
$$
\mathsf{Z}(s) - \mathsf{Z}_N(s) = \sum_{n=N+1}^{\infty} c_n(s)
$$
이다. 차 (3)에 의해 $|c_n(s)| \le |s|\,|s - 1|\,n^{-\operatorname{Re} s - 1}$이고, $1 < \operatorname{Re} s + 1$이므로 [[p-series|p-급수]]의 (1)과 [[sum-of-a-series|급수의 합의 기호]]의 (2)에 의해 $n^{-\operatorname{Re} s - 1}$의 $N + 1$번째부터의 급수가 수렴한다. 절대 (3)과 [[sum-of-a-series|급수의 합의 기호]]의 (3)에 의해 구하는 부등식을 얻는다.

**3의 증명.** $1 < \operatorname{Re} s$라 하자. $p = \operatorname{Re} s - 1$로 두면 $p > 0$이고 양복소 (2)에 의해
$$
\begin{aligned}
|(N + 1)^{1 - s}| &= (N + 1)^{1 - \operatorname{Re} s} \\
&= \bigl( (N + 1)^{p} \bigr)^{-1}
\end{aligned}
$$
이다. [[p-series|p-급수]]의 (5)에 의해, 모든 양의 실수 $\varepsilon$에 대하여 자연수 $M$이 있어 $M$ 이상인 모든 자연수 $n$에서 $(n^p)^{-1} < \varepsilon$이다. $N \ge M$이면 $N + 1 \ge M$이므로 위의 수는 $\varepsilon$보다 작다. 따라서 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (1)에 의해 $((N + 1)^{1 - s})$은 $0$으로 수렴한다. 한편 $\sum_{n=1}^{N} n^{-s}$은 $\zeta(s)$로 수렴한다([[riemann-zeta-function|리만 제타 함수]]의 정의와 [[complex-series|복소 급수]]의 (1)). [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (1)과 (2)에 의해 $(\mathsf{Z}_N(s))$는 $(s - 1)\,\zeta(s)$로 수렴한다. (4)에 의해 이 수열은 $\mathsf{Z}(s)$로도 수렴하고, 극한은 하나뿐이다([[convergence-of-complex-sequences|복소수열의 수렴]]의 (2)).

**5의 증명.** [[complex-conjugate]]의 (1)에 의해 $\operatorname{Re} \overline{s} = \operatorname{Re} s$이다. 차 (6)과 [[complex-series|복소 급수]]의 (6)에 의해
$$
\begin{aligned}
\mathsf{Z}(\overline{s}) &= 1 + \sum_{n=1}^{\infty} \overline{c_n(s)} \\
&= \overline{1 + \sum_{n=1}^{\infty} c_n(s)} = \overline{\mathsf{Z}(s)}
\end{aligned}
$$
이다. $u$가 양의 실수이면 $\overline{\mathsf{Z}(u)} = \mathsf{Z}(u)$이므로 [[complex-conjugate]]의 (4)에 의해 $\mathsf{Z}(u)$는 실수인 복소수이다. $\blacksquare$
:::

## 예시와 반례

:::example[$s = \tfrac{1}{2}$에서 유한 합으로 어림하기]
$\mathsf{Z}_N(\tfrac{1}{2}) = \sqrt{N + 1} - \tfrac{1}{2} \sum_{n=1}^{N} n^{-1/2}$을 계산하면 $N = 1, 2, 10, 100$에서 차례로 $0.9142\ldots$, $0.8784\ldots$, $0.8061\ldots$, $0.7550\ldots$입니다. $\mathsf{Z}(\tfrac{1}{2}) = 0.7301\ldots$이므로 천천히 다가갑니다. $\sum_{n=1}^{100} n^{-1/2}$과 $\sqrt{101}$은 각각 $18.5896\ldots$, $10.0498\ldots$로 큰 수이지만, 앞의 것의 절반을 뒤의 것에서 빼면 큰 부분이 지워집니다.
:::

:::example[$s = 2$에서 나오는 급수의 합]
$s - 1 = 1$이므로 (3)에 의해 $\mathsf{Z}(2) = \zeta(2)$입니다. $c_n(2) = n^{-2}(n + 1)^{-1}$이므로 정의에서
$$
\sum_{n=1}^{\infty} \frac{1}{n^2 (n + 1)} = \zeta(2) - 1
$$
을 얻습니다. 값은 $0.6449\ldots$입니다.
:::

:::counterexample[같은 급수를 $s = -1$에서 쓰면]
$c_n(-1) = -2n + (n + 1)^2 - n^2 = 1$이 모든 $n$에서 성립하므로 급수가 발산합니다. $c_n$은 모든 복소수에서 정해지지만, 그 급수로 정하는 $\mathsf{Z}$의 정의역을 $\mathbb{C}$ 전체로 바꿀 수는 없습니다.
:::

## 확인 질문

:::check[$s = 1$일 때 (4)의 $\mathsf{Z}_N(s)$와 부등식의 오른쪽은 얼마인가?]
$\mathsf{Z}_N(1) = 0 \cdot \sum_{n=1}^{N} n^{-1} + (N + 1)^0 = 1$이고, $|s - 1| = 0$이므로 오른쪽은 $0$입니다. 따라서 모든 $N$에서 $\mathsf{Z}_N(1) = \mathsf{Z}(1) = 1$입니다. 조화수 $\sum_{n=1}^{N} n^{-1}$은 한없이 커지지만 $0$이 곱해져 있습니다.
:::

:::check[(1)의 증명에서 $\mathbb{H}_0$ 전체를 한꺼번에 누르지 않고 점마다 원판을 잡는 까닭은?]
$\mathbb{H}_0$ 전체에서 $|c_1(s)| \le M_1$인 수 $M_1$이 없기 때문입니다. 실수 $u > 1$에서 $c_1(u) = (u - 1) + 2^{1 - u} - 1$은 $u - 2$보다 크므로 $u$를 키우면 한없이 커집니다. 원판 $B(a, r)$ 안에서는 $|z|$가 $|a| + r$보다 작고 $\operatorname{Re} z$가 $r$보다 커서 $z$와 상관없는 수로 누를 수 있습니다.
:::
