---
title: 꼭짓점을 가르는 선형함수
title_en: Linear Functions Separating the Vertices
aliases: [꼭짓점마다 값이 다른 선형함수, 맨 위 꼭짓점, 내려가는 모서리, 일반적인 방향, generic linear function on a polytope, linear function in general position, edges directed by a linear function]
kind: lemma
field: convex-geometry
msc: ["52B05", "52B11"]
level: undergrad
summary: "유한 개의 점에서 값이 모두 다른 선형함수가 늘 있고, 주어진 선형함수의 대소를 지키면서 그렇게 바꿀 수도 있다. 다포체의 꼭짓점에서 값이 모두 다른 선형함수를 잡으면, 면마다 이웃한 꼭짓점보다 모두 높은 꼭짓점은 가장 높은 꼭짓점 하나뿐이다."
requires: [coefficients-of-polynomial-function, counting-by-fibres, archimedean-property, maximum-of-finite-set, standard-inner-product, polytope, face-of-a-polytope, faces-by-active-inequalities, vertex-figure-of-a-polytope, simple-and-simplicial-polytopes]
proof: full
sources:
  - ref: beck-haase-sottile-brion
    loc: "Lawrence–Varchenko 공식의 문단, p.4; 'Valuations' 절, 식 (15)와 (16) 사이, p.12"
    checked: original
    note: "p.4 는 단순 다포체에서 어느 모서리와도 수직이 아닌 방향 벡터 ξ 를 잡고, 꼭짓점마다 모서리를 ξ 와의 내적의 부호로 나눈다. 이 항목에서 꼭짓점의 모서리를 올라가는 것과 내려가는 것으로 나누는 것과 같다. p.12 는 일반적인(generic) 방향 벡터 ξ 를 잡으면 면마다 ξ 와의 내적이 한 꼭짓점에서 최댓값을 갖는다고 적고, 그 벡터가 있다는 것을 따로 증명하지 않는다. (3)의 (i)이 이 문장에 해당한다. (1)과 (2)는 그런 벡터를 식으로 적은 것이다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, 'Faces', p.83"
    checked: original
    note: "선형함수가 가장 큰 값을 갖는 점들로 면을 정하는 것이 이 항목의 면과 같다."
  - ref: gallier-convex-sets
    loc: "7.1 절 Proposition 7.3 과 그 앞의 문단, p.116–117"
    checked: original
    note: "출처는 점을 (λ, λ², …, λ^d) 만큼 움직여 일반 위치에 있는 직선을 얻으며, 영이 아닌 다항식의 근이 유한 개라는 것을 쓴다. (1)에서 c_t 의 거듭제곱을 고르는 것과 같은 방법이고, 구하는 대상은 직선으로 이 항목과 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$를 준다. [[polytope|다포체]], 면과 $\operatorname{Fc}_P$와 꼭짓점과 모서리([[face-of-a-polytope|다포체의 면]])는 각 항목의 것이고, $\operatorname{ext} P$는 $P$의 꼭짓점 전체의 집합이다. $v$가 $P$의 꼭짓점이고 $F$가 $v$를 품는 면일 때 $\mathscr{E}_v(F)$는 [[simple-and-simplicial-polytopes|단순 다포체와 단체 다포체]]의 것으로, $v$를 품고 $F$에 포함되는 $P$의 모서리 전체의 집합이다.

**가르는 벡터.** $V \subseteq \mathbb{R}^n$이 유한집합이고 $c \in \mathbb{R}^n$이라 하자. $V$의 서로 다른 두 점 $v$, $w$에서 늘 $\langle c, v \rangle \ne \langle c, w \rangle$이면, 그리고 그때에만 $c$가 $V$를 **가른다**(separates the points)고 한다. 이때 $-c$도 $V$를 가른다. $V$가 공집합이거나 한 점 집합이면 모든 $c$가 $V$를 가른다.

**이웃과 내려가는 모서리.** $P \subseteq \mathbb{R}^n$이 다포체라 하자. 모서리는 $\operatorname{conv}\{v, w\}$ 꼴이고 여기서 $v$, $w$는 $P$의 서로 다른 꼭짓점이다. $\operatorname{conv}\{v, w\}$가 $P$의 모서리일 때 $v$와 $w$는 서로 **이웃**이라 한다. $c$가 $\operatorname{ext} P$를 가른다고 하자. 모서리 $\operatorname{conv}\{v, w\}$는 $\langle c, w \rangle < \langle c, v \rangle$이면 $v$에서 **내려간다**고 하고, $\langle c, w \rangle > \langle c, v \rangle$이면 $v$에서 **올라간다**고 한다. 모서리는 두 끝점 가운데 꼭 한 곳에서 내려가고 다른 곳에서 올라간다. $v \in \operatorname{ext} P$이고 $F$가 $v$를 품는 면이면, $\mathscr{E}_v(F)$의 모서리 가운데 $v$에서 내려가는 것의 개수를 $\operatorname{down}_c(v, F)$로 쓴다.

다음이 성립한다.

1. (가르는 벡터가 있다) $V \subseteq \mathbb{R}^n$이 유한집합이라 하자. 자연수 $t$에 대하여
   $$
   c_t = (1, t, t^2, \dots, t^{n-1}) \in \mathbb{R}^n
   $$
   으로 두면, $c_t$가 $V$를 가르는 자연수 $t$가 있다. 그런 $t$ 가운데 가장 작은 것을 $t_V$로 쓴다.
2. (주어진 대소를 지키기) $V \subseteq \mathbb{R}^n$이 유한집합이고 $a \in \mathbb{R}^n$이라 하자. 다음 두 조건을 만족하는 자연수 $s$가 있다. $c = sa + c_{t_V}$는 $V$를 가른다. $v, w \in V$이고 $\langle a, v \rangle < \langle a, w \rangle$이면 $\langle c, v \rangle < \langle c, w \rangle$이다. 그런 $s$ 가운데 가장 작은 것을 쓰면 $c$는 $V$와 $a$로 정해진다.
3. (맨 위와 맨 아래의 꼭짓점) $P \subseteq \mathbb{R}^n$이 다포체이고 $c$가 $\operatorname{ext} P$를 가르며 $F$가 $P$의 공집합이 아닌 면이라 하자.
   - (i) $c$는 $\operatorname{ext} F$를 가르고, $\operatorname{Fc}_F(c) = \{p\}$이고 $\operatorname{Fc}_F(-c) = \{q\}$인 $F$의 꼭짓점 $p$, $q$가 있다. 곧 $x \in F$가 $p$도 $q$도 아니면 $\langle c, q \rangle < \langle c, x \rangle < \langle c, p \rangle$이다. $p$를 $c$에 대한 $F$의 **맨 위 꼭짓점**, $q$를 **맨 아래 꼭짓점**이라 한다. $p = q$인 것은 정확히 $\dim F = 0$일 때이다.
   - (ii) $v$가 $F$의 꼭짓점이라 하자. $v$가 $F$의 맨 위 꼭짓점인 것은 정확히 $\mathscr{E}_v(F)$의 모든 모서리가 $v$에서 내려갈 때, 곧 $\operatorname{down}_c(v, F) = |\mathscr{E}_v(F)|$일 때이다. $v$가 $F$의 맨 아래 꼭짓점인 것은 정확히 $\operatorname{down}_c(v, F) = 0$일 때이다.
4. (이웃을 따라 모두 닿는다) $P \subseteq \mathbb{R}^n$이 다포체이고 $S \subseteq \operatorname{ext} P$가 공집합이 아니라 하자. $S$의 점의 이웃이 모두 $S$의 점이면 $S = \operatorname{ext} P$이다.
5. (한 면을 맨 위나 맨 아래에 놓기) $P \subseteq \mathbb{R}^n$이 다포체이고 $F$가 $P$의 공집합이 아닌 면이라 하자.
   - (i) $\operatorname{ext} P$를 가르고, 모든 $v \in \operatorname{ext} F$와 모든 $w \in \operatorname{ext} P - \operatorname{ext} F$에서 $\langle c, w \rangle < \langle c, v \rangle$인 $c \in \mathbb{R}^n$이 있다.
   - (ii) $\operatorname{ext} P$를 가르고, 모든 $v \in \operatorname{ext} F$와 모든 $w \in \operatorname{ext} P - \operatorname{ext} F$에서 $\langle c, v \rangle < \langle c, w \rangle$인 $c \in \mathbb{R}^n$이 있다. 이런 $c$에 대하여 $v \in \operatorname{ext} F$이면, $v$를 품고 $F$에 포함되지 않는 $P$의 모서리는 모두 $v$에서 올라가고 $\operatorname{down}_c(v, P) = \operatorname{down}_c(v, F)$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle x, y \rangle$. Polytopes, faces, $\operatorname{Fc}_P$, vertices and edges are those of the respective entries, and $\operatorname{ext} P$ is the set of all vertices of $P$. If $v$ is a vertex of $P$ and $F$ is a face containing $v$, then $\mathscr{E}_v(F)$, from the entry on simple and simplicial polytopes, is the set of all edges of $P$ that contain $v$ and are contained in $F$.

**Separating vector.** Let $V \subseteq \mathbb{R}^n$ be a finite set and $c \in \mathbb{R}^n$. We say that $c$ **separates the points** of $V$ if and only if $\langle c, v \rangle \ne \langle c, w \rangle$ for any two distinct points $v$, $w$ of $V$. Then $-c$ also separates the points of $V$. If $V$ is empty or has a single point, every $c$ separates the points of $V$.

**Neighbours and descending edges.** Let $P \subseteq \mathbb{R}^n$ be a polytope. Every edge has the form $\operatorname{conv}\{v, w\}$ with distinct vertices $v$, $w$ of $P$. If $\operatorname{conv}\{v, w\}$ is an edge of $P$, then $v$ and $w$ are called **neighbours** of each other. Let $c$ separate the points of $\operatorname{ext} P$. The edge $\operatorname{conv}\{v, w\}$ **descends** from $v$ if $\langle c, w \rangle < \langle c, v \rangle$, and **ascends** from $v$ if $\langle c, w \rangle > \langle c, v \rangle$. An edge descends from exactly one of its two endpoints and ascends from the other. If $v \in \operatorname{ext} P$ and $F$ is a face containing $v$, then $\operatorname{down}_c(v, F)$ denotes the number of edges in $\mathscr{E}_v(F)$ that descend from $v$.

The following hold.

1. (Separating vectors exist) Let $V \subseteq \mathbb{R}^n$ be a finite set. For a natural number $t$ put
   $$
   c_t = (1, t, t^2, \dots, t^{n-1}) \in \mathbb{R}^n.
   $$
   There is a natural number $t$ such that $c_t$ separates the points of $V$. The least such $t$ is denoted by $t_V$.
2. (Keeping a given order) Let $V \subseteq \mathbb{R}^n$ be a finite set and $a \in \mathbb{R}^n$. There is a natural number $s$ satisfying the following two conditions. The vector $c = sa + c_{t_V}$ separates the points of $V$. If $v, w \in V$ and $\langle a, v \rangle < \langle a, w \rangle$, then $\langle c, v \rangle < \langle c, w \rangle$. Taking the least such $s$, the vector $c$ is determined by $V$ and $a$.
3. (Top and bottom vertices) Let $P \subseteq \mathbb{R}^n$ be a polytope, let $c$ separate the points of $\operatorname{ext} P$, and let $F$ be a nonempty face of $P$.
   - (i) $c$ separates the points of $\operatorname{ext} F$, and there are vertices $p$, $q$ of $F$ with $\operatorname{Fc}_F(c) = \{p\}$ and $\operatorname{Fc}_F(-c) = \{q\}$. That is, if $x \in F$ is neither $p$ nor $q$, then $\langle c, q \rangle < \langle c, x \rangle < \langle c, p \rangle$. We call $p$ the **top vertex** and $q$ the **bottom vertex** of $F$ with respect to $c$. We have $p = q$ if and only if $\dim F = 0$.
   - (ii) Let $v$ be a vertex of $F$. Then $v$ is the top vertex of $F$ if and only if every edge in $\mathscr{E}_v(F)$ descends from $v$, that is, $\operatorname{down}_c(v, F) = |\mathscr{E}_v(F)|$. And $v$ is the bottom vertex of $F$ if and only if $\operatorname{down}_c(v, F) = 0$.
4. (Neighbours reach everything) Let $P \subseteq \mathbb{R}^n$ be a polytope and let $S \subseteq \operatorname{ext} P$ be nonempty. If all neighbours of points of $S$ are points of $S$, then $S = \operatorname{ext} P$.
5. (Placing a face at the top or at the bottom) Let $P \subseteq \mathbb{R}^n$ be a polytope and $F$ a nonempty face of $P$.
   - (i) There is $c \in \mathbb{R}^n$ that separates the points of $\operatorname{ext} P$ and satisfies $\langle c, w \rangle < \langle c, v \rangle$ for all $v \in \operatorname{ext} F$ and all $w \in \operatorname{ext} P - \operatorname{ext} F$.
   - (ii) There is $c \in \mathbb{R}^n$ that separates the points of $\operatorname{ext} P$ and satisfies $\langle c, v \rangle < \langle c, w \rangle$ for all $v \in \operatorname{ext} F$ and all $w \in \operatorname{ext} P - \operatorname{ext} F$. For such $c$ and $v \in \operatorname{ext} F$, every edge of $P$ that contains $v$ and is not contained in $F$ ascends from $v$, and $\operatorname{down}_c(v, P) = \operatorname{down}_c(v, F)$.
:::

## 직관

다포체 모양의 바위를 땅 위에 놓고 점 $x$의 높이를 $\langle c, x \rangle$라 합시다. 바위를 조금만 기울이면 높이가 같은 두 꼭짓점이 없게 할 수 있습니다. (1)과 (2)는 그 기울이는 방법을 식으로 적은 것입니다. (2)에서 $a$는 처음의 방향이고, $s$를 크게 잡는 것은 기울이는 정도를 작게 잡는 것과 같습니다. 이미 높낮이가 다르던 꼭짓점의 차례는 바뀌지 않고, 높이가 같던 꼭짓점끼리만 새로 차례가 정해집니다.

이제 개미 한 마리가 꼭짓점에 앉아 모서리만 살핀다고 합시다. 모서리가 모두 내려가면 개미는 봉우리에 있다고 말하고 싶을 것입니다. 울퉁불퉁한 산에서는 작은 언덕의 꼭대기에서도 그렇게 보입니다. 다포체는 볼록하므로 그런 착각이 생기지 않습니다. (3)의 (ii)는 모서리만 보고 내린 판단이 언제나 옳다는 것이고, $P$ 전체뿐 아니라 면 하나하나에서도 그렇다는 것입니다.

(4)는 이 사실에서 나옵니다. 꼭짓점들이 모서리로 이어지지 않는 두 무리로 갈라져 있다면, 무리마다 가장 높은 꼭짓점이 있고 둘 다 봉우리로 보일 것입니다. 봉우리는 하나뿐이므로 그럴 수 없습니다.

"가른다"는 점들의 값을 모두 다르게 한다는 말입니다. 두 집합을 초평면의 양쪽에 두는 [[half-space|분리한다]]와는 다른 말입니다.

## 증명

:::idea
$v \ne w$이면 $\langle c_t, v - w \rangle$은 $t$의 영이 아닌 다항함수이므로 $0$이 되는 $t$가 유한 개뿐이다. (3)의 (ii)는 다포체가 꼭짓점 $v$에서 $v$의 이웃들 쪽으로 뻗은 뿔 안에 든다는 [[vertex-figure-of-a-polytope|꼭짓점 도형]]의 (3)에서 나온다.
:::

:::hint
$\langle c_t, v - w \rangle$을 $t$의 다항함수로 쓰면 계수가 무엇입니까? 근은 몇 개까지 있을 수 있습니까?
:::

:::hint
(4)에서는 $S$에 드는 꼭짓점 가운데 가장 높은 것을 보고, $S$에 들지 않는 꼭짓점 가운데 가장 높은 것도 봅니다.
:::

:::proof
**모서리의 꼴.** 다포체의 면의 (1)의 (ii)에 의해 모서리 $E$는 $1$차원 다포체이고 $\operatorname{ext} E = E \cap \operatorname{ext} P$이다. [[polytope|다포체]]의 (2)에 의해 $E = \operatorname{conv}\{v, w\}$이고 $v \ne w$, $\operatorname{ext} E = \{v, w\}$이다. 따라서 $v$를 품는 모서리의 다른 끝점 $w$는 하나로 정해진다.

**(1)의 증명.** $v$, $w$가 $V$의 서로 다른 점이면
$$
\begin{aligned}
g_{v,w}(t) &= \langle c_t, v - w \rangle \\
&= \sum_{j=1}^{n} (v_j - w_j)\,t^{j-1}
\end{aligned}
$$
은 실수 $t$의 다항함수이고, $v_j \ne w_j$인 $j$가 있으므로 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (2)의 (iii)에 의해 영함수가 아니다. 그 항목의 (4)에 의해 차수는 $n - 1$ 이하이고, (7)의 (i)에 의해 서로 다른 근은 $n - 1$개를 넘지 않는다. $M = |V|^2(n - 1) + 1$이라 하자. $v \ne w$, $1 \le t \le M$, $g_{v,w}(t) = 0$인 세 쌍 $(v, w, t)$($v, w \in V$, $t$는 자연수)는, $(v, w)$마다 세면 [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $|V|^2(n - 1)$개 이하이다. $1 \le t \le M$이고 $c_t$가 $V$를 가르지 않는 자연수 $t$마다 이런 세 쌍이 하나 이상 있으므로, 그런 $t$는 $M - 1$개 이하이다. 따라서 $c_t$가 $V$를 가르는 $t \in \{1, \dots, M\}$이 있다.

**(2)의 증명.** $t = t_V$라 하자. $v, w \in V$이고 $\langle a, v \rangle < \langle a, w \rangle$인 순서쌍 $(v, w)$마다 [[archimedean-property|아르키메데스 성질]]의 (2)에 의해
$$
\begin{aligned}
&\langle c_t, v \rangle - \langle c_t, w \rangle \\
&\quad < s\bigl(\langle a, w \rangle - \langle a, v \rangle\bigr)
\end{aligned}
$$
인 자연수 $s$가 있다. 그 가운데 가장 작은 것을 $s_{v,w}$라 하자. $\langle a, w \rangle - \langle a, v \rangle > 0$이므로 $s \ge s_{v,w}$이면 이 부등식이 성립한다. 이런 순서쌍은 유한 개이므로 [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)에 의해 모든 $s_{v,w}$ 이상인 자연수 $s$가 있다(순서쌍이 없으면 $s = 1$로 잡는다). $c = sa + c_t$라 하면 위의 부등식은 $\langle c, v \rangle < \langle c, w \rangle$과 같은 말이다. 이것이 둘째 조건이다.

$v$, $w$가 $V$의 서로 다른 점이라 하자. $\langle a, v \rangle \ne \langle a, w \rangle$이면 둘째 조건에 의해 $\langle c, v \rangle \ne \langle c, w \rangle$이다. $\langle a, v \rangle = \langle a, w \rangle$이면 $\langle c, v \rangle - \langle c, w \rangle = \langle c_t, v \rangle - \langle c_t, w \rangle$이고, $c_t$가 $V$를 가르므로 이 수는 $0$이 아니다. 따라서 $c$는 $V$를 가른다.

**(3)의 증명.** (i) 다포체의 면의 (1)의 (ii)에 의해 $F$는 다포체이고 $\operatorname{ext} F = F \cap \operatorname{ext} P$이므로 $c$는 $\operatorname{ext} F$를 가른다. $\operatorname{Fc}_F(c)$는 $F$의 공집합이 아닌 면이고, 그 꼭짓점은 $F$의 꼭짓점이면서 $\langle c, \cdot \rangle$의 값이 모두 같다. $c$가 $\operatorname{ext} F$를 가르므로 꼭짓점은 하나뿐이다. 다포체는 꼭짓점들의 볼록 껍질이므로 $\operatorname{Fc}_F(c) = \{p\}$이다. $-c$에 같은 말을 쓰면 $\operatorname{Fc}_F(-c) = \{q\}$이다. $\operatorname{Fc}_F$의 정의에 의해 $x \in F$가 $p$와 다르면 $\langle c, x \rangle < \langle c, p \rangle$이고, $q$와 다르면 $\langle c, q \rangle < \langle c, x \rangle$이다. $p = q$이면 $\langle c, \cdot \rangle$은 $F$ 위에서 최댓값과 최솟값이 같아 상수이므로 $F = \operatorname{Fc}_F(c) = \{p\}$이고 $\dim F = 0$이다. 거꾸로 $\dim F = 0$이면 $F$는 한 점이므로 $p = q$이다.

(ii) $v$가 $F$의 맨 위 꼭짓점이라 하자. $\operatorname{conv}\{v, w\} \in \mathscr{E}_v(F)$이면 $w \in F$이고 $w \ne v$이므로 (i)에 의해 $\langle c, w \rangle < \langle c, v \rangle$이다. 곧 이 모서리는 $v$에서 내려간다.

거꾸로 $\mathscr{E}_v(F)$의 모든 모서리가 $v$에서 내려간다고 하자. $\dim F = 0$이면 $F = \{v\}$이므로 $v$는 맨 위 꼭짓점이다. $\dim F \ge 1$이라 하자. [[faces-by-active-inequalities|등호로 정하는 면]]의 (4)에 의해 다포체 $F$의 면은 정확히 $F$에 포함되는 $P$의 면이므로, $v$를 품는 $F$의 모서리는 정확히 $\mathscr{E}_v(F)$의 원소이다. 따라서 $v$와 다르고 $\operatorname{conv}\{v, w\}$가 $F$의 모서리인 모든 $w \in \operatorname{ext} F$에서 $\langle c, w \rangle < \langle c, v \rangle$이다. 다포체 $F$에 꼭짓점 도형의 (3)의 (iii)을 쓰면 $\operatorname{Fc}_F(c) = \{v\}$이다.

$-c$에 대해서는 내려가는 모서리와 올라가는 모서리가 서로 바뀐다. 따라서 $v$가 $c$에 대한 $F$의 맨 아래 꼭짓점인 것은, $v$가 $-c$에 대한 $F$의 맨 위 꼭짓점인 것과 같고, $\mathscr{E}_v(F)$의 모든 모서리가 $c$에 대하여 $v$에서 올라가는 것과 같다.

**(4)의 증명.** (1)에 의해 $\operatorname{ext} P$를 가르는 $c$를 잡고, $P$의 맨 위 꼭짓점을 $p$라 하자. $S$는 공집합이 아닌 유한집합이므로 $\langle c, \cdot \rangle$의 값이 가장 큰 $v \in S$가 있다. $v$의 이웃은 $S$의 점이고 $c$가 $\operatorname{ext} P$를 가르므로 $v$의 이웃에서의 값은 $v$에서의 값보다 작다. 곧 $\mathscr{E}_v(P)$의 모든 모서리가 $v$에서 내려가므로 $F = P$인 (3)의 (ii)에 의해 $v = p$이다. 따라서 $p \in S$이다.

$S' = \operatorname{ext} P - S$라 하자. $v \in S'$에 $S$의 점인 이웃 $w$가 있다면 $v$는 $w$의 이웃이므로 가정에 의해 $v \in S$가 되어 어긋난다. 따라서 $S'$의 점의 이웃은 모두 $S'$의 점이다. $S'$이 공집합이 아니라면 앞 문단을 $S'$에 써서 $p \in S'$이고, 이것은 $p \in S$와 어긋난다. 따라서 $S' = \emptyset$이다.

**(5)의 증명.** $F$는 공집합이 아닌 면이므로 $F = \operatorname{Fc}_P(a)$인 $a \in \mathbb{R}^n$이 있다. $P$ 위에서 $\langle a, x \rangle$의 최댓값을 $\beta$라 하자. $v \in \operatorname{ext} F$이면 $\langle a, v \rangle = \beta$이다. $w \in \operatorname{ext} P - \operatorname{ext} F$이면 $\operatorname{ext} F = F \cap \operatorname{ext} P$이므로 $w \notin F$이고 $\langle a, w \rangle < \beta$이다. (2)를 $V = \operatorname{ext} P$와 $a$에 쓰면 (i)의 $c$를 얻고, $-a$에 쓰면 (ii)의 $c$를 얻는다.

(ii)의 $c$에 대하여 $v \in \operatorname{ext} F$이고 $E = \operatorname{conv}\{v, w\}$가 $F$에 포함되지 않는 $P$의 모서리라 하자. $w \in F$이면 $F$가 볼록이므로 $E \subseteq F$가 되어 어긋난다. 따라서 $w \in \operatorname{ext} P - \operatorname{ext} F$이고 $\langle c, v \rangle < \langle c, w \rangle$, 곧 $E$는 $v$에서 올라간다. $v$에서 내려가는 $\mathscr{E}_v(P)$의 모서리는 모두 $F$에 포함되므로 $\operatorname{down}_c(v, P) = \operatorname{down}_c(v, F)$이다.
:::

## 예시와 반례

:::example[가장 작은 t를 찾기]
$V = \{(0, 2), (1, 1), (2, 0)\} \subseteq \mathbb{R}^2$라 합시다. $c_1 = (1, 1)$과의 내적은 세 점에서 모두 $2$입니다. $c_2 = (1, 2)$와의 내적은 차례로 $4$, $3$, $2$입니다. 따라서 $t_V = 2$입니다.
:::

:::example[정육면체의 윗면을 맨 아래에 놓기]
$P = [0, 1]^3$이고 $F = \{x \in P : x_3 = 1\}$이라 합시다. 정육면체에서 $c_1 = (1, 1, 1)$은 꼭짓점을 가르지 못하고, $c_2 = (1, 2, 4)$는 여덟 꼭짓점에서 $0, 1, \dots, 7$을 한 번씩 값으로 가지므로 $t_V = 2$입니다.

$F = \operatorname{Fc}_P(a)$인 $a = (0, 0, 1)$ 대신 $-a$에 (2)를 쓰면 $c = (1, 2, 4 - s)$입니다. $F$의 꼭짓점에서의 값은 $4 - s$ 이상 $7 - s$ 이하이고, 나머지 꼭짓점에서의 값은 $0$, $1$, $2$, $3$입니다. $F$의 꼭짓점이 모두 더 낮으려면 $7 - s < 0$이어야 하므로 가장 작은 $s$는 $8$이고 $c = (1, 2, -4)$입니다. 윗면이던 $F$가 $c$로 잰 높이에서는 맨 아래에 놓입니다.
:::

:::counterexample[가르지 않는 벡터]
(3)에서 $c$가 $\operatorname{ext} P$를 가른다는 가정을 뺄 수 없습니다. $P = [0, 1]^2$이고 $c = (1, 0)$이면 $\operatorname{Fc}_P(c)$는 점이 아니라 $(1, 0)$과 $(1, 1)$을 잇는 모서리입니다. 이 두 꼭짓점은 $P$에서 $\langle c, \cdot \rangle$의 값이 가장 크지만, 둘을 잇는 모서리는 어느 쪽에서도 내려가지 않습니다.
:::

:::counterexample[볼록이 아닌 다각형의 두 봉우리]
(3)의 (ii)는 다포체가 볼록이라는 것에서 나옵니다. 꼭짓점이 차례로 $(0, 0)$, $(4, 0)$, $(5, 4)$, $(2, 1)$, $(-1, 3)$인 오각형은 $(2, 1)$에서 안으로 꺾여 있어 볼록이 아닙니다. 둘째 좌표를 높이로 보면 $(5, 4)$는 두 이웃 $(4, 0)$과 $(2, 1)$보다 높고, $(-1, 3)$도 두 이웃 $(2, 1)$과 $(0, 0)$보다 높습니다. 이웃보다 모두 높은 꼭짓점이 둘입니다.
:::

## 확인 질문

:::check[삼각형의 꼭짓점에서 내려가는 모서리]
$P$가 삼각형이고 $c$가 $\operatorname{ext} P$를 가릅니다. 세 꼭짓점에서의 $\operatorname{down}_c(v, P)$를 모두 모으면 어떤 수들입니까?

---

$0$, $1$, $2$입니다. 삼각형에서는 어느 두 꼭짓점도 이웃입니다. 값이 가장 작은 꼭짓점에서는 내려가는 모서리가 없고, 가운데 꼭짓점에서는 하나, 가장 큰 꼭짓점에서는 둘입니다.
:::

:::check[맨 위 꼭짓점의 이웃]
$P$가 $3$차원 다포체이고 $c$가 $\operatorname{ext} P$를 가릅니다. 값이 두 번째로 큰 꼭짓점은 맨 위 꼭짓점의 이웃입니까?

---

그렇습니다. 값이 두 번째로 큰 꼭짓점 $v$가 맨 위 꼭짓점 $p$의 이웃이 아니라면 $v$의 이웃은 모두 $v$보다 값이 작습니다. 그러면 (3)의 (ii)에 의해 $v$가 맨 위 꼭짓점이 되어 어긋납니다. 이 논증에는 차원이 $1$ 이상이라는 것만 필요합니다.
:::
