---
title: 균형 조건
title_en: The Balancing Condition
aliases: [균형 조건, 열대 곡선의 균형 조건, 영장력 조건, balancing condition, zero-tension condition, equilibrium condition]
kind: theorem
field: algebraic-geometry
msc: ["14T15"]
level: undergrad
summary: 평면 열대 곡선의 마디마다, 붙어 있는 변의 방향을 무게만큼 늘여 더하면 0이 된다. 마디의 쌍대 다각형의 모서리들을 한 바퀴 이어 붙이면 제자리로 돌아온다는 사실을 90도 돌려 놓은 것이다. 볼록다각형의 안쪽 법선을 모서리의 길이만큼 늘여 더하면 0이라는 것을 먼저 증명한다.
requires: [set, function, mathematical-induction, standard-inner-product, norm-in-inner-product-space, determinant, linear-independence, convex-hull-of-a-set, face-of-a-polytope, polytopes-in-the-plane, lattice-points-on-a-segment, sum-over-a-finite-set, tropical-polynomial-in-several-variables, dual-subdivision, tropical-plane-curve]
proof: full
sources:
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "3절, 식 (10)과 그 다음 문단 (p.12)"
    checked: original
    note: "(2)는 식 (10)이다. 출처는 다각형의 모서리들이 무게를 곱한 방향을 90도 돌린 것이고 볼록다각형의 모서리의 합이 0 이라는 말로 설명한다. (1)은 그 설명을 증명으로 적은 것이다. 출처의 Theorem 3.6 은 이 조건이 열대 곡선을 특징짓는다는 역도 말하지만, 여기서는 다루지 않는다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "2.3절, Proposition 2.8 (p.8–9), Theorem 2.9 (p.9)"
    checked: original
    note: "같은 등식이다. 출처는 최댓값을 쓴다. Theorem 2.9 는 균형 조건을 만족하는 그래프가 열대 곡선이라는 역이다."
  - ref: gathmann-tropical-algebraic-geometry
    loc: "1.4절, Figure 4 (p.5–6)"
    checked: original
    note: "출처는 최댓값을 쓴다. 꼭짓점을 시계 방향으로 늘어놓고 바깥 법선의 합이 0 임을 적는다. 여기서는 꼭짓점의 차례를 쓰지 않고 삼각형을 떼어 내는 귀납법으로 보였다. Figure 4 의 마디는 변이 넷이고 하나의 무게가 2 여서, 예시 '무게를 곱해야 맞는 합'과 '네 갈래 마디'와 같은 생각이다."
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "3절 (p.6–7)"
    checked: original
    note: "출처는 이것을 zero tension condition 이라 부르고, 변마다 첫 격자 벡터를 더한다고 적어 무게를 말하지 않는다. 무게가 모두 1 일 때 여기의 것과 같다."
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "4 절, Definition 4.5 와 그 다음 문단, Example 4.6 (p.10)"
    checked: original
    note: "출처는 무게가 있는 다면체 복합체에 대해 같은 조건을 정의하고, 무게가 3, 3, 1, 1 인 네 반직선에서 확인한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
열대 다항식 $F$, $P$의 차원이 $2$라는 가정, 마디, 변, 무게 $w(\tau)$, 방향 $u_{x,\tau}$, 원시 벡터는 [[tropical-plane-curve|평면 열대 곡선의 마디와 변]]의 것이다. 볼록다각형과 그 모서리는 [[polytopes-in-the-plane|볼록다각형]], $\operatorname{Fc}$는 [[face-of-a-polytope|다포체의 면]], $\det(u, v)$는 $u$, $v$를 열로 하는 행렬의 [[determinant|행렬식]]이다. $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]]과 그 노름을 준다.

**안쪽 법선.** $Q \subseteq \mathbb{R}^2$가 볼록다각형이고 $S = \operatorname{conv}\{p, q\}$가 그 모서리($p \ne q$)일 때, $\operatorname{Fc}_Q(-n) = S$이고 $\lVert n \rVert = \lVert q - p \rVert$인 $n \in \mathbb{R}^2$가 정확히 하나 있다. 이것을 $Q$의 모서리 $S$에서의 **안쪽 법선**(inner normal)이라 하고 $n_{Q,S}$로 쓴다. 곧 $n_{Q,S}$는 $S$에 수직이고 $S$와 길이가 같으며 $Q$ 쪽을 향한다.

다음이 성립한다.

1. (다각형의 안쪽 법선의 합) $Q \subseteq \mathbb{R}^2$가 볼록다각형이면, $Q$의 모서리 $S$ 전체에 걸친 $n_{Q,S}$의 합은 $0$이다.
2. (균형 조건) $x$가 $F$의 마디이면, $x$에 붙은 변 $\tau$ 전체에 걸쳐
   $$
   \sum_{\tau \ni x} w(\tau)\, u_{x,\tau} = 0
   $$
   이다.
3. (마디의 모양) $x$가 $F$의 마디라 하자.
   - (i) $v \in \mathbb{R}^2$이고 $v \ne 0$이면 $\langle v, u_{x,\tau} \rangle > 0$인, $x$에 붙은 변 $\tau$가 있다. 곧 $x$를 지나는 직선을 어떻게 긋더라도 그 양쪽 모두에 $x$에서 나가는 변이 있다.
   - (ii) $x$에 붙은 변이 정확히 셋이고 그것이 $\tau_1$, $\tau_2$, $\tau_3$이라 하자. $w_i = w(\tau_i)$, $u_i = u_{x,\tau_i}$로 쓰면
     $$
     \begin{aligned}
     &w_1 w_2 |\det(u_1, u_2)| \\
     &\quad = w_2 w_3 |\det(u_2, u_3)| \\
     &\quad = w_1 w_3 |\det(u_1, u_3)|
     \end{aligned}
     $$
     이고 이 수는 자연수이다.
:::

:::english
The tropical polynomial $F$ (with $\dim P = 2$), its vertices and edges, the weights $w(\tau)$, the directions $u_{x,\tau}$, primitive vectors, convex polygons and their edges, $\operatorname{Fc}$ and determinants are as in the earlier items; $\det(u, v)$ is the determinant of the matrix with columns $u$ and $v$. The plane $\mathbb{R}^2$ has the standard inner product and its norm.

**Inner normals.** Let $Q \subseteq \mathbb{R}^2$ be a convex polygon and $S = \operatorname{conv}\{p, q\}$ one of its edges, $p \ne q$. There is exactly one $n \in \mathbb{R}^2$ with $\operatorname{Fc}_Q(-n) = S$ and $\lVert n \rVert = \lVert q - p \rVert$. It is called the **inner normal** of $Q$ at $S$ and is written $n_{Q,S}$. Thus $n_{Q,S}$ is perpendicular to $S$, has the same length as $S$, and points towards $Q$.

The following hold.

1. (Sum of the inner normals of a polygon) If $Q \subseteq \mathbb{R}^2$ is a convex polygon, the sum of $n_{Q,S}$ over all edges $S$ of $Q$ is $0$.
2. (The balancing condition) If $x$ is a vertex of $F$, then $\sum_{\tau \ni x} w(\tau)\, u_{x,\tau} = 0$, the sum being over all edges $\tau$ incident to $x$.
3. (The shape at a vertex) Let $x$ be a vertex of $F$.
   - (i) If $v \in \mathbb{R}^2$ and $v \ne 0$, there is an edge $\tau$ incident to $x$ with $\langle v, u_{x,\tau} \rangle > 0$. Thus for every line through $x$ there are edges leaving $x$ on both sides of it.
   - (ii) Suppose that exactly three edges $\tau_1$, $\tau_2$, $\tau_3$ are incident to $x$. With $w_i = w(\tau_i)$ and $u_i = u_{x,\tau_i}$ we have $w_1 w_2 |\det(u_1, u_2)| = w_2 w_3 |\det(u_2, u_3)| = w_1 w_3 |\det(u_1, u_3)|$, and this number is a positive integer.
:::

## 직관

한 점에 줄을 여러 개 묶고 사방에서 당긴다고 합시다. 점이 움직이지 않으려면 당기는 힘의 합이 $0$이어야 합니다. 균형 조건은 열대 곡선의 마디가 바로 그런 점이라고 말합니다. 변의 방향이 줄의 방향이고 무게가 당기는 세기입니다.

까닭은 쌍대 다각형에 있습니다. 다각형의 둘레를 따라 한 바퀴 걸으면 제자리로 돌아옵니다. 걸음을 벡터로 적어 더하면 $0$입니다. 모든 걸음을 $90$도 돌려도 합은 $0$이고, 돌린 걸음은 모서리에 수직인 벡터, 곧 변의 방향이 됩니다. 걸음의 길이가 격자 길이만큼 늘어난 원시 벡터이므로 무게가 저절로 나타납니다.

이 조건은 그림을 그릴 때 검산으로 쓰기 좋습니다. 변을 하나 빠뜨리거나 무게를 잘못 적으면 합이 $0$이 되지 않습니다. 두 변의 방향과 무게를 알면 세 갈래 마디의 나머지 변도 정해집니다.

## 증명

:::idea
삼각형에서는 세 변의 벡터의 합이 $0$이라는 것을 $90$도 돌린다. 꼭짓점이 더 많으면 대각선으로 삼각형을 떼어 낸다. 대각선은 두 조각에서 서로 반대인 안쪽 법선을 주므로 지워진다.
:::

:::hint
$J(z_1, z_2) = (-z_2, z_1)$이면 $\langle Jz, w \rangle = \det(z, w)$입니다.
:::

:::proof
$J(z_1, z_2) = (-z_2, z_1)$로 두자. $J$는 선형이고 $\lVert Jz \rVert = \lVert z \rVert$이며 $\langle Jz, w \rangle = z_1 w_2 - z_2 w_1 = \det(z, w)$이다.

**안쪽 법선이 하나 있다.** $S = \operatorname{conv}\{p, q\}$가 $Q$의 모서리이면 $0$이 아닌 $v$로 $S = \operatorname{Fc}_Q(-v)$이고 $v$는 $S$에 수직이다. 평면에서 $S$에 수직인 벡터는 $J(q - p)$의 실수배이고, 그 가운데 길이가 $\lVert q - p \rVert$인 것은 $\pm J(q - p)$이다. $v$의 양의 실수배인 것 하나만 $\operatorname{Fc}_Q(-n) = S$를 만족한다. 둘 다 만족하면 $\langle n, \cdot \rangle$가 $Q$에서 상수가 되어 $\dim Q = 2$에 모순이기 때문이다.

**(1)의 증명.** $Q$의 꼭짓점의 수에 대한 귀납법을 쓴다. 꼭짓점이 셋이고 $a$, $b$, $c$라 하자. $b - a$와 $c - a$는 일차독립이므로([[polytopes-in-the-plane|볼록다각형]]의 (2)) $\delta = \det(b - a, c - a) \ne 0$이고, 필요하면 $b$와 $c$의 이름을 바꾸어 $\delta > 0$이라 해도 된다. 그러면
$$
\begin{aligned}
\langle J(b - a), c - a \rangle &= \delta, \\
\langle J(c - b), a - b \rangle &= \delta, \\
\langle J(a - c), b - c \rangle &= \delta
\end{aligned}
$$
이다. 뒤의 두 식은 $\det(c - b, a - b) = \det(a - c, b - c) = \det(b - a, c - a)$를 전개해 얻는다. 첫 식에 의해 $\langle J(b - a), \cdot \rangle$는 $a$와 $b$에서 같은 값을, $c$에서 더 큰 값을 가지므로 모서리 $\operatorname{conv}\{a, b\}$에서의 안쪽 법선은 $J(b - a)$이다. 다른 두 모서리에서는 $J(c - b)$, $J(a - c)$이다. 합은 $J(b - a + c - b + a - c) = 0$이다.

꼭짓점이 $4$개 이상이면 볼록다각형의 (3)과 같이 꼭짓점 $v$를 잡고 $Q$를 삼각형 $P_1$과 볼록다각형 $P_2$로 나눈다. $D = P_1 \cap P_2$는 두 다각형의 모서리이고 $Q$의 모서리가 아니며, $Q$의 모서리는 $D$가 아닌 $P_1$의 모서리 둘과 $D$가 아닌 $P_2$의 모서리 전부이다. $S$가 $D$가 아닌 $P_i$의 모서리이면 $S \subseteq P_i \subseteq Q$이고 $\langle n_{Q,S}, \cdot \rangle$는 $Q$에서 정확히 $S$의 점에서 가장 작으므로 $P_i$에서도 그렇다. 곧 $n_{P_i,S} = n_{Q,S}$이다. $n_{P_1,D}$와 $n_{P_2,D}$는 부호를 빼면 같다. 둘이 같은 벡터 $n$이라 하면 $\langle n, \cdot \rangle$는 $Q = P_1 \cup P_2$에서 정확히 $D$의 점에서 가장 작으므로 $D = \operatorname{Fc}_Q(-n)$이 $Q$의 모서리가 되어 모순이다. 따라서 $n_{P_1,D} + n_{P_2,D} = 0$이다. $P_1$과 $P_2$의 꼭짓점은 $Q$보다 적으므로 귀납 가정에 의해 각각의 안쪽 법선의 합이 $0$이고, 둘을 더하면 $Q$의 안쪽 법선의 합이다.

**(2)의 증명.** $Q = \operatorname{conv} A(x)$라 하고 $x$에 붙은 변 $\tau$의 쌍대 선분을 $E_\tau = \operatorname{conv}\{p, q\}$라 하자. 평면 열대 곡선의 마디와 변의 (3)에 의해 $E_\tau$는 $Q$의 모서리를 한 번씩 지나고 $E_\tau = \operatorname{Fc}_Q(-u_{x,\tau})$이다. 무게 $w(\tau)$는 $q - p$의 두 좌표의 최대공약수이므로 $J(q - p)$는 원시 벡터의 $w(\tau)$배이고, 그 원시 벡터는 $E_\tau$에 수직이므로 $\pm u_{x,\tau}$이다. 따라서 $w(\tau)\, u_{x,\tau}$는 길이가 $\lVert q - p \rVert$이고 $\operatorname{Fc}_Q(-w(\tau)\, u_{x,\tau}) = E_\tau$이므로 $n_{Q,E_\tau}$와 같다. (1)에서 (2)가 나온다.

**(3)의 증명.** (i) (2)에 의해 $w(\tau)\langle v, u_{x,\tau} \rangle$의 합은 $0$이고 무게는 양수이다. $\langle v, u_{x,\tau} \rangle$가 모두 $0$이면 $x$에 붙은 변의 방향이 모두 $v$에 수직이고, 그 쌍대 선분들은 모두 $v$와 나란하다. 이것은 $Q$의 한 꼭짓점을 품는 두 모서리의 방향이 일차독립이라는 데(볼록다각형의 (2)) 모순이다. 따라서 $0$이 아닌 항이 있고, 합이 $0$이므로 양수인 항이 있다.

(ii) $z_i = w_i u_i$로 두면 (2)에 의해 $z_3 = -z_1 - z_2$이다. 같은 두 열을 갖는 행렬식은 $0$이므로 $\det(z_2, z_3) = -\det(z_2, z_1) = \det(z_1, z_2)$이고 $\det(z_1, z_3) = -\det(z_1, z_2)$이다. $z_i$는 정수 벡터이므로 이 값의 크기는 $0$ 이상인 정수이다. $0$이면 $z_1$, $z_2$, $z_3$이 모두 한 벡터의 실수배여서 이것과 수직인 $v \ne 0$에서 (i)에 모순이다.
:::

## 예시와 반례

:::example[무게를 곱해야 맞는 합]
$F(x) = \min\{0,\ 2x_1,\ x_2\}$의 마디 $(0, 0)$에는 방향이 $(1, 0)$, $(0, 1)$, $(-1, -2)$이고 무게가 $1$, $2$, $1$인 반직선이 붙어 있습니다. $(1, 0) + 2(0, 1) + (-1, -2) = (0, 0)$입니다. 무게를 빼고 더하면 $(0, -1)$이 되어 $0$이 아닙니다.
:::

:::example[네 갈래 마디]
$F(x) = \min\{1,\ 1 + 3x_1,\ x_2,\ 2x_1 + x_2,\ 2 + 3x_2\}$의 마디 $(0, 1)$에서는 쌍대 다각형이 꼭짓점 $(0, 0)$, $(3, 0)$, $(2, 1)$, $(0, 1)$인 사다리꼴입니다. 네 변의 방향과 무게를 곱한 벡터는 $3(0, 1)$, $(-1, -1)$, $2(0, -1)$, $(1, 0)$이고 합은 $(0, 0)$입니다.
:::

:::counterexample[균형이 맞지 않는 세 갈래 그림]
한 점에서 방향이 $(1, 0)$, $(0, 1)$, $(-1, 1)$인 반직선 셋이 나가는 그림은 어떤 무게를 주어도 $\dim P = 2$인 $F$의 평면 열대 곡선이 아닙니다. 둘째 좌표가 모두 $0$ 이상이므로 $v = (0, -1)$에서 (3)의 (i)이 성립하지 않기 때문입니다.
:::

## 확인 질문

:::check[세 갈래 마디에서 두 변의 무게가 1 이고 방향이 오른쪽과 위쪽이면 나머지 변은 무엇인가?]
방향이 $(1, 0)$, $(0, 1)$이므로 나머지 변에서 $w u = -(1, 0) - (0, 1) = (-1, -1)$입니다. $(-1, -1)$은 원시 벡터이므로 방향은 $(-1, -1)$, 무게는 $1$입니다.
:::

:::check[마디에 붙은 변 가운데 둘이 한 직선 위에서 서로 반대로 나갈 수 있는가?]
그렇습니다. $\min\{0, x_1, x_2, x_1 + x_2\}$의 마디 $(0, 0)$에서는 방향이 $(1, 0)$, $(-1, 0)$, $(0, 1)$, $(0, -1)$인 네 변이 붙어 있습니다. 쌍대 다각형이 정사각형이라 나란한 모서리가 두 쌍 있기 때문입니다. 붙은 변이 셋이면 (3)의 (ii)에 의해 두 방향이 일차독립이므로 그럴 수 없습니다.
:::
