---
title: 평면의 이산군과 평행이동 계수
title_en: Discrete Groups of the Plane by Translation Rank
aliases: [평면의 이산군의 세 갈래, 평행이동 계수에 따른 평면의 이산군, plane discrete groups, translation rank of plane groups]
kind: theorem
field: geometry
msc: ["20H15", "51F15"]
level: undergrad
summary: "평면의 강체 운동의 이산군은 평행이동 벡터의 군의 계수에 따라 세 갈래로 나뉜다. 계수가 0 이면 유한군이고, 계수가 1 이면 점군의 원소가 많아야 넷이며, 계수가 2 이면 평행이동의 벡터가 격자를 이룬다. 어느 경우에도 점군은 유한군이다. 평행이동이 없는 평면의 군은 이산이 아니어도 한 점을 고정한다."
requires: [basis, linear-independence, standard-inner-product, norm-in-inner-product-space, subgroup, rotation-group, orthogonal-matrix, polar-form, discrete-subgroup-has-basis, lattice-in-rn, sqrt2-is-irrational, rotation-about-an-axis, euclidean-group, plane-isometries-in-matrix-form, finite-isometry-group-fixes-a-point, discrete-group-of-isometries-of-rn, translation-lattice-and-point-group]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "4.4.3 Discrete groups, Example 4.4.7, p.130; Theorem 4.4.8, p.131; 3.4.8 Flat tori, Proposition 3.4.12 의 증명, p.95"
    checked: original
    note: "출처는 모든 차원의 이산군이 지표가 유한한 아벨 부분군을 갖는다는 정리를 거쳐 평행이동 부분을 다룬다. 여기의 증명은 그 정리를 쓰지 않고 평면에서 회전행렬끼리 교환된다는 것을 쓴다. Proposition 3.4.12 의 증명은 평면의 평행이동만으로 된 이산군을 계수로 나누어, 계수가 1 이면 몫공간이 콤팩트가 아니므로 격자라고 결론짓는다. 반례 '공간의 나사 운동'은 Example 4.4.7 과 같은 발상이다."
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, p.152"
    checked: original
    note: "출처는 평행이동 부분이 격자인 군만 다룬다. (4)가 그 경우이다."
  - ref: kolbe-robins-ribbons
    loc: "2 Definitions and Preliminaries, 2.1 Groups of isometries, Table 1, p.4"
    checked: original
    note: "표의 p11g 는 g² = t 인 원소 g 하나로 생성되고 t 는 평행이동이다. 예시 '발자국의 군'이 이 군이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^2$에 [[standard-inner-product|표준내적]]을 준다. $(A, b)$, $\operatorname{E}(2)$, $\operatorname{lin}$은 [[euclidean-group|유클리드 군]], 반사행렬 $\operatorname{Rf}(\varphi)$와 회전행렬 $\operatorname{Rt}(\theta)$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], 이산은 [[discrete-group-of-isometries-of-rn|강체 운동의 이산군]], $L_G$, $T_G$, $P_G$와 평행이동 계수는 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], 격자는 [[lattice-in-rn|ℝⁿ 의 격자]]의 것이다. $G$는 $\operatorname{E}(2)$의 [[subgroup|부분군]]이다. $0$이 아닌 $x \in \mathbb{R}^2$은 $x = \lVert x \rVert(\cos\alpha, \sin\alpha)$의 꼴이다([[polar-form|극형식과 편각]]의 (1), (4)).

1. (**평행이동이 없는 군**) $L_G = \{0\}$이면 $G$의 모든 원소가 고정하는 점이 있다. 이때 $G$가 이산일 필요는 없다.
2. (**계수 0**) $G$가 이산이면, 평행이동 계수가 $0$인 것은 정확히 $G$가 유한군일 때이다.
3. (**계수 1**) $G$가 이산이고 평행이동 계수가 $1$이라 하자. $L_G = \{ka : k \in \mathbb{Z}\}$인 $a \ne 0$이 있고, 이런 벡터는 $a$와 $-a$ 둘뿐이다. $a = \lVert a \rVert(\cos\alpha, \sin\alpha)$이고 $R = \operatorname{Rf}(2\alpha)$이면 $Ra = a$이고
   $$
   P_G \subseteq \{I,\ -I,\ R,\ -R\}
   $$
   이다.
4. (**계수 2**) $G$가 이산이면 다음은 서로 동치이다.
   - (i) 평행이동 계수가 $2$이다.
   - (ii) $L_G$에 [[linear-independence|일차독립]]인 두 벡터가 있다.
   - (iii) $L_G$는 $\mathbb{R}^2$의 격자이다.
5. (**점군은 유한하다**) $G$가 이산이면 $P_G$는 유한군이고 $[G : T_G] = |P_G|$이다.

이산군 $G$의 평행이동 계수는 $0$, $1$, $2$ 가운데 하나이므로, 이산군은 (2), (3), (4)의 세 경우 가운데 정확히 하나에 속한다.
:::

:::english
Give $\mathbb{R}^2$ the standard inner product. $(A, b)$, $\operatorname{E}(2)$, $\operatorname{lin}$ are as in "Euclidean Group", the reflection matrix $\operatorname{Rf}(\varphi)$ and the rotation matrix $\operatorname{Rt}(\theta)$ as in "Plane Rigid Motions in Matrix Form", discrete as in "Discrete Groups of Rigid Motions", $L_G$, $T_G$, $P_G$ and the translation rank as in "Translation Lattice and Point Group", and lattices as in "Lattices in $\mathbb{R}^n$". Let $G$ be a subgroup of $\operatorname{E}(2)$. A nonzero $x \in \mathbb{R}^2$ has the form $x = \lVert x \rVert(\cos\alpha, \sin\alpha)$.

1. (**Groups without translations**) If $L_G = \{0\}$, there is a point fixed by all elements of $G$. Here $G$ need not be discrete.
2. (**Rank 0**) If $G$ is discrete, the translation rank is $0$ exactly when $G$ is finite.
3. (**Rank 1**) Let $G$ be discrete with translation rank $1$. There is $a \ne 0$ with $L_G = \{ka : k \in \mathbb{Z}\}$, and the only such vectors are $a$ and $-a$. If $a = \lVert a \rVert(\cos\alpha, \sin\alpha)$ and $R = \operatorname{Rf}(2\alpha)$, then $Ra = a$ and
   $$
   P_G \subseteq \{I,\ -I,\ R,\ -R\}.
   $$
4. (**Rank 2**) If $G$ is discrete, the following are equivalent.
   - (i) The translation rank is $2$.
   - (ii) $L_G$ contains two linearly independent vectors.
   - (iii) $L_G$ is a lattice in $\mathbb{R}^2$.
5. (**The point group is finite**) If $G$ is discrete, $P_G$ is finite and $[G : T_G] = |P_G|$.

The translation rank of a discrete group $G$ is one of $0$, $1$, $2$, so a discrete group falls into exactly one of the three cases (2), (3), (4).
:::

## 직관

평면에서 되풀이되는 무늬를 떠올리면 세 가지가 있습니다. 눈 결정처럼 한곳에 모여 있어서 밀면 어긋나는 것, 발자국처럼 한 방향으로만 이어지는 것, 벽지처럼 두 방향으로 퍼져 나가는 것입니다. 이 정리는 이산군이 정말로 이 세 갈래로 나뉜다고 말합니다. 갈래를 정하는 것은 평행이동 벡터의 군의 계수입니다.

먼저 볼 것은 평행이동이 하나도 없을 때입니다. 서로 다른 두 점을 중심으로 하는 회전이 군에 함께 있으면, 두 회전을 하고 차례로 되돌렸을 때 처음 자리로 돌아오지 않고 조금 밀려 있습니다. 책상 위의 종이를 왼쪽 위 모서리를 누르고 돌린 다음 오른쪽 아래 모서리를 누르고 돌리고, 다시 각각을 되돌려 보면 확인할 수 있습니다. 이 밀림이 평행이동입니다. 그러니 평행이동이 없는 군의 회전은 모두 같은 중심을 가져야 합니다.

평행이동이 한 방향뿐이면, 점군의 행렬은 그 방향의 가장 짧은 걸음을 자기 자신이나 반대 걸음으로 보낼 수밖에 없습니다. 이 조건을 만족하는 직교행렬이 넷뿐입니다.

## 증명

:::idea
(1)은 회전행렬끼리 교환되므로 고유 강체 운동 둘의 교환자가 평행이동이라는 데서 나온다. (3)은 덧셈군 $\{ka : k \in \mathbb{Z}\}$를 자기 위로 보내는 행렬이 $a$를 $\pm a$로 보낸다는 것이다.
:::

:::hint[(1)]
$g$가 고정점이 하나뿐인 회전이고 $gh = hg$이면 $h$는 그 점을 어디로 보내는가?
:::

:::hint[(3)]
$Aa = a$인 직교행렬을 행렬식의 부호에 따라 나누어라.
:::

:::proof
**1의 증명.** $G^{+} = \{g \in G : \det \operatorname{lin}(g) = 1\}$은 $G$의 정규부분군이고 지표가 $1$이거나 $2$이다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (8)).

$G^{+}$가 항등함수만의 군이면 $G$의 원소는 많아야 둘이므로 $G$는 유한군이고, 모든 원소가 고정하는 점이 있다([[finite-isometry-group-fixes-a-point|유한한 강체 운동의 군은 한 점을 고정한다]]의 (3)).

항등함수가 아닌 $g = (A, a) \in G^{+}$가 있다고 하자. $A = I$이면 $g$는 항등함수가 아닌 평행이동이므로 $L_G = \{0\}$에 어긋난다. 따라서 $A \ne I$이고 $g$의 고정점은 하나뿐이다([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (4)). 그 점을 $p$라 하자. $h = (B, b) \in G^{+}$이면 $A$와 $B$는 회전행렬이므로 $AB = BA$이고([[plane-isometries-in-matrix-form|같은 항목]]의 (1), (2)), $ghg^{-1}h^{-1}$은 $G$에 드는 평행이동이다([[euclidean-group|유클리드 군]]의 (8)). $L_G = \{0\}$이므로 이것은 항등함수이고 $gh = hg$이다. 그러면 $g(h(p)) = h(g(p)) = h(p)$이므로 $h(p)$도 $g$의 고정점이고 $h(p) = p$이다. 곧 $G^{+}$의 모든 원소가 $p$를 고정한다.

이제 $h \in G$라 하자. $hgh^{-1} \in G^{+}$이므로 $hgh^{-1}(p) = p$이고 $g(h^{-1}(p)) = h^{-1}(p)$이다. $g$의 고정점은 $p$뿐이므로 $h^{-1}(p) = p$, 곧 $h(p) = p$이다.

**2의 증명.** 평행이동 계수가 $0$이면 $L_G = \{0\}$이므로 (1)에 의해 모든 원소가 고정하는 점이 있고, 이산군이므로 $G$는 유한군이다([[discrete-group-of-isometries-of-rn|강체 운동의 이산군]]의 (2)). 거꾸로 $G$가 유한군이면 $G$에 드는 평행이동은 항등함수뿐이므로([[finite-isometry-group-fixes-a-point|유한한 강체 운동의 군은 한 점을 고정한다]]의 (5)) $L_G = \{0\}$이다.

**3의 증명.** $L_G$에는 길이가 $1$이고 일차독립인 $\mathbb{Z}$-기저 $a$가 있다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (1)). 곧 $a \ne 0$이고 $L_G = \{ka : k \in \mathbb{Z}\}$이다. $a'$도 그런 벡터이면 $a' = ka$, $a = la'$인 정수 $k$, $l$이 있고 $kl = 1$이므로 $k = \pm 1$이다. $\operatorname{Rf}(2\alpha)$는 $(\cos\alpha, \sin\alpha)$를 고정하므로([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (3)) $Ra = a$이다.

$A \in P_G$라 하자. $AL_G = L_G$이므로([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (2)) $\{kAa : k \in \mathbb{Z}\} = L_G$이고, 앞의 유일성에 의해 $Aa = a$이거나 $Aa = -a$이다. $Aa = a$라 하자. $\det A = 1$이면 $A$는 $0$이 아닌 벡터를 고정하는 회전행렬이므로 $A = I$이다([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (3)). $\det A = -1$이면 $AR$은 행렬식이 $1$인 직교행렬이고 $ARa = a$이므로 $AR = I$이다. $R^2 = I$이므로 $A = R$이다. $Aa = -a$이면 $(-A)a = a$이므로 $-A$가 $I$이거나 $R$이고, $A$는 $-I$이거나 $-R$이다.

**4의 증명.** (i)이면 $L_G$에 길이가 $2$이고 일차독립인 $\mathbb{Z}$-기저가 있으므로 (ii)이다. (ii)이면 그 두 벡터는 $L_G$의 원소로 된 $\mathbb{R}^2$의 [[basis|기저]]이고 $L_G$는 이산 부분군이므로 $L_G$는 격자이다([[discrete-subgroup-has-basis|이산 부분군의 기저]]의 (4)). (iii)이면 $L_G$의 $\mathbb{Z}$-기저의 길이는 $2$이므로([[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (ii)) (i)이다.

**5의 증명.** 계수가 $0$이면 $G$가 유한군이므로 그 상 $P_G$도 유한집합이다. 계수가 $1$이면 (3)에 의해 $P_G$의 원소는 많아야 넷이다. 계수가 $2$이면 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (4)의 (iv)에 의해 $P_G$는 유한군이다. 지표의 식은 그 항목의 (3)이다.
:::

## 예시와 반례

:::example[발자국의 군]
$M = \operatorname{Rf}(0)$이라 하고 $g = (M, (1, 0))$이라 합시다. $g$는 첫째 축에 비추면서 한 걸음 나아가는 미끄럼 반사이고, 왼발 자국을 오른발 자국으로 보냅니다. $G = \{g^k : k \in \mathbb{Z}\}$에서 $g^k(0) = (k, 0)$이므로 $G$는 이산입니다. $k$가 짝수이면 $g^k = (I, (k, 0))$이고 홀수이면 $g^k = (M, (k, 0))$이므로 $L_G = \{(2k, 0) : k \in \mathbb{Z}\}$이고 $P_G = \{I, M\}$입니다. (3)에서 $a = (2, 0)$, $\alpha = 0$, $R = M$인 경우입니다.
:::

:::counterexample[이산이 아니면 (2)는 거짓이다]
$r = (\operatorname{Rt}(2\pi\sqrt{2}), 0)$의 거듭제곱 전체의 군 $G$를 봅시다. $k \ne 0$이면 $k\sqrt{2}$는 정수가 아니므로([[sqrt2-is-irrational|√2 는 무리수]]) $r^k$의 직교행렬 부분은 $I$가 아닙니다. 그래서 $L_G = \{0\}$이고 거듭제곱은 모두 다릅니다. (1)이 말하는 대로 모든 원소가 $0$을 고정하지만 $G$는 무한군입니다.
:::

:::counterexample[공간의 나사 운동]
$\operatorname{E}(3)$에서 $g = (\operatorname{Rot}(e_3, 2\pi\sqrt{2}), e_3)$의 거듭제곱 전체의 군을 봅시다. $\operatorname{Rot}(e_3, \theta)$는 축이 $e_3$인 [[rotation-about-an-axis|회전]]입니다. $g^k(0) = ke_3$이므로 이 군은 이산이고, $k \ne 0$이면 직교행렬 부분이 $I$가 아니므로 $0$이 아닌 벡터만큼의 평행이동은 없습니다. 그런데 $g$에는 고정점이 없고 군은 무한합니다. (1), (2), (5)는 공간에서 모두 거짓입니다. 평면의 증명은 항등함수가 아닌 고유 강체 운동에 고정점이 하나 있거나 그것이 평행이동이라는 데 기대는데, 공간에는 어느 쪽도 아닌 것이 있습니다.
:::

## 확인 질문

:::check[계수가 $1$인 이산군에 위수가 $3$인 회전이 들 수 있는가?]
없습니다. (3)에 의해 직교행렬 부분은 $\pm I$, $\pm R$ 가운데 하나이고 이들의 제곱은 $I$입니다. 위수가 $3$인 회전의 직교행렬 부분은 세제곱해서 $I$이고 $I$가 아닌 행렬이므로 제곱이 $I$일 수 없습니다.
:::

:::check[(1)에서 고정하는 점은 하나뿐인가?]
그렇다고 할 수 없습니다. 항등함수만의 군은 모든 점을 고정하고, 반사 하나와 항등함수로 된 군은 직선 위의 모든 점을 고정합니다. $G$에 항등함수가 아닌 고유 강체 운동이 있으면 하나뿐입니다.
:::
