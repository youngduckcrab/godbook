---
title: 네 점을 옮기는 사영변환
title_en: Projective Transformations and Four Points
aliases: [사영평면의 네 점, 네 점의 표준 자리, four points in general position, projective frame]
kind: theorem
field: algebraic-geometry
msc: ["51A10", "14N05"]
level: undergrad
summary: 사영평면에서 어느 셋도 한 직선 위에 있지 않은 네 점은 다른 그런 네 점으로 차례를 지켜 옮길 수 있고, 그렇게 옮기는 사영변환은 하나뿐이다. 네 직선에서도 같다.
requires: [injective-surjective-bijective, field, matrix-over-a-ring, matrix-product-over-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, invertible-matrix-over-a-field, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "4장의 Topic: Projective Geometry, src/det/projplane.tex:408–436"
    checked: original
    note: "출처는 실수 위에서 네 점의 대표와 기저를 잘 잡으면 기저에 관한 좌표가 (1, 0, 0), (0, 1, 0), (0, 0, 1), (1, 1, 1) 이 된다는 보조정리로 진술하고, 처음 세 대표를 상수배해 넷째 대표의 합으로 만드는 방법으로 증명한다. (3)의 앞부분이 이 보조정리이고 증명의 길도 같다. 출처의 증명에서 세 계수가 0 이 아닌 것은 따로 적혀 있지 않으며, 이 항목은 어느 셋도 한 직선 위에 있지 않다는 가정에서 이끌어 낸다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "20절 Rational surfaces. Del Pezzo surfaces., 목록의 k = 4, p.92"
    checked: original
    note: "출처는 복소수 위에서 어느 셋도 한 직선 위에 있지 않은 네 점을 (1 : 0 : 0), (0 : 1 : 0), (0 : 0 : 1), (1 : 1 : 1) 로 PGL(3, ℂ) 의 작용으로 옮길 수 있다고 증명 없이 적는다. (2)의 존재 부분이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]라 하자. $\mathbb{P}^2(k)$와 점, 대표는 [[projective-plane-over-a-field|체 위의 사영평면]]의 것이고, 직선과 "한 직선 위에 있다", "한 점을 지난다"는 [[lines-in-the-projective-plane|사영평면의 직선]]의 것이며, $MP$와 사영변환은 [[projective-transformation|사영변환]]의 것이다. $\mathbb{P}^2(k)$의 네 점
$$
\begin{aligned}
E_1 &= [1 : 0 : 0], & E_2 &= [0 : 1 : 0], \\
E_3 &= [0 : 0 : 1], & E_0 &= [1 : 1 : 1]
\end{aligned}
$$
을 생각한다.

1. (표준 자리) $E_1, E_2, E_3, E_0$ 가운데 어느 셋도 한 직선 위에 있지 않다.
2. (네 점으로 옮기기) $P_1, P_2, P_3, P_4$가 $\mathbb{P}^2(k)$의 점이고 이 가운데 어느 셋도 한 직선 위에 있지 않다고 하자. 그러면 $E_1, E_2, E_3, E_0$을 차례로 $P_1, P_2, P_3, P_4$로 옮기는 사영변환이 정확히 하나 있다. 이 사영변환을 정하는 두 행렬은 서로 $0$이 아닌 상수배이다.
3. (대표 맞추기) (2)의 가정 아래, $P_1, P_2, P_3$의 대표 $p_1, p_2, p_3$을 $P_4 = [p_1 + p_2 + p_3]$이 되게 잡을 수 있다. 열이 차례로 $p_1$, $p_2$, $p_3$인 행렬은 (2)의 사영변환을 정한다. $p_1', p_2', p_3'$도 이런 대표이면 $p_1' = cp_1$, $p_2' = cp_2$, $p_3' = cp_3$인 $c \in k^{\times}$이 있다.
4. (네 점에서 네 점으로) $P_1, P_2, P_3, P_4$ 가운데 어느 셋도 한 직선 위에 있지 않고 $Q_1, Q_2, Q_3, Q_4$ 가운데 어느 셋도 한 직선 위에 있지 않으면, $P_1, P_2, P_3, P_4$를 차례로 $Q_1, Q_2, Q_3, Q_4$로 옮기는 사영변환이 정확히 하나 있다.
5. (네 직선) 네 직선 $\ell_1, \ell_2, \ell_3, \ell_4$ 가운데 어느 셋도 한 점을 지나지 않고 네 직선 $m_1, m_2, m_3, m_4$ 가운데 어느 셋도 한 점을 지나지 않으면, $\ell_1, \ell_2, \ell_3, \ell_4$를 차례로 $m_1, m_2, m_3, m_4$로 옮기는 사영변환이 정확히 하나 있다.
:::

:::english
Let $k$ be a field. The set $\mathbb{P}^2(k)$, points and representatives are those of the entry on the projective plane over a field; lines, "lie on one line" and "pass through one point" are those of the entry on lines in the projective plane; and $MP$ and projective transformations are those of the entry on projective transformations. Consider the four points
$$
\begin{aligned}
E_1 &= [1 : 0 : 0], & E_2 &= [0 : 1 : 0], \\
E_3 &= [0 : 0 : 1], & E_0 &= [1 : 1 : 1]
\end{aligned}
$$
of $\mathbb{P}^2(k)$.

1. (Standard position) No three of $E_1, E_2, E_3, E_0$ lie on one line.
2. (Moving to four points) Let $P_1, P_2, P_3, P_4$ be points of $\mathbb{P}^2(k)$ no three of which lie on one line. Then there is exactly one projective transformation carrying $E_1, E_2, E_3, E_0$ to $P_1, P_2, P_3, P_4$ in this order. Two matrices that give this projective transformation are nonzero scalar multiples of each other.
3. (Matching representatives) Under the assumption of (2), one can choose representatives $p_1, p_2, p_3$ of $P_1, P_2, P_3$ such that $P_4 = [p_1 + p_2 + p_3]$. The matrix whose columns are $p_1$, $p_2$, $p_3$ in this order gives the projective transformation of (2). If $p_1', p_2', p_3'$ are also such representatives, then there is $c \in k^{\times}$ with $p_1' = cp_1$, $p_2' = cp_2$, $p_3' = cp_3$.
4. (From four points to four points) If no three of $P_1, P_2, P_3, P_4$ lie on one line and no three of $Q_1, Q_2, Q_3, Q_4$ lie on one line, then there is exactly one projective transformation carrying $P_1, P_2, P_3, P_4$ to $Q_1, Q_2, Q_3, Q_4$ in this order.
5. (Four lines) If no three of the four lines $\ell_1, \ell_2, \ell_3, \ell_4$ pass through one point and no three of the four lines $m_1, m_2, m_3, m_4$ pass through one point, then there is exactly one projective transformation carrying $\ell_1, \ell_2, \ell_3, \ell_4$ to $m_1, m_2, m_3, m_4$ in this order.
:::

## 직관

탁자에 네 다리의 끝을 맞춰 세우듯, 사영변환은 네 점을 어디에 놓을지 정하면 완전히 고정됩니다. 세 점만 정하면 아직 흔들립니다. $E_1$, $E_2$, $E_3$을 제자리에 두는 변환은 세 좌표를 각각 다른 수로 곱하는 대각행렬이 모두 주기 때문입니다. 넷째 점 $E_0 = [1 : 1 : 1]$까지 제자리에 두려면 세 수가 같아야 하고, 그러면 아무것도 움직이지 않습니다.

식으로 보면 점의 대표는 상수배만큼 자유롭습니다. 세 점의 대표 $p_1$, $p_2$, $p_3$을 기저로 삼으면 넷째 점은 $a_1p_1 + a_2p_2 + a_3p_3$으로 적힙니다. 대표를 $a_1p_1$, $a_2p_2$, $a_3p_3$으로 바꾸어 잡으면 넷째 점은 세 대표의 합이 됩니다. 이렇게 바꾸려면 $a_1$, $a_2$, $a_3$이 모두 $0$이 아니어야 하고, 어느 셋도 한 직선 위에 있지 않다는 가정이 바로 이것을 줍니다.

이 정리 덕분에 네 점이 나오는 문제는 네 점의 좌표가 $0$과 $1$뿐인 자리에서 계산할 수 있습니다.

## 증명

:::idea
$P_4$의 대표를 $P_1, P_2, P_3$의 대표로 이루어진 기저로 나타내고, 나온 세 계수를 대표 쪽으로 넘긴다. 하나뿐이라는 것은 네 점에서 같은 두 사영변환은 같다는 것에서 나온다.
:::

:::hint
$q_4 = a_1q_1 + a_2q_2 + a_3q_3$에서 $a_1 = 0$이면 $P_2$, $P_3$, $P_4$는 어떤 자리에 있습니까?
:::

:::proof
**(1)** $e_1, e_2, e_3$은 일차독립이다. $e_1, e_2, e_3$ 가운데 하나를 $e_1 + e_2 + e_3$으로 바꾼 열도 일차독립이다. 예를 들어 $a_1e_1 + a_2e_2 + b(e_1 + e_2 + e_3) = 0$이면 셋째 좌표에서 $b = 0$이고 따라서 $a_1 = a_2 = 0$이다. 나머지 두 경우도 같다. [[lines-in-the-projective-plane|사영평면의 직선]]의 (5)의 (i)에 의해 네 점 가운데 어느 셋도 한 직선 위에 있지 않다.

**(3)** 먼저 대표가 있다는 것을 보인다. $q_1, q_2, q_3, q_4$를 차례로 $P_1, P_2, P_3, P_4$의 대표라 하자. $P_1, P_2, P_3$이 한 직선 위에 있지 않으므로 사영평면의 직선의 (5)의 (i)에 의해 $q_1, q_2, q_3$은 일차독립이고, [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)에 의해 $k^3$의 기저이다. $q_4 = a_1q_1 + a_2q_2 + a_3q_3$이라 하자. $a_1 = 0$이면 $q_4 - a_2q_2 - a_3q_3 = 0$이므로 $q_2, q_3, q_4$가 일차종속이고, 같은 (5)의 (i)에 의해 $P_2, P_3, P_4$가 한 직선 위에 있어 가정과 어긋난다. 따라서 $a_1 \ne 0$이고, 같은 까닭으로 $a_2 \ne 0$, $a_3 \ne 0$이다. $p_i = a_iq_i$라 하면 $p_i$는 $P_i$의 대표이고 $p_1 + p_2 + p_3 = q_4$이므로 $P_4 = [p_1 + p_2 + p_3]$이다.

$M$을 열이 $p_1$, $p_2$, $p_3$인 행렬이라 하면 [[projective-transformation|사영변환]]의 (4)의 (i)에 의해 $M$은 가역이고 $ME_i = P_i$ $(i = 1, 2, 3)$이다. 또 $M(e_1 + e_2 + e_3) = p_1 + p_2 + p_3$이므로 $ME_0 = P_4$이다.

$p_1', p_2', p_3'$도 그런 대표이고 $M'$이 그것들을 열로 하는 행렬이면, $M$과 $M'$은 네 점 $E_1, E_2, E_3, E_0$에서 같은 값을 준다. 사영변환의 (2)에 의해 $M' = cM$인 $c \in k^{\times}$이 있고, 열을 견주면 $p_i' = cp_i$이다.

**(2)** (3)의 $M$이 정하는 사영변환이 구하는 것이다. $M'$이 정하는 사영변환도 네 점을 그렇게 옮기면 사영변환의 (2)에 의해 $M' = cM$이고, 두 사영변환은 같다.

**(4)** (2)에 의해 $E_1, E_2, E_3, E_0$을 차례로 $P_1, \dots, P_4$로 옮기는 행렬 $M$과 $Q_1, \dots, Q_4$로 옮기는 행렬 $N$이 있다. $NM^{-1}$이 정하는 사영변환은 $P_i$를 $Q_i$로 옮긴다. $A \in GL_3(k)$가 정하는 사영변환도 $P_i$를 $Q_i$로 옮기면 $AM$이 정하는 사영변환은 $E_1, E_2, E_3, E_0$을 $Q_1, \dots, Q_4$로 옮긴다. (2)에 의해 $AM = cN$인 $c \in k^{\times}$이 있고 $A = cNM^{-1}$이다.

**(5)** 사영평면의 직선의 (6)의 전단사 $\delta$로 $\ell_i = \delta(P_i)$, $m_i = \delta(Q_i)$인 점 $P_i$, $Q_i$를 잡는다. 같은 (6)의 (ii)에 의해 $P_1, \dots, P_4$ 가운데 어느 셋도 한 직선 위에 있지 않고 $Q_1, \dots, Q_4$도 그렇다. $M \in GL_3(k)$에 대하여 $f(M) = (M^{-1})^T$라 하자. 사영변환의 (3)의 (i)에 의해 $M\delta(P) = \delta(f(M)P)$이다. $\delta$가 단사이므로 $M\ell_i = m_i$인 것은 정확히 $f(M)P_i = Q_i$일 때이다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (5)와 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (5)에 의해 $f(f(M)) = M$이므로 $f$는 $GL_3(k)$에서 자기 자신으로의 전단사이고, $f(cM) = c^{-1}f(M)$이다. (4)에 의해 $AP_i = Q_i$ $(i = 1, 2, 3, 4)$인 $A \in GL_3(k)$가 있고, 그런 행렬은 $A$의 $0$이 아닌 상수배가 전부이다. 따라서 $M\ell_i = m_i$ $(i = 1, 2, 3, 4)$인 $M$은 $f(A)$의 $0$이 아닌 상수배가 전부이고, 이들은 모두 같은 사영변환을 정한다.
:::

## 예시와 반례

:::example[네 점으로 옮기는 행렬 구하기]
$\mathbb{P}^2(\mathbb{R})$에서 $P_1 = [1 : 0 : 1]$, $P_2 = [0 : 1 : 1]$, $P_3 = [1 : 1 : 1]$, $P_4 = [0 : 0 : 1]$이라 합시다. 좌표평면의 네 점 $(1, 0)$, $(0, 1)$, $(1, 1)$, $(0, 0)$이고 어느 셋도 한 직선 위에 있지 않습니다.
$$
\begin{aligned}
(0, 0, 1) = {}&(1, 0, 1) + (0, 1, 1) \\
&- (1, 1, 1)
\end{aligned}
$$
이므로 $p_1 = (1, 0, 1)$, $p_2 = (0, 1, 1)$, $p_3 = (-1, -1, -1)$로 잡으면 됩니다. 구하는 행렬은
$$
M = \begin{pmatrix} 1 & 0 & -1 \\ 0 & 1 & -1 \\ 1 & 1 & -1 \end{pmatrix}
$$
이고 $\det M = 1$입니다. $M(1, 1, 1) = (0, 0, 1)$도 바로 확인됩니다.
:::

:::example[원소가 두 개인 체에서의 네 점]
$k = \mathbb{Z}_2$이면 점마다 대표가 하나뿐이므로 (3)에 의해 $P_4$는 $P_1$, $P_2$, $P_3$의 대표의 합이 정하는 점입니다. 곧 넷째 점을 고를 여지가 없습니다. 한 직선 위에 있지 않은 세 점의 열은 $7 \cdot 6 \cdot 4 = 168$개입니다. 셋째 점은 앞의 두 점을 지나는 직선의 세 점을 피하면 되기 때문입니다. (4)에 의해 $\mathbb{P}^2(\mathbb{Z}_2)$의 사영변환도 정확히 $168$개입니다.
:::

:::counterexample[세 점이 한 직선 위에 있는 네 점의 열]
$\mathbb{P}^2(\mathbb{R})$에서 $P_1 = [1 : 0 : 0]$, $P_2 = [0 : 1 : 0]$, $P_3 = [0 : 0 : 1]$, $P_4 = [1 : 1 : 0]$이라 합시다. $P_1$, $P_2$, $P_4$는 직선 $z = 0$ 위에 있습니다. (1)과 [[projective-transformation|사영변환]]의 (3)에 의해 $E_1, E_2, E_3, E_0$을 이 네 점으로 옮기는 사영변환은 없습니다. 이 네 점을 모두 제자리에 두는 사영변환은 하나가 아닙니다. $c \ne 0$이면 $[x : y : z]$를 $[x : y : cz]$로 보내는 것이 모두 그렇습니다.
:::

## 확인 질문

:::check[$E_1$, $E_2$, $E_3$을 각각 제자리에 두는 사영변환은 어떤 행렬이 정합니까? 그 가운데 $E_0$도 제자리에 두는 것은 무엇입니까?]
첫 물음의 답은 대각성분이 모두 $0$이 아닌 대각행렬입니다. $ME_i = E_i$이면 $M$의 $i$번째 열이 $e_i$의 상수배이기 때문입니다. 대각성분이 $a$, $b$, $c$이면 $ME_0 = [a : b : c]$이고 이것이 $[1 : 1 : 1]$인 것은 정확히 $a = b = c$일 때입니다. 이때 사영변환은 항등함수입니다.
:::

:::check[어느 셋도 한 직선 위에 있지 않은 네 점은 저절로 서로 다릅니까?]
그렇습니다. 만일 $P_1 = P_2$이면 $P_1$, $P_2$, $P_3$은 많아야 서로 다른 두 점이고, 두 점을 지나는 직선은 늘 있으므로 세 점이 한 직선 위에 있게 됩니다. $P_1 = P_2 = P_3$이어도 그 점을 지나는 직선이 있습니다.
:::
