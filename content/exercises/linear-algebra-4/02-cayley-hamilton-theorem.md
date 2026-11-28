---
written_by: Claude
status: reviewed
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.2 Jordan Canonical Form 의 연습문제(대각합, 멱영사상의 대각합), src/jc/jc4.tex:4479–4548"
  - ref: treil-linear-algebra-done-wrong
    loc: "3장 3절 Constructing the determinant, 연습문제 3.5 (p.85)"
added: 2026-11-28
---

:::exercise[한 3 × 3 위삼각행렬의 역행렬을 특성다항식으로 구하기]
다음 행렬을 생각하자.

$$
A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}
$$

1. $p_A$와, $0 \le k \le 3$에서 $p_A$의 $t^k$의 계수 $c_k$를 구하라.
2. 케일리–해밀턴 정리로 $A^{-1}$을 $I_3$, $A$, $A^2$의 일차결합으로 나타내고, 그 성분을 계산하라.
3. (2)에서 구한 행렬과 $A$의 곱이 $I_3$임을 확인하라.
:::

:::solution
특성다항식은 [[characteristic-polynomial|특성다항식]]의 것이고, 대응하는 다항식 $\operatorname{ev}_{\mathbb{R}}^{-1}$은 [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 것이다. 행렬의 성분은 [[matrix-product|행렬의 곱]]의 (2)로 계산한다.

**(1)** $A$는 대각선 아래의 성분이 모두 $0$이므로 위삼각행렬이고([[eigenvalues-of-triangular-matrix|삼각행렬의 고윳값]]), 대각성분이 모두 $1$이다. [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]의 (2)에 의해 $p_A = (-1)^3 (t - 1)(t - 1)(t - 1) = -(t - 1)^3$이다. 다항식으로 옮긴 특성다항식의 (1)의 (iii)에 의해 이것에 대응하는 다항식은 $-(X - 1)^3$이고, $\mathbb{R}[X]$에서 전개하면 $(X - 1)^2 = X^2 - 2X + 1$, $(X^2 - 2X + 1)(X - 1) = X^3 - 3X^2 + 3X - 1$이므로

$$
\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = 1 - 3X + 3X^2 - X^3
$$

이다. 같은 항목의 (1)의 (i)에 의해 $p_A$의 $t^k$의 계수는 이 다항식의 $X^k$의 계수이므로 $c_0 = 1$, $c_1 = -3$, $c_2 = 3$, $c_3 = -1$이다. 같은 항목의 (3)의 (i)에 의해 $\det A = c_0 = 1$이다.

**(2)** $\det A = 1 \ne 0$이므로 [[consequences-of-cayley-hamilton|케일리–해밀턴의 따름정리]]의 (1)에 의해 $A$는 가역이고, $g = \sum_{k=0}^{2} (-c_{k+1}) X^k = 3 - 3X + X^2$에 대하여 $A^{-1} = g(A) = 3I_3 - 3A + A^2$이다([[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (6)의 (i)). [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $A^2 = AA$이고, 그 첫째 행은 $(1,\ 2 + 2,\ -2)$, 둘째 행은 $(0,\ 1,\ -1 - 1)$, 셋째 행은 $(0, 0, 1)$이다. 따라서

$$
\begin{aligned}
A^{-1} &= 3I_3 - 3A + \begin{pmatrix} 1 & 4 & -2 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix} \\
&= \begin{pmatrix} 1 & -2 & -2 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}
\end{aligned}
$$

이다. 예컨대 $(1, 2)$ 성분은 $0 - 3 \cdot 2 + 4 = -2$이고 $(2, 3)$ 성분은 $0 - 3 \cdot (-1) + (-2) = 1$이다.

**(3)** $A$와 (2)의 행렬의 곱의 첫째 행은 $(1,\ 1 \cdot (-2) + 2 \cdot 1,\ 1 \cdot (-2) + 2 \cdot 1 + 0 \cdot 1) = (1, 0, 0)$, 둘째 행은 $(0,\ 1,\ 1 \cdot 1 + (-1) \cdot 1) = (0, 1, 0)$, 셋째 행은 $(0, 0, 1)$이므로 $I_3$이다.
:::

:::exercise[제곱이 영행렬인 2 × 2 행렬의 대각합과 행렬식]
1. $2 \times 2$ 행렬 $A$에 대하여 $A^2 = O$인 것은 정확히 $\operatorname{tr} A = 0$이고 $\det A = 0$일 때임을 보여라.
2. (1)을 써서 $\begin{pmatrix} 2 & -4 \\ 1 & -2 \end{pmatrix}$의 제곱을 계산 없이 구하라.
:::

:::solution
대각합과 행렬식은 [[trace|대각합]]과 [[determinant|행렬식]]의 것이고, 거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다. 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 (K…)로 하고, 행렬의 덧셈과 스칼라배는 [[matrix|행렬]]의 (1)의 벡터공간 $M_{2 \times 2}$의 것이다.

**(1)** [[cayley-hamilton-examples|케일리–해밀턴의 예]]의 (1)에 의해

$$
A^2 - (\operatorname{tr} A)\,A + (\det A)\,I_2 = O
$$

이다. 이것을 (가)라 부른다.

$\operatorname{tr} A = 0$이고 $\det A = 0$이면 (가)는 $A^2 - 0A + 0I_2 = A^2 = O$이다.

거꾸로 $A^2 = O$라 하자. (가)에서 $(\operatorname{tr} A)\,A = (\det A)\,I_2$이다. $\operatorname{tr} A \ne 0$이라 가정하자. $c = (\operatorname{tr} A)^{-1} \det A$라 하면 양변에 $(\operatorname{tr} A)^{-1}$을 곱해 $A = cI_2$이고, 거듭제곱의 (5)의 (iv)에 의해 $O = A^2 = (cI_2)^2 = c^2 I_2$이다. 이 행렬의 $(1, 1)$ 성분을 보면 $c^2 = 0$이고, [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $c^2 = cc$이므로, (K10)에 의해 $c = 0$이다. 그러면 $A = 0I_2 = O$이고 $\operatorname{tr} A = 0 + 0 = 0$이 되어 가정과 어긋난다. 따라서 $\operatorname{tr} A = 0$이고, $(\det A)\,I_2 = 0A = O$이다. 이 행렬의 $(1, 1)$ 성분을 보면 $\det A = 0$이다.

**(2)** 이 행렬을 $B$라 하면 [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)에 의해 $\operatorname{tr} B = 2 + (-2) = 0$이고 $\det B = 2 \cdot (-2) - (-4) \cdot 1 = 0$이다. (1)에 의해 $B^2 = O$이다. 검산하면 [[matrix-product|행렬의 곱]]의 (2)로 $BB$의 성분은 $4 - 4$, $-8 + 8$, $2 - 2$, $-4 + 4$로 모두 $0$이다.
:::

:::exercise[대각합이 2 이고 행렬식이 1 인 2 × 2 행렬의 거듭제곱]
$A$가 $\operatorname{tr} A = 2$이고 $\det A = 1$인 $2 \times 2$ 행렬이라 하자.

1. $0$ 이상인 모든 정수 $k$에서 $A^k = kA - (k - 1)I_2$임을 보여라.
2. $(A - I_2)^2 = O$이고, $A$는 가역이며 $A^{-1} = 2I_2 - A$임을 보여라.
3. $A = \begin{pmatrix} 2 & 1 \\ -1 & 0 \end{pmatrix}$이 이 조건을 만족함을 확인하고, $A^k$의 성분과 $A^{-1}$을 구하라.
:::

:::solution
거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다. 행렬의 곱의 계산 법칙은 [[matrix-product-properties|행렬의 곱의 성질]]의 (1)–(4)이고, 덧셈과 스칼라배의 계산은 [[matrix|행렬]]의 (1)의 벡터공간 $M_{2 \times 2}$의 것이다.

**(1)** [[cayley-hamilton-examples|케일리–해밀턴의 예]]의 (1)에 의해 $A^2 - 2A + I_2 = O$, 곧 $A^2 = 2A - I_2$이다. $k$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $k = 0$이면 오른쪽은 $0A - (-1)I_2 = I_2 = A^0$이다. $A^k = kA - (k - 1)I_2$라 하자. 거듭제곱의 정의 $A^{k+1} = A^k A$와 행렬의 곱의 성질의 (2), (3), (4)에 의해

$$
\begin{aligned}
A^{k+1} &= \bigl(kA - (k - 1)I_2\bigr)A \\
&= kA^2 - (k - 1)A \\
&= k(2A - I_2) - (k - 1)A \\
&= (k + 1)A - kI_2
\end{aligned}
$$

이다. 둘째 줄의 $AA = A^2$는 거듭제곱의 (5)의 (ii)이다. 마지막 식은 $(k + 1)A - \bigl((k + 1) - 1\bigr)I_2$이므로 식이 $k + 1$에서도 성립한다.

**(2)** 행렬의 곱의 성질의 (2), (3), (4)에 의해 $(A - I_2)(A - I_2) = AA - A - A + I_2 = A^2 - 2A + I_2 = O$이고, 거듭제곱의 (5)의 (ii)에 의해 이것이 $(A - I_2)^2$이다. 또 $A(2I_2 - A) = 2A - A^2 = I_2$이고 $(2I_2 - A)A = 2A - A^2 = I_2$이므로, [[invertible-matrix|가역행렬과 역행렬]]의 정의에 의해 $A$는 가역이고 $A^{-1} = 2I_2 - A$이다.

**(3)** [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)에 의해 $\operatorname{tr} A = 2 + 0 = 2$이고 $\det A = 2 \cdot 0 - 1 \cdot (-1) = 1$이다. (1)에 의해

$$
\begin{aligned}
A^k &= k\begin{pmatrix} 2 & 1 \\ -1 & 0 \end{pmatrix} - (k - 1)I_2 \\
&= \begin{pmatrix} k + 1 & k \\ -k & 1 - k \end{pmatrix}
\end{aligned}
$$

이다. 예컨대 $k = 2$이면 $\begin{pmatrix} 3 & 2 \\ -2 & -1 \end{pmatrix}$이고, $AA$의 성분 $4 - 1$, $2 + 0$, $-2 + 0$, $-1 + 0$과 같다. (2)에 의해

$$
A^{-1} = 2I_2 - A = \begin{pmatrix} 0 & -1 \\ 1 & 2 \end{pmatrix}
$$

이고, $A$와의 곱의 성분은 $2 \cdot 0 + 1 \cdot 1 = 1$, $2 \cdot (-1) + 1 \cdot 2 = 0$, $(-1) \cdot 0 + 0 \cdot 1 = 0$, $(-1)(-1) + 0 \cdot 2 = 1$이다.
:::

:::exercise[특성다항식이 한 일차식의 거듭제곱인 가역행렬의 역행렬]
$n$이 자연수이고 $\lambda \ne 0$인 실수이며, $A$가 $p_A = (-1)^n (t - \lambda)^n$인 $n \times n$ 행렬이라 하자. $N = A - \lambda I_n$, $c = \lambda^{-1}$로 두고, 자연수 $m$마다 $n \times n$ 행렬

$$
S_m = \sum_{k=0}^{m-1} (-1)^k c^{k+1} N^k
$$

을 정한다.

1. 모든 자연수 $m$에서 $A S_m = I_n - (-1)^m c^m N^m$임을 보여라.
2. $A$가 가역이고 $A^{-1} = S_n$임을 보여라.
3. $C = \begin{pmatrix} 2 & 5 & -1 \\ 0 & 2 & 3 \\ 0 & 0 & 2 \end{pmatrix}$에 (2)를 써서 $C^{-1}$을 구하라.
:::

:::solution
거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이고, 실수 $c$의 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 합의 기호는 [[finite-sums-in-a-ring|환의 유한 합]]의 것으로, 그 항목의 (10)에 의해 벡터공간 $M_{n \times n}$의 덧셈군에서 쓴다. 행렬의 곱의 계산 법칙은 [[matrix-product-properties|행렬의 곱의 성질]]의 (1)–(4)이다. $N = A - \lambda I_n$이므로 $A = \lambda I_n + N$이고, $\lambda c = 1$이다.

**(1)** $m$에 대한 [[mathematical-induction|귀납법]]으로 보인다. 아래에서 행렬의 곱의 성질의 (2), (3), (4)와 거듭제곱의 (5)의 (ii)의 $N N^k = N^{k+1}$, 그리고 실수의 거듭제곱의 정의 $c^{k+1} = c^k c$를 쓴다.

$m = 1$이면 유한 합의 (1)에 의해 $S_1 = (-1)^0 c^1 N^0 = cI_n$이고

$$
\begin{aligned}
A S_1 &= (\lambda I_n + N)(cI_n) = \lambda c I_n + cN \\
&= I_n - (-1)^1 c^1 N^1
\end{aligned}
$$

이다.

$m$에서 식이 성립한다고 하자. 유한 합의 (2)에 의해 $S_{m+1} = S_m + (-1)^m c^{m+1} N^m$이다. 또

$$
\begin{aligned}
&A\,(-1)^m c^{m+1} N^m \\
&\quad = (-1)^m c^{m+1} (\lambda I_n + N) N^m \\
&\quad = (-1)^m c^{m+1}\lambda\, N^m \\
&\qquad + (-1)^m c^{m+1} N^{m+1} \\
&\quad = (-1)^m c^m N^m \\
&\qquad + (-1)^m c^{m+1} N^{m+1}
\end{aligned}
$$

이다(마지막 등호는 $c^{m+1}\lambda = c^m (c\lambda) = c^m$). 따라서

$$
\begin{aligned}
A S_{m+1} &= A S_m + A\,(-1)^m c^{m+1} N^m \\
&= I_n - (-1)^m c^m N^m \\
&\quad + (-1)^m c^m N^m \\
&\quad + (-1)^m c^{m+1} N^{m+1} \\
&= I_n - (-1)^{m+1} c^{m+1} N^{m+1}
\end{aligned}
$$

이고, 식이 $m + 1$에서도 성립한다. 마지막 줄은 $(-1)^m = -(-1)^{m+1}$이다.

**(2)** 가정 $p_A = (-1)^n (t - \lambda)^n$과 [[consequences-of-cayley-hamilton|케일리–해밀턴의 따름정리]]의 (3)의 (ii)에 의해 $N^n = (A - \lambda I_n)^n = O$이다. (1)을 $m = n$에 쓰면 $A S_n = I_n - (-1)^n c^n O = I_n$이다. [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역행렬]]의 (1)에 의해 $A$는 가역이고 $A^{-1} = S_n$이다.

**(3)** $C$는 대각성분이 모두 $2$인 위삼각행렬이므로 [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]의 (2)에 의해 $p_C = (-1)^3 (t - 2)^3$이다. $n = 3$, $\lambda = 2$, $c = 2^{-1}$로 (2)를 쓴다. [[matrix-product|행렬의 곱]]의 (2)로 계산하면

$$
\begin{aligned}
N &= C - 2I_3 = \begin{pmatrix} 0 & 5 & -1 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{pmatrix}, \\
N^2 &= NN = \begin{pmatrix} 0 & 0 & 15 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
\end{aligned}
$$

이다($N^2$의 $(1, 3)$ 성분은 $0 \cdot (-1) + 5 \cdot 3 + (-1) \cdot 0 = 15$이고, 나머지 성분은 $0$이다). 유한 합의 (1), (2)에 의해 $S_3 = cI_3 - c^2 N + c^3 N^2$이므로

$$
\begin{aligned}
C^{-1} &= \tfrac{1}{2}I_3 - \tfrac{1}{4}N + \tfrac{1}{8}N^2 \\
&= \begin{pmatrix} \tfrac{1}{2} & -\tfrac{5}{4} & \tfrac{17}{8} \\ 0 & \tfrac{1}{2} & -\tfrac{3}{4} \\ 0 & 0 & \tfrac{1}{2} \end{pmatrix}
\end{aligned}
$$

이다. $(1, 3)$ 성분은 $\tfrac{1}{4} + \tfrac{15}{8} = \tfrac{17}{8}$이다. 검산하면 $C$의 첫째 행 $(2, 5, -1)$과 이 행렬의 셋째 열 $(\tfrac{17}{8}, -\tfrac{3}{4}, \tfrac{1}{2})$의 곱은 $\tfrac{17}{4} - \tfrac{15}{4} - \tfrac{1}{2} = 0$이다.
:::

:::exercise[차수가 3 보다 작은 다항식으로 영행렬이 되는 3 × 3 행렬과 되지 않는 3 × 3 행렬]
케일리–해밀턴 정리에 의해 모든 $3 \times 3$ 행렬 $M$에는 $f(M) = O$인 차수 $3$의 다항식 $f$가 있다.

1. $D = \operatorname{diag}(1, 1, 2)$에 대하여 $f(D) = O$이고 차수가 $2$인 다항식 $f$를 찾아라.
2. 다음 행렬 $A$에 대하여, $f = 0$이거나 $\deg f \le 2$인 $f \in \mathbb{R}[X]$가 $f(A) = O$를 만족하면 $f = 0$임을 보여라.
   $$
   A = \begin{pmatrix} 0 & 0 & 2 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}
   $$
3. 따라서 "모든 $3 \times 3$ 행렬 $M$에 $f(M) = O$인 차수 $2$ 이하의 영이 아닌 다항식 $f$가 있다"는 거짓임을 확인하라.
:::

:::solution
다항식을 대입한 것은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이고, 차수는 [[degree-of-a-polynomial|다항식의 차수]]의 것이다. 처음 문장은 [[cayley-hamilton-theorem|케일리–해밀턴 정리]]의 (3)과 [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (3)의 (i)에서 온다. $\operatorname{ev}_{\mathbb{R}}^{-1}(p_M)$은 차수가 $3$이고 $M$을 대입하면 $O$이다.

**(1)** $f = (X - 1)(X - 2) = X^2 - 3X + 2$이면 $\deg f = 2$이다. [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (5)의 (ii)에 의해 $f(D) = \operatorname{diag}(f(1), f(1), f(2))$이고, $f(1) = 1 - 3 + 2 = 0$, $f(2) = 4 - 6 + 2 = 0$이므로 $f(D) = \operatorname{diag}(0, 0, 0) = O$이다.

**(2)** 차수의 (1)에 의해 $f = a_0 + a_1 X + a_2 X^2$, $a_k = \operatorname{coef}_k(f)$이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $Ae_1$은 $A$의 첫째 열 $e_2$이고 $Ae_2$는 둘째 열 $e_3$이다. [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)와 [[matrix-product|행렬의 곱]]의 (1)에 의해 $A^2 e_1 = A(Ae_1) = Ae_2 = e_3$이다. 대입의 (6)의 (i)에 의해

$$
\begin{aligned}
f(A)e_1 &= a_0 e_1 + a_1 Ae_1 + a_2 A^2 e_1 \\
&= a_0 e_1 + a_1 e_2 + a_2 e_3 \\
&= (a_0, a_1, a_2)
\end{aligned}
$$

이다($A^0 e_1 = I_3 e_1 = e_1$). $f(A) = O$이면 이것은 영벡터이므로 $a_0 = a_1 = a_2 = 0$이고, 차수의 (1)에 의해 $f = 0$이다.

**(3)** (2)의 $A$에는 $f(A) = O$인 차수 $2$ 이하의 영이 아닌 다항식이 없으므로 주장은 $M = A$에서 거짓이다. (1)의 $D$처럼 그런 다항식이 있는 행렬도 있으므로, 대입하면 영행렬이 되는 영이 아닌 다항식의 가장 작은 차수는 행렬에 따라 $3$보다 작을 수도 있고 $3$일 수도 있다. (2)의 $A$에서는 첫 문장에 의해 그 차수가 $3$이다.
:::
