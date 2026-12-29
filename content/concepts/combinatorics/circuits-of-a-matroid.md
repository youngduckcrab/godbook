---
title: 매트로이드의 회로
title_en: Circuits of a Matroid
aliases: [매트로이드의 회로, 기본 회로, 회로 소거, 매트로이드의 회로 공리, circuit of a matroid, circuits of a matroid, fundamental circuit, circuit elimination]
kind: definition
field: combinatorics
msc: ["05B35"]
level: undergrad
summary: 매트로이드에서 더 줄일 수 없는 종속집합을 회로라 한다. 부분집합이 독립인 것은 회로를 품지 않는 것과 같고, 공통 원소가 있는 서로 다른 두 회로에서는 그 원소를 없앤 회로를 찾을 수 있다. 독립집합에 원소 하나를 더해 종속이 되면 그 안의 회로는 하나뿐이다. 거꾸로 소거 조건을 만족하는 모임은 정확히 한 매트로이드의 회로의 모임이다.
requires: [set, subset, set-operations, power-set, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, prime-number, well-ordering-principle, matroid, bases-of-a-matroid]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.2 Basic definitions, 회로의 정의, p.111; Proposition 7.2.2 의 3 (C1)–(C3), p.112"
    checked: original
    note: "회로를 극소인 종속집합으로 정한다. Proposition 7.2.2 의 3 은 부분집합의 모임이 매트로이드의 회로의 모임일 조건을 (C1) 공집합이 아니다, (C2) 한 회로가 다른 회로를 진부분집합으로 품지 않는다, (C3) 소거의 셋으로 적고 증명은 적지 않는다. 인쇄된 (C3)은 두 회로가 서로 다르다는 가정을 적지 않는다. 이 항목의 (2)의 (iii)은 그 가정을 적었고, 까닭은 반례 '같은 회로 둘에서는 소거할 수 없다'에 있다. (4)의 증명은 이 책의 것이 아니다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "Section 3, 회로에 관한 문단, p.9"
    checked: original
    note: "회로를 어떤 기저에도 들어가지 않는 부분집합 가운데 극소인 것으로 적는다. 기저의 부분집합이 정확히 독립집합이므로 이 항목의 정의와 같다."
  - ref: afp-posets-and-matroids
    loc: "Matroids/Matroid.thy:168 (circuit_elim), 256–268 (독립집합에 원소를 더했을 때의 회로의 유일성), 305 (fund_circuit)"
    checked: original
    note: "circuit_elim 의 증명은 한 회로에서 원소 하나를 뺀 독립집합을 두 회로의 합집합 안에서 늘려 크기를 세는 것으로, (2)의 (iii)의 증명과 같은 논법이다. 268 행의 보조정리가 (3)의 유일성이다."
  - ref: nelson-matroid-lean
    loc: "Matroid/Axioms/Circuit.lean:29–37 (회로의 조건), 51–95 (늘리기의 증명), 97–109 (매트로이드), 117 (회로가 처음 것과 같음)"
    checked: original
    note: "회로의 세 조건에 회로가 유한하고 바탕 집합의 부분집합이라는 조건을 더해 매트로이드를 만든다. 바탕 집합은 무한해도 된다. 51–95 행은 한 독립집합을 다른 독립집합 쪽으로 원소 하나씩 바꾸어 가며 (ㄷ)을 끌어내는 귀납이고, (4)의 증명의 (ㄷ) 부분은 이 논법을 차집합의 크기가 가장 작은 집합을 잡는 꼴로 쓴 것이다."
  - ref: mathlib4-matroids-and-order
    loc: "Mathlib/Combinatorics/Matroid/Circuit.lean:211 (fundCircuit), 251–277 (기본 회로의 원소와 유일성), 496–510 (소거)"
    checked: original
    note: "fundCircuit 이 기본 회로이고, 262 행은 기본 회로의 원소 f 를 I ∪ {e} 에서 뺀 것이 독립이라는 (3)의 (ii)에 해당한다. 510 행이 (2)의 (iii)이고 496 행은 없애지 않을 원소까지 정하는 더 강한 소거이다. 이 항목은 강한 소거를 다루지 않는다."
  - ref: grinberg-broken-circuits-and-matroids
    loc: "8.1 An introduction to matroids, Definition 8.4 (c), p.72, Lemma 8.7 과 증명, p.73"
    checked: original
    note: "Definition 8.4 (c)는 회로를 독립이 아닌 부분집합 가운데 극소인 것으로 정한다. 이 항목의 정의와 같다. Lemma 8.7 은 독립이 아닌 부분집합이 회로를 품는다는 것으로 (1)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 작은 경우를 프로그램으로 전수 확인하고 설명 글의 거짓 문장과 출처 메모를 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 독립집합의 모임 $\mathscr{I}_M$과 조건 (ㄱ), (ㄴ), (ㄷ), 독립과 종속은 [[matroid]]의 것이고, 기저의 모임 $\mathscr{B}_M$은 [[bases-of-a-matroid|매트로이드의 기저]]의 것이다. [[set|집합]]과 [[subset|부분집합]], $\mathscr{P}(E)$는 [[power-set]], $A - B$는 [[set-operations|차집합]], [[finite-set|유한집합]]의 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]이고, "크기"는 원소의 개수를 뜻한다. 아래에서 $M$은 매트로이드이고 $E$는 $M$의 바탕 집합이다.

**회로.** $M$의 종속집합 $C$가 $M$의 **회로**(circuit)인 것은 정확히 $C$의 부분집합 가운데 종속인 것이 $C$뿐일 때, 곧 $A \subseteq C$이고 $A \ne C$이면 $A$가 독립일 때이다. $M$의 회로 전체의 집합을 $\mathscr{C}_M$으로 쓴다. 매트로이드의 회로는 $E$의 부분집합이고, 그래프의 오일러 회로와 다른 말이다.

다음이 성립한다.

1. (회로와 독립) $E$의 부분집합 $A$가 독립인 것은 정확히 $C \subseteq A$인 $M$의 회로 $C$가 없을 때이다. 따라서 같은 바탕 집합 위의 두 매트로이드의 회로의 모임이 같으면 두 매트로이드는 같다.
2. (회로의 성질)
   - (i) $\emptyset \notin \mathscr{C}_M$이다.
   - (ii) $C_1, C_2 \in \mathscr{C}_M$이고 $C_1 \subseteq C_2$이면 $C_1 = C_2$이다.
   - (iii) (소거) $C_1, C_2 \in \mathscr{C}_M$이고 $C_1 \ne C_2$이며 $e \in C_1 \cap C_2$이면, $C_3 \subseteq (C_1 \cup C_2) - \{e\}$인 $C_3 \in \mathscr{C}_M$이 있다.
3. (기본 회로) $I$가 $M$의 독립집합이고 $e \in E$이며 $I \cup \{e\}$가 종속이라 하자.
   - (i) $I \cup \{e\}$의 부분집합인 $M$의 회로는 정확히 하나이다. 이것을 $C_M(I, e)$로 쓰고 $I$와 $e$의 **기본 회로**(fundamental circuit)라 한다. $e \in C_M(I, e)$이다.
   - (ii) $f \in I \cup \{e\}$에 대하여, $(I \cup \{e\}) - \{f\}$가 독립인 것은 정확히 $f \in C_M(I, e)$일 때이다. $I$가 기저이고 $f \in C_M(I, e)$이면 $(I \cup \{e\}) - \{f\}$는 기저이다.
4. (소거 조건이 매트로이드를 정한다) $E$가 유한집합이고 $\mathscr{C} \subseteq \mathscr{P}(E)$가 (2)의 (i), (ii), (iii)에서 $\mathscr{C}_M$을 $\mathscr{C}$로 바꾼 세 조건을 만족한다고 하자. 그러면 $\mathscr{C}_M = \mathscr{C}$인 $E$ 위의 매트로이드 $M$이 정확히 하나 있고, $\mathscr{I}_M$은 $\mathscr{C}$의 원소를 하나도 품지 않는 $E$의 부분집합 전체의 모임이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3), 그리고 그 항목의 3과 4(유계인 정수의 집합의 최소 원소와 최대 원소)를 쓴다.
:::

:::english
Matroids, ground sets, the collection $\mathscr{I}_M$ of independent sets with conditions (ㄱ), (ㄴ), (ㄷ), and the words independent and dependent are as in the entry on matroids, and the collection $\mathscr{B}_M$ of bases is as in the entry on bases of a matroid. Sets and subsets are as in their entries, $\mathscr{P}(E)$ is the power set, $A - B$ the difference and $|A|$ the number of elements of a finite set, and "size" means the number of elements. Below, $M$ is a matroid and $E$ is its ground set.

**Circuit.** A dependent set $C$ of $M$ is a **circuit** of $M$ exactly when $C$ is the only dependent subset of $C$, that is, when every $A \subseteq C$ with $A \ne C$ is independent. The set of all circuits of $M$ is written $\mathscr{C}_M$. A circuit of a matroid is a subset of $E$, and is a different term from an Euler circuit of a graph.

The following hold.

1. (Circuits and independence) A subset $A$ of $E$ is independent exactly when there is no circuit $C$ of $M$ with $C \subseteq A$. Hence two matroids on the same ground set with the same collection of circuits are equal.
2. (Properties of circuits)
   - (i) $\emptyset \notin \mathscr{C}_M$.
   - (ii) If $C_1, C_2 \in \mathscr{C}_M$ and $C_1 \subseteq C_2$, then $C_1 = C_2$.
   - (iii) (Elimination) If $C_1, C_2 \in \mathscr{C}_M$, $C_1 \ne C_2$ and $e \in C_1 \cap C_2$, then there is $C_3 \in \mathscr{C}_M$ with $C_3 \subseteq (C_1 \cup C_2) - \{e\}$.
3. (Fundamental circuits) Let $I$ be an independent set of $M$ and $e \in E$, and suppose that $I \cup \{e\}$ is dependent.
   - (i) There is exactly one circuit of $M$ that is a subset of $I \cup \{e\}$. It is written $C_M(I, e)$ and called the **fundamental circuit** of $I$ and $e$. We have $e \in C_M(I, e)$.
   - (ii) For $f \in I \cup \{e\}$, the set $(I \cup \{e\}) - \{f\}$ is independent exactly when $f \in C_M(I, e)$. If $I$ is a basis and $f \in C_M(I, e)$, then $(I \cup \{e\}) - \{f\}$ is a basis.
4. (The elimination condition determines a matroid) Let $E$ be a finite set, and suppose that $\mathscr{C} \subseteq \mathscr{P}(E)$ satisfies the three conditions obtained from (i), (ii), (iii) of (2) by replacing $\mathscr{C}_M$ by $\mathscr{C}$. Then there is exactly one matroid $M$ on $E$ with $\mathscr{C}_M = \mathscr{C}$, and $\mathscr{I}_M$ is the collection of all subsets of $E$ that contain no element of $\mathscr{C}$.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7), (L1)–(L3), and its parts 3 and 4 (least and greatest elements of bounded sets of integers).
:::

## 직관

기저가 독립의 가장 큰 쪽 끝이라면 회로는 종속의 가장 작은 쪽 끝입니다. 회로에서는 원소를 하나만 빼도 독립이 됩니다. 벡터로 말하면 "$v_1 + v_2 = v_3$"처럼 모든 벡터가 실제로 쓰이는 관계 하나가 회로에 해당합니다. 어떤 모임이 종속이면 그 안에 이런 가장 작은 관계가 들어 있습니다.

소거는 두 관계를 더하고 빼서 공통으로 나오는 벡터를 없애는 일입니다. $v_1 + v_2 = v_3$과 $v_3 + v_4 = v_5$에서 $v_3$을 없애면 $v_1 + v_2 + v_4 = v_5$를 얻습니다. 매트로이드에는 더하기가 없으므로 이 일을 크기를 세는 것으로 대신합니다. 없앤 자리에 회로가 없다면 $(C_1 \cup C_2) - \{e\}$라는 큰 독립집합이 생기는데, 한 회로에서 원소 하나를 뺀 독립집합을 $C_1 \cup C_2$ 안에서 아무리 늘려도 그만큼 커질 수 없습니다.

기본 회로는 독립집합 $I$에 $e$를 더했을 때 생기는 단 하나의 관계입니다. $I$가 기저이면, 새로 들어온 $e$ 대신 내보낼 수 있는 원소가 정확히 이 회로의 원소입니다.

## 증명

:::idea
(1)은 종속집합의 가장 작은 종속 부분집합을 잡는다. 소거는 $C_2 - \{f\}$를 $C_1 \cup C_2$ 안에서 가장 크게 늘린 독립집합의 크기를 센다. (4)의 (ㄷ)은 $I$를 $K$의 원소로 늘릴 수 없다고 가정하고, $I \cup K$ 안의 독립집합 가운데 $I$보다 크고 $I$와 가장 많이 겹치는 $K'$을 잡아 $K' \cup \{e\}$ 안에 $e$를 품는 서로 다른 두 원소를 찾은 다음 소거한다.
:::

:::hint
(2)의 (iii)에서 $f \in C_2 - C_1$을 하나 잡으면 $C_2 - \{f\}$는 독립입니다. 이것을 품는 $C_1 \cup C_2$의 독립 부분집합에는 $f$가 없고, $C_1$의 원소도 적어도 하나 없습니다.
:::

:::hint
(4)에서 $e \in I - K'$이라 하면, $f \in K' - I$마다 $(K' \cup \{e\}) - \{f\}$는 $\mathscr{C}$의 원소를 품습니다. 그 원소에는 $e$가 있고 $f$가 없습니다.
:::

:::proof
**(1)의 증명.** $A$가 독립이면 $A$의 부분집합은 (ㄴ)에 의해 모두 독립이므로 $A$는 회로를 품지 않는다. $A$가 종속이라 하자. $A$의 종속 부분집합은 $A$ 자신이 있고 크기는 $0$ 이상이므로, [[well-ordering-principle|정렬 원리]]의 3에 의해 크기가 가장 작은 $C$가 있다. $D \subseteq C$이고 $D \ne C$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $|D| < |C|$이고 $D \subseteq A$이므로 $D$는 독립이다. 따라서 $C$는 $A$의 부분집합인 회로이다. 이로써 회로의 모임이 독립집합의 모임을 정하므로 둘째 문장도 성립한다.

**(2)의 증명.** (i): $\emptyset$은 (ㄱ)에 의해 독립이므로 회로가 아니다. (ii): $C_1$이 종속이고 $C_1 \subseteq C_2$이므로 $C_2$가 회로라는 것에서 $C_1 = C_2$이다.

(iii): $D = (C_1 \cup C_2) - \{e\}$가 독립이라고 가정하자. $C_1 \ne C_2$이므로 (ii)에 의해 $C_2 \nsubseteq C_1$이고, $f \in C_2 - C_1$이 있다. $C_2$가 회로이므로 $C_2 - \{f\}$는 독립이다. $C_2 - \{f\} \subseteq H \subseteq C_1 \cup C_2$인 독립집합 $H$ 가운데 크기가 가장 큰 것을 잡는다(정렬 원리의 4). $f \in H$이면 $C_2 \subseteq H$가 되어 $C_2$가 독립이 되므로 $f \notin H$이다. $C_1$은 종속이므로 $C_1 \nsubseteq H$이고, $g \in C_1 - H$가 있다. $f \notin C_1$이므로 $g \ne f$이다. 따라서 $H$는 $(C_1 \cup C_2) - \{f, g\}$의 부분집합이고
$$
\begin{aligned}
|H| &\le |C_1 \cup C_2| - 2 \\
&< |C_1 \cup C_2| - 1 = |D|
\end{aligned}
$$
이다([[adding-or-removing-an-element]]의 (b)). (ㄷ)에 의해 $H \cup \{h\}$가 독립인 $h \in D - H$가 있다. $H \cup \{h\} \subseteq C_1 \cup C_2$이고 크기가 $|H|$보다 크므로 $H$를 고른 방법과 모순이다. 따라서 $D$는 종속이고, (1)에 의해 $D$의 부분집합인 회로가 있다.

**(3)의 증명.** (i): $I \cup \{e\}$가 종속이므로 (1)에 의해 그 부분집합인 회로가 있다. 그런 회로 $C$는 모두 $e$를 품는다. $e \notin C$이면 $C \subseteq I$가 되어 $C$가 독립이 되기 때문이다. $C_1$, $C_2$가 $I \cup \{e\}$의 부분집합인 서로 다른 회로라고 가정하면 $e \in C_1 \cap C_2$이고, (2)의 (iii)에 의해 $(C_1 \cup C_2) - \{e\} \subseteq I$의 부분집합인 회로가 있다. 이것은 $I$가 독립이라는 것과 모순이다.

(ii): $C = C_M(I, e)$라 하자. $f \in C$이면, $(I \cup \{e\}) - \{f\}$의 부분집합인 회로는 $I \cup \{e\}$의 부분집합이므로 $C$여야 하는데 $f \in C$이므로 그런 회로는 없다. (1)에 의해 $(I \cup \{e\}) - \{f\}$는 독립이다. $f \notin C$이면 $C \subseteq (I \cup \{e\}) - \{f\}$이므로 이 집합은 종속이다. $I$가 기저이고 $f \in C$라 하자. $I \cup \{e\}$가 종속이므로 $e \notin I$이고, $(I \cup \{e\}) - \{f\}$의 크기는 $|I| + 1 - 1 = |I|$이다. 이 집합은 독립이므로 [[bases-of-a-matroid|매트로이드의 기저]]의 (1)의 (ii)에 의해 기저이다.

**(4)의 증명.** $\mathscr{C}$의 원소를 하나도 품지 않는 $E$의 부분집합 전체의 모임을 $\mathscr{I}$라 하자.

*첫째, $(E, \mathscr{I})$는 매트로이드이다.* $\emptyset$의 부분집합은 $\emptyset$뿐이고 $\emptyset \notin \mathscr{C}$이므로 (ㄱ)이 성립한다. $I \subseteq J$이면 $I$의 부분집합은 $J$의 부분집합이므로 (ㄴ)이 성립한다. (ㄷ)을 보인다. $I, K \in \mathscr{I}$이고 $|I| < |K|$인데 $I \cup \{k\} \in \mathscr{I}$인 $k \in K - I$가 없다고 가정하자.

$K' \in \mathscr{I}$, $K' \subseteq I \cup K$, $|K'| > |I|$인 $K'$을 생각한다. $K$가 그런 집합이므로, 정렬 원리의 3에 의해 그 가운데 $|I - K'|$이 가장 작은 $K'$을 잡을 수 있다. $|K'| > |I|$이므로 $K' \nsubseteq I$이고 $K' - I$는 공집합이 아니다. $K' \subseteq I \cup K$이므로 $K' - I \subseteq K - I$이다.

$I \subseteq K'$이면 $g \in K' - I$에 대하여 $I \cup \{g\} \subseteq K'$이므로 (ㄴ)에 의해 $I \cup \{g\} \in \mathscr{I}$이고, $g \in K - I$이므로 가정에 어긋난다. 따라서 $e \in I - K'$이 있다. 이 $e$를 하나 정한다.

$f \in K' - I$라 하고 $T = (K' \cup \{e\}) - \{f\}$로 두자. $T \subseteq I \cup K$이고, $e \notin K'$이고 $f \in K'$이므로 $|T| = |K'| > |I|$이다. $f \notin I$이므로 $I - T = (I - K') - \{e\}$이고 $|I - T| < |I - K'|$이다. $K'$을 고른 방법에 의해 $T \notin \mathscr{I}$이고, $C \subseteq T$인 $C \in \mathscr{C}$가 있다. $e \notin C$이면 $C \subseteq K'$이 되어 $K' \in \mathscr{I}$에 어긋나므로 $e \in C$이고, $f \notin T$이므로 $f \notin C$이다. 곧 다음이 성립한다.

- $f \in K' - I$이면 $e \in C$, $f \notin C$, $C \subseteq K' \cup \{e\}$인 $C \in \mathscr{C}$가 있다. ($*$)

$g \in K' - I$를 하나 잡고, ($*$)를 $f = g$에 써서 얻은 원소를 $C_1$이라 하자. $C_1$이 $K' - I$의 원소를 품지 않으면 $C_1 \subseteq K' \cup \{e\}$이고 $e \in I$이므로 $C_1 \subseteq I$가 되어 $I \in \mathscr{I}$에 어긋난다. 따라서 $h \in C_1 \cap (K' - I)$가 있다. ($*$)를 $f = h$에 써서 얻은 원소를 $C_2$라 하자. $h \in C_1$이고 $h \notin C_2$이므로 $C_1 \ne C_2$이고, $e \in C_1 \cap C_2$이다. 소거 조건에 의해 $C_3 \subseteq (C_1 \cup C_2) - \{e\} \subseteq K'$인 $C_3 \in \mathscr{C}$가 있다. 이것은 $K' \in \mathscr{I}$와 모순이다. 따라서 (ㄷ)이 성립하고 $M = (E, \mathscr{I})$는 매트로이드이다.

*둘째, $\mathscr{C}_M = \mathscr{C}$이다.* $C \in \mathscr{C}$라 하자. $C$는 $C$를 품으므로 종속이다. $A \subseteq C$이고 $A$가 종속이면 $C' \subseteq A$인 $C' \in \mathscr{C}$가 있고, $C' \subseteq C$이므로 (ii)의 조건에 의해 $C' = C$이고 $A = C$이다. 따라서 $C$는 $M$의 회로이다. 거꾸로 $D$가 $M$의 회로이면 $D$는 종속이므로 $C \subseteq D$인 $C \in \mathscr{C}$가 있고, $C$는 종속이므로 $D = C \in \mathscr{C}$이다.

*셋째, 하나뿐이다.* (1)에 의해 회로의 모임이 $\mathscr{C}$인 $E$ 위의 매트로이드는 $M$뿐이다.
:::

## 예시와 반례

:::example[균등 매트로이드의 회로]
$0 \le k < n$이면 $U_{k,n}$의 회로는 크기가 $k + 1$인 부분집합 전체입니다. 크기가 $k + 1$ 이상이면 종속이고, 그 가운데 크기가 $k + 1$인 것에서 원소를 빼면 독립이 됩니다. $k = 0$이면 회로는 한 원소 집합들입니다. $k = n$이면 모든 부분집합이 독립이므로 회로가 하나도 없습니다. 이것은 (4)에서 $\mathscr{C} = \emptyset$인 경우입니다.
:::

:::example[기본 회로로 원소 바꾸기]
$E = \{1, 2, 3, 4\}$이고 회로가 $\{1, 2\}$와 $\{3, 4\}$ 둘뿐인 매트로이드를 봅시다. 두 회로에 공통 원소가 없어 소거 조건은 볼 것이 없고, (i)과 (ii)도 성립하므로 (4)에 의해 그런 매트로이드가 있습니다. $I = \{1, 3\}$은 기저입니다. $e = 2$를 더하면 $C_M(I, 2) = \{1, 2\}$입니다. 이 회로의 원소 $1$을 빼면 $\{2, 3\}$은 기저이고, 회로 밖의 원소 $3$을 빼면 $\{1, 2\}$는 종속입니다.
:::

:::counterexample[같은 회로 둘에서는 소거할 수 없다]
(2)의 (iii)에서 $C_1 \ne C_2$라는 가정을 빼면 거짓입니다. $U_{1,2}$의 회로는 $\{1, 2\}$ 하나입니다. $C_1 = C_2 = \{1, 2\}$, $e = 1$로 두면 $(C_1 \cup C_2) - \{e\} = \{2\}$인데 이것은 독립이어서 회로를 품지 않습니다.
:::

:::counterexample[소거 조건이 없는 모임]
$E = \{1, 2, 3\}$이고 $\mathscr{C} = \{\{1, 2\}, \{2, 3\}\}$라 합시다. (i)과 (ii)의 조건은 성립합니다. 두 원소에서 $2$를 없애면 $\{1, 3\}$이 $\mathscr{C}$의 원소를 품어야 하는데 그렇지 않습니다. $\mathscr{C}$의 원소를 품지 않는 부분집합은 $\emptyset$, $\{1\}$, $\{2\}$, $\{3\}$, $\{1, 3\}$이고, $\{2\}$를 $\{1, 3\}$의 원소로 늘릴 수 없으므로 매트로이드가 아닙니다.
:::

## 확인 질문

:::check[크기가 1 인 회로는 무엇을 뜻하는가?]
$\{e\}$가 종속이라는 뜻입니다. $\{e\}$의 부분집합 가운데 $\{e\}$와 다른 것은 $\emptyset$뿐이고 $\emptyset$은 언제나 독립이므로, $\{e\}$가 종속이면 곧바로 회로입니다. 이런 $e$는 어떤 독립집합에도 들어가지 않습니다.
:::

:::check[독립집합에 원소를 하나 더한 집합의 크기가 $r(M)$보다 크면 그 안의 회로는 몇 개인가?]
하나입니다. 크기가 $r(M)$보다 큰 부분집합은 독립일 수 없으므로 종속이고, (3)의 (i)에 의해 회로가 정확히 하나 있습니다. 종속집합이 언제나 회로를 하나만 품는 것은 아닙니다. $U_{1,3}$의 $\{1, 2, 3\}$은 회로 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$을 품습니다.
:::
