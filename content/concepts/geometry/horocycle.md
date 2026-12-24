---
title: 호로사이클
title_en: Horocycles
aliases: [호로원판, 이상점을 중심으로 하는 호로사이클, horocycle, limit circle, horodisc]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "이상점을 중심으로 하는 호로사이클을 정의하고, 그것이 수평선이거나 실수축에 접하는 유클리드 원에서 접점을 뺀 것임을 보인다. 중심이 같은 호로사이클들이 상반평면을 나누고 서로 일정한 거리를 두며, 호로원판이 커지는 쌍곡 원판들의 합집합이라는 것과 호로사이클을 따라 잰 길이의 식을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, absolute-value, exponential-function, natural-logarithm, extended-complex-plane, moebius-transformation, half-plane-automorphisms, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, distance-to-a-set, curve-on-a-closed-interval, hyperbolic-distance, hyperbolic-isometry, hyperbolic-circles-and-topology, hyperbolic-length, hyperbolic-line, hyperbolic-segments-and-rays, isometries-of-the-half-plane, classification-of-hyperbolic-isometries, hyperbolic-angle, perpendicular-to-a-hyperbolic-line]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "13 Geometry of the h-plane, C Circles, horocycles, and equidistants, p.107"
    checked: original
    note: "출처는 원판 모형에서 단위원에 안쪽으로 접하는 원에서 접점을 뺀 것을 horocycle 이라 하고, 한 점을 지나며 중심이 쌍곡 직선을 따라 한없이 멀어지는 원들의 극한으로 볼 수 있다고 말한다. 같은 자리에서 등거리곡선들의 극한이기도 하다고 적는다. (5)가 뒤의 말을 원판의 합집합으로 증명한 것이다."
  - ref: martelli-geometric-topology
    loc: "2.2.7 Horospheres, Definition 2.2.6, Remark 2.2.7, p.62–63; Proposition 2.2.8, p.63–64; Corollary 2.2.9, p.64"
    checked: original
    note: "출처는 여러 차원에서 이상점 p 를 끝점으로 갖는 모든 직선과 직교하는 연결이고 완비인 초곡면을 p 를 중심으로 하는 horosphere 라 하고, p 를 무한원점으로 보내면 수평인 초평면이 된다고 적는다. 이 항목은 뒤의 말을 정의로 삼았다. 출처의 horoball 은 이 항목의 호로원판이다. 포물형 등거리사상이 중심이 고정점인 호로사이클마다 그것을 자신으로 옮긴다는 것은 Corollary 2.2.9 의 (2)에 있고, (7)의 앞부분이다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, p.93; Example 2, p.93–94; Exercises 3.2, 5, 6, p.98"
    checked: original
    note: "출처는 수평선 v = a 와 v = b 가 두 곡선에 직교하는 측지선을 따라 일정한 거리만큼 떨어져 있다고 말하고 이런 곡선을 horocycle 이라 한다. (4)의 내용이다. 연습 5 는 u축에 접하는 원들이 접점을 이상점으로 갖는 측지선들과 직교한다는 것이고, 연습 6 의 b 는 같은 점에서 접하는 두 원이 일정한 거리를 둔다는 것이다. 출처가 예 2 와 연습 6, 7 에서 다루는 측지적 곡률은 이 항목에서 쓰지 않는다."
  - ref: papadopoulos-lobachevsky-trigonometry
    loc: "3 The horosphere as a model of Euclidean space, p.8–9"
    checked: original
    note: "출처는 로바쳅스키가 horocycle 을 limit circle 이라 불렀다고 적는다."
  - ref: martelli-coxeter-polyhedra
    loc: "1.1. Hyperbolic space, p.3"
    checked: original
    note: "출처는 쌍곡면 모형에서 이상점을 나타내는 벡터 v 마다 ⟨x, v⟩ 가 일정한 점 전체를 horosphere 라 하고, 이것들이 공간을 나누며 저마다 그 이상점으로 가는 모든 측지선과 직교한다고 적는다. (3)과 (4)가 평면에서 닿아 있는 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 직선과 이상점은 [[hyperbolic-line|쌍곡 직선]], 함수 $h_A$는 [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]], $\operatorname{Isom}(\mathfrak{H})$와 등거리사상이 이상점을 보내는 함수 $f_{\partial}$는 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], 포물형 등거리사상은 [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]], 열린 쌍곡 원판은 [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]], 쌍곡 길이 $\ell_{\mathfrak{H}}$는 [[hyperbolic-length|곡선의 쌍곡 길이]]의 것이다. $\jmath(t) = [t : 1]$과 $[1 : 0]$은 [[extended-complex-plane|확장된 복소평면]]의 점이고, 행렬 $A$가 점 $\omega$를 보내는 점 $A\omega$는 [[moebius-transformation|뫼비우스 변환]]의 것이다.

**호로사이클.** $\omega$가 이상점이라 하자. $H \subseteq \mathfrak{H}$가 **$\omega$를 중심으로 하는 호로사이클**(horocycle)이라는 것은, 성분이 실수이고 $\det A > 0$이며 $A\omega = [1 : 0]$인 행렬 $A$와 양의 실수 $c$가 있어
$$
H = \{z \in \mathfrak{H} : \operatorname{Im} h_A(z) = c\}
$$
라는 뜻이다. 이때 $\{z \in \mathfrak{H} : \operatorname{Im} h_A(z) > c\}$를 $H$가 정하는 **호로원판**(horodisc)이라 한다. 호로사이클의 중심은 이상점이고 $\mathfrak{H}$의 점이 아니다.

다음이 성립한다. 아래에서 $\omega$는 이상점이다.

1. (**수평선과 접하는 원**) $A\omega = [1 : 0]$인 $A$가 있고, 위의 집합 전체의 모임은 $A$를 고르는 것과 무관하다. $[1 : 0]$을 중심으로 하는 호로사이클은 정확히 양의 실수 $c$에 대한
   $$
   \{z \in \mathfrak{H} : \operatorname{Im} z = c\}
   $$
   이고 그 호로원판은 $\operatorname{Im} z > c$이다. $t$가 실수일 때 $\jmath(t)$를 중심으로 하는 호로사이클은 정확히 양의 실수 $R$에 대한
   $$
   \{z \in \mathfrak{H} : |z - (t + iR)| = R\}
   $$
   이고 그 호로원판은 $|z - (t + iR)| < R$이다. 호로사이클의 중심과 호로원판은 그 집합만으로 정해진다.
2. (**등거리사상으로 옮기기**) $f \in \operatorname{Isom}(\mathfrak{H})$이고 $H$가 $\omega$를 중심으로 하는 호로사이클이면 $f(H)$는 $f_{\partial}(\omega)$를 중심으로 하는 호로사이클이고, 호로원판의 상은 호로원판이다. 거꾸로 $H$, $H'$이 호로사이클이고 $z \in H$, $z' \in H'$이면 $f(H) = H'$이고 $f(z) = z'$인 $h_B$ 꼴의 $f$가 있다.
3. (점마다 하나) $z \in \mathfrak{H}$이면 $z$를 원소로 갖고 $\omega$를 중심으로 하는 호로사이클은 정확히 하나이다.
4. (**중심으로 가는 직선**) $H$, $H'$이 모두 $\omega$를 중심으로 하는 호로사이클이고, $\omega$를 이상점으로 갖는 쌍곡 직선을 생각하자.
   - (i) 그런 직선은 모두 $H$와 정확히 한 점에서 만난다.
   - (ii) $0$ 이상인 실수 $\rho$가 있어, 그런 직선 $L$이 $H$, $H'$과 만나는 두 점 사이의 거리는 $L$과 관계없이 $\rho$이고, 모든 $z \in H$에서 $\operatorname{dist}(z, H') = \rho$이다. $H = \{\operatorname{Im} z = c\}$, $H' = \{\operatorname{Im} z = c'\}$이면 $\rho = |\ln(c'/c)|$이다.
   - (iii) $L$이 그런 직선이고 $z$에서 $H$와 만난다고 하자. $z$에서 $L$과 수직인 쌍곡 직선은 $H$와 $z$에서만 만나고, 호로원판과 만나지 않는다.
5. (**커지는 원판의 합집합**) $H$가 $\omega$를 중심으로 하는 호로사이클이고 $z \in H$라 하자. $s$가 양의 실수일 때 $z$에서 $\omega$로 가는 쌍곡 반직선 위에서 $z$와의 거리가 $s$인 점을 $o_s$, 중심이 $o_s$이고 반지름이 $s$인 열린 쌍곡 원판을 $D_s$라 하자. $s < s'$이면 $D_s \subseteq D_{s'}$이고, 모든 $D_s$의 합집합은 $H$의 호로원판이다.
6. (**호로사이클을 따라 잰 길이**) $c$가 양의 실수이고 $z$, $w$가 $\operatorname{Im} z = \operatorname{Im} w = c$인 서로 다른 두 점이면, $z$에서 $w$로 가는 유클리드 선분을 따라 잰 쌍곡 길이는 $s = |z - w|/c$이고
   $$
   \sinh\frac{d_{\mathfrak{H}}(z, w)}{2} = \frac{s}{2}
   $$
   이다. 따라서 $d_{\mathfrak{H}}(z, w) < s$이다.
7. (**포물형 등거리사상**) $f$가 $\omega$를 고정하는 포물형 등거리사상이면 $\omega$를 중심으로 하는 모든 호로사이클 $H$에서 $f(H) = H$이다. 거꾸로 $f$가 항등함수가 아닌 $h_B$ 꼴의 등거리사상이고 어떤 호로사이클 $H$에서 $f(H) = H$이면, $f$는 $H$의 중심을 고정하는 포물형이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic lines and ideal points, the functions $h_A$, $\operatorname{Isom}(\mathfrak{H})$ and the map $f_{\partial}$ on ideal points, parabolic isometries, open hyperbolic discs and the hyperbolic length $\ell_{\mathfrak{H}}$ are those of their entries. $\jmath(t) = [t : 1]$ and $[1 : 0]$ are points of the extended complex plane, and $A\omega$ is the point to which the matrix $A$ sends $\omega$.

**Horocycles.** Let $\omega$ be an ideal point. A set $H \subseteq \mathfrak{H}$ is a **horocycle centred at $\omega$** if there are a real matrix $A$ with $\det A > 0$ and $A\omega = [1 : 0]$ and a positive real number $c$ with
$$
H = \{z \in \mathfrak{H} : \operatorname{Im} h_A(z) = c\}.
$$
Then $\{z \in \mathfrak{H} : \operatorname{Im} h_A(z) > c\}$ is called the **horodisc** determined by $H$. The centre of a horocycle is an ideal point and not a point of $\mathfrak{H}$.

The following hold. Below, $\omega$ is an ideal point.

1. (**Horizontal lines and tangent circles**) There is $A$ with $A\omega = [1 : 0]$, and the collection of all the sets above does not depend on the choice of $A$. The horocycles centred at $[1 : 0]$ are exactly the sets
   $$
   \{z \in \mathfrak{H} : \operatorname{Im} z = c\}
   $$
   with $c$ a positive real number, and the horodisc is $\operatorname{Im} z > c$. For real $t$, the horocycles centred at $\jmath(t)$ are exactly the sets
   $$
   \{z \in \mathfrak{H} : |z - (t + iR)| = R\}
   $$
   with $R$ a positive real number, and the horodisc is $|z - (t + iR)| < R$. The centre and the horodisc of a horocycle are determined by the set alone.
2. (**Moving by isometries**) If $f \in \operatorname{Isom}(\mathfrak{H})$ and $H$ is a horocycle centred at $\omega$, then $f(H)$ is a horocycle centred at $f_{\partial}(\omega)$, and the image of the horodisc is the horodisc. Conversely, if $H$ and $H'$ are horocycles, $z \in H$ and $z' \in H'$, there is $f$ of the form $h_B$ with $f(H) = H'$ and $f(z) = z'$.
3. (One through each point) If $z \in \mathfrak{H}$, there is exactly one horocycle centred at $\omega$ that contains $z$.
4. (**Lines toward the centre**) Let $H$ and $H'$ both be horocycles centred at $\omega$, and consider the hyperbolic lines having $\omega$ as an ideal point.
   - (i) Every such line meets $H$ in exactly one point.
   - (ii) There is a real number $\rho \ge 0$ such that the distance between the points where such a line $L$ meets $H$ and $H'$ is $\rho$, whatever $L$ is, and $\operatorname{dist}(z, H') = \rho$ for every $z \in H$. If $H = \{\operatorname{Im} z = c\}$ and $H' = \{\operatorname{Im} z = c'\}$, then $\rho = |\ln(c'/c)|$.
   - (iii) Let $L$ be such a line and let it meet $H$ at $z$. The hyperbolic line perpendicular to $L$ at $z$ meets $H$ only at $z$ and does not meet the horodisc.
5. (**A union of growing discs**) Let $H$ be a horocycle centred at $\omega$ and $z \in H$. For a positive real number $s$ let $o_s$ be the point at distance $s$ from $z$ on the hyperbolic ray from $z$ going to $\omega$, and let $D_s$ be the open hyperbolic disc with centre $o_s$ and radius $s$. If $s < s'$, then $D_s \subseteq D_{s'}$, and the union of all the $D_s$ is the horodisc of $H$.
6. (**Length along a horocycle**) If $c$ is a positive real number and $z$, $w$ are distinct points with $\operatorname{Im} z = \operatorname{Im} w = c$, then the hyperbolic length along the Euclidean segment from $z$ to $w$ is $s = |z - w|/c$, and
   $$
   \sinh\frac{d_{\mathfrak{H}}(z, w)}{2} = \frac{s}{2}.
   $$
   Hence $d_{\mathfrak{H}}(z, w) < s$.
7. (**Parabolic isometries**) If $f$ is a parabolic isometry fixing $\omega$, then $f(H) = H$ for every horocycle $H$ centred at $\omega$. Conversely, if $f$ is an isometry of the form $h_B$ other than the identity and $f(H) = H$ for some horocycle $H$, then $f$ is parabolic and fixes the centre of $H$.
:::

## 직관

원 위의 한 점 $z$를 붙잡아 두고 중심을 $z$에서 점점 멀리 보내 봅시다. 유클리드 평면이라면 원은 점점 펴져서 직선에 가까워집니다. 쌍곡 거리에서는 그렇게 되지 않습니다. 중심이 이상점 $\omega$를 향해 갈 때 원은 직선이 되기 전에 멈추는데, 그 한계의 곡선이 호로사이클입니다. (5)는 이 말을 원판의 합집합으로 적은 것입니다.

$\omega$를 $[1 : 0]$으로 보내면 호로사이클은 수평선이 되어 다루기 쉽습니다. 이 그림에서 $\omega$로 가는 직선은 세로 반직선이고, 수평선은 그것들과 모두 직각으로 만납니다. 원의 반지름이 원과 직각으로 만나는 것과 같은 모양입니다.

수평선 위에서 두 점 사이를 가장 짧게 가려면 수평선을 벗어나 위로 돌아가야 합니다. 위쪽에서는 같은 가로 이동이 덜 들기 때문입니다. (6)은 그 차이를 셈합니다.

## 증명

:::idea
$[1 : 0]$을 고정하는 $h_B$는 $z$에서의 값이 $\alpha z + \beta$($\alpha > 0$)이므로 허수부를 일정한 배로 늘릴 뿐이다. 그래서 정의는 $A$와 무관하고, 모든 물음을 수평선 $\operatorname{Im} z = 1$과 점 $i$의 물음으로 옮길 수 있다.
:::

:::hint
$\jmath(t)$를 $[1 : 0]$으로 보내는 함수로 $z$에서의 값이 $-1/(z - t)$인 것을 쓰고, 그 허수부가 $c$라는 식을 풀어 보라.
:::

:::hint
(5)에서 중심이 $i\exp(s)$이고 반지름이 $s$인 열린 원판의 조건을 $|w|^2 - y < \exp(2s)(y - 1)$로 정리해 보라($y = \operatorname{Im} w$).
:::

:::proof
"전체 (6)"은 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], "직선 (5)"는 [[hyperbolic-line|쌍곡 직선]], "원 (1)"은 [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]], "거리 (5)"는 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 번호이다.

**$[1 : 0]$을 고정하는 행렬.** $B = \begin{pmatrix} p & q \\ r & u \end{pmatrix}$의 성분이 실수이고 $\det B > 0$이며 $B[1 : 0] = [1 : 0]$이면 $[p : r] = [1 : 0]$이므로 $r = 0$이고 $pu > 0$이다. 따라서 $\alpha = p/u > 0$, $\beta = q/u$로 두면 $h_B(z) = \alpha z + \beta$이고 $\operatorname{Im} h_B(z) = \alpha\operatorname{Im} z$이다.

**1의 증명.** $\omega = [1 : 0]$이면 $A = I_2$를, $\omega = \jmath(t)$이면 $A = \begin{pmatrix} 0 & -1 \\ 1 & -t \end{pmatrix}$를 쓴다. 뒤의 것은 $\det A = 1$이고 $A[t : 1] = [-1 : 0] = [1 : 0]$이다. $A'\omega = [1 : 0]$이기도 하면 $B = A'A^{-1}$은 $[1 : 0]$을 고정하므로 어떤 $\alpha > 0$에 대하여 $\operatorname{Im} h_{A'}(z) = \alpha\operatorname{Im} h_A(z)$이다. 그러므로 $\operatorname{Im} h_{A'}(z) = c$는 $\operatorname{Im} h_A(z) = c/\alpha$와 같은 말이고, 등호를 부등호 $>$로 바꾸어도 같다. 따라서 모임은 $A$와 무관하고, 호로원판도 그렇다.

$\omega = [1 : 0]$이면 $h_A(z) = z$이다. $\omega = \jmath(t)$이면 $z - t = x + yi$($x$, $y$는 실수)일 때
$$
\operatorname{Im} h_A(z) = \operatorname{Im}\frac{-1}{x + yi} = \frac{y}{x^2 + y^2}
$$
이다. $R = 1/(2c)$로 두면 이 값이 $c$인 것은 $x^2 + y^2 = 2Ry$, 곧 $x^2 + (y - R)^2 = R^2$인 것과 같고, $c$보다 큰 것은 $x^2 + (y - R)^2 < R^2$인 것과 같다. $c$가 양의 실수 전체를 지나면 $R$도 그렇다.

수평선 $\operatorname{Im} z = c$는 $\mathbb{C}$에서 유계가 아니고 $|z - (t + iR)| = R$인 점들은 유계이므로 앞의 꼴과 뒤의 꼴은 겹치지 않는다. 수평선은 $c$를 정한다. 뒤의 꼴의 집합에서 허수부가 가장 큰 점은 $t + 2Ri$ 하나이므로 집합이 $t$와 $R$를 정한다. 따라서 중심과 호로원판이 집합으로 정해진다.

**2의 증명.** 정의의 $A$, $c$를 쓰자. $f = h_B$이면 $w = h_B(z)$일 때 $h_A(z) = h_{AB^{-1}}(w)$이고 $(AB^{-1})(B\omega) = [1 : 0]$이다. 따라서 $f(H) = \{w \in \mathfrak{H} : \operatorname{Im} h_{AB^{-1}}(w) = c\}$는 $B\omega = f_{\partial}(\omega)$를 중심으로 하는 호로사이클이다. $f = \operatorname{ref}_0$이면 $J = \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$로 $\operatorname{ref}_0 \circ h_A \circ \operatorname{ref}_0 = h_{JAJ}$이고(전체 (2)), $\operatorname{ref}_0$은 허수부를 바꾸지 않으므로 $w = \operatorname{ref}_0(z)$일 때 $\operatorname{Im} h_A(z) = \operatorname{Im} h_{JAJ}(w)$이다. $\det(JAJ) = \det A > 0$이고 $(JAJ)(J\omega) = J[1 : 0] = [1 : 0]$이며 $J\omega = f_{\partial}(\omega)$이다. 모든 등거리사상은 $h_B$이거나 $\operatorname{ref}_0 \circ h_B$이므로 첫 문장이 나온다. 부등호로 적은 집합도 같은 식으로 옮겨진다.

거꾸로 $h_A$로 $H$를 수평선 $\operatorname{Im} w = c$로 옮기고, $z$가 가는 점을 $x + ci$라 하자. $w$에서의 값이 $(w - x)/c$인 사상을 이어 쓰면 $H$는 $\operatorname{Im} w = 1$로, $z$는 $i$로 간다. $H'$과 $z'$에도 같은 일을 하고 뒤의 것의 역함수를 앞의 것에 합성하면 된다.

**3의 증명.** $\operatorname{Im} h_A(z)$가 정하는 $c$ 하나에서만 $z$가 집합에 든다.

**4의 증명.** 등거리사상은 거리와 수직을 보존하므로 (2)에 의해 $\omega = [1 : 0]$, $H = \{\operatorname{Im} z = c\}$, $H' = \{\operatorname{Im} z = c'\}$이라 해도 된다. 직선 (5)의 (i)에 의해 $\omega$를 이상점으로 갖는 쌍곡 직선은 $\operatorname{Re} z = x_0$이고, $H$, $H'$과 만나는 점은 $x_0 + ci$와 $x_0 + c'i$ 하나씩이다. 두 점의 거리는 $|\ln(c'/c)|$이고(거리 (5)), 같은 번호에 의해 $z \in H$, $w \in H'$이면 $|\ln(c'/c)| \le d_{\mathfrak{H}}(z, w)$이다. 따라서 $\operatorname{dist}(z, H')$도 이 값이다. (iii) [[perpendicular-to-a-hyperbolic-line|수선과 직선까지의 거리]]의 (4)에 의해 $x_0 + ci$에서 $L$과 수직인 쌍곡 직선은 $|w - x_0| = c$이다. 그 점 $w$에서 $\operatorname{Im} w \le |w - x_0| = c$이고, 등호는 $\operatorname{Re} w = x_0$일 때, 곧 $w = x_0 + ci$일 때만 성립한다.

**5의 증명.** (2)에 의해 $\omega = [1 : 0]$, $H = \{\operatorname{Im} w = 1\}$, $z = i$라 해도 된다. 등거리사상은 $z$에서 $\omega$로 가는 반직선을 $f(z)$에서 $f_{\partial}(\omega)$로 가는 반직선으로 보내기 때문이다(전체 (6)). 그 반직선은 $t \ge 1$인 $it$ 전체이고 $o_s = i\exp(s)$이다. 원 (1)에 의해 $D_s$는 유클리드 중심이 $i\exp(s)\cosh s$이고 반지름이 $\exp(s)\sinh s$인 열린 원판이다. $w \in \mathfrak{H}$이고 $y = \operatorname{Im} w$이면 $w \in D_s$는
$$
\begin{aligned}
&|w|^2 - 2y\exp(s)\cosh s \\
&\quad + \exp(2s) < 0
\end{aligned}
$$
과 같은 말이고, $2\exp(s)\cosh s = \exp(2s) + 1$이므로
$$
|w|^2 - y < \exp(2s)(y - 1)
$$
과 같은 말이다. $|w|^2 - y \ge y^2 - y = y(y - 1)$이다. $y \le 1$이면 $y < \exp(2s)$이고 $y - 1 \le 0$이므로 $y(y - 1) \ge \exp(2s)(y - 1)$이다. 따라서 이때는 어떤 $D_s$에도 들지 않는다. $y > 1$이면 오른쪽은 $s$에 관해 순증가이고 $\exp(2s)$는 얼마든지 커지므로, $w$는 충분히 큰 $s$에서 $D_s$에 들고, 한 번 들면 더 큰 $s$에서도 든다.

**6의 증명.** $z$에서 $w$로 가는 선분 곡선 $[0, 1] \to \mathbb{R}^2$를 복소수로 적으면 $t$에서의 값이 $z + t(w - z)$이고 허수부는 언제나 $c$이다. [[hyperbolic-length|곡선의 쌍곡 길이]]의 (1)에 의해 쌍곡 길이는 $\int_0^1 |w - z|/c\,dt = s$이다. 거리 (2)에 의해 $\sinh\tfrac{1}{2}d_{\mathfrak{H}}(z, w) = |z - w|/(2c) = s/2$이다. $x > 0$이면 $x < \sinh x$이므로($\sinh x - x$의 도함수 $\cosh x - 1$은 $x > 0$에서 양수이다) $d_{\mathfrak{H}}(z, w) < s$이다.

**7의 증명.** (2)에 의해 $\omega$나 $H$의 중심이 $[1 : 0]$이라 해도 된다. 유형은 켤레를 취해도 그대로이다([[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]]의 (2)). $f$가 $[1 : 0]$을 고정하면 $f(z) = \alpha z + \beta$이고, $B = \tfrac{1}{\sqrt{\alpha}}\begin{pmatrix} \alpha & \beta \\ 0 & 1 \end{pmatrix}$에서 $|\operatorname{tr} B| = \sqrt{\alpha} + 1/\sqrt{\alpha}$이다. 이 값이 $2$인 것은 정확히 $\alpha = 1$일 때이다. $f$가 포물형이면 $\alpha = 1$이므로 $f$는 허수부를 바꾸지 않고, 역함수도 그러하므로 $f(H) = H$이다. 거꾸로 $f(H) = H$이면 (2)와 (1)에 의해 $f_{\partial}$는 $H$의 중심 $[1 : 0]$을 고정하고, $\operatorname{Im} z = c$가 자신으로 가므로 $\alpha = 1$이다. $f$는 항등함수가 아니므로 포물형이다.
:::

## 예시와 반례

:::example[한 호로사이클 위의 세 점]
$|z - i| = 1$은 $\jmath(0)$을 중심으로 하는 호로사이클입니다. $1 + i$, $2i$, $-1 + i$가 그 위에 있습니다. $z$에서의 값이 $-1/z$인 등거리사상으로 옮기면 차례로 $\tfrac{-1 + i}{2}$, $\tfrac{i}{2}$, $\tfrac{1 + i}{2}$가 되어 모두 허수부가 $\tfrac{1}{2}$입니다.
:::

:::example[가로로 걷기와 가장 짧은 길]
$-10 + i$에서 $10 + i$까지 수평선 $\operatorname{Im} z = 1$을 따라가면 쌍곡 길이가 $20$입니다. 두 점의 거리는 $2\operatorname{arsinh} 10$, 약 $5.9964$입니다. 호로사이클을 따라가는 길이 $s$가 커지면 거리는 대략 $2\ln s$로만 늘어납니다.
:::

:::counterexample[호로사이클은 접점을 품지 않는다]
유클리드 원 $|z - i| = 1$의 점 $0$은 $\mathfrak{H}$의 점이 아니므로 호로사이클 $\{z \in \mathfrak{H} : |z - i| = 1\}$에 들지 않습니다. 그래서 이 호로사이클은 유클리드 원 전체가 아니고, $\mathfrak{H}$에서 닫혀 있지만 콤팩트가 아닙니다. 콤팩트인 쌍곡원과는 이 점이 다릅니다.
:::

## 확인 질문

:::check[$\jmath(0)$을 중심으로 하고 반지름이 1 과 2 인 두 호로사이클 사이의 거리는?]
허수축은 $\jmath(0)$을 이상점으로 갖고 두 호로사이클과 $2i$, $4i$에서 만납니다. 따라서 거리는 $\ln 2$입니다. 두 유클리드 원은 $0$에서 접하므로 그림에서는 간격이 좁아지는 것처럼 보이지만, 쌍곡 거리로는 어디서나 $\ln 2$입니다.
:::

:::check[쌍곡형 등거리사상이 자신으로 옮기는 호로사이클이 있는가?]
없습니다. 쌍곡형은 항등함수가 아닌 $h_B$ 꼴이므로, 그런 호로사이클이 있으면 (7)에 의해 포물형이어야 합니다. $z$에서의 값이 $4z$인 사상은 $\operatorname{Im} z = 1$을 $\operatorname{Im} z = 4$로 옮깁니다.
:::
