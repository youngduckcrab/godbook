---
title: 정칙함수항 급수의 항별 미분
title_en: Termwise Differentiation of Series of Holomorphic Functions
aliases: [정칙함수의 급수, 정칙함수항 급수, series of holomorphic functions]
kind: theorem
field: complex-analysis
msc: ["30B99", "40A30"]
level: undergrad
summary: "정칙함수를 항으로 하는 급수가 점마다 어떤 원판 위에서 수렴하는 급수의 항으로 눌리면, 그 급수는 절대수렴하고 국소적으로 고르게 수렴하며, 합은 정칙함수이고 항별로 몇 번이든 미분할 수 있다. 미분한 급수도 절대수렴하고 국소적으로 고르게 수렴한다."
requires: [open-set-in-metric-space, complex-plane-as-metric-space, complex-derivative, higher-complex-derivatives, pointwise-convergence, uniform-convergence-and-complex-valued-integrals, locally-uniform-convergence, complex-series, absolute-convergence-of-complex-series, series-and-partial-sums, complex-finite-sum, complex-derivative-rules, holomorphic-derivatives-and-cauchy-estimates, complex-triangle-inequality, linearity-of-series, series-indexed-from-zero, geometric-series, p-series, cosine-and-sine, terms-of-convergent-series-tend-to-zero, finite-sum-of-reals]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "2.3.2 소절, Proposition 2.3.1 (iii), p.41, Exercise 2.3.5 와 Exercise 2.3.8 (Weierstrass M-test), p.44; 3.4.2 소절, Theorem 3.4.5, p.84, Exercise 3.4.7, p.85"
    checked: original
    note: "출처 Exercise 2.3.8 은 집합 X 위에서 |f_n| ≤ M_n 이고 ΣM_n < ∞ 이면 Σf_n 이 X 에서 고르게 절대수렴한다는 M 판정법이고, Theorem 3.4.5 는 정칙함수열의 극한과 도함수의 수렴이다. 이 항목은 둘을 부분합 사상의 열에 이어 붙인 것이다. 반례 '실함수의 급수는 항별 미분이 안 될 수 있다'의 사인 꼴 함수는 출처 Exercise 3.4.7(p.85: sin(nz)/n 이 실수 위에서는 0 으로 고르게 수렴하지만 어떤 구간 [a, b] 에서도 그것을 가운데에 둔 직사각형 위에서 고르게 수렴하게 하는 높이 δ > 0 이 없음을 보이고, 구간마다 도함수가 수렴하지 않는 점을 찾으라)과 같은 발상이고, 급수 Σz^n/n² 을 묻는 확인 질문의 급수는 출처 Exercise 2.3.5(p.44)의 것과 같다. 원판 |z| ≤ r < 1 마다 기하급수가 고르게 수렴한다는 것은 출처 Proposition 2.3.1 (iii)에 있고, f_n(z) = z^n 을 묻는 확인 질문이 n = 1 부터의 같은 급수를 다룬다."
  - ref: garcia-prime-number-theorem-capstone
    loc: "3절 식 (3.1) 뒤의 문단, p.6; 4절 Theorem 4.1 의 증명 끝, pp.8–9; 8절 Theorem 8.2 의 증명의 항별 미분, p.14"
    checked: original
    note: "출처가 급수로 정한 함수가 정칙임을 보이는 길이다. 출처는 반평면 Re s ≥ σ 마다 바이어슈트라스 M 판정법으로 고른 수렴을 얻고, 정칙함수의 국소적으로 고른 극한이 정칙이라는 사실과 항별 미분을 증명 없이 쓴다. 이 항목이 그 두 사실을 진술 번호로 준다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$\mathbb{C}$의 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것, 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 정칙함수와 도함수는 [[complex-derivative|복소 미분]], $k$계 도함수는 [[higher-complex-derivatives|고계 복소 도함수]]의 것이다. 사상의 열, 함수항 급수, 0부터 번호가 붙은 사상의 열은 [[pointwise-convergence|사상의 열과 점별 수렴]]과 [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 것이고, 함수항 급수의 국소적으로 고른 수렴은 [[locally-uniform-convergence|국소적으로 고른 수렴]]의 것이다. 복소 급수의 합과 절대수렴은 [[complex-series|복소 급수]]와 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]], 실수열의 급수는 [[series-and-partial-sums]]의 것이다.

$G$를 $(\mathbb{C}, d)$의 열린집합, $(f_n)$을 $G$에서 $\mathbb{C}$로의 사상의 열이라 하고 모든 $f_n$이 정칙함수라 하자. 다음 조건을 **원판마다 누르는 조건**이라 부른다.

- $G$의 모든 점 $a$에 대하여 실수 $r > 0$과 실수열 $(M_n)$이 있어, $B(a, r) \subseteq G$이고, 모든 자연수 $n$과 $B(a, r)$의 모든 $z$에서 $|f_n(z)| \le M_n$이며, $(M_n)$의 급수가 수렴한다.

이 이름은 이 항목과 이것을 인용하는 곳에서만 쓴다. $(f_n)$이 원판마다 누르는 조건을 만족하면 다음이 성립한다.

1. (수렴) $G$의 모든 $z$에서 $(f_n(z))$의 급수는 절대수렴하고, $(f_n)$의 함수항 급수는 $z$에서의 값이 $F(z) = \sum_{n=1}^{\infty} f_n(z)$인 함수 $F : G \to \mathbb{C}$로 국소적으로 고르게 수렴한다.
2. (정칙과 항별 미분) $F$는 정칙함수이고, $G$의 모든 $z$에서 $(f_n'(z))$의 급수는 절대수렴하며
   $$
   F'(z) = \sum_{n=1}^{\infty} f_n'(z)
   $$
   이다. $n$번째 항이 $f_n'$인 사상의 열도 원판마다 누르는 조건을 만족하고, 그 함수항 급수는 $F'$으로 국소적으로 고르게 수렴한다.
3. (고계 도함수) $0$ 이상인 모든 정수 $k$와 $G$의 모든 $z$에서 $(f_n^{(k)}(z))$의 급수는 절대수렴하고 $F^{(k)}(z) = \sum_{n=1}^{\infty} f_n^{(k)}(z)$이다.
4. (0부터 번호가 붙은 열) 0부터 번호가 붙은 사상의 열 $(f_n)_{n \ge 0}$에서도, 조건의 실수열을 0부터 번호가 붙은 실수열 $(M_n)_{n \ge 0}$으로, "모든 자연수 $n$"을 "$0$ 이상인 모든 정수 $n$"으로, 합 $\sum_{n=1}^{\infty}$을 $\sum_{n=0}^{\infty}$으로 바꾸면 (1)–(3)이 성립한다.
:::

:::english
Open sets of $\mathbb{C}$ are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$, and open balls $B(a, r)$ those of the entry on the metric of the complex plane. Holomorphic functions and derivatives are those of the entry on the complex derivative, and $k$th derivatives those of the entry on higher complex derivatives. Sequences of maps, series of functions and sequences of maps indexed from $0$ are those of the entries on pointwise convergence and on uniform convergence and complex-valued integrals, and locally uniform convergence of a series of functions is that of the entry on locally uniform convergence. Sums and absolute convergence of complex series are those of the entries on complex series and on absolute convergence of complex series, and series of real sequences are those of the entry on series and partial sums.

Let $G$ be an open set of $(\mathbb{C}, d)$ and $(f_n)$ a sequence of maps from $G$ to $\mathbb{C}$ all of which are holomorphic functions. We call the following condition the **discwise domination condition**.

- For every point $a$ of $G$ there are a real $r > 0$ and a sequence of real numbers $(M_n)$ such that $B(a, r) \subseteq G$, $|f_n(z)| \le M_n$ for all natural numbers $n$ and all $z$ in $B(a, r)$, and the series of $(M_n)$ converges.

This name is used only in this entry and where it is cited. If $(f_n)$ satisfies the discwise domination condition, then the following hold.

1. (Convergence) For every $z$ in $G$ the series of $(f_n(z))$ converges absolutely, and the series of functions of $(f_n)$ converges locally uniformly to the function $F : G \to \mathbb{C}$ whose value at $z$ is $F(z) = \sum_{n=1}^{\infty} f_n(z)$.
2. (Holomorphy and termwise differentiation) $F$ is a holomorphic function, and for every $z$ in $G$ the series of $(f_n'(z))$ converges absolutely and
   $$
   F'(z) = \sum_{n=1}^{\infty} f_n'(z).
   $$
   The sequence of maps whose $n$th term is $f_n'$ also satisfies the discwise domination condition, and its series of functions converges locally uniformly to $F'$.
3. (Higher derivatives) For every integer $k$ at least $0$ and every $z$ in $G$, the series of $(f_n^{(k)}(z))$ converges absolutely and $F^{(k)}(z) = \sum_{n=1}^{\infty} f_n^{(k)}(z)$.
4. (Sequences indexed from $0$) For a sequence of maps $(f_n)_{n \ge 0}$ indexed from $0$, (1)–(3) hold as well, with the real sequence in the condition replaced by a real sequence $(M_n)_{n \ge 0}$ indexed from $0$, "all natural numbers $n$" by "all integers $n$ at least $0$", and the sums $\sum_{n=1}^{\infty}$ by $\sum_{n=0}^{\infty}$.
:::

## 직관

급수로 정한 함수가 정칙인지 알고 싶을 때, 합의 식을 직접 미분하려 하면 극한 두 개의 순서를 바꾸는 문제에 부딪힙니다. 이 정리는 그 문제를 항의 크기만 보는 일로 바꿉니다. 점마다 작은 원판 하나를 잡아 그 위에서 $n$번째 항이 $M_n$ 이하이고 $\sum M_n$이 수렴하면, 합은 정칙이고 항별로 미분해도 됩니다.

실함수의 급수에서는 도함수들의 급수가 고르게 수렴한다는 가정을 따로 두어야 했습니다. 정칙함수에서는 그 가정이 필요 없습니다. 코시 부등식이 $|f_n'|$을 조금 작은 원판에서 $2M_n/r$ 이하로 눌러 주므로, 도함수들의 급수도 같은 조건을 저절로 만족합니다.

$(M_n)$은 원판마다 달라도 됩니다. 정의역 전체에서 통하는 $(M_n)$ 하나를 찾으려 하면 찾을 수 없는 일이 많습니다(아래 확인 질문).

## 증명

"국소 (n)"은 [[locally-uniform-convergence|국소적으로 고른 수렴]], "정리 (n)"은 [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]], "급수 (n)"은 [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 번호입니다. 부분합 사상 $F_m(z) = \sum_{n=1}^{m} f_n(z)$는 급수 항목의 것입니다.

:::idea
M 판정법을 원판마다 쓰면 부분합 사상의 열이 국소적으로 고르게 수렴한다. 부분합은 정칙이므로 바이어슈트라스 정리를 쓰고, 도함수 쪽은 코시 부등식으로 같은 조건이 다시 성립함을 본다.
:::

:::hint
$z \in B(a, r/2)$이면 $f_n$은 $B(z, r/2)$ 위에서 $|f_n| \le M_n$입니다.
:::

:::proof
**1의 증명.** $a \in G$라 하고 조건의 $r$과 $(M_n)$을 잡는다. $f_n|_{B(a, r)}$의 열에 급수 (3)의 (i), (ii)를 쓰면 $B(a, r)$의 모든 $z$에서 $(f_n(z))$의 급수는 절대수렴하고, 부분합 사상의 열 $(F_m|_{B(a, r)})$는 합 사상으로 고르게 수렴한다. $a$는 아무 점이었으므로 $G$의 모든 $z$에서 급수가 절대수렴하고, [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (2)에 의해 수렴하므로 $F$가 정해진다. $B(a, r)$ 위의 합 사상은 $F|_{B(a, r)}$이다. 따라서 $(F_m)$은 $F$로 국소적으로 고르게 수렴한다.

**2의 증명.** 모든 자연수 $m$에서 $F_m$은 정칙함수이고 $G$의 모든 $z$에서 $F_m'(z) = \sum_{n=1}^{m} f_n'(z)$이다. $m$에 대한 귀납으로 보인다. $m = 1$이면 $F_1 = f_1$이다. $m$에서 성립하면 [[complex-finite-sum]]의 (2)에 의해 $F_{m+1} = F_m + f_{m+1}$이고, [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 $F_{m+1}$은 정칙이고 $F_{m+1}' = F_m' + f_{m+1}'$이므로 $m + 1$에서도 성립한다.

(1)과 정리 (1)에 의해 $F$는 정칙함수이고, 정리 (2)에 의해 $(F_m')$은 $F'$으로 국소적으로 고르게 수렴한다. $(F_m')$은 $n$번째 항이 $f_n'$인 사상의 열의 부분합 사상의 열이므로, 그 함수항 급수는 $F'$으로 국소적으로 고르게 수렴하고, 국소 (1)에 의해 점별 수렴하므로 모든 $z$에서 $(f_n'(z))$의 급수는 수렴하고 그 합은 $F'(z)$이다.

$n$번째 항이 $f_n'$인 열이 원판마다 누르는 조건을 만족함을 보인다. [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 $f_n'$은 정칙함수이다. $a \in G$라 하고 조건의 $r$과 $(M_n)$을 잡는다. $z \in B(a, r/2)$이고 $w \in B(z, r/2)$이면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (5)에 의해 $|w - a| \le |w - z| + |z - a| < r$이므로 $B(z, r/2) \subseteq B(a, r)$이고, 그 위에서 $|f_n| \le M_n$이다. [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (4)를 중심 $z$, 반지름 $r/2$, 차수 $1$로 쓰면
$$
|f_n'(z)| \le \frac{M_n}{r/2} = \frac{2 M_n}{r}
$$
이다. [[linearity-of-series]]의 (2)에 의해 $n$번째 항이 $2M_n/r$인 실수열의 급수는 수렴한다. 따라서 $a$에 $r/2$와 이 실수열을 주면 조건이 성립한다. (1)을 $n$번째 항이 $f_n'$인 열에 쓰면 $(f_n'(z))$의 급수는 절대수렴한다.

**3의 증명.** $0$ 이상인 정수 $k$에 대하여 "$n$번째 항이 $f_n^{(k)}$인 열은 원판마다 누르는 조건을 만족하고, 모든 $z$에서 $F^{(k)}(z) = \sum_{n=1}^{\infty} f_n^{(k)}(z)$이다"를 귀납으로 보인다. $k = 0$이면 가정과 (1)이다. $k$에서 성립하면 $n$번째 항이 $f_n^{(k)}$인 열과 그 합 $F^{(k)}$에 (2)를 쓴다. [[higher-complex-derivatives|고계 복소 도함수]]의 (1)에 의해 $(f_n^{(k)})' = f_n^{(k+1)}$이고 $(F^{(k)})' = F^{(k+1)}$이므로 $k + 1$에서도 성립한다. 절대수렴은 (1)에서 나온다.

**4의 증명.** $j$번째 항이 $g_j = f_{j-1}$인 사상의 열 $(g_j)$는 $j$번째 항이 $M_{j-1}$인 실수열로 원판마다 누르는 조건을 만족한다. 이 실수열의 급수가 수렴하는 것은 [[series-indexed-from-zero]]에서 $(M_n)_{n \ge 0}$의 급수가 수렴한다는 말의 뜻이다. [[complex-series|복소 급수]]의 0부터 번호가 붙은 급수의 정의와 급수 항목의 0부터의 부분합 사상의 정의에 의해 $(f_n)_{n \ge 0}$의 부분합 사상의 열과 급수의 합은 $(g_j)$의 것과 같으므로, (1)–(3)을 $(g_j)$에 쓰면 된다. $\blacksquare$
:::

## 예시와 반례

:::example[분모에 $1 - z^n$이 있는 급수]
$G = B(0, 1)$에서 $f_n(z) = z^n/(1 - z^n)$으로 정합시다. $|z| < 1$이면 $|z^n| < 1$이어서 분모는 $0$이 아니고, $f_n$은 [[complex-derivative-rules|복소 미분의 법칙]]의 (3), (4)에 의해 정칙함수입니다. $a \in B(0, 1)$이면 $r = (1 - |a|)/2$, $q = (1 + |a|)/2$로 둡니다. $B(a, r)$의 모든 $z$에서 $|z| < q < 1$이고 $|1 - z^n| \ge 1 - |z|^n \ge 1 - q$이므로 $|f_n(z)| \le q^n/(1 - q)$입니다. 오른쪽은 공비가 $q$인 등비급수의 항이어서 급수가 수렴합니다([[geometric-series]]의 (2)). 따라서 합 $F$는 $B(0, 1)$에서 정칙이고
$$
\begin{aligned}
F(z) &= \sum_{n=1}^{\infty} \frac{z^n}{1 - z^n}, \\
F'(z) &= \sum_{n=1}^{\infty} \frac{n z^{n-1}}{(1 - z^n)^2}
\end{aligned}
$$
입니다. $z = 0$에서는 $n = 1$인 항만 남아 $F(0) = 0$, $F'(0) = 1$입니다.
:::

:::counterexample[실함수의 급수는 항별 미분이 안 될 수 있다]
실수 $x$에서 $g_n(x) = n^{-2}\sin(n^2 x)$로 정합시다. $|g_n(x)| \le n^{-2}$이고 $n$번째 항이 $n^{-2}$인 실수열의 급수는 수렴하므로([[p-series]]의 (1)), $(g_n)$의 급수는 $\mathbb{R}$ 전체에서 고르게 수렴합니다. 그런데 $g_n'(x) = \cos(n^2 x)$이고 $x = 0$에서 이 값은 모두 $1$이므로, 도함수들의 급수는 $0$에서 발산합니다. 실함수에서는 항이 잘 눌려도 도함수들의 급수가 수렴하지 않을 수 있습니다.

(2)와 어긋나는 것은 아닙니다. $h_n(z) = \bigl(\exp(in^2z) - \exp(-in^2z)\bigr)/(2in^2)$은 정함수이고 [[cosine-and-sine|코사인과 사인]]의 (1), (3)에 의해 $h_n(\iota(x)) = \iota(g_n(x))$입니다. $h_n'(0) = 1$이므로 $(h_n'(0))$의 급수는 발산하고, 따라서 (2)에 의해 $(h_n)$은 $\mathbb{C}$에서 원판마다 누르는 조건을 만족하지 않습니다. 실제로 $y > 0$이면 $|h_n(iy)| = \bigl(\exp(n^2y) - \exp(-n^2y)\bigr)/(2n^2)$이어서 실수축을 조금만 벗어나도 $n$과 함께 한없이 커집니다.
:::

## 확인 질문

:::check[$B(0, 1)$ 위의 $f_n(z) = z^n$에서 정의역 전체에서 통하는 $(M_n)$ 하나로 조건을 만족시킬 수 있는가?]
없습니다. $B(0, 1)$의 모든 $z$에서 $|z^n| \le M_n$이면 $1 \le M_n$입니다. $M_n < 1$이라면 $M_n \ge 0$이므로 $s = (M_n + 1)/2$는 $M_n < s < 1$이고, $z = \iota(s^{1/n})$은 $B(0, 1)$의 원소인데 $|z^n| = s > M_n$이기 때문입니다. $1 \le M_n$이면 $(M_n)$은 $0$으로 수렴하지 않으므로 급수가 발산합니다([[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0 으로 수렴한다]]의 (2)). 그래도 원판마다 $(M_n)$을 달리 잡으면 $M_n = q^n$ 꼴로 조건이 성립합니다. 합은 $z/(1 - z)$입니다.
:::

:::check[$F'(0)$을 (2)로 구할 때, $f_n(z) = z^n/n^2$ ($G = B(0, 1)$)의 답은 무엇인가?]
$1$입니다. $|f_n(z)| \le 1/n^2$이므로 조건이 성립하고, $f_n'(z) = z^{n-1}/n$에서 $f_1'(0) = 1$, $n \ge 2$이면 $f_n'(0) = 0$입니다. 이때 $M_n = 1/n^2$은 $B(0, 1)$ 전체에서 통합니다.
:::
