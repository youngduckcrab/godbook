---
title: 벽지군의 평행이동 성분
title_en: The Translation Part of a Wallpaper Group
aliases: [평행이동 성분, 격자에 대한 잉여류로 적은 벽지군, 원점 옮기기, translation part, system of nonprimitive translations]
kind: theorem
field: geometry
msc: ["20H15", "51F15"]
level: undergrad
summary: "벽지군은 격자와 점군, 그리고 점군의 행렬마다 하나씩 정해지는 평행이동 성분으로 완전히 정해진다. 평행이동 성분은 격자만큼의 차이를 무시한 벡터이고 곱에 대한 식 하나를 만족하며, 거꾸로 그 식을 만족하는 자료는 모두 벽지군을 정한다. 원점을 회전의 중심으로 옮기면 회전의 성분이 모두 0 이 되어, 벽지군은 반사 하나의 벡터만으로 적힌다."
requires: [invertible-matrix, determinant-and-invertibility, determinant-of-product, quotient-group, subgroup-generated-by-a-subset, subgroup-criteria, lattice-in-rn, rotation-group, euclidean-group, plane-isometries-in-matrix-form, finite-rotation-groups-of-the-plane, translation-lattice-and-point-group, wallpaper-group, thirteen-arithmetic-classes]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, p.152, Table 12.22, p.153"
    checked: original
    note: "출처는 평행이동 부분군과 점군을 정의한 뒤 둘을 어떻게 합칠 수 있는지가 분류의 물음이라고 적고, 격자의 모양과 반사의 종류로 나눈 표를 준다. 합치는 방법을 점군에서 격자의 잉여류로 가는 함수로 적은 이 항목의 진술과 증명은 여기서 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$(A, b)$와 $\operatorname{E}(2)$는 [[euclidean-group|유클리드 군]], $L_G$, $P_G$, $\operatorname{O}_L$은 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], 격자는 [[lattice-in-rn|ℝⁿ 의 격자]], $\operatorname{SO}(2)$는 [[rotation-group|직교군과 회전군]], $\operatorname{Rt}(\theta)$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], $\mathrm{Cp}_m$은 [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]], 벽지군, 아핀 켤레, 격자와 점군의 짝, 산술류는 [[wallpaper-group|벽지군과 산술류]]의 것이다.

$L$이 $\mathbb{R}^2$의 격자일 때 $\mathbb{R}^2/L$은 덧셈군 $\mathbb{R}^2$의 [[quotient-group|몫군]]이고 그 원소는 $x + L = \{x + l : l \in L\}$이다. $S$가 [[invertible-matrix|가역]]인 $2 \times 2$ 행렬이면
$$
S(x + L) = Sx + SL
$$
로 둔다. $A \in \operatorname{O}_L$이면 $AL = L$이므로 $A(x + L) = Ax + L \in \mathbb{R}^2/L$이다.

**평행이동 성분.** $G$가 벽지군이고 $L = L_G$, $P = P_G$일 때, $A \in P$마다 $(A, a) \in G$인 $a$를 잡아
$$
t_G(A) = a + L \in \mathbb{R}^2/L
$$
로 둔다. 아래 (1)에 의해 이것은 $a$를 잡는 방법에 따르지 않는다. 함수 $t_G : P \to \mathbb{R}^2/L$을 $G$의 **평행이동 성분**(translation part)이라 한다.

다음이 성립한다. (1), (2), (4), (6), (8)에서 $G$는 벽지군이고 $L = L_G$, $P = P_G$이다.

1. (**자료가 군을 정한다**) $A \in P$이고 $a \in \mathbb{R}^2$이면, $(A, a) \in G$인 것은 정확히 $a \in t_G(A)$일 때이다. 따라서 $G = \{(A, a) : A \in P,\ a \in t_G(A)\}$이고, $G$는 $L$, $P$, $t_G$로 정해진다.
2. (**곱의 식**) 모든 $A$, $B \in P$에서
   $$
   t_G(AB) = t_G(A) + A\,t_G(B)
   $$
   이다. 특히 $t_G(I) = L$이고, $M \in P$, $\det M = -1$이면 $t_G(M) + M\,t_G(M) = L$이다. $P$의 두 원소에서 값을 알면 곱과 역원에서의 값도 정해지므로, $t_G$는 $P$의 [[subgroup-generated-by-a-subset|생성 집합]]에서의 값으로 정해진다.
3. (**거꾸로**) $(L, P)$가 격자와 점군의 짝이고 함수 $t : P \to \mathbb{R}^2/L$이 모든 $A$, $B \in P$에서 $t(AB) = t(A) + A\,t(B)$를 만족하면, $\{(A, a) : A \in P,\ a \in t(A)\}$는 벽지군이고 그 격자, 점군, 평행이동 성분은 $L$, $P$, $t$이다.
4. (**원점 옮기기**) $s \in \mathbb{R}^2$이고 $G' = (I, s)G(I, s)^{-1}$이면 $L_{G'} = L$, $P_{G'} = P$이고 모든 $A \in P$에서
   $$
   t_{G'}(A) = t_G(A) + (s - As)
   $$
   이다.
5. (**아핀 켤레의 판정**) $G$와 $G'$이 벽지군이라 하자. $S$가 가역인 $2 \times 2$ 행렬이고 $s \in \mathbb{R}^2$이며 $\psi(x) = Sx + s$라 하자. $\psi G\psi^{-1} = G'$인 것은 정확히 다음이 모두 성립할 때이다. $SL_G = L_{G'}$, $SP_GS^{-1} = P_{G'}$이고, 모든 $A \in P_G$에서
   $$
   \begin{aligned}
   &t_{G'}(SAS^{-1}) \\
   &\ = S\,t_G(A) + (s - SAS^{-1}s)
   \end{aligned}
   $$
   이다. 또 $(L', P')$이 $(L_G, P_G)$와 같은 산술류에 드는 짝이고 $SL_G = L'$, $SP_GS^{-1} = P'$이면, $\psi(x) = Sx$일 때 $\psi G\psi^{-1}$은 격자가 $L'$이고 점군이 $P'$인 벽지군이다.
6. (**고정점과 거울**) $A \in P$이고 $p \in \mathbb{R}^2$이면, 직교행렬 부분이 $A$이고 $p$를 고정하는 $G$의 원소가 있는 것은 정확히 $p - Ap \in t_G(A)$일 때이다. $\det A = -1$이면 그런 원소는 $p$를 지나는 직선에 대한 반사이다. $\det A = -1$일 때 다음은 서로 동치이다.
   - (i) $G$에 직교행렬 부분이 $A$이고 위수가 $2$인 원소가 있다.
   - (ii) $Aa = -a$인 $a \in t_G(A)$가 있다.
   - (iii) $p - Ap \in t_G(A)$인 $p \in \mathbb{R}^2$이 있다.
7. (**회전의 성분이 0 인 벽지군**) $L$이 격자이고 $m$은 자연수이며 $R = \operatorname{Rt}(2\pi/m)$이 $\operatorname{O}_L$에 든다고 하자. $M \in \operatorname{O}_L$, $\det M = -1$이고 $w \in \mathbb{R}^2$일 때
   $$
   \begin{aligned}
   &\operatorname{Wp}(L, m) \\
   &\ = \{(A, l) : A \in \mathrm{Cp}_m,\ l \in L\}, \\
   &\operatorname{Wp}(L, m, M, w) \\
   &\ = \operatorname{Wp}(L, m) \\
   &\quad \cup \{(AM, w + l) : \\
   &\qquad A \in \mathrm{Cp}_m,\ l \in L\}
   \end{aligned}
   $$
   로 둔다.
   - (i) $\operatorname{Wp}(L, m)$은 벽지군이고 격자는 $L$, 점군은 $\mathrm{Cp}_m$이다.
   - (ii) $\operatorname{Wp}(L, m, M, w)$가 $\operatorname{E}(2)$의 부분군인 것은 정확히 $w - Rw \in L$이고 $w + Mw \in L$일 때이다. 이때 이것은 벽지군이고 격자는 $L$, 점군은 $\mathrm{Cp}_m \cup \mathrm{Cp}_mM$이며, 평행이동 성분은 $A \in \mathrm{Cp}_m$에서 $t(A) = L$, $t(AM) = w + L$이다. 특히 $w = 0$이면 언제나 벽지군이다.
   - (iii) $w - w' \in L$이면 $\operatorname{Wp}(L, m, M, w) = \operatorname{Wp}(L, m, M, w')$이다. $A \in \mathrm{Cp}_m$이면 $\operatorname{Wp}(L, m, AM, w) = \operatorname{Wp}(L, m, M, w)$이다.
   - (iv) $\operatorname{Wp}(L, m, M, w)$가 부분군이고 $s - Rs \in L$이면, $(I, s)$로 켤레한 군은 $\operatorname{Wp}(L, m, M, w + s - Ms)$이다.
   - (v) $\operatorname{Wp}(L, m, M, w)$가 부분군이고 $S$가 가역이며 $S(\mathrm{Cp}_m \cup \mathrm{Cp}_mM)S^{-1} \subseteq \operatorname{O}(2)$이면, $\psi(x) = Sx$로 켤레한 군은 $\operatorname{Wp}(SL, m, SMS^{-1}, Sw)$이다.
8. (**모든 벽지군**) $m = |P \cap \operatorname{SO}(2)|$라 하자.
   - (i) $s \in \mathbb{R}^2$이 있어, $P$에 행렬식이 $-1$인 원소가 없으면 $(I, s)G(I, s)^{-1} = \operatorname{Wp}(L, m)$이고, $M \in P$, $\det M = -1$이면 어떤 $w \in \mathbb{R}^2$에서 $(I, s)G(I, s)^{-1} = \operatorname{Wp}(L, m, M, w)$이다. $m \ge 2$이면 $G$에 직교행렬 부분이 $\operatorname{Rt}(2\pi/m)$인 원소가 있고, 그 고정점 $p$에 대하여 $s = -p$로 둘 수 있다.
   - (ii) $G$의 산술류가 [[thirteen-arithmetic-classes|열세 산술류]]의 모형 $(L_0, P_0)$의 것이라 하자. $P_0 = \mathrm{Cp}_m$이면 $G$는 $\operatorname{Wp}(L_0, m)$과 아핀 켤레이다. $P_0 = \mathrm{Cp}_m \cup \mathrm{Cp}_mM_0$이면 어떤 $w \in \mathbb{R}^2$에서 $G$는 $\operatorname{Wp}(L_0, m, M_0, w)$와 아핀 켤레이다.
:::

:::english
$(A, b)$, $\operatorname{E}(2)$, $L_G$, $P_G$, $\operatorname{O}_L$, lattices, $\operatorname{SO}(2)$, $\operatorname{Rt}(\theta)$ and $\mathrm{Cp}_m$ are as in the earlier entries. Wallpaper groups, affine conjugacy, pairs of a lattice and a point group, and arithmetic classes are as in "Wallpaper Groups and Arithmetic Classes".

If $L$ is a lattice in $\mathbb{R}^2$, then $\mathbb{R}^2/L$ is the quotient of the additive group $\mathbb{R}^2$ and its elements are $x + L = \{x + l : l \in L\}$. For an invertible $2 \times 2$ matrix $S$ put
$$
S(x + L) = Sx + SL.
$$
If $A \in \operatorname{O}_L$, then $AL = L$, so $A(x + L) = Ax + L \in \mathbb{R}^2/L$.

**Translation part.** Let $G$ be a wallpaper group, $L = L_G$ and $P = P_G$. For $A \in P$ take $a$ with $(A, a) \in G$ and put
$$
t_G(A) = a + L \in \mathbb{R}^2/L.
$$
By (1) below this does not depend on the choice of $a$. The function $t_G : P \to \mathbb{R}^2/L$ is called the **translation part** of $G$.

The following hold. In (1), (2), (4), (6) and (8), $G$ is a wallpaper group, $L = L_G$ and $P = P_G$.

1. (**The data determine the group**) If $A \in P$ and $a \in \mathbb{R}^2$, then $(A, a) \in G$ exactly when $a \in t_G(A)$. Hence $G = \{(A, a) : A \in P,\ a \in t_G(A)\}$, and $G$ is determined by $L$, $P$ and $t_G$.
2. (**Product formula**) For all $A$, $B \in P$,
   $$
   t_G(AB) = t_G(A) + A\,t_G(B).
   $$
   In particular $t_G(I) = L$, and if $M \in P$ and $\det M = -1$, then $t_G(M) + M\,t_G(M) = L$. The values at two elements of $P$ determine the values at their product and inverses, so $t_G$ is determined by its values on a generating set of $P$.
3. (**Converse**) If $(L, P)$ is a pair of a lattice and a point group and a function $t : P \to \mathbb{R}^2/L$ satisfies $t(AB) = t(A) + A\,t(B)$ for all $A$, $B \in P$, then $\{(A, a) : A \in P,\ a \in t(A)\}$ is a wallpaper group whose lattice, point group and translation part are $L$, $P$ and $t$.
4. (**Moving the origin**) If $s \in \mathbb{R}^2$ and $G' = (I, s)G(I, s)^{-1}$, then $L_{G'} = L$, $P_{G'} = P$, and for all $A \in P$
   $$
   t_{G'}(A) = t_G(A) + (s - As).
   $$
5. (**Criterion for affine conjugacy**) Let $G$ and $G'$ be wallpaper groups, $S$ an invertible $2 \times 2$ matrix, $s \in \mathbb{R}^2$ and $\psi(x) = Sx + s$. Then $\psi G\psi^{-1} = G'$ exactly when all of the following hold: $SL_G = L_{G'}$, $SP_GS^{-1} = P_{G'}$, and for all $A \in P_G$
   $$
   \begin{aligned}
   &t_{G'}(SAS^{-1}) \\
   &\ = S\,t_G(A) + (s - SAS^{-1}s).
   \end{aligned}
   $$
   Moreover, if $(L', P')$ is a pair in the same arithmetic class as $(L_G, P_G)$ and $SL_G = L'$, $SP_GS^{-1} = P'$, then with $\psi(x) = Sx$ the group $\psi G\psi^{-1}$ is a wallpaper group with lattice $L'$ and point group $P'$.
6. (**Fixed points and mirrors**) Let $A \in P$ and $p \in \mathbb{R}^2$. There is an element of $G$ with orthogonal part $A$ fixing $p$ exactly when $p - Ap \in t_G(A)$. If $\det A = -1$, such an element is the reflection in a line through $p$. If $\det A = -1$, the following are equivalent.
   - (i) $G$ has an element of order $2$ with orthogonal part $A$.
   - (ii) There is $a \in t_G(A)$ with $Aa = -a$.
   - (iii) There is $p \in \mathbb{R}^2$ with $p - Ap \in t_G(A)$.
7. (**Wallpaper groups whose rotations have zero translation part**) Let $L$ be a lattice and $m$ a positive integer such that $R = \operatorname{Rt}(2\pi/m)$ lies in $\operatorname{O}_L$. For $M \in \operatorname{O}_L$ with $\det M = -1$ and $w \in \mathbb{R}^2$ put
   $$
   \begin{aligned}
   &\operatorname{Wp}(L, m) \\
   &\ = \{(A, l) : A \in \mathrm{Cp}_m,\ l \in L\}, \\
   &\operatorname{Wp}(L, m, M, w) \\
   &\ = \operatorname{Wp}(L, m) \\
   &\quad \cup \{(AM, w + l) : \\
   &\qquad A \in \mathrm{Cp}_m,\ l \in L\}.
   \end{aligned}
   $$
   - (i) $\operatorname{Wp}(L, m)$ is a wallpaper group with lattice $L$ and point group $\mathrm{Cp}_m$.
   - (ii) $\operatorname{Wp}(L, m, M, w)$ is a subgroup of $\operatorname{E}(2)$ exactly when $w - Rw \in L$ and $w + Mw \in L$. In that case it is a wallpaper group with lattice $L$ and point group $\mathrm{Cp}_m \cup \mathrm{Cp}_mM$, and its translation part is $t(A) = L$, $t(AM) = w + L$ for $A \in \mathrm{Cp}_m$. In particular it is always a wallpaper group when $w = 0$.
   - (iii) If $w - w' \in L$, then $\operatorname{Wp}(L, m, M, w) = \operatorname{Wp}(L, m, M, w')$. If $A \in \mathrm{Cp}_m$, then $\operatorname{Wp}(L, m, AM, w) = \operatorname{Wp}(L, m, M, w)$.
   - (iv) If $\operatorname{Wp}(L, m, M, w)$ is a subgroup and $s - Rs \in L$, then its conjugate by $(I, s)$ is $\operatorname{Wp}(L, m, M, w + s - Ms)$.
   - (v) If $\operatorname{Wp}(L, m, M, w)$ is a subgroup, $S$ is invertible and $S(\mathrm{Cp}_m \cup \mathrm{Cp}_mM)S^{-1} \subseteq \operatorname{O}(2)$, then its conjugate by $\psi(x) = Sx$ is $\operatorname{Wp}(SL, m, SMS^{-1}, Sw)$.
8. (**All wallpaper groups**) Let $m = |P \cap \operatorname{SO}(2)|$.
   - (i) There is $s \in \mathbb{R}^2$ such that $(I, s)G(I, s)^{-1} = \operatorname{Wp}(L, m)$ if $P$ has no element of determinant $-1$, and $(I, s)G(I, s)^{-1} = \operatorname{Wp}(L, m, M, w)$ for some $w \in \mathbb{R}^2$ if $M \in P$ and $\det M = -1$. If $m \ge 2$, $G$ has an element with orthogonal part $\operatorname{Rt}(2\pi/m)$, and one may take $s = -p$ for its fixed point $p$.
   - (ii) Let the arithmetic class of $G$ be that of the model $(L_0, P_0)$ in "The Thirteen Arithmetic Classes". If $P_0 = \mathrm{Cp}_m$, then $G$ is affinely conjugate to $\operatorname{Wp}(L_0, m)$. If $P_0 = \mathrm{Cp}_m \cup \mathrm{Cp}_mM_0$, then $G$ is affinely conjugate to $\operatorname{Wp}(L_0, m, M_0, w)$ for some $w \in \mathbb{R}^2$.
:::

## 직관

격자와 점군을 알면 벽지군을 거의 다 안 것입니다. 남은 물음은 이것입니다. 점군의 행렬 $A$로 돌리거나 뒤집은 뒤 얼마나 밀어야 무늬가 포개지는가? 답은 하나로 정해지지 않습니다. 격자만큼 더 밀어도 포개지기 때문입니다. 그래서 답을 "격자만큼의 차이를 무시한 벡터"로 적습니다. 시계가 몇 바퀴 돌았는지를 무시하고 바늘의 자리만 읽는 것과 같습니다. 격자가 한 바퀴이고 $t_G(A)$가 바늘의 자리입니다.

바늘의 자리는 아무렇게나 정할 수 없습니다. $B$를 하고 $A$를 한 결과는 $AB$이므로, $B$에서 민 만큼을 $A$로 돌린 뒤 $A$에서 민 만큼을 더한 것이 $AB$의 값이어야 합니다. (2)의 식이 이것이고, (3)은 이 식만 지키면 언제나 군이 된다고 말합니다. 벽지군을 찾는 일은 이 식의 해를 찾는 일이 됩니다.

해는 여전히 무한히 많지만 대부분은 원점을 어디에 찍었는지의 차이입니다. 원점을 옮기면 $t_G(A)$에 $s - As$가 더해집니다. 회전이 있으면 회전의 중심에 원점을 찍는 것이 가장 편합니다. 그러면 회전의 값이 모두 $0$이 되고, 반사 하나의 벡터 $w$만 남습니다. (7)은 그런 군의 이름이고, (8)은 이름을 붙인 군이 전부라는 말입니다. 이제 물음은 서로 다른 $w$가 얼마나 남는지로 줄어듭니다.

$w$를 더 줄이려고 원점을 한 번 더 옮길 때는 조심할 것이 있습니다. 애써 $0$으로 만든 회전의 값이 다시 살아나지 않아야 합니다. (7)의 (iv)에 있는 조건 $s - Rs \in L$이 바로 그것입니다.

## 증명

:::idea
$(A, a)(B, b) = (AB, a + Ab)$를 격자만큼의 차이를 무시하고 읽으면 (2)이다. (3)은 같은 식을 거꾸로 읽은 것이다. (8)에서는 $\operatorname{Rt}(2\pi/m)$을 갖는 원소의 고정점으로 원점을 옮긴다.
:::

:::hint[(7)의 (ii)]
$w - Rw \in L$이면 모든 $A \in \mathrm{Cp}_m$에서 $w - Aw \in L$이다. $AM$과 $BM$의 곱은 $AB^{-1}$이다.
:::

:::hint[(8)의 (i)]
회전의 값을 $0$으로 만든 다음 $MR = R^{-1}M$의 양변에 (2)의 식을 쓰면 $w$에 대한 조건이 나온다.
:::

:::proof
**1의 증명.** $(A, a) \in G$이고 $a' \in \mathbb{R}^2$이면 $(A, a') \in G$인 것은 정확히 $a' - a \in L$일 때이다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (5)). 곧 $\{a' : (A, a') \in G\} = a + L$이다.

**2의 증명.** $a \in t_G(A)$, $b \in t_G(B)$이면 $(A, a)(B, b) = (AB, a + Ab) \in G$이므로([[euclidean-group|유클리드 군]]의 (1)) $t_G(AB) = (a + Ab) + L = t_G(A) + A\,t_G(B)$이다. $(I, 0) \in G$이므로 $t_G(I) = L$이다. $\det M = -1$이면 $M^2 = I$이므로 $t_G(M) + M\,t_G(M) = t_G(I) = L$이다. $B = A^{-1}$로 두면 $t_G(A^{-1}) = -A^{-1}t_G(A)$이다. 생성 집합의 원소와 그 역원에서 값을 알면, 그것들의 곱에서의 값은 곱의 길이에 대한 귀납법으로 정해진다.

**3의 증명.** $G = \{(A, a) : A \in P,\ a \in t(A)\}$라 하자. $A = B = I$로 두면 $t(I) = t(I) + t(I)$이므로 $t(I) = L$이고 $(I, 0) \in G$이다. $a \in t(A)$, $b \in t(B)$이면 $a + Ab \in t(A) + A\,t(B) = t(AB)$이므로 $G$는 곱에 닫혀 있다. $t(A) + A\,t(A^{-1}) = t(I) = L$이므로 $-A^{-1}a \in t(A^{-1})$이고, $(A, a)^{-1} = (A^{-1}, -A^{-1}a) \in G$이다. 따라서 $G$는 부분군이다. $L_G = t(I) = L$이고 $P_G = P$이므로 $G$는 벽지군이다([[wallpaper-group|벽지군과 산술류]]의 (1)). $t_G = t$인 것은 정의에서 나온다.

**4와 5의 증명.** $\psi(x) = Sx + s$이고 $S$가 가역이라 하자. $(A, a) \in G$이면 $\psi \circ (A, a) \circ \psi^{-1}$은 $x$를
$$
\begin{aligned}
&SAS^{-1}x \\
&\ + Sa + s - SAS^{-1}s
\end{aligned}
$$
로 보낸다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (6)). $SP_GS^{-1} \subseteq \operatorname{O}(2)$이면 $\psi G\psi^{-1}$은 $\operatorname{E}(2)$의 부분군이고, 벽지군이며, 격자는 $SL_G$, 점군은 $SP_GS^{-1}$이다([[wallpaper-group|벽지군과 산술류]]의 (2)). 위의 식에 의해 $SAS^{-1}$에서의 평행이동 성분은 $S\,t_G(A) + (s - SAS^{-1}s)$이다.

$S = I$로 두면 (4)이다. (5)에서 $\psi G\psi^{-1} = G'$이면 $SP_GS^{-1} \subseteq \operatorname{O}(2)$이므로 세 조건이 성립한다. 거꾸로 세 조건이 성립하면 $\psi G\psi^{-1}$과 $G'$은 격자, 점군, 평행이동 성분이 같으므로 (1)에 의해 같다. (5)의 마지막 문장은 $P' \subseteq \operatorname{O}(2)$이므로 $s = 0$인 경우이다.

**6의 증명.** $(A, a)$가 $p$를 고정하는 것은 정확히 $a = p - Ap$일 때이다. 따라서 첫 주장은 (1)이다. $\det A = -1$이고 고정점이 있는 강체 운동은 직선에 대한 반사이고 그 직선은 고정점 전체이다([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (4)). $\det A = -1$일 때 $(A, a)$의 위수가 $2$인 것, $Aa = -a$인 것, $(A, a)$가 직선에 대한 반사인 것은 서로 동치이다(같은 항목의 (6)). 앞의 둘에서 (i)과 (ii)가 동치이고, 셋째 것은 고정점이 있다는 것과 같으므로 (iii)과 동치이다.

**7의 증명.** (i) $P = \mathrm{Cp}_m$과 모든 값이 $L$인 함수 $t$에 (3)을 쓴다. $\mathrm{Cp}_m$은 $R$이 생성하므로 $\operatorname{O}_L$에 포함된다.

(ii) 이 집합을 $G$라 하자. $G$가 부분군이면 $(R, 0)(M, w) = (RM, Rw)$가 $G$에 든다. $\det(RM) = -1$이므로 $Rw \in w + L$이다. $(M, w)^2 = (I, w + Mw)$도 $G$에 들므로 $w + Mw \in L$이다. 거꾸로 두 조건이 성립한다고 하고 $\mu = w + L$로 두자. $R\mu = \mu$이고 $M\mu = -\mu$이다. $\mathrm{Cp}_m$의 원소는 $R$의 거듭제곱이므로 모든 $A \in \mathrm{Cp}_m$에서 $A\mu = \mu$이다. $A$, $B \in \mathrm{Cp}_m$이면 $MB = B^{-1}M$이므로([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (2))
$$
\begin{aligned}
A(BM) &= ABM, \\
(AM)B &= AB^{-1}M, \\
(AM)(BM) &= AB^{-1}
\end{aligned}
$$
이고, 여기서 $P = \mathrm{Cp}_m \cup \mathrm{Cp}_mM$은 곱에 닫힌 유한군 $\operatorname{O}_L$의 부분집합이므로 부분군이다([[subgroup-criteria|부분군 판정법]]의 (4)). $P$ 위의 함수 $t$를 $t(A) = L$, $t(AM) = \mu$로 정한다. $t(AB) = L = t(A) + A\,t(B)$이고, 나머지 세 곱에서
$$
\begin{aligned}
&t(A) + A\,t(BM) \\
&\ = A\mu = \mu, \\
&t(AM) + AM\,t(B) = \mu, \\
&t(AM) + AM\,t(BM) \\
&\ = \mu + AM\mu \\
&\ = \mu - A\mu = L
\end{aligned}
$$
이므로 (3)의 조건이 성립하고 $G$는 (3)의 벽지군이다. $w = 0$이면 두 조건은 언제나 성립한다.

(iii) $w + L = w' + L$이면 두 집합은 같다. $A \in \mathrm{Cp}_m$이면 $\{BAM : B \in \mathrm{Cp}_m\} = \mathrm{Cp}_mM$이므로 둘째 주장이 성립한다.

(iv) (4)에 의해 켤레한 군의 격자와 점군은 그대로이고, 평행이동 성분은 $R$에서 $(s - Rs) + L = L$, $M$에서 $(w + s - Ms) + L$이다. 켤레한 군의 $\mathrm{Cp}_m$에서의 값은 (2)에 의해 모두 $L$이고, $AM$에서의 값은 $A(w + s - Ms) + L$이다. $w' = w + s - Ms$로 두자. $MRM^{-1} = R^{-1}$, 곧 $MR = R^{-1}M$이므로 (2)에 의해
$$
\begin{aligned}
w' + L &= t(M) + M\,t(R) \\
&= t(MR) = t(R^{-1}M) \\
&= R^{-1}w' + L
\end{aligned}
$$
이다($t$는 켤레한 군의 것이다). 이 등식을 (가)라 하자. 양변에 $R$을 곱하면 $Rw' + L = w' + L$이므로 $AM$에서의 값은 $w' + L$이다. (1)에 의해 켤레한 군은 $\operatorname{Wp}(L, m, M, w')$이다.

(v) $SPS^{-1} \subseteq \operatorname{O}(2)$이므로 (4와 5의 증명)에 의해 켤레한 군은 벽지군이고 격자는 $SL$, 점군은 $SPS^{-1}$이며, 평행이동 성분은 $SAS^{-1}$에서 $SL$, $SAMS^{-1}$에서 $Sw + SL$이다($A \in \mathrm{Cp}_m$). 행렬식은 켤레로 바뀌지 않으므로([[determinant-of-product|곱의 행렬식]]의 (3)) $S\mathrm{Cp}_mS^{-1}$은 $\operatorname{SO}(2)$의 원소가 $m$개인 부분군이고 $\mathrm{Cp}_m$과 같다([[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]의 (2)). $SAMS^{-1} = (SAS^{-1})(SMS^{-1})$이므로 주장이 성립한다.

**8의 증명.** (i) $P \cap \operatorname{SO}(2) = \mathrm{Cp}_m$이다([[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]의 (2)). $R = \operatorname{Rt}(2\pi/m)$이라 하자. $m = 1$이면 $t_G(I) = L$이므로 $s = 0$으로 둔다. $m \ge 2$이면 $\operatorname{Rt}(2\pi/m)$이 고정하는 벡터는 $0$뿐이므로 $I - R$은 가역이다([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (3), [[determinant-and-invertibility|행렬식과 가역성]]의 (1), (3)). $(R, a) \in G$를 하나 잡으면 그 고정점은 $p = (I - R)^{-1}a$이다. $s = -p$로 두고 $G' = (I, s)G(I, s)^{-1}$이라 하면 (4)에 의해
$$
\begin{aligned}
t_{G'}(R) &= a - (I - R)p + L \\
&= L
\end{aligned}
$$
이고, $R$이 $\mathrm{Cp}_m$을 생성하므로 (2)에 의해 $\mathrm{Cp}_m$에서 $t_{G'}$의 값은 모두 $L$이다($m = 1$일 때도 그렇다).

$P$에 행렬식이 $-1$인 원소가 없으면 $P = \mathrm{Cp}_m$이고 $G' = \operatorname{Wp}(L, m)$이다. $M \in P$, $\det M = -1$이라 하고 $w \in t_{G'}(M)$을 하나 잡자. $P$의 행렬식 $-1$인 원소 $N$에서 $NM^{-1} \in \mathrm{Cp}_m$이므로 $P = \mathrm{Cp}_m \cup \mathrm{Cp}_mM$이다. $R$에서의 값이 $L$이고 $M$에서의 값이 $w + L$이므로, (가)를 얻은 계산을 $w'$ 대신 $w$로 되풀이하면 $w - Rw \in L$이고 $AM$에서의 값은 모두 $w + L$이다. 따라서 (1)에 의해 $G' = \operatorname{Wp}(L, m, M, w)$이다.

(ii) $SL = L_0$, $SPS^{-1} = P_0$인 $S$가 있으므로 (5)에 의해 $G$는 격자가 $L_0$이고 점군이 $P_0$인 벽지군과 아핀 켤레이다. $P_0 \cap \operatorname{SO}(2) = \mathrm{Cp}_m$이므로 이 군에 (i)을 쓴다. 두 켤레를 이어서 하면 된다([[wallpaper-group|벽지군과 산술류]]의 (2)).
:::

## 예시와 반례

:::example[원점을 옮겨도 사라지지 않는 반 칸]
$K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이라 합시다. $w = (\tfrac{1}{2}, 0)$이면 $w + Kw = (1, 0) \in \mathbb{Z}^2$이므로 (7)의 (ii)에서 $m = 1$로 두면 $G = \operatorname{Wp}(\mathbb{Z}^2, 1, K, w)$는 벽지군입니다. 원점을 $s = (s_1, s_2)$만큼 옮기면 $t_G(K)$에 $s - Ks = (0, 2s_2)$가 더해집니다. 첫째 성분은 바뀌지 않으므로, 어떤 $s$로도 $t_G(K)$를 $\mathbb{Z}^2$으로 만들 수 없습니다. 둘째 성분에 무엇이 있었다면 그것은 없앨 수 있습니다.
:::

:::example[회전의 중심으로 원점 옮기기]
$R = \operatorname{Rt}(\pi/2)$이고 $G$는 $L_G = \mathbb{Z}^2$, $P_G = \mathrm{Cp}_4$, $(R, (\tfrac{1}{3}, 0)) \in G$인 벽지군이라 합시다. $I - R = \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}$의 역행렬은 $\tfrac{1}{2}\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$이므로 고정점은 $p = (\tfrac{1}{6}, \tfrac{1}{6})$입니다. 실제로 $Rp + (\tfrac{1}{3}, 0) = (-\tfrac{1}{6} + \tfrac{1}{3}, \tfrac{1}{6}) = p$입니다. $s = -p$로 켤레하면 $\operatorname{Wp}(\mathbb{Z}^2, 4)$를 얻습니다.
:::

:::counterexample[조건을 만족하지 않는 벡터]
$w = (\tfrac{1}{4}, 0)$이면 $w + Kw = (\tfrac{1}{2}, 0) \notin \mathbb{Z}^2$이므로 $\operatorname{Wp}(\mathbb{Z}^2, 1, K, w)$는 부분군이 아닙니다. $(K, w)$를 두 번 하면 $(\tfrac{1}{2}, 0)$만큼의 평행이동이 되는데 이것이 집합에 없습니다. $(K, w)$와 $\mathbb{Z}^2$만큼의 평행이동을 모두 포함하는 벽지군이 있다면 그 격자는 $\mathbb{Z}^2$보다 큽니다.
:::

## 확인 질문

:::check[$L_G = \mathbb{Z}^2$, $P_G = \{I, -I\}$이고 $t_G(-I) = (\tfrac{1}{2}, \tfrac{1}{2}) + \mathbb{Z}^2$이다. 원점을 어디로 옮기면 $t_G(-I)$가 $\mathbb{Z}^2$이 되는가?]
$s - (-I)s = 2s$이므로 $2s + (\tfrac{1}{2}, \tfrac{1}{2}) \in \mathbb{Z}^2$이면 됩니다. $s = (-\tfrac{1}{4}, -\tfrac{1}{4})$, 곧 새 원점을 $p = (\tfrac{1}{4}, \tfrac{1}{4})$에 두면 됩니다. $p$는 $(-I, (\tfrac{1}{2}, \tfrac{1}{2}))$의 고정점입니다.
:::

:::check[$\operatorname{Wp}(\mathbb{Z}^2, 4, K, (\tfrac{1}{2}, 0))$은 벽지군인가?]
아닙니다. $R = \operatorname{Rt}(\pi/2)$에서 $w - Rw = (\tfrac{1}{2}, 0) - (0, \tfrac{1}{2}) = (\tfrac{1}{2}, -\tfrac{1}{2}) \notin \mathbb{Z}^2$이므로 (7)의 (ii)에 의해 부분군이 아닙니다. $m = 1$일 때는 같은 $w$로 벽지군이 되었습니다. 회전이 많아지면 $w$가 만족할 조건도 늘어납니다.
:::
