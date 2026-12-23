---
title: 베주 정리의 따름정리
title_en: Consequences of Bézout's Theorem
aliases: [특이점이 없는 복소 곡선은 기약이다, 서로 다른 mn개의 점에서 만나는 두 곡선, smooth plane curves are irreducible, consequences of Bezout theorem]
kind: corollary
field: algebraic-geometry
msc: ["14H50", "14H20"]
level: undergrad
summary: 특이점이 없는 복소 곡선은 기약임을 보인다. 아무 체에서나, 아는 점에서의 교점의 중복도가 차수의 곱을 채우면 공통점이 더 없고 중복도도 그대로라는 것과, 서로 다른 mn 개의 점에서 만나는 두 곡선이 그 점들에서 가장 단순하게 만난다는 것을 얻는다. 체를 넓혀도 공통점이 늘지 않을 조건도 구한다.
requires: [field, complex-field, total-degree-and-homogeneous-polynomials, homogenization, ring-homomorphism, projective-plane-over-a-field, plane-algebraic-curve, multiplicity-of-a-point-on-a-curve, singular-point-examples, intersection-multiplicity, properties-of-intersection-multiplicity, intersection-multiplicity-lower-bound, bezout-inequality, bezout-theorem, max-noether-theorem]
proof: full
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., Remark 10.2, p.40"
    checked: original
    note: "출처는 특이점이 없는 복소 곡선이 베주 정리에 의해 기약이라고 하고, 두 곡선의 합집합이면 교점이 있고 거기서 특이하다는 것을 까닭으로 든다. (1)이 이 결과이고 증명도 같은 길이다."
  - ref: traves-converse-pascal
    loc: "2.1절 The Power of Projective Space, p.9"
    checked: original
    note: "출처는 두 곡선이 한 점에서 가로질러 만나면 그 점을 한 번으로 센다고 말한다. (3)의 (i)은 서로 다른 mn 개의 점에서 만날 때 모든 점이 그런 점이라는 말이다."
  - ref: katz-curves-in-cages
    loc: "1절 Introduction, p.1"
    checked: original
    note: "출처는 d차, e차 곡선의 교점이 꼭 d · e 개일 때를 'complete intersection' 이라 하고, 교점에서 모두 0 인 k차 이하의 다항식을 어떻게 적을 수 있는지를 일반적인 물음으로 내놓는다. (3)의 가정과 (3)의 (ii)가 그 경우와 그 물음에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
곡선, 기약, 공통인수는 [[plane-algebraic-curve|사영평면의 대수곡선]]의 것이고, 단순점, 특이점, 접선은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 것이다. $\mathsf{i}_P(F, G)$와 그것이 정해진다는 말은 [[intersection-multiplicity|교점의 중복도]], 공통점은 [[bezout-inequality|베주 부등식]]의 것이다.

1. (특이점이 없으면 기약이다) [[complex-field|복소수체]] $\mathbb{C}$ 위에서 다음이 성립한다.
   - (i) $F = GG'$이고 $G$, $G'$이 $\mathbb{C}$ 위의 곡선이면, $G$와 $G'$에는 공통점이 있고 그 공통점은 모두 $F$의 특이점이다.
   - (ii) 따라서 특이점이 없는 $\mathbb{C}$ 위의 곡선은 기약이다.

(2)–(4)에서 $k$는 아무 [[field|체]]이고, $m, n \ge 0$은 정수이며, $F, G \in k[X, Y, Z]$는 각각 $0$이 아닌 $m$차, $n$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이고 공통인수가 없다.

2. (합이 다 차면) $P_1, \dots, P_r$이 $\mathbb{P}^2(k)$의 서로 다른 점이고 $e_1, \dots, e_r \ge 1$이 정수이며, 모든 $i$에서 $\mathsf{i}_{P_i}(F, G) \ge e_i$이고 $e_1 + \cdots + e_r = mn$이라 하자($r \ge 0$). 그러면 모든 $i$에서 $\mathsf{i}_{P_i}(F, G) = e_i$이고, $F$와 $G$의 공통점은 $P_1, \dots, P_r$이 전부이며, 모든 공통점에서의 교점의 중복도의 합은 $mn$이다.
3. (서로 다른 $mn$개의 점) $F$와 $G$가 서로 다른 $mn$개의 점 $P_1, \dots, P_{mn}$을 공통점으로 갖는다고 하자.
   - (i) 공통점은 이 $mn$개가 전부이고, 모든 $i$에서 $\mathsf{i}_{P_i}(F, G) = 1$이다. 각 $P_i$는 $F$와 $G$ 모두의 단순점이고 거기서 두 곡선의 접선은 서로 다르다.
   - (ii) $e \ge 0$이고 $H \in k[X, Y, Z]$가 $e$차 동차다항식이며($0$이어도 된다) 모든 $i$에서 $H(P_i) = 0$이면, $H = AF + BG$이고 $A$는 $0$이거나 $e - m$차, $B$는 $0$이거나 $e - n$차인 동차다항식 $A$, $B$가 있다.
4. (다른 체로 옮기기) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이며, $F^\iota$와 $G^\iota$도 $K[X, Y, Z]$에서 공통인수가 없다고 하자. $\sigma_k$를 $\mathbb{P}^2(k)$의 공통점에서의 $F$와 $G$의 교점의 중복도의 합, $\sigma_K$를 $\mathbb{P}^2(K)$의 공통점에서의 $F^\iota$와 $G^\iota$의 교점의 중복도의 합이라 하자.
   - (i) $\sigma_k \le \sigma_K \le mn$이다. $\sigma_k = \sigma_K$인 것은 정확히 $F^\iota$와 $G^\iota$의 $\mathbb{P}^2(K)$ 안의 공통점이 모두 $\iota(P)$($P \in \mathbb{P}^2(k)$) 꼴일 때이다.
   - (ii) $\sigma_k = mn$이면 $F^\iota$와 $G^\iota$의 공통점은 모두 $\iota(P)$ 꼴이다. $K = \mathbb{C}$이면 그 역도 성립한다.
:::

:::english
Curves, irreducibility and common factors are those of the entry on plane algebraic curves; simple points, singular points and tangent lines are those of the entry on the multiplicity of a point on a curve; $\mathsf{i}_P(F, G)$ is the intersection multiplicity, and common points are those of the entry on Bézout's inequality.

1. (No singular points implies irreducible) Over $\mathbb{C}$ the following hold.
   - (i) If $F = GG'$ where $G$ and $G'$ are curves over $\mathbb{C}$, then $G$ and $G'$ have a common point, and every common point of them is a singular point of $F$.
   - (ii) Hence a curve over $\mathbb{C}$ without singular points is irreducible.

In (2)–(4), $k$ is an arbitrary field, $m, n \ge 0$ are integers, and $F, G \in k[X, Y, Z]$ are nonzero homogeneous polynomials of degrees $m$ and $n$ with no common factor.

2. (When the sum is full) Let $P_1, \dots, P_r$ be distinct points of $\mathbb{P}^2(k)$ and $e_1, \dots, e_r \ge 1$ integers with $\mathsf{i}_{P_i}(F, G) \ge e_i$ for all $i$ and $e_1 + \cdots + e_r = mn$ ($r \ge 0$). Then $\mathsf{i}_{P_i}(F, G) = e_i$ for all $i$, the points $P_1, \dots, P_r$ are all the common points of $F$ and $G$, and the sum of the intersection multiplicities over all common points is $mn$.
3. ($mn$ distinct points) Suppose that $F$ and $G$ have $mn$ distinct common points $P_1, \dots, P_{mn}$.
   - (i) These are all the common points, and $\mathsf{i}_{P_i}(F, G) = 1$ for all $i$. Each $P_i$ is a simple point of both $F$ and $G$, and the two tangent lines there are distinct.
   - (ii) If $e \ge 0$ and $H \in k[X, Y, Z]$ is homogeneous of degree $e$ (possibly $0$) with $H(P_i) = 0$ for all $i$, then $H = AF + BG$ for some homogeneous polynomials $A$ and $B$, where $A$ is $0$ or of degree $e - m$ and $B$ is $0$ or of degree $e - n$.
4. (Changing the field) Let $K$ be a field and $\iota : k \to K$ a ring homomorphism with $\iota(1) = 1$, and suppose that $F^\iota$ and $G^\iota$ have no common factor in $K[X, Y, Z]$ either. Let $\sigma_k$ be the sum of the intersection multiplicities of $F$ and $G$ over the common points in $\mathbb{P}^2(k)$, and $\sigma_K$ that of $F^\iota$ and $G^\iota$ over the common points in $\mathbb{P}^2(K)$.
   - (i) We have $\sigma_k \le \sigma_K \le mn$. Equality $\sigma_k = \sigma_K$ holds if and only if every common point of $F^\iota$ and $G^\iota$ in $\mathbb{P}^2(K)$ is of the form $\iota(P)$ with $P \in \mathbb{P}^2(k)$.
   - (ii) If $\sigma_k = mn$, then every common point of $F^\iota$ and $G^\iota$ is of the form $\iota(P)$. If $K = \mathbb{C}$, the converse also holds.
:::

## 직관

곡선 $F$의 식이 $GG'$으로 나뉘면 $F$는 두 곡선을 겹쳐 놓은 것입니다. 두 조각이 만나는 점에서는 가지가 둘 이상 지나가므로 $F$의 특이점이 됩니다. 복소수 위에서는 두 곡선이 반드시 만나므로, 식이 나뉘는 곡선에는 특이점이 있을 수밖에 없습니다. (1)은 이것을 뒤집어 읽은 것입니다. 식을 인수분해해 보는 대신 특이점을 찾아 기약임을 확인할 수 있게 됩니다.

(2)와 (3)은 셈의 여유가 없다는 말입니다. 교점의 중복도의 합은 $mn$을 넘을 수 없습니다. 알고 있는 점만으로 $mn$이 다 찼다면 다른 공통점이 있을 자리도, 어떤 점의 중복도가 더 클 자리도 없습니다. 특히 서로 다른 $mn$개의 점에서 만나는 두 곡선은 점마다 접선을 구해 보지 않아도 가로질러 만난다는 것을 압니다. (3)의 (ii)는 이때 [[max-noether-theorem|막스 뇌터의 정리]]의 조건이 "점을 지난다"로 줄어든다는 말입니다.

(4)는 등식을 보장하지 않는 체에서 $mn$이 다 찼는지를 다른 눈으로 봅니다. 모자라는 만큼은 더 큰 체로 갔을 때 새로 나타나는 공통점에 있습니다.

## 증명

:::idea
(1)은 베주 정리로 공통점을 하나 얻고, 곱의 두 인수가 함께 지나는 점이 특이점이라는 것을 쓴다. (2)–(4)는 $\mathsf{i}_P(F, G)$의 합이 $mn$ 이하라는 것에서 등호를 따진다.
:::

:::hint
$F = GG'$이고 $P$가 $G$와 $G'$ 위에 모두 있으면 $P$에서 $F$의 중복도는 얼마 이상입니까?
:::

:::hint
(2)에서 $P_1, \dots, P_r$이 아닌 공통점 $Q$가 하나 더 있다면 교점의 중복도의 합은 얼마 이상이 됩니까?
:::

:::proof
**(1)** (i) [[bezout-theorem|베주 정리]]의 (3)에 의해 공통점이 있다. $P$가 공통점이면 점에서 곡선의 중복도, 특이점과 접선의 (7)의 (ii)에 의해 $P$는 $F$의 특이점이다. (ii) $F$가 특이점이 없는 곡선이고 기약이 아니라 하자. $F$는 $0$도 상수도 아니므로 $F = GG'$이고 $G$와 $G'$이 모두 상수가 아닌 $G, G' \in \mathbb{C}[X, Y, Z]$가 있다. [[homogenization|동차화]]의 (4)에 의해 $G$와 $G'$은 동차이므로 곡선이다. (i)에 의해 $F$는 특이점을 가지므로 모순이다.

**(2)** 베주 부등식의 (2)에 의해
$$
\begin{aligned}
mn &= e_1 + \cdots + e_r \\
&\le \mathsf{i}_{P_1}(F, G) + \cdots + \mathsf{i}_{P_r}(F, G) \\
&\le mn
\end{aligned}
$$
이다. 항마다 $e_i \le \mathsf{i}_{P_i}(F, G)$이고 합이 같으므로 모든 $i$에서 같다. $e_i \ge 1$이므로 [[properties-of-intersection-multiplicity|교점의 중복도의 성질]]의 (1)에 의해 각 $P_i$는 공통점이다. $P_1, \dots, P_r$과 다른 공통점 $Q$가 있으면 같은 항목에 의해 $\mathsf{i}_Q(F, G) \ge 1$이고, $P_1, \dots, P_r, Q$에서의 합이 $mn + 1$ 이상이 되어 베주 부등식의 (2)와 어긋난다. 그러므로 공통점은 $P_1, \dots, P_r$이 전부이고 합은 $mn$이다.

**(3)** (i) 공통점에서의 교점의 중복도는 $1$ 이상이므로 (2)를 $r = mn$, $e_i = 1$로 쓴다. 나머지는 [[intersection-multiplicity-lower-bound|교점의 중복도와 점의 중복도]]의 (3)이다. (ii) (i)에 의해 모든 공통점에서의 합이 $mn$이고 모든 공통점에서 교점의 중복도가 $1$이다. [[max-noether-theorem|막스 뇌터의 정리]]의 (2)의 (가)를 쓴다.

**(4)** (i) $P$, $Q$가 $\mathbb{P}^2(k)$의 서로 다른 점이면 $\iota(P) \ne \iota(Q)$이다([[projective-plane-over-a-field|체 위의 사영평면]]의 (5)). 사영평면의 대수곡선의 (7)에 의해, $P \in \mathbb{P}^2(k)$가 $F$와 $G$의 공통점인 것은 정확히 $\iota(P)$가 $F^\iota$와 $G^\iota$의 공통점일 때이다($F$나 $G$가 상수이면 어느 쪽에도 공통점이 없다). 교점의 중복도의 (6)에 의해 $\mathsf{i}_{\iota(P)}(F^\iota, G^\iota) = \mathsf{i}_P(F, G)$이다. 따라서 $\sigma_K$는 $\sigma_k$에, $\iota(P)$ 꼴이 아닌 공통점에서의 교점의 중복도를 모두 더한 것이다. 이 교점의 중복도는 $1$ 이상이므로 $\sigma_k \le \sigma_K$이고, 등호는 정확히 그런 공통점이 없을 때 성립한다. $\sigma_K \le mn$은 베주 부등식의 (2)이다.

(ii) $\sigma_k = mn$이면 (i)에 의해 $\sigma_k = \sigma_K$이므로 앞부분이 나온다. $K = \mathbb{C}$이면 베주 정리의 (1)에 의해 $\sigma_K = mn$이므로, 공통점이 모두 $\iota(P)$ 꼴이면 (i)에 의해 $\sigma_k = \sigma_K = mn$이다.
:::

## 예시와 반례

:::example[기약임을 특이점으로 확인하기]
$d \ge 1$이고 $F = X^d + Y^d - Z^d$이라 합시다. [[singular-point-examples|특이점의 예]]의 (4)에 의해 $F$는 $\mathbb{C}$ 위에서 특이점이 없습니다. (1)의 (ii)에 의해 모든 $d$에서 $F$는 $\mathbb{C}[X, Y, Z]$의 기약원입니다. 인수를 직접 찾아 없음을 보이는 것보다 짧습니다.
:::

:::counterexample[특이점이 있는 기약 곡선]
(1)의 (ii)의 역은 성립하지 않습니다. $F = Y^2Z - X^3$은 $O = [0 : 0 : 1]$을 특이점으로 갖습니다. 그러나 기약입니다. $Z \nmid F$이고 $F(X, Y, 1) = Y^2 - X^3$이므로 [[homogenization|동차화]]의 (6)에 의해 $Y^2 - X^3$이 기약임을 보이면 됩니다. 이것이 상수가 아닌 두 다항식의 곱이면, $Y$에 대한 차수가 $2$이고 $Y^2$의 계수가 $1$이므로 $(Y + a)(Y + b)$ 꼴이거나, 한 인수에 $Y$가 나타나지 않습니다. 뒤의 경우 그 인수는 $Y^2$의 계수 $1$을 나누므로 상수입니다. 앞의 경우 $a, b \in \mathbb{C}[X]$이고 $a + b = 0$, $ab = -X^3$이므로 $a^2 = X^3$이 되어 차수가 맞지 않습니다.
:::

:::counterexample[실수에서 특이점이 없지만 기약이 아닌 곡선]
$\mathbb{R}$ 위에서 $F = X(X^2 + Y^2 + Z^2)$이라 합시다. $X^2 + Y^2 + Z^2$ 위에는 실수점이 없으므로 $F$ 위의 점은 직선 $x = 0$의 점뿐입니다. $\partial_XF = 3X^2 + Y^2 + Z^2$은 점 $[0 : b : c]$에서 $b^2 + c^2 > 0$이므로 모두 단순점입니다. $F$는 $\mathbb{R}$ 위에서 특이점이 없지만 기약이 아닙니다. (1)의 증명에서 쓴 공통점이 실수에는 없습니다. $\mathbb{C}$로 옮기면 $[0 : 1 : i]$가 특이점입니다.
:::

:::example[공통점이 모두 유리수점인지 보기]
$F = YZ - X^2$과 $G = Y - 2Z$를 $\mathbb{Q}$ 위에서 보면 $x^2 = 2$인 유리수가 없으므로 공통점이 없고 $\sigma_{\mathbb{Q}} = 0$입니다. $\mathbb{R}$에서는 두 점 $[x : 2 : 1]$($x^2 = 2$)이 나타나고 $\sigma_{\mathbb{R}} = 2 = mn$입니다. (4)의 (ii)에 의해 $\mathbb{C}$로 더 넓혀도 새 공통점은 나타나지 않습니다.
:::

## 확인 질문

:::check[$\mathbb{C}$ 위의 특이점이 없는 곡선이 겹친 인수를 가질 수 있습니까?]
없습니다. (1)의 (ii)에 의해 기약이므로 상수가 아닌 $H$로 $H^2 \mid F$일 수 없습니다. 직접 볼 수도 있습니다. $H^2 \mid F$이고 $H$가 상수가 아니면 $H$ 위의 점이 모두 $F$의 특이점이고([[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 (7)의 (i)), $\mathbb{C}$ 위에서 $H$ 위에는 점이 있습니다.
:::

:::check[두 삼차곡선이 서로 다른 아홉 점에서 만나고 공통인수가 없으면, 그 가운데 한 점이 한 곡선의 특이점일 수 있습니까?]
없습니다. $mn = 9$이므로 (3)의 (i)에 의해 아홉 점은 모두 두 곡선의 단순점입니다. 특이점에서 만나면 교점의 중복도가 $2$ 이상이고, 나머지 여덟 점과 더해 $10$ 이상이 되어 베주 부등식과 어긋납니다.
:::
