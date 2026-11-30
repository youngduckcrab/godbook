---
written_by: Claude
status: reviewed
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 6절 Isometries and unitary operators. Unitary and orthogonal matrices, 연습문제 6.5 (p.150)"
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, III Nilpotence, III.1 Self-Composition 의 연습문제(값공간과 영공간이 서로소가 아닐 수 있다), src/jc/jc3.tex:479–490"
added: 2026-11-30
---

:::exercise[유니터리가 되게 하는 성분 하나]
복소수 $c$에 대하여

$$
Q = 5^{-1} \begin{pmatrix} 3 & 4c \\ 4 & 3i \end{pmatrix}
$$

라 하자. $\mathbb{C}^2$에는 표준내적을 준다.

1. $Q$가 유니터리 행렬이 되는 $c$를 모두 구하라.
2. (1)의 $c$에서 $Q^{-1}$을 구하고, $Q$의 두 행이 정규직교 열임을 확인하라.
3. (1)의 $c$에서 $\det Q$와 $\det(Q^*)$를 구하여 그 곱이 $1$임을 확인하라.
:::

:::solution
유니터리 행렬은 [[unitary-matrix|유니터리 행렬]], 켤레전치는 [[conjugate-transpose|켤레전치]], 표준내적은 [[standard-complex-inner-product|ℂⁿ 의 표준내적]], 정규직교 열은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]의 것이다. 실수는 읽는 약속대로 $\iota$로 옮겨 읽고, 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다.

**(1)** $Q$의 두 열을 $\mathbf{q}_1 = 5^{-1}(3, 4)$, $\mathbf{q}_2 = 5^{-1}(4c, 3i)$라 하자. 유니터리 행렬의 (2)의 (가)와 (라)에 의해 $Q$가 유니터리인 것은 정확히 $\mathbf{q}_1$, $\mathbf{q}_2$가 정규직교 열일 때, 곧 $\langle \mathbf{q}_1, \mathbf{q}_1 \rangle = \langle \mathbf{q}_2, \mathbf{q}_2 \rangle = 1$이고 $\langle \mathbf{q}_1, \mathbf{q}_2 \rangle = \langle \mathbf{q}_2, \mathbf{q}_1 \rangle = 0$일 때이다. 표준내적의 정의와 절댓값의 (2)의 $z\overline{z} = |z|^2$에 의해

$$
\begin{aligned}
\langle \mathbf{q}_1, \mathbf{q}_1 \rangle &= 25^{-1}(9 + 16) = 1, \\
\langle \mathbf{q}_2, \mathbf{q}_2 \rangle &= 25^{-1}(16|c|^2 + 9), \\
\langle \mathbf{q}_2, \mathbf{q}_1 \rangle &= 25^{-1}(4c \cdot 3 + 3i \cdot 4) \\
&= 25^{-1} \cdot 12(c + i)
\end{aligned}
$$

이다($3i \cdot \overline{3i} = 9$). 복소 내적의 조건 (i)에 의해 $\langle \mathbf{q}_1, \mathbf{q}_2 \rangle$는 $\langle \mathbf{q}_2, \mathbf{q}_1 \rangle$의 켤레이므로 둘이 함께 $0$이다. 따라서 $Q$가 유니터리인 것은 정확히 $16|c|^2 + 9 = 25$이고 $c + i = 0$일 때이다. 둘째 조건에서 $c = -i$이고, 이때 절댓값의 (2)의 $|-z| = |z|$와 (5)의 $|i| = 1$에 의해 $|c| = 1$이어서 첫째 조건 $|c|^2 = 1$도 성립한다. 답은 $c = -i$ 하나이다.

**(2)** $c = -i$이면 $Q = 5^{-1} \begin{pmatrix} 3 & -4i \\ 4 & 3i \end{pmatrix}$이다. 유니터리 행렬의 (2)의 (다)에 의해 $Q^{-1} = Q^*$이고, 켤레전치의 (1)에 의해

$$
Q^{-1} = Q^* = 5^{-1} \begin{pmatrix} 3 & 4 \\ 4i & -3i \end{pmatrix}
$$

이다($\overline{-4i} = 4i$, $\overline{3i} = -3i$). 두 행 $r_1 = 5^{-1}(3, -4i)$, $r_2 = 5^{-1}(4, 3i)$는

$$
\begin{aligned}
\langle r_1, r_1 \rangle &= 25^{-1}(9 + 16) = 1, \\
\langle r_2, r_2 \rangle &= 25^{-1}(16 + 9) = 1, \\
\langle r_1, r_2 \rangle &= 25^{-1}\bigl(3 \cdot 4 + (-4i)\overline{3i}\bigr) \\
&= 25^{-1}(12 - 12) = 0
\end{aligned}
$$

이므로 정규직교 열이다($(-4i)(-3i) = 12 i^2 = -12$). 이것은 유니터리 행렬의 (2)의 (바)와 맞는다.

**(3)** [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해

$$
\begin{aligned}
\det Q &= \tfrac{3}{5} \cdot \tfrac{3i}{5} - \tfrac{4}{5} \cdot \tfrac{-4i}{5} \\
&= 25^{-1}(9i + 16i) = i, \\
\det(Q^*) &= \tfrac{3}{5} \cdot \tfrac{-3i}{5} - \tfrac{4i}{5} \cdot \tfrac{4}{5} \\
&= 25^{-1}(-9i - 16i) = -i
\end{aligned}
$$

이고, 곱은 $i(-i) = 1$이다. 이것은 유니터리 행렬의 (6)과 맞는다.
:::

:::exercise[유니터리 사상의 서로 다른 고윳값의 고유벡터]
$V$가 복소 내적공간이고 $T : V \to V$가 유니터리 사상이라 하자. $V$는 유한차원이 아니어도 된다.

1. $v$가 $\lambda$에 속하는 $T$의 고유벡터, $w$가 $\mu$에 속하는 $T$의 고유벡터이고 $\lambda \ne \mu$이면 $v \perp w$임을 보여라.
2. 표준내적을 준 $\mathbb{C}^2$에서 $A = \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix}$의 고윳값의 절댓값이 모두 $1$이지만, 서로 다른 고윳값에 속하는 두 고유벡터 가운데 직교하지 않는 것이 있음을 보여라. $A$는 유니터리 행렬인가?
:::

:::solution
유니터리 사상은 [[unitary-map|유니터리 사상]], 고윳값과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. 복소수끼리의 계산은 [[complex-field]]의 (1)의 체의 법칙으로 한다.

**(1)** $w$가 $\mu$에 속하는 고유벡터이므로 $\mu$는 $T$의 고윳값이고, 유니터리 사상의 (10)에 의해 $|\mu| = 1$이다. 절댓값의 (2)에 의해 $\mu \overline{\mu} = |\mu|^2 = 1$이다. 유니터리 사상의 정의와 [[complex-inner-product-space|복소 내적공간]]의 조건 (ii)와 (1)에 의해

$$
\begin{aligned}
\langle v, w \rangle &= \langle Tv, Tw \rangle = \langle \lambda v, \mu w \rangle \\
&= \lambda \overline{\mu} \langle v, w \rangle
\end{aligned}
$$

이다. $\langle v, w \rangle \ne 0$이라 가정하면 양쪽에 $\langle v, w \rangle^{-1}$을 곱하여 $\lambda \overline{\mu} = 1$이고, 양쪽에 $\mu$를 곱하면 $\lambda = \lambda(\overline{\mu}\mu) = \mu$이어서 $\lambda \ne \mu$와 어긋난다. 따라서 $\langle v, w \rangle = 0$, 곧 $v \perp w$이다.

**(2)** $A$는 위삼각행렬이므로 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 (4)에 의해 고윳값은 정확히 $1$과 $-1$이고, 절댓값의 (2), (5)에 의해 둘 다 절댓값이 $1$이다. $Ae_1 = e_1$이고 $A(1, -2) = (1 - 2,\ 2) = -(1, -2)$이므로 $e_1$과 $(1, -2)$는 각각 $1$, $-1$에 속하는 고유벡터이다. 그런데 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (2)에 의해 $\langle (1, -2), e_1 \rangle = 1 \ne 0$이다.

$A$는 유니터리 행렬이 아니다. 유니터리였다면 [[unitary-matrix|유니터리 행렬]]의 (2)의 (사)에 의해 $T_A$가 유니터리 사상이고, (1)에 의해 두 고유벡터가 직교해야 한다. 열로 보아도 둘째 열 $(1, -1)$과 자기 자신의 내적이 $2$여서 정규직교 열이 아니다(유니터리 행렬의 (2)의 (라)).
:::

:::exercise[위삼각인 유니터리 행렬]
$n$이 자연수이고 $Q \in M_{n \times n}(\mathbb{C})$가 위삼각행렬이면서 유니터리 행렬이라 하자.

1. 모든 $j \in \{1, \dots, n\}$에서 $Q$의 $j$번째 행이 $q_{j,j} e_j$이고 $|q_{j,j}| = 1$임을 보여라. 따라서 $Q$는 대각성분의 절댓값이 모두 $1$인 대각행렬이다.
2. 아래삼각행렬이면서 유니터리 행렬인 $n \times n$ 행렬도 대각행렬임을 보여라.
:::

:::solution
유니터리 행렬은 [[unitary-matrix|유니터리 행렬]], 위삼각행렬과 대각행렬은 [[matrix-over-a-ring|환 위의 행렬]], 켤레전치는 [[conjugate-transpose|켤레전치]], 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이고, $\mathbb{C}^n$에는 표준내적을 준다. 유니터리 행렬의 (2)의 (라), (바)에 의해 $Q$의 열들과 행들은 모두 정규직교 열이고, 특히 열과 행은 모두 단위벡터이다. 노름의 (8)과 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $z \in \mathbb{C}^n$의 노름의 제곱은 $\lVert z \rVert^2 = \sum_{k=1}^{n} |z_k|^2$(환 $\mathbb{R}$에서의 합)이다.

**(1)** $j$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $j \in \{1, \dots, n\}$이고 $i < j$인 모든 $i$에서 $Q$의 $i$번째 행이 $q_{i,i} e_i$라고 하자($j = 1$이면 이 가정은 아무것도 말하지 않는다).

먼저 $Q$의 $j$번째 열을 본다. $i < j$이면 $i$번째 행이 $q_{i,i} e_i$이고 $j \ne i$이므로 $q_{i,j} = 0$이다. $i > j$이면 위삼각행렬의 정의에 의해 $q_{i,j} = 0$이다. 따라서 $j$번째 열은 $q_{j,j} e_j$이고, 이것이 단위벡터이므로 $1 = \lVert q_{j,j} e_j \rVert^2 = |q_{j,j}|^2$이며, 절댓값의 (1)과 [[order-properties-of-reals|실수의 순서의 성질]]의 (7)의 (iv)에 의해 $|q_{j,j}| = 1$이다.

다음으로 $j$번째 행 $r_j$를 본다. $k < j$이면 위삼각행렬의 정의에 의해 $q_{j,k} = 0$이다. $r_j$가 단위벡터이므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (4)로 합을 쪼개면

$$
\begin{aligned}
1 &= \sum_{k=1}^{n} |q_{j,k}|^2 \\
&= 0 + |q_{j,j}|^2 + \sum_{k=j+1}^{n} |q_{j,k}|^2
\end{aligned}
$$

이다(첫째 조각은 모든 항이 $0$이므로 유한 합의 (3)과 (6)의 (iv)에 의해 $0$이다). $|q_{j,j}|^2 = 1$이므로 $\sum_{k=j+1}^{n} |q_{j,k}|^2 = 0$이다. 이 합은 유한 합의 정의와 (10)에 의해 길이 $n - j$인 실수의 열의 합이고, 그 항은 절댓값의 (1)과 실수의 순서의 성질의 (5)의 (iii)에 의해 모두 $0$ 이상이다. 모든 항이 $0$인 같은 길이의 열(합은 $0$)과 이 열에 [[geometric-at-most-algebraic|기하적 중복도는 대수적 중복도 이하]]의 (1)의 둘째 문장(항마다 이하이고 합이 같으면 항마다 같다)을 쓰면 모든 $k > j$에서 $|q_{j,k}|^2 = 0$이고, 절댓값의 (1)에 의해 $q_{j,k} = 0$이다. 따라서 $r_j = q_{j,j} e_j$이다. 강한 귀납법에 의해 모든 $j$에서 그렇다.

$j \ne k$이면 $q_{j,k}$는 $q_{j,j} e_j$의 $k$번째 값 $0$이므로 $Q$는 대각행렬이다.

**(2)** $P$가 아래삼각행렬이면서 유니터리 행렬이라 하자. 켤레전치의 (1)에 의해 $(P^*)_{k,j} = \overline{p_{j,k}}$이고, $k > j$이면 $j < k$이어서 아래삼각행렬의 정의에 의해 $p_{j,k} = 0$이므로 $(P^*)_{k,j} = \overline{0} = 0$이다. 따라서 $P^*$는 위삼각행렬이고, 유니터리 행렬의 (4)에 의해 유니터리 행렬이다. (1)에 의해 $P^*$는 대각행렬이고, 켤레전치의 (1)의 대각행렬에 관한 문장과 (2)의 $(P^*)^* = P$에 의해 $P$도 대각행렬이다.
:::

:::exercise[정규사상을 두 번 합성한 사상의 핵]
$V$가 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이고 $T \in L(V, V)$가 정규라 하자.

1. $\operatorname{Ker}(T \circ T) = \operatorname{Ker} T$임을 보여라. 특히 $T \circ T$가 영사상이면 $T$도 영사상이다.
2. $\operatorname{Ker} T \cap \operatorname{Ran} T = \{0_V\}$임을 보여라.
3. $\operatorname{Ran} T = \operatorname{Ran} T^*$임을 보여라.
4. 표준내적을 준 $\mathbb{C}^2$에서 $N = \begin{pmatrix} 1 & -1 \\ 1 & -1 \end{pmatrix}$이면 $NN = O$이고 $\operatorname{Ker} T_N = \operatorname{Ran} T_N$임을 보이고, 이것으로 $N$이 정규가 아님을 보여라.
:::

:::solution
정규사상과 정규행렬은 [[normal-map|정규사상과 정규행렬]], 수반사상은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 핵과 상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 직교 여공간은 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]]의 것이다.

**(1)** $Tx = 0_V$이면 선형사상의 (1)에 의해 $T(Tx) = T0_V = 0_V$이다. 거꾸로 $T(Tx) = 0_V$라 하자. 그러면 $Tx \in \operatorname{Ker} T$이고, 정규사상의 (4)에 의해 $\operatorname{Ker} T = \operatorname{Ker} T^*$이므로 $T^*(Tx) = 0_V$이다. 수반사상의 (2)와 [[complex-inner-product-space|복소 내적공간]]의 (2)에 의해

$$
\begin{aligned}
\langle Tx, Tx \rangle &= \langle T^*(Tx), x \rangle \\
&= \langle 0_V, x \rangle = 0
\end{aligned}
$$

이고, 복소 내적공간의 (4)에 의해 $Tx = 0_V$이다. 따라서 두 핵은 같다. $T \circ T$가 영사상이면 $\operatorname{Ker}(T \circ T) = V$이므로 $\operatorname{Ker} T = V$, 곧 $T$는 영사상이다.

**(2)** $y \in \operatorname{Ker} T \cap \operatorname{Ran} T$이면 $y = Tx$인 $x$가 있고 $T(Tx) = Ty = 0_V$이다. (1)에 의해 $x \in \operatorname{Ker} T$이므로 $y = Tx = 0_V$이다. 거꾸로 $0_V$는 선형사상의 (2)에 의해 두 부분공간에 속한다.

**(3)** [[kernel-and-range-of-complex-adjoint|복소 수반사상의 핵과 상]]의 (3)과 (4)에 의해 $\operatorname{Ran} T = (\operatorname{Ker} T^*)^\perp$이고 $\operatorname{Ran} T^* = (\operatorname{Ker} T)^\perp$이다. 정규사상의 (4)에 의해 $\operatorname{Ker} T = \operatorname{Ker} T^*$이므로 두 직교 여공간은 같은 집합의 직교 여공간이고, 따라서 $\operatorname{Ran} T = \operatorname{Ran} T^*$이다.

**(4)** 곱의 정의([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]])로

$$
NN = \begin{pmatrix} 1 - 1 & -1 + 1 \\ 1 - 1 & -1 + 1 \end{pmatrix} = O
$$

이다. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (ii)에 의해 $\operatorname{Ker} T_N = \{x : x_1 - x_2 = 0\}$, 곧 $(1, 1)$의 복소수배 전체이고, $\operatorname{Ran} T_N$은 두 열 $(1, 1)$, $(-1, -1)$이 생성하는 부분공간, 곧 $(1, 1)$의 복소수배 전체이다. 따라서 $\operatorname{Ker} T_N = \operatorname{Ran} T_N$이고, 이 부분공간은 $(1, 1) \ne 0$을 품으므로 $\operatorname{Ker} T_N \cap \operatorname{Ran} T_N \ne \{0\}$이다. $T_N$이 정규였다면 (2)와 어긋나므로 $T_N$은 정규가 아니고, 정규사상의 (6)에 의해 $N$은 정규행렬이 아니다. (1)로 보아도 행렬과 선형사상의 (5)에 의해 $T_N \circ T_N = T_{NN}$은 영사상이지만 $T_N$은 영사상이 아니다. 직접 계산하면 $N^* N = \begin{pmatrix} 2 & -2 \\ -2 & 2 \end{pmatrix}$, $NN^* = \begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}$이다.
:::

:::exercise[유니터리 사상의 불변 부분공간의 직교 여공간]
$V$가 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이고 $T \in L(V, V)$가 유니터리 사상이며, $E$가 $V$의 $T$-불변 부분공간이라 하자.

1. $T|_E : E \to E$가 동형사상임을 보여라.
2. $E$가 $T^*$-불변임을 보여라.
3. $E^\perp$가 $T$-불변이고, $T|_{E^\perp}$가 유니터리 사상임을 보여라.
4. 표준내적을 준 $\mathbb{C}^2$에서 $A = \begin{pmatrix} -1 & 1 \\ 0 & i \end{pmatrix}$, $E = \operatorname{span}_{\mathbb{C}}(e_1)$이면 $E$는 $T_A$-불변이지만 $E^\perp$는 $T_A$-불변이 아님을 보여라. $A$의 고윳값의 절댓값은 모두 $1$인데, (3)의 어느 가정이 깨져 있는가?
:::

:::solution
유니터리 사상은 [[unitary-map|유니터리 사상]], 불변 부분공간과 제한한 사상은 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]], 수반사상은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 직교 여공간은 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]]의 것이다.

**(1)** 불변 부분공간의 (3)의 (i)에 의해 $T|_E \in L(E, E)$이다. 유니터리 사상의 (2)에 의해 $T$는 단사이므로 $T|_E$도 단사이다($T|_E v = T|_E v'$이면 $Tv = Tv'$). [[basis-extension-over-a-field|체 위의 기저로 늘리기와 줄이기]]의 (5)에 의해 $E$는 유한차원이므로, [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)을 $E$에서 $E$로의 사상에 쓰면 $T|_E$는 동형사상이다.

**(2)** $e \in E$라 하자. (1)에 의해 $T|_E$는 전사이므로 $Te' = e$인 $e' \in E$가 있다. 유니터리 사상의 (5)에 의해 $T^* \circ T = i_V$이므로 $T^* e = T^*(Te') = e' \in E$이다. 따라서 $E$는 $T^*$-불변이다.

**(3)** [[invariant-subspace-and-complex-adjoint|불변 부분공간과 수반사상]]의 (1)의 마지막 문장에 의해, $E$가 $T^*$-불변이므로 $E^\perp$는 $T$-불변이다. $E^\perp$를 [[complex-inner-product-space|복소 내적공간]]의 (5)의 내적으로 복소 내적공간으로 보면, 모든 $x, y \in E^\perp$에서 $\langle T|_{E^\perp} x, T|_{E^\perp} y \rangle = \langle Tx, Ty \rangle = \langle x, y \rangle$이고 $T|_{E^\perp}$는 불변 부분공간의 (3)의 (i)에 의해 $\mathbb{C}$-선형이므로, 유니터리 사상의 정의에 의해 유니터리 사상이다.

**(4)** $Ae_1 = -e_1$이므로 불변 부분공간의 (1)의 (vi)에 의해 $E$는 $T_A$-불변이다. [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (2)와 직교 여공간의 (1)의 마지막 문장에 의해 $E^\perp$는 첫째 값이 $0$인 벡터 전체, 곧 $\operatorname{span}_{\mathbb{C}}(e_2)$이다. $Ae_2 = (1, i)$는 첫째 값이 $1$이어서 $E^\perp$에 들지 않으므로 $E^\perp$는 $T_A$-불변이 아니다.

$A$는 위삼각행렬이므로 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 (4)에 의해 고윳값은 $-1$과 $i$이고, [[modulus-of-complex-number|복소수의 절댓값]]의 (2), (5)에 의해 둘 다 절댓값이 $1$이다. 깨진 가정은 "$T$가 유니터리 사상"이다. $A$의 둘째 열 $(1, i)$와 자기 자신의 내적이 $2$여서 [[unitary-matrix|유니터리 행렬]]의 (2)의 (라)에 의해 $A$는 유니터리 행렬이 아니고, 그 (2)의 (사)에 의해 $T_A$는 유니터리 사상이 아니다.
:::

:::exercise[행과 열의 노름이 같은데 정규가 아닌 행렬]
표준내적을 준 $\mathbb{C}^2$에서 $A = \begin{pmatrix} 1 & 1 \\ i & 0 \end{pmatrix}$이라 하자.

1. $k = 1, 2$에서 $\lVert Ae_k \rVert = \lVert A^* e_k \rVert$임을 보여라.
2. $A^* A$와 $AA^*$를 계산하여 $A$가 정규가 아님을 보여라.
3. $\lVert Ax \rVert \ne \lVert A^* x \rVert$인 $x \in \mathbb{C}^2$를 하나 들어라.
4. 정규행렬의 노름 판정 "모든 $x$에서 $\lVert Ax \rVert = \lVert A^* x \rVert$"에서 $x$를 정규직교 기저의 벡터로만 줄이면 판정이 되지 않는다는 것을 (1)–(3)으로 설명하라.
:::

:::solution
켤레전치는 [[conjugate-transpose|켤레전치]], 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 정규사상과 정규행렬은 [[normal-map|정규사상과 정규행렬]]의 것이다. 노름은 노름의 (2)에 의해 자기 자신과의 내적으로 비교한다.

**(1)** 켤레전치의 (1)에 의해 $A^* = \begin{pmatrix} 1 & -i \\ 1 & 0 \end{pmatrix}$이다. $Ae_1 = (1, i)$, $A^* e_1 = (1, 1)$이고, [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (1)에 의해 두 벡터와 자기 자신의 내적은 모두 $2$이다. $Ae_2 = (1, 0)$, $A^* e_2 = (-i, 0)$이고 자기 자신과의 내적은 모두 $1$이다. 노름의 (2)에 의해 $k = 1, 2$에서 $\lVert Ae_k \rVert = \lVert A^* e_k \rVert$이다.

**(2)** 곱의 정의로

$$
\begin{aligned}
A^* A &= \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \\
AA^* &= \begin{pmatrix} 2 & -i \\ i & 1 \end{pmatrix}
\end{aligned}
$$

이다(예컨대 $(A^* A)_{1,1} = 1 \cdot 1 + (-i) \cdot i = 2$, $(AA^*)_{1,2} = 1 \cdot (-i) + 1 \cdot 0 = -i$). $(1, 2)$ 성분이 $1 \ne -i$이므로 $A^* A \ne AA^*$이고, $A$는 정규가 아니다.

**(3)** $x = (1, 1)$이면 $Ax = (2, i)$, $A^* x = (1 - i, 1)$이고, 자기 자신과의 내적은 각각 $4 + 1 = 5$와 $(1 - i)(1 + i) + 1 = 3$이다. 노름의 (2)에 의해 $\lVert Ax \rVert \ne \lVert A^* x \rVert$이다.

**(4)** [[orthonormal-basis-of-complex-inner-product-space|정규직교 기저]]의 (4)에 의해 $e_1$, $e_2$는 정규직교 기저이고, (1)에 의해 이 두 벡터에서는 $\lVert Ax \rVert = \lVert A^* x \rVert$이다. 그러나 (2)에 의해 $A$는 정규가 아니다. 정규사상의 (6)과 (2), 그리고 [[complex-adjoint-map|수반사상]]의 (4)의 $(T_A)^* = T_{A^*}$에 의해 $A$가 정규인 것은 정확히 모든 $x$에서 $\lVert Ax \rVert = \lVert A^* x \rVert$일 때이므로 (3)의 $x$처럼 등식이 깨지는 $x$가 있다. 따라서 정규직교 기저의 벡터에서만 확인한 등식은 정규이기 위한 충분조건이 아니다.
:::
