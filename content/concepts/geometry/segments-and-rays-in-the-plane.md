---
title: 평면의 선분과 반직선
title_en: Segments and Rays in the Plane
aliases: [평면의 점, 두 점 사이의 거리, 선분, 사이에 있다, 반직선, 중점, 한 직선 위에 있다, segment, ray, half-line, between, midpoint, collinear points]
kind: definition
field: geometry
msc: ["51M04"]
level: undergrad
summary: "복소수를 평면의 점으로 보고 두 점의 거리, 선분, 반직선, 중점, '사이에 있다'와 '한 직선 위에 있다'를 식으로 정의한다. 선분 AB 는 |A − C| + |C − B| = |A − B| 인 점 C 전체와 같고, 한 직선 위의 서로 다른 세 점 가운데 정확히 하나가 다른 두 점 사이에 있다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, lines-and-circles-through-points, plane-dot-and-cross]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "1 Preliminaries, F Half-lines and segments, 1.12 Exercise, p.13; 2 Axioms, B Lines and half-lines, 2.3 Exercise, p.20, D A straight angle, p.20"
    checked: original
    note: "출처는 직선을 실수 직선과 등거리인 집합으로 정의하고, half-line 을 그 등거리사상으로 [0, ∞)에 대응하는 부분으로, segment 를 [PQ] = [PQ) ∩ [QP) 로 정의한다. 이 항목은 셋을 식 A + t(B − A)의 t 의 범위로 정의하고, 출처의 정의에 해당하는 등식을 (6)에서 보인다. (2)는 1.12, (4)의 앞부분은 2.3 이 연습문제로 묻는 것이다. '사이에 있다'는 2장 D절의 'lies between' 과 같이 두 끝점을 뺀다."
  - ref: petrunin-euclidean-plane
    loc: "4 Congruent triangles, D Side-side-side, 4.5 Corollary, p.33"
    checked: original
    note: "'If AB + BC = AC, then B ∈ [AC]' 는 (1)의 한 방향이다. 출처는 세 변의 길이가 같은 삼각형의 합동에서 이것을 얻고, 이 항목은 복소수의 삼각부등식의 등호 조건에서 얻는다. 같은 책 1장 E절(p.12)은 거꾸로, 한 직선 위의 세 점에서 AC 가 AB 와 BC 보다 작지 않으면 AC = AB + BC 라고 적는다."
  - ref: planetmath-geometry
    loc: "collinear, 51-00-Collinear.tex:30; midpoint, 51-00-Midpoint.tex:26, 52; coordinates of midpoint, 51N20-CoordinatesOfMidpoint.tex:49–55; ray, 51G05-Ray.tex:54–57, 72–82"
    checked: original
    note: "collinear 는 점들이 모두 한 직선 위에 있는 것으로 정의한다. 중점을 두 끝점에서 거리가 같은 선분의 점으로 정의하고, 다른 항목에서 그 좌표가 두 끝점의 좌표의 평균임을 보인다. (3)이 그 두 말을 잇는다. ray 항목은 직선의 매개변수를 t ≥ 0 으로 제한한 것을 closed ray 라 하고, 두 반직선의 교집합이 선분이라는 것과 한 점이 두 점 사이에 있는 것이 두 점이 맞은편 반직선에 있는 것과 같다는 것을 성질로 적는다. (6)과 (7)의 내용이다."
  - ref: scheer-feuerbach
    loc: "2 Vector Formalism, Theorem 1, p.2"
    checked: original
    note: "변 위의 점 X 에서 X − B = t(C − B)인 t 가 |BX|/a 라는 것을 보인다. (1)의 끝 문장과 같은 계산이다."
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, B Perpendicular bisector, p.37; 힌트 1.10, p.179"
    checked: original
    note: "5장 B절은 선분 [AB]의 중점 M 을 두 끝점 사이에 있고 AM = MB 인 점으로 적는다. (3)이 이 말과 (A + B)/2 가 같은 점이라는 것이다. 힌트 1.10 은 한 직선 위의 세 점에서는 세 삼각부등식 가운데 하나가 등식이 된다고 적는다. (1)의 한 방향이다."
  - ref: mathlib4-euclidean-geometry
    loc: "EuclideanGeometry.angle_eq_pi_iff_sbtw, dist_eq_add_dist_iff_angle_eq_pi, Mathlib/Geometry/Euclidean/Angle/Unoriented/Affine.lean:290, 218"
    checked: original
    note: "가운데 점에서 본 각이 π 인 것이 그 점이 두 점 사이에 있는 것과 같고, 거리의 합의 등식과도 같다는 정리이다. 둘을 이으면 (1)의 첫 문장에서 C 가 끝점이 아닌 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이 강의에서 **평면의 점**은 복소수이다. 점은 대문자 $A$, $B$, $P$, $X$ 등으로 쓴다. 두 점 $A$, $B$의 **거리**는 복소수 $A - B$의 [[modulus-of-complex-number|절댓값]] $|A - B|$이다. $A \ne B$일 때 $A$, $B$를 지나는 직선, 곧 $A + t(B - A)$ ($t$는 실수) 꼴의 점 전체는 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 것이고, 이것을 **직선 $AB$**라 한다. 직선 $AB$의 점마다 이 꼴로 쓰는 실수 $t$는 하나뿐이다(같은 항목의 (1)). $\operatorname{dot}$과 $\operatorname{crs}$는 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 것이다.

**정의.** $A$, $B$가 평면의 점이라 하자.

- $0 \le t \le 1$인 실수 $t$로 $A + t(B - A)$라고 쓸 수 있는 점 전체의 집합을 **선분 $AB$**(segment)라 하고, $A$와 $B$를 그 **끝점**이라 한다. $A = B$이면 선분 $AB$는 점 $A$ 하나로 된 집합이다.
- 점 $C$가 선분 $AB$에 속하고 $C \ne A$, $C \ne B$이면 $C$가 $A$와 $B$ **사이에 있다**(between)고 한다. $A = B$이면 그런 점은 없고, $A \ne B$이면 그런 점은 $0 < t < 1$일 때의 $A + t(B - A)$들이다.
- $A \ne B$일 때 $0 \le t$인 실수 $t$로 $A + t(B - A)$라고 쓸 수 있는 점 전체의 집합을 **반직선 $AB$**(ray)라 하고, $A$를 그 **시작점**이라 한다. 직선 $AB$에 속하고 $t \le 0$인 점 전체, 곧 $2A - B$를 $B^{*}$라 할 때의 반직선 $AB^{*}$를 반직선 $AB$의 **맞은편 반직선**(opposite ray)이라 한다.
- 점 $(A + B)/2$를 $A$와 $B$의 **중점**(midpoint)이라 한다.
- 몇 개의 점이 **한 직선 위에 있다**(collinear)는 것은 그 점들을 모두 원소로 갖는 직선이 있다는 뜻이다. 점이 겹쳐도 된다.

다음이 성립한다. $A$, $B$, $B'$, $C$는 평면의 점이다.

1. (**선분과 거리의 합**) $|A - C| + |C - B| = |A - B|$인 것은 정확히 $C$가 선분 $AB$에 속할 때이다. $0 \le t \le 1$이고 $C = A + t(B - A)$이면 $|A - C| = t|A - B|$이고 $|C - B| = (1 - t)|A - B|$이다. 따라서 $A \ne B$이고 $C$가 선분 $AB$에 속하면 $t = |A - C|/|A - B|$이다.
2. (반직선 위에서 거리로 점 잡기) $A \ne B$이고 $r$이 $0$ 이상인 실수이면, 반직선 $AB$의 점 $X$ 가운데 $|X - A| = r$인 것은 정확히 하나 있다.
3. (중점) $A \ne B$이면, 직선 $AB$의 점 가운데 $A$와 $B$에서 같은 거리에 있는 것은 중점 $(A + B)/2$ 하나뿐이다. 중점은 $A$와 $B$ 사이에 있고, 두 점까지의 거리는 $|A - B|/2$이다.
4. (같은 반직선) $A \ne B$이고 $A \ne B'$이면, 다음 네 말은 서로 동치이다. 반직선 $AB$와 반직선 $AB'$이 같다. $B'$이 반직선 $AB$에 속한다. $B' - A = s(B - A)$인 양의 실수 $s$가 있다. $\operatorname{crs}(B - A, B' - A) = 0$이고 $\operatorname{dot}(B - A, B' - A) > 0$이다.
5. (**사이에 있는 점은 하나**) $A$, $B$, $C$가 서로 다르고 한 직선 위에 있으면, 셋 가운데 정확히 하나가 다른 두 점 사이에 있다.
6. (선분, 반직선, 직선) $A \ne B$라 하자.
   - (i) 선분 $AB$와 선분 $BA$는 같고, 이것은 반직선 $AB$와 반직선 $BA$의 교집합이다.
   - (ii) 직선 $AB$는 반직선 $AB$와 그 맞은편 반직선의 합집합이고, 두 반직선에 함께 속하는 점은 $A$뿐이다.
7. ($C$에서 본 두 점)
   - (i) $C$가 선분 $AB$에 속하는 것은 정확히 $\operatorname{crs}(A - C, B - C) = 0$이고 $\operatorname{dot}(A - C, B - C) \le 0$일 때이다.
   - (ii) $C$가 $A$와 $B$ 사이에 있는 것은 정확히 $\operatorname{crs}(A - C, B - C) = 0$이고 $\operatorname{dot}(A - C, B - C) < 0$일 때이고, 정확히 $A \ne C$이고 $B - C = -\lambda(A - C)$인 양의 실수 $\lambda$가 있을 때이다. 이때 $\lambda = |B - C|/|A - C|$이다.
:::

:::english
In this course a **point of the plane** is a complex number. Points are written with capital letters $A$, $B$, $P$, $X$ and so on. The **distance** between two points $A$, $B$ is the modulus $|A - B|$ of the complex number $A - B$ as in "Modulus of a Complex Number". For $A \ne B$ the line through $A$ and $B$, that is, the set of all points of the form $A + t(B - A)$ with $t$ real, is as in "Lines and Circles Through Two Points"; it is called the **line $AB$**. For each point of the line $AB$ there is only one real number $t$ writing it in this form (item (1) of the same entry). $\operatorname{dot}$ and $\operatorname{crs}$ are as in "The Dot and Cross Forms of Two Complex Numbers".

**Definitions.** Let $A$, $B$ be points of the plane.

- The set of all points that can be written as $A + t(B - A)$ with a real number $t$, $0 \le t \le 1$, is called the **segment $AB$**, and $A$, $B$ are its **endpoints**. If $A = B$, the segment $AB$ is the set consisting of the single point $A$.
- If a point $C$ belongs to the segment $AB$ and $C \ne A$, $C \ne B$, we say that $C$ is **between** $A$ and $B$. If $A = B$ there is no such point, and if $A \ne B$ these are the points $A + t(B - A)$ with $0 < t < 1$.
- For $A \ne B$ the set of all points that can be written as $A + t(B - A)$ with a real number $t$, $0 \le t$, is called the **ray $AB$**, and $A$ is its **starting point**. The set of the points of the line $AB$ with $t \le 0$, that is, the ray $AB^{*}$ where $B^{*} = 2A - B$, is called the **opposite ray** of the ray $AB$.
- The point $(A + B)/2$ is called the **midpoint** of $A$ and $B$.
- Several points are **collinear** if there is a line having all of them as elements. The points may coincide.

The following hold, where $A$, $B$, $B'$, $C$ are points of the plane.

1. (**Segments and sums of distances**) $|A - C| + |C - B| = |A - B|$ exactly when $C$ belongs to the segment $AB$. If $0 \le t \le 1$ and $C = A + t(B - A)$, then $|A - C| = t|A - B|$ and $|C - B| = (1 - t)|A - B|$. Hence if $A \ne B$ and $C$ belongs to the segment $AB$, then $t = |A - C|/|A - B|$.
2. (Marking off a distance on a ray) If $A \ne B$ and $r$ is a real number with $r \ge 0$, there is exactly one point $X$ of the ray $AB$ with $|X - A| = r$.
3. (Midpoint) If $A \ne B$, the midpoint $(A + B)/2$ is the only point of the line $AB$ at equal distances from $A$ and $B$. It is between $A$ and $B$, and its distance to each of the two points is $|A - B|/2$.
4. (Equal rays) If $A \ne B$ and $A \ne B'$, the following four statements are equivalent. The rays $AB$ and $AB'$ are equal. $B'$ belongs to the ray $AB$. There is a positive real number $s$ with $B' - A = s(B - A)$. $\operatorname{crs}(B - A, B' - A) = 0$ and $\operatorname{dot}(B - A, B' - A) > 0$.
5. (**Exactly one point is between**) If $A$, $B$, $C$ are distinct and collinear, exactly one of them is between the other two.
6. (Segments, rays and lines) Let $A \ne B$.
   - (i) The segments $AB$ and $BA$ are equal, and they are the intersection of the rays $AB$ and $BA$.
   - (ii) The line $AB$ is the union of the ray $AB$ and its opposite ray, and $A$ is the only point belonging to both rays.
7. (Two points seen from $C$)
   - (i) $C$ belongs to the segment $AB$ exactly when $\operatorname{crs}(A - C, B - C) = 0$ and $\operatorname{dot}(A - C, B - C) \le 0$.
   - (ii) $C$ is between $A$ and $B$ exactly when $\operatorname{crs}(A - C, B - C) = 0$ and $\operatorname{dot}(A - C, B - C) < 0$, and exactly when $A \ne C$ and there is a positive real number $\lambda$ with $B - C = -\lambda(A - C)$. In that case $\lambda = |B - C|/|A - C|$.
:::

## 직관

점 $A$에서 출발해 $B$ 쪽으로 걸어간다고 합시다. $t$는 걸은 거리를 $A$와 $B$의 거리로 나눈 값입니다. $t = 0$이면 $A$에, $t = 1$이면 $B$에, $t = \tfrac{1}{2}$이면 한가운데에 있습니다. $t$가 $0$과 $1$ 사이에서만 움직이면 선분이 되고, $B$를 지나 끝없이 가도 되면 반직선이, 뒤로 가도 되면 직선이 됩니다.

$C$를 거쳐 $A$에서 $B$로 가면 대개 돌아가는 길이 됩니다. (1)은 돌아가지 않는 때가 $C$가 선분 $AB$ 위에 있을 때뿐이라는 말입니다. 학교에서 배우는 "삼각형의 두 변의 길이의 합은 나머지 한 변보다 크다"에서 등호가 되는 경우를 따로 본 것입니다. 그래서 선분은 식 $A + t(B - A)$를 쓰지 않고 거리만으로도 알아볼 수 있습니다.

(7)은 선 자리를 $C$로 옮긴 말입니다. $C$에 서서 $A$와 $B$를 바라볼 때 두 점이 정반대 쪽에 보이면 $C$는 둘 사이에 있습니다. 정반대 쪽이라는 것을 $\operatorname{crs} = 0$(같은 직선 방향)과 $\operatorname{dot} < 0$(서로 반대쪽)으로 적었습니다.

## 증명

:::idea
직선 $AB$의 점을 실수 $t$ 하나로 적으면 자리에 관한 말은 모두 $t$에 관한 부등식이 된다. (1)만은 $C$가 직선 $AB$ 위에 있다는 것부터 알아내야 하므로, 복소수의 삼각부등식에서 등호가 되는 조건을 쓴다.
:::

:::hint[(1)]
$z = A - C$, $w = C - B$로 두면 $z + w = A - B$이다. $|z + w| = |z| + |w|$는 언제 성립하는가?
:::

:::hint[(5)]
세 점을 지나는 직선에서 세 점을 실수 셋으로 적는다. 서로 다른 세 실수 가운데 가운데 것은 몇 개인가?
:::

:::proof
**1의 증명.** $C = A + t(B - A)$이고 $0 \le t \le 1$이면 $A - C = -t(B - A)$이고 $C - B = -(1 - t)(B - A)$이다. $t$와 $1 - t$는 $0$ 이상이므로 $|A - C| = t|A - B|$, $|C - B| = (1 - t)|A - B|$이고([[modulus-of-complex-number|복소수의 절댓값]]의 (5)), 둘을 더하면 $|A - B|$이다. $A \ne B$이면 $|A - B| > 0$으로 나누어 $t$를 얻는다.

거꾸로 $|A - C| + |C - B| = |A - B|$라 하자. $z = A - C$, $w = C - B$로 두면 $|z| + |w| = |z + w|$이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (3)에 의해 $w = 0$이거나, $z = cw$이고 $0 \le c$인 실수 $c$가 있다. $w = 0$이면 $C = B$이고 이것은 $t = 1$일 때의 점이다. $z = cw$이면 $A - C = c(C - B)$이므로 $(1 + c)C = A + cB$이고
$$
C = A + \frac{c}{1 + c}(B - A)
$$
이다. $0 \le c$이므로 $0 \le c/(1 + c) < 1$이고, $C$는 선분 $AB$에 속한다. 이 논의에서 $A = B$여도 된다.

**2의 증명.** $X = A + t(B - A)$이고 $0 \le t$이면 $|X - A| = t|B - A|$이다. $|B - A| > 0$이므로 이 값이 $r$인 것은 정확히 $t = r/|B - A|$일 때이고, 이 $t$는 $0$ 이상이다.

**3의 증명.** $X = A + t(B - A)$이면 $|X - A| = |t||B - A|$이고 $|X - B| = |1 - t||B - A|$이다. $|B - A| > 0$이므로 두 거리가 같은 것은 정확히 $|t| = |1 - t|$일 때이다. 양변은 $0$ 이상이므로 이것은 $t^2 = (1 - t)^2$과 같고, 정리하면 $t = \tfrac{1}{2}$이다. 이때 $X = (A + B)/2$이고, $0 < \tfrac{1}{2} < 1$이므로 $X$는 $A$와 $B$ 사이에 있으며, 두 거리는 $|A - B|/2$이다.

**4의 증명.** 첫째 말에서 둘째 말: $B'$은 반직선 $AB'$에 속하므로($t = 1$) 반직선 $AB$에 속한다. 둘째에서 셋째: $B' - A = s(B - A)$이고 $0 \le s$인데 $B' \ne A$이므로 $s \ne 0$이다. 셋째에서 첫째: $A + t(B' - A) = A + ts(B - A)$이고, $t$가 $0$ 이상인 실수 전체를 지나면 $ts$도 그렇다($s > 0$이므로 $t = (ts)/s$이다). 셋째와 넷째가 같다는 것은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 (5)의 (i)을 $z = B - A \ne 0$에 쓴 것이다.

**5의 증명.** 세 점을 원소로 갖는 직선을 $PQ$라 하고 $v = Q - P$라 하면, $A = P + av$, $B = P + bv$, $C = P + cv$인 실수 $a$, $b$, $c$가 있다. 세 점이 서로 다르므로 $a$, $b$, $c$도 서로 다르다. $B - A = (b - a)v$이고 $C - A = (c - a)v$이므로
$$
C = A + t(B - A), \qquad t = \frac{c - a}{b - a}
$$
이다. $a < b$이면 $0 < t < 1$은 $a < c < b$와 같고, $b < a$이면 $b < c < a$와 같다. 곧 $C$가 $A$와 $B$ 사이에 있는 것은 정확히 실수 $c$가 $a$와 $b$ 사이에 있을 때이다. 글자를 바꾸어도 같다. 서로 다른 세 실수 가운데 다른 둘 사이에 있는 것은 정확히 하나이다.

**6의 증명.** (i) $A + t(B - A) = B + (1 - t)(A - B)$이다. $0 \le t \le 1$인 것은 $0 \le 1 - t \le 1$인 것과 같으므로 두 선분은 같다. 직선 $AB$의 점 $A + t(B - A)$가 반직선 $AB$에 속하는 것은 $0 \le t$인 것과, 반직선 $BA$에 속하는 것은 $0 \le 1 - t$인 것과 같다($t$가 하나뿐이므로). 둘을 합치면 $0 \le t \le 1$이다.

(ii) $B^{*} - A = -(B - A)$이므로 반직선 $AB^{*}$는 $t \le 0$일 때의 점 $A + t(B - A)$ 전체이다. 모든 실수 $t$는 $0 \le t$이거나 $t \le 0$이고, 둘 다인 것은 $t = 0$뿐이다.

**7의 증명.** (ii)를 먼저 보인다. $C$가 $A$와 $B$ 사이에 있으면 $A \ne B$이고 $C = A + t(B - A)$, $0 < t < 1$이다. $A - C = -t(B - A)$이고 $B - C = (1 - t)(B - A)$이므로 $A \ne C$이고 $B - C = -\lambda(A - C)$, $\lambda = (1 - t)/t > 0$이다. 거꾸로 $A \ne C$이고 $B - C = -\lambda(A - C)$, $\lambda > 0$이면 $(1 + \lambda)C = \lambda A + B$이므로 $C = A + t(B - A)$이고 $t = 1/(1 + \lambda)$은 $0$과 $1$ 사이에 있다. $A \ne C$이므로 $C \ne A$이고, $B - C = -\lambda(A - C) \ne 0$이므로 $C \ne B$이다. 절댓값을 취하면 $|B - C| = \lambda|A - C|$이다.

$\operatorname{dot}(A - C, B - C) < 0$이면 $A - C \ne 0$이다. 따라서 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 (5)의 (i)을 $z = A - C$에 쓰면, $\operatorname{crs} = 0$이고 $\operatorname{dot} < 0$인 것은 정확히 $A \ne C$이고 $B - C = -\lambda(A - C)$인 $\lambda > 0$이 있을 때이다.

(i) $C = A$이거나 $C = B$이면 $C$는 선분 $AB$에 속하고, $A - C$와 $B - C$ 가운데 하나가 $0$이므로 $\operatorname{crs}$와 $\operatorname{dot}$은 모두 $0$이다. $C \ne A$이고 $C \ne B$라 하자. $\operatorname{crs}(A - C, B - C) = 0$이면 $\operatorname{dot}(A - C, B - C) \ne 0$이다(둘 다 $0$이면 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 (5)의 (iii)에 의해 $B = C$가 된다). 그러므로 이 경우 (i)의 조건은 (ii)의 조건과 같고, $C$가 선분 $AB$에 속하는 것은 $C$가 $A$와 $B$ 사이에 있는 것과 같다.
:::

## 예시와 반례

:::example[선분 위의 점 5]
$A = 0$, $B = 14$라 합시다. 점 $5$는 $t = \tfrac{5}{14}$일 때의 점이므로 두 점 사이에 있습니다. 거리로 보아도 $|0 - 5| + |5 - 14| = 5 + 9 = 14 = |0 - 14|$입니다. 중점은 $7$입니다. 점 $-3$은 직선 $AB$ 위에 있지만 $t = -\tfrac{3}{14} < 0$이므로 반직선 $AB$에 속하지 않고, $|0 + 3| + |-3 - 14| = 3 + 17 = 20 > 14$입니다.
:::

:::example[기울어진 선분]
$B = 14$, $C = 5 + 12i$라 합시다. $|B - C| = |9 - 12i| = \sqrt{81 + 144} = 15$입니다. 반직선 $BC$ 위에서 $B$까지의 거리가 $5$인 점은 $t = \tfrac{5}{15} = \tfrac{1}{3}$일 때의
$$
14 + \tfrac{1}{3}(-9 + 12i) = 11 + 4i
$$
입니다. $B$와 $C$의 중점은 $\tfrac{19}{2} + 6i$이고, 두 점까지의 거리는 $\tfrac{15}{2}$입니다.
:::

:::example[점이 겹칠 때]
$A = B$이면 선분 $AB$는 $\{A\}$입니다. (1)의 조건 $|A - C| + |C - A| = 0$도 $C = A$일 때만 성립합니다. $A = B$이면 직선 $AB$와 반직선 $AB$는 정의하지 않습니다. 하지만 "한 직선 위에 있다"는 말은 점이 겹쳐도 쓸 수 있습니다. 점이 둘뿐이면 겹쳤든 아니든 언제나 한 직선 위에 있습니다.
:::

:::counterexample[직선 바깥의 두 점에서 같은 거리에 있는 점]
(3)에서 "직선 $AB$의 점 가운데"를 빼면 중점 하나로 정해지지 않습니다. $A = 0$, $B = 14$일 때 점 $7 + 24i$는 $|7 + 24i| = 25$이고 $|7 + 24i - 14| = |-7 + 24i| = 25$이므로 두 점에서 같은 거리에 있지만 중점이 아닙니다.
:::

:::counterexample[행렬식 꼴만 0 인 경우]
$A = 1$, $B = 2$, $C = 0$이면 $\operatorname{crs}(A - C, B - C) = 0$이지만 $\operatorname{dot}(A - C, B - C) = 2 > 0$입니다. $C$는 직선 $AB$ 위에 있으나 $A$와 $B$ 사이에 있지 않습니다. (7)에서 $\operatorname{dot}$의 부호를 함께 보아야 하는 까닭입니다.
:::

## 확인 질문

:::check[$A$, $B$, $C$가 서로 다른 점이고 $|A - B| = 10$, $|B - C| = 4$, $|A - C| = 6$이면 세 점은 어떤 자리에 있는가?]
$|A - C| + |C - B| = 6 + 4 = 10 = |A - B|$이므로 (1)에 의해 $C$는 선분 $AB$에 속하고, $A$, $B$와 다르므로 둘 사이에 있습니다. 특히 세 점은 한 직선 위에 있습니다.
:::

:::check[$C$가 $A$와 $B$ 사이에 있을 때 반직선 $AC$와 반직선 $AB$는 같은가? 반직선 $CA$와 반직선 $CB$는 어떤가?]
앞의 둘은 같습니다. $C - A = t(B - A)$이고 $t > 0$이므로 (4)를 쓸 수 있습니다. 뒤의 둘은 서로 맞은편 반직선입니다. (7)의 (ii)에 의해 $B - C = -\lambda(A - C)$, $\lambda > 0$이므로 $B$는 반직선 $CA$의 맞은편 반직선에 속하고, 시작점이 같은 그 반직선은 (4)에 의해 반직선 $CB$와 같습니다.
:::
