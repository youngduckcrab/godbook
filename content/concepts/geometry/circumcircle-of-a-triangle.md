---
title: 삼각형의 외접원
title_en: The Circumcircle of a Triangle
aliases: [외심, 외접원, 외접원의 반지름, 사인 법칙과 외접원, 호의 가운데 점, circumcircle, circumcenter, circumradius, midpoint of an arc]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "삼각형의 세 꼭짓점을 지나는 원과 그 중심인 외심을 다룬다. 변의 길이는 외접원의 지름과 맞은편 각의 사인의 곱이고, 외심이 안쪽에 있는지 변 위에 있는지는 가장 큰 각이 예각인지 직각인지로 정해진다. 각의 이등분선이 외접원과 다시 만나는 점의 성질을 증명하고, 외접원을 절댓값이 1인 복소수 전체의 집합으로 옮겨 셈하는 절차를 세운다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, cosine-and-sine, definition-of-pi, unit-circle-parametrization, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, lines-and-circles-through-points, segments-and-rays-in-the-plane, plane-dot-and-cross, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, angle-in-the-plane, perpendicular-lines-and-feet, reflection-in-a-line, triangle-congruence, similarity-of-the-plane, law-of-sines, area-of-a-triangle, angle-bisector-theorem, line-and-circle, inscribed-angle-theorem, concyclic-points]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "8 Triangle geometry, A Circumcircle and circumcenter, 8.1 Theorem, p.58, 8.2 Exercise, p.59"
    checked: original
    note: "8.1 은 세 변의 수직이등분선이 한 점에서 만난다는 정리이고, 그 점을 circumcenter, 세 꼭짓점을 지나는 원을 circumcircle 이라 부르며 중심을 O 로 쓴다. 8.2 는 그런 원이 하나뿐임을 보이라는 연습문제이다. (1)에 해당한다."
  - ref: planetmath-geometry
    loc: "sines law, 51-00-SinesLaw.tex:35–37; sines law proof, 51-00-SinesLawProof.tex:37–50, 51-00-SinesLawProof1.tex:103–153; circumcircle, 51-00-Circumcircle.tex:40–57; triangle, 51-00-Triangle.tex:87–92"
    checked: original
    note: "앞의 두 항목은 a/sin A = b/sin B = c/sin C = 2R 을 진술하고, 한 끝이 꼭짓점 B 인 지름을 그어 직각삼각형을 만들어 증명한다. 이름이 같은 다른 증명(51-00-SinesLawProof1.tex)은 외접원의 중심을 좌표로 구해 a² = 4R²sin²A 를 얻는다. (2)의 첫 식이다. 이 항목은 앞 항목들의 반지름의 식과 사인 법칙을 견주어 얻는다. 셋째 항목은 외접원과 외심의 정의이고, 두 변의 수직이등분선이 만나는 점이 세 꼭짓점에서 같은 거리에 있다고 설명한다. (1)이다. 넷째 항목은 넓이가 abc/(4R) 라는 식을 다른 넓이의 식들과 함께 적는다."
  - ref: scheer-feuerbach
    loc: "1 Notation and Background, p.1"
    checked: original
    note: "넓이를 abc/(4R) 로 적은 식이 배경 지식으로 나온다. (2)의 식이다."
  - ref: mathlib4-euclidean-geometry
    loc: "circumsphere_unique_dist_eq, dist_circumcenter_eq_circumradius, Mathlib/Geometry/Euclidean/Circumcenter.lean:193, 227"
    checked: original
    note: "단체의 모든 꼭짓점에서 같은 거리에 있는 점과 그 거리로 외심과 반지름을 정한다. 삼각형이면 (1)의 정의와 같다."
  - ref: mathlib4-euclidean-geometry
    loc: "dist_div_sin_angle_eq_two_mul_circumradius, Mathlib/Geometry/Euclidean/Angle/Sphere.lean:542; southPole, southPole_mem_circumsphere, northPole, Mathlib/Geometry/Euclidean/Incenter/SouthPole.lean:79, 178, 199"
    checked: original
    note: "첫째는 삼각형의 한 변의 길이를 맞은편 각의 사인으로 나눈 것이 외접원의 반지름의 두 배라는 정리로 (2)의 첫 줄이다. southPole 은 꼭짓점과 내심을 지나는 직선이 외접원과 만나는 둘째 점으로 (4)의 점 J_A 이고, northPole 은 꼭짓점과 그 맞은편이 아닌 방심을 지나는 직선으로 같은 식으로 정한 점이다. 반례 '같은 거리에 있지만 이등분선 위에 있지 않은 점'의 둘째 점이 이것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 중점, "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 원과 중심, 반지름은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], $\operatorname{sa}$와 직선의 두 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형과 그 안쪽, 변, 무게중심좌표는 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 예각과 직각, 둔각은 [[angle-in-the-plane|평면의 각]], 수직이등분선과 수선의 발은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 이등분선은 [[angle-bisector-theorem|각의 이등분선]], 원의 안쪽은 [[line-and-circle|직선과 원, 접선]]의 것이다. 직선의 방향수 $\operatorname{dn}$은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], 닮음사상은 [[similarity-of-the-plane|평면의 닮음사상]], 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]]의 것이고, $\mathbb{T}$는 절댓값이 $1$인 복소수 전체의 집합이다([[unit-circle-parametrization|원 𝕋 의 매개화]]).

$ABC$는 삼각형이고 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$이며, $\alpha$, $\beta$, $\gamma$는 $A$, $B$, $C$에서의 각이다([[triangle-congruence|삼각형의 합동]]). $S = |\operatorname{sa}(A, B, C)|$는 삼각형 $ABC$의 넓이이다([[area-of-a-triangle|삼각형의 넓이]]).

**외접원.** $A$, $B$, $C$를 모두 지나는 원은 정확히 하나이다([[concyclic-points|한 원 위의 점]]의 (1)). 이 원을 삼각형 $ABC$의 **외접원**(circumcircle), 그 중심 $O$를 **외심**(circumcenter), 그 반지름을 $R$로 쓰고 **외접원의 반지름**(circumradius)이라 한다. 쌍곡기하 입문 강의의 외접원은 거리를 다르게 준 평면의 것이고 이 항목의 것과 다르다.

다음이 성립한다.

1. (외심) $O$는 $|P - A| = |P - B| = |P - C|$인 하나뿐인 점 $P$이고, 세 변의 수직이등분선은 모두 $O$를 지난다. 꼭짓점의 순서를 바꾸어도 $O$와 $R$은 그대로이다.
2. (**외접원의 반지름**)
   $$
   \begin{gathered}
   a = 2R\sin\alpha, \quad b = 2R\sin\beta, \\
   c = 2R\sin\gamma, \quad R = \frac{abc}{4S}, \\
   S = 2R^2\sin\alpha\sin\beta\sin\gamma
   \end{gathered}
   $$
   이다.
3. (**외심의 자리**) $O$와 직선 $BC$의 거리는 $R|\cos\alpha|$이고, $O$의 무게중심좌표의 첫째 수는
   $$
   \frac{\cos\alpha}{2\sin\beta\sin\gamma}
   $$
   이다. 둘째, 셋째 수는 글자를 $\alpha \to \beta \to \gamma \to \alpha$로 바꾼 것이다. 따라서 다음이 성립한다.
   - (i) $O$가 직선 $BC$의 $A$와 같은 쪽에 있는 것은 정확히 $\alpha$가 예각일 때이고, 다른 쪽에 있는 것은 정확히 $\alpha$가 둔각일 때이다.
   - (ii) $O$가 직선 $BC$ 위에 있는 것은 정확히 $\alpha$가 직각일 때이다. 이때 $O$는 $B$와 $C$의 중점이고 $R = a/2$이다.
   - (iii) $O$가 삼각형의 안쪽에 있는 것은 정확히 세 각이 모두 예각일 때이고, 어느 변 위에 있는 것은 정확히 한 각이 직각일 때이다. 둔각이 있으면 $O$는 안쪽에도 변 위에도 있지 않다.
4. (**이등분선과 외접원**) $A$에서의 이등분선은 외접원과 정확히 두 점에서 만난다. 하나는 $A$이고, 다른 하나를 $J_A$라 하자. $J_A$는 외접원의 점 가운데 직선 $BC$의 $A$와 다른 쪽에 있고 $B$와 $C$에서 같은 거리에 있는 하나뿐인 점이며
   $$
   \begin{aligned}
   |J_A - B| &= |J_A - C| \\
   &= 2R\sin\frac{\alpha}{2}
   \end{aligned}
   $$
   이다.
5. (**외접원을 $\mathbb{T}$로 옮기기**) 평면의 점 $Z$에 대하여, $\operatorname{sa}(A, B, C) > 0$이면 $f(Z) = \dfrac{Z - O}{R}$, $\operatorname{sa}(A, B, C) < 0$이면 $f(Z) = \overline{\Bigl(\dfrac{Z - O}{R}\Bigr)}$로 두자. $f$는 닮음비가 $1/R$인 닮음사상이고, $f(O) = 0$이며, 외접원을 $\mathbb{T}$로 옮긴다. $f(A)$, $f(B)$, $f(C)$는 서로 다른 $\mathbb{T}$의 점이고, 이 순서로 삼각형을 이루며, 그 외심은 $0$이고 외접원의 반지름은 $1$이다. 또
   $$
   \operatorname{sa}(f(A), f(B), f(C)) = \frac{S}{R^2} > 0
   $$
   이다.
6. (**$\mathbb{T}$의 두 점을 지나는 직선**) $z$, $w$가 $\mathbb{T}$의 서로 다른 점이고 $\ell$이 직선 $zw$라 하자. $\overline{z} = 1/z$, $\overline{w} = 1/w$이고
   $$
   \begin{gathered}
   \operatorname{dn}(\ell) = -zw, \\
   \ell = \{Z : Z + zw\overline{Z} = z + w\}
   \end{gathered}
   $$
   이다. 점 $P$에서 $\ell$에 내린 수선의 발과, $P$와 $\ell$의 거리는
   $$
   \begin{gathered}
   \tfrac{1}{2}(z + w + P - zw\overline{P}), \\
   \tfrac{1}{2}|P + zw\overline{P} - z - w|
   \end{gathered}
   $$
   이다.
7. (**$\mathbb{T}$의 세 점의 순서**) $p$, $q$, $r$이 실수이면
   $$
   \begin{aligned}
   &\operatorname{sa}(\exp(ip), \exp(iq), \exp(ir)) \\
   &\quad = 2\sin\frac{q - p}{2} \\
   &\qquad \cdot \sin\frac{r - q}{2}\sin\frac{r - p}{2}
   \end{aligned}
   $$
   이다. $A$, $B$, $C$가 $\mathbb{T}$의 점이고 $\operatorname{sa}(A, B, C) > 0$이면
   $$
   \begin{gathered}
   A = \exp(ip), \quad B = \exp(iq), \\
   C = \exp(ir), \\
   p < q < r < p + 2\pi
   \end{gathered}
   $$
   인 실수 $p$, $q$, $r$이 있다.
:::

:::english
Points of the plane, midpoints and "between" are as in "Segments and Rays in the Plane", circles, centers and radii as in "Lines and Circles Determined by Two Points", $\operatorname{sa}$ and the two sides of a line as in "Signed Area and the Two Sides of a Line", triangles with their interior, sides and barycentric coordinates as in "Barycentric Coordinates with Respect to a Triangle", acute, right and obtuse angles as in "Angles in the Plane", perpendicular bisectors and feet of perpendiculars as in "Perpendicular Lines and Feet of Perpendiculars", bisectors as in "Angle Bisectors", and the interior of a circle as in "Lines, Circles and Tangents". The direction number $\operatorname{dn}$ of a line is as in "Three Equations of a Line in the Plane", similarities as in "Similarities of the Plane", the conjugate $\overline{z}$ as in "Complex Conjugate", and $\mathbb{T}$ is the set of complex numbers of absolute value $1$.

Let $ABC$ be a triangle, $a = |B - C|$, $b = |C - A|$, $c = |A - B|$, and let $\alpha$, $\beta$, $\gamma$ be the angles at $A$, $B$, $C$. The number $S = |\operatorname{sa}(A, B, C)|$ is the area of the triangle $ABC$ ("The Area of a Triangle").

**The circumcircle.** There is exactly one circle through $A$, $B$, $C$ ((1) of "Concyclic Points"). It is called the **circumcircle** of the triangle $ABC$, its center $O$ the **circumcenter**, and its radius, written $R$, the **circumradius**. The circumcircle in the course on hyperbolic geometry belongs to a plane with a different distance and is not the one defined here.

The following hold.

1. (The circumcenter) $O$ is the only point $P$ with $|P - A| = |P - B| = |P - C|$, and the perpendicular bisectors of the three sides all pass through $O$. Changing the order of the vertices does not change $O$ and $R$.
2. (**The circumradius**)
   $$
   \begin{gathered}
   a = 2R\sin\alpha, \quad b = 2R\sin\beta, \\
   c = 2R\sin\gamma, \quad R = \frac{abc}{4S}, \\
   S = 2R^2\sin\alpha\sin\beta\sin\gamma.
   \end{gathered}
   $$
3. (**The position of the circumcenter**) The distance from $O$ to the line $BC$ is $R|\cos\alpha|$, and the first barycentric coordinate of $O$ is
   $$
   \frac{\cos\alpha}{2\sin\beta\sin\gamma}.
   $$
   The second and the third are obtained by replacing the letters $\alpha \to \beta \to \gamma \to \alpha$. Hence the following hold.
   - (i) $O$ is on the same side of the line $BC$ as $A$ if and only if $\alpha$ is acute, and on the other side if and only if $\alpha$ is obtuse.
   - (ii) $O$ is on the line $BC$ if and only if $\alpha$ is a right angle. In this case $O$ is the midpoint of $B$ and $C$, and $R = a/2$.
   - (iii) $O$ is in the interior of the triangle if and only if all three angles are acute, and on some side if and only if one angle is a right angle. If there is an obtuse angle, $O$ is neither in the interior nor on a side.
4. (**The bisector and the circumcircle**) The bisector at $A$ meets the circumcircle in exactly two points. One is $A$; call the other $J_A$. Among the points of the circumcircle, $J_A$ is the only one that is on the other side of the line $BC$ from $A$ and equidistant from $B$ and $C$, and
   $$
   \begin{aligned}
   |J_A - B| &= |J_A - C| \\
   &= 2R\sin\frac{\alpha}{2}.
   \end{aligned}
   $$
5. (**Moving the circumcircle to $\mathbb{T}$**) For a point $Z$ of the plane put $f(Z) = \dfrac{Z - O}{R}$ if $\operatorname{sa}(A, B, C) > 0$, and $f(Z) = \overline{\Bigl(\dfrac{Z - O}{R}\Bigr)}$ if $\operatorname{sa}(A, B, C) < 0$. Then $f$ is a similarity with ratio $1/R$, $f(O) = 0$, and $f$ maps the circumcircle onto $\mathbb{T}$. The points $f(A)$, $f(B)$, $f(C)$ are distinct points of $\mathbb{T}$ and form, in this order, a triangle with circumcenter $0$ and circumradius $1$. Moreover
   $$
   \operatorname{sa}(f(A), f(B), f(C)) = \frac{S}{R^2} > 0.
   $$
6. (**The line through two points of $\mathbb{T}$**) Let $z$, $w$ be distinct points of $\mathbb{T}$ and $\ell$ the line $zw$. Then $\overline{z} = 1/z$, $\overline{w} = 1/w$ and
   $$
   \begin{gathered}
   \operatorname{dn}(\ell) = -zw, \\
   \ell = \{Z : Z + zw\overline{Z} = z + w\}.
   \end{gathered}
   $$
   The foot of the perpendicular from a point $P$ to $\ell$ and the distance from $P$ to $\ell$ are
   $$
   \begin{gathered}
   \tfrac{1}{2}(z + w + P - zw\overline{P}), \\
   \tfrac{1}{2}|P + zw\overline{P} - z - w|.
   \end{gathered}
   $$
7. (**The order of three points of $\mathbb{T}$**) If $p$, $q$, $r$ are real numbers, then
   $$
   \begin{aligned}
   &\operatorname{sa}(\exp(ip), \exp(iq), \exp(ir)) \\
   &\quad = 2\sin\frac{q - p}{2} \\
   &\qquad \cdot \sin\frac{r - q}{2}\sin\frac{r - p}{2}.
   \end{aligned}
   $$
   If $A$, $B$, $C$ are points of $\mathbb{T}$ with $\operatorname{sa}(A, B, C) > 0$, then there are real numbers $p$, $q$, $r$ with
   $$
   \begin{gathered}
   A = \exp(ip), \quad B = \exp(iq), \\
   C = \exp(ir), \\
   p < q < r < p + 2\pi.
   \end{gathered}
   $$
:::

## 직관

세 꼭짓점에 못을 박고 고무줄 대신 둥근 테를 씌운다고 생각해 봅시다. 세 못에 꼭 맞는 테는 크기도 자리도 하나뿐입니다. 그 테가 외접원이고, 테의 한가운데가 외심입니다.

테의 크기는 변 하나와 그 맞은편 각만 알면 나옵니다. $a = 2R\sin\alpha$를 직각삼각형으로 확인하면 쉽습니다. $\alpha$가 예각일 때 꼭짓점 $A$를 원 둘레를 따라 밀어 $BA$가 지름이 되게 하면, 원주각 $\alpha$는 그대로이고 $C$에서의 각은 직각이 됩니다. 그 직각삼각형의 빗변이 $2R$이니 $\alpha$의 맞은편 변 $a$는 $2R\sin\alpha$입니다.

외심이 늘 삼각형 안에 있는 것은 아닙니다. 납작한 삼각형, 곧 둔각이 있는 삼각형을 테에 끼우면 세 못이 테의 한쪽에 몰려 있어서 테의 한가운데는 삼각형 밖으로 나갑니다. 직각삼각형은 딱 그 경계라서 외심이 빗변의 한가운데에 놓입니다.

(4)의 $J_A$는 $B$와 $C$ 사이의 둘레를 똑같이 둘로 나누는 자리입니다. $A$에서 볼 때 $B$ 쪽과 $C$ 쪽이 같은 각으로 갈라지므로, 두 현 $J_AB$와 $J_AC$의 길이도 같습니다.

(5)–(7)은 셈을 쉽게 하는 준비입니다. 삼각형을 밀고 돌리고 늘여도 "어떤 점들이 한 직선 위에 있다"거나 "어떤 두 길이가 같다"는 사실은 달라지지 않습니다. 그래서 외심을 $0$에, 외접원의 반지름을 $1$에 맞추어 놓고 셈합니다. 그러면 꼭짓점에서는 켤레가 역수와 같아서, 켤레가 섞인 식이 보통의 분수식이 됩니다.

## 증명

:::idea
(2)는 앞에서 얻은 반지름의 식과 사인 법칙을 견주는 것이다. (3)은 원주각의 세 경우를 거꾸로 읽는다. (4)에서는 이등분선이 변 $BC$에서 지나는 점이 원의 안쪽에 있다는 것을 쓴다.
:::

:::hint[(3)]
현 $BC$를 $A$에서 본 원주각이 $\alpha$이다. $A$와 $O$가 직선 $BC$의 같은 쪽에 있을 때와 다른 쪽에 있을 때 $\alpha$는 어떤 각인가?
:::

:::hint[(4)]
삼각형 $ABJ_A$의 외접원도 같은 원이다. 이 삼각형에 (2)를 쓰라.
:::

:::hint[(7)]
$x = \frac{q - p}{2}$, $y = \frac{r - q}{2}$로 두고 $\sin 2x + \sin 2y - \sin(2x + 2y)$를 곱으로 바꾸라.
:::

:::proof
아래에서 "한 원 (1)"은 [[concyclic-points|한 원 위의 점]], "원 (3)" 등은 [[line-and-circle|직선과 원, 접선]], "원주각 (2)" 등은 [[inscribed-angle-theorem|원주각과 중심각]], "사인 (1)" 등은 [[law-of-sines|사인 법칙]], "좌표 (2)" 등은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], "두 쪽 (6)" 등은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], "이등분선 (1)" 등은 [[angle-bisector-theorem|각의 이등분선]]의 번호이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)).

**1의 증명.** 세 거리가 모두 같은 점 $P$에 대하여, 그 거리가 $0$이면 $A = B$가 되므로 거리는 양수이고, $P$는 $A$, $B$, $C$를 지나는 원의 중심이다. 그런 원은 하나이므로 $P = O$이다. 수직이등분선은 두 끝에서 같은 거리에 있는 점 전체이므로([[perpendicular-lines-and-feet|수직과 수선의 발]]의 (4)의 (i)) 셋 다 $O$를 지난다. 세 점을 지나는 원이라는 조건은 순서와 상관없다.

**2의 증명.** 한 원 (1)에 의해 $R = \frac{abc}{4S}$이고, 사인 (2)에 의해
$$
\begin{aligned}
\frac{a}{\sin\alpha} &= \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} \\
&= \frac{abc}{2S} = 2R
\end{aligned}
$$
이다. 사인 (1)에 의해 $S = \frac{1}{2}bc\sin\alpha$이고, 여기에 $b = 2R\sin\beta$, $c = 2R\sin\gamma$를 넣으면 마지막 식이다.

**3의 증명.** $h$를 $O$와 직선 $BC$의 거리라 하면 원 (3)의 (iii)에 의해 $a = 2\sqrt{R^2 - h^2}$이다. $a = 2R\sin\alpha$이므로 $h^2 = R^2 - R^2(\sin\alpha)^2 = R^2(\cos\alpha)^2$이고 $h = R|\cos\alpha|$이다.

$\alpha$는 외접원의 현 $BC$를 $A$에서 본 원주각이다. 원주각 (2)에 의해, $O$가 직선 $BC$ 위에 있지 않고 $A$와 같은 쪽에 있으면 $\alpha$는 예각이고, $O$가 직선 $BC$ 위에 있으면 $\alpha$는 직각이고, $A$와 다른 쪽에 있으면 $\alpha$는 둔각이다. 세 경우 가운데 하나는 반드시 일어나고 세 결론은 함께 성립하지 않으므로 (i)과 (ii)의 동치를 얻는다. $O$가 직선 $BC$ 위에 있으면 $h = 0$이고 원 (3)의 (iii)에 의해 $a = 2R$이며 $O$는 $B$와 $C$의 중점이다.

$O$의 무게중심좌표를 $(x, y, z)$라 하자. [[area-of-a-triangle|삼각형의 넓이]]의 (4)에 의해 $h = \frac{2S|x|}{a}$이다. (2)를 넣으면
$$
\begin{aligned}
|x| &= \frac{2R\sin\alpha \cdot R|\cos\alpha|}{2S} \\
&= \frac{|\cos\alpha|}{2\sin\beta\sin\gamma}
\end{aligned}
$$
이다. 좌표 (2)에 의해 $x$는 $O$가 $A$와 같은 쪽에 있을 때 양수, 직선 $BC$ 위에 있을 때 $0$, 다른 쪽에 있을 때 음수이므로, (i)과 (ii)에 의해 $x$와 $\cos\alpha$는 부호가 같다. 따라서 $x$는 진술의 값이다. $y$와 $z$도 꼭짓점의 이름을 바꾸어 같은 방법으로 얻는다.

좌표 (3)에 의해 $O$가 안쪽에 있는 것은 $x$, $y$, $z$가 모두 양수인 것, 곧 세 각이 모두 예각인 것이다. 한 각, 가령 $\alpha$가 직각이면 (ii)에 의해 $O$는 변 $BC$ 위에 있다. 거꾸로 $O$가 어느 변 위에 있으면 (ii)에 의해 그 맞은편 각이 직각이다. 어느 각이 둔각이면 좌표 하나가 음수이므로 좌표 (4)에 의해 $O$는 안쪽에도 변 위에도 있지 않다.

**4의 증명.** 이등분선 (2)에 의해 $A$에서의 이등분선은 $B$와 $C$ 사이에 있는 점 $D$를 지난다. 원 (3)의 (ii)에 의해 $D$는 외접원의 안쪽에 있으므로, 원 (4)에 의해 이등분선은 외접원과 정확히 두 점에서 만나고 $D$는 두 점 사이에 있다. 두 점 가운데 하나는 $A$이고 다른 하나가 $J_A$이다. 직선 $BC$와 이등분선은 $D$에서만 만나는데 $D$는 $A$도 $J_A$도 아니므로, $A$와 $J_A$는 직선 $BC$ 위에 있지 않다. 선분 $AJ_A$가 직선 $BC$와 $D$에서 만나므로 두 쪽 (6)에 의해 $A$와 $J_A$는 직선 $BC$의 다른 쪽에 있다.

$u = \frac{B - A}{c}$, $v = \frac{C - A}{b}$로 두면 이등분선 (2)의 식에서 $D - A = \frac{bB + cC}{b + c} - A = \frac{bc}{b + c}(u + v)$이다. $J_A$는 $A$에서 시작하여 $D$를 지나는 반직선 위에 있으므로 $J_A = A + t(u + v)$인 $t > 0$이 있고, 이등분선 (1)의 (ii)에 의해 $\angle_A(B, J_A) = \angle_A(J_A, C) = \frac{\alpha}{2}$이다. $J_A$는 $B$도 $C$도 아니므로 $A$, $B$, $J_A$는 외접원의 서로 다른 세 점이고, 직선과 원은 많아야 두 점에서 만나므로 삼각형을 이룬다. 이 삼각형의 외접원은 $ABC$의 외접원과 같으므로 (2)에 의해 $|J_A - B| = 2R\sin\frac{\alpha}{2}$이다. $A$, $C$, $J_A$에서도 같은 방법으로 $|J_A - C| = 2R\sin\frac{\alpha}{2}$이다.

외접원의 점 가운데 $B$와 $C$에서 같은 거리에 있는 것은 $B$와 $C$의 수직이등분선 위의 점이다. 이 직선은 $B$와 $C$의 중점 $K$를 지나고, $K$는 외접원의 안쪽에 있으므로 원 (4)에 의해 그런 점은 정확히 둘이고 $K$는 둘 사이에 있다. 수직이등분선과 직선 $BC$는 수직이므로 $K$에서만 만나고, 따라서 두 점은 직선 $BC$의 다른 쪽에 있다. 그러므로 $A$와 다른 쪽에 있는 것은 하나뿐이다.

**5의 증명.** $f(Z) = \frac{1}{R}Z - \frac{O}{R}$이거나 $f(Z) = \frac{1}{R}\overline{Z} - \frac{\overline{O}}{R}$이므로 $f$는 닮음비가 $1/R$인 닮음사상이고, 앞의 경우에는 도는 방향을 지키고 뒤의 경우에는 뒤집는다([[similarity-of-the-plane|평면의 닮음사상]]의 (1)). $f(O) = 0$이다. 같은 항목의 (3)의 (iii)에 의해 외접원은 중심이 $0$이고 반지름이 $\frac{1}{R} \cdot R = 1$인 원, 곧 $\mathbb{T}$로 간다. (3)의 (vi)에 의해 $f(A)f(B)f(C)$는 삼각형이고, 세 꼭짓점이 $\mathbb{T}$ 위에 있으므로 그 외접원은 $\mathbb{T}$이다. (3)의 (iv)에 의해 부호 있는 넓이에는 $\frac{1}{R^2}$이 곱해지고, 뒤집는 경우에는 부호도 바뀐다. 따라서 두 경우 모두 $\frac{S}{R^2}$이다.

**6의 증명.** $z\overline{z} = |z|^2 = 1$이므로 $\overline{z} = 1/z$이고 $w$도 같다. $\ell$의 방향 $z - w$의 켤레는
$$
\frac{1}{z} - \frac{1}{w} = -\frac{z - w}{zw}
$$
이므로 $\operatorname{dn}(\ell) = \frac{z - w}{\overline{z - w}} = -zw$이다. [[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (5)의 (ii)에 의해 $Z$가 $\ell$ 위에 있는 것은 $Z - z = -zw\bigl(\overline{Z} - \frac{1}{z}\bigr)$, 곧 $Z + zw\overline{Z} = z + w$인 것이다. $\ell$에 대한 $P$의 대칭점은
$$
\begin{aligned}
P' &= z - zw\Bigl(\overline{P} - \frac{1}{z}\Bigr) \\
&= z + w - zw\overline{P}
\end{aligned}
$$
이고 수선의 발은 $P$와 $P'$의 중점이다([[reflection-in-a-line|직선에 대한 반사]]의 (3)의 (i)). $P$와 $\ell$의 거리는 $P$와 발의 거리이므로 $\frac{1}{2}|P - P'|$이다.

**7의 증명.** 실수 $p$, $q$에 대하여 $\overline{\exp(ip)}\exp(iq) = \exp(i(q - p))$이므로 $\operatorname{crs}(\exp(ip), \exp(iq)) = \sin(q - p)$이다. $x = \frac{q - p}{2}$, $y = \frac{r - q}{2}$로 두면 $x + y = \frac{r - p}{2}$이고, 두 쪽 (1)의 (ii)에 의해 부호 있는 넓이의 두 배는
$$
\sin 2x + \sin 2y - \sin(2x + 2y)
$$
이다. 덧셈정리로 셋째 항을 펼치고 $1 - \cos 2y = 2(\sin y)^2$, $1 - \cos 2x = 2(\sin x)^2$을 쓰면([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)과 (3)) 이 값은
$$
\begin{aligned}
&2(\sin y)^2\sin 2x + 2(\sin x)^2\sin 2y \\
&\quad = 4\sin x\sin y \\
&\qquad \cdot (\sin y\cos x + \sin x\cos y) \\
&\quad = 4\sin x\sin y\sin(x + y)
\end{aligned}
$$
이다. 첫 식을 얻는다.

$A$, $B$, $C$가 $\mathbb{T}$의 점이고 $\operatorname{sa}(A, B, C) > 0$이라 하자. 세 점은 서로 다르다. [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (4)에 의해 $A = \exp(ip)$인 실수 $p$가 있고, $B = \exp(iq)$, $C = \exp(ir)$이며 $p \le q < p + 2\pi$, $p \le r < p + 2\pi$인 실수 $q$, $r$이 있다. $B \ne A$, $C \ne A$이므로 $p < q$, $p < r$이다. $\frac{q - p}{2}$와 $\frac{r - p}{2}$는 $0$과 $\pi$ 사이에 있으므로 그 사인은 양수이고([[angle-in-the-plane|평면의 각]]의 (1)), 첫 식의 왼쪽이 양수이므로 $\sin\frac{r - q}{2} > 0$이다. $\frac{r - q}{2}$는 $-\pi$와 $\pi$ 사이에 있다. $r \le q$이면 $0 \le \frac{q - r}{2} < \pi$라서 $\sin\frac{r - q}{2} = -\sin\frac{q - r}{2} \le 0$이 되므로 $q < r$이다.
:::

## 예시와 반례

:::example[점 0, 14, 5 + 12i 의 삼각형의 외접원]
$A = 0$, $B = 14$, $C = 5 + 12i$이면 $a = 15$, $b = 13$, $c = 14$, $S = 84$이므로 $R = \frac{15 \cdot 13 \cdot 14}{4 \cdot 84} = \frac{65}{8}$입니다. $AB$의 수직이등분선 위의 점은 $7 + yi$ ($y$는 실수)이고, $49 + y^2 = \bigl(\frac{65}{8}\bigr)^2$에서 $y = \pm\frac{33}{8}$입니다. $C$까지의 거리도 맞는 것은 $O = 7 + \frac{33}{8}i$입니다. $4 + \bigl(\frac{63}{8}\bigr)^2 = \bigl(\frac{65}{8}\bigr)^2$입니다.

$C$에서의 이등분선이 외접원과 다시 만나는 점은 (4)에 의해 $AB$의 수직이등분선 위에 있고 $C$와 다른 쪽에 있으므로 $7 + \bigl(\frac{33}{8} - \frac{65}{8}\bigr)i = 7 - 4i$입니다. 이 점에서 $A$와 $B$까지의 거리는 둘 다 $\sqrt{65}$입니다.
:::

:::example[같은 삼각형을 옮긴 것]
위의 삼각형에서 $\operatorname{sa}(A, B, C) = 84 > 0$이므로 (5)의 $f$는 $f(Z) = \frac{8Z - 56 - 33i}{65}$입니다.
$$
\begin{aligned}
f(A) &= \frac{-56 - 33i}{65}, \\
f(B) &= \frac{56 - 33i}{65}, \\
f(C) &= \frac{-16 + 63i}{65}
\end{aligned}
$$
이고, $56^2 + 33^2 = 16^2 + 63^2 = 65^2$이므로 셋 다 절댓값이 $1$입니다.
:::

:::example[둔각이 있는 삼각형의 외심]
$A = 4 + 2i$, $B = 0$, $C = 8$이면 외심은 $4 - 3i$이고 $R = 5$입니다. $\cos\alpha = \frac{20 + 20 - 64}{40} = -\frac{3}{5}$이므로 $\alpha$는 둔각입니다. $A$는 직선 $BC$, 곧 실수축의 위쪽에 있는데 외심은 아래쪽에 있습니다. 외심과 직선 $BC$의 거리 $3$은 $R|\cos\alpha|$와 같습니다.
:::

:::counterexample[같은 거리에 있지만 이등분선 위에 있지 않은 점]
(4)에서 "$A$와 다른 쪽에 있다"는 조건을 빼면 점이 하나 더 있습니다. $A = 0$, $B = 14$, $C = 5 + 12i$의 외접원에서 $A$와 $B$에서 같은 거리에 있는 점은 $7 - 4i$와 $7 + \frac{49}{4}i$입니다. 뒤의 점은 직선 $AB$의 $C$와 같은 쪽에 있고, $C$에서의 이등분선 위에 있지 않습니다. 이 점과 $C$를 이은 방향 $-2 - \frac{1}{4}i$는 이등분선의 방향 $2 - 16i$와 수직이므로, 이 점은 $C$에서의 외각의 이등분선 위에 있습니다.
:::

## 확인 질문

:::check[한 변의 길이가 6이고 그 맞은편 각이 $\pi/6$인 삼각형들의 외접원의 반지름은 얼마인가?]
$a = 6$, $\alpha = \frac{\pi}{6}$이면 $\sin\alpha = \frac{1}{2}$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)) $R = \frac{a}{2\sin\alpha} = 6$입니다. 다른 두 변의 길이가 달라도 반지름은 모두 같습니다.
:::

:::check[두 삼각형의 외접원의 반지름이 같고 한 변의 길이가 같으면 그 맞은편 각도 같은가?]
같지 않을 수 있습니다. $\sin\alpha$는 같지만 $\alpha$와 $\pi - \alpha$의 사인이 같으므로, 두 각은 같거나 합이 $\pi$입니다. $A = 4 + 2i$, $B = 0$, $C = 8$의 외접원 위에서 $A$를 원의 반대쪽 점 $4 - 8i$로 바꾸면 $\cos\alpha$가 $-\frac{3}{5}$에서 $\frac{3}{5}$으로 바뀝니다.
:::
