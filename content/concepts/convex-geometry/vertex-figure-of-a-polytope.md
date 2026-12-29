---
title: 꼭짓점 도형
title_en: Vertex Figure of a Polytope
aliases: [꼭짓점에서 자른 단면, 면 순서격자의 구간, 꼭짓점을 품는 모서리, 이웃한 꼭짓점의 뿔, vertex figure, intervals of the face lattice, edges at a vertex]
kind: theorem
field: convex-geometry
msc: ["52B05", "06A07"]
level: undergrad
summary: "다포체의 한 꼭짓점을 다른 꼭짓점들과 가르는 초평면으로 자른 단면은 차원이 하나 작은 다포체이고, 그 면은 이 꼭짓점을 품는 면과 하나씩 대응한다. 다포체는 이 꼭짓점에서 모서리 방향으로 뻗은 볼록 뿔에 들고, 면 순서격자의 구간은 다시 어떤 다포체의 면 순서격자와 순서동형이다."
requires: [mathematical-induction, maximum-of-finite-set, sum-over-a-finite-set-in-an-abelian-group, standard-inner-product, half-space, polyhedron, convex-hull-of-a-set, polytope, face-of-a-polytope, faces-by-active-inequalities, order-preserving-map, covering-relation-and-hasse-diagram, incidence-algebra, face-lattice-of-a-polytope]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, 'The face lattice', p.83–84"
    checked: original
    note: "출처는 구간 [F, P] 와 [F, G] 가 어떤 다포체의 면 순서격자와 순서동형이라는 것(p.83)과, F 가 꼭짓점 v 일 때 v 를 다른 꼭짓점과 가르는 초평면 H 로 자른 P ∩ H 가 그런 다포체라는 것(p.84)을 증명 없이 적는다. 앞의 것이 (4), 뒤의 것이 (2)이다. 출처는 [F, P] 를 면 순서격자로 갖는 다포체를 face figure P/F 라 하고 극쌍대로도 만든다. 이 항목은 꼭짓점 도형만 쓰고, P 와 P ∩ H 를 부등식으로 적어 등호로 정한 집합을 견주는 방법으로 증명한다."
  - ref: ziegler-extremal-constructions-f-vectors
    loc: "3.3 절, Definition 3.6 과 Proposition 3.8 앞의 목록, p.41–42"
    checked: original
    note: "출처는 모서리마다 점을 하나씩 골라 꼭짓점 v 를 품는 모서리의 점들이 한 초평면 위에 있게 할 때, 그 점들의 볼록 껍질이 v 에서의 vertex figure 라고 적는다. (2)에서 꼭짓점 도형의 꼭짓점이 v 를 품는 모서리에 대응하는 것과 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]을 준다. [[polytope|다포체]], 면과 꼭짓점과 모서리와 $\operatorname{Fc}_P$([[face-of-a-polytope|다포체의 면]]), 면 순서격자 $\mathscr{F}(P)$와 "조합적으로 같다"([[face-lattice-of-a-polytope|면 순서격자]])는 각 항목의 것이다. $\emptyset$은 차원이 $-1$인 면이다. $\operatorname{ext} P$는 $P$의 꼭짓점 전체의 집합, $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]], $H(c, \gamma)$는 [[half-space|초평면]] $\{x \in \mathbb{R}^n : \langle c, x \rangle = \gamma\}$이다. 구간 $[F, G]$는 [[incidence-algebra|입사대수]], 벡터의 합 $\sum$은 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 것이다.

(1)–(3)에서 $P \subseteq \mathbb{R}^n$은 차원이 $1$ 이상인 다포체이고 $v$는 $P$의 꼭짓점이다. $\operatorname{ext} P - \{v\}$는 공집합이 아니다.

**꼭짓점 도형.** $c \in \mathbb{R}^n$과 실수 $\gamma$가 모든 $w \in \operatorname{ext} P - \{v\}$에서
$$
\langle c, w \rangle < \gamma < \langle c, v \rangle
$$
를 만족할 때 $P \cap H(c, \gamma)$를 $c$, $\gamma$가 정하는 $v$에서의 $P$의 **꼭짓점 도형**(vertex figure)이라 한다. 이때 $c \ne 0$이다.

1. (단면) 위의 조건을 만족하는 $c$와 $\gamma$가 있다. 그런 모든 $c$, $\gamma$에 대하여 $P \cap H(c, \gamma)$는 차원이 $\dim P - 1$인 다포체이다.
2. (꼭짓점을 품는 면) $c$, $\gamma$가 위의 조건을 만족하고 $H = H(c, \gamma)$, $Q = P \cap H$라 하자.
   - (i) $F$를 $F \cap H$로 보내는 함수는 구간 $[\{v\}, P]$에서 $\mathscr{F}(Q)$로의 순서동형사상이다. $F$가 $v$를 품는 $P$의 면이면 $\dim(F \cap H) = \dim F - 1$이다.
   - (ii) $c$와 $\gamma$를 달리 잡아도 $v$에서의 꼭짓점 도형은 조합적으로 같다.
3. (꼭짓점을 품는 모서리) $N$을, $v$와 다르고 $\operatorname{conv}\{v, w\}$가 $P$의 모서리인 $w \in \operatorname{ext} P$ 전체의 집합이라 하자.
   - (i) $w \in N$을 $\operatorname{conv}\{v, w\}$로 보내는 함수는 $N$에서 $v$를 품는 $P$의 모서리 전체의 집합으로의 전단사이다. $|N|$은 $v$에서의 꼭짓점 도형의 꼭짓점의 수와 같고 $\dim P$ 이상이다.
   - (ii) $x \in P$이면 모든 $w \in N$에서 $s(w) \ge 0$이고
     $$
     x = v + \sum_{w \in N} s(w)(w - v)
     $$
     인 함수 $s : N \to \mathbb{R}$가 있다.
   - (iii) $a \in \mathbb{R}^n$이고 모든 $w \in N$에서 $\langle a, w \rangle \le \langle a, v \rangle$이면 $v \in \operatorname{Fc}_P(a)$이다. 모든 $w \in N$에서 $\langle a, w \rangle < \langle a, v \rangle$이면 $\operatorname{Fc}_P(a) = \{v\}$이다.
4. (구간) $P \subseteq \mathbb{R}^n$이 다포체이고 $F$, $G$가 $F \subseteq G$, $F \ne G$인 $P$의 면이라 하자. $\dim P = 0$이어도 되고 $F = \emptyset$이어도 된다. 그러면
   $$
   \dim Q = \dim G - \dim F - 1
   $$
   이고 $\mathscr{F}(P)$의 구간 $[F, G]$가 $\mathscr{F}(Q)$와 순서동형인 다포체 $Q \subseteq \mathbb{R}^n$이 있다. $Q$가 다포체이고 $\psi : [F, G] \to \mathscr{F}(Q)$가 순서동형사상이면, 모든 $K \in [F, G]$에서 $\dim \psi(K) = \dim K - \dim F - 1$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product. Polytopes, faces, vertices, edges and $\operatorname{Fc}_P$, the face lattice $\mathscr{F}(P)$ and "combinatorially isomorphic" are those of the respective entries. $\emptyset$ is a face of dimension $-1$. $\operatorname{ext} P$ is the set of all vertices of $P$, $\operatorname{conv}$ is the convex hull, $H(c, \gamma)$ is the hyperplane $\{x \in \mathbb{R}^n : \langle c, x \rangle = \gamma\}$, intervals $[F, G]$ are those of the entry on incidence algebras, and sums $\sum$ of vectors are sums over finite sets.

In (1)–(3), $P \subseteq \mathbb{R}^n$ is a polytope of dimension at least $1$ and $v$ is a vertex of $P$. The set $\operatorname{ext} P - \{v\}$ is nonempty.

**Vertex figure.** When $c \in \mathbb{R}^n$ and a real number $\gamma$ satisfy
$$
\langle c, w \rangle < \gamma < \langle c, v \rangle
$$
for all $w \in \operatorname{ext} P - \{v\}$, the set $P \cap H(c, \gamma)$ is called the **vertex figure** of $P$ at $v$ determined by $c$ and $\gamma$. In this case $c \ne 0$.

1. (Section) There are $c$ and $\gamma$ satisfying the condition above. For all such $c$, $\gamma$, the set $P \cap H(c, \gamma)$ is a polytope of dimension $\dim P - 1$.
2. (Faces containing the vertex) Let $c$, $\gamma$ satisfy the condition above, and let $H = H(c, \gamma)$, $Q = P \cap H$.
   - (i) The function sending $F$ to $F \cap H$ is an order isomorphism from the interval $[\{v\}, P]$ to $\mathscr{F}(Q)$. If $F$ is a face of $P$ containing $v$, then $\dim(F \cap H) = \dim F - 1$.
   - (ii) Vertex figures at $v$ given by different choices of $c$ and $\gamma$ are combinatorially isomorphic.
3. (Edges containing the vertex) Let $N$ be the set of all $w \in \operatorname{ext} P$ different from $v$ such that $\operatorname{conv}\{v, w\}$ is an edge of $P$.
   - (i) The function sending $w \in N$ to $\operatorname{conv}\{v, w\}$ is a bijection from $N$ to the set of all edges of $P$ containing $v$. $|N|$ equals the number of vertices of a vertex figure at $v$ and is at least $\dim P$.
   - (ii) If $x \in P$, there is a function $s : N \to \mathbb{R}$ with $s(w) \ge 0$ for all $w \in N$ and
     $$
     x = v + \sum_{w \in N} s(w)(w - v).
     $$
   - (iii) If $a \in \mathbb{R}^n$ and $\langle a, w \rangle \le \langle a, v \rangle$ for all $w \in N$, then $v \in \operatorname{Fc}_P(a)$. If $\langle a, w \rangle < \langle a, v \rangle$ for all $w \in N$, then $\operatorname{Fc}_P(a) = \{v\}$.
4. (Intervals) Let $P \subseteq \mathbb{R}^n$ be a polytope and let $F$, $G$ be faces of $P$ with $F \subseteq G$ and $F \ne G$; $\dim P = 0$ and $F = \emptyset$ are allowed. Then there is a polytope $Q \subseteq \mathbb{R}^n$ with
   $$
   \dim Q = \dim G - \dim F - 1
   $$
   such that the interval $[F, G]$ of $\mathscr{F}(P)$ is order isomorphic to $\mathscr{F}(Q)$. If $Q$ is a polytope and $\psi : [F, G] \to \mathscr{F}(Q)$ is an order isomorphism, then $\dim \psi(K) = \dim K - \dim F - 1$ for every $K \in [F, G]$.
:::

## 직관

연필 끝을 평평한 면 여섯으로 뾰족하게 깎은 뒤 그 끝을 칼로 살짝 잘라 내면 육각형 단면이 생깁니다. 단면의 변은 끝에 모이던 면이 잘린 자국이고, 단면의 꼭짓점은 끝에 모이던 모서리가 잘린 자국입니다. (2)는 이 관찰을 모든 차원에서 말한 것입니다. 꼭짓점 $v$를 품는 면은 단면의 면과 하나씩 짝이 되고, 차원은 모두 $1$씩 줄어듭니다. $v$ 자신은 잘려 나가므로 공집합이 됩니다.

꼭짓점 도형은 자르는 자리에 따라 크기와 모양이 달라집니다. 달라지지 않는 것은 면이 서로 들어 있는 방식입니다.

(3)은 $v$에 서서 다포체를 바라볼 때, 다포체가 $v$에서 뻗은 모서리들이 벌리는 뿔 안에 들어 있다고 말합니다. 그래서 $v$에서 뻗은 모서리를 따라가 보아 어느 쪽으로도 $\langle a, x \rangle$가 커지지 않으면, 멀리 볼 것 없이 $v$에서 이미 최댓값입니다.

(4)는 (2)를 되풀이한 것입니다. 꼭짓점을 하나 잘라 낼 때마다 구간의 아래쪽 끝 $F$의 차원이 $1$씩 줄어 마침내 $\emptyset$이 됩니다.

## 증명

:::idea
$v$와 다른 꼭짓점 $w$를 잇는 선분은 $H$와 한 점 $z_w$에서 만나고, $v$를 품는 면이 $z_w$를 품는 것은 정확히 $w$를 품을 때이다. 그래서 $F \cap H$를 알면 $F$의 꼭짓점을 알 수 있다. $P \cap H$의 면이 모두 이 꼴이라는 것은 $P$의 부등식에 $H$의 등식을 더한 목록에서 등호를 견주면 나온다.
:::

:::hint
$P$를 정하는 부등식에 $\langle c, x \rangle \le \gamma$와 $\langle -c, x \rangle \le -\gamma$를 더하면 $P \cap H$를 정하는 부등식입니다. 더한 두 부등식은 $P \cap H$에서 늘 등호입니다.
:::

:::hint
차원을 직접 계산하지 않아도 됩니다. 순서동형사상은 $\lessdot$로 이은 열을 $\lessdot$로 이은 열로 옮기고, 면 순서격자에서는 열의 길이가 차원을 알려 줍니다.
:::

:::hint
(4)는 $\dim F$에 대한 귀납법으로 보입니다. $F \ne \emptyset$이면 $F$의 꼭짓점 하나에서 $G$의 꼭짓점 도형을 만듭니다.
:::

:::proof
[[polytope|다포체]]의 (3)의 (ii)에 의해 $|\operatorname{ext} P| \ge \dim P + 1 \ge 2$이므로 $\operatorname{ext} P - \{v\} \ne \emptyset$이다. $c = 0$이면 $\langle c, w \rangle = \langle c, v \rangle$이므로 꼭짓점 도형의 조건이 성립할 수 없다. 따라서 $c \ne 0$이다. [[faces-by-active-inequalities|등호로 정하는 면]]의 (5)에 의해 꼭짓점과 극점은 같은 것이다.

**(1)의 앞부분: $c$와 $\gamma$가 있다.** $\{v\}$는 $P$의 공집합이 아닌 면이므로 $\{v\} = \operatorname{Fc}_P(c)$인 $c \in \mathbb{R}^n$이 있다. 그러면 $v$와 다른 모든 $x \in P$에서 $\langle c, x \rangle < \langle c, v \rangle$이다. $\operatorname{ext} P - \{v\}$는 공집합이 아닌 유한집합이므로 그 위에서 $\langle c, w \rangle$의 최댓값 $\beta$가 있고([[maximum-of-finite-set|유한집합의 최댓값]]) $\beta < \langle c, v \rangle$이다. $\gamma = \tfrac{1}{2}(\beta + \langle c, v \rangle)$로 두면 된다.

이제 조건을 만족하는 $c$, $\gamma$를 하나 정하고 $H = H(c, \gamma)$, $Q = P \cap H$라 하자. $w \in \operatorname{ext} P - \{v\}$마다
$$
\begin{aligned}
t_w &= \frac{\langle c, v \rangle - \gamma}{\langle c, v \rangle - \langle c, w \rangle}, \\
z_w &= (1 - t_w)v + t_w w
\end{aligned}
$$
로 둔다. $\langle c, w \rangle < \gamma < \langle c, v \rangle$이므로 $0 < t_w < 1$이고, $\langle c, z_w \rangle = \langle c, v \rangle - t_w(\langle c, v \rangle - \langle c, w \rangle) = \gamma$이므로 $z_w \in H$이다.

**(가)** $F$가 $P$의 면이고 $w \in \operatorname{ext} P - \{v\}$이면, $z_w \in F$인 것은 정확히 $v \in F$이고 $w \in F$일 때이다.

$v, w \in F$이면 $F$가 볼록이므로 $z_w \in F$이다. 거꾸로 $z_w \in F$이면 $F \ne \emptyset$이므로 $F = \operatorname{Fc}_P(a)$인 $a$가 있다. $P$ 위에서 $\langle a, x \rangle$의 최댓값을 $\beta$라 하면
$$
\begin{aligned}
\beta &= \langle a, z_w \rangle \\
&= (1 - t_w)\langle a, v \rangle + t_w\langle a, w \rangle
\end{aligned}
$$
이다. $\langle a, v \rangle \le \beta$, $\langle a, w \rangle \le \beta$이고 $1 - t_w$와 $t_w$가 모두 양수이므로 두 값은 모두 $\beta$이다. 곧 $v, w \in F$이다.

**(나)** $F$가 $P$의 면이면, $F \cap H \ne \emptyset$인 것은 정확히 $v \in F$이고 $F \ne \{v\}$일 때이다.

$v \notin F$라 하자. [[face-of-a-polytope|다포체의 면]]의 (1)의 (ii)에 의해 $F = \operatorname{conv}(F \cap \operatorname{ext} P)$이고 $F \cap \operatorname{ext} P$의 모든 점에서 $\langle c, \cdot \rangle$의 값은 $\gamma$보다 작다. $F$의 점에서의 값은 이 값들을 볼록 계수로 평균한 것이므로 역시 $\gamma$보다 작고, $F \cap H = \emptyset$이다. $F = \{v\}$일 때도 $\langle c, v \rangle > \gamma$이므로 $F \cap H = \emptyset$이다. 거꾸로 $v \in F$이고 $F \ne \{v\}$이면 $F = \operatorname{conv}(F \cap \operatorname{ext} P)$이므로 $v$와 다른 $w \in F \cap \operatorname{ext} P$가 있고, (가)에 의해 $z_w \in F \cap H$이다.

**(2)의 (i)의 증명.** (나)를 $F = P$에 쓰면 $Q \ne \emptyset$이다. $H$는 두 부등식 $\langle c, x \rangle \le \gamma$, $\langle -c, x \rangle \le -\gamma$의 해집합이므로 [[polyhedron|다면체]]이고, 다포체의 (5)에 의해 $Q$는 다포체이다.

*$F \cap H$ 꼴이 $Q$의 면 전체이다.* 다포체의 (1)의 (i)에 의해 $P$는 어떤 $r_1, \dots, r_m \in \mathbb{R}^n$과 실수 $b_1, \dots, b_m$에 대하여 모든 $j \in \{1, \dots, m\}$에서 $\langle r_j, x \rangle \le b_j$인 $x$ 전체의 집합이다.
$$
\begin{aligned}
r_{m+1} &= c, & b_{m+1} &= \gamma, \\
r_{m+2} &= -c, & b_{m+2} &= -\gamma
\end{aligned}
$$
로 두면 $Q$는 모든 $j \in \{1, \dots, m + 2\}$에서 $\langle r_j, x \rangle \le b_j$인 $x$ 전체의 집합이다. $P_J$를 $P$의 $m$개의 부등식에 대한 것, $Q_J$를 $Q$의 $m + 2$개의 부등식에 대한 것이라 하자(등호로 정하는 면의 기호이다). $Q$의 모든 점에서 $m + 1$번째와 $m + 2$번째 부등식은 등호이므로, 모든 $J \subseteq \{1, \dots, m + 2\}$에서
$$
Q_J = P_{J \cap \{1, \dots, m\}} \cap H
$$
이다.

$F$가 $v$를 품는 $P$의 면이면 등호로 정하는 면의 (2)에 의해 $F = P_J$인 $J \subseteq \{1, \dots, m\}$이 있고, $F \cap H = Q_J$는 그 항목의 (1)에 의해 $Q$의 면이다. 거꾸로 $D$가 $Q$의 면이라 하자. $D = \emptyset$이면 (나)에 의해 $D = \{v\} \cap H$이다. $D \ne \emptyset$이면 등호로 정하는 면의 (2)에 의해 $D = Q_J$인 $J \subseteq \{1, \dots, m + 2\}$가 있다. $F = P_{J \cap \{1, \dots, m\}}$으로 두면 $F$는 $P$의 면이고 $D = F \cap H$이다. $F \cap H \ne \emptyset$이므로 (나)에 의해 $v \in F$이다. 따라서 $F$를 $F \cap H$로 보내는 함수 $\Phi : [\{v\}, P] \to \mathscr{F}(Q)$가 정해지고 전사이다.

*순서.* $F$, $G$가 $v$를 품는 면이라 하자. $F \subseteq G$이면 $F \cap H \subseteq G \cap H$이다. 거꾸로 $F \cap H \subseteq G \cap H$라 하자. $w \in F \cap \operatorname{ext} P$이고 $w \ne v$이면 (가)에 의해 $z_w \in F \cap H \subseteq G$이고, 다시 (가)에 의해 $w \in G$이다. $v \in G$이므로 $F \cap \operatorname{ext} P \subseteq G \cap \operatorname{ext} P$이고, 다포체의 면의 (2)에 의해 $F \subseteq G$이다. 특히 $\Phi(F) = \Phi(G)$이면 $F = G$이므로 $\Phi$는 단사이다. 따라서 $\Phi$는 순서동형사상이다.

*차원.* $F$가 $v$를 품는 $P$의 면이라 하자. [[face-lattice-of-a-polytope|면 순서격자]]의 (2)의 (ii)에 의해 $\{v\}$에서 $F$까지 $\mathscr{F}(P)$에서 $\lessdot$로 이은 길이 $\dim F$인 열이 있다. 그 항은 모두 $[\{v\}, P]$에 들므로, [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (5)의 (iii)과 (i)에 의해 $\Phi$는 이 열을 $\mathscr{F}(Q)$에서 $\Phi(\{v\}) = \emptyset$에서 $F \cap H$까지 $\lessdot$로 이은 열로 옮긴다. $Q$에 면 순서격자의 (2)의 (ii)를 쓰면 이 열의 길이는 $\dim(F \cap H) + 1$이다. 따라서 $\dim(F \cap H) = \dim F - 1$이다.

**(1)의 뒷부분.** 방금 보인 것을 $F = P$에 쓰면 $\dim Q = \dim P - 1$이다.

**(2)의 (ii)의 증명.** 두 꼭짓점 도형의 면 순서격자는 (i)에 의해 모두 $[\{v\}, P]$와 순서동형이므로 서로 순서동형이다.

**(3)의 증명.** (i) $w \in N$이면 $\operatorname{conv}\{v, w\}$는 $v$를 품는 모서리이다. 거꾸로 $E$가 $v$를 품는 모서리라 하자. $\dim E = 1$이므로 다포체의 (2)에 의해 $E = \operatorname{conv}\{x, y\}$, $\operatorname{ext} E = \{x, y\}$, $x \ne y$인 $x$, $y$가 있고, 다포체의 면의 (1)의 (ii)에 의해 $\operatorname{ext} E = E \cap \operatorname{ext} P$이다. $v \in E \cap \operatorname{ext} P$이므로 $v$는 $x$, $y$ 가운데 하나이고, 다른 하나를 $w$라 하면 $w \in N$, $E = \operatorname{conv}\{v, w\}$이다. $w$는 $\operatorname{ext} E - \{v\}$의 하나뿐인 원소이므로 $E$로 정해진다. 따라서 주어진 함수는 전단사이다.

(2)의 (i)에 의해 $E$를 $E \cap H$로 보내는 함수는 $v$를 품는 모서리 전체에서 $Q$의 $0$차원 면 전체로의 전단사이다. $w \in N$이고 $E = \operatorname{conv}\{v, w\}$이면 (가)에 의해 $z_w \in E \cap H$이므로 $E \cap H = \{z_w\}$이다. 따라서 $w$를 $z_w$로 보내는 함수는 $N$에서 $\operatorname{ext} Q$로의 전단사이고, $|N| = |\operatorname{ext} Q|$이다. 다포체의 (3)의 (ii)에 의해 이 수는 $\dim Q + 1 = \dim P$ 이상이다.

(ii) $u \in \operatorname{ext} P - \{v\}$라 하자. (가)에 의해 $z_u \in P \cap H = Q$이고, 다포체의 (1)의 (ii)에 의해 $Q = \operatorname{conv}(\operatorname{ext} Q)$이다. (i)의 전단사로 $\operatorname{ext} Q$ 위의 볼록 계수를 $N$ 위의 볼록 계수로 읽으면, $z_u = \sum_{w \in N} \mu(w)z_w$인 $N$ 위의 볼록 계수 $\mu$가 있다. $z_w - v = t_w(w - v)$이고 $\mu$의 값의 합이 $1$이므로
$$
\begin{aligned}
u - v &= t_u^{-1}(z_u - v) \\
&= t_u^{-1}\sum_{w \in N} \mu(w)(z_w - v) \\
&= \sum_{w \in N} t_u^{-1}\mu(w)t_w\,(w - v)
\end{aligned}
$$
이다. 곧 $u - v$는 $w - v$($w \in N$)에 $0$ 이상인 계수를 곱해 더한 것이다. $u = v$이면 계수를 모두 $0$으로 둔다. $x \in P$이면 $x = \sum_{u \in \operatorname{ext} P} \lambda(u)u$인 볼록 계수 $\lambda$가 있고 $x - v = \sum_{u \in \operatorname{ext} P} \lambda(u)(u - v)$이다. $\lambda(u) \ge 0$이므로 각 $u - v$의 식을 넣고 $w - v$마다 계수를 모으면 원하는 $s$를 얻는다.

(iii) $x \in P$이고 $s$가 (ii)의 것이면
$$
\begin{aligned}
&\langle a, x \rangle - \langle a, v \rangle \\
&\quad = \sum_{w \in N} s(w)\bigl(\langle a, w \rangle - \langle a, v \rangle\bigr)
\end{aligned}
$$
이다. 첫째 가정에서는 모든 항이 $0$ 이하이므로 $\langle a, x \rangle \le \langle a, v \rangle$이고, 따라서 $v \in \operatorname{Fc}_P(a)$이다. 둘째 가정에서 $x \ne v$이면 $s(w) > 0$인 $w \in N$이 있으므로 합이 음수이고 $\langle a, x \rangle < \langle a, v \rangle$이다. 따라서 $\operatorname{Fc}_P(a) = \{v\}$이다.

**(4)의 증명.** *$Q$가 있다.* 정수 $k \ge -1$에 대한 [[mathematical-induction|귀납법]]으로 다음을 보인다: $P \subseteq \mathbb{R}^n$이 다포체이고 $F$, $G$가 $F \subseteq G$, $F \ne G$, $\dim F = k$인 $P$의 면이면 (4)의 첫 문장의 $Q$가 있다.

$k = -1$이면 $F = \emptyset$이고 $G \ne \emptyset$이다. $Q = G$로 두면 면 순서격자의 (3)에 의해 $[\emptyset, G] = \mathscr{F}(G)$이고 $\dim G - (-1) - 1 = \dim G$이다.

$k \ge 0$이고 $k - 1$에서 성립한다고 하자. $F \ne \emptyset$이고, 면 순서격자의 (2)에 의해 $\dim G > \dim F \ge 0$이다. $G$는 다포체이고 등호로 정하는 면의 (4)에 의해 $F$는 $G$의 면이며, 면 순서격자의 (3)에 의해 $[F, G]$는 $\mathscr{F}(G)$에서 잡아도 같다. 다포체 $F$의 꼭짓점 $v$를 하나 잡으면 다포체의 면의 (1)의 (ii)에 의해 $v$는 $G$의 꼭짓점이다. (1)과 (2)를 $G$와 $v$에 쓰면 초평면 $H$가 있어 $Q_1 = G \cap H$는 차원이 $\dim G - 1$인 다포체이고, $K$를 $K \cap H$로 보내는 함수 $\Phi : [\{v\}, G] \to \mathscr{F}(Q_1)$은 순서동형사상이다. $\Phi$를 $[F, G]$로 제한하면 $\mathscr{F}(Q_1)$의 구간 $[F \cap H, Q_1]$로의 순서동형사상이다. $\Phi$가 단사이므로 $F \cap H \ne Q_1$이고, $\dim(F \cap H) = k - 1$이다. 귀납 가정을 $Q_1$과 그 두 면 $F \cap H$, $Q_1$에 쓰면, $[F \cap H, Q_1]$과 $\mathscr{F}(Q)$가 순서동형이고
$$
\begin{aligned}
\dim Q &= (\dim G - 1) - (k - 1) - 1 \\
&= \dim G - \dim F - 1
\end{aligned}
$$
인 다포체 $Q \subseteq \mathbb{R}^n$이 있다. 두 순서동형사상을 합성하면 된다.

*차원.* $\psi : [F, G] \to \mathscr{F}(Q)$가 순서동형사상이고 $K \in [F, G]$라 하자. $F$는 $[F, G]$의 최소 원소이므로 $\psi(F) = \emptyset$이다([[order-preserving-map|순서동형]]의 (6)의 (ii)). $F$에서 $K$까지 $\mathscr{F}(P)$에서 $\lessdot$로 이은 길이 $\dim K - \dim F$인 열의 항은 모두 $[F, G]$에 든다. (2)의 (i)의 차원을 구할 때처럼 $\psi$는 이것을 $\emptyset$에서 $\psi(K)$까지 $\lessdot$로 이은 열로 옮기고, 그 길이는 $\dim \psi(K) + 1$이다. 따라서 $\dim \psi(K) = \dim K - \dim F - 1$이다.
:::

## 예시와 반례

:::example[상자의 한 꼭짓점]
$P = \{x \in \mathbb{R}^3 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 2,\ 0 \le x_3 \le 3\}$과 $v = (0, 0, 0)$을 봅시다. $c = (-1, -1, -1)$, $\gamma = -\tfrac{1}{2}$이면 $\langle c, v \rangle = 0$이고 다른 꼭짓점에서의 값은 모두 $-1$ 이하이므로 조건이 성립합니다. 꼭짓점 도형은 $\bigl(\tfrac{1}{2}, 0, 0\bigr)$, $\bigl(0, \tfrac{1}{2}, 0\bigr)$, $\bigl(0, 0, \tfrac{1}{2}\bigr)$이 꼭짓점인 삼각형입니다.

$v$를 품는 면은 $\{v\}$, 모서리 셋, 직사각형 셋, $P$로 모두 여덟 개이고, 삼각형의 면도 $\emptyset$, 꼭짓점 셋, 모서리 셋, 삼각형 자신으로 여덟 개입니다. $N = \{(1, 0, 0), (0, 2, 0), (0, 0, 3)\}$이고, $x \in P$는
$$
\begin{aligned}
x = {}&x_1(1, 0, 0) + \tfrac{x_2}{2}(0, 2, 0) \\
&+ \tfrac{x_3}{3}(0, 0, 3)
\end{aligned}
$$
으로 쓰입니다.
:::

:::example[꼭짓점마다 꼭짓점 도형이 다른 사각뿔]
$P$가 $o = (0, 0, 1)$과 정사각형 $[0, 1]^2 \times \{0\}$의 네 꼭짓점의 볼록 껍질이라 합시다. $o$에서는 $c = (0, 0, 1)$, $\gamma = \tfrac{1}{2}$로 잘라, $x_3 = \tfrac{1}{2}$ 위에서 $0 \le x_1 \le \tfrac{1}{2}$, $0 \le x_2 \le \tfrac{1}{2}$인 정사각형을 얻습니다. 밑면의 꼭짓점 $v = (1, 1, 0)$에서는 $c = (1, 1, 0)$, $\gamma = \tfrac{3}{2}$으로 자릅니다. $v$에서의 값은 $2$, 다른 네 꼭짓점에서의 값은 $0$, $1$, $1$, $0$입니다. $v$를 품는 모서리의 다른 끝은 $(1, 0, 0)$, $(0, 1, 0)$, $o$이고 꼭짓점 도형은 삼각형입니다.
:::

:::counterexample[다른 꼭짓점이 같은 쪽에 놓인 직선]
$P = [0, 1]^2$, $v = (0, 0)$이고 $c = (-1, 0)$, $\gamma = -\tfrac{1}{2}$이라 합시다. $\langle c, v \rangle = 0 > \gamma$이지만 $\langle c, (0, 1) \rangle = 0$도 $\gamma$보다 크므로 꼭짓점 도형의 조건이 깨집니다. $H$는 직선 $x_1 = \tfrac{1}{2}$입니다. $v$를 품는 모서리 $\operatorname{conv}\{(0, 0), (0, 1)\}$은 $H$와 만나지 않으므로, $\{v\}$와 이 모서리가 모두 공집합으로 옮겨집니다. (2)의 대응은 단사가 아닙니다.
:::

:::counterexample[계수의 합이 1보다 큰 점]
(3)의 (ii)에서 $x$가 $\{v\} \cup N$의 볼록 껍질에 든다고 할 수는 없습니다. $P = [0, 1]^2$, $v = (0, 0)$이면 $N = \{(1, 0), (0, 1)\}$이고, 꼭짓점 $(1, 1)$은 $(1, 0) + (0, 1)$로 쓰입니다. 계수의 합은 $2$입니다. $(1, 1)$은 극점이므로 다른 꼭짓점들의 볼록 결합으로 쓸 수 없습니다.
:::

## 확인 질문

:::check[선분의 꼭짓점 도형]
$P = \operatorname{conv}\{v, w\}$이고 $v \ne w$이면 $v$에서의 꼭짓점 도형은 무엇입니까? (2)의 대응을 모두 적으십시오.

---

$v$와 $w$ 사이의 한 점 $z_w$로 된 집합입니다. $v$를 품는 면은 $\{v\}$와 $P$ 둘뿐이고, $\{v\}$는 $\emptyset$으로, $P$는 $\{z_w\}$로 옮겨집니다. 차원은 $0$, $1$에서 $-1$, $0$으로 $1$씩 줄어듭니다.
:::

:::check[모서리 위의 구간]
$P$가 $4$차원 다포체이고 $E$가 $P$의 모서리입니다. $E$를 품는 $P$의 $2$차원 면은 적어도 몇 개입니까?

---

$3$개입니다. (4)에 의해 $[E, P]$는 차원이 $4 - 1 - 1 = 2$인 다포체 $Q$의 면 순서격자와 순서동형이고, $E$를 품는 $2$차원 면은 $Q$의 $0$차원 면, 곧 꼭짓점에 대응합니다. [[polytope|다포체]]의 (3)의 (ii)에 의해 $Q$의 꼭짓점은 $3$개 이상입니다. $P$가 단체이면 $E$의 두 꼭짓점이 아닌 꼭짓점이 셋이어서 정확히 $3$개입니다.
:::
