---
title: 열대 곡선의 종수
title_en: The Genus of a Plane Tropical Curve
aliases: [곡선의 종수, 열대 곡선의 종수, 매끄러운 열대 곡선, 차수와 곡선의 종수의 부등식, genus of a tropical curve, smooth tropical curve, degree-genus formula]
kind: theorem
field: algebraic-geometry
msc: ["14T15", "52B20"]
level: undergrad
summary: 평면 열대 곡선에서 유계인 변의 수에서 마디의 수를 빼고 1을 더한 수를 곡선의 종수라 한다. 픽의 정리로 곡선의 종수를 지수들의 볼록 껍질의 안쪽 격자점의 수에서 모자라는 만큼을 뺀 식으로 적는다. 차수가 d이면 곡선의 종수는 (d−1)(d−2)/2 이하이고, 모든 차수에 이 값을 갖는 매끄러운 곡선이 있다.
requires: [set, finite-set, number-of-elements-is-unique, sum-over-a-finite-set, standard-inner-product, determinant, convex-hull-of-a-set, polytopes-in-the-plane, lattice-points-on-a-segment, jordan-measurable-set, primitive-lattice-triangle, pick-theorem, graph, components-of-a-graph, edges-of-a-tree, tropical-polynomial-in-several-variables, dual-subdivision, tropical-plane-curve, tropical-curves-of-degree-d]
proof: full
sources:
  - ref: gathmann-tropical-algebraic-geometry
    loc: "2.2절 The degree-genus formula (p.10–11)"
    checked: original
    note: "곡선의 종수의 정의와 부등식 (d−1)(d−2)/2, 매끄러운 곡선의 정의와 그때의 등호가 출처의 것이다. 출처는 반직선이 3d 개라고 두고 마디에 붙은 변의 수를 세며, 다각형의 넓이가 꼭짓점의 수에서 2를 뺀 것의 절반 이상이라는 것을 쓴다. 여기서는 픽의 정리로 세어 등식 (2)를 얻고 무게가 1 보다 큰 반직선도 허락했다. 출처는 쌍대 분할의 평행사변형의 수를 곡선의 종수에서 더 빼는 약속도 있다고 덧붙인다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "2.4절의 Exercises 2 의 (2) (p.13), 3.2절 Definition 3.1 과 그 다음 문단 (p.14), Exercises 3 의 (1) (p.22), 4.2절 (p.26), Example 4.9 (p.27)"
    checked: original
    note: "출처는 매끄러운 곡선을 non-singular 라 부르고 같은 넓이 조건으로 정의하며, 마디의 수가 넓이의 두 배라는 것과 같은 말이라고 적는다. 첫 베티 수가 안쪽 격자점의 수와 같다는 (3)의 (ii)는 연습문제이다. 차수가 d 이면 마디가 많아야 d² 개라는 (4)의 (i)도 연습문제이다. 4.2절의 것은 평행사변형의 수까지 빼는 것이어서, 평행사변형이 있으면 여기의 곡선의 종수와 다르다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$F$는 변수가 둘인 [[tropical-polynomial-in-several-variables|열대 다항식]]이고 $A$는 그 지수 집합, $P = \operatorname{conv} A$이며 $\dim P = 2$이다. 마디, 변, 반직선, 무게 $w(\tau)$, 방향 $u_{x,\tau}$는 [[tropical-plane-curve|평면 열대 곡선의 마디와 변]], 차수는 [[tropical-curves-of-degree-d|차수가 d 인 열대 곡선]]의 것이고, 안쪽 격자점의 수 $I(\cdot)$는 [[pick-theorem|픽의 정리]], 넓이 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합의 부피]], $\det(u, v)$는 $u$, $v$를 열로 하는 행렬의 [[determinant|행렬식]]이다.

**곡선의 종수.** $F$의 마디의 수를 $v_F$, 유계인 변의 수를 $e_F$라 하고
$$
g_F = e_F - v_F + 1
$$
을 $F$의 **곡선의 종수**(genus)라 한다.

**매끄러운 곡선.** $F$의 모든 마디 $x$에서 $\operatorname{vol}(\operatorname{conv} A(x)) = \frac12$일 때 $F$의 곡선이 **매끄럽다**(smooth)고 한다.

$P$와 모든 $\operatorname{conv} A(x)$($x$는 마디)는 볼록 격자다각형이다. 다음이 성립한다.

1. (음수가 아니다) $g_F$는 $0$ 이상인 정수이다.
2. (격자점으로 세기)
   $$
   \begin{aligned}
   g_F = I(P) &- \sum_{x} I(\operatorname{conv} A(x)) \\
   &- \sum_{\tau} (w(\tau) - 1)
   \end{aligned}
   $$
   이다. 첫 합은 마디 $x$ 전체에, 둘째 합은 유계인 변 $\tau$ 전체에 걸친 것이다. 따라서 $g_F \le I(P)$이고, 등호는 정확히 모든 마디 $x$에서 $I(\operatorname{conv} A(x)) = 0$이고 모든 유계인 변의 무게가 $1$일 때 성립한다.
3. (매끄러운 곡선)
   - (i) $v_F \le 2\operatorname{vol}(P)$이고, 등호가 성립하는 것은 정확히 $F$의 곡선이 매끄러울 때이다.
   - (ii) $F$의 곡선이 매끄러우면 마디마다 정확히 세 변이 붙어 있고, 모든 변의 무게는 $1$이며, 한 마디 $x$에 붙은 서로 다른 두 변 $\tau$, $\tau'$에서 $|\det(u_{x,\tau}, u_{x,\tau'})| = 1$이다. 또 $g_F = I(P)$이다.
4. (차수가 $d$일 때) $F$의 차수가 $d$라 하자.
   - (i) $g_F \le \dfrac{(d - 1)(d - 2)}{2}$이고 $v_F \le d^2$이다.
   - (ii) $F$의 곡선이 매끄러우면 $v_F = d^2$, $e_F = \dfrac{3d(d - 1)}{2}$, $g_F = \dfrac{(d - 1)(d - 2)}{2}$이고 반직선은 $3d$개이다.
   - (iii) $A = d\Delta \cap \mathbb{Z}^2$이고 $(i, j) \in A$의 계수가 $i^2 + j^2 + (i + j)^2$이면 $F$의 곡선은 매끄럽다. 따라서 모든 자연수 $d$에 차수가 $d$인 매끄러운 열대 곡선이 있다.
:::

:::english
Let $F$ be a tropical polynomial in two variables with exponent set $A$, and let $P = \operatorname{conv} A$ with $\dim P = 2$. Vertices, edges, rays, weights $w(\tau)$, directions $u_{x,\tau}$, the degree, the number $I(\cdot)$ of interior lattice points, the area $\operatorname{vol}$ and the determinant $\det(u, v)$ of the matrix with columns $u$, $v$ are as in the earlier items.

**Genus of the curve.** Let $v_F$ be the number of vertices and $e_F$ the number of bounded edges of $F$. The number $g_F = e_F - v_F + 1$ is called the **genus** of the curve of $F$.

**Smooth curves.** The curve of $F$ is **smooth** if $\operatorname{vol}(\operatorname{conv} A(x)) = \frac12$ for every vertex $x$ of $F$.

The polygon $P$ and all $\operatorname{conv} A(x)$ with $x$ a vertex are convex lattice polygons. The following hold.

1. (Nonnegativity) $g_F$ is an integer and $g_F \ge 0$.
2. (Counting by lattice points) $g_F = I(P) - \sum_{x} I(\operatorname{conv} A(x)) - \sum_{\tau} (w(\tau) - 1)$, where the first sum is over all vertices $x$ and the second over all bounded edges $\tau$. Hence $g_F \le I(P)$, with equality if and only if $I(\operatorname{conv} A(x)) = 0$ for every vertex $x$ and every bounded edge has weight $1$.
3. (Smooth curves)
   - (i) $v_F \le 2\operatorname{vol}(P)$, with equality if and only if the curve of $F$ is smooth.
   - (ii) If the curve of $F$ is smooth, then exactly three edges are incident to each vertex, every edge has weight $1$, and $|\det(u_{x,\tau}, u_{x,\tau'})| = 1$ for any two distinct edges $\tau$, $\tau'$ incident to the same vertex $x$. Moreover $g_F = I(P)$.
4. (Degree $d$) Suppose that $F$ has degree $d$.
   - (i) $g_F \le \frac{(d - 1)(d - 2)}{2}$ and $v_F \le d^2$.
   - (ii) If the curve of $F$ is smooth, then $v_F = d^2$, $e_F = \frac{3d(d - 1)}{2}$, $g_F = \frac{(d - 1)(d - 2)}{2}$, and there are $3d$ rays.
   - (iii) If $A = d\Delta \cap \mathbb{Z}^2$ and the coefficient of $(i, j) \in A$ is $i^2 + j^2 + (i + j)^2$, then the curve of $F$ is smooth. Hence there is a smooth tropical curve of degree $d$ for every positive integer $d$.
:::

## 직관

도로망을 떠올려 봅시다. 교차로가 마디이고 교차로를 잇는 길이 유계인 변입니다. 모든 교차로를 오갈 수 있게 하는 데 꼭 필요한 길은 교차로의 수보다 하나 적습니다. 그보다 많은 길은 하나마다 빙 돌아올 수 있는 고리를 하나씩 더 만듭니다. 곡선의 종수는 이 남는 길의 수, 곧 서로 독립인 고리의 수입니다. 바깥으로 나가는 반직선은 돌아오지 않으므로 세지 않습니다. 두 길이 엇갈리는 점도 여기서는 교차로로 셉니다. 엇갈림을 교차로로 보지 않고 쌍대 분할의 평행사변형의 수만큼 더 빼서 곡선의 종수를 정하는 책도 있으니, 다른 글을 읽을 때는 정의를 먼저 확인하세요.

(2)는 고리의 수를 지수의 격자점으로 셉니다. $P$ 안쪽의 격자점 하나하나가 고리 하나를 만들 수 있는 자리입니다. 격자점이 쌍대 분할의 꼭짓점으로 쓰이면 그 둘레의 다각형들이 한 바퀴를 돌아 고리가 됩니다. 격자점이 다각형의 안쪽에 묻히거나 모서리의 중간에 묻히면 그 고리는 생기지 않습니다. 앞의 것은 첫 합이, 뒤의 것은 무게에서 $1$을 뺀 둘째 합이 셉니다.

매끄러운 곡선은 $P$를 더 나눌 수 없을 만큼 잘게 나눈 경우이고, 묻힌 격자점이 없습니다. 그래서 고리의 수가 가장 많습니다. 차수가 $1$이나 $2$이면 안쪽 격자점이 없으므로 고리가 없고, 차수가 $3$이면 안쪽 격자점이 $(1, 1)$ 하나여서 고리가 많아야 하나입니다.

## 증명

:::idea
$P$와 마디의 다각형마다 픽의 정리를 쓰고 넓이를 더한다. 둘레의 격자점의 수는 모서리의 격자 길이의 합이고, 유계인 변의 쌍대 선분은 두 다각형에서, 반직선의 쌍대 선분은 한 다각형에서 세어진다.
:::

:::hint
볼록 격자다각형 $Q$에서 $B(Q)$는 $Q$의 모서리의 격자 길이의 합입니다.
:::

:::hint
(4)의 (iii)에서는 $q(k, l) = k^2 + l^2 + (k + l)^2$이면 $q(k, l) - 2k - 2l = k^2 + l^2 + (k + l - 1)^2 - 1$입니다.
:::

:::proof
평면 열대 곡선의 마디와 변의 (n)을 "곡선의 (n)", 쌍대 분할의 (n)을 "분할의 (n)", 픽의 정리의 (n)을 "픽의 (n)"으로 쓴다. 마디 $x$에서 $Q_x = \operatorname{conv} A(x)$로 쓴다. $P$와 $Q_x$는 2차원이고 꼭짓점이 $A$의 원소이므로 볼록 격자다각형이다. 마디와 유계인 변은 유한 개이다.

**(1)의 증명.** 곡선의 (4)의 그래프는 꼭짓점이 $v_F$개이고 변이 $e_F$개인 연결 그래프이므로 [[edges-of-a-tree|나무의 변의 개수]]의 (4)에 의해 $e_F \ge v_F - 1$이다.

**둘레의 격자점.** $Q$가 볼록 격자다각형이면 $B(Q)$는 $Q$의 모서리의 격자 길이의 합이다. 모서리마다 드는 격자점의 수는 격자 길이에 $1$을 더한 것이다. 둘레는 모서리의 합집합이고, 서로 다른 두 모서리는 만나면 한 꼭짓점에서만 만나며, 꼭짓점은 격자점이고 정확히 두 모서리에 든다([[polytopes-in-the-plane|볼록다각형]]의 (1)). 따라서 모서리마다 격자점의 수를 더하면 꼭짓점은 두 번, 나머지는 한 번 세어지고, 꼭짓점의 수와 모서리의 수가 같으므로 $B(Q)$는 격자 길이의 합이다.

**(2)의 증명.** 곡선의 (3)과 (2)에 의해, $Q_x$의 모서리는 $x$에 붙은 변의 쌍대 선분이고 변마다 붙은 마디는 유계인 변이면 둘, 반직선이면 하나이다. 유계인 변의 무게의 합을 $W$, 반직선의 무게의 합을 $R$이라 하면
$$
\sum_x B(Q_x) = 2W + R
$$
이다. 차수가 d 인 열대 곡선의 (1)을 $P$의 모든 모서리에서 더하면 $R = B(P)$이다. 분할의 (5)와 곡선의 (1)에 의해 $\operatorname{vol}(P)$는 $\operatorname{vol}(Q_x)$의 합이고, 양쪽에 픽의 (1)을 쓰면
$$
\begin{aligned}
&I(P) + \frac{B(P)}{2} - 1 \\
&\quad = \sum_x I(Q_x) + W + \frac{B(P)}{2} - v_F
\end{aligned}
$$
이다. $W = e_F + \sum_\tau (w(\tau) - 1)$을 넣고 $\frac{B(P)}{2}$를 지우면 $I(P) = \sum_x I(Q_x) + \sum_\tau (w(\tau) - 1) + (e_F - v_F + 1)$이다. 빼는 항은 모두 $0$ 이상이므로 뒤의 말이 나온다.

**(3)의 증명.** (i) 픽의 (3)에 의해 $2\operatorname{vol}(Q_x) \ge 1$이다. 모두 더하면 $2\operatorname{vol}(P) \ge v_F$이고, 등호는 정확히 모든 $x$에서 $2\operatorname{vol}(Q_x) = 1$일 때 성립한다.

(ii) $\operatorname{vol}(Q_x) = \frac12$이면 픽의 (3)에 의해 $1 \ge B(Q_x) - 2 \ge |\operatorname{ext} Q_x| - 2 \ge 1$이므로 $Q_x$는 삼각형이고 $B(Q_x) = 3$이며, 픽의 (1)에 의해 $I(Q_x) = 0$이다. 모서리 셋의 격자 길이의 합이 $3$이므로 모두 $1$이다. 모든 변은 어떤 마디에 붙어 있으므로 모든 변의 무게가 $1$이고, (2)에 의해 $g_F = I(P)$이다. $x$에 붙은 변의 방향은 $Q_x$의 모서리에 수직인 원시 벡터이다. 격자 길이가 $1$인 모서리의 두 끝점의 차 $(m_1, m_2)$는 원시 벡터이므로 그 방향은 $\pm(-m_2, m_1)$이다. 두 벡터를 이렇게 바꾸어도 행렬식의 크기는 그대로이다. $Q_x$의 두 모서리는 한 꼭짓점을 함께 가지므로, 그 꼭짓점에서 나가는 두 모서리의 벡터의 행렬식의 크기는 [[primitive-lattice-triangle|빈 격자삼각형]]의 (2)에 의해 $2\operatorname{vol}(Q_x) = 1$이다.

**(4)의 증명.** $P = d\Delta$는 꼭짓점이 $(0, 0)$, $(d, 0)$, $(0, d)$인 격자삼각형이므로 $\operatorname{vol}(P) = \frac{d^2}{2}$이고, 모서리의 격자 길이가 모두 $d$이므로 $B(P) = 3d$이다. 픽의 (1)에 의해
$$
\begin{aligned}
I(P) &= \frac{d^2}{2} - \frac{3d}{2} + 1 \\
&= \frac{(d - 1)(d - 2)}{2}
\end{aligned}
$$
이다. (i)은 (2)와 (3)의 (i)에서 나온다. (ii) 매끄러우면 (3)에 의해 $v_F = d^2$, $g_F = I(P)$이고
$$
\begin{aligned}
e_F &= g_F + v_F - 1 \\
&= \frac{3d^2 - 3d}{2}
\end{aligned}
$$
이다. 무게가 모두 $1$이므로 차수가 d 인 열대 곡선의 (2)에 의해 반직선은 $3d$개이다.

(iii) 정수 $k$, $l$에 대하여 $q(k, l) = k^2 + l^2 + (k + l)^2$이라 하자. $(i, j)$와 $(k, l)$에서
$$
\begin{aligned}
&q(i + k, j + l) - q(i, j) - q(k, l) \\
&\quad = (4i + 2j)k + (2i + 4j)l
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
&q(k, l) - 2k - 2l \\
&\quad = k^2 + l^2 + (k + l - 1)^2 - 1
\end{aligned}
$$
이다. 오른쪽의 세 제곱의 합은 정수이고, $k = l = 0$이면 $1$이다. $(k, l) \ne (0, 0)$이면 $k^2 + l^2 \ge 1$이므로 세 제곱의 합은 $1$ 이상이고, $1$인 것은 정확히 $k^2 + l^2 = 1$이고 $k + l = 1$일 때, 곧 $(k, l)$이 $(1, 0)$이나 $(0, 1)$일 때이다. 따라서 이 값은 $0$ 이상이고, $0$인 것은 정확히 $(k, l) \in \{(0, 0), (1, 0), (0, 1)\}$일 때이다. 이것을 (가)라 부른다.

$i, j \ge 0$이고 $i + j \le d - 1$이라 하고 $x = -(4i + 2j + 2,\ 2i + 4j + 2)$로 두자. $a = (i + k, j + l) \in A$의 항의 값에서 $(i, j)$의 항의 값을 빼면 앞의 두 식에 의해 $q(k, l) - 2k - 2l$이다. (가)에 의해 $A(x) = \{(i, j), (i + 1, j), (i, j + 1)\}$이고 세 점은 모두 $A$에 든다. $i, j \ge 1$이고 $i + j \le d$라 하고 $x = -(4i + 2j - 2,\ 2i + 4j - 2)$로 두면, $a = (i - k, j - l) \in A$의 항의 값에서 $(i, j)$의 항의 값을 뺀 것이 역시 $q(k, l) - 2k - 2l$이므로 $A(x) = \{(i, j), (i - 1, j), (i, j - 1)\}$이다.

이렇게 얻은 $x$는 모두 마디이고 그 다각형은 넓이가 $\frac12$인 서로 다른 삼각형이다. 앞의 것은 $(i, j)$의 수만큼, 곧 $\frac{d(d + 1)}{2}$개이고 뒤의 것은 $\frac{d(d - 1)}{2}$개이므로 모두 $d^2$개이다. (3)의 (i)에 의해 $v_F \le 2\operatorname{vol}(P) = d^2$이므로 $v_F = d^2$이고 $F$의 곡선은 매끄럽다. $A$는 $d\Delta$에 포함되고 그 세 꼭짓점을 품으므로 $F$의 차수는 $d$이다.
:::

## 예시와 반례

:::example[차수가 3 인 매끄러운 곡선의 육각형]
$d = 3$이고 계수가 $i^2 + j^2 + (i + j)^2$이면 마디는 아홉 개입니다. 증명의 식에 넣으면 $(1, 1)$을 지수로 갖는 마디 여섯 개가 차례로
$$
\begin{gathered}
(-4, -4),\ (-6, -4),\ (-8, -6), \\
(-8, -8),\ (-6, -8),\ (-4, -6)
\end{gathered}
$$
이고, 이 여섯이 육각형 고리를 이룹니다. 나머지 세 마디 $(-2, -2)$, $(-10, -6)$, $(-6, -10)$은 각각 $(-4, -4)$, $(-8, -6)$, $(-6, -8)$에 유계인 변 하나로 매달려 있습니다. $e_F = 9$, $v_F = 9$이므로 곡선의 종수는 $1$입니다.
:::

:::example[격자점이 묻혀서 고리가 없는 두 곡선]
$F(x) = \min\{1,\ 1 + 3x_1,\ x_2,\ 2x_1 + x_2,\ 2 + 3x_2\}$는 차수가 $3$이고 마디가 둘, 유계인 변이 하나이므로 곡선의 종수가 $0$입니다. $I(P) = 1$이고 두 다각형의 안쪽에는 격자점이 없지만 유계인 변의 무게가 $2$여서 (2)의 식은 $1 - 0 - 1 = 0$입니다. 격자점 $(1, 1)$이 모서리의 중간에 묻혔습니다.

$\min\{0,\ 3x_1,\ 3x_2\}$는 차수가 $3$이고 마디가 하나이며, $(1, 1)$이 다각형의 안쪽에 묻혀 $1 - 1 - 0 = 0$입니다.
:::

:::counterexample[곡선의 종수가 가장 크지만 매끄럽지 않은 곡선]
차수가 $2$이면 곡선의 종수는 언제나 $0$이고 이것이 (4)의 (i)의 가장 큰 값입니다. $\min\{0,\ 2x_1,\ 2x_2\}$의 마디는 하나이고 그 다각형의 넓이는 $2$이므로 매끄럽지 않습니다. 곡선의 종수가 $\frac{(d-1)(d-2)}{2}$라는 것만으로는 매끄럽다고 할 수 없습니다.
:::

## 확인 질문

:::check[차수가 4 인 매끄러운 열대 곡선의 마디, 유계인 변, 반직선은 몇 개인가?]
마디는 $16$개, 유계인 변은 $\frac{3 \cdot 4 \cdot 3}{2} = 18$개, 반직선은 $12$개입니다. 곡선의 종수는 $18 - 16 + 1 = 3$이고, $4\Delta$의 안쪽 격자점 $(1, 1)$, $(2, 1)$, $(1, 2)$의 수와 같습니다.
:::

:::check[곡선의 종수가 0 이면 마디와 유계인 변이 이루는 그래프는 어떤 그래프인가?]
나무입니다. 연결 그래프이고 변의 수가 꼭짓점의 수보다 하나 적기 때문입니다. 차수가 $1$이나 $2$인 열대 곡선은 모두 그렇습니다.
:::
