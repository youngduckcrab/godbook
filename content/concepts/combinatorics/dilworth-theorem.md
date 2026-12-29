---
title: 너비와 딜워스의 정리
title_en: Width and Dilworth's Theorem
aliases: [딜워스의 정리, 딜워스 정리, 부분순서집합의 너비, 최소 사슬 분할, Dilworth's theorem, width of a poset, chain covering theorem]
kind: theorem
field: combinatorics
msc: ["06A07", "05D05"]
level: undergrad
summary: 유한 부분순서집합의 반사슬의 원소의 개수 가운데 가장 큰 것을 너비라 한다. 사슬로 나누려면 너비만큼은 필요하고, 정확히 너비만큼의 사슬로 나눌 수 있다. 증명은 가장 큰 반사슬의 위쪽과 아래쪽을 따로 사슬로 나누어 반사슬의 원소마다 이어 붙이는 귀납법이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, image-of-finite-set, strong-induction, prime-number, well-ordering-principle, even-and-odd, partition, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, lym-inequality, covering-relation-and-hasse-diagram, mirsky-theorem]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Dilworth's Chain Covering Theorem and its Dual, source/s_posets_dilworth.ptx:9–19, 122–186; 너비의 정의: Basic Notation and Terminology, source/s_posets_intro.ptx:219–226; Partially Ordered Sets 장의 연습문제, source/s_posets_exercises.ptx:164–182"
    checked: original
    note: "Theorem 'Dilworth's Theorem' 은 너비가 w 인 부분순서집합이 w 개의 사슬로 나누어지고 더 적은 사슬로는 나눌 수 없다고 진술한다. (2)와 같다. 증명은 점의 개수에 대한 귀납법으로, 극대 점 x 와 그 아래의 극소 점 y 로 된 사슬 C 를 떼어 내어 너비가 줄면 끝내고, 줄지 않으면 남은 것에서 원소가 w 개인 반사슬 A 를 잡아 A 의 위쪽과 아래쪽을 각각 w 개의 사슬로 나누어 A 의 점에서 잇는다. 이 항목의 증명은 이것을 따른다. 출처의 귀납법은 점이 하나인 경우에서 시작하고 너비가 1 인 경우를 따로 떼지만, 이 항목은 공집합에서 시작하고 그 경우를 떼지 않는다. 반사슬의 점이 위쪽 사슬의 최소 원소이고 아래쪽 사슬의 최대 원소라는 것과, 이은 사슬이 서로소라는 것은 출처에 적혀 있지 않아 이 항목에서 보충했다. 연습문제 하나는 작은 부분순서집합에서 너비 w, 원소가 w 개인 반사슬, 원소가 w 개인 사슬 분할을 함께 찾게 하며, 예시 '$12$의 약수를 두 줄로 세우기'와 같은 방법이다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.2 Lattices, p. 65"
    checked: original
    note: "Theorem 4.2.5 앞의 문장이 가장 큰 반사슬의 크기를 width 라 하고, 그것이 부분순서집합을 서로소인 w 개의 사슬의 합집합으로 쓸 수 있는 가장 작은 정수 w 와 같다는 딜워스의 정리를 증명 없이 인용한다. (2)와 같은 내용이다."
  - ref: afp-posets-and-matroids
    loc: "Dilworth.thy:1499, 1705"
    checked: original
    note: "정리 Dilworth 는 유한 부분순서집합에서 가장 큰 반사슬의 크기와 같은 개수의 사슬로 덮는 가장 작은 덮개가 있다고, 정리 Dilworth_Decomposition 은 서로소인 사슬로 나누는 것에 대하여 같은 것을 진술한다. (2)는 뒤의 것과 같다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.7 Sperner's Theorem, Theorem 1.7.6 의 증명, p.36–37"
    checked: original
    note: "부분집합 전체를 사슬로 나누면 반사슬의 크기가 사슬의 개수 이하라는 논법을 쓴다. 원소가 3개인 집합에 대해 적은 사슬 셋은 예시 '원소가 셋인 집합의 부분집합'의 사슬 분할과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 경계 경우(공집합, 원소 하나)와 출처에 적히지 않은 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이다. 부분순서집합은 [[partial-order|부분순서와 전순서]], 사슬은 [[chain-and-initial-segment|사슬과 시작 마디]], 반사슬은 [[lym-inequality|반사슬과 LYM 부등식]], 유한 부분순서집합은 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]], 사슬 분할은 [[mirsky-theorem|높이와 미르스키의 정리]]의 것이다.

**너비.** $(P, \preceq)$가 유한 부분순서집합이라 하자. $P$의 반사슬의 원소의 개수 가운데 가장 큰 것을 $P$의 **너비**(width)라 하고 $w(P)$로 쓴다. $\emptyset$이 반사슬이고 모든 반사슬의 원소는 $|P|$개 이하이므로 $w(P)$는 정해지고 $0 \le w(P) \le |P|$이다. $w(\emptyset) = 0$이고, $P \ne \emptyset$이면 원소가 하나인 부분집합이 반사슬이므로 $w(P) \ge 1$이다.

다음이 성립한다. 아래에서 $(P, \preceq)$는 유한 부분순서집합이다.

1. (부분집합의 너비) $Q \subseteq P$이면 제한한 순서 $(Q, \preceq)$에서 $w(Q) \le w(P)$이다.
2. (딜워스의 정리) 원소가 $w(P)$개인 $P$의 사슬 분할이 있다. $P$의 모든 사슬 분할은 원소를 $w(P)$개 이상 갖는다.
3. (크기가 같으면 둘 다 가장 좋다) $\mathcal{S}$가 $P$의 사슬 분할이고 $A$가 $P$의 반사슬이며 $|\mathcal{S}| = |A|$이면 $|A| = w(P)$이고, $\mathcal{S}$의 원소마다 $A$의 원소를 정확히 하나 갖는다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 4(위로 유계인 정수의 집합의 최대 원소)를, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Finite sets and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements. Partially ordered sets are as in the entry on partial orders, chains as in the entry on chains and initial segments, antichains as in the entry on antichains and the LYM inequality, finite partially ordered sets as in the entry on the covering relation, and chain partitions as in the entry on height and Mirsky's theorem.

**Width.** Let $(P, \preceq)$ be a finite partially ordered set. The largest number of elements of an antichain of $P$ is called the **width** of $P$ and written $w(P)$. Since $\emptyset$ is an antichain and every antichain has at most $|P|$ elements, $w(P)$ is well defined and $0 \le w(P) \le |P|$. We have $w(\emptyset) = 0$, and if $P \ne \emptyset$ then $w(P) \ge 1$, since a subset with one element is an antichain.

The following hold. Below, $(P, \preceq)$ is a finite partially ordered set.

1. (The width of a subset) If $Q \subseteq P$, then $w(Q) \le w(P)$ for the restricted order $(Q, \preceq)$.
2. (Dilworth's theorem) There is a chain partition of $P$ with $w(P)$ members. Every chain partition of $P$ has at least $w(P)$ members.
3. (Equal sizes make both optimal) If $\mathcal{S}$ is a chain partition of $P$, $A$ an antichain of $P$, and $|\mathcal{S}| = |A|$, then $|A| = w(P)$ and each member of $\mathcal{S}$ contains exactly one element of $A$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7), (L1)–(L3) and statement 4 (greatest elements of sets of integers bounded above) of the entry on the well-ordering principle, and the fact accepted in the entry on even and odd numbers that sums and differences of integers are integers.
:::

## 직관

부분순서집합을 몇 줄로 세울 수 있는지를 묻습니다. 한 줄에 선 원소끼리는 모두 비교되어야 합니다. 서로 비교되지 않는 원소가 $w$개 있으면 그것들은 모두 다른 줄에 서야 하므로 줄은 $w$개 이상 필요합니다. 딜워스의 정리는 이 뻔한 장애물이 유일한 장애물이라고 말합니다.

미르스키의 정리에서 사슬과 반사슬의 역할을 바꾼 진술이지만 증명은 더 어렵습니다. 층으로 나눌 때는 원소마다 층의 번호를 바로 적을 수 있었습니다. 줄로 나눌 때는 어느 줄에 설지를 그 원소만 보고 정할 수 없습니다. 눈앞에서 가장 긴 줄을 하나씩 떼어 내는 방법도 실패할 수 있습니다(반례 '가장 긴 사슬부터 떼면 더 많이 든다').

증명의 핵심은 가장 큰 반사슬 $A$를 허리로 삼는 것입니다. 모든 원소는 $A$의 어떤 원소의 위나 아래에 있습니다. 그렇지 않은 원소가 있으면 $A$에 넣어 더 큰 반사슬을 만들 수 있기 때문입니다. 위쪽과 아래쪽을 각각 $w$줄로 세우면 줄마다 $A$의 원소가 하나씩 들어 있고, 위쪽 줄에서는 그것이 맨 아래에, 아래쪽 줄에서는 맨 위에 있습니다. 그래서 허리에서 두 줄을 이을 수 있습니다. 위쪽이나 아래쪽이 전체와 같으면 귀납법이 나아가지 않으므로, 먼저 극대 원소와 극소 원소로 된 작은 사슬을 떼어 내어 그런 일을 막습니다.

## 증명

:::idea
원소의 개수에 대한 강한 귀납법을 쓴다. 극대 원소 $x$와 그 아래의 극소 원소 $y$를 떼어 낸다. 남은 것의 너비가 줄면 떼어 낸 사슬을 보태어 끝난다. 줄지 않으면 남은 것 안에 원소가 $w(P)$개인 반사슬 $A$가 있고, $A$의 위쪽에는 $y$가 없고 아래쪽에는 $x$가 없으므로 둘 다 $P$보다 작다. 각각을 귀납 가정으로 나누어 $A$의 원소에서 잇는다.
:::

:::hint
$U = \{p \in P : a \preceq p \text{인 } a \in A \text{가 있다}\}$를 사슬 $w(P)$개로 나누었다고 하자. $a \in A$를 품은 사슬에 $a$보다 작은 원소 $p$가 있을 수 있는가? $p$도 $U$의 원소라는 것을 쓴다.
:::

:::proof
**(1)의 증명.** [[partial-order|부분순서와 전순서]]의 (4)에 의해 $Q$의 두 원소가 제한한 순서에서 비교 가능한 것은 정확히 $P$에서 비교 가능할 때이다. 따라서 $(Q, \preceq)$의 반사슬은 $(P, \preceq)$의 반사슬이고 그 원소는 $w(P)$개 이하이다. 같은 까닭으로 $Q$의 부분집합이 $(Q, \preceq)$의 사슬인 것과 $(P, \preceq)$의 사슬인 것은 같다. 아래에서는 어느 순서에 대한 것인지 다시 적지 않는다.

**(2)의 증명.** 둘째 문장은 원소가 $w(P)$개인 반사슬에 [[mirsky-theorem|높이와 미르스키의 정리]]의 (1)을 쓴 것이다. 첫째 문장을 $|P|$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $|P| = 0$이면 $P = \emptyset$이고 $w(P) = 0$이며, $\emptyset$이 원소가 $0$개인 사슬 분할이다. $|P| \ge 1$이고 원소가 $|P|$개보다 적은 모든 유한 부분순서집합에서 첫째 문장이 성립한다고 하자. $w = w(P)$로 쓴다.

(ㄱ) $P \ne \emptyset$이므로 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (1)의 (i)에 의해 $P$의 극대 원소 $x$가 있고, $y \preceq x$인 $P$의 극소 원소 $y$가 있다. $C = \{x, y\}$라 하자. $x = y$일 수도 있다. $C$는 공집합이 아닌 사슬이다. $Q = P - C$라 하면 $|Q| < |P|$이고, (1)에 의해 $w(Q) \le w$이다.

(ㄴ) $w(Q) \le w - 1$인 경우. 귀납 가정에 의해 $Q$에는 원소가 $w(Q)$개인 사슬 분할 $\mathcal{Q}$가 있다. $C$는 공집합이 아니고 $Q$의 원소를 갖지 않으므로 $C \notin \mathcal{Q}$이고, $\mathcal{Q} \cup \{C\}$는 원소가 $w(Q) + 1$개인 $P$의 사슬 분할이다. $w(Q) + 1 \le w$이고, 둘째 문장에 의해 $w(Q) + 1 \ge w$이므로 이 분할의 원소는 $w$개이다.

(ㄷ) $w(Q) = w$인 경우. 원소가 $w$개인 반사슬 $A \subseteq Q$가 있다. 다음과 같이 둔다.
$$
\begin{aligned}
U &= \{p \in P : a \preceq p \text{인 } a \in A \text{가 있다}\}, \\
D &= \{p \in P : p \preceq a \text{인 } a \in A \text{가 있다}\}
\end{aligned}
$$
$A \subseteq U$이고 $A \subseteq D$이다.

$U \cup D = P$이다. $p \in P$가 $U$에도 $D$에도 속하지 않는다면 $p \notin A$이고 $p$는 $A$의 어느 원소와도 비교 가능하지 않으므로 $A \cup \{p\}$는 원소가 $w + 1$개인 반사슬이 되어 $w = w(P)$에 어긋난다.

$U \cap D = A$이다. $p \in U \cap D$이면 $a \preceq p$이고 $p \preceq a'$인 $a, a' \in A$가 있다. $a \preceq a'$이고 $A$가 반사슬이므로 $a = a'$이고, $a \preceq p \preceq a$이므로 $p = a \in A$이다.

$x \notin D$이다. $x \preceq a$인 $a \in A$가 있으면 $x$가 극대 원소이므로 $x = a \in A \subseteq Q$가 되어 $x \in C$에 어긋난다. 마찬가지로 $a \preceq y$인 $a \in A$가 있으면 $y$가 극소 원소이므로 $y = a \in Q$가 되어 모순이므로 $y \notin U$이다. 따라서 $U \ne P$, $D \ne P$이고 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $|U| < |P|$, $|D| < |P|$이다. $A$가 $U$와 $D$ 안의 반사슬이므로 (1)에 의해 $w(U) = w(D) = w$이다.

(ㄹ) 귀납 가정에 의해 $U$에는 원소가 $w$개인 사슬 분할 $\mathcal{U}$가, $D$에는 원소가 $w$개인 사슬 분할 $\mathcal{D}$가 있다. $a \in A$에 $a$를 원소로 갖는 $\mathcal{U}$의 원소를 대응시키는 함수 $A \to \mathcal{U}$는, 높이와 미르스키의 정리의 (1)에 의해 사슬 하나가 $A$의 원소를 많아야 하나 가지므로 단사이다. $|A| = |\mathcal{U}| = w$이므로 [[image-of-finite-set|유한집합의 상]]의 2와 유한집합의 부분집합의 2에 의해 이 함수는 전사이기도 하다. $a$를 원소로 갖는 $\mathcal{U}$의 원소를 $U_a$로 쓰면 $\mathcal{U} = \{U_a : a \in A\}$이고 $U_a \cap A = \{a\}$이다. $\mathcal{D}$에 대해서도 같은 방법으로 $D_a$를 정하면 $\mathcal{D} = \{D_a : a \in A\}$이고 $D_a \cap A = \{a\}$이다.

$a$는 $U_a$의 최소 원소이다. $p \in U_a$라 하자. $U_a$가 사슬이므로 $a \preceq p$이거나 $p \prec a$이다. $p \prec a$라면, $p \in U$이므로 $a' \preceq p$인 $a' \in A$가 있고 $a' \prec a$가 되어 $A$가 반사슬이라는 것에 어긋난다. 따라서 $a \preceq p$이다. 마찬가지로 $p \in D_a$이고 $a \prec p$라면 $p \preceq a'$인 $a' \in A$가 있어 $a \prec a'$이 되므로 모순이고, $a$는 $D_a$의 최대 원소이다.

$a \in A$마다 $E_a = D_a \cup U_a$라 하자. $p \in D_a$, $q \in U_a$이면 $p \preceq a \preceq q$이고, $D_a$와 $U_a$는 각각 사슬이므로 $E_a$는 사슬이다. $a \in E_a$이므로 공집합이 아니다. $U \cup D = P$이므로 $P$의 모든 원소는 어떤 $E_a$에 속한다. $a, b \in A$이고 $a \ne b$이며 $p \in E_a \cap E_b$라 하자. $U_a \cap U_b = \emptyset$이고 $D_a \cap D_b = \emptyset$이므로 $p \in U_a \cap D_b$이거나 $p \in D_a \cap U_b$이다. 앞의 경우 $p \in U \cap D = A$이므로 $p \in U_a \cap A = \{a\}$이고 $p \in D_b \cap A = \{b\}$가 되어 $a \ne b$에 어긋난다. 뒤의 경우도 같다. 따라서 $E_a$($a \in A$)들은 서로소이고 공집합이 아니므로 서로 다른 $w$개의 사슬이며, 그 전체는 $P$의 사슬 분할이다.

**(3)의 증명.** (2)와 너비의 정의에 의해 $w(P) \le |\mathcal{S}| = |A| \le w(P)$이므로 $|A| = w(P)$이다. $a \in A$에 $a$를 원소로 갖는 $\mathcal{S}$의 원소를 대응시키는 함수 $A \to \mathcal{S}$는 높이와 미르스키의 정리의 (1)에 의해 단사이고, $|A| = |\mathcal{S}|$이므로 (ㄹ)에서와 같이 전사이다. 따라서 $\mathcal{S}$의 원소마다 $A$의 원소를 하나 이상 갖고, 그 (1)에 의해 둘 이상 갖지 않는다.
:::

## 예시와 반례

:::example[$12$의 약수를 두 줄로 세우기]
$12$의 양의 약수에 "나눈다"로 순서를 주면 $\{1, 2, 4, 12\}$와 $\{3, 6\}$이 사슬이고 함께 모든 약수를 나눕니다. 한편 $4 \nmid 6$이고 $6 \nmid 4$이므로 $\{4, 6\}$은 원소가 $2$개인 반사슬입니다. 사슬 분할과 반사슬의 크기가 같으므로 (3)에 의해 너비는 $2$이고, 원소가 셋인 반사슬은 찾아볼 것도 없이 없습니다. 두 사슬은 각각 $4$와 $6$을 하나씩 갖습니다.
:::

:::example[원소가 셋인 집합의 부분집합]
$\{1, 2, 3\}$의 부분집합 여덟 개를 포함 관계로 보면 $\{1\}$, $\{2\}$, $\{3\}$이 반사슬을 이루므로 너비는 $3$ 이상입니다. 사슬 분할
$$
\begin{aligned}
&\bigl\{\emptyset, \{1\}, \{1, 2\}, \{1, 2, 3\}\bigr\}, \\
&\bigl\{\{2\}, \{2, 3\}\bigr\}, \\
&\bigl\{\{3\}, \{1, 3\}\bigr\}
\end{aligned}
$$
가 있으므로 너비는 정확히 $3$입니다.
:::

:::counterexample[가장 긴 사슬부터 떼면 더 많이 든다]
원소가 $1, 2, 3, 4, a, b$이고 순서가 $1 \prec 2 \prec 3 \prec 4$, $a \prec 3$, $2 \prec b$와 거기서 추이성으로 나오는 것($a \prec 4$, $1 \prec b$)뿐인 부분순서집합을 생각합니다. 가장 긴 사슬은 $\{1, 2, 3, 4\}$ 하나뿐이고, 이것을 떼면 비교 가능하지 않은 $a$와 $b$가 남아 사슬이 모두 $3$개가 됩니다. 그런데 $\{1, 2, b\}$와 $\{a, 3, 4\}$는 원소가 $2$개인 사슬 분할이고 $\{a, b\}$가 반사슬이므로 너비는 $2$입니다. 반사슬에서 되던 "한 겹씩 벗기기"를 사슬에 그대로 옮길 수는 없습니다.
:::

## 확인 질문

:::check[증명에서 극대 원소 $x$와 극소 원소 $y$를 떼어 내지 않고 바로 가장 큰 반사슬 $A$를 잡으면 무엇이 문제인가?]
$A$가 $P$의 극소 원소 전체이면 $U = P$이고, 극대 원소 전체이면 $D = P$입니다. 그러면 $U$나 $D$의 원소가 줄지 않아 귀납 가정을 쓸 수 없습니다. $x$와 $y$를 떼어 낸 $Q$ 안에서 $A$를 잡으면 $A$는 $x$도 $y$도 갖지 않으므로 $y \notin U$이고 $x \notin D$입니다.
:::

:::check[원소가 $w(P)$개인 반사슬이 둘 이상 있을 때, 원소가 $w(P)$개인 사슬 분할의 사슬은 그 반사슬들과 어떻게 만나는가?]
(3)에 의해 사슬마다 각 반사슬의 원소를 정확히 하나씩 갖습니다. $12$의 약수에서 $\{2, 3\}$, $\{3, 4\}$, $\{4, 6\}$은 모두 원소가 $2$개인 반사슬이고, 사슬 $\{1, 2, 4, 12\}$는 $2$, $4$, $4$를, $\{3, 6\}$은 $3$, $3$, $6$을 갖습니다.
:::
