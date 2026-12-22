---
title: 덮개 변환
title_en: Deck Transformation
aliases: [덮개 변환군, 덮개 변환 전체의 군, 피복 변환, 피복 사상의 대칭, deck transformation, deck transformation group, covering transformation]
kind: definition
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: 피복 사상 p 의 덮개 변환은 피복 공간에서 자기 자신으로 가는 위상동형사상으로서 p 의 값을 바꾸지 않는 것이다. 덮개 변환 전체는 합성으로 군을 이룬다. 피복 공간이 연결이면 덮개 변환은 한 점에서의 값으로 정해지고 항등함수가 아니면 고정점이 없다. 공간이 국소 경로연결이고 피복 공간이 경로연결이면, 한 섬유의 두 점을 옮기는 덮개 변환이 있는지는 두 점의 부분군이 같은지로 정해진다.
requires: [covering-map, maps-of-coverings, homeomorphism, inverse-function, symmetric-group, group-action, connected-space, path-connected-space, locally-path-connected-space, fundamental-group-acts-on-a-fiber, number-of-sheets, subgroup, exponential-covering-of-circle, roots-of-unity, su2-covers-so3, subgroup-criteria, group-action-examples, finite-set, subset-of-finite-set, number-of-elements-is-unique, path-lifting, max-metric-and-product-topology, continuous-map, circle-from-interval, simply-connected-space, unit-circle-parametrization, continuity-of-complex-operations, subspace-and-continuity, power-of-a-complex-number, group-isomorphism, unit-quaternions, matrix-space-metric, continuity-in-metric-spaces, fundamental-group-of-circle]
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "7.22절 Definition 7.23 과 그 뒤의 문장, p. 27; 7절의 Cov(X)(p, p) 의 식, p. 20; Example 2.4, p. 6; 8절 Lemma 8.3 앞의 문단, p. 28"
    checked: original
    note: "출처는 피복 사상 p : Y → X 에서 자기 자신으로 가는 Cov(X)(Y, Y) 의 원소를 deck transformations 라 부른다. 이름을 따로 정의하는 자리는 없고 정규 피복의 정의와 그 앞의 예에서 쓴다. (6)은 그 정의 바로 뒤의 문장 'If the action is transitive at some point, then it is transitive at all points.' 이고, 출처는 증명을 적지 않는다. p. 20 은 X 가 경로연결이고 국소 경로연결이며 반국소 단일연결이라는 그 절의 가정 아래에서, 연결인 피복 공간의 Cov(X)(p, p) 가 π₁(Y)\\N(π₁(Y)) 와 같다고 적는다. (5)는 어느 점이 어느 점으로 옮겨지는지를 들어올림으로 말한 것이고, X 가 국소 경로연결이고 Y 가 경로연결이라는 것만 가정한다. (7)의 (i)과 (ii)의 피복 사상은 Example 2.4(p. 6)의 p_∞ 와 p_n 이다. 예시 '$q_4$의 덮개 변환 넷'의 피복 사상도 그 p_n 이다. (7)의 (iii)은 8절이 SO(3) = {±1}\\Sp(1) 로 적는 두 겹 피복이다."
  - ref: mathlib4-free-groups
    loc: "Homotopy/Lifting.lean:589–607"
    checked: original
    note: "정리 monodromy_toPermFiber 와 commute_monodromyPerm_toPermFiber 는 군의 작용에서 온 피복 사상에서 군의 원소가 섬유의 점을 옮기는 것과 X 의 경로류가 섬유의 점을 옮기는 것이 교환된다는 형식 증명이다. (4)의 d(y·a) = d(y)·a 와 같은 내용이다."
  - ref: niu-finitely-generated-free-groups
    loc: "Theorem 3 의 증명, p. 4; Theorem 6 의 증명, p. 6"
    checked: original
    note: "출처는 섬유의 두 점마다 한 점을 다른 점으로 옮기는 덮개 변환이 있다는 것으로 정규 피복 공간을 알아본다. (6)은 이것을 한 섬유에서만 확인해도 된다는 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
피복 사상과 섬유, 판의 족과 판은 [[covering-map|피복 사상]]의 것이고, $X$ 위의 사상과 $X$ 위의 위상동형사상은 [[maps-of-coverings|피복 공간 사이의 사상]]의 것이다. 위상동형사상은 [[homeomorphism|위상동형사상]], 항등함수 $i_Y$는 [[inverse-function|역관계와 역함수]]의 것이고, 집합 $Y$의 대칭군 $S_Y$와 그 곱(합성)은 [[symmetric-group|대칭군]], 작용은 [[group-action|군의 작용]]의 것이다. 연결공간은 [[connected-space|연결공간]], 경로연결 공간은 [[path-connected-space|경로연결 공간]], 국소 경로연결 공간은 [[locally-path-connected-space|국소 경로연결 공간]]의 것이다. 섬유의 점을 옮기는 $y \cdot a$와 부분군 $P_y$는 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 것이고, 장수는 [[number-of-sheets|피복 사상의 장수]]의 것이다.

아래에서 $p : Y \to X$는 피복 사상이다.

**덮개 변환.** $p$에서 $p$로 가는 $X$ 위의 위상동형사상, 곧 위상동형사상 $d : Y \to Y$로서 $p \circ d = p$인 것을 $p$의 **덮개 변환**(deck transformation)이라 한다. $p$의 덮개 변환 전체의 집합을 $\operatorname{Deck}(p)$로 쓴다. 덮개 변환은 전단사이므로 $\operatorname{Deck}(p) \subseteq S_Y$이다.

다음이 성립한다.

1. (군)
   - (i) $\operatorname{Deck}(p)$는 $S_Y$의 [[subgroup|부분군]]이다. 따라서 합성으로 군을 이루고, 그 항등원은 $i_Y$이며, $(d, y)$를 $d(y)$로 보내는 함수는 군 $\operatorname{Deck}(p)$의 $Y$ 위의 작용이다.
   - (ii) $d \in \operatorname{Deck}(p)$이고 $x \in X$이면, $d$를 섬유 $p^{-1}(\{x\})$로 제한한 것은 $p^{-1}(\{x\})$에서 자신으로 가는 전단사이다.
2. (한 점에서 정해진다) $Y$가 연결공간이고 $d, d' \in \operatorname{Deck}(p)$라 하자.
   - (i) $Y$의 한 점 $y$에서 $d(y) = d'(y)$이면 $d = d'$이다.
   - (ii) $d \ne i_Y$이면 $Y$의 모든 점 $y$에서 $d(y) \ne y$이다.
   - (iii) $\mathcal{V}$가 고르게 덮인 $X$의 열린집합 위의 판의 족이고 $V \in \mathcal{V}$이며 $d \ne i_Y$이면 $d(V) \cap V = \emptyset$이다.
3. (섬유로 가는 단사) $Y$가 연결공간이고 $y_0 \in Y$이면, $d$를 $d(y_0)$으로 보내는 함수 $\operatorname{Deck}(p) \to p^{-1}(\{p(y_0)\})$는 단사이다. $X$가 공집합이 아닌 경로연결 공간이고 $p$의 장수가 자연수 $n$이면 $\operatorname{Deck}(p)$는 유한군이고 $|\operatorname{Deck}(p)| \le n$이다.
4. (기본군과의 관계) $d \in \operatorname{Deck}(p)$이고 $y \in Y$, $a \in \pi_1(X, p(y))$이면
   $$
   d(y \cdot a) = d(y) \cdot a
   $$
   이고 $P_{d(y)} = P_y$이다.
5. (덮개 변환이 있을 조건) $X$가 국소 경로연결이고 $Y$가 경로연결이라 하자.
   - (i) $y$, $y'$이 $p$의 같은 섬유의 점이면, $d(y) = y'$인 $d \in \operatorname{Deck}(p)$가 있는 것은 정확히 $P_y = P_{y'}$일 때이다.
   - (ii) $y \in Y$이고 $a \in \pi_1(X, p(y))$이면, $d(y) = y \cdot a$인 $d \in \operatorname{Deck}(p)$가 있는 것은 정확히 $a^{-1} P_y\, a = P_y$일 때이다.

   (i)과 (ii)에서 그런 $d$는 있으면 하나뿐이다.
6. (한 섬유에서 모든 섬유로) $X$가 경로연결이고 $x_0 \in X$라 하자. $p^{-1}(\{x_0\})$의 모든 점 $y$, $y'$에 대하여 $d(y) = y'$인 $d \in \operatorname{Deck}(p)$가 있으면, 모든 $x \in X$와 $p^{-1}(\{x\})$의 모든 점 $y$, $y'$에 대하여 $d(y) = y'$인 $d \in \operatorname{Deck}(p)$가 있다.
7. (예)
   - (i) [[exponential-covering-of-circle|e 는 피복 사상이다]]의 $e : \mathbb{R} \to \mathbb{T}$의 덮개 변환은 정확히, 정수 $k$에 대하여 $t$에서의 값이 $t + k$인 함수 $\tau_k : \mathbb{R} \to \mathbb{R}$이다. $k$를 $\tau_k$로 보내는 함수는 $(\mathbb{Z}, +)$에서 $\operatorname{Deck}(e)$로의 동형사상이다.
   - (ii) $n$이 자연수이고 $q_n : \mathbb{T} \to \mathbb{T}$가 [[number-of-sheets|피복 사상의 장수]]의 (4)의 (i)의 피복 사상 $q_n(z) = z^n$이면, $q_n$의 덮개 변환은 정확히, [[roots-of-unity|1 의 n제곱근]] $\zeta \in \mu_n$에 대하여 $z$에서의 값이 $\zeta z$인 함수 $\sigma_\zeta : \mathbb{T} \to \mathbb{T}$이다. $\zeta$를 $\sigma_\zeta$로 보내는 함수는 $\mu_n$에서 $\operatorname{Deck}(q_n)$으로의 동형사상이고, 따라서 $\operatorname{Deck}(q_n) \cong \mathbb{Z}_n$이다.
   - (iii) [[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$의 덮개 변환은 정확히 둘이고, 항등함수와 $q$에서의 값이 $-q$인 함수이다.
:::

:::english
Covering maps, fibres and sheets are as in the entry on covering maps; maps and homeomorphisms over $X$ are as in the entry on maps between covering spaces; $S_Y$ is the symmetric group of the set $Y$, with composition as its product; $y \cdot a$ and $P_y$ are as in the entry on how the fundamental group moves the points of a fibre; the number of sheets is as in its own entry.

Below, $p : Y \to X$ is a covering map.

**Deck transformations.** A homeomorphism over $X$ from $p$ to $p$, that is, a homeomorphism $d : Y \to Y$ with $p \circ d = p$, is called a **deck transformation** of $p$. The set of all deck transformations of $p$ is written $\operatorname{Deck}(p) \subseteq S_Y$.

The following hold.

1. (Group) (i) $\operatorname{Deck}(p)$ is a subgroup of $S_Y$. Hence it is a group under composition with identity $i_Y$, and sending $(d, y)$ to $d(y)$ is an action of the group $\operatorname{Deck}(p)$ on $Y$. (ii) If $d \in \operatorname{Deck}(p)$ and $x \in X$, then $d$ restricts to a bijection from the fibre $p^{-1}(\{x\})$ to itself.
2. (Determined at one point) Let $Y$ be connected and $d, d' \in \operatorname{Deck}(p)$. (i) If $d(y) = d'(y)$ at one point $y$ of $Y$, then $d = d'$. (ii) If $d \ne i_Y$, then $d(y) \ne y$ for every $y \in Y$. (iii) If $\mathcal{V}$ is a family of sheets over an evenly covered open set of $X$, $V \in \mathcal{V}$ and $d \ne i_Y$, then $d(V) \cap V = \emptyset$.
3. (Injection into a fibre) If $Y$ is connected and $y_0 \in Y$, the map $\operatorname{Deck}(p) \to p^{-1}(\{p(y_0)\})$ sending $d$ to $d(y_0)$ is injective. If moreover $X$ is a nonempty path-connected space and the number of sheets of $p$ is a natural number $n$, then $\operatorname{Deck}(p)$ is a finite group and $|\operatorname{Deck}(p)| \le n$.
4. (Relation with the fundamental group) If $d \in \operatorname{Deck}(p)$, $y \in Y$ and $a \in \pi_1(X, p(y))$, then $d(y \cdot a) = d(y) \cdot a$ and $P_{d(y)} = P_y$.
5. (Existence) Let $X$ be locally path-connected and $Y$ path-connected. (i) If $y$, $y'$ are points of the same fibre of $p$, there is $d \in \operatorname{Deck}(p)$ with $d(y) = y'$ exactly when $P_y = P_{y'}$. (ii) If $y \in Y$ and $a \in \pi_1(X, p(y))$, there is $d \in \operatorname{Deck}(p)$ with $d(y) = y \cdot a$ exactly when $a^{-1} P_y\, a = P_y$. In both cases such a $d$ is unique if it exists.
6. (From one fibre to all fibres) Let $X$ be path-connected and $x_0 \in X$. If for all points $y$, $y'$ of $p^{-1}(\{x_0\})$ there is $d \in \operatorname{Deck}(p)$ with $d(y) = y'$, then the same is true of the fibre over every $x \in X$.
7. (Examples) (i) The deck transformations of $e : \mathbb{R} \to \mathbb{T}$ are exactly the maps $\tau_k$, $\tau_k(t) = t + k$, for integers $k$, and sending $k$ to $\tau_k$ is an isomorphism from $(\mathbb{Z}, +)$ to $\operatorname{Deck}(e)$. (ii) If $n$ is a natural number, the deck transformations of $q_n : \mathbb{T} \to \mathbb{T}$, $q_n(z) = z^n$, are exactly the maps $\sigma_\zeta$, $\sigma_\zeta(z) = \zeta z$, for $n$th roots of unity $\zeta \in \mu_n$; sending $\zeta$ to $\sigma_\zeta$ is an isomorphism from $\mu_n$ to $\operatorname{Deck}(q_n)$, so $\operatorname{Deck}(q_n) \cong \mathbb{Z}_n$. (iii) $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$ has exactly two deck transformations, the identity map and the map sending $q$ to $-q$.
:::

## 직관

피복 공간 $Y$를 $X$ 위에 여러 층으로 쌓인 건물로 보면, 덮개 변환은 건물 전체를 자기 자신 위로 옮기되 모든 점을 바로 위나 아래의 같은 자리로만 보내는 움직임입니다. 아래층 $X$에서 올려다보는 사람은 건물이 움직였는지 알 수 없습니다. 나선 계단 꼴의 $e : \mathbb{R} \to \mathbb{T}$에서는 계단을 정수 층만큼 올리거나 내리는 것이 그런 움직임이고, (7)의 (i)은 그것뿐이라고 말합니다.

$Y$가 이어져 있으면 이 움직임에는 여유가 없습니다. 점 하나를 어디로 보낼지 정하면 이웃한 점들이 끌려가고, 결국 전체가 정해집니다. (2)는 $d$가 $p$를 $p$ 자신을 통해 들어올린 것이라는 데서 나옵니다. 그래서 덮개 변환은 섬유의 점보다 많을 수 없습니다((3)).

섬유의 점을 옮기는 방법은 둘입니다. 하나는 $X$의 닫힌 연속 경로를 따라 걷는 $y \cdot a$이고, 다른 하나는 덮개 변환 $d(y)$입니다. 앞의 것은 점마다 따로 걷는 것이어서 $Y$ 전체의 움직임이 아닐 수 있지만, 두 방법은 서로 간섭하지 않습니다((4)). 걷고 나서 건물을 옮기나, 건물을 옮기고 나서 같은 길을 걸으나 닿는 점이 같습니다.

점 $y$를 같은 섬유의 $y'$으로 옮기는 덮개 변환이 있으려면 두 점에서 본 $Y$의 모습이 같아야 합니다. 그 모습을 재는 것이 $P_y$입니다. $y$에서 출발해 제자리로 돌아오는 길을 $X$에서 본 것 전체가 $P_y$이고, (5)는 이것이 같으면 충분하다고 말합니다.

## 성질의 증명

:::proof
아래에서 "사상 (1)"은 [[maps-of-coverings|피복 공간 사이의 사상]]의 번호, "섬유 (4)"는 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 번호, "두 겹 (2)"는 [[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 번호이다.

**(1).** (i) $i_Y \in \operatorname{Deck}(p)$이고, 사상 (1)에 의해 덮개 변환의 합성과 역함수는 덮개 변환이다. [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $\operatorname{Deck}(p)$는 $S_Y$의 부분군이다. 작용이라는 것은 [[group-action-examples|군의 작용의 예]]의 (2)이다.

(ii) $y \in p^{-1}(\{x\})$이면 $p(d(y)) = p(y) = x$이므로 $d(y) \in p^{-1}(\{x\})$이다. $d^{-1}$도 덮개 변환이므로 $d^{-1}(y) \in p^{-1}(\{x\})$이고 $d(d^{-1}(y)) = y$이다. 따라서 제한한 함수는 $p^{-1}(\{x\})$으로의 전사이고, $d$가 단사이므로 단사이다.

**(2).** (i) $d$와 $d'$은 $p$에서 $p$로 가는 $X$ 위의 사상이고 $Y$가 연결이므로 사상 (1)의 마지막 문장이다.

(ii) $d(y) = y = i_Y(y)$인 점 $y$가 있으면 (i)에 의해 $d = i_Y$이다.

(iii) $v \in d(V) \cap V$라 하면 $v = d(v')$인 $v' \in V$가 있다. $p(v) = p(d(v')) = p(v')$이고 $v$와 $v'$은 둘 다 판 $V$의 점이며 $p$는 $V$ 위에서 단사이므로 $v = v'$이다. 그러면 $d(v') = v'$이고, (ii)에 의해 $d = i_Y$이다.

**(3).** (1)의 (ii)에 의해 $d(y_0)$은 $y_0$과 같은 섬유의 점이다. $d(y_0) = d'(y_0)$이면 (2)의 (i)에 의해 $d = d'$이다. 장수가 $n$이면 섬유 $F = p^{-1}(\{p(y_0)\})$은 원소를 $n$개 갖는 [[finite-set|유한집합]]이다($p$는 전사이고 $X \ne \emptyset$이므로 이런 $y_0$은 있다). $\operatorname{Deck}(p)$와 이 단사의 상 사이에는 전단사가 있고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 상은 원소가 $n$개 이하인 유한집합이다. 따라서 [[number-of-elements-is-unique|원소의 개수]] 항목의 뜻으로 $|\operatorname{Deck}(p)| \le n$이다.

**(4).** $d$는 연속이고 $p \circ d = p$이므로, 섬유 (6)을 $p' = p$, $h = d$에 쓰면 첫 등식을 얻는다. $a \in P_y$인 것은 섬유 (2)에 의해 정확히 $y \cdot a = y$일 때이다. $d$는 단사이므로 이것은 정확히 $d(y \cdot a) = d(y)$일 때이고, 첫 등식에 의해 정확히 $d(y) \cdot a = d(y)$일 때이며, 다시 섬유 (2)에 의해 정확히 $a \in P_{d(y)}$일 때이다.

**(5).** 경로연결 공간은 연결공간이므로([[path-connected-space|경로연결 공간]]의 (3)) 하나뿐이라는 것은 (2)의 (i)이다. 있을 조건은 (i)은 사상 (6)을, (ii)는 사상 (7)의 (i)을 $p_1 = p_2 = p$에 쓴 것이다. (i)에서는 $y_1 = y$, $y_2 = y'$이고, (ii)에서는 $y_1 = y_2 = y$이다.

**(6).** $x \in X$이고 $y, y' \in p^{-1}(\{x\})$라 하자. $X$가 경로연결이므로 $x_0$에서 $x$로 가는 $X$의 연속 경로 $\alpha$가 있다. [[number-of-sheets|피복 사상의 장수]]의 (1)의 $T_\alpha : p^{-1}(\{x_0\}) \to p^{-1}(\{x\})$는 전단사이므로 $T_\alpha(z) = y$, $T_\alpha(z') = y'$인 $x_0$ 위의 섬유의 점 $z$, $z'$이 있다. 가정에 의해 $d(z) = z'$인 $d \in \operatorname{Deck}(p)$가 있다. $z$에서 시작하는 $\alpha$의 들어올림을 $\tilde\alpha$라 하면 $p \circ (d \circ \tilde\alpha) = p \circ \tilde\alpha = \alpha$이고 $(d \circ \tilde\alpha)(0) = z'$이므로, $d \circ \tilde\alpha$는 [[path-lifting|경로 들어올림]]의 (1)에 의해 $z'$에서 시작하는 $\alpha$의 들어올림이다. 끝점을 견주면 $d(y) = d(\tilde\alpha(1)) = T_\alpha(z') = y'$이다.

**(7).** (i) 정수 $k$에 대하여 $\tau_k$는 [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (3)과 [[continuous-map|위상공간 사이의 연속함수]]의 (2)에 의해 연속이고, 역함수 $\tau_{-k}$도 연속이므로 위상동형사상이다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)에 의해 $e(t + k) = e(t)$이므로 $\tau_k \in \operatorname{Deck}(e)$이다. 거꾸로 $d \in \operatorname{Deck}(e)$이면 $e(d(0)) = e(0)$이므로 같은 곳에 의해 $k = d(0)$은 정수이고 $d(0) = \tau_k(0)$이다. $\mathbb{R}$은 단일연결이므로([[simply-connected-space|단일연결 공간]]의 (4)의 (iii)) 경로연결이고 따라서 연결이며, (2)의 (i)에 의해 $d = \tau_k$이다. $\tau_j \circ \tau_k = \tau_{j + k}$이고 $\tau_k(0) = k$이므로 $k$를 $\tau_k$로 보내는 함수는 전단사인 준동형이다.

(ii) $\zeta \in \mu_n$이면 $\mu_n \subseteq \mathbb{T}$이고 $\mathbb{T}$는 곱셈으로 군이므로([[roots-of-unity|1 의 n제곱근]]의 (2), [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)) $\sigma_\zeta$는 $\mathbb{T}$에서 $\mathbb{T}$로의 전단사이고 그 역함수는 $\sigma_{\zeta^{-1}}$이다. 둘 다 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)과 [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 연속이므로 $\sigma_\zeta$는 위상동형사상이다. [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (i)에 의해 $(\zeta z)^n = \zeta^n z^n = z^n$이므로 $\sigma_\zeta \in \operatorname{Deck}(q_n)$이다. 거꾸로 $d \in \operatorname{Deck}(q_n)$이면 $\zeta = d(1)$은 $\zeta^n = q_n(d(1)) = q_n(1) = 1$을 만족하므로 $\zeta \in \mu_n$이고 $d(1) = \sigma_\zeta(1)$이다. $\mathbb{T}$는 연결이므로(닫힌구간의 두 끝을 붙인 원의 (4)) (2)의 (i)에 의해 $d = \sigma_\zeta$이다. $\sigma_\zeta \circ \sigma_\xi = \sigma_{\zeta\xi}$이고 $\sigma_\zeta(1) = \zeta$이므로 $\zeta$를 $\sigma_\zeta$로 보내는 함수는 동형사상이다. $\mu_n \cong \mathbb{Z}_n$은 1 의 n제곱근의 (3)이므로 [[group-isomorphism|군의 동형]]의 (2)에 의해 $\operatorname{Deck}(q_n) \cong \mathbb{Z}_n$이다.

(iii) $q \in \operatorname{SU}(2)$이면 [[unit-quaternions|단위 사원수와 SU(2)]]의 (1)에 의해 $-q \in \operatorname{SU}(2)$이고 $-q \ne q$이다. $q$를 $-q$로 보내는 함수를 $d_-$라 하면 $d_- \circ d_-$는 항등함수이고, $\lVert (-q) - (-q') \rVert_F = \lVert q - q' \rVert_F$이므로([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (1)의 (ii)) $d_-$는 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)에 의해 연속이다. 따라서 $d_-$는 위상동형사상이다. 두 겹 (2)에 의해 $\Phi_{\mathrm{rot}}(-q) = \Phi_{\mathrm{rot}}(q)$이므로 $d_-$는 항등함수와 다른 덮개 변환이다. 두 겹 (4)에 의해 $\operatorname{SU}(2)$는 단일연결이고 따라서 연결이다. $\mathbf{1}$이 드는 섬유는 두 겹 (2)에 의해 $\{\mathbf{1}, -\mathbf{1}\}$이므로, 덮개 변환 $d$의 $\mathbf{1}$에서의 값은 $\mathbf{1}$이거나 $-\mathbf{1}$이고, (2)의 (i)에 의해 $d$는 항등함수이거나 $d_-$이다.
:::

## 예시와 반례

:::example[$q_4$의 덮개 변환 넷]
$n = 4$이면 $\mu_4 = \{1, i, -1, -i\}$이므로 $z$를 $z^4$으로 보내는 $q_4$의 덮개 변환은 $z$를 $z$, $iz$, $-z$, $-iz$로 보내는 네 회전입니다. $1$ 위의 섬유도 $\{1, i, -1, -i\}$이고, (3)의 단사는 회전을 $1$이 옮겨 간 점으로 보냅니다. 장수가 $4$이고 덮개 변환도 $4$개이므로 이 단사는 전단사입니다.

(4)도 볼 수 있습니다. [[fundamental-group-of-circle|원의 기본군]]의 $\eta_1$은 $s$에서의 값이 $e(s)$인 닫힌 연속 경로입니다. $a = [\eta_1]$이라 합시다. $s$에서의 값이 $z\,e(s/4)$인 함수는 $1$ 위의 섬유의 점 $z$에서 시작하는 $\eta_1$의 들어올림이므로 $z \cdot a = iz$입니다. $d(z) = -z$이면 $d(z \cdot a) = -iz$이고 $d(z) \cdot a = i(-z) = -iz$로 같습니다.
:::

:::counterexample[이산공간과의 곱에서 고정점이 있는 덮개 변환]
$D = \{1, 2, 3\}$에 이산위상을 주고, 한 점 공간 $X = \{x\}$에 대하여 사영 $p : X \times D \to X$를 봅시다. [[covering-map|피복 사상]]의 (4)에 의해 $p$는 피복 사상이고, $X \times D$는 원소가 셋인 이산공간이므로 모든 전단사 $X \times D \to X \times D$가 덮개 변환입니다. $(x, 1)$과 $(x, 2)$를 맞바꾸고 $(x, 3)$을 그대로 두는 것도 그 하나이고, 항등함수가 아니면서 고정점이 있습니다. 또 $\operatorname{Deck}(p)$의 원소는 $6$개로 장수 $3$보다 많습니다. (2)와 (3)에서 $Y$가 연결이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$X = Y$이고 $p$가 항등함수이면 덮개 변환은 무엇인가?]
$p \circ d = p$가 곧 $d = i_X$이므로 항등함수 하나뿐입니다. $X$가 연결이 아니어도 그렇습니다. $\operatorname{Deck}(p)$는 원소가 하나인 군입니다. $X = Y = \emptyset$이면 $p$는 공집합에서 공집합으로 가는 함수이고 이 경우에 듭니다.
:::

:::check[$X$ 위에서 위상동형인 두 피복 사상의 덮개 변환 전체의 군은 동형인가?]
그렇습니다. $h : Y_1 \to Y_2$가 $p_1$에서 $p_2$로 가는 $X$ 위의 위상동형사상이라 합시다. $d \in \operatorname{Deck}(p_1)$이면 $h \circ d \circ h^{-1}$은 $Y_2$에서 $Y_2$로 가는 위상동형사상이고
$$
\begin{aligned}
p_2 \circ h \circ d \circ h^{-1} &= p_1 \circ d \circ h^{-1} \\
&= p_1 \circ h^{-1} = p_2
\end{aligned}
$$
이므로 $\operatorname{Deck}(p_2)$의 원소입니다. $d$를 $h \circ d \circ h^{-1}$로 보내는 함수는 합성을 합성으로 보내고, $d'$을 $h^{-1} \circ d' \circ h$로 보내는 함수가 그 역함수입니다.
:::
