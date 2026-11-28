---
written_by: Claude
status: reviewed
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.2 Jordan Canonical Form 의 연습문제(거듭제곱의 퇴화차수에서 조르당 꼴 찾기), src/jc/jc4.tex:3493–3556"
added: 2026-11-28
---

:::exercise[블록 위삼각인 한 4 × 4 행렬의 일반화된 고유공간과 베주 항등식]
다음 행렬을 생각하자.

$$
A = \begin{pmatrix} 4 & -4 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & -1 \end{pmatrix}
$$

1. $p_A$와 그 완전 인수분해를 구하라.
2. $G_2(A)$와 $G_{-1}(A)$를 구하고, 두 고윳값의 깊이와 $m_A$를 구하라. $A$는 대각화 가능인가?
3. $\mathbb{R}[X]$에서 $a\,(X - 2)^2 + b\,(X + 1) = 1$인 $a$, $b$를 하나 구하라. 그것으로 $e_3$을 $G_2(A)$의 원소와 $G_{-1}(A)$의 원소의 합으로 나타내라.
:::

:::solution
일반화된 고유공간과 깊이는 [[generalized-eigenspace|일반화된 고유공간]]의 것이고, 최소다항식은 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것이며, 다항식을 대입한 것은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이다. 행렬의 곱은 [[matrix-product|행렬의 곱]]의 (2)로 성분마다 계산하고, $M^2 = MM$은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)이다. $e_1, \dots, e_4$는 $\mathbb{R}^4$의 [[standard-basis|표준기저]]이다.

**(1)** $A$는 $g = h = 2$에 대하여 네 블록이 차례로 $B = \begin{pmatrix} 4 & -4 \\ 1 & 0 \end{pmatrix}$, $I_2$, $O$, $-I_2$인 블록 위삼각행렬이다([[block-triangular-determinant|블록 삼각행렬의 행렬식]]). 그 (5)에 의해 $p_A = p_B\, p_{-I_2}$이다. [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)에 의해 $\operatorname{tr} B = 4$, $\det B = 4 \cdot 0 - (-4) \cdot 1 = 4$이므로 모든 실수 $x$에서 $p_B(x) = x^2 - 4x + 4 = (x - 2)^2$이고, $\operatorname{tr}(-I_2) = -2$, $\det(-I_2) = 1$이므로 $p_{-I_2}(x) = x^2 + 2x + 1 = (x + 1)^2$이다. 따라서 모든 실수 $x$에서 $p_A(x) = (x - 2)^2 (x + 1)^2$이고, [[product-of-polynomial-functions|다항함수의 곱]]의 정의와 [[power-of-a-real-number|실수의 거듭제곱]]의 (5)의 $(-1)^4 = 1$에 의해

$$
p_A = (-1)^4 (t - 2)^2 (t - (-1))^2
$$

이다(두 함수는 모든 값이 같으므로 같다). $2 \ne -1$이므로 $r = 2$, $\mu = (2, -1)$, $m = (2, 2)$가 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 뜻의 완전 인수분해이다.

**(2)** [[generalized-eigenspace-decomposition|일반화된 고유공간 분해]]의 (5)에 의해 $G_2(A) = \{x : (A - 2I_4)^2 x = 0\}$이고 $G_{-1}(A) = \{x : (A + I_4)^2 x = 0\}$이다. 계산하면

$$
\begin{aligned}
A - 2I_4 &= \begin{pmatrix} 2 & -4 & 1 & 0 \\ 1 & -2 & 0 & 1 \\ 0 & 0 & -3 & 0 \\ 0 & 0 & 0 & -3 \end{pmatrix}, \\
(A - 2I_4)^2 &= \begin{pmatrix} 0 & 0 & -1 & -4 \\ 0 & 0 & 1 & -5 \\ 0 & 0 & 9 & 0 \\ 0 & 0 & 0 & 9 \end{pmatrix}
\end{aligned}
$$

이다. 예컨대 $(1, 3)$ 성분은 $2 \cdot 1 + (-4) \cdot 0 + 1 \cdot (-3) + 0 \cdot 0 = -1$이고 $(2, 4)$ 성분은 $1 \cdot 0 + (-2) \cdot 1 + 0 \cdot 0 + 1 \cdot (-3) = -5$이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $(A - 2I_4)^2 x = (-x_3 - 4x_4,\ x_3 - 5x_4,\ 9x_3,\ 9x_4)$이므로, 이것이 $0$인 것은 정확히 $x_3 = x_4 = 0$일 때이다. 따라서 $G_2(A) = \operatorname{span}(e_1, e_2)$이다.

$(A - 2I_4)x = (2x_1 - 4x_2 + x_3,\ x_1 - 2x_2 + x_4,\ -3x_3,\ -3x_4)$이므로 $(A - 2I_4)e_1 = (2, 1, 0, 0) \ne 0$이다. 곧 $e_1 \in G_2(A)$이지만 $e_1$은 고유공간 $\{x : (A - 2I_4)x = 0\}$에 들지 않으므로 두 집합은 다르다. (1)과 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (2)의 (ii)에 의해 $2$와 $-1$은 $A$의 고윳값이므로 두 깊이가 정해진다. 일반화된 고유공간의 (6)의 (ii)와 (7)에 의해 $\{x : (A - 2I_4)^k x = 0\} = G_2(A)$인 것은 정확히 $k \ge e$일 때이다($e$는 고윳값 $2$의 깊이). $k = 1$에서 성립하지 않고 $k = 2$에서 성립하므로 $1 < e \le 2$, 곧 $e = 2$이다.

$A + I_4$는 첫째 행이 $(5, -4, 1, 0)$, 둘째 행이 $(1, 1, 0, 1)$이고 나머지 행이 $0$이므로 $(A + I_4)x = (5x_1 - 4x_2 + x_3,\ x_1 + x_2 + x_4,\ 0,\ 0)$이다. 이것이 $0$인 것은 정확히 $x_3 = -5x_1 + 4x_2$이고 $x_4 = -x_1 - x_2$일 때이므로

$$
\begin{aligned}
&\{x : (A + I_4)x = 0\} \\
&\quad = \operatorname{span}\bigl((1, 0, -5, -1), \\
&\qquad\quad (0, 1, 4, -1)\bigr)
\end{aligned}
$$

이다. 두 벡터는 첫째·둘째 값을 보면 $\alpha(1, 0, -5, -1) + \beta(0, 1, 4, -1) = 0$에서 $\alpha = \beta = 0$이므로 일차독립이고, [[dimension-of-subspace|부분공간의 차원]]의 (4)에 의해 이 고유공간의 차원은 $2$이다. 한편 (1)과 완전히 인수분해되는 특성다항식의 (2)의 (iii)에 의해 $A$에서 $-1$의 대수적 중복도는 $2$이므로, [[dimension-of-generalized-eigenspace|일반화된 고유공간의 차원]]의 (4)에 의해 $\dim G_{-1}(A) = 2$이다. 일반화된 고유공간의 (1)과 (7)에 의해 고유공간은 $G_{-1}(A)$에 포함되므로, 부분공간의 차원의 (5)에 의해 두 공간은 같다. 따라서 $G_{-1}(A)$는 위의 생성이고, 일반화된 고유공간의 (6)의 (iv)와 (7)에 의해 고윳값 $-1$의 깊이는 $1$이다.

[[minimal-polynomial-and-depth|최소다항식의 지수와 깊이]]의 (1)과 (6)에 의해 $m_A = (X - 2)^2 (X + 1)$이다. 고윳값 $2$의 깊이가 $1$이 아니므로 같은 항목의 (5)의 (ii)가 성립하지 않고, (5)의 (i)과 (ii)가 동치이므로 $A$는 대각화 가능이 아니다.

**(3)** $\mathbb{R}[X]$에서 $(X + 1)(X - 5) = X^2 - 4X - 5$이므로 $(X - 2)^2 = X^2 - 4X + 4 = (X + 1)(X - 5) + 9$이다. 따라서 상수 다항식 $a = \tfrac{1}{9}$과 $b = -\tfrac{1}{9}(X - 5)$에 대하여

$$
\begin{aligned}
&a\,(X - 2)^2 + b\,(X + 1) \\
&\quad = \tfrac{1}{9}\bigl((X - 2)^2 \\
&\qquad - (X - 5)(X + 1)\bigr) = 1
\end{aligned}
$$

이다. $f = (X - 2)^2$, $g = X + 1$로 두자. (2)에 의해 $fg = m_A$이므로 최소다항식의 (5)의 (i)에 의해 $(fg)(A) = O$이고, $\{x : (fg)(A)x = 0\} = \mathbb{R}^4$이다. [[kernel-decomposition|서로소인 인수와 핵의 분해]]의 (2)의 (ii)를 (4)의 꼴로 쓰면, 모든 $v \in \mathbb{R}^4$에서 $v = (bg)(A)v + (af)(A)v$이고 $(bg)(A)v \in \{x : f(A)x = 0\}$, $(af)(A)v \in \{x : g(A)x = 0\}$이다. 대입의 (6)의 (ii), (iv)에 의해 $f(A) = (A - 2I_4)^2$, $g(A) = A + I_4$이므로 (2)에 의해 이 두 집합은 각각 $G_2(A)$와 $\{x : (A + I_4)x = 0\} = G_{-1}(A)$이다.

대입의 (6)의 (ii), (iii)에 의해 $(af)(A) = \tfrac{1}{9}(A - 2I_4)^2$이고, [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $(A - 2I_4)^2 e_3$은 $(A - 2I_4)^2$의 셋째 열 $(-1, 1, 9, 0)$이다. 따라서

$$
\begin{aligned}
(af)(A)e_3 &= \bigl(-\tfrac{1}{9},\ \tfrac{1}{9},\ 1,\ 0\bigr), \\
(bg)(A)e_3 &= e_3 - (af)(A)e_3 \\
&= \bigl(\tfrac{1}{9},\ -\tfrac{1}{9},\ 0,\ 0\bigr)
\end{aligned}
$$

이고 $e_3 = \bigl(\tfrac{1}{9}, -\tfrac{1}{9}, 0, 0\bigr) + \bigl(-\tfrac{1}{9}, \tfrac{1}{9}, 1, 0\bigr)$이다. 검산하면 앞 조각은 셋째·넷째 값이 $0$이므로 $G_2(A)$에 들고, 뒤 조각은 $5 \cdot (-\tfrac{1}{9}) - 4 \cdot \tfrac{1}{9} + 1 = 0$, $-\tfrac{1}{9} + \tfrac{1}{9} + 0 = 0$이므로 $G_{-1}(A)$에 든다. $(bg)(A)e_3$을 직접 계산해도 $(A + I_4)e_3 = e_1$($A + I_4$의 셋째 열)이고 $-\tfrac{1}{9}(A - 5I_4)e_1 = -\tfrac{1}{9}(-1, 1, 0, 0)$이어서 같다. 일반화된 고유공간 분해의 (5)와 (2)에 의해 $e_3$을 이렇게 나누는 방법은 이것뿐이다.
:::

:::exercise[역사상의 일반화된 고유공간]
$V$가 유한차원 벡터공간이고 $\dim V = n$이며 $T \in L(V, V)$가 동형사상이라 하자. $\lambda$가 $0$이 아닌 실수이면 $0$ 이상인 모든 정수 $k$에서

$$
\begin{aligned}
&\operatorname{Ker}(T^{-1} - \lambda^{-1} i_V)^k \\
&\quad = \operatorname{Ker}(T - \lambda\, i_V)^k
\end{aligned}
$$

임을 보여라. 이것으로 $G_{\lambda^{-1}}(T^{-1}) = G_\lambda(T)$임을 보이고, $\lambda$가 $T$의 고윳값인 것은 정확히 $\lambda^{-1}$이 $T^{-1}$의 고윳값일 때이며 이때 $T$에서 $\lambda$의 깊이와 $T^{-1}$에서 $\lambda^{-1}$의 깊이가 같음을 보여라.
:::

:::solution
일반화된 고유공간과 깊이는 [[generalized-eigenspace|일반화된 고유공간]]의 것이고, 거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다. [[isomorphism|동형사상]]의 (2)에 의해 $S = T^{-1}$은 $L(V, V)$의 원소이고 동형사상이다. $R = T - \lambda\, i_V$, $c = -\lambda^{-1}$로 두자.

**$S - \lambda^{-1} i_V$를 곱으로 쓰기.** $v \in V$이면 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (1)과 $S$의 선형성에 의해

$$
\begin{aligned}
(S \circ R)v &= S(Tv - \lambda v) \\
&= v - \lambda Sv, \\
(R \circ S)v &= T(Sv) - \lambda Sv \\
&= v - \lambda Sv
\end{aligned}
$$

이다. 따라서 $S \circ R = R \circ S$이고, 모든 $v$에서 $c\,(S \circ R)v = -\lambda^{-1} v + Sv = (S - \lambda^{-1} i_V)v$이므로 $S - \lambda^{-1} i_V = c\,(S \circ R)$이다. 거듭제곱의 (4)의 (ii)와 (3)의 (ii)에 의해 $0$ 이상인 모든 정수 $k$에서

$$
(S - \lambda^{-1} i_V)^k = c^k (S^k \circ R^k)
$$

이다.

**$S^k$는 단사이다.** $S^0 = i_V$는 동형사상이고, $S^k$가 동형사상이면 거듭제곱의 정의 $S^{k+1} = S^k \circ S$와 동형사상의 (4)에 의해 $S^{k+1}$도 동형사상이다. [[mathematical-induction|수학적 귀납법]]에 의해 모든 $k$에서 $S^k$는 동형사상이고, 특히 단사이다.

**핵이 같다.** $v \in V$라 하자. $c \ne 0$이므로 [[power-of-a-real-number|실수의 거듭제곱]]의 (3)에 의해 $c^k \ne 0$이다. [[vector-space-basic-properties|(B4), (B6)]]에 의해 $c^k S^k(R^k v) = 0_V$인 것은 정확히 $S^k(R^k v) = 0_V$일 때이고, $S^k$가 단사인 선형사상이므로 이것은 정확히 $R^k v = 0_V$일 때이다. 따라서 $(S - \lambda^{-1} i_V)^k v = 0_V$인 것은 정확히 $R^k v = 0_V$일 때이고, 두 핵은 같다.

**일반화된 고유공간과 깊이.** $k = n$으로 두면 일반화된 고유공간의 정의에 의해 $G_{\lambda^{-1}}(S) = \operatorname{Ker}(S - \lambda^{-1} i_V)^n = \operatorname{Ker} R^n = G_\lambda(T)$이다. 일반화된 고유공간의 (3)에 의해 $\lambda$가 $T$의 고윳값인 것은 정확히 $G_\lambda(T) \ne \{0_V\}$일 때이고, 이것은 정확히 $G_{\lambda^{-1}}(S) \ne \{0_V\}$일 때, 곧 $\lambda^{-1}$이 $S$의 고윳값일 때이다. 이때 두 깊이는 각각 자연수의 집합

$$
\begin{aligned}
&\{k : \operatorname{Ker} R^k = G_\lambda(T)\}, \\
&\{k : \operatorname{Ker}(S - \lambda^{-1} i_V)^k = G_{\lambda^{-1}}(S)\}
\end{aligned}
$$

의 가장 작은 원소인데, 위에서 보인 두 등식에 의해 이 두 집합은 같으므로 두 깊이는 같다.
:::

:::exercise[T 와 교환하는 사상과 일반화된 고유공간]
$V$가 유한차원 벡터공간이고 $T, S \in L(V, V)$라 하자.

1. $S \circ T = T \circ S$이면 모든 실수 $\lambda$에서 $G_\lambda(T)$가 $S$-불변임을 보여라.
2. $V = \mathbb{R}^2$이고 $D = \operatorname{diag}(1, 2)$, $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, $T = T_D$, $S = T_P$라 하자. $G_1(T)$가 $S$-불변이 아님을 보이고, $S \circ T \ne T \circ S$임을 확인하라.
:::

:::solution
일반화된 고유공간은 [[generalized-eigenspace|일반화된 고유공간]]의 것이고, $S$-불변은 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이다. $n = \dim V$이다.

**(1)** 일반화된 고유공간의 (2)에 의해 $G_\lambda(T) = \operatorname{Ker}\bigl((X - \lambda)^n\bigr)(T)$이다. $S \circ T = T \circ S$이므로 [[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (4)를 $f = (X - \lambda)^n$에 쓰면 $\operatorname{Ker} f(T)$는 $S$-불변이다.

**(2)** [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (5)의 (i)에 의해 $D - I_2 = \operatorname{diag}(0, 1)$이고, [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (8)에 의해 $(D - I_2)^2 = \operatorname{diag}(0, 1)$이다. 일반화된 고유공간의 정의와 (7)에 의해 $G_1(T) = G_1(D) = \{x : (D - I_2)^2 x = 0\}$이고, [[diagonalizable|대각화 가능]]의 (2)에 의해 $(D - I_2)^2 x = (0, x_2)$이므로 $G_1(T) = \{x : x_2 = 0\} = \operatorname{span}(e_1)$이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $Se_1 = Pe_1$은 $P$의 첫째 열 $e_2$이고, $e_2$의 둘째 값은 $1$이므로 $e_2 \notin G_1(T)$이다. 따라서 $G_1(T)$는 $S$-불변이 아니다.

또 대각화 가능의 (2)에 의해 $Te_1 = e_1$, $Te_2 = 2e_2$이므로 $(T \circ S)(e_1) = T(e_2) = 2e_2$이고 $(S \circ T)(e_1) = S(e_1) = e_2$이다. $2e_2 \ne e_2$이므로 $S \circ T \ne T \circ S$이다. (1)의 가정 $S \circ T = T \circ S$가 깨진 경우이다.
:::

:::exercise[핵의 차원 몇 개에서 읽는 최소다항식]
$V$가 $6$차원 벡터공간이고 $T \in L(V, V)$가 다음을 만족한다고 하자.

- $p_T = (t - 1)^4 (t + 2)^2$이다.
- $\dim \operatorname{Ker}(T - i_V) = 2$이고 $\dim \operatorname{Ker}(T - i_V)^2 = 3$이다.
- $\operatorname{rank}(T + 2\, i_V) = 4$이다.

1. $0$ 이상인 모든 정수 $k$에서 $\dim \operatorname{Ker}(T - i_V)^k$를 구하라.
2. 고윳값 $1$과 $-2$의 깊이, $m_T$를 구하고, $T$가 대각화 가능인지 판정하라.
3. 이 세 조건을 모두 만족하는 사상이 있음을, 대각성분이 차례로 $1, 1, 1, 1, -2, -2$이고 $(1, 2)$, $(2, 3)$ 성분이 $1$이며 나머지 성분이 $0$인 $6 \times 6$ 행렬 $C$의 $T_C$로 보여라.
:::

:::solution
일반화된 고유공간과 깊이는 [[generalized-eigenspace|일반화된 고유공간]]의 것이고, 최소다항식은 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것이다. $N = T - i_V$, $d_k = \dim \operatorname{Ker} N^k$로 쓴다. $T + 2\, i_V = T - (-2)\, i_V$이다.

**(1)** $p_T = (-1)^6 (t - 1)^4 (t - (-2))^2$이고($(-1)^6 = 1$, [[power-of-a-real-number|실수의 거듭제곱]]의 (5)) $1 \ne -2$이므로, $r = 2$, $\mu = (1, -2)$, $m = (4, 2)$가 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 뜻의 완전 인수분해이다. [[dimension-of-generalized-eigenspace|일반화된 고유공간의 차원]]의 (2)에 의해 $\dim G_1(T) = 4$, $\dim G_{-2}(T) = 2$이다. 완전히 인수분해되는 특성다항식의 (2)의 (ii)에 의해 $1$과 $-2$는 $T$의 고윳값이므로 두 깊이가 정해진다. $1$의 깊이를 $e$라 하자.

[[kernels-of-powers|거듭제곱의 핵과 상의 사슬]]의 (1)에 의해 $d_0 = 0$이다. 일반화된 고유공간의 (1)에 의해 모든 $k$에서 $\operatorname{Ker} N^k \subseteq G_1(T)$이므로 [[dimension-of-subspace|부분공간의 차원]]의 (5)에 의해 $d_k \le 4$이다. $d_2 = 3 \ne 4$이므로 $\operatorname{Ker} N^2 \ne G_1(T)$이고, 일반화된 고유공간의 (6)의 (ii)에 의해 $2 < e$이다. 그러면 같은 항목의 (6)의 (iii)을 $k = 2 < e$에 쓰면 $\operatorname{Ker} N^2 \ne \operatorname{Ker} N^3$이고, 거듭제곱의 핵과 상의 사슬의 (3)에 의해 $d_2 + 1 \le d_3$, 곧 $4 \le d_3$이다. 따라서 $d_3 = 4$이고, 부분공간의 차원의 (5)에 의해 $\operatorname{Ker} N^3 = G_1(T)$이다. 일반화된 고유공간의 (6)의 (ii)에 의해 $e \le 3$이므로 $e = 3$이고, $k \ge 3$이면 $\operatorname{Ker} N^k = G_1(T)$이어서 $d_k = 4$이다. 정리하면 $d_0, d_1, d_2 = 0, 2, 3$이고 $k \ge 3$이면 $d_k = 4$이다.

**(2)** (1)에서 고윳값 $1$의 깊이는 $3$이다. [[rank-nullity-theorem|계수–퇴화차수 정리]]에 의해 $\dim \operatorname{Ker}(T + 2\, i_V) = 6 - 4 = 2$이다. 일반화된 고유공간의 (1)에 의해 이 고유공간은 $G_{-2}(T)$에 포함되고 차원이 같으므로, 부분공간의 차원의 (5)에 의해 두 공간은 같다. 일반화된 고유공간의 (6)의 (iv)에 의해 고윳값 $-2$의 깊이는 $1$이다. [[minimal-polynomial-and-depth|최소다항식의 지수와 깊이]]의 (1)에 의해

$$
m_T = (X - 1)^3 (X + 2)
$$

이다. 고윳값 $1$의 깊이가 $1$이 아니므로 같은 항목의 (5)의 (ii)가 성립하지 않고, (5)의 (i)과 (ii)가 동치이므로 $T$는 대각화 가능이 아니다.

**(3)** $C$는 위삼각행렬([[eigenvalues-of-triangular-matrix|삼각행렬의 고윳값]])이므로 [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]의 (5)를 $\mu = (1, -2)$, $m = (4, 2)$에 쓰면 $p_C = (t - 1)^4 (t + 2)^2$이고, [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (7)에 의해 $p_{T_C} = p_C$이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)로 계산하면 $x = (x_1, \dots, x_6)$에 대하여

$$
\begin{aligned}
(C - I_6)x &= (x_2,\ x_3,\ 0,\ 0, \\
&\qquad -3x_5,\ -3x_6), \\
(C - I_6)^2 x &= (x_3,\ 0,\ 0,\ 0, \\
&\qquad 9x_5,\ 9x_6), \\
(C + 2I_6)x &= (3x_1 + x_2,\ 3x_2 + x_3, \\
&\qquad 3x_3,\ 3x_4,\ 0,\ 0)
\end{aligned}
$$

이다. 둘째 줄은 [[matrix-product|행렬의 곱]]의 (1)에 의해 $(C - I_6)^2 x = (C - I_6)\bigl((C - I_6)x\bigr)$이므로 첫째 줄의 결과에 $C - I_6$을 한 번 더 건 것이다. 따라서 $\{x : (C - I_6)x = 0\} = \operatorname{span}(e_1, e_4)$이고 $\{x : (C - I_6)^2 x = 0\} = \operatorname{span}(e_1, e_2, e_4)$이다. 표준기저의 몇 항으로 된 열 $e_1, e_4$와 $e_1, e_2, e_4$와 $e_1, e_2, e_3, e_4$는 일차결합이 $0$이면 그 값들이 바로 계수이므로 계수가 모두 $0$이어서 일차독립이고, [[dimension-of-subspace|부분공간의 차원]]의 (4)에 의해 앞의 두 핵의 차원은 $2$와 $3$이다. 셋째 줄의 값은 $\operatorname{span}(e_1, e_2, e_3, e_4)$에 들고, 거꾸로 $y = (y_1, y_2, y_3, y_4, 0, 0)$이면 $x_4 = \tfrac{1}{3}y_4$, $x_3 = \tfrac{1}{3}y_3$, $x_2 = \tfrac{1}{3}(y_2 - x_3)$, $x_1 = \tfrac{1}{3}(y_1 - x_2)$, $x_5 = x_6 = 0$으로 $(C + 2I_6)x = y$이므로 상은 이 부분공간이고, 그 차원은 같은 이유로 $4$이다. 곧 $\operatorname{rank}(T_C + 2\, i) = 4$이다. [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (4)와 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (i)에 의해 $(T_C - i)^k = T_{(C - I_6)^k}$이므로 $T = T_C$가 세 조건을 모두 만족한다.
:::

:::exercise[제곱한 사상의 일반화된 고유공간이 더 큰 예]
$V$가 유한차원 벡터공간이고 $T \in L(V, V)$이며 $\lambda$가 실수라 하자.

1. $G_\lambda(T) \subseteq G_{\lambda^2}(T^2)$이고 $G_{-\lambda}(T) \subseteq G_{\lambda^2}(T^2)$임을 보여라.
2. $V = \mathbb{R}^2$, $T = T_D$, $D = \operatorname{diag}(1, -1)$, $\lambda = 1$이면 $G_1(T) \ne G_1(T^2)$임을 보여라.
:::

:::solution
일반화된 고유공간은 [[generalized-eigenspace|일반화된 고유공간]]의 것이고, 거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다. $n = \dim V$이고, $G_\lambda(T)$와 $G_{\lambda^2}(T^2)$는 같은 $n$으로 정한 핵이다.

**(1)** $P = T - \lambda\, i_V$, $Q = T + \lambda\, i_V$로 두자. 거듭제곱의 (1)에 의해 $T^2 = T \circ T$이고, [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (1)과 $T$의 선형성에 의해 모든 $v \in V$에서

$$
\begin{aligned}
(Q \circ P)v &= T(Tv - \lambda v) \\
&\quad + \lambda(Tv - \lambda v) \\
&= T^2 v - \lambda^2 v
\end{aligned}
$$

이고, 같은 계산으로 $(P \circ Q)v = T^2 v - \lambda^2 v$이다. 따라서 $Q \circ P = P \circ Q = T^2 - \lambda^2 i_V$이고, 거듭제곱의 (3)의 (ii)에 의해

$$
\begin{aligned}
(T^2 - \lambda^2 i_V)^n &= Q^n \circ P^n \\
&= P^n \circ Q^n
\end{aligned}
$$

이다. $v \in G_\lambda(T)$이면 $P^n v = 0_V$이므로 $(T^2 - \lambda^2 i_V)^n v = Q^n(0_V) = 0_V$이고 $v \in G_{\lambda^2}(T^2)$이다. $Q = T - (-\lambda)\, i_V$이고 $(-\lambda)^2 = \lambda^2$이므로, $v \in G_{-\lambda}(T)$이면 $Q^n v = 0_V$이고 $(T^2 - \lambda^2 i_V)^n v = P^n(0_V) = 0_V$이다.

**(2)** 거듭제곱의 (8)에 의해 $D^2 = \operatorname{diag}(1, 1) = I_2$이고, 거듭제곱의 (5)의 (i)과 [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $T^2 = T_{D^2} = i_{\mathbb{R}^2}$이다. 그러면 $T^2 - 1\, i_{\mathbb{R}^2} = o$이고 거듭제곱의 (4)의 (iii)에 의해 $(T^2 - i_{\mathbb{R}^2})^2 = o$이므로 $G_1(T^2) = \mathbb{R}^2$이다. 한편 [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (5)의 (i)과 거듭제곱의 (8)에 의해 $(D - I_2)^2 = \operatorname{diag}(0, 4)$이므로, 일반화된 고유공간의 (7)과 [[diagonalizable|대각화 가능]]의 (2)에 의해 $G_1(T) = \{x : 4x_2 = 0\} = \operatorname{span}(e_1)$이다. $e_2 \in G_1(T^2)$이지만 $e_2 \notin G_1(T)$이므로 두 공간은 다르다. 이 예에서 $e_2$는 (1)의 둘째 포함에 의해 $G_{-1}(T)$에서 온 벡터이다.
:::
