---
written_by: Claude
status: reviewed
sources: []
added: 2026-11-30
---

:::exercise[ℤ₇ 위의 2 × 2 행렬의 역행렬과 일차방정식]
$F = \mathbb{Z}_7$이라 하고, $F$ 위의 두 행렬

$$
\begin{aligned}
A &= \begin{pmatrix} [2] & [1] \\ [3] & [4] \end{pmatrix}, \\
B &= \begin{pmatrix} [5] & [4] \\ [5] & [6] \end{pmatrix}
\end{aligned}
$$

을 생각하자.

1. $AB$를 계산하고, $A$가 가역이며 $A^{-1} = B$임을 보여라.
2. $Ax = ([1], [2])$인 $x \in F^2$이 정확히 하나 있음을 보이고, 그것을 구하라.
:::

:::solution
$7$의 양의 약수는 $1$과 $7$뿐이므로 $7$은 [[prime-number|소수]]이고, [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 $\mathbb{Z}_7$은 체이다. $\mathbb{Z}_7$의 계산은 [[integers-modulo-n|법 n의 정수]]의 (2)의 $[a] + [b] = [a + b]$, $[a][b] = [ab]$로 하고, 두 정수의 차가 $7$의 배수이면 두 동치류는 같다(예컨대 $15 - 1 = 2 \cdot 7$이므로 $[15] = [1]$). 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의 $(AB)_{j,k} = \sum_{l=1}^{2} a_{j,l} b_{l,k}$와 $(Ax)_j = \sum_{k=1}^{2} a_{j,k} x_k$로 계산한다.

**(1)** $AB$의 $(1,1)$, $(1,2)$, $(2,1)$, $(2,2)$ 성분은 차례로

$$
\begin{aligned}
[2][5] + [1][5] &= [15] = [1], \\
[2][4] + [1][6] &= [14] = [0], \\
[3][5] + [4][5] &= [35] = [0], \\
[3][4] + [4][6] &= [36] = [1]
\end{aligned}
$$

이다($14 = 2 \cdot 7$, $35 = 5 \cdot 7$, $36 - 1 = 5 \cdot 7$). 따라서 $AB = I_2$이다. [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)의 마지막 문장에 의해 $A$는 가역이고 $B = A^{-1}$이다.

**(2)** $b = ([1], [2])$로 두자. $x$가 $Ax = b$를 만족하면, 곱의 결합법칙(환 위의 행렬의 곱과 전치의 (3))과 그 항목의 (1)의 $I_2 x = x$, 그리고 가역행렬의 (1)의 $A^{-1}A = I_2$에 의해

$$
x = I_2 x = (BA)x = B(Ax) = Bb
$$

이다. 거꾸로 $x = Bb$이면 같은 이유로 $Ax = A(Bb) = (AB)b = I_2 b = b$이다. 따라서 $Ax = b$인 $x$는 $Bb$ 하나뿐이고, 그 값은

$$
\begin{aligned}
(Bb)_1 &= [5][1] + [4][2] = [13] = [6], \\
(Bb)_2 &= [5][1] + [6][2] = [17] = [3]
\end{aligned}
$$

이다($13 - 6 = 7$, $17 - 3 = 2 \cdot 7$). 곧 $x = ([6], [3])$이다. 검산하면 $(Ax)_1 = [2][6] + [1][3] = [15] = [1]$이고 $(Ax)_2 = [3][6] + [4][3] = [30] = [2]$이다($30 - 2 = 4 \cdot 7$).
:::

:::exercise[성분에 1 ± i 가 있는 2 × 2 복소 행렬의 대각화와 1차원 불변 부분공간]
복소 행렬

$$
\begin{aligned}
A &= \begin{pmatrix} 2 & 1 + i \\ 1 - i & 1 \end{pmatrix}, \\
Q &= \begin{pmatrix} 1 + i & 1 \\ 1 & -1 + i \end{pmatrix}
\end{aligned}
$$

과

$$
P = 3^{-1} \begin{pmatrix} 1 - i & 1 \\ 1 & -1 - i \end{pmatrix}
$$

를 생각하자($3 = 1 + 1 + 1$은 $\mathbb{C}$의 원소이다). $T = T_A : \mathbb{C}^2 \to \mathbb{C}^2$이다.

1. $QP = I_2$임을 보이고, $Q$가 가역이며 그 열 $(1 + i, 1)$, $(1, -1 + i)$가 $\mathbb{C}^2$의 기저임을 보여라.
2. 이 기저를 $\mathcal{B}$라 할 때 $[T]_{\mathcal{B}} = PAQ$를 계산하라.
3. $A$의 고윳값이 정확히 $3$과 $0$임을 보이고, 각 고윳값에 속하는 고유벡터를 모두 구하라.
4. $\mathbb{C}^2$의 부분공간 가운데 차원이 $1$이고 $T$-불변인 것을 모두 구하라.
:::

:::solution
행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의로 성분마다 계산하고, 복소수의 계산은 [[complex-field]]의 (1)의 체 $\mathbb{C}$에서 한다. $(1 + i)(1 - i) = 2$, $(1 + i)(-1 + i) = -2$, $(-1 + i)(-1 - i) = 2$이다. $3 \ne 0$이므로 $3^{-1}$이 있다. 고윳값과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다. $P$의 정의에서 $3^{-1}$ 뒤의 행렬을 $Q'$으로 쓰면 $P = 3^{-1}Q'$이다.

**(1)** $QQ'$의 성분은 $(1,1)$: $(1 + i)(1 - i) + 1 = 3$, $(1,2)$: $(1 + i) + (-1 - i) = 0$, $(2,1)$: $(1 - i) + (-1 + i) = 0$, $(2,2)$: $1 + (-1 + i)(-1 - i) = 3$이므로 $QQ' = 3I_2$이다. 곱의 (4)의 $Q(cB) = c(QB)$에 의해 $QP = 3^{-1}(QQ') = 3^{-1}(3I_2) = I_2$이다. [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)의 마지막 문장에 의해 $Q$는 가역이고 $Q^{-1} = P$이며, 같은 항목의 (2)에 의해 $Q$의 열은 $\mathbb{C}^2$의 기저이다.

**(2)** $A(1 + i, 1) = (2(1 + i) + (1 + i),\ (1 - i)(1 + i) + 1) = (3 + 3i,\ 3)$이고 $A(1, -1 + i) = (2 + (1 + i)(-1 + i),\ (1 - i) + (-1 + i)) = (0, 0)$이므로, 곱의 (1)의 "$AB$의 $k$번째 열은 $A\mathbf{b}_k$"에 의해

$$
AQ = \begin{pmatrix} 3 + 3i & 0 \\ 3 & 0 \end{pmatrix}
$$

이다. $Q'(AQ)$의 성분은 $(1,1)$: $(1 - i)(3 + 3i) + 3 = 6 + 3 = 9$, $(2,1)$: $(3 + 3i) + (-1 - i)3 = 0$이고 둘째 열은 $0$이다. 곱의 (4)에 의해 $PAQ = 3^{-1}(Q'AQ) = \operatorname{diag}(3, 0)$이고, [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (8)에 의해 $[T]_{\mathcal{B}} = Q^{-1}AQ = \operatorname{diag}(3, 0)$이다.

**(3)** $D = \operatorname{diag}(3, 0)$으로 두면 (2)에서 $D = Q^{-1}AQ$이다. 고윳값의 (7)에 의해 $D$와 $A$의 고윳값은 같고, (8)에 의해 $D$의 고윳값은 정확히 $3$과 $0$이다. 고윳값의 (2)에 의해 $x = (x_1, x_2)$가 $\lambda$에 속하는 고유벡터인 것은 정확히 $x \ne 0$이고 $Ax = \lambda x$일 때이다. $Ax = (2x_1 + (1 + i)x_2,\ (1 - i)x_1 + x_2)$이다.

$\lambda = 3$이면 두 등식은 $(1 + i)x_2 = x_1$과 $(1 - i)x_1 = 2x_2$이다. 첫째 식이 성립하면 둘째 식의 왼쪽은 $(1 - i)(1 + i)x_2 = 2x_2$이어서 둘째 식도 성립한다. 따라서 두 등식은 정확히 $x_1 = (1 + i)x_2$일 때 성립하고, $3$에 속하는 고유벡터는 $0$이 아닌 복소수 $c$에 대한 $c(1 + i, 1)$ 전체이다.

$\lambda = 0$이면 두 등식은 $2x_1 + (1 + i)x_2 = 0$과 $(1 - i)x_1 + x_2 = 0$이다. 둘째 식은 $x_2 = (-1 + i)x_1$이고, 이것을 첫째 식에 넣으면 $2x_1 + (1 + i)(-1 + i)x_1 = 2x_1 - 2x_1 = 0$이 되어 성립한다. 따라서 두 등식은 정확히 $x_2 = (-1 + i)x_1$일 때 성립하고, $0$에 속하는 고유벡터는 $c \ne 0$인 $c(1, -1 + i)$ 전체이다.

**(4)** $E$가 차원이 $1$인 $T$-불변 부분공간이라 하자. [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $E$에는 길이 $1$인 기저 $v$가 있다. 기저의 정의에 의해 $E = \operatorname{span}_{\mathbb{C}}(v)$이고, [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)에 의해 $v \ne 0$이다. [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 (1)의 (iv)에 의해 $v$는 $T$의 고유벡터이고, (3)에 의해 $c \ne 0$인 $c$에 대하여 $v = c(1 + i, 1)$이거나 $v = c(1, -1 + i)$이다. 생성과 일차독립의 (2)의 (iii)에 의해 $\operatorname{span}_{\mathbb{C}}(c(1 + i, 1)) = \operatorname{span}_{\mathbb{C}}((1 + i, 1))$이다($c(1 + i, 1)$은 $(1 + i, 1)$의 일차결합이고, $(1 + i, 1) = c^{-1}(c(1 + i, 1))$은 $c(1 + i, 1)$의 일차결합이다). $(1, -1 + i)$에 대해서도 같다. 거꾸로 두 벡터는 고유벡터이므로 같은 (1)의 (iv)에 의해 그 생성은 $T$-불변이고, 길이 $1$인 기저를 가지므로 차원이 $1$이다. 두 생성은 서로 다르다. 같다면 $(1, -1 + i) = c(1 + i, 1)$인 $c$가 있어 둘째 값에서 $c = -1 + i$이고 첫째 값에서 $1 = (-1 + i)(1 + i) = -2$가 되기 때문이다. 따라서 구하는 부분공간은 $\operatorname{span}_{\mathbb{C}}((1 + i, 1))$과 $\operatorname{span}_{\mathbb{C}}((1, -1 + i))$ 둘뿐이다.
:::

:::exercise[대각성분이 서로 다른 대각행렬과 교환하는 행렬]
$F$가 체이고 $n$이 자연수이며, $\lambda_1, \dots, \lambda_n$이 서로 다른 $F$의 원소의 열이라 하자. $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이다.

1. $A \in M_{n \times n}(F)$에 대하여 $AD = DA$인 것은 정확히 $A$가 대각행렬일 때임을 보여라.
2. "서로 다른"이라는 가정을 빼면 (1)이 거짓이 되는 $D$를 $n = 2$에서 하나 들어라.
:::

:::solution
대각행렬과 $\operatorname{diag}$는 [[matrix-over-a-ring|환 위의 행렬]]의 (4)의 것이고, $D$의 $(l, k)$ 성분 $D_{l,k}$는 $l = k$이면 $\lambda_k$, $l \ne k$이면 $0$이다. 서로 다른 열은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다. 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의로 계산한다.

**성분 계산.** $j, k \in \{1, \dots, n\}$이라 하자. 합 $(AD)_{j,k} = \sum_{l=1}^{n} a_{j,l} D_{l,k}$에서 $l \ne k$인 항은 [[ring-basic-properties|환의 기본 성질]]의 (1)에 의해 $a_{j,l} \cdot 0 = 0$이므로, [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (v)에 의해

$$
(AD)_{j,k} = a_{j,k} \lambda_k
$$

이다. 같은 이유로 $(DA)_{j,k} = \sum_{l=1}^{n} D_{j,l} a_{l,k} = \lambda_j a_{j,k}$이다.

**(1)** $AD = DA$라 하자. $j \ne k$이면 위의 계산과 $F$의 곱셈의 교환법칙, 분배법칙(환의 기본 성질의 (4))에 의해 $0 = a_{j,k}\lambda_k - \lambda_j a_{j,k} = a_{j,k}(\lambda_k - \lambda_j)$이다. 열이 서로 다르므로 $\lambda_k - \lambda_j \ne 0$이고, 체는 정역이므로([[field|가역원과 체]]의 (3), [[integral-domain|영인자와 정역]]의 정의) $a_{j,k} = 0$이다. 따라서 $A$는 대각행렬이다.

거꾸로 $A$가 대각행렬이라 하자. $j \ne k$이면 $a_{j,k} = 0$이므로 $(AD)_{j,k} = 0 \cdot \lambda_k = 0$이고 $(DA)_{j,k} = \lambda_j \cdot 0 = 0$이다. $j = k$이면 곱셈의 교환법칙에 의해 $(AD)_{k,k} = a_{k,k}\lambda_k = \lambda_k a_{k,k} = (DA)_{k,k}$이다. 환 위의 행렬의 (2)의 (ii)에 의해 $AD = DA$이다.

**(2)** $D = \operatorname{diag}(1, 1) = I_2$로 두면 $\lambda_1 = \lambda_2$이다. 곱의 (4)에 의해 모든 $A \in M_{2 \times 2}(F)$에서 $AI_2 = A = I_2 A$이다. 그런데 $(1, 2)$ 성분이 $1$이고 나머지가 $0$인 행렬은 대각행렬이 아니다(환의 기본 성질의 (7)에 의해 $1 \ne 0$). 따라서 이 $D$에서 (1)의 "정확히 ~일 때"의 앞 방향이 거짓이다.
:::

:::exercise[두 불변 부분공간의 합과 교집합]
$F$가 체이고 $V$가 $F$ 위의 벡터공간이며 $T \in L(V, V)$라 하자.

1. $E_1$, $E_2$가 $V$의 $T$-불변 부분공간이면 $E_1 + E_2$와 $E_1 \cap E_2$도 $T$-불변임을 보여라.
2. $v_1$, $v_2$가 $T$의 고유벡터이면(속하는 고윳값은 같아도 되고 달라도 된다) $\operatorname{span}_F(v_1, v_2)$가 $T$-불변임을 보여라.
:::

:::solution
$T$-불변은 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 것이고, 합 $E_1 + E_2$는 [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 것이다. $T$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 뜻에서 선형사상이다.

**(1)** 부분공간의 합과 교집합의 (1), (2)에 의해 $E_1 \cap E_2$와 $E_1 + E_2$는 $V$의 부분공간이다.

$x \in E_1 \cap E_2$이면 $x \in E_1$이고 $E_1$이 $T$-불변이므로 $Tx \in E_1$이며, 같은 이유로 $Tx \in E_2$이다. 따라서 $Tx \in E_1 \cap E_2$이다.

$x \in E_1 + E_2$이면 합의 정의에 의해 $x = u + w$인 $u \in E_1$, $w \in E_2$가 있다. $T$의 선형성에 의해 $Tx = Tu + Tw$이고, $Tu \in E_1$, $Tw \in E_2$이므로 다시 합의 정의에 의해 $Tx \in E_1 + E_2$이다.

**(2)** $v_k$는 고유벡터이므로 $v_k \ne 0_V$이고, 불변 부분공간의 (1)의 (iv)에 의해 $\operatorname{span}_F(v_1)$과 $\operatorname{span}_F(v_2)$는 $T$-불변이다. 부분공간의 합과 교집합의 (3)을 길이 $1$인 두 열에 쓰면 $\operatorname{span}_F(v_1, v_2) = \operatorname{span}_F(v_1) + \operatorname{span}_F(v_2)$이고, (1)에 의해 이것은 $T$-불변이다.
:::

:::exercise[교환하는 사상과 1차원 고유공간]
$F$가 체이고 $V$가 $F$ 위의 벡터공간이며 $S, T \in L(V, V)$가 $S \circ T = T \circ S$를 만족한다고 하자. $\lambda \in F$이고, 고유공간 $E = \operatorname{Ker}(T - \lambda i_V)$가 유한차원이며 $\dim_F E = 1$이라 하자.

1. $(T - \lambda i_V) \circ S = S \circ (T - \lambda i_V)$임을 보이고, $E$가 $S$-불변임을 보여라.
2. $\lambda$에 속하는 $T$의 모든 고유벡터는 $S$의 고유벡터임을 보여라.
3. $V = F^2$, $T = i_V$, $S = T_N$, $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이면 $S \circ T = T \circ S$이고 $(1, 1)$은 $1$에 속하는 $T$의 고유벡터이지만 $S$의 고유벡터가 아님을 보여라. 이 예에서 어느 가정이 깨져 있는가?
:::

:::solution
$L(V, V)$의 연산, $i_V$, $T_N$은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, 고윳값, 고유벡터, 고유공간은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 불변은 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 것이다. $T - \lambda i_V$는 $T + (-(\lambda i_V))$이고, $L(V, V)$는 그 항목의 (1)에 의해 벡터공간이므로 [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (iii)에 의해 $-(\lambda i_V) = (-\lambda) i_V$이다.

**(1)** 체 위의 행렬과 선형사상의 (2)의 (i), (ii), (iii)에 의해

$$
\begin{aligned}
&(T - \lambda i_V) \circ S \\
&\quad = T \circ S + ((-\lambda) i_V) \circ S \\
&\quad = T \circ S + (-\lambda)(i_V \circ S) \\
&\quad = T \circ S + (-\lambda) S
\end{aligned}
$$

이고, 같은 번호에 의해 $S \circ (T - \lambda i_V) = S \circ T + (-\lambda)(S \circ i_V) = S \circ T + (-\lambda) S$이다. $S \circ T = T \circ S$이므로 두 값은 같다. 이제 불변 부분공간의 (1)의 (ii)를 그 항목의 $S$ 자리에 $T - \lambda i_V$를, $T$ 자리에 $S$를 넣어 쓰면, $\operatorname{Ker}(T - \lambda i_V) = E$는 $S$-불변이다.

**(2)** $v$가 $\lambda$에 속하는 $T$의 고유벡터라 하자. 고윳값의 (1)의 (i)에 의해 $v \in E$이고 $v \ne 0_V$이다. [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (2)의 (ii)에 의해 $\operatorname{span}_F(v) \subseteq E$이고, 같은 항목의 (3)의 (iii)에 의해 길이 $1$인 열 $v$는 일차독립이므로 $\operatorname{span}_F(v)$의 기저이며, [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $\dim_F \operatorname{span}_F(v) = 1$이다. [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)의 둘째 문장(유한차원인 $E$와 그 부분공간 $\operatorname{span}_F(v)$)에 의해 $\operatorname{span}_F(v) = E$이다. (1)에 의해 $\operatorname{span}_F(v)$는 $S$-불변이고, 불변 부분공간의 (1)의 (iv)에 의해 $v$는 $S$의 고유벡터이다.

**(3)** 체 위의 행렬과 선형사상의 (2)의 (iii)에 의해 $S \circ i_V = S = i_V \circ S$이다. $T(1, 1) = (1, 1) = 1 \cdot (1, 1)$이고 $(1, 1) \ne 0$이므로 $(1, 1)$은 $1$에 속하는 $T$의 고유벡터이다. 한편 $S(1, 1) = N(1, 1) = (1, 0)$이다. $(1, 0) = c(1, 1)$인 $c \in F$가 있다면 둘째 값에서 $0 = c$, 첫째 값에서 $1 = c$가 되어 단위원을 갖는 환에서 $1 \ne 0$인 것([[ring-basic-properties|환의 기본 성질]]의 (7))과 어긋나므로, $(1, 1)$은 $S$의 고유벡터가 아니다. 이 예에서 고유공간은 $\operatorname{Ker}(i_V - 1 \cdot i_V) = \operatorname{Ker} o = F^2$이고 그 차원은 $2$이므로, $\dim_F E = 1$이라는 가정이 깨져 있다.
:::

:::exercise[핵과 상이 영벡터만 공유하는 사상]
$F$가 체이고 $V$가 $F$ 위의 유한차원 벡터공간이며 $T \in L(V, V)$라 하자. $K = \operatorname{Ker} T$, $R = \operatorname{Ran} T$로 쓴다.

1. $K \cap R = \{0_V\}$인 것은 정확히 $K + R = V$일 때임을 보여라.
2. $T \circ T = T$이면 $K \cap R = \{0_V\}$이고 $K + R = V$임을 보여라.
:::

:::solution
$\operatorname{Ker}$, $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 합과 교집합은 [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]], 계수와 퇴화차수는 [[rank-nullity-over-a-field|체 위의 차원 정리]], 불변과 제한한 사상은 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 것이다. 선형사상과 핵의 (2)에 의해 $K$와 $R$는 $V$의 부분공간이고, 차원 정리의 (1)에 의해 둘 다 유한차원이다.

**(1)** ($K \cap R = \{0_V\}$이면 $K + R = V$) 차원 정리의 (2)의 (i)에 의해 $\dim_F K + \dim_F R = \dim_F V$이다. 부분공간의 합과 교집합의 (6)에 의해 $K + R = V$이다.

($K + R = V$이면 $K \cap R = \{0_V\}$) 불변 부분공간의 (1)의 (iii)에 의해 $R$는 $T$-불변이고, (3)의 (i)에 의해 $T|_R \in L(R, R)$이다. $T|_R : R \to R$가 전사임을 보이자. $y \in R$이면 $y = Tv$인 $v \in V$가 있고, $V = K + R$이므로 $v = k + r$인 $k \in K$, $r \in R$가 있다. 그러면

$$
y = Tk + Tr = 0_V + Tr = T|_R\, r
$$

이다. 따라서 $T|_R$는 전사이다. $R$는 유한차원이므로 차원 정리의 (4)의 (iii)을 $T|_R : R \to R$에 쓰면 $\operatorname{rank} T|_R = \dim_F R$이고, 같은 (4)의 (ii)에 의해 $T|_R$는 단사이다. 이제 $y \in K \cap R$이면 $T|_R\, y = Ty = 0_V = T|_R\, 0_V$이므로 $y = 0_V$이다. 곧 $K \cap R = \{0_V\}$이다.

**(2)** $y \in K \cap R$라 하자. $y \in R$이므로 $y = Tv$인 $v \in V$가 있고, $y \in K$이므로 $Ty = 0_V$이다. $T \circ T = T$이므로

$$
\begin{aligned}
y &= Tv = (T \circ T)v \\
&= T(Tv) = Ty = 0_V
\end{aligned}
$$

이다. 따라서 $K \cap R = \{0_V\}$이고, (1)에 의해 $K + R = V$이다.
:::

:::exercise[교환하지 않는 두 사상에서 불변이 아닌 핵과 상]
$F$가 체이고 $V = F^2$이며, $S = T_D$, $T = T_P$,

$$
D = \operatorname{diag}(1, 0), \qquad P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}
$$

이라 하자. $S \circ T \ne T \circ S$이고, $\operatorname{Ker} S$와 $\operatorname{Ran} S$가 둘 다 $T$-불변이 아님을 보여라. 이것으로 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 (1)의 (ii)에서 $S \circ T = T \circ S$라는 가정을 뺄 수 없음을 설명하라.
:::

:::solution
$T_D$, $T_P$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, 곱 $Dx$, $Px$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의로 계산한다. $x = (x_1, x_2) \in F^2$이면 $Sx = (x_1, 0)$이고 $Tx = (x_2, x_1)$이다. $e_1 = (1, 0)$, $e_2 = (0, 1)$이고, [[ring-basic-properties|환의 기본 성질]]의 (7)에 의해 체에서 $1 \ne 0$이다.

**교환하지 않는다.** $(S \circ T)e_1 = S(0, 1) = (0, 0)$이고 $(T \circ S)e_1 = T(1, 0) = (0, 1)$이다. 두 값의 둘째 값이 $0$과 $1$로 다르므로 $S \circ T \ne T \circ S$이다.

**핵.** $Sx = 0$인 것은 정확히 $x_1 = 0$일 때이므로 $e_2 \in \operatorname{Ker} S$이다. 그런데 $Te_2 = (1, 0) = e_1$이고 $Se_1 = e_1 \ne 0$이므로 $Te_2 \notin \operatorname{Ker} S$이다. 따라서 $\operatorname{Ker} S$는 $T$-불변이 아니다.

**상.** $Se_1 = e_1$이므로 $e_1 \in \operatorname{Ran} S$이다. 모든 $x$에서 $Sx$의 둘째 값은 $0$이므로 $\operatorname{Ran} S$의 원소는 둘째 값이 $0$이다. 그런데 $Te_1 = e_2$의 둘째 값은 $1 \ne 0$이므로 $Te_1 \notin \operatorname{Ran} S$이다. 따라서 $\operatorname{Ran} S$도 $T$-불변이 아니다.

**가정이 필요한 까닭.** 위의 $S$와 $T$는 $L(F^2, F^2)$의 원소인데, $S$의 핵과 상이 둘 다 $T$-불변이 아니다. 따라서 "모든 $S, T \in L(V, V)$에서 $\operatorname{Ker} S$와 $\operatorname{Ran} S$는 $T$-불변이다"는 거짓이고, (1)의 (ii)의 결론은 교환한다는 가정 없이는 얻을 수 없다.
:::
