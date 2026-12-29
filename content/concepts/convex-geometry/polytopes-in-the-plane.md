---
title: 볼록다각형
title_en: Convex Polygons
aliases: [2차원 다포체, 볼록다각형의 꼭짓점과 변, 볼록다각형에서 삼각형 떼어 내기, convex polygon, two-dimensional polytope, cutting off a triangle]
kind: proposition
field: convex-geometry
msc: ["52B05", "52A10"]
level: undergrad
summary: "2차원 다포체를 볼록다각형이라 한다. 볼록다각형의 꼭짓점과 모서리의 수는 같고 3 이상이며, 꼭짓점마다 모서리가 정확히 둘 만난다. 꼭짓점이 넷 이상이면 한 꼭짓점과 그 두 이웃이 만드는 삼각형을 떼어 내어 꼭짓점이 하나 적은 볼록다각형을 얻는다. 이때 상대 내부와 경계가 두 조각에 나뉘는 방식을 정확히 적는다."
requires: [standard-inner-product, polytope, face-of-a-polytope, relative-interior-of-a-polytope, convex-hull-of-a-set, facets-of-a-polytope, double-counting, faces-by-active-inequalities, dimension-of-subspace, extreme-point, direction-space-of-a-convex-set, linear-independence, number-of-elements-is-unique]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, 'Faces' 의 목록, p.83"
    checked: original
    note: "출처의 목록은 모든 차원의 다포체에 대한 것이고, 이 항목은 그 가운데 면이 facet 들의 교집합이라는 것과 면의 vertex 에 관한 것을 2차원에서 쓴다. 출처는 목록의 사실들을 증명 없이 적는다."
  - ref: afp-polytopes-and-pick
    loc: "pick_split_path_union_main, Pick.thy:145"
    checked: original
    note: "형식 증명은 볼록이 아니어도 되는 단순 다각형을 꺾은선으로 둘로 나누고, 세 다각형 가운데 둘에서 픽의 공식이 성립하면 나머지에서도 성립한다는 것을 보인다. 이 항목의 (3)과 (4)는 볼록다각형을 한 꼭짓점의 두 이웃을 잇는 선분으로 나누는 경우이며, 격자점은 말하지 않고 나누는 방식만 적는다."
  - ref: gallier-convex-sets
    loc: "7.4 절 첫머리, p.130"
    checked: original
    note: "출처는 d = 2 이면 다포체가 다각형이고 꼭짓점의 수와 모서리의 수가 같다고 증명 없이 적는다. (1)의 (ii)의 앞부분이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]을 준다. [[polytope|다포체]], 면과 꼭짓점과 모서리([[face-of-a-polytope|다포체의 면]]), 상대 내부 $\operatorname{relint}$([[relative-interior-of-a-polytope|다포체의 상대 내부]])는 각 항목의 것이다. $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]], $\operatorname{ext} P$는 $P$의 꼭짓점 전체의 집합이다.

**볼록다각형.** $2$차원 다포체를 **볼록다각형**(convex polygon)이라 한다. $P \subseteq \mathbb{R}^2$이면 $\operatorname{relint} P = \operatorname{Int} P$이다. 볼록다각형 $P$에 대하여 $P - \operatorname{relint} P$를 이 항목에서 $\operatorname{bd} P$로 쓴다.

다음이 성립한다. $P \subseteq \mathbb{R}^n$은 볼록다각형이다.

1. (꼭짓점과 모서리)
   - (i) $P$의 모서리는 $P$의 패싯과 같다. 모서리마다 꼭짓점이 정확히 둘 들고, 그 둘을 $x$, $y$라 하면 모서리는 $\operatorname{conv}\{x, y\}$이다. 꼭짓점마다 그것을 품는 모서리가 정확히 둘 있다.
   - (ii) $P$의 모서리의 수와 꼭짓점의 수는 같고 $3$ 이상이다.
   - (iii) 서로 다른 두 모서리의 교집합은 공집합이거나 한 꼭짓점으로 된 집합이다.
   - (iv) $\operatorname{bd} P$는 $P$의 모서리 전부의 합집합이다.
2. (꼭짓점에서 본 다각형) $v$가 $P$의 꼭짓점이고 $v$를 품는 두 모서리가 $\operatorname{conv}\{v, u\}$, $\operatorname{conv}\{v, w\}$라 하자($u$, $w$는 $v$와 다른 꼭짓점이다). 그러면 $u \ne w$이고 $u - v$, $w - v$는 일차독립이다. 모든 $x \in P$는 $s, t \ge 0$인 실수 $s$, $t$로 $x = v + s(u - v) + t(w - v)$로 쓰인다.
3. (삼각형 떼어 내기) (2)에서 $P$의 꼭짓점이 $4$개 이상이라 하고
   $$
   \begin{aligned}
   P_1 &= \operatorname{conv}\{u, v, w\}, \\
   P_2 &= \operatorname{conv}(\operatorname{ext} P - \{v\}), \\
   D &= \operatorname{conv}\{u, w\}
   \end{aligned}
   $$
   로 두자.
   - (i) $P_1$과 $P_2$는 볼록다각형이고 $\operatorname{ext} P_1 = \{u, v, w\}$, $\operatorname{ext} P_2 = \operatorname{ext} P - \{v\}$이다.
   - (ii) $P = P_1 \cup P_2$이고 $P_1 \cap P_2 = D$이다.
   - (iii) $D$는 $P$의 모서리가 아니다. $P_1$의 모서리는 $\operatorname{conv}\{v, u\}$, $\operatorname{conv}\{v, w\}$, $D$이고, $P_2$의 모서리는 $D$와, $v$를 품지 않는 $P$의 모서리 전부이다.
4. (안쪽과 경계가 나뉘는 방식) (3)에서 $D^\circ = D - \{u, w\}$로 두면
   $$
   \begin{aligned}
   &\operatorname{relint} P \\
   &\quad = \operatorname{relint} P_1 \cup \operatorname{relint} P_2 \cup D^\circ, \\
   &\operatorname{bd} P = (\operatorname{bd} P_1 - D^\circ) \\
   &\qquad\qquad \cup (\operatorname{bd} P_2 - D^\circ)
   \end{aligned}
   $$
   이다. 첫 식의 세 집합은 둘씩 서로소이고, 둘째 식의 두 집합의 교집합은 $\{u, w\}$이다. 또 $D \subseteq \operatorname{bd} P_1$이고 $D \subseteq \operatorname{bd} P_2$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product. Polytopes, faces, vertices and edges, and the relative interior $\operatorname{relint}$ are those of the respective entries. $\operatorname{conv}$ is the convex hull and $\operatorname{ext} P$ is the set of all vertices of $P$.

**Convex polygons.** A $2$-dimensional polytope is called a **convex polygon**. If $P \subseteq \mathbb{R}^2$, then $\operatorname{relint} P = \operatorname{Int} P$. For a convex polygon $P$, the set $P - \operatorname{relint} P$ is written $\operatorname{bd} P$ in this entry.

The following hold. $P \subseteq \mathbb{R}^n$ is a convex polygon.

1. (Vertices and edges)
   - (i) The edges of $P$ are the same as the facets of $P$. Each edge contains exactly two vertices, and if they are $x$, $y$, the edge is $\operatorname{conv}\{x, y\}$. Each vertex is contained in exactly two edges.
   - (ii) The number of edges of $P$ equals the number of vertices and is at least $3$.
   - (iii) The intersection of two different edges is empty or a set consisting of one vertex.
   - (iv) $\operatorname{bd} P$ is the union of all edges of $P$.
2. (The polygon seen from a vertex) Let $v$ be a vertex of $P$ and let the two edges containing $v$ be $\operatorname{conv}\{v, u\}$ and $\operatorname{conv}\{v, w\}$, where $u$, $w$ are vertices different from $v$. Then $u \ne w$, and $u - v$, $w - v$ are linearly independent. Every $x \in P$ can be written $x = v + s(u - v) + t(w - v)$ with real numbers $s, t \ge 0$.
3. (Cutting off a triangle) In (2) suppose $P$ has at least $4$ vertices, and put $P_1 = \operatorname{conv}\{u, v, w\}$, $P_2 = \operatorname{conv}(\operatorname{ext} P - \{v\})$, $D = \operatorname{conv}\{u, w\}$.
   - (i) $P_1$ and $P_2$ are convex polygons, $\operatorname{ext} P_1 = \{u, v, w\}$ and $\operatorname{ext} P_2 = \operatorname{ext} P - \{v\}$.
   - (ii) $P = P_1 \cup P_2$ and $P_1 \cap P_2 = D$.
   - (iii) $D$ is not an edge of $P$. The edges of $P_1$ are $\operatorname{conv}\{v, u\}$, $\operatorname{conv}\{v, w\}$ and $D$, and the edges of $P_2$ are $D$ and all edges of $P$ not containing $v$.
4. (How the inside and the boundary are divided) In (3) put $D^\circ = D - \{u, w\}$. Then $\operatorname{relint} P = \operatorname{relint} P_1 \cup \operatorname{relint} P_2 \cup D^\circ$ and $\operatorname{bd} P = (\operatorname{bd} P_1 - D^\circ) \cup (\operatorname{bd} P_2 - D^\circ)$. The three sets in the first equation are pairwise disjoint, and the intersection of the two sets in the second is $\{u, w\}$. Moreover $D \subseteq \operatorname{bd} P_1$ and $D \subseteq \operatorname{bd} P_2$.
:::

## 직관

볼록다각형 모양의 종이에서 꼭짓점 $v$를 하나 고르고, $v$의 두 이웃 $u$와 $w$를 잇는 선분을 따라 가위로 자릅니다. 삼각형 하나가 떨어져 나가고, 꼭짓점이 하나 적은 볼록다각형이 남습니다. 이것을 되풀이하면 언젠가 삼각형만 남습니다. 볼록다각형에 관한 사실을 꼭짓점의 수에 대한 귀납법으로 증명할 때 쓰는 방법입니다.

자른 자리 $D$는 원래 다각형의 변이 아니었습니다. 두 끝점을 빼면 $D$의 점은 원래 다각형의 안쪽에 있던 점인데, 자르고 나면 두 조각 모두의 경계에 놓입니다. 넓이를 잴 때는 선분 하나가 두 번 나와도 상관이 없지만, 점을 셀 때는 이것을 빠뜨리면 답이 틀립니다. (4)는 안쪽의 점과 경계의 점이 어디로 가는지를 한 점도 빠뜨리지 않고 적은 것입니다.

(1)의 (ii)는 눈으로 보면 분명하지만, 변을 따라 한 바퀴 돌면 출발점으로 돌아온다는 말로 증명하려면 "한 바퀴"를 먼저 정해야 합니다. 여기에서는 꼭짓점과 그것을 품는 변의 짝을 두 가지로 셉니다. 꼭짓점 쪽에서 세든 변 쪽에서 세든 하나마다 둘입니다.

## 증명

:::idea
볼록다각형에서는 모서리가 패싯이고 꼭짓점이 차원이 둘 작은 면이므로, 패싯에 관한 정리가 (1)을 준다. (2)–(4)에서는 $v$를 원점, $u - v$와 $w - v$를 두 축으로 삼은 좌표 $s$, $t$를 쓴다. 선분 $D$를 지나는 직선은 $s + t = 1$이고, $v$는 $s + t = 0$인 점이며, $u$, $v$, $w$가 아닌 꼭짓점에서는 $s + t > 1$이다.
:::

:::hint
(2)에서 $\operatorname{conv}\{v, u\} = \operatorname{Fc}_P(a)$라 하면 $\langle a, x \rangle$는 $v$와 $u$에서 가장 크고 $w$에서는 더 작습니다. 이 식을 $x = v + s(u - v) + t(w - v)$에 넣으면 $t$의 부호가 나옵니다.
:::

:::hint
(3)에서 $u$, $v$, $w$가 아닌 꼭짓점 $y$가 $s + t \le 1$을 만족하면 $y$는 $u$, $v$, $w$의 볼록 결합입니다. 극점에 대해 이것이 가능한지 봅니다.
:::

:::proof
$P \subseteq \mathbb{R}^2$이면 $\dim P = 2$이므로 다포체의 상대 내부의 (3)에 의해 $\operatorname{relint} P = \operatorname{Int} P$이다.

**(1)의 증명.** (i) 모서리와 패싯은 둘 다 차원이 $1 = \dim P - 1$인 면이다. 모서리 $E$는 $1$차원 다포체이므로 다포체의 (2)에 의해 극점이 정확히 둘이고 그 볼록 껍질이다. 다포체의 면의 (1)의 (ii)에 의해 $\operatorname{ext} E = E \cap \operatorname{ext} P$이므로 이 둘이 $E$에 드는 꼭짓점 전부이다. 꼭짓점은 차원이 $0 = \dim P - 2$인 면이므로 [[facets-of-a-polytope|패싯]]의 (4)의 (i)에 의해 정확히 두 모서리에 든다.

(ii) 다포체의 (3)의 (ii)에 의해 $|\operatorname{ext} P| \ge 3$이다. 꼭짓점 $x$와 $x$를 품는 모서리 $E$의 순서쌍 $(x, E)$ 전체를 세면, 꼭짓점마다 둘이고 모서리마다 둘이다. [[double-counting|두 가지로 세기]]의 (5)에 의해 꼭짓점의 수의 두 배와 모서리의 수의 두 배가 같다.

(iii) 두 모서리 $E \ne E'$의 교집합은 [[faces-by-active-inequalities|등호로 정하는 면]]의 (3)의 (i)에 의해 $P$의 면이다. $E \cap E' = E$이면 $E \subseteq E'$이고 차원이 같으므로 같은 항목의 (4)에 의해 $E = E'$이 되어 어긋난다. 따라서 $E \cap E'$은 $E$에 포함되고 $E$와 다른 면이고, 같은 (4)에 의해 차원이 $1$보다 작다. 곧 공집합이거나 꼭짓점이다.

(iv) $\operatorname{bd} P$는 상대 내부의 정의에 의해 진면의 합집합이다. 진면은 꼭짓점이거나 모서리이고, 꼭짓점은 모서리에 든다.

**(2)의 증명.** $E_1 = \operatorname{conv}\{v, u\} = \operatorname{Fc}_P(a_1)$, $E_2 = \operatorname{conv}\{v, w\} = \operatorname{Fc}_P(a_2)$인 $a_1, a_2 \in \mathbb{R}^n$을 잡는다. $E_1 \ne E_2$이므로 $u \ne w$이다. (1)의 (i)에 의해 $E_1$에 드는 꼭짓점은 $v$, $u$뿐이므로 $w \notin E_1$이고, 같은 까닭으로 $u \notin E_2$이다. 따라서
$$
\begin{aligned}
\langle a_1, u - v \rangle &= 0, \\
p_1 &= \langle a_1, w - v \rangle < 0, \\
\langle a_2, w - v \rangle &= 0, \\
p_2 &= \langle a_2, u - v \rangle < 0
\end{aligned}
$$
이다. 이 네 식을 (가)라 하자. $s(u - v) + t(w - v) = 0$이면 $a_1$, $a_2$와의 내적에서 $tp_1 = 0$, $sp_2 = 0$이므로 $s = t = 0$이다. 곧 두 벡터는 일차독립이다. 두 벡터는 $\operatorname{Dir} P$의 원소이고 $\dim P = 2$이므로 [[dimension-of-subspace|부분공간의 차원]]의 4와 5에 의해 $\operatorname{Dir} P$의 기저이다. $x \in P$이면 $x - v \in \operatorname{Dir} P$이므로 $x = v + s(u - v) + t(w - v)$인 실수 $s$, $t$가 하나씩 정해진다. $\langle a_1, x - v \rangle = tp_1 \le 0$이고 $\langle a_2, x - v \rangle = sp_2 \le 0$이므로 $s, t \ge 0$이다.

**(3)과 (4)의 준비.** $x \in P$에서 (2)의 $s$, $t$를 $s(x)$, $t(x)$로 쓰고 $g(x) = s(x) + t(x)$로 둔다. $c = p_2^{-1}a_2 + p_1^{-1}a_1$로 두면 (가)에 의해
$$
g(x) = \langle c, x - v \rangle
$$
이다. $g(v) = 0$, $g(u) = g(w) = 1$이다. 볼록 결합에서 $s$, $t$, $g$의 값은 같은 계수로 섞인다. 두 가지를 보인다.

(나) *$x \in P$이고 $g(x) \le 1$이면 $x \in P_1$이고, $x \in P_1$이면 $g(x) \le 1$이다. $x \in P_1$이고 $g(x) = 1$이면 $x \in D$이다.* 앞의 것은 $x = (1 - s(x) - t(x))v + s(x)u + t(x)w$가 볼록 결합이기 때문이다. $x \in P_1$이면 $g(x)$는 $0$, $1$, $1$의 볼록 결합이므로 $1$ 이하이다. $g(x) = 1$이면 이 식에서 $v$의 계수가 $0$이다.

(다) *$y \in \operatorname{ext} P$이고 $y$가 $u$, $v$, $w$와 다르면 $g(y) > 1$이다.* $g(y) \le 1$이면 (나)의 식에 의해 $y$는 $P$의 점 $u$, $v$, $w$의 볼록 결합이다. 계수가 양수인 것이 있으므로 [[extreme-point|극점]]의 (3)에 의해 $y$는 $u$, $v$, $w$ 가운데 하나가 되어 어긋난다.

(다)에 의해 $\operatorname{ext} P - \{v\}$의 모든 점에서 $g \ge 1$이므로 $P_2$의 모든 점에서 $g \ge 1$이다. 꼭짓점이 $4$개 이상이므로 (다)의 $y$가 하나 이상 있다.

**(3)의 증명.** (i) 다포체의 (3)의 (i)에 의해 $\operatorname{Dir} P_1 = \operatorname{span}(u - v, w - v)$이므로 $\dim P_1 = 2$이다. 다포체의 (1)의 (ii)와 (3)의 (ii)에 의해 $\operatorname{ext} P_1$은 $\{u, v, w\}$의 부분집합이고 원소가 $3$개 이상이므로 $\{u, v, w\}$이다. $\operatorname{ext} P_2 \subseteq \operatorname{ext} P - \{v\}$도 다포체의 (1)의 (ii)이다. 거꾸로 $y \in \operatorname{ext} P - \{v\}$이면 $y \in P_2 \subseteq P$이고, $P$에서 극점의 조건을 만족하는 점은 그것을 품는 볼록한 부분집합에서도 조건을 만족하므로 $y \in \operatorname{ext} P_2$이다. $P_2$는 극점이 $3$개 이상이므로 다포체의 (2)에 의해 차원이 $0$도 $1$도 아니다. $P_2 \subseteq P$이므로 [[direction-space-of-a-convex-set|방향공간과 차원]]의 (2)의 (i)에 의해 $\dim P_2 = 2$이다.

(ii) $x \in P_1 \cap P_2$이면 $g(x) \le 1$이고 $g(x) \ge 1$이므로 (나)에 의해 $x \in D$이다. $u$, $w$는 두 집합에 모두 들므로 $D \subseteq P_1 \cap P_2$이다. $P$는 볼록이고 $P_1$, $P_2$는 $P$의 점들의 볼록 껍질이므로 $P_1 \cup P_2 \subseteq P$이다.

$x \in P$라 하자. $g(x) \le 1$이면 (나)에 의해 $x \in P_1$이다. $g(x) > 1$이라 하자. $P = \operatorname{conv}((\operatorname{ext} P - \{v\}) \cup \{v\})$이므로 볼록 껍질의 (5)에 의해 $x = (1 - \lambda)z + \lambda v$인 $z \in P_2$와 $0 \le \lambda \le 1$이 있다. $g(v) = 0$이므로 $g(x) = (1 - \lambda)g(z)$이고, 따라서 $g(z) \ge g(x) > 1$이다. $\mu = 1 - g(z)^{-1}$, $d = (1 - \mu)z + \mu v$로 두면 $0 < \mu < 1$이고 $d \in P$이며 $g(d) = 1$이므로 (나)에 의해 $d \in D \subseteq P_2$이다. $(1 - \lambda)g(z) > 1$이므로 $\lambda < \mu$이고
$$
x = \Bigl(1 - \frac{\lambda}{\mu}\Bigr)z + \frac{\lambda}{\mu}\,d
$$
이다. $P_2$는 볼록이므로 $x \in P_2$이다.

(iii) $D$가 $P$의 모서리라 하고 $D = \operatorname{Fc}_P(a)$, $P$ 위의 최댓값을 $\beta$라 하자. $h(x) = \langle a, x \rangle - \beta$로 두면 $h(u) = h(w) = 0$이므로 $x \in P$에서
$$
\begin{aligned}
h(x) &= h(v) + s(x)\bigl(h(u) - h(v)\bigr) \\
&\quad + t(x)\bigl(h(w) - h(v)\bigr) \\
&= \bigl(1 - g(x)\bigr)h(v)
\end{aligned}
$$
이다. $D$의 점에서 $g = 1$이고 $g(v) = 0$이므로 $v \notin D$이고 $h(v) < 0$이다. (다)의 꼭짓점 $y$에서는 $h(y) = (1 - g(y))h(v) > 0$이 되어, $P$에서 $h \le 0$이라는 데 어긋난다. 따라서 $D$는 $P$의 모서리가 아니다.

$P_1$은 꼭짓점이 셋이므로 (1)의 (ii)에 의해 모서리도 셋이다. 모서리는 꼭짓점 둘의 볼록 껍질이고 그런 짝은 셋뿐이므로 $P_1$의 모서리는 세 짝의 볼록 껍질 전부이다.

$P_2$에서 $\langle -c, x \rangle$는 $g(x) = 1$인 점에서 가장 크다. $x \in P_2$이고 $g(x) = 1$이면 (나)에 의해 $x \in P_1 \cap P_2 = D$이고, $D$의 점에서는 $g = 1$이므로 $D = \operatorname{Fc}_{P_2}(-c)$이다. $u \ne w$이므로 $D$는 $P_2$의 모서리이다. $E = \operatorname{Fc}_P(a)$가 $v$를 품지 않는 $P$의 모서리이면 $E$는 $\operatorname{ext} P - \{v\}$의 두 점의 볼록 껍질이므로 $E \subseteq P_2 \subseteq P$이고, $P$ 위의 최댓값이 $P_2$ 위의 최댓값이기도 하므로 $E = \operatorname{Fc}_{P_2}(a)$는 $P_2$의 모서리이다. $P$의 꼭짓점의 수를 $k$라 하면 (1)에 의해 $v$를 품지 않는 $P$의 모서리는 $k - 2$개이고, $D$는 $P$의 모서리가 아니므로 이들과 다르다. 이렇게 얻은 $P_2$의 모서리는 $k - 1$개이고, $P_2$의 꼭짓점이 $k - 1$개이므로 (1)의 (ii)에 의해 이것이 전부이다.

**(4)의 증명.** $D \subseteq \operatorname{bd} P_1$과 $D \subseteq \operatorname{bd} P_2$는 (3)의 (iii)과 (1)의 (iv)에서 나온다.

*$D^\circ \subseteq \operatorname{relint} P$이다.* $x \in D^\circ$이면 $0 < \lambda < 1$이고 $x = (1 - \lambda)u + \lambda w$인 $\lambda$가 있다. $x$가 $P$의 진면 $F$에 든다고 하고 $F = \operatorname{Fc}_P(a)$, 최댓값을 $\beta$라 하자. $\langle a, u \rangle \le \beta$, $\langle a, w \rangle \le \beta$이고 계수가 양수인 두 값의 볼록 결합이 $\beta$이므로 $u, w \in F$이다. $F$는 점 둘을 품는 진면이므로 모서리이고, (1)의 (i)에 의해 $F = \operatorname{conv}\{u, w\} = D$이다. 이것은 (3)의 (iii)에 어긋난다.

*둘째 식.* (1)의 (iv)와 (3)의 (iii)에 의해 $\operatorname{bd} P_1 \cup \operatorname{bd} P_2$는 $P$의 모든 모서리와 $D$의 합집합, 곧 $\operatorname{bd} P \cup D$이다. $u, w \in \operatorname{bd} P$이고 $D^\circ \cap \operatorname{bd} P = \emptyset$이므로 여기에서 $D^\circ$를 빼면 $\operatorname{bd} P$이다. $\operatorname{bd} P_1 \cap \operatorname{bd} P_2$는 $P_1 \cap P_2 = D$에 포함되고 $D$를 포함하므로 $D$이다. 따라서 둘째 식의 두 집합의 교집합은 $D - D^\circ = \{u, w\}$이다.

*첫 식.* $x \in \operatorname{relint} P$라 하자. $x \in \operatorname{bd} P_1 \cup \operatorname{bd} P_2 = \operatorname{bd} P \cup D$이면 $x \in D$이고, $u$, $w$는 $\operatorname{bd} P$의 점이므로 $x \in D^\circ$이다. 아니면 $x$가 드는 $P_i$에서 $x \in \operatorname{relint} P_i$이다. 거꾸로 $x \in \operatorname{relint} P_1$이라 하자. $x \notin \operatorname{bd} P_1$이다. $x \in \operatorname{bd} P_2$이면 $x \in P_1 \cap P_2 = D \subseteq \operatorname{bd} P_1$이 되어 어긋난다. 따라서 $x \notin \operatorname{bd} P$이고 $x \in \operatorname{relint} P$이다. $\operatorname{relint} P_2$의 점도 $P_1$과 $P_2$를 바꾼 같은 논법으로 $\operatorname{relint} P$에 든다. $D^\circ$는 앞에서 보였다.

$\operatorname{relint} P_1$과 $\operatorname{relint} P_2$는 각각 $D$와 만나지 않으므로 $D^\circ$와 서로소이고, 두 집합의 교집합은 $P_1 \cap P_2 = D$에 포함되므로 공집합이다.
:::

## 예시와 반례

:::example[오각형에서 삼각형 떼어 내기]
$P = \operatorname{conv}\{(0, 0), (3, 0), (4, 2), (2, 4), (0, 3)\}$은 이 다섯 점을 꼭짓점으로 갖는 볼록다각형입니다. $v = (0, 0)$의 두 이웃은 $u = (3, 0)$과 $w = (0, 3)$입니다. $x = v + s(u - v) + t(w - v)$이면 $s = \tfrac{1}{3}x_1$, $t = \tfrac{1}{3}x_2$이므로 $g(x) = \tfrac{1}{3}(x_1 + x_2)$이고, 나머지 두 꼭짓점 $(4, 2)$와 $(2, 4)$에서 $g$의 값은 모두 $2$입니다. $P_1$은 $(0, 0)$, $(3, 0)$, $(0, 3)$의 삼각형이고 $P_2$는 $(3, 0)$, $(4, 2)$, $(2, 4)$, $(0, 3)$을 꼭짓점으로 갖는 사각형입니다. $D^\circ$에는 좌표가 정수인 점 $(1, 2)$와 $(2, 1)$이 있습니다. 두 점은 $P$에서는 내부의 점이지만 $P_1$과 $P_2$에서는 경계의 점입니다.
:::

:::example[꼭짓점이 셋일 때]
$P$의 꼭짓점이 셋이면 $\operatorname{ext} P = \{u, v, w\}$이고 $P = \operatorname{conv}\{u, v, w\}$입니다. 이때 $\operatorname{conv}(\operatorname{ext} P - \{v\})$는 선분 $\operatorname{conv}\{u, w\}$이고 이것은 $P$의 모서리입니다. (3)에서 꼭짓점이 $4$개 이상이라는 가정을 둔 까닭입니다.
:::

:::counterexample[이웃이 아닌 두 꼭짓점으로 떼어 내기]
$P = [0, 1]^2$에서 $v = (0, 0)$의 이웃은 $(1, 0)$과 $(0, 1)$입니다. 이웃 하나를 $(1, 1)$로 바꾸어 $Q_1 = \operatorname{conv}\{(0, 0), (1, 0), (1, 1)\}$과 $Q_2 = \operatorname{conv}\{(1, 0), (0, 1), (1, 1)\}$을 만들면 $Q_1 \cup Q_2 \ne P$입니다. 점 $\bigl(0, \tfrac{1}{2}\bigr)$은 어느 쪽에도 들지 않습니다. $Q_1$의 점은 $x_2 \le x_1$이고 $Q_2$의 점은 $x_1 + x_2 \ge 1$이기 때문입니다.
:::

:::counterexample[3차원에서는 모서리와 꼭짓점의 수가 다르다]
$[0, 1]^3$의 꼭짓점은 $8$개이고 모서리는 $12$개입니다. 모서리마다 꼭짓점이 둘인 것은 같지만, 꼭짓점마다 모서리가 셋이어서 두 가지로 세면 $8 \cdot 3 = 12 \cdot 2$입니다. (1)의 (ii)는 $2$차원에서 꼭짓점마다 모서리가 정확히 둘이라는 데서 나옵니다.
:::

## 확인 질문

:::check[모서리가 아닌 두 꼭짓점의 선분]
$P \subseteq \mathbb{R}^2$가 볼록다각형이고 $x \ne y$가 $P$의 꼭짓점입니다. $\operatorname{conv}\{x, y\}$가 모서리가 아니면 이 선분의 점 가운데 $\operatorname{Int} P$에 드는 것이 있습니까?

---

있습니다. $x$, $y$가 아닌 선분의 점 $z$가 $P$의 진면 $F$에 든다고 합시다. (4)의 증명의 첫 단계와 같은 계산으로 $x, y \in F$입니다. $F$는 점 둘을 품는 진면이므로 모서리이고, (1)의 (i)에 의해 $F = \operatorname{conv}\{x, y\}$가 되어 가정에 어긋납니다. 따라서 두 끝점이 아닌 모든 점이 $\operatorname{relint} P = \operatorname{Int} P$에 듭니다.
:::

:::check[삼각형을 몇 번 떼어 낼 수 있는가]
꼭짓점이 $k \ge 3$개인 볼록다각형에서 (3)을 되풀이해 삼각형만 남기면 삼각형은 모두 몇 개입니까?

---

$k - 2$개입니다. (3)을 한 번 쓸 때마다 삼각형이 하나 나오고 남은 다각형의 꼭짓점이 하나 줄어듭니다. 꼭짓점이 $k$개에서 $3$개가 될 때까지 $k - 3$번 떼어 내고, 마지막에 남은 것도 삼각형입니다.
:::
