---
title: 겹원뿔과 보통 위상
title_en: Order Intervals in Minkowski Space and the Standard Topology
aliases: [겹원뿔, 열린 겹원뿔, 닫힌 겹원뿔, 인과 다이아몬드, causal diamond, open diamond, order interval, double cone, Alexandrov topology]
kind: theorem
field: relativity
msc: ["83A05", "06F30"]
level: undergrad
summary: 두 점 사이에 인과 순서로 낀 점 전체는 콤팩트하고, 시간 순서로 낀 점 전체는 열린집합이며, 뒤의 것들은 보통 위상의 기저를 이룬다. 인과 순서와 시간 순서는 서로를 정하므로, 어느 한쪽을 두 방향으로 지키는 전단사는 다른 쪽도 지키고 위상동형사상이다.
requires: [minkowski-form, causal-vectors, reversed-cauchy-schwarz-inequality, subspaces-of-minkowski-space, causal-order, partial-order, order-preserving-map, convex-set, triangle-inequality-for-norm, norm-in-inner-product-space, continuity-of-maps-into-rn, continuous-map, closed-set, open-ball, topological-space, heine-borel-in-rn, compact-metric-closed-and-bounded, compact-space, basis-of-a-given-topology, continuity-criteria, preimage-and-set-operations, homeomorphism, injective-surjective-bijective, image-and-preimage]
proof: full
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "2.4절, 연속에 관한 설명과 식 (15), p.11"
    checked: original
    note: "출처는 (15)에서 두 점 사이의 열린 다이아몬드를 정하고, 이것들이 만드는 위상이 보통 위상과 같으며 따라서 원뿔을 두 방향으로 지키는 전단사가 위상동형사상이라고 적는다. 이 항목의 (2)와 (6)의 위상에 관한 부분이 이것이다. 출처는 다이아몬드를 부분기저로 쓰고 'easy to see' 라고만 적는데, 이 항목은 다이아몬드 전체가 기저라는 것을 공 안에 드는 다이아몬드를 적어 보인다. 출처의 (15)는 두 점의 순서를 가리지 않도록 두 교집합의 합집합으로 적혀 있다. (3)–(5)의 증명은 이 사이트가 쓴 것이다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/Causality/Basic.lean:123; PhyslibAlpha/Relativity/Causality/LightCone.lean:136, 198, 232"
    checked: original
    note: "출처의 causalDiamond 가 이 항목의 닫힌 겹원뿔이다. LightCone.lean:136 은 원점의 인과적 미래가 닫힌집합이라는 것, 198 은 성분의 어림, 232 는 콤팩트 집합 둘 사이의 다이아몬드가 콤팩트라는 것이다. (1)의 첫째 부분은 두 집합이 저마다 한 점일 때이고, 닫혀 있고 유계라는 것을 보이는 길도 같다."
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "5.2절, 식 (99)와 그 앞뒤의 설명, p.30–31"
    checked: original
    note: "같은 저자의 다른 글에 실린 같은 내용이다. 열린 다이아몬드가 보통 위상을 만든다는 것과 원뿔을 지키는 전단사가 위상동형사상이라는 것을 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]], 벡터의 종류와 미래 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 것이다. 인과 순서 $\preceq$, 시간 순서 $\ll$, 관계 $\sim_0$과 "두 방향으로 지킨다"는 [[causal-order|인과 순서와 시간 순서]]의 것이다. $\mathbb{R}^{1+n}$에는 유클리드 거리의 보통 위상을 준다.

**겹원뿔.** $x, y \in \mathbb{R}^{1+n}$에 대하여
$$
\begin{aligned}
[x, y] = \{&z \in \mathbb{R}^{1+n} : \\
&x \preceq z \text{이고 } z \preceq y\}, \\
D(x, y) = \{&z \in \mathbb{R}^{1+n} : \\
&x \ll z \text{이고 } z \ll y\}
\end{aligned}
$$
로 두고, 차례로 $x$와 $y$ 사이의 **닫힌 겹원뿔**과 **열린 겹원뿔**이라 한다.

1. (콤팩트와 열림) $[x, y]$는 [[compact-space|콤팩트]]이고 $D(x, y)$는 열린집합이다. $[x, y] \ne \emptyset$인 것은 정확히 $x \preceq y$일 때이고, $D(x, y) \ne \emptyset$인 것은 정확히 $x \ll y$일 때이다.
2. (보통 위상의 기저) $x \in \mathbb{R}^{1+n}$이고 $\delta > 0$이면
   $$
   \begin{aligned}
   &D(x - \delta e_0,\ x + \delta e_0) \\
   &\quad = \{z : \lVert \mathbf{z} - \mathbf{x} \rVert \\
   &\qquad\quad < \delta - |z_0 - x_0|\}
   \end{aligned}
   $$
   이고 이것은 $x$를 원소로 갖고 중심이 $x$이고 반지름이 $\delta$인 열린 공에 포함된다. 따라서 열린 겹원뿔 전체의 집합족은 $\mathbb{R}^{1+n}$의 보통 위상의 [[basis-of-a-given-topology|기저]]이다.
3. (빛꼴 쌍의 겹원뿔은 선분) $x \preceq y$라 하자. $[x, y]$의 어느 두 점도 $\preceq$로 비교 가능한 것은 정확히 $x \ll y$가 아닐 때이다. 이때 $[x, y]$는 $x$와 $y$를 잇는 [[convex-set|선분]]이다($x = y$이면 한 점이다).
4. (시간 순서가 인과 순서를 정한다) $x \preceq y$인 것은 정확히 $y \ll z$인 모든 $z \in \mathbb{R}^{1+n}$에서 $x \ll z$일 때이다.
5. (인과 순서가 시간 순서를 정한다) $x \ll y$인 것은 정확히 $x \preceq y$이고 $[x, y]$에 $\preceq$로 비교 가능하지 않은 두 점이 있을 때이다.
6. (순서를 지키는 전단사) $f : \mathbb{R}^{1+n} \to \mathbb{R}^{1+n}$이 전단사라 하자. $f$가 $\preceq$를 두 방향으로 지키는 것은 정확히 $\ll$을 두 방향으로 지킬 때이다. 이때 $f$는 $\sim_0$도 두 방향으로 지키고, 모든 $x$, $y$에서 $f([x, y]) = [f(x), f(y)]$, $f(D(x, y)) = D(f(x), f(y))$이며, $f$는 [[homeomorphism|위상동형사상]]이다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ and $q$ on $\mathbb{R}^{1+n}$ are those of Minkowski space, and types of vectors and future vectors are those of timelike, lightlike and spacelike vectors. The causal order $\preceq$, the chronological order $\ll$, the relation $\sim_0$ and "preserves in both directions" are those of the entry on causal and chronological order. $\mathbb{R}^{1+n}$ has the standard topology of the Euclidean metric.

**Double cones.** For $x, y \in \mathbb{R}^{1+n}$ put
$$
\begin{aligned}
[x, y] = \{&z \in \mathbb{R}^{1+n} : \\
&x \preceq z \text{ and } z \preceq y\}, \\
D(x, y) = \{&z \in \mathbb{R}^{1+n} : \\
&x \ll z \text{ and } z \ll y\},
\end{aligned}
$$
called respectively the **closed double cone** and the **open double cone** between $x$ and $y$.

1. (Compactness and openness) $[x, y]$ is compact and $D(x, y)$ is open. $[x, y] \ne \emptyset$ if and only if $x \preceq y$, and $D(x, y) \ne \emptyset$ if and only if $x \ll y$.
2. (A basis of the standard topology) If $x \in \mathbb{R}^{1+n}$ and $\delta > 0$, then
   $$
   \begin{aligned}
   &D(x - \delta e_0,\ x + \delta e_0) \\
   &\quad = \{z : \lVert \mathbf{z} - \mathbf{x} \rVert \\
   &\qquad\quad < \delta - |z_0 - x_0|\},
   \end{aligned}
   $$
   and this set contains $x$ and is contained in the open ball with centre $x$ and radius $\delta$. Hence the family of all open double cones is a basis of the standard topology of $\mathbb{R}^{1+n}$.
3. (The double cone of a lightlike pair is a segment) Let $x \preceq y$. Any two points of $[x, y]$ are comparable under $\preceq$ if and only if $x \ll y$ does not hold. In this case $[x, y]$ is the line segment joining $x$ and $y$ (a single point if $x = y$).
4. (The chronological order determines the causal order) $x \preceq y$ if and only if $x \ll z$ for every $z \in \mathbb{R}^{1+n}$ with $y \ll z$.
5. (The causal order determines the chronological order) $x \ll y$ if and only if $x \preceq y$ and $[x, y]$ contains two points that are not comparable under $\preceq$.
6. (Order-preserving bijections) Let $f : \mathbb{R}^{1+n} \to \mathbb{R}^{1+n}$ be a bijection. Then $f$ preserves $\preceq$ in both directions if and only if it preserves $\ll$ in both directions. In this case $f$ also preserves $\sim_0$ in both directions, $f([x, y]) = [f(x), f(y)]$ and $f(D(x, y)) = D(f(x), f(y))$ for all $x$ and $y$, and $f$ is a homeomorphism.
:::

## 직관

$x$에서 떠나 $y$에 도착하는 여행을 생각해 봅시다. 빛보다 빠를 수 없다면 도중에 들를 수 있는 점은 한정됩니다. $x$에서 위로 벌어지는 원뿔과 $y$에서 아래로 벌어지는 원뿔이 겹치는 곳이 그런 점들이고, 이것이 겹원뿔입니다. 공간이 1차원이면 마름모이고 2차원이고 두 점이 같은 자리의 이르고 늦은 점이면 밑면을 맞댄 두 원뿔입니다.

두 점의 시간이 빠듯하면 겹원뿔이 납작해집니다. 빛으로만 닿을 수 있는 두 점 사이에서는 들를 수 있는 점이 선분 위의 점뿐입니다. 여유가 조금이라도 있으면 가운데에서 왼쪽으로 비켜난 점과 오른쪽으로 비켜난 점을 잡을 수 있고, 이 두 점은 서로 견줄 수 없습니다. 그래서 순서만 보고도 "여유가 있는가"를 알아낼 수 있습니다. 이것이 (3)과 (5)입니다.

(2)는 가까움까지도 순서가 정한다는 말입니다. 거리를 재지 않아도, 어느 점이 어느 점에 영향을 줄 수 있는지만 알면 열린집합이 무엇인지 알 수 있습니다. 그래서 순서를 지키는 전단사는 연속이라고 가정하지 않아도 연속입니다.

## 증명

:::idea
겹원뿔은 원뿔 둘의 교집합이므로 닫힘과 열림은 원뿔의 것을 평행이동해서 얻는다. 위아래 꼭짓점을 $x \pm \delta e_0$으로 잡으면 겹원뿔이 반지름 $\delta$인 공 안에 든다. $y - x$가 시간꼴이면 그것에 직교하는 공간꼴 벡터로 가운데 점을 양쪽으로 벌려 비교할 수 없는 두 점을 만들고, 빛꼴이면 미래 벡터의 합이 빛꼴일 조건으로 사이의 점이 모두 선분 위에 있음을 본다. 그러면 두 순서가 서로를 정하고, 기저를 기저로 보내는 전단사는 위상동형사상이다.
:::

:::hint
$y - x$가 시간꼴일 때 $\frac{1}{2}(x + y)$에서 어느 쪽으로 움직여야 $x$의 미래와 $y$의 과거에 그대로 머물면서 서로 비교할 수 없는 두 점을 얻을까요?
:::

:::hint
(4)의 "거꾸로"에서는 $z = y + \varepsilon e_0$을 넣고 $\varepsilon$을 작게 해 보세요.
:::

:::proof
"인과의 ($k$)"는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], "순서의 ($k$)"는 [[causal-order|인과 순서와 시간 순서]]의 번호이다.

**(1)의 증명.** 인과의 (6)에 의해 미래 벡터 전체에 영벡터를 더한 집합 $C$는 닫힌집합이고 미래 시간꼴 벡터 전체의 집합 $C^{\circ}$은 열린집합이다. $z$에서의 값이 $z - x$인 함수와 $y - z$인 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3), (4)에 의해 연속이다. $[x, y]$는 이 두 함수에 의한 $C$의 [[image-and-preimage|역상]]의 교집합이므로 [[continuity-criteria|연속의 판정]]의 (1)과 [[closed-set|위상공간의 닫힌집합]]의 (2)에 의해 닫힌집합이다. $D(x, y)$는 $C^{\circ}$의 역상 둘의 교집합이므로 [[continuous-map|연속의 정의]]와 [[topological-space|위상의 조건]]에 의해 열린집합이다.

$z \in [x, y]$이면 순서의 (1)에 의해 $0 \le z_0 - x_0 \le y_0 - x_0$이고 $\lVert \mathbf{z} - \mathbf{x} \rVert \le z_0 - x_0 \le y_0 - x_0$이다. $z - x = (z_0 - x_0)e_0 + (0, \mathbf{z} - \mathbf{x})$이므로 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)과 [[norm-in-inner-product-space|내적공간의 노름]]의 (3)에 의해
$$
\begin{aligned}
\lVert z - x \rVert &\le |z_0 - x_0| + \lVert \mathbf{z} - \mathbf{x} \rVert \\
&\le 2(y_0 - x_0)
\end{aligned}
$$
이다. 따라서 $[x, y]$는 비어 있거나 중심이 $x$이고 반지름이 $2(y_0 - x_0) + 1$인 열린 공에 포함되어 [[compact-metric-closed-and-bounded|유계]]이고, [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 콤팩트이다.

$z \in [x, y]$이면 추이성에 의해 $x \preceq y$이고, $x \preceq y$이면 $x \in [x, y]$이다. $z \in D(x, y)$이면 순서의 (2)에 의해 $x \ll y$이다. $x \ll y$이면 $z = \frac{1}{2}(x + y)$에 대하여 $z - x = y - z = \frac{1}{2}(y - x)$이고 이것은 인과의 (3)에 의해 미래 시간꼴이므로 $z \in D(x, y)$이다.

**(2)의 증명.** $x - \delta e_0$과 $x + \delta e_0$의 시간 성분은 $x_0 - \delta$, $x_0 + \delta$이고 공간 성분은 $\mathbf{x}$이다. 순서의 (1)에 의해 $z \in D(x - \delta e_0, x + \delta e_0)$인 것은 정확히 $\lVert \mathbf{z} - \mathbf{x} \rVert$가 $\delta + (z_0 - x_0)$과 $\delta - (z_0 - x_0)$보다 모두 작을 때이다. 두 수 가운데 크지 않은 것이 $\delta - |z_0 - x_0|$이므로 등식을 얻는다. $z = x$는 $0 < \delta$이므로 이 집합에 든다. $z$가 이 집합에 들면 (1)의 증명에서와 같이
$$
\begin{aligned}
\lVert z - x \rVert &\le |z_0 - x_0| + \lVert \mathbf{z} - \mathbf{x} \rVert \\
&< \delta
\end{aligned}
$$
이므로 $z$는 중심이 $x$이고 반지름이 $\delta$인 [[open-ball|열린 공]]에 든다.

(1)에 의해 열린 겹원뿔은 모두 열린집합이다. $U$가 열린집합이고 $x \in U$이면 중심이 $x$이고 반지름이 $\delta$인 열린 공이 $U$에 포함되는 $\delta > 0$이 있고, $D(x - \delta e_0, x + \delta e_0)$은 $x$를 원소로 갖고 $U$에 포함된다. [[basis-of-a-given-topology|주어진 위상의 기저 판정]]의 (1)에 의해 열린 겹원뿔 전체는 보통 위상의 기저이다.

**(3)의 증명.** $x \preceq y$이고 $u = y - x$라 하자.

*$x \ll y$인 경우.* $u$는 미래 시간꼴이다. [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 (4)에 의해 $\dim u^{\perp} = n \ge 1$이므로 $w \in u^{\perp}$, $w \ne 0$인 $w$가 있고, [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 (2)에 의해 $w$는 공간꼴이다. $\varepsilon > 0$을 $4\varepsilon^2 q(w) < -q(u)$가 되게 잡는다. 민코프스키 공간의 (3)에 의해
$$
\begin{aligned}
q\bigl(\tfrac{1}{2}u \pm \varepsilon w\bigr) &= \tfrac{1}{4}q(u) + \varepsilon^2 q(w) \\
&< 0
\end{aligned}
$$
이므로 $\frac{1}{2}u \pm \varepsilon w$는 둘 다 시간꼴이다. $\eta(u, \frac{1}{2}u \pm \varepsilon w) = \frac{1}{2}q(u) < 0$이고 $u$가 미래 벡터이므로 역 코시–슈바르츠 부등식의 (1)의 (ii)에 의해 둘 다 미래 벡터이다. $m = \frac{1}{2}(x + y)$라 하고 $z = m + \varepsilon w$, $z' = m - \varepsilon w$로 두면
$$
\begin{aligned}
z - x &= y - z' = \tfrac{1}{2}u + \varepsilon w, \\
z' - x &= y - z = \tfrac{1}{2}u - \varepsilon w
\end{aligned}
$$
이므로 $z, z' \in [x, y]$이다. $z - z' = 2\varepsilon w$는 공간꼴이므로 순서의 (3)의 (ii)에 의해 $z$, $z'$은 비교 가능하지 않다.

*$x \ll y$가 아닌 경우.* $u = 0$이거나 $u$는 미래 빛꼴이다. 먼저 $[x, y]$가 $x$와 $y$를 잇는 선분 $\{x + tu : 0 \le t \le 1\}$임을 보이자. $0 \le t \le 1$이면 $tu$와 $(1 - t)u$는 저마다 $0$이거나 미래 벡터이므로 $x + tu \in [x, y]$이다. 거꾸로 $z \in [x, y]$이고 $a = z - x$, $b = y - z$라 하면 $a + b = u$이다. $a = 0$이면 $z = x$이고 $b = 0$이면 $z = y = x + u$이다. 둘 다 $0$이 아니면 둘 다 미래 벡터이므로 인과의 (4)에 의해 $u$는 미래 벡터이고, 따라서 빛꼴이며, 같은 번호에 의해 $b = ca$인 실수 $c > 0$이 있다. 그러면 $u = (1 + c)a$이므로 $z = x + \frac{1}{1 + c}u$이고 $0 < \frac{1}{1 + c} < 1$이다. 끝으로 $0 \le s \le t \le 1$이면 $(x + tu) - (x + su) = (t - s)u$는 $0$이거나 미래 벡터이므로 $x + su \preceq x + tu$이다. 곧 $[x, y]$의 어느 두 점도 비교 가능하다.

**(4)의 증명.** $x \preceq y$이고 $y \ll z$이면 순서의 (2)의 (iii)에 의해 $x \ll z$이다. 거꾸로 $y \ll z$인 모든 $z$에서 $x \ll z$라 하자. $\varepsilon > 0$이면 $y \ll y + \varepsilon e_0$이므로 $x \ll y + \varepsilon e_0$이고, 순서의 (1)에 의해 $\lVert \mathbf{y} - \mathbf{x} \rVert < y_0 - x_0 + \varepsilon$이다. 이것이 모든 $\varepsilon > 0$에서 성립하므로 $\lVert \mathbf{y} - \mathbf{x} \rVert \le y_0 - x_0$이다. 아니라면 둘의 차를 $\varepsilon$으로 잡아 어긋난다. 따라서 $x \preceq y$이다.

**(5)의 증명.** $x \ll y$이면 $x \preceq y$이므로 (3)에 의해 $[x, y]$에 비교 가능하지 않은 두 점이 있다. 거꾸로 $x \preceq y$이고 그런 두 점이 있으면 (3)에 의해 $x \ll y$이다.

**(6)의 증명.** $f$가 $\preceq$를 두 방향으로 지킨다고 하자. 곧 $f$는 $(\mathbb{R}^{1+n}, \preceq)$에서 자신으로의 [[order-preserving-map|순서동형사상]]이다. $z \in [x, y]$인 것은 정확히 $f(z) \in [f(x), f(y)]$일 때이고 $f$는 전사이므로 $f([x, y]) = [f(x), f(y)]$이다. 또 두 점이 비교 가능한 것은 정확히 두 점의 상이 비교 가능할 때이다. 따라서 $[x, y]$에 비교 가능하지 않은 두 점이 있는 것은 정확히 $[f(x), f(y)]$에 그런 두 점이 있을 때이고, (5)에 의해 $x \ll y$인 것은 정확히 $f(x) \ll f(y)$일 때이다.

$f$가 $\ll$을 두 방향으로 지킨다고 하자. $f$는 전사이므로, $f(y) \ll w$인 모든 $w$에서 $f(x) \ll w$라는 것은 $f(y) \ll f(z)$인 모든 $z$에서 $f(x) \ll f(z)$라는 것이고, 이것은 $y \ll z$인 모든 $z$에서 $x \ll z$라는 것과 같다. (4)에 의해 $x \preceq y$인 것은 정확히 $f(x) \preceq f(y)$일 때이다.

이제 $f$가 두 순서를 모두 두 방향으로 지킨다고 하자. 순서의 (3)의 (i)은 $\sim_0$을 $\preceq$와 $\ll$만으로 적으므로 $f$는 $\sim_0$도 두 방향으로 지킨다. $[x, y]$에서와 같은 까닭으로 $f(D(x, y)) = D(f(x), f(y))$이다. $g$를 $f$의 역함수라 하면 $g$도 두 순서를 두 방향으로 지키므로 $g(D(x, y)) = D(g(x), g(y))$이다. [[preimage-and-set-operations|역상과 집합의 연산]]의 (6)의 (ii)에 의해 $f$에 의한 $D(x, y)$의 역상은 $g(D(x, y))$이고 이것은 (1)에 의해 열린집합이다. 열린 겹원뿔 전체는 보통 위상의 기저이므로 연속의 판정의 (4)의 (i)에 의해 $f$는 연속이다. $f$와 $g$를 바꾸면 $g$도 연속이므로 $f$는 위상동형사상이다.
:::

## 예시와 반례

:::example[공간이 1차원일 때의 마름모]
$n = 1$에서 $[(0, 0), (2, 0)]$은 $|z_1| \le z_0$이고 $|z_1| \le 2 - z_0$인 점 전체, 곧 꼭짓점이 $(0, 0)$, $(1, 1)$, $(2, 0)$, $(1, -1)$인 마름모입니다. $(1, 1)$과 $(1, -1)$은 차가 $(0, 2)$이므로 비교할 수 없습니다. 한편 $[(0, 0), (2, 2)]$는 두 점을 잇는 선분입니다. $|z_1| \le z_0$이고 $|2 - z_1| \le 2 - z_0$이면 $z_1 \le z_0$이고 $z_0 \le z_1$이기 때문입니다.
:::

:::example[가운데 점을 벌리는 계산]
$n = 2$에서 $x = 0$, $y = (5, 3, 0)$이면 $u = (5, 3, 0)$이고 $q(u) = -16$입니다. $w = (3, 5, 0)$은 $\eta(u, w) = -15 + 15 = 0$을 만족하고 $q(w) = 16$입니다. 증명의 조건은 $4\varepsilon^2 \cdot 16 < 16$, 곧 $\varepsilon < \frac{1}{2}$입니다. $\varepsilon = \frac{1}{4}$이면 두 점은 $\left(\frac{13}{4}, \frac{11}{4}, 0\right)$과 $\left(\frac{7}{4}, \frac{1}{4}, 0\right)$이고, 시각이 달라도 비교할 수 없습니다. 두 점 사이의 거리 $\frac{10}{4}$가 시각의 차 $\frac{6}{4}$보다 큽니다.
:::

:::counterexample[닫힌 겹원뿔은 비어 있지 않은데 열린 겹원뿔은 비어 있는 두 점]
$x \preceq y$이지만 $x \ll y$가 아니면 $[x, y]$는 비어 있지 않은데 $D(x, y)$는 공집합입니다. 닫힌 겹원뿔은 열린 겹원뿔의 점에 경계를 붙인 것이라고 생각하기 쉽지만, 빛으로 이어진 두 점에서는 붙일 안쪽이 없습니다. 예컨대 $[0, e_0 + e_1]$은 선분이고 $D(0, e_0 + e_1) = \emptyset$입니다.
:::

:::counterexample[인과 순서를 한 방향으로만 지키는 전단사]
$f(x) = (2x_0, \mathbf{x})$는 전단사이고, $\lVert \mathbf{y} - \mathbf{x} \rVert \le y_0 - x_0$이면 $\lVert \mathbf{y} - \mathbf{x} \rVert \le 2(y_0 - x_0)$이므로 $x \preceq y$이면 $f(x) \preceq f(y)$입니다. 거꾸로는 성립하지 않습니다. $x = 0$이고 $y = (1, 2)$($n = 1$)이면 $f(y) = (2, 2)$여서 $f(x) \preceq f(y)$이지만 $x \preceq y$가 아닙니다. 이 $f$는 $\sim_0$도 지키지 않습니다. $0 \sim_0 (1, 1)$이지만 $f((1, 1)) = (2, 1)$은 시간꼴입니다. (6)은 두 방향을 모두 요구합니다.
:::

## 확인 질문

:::check[$x \ll y$일 때 $D(x, y)$의 점을 시간 순서로 늘 견줄 수 있을까?]
아닙니다. (3)의 증명에서 만든 두 점 $z$, $z'$에서는 $x$에서 온 차와 $y$까지 남은 차가 모두 미래 시간꼴이므로 두 점은 $D(x, y)$에도 듭니다. 이 두 점은 $\preceq$로도 비교할 수 없으므로 $\ll$로도 견줄 수 없습니다.
:::

:::check[공간꼴 벡터만큼 떨어진 두 점 $x$, $y$의 $[x, y]$는 무엇일까?]
공집합입니다. (1)에 의해 $[x, y]$에 점이 있으면 $x \preceq y$인데, 차가 공간꼴이면 비교할 수 없기 때문입니다. $[y, x]$도 공집합입니다.
:::
