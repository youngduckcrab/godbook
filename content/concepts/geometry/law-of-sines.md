---
title: 사인 법칙
title_en: The Law of Sines
aliases: [사인 정리, 두 변과 끼인각으로 셈한 넓이, 변과 맞은편 각의 사인의 비, law of sines, sine rule, sine law]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "삼각형의 변의 길이를 맞은편 각의 사인으로 나눈 값은 세 변에서 모두 같다. 부호 있는 넓이의 절댓값을 두 변과 끼인각의 사인으로 적는 식에서 나온다. 한 변과 두 각으로 나머지 변을 셈하는 식과, 꼭짓점에서 맞은편 변의 직선에 그은 직선이 그 변을 나누는 비를 사인으로 적는 식도 함께 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, complex-field, modulus-of-complex-number, segments-and-rays-in-the-plane, plane-dot-and-cross, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, cosine-and-sine, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, trigonometric-values-and-pi-estimates, angle-in-the-plane, perpendicular-lines-and-feet, angle-sum-of-a-triangle, angle-examples, triangle-congruence]
proof: full
sources:
  - ref: planetmath-geometry
    loc: "sines law, 51-00-SinesLaw.tex:35–37; sines law proof, 51-00-SinesLawProof.tex:37–50; sines law proof, 51-00-SinesLawProof1.tex:67–101; triangle, 51-00-Triangle.tex:90–92"
    checked: original
    note: "출처의 진술은 세 비가 같다는 것에 더해 그 값이 외접원의 지름 2R 이라는 것까지 담는다. 이 항목은 그 값을 abc/(2|sa(A, B, C)|)로 적는다. 51-00-SinesLawProof.tex 는 외접원의 지름을 한 변으로 하는 직각삼각형을 그려 증명하고, 51-00-SinesLawProof1.tex 는 한 꼭짓점의 높이 y 를 b sin A 와 a sin B 두 가지로 적어 비가 같다는 것을 보인다. 뒤의 것이 (3)의 두 식에 해당한다. triangle 항목은 넓이를 두 변과 끼인각의 사인으로 쓴 세 식과 abc/(4R)을 증명 없이 나란히 적으며, 앞의 것이 (1)이다."
  - ref: planetmath-geometry
    loc: "bisectors theorem, 51A05-BisectorsTheorem.tex:42–49; proof of bisectors theorem, 51A05-ProofOfBisectorsTheorem.tex:30–44; proof of bisectors theorem, 51A05-ProofOfBisectorsTheorem1.tex:30–48; triangle solving, 51-00-TriangleSolving.tex:49–51"
    checked: original
    note: "앞의 두 항목은 (5)를 각의 이등분선 정리의 일반화로 진술하고, 두 삼각형의 넓이의 비를 두 가지로 적어 증명한다. 이 항목의 증명과 같은 생각이다. 51A05-ProofOfBisectorsTheorem1.tex 는 같은 식을 나뉜 두 삼각형에 사인 법칙을 써서 증명한다. 출처는 점이 선분 밖에 있을 때도 비에 부호를 붙이고 각을 방향 있는 각으로 보면 성립한다고 적는다. triangle solving 항목의 ASA 경우가 (4)의 두 식이다."
  - ref: mathlib4-euclidean-geometry
    loc: "law_sin, sin_angle_div_dist_eq_sin_angle_div_dist, dist_eq_dist_mul_sin_angle_div_sin_angle, Mathlib/Geometry/Euclidean/Triangle.lean:254–273"
    checked: original
    note: "law_sin 은 나눗셈 없이 sin 과 변의 길이의 곱이 같다고 진술하여 한 직선 위의 세 점과 겹친 점까지 다룬다. 마지막 정리는 세 점이 한 직선 위에 있지 않을 때 한 변을 다른 한 변과 두 각의 사인으로 적으며, (4)의 식과 닮았다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 거리는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 부호 있는 넓이 $\operatorname{sa}$는 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 각 $\angle$은 [[angle-in-the-plane|평면의 각]], 점과 직선의 거리는 [[perpendicular-lines-and-feet|수직과 수선의 발]]의 것이다.

$A$, $B$, $C$가 서로 다른 세 점일 때 [[triangle-congruence|삼각형의 합동]]에서처럼 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$이고 $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$이다.

다음이 성립한다.

1. (**두 변과 끼인각**) $A$, $B$, $C$가 서로 다르면
   $$
   \begin{aligned}
   |\operatorname{sa}(A, B, C)| &= \tfrac{1}{2}bc\sin\alpha \\
   &= \tfrac{1}{2}ca\sin\beta \\
   &= \tfrac{1}{2}ab\sin\gamma
   \end{aligned}
   $$
   이다. 세 점이 한 직선 위에 있어도 된다.

   아래의 (2)–(5)에서는 $ABC$가 삼각형이다.
2. (**사인 법칙**)
   $$
   \begin{aligned}
   \frac{a}{\sin\alpha} &= \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} \\
   &= \frac{abc}{2|\operatorname{sa}(A, B, C)|}
   \end{aligned}
   $$
   이다.
3. (높이) $C$와 직선 $AB$의 거리는 $b\sin\alpha = a\sin\beta$이다. 다른 두 꼭짓점에서도 같다.
4. (한 변과 두 각으로 셈하기)
   $$
   \begin{gathered}
   a = \frac{c\sin\alpha}{\sin(\alpha + \beta)}, \\
   b = \frac{c\sin\beta}{\sin(\alpha + \beta)}, \\
   |\operatorname{sa}(A, B, C)| = \frac{c^2\sin\alpha\sin\beta}{2\sin(\alpha + \beta)}
   \end{gathered}
   $$
   이다. 여기서 $\sin(\alpha + \beta) = \sin\gamma > 0$이다.
5. (**꼭짓점에서 그은 직선이 변을 나누는 비**) $D$가 직선 $BC$의 점이고 $B$, $C$와 다르면
   $$
   \frac{|D - B|}{|D - C|} = \frac{c\sin\angle_A(B, D)}{b\sin\angle_A(D, C)}
   $$
   이다. $D$가 선분 $BC$에 속하지 않아도 된다.
:::

:::english
Points of the plane and distances are as in "Segments and Rays in the Plane", the signed area $\operatorname{sa}$ as in "Signed Area and the Two Sides of a Line", triangles as in "Barycentric Coordinates with Respect to a Triangle", angles $\angle$ as in "Angles in the Plane", and the distance from a point to a line as in "Perpendicular Lines and Feet of Perpendiculars".

For three distinct points $A$, $B$, $C$ we write, as in "Congruence of Triangles", $a = |B - C|$, $b = |C - A|$, $c = |A - B|$ and $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$.

The following hold.

1. (**Two sides and the included angle**) If $A$, $B$, $C$ are distinct, then
   $$
   \begin{aligned}
   |\operatorname{sa}(A, B, C)| &= \tfrac{1}{2}bc\sin\alpha \\
   &= \tfrac{1}{2}ca\sin\beta \\
   &= \tfrac{1}{2}ab\sin\gamma.
   \end{aligned}
   $$
   The three points may be collinear.

   In (2)–(5) below, $ABC$ is a triangle.
2. (**Law of sines**)
   $$
   \begin{aligned}
   \frac{a}{\sin\alpha} &= \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} \\
   &= \frac{abc}{2|\operatorname{sa}(A, B, C)|}.
   \end{aligned}
   $$
3. (Heights) The distance from $C$ to the line $AB$ is $b\sin\alpha = a\sin\beta$. The same holds at the other two vertices.
4. (Computing from one side and two angles)
   $$
   \begin{gathered}
   a = \frac{c\sin\alpha}{\sin(\alpha + \beta)}, \\
   b = \frac{c\sin\beta}{\sin(\alpha + \beta)}, \\
   |\operatorname{sa}(A, B, C)| = \frac{c^2\sin\alpha\sin\beta}{2\sin(\alpha + \beta)}.
   \end{gathered}
   $$
   Here $\sin(\alpha + \beta) = \sin\gamma > 0$.
5. (**The ratio in which a line through a vertex divides the opposite side**) If $D$ is a point of the line $BC$ different from $B$ and $C$, then
   $$
   \frac{|D - B|}{|D - C|} = \frac{c\sin\angle_A(B, D)}{b\sin\angle_A(D, C)}.
   $$
   The point $D$ need not belong to the segment $BC$.
:::

## 직관

삼각형에서 큰 각의 맞은편에는 긴 변이 있습니다. 그렇다고 각이 두 배이면 변도 두 배인 것은 아닙니다. 사인 법칙은 "변은 각이 아니라 각의 사인에 비례한다"고 정확하게 말해 줍니다.

까닭은 높이를 두 번 재 보면 보입니다. 꼭짓점 $C$에서 바닥 $AB$까지의 높이는, 왼쪽 비탈 $AC$를 따라 올라가며 재면 $b\sin\alpha$이고 오른쪽 비탈 $BC$를 따라 올라가며 재면 $a\sin\beta$입니다. 같은 높이를 두 가지로 적은 것이니 $b\sin\alpha = a\sin\beta$이고, 양쪽을 $\sin\alpha\sin\beta$로 나누면 사인 법칙입니다.

강 건너편 나무까지의 거리를 재는 데 이것을 씁니다. 이쪽 강가에 두 점 $A$, $B$를 잡아 그 사이의 거리 $c$를 재고, 두 점에서 나무를 바라보는 각 $\alpha$, $\beta$를 잽니다. 강을 건너지 않아도 (4)의 식으로 나무까지의 거리 $a$, $b$가 나옵니다.

## 증명

:::idea
각의 사인을 셈하는 식의 분자가 행렬식 꼴의 크기, 곧 부호 있는 넓이의 크기의 두 배이다. 같은 넓이를 세 꼭짓점에서 적으면 사인 법칙이다.
:::

:::hint[(2)]
(1)의 세 식을 저마다 $abc$로 나누어 보라.
:::

:::hint[(5)]
$\operatorname{sa}(A, B, D)$와 $\operatorname{sa}(A, D, C)$를 $\operatorname{sa}(A, B, C)$의 배수로 적고, (1)로도 적어라.
:::

:::proof
아래에서 "각 (2)" 등은 [[angle-in-the-plane|평면의 각]], "넓이 (4)" 등은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 번호이다.

**1의 증명.** 각 (2)에 의해 $bc\sin\alpha = |\operatorname{crs}(B - A, C - A)| = 2|\operatorname{sa}(A, B, C)|$이다. 넓이 (1)에 의해 $|\operatorname{sa}(A, B, C)|$는 점의 순서를 바꾸어도 같으므로, $B$와 $C$에서도 같은 꼴의 식이 성립한다.

**2의 증명.** $ABC$가 삼각형이므로 $\operatorname{sa}(A, B, C) \ne 0$이고, (1)에 의해 세 각의 사인은 모두 양수이다. (1)의 첫 식의 양쪽에 $2a$를 곱하면 $2a|\operatorname{sa}(A, B, C)| = abc\sin\alpha$이고, $2|\operatorname{sa}(A, B, C)|\sin\alpha$로 나누면
$$
\frac{a}{\sin\alpha} = \frac{abc}{2|\operatorname{sa}(A, B, C)|}
$$
이다. 오른쪽은 세 변에 대하여 같은 꼴이므로 다른 두 비도 이 값이다.

**3의 증명.** [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (3)에 의해 이 거리는 $2|\operatorname{sa}(A, B, C)|/c$이다. (1)의 첫 식과 둘째 식을 넣는다.

**4의 증명.** [[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (1)에 의해 $\gamma = \pi - (\alpha + \beta)$이다. $\sin\pi = 0$, $\cos\pi = -1$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)) [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)에 의해 $\sin\gamma = \sin(\alpha + \beta)$이고, 이 값은 양수이다. (2)에서 $a = c\sin\alpha/\sin\gamma$이고 $b = c\sin\beta/\sin\gamma$이다. 이 $b$를 (1)의 첫 식 $\frac{1}{2}bc\sin\alpha$에 넣으면 셋째 식을 얻는다.

**5의 증명.** $D = B + t(C - B)$인 실수 $t$가 있고, $D$가 $B$, $C$와 다르므로 $t \ne 0$, $t \ne 1$이다. $A$는 직선 $BC$ 위에 있지 않으므로 $D \ne A$이다. 넓이 (4)와 $\operatorname{sa}(A, B, B) = 0$, $\operatorname{sa}(A, C, C) = 0$에 의해
$$
\begin{aligned}
\operatorname{sa}(A, B, D) &= t\operatorname{sa}(A, B, C), \\
\operatorname{sa}(A, D, C) &= (1 - t)\operatorname{sa}(A, B, C)
\end{aligned}
$$
이고, 두 값은 $0$이 아니다. 세 점 $A$, $B$, $D$와 $A$, $D$, $C$에 (1)의 첫 식을 쓰면
$$
\begin{aligned}
&\frac{c\,|A - D|\sin\angle_A(B, D)}{b\,|A - D|\sin\angle_A(D, C)} \\
&\quad = \frac{|\operatorname{sa}(A, B, D)|}{|\operatorname{sa}(A, D, C)|} = \frac{|t|}{|1 - t|}
\end{aligned}
$$
이다. 한편 $|D - B| = |t|a$이고 $|D - C| = |1 - t|a$이므로 오른쪽은 $|D - B|/|D - C|$이다.
:::

## 예시와 반례

:::example[변이 13, 14, 15인 삼각형]
$A = 0$, $B = 14$, $C = 5 + 12i$이면 $a = 15$, $b = 13$, $c = 14$이고, 세 각의 사인은 [[angle-examples|각의 예]]의 (2)에서 $\frac{12}{13}$, $\frac{4}{5}$, $\frac{56}{65}$입니다. 세 비는
$$
\begin{gathered}
15 \cdot \tfrac{13}{12}, \quad 13 \cdot \tfrac{5}{4}, \\
14 \cdot \tfrac{65}{56}
\end{gathered}
$$
이고 모두 $\frac{65}{4}$입니다. $\operatorname{sa}(A, B, C) = 84$이므로 $\frac{abc}{2 \cdot 84} = \frac{2730}{168}$도 $\frac{65}{4}$입니다.
:::

:::example[강 건너 나무까지의 거리]
$c = 1 + \sqrt{3}$이고 $\alpha = \pi/4$, $\beta = \pi/3$이라 합시다. 덧셈정리로
$$
\begin{aligned}
\sin(\alpha + \beta) &= \tfrac{\sqrt{2}}{2} \cdot \tfrac{1}{2} + \tfrac{\sqrt{2}}{2} \cdot \tfrac{\sqrt{3}}{2} \\
&= \tfrac{\sqrt{2}}{4}(1 + \sqrt{3})
\end{aligned}
$$
이므로 (4)에서 $a = \frac{\sqrt{2}}{2} \cdot \frac{4}{\sqrt{2}} = 2$이고 $b = \frac{\sqrt{3}}{2} \cdot \frac{4}{\sqrt{2}} = \sqrt{6}$입니다. 실제로 $A = 0$, $B = 1 + \sqrt{3}$, $C = \sqrt{3} + \sqrt{3}\,i$가 그런 삼각형입니다.
:::

:::counterexample[사인이 같은 두 각]
$A = 0$, $B = 14$로 두고 $C$를 $5 + 12i$와 $-5 + 12i$로 잡으면 두 경우 모두 $\sin\alpha = \frac{12}{13}$입니다. 그런데 $\alpha$는 앞에서는 예각이고 뒤에서는 둔각입니다. 사인 법칙으로 사인을 구해도 각은 아직 두 가지일 수 있습니다. 코사인은 $\frac{5}{13}$과 $-\frac{5}{13}$으로 다릅니다.
:::

:::counterexample[각이 두 배일 때의 변]
$A = 0$, $B = 1$, $C = \sqrt{3}\,i$이면 $\beta = \pi/3$이고 $\gamma = \pi/6$입니다. $\beta$는 $\gamma$의 두 배이지만, 맞은편 변의 길이는 $b = \sqrt{3}$과 $c = 1$로 두 배가 아닙니다. 두 길이의 비는 사인의 비 $\frac{\sqrt{3}}{2} : \frac{1}{2}$입니다.
:::

## 확인 질문

:::check[삼각형에서 $\sin\alpha = \sin\beta$이면 $a = b$인가?]
그렇습니다. (2)에서 $a = b$가 바로 나옵니다. 두 각이 $\alpha + \beta = \pi$이면서 서로 다를 수 있지 않느냐고 물을 수 있지만, 세 각의 합이 $\pi$이고 $\gamma > 0$이므로 한 삼각형 안에서 그런 일은 없습니다.
:::

:::check[두 변의 길이가 $b$, $c$로 정해진 삼각형 가운데 $|\operatorname{sa}(A, B, C)|$가 가장 큰 것은 어떤 것인가?]
$\alpha$가 직각인 것입니다. (1)에 의해 이 값은 $\frac{1}{2}bc\sin\alpha$이고, $\sin\alpha$는 $1$ 이하이며 $\alpha = \pi/2$일 때 $1$입니다. $0 < \alpha < \pi$에서 $\sin\alpha = 1$이면 $\cos\alpha = 0$이므로 $\alpha = \pi/2$뿐입니다.
:::
