---
title: 정칙함수의 무한곱
title_en: Infinite Products of Holomorphic Functions
aliases: [정칙함수 무한곱의 정칙성, 무한곱의 로그 도함수, infinite product of holomorphic functions]
kind: theorem
field: complex-analysis
msc: ["30A99", "40A30"]
level: undergrad
summary: "인수에서 1 을 뺀 정칙함수들의 급수가 점마다 어떤 원판 위에서 수렴하는 급수로 눌리면, 무한곱은 정칙함수이다. 곱의 영점은 인수들의 영점이고 중복도는 인수들의 중복도의 합이며, 로그 도함수는 인수들의 로그 도함수의 합이다."
requires: [infinite-product, series-of-holomorphic-functions, weierstrass-convergence-theorem, locally-uniform-convergence, uniform-convergence, complex-derivative, complex-derivative-rules, zeros-of-holomorphic-functions, identity-theorem, zero-derivative-on-a-region, complex-series, complex-finite-sum, limit-laws-for-complex-sequences, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-plane-as-metric-space, open-set-in-metric-space, continuity-of-complex-operations, finite-products-in-a-commutative-ring, finite-sum-of-reals, finite-set, sum-of-a-series, terms-of-convergent-series-tend-to-zero, exponential-function, sequences-and-continuity, holomorphic-derivatives-and-cauchy-estimates, geometric-series]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "8.1절, Definition 8.1.6, Proposition 8.1.7, Proposition 8.1.8, p.198; Corollary 8.1.9, Exercise 8.1.5, p.199; 8.2.2 소절, Exercise 8.2.9, p.205"
    checked: original
    note: "(1)과 (2)의 첫 문장이 출처 Corollary 8.1.9 이다. 출처의 가정은 콤팩트 부분집합마다 고르게 절대수렴한다는 것이고, 이 항목의 가정은 점마다 원판 하나 위에서 |f_n - 1| 이 수렴하는 급수의 항으로 눌린다는 것이다. 출처 Proposition 8.1.8(고르게 절대수렴하면 고르게 수렴)의 증명은 Exercise 8.1.2 로 남겨져 있고, 이 항목은 '절대수렴하는 무한곱'의 (2)의 어림으로 보인다. (4)는 출처 Exercise 8.2.9 의 진술이다. 그 연습문제는 f_n 에 영점이 없다고 하고, F'/F 이 f_n'/f_n 의 급수와 같으며 콤팩트 부분집합마다 고르게 수렴함을 보이라고 한다. Exercise 8.1.5 는 F' 을 n 번째 인수만 미분한 곱들의 합으로 쓰며, F(z) ≠ 0 인 점에서 그 등식을 F(z) 로 나누면 (4)의 등식이 된다."
  - ref: isabelle-hol-complex-analysis
    loc: "Weierstrass_Factorization.thy: lemma zero, 360–366행; theorem has_zorder, 385–452행; theorem logderiv_eq, 523–526행"
    checked: original
    note: "기본 인수의 무한곱에 대해 (2), (3), (4)에 해당하는 정리를 형식 증명한 곳이다. 이 항목은 기본 인수가 아닌 일반 인수에 대해 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{C}$의 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것, 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 정칙함수와 도함수는 [[complex-derivative|복소 미분]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다. 영점, 영점의 분류의 (가)·(나), 영점의 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 것이다. 원판마다 누르는 조건은 [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 것이고, 국소적으로 고른 수렴은 [[locally-uniform-convergence|국소적으로 고른 수렴]]의 것이다. 무한곱의 절대수렴과 값 $\prod_{n=1}^{\infty}$, 부분곱은 [[infinite-product|절대수렴하는 무한곱]]의 것이다.

$G$를 $(\mathbb{C}, d)$의 열린집합, $(f_n)$을 $G$에서 $\mathbb{C}$로의 사상의 열이라 하고 모든 $f_n$이 정칙함수라 하자. $z$에서의 값이 $f_n(z) - 1$인 함수를 $f_n - 1$로 쓴다. $n$번째 항이 $f_n - 1$인 사상의 열이 **원판마다 누르는 조건**을 만족한다고 하자. 곧 $G$의 모든 점 $a$에 대하여 $B(a, r) \subseteq G$인 실수 $r > 0$과 급수가 수렴하는 실수열 $(M_n)$이 있어, 모든 자연수 $n$과 $B(a, r)$의 모든 $z$에서 $|f_n(z) - 1| \le M_n$이다.

그러면 $G$의 모든 $z$에서 $(f_n(z))$의 무한곱이 절대수렴한다. $N$째 부분곱을 $F_N(z) = f_1(z) \cdots f_N(z)$, 값을
$$
F(z) = \prod_{n=1}^{\infty} f_n(z)
$$
로 써서 함수 $F_N, F : G \to \mathbb{C}$를 정한다. 다음이 성립한다.

1. (정칙) $(F_N)$은 $F$로 국소적으로 고르게 수렴하고 $F$는 정칙함수이다.
2. (영점) $a \in G$라 하자. $F(a) = 0$인 것은 정확히 $f_n(a) = 0$인 자연수 $n$이 있을 때이다. $f_n(a) = 0$인 자연수 $n$은 유한 개이다.
3. (중복도) $a$가 $F$의 영점이고, $f_n(a) = 0$인 모든 $n$에서 $f_n$의 영점 $a$에 영점의 분류의 (나)가 성립한다고 하자. $f_n(a) = 0$이면 $m_n$을 $f_n$의 영점 $a$의 중복도, $f_n(a) \ne 0$이면 $m_n = 0$이라 하자. 그러면 $F$의 영점 $a$에도 (나)가 성립하고, $n > K$이면 $f_n(a) \ne 0$인 모든 자연수 $K$에서 $F$의 영점 $a$의 중복도는
   $$
   \sum_{n=1}^{K} m_n
   $$
   이다. $G$가 영역이고 어느 $f_n$도 $G$의 모든 점에서 $0$인 함수가 아니면, (나)에 관한 가정은 $F$의 모든 영점에서 성립한다.
4. (로그 도함수) $U = \{z \in G : F(z) \ne 0\}$으로 두자. $U$는 열린집합이고 $U$의 모든 점에서 어느 $f_n$도 $0$이 아니다. $n$번째 항이 $f_n'/f_n : U \to \mathbb{C}$인 사상의 열은 원판마다 누르는 조건을 만족하고, $U$의 모든 $z$에서
   $$
   \frac{F'(z)}{F(z)} = \sum_{n=1}^{\infty} \frac{f_n'(z)}{f_n(z)}
   $$
   이다. 오른쪽의 급수는 절대수렴하고, 함수항 급수로서 $U$에서 국소적으로 고르게 수렴한다.
:::

:::english
Open sets of $\mathbb{C}$ are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$, and open balls $B(a, r)$ those of the entry on the metric of the complex plane. Holomorphic functions and derivatives are those of the entry on the complex derivative, and regions those of the entry on regions and functions with derivative $0$. Zeros, cases (가) and (나) of the classification of zeros, and multiplicities of zeros are those of the entry on zeros of holomorphic functions. The discwise domination condition is that of the entry on termwise differentiation of series of holomorphic functions, and locally uniform convergence is that of the entry of that name. Absolute convergence of infinite products, their values $\prod_{n=1}^{\infty}$ and partial products are those of the entry on absolutely convergent infinite products.

Let $G$ be an open set of $(\mathbb{C}, d)$ and $(f_n)$ a sequence of maps from $G$ to $\mathbb{C}$ all of which are holomorphic functions. We write $f_n - 1$ for the function whose value at $z$ is $f_n(z) - 1$. Suppose that the sequence of maps whose $n$th term is $f_n - 1$ satisfies the **discwise domination condition**: for every point $a$ of $G$ there are a real $r > 0$ with $B(a, r) \subseteq G$ and a real sequence $(M_n)$ whose series converges such that $|f_n(z) - 1| \le M_n$ for all natural numbers $n$ and all $z$ in $B(a, r)$.

Then the infinite product of $(f_n(z))$ converges absolutely for every $z$ in $G$. Writing $F_N(z) = f_1(z) \cdots f_N(z)$ for the $N$th partial product and
$$
F(z) = \prod_{n=1}^{\infty} f_n(z)
$$
for the value, we obtain functions $F_N, F : G \to \mathbb{C}$. The following hold.

1. (Holomorphy) $(F_N)$ converges locally uniformly to $F$, and $F$ is a holomorphic function.
2. (Zeros) Let $a \in G$. Then $F(a) = 0$ if and only if there is a natural number $n$ with $f_n(a) = 0$. There are only finitely many natural numbers $n$ with $f_n(a) = 0$.
3. (Multiplicities) Let $a$ be a zero of $F$ and suppose that for every $n$ with $f_n(a) = 0$ case (나) of the classification of zeros holds at the zero $a$ of $f_n$. Let $m_n$ be the multiplicity of the zero $a$ of $f_n$ if $f_n(a) = 0$, and $m_n = 0$ if $f_n(a) \ne 0$. Then (나) also holds at the zero $a$ of $F$, and for every natural number $K$ such that $f_n(a) \ne 0$ for $n > K$ the multiplicity of the zero $a$ of $F$ is
   $$
   \sum_{n=1}^{K} m_n.
   $$
   If $G$ is a region and no $f_n$ is the function that is $0$ at every point of $G$, then the assumption concerning (나) holds at every zero of $F$.
4. (Logarithmic derivative) Put $U = \{z \in G : F(z) \ne 0\}$. Then $U$ is an open set and no $f_n$ is $0$ at any point of $U$. The sequence of maps whose $n$th term is $f_n'/f_n : U \to \mathbb{C}$ satisfies the discwise domination condition, and for every $z$ in $U$
   $$
   \frac{F'(z)}{F(z)} = \sum_{n=1}^{\infty} \frac{f_n'(z)}{f_n(z)}.
   $$
   The series on the right converges absolutely, and as a series of functions it converges locally uniformly on $U$.
:::

## 직관

급수로 정칙함수를 만들 때 쓴 조건을 $f_n$이 아니라 $f_n - 1$에 걸면 곱으로도 정칙함수를 만들 수 있습니다. 앞 항목의 어림이 부분곱과 곱의 차이를 $M_n$들만으로 눌러 주므로, 원판 위에서는 차이가 점에 상관없이 함께 작아집니다.

곱의 좋은 점은 영점이 그대로 보인다는 것입니다. 급수의 합이 어디서 $0$이 되는지는 항만 보아서는 알기 어렵지만, 절대수렴하는 곱은 인수 가운데 하나가 $0$이 되는 곳에서만 $0$이 됩니다. 한 점에서 $0$이 되는 인수는 유한 개뿐이므로 중복도도 유한 번의 덧셈으로 나옵니다. 나머지 인수들의 곱은 그 점에서 $0$이 아닙니다.

곱의 법칙에서 $(fg)'/(fg) = f'/f + g'/g$이므로, 로그 도함수는 곱을 합으로 바꿉니다. (4)는 이 계산이 무한곱에서도 맞는다는 말입니다. 로그를 직접 쓰지 않으므로 로그의 값을 어떻게 고르는지 따질 필요가 없습니다.

## 증명

"무한곱 (n)"은 [[infinite-product|절대수렴하는 무한곱]], "항별 (n)"은 [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]], "법칙 (n)"은 [[complex-derivative-rules|복소 미분의 법칙]]의 번호입니다. 첫 주장은 무한곱 (2)입니다. $a = z$로 조건을 쓰면 $|f_n(z) - 1| \le M_n$이기 때문입니다.

:::idea
무한곱 (2)의 어림은 $z$에 따르지 않는다. 그래서 부분곱이 원판 위에서 고르게 수렴하고 바이어슈트라스 정리가 정칙을 준다. 영점과 중복도는 $0$이 되는 유한 개의 인수를 떼어 내어 본다.
:::

:::hint
(4)에서는 $M_n \le 1/2$이면 원판 위에서 $|f_n| \ge 1/2$이라는 것을 쓰세요. 그렇지 않은 $n$은 유한 개입니다.
:::

:::proof
**1의 증명.** 법칙 (2)와 [[complex-derivative|복소 미분]]의 (5)에 의해, $N$에 대한 귀납으로 모든 $F_N$은 정칙함수이다. $a \in G$라 하고 조건의 $r$, $(M_n)$을 잡아 $M = \sum_{n=1}^{\infty} M_n$, $T_N = \sum_{n=N+1}^{\infty} M_n$으로 두자. 무한곱 (2)에 의해 $B(a, r)$의 모든 $z$에서
$$
\begin{aligned}
&|F(z) - F_N(z)| \\
&\quad \le \exp(M)\bigl(\exp(T_N) - 1\bigr)
\end{aligned}
$$
이다. $(T_N)$은 $0$으로 수렴하므로([[sum-of-a-series]]의 (2)) 오른쪽은 $0$으로 수렴하고([[sequences-and-continuity|수열로 본 극한과 연속]]의 (2), [[exponential-function]]의 (2)), $z$에 따르지 않는다. [[uniform-convergence|고른 수렴]]의 (4)에 의해 $(F_N)$은 $B(a, r)$ 위에서 $F|_{B(a, r)}$로 고르게 수렴한다. $a$는 아무 점이었으므로 $(F_N)$은 $F$로 국소적으로 고르게 수렴하고, [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (1)에 의해 $F$는 정칙함수이다.

**2의 증명.** 첫 문장은 무한곱 (3)이다. $(|f_n(a) - 1|)$의 급수가 수렴하므로 $(|f_n(a) - 1|)$은 $0$으로 수렴하고([[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0 으로 수렴한다]]의 (1)), 자연수 $K$가 있어 $n > K$이면 $|f_n(a) - 1| < 1$, 따라서 $f_n(a) \ne 0$이다. $f_n(a) = 0$인 $n$은 모두 $K$ 이하이다.

**3의 증명.** $K$를 $n > K$이면 $f_n(a) \ne 0$인 자연수라 하자. $n \le K$에서 $f_n(a) = 0$이면 (나)의 정칙함수를 $g_n$, $f_n(a) \ne 0$이면 $g_n = f_n$이라 하면, 어느 경우든 $G$의 모든 $z$에서 $f_n(z) = (z - a)^{m_n} g_n(z)$이고 $g_n(a) \ne 0$이다. $j$번째 항이 $f_{K+j} - 1$인 사상의 열도 원판마다 누르는 조건을 만족한다. 같은 원판에서 $j$번째 항이 $M_{K+j}$인 실수열을 쓰면 되기 때문이다. 따라서 (1)과 (2)를 이 열에 쓰면 $H(z) = \prod_{n=K+1}^{\infty} f_n(z)$로 정한 $H : G \to \mathbb{C}$는 정칙함수이고 $H(a) \ne 0$이다. 무한곱 (4)와 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (5)와 (6)의 (ii)를 $K$번 써서, $m = \sum_{n=1}^{K} m_n$으로 두면
$$
F(z) = (z - a)^{m} g_1(z) \cdots g_K(z) H(z)
$$
이다. $g(z) = g_1(z) \cdots g_K(z) H(z)$는 정칙함수이고 $g(a) \ne 0$이다. $F(a) = 0$이므로 $f_n(a) = 0$인 $n$이 있고 $m \ge 1$이다. 따라서 $F$의 영점 $a$에 (나)가 성립하고 중복도는 $m$이다.

$G$가 영역이고 $f_n$이 $G$의 모든 점에서 $0$인 함수가 아니면, [[identity-theorem|일치 정리]]의 (4)에 의해 $f_n$의 모든 영점에서 (나)가 성립한다.

**4의 증명.** (1)과 법칙 (3)의 (iv)에 의해 $U$는 열린집합이고, (2)에 의해 $U$의 점에서 어느 $f_n$도 $0$이 아니다. 따라서 법칙 (3)의 (iii)과 [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 $h_n = f_n'/f_n : U \to \mathbb{C}$는 정칙함수이다.

$(h_n)$이 $U$에서 원판마다 누르는 조건을 만족함을 보인다. $a \in U$라 하자. $f_n' = (f_n - 1)'$이므로 항별 (2)에 의해 $n$번째 항이 $f_n'$인 열도 $G$에서 같은 조건을 만족한다. 두 조건의 반지름과 $U$에 들어가는 반지름 가운데 가장 작은 것을 잡아, $B(a, r) \subseteq U$이고 $B(a, r)$의 모든 $z$와 모든 $n$에서 $|f_n(z) - 1| \le M_n$, $|f_n'(z)| \le M_n'$이며 $(M_n)$과 $(M_n')$의 급수가 수렴한다고 해도 된다. 자연수 $K$가 있어 $n > K$이면 $M_n \le 1/2$이고, 이때 $B(a, r)$의 모든 $z$에서 $|f_n(z)| \ge 1 - |f_n(z) - 1| \ge 1/2$이므로 $|h_n(z)| \le 2M_n'$이다.

$n \le K$이면 $h_n$은 $a$에서 연속이므로 $a$를 중심으로 하는 어떤 열린 공 위에서 $|h_n(z)| \le |h_n(a)| + 1$이다. $K$개의 반지름과 $r$ 가운데 가장 작은 것을 $s$라 하자. $n \le K$이면 $M_n'' = |h_n(a)| + 1$, $n > K$이면 $M_n'' = 2M_n'$으로 두면 $B(a, s)$의 모든 $z$와 모든 $n$에서 $|h_n(z)| \le M_n''$이고, $(M_n'')$의 급수는 [[sum-of-a-series]]의 (2), (3)에 의해 수렴한다.

따라서 항별 (1)에 의해 $(h_n(z))$의 급수는 $U$의 모든 $z$에서 절대수렴하고 함수항 급수는 국소적으로 고르게 수렴한다. 합을 구한다. $z \in U$이면 $F_N(z) \ne 0$이고, 법칙 (2)와 $N$에 대한 귀납에 의해
$$
\frac{F_N'(z)}{F_N(z)} = \sum_{n=1}^{N} \frac{f_n'(z)}{f_n(z)}
$$
이다. $N + 1$로 넘어갈 때 $F_{N+1}' = F_N' f_{N+1} + F_N f_{N+1}'$을 $F_{N+1} = F_N f_{N+1}$로 나누면 된다. $N \to \infty$일 때 $F_N(z)$는 $F(z)$로, $F_N'(z)$는 [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (2)에 의해 $F'(z)$로 수렴하고 $F(z) \ne 0$이므로, [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (5)의 (i)에 의해 왼쪽은 $F'(z)/F(z)$로 수렴한다.
:::

## 예시와 반례

:::example[$1 - z^n$의 무한곱]
$G = B(0, 1)$에서 $f_n(z) = 1 - z^n$으로 정합시다. $a \in B(0, 1)$이면 $q = (1 + |a|)/2$, $r = (1 - |a|)/2$로 둡니다. $B(a, r)$의 모든 $z$에서 $|z| < q < 1$이므로 $|f_n(z) - 1| = |z|^n \le q^n$이고, 이 등비급수는 수렴합니다([[geometric-series]]). 따라서 $F(z) = \prod_{n=1}^{\infty} (1 - z^n)$은 $B(0, 1)$에서 정칙입니다. $|z| < 1$이면 $z^n \ne 1$이므로 $F$는 영점이 없고, (4)에 의해 $B(0, 1)$의 모든 $z$에서
$$
\frac{F'(z)}{F(z)} = -\sum_{n=1}^{\infty} \frac{n z^{n-1}}{1 - z^n}
$$
입니다. $z = 0$에서는 $n = 1$인 항만 남아 $F'(0)/F(0) = -1$이고, $F(0) = 1$이므로 $F'(0) = -1$입니다.
:::

:::example[영점이 겹치는 무한곱의 중복도]
$G = \mathbb{C}$에서 $f_1(z) = z$, $f_2(z) = z^2 + z$이고 $n \ge 3$이면 $f_n(z) = 1 + z/2^n$이라 합시다. $B(a, 1)$ 위에서 $n \ge 3$이면 $|f_n(z) - 1| \le (|a| + 1)/2^n$이고, $f_1 - 1$과 $f_2 - 1$은 $B(a, 1)$ 위에서 각각 $|a| + 2$와 $(|a| + 1)^2 + |a| + 2$로 눌리므로 조건이 성립합니다. $0$은 $f_1$과 $f_2$의 영점이고 두 중복도는 모두 $1$입니다($f_2(z) = z(z + 1)$). $n \ge 3$이면 $f_n(0) = 1$입니다. 따라서 $F$의 영점 $0$의 중복도는 $1 + 1 = 2$입니다. $F$의 나머지 영점은 $-1$과 $-2^n$($n \ge 3$)이고 중복도는 모두 $1$입니다.
:::

:::counterexample[모든 인수가 $z$인 부분곱의 열]
$G = B(0, 1)$에서 모든 $n$에 $f_n(z) = z$로 둡시다. 부분곱 $F_N(z) = z^N$은 값이 $0$인 상수함수로 국소적으로 고르게 수렴하고([[locally-uniform-convergence|국소적으로 고른 수렴]]의 (5)) 그 극한은 정칙입니다. 그런데 $z = 1/2$에서 어느 인수도 $0$이 아닌데 극한은 $0$입니다. $|f_n(1/2) - 1| = 1/2$의 급수가 발산하므로 누르는 조건은 성립하지 않습니다. 이 예에서는 부분곱의 극한이 정칙함수인데도 (2)의 첫 문장에 해당하는 것이 거짓입니다.
:::

## 확인 질문

:::check[(3)에서 "어느 $f_n$도 모든 점에서 $0$인 함수가 아니다"라는 가정을 빼면 어떻게 되는가?]
어떤 $f_n$이 모든 점에서 $0$이면 $F$도 모든 점에서 $0$입니다. 그러면 $F$의 모든 영점에서 영점의 분류의 (가)가 성립하고 중복도가 정의되지 않습니다. (1)과 (2)는 이 경우에도 그대로 성립하고, (4)에서는 $U$가 공집합이 됩니다.
:::

:::check[$F(z) = \prod_{n=1}^{\infty} (1 + z/2^n)$일 때 $F'(0)$은 얼마인가?]
$1$입니다. $B(a, 1)$ 위에서 $|z/2^n| \le (|a| + 1)/2^n$이므로 조건이 성립하고 $F$는 정함수입니다. $F(0) = 1$이고 $f_n'(0)/f_n(0) = 2^{-n}$이므로 (4)에 의해 $F'(0) = \sum_{n=1}^{\infty} 2^{-n} = 1$입니다.
:::
