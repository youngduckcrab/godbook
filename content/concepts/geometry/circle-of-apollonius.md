---
title: 거리의 비가 일정한 점
title_en: The Circle of Apollonius of Two Points
aliases: [아폴로니우스의 원, 두 점에서의 거리의 비, 거리의 비가 일정한 점의 자취, circle of Apollonius, Apollonian circle, locus of points with a fixed ratio of distances]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "서로 다른 두 점에서의 거리의 비가 정해진 점 전체는, 비가 1 이면 두 점의 수직이등분선이고 1 이 아니면 원이다. 원의 중심과 반지름, 두 점을 지나는 직선과 만나는 점을 식으로 정한다. 이 원에 대한 반전이 두 점을 맞바꾸고, 거꾸로 반전으로 맞바뀌는 두 점에서의 거리의 비가 원 위에서 일정하며, 두 점을 지나는 모든 원이 이 원과 수직임을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, modulus-of-complex-number, lines-and-circles-through-points, plane-dot-and-cross, segments-and-rays-in-the-plane, perpendicular-lines-and-feet, barycentric-coordinates-of-a-triangle, angle-bisector-theorem, line-and-circle, two-circles, power-of-a-point, inversion-in-a-circle, orthogonal-circles]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "7 Parallel lines, F Apollonian circles, 7.27, 7.28, 7.29 Exercise, p.57; Hints, p.182"
    checked: original
    note: "7.28 은 비가 1 이 아닌 양수일 때 점 전체가 원임을 보이라는 문제이고, 힌트는 한 점을 원점, 다른 점을 가로축 위에 놓고 좌표로 고쳐 쓰라고 한다. (1)이다. 출처의 본문은 비가 1 이면 수직이등분선이 된다고 적는다. 7.29 는 주어진 점을 지나는 이런 원을 자와 컴퍼스로 그리라는 문제이다. 이 항목은 좌표를 옮기지 않고 셈한다."
  - ref: petrunin-euclidean-plane
    loc: "10 Inversion, 10.3 Exercise 와 그 뒤의 문장, p.74; Hints, p.185"
    checked: original
    note: "10.3 은 반전으로 맞바뀌는 두 점에서의 거리의 비가 원 위에서 일정하다는 문제로 (4)이고, 힌트는 닮은 삼각형을 쓴다. 뒤의 문장은 그 역으로, 비가 일정한 점의 원에 대한 반전이 두 점을 맞바꾼다는 것을 증명 없이 적는다. (3)이다."
  - ref: planetmath-geometry
    loc: "Apollonius' circle, 51-00-ApolloniusCircle.tex:28–33; harmonic division, 51N20-HarmonicDivision.tex:51–61"
    checked: original
    note: "앞의 것은 두 점에서의 거리의 비가 정해진 점의 자취가 원이라고 적는다. 비가 1 인 경우를 따로 말하지 않는다. 둘째 문단은 두 원의 중심에서의 거리의 비가 반지름의 비와 같은 원이 두 닮음의 중심을 지름의 양 끝으로 한다고 적는데, (2)의 두 점이 이것이다. 뒤의 것은 선분을 안과 밖에서 같은 비로 나누는 두 점을 정의하고, 두 점을 지름의 양 끝으로 하는 원이 이 자취라는 정리와, 삼각형의 각의 이등분선과 외각의 이등분선이 맞은편 변을 두 이웃한 변의 비로 안과 밖에서 나눈다는 정리를 적는다. (2)와 (7)이다."
  - ref: petrunin-euclidean-plane
    loc: "8 Triangle geometry, D Angle bisectors, 8.11 Lemma, p.61–62, 8.12 Exercise, p.62; Hints, 8.12, p.183"
    checked: original
    note: "8.11 은 이등분선이 맞은편 변을 이웃한 두 변의 비로 나눈다는 보조정리이고, 8.12 는 외각의 이등분선에서 같은 꼴을 적고 증명하라는 문제이다. (7)의 두 점 D 와 E 가 이 두 점이다."
  - ref: kurnosenko-apollonius
    loc: "Pencils of circles/lines, Figure 3, p.5"
    checked: original
    note: "중심이 같은 원들의 모임을 반전하면 hyperbolic pencil 이 된다는 것을 그림으로 보인다. (6)은 비 k 를 바꾸어 얻는 원들을 거꾸로 중심이 같은 원들로 옮기는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 거리, 직선 $AB$, 선분, "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 원과 중심, 반지름은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], 수직이등분선은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 원의 안쪽과 바깥쪽, 지름은 [[line-and-circle|직선과 원, 접선]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 방멱 $\operatorname{pw}$는 [[power-of-a-point|점의 원에 대한 방멱]], $\operatorname{Inv}_{M,R}$은 [[inversion-in-a-circle|원에 대한 반전]], 원과 원, 직선과 원이 수직이라는 말은 [[orthogonal-circles|수직인 원과 반전이 지키는 각]]의 것이다.

$A$, $B$가 서로 다른 두 점이고 $k$가 양의 실수일 때
$$
\mathcal{A}_k = \{Z : |Z - A| = k\,|Z - B|\}
$$
로 둔다. 이 기호는 이 항목에서만 쓴다. $A$와 $B$는 $\mathcal{A}_k$에 속하지 않는다.

다음이 성립한다.

1. (**비가 일정한 점은 원을 이룬다**) $\mathcal{A}_1$은 $A$와 $B$의 수직이등분선이다. $k \ne 1$이면 $\mathcal{A}_k$는 중심이 $N$, 반지름이 $\rho$인 원이다. 여기서
   $$
   \begin{aligned}
   N &= \frac{A - k^2B}{1 - k^2}, \\
   \rho &= \frac{k\,|A - B|}{|1 - k^2|}
   \end{aligned}
   $$
   이다. $k \ne 1$일 때 이 원을 $A$, $B$에서의 거리의 비가 $k$인 **아폴로니우스의 원**(circle of Apollonius)이라 한다. 이때 모든 점 $Z$에서
   $$
   \begin{aligned}
   &|Z - A|^2 - k^2|Z - B|^2 \\
   &\quad = (1 - k^2)\operatorname{pw}_{\mathcal{A}_k}(Z)
   \end{aligned}
   $$
   이다. 따라서 $k < 1$이면 $\mathcal{A}_k$의 안쪽은 $|Z - A| < k|Z - B|$인 점 전체이고 $A$는 안쪽, $B$는 바깥쪽에 있다. $k > 1$이면 안쪽은 $|Z - A| > k|Z - B|$인 점 전체이고 $B$는 안쪽, $A$는 바깥쪽에 있다.
2. (**직선 $AB$와 만나는 점**) $k \ne 1$이면 $\mathcal{A}_k$는 직선 $AB$와 정확히 두 점
   $$
   \begin{gathered}
   D = \frac{A + kB}{1 + k}, \\
   E = \frac{A - kB}{1 - k}
   \end{gathered}
   $$
   에서 만난다. $D$는 $A$와 $B$ 사이에 있고 $E$는 선분 $AB$에 속하지 않으며, 선분 $DE$는 이 원의 지름이다. $\mathcal{A}_1$은 직선 $AB$와 $\frac{1}{2}(A + B)$에서만 만난다.
3. (**두 점을 맞바꾸는 반전**) $k \ne 1$이면 $\operatorname{Inv}_{N,\rho}(A) = B$이고 $\operatorname{Inv}_{N,\rho}(B) = A$이다.
4. (**거꾸로**) $\Gamma$가 중심이 $M$이고 반지름이 $r$인 원이고, $P$는 $M$이 아니고 $\Gamma$ 위에 있지 않은 점이며, $P' = \operatorname{Inv}_{M,r}(P)$라 하자. 그러면
   $$
   \begin{aligned}
   \Gamma = \Bigl\{Z :\ &|Z - P| \\
   &= \frac{|P - M|}{r}\,|Z - P'|\Bigr\}
   \end{aligned}
   $$
   이다. 곧 $\Gamma$는 $P$, $P'$에서의 거리의 비가 $\dfrac{|P - M|}{r}$인 아폴로니우스의 원이다.
5. (**두 점을 지나는 원과 수직**) $k \ne 1$이면 $A$와 $B$를 지나는 모든 원과 직선 $AB$는 $\mathcal{A}_k$와 수직이다. $A$와 $B$를 지나는 모든 원은 직선 $\mathcal{A}_1$과 수직이다.
6. (**반전하면 중심이 같은 원**) $R > 0$이고 $A' = \operatorname{Inv}_{B,R}(A)$라 하자. 모든 $k$에 대하여, $\operatorname{Inv}_{B,R}$에 의한 $\mathcal{A}_k$의 상은 중심이 $A'$이고 반지름이 $\dfrac{kR^2}{|A - B|}$인 원에서 $B$를 뺀 것이다. 이 원이 $B$를 지나는 것은 정확히 $k = 1$일 때이다.
7. (**삼각형의 이등분선과 만나는 점**) $ABC$가 삼각형이고 $b = |C - A|$, $c = |A - B|$이며 $b \ne c$라 하자. $b|Z - B| = c|Z - C|$인 점 $Z$ 전체는 원이다. 이 원은 $A$를 지나고, [[angle-bisector-theorem|각의 이등분선 정리]]의 (2)의 점 $D$와 (3)의 점 $E$를 지름의 양 끝으로 한다. 곧 $A$에서의 이등분선과 외각의 이등분선이 직선 $BC$와 만나는 두 점이 지름의 양 끝이다.
:::

:::english
Points of the plane, distances, the line $AB$, segments and "between" are as in "Segments and Rays in the Plane", circles with their centres and radii as in "Lines and Circles Through Two Points", perpendicular bisectors as in "Perpendicular Lines and Feet of Perpendiculars", the interior and exterior of a circle and diameters as in "Lines, Circles and Tangents", triangles as in "Barycentric Coordinates with Respect to a Triangle", the power $\operatorname{pw}$ as in "The Power of a Point", $\operatorname{Inv}_{M,R}$ as in "Inversion in a Circle", and orthogonality of two circles or of a line and a circle as in "Orthogonal Circles and the Angle Preserved by Inversion".

For two distinct points $A$, $B$ and a positive real number $k$ put
$$
\mathcal{A}_k = \{Z : |Z - A| = k\,|Z - B|\}.
$$
This symbol is used only in this entry. The points $A$ and $B$ do not belong to $\mathcal{A}_k$.

The following hold.

1. (**The points with a fixed ratio form a circle**) $\mathcal{A}_1$ is the perpendicular bisector of $A$ and $B$. If $k \ne 1$, then $\mathcal{A}_k$ is the circle with centre $N$ and radius $\rho$, where
   $$
   \begin{aligned}
   N &= \frac{A - k^2B}{1 - k^2}, \\
   \rho &= \frac{k\,|A - B|}{|1 - k^2|}.
   \end{aligned}
   $$
   For $k \ne 1$ this circle is called the **circle of Apollonius** with ratio $k$ of the distances from $A$ and $B$. In this case, for every point $Z$,
   $$
   \begin{aligned}
   &|Z - A|^2 - k^2|Z - B|^2 \\
   &\quad = (1 - k^2)\operatorname{pw}_{\mathcal{A}_k}(Z).
   \end{aligned}
   $$
   Hence if $k < 1$, the interior of $\mathcal{A}_k$ is the set of all points with $|Z - A| < k|Z - B|$, with $A$ in the interior and $B$ in the exterior. If $k > 1$, the interior is the set of all points with $|Z - A| > k|Z - B|$, with $B$ in the interior and $A$ in the exterior.
2. (**The common points with the line $AB$**) If $k \ne 1$, then $\mathcal{A}_k$ meets the line $AB$ in exactly the two points
   $$
   \begin{gathered}
   D = \frac{A + kB}{1 + k}, \\
   E = \frac{A - kB}{1 - k}.
   \end{gathered}
   $$
   The point $D$ is between $A$ and $B$, the point $E$ does not belong to the segment $AB$, and the segment $DE$ is a diameter of the circle. The line $\mathcal{A}_1$ meets the line $AB$ only at $\frac{1}{2}(A + B)$.
3. (**The inversion that exchanges the two points**) If $k \ne 1$, then $\operatorname{Inv}_{N,\rho}(A) = B$ and $\operatorname{Inv}_{N,\rho}(B) = A$.
4. (**The converse**) Let $\Gamma$ be the circle with centre $M$ and radius $r$, let $P$ be a point other than $M$ that is not on $\Gamma$, and let $P' = \operatorname{Inv}_{M,r}(P)$. Then
   $$
   \begin{aligned}
   \Gamma = \Bigl\{Z :\ &|Z - P| \\
   &= \frac{|P - M|}{r}\,|Z - P'|\Bigr\}
   \end{aligned}.
   $$
   That is, $\Gamma$ is the circle of Apollonius with ratio $\dfrac{|P - M|}{r}$ of the distances from $P$ and $P'$.
5. (**Orthogonal to the circles through the two points**) If $k \ne 1$, every circle through $A$ and $B$, and the line $AB$, is orthogonal to $\mathcal{A}_k$. Every circle through $A$ and $B$ is orthogonal to the line $\mathcal{A}_1$.
6. (**Inversion makes them concentric**) Let $R > 0$ and $A' = \operatorname{Inv}_{B,R}(A)$. For every $k$, the image of $\mathcal{A}_k$ under $\operatorname{Inv}_{B,R}$ is the circle with centre $A'$ and radius $\dfrac{kR^2}{|A - B|}$ with $B$ removed. This circle passes through $B$ exactly when $k = 1$.
7. (**The points where the bisectors of a triangle meet the side line**) Let $ABC$ be a triangle, $b = |C - A|$, $c = |A - B|$ and $b \ne c$. The set of all points $Z$ with $b|Z - B| = c|Z - C|$ is a circle. It passes through $A$, and the point $D$ in (2) and the point $E$ in (3) of "Angle Bisectors" are the ends of a diameter of it. That is, the ends of the diameter are the two points where the bisector and the external bisector at $A$ meet the line $BC$.
:::

## 직관

두 점 $A$, $B$에서 똑같이 떨어진 점을 모으면 수직이등분선이 됩니다. 그러면 $A$에서의 거리가 $B$에서의 거리의 두 배인 점을 모으면 무엇이 될까요? 직선 $AB$ 위에서 먼저 찾아 보면 그런 점이 둘 있습니다. 하나는 $A$와 $B$ 사이에서 $2 : 1$로 나누는 점이고, 다른 하나는 $B$ 너머로 $|A - B|$만큼 더 간 점입니다. 두 점을 지름의 양 끝으로 하는 원이 답입니다.

식으로 보면 까닭이 간단합니다. $|Z - A|^2 = k^2|Z - B|^2$의 양쪽에 $|Z|^2$이 들어 있는데, $k = 1$이면 서로 지워져 직선의 식이 되고 $k \ne 1$이면 $|Z|^2$이 남아 원의 식이 됩니다.

$k$를 $0$에 가까운 수에서 점점 키우면, 처음에는 $A$를 둘러싼 작은 원이었다가 점점 커지고, $k = 1$에서 직선으로 펴졌다가, $1$을 넘으면 이번에는 $B$를 둘러싼 원이 되어 점점 줄어듭니다. 이 원들은 $A$와 $B$를 지나는 원들과 모두 수직으로 만납니다.

이 항목의 원과 다음 이름은 헷갈리기 쉽습니다. "아폴로니우스 문제"는 주어진 세 원에 접하는 원을 찾는 문제이고, 여기의 "아폴로니우스의 원"은 두 점과 비 하나로 정해지는 원입니다.

## 증명

:::idea
$A$를 기준으로 $z = Z - A$, $w = B - A$로 두고 $|z|^2 - k^2|z - w|^2$을 완전제곱으로 고친다. 나머지는 중심과 반지름의 식에서 셈하거나, 거리의 식과 수직인 원의 성질을 쓴다.
:::

:::hint[(4)]
$\Gamma$의 점은 $\Gamma$에 대한 반전으로 움직이지 않는다. 반전점 사이의 거리의 식에 $Z' = Z$를 넣는다.
:::

:::hint[(6)]
$|Z' - A'|$을 거리의 식으로 쓰면 $|Z - A|/|Z - B|$가 나타난다.
:::

:::proof
아래에서 "반전 (1)" 등은 [[inversion-in-a-circle|원에 대한 반전]], "수직인 원 (3)" 등은 [[orthogonal-circles|수직인 원과 반전이 지키는 각]]의 번호이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)). $w = B - A$라 하면 $w \ne 0$이다. $|A - A| = 0 \ne k|w|$이고 $|w| \ne 0 = k|B - B|$이므로 $A$와 $B$는 $\mathcal{A}_k$에 속하지 않는다.

**1의 증명.** $k = 1$이면 [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (4)의 (i)이다. $k \ne 1$이라 하자. $z = Z - A$로 두면 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 (6)에 의해
$$
\begin{aligned}
&|Z - A|^2 - k^2|Z - B|^2 \\
&\ = |z|^2 - k^2|z - w|^2 \\
&\ = (1 - k^2)|z|^2 \\
&\qquad + 2k^2\operatorname{dot}(w, z) - k^2|w|^2
\end{aligned}
$$
이다. $n = N - A = \frac{-k^2}{1 - k^2}w$이므로 같은 식 (6)에 의해
$$
\begin{aligned}
&(1 - k^2)|z - n|^2 \\
&\ = (1 - k^2)|z|^2 + 2k^2\operatorname{dot}(w, z) \\
&\qquad + \frac{k^4}{1 - k^2}|w|^2
\end{aligned}
$$
이다. 앞의 값에서 뒤의 값을 빼면
$$
\begin{aligned}
&-k^2|w|^2 - \frac{k^4|w|^2}{1 - k^2} \\
&\quad = -\frac{k^2|w|^2}{1 - k^2} \\
&\quad = -(1 - k^2)\rho^2
\end{aligned}
$$
이다. $z - n = Z - N$이므로 $|Z - A|^2 - k^2|Z - B|^2 = (1 - k^2)(|Z - N|^2 - \rho^2)$이다. $1 - k^2 \ne 0$이고 $\rho > 0$이므로, 왼쪽이 $0$인 점 전체는 중심이 $N$이고 반지름이 $\rho$인 원이다. 오른쪽의 괄호는 방멱이므로 둘째 식도 성립한다. 방멱은 안쪽에서 음수, 바깥쪽에서 양수이므로([[power-of-a-point|점의 원에 대한 방멱]]의 (1)) $1 - k^2$의 부호에 따라 안쪽의 점이 정해진다. 왼쪽의 값은 $Z = A$에서 $-k^2|w|^2 < 0$, $Z = B$에서 $|w|^2 > 0$이다. 따라서 $A$와 $B$의 자리도 정해진다.

**2의 증명.** $k \ne 1$이라 하자. 직선 $AB$의 점을 $A + tw$ ($t$는 실수)로 쓰면, 이 점이 $\mathcal{A}_k$에 속하는 것은 $|t| = k|t - 1|$, 곧 $t = k(1 - t)$이거나 $t = -k(1 - t)$라는 말이다. 앞의 것에서 $t = \frac{k}{1 + k}$이고 점은 $D$이다. 뒤의 것에서 $t = \frac{-k}{1 - k}$이고 점은 $E$이다. $0 < \frac{k}{1 + k} < 1$이므로 $D$는 $A$와 $B$ 사이에 있다. $k < 1$이면 $\frac{-k}{1 - k} < 0$이고, $k > 1$이면 $\frac{-k}{1 - k} = \frac{k}{k - 1} > 1$이므로 $E$는 선분 $AB$에 속하지 않는다. 그래서 $D \ne E$이다. $N = A + \frac{-k^2}{1 - k^2}w$는 직선 $AB$, 곧 직선 $DE$ 위에 있으므로 현 $DE$는 지름이다. $k = 1$이면 $|t| = |t - 1|$에서 $t = \frac{1}{2}$뿐이다.

**3의 증명.** $A - N = \frac{k^2}{1 - k^2}w$이고 $B - N = w + \frac{k^2}{1 - k^2}w = \frac{1}{1 - k^2}w$이다. 그러므로 $A \ne N$이고 $B - N = \frac{1}{k^2}(A - N)$이어서 $B$는 반직선 $NA$ 위에 있다. 또
$$
\begin{aligned}
|A - N|\,|B - N| &= \frac{k^2|w|^2}{(1 - k^2)^2} \\
&= \rho^2
\end{aligned}
$$
이다. 반전 (1)에 의해 $\operatorname{Inv}_{N,\rho}(A) = B$이고, 반전 (2)에 의해 $\operatorname{Inv}_{N,\rho}(B) = A$이다.

**4의 증명.** $k = |P - M|/r$로 두면 $P \ne M$이므로 $k > 0$이고, $P$가 $\Gamma$ 위에 있지 않으므로 $k \ne 1$이며 $P' \ne P$이다(반전 (2)). $Z$가 $\Gamma$의 점이면 $\operatorname{Inv}_{M,r}(Z) = Z$이고 $|Z - M| = r$이므로 반전 (3)에 의해
$$
\begin{aligned}
|Z - P'| &= \frac{r^2|Z - P|}{|Z - M|\,|P - M|} \\
&= \frac{r}{|P - M|}\,|Z - P|
\end{aligned}
$$
이다. 따라서 $\Gamma$는 $\{Z : |Z - P| = k|Z - P'|\}$에 포함된다. 이 집합은 (1)에 의해 원이다. 서로 다른 두 원은 많아야 두 점에서 만나므로([[two-circles|두 원의 위치 관계]]의 (3)) 두 원은 같다.

**5의 증명.** $k \ne 1$이라 하자. $A$는 $\mathcal{A}_k$의 중심 $N$이 아니고 $\mathcal{A}_k$ 위에 있지 않으며, (3)에 의해 $B$는 $A$의 반전점이다. 수직인 원 (3)의 (i)에 의해 $A$와 $B$를 지나는 모든 원과 직선은 $\mathcal{A}_k$와 수직이다. $k = 1$일 때, $A$와 $B$를 지나는 원의 중심은 두 점에서 같은 거리에 있으므로 직선 $\mathcal{A}_1$ 위에 있다. 이것이 원과 직선이 수직이라는 말이다.

**6의 증명.** $Z \ne B$이고 $Z' = \operatorname{Inv}_{B,R}(Z)$라 하자. 반전 (3)에 의해
$$
|Z' - A'| = \frac{R^2|Z - A|}{|Z - B|\,|A - B|}
$$
이다. 따라서 $Z \in \mathcal{A}_k$인 것은 정확히 $|Z' - A'| = \frac{kR^2}{|A - B|}$일 때이다. 반전은 $\mathbb{C} - \{B\}$에서 자기 자신으로 가는 전단사이고 $B \notin \mathcal{A}_k$이므로 첫 주장이 성립한다. 반전 (1)에 의해 $|B - A'| = \frac{R^2}{|A - B|}$이므로 이 원이 $B$를 지나는 것은 정확히 $k = 1$일 때이다.

**7의 증명.** 조건은 $|Z - B| = \frac{c}{b}|Z - C|$이고 $\frac{c}{b} \ne 1$이므로, $A$, $B$ 자리에 $B$, $C$를 넣은 (1)에 의해 점 전체는 원이다. $b|A - B| = bc = c|A - C|$이므로 $A$는 이 원 위에 있다. (2)에 의해 지름의 양 끝은
$$
\begin{aligned}
\frac{B + \frac{c}{b}C}{1 + \frac{c}{b}} &= \frac{bB + cC}{b + c}, \\
\frac{B - \frac{c}{b}C}{1 - \frac{c}{b}} &= \frac{bB - cC}{b - c}
\end{aligned}
$$
이고, 이것은 각의 이등분선 정리의 (2)의 $D$와 (3)의 $E$이다.
:::

## 예시와 반례

:::example[0 에서의 거리가 3 에서의 거리의 두 배인 점]
$A = 0$, $B = 3$, $k = 2$이면 중심은 $\frac{0 - 4 \cdot 3}{1 - 4} = 4$, 반지름은 $\frac{2 \cdot 3}{3} = 2$입니다. 직선 $AB$와는 $2$와 $6$에서 만납니다. $2$는 $0$에서 $2$, $3$에서 $1$만큼 떨어져 있고, $6$은 $0$에서 $6$, $3$에서 $3$만큼 떨어져 있습니다. 직선 밖의 점 $4 + 2i$에서는 두 거리가 $\sqrt{20}$과 $\sqrt{5}$여서 역시 두 배입니다. 중심 $4$에서 본 $0$과 $3$은 거리가 $4$와 $1$이고 곱이 $2^2$이므로 서로 반전점입니다.
:::

:::example[삼각형 0, 14, 5 + 12i 의 셋째 꼭짓점을 지나는 원]
꼭짓점 $5 + 12i$에서 $0$까지의 거리는 $13$, $14$까지의 거리는 $15$입니다. $A = 0$, $B = 14$, $k = \frac{13}{15}$로 두면 직선 $AB$와 만나는 두 점은 $D = \frac{13 \cdot 14}{28} = \frac{13}{2}$과 $E = \frac{-13 \cdot 14}{2} = -91$입니다. 원의 중심은 두 점의 중점 $-\frac{169}{4}$이고 반지름은 $\frac{195}{4}$입니다. $5 + 12i$와 중심의 차는 $\frac{189}{4} + 12i$이고 $189^2 + 48^2 = 195^2$이므로 이 꼭짓점은 실제로 원 위에 있습니다. $\frac{13}{2}$은 이 꼭짓점의 각의 이등분선이 맞은편 변과 만나는 점입니다.
:::

:::counterexample[비가 1 일 때]
비가 정해진 점의 자취가 늘 원이라고 하면 틀립니다. $A = 0$, $B = 2$, $k = 1$이면 $|Z| = |Z - 2|$인 점은 직선 $x = 1$을 이룹니다. (7)에서 $b \ne c$라고 가정한 것도 같은 까닭입니다. $b = c$인 이등변삼각형에서는 외각의 이등분선이 직선 $BC$와 만나지 않습니다.
:::

## 확인 질문

:::check[$A$와 $B$의 자리를 바꾸면 비 $k$는 어떻게 되는가?]
$\frac{1}{k}$이 됩니다. $|Z - A| = k|Z - B|$와 $|Z - B| = \frac{1}{k}|Z - A|$는 같은 말이기 때문입니다. 그래서 $k > 1$인 경우는 두 점의 이름을 바꾸어 $k < 1$인 경우로 볼 수 있고, 거리가 더 짧은 쪽의 점이 원의 안쪽에 있습니다.
:::

:::check[서로 다른 두 양수 $k$, $m$에 대하여 $\mathcal{A}_k$와 $\mathcal{A}_m$이 만날 수 있는가?]
만나지 않습니다. 함께 속하는 점 $Z$가 있으면 $k|Z - B| = m|Z - B|$이고, $k \ne m$이므로 $Z = B$입니다. 그런데 $B$는 $\mathcal{A}_k$에 속하지 않습니다. $k$를 바꾸어 가며 그린 원들과 직선 하나는 서로 만나지 않으면서 $A$와 $B$를 뺀 평면을 가득 채웁니다.
:::
