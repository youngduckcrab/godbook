---
title: 연결 성분
title_en: Connected Components
aliases: [성분, 연결성분, connected component, component, 극대 연결 부분집합]
kind: definition
field: topology
msc: ["54D05"]
level: undergrad
summary: 위상공간의 점 x 를 원소로 갖는 연결 부분집합 전체의 합집합을 x 를 포함하는 연결 성분이라 한다. 연결 성분은 x 를 포함하는 가장 큰 연결 부분집합이고, 연결 성분 전체는 공간의 분할을 이루며, 연결 성분은 닫힌집합이다. 연결 성분은 공집합이 아닌 극대 연결 부분집합과 같고, 공간이 연결인 것은 공집합이거나 공간 자신이 연결 성분일 때이다.
requires: [set, subset, set-operations, power-set, cartesian-product, relation, equivalence-relation, equivalence-class, partition, equivalence-classes-form-a-partition, family-of-sets, topological-space, topology-examples, closed-set, interior-and-closure, subspace-topology, connected-space, union-of-connected-sets, connected-subsets-of-reals]
sources:
  - ref: fuglede-basic-topology
    loc: "Connected components and path-connected components 절: 첫 문단 (content/connectedness.tex:205), Proposition 과 증명 (207–217), Proposition props-of-conn-components 와 증명 (218–234); 연습문제 2.2 (content/exercises.tex:76)"
    checked: original
    note: "출처는 'x 와 y 를 함께 원소로 갖는 연결집합이 있다'는 관계 ∼ 가 동치관계임을 보이고(207–217), 그 동치류를 연결 성분이라 부른다. 이 항목은 x 를 원소로 갖는 연결 부분집합 전체의 합집합을 연결 성분으로 정의하고, 그것이 출처의 동치류와 같다는 것을 (3)으로 증명한다. 동치관계의 증명에서 반사성에 한 점 집합의 연결을, 추이성에 공통점이 있는 두 연결집합의 합집합을 쓰는 것은 출처(212, 216)와 같다. (4)는 출처 props-of-conn-components 의 (i)이고, 출처는 동치류에 대해 늘 참이라는 말로 증명을 대신한다(229). (1)의 '가장 큰'은 출처 (ii)(연결인 Y 는 어떤 C_i 에 든다)와 (iii)(C_i 는 연결)을 합친 것이다. 출처의 (iii)의 증명(231)은 C_i 의 점 y 마다 x, y 를 품는 연결집합 A_y 를 하나씩 두고 C_i = ⋃ A_y 로 쓴다. 이 항목은 정의의 집합족이 조건으로 정한 것이어서 점마다 집합을 고르지 않는다. (5)의 증명(폐포가 연결이고 x 를 품으므로 성분에 든다)은 출처(233)와 같다. (6), (7), (8)은 출처에 명제로 없다(검색어 'maximal', 'component', 'subspace' 로 connectedness.tex 전체를 찾았다). 출처는 공집합을 연결공간으로 보는 정의(8–10)를 쓰지만 X = ∅ 인 경우를 따로 말하지 않는다. 예시 '네 점 위의 위상의 연결 성분'은 출처 연습문제 2.2(exercises.tex:76: 세 점 위의 위상 {∅, {a, b}, {c}, X} 에서 X 가 연결인지 묻는다)와 같은 종류의 물음을 네 점 위의 위상에서 성분까지 구한 것이다."
  - ref: stacks-project-topology
    loc: "Connected components 절 (Section 004R): Definition 004S (topology.tex:623–633)와 그 뒤 문장 (636), Lemma 004T 와 증명 (657–703)"
    checked: original
    note: "출처는 연결공간이 공집합이 아니기를 요구하고(Definition 004S (1), 636줄 'The empty space is not connected.'), 연결 성분을 극대인 연결 부분집합으로 정의한다(Definition 004S (2)). 이 사이트는 위상수학 입문의 연결공간을 따라 공집합도 연결공간으로 보므로, X = ∅ 이면 ∅ 자신이 극대인 연결 부분집합이지만 점이 없어 연결 성분은 없다. 그래서 (6)은 공집합이 아니라는 조건을 붙여 출처의 정의와 이 항목의 정의가 같다는 것을 진술한다. 출처 Lemma 004T 의 (1)(연결집합의 폐포는 연결)은 위상수학 입문의 union-of-connected-sets (3)이고, (2)(성분은 닫혀 있다)는 이 항목의 (5)이다. 출처 (3)은 모든 연결 부분집합이 하나뿐인 성분에 든다고 적고, 그 증명(687–690)은 공집합이 아닌 연결 부분집합 W 에 대해 W 를 품는 연결 부분집합 전체의 합집합이 성분임을 보인다. 이 사이트에서는 공집합도 연결 부분집합이고 모든 성분에 포함되므로, 하나뿐이라는 것은 공집합이 아닌 연결 부분집합에서만 성립한다(이 항목의 (2)와 (4)). 출처 (4)는 이 항목의 (4)이다. 출처가 x 를 품는 연결 부분집합 전체의 합집합을 쓰는 것(687–694, W = {x})은 이 항목의 정의와 같은 집합이다. 출처는 (2)에 '반드시 열려 있지는 않다'를 붙이고 무한 곱 ∏{0, 1} 을 예로 들지만(699–702), 이 사이트에는 임의 개수의 곱이 없어 그 예는 쓰지 않는다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(공집합인 공간과 Stacks 의 약속 차이, ℝ 의 열린집합의 성분의 꼴, 성분을 점마다 고르지 않는 정의). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간, 열린집합, 열린집합의 국소 판정은 [[topological-space]]의 것이고, 닫힌집합은 [[closed-set]]의 것이며, 폐포 $\overline{A}$는 [[interior-and-closure]]의 것이다. 연결공간과 연결 부분집합은 [[connected-space|연결공간]]의 것이고, 그 정의에서 공집합은 연결공간이다. 부분공간 위상 $\mathcal{T}|_Y$는 [[subspace-topology]]의 것이다. 집합족과 그 합집합, 조건으로 정한 부분집합, 식으로 정한 집합족은 [[family-of-sets]]의 것이고, 동치관계, 동치류 $[x]$, 분할은 [[equivalence-relation]], [[equivalence-class]], [[partition]]의 것이다. 아래에서 $(X, \mathcal{T})$는 위상공간이다.

**연결 성분.** $x$가 $X$의 점일 때, $x$를 원소로 갖는 $X$의 연결 부분집합 전체의 집합족
$$
\begin{aligned} & \{A \in \mathscr{P}(X) : A \text{는 } X \text{의} \\ & \quad \text{연결 부분집합이고 } x \in A\} \end{aligned}
$$
의 합집합을 **$x$를 포함하는 연결 성분**(connected component containing $x$)이라 한다. 이 집합족은 조건으로 정한 $\mathscr{P}(X)$의 부분집합이므로 $X$의 집합족이고, 그 합집합은 $X$의 부분집합이다. $X$의 부분집합 $C$가 $X$의 **연결 성분**(connected component)인 것은 정확히 $C$가 $x$를 포함하는 연결 성분인 점 $x \in X$가 있을 때이다. 점 $x$마다 $x$를 포함하는 연결 성분이 하나로 정해지므로, **$X$의 연결 성분 전체의 집합**은 $x \in X$마다 그 연결 성분을 둔 식으로 정한 $X$의 집합족이다. 공간을 밝혀야 할 때는 "$X$에서 $x$를 포함하는 연결 성분"이라 쓰고, 문맥이 분명하면 "연결 성분"을 "성분"으로 줄여 쓴다.

다음이 성립한다.

1. (가장 큰 연결 부분집합) $x \in X$이고 $C$가 $x$를 포함하는 연결 성분이면, $x \in C$이고 $C$는 $X$의 연결 부분집합이며, $x$를 원소로 갖는 $X$의 연결 부분집합 $A$는 모두 $A \subseteq C$를 만족한다.
2. (만나는 성분에 들어간다) $C$가 $X$의 연결 성분이고 $A$가 $X$의 연결 부분집합이며 $A \cap C \ne \emptyset$이면 $A \subseteq C$이다.
3. (같은 성분에 드는 두 점) $x$, $y$가 $X$의 점이고 $C$, $D$가 각각 $x$, $y$를 포함하는 연결 성분이면 다음 셋은 서로 같은 말이다.
   - (a) $y \in C$이다.
   - (b) $C = D$이다.
   - (c) $x$와 $y$를 둘 다 원소로 갖는 $X$의 연결 부분집합이 있다.

   또 (c)로 정한 $X$ 위의 관계
   $$
   \begin{aligned} & R = \{(x, y) \in X \times X : \\ & \quad x \text{와 } y \text{를 둘 다 원소로 갖는} \\ & \quad X \text{의 연결 부분집합이 있다}\} \end{aligned}
   $$
   는 동치관계이고, $x \in X$의 $R$에 대한 동치류 $[x]$는 $x$를 포함하는 연결 성분이다.
4. (분할) $X$의 연결 성분 전체의 집합은 $X$의 분할이다. 곧 연결 성분은 공집합이 아니고, $X$의 모든 점은 어떤 연결 성분에 속하며, 서로 다른 두 연결 성분은 만나지 않는다. 따라서 점 $x \in X$를 원소로 갖는 연결 성분은 $x$를 포함하는 연결 성분 하나뿐이다. $X = \emptyset$이면 연결 성분 전체의 집합은 $\emptyset$이다.
5. (닫혀 있다) $X$의 연결 성분은 $X$의 닫힌집합이다.
6. (극대 연결 부분집합) $C \subseteq X$가 $X$의 연결 성분인 것은 정확히 다음 세 조건이 모두 성립할 때이다.
   - (i) $C \ne \emptyset$이다.
   - (ii) $C$는 $X$의 연결 부분집합이다.
   - (iii) $B$가 $X$의 연결 부분집합이고 $C \subseteq B$이면 $B = C$이다.
7. (연결공간) $X$가 연결공간인 것은 정확히 $X = \emptyset$이거나 $X$ 자신이 $X$의 연결 성분일 때이다. $X \ne \emptyset$이면 이것은 $X$의 연결 성분 전체의 집합이 $\{X\}$라는 것과 같다.
8. (부분공간의 연결 성분) $Y \subseteq X$에 부분공간 위상 $\mathcal{T}|_Y$를 주고 $y \in Y$라 하자. 위상공간 $(Y, \mathcal{T}|_Y)$에서 $y$를 포함하는 연결 성분을 "**$Y$에서 $y$를 포함하는 연결 성분**"이라 한다. 그것은 $y$를 원소로 갖고 $Y$에 포함되는 $X$의 연결 부분집합 전체의 합집합이고, $X$에서 $y$를 포함하는 연결 성분에 포함된다.
:::

:::english
Topological spaces, open sets and the local criterion for open sets are as in the entry on topological spaces, closed sets are as in the entry on closed sets, and the closure $\overline{A}$ is as in the entry on interior and closure. Connected spaces and connected subsets are as in the entry on connected spaces, where the empty set is a connected space. The subspace topology $\mathcal{T}|_Y$ is as in the entry on the subspace topology. Families of sets with their unions, subsets defined by a condition and families defined by a formula are as in the entry on families of sets, and equivalence relations, equivalence classes $[x]$ and partitions are as in the corresponding entries. Below, $(X, \mathcal{T})$ is a topological space.

**Connected components.** For a point $x$ of $X$, the union of the family of all connected subsets of $X$ having $x$ as an element,
$$
\begin{aligned} & \{A \in \mathscr{P}(X) : A \text{ is a connected} \\ & \quad \text{subset of } X \text{ and } x \in A\}, \end{aligned}
$$
is called the **connected component containing $x$**. This family is a subset of $\mathscr{P}(X)$ defined by a condition, hence a family of subsets of $X$, and its union is a subset of $X$. A subset $C$ of $X$ is a **connected component** of $X$ exactly when there is a point $x \in X$ such that $C$ is the connected component containing $x$. Since each point $x$ determines the connected component containing it, **the set of all connected components of $X$** is the family of subsets of $X$ defined by the formula assigning to each $x \in X$ its connected component. When the space must be named we say "the connected component of $X$ containing $x$", and when the context is clear we shorten "connected component" to "component".

The following hold.

1. (Largest connected subset) If $x \in X$ and $C$ is the connected component containing $x$, then $x \in C$, $C$ is a connected subset of $X$, and every connected subset $A$ of $X$ with $x \in A$ satisfies $A \subseteq C$.
2. (Contained in the component it meets) If $C$ is a connected component of $X$, $A$ is a connected subset of $X$ and $A \cap C \ne \emptyset$, then $A \subseteq C$.
3. (Two points in the same component) If $x$, $y$ are points of $X$ and $C$, $D$ are the connected components containing $x$ and $y$ respectively, then the following three are equivalent.
   - (a) $y \in C$.
   - (b) $C = D$.
   - (c) There is a connected subset of $X$ having both $x$ and $y$ as elements.

   Moreover, the relation on $X$ defined by (c),
   $$
   \begin{aligned} & R = \{(x, y) \in X \times X : \\ & \quad \text{there is a connected subset} \\ & \quad \text{of } X \text{ having both } x \text{ and } y \\ & \quad \text{as elements}\}, \end{aligned}
   $$
   is an equivalence relation, and the equivalence class $[x]$ of $x \in X$ under $R$ is the connected component containing $x$.
4. (Partition) The set of all connected components of $X$ is a partition of $X$. That is, connected components are nonempty, every point of $X$ belongs to some connected component, and two distinct connected components do not meet. Hence the only connected component having a point $x \in X$ as an element is the connected component containing $x$. If $X = \emptyset$, the set of all connected components is $\emptyset$.
5. (Closed) Every connected component of $X$ is a closed subset of $X$.
6. (Maximal connected subsets) A subset $C \subseteq X$ is a connected component of $X$ exactly when all of the following three conditions hold.
   - (i) $C \ne \emptyset$.
   - (ii) $C$ is a connected subset of $X$.
   - (iii) If $B$ is a connected subset of $X$ and $C \subseteq B$, then $B = C$.
7. (Connected spaces) $X$ is a connected space exactly when $X = \emptyset$ or $X$ itself is a connected component of $X$. If $X \ne \emptyset$, this is the same as saying that the set of all connected components of $X$ is $\{X\}$.
8. (Components of a subspace) Give $Y \subseteq X$ the subspace topology $\mathcal{T}|_Y$ and let $y \in Y$. The connected component containing $y$ in the topological space $(Y, \mathcal{T}|_Y)$ is called "**the connected component of $Y$ containing $y$**". It is the union of all connected subsets of $X$ that have $y$ as an element and are contained in $Y$, and it is contained in the connected component of $X$ containing $y$.
:::

## 직관

연결 성분은 공간을 "한 덩어리"인 조각들로 나눈 것입니다. 점 $x$에서 출발해 $x$와 함께 한 덩어리를 이룰 수 있는 점을 모두 모으면 $x$가 속한 조각이 됩니다. 정의는 이것을 그대로 옮겨, $x$를 품는 연결 부분집합을 모두 모아 합집합을 취합니다. 그 연결 부분집합들은 모두 $x$를 함께 품으므로 [[union-of-connected-sets|공통점이 있는 연결집합의 합집합]]에 의해 합집합도 연결이고, 그래서 연결 성분은 $x$를 품는 연결 부분집합 가운데 가장 큰 것입니다((1)).

비유하자면 연결 성분은 섬입니다. 바다 위의 땅을 섬으로 나누면 땅의 모든 점은 정확히 한 섬에 속하고, 두 섬은 겹치지 않습니다. 이것이 (4)의 분할입니다. "한 점이 속한 섬"이 $x$를 포함하는 연결 성분에, "섬 안에서는 끊기지 않고 걸어 다닐 수 있다"가 성분이 연결이라는 것에, "섬보다 큰 땅덩이는 바다로 끊긴다"가 (6)의 극대성에 맞습니다. 비유가 맞지 않는 곳도 있습니다. 위상공간에서는 한 점짜리 섬이 무수히 많을 수 있고, 섬이 열린집합이 아닐 수도 있습니다.

$x$와 $y$가 같은 성분에 든다는 것은 둘을 함께 품는 연결 부분집합이 있다는 것과 같습니다((3)). 그래서 연결 성분은 "같은 연결 부분집합에 함께 들 수 있다"는 동치관계의 동치류이기도 합니다. 공집합인 공간에는 점이 없으므로 연결 성분이 없고, 공집합이 아닌 연결공간에서는 공간 전체가 유일한 연결 성분입니다((7)).

## 성질의 증명

:::proof
아래에서 "연결 (2)"처럼 쓴 것은 [[connected-space]]의 번호이고, "합집합 (1)"은 [[union-of-connected-sets]]의 번호, "집합족 (1)"은 [[family-of-sets]]의 번호이다. 점 $x \in X$에 대하여 정의의 집합족을 $\mathcal{A}_x$로, 그 합집합인 $x$를 포함하는 연결 성분을 $K_x$로 이 증명 안에서만 쓴다. [[family-of-sets]]의 조건으로 정한 부분집합의 정의에 의해, 집합 $A$가 $\mathcal{A}_x$의 원소인 것은 정확히 $A \subseteq X$이고 $A$가 $X$의 연결 부분집합이며 $x \in A$일 때이다. 따라서 $X$의 부분집합 $C$가 $X$의 연결 성분인 것은 정확히 $C = K_x$인 $x \in X$가 있을 때이다.

**(1).** $x \in X$라 하자. 연결 (5)의 (i)에 의해 $\{x\}$는 $X$의 연결 부분집합이고 $x \in \{x\}$이므로 $\{x\} \in \mathcal{A}_x$이다. 집합족 (1)에 의해 $\{x\} \subseteq \bigcup \mathcal{A}_x = K_x$이고, $x \in K_x$이다. $\mathcal{A}_x$의 원소는 모두 $X$의 연결 부분집합이고 모두 $x$를 원소로 가지므로, 합집합 (1)에 의해 $K_x = \bigcup \mathcal{A}_x$는 $X$의 연결 부분집합이다. 끝으로 $A$가 $X$의 연결 부분집합이고 $x \in A$이면 $A \in \mathcal{A}_x$이므로 집합족 (1)에 의해 $A \subseteq K_x$이다.

**(2).** $C = K_x$인 $x \in X$가 있다. $A \cap C \ne \emptyset$이고, (1)에 의해 $C$는 $X$의 연결 부분집합이므로 합집합 (2)에 의해 $A \cup C$는 $X$의 연결 부분집합이다. (1)에 의해 $x \in C \subseteq A \cup C$이므로, (1)의 마지막 문장을 $A \cup C$에 쓰면 $A \cup C \subseteq K_x = C$이다. 따라서 $A \subseteq A \cup C \subseteq C$이다.

**(3).** $C = K_x$, $D = K_y$이다.

(a)이면 (c). (1)에 의해 $C$는 $X$의 연결 부분집합이고 $x \in C$이며, (a)에 의해 $y \in C$이다.

(c)이면 (b). $A$가 $X$의 연결 부분집합이고 $x \in A$, $y \in A$라 하자. (1)에 의해 $A \subseteq C$이고 $A \subseteq D$이다. 그러면 $y \in A \subseteq C$이고, (1)에 의해 $y \in D$이므로 $y \in C \cap D$이다. $D$는 (1)에 의해 $X$의 연결 부분집합이고 $D \cap C \ne \emptyset$이며 $C$는 $X$의 연결 성분이므로, (2)에 의해 $D \subseteq C$이다. 같은 방법으로 $x \in A \subseteq D$이고 $x \in C$이므로 $C \cap D \ne \emptyset$이고, (2)를 $C$와 성분 $D$에 쓰면 $C \subseteq D$이다. 따라서 $C = D$이다.

(b)이면 (a). (1)에 의해 $y \in D$이고 $D = C$이므로 $y \in C$이다.

관계 $R$. $R$은 $X \times X$의 부분집합이므로 [[relation]]의 정의에 의해 $X$ 위의 관계이고, $X$의 점 $x$, $y$에 대하여 $x R y$인 것은 정확히 (c)가 성립할 때이다. $x \in X$이면 $\{x\}$는 $x$를 원소로 갖는 연결 부분집합이므로(연결 (5)의 (i)) $x R x$이다. $x R y$이면 $x$, $y$를 둘 다 원소로 갖는 연결 부분집합은 $y$, $x$를 둘 다 원소로 가지므로 $y R x$이다. $x R y$이고 $y R z$이면 위에서 보인 "(c)이면 (b)"에 의해 $K_x = K_y$이고 $K_y = K_z$이므로 $K_x = K_z$이다. (1)에 의해 $z \in K_z = K_x$이므로 "(a)이면 (c)"에 의해 $x R z$이다. 따라서 $R$은 반사적, 대칭적, 추이적이고 [[equivalence-relation]]의 정의에 의해 동치관계이다.

$x \in X$이면 [[equivalence-class]]의 정의에 의해 $[x] = \{y \in X : y R x\}$이다. $y \in X$에 대하여 $y R x$는 대칭성에 의해 $x R y$와 같고, 위의 동치에 의해 $y \in K_x$와 같다. $K_x \subseteq X$이므로 $[x] = K_x$이다.

**(4).** (3)에 의해 $X$의 모든 점 $x$에서 $[x] = K_x$이므로, $X$의 연결 성분 전체의 집합은 $\{[x] : x \in X\}$와 같은 집합이다. [[equivalence-classes-form-a-partition]]에 의해 이것은 $X$의 분할이다. [[partition]]의 정의의 세 조건이 둘째 문장의 세 말이다. 셋째 문장. 연결 성분 $C$가 $x$를 원소로 가지면, (1)에 의해 $K_x$도 $x$를 원소로 가지므로 $C \cap K_x \ne \emptyset$이고, 서로 다른 두 연결 성분은 만나지 않으므로 $C = K_x$이다. 넷째 문장. $X = \emptyset$이면 $C = K_x$인 점 $x$가 없으므로 연결 성분이 없고, 연결 성분 전체의 집합은 $\emptyset$이다.

**(5).** $C = K_x$인 $x \in X$가 있다. (1)에 의해 $C$는 $X$의 연결 부분집합이므로 합집합 (3)에 의해 $\overline{C}$는 $X$의 연결 부분집합이다. [[interior-and-closure]]의 (1)에 의해 $C \subseteq \overline{C}$이므로 $x \in \overline{C}$이고, (1)의 마지막 문장에 의해 $\overline{C} \subseteq C$이다. 따라서 $\overline{C} = C$이고, [[interior-and-closure]]의 (3)에 의해 $C$는 닫힌집합이다.

**(6).** $C$가 연결 성분이라 하자. $C = K_x$인 $x \in X$가 있고, (1)에 의해 $x \in C$이므로 (i)이, $C$가 연결 부분집합이므로 (ii)가 성립한다. $B$가 $X$의 연결 부분집합이고 $C \subseteq B$이면 $x \in B$이므로 (1)에 의해 $B \subseteq C$이고, $B = C$이다. 곧 (iii)이 성립한다.

거꾸로 (i), (ii), (iii)이 성립한다고 하자. (i)에 의해 $x \in C$인 점 $x$가 있다. (ii)와 (1)에 의해 $C \subseteq K_x$이다. (1)에 의해 $K_x$는 $X$의 연결 부분집합이므로 (iii)에 의해 $K_x = C$이다. 따라서 $C$는 연결 성분이다.

**(7).** $X$가 연결공간이라 하자. $X = \emptyset$이면 할 일이 없다. $X \ne \emptyset$이면 점 $x \in X$가 있다. 연결 (3)에 의해 $X$는 $X$의 연결 부분집합이고 $x \in X$이므로, (1)에 의해 $X \subseteq K_x$이다. $K_x \subseteq X$이므로 $K_x = X$이고, $X$는 연결 성분이다.

거꾸로 $X = \emptyset$이면 연결공간의 정의에 의해 $X$는 연결공간이다. $X$가 연결 성분이면 (1)에 의해 $X$는 $X$의 연결 부분집합이고, 연결 (3)에 의해 $X$는 연결공간이다.

둘째 문장. $X \ne \emptyset$이라 하자. 연결 성분 전체의 집합이 $\{X\}$이면 $X$는 연결 성분이다. 거꾸로 $X$가 연결 성분이라 하자. $X$의 연결 성분 $C$가 있으면 (4)에 의해 $C \ne \emptyset$이므로 $C \cap X = C \ne \emptyset$이고, (4)의 "서로 다른 두 연결 성분은 만나지 않는다"에 의해 $C = X$이다. 또 $X$는 연결 성분이므로 연결 성분 전체의 집합은 $\{X\}$이다.

**(8).** $A \subseteq Y$에 대하여, 연결 (3)에 의해 $A$가 $(Y, \mathcal{T}|_Y)$의 연결 부분집합인 것은 정확히 $A$가 $X$의 연결 부분집합일 때이다. 따라서 $(Y, \mathcal{T}|_Y)$에서 정의의 집합족
$$
\begin{aligned} & \{A \in \mathscr{P}(Y) : A \text{는 } (Y, \mathcal{T}|_Y) \text{의} \\ & \quad \text{연결 부분집합이고 } y \in A\} \end{aligned}
$$
는 $\{A \in \mathscr{P}(Y) : A \text{는 } X \text{의 연결 부분집합이고 } y \in A\}$와 같은 집합족이고, $Y$에서 $y$를 포함하는 연결 성분은 그 합집합이다. 집합족 (10)에 의해 이 합집합은 $Y$의 집합족으로 보든 $X$의 집합족으로 보든 같은 집합이다. 이 집합족의 원소는 모두 $y$를 원소로 갖는 $X$의 연결 부분집합이므로 (1)에 의해 $K_y$에 포함되고, 집합족 (2)의 (i)에 의해 그 합집합도 $K_y$에 포함된다.
:::

## 예시와 반례

:::example[네 점 위의 위상의 연결 성분]
$X = \{1, 2, 3, 4\}$에
$$
\begin{aligned}
\mathcal{T} = \{&\emptyset, \{1\}, \{1, 2\}, \\
&\{3, 4\}, \{1, 3, 4\}, X\}
\end{aligned}
$$
를 줍니다. 두 원소의 합집합과 교집합을 모두 구해 보면 다시 $\mathcal{T}$의 원소이므로(예컨대 $\{1\} \cup \{3, 4\} = \{1, 3, 4\}$, $\{1, 2\} \cap \{1, 3, 4\} = \{1\}$) $\mathcal{T}$는 위상입니다.

$\{1, 2\}$의 부분공간 위상은 $\{\emptyset, \{1\}, \{1, 2\}\}$이고, 그 닫힌집합은 $\{1, 2\}$, $\{2\}$, $\emptyset$이므로 열린집합이면서 닫힌집합인 것은 $\emptyset$과 $\{1, 2\}$뿐입니다. [[connected-space]]의 (1)에 의해 $\{1, 2\}$는 연결입니다. $\{3, 4\}$의 부분공간 위상은 $\{\emptyset, \{3, 4\}\}$로 밀착위상이므로 [[connected-space]]의 (5)의 (ii)에 의해 연결입니다.

$(\{1, 2\}, \{3, 4\})$는 $X$의 분리입니다. $1$을 포함하는 성분 $C$는 (1)에 의해 연결이므로 [[connected-space]]의 (4)의 (ii)에 의해 $\{1, 2\}$나 $\{3, 4\}$에 통째로 들고, $1 \in C$이므로 $C \subseteq \{1, 2\}$입니다. (1)에 의해 $\{1, 2\} \subseteq C$이므로 $C = \{1, 2\}$입니다. 같은 방법으로 $3$을 포함하는 성분은 $\{3, 4\}$이고, 연결 성분 전체의 집합은 $\{\{1, 2\}, \{3, 4\}\}$입니다. 열린집합 $\{1\}$은 성분 $\{1, 2\}$보다 작고, 점 $2$만으로 된 $\{2\}$는 열린집합이 아니지만 $2$도 성분 $\{1, 2\}$에 속합니다.
:::

:::example[공집합과 한 점 공간]
$X = \emptyset$이면 점이 없으므로 연결 성분이 하나도 없고, 연결 성분 전체의 집합은 공집합입니다. 이것은 [[partition]]의 정의에서 공집합의 분할이 $\emptyset$ 하나뿐이라는 것과 맞습니다. $X = \{p\}$이면 [[connected-space]]의 (5)의 (i)에 의해 $X$는 연결이고, (7)에 의해 연결 성분 전체의 집합은 $\{\{p\}\}$입니다.
:::

:::counterexample[공집합이 극대 연결 부분집합인 경우]
(6)에서 (i) $C \ne \emptyset$을 빼면 성립하지 않습니다. $X = \emptyset$이면 $X$의 부분집합은 $\emptyset$뿐이고, $\emptyset$은 연결 부분집합이므로 (ii)와 (iii)을 만족합니다. 그러나 (4)에 의해 $X = \emptyset$에는 연결 성분이 없습니다. 이 사이트는 공집합도 연결공간으로 보므로 이런 경우가 생깁니다. $X \ne \emptyset$이면 점 $x$에 대하여 $\emptyset \subseteq \{x\}$이고 $\{x\} \ne \emptyset$인 연결 부분집합이 있으므로, $\emptyset$은 (iii)을 만족하지 않습니다.
:::

## 확인 질문

:::check[$\mathbb{R}$에 보통 위상을 주면 $0$을 포함하는 연결 성분은 무엇인가?]
$\mathbb{R}$ 전체입니다. [[connected-subsets-of-reals]]의 (3)에 의해 $\mathbb{R}$은 연결공간이고 $\mathbb{R} \ne \emptyset$이므로, (7)에 의해 연결 성분 전체의 집합은 $\{\mathbb{R}\}$입니다. (4)에 의해 $0$을 원소로 갖는 성분은 $0$을 포함하는 성분 하나뿐이므로 그것이 $\mathbb{R}$입니다.
:::

:::check[$C$, $D$가 $X$의 서로 다른 두 연결 성분이면 $C \cup D$는 $X$의 연결 부분집합일 수 있는가?]
그럴 수 없습니다. $C \cup D$가 연결 부분집합이라 합시다. (4)에 의해 $C \ne \emptyset$이므로 $(C \cup D) \cap C \ne \emptyset$이고, (2)에 의해 $C \cup D \subseteq C$입니다. 그러면 $D \subseteq C$이고, (4)에 의해 $D \ne \emptyset$이므로 $D \cap C = D \ne \emptyset$입니다. 이것은 (4)의 "서로 다른 두 연결 성분은 만나지 않는다"에 어긋납니다.
:::
