---
title: 볼록 사각형과 평행사변형
title_en: Convex Quadrilaterals and Parallelograms
aliases: [볼록 사각형, 사각형의 각의 합, 대각선, 평행사변형, 마름모, 직사각형, 정사각형, 네 변의 중점, convex quadrilateral, parallelogram, rhombus, rectangle, square, midpoints of the sides]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "순서 있는 네 점의 이웃한 세 점의 부호 있는 넓이가 모두 0 이 아니고 부호가 같으면 볼록 사각형이라 한다. 이것은 두 대각선이 끝점이 아닌 점에서 만난다는 말과 같다. 볼록 사각형의 네 각의 합은 2π 이고, 평행사변형을 정하는 여러 조건이 서로 동치이며, 네 변의 중점은 아무 네 점에서나 A + C = B + D 꼴의 관계를 만족한다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, modulus-of-complex-number, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, angle-in-the-plane, perpendicular-lines-and-feet, parallel-lines-and-transversals, angle-sum-of-a-triangle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "7 Parallel lines, D Parallelograms, 7.18 Lemma, p.54–55, 7.20 Exercise, 7.21 Exercise, 7.22 Exercise, p.55(힌트 p.182); 6 Similar triangles, D Ptolemy’s inequality, p.47–48"
    checked: original
    note: "출처의 평행사변형은 어느 세 점도 한 직선 위에 있지 않고 마주 보는 변이 평행한 네 점이다. (4)의 (iii)이 그 정의와 이 항목의 정의가 같다는 말이다. 7.18 은 평행사변형의 대각선, 마주 보는 각, 마주 보는 변에 관한 보조정리로 (4)의 (i)에 해당하고, 7.20 은 네 변의 길이가 같으면 평행사변형이라는 연습문제, 7.21 과 7.22 는 (5)의 두 판정이다. 마름모, 직사각형, 정사각형의 정의도 p.55 에 있다. 6장 D절은 서로 다른 네 점의 순서 있는 묶음을 quadrangle 이라 하고 변과 대각선을 이 항목과 같이 정한다."
  - ref: petrunin-euclidean-plane
    loc: "7 Parallel lines, C Angles of triangles, 7.17 Exercise, p.54(힌트 p.182); 8 Triangle geometry, C Medians and centroid, 8.7 Exercise, p.60"
    checked: original
    note: "7.17 은 네 점의 부호 있는 각의 합이 2π 의 배수라는 연습문제이고, 두 삼각형으로 나눠 푼다. (2)는 볼록 사각형에서 이 합이 정확히 2π 라는 말이다. 8.7 은 네 변의 중점이 평행사변형을 이룬다는 연습문제이고 (6)이다. 출처의 가정은 어느 세 점도 한 직선 위에 있지 않다는 것이다. 두 대각선이 평행하면 네 중점은 한 직선 위에 있으므로 (6)은 두 대각선의 crs 가 0 이 아니라고 가정한다. '변이 엇갈린 네 점'의 둘째 네 점이 그런 경우이다."
  - ref: planetmath-geometry
    loc: "parallelogram theorems, 51M04-ParallelogramTheorems.tex:52–83; proof of parallelogram theorems, 51M04-ProofOfParallelogramTheorems.tex:51–90"
    checked: original
    note: "출처의 다섯 정리는 마주 보는 변이 같다, 마주 보는 두 쌍의 변이 같으면 평행사변형이다, 한 쌍이 평행하고 같으면 평행사변형이다, 대각선이 서로 이등분한다, 그 역이다. (4)의 (i)과 (ii)에 들어 있다. 출처는 볼록하다는 가정을 따로 적지 않는다. 변이 엇갈린 네 점까지 사각형으로 치면 둘째와 셋째 정리의 결론은 성립하지 않고, 이 항목의 '변이 엇갈린 네 점'이 두 경우의 예이다. 출처는 삼각형의 합동으로 증명하고 이 항목은 벡터의 계산으로 증명한다."
  - ref: planetmath-geometry
    loc: "rhombus, 51-00-Rhombus.tex:32–43; rectangle, 51-00-Rectangle.tex:35–54; parallelogram, 51-00-Parallelogram.tex:35–42; triangle mid-segment theorem, 51M04-TriangleMidsegmentTheorem.tex:55–77"
    checked: original
    note: "첫 항목은 마름모의 대각선이 수직이고 네 변의 중점이 직사각형을 이룬다고 적고, 둘째 항목은 직사각형의 대각선의 길이가 같고 네 변의 중점이 마름모를 이룬다고 적는다. 둘째 확인 질문의 답에서 마름모가 되는 경우가 둘째 항목의, 직사각형이 되는 경우가 첫 항목의 것이고, 이 항목은 볼록 사각형 전체에서 말한다. 셋째 항목은 마주 보는 각이 같고 이웃한 두 각의 합이 180도라고 증명 없이 적는다. (4)의 (i)에 들어 있다. 끝 항목은 두 변의 중점을 이은 벡터가 셋째 변의 벡터의 반이라는 정리로, (6)의 첫 등식을 삼각형 하나에서 말한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 선분, 중점, "사이에 있다", "한 직선 위에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], $\operatorname{sa}$는 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], $\operatorname{dot}$과 $\operatorname{crs}$는 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 각 $\angle_O(A, B)$와 직각은 [[angle-in-the-plane|평면의 각]], 수직은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 평행은 [[parallel-lines-and-transversals|평행선과 엇각]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]]의 것이다.

**볼록 사각형.** 순서 있는 네 점 $A$, $B$, $C$, $D$에 대하여 네 실수
$$
\begin{aligned}
&\operatorname{sa}(A, B, C), \quad \operatorname{sa}(B, C, D), \\
&\operatorname{sa}(C, D, A), \quad \operatorname{sa}(D, A, B)
\end{aligned}
$$
가 모두 양수이거나 모두 음수이면 $ABCD$를 **볼록 사각형**(convex quadrilateral)이라 한다. 네 점은 **꼭짓점**, 선분 $AB$, $BC$, $CD$, $DA$는 **변**, 선분 $AC$, $BD$는 **대각선**(diagonal)이다. $AB$와 $CD$, $BC$와 $DA$는 서로 **마주 보는 변**이다. $\angle_A(D, B)$, $\angle_B(A, C)$, $\angle_C(B, D)$, $\angle_D(C, A)$를 볼록 사각형 $ABCD$의 **각**이라 하고, 이 순서로 $\omega_A$, $\omega_B$, $\omega_C$, $\omega_D$로 쓴다. 램지 이론과 확률론적 방법 강의가 말하는 볼록 위치에 있는 네 점은 순서가 없는 집합이어서 이 정의와 다르다.

**평행사변형.** $B - A = C - D$이고 $A$, $B$, $C$가 한 직선 위에 있지 않으면 $ABCD$를 **평행사변형**(parallelogram)이라 한다. 앞의 조건은 $A + C = B + D$와 같다.

다음이 성립한다. $A$, $B$, $C$, $D$는 평면의 점이다.

1. (**대각선이 만난다**) $ABCD$가 볼록 사각형인 것은 정확히, 네 점이 한 직선 위에 있지 않고 $A$와 $C$ 사이에 있으면서 $B$와 $D$ 사이에도 있는 점이 있을 때이다. 이때 그런 점은 하나뿐이고, $B$와 $D$는 직선 $AC$의 다른 쪽에, $A$와 $C$는 직선 $BD$의 다른 쪽에 있다.
2. (**각의 합**) $ABCD$가 볼록 사각형이면 네 각은 모두 $0$보다 크고 $\pi$보다 작으며 합은 $2\pi$이다.
3. (대각선과 넓이) 아무 네 점에서나
   $$
   \begin{aligned}
   &\operatorname{sa}(A, B, C) + \operatorname{sa}(C, D, A) \\
   &\quad = \operatorname{sa}(B, C, D) + \operatorname{sa}(D, A, B) \\
   &\quad = \tfrac{1}{2}\operatorname{crs}(C - A, D - B)
   \end{aligned}
   $$
   이다.
4. (**평행사변형**)
   - (i) $ABCD$가 평행사변형이면 볼록 사각형이다. 마주 보는 변을 품는 직선은 평행하고, 마주 보는 변의 길이는 같으며, 두 대각선의 중점이 같다. 마주 보는 두 각은 같고, 이웃한 두 각의 합은 $\pi$이다.
   - (ii) $ABCD$가 볼록 사각형일 때 다음은 모두 $ABCD$가 평행사변형이라는 것과 동치이다. (a) 직선 $AB$와 $CD$가 평행하고 직선 $BC$와 $DA$가 평행하다. (b) $|A - B| = |C - D|$이고 $|B - C| = |D - A|$이다. (c) 직선 $AB$와 $CD$가 평행하고 $|A - B| = |C - D|$이다. (d) 두 대각선의 중점이 같다. (e) $\omega_A = \omega_C$이고 $\omega_B = \omega_D$이다.
   - (iii) $A$, $B$, $C$가 한 직선 위에 있지 않고 $D$가 $A$, $C$와 다르면, (ii)의 (a)만으로 $ABCD$는 평행사변형이다.
5. (마름모와 직사각형) 네 변의 길이가 모두 같은 볼록 사각형을 **마름모**(rhombus), 네 각이 모두 직각인 볼록 사각형을 **직사각형**(rectangle), 둘 다인 것을 **정사각형**(square)이라 한다. 마름모와 직사각형은 평행사변형이다. $ABCD$가 평행사변형일 때, 마름모인 것은 정확히 직선 $AC$와 $BD$가 수직일 때이고, 직사각형인 것은 정확히 $|A - C| = |B - D|$일 때이며, 정확히 $\omega_B$가 직각일 때이다.
6. (**네 변의 중점**) 아무 네 점에서나 $K = \frac{A + B}{2}$, $L = \frac{B + C}{2}$, $M = \frac{C + D}{2}$, $N = \frac{D + A}{2}$이면 $L - K = M - N = \frac{C - A}{2}$이고 $M - L = N - K = \frac{D - B}{2}$이다. $\operatorname{crs}(C - A, D - B) \ne 0$이면 $KLMN$은 평행사변형이고
   $$
   \begin{aligned}
   &\operatorname{sa}(K, L, M) + \operatorname{sa}(M, N, K) \\
   &\quad = \tfrac{1}{4}\operatorname{crs}(C - A, D - B)
   \end{aligned}
   $$
   이다.
:::

:::english
Points of the plane, segments, midpoints, "between" and "collinear" are as in "Segments and Rays in the Plane", $\operatorname{sa}$ as in "Signed Area and the Two Sides of a Line", $\operatorname{dot}$ and $\operatorname{crs}$ as in "The Dot and Cross Forms of Two Complex Numbers", the angle $\angle_O(A, B)$ and right angles as in "Angles in the Plane", perpendicular lines as in "Perpendicular Lines and Feet of Perpendiculars", parallel lines as in "Parallel Lines and Alternate Angles", and triangles as in "Barycentric Coordinates with Respect to a Triangle".

**Convex quadrilateral.** Let $A$, $B$, $C$, $D$ be four points in this order. If the four real numbers
$$
\begin{aligned}
&\operatorname{sa}(A, B, C), \quad \operatorname{sa}(B, C, D), \\
&\operatorname{sa}(C, D, A), \quad \operatorname{sa}(D, A, B)
\end{aligned}
$$
are all positive or all negative, $ABCD$ is called a **convex quadrilateral**. The four points are its **vertices**, the segments $AB$, $BC$, $CD$, $DA$ its **sides**, and the segments $AC$, $BD$ its **diagonals**. The sides $AB$ and $CD$, and the sides $BC$ and $DA$, are **opposite** to each other. The angles $\angle_A(D, B)$, $\angle_B(A, C)$, $\angle_C(B, D)$, $\angle_D(C, A)$ are called the **angles** of the convex quadrilateral $ABCD$ and are written $\omega_A$, $\omega_B$, $\omega_C$, $\omega_D$ in this order. The four points in convex position of the course on Ramsey theory and the probabilistic method form a set without order, so that notion is different.

**Parallelogram.** If $B - A = C - D$ and $A$, $B$, $C$ are not collinear, $ABCD$ is called a **parallelogram**. The first condition is the same as $A + C = B + D$.

The following hold, where $A$, $B$, $C$, $D$ are points of the plane.

1. (**The diagonals meet**) $ABCD$ is a convex quadrilateral exactly when the four points are not collinear and there is a point that is between $A$ and $C$ and also between $B$ and $D$. In that case there is only one such point, $B$ and $D$ are on different sides of the line $AC$, and $A$ and $C$ are on different sides of the line $BD$.
2. (**Angle sum**) If $ABCD$ is a convex quadrilateral, its four angles are all greater than $0$ and less than $\pi$, and their sum is $2\pi$.
3. (Diagonals and area) For any four points,
   $$
   \begin{aligned}
   &\operatorname{sa}(A, B, C) + \operatorname{sa}(C, D, A) \\
   &\quad = \operatorname{sa}(B, C, D) + \operatorname{sa}(D, A, B) \\
   &\quad = \tfrac{1}{2}\operatorname{crs}(C - A, D - B).
   \end{aligned}
   $$
4. (**Parallelograms**)
   - (i) A parallelogram $ABCD$ is a convex quadrilateral. The lines containing opposite sides are parallel, opposite sides have equal length, and the two diagonals have the same midpoint. Opposite angles are equal, and the sum of two adjacent angles is $\pi$.
   - (ii) For a convex quadrilateral $ABCD$ each of the following is equivalent to $ABCD$ being a parallelogram. (a) The lines $AB$ and $CD$ are parallel and the lines $BC$ and $DA$ are parallel. (b) $|A - B| = |C - D|$ and $|B - C| = |D - A|$. (c) The lines $AB$ and $CD$ are parallel and $|A - B| = |C - D|$. (d) The two diagonals have the same midpoint. (e) $\omega_A = \omega_C$ and $\omega_B = \omega_D$.
   - (iii) If $A$, $B$, $C$ are not collinear and $D$ is different from $A$ and $C$, then (a) of (ii) alone implies that $ABCD$ is a parallelogram.
5. (Rhombi and rectangles) A convex quadrilateral whose four sides have equal length is called a **rhombus**, one whose four angles are right angles is called a **rectangle**, and one that is both is called a **square**. Rhombi and rectangles are parallelograms. A parallelogram $ABCD$ is a rhombus exactly when the lines $AC$ and $BD$ are perpendicular, and it is a rectangle exactly when $|A - C| = |B - D|$, and exactly when $\omega_B$ is a right angle.
6. (**Midpoints of the four sides**) For any four points, if $K = \frac{A + B}{2}$, $L = \frac{B + C}{2}$, $M = \frac{C + D}{2}$, $N = \frac{D + A}{2}$, then $L - K = M - N = \frac{C - A}{2}$ and $M - L = N - K = \frac{D - B}{2}$. If $\operatorname{crs}(C - A, D - B) \ne 0$, then $KLMN$ is a parallelogram and
   $$
   \begin{aligned}
   &\operatorname{sa}(K, L, M) + \operatorname{sa}(M, N, K) \\
   &\quad = \tfrac{1}{4}\operatorname{crs}(C - A, D - B).
   \end{aligned}
   $$
:::

## 직관

네 점을 순서대로 이어 걸어 봅시다. 볼록 사각형은 모퉁이마다 같은 방향으로 도는 길입니다. 네 번 모두 왼쪽으로 돌거나 네 번 모두 오른쪽으로 돕니다. 모퉁이 하나에서 반대로 돌면 화살촉처럼 움푹 들어간 모양이 되고, 두 변이 엇갈리면 나비넥타이 모양이 됩니다. 이웃한 세 점의 부호 있는 넓이가 도는 방향을 알려 주므로 정의는 부호 네 개를 견주는 것으로 끝납니다.

(1)은 이것을 대각선으로 알아보는 법입니다. 움푹 들어간 모양에서는 한 대각선이 바깥으로 나가고, 나비넥타이에서는 두 대각선이 만나지 않습니다. 두 대각선이 안에서 교차하는 것은 볼록할 때뿐입니다.

평행사변형의 정의 $B - A = C - D$는 "$A$에서 $B$로 가는 걸음과 $D$에서 $C$로 가는 걸음이 같다"는 말입니다. 학교에서 배우는 여러 성질과 판정법은 모두 이 한 식에서 나옵니다. 다만 판정법에서 볼록하다는 가정을 빠뜨리면 안 됩니다. 마주 보는 변의 길이가 같은 네 점은 나비넥타이 모양일 수도 있기 때문입니다.

(6)은 처음 보면 뜻밖입니다. 아무렇게나 찍은 네 점에서도 이웃한 점들의 중점을 이으면 평행사변형이 나타납니다. 중점을 잇는 두 선분이 모두 같은 대각선의 절반이기 때문입니다.

## 증명

:::idea
볼록하다는 것을 두 대각선이 만나는 점 $X$로 옮긴다. $X$에서 보면 $C$는 $A$의, $D$는 $B$의 맞은편에 있어 네 넓이가 모두 $\operatorname{crs}(A - X, B - X)$의 양수배가 된다. 평행사변형은 $E = A + C - B - D$라는 벡터 하나가 $0$이라는 말이다.
:::

:::hint[(1)]
$\operatorname{sa}(A, B, C)$와 $\operatorname{sa}(C, D, A)$의 부호에서 $B$와 $D$가 직선 $AC$의 어느 쪽에 있는지를 읽는다.
:::

:::hint[(4)의 (b)]
$E = (A - B) + (C - D)$이다. 길이가 같은 두 벡터의 합과 차의 $\operatorname{dot}$은 얼마인가?
:::

:::proof
아래에서 "꼴 (5)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "두 쪽 (6)" 등은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], "각 (6)" 등은 [[angle-in-the-plane|평면의 각]], "평행 (5)" 등은 [[parallel-lines-and-transversals|평행선과 엇각]]의 번호이다.

**1의 증명.** $ABCD$가 볼록 사각형이라 하자. $\operatorname{sa}(A, B, C) \ne 0$이므로 네 점은 한 직선 위에 있지 않다. 두 쪽 (1)에 의해 $\operatorname{sa}(A, C, B) = -\operatorname{sa}(A, B, C)$이고 $\operatorname{sa}(A, C, D) = \operatorname{sa}(C, D, A)$이므로 두 값의 부호는 반대이다. 곧 $B$와 $D$는 직선 $AC$의 다른 쪽에 있다. 마찬가지로 $\operatorname{sa}(B, D, A) = \operatorname{sa}(D, A, B)$와 $\operatorname{sa}(B, D, C) = -\operatorname{sa}(B, C, D)$의 부호가 반대이므로 $A$와 $C$는 직선 $BD$의 다른 쪽에 있다. 두 쪽 (6)에 의해 직선 $AC$ 위에 있는 $B$와 $D$ 사이의 점 $X$와, 직선 $BD$ 위에 있는 $A$와 $C$ 사이의 점 $Y$가 있다. $X$와 $Y$는 모두 두 직선 $AC$, $BD$ 위에 있고, $B$가 직선 $AC$ 위에 있지 않으므로 두 직선은 다르다. 서로 다른 두 직선은 많아야 한 점에서 만나므로([[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (4)) $X = Y$이고, 그런 점은 하나뿐이다.

거꾸로 네 점이 한 직선 위에 있지 않고 $X$가 $A$와 $C$ 사이에, 또 $B$와 $D$ 사이에 있다고 하자. $p = A - X$, $q = B - X$로 두면 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (7)에 의해 $p$, $q$는 $0$이 아니고 $C - X = -\lambda p$, $D - X = -\mu q$인 양의 실수 $\lambda$, $\mu$가 있다. $\kappa = \operatorname{crs}(p, q)$라 하자. $\kappa = 0$이면 꼴 (5)에 의해 $q$는 $p$의 실수배이고 네 점은 모두 $X$를 지나고 $p$를 방향으로 갖는 직선 위에 있게 되므로, $\kappa \ne 0$이다. 두 쪽 (2)를 $P = X$로 쓰면 $2\operatorname{sa}(A, B, C) = \operatorname{crs}(p, q) + \operatorname{crs}(q, -\lambda p) + \operatorname{crs}(-\lambda p, p) = (1 + \lambda)\kappa$이다. 나머지도 같은 방법으로 셈하면
$$
\begin{aligned}
2\operatorname{sa}(A, B, C) &= (1 + \lambda)\kappa, \\
2\operatorname{sa}(B, C, D) &= \lambda(1 + \mu)\kappa, \\
2\operatorname{sa}(C, D, A) &= \mu(1 + \lambda)\kappa, \\
2\operatorname{sa}(D, A, B) &= (1 + \mu)\kappa
\end{aligned}
$$
이다. 네 값은 모두 $\kappa$와 부호가 같으므로 $ABCD$는 볼록 사각형이다.

**2의 증명.** 정의의 네 값이 $0$이 아니므로 이웃한 세 점은 한 직선 위에 있지 않고, 각 (3)에 의해 네 각은 $0$과 $\pi$ 사이에 있다. (1)의 점을 $X$라 하면 $X = B + \tau(D - B)$, $0 < \tau < 1$이고 $C - A = r(X - A)$인 $r > 0$이 있으므로
$$
\begin{aligned}
C = A &+ r\tau(D - A) \\
&+ r(1 - \tau)(B - A)
\end{aligned}
$$
이다. 각 (6)에 의해 $\omega_A = \angle_A(D, C) + \angle_A(C, B)$이다. $A$와 $C$의 자리를 바꾸어 같은 말을 하면 $\omega_C = \angle_C(B, A) + \angle_C(A, D)$이다. 따라서 네 각의 합은 삼각형 $ABC$의 세 각과 삼각형 $ACD$의 세 각을 모두 더한 것이고, [[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (1)에 의해 $2\pi$이다.

**3의 증명.** 두 쪽 (1)의 (ii)에 의해
$$
\begin{aligned}
2\operatorname{sa}(A, B, C) &= \operatorname{crs}(A, B) \\
&\quad + \operatorname{crs}(B, C) \\
&\quad + \operatorname{crs}(C, A), \\
2\operatorname{sa}(C, D, A) &= \operatorname{crs}(C, D) \\
&\quad + \operatorname{crs}(D, A) \\
&\quad + \operatorname{crs}(A, C)
\end{aligned}
$$
이다. 더하면 $\operatorname{crs}(C, A)$와 $\operatorname{crs}(A, C)$가 지워지고
$$
\begin{aligned}
&\operatorname{crs}(A, B) + \operatorname{crs}(B, C) \\
&\quad + \operatorname{crs}(C, D) + \operatorname{crs}(D, A)
\end{aligned}
$$
가 남는다. 이 식은 네 점을 $B$, $C$, $D$, $A$로 돌려도 그대로이므로 첫 등식이 나온다. $\operatorname{crs}(C - A, D - B)$를 펼치면 $\operatorname{crs}(C, D) - \operatorname{crs}(C, B) - \operatorname{crs}(A, D) + \operatorname{crs}(A, B)$이고, 이것은 위의 식과 같다.

**4의 (i)의 증명.** $u = B - A = C - D$, $v = D - A = C - B$로 두면 $\operatorname{crs}(u, v) = \operatorname{crs}(B - A, C - B) = \operatorname{crs}(B - A, C - A) = 2\operatorname{sa}(A, B, C) \ne 0$이다. $X = \frac{A + C}{2} = \frac{B + D}{2}$는 두 대각선의 중점이고, $A \ne C$, $B \ne D$이므로($B = D$이면 $A + C = 2B$가 되어 세 점이 한 직선 위에 있다) $A$와 $C$ 사이에, 또 $B$와 $D$ 사이에 있다. (1)에 의해 $ABCD$는 볼록 사각형이다. 평행과 길이는 $B - A = C - D$와 $D - A = C - B$에서 바로 나온다. $A$와 $C$에서 각을 정하는 두 벡터는 $v$, $u$와 $-v$, $-u$이므로 평행 (6)에 의해 $\omega_A = \omega_C$이고, $B$와 $D$에서는 $-u$, $v$와 $u$, $-v$이므로 $\omega_B = \omega_D$이다. $A$의 $u$, $v$와 $B$의 $-u$, $v$를 견주면 같은 진술의 둘째 경우에 의해 $\omega_A + \omega_B = \pi$이고, 다른 이웃한 두 각의 합도 이것과 같다.

**4의 (iii)의 증명.** $D - A = s(C - B)$이고 $D - C = t(A - B)$인 실수 $s$, $t$가 있다. 두 식을 빼면 $C - A = s(C - B) - t(A - B)$이고, $C - A = (C - B) - (A - B)$이다. $\operatorname{crs}(C - B, A - B) \ne 0$이므로 꼴 (7)에 의해 $s = 1$, $t = 1$이다. 따라서 $D - A = C - B$이다.

**4의 (ii)의 증명.** 평행사변형이면 (a)–(e)가 성립한다는 것은 (i)이다. 거꾸로 볼록 사각형 $ABCD$에서 각 조건을 가정한다. 볼록 사각형에서는 $A$, $B$, $C$가 한 직선 위에 있지 않으므로 $B - A = C - D$만 보이면 된다. (3)에 의해 $\operatorname{crs}(C - A, D - B)$는 부호가 같은 두 수의 합의 두 배여서 $0$이 아니다.

(a)이면 (iii)에 의해 평행사변형이다. (d)이면 $A + C = B + D$이다.

(b)를 가정하고 $E = A + C - B - D$라 하자. $a_1 = A - B$, $c_1 = C - D$로 두면 $E = a_1 + c_1$이고 꼴 (2)에 의해 $\operatorname{dot}(a_1 + c_1, a_1 - c_1) = |a_1|^2 - |c_1|^2 = 0$이다. $a_2 = C - B$, $c_2 = A - D$로도 $E = a_2 + c_2$이고 $\operatorname{dot}(E, a_2 - c_2) = 0$이다. 그런데 $(a_1 - c_1) + (a_2 - c_2) = 2(D - B)$이고 $(a_1 - c_1) - (a_2 - c_2) = 2(A - C)$이므로
$$
\begin{aligned}
\operatorname{dot}(E, D - B) &= 0, \\
\operatorname{dot}(E, C - A) &= 0
\end{aligned}
$$
이다. $E \ne 0$이면 꼴 (5)의 (ii)에 의해 $D - B$와 $C - A$가 모두 $iE$의 실수배이고, 그러면 $\operatorname{crs}(C - A, D - B) = 0$이 되어 어긋난다. 따라서 $E = 0$이다.

(c)이면 $C - D = t(B - A)$이고 절댓값이 같으므로 $t$는 $1$이거나 $-1$이다. $t = -1$이면 $D - C = B - A$, 곧 $D - B = C - A$이고 $\operatorname{crs}(C - A, D - B) = 0$이 되어 어긋난다. 따라서 $t = 1$이다.

(e)이면 (2)에 의해 $\omega_A + \omega_B = \pi$이다. $\operatorname{sa}(A, B, C)$와 $\operatorname{sa}(A, B, D) = \operatorname{sa}(D, A, B)$의 부호가 같으므로 $C$와 $D$는 직선 $AB$의 같은 쪽에 있다. $\omega_A = \angle_A(D, B)$이고 $\omega_B = \angle_B(C, A)$이므로 평행 (5)의 (ii)에 의해 직선 $DA$와 $BC$는 평행하다. $\omega_B + \omega_C = \pi$이기도 하고 $D$와 $A$는 직선 $BC$의 같은 쪽에 있으므로($\operatorname{sa}(B, C, D)$와 $\operatorname{sa}(B, C, A)$의 부호가 같다) 직선 $AB$와 $CD$도 평행하다. (a)이므로 평행사변형이다.

**5의 증명.** 마름모는 (4)의 (b)를, 직사각형은 (4)의 (e)를 만족하므로 평행사변형이다. $ABCD$가 평행사변형이고 $u$, $v$가 (4)의 (i)의 증명과 같다고 하자. $C - A = u + v$, $D - B = v - u$이므로 꼴 (2)와 (6)에 의해
$$
\begin{aligned}
\operatorname{dot}(C - A, D - B) &= |v|^2 - |u|^2, \\
|C - A|^2 - |D - B|^2 &= 4\operatorname{dot}(u, v)
\end{aligned}
$$
이다. 마주 보는 변의 길이가 같으므로 마름모라는 것은 $|u| = |v|$라는 말이고, 첫 식에 의해 두 대각선이 수직이라는 말과 같다. 각 (5)에 의해 $\omega_B$가 직각인 것은 $\operatorname{dot}(-u, v) = 0$과 같고, 둘째 식에 의해 두 대각선의 길이가 같다는 것과 같다. $\omega_B$가 직각이면 (4)의 (i)에 의해 $\omega_D$도 직각이고, 이웃한 두 각의 합이 $\pi$이므로 $\omega_A$, $\omega_C$도 직각이다.

**6의 증명.** 두 중점의 차를 셈하면 앞의 네 식이 나온다. $\operatorname{crs}(L - K, M - L) = \frac{1}{4}\operatorname{crs}(C - A, D - B)$이고, $\operatorname{crs}(L - K, M - K) = \operatorname{crs}(L - K, M - L)$이므로 이 값이 $0$이 아니면 $K$, $L$, $M$은 한 직선 위에 있지 않다. $L - K = M - N$이므로 $KLMN$은 평행사변형이다. 넓이의 식은 (3)을 $KLMN$에 쓴 것이다. $\frac{1}{2}\operatorname{crs}(M - K, N - L)$에서 $x = L - K$, $y = M - L$로 두면 $M - K = x + y$, $N - L = y - x$이고 $\operatorname{crs}(x + y, y - x) = 2\operatorname{crs}(x, y)$이다. 따라서 합은 $\operatorname{crs}(x, y) = \frac{1}{4}\operatorname{crs}(C - A, D - B)$이다.
:::

## 예시와 반례

:::example[평행사변형 0, 14, 19 + 12i, 5 + 12i]
$A = 0$, $B = 14$, $C = 19 + 12i$, $D = 5 + 12i$이면 $B - A = 14 = C - D$이므로 평행사변형입니다. 마주 보는 변의 길이는 $14$, $14$와 $13$, $13$입니다. 두 대각선의 중점은 모두 $\tfrac{19}{2} + 6i$입니다. $\cos\omega_A = \tfrac{5}{13}$이고 $\cos\omega_B = \tfrac{\operatorname{dot}(-14, 5 + 12i)}{14 \cdot 13} = -\tfrac{5}{13}$이므로 $\omega_A + \omega_B = \pi$입니다. 대각선의 길이의 제곱은 $19^2 + 12^2 = 505$와 $9^2 + 12^2 = 225$로 달라서 직사각형이 아니고, 두 변의 길이가 달라서 마름모도 아닙니다.
:::

:::example[네 변의 중점을 이은 평행사변형]
$A = 0$, $B = 4$, $C = 6 + 4i$, $D = 6i$를 봅시다. 정의의 네 값은 $8$, $14$, $18$, $12$로 모두 양수이므로 볼록 사각형입니다. 네 변의 중점은 $K = 2$, $L = 5 + 2i$, $M = 3 + 5i$, $N = 3i$이고 $L - K = 3 + 2i = M - N$입니다. 넓이도 확인해 봅시다. $\operatorname{crs}(C - A, D - B) = \operatorname{crs}(6 + 4i, -4 + 6i) = 52$이므로 (3)의 합은 $26$이고, (6)의 합은 그 절반인 $13$입니다.
:::

:::counterexample[변이 엇갈린 네 점]
$A = 0$, $B = 4$, $C = 1 + 2i$, $D = 3 + 2i$를 봅시다. $|B - C| = |-3 + 2i| = \sqrt{13}$이고 $|D - A| = |3 + 2i| = \sqrt{13}$이며, $|A - C| = |B - D| = \sqrt{5}$입니다. 이제 네 점을 $A$, $C$, $B$, $D$의 순서로 읽으면 마주 보는 변의 길이가 $|A - C| = |B - D|$, $|C - B| = |D - A|$로 두 쌍 모두 같습니다. 그러나 $A + B = 4$이고 $C + D = 4 + 4i$이므로 평행사변형이 아닙니다. $\operatorname{sa}(A, C, B) = -4$이고 $\operatorname{sa}(C, B, D) = 2$로 부호가 달라 볼록 사각형이 아니고, (4)의 (ii)를 쓸 수 없습니다.

네 점 $0$, $4$, $2i$, $4 + 2i$를 이 순서로 읽어도 변이 엇갈립니다. $0$과 $4$를 이은 변과 $2i$와 $4 + 2i$를 이은 변은 평행하고 길이가 같지만, $0 + 2i$와 $4 + (4 + 2i)$는 다르므로 평행사변형이 아닙니다. (c)에서도 볼록하다는 가정이 필요합니다. 이 네 점에서는 두 대각선이 모두 허수축 방향이고, 네 변의 중점 $2$, $2 + i$, $2 + 2i$, $2 + i$는 한 직선 위에 있습니다. (6)에서 $\operatorname{crs}(C - A, D - B) \ne 0$을 가정한 까닭입니다.
:::

:::counterexample[움푹 들어간 네 점]
$A = 0$, $B = 4$, $C = 1 + i$, $D = 4i$이면 정의의 네 값은 $2$, $-4$, $2$, $8$입니다. 둘째 것만 음수이므로 볼록 사각형이 아닙니다. $C$는 삼각형 $ABD$의 안쪽에 있고, 선분 $AC$와 선분 $BD$는 만나지 않습니다. 직선 $BD$는 $x + y = 4$인데 선분 $AC$의 점에서는 $x + y \le 2$이기 때문입니다.
:::

## 확인 질문

:::check[볼록 사각형 $ABCD$에서 $BCDA$와 $DCBA$도 볼록 사각형인가?]
그렇습니다. $BCDA$에서는 정의의 네 값이 순서만 바뀌고, $DCBA$에서는 네 값의 부호가 모두 바뀝니다. 모두 양수이거나 모두 음수라는 조건은 그대로입니다. 그러나 $ACBD$처럼 이웃 관계를 바꾸면 대각선과 변의 노릇이 바뀌므로 볼록 사각형이 아닙니다. $A$와 $B$ 사이의 점은 모두 직선 $CD$의 한쪽에만 있어 $C$와 $D$ 사이의 점이 될 수 없기 때문입니다.
:::

:::check[볼록 사각형의 두 대각선의 길이가 같으면 네 변의 중점을 이은 평행사변형은 어떤 사각형인가?]
마름모입니다. (6)에 의해 이웃한 두 변의 길이는 $\tfrac{1}{2}|A - C|$와 $\tfrac{1}{2}|B - D|$이고, 이 둘이 같으면 네 변의 길이가 모두 같습니다. 대각선이 수직이면 이웃한 두 변이 수직이 되어 직사각형입니다.
:::
