---
written_by: Claude
status: reviewed
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 2절 Spectral theorem for self-adjoint and normal operators, 연습문제 2.8 (p.170)"
added: 2026-11-30
---

:::exercise[복소 정사각행렬을 두 에르미트 행렬로 나누기]
$n$이 자연수이고 $A \in M_{n \times n}(\mathbb{C})$라 하자.

$$
\begin{aligned}
H &= 2^{-1}(A + A^*), \\
K &= (2i)^{-1}(A - A^*)
\end{aligned}
$$

로 둔다.

1. $H$와 $K$가 에르미트 행렬이고 $A = H + iK$임을 보여라.
2. $H'$, $K'$이 에르미트 행렬이고 $A = H' + iK'$이면 $H' = H$, $K' = K$임을 보여라. 이것으로 $A$가 에르미트인 것은 정확히 $K = O$일 때임을 보여라.
3. $A = \begin{pmatrix} 1 & 2i \\ 0 & 3 + i \end{pmatrix}$에 대하여 $H$와 $K$를 구하라.
4. $\mathbb{C}^n$에 표준내적을 줄 때, 모든 $z \in \mathbb{C}^n$에서 $\operatorname{Re} \langle Az, z \rangle = \operatorname{Re} \langle Hz, z \rangle$이고 $\langle Hz, z \rangle$는 실수인 복소수임을 보여라. (3)의 $A$와 $z = e_2$로 확인하라.
:::

:::solution
켤레전치와 그 계산 법칙은 [[conjugate-transpose|켤레전치]], 에르미트 행렬은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]]의 것이다. 행렬의 덧셈과 스칼라배의 법칙은 [[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (i)에 의해 $M_{n \times n}(\mathbb{C})$가 $\mathbb{C}$ 위의 벡터공간이라는 것으로 쓰고, 복소수끼리의 계산은 [[complex-field]]의 (1)의 체의 법칙으로 한다. 실수 $2$는 읽는 약속대로 $\iota(2)$이고, [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{2} = 2$이다. 켤레복소수의 (1), (2)에 의해 $\overline{i} = -i$이고 $\overline{2^{-1}} = 2^{-1}$, $\overline{(2i)^{-1}} = (\overline{2i})^{-1} = (-2i)^{-1} = -(2i)^{-1}$이다.

**(1)** 켤레전치의 (2)의 $(A + A')^* = A^* + A'^*$, $(\alpha A)^* = \overline{\alpha} A^*$, $(-A)^* = -A^*$, $(A^*)^* = A$에 의해

$$
\begin{aligned}
H^* &= 2^{-1}(A^* + A) = H, \\
K^* &= -(2i)^{-1}(A^* - A) \\
&= (2i)^{-1}(A - A^*) = K
\end{aligned}
$$

이다. 따라서 에르미트 행렬의 정의에 의해 $H$와 $K$는 에르미트이다. 또 $i(2i)^{-1} = 2^{-1}$이므로

$$
\begin{aligned}
H + iK &= 2^{-1}(A + A^*) \\
&\qquad + 2^{-1}(A - A^*) \\
&= 2^{-1}(2A) = A
\end{aligned}
$$

이다.

**(2)** $A = H' + iK'$이고 $H'^* = H'$, $K'^* = K'$이면 켤레전치의 (2)에 의해 $A^* = H' + \overline{i} K' = H' - iK'$이다. 두 식을 더하고 빼면 $A + A^* = 2H'$, $A - A^* = 2iK'$이므로 $H' = 2^{-1}(A + A^*) = H$이고 $K' = (2i)^{-1}(A - A^*) = K$이다.

$A$가 에르미트이면 $A = A + iO$이고, $A$는 가정에 의해, 영행렬 $O$는 에르미트 행렬의 (6)에 의해 에르미트이므로, 방금 보인 유일성에 의해 $K = O$이다. 거꾸로 $K = O$이면 $A = H$이고 (1)에 의해 에르미트이다.

**(3)** 켤레전치의 (1)에 의해 $A^* = \begin{pmatrix} 1 & 0 \\ -2i & 3 - i \end{pmatrix}$이다. 따라서

$$
\begin{aligned}
A + A^* &= \begin{pmatrix} 2 & 2i \\ -2i & 6 \end{pmatrix}, \\
A - A^* &= \begin{pmatrix} 0 & 2i \\ 2i & 2i \end{pmatrix}
\end{aligned}
$$

이고

$$
H = \begin{pmatrix} 1 & i \\ -i & 3 \end{pmatrix}, \qquad K = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}
$$

이다. 검산하면 $H$의 대각성분 $1$, $3$은 실수이고 $(2, 1)$ 성분 $-i$는 $(1, 2)$ 성분 $i$의 켤레이므로 에르미트 행렬의 (5)의 (ii)에 의해 $H$는 에르미트이고, $K$도 같은 판정으로 에르미트이다. $H + iK = \begin{pmatrix} 1 & i + i \\ -i + i & 3 + i \end{pmatrix} = A$이다.

**(4)** [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (2)에 의해 $Az = Hz + i(Kz)$이고, [[complex-inner-product-space|복소 내적공간]]의 조건 (ii)에 의해

$$
\langle Az, z \rangle = \langle Hz, z \rangle + i \langle Kz, z \rangle
$$

이다. $H$와 $K$가 에르미트이므로 에르미트 행렬의 (3)의 (ii)에서 (iv)로 가면 $\langle Hz, z \rangle$와 $\langle Kz, z \rangle$는 실수인 복소수이다. 그 실수를 $a$, $b$라 하면 $\langle Az, z \rangle = a + bi$이므로 [[complex-field]]의 (4)에 의해 $\operatorname{Re} \langle Az, z \rangle = a$이고, $\operatorname{Re} \langle Hz, z \rangle = \operatorname{Re} \iota(a) = a$이다([[complex-field]]의 (2)의 (ii)).

(3)의 $A$에서 $z = e_2$이면 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (2)에 의해 $\langle Ae_2, e_2 \rangle$는 $Ae_2 = (2i, 3 + i)$의 둘째 값 $3 + i$이고, $\langle He_2, e_2 \rangle = 3$, $\langle Ke_2, e_2 \rangle = 1$이다. 실제로 $3 + i = 3 + 1 \cdot i$이다.
:::

:::exercise[켤레전치가 자신의 부호를 바꾼 행렬의 고윳값]
$n$이 자연수이고 $A \in M_{n \times n}(\mathbb{C})$가 $A^* = -A$를 만족한다고 하자. $\mathbb{C}^n$에는 표준내적을 준다.

1. $iA$가 에르미트 행렬임을 보여라.
2. $\lambda$가 $A$의 고윳값이면 $\operatorname{Re} \lambda = 0$임을 보여라.
3. 모든 $z \in \mathbb{C}^n$에서 $\operatorname{Re} \langle Az, z \rangle = 0$임을 보여라.
4. $B = \begin{pmatrix} i & 1 \\ -1 & 0 \end{pmatrix}$가 $B^* = -B$를 만족함을 보이고, $\det(B - XI_2)$를 구하라. $t$가 $t^2 - t - 1 = 0$인 실수이면 $ti$가 $B$의 고윳값임을 보여라.
:::

:::solution
켤레전치는 [[conjugate-transpose|켤레전치]], 에르미트 행렬은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다. 복소수끼리의 계산은 [[complex-field]]의 (1)의 체의 법칙으로 하고, $ii = -1$은 그 (5)이다.

**(1)** 켤레전치의 (2)와 [[complex-conjugate|켤레복소수]]의 (1)의 $\overline{i} = -i$에 의해 $(iA)^* = \overline{i}\, A^* = (-i)(-A) = iA$이다.

**(2)** $\lambda$에 속하는 고유벡터 $z$를 잡으면 $Az = \lambda z$이고 $z \ne 0$이다([[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)). [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (2)에 의해 $(iA)z = i(Az) = (i\lambda) z$이므로 $i\lambda$는 $iA$의 고윳값이다. (1)과 [[eigenvalues-of-complex-self-adjoint-map|자기수반사상의 고윳값]]의 (4)에 의해 $i\lambda$는 실수인 복소수이고, 그 실수를 $r$라 하면 $i\lambda = r$이다. $(-i)i = 1$이므로 $\lambda = (-i)(i\lambda) = (-r)i = 0 + (-r)i$이고, [[complex-field]]의 (4)에 의해 $\operatorname{Re} \lambda = 0$이다.

**(3)** (1)과 에르미트 행렬의 (3)의 (ii)에서 (iv)로 가면 $\langle (iA)z, z \rangle$는 실수인 복소수이고, 그 실수를 $s$라 하자. [[complex-inner-product-space|복소 내적공간]]의 조건 (ii)에 의해 $\langle (iA)z, z \rangle = i \langle Az, z \rangle$이므로 $\langle Az, z \rangle = (-i)s = 0 + (-s)i$이고, [[complex-field]]의 (4)에 의해 실수부는 $0$이다.

**(4)** 켤레전치의 (1)에 의해 $B^* = \begin{pmatrix} -i & -1 \\ 1 & 0 \end{pmatrix} = -B$이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해

$$
\begin{aligned}
&\det(B - XI_2) \\
&\quad = (i - X)(-X) - (-1) \cdot 1 \\
&\quad = X^2 - iX + 1
\end{aligned}
$$

이다. $t^2 - t - 1 = 0$인 실수 $t$에서 이 다항식에 $ti$를 대입하면

$$
\begin{aligned}
&(ti)^2 - i(ti) + 1 \\
&\quad = -t^2 + t + 1 \\
&\quad = -(t^2 - t - 1) = 0
\end{aligned}
$$

이므로 $ti$는 근이고, [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 (3)에 의해 $B$의 고윳값이다. [[complex-field]]의 (4)에 의해 $\operatorname{Re}(ti) = \operatorname{Re}(0 + ti) = 0$이어서 (2)와 맞는다. 예컨대 $t = 2^{-1}(1 + \sqrt{5})$이면 [[square-root-exists|제곱근의 존재]]의 (1)의 $\sqrt{5}\sqrt{5} = 5$에 의해 $t^2 = 4^{-1}(6 + 2\sqrt{5}) = t + 1$이므로 이런 실수 $t$가 있다.
:::

:::exercise[사상의 고유벡터와 수반사상의 고유벡터]
$V$가 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이고 $T \in L(V, V)$라 하자.

1. 복소수 $\lambda$가 $T$의 고윳값인 것은 정확히 $\overline{\lambda}$가 $T^*$의 고윳값일 때임을 보여라.
2. $Tv = \lambda v$이고 $T^* w = \mu w$이며 $\lambda \ne \overline{\mu}$이면 $\langle v, w \rangle = 0$임을 보여라.
3. 표준내적을 준 $\mathbb{C}^2$에서 $A = \begin{pmatrix} i & 1 \\ 0 & 2 \end{pmatrix}$라 하자. $A$의 고윳값과 $A^*$의 고윳값을 구하고, $e_1$과 $(1, 2 - i)$가 $A$의 고유벡터, $e_2$와 $(2 + i, -1)$이 $A^*$의 고유벡터임을 보여라. 이 네 벡터 사이의 내적 가운데 (2)가 $0$이라고 말하는 것을 확인하고, $\langle e_1, (2 + i, -1) \rangle \ne 0$임을 보여라.
:::

:::solution
수반사상과 그 계산 법칙은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 고윳값과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이고, $\mathbb{C}$-선형사상의 단사와 전사는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다.

**(1)** $S = T - \lambda i_V$라 하자. 수반사상의 (3)의 (v)에 의해 $S^* = T^* - \overline{\lambda}\, i_V$이다. 고윳값의 (1)의 (ii)에 의해 $\lambda$가 $T$의 고윳값인 것은 정확히 $S$가 단사가 아닐 때이다. [[kernel-and-range-of-complex-adjoint|복소 수반사상의 핵과 상]]의 (6)의 첫 문장에 의해 $S$가 단사인 것은 정확히 $S^*$가 전사일 때이므로, 이것은 정확히 $S^* = T^* - \overline{\lambda}\, i_V$가 전사가 아닐 때이다. $V$가 유한차원이므로 다시 고윳값의 (1)의 (ii)에 의해 이것은 정확히 $\overline{\lambda}$가 $T^*$의 고윳값일 때이다.

**(2)** 수반사상의 정의와 [[complex-inner-product-space|복소 내적공간]]의 조건 (ii)와 (1)에 의해

$$
\begin{aligned}
\lambda \langle v, w \rangle &= \langle Tv, w \rangle = \langle v, T^* w \rangle \\
&= \langle v, \mu w \rangle = \overline{\mu} \langle v, w \rangle
\end{aligned}
$$

이다. 따라서 $(\lambda - \overline{\mu}) \langle v, w \rangle = 0$이고, $\lambda - \overline{\mu} \ne 0$이므로 체 $\mathbb{C}$에서 양쪽에 $(\lambda - \overline{\mu})^{-1}$을 곱하면 $\langle v, w \rangle = 0$이다.

**(3)** $A$는 위삼각행렬이므로 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 (4)에 의해 $A$의 고윳값은 정확히 $i$와 $2$이다. [[complex-adjoint-map|수반사상]]의 (4)에 의해 $(T_A)^* = T_{A^*}$이고, 행렬의 고윳값은 그 사상의 고윳값이므로 (1)에 의해 $A^*$의 고윳값은 정확히 $\overline{i} = -i$와 $\overline{2} = 2$이다. [[conjugate-transpose|켤레전치]]의 (1)에 의해 $A^* = \begin{pmatrix} -i & 0 \\ 1 & 2 \end{pmatrix}$이고

$$
\begin{aligned}
Ae_1 &= (i, 0) = i e_1, \\
A(1, 2 - i) &= (2,\ 4 - 2i) \\
&= 2(1, 2 - i), \\
A^* e_2 &= (0, 2) = 2 e_2, \\
A^*(2 + i, -1) &= (1 - 2i,\ i) \\
&= -i(2 + i, -1)
\end{aligned}
$$

이다(마지막 줄은 $-i(2 + i) = 1 - 2i$, $-i \cdot (-1) = i$). 네 벡터는 영벡터가 아니므로 차례로 $i$, $2$에 속하는 $A$의 고유벡터, $2$, $-i$에 속하는 $A^*$의 고유벡터이다.

(2)의 조건 $\lambda \ne \overline{\mu}$를 본다. $e_1$($\lambda = i$)과 $e_2$($\mu = 2$)는 $i \ne 2$이므로 (2)에 의해 직교하고, 실제로 $\langle e_1, e_2 \rangle = 0$이다. $(1, 2 - i)$($\lambda = 2$)와 $(2 + i, -1)$($\mu = -i$, $\overline{\mu} = i$)은 $2 \ne i$이므로 직교하고, 실제로

$$
\begin{aligned}
&\langle (1, 2 - i), (2 + i, -1) \rangle \\
&\quad = 1 \cdot (2 - i) + (2 - i) \cdot (-1) = 0
\end{aligned}
$$

이다. $(1, 2 - i)$($\lambda = 2$)와 $e_2$($\overline{\mu} = 2$)는 $\lambda = \overline{\mu}$이어서 (2)를 쓸 수 없고, 실제로 $\langle (1, 2 - i), e_2 \rangle = 2 - i \ne 0$이다. $e_1$($\lambda = i$)과 $(2 + i, -1)$($\overline{\mu} = i$)도 $\lambda = \overline{\mu}$이어서 (2)를 쓸 수 없고, 실제로 $\langle e_1, (2 + i, -1) \rangle = \overline{2 + i} = 2 - i \ne 0$이다. 또 $A^* e_1 = (-i, 1)$은 $e_1$의 복소수배가 아니므로, $A$의 고유벡터 $e_1$은 $A^*$의 고유벡터가 아니다.
:::

:::exercise[수반사상과 합성한 사상의 고윳값]
$V$, $W$가 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이고 $R \in L(V, W)$이며 $T = R^* \circ R$이라 하자.

1. $T$의 모든 고윳값은 $0$ 이상인 실수 $r$를 옮긴 $\iota(r)$임을 보여라.
2. $0$이 $T$의 고윳값인 것은 정확히 $R$가 단사가 아닐 때임을 보여라.
3. 표준내적을 준 $\mathbb{C}^3$, $\mathbb{C}^2$에서 $R = \begin{pmatrix} 1 & 2 & 0 \\ 0 & i & 1 \end{pmatrix}$이라 하자. $RR^*$와 그 특성다항식을 구하고, $(i, 2)$와 $(-2i, 1)$이 $RR^*$의 고유벡터임을 보여라. 또 $R^* R$이 $0$을 고윳값으로 가짐을 보이고, $0$에 속하는 고유벡터를 하나 들어라.
:::

:::solution
자기수반사상과 에르미트 행렬은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다.

**(1)** 자기수반사상의 (7)에 의해 $T$는 자기수반이고 모든 $x$에서 $\langle Tx, x \rangle = \langle Rx, Rx \rangle$이다. $\lambda$가 $T$의 고윳값이고 $x$가 $\lambda$에 속하는 고유벡터라 하자. [[eigenvalues-of-complex-self-adjoint-map|자기수반사상의 고윳값]]의 (1)에 의해 $\lambda$는 어떤 실수 $r$의 $\iota(r)$이고 $\langle Tx, x \rangle = \lambda \langle x, x \rangle$이다. 노름의 (2)에 의해 $\langle Rx, Rx \rangle = \iota(\lVert Rx \rVert^2)$, $\langle x, x \rangle = \iota(\lVert x \rVert^2)$이므로

$$
\iota(r)\, \iota(\lVert x \rVert^2) = \iota(\lVert Rx \rVert^2)
$$

이고, [[complex-field]]의 (2)에 의해 $\iota$는 단사인 환 준동형이므로 $r \lVert x \rVert^2 = \lVert Rx \rVert^2$이다. $x \ne 0_V$이므로 노름의 (1)에 의해 $0 < \lVert x \rVert$이고 [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (i)에 의해 $0 < \lVert x \rVert^2$이다. $r < 0$이라면 순서의 성질의 (4)의 (iv)에 의해 $r \lVert x \rVert^2 < 0$인데, 순서의 성질의 (5)의 (iii)에 의해 $0 \le \lVert Rx \rVert^2$이어서 순서의 성질의 (1)의 (i)과 어긋난다. 따라서 순서의 성질의 (1)의 (iii)에 의해 $0 \le r$이다.

**(2)** 고윳값의 (1)의 (ii)에 의해 $0$이 $T$의 고윳값인 것은 정확히 $\operatorname{Ker}(T - 0\, i_V) \ne \{0_V\}$일 때이고, $T - 0\, i_V = T$이다. [[kernel-and-range-of-complex-adjoint|복소 수반사상의 핵과 상]]의 (7)에 의해 $\operatorname{Ker} T = \operatorname{Ker}(R^* \circ R) = \operatorname{Ker} R$이므로, 이것은 정확히 $\operatorname{Ker} R \ne \{0_V\}$일 때, 곧 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 $R$가 단사가 아닐 때이다.

**(3)** $R$의 두 행을 $u_1 = (1, 2, 0)$, $u_2 = (0, i, 1)$이라 하면 [[conjugate-transpose|켤레전치]]의 (5)의 (ii)에 의해 $(RR^*)_{j,k} = \langle u_j, u_k \rangle$이다. [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 정의로 $\langle u_1, u_1 \rangle = 1 + 4 = 5$, $\langle u_1, u_2 \rangle = 2 \cdot \overline{i} = -2i$, $\langle u_2, u_1 \rangle = i \cdot \overline{2} = 2i$, $\langle u_2, u_2 \rangle = 1 + 1 = 2$이므로

$$
RR^* = \begin{pmatrix} 5 & -2i \\ 2i & 2 \end{pmatrix}
$$

이고, [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해

$$
\begin{aligned}
&\det(RR^* - XI_2) \\
&\quad = (5 - X)(2 - X) \\
&\qquad - (2i)(-2i) \\
&\quad = X^2 - 7X + 6 \\
&\quad = (X - 1)(X - 6)
\end{aligned}
$$

이다($(2i)(-2i) = -4i^2 = 4$). 또

$$
\begin{aligned}
RR^*(i, 2) &= (5i - 4i,\ -2 + 4) \\
&= (i, 2), \\
RR^*(-2i, 1) &= (-10i - 2i,\ 4 + 2) \\
&= 6(-2i, 1)
\end{aligned}
$$

이므로 $(i, 2)$와 $(-2i, 1)$은 각각 $1$과 $6$에 속하는 $RR^*$의 고유벡터이다. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (5)와 [[complex-adjoint-map|수반사상]]의 (4), (3)의 (iii)에 의해 $T_{RR^*} = T_R \circ T_{R^*} = (T_{R^*})^* \circ T_{R^*}$이므로, 두 고윳값이 $0$ 이상인 실수라는 것은 (1)을 $T_{R^*}$에 쓴 것과 맞는다.

$R(-2, 1, -i) = (-2 + 2,\ i - i) = (0, 0)$이므로 $T_R$은 단사가 아니고, (2)와 수반사상의 (4)의 $(T_R)^* = T_{R^*}$, 행렬과 선형사상의 (5)의 $T_{R^* R} = T_{R^*} \circ T_R$에 의해 $0$은 $R^* R$의 고윳값이다. [[kernel-and-range-of-complex-adjoint|핵과 상]]의 (8)에 의해 $\operatorname{Ker} T_{R^* R} = \operatorname{Ker} T_R$이므로 $(-2, 1, -i)$는 $0$에 속하는 $R^* R$의 고유벡터이다.
:::

:::exercise[불변 부분공간으로의 직교사영과 교환하기]
$V$가 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이고 $E$가 $V$의 부분공간이며 $T \in L(V, V)$라 하자. $\operatorname{proj}_E$는 $V$에서 $E$로의 직교사영이다.

1. $\operatorname{proj}_E \circ T = T \circ \operatorname{proj}_E$이면 $E$는 $T$-불변임을 보여라.
2. $T$가 자기수반이고 $E$가 $T$-불변이면 $\operatorname{proj}_E \circ T = T \circ \operatorname{proj}_E$임을 보여라.
3. 표준내적을 준 $\mathbb{C}^2$에서 $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, $E = \operatorname{span}_{\mathbb{C}}(e_1)$이라 하자. $E$는 $T_A$-불변이지만 $\operatorname{proj}_E \circ T_A \ne T_A \circ \operatorname{proj}_E$임을 보여라. (2)의 어느 가정이 깨져 있는가?
:::

:::solution
직교사영과 $\operatorname{proj}_E$는 [[complex-orthogonal-projection|복소 내적공간의 직교사영]], 직교 여공간은 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]], $T$-불변은 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 것이다. $V$가 유한차원이므로 [[basis-extension-over-a-field|체 위의 기저로 늘리기와 줄이기]]의 (5)에 의해 $E$는 유한차원이고, 직교 여공간의 (3)에 의해 모든 $v$에 $E$로의 직교사영이 있어 $\operatorname{proj}_E$가 정해진다.

**(1)** $e \in E$라 하자. 직교사영의 (4)의 (iii)에 의해 $\operatorname{proj}_E e = e$이므로 $Te = T(\operatorname{proj}_E e) = \operatorname{proj}_E(Te)$이고, 직교사영의 (4)의 (ii)에 의해 이것은 $E$에 속한다. 따라서 $E$는 $T$-불변이다.

**(2)** [[invariant-subspace-and-complex-adjoint|불변 부분공간과 수반사상]]의 (5)의 (i)에 의해 $E^\perp$도 $T$-불변이다. $v \in V$라 하고 $e = \operatorname{proj}_E v$, $f = v - e$로 두면 직교 여공간의 (3)에 의해 $e \in E$, $f \in E^\perp$이다. $T$는 선형이므로 $Tv = Te + Tf$이고, $E$와 $E^\perp$가 $T$-불변이므로 $Te \in E$, $Tf \in E^\perp$이다. $Tv - Te = Tf \in E^\perp$이므로 직교 여공간의 (2)의 마지막 문장에 의해 $Te$는 $Tv$의 $E$로의 직교사영이고, 직교사영의 (1)의 유일성에 의해 $\operatorname{proj}_E(Tv) = Te = T(\operatorname{proj}_E v)$이다. 모든 $v$에서 그러므로 두 사상은 같다.

**(3)** $Ae_1 = e_1$이므로 [[invariant-subspace-over-a-field|불변 부분공간]]의 (1)의 (vi)에 의해 $E$는 $T_A$-불변이다. $v = (v_1, v_2)$이면 $v_1 e_1 \in E$이고 $v - v_1 e_1 = v_2 e_2$는 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (2)에 의해 $e_1$과 직교하므로, [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]의 (4)에 의해 $E$와 직교한다. 따라서 직교사영의 정의에 의해 $\operatorname{proj}_E v = v_1 e_1$이다. 그러면

$$
\begin{aligned}
\operatorname{proj}_E(Ae_2) &= \operatorname{proj}_E(1, 1) = e_1, \\
A(\operatorname{proj}_E e_2) &= A\,0 = 0
\end{aligned}
$$

이므로 두 사상은 $e_2$에서 값이 다르다. $A$의 $(2, 1)$ 성분 $0$이 $(1, 2)$ 성분 $1$의 켤레가 아니므로 [[complex-self-adjoint-map|에르미트 행렬]]의 (5)의 (ii)에 의해 $A$는 에르미트가 아니고, 그 (3)에 의해 $T_A$는 자기수반이 아니다. 깨진 가정은 "$T$가 자기수반"이다. 실제로 $E^\perp = \operatorname{span}_{\mathbb{C}}(e_2)$인데 $Ae_2 = (1, 1)$은 $e_2$의 복소수배가 아니어서 $E^\perp$는 $T_A$-불변이 아니다.
:::

:::exercise[성분이 실수인 벡터마다 실수가 되는 값 ⟨Az, z⟩]
표준내적을 준 $\mathbb{C}^2$에서 $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이라 하자.

1. 모든 실수 $x_1$, $x_2$에서 $z = (x_1, x_2)$이면 $\langle Az, z \rangle$가 실수인 복소수임을 보여라. 특히 표준기저의 두 벡터에서 그렇다.
2. $\langle Az, z \rangle$가 실수가 아닌 $z \in \mathbb{C}^2$를 하나 들고, $A$가 에르미트가 아님을 보여라.
3. 에르미트 행렬의 판정 "모든 $z \in \mathbb{C}^n$에서 $\langle Az, z \rangle$가 실수"에서 $z$를 성분이 실수인 벡터로만 줄이면 판정이 되지 않는다는 것을 (1), (2)로 설명하라.
:::

:::solution
표준내적은 [[standard-complex-inner-product|ℂⁿ 의 표준내적]], 에르미트 행렬은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]]의 것이다. 실수는 읽는 약속대로 $\iota$로 옮겨 읽는다.

**(1)** $z = (z_1, z_2)$이면 $Az = (z_2, 0)$이고 표준내적의 정의에 의해 $\langle Az, z \rangle = z_2 \overline{z_1}$이다. $z_1 = x_1$, $z_2 = x_2$가 실수이면 [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{x_1} = x_1$이고, [[complex-field]]의 (2)에 의해 $x_2 x_1$은 실수 $x_2 x_1$을 옮긴 것이므로 실수인 복소수이다. 특히 $e_1$, $e_2$에서는 값이 $0$이다.

**(2)** $z = (1, i)$이면 $\langle Az, z \rangle = i \cdot \overline{1} = i$이고, [[complex-field]]의 (4)에 의해 $\operatorname{Im} i = 1 \ne 0$이므로 실수가 아니다. 따라서 에르미트 행렬의 (3)의 (iv)가 성립하지 않으므로 $A$는 에르미트가 아니다. 성분으로 보아도 $(2, 1)$ 성분 $0$이 $(1, 2)$ 성분 $1$의 켤레가 아니다(에르미트 행렬의 (5)의 (ii)).

**(3)** (1)에 의해 $A$는 성분이 실수인 모든 $z$에서, 특히 정규직교 기저 $e_1$, $e_2$의 두 벡터에서 $\langle Az, z \rangle$가 실수인 값을 내지만, (2)에 의해 에르미트가 아니다. 따라서 에르미트 행렬의 (3)의 (iv)의 "모든 $z \in \mathbb{C}^n$"을 성분이 실수인 $z$로 줄인 조건은 에르미트이기 위한 충분조건이 아니다. 판정에는 (2)의 $z = (1, i)$처럼 성분이 실수가 아닌 벡터도 들어가야 한다.
:::
