---
title: 매트로이드의 기저
title_en: Bases of a Matroid
aliases: [매트로이드의 기저, 매트로이드의 랭크, 기저 교환, 매트로이드의 기저 공리, basis of a matroid, bases of a matroid, basis exchange, rank of a matroid]
kind: definition
field: combinatorics
msc: ["05B35"]
level: undergrad
summary: 매트로이드에서 더 늘릴 수 없는 독립집합을 기저라 한다. 기저는 크기가 모두 같고, 두 기저 사이에서는 원소를 하나씩 맞바꿀 수 있다. 거꾸로 공집합이 아닌 부분집합의 모임이 이 교환 조건을 만족하면 그것을 기저의 모임으로 갖는 매트로이드가 정확히 하나 있다.
requires: [set, subset, set-operations, power-set, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, disjoint-union-count, prime-number, well-ordering-principle, matroid]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.2 Basic definitions, Proposition 7.2.1 과 그 앞뒤의 정의, p.111; Proposition 7.2.2 의 1, p.112"
    checked: original
    note: "기저를 극대인 독립집합으로 정한다. Proposition 7.2.1 은 기저의 크기가 모두 같다는 것, Proposition 7.2.2 의 1 은 부분집합의 모임이 매트로이드의 기저의 모임인 것과 공집합이 아니고 교환 조건을 만족하는 것이 같다는 것으로, (1)의 (ii)와 (2), (4)에 해당한다. 두 명제는 증명 없이 진술만 적혀 있다. (4)의 증명은 이 책의 것이 아니다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "Section 3, Definition 3.6 과 그다음 문단, p.8–9"
    checked: original
    note: "Definition 3.6 은 매트로이드를 기저의 모임으로 정하는 조건으로, 공집합이 아니라는 것과 (2)의 교환 조건을 적는다. 그다음 문단은 교환을 되풀이하면 기저의 크기가 모두 같음을 알 수 있다고 적는다. (4)의 증명의 첫 단계는 이것을 차집합의 크기가 가장 작은 쌍을 잡아 자세히 쓴 것이다."
  - ref: afp-posets-and-matroids
    loc: "Matroids/Indep_System.thy:139 (basis 의 정의); Matroids/Matroid.thy:86–115 (basis_card, basis_indep_card, basis_augment)"
    checked: original
    note: "basis_card 는 두 기저의 크기가 같다는 것, basis_indep_card 는 독립집합의 크기가 기저의 크기 이하라는 것, basis_augment 는 두 기저 사이의 교환이다. 앞의 둘은 (1)의 (ii)이고 마지막 것은 (2)이며, 한 기저에서 원소를 뺀 독립집합에 (ㄷ)을 쓰는 증명도 (2)의 증명과 같다."
  - ref: mathlib4-matroids-and-order
    loc: "Mathlib/Combinatorics/Matroid/Basic.lean:285–316 (교환 조건만으로 기저의 크기가 같음), 396–428 (IsBase.exchange 와 그 따름)"
    checked: original
    note: "이 라이브러리는 매트로이드를 기저의 교환 조건으로 정하고(무한한 바탕 집합도 허락한다), 285–316 행에서 교환 조건만으로 두 기저의 크기가 같음을 끌어낸다. (4)의 증명의 첫 단계와 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 작은 경우를 프로그램으로 전수 확인하고 설명 글의 거짓 문장과 출처 메모를 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 독립집합의 모임 $\mathscr{I}_M$과 조건 (ㄱ), (ㄴ), (ㄷ), 독립과 종속은 [[matroid]]의 것이다. [[set|집합]]과 [[subset|부분집합]], $\mathscr{P}(E)$는 [[power-set]], $A - B$는 [[set-operations|차집합]], [[finite-set|유한집합]]의 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]이고, "크기"는 원소의 개수를 뜻한다. 아래에서 $M$은 매트로이드이고 $E$는 $M$의 바탕 집합이다.

**기저.** $M$의 독립집합 $B$가 $M$의 **기저**(basis)인 것은 정확히 $B$를 품는 $M$의 독립집합이 $B$뿐일 때, 곧 $I \in \mathscr{I}_M$이고 $B \subseteq I$이면 $I = B$일 때이다. $M$의 기저 전체의 집합을 $\mathscr{B}_M$으로 쓴다. 매트로이드의 기저는 $E$의 부분집합이다. 벡터의 열인 벡터공간의 기저와 다른 말이다.

다음이 성립한다.

1. (기저의 크기와 늘리기)
   - (i) $M$의 모든 독립집합은 $M$의 어떤 기저의 부분집합이다. 특히 $\mathscr{B}_M \ne \emptyset$이다. 따라서 $E$의 부분집합이 독립인 것은 정확히 그것을 품는 $M$의 기저가 있을 때이다.
   - (ii) $M$의 기저는 크기가 모두 같다. 이 공통의 크기를 $r(M)$으로 쓰고 $M$의 **랭크**(rank)라 한다. $M$의 독립집합의 크기는 모두 $r(M)$ 이하이고, 독립집합 $I$가 기저인 것은 정확히 $|I| = r(M)$일 때이다.
   - (iii) $I$가 독립집합이고 $B$가 기저이면 $I \subseteq B' \subseteq I \cup B$인 기저 $B'$이 있다.
2. (교환) $B_1, B_2 \in \mathscr{B}_M$이고 $x \in B_1 - B_2$이면, $(B_1 - \{x\}) \cup \{y\} \in \mathscr{B}_M$인 $y \in B_2 - B_1$이 있다.
3. (반대쪽의 교환) $B_1, B_2 \in \mathscr{B}_M$이고 $x \in B_1 - B_2$이면, $(B_2 - \{y\}) \cup \{x\} \in \mathscr{B}_M$인 $y \in B_2 - B_1$이 있다.
4. (교환 조건이 매트로이드를 정한다) $E$가 유한집합이고 $\mathscr{B} \subseteq \mathscr{P}(E)$가 공집합이 아니며 다음 조건을 만족한다고 하자: 모든 $B_1, B_2 \in \mathscr{B}$와 모든 $x \in B_1 - B_2$에 대하여 $(B_1 - \{x\}) \cup \{y\} \in \mathscr{B}$인 $y \in B_2 - B_1$이 있다. 그러면 $\mathscr{B}_M = \mathscr{B}$인 $E$ 위의 매트로이드 $M$이 정확히 하나 있고, 그 독립집합의 모임은
   $$
   \begin{aligned}
   &\mathscr{I}_M = \{I \in \mathscr{P}(E) : \\
   &\quad I \subseteq B \text{인 } B \in \mathscr{B} \text{가 있다}\}
   \end{aligned}
   $$
   이다.

(2)와 (3)은 각각 그런 $y$가 있다는 것이고, 두 곳의 $y$를 같은 원소로 잡을 수 있다는 것까지 말하지는 않는다. 증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3), 그리고 그 항목의 3과 4(유계인 정수의 집합의 최소 원소와 최대 원소)를 쓴다.
:::

:::english
Matroids, ground sets, the collection $\mathscr{I}_M$ of independent sets with conditions (ㄱ), (ㄴ), (ㄷ), and the words independent and dependent are as in the entry on matroids. Sets and subsets are as in their entries, $\mathscr{P}(E)$ is the power set, $A - B$ the difference and $|A|$ the number of elements of a finite set, and "size" means the number of elements. Below, $M$ is a matroid and $E$ is its ground set.

**Basis.** An independent set $B$ of $M$ is a **basis** of $M$ exactly when $B$ is the only independent set of $M$ containing $B$, that is, when $I \in \mathscr{I}_M$ and $B \subseteq I$ imply $I = B$. The set of all bases of $M$ is written $\mathscr{B}_M$. A basis of a matroid is a subset of $E$. This is a different term from a basis of a vector space, which is a sequence of vectors.

The following hold.

1. (Size and extension of bases)
   - (i) Every independent set of $M$ is a subset of some basis of $M$. In particular $\mathscr{B}_M \ne \emptyset$. Hence a subset of $E$ is independent exactly when some basis of $M$ contains it.
   - (ii) All bases of $M$ have the same size. This common size is written $r(M)$ and called the **rank** of $M$. Every independent set of $M$ has size at most $r(M)$, and an independent set $I$ is a basis exactly when $|I| = r(M)$.
   - (iii) If $I$ is an independent set and $B$ is a basis, then there is a basis $B'$ with $I \subseteq B' \subseteq I \cup B$.
2. (Exchange) If $B_1, B_2 \in \mathscr{B}_M$ and $x \in B_1 - B_2$, then there is $y \in B_2 - B_1$ with $(B_1 - \{x\}) \cup \{y\} \in \mathscr{B}_M$.
3. (Exchange on the other side) If $B_1, B_2 \in \mathscr{B}_M$ and $x \in B_1 - B_2$, then there is $y \in B_2 - B_1$ with $(B_2 - \{y\}) \cup \{x\} \in \mathscr{B}_M$.
4. (The exchange condition determines a matroid) Let $E$ be a finite set, and suppose that $\mathscr{B} \subseteq \mathscr{P}(E)$ is nonempty and satisfies the following condition: for all $B_1, B_2 \in \mathscr{B}$ and all $x \in B_1 - B_2$ there is $y \in B_2 - B_1$ with $(B_1 - \{x\}) \cup \{y\} \in \mathscr{B}$. Then there is exactly one matroid $M$ on $E$ with $\mathscr{B}_M = \mathscr{B}$, and its collection of independent sets is
   $$
   \begin{aligned}
   \mathscr{I}_M = \{&I \in \mathscr{P}(E) : \\
   &I \subseteq B \text{ for some } B \in \mathscr{B}\}.
   \end{aligned}
   $$

Parts (2) and (3) each assert that such a $y$ exists, and do not assert that the same element can be taken for $y$ in both. In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7), (L1)–(L3), and its parts 3 and 4 (least and greatest elements of bounded sets of integers).
:::

## 직관

벡터공간에서 "기저는 원소의 개수가 모두 같다"를 증명할 때 쓰는 것은 교환입니다. 한 기저에서 벡터를 하나 빼면 다른 기저의 벡터 하나로 빈자리를 메울 수 있습니다. 매트로이드에서는 이 교환이 (ㄷ)에서 바로 나옵니다. 기저 $B_1$에서 $x$를 빼면 크기가 하나 줄어 $B_2$보다 작아지므로, $B_2$의 원소 하나를 받아 다시 기저가 됩니다.

(2)와 (3)은 닮았지만 묻는 것이 다릅니다. (2)는 $B_1$에서 $x$를 뺀 자리를 $B_2$의 무엇으로 메울 수 있는지, (3)은 $x$를 $B_2$에 넣으려면 $B_2$의 무엇을 내보내야 하는지를 묻습니다. 둘 다 $x$를 먼저 정하고 그에 맞는 $y$를 찾습니다.

(4)는 거꾸로 가는 길입니다. 교환 조건만 가지고 (ㄷ)을 되찾아야 합니다. $\mathscr{B}$의 원소에 들어가는 $I$와 $J$가 있고 $|I| < |J|$인데 $I$를 $J$의 원소로 늘릴 수 없다고 해 봅시다. $I$를 품는 $B_1$과 $J$를 품는 $B_2$를 알맞게 고르면, $B_2$에만 있는 원소는 정확히 $J - I$의 원소이고 $B_1$에만 있는 원소는 모두 $I - J$에 들어가게 됩니다. 그런데 $B_1$과 $B_2$는 크기가 같으므로 $J - I$가 $I - J$보다 클 수 없고, 이것은 $|I| < |J|$와 어긋납니다.

## 증명

:::idea
(1)–(3)은 (ㄷ)과 늘리기를 크기가 알맞은 독립집합에 쓴다. (4)는 먼저 교환으로 크기가 모두 같음을 보이고, (ㄷ)이 실패한다고 가정한 뒤 $I \subseteq B_1$, $J \subseteq B_2$인 쌍 가운데 $B_2 - (J \cup B_1)$의 크기가 가장 작은 것을 잡아 $B_2 - B_1 = J - I$와 $B_1 - B_2 \subseteq I - J$를 얻는다.
:::

:::hint
(3)에서는 $B_1$의 부분집합 $(B_1 \cap B_2) \cup \{x\}$를 $B_2$의 원소로 늘려 보세요. 그 결과는 크기가 $r(M) + 1$인 집합 $B_2 \cup \{x\}$ 안에 있습니다.
:::

:::hint
(4)에서 $B_2$에 $J$에도 $B_1$에도 없는 원소 $x$가 있으면, $x$를 $B_1$의 원소와 바꾸어 더 많이 겹치는 쌍을 만들 수 있습니다.
:::

:::proof
$A$가 유한집합이고 $x \in A$, $y \notin A$이면 $|(A - \{x\}) \cup \{y\}| = |A|$이다([[adding-or-removing-an-element]]의 (a)와 (b)). 아래에서 "바꾸어도 크기가 같다"는 이것을 가리킨다.

**(1)의 증명.** (i): $I$가 독립집합이라 하자. $I$를 품는 독립집합은 $I$ 자신이 있고, 그 크기는 모두 $|E|$ 이하이다. [[well-ordering-principle|정렬 원리]]의 4에 의해 그 가운데 크기가 가장 큰 $B$가 있다. $B \subseteq K$이고 $K$가 독립이면 $I \subseteq K$이므로 $|K| \le |B|$이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)과 (2)에 의해 $|K| = |B|$, $K = B$이다. 따라서 $B$는 기저이다. $\emptyset$이 독립이므로 기저가 있다. 기저의 부분집합은 (ㄴ)에 의해 독립이므로 마지막 문장도 성립한다.

(ii): $B_1$, $B_2$가 기저이고 $|B_1| < |B_2|$라고 가정하면, (ㄷ)에 의해 $B_1 \cup \{e\}$가 독립인 $e \in B_2 - B_1$이 있다. 이것은 $B_1$이 기저라는 것과 모순이다. $B_1$과 $B_2$를 바꾸어도 같으므로 $|B_1| = |B_2|$이다. $I$가 독립이면 (i)에 의해 $I \subseteq B$인 기저 $B$가 있고 $|I| \le |B| = r(M)$이다. 여기서 $|I| = r(M)$이면 유한집합의 부분집합의 (2)에 의해 $I = B$이므로 $I$는 기저이다. 거꾸로 기저의 크기는 $r(M)$이다.

(iii): (ii)에 의해 $|I| \le |B|$이므로 [[matroid|매트로이드]]의 (1)에 의해 $I \subseteq B' \subseteq I \cup B$이고 $|B'| = |B| = r(M)$인 독립집합 $B'$이 있다. (ii)에 의해 $B'$은 기저이다.

**(2)의 증명.** $B_1 - \{x\}$는 (ㄴ)에 의해 독립이고 크기가 $r(M) - 1$이다. (ㄷ)에 의해 $(B_1 - \{x\}) \cup \{y\}$가 독립인 $y \in B_2 - (B_1 - \{x\})$가 있다. $x \notin B_2$이므로 $y \ne x$이고, 따라서 $y \notin B_1$이다. 바꾸어도 크기가 같으므로 이 독립집합의 크기는 $r(M)$이고, (1)의 (ii)에 의해 기저이다.

**(3)의 증명.** $I = (B_1 \cap B_2) \cup \{x\}$는 $B_1$의 부분집합이므로 독립이다. (1)의 (iii)에 의해 $I \subseteq B' \subseteq I \cup B_2$인 기저 $B'$이 있다. $I \cup B_2 = B_2 \cup \{x\}$이고 $x \notin B_2$이므로 이 집합의 크기는 $r(M) + 1$이다. $|B'| = r(M)$이므로 [[disjoint-union-count]]의 (2)에 의해 $(B_2 \cup \{x\}) - B'$의 크기는 $1$이다. 이 집합의 하나뿐인 원소를 $y$라 하자. $x \in B'$이므로 $y \ne x$이고 $y \in B_2$이다. $B_1 \cap B_2 \subseteq B'$이므로 $y \notin B_1$이다. 따라서 $y \in B_2 - B_1$이고 $B' = (B_2 \cup \{x\}) - \{y\} = (B_2 - \{y\}) \cup \{x\}$이다.

**(4)의 증명.** $\mathscr{I}$를 진술에 적은 모임이라 하자.

*첫째, $\mathscr{B}$의 원소는 크기가 모두 같다.* 그렇지 않다고 하자. $|B_1| > |B_2|$인 $B_1, B_2 \in \mathscr{B}$가 있고, 정렬 원리의 3에 의해 그런 쌍 가운데 $|B_1 - B_2|$가 가장 작은 것을 잡을 수 있다. $B_1 \subseteq B_2$이면 $|B_1| \le |B_2|$가 되므로 $B_1 \nsubseteq B_2$이고 $x \in B_1 - B_2$가 있다. 교환 조건에 의해 $B = (B_1 - \{x\}) \cup \{y\} \in \mathscr{B}$인 $y \in B_2 - B_1$이 있다. 바꾸어도 크기가 같으므로 $|B| = |B_1| > |B_2|$이다. $y \in B_2$이므로 $B - B_2 = (B_1 - B_2) - \{x\}$이고, $|B - B_2| < |B_1 - B_2|$이다. 이것은 쌍을 고른 방법과 모순이다.

*둘째, $(E, \mathscr{I})$는 매트로이드이다.* $\mathscr{B} \ne \emptyset$이므로 $\emptyset \in \mathscr{I}$이고, $I \subseteq J \subseteq B \in \mathscr{B}$이면 $I \subseteq B$이므로 (ㄴ)이 성립한다. (ㄷ)을 보인다. $I, J \in \mathscr{I}$이고 $|I| < |J|$인데 $I \cup \{e\} \in \mathscr{I}$인 $e \in J - I$가 없다고 가정하자. $I \subseteq B_1$이고 $J \subseteq B_2$인 $B_1, B_2 \in \mathscr{B}$의 쌍 가운데 $|B_2 - (J \cup B_1)|$이 가장 작은 것을 잡는다.

- $e \in J - I$이면 $e \notin B_1$이다. $e \in B_1$이면 $I \cup \{e\} \subseteq B_1$이 되어 가정에 어긋나기 때문이다. 또 $I \subseteq B_1$이므로 $J - B_1 = J - I$이다.
- $B_2 \subseteq J \cup B_1$이다. 그렇지 않으면 $x \in B_2 - (J \cup B_1)$이 있다. $x \in B_2 - B_1$이므로 교환 조건에 의해 $B = (B_2 - \{x\}) \cup \{y\} \in \mathscr{B}$인 $y \in B_1 - B_2$가 있다. $x \notin J$이므로 $J \subseteq B$이다. $y \in B_1$이므로 $B - (J \cup B_1) = (B_2 - (J \cup B_1)) - \{x\}$이고 그 크기는 $|B_2 - (J \cup B_1)|$보다 작다. 쌍 $B_1$, $B$가 있으므로 고른 방법과 모순이다.
- 따라서 $B_2 - B_1 = J - B_1 = J - I$이다.
- $B_1 \subseteq I \cup B_2$이다. 그렇지 않으면 $x \in B_1 - (I \cup B_2)$가 있고, 교환 조건에 의해 $(B_1 - \{x\}) \cup \{y\} \in \mathscr{B}$인 $y \in B_2 - B_1 = J - I$가 있다. $x \notin I$이므로 이 집합은 $I \cup \{y\}$를 품고, $I \cup \{y\} \in \mathscr{I}$이다. 이것은 가정에 어긋난다.
- 따라서 $B_1 - B_2 \subseteq I - B_2 \subseteq I - J$이다. 마지막 포함은 $J \subseteq B_2$에서 나온다.

첫째에 의해 $|B_1| = |B_2|$이고, [[disjoint-union-count]]의 (2)에 의해 $|B_1 - B_2| = |B_1| - |B_1 \cap B_2|$, $|B_2 - B_1| = |B_2| - |B_1 \cap B_2|$이므로 두 차집합의 크기는 같다. 그러므로
$$
\begin{aligned}
|J - I| &= |B_2 - B_1| = |B_1 - B_2| \\
&\le |I - J|
\end{aligned}
$$
이다. 양변에 $|I \cap J|$를 더하면 $|J| \le |I|$가 되어 $|I| < |J|$와 모순이다. 따라서 (ㄷ)이 성립하고 $M = (E, \mathscr{I})$는 매트로이드이다.

*셋째, $\mathscr{B}_M = \mathscr{B}$이다.* $B \in \mathscr{B}$라 하자. $B \in \mathscr{I}$이다. $B \subseteq I \in \mathscr{I}$이면 $I \subseteq B'$인 $B' \in \mathscr{B}$가 있고, $B \subseteq B'$이고 $|B| = |B'|$이므로 $B = B'$이고 $I = B$이다. 따라서 $B$는 $M$의 기저이다. 거꾸로 $A$가 $M$의 기저이면 $A \subseteq B$인 $B \in \mathscr{B}$가 있고 $B$는 독립이므로 $A = B \in \mathscr{B}$이다.

*넷째, 하나뿐이다.* $N$이 $\mathscr{B}_N = \mathscr{B}$인 $E$ 위의 매트로이드이면 (1)의 (i)에 의해 $N$의 독립집합은 정확히 $\mathscr{B}$의 어떤 원소의 부분집합인 것이므로 $\mathscr{I}_N = \mathscr{I}$이고 $N = M$이다.
:::

## 예시와 반례

:::example[균등 매트로이드의 기저]
$0 \le k \le n$이면 $U_{k,n}$의 기저는 $\{1, \dots, n\}$의 크기가 $k$인 부분집합 전체이고 랭크는 $k$입니다. $k = 0$이면 기저는 $\emptyset$ 하나이고, $k = n$이면 $\{1, \dots, n\}$ 하나입니다. 어느 경우에도 $\mathscr{B}_M$은 공집합이 아닙니다.
:::

:::example[두 묶음에서 하나씩 고른 기저]
$E = \{1, 2, 3, 4\}$이고 $\mathscr{B}$가 $\{1, 2\}$에서 하나, $\{3, 4\}$에서 하나를 고른 부분집합 넷 $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$의 모임이라 합시다. $B_1$에서 뺀 원소의 자리는 같은 묶음에서 고른 $B_2$의 원소로 메우면 되므로 교환 조건이 성립하고, (4)에 의해 매트로이드가 정해집니다. $B_1 = \{1, 3\}$, $B_2 = \{2, 4\}$, $x = 1$이면 (2)의 $y$도 (3)의 $y$도 $2$뿐입니다. $y = 4$이면 (2)에서는 $\{3, 4\}$, (3)에서는 $\{1, 2\}$가 되어 $\mathscr{B}$에 없습니다. $U_{2,4}$에서는 같은 $B_1$, $B_2$, $x$에 대하여 $y$로 $2$와 $4$를 모두 쓸 수 있습니다.
:::

:::counterexample[크기가 같은 것만으로는 모자란다]
$E = \{1, 2, 3, 4\}$이고 $\mathscr{B} = \{\{1, 2\}, \{3, 4\}\}$라 합시다. 두 원소의 크기는 같습니다. $\{1, 2\}$에서 $x = 1$을 빼고 $3$이나 $4$를 넣으면 $\{2, 3\}$이나 $\{2, 4\}$인데 둘 다 $\mathscr{B}$에 없습니다. 교환 조건이 성립하지 않으므로 $\mathscr{B}$는 매트로이드의 기저의 모임이 아닙니다.
:::

:::counterexample[공집합인 모임]
$\mathscr{B} = \emptyset$이면 교환 조건은 볼 쌍이 없어 성립합니다. 그러나 (1)의 (i)에 의해 매트로이드에는 언제나 기저가 있으므로 $\mathscr{B}_M = \emptyset$인 매트로이드는 없습니다. (4)에서 $\mathscr{B} \ne \emptyset$이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[독립집합의 모임이 공집합, {1}, {2}, {3}, {1, 2}, {1, 3} 인 매트로이드의 기저와 랭크는 무엇인가?]
더 늘릴 수 없는 것은 $\{1, 2\}$와 $\{1, 3\}$이고 랭크는 $2$입니다. $\{2\}$는 크기가 $2$보다 작으므로 (1)의 (ii)에 의해 기저가 아니고, 실제로 $1$을 더해 늘어납니다. $\{2, 3\}$은 크기가 $2$이지만 독립이 아니므로 기저가 아닙니다.
:::

:::check[(4)의 증명에서 크기가 모두 같다는 첫 단계는 어디에 쓰이는가?]
두 곳입니다. 둘째 단계의 끝에서 $|B_1 - B_2| = |B_2 - B_1|$을 얻을 때와, 셋째 단계에서 $\mathscr{B}$의 원소가 $\mathscr{B}$의 다른 원소의 부분집합이 될 수 없음을 보일 때입니다.
:::
