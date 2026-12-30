---
title: 사영공간에서의 교집합
title_en: Intersections in Projective Space
aliases: [사영공간에서 두 닫힌집합은 만난다, 동차방정식의 공통 영점의 존재, 사영 차원 정리, projective dimension theorem, common zeros of homogeneous polynomials]
kind: theorem
field: algebraic-geometry
msc: ["14N05", "14A10"]
level: undergrad
summary: 사영공간에서 차원의 합이 전체의 차원 이상인 두 닫힌집합은 언제나 만난다. 차원이 r 이상인 닫힌집합 위에서는 차수가 1 이상인 동차방정식 r 개가 언제나 공통 해를 갖는다. 그래서 사영평면의 두 곡선은 만나고, 두 사영직선의 곱은 사영평면과 쌍유리 동치이지만 동형이 아니다.
requires: [algebraically-closed-field, total-degree-and-homogeneous-polynomials, irreducible-topological-space, irreducible-components-of-a-space, projective-space-over-a-field, projective-algebraic-set, homogeneous-coordinate-ring, regular-map, segre-embedding-and-products, rational-maps-of-quasi-projective-varieties, dimension-of-a-variety, dimension-of-products-and-finite-maps, hypersurface-sections, bezout-theorem]
proof: full
sources:
  - ref: goel-patil-verma-nullstellensaetze
    loc: "4.2절, Theorem 4.6 (p.29)"
    checked: original
    note: "출처는 대수적으로 닫힌 체 위의 표준 등급 대수 A 의 사영 차원이 d 일 때, 차수가 양수인 동차 원소 r 개는 r ≤ d 이면 공통 영점을 갖는다고 적고, 등급환의 동차 소 아이디얼을 써서 d 와 r 에 관한 귀납법으로 증명한다. (2)는 이 결과를 사영공간의 닫힌집합에서 적은 것이고, 이 항목은 원뿔로 옮겨 아핀공간에서의 차원 부등식으로 증명한다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "4절, Theorem 4.3 (p.16)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 공통 성분이 없는 두 평면곡선의 교점의 수가 중복도를 넣어 차수의 곱과 같다는 베주 정리이고, 증명은 5절에 있다. 차수의 곱은 양수이므로 (3)의 결론이 여기에서 나온다. (3)은 교점의 수를 세지 않고 아무 대수적으로 닫힌 체에서 (2)로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n \ge 0$이라 하자. $\mathbb{P}^n(k)$는 [[projective-space-over-a-field|체 위의 사영공간]], 닫힌집합과 $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]], 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]], $\dim$은 [[dimension-of-a-variety|다양체의 차원]]의 것이다. 영다항식은 모든 차수의 동차다항식이다. 성분은 [[irreducible-components-of-a-space|기약 성분]]을 뜻한다.

1. (두 닫힌집합) $X$와 $Y$가 $\mathbb{P}^n(k)$의 공집합이 아닌 닫힌집합이고 $\dim X + \dim Y \ge n$이면 $X \cap Y \ne \emptyset$이다. $X$와 $Y$가 모두 [[irreducible-topological-space|기약]]이면 이때 $X \cap Y$의 모든 성분의 차원은 $\dim X + \dim Y - n$ 이상이다.
2. (동차방정식의 공통 해) $X$가 $\mathbb{P}^n(k)$의 공집합이 아닌 닫힌집합이고 $0 \le r \le \dim X$이며 $F_1, \dots, F_r \in k[X_1, \dots, X_{n+1}]$이 저마다 차수가 $1$ 이상인 동차다항식이라 하자(차수는 서로 달라도 된다). 그러면 $F_1, \dots, F_r$은 $X$에 공통 영점을 갖는다. $X$가 기약이면 $X \cap \mathbf{Z}_{\mathbb{P}}(F_1, \dots, F_r)$의 모든 성분의 차원은 $\dim X - r$ 이상이다. 특히 다음이 성립한다.
   - (i) $k[X_1, \dots, X_{n+1}]$의 차수가 $1$ 이상인 동차다항식 $n$개는 언제나 $\mathbb{P}^n(k)$에 공통 영점을 갖는다. 곧 미지수가 $n + 1$개이고 식이 $n$개인 연립 동차방정식에는 $0$이 아닌 해가 있다.
   - (ii) $\dim X \ge 1$이면 차수가 $1$ 이상인 모든 동차다항식이 $X$에 영점을 갖는다.
3. (평면의 두 곡선) $F, G \in k[X, Y, Z]$가 차수가 $1$ 이상인 동차다항식이면 $F$와 $G$는 $\mathbb{P}^2(k)$에 공통 영점을 갖는다.
4. (두 사영공간의 곱) $n, m \ge 1$이면 $\mathbb{P}^n(k) \times \mathbb{P}^m(k)$는 $\mathbb{P}^{n+m}(k)$와 쌍유리 동치이지만 동형이 아니다. 특히 이차곡면 $\mathbf{Z}_{\mathbb{P}}(X_1X_4 - X_2X_3) \subseteq \mathbb{P}^3(k)$는 $\mathbb{P}^2(k)$와 쌍유리 동치이지만 동형이 아니다. 곱과 쌍유리 동치는 [[segre-embedding-and-products|세그레 매장과 곱]]과 [[rational-maps-of-quasi-projective-varieties|준사영 다양체의 유리함수체와 유리사상]]의 것이다.
:::

:::english
Let $k$ be an algebraically closed field and $n \ge 0$. $\mathbb{P}^n(k)$ is that of projective space over a field, closed sets and $\mathbf{Z}_{\mathbb{P}}$ are those of projective algebraic sets, homogeneous polynomials are as in the entry on total degree, and $\dim$ is that of the dimension of a variety. The zero polynomial is homogeneous of every degree. "Component" means irreducible component.

1. (Two closed subsets) If $X$ and $Y$ are nonempty closed subsets of $\mathbb{P}^n(k)$ with $\dim X + \dim Y \ge n$, then $X \cap Y \ne \emptyset$. If in addition $X$ and $Y$ are both irreducible, then every component of $X \cap Y$ has dimension at least $\dim X + \dim Y - n$.
2. (Common solutions of homogeneous equations) Let $X$ be a nonempty closed subset of $\mathbb{P}^n(k)$, let $0 \le r \le \dim X$, and let $F_1, \dots, F_r \in k[X_1, \dots, X_{n+1}]$ be homogeneous polynomials, each of degree at least $1$ (the degrees may differ). Then $F_1, \dots, F_r$ have a common zero in $X$. If $X$ is irreducible, then every component of $X \cap \mathbf{Z}_{\mathbb{P}}(F_1, \dots, F_r)$ has dimension at least $\dim X - r$. In particular, the following hold.
   - (i) Any $n$ homogeneous polynomials of degree at least $1$ in $k[X_1, \dots, X_{n+1}]$ have a common zero in $\mathbb{P}^n(k)$. That is, a system of $n$ homogeneous equations in $n + 1$ unknowns has a nonzero solution.
   - (ii) If $\dim X \ge 1$, then every homogeneous polynomial of degree at least $1$ has a zero in $X$.
3. (Two plane curves) If $F, G \in k[X, Y, Z]$ are homogeneous polynomials of degree at least $1$, then $F$ and $G$ have a common zero in $\mathbb{P}^2(k)$.
4. (Products of two projective spaces) If $n, m \ge 1$, then $\mathbb{P}^n(k) \times \mathbb{P}^m(k)$ is birationally equivalent to $\mathbb{P}^{n+m}(k)$ but not isomorphic to it. In particular the quadric surface $\mathbf{Z}_{\mathbb{P}}(X_1X_4 - X_2X_3) \subseteq \mathbb{P}^3(k)$ is birationally equivalent to $\mathbb{P}^2(k)$ but not isomorphic to it. Products and birational equivalence are those of the Segre embedding and products and of rational maps of quasi-projective varieties.
:::

## 직관

아핀평면에서는 두 직선이 만나지 않을 수 있습니다. 평행하면 그렇습니다. 사영평면에서는 평행한 두 직선도 무한원점에서 만나므로 예외가 없습니다. 이 항목은 이 현상이 직선만의 일이 아니라고 말합니다. 사영공간에서는 차원으로 따져 만날 만한 두 도형은 반드시 만납니다. 앞의 [[hypersurface-sections|방정식의 개수와 차원]]은 "만난다면 이만큼은 만난다"는 말이었습니다. 사영공간에서는 "만난다면"을 증명할 수 있습니다.

까닭은 원뿔에서 보입니다. 사영공간의 점을 원점을 지나는 직선으로 되돌리면 두 도형은 $k^{n+1}$의 두 원뿔이 됩니다. 두 원뿔은 원점에서 언제나 만납니다. "만난다면"이라는 조건이 공짜로 채워지는 것입니다. 그러면 원점을 지나는 교집합의 차원이 $1$ 이상이어야 하므로 원점 말고 다른 점이 있고, 그 점이 사영공간에서 두 도형이 만나는 점입니다.

(4)는 이 정리를 거꾸로 씁니다. $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$에는 서로 만나지 않는 두 직선 $\{p\} \times \mathbb{P}^1(k)$와 $\{p'\} \times \mathbb{P}^1(k)$가 있습니다. $\mathbb{P}^2(k)$에서는 $1$차원인 두 닫힌집합이 언제나 만나므로 두 다양체는 동형일 수 없습니다. 유리함수체는 같은데 동형이 아닌 두 다양체를, 닫힌집합이 만나는 방식만 보고 가려낸 것입니다.

## 증명

:::idea
원뿔로 옮긴다. $\operatorname{Cone}(X)$와 $\operatorname{Cone}(Y)$는 차원이 하나씩 크고 둘 다 $0$을 원소로 갖는다. 아핀공간에서의 차원 부등식을 쓰면 교집합의 차원이 $1$ 이상이므로 $0$이 아닌 점이 있다.
:::

:::hint
(1) $\operatorname{Cone}(X) \cap \operatorname{Cone}(Y)$는 공집합일 수 있나요? 그 성분의 차원의 아래쪽 한계는 얼마인가요?
:::

:::hint
(4) 동형사상은 닫힌집합의 차원과 만나는지를 지킵니다. 왼쪽에서 만나지 않으면서 차원의 합이 $n + m$ 이상인 두 닫힌집합을 찾아보세요.
:::

:::proof
[[dimension-of-a-variety|다양체의 차원]], [[homogeneous-coordinate-ring|동차 좌표환과 원뿔]], [[hypersurface-sections|방정식의 개수와 차원]]의 번호를 쓴다.

**1의 증명.** $X$와 $Y$의 성분 가운데 차원이 $\dim X$, $\dim Y$인 것을 하나씩 잡으면(다양체의 차원의 (3)) 그 둘이 만날 때 $X$와 $Y$도 만난다. 따라서 $X$와 $Y$가 기약이라 해도 된다. $a = \dim X$, $b = \dim Y$라 하자. $\operatorname{Cone}(X)$와 $\operatorname{Cone}(Y)$는 $k^{n+1}$의 기약인 닫힌집합이고(동차 좌표환과 원뿔의 (1)의 (ii), (3)) 차원은 $a + 1$과 $b + 1$이다([[dimension-of-products-and-finite-maps|유한 다항사상과 곱의 차원]]의 (5)). 둘 다 $0$을 원소로 가지므로 교집합은 공집합이 아니고, 방정식의 개수와 차원의 (4)에 의해 교집합의 모든 성분의 차원은
$$
\begin{aligned}
&(a + 1) + (b + 1) - (n + 1) \\
&\qquad = a + b - n + 1 \ge 1
\end{aligned}
$$
이상이다. $\{0\}$은 $0$차원이므로 $\operatorname{Cone}(X) \cap \operatorname{Cone}(Y) \ne \{0\}$이고, 따라서 $X \cap Y \ne \emptyset$이다(동차 좌표환과 원뿔의 (1)의 (i)). 성분의 차원은 방정식의 개수와 차원의 (4)를 $\mathbb{P}^n(k)$에서 쓴 것이다.

**2의 증명.** $X$가 기약인 경우를 보면 된다. 그렇지 않으면 차원이 $\dim X$인 성분으로 바꾸면 되기 때문이다. $\operatorname{Cone}(X)$는 기약이고 차원이 $\dim X + 1$이다. $F_1, \dots, F_r$은 차수가 $1$ 이상인 동차다항식이므로 $0 \in \operatorname{Cone}(X)$에서 값이 $0$이다. 방정식의 개수와 차원의 (2)에 의해 $\operatorname{Cone}(X)$에서 $F_1, \dots, F_r$의 공통 영점 전체의 모든 성분의 차원은 $\dim X + 1 - r \ge 1$ 이상이다. 따라서 공통 영점 가운데 $v \ne 0$이 있고, $[v] \in X$가 $F_1, \dots, F_r$의 공통 영점이다. 성분의 차원은 방정식의 개수와 차원의 (2)를 $X$에 쓴 것이다. (i)은 $X = \mathbb{P}^n(k)$, $r = n$인 경우이고(다양체의 차원의 (2)), (ii)는 $r = 1$인 경우이다.

**3의 증명.** (2)의 (i)에서 $n = 2$로 둔다.

**4의 증명.** 쌍유리 동치라는 것은 준사영 다양체의 유리함수체와 유리사상의 (6)의 (ii)이다. 동형사상 $\theta : \mathbb{P}^n(k) \times \mathbb{P}^m(k) \to \mathbb{P}^{n+m}(k)$가 있다고 하자. $m \ge n$이면 $\mathbb{P}^n(k)$의 서로 다른 두 점 $p$, $p'$을 잡고 $A = \{p\} \times \mathbb{P}^m(k)$, $B = \{p'\} \times \mathbb{P}^m(k)$라 하자. 둘은 만나지 않는 닫힌집합이고 $\mathbb{P}^m(k)$와 동형이므로(세그레 매장과 곱의 (3)의 (iii)) 차원이 $m$이다. $m < n$이면 $\mathbb{P}^m(k)$의 서로 다른 두 점 $q$, $q'$을 잡고 $A = \mathbb{P}^n(k) \times \{q\}$, $B = \mathbb{P}^n(k) \times \{q'\}$이라 하면 차원이 $n$이다. 어느 경우에나 $\dim A + \dim B \ge n + m$이다. $\theta(A)$와 $\theta(B)$는 $\mathbb{P}^{n+m}(k)$의 만나지 않는 닫힌집합이고 차원은 $\dim A$, $\dim B$이다([[regular-map|정칙사상]]의 (1)의 (ii), 다양체의 차원의 (1)). 이것은 (1)에 어긋난다. 이차곡면은 $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$와 동형이므로(세그레 매장과 곱의 (7)) $n = m = 1$인 경우이다.
:::

## 예시와 반례

:::example[복소수 위의 베주 정리와 견주기]
$k = \mathbb{C}$이면 (3)은 [[bezout-theorem|베주 정리]]의 (3)의 첫 문장입니다. 베주 정리는 공통인수가 없을 때 교점의 개수까지 중복도를 넣어 세어 줍니다. (3)은 개수를 말하지 않는 대신 바탕 체가 아무 대수적으로 닫힌 체여도 되고, (2)는 평면이 아닌 곳에서도 성립합니다.
:::

:::example[삼차곡면과 직선]
$\mathbb{P}^3(k)$에서 직선 $L$은 $1$차원이고 $0$이 아닌 $3$차 동차다항식 $F$의 영점은 $2$차원입니다. $1 + 2 \ge 3$이므로 둘은 언제나 만납니다. $L$이 $\mathbf{Z}_{\mathbb{P}}(F)$에 포함되지 않으면 교집합은 $L$과 다른 닫힌집합이므로 유한집합입니다. 반면 두 직선은 $1 + 1 < 3$이므로 만나지 않을 수 있습니다. $\{x_1 = x_2 = 0\}$과 $\{x_3 = x_4 = 0\}$이 그렇습니다.
:::

:::counterexample[아핀평면의 평행선]
$k^2$에서 $\mathbf{Z}(X_1)$과 $\mathbf{Z}(X_1 - 1)$은 $1$차원이고 만나지 않습니다. (1)은 아핀공간에서는 성립하지 않습니다. 사영평면으로 넓히면 식은 $X_1$과 $X_1 - X_3$이 되고 $[0 : 1 : 0]$에서 만납니다.
:::

:::counterexample[식이 하나 더 많을 때]
(2)의 (i)에서 식의 개수를 $n + 1$개로 늘릴 수 없습니다. $X_1, \dots, X_{n+1}$은 차수가 $1$인 동차다항식 $n + 1$개이고 $\mathbb{P}^n(k)$에 공통 영점이 없습니다. 차수가 $1$ 이상이라는 조건도 필요합니다. 상수 $1$은 $0$차 동차다항식이고 영점이 없습니다.
:::

## 확인 질문

:::check[P²(k) 의 공집합이 아닌 닫힌집합 X 가 어떤 직선과 만나지 않으면 X 는 어떤 집합인가?]
유한집합입니다. $\dim X \ge 1$이면 직선이 $1$차원이므로 (1)에 의해 $X$는 모든 직선과 만납니다. 따라서 $\dim X = 0$입니다.
:::

:::check[P³(k) 에서 두 곡면의 교집합이 한 점일 수 있는가?]
곡면이 $2$차원인 기약 닫힌집합이라면 그럴 수 없습니다. $2 + 2 - 3 = 1$이므로 (1)에 의해 교집합은 공집합이 아니고 모든 성분의 차원이 $1$ 이상입니다.
:::
