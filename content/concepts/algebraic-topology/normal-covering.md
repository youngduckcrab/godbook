---
title: 정규 피복과 덮개 변환군
title_en: Normal Coverings and Deck Groups
aliases: [정규 피복 사상, 정규 피복 공간, normal covering map, regular covering, Galois covering]
kind: theorem
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: 부분군이 정규부분군인 피복을 정규 피복이라 한다. 국소 경로연결 공간에서는 덮개 변환이 섬유의 아무 점이나 다른 아무 점으로 옮길 수 있는 피복이 정규 피복이다. 덮개 변환군은 부분군의 정규화 부분군을 그 부분군으로 나눈 몫군과 동형이고, 정규 피복에서는 기본군의 몫군과 동형이다.
requires: [set, function, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, image-of-finite-set, subset-of-finite-set, group, subgroup, normal-subgroup, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, quotient-group, canonical-homomorphism, first-isomorphism-theorem, lagrange-theorem, index-two-subgroup-is-normal, centralizer-and-normalizer, external-direct-product, number-groups, integers-modulo-n, topological-space, homeomorphism, connected-space, path-connected-space, continuous-image-of-path-connected, locally-path-connected-space, continuous-path, fundamental-group, change-of-base-point, induced-homomorphism, fundamental-group-of-circle, covering-map, path-lifting, lifting-correspondence, fundamental-group-acts-on-a-fiber, number-of-sheets, maps-of-coverings, deck-transformation, covering-from-a-group-action, orbit-space-examples, semilocally-simply-connected-space, covering-with-given-subgroup, universal-covering, classification-of-coverings]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "6절 Proposition 6.8, p. 18; 7절 Corollary 7.9 뒤의 문단, p. 20; Example 7.16 의 예들, p. 25; Example 7.20, p. 26; 7.22 소절 Normal covering maps 의 Definition 7.23, Corollary 7.24 와 그 뒤의 한 문장, p. 27; Lemma 7.26 의 증명 뒤의 식, p. 27"
    checked: original
    note: "출처의 정의(Definition 7.23)는 경로연결 공간 사이의 피복 사상에서 덮개 변환군이 어떤 점 위의 섬유에 추이적으로 작용하는 것이고, 바로 뒤에서 한 점에서 추이적이면 모든 점에서 그렇다고 적는다. Corollary 7.24 는 X 가 경로연결, 국소 경로연결, 반국소 단일연결일 때 이것이 부분군이 정규라는 것과 같다고 한다. 이 항목은 거꾸로 부분군이 정규라는 것을 정의로 삼았고, (3)이 두 정의를 잇는다. 출처의 증명은 분류로 섬유를 잉여류로 바꾸어 읽는데 이 항목은 들어올림으로 직접 보이므로 반국소 단일연결을 쓰지 않는다. (4)는 Corollary 7.9 뒤의 문단이 Cov(X)(p, p) = π₁(Y)\\N(π₁(Y)) 로 적는 것이고 군의 구조는 Proposition 6.8 에 있다. (6)의 (i)에서 장수가 2 인 경우는 출처의 'All double covering maps are normal since all index two subgroups are normal.' 이다. 반례 '장수가 3이고 덮개 변환이 항등함수뿐인 피복'은 Example 7.20 의 마지막 문단이 RP² 둘을 한 점에서 붙인 공간에서 드는 것과 같은 현상이다. 거기서도 H 의 지표가 3 이고 N(H) = H 이다. 같은 예의 앞부분은 정규인 부분군 ⟨(ab)³⟩ 의 피복 공간에서 덮개 변환군이 H\\G 라고 적는다. (5)의 (i)의 예이다. Example 7.16 은 S¹ ∨ S¹ 의 피복에서 지표가 2 라 정규인 부분군과, 제곱을 모두 품는 가장 작은 부분군 G² 의 잉여류 넷을 든다. 뒤의 것은 예시 '덮개 변환군이 원소 넷인 피복'과 같은 발상이다. Lemma 7.26 의 증명 뒤의 식은 두 피복 가운데 하나가 정규일 때 X 위의 사상 전체가 잉여류 전체이거나 공집합이라는 것이다. 그 식의 조건은 π₁(Y₂) ⊂ π₁(Y₁) 으로, 바로 아래 설명의 조건은 π₁(Y₁) ⊂ π₁(Y₂) 로 적혀 있고, '피복의 분류'의 (3)과 맞는 것은 아래의 것이다."
  - ref: chen-napkin
    loc: "Covering projections 장, Regular coverings 절의 정의 regular 와 예들, topology/cover-project.tex:450–551; The algebra of fundamental groups 절의 정리 Group theory via covering spaces 의 둘째 항목, topology/cover-project.tex:672–673; Even coverings and covering projections 절의 예 Tautological covering projection, topology/cover-project.tex:65–75"
    checked: original
    note: "출처는 군의 작용의 궤도로 보내는 사영을 regular 라 부르고, 정규부분군이 정확히 regular 인 피복에 짝지어진다고 증명 없이 적는다. (5)의 (iii)과 (iv)가 두 말을 잇는다. 출처의 예 ℝ → S¹, ℝ² → S¹ × S¹, S² → ℝP² 는 예 '원과 원환면과 실사영공간의 피복'에 나온다. 반례 '경로연결이 아닌 피복 공간의 덮개 변환군'의 피복은 예 Tautological covering projection 에서 B 가 원이고 n = 2 인 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
피복 사상과 섬유, 들어올림은 [[covering-map|피복 사상]]의 것이고, "$y$에서 시작하는 들어올림"은 [[path-lifting|경로 들어올림]]의 (1)의 것이다. 덮개 변환과 $\operatorname{Deck}(p)$는 [[deck-transformation|덮개 변환]]의 것이고, "$X$ 위에서 위상동형"은 [[maps-of-coverings|피복 공간 사이의 사상]]의 것이다. 섬유의 점을 옮기는 $y \cdot a$와 부분군 $P_y = p_*(\pi_1(Y, y))$는 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 것이고, 장수는 [[number-of-sheets|피복 사상의 장수]], 보편 피복은 [[universal-covering|보편 피복]]의 것이다. 판을 가르는 작용과 궤도공간은 [[covering-from-a-group-action|군의 작용으로 얻는 피복]]의 것이다. 경로연결, 국소 경로연결, 반국소 단일연결 공간은 [[path-connected-space|경로연결 공간]], [[locally-path-connected-space|국소 경로연결 공간]], [[semilocally-simply-connected-space|반국소 단일연결 공간]]의 것이고, 닫힌 연속 경로와 기본군은 [[fundamental-group|기본군]]의 것이다. 정규부분군은 [[normal-subgroup|정규부분군]], 몫군은 [[quotient-group|몫군]], 정규화 부분군 $N_G(H)$는 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 것이며, 동형사상과 $\cong$은 [[group-isomorphism|군의 동형]]의 것이다.

아래에서 $p : Y \to X$는 피복 사상이다.

**정규 피복 사상.** $Y$가 공집합이 아닌 경로연결 공간이고, 모든 $y \in Y$에서 $P_y$가 $\pi_1(X, p(y))$의 정규부분군일 때 $p$를 **정규 피복 사상**(normal covering map)이라 하고, $p$를 $X$의 **정규 피복**이라 한다.

다음이 성립한다. (1)–(5)에서 $Y$는 공집합이 아닌 경로연결 공간이고 $y_0 \in Y$, $x_0 = p(y_0)$이며 $G = \pi_1(X, x_0)$, $P = P_{y_0}$이다. 이때 $X$는 $Y$의 연속 상이므로 경로연결이다.

1. (한 점에서 확인하기) $p$가 정규 피복 사상인 것은 정확히 $P$가 $G$의 정규부분군일 때이다.
2. (섬유와 닫힌 연속 경로) 다음 세 조건은 서로 동치이다.
   - (i) $p$는 정규 피복 사상이다.
   - (ii) $x_0$ 위의 섬유의 모든 점 $y$에서 $P_y = P$이다.
   - (iii) $x_0$에서의 $X$의 닫힌 연속 경로 $\gamma$에 대하여, $x_0$ 위의 섬유의 한 점에서 시작하는 $\gamma$의 들어올림이 닫힌 연속 경로이면, 섬유의 모든 점에서 시작하는 $\gamma$의 들어올림이 닫힌 연속 경로이다.
3. (섬유의 점을 마음대로 옮긴다) $X$가 국소 경로연결이면 다음 세 조건은 서로 동치이다.
   - (i) $p$는 정규 피복 사상이다.
   - (ii) $x_0$ 위의 섬유의 모든 점 $y$, $y'$에 대하여 $d(y) = y'$인 $d \in \operatorname{Deck}(p)$가 있다.
   - (iii) 모든 $x \in X$와 $x$ 위의 섬유의 모든 점 $y$, $y'$에 대하여 $d(y) = y'$인 $d \in \operatorname{Deck}(p)$가 있다.
4. (덮개 변환군) $X$가 국소 경로연결이라 하고 $N = N_G(P)$라 하자. $a \in N$마다 $d_a(y_0) = y_0 \cdot a$인 $d_a \in \operatorname{Deck}(p)$가 정확히 하나 있다. $a$를 $d_a$로 보내는 함수 $N \to \operatorname{Deck}(p)$는 전사인 준동형이고 그 핵은 $P$이다. 따라서
   $$
   \operatorname{Deck}(p) \cong N_G(P)/P
   $$
   이다.
5. (정규 피복의 덮개 변환군)
   - (i) $X$가 국소 경로연결이고 $p$가 정규 피복 사상이면 $\operatorname{Deck}(p) \cong G/P$이다.
   - (ii) $X$가 국소 경로연결이고 $p$의 장수가 자연수 $n$이면, $p$가 정규 피복 사상인 것은 정확히 $|\operatorname{Deck}(p)| = n$일 때이다.
   - (iii) $X$가 국소 경로연결이고 $p$가 정규 피복 사상이면, $y$의 궤도를 $p(y)$로 보내는 함수 $\operatorname{Deck}(p) \backslash Y \to X$는 위상동형사상이다.
   - (iv) 군 $L$이 $Y$에 판을 가르는 작용을 하면 표준 몫사상 $q : Y \to L \backslash Y$는 정규 피복 사상이다.
6. (언제나 정규인 경우) $Y$가 공집합이 아닌 경로연결 공간이라 하자. 다음 가운데 하나가 성립하면 $p$는 정규 피복 사상이다.
   - (i) $p$의 장수가 $1$이나 $2$이다.
   - (ii) $X$의 어떤 점 $x$에서 $\pi_1(X, x)$가 아벨군이다.
   - (iii) $p$는 보편 피복이다.
7. (정규부분군과 몫군) $X$가 경로연결이고 국소 경로연결이며 반국소 단일연결인 공간이고 $x_0 \in X$, $G = \pi_1(X, x_0)$이라 하자.
   - (i) $M$이 $G$의 정규부분군이면 [[covering-with-given-subgroup|부분군이 정하는 피복]]의 $p_M : Y_M \to X$는 정규 피복 사상이고 $\operatorname{Deck}(p_M) \cong G/M$이다. 정규 피복 사상 $p_1 : Y_1 \to X$, $p_2 : Y_2 \to X$와 $p_1(y_1) = p_2(y_2) = x_0$인 점 $y_1$, $y_2$에 대하여, $p_1$과 $p_2$가 $X$ 위에서 위상동형인 것은 정확히 $P_{y_1} = P_{y_2}$일 때이다.
   - (ii) $K$가 군이면, $\operatorname{Deck}(p) \cong K$인 $X$의 정규 피복 $p$가 있는 것은 정확히 전사인 준동형 $G \to K$가 있을 때이다.
:::

:::english
Covering maps, fibres, lifts, deck transformations and $\operatorname{Deck}(p)$, homeomorphism over $X$, the points $y \cdot a$, the subgroups $P_y = p_*(\pi_1(Y, y))$, the number of sheets, universal coverings, covering space actions and orbit spaces, normal subgroups, quotient groups and the normalizer $N_G(H)$ are as in the corresponding entries. Below, $p : Y \to X$ is a covering map.

**Normal covering map.** If $Y$ is a non-empty path-connected space and $P_y$ is a normal subgroup of $\pi_1(X, p(y))$ for every $y \in Y$, then $p$ is called a **normal covering map**, and a normal covering of $X$.

The following hold. In (1)–(5), $Y$ is non-empty and path-connected, $y_0 \in Y$, $x_0 = p(y_0)$, $G = \pi_1(X, x_0)$ and $P = P_{y_0}$. Then $X$, being a continuous image of $Y$, is path-connected.

1. (One point is enough) $p$ is a normal covering map exactly when $P$ is a normal subgroup of $G$.
2. (Fibres and closed paths) The following are equivalent. (i) $p$ is a normal covering map. (ii) $P_y = P$ for every point $y$ of the fibre over $x_0$. (iii) For every closed path $\gamma$ in $X$ at $x_0$, if the lift of $\gamma$ starting at one point of the fibre over $x_0$ is closed, then the lifts of $\gamma$ starting at all points of the fibre are closed.
3. (Moving the points of a fibre freely) If $X$ is locally path-connected, the following are equivalent. (i) $p$ is a normal covering map. (ii) For all points $y$, $y'$ of the fibre over $x_0$ there is $d \in \operatorname{Deck}(p)$ with $d(y) = y'$. (iii) For every $x \in X$ and all points $y$, $y'$ of the fibre over $x$ there is $d \in \operatorname{Deck}(p)$ with $d(y) = y'$.
4. (The deck group) Let $X$ be locally path-connected and $N = N_G(P)$. For each $a \in N$ there is exactly one $d_a \in \operatorname{Deck}(p)$ with $d_a(y_0) = y_0 \cdot a$. The function $N \to \operatorname{Deck}(p)$ sending $a$ to $d_a$ is a surjective homomorphism with kernel $P$. Hence $\operatorname{Deck}(p) \cong N_G(P)/P$.
5. (The deck group of a normal covering) (i) If $X$ is locally path-connected and $p$ is a normal covering map, then $\operatorname{Deck}(p) \cong G/P$. (ii) If $X$ is locally path-connected and $p$ has $n$ sheets for a positive integer $n$, then $p$ is a normal covering map exactly when $|\operatorname{Deck}(p)| = n$. (iii) If $X$ is locally path-connected and $p$ is a normal covering map, the function $\operatorname{Deck}(p) \backslash Y \to X$ sending the orbit of $y$ to $p(y)$ is a homeomorphism. (iv) If a group $L$ acts on $Y$ by a covering space action, the canonical quotient map $q : Y \to L \backslash Y$ is a normal covering map.
6. (Cases that are always normal) Let $Y$ be non-empty and path-connected. If one of the following holds, $p$ is a normal covering map. (i) $p$ has $1$ or $2$ sheets. (ii) $\pi_1(X, x)$ is abelian for some point $x$ of $X$. (iii) $p$ is a universal covering.
7. (Normal subgroups and quotient groups) Let $X$ be path-connected, locally path-connected and semilocally simply connected, $x_0 \in X$ and $G = \pi_1(X, x_0)$. (i) If $M$ is a normal subgroup of $G$, then $p_M : Y_M \to X$ is a normal covering map and $\operatorname{Deck}(p_M) \cong G/M$. For normal covering maps $p_1 : Y_1 \to X$, $p_2 : Y_2 \to X$ and points $y_1$, $y_2$ with $p_1(y_1) = p_2(y_2) = x_0$, $p_1$ and $p_2$ are homeomorphic over $X$ exactly when $P_{y_1} = P_{y_2}$. (ii) For a group $K$, there is a normal covering $p$ of $X$ with $\operatorname{Deck}(p) \cong K$ exactly when there is a surjective homomorphism $G \to K$.
:::

## 직관

섬유의 점들은 모두 같은 점 위에 있지만, 위층에서의 처지까지 같다는 보장은 없습니다. 아래의 닫힌 연속 경로 하나를 따라갔을 때 어떤 점에서는 제자리로 돌아오고 다른 점에서는 돌아오지 않을 수 있습니다. 정규 피복은 그런 차이가 없는 피복입니다. 섬유의 어느 점에서 보아도 똑같아 보이고, 국소 경로연결 공간 위에서는 실제로 한 점을 다른 점으로 옮기는 덮개 변환이 있습니다. 대칭이 가장 많은 피복이라고 할 수 있습니다.

덮개 변환은 $y_0$을 어디로 보내는지로 정해집니다. 갈 수 있는 곳은 $y_0$과 부분군이 같은 점, 곧 $a$가 $P$를 자기 자신으로 켤레하는 $y_0 \cdot a$입니다. 그런 $a$를 모은 것이 정규화 부분군 $N_G(P)$이고, $P$의 원소는 $y_0$을 움직이지 않으므로 $P$로 나눕니다. $P$가 정규부분군이면 모든 $a$가 허락되어 $G/P$ 전체가 나옵니다. 보편 피복에서 덮개 변환군이 기본군과 동형인 것은 $P$가 항등원 하나인 경우입니다.

(5)의 (iii)과 (iv)는 정규 피복과 군의 작용이 같은 것을 두 방향에서 본 것이라고 말합니다. 국소 경로연결 공간 위의 정규 피복은 덮개 변환군으로 나누는 몫사상과 같습니다. (7)의 (ii)는 이것을 군론의 물음으로 바꿉니다. 어떤 군이 덮개 변환군으로 나타나는지는 기본군의 몫군을 찾는 일입니다.

## 증명

:::idea
$P_{y_0 \cdot a} = a^{-1}Pa$이므로 $P$가 정규라는 것은 섬유의 점마다 부분군이 같다는 것이다. 국소 경로연결이면 부분군이 같은 두 점은 덮개 변환으로 옮겨진다. (4)의 준동형은 $d_a(y_0 \cdot b) = d_a(y_0) \cdot b$에서 나온다.
:::

:::hint
(1)에서 $y_0$에서 $y_1$로 가는 $Y$의 연속 경로로 밑점을 바꾸면 $P_{y_0}$이 $P_{y_1}$로 옮겨진다.
:::

:::hint
(4)에서 $d_a(d_b(y_0))$을 계산한다. 왼쪽의 합성 순서와 오른쪽의 곱 순서가 맞는지 확인한다.
:::

:::hint
(5)의 (ii)에서 덮개 변환군은 섬유로 가는 단사를 갖는다. 원소의 개수가 $n$이면 이 단사는 전사이다.
:::

:::proof
아래에서 "변환 (5)"는 [[deck-transformation|덮개 변환]]의 번호, "섬유 (4)"는 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 번호, "장수 (2)"는 [[number-of-sheets|피복 사상의 장수]]의 번호이다. $p$는 연속인 전사이므로 $Y$가 경로연결이면 [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)에 의해 $X$도 경로연결이다. $G$의 항등원을 $e$로 쓴다.

**(1)의 증명.** 정규 피복 사상이면 $P$는 정의에 의해 정규부분군이다. 거꾸로 $P$가 $G$의 정규부분군이라 하고 $y_1 \in Y$라 하자. $Y$가 경로연결이므로 $y_0$에서 $y_1$로 가는 $Y$의 연속 경로 $\alpha$가 있다. $\alpha$로 밑점을 바꾸는 사상 $\beta_\alpha$와 $p \circ \alpha$로 바꾸는 $\beta_{p \circ \alpha}$는 동형사상이다([[change-of-base-point|밑점 바꾸기]]의 (3)). [[induced-homomorphism|연속사상이 유도하는 준동형]]의 (5)에 의해 $p_* \circ \beta_\alpha = \beta_{p \circ \alpha} \circ p_*$이다. 왼쪽의 $p_*$는 $y_1$에서의 것이고 오른쪽의 $p_*$는 $y_0$에서의 것이다. 두 쪽의 상을 견주면
$$
P_{y_1} = \beta_{p \circ \alpha}(P)
$$
이다. $g \in \pi_1(X, p(y_1))$이고 $c \in P$이면 $g = \beta_{p \circ \alpha}(b)$인 $b \in G$가 있고 $g\,\beta_{p \circ \alpha}(c)\,g^{-1} = \beta_{p \circ \alpha}(bcb^{-1}) \in P_{y_1}$이다. 따라서 $P_{y_1}$은 정규부분군이다.

**(2)의 증명.** $Y$가 경로연결이므로 섬유 (3)의 (ii)에 의해 $x_0$ 위의 섬유의 점은 $a \in G$에 대한 $y_0 \cdot a$ 전체이고, 섬유 (4)에 의해 $P_{y_0 \cdot a} = a^{-1}Pa$이다. 따라서 (ii)는 모든 $a \in G$에서 $a^{-1}Pa = P$라는 것이고, $a$가 $G$ 전체를 움직이므로 [[normal-subgroup|정규부분군]]의 (1)의 (iii)에 의해 $P$가 정규부분군이라는 것과 같다. (1)에 의해 이것은 (i)과 같다.

$\gamma$가 $x_0$에서의 닫힌 연속 경로이고 $y$가 섬유의 점이면, $y$에서 시작하는 $\gamma$의 들어올림의 끝점은 $y \cdot [\gamma]$이므로 섬유 (2)에 의해 그 들어올림이 닫힌 것은 정확히 $[\gamma] \in P_y$일 때이다. 따라서 (iii)은 섬유의 모든 점 $y$, $y'$에서 $P_y \subseteq P_{y'}$이라는 것이고, $y$와 $y'$을 바꾸어 쓰면 (ii)와 같다.

**(3)의 증명.** 변환 (5)의 (i)에 의해, 섬유의 점 $y$, $y'$에 대하여 $d(y) = y'$인 $d \in \operatorname{Deck}(p)$가 있는 것은 정확히 $P_y = P_{y'}$일 때이다. 따라서 (ii)는 (2)의 (ii)와 같고, (i)과 같다. (iii)이면 (ii)이고, $X$가 경로연결이므로 (ii)이면 변환 (6)에 의해 (iii)이다.

**(4)의 증명.** $a \in G$에 대하여 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (5)에 의해 $a \in N$인 것은 정확히 $a^{-1}Pa = P$일 때이다. 변환 (5)의 (ii)에 의해 이것은 $d(y_0) = y_0 \cdot a$인 $d \in \operatorname{Deck}(p)$가 있는 것과 같고, 그런 $d$는 하나뿐이다. 이것이 $d_a$이다.

$a, b \in N$이면 변환 (4)와 섬유 (1)에 의해
$$
\begin{aligned}
d_a(d_b(y_0)) &= d_a(y_0 \cdot b) = d_a(y_0) \cdot b \\
&= (y_0 \cdot a) \cdot b = y_0 \cdot (ab)
\end{aligned}
$$
이다. $Y$는 연결이므로 변환 (2)의 (i)에 의해 $d_a \circ d_b = d_{ab}$이다. 곧 준동형이다. $d \in \operatorname{Deck}(p)$이면 $d(y_0)$은 $x_0$ 위의 섬유의 점이므로 $d(y_0) = y_0 \cdot a$인 $a \in G$가 있고, 앞 문단에 의해 $a \in N$이며 $d = d_a$이다. 따라서 전사이다. $d_a = i_Y$인 것은 정확히 $y_0 \cdot a = y_0$일 때이고, 섬유 (2)에 의해 정확히 $a \in P$일 때이다. $P \subseteq N$이므로(중심화 부분군과 정규화 부분군의 (3)) 핵은 $P$이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (3)이 결론이다.

**(5)의 증명.** (i) $P$가 정규부분군이면 중심화 부분군과 정규화 부분군의 (4)에 의해 $N_G(P) = G$이므로 (4)에서 나온다.

(ii) 장수 (2)의 (i)에 의해 $[G : P] = n$이다. $p$가 정규 피복 사상이면 (i)과 [[quotient-group|몫군]]의 (5)에 의해 $|\operatorname{Deck}(p)| = |G/P| = n$이다. 거꾸로 $|\operatorname{Deck}(p)| = n$이라 하고 $y$가 $x_0$ 위의 섬유의 점이라 하자. $d$를 $d(y)$로 보내는 함수는 $\operatorname{Deck}(p)$에서 섬유로 가는 단사이고(변환 (3)) 그 상은 원소가 $n$개이다([[image-of-finite-set|유한집합의 상]]의 (2)). 섬유의 원소도 $n$개이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 상은 섬유 전체이다. 곧 이 함수는 전사이다. 따라서 (3)의 (ii)가 성립하고, $p$는 정규 피복 사상이다.

(iii) (3)의 (iii)이 성립하고 $Y$는 연결이므로 [[covering-from-a-group-action|군의 작용으로 얻는 피복]]의 (7)이다.

(iv) 같은 항목의 (2)에 의해 $q$는 피복 사상이고, (4)의 (ii)에 의해 $q_*(\pi_1(Y, y_0))$은 정규부분군이다. (1)을 $q$에 쓴다.

**(6)의 증명.** $y \in Y$를 잡고 $x = p(y)$라 하자. (1)에 의해 $P_y$가 $\pi_1(X, x)$의 정규부분군임을 보이면 된다. (i) 장수 (2)의 (i)에 의해 $P_y$의 지표는 $1$이나 $2$이다. 지표가 $1$이면 왼쪽 잉여류가 하나뿐이므로 $P_y$는 전체이고 정규부분군이다. 지표가 $2$이면 [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)이다. (ii) $X$는 경로연결이므로 밑점 바꾸기의 (7)과 [[group-isomorphism|군의 동형]]의 (3)의 (i)에 의해 $\pi_1(X, x)$는 아벨군이고, 아벨군의 부분군은 정규부분군이다(정규부분군의 (3)). (iii) $\pi_1(Y, y)$의 원소가 하나뿐이므로 $P_y$는 항등원 하나로 이루어진 부분군이고 정규부분군이다(정규부분군의 (2)).

**(7)의 증명.** (i) [[classification-of-coverings|피복의 분류]]의 (1)의 (i)에 의해 $Y_M$은 경로연결이고 $P_{y_M} = M$이므로 (1)에 의해 $p_M$은 정규 피복 사상이고, (5)의 (i)에 의해 $\operatorname{Deck}(p_M) \cong G/M$이다. 둘째 문장은 피복의 분류의 (2)의 (i), (ii)에서 나온다. $P_{y_1}$과 $P_{y_2}$가 정규부분군이므로 켤레류가 각각 $\{P_{y_1}\}$과 $\{P_{y_2}\}$이기 때문이다.

(ii) $\varphi : G \to K$가 전사인 준동형이면 $M = \operatorname{Ker} \varphi$는 정규부분군이고(정규부분군의 (4)) (i)과 제1 동형 정리의 (3)에 의해 $\operatorname{Deck}(p_M) \cong G/M \cong K$이다. 거꾸로 $p : Y \to X$가 $\operatorname{Deck}(p) \cong K$인 정규 피복이라 하자. $p$는 전사이므로 $p(y) = x_0$인 $y \in Y$가 있고 (5)의 (i)에 의해 $G/P_y \cong K$이다. 표준 준동형 $G \to G/P_y$는 전사이므로([[canonical-homomorphism|표준 준동형]]의 (1)) 동형사상 $G/P_y \to K$와의 합성이 전사인 준동형 $G \to K$이다.
:::

## 예시와 반례

:::example[원과 원환면과 실사영공간의 피복]
$e : \mathbb{R} \to \mathbb{T}$, $q_n : \mathbb{T} \to \mathbb{T}$, 원환면의 $E_2 : \mathbb{R} \times \mathbb{R} \to \mathbb{T} \times \mathbb{T}$는 아래 공간의 기본군이 아벨군이므로 (6)의 (ii)에 의해 정규 피복 사상입니다. 실사영공간의 표준 몫사상 $\mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$은 군 $\{1, -1\}$의 작용의 몫사상이므로 (5)의 (iv)에 의해 정규이고, 장수가 $2$라는 것으로도 알 수 있습니다. $q_n$에서 (5)의 (ii)를 확인해 봅시다. 장수는 $n$이고 덮개 변환은 $1$의 $n$제곱근 $\zeta$를 곱하는 함수 $n$개입니다([[deck-transformation|덮개 변환]]의 (7)의 (ii)).
:::

:::example[덮개 변환군이 원소 넷인 피복]
[[orbit-space-examples|작용으로 얻는 피복의 예]]의 (2)의 $\Gamma$와 $X = \Gamma \backslash (\mathbb{R} \times \mathbb{R})$을 봅시다. $\mathbb{R} \times \mathbb{R}$이 $X$의 보편 피복 공간이므로 $X$는 (7)의 가정을 만족하고, 기본군은 $\Gamma$와 동형입니다. $\alpha^m\beta^n$을 $([m], [n])$으로 보내는 함수 $\Gamma \to \mathbb{Z}_2 \times \mathbb{Z}_2$는 준동형입니다. 곱의 식에서 $(-1)^k n + l$과 $n + l$의 차가 짝수이기 때문입니다. 이 준동형은 전사이므로 (7)의 (ii)에 의해 덮개 변환군이 $\mathbb{Z}_2 \times \mathbb{Z}_2$와 동형인 $X$의 정규 피복이 있습니다. (5)의 (i)에 의해 $G/P$의 원소가 $4$개이므로 장수는 $4$입니다. 기본군이 아벨군이 아니어도 정규 피복은 여럿 있습니다.
:::

:::counterexample[장수가 3이고 덮개 변환이 항등함수뿐인 피복]
같은 $\Gamma$와 $X$에서 $H = \{\alpha^m\beta^n : m, n \in \mathbb{Z},\ 3 \mid n\}$이라 합시다. 곱의 식에서 $n$과 $l$이 $3$의 배수이면 $(-1)^k n + l$도 그렇고, $\alpha^m\beta^n$의 역원은 $\alpha^{-m}\beta^{-(-1)^m n}$이므로 $H$는 부분군입니다. $\alpha^m\beta^n = (\alpha^m\beta^{n - j})\beta^j$이므로 $H$의 오른쪽 잉여류는 $H$, $H\beta$, $H\beta^2$의 셋이고, 지표는 $3$입니다.

$\beta^{-n}\alpha\beta^n = \alpha\beta^{2n}$이므로 $\beta^n \in N_\Gamma(H)$이면 $3 \mid 2n$, 곧 $3 \mid n$입니다. $\alpha^m \in H$이므로 $\alpha^m\beta^n \in N_\Gamma(H)$이면 $\beta^n \in N_\Gamma(H)$이고, 따라서 $N_\Gamma(H) = H$입니다. [[classification-of-coverings|피복의 분류]]의 (1)과 (4)에 의해 $H$에 대응하는 $G$의 부분군은 장수가 $3$인 경로연결 피복 $p$를 주고, (4)에 의해 $\operatorname{Deck}(p)$는 항등함수 하나로 이루어집니다. $1 \ne 3$이므로 $p$는 정규 피복 사상이 아닙니다. 장수가 $2$일 때와 달리 장수가 $3$이면 정규가 아닐 수 있습니다.
:::

:::counterexample[경로연결이 아닌 피복 공간의 덮개 변환군]
$X = \mathbb{T}$라 하고, $\{1, 2\}$에 이산위상을 주어 $Y = \mathbb{T} \times \{1, 2\}$에서 $\mathbb{T}$로 가는 사영을 $p$라 합시다. 섬유의 모든 점 $y$에서 $P_y$는 기본군 전체이므로 정규부분군이고 $\pi_1(\mathbb{T}, 1)/P_y$의 원소는 하나뿐입니다. 그런데 두 조각을 맞바꾸는 함수, 곧 $(z, 1)$과 $(z, 2)$를 서로 바꾸는 함수도 덮개 변환이므로 (5)의 (i)이 성립하지 않습니다. 정의에서 $Y$가 경로연결이라고 한 까닭입니다. 조각을 건너가는 덮개 변환은 기본군이 보지 못합니다.
:::

## 확인 질문

:::check[$X$가 국소 경로연결이고 $p : Y \to X$가 장수가 3인 피복 사상이며 $Y$가 경로연결이다. $p$에 항등함수가 아닌 덮개 변환이 있으면 $p$는 정규 피복 사상인가?]
그렇습니다. $d$를 그런 덮개 변환이라 하고 섬유의 점 $y$를 잡읍시다. [[deck-transformation|덮개 변환]]의 (2)의 (ii)에 의해 항등함수가 아닌 덮개 변환은 고정점이 없으므로, $d$는 섬유의 세 점을 옮기는 전단사이고 고정점이 없습니다. 세 점 위의 그런 전단사는 세 점을 한 바퀴 돌립니다. 두 점을 맞바꾸면 남은 한 점이 고정되기 때문입니다. 따라서 $i_Y$, $d$, $d \circ d$는 $y$를 서로 다른 세 점으로 보내므로 서로 다르고, 덮개 변환은 많아야 $3$개이므로 $|\operatorname{Deck}(p)| = 3$입니다. (5)의 (ii)에 의해 정규입니다.
:::

:::check[$X$가 국소 경로연결이고 $\hat p : \hat Y \to X$가 보편 피복이며 $X \ne \emptyset$이다. (4)는 이 경우에 무엇을 말하는가?]
$P$는 항등원 하나로 이루어진 부분군 $\{e\}$이고 $N_G(\{e\}) = G$입니다. 따라서 $a$를 $d_a$로 보내는 함수는 $G$에서 $\operatorname{Deck}(\hat p)$로 가는, 핵이 $\{e\}$인 전사 준동형, 곧 동형사상입니다. [[universal-covering|보편 피복]]의 (6)과 같은 말입니다.
:::
