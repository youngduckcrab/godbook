---
title: 나폴레옹 정리
title_en: Napoleon's Theorem
aliases: [나폴레옹 삼각형, 바깥 나폴레옹 삼각형, 안쪽 나폴레옹 삼각형, 바이첸뵈크 부등식, Napoleon's theorem, Weitzenböck's inequality]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "삼각형의 세 변에 바깥쪽으로 정삼각형을 하나씩 세우면 그 세 중심은 정삼각형을 이룬다. 안쪽으로 세워도 같고, 다만 처음 삼각형이 정삼각형이면 세 중심이 한 점이 된다. 두 정삼각형의 넓이의 차는 처음 삼각형의 넓이와 같다."
requires: [square-root-exists, complex-field, complex-conjugate, modulus-of-complex-number, roots-of-unity, trigonometric-values-and-pi-estimates, plane-dot-and-cross, segments-and-rays-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, isometries-of-the-plane, triangle-congruence, isosceles-triangle, similar-triangles, law-of-sines, triangle-from-given-parts, herons-formula]
proof: full
sources:
  - ref: planetmath-geometry
    loc: "Napoleon's theorem, 51M04-NapoleonsTheorem.tex:65–103"
    checked: original
    note: "정리를 바깥쪽 정삼각형으로 진술하고, 두 꼭짓점을 0 과 1 에 놓은 복소평면에서 두 변의 비가 exp(πi/3) 임을 셈해 증명한다. 이 항목은 꼭짓점을 특별한 자리에 놓지 않고 세 중심을 1 의 세제곱근으로 묶는다. 이름에 대해서는 'traditional, but dubious'라고 적는다."
  - ref: planetmath-geometry
    loc: "Weizenbock's inequality, 51F99-WeizenbocksInequality.tex:41–57; Hadwiger-Finsler inequality, 51M16-HadwigerFinslerInequality.tex:41–42; proof of Hadwiger-Finsler inequality, 51M16-ProofOfHadwigerFinslerInequality.tex:40–58"
    checked: original
    note: "(3)의 부등식을 헤론의 공식으로 증명하고 등호가 정삼각형일 때만 성립한다고 적는다. 그 증명은 이 사이트의 헤론의 공식 항목 (5)에 있고, 이 항목은 같은 부등식을 안쪽 정삼각형의 한 변의 길이에서 얻는다. 뒤의 두 항목은 작은 쪽에 세 변의 차의 제곱의 합을 더한 더 강한 부등식과 그 증명이고, 앞의 항목은 이 부등식의 따름으로 자기 부등식이 나온다고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점과 거리는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], $\operatorname{sa}$와 직선의 같은 쪽, 다른 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 변의 길이 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$는 [[triangle-congruence|삼각형의 합동]], 정삼각형은 [[isosceles-triangle|이등변삼각형과 정삼각형]]의 것이다.

$ABC$가 삼각형이고 $S = |\operatorname{sa}(A, B, C)|$라 하자. [[triangle-from-given-parts|주어진 변과 각으로 삼각형 정하기]]의 (1)에 의해, 한 변이 $BC$인 정삼각형의 나머지 꼭짓점은 직선 $BC$의 두 쪽에 하나씩 있다. $A$와 다른 쪽에 있는 것을 $D$, 같은 쪽에 있는 것을 $D'$이라 하자. 마찬가지로 변 $CA$에서 $B$와 다른 쪽에 있는 것을 $E$, 같은 쪽에 있는 것을 $E'$, 변 $AB$에서 $C$와 다른 쪽에 있는 것을 $F$, 같은 쪽에 있는 것을 $F'$이라 하자. 이 정삼각형들의 중심을
$$
\begin{gathered}
L_A = \tfrac{1}{3}(B + C + D), \\
L_B = \tfrac{1}{3}(C + A + E), \\
L_C = \tfrac{1}{3}(A + B + F), \\
L_A' = \tfrac{1}{3}(B + C + D'), \\
L_B' = \tfrac{1}{3}(C + A + E'), \\
L_C' = \tfrac{1}{3}(A + B + F')
\end{gathered}
$$
으로 둔다.

다음이 성립한다.

1. (**바깥쪽, 나폴레옹 정리**) $L_AL_BL_C$는 정삼각형이고, $\operatorname{sa}(L_A, L_B, L_C)$의 부호는 $\operatorname{sa}(A, B, C)$의 부호와 같다. 한 변의 길이의 제곱은
   $$
   \frac{a^2 + b^2 + c^2}{6} + \frac{2S}{\sqrt{3}}
   $$
   이다.
2. (**안쪽**) $ABC$가 정삼각형이면 $L_A' = L_B' = L_C'$이다. $ABC$가 정삼각형이 아니면 $L_A'L_B'L_C'$은 정삼각형이고, $\operatorname{sa}(L_A', L_B', L_C')$의 부호는 $\operatorname{sa}(A, B, C)$의 부호와 반대이다. 어느 경우에나
   $$
   \begin{aligned}
   |L_B' - L_C'|^2 &= |L_C' - L_A'|^2 \\
   &= |L_A' - L_B'|^2 \\
   &= \frac{a^2 + b^2 + c^2}{6} \\
   &\qquad - \frac{2S}{\sqrt{3}}
   \end{aligned}
   $$
   이다.
3. (**바이첸뵈크 부등식**) $a^2 + b^2 + c^2 \ge 4\sqrt{3}\,S$이고, 등호는 정확히 $ABC$가 정삼각형일 때 성립한다. 이것은 [[herons-formula|헤론의 공식]]의 (5)와 같은 부등식이고, 여기서는 (2)에서 다시 얻는다.
4. (**중심의 합과 넓이의 차**)
   $$
   \begin{gathered}
   L_A + L_B + L_C = A + B + C, \\
   L_A' + L_B' + L_C' = A + B + C, \\
   |\operatorname{sa}(L_A, L_B, L_C)| \\
   - |\operatorname{sa}(L_A', L_B', L_C')| = S
   \end{gathered}
   $$
   이다.
:::

:::english
Points of the plane and distances are as in "Segments and Rays in the Plane", $\operatorname{sa}$ and the sides of a line as in "Signed Area and the Two Sides of a Line", triangles as in "Barycentric Coordinates with Respect to a Triangle", the side lengths $a = |B - C|$, $b = |C - A|$, $c = |A - B|$ as in "Congruence of Triangles", and equilateral triangles as in "Isosceles and Equilateral Triangles".

Let $ABC$ be a triangle and $S = |\operatorname{sa}(A, B, C)|$. By (1) of "Triangles with Given Sides and Angles", the third vertices of the equilateral triangles with side $BC$ are two points, one on each side of the line $BC$. Let $D$ be the one on the side not containing $A$, and $D'$ the one on the side containing $A$. Likewise, for the side $CA$ let $E$ be the one on the side not containing $B$ and $E'$ the other, and for the side $AB$ let $F$ be the one on the side not containing $C$ and $F'$ the other. Denote the centres of these equilateral triangles by
$$
\begin{gathered}
L_A = \tfrac{1}{3}(B + C + D), \\
L_B = \tfrac{1}{3}(C + A + E), \\
L_C = \tfrac{1}{3}(A + B + F), \\
L_A' = \tfrac{1}{3}(B + C + D'), \\
L_B' = \tfrac{1}{3}(C + A + E'), \\
L_C' = \tfrac{1}{3}(A + B + F').
\end{gathered}
$$

The following hold.

1. (**Outward; Napoleon's theorem**) $L_AL_BL_C$ is an equilateral triangle, and $\operatorname{sa}(L_A, L_B, L_C)$ has the same sign as $\operatorname{sa}(A, B, C)$. The square of its side length is
   $$
   \frac{a^2 + b^2 + c^2}{6} + \frac{2S}{\sqrt{3}}.
   $$
2. (**Inward**) If $ABC$ is equilateral, then $L_A' = L_B' = L_C'$. If $ABC$ is not equilateral, then $L_A'L_B'L_C'$ is an equilateral triangle, and the sign of $\operatorname{sa}(L_A', L_B', L_C')$ is opposite to that of $\operatorname{sa}(A, B, C)$. In either case
   $$
   \begin{aligned}
   |L_B' - L_C'|^2 &= |L_C' - L_A'|^2 \\
   &= |L_A' - L_B'|^2 \\
   &= \frac{a^2 + b^2 + c^2}{6} \\
   &\qquad - \frac{2S}{\sqrt{3}}.
   \end{aligned}
   $$
3. (**Weitzenböck's inequality**) $a^2 + b^2 + c^2 \ge 4\sqrt{3}\,S$, with equality exactly when $ABC$ is equilateral. This is the same inequality as (5) of "Heron's Formula", obtained here again from (2).
4. (**Sum of the centres and difference of the areas**)
   $$
   \begin{gathered}
   L_A + L_B + L_C = A + B + C, \\
   L_A' + L_B' + L_C' = A + B + C, \\
   |\operatorname{sa}(L_A, L_B, L_C)| \\
   - |\operatorname{sa}(L_A', L_B', L_C')| = S.
   \end{gathered}
   $$
:::

## 직관

아무렇게나 그린 삼각형에서 시작해도 정삼각형이 나온다는 정리입니다. 세 변에 정삼각형을 하나씩 붙이고 그 한가운데 점 셋을 이으면, 처음 삼각형이 얼마나 찌그러져 있었든 결과는 정삼각형입니다.

까닭은 세 중심을 만드는 방법이 똑같다는 데 있습니다. $A$, $B$, $C$가 시계 반대 방향으로 놓였다고 합시다. $L_A$는 $B$에서 $C$로 가는 화살표를 시계 방향으로 $30^\circ$ 돌리고 $\frac{1}{\sqrt{3}}$배 한 만큼 $B$에서 나아간 점입니다. $L_B$는 $C$에서 $A$로, $L_C$는 $A$에서 $B$로 가는 화살표로 같은 일을 한 점입니다. 한편 한 점에 모이지 않은 세 점이 시계 반대 방향으로 도는 정삼각형을 이루는지는 세 점에 차례로 $1$, $\omega$, $\omega^2$을 곱해 더한 값이 $0$인지로 알 수 있습니다. 여기서 $\omega$를 곱하는 것은 $0$ 둘레로 $120^\circ$ 도는 것입니다. 중심 셋을 이렇게 더하면 $A$, $B$, $C$가 저마다 두 번씩 나타나고, 두 번이 서로 지워집니다. $30^\circ$와 $\frac{1}{\sqrt{3}}$이 바로 지워지게 하는 값입니다.

안쪽으로 세우면 도는 방향만 바뀌므로 같은 계산이 됩니다. 달라지는 것은 크기입니다. 바깥쪽 정삼각형의 한 변의 제곱에는 넓이가 더해지고 안쪽에서는 빠집니다. 길이의 제곱은 음수가 될 수 없으므로 안쪽의 식에서 곧바로 변과 넓이의 부등식 (3)이 나옵니다.

나폴레옹 보나파르트의 이름이 붙은 것은 전해 내려오는 관습이고, 그가 정말 이 정리를 찾았는지는 의심스럽다고 합니다.

## 증명

:::idea
세 중심을 $L_A = (1 - \kappa)B + \kappa C$ 꼴로 같은 상수 $\kappa$로 쓰고, $L_A + \omega L_B + \omega^2L_C = 0$을 확인한다. 이것이 [[similar-triangles|삼각형의 닮음 조건]]의 (6)의 정삼각형 판정이다.
:::

:::hint[시작]
$\operatorname{sa}(A, B, C) > 0$이면 $D = B + \exp\bigl(-\frac{\pi i}{3}\bigr)(C - B)$이다. 여기서 $L_A$를 $B$와 $C$로 나타내 보자.
:::

:::hint[안쪽 중심이 한 점일 때]
세 점이 한 점이면 (4)의 합의 식에 의해 그 점은 $\frac{A + B + C}{3}$이다. $L_A'$의 정의와 견주면 $D'$이 무엇인지 나온다.
:::

:::proof
복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)).

**$\operatorname{sa}(A, B, C) > 0$인 경우로 줄이기.** 켤레를 취하는 함수 $Z \to \overline{Z}$는 도는 방향을 뒤집는 등거리사상이다([[isometries-of-the-plane|평면의 등거리사상]]의 (1)). 그 항목의 (3)에 의해 이 함수는 거리, 한 직선의 같은 쪽과 다른 쪽을 지키고 $\operatorname{sa}$의 부호를 뒤집는다. 따라서 $\overline{A}$, $\overline{B}$, $\overline{C}$에서 만든 점들은 $\overline{D}$, $\overline{D'}$, $\overline{L_A}$, $\overline{L_A'}$ 등이고, $\overline{A}\,\overline{B}\,\overline{C}$에서 네 결론이 성립하면 $ABC$에서도 성립한다. 그래서 $\operatorname{sa}(A, B, C) > 0$이라 해도 된다. 이때 $S = \operatorname{sa}(A, B, C)$이다.

**중심의 식.** $\sigma = \exp\bigl(\frac{\pi i}{3}\bigr) = \frac{1}{2} + \frac{\sqrt{3}}{2}i$라 하자([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)). $|\sigma| = 1$, $\overline{\sigma} = \exp\bigl(-\frac{\pi i}{3}\bigr)$이고 $|\sigma - 1| = \bigl|-\frac{1}{2} + \frac{\sqrt{3}}{2}i\bigr| = 1$이다. $D_1 = B + \overline{\sigma}(C - B)$로 두면
$$
\begin{aligned}
|D_1 - B| &= a, \\
|D_1 - C| &= |\overline{\sigma} - 1|\,a = a
\end{aligned}
$$
이고, [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 (8)에 의해 $\operatorname{crs}(C - B, D_1 - B) = a^2\operatorname{Im}\overline{\sigma} < 0$이다. 반면 $\operatorname{crs}(C - B, A - B) = 2\operatorname{sa}(B, C, A) > 0$이다. 곧 $D_1$은 직선 $BC$의 $A$와 다른 쪽에 있고 $BCD_1$은 정삼각형이므로 $D = D_1$이다. 같은 계산으로 $D' = B + \sigma(C - B)$이다.
$$
\kappa = \frac{1 + \overline{\sigma}}{3} = \frac{1}{2} - \frac{i}{2\sqrt{3}}
$$
로 두면 $L_A = \frac{B + C + D}{3} = B + \frac{1 + \overline{\sigma}}{3}(C - B) = B + \kappa(C - B)$이고 $L_A' = B + \overline{\kappa}(C - B)$이다. $\operatorname{sa}(B, C, A) = \operatorname{sa}(C, A, B) = \operatorname{sa}(A, B, C) > 0$이므로 다른 두 변에서도 같다. 곧
$$
\begin{aligned}
L_A &= (1 - \kappa)B + \kappa C, \\
L_B &= (1 - \kappa)C + \kappa A, \\
L_C &= (1 - \kappa)A + \kappa B
\end{aligned}
$$
이고, $L_A'$, $L_B'$, $L_C'$은 여기서 $\kappa$를 $\overline{\kappa}$로 바꾼 것이다.

**변의 길이.** $1 - 2\kappa = \frac{i}{\sqrt{3}} = \overline{\kappa} - \kappa$이고 $1 - \kappa = \overline{\kappa}$이므로
$$
\begin{aligned}
L_C - L_B &= (1 - 2\kappa)A + \kappa B \\
&\qquad - (1 - \kappa)C \\
&= \kappa(B - A) - \overline{\kappa}(C - A)
\end{aligned}
$$
이다. $p = B - A$, $q = C - A$라 하자. $|\kappa|^2 = \frac{1}{4} + \frac{1}{12} = \frac{1}{3}$이므로, 내적 꼴과 행렬식 꼴의 (6)에 의해
$$
\begin{aligned}
|L_C - L_B|^2 &= \frac{|p|^2 + |q|^2}{3} \\
&\quad - 2\operatorname{dot}(\kappa p, \overline{\kappa}q)
\end{aligned}
$$
이다. $\operatorname{dot}(\kappa p, \overline{\kappa}q) = \operatorname{Re}\bigl(\overline{\kappa}^2\,\overline{p}q\bigr)$이고
$$
\begin{gathered}
\overline{\kappa}^2 = \frac{1}{6} + \frac{i}{2\sqrt{3}}, \\
\overline{p}q = \operatorname{dot}(p, q) + 2S\,i
\end{gathered}
$$
이므로 이 값은 $\frac{\operatorname{dot}(p, q)}{6} - \frac{S}{\sqrt{3}}$이다. $|p| = c$, $|q| = b$이고, 같은 항목의 (6)을 $q - p = C - B$에 쓰면 $2\operatorname{dot}(p, q) = b^2 + c^2 - a^2$이다. 그러므로
$$
\begin{aligned}
|L_C - L_B|^2 &= \frac{b^2 + c^2}{3} \\
&\quad - \frac{b^2 + c^2 - a^2}{6} + \frac{2S}{\sqrt{3}} \\
&= \frac{a^2 + b^2 + c^2}{6} + \frac{2S}{\sqrt{3}}
\end{aligned}
$$
이다. $L_C' - L_B'$에서는 $\kappa$와 $\overline{\kappa}$가 맞바뀌어 $\operatorname{Re}(\kappa^2\overline{p}q) = \frac{\operatorname{dot}(p, q)}{6} + \frac{S}{\sqrt{3}}$이 되므로, 결과에서 $S$의 항의 부호만 바뀐다. 두 식의 오른쪽은 $A$, $B$, $C$를 $B$, $C$, $A$로 돌려 적어도 그대로이므로 나머지 두 변에서도 같은 값이 나온다. 이것으로 (1)의 길이와 (2)의 등식이 증명되었다.

**정삼각형.** $\omega = \exp\bigl(\frac{2\pi i}{3}\bigr) = -\frac{1}{2} + \frac{\sqrt{3}}{2}i$라 하면([[roots-of-unity|1 의 n제곱근]]) $\omega^3 = 1$이고 $\omega^2 = \overline{\omega}$이다. 직접 곱하면
$$
\begin{aligned}
&\kappa(1 - \omega^2) \\
&\quad = \Bigl(\frac{1}{2} - \frac{i}{2\sqrt{3}}\Bigr)\Bigl(\frac{3}{2} + \frac{\sqrt{3}}{2}i\Bigr) \\
&\quad = \frac{3}{4} + \frac{1}{4} + \Bigl(\frac{\sqrt{3}}{4} - \frac{\sqrt{3}}{4}\Bigr)i \\
&\quad = 1
\end{aligned}
$$
이다. 곧 $1 - \kappa + \omega^2\kappa = 0$이다. $L_A + \omega L_B + \omega^2L_C$에서 $B$, $C$, $A$의 계수는 차례로
$$
\begin{aligned}
&(1 - \kappa) + \omega^2\kappa = 0, \\
&\kappa + \omega(1 - \kappa) \\
&\quad = \omega(1 - \kappa + \omega^2\kappa) = 0, \\
&\omega\kappa + \omega^2(1 - \kappa) \\
&\quad = \omega^2(1 - \kappa + \omega^2\kappa) = 0
\end{aligned}
$$
이다. $C$의 계수에서 $\omega \cdot \omega^2 = 1$을, $A$의 계수에서 $\omega^2 \cdot \omega^2 = \omega$를 썼다. 따라서 $L_A + \omega L_B + \omega^2L_C = 0$이다. $S > 0$이므로 $|L_B - L_C| > 0$이고 세 점은 한 점이 아니다. [[similar-triangles|삼각형의 닮음 조건]]의 (6)에 의해 $L_AL_BL_C$는 $\operatorname{sa}(L_A, L_B, L_C) > 0$인 정삼각형이다. 이것으로 (1)이 증명되었다.

위의 식 $1 - \kappa + \omega^2\kappa = 0$의 켤레를 취하면 $1 - \overline{\kappa} + \omega\overline{\kappa} = 0$이다. 그러므로 위의 계산에서 $\kappa$를 $\overline{\kappa}$로, $\omega$와 $\omega^2$을 서로 바꾸면 $L_A' + \omega^2L_B' + \omega L_C' = 0$이다. 같은 (6)에 의해 $L_A' = L_B' = L_C'$이거나, $L_A'L_B'L_C'$은 $\operatorname{sa}(L_A', L_B', L_C') < 0$인 정삼각형이다.

**4의 합의 식.** 중심의 식을 더하면 $A$, $B$, $C$의 계수가 모두 $(1 - \kappa) + \kappa = 1$이므로 $L_A + L_B + L_C = A + B + C$이다. $\kappa$를 $\overline{\kappa}$로 바꾸어도 같다.

**2의 나머지.** $L_A' = L_B' = L_C'$인 것이 정확히 $ABC$가 정삼각형일 때임을 보이면 된다. $ABC$가 정삼각형이면 $A$는 직선 $BC$의 $A$와 같은 쪽에 있고 $BCA$가 정삼각형이므로 $D' = A$이다. 마찬가지로 $E' = B$, $F' = C$이고, 세 중심은 모두 $\frac{A + B + C}{3}$이다. 거꾸로 $L_A' = L_B' = L_C'$이면 4의 합의 식에 의해 이 점은 $\frac{A + B + C}{3}$이다. 이것이 $L_A' = \frac{B + C + D'}{3}$과 같으므로 $D' = A$이고, $BCA$, 곧 $ABC$는 정삼각형이다.

**3의 증명.** (2)의 식의 왼쪽은 $0$ 이상이므로 $\frac{a^2 + b^2 + c^2}{6} \ge \frac{2S}{\sqrt{3}}$이고, 양쪽에 $6$을 곱하면 $\frac{12}{\sqrt{3}} = 4\sqrt{3}$에서 부등식이 나온다. 등호는 정확히 $L_A' = L_B' = L_C'$일 때, 곧 $ABC$가 정삼각형일 때 성립한다.

**4의 넓이의 식.** 한 변의 길이가 $s$인 정삼각형의 세 각은 $\frac{\pi}{3}$이므로([[isosceles-triangle|이등변삼각형과 정삼각형]]의 (2)), [[law-of-sines|사인 법칙]]의 (1)에 의해 그 $\operatorname{sa}$의 절댓값은 $\frac{1}{2}s^2\sin\frac{\pi}{3} = \frac{\sqrt{3}}{4}s^2$이다. 세 점이 한 점이면 $s = 0$으로 두어 같은 식이 성립한다. (1)과 (2)의 한 변의 제곱의 차는 $\frac{4S}{\sqrt{3}}$이고 $\frac{\sqrt{3}}{4} \cdot \frac{4S}{\sqrt{3}} = S$이다.
:::

## 예시와 반례

:::example[꼭짓점이 0, 14, 5 + 12i 인 삼각형]
$A = 0$, $B = 14$, $C = 5 + 12i$이면 $a = 15$, $b = 13$, $c = 14$이고 $S = 84$입니다. $a^2 + b^2 + c^2 = 590$이므로 바깥쪽 정삼각형의 한 변의 제곱은
$$
\frac{590}{6} + \frac{168}{\sqrt{3}} = \frac{295}{3} + 56\sqrt{3}
$$
이고 한 변은 약 $13.98$입니다. 안쪽에서는 $\frac{295}{3} - 56\sqrt{3}$, 약 $1.34$이고 한 변은 약 $1.16$입니다. 세 변의 길이가 $13$, $14$, $15$로 서로 비슷해 정삼각형에 가까운 삼각형이라서 안쪽 정삼각형이 작습니다.

$\operatorname{sa}(A, B, C) = 84 > 0$이므로 증명의 식을 그대로 쓸 수 있습니다. 변 $AB$의 바깥쪽 중심은
$$
L_C = 14\kappa = 7 - \frac{7}{\sqrt{3}}i
$$
이고, 안쪽 중심은 $L_C' = 7 + \frac{7}{\sqrt{3}}i$입니다. $F$는 실수축 아래에, $F'$은 위에 있습니다.
:::

:::example[정삼각형에서 시작하면]
$ABC$가 한 변이 $a$인 정삼각형이면 $S = \frac{\sqrt{3}}{4}a^2$입니다. 바깥쪽 정삼각형의 한 변의 제곱은 $\frac{a^2}{2} + \frac{a^2}{2} = a^2$이어서 $L_AL_BL_C$는 처음 삼각형과 크기가 같습니다. 안쪽에서는 $\frac{a^2}{2} - \frac{a^2}{2} = 0$이고 세 중심이 한 점으로 모입니다. (4)의 넓이의 식은 $S - 0 = S$입니다.
:::

:::counterexample[바깥쪽 둘과 안쪽 하나를 섞을 때]
한 변이 $a$인 정삼각형 $ABC$에서 $L_A$, $L_B$는 바깥쪽 중심으로, 셋째는 안쪽 중심 $L_C'$으로 잡아 봅니다. 앞의 예시처럼 $L_C' = \frac{A + B + C}{3}$이고 이 점은 $L_A'$, $L_B'$과 같습니다. $L_A - L_A' = (\kappa - \overline{\kappa})(C - B)$이고 $|\kappa - \overline{\kappa}| = \frac{1}{\sqrt{3}}$이므로 $|L_A - L_C'| = \frac{a}{\sqrt{3}}$이고, 마찬가지로 $|L_B - L_C'| = \frac{a}{\sqrt{3}}$입니다. 그러나 $|L_A - L_B| = a$이므로 $L_AL_BL_C'$은 정삼각형이 아닙니다. 세 정삼각형을 모두 바깥쪽에 세우거나 모두 안쪽에 세워야 합니다.
:::

## 확인 질문

:::check[세 변이 $3$, $4$, $5$인 직각삼각형에서 바깥쪽 정삼각형과 안쪽 정삼각형의 넓이는 얼마인가?]
$S = 6$이고 $a^2 + b^2 + c^2 = 50$입니다. 한 변의 제곱은 $\frac{25}{3} \pm \frac{12}{\sqrt{3}} = \frac{25}{3} \pm 4\sqrt{3}$이고, $\frac{\sqrt{3}}{4}$을 곱하면 넓이는 바깥쪽이 $\frac{25\sqrt{3}}{12} + 3$, 안쪽이 $\frac{25\sqrt{3}}{12} - 3$입니다. 차는 $6 = S$로 (4)와 맞습니다.
:::

:::check[세 중심 대신 세 꼭짓점 $D$, $E$, $F$를 이어도 언제나 정삼각형이 되는가?]
아닙니다. $D = B + \overline{\sigma}(C - B)$의 $\overline{\sigma}$로 증명의 계산을 되풀이하면, $D + \omega E + \omega^2F$에서 $B$의 계수는 $1 - \overline{\sigma}(1 - \omega^2)$입니다. $1 - \omega^2 = 3\overline{\kappa}$이고 $\overline{\sigma} = 3\kappa - 1$이므로 $\overline{\sigma}(1 - \omega^2) = 9|\kappa|^2 - 3\overline{\kappa} = 3 - 3\overline{\kappa} = 3\kappa$이고, 계수 $1 - 3\kappa = -\overline{\sigma}$는 $0$이 아닙니다. 실제로 $A = 0$, $B = 2$, $C = 2i$이면 $F = 1 - \sqrt{3}i$, $E = -\sqrt{3} + i$이고 $D = (1 + \sqrt{3})(1 + i)$입니다. $|E - F|^2 = 2(1 + \sqrt{3})^2 = 8 + 4\sqrt{3}$이고 $|D - F|^2 = 3 + (1 + 2\sqrt{3})^2 = 16 + 4\sqrt{3}$으로 다릅니다.
:::
