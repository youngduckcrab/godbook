---
written_by: Claude
status: reviewed
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.1 Polynomials of Maps and Matrices 의 연습문제(4 × 4 행렬의 특성다항식과 최소다항식), src/jc/jc4.tex:652–705"
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 8절 Complexification and decomplexification, 연습문제 8.5 (p.160)"
added: 2026-11-28
---

:::exercise[대각성분이 0 이고 나머지 성분이 1 인 3 × 3 행렬의 최소다항식]
다음 행렬을 생각하자.

$$
A = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}
$$

1. $A^2 = A + 2I_3$임을 보여라.
2. $m_A = (X - 2)(X + 1)$임을 보여라.
3. $A$의 고윳값을 모두 구하라.
4. $A$가 가역임을 보이고 $A^{-1}$을 $A$의 일차식으로 나타내라.
:::

:::solution
최소다항식은 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것이고, 다항식을 대입한 것은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이다. 실수 $c$에서의 값 $f(c)$는 [[evaluation-homomorphism|대입 준동형]]의 것이다.

**(1)** [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $A^2 = AA$이고, [[matrix-product|행렬의 곱]]의 (2)로 $AA$의 성분을 계산하면 첫째 행은 $(0 + 1 + 1,\ 0 + 0 + 1,\ 0 + 1 + 0) = (2, 1, 1)$, 둘째 행은 $(0 + 0 + 1,\ 1 + 0 + 1,\ 1 + 0 + 0) = (1, 2, 1)$, 셋째 행은 $(0 + 1 + 0,\ 1 + 0 + 0,\ 1 + 1 + 0) = (1, 1, 2)$이다. 예컨대 $(2, 3)$ 성분은 $1 \cdot 1 + 0 \cdot 1 + 1 \cdot 0 = 1$이다. 따라서 $A^2$은 대각성분이 $2$이고 나머지 성분이 $1$인 행렬이고, 이것은 $A + 2I_3$이다.

**(2)** $f = X^2 - X - 2$라 하자. $\mathbb{R}[X]$에서 $(X - 2)(X + 1) = X^2 - X - 2 = f$이다. 대입의 (6)의 (i)과 (1)에 의해 $f(A) = A^2 - A - 2I_3 = O$이므로, 최소다항식의 (5)의 (i)에 의해 $m_A \mid f$이다.

$f = (X - 2)^1 (X - (-1))^1$이고 $2 \ne -1$이므로, [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (6)의 (i)에 의해 $f$를 나누는 모닉 다항식은 $(X - 2)^{k_1}(X + 1)^{k_2}$($k_1, k_2 \in \{0, 1\}$), 곧 $1$, $X + 1$, $X - 2$, $f$이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (1), (6)의 (i)). 최소다항식의 (2)의 (iv)에 의해 $\deg m_A \ge 1$이므로 $m_A \ne 1$이다. $m_A = X - c$($c = -1$이나 $2$)라면 [[minimal-polynomial-examples|최소다항식의 예]]의 (1)에 의해 $A = cI_3$이어야 하는데, $A$의 $(1, 2)$ 성분은 $1$이고 $cI_3$의 $(1, 2)$ 성분은 $0$이므로 그렇지 않다. 따라서 $m_A = f = (X - 2)(X + 1)$이다.

**(3)** [[roots-of-minimal-polynomial|최소다항식의 근과 고윳값]]의 (5)에 의해 실수 $\lambda$가 $A$의 고윳값인 것은 정확히 $m_A(\lambda) = (\lambda - 2)(\lambda + 1) = 0$일 때이고, [[real-number-arithmetic|실수의 계산 법칙]]의 (K10)에 의해 이것은 $\lambda = 2$이거나 $\lambda = -1$일 때이다. 거꾸로 $2$와 $-1$에서 $m_A$의 값은 $0$이다. 따라서 $A$의 고윳값은 정확히 $2$와 $-1$이다.

**(4)** $m_A(0) = -2 \ne 0$이고 $\mathbb{R}[X]$에서 $m_A = X(X - 1) + (-2)$이다. [[polynomial-of-map-invertibility-and-spectral-mapping|다항식을 대입한 사상의 가역성과 스펙트럼 사상 정리]]의 (5)를 $q = X - 1$에 쓰면 $A$는 가역이고

$$
\begin{aligned}
A^{-1} &= -(-2)^{-1}(A - I_3) \\
&= \tfrac{1}{2}(A - I_3)
\end{aligned}
$$

이다. 검산하면 (1)에 의해 $A \cdot \tfrac{1}{2}(A - I_3) = \tfrac{1}{2}(A^2 - A) = \tfrac{1}{2}(2I_3) = I_3$이다.
:::

:::exercise[실수배 단위행렬이 아닌 2 × 2 행렬의 최소다항식]
1. $2 \times 2$ 행렬 $A$가 어떤 실수 $c$로도 $cI_2$가 아니면 $m_A = X^2 - (\operatorname{tr} A)X + \det A$임을 보여라.
2. $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$와 $\begin{pmatrix} 0 & 1 \\ -4 & 4 \end{pmatrix}$의 최소다항식을 구하라.
:::

:::solution
최소다항식은 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것이고, 대응하는 다항식 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$는 [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 것이다. 차수, 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이다.

**(1)** 최소다항식의 (4)를 $n = 2$에 쓰면 $1 \le \deg m_A \le 2$이다. $\deg m_A = 1$이라 하자. 차수의 (1)에 의해 $m_A = a + bX$($a = \operatorname{coef}_0(m_A)$, $b = \operatorname{coef}_1(m_A)$)이고 $m_A$가 모닉이므로 $b = 1$이다. $c = -a$로 두면 $m_A = X - c$이고, [[minimal-polynomial-examples|최소다항식의 예]]의 (1)에 의해 $A = cI_2$가 되어 가정과 어긋난다. 따라서 $\deg m_A = 2$이다. 최소다항식의 (4)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = (-1)^2 m_A = m_A$이고, 다항식으로 옮긴 특성다항식의 (3)의 (iii)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = \det A - (\operatorname{tr} A)X + X^2$이다.

**(2)** 두 행렬은 $(1, 2)$ 성분이 $0$이 아니므로 어떤 $cI_2$도 아니다. [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)에 의해 첫째 행렬은 대각합 $5$, 행렬식 $4 - 6 = -2$이고, 둘째 행렬은 대각합 $4$, 행렬식 $0 - (-4) = 4$이다. (1)에 의해 최소다항식은 차례로 $X^2 - 5X - 2$와 $X^2 - 4X + 4 = (X - 2)^2$이다.
:::

:::exercise[최소다항식이 X² + 1 인 사상이 있는 공간의 차원]
$V$가 유한차원 벡터공간이고 $T \in L(V, V)$의 최소다항식이 $m_T = X^2 + 1$이라 하자.

1. $T$에는 고윳값이 없음을 보여라.
2. $T$가 동형사상이고 $T^{-1} = -T$임을 보여라.
3. $\dim V$가 $2$ 이상인 짝수임을 보여라. $\dim V = 2$인 예를 들어라.
:::

:::solution
최소다항식은 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것이고, 고윳값은 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것이다. 실수 $c$에서의 값 $f(c)$는 [[evaluation-homomorphism|대입 준동형]]의 것이다.

**(1)** [[roots-of-minimal-polynomial|최소다항식의 근과 고윳값]]의 (1)에 의해 실수 $\lambda$가 $T$의 고윳값인 것은 정확히 $m_T(\lambda) = \lambda^2 + 1 = 0$일 때이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $\lambda^2 = \lambda\lambda$이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii), (ii)에 의해 $0 \le \lambda\lambda$이고 $0 < 1$이므로 같은 항목의 (2)의 (iv)에 의해 $0 = 0 + 0 < \lambda\lambda + 1$이다. 따라서 $m_T(\lambda) \ne 0$이고, 어떤 실수도 $T$의 고윳값이 아니다.

**(2)** $m_T(0) = 1 \ne 0$이고 $\mathbb{R}[X]$에서 $m_T = X \cdot X + 1$이다. [[polynomial-of-map-invertibility-and-spectral-mapping|다항식을 대입한 사상의 가역성과 스펙트럼 사상 정리]]의 (2)를 $q = X$에 쓰면 $T$는 동형사상이고 $T^{-1} = -m_T(0)^{-1}\, X(T) = -T$이다([[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (2)).

**(3)** $m_T \ne 1$이므로 최소다항식의 (3)의 (v)에 의해 $V \ne \{0_V\}$이고, [[dimension|차원]]의 (3)에 의해 $n = \dim V \ge 1$이다. $n$이 홀수라 하자. [[odd-dimension-has-real-eigenvalue|홀수 차원의 실고윳값]]의 (4)에 의해 $T$는 고윳값을 가지므로 (1)과 어긋난다. [[even-and-odd|짝수와 홀수]]에서 받아들인 대로 모든 정수는 짝수이거나 홀수이므로 $n$은 짝수이다. $n = 2a$인 정수 $a$가 있다. $a \le 0$이면 $n = a + a \le 0$이므로 $n \ge 1$에 의해 $a \ge 1$이고, $n = a + a \ge 1 + 1 = 2$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (2)의 (iii)).

예로 [[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (1)의 $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$에 대하여 $T_J : \mathbb{R}^2 \to \mathbb{R}^2$를 보자. [[minimal-polynomial-examples|최소다항식의 예]]의 (3)에 의해 $m_J = X^2 + 1$이고, 최소다항식의 (2)의 (iv)에 의해 $m_{T_J} = m_J$이다. [[dimension|차원]]의 (4)에 의해 $\dim \mathbb{R}^2 = 2$이다.
:::

:::exercise[두 불변 평면으로 나뉘는 한 4 × 4 행렬의 최소다항식]
다음 행렬을 생각하자.

$$
A = \begin{pmatrix} 0 & -1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 \end{pmatrix}
$$

$T = T_A : \mathbb{R}^4 \to \mathbb{R}^4$이고, $V_1 = \operatorname{span}(e_1, e_2)$, $V_2 = \operatorname{span}(e_3, e_4)$라 하자.

1. $V_1$과 $V_2$가 $T$-불변이고 $V_1 + V_2 = \mathbb{R}^4$임을 보여라.
2. $m_{T|_{V_1}} = X^2 + 1$이고 $m_{T|_{V_2}} = (X - 1)^2$임을 보여라.
3. $m_A = (X^2 + 1)(X - 1)^2$임을 보여라.
4. $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$와 $A$의 고윳값을 구하라.
:::

:::solution
최소다항식은 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것이고, 다항식을 대입한 것은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이며, 불변 부분공간과 제한한 사상은 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이다. 서로소는 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 것이고, 아래에서 "베주의 (n)"이라 쓴다.

**(1)** [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $Te_k$는 $A$의 $k$번째 열이므로 $Te_1 = e_2$, $Te_2 = -e_1$, $Te_3 = e_3$, $Te_4 = e_3 + e_4$이다. [[linear-combination-and-span|일차결합과 생성]]의 정의에 의해 $V_1$의 원소는 $v = \alpha e_1 + \beta e_2$ 꼴이고, $T$가 [[linear-map|선형사상]]이므로 $Tv = \alpha e_2 - \beta e_1 \in V_1$이다. 같은 방법으로 $V_2$의 원소 $v = \gamma e_3 + \delta e_4$에서 $Tv = \gamma e_3 + \delta(e_3 + e_4) = (\gamma + \delta)e_3 + \delta e_4 \in V_2$이다. 따라서 $V_1$과 $V_2$는 $T$-불변이다. [[standard-basis|표준기저]]의 (3)에 의해 모든 $x \in \mathbb{R}^4$에서 $x = (x_1 e_1 + x_2 e_2) + (x_3 e_3 + x_4 e_4)$이고 앞 괄호는 $V_1$에, 뒤 괄호는 $V_2$에 드므로 $V_1 + V_2 = \mathbb{R}^4$이다([[independent-subspaces|일차독립인 부분공간들]]의 합의 정의).

**(2)** $e_1, e_2$는 표준기저 $e_1, \dots, e_4$의 처음 두 항이고 일차독립이며(표준기저의 (3)에 의해 $\alpha e_1 + \beta e_2 = (\alpha, \beta, 0, 0)$이 영벡터이면 $\alpha = \beta = 0$이다) $V_1$을 생성하므로 $V_1$의 [[basis|기저]]이다. 같은 이유로 $e_3, e_4$는 $V_2$의 기저이다. (1)의 $Te_1 = 0e_1 + 1e_2$, $Te_2 = (-1)e_1 + 0e_2$, $Te_3 = 1e_3 + 0e_4$, $Te_4 = 1e_3 + 1e_4$와 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (2)에 의해

$$
\begin{aligned}
[T|_{V_1}]_{e_1, e_2} &= \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = J, \\
[T|_{V_2}]_{e_3, e_4} &= \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = N
\end{aligned}
$$

이다. 최소다항식의 (5)의 (ii)에 의해 $m_{T|_{V_1}} = m_J$이고 $m_{T|_{V_2}} = m_N$이다. [[minimal-polynomial-examples|최소다항식의 예]]의 (3)에 의해 $m_J = X^2 + 1$이다.

$m_N$을 구하자. 대입의 (6)의 (ii), (iv)에 의해 $(X - 1)(N) = N - I_2 = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \ne O$이고, $\bigl((X - 1)^2\bigr)(N) = (N - I_2)^2$이며 [[matrix-product|행렬의 곱]]의 (2)로 계산하면 이것은 $O$이다. 최소다항식의 (5)의 (i)에 의해 $m_N \mid (X - 1)^2$이고, 베주의 (6)의 (i)에 의해 $(X - 1)^2$을 나누는 모닉 다항식은 $1$, $X - 1$, $(X - 1)^2$이다. 최소다항식의 (2)의 (iv)에 의해 $\deg m_N \ge 1$이므로 $m_N \ne 1$이고, $(X - 1)(N) \ne O$이므로 최소다항식의 (5)의 (i)($m_N(N) = O$)에 의해 $m_N \ne X - 1$이다. 따라서 $m_N = (X - 1)^2$이다.

**(3)** $h = (X^2 + 1)(X - 1)^2$이라 하자. (1)과 최소다항식의 (6)의 (ii)를 $p = 2$에 쓰면, 모든 $f \in \mathbb{R}[X]$에서 $m_T \mid f$인 것은 정확히 $X^2 + 1 \mid f$이고 $(X - 1)^2 \mid f$일 때이다. 이것을 (가)라 부른다.

$h$는 $X^2 + 1$과 $(X - 1)^2$의 배수이므로 (가)에 의해 $m_T \mid h$이다. 또 $m_T \mid m_T$이므로 (가)에 의해 $X^2 + 1 \mid m_T$이고 $(X - 1)^2 \mid m_T$이다. $X^2 + 1$에 $1$을 대입한 값은 $2 \ne 0$이므로 베주의 (2)의 (iv)에 의해 $X^2 + 1$과 $X - 1$은 서로소이고, 베주의 (2)의 (i)과 (3)에 의해 $(X - 1)^2$과 $X^2 + 1$도 서로소이다. 베주의 (4)의 (ii)에 의해 $h = (X^2 + 1)(X - 1)^2 \mid m_T$이다.

$m_T \mid h$이므로 최소다항식의 (3)의 (ii)에 의해 $h(T) = o$이다. $h$는 두 모닉 다항식의 곱이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 모닉이다. $h \mid m_T$이므로 $m_T = hu$인 $u$가 있고, $m_T \ne 0$이므로 $u \ne 0$이며 같은 항목의 (5)에 의해 $\deg m_T = \deg h + \deg u \ge \deg h$이다. 최소다항식의 (3)의 (iii)에 의해 $\deg m_T \le \deg h$이므로 $\deg h = \deg m_T$이고, 최소다항식의 (3)의 (iv)에 의해 $h = m_T$이다. 최소다항식의 (2)의 (iv)에 의해 $m_A = m_{T_A} = h$이다.

**(4)** 다항식의 차수의 (5)에 의해 $\deg m_A = 2 + 2 = 4$이다. 최소다항식의 (4)를 $n = 4$에 쓰면 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = (-1)^4 m_A = (X^2 + 1)(X - 1)^2$이고, 전개하면 $X^4 - 2X^3 + 2X^2 - 2X + 1$이다. [[roots-of-minimal-polynomial|최소다항식의 근과 고윳값]]의 (5)에 의해 실수 $\lambda$가 $A$의 고윳값인 것은 정확히 $(\lambda^2 + 1)(\lambda - 1)^2 = 0$일 때이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii), (ii)와 (2)의 (iv)에 의해 $0 < \lambda\lambda + 1 = \lambda^2 + 1$이므로 [[real-number-arithmetic|실수의 계산 법칙]]의 (K10)에 의해 이것은 $\lambda - 1 = 0$일 때이다. 곧 $A$의 고윳값은 $1$뿐이다.
:::

:::exercise[최소다항식이 같지만 닮지 않은 두 대각행렬]
$D_1 = \operatorname{diag}(1, 1, 2)$, $D_2 = \operatorname{diag}(1, 2, 2)$라 하자.

1. $m_{D_1} = m_{D_2} = (X - 1)(X - 2)$임을 보여라.
2. $D_1$과 $D_2$가 닮지 않았음을 보여라.
3. "최소다항식이 같은 두 $n \times n$ 행렬은 닮았다"는 거짓임을 확인하라. 거꾸로 닮은 두 행렬의 최소다항식은 어떤가?
:::

:::solution
최소다항식은 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것이고, 닮음은 [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 것이다.

**(1)** $f = (X - 1)(X - 2)$라 하면 $f(1) = 0$, $f(2) = 0$이다([[evaluation-homomorphism|대입 준동형]]). [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (5)의 (ii)에 의해 $f(D_1) = \operatorname{diag}(f(1), f(1), f(2)) = O$이고 $f(D_2) = \operatorname{diag}(f(1), f(2), f(2)) = O$이다. 최소다항식의 (5)의 (i)에 의해 $m_{D_1} \mid f$이고 $m_{D_2} \mid f$이다. $1 \ne 2$이므로 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (6)의 (i)에 의해 $f$를 나누는 모닉 다항식은 $1$, $X - 1$, $X - 2$, $f$이다. 최소다항식의 (2)의 (iv)에 의해 두 최소다항식의 차수는 $1$ 이상이므로 $1$이 아니다. $m_{D_i} = X - c$라면 [[minimal-polynomial-examples|최소다항식의 예]]의 (1)에 의해 $D_i = cI_3$이어야 하는데, $D_1$과 $D_2$는 모두 $(1, 1)$ 성분이 $1$이고 $(3, 3)$ 성분이 $2$이므로 어떤 $cI_3$도 아니다. 따라서 $m_{D_1} = m_{D_2} = f$이다.

**(2)** [[trace|대각합]]의 정의에 의해 $\operatorname{tr} D_1 = 1 + 1 + 2 = 4$이고 $\operatorname{tr} D_2 = 1 + 2 + 2 = 5$이다. 두 행렬이 닮았다면 [[similarity-invariants|닮음으로 바뀌지 않는 양]]의 (1)에 의해 대각합이 같아야 하므로, $D_1$과 $D_2$는 닮지 않았다.

**(3)** (1)과 (2)에 의해 $n = 3$, $D_1$, $D_2$에서 주장은 거짓이다. 거꾸로 최소다항식의 (5)의 (iii)에 의해 닮은 두 행렬의 최소다항식은 같다.
:::
