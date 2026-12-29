---
title: 3차원 다포체의 꼭짓점과 면의 수의 조건
title_en: Vertex and Facet Numbers of 3-Polytopes
aliases: [슈타이니츠의 보조정리, 3차원 다포체의 f-벡터, 꼭짓점 자르기, 각뿔의 면의 수, 모서리가 일곱인 다포체는 없다, Steinitz' lemma, f-vectors of 3-polytopes, vertex truncation]
kind: theorem
field: convex-geometry
msc: ["52B10", "52B05"]
level: undergrad
summary: "꼭짓점이 v개, 패싯이 f개인 3차원 다포체가 있는 것은 정확히 v가 2f − 4 이하이고 f가 2v − 4 이하일 때이다. 각뿔에서 시작해 단순 꼭짓점을 차례로 잘라 모든 경우를 만든다. 모서리가 일곱 개인 3차원 다포체는 없다."
requires: [half-space, standard-inner-product, convex-hull-of-a-set, direction-space-of-a-convex-set, mathematical-induction, polytope, face-of-a-polytope, faces-by-active-inequalities, relative-interior-of-a-polytope, facets-of-a-polytope, polytopes-in-the-plane, polytope-face-examples, vertex-figure-of-a-polytope, polar-of-a-polytope, simple-and-simplicial-polytopes, cyclic-polytope, euler-relation-for-polytopes, counts-for-three-dimensional-polytopes]
proof: full
sources:
  - ref: ziegler-extremal-constructions-f-vectors
    loc: "1.1 절 Lemma 1.1 (Steinitz' lemma), p.5; Lecture 1 의 Exercise 1.3, p.24"
    checked: original
    note: "Lemma 1.1 은 꼭짓점, 모서리, 패싯의 수의 세 짝 전체를 오일러 관계와 두 부등식 f₂ ≤ 2f₀ − 4, f₀ ≤ 2f₂ − 4 로 적은 것으로 (3)과 같은 내용이다. 출처는 증명을 Exercise 1.3 에 맡기고 두 부등식, 각뿔의 면의 수, 단순 꼭짓점을 자르거나 삼각형 패싯에 각뿔을 쌓을 때의 변화를 차례로 묻는다. 이 항목은 그 길을 따르되 쌓기 대신 극쌍대로 옮긴다. (1)과 (2)의 증명은 이 사이트의 면에 대한 항목으로 적었다. (4)와 이웃한 문제로 Exercise 1.4 가 모서리가 23개인 경우의 꼭짓점과 패싯의 수를 묻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]을 준다. [[polytope|다포체]], 면과 꼭짓점과 모서리와 패싯([[face-of-a-polytope|다포체의 면]]), [[simple-and-simplicial-polytopes|단순 꼭짓점]]은 각 항목의 것이다. $\operatorname{ext} P$는 $P$의 꼭짓점 전체의 집합, $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]], $H(c, \gamma)$는 [[half-space|초평면]] $\{x \in \mathbb{R}^n : \langle c, x \rangle = \gamma\}$이다. $3$차원 다포체의 패싯은 $2$차원 면이다.

1. (꼭짓점 자르기) $P \subseteq \mathbb{R}^n$이 $3$차원 다포체이고 꼭짓점, 모서리, 패싯이 차례로 $V$, $E$, $F$개라 하자. $v$가 $P$의 단순 꼭짓점이고, $v$를 품는 세 모서리가 $\operatorname{conv}\{v, w_i\}$($i = 1, 2, 3$)라 하자. $c \in \mathbb{R}^n$과 실수 $\gamma$가 모든 $w \in \operatorname{ext} P - \{v\}$에서
   $$
   \langle c, w \rangle < \gamma < \langle c, v \rangle
   $$
   를 만족한다고 하고(이런 $c$, $\gamma$는 언제나 있다)
   $$
   P' = \{x \in P : \langle c, x \rangle \le \gamma\}
   $$
   로 두자.
   - (i) $P'$은 $3$차원 다포체이다. $i$마다 $\operatorname{conv}\{v, w_i\}$와 $H(c, \gamma)$의 교집합은 한 점 $z_i$로 된 집합이고, $z_1$, $z_2$, $z_3$은 서로 다르며
     $$
     \begin{aligned}
     &\operatorname{ext} P' \\
     &\quad = (\operatorname{ext} P - \{v\}) \\
     &\qquad \cup \{z_1, z_2, z_3\}
     \end{aligned}
     $$
     이다. $z_1$, $z_2$, $z_3$은 $P$의 꼭짓점이 아니다.
   - (ii) $P'$의 꼭짓점은 $V + 2$개, 모서리는 $E + 3$개, 패싯은 $F + 1$개이다.
   - (iii) $z_1$, $z_2$, $z_3$은 $P'$의 단순 꼭짓점이다.
2. (각뿔) $k \ge 3$이 정수이고 $Q \subseteq \mathbb{R}^2$이 꼭짓점이 $k$개인 볼록다각형이라 하자. $o = (0, 0, 1)$이고
   $$
   R = \operatorname{conv}\bigl((Q \times \{0\}) \cup \{o\}\bigr)
   $$
   이면 $R \subseteq \mathbb{R}^3$은 꼭짓점이 $k + 1$개, 모서리가 $2k$개, 패싯이 $k + 1$개인 $3$차원 다포체이다. $u \in \operatorname{ext} Q$이면 $(u, 0)$은 $R$의 단순 꼭짓점이다. $o$를 품는 패싯은 $k$개이다.
3. (꼭짓점과 패싯의 수) $a$, $b$가 정수라 하자. 꼭짓점이 $a$개이고 패싯이 $b$개인 $3$차원 다포체가 있는 것은 정확히
   $$
   a \le 2b - 4, \quad b \le 2a - 4
   $$
   일 때이다. 이때 $a \ge 4$이고 $b \ge 4$이며, 그런 다포체를 $\mathbb{R}^3$에서 잡을 수 있다.
4. (모서리의 수) $e$가 정수라 하자. 모서리가 $e$개인 $3$차원 다포체가 있는 것은 정확히 $e \ge 6$이고 $e \ne 7$일 때이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product. Polytopes, faces, vertices, edges and facets, and simple vertices are those of the respective entries. $\operatorname{ext} P$ is the set of all vertices of $P$, $\operatorname{conv}$ denotes the convex hull, and $H(c, \gamma)$ is the hyperplane $\{x \in \mathbb{R}^n : \langle c, x \rangle = \gamma\}$. A facet of a $3$-dimensional polytope is a $2$-dimensional face.

1. (Cutting off a vertex) Let $P \subseteq \mathbb{R}^n$ be a $3$-dimensional polytope with $V$ vertices, $E$ edges and $F$ facets. Let $v$ be a simple vertex of $P$ and let $\operatorname{conv}\{v, w_i\}$ ($i = 1, 2, 3$) be the three edges containing $v$. Suppose that $c \in \mathbb{R}^n$ and a real number $\gamma$ satisfy
   $$
   \langle c, w \rangle < \gamma < \langle c, v \rangle
   $$
   for all $w \in \operatorname{ext} P - \{v\}$ (such $c$ and $\gamma$ always exist), and put
   $$
   P' = \{x \in P : \langle c, x \rangle \le \gamma\}.
   $$
   - (i) $P'$ is a $3$-dimensional polytope. For each $i$ the intersection of $\operatorname{conv}\{v, w_i\}$ and $H(c, \gamma)$ consists of a single point $z_i$; the points $z_1$, $z_2$, $z_3$ are distinct, and
     $$
     \begin{aligned}
     &\operatorname{ext} P' \\
     &\quad = (\operatorname{ext} P - \{v\}) \\
     &\qquad \cup \{z_1, z_2, z_3\}.
     \end{aligned}
     $$
     None of $z_1$, $z_2$, $z_3$ is a vertex of $P$.
   - (ii) $P'$ has $V + 2$ vertices, $E + 3$ edges and $F + 1$ facets.
   - (iii) $z_1$, $z_2$, $z_3$ are simple vertices of $P'$.
2. (Pyramids) Let $k \ge 3$ be an integer and let $Q \subseteq \mathbb{R}^2$ be a convex polygon with $k$ vertices. If $o = (0, 0, 1)$ and
   $$
   R = \operatorname{conv}\bigl((Q \times \{0\}) \cup \{o\}\bigr),
   $$
   then $R \subseteq \mathbb{R}^3$ is a $3$-dimensional polytope with $k + 1$ vertices, $2k$ edges and $k + 1$ facets. If $u \in \operatorname{ext} Q$, then $(u, 0)$ is a simple vertex of $R$. The number of facets containing $o$ is $k$.
3. (Numbers of vertices and facets) Let $a$ and $b$ be integers. There is a $3$-dimensional polytope with $a$ vertices and $b$ facets exactly when
   $$
   a \le 2b - 4, \quad b \le 2a - 4.
   $$
   In that case $a \ge 4$ and $b \ge 4$, and such a polytope can be chosen in $\mathbb{R}^3$.
4. (Number of edges) Let $e$ be an integer. There is a $3$-dimensional polytope with $e$ edges exactly when $e \ge 6$ and $e \ne 7$.
:::

## 직관

[[counts-for-three-dimensional-polytopes|3차원 다포체의 꼭짓점, 모서리, 면의 개수]]에서 $F \le 2V - 4$와 $V \le 2F - 4$를 보았습니다. 이 두 부등식은 지켜야 하는 조건입니다. 이 정리는 그 밖에 숨은 조건이 없다고 말합니다. 두 부등식을 만족하는 정수의 쌍이면 언제나 그런 다포체가 실제로 있습니다. 이 결과를 슈타이니츠의 보조정리라 부르기도 합니다. $3$차원 다포체의 꼭짓점과 모서리가 이루는 그래프를 알아내는 슈타이니츠의 정리는 이와 다른 더 깊은 정리이고, 여기서 다루지 않습니다.

만드는 방법은 두부를 써는 일과 비슷합니다. 두부의 한 귀퉁이를 칼로 얇게 베어 내면 뾰족한 점 하나가 없어지고 작은 삼각형 면이 하나 생깁니다. 귀퉁이에 모서리가 셋 모여 있었으니 새 꼭짓점은 셋입니다. 그래서 꼭짓점은 둘 늘고 패싯은 하나 늡니다. 칼은 다른 꼭짓점에 닿지 않아야 하는데, 진술의 $c$와 $\gamma$에 대한 조건이 그 말입니다. 새로 생긴 귀퉁이에도 모서리가 셋씩 모이므로 자르기를 얼마든지 되풀이할 수 있습니다.

각뿔은 꼭짓점과 패싯의 수가 같은 출발점입니다. 밑면이 $k$각형인 각뿔에서 시작해 $r$번 자르면 꼭짓점이 패싯보다 $r$개 많아집니다. 패싯이 더 많은 다포체는 꼭짓점과 패싯을 맞바꾸는 [[polar-of-a-polytope|극쌍대]]로 얻습니다.

## 증명

:::idea
$P'$의 면은 $P$의 면을 자른 조각과 잘린 자리에 생긴 단면의 면이다. 앞의 것은 $P$의 면을 조금 줄인 것이고, 뒤의 것은 꼭짓점 도형의 면이다. $v$를 품는 면이 차원마다 $1$, $3$, $3$, $1$개라는 것으로 셈이 끝난다. (3)은 각뿔을 $a - b$번 자르고, $a < b$이면 극쌍대로 옮긴다.
:::

:::hint
$P'$은 $P$의 부등식에 하나를 더한 것입니다. 면이 "어떤 부등식을 등호로 바꾼 것"이라는 사실을 써서, 새 부등식을 등호로 바꾸는 경우와 그렇지 않은 경우를 나누어 보십시오.
:::

:::hint
$a \ge b$일 때 $k$각뿔을 $r$번 자르면 꼭짓점은 $k + 1 + 2r$개, 패싯은 $k + 1 + r$개입니다. 이것이 $a$, $b$가 되게 하는 $k$와 $r$는 무엇입니까? $k \ge 3$은 어느 부등식에서 나옵니까?
:::

:::hint
$a + b = 9$이면 $a$와 $b$ 가운데 하나는 $4$ 이하입니다.
:::

:::proof
**(1)의 준비.** $c$, $\gamma$가 있다는 것은 [[vertex-figure-of-a-polytope|꼭짓점 도형]]의 (1)이다. $\ell(x) = \langle c, x \rangle$, $H = H(c, \gamma)$라 하고, $P$의 면 $K$에 대하여 $K^- = \{x \in K : \ell(x) \le \gamma\}$로 두자. $P' = P^-$이다. $\operatorname{ext} P - \{v\}$는 $P'$에 포함되고 공집합이 아니므로, 다포체의 (5)에 의해 $P'$은 다포체이다.

$P$를 유한 개의 부등식 $\langle r_j, x \rangle \le b_j$로 적으면, $P'$은 여기에 $\langle c, x \rangle \le \gamma$를 더한 것이다. [[faces-by-active-inequalities|등호로 정하는 면]]의 (1)과 (2)를 $P$와 $P'$에 쓴다. $P'$의 공집합이 아닌 면은 정확히, 부등식 몇 개를 골라 등호로 바꾼 집합 가운데 공집합이 아닌 것이다. 고른 것에 새 부등식이 없으면 그 집합은 $P$의 면 $K$에 대한 $K^-$이고, 있으면 $K \cap H$이다. 거꾸로 $K$가 $P$의 공집합이 아닌 면이면 $K^-$와 $K \cap H$는 이런 꼴이다. 따라서 $P'$의 공집합이 아닌 면은 정확히 $P$의 공집합이 아닌 면 $K$에 대한 $K^-$와 $K \cap H$ 가운데 공집합이 아닌 것이다.

**면의 세 종류.** $K$를 $P$의 공집합이 아닌 면이라 하자. 다포체의 면의 (1)의 (ii)에 의해 $K = \operatorname{conv}(K \cap \operatorname{ext} P)$이다.

(가) $v \notin K$이면 $K$는 $\ell$의 값이 $\gamma$보다 작은 점들의 볼록 껍질이므로 $K$ 위에서 $\ell < \gamma$이다. 따라서 $K^- = K$이고 $K \cap H = \emptyset$이다.

(나) $K = \{v\}$이면 $\ell(v) > \gamma$이므로 $K^-$와 $K \cap H$는 모두 공집합이다.

(다) $v \in K$이고 $\dim K \ge 1$이라 하자. 꼭짓점 도형의 (2)의 (i)에 의해 $K \cap H$는 차원이 $\dim K - 1 \ge 0$인 다포체이고, 공집합이 아니다. 또 $\dim K^- = \dim K$이다. 이것을 보이자. $K$에는 $v$가 아닌 꼭짓점 $w$가 있고 $\ell(w) < \gamma$이다. $x \in K$이면 충분히 작은 $\varepsilon > 0$에서 $w + \varepsilon(x - w) \in K$이고 $\ell(w + \varepsilon(x - w)) < \gamma$이므로 이 점은 $K^-$에 든다. 따라서 $x - w \in \operatorname{Dir} K^-$이다. [[direction-space-of-a-convex-set|볼록집합의 방향공간과 차원]]의 (1)에 의해 $\operatorname{Dir} K \subseteq \operatorname{Dir} K^-$이고, $K^- \subseteq K$이므로 그 항목의 (2)의 (i)에 의해 두 방향공간은 같다.

그러므로 $P'$의 공집합이 아닌 면은 다음 세 종류이다.

- 종류 A: $v$를 품지 않는 공집합이 아닌 면 $K$. 차원은 $\dim K$이다.
- 종류 B: $v \in K$, $\dim K \ge 1$인 $K$에 대한 $K^-$. 차원은 $\dim K$이다.
- 종류 C: $v \in K$, $\dim K \ge 1$인 $K$에 대한 $K \cap H$. 차원은 $\dim K - 1$이다.

이 면들은 모두 서로 다르다. 종류 A의 면은 $H$와 만나지 않는다. 종류 B의 면은 $H$와 만나지만 $\ell(w) < \gamma$인 점 $w$를 품으므로 $H$에 포함되지 않는다. 종류 C의 면은 $H$에 포함된다. 따라서 다른 종류의 면은 다르다. $K^- \cap H = K \cap H$이고, 꼭짓점 도형의 (2)의 (i)에 의해 $v$를 품는 면 $K$는 $K \cap H$로 정해지므로 종류 B끼리, 종류 C끼리도 $K$가 다르면 다르다.

**(1)의 (i)과 (ii)의 증명.** $K = P$에 (다)를 쓰면 $\dim P' = 3$이다. $v$는 단순 꼭짓점이므로 단순 다포체와 단체 다포체의 (2)의 (i)에 의해 $v$를 품는 면은 $0$, $1$, $2$, $3$차원이 차례로 $1$, $3$, $3$, $1$개이다. 세 종류를 차원마다 세면 다음과 같다.

| 차원 | A | B | C | 합 |
|---|---|---|---|---|
| $0$ | $V - 1$ | $0$ | $3$ | $V + 2$ |
| $1$ | $E - 3$ | $3$ | $3$ | $E + 3$ |
| $2$ | $F - 3$ | $3$ | $1$ | $F + 1$ |

이것이 (ii)이다. 종류 C의 $0$차원 면은 $\operatorname{conv}\{v, w_i\} \cap H$이므로 이것은 한 점 집합 $\{z_i\}$이고 $z_1$, $z_2$, $z_3$은 서로 다르다. 종류 A의 $0$차원 면은 $\operatorname{ext} P - \{v\}$의 점이다. 따라서 $\operatorname{ext} P'$은 (i)과 같다. $\ell(z_i) = \gamma$이고 $P$의 꼭짓점에서 $\ell$의 값은 $\gamma$가 아니므로 $z_i$는 $P$의 꼭짓점이 아니다.

**(1)의 (iii)의 증명.** $D_i = \operatorname{conv}\{v, w_i\}$라 하자. $z_i \in D_i$이고, $D_i$의 진면은 $\{v\}$와 $\{w_i\}$뿐인데 $z_i$는 $v$도 $w_i$도 아니므로 $z_i \in \operatorname{relint} D_i$이다. [[relative-interior-of-a-polytope|다포체의 상대 내부]]의 (4)에 의해 $D_i$는 $z_i$를 품는 $P$의 가장 작은 면이다. 따라서 $P$의 면 $K$가 $z_i$를 품는 것은 정확히 $D_i \subseteq K$일 때이다.

$P'$의 패싯 가운데 종류 A는 $H$와 만나지 않으므로 $z_i$를 품지 않는다. 종류 B인 $K^-$가 $z_i$를 품는 것은 정확히 $z_i \in K$, 곧 $D_i \subseteq K$일 때이다. [[facets-of-a-polytope|패싯]]의 (4)의 (i)에 의해 $D_i$를 품는 $P$의 패싯은 정확히 둘이고, 둘 다 $v$를 품는다. 종류 C인 패싯은 $P \cap H$ 하나이고 $z_i$를 품는다. 따라서 $z_i$를 품는 $P'$의 패싯은 정확히 $3$개이다.

**(2)의 증명.** $S = (\operatorname{ext} Q \times \{0\}) \cup \{o\}$라 하자. $Q = \operatorname{conv}(\operatorname{ext} Q)$이므로 $R = \operatorname{conv} S$이고, $R$는 다포체이며 $\operatorname{ext} R \subseteq S$이다(다포체의 (1)의 (ii)). $L$이 $R$의 면이면 $L = \operatorname{conv}(L \cap \operatorname{ext} R)$이고 $L$은 볼록이므로 $L = \operatorname{conv}(L \cap S)$이다.

$h \in \mathbb{R}^2$과 실수 $\alpha$에 대하여 $L = \operatorname{Fc}_R(h, \alpha)$라 하고, $M$을 $Q$ 위에서 $\langle h, x \rangle$의 최댓값, $G = \operatorname{Fc}_Q(h)$라 하자. $(h, \alpha)$와의 내적은 $(u, 0)$에서 $\langle h, u \rangle$, $o$에서 $\alpha$이다. $L \ne \emptyset$이고 $L = \operatorname{conv}(L \cap S)$이므로 $R$ 위의 최댓값은 $S$의 점에서 나오고, 그 최댓값을 갖는 $S$의 점들의 볼록 껍질이 $L$이다. 따라서 다음과 같다.

- $\alpha > M$이면 $L = \{o\}$이다.
- $\alpha < M$이면 $L = G \times \{0\}$이다.
- $\alpha = M$이면 $L = \operatorname{conv}((G \times \{0\}) \cup \{o\})$이다. 이것을 $G^{o}$로 쓰자.

$G$는 $Q$의 공집합이 아닌 면이고, $Q$의 공집합이 아닌 면은 모두 어떤 $h$에 대한 $\operatorname{Fc}_Q(h)$이다. 따라서 $R$의 공집합이 아닌 면은 정확히 $\{o\}$와, $Q$의 공집합이 아닌 면 $G$에 대한 $G \times \{0\}$과 $G^{o}$이다. $G^{o}$의 점은 $0 \le t \le 1$과 $g \in G$로 $((1 - t)g, t)$로 쓰이므로, 셋째 좌표가 $0$인 $G^{o}$의 점 전체의 집합은 $G \times \{0\}$이다. 그러므로 이 면들은 모두 서로 다르다.

$(u, 0)$으로 보내는 함수는 단사인 선형사상이므로 $\dim(G \times \{0\}) = \dim G$이다. $G$의 꼭짓점을 $u_0, \dots, u_s$라 하면 다포체의 (3)의 (i)에 의해 $\operatorname{Dir} G^{o}$는 $(u_i - u_0, 0)$들과 $(-u_0, 1)$이 생성한다. 마지막 벡터는 셋째 좌표가 $0$이 아니므로 $\dim G^{o} = \dim G + 1$이다. $G = Q$에서 $R = Q^{o}$이므로 $\dim R = 3$이다. [[polytopes-in-the-plane|볼록다각형]]의 (1)의 (ii)에 의해 $Q$의 모서리는 $k$개이다. 따라서 $R$의 꼭짓점은 $o$와 $(u, 0)$들로 $k + 1$개, 모서리는 $Q$의 모서리에서 $k$개와 $Q$의 꼭짓점에서 $k$개로 $2k$개, 패싯은 $Q \times \{0\}$과 $Q$의 모서리 $K$에 대한 $K^{o}$로 $k + 1$개이다.

$u \in \operatorname{ext} Q$라 하자. $(u, 0) \in K^{o}$인 것은 정확히 $u \in K$일 때이고, $u$를 품는 $Q$의 모서리는 볼록다각형의 (1)의 (i)에 의해 정확히 둘이다. $Q \times \{0\}$까지 세면 $(u, 0)$을 품는 패싯은 $3$개이므로 $(u, 0)$은 단순 꼭짓점이다. $o$는 $Q \times \{0\}$에 들지 않고 모든 $K^{o}$에 들므로 $o$를 품는 패싯은 $k$개이다.

**(3)의 증명.** $3$차원 다포체의 꼭짓점이 $a$개, 패싯이 $b$개이면 3차원 다포체의 꼭짓점, 모서리, 면의 개수의 (3)에 의해 두 부등식이 성립한다.

거꾸로 두 부등식이 성립한다고 하자. $a \le 2b - 4 \le 2(2a - 4) - 4 = 4a - 12$이므로 $a \ge 4$이고, 같은 방법으로 $b \ge 4$이다.

$a \ge b$인 경우를 먼저 보자. $r = a - b \ge 0$, $k = 2b - a - 1$이라 하면 $a \le 2b - 4$에서 $k \ge 3$이다. 꼭짓점이 $k$개인 볼록다각형 $Q \subseteq \mathbb{R}^2$이 있다. [[cyclic-polytope|순환 다포체]]의 (3)에 의해 $k$개의 점 $(t, t^2)$($t = 1, \dots, k$)의 볼록 껍질이 그렇다. $0$ 이상인 정수 $s$에 대한 귀납법으로, 꼭짓점이 $k + 1 + 2s$개이고 패싯이 $k + 1 + s$개이며 단순 꼭짓점을 갖는 $3$차원 다포체 $R_s \subseteq \mathbb{R}^3$이 있음을 보인다. $s = 0$이면 (2)의 각뿔이다. $R_s$가 있으면 그 단순 꼭짓점 하나를 (1)로 자른다. 꼭짓점은 $2$개, 패싯은 $1$개 늘고 새 꼭짓점은 단순 꼭짓점이므로 이것이 $R_{s+1}$이다. $R_r$의 꼭짓점과 패싯의 수는
$$
\begin{aligned}
&k + 1 + 2r = (2b - a) + 2(a - b) \\
&\quad = a, \\
&k + 1 + r = (2b - a) + (a - b) \\
&\quad = b
\end{aligned}
$$
이다.

$a < b$라 하자. 두 부등식은 $a$와 $b$를 바꾸어도 그대로이므로, 앞의 경우에 의해 꼭짓점이 $b$개이고 패싯이 $a$개인 $3$차원 다포체 $R$가 있다. 극쌍대의 (5)의 (i)에 의해 $3$차원 다포체 $R' \subseteq \mathbb{R}^3$과 전단사 $\delta : \mathscr{F}(R) \to \mathscr{F}(R')$이 있고 $\dim \delta(K) = 2 - \dim K$이다. $\delta$는 $R$의 패싯과 $R'$의 꼭짓점을, $R$의 꼭짓점과 $R'$의 패싯을 하나씩 짝지으므로 $R'$의 꼭짓점은 $a$개, 패싯은 $b$개이다.

**(4)의 증명.** $3$차원 다포체의 꼭짓점이 $a$개, 모서리가 $e$개, 패싯이 $b$개이면 3차원 다포체의 꼭짓점, 모서리, 면의 개수의 (2)에 의해 $e = a + b - 2$이고 $e \ge 6$이다. $e = 7$이면 $a + b = 9$이므로 $a \le 4$이거나 $b \le 4$이다. (3)에 의해 $a, b \ge 4$이므로 $(a, b)$는 $(4, 5)$이거나 $(5, 4)$이다. $(4, 5)$이면 $b \le 2a - 4 = 4$에, $(5, 4)$이면 $a \le 2b - 4 = 4$에 어긋난다. 따라서 $e \ne 7$이다.

거꾸로 $e \ge 6$이고 $e \ne 7$이라 하자. $e = 2m$이 짝수이면 $m \ge 3$이고, 위에서 본 꼭짓점이 $m$개인 볼록다각형을 밑면으로 하는 (2)의 각뿔의 모서리가 $2m$개이다. $e = 2m + 1$이 홀수이면 $e \ge 9$이므로 $m \ge 4$이다. $a = m + 2$, $b = m + 1$로 두면 $2b - 4 = 2m - 2 \ge m + 2 = a$이고 $2a - 4 = 2m \ge m + 1 = b$이다. (3)에 의해 꼭짓점이 $a$개, 패싯이 $b$개인 $3$차원 다포체가 있고, 그 모서리는 $a + b - 2 = 2m + 1$개이다.
:::

## 예시와 반례

:::example[꼭짓점이 여덟 개 이하인 경우의 표]
(3)의 두 부등식을 $b$에 대해 풀면 $\frac{a + 4}{2} \le b \le 2a - 4$입니다.

| 꼭짓점의 수 $a$ | 있을 수 있는 패싯의 수 $b$ |
|---|---|
| $4$ | $4$ |
| $5$ | $5$, $6$ |
| $6$ | $5$부터 $8$까지 |
| $7$ | $6$부터 $10$까지 |
| $8$ | $6$부터 $12$까지 |

$a = 8$의 줄에서 $b = 6$은 정육면체의 수입니다.
:::

:::example[사면체의 한 꼭짓점을 자르기]
$a = 6$, $b = 5$이면 $k = 2 \cdot 5 - 6 - 1 = 3$이고 $r = 1$입니다. 삼각뿔, 곧 사면체의 꼭짓점 하나를 자르면 꼭짓점이 $4 + 2 = 6$개, 모서리가 $6 + 3 = 9$개, 패싯이 $4 + 1 = 5$개입니다. 꼭짓점이 $5$개, 패싯이 $6$개인 다포체는 이것을 극쌍대로 옮겨 얻습니다.
:::

:::counterexample[다른 꼭짓점을 지나는 칼]
정육면체 $P = [0, 1]^3$의 꼭짓점 $v = (1, 1, 1)$에서 $c = (1, 1, 1)$, $\gamma = 2$로 잡으면, 이웃한 꼭짓점 $w = (1, 1, 0)$에서 $\langle c, w \rangle = 2 = \gamma$이므로 (1)의 조건을 어깁니다. 이때 $x_1 + x_2 + x_3 \le 2$인 $P$의 점 전체의 집합은 꼭짓점이 $v$를 뺀 $7$개이고 패싯이 $7$개입니다. 꼭짓점은 $V + 2 = 10$개가 아닙니다. $2 < \gamma < 3$으로 잡으면 조건이 성립하고 꼭짓점은 $10$개, 패싯은 $7$개가 됩니다.
:::

:::counterexample[사각뿔의 꼭대기를 자르기]
단순 꼭짓점이 아니면 늘어나는 수가 달라집니다. 밑면이 사각형인 각뿔은 (2)에 의해 꼭짓점과 패싯이 $5$개씩이고, 꼭대기 $o$를 품는 패싯은 $4$개입니다. 평면 $x_3 = \frac12$로 $o$를 잘라 내면 새 꼭짓점이 $4$개 생겨 꼭짓점이 $8$개, 패싯이 $6$개가 됩니다. 꼭짓점은 $2$개가 아니라 $3$개 늘었습니다.
:::

:::counterexample[오일러 관계만 맞는 세 수]
꼭짓점 $10$개, 모서리 $14$개, 패싯 $6$개는 $10 - 14 + 6 = 2$를 만족합니다. 그러나 $10 \le 2 \cdot 6 - 4 = 8$이 거짓이므로 (3)에 의해 이런 $3$차원 다포체는 없습니다.
:::

## 확인 질문

:::check[모서리가 아홉 개인 다포체]
모서리가 $9$개인 $3$차원 다포체의 꼭짓점의 수와 패싯의 수로 가능한 것을 모두 찾으십시오.

---

꼭짓점이 $a$개, 패싯이 $b$개이면 [[euler-relation-for-polytopes|다포체의 오일러 관계]]에 의해 $a + b = 11$입니다. $a, b \ge 4$이므로 $(4, 7)$, $(5, 6)$, $(6, 5)$, $(7, 4)$를 보면 됩니다. $7 \le 2 \cdot 4 - 4$는 거짓이므로 처음과 마지막은 없습니다. $(5, 6)$과 $(6, 5)$는 두 부등식을 만족하므로 둘 다 있습니다.
:::

:::check[꼭짓점을 자른 뒤의 패싯]
$3$차원 다포체 $P$의 단순 꼭짓점 $v$를 (1)처럼 자릅니다. $v$를 품는 패싯 $K$에 $P$의 꼭짓점이 $p$개 들었다면, 잘린 조각 $K^- = K \cap P'$에는 $P'$의 꼭짓점이 몇 개 듭니까?

---

$p + 1$개입니다. $K$의 꼭짓점 가운데 $v$가 빠지고 $p - 1$개가 남습니다. $z_i \in K$인 것은 $\operatorname{conv}\{v, w_i\} \subseteq K$일 때이고, 볼록다각형 $K$에서 $v$를 품는 모서리는 둘이므로 새 꼭짓점이 $2$개 더해집니다.
:::
