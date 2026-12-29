---
title: 시작 마디의 순서격자
title_en: The Lattice of Order Ideals
aliases: [시작 마디의 순서격자, 아래로 닫힌 집합의 순서격자, J(P), lattice of order ideals, lattice of down-sets]
kind: theorem
field: combinatorics
msc: ["06D05", "06A07"]
level: undergrad
summary: 유한 부분순서집합의 시작 마디를 모두 모아 포함 관계로 순서를 주면 합집합과 교집합을 두 연산으로 하는 분배 순서격자가 된다. 시작 마디는 그 극대 원소로 정해지므로 반사슬과 같은 개수만큼 있고, 바로 위에서 덮는 것은 원소를 하나 더 넣는 것이며, 공집합에서 전체까지 하나씩 넣어 가는 길이 곧 선형 확장이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, image-and-preimage, power-set, family-of-sets, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, adding-or-removing-an-element, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map, number-of-functions, lym-inequality, covering-relation-and-hasse-diagram, linear-extension, order-lattice, distributive-order-lattice]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.2 Lattices, p. 64–65; 4.3 Zeta polynomials and order polynomials, Proposition 4.3.2, p. 67, Proposition 4.3.3, p. 68"
    checked: original
    note: "부분집합 I 가 i ∈ I, j < i 이면 j ∈ I 일 때 downset 또는 order ideal 이라 하고, 그 전체를 포함 관계로 본 것을 J(P) 로 쓴다. 이 항목의 J(P) 와 같다. Theorem 4.2.3 의 증명 줄거리는 J(P) 가 합집합과 교집합으로 닫혀 있어 부분집합 전체의 분배성을 물려받는다고 적는다. (1)의 증명이 이것이다. Proposition 4.3.2 는 순서를 지키는 함수 P → [k] 와 J(P) 의 원소의 커지는 열을 짝짓고, Proposition 4.3.3 은 J(P) 에서 덮는 관계를 따라 선형 확장의 개수를 센다. (4)는 이 두 문장이 쓰는 대응을 ⋖ 로 이은 열에 대하여 적은 것이다. Example 4.2.4 는 사슬과 반사슬의 J(P) 가 사슬과 부분집합 전체라고 든다. 예시 '사슬과 반사슬의 시작 마디'와 같은 예이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Dilworth's Chain Covering Theorem and its Dual, source/s_posets_dilworth.ptx:124–147"
    checked: original
    note: "딜워스의 정리의 증명에서 점 x 나 점의 집합 S 의 아래쪽에 있는 점의 집합을 down set 이라 한다. 이 항목의 시작 마디 가운데 주어진 원소들에서 정해지는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 경계 경우(공집합, 원소 하나)와 출처에 적히지 않은 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
부분순서집합과 비교 가능은 [[partial-order|부분순서와 전순서]], 극대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]], 시작 마디와 $P_{\preceq a}$는 [[chain-and-initial-segment|사슬과 시작 마디]], 순서동형사상은 [[order-preserving-map|순서를 지키는 함수와 순서동형]], 반사슬은 [[lym-inequality|반사슬과 LYM 부등식]]의 것이다. 유한 부분순서집합, $\lessdot$, $\lessdot$로 이은 열은 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]], "$P$의 시작 마디"와 선형 확장은 [[linear-extension|선형 확장]], $0_L$과 $1_L$은 [[order-lattice|순서격자]], 분배 순서격자는 [[distributive-order-lattice|분배 순서격자]]의 것이다.

**시작 마디 전체의 집합.** $(P, \preceq)$가 유한 부분순서집합이라 하자. $P$의 시작 마디 전체의 집합을
$$
\begin{aligned}
J(P) = \{&D \in \mathscr{P}(P) : \\
&D \text{는 } P \text{의 시작 마디}\}
\end{aligned}
$$
로 쓰고 포함 관계 $\subseteq$로 순서를 준다. 부분집합 $A \subseteq P$에 대하여
$$
\begin{aligned}
P_{\preceq A} = \{&p \in P : \\
&p \preceq a \text{인 } a \in A \text{가 있다}\}
\end{aligned}
$$
로 쓴다. $P_{\preceq \{a\}} = P_{\preceq a}$이고 $P_{\preceq \emptyset} = \emptyset$이다.

다음이 성립한다. 아래에서 $(P, \preceq)$는 유한 부분순서집합이고 $P = \emptyset$이어도 된다.

1. (분배 순서격자) $J(P)$는 유한집합이고, $D, D' \in J(P)$이면 $D \cup D' \in J(P)$이고 $D \cap D' \in J(P)$이다. $(J(P), \subseteq)$는 분배 순서격자이고 $D \vee D' = D \cup D'$, $D \wedge D' = D \cap D'$이며, 최소 원소는 $\emptyset$, 최대 원소는 $P$이다. $\mathcal{D} \subseteq J(P)$이면 $J(P)$에서 $\mathcal{D}$의 상한은 $\bigcup \mathcal{D}$이다.
2. (반사슬과의 대응) $A \subseteq P$이면 $P_{\preceq A} \in J(P)$이고 $A \subseteq P_{\preceq A}$이다. $D \in J(P)$에 $D$의 극대 원소 전체의 집합을 대응시키는 함수는 $J(P)$에서 $P$의 반사슬 전체의 집합으로의 전단사이고, 그 역함수는 반사슬 $A$를 $P_{\preceq A}$로 보낸다. 따라서 $|J(P)|$는 $P$의 반사슬의 개수와 같다.
3. (원소 하나 더 넣기) $D, D' \in J(P)$라 하자.
   - (i) $D \subseteq D'$이고 $D \ne D'$이면 $D \cup \{x\} \in J(P)$인 $x \in D' - D$가 있다.
   - (ii) $J(P)$에서 $D \lessdot D'$인 것은 정확히 $D \subseteq D'$이고 $|D' - D| = 1$일 때이다.
4. (선형 확장과의 대응) $n = |P|$라 하자. $J(P)$에서 $\emptyset$에서 $P$까지 $\lessdot$로 이은 열의 길이는 모두 $n$이다. $P$의 선형 확장 $\sigma$에 열 $D_i = \sigma(\{1, \dots, i\})$($0 \le i \le n$)를 대응시키는 함수는 $P$의 선형 확장 전체의 집합에서 그런 열 전체의 집합으로의 전단사이다.
5. (순서동형) $f$가 $P$에서 유한 부분순서집합 $Q$로의 순서동형사상이면, $D$를 $f(D)$로 보내는 함수는 $J(P)$에서 $J(Q)$로의 순서동형사상이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Partially ordered sets and comparability are as in the entry on partial orders, maximal elements as in the entry on bounds in a partially ordered set, initial segments and $P_{\preceq a}$ as in the entry on chains and initial segments, order isomorphisms as in the entry on order-preserving maps, and antichains as in the entry on antichains and the LYM inequality. Finite partially ordered sets, $\lessdot$ and sequences linked by $\lessdot$ are as in the entry on the covering relation, "initial segment of $P$" and linear extensions as in the entry on linear extensions, $0_L$ and $1_L$ as in the entry on lattices, and distributive lattices as in the entry on them.

**The set of all initial segments.** Let $(P, \preceq)$ be a finite partially ordered set. We write
$$
\begin{aligned}
J(P) = \{&D \in \mathscr{P}(P) : \\
&D \text{ is an initial segment of } P\}
\end{aligned}
$$
for the set of all initial segments of $P$ and order it by inclusion $\subseteq$. For a subset $A \subseteq P$ we write
$$
\begin{aligned}
P_{\preceq A} = \{&p \in P : \\
&p \preceq a \text{ for some } a \in A\}.
\end{aligned}
$$
We have $P_{\preceq \{a\}} = P_{\preceq a}$ and $P_{\preceq \emptyset} = \emptyset$.

The following hold. Below, $(P, \preceq)$ is a finite partially ordered set, and $P = \emptyset$ is allowed.

1. (A distributive lattice) $J(P)$ is a finite set, and if $D, D' \in J(P)$ then $D \cup D' \in J(P)$ and $D \cap D' \in J(P)$. $(J(P), \subseteq)$ is a distributive lattice with $D \vee D' = D \cup D'$ and $D \wedge D' = D \cap D'$, least element $\emptyset$ and greatest element $P$. If $\mathcal{D} \subseteq J(P)$, the supremum of $\mathcal{D}$ in $J(P)$ is $\bigcup \mathcal{D}$.
2. (Correspondence with antichains) If $A \subseteq P$, then $P_{\preceq A} \in J(P)$ and $A \subseteq P_{\preceq A}$. The function sending $D \in J(P)$ to the set of all maximal elements of $D$ is a bijection from $J(P)$ to the set of all antichains of $P$, and its inverse sends an antichain $A$ to $P_{\preceq A}$. Hence $|J(P)|$ equals the number of antichains of $P$.
3. (Adding one element) Let $D, D' \in J(P)$.
   - (i) If $D \subseteq D'$ and $D \ne D'$, there is $x \in D' - D$ with $D \cup \{x\} \in J(P)$.
   - (ii) $D \lessdot D'$ in $J(P)$ exactly when $D \subseteq D'$ and $|D' - D| = 1$.
4. (Correspondence with linear extensions) Let $n = |P|$. Every sequence linked by $\lessdot$ from $\emptyset$ to $P$ in $J(P)$ has length $n$. The function assigning to a linear extension $\sigma$ of $P$ the sequence $D_i = \sigma(\{1, \dots, i\})$ ($0 \le i \le n$) is a bijection from the set of all linear extensions of $P$ to the set of all such sequences.
5. (Order isomorphisms) If $f$ is an order isomorphism from $P$ to a finite partially ordered set $Q$, then the function sending $D$ to $f(D)$ is an order isomorphism from $J(P)$ to $J(Q)$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7) and (L1)–(L3) of the entry on the well-ordering principle, and the fact accepted in the entry on even and odd numbers that sums and differences of integers are integers.
:::

## 직관

$P$의 원소를 배워야 할 과목이라 하고 $x \prec y$를 "$y$를 들으려면 $x$를 먼저 들어야 한다"로 읽어 봅시다. 지금까지 들은 과목의 집합은 아무 집합이나 될 수 없습니다. $y$가 들어 있으면 그 선수 과목도 모두 들어 있어야 합니다. 이런 집합이 시작 마디이고, $J(P)$는 가능한 이수 상태를 모두 모은 것입니다.

두 이수 상태를 합쳐도, 겹치는 부분만 남겨도 이수 상태입니다. 그래서 $J(P)$는 합집합과 교집합으로 닫혀 있고, 집합의 분배법칙을 그대로 물려받습니다. 이수 상태를 적어 두는 데는 맨 끝에 있는 과목만 적으면 됩니다. 나머지는 선수 과목을 따라가면 나오기 때문입니다. 맨 끝의 과목끼리는 서로 선수 관계가 없으므로 이것이 반사슬입니다((2)).

한 학기에 한 과목씩 듣는다면 이수 상태는 원소를 하나씩 더해 가며 커집니다. 아무것도 듣지 않은 상태에서 모두 들은 상태까지 가는 길 하나가 과목을 듣는 차례 하나이고, 그것이 선형 확장입니다((4)).

## 증명

:::idea
시작 마디의 합집합과 교집합이 시작 마디라는 것은 이미 있다. (2)는 유한집합의 모든 원소가 어떤 극대 원소 아래에 있다는 것으로, (3)은 $D' - D$의 극소 원소를 더하는 것으로 얻고, (4)는 (3)을 되풀이한다.
:::

:::hint
$D \subseteq D'$이고 $x$가 $D' - D$의 극소 원소라 하자. $p \prec x$이면 $p$는 어디에 있는가?
:::

:::proof
**(1)의 증명.** $J(P)$는 $\mathscr{P}(P)$의 부분집합이고, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $\mathscr{P}(P)$는 유한집합이므로 $J(P)$도 유한집합이다. [[chain-and-initial-segment|사슬과 시작 마디]]의 (3)에 의해 $\emptyset, P \in J(P)$이고, 그 (5)에 의해 $J(P)$의 원소로 된 집합족의 합집합과 교집합은 $J(P)$에 속한다. 특히 $J(P)$는 두 원소의 합집합과 교집합으로 닫혀 있으므로 [[distributive-order-lattice|분배 순서격자]]의 (3)의 (i)에 의해 분배 순서격자이고 두 연산은 $\cup$와 $\cap$이다. 모든 $D \in J(P)$에서 $\emptyset \subseteq D \subseteq P$이다. $\mathcal{D} \subseteq J(P)$이면 $\bigcup \mathcal{D}$는 $\mathscr{P}(P)$에서 $\mathcal{D}$의 상한이고 $J(P)$에 속하므로, [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (8)의 (iii)에 의해 $J(P)$에서도 상한이다.

**(2)의 증명.** $y \in P_{\preceq A}$이고 $x \preceq y$이면 $y \preceq a$인 $a \in A$가 있어 $x \preceq a$이므로 $x \in P_{\preceq A}$이다. 따라서 $P_{\preceq A}$는 시작 마디이고, $a \preceq a$이므로 $A \subseteq P_{\preceq A}$이다.

$D \in J(P)$의 극대 원소 전체의 집합을 $E(D)$로 쓰자. $E(D)$의 서로 다른 두 원소가 비교 가능하면 하나가 다른 하나보다 작아 극대가 아니게 되므로 $E(D)$는 반사슬이다.

$P_{\preceq E(D)} = D$이다. $p \in D$이면 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (1)의 (i)에 의해 $p \preceq M$인 $D$의 극대 원소 $M$이 있으므로 $p \in P_{\preceq E(D)}$이다. 거꾸로 $p \preceq M$이고 $M \in E(D) \subseteq D$이면 $D$가 시작 마디이므로 $p \in D$이다.

$A$가 반사슬이면 $E(P_{\preceq A}) = A$이다. $a \in A$이고 $a \prec p$인 $p \in P_{\preceq A}$가 있다면 $p \preceq a'$인 $a' \in A$가 있어 $a \prec a'$이 되므로 반사슬이라는 것에 어긋난다. 따라서 $a$는 $P_{\preceq A}$의 극대 원소이다. 거꾸로 $M$이 $P_{\preceq A}$의 극대 원소이면 $M \preceq a$인 $a \in A$가 있고 $a \in P_{\preceq A}$이므로 $M = a \in A$이다.

그러므로 $D$를 $E(D)$로 보내는 함수와 $A$를 $P_{\preceq A}$로 보내는 함수는 서로 역함수이고 둘 다 전단사이다.

**(3)의 증명.** (i): $D' - D$는 공집합이 아닌 유한집합이므로 바로 위에서 덮는 관계와 하세 도형의 (1)의 (i)에 의해 극소 원소 $x$를 갖는다. $D \cup \{x\}$가 시작 마디임을 보인다. $q \in D$이고 $p \preceq q$이면 $p \in D$이다. $p \preceq x$이고 $p \ne x$이면, $x \in D'$이므로 $p \in D'$이고, $x$가 $D' - D$의 극소 원소이고 $p \prec x$이므로 $p \notin D' - D$이다. 따라서 $p \in D$이다.

(ii): $D \lessdot D'$이라 하자. $D \subseteq D'$이고 $D \ne D'$이므로 (i)의 $x$를 잡으면 $D \subseteq D \cup \{x\} \subseteq D'$이고 $D \ne D \cup \{x\}$이며 $D \cup \{x\} \in J(P)$이다. $D$와 $D'$ 사이에 다른 원소가 없으므로 $D \cup \{x\} = D'$이고 $D' - D = \{x\}$이다. 거꾸로 $D \subseteq D'$이고 $D' - D = \{x\}$라 하자. $D \ne D'$이다. $D \subseteq E \subseteq D'$이면 $E = D \cup (E - D)$이고 $E - D \subseteq \{x\}$이므로 $E = D$이거나 $E = D'$이다. 따라서 $D \lessdot D'$이다.

**(4)의 증명.** $\emptyset = D_0, D_1, \dots, D_k = P$가 $J(P)$에서 $\lessdot$로 이은 열이라 하자. (3)의 (ii)와 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1에 의해 $|D_i| = |D_{i-1}| + 1$이므로 [[mathematical-induction|수학적 귀납법]]에 의해 $|D_i| = i$이고, $k = |P| = n$이다.

$\sigma$가 선형 확장이면 [[linear-extension|선형 확장]]의 (2)에 의해 $D_i = \sigma(\{1, \dots, i\})$는 시작 마디이고, $D_{i-1} \subseteq D_i$이고 $D_i - D_{i-1} = \{\sigma(i)\}$이므로 (3)의 (ii)에 의해 $D_{i-1} \lessdot D_i$이다. $D_0 = \emptyset$이고 $D_n = P$이다. $\sigma(i)$는 $D_i - D_{i-1}$의 하나뿐인 원소이므로 열이 $\sigma$를 정하고, 대응은 단사이다. 거꾸로 그런 열 $D_0, \dots, D_n$이 있으면 $1 \le i \le n$마다 $\sigma(i)$를 $D_i - D_{i-1}$의 하나뿐인 원소로 정한다. 귀납법에 의해 $\sigma(\{1, \dots, i\}) = D_i$이고, $D_n = P$이므로 $\sigma : \{1, \dots, n\} \to P$는 전사이다. $j < i$이면 $\sigma(j) \in D_{i-1}$이고 $\sigma(i) \notin D_{i-1}$이므로 $\sigma$는 단사이다. 모든 $\sigma(\{1, \dots, i\})$가 시작 마디이므로 선형 확장의 (2)에 의해 $\sigma$는 선형 확장이고, 이것에 대응하는 열은 처음의 열이다.

**(5)의 증명.** [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (6)의 (iv)에 의해 $D \subseteq P$가 $P$의 시작 마디인 것은 정확히 $f(D)$가 $f(P) = Q$의 시작 마디일 때이다. $f$가 전단사이므로 $D$를 $f(D)$로 보내는 함수는 $\mathscr{P}(P)$에서 $\mathscr{P}(Q)$로의 전단사이고, $D \subseteq D'$인 것은 정확히 $f(D) \subseteq f(D')$일 때이다. 따라서 이것을 $J(P)$로 제한한 것은 $J(P)$에서 $J(Q)$로의 순서동형사상이다.
:::

## 예시와 반례

:::example[사슬과 반사슬의 시작 마디]
$P$가 원소 $n$개인 사슬 $x_1 \prec \cdots \prec x_n$이면 시작 마디는 $\emptyset$, $\{x_1\}$, $\{x_1, x_2\}$, …, $P$의 $n + 1$개이고 $J(P)$는 사슬입니다. $P$가 원소 $n$개인 반사슬이면 모든 부분집합이 시작 마디이므로 $J(P) = \mathscr{P}(P)$이고 원소는 $2^n$개입니다. 두 경우 모두 (2)로도 셀 수 있습니다. 사슬의 반사슬은 $\emptyset$과 원소 하나짜리 $n$개이고, 반사슬의 부분집합은 모두 반사슬입니다.
:::

:::example[원소가 셋인 부분순서집합]
$P = \{a, b, c\}$에서 $a \prec b$뿐이라 하면 시작 마디는
$$
\begin{aligned}
&\emptyset, \ \{a\}, \ \{c\}, \ \{a, b\}, \\
&\{a, c\}, \ \{a, b, c\}
\end{aligned}
$$
의 여섯 개입니다. $\{b\}$와 $\{b, c\}$는 $b$를 품고 $a$를 품지 않아 시작 마디가 아닙니다. 대응하는 반사슬은 차례로 $\emptyset$, $\{a\}$, $\{c\}$, $\{b\}$, $\{a, c\}$, $\{b, c\}$입니다. $\emptyset$에서 $P$까지 $\lessdot$로 이은 열은 원소를 넣는 차례 $a, b, c$와 $a, c, b$와 $c, a, b$의 세 개이고, 이것이 $P$의 선형 확장 전부입니다.
:::

:::counterexample[시작 마디의 여집합은 시작 마디가 아닐 수 있다]
위의 $P$에서 $\{a\}$는 시작 마디이지만 $P - \{a\} = \{b, c\}$는 아닙니다. $J(P)$는 합집합과 교집합으로 닫혀 있지만 여집합으로는 닫혀 있지 않습니다. 여집합은 거꾸로 된 순서 $(P, \succeq)$의 시작 마디입니다.
:::

## 확인 질문

:::check[$P = \emptyset$이면 $J(P)$는 무엇인가?]
$\{\emptyset\}$이고 원소가 하나인 순서격자입니다. $0$과 $1$에 해당하는 원소가 모두 $\emptyset$입니다. 반사슬도 $\emptyset$ 하나이고, 선형 확장도 공함수 하나이며, $\emptyset$에서 $P$까지의 열은 길이가 $0$입니다.
:::

:::check[$D \lessdot D'$일 때 $D' - D$의 원소 $x$는 $D'$에서 어떤 원소인가?]
$D'$의 극대 원소입니다. $x \prec y$인 $y \in D'$이 있으면 $y \ne x$이므로 $y \in D$이고, $D$가 시작 마디이므로 $x \in D$가 되어 모순입니다. 거꾸로 $D'$에서 극대 원소 하나를 빼면 언제나 시작 마디가 됩니다.
:::
