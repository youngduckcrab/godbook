---
title: 심슨 직선
title_en: The Simson Line
aliases: [심슨 정리, 월리스–심슨 직선, 수족삼각형, 페달 삼각형, Simson line, Simson's theorem, pedal triangle]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "한 점에서 삼각형의 세 변을 품는 직선에 수선의 발을 내린다. 세 발이 한 직선 위에 있는 것은 정확히 그 점이 외접원 위에 있을 때이고, 이 직선은 그 점과 수심의 중점을 지난다. 세 발이 이루는 삼각형의 부호 있는 넓이는 점과 외심의 거리로 정해진다."
requires: [real-number-arithmetic, complex-field, complex-conjugate, modulus-of-complex-number, segments-and-rays-in-the-plane, plane-dot-and-cross, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, perpendicular-lines-and-feet, similarity-of-the-plane, circumcircle-of-a-triangle, euler-line]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "9 Inscribed angles, D The method of additional circle, 9.22 Advanced exercise, p.70; Hints, 9.22, p.184"
    checked: original
    note: "외접원 위의 점에서 세 직선에 내린 발이 한 직선 위에 있음을 보이라는 문제이고, 그 직선을 'the so-called Simson line of P'라 부른다. (2)의 한 방향이다. 힌트는 발과 꼭짓점으로 만든 세 사각형과 네 점 A, B, C, P 가 저마다 한 원 위에 있다는 것에서 두 배 한 각의 합동식으로 결론을 얻는다."
  - ref: planetmath-geometry
    loc: "Simson's line, 51-00-SimsonsLine.tex:29–38; proof of Simson's line, 51-00-ProofOfSimsonsLine.tex:40–85"
    checked: original
    note: "꼭짓점이 아닌 외접원의 점에서 (2)의 한 방향을 진술하고, 원에 내접하는 사각형의 각으로 증명한다. 증명은 그림에 그린 배치의 각의 덧셈과 뺄셈을 쓴다. 첫째 항목은 점이 외접원을 움직일 때 심슨 직선들이 이루는 곡선도 말하는데, 이 항목은 그것을 다루지 않는다."
  - ref: planetmath-geometry
    loc: "pedal triangle, 51-00-PedalTriangle.tex:40–51"
    checked: original
    note: "안쪽의 점에서 내린 세 발이 이루는 삼각형을 pedal triangle 이라 부른다. 세 높이의 발이 이루는 삼각형도 같은 이름으로 부른다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 중점, "한 직선 위에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], $\operatorname{sa}$는 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 수직과 수선의 발은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 외접원과 외심은 [[circumcircle-of-a-triangle|삼각형의 외접원]], 수심과 높이선은 [[euler-line|무게중심과 수심, 오일러 직선]]의 것이다.

$ABC$가 삼각형이고 $O$가 외심, $R$이 외접원의 반지름, $H$가 수심이라 하자. 평면의 점 $P$에서 세 직선 $BC$, $CA$, $AB$에 내린 수선의 발을 차례로 $X_A$, $X_B$, $X_C$라 하자.

다음이 성립한다.

1. (**세 발의 부호 있는 넓이**) 모든 점 $P$에 대하여
   $$
   \begin{aligned}
   &\operatorname{sa}(X_A, X_B, X_C) \\
   &\quad = \frac{R^2 - |P - O|^2}{4R^2} \\
   &\qquad \cdot \operatorname{sa}(A, B, C)
   \end{aligned}
   $$
   이다.
2. (**심슨 정리**) $X_A$, $X_B$, $X_C$가 한 직선 위에 있는 것은 정확히 $P$가 외접원 위에 있을 때이다. 어떤 $P$에서도 세 발이 모두 같은 점이 되지는 않는다. $P$가 외접원 위에 있을 때 세 발을 모두 지나는 하나뿐인 직선을 $P$의 **심슨 직선**(Simson line)이라 한다. $P$가 외접원 위에 있지 않을 때 삼각형 $X_AX_BX_C$를 $P$의 **수족삼각형**(pedal triangle)이라 한다.
3. (**수심과의 관계**) $P$가 외접원 위에 있으면 $P$의 심슨 직선은 $P$와 $H$의 중점을 지난다.
4. (꼭짓점과 그 맞은편 점) $A$의 심슨 직선은 $A$에서의 높이선이고, $2O - A$의 심슨 직선은 직선 $BC$이다. $B$와 $C$에서도 같은 꼴로 성립한다.
5. (**두 심슨 직선**) $P$와 $P'$이 외접원의 서로 다른 점이면 두 점의 심슨 직선은 정확히 한 점에서 만난다. 두 직선이 수직인 것은 정확히 $O$가 $P$와 $P'$의 중점일 때이다.
:::

:::english
Points of the plane, midpoints and "collinear" are as in "Segments and Rays in the Plane", $\operatorname{sa}$ as in "Signed Area and the Two Sides of a Line", triangles as in "Barycentric Coordinates with Respect to a Triangle", perpendicularity and feet of perpendiculars as in "Perpendicular Lines and Feet of Perpendiculars", the circumcircle and circumcenter as in "The Circumcircle of a Triangle", and the orthocenter and altitudes as in "Centroid, Orthocenter and the Euler Line".

Let $ABC$ be a triangle with circumcenter $O$, circumradius $R$ and orthocenter $H$. For a point $P$ of the plane, let $X_A$, $X_B$, $X_C$ be the feet of the perpendiculars from $P$ to the lines $BC$, $CA$, $AB$, respectively.

The following hold.

1. (**Signed area of the three feet**) For every point $P$,
   $$
   \begin{aligned}
   &\operatorname{sa}(X_A, X_B, X_C) \\
   &\quad = \frac{R^2 - |P - O|^2}{4R^2} \\
   &\qquad \cdot \operatorname{sa}(A, B, C).
   \end{aligned}
   $$
2. (**Simson's theorem**) The points $X_A$, $X_B$, $X_C$ are collinear exactly when $P$ is on the circumcircle. For no $P$ do all three feet coincide. If $P$ is on the circumcircle, the unique line through the three feet is called the **Simson line** of $P$. If $P$ is not on the circumcircle, the triangle $X_AX_BX_C$ is called the **pedal triangle** of $P$.
3. (**Relation to the orthocenter**) If $P$ is on the circumcircle, the Simson line of $P$ passes through the midpoint of $P$ and $H$.
4. (Vertices and the points opposite to them) The Simson line of $A$ is the altitude at $A$, and the Simson line of $2O - A$ is the line $BC$. The analogous statements hold for $B$ and $C$.
5. (**Two Simson lines**) If $P$ and $P'$ are distinct points of the circumcircle, their Simson lines meet in exactly one point. The two lines are perpendicular exactly when $O$ is the midpoint of $P$ and $P'$.
:::

## 직관

삼각형 밖이든 안이든 점 $P$를 하나 잡고 세 변에 수선을 내립니다. 변이 짧아 수선이 변에 닿지 않으면 변을 길게 늘입니다. 이렇게 얻은 세 발은 보통 삼각형을 이룹니다. 그런데 $P$를 외접원 위로 옮기면 이 삼각형이 납작해져 세 발이 한 줄로 늘어섭니다.

(1)은 이 일이 왜 외접원에서 일어나는지 보여 줍니다. 세 발이 이루는 삼각형의 부호 있는 넓이는 $R^2 - |P - O|^2$에 비례합니다. $P$가 외심에 있을 때 세 발은 변의 중점이고 넓이는 처음 삼각형의 $\frac{1}{4}$입니다. $P$가 외심에서 멀어지면 넓이가 줄어 외접원에서 $0$이 되고, 원을 넘어가면 부호가 바뀝니다. 곧 세 발을 도는 방향이 뒤집힙니다.

학교 기하에서는 원에 내접하는 사각형을 찾아 각을 옮겨 가며 증명하곤 합니다. $P$와 꼭짓점 하나, 그 꼭짓점에 모이는 두 변에 내린 발이 한 원 위에 있다는 것을 씁니다. 그 증명은 $P$가 어느 호에 있는지에 따라 그림이 달라집니다. 아래의 증명은 외심을 $0$으로, 반지름을 $1$로 두고 셈하므로 배치를 나누지 않아도 됩니다.

## 증명

:::idea
외심을 $0$, 외접원의 반지름을 $1$로 옮긴다. 그러면 $\overline{A} = 1/A$ 등이 되고 수선의 발이 짧은 식 하나로 써진다.
:::

:::hint[(1)]
$X_B - X_A = \frac{1}{2}(A - B)(1 - C\overline{P})$이다. $X_C - X_A$도 같은 꼴로 쓰고 부호 있는 넓이를 셈한다. 앞에 붙는 상수는 $P = 0$을 넣어 정하면 된다.
:::

:::hint[(3)]
$|P| = 1$일 때 $X_A - \frac{P + H}{2}$를 $A$, $B$, $C$, $P$로 쓰고, 그 켤레에 $\frac{ABC}{P}$를 곱해 본다.
:::

:::proof
**표준 위치로 옮기기.** [[circumcircle-of-a-triangle|삼각형의 외접원]]의 (5)의 닮음사상 $f$를 쓴다. $f$는 외심을 $0$으로, 외접원을 $\mathbb{T}$, 곧 절댓값이 $1$인 복소수 전체의 집합으로 옮기고 닮음비가 $1/R$이다. [[similarity-of-the-plane|평면의 닮음사상]]의 (3)에 의해 $f$는 직선을 직선으로, 수직인 직선을 수직인 직선으로, 중점을 중점으로, 수선의 발을 수선의 발로 옮기고, 모든 $\operatorname{sa}$에 $0$이 아닌 같은 실수를 곱한다. $f$는 수심도 수심으로 옮긴다([[euler-line|무게중심과 수심, 오일러 직선]]의 (8)). 또 $|f(P)| = |P - O|/R$이므로 (1)의 비 $\frac{R^2 - |P - O|^2}{4R^2}$은 옮긴 뒤의 $\frac{1 - |f(P)|^2}{4}$과 같다. 따라서 $A$, $B$, $C$가 $\mathbb{T}$의 점이고 $O = 0$, $R = 1$인 경우만 증명하면 된다. 이때 $H = A + B + C$이고 $\overline{A} = \frac{1}{A}$, $\overline{B} = \frac{1}{B}$, $\overline{C} = \frac{1}{C}$이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)).

삼각형의 외접원의 (6)에 의해
$$
\begin{aligned}
X_A &= \tfrac{1}{2}(B + C + P - BC\overline{P}), \\
X_B &= \tfrac{1}{2}(C + A + P - CA\overline{P}), \\
X_C &= \tfrac{1}{2}(A + B + P - AB\overline{P})
\end{aligned}
$$
이다.

**1의 증명.** 위의 식을 빼면
$$
\begin{aligned}
X_B - X_A &= \tfrac{1}{2}(A - B)(1 - C\overline{P}), \\
X_C - X_A &= \tfrac{1}{2}(A - C)(1 - B\overline{P})
\end{aligned}
$$
이다. $z = \overline{(X_B - X_A)}(X_C - X_A)$로 두면 $\operatorname{sa}(X_A, X_B, X_C) = \frac{1}{2}\operatorname{Im} z$이다. $\overline{A - B} = \frac{1}{A} - \frac{1}{B} = \frac{B - A}{AB}$이고 $1 - \overline{C}P = \frac{C - P}{C}$이므로, $K = \dfrac{(B - A)(A - C)}{ABC}$로 쓰면
$$
4z = K(C - P)(1 - B\overline{P})
$$
이다. 켤레를 셈하자.
$$
\begin{aligned}
\overline{K} &= \frac{A - B}{AB} \cdot \frac{C - A}{CA} \cdot ABC \\
&= \frac{(B - A)(A - C)}{A} = BC\,K
\end{aligned}
$$
이고
$$
\begin{aligned}
&\overline{(C - P)(1 - B\overline{P})} \\
&\quad = \Bigl(\frac{1}{C} - \overline{P}\Bigr)\Bigl(1 - \frac{P}{B}\Bigr) \\
&\quad = \frac{(1 - C\overline{P})(B - P)}{BC}
\end{aligned}
$$
이므로 $4\overline{z} = K(B - P)(1 - C\overline{P})$이다. 따라서
$$
\begin{aligned}
4(z - \overline{z}) &= K\bigl((C - P)(1 - B\overline{P}) \\
&\qquad - (B - P)(1 - C\overline{P})\bigr) \\
&= K\bigl(C - B \\
&\qquad - (C - B)P\overline{P}\bigr) \\
&= K(C - B)(1 - |P|^2)
\end{aligned}
$$
이다. 둘째 등호에서 $BC\overline{P}$의 두 항과 $P$의 두 항이 지워진다. $z - \overline{z} = 2i\operatorname{Im} z$이므로 $\operatorname{sa}(X_A, X_B, X_C) = \lambda(1 - |P|^2)$이고, $\lambda = \frac{K(C - B)}{16i}$는 $P$와 상관없는 수이다.

$P = 0$을 넣으면 $X_B - X_A = \frac{1}{2}(A - B)$, $X_C - X_A = \frac{1}{2}(A - C)$이다. 그러므로
$$
\begin{aligned}
\lambda &= \tfrac{1}{8}\operatorname{crs}(A - B, A - C) \\
&= \tfrac{1}{8}\operatorname{crs}(B - A, C - A) \\
&= \tfrac{1}{4}\operatorname{sa}(A, B, C)
\end{aligned}
$$
이다.

**2의 증명.** $\operatorname{sa}(A, B, C) \ne 0$이므로 (1)에 의해 $\operatorname{sa}(X_A, X_B, X_C) = 0$인 것은 정확히 $|P| = 1$일 때이다. [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 (3)에 의해 이것은 세 발이 한 직선 위에 있다는 말이다.

세 발이 모두 같은 점이면 그 점은 세 직선 $BC$, $CA$, $AB$ 위에 함께 있다. 직선 $CA$와 $AB$는 서로 다르고 $A$를 함께 지나므로 $A$에서만 만나는데, $A$는 직선 $BC$ 위에 있지 않다. 그러므로 그런 일은 없다. 세 발이 한 직선 위에 있을 때 그 가운데 서로 다른 두 점이 있으므로 그 직선은 하나뿐이다.

**3의 증명.** $|P| = 1$이면 $\overline{P} = \frac{1}{P}$이다. $V = \frac{P + H}{2}$, $u = \frac{ABC}{P}$로 두면 $|u| = 1$이고
$$
\begin{aligned}
X_A - V &= -\frac{1}{2}\Bigl(A + \frac{BC}{P}\Bigr), \\
u\,\overline{(X_A - V)} &= -\frac{ABC}{2P}\Bigl(\frac{1}{A} + \frac{P}{BC}\Bigr) \\
&= -\frac{1}{2}\Bigl(\frac{BC}{P} + A\Bigr) \\
&= X_A - V
\end{aligned}
$$
이다. $u$와 $V$는 $A$, $B$, $C$의 순서를 바꾸어도 그대로이므로 $X_B$와 $X_C$에서도 같은 식이 성립한다. $u \ne -1$이면 $d = 1 + u$, $u = -1$이면 $d = i$로 둔다. 앞의 경우 $u\overline{d} = u + 1 = d$이고 뒤의 경우 $u\overline{d} = i = d$이므로, $V$를 지나고 방향이 $d$인 직선 $\ell$의 방향수는 $\frac{d}{\overline{d}} = u$이다. [[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (5)의 (ii)에 의해 세 발은 모두 $\ell$ 위에 있다. (2)에 의해 $\ell$은 $P$의 심슨 직선이고, $\ell$은 $V$를 지난다.

여기서 $P$의 심슨 직선의 방향수가 $\dfrac{ABC}{P}$라는 것도 알았다.

**4의 증명.** $P = A$이면 $P$가 직선 $CA$와 $AB$ 위에 있으므로 $X_B = X_C = A$이다. $X_A$는 $A$에서 직선 $BC$에 내린 수선의 발이고 $A$와 다르므로, 세 발을 지나는 직선은 $A$에서의 높이선이다. $P = 2O - A = -A$이면 $\overline{P} = -\frac{1}{A}$이므로 $X_B = \frac{1}{2}(C + A - A + C) = C$이고 $X_C = \frac{1}{2}(A + B - A + B) = B$이다. 따라서 심슨 직선은 직선 $BC$이다. $B$와 $C$에서도 같은 계산을 한다.

**5의 증명.** 두 심슨 직선의 방향수는 $\frac{ABC}{P}$와 $\frac{ABC}{P'}$이고 $P \ne P'$이므로 서로 다르다. 직선의 세 가지 식의 (5)의 (i)과 (4)의 (i)에 의해 두 직선은 정확히 한 점에서 만난다. [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (1)의 (i)에 의해 두 직선이 수직인 것은 정확히 $\frac{ABC}{P'} = -\frac{ABC}{P}$, 곧 $P' = -P$일 때이고, 이것은 $0$이 $P$와 $P'$의 중점이라는 말이다.
:::

## 예시와 반례

:::example[꼭짓점이 0, 14, 5 + 12i 인 삼각형]
$A = 0$, $B = 14$, $C = 5 + 12i$이면 $O = 7 + \frac{33}{8}i$, $R = \frac{65}{8}$이고 $H = A + B + C - 2O = 5 + \frac{15}{4}i$입니다. $P = 5 - \frac{15}{4}i$를 잡으면 $P - O = -2 - \frac{63}{8}i$이고 $4 + \frac{3969}{64} = \frac{4225}{64} = R^2$이므로 $P$는 외접원 위에 있습니다. 세 발은
$$
\begin{aligned}
X_A &= \frac{314}{25} + \frac{48}{25}i, \\
X_B &= -\frac{100}{169} - \frac{240}{169}i, \\
X_C &= 5
\end{aligned}
$$
입니다. $X_C$에서 $X_A$로 가는 기울기는 $\frac{48}{189} = \frac{16}{63}$이고, $X_B$에서 $X_C$로 가는 기울기는 $\frac{240}{945} = \frac{16}{63}$으로 같습니다. $P$와 $H$의 중점은 $5$, 곧 $X_C$여서 (3)과도 맞습니다. $X_B$는 변 $CA$를 $A$ 쪽으로 늘인 곳에 있습니다.
:::

:::example[외심의 수족삼각형]
$P = O$이면 $|O - B| = |O - C|$이므로 $X_A$는 $B$와 $C$의 중점이고, 다른 두 발도 변의 중점입니다. (1)의 비는 $\frac{1}{4}$이어서 세 변의 중점이 이루는 삼각형의 넓이는 처음 삼각형의 $\frac{1}{4}$입니다. 앞의 삼각형에서는 $\frac{84}{4} = 21$입니다.
:::

:::counterexample[수심에서 내린 발]
수심에서 내린 세 발은 저마다 높이선이 맞은편 변의 직선과 만나는 점입니다. 이 세 점은 한 직선 위에 있을 필요가 없습니다. 앞의 삼각형에서 $|H - O|^2 = 4 + \frac{9}{64} = \frac{265}{64}$이므로 (1)의 비는
$$
\frac{4225 - 265}{4 \cdot 4225} = \frac{198}{845}
$$
로 $0$이 아닙니다. 세 발이 한 직선 위에 있으려면 점이 외접원 위에 있어야 합니다.
:::

## 확인 질문

:::check[수족삼각형의 넓이가 삼각형 $ABC$의 넓이의 $\frac{1}{4}$인 점은 어디에 있는가?]
$|R^2 - |P - O|^2| = R^2$인 점입니다. $|P - O|^2$이 $0$이거나 $2R^2$일 때이므로, 외심 $O$와, 중심이 $O$이고 반지름이 $\sqrt{2}R$인 원의 점 전체입니다. 이 원의 점에서는 세 발을 도는 방향이 $A$, $B$, $C$를 도는 방향과 반대입니다.
:::

:::check[외접원의 점 $P$가 자기 심슨 직선 위에 있는 것은 언제인가?]
$P$가 꼭짓점일 때뿐입니다. 표준 위치에서 심슨 직선은 $V = \frac{P + H}{2}$를 지나고 방향수가 $u = \frac{ABC}{P}$인 직선입니다. $P - V = \frac{P - H}{2}$이므로 $P$가 이 직선 위에 있다는 것은 $P - H = u\,\overline{(P - H)}$라는 말입니다. $H = A + B + C$를 넣고 양쪽에 $P^2$을 곱해 정리하면
$$
(P - A)(P - B)(P - C) = 0
$$
이 됩니다.
:::
