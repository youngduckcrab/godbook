---
title: 몰리의 삼등분선 정리
title_en: Morley's Trisector Theorem
aliases: [몰리의 정리, 몰리 삼각형, 각의 삼등분선 정리, Morley's trisector theorem, Morley triangle]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "삼각형의 세 각을 저마다 셋으로 똑같이 나누는 반직선을 그으면, 변마다 가장 가까운 두 반직선이 만나는 점 셋은 언제나 정삼각형을 이룬다. 그 한 변의 길이는 외접원의 반지름과 세 각의 3분의 1의 사인을 모두 곱한 값의 여덟 배이다."
requires: [complex-field, complex-conjugate, modulus-of-complex-number, cosine-and-sine, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, plane-dot-and-cross, segments-and-rays-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, directed-angle, angle-in-the-plane, angle-sum-of-a-triangle, isometries-of-the-plane, perpendicular-lines-and-feet, reflection-in-a-line, rotations-and-translations-of-the-plane, triangle-congruence, isosceles-triangle, similar-triangles, law-of-sines, triangle-from-given-parts, concyclic-points]
proof: full
sources:
  - ref: planetmath-geometry
    loc: "Morley's theorem, 51-00-MorleysTheorem.tex:36–38; proof of Morley's theorem, 51M04-ProofOfMorleysTheorem.tex:29–67; corollary of Morley's theorem, 51M04-CorollaryOfMorleysTheorem.tex:24–33"
    checked: original
    note: "첫 항목은 정리의 진술이다. 둘째 항목은 'due to A. Letac'라고 밝힌 증명으로, 사인 법칙과 코사인 법칙으로 한 변의 길이를 셈한다. (3)과 (4)의 길이의 식이 거기 나오고, (3)과 (4)의 증명은 그 순서를 따르되 마지막에 코사인 법칙 대신 합동을 쓴다. 이 항목의 X, P, Q 가 거기서는 차례로 R, P, Q 이다. 세 교점이 있다는 것은 따로 말하지 않는다. 셋째 항목은 꼭짓점 하나를 한없이 멀리 보낸 경우를 형식을 갖추지 않고 설명하는데, 이 항목은 그것을 다루지 않는다."
  - ref: hol-light-plane-geometry
    loc: "MORLEY, 100/morley.ml:301; ALGEBRAIC_LEMMA, 100/morley.ml:228"
    checked: original
    note: "회전 셋의 세제곱을 합성하면 항등함수라는 것에서 정삼각형을 얻는 증명으로, (2)의 증명의 길이다. 파일 첫머리에 콘(A. Connes)의 논문 'A new proof of Morley's theorem'을 형식화했다고 적혀 있다. 세 교점은 삼각형의 볼록 껍질에 든다고 가정하고, 마지막 항등식은 자동 계산에 맡긴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
평면의 점과 거리는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], $\operatorname{sa}$와 직선의 같은 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형과 그 안쪽은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 각 $\angle$은 [[angle-in-the-plane|평면의 각]], 정삼각형은 [[isosceles-triangle|이등변삼각형과 정삼각형]]의 것이다.

$ABC$가 삼각형이라 하자. $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$라 하고, 이 세 각을 $3$으로 나눈 것을
$$
\alpha_1 = \frac{\alpha}{3}, \quad \beta_1 = \frac{\beta}{3}, \quad \gamma_1 = \frac{\gamma}{3}
$$
이라 하자. [[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (1)에 의해 $\alpha_1 + \beta_1 + \gamma_1 = \dfrac{\pi}{3}$이다. $R$은 $A$, $B$, $C$를 지나는 원의 반지름이다([[concyclic-points|한 원 위의 점]]의 (1)).

다음이 성립한다.

1. (**변마다 점 하나**) 직선 $BC$의 $A$와 같은 쪽에 있고
   $$
   \begin{gathered}
   \angle_B(C, P) = \beta_1, \\
   \angle_C(B, P) = \gamma_1
   \end{gathered}
   $$
   인 점 $P$가 정확히 하나 있다. 마찬가지로 직선 $CA$의 $B$와 같은 쪽에 있고 $\angle_C(A, Q) = \gamma_1$, $\angle_A(C, Q) = \alpha_1$인 점 $Q$와, 직선 $AB$의 $C$와 같은 쪽에 있고 $\angle_A(B, X) = \alpha_1$, $\angle_B(A, X) = \beta_1$인 점 $X$가 정확히 하나씩 있다. 세 점은 모두 삼각형 $ABC$의 안쪽에 있고 서로 다르다. 또
   $$
   \begin{aligned}
   \angle_A(B, X) &= \angle_A(X, Q) \\
   &= \angle_A(Q, C) = \alpha_1
   \end{aligned}
   $$
   이다. 곧 두 반직선 $AX$, $AQ$가 각 $\alpha$를 셋으로 똑같이 나눈다. $B$에서는 두 반직선 $BP$, $BX$가 $\beta$를, $C$에서는 두 반직선 $CQ$, $CP$가 $\gamma$를 셋으로 똑같이 나눈다.
2. (**몰리의 삼등분선 정리**) $PQX$는 정삼각형이고, $\operatorname{sa}(P, Q, X)$의 부호는 $\operatorname{sa}(A, B, C)$의 부호와 같다.
3. (**한 변의 길이**) 정삼각형 $PQX$의 한 변의 길이는
   $$
   8R\sin\alpha_1\sin\beta_1\sin\gamma_1
   $$
   이다.
4. (꼭짓점 쪽의 삼각형) $AXQ$는 삼각형이고 그 각은
   $$
   \begin{gathered}
   \angle_A(X, Q) = \alpha_1, \\
   \angle_X(A, Q) = \frac{\pi}{3} + \beta_1, \\
   \angle_Q(X, A) = \frac{\pi}{3} + \gamma_1
   \end{gathered}
   $$
   이다. $A$에서 두 점까지의 거리는
   $$
   \begin{aligned}
   |A - Q| &= 8R\sin\beta_1\sin\gamma_1 \\
   &\qquad \cdot \sin\Bigl(\frac{\pi}{3} + \beta_1\Bigr), \\
   |A - X| &= 8R\sin\beta_1\sin\gamma_1 \\
   &\qquad \cdot \sin\Bigl(\frac{\pi}{3} + \gamma_1\Bigr)
   \end{aligned}
   $$
   이다. $B$와 $C$에서도 글자를 차례로 돌린 식이 성립한다.
:::

:::english
Points of the plane and distances are as in "Segments and Rays in the Plane", $\operatorname{sa}$ and the sides of a line as in "Signed Area and the Two Sides of a Line", triangles and their interiors as in "Barycentric Coordinates with Respect to a Triangle", the angle $\angle$ as in "Angles in the Plane", and equilateral triangles as in "Isosceles and Equilateral Triangles".

Let $ABC$ be a triangle, let $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$, and put
$$
\alpha_1 = \frac{\alpha}{3}, \quad \beta_1 = \frac{\beta}{3}, \quad \gamma_1 = \frac{\gamma}{3}.
$$
By (1) of "The Angle Sum of a Triangle", $\alpha_1 + \beta_1 + \gamma_1 = \dfrac{\pi}{3}$. Let $R$ be the radius of the circle through $A$, $B$, $C$ ((1) of "Concyclic Points").

The following hold.

1. (**One point for each side**) There is exactly one point $P$ on the side of the line $BC$ containing $A$ with
   $$
   \begin{gathered}
   \angle_B(C, P) = \beta_1, \\
   \angle_C(B, P) = \gamma_1.
   \end{gathered}
   $$
   Likewise there is exactly one point $Q$ on the side of the line $CA$ containing $B$ with $\angle_C(A, Q) = \gamma_1$, $\angle_A(C, Q) = \alpha_1$, and exactly one point $X$ on the side of the line $AB$ containing $C$ with $\angle_A(B, X) = \alpha_1$, $\angle_B(A, X) = \beta_1$. The three points are in the interior of the triangle $ABC$ and are distinct. Moreover
   $$
   \begin{aligned}
   \angle_A(B, X) &= \angle_A(X, Q) \\
   &= \angle_A(Q, C) = \alpha_1,
   \end{aligned}
   $$
   that is, the rays $AX$ and $AQ$ trisect the angle $\alpha$. At $B$ the rays $BP$ and $BX$ trisect $\beta$, and at $C$ the rays $CQ$ and $CP$ trisect $\gamma$.
2. (**Morley's trisector theorem**) $PQX$ is an equilateral triangle, and $\operatorname{sa}(P, Q, X)$ has the same sign as $\operatorname{sa}(A, B, C)$.
3. (**Side length**) The side length of the equilateral triangle $PQX$ is
   $$
   8R\sin\alpha_1\sin\beta_1\sin\gamma_1.
   $$
4. (The triangles at the vertices) $AXQ$ is a triangle, with angles
   $$
   \begin{gathered}
   \angle_A(X, Q) = \alpha_1, \\
   \angle_X(A, Q) = \frac{\pi}{3} + \beta_1, \\
   \angle_Q(X, A) = \frac{\pi}{3} + \gamma_1.
   \end{gathered}
   $$
   The distances from $A$ to the two points are
   $$
   \begin{aligned}
   |A - Q| &= 8R\sin\beta_1\sin\gamma_1 \\
   &\qquad \cdot \sin\Bigl(\frac{\pi}{3} + \beta_1\Bigr), \\
   |A - X| &= 8R\sin\beta_1\sin\gamma_1 \\
   &\qquad \cdot \sin\Bigl(\frac{\pi}{3} + \gamma_1\Bigr).
   \end{aligned}
   $$
   The formulas obtained by permuting the letters cyclically hold at $B$ and $C$.
:::

## 직관

각을 둘로 나누는 직선 셋은 한 점에서 만납니다. 셋으로 나누면 꼭짓점마다 반직선이 둘씩 생깁니다. 변 $BC$에 가까운 것은 $B$에서 나온 반직선 하나와 $C$에서 나온 반직선 하나이고, 이 둘이 만나는 점이 $P$입니다. 변마다 이런 점이 하나씩 있어 모두 셋이고, 이 세 점은 처음 삼각형의 모양과 상관없이 정삼각형을 이룹니다.

(2)의 증명은 회전으로 합니다. $A$, $B$, $C$가 시계 반대 방향으로 놓였다고 하고, 시계 반대 방향으로 $A$ 둘레로 $2\alpha_1$, $B$ 둘레로 $2\beta_1$, $C$ 둘레로 $2\gamma_1$만큼 도는 회전 셋을 생각합니다. $P$는 변 $BC$에서 각 $\beta_1$, $\gamma_1$만큼 떨어져 있습니다. 그래서 $C$ 둘레로 $2\gamma_1$만큼 돌리면 $P$는 변 $BC$에 비친 자리로 가고, $B$ 둘레로 $2\beta_1$만큼 돌리면 제자리로 돌아옵니다. 곧 $P$, $Q$, $X$는 두 회전을 이어서 한 사상의 고정점입니다.

각각의 회전을 세 번 되풀이하면 $2\alpha$, $2\beta$, $2\gamma$만큼 도는 회전이 됩니다. 이것들은 변에 대한 반사 두 개씩으로 쪼개지고, 차례로 이으면 이웃한 반사가 모두 지워져 아무것도 움직이지 않습니다. 이 사실 하나를 식으로 적으면 고정점 셋 사이의 관계가 되고, 그것이 정삼각형의 판정식입니다.

(3)과 (4)의 증명은 길이를 직접 셈합니다. 얻은 식 $8R\sin\alpha_1\sin\beta_1\sin\gamma_1$이 세 각에 대해 대칭이므로, 세 변의 길이가 같다는 것이 여기서도 다시 나옵니다. 앞의 증명은 왜 정삼각형인지를, 뒤의 증명은 얼마나 큰지를 알려 줍니다.

:::figure{name="morley-theorem" alt="세 각이 81도, 39도, 60도인 삼각형 ABC. 꼭짓점마다 각을 셋으로 나누는 반직선이 둘씩 있고, 변마다 가장 가까운 두 반직선의 교점 P, Q, X가 삼각형 안쪽에서 작은 정삼각형을 이룬다."}
$\alpha$와 $\beta$를 바꾸면 삼각형의 모양은 달라지지만 $PQX$는 언제나 정삼각형입니다. $R = 1$로 두고 (3)의 식으로 구한 한 변의 길이를 아래에 어림으로 적었습니다. $\alpha = 90^\circ$, $\beta = 45^\circ$이면 아래의 첫 예시와 같은 모양입니다.
:::

## 증명

:::idea
$A$, $B$, $C$ 둘레로 $2\alpha_1$, $2\beta_1$, $2\gamma_1$만큼 도는 회전을 $f_A$, $f_B$, $f_C$라 한다. $P$, $Q$, $X$는 차례로 $f_B \circ f_C$, $f_C \circ f_A$, $f_A \circ f_B$의 고정점이다. 세 회전의 세제곱을 이은 것이 항등함수라는 사실에서 $P + \omega Q + \omega^2X = 0$을 얻는다.
:::

:::hint[점이 있다는 것]
$\operatorname{sa}(A, B, C) > 0$일 때 $P = B + t\exp(i\beta_1)(C - B)$로 두고, $C$에서 본 각이 $\gamma_1$이 되도록 양수 $t$를 정한다. 삼각형 $BCP$에 사인 법칙을 쓰면 $t$가 짐작된다.
:::

:::hint[회전의 세제곱]
$A$ 둘레로 $2\alpha$만큼 도는 회전은 직선 $AB$에 대한 반사 뒤에 직선 $AC$에 대한 반사를 이은 것이다.
:::

:::hint[길이]
$\sin 3x = 4\sin x\sin\bigl(\frac{\pi}{3} + x\bigr)\sin\bigl(\frac{\pi}{3} - x\bigr)$이고 $\alpha_1 + \gamma_1 = \frac{\pi}{3} - \beta_1$이다.
:::

:::proof
아래에서 "각 (8)" 등은 [[angle-in-the-plane|평면의 각]], "방향각 (1)" 등은 [[directed-angle|방향각]], "회전 (3)" 등은 [[rotations-and-translations-of-the-plane|회전과 평행이동]]의 번호이다. 삼각형의 각은 모두 $0$보다 크고 $\pi$보다 작으므로 $\alpha_1$, $\beta_1$, $\gamma_1$은 양수이다. 합이 $\frac{\pi}{3}$이므로 셋 다 $\frac{\pi}{3}$보다 작다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)). $a = |B - C|$, $b = |C - A|$, $c = |A - B|$로 쓴다.

**$\operatorname{sa}(A, B, C) > 0$인 경우로 줄이기.** 켤레를 취하는 함수 $Z \to \overline{Z}$는 도는 방향을 뒤집는 등거리사상이다. [[isometries-of-the-plane|평면의 등거리사상]]의 (3)에 의해 이 함수는 거리, 각, 직선의 같은 쪽, 삼각형의 안쪽을 지키고 $\operatorname{sa}$의 부호를 뒤집는다. 그러므로 네 결론은 $ABC$에서 성립하는 것과 $\overline{A}\,\overline{B}\,\overline{C}$에서 성립하는 것이 같은 말이고, $\operatorname{sa}(A, B, C) > 0$이라 해도 된다. 이때 $\operatorname{sa}(B, C, A) = \operatorname{sa}(C, A, B) = \operatorname{sa}(A, B, C) > 0$이므로, 세 꼭짓점의 이름을 $A \to B \to C \to A$로 돌려도 가정이 그대로이다. 이때 $P$, $Q$, $X$의 조건도 $P \to Q \to X \to P$로 돌아간다. 아래에서 "차례로 돌려"는 이 뜻이다.

**1의 증명.** (점이 있다) $\beta_1 + \gamma_1 < \frac{\pi}{3}$이므로 $\sin(\beta_1 + \gamma_1) > 0$이다.
$$
\begin{gathered}
t = \frac{\sin\gamma_1}{\sin(\beta_1 + \gamma_1)}, \\
P = B + t\exp(i\beta_1)(C - B)
\end{gathered}
$$
로 두면 $t > 0$이다. 덧셈정리에 의해
$$
\begin{aligned}
&\sin(\beta_1 + \gamma_1) - \sin\gamma_1\exp(i\beta_1) \\
&\quad = \sin\beta_1\cos\gamma_1 - i\sin\beta_1\sin\gamma_1 \\
&\quad = \sin\beta_1\exp(-i\gamma_1)
\end{aligned}
$$
이므로
$$
\begin{aligned}
P - C &= \bigl(1 - t\exp(i\beta_1)\bigr)(B - C) \\
&= \frac{\sin\beta_1}{\sin(\beta_1 + \gamma_1)}\exp(-i\gamma_1) \\
&\qquad \cdot (B - C)
\end{aligned}
$$
이다. 따라서 방향각 (1)의 (i)에 의해
$$
\begin{gathered}
\beta_1 \in \operatorname{dang}_B(C, P), \\
-\gamma_1 \in \operatorname{dang}_C(B, P)
\end{gathered}
$$
이고, 각의 정의에 의해 $\angle_B(C, P) = \beta_1$, $\angle_C(B, P) = \gamma_1$이다. 또 $\operatorname{crs}(C - B, P - B) = ta^2\sin\beta_1 > 0$이고 $\operatorname{crs}(C - B, A - B) = 2\operatorname{sa}(B, C, A) > 0$이므로 $P$는 직선 $BC$의 $A$와 같은 쪽에 있다.

(하나뿐이다) $P_1$도 같은 조건을 만족한다고 하자. 각 (8)에 의해 $P_1$은 반직선 $BP$ 위에 있고 반직선 $CP$ 위에도 있다. 직선 $BP$와 직선 $CP$는 서로 다르다. 같다면 그 직선은 $B$와 $C$를 지나므로 직선 $BC$이고, $P$가 직선 $BC$ 위에 있게 되기 때문이다. 다른 두 직선은 많아야 한 점에서 만나므로 $P_1 = P$이다.

$Q$와 $X$는 차례로 돌려 얻는다. 이때 다음도 함께 얻는다.
$$
\begin{gathered}
\gamma_1 \in \operatorname{dang}_C(A, Q), \\
-\alpha_1 \in \operatorname{dang}_A(C, Q), \\
\alpha_1 \in \operatorname{dang}_A(B, X), \\
-\beta_1 \in \operatorname{dang}_B(A, X)
\end{gathered}
$$

(안쪽) $P$와 $A$는 직선 $BC$의 같은 쪽에 있고 $\angle_B(C, P) = \beta_1 < \beta = \angle_B(C, A)$이므로, 각 (9)에 의해 $P = B + s(C - B) + r(A - B)$인 양수 $s$, $r$이 있다. 곧 $P$의 무게중심좌표에서 $A$의 자리는 $r$, $C$의 자리는 $s$로 모두 양수이다. $C$에서 같은 논법을 쓰면 $B$의 자리도 양수이다. 그러므로 $P$는 안쪽에 있고, 차례로 돌리면 $Q$와 $X$도 안쪽에 있다.

(각을 셋으로 나눈다) $Q$가 안쪽에 있으므로 $Q = A + s(B - A) + r(C - A)$인 양수 $s$, $r$이 있고, 각 (6)에 의해 $\angle_A(B, Q) + \angle_A(Q, C) = \alpha$이다. 따라서 $\angle_A(B, Q) = 3\alpha_1 - \alpha_1 = 2\alpha_1$이다. $X$와 $Q$는 모두 안쪽의 점이어서 직선 $AB$의 $C$와 같은 쪽에 있고 $\angle_A(B, X) = \alpha_1 < 2\alpha_1$이므로, 각 (9)에 의해 $X = A + s'(B - A) + r'(Q - A)$인 양수 $s'$, $r'$이 있다. $A$, $B$, $Q$는 한 직선 위에 있지 않으므로 다시 각 (6)에 의해 $\angle_A(B, X) + \angle_A(X, Q) = 2\alpha_1$이고 $\angle_A(X, Q) = \alpha_1$이다. $B$와 $C$에서는 차례로 돌린다.

$\angle_A(X, Q) = \alpha_1$은 $0$도 $\pi$도 아니므로 각 (3)의 (ii)에 의해 $A$, $X$, $Q$는 한 직선 위에 있지 않다. 특히 $X \ne Q$이고, 차례로 돌리면 $P$, $Q$, $X$는 서로 다르다.

**2의 증명.** (고정점)
$$
\begin{gathered}
f_A = \operatorname{turn}_{A, 2\alpha_1}, \quad f_B = \operatorname{turn}_{B, 2\beta_1}, \\
f_C = \operatorname{turn}_{C, 2\gamma_1}
\end{gathered}
$$
로 두자. $P'$이 직선 $BC$에 대한 $P$의 대칭점이라 하자. 이 반사는 $B$와 $C$를 고정하고 도는 방향을 뒤집는 등거리사상이다. 그래서 $|P' - B| = |P - B|$, $|P' - C| = |P - C|$이고, 평면의 등거리사상의 (3)의 (vii)에 의해
$$
\begin{gathered}
-\beta_1 \in \operatorname{dang}_B(C, P'), \\
\gamma_1 \in \operatorname{dang}_C(B, P')
\end{gathered}
$$
이다. 방향각 (3)과 (2)에 의해 $\gamma_1 \in \operatorname{dang}_C(P, B)$이고 $2\gamma_1 \in \operatorname{dang}_C(P, P')$이며, $\beta_1 \in \operatorname{dang}_B(P', C)$이고 $2\beta_1 \in \operatorname{dang}_B(P', P)$이다. 회전 (4)에 의해 $f_C(P) = P'$이고 $f_B(P') = P$이므로 $f_B(f_C(P)) = P$이다. 차례로 돌리면
$$
\begin{gathered}
f_B(f_C(P)) = P, \\
f_C(f_A(Q)) = Q, \\
f_A(f_B(X)) = X
\end{gathered}
$$
이다.

(세제곱의 합성) $f^3 = f \circ f \circ f$로 쓴다. 직선 $AB$, $BC$, $CA$에 대한 반사를 $\rho_{AB}$, $\rho_{BC}$, $\rho_{CA}$라 하자. 회전 (2)의 (ii)에 의해 $f_A^3 = \operatorname{turn}_{A, 6\alpha_1} = \operatorname{turn}_{A, 2\alpha}$이다. $\operatorname{sa}(A, B, C) > 0$이므로 삼각형의 각의 합의 (6)에 의해 $\alpha \in \operatorname{dang}_A(B, C)$, 곧 $\alpha \in \arg\frac{C - A}{B - A}$이고, 회전 (3)의 (i)에 의해 $f_A^3 = \rho_{CA} \circ \rho_{AB}$이다. 차례로 돌리면 $f_B^3 = \rho_{AB} \circ \rho_{BC}$, $f_C^3 = \rho_{BC} \circ \rho_{CA}$이다. 같은 반사를 두 번 이으면 항등함수이므로([[reflection-in-a-line|직선에 대한 반사]]의 (1))
$$
\begin{aligned}
&f_A^3 \circ f_B^3 \circ f_C^3 \\
&\quad = \rho_{CA} \circ \rho_{AB} \circ \rho_{AB} \\
&\qquad \circ \rho_{BC} \circ \rho_{BC} \circ \rho_{CA}
\end{aligned}
$$
는 항등함수이다.

(식으로 쓰기) $u_1 = \exp(2i\alpha_1)$, $u_2 = \exp(2i\beta_1)$, $u_3 = \exp(2i\gamma_1)$이라 하면 회전의 정의에서
$$
\begin{gathered}
f_A(Z) = u_1Z + v_1, \\
f_B(Z) = u_2Z + v_2, \\
f_C(Z) = u_3Z + v_3
\end{gathered}
$$
인 복소수 $v_1$, $v_2$, $v_3$이 있다. $\omega = \exp\bigl(\frac{2\pi i}{3}\bigr)$라 하면 $\alpha_1 + \beta_1 + \gamma_1 = \frac{\pi}{3}$이므로 $u_1u_2u_3 = \omega$이다. $\omega^3 = 1$이고 $1 + \omega + \omega^2 = 0$이다. $0 < 2\alpha_1 < \frac{2\pi}{3} < \pi$이므로 각 (1)의 (ii)에 의해 $\cos 2\alpha_1 > \cos\frac{2\pi}{3}$이고 $u_1 \ne \omega$이다. 마찬가지로 $u_2 \ne \omega$, $u_3 \ne \omega$이다.

$j = 1, 2, 3$에 대하여 $s_j = u_j^2 + u_j + 1$로 두자. $f_A^3(Z) = u_1^3Z + s_1v_1$이고 다른 둘도 같은 꼴이므로, 항등함수 $f_A^3 \circ f_B^3 \circ f_C^3$의 $0$에서의 값은
$$
\begin{aligned}
&s_1v_1 + u_1^3s_2v_2 \\
&\quad + u_1^3u_2^3s_3v_3 = 0
\end{aligned} \qquad (*)
$$
이다.

고정점의 식 $P = u_2(u_3P + v_3) + v_2$에서 $(1 - u_2u_3)P = u_2v_3 + v_2$이다. 양쪽에 $u_1$을 곱하면 $u_1u_2u_3 = \omega$에 의해 첫째 식이 되고, 나머지는 차례로 돌려 얻는다.
$$
\begin{aligned}
(u_1 - \omega)P &= u_1(u_2v_3 + v_2), \\
(u_2 - \omega)Q &= u_2(u_3v_1 + v_3), \\
(u_3 - \omega)X &= u_3(u_1v_2 + v_1)
\end{aligned}
$$

(큰 항등식) $m = (u_1 - \omega)(u_2 - \omega)(u_3 - \omega)$, $W = P + \omega Q + \omega^2X$로 두자. $m \ne 0$이다. 위의 세 식을 넣어 $mW$를 $v_1$, $v_2$, $v_3$으로 정리하면 계수는 다음과 같다. 계산에서 $u_1u_2u_3 = \omega$, $\omega^3 = 1$과
$$
(u_j - \omega)(\omega^2 - u_j) = -s_j
$$
를 쓴다. 뒤의 식은 $\omega + \omega^2 = -1$, $\omega \cdot \omega^2 = 1$에서 나온다.

$v_1$은 $Q$와 $X$에 나타나고, 그 계수는
$$
\begin{aligned}
&(u_1 - \omega)u_3\bigl(\omega u_2(u_3 - \omega) \\
&\qquad + \omega^2(u_2 - \omega)\bigr) \\
&\quad = (u_1 - \omega)u_3(\omega u_2u_3 - 1) \\
&\quad = \frac{u_3}{u_1}(u_1 - \omega)(\omega^2 - u_1) \\
&\quad = -\frac{u_3}{u_1}s_1
\end{aligned}
$$
이다. $v_2$는 $P$와 $X$에 나타나고, 그 계수는
$$
\begin{aligned}
&(u_2 - \omega)u_1\bigl((u_3 - \omega) \\
&\qquad + \omega^2u_3(u_1 - \omega)\bigr) \\
&\quad = (u_2 - \omega)u_1(\omega^2u_1u_3 - \omega) \\
&\quad = \frac{\omega u_1}{u_2}(u_2 - \omega)(\omega^2 - u_2) \\
&\quad = -\frac{\omega u_1}{u_2}s_2
\end{aligned}
$$
이다. $v_3$은 $P$와 $Q$에 나타나고, 그 계수는
$$
\begin{aligned}
&(u_3 - \omega)u_2\bigl(u_1(u_2 - \omega) \\
&\qquad + \omega(u_1 - \omega)\bigr) \\
&\quad = (u_3 - \omega)u_2(u_1u_2 - \omega^2) \\
&\quad = \frac{\omega^2u_2}{u_3}(u_3 - \omega)(\omega^2 - u_3) \\
&\quad = -\frac{\omega^2u_2}{u_3}s_3
\end{aligned}
$$
이다. 세 계수에 $-\frac{u_1}{u_3}$을 곱하면 차례로
$$
\begin{gathered}
s_1, \\
\frac{\omega u_1^2}{u_2u_3}s_2 = u_1^3s_2, \\
\frac{\omega^2u_1u_2}{u_3^2}s_3 = u_1^3u_2^3s_3
\end{gathered}
$$
이 된다. $\frac{\omega}{u_2u_3} = u_1$과 $\frac{\omega}{u_3} = u_1u_2$를 썼다. 그러므로 $-\frac{u_1}{u_3}mW$는 $(*)$의 왼쪽과 같아서 $0$이고, $W = 0$이다.

(정삼각형) $P + \omega Q + \omega^2X = 0$이므로 [[similar-triangles|삼각형의 닮음 조건]]의 (6)에 의해 $P = Q = X$이거나, $PQX$는 $\operatorname{sa}(P, Q, X) > 0$인 정삼각형이다. (1)에서 세 점은 서로 다르므로 뒤의 경우이다.

**4의 증명.** 모든 실수 $x$에 대하여
$$
\begin{aligned}
&4\sin x\sin\Bigl(\frac{\pi}{3} + x\Bigr)\sin\Bigl(\frac{\pi}{3} - x\Bigr) \\
&\quad = 4\sin x\Bigl(\frac{3}{4}(\cos x)^2 - \frac{1}{4}(\sin x)^2\Bigr) \\
&\quad = 3\sin x - 4(\sin x)^3 \\
&\quad = \sin 3x
\end{aligned}
$$
이다. 첫째 등호는 덧셈정리와 $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$, $\cos\frac{\pi}{3} = \frac{1}{2}$([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2))이고, 마지막은 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (4)이다.

[[law-of-sines|사인 법칙]]의 (2)와 한 원 위의 점의 (1)의 $R$의 식을 견주면 $b = 2R\sin\beta = 2R\sin 3\beta_1$이다. $Q$는 직선 $CA$ 위에 있지 않으므로 $CAQ$는 삼각형이고, $C$와 $A$에서의 각은 $\gamma_1$, $\alpha_1$이다. $\alpha_1 + \gamma_1 = \frac{\pi}{3} - \beta_1$이므로 사인 법칙의 (4)에 의해
$$
\begin{aligned}
|A - Q| &= \frac{b\sin\gamma_1}{\sin(\gamma_1 + \alpha_1)} \\
&= \frac{2R\sin 3\beta_1\sin\gamma_1}{\sin\bigl(\frac{\pi}{3} - \beta_1\bigr)} \\
&= 8R\sin\beta_1\sin\gamma_1 \\
&\qquad \cdot \sin\Bigl(\frac{\pi}{3} + \beta_1\Bigr)
\end{aligned}
$$
이다. 삼각형 $ABX$에서 $c = 2R\sin 3\gamma_1$과 $\alpha_1 + \beta_1 = \frac{\pi}{3} - \gamma_1$로 똑같이 하면 $|A - X|$의 식이 나온다.

$d = 8R\sin\beta_1\sin\gamma_1$이라 하자. 세 양수 $\alpha_1$, $\frac{\pi}{3} + \beta_1$, $\frac{\pi}{3} + \gamma_1$의 합은 $\pi$이다. [[triangle-from-given-parts|주어진 변과 각으로 삼각형 정하기]]의 (3)에 의해, $A_0$, $X_0$, $Q_0$에서의 각이 차례로 이 세 수이고 $|X_0 - Q_0| = d\sin\alpha_1$인 삼각형 $A_0X_0Q_0$이 있다. 사인 법칙의 (2)에 의해
$$
\begin{aligned}
|A_0 - Q_0| &= d\sin\Bigl(\frac{\pi}{3} + \beta_1\Bigr) \\
&= |A - Q|, \\
|A_0 - X_0| &= d\sin\Bigl(\frac{\pi}{3} + \gamma_1\Bigr) \\
&= |A - X|
\end{aligned}
$$
이다. (1)에 의해 $\angle_A(X, Q) = \alpha_1 = \angle_{A_0}(X_0, Q_0)$이므로 [[triangle-congruence|삼각형의 합동]]의 (3)에 의해 $(A, X, Q)$와 $(A_0, X_0, Q_0)$은 합동이다. 그러므로 $AXQ$는 삼각형이고 그 각은 진술에 적은 것과 같으며
$$
\begin{aligned}
|X - Q| &= d\sin\alpha_1 \\
&= 8R\sin\alpha_1\sin\beta_1\sin\gamma_1
\end{aligned}
$$
이다. $B$와 $C$에서는 차례로 돌린다.

**3의 증명.** 방금 얻은 $|X - Q|$의 식이다. 차례로 돌려도 식이 그대로이므로 $|Q - P|$와 $|P - X|$도 같은 값이다.
:::

## 예시와 반례

:::example[직각이등변삼각형]
$A = i$, $B = -1$, $C = 1$이면 세 각은 $90^\circ$, $45^\circ$, $45^\circ$이고, 원 $|Z| = 1$이 세 점을 지나므로 $R = 1$입니다. $\alpha_1 = 30^\circ$, $\beta_1 = \gamma_1 = 15^\circ$입니다. $(\sin 15^\circ)^2 = \frac{1 - \cos 30^\circ}{2} = \frac{2 - \sqrt{3}}{4}$이므로 정삼각형의 한 변은
$$
8 \cdot \frac{1}{2} \cdot \frac{2 - \sqrt{3}}{4} = 2 - \sqrt{3}
$$
입니다.

세 점을 직접 구해 맞추어 봅시다. $P$는 $B$에서 $15^\circ$로 올라간 반직선과 $C$에서 $15^\circ$로 올라간 반직선의 교점이고 $\tan 15^\circ = 2 - \sqrt{3}$이므로 $P = (2 - \sqrt{3})i$입니다. 다른 두 점은 $Q = \frac{2 - \sqrt{3}}{2} + \frac{1}{2}i$, $X = -\frac{2 - \sqrt{3}}{2} + \frac{1}{2}i$입니다. $|Q - X| = 2 - \sqrt{3}$이고, $P$에서 직선 $QX$까지의 거리는 $\frac{1}{2} - (2 - \sqrt{3}) = \sqrt{3} - \frac{3}{2} = \frac{\sqrt{3}}{2}(2 - \sqrt{3})$으로 한 변이 $2 - \sqrt{3}$인 정삼각형의 높이와 같습니다.
:::

:::example[꼭짓점이 0, 14, 5 + 12i 인 삼각형]
$A = 0$, $B = 14$, $C = 5 + 12i$에서 세 변의 길이는 $a = 15$, $b = 13$, $c = 14$이고 넓이는 $84$이므로 $R = \frac{15 \cdot 13 \cdot 14}{4 \cdot 84} = \frac{65}{8}$입니다. 세 각은 약 $67.38^\circ$, $53.13^\circ$, $59.49^\circ$이고, $3$으로 나누면 약 $22.46^\circ$, $17.71^\circ$, $19.83^\circ$입니다. 한 변의 길이는 $65\sin\alpha_1\sin\beta_1\sin\gamma_1$로 약 $2.56$입니다.
:::

:::counterexample[각을 넷으로 나눌 때]
앞의 직각이등변삼각형에서 각을 셋 대신 넷으로 똑같이 나누고, 변마다 가장 가까운 두 반직선의 교점을 잡아 봅시다. 변 $BC$에서는 약 $0.199i$, 다른 두 변에서는 약 $\pm 0.190 + 0.541i$가 나옵니다. 세 변의 길이는 약 $0.380$, $0.392$, $0.392$로 정삼각형이 아닙니다. 넷으로 나누면 정리의 결론이 깨집니다. 셋으로 나눈다는 것은 증명에서 $u_1u_2u_3 = \omega$, 곧 세 회전각의 합이 $\frac{2\pi}{3}$라는 데서 쓰입니다.
:::

## 확인 질문

:::check[한 변이 $1$인 정삼각형에서 $PQX$의 한 변의 길이는 얼마인가?]
$R = \frac{1}{\sqrt{3}}$이고 $\alpha_1 = \beta_1 = \gamma_1 = 20^\circ$이므로 $\frac{8}{\sqrt{3}}(\sin 20^\circ)^3$, 약 $0.185$입니다.
:::

:::check[$P$에서 본 변 $BC$의 각 $\angle_P(B, C)$는 얼마인가?]
삼각형 $PBC$에서 $B$와 $C$에서의 각이 $\beta_1$, $\gamma_1$이므로 $\pi - \beta_1 - \gamma_1$입니다. $\beta_1 + \gamma_1 = \frac{\pi}{3} - \alpha_1$이므로 $\frac{2\pi}{3} + \alpha_1$과 같습니다.
:::

:::check[직선 $AP$는 언제나 $Q$와 $X$의 중점을 지나는가?]
아닙니다. $PQX$가 정삼각형이어서 $|P - Q| = |P - X|$이므로, 직선 $AP$가 $Q$와 $X$의 중점을 지난다는 것은 $|A - Q| = |A - X|$라는 것과 같은 말입니다. 직선 $AP$가 중점을 지나면 그 직선이 $Q$와 $X$의 수직이등분선이고, 거꾸로 $|A - Q| = |A - X|$이면 $A$와 $P$가 모두 수직이등분선 위에 있기 때문입니다. (4)에 의해 이것은 $\sin\bigl(\frac{\pi}{3} + \beta_1\bigr) = \sin\bigl(\frac{\pi}{3} + \gamma_1\bigr)$이라는 말입니다. 두 각은 삼각형 $AXQ$의 두 각이어서 합이 $\pi$보다 작으므로 두 각이 같아야 하고, 그래서 $\beta = \gamma$일 때만 그렇습니다.
:::
