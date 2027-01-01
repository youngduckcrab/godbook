---
title: 바로 위에서 덮는 관계와 하세 도형
title_en: The Covering Relation and Hasse Diagrams
aliases: [바로 위에서 덮는다, 덮는 관계, 하세 도형, 하세 다이어그램, 유한 부분순서집합, covering relation, cover, Hasse diagram, finite poset]
kind: definition
field: combinatorics
msc: ["06A06", "06A07"]
level: undergrad
summary: 부분순서집합에서 x보다 크고 y보다 작은 원소가 하나도 없이 x가 y보다 작으면 y가 x를 바로 위에서 덮는다고 한다. 유한집합에서는 모든 원소의 아래에 극소 원소가, 위에 극대 원소가 있고, 순서는 덮는 관계를 이어 가면 모두 나오므로 덮는 관계만 그린 하세 도형이 순서를 정한다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, strong-induction, mathematical-induction, prime-number, well-ordering-principle, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Basic Notation and Terminology, source/s_posets_intro.ptx:52–83; Additional Concepts for Posets, source/s_posets_additional-concepts.ptx:91–113; Partially Ordered Sets 장의 연습문제, source/s_posets_exercises.ptx:21–29"
    checked: original
    note: "서로 다른 x, y 에서 x < y 이고 x < z, z < y 인 점 z 가 없을 때 x 가 y 로 덮인다(covered)고 하고, 'y covers x'도 같은 뜻으로 쓴다고 각주에 적는다. 이 항목의 x ⋖ y 와 같다. 이어서 덮는 쌍을 변으로 하는 cover graph 와, y 가 x 를 덮으면 y 의 점을 더 높이 두고 변을 다른 원소의 점을 지나지 않는 선분으로 그린 Hasse diagram 을 정한다. 하세 도형의 약속은 이것과 같다. 이 책은 도형으로 부분순서집합을 정할 때가 많다고 적지만 그것이 되는 까닭, 곧 (2)와 (3)은 이 자리에서 증명하지 않는다. 확인 질문 '위아래를 지운 하세 도형, 곧 어느 두 원소가 선으로 이어지는지만 알아도 순서를 알 수 있는가?'는 이 책의 다음 절 Additional Concepts for Posets 가 드는 네 주장 가운데 둘과 같은 종류의 물음이다. 그 둘은 부분순서집합과 그 쌍대의 cover graph 가 같다는 것과, cover graph 가 같으면 높이와 너비가 같다는 것이고, 네 주장 가운데 어느 둘이 옳은지는 독자에게 묻는다. 같은 절은 삼각형을 품은 그래프는 cover graph 가 아니라고 적는데, 확인 질문 '$x \\lessdot y$이고 $y \\lessdot z$이면 $x \\lessdot z$인가?'와 같은 관찰이다. 연습문제 하나는 30 의 양의 약수의 하세 도형을 그리게 하며, 예시 '$12$의 약수의 하세 도형'과 같은 종류이다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.1 Basic definitions and examples, p. 62–63"
    checked: original
    note: "q > p 이고 q > r > p 인 r 이 없으면 q 가 p 를 덮는다(covers)고 정하고, 유한 부분순서집합의 원소마다 점을 찍고 q 가 p 를 덮을 때 변을 그린 것을 Hasse diagram 이라 한다. 이 항목의 정의와 같다. 유한집합의 부분집합 전체의 하세 도형이 n차원 정육면체의 1-골격이라고 적고 그림 4.1 에 원소가 3개인 집합의 경우를 그린다. 예시 '부분집합의 포함 관계'는 같은 순서를 다룬다. 같은 그림에 18 의 약수의 도형도 있는데, 예시 '$12$의 약수의 하세 도형'과 같은 모양이다. (1)–(5)의 성질은 이 자리에 진술되어 있지 않다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 경계 경우(공집합, 원소 하나)와 출처에 적히지 않은 단계를 보완했다."
updated: 2027-01-01
added: 2026-12-29
---

:::statement
집합, 함수, 전단사는 [[set]], [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이고, 유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이다. 부분순서집합 $(P, \preceq)$, 엄격한 부분 $\prec$, 제한한 순서, 거꾸로 된 순서는 [[partial-order|부분순서와 전순서]]의 것이고, 극소 원소, 극대 원소, 최소 원소, 최대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이며, 사슬은 [[chain-and-initial-segment|사슬과 시작 마디]], 순서동형사상은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 것이다.

**유한 부분순서집합.** $P$가 유한집합인 부분순서집합 $(P, \preceq)$를 **유한 부분순서집합**(finite partially ordered set)이라 한다. $P = \emptyset$이어도 된다.

**바로 위에서 덮는 관계.** $(P, \preceq)$가 부분순서집합이고 $x, y \in P$라 하자. $y$가 $x$를 **바로 위에서 덮는다**(covers)는 것은 정확히 $x \prec y$이고 $x \prec z$이면서 $z \prec y$인 $z \in P$가 없을 때이다. 이것을 $x \lessdot y$로 쓴다. 매칭이 꼭짓점을 덮는다는 말, 꼭짓점 덮개, 열린 덮개와는 다른 뜻이다.

**$\lessdot$로 이은 열.** $k \ge 0$이 정수일 때, $P$의 원소의 열 $x_0, x_1, \dots, x_k$가 $1 \le i \le k$인 모든 정수 $i$에서 $x_{i-1} \lessdot x_i$이면 이것을 $x_0$에서 $x_k$까지 **$\lessdot$로 이은 열**이라 하고 $k$를 그 **길이**라 한다. 길이가 $0$인 열은 원소 하나 $x_0$으로 되어 있다.

**하세 도형.** 유한 부분순서집합 $P$의 원소마다 평면의 점을 하나씩 찍되 $x \lessdot y$이면 $y$의 점을 $x$의 점보다 높은 곳에 두고, $x \lessdot y$인 $x$와 $y$의 점만 다른 원소의 점을 지나지 않는 선으로 이은 그림을 $P$의 **하세 도형**(Hasse diagram)이라 한다. 이것은 $\lessdot$를 눈으로 보려고 그리는 약속이고, 증명에는 그림을 쓰지 않고 $\lessdot$를 쓴다.

다음이 성립한다. 아래에서 $(P, \preceq)$는 부분순서집합이고, (2)와 (3)에서 $P$는 유한집합이다.

1. (유한 부분집합의 극소·극대 원소) $S$가 $P$의 부분집합이고 유한집합이라 하자.
   - (i) $s \in S$이면 $m \preceq s$인 $S$의 극소 원소 $m$과 $s \preceq M$인 $S$의 극대 원소 $M$이 있다. 따라서 $S \ne \emptyset$이면 $S$의 극소 원소와 극대 원소가 있다.
   - (ii) $S$의 극소 원소가 정확히 하나이면 그것은 $S$의 최소 원소이다. $S$의 극대 원소가 정확히 하나이면 그것은 $S$의 최대 원소이다.
2. ($\lessdot$로 이은 열과 순서) $P$가 유한집합이고 $x, y \in P$라 하자.
   - (i) $x \prec y$인 것은 정확히 $x$에서 $y$까지 $\lessdot$로 이은 길이 $1$ 이상인 열이 있을 때이다. $x \preceq y$인 것은 정확히 $x$에서 $y$까지 $\lessdot$로 이은 열이 있을 때이다.
   - (ii) $x \prec y$이면 $x \lessdot z$이고 $z \preceq y$인 $z \in P$와, $x \preceq w$이고 $w \lessdot y$인 $w \in P$가 있다.
3. ($\lessdot$가 순서를 정한다) $\preceq_1$과 $\preceq_2$가 유한집합 $P$ 위의 두 부분순서이고, 모든 $x, y \in P$에 대하여 $\preceq_1$에서 $x \lessdot y$인 것이 정확히 $\preceq_2$에서 $x \lessdot y$일 때이면, $\preceq_1$과 $\preceq_2$는 같다.
4. ($\lessdot$로 이은 열의 항) $x_0, x_1, \dots, x_k$가 $P$에서 $\lessdot$로 이은 열이면, $0 \le i < j \le k$인 정수 $i$, $j$에서 $x_i \prec x_j$이다. 따라서 $\{x_0, \dots, x_k\}$는 원소를 $k + 1$개 갖는 사슬이고, $P$가 유한집합이면 $k + 1 \le |P|$이다.
5. ($\lessdot$를 옮기기) $x, y \in P$라 하자.
   - (i) $f$가 $(P, \preceq)$에서 부분순서집합 $(Q, \preceq')$으로의 순서동형사상이면, $P$에서 $x \lessdot y$인 것은 정확히 $Q$에서 $f(x) \lessdot f(y)$일 때이다.
   - (ii) $P$에서 $x \lessdot y$인 것은 정확히 거꾸로 된 순서 $(P, \succeq)$에서 $y \lessdot x$일 때이다.
   - (iii) $R \subseteq P$이고 $x, y \in R$이라 하자. $P$에서 $x \lessdot y$이면 제한한 순서 $(R, \preceq)$에서도 $x \lessdot y$이다. $x \prec z$이고 $z \prec y$인 모든 $z \in P$가 $R$에 속하면 그 역도 성립한다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 3(아래로 유계인 정수의 집합의 최소 원소)을 쓴다.
:::

:::english
Sets, functions and bijections are as in the entries on them, and finite sets and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements. Partially ordered sets $(P, \preceq)$, the strict part $\prec$, restricted orders and reversed orders are as in the entry on partial orders; minimal, maximal, least and greatest elements are as in the entry on bounds in a partially ordered set; chains are as in the entry on chains and initial segments, and order isomorphisms as in the entry on order-preserving maps.

**Finite partially ordered set.** A partially ordered set $(P, \preceq)$ with $P$ finite is called a **finite partially ordered set**. $P = \emptyset$ is allowed.

**The covering relation.** Let $(P, \preceq)$ be a partially ordered set and $x, y \in P$. We say that $y$ **covers** $x$ exactly when $x \prec y$ and there is no $z \in P$ with $x \prec z$ and $z \prec y$. This is written $x \lessdot y$. It is a different notion from a matching covering a vertex, from vertex covers and from open covers.

**Sequences linked by $\lessdot$.** Let $k \ge 0$ be an integer. If a sequence $x_0, x_1, \dots, x_k$ of elements of $P$ satisfies $x_{i-1} \lessdot x_i$ for every integer $i$ with $1 \le i \le k$, it is called a **sequence linked by $\lessdot$** from $x_0$ to $x_k$, and $k$ is its **length**. A sequence of length $0$ consists of a single element $x_0$.

**Hasse diagram.** Draw a point of the plane for each element of a finite partially ordered set $P$, placing the point of $y$ higher than that of $x$ whenever $x \lessdot y$, and join only the points of those $x$ and $y$ with $x \lessdot y$, by lines not passing through the points of other elements; the picture is called a **Hasse diagram** of $P$. It is a drawing convention for seeing $\lessdot$, and proofs use $\lessdot$, not the picture.

The following hold. Below, $(P, \preceq)$ is a partially ordered set, and in (2) and (3) $P$ is finite.

1. (Minimal and maximal elements of a finite subset) Let $S$ be a subset of $P$ which is a finite set.
   - (i) If $s \in S$, there are a minimal element $m$ of $S$ with $m \preceq s$ and a maximal element $M$ of $S$ with $s \preceq M$. Hence if $S \ne \emptyset$, then $S$ has a minimal element and a maximal element.
   - (ii) If $S$ has exactly one minimal element, it is the least element of $S$. If $S$ has exactly one maximal element, it is the greatest element of $S$.
2. (Sequences linked by $\lessdot$ and the order) Let $P$ be finite and $x, y \in P$.
   - (i) $x \prec y$ exactly when there is a sequence linked by $\lessdot$ from $x$ to $y$ of length at least $1$. $x \preceq y$ exactly when there is a sequence linked by $\lessdot$ from $x$ to $y$.
   - (ii) If $x \prec y$, there are $z \in P$ with $x \lessdot z$ and $z \preceq y$, and $w \in P$ with $x \preceq w$ and $w \lessdot y$.
3. ($\lessdot$ determines the order) If $\preceq_1$ and $\preceq_2$ are two partial orders on a finite set $P$ such that for all $x, y \in P$ we have $x \lessdot y$ for $\preceq_1$ exactly when $x \lessdot y$ for $\preceq_2$, then $\preceq_1$ and $\preceq_2$ are equal.
4. (The terms of a sequence linked by $\lessdot$) If $x_0, x_1, \dots, x_k$ is a sequence linked by $\lessdot$ in $P$, then $x_i \prec x_j$ for all integers $i$, $j$ with $0 \le i < j \le k$. Hence $\{x_0, \dots, x_k\}$ is a chain with $k + 1$ elements, and if $P$ is finite then $k + 1 \le |P|$.
5. (Transporting $\lessdot$) Let $x, y \in P$.
   - (i) If $f$ is an order isomorphism from $(P, \preceq)$ to a partially ordered set $(Q, \preceq')$, then $x \lessdot y$ in $P$ exactly when $f(x) \lessdot f(y)$ in $Q$.
   - (ii) $x \lessdot y$ in $P$ exactly when $y \lessdot x$ in the reversed order $(P, \succeq)$.
   - (iii) Let $R \subseteq P$ and $x, y \in R$. If $x \lessdot y$ in $P$, then $x \lessdot y$ in the restricted order $(R, \preceq)$. If every $z \in P$ with $x \prec z$ and $z \prec y$ belongs to $R$, the converse holds as well.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7), (L1)–(L3) and statement 3 (least elements of sets of integers bounded below) of the entry on the well-ordering principle.
:::

## 직관

부분순서를 있는 그대로 적으면 비교되는 쌍이 너무 많습니다. $x \prec z$이고 $z \prec y$이면 $x \prec y$는 추이성에서 저절로 따라오므로 따로 적지 않아도 됩니다. 이렇게 저절로 따라오는 쌍을 모두 지우고 남는 것이 "사이에 아무것도 없는" 쌍, 곧 $x \lessdot y$입니다. 계단에 비유하면 $x \prec y$는 "$y$가 더 높다"이고 $x \lessdot y$는 "$y$가 바로 다음 단이다"입니다.

유한집합에서는 지운 쌍을 언제나 되찾을 수 있습니다((2)). $x$와 $y$ 사이에 원소가 있으면 하나를 끼워 넣고, 그 사이에 또 있으면 다시 끼워 넣습니다. 원소가 유한하므로 이 일은 끝나고, 끝났을 때 이웃한 두 원소는 모두 $\lessdot$ 관계입니다. 그래서 하세 도형에서 선을 따라 위로만 올라가 $x$에서 $y$에 닿을 수 있다는 것이 $x \preceq y$와 같은 말입니다. 무한집합에서는 끼워 넣기가 끝나지 않을 수 있습니다(반례 '실수의 순서에는 바로 다음이 없다').

극소 원소의 존재((1))도 유한성에서 나옵니다. 어떤 원소보다 작은 것이 있으면 그리로 내려가기를 되풀이하는데, 내려갈 때마다 아래에 남은 원소의 개수가 줄어듭니다.

:::figure{name="covering-relation-and-hasse-diagram" alt="12의 약수의 하세 도형. 맨 아래에 1, 그 위에 2와 3, 그 위에 4와 6, 맨 위에 12가 있고 일곱 쌍이 선으로 이어져 있다."}
$n$의 양의 약수에 "나눈다"로 순서를 준 부분순서집합의 하세 도형입니다. 한 약수에서 선을 따라 위로만 올라가 닿을 수 있는 수는 정확히 그 약수의 배수입니다. $n = 12$와 $n = 30$의 그림을 아래 두 예시와 견주어 보십시오. $n = 30$의 그림은 원소가 셋인 집합의 부분집합의 하세 도형과 같은 모양입니다.
:::

## 증명

:::idea
"아래로 계속 내려간다"를 원소의 개수의 최솟값으로 바꾼다. $s$의 아래쪽 원소 가운데 자기보다 작은 원소의 개수가 가장 적은 것을 잡으면 그것이 극소이다. $\lessdot$로 이은 열은 $x$와 $y$ 사이에 있는 원소의 개수에 대한 강한 귀납법으로 만든다.
:::

:::hint
$x \prec y$이면 사이의 원소의 집합 $Z(x, y) = \{z \in P : x \prec z \text{이고 } z \prec y\}$를 생각한다. $z \in Z(x, y)$를 하나 잡으면 $Z(x, z)$와 $Z(z, y)$는 $Z(x, y)$보다 원소가 적은가?
:::

:::proof
**(1)의 증명.** (i): $s \in S$라 하고 $T = \{x \in S : x \preceq s\}$라 하자. $s \in T$이고 $T$는 $S$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다. $x \in T$마다 $T_{\prec x} = \{t \in T : t \prec x\}$도 유한집합이고 $|T_{\prec x}| \ge 0$이다. 정수 $|T_{\prec x}|$($x \in T$) 전체의 집합은 공집합이 아니고 $0$이 그 하계이므로 [[well-ordering-principle|정렬 원리]]의 3에 의해 최소 원소를 갖는다. $|T_{\prec m}|$이 그 최소 원소인 $m \in T$를 하나 잡자. $m \in S$이고 $m \preceq s$이다.

$m$이 $S$의 극소 원소가 아니라고 하자. 그러면 $y \prec m$인 $y \in S$가 있다. $m \preceq s$이므로 [[partial-order|부분순서와 전순서]]의 (1)의 (iv)에 의해 $y \prec s$이고 $y \in T$이다. $t \in T_{\prec y}$이면 $t \prec y$이고 $y \prec m$이므로 $t \prec m$이다. 따라서 $T_{\prec y} \subseteq T_{\prec m}$이다. $y \in T_{\prec m}$이지만 $y \prec y$는 성립하지 않으므로 $y \notin T_{\prec y}$이고, 두 집합은 같지 않다. 유한집합의 부분집합의 2에 의해 $|T_{\prec y}| < |T_{\prec m}|$이고, 이것은 $m$을 잡은 방법에 어긋난다. 그러므로 $m$은 $S$의 극소 원소이다.

[[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (1)에 의해 $(P, \preceq)$에서의 극대 원소는 거꾸로 된 순서 $(P, \succeq)$에서의 극소 원소이다. 따라서 방금 보인 것을 $(P, \succeq)$에 쓰면 $s \preceq M$인 극대 원소 $M$을 얻는다. $S \ne \emptyset$이면 $S$의 원소 $s$ 하나에 이것을 쓰면 된다.

(ii): $S$의 극소 원소가 $m$ 하나뿐이라 하자. $s \in S$이면 (i)에 의해 $m' \preceq s$인 극소 원소 $m'$이 있고 $m' = m$이므로 $m \preceq s$이다. 따라서 $m$은 $S$의 최소 원소이다. 극대 원소에 대해서는 거꾸로 된 순서에 같은 것을 쓴다.

**(4)의 증명.** $0 \le i \le k$인 $i$를 고정하고 $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $i < j \le k$이면 $x_i \prec x_j$임을 보인다. $j = i + 1$이면 $x_i \lessdot x_{i+1}$이므로 $x_i \prec x_{i+1}$이다. $x_i \prec x_j$이고 $j + 1 \le k$이면 $x_j \prec x_{j+1}$이므로 부분순서와 전순서의 (1)의 (ii)에 의해 $x_i \prec x_{j+1}$이다.

따라서 $x_0, \dots, x_k$는 서로 다르고 어느 둘도 비교 가능하다. $i \in \{1, \dots, k + 1\}$에 $x_{i-1}$을 대응시키는 함수는 $\{1, \dots, k + 1\}$에서 $\{x_0, \dots, x_k\}$로의 전단사이므로 $\{x_0, \dots, x_k\}$는 원소를 $k + 1$개 갖는 사슬이다. $P$가 유한집합이면 유한집합의 부분집합의 1에 의해 $k + 1 \le |P|$이다.

**(2)의 증명.** $x, y \in P$에 대하여 $Z(x, y) = \{z \in P : x \prec z \text{이고 } z \prec y\}$로 쓰자. $P$가 유한집합이므로 $Z(x, y)$도 유한집합이다. 정의에 의해 $x \lessdot y$인 것은 정확히 $x \prec y$이고 $Z(x, y) = \emptyset$일 때이다.

(i): 정수 $n \ge 0$에 대하여 명제 $S_n$을 "$x \prec y$이고 $|Z(x, y)| = n$인 모든 $x, y \in P$에서, $x$에서 $y$까지 $\lessdot$로 이은 길이 $1$ 이상인 열이 있다"라 하고 [[strong-induction|강한 귀납법]]을 쓴다. $n = 0$이면 $Z(x, y) = \emptyset$이므로 $x \lessdot y$이고, $x, y$가 길이 $1$인 그런 열이다. $n \ge 0$이고 $S_0, \dots, S_n$이 모두 참이라 하고, $x \prec y$이고 $|Z(x, y)| = n + 1$이라 하자. $Z(x, y) \ne \emptyset$이므로 원소 $z$를 하나 잡는다. $t \in Z(x, z)$이면 $x \prec t$이고 $t \prec z \prec y$이므로 $t \in Z(x, y)$이고, $z \prec z$는 성립하지 않으므로 $z \notin Z(x, z)$이다. 따라서 $Z(x, z)$는 $z \in Z(x, y)$를 갖지 않는 $Z(x, y)$의 부분집합이고, 유한집합의 부분집합의 2에 의해 $|Z(x, z)| < n + 1$, 곧 $|Z(x, z)| \le n$이다. 마찬가지로 $|Z(z, y)| \le n$이다. $x \prec z$이고 $z \prec y$이므로 귀납 가정에 의해 $x$에서 $z$까지의 열과 $z$에서 $y$까지의 열이 있고, 이 둘을 $z$에서 이으면 $x$에서 $y$까지 $\lessdot$로 이은 길이 $1$ 이상인 열이다. 이로써 $S_{n+1}$이 참이다.

거꾸로 $x = x_0, x_1, \dots, x_k = y$가 $\lessdot$로 이은 열이고 $k \ge 1$이면 (4)에 의해 $x \prec y$이다. $k = 0$이면 $x = y$이다. 이것과 부분순서와 전순서의 (1)의 (i)에서 $\preceq$에 관한 문장이 나온다. $x = y$이면 길이 $0$인 열이 있기 때문이다.

(ii): $x \prec y$이면 (i)에 의해 $x = x_0, x_1, \dots, x_k = y$($k \ge 1$)가 있다. $z = x_1$로 두면 $x \lessdot z$이고, $x_1, \dots, x_k$가 $z$에서 $y$까지 $\lessdot$로 이은 열이므로 $z \preceq y$이다. $w = x_{k-1}$로 두면 $w \lessdot y$이고, $x_0, \dots, x_{k-1}$이 $x$에서 $w$까지 $\lessdot$로 이은 열이므로 $x \preceq w$이다.

**(3)의 증명.** (2)의 (i)에 의해 $x \preceq_1 y$인 것은 정확히 $\preceq_1$의 $\lessdot$로 이은 $x$에서 $y$까지의 열이 있을 때이다. 가정에 의해 그런 열은 $\preceq_2$의 $\lessdot$로 이은 열과 같으므로, 이것은 정확히 $x \preceq_2 y$일 때이다.

**(5)의 증명.** (i): [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (2)에 의해 모든 $u, v \in P$에서 $u \prec v$인 것은 정확히 $f(u) \prec' f(v)$일 때이다. 따라서 $x \prec y$인 것은 정확히 $f(x) \prec' f(y)$일 때이고, $x \prec z$이고 $z \prec y$인 $z \in P$가 있으면 $f(z)$는 $f(x) \prec' f(z)$이고 $f(z) \prec' f(y)$를 만족한다. 거꾸로 $f(x) \prec' q$이고 $q \prec' f(y)$인 $q \in Q$가 있으면 $f$가 전사이므로 $q = f(z)$인 $z \in P$가 있고, $x \prec z$이고 $z \prec y$이다.

(ii): $(P, \succeq)$의 엄격한 부분은 $\succ$이다. $x \prec y$는 $y \succ x$와 같은 말이고, "$x \prec z$이고 $z \prec y$"는 "$y \succ z$이고 $z \succ x$"와 같은 말이다.

(iii): 부분순서와 전순서의 (4)에 의해 $R$의 원소 사이에서 두 순서의 $\prec$는 같다. $x \prec z$이고 $z \prec y$인 $z$가 $P$에 없으면 $R$에도 없다. 그런 $z \in P$가 모두 $R$에 속한다면, $R$에 없을 때 $P$에도 없다.
:::

## 예시와 반례

:::example[$12$의 약수의 하세 도형]
$12$의 양의 약수의 집합 $D = \{1, 2, 3, 4, 6, 12\}$에 "$d$가 $e$를 나눈다"로 순서를 줍니다. $1$과 $4$ 사이에는 $2$가 있으므로 $1 \lessdot 4$가 아니고, $2$와 $6$ 사이에는 약수가 없으므로 $2 \lessdot 6$입니다. 모두 따져 보면 $\lessdot$인 쌍은
$$
\begin{aligned}
&1 \lessdot 2, \quad 1 \lessdot 3, \quad 2 \lessdot 4, \\
&2 \lessdot 6, \quad 3 \lessdot 6, \quad 4 \lessdot 12, \\
&6 \lessdot 12
\end{aligned}
$$
의 일곱 개입니다. 하세 도형은 맨 아래에 $1$, 그 위에 $2$와 $3$, 그 위에 $4$와 $6$, 맨 위에 $12$를 놓고 이 일곱 쌍만 이은 그림입니다. $2 \mid 12$는 그림에 선으로 나오지 않지만 $2 \lessdot 4 \lessdot 12$를 따라 올라가서 알 수 있습니다.
:::

:::example[부분집합의 포함 관계]
$X = \{1, 2, 3\}$의 부분집합 여덟 개에 포함 관계로 순서를 줍니다. $A \lessdot B$인 것은 정확히 $A \subseteq B$이고 $B$가 $A$보다 원소를 하나 더 가질 때입니다. $B - A$의 원소가 둘 이상이면 그 하나를 $A$에 넣은 집합이 사이에 있기 때문입니다. 그런 쌍은 $A$마다 넣을 원소를 고르면 되므로 $3 + 3 \cdot 2 + 3 \cdot 1 = 12$개이고, 하세 도형은 정육면체의 꼭짓점 $8$개와 모서리 $12$개를 비스듬히 본 모양으로 그릴 수 있습니다.
:::

:::counterexample[실수의 순서에는 바로 다음이 없다]
$(\mathbb{R}, \le)$에서 $x < y$이면 $z = \tfrac{1}{2}(x + y)$가 $x < z$이고 $z < y$를 만족합니다. 따라서 $x \lessdot y$인 쌍이 하나도 없고, (2)의 (i)은 거짓이 됩니다. (3)도 거짓입니다. $\le$와 거꾸로 된 순서 $\ge$는 서로 다른 순서이지만 $\lessdot$인 쌍이 없다는 점에서 같기 때문입니다. $P$가 유한집합이라는 가정은 (2)와 (3)에서 뺄 수 없습니다.
:::

:::counterexample[부분집합으로 좁히면 새로 덮을 수 있다]
$P = \{1, 2, 3\}$에 수의 크기로 순서를 주고 $R = \{1, 3\}$이라 하면, $R$에서는 $1 \lessdot 3$이지만 $P$에서는 $2$가 사이에 있어 $1 \lessdot 3$이 아닙니다. (5)의 (iii)의 역에 붙은 조건이 깨진 경우입니다.
:::

## 확인 질문

:::check[$x \lessdot y$이고 $y \lessdot z$이면 $x \lessdot z$인가?]
언제나 아닙니다. $x \prec y$이고 $y \prec z$이므로 $y$가 $x$와 $z$ 사이에 있습니다. $\lessdot$는 추이적이 아니고, 추이성으로 따라오는 쌍을 모두 뺀 관계입니다.
:::

:::check[위아래를 지운 하세 도형, 곧 어느 두 원소가 선으로 이어지는지만 알아도 순서를 알 수 있는가?]
알 수 없습니다. $\{a, b, c\}$에서 $a \lessdot b \lessdot c$인 순서와, $a \lessdot b$이고 $c \lessdot b$이며 $a$와 $c$는 비교 가능하지 않은 순서는 둘 다 $a$와 $b$, $b$와 $c$가 이어집니다. (3)이 요구하는 것은 $x \lessdot y$인 순서쌍 $(x, y)$이고, 그림에서는 높이가 그 방향을 알려 줍니다.
:::
