---
title: 심플렉틱 행렬
title_en: Symplectic Matrix
aliases: [심플렉틱 형식, 사교행렬, symplectic matrix, standard symplectic form, linear canonical transformation]
kind: definition
field: linear-algebra
msc: ["15B99", "37J11", "53D05"]
level: undergrad
summary: 앞쪽 n 개와 뒤쪽 n 개의 좌표를 짝지어 만든 교대형식을 보존하는 2n × 2n 행렬을 심플렉틱 행렬이라 한다. 이 행렬들이 곱, 역행렬, 전치에 닫혀 있고 행렬식이 1 이며, 고윳값이 역수와 짝을 이룬다는 것을 보인다.
requires: [real-number-arithmetic, mathematical-induction, factorial-from-zero, real-function-space, standard-basis, matrix, matrix-vector-product, matrix-product, matrix-product-properties, transpose, invertible-matrix, inverse-matrix-properties, one-sided-inverse-of-square-matrix, diagonalizable, determinant, determinant-of-product, determinant-of-transpose, matrix-of-a-linear-map, coefficients-of-polynomial-function, characteristic-polynomial, eigenvalue-and-eigenvector, eigenvalue-iff-root, complex-field, complex-roots-of-characteristic-polynomial, standard-inner-product, orthogonal-matrix, self-adjoint-map, block-triangular-determinant, alternating-form, basis-of-alternating-forms, wedge-product, wedge-product-properties, wedge-of-linear-forms, pullback-of-an-alternating-form, unitary-matrix, realification-of-complex-matrices, matrix-exponential, complex-matrix-exponential-laws, derivative-of-matrix-exponential, matrix-valued-functions, skew-symmetric-linear-system]
sources:
  - ref: brauner-analytical-mechanics
    loc: "6.2.2절의 Example 6.7, 식 (6.27), (6.28), pp.115–116"
    checked: original
    note: "출처는 정준 좌표의 선형 변환을 PᵀΩP = Ω 인 행렬 P 로 적고, 이런 행렬 전체를 심플렉틱 군이라 하며, n = 1 일 때 회전이 그 예임을 든다. 예시 '평면의 회전, 늘리고 줄이기, 밀기'의 회전이 식 (6.28)의 행렬이다. 같은 예에서 α = π/2 로 둔 변환의 행렬이 𝕁₁ 이고, 반례 '두 좌표를 맞바꾸기만 하기'의 끝에 나오는 𝕁 와 같다."
  - ref: cannas-symplectic-geometry
    loc: "1.1절 Symplectic Linear Algebra, pp.5–6; 1.2절, 각주 6, p.7; 3.1절의 Example 와 각주 22, p.29"
    checked: original
    note: "출처는 벡터공간 위의 비퇴화 교대 쌍선형 형식과 그것을 보존하는 동형사상을 정의한다. 표준 형식의 행렬 (0 Id; −Id 0)이 이 항목의 𝕁ₙ 이다. p.5 는 표준 형식을 쌍대기저의 쐐기곱의 합으로 적는다((1)). (5)의 증명이 쓰는, 표준 형식을 n 번 쐐기곱한 것이 0 이 아니라는 사실은 각주 6 에 있다. 3.1절의 예는 심플렉틱 행렬, 직교행렬, 복소 선형사상의 세 군 가운데 어느 둘의 교집합도 유니터리 군이라고 적는데, (8)과 같은 사실이다."
  - ref: nicacio-williamson-theorem
    loc: "II절의 식 (13), (14)와 그 앞뒤 문단, pp.3–4; III절 A, 식 (28), (29), p.5; 참고문헌 [22], p.13; 보충 자료 SM2절, 식 (SM-23), Supplementary Material-2"
    checked: original
    note: "출처는 SᵀJS = J 로 정의하고 역행렬의 식, n = 1 일 때는 행렬식이 1 이라는 것과 같은 조건이라는 것((4)), 행렬식이 늘 1 이라는 것을 적는다. 마지막 것은 참고문헌 [22]에서 파피안의 등식으로 줄거리를 적고 다른 문헌들을 든다. 이 항목은 교대형식의 당김으로 증명한다. 대칭행렬 K 에 대하여 exp(t𝕁K) 가 심플렉틱이라는 (7)의 한쪽은 p.5 의 식 (29)가 까닭과 함께 적고, 식 (SM-23)에도 있다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.3절, 식 (8.45), p.239; 8.4절, 식 (8.55), p.242; 문제 8.14, 8.15, p.246"
    checked: original
    note: "출처는 MJMᵀ = J 인 행렬의 군을 심플렉틱 군이라 한다. (2)에 의해 이 항목의 정의와 같은 조건이다. 문제 8.14 는 이것이 군이라는 것, 행렬식의 제곱이 1 이라는 것, 특성다항식의 등식((6)의 (i))을 보이라 하고, 문제 8.15 의 선형 변환은 (3)의 첫째 행렬과 같은 꼴이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 영벡터·영행렬에서 거짓이던 설명 문장과 출처 메모를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이다. [[matrix|행렬]]은 모두 실행렬이고, $\mathbb{R}^{2n}$에는 [[standard-inner-product|표준내적]]을 준다. $n \times n$ 행렬 넷으로 $2n \times 2n$ 행렬을 블록으로 쓰는 것은 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 것이다. $\mathbb{R}^{2n}$의 원소를 처음 $n$개의 값 $q \in \mathbb{R}^n$과 나머지 $n$개의 값 $p \in \mathbb{R}^n$으로 나누어 $(q, p)$로 쓴다.

**행렬 $\mathbb{J}_n$과 형식 $\omega_0$.**
$$
\mathbb{J}_n = \begin{pmatrix} O & I_n \\ -I_n & O \end{pmatrix}
$$
으로 두고, $n$이 분명하면 $\mathbb{J}$로 쓴다. [[realification-of-complex-matrices|복소 행렬을 실행렬로 옮기기]]의 $\mathsf{J}_n$과는 부호가 달라 $\mathbb{J}_n = -\mathsf{J}_n$이다. $v, w \in \mathbb{R}^{2n}$에 대하여
$$
\omega_0(v, w) = \langle v, \mathbb{J}w \rangle
$$
로 두고 $\omega_0$을 $\mathbb{R}^{2n}$의 **표준 심플렉틱 형식**(standard symplectic form)이라 한다. $v = (q, p)$이고 $w = (q', p')$이면 $\omega_0(v, w) = \langle q, p' \rangle - \langle p, q' \rangle$이다.

**심플렉틱 행렬.** $2n \times 2n$ 행렬 $S$가 **심플렉틱 행렬**(symplectic matrix)인 것은 정확히
$$
S^T \mathbb{J} S = \mathbb{J}
$$
일 때이다. $S$가 "심플렉틱이다"라고도 한다.

다음이 성립한다. $S$는 $2n \times 2n$ 행렬이다.

1. (형식의 보존) $\mathbb{J}^T = -\mathbb{J}$, $\mathbb{J}\mathbb{J} = -I_{2n}$, $\mathbb{J}^{-1} = -\mathbb{J}$이다. $\omega_0$은 $\mathbb{R}^{2n}$ 위의 [[alternating-form|2-교대형식]]이고, $j$번째 좌표와 $(n + j)$번째 좌표를 주는 $1$-교대형식을 $dq_j$, $dp_j$로 쓰면
   $$
   \begin{aligned}
   \omega_0 &= dq_1 \wedge dp_1 + \cdots \\
   &\quad + dq_n \wedge dp_n
   \end{aligned}
   $$
   이다($\wedge$는 [[wedge-product|쐐기곱]]). $S$가 심플렉틱인 것은 정확히 모든 $v, w$에서 $\omega_0(Sv, Sw) = \omega_0(v, w)$일 때이다.
2. (곱, 역행렬, 전치) $I_{2n}$과 $\mathbb{J}$는 심플렉틱이다. $S$, $S'$이 심플렉틱이면 $SS'$도 심플렉틱이다. $S$가 심플렉틱이면 $S$는 가역이고 $S^{-1} = -\mathbb{J}S^T\mathbb{J}$이며, $S^{-1}$과 $S^T$도 심플렉틱이다. 특히 $S\mathbb{J}S^T = \mathbb{J}$이다.
3. (블록으로 쓴 조건) $S = \begin{pmatrix} A & B \\ C & D \end{pmatrix}$가 심플렉틱인 것은 정확히 $A^T C$와 $B^T D$가 [[self-adjoint-map|대칭행렬]]이고 $A^T D - C^T B = I_n$일 때이다. 특히 $A$가 가역인 $n \times n$ 행렬이고 $G$가 $n \times n$ 대칭행렬이면 다음 세 행렬은 심플렉틱이다.
   $$
   \begin{aligned}
   &\begin{pmatrix} A & O \\ O & (A^T)^{-1} \end{pmatrix},\quad
   \begin{pmatrix} I_n & G \\ O & I_n \end{pmatrix}, \\
   &\begin{pmatrix} I_n & O \\ G & I_n \end{pmatrix}
   \end{aligned}
   $$
4. ($n = 1$) $2 \times 2$ 행렬 $S$가 심플렉틱인 것은 정확히 $\det S = 1$일 때이다.
5. (행렬식) $S$가 심플렉틱이면 $\det S = 1$이다.
6. (고윳값의 짝) $S$가 심플렉틱이라 하고 [[characteristic-polynomial|특성다항식]] $p_S$의 $t^k$의 계수를 $c_k$라 하자.
   - (i) $x \ne 0$인 모든 실수 $x$에서 $x^{2n} p_S(1/x) = p_S(x)$이고, $0 \le k \le 2n$인 모든 $k$에서 $c_k = c_{2n-k}$이다.
   - (ii) 복소수 $w$가 $S$의 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]이면 $w \ne 0$이고 $1/w$과 $\overline{w}$도 그렇다. 특히 실수 $\lambda$가 $S$의 고윳값이면 $\lambda \ne 0$이고 $1/\lambda$도 $S$의 고윳값이다.
7. (행렬 지수) $X$가 $2n \times 2n$ 행렬이라 하자. 모든 실수 $t$에서 [[matrix-exponential|행렬 지수]] $\exp(tX)$가 심플렉틱인 것은 정확히 $X = \mathbb{J}K$인 $2n \times 2n$ 대칭행렬 $K$가 있을 때이다.
8. (직교행렬인 경우) $S$가 [[orthogonal-matrix|직교행렬]]이면, $S$가 심플렉틱인 것은 정확히 $S = \mathsf{R}_n(C)$인 $n \times n$ [[unitary-matrix|유니터리 행렬]] $C$가 있을 때이다. $\mathsf{R}_n$은 복소 행렬을 실행렬로 옮기는 함수이다.
:::

:::english
Let $n$ be a natural number; all matrices are real. Write elements of $\mathbb{R}^{2n}$ as $(q, p)$ with $q, p \in \mathbb{R}^n$. Let $\mathbb{J} = \mathbb{J}_n$ be the block matrix displayed above; it is $-\mathsf{J}_n$, where $\mathsf{J}_n$ is the matrix used for realification. The form $\omega_0(v, w) = \langle v, \mathbb{J}w\rangle$ is called the **standard symplectic form**; for $v = (q, p)$ and $w = (q', p')$ it equals $\langle q, p'\rangle - \langle p, q'\rangle$. A $2n \times 2n$ matrix $S$ is **symplectic** when $S^T\mathbb{J}S = \mathbb{J}$. (1) $\mathbb{J}^T = -\mathbb{J}$, $\mathbb{J}\mathbb{J} = -I_{2n}$, $\mathbb{J}^{-1} = -\mathbb{J}$; $\omega_0$ is an alternating $2$-form, equal to $dq_1 \wedge dp_1 + \cdots + dq_n \wedge dp_n$; and $S$ is symplectic exactly when $\omega_0(Sv, Sw) = \omega_0(v, w)$ for all $v, w$. (2) $I_{2n}$ and $\mathbb{J}$ are symplectic, and products of symplectic matrices are symplectic. A symplectic $S$ is invertible with $S^{-1} = -\mathbb{J}S^T\mathbb{J}$, and $S^{-1}$ and $S^T$ are symplectic; in particular $S\mathbb{J}S^T = \mathbb{J}$. (3) The block matrix $S$ with blocks $A, B, C, D$ is symplectic exactly when $A^TC$ and $B^TD$ are symmetric and $A^TD - C^TB = I_n$. In particular the three matrices displayed above are symplectic for invertible $A$ and symmetric $G$. (4) A $2 \times 2$ matrix is symplectic exactly when its determinant is $1$. (5) If $S$ is symplectic, then $\det S = 1$. (6) Let $S$ be symplectic and let $c_k$ be the coefficient of $t^k$ in its characteristic polynomial $p_S$. (i) $x^{2n}p_S(1/x) = p_S(x)$ for real $x \ne 0$, and $c_k = c_{2n-k}$ for $0 \le k \le 2n$. (ii) If a complex number $w$ is a root of the characteristic polynomial, then $w \ne 0$ and $1/w$ and $\overline{w}$ are roots as well; in particular, if a real $\lambda$ is an eigenvalue of $S$, then $\lambda \ne 0$ and $1/\lambda$ is an eigenvalue. (7) For a $2n \times 2n$ matrix $X$, the matrix $\exp(tX)$ is symplectic for all real $t$ exactly when $X = \mathbb{J}K$ for some symmetric $K$. (8) An orthogonal matrix $S$ is symplectic exactly when $S = \mathsf{R}_n(C)$ for some unitary $n \times n$ matrix $C$.
:::

## 직관

직교행렬은 길이를 재는 내적을 보존하는 행렬입니다. 심플렉틱 행렬은 내적 대신 $\omega_0$을 보존하는 행렬입니다. $n = 1$이면 $\omega_0(v, w) = q p' - p q'$이고, 이것은 $v$와 $w$를 두 변으로 하는 평행사변형의 넓이에 부호를 붙인 수입니다. 그래서 평면에서는 심플렉틱 행렬이 부호 있는 넓이를 보존하는 행렬과 같습니다.

$n \ge 2$이면 $\omega_0$은 넓이 $n$개를 더한 것입니다. 두 벡터를 $(q_1, p_1)$ 평면, $(q_2, p_2)$ 평면, …에 하나씩 내려 그림자가 만드는 평행사변형의 부호 있는 넓이를 구하고 모두 더합니다. 이 합이 보존되면 $2n$차원의 부피도 보존됩니다. (5)가 그 말입니다. 거꾸로는 되지 않습니다. 부피만 보존하는 행렬은 이 합을 바꿀 수 있습니다.

짝을 이룬 두 좌표는 서로 반대로 움직입니다. (3)의 첫째 행렬에서 $n = 1$로 두면 $q$를 $a$배 늘일 때 $p$는 $1/a$배가 됩니다. (6)에서 $\lambda$와 $1/\lambda$이 함께 고윳값이 되는 것은 이 현상이 일반적으로 남은 모습입니다.

## 증명

:::idea
(1)–(4)는 블록 계산이다. (5)는 $\omega_0$을 $n$번 쐐기곱한 것이 행렬식의 $0$이 아닌 상수배라는 것을 쓴다. $S$가 $\omega_0$을 보존하면 이 형식도 보존하므로 행렬식이 $1$이다. (6)은 $S^{-1}$이 $S^T$와 닮았다는 것, (7)은 $\exp(tX)^T\mathbb{J}\exp(tX)$를 미분하는 것이다.
:::

:::hint
(5)에서 $\theta_j = dq_j \wedge dp_j$라 두면 $\theta_i \wedge \theta_j = \theta_j \wedge \theta_i$이고 $\theta_j \wedge \theta_j = 0$이다. $(\theta_1 + \theta_2) \wedge (\theta_1 + \theta_2)$부터 계산해 본다.
:::

:::hint
(8)에서는 직교행렬이면 $S^T\mathbb{J}S = \mathbb{J}$가 $\mathbb{J}S = S\mathbb{J}$와 같다는 것을 본다.
:::

:::proof
**(1)** 앞의 세 식은 블록의 곱(블록 삼각행렬의 행렬식의 (1)의 (iii))과 성분에서 바로 나온다. $\mathbb{J}w = (p', -q')$이므로 $\omega_0(v, w) = \langle q, p' \rangle - \langle p, q' \rangle$이다. $dq_j(v) = q_j$, $dp_j(v) = p_j$이고 쐐기곱의 (6)의 (i)에 의해
$$
\begin{aligned}
&(dq_j \wedge dp_j)(v, w) \\
&\quad = q_j p_j' - q_j' p_j
\end{aligned}
$$
이므로 $j$에 대해 더하면 $\omega_0(v, w)$이다. 따라서 $\omega_0$은 $2$-교대형식의 합이고 $2$-교대형식이다. 표준내적의 (4)에 의해 $\omega_0(Sv, Sw) = \langle Sv, \mathbb{J}Sw \rangle = \langle v, S^T\mathbb{J}Sw \rangle$이다. 모든 $v$, $w$에서 이것이 $\langle v, \mathbb{J}w \rangle$와 같은 것은 정확히 $S^T\mathbb{J}S = \mathbb{J}$일 때이다($v$, $w$에 [[standard-basis|표준기저]]의 벡터를 넣으면 성분이 나온다).

**(2)** $I_{2n}^T\mathbb{J}I_{2n} = \mathbb{J}$이고 $\mathbb{J}^T\mathbb{J}\mathbb{J} = -\mathbb{J}\mathbb{J}\mathbb{J} = \mathbb{J}$이다. $S$, $S'$이 심플렉틱이면 $(SS')^T\mathbb{J}SS' = S'^T(S^T\mathbb{J}S)S' = S'^T\mathbb{J}S' = \mathbb{J}$이다. $S$가 심플렉틱이면
$$
\begin{aligned}
(-\mathbb{J}S^T\mathbb{J})S &= -\mathbb{J}(S^T\mathbb{J}S) \\
&= -\mathbb{J}\mathbb{J} = I_{2n}
\end{aligned}
$$
이므로 [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (1)에 의해 $S$는 가역이고 $S^{-1} = -\mathbb{J}S^T\mathbb{J}$이다. 따라서 $S(-\mathbb{J}S^T\mathbb{J}) = I_{2n}$이고, 오른쪽에 $\mathbb{J}$를 곱하면 $\mathbb{J}\mathbb{J} = -I_{2n}$에 의해 $S\mathbb{J}S^T = \mathbb{J}$이다. 이것은 $S^T$가 심플렉틱이라는 말이다. 끝으로 $S^T\mathbb{J}S = \mathbb{J}$의 왼쪽에 $(S^{-1})^T$를, 오른쪽에 $S^{-1}$을 곱하면 $\mathbb{J} = (S^{-1})^T\mathbb{J}S^{-1}$이다.

**(3)** $\mathbb{J}S = \begin{pmatrix} C & D \\ -A & -B \end{pmatrix}$이고 $S^T = \begin{pmatrix} A^T & C^T \\ B^T & D^T \end{pmatrix}$이므로 $S^T\mathbb{J}S$의 네 블록은
$$
\begin{pmatrix} A^T C - C^T A & A^T D - C^T B \\ B^T C - D^T A & B^T D - D^T B \end{pmatrix}
$$
이다. 왼쪽 위 블록이 $O$인 것은 $(A^T C)^T = A^T C$와 같고, 오른쪽 아래 블록이 $O$인 것은 $(B^T D)^T = B^T D$와 같다. 왼쪽 아래 블록은 오른쪽 위 블록의 전치에 $-1$을 곱한 것이므로, 오른쪽 위 블록이 $I_n$이면 저절로 $-I_n$이다. 세 행렬이 조건을 만족하는 것은 넣어 보면 된다. 첫째 행렬에서는 $A^T(A^T)^{-1} = I_n$이고, 둘째와 셋째에서는 $B^T D$와 $A^T C$가 각각 $G^T = G$와 $G$이다.

**(4)** $n = 1$이면 네 블록은 수 $a$, $b$, $c$, $d$이고 $1 \times 1$ 행렬은 모두 대칭이므로, (3)의 조건은 $ad - cb = 1$이다. 왼쪽은 $\det S$이다.

**(5)** $\theta_j = dq_j \wedge dp_j$라 하자. [[wedge-product-properties|쐐기곱의 성질]]의 (2)에 의해 $\theta_i \wedge \theta_j = \theta_j \wedge \theta_i$이고, [[wedge-of-linear-forms|1-교대형식의 쐐기곱과 행렬식]]의 (3)의 (ii)와 쐐기곱의 성질의 (5)에 의해 $\theta_j \wedge \theta_j = 0$이다. $1 \le m \le n$일 때 $\sigma_m = \theta_1 + \cdots + \theta_m$이라 하고, $2$-교대형식 $\sigma$를 $r$번 쐐기곱한 것을 $\sigma^{(r)}$로 쓰자. 다음을 $m$에 대한 귀납법으로 보인다.
$$
\begin{aligned}
\sigma_m^{(m)} &= m!\;\theta_1 \wedge \cdots \wedge \theta_m, \\
\sigma_m^{(m+1)} &= 0
\end{aligned}
$$
$m = 1$이면 $\sigma_1^{(1)} = \theta_1$이고 $\sigma_1^{(2)} = \theta_1 \wedge \theta_1 = 0$이다. $m < n$이고 $m$에서 성립한다고 하자. $\sigma = \sigma_m$, $\theta = \theta_{m+1}$이라 하면 $\sigma \wedge \theta = \theta \wedge \sigma$이고 $\theta \wedge \theta = 0$이므로, $r$에 대한 귀납법으로 $r \ge 2$인 모든 정수 $r$에서
$$
\begin{aligned}
(\sigma + \theta)^{(r)} &= \sigma^{(r)} \\
&\quad + r\,\sigma^{(r-1)} \wedge \theta
\end{aligned}
$$
이다. $r = 2$이면 $\sigma^{(2)} + 2\,\sigma \wedge \theta$이고, $r$에서 성립하면 $\sigma + \theta$를 한 번 더 곱해 $\sigma^{(r+1)} + \sigma^{(r)} \wedge \theta + r\,\sigma^{(r)} \wedge \theta$를 얻기 때문이다. $r = m + 1$로 두면 $\sigma^{(m+1)} = 0$이므로 $\sigma_{m+1}^{(m+1)} = (m + 1)\,m!\;\theta_1 \wedge \cdots \wedge \theta_m \wedge \theta_{m+1}$이다. $r = m + 2$로 두면 두 항이 모두 $\sigma^{(m+1)} = 0$을 인수로 가지므로 $\sigma_{m+1}^{(m+2)} = 0$이다. 귀납이 끝났다.

이제 $\Omega = \omega_0^{(n)} = n!\;\theta_1 \wedge \cdots \wedge \theta_n$이라 하자. 쐐기곱의 성질의 (5)에 의해 $\theta_1 \wedge \cdots \wedge \theta_n = dq_1 \wedge dp_1 \wedge \cdots \wedge dq_n \wedge dp_n$이고, 1-교대형식의 쐐기곱과 행렬식의 (1)에 의해 이것의 $e_1, e_{n+1}, e_2, e_{n+2}, \dots, e_n, e_{2n}$에서의 값은 $\det I_{2n} = 1$이다. 따라서 $\Omega \ne 0$이다. $T = T_S : \mathbb{R}^{2n} \to \mathbb{R}^{2n}$이라 하면 (1)에 의해 $T^*\omega_0 = \omega_0$이고, [[pullback-of-an-alternating-form|교대형식의 당김]]의 (2)와 (5)에 의해
$$
\Omega = T^*\Omega = \det S \cdot \Omega
$$
이다. $\Omega \ne 0$이므로 $\det S = 1$이다.

**(6)** (i) $\mathbb{J}^{-1} = -\mathbb{J}$이므로 (2)의 식은 $S^{-1} = \mathbb{J}^{-1}S^T\mathbb{J}$이다. $x \ne 0$이라 하자. $S - xI_{2n} = S(I_{2n} - xS^{-1})$이고 $I_{2n} - xS^{-1} = \mathbb{J}^{-1}(I_{2n} - xS^T)\mathbb{J}$이므로, (5)와 [[determinant-of-product|곱의 행렬식]]의 (1), (3), [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)에 의해
$$
\begin{aligned}
p_S(x) &= \det(I_{2n} - xS^T) \\
&= \det(I_{2n} - xS) \\
&= (-x)^{2n} \det(S - x^{-1}I_{2n}) \\
&= x^{2n} p_S(1/x)
\end{aligned}
$$
이다. 오른쪽은 $\sum_{k=0}^{2n} c_k x^{2n-k}$이므로 두 다항함수 $\sum_k c_k t^k$와 $\sum_k c_{2n-k} t^k$는 $x \ne 0$에서 값이 같다. [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (7)의 (iii)에 의해 둘은 같고, 그 (2)에 의해 $c_k = c_{2n-k}$이다.

(ii) $p_S$의 상수항은 $c_0 = \det S = 1$이므로 $0$은 복소수 근이 아니다. $w$가 복소수 근이면 $\sum_k c_k w^k = 0$이고
$$
\begin{aligned}
\sum_{k=0}^{2n} c_k w^{-k} &= w^{-2n} \sum_{k=0}^{2n} c_k w^{2n-k} \\
&= w^{-2n} \sum_{k=0}^{2n} c_{2n-k} w^{2n-k} \\
&= 0
\end{aligned}
$$
이므로 $1/w$도 근이다. $\overline{w}$가 근이라는 것과 실수인 근이 정확히 고윳값이라는 것은 특성다항식의 복소수 근의 (5), (4)이다.

**(7)** $S(t) = \exp(tX)$라 하자. [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)에 의해 $S'(t) = XS(t)$이고 $S(0) = I_{2n}$이다. [[matrix-valued-functions|행렬값 함수]]의 (3)과 [[skew-symmetric-linear-system|반대칭 계수의 선형계]]의 (1)에 의해, 값이 $S(t)^T\mathbb{J}S(t)$인 행렬값 함수의 $t$에서의 미분계수는
$$
S(t)^T(X^T\mathbb{J} + \mathbb{J}X)S(t)
$$
이다. 모든 $S(t)$가 심플렉틱이면 이 함수는 상수함수이므로 $t = 0$에서 $X^T\mathbb{J} + \mathbb{J}X = O$이다. $K = -\mathbb{J}X$로 두면 $\mathbb{J}K = X$이고
$$
\begin{aligned}
K^T &= -X^T\mathbb{J}^T = X^T\mathbb{J} \\
&= -\mathbb{J}X = K
\end{aligned}
$$
이다. 거꾸로 $K$가 대칭행렬이고 $X = \mathbb{J}K$이면 $X^T\mathbb{J} = K\mathbb{J}^T\mathbb{J} = K$이고 $\mathbb{J}X = \mathbb{J}\mathbb{J}K = -K$이므로 위의 미분계수는 늘 $O$이다. [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (5)의 (iii)에 의해 $S(t)^T\mathbb{J}S(t)$는 $t = 0$에서의 값 $\mathbb{J}$로 일정하다.

**(8)** $S$가 직교행렬이면 $S^T = S^{-1}$이므로 $S^T\mathbb{J}S = \mathbb{J}$는 $\mathbb{J}S = S\mathbb{J}$와 같고, $\mathbb{J} = -\mathsf{J}_n$이므로 $S\mathsf{J}_n = \mathsf{J}_n S$와 같다. 복소 행렬을 실행렬로 옮기기의 (2)에 의해 이것은 $S = \mathsf{R}_n(C)$인 $C \in M_{n \times n}(\mathbb{C})$가 있다는 것과 같고, 그 (4)에 의해 $S$가 직교행렬이므로 이런 $C$는 유니터리 행렬이다. 거꾸로 $C$가 유니터리이면 $\mathsf{R}_n(C)$는 직교행렬이고 $\mathsf{J}_n$과 교환한다.
:::

## 예시와 반례

:::example[평면의 회전, 늘리고 줄이기, 밀기]
$n = 1$이면 (4)에 의해 다음은 모두 심플렉틱입니다.
$$
\begin{aligned}
&\begin{pmatrix} \cos t & \sin t \\ -\sin t & \cos t \end{pmatrix},\quad
\begin{pmatrix} 2 & 0 \\ 0 & 1/2 \end{pmatrix}, \\
&\begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$
첫째는 $\exp(t\mathbb{J}_1)$이고 (7)에서 $K = I_2$인 경우입니다. 둘째의 고윳값은 $2$와 $1/2$입니다. 셋째는 $K = \operatorname{diag}(0, 1)$인 경우 $\exp(t\mathbb{J}_1 K)$입니다. $\mathbb{J}_1 K = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$의 제곱이 $O$이기 때문입니다.
:::

:::counterexample[$n = 2$에서 행렬식이 $1$이지만 심플렉틱이 아닌 행렬]
$S = \operatorname{diag}(2, 1/2, 1, 1)$은 $\det S = 1$입니다. (3)의 블록은 $A = \operatorname{diag}(2, 1/2)$, $D = I_2$, $B = C = O$이고 $A^T D - C^T B = A \ne I_2$이므로 심플렉틱이 아닙니다. $4$차원 부피는 그대로 두지만 $(q_1, p_1)$ 평면의 넓이를 두 배로 늘립니다. 두 배로 늘린 만큼 $(q_2, p_2)$ 평면의 넓이가 반으로 줄어 부피만 맞습니다.
:::

:::counterexample[두 좌표를 맞바꾸기만 하기]
$q$와 $p$를 그냥 맞바꾸는 행렬 $\begin{pmatrix} O & I_n \\ I_n & O \end{pmatrix}$에서는 $A^T D - C^T B = -I_n$이므로 심플렉틱이 아닙니다. $\omega_0$의 부호가 바뀝니다. 맞바꾸면서 한쪽의 부호를 바꾼 $\mathbb{J}$는 (2)에 의해 심플렉틱입니다.
:::

## 확인 질문

:::check[실수 $c$에 대하여 $cI_{2n}$이 심플렉틱인 것은 언제인가?]
$(cI_{2n})^T\mathbb{J}(cI_{2n}) = c^2\mathbb{J}$이므로 $c = 1$이거나 $c = -1$일 때입니다. $-I_{2n}$의 행렬식은 $(-1)^{2n} = 1$이어서 (5)와 맞습니다.
:::

:::check[$S$가 심플렉틱이면 $S$의 처음 $n$개의 열 $\mathbf{s}_1, \dots, \mathbf{s}_n$끼리의 $\omega_0$의 값은 무엇인가?]
$\mathbf{s}_j = Se_j$이므로 (1)에 의해 $\omega_0(\mathbf{s}_j, \mathbf{s}_k) = \omega_0(e_j, e_k) = 0$입니다. 마찬가지로 $\omega_0(\mathbf{s}_j, \mathbf{s}_{n+k})$는 $j = k$이면 $1$이고 $j \ne k$이면 $0$입니다.
:::
