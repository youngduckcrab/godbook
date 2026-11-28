---
written_by: Claude
status: reviewed
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, III Nilpotence, III.2 Strings 의 연습문제(멱영행렬의 표준형 구하기), src/jc/jc3.tex:1505–1569, 1638–1769"
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, III Nilpotence, III.2 Strings 의 연습문제(t^k(v) = 0, t^{k−1}(v) ≠ 0 인 벡터의 t-string), src/jc/jc3.tex:1891–1943"
  - ref: treil-linear-algebra-done-wrong
    loc: "4장 1절 Main definitions, 연습문제 1.6 (p.104); 9장 2절 Spectral Mapping Theorem, 연습문제 2.1 (p.258)"
added: 2026-11-28
---

:::exercise[한 4 × 4 멱영행렬의 조르당 기저]
다음 행렬을 생각하자.

$$
A = \begin{pmatrix} 0 & 1 & 1 & 1 \\ 0 & -1 & -1 & -1 \\ -1 & 0 & 0 & 0 \\ 1 & 1 & 1 & 1 \end{pmatrix}
$$

1. $A^2$과 $A^3$을 계산해 $A$가 멱영임을 보이고 멱영지수를 구하라.
2. $\operatorname{Ker} T_A$를 구하라.
3. $b_3 = e_2$, $b_2 = Ae_2$, $b_1 = A^2 e_2$가 $T_A$의 조르당 사슬 $b_1, b_2, b_3$임을 보여라. 이 사슬과 길이 $1$인 열 $w = (0, 1, -1, 0)$의 모임이 $T_A$의 조르당 기저임을 보이고, 블록이 $J_3(0)$, $J_1(0)$인 조르당 행렬 $M$과 가역행렬 $Q$로 $A = QMQ^{-1}$이라 써라.
:::

:::solution
멱영과 멱영지수는 [[nilpotent-map|멱영사상]]의 것이고, 조르당 사슬, 사슬의 모임, 이어 붙인 열, 조르당 기저는 [[jordan-chain|조르당 사슬]]의 것이며, 조르당 블록과 조르당 행렬은 [[jordan-block|조르당 블록과 조르당 행렬]]의 것이다. 행렬의 곱은 [[matrix-product|행렬의 곱]]의 (2)로 성분마다 계산하고, 거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $A^2 = AA$, $A^3 = A^2 A$이다. $e_1, \dots, e_4$는 $\mathbb{R}^4$의 [[standard-basis|표준기저]]이다.

**(1)** [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $x = (x_1, x_2, x_3, x_4)$이면

$$
\begin{aligned}
Ax &= (s,\ -s,\ -x_1,\ x_1 + s), \\
&\qquad s = x_2 + x_3 + x_4
\end{aligned}
$$

이다. 성분마다 곱하면

$$
A^2 = \begin{pmatrix} 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & -1 & -1 & -1 \\ 0 & 1 & 1 & 1 \end{pmatrix}
$$

이다. 예컨대 $(3, 2)$ 성분은 $(-1) \cdot 1 + 0 \cdot (-1) + 0 \cdot 0 + 0 \cdot 1 = -1$이고 $(4, 2)$ 성분은 $1 \cdot 1 + 1 \cdot (-1) + 1 \cdot 0 + 1 \cdot 1 = 1$이다. $A^3 = A^2 A$의 $(i, l)$ 성분은 $A^2$의 $i$번째 행과 $A$의 $l$번째 열의 곱의 합이고, $A^2$의 행은 $0$이거나 $\pm(0, 1, 1, 1)$이며 $A$의 각 열 $(a_{1,l}, a_{2,l}, a_{3,l}, a_{4,l})$에서 $a_{2,l} + a_{3,l} + a_{4,l}$은 차례로 $0 - 1 + 1 = 0$, $-1 + 0 + 1 = 0$, $-1 + 0 + 1 = 0$, $-1 + 0 + 1 = 0$이다. 따라서 $A^3 = O$이고 $A$는 멱영이다. $A \ne O$이고 $A^2 \ne O$이므로 $A^k = O$인 가장 작은 자연수는 $3$이고, 멱영지수는 $3$이다.

**(2)** $Ax = 0$인 것은 정확히 $s = 0$이고 $x_1 = 0$일 때이다. 따라서

$$
\begin{aligned}
\operatorname{Ker} T_A = \{x :\ &x_1 = 0, \\
&x_2 + x_3 + x_4 = 0\}
\end{aligned}
$$

이다. 이것은 $(0, 1, -1, 0)$과 $(0, 0, -1, 1)$의 생성이다($x_3 = -x_2 - x_4$이면 $x = x_2(0, 1, -1, 0) + x_4(0, 0, -1, 1)$).

**(3)** (1)의 식으로 $b_2 = Ae_2 = (1, -1, 0, 1)$이고, $b_1 = A^2 e_2$는 $A^2$의 둘째 열 $(0, 0, -1, 1)$이다([[matrix-vector-product|행렬과 벡터의 곱]]의 (3)). [[matrix-product|행렬의 곱]]의 (1)에 의해 $Ab_2 = A(Ae_2) = A^2 e_2 = b_1$이고 $Ab_1 = A^3 e_2 = 0$이다. $b_1 \ne 0$이므로 조르당 사슬의 정의의 세 조건($b_1 \ne 0$, $T_A b_1 = 0$, $T_A b_{j+1} = b_j$)이 성립하고, $b_1, b_2, b_3$은 길이 $3$인 $T_A$의 조르당 사슬이다. $w \ne 0$이고 $w \in \operatorname{Ker} T_A$이므로 조르당 사슬의 (2)의 (iii)에 의해 $w$는 길이 $1$인 사슬이다. 두 사슬의 모임($r = 2$, $p = (3, 1)$)의 첫 벡터의 열 $b_1, w$는

$$
\alpha b_1 + \beta w = (0,\ \beta,\ -\alpha - \beta,\ \alpha) = 0
$$

이면 $\alpha = \beta = 0$이므로 [[linear-independence|일차독립]]이다. [[independence-of-jordan-chains|조르당 사슬의 일차독립]]의 (2)에 의해 이어 붙인 열 $b_1, b_2, b_3, w$는 일차독립이고, 길이 $3 + 1 = 4$가 $\dim \mathbb{R}^4 = 4$([[dimension|유한차원과 차원]]의 (4))와 같으므로 이 모임은 $T_A$의 조르당 기저이다. 또 $b_1$과 $w$는 (2)에서 $\operatorname{Ker} T_A$를 생성하는 두 벡터이므로, 일차독립인 첫 벡터의 열 $b_1, w$는 $\operatorname{Ker} T_A$의 [[basis|기저]]이기도 하다.

이어 붙인 열을 $c$라 하면 조르당 사슬의 (6)의 (i)에 의해 $[T_A]_c$는 블록이 차례로 $J_3(0)$, $J_1(0)$인 조르당 행렬이고, 조르당 블록과 조르당 행렬의 (2)의 (ii)에 의해 그 열은 차례로 $0, e_1, e_2, 0$이다. $c$를 열로 하는 행렬을 $Q$라 하면 [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (7)에 의해 $Q$는 가역이고 $[T_A]_c = Q^{-1}AQ$이므로

$$
\begin{aligned}
M &= \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}, \\
Q &= \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & -1 & 1 & 1 \\ -1 & 0 & 0 & -1 \\ 1 & 1 & 0 & 0 \end{pmatrix}
\end{aligned}
$$

에 대하여 $A = QMQ^{-1}$이다. 열마다 확인하면 $AQ$의 열은 $Ab_1 = 0$, $Ab_2 = b_1$, $Ab_3 = b_2$, $Aw = 0$이고, $QM$의 열은 $0$, $Qe_1 = b_1$, $Qe_2 = b_2$, $0$이어서 $AQ = QM$이다.
:::

:::exercise[Nᵖ⁻¹v ≠ 0 인 벡터에서 만든 사슬]
$V$가 벡터공간이고 $N \in L(V, V)$, $p$가 자연수, $v \in V$이며 $N^p v = 0_V$이고 $N^{p-1} v \ne 0_V$라 하자.

1. $j \in \{1, \dots, p\}$에서 $b_j = N^{p-j} v$로 둔 열 $b_1, \dots, b_p$가 끝 벡터가 $v$인 $N$의 조르당 사슬임을 보여라.
2. $V$가 유한차원이고 $\dim V = n \ge 1$이며 $N$이 멱영지수가 $n$인 멱영사상이라 하자. 사슬 하나로 된 $N$의 조르당 기저가 있고, 그 이어 붙인 열 $c$에서 $[N]_c = J_n(0)$임을 보여라.
:::

:::solution
조르당 사슬과 조르당 기저는 [[jordan-chain|조르당 사슬]]의 것이고, 멱영지수는 [[nilpotent-map|멱영사상]]의 것이며, 거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다.

**(1)** $b_1 = N^{p-1} v \ne 0_V$이다. 거듭제곱의 (2)의 (i)의 $T^{k+1} = T \circ T^k$에 의해 $Nb_1 = N(N^{p-1}v) = N^p v = 0_V$이다. $1 \le j \le p - 1$이면 $p - j - 1 \ge 0$이고, 같은 등식으로 $Nb_{j+1} = N(N^{p-j-1}v) = N^{p-j} v = b_j$이다. 따라서 조르당 사슬의 정의의 세 조건이 모두 성립한다. 끝 벡터는 $b_p = N^0 v = i_V v = v$이다.

**(2)** [[dimension|유한차원과 차원]]의 (3)에 의해 $V \ne \{0_V\}$이므로 $u \ne 0_V$인 $u \in V$가 있다. 먼저 $N^{n-1} \ne o$임을 보인다. $n = 1$이면 $N^0 = i_V$이고 $i_V u = u \ne 0_V$이므로 $i_V \ne o$이다. $n \ge 2$이면 멱영사상의 (1)에 의해 $N^{n-1} \ne o$이다. 따라서 $N^{n-1} v \ne 0_V$인 $v \in V$가 있다. 멱영사상의 (1)에 의해 $N^n = o$이므로 $N^n v = 0_V$이다.

(1)을 $p = n$에 쓰면 $N^{n-1}v, \dots, Nv, v$는 길이 $n$인 $N$의 조르당 사슬이다. 조르당 사슬의 (3)의 (i)에 의해 이 열은 일차독립이고, 길이가 $\dim V = n$이므로 [[independent-and-spanning-bounds|일차독립·생성하는 열의 길이]]의 (3)에 의해 $V$의 기저이다. 따라서 이 사슬 하나로 된 모임($r = 1$, $p_1 = n$)은 $N$의 조르당 기저이고, 조르당 사슬의 (6)의 (i)에 의해 $[N]_c$는 블록이 $J_n(0)$ 하나인 조르당 행렬이다. [[jordan-block|조르당 블록과 조르당 행렬]]의 (3)의 (i)에 의해 이것은 $J_n(0)$이다.
:::

:::exercise[T − λi_V 가 멱영인 사상의 특성다항식]
$V$가 유한차원 벡터공간이고 $\dim V = n \ge 1$이며 $T \in L(V, V)$이고 $\lambda$가 실수라 하자.

1. $T - \lambda\, i_V$가 멱영인 것은 정확히 $p_T = (-1)^n (t - \lambda)^n$일 때임을 보여라.
2. $T - \lambda\, i_V$가 멱영이면 $G_\lambda(T) = V$이고, $T$의 고윳값은 정확히 $\lambda$ 하나임을 보여라.
:::

:::solution
멱영은 [[nilpotent-map|멱영사상]]의 것이고, 특성다항식 $p_T$는 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 것이며, 일반화된 고유공간은 [[generalized-eigenspace|일반화된 고유공간]]의 것이다. $N = T - \lambda\, i_V$로 둔다.

**(1)** $N$이 멱영이라 하자. [[jordan-basis-of-nilpotent-map|멱영사상의 조르당 기저]]의 (4)에 의해 $p_N = (-1)^n t^n$이다. 실수 $x$에 대하여 [[linear-maps-form-a-vector-space|선형사상의 공간]] $L(V, V)$에서 $T - x\, i_V = (T - \lambda\, i_V) - (x - \lambda)\, i_V = N - (x - \lambda)\, i_V$이다. 고윳값과 특성다항식의 근의 (6)에 의해

$$
\begin{aligned}
p_T(x) &= \det\bigl(N - (x - \lambda)\, i_V\bigr) \\
&= p_N(x - \lambda) \\
&= (-1)^n (x - \lambda)^n
\end{aligned}
$$

이다. [[product-of-polynomial-functions|다항함수의 곱]]의 정의에 의해 $(-1)^n (t - \lambda)^n$의 $x$에서의 값도 $(-1)^n (x - \lambda)^n$이므로 두 함수는 같다.

거꾸로 $p_T = (-1)^n (t - \lambda)^n$이면 [[consequences-of-cayley-hamilton|케일리–해밀턴의 따름정리]]의 (3)의 (iii)에 의해 $N^n = o$이고, $n$이 자연수이므로 $N$은 멱영이다.

**(2)** (1)에 의해 $N^n = o$이므로 $G_\lambda(T) = \operatorname{Ker} N^n = V$이다. [[dimension|유한차원과 차원]]의 (3)에 의해 $V \ne \{0_V\}$이므로 일반화된 고유공간의 (3)에 의해 $\lambda$는 $T$의 고윳값이다. 실수 $\mu \ne \lambda$이면 같은 항목의 (4)의 (iii)에 의해 $G_\mu(T) = G_\mu(T) \cap V = G_\mu(T) \cap G_\lambda(T) = \{0_V\}$이고, (3)에 의해 $\mu$는 고윳값이 아니다. 따라서 $T$의 고윳값은 정확히 $\lambda$ 하나이다. $\lambda = 0$이면 이것은 멱영사상의 (3)의 (ii)와 같은 결론이다.
:::

:::exercise[멱영행렬의 대각합과 cI + A 의 행렬식]
$n$이 자연수이고 $A$가 $n \times n$ 멱영행렬이라 하자.

1. $\operatorname{tr} A = 0$임을 보여라.
2. 모든 실수 $c$에서 $\det(cI_n + A) = c^n$임을 보여라. 따라서 $c \ne 0$이면 $cI_n + A$가 가역임을 보여라.
3. $A^2 = O$이고 $c \ne 0$이면 $(cI_n + A)^{-1} = c^{-1} I_n - c^{-2} A$임을 보여라.
4. 대각합과 행렬식이 모두 $0$이지만 멱영이 아닌 $3 \times 3$ 행렬의 예를 들어라.
:::

:::solution
멱영행렬은 [[nilpotent-map|멱영사상]]의 것이고, 특성다항식 $p_A$는 [[characteristic-polynomial|특성다항식]]의 것, 대각합은 [[trace|대각합]]의 것, 완전히 인수분해된다와 완전 인수분해는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 것이다.

**(1)** [[jordan-basis-of-nilpotent-map|멱영사상의 조르당 기저]]의 (4)에 의해 $p_A = (-1)^n t^n = (-1)^n (t - 0)^n$이므로, 길이 $1$인 열 $\mu_1 = 0$, $m_1 = n$이 $p_A$의 완전 인수분해이다. 완전히 인수분해되는 특성다항식의 (7)에 의해 $\operatorname{tr} A = n \cdot 0 = 0$이다.

**(2)** 특성다항식의 정의에 의해 모든 실수 $x$에서 $p_A(x) = \det(A - xI_n)$이고, $x = -c$이면 $A - (-c)I_n = cI_n + A$이다. 따라서

$$
\begin{aligned}
\det(cI_n + A) &= p_A(-c) \\
&= (-1)^n (-c)^n \\
&= \bigl((-1)(-c)\bigr)^n = c^n
\end{aligned}
$$

이다([[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (iii)). $c \ne 0$이면 같은 항목의 (3)에 의해 $c^n \ne 0$이므로, [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (3)을 행렬 $cI_n + A$에 쓰면 $cI_n + A$는 가역이다.

**(3)** $B = c^{-1} I_n - c^{-2} A$로 두자. [[matrix-product-properties|행렬 곱의 성질]]의 (2), (3), (4)에 의해

$$
\begin{aligned}
(cI_n + A)B &= I_n - c^{-1}A + c^{-1}A \\
&\quad - c^{-2}A^2 \\
&= I_n - c^{-2}A^2 = I_n
\end{aligned}
$$

이고, 같은 계산으로 $B(cI_n + A) = I_n - c^{-2}A^2 = I_n$이다($A^2 = AA$, [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)). [[invertible-matrix|가역행렬]]의 (1)에 의해 $B = (cI_n + A)^{-1}$이다.

**(4)** $D = \operatorname{diag}(1, -1, 0)$이라 하자([[diagonalizable|대각화 가능]]). 대각합의 정의에 의해 $\operatorname{tr} D = 1 + (-1) + 0 = 0$이다. 특성다항식의 (2)와 [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]의 (1)에 의해 $\det D = p_D(0) = (1 - 0)(-1 - 0)(0 - 0) = 0$이다. 그러나 거듭제곱의 (8)에 의해 모든 자연수 $k$에서 $D^k = \operatorname{diag}(1^k, (-1)^k, 0^k)$이고 $(1, 1)$ 성분 $1^k = 1$이 $0$이 아니므로 $D^k \ne O$이다. 따라서 $D$는 멱영이 아니다. 대각합이 $0$이고 행렬식이 $0$이라는 것만으로는 멱영이 나오지 않는다.
:::

:::exercise[끝 벡터는 일차독립이지만 조르당 기저가 되지 않는 두 사슬의 예]
$N : \mathbb{R}^4 \to \mathbb{R}^4$를 $N(x_1, x_2, x_3, x_4) = (x_2, 0, x_4, 0)$이라 하자.

1. $e_1, e_2$와 $-e_1, -e_2 + e_3$이 각각 길이 $2$인 $N$의 조르당 사슬임을 보여라.
2. 두 사슬의 끝 벡터 $e_2$, $-e_2 + e_3$은 일차독립이지만, 이어 붙인 열 $e_1, e_2, -e_1, -e_2 + e_3$은 길이가 $\dim \mathbb{R}^4$와 같은데도 일차종속임을 보여라.
3. $b_1, b_2$가 길이 $2$인 $N$의 조르당 사슬이라 하자. 사슬 $e_1, e_2$와 $b_1, b_2$의 모임이 $N$의 조르당 기저인 것은 정확히 $b_1$의 셋째 값이 $0$이 아닐 때임을 보여라. 이런 사슬의 예를 하나 들어라.
:::

:::solution
조르당 사슬과 그 모임, 이어 붙인 열, 첫 벡터의 열, 조르당 기저는 [[jordan-chain|조르당 사슬]]의 것이다. $N$은 $(1, 2)$, $(3, 4)$ 성분이 $1$이고 나머지 성분이 $0$인 $4 \times 4$ 행렬 $B$의 $T_B$이므로([[matrix-vector-product|행렬과 벡터의 곱]]의 (1), (2)) 선형사상이다. $e_1, \dots, e_4$는 $\mathbb{R}^4$의 [[standard-basis|표준기저]]이다.

**(1)** 정의의 식에서 $Ne_1 = 0$, $Ne_2 = e_1$이고 $e_1 \ne 0$이므로 $e_1, e_2$는 사슬이다. $-e_1 \ne 0$, $N(-e_1) = (0, 0, 0, 0)$이고, $-e_2 + e_3 = (0, -1, 1, 0)$이므로 $N(-e_2 + e_3) = (-1, 0, 0, 0) = -e_1$이다. 따라서 $-e_1, -e_2 + e_3$도 사슬이다.

**(2)** $\alpha e_2 + \beta(-e_2 + e_3) = (0,\ \alpha - \beta,\ \beta,\ 0) = 0$이면 $\beta = 0$이고 $\alpha = 0$이므로 두 끝 벡터는 [[linear-independence|일차독립]]이다. 한편 이어 붙인 열에서 $1 \cdot e_1 + 0 \cdot e_2 + 1 \cdot (-e_1) + 0 \cdot (-e_2 + e_3) = 0$이고 계수가 모두 $0$인 것은 아니므로 이 열은 일차종속이다. 이것은 [[independence-of-jordan-chains|조르당 사슬의 일차독립]]의 (3)과 맞는다. 첫 벡터의 열 $e_1, -e_1$이 $1 \cdot e_1 + 1 \cdot (-e_1) = 0$으로 일차종속이기 때문이다. 같은 항목의 (2)의 가정은 끝 벡터가 아니라 첫 벡터에 대한 것이다.

**(3)** $b_1 = Nb_2$이므로 정의의 식에서 $b_1$의 둘째·넷째 값은 $0$이다. $b_1 = (s, 0, u, 0)$이라 하자. 두 사슬의 모임의 이어 붙인 열 $e_1, e_2, b_1, b_2$는 길이가 $4 = \dim \mathbb{R}^4$([[dimension|유한차원과 차원]]의 (4))이므로, [[independent-and-spanning-bounds|일차독립·생성하는 열의 길이]]의 (3)과 [[basis|기저]]의 정의에 의해 이 열이 기저인 것은 정확히 일차독립일 때이다. 조르당 사슬의 일차독립의 (2)와 (3)에 의해 이것은 정확히 첫 벡터의 열 $e_1, b_1$이 일차독립일 때이다.

$u \ne 0$이면 $\alpha e_1 + \beta b_1 = (\alpha + \beta s,\ 0,\ \beta u,\ 0) = 0$에서 $\beta u = 0$이므로 $\beta = 0$이고([[real-number-arithmetic|실수의 계산 법칙]]의 (K10)), 그러면 $\alpha = 0$이어서 $e_1, b_1$은 일차독립이다. $u = 0$이면 $b_1 = s e_1$이고 $b_1 \ne 0$이므로 $s \ne 0$이며, $s \cdot e_1 + (-1) \cdot b_1 = 0$이므로 $e_1, b_1$은 일차종속이다. 따라서 모임이 조르당 기저인 것은 정확히 $u \ne 0$일 때이다. 예컨대 $b_1 = e_3$, $b_2 = e_4$이면 $Ne_3 = 0$, $Ne_4 = e_3$이고 $e_3 \ne 0$이므로 길이 $2$인 사슬이고, $b_1$의 셋째 값이 $1$이다. (2)의 사슬 $-e_1, -e_2 + e_3$에서는 $b_1 = -e_1$의 셋째 값이 $0$이다.
:::
