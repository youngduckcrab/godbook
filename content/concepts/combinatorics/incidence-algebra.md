---
title: 입사대수
title_en: Incidence Algebra
aliases: [입사대수, 부분순서집합의 입사대수, 부분순서집합의 제타 함수, incidence algebra, zeta function of a poset]
kind: definition
field: combinatorics
msc: ["06A07"]
level: undergrad
summary: 유한 부분순서집합에서 x ⪯ y 인 쌍 (x, y) 마다 환의 원소를 하나씩 주는 함수들을 모아, 가운데 원소 z 위의 합으로 곱을 정한 환을 입사대수라 한다. 원소가 가역원인 것은 대각선의 값 f(x, x) 가 모두 가역원인 것과 같고, 값이 모두 1 인 제타 함수의 거듭제곱은 원소의 열의 개수를 센다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, counting-by-fibres, number-of-functions, partial-order, recursion-theorem, prime-number, well-ordering-principle, mathematical-induction, prime-power-divisors, power-in-a-group, laws-of-exponents, ring, ring-basic-properties, ring-examples, field, sum-over-a-finite-set-in-an-abelian-group, covering-relation-and-hasse-diagram]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.5.3 The incidence algebra, p.73–74"
    checked: original
    note: "국소 유한 부분순서집합의 구간 전체 위의 함수로 입사대수를 정하고, 단위원, 대각선의 값이 0 이 아닌 것과 가역인 것이 같다는 것, 제타 함수의 거듭제곱이 열의 개수를 센다는 것을 적는다. 계수는 체에서 잡는다. 이 항목은 유한 부분순서집합과 단위원을 갖는 가환환으로 적었고, 그래서 (3)의 조건은 대각선의 값이 가역원이라는 것이다. 73쪽은 같은 대수를 순서에 맞는 자리에만 0 아닌 성분이 있는 행렬의 대수로도 적는다. 예시 '원소가 둘인 사슬'은 그 행렬이 2 × 2 인 경우이다."
  - ref: godsil-introduction-to-the-moebius-function
    loc: "1 Posets and Matrices, Lemma 1.1 과 그 앞뒤, p.2–3; 5 Posets and Chains, Lemma 5.1 (a), p.7"
    checked: original
    note: "유한 부분순서집합의 원소로 행과 열을 매긴 복소수 행렬 가운데 순서에 맞는 자리에만 0 아닌 성분이 있는 것들로 입사대수를 정하고, 대각성분이 모두 0 이 아니면 역행렬도 그런 행렬이라는 것을 보인다. 이 항목은 행렬 대신 순서쌍 위의 함수로 적었다. 곱의 식은 같다. Lemma 5.1 (a)는 제타 행렬에서 단위행렬을 뺀 것의 거듭제곱의 성분이 사슬의 개수라는 것으로 (4)의 (ii)에 해당한다."
  - ref: mathlib4-matroids-and-order
    loc: "Mathlib/Combinatorics/Enumerative/IncidenceAlgebra.lean:82 (정의), 210 (곱), 244 (환), 335–345 (제타 함수와 그 제곱)"
    checked: original
    note: "구간이 유한한 순서집합에서 x ⪯ y 가 아니면 값이 0 인 두 변수 함수로 정한다. 345 행은 제타 함수의 제곱의 값이 구간의 원소의 개수라는 것으로 (4)의 k = 2 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 작은 경우를 프로그램으로 전수 확인하고 설명 글의 거짓 문장과 출처 메모를 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[set|집합]]과 [[subset|부분집합]], [[set-operations|차집합]], [[cartesian-product|곱집합]], [[function|함수]]는 각 항목의 것이고, [[finite-set|유한집합]] $A$의 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 부분순서집합과 엄격한 부분 $\prec$는 [[partial-order|부분순서와 전순서]], 유한 부분순서집합은 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 것이다. 단위원을 갖는 환, 가환환, 정수배 $n \cdot a$는 [[ring|환]], 가역원과 역원은 [[field|가역원과 체]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이며, 정수의 거듭제곱 $(-1)^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. 아래에서 $(P, \preceq)$는 공집합이 아닌 유한 부분순서집합이고 $R$은 단위원 $1$을 갖는 가환환이다.

**구간.** $x, y \in P$이고 $x \preceq y$일 때 $[x, y] = \{z \in P : x \preceq z \text{이고 } z \preceq y\}$를 $x$에서 $y$까지의 **구간**(interval)이라 한다. $P$의 부분집합이므로 유한집합이고, $x$와 $y$를 원소로 갖는다.

**입사대수.** $D_P = \{(x, y) \in P \times P : x \preceq y\}$라 하자. $D_P$에서 $R$로의 함수 전체의 집합을 $\operatorname{Inc}(P, R)$로 쓴다. $f, g \in \operatorname{Inc}(P, R)$와 $(x, y) \in D_P$에 대하여 합과 곱을
$$
\begin{aligned}
(f + g)(x, y) &= f(x, y) + g(x, y), \\
(fg)(x, y) &= \sum_{z \in [x, y]} f(x, z)\, g(z, y)
\end{aligned}
$$
로 정한다. $z \in [x, y]$이면 $(x, z), (z, y) \in D_P$이므로 오른쪽이 정해진다. 이 두 연산을 갖춘 $\operatorname{Inc}(P, R)$를 $R$ 위의 $P$의 **입사대수**(incidence algebra)라 한다. $\delta_P, \zeta_P \in \operatorname{Inc}(P, R)$를 다음과 같이 정한다. $(x, y) \in D_P$에서 $\delta_P(x, y)$는 $x = y$이면 $1$, $x \ne y$이면 $0$이고, $\zeta_P(x, y)$는 언제나 $1$이다. $\zeta_P$를 $P$의 **제타 함수**(zeta function)라 한다.

다음이 성립한다.

1. (환) $\operatorname{Inc}(P, R)$는 단위원을 갖는 환이고 단위원은 $\delta_P$이다. $\operatorname{Inc}(P, R)$가 가환환인 것은 정확히 $x \prec y$인 $x, y \in P$가 없을 때이다.

(1)에 의해 $f \in \operatorname{Inc}(P, R)$의 거듭제곱을 $f^0 = \delta_P$와 $f^{k+1} = f^k f$($k \ge 0$)로 [[recursion-theorem|재귀적으로]] 정한다.

2. (대각선의 값이 $0$인 원소) $\nu \in \operatorname{Inc}(P, R)$가 모든 $x \in P$에서 $\nu(x, x) = 0$이라 하자.
   - (i) $k \ge 0$이 정수이고 $(x, y) \in D_P$이며 $|[x, y]| \le k$이면 $\nu^k(x, y) = 0$이다. 특히 $k \ge |P|$이면 $\nu^k = 0$이다.
   - (ii) $\delta_P + \nu$는 $\operatorname{Inc}(P, R)$의 가역원이고, 그 역원은
     $$
     \sum_{k=0}^{|P|} (-1)^k \cdot \nu^k
     $$
     이다. 여기서 $\sum_{k=0}^{|P|}$은 $0 \le k \le |P|$인 정수 $k$의 집합 위의 합이다.
3. (가역원) $f \in \operatorname{Inc}(P, R)$라 하자.
   - (i) $f$가 $\operatorname{Inc}(P, R)$의 가역원인 것은 정확히 모든 $x \in P$에서 $f(x, x)$가 $R$의 가역원일 때이다.
   - (ii) $g \in \operatorname{Inc}(P, R)$이고 $gf = \delta_P$이거나 $fg = \delta_P$이면 $f$는 가역원이고 $g = f^{-1}$이다.
   - (iii) $f$가 가역원이고 $g = f^{-1}$이면 모든 $x \in P$에서 $g(x, x) = f(x, x)^{-1}$이고, $x \prec y$인 모든 $x, y \in P$에서
     $$
     \begin{aligned}
     &g(x, y) = -f(y, y)^{-1} \\
     &\qquad \cdot \sum_{\substack{z \in [x, y] \\ z \ne y}} g(x, z)\, f(z, y)
     \end{aligned}
     $$
     이다. 가운뎃점은 $R$의 곱이다.
4. (열의 개수) $S \subseteq D_P$이고, $s \in \operatorname{Inc}(P, R)$가 $S$의 원소에서 값이 $1$이고 $D_P - S$의 원소에서 값이 $0$이라 하자. 정수 $k \ge 0$과 $(x, y) \in D_P$에 대하여, $x_0 = x$, $x_k = y$이고 $1 \le i \le k$인 모든 정수 $i$에서 $(x_{i-1}, x_i) \in S$인 $P$의 원소의 열 $x_0, x_1, \dots, x_k$의 개수를 $N_k(x, y)$라 하면 $s^k(x, y) = N_k(x, y) \cdot 1$이다. 특히
   - (i) $(\zeta_P)^k(x, y)$는 $x = x_0 \preceq x_1 \preceq \dots \preceq x_k = y$인 열의 개수의 $1$배이고, $(\zeta_P)^2(x, y) = |[x, y]| \cdot 1$이다.
   - (ii) $(\zeta_P - \delta_P)^k(x, y)$는 $x = x_0 \prec x_1 \prec \dots \prec x_k = y$인 열의 개수의 $1$배이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Sets, subsets, differences, products and functions are as in their entries, and the number of elements $|A|$ of a finite set $A$ is as in the entry on its uniqueness. Partially ordered sets and the strict part $\prec$ are as in the entry on partial and total orders, and finite partially ordered sets are as in the entry on the covering relation and Hasse diagrams. Rings with unity, commutative rings and integer multiples $n \cdot a$ are as in the entry on rings, units and inverses as in the entry on units and fields, sums over a finite set as in the entry on sums over a finite set with values in an abelian group, and the integer powers $(-1)^k$ as in the entry on divisors of prime powers. Below, $(P, \preceq)$ is a nonempty finite partially ordered set and $R$ is a commutative ring with unity $1$.

**Intervals.** For $x, y \in P$ with $x \preceq y$, the set $[x, y] = \{z \in P : x \preceq z \text{ and } z \preceq y\}$ is called the **interval** from $x$ to $y$. It is a subset of $P$, hence a finite set, and it has $x$ and $y$ as elements.

**Incidence algebra.** Let $D_P = \{(x, y) \in P \times P : x \preceq y\}$. The set of all functions from $D_P$ to $R$ is written $\operatorname{Inc}(P, R)$. For $f, g \in \operatorname{Inc}(P, R)$ and $(x, y) \in D_P$, define the sum and the product by
$$
\begin{aligned}
(f + g)(x, y) &= f(x, y) + g(x, y), \\
(fg)(x, y) &= \sum_{z \in [x, y]} f(x, z)\, g(z, y).
\end{aligned}
$$
If $z \in [x, y]$, then $(x, z), (z, y) \in D_P$, so the right-hand side is defined. The set $\operatorname{Inc}(P, R)$ with these two operations is called the **incidence algebra** of $P$ over $R$. Define $\delta_P, \zeta_P \in \operatorname{Inc}(P, R)$ as follows. For $(x, y) \in D_P$, $\delta_P(x, y)$ is $1$ if $x = y$ and $0$ if $x \ne y$, and $\zeta_P(x, y)$ is always $1$. The function $\zeta_P$ is called the **zeta function** of $P$.

The following hold.

1. (Ring) $\operatorname{Inc}(P, R)$ is a ring with unity, and its unity is $\delta_P$. It is a commutative ring exactly when there are no $x, y \in P$ with $x \prec y$.

By (1), the powers of $f \in \operatorname{Inc}(P, R)$ are defined recursively by $f^0 = \delta_P$ and $f^{k+1} = f^k f$ ($k \ge 0$).

2. (Elements vanishing on the diagonal) Let $\nu \in \operatorname{Inc}(P, R)$ satisfy $\nu(x, x) = 0$ for every $x \in P$.
   - (i) If $k \ge 0$ is an integer, $(x, y) \in D_P$ and $|[x, y]| \le k$, then $\nu^k(x, y) = 0$. In particular $\nu^k = 0$ if $k \ge |P|$.
   - (ii) $\delta_P + \nu$ is a unit of $\operatorname{Inc}(P, R)$, and its inverse is
     $$
     \sum_{k=0}^{|P|} (-1)^k \cdot \nu^k.
     $$
     Here $\sum_{k=0}^{|P|}$ is the sum over the set of integers $k$ with $0 \le k \le |P|$.
3. (Units) Let $f \in \operatorname{Inc}(P, R)$.
   - (i) $f$ is a unit of $\operatorname{Inc}(P, R)$ exactly when $f(x, x)$ is a unit of $R$ for every $x \in P$.
   - (ii) If $g \in \operatorname{Inc}(P, R)$ and $gf = \delta_P$ or $fg = \delta_P$, then $f$ is a unit and $g = f^{-1}$.
   - (iii) If $f$ is a unit and $g = f^{-1}$, then $g(x, x) = f(x, x)^{-1}$ for every $x \in P$, and for all $x, y \in P$ with $x \prec y$
     $$
     \begin{aligned}
     &g(x, y) = -f(y, y)^{-1} \\
     &\qquad \cdot \sum_{\substack{z \in [x, y] \\ z \ne y}} g(x, z)\, f(z, y).
     \end{aligned}
     $$
     The centred dot is the product of $R$.
4. (Counting sequences) Let $S \subseteq D_P$, and let $s \in \operatorname{Inc}(P, R)$ have the value $1$ on the elements of $S$ and $0$ on the elements of $D_P - S$. For an integer $k \ge 0$ and $(x, y) \in D_P$, let $N_k(x, y)$ be the number of sequences $x_0, x_1, \dots, x_k$ of elements of $P$ such that $x_0 = x$, $x_k = y$ and $(x_{i-1}, x_i) \in S$ for every integer $i$ with $1 \le i \le k$. Then $s^k(x, y) = N_k(x, y) \cdot 1$. In particular:
   - (i) $(\zeta_P)^k(x, y)$ is the multiple of $1$ by the number of sequences with $x = x_0 \preceq x_1 \preceq \dots \preceq x_k = y$, and $(\zeta_P)^2(x, y) = |[x, y]| \cdot 1$.
   - (ii) $(\zeta_P - \delta_P)^k(x, y)$ is the multiple of $1$ by the number of sequences with $x = x_0 \prec x_1 \prec \dots \prec x_k = y$.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7) and (L1)–(L3).
:::

## 직관

행렬의 곱 $(AB)_{ij} = \sum_k A_{ik} B_{kj}$에서 가운데 첨자 $k$는 $i$에서 $j$로 가는 길에 들르는 곳처럼 보입니다. 입사대수의 곱도 똑같은 식입니다. 다만 $x$에서 $y$로 갈 때 위로만 갈 수 있어서 들를 수 있는 곳이 구간 $[x, y]$의 원소뿐입니다. $P$의 원소를 작은 것이 앞에 오도록 줄 세우고 $f(x, y)$를 $x$행 $y$열에 적으면, 입사대수의 원소는 대각선과 그 위쪽에만 성분이 있는 행렬이 되고 곱은 행렬의 곱이 됩니다.

삼각행렬이 역행렬을 갖는지는 대각성분만 보면 압니다. (3)의 (i)이 이것입니다. 까닭도 같습니다. 대각선의 값을 $1$로 맞추고 나면 남은 것은 대각선이 모두 $0$인 $\nu$이고, $\nu$는 곱할 때마다 반드시 한 칸 이상 위로 올라가야 해서 $|P|$번 곱하면 사라집니다. 그래서 $1/(1 + t) = 1 - t + t^2 - \cdots$이라는 등비급수가 유한 번에서 끝나는 합으로 그대로 성립합니다.

(4)는 거듭제곱을 길의 개수로 읽는 것입니다. $s$의 값이 "한 걸음에 갈 수 있는가"를 $1$과 $0$으로 적은 것이면 $s^k$의 값은 $k$걸음에 가는 방법의 수입니다. 제타 함수는 제자리걸음도 허락하고, $\zeta_P - \delta_P$는 반드시 올라가는 걸음만 허락합니다.

## 증명

:::idea
결합법칙은 두 쪽을 모두 $x \preceq z \preceq w \preceq y$인 쌍 $(z, w)$ 위의 합으로 쓴다. 가역원은 대각선이 $0$인 $\nu$의 거듭제곱이 언젠가 $0$이 된다는 것과 끝이 있는 등비급수로 얻는다. 열의 개수는 끝에서 둘째 항으로 나누어 센다.
:::

:::hint
$\nu^{k+1}(x, y) = \sum_{z} \nu^k(x, z)\, \nu(z, y)$에서 $z = y$인 항은 $0$입니다. $z \prec y$이면 구간 $[x, z]$에는 $y$가 없습니다.
:::

:::hint
$f$의 대각선의 값이 모두 가역원이면 대각선에만 값이 있는 원소를 $f$의 왼쪽에 곱해 대각선의 값을 모두 $1$로 만들 수 있습니다.
:::

:::proof
합의 번호는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고 "합의 (8)"처럼 적는다. $R$에서 한 인수가 $0$인 곱은 $0$이다([[ring-basic-properties|환의 기본 성질]]의 (1)). $D_P$에서 두 함수가 같은지는 $(x, y) \in D_P$마다 값을 견주어 본다.

**(1)의 증명.** 덧셈은 값마다 $R$의 덧셈이므로 $\operatorname{Inc}(P, R)$는 덧셈으로 아벨군이고, 영원은 값이 모두 $0$인 함수이다. $f, g, h \in \operatorname{Inc}(P, R)$이고 $(x, y) \in D_P$라 하자. 합의 (4)의 (i)과 $R$의 분배법칙에 의해 $f(g + h) = fg + fh$이고 $(f + g)h = fh + gh$이다.

결합법칙: $T = \{(z, w) \in P \times P : x \preceq z,\ z \preceq w,\ w \preceq y\}$라 하고 $t(z, w) = f(x, z)\, g(z, w)\, h(w, y)$로 두자. $T$를 둘째 성분 $w \in [x, y]$에 따라 나누면, $w$에 해당하는 조각은 $z \in [x, w]$인 $(z, w)$ 전체이므로 합의 (8)과 (3), (6)의 (i)에 의해
$$
\begin{aligned}
&\sum_{(z, w) \in T} t(z, w) \\
&\quad = \sum_{w \in [x, y]} \sum_{z \in [x, w]} t(z, w) \\
&\quad = \sum_{w \in [x, y]} (fg)(x, w)\, h(w, y) \\
&\quad = ((fg)h)(x, y)
\end{aligned}
$$
이다. 첫째 성분 $z \in [x, y]$에 따라 나누면 $z$에 해당하는 조각은 $w \in [z, y]$인 $(z, w)$ 전체이므로 같은 합이 $\sum_{z \in [x, y]} f(x, z)\, (gh)(z, y) = (f(gh))(x, y)$이다. 따라서 $(fg)h = f(gh)$이다.

단위원: $(\delta_P f)(x, y) = \sum_{z \in [x, y]} \delta_P(x, z) f(z, y)$에서 $z \ne x$인 항은 $0$이므로 합의 (4)의 (iv)에 의해 값은 $f(x, y)$이다. 같은 까닭으로 $f \delta_P = f$이다. $P \ne \emptyset$이므로 $x \in P$를 잡으면 $\delta_P(x, x) = 1 \ne 0$이고 $\delta_P \ne 0$이다. 따라서 $\operatorname{Inc}(P, R)$는 단위원 $\delta_P$를 갖는 환이다.

가환성: $x \prec y$인 $x, y$가 없으면 $D_P$의 원소는 모두 $(x, x)$ 꼴이고 $(fg)(x, x) = f(x, x) g(x, x)$이므로 $R$의 교환법칙에 의해 $fg = gf$이다. $x \prec y$인 $x, y$가 있으면, $(x, x)$에서만 값이 $1$이고 나머지에서 $0$인 $f$와 $(x, y)$에서만 값이 $1$이고 나머지에서 $0$인 $g$를 잡는다. $(fg)(x, y)$의 항 $f(x, z) g(z, y)$는 $z = x$일 때만 $0$이 아니므로 $(fg)(x, y) = 1$이다. $(gf)(x, y)$의 항 $g(x, z) f(z, y)$에서 $f(z, y) \ne 0$이려면 $z = x$이고 $y = x$여야 하는데 $x \ne y$이므로 $(gf)(x, y) = 0$이다. $1 \ne 0$이므로 $fg \ne gf$이다.

**거듭제곱.** 모든 $k \ge 0$에서 $f f^k = f^{k+1}$이다. $k = 0$이면 두 쪽이 $f$이고, $k$에서 성립하면 $f f^{k+1} = f(f^k f) = (f f^k) f = f^{k+1} f = f^{k+2}$이다.

**(2)의 증명.** (i): $k$에 관한 [[mathematical-induction]]을 쓴다. $k = 0$이면 $x \in [x, y]$이므로 $|[x, y]| \le 0$인 $(x, y)$가 없다. $k$에서 성립하고 $|[x, y]| \le k + 1$이라 하자. $\nu^{k+1}(x, y) = \sum_{z \in [x, y]} \nu^k(x, z)\, \nu(z, y)$에서 $z = y$인 항은 $\nu(y, y) = 0$이므로 $0$이다. $z \ne y$이면 $[x, z]$는 $[x, y]$의 부분집합이고 $y$를 원소로 갖지 않으므로(가지면 $y \preceq z \preceq y$에서 $z = y$이다) [[subset-of-finite-set|유한집합의 부분집합]]의 (2)와 (Z1)에 의해 $|[x, z]| \le k$이고, 귀납 가정에 의해 $\nu^k(x, z) = 0$이다. 따라서 $\nu^{k+1}(x, y) = 0$이다. $[x, y] \subseteq P$이므로 $k \ge |P|$이면 모든 $(x, y) \in D_P$에서 $\nu^k(x, y) = 0$이다.

(ii): 정수 $m \ge 0$에 대하여 $T_m = \sum_{k=0}^{m} (-1)^k \cdot \nu^k$로 두고
$$
(\delta_P + \nu) T_m = \delta_P + (-1)^m \cdot \nu^{m+1}
$$
임을 $m$에 관한 귀납으로 보인다. $m = 0$이면 $T_0 = \delta_P$이고 양쪽이 $\delta_P + \nu$이다. $m$에서 성립하면 $T_{m+1} = T_m + (-1)^{m+1} \cdot \nu^{m+1}$이고, 환의 기본 성질의 (5)와 위의 $\nu \nu^{m+1} = \nu^{m+2}$에 의해
$$
\begin{aligned}
&(\delta_P + \nu) T_{m+1} \\
&\quad = \delta_P + (-1)^m \cdot \nu^{m+1} \\
&\qquad + (-1)^{m+1} \cdot (\nu^{m+1} + \nu^{m+2}) \\
&\quad = \delta_P + (-1)^{m+1} \cdot \nu^{m+2}
\end{aligned}
$$
이다. 마지막 등식은 $(-1)^m + (-1)^{m+1} = 0$과 [[laws-of-exponents|지수법칙]]의 (6)에서 나온다. $\nu^k \nu = \nu^{k+1}$이므로 같은 계산으로 $T_m(\delta_P + \nu) = \delta_P + (-1)^m \cdot \nu^{m+1}$이다. $m = |P|$이면 (i)에 의해 $\nu^{m+1} = 0$이므로 $(\delta_P + \nu) T_m = T_m (\delta_P + \nu) = \delta_P$이다.

**(3)의 증명.** 모든 $x \in P$에서 $[x, x] = \{x\}$이므로 $(fg)(x, x) = f(x, x)\, g(x, x)$이다. ($*$)

(i): $f$가 가역원이고 $g = f^{-1}$이면 ($*$)에 의해 $f(x, x)\, g(x, x) = 1$이고, $R$이 가환환이므로 $f(x, x)$는 $R$의 가역원이고 그 역원은 $g(x, x)$이다. 거꾸로 모든 $f(x, x)$가 가역원이라 하자. $d \in \operatorname{Inc}(P, R)$를 $d(x, x) = f(x, x)^{-1}$, $x \prec y$이면 $d(x, y) = 0$으로 정하고, $d' \in \operatorname{Inc}(P, R)$를 $d'(x, x) = f(x, x)$, $x \prec y$이면 $d'(x, y) = 0$으로 정한다. $x \prec y$이면 $(dd')(x, y)$의 각 항 $d(x, z) d'(z, y)$는 $z \ne x$이거나 $z \ne y$여서 $0$이므로, ($*$)와 함께 $dd' = \delta_P$이고 마찬가지로 $d'd = \delta_P$이다. 곧 $d$는 가역원이다. $\nu = df - \delta_P$로 두면 ($*$)에 의해 $\nu(x, x) = f(x, x)^{-1} f(x, x) - 1 = 0$이므로 (2)의 (ii)에 의해 $df = \delta_P + \nu$는 가역원이다. $f = d^{-1}(df)$이고, 두 가역원 $u$, $v$의 곱 $uv$는 $v^{-1}u^{-1}$을 역원으로 가지므로 $f$는 가역원이다.

(ii): $gf = \delta_P$이거나 $fg = \delta_P$이면 ($*$)와 $R$의 교환법칙에 의해 모든 $x$에서 $f(x, x)\, g(x, x) = 1$이므로 (i)에 의해 $f$는 가역원이다. $gf = \delta_P$이면 $g = g(f f^{-1}) = (gf) f^{-1} = f^{-1}$이고, $fg = \delta_P$이면 $g = (f^{-1} f) g = f^{-1}(fg) = f^{-1}$이다.

(iii): 앞부분은 (i)에서 보였다. $x \prec y$이면 $(gf)(x, y) = \delta_P(x, y) = 0$이다. 합의 (7)의 (ii)에 의해 $z = y$인 항을 떼면
$$
\begin{aligned}
0 = {}&g(x, y)\, f(y, y) \\
&+ \sum_{z \in [x, y] - \{y\}} g(x, z)\, f(z, y)
\end{aligned}
$$
이고, 양변에 $f(y, y)^{-1}$을 곱해 정리하면 진술의 식이다.

**(4)의 증명.** 길이가 정해진 $P$의 원소의 열은 유한 개이므로([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)) $N_k(x, y)$는 $0$ 이상인 정수이다. $k$에 관한 귀납을 쓴다. $k = 0$이면 열은 $x_0$ 하나이고 $x_0 = x$이면서 $x_0 = y$여야 하므로 $N_0(x, y)$는 $x = y$이면 $1$, 아니면 $0$이다. 이것은 $s^0 = \delta_P$의 값이다.

$k$에서 성립한다고 하자. $x$에서 $y$까지의 조건에 맞는 열 $x_0, \dots, x_{k+1}$을 $x_k$로 보낸다. $S \subseteq D_P$이므로 $x = x_0 \preceq \dots \preceq x_k \preceq x_{k+1} = y$이고 $x_k \in [x, y]$이다. $z \in [x, y]$에 대하여 $x_k = z$인 열은, $(z, y) \in S$이면 $x$에서 $z$까지의 조건에 맞는 열 $x_0, \dots, x_k$ 뒤에 $y$를 붙인 것이고 그 개수는 $N_k(x, z)$이며, $(z, y) \notin S$이면 없다. $(z, y) \in S$이면 $\varepsilon(z) = 1$, 아니면 $\varepsilon(z) = 0$으로 두면 [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $N_{k+1}(x, y) = \sum_{z \in [x, y]} N_k(x, z)\, \varepsilon(z)$이다(정수의 합은 $\mathbb{R}$에서 셈하나 $\mathbb{Z}$에서 셈하나 같다. 합의 (2)의 (ii)와 (5)의 (ii)). 한편 $s(z, y) = \varepsilon(z) \cdot 1$이고 귀납 가정에 의해 $s^k(x, z) = N_k(x, z) \cdot 1$이므로, 환의 기본 성질의 (6)에 의해
$$
\begin{aligned}
s^{k+1}(x, y) &= \sum_{z \in [x, y]} s^k(x, z)\, s(z, y) \\
&= \sum_{z \in [x, y]} \bigl(N_k(x, z)\, \varepsilon(z)\bigr) \cdot 1 \\
&= N_{k+1}(x, y) \cdot 1
\end{aligned}
$$
이다. 마지막 등식은 정수 $n$을 $n \cdot 1$로 보내는 함수가 $(\mathbb{Z}, +)$에서 $R$의 덧셈군으로의 군 준동형이라는 것(지수법칙의 (6))과 합의 (5)의 (i)에서 나온다.

(i)은 $S = D_P$로 두면 $s = \zeta_P$이므로 나온다. $k = 2$이면 열은 가운데 항 $x_1 \in [x, y]$로 정해지므로 개수는 $|[x, y]|$이다. (ii)는 $S = \{(x, y) \in P \times P : x \prec y\}$로 두면 $s = \zeta_P - \delta_P$이므로 나온다.
:::

## 예시와 반례

:::example[원소가 둘인 사슬]
$P = \{1, 2\}$에 수의 순서를 주면 $D_P = \{(1, 1), (1, 2), (2, 2)\}$입니다. $f$를 값 셋 $a = f(1, 1)$, $b = f(1, 2)$, $c = f(2, 2)$로 적고 $g$의 값을 $a'$, $b'$, $c'$이라 하면 $fg$의 값은 $aa'$, $ab' + bc'$, $cc'$입니다. 이것은 $\begin{pmatrix} a & b \\ 0 & c \end{pmatrix}$ 꼴의 행렬의 곱입니다. $R = \mathbb{Z}$이면 $f$가 가역원인 것은 정확히 $a$와 $c$가 각각 $1$이거나 $-1$일 때입니다. $\zeta_P$는 $a = b = c = 1$이고, 역원은 $a = c = 1$, $b = -1$입니다.
:::

:::example[부분집합의 순서에서 제타 함수의 거듭제곱]
$P = \mathscr{P}(\{1, 2\})$에 포함을 순서로 주면 $[\emptyset, \{1, 2\}]$의 원소는 넷이므로 $(\zeta_P)^2(\emptyset, \{1, 2\})$는 $4$입니다($R = \mathbb{Z}$). $(\zeta_P - \delta_P)^2(\emptyset, \{1, 2\})$는 사이에 $\{1\}$이나 $\{2\}$를 끼운 열의 개수 $2$이고, $(\zeta_P - \delta_P)^3 = 0$입니다.
:::

:::counterexample[대각선의 값이 0 이 아니어도 가역원이 아닐 수 있다]
$R = \mathbb{Z}$이고 $P$의 원소가 하나이면 $\operatorname{Inc}(P, \mathbb{Z})$는 $f$를 $f(x, x)$로 보내는 것으로 $\mathbb{Z}$와 같은 환입니다. 값이 $2$인 $f$는 대각선의 값이 $0$이 아니지만 가역원이 아닙니다. $R$이 체이면 $0$이 아닌 것과 가역원인 것이 같습니다.
:::

## 확인 질문

:::check[서로 다른 어느 두 원소도 비교 가능하지 않은 부분순서집합의 입사대수는 어떤 환인가?]
$x \prec y$인 쌍이 없으면 $D_P$의 원소는 $(x, x)$뿐입니다. $f$는 $x$마다 값 $f(x, x)$를 하나씩 준 것이고 합과 곱은 원소마다 따로 계산합니다. $|P| = n$이면 $R$의 원소 $n$개의 열을 성분마다 더하고 곱하는 환입니다. 이 경우에만 가환환입니다.
:::

:::check[$P$를 공집합이 아니라고 한 까닭은 무엇인가?]
$P = \emptyset$이면 $D_P = \emptyset$이고 $D_P$에서 $R$로의 함수는 하나뿐이므로 $\operatorname{Inc}(P, R)$의 원소가 하나입니다. 이때 $\delta_P = 0$이 되어, 이 사이트의 뜻으로 단위원을 갖는 환이 아닙니다.
:::
