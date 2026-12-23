---
title: 변곡점이 있는 삼차곡선의 꼴
title_en: Weierstrass Form of a Plane Cubic with an Inflection Point
aliases: [바이어슈트라스 꼴, 바이어슈트라스 방정식, 삼차곡선의 표준꼴, Weierstrass form, Weierstrass equation, short Weierstrass form of a cubic curve]
kind: theorem
field: algebraic-geometry
msc: ["14H52", "14H50"]
level: undergrad
summary: 표수가 2도 3도 아닌 체 위의 삼차곡선이 변곡점을 가지면 사영변환과 상수배로 Y²Z = X³ + aXZ² + bZ³ 꼴이 됨을 증명한다. 이 꼴의 곡선은 늘 기약이고, 특이점이 없는 것은 정확히 4a³ + 27b² 이 0 이 아닐 때이며, 이때 체를 넓혀도 특이점이 생기지 않는다.
requires: [field, characteristic-of-a-ring, ring-homomorphism, polynomial-ring-in-several-variables, divisibility-in-integral-domains, total-degree-and-homogeneous-polynomials, projective-plane-over-a-field, projective-transformation, homogenization, plane-algebraic-curve, line-and-plane-curve, formal-partial-derivatives, multiplicity-of-a-point-on-a-curve, multiple-roots-and-derivative, singular-point-examples, elliptic-curve, cubic-multiple-root-criterion, change-of-coordinates-on-elliptic-curve, inflection-point]
proof: full
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., 식 (10.2)와 각주 10.1, p.41; p.42의 첫 문단과 둘째 문단"
    checked: original
    note: "출처는 복소수 위의 곡선 y²z = (x − α₁z)(x − α₂z)(x − α₃z)(αᵢ 는 서로 다르다)를 고르고, 각주에서 특이점이 없는 모든 삼차곡선이 좌표를 바꾸면 이 꼴이 된다고 증명 없이 적는다. p.42 는 (0 : 1 : 0) 이 변곡점이고 곡선에 특이점이 없다는 것을 계산으로 보인다. (1)과 (3)의 계산이 이것과 같은 방법이고, 근이 서로 다르다는 조건 대신 4a³ + 27b² ≠ 0 을 쓴다. 이 항목은 변곡점이 있다고 가정하고 아무 체에서 꼴을 바꾸는 과정을 증명한다."
  - ref: chen-napkin
    loc: "Affine and projective plane curves 장, Projective plane curves 절의 Example 'An elliptic curve, again', tex/alg-geom/affine-projective.tex:372–388"
    checked: original
    note: "출처는 x³ − x − y² 을 동차화해 x³ − xz² − y²z 를 얻는다. (a, b) = (−1, 0) 일 때의 C_{a,b} 와 부호만 다르다."
  - ref: stein-elementary-number-theory
    loc: "6.1절 The Definition, Definition 6.1.1 (p.124), Remark 6.1.3 (p.125)"
    checked: original
    note: "출처는 타원곡선을 y² = x³ + ax + b 로 정의하고, 표수 2, 3 에서는 xy, y, x² 의 항을 더 넣은 방정식을 써야 한다고 적는다. 반례 '표수가 $2$일 때 $Y^2Z + YZ^2 + X^3$'과 '표수가 $3$일 때 $Y^2Z - X^3 - X^2Z - Z^3$'이 그런 항이 필요한 곡선이다."
  - ref: li-mordell-weil
    loc: "1절 Basic Properties of Elliptic Curves, Definition 1.2 와 그 뒤의 식, p.1–2"
    checked: original
    note: "출처는 타원곡선을 일반 바이어슈트라스 꼴의 특이점이 없는 사영 삼차곡선으로 정의하고, Z = 0 이면 점이 O 뿐이라고 적는다. 이어서 제곱을 완성하고 표수가 2 도 3 도 아닐 때 y² = x³ + Ax + B 로 옮기며, 특이점이 없는 것은 정확히 −16(4A³ + 27B²) 이 0 이 아닐 때라고 증명 없이 적는다. 각각 (4)의 끝부분, (1), (3)의 (i)에 해당한다. 일반 삼차곡선에서 바이어슈트라스 꼴을 얻는 데에는 리만–로흐 정리를 든다."
  - ref: stein-algebraic-number-theory
    loc: "10.1절 Groups Attached to Elliptic Curves, Definition 10.1.1 과 식 (10.1.1)의 앞뒤 문단, p.111"
    checked: original
    note: "출처는 유리점이 있는 종수 1 인 곡선이 일반 바이어슈트라스 꼴의 사영 삼차방정식으로 주어진다고 증명 없이 적는다. 이 항목은 변곡점이 있는 평면 삼차곡선에서 출발한다."
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "3.4절 Examples, Example 1, p.7–9"
    checked: original
    note: "출처의 둘째 곡선 y²z − x²(x + z) 가 예시 '마디점이 있는 곡선의 $a$와 $b$'의 곡선이다. 출처는 이 곡선과 y²z − x³ 의 교점의 중복도를 구한다."
  - ref: dalawat-congruent-numbers
    loc: "6절 Elliptic curves: results and conjectures, 식 (5), p.13"
    checked: original
    note: "출처는 타원곡선을 사영평면에서 y² + a₁xy + a₃y = x³ + a₂x² + a₄x + a₆ 꼴의 특이점이 없는 곡선으로 정의하고, 이 조건이 판별식이 0 이 아니라는 것이라고 적는다. (3)의 (i)은 a₁ = a₃ = a₂ = 0 일 때의 판정이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[characteristic-of-a-ring|표수]]가 $2$도 $3$도 아닌 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 곡선, 차수, 기약은 [[plane-algebraic-curve|사영평면의 대수곡선]], 단순점, 특이점, "특이점이 없다", 접선은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]], 변곡점은 [[inflection-point|변곡점]]의 것이다. $MP$와 $M\ell$은 [[projective-transformation|사영변환]], $F \circ M$은 [[homogenization|동차화]]의 것이고, 원소 앞의 정수와 분수 $\frac{u}{v}$는 [[elliptic-curve|타원곡선의 방정식]]의 표기이다. 삼차곡선은 $3$차 곡선이고, 기약이라고 가정하지 않는다. $a, b \in k$에 대하여
$$
\begin{aligned}
C_{a,b} &= Y^2Z - X^3 \\
&\quad - aXZ^2 - bZ^3 \in S
\end{aligned}
$$
로 쓴다. 다음이 성립한다.

1. ($C_{a,b}$의 무한원점) $C_{a,b}$ 위의 [[projective-plane-over-a-field|무한원점]]은 $[0 : 1 : 0]$ 하나이다. 이 점은 단순점이고 그 접선은 $z = 0$이며, 이 점은 $C_{a,b}$의 변곡점이다. $C_{a,b}$ 위의 다른 점은 $y^2 = x^3 + ax + b$인 $x, y \in k$의 $[x : y : 1]$이 전부이다.
2. (기약) $C_{a,b}$는 기약이다.
3. ($C_{a,b}$의 특이점) $C_{a,b}$의 특이점은 $X^3 + aX + b \in k[X]$의 $k$ 안의 [[multiple-roots-and-derivative|중근]] $c$로 만든 $[c : 0 : 1]$이 전부이다. 따라서 다음이 성립한다.
   - (i) $C_{a,b}$에 특이점이 없는 것은 정확히 $4a^3 + 27b^2 \ne 0$일 때, 곧 $(a, b)$가 $k$ 위의 타원곡선일 때이다.
   - (ii) $4a^3 + 27b^2 = 0$이면 특이점은 정확히 하나이다. $a = 0$이면 $b = 0$이고 특이점은 $[0 : 0 : 1]$이며, $a \ne 0$이면 $\bigl[-\frac{3b}{2a} : 0 : 1\bigr]$이다.
4. (꼴 바꾸기) $C \in S$가 삼차곡선이고 $O$가 $C$의 변곡점이라 하자. 그러면 $M[0 : 1 : 0] = O$이고
   $$
   C \circ M = e\,C_{a,b}
   $$
   인 $M \in GL_3(k)$와 $a, b, e \in k$, $e \ne 0$이 있다. 이런 $M$은 모두 직선 $z = 0$을 $O$에서 $C$의 접선으로 옮긴다. 거꾸로 삼차곡선 $C$에 대하여 $C \circ M = e\,C_{a,b}$이고 $e \ne 0$인 $M \in GL_3(k)$, $a, b, e \in k$가 있으면 $M[0 : 1 : 0]$은 $C$의 변곡점이다.
5. (변곡점이 있는 삼차곡선) $C$가 삼차곡선이고 $C$의 변곡점이 있다고 하자. 그러면 $C$는 기약이고 특이점은 많아야 하나이다. $a, b$가 (4)의 것일 때 $C$에 특이점이 없는 것은 정확히 $4a^3 + 27b^2 \ne 0$일 때이다.
6. (체를 넓혀도 같다) $C$가 (5)의 곡선이고, $K$가 체이며 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. 그러면 $C^\iota$도 기약이고, $C$가 $k$ 위에서 특이점이 없는 것은 정확히 $C^\iota$가 $K$ 위에서 특이점이 없을 때이다.
7. ($a$, $b$는 하나로 정해지지 않는다) $u \in k$, $u \ne 0$이고 $N$이 대각성분이 차례로 $u^2$, $u^3$, $1$인 대각행렬이면
   $$
   C_{u^4a,\,u^6b} \circ N = u^6\,C_{a,b}
   $$
   이다.
:::

:::english
Let $k$ be a field of characteristic neither $2$ nor $3$, and let $S = k[X, Y, Z]$ be the polynomial ring in three indeterminates. Curves, degree and irreducibility are those of the entry on algebraic curves in the projective plane; simple points, singular points, "has no singular point" and tangent lines are those of the entry on the multiplicity of a point on a curve; inflection points are those of the entry on inflection points. $MP$ and $M\ell$ are those of the entry on projective transformations, $F \circ M$ is that of the entry on homogenization, and integers in front of elements and fractions $\frac{u}{v}$ are as in the entry on elliptic curves. A cubic curve is a curve of degree $3$; it is not assumed to be irreducible. For $a, b \in k$ we write
$$
\begin{aligned}
C_{a,b} &= Y^2Z - X^3 \\
&\quad - aXZ^2 - bZ^3 \in S.
\end{aligned}
$$
The following hold.

1. (The point at infinity of $C_{a,b}$) The only point at infinity on $C_{a,b}$ is $[0 : 1 : 0]$. It is a simple point with tangent line $z = 0$, and it is an inflection point of $C_{a,b}$. The other points on $C_{a,b}$ are exactly the points $[x : y : 1]$ with $x, y \in k$ and $y^2 = x^3 + ax + b$.
2. (Irreducibility) $C_{a,b}$ is irreducible.
3. (Singular points of $C_{a,b}$) The singular points of $C_{a,b}$ are exactly the points $[c : 0 : 1]$ with $c$ a multiple root of $X^3 + aX + b \in k[X]$ in $k$. Hence the following hold.
   - (i) $C_{a,b}$ has no singular point if and only if $4a^3 + 27b^2 \ne 0$, that is, if and only if $(a, b)$ is an elliptic curve over $k$.
   - (ii) If $4a^3 + 27b^2 = 0$, there is exactly one singular point. If $a = 0$, then $b = 0$ and the singular point is $[0 : 0 : 1]$; if $a \ne 0$, it is $\bigl[-\frac{3b}{2a} : 0 : 1\bigr]$.
4. (Changing the form) Let $C \in S$ be a cubic curve and $O$ an inflection point of $C$. Then there are $M \in GL_3(k)$ and $a, b, e \in k$ with $e \ne 0$ such that $M[0 : 1 : 0] = O$ and
   $$
   C \circ M = e\,C_{a,b}.
   $$
   Every such $M$ carries the line $z = 0$ to the tangent line of $C$ at $O$. Conversely, if $C$ is a cubic curve and there are $M \in GL_3(k)$ and $a, b, e \in k$ with $C \circ M = e\,C_{a,b}$ and $e \ne 0$, then $M[0 : 1 : 0]$ is an inflection point of $C$.
5. (Cubic curves with an inflection point) Let $C$ be a cubic curve that has an inflection point. Then $C$ is irreducible and has at most one singular point. With $a, b$ as in 4, $C$ has no singular point if and only if $4a^3 + 27b^2 \ne 0$.
6. (Enlarging the field changes nothing) Let $C$ be as in 5, let $K$ be a field, and let $\iota : k \to K$ be a ring homomorphism with $\iota(1) = 1$. Then $C^\iota$ is also irreducible, and $C$ has no singular point over $k$ if and only if $C^\iota$ has no singular point over $K$.
7. ($a$ and $b$ are not unique) If $u \in k$, $u \ne 0$, and $N$ is the diagonal matrix with diagonal entries $u^2$, $u^3$, $1$ in this order, then
   $$
   C_{u^4a,\,u^6b} \circ N = u^6\,C_{a,b}.
   $$
:::

## 직관

삼차동차다항식에는 항이 열 개 있습니다. 변곡점 하나를 알면 좌표를 알맞게 잡아 항을 넷까지 줄일 수 있습니다. 먼저 변곡점을 무한원점 $[0 : 1 : 0]$에, 그 접선을 무한원직선 $z = 0$에 놓습니다. 접선 위에서 곡선은 그 점에 세 번 겹쳐 닿으므로, $Z = 0$을 넣은 식은 $X^3$의 상수배입니다. 이것으로 $X^2Y$, $XY^2$, $Y^3$의 항이 사라집니다.

남은 항은 모두 $Z$의 배수이고, 좌표평면에서 보면 $y$에 대하여 이차, $x$에 대하여 삼차인 식입니다. 이제 $y$에 대하여 제곱을 완성하면 $y$의 일차항이 없어지고, $x$를 옮기면 $x^2$의 항이 없어집니다. 앞의 것은 $2$로, 뒤의 것은 $3$으로 나누는 일입니다. 표수가 $2$나 $3$이면 이 단계가 막힙니다.

이렇게 얻은 식은 [[elliptic-curve|타원곡선의 방정식]]과 같은 모양입니다. 그 항목은 $4a^3 + 27b^2 \ne 0$을 조건으로 두었는데, 여기서 그 조건이 곡선에 특이점이 없다는 말과 같다는 것이 드러납니다. $4a^3 + 27b^2 = 0$일 때 생기는 중근은 늘 $k$ 안에 있습니다. 그래서 더 큰 체로 옮겨야만 보이는 특이점이 있을 수 없습니다.

## 증명

:::idea
변곡점을 $[0 : 1 : 0]$으로, 접선을 $z = 0$으로 옮기면 식은 $eX^3 + Z \cdot Q$ 꼴이 되고, 단순점이라는 조건이 $Q$의 $Y^2$의 계수가 $0$이 아님을 준다. 제곱을 완성하고, 두 계수를 맞추고, $X^2Z$의 항을 없앤다. 특이점은 삼차식의 중근으로 바꾸어 센다.
:::

:::hint
$X^3$과 $Y^2Z$의 계수가 $e$와 $\alpha$일 때 $X$와 $Y$를 상수배하여 두 계수를 서로 부호만 다르게 만들 수 있습니까? 세제곱근이나 제곱근은 쓰지 않아도 됩니다.
:::

:::hint
$C_{a,b}$가 일차식으로 나누어떨어진다고 하고 $Z = 0$을 넣어 보십시오. 그 일차식은 어떤 꼴입니까?
:::

:::proof
"중복도 항목"은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]을 뜻한다. 타원곡선의 방정식의 (1)에 의해 $2$와 $3$은 $k$에서 가역이다.

**(1)** $z = 0$이면 식의 값은 $-x^3$이므로 무한원점은 $[0 : 1 : 0]$뿐이다. $(0, 1, 0)$에서 $C_{a,b}$의 [[formal-partial-derivatives|형식적 편도함수]] $-3X^2 - aZ^2$, $2YZ$, $Y^2 - 2aXZ - 3bZ^2$의 값은 $0$, $0$, $1$이므로, 중복도 항목의 (6)의 (i)에 의해 이 점은 단순점이고 접선은 $z = 0$이다. $Z \nmid C_{a,b}$이고 직선 $z = 0$ 위의 $C_{a,b}$의 점은 $[0 : 1 : 0]$뿐이므로 변곡점의 (4)의 (ii)에 의해 변곡점이다. 나머지는 사영평면의 대수곡선의 (1)이다.

**(2)** $C_{a,b} = GH$이고 $G$, $H$가 모두 상수가 아니라 하자. 동차화의 (4)에 의해 둘은 동차다항식이고 [[total-degree-and-homogeneous-polynomials|전체 차수]]의 합이 $3$이므로, 하나는 $1$차이다. $G = \alpha X + \beta Y + \gamma Z$라 하자. $X, Y, Z$에 $\beta, -\alpha, 0$을 대입하면 $G$의 값이 $0$이므로 $C_{a,b}$의 값 $-\beta^3$도 $0$이고, $\beta = 0$이다. $\alpha = 0$이면 $Z \mid C_{a,b}$인데, $C_{a,b}$에는 $X^3$의 항이 있으므로 그럴 수 없다. 따라서 $\alpha \ne 0$이다. $r = -\frac{\gamma}{\alpha}$라 하고 $X$에 $rZ$를 대입하면 $G$는 $0$이 되지만 $C_{a,b}$는 $Y^2Z - (r^3 + ar + b)Z^3 \ne 0$이 되어 모순이다. $C_{a,b}$는 $0$도 상수도 아니므로 [[divisibility-in-integral-domains|기약원]]이다.

**(3)** (1)에 의해 무한원점은 특이점이 아니다. $f = X^3 + aX + b$라 하고 $x, y \in k$에 대하여 $[x : y : 1]$이 $C_{a,b}$ 위의 점이라 하자. $C_{a,b}(X, Y, 1) = Y^2 - X^3 - aX - b$의 두 편도함수는 $-(3X^2 + a)$와 $2Y$이므로, 중복도 항목의 (6)의 (iii)에 의해 이 점이 특이점인 것은 정확히 $3x^2 + a = 0$이고 $2y = 0$일 때이다. $2$가 가역이므로 뒤의 조건은 $y = 0$이고, 이때 점이 곡선 위에 있다는 것은 $f(x) = 0$이다. 따라서 $[x : y : 1]$이 $C_{a,b}$의 특이점인 것은 정확히 $y = 0$, $f(x) = 0$, $f'(x) = 0$일 때이고, [[multiple-roots-and-derivative|중근과 도함수]]의 (2)에 의해 정확히 $y = 0$이고 $x$가 $f$의 중근일 때이다.

[[cubic-multiple-root-criterion|x³ + ax + b 의 중근과 4a³ + 27b²]]의 (1), (2)에 의해 $f$가 $k$ 안에 중근을 갖는 것은 정확히 $4a^3 + 27b^2 = 0$일 때이므로 (i)이 성립한다. (ii) $4a^3 + 27b^2 = 0$이고 $c$가 중근이면 같은 항목의 (1)에 의해 $a = -3c^2$, $b = 2c^3$이다. $a = 0$이면 $c = 0$이고 $b = 0$이다. $a \ne 0$이면 $c \ne 0$이고 $-\frac{3b}{2a} = \frac{6c^3}{6c^2} = c$이다. 어느 경우에나 중근은 진술에 적은 하나뿐이다.

**(4)** 직선 $z = 0$은 $[0 : 1 : 0]$을 지나므로, 사영변환의 (4)의 (ii)에 의해 $M_1[0 : 1 : 0] = O$이고 직선 $z = 0$을 $O$에서 $C$의 접선으로 옮기는 $M_1 \in GL_3(k)$가 있다. $C_1 = C \circ M_1$이라 하자. 변곡점의 (2)의 (ii)와 중복도 항목의 (3)의 (i)에 의해 $[0 : 1 : 0]$은 $C_1$의 변곡점이고 그 접선은 $z = 0$이다. 그러므로 $Z \nmid C_1$이고, 직선 $z = 0$ 위에서 $[0 : 1 : 0]$에서의 $C_1$의 중복도는 $3$이다.

$C_1(X, Y, 0) = \sum_{i=0}^{3} c_iX^iY^{3-i}$로 쓰자. [[line-and-plane-curve|직선과 곡선의 교점]]의 (4)의 (iv)를 $r = (0, 1, 0)$, $r' = (1, 0, 0)$에 쓰면 $T^3$은 $C_1(T, 1, 0) = \sum_{i=0}^{3} c_iT^i$를 나누므로 $c_0 = c_1 = c_2 = 0$이다. $\epsilon = c_3$이라 하면 $Z \nmid C_1$이므로 $\epsilon \ne 0$이고, $Z$의 배수가 아닌 항은 $\epsilon X^3$뿐이다. 따라서 $\alpha, \beta, \gamma \in k$와 $X, Z$만 나타나는 $2$차 동차다항식 $q$가 있어
$$
\begin{aligned}
C_1 &= \epsilon X^3 + Z\bigl(\alpha Y^2 \\
&\quad + Y(\beta X + \gamma Z) + q\bigr)
\end{aligned}
$$
이다. $(0, 1, 0)$에서 $C_1$의 세 편도함수의 값은 $0$, $0$, $\alpha$이다. 이 점이 단순점이므로 중복도 항목의 (6)의 (i)에 의해 $\alpha \ne 0$이다.

이제 세 번 더 좌표를 바꾼다. 각 단계에서 대입하는 식은 가역행렬이 주는 것이고, 그 행렬은 모두 $[0 : 1 : 0]$을 그대로 둔다.

- $Y$에 $Y - \frac{\beta X + \gamma Z}{2\alpha}$를 대입한다. $\alpha Y^2 + Y(\beta X + \gamma Z)$는 $\alpha Y^2 - \frac{(\beta X + \gamma Z)^2}{4\alpha}$이 되므로, 식은 $\epsilon X^3 + \alpha Y^2Z + Zq_1$이 되고 $q_1$은 $X, Z$만 나타나는 $2$차 동차다항식이다.
- $X$에 $-\alpha\epsilon X$를, $Y$에 $\alpha\epsilon^2 Y$를 대입한다. $\epsilon X^3$은 $-\alpha^3\epsilon^4X^3$이 되고 $\alpha Y^2Z$는 $\alpha^3\epsilon^4Y^2Z$가 된다. $e = \alpha^3\epsilon^4 \ne 0$이라 하면 식은 $e(Y^2Z - X^3 + s_2X^2Z + s_1XZ^2 + s_0Z^3)$이고 $s_0, s_1, s_2 \in k$이다.
- $X$에 $X + \frac{s_2}{3}Z$를 대입한다. $-X^3 + s_2X^2Z$에서 $X^2Z$의 계수는 $-3 \cdot \frac{s_2}{3} + s_2 = 0$이 되므로, 식은 $e\,C_{a,b}$ 꼴이 된다.

세 행렬을 차례로 $N_1, N_2, N_3$이라 하고 $M = M_1N_1N_2N_3$으로 두면 동차화의 (7)의 (i)에 의해 $C \circ M = e\,C_{a,b}$이고 $M[0 : 1 : 0] = O$이다.

$C \circ M = e\,C_{a,b}$이고 $e \ne 0$인 모든 $M$에 대하여, (1)에 의해 $[0 : 1 : 0]$은 $C \circ M$의 변곡점이고 그 접선은 $z = 0$이다. 변곡점의 (2)의 (ii)와 중복도 항목의 (3)의 (i)에 의해 $M[0 : 1 : 0]$은 $C$의 변곡점이고, 그 점에서 $C$의 접선은 $z = 0$을 $M$으로 옮긴 직선이다. 이로써 나머지 두 문장도 증명되었다.

**(5)** (4)의 $M$, $a$, $b$를 잡는다. $C$가 기약인 것은 정확히 $C \circ M$이 기약일 때이므로(사영평면의 대수곡선의 (6)) (2)에 의해 $C$는 기약이다. $P$가 $C \circ M = e\,C_{a,b}$의 특이점인 것은 정확히 $MP$가 $C$의 특이점일 때이고(중복도 항목의 (3)의 (i)), $M$이 정하는 사영변환은 전단사이다. (3)을 쓴다.

**(6)** 동차화의 (7)의 (v)에 의해 $C^\iota \circ \iota(M) = \iota(e)\,C_{\iota(a),\iota(b)}$이고 $\iota(e) \ne 0$이다. 타원곡선의 방정식의 (2)에 의해 $K$의 표수도 $2$도 $3$도 아니다. 그러므로 $K$에서 (4)의 끝 문장과 (5)를 쓸 수 있고, $C^\iota$는 기약이다. $4\iota(a)^3 + 27\iota(b)^2 = \iota(4a^3 + 27b^2)$이고 $\iota$는 단사이므로 두 조건 $4a^3 + 27b^2 \ne 0$과 $4\iota(a)^3 + 27\iota(b)^2 \ne 0$은 같다. $C^\iota$에 (5)를 쓸 때 (4)의 $a$, $b$ 자리에 $\iota(a)$, $\iota(b)$를 둘 수 있으므로 결론을 얻는다.

**(7)** $C_{u^4a,\,u^6b}$의 $X$, $Y$에 $u^2X$, $u^3Y$를 대입하면 네 항은 차례로 $u^6Y^2Z$, $-u^6X^3$, $-u^4a \cdot u^2XZ^2$, $-u^6bZ^3$이 된다.
:::

## 예시와 반례

:::example[$X^3 + Y^3 + Z^3$을 이 꼴로 옮기기]
$k = \mathbb{Q}$, $C = X^3 + Y^3 + Z^3$이라 합시다. [[inflection-point|변곡점]]의 예시에서 본 $O = [1 : -1 : 0]$이 변곡점이고 접선은 $x + y = 0$입니다. 다음 대입은 $[0 : 1 : 0]$을 $O$로 옮깁니다.
$$
\begin{aligned}
X &\to \tfrac{3}{8}Y + \tfrac{1}{2}Z, \\
Y &\to -\tfrac{3}{8}Y + \tfrac{1}{2}Z, \\
Z &\to -\tfrac{3}{4}X
\end{aligned}
$$
$(p + q)^3 + (-p + q)^3 = 2q^3 + 6p^2q$에 $p = \frac{3}{8}Y$, $q = \frac{1}{2}Z$를 넣으면 $\frac{1}{4}Z^3 + \frac{27}{64}Y^2Z$이므로
$$
\begin{aligned}
C \circ M &= \tfrac{27}{64}\bigl(Y^2Z - X^3 \\
&\quad + \tfrac{16}{27}Z^3\bigr)
\end{aligned}
$$
입니다. $a = 0$, $b = -\frac{16}{27}$이고, (7)을 $u = 3$으로 쓰면 $b = -432$로 바꿀 수 있습니다. [[change-of-coordinates-on-elliptic-curve|타원곡선의 좌표 바꾸기]]에서 점 $(x, y)$를 $(u^2x, u^3y)$로 옮긴 것과 같은 바꾸기입니다. $b \ne 0$이므로 $C$에는 특이점이 없고, $\mathbb{C}$로 옮겨도 없습니다.
:::

:::example[마디점이 있는 곡선의 $a$와 $b$]
[[singular-point-examples|특이점의 예]]의 (1)의 곡선 $Y^2Z - X^3 - X^2Z$는 $X^2Z$의 항이 있어 $C_{a,b}$ 꼴이 아닙니다. $X$에 $X - \frac{1}{3}Z$를 대입하면
$$
\begin{aligned}
&Y^2Z - X^3 \\
&\quad + \tfrac{1}{3}XZ^2 - \tfrac{2}{27}Z^3
\end{aligned}
$$
이므로 $a = -\frac{1}{3}$, $b = \frac{2}{27}$입니다. $4a^3 + 27b^2 = -\frac{4}{27} + \frac{4}{27} = 0$이고, (3)의 (ii)가 주는 특이점은 $-\frac{3b}{2a} = \frac{1}{3}$이므로 $\bigl[\frac{1}{3} : 0 : 1\bigr]$입니다. 원래 좌표로 돌리면 $x = \frac{1}{3} - \frac{1}{3} = 0$이어서 $[0 : 0 : 1]$입니다.
:::

:::counterexample[표수가 $2$일 때 $Y^2Z + YZ^2 + X^3$]
$k = \mathbb{Z}_2$이고 $C = Y^2Z + YZ^2 + X^3$이라 합시다. 세 편도함수는 $X^2$, $Z^2$, $Y^2$이므로 모두 $0$인 점이 없고 $C$에는 특이점이 없습니다. $[0 : 1 : 0]$에서의 접선은 $z = 0$이고 $Z = 0$을 넣으면 $X^3$이 남으므로 이 점은 변곡점입니다.

그러나 $C \circ M$은 어떤 $M$에서도 $C_{a,b}$가 되지 않습니다. $C_{a,b}$의 편도함수는 표수 $2$에서 $X^2 + aZ^2$, $0$, $Y^2 + bZ^2$입니다. $a, b \in \mathbb{Z}_2$이면 $a^2 = a$, $b^2 = b$이므로 셋 모두 $(a, b, 1)$에서 $0$이고, 식의 값도 $b + a + a + b = 0$입니다. 곧 $C_{a,b}$에는 늘 특이점 $[a : b : 1]$이 있는데 $C$에는 특이점이 없습니다.
:::

:::counterexample[표수가 $3$일 때 $Y^2Z - X^3 - X^2Z - Z^3$]
$\operatorname{char} k = 3$이고 $C = Y^2Z - X^3 - X^2Z - Z^3$이라 합시다. $[0 : 1 : 0]$은 앞의 예와 같은 계산으로 변곡점입니다. 세 편도함수는 $-2XZ = XZ$, $2YZ$, $Y^2 - X^2$입니다. 모두 $0$이면 $z \ne 0$일 때 $x = y = 0$이고 식의 값은 $-z^3 \ne 0$이며, $z = 0$일 때 식에서 $x = 0$이고 $y = 0$이 됩니다. 그래서 특이점이 없습니다.

$C \circ M = e\,C_{a,b}$이고 $e \ne 0$이라 합시다. [[formal-partial-derivatives|형식적 편도함수]]의 (4)의 (iii)에 의해 $C_{a,b}$의 편도함수는 $C$의 세 편도함수의 일차결합에 $M$을 대입한 것입니다. $C_{a,b}$의 편도함수는 표수 $3$에서 $-aZ^2$, $2YZ$, $Y^2 + aXZ$입니다. $a = 0$이면 첫째가 $0$인데, $M$이 가역이므로 이것은 $XZ$, $YZ$, $Y^2 - X^2$이 일차종속이라는 말이 되어 모순입니다. $a \ne 0$이면 $XZ$, $YZ$, $Y^2 - X^2$의 어떤 일차결합이 $1$차 동차다항식의 제곱의 $0$이 아닌 상수배여야 합니다. $\lambda XZ + \mu YZ + \nu(Y^2 - X^2)$에서 $Z = 0$을 넣으면 $\nu(Y - X)(Y + X)$가 남으므로 제곱의 상수배이려면 $\nu = 0$이고, 남은 $Z(\lambda X + \mu Y)$는 $0$이 아니면 제곱의 상수배가 아닙니다.
:::

:::counterexample[변곡점이 없는 삼차곡선]
$\mathbb{Q}$ 위의 $C = X^3 + 2Y^3 + 4Z^3$ 위에는 점이 없습니다. 점이 있다면 공약수가 $1$뿐인 정수 $x, y, z$로 $x^3 + 2y^3 + 4z^3 = 0$입니다. $x$가 짝수이고, $x = 2x'$을 넣어 $2$로 나누면 $4x'^3 + y^3 + 2z^3 = 0$이므로 $y$도 짝수이며, 같은 방법으로 $z$도 짝수가 되어 모순입니다. 특이점이 없지만 변곡점도 없으므로 (4)를 쓸 수 없습니다. $C_{a,b}$ 위에는 늘 점 $[0 : 1 : 0]$이 있으므로 $C \circ M$이 $C_{a,b}$의 상수배가 되는 일도 없습니다.
:::

## 확인 질문

:::check[$Y^2Z - X^3$은 (5)의 곡선입니까?]
그렇습니다. $a = b = 0$일 때의 $C_{0,0}$이고 $[0 : 1 : 0]$이 변곡점입니다. 기약이고 특이점은 $[0 : 0 : 1]$ 하나입니다. 변곡점이 있다는 것만으로 특이점이 없다고 할 수는 없습니다.
:::

:::check[특이점이 둘인 삼차곡선에는 변곡점이 있습니까?]
표수가 $2$도 $3$도 아니면 없습니다. (5)에 의해 변곡점이 있으면 특이점은 많아야 하나입니다. 예를 들어 $XYZ$의 특이점은 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$이고, 어느 단순점에서도 접선이 곡선의 인수입니다.
:::

:::check[$k$의 원소의 세제곱근을 쓰지 않고 $X^3$과 $Y^2Z$의 계수를 맞출 수 있는 까닭은 무엇입니까?]
$X$와 $Y$를 상수배할 때 계수가 각각 세제곱배와 제곱배로 바뀌고, 식 전체에 상수를 곱하는 것도 허락하기 때문입니다. $\epsilon$과 $\alpha$를 부호만 다른 같은 수로 만들면 되므로 $X$에 $\alpha\epsilon$의 상수배를, $Y$에 $\alpha\epsilon^2$의 상수배를 쓰면 둘 다 $\alpha^3\epsilon^4$이 됩니다.
:::
