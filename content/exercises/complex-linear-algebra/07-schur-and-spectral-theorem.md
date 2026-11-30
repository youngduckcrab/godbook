---
written_by: Claude
status: reviewed
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "4장 2절 Diagonalization, 연습문제 2.8 (p.115)"
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 2절 Spectral theorem for self-adjoint and normal operators, 연습문제 2.4–2.6 (p.169–170)"
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 5절 Adjoint of a linear transformation. Fundamental subspaces revisited, 연습문제 5.6 (p.146)"
added: 2026-11-30
---

:::exercise[고윳값이 i 하나뿐인 2 × 2 행렬의 슈어 삼각화]
표준내적을 준 $\mathbb{C}^2$에서

$$
A = \begin{pmatrix} 1 + i & 1 \\ -1 & -1 + i \end{pmatrix}
$$

라 하자.

1. $\det(A - XI_2) = (i - X)^2$임을 보이고, $A$의 고윳값과 그 대수적 중복도를 구하라.
2. $i$에 대한 $A$의 고유공간을 구하라.
3. $\mathbf{q}_1 = (\sqrt{2})^{-1}(1, -1)$, $\mathbf{q}_2 = (\sqrt{2})^{-1}(1, 1)$을 열로 하는 $Q$에 대하여 $Q$가 유니터리 행렬이고 $U = Q^* A Q$가 위삼각행렬임을 보이고, $U$를 구하라.
4. $A$가 정규가 아님을 보이고, $U$의 대각성분으로 $\det A$를 구하여 직접 계산한 값과 견주어라.
:::

:::solution
특성다항식과 대수적 중복도는 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]], 고윳값과 고유공간은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 슈어 삼각화는 [[complex-schur-triangularization|슈어 삼각화]], 유니터리 행렬은 [[unitary-matrix|유니터리 행렬]]의 것이다. 실수는 읽는 약속대로 $\iota$로 옮겨 읽고, 복소수끼리의 계산은 [[complex-field]]의 (1)의 체의 법칙과 (5)의 $ii = -1$로 한다.

**(1)** [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해, $\mathbb{C}[X]$에서 $Y = i - X$로 쓰면

$$
\begin{aligned}
&\det(A - XI_2) \\
&\quad = (Y + 1)(Y - 1) - 1 \cdot (-1) \\
&\quad = Y^2 - 1 + 1 = (i - X)^2
\end{aligned}
$$

이다. 이것은 $(-1)^2(X - i)(X - i)$이므로 특성다항식의 (7)의 (iii)을 $c_1 = c_2 = i$에 쓰면 $i$의 대수적 중복도는 $2$이고, $i$가 아닌 복소수의 대수적 중복도는 $0$이다. 특성다항식의 (7)의 (ii)에 의해 $A$의 고윳값은 $i$ 하나뿐이다.

**(2)** $A - iI_2 = \begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix}$이므로 고윳값의 (2)에 의해 고유공간은 $z_1 + z_2 = 0$인 $z$ 전체, 곧 $(1, -1)$의 복소수배 전체이다.

**(3)** [[standard-complex-inner-product|ℂⁿ 의 표준내적]]으로 $\langle \mathbf{q}_1, \mathbf{q}_1 \rangle = \langle \mathbf{q}_2, \mathbf{q}_2 \rangle = 2^{-1}(1 + 1) = 1$이고 $\langle \mathbf{q}_1, \mathbf{q}_2 \rangle = 2^{-1}(1 - 1) = 0$이므로 $\mathbf{q}_1$, $\mathbf{q}_2$는 정규직교 열이고, 유니터리 행렬의 (2)의 (라)에 의해 $Q$는 유니터리 행렬이다. [[conjugate-transpose|켤레전치]]의 (5)의 (i)을 $P = Q$와 $AQ$에 쓰면, [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (1)에 의해 $AQ$의 $k$번째 열은 $A\mathbf{q}_k$이므로 $U$의 $(j, k)$ 성분은 $\langle A\mathbf{q}_k, \mathbf{q}_j \rangle$이다. (2)에 의해 $A\mathbf{q}_1 = i\mathbf{q}_1$이고, $A\mathbf{q}_2 = (\sqrt{2})^{-1}(2 + i,\ -2 + i)$이다. 따라서

$$
\begin{aligned}
u_{1,1} &= \langle i\mathbf{q}_1, \mathbf{q}_1 \rangle = i, \\
u_{2,1} &= \langle i\mathbf{q}_1, \mathbf{q}_2 \rangle = 0, \\
u_{1,2} &= 2^{-1}\bigl((2 + i) - (-2 + i)\bigr) = 2, \\
u_{2,2} &= 2^{-1}\bigl((2 + i) + (-2 + i)\bigr) = i
\end{aligned}
$$

이고

$$
U = \begin{pmatrix} i & 2 \\ 0 & i \end{pmatrix}
$$

는 위삼각행렬이다. 슈어 삼각화의 (2)의 둘째 문장에 의해서도($A\mathbf{q}_1 \in \operatorname{span}_{\mathbb{C}}(\mathbf{q}_1)$이고 $A\mathbf{q}_2 \in \mathbb{C}^2 = \operatorname{span}_{\mathbb{C}}(\mathbf{q}_1, \mathbf{q}_2)$) $U$는 위삼각행렬이고 $A = QUQ^*$이다.

**(4)** $U$는 $(1, 2)$ 성분이 $2 \ne 0$이어서 대각행렬이 아니므로, [[complex-spectral-theorem|복소 스펙트럼 정리]]의 (4)의 마지막 문장에 의해 $A$는 정규가 아니다. 슈어 삼각화의 (3)에 의해 $\det A = u_{1,1} u_{2,2} = i \cdot i = -1$이다. 직접 계산하면 행렬식의 (3)에 의해 $\det A = (1 + i)(-1 + i) - 1 \cdot (-1) = (i^2 - 1) + 1 = -1$로 같다.
:::

:::exercise[고윳값의 절댓값으로 누르는 정규사상의 노름]
$V$가 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이고 $T \in L(V, V)$가 정규라 하자. $c$가 실수이고, $T$의 모든 고윳값 $\lambda$에서 $|\lambda| \le c$라 하자.

1. 모든 $x \in V$에서 $\lVert Tx \rVert \le c \lVert x \rVert$임을 보여라.
2. 표준내적을 준 $\mathbb{C}^2$에서 $B = \begin{pmatrix} 1 & 3 \\ 0 & -1 \end{pmatrix}$의 고윳값의 절댓값이 모두 $1$ 이하이지만 $\lVert Be_2 \rVert > \lVert e_2 \rVert$임을 보여라. (1)의 어느 가정이 깨져 있는가?
:::

:::solution
정규사상은 [[normal-map|정규사상과 정규행렬]], 복소 스펙트럼 정리는 [[complex-spectral-theorem|복소 스펙트럼 정리]], 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로 쓴다.

**(1)** $V = \{0_V\}$이면 $x = 0_V$뿐이고 노름의 (1)에 의해 두 쪽이 모두 $0$이다. $V \ne \{0_V\}$라 하자. 복소 스펙트럼 정리의 (1)에 의해 모든 항이 $T$의 고유벡터인 $V$의 [[orthonormal-basis-of-complex-inner-product-space|정규직교 기저]] $b_1, \dots, b_n$($n \ge 1$)이 있고, $b_k$가 $\lambda_k$에 속한다고 하자. 가정에 의해 모든 $k$에서 $|\lambda_k| \le c$이고, 절댓값의 (1)에 의해 $0 \le |\lambda_1|$이므로 순서의 성질의 (1)의 (v)에 의해 $0 \le c$이다.

$x \in V$이고 $\alpha_k = \langle x, b_k \rangle$라 하면 정규직교 기저의 (2)에 의해 $x = \sum_{k=1}^{n} \alpha_k b_k$이고, [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $Tx = \sum_{k=1}^{n} (\alpha_k \lambda_k) b_k$이다. [[orthogonality-in-complex-inner-product-space|직교하는 열]]의 (9)와 절댓값의 (3)에 의해

$$
\begin{aligned}
\lVert Tx \rVert^2 &= \sum_{k=1}^{n} |\alpha_k|^2 |\lambda_k|^2, \\
\lVert x \rVert^2 &= \sum_{k=1}^{n} |\alpha_k|^2
\end{aligned}
$$

이다. 모든 $k$에서 $0 \le |\lambda_k| \le c$이므로 순서의 성질의 (7)의 (ii)에 의해 $|\lambda_k|^2 \le c^2$이고, $0 \le |\alpha_k|^2$이므로 순서의 성질의 (4)의 (iii)에 의해 $|\alpha_k|^2 |\lambda_k|^2 \le |\alpha_k|^2 c^2$이다. [[geometric-at-most-algebraic|기하적 중복도는 대수적 중복도 이하]]의 (1)(항마다 비교한 합)과 [[finite-sums-in-a-ring|환의 유한 합]]의 (1), (9), (10)에 의해

$$
\lVert Tx \rVert^2 \le \Bigl(\sum_{k=1}^{n} |\alpha_k|^2\Bigr) c^2 = (c \lVert x \rVert)^2
$$

이다. $0 \le \lVert Tx \rVert$이고 순서의 성질의 (4)의 (iv)에 의해 $0 \le c \lVert x \rVert$이므로, 순서의 성질의 (7)의 (iii)에 의해 $\lVert Tx \rVert \le c \lVert x \rVert$이다.

**(2)** $B$는 위삼각행렬이므로 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 (4)에 의해 고윳값은 $1$과 $-1$이고, 절댓값의 (2), (5)에 의해 둘 다 절댓값이 $1$이다. 그러나 $Be_2 = (3, -1)$이고 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (1)에 의해 $\langle Be_2, Be_2 \rangle = 9 + 1 = 10 > 1 = \langle e_2, e_2 \rangle$이므로 노름의 (2)에 의해 $\lVert Be_2 \rVert > \lVert e_2 \rVert = 1 \cdot \lVert e_2 \rVert$이다. 깨진 가정은 "$T$가 정규"이다. $B$는 대각행렬이 아닌 위삼각행렬이므로 복소 스펙트럼 정리의 (3)에 의해 정규가 아니고, 정규사상의 (6)에 의해 $T_B$도 정규가 아니다.
:::

:::exercise[고윳값이 0 이상인 자기수반사상과 그 제곱근]
$V$가 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이고 $T \in L(V, V)$가 자기수반이며, $T$의 모든 고윳값이 $0$ 이상인 실수를 옮긴 것이라 하자.

1. 모든 $x \in V$에서 $\langle Tx, x \rangle$가 $0$ 이상인 실수를 옮긴 것임을 보여라.
2. $S \circ S = T$이고 고윳값이 모두 $0$ 이상인 실수를 옮긴 것인 자기수반사상 $S \in L(V, V)$가 있음을 보여라.
3. $A = \begin{pmatrix} 5 & 2i \\ -2i & 8 \end{pmatrix}$이면 $(2, i)$와 $(i, 2)$가 각각 $4$와 $9$에 속하는 $A$의 고유벡터임을 보이고, $S_A = 5^{-1}\begin{pmatrix} 11 & 2i \\ -2i & 14 \end{pmatrix}$가 에르미트 행렬이며 $S_A S_A = A$이고 같은 두 벡터가 $S_A$의 고유벡터임을 보여라.
:::

:::solution
자기수반사상과 에르미트 행렬은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 그 스펙트럼 정리는 [[spectral-theorem-for-hermitian-and-unitary|자기수반사상과 유니터리 사상의 스펙트럼 정리]], 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], 기저에 관한 행렬은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. 실수는 읽는 약속대로 $\iota$로 옮겨 읽는다.

$V = \{0_V\}$이면 (1)은 $\langle 0_V, 0_V \rangle = 0$이고, (2)는 영사상 $S$가 자기수반이고(자기수반사상의 (6)) [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (1)의 (iv)에 의해 고윳값이 없으므로 성립한다. 아래에서 $V \ne \{0_V\}$라 하자. 스펙트럼 정리의 (1)의 (가)에서 (나)로 가면 모든 항이 $T$의 고유벡터인 정규직교 기저 $\mathcal{B} = b_1, \dots, b_n$($n \ge 1$)이 있다. $b_k$가 $\lambda_k$에 속한다고 하면 $\lambda_k$는 $T$의 고윳값이므로 가정에 의해 $\lambda_k = r_k$인 $0$ 이상인 실수 $r_k$가 있다.

**(1)** $x \in V$이고 $\alpha_k = \langle x, b_k \rangle$라 하자. 정규직교 기저의 (2)에 의해 $x = \sum_{k=1}^{n} \alpha_k b_k$이고, [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $Tx = \sum_{k=1}^{n} (r_k \alpha_k) b_k$이므로 $Tx$의 좌표는 $r_1\alpha_1, \dots, r_n\alpha_n$이다. 정규직교 기저의 (3)과 [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해

$$
\langle Tx, x \rangle = \sum_{k=1}^{n} r_k \alpha_k \overline{\alpha_k} = \sum_{k=1}^{n} r_k |\alpha_k|^2
$$

이다(오른쪽의 항은 실수 $r_k |\alpha_k|^2$을 옮긴 것이다). [[complex-field]]의 (2)에 의해 $\iota$는 환 준동형이므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (7)에 의해 이것은 실수 $s = \sum_{k=1}^{n} r_k |\alpha_k|^2$을 옮긴 것이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iv)에 의해 모든 항이 $0$ 이상이고, 모든 항이 $0$인 열과 [[geometric-at-most-algebraic|기하적 중복도는 대수적 중복도 이하]]의 (1)에 의해 $0 \le s$이다.

**(2)** [[square-root-exists|제곱근의 존재]]의 (1)에 의해 실수 $\sqrt{r_k}$가 있다. $x \in V$에서의 값이 $Sx = \sum_{k=1}^{n} \langle x, b_k \rangle \sqrt{r_k}\, b_k$인 함수 $S : V \to V$를 생각하자. [[complex-inner-product-space|복소 내적공간]]의 (1)에 의해 각 $k$에서 $x$에서의 값이 $\langle x, b_k \rangle$인 함수는 $\mathbb{C}$-선형이므로, [[linear-maps-over-a-field|선형사상]]의 정의를 확인하면 $S$는 $\mathbb{C}$-선형사상이다. $\mathcal{B}$가 정규직교 열이므로 $\langle b_j, b_k \rangle$는 $j = k$일 때 $1$이고 아닐 때 $0$이고, 유한 합의 (6)의 (v)에 의해 $Sb_j = \sqrt{r_j}\, b_j$이다. [[eigenvalue-over-a-field|고윳값]]의 (4)에 의해

$$
\begin{aligned}
[S]_{\mathcal{B}} &= \operatorname{diag}(\sqrt{r_1}, \dots, \sqrt{r_n}), \\
[T]_{\mathcal{B}} &= \operatorname{diag}(r_1, \dots, r_n)
\end{aligned}
$$

이다. $[S]_{\mathcal{B}}$는 대각성분이 실수인 대각행렬이므로 자기수반사상의 (5)의 (iii)에 의해 에르미트이고, 그 (4)에 의해 $S$는 자기수반이다. 기저에 관한 행렬의 (4)에 의해 $[S \circ S]_{\mathcal{B}} = [S]_{\mathcal{B}}[S]_{\mathcal{B}} = \operatorname{diag}(\sqrt{r_1}\sqrt{r_1}, \dots) = \operatorname{diag}(r_1, \dots, r_n) = [T]_{\mathcal{B}}$이므로(제곱근의 존재의 (1)), 그 (3)에 의해 $S \circ S = T$이다. 고윳값의 (7)과 (8)에 의해 $S$의 고윳값은 정확히 $[S]_{\mathcal{B}}$의 대각성분 $\sqrt{r_k}$이고, 이것은 $0$ 이상인 실수이다.

**(3)** 곱의 정의로

$$
\begin{aligned}
A(2, i) &= (10 + 2i \cdot i,\ -4i + 8i) \\
&= 4(2, i), \\
A(i, 2) &= (5i + 4i,\ -2i \cdot i + 16) \\
&= 9(i, 2)
\end{aligned}
$$

이다. $S_A$는 대각성분 $11/5$, $14/5$가 실수이고 $(2, 1)$ 성분 $-2i/5$가 $(1, 2)$ 성분 $2i/5$의 켤레이므로 자기수반사상의 (5)의 (ii)에 의해 에르미트이다. 또

$$
\begin{aligned}
S_A(2, i) &= 5^{-1}(22 - 2,\ -4i + 14i) \\
&= 2(2, i), \\
S_A(i, 2) &= 5^{-1}(11i + 4i,\ 2 + 28) \\
&= 3(i, 2)
\end{aligned}
$$

이므로 두 벡터는 각각 $2$, $3$에 속하는 $S_A$의 고유벡터이고, 고윳값 $2$, $3$은 $4$, $9$의 제곱근이다. 곱하면

$$
\begin{aligned}
S_A S_A &= 25^{-1} \begin{pmatrix} 125 & 50i \\ -50i & 200 \end{pmatrix} \\
&= \begin{pmatrix} 5 & 2i \\ -2i & 8 \end{pmatrix} = A
\end{aligned}
$$

이다. 예컨대 $(1, 1)$ 성분은 $25^{-1}(11 \cdot 11 + 2i \cdot (-2i)) = 25^{-1}(121 + 4)$이고, $(1, 2)$ 성분은 $25^{-1}(11 \cdot 2i + 2i \cdot 14) = 25^{-1} \cdot 50i$이다. $A$의 두 고유벡터 $(2, i)$와 $(i, 2)$는 $\langle (2, i), (i, 2) \rangle = 2 \cdot \overline{i} + i \cdot 2 = 0$으로 직교하고 자기 자신과의 내적이 모두 $5$이므로, 정규화한 $b_1 = (\sqrt{5})^{-1}(2, i)$, $b_2 = (\sqrt{5})^{-1}(i, 2)$는 $T = T_A$의 고유벡터로 된 정규직교 기저이다(정규직교 기저의 (1)). 이 기저로 (2)에서 만든 $S$는 $Sb_1 = 2b_1$, $Sb_2 = 3b_2$이고, 위의 계산에 의해 $T_{S_A}$도 그렇다. 기저에 관한 행렬의 (2)와 (3)에 의해 $S = T_{S_A}$이다.
:::

:::exercise[제곱해서 자기 자신이 되는 정규사상]
$V$가 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이고 $T \in L(V, V)$가 정규이며 $T \circ T = T$라 하자.

1. $T$의 고윳값은 $0$이거나 $1$임을 보여라.
2. $T$가 자기수반임을 보여라.
3. $\operatorname{Ker} T$와 $\operatorname{Ran} T$가 직교하고, 모든 $v \in V$에서 $Tv$가 $v$의 $\operatorname{Ran} T$로의 직교사영임을 보여라.
4. 표준내적을 준 $\mathbb{C}^2$에서 $P = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$이면 $PP = P$이지만 $\operatorname{Ker} T_P$와 $\operatorname{Ran} T_P$가 직교하지 않음을 보이고, 이것으로 $P$가 정규가 아님을 보여라.
:::

:::solution
정규사상은 [[normal-map|정규사상과 정규행렬]], 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 직교는 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], 직교사영은 [[complex-orthogonal-projection|복소 내적공간의 직교사영]], 핵과 상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다.

**(1)** $v$가 $\lambda$에 속하는 고유벡터이면 $T(Tv) = T(\lambda v) = \lambda^2 v$이고 $T(Tv) = Tv = \lambda v$이므로 [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (iv)에 의해 $(\lambda^2 - \lambda)v = 0_V$이다. $v \ne 0_V$이므로 그 (1)의 (ii)에 의해 $\lambda^2 - \lambda = \lambda(\lambda - 1) = 0$이고, 체 $\mathbb{C}$에서 $\lambda = 0$이거나 $\lambda - 1 = 0$이다.

**(2)** (1)에 의해 $T$의 고윳값은 모두 실수인 복소수이다. $T$는 정규이므로 [[spectral-theorem-for-hermitian-and-unitary|자기수반사상과 유니터리 사상의 스펙트럼 정리]]의 (1)의 (다)에서 (가)로 가면 $T$는 자기수반이다.

**(3)** $x \in \operatorname{Ker} T$이고 $y \in \operatorname{Ran} T$이면 $y = Tz$인 $z$가 있고, (2)와 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]]의 (1)에 의해 $\langle x, y \rangle = \langle x, Tz \rangle = \langle Tx, z \rangle = \langle 0_V, z \rangle = 0$이다. 따라서 직교의 정의에 의해 두 부분공간은 직교한다. $v \in V$이면 $Tv \in \operatorname{Ran} T$이고, $T(v - Tv) = Tv - T(Tv) = 0_V$이므로 $v - Tv \in \operatorname{Ker} T$이다. 방금 보인 것에 의해 $v - Tv \perp \operatorname{Ran} T$이므로, 직교사영의 정의에 의해 $Tv$는 $v$의 $\operatorname{Ran} T$로의 직교사영이다.

**(4)** 곱의 정의로 $PP = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix} = P$이다. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (ii)에 의해 $\operatorname{Ker} T_P$는 $x_1 + x_2 = 0$인 $x$ 전체, 곧 $(1, -1)$의 복소수배 전체이고, $\operatorname{Ran} T_P$는 두 열 $(1, 0)$, $(1, 0)$이 생성하는 $\operatorname{span}_{\mathbb{C}}(e_1)$이다. [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (2)에 의해 $\langle (1, -1), e_1 \rangle = 1 \ne 0$이므로 두 부분공간은 직교하지 않는다. $T_P$가 정규였다면 행렬과 선형사상의 (5)에 의해 $T_P \circ T_P = T_{PP} = T_P$이므로 (3)에 의해 두 부분공간이 직교해야 한다. 따라서 $T_P$는 정규가 아니고, 정규사상의 (6)에 의해 $P$는 정규행렬이 아니다.
:::

:::exercise[문제 1 의 A 의 두 가지 슈어 꼴]
문제 1의 $A$, $\mathbf{q}_1$, $\mathbf{q}_2$, $Q$, $U$를 그대로 쓴다.

1. 열이 차례로 $\mathbf{q}_1$, $i\mathbf{q}_2$인 행렬 $Q'$이 유니터리 행렬이고, $U' = Q'^* A Q'$이 위삼각행렬이며 $U' \ne U$임을 보여라.
2. $A = Q''U''Q''^*$인 유니터리 행렬 $Q''$과 위삼각행렬 $U''$이 무엇이든 $u''_{1,1} = u''_{2,2} = i$이고 $u''_{1,2} \ne 0$임을 보여라.
3. 슈어 삼각화에서 위삼각행렬 $U$는 $A$로 하나로 정해지는가? $U$의 성분 가운데 $A$가 정하는 것은 무엇인가?
:::

:::solution
슈어 삼각화는 [[complex-schur-triangularization|슈어 삼각화]], 유니터리 행렬은 [[unitary-matrix|유니터리 행렬]], 직교하는 열은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]의 것이다.

**(1)** $\mathbf{q}_1$, $\mathbf{q}_2$는 정규직교 열이고 [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 $|i| = 1$이므로, 직교하는 열의 (10)의 둘째 문장에 의해 $\mathbf{q}_1$, $i\mathbf{q}_2$도 정규직교 열이고, 유니터리 행렬의 (2)의 (라)에 의해 $Q'$은 유니터리 행렬이다. $A\mathbf{q}_1 = i\mathbf{q}_1 \in \operatorname{span}_{\mathbb{C}}(\mathbf{q}_1)$이고 $A(i\mathbf{q}_2) \in \mathbb{C}^2 = \operatorname{span}_{\mathbb{C}}(\mathbf{q}_1, i\mathbf{q}_2)$이므로, 슈어 삼각화의 (2)의 둘째 문장에 의해 $U'$은 위삼각행렬이고 $A = Q'U'Q'^*$이다. 문제 1의 (3)과 같이 $Q'$의 열을 $\mathbf{q}'_1 = \mathbf{q}_1$, $\mathbf{q}'_2 = i\mathbf{q}_2$로 쓰면 $U'$의 $(j, k)$ 성분은 $\langle A\mathbf{q}'_k, \mathbf{q}'_j \rangle$이다. [[complex-inner-product-space|복소 내적공간]]의 조건 (ii)와 (1)에 의해

$$
\begin{aligned}
u'_{1,1} &= \langle A\mathbf{q}_1, \mathbf{q}_1 \rangle = i, \\
u'_{2,1} &= \langle A\mathbf{q}_1, i\mathbf{q}_2 \rangle = \overline{i} \cdot 0 = 0, \\
u'_{1,2} &= \langle A(i\mathbf{q}_2), \mathbf{q}_1 \rangle = i \cdot 2 = 2i, \\
u'_{2,2} &= \langle A(i\mathbf{q}_2), i\mathbf{q}_2 \rangle = i\,\overline{i} \cdot i = i
\end{aligned}
$$

이므로 $U' = \begin{pmatrix} i & 2i \\ 0 & i \end{pmatrix}$이다. $(1, 2)$ 성분이 $2i \ne 2$이므로 $U' \ne U$이다.

**(2)** 슈어 삼각화의 (3)에 의해 복소수 $\lambda$가 $A$의 고윳값인 것은 정확히 $\lambda = u''_{k,k}$인 $k$가 있을 때이다. 특히 $u''_{1,1}$, $u''_{2,2}$는 $A$의 고윳값이고, 문제 1의 (1)에 의해 $A$의 고윳값은 $i$뿐이므로 둘 다 $i$이다. $u''_{1,2} = 0$이라면 $U''$은 대각행렬이고, [[complex-spectral-theorem|복소 스펙트럼 정리]]의 (4)의 마지막 문장에 의해 $A$가 정규여야 하는데, 문제 1의 (4)에 의해 $A$는 정규가 아니다. 따라서 $u''_{1,2} \ne 0$이다.

**(3)** (1)에 의해 같은 $A$에 위삼각행렬 $U$와 $U'$이 둘 다 슈어 삼각화의 (2)의 꼴로 있으므로 $U$는 하나로 정해지지 않는다. (2)에 의해 이 $A$에서는 대각성분이 둘 다 $i$로 정해지고, 대각선 위의 성분은 $0$이 아니라는 것까지 정해지지만 그 값은 $2$일 수도 $2i$일 수도 있다.
:::
