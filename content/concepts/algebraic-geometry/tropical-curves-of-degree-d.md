---
title: 차수가 d 인 열대 곡선
title_en: Tropical Curves of Degree d
aliases: [열대 곡선의 차수, 차수가 d 인 열대 다항식, tropical curve of degree d, ends of a tropical curve]
kind: theorem
field: algebraic-geometry
msc: ["14T15"]
level: undergrad
summary: 지수들의 볼록 껍질이 한 변의 격자 길이가 d인 직각이등변삼각형인 열대 다항식을 차수 d라 한다. 그 곡선의 반직선은 오른쪽, 위쪽, 왼쪽 아래의 세 방향으로만 나가고, 방향마다 무게의 합이 d이다. 차수 1인 곡선은 열대 직선이고, 두 열대 다항식을 곱하면 차수가 더해진다.
requires: [set, function, injective-surjective-bijective, finite-set, standard-inner-product, convex-hull-of-a-set, face-of-a-polytope, polytopes-in-the-plane, lattice-points-on-a-segment, sumset, tropical-polynomial-in-several-variables, tropical-hypersurface, tropical-hyperplane, dual-subdivision, tropical-plane-curve]
proof: full
sources:
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "4절의 앞부분과 Example 4.1 (p.13)"
    checked: original
    note: "출처는 세 변수의 동차식으로 적고, 지수 집합이 차수 d 인 지수 전체와 같을 때 차수가 d 라 한다. 여기서는 세 꼭짓점이 지수 집합에 드는 것만 요구한다. 차수가 없는 곡선이 있다는 것은 Example 4.1 도 보여 준다."
  - ref: gathmann-tropical-algebraic-geometry
    loc: "1.4절, Definition C 의 (b)와 그 앞 (p.6), Figure 5 (p.7), 2.1절 (p.9)"
    checked: original
    note: "출처는 최댓값을 쓰므로 반직선의 방향이 (−1, 0), (0, −1), (1, 1)이다. 차수가 d 인 곡선은 방향마다 무게까지 세어 끝이 d 개라고 정의한다. 여기의 (2)는 그 성질을 지수 집합의 조건에서 이끌어 낸 것이다. 2.1절은 두 곡선의 합집합의 차수가 차수의 합이라는 것((4))과, 열대 직선의 식을 제곱하면 집합은 그대로이고 무게가 2 가 된다는 것을 적는다. 뒤의 것은 반례 '집합이 같고 차수가 다른 두 곡선'과 같은 생각이다."
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "3절의 첫 예와 이차식의 예 (p.7)"
    checked: original
    note: "직선이 북쪽, 동쪽, 남서쪽으로 나가는 세 반직선이라는 것과, 일반적인 이차식의 곡선에 반직선이 방향마다 둘씩 있다는 것이 (3)과 (2)의 경우이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$F$, $G$는 변수가 둘인 [[tropical-polynomial-in-several-variables|열대 다항식]]이고 $A$는 $F$의 지수 집합, $P = \operatorname{conv} A$이다. 마디, 변, 반직선, 무게, 방향, 격자 길이, 원시 벡터는 [[tropical-plane-curve|평면 열대 곡선의 마디와 변]], $\operatorname{Fc}$는 [[face-of-a-polytope|다포체의 면]]의 것이다. 곱 $F \odot G$는 열대 다항식 항목의 것이고, $V(F)$는 [[tropical-hypersurface|열대 초곡면]]이다.

**차수.** $d$가 자연수일 때
$$
\begin{aligned}
d\Delta &= \operatorname{conv}\{(0, 0), (d, 0), (0, d)\} \\
&= \{(s, t) \in \mathbb{R}^2 : s, t \ge 0, \\
&\qquad\ s + t \le d\}
\end{aligned}
$$
로 쓴다. $A \subseteq d\Delta$이고 $(0, 0), (d, 0), (0, d) \in A$일 때, 곧 $P = d\Delta$일 때 $F$의 **차수**(degree)가 $d$라 하고, $V(F)$를 $F$가 정하는 **차수가 $d$인 열대 곡선**이라 한다. 무게와 차수는 집합 $V(F)$가 아니라 $F$에 딸린 것이다.

다음이 성립한다.

1. (둘레의 모서리와 반직선) $\dim P = 2$라 하자. $D$가 $P$의 모서리이고 $u$가 $D = \operatorname{Fc}_P(-u)$인 원시 벡터이면, $F$의 반직선 가운데 방향이 $u$인 것들의 무게의 합은 $D$의 격자 길이이다. 모든 반직선의 방향은 이런 $u$ 가운데 하나이다.
2. (차수가 $d$일 때) $F$의 차수가 $d$이면 $F$의 반직선의 방향은 $(1, 0)$, $(0, 1)$, $(-1, -1)$ 가운데 하나이고, 세 방향마다 그 방향인 반직선들의 무게의 합은 $d$이다. 따라서 반직선은 $3$개 이상 $3d$개 이하이고, $3d$개인 것은 정확히 모든 반직선의 무게가 $1$일 때이다.
3. (열대 직선) $F$의 차수가 $1$이면 $A = \{(0, 0), (1, 0), (0, 1)\}$이다. 그 계수를 차례로 $\gamma$, $\alpha$, $\beta$라 하면 $V(F)$는 $\alpha$, $\beta$, $\gamma$가 정하는 [[tropical-hyperplane|평면의 열대 직선]]이다. 마디는 $(\gamma - \alpha, \gamma - \beta)$ 하나이고, 변은 그 마디에서 $(1, 0)$, $(0, 1)$, $(-1, -1)$ 방향으로 나가는 무게가 $1$인 반직선 셋이다.
4. (곱) $F$의 차수가 $d$이고 $G$의 차수가 $e$이면 $F \odot G$의 차수는 $d + e$이다.
:::

:::english
Let $F$ and $G$ be tropical polynomials in two variables, let $A$ be the exponent set of $F$, and put $P = \operatorname{conv} A$. Vertices, edges, rays, weights, directions, lattice length, primitive vectors, $\operatorname{Fc}$, the product $F \odot G$ and the tropical hypersurface $V(F)$ are as in the earlier items.

**Degree.** For a positive integer $d$ write $d\Delta = \operatorname{conv}\{(0, 0), (d, 0), (0, d)\} = \{(s, t) \in \mathbb{R}^2 : s, t \ge 0,\ s + t \le d\}$. If $A \subseteq d\Delta$ and $(0, 0), (d, 0), (0, d) \in A$, that is, if $P = d\Delta$, we say that $F$ has **degree** $d$, and we call $V(F)$ the **tropical curve of degree $d$** defined by $F$. Weights and degree belong to $F$, not to the set $V(F)$.

The following hold.

1. (Edges on the boundary and rays) Assume $\dim P = 2$. If $D$ is an edge of $P$ and $u$ is the primitive vector with $D = \operatorname{Fc}_P(-u)$, then the weights of the rays of $F$ with direction $u$ add up to the lattice length of $D$. The direction of every ray is one of these vectors $u$.
2. (Degree $d$) If $F$ has degree $d$, the direction of each ray of $F$ is one of $(1, 0)$, $(0, 1)$, $(-1, -1)$, and for each of these three directions the weights of the rays with that direction add up to $d$. Hence there are at least $3$ and at most $3d$ rays, and there are $3d$ if and only if every ray has weight $1$.
3. (Tropical lines) If $F$ has degree $1$, then $A = \{(0, 0), (1, 0), (0, 1)\}$. If the coefficients are $\gamma$, $\alpha$, $\beta$ in this order, then $V(F)$ is the tropical line in the plane defined by $\alpha$, $\beta$, $\gamma$. Its only vertex is $(\gamma - \alpha, \gamma - \beta)$, and its edges are three rays of weight $1$ leaving that vertex in the directions $(1, 0)$, $(0, 1)$, $(-1, -1)$.
4. (Products) If $F$ has degree $d$ and $G$ has degree $e$, then $F \odot G$ has degree $d + e$.
:::

## 직관

보통의 다항식에서 차수는 가장 높은 항의 지수의 합입니다. 열대 곡선에서는 차수를 그림에서 읽을 수 있습니다. 멀리 떨어져서 곡선을 바라보면 마디와 선분은 한 점으로 뭉쳐 보이고 바깥으로 뻗은 반직선만 남습니다. 차수가 $d$인 곡선은 멀리서 보면 오른쪽, 위쪽, 왼쪽 아래로 각각 $d$겹의 길이 난 세 갈래 교차로입니다. 가까이 가면 한 겹씩 갈라져 있기도 하고 여러 겹이 겹쳐 있기도 합니다. 겹친 수가 무게입니다.

세 방향은 삼각형 $d\Delta$의 세 모서리에서 옵니다. 아래쪽 모서리에서 위로, 왼쪽 모서리에서 오른쪽으로, 빗변에서 왼쪽 아래로 나갑니다. 쌍대 분할이 모서리 하나를 여러 토막으로 나누면 토막마다 반직선이 하나씩 나가고, 토막의 격자 길이를 모두 더하면 모서리의 격자 길이 $d$입니다.

## 증명

:::idea
방향이 $u$인 반직선은 모서리 $D$에 놓인 $\mathcal{S}$의 1차원 원소와 짝지어지고, 그 원소들은 $D$를 겹치지 않게 덮는다.
:::

:::hint
$D$를 격자점에서 끊어 격자 길이가 $1$인 토막으로 나눕니다. 토막의 한가운데 점은 어떤 1차원 원소에 듭니까?
:::

:::proof
평면 열대 곡선의 마디와 변의 (n)을 "곡선의 (n)", 쌍대 분할의 (n)을 "분할의 (n)"으로 쓰고 $\mathcal{S}$는 $F$의 쌍대 분할이다.

**(1)의 증명.** $\tau$가 $x$에서 나가는 반직선이고 방향이 $u'$이면 곡선의 (2)의 (ii)와 (3)에 의해 $\operatorname{Fc}_P(-u')$은 $E_\tau$를 포함하는 $P$의 모서리이다. 이것이 끝 문장이다. 서로 다른 두 모서리는 많아야 한 점에서 만나므로([[polytopes-in-the-plane|볼록다각형]]의 (1)의 (iii)) $E_\tau \subseteq D$인 것은 정확히 $\operatorname{Fc}_P(-u') = D$일 때이고, 모서리마다 그런 원시 벡터는 하나이므로 정확히 $u' = u$일 때이다. 한편 $\mathcal{S}$의 1차원 원소 가운데 $D$에 포함되는 것은 모두 반직선의 쌍대 선분이다(곡선의 (2)). 따라서 $D$에 포함되는 1차원 원소 $E$들의 격자 길이의 합을 구하면 된다.

$D = \operatorname{conv}\{p, q\}$라 하자. $P$의 꼭짓점은 $A$의 원소이므로 $p$, $q$는 격자점이다. $D$의 격자 길이를 $m$이라 하고 $r = \frac1m (q - p)$로 두면 $r$은 원시 벡터이고, $D$에 드는 격자점은 $p + ir$($0 \le i \le m$)이다([[lattice-points-on-a-segment|선분 위의 격자점]]의 (2)). $E \subseteq D$인 1차원 원소의 두 끝점은 격자점이므로 $E = \operatorname{conv}\{p + ir, p + jr\}$, $i < j$이고 그 격자 길이는 $j - i$이다. 곧 $E$의 격자 길이는 $E$에 포함되는 토막 $D_i = \operatorname{conv}\{p + ir, p + (i + 1)r\}$($0 \le i \le m - 1$)의 개수이다.

토막마다 그것을 포함하는 $E$가 정확히 하나임을 보이자. $c = p + (i + \frac12)r$이라 하자. 분할의 (1)에 의해 $c \in \operatorname{conv} A(y)$인 $y$가 있다. $\langle u, \cdot \rangle$는 $P$에서 정확히 $D$의 점에서 가장 작고 $c \in D$이므로, $\operatorname{Fc}_{\operatorname{conv} A(y)}(-u) = \operatorname{conv} A(y) \cap D$이다. 이것은 분할의 (3)에 의해 $\mathcal{S}$의 원소이고 $c$를 원소로 갖는다. $\mathcal{S}$의 0차원 원소는 $A$의 한 점이고 $c$는 격자점이 아니므로, 이것은 1차원이고 양 끝점이 격자점이므로 $D_i$를 포함한다. 두 1차원 원소 $E$, $E'$이 모두 $D_i$를 포함하면 분할의 (2)에 의해 $E \cap E'$은 두 선분의 1차원 면이므로 $E = E \cap E' = E'$이다. 따라서 $E$들의 격자 길이의 합은 토막의 개수 $m$이다.

**(2)의 증명.** $P = d\Delta$의 모서리는 셋이고, $\langle (0, 1), \cdot \rangle$, $\langle (1, 0), \cdot \rangle$, $\langle (-1, -1), \cdot \rangle$은 $P$에서 차례로 아래쪽 모서리 $\operatorname{conv}\{(0, 0), (d, 0)\}$, 왼쪽 모서리 $\operatorname{conv}\{(0, 0), (0, d)\}$, 빗변 $\operatorname{conv}\{(d, 0), (0, d)\}$의 점에서 정확히 가장 작다. 세 벡터는 원시 벡터이고 세 모서리의 격자 길이는 모두 $d$이다. (1)에 의해 앞의 두 문장이 나온다. 무게는 자연수이므로 방향마다 반직선은 하나 이상 $d$개 이하이고, $d$개인 것은 정확히 무게가 모두 $1$일 때이다.

**(3)의 증명.** $\Delta$의 격자점은 세 꼭짓점뿐이므로 $A$는 적은 집합이다. $F(x) = \min\{\gamma,\ \alpha + x_1,\ \beta + x_2\}$이고, $x \in V(F)$인 것은 정확히 세 수의 최솟값이 두 번 이상 나올 때이다. 이것은 열대 직선의 정의와 같다. 세 항이 모두 같은 점은 $(\gamma - \alpha, \gamma - \beta)$ 하나이고 이것이 유일한 마디이다. 유계인 변은 서로 다른 두 마디를 잇는데 마디가 하나이므로 변은 모두 반직선이고, (2)에 의해 방향마다 무게의 합이 $1$이므로 방향마다 하나씩이고 무게가 $1$이다.

**(4)의 증명.** $G$의 지수 집합을 $B$라 하면 $F \odot G$의 지수 집합은 [[sumset|덧셈집합]] $A + B$이다. $a \in d\Delta$, $b \in e\Delta$이면 $a + b$의 좌표는 $0$ 이상이고 그 합은 $d + e$ 이하이므로 $A + B \subseteq (d + e)\Delta$이다. $(0, 0)$, $(d + e, 0) = (d, 0) + (e, 0)$, $(0, d + e) = (0, d) + (0, e)$는 $A + B$의 원소이다.
:::

## 예시와 반례

:::example[차수가 3 이고 반직선이 다섯인 곡선]
$F(x) = \min\{1,\ 1 + 3x_1,\ x_2,\ 2x_1 + x_2,\ 2 + 3x_2\}$의 지수 집합은 $(0, 0)$, $(3, 0)$, $(0, 3)$을 갖고 $3\Delta$에 포함되므로 차수는 $3$입니다. 마디 $(0, 1)$에서 위로 무게 $3$인 반직선이 나갑니다. 마디 $(0, 1)$과 $(0, -1)$에서 오른쪽으로 무게 $1$, $2$인 반직선이, 왼쪽 아래로도 무게 $1$, $2$인 반직선이 나갑니다. 방향마다 무게의 합이 $3$입니다.
:::

:::example[두 직선의 곱]
$F(x) = \min\{0, x_1, x_2\}$, $G(x) = \min\{0, 3 + x_1, 1 + x_2\}$이면 $F \odot G$의 차수는 $2$이고 곡선은 마디가 $(0, 0)$, $(-3, -1)$인 두 열대 직선의 합집합입니다. 반직선은 방향마다 둘씩입니다.
:::

:::counterexample[집합이 같고 차수가 다른 두 곡선]
$F(x) = \min\{0, x_1, x_2\}$의 차수는 $1$이고 $G(x) = \min\{0, 2x_1, 2x_2\}$의 차수는 $2$입니다. $V(F)$와 $V(G)$는 같은 집합입니다. $G(x) = 2F(x)$이기 때문입니다. 무게까지 보면 $F$의 반직선은 무게가 $1$, $G$의 반직선은 무게가 $2$여서 구별됩니다.
:::

:::counterexample[차수가 정해지지 않는 열대 다항식]
$F(x) = \min\{x_1,\ x_2,\ x_1 + x_2\}$의 지수의 볼록 껍질은 $(1, 0)$, $(0, 1)$, $(1, 1)$이 꼭짓점인 삼각형이어서 어떤 $d\Delta$와도 같지 않습니다. 반직선의 방향은 $(1, 1)$, $(-1, 0)$, $(0, -1)$입니다.
:::

## 확인 질문

:::check[차수가 2 인 열대 곡선의 반직선은 몇 개일 수 있는가?]
방향마다 무게의 합이 $2$이므로 무게가 $1$인 것 둘이거나 무게가 $2$인 것 하나입니다. 방향마다 한 개 또는 두 개이므로 모두 $3$개 이상 $6$개 이하입니다.
:::

:::check[최댓값을 쓰는 문헌의 열대 직선은 왜 왼쪽과 아래쪽으로 뻗어 있는가?]
최댓값 규약의 곡선은 이 강의의 곡선을 원점에 대해 뒤집은 것과 같습니다. $\max_a(\langle a, x \rangle - c_a) = -\min_a(c_a + \langle a, -x \rangle)$이므로, 한쪽에서 $x$가 곡선 위에 있는 것이 다른 쪽에서 $-x$가 곡선 위에 있는 것과 같기 때문입니다. 그래서 세 방향의 부호가 모두 바뀝니다.
:::
