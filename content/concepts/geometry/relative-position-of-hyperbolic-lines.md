---
title: 두 쌍곡 직선의 위치와 공통수선
title_en: Relative Positions of Two Hyperbolic Lines and the Common Perpendicular
aliases: [공통수선, 두 쌍곡 직선의 위치 관계, common perpendicular, ultraparallel lines, asymptotically parallel lines]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "서로 다른 두 쌍곡 직선은 만나거나, 이상점 하나를 함께 갖거나, 둘 다 아닌 세 경우로 나뉜다. 계수에서 셈한 수 하나가 세 경우를 가르고, 셋째 경우에만 두 직선에 모두 수직인 직선이 있으며 그 위의 두 점이 두 직선의 가장 가까운 점이라는 것을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, upper-bound-and-supremum, inverse-cosine, definition-of-pi, extended-complex-plane, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, distance-to-a-set, hyperbolic-distance, hyperbolic-isometry, hyperbolic-line, isometries-of-the-half-plane, classification-of-hyperbolic-isometries, axis-and-translation-length, hyperbolic-angle, angle-sum-of-a-hyperbolic-triangle, sides-of-a-hyperbolic-line, perpendicular-to-a-hyperbolic-line]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "2.2.4 Incident, parallel, and ultraparallel subspaces, Proposition 2.2.3, p.60–61; 2.2.1 Points at infinity, Figure 2.9, p.59; 2.4.2 Convexity of the distance function, Proposition 2.4.4, p.69–70"
    checked: original
    note: "출처는 여러 차원의 부분공간에 대하여 세 경우를 나누고, 둘째 경우에 거리의 하한이 0 이며 함께 수직인 직선이 없다는 것, 셋째 경우에 함께 수직인 직선이 하나이고 그것이 가장 짧은 길을 준다는 것을 증명한다. (1), (3), (4)의 내용이다. 출처는 셋째 경우의 가장 가까운 두 점을 콤팩트성에서 얻는 부분수열로 찾는다. 이 항목은 한 직선을 허수축으로 옮긴 뒤 계산으로 구하고, 가장 짧은 거리의 식도 얻는다. Figure 2.9 는 이상점을 함께 갖는 세로 두 직선이 위로 갈수록 지수함수의 빠르기로 가까워지는 것을 적으며, (3)에서 하한이 0 인 까닭과 같다. Proposition 2.4.4 는 만나지 않는 두 직선 위의 두 점의 거리가 순볼록함수이고 둘째 경우와 셋째 경우가 이 함수가 고유한지로 갈린다는 것이다. 순볼록이라는 것에서도 (4)의 가장 가까운 두 점이 한 쌍뿐이라는 것이 나온다."
  - ref: petrunin-euclidean-plane
    loc: "13 Geometry of the h-plane, A The angle of parallelism, 13.2 Exercise, p.104; 12 Hyperbolic plane, D Axioms, 12.21 Exercise, p.101; 17 Projective model, C Bolyai's construction, 17.15 Advanced exercise, p.145"
    checked: original
    note: "출처의 연습은 서로 다른 두 쌍곡 직선이 ultraparallel 인 것과 함께 수직인 직선이 있는 것이 같은 말임을 보이라는 것이다. (5)이다. 출처는 만나지 않는 두 직선을 parallel 이라 하고, 그 가운데 이상점을 함께 갖는 것을 asymptotically parallel, 나머지를 ultra parallel 이라 한다. 12.21 의 (a)는 둘씩 만나지 않고 어느 둘이든 나머지 하나의 같은 쪽에 있는 세 쌍곡 직선을 그리라는 문제로, 확인 질문 '세 쌍곡 직선이 둘씩 모두 만나지 않으면 셋에 모두 수직인 쌍곡 직선이 있는가?'처럼 만나지 않는 세 직선을 다룬다. 17.15 는 공통수선의 작도를 그림에서 읽어 내고 증명하라는 문제이다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, p.95; Exercises 3.2, 2, p.97"
    checked: original
    note: "출처의 연습은 두 측지선에 함께 수직인 측지선이 있을 때 두 측지선에 대하여 무엇을 말할 수 있는지 묻는다. (2), (3), (5)에 의해 두 직선은 만나지도 않고 이상점을 함께 갖지도 않는다. p.95 의 본문은 이상점에서 만나는 두 직선과 ultraparallel 이라 불리는 나머지를 나눈다."
  - ref: martelli-coxeter-polyhedra
    loc: "1.6. Exercises, Exercise 7, p.6; 1.8. Gram matrix, Figure 2, p.6–7"
    checked: original
    note: "출처는 두 초평면의 단위 법벡터의 곱이, 각 α 로 만나면 −cos α, 이상점을 함께 가지면 −1, 거리 d 로 떨어져 있으면 −cosh d 라고 적는다(반공간의 방향을 다면체 쪽으로 정했을 때이다). (1), (2), (4)에서 β 로 나눈 세 경우와 그 값이다. Exercise 7 은 초평면들이 한 점에서 만나거나, 한 horosphere 에 모두 직교하거나, 한 부분공간에 모두 직교한다는 연습문제이고, 평면의 두 직선에서는 (1)의 세 경우이다."
  - ref: papadopoulos-lobachevsky-trigonometry
    loc: "2 The spherical trigonometric formulae and the sphere model in hyperbolic space, p.4–5"
    checked: original
    note: "출처는 만나지 않는 두 직선을 parallel line 과 hyperparallel line 으로 나눈다. 차례로 (1)의 (ii)와 (iii)의 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 직선과 이상점, 허수축은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 각과 수직은 [[hyperbolic-angle|쌍곡 각]], 정규화된 계수 $n$과 $L_n$, 짝 $\langle n, n' \rangle$은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 것이다. $\operatorname{dist}(u, L)$은 쌍곡 거리를 준 $\mathfrak{H}$에서의 [[distance-to-a-set|점과 집합 사이의 거리]]이다.

**공통수선.** 두 쌍곡 직선 $L$, $L'$에 모두 수직인 쌍곡 직선을 $L$과 $L'$의 **공통수선**(common perpendicular)이라 한다. 두 쌍곡 직선이 **이상점을 함께 갖는다**는 것은 둘 모두의 이상점인 점이 있다는 뜻이다.

$L = L_n$, $L' = L_{n'}$일 때 $\beta(L, L') = |\langle n, n' \rangle|$으로 둔다. 정규화된 계수는 부호만 빼고 직선으로 정해지므로 이 수는 두 직선만으로 정해진다. $L = L'$이면 $\beta(L, L') = 1$이다.

다음이 성립한다. 아래에서 $L$과 $L'$은 **서로 다른** 두 쌍곡 직선이고 $\beta = \beta(L, L')$이다.

1. (**세 경우**) 다음 셋 가운데 정확히 하나가 성립한다.
   - (i) $L$과 $L'$은 한 점에서 만난다. 이것은 $\beta < 1$과 같은 말이다.
   - (ii) $L$과 $L'$은 만나지 않고 이상점을 정확히 하나 함께 갖는다. 이것은 $\beta = 1$과 같은 말이다.
   - (iii) $L$과 $L'$은 만나지도 않고 이상점을 함께 갖지도 않는다. 이것은 $\beta > 1$과 같은 말이다.
2. (만날 때) (i)의 경우 두 직선이 만나는 점에서 이루는 네 각은 $\arccos\beta$가 둘, $\pi - \arccos\beta$가 둘이다. 공통수선은 없다.
3. (**이상점을 함께 가질 때**) (ii)의 경우
   $$
   \{d_{\mathfrak{H}}(u, u') : u \in L,\ u' \in L'\}
   $$
   은 양의 실수 전체의 집합이다. 따라서 그 하한은 $0$이고, $0$은 이 집합의 원소가 아니다. 공통수선은 없다.
4. (**공통수선이 있을 때**) (iii)의 경우 공통수선은 정확히 하나이다. 그것이 $L$, $L'$과 만나는 점을 차례로 $p$, $p'$이라 하면 모든 $u \in L$과 $u' \in L'$에서
   $$
   d_{\mathfrak{H}}(p, p') \le d_{\mathfrak{H}}(u, u')
   $$
   이고, 등호가 성립하는 것은 정확히 $u = p$이고 $u' = p'$일 때이다. 또
   $$
   \cosh d_{\mathfrak{H}}(p, p') = \beta
   $$
   이다.
5. (**공통수선의 판정**) $L$과 $L'$의 공통수선이 있는 것은 정확히 두 직선이 만나지도 않고 이상점을 함께 갖지도 않을 때이다.
6. (**얼마든지 멀어진다**) 모든 실수 $\rho$에 대하여 $\operatorname{dist}(u, L') > \rho$인 $u \in L$이 있다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic lines, ideal points, the imaginary axis, hyperbolic angles and perpendicularity are those of their entries; normalized coefficients $n$, the lines $L_n$ and the pairing $\langle n, n' \rangle$ are those of the entry on the two sides of a hyperbolic line. $\operatorname{dist}(u, L)$ is the distance from a point to a set in $\mathfrak{H}$ with the hyperbolic distance.

**Common perpendicular.** A hyperbolic line perpendicular to both of two hyperbolic lines $L$, $L'$ is called a **common perpendicular** of $L$ and $L'$. Two hyperbolic lines **share an ideal point** if some point is an ideal point of both.

For $L = L_n$ and $L' = L_{n'}$ put $\beta(L, L') = |\langle n, n' \rangle|$. Normalized coefficients are determined by the line up to sign, so this number is determined by the two lines alone. If $L = L'$, then $\beta(L, L') = 1$.

The following hold. Below, $L$ and $L'$ are two **distinct** hyperbolic lines and $\beta = \beta(L, L')$.

1. (**Three cases**) Exactly one of the following holds.
   - (i) $L$ and $L'$ meet in one point. This is equivalent to $\beta < 1$.
   - (ii) $L$ and $L'$ do not meet and share exactly one ideal point. This is equivalent to $\beta = 1$.
   - (iii) $L$ and $L'$ neither meet nor share an ideal point. This is equivalent to $\beta > 1$.
2. (Meeting lines) In case (i), of the four angles the lines form at their common point two are $\arccos\beta$ and two are $\pi - \arccos\beta$. There is no common perpendicular.
3. (**Lines sharing an ideal point**) In case (ii),
   $$
   \{d_{\mathfrak{H}}(u, u') : u \in L,\ u' \in L'\}
   $$
   is the set of all positive real numbers. Hence its infimum is $0$, and $0$ is not an element of it. There is no common perpendicular.
4. (**Lines with a common perpendicular**) In case (iii) there is exactly one common perpendicular. If it meets $L$ and $L'$ at $p$ and $p'$ respectively, then for all $u \in L$ and $u' \in L'$
   $$
   d_{\mathfrak{H}}(p, p') \le d_{\mathfrak{H}}(u, u'),
   $$
   with equality if and only if $u = p$ and $u' = p'$. Moreover
   $$
   \cosh d_{\mathfrak{H}}(p, p') = \beta.
   $$
5. (**When a common perpendicular exists**) $L$ and $L'$ have a common perpendicular if and only if they neither meet nor share an ideal point.
6. (**Arbitrarily far apart**) For every real number $\rho$ there is $u \in L$ with $\operatorname{dist}(u, L') > \rho$.
:::

## 직관

서로 다른 두 쌍곡 직선이 만나지 않는 방식은 두 가지입니다. 하나는 이상점 하나를 향해 한없이 가까워지는 것입니다. 이상점을 $[1 : 0]$으로 옮기면 두 직선은 나란한 두 세로 반직선이 되고, 같은 높이의 두 점은 위로 갈수록 가까워집니다. 다른 하나는 가장 가까운 자리가 한 곳 있고 거기서 양쪽으로 멀어지는 것입니다. 그 가장 가까운 자리를 잇는 직선이 공통수선입니다.

둘째 방식은 원점에서 바깥으로 나란히 놓인 반원들로 떠올릴 수 있습니다. 중심이 원점인 반원 둘은 모두 허수축과 수직이고, 허수축을 따라 잰 간격이 두 직선의 가장 짧은 거리입니다.

수 $\beta$는 세 경우에 모두 뜻이 있습니다. 만나면 각의 코사인이고, 만나지도 않고 이상점을 함께 갖지도 않으면 가장 짧은 거리의 쌍곡코사인입니다. 그 사이의 값 $1$에서는 각도 거리도 $0$인 셈입니다.

## 증명

:::idea
세 경우를 가르는 것은 두 반사의 합성에 관해 이미 증명한 것이다. (ii)에서는 함께 갖는 이상점을 $[1 : 0]$으로, (iii)에서는 $L$을 허수축으로 옮긴다. 허수축에 수직인 직선은 중심이 원점인 반원뿐이므로 공통수선의 반지름을 식으로 구할 수 있다.
:::

:::hint
$L$이 허수축이고 $L'$이 $|z - c| = r$이면 (iii)은 $r < |c|$라는 말이다. $L'$의 점 $x + yi$에서 허수축까지의 거리의 쌍곡사인은 $|x|/y$이다.
:::

:::hint
$r^2x^2 - (c^2 - r^2)y^2$에 $y^2 = r^2 - (x - c)^2$을 넣고 완전제곱을 찾아보라.
:::

:::proof
"직선 (5)"는 [[hyperbolic-line|쌍곡 직선]], "분류 (4)"는 [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]], "두 쪽 (7)"은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], "수선 (4)"는 [[perpendicular-to-a-hyperbolic-line|수선과 직선까지의 거리]], "각의 합 (5)"는 [[angle-sum-of-a-hyperbolic-triangle|쌍곡 삼각형의 각의 합]]의 번호이다. 두 쪽 (1)과 (7)의 (i)에 의해 $\beta$는 잘 정해지고, $L = L'$이면 $\langle n, n \rangle = 1$이므로 $1$이다.

**등거리사상으로 옮겨도 $\beta$는 같다.** $f$가 쌍곡 등거리사상이면 $\beta(f(L), f(L')) = \beta(L, L')$이다. $f$는 $h_B$이거나 $\operatorname{ref}_0 \circ h_B$($B \in SL_2(\mathbb{R})$)이므로([[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (1), (2)) 두 쪽 (6)의 (ii)와 (7)의 (i)에서 나온다.

**1의 증명.** $n$, $n'$이 정규화된 계수이므로 분류 (4)의 $D_1$, $D_2$는 $1$이고 $E = \langle n, n' \rangle$이다. 그러므로 만나는 것은 $\beta < 1$과, 이상점을 함께 갖는 것은 $\beta = 1$과, 둘 다 아닌 것은 $\beta > 1$과 같은 말이다. 만나면 교점은 하나이고(직선 (4)), 이상점 둘을 함께 가지면 직선 (5)의 (ii)에 의해 $L = L'$이므로 함께 갖는 이상점은 하나이다.

**2의 증명.** 두 쪽 (7)의 (ii)에 의해 네 각 가운데 하나는 $\arccos(-\langle n, n' \rangle)$이고, 쌍곡 각의 (8)에 의해 네 각은 이 값과 $\pi$에서 이 값을 뺀 것이 둘씩이다. $\arccos(-y) = \pi - \arccos y$이므로([[inverse-cosine|아크코사인]]의 (3)) 두 값은 $\arccos\beta$와 $\pi - \arccos\beta$이다. 공통수선 $K$가 있으면 $L$과 $L'$은 모두 $K$와 수직인 서로 다른 두 직선이므로 만나지 않는다(각의 합 (5)). 이것은 (i)에 어긋난다.

**3의 증명.** 함께 갖는 이상점을 $P$라 하자. 직선 (6)의 (iii)에 의해 $L$을 허수축으로 보내는 $h_B$가 있고, 그 이상점은 $\jmath(0)$과 $[1 : 0]$이므로 $BP$는 둘 가운데 하나이다. $BP = \jmath(0)$이면 $z$에서의 값이 $-1/z$인 등거리사상을 더 합성한다. 이 사상은 허수축을 허수축으로, $\jmath(0) = [0 : 1]$을 $[1 : 0]$으로 보낸다. 등거리사상은 거리와 수직을 보존하므로(수선 (7)) $L$이 허수축이고 $P = [1 : 0]$이라 해도 된다. 직선 (5)의 (i)에 의해 $L'$은 $0$이 아닌 실수 $x_1$에 대한 $\operatorname{Re} z = x_1$이다.

$L \cap L' = \emptyset$이므로 두 점의 거리는 언제나 양수이다. $s$가 양의 실수이면 $t = |x_1|/(2\sinh(s/2))$로 둘 때 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (6)에 의해
$$
\begin{aligned}
&d_{\mathfrak{H}}(it, x_1 + it) \\
&\quad = 2\operatorname{arsinh}\frac{|x_1|}{2t} = s
\end{aligned}
$$
이다. 수선 (4)에 의해 $L$과 수직인 쌍곡 직선은 $|z| = s$ 꼴이고 $L'$과 수직인 것은 $|z - x_1| = s'$ 꼴이다. 앞의 것의 계수 $(1, 0, -s^2)$은 뒤의 것의 계수 $(1, -2x_1, x_1^2 - s'^2)$의 실수배가 아니므로 둘은 같지 않다(직선 (2)). 따라서 공통수선은 없다.

**4의 증명.** 직선 (6)의 (iii)에 의해 $L$이 허수축이라 해도 된다. $L'$은 이상점 $[1 : 0]$을 갖지 않으므로 $|z - c| = r$($c$는 실수, $r > 0$)이다. $L'$이 허수축과 만나지 않으므로 $t^2 = r^2 - c^2$인 $t > 0$이 없고, 이상점 $\jmath(0)$을 갖지 않으므로 $c - r$도 $c + r$도 $0$이 아니다. 따라서 $r < |c|$이다. $s = \sqrt{c^2 - r^2} > 0$으로 두자.

*공통수선.* 수선 (4)에 의해 $L$과 수직인 쌍곡 직선은 양의 실수 $t$에 대한 $|z| = t$이고, 그 정규화된 계수는 $m = \tfrac{1}{2t}(1, 0, -t^2)$이다. $L'$의 정규화된 계수는 $n' = \tfrac{1}{2r}(1, -2c, s^2)$이고
$$
\langle m, n' \rangle = \frac{t^2 - s^2}{2rt}
$$
이다. 이것이 $0$인 것은 정확히 $t = s$일 때이므로, 다시 수선 (4)에 의해 공통수선은 $|z| = s$ 하나이다. 이것이 허수축과 만나는 점은 $p = is$이다.

*가장 짧은 거리.* $u' = x + yi \in L'$($x$, $y$는 실수)이면 $y^2 = r^2 - (x - c)^2$이고
$$
\begin{aligned}
&r^2x^2 - s^2y^2 \\
&\quad = r^2x^2 + s^2(x^2 - 2cx + s^2) \\
&\quad = c^2x^2 - 2cs^2x + s^4 \\
&\quad = (cx - s^2)^2 \ge 0
\end{aligned}
$$
이다. 그러므로 $|x|/y \ge s/r$이고, 등호는 정확히 $x = s^2/c$일 때 성립한다. 그런 $u'$에서는 $|u'|^2 = x^2 + y^2 = 2cx - s^2 = s^2$이다. 거꾸로 $|u'| = s$이면 $2cx - s^2 = s^2$이므로 $x = s^2/c$이다. 따라서 등호가 성립하는 $u'$은 정확히 $L'$과 $|z| = s$의 교점 $p'$이다. [[axis-and-translation-length|쌍곡형 등거리사상의 축과 이동 길이]]의 (2)에 의해 $\sinh\operatorname{dist}(u', L) = |x|/y$이고 $u'$에서 가장 가까운 $L$의 점은 $i|u'|$ 하나이다. $u \in L$이면
$$
\begin{aligned}
\sinh d_{\mathfrak{H}}(u, u') &\ge \sinh\operatorname{dist}(u', L) \\
&\ge \frac{s}{r}
\end{aligned}
$$
이고, 두 등호가 모두 성립하는 것은 정확히 $u' = p'$이고 $u = i|p'| = is = p$일 때이다. $\sinh$는 순증가이므로 첫 결론이 나온다. 또
$$
\begin{aligned}
\bigl(\cosh d_{\mathfrak{H}}(p, p')\bigr)^2 &= 1 + \frac{s^2}{r^2} \\
&= \frac{c^2}{r^2}
\end{aligned}
$$
이고, $n = (0, 1, 0)$이므로 $\langle n, n' \rangle = -c/r$이다. 따라서 $\cosh d_{\mathfrak{H}}(p, p') = |c|/r = \beta$이다.

**5의 증명.** (1)의 세 경우에 (2), (3), (4)를 쓴다.

**6의 증명.** $L$이 허수축이라 해도 되고 $n' = (a, b, c)$라 하자. $t > 0$이면 두 쪽 (5)에 의해
$$
\begin{aligned}
\sinh\operatorname{dist}(it, L') &= |f_{n'}(it)| \\
&= \Bigl|at + \frac{c}{t}\Bigr|
\end{aligned}
$$
이다. $a$, $c$가 모두 $0$이면 $L'$이 허수축이 되므로 둘 가운데 하나는 $0$이 아니다. $a \ne 0$이면 $t \ge 1$일 때 이 값은 $|a|t - |c|$ 이상이고, $a = 0$이면 $|c|/t$이다. 앞의 경우에는 $t$를 크게, 뒤의 경우에는 $t$를 작게 잡으면 $\sinh|\rho|$보다 크다. $\sinh$는 순증가이므로 $\operatorname{dist}(it, L') > |\rho| \ge \rho$이다.
:::

## 예시와 반례

:::example[가장 짧은 거리의 계산]
$L$을 $|z| = 1$, $L'$을 $|z - 5| = 2$라 합시다. 정규화된 계수는 $\tfrac{1}{2}(1, 0, -1)$과 $\tfrac{1}{4}(1, -10, 21)$이고
$$
\langle n, n' \rangle = -\frac{21}{4} + \frac{1}{4} = -5
$$
이므로 $\beta = 5$입니다. 두 직선은 만나지도 않고 이상점을 함께 갖지도 않으며, 가장 짧은 거리는 $\operatorname{arcosh} 5 = \ln(5 + 2\sqrt{6})$, 약 $2.2924$입니다.
:::

:::example[한쪽에서 가까워지고 다른 쪽에서 멀어지는 두 직선]
$\operatorname{Re} z = 1$과 $|z| = 1$은 이상점 $\jmath(1)$을 함께 갖습니다. 정규화된 계수 $(0, 1, -1)$과 $\tfrac{1}{2}(1, 0, -1)$에서 $\langle n, n' \rangle = 1$입니다. 앞 직선의 점 $1 + ti$에서 $|z| = 1$까지의 거리의 쌍곡사인은 $\tfrac{t}{2}$이므로, $t$가 작아지면 두 직선은 한없이 가까워지고 $t$가 커지면 얼마든지 멀어집니다.
:::

:::counterexample[하한이 0 이지만 만나지 않는 두 직선]
허수축과 $\operatorname{Re} z = 1$에서 $d_{\mathfrak{H}}(it, 1 + it) = 2\operatorname{arsinh}\tfrac{1}{2t}$는 $t$를 키우면 얼마든지 작아집니다. 그러나 두 직선에는 함께 드는 점이 없습니다. 두 닫힌집합 사이의 거리의 하한이 $0$이라고 해서 두 집합이 만나는 것은 아닙니다.
:::

## 확인 질문

:::check[중심이 원점이고 반지름이 1 과 3 인 두 반원의 공통수선과 가장 짧은 거리는?]
허수축은 두 반원과 모두 수직이므로 공통수선입니다. 만나는 점은 $i$와 $3i$이고 거리는 $\ln 3$입니다. 식으로 셈해도 $\langle n, n' \rangle = \tfrac{1}{6}(9 + 1) = \tfrac{5}{3}$이고 $\cosh\ln 3 = \tfrac{1}{2}(3 + \tfrac{1}{3}) = \tfrac{5}{3}$입니다.
:::

:::check[세 쌍곡 직선이 둘씩 모두 만나지 않으면 셋에 모두 수직인 쌍곡 직선이 있는가?]
그렇지 않을 수 있습니다. $\operatorname{Re} z = 0$, $\operatorname{Re} z = 1$, $\operatorname{Re} z = 2$는 둘씩 이상점 $[1 : 0]$을 함께 가지므로 둘의 공통수선조차 없습니다.
:::
