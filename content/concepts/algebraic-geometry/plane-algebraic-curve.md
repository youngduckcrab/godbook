---
title: 사영평면의 대수곡선
title_en: Algebraic Curves in the Projective Plane
aliases: [평면 대수곡선, 대수곡선, 곡선 위의 점, 기약인 곡선, 겹친 인수, 공통인수가 없는 두 곡선, plane algebraic curve, projective plane curve, irreducible curve, repeated factor]
kind: definition
field: algebraic-geometry
msc: ["14H50", "14A25"]
level: undergrad
summary: 사영평면의 대수곡선은 차수가 1 이상인 동차다항식이고, 0 이 아닌 상수배는 같은 곡선으로 본다. 곡선 위의 점, 기약인수가 정하는 곡선, 겹친 인수, 공통인수를 정의하고, 인수분해와 점의 집합의 관계, 사영변환과 다른 체로 옮길 때 지켜지는 것을 정리한다.
requires: [set, ring-homomorphism, field, polynomial-ring, finite-products-in-a-commutative-ring, integral-domain, divisibility-in-integral-domains, factorization-into-irreducibles, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, properties-of-polynomial-rings-in-several-variables, image-and-preimage, invertible-matrix-over-a-domain, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation, homogenization]
sources:
  - ref: traves-converse-pascal
    loc: "2절 Projective Geometry, Exercise 5 의 4, p.7; 2.1절 The Power of Projective Space, p.8–9"
    checked: original
    note: "출처는 사영평면의 곡선을 동차다항식 F 의 영점의 집합으로 적고, F 의 차수로 곡선의 차수를, F 가 기약인지로 곡선이 기약인지를 정하며, F 가 인수분해되면 점의 집합이 기약인수마다의 곡선의 합집합이라고 적는다. (3)이 뒤의 문장에 해당한다. 이 항목은 점의 집합이 아니라 다항식을 곡선이라 한다. 예시 '쌍곡선과 그 무한원점'은 Exercise 5 의 4 가 묻는 곡선 xy − z² = 0 과 그 무한원점이다."
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "2절 Intersection Cycles of Algebraic Curves, p.3"
    checked: original
    note: "출처는 동차다항식을 곡선과 같은 것으로 적고, 0 이 아닌 상수배가 같은 곡선을 정한다고 하며, 상수가 아닌 공통인수가 없다는 것을 최대공약수의 기호로 적는다. 이 항목도 그렇게 정하되 기호 대신 말로 쓴다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., p.40; 3절 Irreducible components. Dimension theory. Projective spaces., p.12"
    checked: original
    note: "출처는 기약 곡선을 기약인 동차다항식의 영점의 집합으로 적고, 차수가 1 이면 직선이라고 한다. (2)에 해당한다. p.12 는 동차 아이디얼의 영점의 집합 Z(J) 를 정하고, 이 항목의 점의 집합은 J 가 다항식 하나로 생성된 경우이다."
  - ref: chen-napkin
    loc: "Affine and projective plane curves 장, Projective plane curves 절, tex/alg-geom/affine-projective.tex:342–361"
    checked: original
    note: "출처는 F 의 값은 대표에 따라 달라져도 0 인지는 정해지므로 동차다항식이어야 한다고 적고, 좌표 하나가 0 이 아닌 부분이 좌표평면의 곡선이라는 것을 확인하게 한다. 정의와 (1)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]], $\mathbb{P}^2(k)$, 대표, 무한원점은 [[projective-plane-over-a-field|체 위의 사영평면]], $f^{\mathrm{h}}$, $F(X, Y, 1)$, $F \circ M$은 [[homogenization|동차화]]의 것이다. 기약원과 연관원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다. $S$는 [[unique-factorization-domain|유일 인수분해 정역]]이고 그 가역원은 $0$이 아닌 상수이므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1), (5)), $S$에서 두 원소가 연관원인 것은 정확히 한쪽이 다른 쪽의 $0$이 아닌 상수배일 때이다.

**점에서 $0$인지.** $F \in S$가 $d$차 동차다항식이고 $P = [v] \in \mathbb{P}^2(k)$라 하자. $F(cv) = c^dF(v)$이므로 $F(v) = 0$인지는 $P$의 대표와 무관하다. $F(v) = 0$일 때 $F(P) = 0$이라 쓰고,
$$
\mathbf{Z}_{\mathbb{P}}(F) = \{P \in \mathbb{P}^2(k) : F(P) = 0\}
$$
이라 한다. 체를 밝혀야 하면 "$\mathbb{P}^2(k)$에서의 $\mathbf{Z}_{\mathbb{P}}(F)$"라 한다. $\mathbf{Z}_{\mathbb{P}}(0) = \mathbb{P}^2(k)$이고, $F$가 $0$이 아닌 상수이면 $\mathbf{Z}_{\mathbb{P}}(F) = \emptyset$이다.

**대수곡선.** $d \ge 1$일 때 $S$의 $0$이 아닌 $d$차 동차다항식 $F$를 $k$ 위의 $d$차 **대수곡선**(plane algebraic curve of degree $d$)이라 하고, 줄여서 **곡선 $F$**라 한다. $d$를 곡선 $F$의 **차수**라 한다. $c \in k$, $c \ne 0$이면 $F$와 $cF$는 **같은 곡선**으로 본다. $P \in \mathbf{Z}_{\mathbb{P}}(F)$일 때 점 $P$가 곡선 $F$ **위에 있다**, 곡선 $F$가 $P$를 **지난다**고 한다.

**기약인수, 겹친 인수, 공통인수.** $F, G \in S$가 $0$이 아닌 동차다항식이라 하자.

- $F$가 $S$의 기약원일 때 곡선 $F$가 **기약**(irreducible)이라 한다. $S$의 기약원 $H$가 $F$를 나누면 $H$를 $F$의 **기약인수**라 하고, 동차화의 (4)에 의해 $H$는 동차이므로 곡선 $H$를 **$F$의 기약인수가 정하는 곡선**이라 한다.
- $H^2 \mid F$이고 $\operatorname{tdeg} H \ge 1$인 $H \in S$가 있을 때 $F$가 **겹친 인수**(repeated factor)를 갖는다고 한다.
- $F$와 $G$를 모두 나누고 전체 차수가 $1$ 이상인 $H \in S$가 있을 때 $F$와 $G$가 **공통인수**(common factor)를 갖는다고 하고, 그렇지 않으면 공통인수가 없다고 한다.

다음이 성립한다. $F, G \in S$는 $0$이 아닌 동차다항식이고 $d = \operatorname{tdeg} F$이다.

1. (좌표평면의 부분과 무한원점) $x, y \in k$에 대하여 $[x : y : 1] \in \mathbf{Z}_{\mathbb{P}}(F)$인 것은 정확히 $f(x, y) = 0$일 때이고, 여기서 $f = F(X, Y, 1)$이다. $f \in k[X, Y]$가 $0$이 아니고 $e = \operatorname{tdeg} f$이면, $f^{\mathrm{h}}$ 위에 있는 점은 $f(x, y) = 0$인 $[x : y : 1]$과 $f_{(e)}(x, y) = 0$인 무한원점 $[x : y : 0]$이 전부이다.
2. (직선) $u = (a, b, c) \in k^3 - \{0\}$이면 $1$차 곡선 $L = aX + bY + cZ$에 대하여 $\mathbf{Z}_{\mathbb{P}}(L)$은 [[lines-in-the-projective-plane|사영평면의 직선]] $\ell_u$이다. $1$차 곡선은 모두 기약이고, 두 $1$차 곡선이 같은 곡선인 것은 정확히 두 직선이 같을 때이다. $\mathbf{Z}_{\mathbb{P}}(L) = \ell$인 $L$을 직선 $\ell$의 **식**이라 하며, 이것은 $0$이 아닌 상수배를 빼고 하나로 정해진다.
3. (곱과 인수)
   - (i) $\mathbf{Z}_{\mathbb{P}}(FG) = \mathbf{Z}_{\mathbb{P}}(F) \cup \mathbf{Z}_{\mathbb{P}}(G)$이다. 따라서 $G \mid F$이면 $\mathbf{Z}_{\mathbb{P}}(G) \subseteq \mathbf{Z}_{\mathbb{P}}(F)$이고, $m \ge 1$이면 $\mathbf{Z}_{\mathbb{P}}(F^m) = \mathbf{Z}_{\mathbb{P}}(F)$이다. $c \ne 0$이 상수이면 $\mathbf{Z}_{\mathbb{P}}(cF) = \mathbf{Z}_{\mathbb{P}}(F)$이다.
   - (ii) $d \ge 1$이면 $F = H_1 \cdots H_r$이고 $r \ge 1$인 $S$의 기약원 $H_1, \dots, H_r$이 있다. 이들은 차수의 합이 $d$인 동차다항식이고, 순서와 $0$이 아닌 상수배를 빼고 하나로 정해지며, $F$의 기약인수는 모두 어떤 $H_i$의 상수배이다. $\mathbf{Z}_{\mathbb{P}}(F) = \mathbf{Z}_{\mathbb{P}}(H_1) \cup \cdots \cup \mathbf{Z}_{\mathbb{P}}(H_r)$이다.
4. (겹친 인수) $d \ge 1$이고 $H_1, \dots, H_r$이 (3)의 (ii)의 것이면, $F$가 겹친 인수를 갖는 것은 정확히 $i \ne j$이고 $H_i$가 $H_j$의 상수배인 $i$, $j$가 있을 때이다. $H^2 \mid F$인 상수가 아닌 $H$는 늘 동차이다.
5. (공통인수) $F$와 $G$가 공통인수를 갖는 것은 정확히 둘을 모두 나누는 $S$의 기약원이 있을 때이다. $F$가 기약이면, $F$와 $G$가 공통인수를 갖는 것은 정확히 $F \mid G$일 때이다. 두 기약 곡선이 서로 다른 곡선이면 공통인수가 없다.
6. (사영변환) $M \in GL_3(k)$이면 $F \circ M$은 $0$이 아닌 $d$차 동차다항식이고, $P \in \mathbf{Z}_{\mathbb{P}}(F \circ M)$인 것은 정확히 $MP \in \mathbf{Z}_{\mathbb{P}}(F)$일 때이다($MP$는 [[projective-transformation|사영변환]]의 것이다). 곧 $M$이 정하는 사영변환은 $\mathbf{Z}_{\mathbb{P}}(F \circ M)$을 $\mathbf{Z}_{\mathbb{P}}(F)$로 옮긴다. $F$가 기약인지, 겹친 인수를 갖는지, $F$와 $G$가 공통인수를 갖는지는 $F$, $G$를 $F \circ M$, $G \circ M$으로 바꾸어도 달라지지 않는다. $L$이 직선 $\ell$의 식이면 $L \circ M^{-1}$은 직선 $M\ell$의 식이다.
7. (다른 체로 옮기기) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $F^\iota$는 $0$이 아닌 $d$차 동차다항식이고, $\mathbb{P}^2(k)$의 점 $P$가 $F$ 위에 있는 것은 정확히 $\iota(P)$가 $F^\iota$ 위에 있을 때이다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$ the polynomial ring in three indeterminates of the entry on polynomial rings in several variables. Homogeneous polynomials are those of the entry on total degree and homogeneous polynomials; $\mathbb{P}^2(k)$, representatives and points at infinity are those of the entry on the projective plane over a field; $f^{\mathrm{h}}$, $F(X, Y, 1)$ and $F \circ M$ are those of the entry on homogenization. Irreducible elements and associates are those of the entry on divisibility in integral domains. Since $S$ is a unique factorization domain whose units are the nonzero constants ((1) and (5) of the entry on properties of polynomial rings in several variables), two elements of $S$ are associates exactly when one is a nonzero constant multiple of the other.

**Being $0$ at a point.** Let $F \in S$ be homogeneous of degree $d$ and $P = [v] \in \mathbb{P}^2(k)$. Since $F(cv) = c^dF(v)$, whether $F(v) = 0$ does not depend on the representative of $P$. If $F(v) = 0$ we write $F(P) = 0$, and we put
$$
\mathbf{Z}_{\mathbb{P}}(F) = \{P \in \mathbb{P}^2(k) : F(P) = 0\}.
$$
If the field has to be made explicit we say "$\mathbf{Z}_{\mathbb{P}}(F)$ in $\mathbb{P}^2(k)$". We have $\mathbf{Z}_{\mathbb{P}}(0) = \mathbb{P}^2(k)$, and $\mathbf{Z}_{\mathbb{P}}(F) = \emptyset$ if $F$ is a nonzero constant.

**Algebraic curves.** For $d \ge 1$, a nonzero homogeneous polynomial $F$ of degree $d$ in $S$ is called a **plane algebraic curve** of degree $d$ over $k$, or the **curve $F$** for short. The number $d$ is the **degree** of the curve $F$. If $c \in k$ and $c \ne 0$, then $F$ and $cF$ are regarded as **the same curve**. If $P \in \mathbf{Z}_{\mathbb{P}}(F)$, we say that the point $P$ **lies on** the curve $F$ and that the curve $F$ **passes through** $P$.

**Irreducible factors, repeated factors, common factors.** Let $F, G \in S$ be nonzero homogeneous polynomials.

- The curve $F$ is **irreducible** when $F$ is an irreducible element of $S$. If an irreducible element $H$ of $S$ divides $F$, we call $H$ an **irreducible factor** of $F$; by (4) of the entry on homogenization $H$ is homogeneous, and the curve $H$ is called **the curve given by an irreducible factor of $F$**.
- We say that $F$ has a **repeated factor** when there is $H \in S$ with $H^2 \mid F$ and $\operatorname{tdeg} H \ge 1$.
- We say that $F$ and $G$ have a **common factor** when there is $H \in S$ of total degree at least $1$ dividing both $F$ and $G$, and otherwise that they have no common factor.

The following hold. Here $F, G \in S$ are nonzero homogeneous polynomials and $d = \operatorname{tdeg} F$.

1. (The part in the coordinate plane and the points at infinity) For $x, y \in k$, $[x : y : 1] \in \mathbf{Z}_{\mathbb{P}}(F)$ exactly when $f(x, y) = 0$, where $f = F(X, Y, 1)$. If $f \in k[X, Y]$ is nonzero and $e = \operatorname{tdeg} f$, the points lying on $f^{\mathrm{h}}$ are exactly the points $[x : y : 1]$ with $f(x, y) = 0$ and the points at infinity $[x : y : 0]$ with $f_{(e)}(x, y) = 0$.
2. (Lines) If $u = (a, b, c) \in k^3 - \{0\}$, then for the curve $L = aX + bY + cZ$ of degree $1$ the set $\mathbf{Z}_{\mathbb{P}}(L)$ is the line $\ell_u$ in the projective plane. Every curve of degree $1$ is irreducible, and two curves of degree $1$ are the same curve exactly when the two lines are equal. If $\mathbf{Z}_{\mathbb{P}}(L) = \ell$, we call $L$ an **equation** of the line $\ell$; it is determined up to nonzero constant multiples.
3. (Products and factors)
   - (i) $\mathbf{Z}_{\mathbb{P}}(FG) = \mathbf{Z}_{\mathbb{P}}(F) \cup \mathbf{Z}_{\mathbb{P}}(G)$. Hence if $G \mid F$, then $\mathbf{Z}_{\mathbb{P}}(G) \subseteq \mathbf{Z}_{\mathbb{P}}(F)$, and if $m \ge 1$, then $\mathbf{Z}_{\mathbb{P}}(F^m) = \mathbf{Z}_{\mathbb{P}}(F)$. If $c \ne 0$ is a constant, then $\mathbf{Z}_{\mathbb{P}}(cF) = \mathbf{Z}_{\mathbb{P}}(F)$.
   - (ii) If $d \ge 1$, there are irreducible elements $H_1, \dots, H_r$ of $S$ with $r \ge 1$ and $F = H_1 \cdots H_r$. They are homogeneous polynomials whose degrees add up to $d$, they are determined up to order and nonzero constant multiples, and every irreducible factor of $F$ is a constant multiple of some $H_i$. We have $\mathbf{Z}_{\mathbb{P}}(F) = \mathbf{Z}_{\mathbb{P}}(H_1) \cup \cdots \cup \mathbf{Z}_{\mathbb{P}}(H_r)$.
4. (Repeated factors) If $d \ge 1$ and $H_1, \dots, H_r$ are as in (3)(ii), then $F$ has a repeated factor exactly when there are $i \ne j$ such that $H_i$ is a constant multiple of $H_j$. A nonconstant $H$ with $H^2 \mid F$ is always homogeneous.
5. (Common factors) $F$ and $G$ have a common factor exactly when some irreducible element of $S$ divides both. If $F$ is irreducible, then $F$ and $G$ have a common factor exactly when $F \mid G$. If two irreducible curves are different curves, they have no common factor.
6. (Projective transformations) If $M \in GL_3(k)$, then $F \circ M$ is a nonzero homogeneous polynomial of degree $d$, and $P \in \mathbf{Z}_{\mathbb{P}}(F \circ M)$ exactly when $MP \in \mathbf{Z}_{\mathbb{P}}(F)$ ($MP$ is that of the entry on projective transformations). That is, the projective transformation given by $M$ carries $\mathbf{Z}_{\mathbb{P}}(F \circ M)$ to $\mathbf{Z}_{\mathbb{P}}(F)$. Whether $F$ is irreducible, whether $F$ has a repeated factor, and whether $F$ and $G$ have a common factor do not change when $F$, $G$ are replaced by $F \circ M$, $G \circ M$. If $L$ is an equation of the line $\ell$, then $L \circ M^{-1}$ is an equation of the line $M\ell$.
7. (Passing to another field) If $K$ is a field and $\iota : k \to K$ is a ring homomorphism with $\iota(1) = 1$, then $F^\iota$ is a nonzero homogeneous polynomial of degree $d$, and a point $P$ of $\mathbb{P}^2(k)$ lies on $F$ exactly when $\iota(P)$ lies on $F^\iota$.
:::

## 직관

원 $x^2 + y^2 = 1$을 그릴 때 우리는 점의 모임을 떠올립니다. 그런데 직선 $y = 0$과 식 $y^2 = 0$은 같은 점들을 그리지만, 다른 직선이 이것과 만나는 점을 셀 때는 뒤의 것을 두 번 세는 편이 자연스럽습니다. $y^2 = c$에서 $c$가 $0$으로 갈 때 두 직선이 겹쳐진 것이기 때문입니다. 이런 차이를 잃지 않으려고 이 강의에서는 점의 집합이 아니라 **다항식**을 곡선이라 합니다.

다항식이 정보를 더 갖는다는 것은 체를 바꿔 보면 더 뚜렷합니다. $X^2 + Y^2 + Z^2$에는 실수점이 하나도 없지만 복소수점은 많습니다. 다항식을 곡선이라 하면 "점이 없는 곡선"도 그대로 다룰 수 있고, 계수를 다른 체로 옮겨 볼 수 있습니다.

상수배를 같은 곡선으로 보는 까닭은 $F = 0$과 $cF = 0$이 같은 방정식이기 때문입니다. $S$의 가역원이 $0$이 아닌 상수뿐이므로, 인수분해의 유일성도 "상수배를 빼고"라는 말과 꼭 맞습니다.

## 증명

:::idea
점의 집합에 관한 것은 체에서 곱이 $0$이면 한 인수가 $0$이라는 것에서, 인수에 관한 것은 $S$가 유일 인수분해 정역이라는 것과 동차다항식의 인수가 동차라는 것에서 나온다.
:::

:::hint
$H^2 \mid F$이면 $H$의 기약인수 하나는 $F$의 기약원 분해에 몇 번 나타납니까?
:::

:::proof
$F(cv) = c^dF(v)$는 전체 차수와 동차다항식의 (5)의 (i)이다. 상수가 아닌 $H$가 $0$이 아닌 동차다항식을 나누면 $H$는 차수가 $1$ 이상인 동차다항식이다(동차화의 (4)).

**(1)** 대표 $(x, y, 1)$에서의 값은 $F(x, y, 1) = f(x, y)$이다. 사영평면의 점은 $[x : y : 1]$ 꼴과 $[x : y : 0]$ 꼴뿐이므로(체 위의 사영평면의 (3)) 뒷부분은 동차화의 (1)의 값의 식에서 나온다.

**(2)** 직선의 정의에 의해 $\mathbf{Z}_{\mathbb{P}}(L) = \ell_u$이다. $L = AB$이면 $\operatorname{tdeg} A + \operatorname{tdeg} B = 1$이므로 하나는 상수이다. $\ell_u = \ell_w$인 것은 정확히 $[u] = [w]$일 때이므로(사영평면의 직선의 (1)의 (i)) 나머지가 성립한다.

**(3)** (i) $(FG)(v) = F(v)G(v)$이고 $k$는 체이므로 이것이 $0$인 것은 정확히 $F(v) = 0$이거나 $G(v) = 0$일 때이다. 나머지는 이것을 거듭 쓰고, $0$이 아닌 상수의 점의 집합이 $\emptyset$이라는 것을 쓴다. (ii) $F$는 $0$도 가역원도 아니므로 기약원 분해가 있고, 두 분해는 본질적으로 같다([[factorization-into-irreducibles|기약원 분해]]의 뜻). 각 $H_i$는 $F$의 인수이므로 동차이고, 차수의 합은 $\operatorname{tdeg}$의 곱의 식에서 $d$이다. $H$가 $F$의 기약인수이면 $S$의 기약원은 소원이므로([[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)) $H \mid H_i$인 $i$가 있고, $H_i$가 기약원이고 $H$가 가역원이 아니므로 $H$는 $H_i$의 상수배이다. 점의 집합은 (i)을 거듭 쓴 것이다.

**(4)** $i \ne j$이고 $H_i = cH_j$이면 $H_j^2 \mid F$이다. 거꾸로 $H^2 \mid F$이고 $H$가 상수가 아니면, $H$를 나누는 기약원 $H'$이 있고($S$가 유일 인수분해 정역이므로 그 정의의 (i)) $F = H'^2 A$이다. $A$가 상수이거나 기약원의 곱이므로 $H'$이 두 번 나오는 $F$의 기약원 분해가 있고, 이것은 $H_1, \dots, H_r$과 본질적으로 같으므로 $H_1, \dots, H_r$ 가운데 두 자리의 항이 $H'$의 상수배이다. 상수배의 관계는 동치관계이므로 두 항은 서로 상수배이다.

**(5)** 공통인수 $H$를 나누는 기약원이 있으므로 첫 문장이 성립한다. $F$가 기약이고 $H$가 $F$와 $G$를 모두 나누는 상수가 아닌 다항식이면 $H$는 $F$의 상수배이므로 $F \mid G$이다. 거꾸로 $F \mid G$이면 $F$가 공통인수이다. $G$도 기약이고 $F \mid G$이면 $F$와 $G$는 서로 상수배이므로 같은 곡선이다.

**(6)** 동차화의 (7)의 (i), (iii), (iv)에 의해 $F \circ M$은 $0$이 아닌 $d$차 동차다항식이고 $(F \circ M)(v) = F(Mv)$이다. 사영변환은 전단사이므로 둘째 문장이 성립한다. $H$에 $H \circ M$을 대응시키는 환 동형사상은 나누어떨어짐, 기약원, 상수를 지키고 전체 차수가 $1$ 이상인 것을 그런 것으로 옮기므로 셋째 문장이 성립한다. $L$이 $\ell$의 식이면 $L \circ M^{-1}$은 $0$이 아닌 $1$차 동차다항식이고, 둘째 문장을 $L$과 $M^{-1}$에 쓰면 $Q \in \mathbf{Z}_{\mathbb{P}}(L \circ M^{-1})$인 것은 정확히 $M^{-1}Q \in \ell$일 때, 곧 $Q \in M\ell$일 때이다.

**(7)** $\iota$는 단사이므로 $F^\iota$의 받침은 $F$의 받침과 같고([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (3)의 (i)), $F^\iota(\iota(v)) = \iota(F(v))$이다(같은 항목의 (5)).
:::

## 예시와 반례

:::example[쌍곡선과 그 무한원점]
$\mathbb{R}$ 위의 $2$차 곡선 $F = XY - Z^2$의 좌표평면의 부분은 $xy = 1$입니다. 무한원점은 $xy = 0$인 $[x : y : 0]$이므로 $[1 : 0 : 0]$과 $[0 : 1 : 0]$입니다. 쌍곡선이 가까이 가는 두 축의 방향입니다. $F(X, Y, 1) = XY - 1$은 기약이므로 동차화의 (6)에 의해 곡선 $F$는 기약입니다. $XY - 1$이 상수가 아닌 두 다항식의 곱이면 가장 높은 부분끼리의 곱이 $XY$이므로 두 인수는 (상수배를 조정해) $X + a$, $Y + b$이고, 곱의 $X$의 계수와 $Y$의 계수가 $0$이어야 하므로 $a = b = 0$인데 그러면 상수항이 $-1$이 되지 않습니다.
:::

:::example[실수 위에서는 기약이고 복소수 위에서는 아닌 곡선]
$F = X^2 + Y^2$은 $\mathbb{R}$ 위에서 기약입니다. 인수분해된다면 두 $1$차 곡선의 곱이고 (3)에 의해 직선 하나의 점을 모두 품어야 하는데, $\mathbb{P}^2(\mathbb{R})$에서 $x^2 + y^2 = 0$인 점은 $[0 : 0 : 1]$뿐입니다. 복소수로 옮기면 $(X + iY)(X - iY)$이고 점의 집합은 두 직선의 합집합입니다.
:::

:::counterexample[점의 집합이 같은 다른 곡선]
$X^2Y$와 $XY^2$은 차수가 $3$으로 같고 점의 집합도 두 직선 $x = 0$, $y = 0$의 합집합으로 같습니다. 그러나 서로 상수배가 아니므로 다른 곡선입니다. 이것은 어느 체에서나 그렇습니다.
:::

:::counterexample[점의 집합이 같은 두 기약 곡선]
$\mathbb{R}$ 위의 $X^2 + Y^2$과 $X^2 + 2Y^2$은 점의 집합이 모두 $\{[0 : 0 : 1]\}$입니다. 두 곡선은 기약이고 서로 상수배가 아닙니다. 기약 곡선에서도 실수 위에서는 점의 집합이 다항식을 정하지 못할 수 있습니다.
:::

## 확인 질문

:::check[$F = X^2Z - Z^3 \in \mathbb{Q}[X, Y, Z]$의 기약인수가 정하는 곡선은 무엇이고, $F$는 겹친 인수를 갖습니까?]
$F = Z(X - Z)(X + Z)$이므로 세 직선 $z = 0$, $x = z$, $x = -z$입니다. 세 식 가운데 어느 둘도 서로 상수배가 아니므로 (4)에 의해 겹친 인수를 갖지 않습니다. 계수를 $\mathbb{Z}_2$에서 읽으면 $X - Z = X + Z$가 되어 $F = Z(X + Z)^2$은 겹친 인수를 갖습니다.
:::

:::check[$\mathbb{Z}_2$ 위의 $1$차 곡선은 몇 개입니까?]
$7$개입니다. (2)에 의해 $1$차 곡선은 직선과 하나씩 짝지어지고, $\mathbb{P}^2(\mathbb{Z}_2)$의 직선은 $2^2 + 2 + 1 = 7$개입니다. $\mathbb{Z}_2$에서 $0$이 아닌 상수는 $1$뿐이므로 $0$이 아닌 계수 벡터 $(a, b, c)$의 개수 $2^3 - 1 = 7$과도 같습니다.
:::
