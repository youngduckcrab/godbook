---
title: 조금 옮긴 두 곡선의 교점
title_en: Stable Intersection of Tropical Curves
aliases: [안정 교차, 안정 교점, stable intersection, stable intersection of tropical curves]
kind: theorem
field: algebraic-geometry
msc: ["14T10", "14N10"]
level: undergrad
summary: 두 열대 곡선 가운데 하나를 조금 평행이동하면, 한 점의 중복도는 그 가까이에 생기는 교점들의 중복도로 나뉜다. 거의 모든 방향으로 옮기면 교점은 모두 횡단 교점이 된다. 그래서 겹치는 곡선에서도 중복도가 양수인 점이 교점의 자리를 정한다.
requires: [tropical-intersection-multiplicity, tropical-bezout-theorem, tropical-polynomial-in-several-variables, tropical-hypersurface, tropical-curves-of-degree-d, cells-of-a-tropical-polynomial, mixed-area, polytope, convex-hull-of-a-set, direction-space-of-a-convex-set, determinant, linear-independence, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "4절 Bézout's Theorem, Figure 11과 그 설명 (p.14), Theorem 4.3과 Corollary 4.4 (pp.15–16), Figure 13, 14 (pp.16–17)"
    checked: original
    note: "출처는 두 곡선을 흔든 교점들의 극한이 흔드는 방법에 따르지 않는다는 것으로 안정 교차를 정하고, 증명은 베주 정리의 증명에서 나온다고만 적는다. 이 항목은 한 곡선을 평행이동하는 경우만 다루고, 극한 대신 중복도가 양수인 점들을 먼저 정해 둔 뒤 그 가까이의 교점을 센다. Figure 11은 직선과 이차곡선이 한 점에서 만나는 것을 흔들어 두 점으로 가르는 그림으로, 예시 '중복도 2 가 갈라지는 두 가지 방법'과 같은 생각이다. 자기 자신과의 안정 교차가 꼭짓점 전체라는 것은 확인 질문 'F 와 자기 자신의 안정 교점은 어디일까요?'의 답이다."
  - ref: gathmann-tropical-algebraic-geometry
    loc: "2.3절 Bézout's theorem (pp.12–13)"
    checked: original
    note: "출처는 한 곡선을 가까운 곡선으로 옮겼다가 되돌릴 때의 극한으로 안정 교차를 설명하고, 이차곡선이 자기 자신과 네 마디에서 만나는 예를 든다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$F$, $G$는 변수가 둘인 [[tropical-polynomial-in-several-variables|열대 다항식]]이다. $F$와 $G$의 지수 집합은 $A$와 $B$이고 $G$의 계수는 $(d_b)_{b \in B}$이다. $m_x(F, G)$와 횡단 교점은 [[tropical-intersection-multiplicity|열대 교점의 중복도]], 차수는 [[tropical-curves-of-degree-d|차수가 d 인 열대 곡선]]의 것이다. $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다.

**옮긴 다항식.** $v \in \mathbb{R}^2$에 대하여 지수 집합이 $B$이고 $b$의 계수가 $d_b - \langle b, v \rangle$인 열대 다항식을 $G_v$로 쓴다. 모든 $y \in \mathbb{R}^2$에서 $G_v(y) = G(y - v)$이고 $A_{G_v}(y) = A_G(y - v)$이다. 따라서 $V(G_v) = V(G) + v$이다.

**안정 교점.** $m_x(F, G) > 0$인 $x \in \mathbb{R}^2$를 $F$와 $G$의 **안정 교점**(stable intersection point)이라 한다.

다음이 성립한다.

1. (한 점의 둘레) $x \in \mathbb{R}^2$라 하자. 다음을 만족하는 실수 $r_x > 0$이 있다. $0 < r \le r_x$인 모든 실수 $r$에 대하여 실수 $\delta > 0$이 있어, $\lVert v \rVert < \delta$인 모든 $v \in \mathbb{R}^2$에서
   $$
   \sum_{\lVert y - x \rVert < r} m_y(F, G_v) = m_x(F, G)
   $$
   이다. 합은 $\lVert y - x \rVert < r$이고 $m_y(F, G_v) > 0$인 $y$에 걸친 것이다.
2. (모든 안정 교점은 가까이에 있다) $x_1, \dots, x_k$가 $F$와 $G$의 안정 교점 전부라 하자($k \ge 0$). 모든 실수 $r > 0$에 대하여 실수 $\delta > 0$이 있어, $\lVert v \rVert < \delta$인 모든 $v$에서 $F$와 $G_v$의 안정 교점은 저마다 $x_1, \dots, x_k$ 가운데 하나와의 거리가 $r$보다 작다.
3. (거의 모든 방향에서 횡단) 유한 개의 직선이 있어, $v$가 그 직선들의 합집합에 들지 않으면 $V(F) \cap V(G_v)$의 모든 점은 $F$와 $G_v$의 횡단 교점이다. 모든 실수 $\delta > 0$에 대하여 $\lVert v \rVert < \delta$인 이런 $v$가 있다.
4. (자연수) $m_x(F, G)$는 $0$ 이상인 정수이다. 따라서 $F$의 차수가 $d$, $G$의 차수가 $e$이면 $F$와 $G$의 안정 교점은 $1$개 이상 $de$개 이하이다.
:::

:::english
Let $F$, $G$ be tropical polynomials in two variables with exponent sets $A$, $B$, and let $(d_b)_{b \in B}$ be the coefficients of $G$.

**Translates.** For $v \in \mathbb{R}^2$ let $G_v$ be the tropical polynomial with exponent set $B$ and coefficients $d_b - \langle b, v \rangle$. Then $G_v(y) = G(y - v)$ and $A_{G_v}(y) = A_G(y - v)$ for all $y \in \mathbb{R}^2$, so $V(G_v) = V(G) + v$.

**Stable intersection points.** A point $x \in \mathbb{R}^2$ with $m_x(F, G) > 0$ is called a **stable intersection point** of $F$ and $G$.

1. (Near one point) Let $x \in \mathbb{R}^2$. There is a real number $r_x > 0$ such that for every real $r$ with $0 < r \le r_x$ there is $\delta > 0$ with $\sum_{\lVert y - x \rVert < r} m_y(F, G_v) = m_x(F, G)$ for all $v \in \mathbb{R}^2$ with $\lVert v \rVert < \delta$. The sum is over the $y$ with $\lVert y - x \rVert < r$ and $m_y(F, G_v) > 0$.
2. (All stable intersection points stay near) Let $x_1, \dots, x_k$ be all stable intersection points of $F$ and $G$ ($k \ge 0$). For every real $r > 0$ there is $\delta > 0$ such that for all $v$ with $\lVert v \rVert < \delta$ each stable intersection point of $F$ and $G_v$ has distance less than $r$ from one of $x_1, \dots, x_k$.
3. (Transversal for almost all directions) There are finitely many lines such that, if $v$ is not in their union, every point of $V(F) \cap V(G_v)$ is a transversal intersection of $F$ and $G_v$. For every $\delta > 0$ there is such a $v$ with $\lVert v \rVert < \delta$.
4. (Integers) $m_x(F, G)$ is a nonnegative integer. Hence if $F$ has degree $d$ and $G$ has degree $e$, then $F$ and $G$ have at least $1$ and at most $de$ stable intersection points.
:::

## 직관

두 곡선이 반직선을 따라 겹치면 교점을 세기가 곤란합니다. 이럴 때 한 곡선을 아주 조금 밀어 봅니다. 겹친 부분은 나란히 떨어지고, 가로지르는 점 몇 개만 남습니다. 미는 방향을 바꾸면 남는 점도 조금 다른 자리에 생기지만, 다시 제자리로 돌리면 모두 정해진 몇 점으로 모입니다. 창문 두 장의 얼룩이 겹쳐 하나로 보일 때, 창문을 조금 밀면 몇 개가 겹쳐 있었는지 드러나는 것과 같습니다.

그 몇 점이 중복도가 양수인 점들입니다. (1)은 중복도가 $m$인 점이 밀었을 때 중복도의 합이 $m$인 점들로 갈라진다는 말입니다. 중복도는 넓이로 정했지만, (3)과 함께 보면 가까이에 생기는 횡단 교점을 센 수이기도 합니다. 그래서 자연수나 $0$이 됩니다.

한 점 가까이에서 두 곡선은 그 점에서 뻗어 나가는 변들만으로 이루어집니다. 이런 그림은 확대해도 모양이 같습니다. 그래서 $v$를 반으로 줄이면 갈라진 점들도 $x$ 쪽으로 반만큼 다가옵니다.

## 증명

:::idea
$x$ 가까이에서는 $F$와 $G$를 $x$에서 최솟값을 주는 항만 남긴 다항식으로 바꾸어도 된다. 바꾼 다항식에서는 교점 전체의 중복도의 합을 베주 정리로 알 수 있고, 교점이 원점에서 $\lVert v \rVert$의 상수배보다 멀지 않다.
:::

:::hint
$m_w > 0$이면 $w$는 $\langle \alpha, w \rangle = 0$, $\langle \beta, w \rangle = \langle \beta, v \rangle$ 꼴의 두 일차방정식으로 정해진다. $\alpha$와 $\beta$의 후보는 유한 개이다.
:::

:::proof
**옮긴 다항식.** $(d_b - \langle b, v \rangle) + \langle b, y \rangle = d_b + \langle b, y - v \rangle$에서 나온다.

**(1)** $A' = A_F(x)$, $B' = A_G(x)$라 하고, 지수 집합이 $A'$, $B'$이고 계수가 모두 $0$인 열대 다항식을 $F'$, $G'$이라 하자. 여러 변수의 열대 다항식의 (3)에 의해 $\varepsilon > 0$이 있어, $\lVert w \rVert < \varepsilon$이면
$$
\begin{aligned}
A_F(x + w) &= A_{F'}(w), \\
A_G(x + w) &= A_{G'}(w)
\end{aligned}
$$
이다. $r_x = \frac{\varepsilon}{2}$로 둔다. $\lVert w \rVert < r_x$이고 $\lVert v \rVert < r_x$이면 $\lVert w - v \rVert < \varepsilon$이므로
$$
\begin{aligned}
A_{G_v}(x + w) &= A_G(x + w - v) \\
&= A_{G'}(w - v) \\
&= A_{G'_v}(w)
\end{aligned}
$$
이고, 따라서 $m_{x+w}(F, G_v) = m_w(F', G'_v)$이다. 또 [[tropical-bezout-theorem|열대 베주 정리]]의 (1)을 $F'$과 $G'_v$에 쓰면
$$
\begin{aligned}
&\sum_{w} m_w(F', G'_v) \\
&\quad = M(\operatorname{conv} A', \operatorname{conv} B') \\
&\quad = m_x(F, G)
\end{aligned}
$$
이다. 이제 $m_w(F', G'_v) > 0$인 $w$가 모두 원점 가까이에 있음을 보이면 된다.

그런 $w$를 잡고 $A'' = A_{F'}(w)$, $B'' = A_{G'_v}(w)$라 하자. $\operatorname{Dir}(\operatorname{conv} A'')$은 $A''$의 두 원소의 차들이 생성하고, $B''$도 마찬가지이다([[polytope|다포체]]의 (3)의 (i)). [[linear-independence|일차독립]]인 $\alpha = a - a'$($a, a' \in A''$)과 $\beta = b - b'$($b, b' \in B''$)이 있다. 없다면 두 방향공간 가운데 하나가 $\{0\}$이거나 둘이 같은 직선이 되어 [[mixed-area|혼합 넓이]]의 (2)에 의해 $m_w(F', G'_v) = 0$이기 때문이다. $a$와 $a'$이 $F'$의 $w$에서 최솟값을 주고 $b$와 $b'$이 $G'_v$의 $w$에서 최솟값을 주므로
$$
\langle \alpha, w \rangle = 0, \quad \langle \beta, w \rangle = \langle \beta, v \rangle
$$
이다. $J(s, t) = (-t, s)$라 하면 첫 식에서 $w = \lambda J\alpha$인 실수 $\lambda$가 있다. $\langle \beta, J\alpha \rangle = \det(\alpha, \beta)$는 $0$이 아닌 정수이므로 절댓값이 $1$ 이상이고, 둘째 식과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에서 $|\lambda| \le |\langle \beta, v \rangle| \le \lVert \beta \rVert\,\lVert v \rVert$이다. $\lVert J\alpha \rVert = \lVert \alpha \rVert$이므로
$$
\lVert w \rVert \le \lVert \alpha \rVert\,\lVert \beta \rVert\,\lVert v \rVert
$$
이다. $A'$의 두 원소의 차 $\alpha$와 $B'$의 두 원소의 차 $\beta$ 전체에 걸친 $\lVert \alpha \rVert\,\lVert \beta \rVert$의 최댓값을 $C$라 하면 $\lVert w \rVert \le C\lVert v \rVert$이다.

$0 < r \le r_x$이면 $\delta = \frac{r}{C + 1}$로 둔다. $\lVert v \rVert < \delta$이면 $\lVert v \rVert < r_x$이고, $m_w(F', G'_v) > 0$인 $w$는 모두 $\lVert w \rVert < r$를 만족한다. 따라서 $\lVert w \rVert < r$에 걸친 $m_{x+w}(F, G_v)$의 합은 $m_x(F, G)$이다.

**(2)** $r > 0$이 주어졌다고 하자. $x_i$는 서로 다르므로, $r$와 모든 $r_{x_i}$ 이하이고 서로 다른 $x_i$, $x_j$에서 $\lVert x_i - x_j \rVert \ge 2r'$인 $r' > 0$을 잡을 수 있다. $r'$에 대하여 (1)이 주는 $\delta$를 $x_1, \dots, x_k$에서 하나씩 얻고, 그 가운데 가장 작은 것을 $\delta$라 하자($k = 0$이면 $\delta = 1$). $\lVert v \rVert < \delta$라 하자. $x_i$와의 거리가 $r'$보다 작은 점들의 집합은 둘씩 서로소이므로, 그 합집합에 드는 $y$에 걸친 $m_y(F, G_v)$의 합은 $m_{x_1}(F, G) + \cdots + m_{x_k}(F, G)$이다. 열대 베주 정리의 (1)에 의해 이것은 $M(\operatorname{conv} A, \operatorname{conv} B)$이다. $G_v$의 지수 집합도 $B$이므로 같은 정리에 의해 모든 $y$에 걸친 $m_y(F, G_v)$의 합도 이 수이다. 중복도는 $0$ 이상이므로 합집합의 밖에는 $m_y(F, G_v) > 0$인 $y$가 없다.

**(3)** $F$의 계수를 $(c_a)_{a \in A}$라 하자. $A$의 서로 다른 두 원소 $a$, $a'$마다 $c_a + \langle a, y \rangle = c_{a'} + \langle a', y \rangle$인 $y$의 집합은 직선이다. 이런 직선 전부의 합집합을 $L_F$라 하면 $V(F) \subseteq L_F$이다. $G$에서도 같은 방법으로 $L_G$를 정한다. $\dim \operatorname{conv} A_F(y) = 2$인 $y$는 유한 개이다. [[cells-of-a-tropical-polynomial|열대 다항식의 칸]]의 (4)의 (ii)에 의해 그 칸은 $\{y\}$이고, 같은 항목의 (2)에 의해 $F$의 칸은 유한 개이기 때문이다. $G$에서도 그렇다.

$y \in V(F) \cap V(G_v)$이고 $y$가 횡단 교점이 아니라 하자. $z = y - v$라 하면 $z \in V(G)$이고 $A_{G_v}(y) = A_G(z)$이다. 다음 셋 가운데 하나가 성립한다.

- $\dim \operatorname{conv} A_F(y) = 2$이다. $v = y - z \in y - L_G$이고, $y$는 유한 개의 점 가운데 하나이다. $y - L_G$는 유한 개의 직선의 합집합이다.
- $\dim \operatorname{conv} A_G(z) = 2$이다. $v \in L_F - z$이고, $z$는 유한 개의 점 가운데 하나이다.
- $\operatorname{conv} A_F(y)$와 $\operatorname{conv} A_G(z)$의 차원이 모두 $1$이고 방향공간이 같다. $A_F(y)$의 서로 다른 두 원소 $a$, $a'$과 $A_G(z)$의 서로 다른 두 원소 $b$, $b'$을 잡으면 $a - a' = s(b - b')$인 실수 $s \ne 0$이 있다. $\langle a - a', y \rangle = c_{a'} - c_a$이고 $\langle b - b', z \rangle = d_{b'} - d_b$이므로
  $$
  \begin{aligned}
  &\langle b - b', v \rangle \\
  &\quad = \tfrac{1}{s}(c_{a'} - c_a) - (d_{b'} - d_b)
  \end{aligned}
  $$
  이다. $a, a', b, b'$마다 이것은 $v$에 관한 직선 하나이다.

어느 경우에나 $v$는 $F$와 $G$로 정해지는 유한 개의 직선 가운데 하나에 있다. 마지막 문장을 보자. $0$이 아닌 벡터 $e$를 이 직선들 어느 것과도 평행하지 않게 잡는다. 직선마다 $se$가 그 위에 있는 실수 $s$는 많아야 하나이므로, $0 < s < \delta/\lVert e \rVert$인 $s$ 가운데 유한 개를 빼면 $v = se$가 조건을 만족한다.

**(4)** (1)에서 $r = r_x$로 얻은 $\delta$에 대하여, (3)에 의해 $\lVert v \rVert < \delta$이고 $V(F) \cap V(G_v)$의 모든 점이 횡단 교점인 $v$가 있다. 횡단 교점의 중복도는 자연수이므로(교점의 중복도의 (3)의 (ii)) (1)의 왼쪽은 $0$ 이상인 정수이다. 차수가 $d$, $e$이면 열대 베주 정리의 (2)에 의해 안정 교점의 중복도의 합은 $de$이고, 더하는 수는 모두 $1$ 이상이다.
:::

## 예시와 반례

:::example[겹친 반직선을 떼어 놓기]
$x = (s, t)$로 쓰고 $F = \min\{s, t, 0\}$, $G = \min\{s - 2, t, 0\}$이라 합시다. 두 곡선은 반직선 $\{(s, 0) : s \ge 2\}$를 함께 지납니다. 작은 $\eta > 0$에 대하여 $v = (0, \eta)$로 $G$를 위로 옮기면, $V(G_v)$의 마디는 $(2, \eta)$이고 여기에서 $(-1, -1)$ 방향으로 나가는 반직선이 $(2 - \eta, 0)$에서 $V(F)$와 만납니다. $v = (0, -\eta)$이면 마디 $(2, -\eta)$에서 위로 나가는 반직선이 $(2, 0)$에서 만납니다. 두 경우 모두 교점은 하나이고 $\eta$를 줄이면 $(2, 0)$에 다가갑니다. $(2, 0)$이 $F$와 $G$의 하나뿐인 안정 교점입니다.
:::

:::example[중복도 2 가 갈라지는 두 가지 방법]
$F = \min\{s, t, 0\}$과 $G = \min\{2s, t\}$는 원점에서 중복도 $2$로 만납니다. $\eta > 0$일 때 $v = (0, -\eta)$로 옮긴 직선 $t = 2s - \eta$는 $(\frac{\eta}{2}, 0)$에서만 만나고 중복도는 $2$입니다. $v = (0, \eta)$로 옮긴 직선 $t = 2s + \eta$는 $(0, \eta)$와 $(-\eta, -\eta)$에서 만나고 중복도는 모두 $1$입니다. 합은 $2$로 같습니다.
:::

:::counterexample[안정 교점만으로는 두 곡선이 만나는 점을 모두 알 수 없는 예]
첫 예에서 $(5, 0)$은 $V(F) \cap V(G)$의 점이지만 안정 교점이 아닙니다. $v = (0, \eta)$로 옮기면 이 점 가까이에는 교점이 없습니다. (1)이 $m_x(F, G) = 0$일 때 말하는 것이 이것입니다.
:::

## 확인 질문

:::check[두 곡선이 반직선을 따라 겹칠 때, (3)의 직선들 가운데 원점을 지나는 것이 있을까요?]
있습니다. 겹친 부분의 안쪽 점은 횡단 교점이 아닙니다. $v = 0$이 (3)의 직선들을 모두 벗어나면 (3)의 결론과 어긋나므로, 그 가운데 적어도 하나는 $0$을 지납니다.
:::

:::check[F 와 자기 자신의 안정 교점은 어디일까요?]
$\dim \operatorname{conv} A = 2$이면 $F$의 마디들입니다. $m_x(F, F) = 2\operatorname{vol}(\operatorname{conv} A_F(x))$가 양수인 것은 정확히 $x$가 마디일 때입니다. 변의 안쪽 점은 곡선을 조금 옮기면 가까이의 교점이 사라집니다.
:::
