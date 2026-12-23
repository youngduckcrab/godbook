---
title: 평면 선형 연립 방정식의 세 표준 꼴
title_en: Three Normal Forms of Planar Linear Systems
aliases: [평면 선형계의 분류, 2 × 2 행렬 지수의 세 꼴, normal forms of planar linear systems, classification of planar linear systems]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30", "15A21"]
level: undergrad
proof: full
summary: "2 × 2 실행렬 A 는 판별식 (tr A)² − 4 det A 의 부호에 따라 세 가지 꼴 가운데 하나로 좌표를 바꿀 수 있다. 서로 다른 두 실고윳값의 대각행렬, 겹친 실고윳값의 스칼라행렬이나 조르당 블록, 회전과 확대를 섞은 행렬이다. 각 경우에 행렬 지수 exp(tA)와 x′ = Ax 의 해의 식을 적는다. det A = 0 인 경우도 든다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, exponential-function, cosine-and-sine, matrix, matrix-vector-product, matrix-product, matrix-over-a-ring, linear-independence, extension-to-a-basis, dimension, invertible-matrix, trace, determinant, change-of-basis-and-similarity, eigenvalue-and-eigenvector, characteristic-polynomial-2x2, real-eigenvalues-2x2, jordan-block, complex-field, complex-roots-of-characteristic-polynomial, matrix-exponential, matrix-exponential-and-jordan-form, eigenvalue-method, real-solutions-for-complex-eigenvalues, constant-coefficient-linear-system, equilibrium-and-stability, flow-examples]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.1절 The matrix exponential, 식 (3.20)–(3.22) (p.63), (3.24)–(3.29) (p.65); 3.2절 Linear autonomous first-order systems, 식 (3.31), (3.39), (3.40) (p.67), (3.41) (p.68), 평면의 경우를 나누는 문단들 (pp.66–69)"
    checked: original
    note: "출처 3.2절은 평면의 방정식을 고윳값이 둘인 경우(실수, 켤레 복소수)와 대각화되지 않는 경우로 나눠 해의 식을 적는다. (3.31)은 좌표를 바꾸어 대각행렬로 만드는 식이고, (3.39)는 켤레 복소수인 고윳값에서 cos, sin 으로 쓴 해, (3.40)과 (3.41)은 대각화되지 않는 경우이다. (3.20)–(3.22)는 2 × 2 행렬의 지수를 쌍곡함수로 한 식에 적은 것이고, 그 증명은 대각합의 절반 δ 를 뺀 행렬 B 의 짝수 번 거듭제곱이 단위행렬의 스칼라배라는 것을 쓴다. 진술 (1)과 같은 사실이다. (3.24)–(3.29)는 복소수인 고윳값의 실수 꼴 블록이다. 이 항목은 (1)에서 겹친 고윳값과 복소수인 근의 경우의 좌표를 얻는다."
  - ref: lebl-diffyqs
    loc: "3.4.3 소절 Complex eigenvalues, Theorem 3.4.2 (p.145); 3.5절 Two-dimensional systems and their vector fields (pp.147–151), Case 1–6, Table 3.1 (p.150), Exercise 3.5.2, 3.5.3, 3.5.5, 3.5.103 (p.151)"
    checked: original
    note: "출처 3.5절은 고윳값이 서로 다르고 0 이 아닌 2 × 2 행렬을 여섯 경우로 나누어 해의 그림을 그린다. 0 인 고윳값과 겹친 고윳값은 p.150 에서 짧게 말하고 연습문제에서 묻는다(Exercise 3.5.2 는 겹친 고윳값, 3.5.3, 3.5.5, 3.5.103 은 0 인 고윳값이 있는 경우). 이 항목은 그 경우를 모두 진술에 넣는다. 예시 '행렬식이 0 인 행렬', '겹친 고윳값을 갖고 대각화되지 않는 행렬'은 그 연습문제들과 같은 종류의 방정식을 다룬다. 반례 '복소수 근이 같지만 표준 꼴이 다른 두 행렬'의 둘째 행렬은 Exercise 3.5.103 의 행렬과 같다. Theorem 3.4.2 는 복소수인 고윳값의 고유벡터의 실수부와 허수부로 두 실수 해를 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$A$는 $2 \times 2$ 실행렬이다. $\operatorname{tr} A$, $\det A$는 [[trace|대각합]], [[determinant|행렬식]]의 것이고, 판별식 $\operatorname{disc} A = (\operatorname{tr} A)^2 - 4\det A$는 [[real-eigenvalues-2x2|2 × 2 행렬의 실고윳값]]의 것이다. 가역행렬 $S$와 $S^{-1}$은 [[invertible-matrix|가역행렬과 역행렬]], 행렬 지수 $\exp(tA)$는 [[matrix-exponential|행렬 지수]]의 것이고, "$A$의 특성다항식의 복소수 근"은 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 것이다. $x' = Ax$와 그 최대 해 $\varphi_x$는 [[flow-examples|흐름의 예]]의 (3)의 것이다.
$$
h = \frac{\operatorname{tr} A}{2}, \qquad B = A - hI_2
$$
라 하자. 다음이 성립한다. 아래에서 $t$는 실수이다.

1. ($B$의 제곱) $B^2 = 4^{-1}(\operatorname{disc} A)I_2$이다.
2. (판별식이 양수) $0 < \operatorname{disc} A$이면, $\lambda_1 \ne \lambda_2$인 실수 $\lambda_1$, $\lambda_2$와 가역인 $2 \times 2$ 실행렬 $S$가 있어
   $$
   \begin{aligned}
   &A = S\begin{pmatrix} \lambda_1 & 0 \\ 0 & \lambda_2 \end{pmatrix}S^{-1}, \\
   &\exp(tA) = S \\
   &\quad \cdot \begin{pmatrix} \exp(\lambda_1t) & 0 \\ 0 & \exp(\lambda_2t) \end{pmatrix} \\
   &\quad \cdot S^{-1}
   \end{aligned}
   $$
   이다. $\lambda_1$, $\lambda_2$는 $A$의 고윳값 전부이다.
3. (판별식이 $0$) $\operatorname{disc} A = 0$이라 하자. $A$의 고윳값은 $h$ 하나이다.
   - (i) $A = hI_2$이면 $\exp(tA) = \exp(ht)I_2$이다.
   - (ii) $A \ne hI_2$이면 가역인 $2 \times 2$ 실행렬 $S$가 있어
     $$
     \begin{aligned}
     A &= S\begin{pmatrix} h & 1 \\ 0 & h \end{pmatrix}S^{-1}, \\
     \exp(tA) &= \exp(ht) \\
     &\ \cdot S\begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}S^{-1}
     \end{aligned}
     $$
     이다. $Bv \ne 0$인 $v \in \mathbb{R}^2$이 있고, 그런 아무 $v$에 대하여 열이 차례로 $Bv$, $v$인 행렬을 $S$로 잡을 수 있다.
4. (판별식이 음수) $\operatorname{disc} A < 0$이라 하고 $a = h$, $b = 2^{-1}\sqrt{-\operatorname{disc} A}$라 하자. $0 < b$이고 $a^2 + b^2 = \det A$이며, 가역인 $2 \times 2$ 실행렬 $S$가 있어
   $$
   \begin{aligned}
   A &= S\begin{pmatrix} a & -b \\ b & a \end{pmatrix}S^{-1}, \\
   \exp(tA) &= \exp(at) \\
   &\ \cdot S\begin{pmatrix} \cos bt & -\sin bt \\ \sin bt & \cos bt \end{pmatrix} \\
   &\cdot S^{-1}
   \end{aligned}
   $$
   이다. $v \ne 0$인 아무 $v \in \mathbb{R}^2$에 대하여 열이 차례로 $v$, $b^{-1}Bv$인 행렬을 $S$로 잡을 수 있다.
5. (특성다항식의 복소수 근) $A$의 특성다항식의 복소수 근은 (2)의 경우 $\lambda_1$과 $\lambda_2$, (3)의 경우 $h$ 하나, (4)의 경우 $a + bi$와 $a - bi$이다.
6. (좌표 바꾸기) $S$가 가역인 $2 \times 2$ 실행렬이고 $M$이 $2 \times 2$ 실행렬이며 $A = SMS^{-1}$이라 하자. 곡선 $\psi : \mathbb{R} \to \mathbb{R}^2$이 $x' = Ax$의 해인 것은 정확히 $t$에서의 값이 $S^{-1}\psi(t)$인 곡선이 $y' = My$의 해일 때이다. 또 모든 $x \in \mathbb{R}^2$에서 $\varphi_x(t) = S\exp(tM)S^{-1}x$이다.

판별식의 부호는 셋 가운데 정확히 하나이므로, 모든 $2 \times 2$ 실행렬은 (2), (3), (4) 가운데 정확히 하나의 경우에 든다. $\det A = 0$이면 $\operatorname{disc} A = (\operatorname{tr} A)^2$이므로 (2)나 (3)의 경우이고, 고윳값 $0$이 나온다.
:::

:::english
$A$ is a real $2 \times 2$ matrix with trace $\operatorname{tr} A$, determinant $\det A$ and discriminant $\operatorname{disc} A = (\operatorname{tr} A)^2 - 4\det A$; the matrix exponential is that of its entry, and $\varphi_x$ is the maximal solution of $x' = Ax$ starting at $x$. Put $h = \operatorname{tr} A / 2$ and $B = A - hI_2$. Below, $t$ is real.

1. (The square of $B$) $B^2 = 4^{-1}(\operatorname{disc} A)I_2$.
2. (Positive discriminant) If $\operatorname{disc} A > 0$, there are real $\lambda_1 \ne \lambda_2$ and an invertible real $S$ with $A = S\operatorname{diag}(\lambda_1, \lambda_2)S^{-1}$ and $\exp(tA) = S\operatorname{diag}(\exp(\lambda_1t), \exp(\lambda_2t))S^{-1}$; the numbers $\lambda_1$, $\lambda_2$ are all the eigenvalues of $A$.
3. (Zero discriminant) If $\operatorname{disc} A = 0$, the only eigenvalue of $A$ is $h$. (i) If $A = hI_2$, then $\exp(tA) = \exp(ht)I_2$. (ii) If $A \ne hI_2$, there is an invertible real $S$ with
   $$
   \begin{aligned}
   A &= S\begin{pmatrix} h & 1 \\ 0 & h \end{pmatrix}S^{-1}, \\
   \exp(tA) &= \exp(ht) \\
   &\ \cdot S\begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}S^{-1}.
   \end{aligned}
   $$
   There is $v \in \mathbb{R}^2$ with $Bv \ne 0$, and for any such $v$ one may take for $S$ the matrix with columns $Bv$, $v$.
4. (Negative discriminant) If $\operatorname{disc} A < 0$, put $a = h$ and $b = 2^{-1}\sqrt{-\operatorname{disc} A}$. Then $b > 0$, $a^2 + b^2 = \det A$, and there is an invertible real $S$ with
   $$
   \begin{aligned}
   A &= S\begin{pmatrix} a & -b \\ b & a \end{pmatrix}S^{-1}, \\
   \exp(tA) &= \exp(at) \\
   &\ \cdot S\begin{pmatrix} \cos bt & -\sin bt \\ \sin bt & \cos bt \end{pmatrix} \\
   &\ \cdot S^{-1}.
   \end{aligned}
   $$
   For any $v \in \mathbb{R}^2$ with $v \ne 0$ one may take for $S$ the matrix with columns $v$, $b^{-1}Bv$.
5. (Complex roots of the characteristic polynomial) They are $\lambda_1$ and $\lambda_2$ in case 2, $h$ alone in case 3, and $a + bi$ and $a - bi$ in case 4.
6. (Change of coordinates) Let $S$ be an invertible real $2 \times 2$ matrix and $M$ a real $2 \times 2$ matrix with $A = SMS^{-1}$. A curve $\psi : \mathbb{R} \to \mathbb{R}^2$ is a solution of $x' = Ax$ exactly when the curve with value $S^{-1}\psi(t)$ at $t$ is a solution of $y' = My$, and $\varphi_x(t) = S\exp(tM)S^{-1}x$ for all $x \in \mathbb{R}^2$.

Every real $2 \times 2$ matrix falls under exactly one of the cases 2, 3, 4. If $\det A = 0$, then $\operatorname{disc} A = (\operatorname{tr} A)^2$, so we are in case 2 or 3 and $0$ is an eigenvalue.
:::

## 직관

$2 \times 2$ 행렬에서 대각합의 절반 $h$를 덜어 내면 대각합이 $0$인 행렬 $B$가 남습니다. 이런 행렬은 두 번 곱하면 단위행렬의 스칼라배입니다. 그 스칼라의 부호가 전부를 정합니다.

- 양수이면 어떤 양수 $\mu$에 대하여 $B$는 한 방향을 $\mu$배, 다른 방향을 $-\mu$배 합니다. $A$에는 서로 다른 두 고유 방향이 있고, 그 좌표에서 해는 좌표마다 따로 $\exp(\lambda_kt)$배가 됩니다.
- $0$이면 $B$는 $O$이거나, 한 번 곱하면 벡터를 한 직선으로 보내고 두 번 곱하면 $0$으로 보냅니다. 뒤의 경우에 해의 식에는 $\exp(ht)$ 말고도 $t$배가 나타납니다.
- 음수이면 $b^{-1}B$를 두 번 곱한 것이 $-I_2$입니다. 직각으로 돌리는 행렬과 같은 성질입니다. 알맞은 좌표에서 해는 각속도 $b$로 돌면서 $\exp(at)$배가 됩니다.

세 번째 경우의 좌표에서 해는 원이나 나선을 따라 돕니다. 원래 좌표로 돌아오면 원은 $S$로 옮겨져 일반적으로 찌그러진 모양이 됩니다.

## 증명

:::idea
$B^2$이 단위행렬의 스칼라배라는 것을 성분으로 확인한다. 판별식이 양수이면 앞 강의의 대각화를 쓴다. $0$이거나 음수이면 $Bv$와 $v$로 좌표를 만들고, $A = hI_2 + B$가 두 벡터를 어디로 보내는지 적는다.
:::

:::hint
두 행렬 $AS$와 $SM$이 같다는 것은 열마다 확인하면 된다. $S$의 열이 $s_1$, $s_2$이면 $AS$의 열은 $As_1$, $As_2$이다.
:::

:::hint
판별식이 음수일 때 $v$와 $Bv$가 일차종속이면 $v$는 $B$의 고유벡터이다. 그 고윳값의 제곱은 무엇이어야 하는가?
:::

:::proof
**(1)** $A$의 성분이 차례로 $\alpha$, $\beta$, $\gamma$, $\theta$라 하자. $B$의 성분은 $m = (\alpha - \theta)/2$에 대하여 차례로 $m$, $\beta$, $\gamma$, $-m$이다. 따라서 $B^2$의 대각성분은 둘 다 $m^2 + \beta\gamma$이고, 나머지 성분은 $m\beta - \beta m = 0$, $\gamma m - m\gamma = 0$이다. [[real-eigenvalues-2x2|2 × 2 행렬의 실고윳값]]의 (1)에 의해 $\operatorname{disc} A = (\alpha - \theta)^2 + 4\beta\gamma = 4(m^2 + \beta\gamma)$이다.

**(2)** 2 × 2 행렬의 실고윳값의 (4)에 의해 $A$는 서로 다른 두 고윳값 $\lambda_1$, $\lambda_2$를 갖고 고윳값은 이 둘뿐이다. [[eigenvalue-method|고윳값 방법]]의 (3)에 의해, 두 고윳값에 속하는 고유벡터를 차례로 열로 놓은 행렬 $S$는 가역이고 $A$의 식이 성립한다. $\exp(tA)$의 식은 그 항목의 (2)의 (i)이다.

**좌표의 원리.** $S$의 열이 차례로 $s_1$, $s_2$이고 $s_1$, $s_2$가 일차독립이면, [[extension-to-a-basis|일차독립인 열을 기저로 늘리기]]의 (2)에 의해 $s_1$, $s_2$는 $2$차원 공간 $\mathbb{R}^2$의 기저이고(늘릴 벡터의 개수가 $2 - 2 = 0$이다) 가역행렬과 역행렬의 (3)에 의해 $S$는 가역이다. $M$의 $k$번째 열이 $(m_{1,k}, m_{2,k})$이면 $SM$의 $k$번째 열은 $m_{1,k}s_1 + m_{2,k}s_2$이고 $AS$의 $k$번째 열은 $As_k$이다. 그러므로 $k = 1$, $2$에서 $As_k = m_{1,k}s_1 + m_{2,k}s_2$이면 $AS = SM$, 곧 $A = SMS^{-1}$이다.

**(3)** 고윳값이 $h$ 하나라는 것은 2 × 2 행렬의 실고윳값의 (3)이다. (i)은 행렬 지수의 (6)이다. (ii) $A \ne hI_2$이면 $B \ne O$이므로 $B$의 열 가운데 $0$이 아닌 것이 있고, 그 번호의 표준기저 벡터를 $v$로 잡으면 $Bv \ne 0$이다. 이제 $v$가 $Bv \ne 0$인 아무 벡터라 하고 $s_1 = Bv$, $s_2 = v$라 하자. (1)에 의해 $B^2 = O$이다. $\alpha Bv + \beta v = 0$이면 양쪽에 $B$를 곱해 $\beta Bv = 0$, 곧 $\beta = 0$이고, 그러면 $\alpha Bv = 0$에서 $\alpha = 0$이다. 그래서 $s_1$, $s_2$는 일차독립이다. $A = hI_2 + B$이므로
$$
\begin{aligned}
As_1 &= hs_1 + B^2v = hs_1, \\
As_2 &= hs_2 + Bv = s_1 + hs_2
\end{aligned}
$$
이고, 좌표의 원리에 의해 $A$의 식이 성립한다. 가운데 행렬은 조르당 블록 $J_2(h)$이므로 [[matrix-exponential-and-jordan-form|행렬 지수와 조르당 꼴]]의 (4)와 (2)의 (ii)에 의해 $\exp(tA) = S\exp(tJ_2(h))S^{-1}$이고, $\exp(tJ_2(h))$의 성분은 차례로 $\exp(ht)$, $t\exp(ht)$, $0$, $\exp(ht)$이다.

**(4)** $0 < -\operatorname{disc} A$이므로 $0 < b$이고 $b^2 = -4^{-1}\operatorname{disc} A$이다. 따라서
$$
\begin{aligned}
a^2 + b^2 &= 4^{-1}\bigl((\operatorname{tr} A)^2 - \operatorname{disc} A\bigr) \\
&= \det A
\end{aligned}
$$
이고, (1)에 의해 $B^2 = -b^2I_2$이다. $v \ne 0$이라 하고 $s_1 = v$, $s_2 = b^{-1}Bv$라 하자. $\alpha v + \beta Bv = 0$이라 하자. $\beta \ne 0$이면 $Bv = \mu v$인 실수 $\mu = -\alpha/\beta$가 있고, $B^2v = \mu^2v = -b^2v$에서 $\mu^2 = -b^2 < 0$이 되어 어긋난다. 그래서 $\beta = 0$이고, $v \ne 0$이므로 $\alpha = 0$이다. 곧 $v$, $Bv$가 일차독립이고, $s_1$, $s_2$도 그렇다. 또
$$
\begin{aligned}
As_1 &= av + Bv = as_1 + bs_2, \\
As_2 &= as_2 + b^{-1}B^2v \\
&= as_2 - bv = -bs_1 + as_2
\end{aligned}
$$
이므로 좌표의 원리에 의해 $A$의 식이 성립한다.

$u = s_1$, $w = -s_2$라 하면 위의 두 식은 $Au = au - bw$, $Aw = bu + aw$이다. [[real-solutions-for-complex-eigenvalues|복소수 고윳값에서 얻는 실수 해]]의 (2)에 의해
$$
\begin{aligned}
&\exp(tA)s_1 \\
&\quad = \exp(at)\bigl((\cos bt)s_1 \\
&\qquad + (\sin bt)s_2\bigr), \\
&\exp(tA)s_2 \\
&\quad = \exp(at)\bigl(-(\sin bt)s_1 \\
&\qquad + (\cos bt)s_2\bigr)
\end{aligned}
$$
이다. 이것은 $\exp(tA)S$와, $S$에 성분이 $\exp(at)\cos bt$, $-\exp(at)\sin bt$, $\exp(at)\sin bt$, $\exp(at)\cos bt$인 행렬을 곱한 것의 열이 같다는 말이다. 오른쪽에 $S^{-1}$을 곱하면 $\exp(tA)$의 식이다.

**(5)** [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 (1)에 의해 모든 복소수 $z$에서 $P_A(z) = z^2 - (\operatorname{tr} A)z + \det A$이다(실수는 $\iota$로 옮긴 것). (2)의 경우 [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (4)에 의해 $\lambda_1 + \lambda_2 = \operatorname{tr} A$, $\lambda_1\lambda_2 = \det A$이므로 $P_A(z) = (z - \lambda_1)(z - \lambda_2)$이다. (3)의 경우 $\operatorname{tr} A = 2h$, $\det A = 4^{-1}(\operatorname{tr} A)^2 = h^2$이므로 $P_A(z) = (z - h)^2$이다. (4)의 경우 $\operatorname{tr} A = 2a$, $\det A = a^2 + b^2$이므로 $P_A(z) = (z - (a + bi))(z - (a - bi))$이다. 두 복소수의 곱이 $0$인 것은 적어도 하나가 $0$일 때뿐이므로 근은 진술과 같다.

**(6)** [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 (3)에 의해 $\psi$가 $x' = Ax$의 해인 것은 정확히 $\psi(t) = \exp(tA)c$인 $c \in \mathbb{R}^2$이 있을 때이다. 행렬 지수의 (7)에 의해 $\exp(tA) = S\exp(tM)S^{-1}$이므로, 이것은 $S^{-1}\psi(t) = \exp(tM)(S^{-1}c)$라는 말과 같다. $S$가 가역이므로 $S^{-1}c$는 $\mathbb{R}^2$의 아무 벡터나 될 수 있고, 같은 (3)에 의해 이것은 $S^{-1}\psi$가 $y' = My$의 해라는 말이다. 마지막 식은 흐름의 예의 (3)의 $\varphi_x(t) = \exp(tA)x$에서 나온다.
:::

## 예시와 반례

:::example[행렬식이 0 인 행렬]
$A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$는 $\operatorname{tr} A = 5$, $\det A = 0$, $\operatorname{disc} A = 25$이고 고윳값은 $0$과 $5$입니다. $(2, -1)$은 $0$에, $(1, 2)$는 $5$에 속하는 고유벡터입니다. 이 둘을 열로 놓은 $S$에 대하여
$$
\exp(tA) = S\begin{pmatrix} 1 & 0 \\ 0 & \exp(5t) \end{pmatrix}S^{-1}
$$
입니다. $(2, -1)$의 실수배는 모두 평형점입니다. 평형점이 직선을 이루고, 그 밖의 해는 $(1, 2)$ 방향의 직선 위를 움직입니다.
:::

:::example[겹친 고윳값을 갖고 대각화되지 않는 행렬]
$A = \begin{pmatrix} 3 & -1 \\ 1 & 1 \end{pmatrix}$은 $\operatorname{tr} A = 4$, $\det A = 4$, $\operatorname{disc} A = 0$이고 $h = 2$입니다. $B = \begin{pmatrix} 1 & -1 \\ 1 & -1 \end{pmatrix}$이고 $v = (1, 0)$이면 $Bv = (1, 1) \ne 0$이므로 열이 $(1, 1)$, $(1, 0)$인 $S$를 씁니다. 계산하면
$$
\exp(tA) = \exp(2t)\begin{pmatrix} 1 + t & -t \\ t & 1 - t \end{pmatrix}
$$
입니다. $t = 0$에서 미분하면 $2I_2 + B = A$가 되어 맞습니다.
:::

:::example[대각합이 0 이고 판별식이 음수인 행렬]
$A = \begin{pmatrix} 1 & -2 \\ 1 & -1 \end{pmatrix}$은 $\operatorname{tr} A = 0$, $\det A = 1$, $\operatorname{disc} A = -4$이므로 $a = 0$, $b = 1$입니다. $B = A$이고 $v = (1, 0)$이면 $S$의 열은 $(1, 0)$, $(1, 1)$입니다. 이때 $\exp(tA)$의 성분은 차례로
$$
\begin{aligned}
&\cos t + \sin t, \quad -2\sin t, \\
&\sin t, \quad \cos t - \sin t
\end{aligned}
$$
입니다. $2\pi$만큼 지나면 모든 해가 처음 자리로 돌아옵니다.
:::

:::counterexample[복소수 근이 같지만 표준 꼴이 다른 두 행렬]
$\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$과 $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$은 대각합과 행렬식이 모두 $0$이고 복소수 근도 $0$ 하나로 같습니다. 그러나 앞의 것은 (3)의 (i)이고 뒤의 것은 (ii)입니다. 앞의 방정식에서는 모든 해가 상수이고, 뒤의 방정식에서 $(0, 1)$에서 출발한 해 $(t, 1)$은 유계가 아닙니다. 판별식이 $0$일 때는 대각합과 행렬식만으로 해의 모양을 다 알 수 없습니다.
:::

## 확인 질문

:::check[(3)의 (ii)에서 $S$의 두 열의 순서를 바꾸어 $v$, $Bv$로 놓으면 가운데 행렬은 무엇이 되는가?]
$Av = hv + Bv$이고 $A(Bv) = h(Bv)$이므로 가운데 행렬의 첫째 열은 $(h, 1)$, 둘째 열은 $(0, h)$입니다. $1$이 왼쪽 아래로 갑니다. 이 사이트의 조르당 블록은 $1$이 대각선 위에 있는 꼴이라 $Bv$를 앞에 놓았습니다.
:::

:::check[(4)에서 $b$ 대신 $-b$를 쓰면 식은 어떻게 바뀌는가?]
열이 $v$, $-b^{-1}Bv$인 $S$를 쓰면 가운데 행렬의 $b$와 $-b$가 자리를 바꾸고, 회전의 방향이 거꾸로인 것처럼 보입니다. 좌표의 둘째 축의 방향을 뒤집었기 때문입니다. $\exp(tA)$ 자체는 좌표와 상관없이 하나입니다. 켤레인 두 근 $a + bi$와 $a - bi$ 가운데 어느 쪽을 먼저 적느냐는 것과 같은 선택입니다.
:::
