---
title: 높이와 미르스키의 정리
title_en: Height and Mirsky's Theorem
aliases: [미르스키의 정리, 부분순서집합의 높이, 반사슬 분할, 사슬 분할, 딜워스 정리의 쌍대, Mirsky's theorem, height of a poset, antichain partition, dual of Dilworth's theorem]
kind: theorem
field: combinatorics
msc: ["06A07"]
level: undergrad
summary: 유한 부분순서집합의 사슬의 원소의 개수 가운데 가장 큰 것을 높이라 한다. 사슬과 반사슬은 많아야 한 점에서 만나므로 반사슬로 나누려면 높이만큼은 필요하고, 원소마다 그 원소로 끝나는 가장 긴 사슬의 크기를 매기면 정확히 높이만큼의 반사슬로 나누어진다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, disjoint-union-count, image-of-finite-set, pigeonhole-principle, prime-number, well-ordering-principle, even-and-odd, partition, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, lym-inequality, covering-relation-and-hasse-diagram, linear-extension]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Dilworth's Chain Covering Theorem and its Dual, source/s_posets_dilworth.ptx:25–49, 61–64; 높이의 정의: Basic Notation and Terminology, source/s_posets_intro.ptx:211–219; The Subset Lattice, source/s_posets_subset-lattice.ptx:13–20; Partially Ordered Sets 장의 연습문제, source/s_posets_exercises.ptx:132–163"
    checked: original
    note: "사슬의 점의 개수 가운데 가장 큰 것을 height 라 한다. 이 항목의 높이와 같다. Theorem 'Dual of Dilworth's Theorem' 은 높이가 h 인 부분순서집합이 h 개의 반사슬로 나누어지고 더 적은 반사슬로는 나눌 수 없다고 진술한다. (3)과 같다. 이 책은 이것을 미르스키의 이름으로 부르지 않고 딜워스 정리의 쌍대라 한다. 증명은 점 x 로 끝나는 사슬의 최대 크기 height(x) 를 매기고 값이 같은 점을 모으며, 하한은 비둘기집 원리로 얻는다. (2)와 (3)의 증명이 이것을 따른다. 값이 i 인 점이 모든 i 에서 있다는 것((2)의 (iii))은 그 증명에 적혀 있지 않다. 정리 뒤에는 극소 점의 집합을 되풀이해 떼어 내는 방법을 적는데, 직관 절의 뒤쪽이 그 방법이다. The Subset Lattice 는 {1, …, t} 의 부분집합 전체의 높이가 t + 1 이고 원소의 개수가 같은 것끼리 모은 반사슬 t + 1 개로 나누어진다고 적는다. 예시 '부분집합을 원소의 개수로 나누기'는 t = 3 인 경우이다. 연습문제 하나는 점이 26개인 부분순서집합의 높이와 반사슬 분할을 극소 점을 떼어 내는 방법으로 구하게 한다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.1 Basic definitions and examples, p. 63"
    checked: original
    note: "사슬 C 의 길이를 |C| − 1 로 두고, 랭크 함수가 있는 부분순서집합에서 가장 큰 랭크를 height 라 한다. 이 항목의 높이는 원소의 개수로 세므로 그것보다 1 이 크고, 랭크 함수가 없어도 정해진다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 경계 경우(공집합, 원소 하나)와 출처에 적히지 않은 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이고, 분할은 [[partition|분할]]의 것이다. 부분순서집합과 $\prec$는 [[partial-order|부분순서와 전순서]], 최대 원소와 극소 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]], 사슬은 [[chain-and-initial-segment|사슬과 시작 마디]], 반사슬은 [[lym-inequality|반사슬과 LYM 부등식]], 유한 부분순서집합은 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 것이다. $\emptyset$은 사슬이고 반사슬이다.

**높이.** $(P, \preceq)$가 유한 부분순서집합이라 하자. $P$의 사슬의 원소의 개수 가운데 가장 큰 것을 $P$의 **높이**(height)라 하고 $h(P)$로 쓴다. $\emptyset$이 사슬이고 모든 사슬의 원소는 $|P|$개 이하이므로 $h(P)$는 정해지고 $0 \le h(P) \le |P|$이다. $h(\emptyset) = 0$이다. $x \in P$일 때, $x$를 최대 원소로 갖는 사슬의 원소의 개수 가운데 가장 큰 것을 $x$의 $P$에서의 **높이**라 하고 $h_P(x)$로 쓴다. $\{x\}$가 그런 사슬이므로 이것도 정해진다. 높이는 원소의 개수로 센 것이고, $\lessdot$로 이은 열의 길이로 센 것이 아니다.

**사슬 분할과 반사슬 분할.** $P$의 분할의 원소가 모두 사슬이면 그 분할을 $P$의 **사슬 분할**(chain partition)이라 하고, 모두 반사슬이면 **반사슬 분할**(antichain partition)이라 한다. $P = \emptyset$이면 $\emptyset$이 사슬 분할이고 반사슬 분할이다.

다음이 성립한다. 아래에서 $(P, \preceq)$는 유한 부분순서집합이다.

1. (사슬과 반사슬의 만남) $C$가 $P$의 사슬이고 $A$가 $P$의 반사슬이면 $|C \cap A| \le 1$이다. 따라서 $\mathcal{S}$가 $P$의 반사슬 분할이면 모든 사슬 $C$에서 $|C| \le |\mathcal{S}|$이고, $\mathcal{S}$가 $P$의 사슬 분할이면 모든 반사슬 $A$에서 $|A| \le |\mathcal{S}|$이다.
2. (원소의 높이) $x, y \in P$라 하자.
   - (i) $1 \le h_P(x) \le h(P)$이고, $h_P(x) = 1$인 것은 정확히 $x$가 $P$의 극소 원소일 때이다.
   - (ii) $x \prec y$이면 $h_P(x) < h_P(y)$이다.
   - (iii) $1 \le i \le h(P)$인 모든 정수 $i$에 대하여 $h_P(x) = i$인 $x \in P$가 있다.
3. (미르스키의 정리) $1 \le i \le h(P)$인 정수 $i$마다 $A_i = \{x \in P : h_P(x) = i\}$라 하면, 이 $A_i$들은 서로 다른 $h(P)$개의 집합이고 그 전체는 $P$의 반사슬 분할이다. $P$의 모든 반사슬 분할은 원소를 $h(P)$개 이상 갖는다.
4. (부분집합의 높이) $Q \subseteq P$이면 제한한 순서 $(Q, \preceq)$에서 $h(Q) \le h(P)$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 4(위로 유계인 정수의 집합의 최대 원소)를, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Finite sets and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements, and partitions are as in the entry on partitions. Partially ordered sets and $\prec$ are as in the entry on partial orders, greatest and minimal elements as in the entry on bounds in a partially ordered set, chains as in the entry on chains and initial segments, antichains as in the entry on antichains and the LYM inequality, and finite partially ordered sets as in the entry on the covering relation. $\emptyset$ is a chain and an antichain.

**Height.** Let $(P, \preceq)$ be a finite partially ordered set. The largest number of elements of a chain of $P$ is called the **height** of $P$ and written $h(P)$. Since $\emptyset$ is a chain and every chain has at most $|P|$ elements, $h(P)$ is well defined and $0 \le h(P) \le |P|$. We have $h(\emptyset) = 0$. For $x \in P$, the largest number of elements of a chain having $x$ as its greatest element is called the **height** of $x$ in $P$ and written $h_P(x)$. Since $\{x\}$ is such a chain, this too is well defined. Height counts elements, not the length of a sequence linked by $\lessdot$.

**Chain partitions and antichain partitions.** A partition of $P$ all of whose members are chains is a **chain partition** of $P$, and one all of whose members are antichains is an **antichain partition**. If $P = \emptyset$, then $\emptyset$ is a chain partition and an antichain partition.

The following hold. Below, $(P, \preceq)$ is a finite partially ordered set.

1. (A chain meeting an antichain) If $C$ is a chain and $A$ an antichain of $P$, then $|C \cap A| \le 1$. Hence if $\mathcal{S}$ is an antichain partition of $P$, then $|C| \le |\mathcal{S}|$ for every chain $C$, and if $\mathcal{S}$ is a chain partition of $P$, then $|A| \le |\mathcal{S}|$ for every antichain $A$.
2. (The height of an element) Let $x, y \in P$.
   - (i) $1 \le h_P(x) \le h(P)$, and $h_P(x) = 1$ exactly when $x$ is a minimal element of $P$.
   - (ii) If $x \prec y$, then $h_P(x) < h_P(y)$.
   - (iii) For every integer $i$ with $1 \le i \le h(P)$ there is $x \in P$ with $h_P(x) = i$.
3. (Mirsky's theorem) For each integer $i$ with $1 \le i \le h(P)$ let $A_i = \{x \in P : h_P(x) = i\}$. These $A_i$ are $h(P)$ distinct sets, and together they form an antichain partition of $P$. Every antichain partition of $P$ has at least $h(P)$ members.
4. (The height of a subset) If $Q \subseteq P$, then $h(Q) \le h(P)$ for the restricted order $(Q, \preceq)$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7), (L1)–(L3) and statement 4 (greatest elements of sets of integers bounded above) of the entry on the well-ordering principle, and the fact accepted in the entry on even and odd numbers that sums and differences of integers are integers.
:::

## 직관

부분순서집합을 층으로 나누는 일을 생각합니다. 같은 층에 있는 원소끼리는 비교되지 않아야 합니다. 층은 몇 개나 필요할까요? 원소가 $h$개인 사슬이 있으면 그 원소들은 모두 다른 층에 가야 하므로 $h$개는 있어야 합니다. 미르스키의 정리는 그것으로 늘 충분하다고 말합니다.

층을 정하는 방법은 원소 $x$에 "$x$ 아래로 사슬을 얼마나 길게 내릴 수 있는가"를 적는 것입니다. $x \prec y$이면 $x$ 아래의 사슬에 $y$를 얹을 수 있으므로 $y$에 적힌 수가 더 큽니다. 그래서 같은 수가 적힌 두 원소는 비교되지 않습니다.

같은 층을 아래에서 한 겹씩 벗겨서 얻을 수도 있습니다. 극소 원소를 모두 모은 것이 첫째 층이고, 그것을 떼어 낸 나머지의 극소 원소를 모은 것이 둘째 층입니다. 이렇게 되풀이하면 $h(P)$번 만에 모두 없어집니다.

## 증명

:::idea
원소마다 자기로 끝나는 가장 긴 사슬의 크기를 매긴다. 이 값은 순서를 따라 엄격하게 커지므로 값이 같은 원소끼리는 반사슬이다. 하한은 한 사슬의 원소들이 서로 다른 반사슬에 들어간다는 것에서 나온다.
:::

:::hint
가장 긴 사슬 $x_1 \prec x_2 \prec \cdots \prec x_h$에서 $h_P(x_i)$는 얼마인가? $i$보다 크다면 더 긴 사슬을 만들 수 있는가?
:::

:::proof
**(1)의 증명.** $x, y \in C \cap A$라 하자. $C$가 사슬이므로 $x$와 $y$는 비교 가능하고, $A$가 반사슬이므로 서로 다르면 비교 가능하지 않다. 따라서 $x = y$이고 $|C \cap A| \le 1$이다.

$\mathcal{S}$가 $P$의 분할이라 하자. [[partition|분할]]의 정의에 의해 $x \in P$마다 $x$를 원소로 갖는 $S \in \mathcal{S}$가 정확히 하나 있다. $x$에 그 $S$를 대응시키는 함수를 $\pi : P \to \mathcal{S}$라 하자. $\mathcal{S}$의 원소는 공집합이 아니므로 $\pi$는 전사이고, [[image-of-finite-set|유한집합의 상]]의 4에 의해 $\mathcal{S}$는 유한집합이다. $\mathcal{S}$가 반사슬 분할이고 $C$가 사슬이면 $\pi$는 $C$ 위에서 단사이다. $x, y \in C$이고 $\pi(x) = \pi(y) = S$이면 $x, y \in C \cap S$이므로 $x = y$이기 때문이다. 따라서 [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 $|C| \le |\mathcal{S}|$이다. $\mathcal{S}$가 사슬 분할이고 $A$가 반사슬이면 같은 방법으로 $\pi$가 $A$ 위에서 단사이므로 $|A| \le |\mathcal{S}|$이다.

**(2)의 증명.** (i): $\{x\}$는 $x$를 최대 원소로 갖는 사슬이므로 $h_P(x) \ge 1$이고, $h_P(x)$는 어떤 사슬의 원소의 개수이므로 $h_P(x) \le h(P)$이다. $w \prec x$인 $w \in P$가 있으면 $\{w, x\}$는 $x$를 최대 원소로 갖는 사슬이고 원소가 $2$개이므로 $h_P(x) \ge 2$이다. 거꾸로 $h_P(x) \ge 2$이면 $x$를 최대 원소로 갖는 사슬 가운데 $x$와 다른 원소 $w$를 갖는 것이 있고 $w \prec x$이다. 따라서 $h_P(x) = 1$인 것은 정확히 $w \prec x$인 $w$가 없을 때, 곧 $x$가 극소 원소일 때이다.

(ii): $K$를 $x$를 최대 원소로 갖고 $|K| = h_P(x)$인 사슬이라 하자. $K$의 모든 원소 $t$에서 $t \preceq x \prec y$이므로 $y$는 $K$의 엄격한 상계이다. [[chain-and-initial-segment|사슬과 시작 마디]]의 (10)의 (i)에 의해 $K \cup \{y\}$는 $y$를 최대 원소로 갖는 사슬이고 $y \notin K$이므로, [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 원소를 $h_P(x) + 1$개 갖는다. 따라서 $h_P(y) \ge h_P(x) + 1 > h_P(x)$이다.

(iii): $h = h(P)$라 하고 $C$를 원소가 $h$개인 사슬이라 하자. [[linear-extension|선형 확장]]의 (5)에 의해 $C = \{x_1, \dots, x_h\}$이고 $i < j$이면 $x_i \prec x_j$인 나열이 있다. $1 \le i \le h$라 하자. $\{x_1, \dots, x_i\}$는 $x_i$를 최대 원소로 갖는 사슬이므로 $h_P(x_i) \ge i$이다. $K$를 $x_i$를 최대 원소로 갖고 $|K| = h_P(x_i)$인 사슬이라 하고 $L = \{x_j : i < j \le h\}$라 하자. $t \in K$, $x_j \in L$이면 $t \preceq x_i \prec x_j$이므로 $K \cap L = \emptyset$이고 $K \cup L$은 사슬이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1에 의해 그 원소의 개수는 $h_P(x_i) + (h - i)$이고, 이것은 $h$ 이하이므로 $h_P(x_i) \le i$이다. 따라서 $h_P(x_i) = i$이다.

**(3)의 증명.** (2)의 (iii)에 의해 $A_i$는 모두 공집합이 아니고, (i)에 의해 모든 $x \in P$는 $i = h_P(x)$인 $A_i$에 속하며, $i \ne j$이면 $A_i \cap A_j = \emptyset$이다. 공집합이 아니고 서로소인 두 집합은 다르므로 $A_i$들은 서로 다른 $h(P)$개의 집합이고 그 전체는 $P$의 분할이다. $x, y \in A_i$이고 $x \prec y$이면 (2)의 (ii)에 의해 $i < i$가 되어 모순이므로 $A_i$는 반사슬이다. $\mathcal{S}$가 $P$의 반사슬 분할이면 원소가 $h(P)$개인 사슬에 (1)을 써서 $h(P) \le |\mathcal{S}|$이다.

**(4)의 증명.** 사슬과 시작 마디의 (1)의 (iv)에 의해 $(Q, \preceq)$의 사슬은 $(P, \preceq)$의 사슬이다. 따라서 $(Q, \preceq)$의 사슬의 원소는 $h(P)$개 이하이다.
:::

## 예시와 반례

:::example[$12$의 약수를 층으로 나누기]
$12$의 양의 약수에 "나눈다"로 순서를 주면 $1 \mid 2 \mid 4 \mid 12$가 원소 $4$개인 사슬입니다. 높이를 매기면 $1$은 $1$, $2$와 $3$은 $2$, $4$와 $6$은 $3$, $12$는 $4$입니다. 따라서 $h(P) = 4$이고 반사슬 분할은 $\{1\}$, $\{2, 3\}$, $\{4, 6\}$, $\{12\}$입니다. 높이는 소인수를 겹쳐 센 개수에 $1$을 더한 것과 같습니다. $4 = 2 \cdot 2$와 $6 = 2 \cdot 3$은 둘 다 소인수가 두 개입니다.
:::

:::example[부분집합을 원소의 개수로 나누기]
원소가 $3$개인 집합의 부분집합 여덟 개를 포함 관계로 보면, $A$의 높이는 $|A| + 1$입니다. $A$에서 원소를 하나씩 빼 내려가면 원소가 $|A| + 1$개인 사슬이 되고, 사슬에서 이웃한 두 집합은 원소의 개수가 다르므로 더 길 수 없기 때문입니다. 반사슬 분할은 원소의 개수가 같은 것끼리 모은 $1 + 3 + 3 + 1$개의 묶음입니다.
:::

:::counterexample[반사슬 분할은 하나가 아니다]
$\{a, b, c\}$에서 $a \prec b$이고 $c$는 $a$, $b$와 비교 가능하지 않다고 합시다. 높이는 $2$입니다. (3)이 주는 반사슬 분할은 $\{a, c\}$, $\{b\}$이지만 $\{a\}$, $\{b, c\}$도 원소가 $2$개인 반사슬 분할입니다. 정리는 가장 적은 개수를 말할 뿐이고, 그 개수를 갖는 분할이 하나뿐이라고는 말하지 않습니다.
:::

## 확인 질문

:::check[$h(P) = 1$인 부분순서집합은 어떤 것인가?]
공집합이 아닌 반사슬입니다. $P \ne \emptyset$이면 원소 하나짜리 사슬이 있으므로 $h(P) \ge 1$이고, $x \prec y$인 쌍이 있으면 $\{x, y\}$가 사슬이어서 $h(P) \ge 2$입니다. (3)으로 보아도 $P$ 자신이 반사슬 하나로 나누어집니다.
:::

:::check[$h_P(y) = h_P(x) + 1$이면 $x \prec y$인가?]
아닙니다. 위의 예에서 $3$의 높이는 $2$이고 $4$의 높이는 $3$이지만 $3 \nmid 4$입니다. 높이가 다르다는 것에서 알 수 있는 것은 높은 쪽이 낮은 쪽보다 작지 않다는 것뿐입니다.
:::
