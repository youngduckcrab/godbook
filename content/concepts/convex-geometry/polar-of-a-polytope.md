---
title: 극쌍대
title_en: Polar of a Polytope
aliases: [극쌍대 다포체, 다포체의 극쌍대, 면의 극쌍대, 패싯의 수의 아래 한계, polar polytope, polar dual, polarity of faces, minimal number of facets]
kind: theorem
field: convex-geometry
msc: ["52B05", "52B11"]
level: undergrad
summary: "원점을 내부에 품은 다포체에 대하여, 그 위에서 늘 1 이하인 일차함수를 주는 벡터 전체는 다시 원점을 내부에 품은 다포체이고, 이 일을 두 번 하면 처음의 다포체로 돌아온다. 두 다포체의 면은 포함 관계가 뒤집히는 전단사로 짝지어져 꼭짓점은 패싯과 짝이 된다. 따라서 d차원 다포체의 패싯은 d + 1개 이상이고, 꼭 d + 1개인 것은 단체뿐이다."
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, interior-and-closure, compact-metric-closed-and-bounded, cauchy-schwarz-inequality, partial-order, order-preserving-map, covering-relation-and-hasse-diagram, convex-hull-of-a-set, geometric-simplex, separation-of-a-point-and-a-closed-convex-set, polytope, face-of-a-polytope, faces-by-active-inequalities, relative-interior-of-a-polytope, polytope-face-examples, face-lattice-of-a-polytope]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "3.3 절 Definition 3.4, p.38, Proposition 3.20, p.39; 4.1 절 Proposition 4.3, p.46, Proposition 4.4, p.47; 4.2 절 Corollary 4.8, p.50, Corollary 4.9, p.51"
    checked: original
    note: "출처는 임의의 부분집합 A 에 대해 A* 를 정하고 polar dual 이라 부른다. 원점을 품은 공의 반지름으로 유계와 내부를 보이고 엄격한 분리로 A** = A 를 보이는 방법은 Proposition 3.20 의 증명과 같다. (1)과 (2)는 Proposition 4.3 과 Corollary 4.8 의 내용이다. Proposition 4.4 는 유한 개의 점의 볼록 껍질의 polar dual 을 그 점들이 정하는 부등식들로, 오른쪽이 1 인 부등식들로 정한 다면체의 polar dual 을 그 계수들과 원점의 볼록 껍질로 적은 것으로 (1), (4)와 이어진다. (3)은 Corollary 4.9 의 내용이고, 출처는 앞의 명제들에서 바로 나온다고 적는다. 이 항목은 면의 짝을 직접 정하고 차원을 ⋖ 로 이은 열의 길이로 구한다. 출처의 기호 A* 대신 다른 뜻의 별표와 겹치지 않는 기호를 쓴다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, 'Polar polytopes' 와 'The face lattice', p.83–84"
    checked: original
    note: "극쌍대의 기호는 이 출처의 것과 같다(p.83). 면의 짝은 출처가 p.84 에서 F^♦ 로 쓴다. 출처는 극쌍대의 꼭짓점과 패싯이 처음 다포체의 패싯과 꼭짓점이라는 것과 두 면 순서격자가 서로 거꾸로 된 순서라는 것을 증명 없이 적는다. 앞의 것이 (4), 뒤의 것이 (3)이다. 원점을 내부로 옮길 수 있다는 것은 p.83 의 각주 10 에 있다."
  - ref: beck-haase-sottile-brion
    loc: "'Valuations' 절의 극쌍대의 정의와 예 (1)–(4), p.10–11"
    checked: original
    note: "출처는 다면체에 같은 식으로 polar 를 정하고, 예 (3)에서 원점이 내부에 든 다포체의 면 F 의 짝을 polar 에서 F 의 점들과의 내적이 1 인 점 전체로 적는다. 이 항목의 면의 짝과 같은 꼴이다. 두 번 취해 처음으로 돌아오는 것이 원점을 품을 때뿐이라는 것도 적으며, 그 예 (4)의 [1, 2] 는 반례 '원점이 내부에 없는 선분'의 것이다. 출처는 [1, 2] 의 polar 를 [0, 1/2] 로 적는데, 출처의 정의를 계산하면 1/2 이하인 수 전체이고 반례는 이것을 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$, $d$는 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|유클리드 거리]], 그 거리위상을 준다. [[polytope|다포체]], 면과 꼭짓점과 패싯([[face-of-a-polytope|다포체의 면]]), 면 순서격자 $\mathscr{F}(P)$([[face-lattice-of-a-polytope|면 순서격자]])는 각 항목의 것이고, $\emptyset$은 차원이 $-1$인 면이다. $\operatorname{ext} P$는 $P$의 꼭짓점 전체의 집합, $\operatorname{Int} P$는 $\mathbb{R}^n$에서의 [[interior-and-closure|내부]]이다.

$P \subseteq \mathbb{R}^n$이 $0 \in \operatorname{Int} P$인 다포체라 하자. 그러면 $\dim P = n$이다.

**극쌍대.** 다음 집합을 $P$의 **극쌍대**(polar)라 한다.
$$
\begin{aligned}
P^{\triangle} = \{y \in \mathbb{R}^n :\ &\text{모든 } x \in P\text{에서} \\
&\langle x, y \rangle \le 1\}
\end{aligned}
$$

**면의 짝.** $P$의 면 $F$에 대하여
$$
\begin{aligned}
F^{\diamond} = \{y \in P^{\triangle} :\ &\text{모든 } x \in F\text{에서} \\
&\langle x, y \rangle = 1\}
\end{aligned}
$$
로 둔다. $F^{\diamond}$는 $F$만이 아니라 $P$로도 정해진다. 면 $P$의 짝 $P^{\diamond}$와 다포체 $P$의 극쌍대 $P^{\triangle}$는 다른 집합이다.

다음이 성립한다. (1)–(4)에서 $P$는 위와 같다.

1. (극쌍대는 다포체이다) $P^{\triangle}$는 모든 $v \in \operatorname{ext} P$에서 $\langle v, y \rangle \le 1$인 $y \in \mathbb{R}^n$ 전체의 집합이다. $P^{\triangle}$는 다포체이고 $0 \in \operatorname{Int} P^{\triangle}$이다.
2. (두 번 취하면 돌아온다) (1)에 의해 $P^{\triangle}$의 극쌍대 $P^{\triangle\triangle}$가 정해지고, $P^{\triangle\triangle} = P$이다.
3. (면의 대응) $F$가 $P$의 면이면 $F^{\diamond}$는 $P^{\triangle}$의 면이다. $F$를 $F^{\diamond}$로 보내는 함수는 $\mathscr{F}(P)$에서 $\mathscr{F}(P^{\triangle})$로의 전단사이고, $P$의 면 $F$, $G$에 대하여 $F \subseteq G$인 것은 정확히 $G^{\diamond} \subseteq F^{\diamond}$일 때이다. (2)에 의해 $P^{\triangle}$의 면의 짝은 다시 $P$의 면이고, $(F^{\diamond})^{\diamond} = F$이다. $\emptyset^{\diamond} = P^{\triangle}$, $P^{\diamond} = \emptyset$이며
   $$
   \dim F^{\diamond} = n - 1 - \dim F
   $$
   이다.
4. (패싯과 꼭짓점) $G_1, \dots, G_l$이 $P$의 서로 다른 패싯 전부라 하자.
   - (i) $i \in \{1, \dots, l\}$마다 $G_i^{\diamond} = \{a_i\}$인 $a_i \in \mathbb{R}^n$이 있다. $a_1, \dots, a_l$은 서로 다르고 $\operatorname{ext} P^{\triangle} = \{a_1, \dots, a_l\}$이다.
   - (ii) $P$는 모든 $i$에서 $\langle a_i, x \rangle \le 1$인 $x \in \mathbb{R}^n$ 전체의 집합이고, $G_i = \{x \in P : \langle a_i, x \rangle = 1\}$이다. $a \in \mathbb{R}^n$이 모든 $x \in P$에서 $\langle a, x \rangle \le 1$이고 모든 $x \in G_i$에서 $\langle a, x \rangle = 1$이면 $a = a_i$이다.
   - (iii) $F$가 $P$의 면이면 $\operatorname{ext} F^{\diamond}$는 $F \subseteq G_i$인 $a_i$ 전체의 집합이다.
   - (iv) $v$를 $\{v\}^{\diamond} = \{y \in P^{\triangle} : \langle v, y \rangle = 1\}$로 보내는 함수는 $\operatorname{ext} P$에서 $P^{\triangle}$의 패싯 전체의 집합으로의 전단사이다.
5. (원점이 내부에 없어도 된다) $R \subseteq \mathbb{R}^m$이 $\dim R = d \ge 1$인 다포체라 하자. $d < m$이어도 된다.
   - (i) $d$차원 다포체 $R' \subseteq \mathbb{R}^d$와 전단사 $\delta : \mathscr{F}(R) \to \mathscr{F}(R')$이 있어, $R$의 면 $F$, $G$에 대하여 $F \subseteq G$인 것은 정확히 $\delta(G) \subseteq \delta(F)$일 때이고, $\dim \delta(F) = d - 1 - \dim F$이다.
   - (ii) $R$의 패싯은 $d + 1$개 이상이다. 정확히 $d + 1$개인 것은 정확히 $R$가 [[geometric-simplex|기하적 단체]]일 때이다.
:::

:::english
$n$, $m$, $d$ are natural numbers, and $\mathbb{R}^n$ carries the standard inner product, the Euclidean metric and its topology. Polytopes, faces, vertices and facets, and the face lattice $\mathscr{F}(P)$ are those of the respective entries, and $\emptyset$ is a face of dimension $-1$. $\operatorname{ext} P$ is the set of all vertices of $P$ and $\operatorname{Int} P$ is the interior in $\mathbb{R}^n$.

Let $P \subseteq \mathbb{R}^n$ be a polytope with $0 \in \operatorname{Int} P$. Then $\dim P = n$.

**Polar.** The following set is called the **polar** of $P$.
$$
\begin{aligned}
P^{\triangle} = \{y \in \mathbb{R}^n :\ &\langle x, y \rangle \le 1 \\
&\text{for all } x \in P\}
\end{aligned}
$$

**Corresponding faces.** For a face $F$ of $P$, let
$$
\begin{aligned}
F^{\diamond} = \{y \in P^{\triangle} :\ &\langle x, y \rangle = 1 \\
&\text{for all } x \in F\}.
\end{aligned}
$$
$F^{\diamond}$ depends on $P$ as well as on $F$. The set $P^{\diamond}$ corresponding to the face $P$ and the polar $P^{\triangle}$ of the polytope $P$ are different sets.

The following hold. In (1)–(4), $P$ is as above.

1. (The polar is a polytope) $P^{\triangle}$ is the set of all $y \in \mathbb{R}^n$ with $\langle v, y \rangle \le 1$ for all $v \in \operatorname{ext} P$. $P^{\triangle}$ is a polytope and $0 \in \operatorname{Int} P^{\triangle}$.
2. (Taking the polar twice) By (1) the polar $P^{\triangle\triangle}$ of $P^{\triangle}$ is defined, and $P^{\triangle\triangle} = P$.
3. (Correspondence of faces) If $F$ is a face of $P$, then $F^{\diamond}$ is a face of $P^{\triangle}$. The function sending $F$ to $F^{\diamond}$ is a bijection from $\mathscr{F}(P)$ to $\mathscr{F}(P^{\triangle})$, and for faces $F$, $G$ of $P$, $F \subseteq G$ if and only if $G^{\diamond} \subseteq F^{\diamond}$. By (2), the set corresponding to a face of $P^{\triangle}$ is again a face of $P$, and $(F^{\diamond})^{\diamond} = F$. Moreover $\emptyset^{\diamond} = P^{\triangle}$, $P^{\diamond} = \emptyset$, and
   $$
   \dim F^{\diamond} = n - 1 - \dim F.
   $$
4. (Facets and vertices) Let $G_1, \dots, G_l$ be all the distinct facets of $P$.
   - (i) For each $i \in \{1, \dots, l\}$ there is $a_i \in \mathbb{R}^n$ with $G_i^{\diamond} = \{a_i\}$. The points $a_1, \dots, a_l$ are distinct and $\operatorname{ext} P^{\triangle} = \{a_1, \dots, a_l\}$.
   - (ii) $P$ is the set of all $x \in \mathbb{R}^n$ with $\langle a_i, x \rangle \le 1$ for all $i$, and $G_i = \{x \in P : \langle a_i, x \rangle = 1\}$. If $a \in \mathbb{R}^n$ satisfies $\langle a, x \rangle \le 1$ for all $x \in P$ and $\langle a, x \rangle = 1$ for all $x \in G_i$, then $a = a_i$.
   - (iii) If $F$ is a face of $P$, then $\operatorname{ext} F^{\diamond}$ is the set of all $a_i$ with $F \subseteq G_i$.
   - (iv) The function sending $v$ to $\{v\}^{\diamond} = \{y \in P^{\triangle} : \langle v, y \rangle = 1\}$ is a bijection from $\operatorname{ext} P$ to the set of all facets of $P^{\triangle}$.
5. (The origin need not be interior) Let $R \subseteq \mathbb{R}^m$ be a polytope with $\dim R = d \ge 1$; $d < m$ is allowed.
   - (i) There are a $d$-dimensional polytope $R' \subseteq \mathbb{R}^d$ and a bijection $\delta : \mathscr{F}(R) \to \mathscr{F}(R')$ such that, for faces $F$, $G$ of $R$, $F \subseteq G$ if and only if $\delta(G) \subseteq \delta(F)$, and $\dim \delta(F) = d - 1 - \dim F$.
   - (ii) $R$ has at least $d + 1$ facets. It has exactly $d + 1$ facets if and only if $R$ is a geometric simplex.
:::

## 직관

방 안의 한 점 $0$에 서서 이 방에 대해 참인 부등식을 모두 모은다고 합시다. $0$이 방의 안쪽에 있으므로, $y \ne 0$이고 $\langle x, y \rangle \le \beta$가 방 전체에서 참이면 $\beta$는 양수입니다. 양변을 $\beta$로 나누면 오른쪽을 늘 $1$로 맞출 수 있습니다. 그러면 부등식 하나가 벡터 $y$ 하나가 됩니다. 이 벡터들을 모은 것이 $P^{\triangle}$입니다. $P$의 점은 "부등식이 지켜야 할 조건"이고 $P^{\triangle}$의 점은 "점이 지켜야 할 조건"이어서, 두 역할을 바꾸면 처음으로 돌아옵니다.

짝을 지으면 큰 것과 작은 것이 바뀝니다. 더 큰 면의 모든 점에서 등호가 되라고 요구하면 그런 부등식의 모임은 더 작아집니다. 그래서 꼭짓점은 패싯과, $\emptyset$은 전체와 짝이 되고, $3$차원에서는 모서리가 모서리와 짝이 됩니다. 어느 다포체의 면에 대해 증명한 사실은 뒤집힌 사실 하나를 덤으로 줍니다. "꼭짓점은 $d + 1$개 이상"을 뒤집은 것이 (5)의 (ii)입니다.

쌍대라는 말은 이 사이트에서 여러 뜻으로 쓰입니다. 선형계획 문제의 쌍대 문제, 정다면체의 면의 중심들로 만드는 쌍대 다면체, 벡터공간의 쌍대공간은 모두 여기의 극쌍대와 정의가 다릅니다. 이 항목은 다포체 $P$에서 다포체 $P^{\triangle}$를 만드는 것만 극쌍대라 합니다.

## 증명

:::idea
$P$ 위에서 $\langle a, x \rangle$의 최댓값 $\beta$는 $a \ne 0$이면 양수이다. $a$를 $\beta$로 나눈 벡터는 $P^{\triangle}$의 점이고, 이것이 $P$ 밖의 점을 가려내고 진면 $\operatorname{Fc}_P(a)$를 되찾아 준다. 차원은 순서를 뒤집는 전단사가 $\lessdot$로 이은 열의 길이를 지킨다는 것에서 나온다.
:::

:::hint
$0$을 중심으로 하는 작은 공이 $P$에 들어 있습니다. $y \in P^{\triangle}$와 같은 방향의 작은 벡터를 $x$ 자리에 넣으면 $y$의 길이에 대해 무엇을 알 수 있습니까?
:::

:::hint
$(F^{\diamond})^{\diamond} \subseteq F$를 보이려면 $F$에서만 값이 $1$인 벡터 $y \in P^{\triangle}$ 하나를 찾으면 됩니다.
:::

:::hint
(5)의 (ii)에서 $P$의 패싯의 수는 $P^{\triangle}$의 꼭짓점의 수입니다. 꼭짓점이 가장 적은 다포체가 무엇인지는 이미 압니다.
:::

:::proof
$\operatorname{Int} P \ne \emptyset$이므로 [[relative-interior-of-a-polytope|다포체의 상대 내부]]의 (3)에 의해 $\dim P = n$이다. $\lVert x \rVert$는 표준내적의 [[norm-in-inner-product-space|노름]]이다. $\operatorname{Int} P$는 $P$에 포함되는 열린집합이고 $0$을 품으므로 $B(0, 2\rho) \subseteq P$인 실수 $\rho > 0$이 있다. 여기서 $B$는 [[open-ball|열린 공]]이다.

**(가)** $a \in \mathbb{R}^n$이고 $a \ne 0$이면 $P$ 위에서 $\langle a, x \rangle$의 최댓값 $\beta$는 $\rho\lVert a \rVert$ 이상이고, 따라서 양수이다. $x = \rho\lVert a \rVert^{-1}a$는 노름이 $\rho$이므로 $P$의 점이고 $\langle a, x \rangle = \rho\lVert a \rVert$이기 때문이다. 이때 $\beta^{-1}a \in P^{\triangle}$이다.

**(1)의 증명.** 모든 $v \in \operatorname{ext} P$에서 $\langle v, y \rangle \le 1$이라 하자. $x \in P$이면 다포체의 (1)의 (ii)에 의해 $x = \sum_{v \in \operatorname{ext} P} \lambda(v)v$인 [[convex-hull-of-a-set|볼록 계수]] $\lambda$가 있고
$$
\begin{aligned}
\langle x, y \rangle &= \sum_{v \in \operatorname{ext} P} \lambda(v)\langle v, y \rangle \\
&\le \sum_{v \in \operatorname{ext} P} \lambda(v) = 1
\end{aligned}
$$
이다. 따라서 $y \in P^{\triangle}$이다. 거꾸로는 $\operatorname{ext} P \subseteq P$이므로 분명하다. $\operatorname{ext} P$는 공집합이 아닌 유한집합이므로 $P^{\triangle}$는 다면체이고, $0 \in P^{\triangle}$이다.

$y \in P^{\triangle}$, $y \ne 0$이면 $\rho\lVert y \rVert^{-1}y \in P$이므로 $\rho\lVert y \rVert \le 1$이다. 곧 $P^{\triangle}$의 점의 노름은 모두 $\rho^{-1}$ 이하이고 $P^{\triangle}$는 유계이다. 다포체의 (1)의 (i)에 의해 $P^{\triangle}$는 다포체이다.

$P$는 콤팩트이므로 [[compact-metric-closed-and-bounded|유계]]이고, 모든 $x \in P$에서 $\lVert x \rVert < r$인 실수 $r > 0$이 있다. $\lVert y \rVert < r^{-1}$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 모든 $x \in P$에서 $\langle x, y \rangle \le \lVert x \rVert\lVert y \rVert \le 1$이다. 따라서 $B(0, r^{-1}) \subseteq P^{\triangle}$이고 $0 \in \operatorname{Int} P^{\triangle}$이다.

**(2)의 증명.** $x \in P$이면 모든 $y \in P^{\triangle}$에서 $\langle y, x \rangle \le 1$이므로 $x \in P^{\triangle\triangle}$이다. 거꾸로 $x \in \mathbb{R}^n$이고 $x \notin P$라 하자. 다포체 $P$는 콤팩트이므로 공집합이 아닌 닫힌 볼록집합이다. [[separation-of-a-point-and-a-closed-convex-set|점과 닫힌 볼록집합의 분리]]의 (1)에 의해 $a \ne 0$과 $w \in P$가 있어, 모든 $z \in P$에서 $\langle a, z \rangle \le \langle a, w \rangle < \langle a, x \rangle$이다. $P$ 위의 최댓값은 $\beta = \langle a, w \rangle$이고 (가)에 의해 양수이다. $y = \beta^{-1}a$는 $P^{\triangle}$의 점이고 $\langle y, x \rangle = \beta^{-1}\langle a, x \rangle > 1$이다. 따라서 $x \notin P^{\triangle\triangle}$이다.

**(3)의 증명.** *$F^{\diamond}$는 면이다.* $F$를 $P$의 면이라 하자. 다포체의 면의 (1)의 (ii)에 의해 $F = \operatorname{conv}(F \cap \operatorname{ext} P)$이므로, (1)에서처럼 볼록 계수로 평균하면 $y \in P^{\triangle}$가 $F^{\diamond}$에 드는 것은 정확히 모든 $v \in F \cap \operatorname{ext} P$에서 $\langle v, y \rangle = 1$일 때이다. (1)에 의해 $P^{\triangle}$는 $v \in \operatorname{ext} P$마다의 부등식 $\langle v, y \rangle \le 1$로 정해지고, $F^{\diamond}$는 그 가운데 $v \in F \cap \operatorname{ext} P$인 것을 등호로 바꾼 집합이다. 따라서 [[faces-by-active-inequalities|등호로 정하는 면]]의 (1)에 의해 $F^{\diamond}$는 $P^{\triangle}$의 면이다.

*끝의 두 면.* $F = \emptyset$이면 조건이 없으므로 $\emptyset^{\diamond} = P^{\triangle}$이다. $0 \in P$이고 $\langle 0, y \rangle = 0 \ne 1$이므로 $P^{\diamond} = \emptyset$이다.

*$(F^{\diamond})^{\diamond} = F$.* (1)과 (2)에 의해 위의 말을 $P$ 대신 $P^{\triangle}$에 써도 된다. $P^{\triangle}$의 면 $D$에 대하여 $D^{\diamond}$는 모든 $y \in D$에서 $\langle y, x \rangle = 1$인 $x \in P^{\triangle\triangle} = P$ 전체의 집합이다. 먼저 $(\emptyset^{\diamond})^{\diamond} = (P^{\triangle})^{\diamond} = \emptyset$이고 $(P^{\diamond})^{\diamond} = \emptyset^{\diamond} = P^{\triangle\triangle} = P$이다. $F$가 진면이라 하자. $x \in F$이면 모든 $y \in F^{\diamond}$에서 $\langle y, x \rangle = 1$이므로 $x \in (F^{\diamond})^{\diamond}$이다. 거꾸로를 보이려고 $F = \operatorname{Fc}_P(a)$인 $a$를 잡자. $F \ne P$이므로 $a \ne 0$이다. $P$ 위의 최댓값 $\beta$는 (가)에 의해 양수이고, $y = \beta^{-1}a$는 $P^{\triangle}$의 점이며 $F$의 모든 점에서 $\langle x, y \rangle = 1$이다. 곧 $y \in F^{\diamond}$이다. $x \in (F^{\diamond})^{\diamond}$이면 $x \in P$이고 $\langle y, x \rangle = 1$, 곧 $\langle a, x \rangle = \beta$이므로 $x \in F$이다.

*전단사와 순서.* $P^{\triangle}$의 면 $D$에서도 $(D^{\diamond})^{\diamond} = D$이므로, $F$를 $F^{\diamond}$로 보내는 함수와 $D$를 $D^{\diamond}$로 보내는 함수는 서로 역함수이다. 따라서 둘 다 전단사이다. $F \subseteq G$이면 $G$의 모든 점에서의 조건이 $F$의 모든 점에서의 조건을 품으므로 $G^{\diamond} \subseteq F^{\diamond}$이다. $G^{\diamond} \subseteq F^{\diamond}$이면 같은 까닭으로 $F = (F^{\diamond})^{\diamond} \subseteq (G^{\diamond})^{\diamond} = G$이다.

*차원.* 방금 보인 것은 $F$를 $F^{\diamond}$로 보내는 함수가 $\mathscr{F}(P)$에서 [[partial-order|거꾸로 된 순서]]를 준 $\mathscr{F}(P^{\triangle})$로의 [[order-preserving-map|순서동형사상]]이라는 말이다. 면 순서격자의 (2)의 (ii)에 의해 $F$에서 $P$까지 $\lessdot$로 이은 길이 $n - \dim F$인 열이 있다. [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (5)의 (i)과 (ii)에 의해 이 열을 옮겨 거꾸로 적으면 $\mathscr{F}(P^{\triangle})$에서 $P^{\diamond} = \emptyset$에서 $F^{\diamond}$까지 $\lessdot$로 이은 열이다. $P^{\triangle}$에 면 순서격자의 (2)의 (ii)를 쓰면 그 길이는 $\dim F^{\diamond} + 1$이다. 따라서 $\dim F^{\diamond} = n - 1 - \dim F$이다.

**(4)의 증명.** (i) (3)에 의해 $\dim F = n - 1$인 것은 정확히 $\dim F^{\diamond} = 0$일 때이다. 따라서 $G_1^{\diamond}, \dots, G_l^{\diamond}$은 $P^{\triangle}$의 서로 다른 $0$차원 면 전부이고, $G_i^{\diamond} = \{a_i\}$로 쓰면 $a_1, \dots, a_l$은 $P^{\triangle}$의 서로 다른 꼭짓점 전부이다.

(ii) (1)을 $P^{\triangle}$에 쓰면 $P^{\triangle\triangle}$는 모든 $i$에서 $\langle a_i, x \rangle \le 1$인 $x$ 전체의 집합이고, (2)에 의해 이것은 $P$이다. 또 (3)에 의해 $G_i = (G_i^{\diamond})^{\diamond} = \{x \in P : \langle a_i, x \rangle = 1\}$이다. 끝 문장의 $a$는 정의에 의해 $G_i^{\diamond}$의 원소이므로 $a = a_i$이다.

(iii) 다포체의 면의 (1)의 (ii)에 의해 $\operatorname{ext} F^{\diamond} = F^{\diamond} \cap \operatorname{ext} P^{\triangle}$이다. $a_i \in F^{\diamond}$인 것은 $G_i^{\diamond} \subseteq F^{\diamond}$와 같은 말이고, (3)에 의해 이것은 $F \subseteq G_i$와 같은 말이다.

(iv) (3)에 의해 $\dim F = 0$인 것은 정확히 $\dim F^{\diamond} = n - 1$일 때이고, $\dim P^{\triangle} = n$이므로 이것은 $F^{\diamond}$가 $P^{\triangle}$의 패싯이라는 말이다.

**(5)의 증명.** (i) 다포체의 (4)의 (iii)에 의해 $R = T(R_1)$인 $d$차원 다포체 $R_1 \subseteq \mathbb{R}^d$와 단사인 아핀 사상 $T : \mathbb{R}^d \to \mathbb{R}^m$이 있다. 다포체의 상대 내부의 (2)와 (3)에 의해 $p \in \operatorname{relint} R_1 = \operatorname{Int} R_1$이 있다. $P = \{x - p : x \in R_1\}$로 두면 $P$는 $R_1$을 단사인 아핀 사상으로 옮긴 것이므로 $d$차원 다포체이고, 다포체의 상대 내부의 (6)과 (3)에 의해 $0 = p - p \in \operatorname{relint} P = \operatorname{Int} P$이다. $T_1(x) = T(x + p)$인 $T_1 : \mathbb{R}^d \to \mathbb{R}^m$은 단사인 아핀 사상이고 $T_1(P) = R$이다. 면 순서격자의 (4)의 (ii)에 의해 $R$의 면은 $P$의 면 $F$에 대하여 $T_1(F)$로 꼭 한 가지로 쓰인다. $R' = P^{\triangle}$, $\delta(T_1(F)) = F^{\diamond}$로 두면 (1)과 (3)에 의해 모든 조건이 성립한다. $\dim T_1(F) = \dim F$이기 때문이다.

(ii) (i)의 $P$를 쓴다. $R$의 패싯의 수는 $P$의 패싯의 수와 같고, (4)의 (i)에 의해 $|\operatorname{ext} P^{\triangle}|$과 같다. $\dim P^{\triangle} = d$이므로 다포체의 (3)의 (ii)에 의해 이 수는 $d + 1$ 이상이다.

등호가 성립한다고 하자. 다포체의 (3)의 (ii)에 의해 $P^{\triangle}$는 $d$차원 기하적 단체이고, [[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]의 (1)에 의해 $P^{\triangle}$의 패싯은 $d + 1$개이다. (4)의 (iv)에 의해 $|\operatorname{ext} P| = d + 1$이고, 다포체의 (4)의 (ii)에 의해 $|\operatorname{ext} R| = |\operatorname{ext} P| = d + 1$이다. 다시 다포체의 (3)의 (ii)에 의해 $R$는 기하적 단체이다. 거꾸로 $R$가 $d$차원 기하적 단체이면 단체, 정육면체, 교차다포체의 면의 (1)에 의해 패싯은 $d + 1$개이다.
:::

## 예시와 반례

:::example[삼각형의 극쌍대]
$P = \operatorname{conv}\{u, v, w\}$, $u = (1, 0)$, $v = (0, 1)$, $w = (-1, -1)$이라 합시다. $u + v + w = 0$이므로 $0$은 세 꼭짓점의 평균이고 내부에 듭니다. 세 모서리를 오른쪽이 $1$인 부등식으로 적으면
$$
\begin{aligned}
x_1 + x_2 &\le 1, \\
-2x_1 + x_2 &\le 1, \\
x_1 - 2x_2 &\le 1
\end{aligned}
$$
입니다. (4)에 의해 $P^{\triangle}$의 꼭짓점은 $(1, 1)$, $(-2, 1)$, $(1, -2)$입니다.

꼭짓점 $u$의 짝은 $P^{\triangle}$에서 $y_1 = 1$인 점들, 곧 $(1, 1)$과 $(1, -2)$를 잇는 모서리입니다. 이 두 점은 $u$를 품는 두 모서리의 부등식입니다. 모서리 $\operatorname{conv}\{u, v\}$의 짝은 꼭짓점 $(1, 1)$입니다.
:::

:::example[원점을 옮기면 달라지는 극쌍대]
$n = 1$이고 $a, b > 0$이면 $[-a, b]$의 극쌍대는 $-ay \le 1$, $by \le 1$이 정하는 $\bigl[-\tfrac{1}{a}, \tfrac{1}{b}\bigr]$입니다. $[-2, 2]$의 극쌍대는 $\bigl[-\tfrac{1}{2}, \tfrac{1}{2}\bigr]$로 길이가 $1$이고, 같은 선분을 $1$만큼 옮긴 $[-1, 3]$의 극쌍대는 $\bigl[-1, \tfrac{1}{3}\bigr]$로 길이가 $\tfrac{4}{3}$입니다. $P$를 옮기면 $P^{\triangle}$는 옮기기만 한 것이 아닌 다른 도형이 될 수 있습니다. 그래도 $P$의 면 순서격자를 뒤집은 모양이라는 것은 그대로입니다.
:::

:::counterexample[원점이 내부에 없는 선분]
$0$이 내부에 없는 다포체에 같은 식을 쓰면 (1)과 (2)가 깨질 수 있습니다. $[0, 2] \subseteq \mathbb{R}$에서 모든 $x$에 대해 $xy \le 1$인 $y$ 전체는 $y \le \tfrac{1}{2}$인 반직선이어서 유계가 아닙니다. $[1, 2]$에서도 같은 반직선이 나옵니다. $y \le \tfrac{1}{2}$인 모든 $y$에서 $xy \le 1$인 $x$ 전체는 $[0, 2]$이므로, $[1, 2]$에서 시작해 두 번 하면 $[1, 2]$가 아니라 $[0, 2]$가 됩니다.
:::

:::counterexample[진면의 짝과 진면의 극쌍대]
$F^{\diamond}$는 $F$를 다포체로 보고 정의의 식에 넣은 것이 아닙니다. 예시 '삼각형의 극쌍대'에서 $F = \{u\}$이면 $F^{\diamond}$는 길이가 $3$인 선분입니다. 그러나 모든 $x \in F$에서 $\langle x, y \rangle \le 1$인 $y$ 전체는 반평면 $y_1 \le 1$입니다.
:::

## 확인 질문

:::check[자신의 극쌍대와 같은 선분]
$n = 1$이고 $a, b > 0$일 때 $P = [-a, b]$가 $P^{\triangle} = P$를 만족하는 것은 언제입니까?

---

$a = b = 1$일 때뿐입니다. $P^{\triangle} = \bigl[-\tfrac{1}{a}, \tfrac{1}{b}\bigr]$이므로 $a = \tfrac{1}{a}$이고 $b = \tfrac{1}{b}$여야 합니다. $a$, $b$가 양수이므로 둘 다 $1$입니다.
:::

:::check[극쌍대의 모서리의 수]
$P \subseteq \mathbb{R}^3$이 $0 \in \operatorname{Int} P$이고 꼭짓점이 $6$개, 모서리가 $9$개, 패싯이 $5$개인 다포체입니다. $P^{\triangle}$의 꼭짓점, 모서리, 패싯은 각각 몇 개입니까?

---

꼭짓점 $5$개, 모서리 $9$개, 패싯 $6$개입니다. (3)에 의해 차원이 $k$인 면은 차원이 $2 - k$인 면과 짝이 되므로, 꼭짓점과 패싯의 수는 서로 바뀌고 모서리는 모서리와 짝이 되어 수가 그대로입니다.
:::
