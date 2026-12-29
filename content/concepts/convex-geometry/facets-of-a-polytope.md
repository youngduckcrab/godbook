---
title: 패싯
title_en: Facets of a Polytope
aliases: [다포체의 패싯, 패싯의 부등식, 여차원이 2인 면, 남는 것이 없는 부등식 모임, facets, facet-defining inequalities, irredundant description, ridge]
kind: theorem
field: convex-geometry
msc: ["52B05", "90C05"]
level: undergrad
summary: "차원이 공간의 차원과 같은 다포체의 패싯은 저마다 양의 배수를 빼고 하나뿐인 일차부등식을 주고, 다포체는 이 부등식들의 해집합이다. 다포체를 정하는 부등식의 모임은 이 부등식들을 빠짐없이 품는다. 다포체 자신이 아닌 면은 그것을 품는 패싯들의 교집합이고, 차원이 2만큼 작은 면은 정확히 두 패싯에 포함된다."
requires: [standard-inner-product, polytope, face-of-a-polytope, relative-interior-of-a-polytope, orthogonal-complement, direction-space-of-a-convex-set, faces-by-active-inequalities, dimension-of-subspace, well-ordering-principle, order-properties-of-reals, linear-combination-and-span, finite-set, compact-metric-closed-and-bounded]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "4.1 절 Proposition 4.5, p.48–49"
    checked: original
    note: "출처는 내부가 공집합이 아닌 다면체를 더 줄일 수 없는 반공간의 교집합으로 적으면 그 반공간들이 차례를 빼고 하나로 정해진다는 것, 경계의 초평면마다 facet 이 하나씩 나온다는 것, 경계가 facet 들의 합집합이라는 것을 증명한다. (1)이 유계인 경우의 이 내용이다. 부등식 하나를 뺐을 때 생기는 점을 다포체의 점과 이어 초평면 위의 점을 얻는 논법은 출처의 (ii)와 같다. 출처는 유일성을 경계의 분해로 보이고, 이 항목은 직교 여공간의 차원으로 보인다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, 'Faces' 의 목록, p.83"
    checked: original
    note: "출처는 다포체가 facet 들이 정하는 반공간의 교집합이라는 것과 면이 그것을 품는 facet 들의 교집합이라는 것을 증명 없이 적는다. 앞의 것이 (1)의 (ii), 뒤의 것이 (2)이다. (2)는 공집합인 면을 넣고 다포체 자신을 뺀 진술이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 유클리드 거리의 위상을 준다. [[polytope|다포체]], 면과 진면과 패싯([[face-of-a-polytope|다포체의 면]]), 상대 내부([[relative-interior-of-a-polytope|다포체의 상대 내부]])는 각 항목의 것이다. 면 $\emptyset$의 차원은 $-1$이다.

(1)–(3)에서 $P \subseteq \mathbb{R}^n$은 $\dim P = n$인 다포체이다. $n$이 자연수이므로 $\dim P \ge 1$이다.

1. (패싯의 부등식) $P$의 패싯은 유한 개이고 하나 이상 있다. 서로 다른 패싯 전부를 $G_1, \dots, G_m$이라 하자.
   - (i) $i \in \{1, \dots, m\}$마다 $a_i \ne 0$인 $a_i \in \mathbb{R}^n$과 실수 $\beta_i$가 있어, 모든 $x \in P$에서 $\langle a_i, x \rangle \le \beta_i$이고 $G_i = \{x \in P : \langle a_i, x \rangle = \beta_i\}$이다. $a \in \mathbb{R}^n$, $a \ne 0$이고 $\beta$가 실수이며, 모든 $x \in P$에서 $\langle a, x \rangle \le \beta$이고 모든 $x \in G_i$에서 $\langle a, x \rangle = \beta$이면, $a = sa_i$이고 $\beta = s\beta_i$인 실수 $s > 0$이 있다.
   - (ii) $P$는 모든 $i \in \{1, \dots, m\}$에서 $\langle a_i, x \rangle \le \beta_i$인 $x \in \mathbb{R}^n$ 전체의 집합이다. $\operatorname{Int} P$는 모든 $i$에서 $\langle a_i, x \rangle < \beta_i$인 $x \in \mathbb{R}^n$ 전체의 집합이다. 따라서 $P - \operatorname{Int} P = G_1 \cup \cdots \cup G_m$이다.
   - (iii) (가장 작은 부등식 모임) $M$이 공집합이 아닌 유한집합이고, $j \in M$마다 정해진 $r_j \in \mathbb{R}^n$과 실수 $b_j$에 대하여 $P$가 모든 $j \in M$에서 $\langle r_j, x \rangle \le b_j$인 $x \in \mathbb{R}^n$ 전체의 집합이라 하자. 그러면 $i \in \{1, \dots, m\}$마다 $r_j = sa_i$, $b_j = s\beta_i$인 $j \in M$과 실수 $s > 0$이 있다. 따라서 $|M| \ge m$이다. $|M| = m$이면 이런 $j$는 $i$마다 하나뿐이고 $M$의 원소는 모두 이렇게 나온다.
2. (면은 패싯의 교집합이다) $F$가 $P$의 면이고 $F \ne P$이면, $F$를 품는 패싯이 있고 $F$는 $F$를 품는 모든 패싯의 교집합이다. $F = \emptyset$이어도 된다. 이때 $\emptyset$은 모든 패싯의 교집합이다. $P$를 품는 패싯은 없다.
3. (여차원이 $2$인 면) $n \ge 2$이고 $F$가 $\dim F = n - 2$인 $P$의 면이면, $F$를 품는 패싯은 정확히 둘이고 $F$는 그 둘의 교집합이다.
4. (차원에 관계없이) $P \subseteq \mathbb{R}^n$이 차원이 $1$ 이상인 다포체라 하자. $\dim P < n$이어도 된다.
   - (i) $F$가 $P$의 면이고 $F \ne P$이면, $F$를 품는 $P$의 패싯이 있고 $F$는 그런 패싯 모두의 교집합이다. $\dim P \ge 2$이고 $\dim F = \dim P - 2$이면, $F$를 품는 $P$의 패싯은 정확히 둘이다.
   - (ii) $F$, $G$가 $P$의 면이고 $F \subseteq G$, $\dim G - \dim F \ge 2$이면, $F \subseteq H \subseteq G$이고 $H \ne F$, $\dim H = \dim G - 1$인 $P$의 면 $H$가 있다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product and the topology of the Euclidean metric. Polytopes, faces, proper faces and facets, and relative interiors are those of the respective entries. The dimension of the face $\emptyset$ is $-1$.

In (1)–(3), $P \subseteq \mathbb{R}^n$ is a polytope with $\dim P = n$. Since $n$ is a natural number, $\dim P \ge 1$.

1. (Facet inequalities) $P$ has finitely many facets and at least one. Let $G_1, \dots, G_m$ be all the distinct facets.
   - (i) For each $i \in \{1, \dots, m\}$ there are $a_i \in \mathbb{R}^n$ with $a_i \ne 0$ and a real number $\beta_i$ such that $\langle a_i, x \rangle \le \beta_i$ for all $x \in P$ and $G_i = \{x \in P : \langle a_i, x \rangle = \beta_i\}$. If $a \in \mathbb{R}^n$, $a \ne 0$, $\beta$ is real, $\langle a, x \rangle \le \beta$ for all $x \in P$ and $\langle a, x \rangle = \beta$ for all $x \in G_i$, then $a = sa_i$ and $\beta = s\beta_i$ for some real $s > 0$.
   - (ii) $P$ is the set of all $x \in \mathbb{R}^n$ with $\langle a_i, x \rangle \le \beta_i$ for all $i \in \{1, \dots, m\}$. $\operatorname{Int} P$ is the set of all $x \in \mathbb{R}^n$ with $\langle a_i, x \rangle < \beta_i$ for all $i$. Hence $P - \operatorname{Int} P = G_1 \cup \cdots \cup G_m$.
   - (iii) (Smallest system of inequalities) Let $M$ be a nonempty finite set, and suppose that for given $r_j \in \mathbb{R}^n$ and real $b_j$ ($j \in M$), $P$ is the set of all $x \in \mathbb{R}^n$ with $\langle r_j, x \rangle \le b_j$ for all $j \in M$. Then for each $i \in \{1, \dots, m\}$ there are $j \in M$ and a real $s > 0$ with $r_j = sa_i$ and $b_j = s\beta_i$. Hence $|M| \ge m$. If $|M| = m$, there is only one such $j$ for each $i$, and every element of $M$ arises in this way.
2. (Faces are intersections of facets) If $F$ is a face of $P$ and $F \ne P$, then some facet contains $F$, and $F$ is the intersection of all facets containing $F$. $F = \emptyset$ is allowed; then $\emptyset$ is the intersection of all facets. No facet contains $P$.
3. (Faces of codimension $2$) If $n \ge 2$ and $F$ is a face of $P$ with $\dim F = n - 2$, then exactly two facets contain $F$, and $F$ is their intersection.
4. (Regardless of dimension) Let $P \subseteq \mathbb{R}^n$ be a polytope of dimension at least $1$; $\dim P < n$ is allowed.
   - (i) If $F$ is a face of $P$ and $F \ne P$, then some facet of $P$ contains $F$, and $F$ is the intersection of all such facets. If $\dim P \ge 2$ and $\dim F = \dim P - 2$, then exactly two facets of $P$ contain $F$.
   - (ii) If $F$, $G$ are faces of $P$ with $F \subseteq G$ and $\dim G - \dim F \ge 2$, there is a face $H$ of $P$ with $F \subseteq H \subseteq G$, $H \ne F$ and $\dim H = \dim G - 1$.
:::

## 직관

다포체를 부등식으로 적을 때 쓸데없는 부등식을 얼마든지 더할 수 있습니다. 방 밖에 벽을 하나 더 세우거나, 모퉁이를 스치기만 하는 벽을 세워도 방의 모양은 그대로입니다. 쓸데없는 벽을 하나씩 치우다 보면 어느 하나도 더 치울 수 없는 때가 옵니다. (1)은 이때 남은 벽이 어떤 차례로 치웠든 늘 같고, 그 벽들이 바로 패싯이라고 말합니다. 다포체의 가장 짧은 부등식 목록은 하나로 정해져 있는 셈입니다.

(3)은 $3$차원에서 "모서리마다 면이 정확히 두 개 만난다"이고, $2$차원에서 "꼭짓점마다 변이 정확히 두 개 만난다"입니다. 셋이 만날 수 없는 까닭은 이렇습니다. 모서리의 방향으로 방을 내려다보면 모서리는 한 점으로, 벽 셋은 그 점을 지나는 직선 셋으로 보입니다. 세 직선이 모두 방을 한쪽에 두면, 그 가운데 놓인 직선은 내려다본 방의 모양과 그 한 점에서만 만납니다. 그러면 가운데 벽은 모서리를 스치기만 할 뿐 넓은 면을 주지 못합니다.

$n = 1$이면 $P$는 선분이고 패싯은 두 끝점입니다. 이때도 (1)과 (2)는 그대로 성립합니다. 두 끝점의 교집합은 공집합입니다.

## 증명

:::idea
부등식 하나를 빼면 $P$가 커진다고 하자. 새로 생긴 점과 $P$의 내부의 점을 이은 선분은 그 부등식만 등호인 점을 지난다. 그 점을 품는 가장 작은 면은 부등식 하나로 정해지므로 차원이 $n - 1$이다. (3)에서는 패싯의 법선이 모두 $\operatorname{Dir} F$의 직교 여공간에 들고 이 공간의 차원이 $2$라는 것을 쓴다.
:::

:::hint
(1)의 (i)에서 $G_i$의 방향공간은 차원이 $n - 1$입니다. 이 공간에 수직인 벡터는 모두 한 벡터의 배수입니다.
:::

:::hint
(3)에서 $p \in F$와 $q \in \operatorname{Int} P$를 잡고 $u = q - p$로 두면 $F$를 품는 패싯의 $a_i$는 모두 $\langle a_i, u \rangle < 0$입니다. 양의 배수를 골라 이 값을 모두 $-1$로 맞추어 봅니다.
:::

:::proof
**(가) 한 패싯의 부등식.** $\dim P = n$이고 $G$가 $P$의 패싯이라 하자. 다음을 먼저 보인다: $a, a' \in \mathbb{R}^n$이 영벡터가 아니고 $\beta$, $\beta'$이 실수이며, $P$의 모든 점에서 $\langle a, x \rangle \le \beta$, $\langle a', x \rangle \le \beta'$이고 $G$의 모든 점에서 두 식이 등호이면, $a' = sa$, $\beta' = s\beta$인 $s > 0$이 있다.

$\dim G = n - 1$이다. $n = 1$일 때도 $\dim G = 0$이므로 $G \ne \emptyset$이다. $G$의 두 점의 차는 $a$, $a'$과 직교하므로 $a, a' \in (\operatorname{Dir} G)^\perp$이고, [[orthogonal-complement|직교 여공간]]의 (4)에 의해 이 공간의 차원은 $1$이다. 따라서 $a' = sa$인 실수 $s \ne 0$이 있고, $G$의 점을 넣으면 $\beta' = s\beta$이다. [[direction-space-of-a-convex-set|방향공간과 차원]]의 (3)에 의해 $P$는 초평면 $\langle a, x \rangle = \beta$에 포함되지 않으므로 $\langle a, x_1 \rangle < \beta$인 $x_1 \in P$가 있다. $s < 0$이면 $\langle a', x_1 \rangle = s\langle a, x_1 \rangle > s\beta = \beta'$이 되어 어긋난다. 따라서 $s > 0$이다.

**(1)의 증명.** 다포체의 면의 (2)에 의해 패싯은 유한 개이다. $G_i$는 차원이 $n - 1$이므로 $\emptyset$도 $P$도 아니다. 그러므로 $G_i = \operatorname{Fc}_P(a_i)$인 $a_i \ne 0$이 있고, $P$ 위의 최댓값을 $\beta_i$라 하면 다포체의 면의 (1)의 (i)에 의해 (i)의 첫 문장이 성립한다. 둘째 문장은 (가)이다.

*(iii)의 앞부분.* $M$과 $r_j$, $b_j$가 (iii)과 같다 하고, [[faces-by-active-inequalities|등호로 정하는 면]]을 이 부등식들에 쓴다. $j \in I(P)$이면 $P$의 모든 점에서 등호이므로 $P$의 두 점의 차는 $r_j$와 직교한다. 곧 $\operatorname{Dir} P = \mathbb{R}^n$의 모든 벡터가 $r_j$와 직교하므로 $r_j = 0$이고 $b_j = 0$이다. $i \in \{1, \dots, m\}$이라 하자. $G_i \ne P$이므로 그 항목의 (2)에 의해 $I(G_i)$에는 $I(P)$에 들지 않는 $j$가 있다. $r_j = 0$이면 $G_i$의 점에서 $0 = b_j$이므로 $j \in I(P)$가 되어 어긋난다. 따라서 $r_j \ne 0$이고, (가)에 의해 $r_j = sa_i$, $b_j = s\beta_i$인 $s > 0$이 있다.

*(ii)와 패싯이 있다는 것.* 다포체의 (1)의 (i)에 의해 $P$는 유한 개의 일차부등식의 해집합이다. 그 가운데 몇 개를 골라 만든 모임으로서 해집합이 여전히 $P$인 것 가운데 부등식의 개수가 가장 작은 것을 하나 잡고, 그 모임을 $\langle r_j, x \rangle \le b_j$($j \in M$)라 하자. $P$는 유계이고 $\mathbb{R}^n$은 유계가 아니므로 $M \ne \emptyset$이다. $r_j = 0$인 $j$가 있으면 $P \ne \emptyset$이므로 $b_j \ge 0$이고, 이 부등식은 모든 $x$에서 성립하므로 빼도 해집합이 같다. 이것은 개수가 가장 작다는 데 어긋난다. 따라서 모든 $j \in M$에서 $r_j \ne 0$이다.

$j \in M$을 하나 정하자. $j$번째 부등식을 뺀 모임의 해집합은 $P$와 다르고 $P$를 포함하므로, $\langle r_j, y \rangle > b_j$이고 $j$와 다른 모든 $k \in M$에서 $\langle r_k, y \rangle \le b_k$인 $y$가 있다($M = \{j\}$이면 뒤의 조건은 없다). 다포체의 상대 내부의 (2)와 (3)에 의해 $q \in \operatorname{Int} P$가 있다. $r_k \ne 0$이면 앞 문단에서처럼 $k \notin I(P)$이므로, 그 항목의 (1)에 의해 모든 $k \in M$에서 $\langle r_k, q \rangle < b_k$이다.
$$
\begin{aligned}
t &= \frac{b_j - \langle r_j, q \rangle}{\langle r_j, y \rangle - \langle r_j, q \rangle}, \\
z &= (1 - t)q + ty
\end{aligned}
$$
로 두면 $0 < t < 1$이고 $\langle r_j, z \rangle = b_j$이다. $j$와 다른 $k \in M$에서는
$$
\begin{aligned}
\langle r_k, z \rangle &= (1 - t)\langle r_k, q \rangle + t\langle r_k, y \rangle \\
&< (1 - t)b_k + tb_k = b_k
\end{aligned}
$$
이다. 따라서 $z \in P$이고 $I(\{z\}) = \{j\}$이다. $F_j = \{x \in P : \langle r_j, x \rangle = b_j\}$는 $z$를 품는 면이고, $j \in I(F_j) \subseteq I(\{z\}) = \{j\}$이므로 $I(F_j) = \{j\}$이다. 등호로 정하는 면의 (6)에 의해 $\dim F_j = n - \dim \operatorname{span}(r_j) = n - 1$이다. 곧 $F_j$는 패싯이고, 패싯은 하나 이상 있다.

$F_j = G_i$인 $i$를 잡으면 (가)에 의해 $j$번째 부등식은 $\langle a_i, x \rangle \le \beta_i$의 양의 배수이다. 그러므로 모든 $i$에서 $\langle a_i, x \rangle \le \beta_i$인 $x$는 모든 $j \in M$의 부등식을 만족하여 $P$에 든다. 거꾸로는 (i)이다. 이것이 (ii)의 첫 문장이다.

이제 $P$를 $m$개의 부등식 $\langle a_i, x \rangle \le \beta_i$로 적는다. $a_i \ne 0$이므로 앞에서처럼 이 부등식들에 대한 $I(P)$는 공집합이다. 다포체의 상대 내부의 (1)과 (3)에 의해 $\operatorname{Int} P$는 모든 부등식이 순부등식인 $x \in P$ 전체이고, 순부등식을 모두 만족하면 $P$의 점이므로 (ii)의 둘째 문장이 성립한다. $x \in P$가 $\operatorname{Int} P$에 들지 않는 것은 정확히 어떤 $i$에서 $\langle a_i, x \rangle = \beta_i$, 곧 $x \in G_i$일 때이다.

*(iii)의 뒷부분.* $i$마다 (iii)의 앞부분에서 얻은 $j \in M$에서는 $\{x \in P : \langle r_j, x \rangle = b_j\} = G_i$이므로, 서로 다른 $i$에 같은 $j$가 나올 수 없다. $J_i$를 $i$에 대해 그런 $j$ 전체의 집합이라 하면 $J_1, \dots, J_m$은 $M$의 공집합이 아닌 서로소인 부분집합이므로 $|M| \ge m$이다. $|M| = m$이면 모든 $J_i$의 원소가 하나이고 그 합집합은 $M$이다.

**(2)의 증명.** $P$를 (ii)의 $m$개의 부등식으로 적고 $I(\cdot)$를 이 부등식들에 대한 것이라 하자. $F$가 진면이면 $I(F) = \{i : F \subseteq G_i\}$이고, 등호로 정하는 면의 (2)에 의해 $F$는 모든 $i \in I(F)$에서 등호인 $x \in P$ 전체이다. $I(F) = \emptyset$이면 $F = P$가 되므로 $I(F) \ne \emptyset$이고, $F$는 $i \in I(F)$인 $G_i$들의 교집합이다.

$F = \emptyset$이면 모든 패싯이 $F$를 품는다. 모든 패싯에 드는 점 $x$가 있다고 하자. $q \in \operatorname{Int} P$를 잡으면 $x \ne q$이고, 모든 $i$와 $s \ge 0$에서
$$
\begin{aligned}
&\langle a_i, x + s(q - x) \rangle \\
&\quad = \beta_i - s\bigl(\beta_i - \langle a_i, q \rangle\bigr) \le \beta_i
\end{aligned}
$$
이므로 $x + s(q - x) \in P$이다. 이것은 $P$가 유계라는 데 어긋난다. 따라서 모든 패싯의 교집합은 $\emptyset$이다. 패싯은 $P$의 진부분집합이므로 $P$를 품지 않는다.

**(3)의 증명.** $n \ge 2$이므로 $\dim F \ge 0$이고 $F \ne \emptyset$이다. $F$는 진면이다. $K = \{i : F \subseteq G_i\}$로 두면 (2)의 증명에서처럼 $K = I(F)$이다. 등호로 정하는 면의 (6)에 의해 $i \in K$인 $a_i$들이 생성하는 부분공간의 차원은 $n - \dim F = 2$이다. 따라서 $|K| \ge 2$이다.

$K$에 서로 다른 원소가 셋 있다고 하고 번호를 바꾸어 $1, 2, 3 \in K$라 하자. $W = (\operatorname{Dir} F)^\perp$로 두면 직교 여공간의 (4)에 의해 $\dim W = n - (n - 2) = 2$이다. $i \in \{1, 2, 3\}$이면 $F$의 모든 점에서 $\langle a_i, x \rangle = \beta_i$이므로 $a_i \in W$이다.

$p \in F$와 $q \in \operatorname{Int} P$를 잡고 $u = q - p$라 하자. (1)의 (ii)에 의해 $\langle a_i, u \rangle = \langle a_i, q \rangle - \beta_i < 0$이다. $a_i$와 $\beta_i$에 양수 $-\langle a_i, u \rangle^{-1}$을 곱해도 (1)의 (i)과 (ii)는 그대로 성립하므로, $i \in \{1, 2, 3\}$에서
$$
\langle a_i, u \rangle = -1, \qquad \langle a_i, p \rangle = \beta_i
$$
라 해도 된다. 이때 $a_1$, $a_2$, $a_3$은 서로 다르다. $a_i = a_k$이면 $\beta_i = \langle a_i, p \rangle = \beta_k$이고 $G_i = G_k$가 되기 때문이다.

$W_0 = \{w \in W : \langle w, u \rangle = 0\}$은 $W$의 부분공간이고 $a_1 \notin W_0$이므로, [[dimension-of-subspace|부분공간의 차원]]의 5에 의해 $\dim W_0 \le 1$이다. $w = a_2 - a_1$은 영벡터가 아닌 $W_0$의 원소이므로 $W_0$은 $w$의 배수 전체이다. $a_3 - a_1 \in W_0$이므로 $a_3 = a_1 + sw$인 실수 $s$가 있다. $a_3$은 $a_1$, $a_2$와 다르므로 $s \ne 0$, $s \ne 1$이다. $a_1 = a_1 + 0w$, $a_2 = a_1 + 1w$이므로, $0$, $1$, $s$ 가운데 가운데 놓인 수에 해당하는 것을 $a_k$, 나머지 둘을 $a_i$, $a_l$이라 하면
$$
a_k = (1 - \lambda)a_i + \lambda a_l, \qquad 0 < \lambda < 1
$$
인 $\lambda$가 있다. $p$와의 내적을 취하면 $\beta_k = (1 - \lambda)\beta_i + \lambda\beta_l$이다. $x \in G_k$이면
$$
\begin{aligned}
0 &= \beta_k - \langle a_k, x \rangle \\
&= (1 - \lambda)\bigl(\beta_i - \langle a_i, x \rangle\bigr) \\
&\quad + \lambda\bigl(\beta_l - \langle a_l, x \rangle\bigr)
\end{aligned}
$$
이다. 오른쪽의 두 항은 $x \in P$이므로 $0$ 이상이고, $1 - \lambda > 0$이므로 $\langle a_i, x \rangle = \beta_i$이다. 곧 $G_k \subseteq G_i$이다. 두 면의 차원은 모두 $n - 1$이므로 등호로 정하는 면의 (4)에 의해 $G_k = G_i$이고, 이것은 $k \ne i$에 어긋난다. 따라서 $|K| = 2$이고, (2)에 의해 $F$는 그 두 패싯의 교집합이다.

**(4)의 증명.** (i) $d = \dim P$라 하자. 다포체의 (4)의 (iii)에 의해 $P = T(P')$인 $d$차원 다포체 $P' \subseteq \mathbb{R}^d$와 단사인 아핀 사상 $T : \mathbb{R}^d \to \mathbb{R}^n$이 있다. 다포체의 면의 (4)에 의해 $F'$을 $T(F')$으로 보내는 함수는 $P'$의 면과 $P$의 면 사이의 전단사이고 차원과 포함 관계를 지킨다. 따라서 $P'$의 패싯은 $P$의 패싯으로 옮겨진다. $T$가 단사이므로 유한 개의 집합의 교집합도 교집합으로 옮겨진다. $P'$에 (2)와 (3)을 쓰면 된다.

(ii) $\dim F \ge -1$이므로 $\dim G \ge 1$이다. 등호로 정하는 면의 (4)에 의해 $F$는 다포체 $G$의 면이고 $F \ne G$이다. (i)을 $G$에 쓰면 $F$를 품는 $G$의 패싯 $H$가 있다. 같은 (4)에 의해 $H$는 $P$의 면이고, $\dim H = \dim G - 1 > \dim F$이므로 $H \ne F$이다.
:::

## 예시와 반례

:::example[쓸데없는 부등식을 치우기]
$P \subseteq \mathbb{R}^2$를 (1번) $-x_1 \le 0$, (2번) $-x_2 \le 0$, (3번) $x_2 \le 2$, (4번) $2x_1 + x_2 \le 6$, (5번) $x_1 + x_2 \le 4$로 정합시다. $P$의 극점은 $(0, 0)$, $(3, 0)$, $(2, 2)$, $(0, 2)$입니다. 1번부터 4번까지는 등호인 점들이 저마다 극점 둘을 품으므로 패싯을 줍니다. 5번은 $(2, 2)$에서만 등호이므로 패싯을 주지 않습니다. (1)의 (iii)에 의해 $P$를 정하는 부등식의 모임은 1번부터 4번까지의 양의 배수를 모두 품어야 하고, 이 넷으로 충분합니다.
:::

:::example[정육면체의 모서리]
$P = [0, 1]^3$의 모서리 $F = \operatorname{conv}\{(0, 0, 0), (1, 0, 0)\}$을 봅시다. $P$의 패싯은 좌표 하나가 $0$이거나 $1$인 점들의 집합 여섯이고, $F$를 품는 것은 $x_2 = 0$과 $x_3 = 0$이 정하는 둘입니다. $(\operatorname{Dir} F)^\perp = \operatorname{span}(e_2, e_3)$이고 두 법선 $-e_2$, $-e_3$이 이 공간을 생성합니다. 꼭짓점 $(0, 0, 0)$은 차원이 $n - 3$이고 패싯 셋에 듭니다.
:::

:::counterexample[꼭짓점을 품는 패싯의 수]
차원이 $n - 2$보다 작은 면에서는 품는 패싯의 수가 차원만으로 정해지지 않습니다. 밑면이 정사각형인 각뿔 $\operatorname{conv}\{(0, 0, 0), (1, 0, 0), (0, 1, 0), (1, 1, 0), (0, 0, 1)\}$에서 꼭짓점 $(0, 0, 1)$은 네 옆면에 들고, 꼭짓점 $(1, 1, 0)$은 밑면과 두 옆면, 곧 세 패싯에 듭니다.
:::

:::counterexample[차원이 낮은 다포체의 부등식]
$P = \operatorname{conv}\{(0, 0), (1, 0)\} \subseteq \mathbb{R}^2$에서는 (1)의 (i)과 같은 유일성이 성립하지 않습니다. $P$의 패싯 $\{(0, 0)\}$은 $-x_1 \le 0$으로도 $-x_1 + x_2 \le 0$으로도 정해지고, 두 부등식은 양의 배수 관계가 아닙니다. (1)에서 $\dim P = n$이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[패싯이 하나뿐인 다포체]
차원이 $1$ 이상인 다포체의 패싯이 하나뿐일 수 있습니까?

---

없습니다. (4)의 (i)을 $F = \emptyset$에 쓰면 모든 패싯의 교집합이 $\emptyset$입니다. 패싯이 $G$ 하나뿐이면 $G = \emptyset$이어야 하는데, 차원이 $1$ 이상인 다포체의 패싯은 차원이 $0$ 이상이므로 공집합이 아닙니다.
:::

:::check[두 패싯의 교집합]
$P$가 $3$차원 다포체이고 $G_1$, $G_2$가 서로 다른 두 패싯입니다. $G_1 \cap G_2$는 반드시 모서리입니까?

---

아닙니다. [[faces-by-active-inequalities|등호로 정하는 면]]의 (3)의 (i)과 (4)에 의해 $G_1 \cap G_2$는 차원이 $1$ 이하인 면이지만, 꼭짓점이거나 공집합일 수 있습니다. 반례 '꼭짓점을 품는 패싯의 수'의 각뿔에서 마주 보는 두 옆면은 $(0, 0, 1)$에서만 만나고, 정육면체에서 마주 보는 두 면은 만나지 않습니다. (3)은 거꾸로 모서리를 먼저 정했을 때 그것을 품는 패싯이 둘이라는 진술입니다.
:::
