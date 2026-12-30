---
title: 삼변수 이차식의 판별식
title_en: The Discriminant of a Ternary Quadratic Form
aliases: [이차곡선의 판별식, 삼변수 이차형식의 판별식, 반판별식, discriminant of a ternary quadratic form, half-discriminant, discriminant of a conic]
kind: theorem
field: algebraic-geometry
msc: ["11E20", "14H50", "15A15"]
level: undergrad
summary: 변수가 셋인 이차식의 계수 여섯 개로 만든 삼차식 하나가 그 이차식이 두 일차식의 곱인지를 알려 준다. 변수를 행렬로 바꾸면 이 값은 행렬식의 제곱배가 된다. 대수적으로 닫힌 체에서는 이 값이 0 인 것과 일차식 둘의 곱인 것이 같고, 표수가 2 여도 그렇다. 계수가 다항식일 때에도 쓸 수 있게 아무 가환환에서 정한다.
requires: [field, ring, integral-domain, ring-basic-properties, laws-of-exponents, ring-homomorphism, characteristic-of-a-ring, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, determinant-over-a-field, determinant-product-and-transpose-over-a-commutative-ring, cauchy-binet-over-a-commutative-ring, invertible-matrix-over-a-field, rank-nullity-over-a-field, finite-sums-in-a-ring, polynomial-ring-in-several-variables, polynomial-ring, properties-of-polynomial-rings-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, homogenization, algebraically-closed-field, projective-plane-over-a-field, plane-algebraic-curve, parametrization-of-a-conic, classification-of-conics]
proof: full
sources:
  - ref: voight-quaternion-rings-arbitrary-base
    loc: "1절, (1.12) (p.6). 3절, (3.2) (p.9)"
    checked: original
    note: "출처는 가환환 위의 이차형식 ax² + by² + cz² + uyz + vxz + wxy 의 판별식을 (3.2)의 식으로 정하고 '(half-)discriminant' 라고 적는다. 이차형식은 (1.12)의 꼴이다. a = A, b = C, c = G, u = E, v = D, w = B 로 두면 이 항목의 Δ(q) 이다. 이 항목은 출처에서 이 정의만 가져왔고, (1)–(5)는 직접 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $R[X, Y, Z]$가 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 것이고, 영다항식도 동차다항식이다. $A, B, C, D, E, G \in R$이고
$$
\begin{aligned}
q = {}&AX^2 + BXY + CY^2 \\
&+ DXZ + EYZ + GZ^2
\end{aligned}
$$
라 하자. $R[X, Y, Z]$의 $2$차 동차다항식은 모두 이 꼴이고 계수 여섯 개는 하나로 정해진다.

**판별식.**
$$
\begin{aligned}
\Delta(q) = {}&4ACG + BDE \\
&- AE^2 - B^2G - CD^2 \in R
\end{aligned}
$$
를 $q$의 **판별식**(discriminant)이라 한다. 또
$$
H_q = \begin{pmatrix} 2A & B & D \\ B & 2C & E \\ D & E & 2G \end{pmatrix}
$$
라 하자. 정수 $2$, $4$는 정수배로 읽는다.

**행렬을 대입한 이차식.** $M \in M_{3 \times 3}(R)$의 성분을 $m_{i,j}$라 하고 $g_i = m_{i,1}X + m_{i,2}Y + m_{i,3}Z$라 하자. $q(g_1, g_2, g_3) \in R[X, Y, Z]$를 $q \circ M$으로 쓴다. $R$이 체이면 이것은 [[homogenization|동차화]]의 $q \circ M$이다.

다음이 성립한다.

1. (계수에 관한 등식)
   - (i) $\det H_q = 2\Delta(q)$이다. $c \in R$이면 $\Delta(cq) = c^3\Delta(q)$이다.
   - (ii) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $1$을 $1$로 보내는 [[ring-homomorphism|환 준동형]]이면, $q$의 계수를 $\varphi$로 옮긴 $q^\varphi$에 대하여 $\Delta(q^\varphi) = \varphi(\Delta(q))$이다.
2. (행렬을 대입하기) $M \in M_{3 \times 3}(R)$이면 $q \circ M$은 $2$차 동차다항식이고
   $$
   \begin{aligned}
   H_{q \circ M} &= M^T H_q M, \\
   \Delta(q \circ M) &= (\det M)^2\,\Delta(q)
   \end{aligned}
   $$
   이다.
3. (일차식의 곱) $L, L' \in R[X, Y, Z]$가 $1$차 동차다항식이고 $q = LL'$이면 $\Delta(q) = 0$이다.
4. (매개화할 수 있는 이차곡선) $\Delta(XZ - Y^2) = 1$이다. $R = k$가 [[field|체]]이고 $q \ne 0$을 매개화하는 $M \in GL_3(k)$가 있으면([[parametrization-of-a-conic|기약 이차곡선의 매개화]]의 뜻) $\Delta(q) \ne 0$이다.
5. (대수적으로 닫힌 체) $R = k$가 체라 하자.
   - (i) $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이면, $q$가 $1$차 동차다항식 둘의 곱인 것은 정확히 $\Delta(q) = 0$일 때이다. $\Delta(q) \ne 0$이면 $q$는 기약이고, $q$를 매개화하는 $M \in GL_3(k)$가 있다.
   - (ii) $K$가 대수적으로 닫힌 체이고 $\iota : k \to K$가 $1$을 $1$로 보내는 환 준동형이면, $q^\iota$가 $K[X, Y, Z]$에서 $1$차 동차다항식 둘의 곱인 것은 정확히 $\Delta(q) = 0$일 때이다.
6. (표수가 $2$가 아닐 때) $R = k$가 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 체이고 $q \ne 0$이며 $Q$가 [[classification-of-conics|이차곡선의 분류]]의 대칭행렬이면 $H_q = 2Q$이고 $\Delta(q) = 4 \det Q$이다. 따라서 $\Delta(q) \ne 0$인 것은 정확히 $\operatorname{rank} Q = 3$일 때이다.
:::

:::english
Let $R$ be a commutative ring with identity (in the sense of rings) and let $R[X, Y, Z]$ be a polynomial ring in several variables. Homogeneous polynomials are as in total degree and homogeneous polynomials, and the zero polynomial is also homogeneous. Let $A, B, C, D, E, G \in R$ and
$$
\begin{aligned}
q = {}&AX^2 + BXY + CY^2 \\
&+ DXZ + EYZ + GZ^2.
\end{aligned}
$$
Every homogeneous polynomial of degree $2$ in $R[X, Y, Z]$ has this form, and its six coefficients are unique.

**The discriminant.** The element
$$
\begin{aligned}
\Delta(q) = {}&4ACG + BDE \\
&- AE^2 - B^2G - CD^2 \in R
\end{aligned}
$$
is called the **discriminant** of $q$. Also let
$$
H_q = \begin{pmatrix} 2A & B & D \\ B & 2C & E \\ D & E & 2G \end{pmatrix}.
$$
The integers $2$ and $4$ are read as integer multiples.

**Substituting a matrix.** Let $M \in M_{3 \times 3}(R)$ have entries $m_{i,j}$ and let $g_i = m_{i,1}X + m_{i,2}Y + m_{i,3}Z$. We write $q \circ M$ for $q(g_1, g_2, g_3) \in R[X, Y, Z]$. If $R$ is a field, this is the $q \circ M$ of homogenization.

The following hold.

1. (Identities in the coefficients)
   - (i) $\det H_q = 2\Delta(q)$. If $c \in R$, then $\Delta(cq) = c^3\Delta(q)$.
   - (ii) If $S$ is a commutative ring with identity and $\varphi : R \to S$ is a ring homomorphism sending $1$ to $1$, then $\Delta(q^\varphi) = \varphi(\Delta(q))$, where $q^\varphi$ is $q$ with its coefficients moved by $\varphi$.
2. (Substituting a matrix) If $M \in M_{3 \times 3}(R)$, then $q \circ M$ is homogeneous of degree $2$ and
   $$
   \begin{aligned}
   H_{q \circ M} &= M^T H_q M, \\
   \Delta(q \circ M) &= (\det M)^2\,\Delta(q).
   \end{aligned}
   $$
3. (Products of linear forms) If $L, L' \in R[X, Y, Z]$ are homogeneous of degree $1$ and $q = LL'$, then $\Delta(q) = 0$.
4. (Conics that can be parametrized) $\Delta(XZ - Y^2) = 1$. If $R = k$ is a field and some $M \in GL_3(k)$ parametrizes $q \ne 0$ (in the sense of parametrization of an irreducible conic), then $\Delta(q) \ne 0$.
5. (Algebraically closed fields) Let $R = k$ be a field.
   - (i) If $k$ is an algebraically closed field, then $q$ is a product of two homogeneous polynomials of degree $1$ exactly when $\Delta(q) = 0$. If $\Delta(q) \ne 0$, then $q$ is irreducible and some $M \in GL_3(k)$ parametrizes $q$.
   - (ii) If $K$ is an algebraically closed field and $\iota : k \to K$ is a ring homomorphism sending $1$ to $1$, then $q^\iota$ is a product of two homogeneous polynomials of degree $1$ in $K[X, Y, Z]$ exactly when $\Delta(q) = 0$.
6. (Characteristic other than $2$) If $R = k$ is a field of characteristic other than $2$, $q \ne 0$, and $Q$ is its symmetric matrix in the classification of conics, then $H_q = 2Q$ and $\Delta(q) = 4 \det Q$. Hence $\Delta(q) \ne 0$ exactly when $\operatorname{rank} Q = 3$.
:::

## 직관

변수가 하나인 이차식 $aT^2 + bT + c$에는 $b^2 - 4ac$가 있어서, 이 값이 $0$인지로 두 근이 겹치는지를 압니다. 변수가 셋인 이차식에도 비슷한 수가 하나 있습니다. 이번에 알려 주는 것은 이차곡선이 두 직선으로 부서지는지입니다.

표수가 $2$가 아니면 이 수는 새로운 것이 아닙니다. 이차식을 대칭행렬로 쓰고 행렬식을 구하면 되고, 행렬식이 $0$이면 이차곡선이 찌그러집니다. 그런데 $XY$의 계수를 둘로 나누어 대칭행렬을 만들므로, 표수가 $2$이면 이 방법을 쓸 수 없습니다. 나누지 않고 대각성분을 두 배로 한 $H_q$를 쓰면 이번에는 행렬식이 언제나 $2$의 배수라서, 표수 $2$에서는 늘 $0$이 됩니다. 아무것도 알려 주지 않는 값입니다.

해결책은 먼저 정수 계수의 식으로 계산하고 $2$로 나눈 뒤에 체로 옮기는 것입니다. $H_q$의 행렬식을 전개하면 모든 항의 계수가 짝수이므로 $2$로 나눈 식이 있습니다. 이것이 $\Delta(q)$이고, 표수 $2$에서도 뜻을 잃지 않습니다. 등식을 증명할 때에도 같은 길을 따릅니다. 정수 계수 다항식의 세계에서는 $2$를 지울 수 있으므로 그곳에서 증명하고, 결과를 필요한 환으로 옮깁니다.

## 증명

:::idea
(2)와 (3)은 $2\Delta(q) = \det H_q$에 관한 등식으로 바꾸면 행렬식의 곱셈 법칙이 됩니다. 계수를 부정원으로 바꾼 정수 계수 다항식환은 정역이므로 $2$를 지울 수 있습니다. (5)에서는 기약인 이차곡선 위에 점이 둘 이상 있음을 보이고, 매개화하여 $XZ - Y^2$의 경우로 바꿉니다.
:::

:::hint
(2)에서 $q$의 계수를 대각선과 그 위쪽에만 적은 행렬 $U$를 잡으면 $H_q = U + U^T$입니다. $q \circ M$에는 어떤 행렬이 대응하나요?
:::

:::hint
(3)에서 $L$과 $L'$의 계수로 $H_q$를 $3 \times 2$ 행렬과 $2 \times 3$ 행렬의 곱으로 써 보세요.
:::

:::hint
(5)에서 $q$가 일차식의 곱이 아니고 $q$ 위의 점이 하나뿐이라고 해 보세요. 그 점을 지나지 않는 직선 위에도 $q$의 점이 있습니다.
:::

:::proof
$X_1 = X$, $X_2 = Y$, $X_3 = Z$로도 쓴다.

**(1)** (i) 행렬식을 첫째 열에 관하여 전개하면
$$
\begin{aligned}
\det H_q = {}&2A(4CG - E^2) \\
&- B(2BG - DE) \\
&+ D(BE - 2CD) \\
= {}&2\Delta(q)
\end{aligned}
$$
이다. $\Delta(q)$의 항은 모두 계수 셋의 곱의 정수배이므로 $\Delta(cq) = c^3\Delta(q)$이다.

(ii) $\varphi$가 합, 곱, 정수배를 지키기 때문이다.

**(2)** *행렬의 등식.* $W \in M_{3 \times 3}(R)$의 성분을 $w_{i,j}$라 하고 $q_W = \sum_{i=1}^{3} \sum_{j=1}^{3} w_{i,j}X_iX_j$라 하자. $q_W$에서 $X_i^2$의 계수는 $w_{i,i}$이고, $i < j$이면 $X_iX_j$의 계수는 $w_{i,j} + w_{j,i}$이다. 따라서
$$
H_{q_W} = W + W^T
$$
이다. $U$를 대각성분이 $A, C, G$이고 $(1, 2)$, $(1, 3)$, $(2, 3)$ 성분이 $B, D, E$이며 나머지 성분이 $0$인 행렬이라 하면 $q = q_U$이고 $H_q = U + U^T$이다. $U$의 성분을 $u_{i,j}$라 하면
$$
\begin{aligned}
&q \circ M = \sum_{i=1}^{3} \sum_{j=1}^{3} u_{i,j}\,g_ig_j \\
&= \sum_{s=1}^{3} \sum_{t=1}^{3} \Bigl(\sum_{i=1}^{3} \sum_{j=1}^{3} \\
&\qquad m_{i,s}u_{i,j}m_{j,t}\Bigr) X_sX_t
\end{aligned}
$$
이고 괄호 안은 $M^TUM$의 $(s, t)$ 성분이다. 곧 $q \circ M = q_{M^TUM}$이다. 이것은 $2$차 동차다항식이고
$$
\begin{aligned}
&H_{q \circ M} \\
&\ = M^TUM + (M^TUM)^T \\
&\ = M^T(U + U^T)M \\
&\ = M^TH_qM
\end{aligned}
$$
이다.

*판별식의 등식.* 먼저 $q$의 계수 여섯 개와 $M$의 성분 아홉 개가 정수 계수 다항식환 $\mathbb{Z}[T_1, \dots, T_{15}]$의 부정원 열다섯 개인 경우를 보자. 이 환을 $\mathcal{Z}$라 하고, 이때의 이차식과 행렬을 $\hat{q}$, $\hat{M}$으로 쓴다. 앞의 등식과 (1)의 (i), [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (4), (6)에 의해
$$
\begin{aligned}
2\Delta(\hat{q} \circ \hat{M}) &= \det(\hat{M}^TH_{\hat{q}}\hat{M}) \\
&= 2(\det \hat{M})^2\,\Delta(\hat{q})
\end{aligned}
$$
이다. $\mathcal{Z}$는 정역이고([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)) 그 원소 $2$는 $0$이 아니므로 $2$를 지울 수 있다.

이제 $R$이 임의의 환이라 하자. 정수 $a$를 $a \cdot 1 \in R$로 보내는 함수 $\mathbb{Z} \to R$는 [[laws-of-exponents|지수법칙]]의 (6)과 [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 $1$을 $1$로 보내는 환 준동형이다. 따라서 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (4)에 의해, 부정원 $T_1, \dots, T_{15}$를 $q$의 계수와 $M$의 해당하는 성분으로 보내는, $1$을 $1$로 보내는 환 준동형 $\psi : \mathcal{Z} \to R$가 있다. $\hat{q}^\psi = q$이고 $\psi$로 성분을 옮긴 $\hat{M}$은 $M$이다. $\hat{q} \circ \hat{M}$의 계수는 $\hat{q}$의 계수와 $\hat{M}$의 성분의 합과 곱으로 앞에서 구한 식이므로 $(\hat{q} \circ \hat{M})^\psi = q \circ M$이다. $\mathcal{Z}$에서 얻은 등식에 $\psi$를 하고 (1)의 (ii)와 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)를 쓰면 $\Delta(q \circ M) = (\det M)^2\Delta(q)$이다.

**(3)** $L = a_1X + a_2Y + a_3Z$, $L' = b_1X + b_2Y + b_3Z$라 하자. $w_{i,j} = a_ib_j$로 두면 $LL' = q_W$이므로 $H_q$의 $(i, j)$ 성분은 $a_ib_j + b_ia_j$이다. 곧 $H_q$는 $i$번째 행이 $(a_i, b_i)$인 $3 \times 2$ 행렬과 $j$번째 열이 $(b_j, a_j)$인 $2 \times 3$ 행렬의 곱이다. [[cauchy-binet-over-a-commutative-ring|가환환 위의 코시–비네 공식]]의 (2)에 의해 $\det H_q = 0$이고, 따라서 $2\Delta(q) = 0$이다.

$a_1, a_2, a_3, b_1, b_2, b_3$이 $\mathbb{Z}[T_1, \dots, T_6]$의 부정원 여섯 개인 경우에는 이 환이 정역이므로 $\Delta(q) = 0$이다. 임의의 $R$에서는 부정원을 $L$과 $L'$의 계수로 보내는 환 준동형 $\mathbb{Z}[T_1, \dots, T_6] \to R$를 이 등식에 하고 (1)의 (ii)를 쓴다.

**(4)** $XZ - Y^2$에서는 $C = -1$, $D = 1$이고 나머지 계수가 $0$이므로 $\Delta(XZ - Y^2) = -CD^2 = 1$이다. $M$이 $q$를 매개화하면 $q \circ M = c(XZ - Y^2)$인 $c \ne 0$이 있다. (2)와 (1)의 (i)에 의해 $(\det M)^2\Delta(q) = c^3 \ne 0$이므로 $\Delta(q) \ne 0$이다.

**(5)** (i) $q$가 $1$차 동차다항식 둘의 곱이면 (3)에 의해 $\Delta(q) = 0$이다.

$q$가 $1$차 동차다항식 둘의 곱이 아니라고 하자. $0 = 0 \cdot 0$이므로 $q \ne 0$이다. $q = FF'$이면 [[homogenization|동차화]]의 (4)에 의해 $F$와 $F'$은 동차다항식이고 두 차수의 합은 $2$이다. 둘 다 $1$차일 수는 없으므로 하나는 상수이다. 곧 $q$는 기약이고, 기약 이차곡선이다.

*$i \in \{1, 2, 3\}$이면 $i$번째 좌표가 $0$인 $q$ 위의 점이 있다.* $j$와 $l$을 $i$가 아닌 두 번호라 하고 $e_j, e_l$을 $k^3$의 표준기저의 벡터라 하자. $q(e_l) = 0$이면 $[e_l]$이 그런 점이다. $q(e_l) \ne 0$이라 하자. $e_j + Te_l$의 성분을 $q$에 대입한 다항식은 $q(e_j) + bT + q(e_l)T^2 \in k[T]$ 꼴이다. 여기서 $b$는 $q$의 $X_jX_l$의 계수이다. 이것은 상수가 아니고 $k$가 대수적으로 닫혀 있으므로 근 $t \in k$를 갖는다. $e_j + te_l \ne 0$이고 $[e_j + te_l]$이 그런 점이다.

따라서 $q$ 위에 점 $P$가 있다. $P$의 $i$번째 좌표가 $0$이 아니라 하자. $i$번째 좌표가 $0$인 $q$ 위의 점은 $P$와 다르다. 그러므로 $q$ 위에 서로 다른 점이 둘 이상 있다. [[parametrization-of-a-conic|기약 이차곡선의 매개화]]의 (4)에 의해 $q$를 매개화하는 $M \in GL_3(k)$가 있고, 이 항목의 (4)에 의해 $\Delta(q) \ne 0$이다.

이것으로 동치를 얻는다. $\Delta(q) \ne 0$이면 $q$는 $1$차 동차다항식 둘의 곱이 아니므로, 방금 본 것처럼 기약이고 매개화하는 행렬이 있다.

(ii) (i)을 $q^\iota$에 쓰면 조건은 $\Delta(q^\iota) = 0$이고, (1)의 (ii)에 의해 $\Delta(q^\iota) = \iota(\Delta(q))$이다. 체 사이의 환 준동형 $\iota$는 $1$을 $1$로 보내므로 $a \ne 0$이면 $\iota(a)\iota(a^{-1}) = 1$이고 $\iota(a) \ne 0$이다. 따라서 $\iota(\Delta(q)) = 0$인 것은 정확히 $\Delta(q) = 0$일 때이다.

**(6)** 이차곡선의 분류에서 $Q$는 대각성분이 $A, C, G$이고 $2Q$의 $(1, 2)$, $(1, 3)$, $(2, 3)$ 성분이 $B, D, E$인 대칭행렬이다. 그러므로 $H_q = 2Q$이고 $2\Delta(q) = \det(2Q) = 8 \det Q$이다. $k$에서 $2 \ne 0$이므로 $\Delta(q) = 4 \det Q$이다. $4 \ne 0$이므로 $\Delta(q) \ne 0$인 것은 정확히 $\det Q \ne 0$일 때이고, [[determinant-over-a-field|체 위의 행렬식]]의 (4), [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4), [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (3)과 (4)의 (ii)에 의해 이것은 $\operatorname{rank} Q = 3$이라는 것과 같다.
:::

## 예시와 반례

:::example[표수 2 의 이차곡선]
$k$가 표수 $2$인 대수적으로 닫힌 체이고 $q = X^2 + YZ$라 합시다. $A = E = 1$이고 나머지 계수가 $0$이므로 $\Delta(q) = -AE^2 = -1 \ne 0$입니다. (5)에 의해 $q$는 기약입니다. $H_q$의 첫 행은 $(2, 0, 0) = (0, 0, 0)$이므로 $\det H_q = 0$입니다. $H_q$의 행렬식만 보았다면 놓쳤을 정보를 $\Delta(q)$가 줍니다.
:::

:::example[계수가 다항식인 이차식]
$k$가 체이고 $R = k[S, T]$라 합시다.
$$
q = TX^2 + SXY + TY^2 + S^2TZ^2
$$
에서 $A = C = T$, $B = S$, $G = S^2T$이므로 $\Delta(q) = 4S^2T^3 - S^4T$입니다. $s, t \in k$를 대입하는 준동형에 (1)의 (ii)를 쓰면, 계수에 $s, t$를 넣은 이차식의 판별식은 $4s^2t^3 - s^4t$입니다. $k$가 대수적으로 닫혀 있으면, 이차식이 일차식의 곱으로 부서지는 $(s, t)$는 이 다항식의 영점입니다. 예컨대 $(1, 0)$에서는 $XY$가 됩니다.
:::

:::counterexample[대수적으로 닫혀 있지 않은 체에서는 Δ 가 0 이어도 기약일 수 있다]
$k = \mathbb{R}$이고 $q = X^2 + Y^2$이라 합시다. $D = E = G = B = 0$이므로 $\Delta(q) = 0$입니다. 그러나 $q$가 실수 계수 일차식 $L$, $L'$의 곱이라면, 직선 $L = 0$의 점은 모두 $q$의 영점입니다. 그 직선에는 $[0 : 0 : 1]$이 아닌 점 $[x : y : z]$가 있고, $x$와 $y$가 모두 $0$은 아니므로 $x^2 + y^2 > 0$입니다. 이것은 모순입니다. 복소수를 쓰면 $q = (X + iY)(X - iY)$입니다. (5)의 (ii)가 말하는 것이 이것입니다.
:::

:::counterexample[행렬식이 0 인 행렬을 대입하면 매개화할 수 있던 것도 부서진다]
$q = XZ - Y^2$이고 $M = \operatorname{diag}(1, 1, 0)$이라 합시다. $q \circ M = -Y^2$은 일차식의 곱이고 판별식은 $0$입니다. (2)의 등식은 $\det M = 0$일 때에도 맞지만, 이때 $\Delta(q \circ M)$에서 $\Delta(q)$를 알아낼 수는 없습니다.
:::

## 확인 질문

:::check[Z 를 cZ 로 바꾸면 Δ 는 어떻게 되나?]
$M = \operatorname{diag}(1, 1, c)$를 대입한 것이므로 (2)에 의해 $c^2$배가 됩니다. 식에서 바로 볼 수도 있습니다. $D$와 $E$는 $c$배, $G$는 $c^2$배가 되고, $\Delta$의 모든 항은 $G$ 하나 또는 $D$, $E$ 가운데 둘을 인수로 갖습니다.
:::

:::check[이차식이 X 와 Y 만의 식이면 Δ 는 왜 0 인가?]
$D = E = G = 0$이고 $\Delta$의 모든 항이 이 셋 가운데 하나를 인수로 갖기 때문입니다. 대수적으로 닫힌 체에서는 (5)에 의해 $AX^2 + BXY + CY^2$이 언제나 일차식 둘의 곱이라는 말이 됩니다.
:::
