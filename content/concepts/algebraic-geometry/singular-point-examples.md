---
title: 특이점의 예
title_en: Examples of Singular Points
aliases: [마디점, 곡선의 첨점, 마디점이 있는 삼차곡선, 첨점이 있는 삼차곡선, 페르마 곡선의 특이점, node, cusp, nodal cubic, cuspidal cubic]
kind: proposition
field: algebraic-geometry
msc: ["14H50", "14H20"]
level: undergrad
summary: 마디점이 있는 삼차곡선, 첨점이 있는 삼차곡선, 특이점이 셋인 사차곡선, 페르마 곡선의 특이점을 아무 체에서 정하고, 표수에 따라 달라지는 것과 실수점만으로는 보이지 않는 특이점을 살핀다.
requires: [field, frobenius-map, characteristic-of-a-ring, polynomial-ring-in-several-variables, properties-of-polynomial-rings-in-several-variables, projective-plane-over-a-field, projective-transformation, homogenization, binary-forms, plane-algebraic-curve, line-and-plane-curve, formal-partial-derivatives, multiplicity-of-a-point-on-a-curve]
proof: full
sources:
  - ref: chen-napkin
    loc: "Affine and projective plane curves 장, Affine plane curves 절, tex/alg-geom/affine-projective.tex:50–62; Nodes of a plane curve 절, :420–421"
    checked: original
    note: "출처는 x² − y² = 0 의 원점을 두 직선이 엇갈려 곡선이 아닌 곳의 예로 들고, 같은 식을 마디(simple node)의 예로 적는다. (1)의 삼차곡선에서 원점의 가장 낮은 부분이 이 식의 상수배이다."
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "3.4절 Examples, Example 1 과 Figure 1, 2, p.7–9"
    checked: original
    note: "출처는 두 곡선 y²z = x³ 과 y²z = x²(x + z) 의 교점과 중복도를 구하고 그림을 그린다. 앞의 것이 (2), 뒤의 것이 (1)의 곡선이다. 출처는 두 곡선이 (0, 0, 1) 과 (0, 1, 0) 에서 만난다는 것과 그 교점의 중복도를 다루고, 이 항목은 곡선 하나의 점의 중복도와 접선을 다룬다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 곡선과 $\mathbf{Z}_{\mathbb{P}}(F)$는 [[plane-algebraic-curve|사영평면의 대수곡선]]의 것이고, 중복도 $\mathsf{m}_P(F)$, 특이점, 단순점, 접선은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 것이며, 직선 위의 중복도는 [[line-and-plane-curve|직선과 곡선의 교점]]의 것이다. $\operatorname{char} k$는 [[characteristic-of-a-ring|환의 표수]]의 것이다.

중복도가 $2$이고 접선이 서로 다른 둘인 점을 곡선의 **마디점**(node)이라 한다. 중복도가 $2$이고 접선이 하나뿐이며, 그 접선의 식이 곡선의 식을 나누지 않고 접선 위에서 그 점에서의 중복도가 $3$인 점을 **곡선의 첨점**(cusp)이라 한다.

1. (마디점이 있는 삼차곡선) $F = Y^2Z - X^3 - X^2Z$의 특이점은 $O = [0 : 0 : 1]$ 하나이고 $\mathsf{m}_O(F) = 2$이다. $\operatorname{char} k \ne 2$이면 $O$에서의 접선은 $y = x$와 $y = -x$의 둘이고 $O$는 마디점이다. $\operatorname{char} k = 2$이면 접선은 $y = x$ 하나이고 $O$는 곡선의 첨점이다.
2. (첨점이 있는 삼차곡선) $F = Y^2Z - X^3$의 특이점은 $O = [0 : 0 : 1]$ 하나이고 $\mathsf{m}_O(F) = 2$이다. $O$에서의 접선은 $y = 0$ 하나이고, 이 직선 위에서 $O$에서의 $F$의 중복도는 $3$이다. 따라서 $O$는 곡선의 첨점이다.
3. (특이점이 셋인 사차곡선) $F = X^2Y^2 + Y^2Z^2 + Z^2X^2$이라 하자. $\operatorname{char} k \ne 2$이면 $F$의 특이점은 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$의 셋이고 중복도는 모두 $2$이다. $\operatorname{char} k = 2$이면 $F = (XY + YZ + ZX)^2$이고 $F$ 위의 점은 모두 특이점이다.
4. (페르마 곡선) $d$가 자연수이고 $F = X^d + Y^d - Z^d$이라 하자. $\operatorname{char} k \nmid d$이면 $F$는 특이점이 없다. $\operatorname{char} k = p$가 소수이고 $p \mid d$이면 $F$ 위의 점은 모두 특이점이고, 특히 $d = p$이면 $F = (X + Y - Z)^p$이다.
5. (실수점 하나가 특이점인 곡선) $\mathbb{R}$ 위의 $F = X^2 + Y^2$ 위의 점은 $O = [0 : 0 : 1]$ 하나이고 $\mathsf{m}_O(F) = 2$이다. $O$에서의 접선은 없다. $\mathbb{C}$ 위에서 $O$에서의 접선은 $x = iy$와 $x = -iy$의 둘이다.
6. (겹친 인수가 있어도 실수점은 모두 단순점인 곡선) $\mathbb{R}$ 위의 $F = X(X^2 + Y^2 + Z^2)^2$은 겹친 인수를 갖지만 $\mathbb{R}$ 위에서 특이점이 없다. $\mathbb{C}$ 위에서는 $X^2 + Y^2 + Z^2$ 위의 점이 모두 $F$의 특이점이다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$ the polynomial ring in three indeterminates of the entry on polynomial rings in several variables. Curves and $\mathbf{Z}_{\mathbb{P}}(F)$ are those of the entry on algebraic curves in the projective plane; the multiplicity $\mathsf{m}_P(F)$, singular points, simple points and tangent lines are those of the entry on the multiplicity of a point on a curve; multiplicity along a line is that of the entry on the intersection of a line and a plane curve. $\operatorname{char} k$ is that of the entry on the characteristic of a ring.

A point of multiplicity $2$ with two distinct tangent lines is called a **node** of the curve. A point of multiplicity $2$ with only one tangent line, such that an equation of this tangent line does not divide the polynomial of the curve and the multiplicity at the point along the tangent line is $3$, is called a **cusp of the curve**.

1. (A cubic with a node) The only singular point of $F = Y^2Z - X^3 - X^2Z$ is $O = [0 : 0 : 1]$, and $\mathsf{m}_O(F) = 2$. If $\operatorname{char} k \ne 2$, the tangent lines at $O$ are the two lines $y = x$ and $y = -x$, and $O$ is a node. If $\operatorname{char} k = 2$, the only tangent line is $y = x$, and $O$ is a cusp of the curve.
2. (A cubic with a cusp) The only singular point of $F = Y^2Z - X^3$ is $O = [0 : 0 : 1]$, and $\mathsf{m}_O(F) = 2$. The only tangent line at $O$ is $y = 0$, and the multiplicity of $F$ at $O$ along this line is $3$. Hence $O$ is a cusp of the curve.
3. (A quartic with three singular points) Let $F = X^2Y^2 + Y^2Z^2 + Z^2X^2$. If $\operatorname{char} k \ne 2$, the singular points of $F$ are the three points $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$, all of multiplicity $2$. If $\operatorname{char} k = 2$, then $F = (XY + YZ + ZX)^2$ and every point on $F$ is a singular point.
4. (Fermat curves) Let $d$ be a natural number and $F = X^d + Y^d - Z^d$. If $\operatorname{char} k \nmid d$, then $F$ has no singular points. If $\operatorname{char} k = p$ is a prime and $p \mid d$, then every point on $F$ is a singular point, and in particular $F = (X + Y - Z)^p$ if $d = p$.
5. (A curve whose single real point is singular) The only point on $F = X^2 + Y^2$ over $\mathbb{R}$ is $O = [0 : 0 : 1]$, and $\mathsf{m}_O(F) = 2$. There is no tangent line at $O$. Over $\mathbb{C}$ the tangent lines at $O$ are the two lines $x = iy$ and $x = -iy$.
6. (A repeated factor with only simple real points) The curve $F = X(X^2 + Y^2 + Z^2)^2$ over $\mathbb{R}$ has a repeated factor but has no singular points over $\mathbb{R}$. Over $\mathbb{C}$ every point on $X^2 + Y^2 + Z^2$ is a singular point of $F$.
:::

## 직관

마디점은 곡선이 자기 자신을 가로지르는 자리입니다. $y^2 = x^3 + x^2$에서 $x$가 작으면 $x^3$을 버리고 $y^2 = x^2$으로 볼 수 있으므로 원점 가까이에서 두 직선 $y = x$, $y = -x$처럼 보입니다. 첨점은 뾰족한 자리입니다. $y^2 = x^3$은 원점에서 $x$축을 따라 들어왔다가 되돌아 나갑니다. 가장 낮은 부분 $y^2$은 한 직선이 두 번 겹친 것입니다.

두 곡선은 식이 $x^2$ 하나만 다르지만 모양이 다르고, 표수가 $2$이면 $y^2 - x^2 = (y - x)^2$이 되어 앞의 것도 첨점이 됩니다. 그림의 인상보다 가장 낮은 부분의 일차인수를 세는 편이 어느 체에서나 통하는 방법입니다.

(5)와 (6)은 실수에서 볼 때 조심할 점입니다. 실수점만 보면 특이점이 있는데 접선이 하나도 없을 수도 있고, 식이 겹쳐 있는데 특이점이 하나도 보이지 않을 수도 있습니다.

:::figure{name="singular-point-examples" alt="왼쪽은 고리가 있는 마디점 삼차곡선과 점선으로 그린 두 접선, 오른쪽은 뾰족한 첨점 삼차곡선과 점선으로 그린 접선 하나. 두 곡선 모두 원점 O를 지나는 기울기 0.5의 직선과 O 말고 한 점에서 더 만난다."}
(1)과 (2)의 곡선의 실수점과, $O$를 지나는 직선 $y = mx$입니다. $m$을 바꾸면 대개 $O$에서의 중복도가 $2$이고 다른 점이 하나 남습니다. 점선으로 그린 접선과 겹칠 때만, 곧 왼쪽에서는 $m = 1$과 $m = -1$, 오른쪽에서는 $m = 0$일 때 중복도가 $3$이 됩니다.
:::

## 증명

:::idea
편도함수가 모두 $0$이고 $F$의 값도 $0$인 점을 연립방정식으로 찾고, 찾은 점에서는 좌표 하나에 $1$을 넣은 식의 가장 낮은 부분을 읽는다.
:::

:::hint
(1)에서 $\partial_ZF = Y^2 - X^2$과 $F$를 함께 보면 $x$에 대해 무엇을 알 수 있습니까?
:::

:::proof
"중복도의 (k)"는 점에서 곡선의 중복도, 특이점과 접선의 (k)이다. 특이점은 $F$와 세 편도함수의 값이 모두 $0$인 점이다(중복도의 (6)의 (ii)).

**(1)** $\partial_ZF = Y^2 - X^2$이다. $[x : y : z]$가 특이점이면 $y^2 = x^2$이고 $0 = F = y^2z - x^3 - x^2z = -x^3$이므로 $x = 0$, $y = 0$이다. 곧 $O$뿐이다. $F(X, Y, 1) = Y^2 - X^2 - X^3$이므로 중복도의 (2)의 (iv)에 의해 $\mathsf{m}_O(F) = 2$이고, $O$는 특이점이다. $M = I_3$으로 본 가장 낮은 부분은 $Y^2 - X^2 = (Y - X)(Y + X)$이고 중복도의 (5)의 (i)에 의해 접선은 $y = x$와 $y = -x$이다. 둘이 같은 것은 정확히 $1 = -1$일 때, 곧 $\operatorname{char} k = 2$일 때이다. $\operatorname{char} k = 2$이면 직선 $y = x$에 $p = (0, 0, 1)$, $q = (1, 1, 0)$으로 매개식을 넣어 $V^2U - V^3 - V^2U = -V^3$을 얻고, $[1 : 0]$의 중복도는 $3$이다.

**(2)** $\partial_ZF = Y^2$이므로 특이점에서 $y = 0$이고, $F = 0$에서 $x^3 = 0$이므로 $x = 0$이다. $F(X, Y, 1) = Y^2 - X^3$의 가장 낮은 부분은 $Y^2$이고, $aX + bY \mid Y^2$인 것은 정확히 $a = 0$일 때이다([[binary-forms|부정원이 둘인 동차다항식의 영점]]의 (1)). 직선 $y = 0$에 $p = (0, 0, 1)$, $q = (1, 0, 0)$으로 매개식을 넣으면 $-V^3$이다.

**(3)** 편도함수는 $2 \cdot X(Y^2 + Z^2)$, $2 \cdot Y(X^2 + Z^2)$, $2 \cdot Z(X^2 + Y^2)$이다. $\operatorname{char} k \ne 2$이고 $[x : y : z]$가 특이점이라 하자. $x$, $y$, $z$가 모두 $0$이 아니면 $y^2 = -z^2$, $x^2 = -z^2$, $x^2 = -y^2$이므로 $-z^2 = x^2 = -y^2 = z^2$이고 $2 \cdot z^2 = 0$이 되어 어긋난다. 따라서 어느 좌표가 $0$이고, $F$는 세 문자를 바꾸어도 그대로이므로 $x = 0$이라 해도 된다. 그러면 $F = y^2z^2 = 0$이므로 $y = 0$이거나 $z = 0$이고, 점은 적은 셋 가운데 하나이다. $F(X, Y, 1) = X^2Y^2 + X^2 + Y^2$의 가장 낮은 부분은 $X^2 + Y^2$이므로 $[0 : 0 : 1]$의 중복도는 $2$이다. 다른 두 점은 세 문자를 바꾸는 행렬로 옮겨 얻는다(중복도의 (3)의 (i)). $\operatorname{char} k = 2$이면 제곱의 전개에서 $2$가 붙은 항이 $0$이므로 등식이 성립하고, 중복도의 (7)의 (i)을 쓴다.

**(4)** 편도함수는 $d \cdot X^{d-1}$, $d \cdot Y^{d-1}$, $-(d \cdot Z^{d-1})$이다. $\operatorname{char} k \nmid d$이면 $d = 1$일 때 값이 $1$, $1$, $-1$이고, $d \ge 2$일 때 모두 $0$이려면 $x = y = z = 0$이어야 하므로 특이점이 없다. $p \mid d$이면 편도함수가 모두 영다항식이므로 $F$ 위의 점은 모두 특이점이다. $k$에서 $S$로 가는 $\kappa$가 단사이므로 $S$의 표수도 $p$이고(환의 표수의 (5)의 (ii)), [[frobenius-map|프로베니우스 사상]]의 (1)에 의해 $p$제곱은 합을 지킨다. 따라서 $(X + Y - Z)^p = X^p + Y^p + (-Z)^p$이고, $p$가 홀수이면 $(-Z)^p = -Z^p$, $p = 2$이면 $(-Z)^2 = Z^2 = -Z^2$이다.

**(5)** $x^2 + y^2 = 0$인 실수는 $x = y = 0$뿐이다. $F(X, Y, 1) = X^2 + Y^2$이 가장 낮은 부분이고, $\mathbb{P}^1(\mathbb{R})$에 영점이 없으므로 중복도의 (5)의 (i)에 의해 접선이 없다. $\mathbb{C}$ 위에서는 $(X - iY)(X + iY)$이다.

**(6)** $H = X^2 + Y^2 + Z^2$이라 하면 $H^2 \mid F$이다. 실수점 $P$에서 $H(P) \ne 0$이므로 $\mathsf{m}_P(H) = 0$이고, 중복도의 (2)의 (ii)에 의해 $\mathsf{m}_P(F) = \mathsf{m}_P(X) \le 1$이다. $\mathbb{C}$ 위에서는 중복도의 (7)의 (i)이다.
:::

## 예시와 반례

:::example[무한원점에 있는 특이점]
$\mathbb{Q}$ 위에서 좌표평면의 곡선 $y = x^3$을 동차화하면 $F = YZ^2 - X^3$입니다. 좌표평면에서는 $\partial_Y(Y - X^3) = 1$이므로 모든 점이 단순점입니다. 무한원점은 $x^3 = 0$인 $[0 : 1 : 0]$ 하나이고, $Y$에 $1$을 넣은 식 $Z^2 - X^3$의 가장 낮은 부분이 $Z^2$이므로 중복도가 $2$입니다. (2)의 곡선에서 $Y$와 $Z$를 바꾼 것이라 이 점은 곡선의 첨점입니다.
:::

:::counterexample[중복도가 2 이고 접선이 하나이지만 첨점이 아닌 점]
$\mathbb{Q}$ 위의 $F = Y^2Z^2 - X^4$의 $[0 : 0 : 1]$에서 가장 낮은 부분은 $Y^2$이고 접선은 $y = 0$ 하나입니다. 이 직선 위의 중복도는 $4$이므로 첨점이 아닙니다. $F = (YZ - X^2)(YZ + X^2)$이고 두 곡선이 이 점에서 같은 접선을 갖습니다.
:::

## 확인 질문

:::check[$\mathbb{Q}$ 위의 $F = Y^2Z - X^3 + X^2Z$의 $[0 : 0 : 1]$은 마디점입니까?]
$\mathbb{Q}$ 위에서는 아닙니다. 가장 낮은 부분은 $X^2 + Y^2$이고 유리수 계수의 일차인수가 없으므로 접선이 하나도 없습니다. $\mathbb{C}$ 위에서는 접선이 $x = iy$와 $x = -iy$의 둘이므로 마디점입니다. 중복도 $2$는 어느 체에서나 같습니다.
:::

:::check[$\mathbb{Z}_3$ 위의 $X^3 + Y^3 - Z^3$ 위의 점은 몇 개이고 그 점의 중복도는 얼마입니까?]
(4)에 의해 $F = (X + Y - Z)^3$이므로 $F$ 위의 점은 직선 $x + y = z$의 점 $3 + 1 = 4$개입니다. 중복도는 곱에서 더해지므로 네 점에서 모두 $3$입니다.
:::
