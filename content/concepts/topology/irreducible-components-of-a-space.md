---
title: 위상공간의 기약 성분
title_en: Irreducible Components of a Topological Space
aliases: [위상공간의 기약 성분, 닫힌집합의 극소 조건, 뇌터 위상공간, 기약 닫힌집합으로의 분해, irreducible component, minimal condition on closed subsets, Noetherian topological space, decomposition into irreducible closed subsets]
kind: theorem
field: topology
msc: ["54D05", "14A10"]
level: undergrad
summary: 닫힌집합으로 이루어진 공집합이 아닌 집합마다 극소 원소가 있는 공간은, 서로 포함하지 않는 기약인 닫힌집합 유한 개의 합집합으로 한 가지로만 나타난다. 그 조각이 기약 성분이며, 열린 부분집합의 기약 성분과 콤팩트성도 함께 다룬다.
requires: [family-of-sets, finite-set, well-ordering-principle, mathematical-induction, bounds-in-a-partially-ordered-set, topological-space, closed-set, interior-and-closure, dense-subset, subspace-topology, compact-space, irreducible-topological-space]
proof: full
sources:
  - ref: stacks-project-topology
    loc: "절 Irreducible components, Definition 004V 의 (2), topology.tex:854–863; Lemma 004W, topology.tex:885–922; Lemma 0G2Y, topology.tex:924–946; 절 Noetherian topological spaces, Definition 0051, topology.tex:1243–1250; Lemma 0052, topology.tex:1252–1301; Lemma 0053, topology.tex:1327–1350; 절 Quasi-compact spaces and maps, Lemma 04ZA, topology.tex:1931–1952; Lemma 02I4 의 증명, topology.tex:1503–1519"
    checked: original
    note: "출처는 줄어드는 닫힌집합의 사슬이 멈춘다는 조건으로 Noetherian 을 정의하고, 이 항목은 공집합이 아닌 집합족마다 극소 원소가 있다는 조건을 쓴다. 기약 성분의 정의는 Definition 004V 의 (2)와 같다. (1)과 (2)의 유한 개라는 것은 Lemma 0052 의 (1)과 (2)이고, 그 (3)은 기약 성분마다 공집합이 아닌 열린집합을 포함한다는 것으로 (4)에 들어 있다. (3)은 Lemma 0G2Y, (6)은 Lemma 04ZA, (7)은 Lemma 0053 에 해당한다. Lemma 0G2Y 는 어느 X_i 도 나머지의 합집합에 포함되지 않는다고 가정하고, 이 항목은 둘씩 포함하지 않는다고 가정한다. 기약인 닫힌집합에서는 두 가정이 같다. Lemma 004W 는 아무 공간에서나 기약 부분집합이 기약 성분에 포함됨을 극대인 사슬을 잡아 보이고, 이 항목의 (3)은 유한 집합족 𝒞 가 있을 때만 말하므로 사슬을 쓰지 않는다. Lemma 04ZA 와 0053 의 증명은 줄어드는 닫힌집합의 열로 논하고, 이 항목은 극소 원소를 잡는다. Lemma 02I4 의 증명은 열린집합 U 의 기약인 닫힌집합과, U 와 만나는 X 의 기약인 닫힌집합이 폐포를 잡아 하나씩 짝지어진다고 적는다. (5)는 그 가운데 극대인 것에 관한 말이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절 Irreducible components. Dimension theory. Projective spaces. Algebraic varieties, Theorem 3.2 와 증명 (p.8)"
    checked: original
    note: "출처는 복소수체 위의 대수적 집합에 대하여 (2)의 분해와 유일성을 말한다. 존재는 계속 나누면 진부분집합으로 줄어드는 무한 사슬이 생긴다는 것으로, 유일성은 기약인 조각이 다른 분해의 어느 조각에 포함된다는 것으로 보인다. 이 항목의 (3)의 증명이 뒤의 것과 같은 생각이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$(X, \mathcal{T})$가 [[topological-space|위상공간]]이라 하자. 닫힌집합은 [[closed-set]], 폐포 $\overline{A}$는 [[interior-and-closure]], 기약과 기약 부분집합은 [[irreducible-topological-space|기약인 위상공간]]의 것이고, 집합족과 그 합집합은 [[family-of-sets]]의 것이다. 집합족의 극대 원소와 극소 원소는 포함관계에 관한 것이다([[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]). $X$의 부분집합에는 부분공간 위상을 준다.

**기약 성분.** $X$의 기약 부분집합 전체의 집합족의 극대 원소를 $X$의 **기약 성분**(irreducible component)이라 한다. $A \subseteq X$의 기약 성분은 위상공간 $A$의 기약 성분이다.

**극소 조건.** $X$가 **닫힌집합의 극소 조건**(minimal condition on closed subsets)을 갖는 것은 정확히 $X$의 닫힌집합으로 이루어진 공집합이 아닌 모든 집합족이 극소 원소를 가질 때이다. $A \subseteq X$가 이 조건을 갖는다는 것은 위상공간 $A$가 갖는다는 뜻이다.

다음이 성립한다.

1. (부분집합) $X$가 닫힌집합의 극소 조건을 가지면 $X$의 모든 부분집합도 그렇다.
2. (분해) $X$가 닫힌집합의 극소 조건을 가지면, 다음을 모두 만족하는 $X$의 유한 집합족 $\mathcal{C}$가 정확히 하나 있다: $\bigcup \mathcal{C} = X$이고, $\mathcal{C}$의 원소는 모두 $X$의 기약인 닫힌집합이며, $\mathcal{C}$의 서로 다른 두 원소는 어느 쪽도 다른 쪽에 포함되지 않는다.
3. (성분의 판정) $X$가 어떤 위상공간이든, (2)의 세 조건을 만족하는 유한 집합족 $\mathcal{C}$가 있으면 $\mathcal{C}$의 원소는 정확히 $X$의 기약 성분이고, $X$의 모든 기약 부분집합은 어느 기약 성분에 포함된다.

(4)와 (5)에서 $X$는 (2)의 세 조건을 만족하는 유한 집합족을 갖는 공간이고, $X_1, \dots, X_r$($r \ge 0$)은 $X$의 기약 성분을 겹치지 않게 모두 늘어놓은 것이다. 곧 $X = X_1 \cup \cdots \cup X_r$이고, $r = 0$인 것은 정확히 $X = \emptyset$일 때이다. $X$가 닫힌집합의 극소 조건을 가지면 이 가정이 성립한다.

4. (한 성분에만 드는 점) $1 \le i \le r$에 대하여 $X_i$에 들고 다른 기약 성분에 들지 않는 점 전체의 집합 $X_i^{\circ}$는 $X$의 공집합이 아닌 열린집합이고 $\overline{X_i^{\circ}} = X_i$이다. $i \ne j$이면 $X_i^{\circ} \cap X_j^{\circ} = \emptyset$이다.
5. (열린집합의 성분) $U$가 $X$의 열린집합이면, $U$의 기약 성분은 정확히 $X_i \cap U \ne \emptyset$인 $i$에 대한 $X_i \cap U$이다. 이때 $\overline{X_i \cap U} = X_i$이므로 서로 다른 $i$는 서로 다른 성분을 준다. $U$가 $X$에서 조밀한 것은 정확히 모든 $i$에서 $X_i \cap U \ne \emptyset$일 때이다.
6. (콤팩트) $X$가 닫힌집합의 극소 조건을 가지면 $X$의 모든 부분집합은 [[compact-space|콤팩트 부분집합]]이다.
7. (유한 합집합) $\mathcal{A}$가 $X$의 유한 집합족이고 그 원소가 모두 닫힌집합의 극소 조건을 가지면, $\bigcup \mathcal{A}$도 닫힌집합의 극소 조건을 갖는다.
:::

:::english
Let $(X, \mathcal{T})$ be a topological space. Closed sets, the closure $\overline{A}$, irreducible spaces and irreducible subsets, and families of sets and their unions are those of the respective items. Maximal and minimal members of a family of sets are taken with respect to inclusion. Subsets of $X$ are given the subspace topology.

**Irreducible components.** A maximal member of the family of all irreducible subsets of $X$ is called an **irreducible component** of $X$. The irreducible components of $A \subseteq X$ are those of the topological space $A$.

**The minimal condition.** $X$ satisfies the **minimal condition on closed subsets** if and only if every nonempty family of closed subsets of $X$ has a minimal member. We say that $A \subseteq X$ satisfies this condition if the topological space $A$ does.

The following hold.

1. (Subsets) If $X$ satisfies the minimal condition on closed subsets, so does every subset of $X$.
2. (Decomposition) If $X$ satisfies the minimal condition on closed subsets, there is exactly one finite family $\mathcal{C}$ of subsets of $X$ satisfying all of the following: $\bigcup \mathcal{C} = X$, every member of $\mathcal{C}$ is an irreducible closed subset of $X$, and of two distinct members of $\mathcal{C}$ neither is contained in the other.
3. (Recognizing components) For any topological space $X$, if there is a finite family $\mathcal{C}$ satisfying the three conditions of (2), then the members of $\mathcal{C}$ are exactly the irreducible components of $X$, and every irreducible subset of $X$ is contained in some irreducible component.

In (4) and (5), $X$ is a space having a finite family that satisfies the three conditions of (2), and $X_1, \dots, X_r$ with $r \ge 0$ is a list of all irreducible components of $X$ without repetition. Thus $X = X_1 \cup \cdots \cup X_r$, and $r = 0$ if and only if $X = \emptyset$. This hypothesis holds if $X$ satisfies the minimal condition on closed subsets.

4. (Points in only one component) For $1 \le i \le r$, the set $X_i^{\circ}$ of all points that lie in $X_i$ and in no other irreducible component is a nonempty open subset of $X$, and $\overline{X_i^{\circ}} = X_i$. If $i \ne j$, then $X_i^{\circ} \cap X_j^{\circ} = \emptyset$.
5. (Components of an open set) If $U$ is an open subset of $X$, the irreducible components of $U$ are exactly the sets $X_i \cap U$ for those $i$ with $X_i \cap U \ne \emptyset$. For these $i$ we have $\overline{X_i \cap U} = X_i$, so distinct $i$ give distinct components. The set $U$ is dense in $X$ if and only if $X_i \cap U \ne \emptyset$ for all $i$.
6. (Compactness) If $X$ satisfies the minimal condition on closed subsets, every subset of $X$ is a compact subset.
7. (Finite unions) If $\mathcal{A}$ is a finite family of subsets of $X$, all of whose members satisfy the minimal condition on closed subsets, then $\bigcup \mathcal{A}$ satisfies the minimal condition on closed subsets.
:::

## 직관

자연수를 소수의 곱으로 나누듯이 공간을 기약인 조각으로 나누는 정리입니다. 나뉘는 조각이 있으면 나누고, 나뉜 것을 다시 나눕니다. 이 일이 끝나는 까닭은 닫힌집합이 끝없이 작아질 수 없기 때문입니다. 극소 조건이 바로 그것을 보장합니다. 자연수의 경우에는 약수가 끝없이 작아질 수 없다는 사실이 같은 일을 합니다.

극소 조건을 갖는 공간에는 엄격하게 줄어드는 닫힌집합의 무한 열이 없습니다. 그런 열이 있으면 그 항을 모은 집합족에 극소 원소가 없습니다. 많은 책은 이런 공간을 뇌터 공간이라 부릅니다.

(4)와 (5)는 성분이 서로 얼마나 떨어져 있는지 말해 줍니다. 두 성분은 만날 수 있지만, 만나는 점은 각 성분에서 아주 적습니다. 그 점을 빼도 폐포를 취하면 성분이 그대로 돌아옵니다. 그래서 열린집합 $U$로 창을 내어 들여다보면, 창에 걸린 성분은 잘린 채로 보이지만 어느 성분이었는지는 잃지 않습니다.

## 증명

:::idea
분해할 수 없는 닫힌집합이 있다면 그 가운데 극소인 것을 잡는다. 그것은 기약이 아니므로 더 작은 두 닫힌집합으로 나뉘고, 두 조각은 분해된다. 두 분해를 합치면 모순이다. 유일성은 기약인 집합이 닫힌집합 유한 개의 합집합에 포함되면 그 가운데 하나에 포함된다는 것에서 나온다.
:::

:::hint
(1) $A$에서 닫힌집합 $F$에는 $F = \overline{F} \cap A$라는 관계가 있습니다. 폐포들의 극소 원소를 잡아 보세요.
:::

:::hint
(7) 두 집합 $B$, $C$의 합집합이면, 먼저 $F \cap B$가 극소인 $F$만 모으고 그 안에서 $F \cap C$가 극소인 것을 잡아 보세요.
:::

:::proof
**1의 증명.** $A \subseteq X$이고 $\mathcal{S}$가 $A$에서 닫힌집합으로 이루어진 공집합이 아닌 집합족이라 하자. 폐포는 $X$에서 취한다. $F \in \mathcal{S}$이면 $A$에서의 폐포가 $\overline{F} \cap A$이므로([[subspace-topology|부분공간 위상]]의 (6)의 (i)) $F = \overline{F} \cap A$이다. $\{\overline{F} : F \in \mathcal{S}\}$의 극소 원소는 어떤 $F_0 \in \mathcal{S}$의 $\overline{F_0}$이다. $F \in \mathcal{S}$이고 $F \subseteq F_0$이면 $\overline{F} \subseteq \overline{F_0}$이므로 $\overline{F} = \overline{F_0}$이고, $A$와의 교집합을 취하면 $F = F_0$이다. 따라서 $F_0$은 $\mathcal{S}$의 극소 원소이다.

**3의 증명.** $A$가 $X$의 기약 부분집합이라 하자. $A \subseteq \bigcup \mathcal{C}$이고 $A \ne \emptyset$이므로 $\mathcal{C} \ne \emptyset$이고, [[irreducible-topological-space|기약인 위상공간]]의 (2)에 의해 $A \subseteq C$인 $C \in \mathcal{C}$가 있다. $A$가 기약 성분이면 극대이므로 $A = C \in \mathcal{C}$이다. 거꾸로 $C \in \mathcal{C}$라 하고 $C \subseteq A$인 기약 부분집합 $A$를 잡자. $A \subseteq C'$인 $C' \in \mathcal{C}$가 있고 $C \subseteq C'$이므로 $C = C'$, 따라서 $A = C$이다. 곧 $C$는 기약 성분이다.

**2의 증명.** 그런 집합족은 (3)에 의해 기약 성분 전체의 집합족이므로 많아야 하나이다. 있다는 것을 보이자. $X$의 기약인 닫힌집합으로 이루어진 유한 집합족의 합집합이 되는 닫힌집합을 이 증명에서 분해되는 집합이라 하자. 분해되지 않는 닫힌집합이 있다고 하고, 그 가운데 극소인 $F$를 잡는다. $\emptyset$은 빈 집합족의 합집합이므로 $F \ne \emptyset$이고, $F$가 기약이면 $\{F\}$의 합집합이므로 $F$는 기약이 아니다. 따라서 $F = F_1 \cup F_2$이고 $F_1 \ne F$, $F_2 \ne F$인 $F$에서 닫힌집합 $F_1$, $F_2$가 있다. $F$가 닫힌집합이므로 $F_1$, $F_2$는 $X$의 닫힌집합이다(부분공간 위상의 (3)의 (iii)). $F$가 극소이므로 둘은 분해되고, 두 집합족을 합치면 $F$도 분해되어 모순이다. 그러므로 $X$는 분해된다.

합집합이 $X$인, 기약인 닫힌집합으로 이루어진 유한 집합족 가운데 원소의 개수가 가장 작은 것 $\mathcal{C}$를 잡는다([[well-ordering-principle|정렬 원리]]의 (3)). $\mathcal{C}$의 서로 다른 두 원소 $C$, $C'$이 $C \subseteq C'$이면 $\mathcal{C}$에서 $C$를 빼도 합집합이 $X$이므로 개수가 가장 작다는 데 어긋난다. 따라서 $\mathcal{C}$는 세 조건을 만족한다.

**4의 증명.** $Y_i$를 $j \ne i$인 $X_j$ 전체의 합집합이라 하면 $Y_i$는 닫힌집합이다. $X = X_i \cup Y_i$이므로 $X_i^{\circ} = X_i - Y_i = X - Y_i$는 열린집합이다. $X_i^{\circ} = \emptyset$이라면 $X_i \subseteq Y_i$이다. $X_i \ne \emptyset$이므로 $r \ge 2$이고, 기약인 위상공간의 (2)에 의해 $X_i \subseteq X_j$인 $j \ne i$가 있어 모순이다. $X_i^{\circ} = X_i^{\circ} \cap X_i \ne \emptyset$이므로 기약인 위상공간의 (4)에 의해 $\overline{X_i^{\circ}} = \overline{X_i} = X_i$이다. 마지막 문장은 정의에서 나온다.

**5의 증명.** $X_i \cap U \ne \emptyset$이면 기약인 위상공간의 (4)에 의해 $X_i \cap U$는 기약이고 $\overline{X_i \cap U} = \overline{X_i} = X_i$이다. 이런 $i$에 대한 $X_i \cap U$ 전체의 집합족 $\mathcal{C}_U$는 유한하고 합집합이 $U$이며, 그 원소는 $U$에서 닫힌집합이다. $X_i \cap U \subseteq X_j \cap U$이면 폐포를 취하여 $X_i \subseteq X_j$, 곧 $i = j$이다. 따라서 $\mathcal{C}_U$는 공간 $U$에서 (2)의 세 조건을 만족하고, (3)에 의해 그 원소가 정확히 $U$의 기약 성분이다.

모든 $i$에서 $X_i \cap U \ne \emptyset$이면 $\overline{U}$는 모든 $\overline{X_i \cap U} = X_i$를 포함하므로 $\overline{U} = X$이다. $X_i \cap U = \emptyset$인 $i$가 있으면 (4)의 $X_i^{\circ}$는 $U$와 만나지 않는 공집합이 아닌 열린집합이므로, $U$는 닫힌집합 $X - X_i^{\circ}$에 포함되고 조밀하지 않다.

**6의 증명.** (1)에 의해 $X$가 콤팩트임을 보이면 된다. $\mathcal{U}$가 $X$의 열린 덮개라 하자. $\mathcal{U}$의 유한 부분족 $\mathcal{F}$에 대한 $X - \bigcup \mathcal{F}$ 전체의 집합족은 닫힌집합으로 이루어져 있고, $\mathcal{F} = \emptyset$일 때의 $X$를 원소로 가지므로 공집합이 아니다. 그 극소 원소를 $X - \bigcup \mathcal{F}_0$이라 하자. $x \in X - \bigcup \mathcal{F}_0$이 있으면 $x \in U$인 $U \in \mathcal{U}$가 있고, $X - \bigcup (\mathcal{F}_0 \cup \{U\})$는 $x$를 원소로 갖지 않는 더 작은 원소이므로 모순이다. 따라서 $\bigcup \mathcal{F}_0 = X$이다.

**7의 증명.** $\mathcal{A}$의 원소의 개수에 대한 [[mathematical-induction|귀납법]]을 쓴다. $\mathcal{A} = \emptyset$이면 $\bigcup \mathcal{A} = \emptyset$이고, 공간 $\emptyset$의 닫힌집합은 $\emptyset$뿐이므로 조건이 성립한다. 이제 $B, C \subseteq X$가 극소 조건을 가질 때 $A = B \cup C$도 그렇다는 것을 보이면 된다.

$\mathcal{S}$가 $A$에서 닫힌집합으로 이루어진 공집합이 아닌 집합족이라 하자. $F \in \mathcal{S}$이면 $F \cap B$는 $B$에서, $F \cap C$는 $C$에서 닫혀 있다(부분공간 위상의 (2)와 (4)). $\{F \cap B : F \in \mathcal{S}\}$의 극소 원소 $M$을 잡고 $\mathcal{S}_1 = \{F \in \mathcal{S} : F \cap B = M\}$으로 두면 $\mathcal{S}_1 \ne \emptyset$이다. $\{F \cap C : F \in \mathcal{S}_1\}$의 극소 원소는 어떤 $F_1 \in \mathcal{S}_1$의 $F_1 \cap C$이다. $F \in \mathcal{S}$이고 $F \subseteq F_1$이라 하자. $F \cap B \subseteq F_1 \cap B = M$이므로 $F \cap B = M$이고 $F \in \mathcal{S}_1$이다. $F \cap C \subseteq F_1 \cap C$이므로 $F \cap C = F_1 \cap C$이다. $F = (F \cap B) \cup (F \cap C) = F_1$이므로 $F_1$은 $\mathcal{S}$의 극소 원소이다.
:::

## 예시와 반례

:::example[점이 유한 개인 공간]
$X = \{1, 2, 3\}$에 위상 $\{\emptyset, \{1\}, \{3\}, \{1, 3\}, X\}$를 주면 닫힌집합은 $X$, $\{2, 3\}$, $\{1, 2\}$, $\{2\}$, $\emptyset$입니다. 기약 성분은 $\{1, 2\}$와 $\{2, 3\}$이고, 한 성분에만 드는 점의 집합은 각각 열린집합 $\{1\}$과 $\{3\}$입니다. 열린집합 $\{1\}$의 기약 성분은 $\{1, 2\} \cap \{1\} = \{1\}$ 하나입니다.
:::

:::example[여유한 위상]
여유한 위상을 준 집합은 극소 조건을 갖습니다. 집합족에 유한집합이 있으면 원소가 가장 적은 것이 극소이고, 없으면 그 원소는 전체 하나뿐입니다. 무한집합이면 전체가 기약이므로 성분이 하나이고, 유한집합이면 이산위상이므로 한 점 집합이 모두 성분입니다.
:::

:::counterexample[실수 직선]
보통 위상을 준 $\mathbb{R}$은 하우스도르프 공간이므로 기약 성분은 한 점 집합이고 무한히 많습니다. $[0, \frac{1}{m}]$($m \in \mathbb{N}$) 전체에는 극소 원소가 없으므로 극소 조건도 성립하지 않습니다.
:::

:::counterexample[열린집합이 아닌 부분집합의 성분]
(5)에서 $U$가 열린집합이라는 가정을 뺄 수 없습니다. 앞의 예 '점이 유한 개인 공간'에서 $\{2\}$는 두 성분과 모두 만나지만, 교집합은 둘 다 $\{2\}$이므로 서로 다른 성분을 주지 않습니다.
:::

## 확인 질문

:::check[(2)에서 서로 포함하지 않는다는 조건을 빼면 유일한가?]
아닙니다. $X$가 기약이고 $X$가 아닌 기약인 닫힌집합 $C$가 있으면 $\{X\}$와 $\{X, C\}$가 모두 나머지 두 조건을 만족합니다.
:::

:::check[기약 성분이 r 개인 공간에서 열린집합의 기약 성분은 몇 개까지 가능한가?]
많아야 $r$개입니다. (5)에 의해 $U$와 만나는 성분마다 하나씩 생깁니다. 공집합이 아닌 열린집합이면 하나 이상입니다.
:::
