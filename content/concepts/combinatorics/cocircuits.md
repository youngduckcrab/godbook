---
title: 쌍대회로와 초평면
title_en: Cocircuits and Hyperplanes
aliases: [쌍대회로, 매트로이드의 초평면, 쌍대회로와 초평면, 회로와 쌍대회로의 교집합, cocircuit, hyperplane of a matroid, bond of a graph]
kind: proposition
field: combinatorics
msc: ["05B35"]
level: undergrad
summary: 쌍대 매트로이드의 회로를 쌍대회로라 하고, 랭크가 전체보다 하나 작은 플랫을 초평면이라 한다. 쌍대회로는 모든 기저와 만나는 집합 가운데 더 줄일 수 없는 것이고, 정확히 초평면의 여집합이다. 회로와 쌍대회로는 정확히 한 원소에서 만나지 않는다. 그래프에서 쌍대회로는 지우면 연결 성분이 늘어나는 변의 집합 가운데 더 줄일 수 없는 것이다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, graph, subgraph, components-of-a-graph, matroid, bases-of-a-matroid, circuits-of-a-matroid, rank-function-of-a-matroid, closure-in-a-matroid, loops-and-parallel-elements, graphic-matroid, dual-matroid]
proof: full
sources:
  - ref: mathlib4-matroids-and-order
    loc: "Mathlib/Combinatorics/Matroid/Circuit.lean:571–573 (IsCocircuit), 598 (isCocircuit_iff_minimal), 609 (isCocircuit_iff_minimal_compl_nonspanning), 617"
    checked: original
    note: "쌍대회로를 쌍대 매트로이드의 회로로 정하고, 모든 기저와 만나는 집합 가운데 극소인 것이라는 것과 여집합이 생성집합이 아닌 집합 가운데 극소인 것이라는 것을 형식 증명한다. (1)에 해당한다. 571–572번 줄의 설명은 쌍대회로를 초평면의 여집합이라고도 적는다((2)). 617번 줄은 기저에서 원소 하나를 뺀 것의 폐포의 여집합이 쌍대회로라는 것이다."
  - ref: nelson-matroid-lean
    loc: "Matroid/Graphic.lean:119 (쌍대회로)"
    checked: original
    note: "그래프 매트로이드의 쌍대회로를 그래프의 말로 옮긴 형식 증명이다. (4)에 해당한다. 그 라이브러리의 그래프는 겹친 변과 고리를 허락한다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "Section 4, Example 4.12, p.14"
    checked: original
    note: "랭크가 하나 작은 플랫을 매트로이드의 초평면이라 부르고, 초평면으로 매트로이드를 정하는 방법이 있다고 적는다. 여기의 초평면의 정의와 같다."
  - ref: godsil-introduction-to-the-moebius-function
    loc: "14 Geometric Lattices, p.23"
    checked: original
    note: "기하 순서격자에서 극대인 플랫을 초평면이라 부르고, 모든 원소가 초평면들의 하한이라는 것을 연습문제로 둔다. 초평면이라는 이름이 겹친다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 예의 수를 따졌다. 횡단 매트로이드의 마이너에 관한 출처의 문장이 뒤바뀐 것을 원문에서 확인했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 독립과 종속은 [[matroid]], 기저와 $r(M)$은 [[bases-of-a-matroid|매트로이드의 기저]], 회로는 [[circuits-of-a-matroid|매트로이드의 회로]], 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 플랫은 [[closure-in-a-matroid|매트로이드의 폐포와 플랫]], 쌍대고리는 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]], 쌍대 매트로이드 $M^{*}$는 [[dual-matroid|쌍대 매트로이드]]의 것이다. 그래프와 $G - D$, 연결 성분 전체의 집합 $\mathcal{C}_G$는 [[graph|그래프]], [[subgraph|부분그래프]], [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이고, 그래프 매트로이드 $M(G)$는 [[graphic-matroid|그래프 매트로이드]]의 것이다. 아래에서 $M$은 매트로이드이고 $E$는 $M$의 바탕 집합이다.

**초평면과 쌍대회로.** $M$의 플랫 $H$가 $r_M(H) = r(M) - 1$이면 $H$를 $M$의 **초평면**(hyperplane)이라 한다. $M^{*}$의 회로를 $M$의 **쌍대회로**(cocircuit)라 한다. 매트로이드의 초평면은 $E$의 부분집합이며, 벡터공간이나 $\mathbb{R}^n$의 초평면과 다른 말이다.

다음이 성립한다. 아래에서 $D \subseteq E$이다.

1. (기저와 만나는 집합) 다음 조건은 서로 같다: $D$가 $M^{*}$에서 종속이다. $M$의 모든 기저 $B$에서 $D \cap B \ne \emptyset$이다. $r_M(E - D) < r_M(E)$이다.
2. (초평면의 여집합) $D$가 $M$의 쌍대회로인 것은 정확히 $E - D$가 $M$의 초평면일 때이다.
3. (회로와의 교집합) $C$가 $M$의 회로이고 $D$가 $M$의 쌍대회로이면 $|C \cap D| \ne 1$이다.
4. (그래프) $G = (V, E)$가 그래프이고 $M = M(G)$라 하자. $D$가 $M(G)$의 쌍대회로인 것은 정확히 $|\mathcal{C}_{G - D}| > |\mathcal{C}_G|$이고 모든 $e \in D$에서 $|\mathcal{C}_{G - (D - \{e\})}| = |\mathcal{C}_G|$일 때이다.
5. (작은 경우) $r(M) = 0$이면 $M$에는 초평면도 쌍대회로도 없다. $e \in E$에 대하여 $\{e\}$가 쌍대회로인 것은 정확히 $e$가 $M$의 쌍대고리일 때이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Matroids, independent and dependent sets, bases and $r(M)$, circuits, the rank $r_M$, flats, coloops and the dual matroid $M^{*}$ are as in their entries. Graphs, $G - D$ and the set $\mathcal{C}_G$ of all connected components are as in the entries on graphs, and the graphic matroid $M(G)$ is as in the entry on graphic matroids. Below, $M$ is a matroid and $E$ is its ground set.

**Hyperplanes and cocircuits.** A flat $H$ of $M$ with $r_M(H) = r(M) - 1$ is called a **hyperplane** of $M$. A circuit of $M^{*}$ is called a **cocircuit** of $M$. A hyperplane of a matroid is a subset of $E$, and the word has a different meaning from a hyperplane of a vector space or of $\mathbb{R}^n$.

The following hold. Below, $D \subseteq E$.

1. (Sets meeting the bases) The following conditions are equivalent: $D$ is dependent in $M^{*}$. $D \cap B \ne \emptyset$ for every basis $B$ of $M$. $r_M(E - D) < r_M(E)$.
2. (Complements of hyperplanes) $D$ is a cocircuit of $M$ exactly when $E - D$ is a hyperplane of $M$.
3. (Intersection with a circuit) If $C$ is a circuit of $M$ and $D$ is a cocircuit of $M$, then $|C \cap D| \ne 1$.
4. (Graphs) Let $G = (V, E)$ be a graph and $M = M(G)$. Then $D$ is a cocircuit of $M(G)$ exactly when $|\mathcal{C}_{G - D}| > |\mathcal{C}_G|$ and $|\mathcal{C}_{G - (D - \{e\})}| = |\mathcal{C}_G|$ for every $e \in D$.
5. (Small cases) If $r(M) = 0$, then $M$ has neither hyperplanes nor cocircuits. For $e \in E$, the set $\{e\}$ is a cocircuit exactly when $e$ is a coloop of $M$.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7) and (L1)–(L3).
:::

## 직관

어떤 기저도 피해 갈 수 없는 원소의 모임을 생각합니다. 그것을 모두 없애면 남은 것으로는 기저를 만들 수 없습니다. 이런 모임 가운데 군더더기가 없는 것이 쌍대회로입니다. 그래프로 말하면 지웠을 때 그래프가 끊어지는 변의 모임이고, 그 가운데 어느 변 하나라도 되살리면 다시 이어지는 것입니다.

남은 쪽에서 보면 초평면이 됩니다. 기저를 품지 못하면서 되도록 큰 집합은 랭크가 하나 모자란 플랫입니다. 원소를 하나라도 더하면 랭크가 가득 찹니다. 벡터의 경우 초평면은 차원이 하나 작은 부분공간 안에 든 벡터의 모임이고, 쌍대회로는 그 부분공간 밖에 있는 벡터의 모임입니다.

회로와 쌍대회로가 한 원소에서만 만날 수 없다는 것은 그래프에서 쉽게 보입니다. 꼭짓점을 두 편으로 가르는 변들이 있을 때, 사이클은 한 편에서 떠나 다른 편으로 갔으면 돌아와야 하므로 가르는 변을 한 번만 지날 수는 없습니다.

## 증명

:::idea
(1)은 쌍대에서 독립인 조건을 뒤집은 것이다. 쌍대회로는 이 조건을 만족하는 집합 가운데 극소인 것이므로 여집합은 $r_M(H) < r_M(E)$인 집합 가운데 극대인 것이고, 그것이 초평면이다. (3)은 회로의 한 원소가 나머지의 폐포에 든다는 것에서 나온다.
:::

:::hint
$D$가 쌍대회로이고 $e \in D$이면 $r_M((E - D) \cup \{e\})$는 얼마입니까?
:::

:::hint
$C \cap D = \{e\}$라면 $C$의 나머지 원소는 모두 초평면 $E - D$에 있습니다. $e$는 어디에 있어야 합니까?
:::

:::proof
**(1)의 증명.** [[dual-matroid|쌍대 매트로이드]]의 (1)에 의해 $D$가 $M^{*}$에서 독립인 것, $D \cap B = \emptyset$인 $M$의 기저 $B$가 있는 것, $r_M(E - D) = r_M(E)$인 것은 서로 같다. $r_M(E - D) \le r_M(E)$이므로 각각을 부정하면 세 조건을 얻는다.

**(2)의 증명.** $H = E - D$라 하자.

*$D$가 쌍대회로라 하자.* 회로는 공집합이 아니므로 $e \in D$가 있다. (1)에 의해 $r_M(H) < r_M(E)$이다. $e \in D$이면 $D - \{e\}$는 $M^{*}$에서 독립이므로 (1)에 의해 $r_M(H \cup \{e\}) = r_M(E)$이다. $r_M(H \cup \{e\}) \le r_M(H) + 1$이므로 $r_M(H) = r_M(E) - 1$이고, 모든 $e \in E - H$에서 $r_M(H \cup \{e\}) = r_M(H) + 1$이다. [[closure-in-a-matroid|매트로이드의 폐포와 플랫]]의 (4)의 (i)에 의해 $H$는 플랫이고, 따라서 초평면이다.

*$H$가 초평면이라 하자.* $r_M(H) < r_M(E)$이므로 (1)에 의해 $D$는 $M^{*}$에서 종속이다. $e \in D$이면 같은 (4)의 (i)에 의해 $r_M(H \cup \{e\}) = r_M(H) + 1 = r_M(E)$이므로 $D - \{e\}$는 $M^{*}$에서 독립이다. $D$와 다른 $D$의 부분집합은 어떤 $D - \{e\}$의 부분집합이므로 독립이다. 곧 $D$는 $M^{*}$의 회로이다.

**(3)의 증명.** $C \cap D = \{e\}$라고 가정하고 $H = E - D$라 하자. $e \notin H$이고 $e \in C \subseteq H \cup \{e\}$이므로 [[closure-in-a-matroid|매트로이드의 폐포와 플랫]]의 (3)의 (iii)에 의해 $e \in \operatorname{cl}_M(H)$이다. (2)에 의해 $H$는 플랫이므로 $e \in H$가 되어 모순이다.

**(4)의 증명.** $D$가 $M^{*}$의 회로인 것은 $D$가 $M^{*}$에서 종속이고 모든 $e \in D$에서 $D - \{e\}$가 $M^{*}$에서 독립인 것과 같다. [[graphic-matroid|그래프 매트로이드]]의 (1)에 의해 $A \subseteq E$에 대하여
$$
\begin{aligned}
&r_M(E) - r_M(E - A) \\
&\quad = |\mathcal{C}_{G - A}| - |\mathcal{C}_G|
\end{aligned}
$$
이다. (1)에 의해 $A$가 $M^{*}$에서 종속인 것은 이 수가 양수인 것이고 독립인 것은 이 수가 $0$인 것이다. $A = D$와 $A = D - \{e\}$에 쓰면 된다.

**(5)의 증명.** $r(M) = 0$이면 랭크가 $-1$인 플랫은 없으므로 초평면이 없고, (2)에 의해 쌍대회로도 없다. $\{e\}$가 $M^{*}$의 회로인 것은 $e$가 $M^{*}$의 고리인 것이고([[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 (1)), [[dual-matroid|쌍대 매트로이드]]의 (4)의 (ii)에 의해 $e$가 $M$의 쌍대고리인 것이다.
:::

## 예시와 반례

:::example[균등 매트로이드]
$k \ge 1$일 때 $U_{k,n}$의 초평면은 크기가 $k - 1$인 부분집합이고, 쌍대회로는 크기가 $n - k + 1$인 부분집합입니다. $U_{2,4}$에서는 초평면이 원소 하나짜리 넷이고 쌍대회로가 원소 셋짜리 넷입니다.
:::

:::example[꼭짓점이 넷인 완전그래프]
$M(K_4)$의 초평면은 랭크가 $2$인 플랫으로, 삼각형의 변 셋으로 된 것이 $4$개, 만나지 않는 두 변으로 된 것이 $3$개입니다. 여집합인 쌍대회로는 한 꼭짓점에 붙은 변 셋이 $4$개, 꼭짓점을 둘씩 가르는 변 넷이 $3$개입니다. 앞의 것은 꼭짓점 하나를 떼어 내고 뒤의 것은 그래프를 두 꼭짓점씩으로 나눕니다.
:::

:::counterexample[끊어 놓지만 쌍대회로는 아닌 집합]
꼭짓점 $1, 2, 3$을 차례로 이은 그래프에서 두 변을 모두 지우면 연결 성분이 $3$개가 됩니다. 그러나 변 하나만 지워도 이미 끊어지므로 두 변의 집합은 쌍대회로가 아닙니다. 쌍대회로는 변 하나짜리 둘입니다. 연결 성분이 늘어난다는 것만으로는 모자라고 더 줄일 수 없어야 합니다.
:::

## 확인 질문

:::check[회로와 쌍대회로가 만나지 않을 수 있는가?]
있습니다. (3)이 막는 것은 원소를 정확히 $1$개 함께 갖는 경우뿐입니다. $K_4$에서 꼭짓점 $4$에 붙은 변 셋은 쌍대회로이고, 꼭짓점 $1, 2, 3$의 삼각형은 회로이며, 둘은 서로소입니다.
:::

:::check[$M$의 쌍대회로의 여집합이 기저를 품을 수 있는가?]
없습니다. 쌍대회로는 모든 기저와 만나므로 여집합은 어떤 기저도 품지 않습니다. 여집합은 랭크가 하나 모자란 초평면입니다.
:::
