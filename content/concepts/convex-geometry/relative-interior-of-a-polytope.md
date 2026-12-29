---
title: 다포체의 상대 내부
title_en: Relative Interior of a Polytope
aliases: [상대 내부, 면의 상대 내부, relative interior, relint, relative interior of a face]
kind: definition
field: convex-geometry
msc: ["52B05", "52A20"]
level: undergrad
summary: "다포체에서 진면에 드는 점을 모두 뺀 집합을 상대 내부라 한다. 그 점은 모든 극점을 양의 계수로 쓴 볼록 결합이고, 부등식으로는 늘 등호인 것을 뺀 모든 부등식을 순부등식으로 만족하는 점이다. 다포체는 공집합이 아닌 면들의 상대 내부의 서로소인 합집합이고, 차원이 공간의 차원과 같으면 상대 내부는 위상의 내부이다."
requires: [standard-inner-product, euclidean-metric-on-rn, polytope, face-of-a-polytope, extreme-point, direction-space-of-a-convex-set, interior-and-closure, faces-by-active-inequalities, convex-hull-of-a-set, maximum-of-finite-set, sum-over-a-finite-set, closure-in-a-metric-space, cauchy-schwarz-inequality, sum-over-a-finite-set-in-an-abelian-group, order-properties-of-reals, image-of-finite-set, bounded-polyhedron-is-a-convex-hull]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, relint(P)의 정의와 'Faces' 의 목록, p.83"
    checked: original
    note: "출처는 relative interior 를 다포체가 펼치는 아핀 부분공간 aff(P)의 부분집합으로 본 위상의 내부로 정하고, 다포체가 면들의 relative interior 의 서로소인 합집합이라는 것을 증명 없이 적는다. (4)가 이 문장에 해당한다. 이 항목은 진면을 빼는 것으로 정하므로 정의가 다르며, (3)은 차원이 공간의 차원과 같을 때 위상의 내부와 같다는 것이다."
  - ref: gallier-convex-sets
    loc: "4.1 절 Proposition 4.6 의 각주, p.49; 6.1 절 Definition 6.1 과 그 뒤의 문단, p.95–96"
    checked: original
    note: "출처의 각주는 볼록집합의 relative interior 를 affine hull 안에서의 내부로 정한다. Definition 6.1 은 단체의 내부를 단체에서 facet 들의 합집합을 뺀 것으로 정하는데, 이것은 이 항목의 정의를 단체에 쓴 것과 같은 꼴이다. p.96 은 단체의 점이 내부에 드는 것이 무게중심 좌표가 모두 양수일 때라는 것과, 점마다 그것을 내부에 품는 면이 하나뿐이라는 것을 증명을 연습으로 남기고 적는다. 단체인 경우의 (2)와 (4)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|유클리드 거리]], 그 거리위상을 준다. $P \subseteq \mathbb{R}^n$은 [[polytope|다포체]]이고, 면과 진면은 [[face-of-a-polytope|다포체의 면]]의 것이다. $\operatorname{ext} P$는 [[extreme-point|극점]] 전체의 집합, $\dim P$는 [[direction-space-of-a-convex-set|차원]], $\operatorname{Int} P$는 $\mathbb{R}^n$에서의 [[interior-and-closure|내부]]이다.

**상대 내부.** $P$의 점 가운데 $P$의 어떤 진면에도 들지 않는 것 전체의 집합을 $P$의 **상대 내부**(relative interior)라 하고 $\operatorname{relint} P$로 쓴다. $\dim P = 0$이면 진면이 없으므로 $\operatorname{relint} P = P$이다. 공집합의 상대 내부는 정의하지 않는다.

아래에서 $r_1, \dots, r_m \in \mathbb{R}^n$이고 $b_1, \dots, b_m$은 실수이며, $P$는 모든 $j \in \{1, \dots, m\}$에서 $\langle r_j, x \rangle \le b_j$인 $x \in \mathbb{R}^n$ 전체의 집합이라 하자. 모든 다포체는 이렇게 적을 수 있다. $I(X)$는 [[faces-by-active-inequalities|등호로 정하는 면]]의 것으로, $X$의 모든 점에서 등호인 $j$ 전체의 집합이다. 다음이 성립한다.

1. (부등식으로 읽기) $x \in P$가 $\operatorname{relint} P$에 드는 것은 정확히, $I(P)$에 들지 않는 모든 $j \in \{1, \dots, m\}$에서 $\langle r_j, x \rangle < b_j$일 때이다.
2. (극점으로 읽기) $x \in \mathbb{R}^n$이 $\operatorname{relint} P$에 드는 것은 정확히, $\operatorname{ext} P$ 위의 [[convex-hull-of-a-set|볼록 계수]] $\lambda$가 있어 모든 $v \in \operatorname{ext} P$에서 $\lambda(v) > 0$이고 $x = \sum_{v \in \operatorname{ext} P} \lambda(v)\,v$일 때이다. 특히
   $$
   \bar{x} = \frac{1}{|\operatorname{ext} P|} \sum_{v \in \operatorname{ext} P} v
   $$
   는 $\operatorname{relint} P$의 점이고, $\operatorname{relint} P \ne \emptyset$이다.
3. (내부와의 관계) $\dim P = n$이면 $\operatorname{relint} P = \operatorname{Int} P$이다. $\dim P < n$이면 $\operatorname{Int} P = \emptyset$이다.
4. (면의 상대 내부로 나누기) $x \in P$이면 $x \in \operatorname{relint} F$인 $P$의 공집합이 아닌 면 $F$가 정확히 하나 있고, 그것은 $x$를 품는 가장 작은 면이다. 곧 $P$는 공집합이 아닌 면들의 상대 내부의 합집합이고, 서로 다른 두 면의 상대 내부는 서로소이다. $F$가 $P$의 면이고 $x \in F$일 때, $x \in \operatorname{relint} F$인 것은 정확히 $I(\{x\}) = I(F)$일 때이다.
5. (상대 내부의 점 쪽으로 움직이기)
   - (i) $q \in \operatorname{relint} P$, $x \in P$이고 $0 < \varepsilon \le 1$이면 $(1 - \varepsilon)x + \varepsilon q \in \operatorname{relint} P$이다. 따라서 $\operatorname{relint} P$는 볼록이다.
   - (ii) $x \in \operatorname{relint} P$이고 $q \in P$이면, $0 \le \varepsilon \le \varepsilon_0$인 모든 $\varepsilon$에서 $(1 + \varepsilon)x - \varepsilon q \in \operatorname{relint} P$인 실수 $\varepsilon_0 > 0$이 있다.
   - (iii) $x \in P$이고 $q \in \operatorname{relint} P$라 하자. $x \in \operatorname{relint} P$인 것은 정확히 $(1 + \varepsilon)x - \varepsilon q \in P$인 실수 $\varepsilon > 0$이 있을 때이다.
6. (아핀 사상) $p$가 자연수이고 $T : \mathbb{R}^n \to \mathbb{R}^p$가 단사인 아핀 사상이면 $\operatorname{relint} T(P) = T(\operatorname{relint} P)$이다.
:::

:::english
$n$, $m$ are natural numbers and $\mathbb{R}^n$ carries the standard inner product, the Euclidean metric and its metric topology. $P \subseteq \mathbb{R}^n$ is a polytope, and faces and proper faces are those of the entry on faces of a polytope. $\operatorname{ext} P$ is the set of all extreme points, $\dim P$ the dimension, and $\operatorname{Int} P$ the interior in $\mathbb{R}^n$.

**Relative interior.** The set of all points of $P$ that lie in no proper face of $P$ is called the **relative interior** of $P$ and written $\operatorname{relint} P$. If $\dim P = 0$ there is no proper face, so $\operatorname{relint} P = P$. The relative interior of the empty set is not defined.

Below, $r_1, \dots, r_m \in \mathbb{R}^n$, $b_1, \dots, b_m$ are real numbers, and $P$ is the set of all $x \in \mathbb{R}^n$ with $\langle r_j, x \rangle \le b_j$ for all $j \in \{1, \dots, m\}$. Every polytope can be written in this way. $I(X)$ is that of the entry on faces by active inequalities: the set of all $j$ for which equality holds at every point of $X$. The following hold.

1. (By inequalities) A point $x \in P$ lies in $\operatorname{relint} P$ exactly when $\langle r_j, x \rangle < b_j$ for all $j \in \{1, \dots, m\}$ not in $I(P)$.
2. (By extreme points) A point $x \in \mathbb{R}^n$ lies in $\operatorname{relint} P$ exactly when there are convex coefficients $\lambda$ on $\operatorname{ext} P$ with $\lambda(v) > 0$ for all $v \in \operatorname{ext} P$ and $x = \sum_{v \in \operatorname{ext} P} \lambda(v)\,v$. In particular $\bar{x} = \frac{1}{|\operatorname{ext} P|} \sum_{v \in \operatorname{ext} P} v$ is a point of $\operatorname{relint} P$, and $\operatorname{relint} P \ne \emptyset$.
3. (Relation to the interior) If $\dim P = n$, then $\operatorname{relint} P = \operatorname{Int} P$. If $\dim P < n$, then $\operatorname{Int} P = \emptyset$.
4. (Partition into relative interiors of faces) For $x \in P$ there is exactly one nonempty face $F$ of $P$ with $x \in \operatorname{relint} F$, and it is the smallest face containing $x$. That is, $P$ is the union of the relative interiors of its nonempty faces, and the relative interiors of two different faces are disjoint. If $F$ is a face of $P$ and $x \in F$, then $x \in \operatorname{relint} F$ exactly when $I(\{x\}) = I(F)$.
5. (Moving toward a point of the relative interior)
   - (i) If $q \in \operatorname{relint} P$, $x \in P$ and $0 < \varepsilon \le 1$, then $(1 - \varepsilon)x + \varepsilon q \in \operatorname{relint} P$. Hence $\operatorname{relint} P$ is convex.
   - (ii) If $x \in \operatorname{relint} P$ and $q \in P$, there is a real number $\varepsilon_0 > 0$ such that $(1 + \varepsilon)x - \varepsilon q \in \operatorname{relint} P$ for all $\varepsilon$ with $0 \le \varepsilon \le \varepsilon_0$.
   - (iii) Let $x \in P$ and $q \in \operatorname{relint} P$. Then $x \in \operatorname{relint} P$ exactly when $(1 + \varepsilon)x - \varepsilon q \in P$ for some real number $\varepsilon > 0$.
6. (Affine maps) If $p$ is a natural number and $T : \mathbb{R}^n \to \mathbb{R}^p$ is an injective affine map, then $\operatorname{relint} T(P) = T(\operatorname{relint} P)$.
:::

## 직관

종이 삼각형에서 테두리를 뺀 안쪽을 떠올리면 됩니다. 이 삼각형을 공간에 놓으면 $\mathbb{R}^3$에서의 내부는 공집합이 됩니다. 삼각형의 점 둘레에 아무리 작은 공을 잡아도 종이 밖으로 나가기 때문입니다. 그래도 "테두리를 뺀 안쪽"이라는 말은 여전히 뜻이 있습니다. 상대 내부는 다포체가 놓인 공간이 아니라 다포체 자신의 면만 보고 정한 안쪽입니다.

(4)는 다포체를 겹치지 않는 조각으로 나누는 방법입니다. 삼각형이면 안쪽 하나, 끝점을 뺀 변 셋, 꼭짓점 셋입니다. 점마다 자기가 사는 면이 하나씩 정해지므로, 다포체 안의 점을 셀 때 면마다 따로 세어 더해도 겹치지 않습니다.

(5)는 안쪽의 점 $q$를 기준으로 삼는 방법입니다. 다포체의 점에서 $q$ 쪽으로 조금이라도 움직이면 안쪽으로 들어가고, 안쪽의 점은 $q$의 반대쪽으로 조금 더 밀어도 다포체를 벗어나지 않습니다. 테두리의 점은 반대쪽으로 조금만 밀어도 벗어납니다.

## 증명

:::idea
부등식마다 $\gamma_j(x) = b_j - \langle r_j, x \rangle$를 여유라고 부르면, 진면에 든다는 것은 늘 $0$은 아닌 여유 하나가 $0$이라는 것이다. 여유는 볼록 결합에서 같은 계수로 섞이므로, (1)을 먼저 보이면 나머지는 여유의 부호를 따지는 일이 된다.
:::

:::hint
$j$가 $I(P)$에 들지 않으면 $P$에서 $j$번째 부등식이 등호인 점들의 집합은 $P$ 전체가 아닙니다. 등호로 정하는 면의 (1)을 봅니다.
:::

:::hint
(2)에서 $x \in \operatorname{relint} P$이면 $x$를 $\bar{x}$의 반대쪽으로 조금 밀어 $P$의 점 $y$를 얻고, $x$를 $y$와 $\bar{x}$의 볼록 결합으로 적습니다.
:::

:::proof
$j \in \{1, \dots, m\}$이면 $\gamma_j(x) = b_j - \langle r_j, x \rangle$로 둔다. $x \in P$인 것은 정확히 모든 $j$에서 $\gamma_j(x) \ge 0$일 때이고, $j \in I(P)$이면 $P$의 모든 점에서 $\gamma_j(x) = 0$이다. 실수 $s$, $t$가 $s + t = 1$이면
$$
\gamma_j(sx + ty) = s\gamma_j(x) + t\gamma_j(y)
$$
이다. 이 식을 (가)라 하자. $N = \{1, \dots, m\} - I(P)$로 둔다.

**(1)의 증명.** $j \in N$이고 $\gamma_j(x) = 0$이라 하자. 등호로 정하는 면의 (1)에 의해 $G = \{y \in P : \gamma_j(y) = 0\}$은 $P$의 면이다. $x \in G$이고, $j \notin I(P)$이므로 $G \ne P$이다. 곧 $x$는 진면 $G$에 든다. 거꾸로 $x$가 진면 $F$에 든다고 하자. 등호로 정하는 면의 (2)에 의해 $F$는 모든 $j \in I(F)$에서 $\gamma_j(y) = 0$인 $y \in P$ 전체이다. $I(F) \subseteq I(P)$이면 $F = P$가 되므로, $I(F)$에는 $N$의 원소 $j$가 있고 $\gamma_j(x) = 0$이다.

**(5)의 증명.** (i) $j \in N$이면 (1)과 (가)에 의해 $\gamma_j((1 - \varepsilon)x + \varepsilon q) \ge \varepsilon\gamma_j(q) > 0$이고, $P$가 볼록이므로 이 점은 $P$의 점이다. (1)에 의해 이 점은 $\operatorname{relint} P$에 든다. $x$도 $\operatorname{relint} P$의 점이면 $\varepsilon = 0$일 때의 점 $x$까지 포함해 선분이 $\operatorname{relint} P$에 들므로 $\operatorname{relint} P$는 볼록이다.

(ii) $N = \emptyset$이면 $\varepsilon_0 = 1$로 둔다. $N \ne \emptyset$이면 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1과 5에 의해 양수인
$$
\varepsilon_0 = \min\Bigl\{\frac{\gamma_j(x)}{1 + \gamma_j(q)} : j \in N\Bigr\}
$$
으로 둔다. $0 \le \varepsilon \le \varepsilon_0$이고 $y = (1 + \varepsilon)x - \varepsilon q$라 하자. $j \in N$이면 $\varepsilon\gamma_j(q) < \gamma_j(x)$이므로 (가)에 의해 $\gamma_j(y) = \gamma_j(x) + \varepsilon\gamma_j(x) - \varepsilon\gamma_j(q) > 0$이다. $j \in I(P)$이면 $\gamma_j(x) = \gamma_j(q) = 0$이므로 $\gamma_j(y) = 0$이다. 따라서 $y \in P$이고, (1)에 의해 $y \in \operatorname{relint} P$이다.

(iii) $x \in \operatorname{relint} P$이면 (ii)의 $\varepsilon_0$을 쓴다. 거꾸로 $\varepsilon > 0$이고 $y = (1 + \varepsilon)x - \varepsilon q \in P$이면
$$
x = \frac{1}{1 + \varepsilon}\,y + \frac{\varepsilon}{1 + \varepsilon}\,q
$$
이므로 (i)에 의해 $x \in \operatorname{relint} P$이다.

**(2)의 증명.** 다포체의 (1)의 (ii)에 의해 $\operatorname{ext} P$는 공집합이 아닌 유한집합이고 $P = \operatorname{conv}(\operatorname{ext} P)$이다. 모든 $\lambda(v) > 0$이고 $x = \sum_v \lambda(v)\,v$라 하자. 그러면 $x \in P$이다. $x$가 진면 $F = \operatorname{Fc}_P(a)$에 든다고 하고 $\beta$를 $P$ 위의 $\langle a, y \rangle$의 최댓값이라 하면
$$
\begin{aligned}
0 &= \beta - \langle a, x \rangle \\
&= \sum_{v \in \operatorname{ext} P} \lambda(v)\bigl(\beta - \langle a, v \rangle\bigr)
\end{aligned}
$$
이고 항이 모두 $0$ 이상이므로 항이 모두 $0$이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)). $\lambda(v) > 0$이므로 모든 $v \in \operatorname{ext} P$가 $F$에 들고, $F$가 볼록이므로 $P = \operatorname{conv}(\operatorname{ext} P) \subseteq F$가 되어 진면이라는 데 어긋난다. 따라서 $x \in \operatorname{relint} P$이다. 모든 계수가 $|\operatorname{ext} P|^{-1}$인 경우가 $\bar{x}$이다.

거꾸로 $x \in \operatorname{relint} P$라 하자. $\bar{x} \in P$이므로 (5)의 (ii)에 의해 $y = (1 + \varepsilon)x - \varepsilon\bar{x} \in P$인 $\varepsilon > 0$이 있다. $y = \sum_v \mu(v)\,v$인 볼록 계수 $\mu$를 잡으면
$$
x = \sum_{v \in \operatorname{ext} P} \frac{\mu(v) + \varepsilon\,|\operatorname{ext} P|^{-1}}{1 + \varepsilon}\;v
$$
이고, 계수는 모두 양수이며 그 합은 $1$이다.

**(3)의 증명.** $\dim P < n$이면 [[direction-space-of-a-convex-set|방향공간과 차원]]의 (3)에 의해 $\operatorname{Int} P = \emptyset$이다. $\dim P = n$이라 하자.

$x \in \operatorname{Int} P$가 진면 $\operatorname{Fc}_P(a)$에 든다고 하자. $\operatorname{Fc}_P(0) = P$이므로 $a \ne 0$이다. [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (2)에 의해 $x + \varepsilon a \in P$인 $\varepsilon > 0$이 있다. $\langle a, x + \varepsilon a \rangle = \langle a, x \rangle + \varepsilon\langle a, a \rangle > \langle a, x \rangle$이므로 $x$에서 최댓값을 갖는다는 데 어긋난다. 따라서 $\operatorname{Int} P \subseteq \operatorname{relint} P$이다.

거꾸로 $x \in \operatorname{relint} P$라 하자. $j \in I(P)$이면 $P$의 두 점의 차는 모두 $r_j$와 직교하고 $\operatorname{Dir} P = \mathbb{R}^n$이므로 $\langle r_j, r_j \rangle = 0$, 곧 $r_j = 0$이고 $b_j = 0$이다. 이런 $j$의 부등식은 모든 $y \in \mathbb{R}^n$에서 성립한다. $N = \emptyset$이면 $P = \mathbb{R}^n$이 되는데, $n \ge 1$이고 $P$는 유계이므로 이런 일은 없다. $j \in N$이면 $\gamma_j(x) > 0$이므로
$$
\rho = \min\Bigl\{\frac{\gamma_j(x)}{1 + \lVert r_j \rVert} : j \in N\Bigr\}
$$
은 양수이다. $\lVert y - x \rVert < \rho$이면 $j \in N$에서 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $\langle r_j, y - x \rangle \le \lVert r_j \rVert\,\rho \le \gamma_j(x)$이므로 $\gamma_j(y) \ge 0$이다. 따라서 $B(x, \rho) \subseteq P$이고 $x \in \operatorname{Int} P$이다.

**(4)의 증명.** 등호로 정하는 면의 (3)의 (ii)에 의해 $x$를 품는 가장 작은 면 $F$가 있고, $F$는 모든 $j \in I(\{x\})$에서 $\gamma_j(y) = 0$인 $y \in P$ 전체이다. $G$가 $F$의 진면이면 등호로 정하는 면의 (4)에 의해 $G$는 $P$의 면이고 $G \ne F$, $G \subseteq F$이다. $F$가 가장 작으므로 $x \notin G$이다. 따라서 $x \in \operatorname{relint} F$이다. $F'$도 $x \in \operatorname{relint} F'$인 면이라 하자. $F \subseteq F'$이고 같은 (4)에 의해 $F$는 $F'$의 면이다. $x \in F$이고 $F'$의 진면에는 $x$가 들지 않으므로 $F = F'$이다.

$F$가 면이고 $x \in F$라 하자. $I(F) \subseteq I(\{x\})$이다. $x \in \operatorname{relint} F$이면 $F$는 $x$를 품는 가장 작은 면이므로 모든 $j \in I(\{x\})$에서 $F$의 모든 점이 등호를 만족한다. 곧 $I(\{x\}) \subseteq I(F)$이다. 거꾸로 $I(\{x\}) = I(F)$이면, 등호로 정하는 면의 (2)와 (3)의 (ii)에 의해 $F$와 $x$를 품는 가장 작은 면은 같은 등호로 정해지므로 같고, $x \in \operatorname{relint} F$이다.

**(6)의 증명.** 다포체의 면의 (4)에 의해 $T(P)$의 진면은 정확히 $P$의 진면 $F$에 대한 $T(F)$이다. $T$가 단사이므로 $x \in P$에 대하여 $T(x) \in T(F)$인 것은 $x \in F$인 것과 같다.
:::

## 예시와 반례

:::example[삼각형의 조각]
$P = \operatorname{conv}\{(0, 0), (4, 0), (0, 2)\}$는 $-x_1 \le 0$, $-x_2 \le 0$, $x_1 + 2x_2 \le 4$로 정해집니다. $P$는 $2$차원이고 $I(P) = \emptyset$이므로 (1)과 (3)에 의해 $\operatorname{relint} P = \operatorname{Int} P$는 $x_1 > 0$, $x_2 > 0$, $x_1 + 2x_2 < 4$인 점 전체입니다. $\bar{x} = \bigl(\tfrac{4}{3}, \tfrac{2}{3}\bigr)$에서 세 식의 여유는 $\tfrac{4}{3}$, $\tfrac{2}{3}$, $\tfrac{4}{3}$입니다. 점 $(1, 0)$에서는 둘째 부등식만 등호이므로 $(1, 0)$은 모서리 $\operatorname{conv}\{(0, 0), (4, 0)\}$의 상대 내부에 듭니다.
:::

:::example[공간에 놓인 선분]
$P = \operatorname{conv}\{x, y\} \subseteq \mathbb{R}^3$이고 $x \ne y$이면 $P$의 진면은 $\{x\}$와 $\{y\}$뿐이므로 $\operatorname{relint} P = P - \{x, y\}$입니다. (3)에 의해 $\operatorname{Int} P = \emptyset$입니다. (2)로 읽으면 $\operatorname{relint} P$는 $0 < t < 1$인 $(1 - t)x + ty$ 전체입니다.
:::

:::counterexample[포함 관계를 지키지 않는다]
$P = \operatorname{conv}\{(0, 0), (1, 0), (0, 1)\}$과 그 모서리 $F = \operatorname{conv}\{(0, 0), (1, 0)\}$에서 $F \subseteq P$이지만 $\operatorname{relint} F$는 $\operatorname{relint} P$에 포함되지 않습니다. (4)에 의해 둘은 서로소입니다. 위상의 내부는 $A \subseteq B$이면 $\operatorname{Int} A \subseteq \operatorname{Int} B$이지만, 상대 내부에서는 이런 규칙을 쓸 수 없습니다.
:::

:::counterexample[계수 가운데 0 이 있는 표현]
$P = [0, 1]^2$의 점 $x = \bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr)$은 $\tfrac{1}{2}(0, 0) + \tfrac{1}{2}(1, 1)$이고, 이 표현에서 다른 두 극점의 계수는 $0$입니다. 그래도 네 극점의 계수를 모두 $\tfrac{1}{4}$로 한 표현이 있으므로 $x \in \operatorname{relint} P$입니다. (2)는 계수가 모두 양수인 표현이 하나라도 있는지를 묻습니다.
:::

## 확인 질문

:::check[두 점의 가운데 점]
$P$가 다포체이고 $x, y \in P$입니다. $\tfrac{1}{2}(x + y)$가 $\operatorname{relint} P$에 들지 않으면 $x$와 $y$를 모두 품는 $P$의 진면이 있습니까?

---

있습니다. $z = \tfrac{1}{2}(x + y)$가 진면 $F = \operatorname{Fc}_P(a)$에 듭니다. $P$ 위의 최댓값을 $\beta$라 하면 $\langle a, x \rangle \le \beta$, $\langle a, y \rangle \le \beta$이고 두 값의 평균이 $\beta$이므로 두 값이 모두 $\beta$입니다. 따라서 $x, y \in F$입니다.
:::

:::check[극점이 상대 내부에 드는 다포체]
$v \in \operatorname{ext} P$이고 $v \in \operatorname{relint} P$인 다포체 $P$는 어떤 것입니까?

---

한 점으로 된 다포체입니다. [[faces-by-active-inequalities|등호로 정하는 면]]의 (5)에 의해 $\{v\}$는 $P$의 면입니다. $v$는 진면에 들지 않으므로 $\{v\}$는 진면이 아니고, 공집합도 아니므로 $\{v\} = P$입니다.
:::
