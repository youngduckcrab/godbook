---
title: 등거리사상을 쓰는 예
title_en: Examples with Plane Isometries
aliases: [회전으로 푸는 문제, 보물섬 문제, 두 정삼각형과 회전, 등거리사상의 종류 알아내기, treasure island problem, problems solved by rotations]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "식으로 주어진 등거리사상이 회전인지, 반사인지, 미끄럼 반사인지 계산으로 알아내고 그 중심과 축을 구한다. 두 직각 회전의 합성이 점대칭이라는 것과 그것으로 푸는 보물섬 문제, 회전으로 나타낸 정삼각형, 한 꼭짓점을 함께 쓰는 두 정삼각형에서 길이가 같은 두 선분을 다룬다."
requires: [real-number-arithmetic, order-properties-of-reals, function-composition, complex-field, complex-conjugate, polar-form, periodicity-of-trigonometric-functions, segments-and-rays-in-the-plane, plane-dot-and-cross, equations-of-a-line-in-the-plane, directed-angle, angle-in-the-plane, isometries-of-the-plane, reflection-in-a-line, rotations-and-translations-of-the-plane, classification-of-plane-isometries, triangle-congruence, isosceles-triangle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "18 Complex coordinates, F The method of complex coordinates, 18.7 Problem, p.150–151"
    checked: original
    note: "18.7 은 직각이등변삼각형 OPV 와 OQW 에서 M 이 [VW]의 중점이면 PMQ 도 직각이등변삼각형임을 복소수의 계산으로 보이는 문제이다. (2)와 (3)의 계산과 같은 방법을 쓴다."
  - ref: planetmath-geometry
    loc: "equilateral triangle, 51-00-EquilateralTriangle.tex:34–61"
    checked: original
    note: "세 변이 합동인 삼각형을 정삼각형으로 정의하고 높이와 넓이의 식을 적는다. (4)의 정삼각형은 같은 뜻이다."
  - ref: petrunin-euclidean-plane
    loc: "4 Congruent triangles, C Isosceles triangles, 4.3 Exercise, p.32; 5 Perpendicular lines, E Direct and indirect motions, p.41"
    checked: original
    note: "4.3 은 정삼각형의 세 각이 같다는 연습문제이다. (4)의 회전각 π/3 이 그 각이다. 5장 E절은 두 direct motion 의 합성이 direct 라고 적고, (2)의 두 회전의 합성이 그런 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 중점은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 직선의 방향은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], 반사 $\operatorname{Ref}_\ell$은 [[reflection-in-a-line|직선에 대한 반사]], 평행이동 $\operatorname{trs}_v$와 회전 $\operatorname{turn}_{P,\theta}$, 점대칭은 [[rotations-and-translations-of-the-plane|회전과 평행이동]], 미끄럼 반사와 축은 [[classification-of-plane-isometries|평면의 등거리사상의 분류]], 정삼각형은 [[isosceles-triangle|이등변삼각형과 정삼각형]]의 것이다. 합성 $f \circ g$는 $g$를 먼저 한다.

다음이 성립한다. $A$, $B$, $C$, $Z$는 평면의 점이다.

1. (**종류 알아내기**) $u = \dfrac{3 + 4i}{5}$라 하면 $u \in \mathbb{T}$이다. 모든 점 $Z$에서 다음 식으로 정한 세 사상은 평면의 등거리사상이다.
   - (i) $f_1(Z) = uZ + 4$는 $2 + 4i$를 중심으로 하고 $u$의 편각을 회전각으로 하는 회전이다.
   - (ii) $f_2(Z) = u\overline{Z} + 10$은 미끄럼 반사이다. 축은 $5$를 지나고 방향이 $2 + i$인 직선이고, 축을 따라 $8 + 4i$만큼 민다.
   - (iii) $f_3(Z) = u\overline{Z} + 2 - 4i$는 $1 - 2i$를 지나고 방향이 $2 + i$인 직선에 대한 반사이다.
2. (**두 직각 회전**) $\operatorname{turn}_{B,\pi/2} \circ \operatorname{turn}_{A,\pi/2}$는 점
   $$
   \frac{A + B}{2} + i\,\frac{A - B}{2}
   $$
   에 대한 점대칭이다.
3. (**보물섬 문제**) $C$를 $A$ 둘레로 $\pi/2$만큼 돌린 점을 $P$, $B$ 둘레로 $-\pi/2$만큼 돌린 점을 $Q$라 하자. $P$와 $Q$의 중점은
   $$
   \frac{A + B}{2} + i\,\frac{B - A}{2}
   $$
   이고, 이 점은 $C$와 상관이 없다.
4. (**회전으로 적은 정삼각형**) $A \ne B$라 하자. $ABC$가 정삼각형인 것은 정확히 $C = \operatorname{turn}_{A,\pi/3}(B)$이거나 $C = \operatorname{turn}_{A,-\pi/3}(B)$일 때이다. 따라서 $A$와 $B$를 꼭짓점으로 갖는 정삼각형의 나머지 꼭짓점은 정확히 두 점이다.
5. (**꼭짓점을 함께 쓰는 두 정삼각형**) $A$, $B$가 $C$와 다르다고 하고
   $$
   \begin{aligned}
   D &= \operatorname{turn}_{C,-\pi/3}(A), \\
   E &= \operatorname{turn}_{C,\pi/3}(B)
   \end{aligned}
   $$
   라 하자. $A - E = \exp(i\pi/3)(D - B)$이고, 따라서 $|A - E| = |D - B|$이다.
:::

:::english
Points of the plane and midpoints are as in "Segments and Rays in the Plane", directions of a line as in "Three Equations of a Line", reflections $\operatorname{Ref}_\ell$ as in "Reflection in a Line", translations $\operatorname{trs}_v$, rotations $\operatorname{turn}_{P,\theta}$ and point reflections as in "Rotations and Translations of the Plane", glide reflections and axes as in "Classification of the Isometries of the Plane", and equilateral triangles as in "Isosceles and Equilateral Triangles". The composite $f \circ g$ means $g$ first.

The following hold. $A$, $B$, $C$, $Z$ are points of the plane.

1. (**Recognizing the kind**) Put $u = \dfrac{3 + 4i}{5}$. Then $u \in \mathbb{T}$. The three maps given for every point $Z$ by the following formulas are isometries of the plane.
   - (i) $f_1(Z) = uZ + 4$ is the rotation with centre $2 + 4i$ and angle an argument of $u$.
   - (ii) $f_2(Z) = u\overline{Z} + 10$ is a glide reflection. Its axis is the line through $5$ with direction $2 + i$, and it moves by $8 + 4i$ along the axis.
   - (iii) $f_3(Z) = u\overline{Z} + 2 - 4i$ is the reflection in the line through $1 - 2i$ with direction $2 + i$.
2. (**Two quarter turns**) $\operatorname{turn}_{B,\pi/2} \circ \operatorname{turn}_{A,\pi/2}$ is the point reflection in
   $$
   \frac{A + B}{2} + i\,\frac{A - B}{2}.
   $$
3. (**The treasure island problem**) Let $P$ be the point obtained by turning $C$ about $A$ by $\pi/2$, and $Q$ the point obtained by turning $C$ about $B$ by $-\pi/2$. The midpoint of $P$ and $Q$ is
   $$
   \frac{A + B}{2} + i\,\frac{B - A}{2},
   $$
   which does not depend on $C$.
4. (**Equilateral triangles by rotations**) Let $A \ne B$. Then $ABC$ is an equilateral triangle precisely when $C = \operatorname{turn}_{A,\pi/3}(B)$ or $C = \operatorname{turn}_{A,-\pi/3}(B)$. Hence the remaining vertex of an equilateral triangle with vertices $A$ and $B$ is one of exactly two points.
5. (**Two equilateral triangles sharing a vertex**) Let $A$ and $B$ be different from $C$, and put
   $$
   \begin{aligned}
   D &= \operatorname{turn}_{C,-\pi/3}(A), \\
   E &= \operatorname{turn}_{C,\pi/3}(B).
   \end{aligned}
   $$
   Then $A - E = \exp(i\pi/3)(D - B)$, and hence $|A - E| = |D - B|$.
:::

## 직관

보물 지도에 이렇게 적혀 있습니다. "교수대에서 참나무까지 걸어가 오른쪽으로 직각을 돌아 같은 거리를 걷고 말뚝을 박아라. 다시 교수대에서 소나무까지 걸어가 이번에는 왼쪽으로 직각을 돌아 같은 거리를 걷고 말뚝을 박아라. 보물은 두 말뚝의 한가운데에 있다." 참나무가 $A$, 소나무가 $B$, 교수대가 $C$이고 말뚝이 $P$와 $Q$입니다. 섬에 가 보니 두 나무는 있는데 교수대가 없습니다. (3)에 따르면 걱정할 것이 없습니다. 교수대가 어디에 있었든 한가운데는 같은 점이므로, 아무 데서나 시작하면 됩니다. 교수대 자리 $C$에 $i$를 곱한 것과 $-i$를 곱한 것이 더해져 지워지기 때문입니다.

(5)는 회전 하나를 찾으면 끝나는 문제입니다. $C$ 둘레로 60도 돌리면 $D$는 $A$로, $B$는 $E$로 갑니다. 그러니 선분 $DB$가 통째로 선분 $AE$로 돌아갑니다. 길이를 따로 재지 않아도 같습니다. 이런 식으로 "어떤 사상이 한 도형을 다른 도형으로 옮기는가"를 먼저 묻는 것이 등거리사상을 쓰는 방법입니다.

## 증명

:::idea
사상의 식을 적고 정리된 분류에 맞춘다. (2)와 (3)은 $i \cdot i = -1$과 $i + (-i) = 0$이 전부이고, (5)는 한 회전이 두 점을 함께 옮긴다는 것이다.
:::

:::hint[(1)의 (i)]
중심은 $v/(1 - u)$이다. 분모와 분자에 $5$를 곱하고 시작하라.
:::

:::hint[(4)]
정삼각형이면 $\angle_A(B, C) = \pi/3$이다. 이 각은 방향각으로 두 가지일 수 있다.
:::

:::proof
아래에서 "회전 (1)" 등은 [[rotations-and-translations-of-the-plane|회전과 평행이동]], "분류 (1)" 등은 [[classification-of-plane-isometries|평면의 등거리사상의 분류]]의 번호이다.

**1의 증명.** $3^2 + 4^2 = 5^2$이므로 $|u| = 1$이고, 세 사상은 [[isometries-of-the-plane|평면의 등거리사상]]의 (1)의 꼴이다. $(2 + i)^2 = 3 + 4i$이고 $(2 + i)(2 - i) = 5$이므로 $\frac{2 + i}{2 - i} = u$이다. 곧 방향이 $2 + i$인 직선의 방향수는 $u$이다.

(i) $u \ne 1$이므로 회전 (1)에 의해 $f_1$은 회전이고 중심은
$$
\begin{aligned}
\frac{4}{1 - u} &= \frac{20}{2 - 4i} \\
&= \frac{20(2 + 4i)}{20} = 2 + 4i
\end{aligned}
$$
이다.

(ii) 분류 (1)의 수는 $c = 5$이고 $t = \tfrac{1}{2}(10 + 10u) = 5 + 3 + 4i = 8 + 4i$이다. $t \ne 0$이므로 $f_2$는 미끄럼 반사이다.

(iii) $c = 1 - 2i$이다. $u\,\overline{(2 - 4i)} = \tfrac{1}{5}(3 + 4i)(2 + 4i) = \tfrac{1}{5}(-10 + 20i) = -2 + 4i$이므로 $t = 0$이고 $f_3$은 반사이다.

**2의 증명.** $\exp(i\pi/2) = i$이므로
$$
\begin{aligned}
&B + i\bigl(A + i(Z - A) - B\bigr) \\
&\quad = A + B + i(A - B) - Z
\end{aligned}
$$
이다. 점 $M$에 대한 점대칭의 식은 $2M - Z$이므로(회전 (5)) $M$은 진술의 점이다.

**3의 증명.** $\exp(-i\pi/2) = -i$이므로 $P = A + i(C - A)$, $Q = B - i(C - B)$이다. 더하면 $P + Q = A + B + i(B - A)$이고 $C$는 지워진다.

**4의 증명.** $C = \operatorname{turn}_{A,\pm\pi/3}(B)$이면 $|C - A| = |B - A| > 0$이고 $\pi/3$이나 $-\pi/3$이 [[directed-angle|방향각]] $\operatorname{dang}_A(B, C)$에 속하므로(회전 (4)) $\angle_A(B, C) = \pi/3$이다([[angle-in-the-plane|평면의 각]]의 정의). 이 각이 $0$도 $\pi$도 아니므로 $ABC$는 삼각형이고(같은 항목의 (3)의 (ii)), $BC$를 밑변으로 하는 이등변삼각형이면서 한 각이 $\pi/3$이다. [[isosceles-triangle|이등변삼각형과 정삼각형]]의 (2)에 의해 정삼각형이다. 거꾸로 $ABC$가 정삼각형이면 같은 (2)에 의해 $\angle_A(B, C) = \pi/3$이므로 $\pi/3$이나 $-\pi/3$이 $\operatorname{dang}_A(B, C)$에 속하고, $|C - A| = |B - A|$이므로 회전 (4)에 의해 $C$는 두 점 가운데 하나이다. $\pi/3 - (-\pi/3) = 2\pi/3$은 $2\pi\mathbb{Z}$에 속하지 않으므로 $\exp(i\pi/3) \ne \exp(-i\pi/3)$이고([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)) 두 점은 서로 다르다.

**5의 증명.** $g = \operatorname{turn}_{C,\pi/3}$이라 하자. 회전 (2)의 (ii)에 의해 $g(D) = A$이고, 정의에 의해 $g(B) = E$이다. 따라서 $A - E = g(D) - g(B) = \exp(i\pi/3)(D - B)$이다.
:::

## 예시와 반례

:::example[가로축 위의 두 나무]
$A = 0$, $B = 14$이면 (3)의 보물은 $7 + 7i$에 있습니다. $C = 5 + 12i$에서 시작하면 $P = i(5 + 12i) = -12 + 5i$이고 $Q = 14 - i(-9 + 12i) = 26 + 9i$이며 중점은 $7 + 7i$입니다. $C = 0$에서 시작하면 $P = 0$, $Q = 14 + 14i$이고 중점은 역시 $7 + 7i$입니다.
:::

:::example[꼭짓점 0, 14, 5 + 12i 에 세운 두 정삼각형]
$C = 5 + 12i$에서 (5)의 점을 구해 봅시다. $\exp(i\pi/3) = \tfrac{1}{2}(1 + \sqrt{3}\,i)$이므로 $A = 0$, $B = 14$에서
$$
\begin{aligned}
D &= \tfrac{1}{2}(5 - 12\sqrt{3}) \\
&\qquad + \tfrac{1}{2}(12 + 5\sqrt{3})\,i, \\
E &= \tfrac{1}{2}(19 + 12\sqrt{3}) \\
&\qquad + \tfrac{1}{2}(12 + 9\sqrt{3})\,i
\end{aligned}
$$
입니다. $|A - E|^2$과 $|D - B|^2$은 모두 $295 + 168\sqrt{3}$입니다.
:::

:::counterexample[두 회전각을 같게 하면 시작점이 지워지지 않는다]
(3)에서 두 회전을 모두 $\pi/2$로 하면 $P + Q = A + B + i(2C - A - B)$이므로 중점은 $C$를 따라 움직입니다. $A = 0$, $B = 14$이고 $C = 7$이면 중점은 $7$이고, $C = 5 + 12i$이면 $-5 - 2i$입니다. 두 나무에서 모두 오른쪽으로 돌라는 지도라면 교수대가 어디 있었는지 모르고는 보물을 찾을 수 없습니다.
:::

## 확인 질문

:::check[$0$을 $14$로, $14$를 $0$으로 옮기는 평면의 등거리사상을 모두 찾아라. $5 + 12i$는 어디로 가는가?]
두 점을 옮기는 등거리사상은 정확히 둘입니다. 하나는 $-Z + 14$이고 $7$에 대한 점대칭이며 $5 + 12i$를 $9 - 12i$로 옮깁니다. 다른 하나는 $-\overline{Z} + 14$이고 두 점의 수직이등분선에 대한 반사이며 $5 + 12i$를 $9 + 12i$로 옮깁니다.
:::

:::check[(5)에서 $D$와 $E$를 모두 $\operatorname{turn}_{C,\pi/3}$으로 만들면 어떤 두 선분의 길이가 같은가?]
$D = \operatorname{turn}_{C,\pi/3}(A)$, $E = \operatorname{turn}_{C,\pi/3}(B)$이면 이 회전이 $A$, $B$를 $D$, $E$로 옮기므로 $|D - E| = |A - B|$입니다. 이때 $(C, A, B)$와 $(C, D, E)$는 합동입니다.
:::
