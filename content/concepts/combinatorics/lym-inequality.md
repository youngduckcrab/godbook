---
title: 반사슬과 LYM 부등식
title_en: Antichains and the LYM Inequality
aliases: [반사슬, LYM 부등식, 루벨–야마모토–메샬킨 부등식, antichain, LYM inequality, Lubell–Yamamoto–Meshalkin inequality]
kind: theorem
field: combinatorics
msc: ["05D05", "06A07"]
level: undergrad
summary: 부분순서집합의 부분집합으로서 서로 다른 두 원소가 비교 가능하지 않은 것을 반사슬이라 한다. 원소가 n 개인 집합 X 의 부분집합들의 반사슬 ℱ 에서 F 마다 1/C(n, |F|) 를 더하면 1 이하이다. X 의 원소를 늘어놓는 방법마다 앞부분이 되는 F 가 많아야 하나라는 것을 두 가지로 세어 증명한다.
requires: [set, subset, set-operations, power-set, cartesian-product, function, image-and-preimage, injective-surjective-bijective, even-and-odd, prime-number, well-ordering-principle, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, real-number-arithmetic, order-properties-of-reals, partial-order, chain-and-initial-segment, family-of-sets, binomial-coefficient, sum-over-a-finite-set, double-counting, number-of-functions, number-of-injections, number-of-subsets-of-given-size, combinations-and-permutations]
proof: full
sources:
  - ref: frankl-katona-circle
    loc: "1 Introduction, Definition 1.3, Theorem 1.4, Lemma 1.5 와 증명, p. 3"
    checked: original
    note: "Definition 1.3 은 서로 다른 두 원소가 R ⊂ R′ 이 되는 일이 없는 집합족을 antichain 이라 한다. Theorem 1.4 가 (4)의 부등식이고, 등호이면 크기가 같은 부분집합 전체라는 것도 진술한다. 이 항목은 등호 경우의 분류를 싣지 않는다. 출처의 증명은 원소를 원 위에 늘어놓고 원의 호가 되는 집합을 세는 것(Lemma 1.5)이고, 이 항목은 한 줄로 늘어놓고 앞부분이 되는 집합을 센다. 출처는 증명에 앞서 ∅ 이나 전체집합이 들면 다른 원소가 없다고 적는다((1)의 (iii))."
  - ref: keller-trotter-applied-combinatorics
    loc: "The Subset Lattice, 소절 Sperner's Theorem, Sperner's Theorem 의 증명, source/s_posets_subset-lattice.ptx:40–71; antichain 의 정의, source/s_posets_intro.ptx:204–209"
    checked: original
    note: "스퍼너 정리의 증명 안에서 (4)와 같은 부등식을 얻는다(57–62). 출처는 부분집합들의 가장 긴 사슬을 세는데, 크기가 k 인 집합을 지나는 것이 k!(t − k)! 개이고 전체가 t! 개라고 적는다(47, 53). 원소를 한 줄로 늘어놓는 전단사와 가장 긴 사슬은 서로 짝이 되므로 (3)과 (4)의 셈은 이것과 같은 셈이다. 이 항목은 0! 을 쓰지 않으려고 순열의 수 P(k, k) 로 적는다. s_posets_intro.ptx:208–209 는 원소가 하나인 부분집합과 공집합이 사슬이면서 antichain 이라고 적는다((1)의 (ii))."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.7 Sperner's Theorem, Definition 1.7.3 과 Example 1.7.4, p. 36"
    checked: original
    note: "Definition 1.7.3 은 서로 비교되지 않는 부분집합들의 집합을 anti-chain 이라 하고, Example 1.7.4 는 크기가 같은 부분집합 전체가 anti-chain 이라고 적는다((1)의 (iv))."
  - ref: mathlib4-ramsey-and-extremal
    loc: "lubell_yamamoto_meshalkin_inequality_sum_card_div_choose, lubell_yamamoto_meshalkin_inequality_sum_inv_choose, LYM.lean:200–231"
    checked: original
    note: "둘째 정리가 (4)의 부등식이고, 첫째는 크기마다 묶어 쓴 꼴이다. 증명은 늘어놓기를 세지 않고 가장 큰 집합부터 원소를 하나씩 뺀 집합들의 개수를 어림한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
부분순서집합과 비교 가능은 [[partial-order|부분순서와 전순서]]의 것이고, 사슬은 [[chain-and-initial-segment|사슬과 시작 마디]]의 것이다. $X$의 집합족은 [[family-of-sets|집합족의 합집합과 교집합]]의 것이고, 원소가 $k$개인 부분집합 전체의 집합 $\mathscr{P}_k(X)$와 정수 구간 $\{r, \dots, s\}$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이다. 순열의 수 $P(n, k)$는 [[number-of-injections|단사의 개수와 순열의 수]], 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]], 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

**반사슬.** $(P, \preceq)$가 부분순서집합이라 하자. $P$의 부분집합 $\mathcal{A}$가 **반사슬**(antichain)인 것은 정확히 $\mathcal{A}$의 어느 서로 다른 두 원소도 비교 가능하지 않을 때이다. $X$가 집합이면 $\mathscr{P}(X)$에는 포함 관계 $\subseteq$라는 부분순서가 있고(부분순서와 전순서의 (6)의 (iii)), $X$의 집합족이 반사슬이라는 것은 이 순서에 대한 말이다.

다음이 성립한다. 아래에서 $n$은 $0$ 이상인 정수이고 $X$는 원소를 $n$개 갖는 집합이며 $\mathcal{F}$는 $X$의 집합족이다.

1. (집합족인 반사슬)
   - (i) $\mathcal{F}$가 반사슬인 것은 정확히 $F, G \in \mathcal{F}$이고 $F \subseteq G$이면 $F = G$일 때이다.
   - (ii) 원소가 $1$개 이하인 집합족은 반사슬이다. 반사슬의 부분집합은 반사슬이다.
   - (iii) $\mathcal{F}$가 반사슬이고 $\emptyset \in \mathcal{F}$이면 $\mathcal{F} = \{\emptyset\}$이고, $X \in \mathcal{F}$이면 $\mathcal{F} = \{X\}$이다.
   - (iv) 모든 정수 $k$에서 $\mathscr{P}_k(X)$는 반사슬이다.
2. (한 집합을 정해진 집합으로 보내는 전단사) $Y$가 원소를 $n$개 갖는 집합이고 $A \subseteq Y$, $F \subseteq X$이며 $|A| = |F| = k$라 하자. 전단사 $\sigma : Y \to X$ 가운데 $\sigma(A) = F$인 것은 정확히 $P(k, k) \cdot P(n - k, n - k)$개이다.
3. (앞부분이 되는 집합) $\sigma : \{1, \dots, n\} \to X$가 전단사이고 $\mathcal{F}$가 반사슬이면, $\sigma(\{1, \dots, |F|\}) = F$인 $F \in \mathcal{F}$는 많아야 하나이다.
4. (**LYM 부등식**, LYM inequality) $\mathcal{F}$가 반사슬이면
   $$
   \sum_{F \in \mathcal{F}} C(n, |F|)^{-1} \le 1
   $$
   이다. $0 \le k \le n$인 정수 $k$에 대하여 $\mathcal{F} = \mathscr{P}_k(X)$이면 등호가 성립한다.

(4)에서 정수 $C(n, |F|)$는 [[real-number-arithmetic]]의 (K7)에 의해 실수로 보고, $0 \le |F| \le n$이므로 [[binomial-coefficient|이항계수]]의 (2)에 의해 자연수여서 역수가 있다. 증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Partially ordered sets and comparability are as in the entry on partial and total orders, and chains are as in the entry on chains and initial segments. Families of subsets of $X$ are as in the entry on families of sets; the set $\mathscr{P}_k(X)$ of all subsets with $k$ elements and integer intervals $\{r, \dots, s\}$ are as in the entry on the number of subsets of a given size. The number of permutations $P(n, k)$ is as in the entry on the number of injections, the binomial coefficient $C(n, k)$ as in the entry on binomial coefficients, and sums over a finite set as in the entry on them. The number of elements $|A|$ is as in the entry on its uniqueness.

**Antichains.** Let $(P, \preceq)$ be a partially ordered set. A subset $\mathcal{A}$ of $P$ is an **antichain** if and only if no two distinct elements of $\mathcal{A}$ are comparable. If $X$ is a set, inclusion $\subseteq$ is a partial order on $\mathscr{P}(X)$ ((iii) of (6) of the entry on partial and total orders), and saying that a family of subsets of $X$ is an antichain refers to this order.

The following hold. Below, $n$ is an integer with $n \ge 0$, $X$ is a set with $n$ elements and $\mathcal{F}$ is a family of subsets of $X$.

1. (Families that are antichains)
   - (i) $\mathcal{F}$ is an antichain if and only if $F, G \in \mathcal{F}$ and $F \subseteq G$ imply $F = G$.
   - (ii) A family with at most $1$ element is an antichain. A subset of an antichain is an antichain.
   - (iii) If $\mathcal{F}$ is an antichain and $\emptyset \in \mathcal{F}$, then $\mathcal{F} = \{\emptyset\}$; if $X \in \mathcal{F}$, then $\mathcal{F} = \{X\}$.
   - (iv) For every integer $k$, $\mathscr{P}_k(X)$ is an antichain.
2. (Bijections taking one set to a given set) Let $Y$ be a set with $n$ elements, $A \subseteq Y$, $F \subseteq X$ and $|A| = |F| = k$. Then exactly $P(k, k) \cdot P(n - k, n - k)$ of the bijections $\sigma : Y \to X$ satisfy $\sigma(A) = F$.
3. (Sets that are initial parts) If $\sigma : \{1, \dots, n\} \to X$ is a bijection and $\mathcal{F}$ is an antichain, then at most one $F \in \mathcal{F}$ satisfies $\sigma(\{1, \dots, |F|\}) = F$.
4. (**LYM inequality**) If $\mathcal{F}$ is an antichain, then
   $$
   \sum_{F \in \mathcal{F}} C(n, |F|)^{-1} \le 1.
   $$
   If $k$ is an integer with $0 \le k \le n$ and $\mathcal{F} = \mathscr{P}_k(X)$, equality holds.

In (4) the integer $C(n, |F|)$ is regarded as a real number by (K7) of the entry on real number arithmetic, and since $0 \le |F| \le n$ it is a natural number by (2) of the entry on binomial coefficients, so it has an inverse. In the proofs we use, for the arithmetic and order of integers, (Z1) of the entry on prime numbers and the arithmetic rules, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the well-ordering principle; that sums, differences and products of integers are integers is the fact accepted in the entry on even and odd numbers.
:::

## 직관

사슬은 어느 두 원소도 비교 가능한 집합이고, 반사슬은 그 반대로 어느 두 원소도 비교 가능하지 않은 집합입니다. 부분집합들의 반사슬에서는 한 집합이 다른 집합에 들어가는 일이 없습니다. 이런 집합족은 얼마나 클 수 있을까요?

$X$의 원소를 한 줄로 늘어놓고 앞에서부터 $0$개, $1$개, $2$개, … 를 묶으면 점점 커지는 부분집합의 줄이 생깁니다. 이 줄에서는 어느 두 집합도 하나가 다른 하나에 들어가므로 반사슬의 원소는 많아야 하나 나타납니다. 한편 크기가 $k$인 집합 $F$는 늘어놓는 방법 전체 가운데 꼭 $1/C(n, k)$의 비율에서 앞부분으로 나타납니다. 비율을 모두 더한 것이 $1$을 넘을 수 없다는 것이 LYM 부등식입니다.

부등식의 왼쪽은 집합마다 다른 값을 매긴 합입니다. 크기가 $n$의 절반에 가까운 집합은 $C(n, k)$가 커서 값이 작고, 아주 작거나 아주 큰 집합은 값이 큽니다. $\emptyset$과 $X$의 값은 $1$이어서 하나만 있어도 합이 다 찹니다.

## 증명

:::idea
(2)는 $\sigma(A) = F$인 전단사를 $A$에서 $F$로, $Y - A$에서 $X - F$로 가는 전단사의 쌍으로 나누어 센다. (3)은 크기가 작은 쪽의 앞부분이 큰 쪽의 앞부분에 들어간다는 것이다. (4)는 $\sigma(\{1, \dots, |F|\}) = F$인 쌍 $(\sigma, F)$를 두 가지로 센다.
:::

:::hint
$C(n, k) \cdot P(k, k) \cdot P(n - k, n - k) = P(n, n)$이므로, (2)의 개수를 전단사 전체의 개수 $P(n, n)$으로 나누면 $C(n, k)^{-1}$입니다.
:::

:::proof
$X$가 유한집합이므로 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $\mathscr{P}(X)$도 유한집합이고, $X$의 집합족과 그 원소는 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 모두 유한집합이다.

**(1)의 증명.** (i) 서로 다른 두 원소 $F$, $G$가 비교 가능하다는 것은 $F \subseteq G$이거나 $G \subseteq F$라는 것이므로, 그런 두 원소가 없다는 것은 (i)의 조건과 같다. (ii) 원소가 $1$개 이하이면 서로 다른 두 원소가 없고, 부분집합의 서로 다른 두 원소는 본래 집합의 서로 다른 두 원소이다. (iii) $F \in \mathcal{F}$이면 $\emptyset \subseteq F$이고 $F \subseteq X$이므로, $\emptyset \in \mathcal{F}$이면 (i)에 의해 $F = \emptyset$이고 $X \in \mathcal{F}$이면 $F = X$이다. (iv) $F, G \in \mathscr{P}_k(X)$이고 $F \subseteq G$이면 $|F| = |G|$이므로 유한집합의 부분집합의 2에 의해 $F = G$이다.

**(2)의 증명.** $A' = Y - A$, $F' = X - F$라 하자. [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해 $|A'| = |F'| = n - k$이다. $\sigma(A) = F$인 전단사 $\sigma : Y \to X$ 전체의 집합을 $\mathcal{S}$, $A$에서 $F$로의 전단사 전체의 집합을 $\mathcal{S}_1$, $A'$에서 $F'$으로의 전단사 전체의 집합을 $\mathcal{S}_2$라 하자.

$\sigma \in \mathcal{S}$이면 $\sigma$가 단사이고 전사이므로 $\sigma(A') = X - \sigma(A) = F'$이다. 따라서 공역을 $F$, $F'$으로 선언한 제한 $\sigma|_A$, $\sigma|_{A'}$은 [[image-of-finite-set|유한집합의 상]]의 2에 의해 각각 $\mathcal{S}_1$, $\mathcal{S}_2$의 원소이다. $\sigma$를 $(\sigma|_A, \sigma|_{A'})$으로 보내는 함수 $\mathcal{S} \to \mathcal{S}_1 \times \mathcal{S}_2$는 $Y = A \cup A'$이므로 단사이다. 거꾸로 $(\sigma_1, \sigma_2) \in \mathcal{S}_1 \times \mathcal{S}_2$이면 $A$에서 $\sigma_1$, $A'$에서 $\sigma_2$와 같은 함수 $\sigma : Y \to X$는, $F$와 $F'$이 서로소이고 합집합이 $X$이므로 전단사이고 $\sigma(A) = F$이다. 곧 이 함수는 전단사이다. [[number-of-injections|단사의 개수와 순열의 수]]의 (8)에 의해 $|\mathcal{S}_1| = P(k, k)$, $|\mathcal{S}_2| = P(n - k, n - k)$이고, [[double-counting|두 가지로 세기]]의 (4)에 의해 $|\mathcal{S}|$는 두 수의 곱이다. $k = 0$이거나 $k = n$일 때에도 $P(0, 0) = 1$이고 공집합에서 공집합으로의 전단사가 하나이므로 같은 셈이다.

**(3)의 증명.** $F, G \in \mathcal{F}$가 둘 다 조건을 만족한다고 하자. $|F| \le |G|$라 해도 된다. 그러면 $\{1, \dots, |F|\} \subseteq \{1, \dots, |G|\}$이므로
$$
\begin{aligned}
F &= \sigma(\{1, \dots, |F|\}) \\
&\subseteq \sigma(\{1, \dots, |G|\}) = G
\end{aligned}
$$
이고, (1)의 (i)에 의해 $F = G$이다.

**(4)의 증명.** $\mathcal{T}$를 $\{1, \dots, n\}$에서 $X$로의 전단사 전체의 집합이라 하자. 단사의 개수와 순열의 수의 (8)에 의해 $|\mathcal{T}| = P(n, n)$이고, 같은 항목의 (3)에 의해 $P(n, n)$은 자연수이다. $\mathcal{F}$가 반사슬이라 하고
$$
\begin{aligned}
R = \{&(\sigma, F) \in \mathcal{T} \times \mathcal{F} : \\
&\sigma(\{1, \dots, |F|\}) = F\}
\end{aligned}
$$
로 두자. (3)에 의해 $\sigma \in \mathcal{T}$마다 $(\sigma, F) \in R$인 $F$는 $1$개 이하이므로, 두 가지로 세기의 (1)과 유한집합 위의 합의 (4)의 (ii), (iv)에 의해 $|R| \le P(n, n)$이다.

한편 $F \in \mathcal{F}$이고 $k = |F|$이면 $0 \le k \le n$이고, $\{1, \dots, k\}$는 원소를 $k$개 갖는 $\{1, \dots, n\}$의 부분집합이므로 (2)에 의해 $(\sigma, F) \in R$인 $\sigma$는 $P(k, k) \cdot P(n - k, n - k)$개이다. [[combinations-and-permutations|조합과 순열]]의 (3)에 의해
$$
\begin{aligned}
&C(n, k) \cdot P(k, k) \\
&\quad \cdot P(n - k, n - k) = P(n, n)
\end{aligned}
$$
이므로 이 개수는 실수로서 $P(n, n) \cdot C(n, k)^{-1}$과 같다. 두 가지로 세기의 (2)와 유한집합 위의 합의 (4)의 (i)에 의해
$$
\begin{aligned}
&P(n, n) \sum_{F \in \mathcal{F}} C(n, |F|)^{-1} \\
&\quad = |R| \le P(n, n)
\end{aligned}
$$
이다. $0 < P(n, n)$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (iv)에 의해 부등식을 얻는다.

$0 \le k \le n$이고 $\mathcal{F} = \mathscr{P}_k(X)$이면 $\mathcal{F}$는 (1)의 (iv)에 의해 반사슬이고, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 원소를 $C(n, k)$개 가지며 항이 모두 $C(n, k)^{-1}$이므로, 유한집합 위의 합의 (4)의 (iv)에 의해 합은 $1$이다.
:::

## 예시와 반례

:::example[크기가 섞인 반사슬]
$X = \{1, 2, 3, 4\}$이고
$$
\begin{aligned}
\mathcal{F} = \{&\{1\}, \{2, 3\}, \\
&\{2, 4\}, \{3, 4\}\}
\end{aligned}
$$
이라 합시다. $1$은 뒤의 세 집합에 들지 않고 뒤의 세 집합은 크기가 같으므로 $\mathcal{F}$는 반사슬입니다. $C(4, 1) = 4$이고 $C(4, 2) = 6$이므로 (4)의 왼쪽은 $\frac{1}{4} + 3 \cdot \frac{1}{6} = \frac{3}{4}$입니다.
:::

:::counterexample[공집합과 원소 하나인 집합]
반사슬이라는 가정을 빼면 (4)는 성립하지 않습니다. $X = \{1, 2\}$이고 $\mathcal{F} = \{\emptyset, \{1\}\}$이면 $\emptyset \subseteq \{1\}$이므로 반사슬이 아니고, 합은 $1 + \frac{1}{2} = \frac{3}{2}$입니다.
:::

## 확인 질문

:::check[X = {1, 2, 3} 이고 F = {2} 일 때 (4)의 증명에서 F 가 앞부분이 되는 늘어놓기는 몇 개인가?]
$2$개입니다. $\sigma(1) = 2$이면 되므로 $2, 1, 3$과 $2, 3, 1$의 두 가지이고, (2)의 $P(1, 1) \cdot P(2, 2) = 1 \cdot 2$와 같습니다. 전체 $P(3, 3) = 6$개 가운데 비율은 $\frac{1}{3} = C(3, 1)^{-1}$입니다.
:::

:::check[X 가 공집합이면 (4)는 무엇을 말하는가?]
$n = 0$이고 $\mathscr{P}(\emptyset) = \{\emptyset\}$이므로 집합족은 $\emptyset$과 $\{\emptyset\}$ 둘뿐이고, 둘 다 반사슬입니다. 합은 각각 $0$과 $C(0, 0)^{-1} = 1$이므로 부등식이 성립합니다.
:::
