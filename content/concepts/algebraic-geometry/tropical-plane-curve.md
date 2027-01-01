---
title: 평면 열대 곡선의 마디와 변
title_en: Vertices and Edges of a Plane Tropical Curve
aliases: [평면 열대 곡선, 열대 곡선의 마디, 열대 곡선의 변, 열대 곡선의 무게, plane tropical curve, vertex of a tropical curve, weight of an edge]
kind: theorem
field: algebraic-geometry
msc: ["14T15", "14T20"]
level: undergrad
summary: 변수가 둘인 열대 다항식의 열대 초곡면은 마디 몇 개와 그것을 잇는 선분과 반직선으로 이루어진 그림이다. 선분은 쌍대 분할에서 두 다각형이 나누어 갖는 모서리와, 반직선은 지수들의 볼록 껍질의 둘레에 놓인 모서리와 수직으로 짝지어진다. 변의 무게를 쌍대 선분의 격자 길이로 정하고, 마디와 선분이 연결 그래프를 이룬다는 것을 보인다.
requires: [set, function, injective-surjective-bijective, finite-set, standard-inner-product, convex-set, convex-hull-of-a-set, direction-space-of-a-convex-set, face-of-a-polytope, polytope, polyhedron, polytopes-in-the-plane, relative-interior-of-a-polytope, lattice-points-on-a-segment, graph, components-of-a-graph, closed-set, connected-space, connected-subsets-of-reals, tropical-polynomial-in-several-variables, tropical-hypersurface, cells-of-a-tropical-polynomial, dual-subdivision]
proof: full
sources:
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "3절, Proposition 3.5 와 그 앞 (p.11), Figure 10 다음의 multiplicity (p.12)"
    checked: original
    note: "출처는 사영평면의 곡선으로 적고, 선분이 정칙 분할의 안쪽 변에서, 반직선이 둘레의 변에서 나온다는 것과 짝을 이루는 변이 수직이라는 것을 계산 절차에서 읽어 낸다. 무게는 출처의 multiplicity 이고 정의가 같다. 여기서는 쌍대 분할의 성질에서 증명했다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "2.1절 Definition 2.2 (p.7), 2.2절 Proposition 2.5, 2.7 (p.8)"
    checked: original
    note: "출처는 최댓값을 쓴다. 무게를 그 변에서 최댓값을 주는 지수의 쌍에 걸친 좌표 차의 최대공약수의 최댓값으로 정의하고, 쌍대 선분의 격자 길이와 같다고 적는다. 여기서는 격자 길이를 정의로 삼았다."
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "3절, Fact 3 (p.6–7)"
    checked: original
    note: "출처는 평면의 열대 곡선이 유계인 변과 유계가 아닌 변을 갖는 유한 그래프라고 적는다."
  - ref: gathmann-tropical-algebraic-geometry
    loc: "1.4절 (p.5–7)"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 출처는 분할의 변이 곡선의 변에, 2차원 조각이 꼭짓점에 대응한다고 적고, 변의 무게를 조각의 모서리에 수직인 벡터가 원시 벡터의 몇 배인지로 정한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-31
---

:::statement
$F$는 지수 집합이 $A \subseteq \mathbb{Z}^2$, 계수가 $(c_a)_{a \in A}$인 변수가 둘인 [[tropical-polynomial-in-several-variables|열대 다항식]]이고 $A(x) = A_F(x)$, $V(F)$는 [[tropical-hypersurface|열대 초곡면]]이다. 칸 $\sigma(x)$는 [[cells-of-a-tropical-polynomial|열대 다항식의 칸]], 쌍대 분할 $\mathcal{S}$와 $P = \operatorname{conv} A$는 [[dual-subdivision|쌍대 분할]]의 것이다. 면과 $\operatorname{Fc}$는 [[face-of-a-polytope|다포체의 면]], 볼록다각형과 그 모서리는 [[polytopes-in-the-plane|볼록다각형]], 그래프는 [[graph|그래프]]의 것이다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다. **$\dim P = 2$라 하자.** 이때 $V(F)$를 $F$의 **평면 열대 곡선**(plane tropical curve)이라 한다.

**격자 길이와 원시 벡터.** $p, q \in \mathbb{Z}^2$이고 $p \ne q$일 때 $q - p$의 두 좌표의 최대공약수를 선분 $\operatorname{conv}\{p, q\}$의 **격자 길이**(lattice length)라 한다. [[lattice-points-on-a-segment|선분 위의 격자점]]의 (2)에 의해 이것은 선분에 드는 격자점의 수보다 $1$ 작은 자연수이다. 두 좌표의 최대공약수가 $1$인 $\mathbb{Z}^2$의 원소를 **원시 벡터**(primitive vector)라 한다.

**마디와 변.** $\dim \operatorname{conv} A(x) = 2$인 $x \in \mathbb{R}^2$를 $F$의 **마디**(vertex)라 한다. $\dim \operatorname{conv} A(x) = 1$인 $x$에 대한 칸 $\tau = \sigma(x)$를 $F$의 **변**(edge)이라 하고, $E_\tau = \operatorname{conv} A(x)$를 $\tau$의 **쌍대 선분**이라 한다. $E_\tau$는 $\tau$만으로 정해지고 두 끝점은 격자점이다. $E_\tau$의 격자 길이를 $\tau$의 **무게**(weight)라 하고 $w(\tau)$로 쓴다. 유계인 집합인 변을 **유계인 변**이라 하고, 그렇지 않은 변을 **반직선**이라 부른다. 그 까닭은 (2)이다. $x \in \tau$인 마디 $x$와 변 $\tau$는 서로 **붙어 있다**고 한다.

다음이 성립한다.

1. (마디) 마디는 하나 이상 있고 유한 개이다. $x$가 마디이면 $\sigma(x) = \{x\}$이다. 마디 $x$에 $\operatorname{conv} A(x)$를 대응시키는 것은 마디 전체에서 $\mathcal{S}$의 2차원 원소 전체로 가는 전단사이다. $V(F)$는 변 전부의 합집합이다.
2. (변) $\tau$가 변이면 다음 가운데 정확히 하나가 성립한다.
   - (i) $\tau$는 서로 다른 두 마디 $x$, $y$를 잇는 선분이고, $\tau$에 드는 마디는 $x$와 $y$뿐이다. $E_\tau$를 모서리로 갖는 $\mathcal{S}$의 2차원 원소는 정확히 $\operatorname{conv} A(x)$와 $\operatorname{conv} A(y)$ 둘이다.
   - (ii) $\tau$는 한 마디 $x$에서 나가는 반직선 $\{x + su : s \ge 0\}$이고, $\tau$에 드는 마디는 $x$뿐이다. 여기서 $u$는 원시 벡터이고 $E_\tau \subseteq \operatorname{Fc}_P(-u)$이며 $\operatorname{Fc}_P(-u)$는 $P$의 모서리이다. $E_\tau$를 모서리로 갖는 $\mathcal{S}$의 2차원 원소는 정확히 $\operatorname{conv} A(x)$ 하나이다.

   $E_\tau$가 $P$의 어떤 모서리에 포함되면 (ii)이고, 아니면 (i)이다. $\mathcal{S}$의 1차원 원소는 모두 정확히 한 변의 쌍대 선분이다.
3. (마디의 둘레) $x$가 마디이고 $Q = \operatorname{conv} A(x)$라 하자. $x$에 붙은 변 $\tau$에 $E_\tau$를 대응시키는 것은 그런 변 전체에서 $Q$의 모서리 전체로 가는 전단사이다. 따라서 $x$에 붙은 변은 셋 이상이다. $x$에 붙은 변 $\tau$마다
   $$
   \begin{gathered}
   \tau \subseteq \{x + su : s \ge 0\}, \\
   E_\tau = \operatorname{Fc}_Q(-u)
   \end{gathered}
   $$
   인 원시 벡터 $u$가 정확히 하나 있다. 이것을 $x$에서 나가는 $\tau$의 **방향**이라 하고 $u_{x,\tau}$로 쓴다. 곧 $Q$에서 $\langle u_{x,\tau}, \cdot \rangle$의 값이 가장 작은 점 전체가 $E_\tau$이다.
4. (연결) 서로 다른 두 마디를 함께 품는 변은 많아야 하나이다. 마디 전체의 집합을 꼭짓점의 집합으로 하고, 유계인 변의 양 끝 마디의 쌍을 변으로 하는 그래프는 [[components-of-a-graph|연결 그래프]]이다. 이 그래프의 변의 수는 유계인 변의 수와 같다.
:::

:::english
Let $F$ be a tropical polynomial in two variables with exponent set $A \subseteq \mathbb{Z}^2$ and coefficients $(c_a)_{a \in A}$, let $A(x) = A_F(x)$, and let $V(F)$ be its tropical hypersurface. Cells $\sigma(x)$, the dual subdivision $\mathcal{S}$, $P = \operatorname{conv} A$, faces, $\operatorname{Fc}$, convex polygons and their edges, graphs and the standard inner product are as in the earlier items. **Assume $\dim P = 2$.** Then $V(F)$ is called the **plane tropical curve** of $F$.

**Lattice length and primitive vectors.** For distinct $p, q \in \mathbb{Z}^2$ the greatest common divisor of the two coordinates of $q - p$ is called the **lattice length** of the segment $\operatorname{conv}\{p, q\}$. It is a positive integer, one less than the number of lattice points on the segment. An element of $\mathbb{Z}^2$ whose two coordinates have greatest common divisor $1$ is called a **primitive vector**.

**Vertices and edges.** A point $x \in \mathbb{R}^2$ with $\dim \operatorname{conv} A(x) = 2$ is called a **vertex** of $F$. For $x$ with $\dim \operatorname{conv} A(x) = 1$ the cell $\tau = \sigma(x)$ is called an **edge** of $F$, and $E_\tau = \operatorname{conv} A(x)$ is the **dual segment** of $\tau$. It is determined by $\tau$, and its end points are lattice points. The lattice length of $E_\tau$ is called the **weight** of $\tau$ and is written $w(\tau)$. An edge that is a bounded set is called a **bounded edge**, and any other edge is called a **ray**; (2) gives the reason. A vertex $x$ and an edge $\tau$ with $x \in \tau$ are said to be **incident**.

The following hold.

1. (Vertices) There is at least one vertex, and there are finitely many. If $x$ is a vertex, then $\sigma(x) = \{x\}$. Sending a vertex $x$ to $\operatorname{conv} A(x)$ is a bijection from the vertices to the two-dimensional elements of $\mathcal{S}$. The curve $V(F)$ is the union of all the edges.
2. (Edges) If $\tau$ is an edge, exactly one of the following holds.
   - (i) $\tau$ is the segment joining two distinct vertices $x$ and $y$, and these are the only vertices on $\tau$. The two-dimensional elements of $\mathcal{S}$ having $E_\tau$ as an edge are exactly the two polygons $\operatorname{conv} A(x)$ and $\operatorname{conv} A(y)$.
   - (ii) $\tau$ is a ray $\{x + su : s \ge 0\}$ starting at a vertex $x$, which is the only vertex on $\tau$. Here $u$ is a primitive vector, $E_\tau \subseteq \operatorname{Fc}_P(-u)$, and $\operatorname{Fc}_P(-u)$ is an edge of $P$. The only two-dimensional element of $\mathcal{S}$ having $E_\tau$ as an edge is $\operatorname{conv} A(x)$.

   If $E_\tau$ is contained in some edge of $P$, then (ii) holds; otherwise (i) holds. Every one-dimensional element of $\mathcal{S}$ is the dual segment of exactly one edge.
3. (Around a vertex) Let $x$ be a vertex and $Q = \operatorname{conv} A(x)$. Sending an edge $\tau$ incident to $x$ to $E_\tau$ is a bijection from these edges to the edges of the polygon $Q$. Hence at least three edges are incident to $x$. For each edge $\tau$ incident to $x$ there is exactly one primitive vector $u$ with $\tau \subseteq \{x + su : s \ge 0\}$ and $E_\tau = \operatorname{Fc}_Q(-u)$. It is called the **direction** of $\tau$ from $x$ and is written $u_{x,\tau}$. In other words, $E_\tau$ is the set of points of $Q$ at which $\langle u_{x,\tau}, \cdot \rangle$ is smallest.
4. (Connectedness) Two distinct vertices lie together on at most one edge. The graph whose vertices are the vertices of $F$ and whose edges are the pairs of end vertices of the bounded edges is connected. The number of edges of this graph is the number of bounded edges.
:::

## 직관

열대 다항식의 그래프를 여러 장의 판을 이어 붙인 지붕이라고 생각해 봅시다. 지붕을 위에서 내려다보면 판과 판이 만나는 용마루가 선으로 보이고, 용마루 몇 개가 모이는 꼭지가 점으로 보입니다. 그 선이 변이고 그 점이 마디입니다. 끝이 없는 지붕이므로 가장자리로는 용마루가 한없이 뻗어 나갑니다. 그것이 반직선입니다.

이 그림을 그리는 데 필요한 정보는 쌍대 분할에 거의 다 들어 있습니다. 다각형 하나가 마디 하나이고, 두 다각형이 맞닿은 모서리가 두 마디를 잇는 선분입니다. 맞닿은 짝이 없는 모서리는 전체 다각형 $P$의 둘레에 있고, 그런 모서리에서는 반직선이 나갑니다. 방향은 언제나 모서리와 수직입니다. 분할이 알려 주지 않는 것은 마디의 위치와 선분의 길이이고, 그것은 계수가 정합니다.

이 강의는 최솟값을 쓰므로 반직선이 나가는 방향은 $P$의 모서리에서 안쪽을 보는 쪽입니다. $P$의 아래쪽 모서리에서 나온 반직선이 위로 올라가는 것이 처음에는 거꾸로인 듯 보입니다. 위로 멀리 갈수록 $x_2$가 커지므로 최솟값을 주는 것은 $x_2$의 지수가 가장 작은 항들, 곧 아래쪽 모서리에 놓인 항들입니다.

무게는 그림만 보아서는 보이지 않는 정보입니다. 같은 선이라도 그 선을 사이에 둔 두 일차식의 기울기가 얼마나 다른지에 따라 무게가 달라집니다.

:::figure{name="tropical-plane-curve" alt="왼쪽은 마디 네 개를 유계인 변 셋이 잇고 반직선 여섯이 위, 오른쪽, 왼쪽 아래로 뻗은 열대 곡선. 오른쪽은 세 점 (0, 0), (2, 0), (0, 2)를 꼭짓점으로 하는 삼각형을 삼각형 네 개로 나눈 쌍대 분할. 마디와 다각형에 같은 번호가 붙어 있다."}
$F(x) = \min\{1,\ a + x_1,\ x_2,\ 1 + 2x_1,\ b + x_1 + x_2,\ 1 + 2x_2\}$의 곡선과 쌍대 분할입니다. 같은 번호의 마디와 다각형이 짝이고, 파란색은 유계인 변과 그 쌍대 선분, 주황색은 반직선과 그 쌍대 선분입니다. $a$나 $b$를 키워 지수 하나가 분할의 꼭짓점에서 빠지면(속이 빈 점) 반직선 둘이 무게 $2$인 하나로 합쳐집니다.
:::

## 증명

:::idea
변 $\tau$ 위의 점 가운데 최솟값을 주는 지수가 $E_\tau$의 것보다 많은 점이 마디이고, 그런 점은 $\tau$의 끝에만 있다. 반직선이 되는 것은 $\tau$의 방향으로 한없이 가도 다른 지수가 이기지 못할 때, 곧 $E_\tau$가 $P$의 둘레에 있을 때이다. 연결은 $P$가 둘로 떨어지지 않는다는 데서 나온다.
:::

:::hint
$z \in \tau$가 마디이고 $E_\tau = \operatorname{Fc}_Q(-u)$이면, $a \in E_\tau$와 $E_\tau$ 밖의 $b \in A(z)$에서 두 항의 값의 차가 $z + su$에서 $s\langle b - a, u \rangle$입니다.
:::

:::hint
연결 성분 하나에 드는 마디의 다각형들의 합집합과 나머지 다각형들의 합집합은 유한 개의 점에서만 만납니다. 그 점들을 피해 가는 선분을 그어 봅시다.
:::

:::proof
열대 다항식의 칸의 (n)을 "칸의 (n)", 쌍대 분할의 (n)을 "분할의 (n)"으로 쓴다. $a \in A$, $z \in \mathbb{R}^2$일 때 $\ell_a(z) = c_a + \langle a, z \rangle$로 쓴다. 볼록다각형 $Q$의 모서리 $S$는 $Q$의 진면이므로 $0$이 아닌 $v$로 $S = \operatorname{Fc}_Q(v)$이고, 이때 $v$는 $S$에 수직이다.

**수직인 원시 벡터.** $S = \operatorname{conv}\{p, q\}$이고 $p, q$가 서로 다른 격자점이라 하자. $q - p = (m_1, m_2)$이고 격자 길이가 $g$이면 $(-m_2/g, m_1/g)$은 $S$에 수직인 원시 벡터이다. 평면에서 $S$에 수직인 벡터는 모두 이것의 실수배이고, 원시 벡터의 실수배 $tu$가 원시 벡터이면 $|t| = 1$이다(선분 위의 격자점의 (1)의 (ii)에 의해 $t$는 정수이고, 최대공약수가 $|t|$이다). 따라서 $S$에 수직인 원시 벡터는 정확히 둘이고 서로 부호만 다르다. $S$가 볼록다각형 $Q$의 모서리이면 앞의 $v$는 그 가운데 하나의 양의 실수배에 음의 부호를 붙인 것이므로, $S = \operatorname{Fc}_Q(-u)$인 원시 벡터 $u$가 정확히 하나 있다. 이것을 (가)라 부른다. $-u$와 $u$에서 $\operatorname{Fc}_Q$가 둘 다 $S$일 수는 없다. 그러면 $\langle u, \cdot \rangle$가 $Q$에서 상수가 되어 $\dim Q = 2$에 모순이다.

**(1)의 증명.** 분할의 (4)에 의해 칸과 $\mathcal{S}$의 원소는 하나씩 짝지어지고 $\dim \sigma(x) = 2 - \dim \operatorname{conv} A(x)$이다. $x$가 마디이면 $\dim \sigma(x) = 0$이므로 $\sigma(x) = \{x\}$이다. 따라서 서로 다른 마디의 칸은 다르고 적은 대응은 전단사이다. 분할의 (1)과 (5)에 의해 2차원 원소는 하나 이상, 유한 개이다. 칸의 (5)에 의해 $V(F)$는 마디와 변의 합집합이고, 마디가 어떤 변에 든다는 것은 (3)에서 보인다.

**(3)의 증명, 대응.** $x$가 마디이고 $S$가 $Q$의 모서리라 하자. $Q$의 꼭짓점은 $A(x)$의 원소이므로 $S$의 두 끝점은 격자점이다. (가)의 $u$를 잡으면 분할의 (3)에 의해 충분히 작은 $s > 0$에서 $\operatorname{conv} A(x + su) = \operatorname{Fc}_Q(-u) = S$이다. 따라서 $\tau = \sigma(x + su)$는 쌍대 선분이 $S$인 변이다. 분할의 (4)에 의해 $S \subseteq Q$에서 $\sigma(x) \subseteq \tau$이므로 $x \in \tau$이다. 거꾸로 $\tau = \sigma(y)$가 $x$에 붙은 변이면 $A(y) \subseteq A(x)$이고, 분할의 (2)에 의해 $E_\tau = \operatorname{conv} A(y) \cap \operatorname{conv} A(x)$는 $Q$의 1차원 면, 곧 모서리이다. 쌍대 선분은 변을 정하므로 대응은 전단사이다. 볼록다각형의 모서리는 셋 이상이다([[polytopes-in-the-plane|볼록다각형]]의 (1)의 (ii)). 방향에 관한 말은 아래에서 보인다.

**변의 모양.** $\tau = \sigma(y)$가 변이고 $A(y)$를 $B$, $E_\tau$를 $E$로 쓰자. $\dim E = 1$이므로 $E$의 두 끝점은 $B$에 드는 서로 다른 격자점이다. 이것으로 정의에서 말한 것이 확인된다. $u$를 $E$에 수직인 원시 벡터라 하자. 칸의 (4)의 (i)에 의해 $\operatorname{Dir} \tau$는 $u$의 실수배 전체이므로 $\tau = \{y + su : s \in I\}$인 $I \subseteq \mathbb{R}$가 있고, $\tau$는 닫힌 볼록집합이므로 $I$는 $\mathbb{R}$이거나, 끝점이 하나인 닫힌 반직선이거나, 닫힌 구간이다.

(나) $z \in \tau$가 $I$의 끝점에 해당하는 것은 정확히 $z$가 마디일 때이다. $z \in \tau$이므로 $B \subseteq A(z)$이다. $A(z) = B$이면 칸의 (4)의 (iv)에 의해 충분히 작은 $|s|$에서 $z + su \in \tau$이므로 $z$는 끝점이 아니다. $A(z) \ne B$이면 분할의 (4)에 의해 $E \ne \operatorname{conv} A(z)$이고, 분할의 (2)에 의해 $E$는 $\operatorname{conv} A(z)$의 진면이다. 따라서 $\dim \operatorname{conv} A(z) = 2$이고 $z$는 마디이다. 이때 (가)에 의해 $u$의 부호를 골라 $E = \operatorname{Fc}_{\operatorname{conv} A(z)}(-u)$로 둘 수 있다. $a \in B$이고 $b \in A(z)$가 $E$에 들지 않으면 $\langle b - a, u \rangle > 0$이고
$$
\begin{aligned}
&\ell_b(z + su) - \ell_a(z + su) \\
&\quad = s\langle b - a, u \rangle
\end{aligned}
$$
이다. $z + su \in \tau$이면 이 값이 $0$ 이상이므로 $s \ge 0$이다. 곧 $\tau \subseteq \{z + su : s \ge 0\}$이고 $z$는 끝점이다. 이것으로 (3)의 방향도 얻었다. $\tau$는 한 점이 아니므로 $\tau$를 품는 반직선의 방향은 하나뿐이다.

(다) $I \ne \mathbb{R}$이다. $I = \mathbb{R}$이면 $a \in B$와 모든 $b \in A$, 모든 실수 $s$에서 $\ell_b(y) - \ell_a(y) + s\langle b - a, u \rangle \ge 0$이므로 $\langle b - a, u \rangle = 0$이다. 그러면 $A$가 한 직선에 들어 $\dim P = 2$에 모순이다.

**(2)의 증명.** (나)와 (다)에 의해 $\tau$는 두 마디를 잇는 선분이거나 한 마디에서 나가는 반직선이고, $\tau$에 드는 마디는 끝점뿐이다. $z$가 마디일 때 $E$가 $\operatorname{conv} A(z)$의 모서리인 것은 (3)의 대응에 의해 정확히 $z \in \tau$일 때이다. (1)에 의해 $\mathcal{S}$의 2차원 원소는 마디와 하나씩 짝지어지므로, $E$를 모서리로 갖는 것은 $\tau$의 끝점의 수만큼 있다.

$\tau = \{x + su : s \ge 0\}$이고 $x$가 마디라 하자($u$의 부호는 이렇게 고른다). $a \in B$, $b \in A$이면 모든 $s \ge 0$에서 $\ell_b(x) - \ell_a(x) + s\langle b - a, u \rangle \ge 0$이므로 $\langle b - a, u \rangle \ge 0$이다. 따라서 $P = \operatorname{conv} A$에서 $\langle u, \cdot \rangle$의 최솟값은 $\langle u, a \rangle$이고 $E \subseteq \operatorname{Fc}_P(-u)$이다. $\dim P = 2$이므로 $\operatorname{Fc}_P(-u)$는 $P$와 다르고, 1차원인 $E$를 포함하므로 $P$의 모서리이다. 거꾸로 $E$가 $P$의 모서리 $D$에 포함된다고 하자. $D = \operatorname{Fc}_P(-v)$인 $v \ne 0$은 $E$에 수직이므로, $u$의 부호를 골라 $v = tu$, $t > 0$이라 해도 된다. $a \in B$, $b \in A$, $s \ge 0$이면 $\langle b - a, u \rangle \ge 0$이므로 $\ell_b(y + su) - \ell_a(y + su) \ge \ell_b(y) - \ell_a(y) \ge 0$이다. 곧 $y + su \in \tau$이고 $\tau$는 유계가 아니다. 끝 문장은 분할의 (4)이다.

**(4)의 증명.** 서로 다른 마디 $x$, $y$가 변 $\tau$에 들면 (2)에 의해 $\tau$는 $x$와 $y$를 잇는 선분이므로, 그런 변은 많아야 하나이다. 따라서 유계인 변과 그래프의 변은 하나씩 짝지어진다. 변은 칸이므로 유한 개이다.

마디 $x$, $y$가 다르고 $\operatorname{conv} A(x) \cap \operatorname{conv} A(y)$가 1차원이면, 분할의 (2)에 의해 이것은 두 다각형의 모서리이고 $\mathcal{S}$의 원소이다. 그것을 쌍대 선분으로 갖는 변은 (3)에 의해 $x$와 $y$에 모두 붙어 있으므로 $x$와 $y$는 그래프에서 이웃한다. 그래프의 연결 성분 $C$를 하나 잡고, $C$에 드는 마디의 다각형들의 합집합을 $U$, $C$에 들지 않는 마디의 다각형들의 합집합을 $U'$이라 하자. $C$의 마디와 $C$ 밖의 마디는 이웃하지 않으므로 그 두 다각형의 교집합은 공집합이거나 한 점이다. 따라서 $Z = U \cap U'$은 유한집합이다. 분할의 (5)에 의해 $P = U \cup U'$이고, 다포체는 닫힌집합이므로 $U$와 $U'$은 닫힌집합이다.

$C$에 들지 않는 마디가 있다고 하자. $C$의 마디의 다각형 하나를 $Q$, $C$ 밖의 마디의 다각형 하나를 $Q'$이라 하고 $p \in \operatorname{Int} Q$를 잡는다. $Q$와 다른 2차원 원소와 $Q$의 교집합은 공집합이거나 $Q$의 진면이고, 진면은 [[relative-interior-of-a-polytope|상대 내부]]와 만나지 않고 볼록다각형의 상대 내부는 내부와 같으므로 $p \notin U'$이다. $\operatorname{Int} Q'$에 드는 선분 가운데 $p$를 지나는 직선에 놓이지 않은 것을 하나 잡는다. $p$와 $Z$의 점을 지나는 직선은 유한 개이고 각각 이 선분과 많아야 한 점에서 만나므로, 이 선분에는 그 직선들 위에 있지 않은 점 $q$가 있다. $p$와 $q$를 잇는 선분에는 $Z$의 점이 없다. $0 \le t \le 1$ 가운데 $(1 - t)p + tq \in U$인 것과 $\in U'$인 것의 집합은 둘 다 닫힌집합이고, 앞의 것은 $0$을, 뒤의 것은 $1$을 원소로 가지며, 서로소이고 합집합이 $[0, 1]$이다. 이것은 $[0, 1]$이 연결집합이라는 데 모순이다([[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2), [[connected-space|연결공간]]의 (1)). 따라서 연결 성분은 하나이고 그래프는 연결 그래프이다.
:::

## 예시와 반례

:::example[무게가 2 인 반직선]
$F(x) = \min\{0,\ 2x_1,\ x_2\}$이면 $A = \{(0, 0), (2, 0), (0, 1)\}$이고 마디는 $(0, 0)$ 하나입니다. 쌍대 분할은 삼각형 하나이고, 변은 반직선 셋입니다. 삼각형의 아래쪽 모서리에는 격자점이 셋 있으므로 격자 길이가 $2$이고, 짝이 되는 반직선 $\{(0, s) : s \ge 0\}$의 무게는 $2$입니다. 나머지 두 반직선은 방향이 $(1, 0)$, $(-1, -2)$이고 무게가 $1$입니다.
:::

:::example[마디 둘과 무게가 2 인 선분]
$F(x) = \min\{1,\ 1 + 3x_1,\ x_2,\ 2x_1 + x_2,\ 2 + 3x_2\}$라 합시다. 지수는 차례로 $(0, 0)$, $(3, 0)$, $(0, 1)$, $(2, 1)$, $(0, 3)$입니다. 점 $(0, 1)$에서는 앞의 네 항이 모두 $1$이고 끝 항은 $5$이며, 점 $(0, -1)$에서는 뒤의 세 항이 모두 $-1$이고 앞의 두 항은 $1$입니다. 두 점이 마디이고, 쌍대 분할은 사다리꼴과 삼각형입니다.

두 다각형은 $(0, 1)$과 $(2, 1)$을 잇는 모서리를 나누어 갖습니다. 그 격자 길이가 $2$이므로 두 마디를 잇는 수직인 선분의 무게는 $2$입니다. 두 다각형의 넓이의 합이 $\frac52 + 2 = \frac92$로 전체 삼각형의 넓이와 같으므로 다른 마디는 없습니다.
:::

:::counterexample[지수가 한 직선에 놓인 경우]
$F(x) = \min\{0,\ x_1,\ 1 + 2x_1\}$이면 $\dim P = 1$이고 $V(F)$는 두 직선 $x_1 = 0$과 $x_1 = -1$입니다. 최솟값을 주는 지수의 볼록 껍질이 2차원인 점이 없으므로 마디가 없고, 그림은 연결되어 있지 않습니다. $\dim P = 2$라는 가정이 필요합니다.
:::

## 확인 질문

:::check[쌍대 분할이 다각형 하나뿐이면 곡선은 어떤 모양인가?]
마디가 하나이고 모든 모서리가 $P$의 둘레에 있으므로 변은 모두 반직선입니다. 한 점에서 $P$의 모서리의 수만큼 반직선이 나가는 그림입니다.
:::

:::check[두 마디가 유계인 변으로 이어져 있으면 두 다각형은 어떤 관계인가?]
모서리 하나를 통째로 나누어 갖습니다. 그 모서리는 변의 쌍대 선분이고, 두 마디를 잇는 선분과 수직입니다. 두 마디에서 본 그 변의 방향은 부호만 다릅니다.
:::
