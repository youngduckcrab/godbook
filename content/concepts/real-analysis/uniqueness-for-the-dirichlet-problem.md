---
title: 경계값이 조화함수를 정한다
title_en: Boundary Values Determine a Harmonic Function
aliases: [디리클레 문제의 유일성, 에너지 방법, 노이만 문제의 유일성, uniqueness for the Dirichlet problem, uniqueness for the Neumann problem, energy method]
kind: theorem
field: real-analysis
msc: ["31B05", "35J05", "26B20"]
level: undergrad
summary: "입방체로 매개한 영역의 유한 합집합에서, 라플라시안이 같고 경계를 나타내는 사슬의 상에서 값이 같은 두 함수는 영역 전체에서 같다. 그린의 첫째 항등식과 발산 정리를 한 번씩 쓴다. 경계에서 유량이 0 인 조화함수는 연결된 영역에서 상수이다."
requires: [set, subset, set-operations, function, real-number-arithmetic, order-properties-of-reals, convex-set, standard-inner-product, norm-in-inner-product-space, open-set-in-metric-space, open-ball, closed-set, interior-and-closure, compact-metric-closed-and-bounded, connected-space, continuous-map, euclidean-metric-on-rn, heine-borel-in-rn, closed-box-in-rn, jordan-measurable-set, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, second-partial-derivatives, rules-for-k-times-continuously-differentiable-maps, vector-fields-and-forms, cube-in-rn, integrals-over-cubes-and-known-integrals, chain-of-cubes, polar-cylindrical-and-spherical-cubes, areas-of-closed-surfaces, boundary-of-a-cube, stokes-theorem, parametrized-region, divergence-theorem-for-finite-unions, divergence-theorem-on-familiar-regions, harmonic-function-in-rn, green-identities]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "7.2절 The Dirichlet problem in a disc and applications, 7.2.1 소절 The Dirichlet problem in a disc and the Poisson kernel, 첫 문단과 Proposition 7.2.1 과 그 증명 (pp.170–171), Exercise 7.2.5, Exercise 7.2.7, Exercise 7.2.8 (p.176); 7.3절 Extending harmonic functions, Exercise 7.3.6 (p.187)"
    checked: original
    note: "Proposition 7.2.1 은 평면의 유계인 연결 열린집합에서, 폐포에서 연속이고 안에서 조화인 두 함수가 경계에서 같으면 같다는 진술이고 최대 원리로 증명한다. 이 항목은 영역을 입방체가 매개하는 것으로, 함수를 영역을 포함하는 열린집합에서 두 번 연속미분가능한 것으로 제한하는 대신 차원에 제한이 없고, 최대 원리 대신 그린의 첫째 항등식을 쓴다. 디리클레 문제의 해가 있다는 것은 진술하지 않는다. Exercise 7.2.5 는 상반평면에서 유일하지 않다는 것을 묻고, 반례 '유계가 아닌 영역에서 구면의 값만 같은 두 조화함수'와 같은 종류이다. Exercise 7.2.7 의 a) 는 상반평면에서 양수이고 실수축에서 0 인 조화함수를 찾게 하고, 반례 '경계의 일부에서만 0 인 조화함수'의 x₃ 과 같은 발상이다. Exercise 7.2.7 의 c) 는 유계인 열린집합에 경계에서 0 이고 안에서 양수인 조화함수가 없다는 것을 묻는다. Exercise 7.2.8 은 두 원에서 값이 상수로 주어진 평면의 문제이고, 예시 '두 구면에서 값을 정한 조화함수'는 같은 물음을 공간에서 한다. Exercise 7.3.6 은 상반평면에서 두 해의 차가 유계이면 두 해가 같다는 것을 묻는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$과 $m$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $c_i : T_i \to \mathbb{R}^n$, $G_i$, $G = G_1 \cup \cdots \cup G_m$과 사슬 $D = \partial c_1 + \cdots + \partial c_m$은 [[divergence-theorem-for-finite-unions|유한 합집합의 발산 정리]]의 것이다. 곧 $c_i$는 $G_i$를 매개하고([[parametrized-region|입방체가 매개하는 영역]]), $i \ne j$이면 $G_i \cap G_j$는 부피가 $0$이다. $U$는 $G$를 포함하는 [[open-set-in-metric-space|열린집합]]이고, $A$는 $D$와 적분이 같고 상이 $U$에 포함되는 $(n - 1)$-[[chain-of-cubes|입방체 사슬]]이며, $L$은 $A$의 상이다. $\operatorname{grad}$, $\operatorname{lap}$, ${\operatorname{fl}_F}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다.

1. (적분이 $0$인 $0$ 이상의 연속함수) $g : G \to \mathbb{R}$가 연속이고 $G$의 모든 점에서 $g(x) \ge 0$이며 $\int_G g = 0$이면, $G$의 모든 점에서 $g(x) = 0$이다.
2. (경계에서 $0$인 함수) $v : U \to \mathbb{R}$가 두 번 연속미분가능하고 $G$의 모든 점에서 $\operatorname{lap} v = 0$이며 $L$의 모든 점에서 $v = 0$이면, $G$의 모든 점에서 $v = 0$이다.
3. (유일성) $u, w : U \to \mathbb{R}$가 두 번 연속미분가능하고 $G$의 모든 점에서 $\operatorname{lap} u = \operatorname{lap} w$이며 $L$의 모든 점에서 $u = w$이면, $G$의 모든 점에서 $u = w$이다. 특히 $U$ 위의 두 [[harmonic-function-in-rn|조화함수]]가 $L$에서 같으면 $G$에서 같다.
4. (경계의 유량이 $0$인 경우) $v : U \to \mathbb{R}$가 두 번 연속미분가능하고 $G$의 모든 점에서 $\operatorname{lap} v = 0$이며 $\int_A v\,{\operatorname{fl}_{\operatorname{grad} v}} = 0$이면, $G$의 모든 점에서 $\operatorname{grad} v = 0$이고 $v$는 $G_i$마다 상수이다. 여기에 더해 $G$가 [[connected-space|연결]]이면 $v$는 $G$에서 상수이다.
5. (익숙한 영역) $m = 1$이고 $G$가 다음 가운데 하나이면 $L$이 오른쪽에 적은 집합인 $A$가 있다. $0 < r$, $0 < r_1 < r_2$이다.
   - (i) $G = C(p, r) \subseteq \mathbb{R}^3$: 구면 $\{x : \lVert x - p \rVert = r\}$
   - (ii) $G = \{x \in \mathbb{R}^3 : r_1 \le \lVert x - p \rVert \le r_2\}$: 중심이 $p$이고 반지름이 $r_1$, $r_2$인 두 구면의 합집합
   - (iii) $G = C(p, r) \subseteq \mathbb{R}^2$: 원 $\{x : \lVert x - p \rVert = r\}$
   - (iv) $G$가 $\mathbb{R}^n$의 비퇴화 닫힌 상자: 집합 $G$의 경계 $\partial G$
:::

:::english
Let $c_i$ parametrize $G_i$ for $i \in \{1, \dots, m\}$, with $G_i \cap G_j$ of content zero for $i \ne j$; put $G = G_1 \cup \cdots \cup G_m$ and $D = \partial c_1 + \cdots + \partial c_m$. Let $U$ be an open set containing $G$, let $A$ be a chain of $(n-1)$-cubes with the same integrals as $D$ and image $L \subseteq U$.

1. (A nonnegative continuous function with integral $0$) If $g : G \to \mathbb{R}$ is continuous, $g(x) \ge 0$ at every point of $G$ and $\int_G g = 0$, then $g(x) = 0$ at every point of $G$.
2. (Zero on the boundary) If $v : U \to \mathbb{R}$ is twice continuously differentiable, $\operatorname{lap} v = 0$ at every point of $G$ and $v = 0$ at every point of $L$, then $v = 0$ at every point of $G$.
3. (Uniqueness) If $u, w : U \to \mathbb{R}$ are twice continuously differentiable, $\operatorname{lap} u = \operatorname{lap} w$ at every point of $G$ and $u = w$ at every point of $L$, then $u = w$ at every point of $G$. In particular, two harmonic functions on $U$ that agree on $L$ agree on $G$.
4. (Zero boundary flux) If $v : U \to \mathbb{R}$ is twice continuously differentiable, $\operatorname{lap} v = 0$ at every point of $G$ and $\int_A v\,{\operatorname{fl}_{\operatorname{grad} v}} = 0$, then $\operatorname{grad} v = 0$ at every point of $G$ and $v$ is constant on each $G_i$. If moreover $G$ is connected, then $v$ is constant on $G$.
5. (Familiar regions) Let $m = 1$, $0 < r$ and $0 < r_1 < r_2$. In each of the following cases there is a chain $A$ whose image $L$ is the indicated set: (i) $G = C(p, r) \subseteq \mathbb{R}^3$, $L$ the sphere of radius $r$ about $p$; (ii) $G = \{x \in \mathbb{R}^3 : r_1 \le \lVert x - p \rVert \le r_2\}$, $L$ the union of the spheres of radii $r_1$ and $r_2$ about $p$; (iii) $G = C(p, r) \subseteq \mathbb{R}^2$, $L$ the circle of radius $r$ about $p$; (iv) $G$ a nondegenerate closed box in $\mathbb{R}^n$, $L$ the boundary $\partial G$ of the set $G$.
:::

## 직관

금속 공의 겉면 온도를 점마다 붙들어 두고 오래 기다리면 안쪽 온도가 정해집니다. 이 정리는 그 온도 분포가 많아야 하나라는 말입니다. 겉면의 온도가 같은 두 분포의 차를 생각하면, 겉면이 모두 $0$도인데 안쪽에 열을 내는 곳도 없는 상태가 됩니다. 그러면 안쪽도 모두 $0$도일 수밖에 없습니다.

증명은 이 차 $v$의 그래디언트를 봅니다. 그린의 첫째 항등식은 그래디언트의 크기의 제곱을 모두 모은 것이 겉면에서 $v$와 유량을 곱해 모은 것과 같다고 말합니다. 겉면에서 $v = 0$이면 이 값은 $0$이고, $0$ 이상인 것을 모아 $0$이 되었으므로 그래디언트가 모든 점에서 $0$입니다.

남은 일은 상수인 $v$가 $0$임을 보이는 것입니다. 안쪽 점에서 겉면까지 길을 따라가는 대신 $v^2$에 부피의 유량을 곱한 벡터장에 발산 정리를 한 번 더 씁니다. 이렇게 하면 영역이 여러 조각이거나 구멍이 있어도 같은 증명이 통합니다.

경계를 집합 $\partial G$가 아니라 사슬의 상 $L$로 적은 것은 구면 좌표의 이음매 때문입니다. 공을 매개하는 입방체의 면에는 공의 안쪽을 지나는 것도 있습니다. 그런 면은 적분에서 지워지므로, 그 위에서는 두 함수가 같은지 묻지 않아도 됩니다.

## 증명

:::idea
$\int_G \lVert \operatorname{grad} v \rVert^2$을 경계의 적분으로 바꾸면 $0$이다. 그다음 $x$에서의 값이 $v(x)^2x$인 벡터장의 발산을 계산한다.
:::

:::hint
- (1): $g(x_0) > 0$이면 $x_0$ 가까이에 $G$에 포함되는 작은 상자가 있고 거기서 $g$가 양의 하한을 갖는다.
- (2): [[green-identities|그린의 첫째·둘째 항등식]]의 (3)의 (ii)를 쓰고, $\operatorname{grad} v = 0$을 얻은 뒤 $\operatorname{div}(v^2x)$를 본다.
- (4): $T_i$의 두 점을 잇는 선분을 $c_i$로 옮긴다.
:::

:::proof
**1의 증명.** $g(x_0) > 0$인 $x_0 \in G$가 있다고 하고 $\beta = 2^{-1}g(x_0)$, $x_0 \in G_i$라 하자. $g$가 연속이므로 $\lVert x - x_0 \rVert < \delta$인 모든 $x \in G$에서 $g(x) \ge \beta$인 양수 $\delta$가 있다. 입방체가 매개하는 영역의 (1)의 (ii)에 의해 $O = c_i(\operatorname{Int} T_i)$는 열린집합이고 $G_i = \overline{O}$이다. $B(x_0, \delta) \cap O = \emptyset$이면 $B(x_0, \delta)$의 여집합은 $O$를 포함하는 닫힌집합이므로 $\overline{O}$를 포함하고([[interior-and-closure|내부와 폐포]]의 (2)) $x_0 \in \overline{O}$와 어긋난다. 따라서 열린집합 $B(x_0, \delta) \cap O$의 점 $x_1$이 있고, $x_1$을 중심으로 충분히 작은 비퇴화 닫힌 상자 $B$를 잡으면 $B \subseteq B(x_0, \delta) \cap O$이다([[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (6), (9)와 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)). $B \subseteq G$이고 $B$에서 $g \ge \beta$이므로 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (8)과 (2)에 의해
$$
\int_G g \ge \int_B g \ge \beta\operatorname{vol}(B) > 0
$$
이고 $\int_G g = 0$과 어긋난다.

**2의 증명.** 그린의 첫째·둘째 항등식의 (4)에 의해 그 항목의 (3)의 (ii)를 $G$와 $A$에 쓸 수 있다. $G$에서 $v\operatorname{lap} v = 0$이므로
$$
\int_G \lVert \operatorname{grad} v \rVert^2 = \int_A v\,{\operatorname{fl}_{\operatorname{grad} v}}
$$
이다. 형식 $v\,{\operatorname{fl}_{\operatorname{grad} v}}$의 값은 $L$의 모든 점에서 $0$이므로 입방체 사슬의 (1)의 (iii)에 의해 오른쪽은 $0$이다. $\lVert \operatorname{grad} v \rVert^2$은 $0$ 이상인 연속함수이므로 (1)에 의해 $G$의 모든 점에서 $\operatorname{grad} v = 0$이다.

$x \in U$에서 $F(x) = v(x)^2x$라 하자. $F$는 연속미분가능한 벡터장이고, 벡터장과 형식: 그래디언트, 컬, 발산의 (7)의 (i), (ii)와 (3)에 의해
$$
\begin{aligned}
\operatorname{div} F(x) &= 2v(x)\langle \operatorname{grad} v(x), x \rangle \\
&\quad + n\,v(x)^2
\end{aligned}
$$
이다. $G$에서 첫 항은 $0$이고, $L$의 모든 점에서 $F = 0$이므로 ${\operatorname{fl}_F}$의 값도 $0$이다. 유한 합집합의 발산 정리의 (3)에 의해
$$
n\int_G v^2 = \int_A {\operatorname{fl}_F} = 0
$$
이고, (1)에 의해 $G$의 모든 점에서 $v^2 = 0$, 곧 $v = 0$이다.

**3의 증명.** $v = u - w$는 두 번 연속미분가능하고 $G$에서 $\operatorname{lap} v = \operatorname{lap} u - \operatorname{lap} w = 0$이며([[second-partial-derivatives|이계 편도함수]]의 (3)) $L$에서 $v = 0$이다. (2)를 쓴다.

**4의 증명.** (2)의 첫 문단의 등식과 가정에 의해 $\int_G \lVert \operatorname{grad} v \rVert^2 = 0$이므로 $G$에서 $\operatorname{grad} v = 0$이다. $t, t' \in T_i$라 하자. 상자 $T_i$는 볼록집합이므로 $0 \le s \le 1$에서
$$
e(se_1) = c_i\bigl((1 - s)t + st'\bigr)
$$
로 정한 $e$는 상이 $G_i$에 포함되는 $1$-입방체이다([[cube-in-rn|k-입방체]]의 (4)의 (ii), (5)). [[stokes-theorem|스토크스 정리]]의 (2)와 벡터장과 형식: 그래디언트, 컬, 발산의 (2)에 의해
$$
\begin{aligned}
&v(c_i(t')) - v(c_i(t)) \\
&\quad = \int_e {\operatorname{wk}_{\operatorname{grad} v}}
\end{aligned}
$$
이고, $e$의 상에서 $\operatorname{grad} v = 0$이므로 오른쪽은 $0$이다. $G_i = c_i(T_i)$이므로 $v$는 $G_i$에서 상수이고, 그 값을 $\alpha_i$라 하자.

$G$가 연결이라 하자. $\alpha_i = \alpha_1$인 $G_i$의 합집합을 $K$, $\alpha_i \ne \alpha_1$인 $G_i$의 합집합을 $K'$이라 하자. 둘은 콤팩트 집합 유한 개의 합집합이므로 닫힌집합이고([[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (3)), $K \cup K' = G$이다. $K$에서 $v = \alpha_1$이고 $K'$에서 $v \ne \alpha_1$이므로 $K \cap K' = \emptyset$이다. $K \ne \emptyset$이므로 [[connected-space|연결공간]]의 (1)과 (3)에 의해 $K' = \emptyset$이고 $v$는 $G$에서 상수이다.

**5의 증명.** (i)–(iii)은 [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 차례로 (3)의 (ii), (3)의 (iii), (2)의 (ii)이다. $A$는 $s_{p,r}$, $s_{p,r_2} - s_{p,r_1}$, $\overline{c_{p,r}}$이고, 구면 입방체의 상은 구면이며([[areas-of-closed-surfaces|구면과 원환면의 넓이]]의 (1)의 (i)) $\overline{c_{p,r}}$의 상은 원이다. (iv)는 그 항목의 (1)로 $A = \partial i_G$를 잡은 것이고, 그 상은 [[boundary-of-a-cube|입방체의 경계]]의 (3)에 의해 $i_G(\partial G) = \partial G$이다.
:::

## 예시와 반례

:::example[두 구면에서 값을 정한 조화함수]
$G = \{x \in \mathbb{R}^3 : 1 \le \lVert x \rVert \le 3\}$에서 안쪽 구면의 값이 $5$, 바깥쪽 구면의 값이 $1$인 조화함수를 찾아봅시다. [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)의 $\alpha + \beta\lVert x \rVert^{-1}$에서 $\alpha + \beta = 5$, $\alpha + \frac{1}{3}\beta = 1$을 풀면 $\beta = 6$, $\alpha = -1$입니다. (3)과 (5)의 (ii)에 의해 $G$를 포함하는 열린집합에서 조화이고 이 값을 갖는 함수는 $G$에서 모두 $6\lVert x \rVert^{-1} - 1$입니다. 방사형이 아닌 것을 따로 찾아볼 필요가 없습니다.
:::

:::counterexample[유계가 아닌 영역에서 구면의 값만 같은 두 조화함수]
$\{x \in \mathbb{R}^3 : 1 \le \lVert x \rVert\}$에서 $u(x) = 1 - \lVert x \rVert^{-1}$과 $w(x) = 0$은 모두 조화함수이고 $\lVert x \rVert = 1$인 점에서 같습니다. 그러나 $\lVert x \rVert > 1$이면 $u(x) > 0$입니다. 이 집합은 콤팩트가 아니어서 입방체로 매개한 영역의 유한 합집합이 될 수 없고, 정리의 가정에 들지 않습니다.
:::

:::counterexample[경계의 일부에서만 0 인 조화함수]
반공 $\{x \in \mathbb{R}^3 : \lVert x \rVert \le 1,\ 0 \le x_3\}$에서 $v(x) = x_3$은 조화함수이고 밑면의 모든 점에서 $0$이지만 안쪽에서는 양수입니다. 값이 $0$이라는 가정을 윗반구에서도 확인해야 합니다. $x_3$은 윗반구에서 $0$이 아닌 값을 가지므로 (2)의 가정을 만족하지 않습니다.
:::

## 확인 질문

:::check[(4)에서 G 가 연결이 아니면 어떻게 되는가?]
조각마다 다른 상수가 될 수 있습니다. $\mathbb{R}^3$에서 서로소인 두 공 $C(0, 1)$, $C(5e_1, 1)$의 합집합을 $G$로 하고, $U = B(0, 2) \cup B(5e_1, 2)$에서 첫 공 쪽은 $0$, 둘째 공 쪽은 $1$인 $v$를 잡읍시다. $\operatorname{grad} v = 0$이므로 (4)의 가정을 만족하지만 $v$는 $G$에서 상수가 아닙니다. (2)에서는 $L$에서 값이 $0$이므로 이런 일이 생기지 않습니다.
:::

:::check[이 정리로 구면에서 주어진 값을 갖는 조화함수가 있다고 말할 수 있는가?]
말할 수 없습니다. (3)은 그런 함수가 둘 이상일 수 없다는 진술입니다. 다만 하나를 찾아냈다면 다른 것이 없다는 것을 보장합니다. $n = 1$에서는 두 끝점의 값을 지나는 일차식이 늘 있어 존재와 유일성을 모두 눈으로 볼 수 있습니다.
:::
