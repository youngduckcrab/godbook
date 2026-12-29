---
title: 벽지군과 산술류
title_en: Wallpaper Groups and Arithmetic Classes
aliases: [벽지군, 평면 결정군, 아핀 켤레, 산술류, 격자와 점군의 짝, wallpaper group, plane crystallographic group, affine conjugate, arithmetic class]
kind: definition
field: geometry
msc: ["20H15", "51F15", "52C20"]
level: undergrad
summary: "이산이고 일차독립인 두 방향의 평행이동을 갖는 평면의 강체 운동의 군을 벽지군이라 한다. 좌표를 아핀변환으로 바꾸어 겹쳐지는 두 벽지군은 아핀 켤레라 하고, 격자와 점군의 짝을 선형으로 옮겨 겹쳐지는 것끼리 묶은 것을 산술류라 한다. 아핀 켤레인 벽지군은 산술류가 같다. 산술류는 정수 성분인 2×2 가역행렬의 유한한 군을 켤레로 묶은 것과 같다."
requires: [equivalence-relation, linear-independence, invertible-matrix, inner-product-space, orthonormal-basis, orthonormal-basis-exists, orthogonal-matrix, determinant-of-product, standard-inner-product, sum-over-a-finite-set, group-isomorphism, subgroup, invertible-matrix-over-a-domain, lattice-in-rn, discrete-subgroup-has-basis, rotation-group, euclidean-group, finite-rotation-groups-of-the-plane, finite-subgroups-of-o2, discrete-group-of-isometries-of-rn, translation-lattice-and-point-group, plane-discrete-groups-by-rank, crystallographic-restriction, lattices-with-a-reflection]
proof: full
sources:
  - ref: ishii-nolla-ueda-dimer-models
    loc: "7 Wallpaper groups, p.22; 4 Finite subgroups of GL(2, Z), Proposition 4.1 과 증명, p.11–12"
    checked: original
    note: "벽지군의 정의가 p.22 의 것이다. 출처는 GL(2, ℤ)의 유한 부분군을 켤레로 분류하고, 증명에서 군이 보존하는 계량을 잡는다. (5)는 그 분류의 대상과 격자·점군의 짝이 같은 것임을 적은 것이고, (5)의 (iii)의 평균한 내적이 그 계량이다."
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, p.151–152"
    checked: original
    note: "출처는 평행이동의 벡터가 격자를 이루고 점군이 유한군인 군을 공간군이라 하고, 평면의 것을 벽지군이라 부른다. (1)에 의해 여기의 정의와 같은 군이다. (1)의 증명, 아핀 켤레와 산술류의 정의는 여기서 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]]을 준다. $(A, b)$, $\operatorname{E}(n)$, $\operatorname{lin}$은 [[euclidean-group|유클리드 군]], 이산은 [[discrete-group-of-isometries-of-rn|강체 운동의 이산군]], $L_G$, $T_G$, $P_G$와 격자 $L$의 전체 점군 $\operatorname{O}_L$은 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], 격자와 $\mathbb{Z}$-기저는 [[lattice-in-rn|ℝⁿ 의 격자]], $\operatorname{SO}(2)$는 [[rotation-group|직교군과 회전군]], $\mathrm{Cp}_m$과 $\mathrm{Dp}_m$은 [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]과 [[finite-subgroups-of-o2|O(2)와 E(2)의 유한 부분군]]의 것이다. $GL_2(\mathbb{Z})$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 것이고, 그 원소를 실행렬로도 본다.

**벽지군.** $\operatorname{E}(2)$의 [[subgroup|부분군]] $G$가 **벽지군**(wallpaper group)인 것은 정확히 $G$가 이산이고 $L_G$에 [[linear-independence|일차독립]]인 두 벡터가 있을 때이다.

**아핀 켤레.** $\operatorname{E}(n)$의 부분군 $G$와 $G'$이 **아핀 켤레**(affinely conjugate)인 것은 정확히 [[invertible-matrix|가역]]인 $n \times n$ 행렬 $S$와 $s \in \mathbb{R}^n$이 있어, $\psi(x) = Sx + s$로 둘 때
$$
\psi G \psi^{-1} = \{\psi \circ g \circ \psi^{-1} : g \in G\}
$$
이 $G'$과 같을 때이다.

**산술류.** $L$이 $\mathbb{R}^2$의 격자이고 $P$가 $\operatorname{O}_L$의 부분군일 때 $(L, P)$를 **격자와 점군의 짝**이라 한다. 두 짝 $(L, P)$와 $(L', P')$에 대하여 $SL = L'$이고 $SPS^{-1} = P'$인 가역 $2 \times 2$ 행렬 $S$가 있을 때 두 짝은 같은 **산술류**(arithmetic class)에 든다고 한다. 여기서 $SPS^{-1} = \{SAS^{-1} : A \in P\}$이다. 벽지군 $G$의 산술류는 아래 (1)에 의해 정해지는 짝 $(L_G, P_G)$의 산술류이다.

다음이 성립한다.

1. (**격자와 점군**) $\operatorname{E}(2)$의 부분군 $G$가 벽지군인 것은 정확히 $L_G$가 $\mathbb{R}^2$의 격자일 때이다. 이때 $P_G$는 $\operatorname{O}_{L_G}$의 유한한 부분군이고 $[G : T_G] = |P_G|$이며, $P_G$는 열 개의 군 $\mathrm{Cp}_m$, $\mathrm{Dp}_m$($m = 1, 2, 3, 4, 6$) 가운데 정확히 하나와 $\operatorname{O}(2)$에서 켤레이다.
2. (**아핀 켤레**) 아핀 켤레는 $\operatorname{E}(n)$의 부분군 사이의 [[equivalence-relation|동치관계]]이다. 아핀 켤레인 두 군은 [[group-isomorphism|동형]]이다. $G$가 벽지군이고 $\operatorname{E}(2)$의 부분군 $G'$이 $\psi(x) = Sx + s$로 $G' = \psi G\psi^{-1}$이면, $G'$도 벽지군이고
   $$
   \begin{aligned}
   L_{G'} &= SL_G, \\
   P_{G'} &= SP_GS^{-1}
   \end{aligned}
   $$
   이다.
3. (**산술류**) 같은 산술류에 든다는 것은 격자와 점군의 짝 사이의 동치관계이다. 같은 산술류에 드는 $(L, P)$와 $(L', P')$에서 $|P| = |P'|$이고 $|P \cap \operatorname{SO}(2)| = |P' \cap \operatorname{SO}(2)|$이다. 아핀 켤레인 두 벽지군의 산술류는 같다.
4. (**모든 짝이 나온다**) $(L, P)$가 격자와 점군의 짝이면 $\{(A, b) : A \in P,\ b \in L\}$은 벽지군이고, 그 평행이동 벡터의 군은 $L$, 점군은 $P$이다.
5. (**정수행렬**) 격자와 점군의 짝 $(L, P)$와, 열이 $L$의 $\mathbb{Z}$-기저인 행렬 $B$에 대하여 $P_B = \{B^{-1}AB : A \in P\}$라 하자.
   - (i) $P_B$는 $GL_2(\mathbb{Z})$의 유한한 부분군이다. $C$의 열도 $L$의 $\mathbb{Z}$-기저이면 $P_C$는 $P_B$와 $GL_2(\mathbb{Z})$에서 켤레이다.
   - (ii) 짝 $(L', P')$에서 같은 방법으로 $P'_{B'}$을 만들 때, $(L, P)$와 $(L', P')$이 같은 산술류에 드는 것은 정확히 $P_B$와 $P'_{B'}$이 $GL_2(\mathbb{Z})$에서 켤레일 때이다.
   - (iii) $GL_2(\mathbb{Z})$의 유한한 부분군은 모두 어떤 짝 $(L, P)$와 $B$의 $P_B$이다.
:::

:::english
Let $n$ be a positive integer and give $\mathbb{R}^2$ the standard inner product. $(A, b)$, $\operatorname{E}(n)$ and $\operatorname{lin}$ are as in "Euclidean Group", discreteness as in "Discrete Groups of Rigid Motions", and $L_G$, $T_G$, $P_G$ and the full point group $\operatorname{O}_L$ of a lattice $L$ as in "Translation Lattice and Point Group". We use lattices and $\mathbb{Z}$-bases, the rotation group $\operatorname{SO}(2)$, and the groups $\mathrm{Cp}_m$ and $\mathrm{Dp}_m$ of the finite subgroups of $\operatorname{O}(2)$. Elements of $GL_2(\mathbb{Z})$ are also regarded as real matrices.

**Wallpaper groups.** A subgroup $G$ of $\operatorname{E}(2)$ is a **wallpaper group** exactly when $G$ is discrete and $L_G$ contains two linearly independent vectors.

**Affine conjugacy.** Subgroups $G$ and $G'$ of $\operatorname{E}(n)$ are **affinely conjugate** exactly when there are an invertible $n \times n$ matrix $S$ and $s \in \mathbb{R}^n$ such that, with $\psi(x) = Sx + s$,
$$
\psi G \psi^{-1} = \{\psi \circ g \circ \psi^{-1} : g \in G\}
$$
equals $G'$.

**Arithmetic classes.** If $L$ is a lattice in $\mathbb{R}^2$ and $P$ is a subgroup of $\operatorname{O}_L$, we call $(L, P)$ a **pair of a lattice and a point group**. Two pairs $(L, P)$ and $(L', P')$ belong to the same **arithmetic class** when there is an invertible $2 \times 2$ matrix $S$ with $SL = L'$ and $SPS^{-1} = P'$, where $SPS^{-1} = \{SAS^{-1} : A \in P\}$. The arithmetic class of a wallpaper group $G$ is that of the pair $(L_G, P_G)$, which is defined by (1) below.

The following hold.

1. (**Lattice and point group**) A subgroup $G$ of $\operatorname{E}(2)$ is a wallpaper group exactly when $L_G$ is a lattice in $\mathbb{R}^2$. In that case $P_G$ is a finite subgroup of $\operatorname{O}_{L_G}$, $[G : T_G] = |P_G|$, and $P_G$ is conjugate in $\operatorname{O}(2)$ to exactly one of the ten groups $\mathrm{Cp}_m$, $\mathrm{Dp}_m$ ($m = 1, 2, 3, 4, 6$).
2. (**Affine conjugacy**) Affine conjugacy is an equivalence relation on the subgroups of $\operatorname{E}(n)$. Affinely conjugate groups are isomorphic. If $G$ is a wallpaper group and a subgroup $G'$ of $\operatorname{E}(2)$ satisfies $G' = \psi G\psi^{-1}$ with $\psi(x) = Sx + s$, then $G'$ is also a wallpaper group and
   $$
   \begin{aligned}
   L_{G'} &= SL_G, \\
   P_{G'} &= SP_GS^{-1}.
   \end{aligned}
   $$
3. (**Arithmetic classes**) Belonging to the same arithmetic class is an equivalence relation on pairs of a lattice and a point group. If $(L, P)$ and $(L', P')$ belong to the same arithmetic class, then $|P| = |P'|$ and $|P \cap \operatorname{SO}(2)| = |P' \cap \operatorname{SO}(2)|$. Affinely conjugate wallpaper groups have the same arithmetic class.
4. (**Every pair occurs**) If $(L, P)$ is a pair of a lattice and a point group, then $\{(A, b) : A \in P,\ b \in L\}$ is a wallpaper group whose group of translation vectors is $L$ and whose point group is $P$.
5. (**Integer matrices**) For a pair $(L, P)$ and a matrix $B$ whose columns form a $\mathbb{Z}$-basis of $L$, put $P_B = \{B^{-1}AB : A \in P\}$.
   - (i) $P_B$ is a finite subgroup of $GL_2(\mathbb{Z})$. If the columns of $C$ also form a $\mathbb{Z}$-basis of $L$, then $P_C$ is conjugate to $P_B$ in $GL_2(\mathbb{Z})$.
   - (ii) If $P'_{B'}$ is formed in the same way from a pair $(L', P')$, then $(L, P)$ and $(L', P')$ belong to the same arithmetic class exactly when $P_B$ and $P'_{B'}$ are conjugate in $GL_2(\mathbb{Z})$.
   - (iii) Every finite subgroup of $GL_2(\mathbb{Z})$ is $P_B$ for some pair $(L, P)$ and some $B$.
:::

## 직관

벽지 가게에 걸린 무늬를 생각해 봅시다. 가로로 한 칸, 비스듬히 한 칸 밀어도 같은 무늬가 나옵니다. 이런 무늬를 자기 자신에 포개는 방법을 모두 모은 것이 벽지군입니다. 두 방향으로 밀 수 있다는 것이 "일차독립인 두 벡터"이고, 무늬가 뭉개지지 않고 한 칸의 크기가 있다는 것이 "이산"입니다.

벽지군을 세려면 언제 같은 것으로 볼지를 먼저 정해야 합니다. 칸의 가로를 조금 늘린 벽지는 다른 벽지이지만 대칭의 짜임새는 같습니다. 아핀 켤레는 이런 변형을 허락합니다. 늘리고 기울이고 옮겨서 한 군이 다른 군과 정확히 겹치면 같은 것으로 봅니다. 다만 겹친 결과가 다시 거리를 보존하는 운동들의 군이어야 합니다.

벽지군에서 격자와 점군만 남기고 나머지를 잊은 것이 짝 $(L, P)$입니다. 짝을 먼저 분류하고, 같은 짝을 갖는 벽지군이 몇 가지인지를 그다음에 따지면 일이 둘로 나뉩니다. 산술류는 앞쪽 일의 단위입니다. (5)는 산술류를 정수행렬만으로 말할 수 있다고 합니다. 점군의 행렬은 격자의 기저로 적으면 성분이 정수가 되고, 기저를 바꾸는 것은 정수행렬로 켤레하는 것이기 때문입니다.

## 증명

:::idea
(1)–(4)는 평행이동 벡터의 군과 점군이 좌표를 바꿀 때 어떻게 옮겨지는지를 적은 앞의 결과를 모은 것이다. (5)의 (iii)에서는 유한군의 원소마다 표준내적을 옮겨 더해, 그 군이 보존하는 내적을 만든다.
:::

:::hint[(1)]
$L_G$가 격자이면 $P_G$는 왜 유한한가? 그리고 $L_G$와 $P_G$에서 $G$가 이산이라는 것을 어떻게 얻는가?
:::

:::hint[(5)의 (iii)]
$GL_2(\mathbb{Z})$의 유한 부분군 $\Gamma$는 직교행렬로 되어 있지 않을 수 있다. $\Gamma$의 모든 원소가 보존하는 내적의 정규직교 기저로 좌표를 바꾸면 어떻게 되는가?
:::

:::proof
**1의 증명.** $G$가 벽지군이면 $G$는 이산이고 $L_G$에 일차독립인 두 벡터가 있으므로 $L_G$는 격자이다([[plane-discrete-groups-by-rank|평면의 이산군과 평행이동 계수]]의 (4)). 거꾸로 $L_G$가 격자라 하자. $L_G$의 $\mathbb{Z}$-기저는 일차독립인 두 벡터이다. 모든 $A \in P_G$에서 $AL_G = L_G$이므로([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (2)) $P_G \subseteq \operatorname{O}_{L_G}$이고, $\operatorname{O}_{L_G}$는 유한하므로(같은 항목의 (4)의 (i)) $P_G$도 유한하다. 격자는 이산 부분군이므로([[discrete-subgroup-has-basis|이산 부분군의 기저]]의 (4)) $G$는 이산이다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (7)). 따라서 $G$는 벽지군이다.

$G$가 벽지군이면 방금 본 대로 $P_G$는 $\operatorname{O}_{L_G}$의 유한한 부분군이고, $[G : T_G] = |P_G|$이다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (3)). 평행이동 계수가 $2$이므로 열 개의 군에 관한 주장은 [[crystallographic-restriction|결정학적 제한]]의 (6)이다.

**2의 증명.** $\psi(x) = Sx + s$, $\psi'(x) = S'x + s'$이고 $S$, $S'$이 가역이면
$$
\begin{aligned}
\psi'(\psi(x)) &= S'Sx + S's + s', \\
\psi^{-1}(x) &= S^{-1}x - S^{-1}s
\end{aligned}
$$
이다. 곧 이런 사상들은 합성과 역에 닫혀 있고 항등함수를 포함한다. $\psi G\psi^{-1} = G'$이면 $\psi^{-1}G'\psi = G$이고, $\psi'G'\psi'^{-1} = G''$이면 $(\psi'\psi)G(\psi'\psi)^{-1} = G''$이므로 아핀 켤레는 동치관계이다. $g$를 $\psi \circ g \circ \psi^{-1}$로 보내는 함수는 $G$에서 $G'$으로의 전단사이고 곱을 보존하므로 동형사상이다.

$n = 2$이고 $G$가 벽지군이라 하자. $L_{G'}$과 $P_{G'}$의 식은 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (6)이다. $SL_G$는 격자이므로([[lattice-in-rn|ℝⁿ 의 격자]]의 (4)) (1)에 의해 $G'$은 벽지군이다.

**3의 증명.** $S = I$이면 $(L, P)$는 자기 자신으로 간다. $SL = L'$, $SPS^{-1} = P'$이면 $S^{-1}L' = L$, $S^{-1}P'S = P$이다. 여기에 $S'L' = L''$, $S'P'S'^{-1} = P''$이 더해지면 $S'SL = L''$이고 $(S'S)P(S'S)^{-1} = P''$이다. 따라서 동치관계이다. $A$를 $SAS^{-1}$로 보내는 함수는 $P$에서 $P'$으로의 전단사이고 행렬식을 바꾸지 않으므로([[determinant-of-product|곱의 행렬식]]의 (3)) $P \cap \operatorname{SO}(2)$를 $P' \cap \operatorname{SO}(2)$ 위로 보낸다. 끝의 주장은 (2)의 두 식이다.

**4의 증명.** $G = \{(A, b) : A \in P,\ b \in L\}$이라 하자. $(I, 0) \in G$이다. $A$, $A' \in P$이고 $b$, $b' \in L$이면 $AL = L$이므로 $(A, b)(A', b') = (AA', Ab' + b)$와 $(A, b)^{-1} = (A^{-1}, -A^{-1}b)$가 $G$에 든다. 따라서 $G$는 부분군이다. $A = I$인 원소를 모으면 $L_G = L$이고, $P_G = P$이다. (1)에 의해 벽지군이다.

**5의 증명.** (i) $A \in P$이면 $B^{-1}AB \in GL_2(\mathbb{Z})$이다([[crystallographic-restriction|결정학적 제한]]의 (2)). $A$를 $B^{-1}AB$로 보내는 함수는 곱을 보존하고 단사이며 $P$는 유한하므로(4의 $G$에 (1)을 쓴다) $P_B$는 유한한 부분군이다. $C$의 열도 $\mathbb{Z}$-기저이면 $C = BQ$인 $Q \in GL_2(\mathbb{Z})$가 있고([[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (ii)) $C^{-1}AC = Q^{-1}(B^{-1}AB)Q$이다.

(ii) $SL = L'$이고 $SPS^{-1} = P'$이면 $SB$의 열은 $L'$의 $\mathbb{Z}$-기저이다([[lattice-in-rn|ℝⁿ 의 격자]]의 (4)). $(SB)^{-1}(SAS^{-1})(SB) = B^{-1}AB$이므로 $P'_{SB} = P_B$이고, (i)에 의해 $P'_{B'}$은 이것과 켤레이다. 거꾸로 $Q \in GL_2(\mathbb{Z})$이고 $QP_BQ^{-1} = P'_{B'}$이라 하자. $S = B'QB^{-1}$로 두면 $Q\mathbb{Z}^2 = \mathbb{Z}^2$이므로
$$
\begin{aligned}
SL &= B'Q\mathbb{Z}^2 \\
&= B'\mathbb{Z}^2 = L', \\
SPS^{-1} &= B'(QP_BQ^{-1})B'^{-1} \\
&= B'P'_{B'}B'^{-1} = P'
\end{aligned}
$$
이다.

(iii) $\Gamma$가 $GL_2(\mathbb{Z})$의 유한한 부분군이라 하고, $x$, $y \in \mathbb{R}^2$에 대하여
$$
\langle x, y \rangle_\Gamma = \sum_{D \in \Gamma} \langle Dx, Dy \rangle
$$
로 두자. 오른쪽은 [[sum-over-a-finite-set|유한집합 위의 합]]이다. 표준내적의 대칭성과 첫째 자리에 대한 선형성이 그대로 물려지고, $x \ne 0$이면 모든 항이 $0$ 이상이며 $D = I$인 항이 양수이므로 이것은 $\mathbb{R}^2$ 위의 내적이다([[inner-product-space|내적과 내적공간]]). $E \in \Gamma$이면 $D$를 $DE$로 보내는 함수가 $\Gamma$에서 $\Gamma$로의 전단사이므로 $\langle Ex, Ey \rangle_\Gamma = \langle x, y \rangle_\Gamma$이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (3)).

이 내적의 정규직교 기저 $f_1, f_2$가 있다([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (1)). $F$를 열이 $f_1, f_2$인 행렬이라 하고 $B = F^{-1}$로 두자. $x = \alpha_1f_1 + \alpha_2f_2$이면 $Bx = (\alpha_1, \alpha_2)$이므로 $\lVert Bx \rVert^2 = \langle x, x \rangle_\Gamma$이다([[orthonormal-basis|정규직교 기저]]의 (3)). 따라서 $D \in \Gamma$이고 $y \in \mathbb{R}^2$이면
$$
\begin{aligned}
\lVert BDB^{-1}y \rVert^2 &= \langle DB^{-1}y, DB^{-1}y \rangle_\Gamma \\
&= \langle B^{-1}y, B^{-1}y \rangle_\Gamma \\
&= \lVert y \rVert^2
\end{aligned}
$$
이고 $BDB^{-1}$은 직교행렬이다([[orthogonal-matrix|직교행렬]]의 (2)). $L = B\mathbb{Z}^2$은 격자이고 $B$의 열은 그 $\mathbb{Z}$-기저이다([[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (iii)). $BDB^{-1}L = BD\mathbb{Z}^2 = L$이므로 $P = \{BDB^{-1} : D \in \Gamma\}$는 $\operatorname{O}_L$의 부분군이고 $P_B = \Gamma$이다.
:::

## 예시와 반례

:::example[칸의 가로를 세 배로 늘린 벽지]
$K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, $P = \{I, K\}$라 하고, $L'$을 $(3, 0)$, $(0, 1)$이 정하는 격자라 합시다. (4)로 만든 벽지군 $G = \{(A, b) : A \in P,\ b \in \mathbb{Z}^2\}$과 $G' = \{(A, b) : A \in P,\ b \in L'\}$은 아핀 켤레입니다. $S = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$이면 $S\mathbb{Z}^2 = L'$이고 $SKS^{-1} = K$이므로, $\psi(x) = Sx$일 때 $\psi G\psi^{-1} = G'$입니다. $L'$에는 $0$이 아닌 가장 짧은 벡터가 $2$개, $\mathbb{Z}^2$에는 $4$개이므로 늘리고 돌리는 것만으로는 $\mathbb{Z}^2$을 $L'$ 위로 보낼 수 없습니다.
:::

:::example[반 바퀴 돌리기만 있는 벽지]
$L$을 $(2, 0)$, $(1, 3)$이 정하는 격자라 하고 $P = \{I, -I\}$라 합시다. $-I \in \operatorname{O}_L$이므로 (4)에 의해 $\{(\pm I, b) : b \in L\}$은 벽지군입니다. 이 격자의 기저로 적으면 $P_B = \{I, -I\}$입니다. $\mathbb{Z}$-기저를 어떻게 바꾸어도 $Q^{-1}(-I)Q = -I$이므로 $P_B$는 달라지지 않습니다. 그래서 (5)의 (ii)에 의해 $P = \{I, -I\}$인 짝은 격자가 무엇이든 모두 한 산술류에 듭니다.
:::

:::counterexample[점군이 같은데 산술류가 다른 짝]
위의 $K$와 $P = \{I, K\}$를 그대로 두고, $L''$을 $(\tfrac{1}{2}, \tfrac{1}{2})$, $(\tfrac{1}{2}, -\tfrac{1}{2})$이 정하는 격자라 합시다. $K$는 이 두 벡터를 맞바꾸므로 $K \in \operatorname{O}_{L''}$입니다. $\mathbb{Z}^2$은 $K$에 대하여 직사각 꼴이고 $L''$은 마름모 꼴입니다([[lattices-with-a-reflection|반사가 보존하는 격자의 두 꼴]]의 (5)에서 $a = (1, 0)$, $b = (0, 1)$). $S\mathbb{Z}^2 = L''$, $SPS^{-1} = P$이면 $SKS^{-1} = K$이어야 하는데, 같은 항목의 (6)에 의해 그런 $S$는 없습니다. 점군만으로는 산술류가 정해지지 않습니다.
:::

:::counterexample[이산이라는 조건을 뺀 군]
$\mathbb{Q}^2$을 두 성분이 모두 유리수인 점 전체라 하고 $G = \{(I, b) : b \in \mathbb{Q}^2\}$이라 합시다. $L_G = \mathbb{Q}^2$에는 일차독립인 $(1, 0)$, $(0, 1)$이 있습니다. 그러나 길이가 $1$ 이하인 $(\tfrac{1}{k}, 0)$($k = 1, 2, 3, \dots$)이 모두 $L_G$에 있으므로 $G$는 이산이 아니고, 벽지군이 아닙니다.
:::

## 확인 질문

:::check[$\{(I, (k, 0)) : k \in \mathbb{Z}\} \cup \{(-I, (k, 0)) : k \in \mathbb{Z}\}$는 벽지군인가?]
아닙니다. 이것은 $\operatorname{E}(2)$의 이산인 부분군이지만 $L_G = \{(k, 0) : k \in \mathbb{Z}\}$의 두 벡터는 언제나 일차종속입니다. (1)로 말하면 $L_G$가 $\mathbb{R}^2$의 격자가 아닙니다.
:::

:::check[$K$가 위의 행렬이고 $S = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$이다. $\psi(x) = Sx$로 $G = \{(A, b) : A \in \{I, K\},\ b \in \mathbb{Z}^2\}$을 켤레하면 벽지군을 얻는가?]
얻지 못합니다. $SKS^{-1} = \begin{pmatrix} 1 & -2 \\ 0 & -1 \end{pmatrix}$는 직교행렬이 아니므로 $\psi G\psi^{-1}$은 $\operatorname{E}(2)$에 포함되지 않습니다. $S\mathbb{Z}^2 = \mathbb{Z}^2$이어도 그렇습니다. 아핀 켤레의 정의에서 $G'$이 $\operatorname{E}(2)$의 부분군이라는 조건이 이런 $\psi$를 막습니다.
:::
