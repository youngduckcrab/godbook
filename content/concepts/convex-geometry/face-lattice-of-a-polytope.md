---
title: 면 순서격자
title_en: Face Lattice of a Polytope
aliases: [다포체의 면 순서격자, 면의 순서격자, 조합적으로 같은 다포체, 두 면을 품는 가장 작은 면, face lattice, combinatorially isomorphic polytopes, combinatorial equivalence of polytopes]
kind: theorem
field: convex-geometry
msc: ["52B05", "06A07"]
level: undergrad
summary: "다포체의 면 전체는 포함 관계로 유한 순서격자를 이룬다. 두 면의 하한은 교집합이고 상한은 둘을 품는 가장 작은 면이다. 바로 위에서 덮는 면은 그것을 품고 차원이 하나 큰 면이므로, 면 사이의 포함 관계만 알면 면의 차원을 알 수 있다."
requires: [partial-order, bounds-in-a-partially-ordered-set, order-preserving-map, covering-relation-and-hasse-diagram, order-lattice, incidence-algebra, polytope, face-of-a-polytope, faces-by-active-inequalities, facets-of-a-polytope, standard-inner-product, regular-polyhedra-examples]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, 'The face lattice', p.83"
    checked: original
    note: "출처는 면 전체가 포함 관계로 순서격자를 이룬다는 것, 두 면의 하한이 교집합이고 상한이 aff(F ∪ G) ∩ P 라는 것, 랭크가 dim F + 1 이라는 것을 증명 없이 적고, 면 순서격자가 순서동형인 두 다포체를 combinatorially isomorphic 이라 부른다. 구간 [∅, F] 가 F 의 면 순서격자라는 것도 같은 쪽의 목록에 있다. 상한의 식은 고쳐 적었다. 예시 '사각뿔의 면 순서격자'의 {a} 와 {c} 에 출처의 식을 쓰면 면이 아닌 대각선이 나온다. 이 항목의 상한은 두 면을 품는 가장 작은 면이다. 랭크는 ⋖ 로 이은 열의 길이로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$은 자연수이고 $\mathbb{R}^n$, $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]]을 준다. [[polytope|다포체]]와 아핀 사상은 다포체 항목의 것이고, 면과 그 차원은 [[face-of-a-polytope|다포체의 면]]의 것이다. $\emptyset$은 차원이 $-1$인 면이다. 순서격자와 $\vee$, $\wedge$는 [[order-lattice|순서격자]], 바로 위에서 덮는 관계 $\lessdot$와 $\lessdot$로 이은 열의 길이는 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]], 순서동형사상은 [[order-preserving-map|순서를 지키는 함수와 순서동형]], 구간 $[F, G]$는 [[incidence-algebra|입사대수]]의 것이다.

**면 순서격자.** $P \subseteq \mathbb{R}^n$이 다포체일 때 $P$의 면 전체의 집합을 $\mathscr{F}(P)$로 쓰고, 여기에 포함 관계 $\subseteq$로 순서를 준다. 아래 (1)에 의해 이것은 순서격자이고, $P$의 **면 순서격자**(face lattice)라 한다.

다음이 성립한다. $P \subseteq \mathbb{R}^n$은 다포체이고 $F$, $G$는 $P$의 면이다.

1. (순서격자) $\mathscr{F}(P)$는 유한 순서격자이다. 최소 원소는 $\emptyset$, 최대 원소는 $P$이고 둘은 서로 다르다. $F \wedge G = F \cap G$이다. $F \vee G$는 $F \cup G$를 품는 모든 면의 교집합이고, $F \cup G$를 품는 가장 작은 면이다.
2. (차원)
   - (i) $F \lessdot G$인 것은 정확히 $F \subseteq G$이고 $\dim G = \dim F + 1$일 때이다.
   - (ii) $F \subseteq G$이면 $F$에서 $G$까지 $\lessdot$로 이은 열이 있고, 그런 열의 길이는 모두 $\dim G - \dim F$이다. 특히 $\emptyset$에서 $P$까지 $\lessdot$로 이은 열의 길이는 모두 $\dim P + 1$이다.
   - (iii) $F \subseteq G$이고 $k$가 $\dim F \le k \le \dim G$인 정수이면, $F \subseteq K \subseteq G$이고 $\dim K = k$인 $P$의 면 $K$가 있다.
3. (면의 면 순서격자) $G \ne \emptyset$이면 다포체 $G$의 면 순서격자 $\mathscr{F}(G)$는 $\mathscr{F}(P)$의 구간 $[\emptyset, G]$와 같은 집합이고 순서도 같다. $F \subseteq G$이면 구간 $[F, G]$는 $\mathscr{F}(P)$에서 잡아도 $\mathscr{F}(G)$에서 잡아도 같다.
4. (조합적으로 같은 다포체) $P' \subseteq \mathbb{R}^m$도 다포체라 하자. $P$와 $P'$이 **조합적으로 같다**(combinatorially isomorphic)는 것은 정확히 $\mathscr{F}(P)$에서 $\mathscr{F}(P')$으로의 순서동형사상이 있을 때이다.
   - (i) $\varphi : \mathscr{F}(P) \to \mathscr{F}(P')$이 순서동형사상이면 모든 면 $F$에서 $\dim \varphi(F) = \dim F$이다. 따라서 조합적으로 같은 두 다포체는 차원이 같고, 정수 $k$마다 $k$차원 면의 개수가 같다.
   - (ii) $T : \mathbb{R}^n \to \mathbb{R}^m$이 단사인 아핀 사상이면 $F$를 $T(F)$로 보내는 함수는 $\mathscr{F}(P)$에서 $\mathscr{F}(T(P))$로의 순서동형사상이다. 따라서 $P$와 $T(P)$는 조합적으로 같다.
:::

:::english
$n$ and $m$ are natural numbers, and $\mathbb{R}^n$, $\mathbb{R}^m$ carry the standard inner product. Polytopes and affine maps are those of the entry on polytopes, and faces and their dimensions are those of the entry on faces of a polytope. $\emptyset$ is a face of dimension $-1$. Lattices with $\vee$, $\wedge$, the covering relation $\lessdot$ and the length of a sequence linked by $\lessdot$, order isomorphisms, and intervals $[F, G]$ are those of the respective entries.

**Face lattice.** For a polytope $P \subseteq \mathbb{R}^n$, let $\mathscr{F}(P)$ be the set of all faces of $P$, ordered by inclusion $\subseteq$. By (1) below it is a lattice, called the **face lattice** of $P$.

The following hold. $P \subseteq \mathbb{R}^n$ is a polytope and $F$, $G$ are faces of $P$.

1. (Lattice) $\mathscr{F}(P)$ is a finite lattice. Its least element is $\emptyset$, its greatest element is $P$, and the two are distinct. $F \wedge G = F \cap G$. $F \vee G$ is the intersection of all faces containing $F \cup G$, and it is the smallest face containing $F \cup G$.
2. (Dimension)
   - (i) $F \lessdot G$ if and only if $F \subseteq G$ and $\dim G = \dim F + 1$.
   - (ii) If $F \subseteq G$, there is a sequence linked by $\lessdot$ from $F$ to $G$, and every such sequence has length $\dim G - \dim F$. In particular every sequence linked by $\lessdot$ from $\emptyset$ to $P$ has length $\dim P + 1$.
   - (iii) If $F \subseteq G$ and $k$ is an integer with $\dim F \le k \le \dim G$, there is a face $K$ of $P$ with $F \subseteq K \subseteq G$ and $\dim K = k$.
3. (Face lattice of a face) If $G \ne \emptyset$, the face lattice $\mathscr{F}(G)$ of the polytope $G$ is the same set as the interval $[\emptyset, G]$ of $\mathscr{F}(P)$, with the same order. If $F \subseteq G$, the interval $[F, G]$ is the same whether taken in $\mathscr{F}(P)$ or in $\mathscr{F}(G)$.
4. (Combinatorially isomorphic polytopes) Let $P' \subseteq \mathbb{R}^m$ be a polytope as well. $P$ and $P'$ are **combinatorially isomorphic** if and only if there is an order isomorphism from $\mathscr{F}(P)$ to $\mathscr{F}(P')$.
   - (i) If $\varphi : \mathscr{F}(P) \to \mathscr{F}(P')$ is an order isomorphism, then $\dim \varphi(F) = \dim F$ for every face $F$. Hence combinatorially isomorphic polytopes have the same dimension and, for each integer $k$, the same number of $k$-dimensional faces.
   - (ii) If $T : \mathbb{R}^n \to \mathbb{R}^m$ is an injective affine map, the function sending $F$ to $T(F)$ is an order isomorphism from $\mathscr{F}(P)$ to $\mathscr{F}(T(P))$. Hence $P$ and $T(P)$ are combinatorially isomorphic.
:::

## 직관

회사의 조직도를 떠올려 봅시다. 누가 누구의 바로 위인지만 적혀 있어도, 맨 아래에서 몇 걸음 올라왔는지를 세면 직급을 알 수 있습니다. 다만 이렇게 하려면 어느 길로 올라오든 걸음 수가 같아야 합니다. 면 순서격자가 바로 그런 조직도입니다. 맨 아래에 $\emptyset$, 그 위에 꼭짓점, 그 위에 모서리가 놓이고 맨 위에 다포체 자신이 놓입니다. 바로 위로 한 걸음 올라갈 때마다 차원이 정확히 $1$씩 커집니다. 이것이 (2)입니다.

그래서 포함 관계만 남기고 길이와 각도를 모두 지워도 차원은 남습니다. 찌그러진 볼록사각형과 정사각형은 도형으로는 다르지만 면이 서로 들어 있는 방식은 같습니다. (4)의 "조합적으로 같다"는 이런 뜻입니다.

두 면의 교집합은 그대로 면이지만, 합집합은 면이 아닐 때가 많습니다. 정사각형의 마주 보는 두 꼭짓점을 함께 품는 면은 정사각형 전체뿐입니다. 그래서 $F \vee G$는 합집합이 아니라 합집합을 품는 가장 작은 면입니다.

## 증명

:::idea
두 면의 교집합이 면이라는 것과 최대 원소 $P$가 있다는 것만으로 순서격자가 된다. 차원은, 포함되는 두 면의 차원이 $2$ 이상 벌어지면 사이에 다른 면이 있다는 [[facets-of-a-polytope|패싯]]의 (4)로 센다.
:::

:::hint
유한 부분순서집합에서는 최대 원소와 두 원소의 하한만 있으면 상한이 저절로 있습니다.
:::

:::hint
$F \lessdot G$인데 $\dim G - \dim F \ge 2$라고 해 봅니다. 두 면 사이에 무엇이 있습니까?
:::

:::proof
**(1)의 증명.** 다포체의 면의 (2)에 의해 $\mathscr{F}(P)$는 유한집합이고, [[partial-order|부분순서와 전순서]]의 (6)의 (iii)에 의해 $\subseteq$는 그 위의 부분순서이다. $\emptyset$과 $P$는 면이고 모든 면은 $\emptyset$을 품고 $P$에 포함되므로 각각 최소 원소와 최대 원소이다. $P \ne \emptyset$이므로 둘은 다르다.

[[faces-by-active-inequalities|등호로 정하는 면]]의 (3)의 (i)에 의해 $F \cap G$는 면이다. 이것은 $F$와 $G$에 포함되고, $F$와 $G$에 포함되는 면은 $F \cap G$에 포함되므로 $F \cap G$는 $\{F, G\}$의 [[bounds-in-a-partially-ordered-set|하한]]이다. 따라서 순서격자의 (5)에 의해 $\mathscr{F}(P)$는 순서격자이고, $F \vee G$는 $F$와 $G$를 모두 품는 면 전체의 집합 $\mathcal{U}$의 하한이다. $\mathcal{U}$는 $P$를 원소로 갖는 유한집합이므로, 순서격자의 (3)에 의해 이 하한은 $\mathcal{U}$의 원소들에 $\wedge$를 되풀이한 것, 곧 $\mathcal{U}$의 모든 원소의 교집합이다. $F$와 $G$를 모두 품는 것은 $F \cup G$를 품는 것과 같은 말이다. 이 교집합은 면이고 $F \cup G$를 품으며 $\mathcal{U}$의 모든 원소에 포함되므로 $F \cup G$를 품는 가장 작은 면이다.

**(2)의 증명.** 먼저 다음을 보인다.

(가) $F \subseteq G$이고 $F \ne G$이면 $\dim F < \dim G$이다.

이때 $G \ne \emptyset$이므로 $\dim G \ge 0$이다. $F = \emptyset$이면 $\dim F = -1$이므로 성립하고, $F \ne \emptyset$이면 등호로 정하는 면의 (4)이다.

(i) $F \lessdot G$라 하자. (가)에 의해 $\dim G \ge \dim F + 1$이다. $\dim G - \dim F \ge 2$라고 가정하면 $\dim P \ge \dim G \ge 1$이므로 패싯의 (4)의 (ii)에 의해 $F \subseteq K \subseteq G$이고 $K \ne F$, $\dim K = \dim G - 1$인 면 $K$가 있다. 차원이 다르므로 $K \ne G$이고, 이것은 $F$와 $G$ 사이에 다른 면이 없다는 데 어긋난다. 따라서 $\dim G = \dim F + 1$이다.

거꾸로 $F \subseteq G$이고 $\dim G = \dim F + 1$이라 하자. 차원이 다르므로 $F \ne G$이다. $F \subseteq K \subseteq G$이고 $K$가 $F$와도 $G$와도 다르면 (가)에 의해 $\dim F < \dim K < \dim F + 1$인데, 차원은 정수이므로 이런 $K$는 없다. 따라서 $F \lessdot G$이다.

(ii) $\mathscr{F}(P)$는 유한 부분순서집합이므로 바로 위에서 덮는 관계와 하세 도형의 (2)의 (i)에 의해 $F$에서 $G$까지 $\lessdot$로 이은 열이 있다. $F = K_0 \lessdot K_1 \lessdot \cdots \lessdot K_l = G$가 그런 열이면 (i)에 의해 한 걸음마다 차원이 $1$씩 커지므로 $\dim G = \dim F + l$이다. $F = \emptyset$, $G = P$이면 $l = \dim P - (-1)$이다.

(iii) (ii)의 열에서 $\dim K_i = \dim F + i$이고 $0 \le i \le \dim G - \dim F$이다. $i = k - \dim F$로 두면 $K = K_i$가 구하는 면이다. $\lessdot$로 이은 열이므로 $F \subseteq K_i \subseteq G$이다.

**(3)의 증명.** 등호로 정하는 면의 (4)에 의해 다포체 $G$의 면은 정확히 $G$에 포함되는 $P$의 면이다. 이것이 첫 문장이다. $F \subseteq K \subseteq G$인 $K$는 $P$의 면인 것과 $G$의 면인 것이 같은 말이므로 둘째 문장이 성립한다.

**(4)의 증명.** (i) 순서격자의 (6)의 (ii)에 의해 $\varphi(\emptyset) = \emptyset$이다. $F$를 $P$의 면이라 하고 (2)의 (ii)에 의해 $\emptyset$에서 $F$까지 $\lessdot$로 이은 길이 $\dim F + 1$인 열을 잡자. 바로 위에서 덮는 관계와 하세 도형의 (5)의 (i)에 의해 $\varphi$는 이 열을 $\emptyset$에서 $\varphi(F)$까지 $\lessdot$로 이은 열로 옮긴다. $P'$에 (2)의 (ii)를 쓰면 이 열의 길이는 $\dim \varphi(F) + 1$이다. 따라서 $\dim \varphi(F) = \dim F$이다. $\varphi(P) = P'$이므로 $\dim P' = \dim P$이고, $\varphi$는 $P$의 $k$차원 면 전체에서 $P'$의 $k$차원 면 전체로의 전단사를 준다.

(ii) 다포체의 면의 (4)에 의해 $F$를 $T(F)$로 보내는 함수는 $\mathscr{F}(P)$에서 $\mathscr{F}(T(P))$로의 전단사이고, $F \subseteq G$인 것은 정확히 $T(F) \subseteq T(G)$일 때이다.
:::

## 예시와 반례

:::example[사각뿔의 면 순서격자]
$P = \operatorname{conv}\{o, a, b, c, d\}$, $o = (0, 0, 1)$, $a = (0, 0, 0)$, $b = (1, 0, 0)$, $c = (1, 1, 0)$, $d = (0, 1, 0)$이라 합시다. 차원이 $-1$, $0$, $1$, $2$, $3$인 면은 차례로 $1$, $5$, $8$, $5$, $1$개입니다. 모서리는 밑면의 네 변과 $o$에서 $a$, $b$, $c$, $d$로 가는 넷입니다.

$\{a\} \vee \{b\}$는 모서리 $\operatorname{conv}\{a, b\}$입니다. $a$와 $c$를 함께 품는 진면은 밑면뿐이므로 $\{a\} \vee \{c\}$는 밑면이고, 차원이 두 단계 뜁니다. 두 점을 잇는 대각선은 면이 아닙니다. $\{a\}$에서 $P$까지 $\lessdot$로 이은 열은 모두 길이가 $3$입니다. 꼭짓점 $a$, $a$를 품는 모서리, 그 모서리를 품는 $2$차원 면, $P$의 차례로 올라갑니다.
:::

:::example[아핀 사상으로 옮길 수 없지만 조합적으로 같은 두 사각형]
$P = \operatorname{conv}\{(0, 0), (1, 0), (1, 1), (0, 1)\}$과 $P' = \operatorname{conv}\{(0, 0), (3, 0), (1, 1), (0, 1)\}$을 봅시다. 적은 차례대로 꼭짓점을 짝지으면 두 도형 모두 이웃한 두 꼭짓점과 처음과 끝의 꼭짓점이 모서리로 이어지므로, 면이 면으로 옮겨지는 순서동형사상이 생깁니다. 둘은 조합적으로 같습니다.

그러나 $T(P) = P'$인 단사인 아핀 사상 $T$는 없습니다. $P$에서는 $(0, 0) + (1, 1) = (1, 0) + (0, 1)$입니다. $T(x) = Lx + b$이면 $T(x) + T(y) = L(x + y) + 2b$이므로, $P'$의 네 꼭짓점도 합이 같은 두 쌍으로 나뉘어야 합니다. 네 꼭짓점의 합이 $(4, 2)$이므로 한 쌍의 합은 $(2, 1)$이어야 하는데, $(0, 0)$과 짝이 되는 꼭짓점 $(2, 1)$은 없습니다. (4)의 (ii)의 역은 성립하지 않습니다.
:::

:::counterexample[꼭짓점의 수가 같은 두 다포체]
차원과 꼭짓점의 수가 같아도 조합적으로 같지 않을 수 있습니다. 예시 '사각뿔의 면 순서격자'의 $P$는 다섯 부등식 $x_1 \ge 0$, $x_2 \ge 0$, $x_3 \ge 0$, $x_1 + x_3 \le 1$, $x_2 + x_3 \le 1$로 정해지므로 [[facets-of-a-polytope|패싯]]의 (1)의 (iii)에 의해 패싯이 $5$개 이하입니다. [[regular-polyhedra-examples|정다면체의 예]]의 (4)의 쌍삼각뿔도 $3$차원이고 꼭짓점이 $5$개이지만, 면이 $6$개이므로 [[face-of-a-polytope|다포체의 면]]의 (5)에 의해 패싯이 $6$개입니다. (4)의 (i)에 의해 둘은 조합적으로 같지 않습니다.
:::

## 확인 질문

:::check[꼭짓점에서 전체까지의 걸음 수]
$P$가 $5$차원 다포체이고 $v$가 꼭짓점입니다. $\{v\}$에서 $P$까지 $\lessdot$로 이은 열에 나오는 면은 $\{v\}$와 $P$를 넣어 몇 개입니까?

---

$6$개입니다. (2)의 (ii)에 의해 열의 길이는 $5 - 0 = 5$이고, 길이가 $5$인 열의 항은 $6$개입니다. 항의 차원은 차례로 $0, 1, 2, 3, 4, 5$입니다.
:::

:::check[서로 다른 두 패싯의 상한]
$P$가 차원이 $1$ 이상인 다포체이고 $G_1$, $G_2$가 서로 다른 두 패싯입니다. $G_1 \vee G_2$는 무엇입니까?

---

$P$입니다. $K = G_1 \vee G_2$는 $G_1$과 $G_2$를 품습니다. $K = G_1$이면 $G_2 \subseteq G_1$이고 두 면의 차원이 같으므로 (2)의 (ii)에 의해 $G_2$에서 $G_1$까지 이은 열의 길이가 $0$, 곧 $G_1 = G_2$가 되어 가정에 어긋납니다. 따라서 $G_1 \subseteq K$이고 $G_1 \ne K$이므로 (2)의 (ii)에 의해 $\dim K \ge \dim G_1 + 1 = \dim P$이고, [[face-of-a-polytope|다포체의 면]]의 (3)에 의해 $K = P$입니다.
:::
