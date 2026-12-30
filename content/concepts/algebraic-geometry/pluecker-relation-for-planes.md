---
title: 2차원 부분공간의 플뤼커 관계식
title_en: The Plücker Relations for Two-Dimensional Subspaces
aliases: [플뤼커 관계식, 클라인 이차곡면, 두 직선이 만날 조건, 네 직선과 모두 만나는 직선, Plücker relations, Klein quadric, lines meeting four lines]
kind: theorem
field: algebraic-geometry
msc: ["14M15", "14N20", "51A05"]
level: undergrad
summary: 2차원 부분공간의 플뤼커 좌표는 항이 셋인 이차식들의 공통 영점으로 정해진다. 3차원 사영공간의 직선 전체는 5차원 사영공간에서 이차식 하나의 영점이고, 두 직선이 만나는지는 플뤼커 좌표의 쌍일차식 하나로 판정한다. 플뤼커 좌표가 일차독립인 네 직선과 모두 만나는 직선은 하나이거나 둘이거나 무한히 많다.
requires: [field, grassmannian-and-pluecker-embedding, projective-space-over-a-field, projective-algebraic-set, divisibility-in-integral-domains, algebraically-closed-field, irreducible-topological-space, dimension-of-a-variety, smooth-projective-hypersurface, formal-partial-derivatives, span-and-independence-over-a-field, rank-of-transpose-over-a-field, separating-one-indeterminate, total-degree-and-homogeneous-polynomials, polynomial-ring-in-several-variables, grassmannian-is-a-projective-variety, cauchy-binet-over-a-commutative-ring, determinant-over-a-field, subspace-sum-over-a-field, rank-nullity-over-a-field, binary-forms, basis-over-a-field, dimension-over-a-field, finite-set, determinant-over-a-commutative-ring]
proof: full
sources:
  - ref: smirnov-grassmannians-flag-varieties
    loc: "2.2절, Proposition 2.10 (p.8), 그 k = 2 인 경우의 증명과 Example 2.11 (p.9). 네 직선 문제: Problem 1.2 (p.3), 2.3절 끝 (p.12)"
    checked: original
    note: "출처의 바탕 체는 복소수체이고, 분해되는 원소 ω 를 ω 와 자신의 쐐기곱이 0 이라는 조건으로 판정한다. 이 항목은 아무 체에서 성립하도록 좌표의 이차식으로 적는다. Example 2.11 은 Gr(2, 4) 의 식 하나를 적는다. 2.3절 끝은 일반적인 네 직선과 만나는 직선을 ℙ⁵ 의 이차초곡면과 초평면 넷의 교집합으로 보아 둘이라고 센다. (4)의 증명과 첫 예시의 배치가 이 생각과 Problem 1.2 의 풀이에 해당한다. 같은 곳(p.12)은 한 직선과 만나는 직선 전체를 초평면으로 자른 것으로 보며, (3)의 (i)이 이것을 식으로 적는다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절의 예의 목록 (p.13). 24절, 플뤼커 관계식 (24.2) (p.111), Gr(2, 4) 의 식과 Exercise 2 (p.112). 25절, 네 직선과 만나는 직선 (p.115), Remark 25.3 (p.115–116)"
    checked: original
    note: "출처는 ℂ 위에서 일반적인 네 직선과 모두 만나는 직선이 둘임을 코호몰로지로 세고, Remark 25.3 에서 세 직선을 품는 이차곡면과 넷째 직선의 교점으로 다시 센다. 이 항목의 (4)는 네 직선의 플뤼커 좌표가 일차독립이라는 조건에서 이차식의 영점을 센다. p.13 은 Gr(2, n) 의 방정식으로 (1)과 같은 식을 증명 없이 적는다. 24절 Exercise 2 는 Gr(2, 4) 의 관계식을 w ∧ w = 0 으로 적게 한다. 'β(z, z) = 0 으로는 판정할 수 없다'는 이 조건에 해당하는 식을 표수 2 에서 본다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $n \ge 2$인 자연수라 하자. $\operatorname{Gr}(2, n)$, 기저 행렬, $p_I(M)$, 플뤼커 매장 $\mathbf{p} : \operatorname{Gr}(2, n) \to \mathbb{P}^{N-1}(k)$는 [[grassmannian-and-pluecker-embedding|그라스만 다양체와 플뤼커 좌표]]의 것이고 $r = 2$이다. $\mathbb{P}^d(k)$, $\mathbb{P}(W)$, 직선은 [[projective-space-over-a-field|체 위의 사영공간]], $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 것이다.

$z \in k^N$의 좌표를 $z_{ij}$($1 \le i < j \le n$)로 쓰고, $z_{ji} = -z_{ij}$, $z_{ii} = 0$으로 정한다. 그라스만 다양체와 플뤼커 좌표의 차례가 있는 첨자와 같은 약속이다. 행이 $x$, $y$인 행렬에서는 $p_{ij} = x_iy_j - x_jy_i$이다. $i, j, h, l \in \{1, \dots, n\}$에 대하여
$$
\begin{aligned}
&\Pi_{ijhl}(z) = z_{ij}z_{hl} \\
&\qquad - z_{ih}z_{jl} + z_{il}z_{jh}
\end{aligned}
$$
로 쓴다. $n = 4$일 때 $q(z) = \Pi_{1234}(z)$라 하고, $z, w \in k^6$에 대하여
$$
\begin{aligned}
&\beta(z, w) = z_{12}w_{34} - z_{13}w_{24} \\
&\quad + z_{14}w_{23} + z_{23}w_{14} \\
&\quad - z_{24}w_{13} + z_{34}w_{12}
\end{aligned}
$$
라 하자. 곧 $q(z) = z_{12}z_{34} - z_{13}z_{24} + z_{14}z_{23}$이다.

다음이 성립한다.

1. (플뤼커 관계식) $z \in k^N - \{0\}$에 대하여, $[z] = \mathbf{p}(L)$인 $L \in \operatorname{Gr}(2, n)$이 있는 것은 정확히 $1 \le i < j < h < l \le n$인 모든 $i, j, h, l$에서 $\Pi_{ijhl}(z) = 0$일 때이다. 이때 $i, j, h, l$이 어떤 번호이든 $\Pi_{ijhl}(z) = 0$이다. $n \le 3$이면 조건이 없고 $\mathbf{p}$는 전단사이다.
2. ($\operatorname{Gr}(2, 4)$) $n = 4$이면 $\mathbf{p}$의 상은 $\mathbb{P}^5(k)$의 $\mathbf{Z}_{\mathbb{P}}(q)$이다. $q$는 여섯 좌표를 부정원으로 하는 다항식환의 [[divisibility-in-integral-domains|기약원]]이다. $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이면 $\mathbf{Z}_{\mathbb{P}}(q)$는 [[irreducible-topological-space|기약]]이고 그 [[dimension-of-a-variety|차원]]은 $4$이다. 이때 $q$는 [[smooth-projective-hypersurface|매끄러운 동차다항식]]이다.
3. (두 직선이 만날 조건) $n = 4$이고 $L, L' \in \operatorname{Gr}(2, 4)$이며 $[z] = \mathbf{p}(L)$, $[w] = \mathbf{p}(L')$이라 하자.
   - (i) $\mathbb{P}^3(k)$의 두 직선 $\mathbb{P}(L)$과 $\mathbb{P}(L')$이 만나는 것은 정확히 $\beta(z, w) = 0$일 때이다. $L = L'$인 경우도 만나는 것으로 본다.
   - (ii) 모든 $s, t \in k$에서 $q(sz + tw) = st\,\beta(z, w)$이다. 따라서 $L \ne L'$이면, 두 직선이 만나는 것은 정확히 $[z]$와 $[w]$를 지나는 $\mathbb{P}^5(k)$의 직선이 $\mathbf{Z}_{\mathbb{P}}(q)$에 포함될 때이다.
4. (네 직선과 만나는 직선) $k$가 대수적으로 닫혀 있고 $L_1, L_2, L_3, L_4 \in \operatorname{Gr}(2, 4)$이며, $[z^{(i)}] = \mathbf{p}(L_i)$인 네 벡터 $z^{(1)}, \dots, z^{(4)} \in k^6$이 [[span-and-independence-over-a-field|일차독립]]이라 하자. 네 직선 $\mathbb{P}(L_1), \dots, \mathbb{P}(L_4)$와 모두 만나는 $\mathbb{P}^3(k)$의 직선은 $1$개이거나 $2$개이거나 무한히 많다.
:::

:::english
Let $k$ be a field and let $n \ge 2$ be a natural number. The set $\operatorname{Gr}(2, n)$, basis matrices, $p_I(M)$ and the Plücker embedding $\mathbf{p} : \operatorname{Gr}(2, n) \to \mathbb{P}^{N-1}(k)$ are as in Grassmannians and Plücker coordinates, with $r = 2$. $\mathbb{P}^d(k)$, $\mathbb{P}(W)$ and lines are as in projective space over a field, and $\mathbf{Z}_{\mathbb{P}}$ is as in projective algebraic sets and the Zariski topology.

Write the coordinates of $z \in k^N$ as $z_{ij}$ ($1 \le i < j \le n$), and set $z_{ji} = -z_{ij}$ and $z_{ii} = 0$. This is the same convention as the ordered indices of Grassmannians and Plücker coordinates. For the matrix with rows $x$, $y$ we have $p_{ij} = x_iy_j - x_jy_i$. For $i, j, h, l \in \{1, \dots, n\}$ write
$$
\begin{aligned}
&\Pi_{ijhl}(z) = z_{ij}z_{hl} \\
&\qquad - z_{ih}z_{jl} + z_{il}z_{jh}.
\end{aligned}
$$
For $n = 4$ let $q(z) = \Pi_{1234}(z)$, and for $z, w \in k^6$ let
$$
\begin{aligned}
&\beta(z, w) = z_{12}w_{34} - z_{13}w_{24} \\
&\quad + z_{14}w_{23} + z_{23}w_{14} \\
&\quad - z_{24}w_{13} + z_{34}w_{12}.
\end{aligned}
$$
That is, $q(z) = z_{12}z_{34} - z_{13}z_{24} + z_{14}z_{23}$.

The following hold.

1. (Plücker relations) For $z \in k^N - \{0\}$, there is $L \in \operatorname{Gr}(2, n)$ with $[z] = \mathbf{p}(L)$ exactly when $\Pi_{ijhl}(z) = 0$ for all $i, j, h, l$ with $1 \le i < j < h < l \le n$. In that case $\Pi_{ijhl}(z) = 0$ for all indices $i, j, h, l$ whatsoever. If $n \le 3$, there is no condition and $\mathbf{p}$ is a bijection.
2. ($\operatorname{Gr}(2, 4)$) If $n = 4$, the image of $\mathbf{p}$ is $\mathbf{Z}_{\mathbb{P}}(q)$ in $\mathbb{P}^5(k)$. The polynomial $q$ is an irreducible element of the polynomial ring whose indeterminates are the six coordinates. If $k$ is an algebraically closed field, $\mathbf{Z}_{\mathbb{P}}(q)$ is irreducible and its dimension is $4$. In this case $q$ is a smooth homogeneous polynomial.
3. (When two lines meet) Let $n = 4$, let $L, L' \in \operatorname{Gr}(2, 4)$, and let $[z] = \mathbf{p}(L)$, $[w] = \mathbf{p}(L')$.
   - (i) The two lines $\mathbb{P}(L)$ and $\mathbb{P}(L')$ of $\mathbb{P}^3(k)$ meet exactly when $\beta(z, w) = 0$. The case $L = L'$ is also counted as meeting.
   - (ii) For all $s, t \in k$ we have $q(sz + tw) = st\,\beta(z, w)$. Hence, if $L \ne L'$, the two lines meet exactly when the line of $\mathbb{P}^5(k)$ through $[z]$ and $[w]$ is contained in $\mathbf{Z}_{\mathbb{P}}(q)$.
4. (Lines meeting four lines) Let $k$ be algebraically closed, let $L_1, L_2, L_3, L_4 \in \operatorname{Gr}(2, 4)$, and suppose that four vectors $z^{(1)}, \dots, z^{(4)} \in k^6$ with $[z^{(i)}] = \mathbf{p}(L_i)$ are linearly independent. The number of lines of $\mathbb{P}^3(k)$ that meet all four lines $\mathbb{P}(L_1), \dots, \mathbb{P}(L_4)$ is $1$, is $2$, or is infinite.
:::

## 직관

공간의 직선은 네 수로 정해집니다. 그런데 플뤼커 좌표는 여섯 개이고, 상수배를 무시해도 다섯 개의 수가 남습니다. 하나가 많으니 여섯 좌표 사이에 관계가 하나 있어야 합니다. 그 관계가 $p_{12}p_{34} - p_{13}p_{24} + p_{14}p_{23} = 0$입니다.

이 식은 어디서 올까요? $2 \times 4$ 행렬의 두 행을 한 번 더 적어 $4 \times 4$ 행렬을 만들면 같은 행이 두 번 나오므로 행렬식은 $0$입니다. 이 행렬식을 위의 두 행과 아래의 두 행으로 나누어 전개하면 $2$차 소행렬식의 곱이 여섯 개 나오고, 같은 것끼리 모으면 왼쪽 식의 $2$배입니다. $2 = 0$인 체에서는 이 길로 관계식을 얻을 수 없으므로 증명은 다르게 합니다. 아래의 두 행을 다른 직선의 것으로 바꾸면 행렬식이 $0$이라는 것은 두 직선이 만난다는 뜻입니다. 이렇게 만남이 플뤼커 좌표의 일차식이 됩니다.

만난다는 조건이 일차식이라는 점이 셈을 쉽게 합니다. 네 직선과 모두 만나는 직선을 찾는 일은 일차식 네 개를 풀고 이차식 하나를 더 푸는 일입니다. 일차식 네 개의 해는 $\mathbb{P}^5(k)$의 직선 하나이고, 그 위에서 이차방정식을 풀면 해가 둘, 하나, 또는 전부입니다.

## 증명

아래에서 [[grassmannian-and-pluecker-embedding|그라스만 다양체와 플뤼커 좌표]]를 "플뤼커 항목"이라 부릅니다.

:::idea
(1)에서 관계식이 성립하는 것은 부분공간의 벡터가 만족하는 일차식을 두 기저 벡터에 쓰고 합치면 나온다. 거꾸로는 $z_{ij} \ne 0$인 자리의 두 열을 단위행렬로 놓은 행렬을 $z$로 만들고, 관계식으로 소행렬식을 계산한다. (3)은 $4 \times 4$ 행렬식의 라플라스 전개이고, (4)는 (3)의 일차식 넷을 풀어 남은 두 변수의 이차식을 푸는 것이다.
:::

:::hint
$L$의 벡터 $x$는 모든 $i, j, h$에서 $x_ip_{jh} - x_jp_{ih} + x_hp_{ij} = 0$을 만족합니다. $y$에 대한 식도 쓰고, 하나에는 $y_l$을, 다른 하나에는 $x_l$을 곱해 빼 보세요.
:::

:::hint
$z_{ij} \ne 0$일 때 첫 행의 $m$번째 성분을 $z_{mj}/z_{ij}$, 둘째 행의 $m$번째 성분을 $z_{im}/z_{ij}$로 두면 $i$열과 $j$열이 단위행렬이 됩니다. $h$열과 $l$열의 소행렬식을 구하고 $\Pi_{ijhl}(z) = 0$을 쓰세요.
:::

:::proof
**(1)** 먼저 첨자의 차례를 본다. $\Pi_{ijhl}$에서 이웃한 두 첨자를 맞바꾸면
$$
\begin{aligned}
\Pi_{jihl} &= z_{ji}z_{hl} - z_{jh}z_{il} + z_{jl}z_{ih}, \\
\Pi_{ihjl} &= z_{ih}z_{jl} - z_{ij}z_{hl} + z_{il}z_{hj}, \\
\Pi_{ijlh} &= z_{ij}z_{lh} - z_{il}z_{jh} + z_{ih}z_{jl}
\end{aligned}
$$
이고 모두 $-\Pi_{ijhl}$이다. 이웃한 두 첨자가 같으면 정의에서 한 항은 $0$이고 남은 두 항은 서로 지워지므로 값이 $0$이다. 그러므로 네 첨자 가운데 같은 것이 있으면 맞바꾸어 이웃하게 하여 $\Pi_{ijhl}(z) = 0$이고, 모두 다르면 $\Pi_{ijhl}(z)$는 크기순으로 놓은 것의 $\pm 1$배이다. 따라서 $i < j < h < l$에서 모두 $0$이면 모든 번호에서 $0$이다.

$[z] = \mathbf{p}(L)$이라 하자. $\Pi_{ijhl}$은 동차이므로 $L$의 기저 행렬에서 $z_{ij} = p_{ij}$라 해도 된다. 그 행을 $x$, $y$라 하자. $i < j < h < l$이라 하자. $x, y \in L$이므로 플뤼커 항목의 (5)를 $K = \{i, j, h\}$에 쓰면
$$
\begin{aligned}
x_ip_{jh} - x_jp_{ih} + x_hp_{ij} &= 0, \\
y_ip_{jh} - y_jp_{ih} + y_hp_{ij} &= 0
\end{aligned}
$$
이다. 첫 식에 $y_l$을, 둘째 식에 $x_l$을 곱해 빼면
$$
p_{il}p_{jh} - p_{jl}p_{ih} + p_{hl}p_{ij} = 0
$$
이고, 왼쪽은 $\Pi_{ijhl}(z)$이다.

거꾸로 $i < j < h < l$에서 모두 $\Pi_{ijhl}(z) = 0$이라 하자. $z \ne 0$이므로 $z_{ij} \ne 0$인 $i < j$가 있다. 이 $i$, $j$를 고정하고, $m \in \{1, \dots, n\}$에서
$$
a_m = \frac{z_{mj}}{z_{ij}}, \qquad b_m = \frac{z_{im}}{z_{ij}}
$$
이라 하자. $a = (a_1, \dots, a_n)$과 $b = (b_1, \dots, b_n)$을 행으로 하는 행렬을 $A$라 하자. $a_i = b_j = 1$이고 $a_j = b_i = 0$이므로 $p_{ij}(A) = 1$이다. 따라서 $A$의 행들은 일차독립이고([[rank-of-transpose-over-a-field|체 위의 전치행렬의 계수]]의 (4)), $A$는 어떤 $L \in \operatorname{Gr}(2, n)$의 기저 행렬이다. $h < l$이면 $\Pi_{ijhl}(z) = 0$이므로
$$
\begin{aligned}
z_{ij}^2\,p_{hl}(A) &= z_{hj}z_{il} - z_{lj}z_{ih} \\
&= z_{ih}z_{jl} - z_{il}z_{jh} \\
&= z_{ij}z_{hl}
\end{aligned}
$$
이다. 곧 $p_{hl}(A) = z_{hl}/z_{ij}$이고 $\mathbf{p}(L) = [z]$이다. $n \le 3$이면 $i < j < h < l$인 번호가 없으므로 $\mathbf{p}$는 전사이고, 플뤼커 항목의 (4)에 의해 단사이다.

**(2)** 첫 문장은 (1)이다. 좌표를 부정원 $Z_{12}, Z_{13}, Z_{14}, Z_{23}, Z_{24}, Z_{34}$로 쓰고 $c = -Z_{13}Z_{24} + Z_{14}Z_{23}$이라 하면 $q = Z_{12}Z_{34} + c$이다. $q = fg$라 하자. $q$의 $Z_{34}$에 대한 차수는 $1$이므로 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 (i)에 의해, 필요하면 $f$와 $g$를 바꾸어 $g$에 $Z_{34}$가 나타나지 않고 $f = f_1Z_{34} + f_0$이라 할 수 있다. 여기서 $f_1$, $f_0$에는 $Z_{34}$가 나타나지 않는다. 계수를 비교하면 $f_1g = Z_{12}$, $f_0g = c$이다. $f_1g = Z_{12}$에서 [[total-degree-and-homogeneous-polynomials|전체 차수]]의 합이 $1$이므로 $f_1$과 $g$ 가운데 하나는 상수이다. $f_1$이 상수라면 $g$는 $Z_{12}$의 $0$이 아닌 상수배이고 $c$를 나눈다. 그런데 $Z_{12}$가 나누는 다항식은 계수가 $0$이 아닌 모든 단항식에 $Z_{12}$가 나타나야 하므로([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (7)) 모순이다. 따라서 $g$가 상수이고, $q$는 $0$도 상수도 아니므로 기약원이다.

$k$가 대수적으로 닫혀 있으면 [[grassmannian-is-a-projective-variety|그라스만 다양체는 사영 다양체이다]]의 (4)에 의해 $\mathbf{p}$의 상은 기약이고 차원이 $2 \cdot (4 - 2) = 4$이다. $q$의 $Z_{12}, Z_{13}, Z_{14}, Z_{23}, Z_{24}, Z_{34}$에 관한 [[formal-partial-derivatives|편도함수]]는 차례로 $Z_{34}, -Z_{24}, Z_{23}, Z_{14}, -Z_{13}, Z_{12}$이다. $z \in k^6$에서 이 값이 모두 $0$이면 $z = 0$이므로 $q$는 매끄럽다.

**(3)** (i) $z$나 $w$를 $0$이 아닌 상수배로 바꾸어도 $\beta(z, w) = 0$인지는 같다. 그러므로 $L$과 $L'$의 기저 행렬 $M$, $M'$에서 $z_{ij} = p_{ij}(M)$, $w_{ij} = p_{ij}(M')$이라 하자. 위의 두 행이 $M$, 아래의 두 행이 $M'$인 $4 \times 4$ 행렬을 $D$라 하자. [[cauchy-binet-over-a-commutative-ring|가환환 위의 코시–비네 공식]]의 (6)에서 $I = \{1, 2\}$로 두면, $J = \{i, j\}$의 항의 부호는 $(-1)^{3 + i + j}$이므로
$$
\begin{aligned}
\det D ={} &z_{12}w_{34} - z_{13}w_{24} \\
&+ z_{14}w_{23} + z_{23}w_{14} \\
&- z_{24}w_{13} + z_{34}w_{12} \\
={} &\beta(z, w)
\end{aligned}
$$
이다. [[determinant-over-a-field|체 위의 행렬식]]의 (4)의 (ㄷ)에 의해 이것이 $0$인 것은 정확히 $D$의 네 행이 일차종속일 때이다. $L \cap L' = \{0\}$이면 [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 (5)의 (i)에 의해 네 행은 일차독립이다. $L \cap L'$에 $v \ne 0$이 있으면 $v$를 $M$의 행들의 일차결합과 $M'$의 행들의 일차결합으로 쓰고 빼서, 계수가 모두 $0$은 아닌 일차결합이 $0$임을 얻는다. 그러므로 $\beta(z, w) = 0$인 것은 정확히 $L \cap L' \ne \{0\}$일 때, 곧 두 직선이 만날 때이다(체 위의 사영공간의 (4)의 (i), (iii)).

(ii) $q$의 정의에 $sz + tw$를 넣어 전개하면 $q(sz + tw) = s^2q(z) + st\,\beta(z, w) + t^2q(w)$이고, (1)에 의해 $q(z) = q(w) = 0$이다. $L \ne L'$이면 $[z] \ne [w]$이고 두 점을 지나는 직선의 점은 $(s, t) \ne (0, 0)$인 $[sz + tw]$이다. $\beta(z, w) = 0$이면 이 점은 모두 $\mathbf{Z}_{\mathbb{P}}(q)$에 속하고, 거꾸로 $[z + w]$가 속하면 $\beta(z, w) = 0$이다.

**(4)** $U = \{w \in k^6 : \beta(z^{(i)}, w) = 0,\ 1 \le i \le 4\}$라 하자. $\beta(z^{(i)}, w)$에서 $w_{34}, w_{24}, w_{23}, w_{14}, w_{13}, w_{12}$의 계수는 차례로 $z^{(i)}$의 좌표 $z_{12}, -z_{13}, z_{14}, z_{23}, -z_{24}, z_{34}$이다. 네 벡터 $z^{(i)}$가 일차독립이므로, 이 계수들을 행으로 하는 $4 \times 6$ 행렬의 행들도 일차독립이고 계수는 $4$이다. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (3)에 의해 $\dim_k U = 2$이다.

(1)과 (3)의 (i)에 의해, 네 직선과 모두 만나는 직선은 $w \in U - \{0\}$이고 $q(w) = 0$인 점 $[w]$와 하나씩 대응한다. $U$의 기저를 $c$, $c'$이라 하면 $[s : t]$를 $[sc + tc']$으로 보내는 함수는 전단사 $\mathbb{P}^1(k) \to \mathbb{P}(U)$이고(체 위의 사영공간의 (4)의 (ii)),
$$
q(sc + tc') = \alpha s^2 + \gamma st + \delta t^2
$$
이다. 여기서 $\alpha = q(c)$, $\gamma = \beta(c, c')$, $\delta = q(c')$이다. 세 계수가 모두 $0$이면 $\mathbb{P}(U)$의 모든 점이 조건을 만족하고, $k$가 무한집합이므로([[algebraically-closed-field|대수적으로 닫힌 체]]의 (4)) 그런 점은 무한히 많다. 하나라도 $0$이 아니면 오른쪽은 $0$이 아닌 $2$차 동차다항식의 값이므로 영점은 많아야 $2$개이다([[binary-forms|부정원이 둘인 동차다항식의 영점]]의 (4)의 (i)). $\alpha = 0$이면 $[1 : 0]$이 영점이고, $\alpha \ne 0$이면 $\alpha s^2 + \gamma s + \delta = 0$인 $s \in k$가 있어 $[s : 1]$이 영점이다. 그러므로 영점은 $1$개이거나 $2$개이다.
:::

## 예시와 반례

$k^4$의 표준기저를 $e_1, e_2, e_3, e_4$라 하고, $\langle u, v \rangle$로 $\operatorname{span}_k(u, v)$를 나타냅니다. 아래의 네 직선은 어느 체에서나 플뤼커 좌표가 일차독립입니다.

:::example[두 직선이 나오는 경우]
$\langle e_1, e_3 \rangle$, $\langle e_1, e_4 \rangle$, $\langle e_2, e_3 \rangle$, $\langle e_2, e_4 \rangle$를 봅시다. 플뤼커 좌표는 차례로 $p_{13}$, $p_{14}$, $p_{23}$, $p_{24}$만 $1$인 벡터입니다. 만나는 조건은 $w_{24} = w_{23} = w_{14} = w_{13} = 0$이고, 남은 식은 $q(w) = w_{12}w_{34} = 0$입니다. 답은 $\langle e_1, e_2 \rangle$와 $\langle e_3, e_4 \rangle$ 둘입니다.
:::

:::example[한 직선만 나오는 경우]
$\langle e_1, e_2 \rangle$, $\langle e_1, e_4 \rangle$, $\langle e_2, e_3 \rangle$, $\langle e_1 - e_2, e_3 + e_4 \rangle$를 봅시다. 넷째의 플뤼커 좌표는 $p_{13} = p_{14} = 1$, $p_{23} = p_{24} = -1$이고 나머지는 $0$입니다. 앞의 세 조건은 $w_{34} = w_{23} = w_{14} = 0$이고, 넷째 조건은
$$
\begin{aligned}
&-w_{24} + w_{23} \\
&\quad - w_{14} + w_{13} = 0
\end{aligned}
$$
이므로 $w_{13} = w_{24}$입니다. 이때 $q(w) = -w_{13}w_{24} = -w_{13}^2$이므로 $w_{12}$만 $0$이 아닙니다. 답은 $\langle e_1, e_2 \rangle$ 하나입니다.
:::

:::example[무한히 많은 경우]
$\langle e_1, e_2 \rangle$, $\langle e_1, e_3 \rangle$, $\langle e_1, e_4 \rangle$, $\langle e_2, e_3 \rangle$를 봅시다. 조건은 $w_{34} = w_{24} = w_{23} = w_{14} = 0$이고, 이때 $q(w) = 0$은 저절로 성립합니다. 답은 $\langle e_1, se_2 + te_3 \rangle$, 곧 점 $[e_1]$을 지나고 평면 $\mathbb{P}(\operatorname{span}_k(e_1, e_2, e_3))$에 놓인 직선 모두입니다. 처음 세 직선은 $[e_1]$에서 만나고, 넷째 직선은 이 평면에 놓여 있습니다.
:::

:::counterexample[β(z, z) = 0 으로는 판정할 수 없다]
$\beta(z, z) = 2q(z)$입니다. $2 \ne 0$인 체에서는 $\beta(z, z) = 0$이 관계식 $q(z) = 0$과 같은 조건입니다. $k$의 표수가 $2$이면 $\beta(z, z)$는 모든 $z$에서 $0$입니다. 이때 $z_{12} = z_{34} = 1$이고 나머지 좌표가 $0$인 $z$는 $\beta(z, z) = 0$이지만 $q(z) = 1$이므로 $[z]$는 $\mathbf{p}$의 상에 없습니다.
:::

:::counterexample[일차독립이라는 조건을 빼면]
(4)에서 $\langle e_1, e_2 \rangle$를 네 번 쓰면 조건은 $w_{34} = 0$ 하나뿐이고, 이 직선과 만나는 직선은 무한히 많습니다. 조건이 없으면 $U$의 차원이 $2$보다 클 수 있고, 이차식 하나의 영점을 $\mathbb{P}^1(k)$에서 세는 논법을 쓸 수 없습니다.
:::

## 확인 질문

:::check[n = 5 이면 관계식은 몇 개이고, 차원과 어떻게 견주어지나?]
$i < j < h < l$인 네 번호를 고르는 방법은 $5$가지이므로 관계식은 $5$개입니다. $\mathbf{p}$의 상은 $\mathbb{P}^9(k)$에 있습니다. $k$가 대수적으로 닫혀 있으면 상의 차원은 $2 \cdot 3 = 6$이므로 전체보다 $3$만큼 작습니다. 식의 개수 $5$와 차원이 줄어든 수 $3$은 다릅니다.
:::

:::check[두 원소로 된 체에서 이차식 q 의 영점을 세면 몇 개인가?]
(2)와 플뤼커 매장의 단사에 의해 $\operatorname{Gr}(2, 4)$의 원소의 개수와 같은 $35$개입니다. 직접 셀 수도 있습니다. $q(z) = 0$인 $z \in k^6$은, $z_{12}, z_{13}, z_{14}$가 모두 $0$이면 $8$개이고, 그렇지 않은 $7$가지마다 나머지 세 좌표에 관한 $0$이 아닌 일차식의 해 $4$개가 있어 $28$개입니다. 모두 $36$개이고, $z = 0$을 빼면 $35$개입니다.
:::
