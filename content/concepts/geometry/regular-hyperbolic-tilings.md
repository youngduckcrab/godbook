---
title: 쌍곡 정다각형의 타일 깔기
title_en: Tilings by Regular Hyperbolic Polygons
aliases: [쌍곡 정다각형, 쌍곡 정n각형, 정다각형 타일 깔기, 슐레플리 기호, regular hyperbolic polygon, regular hyperbolic tiling, Schläfli symbol]
kind: theorem
field: geometry
msc: ["52C20", "51M10", "51F15"]
level: undergrad
summary: "한 점에서 같은 거리에 고르게 놓인 n개의 점을 꼭짓점으로 하는 쌍곡 정n각형을 정의하고, 변의 길이가 모두 같고 각이 모두 같은 쌍곡 볼록 다각형은 이것뿐이며 각이 같으면 서로 합동인 도형임을 증명한다. 1/n + 1/k < 1/2 이면 각이 2π/k 인 쌍곡 정n각형으로 상반평면을 채울 수 있고, 꼭짓점마다 정확히 k개가 모인다."
requires: [set-operations, finite-set, group, subgroup-generated-by-a-subset, orbit-of-an-action, stabilizer-and-fixed-points, order-of-an-element, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, inverse-cosine, roots-of-unity, unit-circle-parametrization, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, hyperbolic-distance, hyperbolic-line, hyperbolic-segments-and-rays, disc-model-of-hyperbolic-distance, isometries-of-the-half-plane, hyperbolic-reflection, products-of-hyperbolic-reflections, elliptic-and-parabolic-isometries, hyperbolic-angle, hyperbolic-law-of-cosines, perpendicular-to-a-hyperbolic-line, hyperbolic-right-triangle, hyperbolic-triangle-examples, sides-of-a-hyperbolic-line, hyperbolically-convex-set, hyperbolic-polygon, angles-of-a-hyperbolic-polygon, circumscribed-circle-of-a-hyperbolic-triangle, hyperbolic-area, area-of-hyperbolic-polygons, discrete-group-of-hyperbolic-isometries, two-hyperbolic-reflections, reflection-polygon, reflection-group-presentation, tiling-by-a-reflection-polygon, hyperbolic-triangle-groups]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.3.3 Regular tessellations, p.85–88; 3.4.7 Coxeter graphs, Exercise 3.4.9, p.94–95"
    checked: original
    note: "출처는 {p, q} 로 꼭짓점마다 q개가 모이는 p각형의 'regular tessellation' 을 나타내고, 구면과 유클리드 평면의 여덟 쌍을 뺀 모든 쌍이 각 2π/q 인 정p각형으로 된 쌍곡평면의 것을 준다고 적는다. Exercise 3.4.9 는 정규 타일 깔기를 그 등거리사상 전체로 나누면 'characteristic simplex' 라는 콕세터 단체가 된다는 연습문제이고, (3)의 쌍곡 삼각형이 이 단체이다. 반례 '부등식의 경계'의 세 쌍은 p.87 에서 유클리드 평면의 것이다. 'dual regular tessellation' 도 출처에 있고 (6)이 그것이다. 이 항목은 'flag' 로 하는 정의를 쓰지 않는다."
  - ref: martelli-coxeter-polyhedra
    loc: "5.2 The Wythoff construction, p.25; 5.6 Regular polyhedra and tessellations, Theorem 39, p.28; Corollary 40, p.28–29; 5.6.2 Regular tessellations, p.30–31, Figure 17, p.31; 5.13 Right-angled hyperbolic polyhedra, Theorem 58, p.46"
    checked: original
    note: "출처는 콕세터 단체 안에 점 하나를 정하고 거기서 면마다 수직으로 그은 반직선으로 만든 도형을 되풀이해 비추어 타일의 경계로 삼는 'Wythoff construction' 으로 정규 타일 깔기를 얻고, 콤팩트한 다각형으로 된 쌍곡평면의 것이 (p − 2)(q − 2) > 4 인 {p, q} 임을 표로 적는다. 뒤집은 기호가 같은 단체에서 나온 쌍대인 타일 깔기를 준다는 것도 적는다. (4)는 꼭짓점의 안정자로 옮긴 삼각형들의 합집합이라는 구체적인 꼴로 같은 것을 증명한다. Figure 17 은 {7, 3} 과 {5, 4} 를 그리고, 예시 '{7, 3} 타일 깔기'와 '직각 오각형'이 이 둘이다. Theorem 58 의 목록은 각이 모두 직각인 정k각형을 k ≥ 5 에서 든다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, p.96–97"
    checked: original
    note: "출처는 꼭지각이 2π/n 인 이등변삼각형 n개를 한 점의 둘레에 놓아 정n각형을 만들고, 밑각이 반지름의 연속함수로 변한다는 것으로 원하는 각을 얻는다. (1)과 (3)의 존재가 같은 구성이다. 출처의 예는 n이 5 이상이고 각의 합이 2π 인 것, 곧 이 항목의 k = n 인 경우이고, 그림은 n = 8 이다."
  - ref: girondo-munoz-triangle-groups
    loc: "1.1 A short history, p.2; Remark 5.3, 식 (7), p.10–11; 6.2 The rigid cases, p.12, 식 (12), p.14"
    checked: original
    note: "Remark 5.3 은 각이 π/2, π/q, π/m 인 삼각형의 타일 깔기가 각 2π/q 인 정m각형으로 된 {m, q} 의 무게중심 세분이라고 적고, 식 (7)로 그 정m각형의 외접원의 반지름, 내접원의 반지름, 변의 길이를 준다. (5)의 세 식이 식 (7)과 같고(출처의 m, q 가 이 항목의 n, k 이다), (3)의 삼각형 나누기가 그 세분이다. 출처는 각이 2π/3 인 정칠각형으로 된 타일 깔기를 {7, 3} 으로 쓰고, 그 칠각형의 외접원과 내접원의 반지름과 변의 길이를 쓴다. 예시 '{7, 3} 타일 깔기'가 같은 타일 깔기를 다룬다. p.14 의 식 (12)는 {5, 4} 의 오각형의 세 길이이고, 예시 '직각 오각형'이 그 타일 깔기이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-24
---

:::statement
쌍곡 볼록 다각형과 볼록한 꼭짓점 열, 첨자의 약속, 꼭짓점과 변, $L_i$, $A_i$, 쌍곡 삼각형의 영역은 [[hyperbolic-polygon|쌍곡 볼록 다각형]], 다각형의 각은 [[angles-of-a-hyperbolic-polygon|쌍곡 볼록 다각형의 각]], 방향 $\operatorname{aim}_O$와 쌍곡 각은 [[hyperbolic-angle|쌍곡 각]], 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 중점은 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], 쌍곡 반사와 $\operatorname{Isom}(\mathfrak{H})$는 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]과 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 것이다. $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]], 쌍곡 넓이는 [[hyperbolic-area|쌍곡 넓이]]의 것이다. $n$은 $3$ 이상인 정수이다.

**쌍곡 정$n$각형.** $O \in \mathfrak{H}$, $R > 0$이고 $\zeta \in \mathbb{T}$라 하자. 정수 $j$에 대하여
$$
\begin{gathered}
d_{\mathfrak{H}}(O, W_j) = R, \\
\operatorname{aim}_O(W_j) = \zeta\exp\Bigl(\frac{2\pi ij}{n}\Bigr)
\end{gathered}
$$
인 점 $W_j$가 정확히 하나 있고 $W_{j+n} = W_j$이다. 아래 (1)에 의해 $W_1, \dots, W_n$은 볼록한 꼭짓점 열이다. 이 열을 꼭짓점으로 하는 쌍곡 볼록 다각형을 **중심**이 $O$이고 **반지름**이 $R$인 **쌍곡 정$n$각형**(regular hyperbolic $n$-gon)이라 한다.

다음이 성립한다.

1. (**쌍곡 정$n$각형의 모양**) $W_1, \dots, W_n$은 볼록한 꼭짓점 열이고, $O$는 그 다각형의 내부에 든다. 변의 길이는 모두 같고 각도 모두 같다. 각을 $2\beta$라 하면 $0 < 2\beta < \dfrac{(n - 2)\pi}{n}$이고
   $$
   \cosh R = \frac{\cos\frac{\pi}{n}\cos\beta}{\sin\frac{\pi}{n}\sin\beta}
   $$
   이다. $R$에 각 $2\beta$를 대응시키는 함수는 순감소이고, 양의 실수 전체에서 열린구간 $\Bigl(0, \dfrac{(n - 2)\pi}{n}\Bigr)$로의 전단사이다.
2. (**변과 각이 정하는 것**) 변의 길이가 모두 같고 각이 모두 같은 쌍곡 볼록 $n$각형은 쌍곡 정$n$각형이다. 그 중심과 반지름은 집합으로서의 다각형만으로 정해진다. 두 쌍곡 정$n$각형의 각이 같으면 하나를 다른 하나로 보내는 $f \in \operatorname{Isom}(\mathfrak{H})$가 있다. 따라서 [[area-of-hyperbolic-polygons|쌍곡 다각형의 넓이]]의 (5)의 (i)에서 말하는 다각형은 모두 쌍곡 정다각형이고, 꼭짓점의 개수와 각을 정하면 등거리사상으로 옮긴 것을 빼고 하나뿐이다.
3. (**삼각형으로 나누기**) $k$가 $3$ 이상인 정수라 하자. 각이 $2\pi/k$인 쌍곡 정$n$각형이 있는 것은 정확히
   $$
   \frac{1}{n} + \frac{1}{k} < \frac{1}{2}
   $$
   일 때이고, 이 부등식은 $(n - 2)(k - 2) > 4$와 같다. $\mathcal{N}$이 그런 정$n$각형이고 중심이 $O$라 하자. $V = W_1$이고 $M$이 $W_1$과 $W_2$의 쌍곡 중점이면, $OMV$는 $O$, $M$, $V$에서의 각이 차례로 $\pi/n$, $\pi/2$, $\pi/k$인 쌍곡 삼각형이다. 그 영역을 $\mathcal{T}$, 반사군을 $\Gamma$, $O$의 안정자를 $\Gamma_O$라 하면 $\Gamma_O$의 원소는 $2n$개이고
   $$
   \begin{aligned}
   \mathcal{N} &= \bigcup_{g \in \Gamma_O} g\mathcal{T}, \\
   \Gamma_O &= \{f \in \operatorname{Isom}(\mathfrak{H}) : \\
   &\qquad f(\mathcal{N}) = \mathcal{N}\}
   \end{aligned}
   $$
   이다. $\Gamma$는 [[hyperbolic-triangle-groups|쌍곡 삼각형군]] $\operatorname{TriGrp}(n, 2, k)$이다.
4. (**타일 깔기**) (3)에서 $\gamma \in \Gamma$에 대한 $\gamma\mathcal{N}$ 전체를 **$\{n, k\}$ 타일 깔기**라 하고, 각각의 $\gamma\mathcal{N}$을 그 **정$n$각형 타일**이라 한다. $\{n, k\}$는 두 정수를 순서대로 적은 기호이고 집합이 아니다.
   - (i) 정$n$각형 타일들은 $\mathfrak{H}$를 덮고, $\mathfrak{H}$의 콤팩트 부분집합과 만나는 것은 유한 개이다.
   - (ii) $\gamma\mathcal{N} = \gamma'\mathcal{N}$인 것은 정확히 $\gamma\Gamma_O = \gamma'\Gamma_O$일 때이다.
   - (iii) 두 정$n$각형 타일은 다음 넷 가운데 정확히 하나를 만족한다. 같다, 만나지 않는다, 둘의 공통인 꼭짓점 하나에서만 만난다, 둘의 공통인 변 하나에서 만난다.
   - (iv) 정$n$각형 타일의 꼭짓점을 원소로 갖는 정$n$각형 타일은 정확히 $k$개이고, 그 점은 그 $k$개 모두의 꼭짓점이다. 정$n$각형 타일의 변의 양 끝이 아닌 점을 원소로 갖는 정$n$각형 타일은 정확히 둘이고, 그 변은 둘의 공통인 변이다.
5. (**크기**) (3)에서
   $$
   \begin{aligned}
   \cosh d_{\mathfrak{H}}(O, V) &= \frac{\cos\frac{\pi}{n}\cos\frac{\pi}{k}}{\sin\frac{\pi}{n}\sin\frac{\pi}{k}}, \\
   \cosh d_{\mathfrak{H}}(M, V) &= \frac{\cos\frac{\pi}{n}}{\sin\frac{\pi}{k}}, \\
   \cosh d_{\mathfrak{H}}(O, M) &= \frac{\cos\frac{\pi}{k}}{\sin\frac{\pi}{n}}
   \end{aligned}
   $$
   이고 변의 길이는 $2d_{\mathfrak{H}}(M, V)$이다. $\mathcal{N}$의 쌍곡 넓이는
   $$
   \frac{(n - 2)(k - 2) - 4}{k}\,\pi
   $$
   이다.
6. (**뒤집은 기호**) (3)에서 $\mathcal{N}^{*} = \bigcup_{u \in \Gamma_V} u\mathcal{T}$는 중심이 $V$이고 각이 $2\pi/n$인 쌍곡 정$k$각형이며, $\gamma\mathcal{N}^{*}$($\gamma \in \Gamma$) 전체는 $\{k, n\}$ 타일 깔기이다. 한쪽의 타일의 중심 전체는 다른 쪽의 타일의 꼭짓점 전체와 같다.
:::

:::english
Convex hyperbolic polygons, convex vertex sequences, the index convention, vertices and edges, $L_i$, $A_i$, and the region of a hyperbolic triangle are those of the entry on convex hyperbolic polygons. The angles of a polygon, the direction $\operatorname{aim}_O$ and hyperbolic angles, the hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic midpoints, hyperbolic reflections, $\operatorname{Isom}(\mathfrak{H})$ and $\mathbb{T}$ are those of their entries. Let $n$ be an integer with $n \ge 3$.

**Regular hyperbolic $n$-gons.** Let $O \in \mathfrak{H}$, $R > 0$ and $\zeta \in \mathbb{T}$. For every integer $j$ there is exactly one point $W_j$ with
$$
\begin{gathered}
d_{\mathfrak{H}}(O, W_j) = R, \\
\operatorname{aim}_O(W_j) = \zeta\exp\Bigl(\frac{2\pi ij}{n}\Bigr),
\end{gathered}
$$
and $W_{j+n} = W_j$. By (1) below, $W_1, \dots, W_n$ is a convex vertex sequence. The convex hyperbolic polygon with these vertices is called the **regular hyperbolic $n$-gon** with **center** $O$ and **radius** $R$.

The following hold.

1. (**The shape of a regular hyperbolic $n$-gon**) $W_1, \dots, W_n$ is a convex vertex sequence, and $O$ lies in the interior of its polygon. All edges have the same length and all angles are equal. If the angle is $2\beta$, then $0 < 2\beta < \dfrac{(n - 2)\pi}{n}$ and
   $$
   \cosh R = \frac{\cos\frac{\pi}{n}\cos\beta}{\sin\frac{\pi}{n}\sin\beta}.
   $$
   The function assigning the angle $2\beta$ to $R$ is strictly decreasing and is a bijection from the set of positive real numbers to the open interval $\Bigl(0, \dfrac{(n - 2)\pi}{n}\Bigr)$.
2. (**What edges and angles determine**) A convex hyperbolic $n$-gon all of whose edges have the same length and all of whose angles are equal is a regular hyperbolic $n$-gon. Its center and radius are determined by the polygon as a set. If two regular hyperbolic $n$-gons have the same angle, there is $f \in \operatorname{Isom}(\mathfrak{H})$ taking one to the other. Hence the polygons in (5)(i) of the entry on areas of hyperbolic polygons are all regular hyperbolic polygons, and each is unique up to isometry once the number of vertices and the angle are fixed.
3. (**Division into triangles**) Let $k$ be an integer with $k \ge 3$. There is a regular hyperbolic $n$-gon with angle $2\pi/k$ if and only if
   $$
   \frac{1}{n} + \frac{1}{k} < \frac{1}{2},
   $$
   and this inequality is equivalent to $(n - 2)(k - 2) > 4$. Let $\mathcal{N}$ be such an $n$-gon and let $O$ be its center. If $V = W_1$ and $M$ is the hyperbolic midpoint of $W_1$ and $W_2$, then $OMV$ is a hyperbolic triangle whose angles at $O$, $M$, $V$ are $\pi/n$, $\pi/2$, $\pi/k$, respectively. Let $\mathcal{T}$ be its region, $\Gamma$ its reflection group and $\Gamma_O$ the stabilizer of $O$. Then $\Gamma_O$ has $2n$ elements and
   $$
   \begin{aligned}
   \mathcal{N} &= \bigcup_{g \in \Gamma_O} g\mathcal{T}, \\
   \Gamma_O &= \{f \in \operatorname{Isom}(\mathfrak{H}) : \\
   &\qquad f(\mathcal{N}) = \mathcal{N}\}.
   \end{aligned}
   $$
   The group $\Gamma$ is the hyperbolic triangle group $\operatorname{TriGrp}(n, 2, k)$.
4. (**The tiling**) In (3), the collection of all $\gamma\mathcal{N}$ with $\gamma \in \Gamma$ is called the **$\{n, k\}$ tiling**, and each $\gamma\mathcal{N}$ is called an **$n$-gonal tile** of it. Here $\{n, k\}$ is a symbol listing two integers in order, not a set.
   - (i) The $n$-gonal tiles cover $\mathfrak{H}$, and only finitely many of them meet a given compact subset of $\mathfrak{H}$.
   - (ii) $\gamma\mathcal{N} = \gamma'\mathcal{N}$ if and only if $\gamma\Gamma_O = \gamma'\Gamma_O$.
   - (iii) Two $n$-gonal tiles satisfy exactly one of the following four. They are equal; they do not meet; they meet only in one common vertex; they meet in one common edge.
   - (iv) Exactly $k$ of the $n$-gonal tiles contain a given vertex of an $n$-gonal tile, and that point is a vertex of all $k$ of them. A point of an edge of an $n$-gonal tile that is not an endpoint of the edge lies in exactly two $n$-gonal tiles, and that edge is a common edge of the two.
5. (**Size**) In (3) we have
   $$
   \begin{aligned}
   \cosh d_{\mathfrak{H}}(O, V) &= \frac{\cos\frac{\pi}{n}\cos\frac{\pi}{k}}{\sin\frac{\pi}{n}\sin\frac{\pi}{k}}, \\
   \cosh d_{\mathfrak{H}}(M, V) &= \frac{\cos\frac{\pi}{n}}{\sin\frac{\pi}{k}}, \\
   \cosh d_{\mathfrak{H}}(O, M) &= \frac{\cos\frac{\pi}{k}}{\sin\frac{\pi}{n}},
   \end{aligned}
   $$
   and the edges have length $2d_{\mathfrak{H}}(M, V)$. The hyperbolic area of $\mathcal{N}$ is
   $$
   \frac{(n - 2)(k - 2) - 4}{k}\,\pi.
   $$
6. (**The reversed symbol**) In (3), $\mathcal{N}^{*} = \bigcup_{u \in \Gamma_V} u\mathcal{T}$ is a regular hyperbolic $k$-gon with center $V$ and angle $2\pi/n$, and the collection of all $\gamma\mathcal{N}^{*}$ ($\gamma \in \Gamma$) is the $\{k, n\}$ tiling. The set of all centers of the tiles of either one equals the set of all vertices of the tiles of the other.
:::

## 직관

정$n$각형을 한 점의 둘레에 $k$개 모아 붙이려면 각이 $2\pi/k$여야 합니다. 유클리드 평면에서는 정$n$각형의 각이 $n$만으로 정해지므로 맞는 것이 정삼각형 여섯, 정사각형 넷, 정육각형 셋뿐입니다. 쌍곡에서는 정$n$각형을 키우면 각이 줄어듭니다. 아주 작을 때는 유클리드 정$n$각형의 각에 가깝고, 키울수록 $0$에 가까워집니다. 그래서 유클리드의 각보다 작기만 하면 원하는 각을 갖는 크기가 꼭 하나 있습니다. 각이 $2\pi/k$인 크기가 있는지를 묻는 것이 (3)의 부등식입니다.

각이 맞는다고 평면 전체가 채워지는지는 다른 물음입니다. 한 점의 둘레는 채워져도 붙여 나가다가 어긋날 수 있을지 모릅니다. 이 항목은 붙여 나가지 않습니다. 정$n$각형을 중심과 변의 중점과 꼭짓점을 잇는 직각삼각형 $2n$개로 쪼개면, 그 삼각형의 각은 $\pi/n$, $\pi/2$, $\pi/k$로 모두 $\pi$를 정수로 나눈 값입니다. 이 작은 삼각형의 사본들이 평면을 채운다는 것은 이미 증명했습니다. 남은 일은 작은 삼각형들을 $2n$개씩 묶어 정$n$각형으로 다시 보는 것입니다.

묶는 기준은 정$n$각형의 중심입니다. 같은 중심의 둘레에 모인 삼각형끼리 한 묶음이 됩니다. 꼭짓점 $V$의 둘레에 모인 것끼리 묶으면 이번에는 정$k$각형이 나옵니다. (6)이 이 말이고, 같은 삼각형들을 두 가지로 묶은 것이 $\{n, k\}$와 $\{k, n\}$입니다.

:::figure{name="regular-hyperbolic-tilings" alt="원판 안을 채운 칠각형 타일. 가운데 칠각형은 직각삼각형 열네 개로 나뉘어 있고, 꼭짓점마다 칠각형 셋이 모인다. 타일은 원판의 가장자리로 갈수록 작게 보인다."}
$\{7, 3\}$ 타일 깔기를 상반평면이 아니라 원판 모형에 옮겨 그렸습니다. 가장자리에 가까운 타일은 끝없이 이어지므로 일부만 그렸습니다. 가장자리로 갈수록 작아 보이지만 쌍곡 거리로는 모두 크기가 같습니다. 가운데 칠각형에는 (3)의 직각삼각형 $14$개를 나누어 그렸고, 나머지 타일의 두 색은 알아보기 쉽게 칠한 것일 뿐입니다.
:::

## 증명

:::idea
(1)은 이등변삼각형을 반으로 나눈 직각삼각형의 식으로 한 변의 직선 너머에 다른 꼭짓점이 없음을 보인다. (2)는 꼭짓점을 하나씩 밀어 주는 등거리사상을 만들고, 그 위수가 유한하므로 고정점이 있다는 것에서 중심을 얻는다. (4)는 두 정다각형 타일의 공통인 점을 작은 삼각형의 한 점 $y$로 옮긴 뒤, $y$의 안정자의 원소가 $\Gamma_O$에 들지 않는다는 데서 $y$의 자리를 좁힌다.
:::

:::hint
(1)에서 $M_j$를 변의 중점이라 하자. $O$에서 거리가 $R$인 점이 변의 직선 너머에 있으면 $O$에서 본 $M_j$와의 각은 얼마 이하인가?
:::

:::hint
(4)에서 $x = g(y) = wg'(y')$이고 $y$, $y' \in \mathcal{T}$, $g$, $g' \in \Gamma_O$, $w \notin \Gamma_O$라 하자. $y = y'$인 까닭은 무엇이고, $g^{-1}wg'$은 무엇을 고정하는가?
:::

:::proof
$d_{\mathfrak{H}}$를 $d$로 줄이고 $\varphi = \pi/n$으로 둔다. $0 < \varphi \le \pi/3$이다. "타일 (3)"은 [[tiling-by-a-reflection-polygon|반사 다각형의 타일 깔기]], "다각형 (1)"은 [[hyperbolic-polygon|쌍곡 볼록 다각형]], "직각삼각형 (2)"는 [[hyperbolic-right-triangle|쌍곡 직각삼각형]], "각 (5)"는 [[hyperbolic-angle|쌍곡 각]]의 번호이다.

방향이 주어지면 $O$에서 시작하는 쌍곡 반직선이 하나로 정해지고([[disc-model-of-hyperbolic-distance|원판 모형]]의 (7)), 그 위에서 $O$까지의 거리가 $R$인 점은 정확히 하나이다([[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (4)). 따라서 $W_j$는 정확히 하나 있다. $\exp(2\pi ij/n)$은 $j$를 법 $n$으로 합동인 수로 바꾸어도 같으므로 $W_{j+n} = W_j$이고, $W_1, \dots, W_n$은 방향이 서로 다르므로 서로 다르다.

**1의 증명.** *이등변삼각형.* $j$가 정수라 하자. 각의 정의에 의해 $\cos\angle_O(W_j, W_{j+1}) = \cos 2\varphi$이고 $0 < 2\varphi < \pi$이므로 이 각은 $2\varphi$이다. 각 (2)의 (iii)에 의해 $OW_jW_{j+1}$은 쌍곡 삼각형이고, $O$에서 나가는 두 변의 길이는 $R$이다. 두 변과 끼인 각이 $j$와 무관하므로 $d(W_j, W_{j+1})$과 $W_j$, $W_{j+1}$에서의 각도 $j$와 무관하고, 뒤의 두 각은 서로 같다([[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]]의 (1), (2), (5)). 이 각을 $\beta$라 하자. $M_j$를 $W_j$와 $W_{j+1}$의 쌍곡 중점이라 하면 직각삼각형 (6)에 의해 $OW_jM_j$와 $OW_{j+1}M_j$는 $M_j$에서 직각이고
$$
\angle_O(W_j, M_j) = \angle_O(M_j, W_{j+1}) = \varphi
$$
이며, $\cosh R$는 진술의 식과 같다. 각 (5)에 의해 $W_j$의 방향과 각 $\varphi$를 이루는 방향은 $\zeta\exp(i(2j \pm 1)\varphi)$ 둘이고, $W_{j+1}$에 대해서는 $\zeta\exp(i(2j + 1)\varphi)$, $\zeta\exp(i(2j + 3)\varphi)$ 둘이다. $n \ge 3$이면 $\exp(4i\varphi) \ne 1$이므로 공통인 것은 하나이고
$$
\operatorname{aim}_O(M_j) = \zeta\exp(i(2j + 1)\varphi)
$$
이다.

*변의 직선 너머의 점.* $W_j$와 $W_{j+1}$을 지나는 쌍곡 직선을 $L_j$라 하자. $M_j \in L_j$이고 $O \notin L_j$이다. $L_j$의 열린 쪽 가운데 $O$를 원소로 갖는 것을 $A_j$라 하자. $d(O, X) = R$이고 $X \notin A_j$이면
$$
\cos\angle_O(M_j, X) \ge \cos\varphi
$$
임을 보이자. 이것을 부등식 (가)라 한다. $X \in L_j$이면 $u = X$로 두고, $X \notin L_j$이면 $X$와 $O$는 $L_j$의 다른 쪽에 있으므로 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 (3)의 (ii)에 의해 $[O, X]_{\mathfrak{H}}$가 $L_j$와 만나는 점을 $u$로 둔다. $u \ne O$이고 $u$는 $O$에서 $X$를 향한 쌍곡 반직선에 들며 $d(O, u) \le R$이다. $u = M_j$이면 $\angle_O(M_j, X) = 0$이고 (가)가 성립한다. $u \ne M_j$라 하자. $O$, $M_j$를 지나는 쌍곡 직선은 $L_j$와 $M_j$에서만 만나므로 $OM_ju$는 쌍곡 삼각형이고, 두 직선이 $M_j$에서 수직이므로(각 (8)) $M_j$에서 직각이다. 직각삼각형 (2)를 $OM_ju$와 $OM_jW_j$에 쓰면, $\tanh$가 순증가이므로([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (3))
$$
\begin{aligned}
&\cos\angle_O(M_j, X) = \frac{\tanh d(O, M_j)}{\tanh d(O, u)} \\
&\quad \ge \frac{\tanh d(O, M_j)}{\tanh R} = \cos\varphi
\end{aligned}
$$
이다.

*볼록한 꼭짓점 열이다.* $2 \le s \le n - 1$이면 각의 정의에 의해
$$
\begin{aligned}
&\cos\angle_O(M_j, W_{j+s}) \\
&\quad = \cos((2s - 1)\varphi)
\end{aligned}
$$
이다. $3\varphi \le (2s - 1)\varphi \le 2\pi - 3\varphi$이고 $\cos$는 $[0, \pi]$에서 순감소이며 $\cos(2\pi - t) = \cos t$이므로 이 값은 $\cos 3\varphi$ 이하이고, 따라서 $\cos\varphi$보다 작다. (가)에 의해 $W_{j+s} \in A_j$이다. 그러므로 $W_j$, $W_{j+1}$이 아닌 $n - 2$개의 꼭짓점은 모두 $A_j$에 든다. $W_1, \dots, W_n$은 볼록한 꼭짓점 열이고, $A_j$는 다각형의 $A_j$이다. $O$는 모든 $A_j$에 들므로 다각형 (2)에 의해 내부에 든다.

*각.* 변의 길이가 모두 같다는 것은 앞에서 보았다. $O$는 다각형의 점이고 $W_j$가 아니므로 [[angles-of-a-hyperbolic-polygon|쌍곡 볼록 다각형의 각]]의 (3)의 (i)에 의해 $W_j$의 각은
$$
\angle_{W_j}(W_{j-1}, O) + \angle_{W_j}(O, W_{j+1}) = 2\beta
$$
이다. [[hyperbolic-triangle-examples|쌍곡 삼각형의 예]]의 (2)를 꼭지각 $2\varphi$에 쓰면, $R$에 $\beta$를 대응시키는 함수는 순감소이고 양의 실수 전체에서 $\Bigl(0, \dfrac{\pi - 2\varphi}{2}\Bigr)$로의 전단사이다. 양 끝에 $2$를 곱하면 $0$과 $\dfrac{(n - 2)\pi}{n}$이다.

**2의 증명.** $Q_1, \dots, Q_n$이 볼록한 꼭짓점 열이고 $L_i$, $A_i$가 그 직선과 열린 쪽이며, 다각형 $\mathcal{Q}$의 변의 길이가 모두 $s$, 각이 모두 $\theta$라 하자. 첨자는 법 $n$으로 읽는다.

*꼭짓점을 하나씩 미는 등거리사상.* $d(Q_1, Q_2) = d(Q_2, Q_3) = s$이므로 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (5)의 (i)에 의해 $Q_1$을 $Q_2$로, $Q_2$를 $Q_3$으로 보내는 등거리사상이 정확히 둘 있다. 하나를 $f_1$이라 하면 다른 하나는 $\operatorname{Ref}_{L_2} \circ f_1$이다. $\operatorname{Ref}_{L_2}$는 $L_2$의 두 쪽을 맞바꾸므로([[perpendicular-to-a-hyperbolic-line|수선과 직선까지의 거리]]의 (3)) 둘 가운데 정확히 하나가 $A_1$을 $A_2$로 보낸다. 그것을 $f$라 하자.

모든 $i \ge 1$에서
$$
\begin{gathered}
f(Q_i) = Q_{i+1}, \quad f(Q_{i+1}) = Q_{i+2}, \\
f(A_i) = A_{i+1}
\end{gathered}
$$
임을 귀납으로 보이자. $i = 1$이면 $f$를 고른 방법이다. $i$에서 성립한다고 하자. $n \ge 3$이므로 $Q_{i+2} \in A_i$이고 $f(Q_{i+2}) \in A_{i+1}$이다. $Q_{i+3}$도 $Q_{i+1}$, $Q_{i+2}$와 다르므로 $A_{i+1}$에 든다. 또
$$
\begin{aligned}
&\angle_{Q_{i+2}}(Q_{i+1}, f(Q_{i+2})) \\
&\quad = \angle_{Q_{i+1}}(Q_i, Q_{i+2}) = \theta \\
&\quad = \angle_{Q_{i+2}}(Q_{i+1}, Q_{i+3})
\end{aligned}
$$
이다. 각 (5)와 쌍곡 직선의 두 쪽의 (4)에 의해, $Q_{i+2}$에서 시작하고 $Q_{i+1}$을 향한 반직선과 각 $\theta$를 이루는 두 쌍곡 반직선은 $L_{i+1}$의 서로 다른 쪽에 있다. $f(Q_{i+2})$와 $Q_{i+3}$은 같은 쪽에 있으므로 한 반직선에 들고, $Q_{i+2}$까지의 거리가 모두 $s$이므로 같다. 따라서 $f(Q_{i+2}) = Q_{i+3}$이다. $f(L_{i+1}) = L_{i+2}$이고 $f(A_{i+1})$은 $L_{i+2}$의 한 열린 쪽이다. $Q_i \in A_{i+1}$이므로 이 쪽은 $f(Q_i) = Q_{i+1}$을 원소로 갖는데, $Q_{i+1} \in A_{i+2}$이므로 $f(A_{i+1}) = A_{i+2}$이다.

*중심.* $f^n$은 모든 $Q_i$를 고정한다. 세 꼭짓점을 지나는 쌍곡 직선은 없으므로(다각형 (3)의 (iv)) 쌍곡 등거리사상 전체의 (5)의 (iii)에 의해 $f^n = 1$이다. $f$의 거듭제곱 전체는 유한군이므로 이산적으로 작용하고, [[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]]의 (6)에 의해 $f(O) = O$인 $O \in \mathfrak{H}$가 있다. $f$가 $\overline{h}_M$ 꼴이면 [[products-of-hyperbolic-reflections|등거리사상은 반사 셋 이하의 합성이다]]의 (3)의 (i)에 의해 $f$는 쌍곡 반사이고 $f^2 = 1$이므로 $Q_3 = Q_1$이 되어 어긋난다. 따라서 $f$는 $h_A$ 꼴이다. $\lambda = f'(O)$라 하면 $f \ne 1$이므로 [[elliptic-and-parabolic-isometries|타원형과 포물형 등거리사상]]의 (2)와 (1)에 의해 $f$는 타원형이고 $\operatorname{Cay}_O(f(z)) = \lambda\operatorname{Cay}_O(z)$이며, 같은 항목의 (4)에 의해 $\lambda^n = 1$이다. $f(Q_i) = Q_{i+1} \ne Q_i$이므로 $O \ne Q_i$이다. 그러므로 $R = d(O, Q_1)$이라 하면 모든 $t$에서
$$
\begin{gathered}
d(O, Q_{1+t}) = R, \\
\operatorname{aim}_O(Q_{1+t}) = \lambda^t\operatorname{aim}_O(Q_1)
\end{gathered}
$$
이다. $Q_1, \dots, Q_n$은 서로 다르므로 $\lambda^0, \dots, \lambda^{n-1}$은 서로 다르고, $n$개의 [[roots-of-unity|1 의 n제곱근]] 전부이다. $\zeta = \operatorname{aim}_O(Q_1)$로 정한 $W_j$들에 대하여 $\{Q_1, \dots, Q_n\} = \{W_1, \dots, W_n\}$이다. 다각형 (1)에 의해 두 다각형은 같은 집합의 쌍곡 볼록 껍질이므로 $\mathcal{Q}$는 중심이 $O$이고 반지름이 $R$인 쌍곡 정$n$각형이다.

*집합이 정한다.* 꼭짓점은 집합 $\mathcal{Q}$만으로 정해지고(다각형 (4)), 중심은 모든 꼭짓점까지의 거리가 같은 점이다. 그런 점은 세 꼭짓점이 이루는 쌍곡 삼각형의 두 쌍곡 수직이등분선에 들고, 이 둘은 서로 다른 쌍곡 직선이므로([[circumscribed-circle-of-a-hyperbolic-triangle|쌍곡 삼각형의 외접원]]의 (2)) 많아야 하나이다. 따라서 중심과 반지름도 정해진다.

*각이 같을 때.* 각이 같은 두 쌍곡 정$n$각형의 중심을 $O$, $O'$, 첫 꼭짓점을 $W_1$, $W_1'$이라 하자. (1)에 의해 두 반지름은 같다. 쌍곡 등거리사상 전체의 (5)의 (i)에 의해 $h(O) = O'$이고 $h(W_1) = W_1'$인 $h_A$ 꼴의 $h$가 있다. 각 (3)에 의해 $\operatorname{aim}_{O'}(h(X))$와 $\operatorname{aim}_O(X)$의 비는 $X$와 무관하므로 $h(W_j) = W_j'$이고, 다각형 (8)에 의해 $h$는 한 다각형을 다른 다각형으로 보낸다.

**3의 증명.** *부등식.* (1)에 의해 각이 $2\pi/k$인 쌍곡 정$n$각형이 있는 것은 $\dfrac{2}{k} < 1 - \dfrac{2}{n}$인 것이고, $2$로 나누면 적은 부등식이다. 여기에 $2nk$를 곱하면 $2k + 2n < nk$이고, 이것은 $(n - 2)(k - 2) > 4$와 같다.

*삼각형.* (1)의 증명에서 $M = M_1$이고 $\beta = \pi/k$이다. $OMV$는 $M$에서 직각이고 $O$에서의 각은 $\varphi = \pi/n$이다. $M$은 $V = W_1$에서 $W_2$를 향한 쌍곡 반직선에 들므로 $V$에서의 각은 $\angle_V(O, W_2) = \beta = \pi/k$이다. $\tfrac{1}{n} + \tfrac{1}{2} + \tfrac{1}{k} < 1$이므로 [[reflection-polygon|거울 반평면 열과 반사 다각형]]의 (6)에 의해 $\mathcal{T}$는 반사 다각형이고, 쌍곡 삼각형군의 정의에 의해 그 반사군이 $\operatorname{TriGrp}(n, 2, k)$이다. $O$와 $M$, $O$와 $V$, $M$과 $V$를 지나는 쌍곡 직선에 대한 쌍곡 반사를 차례로 $a$, $b$, $c$, 이 세 직선을 $L_a$, $L_b$, $L_c$라 하고, $\mathcal{T}$를 정하는 열린 쌍곡 반평면을 $A_a$, $A_b$, $A_c$, 닫힌 것을 $\overline{A_a}$, $\overline{A_b}$, $\overline{A_c}$라 하자. $L_c$는 $\mathcal{N}$의 변 $[W_1, W_2]_{\mathfrak{H}}$의 직선 $L_1$이고, $A_c$와 (1)의 $A_1$은 모두 $O$를 원소로 갖는 쪽이므로 같다. 특히 $\mathcal{N} \subseteq \overline{A_c}$이다. 타일 (4)에 의해 $\Gamma_O = \langle \{a, b\} \rangle$이고 원소는 $2n$개이다.

*$\Gamma_O$는 $\mathcal{N}$을 지킨다.* $V$의 방향을 $\eta$라 하면 $W_j$의 방향은 $\eta\exp(2i(j - 1)\varphi)$, $M$의 방향은 $\eta\exp(i\varphi)$이다. [[two-hyperbolic-reflections|두 쌍곡 반사가 생성하는 군]]의 (1)에 의해 $b(W_j)$의 방향은
$$
\begin{aligned}
&\eta^2\,\overline{\eta\exp(2i(j - 1)\varphi)} \\
&\quad = \eta\exp(2i(1 - j)\varphi)
\end{aligned}
$$
이고, $a(W_j)$의 방향은 여기에 $\exp(2i\varphi)$를 곱한 것이다. $a$와 $b$는 $O$까지의 거리를 지키므로
$$
b(W_j) = W_{2-j}, \quad a(W_j) = W_{3-j}
$$
이다. 이 두 등식을 (나)라 한다. 따라서 $\Gamma_O$의 원소는 꼭짓점의 집합을 자신으로 보내고, 쌍곡 볼록 껍질 $\mathcal{N}$도 자신으로 보낸다. (나)에서 $ab(W_j) = W_{j+1}$이므로 모든 정수 $t$에서 $(ab)^t$은 $V = W_1$을 $W_{1+t}$로, $[W_1, W_2]_{\mathfrak{H}}$를 $[W_{1+t}, W_{2+t}]_{\mathfrak{H}}$로 보낸다. 따라서 $\mathcal{N}$의 꼭짓점은 $g \in \Gamma_O$에 대한 $g(V)$ 전부이고, 변은 $g[W_1, W_2]_{\mathfrak{H}}$ 전부이다.

*합집합.* $O$, $M$, $V \in \mathcal{N}$이고 $\mathcal{T}$는 이 세 점의 쌍곡 볼록 껍질이므로 $\mathcal{T} \subseteq \mathcal{N}$이고, $g \in \Gamma_O$이면 $g\mathcal{T} \subseteq \mathcal{N}$이다. 거꾸로 $x \in \mathcal{N}$이라 하자. $A_a$, $A_b$는 거울 반평면 열의 일부이므로 둘만으로도 거울 반평면 열이고 그 반사군은 $\Gamma_O$이다. 이 열에 타일 (2)의 (i)을 쓰면 $g^{-1}(x) \in \overline{A_a} \cap \overline{A_b}$인 $g \in \Gamma_O$가 있다. $g^{-1}(x) \in \mathcal{N} \subseteq \overline{A_c}$이므로 $g^{-1}(x) \in \mathcal{T}$이다.

*$\mathcal{N}$을 지키는 등거리사상.* $f(\mathcal{N}) = \mathcal{N}$이라 하자. (2)에 의해 $f(O) = O$이고, 다각형 (4)와 (8)에 의해 $f$는 꼭짓점을 꼭짓점으로, 변으로 이어진 두 꼭짓점을 그런 두 꼭짓점으로 보낸다. $f(W_1) = W_i$이면 $f(W_2)$는 $W_{i-1}$이거나 $W_{i+1}$이므로 순서쌍 $(f(W_1), f(W_2))$는 많아야 $2n$가지이다. $O$, $W_1$, $W_2$를 지나는 쌍곡 직선은 없으므로 $f$는 이 순서쌍으로 정해진다. 따라서 그런 $f$는 많아야 $2n$개이고, $\Gamma_O$의 원소 $2n$개가 모두 그런 $f$이므로 그것이 전부이다.

**4의 증명.** (i) $\mathcal{T} \subseteq \mathcal{N}$이므로 덮는다는 것은 타일 (2)의 (i)이다. $K$가 콤팩트이고 $\gamma\mathcal{N} \cap K \ne \emptyset$이면 어떤 $g \in \Gamma_O$에서 $\gamma g\mathcal{T} \cap K \ne \emptyset$이다. 타일 (2)의 (iii)에 의해 이런 $\gamma g$는 유한 개이고 $\gamma g\mathcal{N} = \gamma\mathcal{N}$이므로 이런 $\gamma\mathcal{N}$도 유한 개이다.

(ii) $\gamma\mathcal{N} = \gamma'\mathcal{N}$인 것은 $\gamma^{-1}\gamma'$이 $\mathcal{N}$을 지키는 것이고, (3)에 의해 $\gamma^{-1}\gamma' \in \Gamma_O$인 것이다.

(iii) 두 타일이 다르다고 하고 $w = \gamma^{-1}\gamma'$이라 하자. (ii)에 의해 $w \notin \Gamma_O$이다. $\gamma\mathcal{N} \cap \gamma'\mathcal{N} = \gamma(\mathcal{N} \cap w\mathcal{N})$이므로 $\mathcal{N}$과 $w\mathcal{N}$을 보면 충분하다. $x \in \mathcal{N} \cap w\mathcal{N}$이면 (3)에 의해
$$
\begin{gathered}
x = g(y) = wg'(y'), \\
g, g' \in \Gamma_O, \quad y, y' \in \mathcal{T}
\end{gathered}
$$
로 쓸 수 있다. $u = g^{-1}wg'$이라 하면 $u(y') = y$이므로 타일 (3)에 의해 $y' = y$이고 $u \in \Gamma_y$이다. $w \notin \Gamma_O$이므로 $u \notin \Gamma_O$이다. $y \notin L_c$이면 타일 (4)에 의해 $\Gamma_y \subseteq \langle \{a, b\} \rangle = \Gamma_O$가 되어 어긋난다. 따라서 $y \in \mathcal{T} \cap L_c = [M, V]_{\mathfrak{H}}$이다.

*$y \ne V$인 $x$가 있을 때.* $y$를 지나는 직선은 $L_c$와, $y = M$이면 $L_a$이다. $ac$의 위수는 $2$이므로 $\Gamma_y \subseteq \{1, a, c, ca\}$이고 $u \notin \Gamma_O$이므로 $u = c$이거나 $u = ca$이다. $w = gug'^{-1}$이고 $a$, $g' \in \Gamma_O$이므로 $w\mathcal{N} = gc\mathcal{N}$이다. 한편 $\mathcal{N} \subseteq \overline{A_c}$이고 $c\mathcal{N} \subseteq \mathfrak{H} - A_c$이므로 $\mathcal{N} \cap c\mathcal{N} \subseteq L_c$이다. $\mathcal{N} \cap L_c = [W_1, W_2]_{\mathfrak{H}}$의 점은 모두 $c$가 고정하므로
$$
\mathcal{N} \cap c\mathcal{N} = [W_1, W_2]_{\mathfrak{H}}
$$
이다. 이것을 등식 (다)라 한다. $g\mathcal{N} = \mathcal{N}$이므로 $\mathcal{N} \cap w\mathcal{N} = g[W_1, W_2]_{\mathfrak{H}}$이고, 이것은 $\mathcal{N}$의 변이며 $gc[W_1, W_2]_{\mathfrak{H}}$와 같으므로 $w\mathcal{N}$의 변이기도 하다.

*모든 $x$에서 $y = V$일 때.* 이때 $x = g(V) = wg'(V)$는 $\mathcal{N}$과 $w\mathcal{N}$ 모두의 꼭짓점이다. 따라서 $\mathcal{N} \cap w\mathcal{N}$은 유한집합이고, 쌍곡 볼록집합 둘의 교집합이므로 쌍곡 볼록이다. 서로 다른 두 점을 가지면 둘을 잇는 쌍곡 선분을 포함하여 무한집합이 되므로, 공집합이거나 한 점이다.

네 경우는 교집합의 모양이 서로 다르므로 둘이 함께 성립하지 않는다.

(iv) 꼭짓점은 모두 $\gamma(V)$의 꼴이므로 $V$에서 보면 충분하다. $V \in \gamma\mathcal{N}$이면 $V = \gamma g(y)$이고 $g \in \Gamma_O$, $y \in \mathcal{T}$이다. 타일 (3)에 의해 $y = V$이고 $\gamma g \in \Gamma_V$이며 $\gamma\mathcal{N} = \gamma g\mathcal{N}$이다. 거꾸로 $u \in \Gamma_V$이면 $V = u(V)$는 $u\mathcal{N}$의 꼭짓점이다. 따라서 $V$를 원소로 갖는 정$n$각형 타일은 $u \in \Gamma_V$에 대한 $u\mathcal{N}$ 전부이다. (ii)에 의해 $u\mathcal{N} = u'\mathcal{N}$인 것은 $u^{-1}u' \in \Gamma_V \cap \Gamma_O$인 것이다. $O$와 $V$를 모두 고정하는 등거리사상은 $1$과 $b$뿐이므로([[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 (2)) 원소 $2k$개인 $\Gamma_V$에서 타일 하나마다 $u$가 정확히 둘씩 나온다. 타일은 $k$개이다.

$x$가 $\mathcal{N}$의 변의 양 끝이 아닌 점이라 하자. $\Gamma_O$의 원소로 옮겨 $x \in [W_1, W_2]_{\mathfrak{H}}$라 할 수 있고, $a$가 $W_1$과 $W_2$를 맞바꾸고 $M$을 고정하므로 필요하면 $a$로 옮겨 $x \in [M, V]_{\mathfrak{H}}$, $x \ne V$라 할 수 있다. $x \in \gamma\mathcal{N}$이면 앞에서처럼 $\gamma\mathcal{N} = u\mathcal{N}$인 $u \in \Gamma_x$가 있고, $\Gamma_x \subseteq \{1, a, c, ca\}$이므로 $\gamma\mathcal{N}$은 $\mathcal{N}$이거나 $c\mathcal{N}$이다. $O \notin L_c$이므로 $c \notin \Gamma_O$이고, 둘은 다르다. $x$는 둘 모두에 들고, (다)에 의해 변 $[W_1, W_2]_{\mathfrak{H}}$는 둘의 공통인 변이다. 다른 타일의 변에서도 옮겨서 보면 같다.

**5의 증명.** $OMV$는 $M$에서 직각이고 두 예각은 $O$에서 $\pi/n$, $V$에서 $\pi/k$이다. 직각삼각형 (3)이 적은 세 식이다. $M$은 변의 중점이므로 변의 길이는 $2d(M, V)$이다. 넓이는 [[area-of-hyperbolic-polygons|쌍곡 다각형의 넓이]]의 (4)의 (ii)이다.

**6의 증명.** *정$k$각형.* (3)의 부등식은 $n$과 $k$에 대하여 대칭이므로, (3)과 (1)에 의해 각이 $2\pi/n$인 쌍곡 정$k$각형이 있고 그 반지름은 (1)의 식에 의해 $d(O, V)$이다((1)의 식의 오른쪽은 $\pi/n$과 $\pi/k$를 맞바꾸어도 같다). 중심이 $V$, 반지름이 $d(O, V)$이고 첫 꼭짓점이 $O$인 쌍곡 정$k$각형을 $\mathcal{N}'$, 그 꼭짓점을 $W_1' = O, W_2', \dots, W_k'$이라 하자. 그 각은 $2\pi/n$이다.

*$\mathcal{N}'$의 변의 중점.* $W_1'$과 $W_2'$의 쌍곡 중점을 $M'$이라 하자. (3)을 $\mathcal{N}'$에 쓰면 $VM'O$는 $V$, $M'$, $O$에서의 각이 $\pi/k$, $\pi/2$, $\pi/n$인 쌍곡 삼각형이다. $OMV$와 세 각이 같으므로 [[reflection-polygon|거울 반평면 열과 반사 다각형]]의 (6)에 의해 $O$를 $O$로, $M$을 $M'$으로, $V$를 $V$로 보내는 등거리사상 $f$가 있다. $O$와 $V$를 고정하는 등거리사상은 $1$과 $b$뿐이므로([[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 (2)) $f \in \{1, b\} \subseteq \Gamma_V$이고, $VM'O$의 영역은 $f\mathcal{T}$이다. 그 반사군은 $f\Gamma f^{-1} = \Gamma$이고([[reflection-group-presentation|반사군의 표시와 겹치지 않는 조각]]의 (6)), (3)의 합집합의 식에서
$$
\mathcal{N}' = \bigcup_{u \in \Gamma_V} uf\mathcal{T} = \bigcup_{u \in \Gamma_V} u\mathcal{T} = \mathcal{N}^{*}
$$
이다. 가운데 등호는 $u$가 $\Gamma_V$ 전체를 움직일 때 $uf$도 그렇기 때문이다. 따라서 $\mathcal{N}^{*}$는 진술의 정$k$각형이고, $\gamma\mathcal{N}^{*}$($\gamma \in \Gamma$) 전체는 (4)에서 정한 $\{k, n\}$ 타일 깔기이다.

*중심과 꼭짓점.* $\gamma\mathcal{N}$의 중심은 $\gamma(O)$이다. (3)의 증명을 $\mathcal{N}^{*}$에 쓰면 $\mathcal{N}^{*}$의 꼭짓점은 $u(O)$($u \in \Gamma_V$)이다. 그러므로 $\{n, k\}$ 타일 깔기의 중심 전체와 $\{k, n\}$ 타일 깔기의 꼭짓점 전체는 모두 $O$의 $\Gamma$-궤도이다. 나머지 둘은 모두 $V$의 $\Gamma$-궤도이다.
:::

## 예시와 반례

:::example[{7, 3} 타일 깔기]
$n = 7$, $k = 3$이면 $(7 - 2)(3 - 2) = 5 > 4$입니다. 각이 $\tfrac{2\pi}{3}$인 쌍곡 정칠각형이 상반평면을 채우고 꼭짓점마다 셋이 모입니다. 칠각형 하나의 넓이는 $\tfrac{\pi}{3}$이고, 넓이가 $\tfrac{\pi}{42}$인 직각삼각형 $14$개로 나뉩니다. 뒤집은 $\{3, 7\}$은 각이 $\tfrac{2\pi}{7}$인 쌍곡 정삼각형이 꼭짓점마다 일곱씩 모이는 타일 깔기이고, 삼각형 하나의 넓이는 $\tfrac{\pi}{7}$입니다.
:::

:::example[직각 오각형]
$n = 5$, $k = 4$이면 각이 모두 $\tfrac{\pi}{2}$인 쌍곡 정오각형이 꼭짓점마다 넷씩 모입니다. 넓이는 $\tfrac{\pi}{2}$입니다. (5)에 의해 중심에서 꼭짓점까지의 거리 $R$는 $\cosh R = \cos\tfrac{\pi}{5}/\sin\tfrac{\pi}{5}$이므로 약 $0.8425$이고, 변의 길이는 약 $1.0613$입니다.
:::

:::counterexample[부등식의 경계]
$(n - 2)(k - 2) = 4$인 쌍은 $(3, 6)$, $(4, 4)$, $(6, 3)$뿐입니다. 이때 $\tfrac{2\pi}{k}$는 유클리드 정$n$각형의 각이고, 쌍곡 정$n$각형의 각은 언제나 이보다 작으므로 각이 $\tfrac{2\pi}{k}$인 쌍곡 정$n$각형은 없습니다. 예컨대 네 각이 모두 직각인 쌍곡 사각형은 없습니다.
:::

:::counterexample[변의 길이만 같아서는 정다각형이 아니다]
직각을 낀 두 변의 길이가 $1$과 $2$인 쌍곡 직각삼각형을 직각인 꼭짓점의 둘레에 거울에 비추어 네 개 붙이면, 네 변의 길이가 모두 같은 쌍곡 볼록 사각형이 됩니다. 길이가 $2$인 변의 맞은편 예각이 $1$인 변의 맞은편 예각보다 크므로 사각형의 네 각은 모두 같지 않고, 이 사각형은 쌍곡 정$4$각형이 아닙니다. (2)에서 각이 모두 같다는 조건은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\{n, k\}$에서 처음부터 정$n$각형을 반사 다각형으로 보고 앞 항목을 쓰면 안 되는가?]
$k$가 짝수이면 됩니다. 각 $\tfrac{2\pi}{k}$가 $\pi$를 정수 $\tfrac{k}{2}$로 나눈 값이므로 $\mathcal{N}$은 반사 다각형입니다. $k$가 홀수이면 $\tfrac{2\pi}{k}$는 $\pi$를 정수로 나눈 값이 아니어서 $\mathcal{N}$은 반사 다각형이 아닙니다. 직각삼각형으로 나누면 $k$의 홀짝을 가리지 않아도 됩니다.
:::

:::check[$k = 3$일 때 $V$를 지나는 두 변에 대한 반사가 생성하는 군의 원소는 $V$에 모인 타일보다 많다. 겹치는 타일이 있는가?]
서로 다른 원소가 같은 타일을 줄 뿐입니다. 두 변의 직선에 대한 반사는 $c$와 $bcb$이고 $(bc)^3 = 1$이므로 둘은 원소가 $6$개인 군 $\Gamma_V$를 생성합니다. $V$에 모인 타일은 셋이고, $1$과 $b$처럼 원소 둘이 같은 타일을 줍니다. $\mathcal{N}$이 반사 다각형이 아니어서 원소마다 다른 타일을 주지 않는 것입니다.
:::
