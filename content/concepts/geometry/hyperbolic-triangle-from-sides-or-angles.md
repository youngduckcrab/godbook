---
title: 세 변이나 세 각으로 정해지는 삼각형
title_en: Congruence and Existence of Hyperbolic Triangles
aliases: [쌍곡 삼각형의 합동, 쌍곡 삼각형의 존재, 세 각으로 정해지는 쌍곡 삼각형, 세 변으로 정해지는 쌍곡 삼각형, congruent hyperbolic triangles, AAA congruence, SSS congruence]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "두 쌍곡 삼각형이 합동인 것은 세 변의 길이가 같은 것과도, 세 각이 같은 것과도 같음을 증명한다. 두 변과 끼인 각, 한 변과 양 끝 각으로도 합동이 정해진다. 어떤 세 길이와 어떤 세 각이 쌍곡 삼각형을 이루는지도 가려내어, 합이 π 보다 작은 세 양수는 언제나 어떤 쌍곡 삼각형의 세 각임을 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, cosine-and-sine, definition-of-pi, inverse-cosine, trigonometric-addition-formulas, special-linear-group, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, hyperbolic-distance, hyperbolic-isometry, hyperbolic-line, hyperbolic-segments-and-rays, hyperbolic-angle, hyperbolic-law-of-cosines, hyperbolic-law-of-sines, angle-sum-of-a-hyperbolic-triangle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "13 Geometry of the h-plane, D Hyperbolic triangles, 13.11 AAA congruence condition, p.108–109; 12 Hyperbolic plane, D Axioms, 12.19 Claim, p.100–101; 11 Neutral plane, A Two angles of a triangle, 11.7 Exercise, p.85"
    checked: original
    note: "출처의 13.11 은 세 각이 같은 두 h-triangle 이 합동이라는 것이고, 한 삼각형을 다른 삼각형 안에 옮겨 놓고 defect 를 견주어 증명한다. 이 항목은 각의 코사인 법칙이 세 변을 정한다는 것에서 얻는다. 12.19 는 두 변과 끼인 각에 관한 합동이다. 11.7 은 한 변과 그 한 끝 각, 맞은편 각으로 합동을 말하는 연습문제이고 이 항목은 그 조건을 다루지 않는다."
  - ref: martelli-geometric-topology
    loc: "2.1.6 The Poincaré disc, Exercise 2.1.18, p.51; 3.3.1 Triangles, Exercise 3.3.2, p.83, Exercise 3.3.3, p.84"
    checked: original
    note: "2.1.18 은 합이 π 보다 작은 세 양수를 각으로 갖는 삼각형이 있고 등거리사상을 빼면 하나라는 연습문제이다. (3)과 (1)의 내용이다. 3.3.2 는 π/2 이하인 세 양수를 각으로 갖는 삼각형이 각의 합에 따라 쌍곡, 유클리드, 구면 가운데 하나에 있다는 것이고, 3.3.3 은 쌍곡의 경우에 각 0 도 허락한다."
  - ref: martelli-coxeter-polyhedra
    loc: "3.1. Polygons, Proposition 22, p.15"
    checked: original
    note: "출처는 각이 0 이상 π/2 이하인 삼각형이 각의 합에 따라 쌍곡, 유클리드, 구면 가운데 하나에서 유일하게 있다는 것을 그람 행렬의 부호수로 증명한다. 각이 모두 양수이고 합이 π 보다 작은 경우가 (3)의 일부이다. 출처의 행렬식 1 − cos²α − cos²β − cos²γ − 2 cos α cos β cos γ 는 이 항목의 증명에 나오는 E 에 음의 부호를 붙인 것이다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, Exercises 3.2 의 3, p.97"
    checked: original
    note: "세 각이 같은 두 쌍곡 삼각형이 합동임을 보이라는 연습문제이고, 등거리사상으로 한 꼭짓점과 두 반직선을 겹쳐 놓으라는 힌트가 있다."
  - ref: petrunin-euclidean-plane
    loc: "4 Congruent triangles, A Side-angle-side, B Angle-side-angle, 4.1 ASA condition, p.31–32; D Side-side-side, 4.4 SSS condition, p.33; E On side-side-angle and side-angle-angle, p.34"
    checked: original
    note: "유클리드 평면과 쌍곡평면에 함께 통하는 합동 조건들이다. SAS 는 공리로 두고 4.1 과 4.4 를 증명하며, 차례로 (1)의 (마), (바), (다)에 해당한다. E 절은 두 변과 끼이지 않은 각은 합동을 정하지 않는다고 적고 그림으로 예를 보인다. 반례 '맞은편 각으로 바꾼 두 변과 한 각'과 같은 발상이다."
  - ref: girondo-munoz-triangle-groups
    loc: "5. The vertex criterion, 식 (6) 뒤의 문장, p.10"
    checked: original
    note: "출처는 쌍곡 삼각형이 등거리사상을 빼고 세 변의 길이로도, 세 각으로도 하나로 정해진다는 것을 코사인 법칙의 두 식에서 나오는 것으로 적는다. (1)의 (다), (라)이고 얻는 길도 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 등거리사상과 $h_B$, $\operatorname{ref}_0$은 [[hyperbolic-isometry|쌍곡 등거리사상]], $SL_2(\mathbb{R})$는 [[special-linear-group|특수선형군]], 쌍곡 각은 [[hyperbolic-angle|쌍곡 각]]의 것이다. 쌍곡 삼각형 $PQR$와 그 변의 길이 $a$, $b$, $c$, 각 $\alpha$, $\beta$, $\gamma$는 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]]의 것이다. 쌍곡 삼각형 $P'Q'R'$의 변의 길이와 각은 $a'$, $b'$, $c'$, $\alpha'$, $\beta'$, $\gamma'$으로 쓴다.

**합동.** 두 쌍곡 삼각형 $PQR$와 $P'Q'R'$이 **합동**(congruent)이라는 것은 $f(P) = P'$, $f(Q) = Q'$, $f(R) = R'$인 쌍곡 등거리사상 $f$가 있다는 뜻이다. 꼭짓점의 순서를 함께 보는 말이다. 정수의 합동과는 다른 말이다.

다음이 성립한다.

1. (**합동의 조건**) 두 쌍곡 삼각형 $PQR$와 $P'Q'R'$에 대하여 다음 여섯은 서로 같다.
   - (가) $PQR$와 $P'Q'R'$은 합동이다.
   - (나) $f(P) = P'$, $f(Q) = Q'$, $f(R) = R'$이고 $B \in SL_2(\mathbb{R})$에 대한 $h_B$이거나 $\operatorname{ref}_0 \circ h_B$인 함수 $f$가 정확히 하나 있다.
   - (다) (세 변) $a = a'$, $b = b'$, $c = c'$이다.
   - (라) (**세 각**) $\alpha = \alpha'$, $\beta = \beta'$, $\gamma = \gamma'$이다.
   - (마) (두 변과 끼인 각) $b = b'$, $c = c'$, $\alpha = \alpha'$이다.
   - (바) (한 변과 양 끝 각) $c = c'$, $\alpha = \alpha'$, $\beta = \beta'$이다.
2. (**세 길이**) $a$, $b$, $c$를 양의 실수라 하자.
   - (i) 변의 길이가 $a$, $b$, $c$인 쌍곡 삼각형이 있는 것은 정확히 $a < b + c$, $b < c + a$, $c < a + b$가 모두 성립할 때이다.
   - (ii) $P$, $Q \in \mathfrak{H}$이고 $d_{\mathfrak{H}}(P, Q) = c$라 하자. $d_{\mathfrak{H}}(P, R) = b$이고 $d_{\mathfrak{H}}(Q, R) = a$인 $R \in \mathfrak{H}$는, (i)의 세 부등식이 모두 성립하면 정확히 둘이고, $a$, $b$, $c$ 가운데 하나가 나머지 둘의 합과 같으면 정확히 하나이며, 하나가 나머지 둘의 합보다 크면 없다.
3. (**세 각**) $\alpha$, $\beta$, $\gamma$를 양의 실수라 하자. 각이 $\alpha$, $\beta$, $\gamma$인 쌍곡 삼각형이 있는 것은 정확히 $\alpha + \beta + \gamma < \pi$일 때이다.
4. (변과 각이 섞인 자료)
   - (i) $b$, $c$가 양의 실수이고 $0 < \alpha < \pi$이면 두 변의 길이가 $b$, $c$이고 끼인 각이 $\alpha$인 쌍곡 삼각형이 있다.
   - (ii) $c$, $\alpha$, $\beta$가 양의 실수일 때, 한 변의 길이가 $c$이고 그 양 끝의 각이 $\alpha$, $\beta$인 쌍곡 삼각형이 있는 것은 정확히 $\alpha + \beta < \pi$이고
     $$
     \begin{aligned}
     &\sin\alpha\sin\beta\cosh c \\
     &\quad - \cos\alpha\cos\beta < 1
     \end{aligned}
     $$
     일 때이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic isometries, $h_B$, $\operatorname{ref}_0$, $SL_2(\mathbb{R})$, hyperbolic angles, and a hyperbolic triangle $PQR$ with side lengths $a$, $b$, $c$ and angles $\alpha$, $\beta$, $\gamma$ are those of their entries. The side lengths and angles of a hyperbolic triangle $P'Q'R'$ are written $a'$, $b'$, $c'$, $\alpha'$, $\beta'$, $\gamma'$.

**Congruence.** Two hyperbolic triangles $PQR$ and $P'Q'R'$ are **congruent** if there is a hyperbolic isometry $f$ with $f(P) = P'$, $f(Q) = Q'$, $f(R) = R'$. The order of the vertices is taken into account. This is unrelated to congruence of integers.

The following hold.

1. (**Conditions for congruence**) For two hyperbolic triangles $PQR$ and $P'Q'R'$ the following six are equivalent.
   - (a) $PQR$ and $P'Q'R'$ are congruent.
   - (b) There is exactly one function $f$ of the form $h_B$ or $\operatorname{ref}_0 \circ h_B$ with $B \in SL_2(\mathbb{R})$ such that $f(P) = P'$, $f(Q) = Q'$, $f(R) = R'$.
   - (c) (Three sides) $a = a'$, $b = b'$, $c = c'$.
   - (d) (**Three angles**) $\alpha = \alpha'$, $\beta = \beta'$, $\gamma = \gamma'$.
   - (e) (Two sides and the included angle) $b = b'$, $c = c'$, $\alpha = \alpha'$.
   - (f) (One side and the angles at its ends) $c = c'$, $\alpha = \alpha'$, $\beta = \beta'$.
2. (**Three lengths**) Let $a$, $b$, $c$ be positive real numbers.
   - (i) There is a hyperbolic triangle with side lengths $a$, $b$, $c$ if and only if $a < b + c$, $b < c + a$ and $c < a + b$ all hold.
   - (ii) Let $P$, $Q \in \mathfrak{H}$ with $d_{\mathfrak{H}}(P, Q) = c$. The number of points $R \in \mathfrak{H}$ with $d_{\mathfrak{H}}(P, R) = b$ and $d_{\mathfrak{H}}(Q, R) = a$ is exactly two if the three inequalities in (i) all hold, exactly one if one of $a$, $b$, $c$ equals the sum of the other two, and zero if one is greater than the sum of the other two.
3. (**Three angles**) Let $\alpha$, $\beta$, $\gamma$ be positive real numbers. There is a hyperbolic triangle with angles $\alpha$, $\beta$, $\gamma$ if and only if $\alpha + \beta + \gamma < \pi$.
4. (Mixed data)
   - (i) If $b$, $c$ are positive real numbers and $0 < \alpha < \pi$, there is a hyperbolic triangle with two sides of lengths $b$, $c$ and included angle $\alpha$.
   - (ii) If $c$, $\alpha$, $\beta$ are positive real numbers, there is a hyperbolic triangle with a side of length $c$ whose end angles are $\alpha$, $\beta$ if and only if $\alpha + \beta < \pi$ and
     $$
     \begin{aligned}
     &\sin\alpha\sin\beta\cosh c \\
     &\quad - \cos\alpha\cos\beta < 1.
     \end{aligned}
     $$
:::

## 직관

유클리드 평면에서 배운 합동 조건은 쌍곡 삼각형에서도 그대로 통합니다. 새로운 것은 세 각입니다. 유클리드 평면에서는 세 각이 같으면 닮음일 뿐이고 크기는 정해지지 않습니다. 쌍곡 삼각형에서는 각의 합이 $\pi$에서 모자란 만큼이 크기를 알려 주므로, 세 각이 같으면 크기까지 같아집니다. 모양을 그대로 두고 두 배로 키우는 일을 할 수 없는 세계입니다.

세 각은 합이 $\pi$보다 작기만 하면 마음대로 정할 수 있습니다. $\tfrac{\pi}{2}$, $\tfrac{\pi}{3}$, $\tfrac{\pi}{7}$처럼 원하는 각을 가진 삼각형이 늘 있다는 말입니다.

한 변과 양 끝 각을 정했을 때는 조건이 하나 더 붙습니다. $P$와 $Q$에서 같은 쪽으로 반직선을 하나씩 쏘았을 때, 두 각의 합이 $\pi$보다 작아도 $P$와 $Q$가 멀리 떨어져 있으면 두 반직선이 만나지 않을 수 있습니다. (4)의 (ii)의 부등식은 셋째 각이 되어야 할 값의 코사인이 $1$보다 작다는 것입니다.

## 증명

:::idea
합동의 조건은 두 코사인 법칙으로 모두 "세 변의 길이가 같다"로 모인다. 세 변의 길이가 같으면 각도 같으므로, 한 꼭짓점과 두 반직선을 옮기는 사상이 나머지 꼭짓점도 옮긴다. 세 각에서 삼각형을 만들 때는, 각의 코사인 법칙이 정하는 세 길이를 먼저 계산하고 두 변과 끼인 각으로 삼각형을 만든 다음, 나머지 변과 각이 원하는 값인지 확인한다.
:::

:::hint
(3)에서 $x = \cos\alpha$, $y = \cos\beta$, $z = \cos\gamma$라 하면 $\cosh a = (x + yz)/(\sin\beta\sin\gamma)$여야 한다. 이 수가 $1$보다 크다는 것은 어떤 각의 부등식과 같은가?
:::

:::hint
$E = x^2 + y^2 + z^2 + 2xyz - 1$로 두면 $(x + yz)^2 - (1 - y^2)(1 - z^2) = E$이고 $(x + yz)(y + xz) - zE = (z + xy)(1 - z^2)$이다.
:::

:::proof
"각 (6)"은 [[hyperbolic-angle|쌍곡 각]], "코사인 (1)"은 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]], "사인 (3)"은 [[hyperbolic-law-of-sines|쌍곡 사인 법칙과 각의 코사인 법칙]], "합 (1)"은 [[angle-sum-of-a-hyperbolic-triangle|쌍곡 삼각형의 각의 합]], "반직선 (4)"는 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], "아크 (1)"은 [[inverse-cosine|아크코사인]]의 번호이다.

**1의 증명.** (나)이면 $f$는 쌍곡 등거리사상이므로 (가)이고, (가)이면 거리가 보존되므로 (다)이다. (다)이면 코사인 (2)에 의해 세 각이 같으므로 (라), (마), (바)가 모두 성립한다. (마)이면 코사인 (1)에 의해 $\cosh a = \cosh a'$이고 $a = a'$이므로 (다)이다. (라)이면 사인 (3)에 의해 (다)이다. (바)이면 사인 (3)의 꼭짓점의 순서를 바꾼 식
$$
\begin{aligned}
\cos\gamma &= -\cos\alpha\cos\beta \\
&\quad + \sin\alpha\sin\beta\cosh c
\end{aligned}
$$
에 의해 $\cos\gamma = \cos\gamma'$이고, 두 각이 $0$과 $\pi$ 사이에 있으므로 $\gamma = \gamma'$이다. 따라서 (라)이다.

(다)에서 (나)를 얻자. 코사인 (2)에 의해 $\alpha = \alpha'$이고 $0 < \alpha < \pi$이므로, 각 (6)에 의해 $P$를 $P'$으로, $P$에서 $Q$, $R$를 향한 반직선을 $P'$에서 $Q'$, $R'$을 향한 반직선으로 보내는 $f$가 $h_B$나 $\operatorname{ref}_0 \circ h_B$ 꼴 가운데 정확히 하나 있다. $f(Q)$와 $Q'$은 한 반직선에서 $P'$까지의 거리가 모두 $c$인 점이므로 반직선 (4)에 의해 같고, $f(R) = R'$도 같은 까닭이다. 세 꼭짓점을 차례로 옮기는 함수는 두 반직선도 옮기므로(반직선 (6)과 (5)) 그런 $f$는 하나뿐이다.

**2의 증명.** (ii)를 먼저 보인다. $y = \dfrac{\cosh b\cosh c - \cosh a}{\sinh b\sinh c}$로 두자. 코사인 (1)에 의해, $d_{\mathfrak{H}}(P, R) = b$인 점 $R$가 $d_{\mathfrak{H}}(Q, R) = a$를 만족하는 것은 $\cos\angle_P(Q, R) = y$인 것과 같다. $P$에서 시작하는 쌍곡 반직선마다 $P$에서의 거리가 $b$인 점이 정확히 하나 있으므로(반직선 (4)), 찾는 $R$의 개수는 $P$에서 $Q$를 향한 반직선과의 각의 코사인이 $y$인 반직선의 개수이다. 각 (5)와 아크 (1)에 의해 그 개수는 $|y| < 1$이면 둘, $|y| = 1$이면 하나, $|y| > 1$이면 없다. 한편 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (5)에 의해
$$
\begin{aligned}
&\sinh b\sinh c\,(1 + y) \\
&\quad = \cosh(b + c) - \cosh a, \\
&\sinh b\sinh c\,(1 - y) \\
&\quad = \cosh a - \cosh(b - c)
\end{aligned}
$$
이다. 첫 식이 양수, $0$, 음수인 것은 각각 $a < b + c$, $a = b + c$, $a > b + c$인 것과 같고, 둘째 식이 양수, $0$, 음수인 것은 각각 $|b - c| < a$, $|b - c| = a$, $|b - c| > a$인 것과 같다([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (1)). $|b - c| < a$는 $b < c + a$이고 $c < a + b$라는 것이고, $|b - c| = a$는 $b = c + a$이거나 $c = a + b$라는 것이다. $a$, $b$, $c$가 양수이므로 셋 가운데 하나가 나머지 둘의 합 이상이면 다른 둘은 나머지 둘의 합보다 작다. 세 경우가 (ii)의 세 경우이다.

(i) 조건이 필요하다는 것은 코사인 (4)이다. 조건이 성립하면 허수축에 $P$와 거리가 $c$인 $Q$를 잡고 (ii)로 $R$를 얻는다. $|y| < 1$이므로 $0 < \angle_P(Q, R) < \pi$이고, 각 (2)의 (iii)에 의해 $PQR$는 쌍곡 삼각형이다.

**4의 (i)의 증명.** $\mathfrak{H}$의 점 $P$와 $d_{\mathfrak{H}}(P, Q) = c$인 $Q$를 잡고, 각 (5)에 의해 $P$에서 $Q$를 향한 반직선과의 각이 $\alpha$인 반직선에서 $P$까지의 거리가 $b$인 점 $R$를 잡는다. $0 < \alpha < \pi$이므로 $PQR$는 쌍곡 삼각형이다.

**3의 증명.** 조건이 필요하다는 것은 합 (1)이다. $\alpha + \beta + \gamma < \pi$라 하고 $x = \cos\alpha$, $y = \cos\beta$, $z = \cos\gamma$로 두자. 세 각은 $0$과 $\pi$ 사이에 있으므로 그 사인은 양수이다. $0 < \alpha < \pi - \beta - \gamma < \pi$이므로 $x > \cos(\pi - \beta - \gamma) = -\cos(\beta + \gamma) = -yz + \sin\beta\sin\gamma$이다. 따라서
$$
A = \frac{x + yz}{\sin\beta\sin\gamma} > 1
$$
이다. 같은 까닭으로 $B = \dfrac{y + zx}{\sin\gamma\sin\alpha} > 1$, $C = \dfrac{z + xy}{\sin\alpha\sin\beta} > 1$이다. $E = x^2 + y^2 + z^2 + 2xyz - 1$로 두면
$$
\begin{aligned}
&(x + yz)^2 - (1 - y^2)(1 - z^2) \\
&\quad = E
\end{aligned}
$$
이므로 $A^2 - 1 = \dfrac{E}{(\sin\beta\sin\gamma)^2}$이고, 따라서 $E > 0$이다. $E$는 $x$, $y$, $z$에 대해 대칭이므로 $B^2 - 1$, $C^2 - 1$도 같은 꼴이다. $\cosh a = A$, $\cosh b = B$, $\cosh c = C$인 양의 실수 $a$, $b$, $c$를 잡으면(쌍곡탄젠트와 역쌍곡함수의 (2))
$$
\begin{aligned}
\sinh a &= \frac{\sqrt{E}}{\sin\beta\sin\gamma}, \\
\sinh b &= \frac{\sqrt{E}}{\sin\gamma\sin\alpha}, \\
\sinh c &= \frac{\sqrt{E}}{\sin\alpha\sin\beta}
\end{aligned}
$$
이다. 이제
$$
\begin{aligned}
&(x + yz)(y + xz) - zE \\
&\quad = (z + xy)(1 - z^2)
\end{aligned}
$$
이다. 왼쪽을 펼치면 $xy + x^2z + y^2z + xyz^2 - x^2z - y^2z - z^3 - 2xyz^2 + z = xy + z - xyz^2 - z^3$이고 이것이 오른쪽이기 때문이다. 양변을 $\sin\alpha\sin\beta(\sin\gamma)^2$으로 나누고 $1 - z^2 = (\sin\gamma)^2$을 쓰면
$$
\begin{aligned}
&\cosh a\cosh b \\
&\quad - \sinh a\sinh b\cos\gamma = \cosh c
\end{aligned}
$$
이다. 식들은 세 각에 대해 대칭이므로 꼭짓점의 순서를 바꾼 두 등식도 성립한다.

(4)의 (i)에 의해 두 변의 길이가 $b$, $c$이고 끼인 각이 $\alpha$인 쌍곡 삼각형 $PQR$가 있다. 코사인 (1)과 위의 등식에 의해 셋째 변의 쌍곡코사인은 $\cosh b\cosh c - \sinh b\sinh c\cos\alpha = \cosh a$이므로 셋째 변의 길이는 $a$이다. 꼭짓점 $Q$에서의 각의 코사인은 코사인 (2)에 의해 $\dfrac{\cosh a\cosh c - \cosh b}{\sinh a\sinh c}$이고 위의 등식에 의해 $\cos\beta$이다. $\cos$는 $[0, \pi]$에서 단사이므로 그 각은 $\beta$이다. 같은 까닭으로 $R$에서의 각은 $\gamma$이다.

**4의 (ii)의 증명.** $K = \sin\alpha\sin\beta\cosh c - \cos\alpha\cos\beta$로 두자. 그런 쌍곡 삼각형이 있으면 합 (1)에 의해 $\alpha + \beta < \pi$이고, 사인 (3)에 의해 $K$는 셋째 각의 코사인이며 셋째 각이 $0$보다 크므로 $K < 1$이다. 거꾸로 $\alpha + \beta < \pi$이고 $K < 1$이라 하자. $\sin\alpha\sin\beta > 0$이고 $\cosh c > 1$이므로 $K > -\cos(\alpha + \beta) = \cos(\pi - \alpha - \beta) \ge -1$이다. $\gamma = \arccos K$로 두면 $0 < \gamma < \pi - \alpha - \beta$이다. (3)에 의해 각이 $\alpha$, $\beta$, $\gamma$인 쌍곡 삼각형이 있다. $\gamma$의 맞은편 변의 길이를 $c'$이라 하면 사인 (3)에 의해 $\cosh c' = \dfrac{K + \cos\alpha\cos\beta}{\sin\alpha\sin\beta} = \cosh c$이므로 $c' = c$이다.
:::

## 예시와 반례

:::example[세 각이 $\pi/2$, $\pi/4$, $\pi/6$인 쌍곡 삼각형]
세 각의 합은 $\tfrac{11\pi}{12}$로 $\pi$보다 작으므로 이런 쌍곡 삼각형이 있고, 어느 둘을 잡아도 합동입니다. 각의 코사인 법칙에 넣으면 $\pi/2$, $\pi/4$, $\pi/6$의 맞은편 변의 쌍곡코사인은 차례로
$$
\begin{aligned}
\frac{\cos\frac{\pi}{4}\cos\frac{\pi}{6}}{\sin\frac{\pi}{4}\sin\frac{\pi}{6}} &= \sqrt{3}, \\
\frac{\cos\frac{\pi}{4}}{\sin\frac{\pi}{6}} &= \sqrt{2}, \\
\frac{\cos\frac{\pi}{6}}{\sin\frac{\pi}{4}} &= \sqrt{\tfrac{3}{2}}
\end{aligned}
$$
이고, 길이는 약 $1.1462$, $0.8814$, $0.6585$입니다.
:::

:::counterexample[두 각의 합이 $\pi$보다 작은데 삼각형이 없는 자료]
$c = 2$, $\alpha = \tfrac{\pi}{2}$, $\beta = \tfrac{\pi}{3}$이면 $\alpha + \beta < \pi$이지만
$$
\begin{aligned}
&\sin\alpha\sin\beta\cosh c - \cos\alpha\cos\beta \\
&\quad = \tfrac{\sqrt{3}}{2}\cosh 2 \approx 3.258
\end{aligned}
$$
로 $1$보다 큽니다. (4)의 (ii)에 의해 이런 쌍곡 삼각형은 없습니다. 같은 두 각이라도 $c = 0.5$이면 이 값이 약 $0.9766$이어서 쌍곡 삼각형이 있습니다. 유클리드 평면에서는 $c$가 무엇이든 삼각형이 있습니다.
:::

:::counterexample[맞은편 각으로 바꾼 두 변과 한 각]
$b = b'$, $c = c'$이고 $\beta = \beta'$이라는 조건만으로는 합동이 정해지지 않는 경우가 있습니다. $d_{\mathfrak{H}}(P, R) = d_{\mathfrak{H}}(P, R')$인 쌍곡 삼각형 $PRR'$을 잡고, $R \in [Q, R']_{\mathfrak{H}}$인 점 $Q \ne R$를 잡읍시다. $PQR$와 $PQR'$은 $P$에서 나머지 두 꼭짓점까지의 거리가 차례로 같고 $Q$에서의 각도 같지만, $d_{\mathfrak{H}}(Q, R) < d_{\mathfrak{H}}(Q, R')$입니다. (마)의 각은 두 변 사이에 끼인 각이어야 합니다.
:::

## 확인 질문

:::check[$PQR$와 $QPR$는 언제 합동인가?]
세 변의 조건 (다)를 쓰면 $d_{\mathfrak{H}}(Q, R) = d_{\mathfrak{H}}(P, R)$일 때, 곧 $a = b$일 때입니다. 합동은 꼭짓점의 순서를 함께 보므로, 같은 세 점이라도 순서를 바꾸면 합동이 아닐 수 있습니다.
:::

:::check[세 각의 합이 같은 두 쌍곡 삼각형은 합동인가?]
그렇지 않습니다. 각이 $\tfrac{\pi}{4}$, $\tfrac{\pi}{4}$, $\tfrac{\pi}{4}$인 것과 $\tfrac{\pi}{2}$, $\tfrac{\pi}{8}$, $\tfrac{\pi}{8}$인 것은 (3)에 의해 모두 있고 합은 같지만 세 각이 다릅니다. (1)의 (라)는 각 하나하나가 차례로 같을 것을 요구합니다.
:::
