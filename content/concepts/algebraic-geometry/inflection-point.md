---
title: 변곡점
title_en: Inflection Point
aliases: [대수곡선의 변곡점, 곡선의 변곡점, 변곡점에서의 접선, inflection point of a plane curve, flex, inflectional tangent]
kind: definition
field: algebraic-geometry
msc: ["14H50"]
level: undergrad
summary: 단순점에서의 접선이 그 점에서 곡선과 세 번 이상 겹쳐 만날 때 그 점을 변곡점이라 한다. 사영변환과 체를 옮기는 일에 변하지 않음을 보이고, 좌표로 하는 판정을 증명한다. 이차 이하의 곡선에는 변곡점이 없고, 삼차곡선의 변곡점은 접선이 곡선과 다른 점에서 만나지 않는 단순점이다.
requires: [field, characteristic-of-a-ring, ring-homomorphism, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, projective-plane-over-a-field, projective-transformation, homogenization, binary-forms, plane-algebraic-curve, line-and-plane-curve, formal-partial-derivatives, multiplicity-of-a-point-on-a-curve, complex-field, parametrization-of-a-conic]
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., 식 (10.2)와 그 뒤의 문단, p.41–42; p.44의 첫 문단; p.45의 둘째 문단"
    checked: original
    note: "출처는 삼차곡선 y²z = (x − α₁z)(x − α₂z)(x − α₃z) 의 식을 직선 z = 0 으로 제한하면 0 = x³ 이므로 (0 : 1 : 0) 이 'an inflection point' 라고 적고, 용어를 따로 정의하지 않는다. 정의의 조건은 접선 위의 중복도가 3 이라는 이 계산을 일반 차수로 옮긴 것이다. p.44 와 p.45 는 군의 항등원 O 를 변곡점으로 잡는 관습과, 그때 O 에서의 접선의 나머지 교점이 O 라는 것을 적는다. (4)의 (ii)가 이것이다."
  - ref: traves-converse-pascal
    loc: "p.16, Theorem 11 의 각주 4"
    checked: original
    note: "출처는 세 점이 같을 때 그 점에서의 접선이 곡선과 중복도 3 으로 만난다고 적는다. (4)의 (ii)의 (ㄴ)이 이 조건이다. 출처의 곡선은 특이점이 없는 삼차곡선이다."
  - ref: li-mordell-weil
    loc: "1절 Basic Properties of Elliptic Curves, Proposition 1.1 (e) 의 증명, p.4"
    checked: original
    note: "출처는 바이어슈트라스 꼴의 곡선 E 가 직선 Z = 0 과 O = [0, 1, 0] 에서 중복도 3 으로 만난다는 사실을 증명 없이 쓴다. (4)의 (ii)의 (ㄴ)이 이 조건이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며, $d \ge 1$이고 $F \in S$가 $0$이 아닌 $d$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이라 하자. 곡선, $\mathbf{Z}_{\mathbb{P}}(F)$, 기약, 직선의 식은 [[plane-algebraic-curve|사영평면의 대수곡선]]의 것이고, "직선 위의 중복도"는 [[line-and-plane-curve|직선과 곡선의 교점]]의 (4)의 것이며, 중복도 $\mathsf{m}_P(F)$, 단순점, 특이점, 접선은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 것이다. $MP$와 $M\ell$은 [[projective-transformation|사영변환]], $F \circ M$은 [[homogenization|동차화]]의 것이다.

$P$가 $F$의 단순점이면 $P$에서 $F$의 접선은 정확히 하나이다. 이 접선을 $\ell$, 그 식을 $T$라 하자. $T \nmid F$이고 $\ell$ 위에서 $P$에서의 $F$의 중복도가 $3$ 이상일 때, $P$를 $F$의 **변곡점**(inflection point, flex)이라 한다. $F$의 특이점은 변곡점이라 하지 않고, $T \mid F$인 단순점도 변곡점이라 하지 않는다. 점은 [[projective-plane-over-a-field|체 위의 사영평면]] $\mathbb{P}^2(k)$의 점이고, 체를 밝혀야 하면 "$k$ 위의 변곡점"이라 한다.

다음이 성립한다. $P \in \mathbb{P}^2(k)$이다.

1. (접선을 미리 알지 않아도 된다) $P$가 $F$의 변곡점인 것은 정확히, $P$가 $F$의 단순점이고 $P$를 지나는 어떤 직선 $\ell$에 대하여 $\ell$의 식이 $F$를 나누지 않고 $\ell$ 위에서 $P$에서의 $F$의 중복도가 $3$ 이상일 때이다. 이때 $\ell$은 $P$에서 $F$의 접선이다.
2. (옮기기)
   - (i) $c \in k$, $c \ne 0$이면 $cF$의 변곡점과 $F$의 변곡점은 같다.
   - (ii) $M \in GL_3(k)$라 하자. $P$가 $F \circ M$의 변곡점인 것은 정확히 $MP$가 $F$의 변곡점일 때이다.
   - (iii) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. $P$가 $F$의 변곡점인 것은 정확히 $\iota(P)$가 $F^\iota$의 변곡점일 때이다.
3. (좌표로 하는 판정) $d \ge 2$이고 $M \in GL_3(k)$가 $M[0 : 0 : 1] = P$를 만족하며, $F \circ M = \sum_{i=0}^{d} G_iZ^{d-i}$이고 $G_i \in k[X, Y]$가 $i$차 동차다항식이라 하자.
   - (i) $P$가 $F$의 변곡점인 것은 정확히 $G_0 = 0$, $G_1 \ne 0$, $G_1 \mid G_2$이고 $G_1 \nmid F \circ M$일 때이다.
   - (ii) $P$가 $F$의 단순점이고 $M$이 직선 $y = 0$을 $P$에서의 접선으로 옮긴다고 하자. 그러면 $\beta \ne 0$인 $\beta \in k$와 $a, b, c \in k$에 대하여 $G_1 = \beta Y$, $G_2 = aX^2 + bXY + cY^2$이고, 접선의 식 $T$가 $F$를 나누는 것은 정확히 $Y \mid F \circ M$일 때이다. $T \nmid F$이면, $P$가 $F$의 변곡점인 것은 정확히 $a = 0$일 때이다. $T \mid F$이면 $a = 0$이다.
4. (차수가 작을 때)
   - (i) $d \le 2$이면 $F$는 변곡점을 갖지 않는다.
   - (ii) $d = 3$이고 $P$가 $F$의 단순점이며 $P$에서의 접선 $\ell$의 식이 $F$를 나누지 않는다고 하자. 다음 셋은 동치이다. (ㄱ) $P$는 $F$의 변곡점이다. (ㄴ) $\ell$ 위에서 $P$에서의 $F$의 중복도가 $3$이다. (ㄷ) $\ell$ 위에 있는 $F$의 점은 $P$뿐이다.
   - (iii) $F$가 기약이고 $d \ge 2$이면 직선의 식은 $F$를 나누지 않는다. 따라서 $F$의 단순점 $P$가 변곡점인 것은 정확히 접선 위에서 $P$에서의 중복도가 $3$ 이상일 때이다.
5. (곱) $F = GG'$이고 $G$, $G'$이 상수가 아니라 하자. $P$가 $G$와 $G'$ 위에 모두 있으면 $P$는 $F$의 변곡점이 아니다. $P$가 $G$ 위에 있고 $G'$ 위에 없으면, $P$가 $F$의 변곡점인 것은 정확히 $G$의 변곡점일 때이다.
:::

:::english
Let $k$ be a field, $S = k[X, Y, Z]$ the polynomial ring in three indeterminates, $d \ge 1$, and $F \in S$ a nonzero homogeneous polynomial of degree $d$. Curves, $\mathbf{Z}_{\mathbb{P}}(F)$, irreducibility and equations of lines are those of the entry on algebraic curves in the projective plane; "multiplicity along a line" is that of (4) of the entry on the intersection of a line and a plane curve; the multiplicity $\mathsf{m}_P(F)$, simple points, singular points and tangent lines are those of the entry on the multiplicity of a point on a curve. $MP$ and $M\ell$ are those of the entry on projective transformations, and $F \circ M$ is that of the entry on homogenization.

If $P$ is a simple point of $F$, there is exactly one tangent line of $F$ at $P$. Let $\ell$ be this tangent line and $T$ its equation. If $T \nmid F$ and the multiplicity of $F$ at $P$ along $\ell$ is at least $3$, we call $P$ an **inflection point** (or **flex**) of $F$. A singular point of $F$ is not called an inflection point, and neither is a simple point with $T \mid F$. Points are points of $\mathbb{P}^2(k)$; if the field must be made explicit, we say "inflection point over $k$".

The following hold, where $P \in \mathbb{P}^2(k)$.

1. (The tangent need not be known beforehand) $P$ is an inflection point of $F$ if and only if $P$ is a simple point of $F$ and there is a line $\ell$ through $P$ whose equation does not divide $F$ and along which the multiplicity of $F$ at $P$ is at least $3$. In this case $\ell$ is the tangent line of $F$ at $P$.
2. (Transport)
   - (i) If $c \in k$ and $c \ne 0$, then $cF$ and $F$ have the same inflection points.
   - (ii) Let $M \in GL_3(k)$. Then $P$ is an inflection point of $F \circ M$ if and only if $MP$ is an inflection point of $F$.
   - (iii) Let $K$ be a field and $\iota : k \to K$ a ring homomorphism with $\iota(1) = 1$. Then $P$ is an inflection point of $F$ if and only if $\iota(P)$ is an inflection point of $F^\iota$.
3. (Test in coordinates) Let $d \ge 2$, let $M \in GL_3(k)$ satisfy $M[0 : 0 : 1] = P$, and let $F \circ M = \sum_{i=0}^{d} G_iZ^{d-i}$ with $G_i \in k[X, Y]$ homogeneous of degree $i$.
   - (i) $P$ is an inflection point of $F$ if and only if $G_0 = 0$, $G_1 \ne 0$, $G_1 \mid G_2$ and $G_1 \nmid F \circ M$.
   - (ii) Suppose that $P$ is a simple point of $F$ and that $M$ carries the line $y = 0$ to the tangent line at $P$. Then $G_1 = \beta Y$ and $G_2 = aX^2 + bXY + cY^2$ with $\beta \in k$, $\beta \ne 0$ and $a, b, c \in k$, and the equation $T$ of the tangent line divides $F$ if and only if $Y \mid F \circ M$. If $T \nmid F$, then $P$ is an inflection point of $F$ if and only if $a = 0$. If $T \mid F$, then $a = 0$.
4. (Small degrees)
   - (i) If $d \le 2$, then $F$ has no inflection point.
   - (ii) Let $d = 3$, let $P$ be a simple point of $F$, and suppose that the equation of the tangent line $\ell$ at $P$ does not divide $F$. The following three are equivalent. (a) $P$ is an inflection point of $F$. (b) The multiplicity of $F$ at $P$ along $\ell$ is $3$. (c) $P$ is the only point of $F$ on $\ell$.
   - (iii) If $F$ is irreducible and $d \ge 2$, then no equation of a line divides $F$. Hence a simple point $P$ of $F$ is an inflection point if and only if the multiplicity at $P$ along the tangent line is at least $3$.
5. (Products) Let $F = GG'$ with $G$ and $G'$ nonconstant. If $P$ lies on both $G$ and $G'$, then $P$ is not an inflection point of $F$. If $P$ lies on $G$ but not on $G'$, then $P$ is an inflection point of $F$ if and only if it is an inflection point of $G$.
:::

## 직관

단순점에서의 접선은, 곡선의 인수가 아니면 그 점에서 곡선과 두 번 이상 겹쳐 만납니다. 실수 위의 포물선 $y = x^2$과 원점에서의 접선 $y = 0$은 꼭 두 번입니다. $y = x^3$의 원점에서는 접선 $y = 0$이 세 번 겹쳐 만납니다. 이렇게 접선이 세 번 이상 겹쳐 만나는 단순점이 변곡점입니다.

미적분에서 변곡점은 그래프가 휘는 쪽이 바뀌는 점을 뜻하기도 합니다. 여기서는 휘는 쪽을 보지 않고 겹치는 횟수만 봅니다. 그래서 유한체에서도 말할 수 있고, $y = x^4$의 원점처럼 휘는 쪽이 바뀌지 않는 점도 변곡점이 됩니다.

곡선이 접선 자신을 품고 있으면 접선 위의 중복도는 정해지지 않습니다. 이런 점은 변곡점에서 뺍니다. (3)의 (ii)에서 이 경우를 따로 적은 것은, 계수 $a$가 $0$이라는 조건만으로는 두 경우가 가려지지 않기 때문입니다.

삼차곡선에서는 직선과 만나는 횟수가 중복도를 세어 많아야 세 번이므로, 접선이 한 점에서 세 번을 다 쓰면 다른 곳에서는 만날 수 없습니다. 거꾸로 두 번만 쓰면 남은 한 번이 반드시 다른 점에 있습니다. (4)의 (ii)가 이 말입니다.

## 증명

:::idea
접선은 점의 중복도 $1$보다 더 겹쳐 만나는 직선이므로, 세 번 이상 만나는 직선은 저절로 접선이다. 좌표로 하는 판정은 $P$를 $[0 : 0 : 1]$로 옮기고, 접선 위의 중복도를 $G_i$의 값 가운데 처음으로 $0$이 아닌 것의 번호로 읽는다.
:::

:::hint
$P$를 지나는 직선 위의 중복도는 $G_i(s, t) \ne 0$인 가장 작은 $i$입니다. 접선에서는 $G_1(s, t)$가 얼마입니까?
:::

:::proof
"중복도 항목"은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]을, "직선 항목"은 [[line-and-plane-curve|직선과 곡선의 교점]]을 뜻한다. 단순점에서 접선이 정확히 하나라는 것은 중복도 항목의 (6)의 (i)이다.

**(1)** $P$가 변곡점이면 $\ell$을 접선으로 잡는다. 거꾸로 $P$가 단순점이고 $\ell$이 진술의 직선이면, $\ell$의 식이 $F$를 나누지 않고 $\ell$ 위에서 $P$에서의 중복도가 $3$ 이상이어서 $\mathsf{m}_P(F) = 1$보다 크므로 $\ell$은 정의에 의해 $P$에서의 접선이다. 따라서 $P$는 변곡점이다.

**(2)** (i) 직선의 식이 나누는지는 $F$를 $cF$로 바꾸어도 같고, 중복도 $\mathsf{m}_P$와 직선 위의 중복도도 같다(중복도 항목의 (2)의 (ii), 직선 항목의 (7)의 (i)). (ii) $\mathsf{m}_P(F \circ M) = \mathsf{m}_{MP}(F)$이고, $\ell$이 $P$에서 $F \circ M$의 접선인 것은 정확히 $M\ell$이 $MP$에서 $F$의 접선일 때이다(중복도 항목의 (3)의 (i)). $L$이 $\ell$의 식이면 $M\ell$의 식은 $L \circ M^{-1}$이고, $L \mid F \circ M$인 것은 정확히 $L \circ M^{-1} \mid F$일 때이다(사영평면의 대수곡선의 (6), 동차화의 (7)의 (iv)). $L \nmid F \circ M$일 때 $\ell$ 위에서 $P$에서의 $F \circ M$의 중복도는 $M\ell$ 위에서 $MP$에서의 $(F \circ M) \circ M^{-1} = F$의 중복도와 같다(직선 항목의 (7)의 (ii)).

(iii) $\mathsf{m}_{\iota(P)}(F^\iota) = \mathsf{m}_P(F)$이므로(중복도 항목의 (3)의 (ii)) 한쪽에서 단순점이면 다른 쪽에서도 단순점이다. 그렇다고 하고 $P = [p]$라 하자. 접선의 식은 $p$에서의 편도함수의 값을 계수로 하는 일차식 $T$이고(중복도 항목의 (6)의 (i)), 계수를 옮기는 것과 편도함수를 취하는 것은 순서를 바꾸어도 되므로([[formal-partial-derivatives|형식적 편도함수]]의 (7)의 (i)) $\iota(P)$에서 $F^\iota$의 접선의 식은 $T^\iota$이다. $P$와 접선 위의 다른 점을 $P$, $Q$로 하여 직선 항목의 (7)의 (iii)을 쓰면, $T \nmid F$일 때 $T^\iota \nmid F^\iota$이고 접선 위의 중복도가 같다. $T \mid F$이면 $T^\iota \mid F^\iota$이다. 그러므로 변곡점의 조건은 두 쪽에서 같다.

**(3)** $\mathsf{m}_P(F) = 1$인 것은 정확히 $G_0 = 0$이고 $G_1 \ne 0$일 때이다. 이제 $P$가 단순점이라 하자. $G_1 \ne 0$은 부정원이 둘인 $1$차 동차다항식이므로 영점이 $\mathbb{P}^1(k)$에 꼭 하나 있다. 이것을 $[s : t]$라 하면, 중복도 항목의 (5)의 (i)에 의해 접선은 그 항목의 (4)의 직선 $\ell_{s,t}$이다. 이것은 $P$와 $M[s : t : 0]$을 지난다. $G_1$은 $[s : t]$의 일차식 $tX - sY$의 $0$이 아닌 상수배이다([[binary-forms|부정원이 둘인 동차다항식의 영점]]의 (1)). 그러므로 직선 $\ell_{s,t}$는 $\mathbf{Z}_{\mathbb{P}}(G_1)$을 $M$으로 옮긴 직선이고, 그 식 $T$에 대하여 $T \mid F$인 것은 정확히 $G_1 \mid F \circ M$일 때이다.

$T \nmid F$이면 $\ell_{s,t}$ 위에서 $P$에서의 $F$의 중복도는 $G_i(s, t) \ne 0$인 가장 작은 $i$이다(중복도 항목의 (4)의 (i)). $G_0 = 0$이고 $G_1(s, t) = 0$이므로, 이 수가 $3$ 이상인 것은 정확히 $G_2(s, t) = 0$일 때이다. $G_2 = 0$이면 $G_1 \mid G_2$이고 $G_2(s, t) = 0$이다. $G_2 \ne 0$이면 부정원이 둘인 동차다항식의 영점의 (1)에 의해 $G_2(s, t) = 0$인 것은 정확히 $G_1 \mid G_2$일 때이다. 이로써 (i)이 증명되었다.

(ii) 접선은 $\mathbf{Z}_{\mathbb{P}}(G_1)$을 $M$으로 옮긴 직선이고 가정에 의해 $y = 0$을 $M$으로 옮긴 직선이므로, $G_1$은 $Y$의 $0$이 아닌 상수배이다. $\beta Y \mid aX^2 + bXY + cY^2$인 것은 정확히 $a = 0$일 때이므로 (i)에서 셋째 문장이 나온다. $T \mid F$이면 $Y \mid F \circ M$이고, $F \circ M$에서 $X^2Z^{d-2}$의 계수 $a$는 $0$이다.

**(4)** (i) $T \nmid F$이면 직선 위의 중복도는 $d$ 이하이므로(직선 항목의 (4)의 (ii)) $d \le 2$이면 $3$ 이상일 수 없다.

(ii) 중복도는 $3$ 이하이므로 (ㄱ)과 (ㄴ)은 같은 말이다. $\ell$ 위의 서로 다른 점에서의 중복도의 합은 $3$ 이하이고 $F$ 위의 점에서는 중복도가 $1$ 이상이므로(직선 항목의 (4)의 (i), (ii)) (ㄴ)이면 (ㄷ)이다. (ㄷ)을 가정하자. $\ell$은 접선이므로 $P$에서의 중복도는 $2$ 이상이고, $2 = d - 1$이므로 직선 항목의 (5)에 의해 중복도의 합이 $3$인 $\ell$ 위의 서로 다른 점의 열이 있다. 중복도가 $1$ 이상인 점은 $P$뿐이므로 $P$에서의 중복도가 $3$이다.

(iii) 직선의 식 $L$이 기약인 $F$를 나누면 $F = LH$이고, $L$은 상수가 아니므로 $H$가 상수이다. 그러면 $d = 1$이 되어 모순이다.

**(5)** $P$가 $G$와 $G'$ 위에 모두 있으면 $P$는 $F$의 특이점이다(중복도 항목의 (7)의 (ii)). $P$가 $G$ 위에 있고 $G'$ 위에 없다고 하자. $\mathsf{m}_P(G') = 0$이므로 $\mathsf{m}_P(F) = \mathsf{m}_P(G)$이고(같은 항목의 (2)), $P$에서 $F$의 접선과 $G$의 접선이 같다(같은 항목의 (5)의 (iii)). $P$가 단순점일 때 그 접선 $\ell$의 식을 $T$라 하자. $T$는 $P$에서 $0$이고 $G'$은 $P$에서 $0$이 아니므로 $T \nmid G'$이다. $T \mid G$이면 $T \mid F$이다. $T \nmid G$이면 직선 항목의 (7)의 (i)에 의해 $T \nmid F$이고, $\ell$ 위에서 $P$에서의 $F$의 중복도는 $G$의 중복도와 $G'$의 중복도의 합이다. $G'$의 중복도는 같은 항목의 (4)의 (i)에 의해 $0$이다. 그러므로 변곡점의 조건은 $F$와 $G$에서 같다.
:::

## 예시와 반례

:::example[삼차곡선 $YZ^2 - X^3$의 두 점]
$F = YZ^2 - X^3$은 좌표평면에서 $y = x^3$입니다. $P = [0 : 0 : 1]$에서 $M = I_3$으로 두면 $G_1 = Y$, $G_2 = 0$, $G_3 = -X^3$이고 $Y \nmid F$이므로 (3)에 의해 $P$는 변곡점입니다. 체의 표수와 무관합니다.

무한원점 $[0 : 1 : 0]$도 $F$ 위에 있습니다. 세 편도함수 $-3X^2$, $Z^2$, $2YZ$의 값이 모두 $0$이므로 이 점은 특이점이고, 변곡점이 아닙니다.
:::

:::example[$X^3 + Y^3 + Z^3$의 변곡점 $[1 : -1 : 0]$]
$k$의 [[characteristic-of-a-ring|표수]]가 $3$이 아니라 합시다. $p = (1, -1, 0)$에서 편도함수의 값은 $(3, 3, 0)$이므로 단순점이고 접선은 $x + y = 0$입니다. 이 직선 위의 점은 $[s : -s : t]$ 꼴이고 식에 넣으면 $t^3$이 남습니다. 접선 위의 점은 $P$뿐이고 식이 접선의 식으로 나누어떨어지지 않으므로 (4)의 (ii)에 의해 변곡점입니다. 세 좌표를 서로 바꾸어도 식이 그대로이므로 $[0 : 1 : -1]$과 $[1 : 0 : -1]$도 변곡점입니다.
:::

:::counterexample[실수 그래프의 휘는 쪽이 바뀌지 않는 변곡점]
$k = \mathbb{R}$, $F = YZ^3 - X^4$이고 $P = [0 : 0 : 1]$이라 합시다. $G_1 = Y$, $G_2 = 0$이고 $Y \nmid F$이므로 $P$는 변곡점입니다. 접선 $y = 0$ 위에서의 중복도는 $4$입니다. 그러나 $y = x^4$의 그래프는 원점의 양쪽에서 모두 접선의 위쪽에 있습니다. 이 항목의 변곡점은 휘는 쪽이 바뀐다는 뜻이 아닙니다.
:::

:::counterexample[접선이 곡선의 인수인 단순점]
$F = Y(X^2 + YZ)$이고 $P = [1 : 0 : 0]$이라 합시다. $P$는 $Y$ 위에 있고 $X^2 + YZ$ 위에 없으므로 $\mathsf{m}_P(F) = 1$이고 접선은 $y = 0$입니다. $Y \mid F$이므로 접선은 곡선 위에 통째로 있습니다. 이 접선 위의 중복도는 정해지지 않고 $P$는 변곡점이 아닙니다. (5)에 의해서도 $P$가 변곡점인지는 $1$차 곡선 $Y$에서 따지면 되고, (4)의 (i)에 의해 그런 점은 없습니다.
:::

:::counterexample[표수가 $3$일 때 $YZ^2 - X^3$의 단순점은 모두 변곡점이다]
$\operatorname{char} k = 3$이고 $a \in k$라 합시다. $P = [a : a^3 : 1]$에서 편도함수의 값은 $(0, 1, 2a^3)$이므로 접선은 $y = a^3z$입니다($-a^3 = 2a^3$). 접선의 점 $[x : a^3z : z]$를 식에 넣으면 $a^3z^3 - x^3 = (az - x)^3$이므로 접선 위에 있는 $F$의 점은 $P$뿐이고, $P$는 변곡점입니다. $k$가 무한체이면 변곡점이 무한히 많습니다. 실수 위의 $y = x^3$에서는 $a \ne 0$이면 접선 $y = 3a^2x - 2a^3$이 $x = -2a$인 점에서도 곡선과 만나므로 원점만 변곡점입니다.
:::

## 확인 질문

:::check[기약 이차곡선의 단순점에서 접선 위의 중복도는 얼마입니까?]
정확히 $2$입니다. $F$가 기약이고 $d = 2$이므로 접선의 식은 $F$를 나누지 않고, 접선 위의 중복도는 $\mathsf{m}_P(F) = 1$보다 크고 차수 $2$ 이하입니다. 그래서 [[parametrization-of-a-conic|이차곡선]]의 접선은 다른 점에서 곡선과 만나지 않지만 접점은 변곡점이 아닙니다. (4)의 (ii)의 (ㄷ)은 $d = 3$일 때의 판정입니다.
:::

:::check[직선 셋의 식의 곱은 변곡점을 가집니까?]
가지지 않습니다. $F = L_1L_2L_3$ 위의 점 $P$가 두 인수 위에 있으면 (5)의 첫 문장에 의해 변곡점이 아닙니다. 한 인수 $L_1$ 위에만 있으면 (5)의 둘째 문장에 의해 $P$가 $L_1$의 변곡점인지를 보면 되는데, (4)의 (i)에 의해 $1$차 곡선에는 변곡점이 없습니다.
:::

:::check[체를 넓히면 변곡점이 늘어날 수 있습니까?]
늘어날 수 있습니다. (2)의 (iii)은 이미 있는 점에 대한 말입니다. $F = X^3 + Y^3 + Z^3$을 $\mathbb{Q}$에서 [[complex-field|복소수체]]로 옮기면, $\omega^2 + \omega + 1 = 0$인 $\omega \in \mathbb{C}$에 대하여 $[1 : -\omega : 0]$도 $F$ 위의 점입니다. 접선은 $x + \omega^2y = 0$이고, 그 위의 점 $[-\omega^2s : s : t]$에서 식의 값은 $-\omega^6s^3 + s^3 + t^3 = t^3$이므로 이 점도 변곡점입니다.
:::
