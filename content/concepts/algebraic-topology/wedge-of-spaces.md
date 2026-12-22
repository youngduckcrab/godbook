---
title: 쐐기공간과 그 기본군
title_en: The Wedge of Two Pointed Spaces and Its Fundamental Group
aliases: [쐐기공간, 두 공간의 쐐기, 한 점에서 붙인 두 공간, 쐐기공간의 기본군, wedge sum, wedge of spaces, one-point union, fundamental group of a wedge]
kind: theorem
field: algebraic-topology
msc: ["55Q05", "57M05"]
level: undergrad
summary: 밑점을 정한 두 공간을 밑점 하나에서만 붙인 쐐기공간을 곱공간의 부분공간으로 정의하고, 두 조각에서 밑점의 값이 같은 연속함수는 하나로 이어진다는 것을 보인다. 두 공간이 경로연결이고 두 밑점에 그 점으로 변형 수축되는 열린 근방이 있으면, 쐐기공간의 기본군은 두 기본군의 자유곱이다.
requires: [set, subset, set-operations, cartesian-product, function, image-and-preimage, function-composition, inverse-function, injective-surjective-bijective, interval, topological-space, closed-set, neighborhood, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, product-topology, maps-into-a-product, homeomorphism, continuous-path, path-connected-space, fundamental-group, induced-homomorphism, simply-connected-space, wedge-of-complexes, retraction, deformation-retraction, unit-circle-parametrization, exponential-covering-of-circle, fundamental-group-of-circle, fundamental-group-of-torus, group, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, group-presentation, free-product-of-groups, van-kampen-theorem, van-kampen-consequences]
proof: full
sources:
  - ref: chen-napkin
    loc: "Some topological constructions 장, Disjoint union and wedge sum 절의 정의 wedge sum 과 예 S¹ ∨ S¹ is a figure eight, 그 뒤 문단, topology/constructions.tex:233–263"
    checked: original
    note: "출처는 쐐기공간을 서로소인 합 X ⨿ Y 에서 두 밑점만 같다고 한 몫공간으로 정의한다. 이 항목은 곱공간의 부분공간으로 정의하고, 두 조각에서 정한 연속함수를 하나로 이을 수 있다는 성질을 (2)로 증명한다. 출처는 밑점이 무엇인지 분명하거나 상관없을 때 적지 않는다고 말한다. 이 항목의 기호 X ∨ Y 도 밑점을 적지 않는다. 예시 '두 원의 쐐기공간'은 출처의 예와 같은 대상이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, Corollary 4.6 과 증명, p. 12; 4.1 Fundamental groups of knot and link complements, p. 14"
    checked: original
    note: "(4)는 Corollary 4.6 에서 공간이 둘인 경우이다. 출처는 경로연결 공간의 집합 전체의 쐐기공간에 대하여, 밑점마다 그 점이 변형 수축인 열린 근방이 있으면 기본군이 자유곱이라고 진술한다. 증명의 길도 같다. 출처는 조각 Xⱼ 를 다른 조각들의 근방으로 두껍게 한 열린집합 Xⱼ′ 에 판 카펜 정리를 쓰고, 둘 이상의 교집합이 축약가능하며 Xⱼ 가 Xⱼ′ 의 변형 수축이라고 적는다. 이 항목은 그 변형 수축을 식으로 적어 확인한다. p. 14 는 서로 걸린 두 원의 여집합이 (S¹ × S¹) ∨ S² 로 변형 수축된다고 적는다. 예시 '원환면과 원의 쐐기공간'과 같이 원환면에 다른 공간을 한 점에서 붙인 것이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.3 Cup Products 절, Definition 8.3.3, Examples 8.3.1, 8.3.2, p. 175–176"
    checked: original
    note: "출처는 X ∨ Y 를 wedge product 라 부르고 'the union of X and Y with one point in common' 이라고 정한다. 예로 든 S¹ ∨ S¹ 이 8자 꼴이라는 것은 예시 '두 원의 쐐기공간'과 같다. Example 8.3.2 는 S¹ ∨ S¹ ∨ S² 를 원환면과 견주어, 호몰로지 군이 같지만 호모토피 동치가 아님을 코호몰로지 환으로 보인다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
위상공간은 [[topological-space|위상공간]], 부분공간 위상은 [[subspace-topology|부분공간 위상]], 곱공간 $X \times Y$의 위상은 [[product-topology|두 공간의 곱위상]], 위상동형사상과 $\simeq$는 [[homeomorphism|위상동형사상]]의 것이다. 경로연결은 [[path-connected-space|경로연결 공간]], 단일연결은 [[simply-connected-space|단일연결 공간]], 수축사상은 [[retraction|수축사상]], 변형 수축은 [[deformation-retraction|변형 수축]], 기본군과 유도 준동형은 [[fundamental-group|기본군]]과 [[induced-homomorphism|연속사상이 유도하는 준동형]]의 것이다. 자유곱 $\amalg$과 합친 준동형은 [[free-product-of-groups|자유곱]]의 것이다. $X$와 $Y$는 위상공간이고 $x_0 \in X$, $y_0 \in Y$이다. $p_X : X \times Y \to X$, $p_Y : X \times Y \to Y$는 사영이다.

**쐐기공간.** 곱공간 $X \times Y$의 부분집합
$$
\begin{aligned}
X \vee Y = \{&(x, y) \in X \times Y : \\
&x = x_0 \text{이거나 } y = y_0\}
\end{aligned}
$$
에 부분공간 위상을 준 것을 $x_0$과 $y_0$에서 붙인 $X$와 $Y$의 **쐐기공간**(wedge sum)이라 하고, $(x_0, y_0)$을 그 밑점으로 한다. $X \vee Y$는 $x_0$과 $y_0$에 따라 정해지지만 기호에는 적지 않으므로, 이 기호를 쓸 때는 두 점을 먼저 밝힌다. 두 함수
$$
\begin{aligned}
&k_X : X \to X \vee Y, \quad k_X(x) = (x, y_0), \\
&k_Y : Y \to X \vee Y, \quad k_Y(y) = (x_0, y)
\end{aligned}
$$
를 둔다.

**이름에 관하여.** 이것은 단체 복합체의 [[wedge-of-complexes|쐐기]]와 다른 대상이다. 그것은 꼭짓점 하나를 공유하는 두 복합체의 합집합이고, 이것은 위상공간이다. 기호 $\vee$는 다른 강의에서 쌍대공간이나 "또는"을 나타내기도 한다.

다음이 성립한다.

1. (두 조각)
   - (i) $k_X$는 $X$에서 $X \vee Y$의 부분공간 $X \times \{y_0\}$으로의 위상동형사상이고, $k_Y$는 $Y$에서 부분공간 $\{x_0\} \times Y$로의 위상동형사상이다. 두 부분공간의 합집합은 $X \vee Y$이고 교집합은 $\{(x_0, y_0)\}$이다. $\{y_0\}$이 $Y$의 닫힌집합이면 $X \times \{y_0\}$은 $X \vee Y$의 닫힌집합이고, $\{x_0\}$이 $X$의 닫힌집합이면 $\{x_0\} \times Y$는 $X \vee Y$의 닫힌집합이다.
   - (ii) $(x, y)$를 $(x, y_0)$으로 보내는 함수 $X \vee Y \to X \times \{y_0\}$과 $(x, y)$를 $(x_0, y)$로 보내는 함수 $X \vee Y \to \{x_0\} \times Y$는 수축사상이다.
   - (iii) $x_0$에서의 $(k_X)_*$와 $y_0$에서의 $(k_Y)_*$는 단사이다.
2. (이어 붙인 함수) $Z$가 위상공간이고 $f : X \to Z$와 $g : Y \to Z$가 $f(x_0) = g(y_0)$인 연속함수이면, $h \circ k_X = f$이고 $h \circ k_Y = g$인 함수 $h : X \vee Y \to Z$가 정확히 하나 있고, $h$는 연속이다.
3. (모양)
   - (i) $X \vee Y$가 경로연결인 것은 정확히 $X$와 $Y$가 모두 경로연결일 때이다.
   - (ii) $(x, y)$를 $(y, x)$로 보내는 함수는 $X \vee Y$에서 $y_0$과 $x_0$에서 붙인 $Y \vee X$로의 위상동형사상이다.
   - (iii) $Y = \{y_0\}$이면 $k_X : X \to X \vee Y$는 위상동형사상이다.
4. (기본군) $X$와 $Y$가 경로연결 공간이고, $x_0$을 원소로 갖는 $X$의 열린집합 $N_X$와 $y_0$을 원소로 갖는 $Y$의 열린집합 $N_Y$가 있어 $N_X$는 $\{x_0\}$으로, $N_Y$는 $\{y_0\}$으로 변형 수축된다고 하자. 그러면 $(k_X)_*$와 $(k_Y)_*$를 합친 준동형
   $$
   \begin{aligned}
   &\pi_1(X, x_0) \amalg \pi_1(Y, y_0) \\
   &\quad \to \pi_1(X \vee Y, (x_0, y_0))
   \end{aligned}
   $$
   은 동형사상이다.
5. (단일연결) (4)의 가정 아래에서, $X \vee Y$가 단일연결인 것은 정확히 $X$와 $Y$가 모두 단일연결일 때이다.
:::

:::english
Topological spaces, the subspace topology, the topology of a product space $X \times Y$, homeomorphisms, $\simeq$, path-connected and simply connected spaces, retractions, deformation retractions, the fundamental group, induced homomorphisms, the free product $\amalg$ and combined homomorphisms are as in the corresponding entries. $X$ and $Y$ are topological spaces, $x_0 \in X$ and $y_0 \in Y$. The maps $p_X : X \times Y \to X$ and $p_Y : X \times Y \to Y$ are the projections.

**The wedge.** The subset $X \vee Y = \{(x, y) \in X \times Y : x = x_0 \text{ or } y = y_0\}$ of the product space $X \times Y$, with the subspace topology, is called the wedge sum of $X$ and $Y$ joined at $x_0$ and $y_0$; its base point is $(x_0, y_0)$. It depends on $x_0$ and $y_0$, which are not shown in the notation, so the two points are specified before the notation is used. We define $k_X : X \to X \vee Y$ by $k_X(x) = (x, y_0)$ and $k_Y : Y \to X \vee Y$ by $k_Y(y) = (x_0, y)$.

**On the name.** This is different from the wedge of simplicial complexes. That is the union of two complexes sharing one vertex; this is a topological space. In other courses the symbol $\vee$ also denotes a dual space or "or".

The following hold.

1. (The two pieces)
   - (i) $k_X$ is a homeomorphism from $X$ onto the subspace $X \times \{y_0\}$ of $X \vee Y$, and $k_Y$ is a homeomorphism from $Y$ onto the subspace $\{x_0\} \times Y$. The union of the two subspaces is $X \vee Y$ and their intersection is $\{(x_0, y_0)\}$. If $\{y_0\}$ is closed in $Y$, then $X \times \{y_0\}$ is closed in $X \vee Y$; if $\{x_0\}$ is closed in $X$, then $\{x_0\} \times Y$ is closed in $X \vee Y$.
   - (ii) The map $X \vee Y \to X \times \{y_0\}$ sending $(x, y)$ to $(x, y_0)$ and the map $X \vee Y \to \{x_0\} \times Y$ sending $(x, y)$ to $(x_0, y)$ are retractions.
   - (iii) $(k_X)_*$ at $x_0$ and $(k_Y)_*$ at $y_0$ are injective.
2. (Gluing maps) If $Z$ is a topological space and $f : X \to Z$, $g : Y \to Z$ are continuous with $f(x_0) = g(y_0)$, then there is exactly one function $h : X \vee Y \to Z$ with $h \circ k_X = f$ and $h \circ k_Y = g$, and $h$ is continuous.
3. (Shape)
   - (i) $X \vee Y$ is path-connected exactly when $X$ and $Y$ are both path-connected.
   - (ii) The map sending $(x, y)$ to $(y, x)$ is a homeomorphism from $X \vee Y$ onto $Y \vee X$ joined at $y_0$ and $x_0$.
   - (iii) If $Y = \{y_0\}$, then $k_X : X \to X \vee Y$ is a homeomorphism.
4. (Fundamental group) Let $X$ and $Y$ be path-connected, and suppose there are an open set $N_X$ of $X$ containing $x_0$ and an open set $N_Y$ of $Y$ containing $y_0$ such that $N_X$ deformation retracts onto $\{x_0\}$ and $N_Y$ deformation retracts onto $\{y_0\}$. Then the homomorphism $\pi_1(X, x_0) \amalg \pi_1(Y, y_0) \to \pi_1(X \vee Y, (x_0, y_0))$ combining $(k_X)_*$ and $(k_Y)_*$ is an isomorphism.
5. (Simple connectedness) Under the assumptions of 4, $X \vee Y$ is simply connected exactly when $X$ and $Y$ are both simply connected.
:::

## 직관

둥글게 만 철사 두 개를 한 곳에서만 용접해 붙였다고 생각해 봅시다. 용접한 자리가 밑점이고, 한 철사에서 다른 철사로 가려면 반드시 그 자리를 지나야 합니다. 쐐기공간은 두 공간을 이렇게 한 점에서만 붙인 것입니다.

곱공간의 부분집합으로 적으면 이 그림이 좌표로 나타납니다. $X \times \{y_0\}$은 가로축, $\{x_0\} \times Y$는 세로축이고, 쐐기공간은 두 축을 합친 십자입니다. 가로축 위를 움직이는 동안 둘째 좌표는 $y_0$에 멈춰 있고, 세로축으로 옮겨 타려면 첫째 좌표가 $x_0$에 와야 합니다.

밑점에서 떠나 밑점으로 돌아오는 경로는 가로축에서 한 일과 세로축에서 한 일을 번갈아 적은 기록이 됩니다. 두 축은 한 점만 공유하므로 그 기록들 사이에 새로 생기는 약속이 없습니다. 그래서 기본군은 자유곱입니다.

판 카펜 정리를 쓰려면 두 조각이 열린집합이어야 하는데, 축은 보통 쐐기공간의 열린집합이 아닙니다. 그래서 각 축을 상대 축의 짧은 토막만큼 두껍게 합니다. 이 토막을 밑점으로 오므릴 수 있다는 것이 (4)의 변형 수축 가정입니다. 두껍게 해도 기본군이 달라지지 않고, 두 두꺼운 축의 교집합은 밑점으로 오므라드는 작은 십자입니다.

## 증명

:::idea
(1)–(3)은 곱공간의 단면과 사영에서 나온다. (4)는 $U = (X \times N_Y) \cap (X \vee Y)$와 $V = (N_X \times Y) \cap (X \vee Y)$에 [[van-kampen-consequences|판 카펜 정리의 따름정리]]의 (1)을 쓴다. 두 변형 수축을 좌표마다 써서 $U$는 가로축으로, $V$는 세로축으로, $U \cap V$는 밑점으로 변형 수축됨을 보인다.
:::

:::hint
(2)에서 $Z$의 열린집합 $O$의 역상을 적어 보자. $f(x_0) \in O$인 경우와 아닌 경우에 $(x, y) \in X \vee Y$의 상이 $O$에 들 조건을 $f(x) \in O$와 $g(y) \in O$로 적으면 어떻게 되는가?
:::

:::hint
(4)에서 $U$의 점 $(x, y)$는 $x = x_0$이거나 $y = y_0$이다. $N_Y$의 변형 수축 $H_Y$로 둘째 좌표만 움직이면 두 경우에 모두 $X \vee Y$를 벗어나지 않는가?
:::

:::proof
**(1)의 증명.** (i) [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (4)의 (iii)과 (ii)에 의해 $k_X$와 $k_Y$는 $X \times Y$의 부분공간 $X \times \{y_0\}$, $\{x_0\} \times Y$로의 위상동형사상이다. $X \times \{y_0\} \subseteq X \vee Y \subseteq X \times Y$이므로 $X \vee Y$의 부분공간으로 본 위상과 $X \times Y$의 부분공간으로 본 위상은 같다(부분공간 위상의 (4)). $\{x_0\} \times Y$도 그렇다. 합집합과 교집합은 정의에서 바로 나온다. $\{y_0\}$이 $Y$의 닫힌집합이면 $X \times \{y_0\}$은 $X \times Y$의 닫힌집합이고(두 공간의 곱위상의 (4)), 따라서 $X \vee Y$의 닫힌집합이다. $\{x_0\}$이 $X$의 닫힌집합일 때 $\{x_0\} \times Y$도 같은 까닭으로 닫힌집합이다.

(ii) 첫째 함수는 $k_X$와 $p_X$를 $X \vee Y$로 제한한 것의 합성이므로 연속이고, $(x, y_0)$을 자신으로 보낸다. 둘째 함수는 $k_Y$와 $p_Y$를 제한한 것의 합성이므로 연속이고, $(x_0, y)$를 자신으로 보낸다.

(iii) $p_X \circ k_X$는 $X$의 항등함수이므로 연속사상이 유도하는 준동형의 (3)에 의해 $(p_X)_* \circ (k_X)_*$는 항등함수이고 $(k_X)_*$는 단사이다. $p_Y \circ k_Y$는 $Y$의 항등함수이므로 $(k_Y)_*$도 단사이다.

**(2)의 증명.** $h$가 있으면 $h(x, y_0) = f(x)$이고 $h(x_0, y) = g(y)$이다. (1)의 (i)에 의해 $X \vee Y$의 모든 점은 이 두 꼴 가운데 하나이므로 $h$는 많아야 하나이다. 두 꼴에 모두 드는 점은 $(x_0, y_0)$뿐이고 그 점에서 두 값은 $f(x_0) = g(y_0)$으로 같다. 따라서 이 식으로 $h$가 정해진다.

$O$가 $Z$의 열린집합이라 하자. $c = f(x_0) = g(y_0)$으로 쓴다.

- $c \in O$인 경우. $(x, y) \in X \vee Y$에 대하여 $h(x, y) \in O$인 것은 정확히 $f(x) \in O$이고 $g(y) \in O$일 때이다. $y = y_0$이면 $g(y) = c \in O$이고 $h(x, y) = f(x)$이며, $x = x_0$이면 $f(x) = c \in O$이고 $h(x, y) = g(y)$이기 때문이다. 따라서
  $$
  \begin{aligned}
  h^{-1}(O) = {}&(f^{-1}(O) \times g^{-1}(O)) \\
  &\cap (X \vee Y)
  \end{aligned}
  $$
  이다.
- $c \notin O$인 경우. $h(x, y) \in O$인 것은 정확히 $f(x) \in O$이거나 $g(y) \in O$일 때이다. $y = y_0$이면 $g(y) = c \notin O$이고, $x = x_0$이면 $f(x) = c \notin O$이기 때문이다. 따라서
  $$
  \begin{aligned}
  h^{-1}(O) = {}&\bigl((f^{-1}(O) \times Y) \\
  &\cup (X \times g^{-1}(O))\bigr) \\
  &\cap (X \vee Y)
  \end{aligned}
  $$
  이다.

두 경우에 $h^{-1}(O)$는 $X \times Y$의 열린집합과 $X \vee Y$의 교집합이므로 $X \vee Y$의 열린집합이다. 곧 $h$는 연속이다.

**(3)의 증명.** (i) $X \vee Y$가 경로연결이고 $x, x' \in X$이면 $k_X(x)$에서 $k_X(x')$으로 가는 연속 경로가 있고, 그것과 $p_X$의 합성은 $x$에서 $x'$으로 가는 $X$의 연속 경로이다([[continuous-path|연속 경로]]의 (4)). $p_Y$와 $k_Y$를 쓰면 $Y$도 경로연결이다. 거꾸로 $X$와 $Y$가 경로연결이면, $(x, y_0)$에는 $x_0$에서 $x$로 가는 연속 경로와 $k_X$의 합성이, $(x_0, y)$에는 $y_0$에서 $y$로 가는 연속 경로와 $k_Y$의 합성이 $(x_0, y_0)$에서 간다. 경로연결 공간의 (2)에 의해 $X \vee Y$는 경로연결이다.

(ii) 사영과 곱으로 가는 함수의 (5)의 위상동형사상 $X \times Y \to Y \times X$는 $X \vee Y$를 $Y \vee X$로 보내고, 그 역함수는 $Y \vee X$를 $X \vee Y$로 보낸다. 위상동형사상의 제한은 상으로의 위상동형사상이다([[subspace-and-continuity|부분공간 위상과 연속]]의 (5)).

(iii) $Y = \{y_0\}$이면 $X \vee Y = X \times \{y_0\}$이므로 (1)의 (i)이다.

**(4)의 증명.** $H_X$와 $H_Y$를 각각 $N_X$에서 $\{x_0\}$으로, $N_Y$에서 $\{y_0\}$으로의 변형 수축이라 하고 $b = (x_0, y_0)$이라 하자.
$$
\begin{aligned}
U &= (X \times N_Y) \cap (X \vee Y), \\
V &= (N_X \times Y) \cap (X \vee Y)
\end{aligned}
$$
는 $X \vee Y$의 열린집합이다. $(x, y_0) \in U$이고 $(x_0, y) \in V$이므로 $U \cup V = X \vee Y$이고, $b \in U \cap V$이다. 또 $U \cap V = (N_X \times N_Y) \cap (X \vee Y)$이다.

*$U$는 $X \times \{y_0\}$으로 변형 수축된다.* $(x, y) \in U$, $t \in [0, 1]$에 대하여
$$
K_U((x, y), t) = (x, H_Y(y, t))
$$
로 두자. $x = x_0$이면 값의 첫째 성분이 $x_0$이고, $y = y_0$이면 $H_Y(y_0, t) = y_0$이다. 어느 경우에도 값은 $X \vee Y$에 속하고 둘째 성분은 $N_Y$에 속하므로 값은 $U$에 속한다. $((x, y), t)$를 $x$로 보내는 함수와 $(y, t)$로 보내는 함수는 연속이므로 두 성분은 연속이고, $K_U$는 연속이다. $K_U((x, y), 0) = (x, y)$, $K_U((x, y), 1) = (x, y_0)$이고 $K_U((x, y_0), t) = (x, y_0)$이다.

*$V$는 $\{x_0\} \times Y$로 변형 수축된다.* $(x, y) \in V$, $t \in [0, 1]$에 대하여
$$
K_V((x, y), t) = (H_X(x, t), y)
$$
로 두자. $y = y_0$이면 값의 둘째 성분이 $y_0$이고, $x = x_0$이면 $H_X(x_0, t) = x_0$이므로 값은 $V$에 속한다. 두 성분이 연속이므로 $K_V$는 연속이다. $K_V((x, y), 0) = (x, y)$, $K_V((x, y), 1) = (x_0, y)$이고 $K_V((x_0, y), t) = (x_0, y)$이다.

*$U \cap V$는 $\{b\}$로 변형 수축된다.* $(x, y) \in U \cap V$, $t \in [0, 1]$에 대하여 $(H_X(x, t), H_Y(y, t))$를 값으로 하는 함수를 쓴다. $x = x_0$이면 첫째 성분이 $x_0$이고 $y = y_0$이면 둘째 성분이 $y_0$이므로 값은 $U \cap V$에 속한다. 두 성분이 연속이므로 이 함수는 연속이다. $t = 0$에서의 값은 $(x, y)$, $t = 1$에서의 값은 $b$이고, $b$에서의 값은 늘 $b$이다.

$X \times \{y_0\}$과 $\{x_0\} \times Y$는 $X$와 $Y$에 위상동형이므로 경로연결이고, 한 점 집합은 경로연결이고 단일연결이다. [[deformation-retraction|변형 수축]]의 (3)에 의해 $U$와 $V$는 경로연결이고 $U \cap V$는 단일연결이다. 단일연결 공간은 경로연결이므로 판 카펜 정리의 따름정리의 (1)을 쓸 수 있고, 포함함수 $j_U : U \to X \vee Y$와 $j_V : V \to X \vee Y$에 대하여 $(j_U)_*$와 $(j_V)_*$를 합친 준동형
$$
\begin{aligned}
\Theta : {}&\pi_1(U, b) \amalg \pi_1(V, b) \\
&\to \pi_1(X \vee Y, b)
\end{aligned}
$$
는 동형사상이다.

$k_X$를 $X$에서 $U$로의 함수로 본 것을 $k_U$, $k_Y$를 $Y$에서 $V$로의 함수로 본 것을 $k_V$라 하자. $k_U$는 위상동형사상 $X \to X \times \{y_0\}$과 포함함수 $X \times \{y_0\} \to U$의 합성이다. 앞의 것은 연속사상이 유도하는 준동형의 (4)에 의해, 뒤의 것은 변형 수축의 (2)에 의해 기본군의 동형사상을 유도하므로 $(k_U)_*$는 동형사상이다. $k_V$는 위상동형사상 $Y \to \{x_0\} \times Y$와 포함함수 $\{x_0\} \times Y \to V$의 합성이므로 $(k_V)_*$도 동형사상이다. 자유곱의 (6)에 의해 $(k_U)_* \amalg (k_V)_*$는 동형사상이다. $j_U \circ k_U = k_X$이고 $j_V \circ k_V = k_Y$이므로, 동형사상 $\Theta \circ ((k_U)_* \amalg (k_V)_*)$는 자유곱에 딸린 두 준동형과 합성하면 $(k_X)_*$와 $(k_Y)_*$가 된다. 자유곱의 (2)의 유일성에 의해 이것은 $(k_X)_*$와 $(k_Y)_*$를 합친 준동형이다.

**(5)의 증명.** $X \vee Y$는 (3)의 (i)에 의해 경로연결이다. 단일연결 공간의 (1)에 의해, 세 공간이 단일연결인지는 밑점에서의 기본군의 원소가 하나뿐인지로 정해진다. $X$와 $Y$가 단일연결이면 (4)와 자유곱의 (9)에 의해 $\pi_1(X \vee Y, b)$의 원소는 하나뿐이다. $X \vee Y$가 단일연결이면 (1)의 (iii)에 의해 $\pi_1(X, x_0)$과 $\pi_1(Y, y_0)$의 원소도 하나뿐이다.
:::

## 예시와 반례

:::example[두 원의 쐐기공간]
$X = Y = \mathbb{T}$, $x_0 = y_0 = 1$이라 합시다. $\mathbb{T} \vee \mathbb{T}$는 원환면 $\mathbb{T} \times \mathbb{T}$ 위의 두 원 $\mathbb{T} \times \{1\}$과 $\{1\} \times \mathbb{T}$를 합친 것이고, 8자 꼴입니다.

$N = \mathbb{T} - \{-1\}$은 $1$을 원소로 갖는 열린집합이고, [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (ii)에 의해 $e$는 열린구간 $(-\tfrac{1}{2}, \tfrac{1}{2})$에서 $N$으로의 위상동형사상입니다. 열린구간은 $(u, t)$에서의 값이 $(1 - t)u$인 함수로 $\{0\}$으로 변형 수축되므로, 이것을 $e$로 옮기면 $N$은 $\{1\}$로 변형 수축됩니다. (4)에 의해
$$
\pi_1(\mathbb{T} \vee \mathbb{T}, (1, 1)) \cong \mathbb{Z} \amalg \mathbb{Z}
$$
입니다. 첫째 원을 한 바퀴 돈 경로류를 $a$, 둘째 원을 한 바퀴 돈 경로류를 $b$라 하면 $ab \ne ba$입니다. 그러나 원환면에서는 $a$와 $b$의 상이 서로 교환됩니다([[fundamental-group-of-torus|원환면의 기본군]]의 (3)의 (iii)). 8자 꼴에서 줄일 수 없던 $aba^{-1}b^{-1}$이 원환면의 면을 지나면 줄어듭니다.
:::

:::example[원환면과 원의 쐐기공간]
$X = \mathbb{T} \times \mathbb{T}$, $x_0 = (1, 1)$, $Y = \mathbb{T}$, $y_0 = 1$이라 합시다. 앞의 예의 $N$에 대하여 $N \times N$은 $(1, 1)$을 원소로 갖는 열린집합이고, 두 좌표를 함께 움직이면 $\{(1, 1)\}$로 변형 수축됩니다. (4)에 의해 기본군은 $(\mathbb{Z} \times \mathbb{Z}) \amalg \mathbb{Z}$와 동형입니다. 세 글자 $a$, $b$, $c$에 대하여 [[free-product-of-groups|자유곱]]의 (7)로 표시를 적으면 $\langle a, b, c \mid ab = ba \rangle$입니다. 원환면의 두 방향은 서로 교환되고, 붙인 원을 도는 $c$는 $a$와도 $b$와도 교환되지 않습니다.
:::

:::counterexample[밑점을 바꾸면 다른 공간이 된다]
$X = Y = [0, 1]$이라 합시다. $x_0 = y_0 = 0$이면 $X \vee Y$는 두 선분을 끝에서 이은 것이고 닫힌구간과 위상동형입니다. $x_0 = y_0 = \tfrac{1}{2}$이면 $X \vee Y$는 네 팔이 가운데에서 만나는 십자입니다. 십자에서 가운데 점을 빼면 경로 성분이 넷이 되지만, 닫힌구간에서는 어느 점을 빼도 경로 성분이 둘 이하입니다. 두 쐐기공간은 위상동형이 아닙니다. $X \vee Y$라고 쓸 때 밑점을 밝혀야 하는 까닭입니다.
:::

## 확인 질문

:::check[(2)에서 $f(x_0) = g(y_0)$이라는 가정을 빼면 어디가 깨지는가?]
점 $(x_0, y_0)$은 $k_X(x_0)$이면서 $k_Y(y_0)$이므로 $h(x_0, y_0)$은 $f(x_0)$이면서 $g(y_0)$이어야 합니다. 둘이 다르면 $h$라는 함수가 없습니다. 연속을 따지기도 전에 막힙니다.
:::

:::check[(4)의 가정에서 $N_X$를 $X$ 전체로 잡을 수 있는 것은 언제이고, 그때 결론은 무엇인가?]
$X$가 $\{x_0\}$으로 변형 수축될 때입니다. 그러면 $X$는 단일연결이고 $\pi_1(X, x_0)$은 자명군이므로, (4)와 자유곱의 (9)에 의해 $(k_Y)_* : \pi_1(Y, y_0) \to \pi_1(X \vee Y, (x_0, y_0))$은 동형사상입니다. 원에 선분 하나를 붙여도 기본군은 $\mathbb{Z}$ 그대로인 것이 이 경우입니다.
:::
