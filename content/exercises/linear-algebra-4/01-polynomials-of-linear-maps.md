---
written_by: Claude
status: reviewed
sources: []
added: 2026-11-28
---

:::exercise[대칭인 2 × 2 행렬에 두 다항식 대입하기]
$\mathbb{R}[X]$의 두 다항식 $f = X^2 - 2X - 3$, $g = X^3 - 7X - 6$과 다음 행렬을 생각하자.

$$
A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}
$$

1. $A^2$과 $f(A)$를 계산하라.
2. $\mathbb{R}[X]$에서 $g = (X + 2)f$임을 보이고, $A^3$을 계산하지 않고 $g(A)$가 영행렬임을 보여라. 이것으로 $A^3$을 $A$와 $I_2$의 일차결합으로 나타내라.
:::

:::solution
거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이고, 다항식을 대입한 것은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이다. 행렬의 성분은 [[matrix-product|행렬의 곱]]의 (2)로 계산하고, 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]으로 한다.

**(1)** 거듭제곱의 (5)의 (ii)에 의해 $A^2 = AA$이고, 행렬의 곱의 (2)에 의해 그 성분은 $(1,1)$: $1 \cdot 1 + 2 \cdot 2 = 5$, $(1,2)$: $1 \cdot 2 + 2 \cdot 1 = 4$, $(2,1)$: $2 \cdot 1 + 1 \cdot 2 = 4$, $(2,2)$: $2 \cdot 2 + 1 \cdot 1 = 5$이다. 곧

$$
A^2 = \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}
$$

이다. $f = (-3)X^0 + (-2)X^1 + 1\,X^2$이므로 대입의 (6)의 (i)과 거듭제곱의 정의($A^0 = I_2$)와 (5)의 (ii)($A^1 = A$)에 의해

$$
\begin{aligned}
f(A) &= A^2 - 2A - 3I_2 \\
&= \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix} - \begin{pmatrix} 2 & 4 \\ 4 & 2 \end{pmatrix} \\
&\quad - \begin{pmatrix} 3 & 0 \\ 0 & 3 \end{pmatrix} = O
\end{aligned}
$$

이다.

**(2)** $\mathbb{R}[X]$는 가환환이므로([[polynomial-ring|다항식환]]) 분배법칙으로 전개하면

$$
\begin{aligned}
&(X + 2)(X^2 - 2X - 3) \\
&\quad = X^3 - 2X^2 - 3X \\
&\qquad + 2X^2 - 4X - 6 \\
&\quad = X^3 - 7X - 6 = g
\end{aligned}
$$

이다. 대입의 (6)의 (iv)에 의해 $g = (X + 2)f$이면 $g(A) = (X + 2)(A)\, f(A)$이고, (1)에 의해 $f(A) = O$이므로 $g(A) = (X + 2)(A)\, O = O$이다(영행렬과의 곱은 성분이 모두 $0$인 합이다).

한편 대입의 (6)의 (i)에 의해 $g(A) = A^3 - 7A - 6I_2$이다. 이것이 $O$이므로 양변에 $7A + 6I_2$를 더하면 ([[matrix|행렬]]의 (1)의 벡터공간 $M_{2 \times 2}$의 계산)

$$
A^3 = 7A + 6I_2 = \begin{pmatrix} 13 & 14 \\ 14 & 13 \end{pmatrix}
$$

이다. 검산하면 $A^3 = A^2 A$(거듭제곱의 정의)의 성분은 $(1,1)$: $5 \cdot 1 + 4 \cdot 2 = 13$, $(1,2)$: $5 \cdot 2 + 4 \cdot 1 = 14$, $(2,1)$: $4 \cdot 1 + 5 \cdot 2 = 14$, $(2,2)$: $4 \cdot 2 + 5 \cdot 1 = 13$으로 같다.
:::

:::exercise[위삼각행렬에 대입한 것의 가역성]
$\mathbb{R}[X]$의 두 다항식 $f = X^2 + X - 2$, $h = X^2 + 1$과 다음 위삼각행렬을 생각하자.

$$
U = \begin{pmatrix} 1 & 4 & -2 \\ 0 & -1 & 3 \\ 0 & 0 & 2 \end{pmatrix}
$$

1. $f(U)$와 $h(U)$를 계산하지 않고, 두 행렬이 위삼각행렬임과 그 대각성분을 구하라.
2. $f(U)$가 가역인지, $h(U)$가 가역인지 판정하고, $\det h(U)$를 구하라.
3. $f(U)$를 직접 계산해 (1)의 대각성분을 확인하라.
:::

:::solution
위삼각행렬은 [[eigenvalues-of-triangular-matrix|삼각행렬의 고윳값]]의 것이고, $U$는 대각선 아래의 성분 $u_{2,1}$, $u_{3,1}$, $u_{3,2}$가 모두 $0$이므로 위삼각행렬이다. 실수 $c$에서의 값 $f(c)$는 [[evaluation-homomorphism|대입 준동형]]의 것이다.

**(1)** [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (6)의 (ii)에 의해 $f(U)$와 $h(U)$는 위삼각행렬이고, $k = 1, 2, 3$에서 대각성분은 $f(u_{k,k})$, $h(u_{k,k})$이다. $U$의 대각성분은 차례로 $1$, $-1$, $2$이므로

$$
\begin{aligned}
f(1) &= 1 + 1 - 2 = 0, \\
f(-1) &= 1 - 1 - 2 = -2, \\
f(2) &= 4 + 2 - 2 = 4, \\
h(1) &= 1 + 1 = 2, \\
h(-1) &= 1 + 1 = 2, \\
h(2) &= 4 + 1 = 5
\end{aligned}
$$

이다. 곧 $f(U)$의 대각성분은 $0, -2, 4$이고 $h(U)$의 대각성분은 $2, 2, 5$이다.

**(2)** [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (6)에 의해 삼각행렬이 가역인 것은 정확히 대각성분이 모두 $0$이 아닐 때이다. $f(U)$의 $(1, 1)$ 성분이 $0$이므로 $f(U)$는 가역이 아니고, $h(U)$의 대각성분은 모두 $0$이 아니므로 $h(U)$는 가역이다. 같은 항목의 (3)에 의해 $\det h(U) = 2 \cdot 2 \cdot 5 = 20$이다.

**(3)** [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $U^2 = UU$이고, [[matrix-product|행렬의 곱]]의 (2)로 계산하면 첫째 행은 $(1,\ 1 \cdot 4 + 4 \cdot (-1),\ 1 \cdot (-2) + 4 \cdot 3 + (-2) \cdot 2) = (1, 0, 6)$, 둘째 행은 $(0,\ 1,\ (-1) \cdot 3 + 3 \cdot 2) = (0, 1, 3)$, 셋째 행은 $(0, 0, 4)$이다. [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (6)의 (i)에 의해

$$
\begin{aligned}
f(U) &= U^2 + U - 2I_3 \\
&= \begin{pmatrix} 1 & 0 & 6 \\ 0 & 1 & 3 \\ 0 & 0 & 4 \end{pmatrix} \\
&\quad + \begin{pmatrix} 1 & 4 & -2 \\ 0 & -1 & 3 \\ 0 & 0 & 2 \end{pmatrix} - 2I_3 \\
&= \begin{pmatrix} 0 & 4 & 4 \\ 0 & -2 & 6 \\ 0 & 0 & 4 \end{pmatrix}
\end{aligned}
$$

이고, 대각성분은 (1)대로 $0, -2, 4$이다. 대각선 위의 성분 $4, 4, 6$은 $U$의 같은 자리의 성분 $4, -2, 3$에 $f$를 대입한 값 $f(4) = 18$, $f(-2) = 0$, $f(3) = 10$과 다르다.
:::

:::exercise[전치행렬에 다항식 대입하기]
$n$이 자연수이고 $A$가 $n \times n$ 행렬이라 하자.

1. $0$ 이상인 모든 정수 $k$에서 $(A^k)^T = (A^T)^k$임을 보여라.
2. 모든 $f \in \mathbb{R}[X]$에서 $f(A^T) = \bigl(f(A)\bigr)^T$임을 보여라.
3. $f(A) = O$인 것은 정확히 $f(A^T) = O$일 때임을 보여라.
:::

:::solution
전치행렬은 [[transpose|전치행렬]]의 것이고, 거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]], 다항식을 대입한 것은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이다. $n \times n$ 행렬의 전치행렬은 $n \times n$ 행렬이다.

**(1)** $k$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $k = 0$이면 거듭제곱의 정의와 전치행렬의 (3)에 의해 $(A^0)^T = I_n^T = I_n = (A^T)^0$이다. $(A^k)^T = (A^T)^k$라 하자. 거듭제곱의 정의 $A^{k+1} = A^k A$와 전치행렬의 (4)에 의해

$$
\begin{aligned}
(A^{k+1})^T &= (A^k A)^T = A^T (A^k)^T \\
&= A^T (A^T)^k = (A^T)^{k+1}
\end{aligned}
$$

이다. 마지막 등식은 거듭제곱의 (5)의 (ii)의 $A^{k+1} = AA^k$를 $A^T$에 쓴 것이다.

**(2)** $N$이 $0$ 이상인 정수이고 $m > N$인 모든 $m$에서 $\operatorname{coef}_m(f) = 0$이라 하고 $a_k = \operatorname{coef}_k(f)$라 하자. 대입의 (6)의 (i)에 의해 $f(A) = \sum_{k=0}^{N} a_k A^k$이다. $n \times n$ 행렬 $M$에 $M^T$를 대응시키는 함수 $\varphi$는 전치행렬의 (1)의 $(M + M')^T = M^T + M'^T$에 의해 덧셈군 $(M_{n \times n}, +)$에서 자신으로의 군 준동형이다. 따라서 [[finite-sums-in-a-ring|환의 유한 합]]의 (7)(그 항목의 (10)에 의해 벡터공간 $M_{n \times n}$의 덧셈군에서 쓴다)과 전치행렬의 (1)의 $(\alpha M)^T = \alpha M^T$, 그리고 (1)에 의해

$$
\begin{aligned}
\bigl(f(A)\bigr)^T &= \sum_{k=0}^{N} (a_k A^k)^T \\
&= \sum_{k=0}^{N} a_k (A^k)^T \\
&= \sum_{k=0}^{N} a_k (A^T)^k = f(A^T)
\end{aligned}
$$

이다. 마지막 등식은 대입의 (6)의 (i)을 $A^T$에 쓴 것이다.

**(3)** 영행렬 $O$는 모든 성분이 $0$이므로 전치행렬의 정의에 의해 $O^T = O$이다. $f(A) = O$이면 (2)에 의해 $f(A^T) = O^T = O$이다. 거꾸로 $f(A^T) = O$이면, 전치행렬의 (1)의 $(A^T)^T = A$와 (2)를 $A^T$에 쓴 것에 의해 $f(A) = f\bigl((A^T)^T\bigr) = \bigl(f(A^T)\bigr)^T = O^T = O$이다.
:::

:::exercise[교환하는 두 사상에 대입한 것끼리의 교환]
$V$가 벡터공간이고 $S, T \in L(V, V)$가 $S \circ T = T \circ S$를 만족한다고 하자.

1. 모든 $f, g \in \mathbb{R}[X]$에서 $f(S) \circ g(T) = g(T) \circ f(S)$임을 보여라.
2. 모든 $f, g \in \mathbb{R}[X]$에서 $\operatorname{Ker} g(T)$와 $\operatorname{Ran} g(T)$가 $f(S)$-불변임을 보여라.
:::

:::solution
다항식을 대입한 것은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이고, 불변 부분공간은 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이다. 대입의 (3)의 (iii)은 "$L(V, V)$의 두 원소 $P$, $Q$가 $P \circ Q = Q \circ P$이면 모든 $h \in \mathbb{R}[X]$에서 $P \circ h(Q) = h(Q) \circ P$"라는 것이다. 아래에서 이것을 $P$, $Q$를 바꾸어 가며 쓴다.

**(1)** 대입의 (3)의 (iii)을 $P = S$, $Q = T$, $h = g$에 쓰면 $S \circ g(T) = g(T) \circ S$이다. 이번에는 $P = g(T)$, $Q = S$, $h = f$에 쓰면, 가정 $g(T) \circ S = S \circ g(T)$가 방금 보인 것이므로 $g(T) \circ f(S) = f(S) \circ g(T)$이다.

**(2)** 대입의 (3)의 (iii)을 $P = T$, $Q = S$, $h = f$에 쓰면($T \circ S = S \circ T$는 가정) $T \circ f(S) = f(S) \circ T$이다. 곧 $f(S)$는 $T$와 교환한다. [[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (4)를 $T$와 이 사상 $f(S)$, 다항식 $g$에 쓰면 $\operatorname{Ker} g(T)$와 $\operatorname{Ran} g(T)$는 $f(S)$-불변이다.
:::

:::exercise[제곱이 항등함수의 −1 배인 사상에 대입한 것]
$V$가 벡터공간이고 $T \in L(V, V)$가 $T^2 = -i_V$를 만족한다고 하자.

1. 모든 $f \in \mathbb{R}[X]$에 대하여 $f(T) = a\, i_V + bT$인 실수 $a$, $b$가 있음을 보여라.
2. $f = X^5 + X^3 + 1$과 $g = X^4 - 3X + 2$에 대하여 (1)의 꼴로 $f(T)$와 $g(T)$를 나타내라.
3. $T$가 동형사상이고 $T^{-1} = -T$임을 보여라.
:::

:::solution
다항식을 대입한 것은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이고, 거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다. 차수는 [[degree-of-a-polynomial|다항식의 차수]]의 것이다.

**(1)** $\mathbb{R}$은 체이다([[field|가역원과 체]]의 (4)). $X^2 + 1$은 영다항식이 아니므로 [[division-algorithm-for-polynomials|다항식의 나눗셈]]의 (2)에 의해 $f = (X^2 + 1)q + r$이고 $r = 0$이거나 $\deg r < 2$인 $q, r \in \mathbb{R}[X]$가 있다. 차수의 (1)에 의해 이때 $r = \operatorname{coef}_0(r) + \operatorname{coef}_1(r)\,X$이고, $a = \operatorname{coef}_0(r)$, $b = \operatorname{coef}_1(r)$로 둔다($r = 0$이면 $a = b = 0$이다).

대입의 (3)의 (i)과 (2)에 의해 $(X^2 + 1)(T) = T^2 + i_V = -i_V + i_V = o$이다. 대입의 (3)의 (i), (ii)에 의해

$$
\begin{aligned}
f(T) &= \bigl((X^2 + 1)q\bigr)(T) + r(T) \\
&= (X^2 + 1)(T) \circ q(T) + r(T) \\
&= o \circ q(T) + r(T) = r(T)
\end{aligned}
$$

이다. 여기서 $o \circ q(T)$는 모든 $v$를 $o(q(T)v) = 0_V$로 보내므로 $o$이다. 대입의 (1)과 거듭제곱의 (1)($T^0 = i_V$, $T^1 = T$)에 의해 $r(T) = a\, T^0 + b\, T^1 = a\, i_V + bT$이다.

**(2)** $\mathbb{R}[X]$에서 분배법칙으로 전개하면

$$
\begin{aligned}
&(X^2 + 1)X^3 + 1 \\
&\quad = X^5 + X^3 + 1 = f, \\
&(X^2 + 1)(X^2 - 1) + (-3X + 3) \\
&\quad = X^4 - 1 - 3X + 3 = g
\end{aligned}
$$

이다. 나머지 $1$과 $-3X + 3$은 $0$이 아니고 차수가 $0$, $1$로 $2$보다 작다. (1)의 계산은 $f = (X^2 + 1)q + r$인 어떤 $q$, $r$에도 그대로 되므로 $f(T) = 1\, i_V + 0\,T = i_V$이고 $g(T) = 3\, i_V - 3T$이다.

**(3)** $X(T) = T$, $(-X)(T) = -T$이고(대입의 (2), (3)의 (i)), $\mathbb{R}[X]$에서 $X(-X) = (-X)X = -X^2$이다. 대입의 (3)의 (ii), (i)과 (2)에 의해

$$
\begin{aligned}
T \circ (-T) &= (-T) \circ T = (-X^2)(T) \\
&= -T^2 = -(-i_V) = i_V
\end{aligned}
$$

이다. [[isomorphism|동형사상]]의 (3)에 의해 $T$는 동형사상이고 $T^{-1} = -T$이다.
:::

:::exercise[제곱에 대해서만 불변인 직선의 예]
$J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이고 $T = T_J : \mathbb{R}^2 \to \mathbb{R}^2$이라 하자. $E = \operatorname{span}(e_1) = \{(t, 0) : t \in \mathbb{R}\}$이다.

1. $\mathbb{R}^2$의 모든 부분공간이 $T^2$-불변임을 보여라.
2. $E$는 $T$-불변이 아님을 보여라.
3. "$\mathbb{R}^2$의 부분공간 $W$와 $f \in \mathbb{R}[X]$에 대하여 $W$가 $f(T)$-불변이면 $W$는 $T$-불변이다"라는 주장이 $f = X^2$에서는 거짓임을 보여라. $f = X - c$($c$는 실수)일 때는 어떤가?
:::

:::solution
$T_J$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 선형사상이고, 불변 부분공간은 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이다. 거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다. $E$의 꼴은 [[linear-combination-and-span|일차결합과 생성]]의 생성의 정의에서 $\operatorname{span}(e_1) = \{t e_1 : t \in \mathbb{R}\}$인 것과 $te_1 = (t, 0)$에서 온다.

**(1)** [[polynomial-of-linear-map-examples|다항식 대입의 예]]의 (1)의 (i)에 의해 $J^2 = -I_2$이고, 거듭제곱의 (5)의 (i)에 의해 $T^2 = (T_J)^2 = T_{J^2} = T_{-I_2}$이다. 행렬과 벡터의 곱의 (4)와 (3)에 의해 모든 $v \in \mathbb{R}^2$에서 $T^2 v = (-I_2)v = -(I_2 v) = -v$이다. $W$가 $\mathbb{R}^2$의 부분공간이고 $v \in W$이면 [[vector-space-basic-properties|(B5)]]에 의해 $-v = (-1)v$이고, 부분공간은 스칼라배에 닫혀 있으므로([[subspace|부분공간]]) $T^2 v = (-1)v \in W$이다. 따라서 $W$는 $T^2$-불변이다.

**(2)** 행렬과 벡터의 곱의 (3)에 의해 $Te_1 = Je_1$은 $J$의 첫째 열 $(0, 1)$이다. $e_1 = (1, 0) \in E$이지만, $E$의 원소는 둘째 값이 $0$이고 $(0, 1)$의 둘째 값은 $1 \ne 0$이므로 $Te_1 \notin E$이다. 따라서 $E$는 $T$-불변이 아니다.

**(3)** [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (2)에 의해 $f = X^2$이면 $f(T) = T^2$이다. (1)에 의해 $E$는 $f(T)$-불변이고 (2)에 의해 $T$-불변이 아니므로, 주장은 $W = E$, $f = X^2$에서 거짓이다. $f = X - c$이면 $f(T) = T - c\, i_{\mathbb{R}^2}$이고(같은 항목의 (2)), [[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (3)의 (iii)에 의해 $W$가 $(T - c\, i_{\mathbb{R}^2})$-불변인 것은 정확히 $W$가 $T$-불변일 때이므로 주장은 참이다.
:::
