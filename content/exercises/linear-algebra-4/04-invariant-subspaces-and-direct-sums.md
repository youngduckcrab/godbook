---
written_by: Claude
status: reviewed
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, II Similarity, II.2 Diagonalizability 의 연습문제(대각화 가능한 두 사상의 실수배, 합, 합성), src/jc/jc2.tex:2490–2535"
added: 2026-11-28
---

:::exercise[왼쪽 위 블록에 고윳값이 없는 4 × 4 블록 위삼각행렬의 예]
다음 행렬을 생각하자.

$$
M = \begin{pmatrix} 0 & -1 & 1 & 2 \\ 1 & 0 & 3 & -1 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & 1 & 2 \end{pmatrix}
$$

1. 모든 실수 $x$에서 $p_M(x) = (x^2 + 1)(x - 1)(x - 3)$임을 보여라.
2. $M$의 고윳값을 모두 구하라.
3. $E = \operatorname{span}(e_1, e_2)$가 $T_M$-불변임을 보이고, 이것으로 $M$이 대각화 가능하지 않음을 보여라.
:::

:::solution
블록으로 쓴 꼴과 블록 위삼각행렬은 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 것이고, 아래에서 블록은 $g = h = 2$에 대하여 말한다. 특성다항식은 [[characteristic-polynomial|특성다항식]]의 것이고, 대각화 가능은 [[diagonalizable|대각화 가능]]의 것이다.

**(1)** $M$의 왼쪽 위, 오른쪽 위, 오른쪽 아래 블록은 차례로

$$
\begin{aligned}
B &= \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \quad C = \begin{pmatrix} 1 & 2 \\ 3 & -1 \end{pmatrix}, \\
D &= \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}
\end{aligned}
$$

이고, 왼쪽 아래 블록은 성분이 모두 $0$인 $2 \times 2$ 영행렬이므로 $M$은 블록 위삼각행렬이다. 블록 삼각행렬의 행렬식의 (5)에 의해 $p_M = p_B\, p_D$이다. [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)에 의해 $\operatorname{tr} B = 0$, $\det B = 0 \cdot 0 - (-1) \cdot 1 = 1$이므로 $p_B(x) = x^2 + 1$이고, $\operatorname{tr} D = 4$, $\det D = 4 - 1 = 3$이므로 $p_D(x) = x^2 - 4x + 3 = (x - 1)(x - 3)$이다. 따라서 모든 실수 $x$에서 $p_M(x) = (x^2 + 1)(x - 1)(x - 3)$이다.

**(2)** [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (1)에 의해 실수 $\lambda$가 $M$의 고윳값인 것은 정확히 $p_M(\lambda) = 0$일 때이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii), (ii)와 (2)의 (iv)에 의해 $0 < \lambda\lambda + 1 = \lambda^2 + 1$이므로([[power-of-a-real-number|실수의 거듭제곱]]의 (1)), [[real-number-arithmetic|실수의 계산 법칙]]의 (K10)에 의해 $p_M(\lambda) = 0$인 것은 정확히 $\lambda - 1 = 0$이거나 $\lambda - 3 = 0$일 때이다. 곧 $M$의 고윳값은 정확히 $1$과 $3$이다.

**(3)** [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (7)에 의해 표준기저 $\mathcal{E} = e_1, \dots, e_4$에 관하여 $[T_M]_{\mathcal{E}} = [T_M]$이고, [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $[T_M] = M$이다. [[matrix-of-map-with-invariant-subspace|불변 부분공간에 맞춘 기저와 블록 꼴]]의 (3)을 이 기저와 $g = 2$에 쓰면, $M$이 블록 위삼각행렬이므로 (ii)에 의해 $E = \operatorname{span}(e_1, e_2)$는 $T_M$-불변이고, (iii)에 의해 $[T_M|_E]_{e_1, e_2} = B$이다.

$M$이 대각화 가능이라 하자. 대각화 가능의 (7)에 의해 $T_M$은 대각화 가능이고, 불변 부분공간에 맞춘 기저와 블록 꼴의 (3)의 (i)에 의해 $\dim E = 2 \ge 1$이므로 [[restriction-of-diagonalizable-map|대각화 가능한 사상의 제한]]의 (1)에 의해 $T_M|_E$도 대각화 가능이다. 대각화 가능의 (6)에 의해 $[T_M|_E]_{e_1, e_2} = B$가 대각화 가능이어야 한다. 그런데 $B$는 [[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (1)의 $J$이고 대각화 가능이 아니다. 따라서 $M$은 대각화 가능하지 않다.
:::

:::exercise[서로소인 두 인수에서 한쪽의 상과 다른 쪽의 핵]
$V$가 벡터공간이고 $T \in L(V, V)$이며, $f, g \in \mathbb{R}[X]$가 서로소이고 $(fg)(T) = o$라 하자.

1. $\operatorname{Ran} g(T) = \operatorname{Ker} f(T)$이고 $\operatorname{Ran} f(T) = \operatorname{Ker} g(T)$임을 보여라.
2. $V = \operatorname{Ker} f(T) + \operatorname{Ran} f(T)$이고 $\operatorname{Ker} f(T) \cap \operatorname{Ran} f(T) = \{0_V\}$임을 보여라.
:::

:::solution
다항식을 대입한 것은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이고, 서로소는 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 것이며, $\operatorname{Ker}$, $\operatorname{Ran}$은 [[kernel-and-range|핵과 상]]의 것이다. [[kernel-decomposition|서로소인 인수와 핵의 분해]]를 아래에서 "핵의 분해"라 쓴다. 베주 항등식의 (1)에 의해 $af + bg = 1$인 $a, b \in \mathbb{R}[X]$가 있다.

**(1)** $v \in \operatorname{Ran} g(T)$이면 $v = g(T)w$인 $w \in V$가 있고, 대입의 (3)의 (ii)에 의해 $f(T)v = f(T)(g(T)w) = (fg)(T)w = o(w) = 0_V$이다. 따라서 $\operatorname{Ran} g(T) \subseteq \operatorname{Ker} f(T)$이다.

거꾸로 $v \in \operatorname{Ker} f(T)$라 하자. $(fg)(T) = o$이므로 $v \in \operatorname{Ker}(fg)(T)$이고, 핵의 분해의 (2)의 (ii)에 의해 $v = (bg)(T)v + (af)(T)v$이다. 대입의 (3)의 (ii)에 의해 $(af)(T)v = a(T)\bigl(f(T)v\bigr) = a(T)0_V = 0_V$이다. $\mathbb{R}[X]$는 가환환이므로 $bg = gb$이고, 다시 대입의 (3)의 (ii)에 의해 $v = (gb)(T)v = g(T)\bigl(b(T)v\bigr) \in \operatorname{Ran} g(T)$이다. 따라서 $\operatorname{Ker} f(T) \subseteq \operatorname{Ran} g(T)$이다.

베주 항등식의 (2)의 (i)에 의해 $g$와 $f$도 서로소이고 $gf = fg$이므로 $(gf)(T) = o$이다. 위의 논증에서 $f$와 $g$를 바꾸면 $\operatorname{Ran} f(T) = \operatorname{Ker} g(T)$이다.

**(2)** 핵의 분해의 (2)의 (iii)에 의해 $V = \operatorname{Ker} f(T) + \operatorname{Ker} g(T)$이고, (1)에 의해 이것은 $\operatorname{Ker} f(T) + \operatorname{Ran} f(T)$이다. 핵의 분해의 (2)의 (i)에 의해 $\operatorname{Ker} f(T) \cap \operatorname{Ker} g(T) = \{0_V\}$이고, (1)에 의해 이것은 $\operatorname{Ker} f(T) \cap \operatorname{Ran} f(T)$이다.
:::

:::exercise[유한차원 공간에서 동형사상의 불변 부분공간과 역사상]
$V$가 유한차원 벡터공간이고 $T \in L(V, V)$가 동형사상이며, $E$가 $T$-불변 부분공간이라 하자.

1. $E$가 $T^{-1}$-불변임을 보여라.
2. $T|_E : E \to E$가 동형사상이고 $(T|_E)^{-1} = T^{-1}|_E$임을 보여라.
:::

:::solution
불변 부분공간과 제한한 사상은 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이고, 최소다항식은 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것이며, 동형사상과 역함수는 [[isomorphism|동형사상]]의 것이다.

**(1)** $V$가 유한차원이므로 $m_T$가 정해진다. $T$가 동형사상이므로 [[polynomial-of-map-invertibility-and-spectral-mapping|다항식을 대입한 사상의 가역성과 스펙트럼 사상 정리]]의 (2)에 의해 $m_T(0) \ne 0$이고, $m_T = Xq + m_T(0)$인 $q \in \mathbb{R}[X]$에 대하여 $T^{-1} = -m_T(0)^{-1}\, q(T)$이다. [[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (3)의 (i)에 의해 $E$는 $q(T)$-불변이다. $v \in E$이면 $q(T)v \in E$이고, $E$는 부분공간이므로 스칼라배에 닫혀 있어 $T^{-1}v = -m_T(0)^{-1}\, q(T)v \in E$이다([[linear-maps-form-a-vector-space|선형사상의 공간]]의 스칼라배의 정의). 따라서 $E$는 $T^{-1}$-불변이다.

**(2)** (1)에 의해 $T^{-1}|_E : E \to E$가 정해지고, 불변 부분공간 항목의 (2)에 의해 $T|_E$와 $T^{-1}|_E$는 선형사상이다($T^{-1}$은 동형사상의 (2)에 의해 선형사상이다). $v \in E$이면 $T|_E\bigl(T^{-1}|_E v\bigr) = T(T^{-1}v) = v$이고 $T^{-1}|_E\bigl(T|_E v\bigr) = T^{-1}(Tv) = v$이다. 곧 $T|_E \circ T^{-1}|_E = i_E$이고 $T^{-1}|_E \circ T|_E = i_E$이므로, 동형사상의 (3)에 의해 $T|_E$는 동형사상이고 $(T|_E)^{-1} = T^{-1}|_E$이다.
:::

:::exercise[교환하는 두 대각화 가능한 사상의 합]
$V$가 유한차원 벡터공간이고 $\dim V \ge 1$이며, $T, S \in L(V, V)$가 둘 다 대각화 가능이고 $S \circ T = T \circ S$라 하자.

1. $\lambda$가 $T$의 고윳값이면 고유공간 $E_\lambda = \operatorname{Ker}(T - \lambda\, i_V)$는 $S$-불변이고, $S|_{E_\lambda}$는 대각화 가능임을 보여라.
2. $T + S$가 대각화 가능임을 보여라.
:::

:::solution
대각화 가능은 [[diagonalizable|대각화 가능]]의 것이고, 고윳값, 고유벡터, 고유공간은 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것이며, 불변 부분공간과 제한한 사상은 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이다. "고윳값을 빠짐없이 늘어놓은 열"은 [[diagonalizable-iff-eigenspace-dimensions|고유공간의 차원과 대각화]]의 것이다.

**(1)** $f = X - \lambda$이면 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (2)에 의해 $f(T) = T - \lambda\, i_V$이고, $S \circ T = T \circ S$이므로 [[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (4)에 의해 $E_\lambda = \operatorname{Ker} f(T)$는 $S$-불변이다. $\lambda$가 고윳값이므로 고윳값과 고유벡터의 (2)에 의해 $E_\lambda \ne \{0_V\}$이다. [[dimension-of-subspace|부분공간의 차원]]의 (1)에 의해 $E_\lambda$는 유한차원이고, [[dimension|차원]]의 (3)에 의해 $\dim E_\lambda \ge 1$이다. [[restriction-of-diagonalizable-map|대각화 가능한 사상의 제한]]의 (1)을 $S$와 $E_\lambda$에 쓰면 $S|_{E_\lambda}$는 대각화 가능이다.

**(2)** 고유공간의 차원과 대각화의 (1)에 의해 $T$의 고윳값을 빠짐없이 늘어놓은 열 $\mu_1, \dots, \mu_r$이 있다. $T$가 대각화 가능이므로 같은 항목의 (2)에 의해 $r \ge 1$이다. $E_j = \operatorname{Ker}(T - \mu_j\, i_V)$라 하자. 대각화 가능한 사상의 제한의 (2)를 $T$-불변 부분공간 $V$에 쓰면

$$
V = E_1 + \cdots + E_r
$$

이다($V \cap E_j = E_j$). 각 $j$에서 다음을 보인다.

- $E_j$는 $(T + S)$-불변이다. 불변 부분공간 항목의 (1)에 의해 $E_j$는 $T$-불변이고, (1)에 의해 $S$-불변이다. $v \in E_j$이면 $Tv, Sv \in E_j$이고 $E_j$는 부분공간이므로 $(T + S)v = Tv + Sv \in E_j$이다.
- $\dim E_j \ge 1$이고 $(T + S)|_{E_j}$는 대각화 가능이다. $\dim E_j \ge 1$은 (1)에서 보였다. (1)에 의해 $S|_{E_j}$는 대각화 가능이므로, [[diagonalizable-iff-eigenbasis|대각화 가능과 고유벡터로 된 기저]]의 (2)에 의해 모든 항이 $S|_{E_j}$의 고유벡터인 $E_j$의 기저 $b_1, \dots, b_d$가 있다. $b_k$가 속하는 $S|_{E_j}$의 고윳값을 $\nu$라 하면 $b_k \ne 0_V$이고, $b_k \in E_j$이므로 $Tb_k = \mu_j b_k$이며
  $$
  \begin{aligned}
  (T + S)|_{E_j}\, b_k &= Tb_k + Sb_k \\
  &= \mu_j b_k + \nu b_k \\
  &= (\mu_j + \nu)\, b_k
  \end{aligned}
  $$
  이다. 곧 $b_k$는 $(T + S)|_{E_j}$의 고유벡터이고, 같은 항목의 (2)에 의해 $(T + S)|_{E_j}$는 대각화 가능이다.

[[linear-maps-form-a-vector-space|선형사상의 공간]]에 의해 $T + S \in L(V, V)$이다. 대각화 가능한 사상의 제한의 (3)을 사상 $T + S$와 부분공간의 열 $E_1, \dots, E_r$에 쓰면 $T + S$는 대각화 가능이다.
:::

:::exercise[교환하지 않는 두 대각화 가능한 행렬의 합이 대각화 가능하지 않은 예]
$A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 1 \\ 0 & 1 \end{pmatrix}$이라 하자.

1. $A$와 $B$가 대각화 가능임을 보여라.
2. $AB \ne BA$임을 보여라.
3. $A + B$가 대각화 가능하지 않음을 보이고, 문제 4의 (2)에서 가정 $S \circ T = T \circ S$를 뺄 수 없음을 확인하라.
:::

:::solution
대각화 가능은 [[diagonalizable|대각화 가능]]의 것이고, 다항식을 대입한 것은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이다. 행렬의 곱은 [[matrix-product|행렬의 곱]]의 (2)로 계산한다.

**(1)** $A = \operatorname{diag}(1, 0)$은 대각행렬이고, $A = I_2 A I_2^{-1}$이므로 대각화 가능의 (5)에 의해 대각화 가능이다. $BB$의 성분은 $0 \cdot 0 + 1 \cdot 0 = 0$, $0 \cdot 1 + 1 \cdot 1 = 1$, $0$, $0 \cdot 1 + 1 \cdot 1 = 1$이므로 $BB = B$이다. 대입의 (6)의 (iii)과 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $\bigl((X - 0)(X - 1)\bigr)(B) = B(B - I_2) = BB - B = O$이고 $0 \ne 1$이므로, [[diagonalizable-iff-minimal-polynomial-has-distinct-roots|대각화 가능과 최소다항식]]의 (1)의 (ii)와 (4)에 의해 $B$는 대각화 가능이다.

**(2)** $AB$의 첫째 행은 $(1 \cdot 0 + 0 \cdot 0,\ 1 \cdot 1 + 0 \cdot 1) = (0, 1)$이고 둘째 행은 $(0, 0)$이다. $BA$의 첫째 행은 $(0 \cdot 1 + 1 \cdot 0,\ 0) = (0, 0)$이고 둘째 행도 $(0, 0)$이다. $(1, 2)$ 성분이 $1$과 $0$으로 다르므로 $AB \ne BA$이다.

**(3)** $A + B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$은 [[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (2)의 $N$이고 대각화 가능이 아니다. 대각화 가능의 (7)에 의해 $T_A$, $T_B$는 대각화 가능이고 $T_A + T_B = T_{A+B}$([[matrix-vector-product|행렬과 벡터의 곱]]의 (4))는 대각화 가능이 아니다. [[matrix-product|행렬의 곱]]의 (1)에 의해 $T_A \circ T_B = T_{AB}$, $T_B \circ T_A = T_{BA}$이고, $AB \ne BA$이므로 행렬과 벡터의 곱의 (5)에 의해 $T_A \circ T_B \ne T_B \circ T_A$이다. 곧 $V = \mathbb{R}^2$, $T = T_A$, $S = T_B$는 문제 4의 (2)에서 $S \circ T = T \circ S$만 빠진 경우이고, 결론이 성립하지 않는다.
:::

:::exercise[제곱이 대각화 가능하고 그 고윳값이 모두 양수인 사상]
$V$가 유한차원 벡터공간이고 $\dim V \ge 1$이며 $T \in L(V, V)$라 하자.

1. $T^2$이 대각화 가능이고 $T^2$의 고윳값이 모두 양수이면 $T$가 대각화 가능임을 보여라.
2. $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$과 $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$은 제곱이 대각화 가능이지만 자신은 대각화 가능하지 않음을 보여라. 두 경우 제곱의 고윳값은 무엇인가?
:::

:::solution
대각화 가능은 [[diagonalizable|대각화 가능]]의 것이고, 거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]], 다항식을 대입한 것은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이다. 불변 부분공간과 제한한 사상은 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이고, "고윳값을 빠짐없이 늘어놓은 열"은 [[diagonalizable-iff-eigenspace-dimensions|고유공간의 차원과 대각화]]의 것이다.

**(1)** $R = T^2$이라 하자. 고유공간의 차원과 대각화의 (1)에 의해 $R$의 고윳값을 빠짐없이 늘어놓은 열 $c_1, \dots, c_r$이 있고, $R$이 대각화 가능이므로 같은 항목의 (2)에 의해 $r \ge 1$이다. 가정에 의해 모든 $j$에서 $c_j > 0$이다. $W_j = \operatorname{Ker}(R - c_j\, i_V)$라 하면, [[restriction-of-diagonalizable-map|대각화 가능한 사상의 제한]]의 (2)를 $R$과 $R$-불변 부분공간 $V$에 쓴 것에 의해 $V = W_1 + \cdots + W_r$이다. 각 $j$에서 다음을 보인다.

- $W_j$는 $T$-불변이고 $\dim W_j \ge 1$이다. $f_j = X^2 - c_j$라 하면 대입의 (2), (3)의 (i)에 의해 $f_j(T) = T^2 - c_j\, i_V = R - c_j\, i_V$이므로 $W_j = \operatorname{Ker} f_j(T)$이고, [[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (4)에 의해 이것은 $T$-불변이다. 고유공간의 차원과 대각화의 (3)에 의해 $\dim W_j \ge 1$이다.
- $T|_{W_j}$는 대각화 가능이다. [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $s_j = \sqrt{c_j}$는 $0 < s_j$이고 $s_j s_j = c_j$이다. $\mathbb{R}[X]$에서 분배법칙으로 $(X - s_j)(X - (-s_j)) = X^2 - s_j s_j = f_j$이다. 불변 부분공간과 다항식의 (3)의 (ii)에 의해 $f_j(T|_{W_j}) = f_j(T)|_{W_j}$이고, $W_j = \operatorname{Ker} f_j(T)$이므로 이것은 $W_j$ 위의 영사상이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (3)의 (ii)에 의해 $-s_j < 0 < s_j$이므로 $s_j \ne -s_j$이다. [[diagonalizable-iff-minimal-polynomial-has-distinct-roots|대각화 가능과 최소다항식]]의 (1)의 (ii)를 $W_j$, $T|_{W_j}$, 서로 다른 두 실수 $s_j$, $-s_j$에 쓰면 $T|_{W_j}$는 대각화 가능이다.

대각화 가능한 사상의 제한의 (3)을 $T$와 부분공간의 열 $W_1, \dots, W_r$에 쓰면 $T$는 대각화 가능이다.

**(2)** [[matrix-product|행렬의 곱]]의 (2)로 계산하면 $NN = O = \operatorname{diag}(0, 0)$이고, [[polynomial-of-linear-map-examples|다항식 대입의 예]]의 (1)의 (i)에 의해 $J^2 = -I_2 = \operatorname{diag}(-1, -1)$이다. 거듭제곱의 (5)의 (ii)에 의해 $N^2 = NN$이다. 두 제곱은 대각행렬이고, 대각행렬 $D$는 $D = I_2 D I_2^{-1}$이므로 대각화 가능의 (5)에 의해 대각화 가능이다. 대각화 가능의 (4)에 의해 $N^2$의 고윳값은 $0$뿐이고 $J^2$의 고윳값은 $-1$뿐이다. 한편 [[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (3)에 의해 $N$은 대각화 가능이 아니고, 같은 항목의 (1)에 의해 $J$도 대각화 가능이 아니다. 대각화 가능의 (7)과 거듭제곱의 (5)의 (i)($(T_N)^2 = T_{N^2}$)에 의해 $V = \mathbb{R}^2$, $T = T_N$이나 $T = T_J$는 (1)의 가정에서 "양수"만 빠진 경우이고, 결론이 성립하지 않는다.
:::
