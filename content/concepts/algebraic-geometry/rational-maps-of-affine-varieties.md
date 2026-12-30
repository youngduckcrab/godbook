---
title: 유리사상과 쌍유리 동치
title_en: Rational Maps and Birational Equivalence
aliases: [유리사상, 쌍유리 동치, 쌍유리 사상, 유리 다양체, 상이 조밀한 유리사상, 유리사상의 합성, rational map, birational equivalence, birational map, rational variety, dominant rational map]
kind: theorem
field: algebraic-geometry
msc: ["14E05"]
level: undergrad
summary: 좌표가 유리함수인 사상을 유리사상이라 한다. 상이 조밀한 유리사상은 유리함수체 사이의 준동형과 하나씩 짝지어진다. 두 기약인 대수적 집합의 유리함수체가 동형인 것은 서로 역인 유리사상이 있는 것과 같고, 적당한 주열린집합끼리 동형인 것과도 같다.
requires: [function, injective-surjective-bijective, field, integral-domain, ring-homomorphism, extension-field, algebraically-closed-field, polynomial-ring-in-several-variables, algebraic-set, vanishing-ideal, finitely-generated-algebra, field-of-fractions, universal-property-of-field-of-fractions, ring-of-fractions, dense-subset, continuous-map, subspace-and-continuity, zariski-topology, irreducible-topological-space, coordinate-ring-of-an-algebraic-set, polynomial-map-between-algebraic-sets, principal-open-sets-and-reduced-algebras, function-field-of-an-affine-variety, regular-functions-on-open-subsets]
proof: full
sources:
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.2절 Definition 1.13, Remark 1.14, Definition 1.15 (p.5), 당김의 식 (1.1) (p.6), Definition 1.23 과 Theorem 1.25 (p.7)"
    checked: original
    note: "출처는 복소수체 위의 준사영 다양체에서 유리사상을 더 큰 열린집합으로 넓힐 수 없는 사상과 그 정의역의 쌍으로 정하고, 상이 조밀한 유리사상의 합성과 쌍유리 사상을 정한다. 이 항목은 아핀인 경우에 유리사상을 유리함수의 열로 정한다. 정의역은 좌표들의 정의역의 교집합이다. 증명은 유리함수체의 성질에서 직접 썼다. 식 (1.1)은 상이 조밀한 사상이 유리함수체의 준동형을 준다는 것으로 (2)의 한 방향이다. Theorem 1.25 는 쌍유리 동치와 유리함수체의 동형이 같은 말이라는 것이고 증명은 다른 문헌으로 넘긴다. Definition 1.23 은 사영공간과 쌍유리 동치인 다양체를 rational 이라 부른다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "15절 Definition 15.3, Remark 15.4 (p.67)"
    checked: original
    note: "Definition 15.3 은 유리함수체가 ℂ 의 확대로 동형인 것을 쌍유리 동치의 정의로 삼고, Remark 15.4 는 자리스키 열린집합끼리 동형인 것과 같다고 증명 없이 적는다. 이 항목의 (4)의 (b)와 (c)이다."
  - ref: kollar-rational-and-nonrational-varieties
    loc: "1절 Definition 1.1 (p.3)"
    checked: original
    note: "Definition 1.1 은 사영공간에서 X 로 가는 쌍유리 사상이 있을 때 X 를 rational 이라 부른다. 이 항목은 사영공간 대신 kᵈ 를 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $V \subseteq k^n$, $W \subseteq k^m$, $T \subseteq k^l$이 [[irreducible-topological-space|기약]]인 [[algebraic-set|대수적 집합]]이라 하자. 유리함수체 $k(V)$, 정의역과 값은 [[function-field-of-an-affine-variety|기약인 대수적 집합의 유리함수체]]의 것이고, 좌표환 $k[V]$는 [[coordinate-ring-of-an-algebraic-set|좌표환]]의 것이다. $V$의 좌표함수를 $x_1, \dots, x_n$, $W$의 좌표함수를 $y_1, \dots, y_m$으로 쓴다. "$k$ 위의 준동형"은 $k$의 원소를 움직이지 않는 [[ring-homomorphism|환 준동형]]을 뜻한다.

**유리사상.** 유리함수의 열 $\varphi = (\varphi_1, \dots, \varphi_m) \in k(V)^m$에 대하여 $\varphi_1, \dots, \varphi_m$의 정의역의 교집합을 $\operatorname{Dom} \varphi$로 쓴다($m = 0$이면 $V$로 둔다). 이것은 $V$의 공집합이 아닌 열린집합이다. 모든 $p \in \operatorname{Dom} \varphi$에서
$$
\varphi(p) = (\varphi_1(p), \dots, \varphi_m(p))
$$
가 $W$에 속할 때 $\varphi$를 $V$에서 $W$로의 **유리사상**(rational map)이라 하고 $\varphi : V \dashrightarrow W$로 쓴다. 다항사상 $V \to W$는 그 좌표의 열로 보아 유리사상이다. $\{\varphi(p) : p \in \operatorname{Dom} \varphi\}$가 $W$에서 조밀할 때 $\varphi$의 **상이 조밀하다**(dominant)고 한다.

다음이 성립한다.

1. (유리사상의 판정) $\varphi \in k(V)^m$에 대하여 다음은 서로 같다.
   - (a) $\varphi$는 $V$에서 $W$로의 유리사상이다.
   - (b) $W$의 소멸 아이디얼 $\operatorname{Van}(W)$의 모든 $h$에서 $k(V)$의 원소 $h(\varphi_1, \dots, \varphi_m)$은 $0$이다.
   - (c) $V$의 공집합이 아닌 열린집합 $U \subseteq \operatorname{Dom} \varphi$가 있어 모든 $p \in U$에서 $\varphi(p) \in W$이다.
2. (준동형) $\varphi : V \dashrightarrow W$가 유리사상이면, $m$변수 다항식 $h$마다 $h|_W$를 $h(\varphi_1, \dots, \varphi_m)$으로 보내는 $k$-대수 준동형 $\varphi^* : k[W] \to k(V)$가 있다. $g \in k[W]$이고 $p \in \operatorname{Dom} \varphi$이면 $p \in \operatorname{Dom} \varphi^*(g)$이고 $\varphi^*(g)(p) = g(\varphi(p))$이다. $\varphi$의 상이 조밀한 것은 정확히 $\varphi^*$가 단사일 때이다. 이때 $\varphi^*$는 $k$ 위의 준동형 $k(W) \to k(V)$로 정확히 한 가지로 넓혀지고, 이것도 $\varphi^*$로 쓴다. $\varphi$에 $\varphi^*$를 대응시키는 함수는 상이 조밀한 유리사상 $V \dashrightarrow W$ 전체에서 $1$을 $1$로 보내는 $k$ 위의 준동형 $k(W) \to k(V)$ 전체로 가는 전단사이다.
3. (합성) $\varphi : V \dashrightarrow W$가 상이 조밀한 유리사상이고 $\psi = (\psi_1, \dots, \psi_l) : W \dashrightarrow T$가 유리사상이면
   $$
   \psi \circ \varphi = (\varphi^*(\psi_1), \dots, \varphi^*(\psi_l))
   $$
   은 $V$에서 $T$로의 유리사상이다. $p \in \operatorname{Dom} \varphi$이고 $\varphi(p) \in \operatorname{Dom} \psi$이면 $p \in \operatorname{Dom}(\psi \circ \varphi)$이고 $(\psi \circ \varphi)(p) = \psi(\varphi(p))$이며, 이런 $p$ 전체는 $V$의 공집합이 아닌 열린집합이다. $\psi$의 상도 조밀하면 $\psi \circ \varphi$의 상도 조밀하고 $(\psi \circ \varphi)^* = \varphi^* \circ \psi^*$이다.
4. (쌍유리 동치) 다음은 서로 같다. 이것이 성립할 때 $V$와 $W$가 **쌍유리 동치**(birationally equivalent)라 하고, (a)의 $\varphi$를 **쌍유리 사상**(birational map)이라 한다.
   - (a) 상이 조밀한 유리사상 $\varphi : V \dashrightarrow W$와 $\psi : W \dashrightarrow V$가 있어 $\psi \circ \varphi = (x_1, \dots, x_n)$이고 $\varphi \circ \psi = (y_1, \dots, y_m)$이다.
   - (b) $k$의 원소를 움직이지 않는 체의 동형사상 $k(W) \to k(V)$가 있다.
   - (c) $0$이 아닌 $f \in k[V]$와 $0$이 아닌 $g \in k[W]$가 있어, [[principal-open-sets-and-reduced-algebras|주열린집합과 좌표환이 되는 대수]]의 두 대수적 집합 $V_f$와 $W_g$가 동형이다.

   상이 조밀한 유리사상 $\varphi : V \dashrightarrow W$가 쌍유리 사상인 것은 정확히 $\varphi^* : k(W) \to k(V)$가 전사일 때이다.
5. (유리 다양체) 어떤 정수 $d \ge 0$에서 $V$가 $k^d$와 쌍유리 동치일 때 $V$를 **유리 다양체**(rational variety)라 한다. 이것은 정확히 어떤 $d \ge 0$에서 $k(V)$가 $k$ 위에서 $k(X_1, \dots, X_d)$와 동형일 때이다. 한 점 집합은 유리 다양체이다.
:::

:::english
Let $k$ be an algebraically closed field and let $V \subseteq k^n$, $W \subseteq k^m$, $T \subseteq k^l$ be irreducible algebraic sets. The function field $k(V)$, domains and values are those of the item on the function field, and the coordinate ring $k[V]$ is that of the item on the coordinate ring. We write $x_1, \dots, x_n$ for the coordinate functions of $V$ and $y_1, \dots, y_m$ for those of $W$. A "homomorphism over $k$" means a ring homomorphism that does not move the elements of $k$.

**Rational maps.** For a sequence of rational functions $\varphi = (\varphi_1, \dots, \varphi_m) \in k(V)^m$ we write $\operatorname{Dom} \varphi$ for the intersection of the domains of $\varphi_1, \dots, \varphi_m$ (for $m = 0$ we take it to be $V$). This is a nonempty open subset of $V$. If
$$
\varphi(p) = (\varphi_1(p), \dots, \varphi_m(p))
$$
belongs to $W$ for all $p \in \operatorname{Dom} \varphi$, then $\varphi$ is called a **rational map** from $V$ to $W$, written $\varphi : V \dashrightarrow W$. A polynomial map $V \to W$ is a rational map, regarded as the sequence of its coordinates. If $\{\varphi(p) : p \in \operatorname{Dom} \varphi\}$ is dense in $W$, we say that $\varphi$ has **dense image** (is dominant).

The following hold.

1. (Criterion for rational maps) For $\varphi \in k(V)^m$ the following are equivalent.
   - (a) $\varphi$ is a rational map from $V$ to $W$.
   - (b) For every $h$ in the vanishing ideal $\operatorname{Van}(W)$ of $W$, the element $h(\varphi_1, \dots, \varphi_m)$ of $k(V)$ is $0$.
   - (c) There is a nonempty open subset $U \subseteq \operatorname{Dom} \varphi$ of $V$ such that $\varphi(p) \in W$ for all $p \in U$.
2. (Homomorphisms) If $\varphi : V \dashrightarrow W$ is a rational map, there is a $k$-algebra homomorphism $\varphi^* : k[W] \to k(V)$ sending $h|_W$ to $h(\varphi_1, \dots, \varphi_m)$ for every polynomial $h$ in $m$ variables. If $g \in k[W]$ and $p \in \operatorname{Dom} \varphi$, then $p \in \operatorname{Dom} \varphi^*(g)$ and $\varphi^*(g)(p) = g(\varphi(p))$. The map $\varphi$ has dense image if and only if $\varphi^*$ is injective. In that case $\varphi^*$ extends in exactly one way to a homomorphism $k(W) \to k(V)$ over $k$, which we also write $\varphi^*$. The function sending $\varphi$ to $\varphi^*$ is a bijection from the set of rational maps $V \dashrightarrow W$ with dense image to the set of homomorphisms $k(W) \to k(V)$ over $k$ sending $1$ to $1$.
3. (Composition) If $\varphi : V \dashrightarrow W$ is a rational map with dense image and $\psi = (\psi_1, \dots, \psi_l) : W \dashrightarrow T$ is a rational map, then
   $$
   \psi \circ \varphi = (\varphi^*(\psi_1), \dots, \varphi^*(\psi_l))
   $$
   is a rational map from $V$ to $T$. If $p \in \operatorname{Dom} \varphi$ and $\varphi(p) \in \operatorname{Dom} \psi$, then $p \in \operatorname{Dom}(\psi \circ \varphi)$ and $(\psi \circ \varphi)(p) = \psi(\varphi(p))$, and the set of all such $p$ is a nonempty open subset of $V$. If $\psi$ also has dense image, then so does $\psi \circ \varphi$, and $(\psi \circ \varphi)^* = \varphi^* \circ \psi^*$.
4. (Birational equivalence) The following are equivalent. When they hold, $V$ and $W$ are called **birationally equivalent**, and $\varphi$ in (a) is called a **birational map**.
   - (a) There are rational maps with dense image $\varphi : V \dashrightarrow W$ and $\psi : W \dashrightarrow V$ with $\psi \circ \varphi = (x_1, \dots, x_n)$ and $\varphi \circ \psi = (y_1, \dots, y_m)$.
   - (b) There is an isomorphism of fields $k(W) \to k(V)$ that does not move the elements of $k$.
   - (c) There are nonzero $f \in k[V]$ and nonzero $g \in k[W]$ such that the two algebraic sets $V_f$ and $W_g$ of the item on principal open sets are isomorphic.

   A rational map $\varphi : V \dashrightarrow W$ with dense image is birational if and only if $\varphi^* : k(W) \to k(V)$ is surjective.
5. (Rational varieties) If $V$ is birationally equivalent to $k^d$ for some integer $d \ge 0$, then $V$ is called a **rational variety**. This holds if and only if $k(V)$ is isomorphic over $k$ to $k(X_1, \dots, X_d)$ for some $d \ge 0$. A one-point set is a rational variety.
:::

## 직관

두 도시를 잇는 버스 노선이 있다고 합시다. 몇몇 정류장에서는 버스가 서지 않지만, 거의 모든 곳에서 타고 내릴 수 있습니다. 유리사상은 이런 노선입니다. 분모가 $0$이 되는 점에서는 값이 없고, 나머지 점에서는 다항사상처럼 움직입니다. 쌍유리 동치는 갔다가 돌아오는 노선이 모두 있어서, 정류장이 없는 곳을 조금씩 빼면 두 도시가 똑같아지는 경우입니다.

다항사상이 좌표환 사이의 준동형과 짝지어졌듯이, 유리사상은 유리함수체 사이의 준동형과 짝지어집니다. 다만 $W$의 유리함수를 $V$로 당기려면 도착한 점들이 그 유리함수의 분모의 영점에 모두 갇히지 않아야 합니다. 상이 조밀하다는 조건이 이것을 보장합니다. 체의 준동형이 단사라는 사실과 꼭 맞습니다.

(4)의 (c)는 유리함수체가 같다는 추상적인 말을 점의 말로 바꿉니다. 두 집합에서 함수 하나씩의 영점을 도려내고 나면 남은 부분이 동형이 됩니다.

## 증명

:::idea
유리함수는 공집합이 아닌 열린집합에서의 값으로 정해진다. 그래서 점에 관한 조건을 $k(V)$ 안의 등식으로 바꿀 수 있다. (4)의 (b)에서 (c)로 갈 때는 두 좌표환을 같은 체 안에 놓고, 서로의 생성원의 분모를 모두 허락하면 두 분수환이 같은 환이 됨을 본다.
:::

:::hint
(4) $k(V)$ 안에 $A = k[V]$와, $k[W]$의 상 $B$가 있다고 합시다. $B$의 생성원은 유한 개이므로 $A$의 원소 하나를 공통 분모로 쓸 수 있습니다. $A$의 생성원에 대해서도 같은 일을 하면 어떤 환이 나오나요?
:::

:::proof
**1의 증명.** $h$가 $m$변수 다항식이고 $p \in \operatorname{Dom} \varphi$이면 $h(\varphi_1, \dots, \varphi_m)$은 $p$에서 값 $h(\varphi(p))$를 갖는다([[function-field-of-an-affine-variety|기약인 대수적 집합의 유리함수체]]의 (4)). $(\dagger)$

(a)이면 $U = \operatorname{Dom} \varphi$로 (c)가 성립한다. (c)이고 $h \in \operatorname{Van}(W)$이면 $(\dagger)$에 의해 $h(\varphi_1, \dots, \varphi_m)$의 값은 $U$에서 $0$이므로 이 원소는 $0$이다(그 항목의 (3)). (b)이면 $(\dagger)$에 의해 모든 $p \in \operatorname{Dom} \varphi$와 $h \in \operatorname{Van}(W)$에서 $h(\varphi(p)) = 0$이므로 $\varphi(p) \in \mathbf{Z}(\operatorname{Van}(W)) = W$이다([[vanishing-ideal|점집합의 소멸 아이디얼]]의 (3)).

**2의 증명.** $h$를 $h(\varphi_1, \dots, \varphi_m)$으로 보내는 $k$-대수 준동형은 (1)의 (b)에 의해 $\operatorname{Van}(W)$를 $0$으로 보내므로, $h|_W$의 상이 $h$의 선택과 무관하게 정해져 준동형 $\varphi^* : k[W] \to k(V)$를 준다([[coordinate-ring-of-an-algebraic-set|좌표환]]의 (1)). 값에 관한 문장은 $(\dagger)$이다.

$g \in k[W]$에 대하여 $\varphi^*(g) = 0$인 것은 모든 $p \in \operatorname{Dom} \varphi$에서 $g(\varphi(p)) = 0$이라는 말이다(유리함수체 항목의 (3)). 따라서 $\varphi(\operatorname{Dom} \varphi)$의 폐포는 $\mathbf{Z}_W(\operatorname{Ker} \varphi^*)$이고(좌표환의 (3)의 (i)), 이것이 $W$인 것은 정확히 $\operatorname{Ker} \varphi^* = \{0\}$일 때이다. $\varphi^*$가 단사이면 분수체의 보편 성질에 의해 $k(W)$로 정확히 한 가지로 넓혀진다([[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (2), (3)).

$\varphi_j = \varphi^*(y_j)$이므로 $\varphi$는 $\varphi^*$로 정해진다. 거꾸로 $\theta : k(W) \to k(V)$가 $\theta(1) = 1$인 $k$ 위의 준동형이라 하고 $\varphi_j = \theta(y_j)$로 둔다. $h \in \operatorname{Van}(W)$이면 $h(\varphi_1, \dots, \varphi_m) = \theta(h|_W) = 0$이므로 (1)에 의해 $\varphi$는 $V$에서 $W$로의 유리사상이고, $k[W]$에서 $\varphi^*$와 $\theta$는 같다. 체 사이의 준동형 $\theta$는 단사이므로([[extension-field|확대체]]의 (3)의 (ii)) $\varphi$의 상은 조밀하고, 넓힌 $\varphi^*$는 $\theta$와 같다.

**3의 증명.** $\varphi$를 $\operatorname{Dom} \varphi$에서 $W$로의 함수로 보면 연속이다. $W$의 닫힌집합 $\mathbf{Z}_W(J)$의 역상은 $g \in J$에 대한 $\{p \in \operatorname{Dom} \varphi : \varphi^*(g)(p) = 0\}$ 모두의 교집합이고, 이들은 $\operatorname{Dom} \varphi$에서 닫혀 있기 때문이다(유리함수체 항목의 (5)). $\operatorname{Dom} \psi$는 $W$의 공집합이 아닌 열린집합이고 $\varphi$의 상은 조밀하므로
$$
U = \{p \in \operatorname{Dom} \varphi : \varphi(p) \in \operatorname{Dom} \psi\}
$$
는 $V$의 공집합이 아닌 열린집합이다. $p \in U$이고 $1 \le j \le l$이라 하자. $\psi_j = a/b$이고 $b(\varphi(p)) \ne 0$인 $a, b \in k[W]$가 있다. $\varphi^*(\psi_j) = \varphi^*(a)\varphi^*(b)^{-1}$이고 $\varphi^*(b)(p) = b(\varphi(p)) \ne 0$이므로, 유리함수체 항목의 (4)에 의해 $p \in \operatorname{Dom} \varphi^*(\psi_j)$이고 그 값은 $\psi_j(\varphi(p))$이다. 따라서 $p \in \operatorname{Dom}(\psi \circ \varphi)$이고 $(\psi \circ \varphi)(p) = \psi(\varphi(p)) \in T$이다. (1)의 (c)에 의해 $\psi \circ \varphi$는 유리사상이다.

$\psi$의 상이 조밀하면 $\varphi^* \circ \psi^* : k(T) \to k(V)$는 $k$ 위의 준동형이고 $T$의 $j$번째 좌표함수를 $\varphi^*(\psi_j)$로 보낸다. (2)의 전단사에서 이 준동형에 대응하는 유리사상이 $\psi \circ \varphi$이다.

**4의 증명.** (a)이면 (3)에 의해 $\varphi^* \circ \psi^*$는 $x_i$를 $x_i$로, $\psi^* \circ \varphi^*$는 $y_j$를 $y_j$로 보내므로 두 합성은 항등함수이고 $\varphi^*$는 동형사상이다. 거꾸로 동형사상 $\theta : k(W) \to k(V)$가 있으면 (2)에 의해 $\varphi^* = \theta$, $\psi^* = \theta^{-1}$인 $\varphi$와 $\psi$가 있고, (3)과 (2)의 단사성에 의해 (a)가 성립한다. 이 두 논의는 상이 조밀한 유리사상 $\varphi$가 쌍유리 사상인 것이 $\varphi^*$가 전단사인 것과 같음을 보인다. $\varphi^*$는 언제나 단사이므로 마지막 문장이 나온다.

(c)이면 $k[V]_f \cong k[V_f] \cong k[W_g] \cong k[W]_g$이다([[polynomial-map-between-algebraic-sets|다항사상과 좌표환의 당김]]의 (4), [[principal-open-sets-and-reduced-algebras|주열린집합과 좌표환이 되는 대수]]의 (2)). $k[V]_f$는 $k[V]$를 품는 $k(V)$의 부분환으로 볼 수 있으므로([[regular-functions-on-open-subsets|열린집합에서 정칙인 유리함수]]의 (2)) 그 분수체는 $k(V)$이고, $W$도 같다. 동형인 두 정역의 분수체는 동형이므로(분수체의 보편 성질의 (5)) (b)가 성립한다.

(b)이면 $\theta : k(W) \to k(V)$를 동형사상이라 하고, $k(V)$ 안에서 $A = k[V] = k[x_1, \dots, x_n]$과 $B = \theta(k[W]) = k[\theta(y_1), \dots, \theta(y_m)]$을 생각하자. $k(V)$의 모든 원소는 $A$의 두 원소의 몫이고 또 $B$의 두 원소의 몫이다. $\theta(y_1), \dots, \theta(y_m)$을 $A$의 원소의 몫으로 쓰고 분모를 모두 곱하여 $0 \ne s \in A$를 얻으면 $B \subseteq A[s^{-1}]$이다. 마찬가지로 $A \subseteq B[t^{-1}]$인 $0 \ne t \in B$가 있다.
$$
C = A[s^{-1}, t^{-1}]
$$
이라 하자. $B \subseteq A[s^{-1}]$이고 $A \subseteq B[t^{-1}]$이므로 $C = B[s^{-1}, t^{-1}]$이기도 하다. $t \in B \subseteq A[s^{-1}]$이므로 $t = a s^{-r}$인 $0 \ne a \in A$와 $r \ge 0$이 있다. $t^{-1} = s^r a^{-1}$, $a^{-1} = s^{-r}t^{-1}$이므로 $C = A[s^{-1}, a^{-1}] = A[(sa)^{-1}]$이다. 같은 방법으로 $C = B[(tb)^{-1}]$인 $0 \ne b \in B$가 있다. $f = sa \in k[V]$, $g = \theta^{-1}(tb) \in k[W]$로 두면 $\theta$는 $k[W]_g$와 $k[V]_f$ 사이의 $k$-대수 동형사상을 준다. 따라서 $k[W_g] \cong k[V_f]$이고 $V_f$와 $W_g$는 동형이다.

**5의 증명.** $k(k^d) = k(X_1, \dots, X_d)$이므로(유리함수체 항목의 (6)) (4)에서 나온다. 한 점 집합의 유리함수체는 $k = k(k^0)$이다.
:::

## 예시와 반례

:::example[뾰족점이 있는 삼차곡선과 직선]
$W = \mathbf{Z}(Y^2 - X^3) \subseteq k^2$이라 합시다. $t$를 $(t^2, t^3)$으로 보내는 $\varphi : k^1 \to W$와 유리사상 $\psi = y/x : W \dashrightarrow k^1$은 서로 역입니다. $\psi(\varphi(t)) = t^3/t^2 = t$이고, $W$에서 $(y/x)^2 = x^3/x^2 = x$, $(y/x)^3 = y^3/x^3 = y$이기 때문입니다. $W$는 유리 다양체이지만 $k^1$과 동형은 아닙니다.
:::

:::example[쌍곡선과 직선]
$H = \mathbf{Z}(XY - 1) \subseteq k^2$에서 $(a, b)$를 $a$로 보내는 다항사상은 쌍유리 사상이고, 역은 유리사상 $(X, 1/X) : k^1 \dashrightarrow H$입니다. $H$는 $V = k^1$, $f = X$에 대한 $V_f$이므로 (4)의 (c)를 바로 볼 수 있습니다.
:::

:::counterexample[상이 조밀하지 않으면 합성할 수 없는 경우]
$\varphi : k^1 \to k^1$이 모든 점을 $0$으로 보내고 $\psi = 1/X : k^1 \dashrightarrow k^1$이라 합시다. $\varphi$의 상은 $\{0\}$이고 여기서 $\psi$는 값을 갖지 않습니다. $\varphi^*(X) = 0$이므로 $1/X$을 당길 수도 없습니다. (3)에서 $\varphi$의 상이 조밀하다는 가정을 뺄 수 없습니다.
:::

:::counterexample[상이 조밀한 유리사상이 쌍유리 사상이 아닌 경우]
$k$의 표수가 $2$가 아니면 $t$를 $t^2$으로 보내는 $\varphi : k^1 \to k^1$은 전사이고 $\varphi^*$는 $X$를 $X^2$으로 보냅니다. $\varphi^*$의 상 $k(X^2)$에는 $X$가 없습니다. $-X$를 $X$에 대입해도 $k(X^2)$의 원소는 변하지 않지만 $X$는 변하기 때문입니다. 따라서 $\varphi$는 쌍유리 사상이 아닙니다. 그래도 양쪽이 모두 $k^1$이므로 두 집합은 쌍유리 동치입니다.
:::

## 확인 질문

:::check[동형인 두 기약인 대수적 집합은 쌍유리 동치인가?]
그렇습니다. 좌표환이 $k$-대수로 동형이면 분수체도 $k$ 위에서 동형이므로 (4)의 (b)가 성립합니다.
:::

:::check[V 에서 W 로의 상이 조밀한 유리사상이 있고 V 가 한 점이면 W 는?]
$W$도 한 점입니다. $\varphi^* : k[W] \to k(V) = k$가 단사이므로 $k[W] = k$이고, 좌표가 모두 상수이므로 $W$의 점은 하나입니다.
:::
