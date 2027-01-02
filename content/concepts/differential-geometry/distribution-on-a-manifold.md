---
title: 접분포와 적분다양체
title_en: "Distributions and Integral Manifolds"
aliases: ["접분포", "대합적 접분포", "평평한 차트", "적분다양체", "distribution", "involutive distribution", "integral manifold", "flat chart", "plaque"]
kind: definition
field: differential-geometry
msc: ["58A30", "53C12"]
level: grad
summary: "점마다 접공간의 k차원 부분공간을 매끄럽게 준 것을 접분포로 정의한다. 대합적이라는 것, 적분다양체, 접분포가 좌표축의 방향이 되는 평평한 차트를 정하고, 적분다양체가 점마다 있으면 대합적이어야 한다는 것을 증명한다."
requires: [vector-field-as-derivation, submanifold-of-an-abstract-manifold, constant-rank-theorem, differential-and-curves, tangent-space-as-derivations, tangent-bundle-of-an-abstract-manifold, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, independent-list-extension, quotient-by-a-free-action, rational-and-irrational-numbers]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Foliations and Distributions · Frobenius Theorem, appendices.tex:33–88"
    checked: original
    note: "출처는 점마다 차원이 달라도 되는 것을 접분포라 하고(33–36행) 뒤에서 차원이 일정한 것만 다룬다(38–40행). 이 항목은 처음부터 차원이 일정한 것만 접분포라 한다. 대합적이라는 정의는 54–56행, 적분다양체와 평평한 차트는 42–45행이다. 적분다양체가 있으면 대합적이라는 것은 62–68행의 명제이다. 예시 'z = x² + y² + c 꼴의 곡면'과 반례 '대합적이 아닌 평면장'의 접분포는 77–88행의 연습문제에 있는 것과 같다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "Definition A.14–A.16, p. 114–115"
    checked: original
    note: "접분포와 대합적이라는 정의는 Definition A.14이다. 평평한 차트의 판은 Definition A.16에서 엽층의 잎에 대하여 정한다."
  - ref: chua-differential-geometry
    loc: "Submanifolds, dg.tex:746–748"
    checked: original
    note: "원환면에서 기울기가 무리수인 직선이 잠긴 부분다양체이지만 부분다양체가 아니라는 예이다. 예시 '원환면의 기울어진 직선'과 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
벡터장과 리 괄호 $[X, Y]$는 [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 것이고, 부분다양체와 잠긴 부분다양체는 [[submanifold-of-an-abstract-manifold|부분다양체와 잠긴 부분다양체]]의 것이다. $M$은 $m$차원 다양체이고 $0 \le k \le m$이다.

**접분포.** $p \in M$마다 $T_pM$의 $k$차원 부분공간 $D_p$를 주는 함수 $D$가 다음을 만족할 때 $D$를 $M$ 위의 $k$차원 **접분포**(distribution)라 한다. 모든 $p \in M$에 대하여 $p$의 열린 근방 $O$와 $X_1, \dots, X_k \in \mathfrak{X}(O)$가 있어, 모든 $q \in O$에서 $(X_1)_q, \dots, (X_k)_q$가 $D_q$의 기저이다. 이때 $X_1, \dots, X_k$를 $O$ 위의 $D$의 **국소 틀**(local frame)이라 한다. $O \subseteq M$이 열린집합이고 $X \in \mathfrak{X}(O)$가 모든 $q \in O$에서 $X_q \in D_q$를 만족하면 $X$가 $D$에 **접한다**고 한다.

**대합적.** 모든 열린집합 $O \subseteq M$과 $D$에 접하는 모든 $X, Y \in \mathfrak{X}(O)$에서 $[X, Y]$도 $D$에 접할 때 $D$가 **대합적**(involutive)이라 한다.

**적분다양체.** $M$의 잠긴 부분다양체 $L$이 모든 $p \in L$에서 $T_pL = D_p$를 만족하면 $L$을 $D$의 **적분다양체**(integral manifold)라 한다. 포함사상의 미분으로 $T_pL$을 $T_pM$의 부분공간으로 본다. $L$이 연결일 것은 요구하지 않는다.

**평평한 차트와 판.** $M$의 차트 $(U, z)$가 다음을 만족할 때 $D$의 **평평한 차트**(flat chart)라 한다. $z(U)$는 유계인 열린구간 $m$개의 곱이고, 모든 $q \in U$에서 $\frac{\partial}{\partial z_1}\big|_q, \dots, \frac{\partial}{\partial z_k}\big|_q$는 $D_q$의 기저이다. $m = 0$이면 $z(U) = \mathbb{R}^0$으로 한다. $z$의 앞의 $k$개 성분과 뒤의 $m - k$개 성분을 모은 사상을 $z' : U \to \mathbb{R}^k$, $z'' : U \to \mathbb{R}^{m-k}$로 쓰고, $c \in z''(U)$에 대하여
$$
P_c = \{q \in U : z''(q) = c\}
$$
를 평평한 차트 $(U, z)$의 **판**(plaque)이라 한다. 피복 사상의 판과는 다른 것이다.

다음이 성립한다. $D$는 $M$ 위의 $k$차원 접분포이다.

1. (국소 틀로 판정하기) 모든 $p \in M$에 대하여 $p$의 어떤 열린 근방에 국소 틀 $X_1, \dots, X_k$가 있어 모든 $i < j$에서 $[X_i, X_j]$가 $D$에 접하면, $D$는 대합적이다.
2. (판) $(U, z)$가 $D$의 평평한 차트이면 그 판은 모두 $M$의 $k$차원 부분다양체이고 $D$의 연결인 적분다양체이다. $z'$을 판 $P_c$로 제한한 것은 $P_c$에서 $z'(U)$로 가는 미분동형이다. $U$는 판들의 서로소인 합집합이다.
3. (필요조건) $M$의 모든 점이 $D$의 어떤 적분다양체에 들면 $D$는 대합적이다. 특히 $M$의 모든 점이 $D$의 어떤 평평한 차트의 정의역에 들면 그러하다.
4. (저절로 대합적인 차원) $k = 0$이거나 $k = 1$이거나 $k = m$이면 $D$는 대합적이다.
5. (계수가 일정한 사상의 핵) $F : M \to N$이 매끄럽고 [[constant-rank-theorem|계수]]가 모든 점에서 $r$이면, $p \in M$에서의 값이 $\ker d_pF$인 것은 $m - r$차원의 대합적 접분포이다. $c \in F(M)$이면 $F^{-1}(\{c\})$는 그 적분다양체이고 $M$에서 닫힌 부분다양체이다.
:::

:::english
Let $M$ be a smooth $m$-manifold and $0 \le k \le m$.

A $k$-dimensional **distribution** $D$ on $M$ assigns to each $p \in M$ a $k$-dimensional subspace $D_p \subseteq T_pM$ that near every point is spanned by $k$ smooth vector fields, a **local frame**. It is **involutive** if the bracket of two fields tangent to $D$ on an open set is again tangent to $D$. An **integral manifold** of $D$ is an immersed submanifold $L$ with $T_pL = D_p$ for all $p \in L$; it need not be connected. A chart $(U, z)$ whose image is a bounded open box is **flat** for $D$ if the first $k$ coordinate vectors span $D$ on $U$; the sets where the last $m - k$ coordinates are constant are its **plaques**.

1. (Testing on a frame) If near every point some local frame has all its brackets tangent to $D$, then $D$ is involutive.
2. (Plaques) The plaques of a flat chart are $k$-dimensional submanifolds and connected integral manifolds of $D$; the first $k$ coordinates map each of them diffeomorphically onto a box, and $U$ is their disjoint union.
3. (A necessary condition) If every point lies in an integral manifold of $D$, then $D$ is involutive. In particular this holds if every point lies in a flat chart.
4. (Free cases) For $k = 0$, $k = 1$ and $k = m$ every distribution is involutive.
5. (Kernels) If $F : M \to N$ has constant rank $r$, the spaces $\ker d_pF$ form an involutive distribution of dimension $m - r$, and every nonempty fibre of $F$ is a closed submanifold and an integral manifold of it.
:::

## 직관

벡터장은 점마다 화살표 하나를 주고, 그 화살표를 따라가면 곡선이 나옵니다. 접분포는 점마다 화살표 대신 평면 조각을 줍니다. 적분다양체는 모든 점에서 주어진 평면에 접하는 곡면입니다. 작은 종잇조각이 공간에 빽빽이 놓여 있을 때 그것들을 이어 붙여 매끈한 곡면을 만드는 일과 같습니다.

곡선에서는 이 일이 국소적으로 늘 되지만 평면에서는 그렇지 않습니다. 곡면 위의 두 벡터장의 괄호는 다시 그 곡면에 접하므로, 주어진 평면들에 접하는 두 벡터장의 괄호가 평면 밖으로 나가면 그 점을 지나는 적분다양체는 있을 수 없습니다. 대합적이라는 것은 이 장애물이 어디에도 없다는 말입니다. 평평한 차트는 종잇조각이 모두 수평으로 놓여 보이는 좌표이고, 그 좌표에서 적분다양체는 높이가 일정한 판입니다.

## 증명

:::idea
국소 틀로 쓴 두 벡터장의 괄호를 $[fX, gY]$의 공식으로 전개한다. 적분다양체에 접하는 두 벡터장의 괄호는 적분다양체에 접한다.
:::

:::hint
$D$에 접하는 벡터장을 국소 틀로 쓸 때 계수가 매끄러운 까닭은 무엇인가? 국소 틀에 좌표 벡터장을 더해 접공간의 기저를 만들어 보라.
:::

:::proof
**(1).** 먼저 계수가 매끄럽다는 것을 보인다. $X_1, \dots, X_k$가 $p$의 열린 근방 $O$ 위의 국소 틀이고 $X \in \mathfrak{X}(O)$가 $D$에 접하면, 함수 $f_1, \dots, f_k : O \to \mathbb{R}$가 하나씩 있어 $X = \sum_i f_iX_i$이다. $p$ 둘레의 차트 $(V, x)$, $V \subseteq O$를 잡고 $(X_1)_p, \dots, (X_k)_p$에 좌표 접벡터 $m - k$개를 더해 $T_pM$의 기저를 만든다([[independent-list-extension|일차독립인 열에 벡터 덧붙이기]]의 (1)을 되풀이해 쓴다). 같은 번호의 좌표 벡터장을 $X_{k+1}, \dots, X_m$이라 하자. $X_1, \dots, X_m$의 성분을 열로 하는 행렬 $B$의 성분은 매끄럽고 $\det B(p) \ne 0$이므로, $p$의 어떤 근방에서 $B$는 가역이고 $B^{-1}$의 성분은 매끄럽다. $X$의 성분의 열에 $B^{-1}$을 곱한 것이 $(f_1, \dots, f_k, 0, \dots, 0)$이므로 $f_i$는 그 근방에서 매끄럽다.

이제 $X, Y \in \mathfrak{X}(O')$이 $D$에 접하고 $p \in O'$이라 하자. 가정의 국소 틀을 $p$의 작은 열린 근방에서 쓰면 $X = \sum_i f_iX_i$, $Y = \sum_j g_jX_j$이고 $f_i$, $g_j$는 매끄럽다. 도함수로 본 벡터장과 리 괄호의 (3)의 (i)에 의해
$$
\begin{aligned}
[X, Y] = \sum_{i,j} \bigl( &f_ig_j[X_i, X_j] \\
&+ f_i(X_ig_j)X_j \\
&- g_j(X_jf_i)X_i \bigr)
\end{aligned}
$$
이다. $[X_i, X_i] = 0$이고 $[X_j, X_i] = -[X_i, X_j]$이므로 오른쪽은 모두 $D$에 접한다. 괄호는 국소적이므로(같은 항목의 (3)의 (ii)) $[X, Y]_p \in D_p$이다.

**(2).** $z(U) = I_1 \times \cdots \times I_m$이라 하자. 차트 $(U, z)$에서 뒤의 좌표를 $c$만큼 옮긴 것은 $P_c$의 조각 차트이므로 $P_c$는 $k$차원 부분다양체이고, 부분다양체와 잠긴 부분다양체의 (1)에 의해 $z'|_{P_c} : P_c \to I_1 \times \cdots \times I_k$는 $P_c$ 전체를 정의역으로 하는 차트이다. 그래서 이것은 미분동형이고 $P_c$는 연결이다. $q \in P_c$에서 $T_qP_c$는 $\frac{\partial}{\partial z_1}\big|_q, \dots, \frac{\partial}{\partial z_k}\big|_q$가 생성하는 $D_q$이다. $U$의 점 $q$는 $c = z''(q)$인 판 $P_c$ 하나에만 든다.

**(3).** $X, Y \in \mathfrak{X}(O)$가 $D$에 접하고 $p \in O$라 하자. $p$를 품는 적분다양체를 $L$이라 하면, 포함사상 $L \to M$은 연속이므로 $L \cap O$는 $L$의 열린집합이고 $O$의 잠긴 부분다양체이다. 모든 $q \in L \cap O$에서 $X_q, Y_q \in T_qL$이므로 도함수로 본 벡터장과 리 괄호의 (4)의 (iii)에 의해 $[X, Y]_p \in T_pL = D_p$이다. 평평한 차트의 점은 (2)에 의해 판인 적분다양체에 든다.

**(4).** $k = 0$이면 $D$에 접하는 벡터장은 $0$뿐이고 $[0, 0] = 0$이다. $k = 1$이면 $i < j$인 번호가 없으므로 (1)에서 따질 것이 없다. $k = m$이면 모든 벡터장이 $D$에 접한다.

**(5).** $p \in M$이라 하자. 계수 정리의 (1)의 차트 $(W, x)$, $(V, y)$를 잡고 $W$를 줄여 $x(W)$가 유계인 열린구간의 곱이라 해도 된다. $y \circ F \circ x^{-1}$은 $u$를 $(u_1, \dots, u_r, 0, \dots, 0)$으로 보내므로 $q \in W$에서 $\ker d_qF$의 기저는 $\frac{\partial}{\partial x_{r+1}}\big|_q, \dots, \frac{\partial}{\partial x_m}\big|_q$이다. 이 벡터장들이 국소 틀이고, 뒤의 $m - r$개의 좌표를 앞으로 옮긴 차트는 평평한 차트이다. 그래서 (3)에 의해 대합적이다. 마지막 문장은 부분다양체와 잠긴 부분다양체의 (4)이다.
:::

## 예시와 반례

:::example[z = x² + y² + c 꼴의 곡면]
$\mathbb{R}^3$의 좌표를 $x, y, z$라 하고
$$
\begin{aligned}
X_1 &= \frac{\partial}{\partial x} + 2x\frac{\partial}{\partial z}, \\
X_2 &= \frac{\partial}{\partial y} + 2y\frac{\partial}{\partial z}
\end{aligned}
$$
가 생성하는 $2$차원 접분포를 $D$라 합시다. $[X_1, X_2] = 0$이므로 (1)에 의해 대합적입니다. $g(x, y, z) = z - x^2 - y^2$의 미분은 $X_1$, $X_2$에서 $0$이므로 $D$는 잠수 $g$의 핵이고, (5)에 의해 포물면 $z = x^2 + y^2 + c$가 적분다양체입니다.
:::

:::example[원환면의 기울어진 직선]
$\mathbb{T} = \mathbb{Z}^2 \backslash \mathbb{R}^2$([[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 (5))에서 실수 $\alpha$에 대한 벡터장 $\frac{\partial}{\partial u_1} + \alpha\frac{\partial}{\partial u_2}$는 평행이동으로 바뀌지 않으므로 $\mathbb{T}$의 벡터장이 되고, $1$차원 접분포를 생성합니다. $t$를 $(t, \alpha t)$의 상으로 보내는 잠김의 상이, 알맞은 위상과 구조를 주면 적분다양체입니다. $\alpha$가 [[rational-and-irrational-numbers|무리수]]이면 이 적분다양체는 잠긴 부분다양체이지만 부분다양체가 아닙니다. 적분다양체를 잠긴 부분다양체로 정의한 까닭이 여기에 있습니다.
:::

:::counterexample[대합적이 아닌 평면장]
$\mathbb{R}^3$에서 $X_1 = \frac{\partial}{\partial x} + y\frac{\partial}{\partial z}$와 $X_2 = \frac{\partial}{\partial y}$가 생성하는 접분포를 $D$라 합시다.
$$
[X_1, X_2] = -\frac{\partial}{\partial z}
$$
이고 이것은 어느 점에서도 $X_1$, $X_2$의 일차결합이 아닙니다. 그래서 (3)의 증명에 의해 $\mathbb{R}^3$의 어떤 점도 $D$의 적분다양체에 들지 않습니다. 그래도 $D$에 접하는 곡선은 많습니다. 예컨대 $(t, 0, 0)$은 모든 시각에 $X_1$의 방향으로 갑니다.
:::

:::counterexample[괄호가 한 평면 위에서만 접분포에 드는 경우]
$\mathbb{R}^3$에서 $X_1 = \frac{\partial}{\partial x}$와 $X_2 = \frac{\partial}{\partial y} + x^2\frac{\partial}{\partial z}$를 쓰면 $[X_1, X_2] = 2x\frac{\partial}{\partial z}$입니다. 평면 $x = 0$의 점에서는 괄호의 값이 $0$이지만 $D$는 대합적이 아닙니다. 원점을 지나는 적분다양체 $L$도 없습니다. 있으면 $T_0L$이 $\frac{\partial}{\partial x}$를 품으므로 $L$에는 $x \ne 0$인 점이 있는데, 그 점에서는 괄호가 $D$에 들지 않습니다.
:::

## 확인 질문

:::check[$X$가 대합적인 $D$에 접하고 $Y$는 아무 벡터장이면 $[X, Y]$가 $D$에 접하는가?]
접하지 않을 수 있습니다. $\mathbb{R}^2$에서 $D$가 $\frac{\partial}{\partial x}$로 생성되고 $Y = x\frac{\partial}{\partial y}$이면 $\bigl[\frac{\partial}{\partial x}, Y\bigr] = \frac{\partial}{\partial y}$입니다. 대합적이라는 것은 둘 다 $D$에 접하는 경우에 대한 말입니다.
:::

:::check[$D$의 국소 틀 $X_1$, $X_2$에서 $[X_1, X_2] \ne 0$이면 $D$는 대합적이 아닌가?]
그렇지 않습니다. 괄호가 $0$일 필요는 없고 $D$에 접하기만 하면 됩니다. $\mathbb{R}^2$에서 $k = 2$이면 $\frac{\partial}{\partial x}$와 $(1 + x^2)\frac{\partial}{\partial y}$의 괄호는 $2x\frac{\partial}{\partial y}$이지만, 접분포는 모든 접벡터로 된 것이므로 대합적입니다.
:::
