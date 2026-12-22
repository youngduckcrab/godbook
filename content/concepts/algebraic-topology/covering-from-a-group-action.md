---
title: 군의 작용으로 얻는 피복
title_en: Coverings from Group Actions
aliases: [판을 가르는 작용, 위상동형사상으로 작용, 궤도공간, 군의 작용과 피복 사상, 궤도공간의 기본군, covering space action, orbit space, properly discontinuous free action]
kind: theorem
field: algebraic-topology
msc: ["57M10", "54B15"]
level: undergrad
summary: 군 G 가 위상공간 Y 에 위상동형사상으로 작용하고, 점마다 G 의 항등원이 아닌 원소가 모두 자신과 만나지 않는 곳으로 옮기는 근방이 있으면, 궤도를 한 점으로 모으는 함수는 피복 사상이다. Y 가 공집합이 아닌 연결공간이면 그 덮개 변환 전체의 군이 G 이고, Y 가 단일연결이면 궤도공간의 기본군이 G 와 동형이다.
requires: [group-action, orbit-of-an-action, quotient-topology, homeomorphism, hausdorff-space, covering-map, deck-transformation, fundamental-group-acts-on-a-fiber, connected-space, path-connected-space, simply-connected-space, homomorphism-kernel-and-image, group-isomorphism, group, normal-subgroup, quotient-map, hausdorff-and-quotients, subspace-and-continuity, subspace-topology, group-homomorphism, first-isomorphism-theorem, finite-set, mathematical-induction, open-or-closed-surjection-is-a-quotient-map, quotient-map-and-quotient-space, number-of-sheets, circle-from-interval, fundamental-group-of-circle, archimedean-property, non-hausdorff-quotients, hausdorff-subspace-and-product]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "2절 Definition 2.1 뒤의 문단과 Definition 2.2, Example 2.3, p. 5; Theorem 3.1 의 증명, p. 8; Corollary 3.3 의 증명, p. 9; Corollary 7.9 뒤의 문단, p. 20"
    checked: original
    note: "출처는 왼쪽 작용의 궤도공간 G\\Y 로 가는 몫사상이 열린 사상임을 열린집합의 포화 GU = ⋃ gU 로 보이고((1)), 점마다 옮긴 집합 gU 들이 서로소인 근방 U 가 있는 작용을 covering space action 이라 부른다. 이 항목의 '판을 가르는 작용' 이고, 이름은 우리말로 새로 정했다. 출처는 정의의 앞 문장에서 몫사상이 피복 사상이 되는 작용을 골라낸다고만 하고 (2)의 증명을 적지 않는다. Corollary 3.3 의 증명은 사영공간과 렌즈공간에서 섬유와 군의 전단사, 단일연결인 구면의 경로로 궤도공간의 기본군을 구한다. (4)는 같은 길을 일반의 작용에 쓰고, Y 가 단일연결이 아닐 때의 핵까지 적은 것이다. Example 2.3 은 원을 돌리는 ℤ 의 작용 하나를 들어 궤도가 조밀해서 이런 작용이 아니라고 적는다. 유리수만큼 옮기는 반례도 궤도가 조밀하다. 예시 '정수만큼 옮기는 작용'은 Example 2.3 의 첫째 작용 (n, t) ↦ n + t 이고, 그 섬유로 원의 기본군을 얻는 것은 Theorem 3.1 의 증명이다. 출처는 Definition 2.1 뒤에서 'Some covering spaces, but not all (7.22), arise from left group actions.' 라 적고, p. 20 에서는 보편 피복 공간에 π₁(X) 가 작용하며 그 궤도공간이 X 라고 적는다."
  - ref: chen-napkin
    loc: "Covering projections 장, Regular coverings 절의 첫 문단과 정의 regular, 예 ℝ → S¹ is regular, 절 끝의 질문, topology/cover-project.tex:453–505, 564–567"
    checked: original
    note: "출처는 각 g 의 x ↦ g·x 가 연속이고 모든 점의 안정자가 자명할 것만 요구하고, 궤도로 가는 사영을 regular 라 부르며 절의 첫 문장에서 이것으로 covering 을 얻는다고 말한다. 이 두 조건만으로는 궤도로 가는 함수가 피복 사상이 아닐 수 있다. 반례 '유리수만큼 옮기는 작용' 이 두 조건을 만족하지만, 거기서 궤도로 가는 함수는 피복 사상이 아니다. 출처의 X, X/G 는 이 항목의 Y, G\\Y 이다. 절 끝의 질문은 x ↦ g·x 가 위상동형사상임을 보이라는 것이고, 정의 뒤의 한 문장이 그 답이다. 예시 '정수만큼 옮기는 작용'은 출처의 예 ℝ → S¹ is regular 와 같은 작용 n·x = n + x 이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
작용과 그 값 $g \cdot y$, 작용이 정하는 준동형 $\theta$는 [[group-action|군의 작용]]의 것이고, 궤도 $G \cdot y$와 관계 $\sim_G$는 [[orbit-of-an-action|궤도]]의 것이다. 몫공간과 표준 몫사상은 [[quotient-topology|몫위상]]의 것이고, 위상동형사상, 열린 사상, $\simeq$는 [[homeomorphism|위상동형사상]]의 것이며, 하우스도르프 공간은 [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 것이다. 피복 사상과 판의 족은 [[covering-map|피복 사상]], 덮개 변환과 $\operatorname{Deck}(p)$는 [[deck-transformation|덮개 변환]]의 것이다. 섬유의 점을 옮기는 $y \cdot a$와 부분군 $P_y$는 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 것이다. 연결공간, 경로연결 공간, 단일연결 공간은 [[connected-space|연결공간]], [[path-connected-space|경로연결 공간]], [[simply-connected-space|단일연결 공간]]의 것이고, 준동형의 핵은 [[homomorphism-kernel-and-image|준동형의 핵과 상]], 동형사상은 [[group-isomorphism|군의 동형]]의 것이다.

아래에서 $G$는 [[group|군]]이고 $e$는 그 항등원이며, $Y$는 위상공간이고 $G$가 집합 $Y$에 작용한다고 하자. $g \in G$와 $V \subseteq Y$에 대하여 $g \cdot V = \{g \cdot v : v \in V\}$로 쓴다.

**위상동형사상으로 작용한다.** 모든 $g \in G$에서 $y$를 $g \cdot y$로 보내는 함수 $\theta(g) : Y \to Y$가 연속일 때 $G$가 $Y$에 **위상동형사상으로 작용한다**(acts by homeomorphisms)고 한다. 이때 $\theta(g)$의 역함수 $\theta(g^{-1})$도 연속이므로 모든 $\theta(g)$는 위상동형사상이다.

**판을 가르는 작용.** $G$가 $Y$에 위상동형사상으로 작용하고, 모든 $y \in Y$에 대하여 $y \in V$이고 $e$가 아닌 모든 $g \in G$에서 $g \cdot V \cap V = \emptyset$인 $Y$의 열린집합 $V$가 있을 때, 이 작용을 **판을 가르는 작용**(covering space action)이라 한다.

**궤도공간.** 몫공간 $Y/{\sim_G}$를 이 작용의 **궤도공간**(orbit space)이라 하고
$$
G \backslash Y = \{G \cdot y : y \in Y\}
$$
로 쓴다. 그 표준 몫사상을 $q : Y \to G \backslash Y$로 쓴다. 곧 $q(y) = G \cdot y$이다.

다음이 성립한다. (1)–(6)에서 $G$는 $Y$에 위상동형사상으로 작용한다.

1. (열린 사상) $U \subseteq Y$이면 $q^{-1}(q(U))$는 $g \in G$에 대한 $g \cdot U$ 전체의 합집합이다. $q$는 열린 사상이다.
2. (피복 사상) 작용이 판을 가른다고 하자. 그러면 $q$는 피복 사상이다. 자세히는 다음과 같다.
   - (i) $V$가 $e$가 아닌 모든 $g \in G$에서 $g \cdot V \cap V = \emptyset$인 $Y$의 열린집합이면, $q(V)$는 $G \backslash Y$의 열린집합이고 $\{g \cdot V : g \in G\}$는 $q(V)$ 위의 판의 족이다. $g \ne h$이면 $g \cdot V \cap h \cdot V = \emptyset$이다.
   - (ii) $y \in Y$이면 $q(y)$ 위의 섬유는 궤도 $G \cdot y$이고, $g$를 $g \cdot y$로 보내는 함수는 $G$에서 이 섬유로의 전단사이다.
3. (덮개 변환) 작용이 판을 가르면 모든 $g \in G$에서 $\theta(g) \in \operatorname{Deck}(q)$이다. 또 $Y$가 공집합이 아닌 연결공간이면 $g$를 $\theta(g)$로 보내는 함수는 $G$에서 $\operatorname{Deck}(q)$로의 동형사상이다.
4. (기본군) 작용이 판을 가르고 $Y$가 경로연결이라 하자. $y_0 \in Y$, $x_0 = q(y_0)$이라 하자.
   - (i) $a \in \pi_1(G \backslash Y, x_0)$마다 $y_0 \cdot a = g_a \cdot y_0$인 $g_a \in G$가 정확히 하나 있다. 왼쪽의 $\cdot$은 피복 사상 $q$에 대하여 섬유의 점을 옮기는 것이고, 오른쪽의 $\cdot$은 $G$의 작용이다.
   - (ii) $\Psi(a) = g_a$로 정한 함수 $\Psi : \pi_1(G \backslash Y, x_0) \to G$는 전사인 준동형이고 그 핵은 $P_{y_0}$이다. 따라서 $P_{y_0}$은 $\pi_1(G \backslash Y, x_0)$의 [[normal-subgroup|정규부분군]]이고 몫군 $\pi_1(G \backslash Y, x_0)/P_{y_0}$은 $G$와 동형이다.
   - (iii) $Y$가 단일연결이면 $\Psi$는 동형사상이다. 따라서 $\pi_1(G \backslash Y, x_0) \cong G$이다.
5. (유한군) $G$가 유한군이고 $Y$가 하우스도르프 공간이며, $e$가 아닌 모든 $g \in G$와 모든 $y \in Y$에서 $g \cdot y \ne y$라 하자. 그러면 이 작용은 판을 가르는 작용이고 $G \backslash Y$는 하우스도르프 공간이다.
6. (궤도공간 알아보기) 작용이 판을 가르고, $X$가 위상공간이며 $f : Y \to X$가 열린 사상인 연속 전사이고, 모든 $y, y' \in Y$에 대하여 $f(y) = f(y')$인 것이 정확히 $y' \in G \cdot y$일 때라 하자. 그러면 모든 $y \in Y$에서 $h(G \cdot y) = f(y)$인 함수 $h : G \backslash Y \to X$가 정확히 하나 있고 $h$는 위상동형사상이다. $f$는 피복 사상이고 $\operatorname{Deck}(f) = \operatorname{Deck}(q)$이다.
7. (덮개 변환의 작용) $p : Y \to X$가 피복 사상이고 $Y$가 연결공간이면, 군 $\operatorname{Deck}(p)$의 $Y$ 위의 작용은 판을 가르는 작용이다. 또 $p$의 같은 섬유에 속하는 모든 두 점 $y$, $y'$에 대하여 $d(y) = y'$인 $d \in \operatorname{Deck}(p)$가 있으면, $y$의 궤도를 $p(y)$로 보내는 함수 $\operatorname{Deck}(p) \backslash Y \to X$는 위상동형사상이다.
:::

:::english
Actions, their values $g \cdot y$ and the homomorphism $\theta$ of an action, orbits, quotient spaces, homeomorphisms, open maps, covering maps, families of sheets and deck transformations are as in the corresponding entries, and $y \cdot a$ and $P_y$ are as in the entry on how the fundamental group moves the points of a fibre.

Below, $G$ is a group with identity $e$, $Y$ is a topological space, and $G$ acts on the set $Y$. For $g \in G$ and $V \subseteq Y$ put $g \cdot V = \{g \cdot v : v \in V\}$.

**Actions by homeomorphisms.** $G$ **acts on $Y$ by homeomorphisms** if for every $g \in G$ the map $\theta(g) : Y \to Y$ sending $y$ to $g \cdot y$ is continuous. Then the inverse $\theta(g^{-1})$ is continuous too, so every $\theta(g)$ is a homeomorphism.

**Covering space actions.** The action is a **covering space action** if $G$ acts on $Y$ by homeomorphisms and every $y \in Y$ lies in an open set $V$ of $Y$ such that $g \cdot V \cap V = \emptyset$ for every $g \in G$ other than $e$.

**Orbit space.** The quotient space $G \backslash Y = \{G \cdot y : y \in Y\}$ of $Y$ by the relation $\sim_G$ is called the **orbit space** of the action. Its canonical quotient map is written $q : Y \to G \backslash Y$, so $q(y) = G \cdot y$.

The following hold. In (1)–(6), $G$ acts on $Y$ by homeomorphisms.

1. (Open map) If $U \subseteq Y$, then $q^{-1}(q(U))$ is the union of all $g \cdot U$, $g \in G$. The map $q$ is open.
2. (Covering map) If the action is a covering space action, $q$ is a covering map. In detail: (i) If $V$ is an open set of $Y$ with $g \cdot V \cap V = \emptyset$ for every $g \ne e$, then $q(V)$ is open in $G \backslash Y$ and $\{g \cdot V : g \in G\}$ is a family of sheets over $q(V)$; if $g \ne h$, then $g \cdot V \cap h \cdot V = \emptyset$. (ii) If $y \in Y$, the fibre over $q(y)$ is the orbit $G \cdot y$, and sending $g$ to $g \cdot y$ is a bijection from $G$ to this fibre.
3. (Deck transformations) For a covering space action, $\theta(g) \in \operatorname{Deck}(q)$ for every $g \in G$. If moreover $Y$ is a nonempty connected space, sending $g$ to $\theta(g)$ is an isomorphism from $G$ to $\operatorname{Deck}(q)$.
4. (Fundamental group) Suppose the action is a covering space action and $Y$ is path-connected. Let $y_0 \in Y$ and $x_0 = q(y_0)$. (i) For each $a \in \pi_1(G \backslash Y, x_0)$ there is exactly one $g_a \in G$ with $y_0 \cdot a = g_a \cdot y_0$; the dot on the left moves points of the fibre of $q$, the dot on the right is the action of $G$. (ii) The map $\Psi : \pi_1(G \backslash Y, x_0) \to G$, $\Psi(a) = g_a$, is a surjective homomorphism with kernel $P_{y_0}$. Hence $P_{y_0}$ is a normal subgroup of $\pi_1(G \backslash Y, x_0)$ and the quotient group is isomorphic to $G$. (iii) If $Y$ is simply connected, $\Psi$ is an isomorphism, so $\pi_1(G \backslash Y, x_0) \cong G$.
5. (Finite groups) Let $G$ be a finite group and $Y$ a Hausdorff space, and suppose $g \cdot y \ne y$ for every $g \ne e$ and every $y \in Y$. Then the action is a covering space action and $G \backslash Y$ is a Hausdorff space.
6. (Recognizing the orbit space) Suppose the action is a covering space action, $X$ is a topological space, $f : Y \to X$ is a continuous open surjection, and for all $y, y' \in Y$ we have $f(y) = f(y')$ exactly when $y' \in G \cdot y$. Then there is exactly one map $h : G \backslash Y \to X$ with $h(G \cdot y) = f(y)$ for all $y \in Y$, and $h$ is a homeomorphism. The map $f$ is a covering map and $\operatorname{Deck}(f) = \operatorname{Deck}(q)$.
7. (The action of deck transformations) If $p : Y \to X$ is a covering map and $Y$ is connected, the action of the group $\operatorname{Deck}(p)$ on $Y$ is a covering space action. If moreover for any two points $y$, $y'$ in the same fibre of $p$ there is $d \in \operatorname{Deck}(p)$ with $d(y) = y'$, then the map $\operatorname{Deck}(p) \backslash Y \to X$ sending the orbit of $y$ to $p(y)$ is a homeomorphism.
:::

## 직관

피복 사상이 먼저 있으면 덮개 변환이라는 대칭이 생깁니다. 이 정리는 거꾸로 대칭에서 시작합니다. 공간 $Y$를 군 $G$가 움직이고 있을 때, 서로 옮겨지는 점들을 모두 같은 점으로 보면 궤도공간이 됩니다. 벽지 무늬를 한 조각만 남기고 접는 것과 비슷합니다.

작은 조각 $V$를 $G$의 항등원이 아닌 원소로 움직였을 때 자기 자신과 겹치지 않으면, 접은 뒤에도 $V$는 원래의 모습을 지킵니다. 또 $V$를 옮긴 조각 $g \cdot V$들은 서로 떨어져 있고, 모두 $q(V)$ 위에 하나씩 놓인 판이 됩니다. 판에는 $G$의 원소로 이름이 붙습니다. "판을 가르는 작용"이라는 이름은 여기서 왔습니다.

고정점이 없다는 것보다 이 조건이 강합니다. 점 $y$가 제자리에 있지 않더라도, $G$의 여러 원소가 $y$를 $y$에 얼마든지 가까운 곳으로 옮기면 어떤 $V$를 잡아도 겹침이 생깁니다. $G$가 유한군이고 $Y$가 하우스도르프 공간이면 그럴 여지가 없어 고정점이 없는 것으로 충분합니다((5)).

(4)는 궤도공간의 기본군을 읽는 방법입니다. 궤도공간의 닫힌 연속 경로를 $y_0$에서 시작해 $Y$로 들어올리면 같은 궤도의 점에서 끝나고, 그 점은 $y_0$을 $G$의 원소 하나로 옮긴 것입니다. 그 원소가 $\Psi$의 값입니다. $Y$가 단일연결이면 잃는 것이 없어서, 군을 먼저 고르고 그 군이 기본군인 공간을 만드는 방법이 됩니다.

## 증명

:::idea
(1)은 $q^{-1}(q(U))$가 옮긴 집합들의 합집합이라는 것이다. (2)는 $V$를 옮긴 집합들이 판임을 하나씩 확인하는 것이고, (3)은 덮개 변환이 한 점에서 정해진다는 것이다. (4)에서 준동형임을 보이는 핵심은 $G$의 원소로 옮기는 것과 기본군의 원소로 옮기는 것이 교환된다는 것이다. (5)는 $G$의 원소를 하나씩 더하며 열린집합을 줄인다. (6)은 $f$가 몫사상이라는 데서 나온다.
:::

:::hint
(2)에서 $q$를 $g \cdot V$로 제한한 것이 단사임을 보이십시오. $q(v) = q(v')$이면 $v' = k \cdot v$인 $k \in G$가 있습니다. $k \ne e$일 수 있는가?
:::

:::hint
(4)에서 $y_0 \cdot (ab) = (y_0 \cdot a) \cdot b = (g_a \cdot y_0) \cdot b$입니다. $\theta(g_a)$가 덮개 변환이라는 것을 쓰십시오.
:::

:::hint
(5)에서 $G$의 원소 $g$ 하나에 대해서만 $g \cdot V \cap V = \emptyset$이 되게 하는 $V$를 먼저 찾으십시오. $y$와 $g \cdot y$를 가르는 두 열린집합에서 시작합니다.
:::

:::proof
아래에서 "섬유 (4)"는 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 번호, "덮개 (2)"는 [[deck-transformation|덮개 변환]]의 번호이다. $g, h \in G$이고 $A, B \subseteq Y$이면 $\theta(g)$가 전단사이므로 $g \cdot (h \cdot A) = (gh) \cdot A$이고 $g \cdot A \cap g \cdot B = g \cdot (A \cap B)$이다. [[orbit-of-an-action|궤도]]의 (1)에 의해 $\sim_G$는 동치관계이고 그 동치류는 궤도이다.

**(1)의 증명.** $y \in q^{-1}(q(U))$인 것은 정확히 $q(y) = q(u)$인 $u \in U$가 있을 때이고, 이것은 정확히 $y = g \cdot u$인 $u \in U$와 $g \in G$가 있을 때이다. $U$가 열린집합이면 $\theta(g)$가 위상동형사상이므로 모든 $g \cdot U$가 열린집합이고 그 합집합도 열린집합이다. [[quotient-map|몫사상]]의 (3)에 의해 $q$는 몫사상이므로 [[hausdorff-and-quotients|몫공간과 하우스도르프 성질]]의 (3)에 의해 $q$는 열린 사상이다.

**(2)의 증명.** (i) (1)에 의해 $q(V)$는 열린집합이다. $g \ne h$이면 $h^{-1}g \ne e$이므로 $g \cdot V \cap h \cdot V = h \cdot ((h^{-1}g) \cdot V \cap V) = \emptyset$이다. $\{g \cdot V : g \in G\}$가 판의 족의 조건 (a)–(d)를 만족하는 것을 본다. (a) $g \cdot V$는 열린집합이다. (b) 서로 다른 두 원소 $g \cdot V$, $h \cdot V$에서는 $g \ne h$이므로 둘은 서로소이다. (c)는 (1)이다.

(d) $g \in G$라 하고 $q$를 $g \cdot V$로 제한하고 공역을 $q(V)$로 둔 함수를 $r$이라 하자. $q$는 연속이므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)와 (3)의 (i)에 의해 $r$은 연속이다. $v \in V$이면 $r(g \cdot v) = q(v)$이므로 $r$은 전사이다. $w, w' \in g \cdot V$이고 $r(w) = r(w')$이면 $w' = k \cdot w$인 $k \in G$가 있다. $w' \in (kg) \cdot V \cap g \cdot V$이므로 위에서 보인 것에 의해 $kg = g$이고, $k = e$이며 $w' = w$이다. 곧 $r$은 단사이다. $W$가 $g \cdot V$의 열린집합이면 $g \cdot V$가 $Y$의 열린집합이므로 [[subspace-topology|부분공간 위상]]의 (3)의 (ii)에 의해 $W$는 $Y$의 열린집합이고, (1)에 의해 $q(W)$는 $G \backslash Y$의 열린집합이며 따라서 $q(V)$의 열린집합이다. 곧 $r$은 열린 사상인 연속 전단사이고, [[homeomorphism|위상동형사상]]의 (1)에 의해 위상동형사상이다.

$q$가 피복 사상임을 본다. $q$는 연속인 전사이다. $G \backslash Y$의 점은 $q(y)$, $y \in Y$의 꼴이고, 판을 가르는 작용의 정의에 의해 $y \in V$인 (i)의 $V$가 있으므로 $q(y)$는 고르게 덮인 열린집합 $q(V)$의 원소이다.

(ii) [[quotient-topology|몫위상]]의 (5)의 (i)에 의해 섬유는 궤도 $G \cdot y$이고, $g$를 $g \cdot y$로 보내는 함수는 궤도로의 전사이다. $g \cdot y = h \cdot y$이고 $y \in V$인 (i)의 $V$를 잡으면 $g \cdot V \cap h \cdot V \ne \emptyset$이므로 $g = h$이다.

**(3)의 증명.** $\theta(g)$는 위상동형사상이고 $q(g \cdot y) = q(y)$이므로 $\theta(g) \in \operatorname{Deck}(q)$이다. [[group-action|군의 작용]]의 (2)에 의해 $\theta$는 $S_Y$로 가는 준동형이고 값이 부분군 $\operatorname{Deck}(q)$에 들므로, [[group-homomorphism|군 준동형]]의 (5)의 (ii)에 의해 $\operatorname{Deck}(q)$로 가는 준동형이다. $Y$가 연결이고 $y_0 \in Y$라 하자. $d \in \operatorname{Deck}(q)$이면 $q(d(y_0)) = q(y_0)$이므로 $d(y_0) = g \cdot y_0 = \theta(g)(y_0)$인 $g \in G$가 있고, 덮개 (2)의 (i)에 의해 $d = \theta(g)$이다. 곧 $\theta$는 $\operatorname{Deck}(q)$로의 전사이다. $\theta(g) = \theta(h)$이면 $g \cdot y_0 = h \cdot y_0$이므로 (2)의 (ii)에 의해 $g = h$이다. 곧 $\theta$는 단사이다.

**(4)의 증명.** (i) $y_0 \cdot a$는 $x_0$ 위의 섬유의 점이므로 (2)의 (ii)에 의해 그런 $g_a$가 정확히 하나 있다.

(ii) $a, b \in \pi_1(G \backslash Y, x_0)$이라 하자. 섬유 (1)에 의해 $y_0 \cdot (ab) = (y_0 \cdot a) \cdot b = (g_a \cdot y_0) \cdot b$이다. (3)에 의해 $\theta(g_a)$는 덮개 변환이므로 덮개 (4)에 의해
$$
\begin{aligned}
(g_a \cdot y_0) \cdot b &= \theta(g_a)(y_0) \cdot b \\
&= \theta(g_a)(y_0 \cdot b) \\
&= g_a \cdot (g_b \cdot y_0) \\
&= (g_a g_b) \cdot y_0
\end{aligned}
$$
이다. 따라서 $g_{ab} = g_a g_b$이고 $\Psi$는 준동형이다. $g \in G$이면 $g \cdot y_0$은 $x_0$ 위의 섬유의 점이고 $Y$가 경로연결이므로 섬유 (3)의 (ii)에 의해 $y_0 \cdot c = g \cdot y_0$인 $c$가 있고 $\Psi(c) = g$이다. $\Psi(a) = e$인 것은 정확히 $y_0 \cdot a = y_0$일 때이고, 섬유 (2)에 의해 정확히 $a \in P_{y_0}$일 때이다. 나머지는 [[normal-subgroup|정규부분군]]의 (4)와 [[first-isomorphism-theorem|제1 동형 정리]]의 (3)이다.

(iii) $\pi_1(Y, y_0)$의 원소가 하나뿐이므로 그 상 $P_{y_0}$은 $\pi_1(G \backslash Y, x_0)$의 항등원 하나로 이루어진다. (ii)와 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $\Psi$는 단사이고 따라서 동형사상이다.

**(5)의 증명.** $N = |G|$라 하고 $G$의 원소를 겹치지 않게 $g_1, \dots, g_N$으로 늘어놓는다([[finite-set|유한집합]]의 뜻의 전단사).

*판을 가른다.* $y \in Y$라 하자. $0 \le k \le N$인 모든 정수 $k$에 대하여, $y \in V$이고, $g_i \ne e$인 모든 $i \in \{1, \dots, k\}$에서 $g_i \cdot V \cap V = \emptyset$인 $Y$의 열린집합 $V$가 있음을 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 0$이면 $V = Y$이다. $k < N$이고 $V$가 $k$에 대한 그런 집합이라 하자. $g = g_{k+1}$이 $e$이면 $V$를 그대로 쓴다. $g \ne e$이면 $g \cdot y \ne y$이므로 $y \in A$, $g \cdot y \in B$이고 $A \cap B = \emptyset$인 열린집합 $A$, $B$가 있다. $V' = V \cap A \cap \theta(g)^{-1}(B)$는 $y$가 드는 열린집합이다. $g \cdot V' \subseteq B$이고 $V' \subseteq A$이므로 $g \cdot V' \cap V' = \emptyset$이고, $i \le k$, $g_i \ne e$이면 $V' \subseteq V$이므로 $g_i \cdot V' \cap V' = \emptyset$이다. $k = N$일 때의 $V$가 판을 가르는 작용의 정의의 $V$이다.

*하우스도르프.* $q(y) \ne q(y')$이라 하자. 그러면 모든 $g \in G$에서 $g \cdot y \ne y'$이다. $0 \le k \le N$인 모든 정수 $k$에 대하여, $y \in A$, $y' \in B$이고 모든 $i \in \{1, \dots, k\}$에서 $g_i \cdot A \cap B = \emptyset$인 열린집합 $A$, $B$가 있음을 귀납으로 보인다. $k = 0$이면 $A = B = Y$이다. $k$에 대한 $A$, $B$가 있고 $k < N$이면, $g = g_{k+1}$에 대하여 $g \cdot y$와 $y'$을 가르는 서로소인 열린집합 $C$, $D$를 잡고($g \cdot y \in C$, $y' \in D$) $A$를 $A \cap \theta(g)^{-1}(C)$로, $B$를 $B \cap D$로 바꾸면 된다. $k = N$일 때의 $A$, $B$에 대하여 $q(A)$와 $q(B)$는 (1)에 의해 열린집합이고 각각 $q(y)$와 $q(y')$을 원소로 갖는다. $q(u) = q(v)$인 $u \in A$, $v \in B$가 있으면 $v = g \cdot u$인 $g \in G$가 있어 $v \in g \cdot A \cap B$가 되므로 어긋난다. 따라서 $q(A) \cap q(B) = \emptyset$이다.

**(6)의 증명.** [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (1)에 의해 $f$는 몫사상이다. 가정은 $y \sim_G y'$인 것이 정확히 $f(y) = f(y')$일 때라는 것이므로, [[quotient-map-and-quotient-space|몫사상과 몫공간]]의 (5)에 의해 $h(G \cdot y) = f(y)$인 하나뿐인 함수 $h : G \backslash Y \to X$는 위상동형사상이다. $h \circ q = f$이다.

$f$는 연속인 전사이다. $x \in X$라 하고 $q$에 대하여 고르게 덮인 열린집합 $U$로서 $h^{-1}(x) \in U$인 것과 $U$ 위의 판의 족 $\mathcal{V}$를 잡는다. $h(U)$는 $x$가 드는 $X$의 열린집합이고 $f^{-1}(h(U)) = q^{-1}(U)$이며, $V \in \mathcal{V}$이면 $f$를 $V$로 제한하고 공역을 $h(U)$로 둔 것은 두 위상동형사상 $q|_V : V \to U$와 $h|_U : U \to h(U)$의 합성이다([[subspace-and-continuity|부분공간 위상과 연속]]의 (5)). 따라서 $\mathcal{V}$는 $f$에 대한 $h(U)$ 위의 판의 족이고, $f$는 피복 사상이다. 위상동형사상 $d : Y \to Y$에 대하여 $f \circ d = f$인 것은 $h \circ q \circ d = h \circ q$인 것이고, $h$가 단사이므로 정확히 $q \circ d = q$일 때이다.

**(7)의 증명.** 덮개 (1)의 (i)에 의해 $\operatorname{Deck}(p)$는 $Y$에 작용하고 원소가 모두 위상동형사상이다. $y \in Y$라 하자. $p(y)$가 드는 고르게 덮인 열린집합 위의 판의 족이 있고, 그 가운데 $y \in V$인 판 $V$가 있다. 덮개 (2)의 (iii)에 의해 항등함수가 아닌 모든 $d \in \operatorname{Deck}(p)$에서 $d(V) \cap V = \emptyset$이다. 곧 이 작용은 판을 가른다.

뒷부분의 가정을 하자. $y' = d(y)$인 $d \in \operatorname{Deck}(p)$가 있으면 $p(y) = p(y')$이고, 가정에 의해 거꾸로도 성립한다. $p$는 연속인 전사이고 [[number-of-sheets|피복 사상의 장수]]의 (3)의 (i)에 의해 열린 사상이므로, $G = \operatorname{Deck}(p)$, $f = p$로 둔 (6)이 결론이다.
:::

## 예시와 반례

:::example[정수만큼 옮기는 작용]
덧셈군 $\mathbb{Z}$가 $\mathbb{R}$에 $n \cdot t = t + n$으로 작용하게 합시다. 평행이동은 연속입니다. 실수 $t$에 대하여 $V = (t - \tfrac{1}{2}, t + \tfrac{1}{2})$로 두면 $n \ne 0$일 때 $V$의 점을 $n$만큼 옮긴 점은 처음 점에서 $1$ 이상 떨어지므로 $n \cdot V \cap V = \emptyset$입니다. 그러므로 판을 가르는 작용입니다.

$t$의 궤도는 $\{t + n : n \in \mathbb{Z}\}$이고 $e(s) = e(t)$인 것은 정확히 $s - t$가 정수일 때이므로([[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)), (6)을 $f = e : \mathbb{R} \to \mathbb{T}$에 쓰면 $\mathbb{Z} \backslash \mathbb{R} \simeq \mathbb{T}$입니다. $e$가 열린 사상이라는 것은 피복 사상이기 때문입니다. $\mathbb{R}$은 단일연결이므로 (4)의 (iii)에 의해 $\pi_1(\mathbb{T}, 1) \cong \mathbb{Z}$이고, [[fundamental-group-of-circle|원의 기본군]]의 (4)와 맞습니다. 이때 $0 \cdot [\eta_n] = n$이므로 $\Psi([\eta_n]) = n$입니다.
:::

:::counterexample[유리수만큼 옮기는 작용]
덧셈군 $\mathbb{Q}$가 $\mathbb{R}$에 $r \cdot t = t + r$로 작용하면, 각 원소는 위상동형사상으로 작용하고 $r \ne 0$이면 고정점이 없습니다. 그러나 판을 가르는 작용이 아닙니다. 실수 $t$가 드는 열린집합 $V$는 어떤 $\varepsilon > 0$에 대하여 $(t - \varepsilon, t + \varepsilon)$을 포함하고, $0 < r < \varepsilon$인 유리수 $r$이 있으므로([[archimedean-property|아르키메데스 성질]]의 (3)) $t + r \in r \cdot V \cap V$입니다.

궤도로 가는 함수 $q$는 피복 사상도 아닙니다. [[non-hausdorff-quotients|하우스도르프가 아닌 몫공간의 예]]의 (1)에 의해 궤도공간의 위상은 밀착위상입니다. $q$가 피복 사상이면 고르게 덮인 공집합 아닌 열린집합은 궤도공간 전체뿐이고, 그 위의 판은 $\mathbb{R}$의 열린집합이면서 궤도공간과 위상동형입니다. 그런데 판은 $\mathbb{R}$의 부분집합에 부분공간 위상을 준 것이므로 하우스도르프 공간이고([[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱, 대각선]]의 (1)), 궤도공간은 하우스도르프 공간이 아니므로(하우스도르프가 아닌 몫공간의 예의 (1)의 (iii)) 어긋납니다. (5)에서 $G$가 유한군이라는 가정을 뺄 수 없고, 고정점이 없다는 것만으로는 (2)를 얻지 못합니다.
:::

:::counterexample[$Y$가 공집합일 때의 덮개 변환]
$Y = \emptyset$이고 $G$가 원소가 둘 이상인 군이면 $G$는 $Y$에 작용하고, 따질 점이 없으므로 이것은 판을 가르는 작용입니다. $\operatorname{Deck}(q)$의 원소는 공집합 위의 항등함수 하나뿐이므로 $G$와 동형이 아닙니다. (3)에서 $Y \ne \emptyset$이라는 가정이 필요합니다. 공집합은 연결공간이므로 연결이라는 말에 이 가정이 들어 있지 않습니다.
:::

## 확인 질문

:::check[(4)에서 밑점을 $h \cdot y_0$으로 바꾸면 $\Psi$는 어떻게 되는가?]
$h \in G$이면 $q(h \cdot y_0) = x_0$이므로 기본군은 그대로입니다. $a \in \pi_1(G \backslash Y, x_0)$에 대하여 $\theta(h)$가 덮개 변환이므로
$$
\begin{aligned}
(h \cdot y_0) \cdot a &= h \cdot (y_0 \cdot a) \\
&= (h g_a) \cdot y_0 \\
&= (h g_a h^{-1}) \cdot (h \cdot y_0)
\end{aligned}
$$
입니다. 새 준동형의 값은 $h\,\Psi(a)\,h^{-1}$입니다. $G$가 아벨군이면 바뀌지 않습니다.
:::

:::check[$G$가 자명군이면 무엇을 말하는가?]
$G = \{e\}$이면 $e$가 아닌 원소가 없으므로 어느 공간에서나 판을 가르는 작용입니다($V = Y$). 궤도는 $\{y\}$이고 $q$는 위상동형사상입니다. $Y$가 단일연결이면 (4)의 (iii)은 $Y$와 위상동형인 공간의 기본군이 자명군이라는 말입니다.
:::
