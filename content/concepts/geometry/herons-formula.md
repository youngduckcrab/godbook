---
title: 헤론의 공식
title_en: Heron's Formula
aliases: [헤론 공식, 세 변으로 구하는 넓이, 바이첸뵈크 부등식, 둘레가 같은 삼각형 가운데 넓이가 가장 큰 것, Heron's formula, Hero's formula, area from three sides, Weitzenböck's inequality]
kind: theorem
field: geometry
msc: ["51M04", "51M16", "51M25"]
level: undergrad
summary: "반둘레가 s 인 삼각형의 넓이는 s(s − a)(s − b)(s − c)의 제곱근이다. 이 식은 세 점 사이의 거리만으로 부호 있는 넓이의 제곱을 적은 식에서 나오고, 그 식은 세 점이 한 직선 위에 있을 때에도 성립한다. 둘레가 같은 삼각형 가운데 넓이가 가장 큰 것은 정삼각형이고, 언제나 a² + b² + c² ≥ 4√3 S 이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, modulus-of-complex-number, plane-dot-and-cross, segments-and-rays-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, isosceles-triangle, triangle-congruence, triangle-from-given-parts, area-of-a-triangle]
proof: full
sources:
  - ref: planetmath-geometry
    loc: "Heron's formula, 51-00-HeronsFormula.tex:32–34; proof of Heron's formula, 51-00-ProofOfHeronsFormula.tex:40–54"
    checked: original
    note: "출처의 증명은 코사인 법칙으로 cos α 를 구하고 sin α 를 거쳐 넓이 ½·bc·sin α 를 셈한다. 이 항목은 dot 과 crs 의 제곱의 합이 두 길이의 제곱의 곱이라는 식을 쓴다. 두 식의 양쪽을 b²c² 으로 나누면 cos² + sin² = 1 이 되므로 같은 계산이고, 나누지 않으면 세 점이 겹치거나 한 직선 위에 있는 경우까지 (1)이 성립한다."
  - ref: planetmath-geometry
    loc: "Weizenbock's inequality, 51F99-WeizenbocksInequality.tex:41–55; Hadwiger-Finsler inequality, 51M16-HadwigerFinslerInequality.tex:41–42; area of a quadrilateral, 51N20-AreaOfAQuadrilateral.tex:41–48"
    checked: original
    note: "앞의 항목은 (5)의 부등식을 헤론의 공식을 펼쳐 제곱의 합으로 증명하고 등호가 정삼각형일 때뿐이라고 적는다. (5)의 증명이 이것이다. 이름은 출처의 철자로 Weizenbock 이다. Hadwiger-Finsler inequality 항목은 (5)의 작은 쪽에 세 변의 차의 제곱의 합을 더한 더 강한 부등식을 적는다. 마지막 항목은 사각형의 넓이의 식에서 한 변의 길이를 0 으로 보내면 헤론의 공식이 된다고 적는다."
  - ref: planetmath-geometry
    loc: "equilateral triangle, 51-00-EquilateralTriangle.tex:61; semiperimeter, 51-00-Semiperimeter.tex:32"
    checked: original
    note: "앞의 항목은 한 변의 길이가 r 인 정삼각형의 넓이가 r²√3/4 라고 적고, (3)의 둘째 식이 이것이다. 뒤의 항목은 반둘레의 쓰임으로 헤론의 공식을 든다."
  - ref: hol-light-plane-geometry
    loc: "HERON, 100/heron.ml:26–43"
    checked: original
    note: "평면의 아무 세 점 A, B, C 에서 볼록 껍질의 측도가 헤론의 식과 같다고 진술한다. 세 점이 한 직선 위에 있어도 된다. 증명은 좌표로 두 제곱을 견준다."
  - ref: mathlib4-euclidean-geometry
    loc: "EuclideanGeometry.mul_sin_eq_sqrt_mul_sub_mul_sub_mul_sub, Affine.Triangle.volume_eq_sqrt_mul_sub_mul_sub_mul_sub, Mathlib/Geometry/Euclidean/Volume/Triangle.lean:56–86"
    checked: original
    note: "앞의 것은 두 변의 길이의 곱과 끼인각의 사인으로 쓴 헤론의 공식이고, 뒤의 것은 삼각형의 넓이로 쓴 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점과 "한 직선 위에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 부호 있는 넓이 $\operatorname{sa}$는 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 삼각형의 넓이는 [[area-of-a-triangle|삼각형의 넓이]], 정삼각형은 [[isosceles-triangle|이등변삼각형과 정삼각형]], 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다.

평면의 점 $A$, $B$, $C$에 대하여 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$라 하자. 다음이 성립한다.

1. (**세 거리와 부호 있는 넓이**) 아무 세 점 $A$, $B$, $C$에서나
   $$
   \begin{aligned}
   &16\operatorname{sa}(A, B, C)^2 \\
   &\quad = 4b^2c^2 - (b^2 + c^2 - a^2)^2 \\
   &\quad = (a + b + c)(-a + b + c) \\
   &\qquad \cdot (a - b + c)(a + b - c) \\
   &\quad = 2(a^2b^2 + b^2c^2 + c^2a^2) \\
   &\qquad - (a^4 + b^4 + c^4)
   \end{aligned}
   $$
   이다. 세 점이 한 직선 위에 있는 것은 정확히 $a$, $b$, $c$ 가운데 하나가 나머지 둘의 합과 같을 때이다.

아래의 (2)–(5)에서 $ABC$는 삼각형, $S$는 그 넓이, $s = \dfrac{a + b + c}{2}$는 [[triangle-from-given-parts|반둘레]]이다.

2. (**헤론의 공식**)
   $$
   S = \sqrt{s(s - a)(s - b)(s - c)}
   $$
   이다.
3. (이등변삼각형과 정삼각형) $b = c$이면 $S = \dfrac{a}{4}\sqrt{4b^2 - a^2}$이고, $a = b = c$이면 $S = \dfrac{\sqrt{3}}{4}a^2$이다.
4. (**둘레가 같은 삼각형**)
   $$
   S \le \frac{s^2}{3\sqrt{3}}
   $$
   이고, 등호는 정확히 $ABC$가 정삼각형일 때 성립한다. 따라서 둘레가 같은 삼각형 가운데 넓이가 가장 큰 것은 정삼각형이고 그것뿐이다.
5. (**바이첸뵈크 부등식**, Weitzenböck's inequality)
   $$
   a^2 + b^2 + c^2 \ge 4\sqrt{3}\,S
   $$
   이고, 등호는 정확히 $ABC$가 정삼각형일 때 성립한다.
:::

:::english
Points of the plane and "collinear" are as in "Segments and Rays in the Plane", the signed area $\operatorname{sa}$ as in "Signed Area and the Two Sides of a Line", triangles as in "Barycentric Coordinates with Respect to a Triangle", the area of a triangle as in "The Area of a Triangle", equilateral triangles as in "Isosceles and Equilateral Triangles", and square roots as in "Existence of Square Roots".

For points $A$, $B$, $C$ of the plane let $a = |B - C|$, $b = |C - A|$, $c = |A - B|$. The following hold.

1. (**Three distances and the signed area**) For arbitrary points $A$, $B$, $C$
   $$
   \begin{aligned}
   &16\operatorname{sa}(A, B, C)^2 \\
   &\quad = 4b^2c^2 - (b^2 + c^2 - a^2)^2 \\
   &\quad = (a + b + c)(-a + b + c) \\
   &\qquad \cdot (a - b + c)(a + b - c) \\
   &\quad = 2(a^2b^2 + b^2c^2 + c^2a^2) \\
   &\qquad - (a^4 + b^4 + c^4).
   \end{aligned}
   $$
   The three points are collinear precisely when one of $a$, $b$, $c$ is the sum of the other two.

In (2)–(5) below, $ABC$ is a triangle, $S$ is its area and $s = \dfrac{a + b + c}{2}$ is its semiperimeter.

2. (**Heron's formula**)
   $$
   S = \sqrt{s(s - a)(s - b)(s - c)}.
   $$
3. (Isosceles and equilateral triangles) If $b = c$, then $S = \dfrac{a}{4}\sqrt{4b^2 - a^2}$; if $a = b = c$, then $S = \dfrac{\sqrt{3}}{4}a^2$.
4. (**Triangles with equal perimeter**)
   $$
   S \le \frac{s^2}{3\sqrt{3}},
   $$
   with equality precisely when $ABC$ is equilateral. Hence among triangles with the same perimeter the equilateral ones, and only they, have the largest area.
5. (**Weitzenböck's inequality**)
   $$
   a^2 + b^2 + c^2 \ge 4\sqrt{3}\,S,
   $$
   with equality precisely when $ABC$ is equilateral.
:::

## 직관

세 막대의 길이를 정하면 삼각형은 합동을 빼고 하나로 정해집니다. 그러면 넓이도 세 길이만으로 정해져야 합니다. 높이를 재지 않고 줄자로 세 변만 재어 땅의 넓이를 구하는 식이 헤론의 공식입니다.

네 인수의 뜻을 읽어 봅시다. $s - a$는 $\frac{1}{2}(b + c - a)$이고, 두 변의 합이 나머지 한 변보다 얼마나 긴지를 잰 것의 절반입니다. $b + c$가 $a$에 가까워지면 삼각형은 납작해지고 $s - a$가 $0$에 가까워지며, 넓이도 $0$에 가까워집니다. 셋 가운데 하나가 $0$이 되는 순간 세 점은 한 직선 위에 놓입니다.

둘레를 고정하면 $s$는 고정된 수이고, $s - a$, $s - b$, $s - c$는 합이 $s$인 세 양수입니다. 합이 정해진 세 양수의 곱은 셋이 같을 때 가장 큽니다. 그래서 같은 길이의 끈으로 삼각형을 두를 때 정삼각형이 가장 넓은 땅을 두릅니다.

## 증명

:::idea
$z = B - A$, $w = C - A$로 두면 $\operatorname{dot}(z, w)$는 세 거리로, $\operatorname{crs}(z, w)$는 부호 있는 넓이로 적힌다. 두 수의 제곱의 합이 $|z|^2|w|^2$이므로 넓이의 제곱이 세 거리의 식이 된다.
:::

:::hint[(4)]
$u = s - a$, $v = s - b$, $w = s - c$로 두면 $u + v + w = s$이다. $27uvw \le (u + v + w)^3$을 보여라.
:::

:::hint[(5)]
(1)의 마지막 식으로 $(a^2 + b^2 + c^2)^2 - 48S^2$을 셈하라.
:::

:::proof
아래에서 "꼴 (3)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 번호이다.

**1의 증명.** $z = B - A$, $w = C - A$로 두면 $|z| = c$, $|w| = b$, $|z - w| = a$이다. 꼴 (6)에 의해 $2\operatorname{dot}(z, w) = b^2 + c^2 - a^2$이고, 정의에 의해 $\operatorname{crs}(z, w) = 2\operatorname{sa}(A, B, C)$이다. 꼴 (3)의 $\operatorname{dot}(z, w)^2 + \operatorname{crs}(z, w)^2 = b^2c^2$에 $4$를 곱하여 정리하면 첫 등식이다. 제곱의 차를 두 번 인수분해하면
$$
\begin{aligned}
&4b^2c^2 - (b^2 + c^2 - a^2)^2 \\
&\quad = \bigl((b + c)^2 - a^2\bigr) \\
&\qquad \cdot \bigl(a^2 - (b - c)^2\bigr) \\
&\quad = (b + c + a)(b + c - a) \\
&\qquad \cdot (a - b + c)(a + b - c)
\end{aligned}
$$
이고, 이것이 둘째 등식이다. 셋째 등식은 $(b^2 + c^2 - a^2)^2 = a^4 + b^4 + c^4 + 2b^2c^2 - 2a^2b^2 - 2c^2a^2$에서 나온다.

세 점이 한 직선 위에 있는 것은 정확히 $\operatorname{sa}(A, B, C) = 0$일 때이다([[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 (3)). 이것은 네 인수 가운데 적어도 하나가 $0$이라는 말과 같다. $a + b + c = 0$이면 $0$ 이상인 세 수가 모두 $0$이므로 다른 인수도 $0$이다. 따라서 이것은 $-a + b + c$, $a - b + c$, $a + b - c$ 가운데 하나가 $0$이라는 말과 같다.

**2의 증명.** $a + b + c = 2s$, $-a + b + c = 2(s - a)$, $a - b + c = 2(s - b)$, $a + b - c = 2(s - c)$이므로 (1)에 의해 $S^2 = s(s - a)(s - b)(s - c)$이다. $S > 0$이므로 $S$는 오른쪽의 제곱근이다([[square-root-exists|제곱근의 존재]]의 (1)).

**3의 증명.** $b = c$이면 (1)의 첫 식은 $16S^2 = 4b^4 - (2b^2 - a^2)^2 = a^2(4b^2 - a^2)$이다. 왼쪽이 양수이므로 $4b^2 - a^2 > 0$이고, 제곱근을 취하면 첫 식을 얻는다. $a = b$이기도 하면 $\sqrt{3a^2} = \sqrt{3}\,a$이므로 둘째 식이다.

**4의 증명.** $u$, $v$, $w$가 양수이면
$$
\begin{aligned}
&(u + v + w)^3 - 27uvw \\
&\quad = \tfrac{1}{2}(u + v + w)\bigl((u - v)^2 \\
&\qquad\quad + (v - w)^2 + (w - u)^2\bigr) \\
&\qquad + 3\bigl(u(v - w)^2 \\
&\qquad\quad + v(w - u)^2 + w(u - v)^2\bigr)
\end{aligned}
$$
이다. 첫째 덩어리는 $u^3 + v^3 + w^3 - 3uvw$이고, 둘째 덩어리는 $u^2v$ 꼴의 여섯 항의 합에서 $6uvw$를 뺀 것의 세 배이므로, 왼쪽을 펼친 것과 같다. 오른쪽의 모든 항은 $0$ 이상이므로 $27uvw \le (u + v + w)^3$이다. 등호가 성립하면 $u + v + w > 0$이므로 첫째 덩어리에서 $u = v = w$이고, $u = v = w$이면 등호가 성립한다.

[[triangle-from-given-parts|주어진 변과 각으로 삼각형 정하기]]의 (5)에 의해 $u = s - a$, $v = s - b$, $w = s - c$는 양수이고, 합은 $3s - 2s = s$이다. (2)에 의해
$$
S^2 = s \cdot uvw \le s \cdot \frac{s^3}{27} = \frac{s^4}{27}
$$
이다. $S$와 $s^2$은 양수이고 $\sqrt{27} = 3\sqrt{3}$이므로 부등식을 얻는다. 등호는 정확히 $u = v = w$, 곧 $a = b = c$일 때 성립한다. 둘레가 같으면 $s$가 같고, 둘레가 $2s$인 정삼각형이 있으므로(변의 길이는 $\frac{2s}{3}$이다. 같은 항목의 (1)) 마지막 문장도 따라 나온다.

**5의 증명.** (1)의 마지막 식에서 $48S^2 = 6(a^2b^2 + b^2c^2 + c^2a^2) - 3(a^4 + b^4 + c^4)$이다. 따라서
$$
\begin{aligned}
&(a^2 + b^2 + c^2)^2 - 48S^2 \\
&\quad = 4(a^4 + b^4 + c^4) \\
&\qquad - 4(a^2b^2 + b^2c^2 + c^2a^2) \\
&\quad = 2\bigl((a^2 - b^2)^2 \\
&\qquad + (b^2 - c^2)^2 + (c^2 - a^2)^2\bigr)
\end{aligned}
$$
이고, 이것은 $0$ 이상이다. $a^2 + b^2 + c^2$과 $4\sqrt{3}\,S$는 양수이고 $(4\sqrt{3}\,S)^2 = 48S^2$이므로 부등식을 얻는다. 등호는 정확히 $a^2 = b^2 = c^2$, 곧 $a = b = c$일 때 성립한다.
:::

## 예시와 반례

:::example[변이 13, 14, 15인 삼각형]
$s = 21$이고 $s - a$, $s - b$, $s - c$는 $a = 15$, $b = 13$, $c = 14$일 때 $6$, $8$, $7$입니다. $21 \cdot 6 \cdot 8 \cdot 7 = 7056 = 84^2$이므로 넓이는 $84$이고, 좌표 $0$, $14$, $5 + 12i$로 셈한 값과 같습니다.

둘레가 같은 $42$인 정삼각형은 한 변이 $14$이고 넓이는 $49\sqrt{3}$으로 약 $84.87$입니다. $84$보다 조금 큽니다. 또 $15^2 + 13^2 + 14^2 = 590$이고 $4\sqrt{3} \cdot 84$는 약 $581.97$이어서 (5)와 맞습니다.
:::

:::example[변이 5, 5, 6인 삼각형과 5, 5, 8인 삼각형]
앞의 것은 $s = 8$이고 $8 \cdot 3 \cdot 3 \cdot 2 = 144$, 뒤의 것은 $s = 9$이고 $9 \cdot 4 \cdot 4 \cdot 1 = 144$입니다. 두 삼각형의 넓이는 모두 $12$입니다. 두 이등변삼각형은 모두 변이 $3$, $4$, $5$인 직각삼각형 둘을 붙인 모양입니다. 앞의 것은 길이 $4$인 변을 맞대고, 뒤의 것은 길이 $3$인 변을 맞댔습니다.
:::

:::counterexample[둘레가 더 길고 넓이가 더 작은 삼각형]
변이 $13$, $13$, $24$인 삼각형은 둘레가 $50$이고 넓이는 $\sqrt{25 \cdot 12 \cdot 12 \cdot 1} = 60$입니다. 변이 $13$, $14$, $15$인 삼각형은 둘레가 $42$로 더 짧지만 넓이는 $84$로 더 큽니다. (4)는 둘레가 넓이의 위쪽 한계만 정한다는 말입니다.
:::

:::counterexample[삼각형이 되지 않는 세 수]
$a = 3$, $b = 1$, $c = 1$이면 $s = \frac{5}{2}$이고 $s - a = -\frac{1}{2}$이므로 $s(s - a)(s - b)(s - c) = -\frac{45}{16}$입니다. 음수의 제곱근은 실수가 아닙니다. $3 > 1 + 1$이어서 변의 길이가 이 세 수인 삼각형은 없습니다.
:::

## 확인 질문

:::check[세 변의 길이가 모두 $k$배가 되면 헤론의 식은 어떻게 바뀌는가?]
$s$, $s - a$, $s - b$, $s - c$가 저마다 $k$배가 되므로 근호 안은 $k^4$배, 넓이는 $k^2$배가 됩니다. [[area-of-a-triangle|삼각형의 넓이]]의 (2)와 맞습니다.
:::

:::check[두 변의 길이가 $5$, $5$로 정해진 이등변삼각형의 넓이는 밑변의 길이가 얼마일 때 가장 큰가?]
밑변의 길이가 $5\sqrt{2}$일 때입니다. (3)에 의해 $16S^2 = a^2(100 - a^2) = 2500 - (a^2 - 50)^2$이므로 $a^2 = 50$일 때 $S = \frac{25}{2}$로 가장 큽니다. 이때 $a^2 = 5^2 + 5^2$이어서 직각이등변삼각형입니다. 정삼각형이 아닌 것은 (4)와 달리 둘레가 정해져 있지 않기 때문입니다.
:::
