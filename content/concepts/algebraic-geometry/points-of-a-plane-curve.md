---
title: 곡선의 점의 집합과 다항식
title_en: Points of a Plane Curve and Its Polynomial
aliases: [곡선의 점은 다항식을 정하는가, 복소수 위의 곡선의 점의 집합, 곡선 밖의 점, 모든 점을 지나는 곡선, zero set of a plane curve, points off a curve, plane curves with every point]
kind: theorem
field: algebraic-geometry
msc: ["14H50", "14A25"]
level: undergrad
summary: 복소수 위의 곡선에는 점이 무한히 많고, 점의 집합이 기약인수들을 상수배를 빼고 정한다. 실수 위에서는 그렇지 않다. 무한체에서는 유한 개의 곡선 밖에 늘 점이 있고, 원소가 q 개인 유한체에서는 차수가 q 이하인 곡선 밖에 점이 있지만 모든 점을 지나는 q + 1 차 곡선이 있다.
requires: [field, integral-domain, complex-field, finite-set, number-of-elements-is-unique, image-of-finite-set, injective-surjective-bijective, polynomial-ring, finite-products-in-a-commutative-ring, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, order-of-a-finite-field, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, total-degree-and-homogeneous-polynomials, polynomials-vanishing-everywhere-in-several-variables, strong-nullstellensatz, projective-plane-over-a-field, lines-in-the-projective-plane, homogenization, plane-algebraic-curve, line-and-plane-curve]
proof: full
sources:
  - ref: traves-converse-pascal
    loc: "2.1절 The Power of Projective Space, p.8–9"
    checked: original
    note: "출처는 곡선을 점의 집합으로 정하고 기약인수마다의 곡선의 합집합으로 본다. (3)은 복소수 위에서 이렇게 말해도 기약인수를 잃지 않는다는 것이고, 겹친 횟수는 잃는다. 이 항목의 증명은 이 사이트의 영점정리를 쓴다."
  - ref: mathlib4-projective-space
    loc: "RingTheory/MvPolynomial/Homogeneous.lean:440–477(보조정리), :482–492, :506–509"
    checked: original
    note: "출처는 정역에서 차수가 원소의 개수 이하인 동차다항식이 모든 점에서 0 이면 영다항식임을, 부정원의 개수에 대한 귀납법으로 증명한다. (6)과 (7)이 부정원이 셋인 경우의 같은 내용이다. 이 항목은 귀납법 대신 직선 z = 0 과 좌표평면으로 나누어 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 것이고, 곡선, $\mathbf{Z}_{\mathbb{P}}(F)$, 기약인수, 겹친 인수는 [[plane-algebraic-curve|사영평면의 대수곡선]]의 것이다. 유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

(1)–(3)에서 $k = \mathbb{C}$([[complex-field|복소수체]])이고 $F$는 $\mathbb{C}$ 위의 곡선이며 $G \in S$는 동차다항식이다($G = 0$이어도 된다).

1. (점이 무한히 많다) $\mathbf{Z}_{\mathbb{P}}(F)$는 유한집합이 아니다. 특히 공집합이 아니다.
2. (기약 곡선의 모든 점에서 $0$이면) $F$가 기약이면, $\mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbf{Z}_{\mathbb{P}}(G)$인 것은 정확히 $F \mid G$일 때이다. $F$가 겹친 인수를 갖지 않을 때에도 그렇다.
3. (점의 집합이 정하는 것) $G$도 곡선이라 하자. $\mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbf{Z}_{\mathbb{P}}(G)$인 것은 정확히 $F$의 기약인수가 모두 $G$의 기약인수일 때이다. 따라서 $\mathbf{Z}_{\mathbb{P}}(F) = \mathbf{Z}_{\mathbb{P}}(G)$인 것은 정확히 $F$와 $G$의 기약인수가 같을 때이다. $F$와 $G$가 모두 겹친 인수를 갖지 않으면, $\mathbf{Z}_{\mathbb{P}}(F) = \mathbf{Z}_{\mathbb{P}}(G)$인 것은 정확히 $F$와 $G$가 같은 곡선일 때이다.
4. (실수에서는 성립하지 않는다) $\mathbb{R}$ 위의 두 곡선 $X^2 + Y^2$과 $X^2 + Y^2 + Z^2$은 기약이고, 점의 집합은 각각 $\{[0 : 0 : 1]\}$과 $\emptyset$이다. $\mathbf{Z}_{\mathbb{P}}(X^2 + Y^2) \subseteq \mathbf{Z}_{\mathbb{P}}(X)$이지만 $X^2 + Y^2 \nmid X$이다. 따라서 (1), (2), (3)에서 $\mathbb{C}$를 $\mathbb{R}$로 바꿀 수 없다.

(5)–(7)에서 $k$는 다시 아무 체이다.

5. (모든 점을 지나는 곡선) $k$가 원소가 $q$개인 유한집합이면, $X^qY - XY^q$은 $0$이 아닌 $q + 1$차 동차다항식이고 $\mathbf{Z}_{\mathbb{P}}(X^qY - XY^q) = \mathbb{P}^2(k)$이다.
6. (곡선 밖의 점: 무한체) $k$가 유한집합이 아니라 하자. $r \ge 0$이고 $F_1, \dots, F_r \in S$가 $0$이 아닌 동차다항식이면, 모든 $i$에서 $F_i(P) \ne 0$인 $P \in \mathbb{P}^2(k)$가 있다.
7. (곡선 밖의 점: 차수가 작을 때) $k$가 원소가 $q$개인 유한집합이고 $F \in S$가 $0$이 아닌 $d$차 동차다항식이며 $d \le q$이면, $F(P) \ne 0$인 $P \in \mathbb{P}^2(k)$가 있다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$ the polynomial ring in three indeterminates of the entry on polynomial rings in several variables. Homogeneous polynomials are those of the entry on total degree and homogeneous polynomials; curves, $\mathbf{Z}_{\mathbb{P}}(F)$, irreducible factors and repeated factors are those of the entry on algebraic curves in the projective plane. Finite sets and the number of elements $|A|$ are those of the entries on finite sets and on the number of elements.

In (1)–(3), $k = \mathbb{C}$ (the field of complex numbers), $F$ is a curve over $\mathbb{C}$, and $G \in S$ is a homogeneous polynomial ($G = 0$ is allowed).

1. (Infinitely many points) $\mathbf{Z}_{\mathbb{P}}(F)$ is not a finite set. In particular it is not empty.
2. (Vanishing at all points of an irreducible curve) If $F$ is irreducible, then $\mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbf{Z}_{\mathbb{P}}(G)$ exactly when $F \mid G$. The same holds when $F$ has no repeated factor.
3. (What the set of points determines) Let $G$ also be a curve. Then $\mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbf{Z}_{\mathbb{P}}(G)$ exactly when every irreducible factor of $F$ is an irreducible factor of $G$. Hence $\mathbf{Z}_{\mathbb{P}}(F) = \mathbf{Z}_{\mathbb{P}}(G)$ exactly when $F$ and $G$ have the same irreducible factors. If neither $F$ nor $G$ has a repeated factor, then $\mathbf{Z}_{\mathbb{P}}(F) = \mathbf{Z}_{\mathbb{P}}(G)$ exactly when $F$ and $G$ are the same curve.
4. (This fails over the real numbers) The two curves $X^2 + Y^2$ and $X^2 + Y^2 + Z^2$ over $\mathbb{R}$ are irreducible, and their sets of points are $\{[0 : 0 : 1]\}$ and $\emptyset$ respectively. We have $\mathbf{Z}_{\mathbb{P}}(X^2 + Y^2) \subseteq \mathbf{Z}_{\mathbb{P}}(X)$, but $X^2 + Y^2 \nmid X$. Hence $\mathbb{C}$ cannot be replaced by $\mathbb{R}$ in (1), (2), (3).

In (5)–(7), $k$ is again an arbitrary field.

5. (A curve through every point) If $k$ is a finite set with $q$ elements, then $X^qY - XY^q$ is a nonzero homogeneous polynomial of degree $q + 1$ and $\mathbf{Z}_{\mathbb{P}}(X^qY - XY^q) = \mathbb{P}^2(k)$.
6. (Points off curves: infinite fields) Let $k$ not be a finite set. If $r \ge 0$ and $F_1, \dots, F_r \in S$ are nonzero homogeneous polynomials, then there is $P \in \mathbb{P}^2(k)$ with $F_i(P) \ne 0$ for every $i$.
7. (Points off curves: small degree) If $k$ is a finite set with $q$ elements, $F \in S$ is a nonzero homogeneous polynomial of degree $d$, and $d \le q$, then there is $P \in \mathbb{P}^2(k)$ with $F(P) \ne 0$.
:::

## 직관

방정식을 알면 점의 집합을 압니다. 거꾸로 점의 집합을 보고 방정식을 되찾을 수 있을까요? 답은 체에 달려 있습니다. 점이 충분히 많으면 되찾을 수 있고, 점이 모자라면 못 합니다.

복소수 위에서는 점이 넉넉합니다. 곡선 밖의 점 하나에 서서 사방으로 직선을 그으면, 직선마다 곡선과 만나는 점이 적어도 하나 있습니다. 직선은 무한히 많고 서로 다른 직선은 서 있는 점에서만 만나므로 곡선의 점도 무한히 많습니다. 실수 위에서는 직선이 곡선을 비껴갈 수 있어 이 논법이 멈춥니다.

유한체에서는 반대쪽 극단이 생깁니다. 점이 유한 개뿐이므로 모든 점을 지나는 곡선이 있습니다. (5)와 (7)을 함께 보면 그런 곡선의 가장 작은 차수가 꼭 $q + 1$입니다. "곡선 밖의 점을 하나 잡자"고 쓰고 싶을 때 (6)과 (7)이 그래도 되는지를 말해 줍니다.

## 증명

:::idea
(1)은 곡선 밖의 점을 지나는 직선마다 곡선과 만난다는 것으로, (2)는 $\mathbb{C}^3$에서 힐베르트 영점정리를 쓰는 것으로 보인다. (7)은 $Z$가 $F$를 나누지 않으면 직선 $z = 0$ 위에서, 나누면 좌표평면에서 점을 찾는다.
:::

:::hint
점 $P$가 곡선 $F$ 밖에 있을 때, $F$ 위의 점 $R$을 직선 $PR$로 보내는 함수의 상은 무엇입니까?
:::

:::proof
(6)과 (7)은 앞의 진술을 쓰지 않으므로 먼저 보인다.

**(6)** $H = F_1 \cdots F_r$은 정역 $S$의 $0$이 아닌 원소이고($r = 0$이면 $1$) 동차다항식이다. [[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (3)에 의해 $H \cdot X \ne 0$에 대하여 $H(v)v_1 \ne 0$인 $v \in k^3$이 있다. $v_1 \ne 0$이므로 $v \ne 0$이고, $P = [v]$에서 모든 $F_i(v) \ne 0$이다.

**(7)** $Z \nmid F$라 하자. $Z$는 직선 $z = 0$의 식이고, 이 직선의 점은 $q + 1$개이며 $q + 1 > d$이다. 이 점이 모두 $F$ 위에 있으면 [[line-and-plane-curve|직선과 곡선의 교점]]의 (3)에 의해 $Z \mid F$가 되어 어긋난다. 따라서 직선 $z = 0$ 위에 $F(P) \ne 0$인 점이 있다. 이제 $Z \mid F$라 하고 $f = F(X, Y, 1)$이라 하자. [[homogenization|동차화]]의 (2)의 (ii), (iii)에 의해 $f \ne 0$이고 $F = Z^jf^{\mathrm{h}}$, $j \ge 1$이므로 $\operatorname{tdeg} f \le d - 1 < q$이다. [[separating-one-indeterminate|한 부정원에 대한 차수]] $\deg_1 f$, $\deg_2 f$는 $\operatorname{tdeg} f$ 이하이므로(전체 차수와 동차다항식의 (3)의 (i)) $q = |k|$보다 작다. 모든 점에서 0 인 여러 변수 다항식의 (1)을 $A_1 = A_2 = k$에 쓰면 $f(x, y) \ne 0$인 $x, y \in k$가 있고, $F([x : y : 1]) \ne 0$이다.

**(1)** (6)에 의해 $\mathbf{Z}_{\mathbb{P}}(F)$에 속하지 않는 점 $P$를 하나 잡는다. $F$ 위의 점 $R$은 $P$와 다르므로 $R$을 직선 $PR$로 보내는 함수를 정할 수 있다. 이것은 $\mathbf{Z}_{\mathbb{P}}(F)$에서 $P$를 지나는 직선 전체의 집합으로 가는 함수이다. $\ell$이 $P$를 지나는 직선이고 $L$이 그 식이면 $F(P) \ne 0$이므로 $L \nmid F$이고, 직선과 곡선의 교점의 (4)의 (iii)에 의해 $\ell$ 위에 $F(R) = 0$인 점 $R$이 있다. $\ell$은 직선 $PR$이다. 따라서 이 함수는 전사이다. $\mathbf{Z}_{\mathbb{P}}(F)$가 유한집합이면 [[image-of-finite-set|유한집합의 상]]의 4에 의해 $P$를 지나는 직선 전체의 집합도 유한집합인데, 이것은 [[lines-in-the-projective-plane|사영평면의 직선]]의 (7)의 (ii)에 어긋난다.

**(2)** $F \mid G$이면 $\mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbf{Z}_{\mathbb{P}}(G)$이다($G = 0$이면 오른쪽은 $\mathbb{P}^2(\mathbb{C})$이다). 거꾸로 $\mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbf{Z}_{\mathbb{P}}(G)$라 하자. $G = 0$이면 $F \mid G$이다. $G \ne 0$이면 (1)에 의해 $\mathbf{Z}_{\mathbb{P}}(G) \ne \emptyset$이므로 $G$는 상수가 아니고 $G(0, 0, 0) = 0$이다. $a \in \mathbb{C}^3$이 $F(a) = 0$이면 $a = 0$이거나 $[a] \in \mathbf{Z}_{\mathbb{P}}(F)$이므로 $G(a) = 0$이다. [[strong-nullstellensatz|힐베르트 영점정리의 강한 꼴]]의 (2)에 의해 $G^m = FE$인 정수 $m \ge 1$과 $E \in S$가 있다. $H$가 $F$의 기약인수이면 $H \mid G^m$이고, $S$의 기약원은 소원이므로([[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)) $H \mid G$이다. $F$가 기약이면 $H = F$로 두면 된다. $F$가 겹친 인수를 갖지 않으면 $F = H_1 \cdots H_r$이고 $H_i$들은 어느 둘도 서로 상수배가 아닌 기약인수이다(사영평면의 대수곡선의 (3), (4)). $i$에 대한 귀납법으로 $H_1 \cdots H_i \mid G$임을 보인다. $G = H_1 \cdots H_iG'$이면 $H_{i+1} \mid G$이고, $H_{i+1}$은 소원이며 $H_1, \dots, H_i$ 가운데 어느 것도 나누지 않으므로(기약원끼리 나누면 상수배이다) $H_{i+1} \mid G'$이다.

**(3)** $F$의 기약인수 $H$에 대하여, $\mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbf{Z}_{\mathbb{P}}(G)$이면 $\mathbf{Z}_{\mathbb{P}}(H) \subseteq \mathbf{Z}_{\mathbb{P}}(G)$이므로 (2)에 의해 $H \mid G$이다. 거꾸로 $F$의 기약인수가 모두 $G$의 기약인수이면, 사영평면의 대수곡선의 (3)에 의해 $\mathbf{Z}_{\mathbb{P}}(F)$는 $F$의 기약인수들의 점의 집합의 합집합이고 각각 $\mathbf{Z}_{\mathbb{P}}(G)$에 포함된다. 둘째 문장은 첫 문장을 두 번 쓴 것이다. $F$와 $G$가 겹친 인수를 갖지 않고 점의 집합이 같으면 (2)에 의해 $F \mid G$이고 $G \mid F$이므로 서로 상수배이다.

**(4)** $x, y, z$가 실수이면 $x^2 + y^2 = 0$인 것은 $x = y = 0$일 때뿐이고 $x^2 + y^2 + z^2 = 0$인 것은 $x = y = z = 0$일 때뿐이므로 점의 집합은 말한 대로이다. $2$차 동차다항식이 기약이 아니면 두 $1$차 동차다항식의 곱이고, 그러면 점의 집합이 직선을 품는데 직선에는 점이 셋 이상 있다. 그러므로 두 곡선은 기약이다. $X^2 + Y^2$은 차수가 $2$이므로 $X$를 나누지 않는다. $X^2 + Y^2$은 점이 하나뿐이므로 (1)이, 방금 본 것에 의해 (2)와 (3)이 성립하지 않는다.

**(5)** $q \ge 2$이므로 $X^qY$와 $XY^q$은 서로 다른 단항식이다. $k$의 모든 원소 $a$에서 $a^q = a$이므로([[order-of-a-finite-field|유한체의 원소 개수]]의 (6)) 모든 $(x, y, z) \in k^3$에서 $x^qy - xy^q = xy - xy = 0$이다.
:::

## 예시와 반례

:::example[점의 집합이 같은 복소 곡선]
$\mathbb{C}$ 위의 $F = X^3YZ$와 $G = XY^2Z^2$은 차수가 $5$로 같고 기약인수가 (상수배를 빼고) $X$, $Y$, $Z$로 같습니다. (3)에 의해 점의 집합이 같습니다. 두 곡선은 겹친 인수를 가지며 서로 다른 곡선입니다. 점의 집합은 어떤 기약인수가 있는지는 알려 주지만 몇 번 겹쳤는지는 알려 주지 않습니다.
:::

:::example[원소가 둘인 체의 모든 점을 지나는 삼차곡선]
$\mathbb{Z}_2$에서 (5)의 식은 $X^2Y - XY^2 = X^2Y + XY^2 = XY(X + Y)$입니다. $[1 : 0 : 1]$에서는 $y = 0$이라, $[1 : 1 : 1]$에서는 $x + y = 0$이라 값이 $0$입니다. $\mathbb{P}^2(\mathbb{Z}_2)$의 일곱 점은 모두 점 $[0 : 0 : 1]$을 지나는 세 직선 $x = 0$, $y = 0$, $x + y = 0$ 위에 있습니다.
:::

:::counterexample[유한체에서 두 곡선을 함께 피할 수 없는 경우]
$\mathbb{Z}_2$ 위에서 $F_1 = XY$와 $F_2 = X + Y$를 봅시다. 차수가 모두 $2$ 이하이므로 (7)에 의해 각각의 밖에는 점이 있습니다. 예를 들어 $[1 : 1 : 0]$은 $F_1$ 밖에, $[1 : 0 : 0]$은 $F_2$ 밖에 있습니다. 그런데 둘을 함께 피하는 점은 없습니다. $F_1F_2 = XY(X + Y)$가 모든 점을 지나기 때문입니다. (6)은 무한체에 관한 것입니다.
:::

## 확인 질문

:::check[$\mathbb{C}$ 위의 두 곡선 $F$, $G$에 대하여 $\mathbf{Z}_{\mathbb{P}}(F) \cap \mathbf{Z}_{\mathbb{P}}(G)$가 유한집합이면 $F$와 $G$는 공통인수를 가질 수 있습니까?]
가질 수 없습니다. 공통인수 $H$가 있으면 $H$는 차수가 $1$ 이상인 동차다항식이므로 곡선이고, (1)에 의해 점이 무한히 많습니다. $\mathbf{Z}_{\mathbb{P}}(H)$는 두 점의 집합에 모두 포함되므로 교집합은 유한집합이 아닙니다.
:::

:::check[원소가 $3$개인 체 $\mathbb{Z}_3$ 위의 $3$차 곡선이 $\mathbb{P}^2(\mathbb{Z}_3)$의 $13$개의 점을 모두 지날 수 있습니까?]
없습니다. $d = 3 \le q = 3$이므로 (7)에 의해 곡선 밖의 점이 있습니다. $4$차에서는 (5)의 $X^3Y - XY^3$이 모든 점을 지납니다.
:::
