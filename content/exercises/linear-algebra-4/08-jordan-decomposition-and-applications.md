---
written_by: Claude
status: reviewed
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 2절 Spectral theorem for self-adjoint and normal operators, Theorem 2.4 의 증명(위삼각인 정규행렬은 대각행렬이다, p.168), 연습문제 2.1 a), 2.14 (p.169–170)"
added: 2026-11-28
---

:::exercise[멱영행렬에 2I₃ 을 더한 한 3 × 3 행렬의 거듭제곱]
다음 행렬을 생각하고 $N = A - 2I_3$이라 하자.

$$
A = \begin{pmatrix} 1 & 1 & 0 \\ -2 & 3 & 1 \\ -1 & 1 & 2 \end{pmatrix}
$$

1. $N^2$과 $N^3$을 계산해 $N^3 = O$이고 $N^2 \ne O$임을 보여라.
2. $k \ge 2$이면 $A^k = 2^{k-2}\bigl(4I_3 + 2k\,N + C(k, 2)\,N^2\bigr)$임을 보이고, $A^5$를 구하라.
3. $A$가 대각화 가능이 아님을 보여라.
:::

:::solution
거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이고, 이항계수 $C(k, j)$는 [[binomial-coefficient|이항계수]]의 것이며, 대각화 가능은 [[diagonalizable|대각화 가능]]의 것이다. 행렬의 곱은 [[matrix-product|행렬의 곱]]의 (2)로 성분마다 계산한다.

**(1)** $N = \begin{pmatrix} -1 & 1 & 0 \\ -2 & 1 & 1 \\ -1 & 1 & 0 \end{pmatrix}$이다. 거듭제곱의 (5)의 (ii)에 의해 $N^2 = NN$이고, 성분마다 곱하면

$$
N^2 = \begin{pmatrix} -1 & 0 & 1 \\ -1 & 0 & 1 \\ -1 & 0 & 1 \end{pmatrix}
$$

이다. 예컨대 첫째 행은 $\bigl((-1)(-1) + 1 \cdot (-2) + 0,\ (-1) \cdot 1 + 1 \cdot 1 + 0,\ 0 + 1 \cdot 1 + 0\bigr) = (-1, 0, 1)$이다. $N^2 \ne O$이다. $N^3 = N^2 N$의 각 행은 $(-1, 0, 1)$과 $N$의 각 열의 곱이고, $N$의 열 $(-1, -2, -1)$, $(1, 1, 1)$, $(0, 1, 0)$에 대하여 $1 - 1 = 0$, $-1 + 1 = 0$, $0 + 0 = 0$이므로 $N^3 = O$이다.

**(2)** $A = 2I_3 + N$이다. [[powers-of-jordan-blocks|조르당 블록의 거듭제곱]]의 (2)의 행렬에 관한 문장을 $\lambda = 2$, $m = 3$에 쓰면, $N^3 = O$이고 $k \ge 2 = m - 1$이므로

$$
\begin{aligned}
A^k &= \sum_{j=0}^{2} C(k, j)\, 2^{k-j} N^j \\
&= 2^k I_3 + C(k, 1)\, 2^{k-1} N \\
&\quad + C(k, 2)\, 2^{k-2} N^2
\end{aligned}
$$

이다($N^0 = I_3$, $N^1 = N$은 거듭제곱의 정의와 (5)의 (ii)). 이항계수의 (2)에 의해 $C(k, 0) = 1$, $C(k, 1) = k$이고, [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (i)에 의해 $2^k = 2^{k-2} \cdot 4$, $2^{k-1} = 2^{k-2} \cdot 2$이므로 $A^k = 2^{k-2}\bigl(4I_3 + 2k\,N + C(k, 2)\,N^2\bigr)$이다.

$k = 5$이면 이항계수의 (4)에 의해 $2 \cdot C(5, 2) = 5 \cdot C(4, 1) = 20$이므로 $C(5, 2) = 10$이고

$$
\begin{aligned}
A^5 &= 8\,(4I_3 + 10N + 10N^2) \\
&= \begin{pmatrix} -128 & 80 & 80 \\ -240 & 112 & 160 \\ -160 & 80 & 112 \end{pmatrix}
\end{aligned}
$$

이다. 예컨대 $(1, 1)$ 성분은 $8(4 - 10 - 10) = -128$이고 $(2, 3)$ 성분은 $8(10 \cdot 1 + 10 \cdot 1) = 160$이다.

**(3)** $A$가 대각화 가능이라 하자. 대각화 가능의 (5)에 의해 가역 $S$와 대각행렬 $\Lambda$가 있어 $A = S\Lambda S^{-1}$이다. [[matrix-product-properties|행렬 곱의 성질]]의 (3), (4)에 의해 $S(2I_3)S^{-1} = 2SS^{-1} = 2I_3$이고, 같은 항목의 (2)에 의해 $N = A - 2I_3 = S(\Lambda - 2I_3)S^{-1}$이다. $\Lambda - 2I_3$은 대각행렬이므로([[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (5)의 (i)) $N$은 대각화 가능이다. 한편 (1)에 의해 $N$은 $O$가 아닌 멱영행렬이므로, [[nilpotent-map|멱영사상]]의 (5)의 (iv)에 의해 대각화 가능이 아니다. 이것은 모순이다. 따라서 $A$는 대각화 가능이 아니다.
:::

:::exercise[삼각화 가능성이 이어지는 세 경우]
1. $V$가 유한차원 벡터공간이고 $\dim V = n \ge 1$이며 $T \in L(V, V)$가 삼각화 가능이라 하자. $E$가 $T$-불변 부분공간이고 $\dim E \ge 1$이면 $T|_E : E \to E$도 삼각화 가능임을 보여라.
2. $m$이 자연수이고 $A$가 삼각화 가능인 $m \times m$ 행렬이면 $A^T$도 삼각화 가능임을 보여라.
3. 같은 $A$에 대하여 모든 자연수 $k$에서 $A^k$도 삼각화 가능임을 보여라.
:::

:::solution
삼각화 가능은 [[triangularization|삼각화]]의 것이고, 완전히 인수분해된다는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 것이다.

**(1)** 삼각화의 (3)에 의해 $p_T$는 완전히 인수분해된다. [[dimension-of-subspace|부분공간의 차원]]의 (1)에 의해 $E$는 유한차원이고 $\dim E = g \ge 1$이다. [[dimension-of-generalized-eigenspace|일반화된 고유공간의 차원]]의 (1)의 (ii)에 의해 $p_{T|_E}$도 완전히 인수분해된다. 삼각화의 (3)을 $E$ 위의 사상 $T|_E$에 쓰면 $T|_E$는 삼각화 가능이다.

**(2)** 삼각화의 (4)의 (i)에서 (ii)로 가면 $p_A$가 완전히 인수분해된다. [[characteristic-polynomial|특성다항식]]의 (3)에 의해 $p_{A^T} = p_A$이므로 $p_{A^T}$도 완전히 인수분해되고, 삼각화의 (4)의 (ii)에서 (i)로 가면 $A^T$는 삼각화 가능이다.

**(3)** 삼각화의 (4)의 (i)에서 (iii)으로 가면 가역 $Q$와 위삼각행렬 $U$가 있어 $A = QUQ^{-1}$이다. [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (7)에 의해 $A^k = QU^kQ^{-1}$이고, [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (6)의 (ii)에 의해 $U^k$는 위삼각행렬이다. 삼각화의 (4)의 (iii)에서 (i)로 가면 $A^k$는 삼각화 가능이다.
:::

:::exercise[전치행렬의 조르당 분해]
$m$이 자연수이고 $A$가 $m \times m$ 행렬이며 $(D, N)$이 $A$의 조르당 분해라 하자. $(D^T, N^T)$가 $A^T$의 조르당 분해임을 보여라.
:::

:::solution
조르당 분해는 [[jordan-chevalley-decomposition|조르당 분해]]의 것이고, 전치행렬은 [[transpose|전치행렬]]의 것이다. 네 조건을 차례로 확인한다.

**합.** 전치행렬의 (1)에 의해 $A^T = (D + N)^T = D^T + N^T$이다.

**대각화 가능.** [[diagonalizable|대각화 가능]]의 (5)에 의해 가역 $S$와 대각행렬 $\Lambda$가 있어 $D = S\Lambda S^{-1}$이다. 전치행렬의 (4)와 [[matrix-product-properties|행렬 곱의 성질]]의 (1)에 의해 $D^T = (S^{-1})^T \Lambda^T S^T$이다. 대각행렬은 $j \ne k$이면 $(j, k)$ 성분이 $0$이므로 전치행렬의 정의에 의해 $\Lambda^T = \Lambda$이다. [[inverse-matrix-properties|역행렬의 성질]]의 (4)에 의해 $S^T$는 가역이고 $(S^T)^{-1} = (S^{-1})^T$이므로 $R = S^T$로 두면 $D^T = R^{-1}\Lambda R$이다. 같은 항목의 (2)에 의해 $R^{-1}$도 가역이고 $(R^{-1})^{-1} = R$이므로 $D^T = R^{-1}\Lambda (R^{-1})^{-1}$이고, 대각화 가능의 (5)에 의해 $D^T$는 대각화 가능이다.

**멱영.** $0$ 이상인 정수 $k$에서 $(N^T)^k = (N^k)^T$임을 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 0$이면 전치행렬의 (3)에 의해 둘 다 $I_m$이다. $(N^T)^k = (N^k)^T$이면 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 정의와 (5)의 (ii), 전치행렬의 (4)에 의해 $(N^T)^{k+1} = (N^T)^k N^T = (N^k)^T N^T = (N N^k)^T = (N^{k+1})^T$이다. $N$이 멱영이므로 $N^k = O$인 자연수 $k$가 있고, 그 $k$에서 $(N^T)^k = O^T = O$이다(전치행렬의 정의). 따라서 $N^T$는 멱영이다([[nilpotent-map|멱영사상]]).

**교환.** 전치행렬의 (4)와 $DN = ND$에 의해 $D^T N^T = (ND)^T = (DN)^T = N^T D^T$이다.

네 조건이 모두 성립하므로 $(D^T, N^T)$는 $A^T$의 조르당 분해이다.
:::

:::exercise[AᵀA = AAᵀ 이고 특성다항식이 완전히 인수분해되는 행렬]
$n$이 자연수라 하자.

1. $U$가 $n \times n$ 위삼각행렬이고 $U^T U = U U^T$이면 $U$가 대각행렬임을 보여라.
2. $A$가 $n \times n$ 행렬이고 $A^T A = A A^T$이며 $p_A$가 완전히 인수분해되면 $A$가 대칭행렬, 곧 $A^T = A$임을 보여라.
:::

:::solution
$\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]을 주고, 내적의 성질은 [[inner-product-space|내적과 내적공간]]의 것이다. 전치행렬은 [[transpose|전치행렬]], 위삼각행렬은 [[eigenvalues-of-triangular-matrix|삼각행렬의 고윳값]], 대각행렬은 [[diagonalizable|대각화 가능]], 대칭행렬은 [[self-adjoint-map|자기수반사상과 대칭행렬]]의 것이다. $e_1, \dots, e_n$은 $\mathbb{R}^n$의 [[standard-basis|표준기저]]이다.

**(1)** $k \in \{1, \dots, n\}$에 대하여 $\mathbf{u}_k$를 $U$의 $k$번째 열, $\mathbf{r}_k$를 $U$의 $k$번째 행이라 하자. 표준내적의 (5)에 의해 $(U^T U)_{k,k} = \langle \mathbf{u}_k, \mathbf{u}_k \rangle$이다. 전치행렬의 (1)에 의해 $UU^T = (U^T)^T U^T$이고 전치행렬의 (2)에 의해 $U^T$의 $k$번째 열은 $\mathbf{r}_k$이므로, 표준내적의 (5)를 $U^T$에 쓰면 $(UU^T)_{k,k} = \langle \mathbf{r}_k, \mathbf{r}_k \rangle$이다. 가정에 의해 모든 $k$에서 $\langle \mathbf{u}_k, \mathbf{u}_k \rangle = \langle \mathbf{r}_k, \mathbf{r}_k \rangle$이다.

$0 \le k \le n$인 정수 $k$에 대하여 문장 $P(k)$를 "$i \le k$이고 $i < l$인 모든 $i, l \in \{1, \dots, n\}$에서 $u_{i,l} = 0$이다"로 두고 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $P(n)$을 보인다. $P(0)$은 $i \le 0$인 $i$가 없으므로 참이다. $1 \le k \le n$이고 $P(k - 1)$이 참이라 하자.

$\mathbf{u}_k$의 $i$번째 값 $u_{i,k}$는 $i > k$이면 $U$가 위삼각이므로 $0$이고, $i < k$이면 $i \le k - 1$이고 $i < k$이므로 $P(k - 1)$에 의해 $0$이다. 따라서 $\mathbf{u}_k = u_{k,k} e_k$이고, 내적의 조건 (ii)와 내적과 내적공간의 (1), 표준내적의 (2)에 의해 $\langle \mathbf{u}_k, \mathbf{u}_k \rangle = u_{k,k}^2$이다. 한편 $\mathbf{r}_k$의 $l$번째 값 $u_{k,l}$은 $l < k$이면 $0$이다. $l$번째 값이 $l > k$일 때 $u_{k,l}$이고 $l \le k$일 때 $0$인 $\mathbf{w} \in \mathbb{R}^n$을 두면 $\mathbf{r}_k = u_{k,k} e_k + \mathbf{w}$이다. 표준내적의 (2)에 의해 $\langle e_k, \mathbf{w} \rangle = \langle \mathbf{w}, e_k \rangle = 0$(곧 $\mathbf{w}$의 $k$번째 값)이므로, 같은 선형성에 의해

$$
\begin{aligned}
\langle \mathbf{r}_k, \mathbf{r}_k \rangle &= u_{k,k}^2 \langle e_k, e_k \rangle \\
&\quad + 2u_{k,k}\langle e_k, \mathbf{w} \rangle \\
&\quad + \langle \mathbf{w}, \mathbf{w} \rangle \\
&= u_{k,k}^2 + \langle \mathbf{w}, \mathbf{w} \rangle
\end{aligned}
$$

이다. 두 내적이 같으므로 $\langle \mathbf{w}, \mathbf{w} \rangle = 0$이고, 표준내적의 (1)에 의해 $\mathbf{w} = 0$이다. 곧 $l > k$이면 $u_{k,l} = 0$이고, $P(k - 1)$과 합치면 $P(k)$가 참이다.

$P(n)$에 의해 $i < l$이면 $u_{i,l} = 0$이고, $U$가 위삼각이므로 $i > l$이면 $u_{i,l} = 0$이다. 따라서 $U$는 대각행렬이다.

**(2)** [[orthonormal-triangularization|정규직교 기저의 삼각화]]의 (3)에 의해 직교행렬 $Q$와 위삼각행렬 $U$가 있어 $A = QUQ^T$이고 $U = Q^T A Q$이다. [[orthogonal-matrix|직교행렬]]의 (2)의 (나)에 의해 $QQ^T = I_n$이다. 전치행렬의 (1), (4)와 [[matrix-product-properties|행렬 곱의 성질]]의 (1), (4)에 의해 $U^T = Q^T A^T Q$이고

$$
\begin{aligned}
U^T U &= Q^T A^T (QQ^T) A Q \\
&= Q^T (A^T A) Q, \\
U U^T &= Q^T A (QQ^T) A^T Q \\
&= Q^T (A A^T) Q
\end{aligned}
$$

이다. $A^T A = A A^T$이므로 $U^T U = U U^T$이고, (1)에 의해 $U$는 대각행렬이어서 $U^T = U$이다. 따라서 $A^T = (QUQ^T)^T = (Q^T)^T U^T Q^T = QUQ^T = A$이다.
:::

:::exercise[AᵀA = AAᵀ 이지만 대칭이 아닌 2 × 2 행렬의 예]
$J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이라 하자. $J^T J = J J^T$이지만 $J^T \ne J$임을 보이고, $p_J$가 완전히 인수분해되지 않음을 보여라.
:::

:::solution
전치행렬은 [[transpose|전치행렬]]의 것이고, 완전히 인수분해된다는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 것이다.

전치행렬의 정의에 의해 $J^T = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$이고, [[matrix-product|행렬의 곱]]의 (2)로 계산하면 $J^T J = I_2$이고 $J J^T = I_2$이다. 예컨대 $J^T J$의 $(1, 1)$ 성분은 $0 \cdot 0 + 1 \cdot 1 = 1$, $(1, 2)$ 성분은 $0 \cdot (-1) + 1 \cdot 0 = 0$이다. 따라서 $J^T J = J J^T$이다. 그러나 $J^T$의 $(1, 2)$ 성분은 $1$이고 $J$의 $(1, 2)$ 성분은 $-1$이므로 $J^T \ne J$이다.

[[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)에 의해 $\operatorname{tr} J = 0$, $\det J = 0 - (-1) = 1$이므로 모든 실수 $x$에서 $p_J(x) = x^2 + 1$이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (ii), (iii)에 의해 $0 \le xx$이고 $0 < 1$이므로 같은 항목의 (2)의 (iv)에 의해 $0 < xx + 1$이다. 따라서 $p_J$에는 실근이 없고, [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (1)에 의해 $J$에는 고윳값이 없다. $p_J$가 완전히 인수분해된다면 완전히 인수분해되는 특성다항식의 (2)의 (ii)에 의해 완전 인수분해의 $\mu_1$이 $J$의 고윳값이어야 하므로, $p_J$는 완전히 인수분해되지 않는다. 문제 4의 (2)에서 완전히 인수분해된다는 가정을 뺄 수 없다는 것을 이 행렬이 보인다.
:::
