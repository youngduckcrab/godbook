---
title: 쌍곡 삼각형의 넓이
title_en: Area of a Hyperbolic Triangle
aliases: [채운 쌍곡 삼각형, 이상 삼각형, 이상 삼각형의 넓이, 각의 결손과 넓이, area of a hyperbolic triangle, filled hyperbolic triangle, ideal triangle]
kind: theorem
field: geometry
msc: ["51M25", "51M10"]
level: undergrad
summary: "세 꼭짓점이 정하는 닫힌 쌍곡 반평면 셋의 교집합을 채운 쌍곡 삼각형이라 하면, 그 쌍곡 넓이는 원주율에서 세 각의 합을 뺀 값이다. 꼭짓점이 이상점이어도 되고 그 각은 0 으로 센다. 그래서 상반평면의 세 점이 만드는 삼각형의 넓이는 각의 결손이고 늘 원주율보다 작으며, 꼭짓점이 모두 이상점인 삼각형은 모두 서로 옮겨지고 넓이가 원주율이다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, set-operations, continuous-function, chain-rule, definition-of-pi, cosine-and-sine, inverse-cosine, complex-number, complex-conjugate, continuity-of-complex-operations, unit-circle-parametrization, extended-complex-plane, interior-and-closure, connected-space, convex-hull-of-a-set, half-plane-automorphisms, hyperbolic-isometry, hyperbolic-circles-and-topology, hyperbolic-line, hyperbolic-segments-and-rays, isometries-of-the-half-plane, hyperbolic-angle, hyperbolic-law-of-cosines, angle-sum-of-a-hyperbolic-triangle, hyperbolic-triangle-from-sides-or-angles, sides-of-a-hyperbolic-line, klein-model, hyperbolically-convex-set, hyperbolic-area, invariance-of-hyperbolic-area]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.2.3 Polygons, Proposition 3.2.9 와 그 증명, p.80; Corollary 3.2.10, p.81"
    checked: original
    note: "출처는 이상 꼭짓점의 각을 0 으로 정하고, 각이 α₁, …, αₙ 인 다각형의 넓이가 (n − 2)π − Σαᵢ 임을 진술한다. (4)는 그 n = 3 인 경우이다. 증명의 길도 같다. 꼭짓점 하나를 ∞ 로 옮겨 적분하고, 유한한 꼭짓점의 삼각형은 'Area(AB∞) + Area(BC∞) − Area(AC∞)' 로 적는다. 출처는 각을 변수로 하는 극좌표로 적분하고, 이 항목은 가로 좌표로 적분해 아크코사인을 얻는다. Corollary 3.2.10 은 모든 이상 삼각형의 넓이가 π 라는 것으로 (6)의 뒷부분이다."
  - ref: martelli-geometric-topology
    loc: "6.2.1 Hyperbolic pair-of-pants, Lemma 6.2.2 의 증명과 Corollary 6.2.3, p.159; 3.3.1 Triangles, Exercise 3.3.3, p.84; 2.3.2 Möbius transformations of H², Exercise 2.3.5, p.66"
    checked: original
    note: "Corollary 6.2.3 은 이상 삼각형이 모두 등거리라는 것으로 (6)의 앞부분이다. 출처는 그 까닭으로 PSL₂(ℝ) 가 이상점의 순서 있는 세쌍 위에 추이적으로 작용한다고 적는다. 0, 1, ∞ 를 차례로 1, 0, ∞ 로 보내는 일차분수변환은 1 − z 하나이고 그 행렬식은 음수이므로, 꼭짓점의 순서까지 맞추려면 (6)의 증명처럼 ref₀ 도 써야 한다. Exercise 3.3.3 은 합이 π 보다 작고 저마다 0 이상 π/2 이하인 세 각을 갖는 삼각형이 있다는 문제이다. Exercise 2.3.5 는 PSL₂(ℝ) 가 순서가 양의 방향인 이상점의 세쌍 위에 추이적으로 작용한다는 것으로, 방향의 조건이 붙어 있다."
  - ref: shifrin-differential-geometry
    loc: "3.1 Holonomy and the Gauss-Bonnet Theorem, Corollary 1.7, p.83; 3.2 An Introduction to Hyperbolic Geometry, p.92"
    checked: original
    note: "출처는 삼각형의 각의 합이 곡률의 적분과 π 의 합이라는 가우스–보네 정리의 따름정리에서, 곡률이 −1 인 이 평면의 삼각형의 넓이가 π 에서 세 각의 합을 뺀 값이라고 적는다. (5)의 (i)과 같은 식이다. 이 항목은 곡률을 쓰지 않는다."
  - ref: petrunin-euclidean-plane
    loc: "11 Neutral plane, C The defect, 11.12 Classroom exercise, p.87; E Curvature, p.89–90"
    checked: original
    note: "11.12 는 삼각형을 나누면 각의 결손이 더해진다는 것이다. E 절은 그 등식이 결손과 넓이의 비례를 암시한다고 적고, 가우스가 1824년에 삼각형의 넓이가 정해진 한계를 넘지 못한다고 쓴 편지를 인용한다. 확인 질문 '변의 길이를 얼마든지 늘리면 삼각형의 쌍곡 넓이도 얼마든지 커지는가?'가 묻는 것이다. p.90 은 k·area + defect = 0 인 수 k 를 곡률이라 하며, (5)의 (i)은 k = −1 인 경우이다."
  - ref: martelli-coxeter-polyhedra
    loc: "3.1. Polygons, Proposition 22, p.15"
    checked: original
    note: "출처는 0 이상 π/2 이하인 세 수의 합이 π 보다 작으면 그것을 각으로 갖는 쌍곡 삼각형이 등거리사상으로 옮긴 것을 빼고 하나뿐임을 그람 행렬로 증명한다. 각이 0 인 꼭짓점은 이상점이다. 세 각이 모두 0 인 경우의 유일성이 (6)의 앞부분에서 나온다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$의 쌍곡 직선과 그 계수, 이상점은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 선분 $[z, w]_{\mathfrak{H}}$와 쌍곡 반직선은 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], 쌍곡 직선의 두 쪽과 열린·닫힌 쌍곡 반평면은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], 쌍곡 각 $\angle_P(X, Y)$와 $P$에서 $X$를 향한 쌍곡 반직선은 [[hyperbolic-angle|쌍곡 각]], 쌍곡 삼각형 $PQR$와 그 각 $\alpha$, $\beta$, $\gamma$는 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]], 각의 결손은 [[angle-sum-of-a-hyperbolic-triangle|쌍곡 삼각형의 각의 합]]의 것이다. $\operatorname{area}_{\mathfrak{H}}$는 [[hyperbolic-area|쌍곡 넓이]], $\mathfrak{H}$에서의 경계는 [[invariance-of-hyperbolic-area|쌍곡 넓이의 가법성과 불변]], 쌍곡 볼록 껍질은 [[hyperbolically-convex-set|쌍곡 볼록집합]]의 것이다. $\jmath(z) = [z : 1]$과 $[1 : 0]$은 [[extended-complex-plane|확장된 복소평면]]의 것이다. 쌍곡 등거리사상 $f$와 이상점 $X$에 대하여 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 $f_{\partial}(X)$를 여기서는 $f(X)$로 쓴다.

**꼭짓점.** 이 항목에서 $X$, $Y$, $Z$, $S$는 저마다 $\mathfrak{H}$의 점이거나 이상점이다. $X$가 쌍곡 직선 $L$에 **놓인다**는 것은 $X \in L$이거나 $X$가 $L$의 이상점이라는 뜻이다. $X \ne Y$이면 둘이 모두 놓이는 쌍곡 직선은 정확히 하나이다(쌍곡 직선의 (3)과 (5)). 이것을 $L_{XY}$로 쓴다. 집합 $J_{XY}$는 쌍곡 각의 (7)에서 $J$로 쓴 것이다. 곧 $X$, $Y$가 둘 다 $\mathfrak{H}$의 점이면 $[X, Y]_{\mathfrak{H}}$이고, 하나만 이상점이면 $\mathfrak{H}$의 점인 쪽에서 이상점인 쪽을 향한 쌍곡 반직선이며, 둘 다 이상점이면 $L_{XY}$이다. $J_{XY}$는 $L_{XY}$의 부분집합이고 이상점을 원소로 갖지 않는다.

**직선의 $X$ 쪽.** $L$이 계수가 $(a, b, c)$인 쌍곡 직선이고 $X$가 $L$에 놓이지 않는다고 하자. $X \in \mathfrak{H}$이면 $a|X|^2 + b\operatorname{Re} X + c$를, $X = [s : t]$($s$, $t$는 실수)가 이상점이면 $as^2 + bst + ct^2$을 생각한다. 이 수는 $0$이 아니다. $a|z|^2 + b\operatorname{Re} z + c$의 부호가 이 수의 부호와 같은 $z \in \mathfrak{H}$ 전체의 집합은 $L$의 두 쪽 가운데 하나이고, 계수와 대표 $(s, t)$를 고르는 것과 무관하다(아래 증명). 이것을 $L$의 **$X$ 쪽**이라 한다. $X \in \mathfrak{H}$이면 $X$를 원소로 갖는 쪽이다. $X$ 쪽에 $L$을 더한 닫힌 쌍곡 반평면을 **닫힌 $X$ 쪽**이라 한다.

**채운 쌍곡 삼각형.** $X$, $Y$, $Z$가 모두 놓이는 쌍곡 직선이 없다고 하자. 그러면 셋은 서로 다르다. $L_{YZ}$의 닫힌 $X$ 쪽, $L_{ZX}$의 닫힌 $Y$ 쪽, $L_{XY}$의 닫힌 $Z$ 쪽의 교집합을
$$
\operatorname{Fill}(X, Y, Z)
$$
로 쓰고, $X$, $Y$, $Z$를 꼭짓점으로 하는 **채운 쌍곡 삼각형**(filled hyperbolic triangle)이라 한다. $J_{XY}$, $J_{YZ}$, $J_{ZX}$를 그 **변**이라 한다. $\mathfrak{H}$의 점인 꼭짓점 $X$의 **각**은 $\angle_X(Y, Z)$이고, 이상점인 꼭짓점의 각은 $0$으로 약속한다. 세 꼭짓점이 모두 이상점인 채운 쌍곡 삼각형을 **이상 삼각형**(ideal triangle)이라 한다. 쌍곡 삼각형 $PQR$는 순서 있는 세 점이고, $\operatorname{Fill}(P, Q, R)$는 $\mathfrak{H}$의 부분집합이다.

다음이 성립한다. (2)에서 (4)까지 $X$, $Y$, $Z$가 모두 놓이는 쌍곡 직선은 없다고 하고 $F = \operatorname{Fill}(X, Y, Z)$로 둔다.

1. (**이상점 쪽**) 이상점 $X$가 쌍곡 직선 $L$에 놓이지 않는다고 하자. $P \in L$이면 $P$에서 $X$를 향한 쌍곡 반직선에서 $P$를 뺀 집합은 $L$의 $X$ 쪽에 포함된다. $X$로 가는 쌍곡 반직선 $R$이 $w \in \mathfrak{H}$에서 시작하면, 어떤 실수 $r$이 있어 $r < d_{\mathfrak{H}}(w, u)$인 모든 $u \in R$이 $L$의 $X$ 쪽에 든다. $f$가 쌍곡 등거리사상이면 $L$의 $X$ 쪽의 $f$에 의한 상은 $f(L)$의 $f(X)$ 쪽이다.
2. (**모양**)
   - (i) $F$는 꼭짓점의 순서와 무관하고, $\mathfrak{H}$에서 닫힌집합이며 쌍곡 볼록이다. $f$가 쌍곡 등거리사상이면 $f(F) = \operatorname{Fill}(f(X), f(Y), f(Z))$이다.
   - (ii) $F \cap L_{XY} = J_{XY}$이다. 다른 두 변에서도 같다. $F$의 $\mathfrak{H}$에서의 경계는 세 변의 합집합이다. $F$의 내부는 $L_{YZ}$의 $X$ 쪽, $L_{ZX}$의 $Y$ 쪽, $L_{XY}$의 $Z$ 쪽의 교집합이고 공집합이 아니다.
   - (iii) 세 꼭짓점이 모두 $\mathfrak{H}$의 점이면 $F$는 $\{X, Y, Z\}$의 쌍곡 볼록 껍질이고 콤팩트이다. 이상점인 꼭짓점이 있으면 $F$는 콤팩트가 아니다.
3. (**한 꼭짓점에서 나누기**) $S \in J_{YZ}$이고 $S$가 $Y$도 $Z$도 아니면, $X$, $Y$, $S$가 모두 놓이는 쌍곡 직선도 $X$, $S$, $Z$가 모두 놓이는 쌍곡 직선도 없고
   $$
   \begin{aligned}
   F &= \operatorname{Fill}(X, Y, S) \\
   &\qquad \cup \operatorname{Fill}(X, S, Z), \\
   J_{XS} &= \operatorname{Fill}(X, Y, S) \\
   &\qquad \cap \operatorname{Fill}(X, S, Z)
   \end{aligned}
   $$
   이다. $Y$와 $Z$는 $L_{XS}$에 놓이지 않고, $L_{XS}$의 $Y$ 쪽과 $Z$ 쪽은 서로 다르다.
4. (**넓이**) $F$는 쌍곡 넓이를 갖고, 그 값은 $\pi$에서 세 꼭짓점의 각의 합을 뺀 수이다. 곧 세 각을 $\theta_X$, $\theta_Y$, $\theta_Z$라 하면
   $$
   \operatorname{area}_{\mathfrak{H}}(F) = \pi - (\theta_X + \theta_Y + \theta_Z)
   $$
   이다. $\mathfrak{H}$의 점인 꼭짓점의 각은 $0$보다 크고 $\pi$보다 작다. 따라서
   - (i) $Z$만 이상점이면 넓이는 $\pi - \theta_X - \theta_Y$이다.
   - (ii) $Y$, $Z$만 이상점이면 넓이는 $\pi - \theta_X$이다.
   - (iii) (3)의 $S$에 대하여 $F$의 넓이는 $\operatorname{Fill}(X, Y, S)$의 넓이와 $\operatorname{Fill}(X, S, Z)$의 넓이의 합이다.
5. (**쌍곡 삼각형의 넓이는 각의 결손이다**) $PQR$가 쌍곡 삼각형이라 하자.
   - (i) 채운 쌍곡 삼각형의 쌍곡 넓이는
     $$
     \begin{aligned}
     &\operatorname{area}_{\mathfrak{H}}(\operatorname{Fill}(P, Q, R)) \\
     &\quad = \pi - (\alpha + \beta + \gamma)
     \end{aligned}
     $$
     이다. 이 값은 $0$보다 크고 $\pi$보다 작다.
   - (ii) 거꾸로 $0 < t < \pi$이면 $\operatorname{Fill}(P, Q, R)$의 쌍곡 넓이가 $t$인 쌍곡 삼각형 $PQR$가 있다.
6. (**이상 삼각형**) $X$, $Y$, $Z$가 서로 다른 이상점이면 셋이 모두 놓이는 쌍곡 직선은 없다. $X'$, $Y'$, $Z'$도 서로 다른 이상점이면 $f(X) = X'$, $f(Y) = Y'$, $f(Z) = Z'$인 쌍곡 등거리사상 $f$가 있다. 이상 삼각형의 쌍곡 넓이는 모두 $\pi$이다. 채운 쌍곡 삼각형의 쌍곡 넓이가 $\pi$인 것은 정확히 그것이 이상 삼각형일 때이다.
:::

:::english
Hyperbolic lines and their coefficients, ideal points, segments $[z, w]_{\mathfrak{H}}$, rays, the two sides of a line, open and closed half-planes, the angle $\angle_P(X, Y)$, the ray from $P$ towards $X$, hyperbolic triangles $PQR$ with angles $\alpha$, $\beta$, $\gamma$, the angular defect, $\operatorname{area}_{\mathfrak{H}}$, the boundary in $\mathfrak{H}$, hyperbolic convex hulls, $\jmath(z) = [z : 1]$ and $[1 : 0]$ are those of their entries. For a hyperbolic isometry $f$ and an ideal point $X$ we write $f(X)$ for $f_{\partial}(X)$.

**Vertices.** Here $X$, $Y$, $Z$, $S$ are each a point of $\mathfrak{H}$ or an ideal point. We say that $X$ **lies on** a hyperbolic line $L$ if $X \in L$ or $X$ is an ideal point of $L$. If $X \ne Y$, exactly one hyperbolic line $L_{XY}$ has both lying on it. $J_{XY}$ is the set called $J$ in (7) of the entry on hyperbolic angles: $[X, Y]_{\mathfrak{H}}$ if both are points of $\mathfrak{H}$, the ray from the point of $\mathfrak{H}$ towards the ideal point if exactly one is ideal, and $L_{XY}$ if both are ideal. It is a subset of $L_{XY}$ and contains no ideal point.

**The $X$ side.** Let $L$ be a hyperbolic line with coefficients $(a, b, c)$ on which $X$ does not lie. Consider $a|X|^2 + b\operatorname{Re} X + c$ if $X \in \mathfrak{H}$, and $as^2 + bst + ct^2$ if $X = [s : t]$ ($s$, $t$ real) is ideal. This number is not $0$. The set of $z \in \mathfrak{H}$ for which $a|z|^2 + b\operatorname{Re} z + c$ has the same sign is one of the two sides of $L$ and does not depend on the choices. It is called the **$X$ side** of $L$; for $X \in \mathfrak{H}$ it is the side containing $X$. Together with $L$ it is the **closed $X$ side**.

**Filled hyperbolic triangles.** Suppose no hyperbolic line has all of $X$, $Y$, $Z$ lying on it. Then they are distinct. The intersection of the closed $X$ side of $L_{YZ}$, the closed $Y$ side of $L_{ZX}$ and the closed $Z$ side of $L_{XY}$ is written $\operatorname{Fill}(X, Y, Z)$ and called the **filled hyperbolic triangle** with vertices $X$, $Y$, $Z$. Its **sides** are $J_{XY}$, $J_{YZ}$, $J_{ZX}$. The **angle** at a vertex $X \in \mathfrak{H}$ is $\angle_X(Y, Z)$, and the angle at an ideal vertex is $0$ by convention. If all three vertices are ideal it is called an **ideal triangle**.

The following hold. In (2) to (4) no hyperbolic line has all of $X$, $Y$, $Z$ lying on it, and $F = \operatorname{Fill}(X, Y, Z)$.

1. (**The side of an ideal point**) Let $X$ be an ideal point not lying on a hyperbolic line $L$. If $P \in L$, the ray from $P$ towards $X$ without $P$ is contained in the $X$ side of $L$. If a ray $R$ starting at $w \in \mathfrak{H}$ goes to $X$, there is a real $r$ such that every $u \in R$ with $r < d_{\mathfrak{H}}(w, u)$ is in the $X$ side of $L$. If $f$ is a hyperbolic isometry, the image under $f$ of the $X$ side of $L$ is the $f(X)$ side of $f(L)$.
2. (**Shape**)
   - (i) $F$ does not depend on the order of the vertices, is closed in $\mathfrak{H}$ and is hyperbolically convex. If $f$ is a hyperbolic isometry, then $f(F) = \operatorname{Fill}(f(X), f(Y), f(Z))$.
   - (ii) $F \cap L_{XY} = J_{XY}$, and similarly for the other two sides. The boundary of $F$ in $\mathfrak{H}$ is the union of the three sides. The interior of $F$ is the intersection of the $X$ side of $L_{YZ}$, the $Y$ side of $L_{ZX}$ and the $Z$ side of $L_{XY}$, and it is nonempty.
   - (iii) If all three vertices are points of $\mathfrak{H}$, then $F$ is the hyperbolic convex hull of $\{X, Y, Z\}$ and is compact. If some vertex is ideal, $F$ is not compact.
3. (**Cutting from a vertex**) If $S \in J_{YZ}$ is neither $Y$ nor $Z$, then no hyperbolic line has all of $X$, $Y$, $S$, or all of $X$, $S$, $Z$, lying on it, and
   $$
   \begin{aligned}
   F &= \operatorname{Fill}(X, Y, S) \\
   &\qquad \cup \operatorname{Fill}(X, S, Z), \\
   J_{XS} &= \operatorname{Fill}(X, Y, S) \\
   &\qquad \cap \operatorname{Fill}(X, S, Z).
   \end{aligned}
   $$
   $Y$ and $Z$ do not lie on $L_{XS}$, and the $Y$ side and the $Z$ side of $L_{XS}$ are different.
4. (**Area**) $F$ has a hyperbolic area, equal to $\pi$ minus the sum of the angles at the three vertices: if these are $\theta_X$, $\theta_Y$, $\theta_Z$, then
   $$
   \operatorname{area}_{\mathfrak{H}}(F) = \pi - (\theta_X + \theta_Y + \theta_Z).
   $$
   The angle at a vertex in $\mathfrak{H}$ is greater than $0$ and less than $\pi$. Hence
   - (i) if only $Z$ is ideal, the area is $\pi - \theta_X - \theta_Y$;
   - (ii) if only $Y$ and $Z$ are ideal, the area is $\pi - \theta_X$;
   - (iii) for $S$ as in (3), the area of $F$ is the sum of the areas of $\operatorname{Fill}(X, Y, S)$ and $\operatorname{Fill}(X, S, Z)$.
5. (**The area of a hyperbolic triangle is its defect**) Let $PQR$ be a hyperbolic triangle.
   - (i) We have
     $$
     \begin{aligned}
     &\operatorname{area}_{\mathfrak{H}}(\operatorname{Fill}(P, Q, R)) \\
     &\quad = \pi - (\alpha + \beta + \gamma),
     \end{aligned}
     $$
     and this is greater than $0$ and less than $\pi$.
   - (ii) Conversely, if $0 < t < \pi$ there is a hyperbolic triangle $PQR$ such that $\operatorname{Fill}(P, Q, R)$ has hyperbolic area $t$.
6. (**Ideal triangles**) If $X$, $Y$, $Z$ are distinct ideal points, no hyperbolic line has all three lying on it. If $X'$, $Y'$, $Z'$ are also distinct ideal points, there is a hyperbolic isometry $f$ with $f(X) = X'$, $f(Y) = Y'$, $f(Z) = Z'$. Every ideal triangle has hyperbolic area $\pi$. A filled hyperbolic triangle has hyperbolic area $\pi$ if and only if it is an ideal triangle.
:::

## 직관

유클리드 평면에서는 세 각을 알아도 삼각형의 크기를 알 수 없습니다. 쌍곡 거리에서는 세 각이 삼각형을 정하므로 넓이도 세 각으로 정해집니다. (4)는 그 식이 가장 간단한 일차식이라고 말합니다.

식이 어디서 나오는지는 꼭짓점 하나가 위로 끝없이 간 삼각형에서 보입니다. 두 변은 세로 직선이고 아래 변은 반원의 일부입니다. 반지름이 $r$인 반원의 점을 각 $\theta$로 나타내면 높이는 $r\sin\theta$이고, 그 위쪽의 넓이는 높이의 역수를 가로로 적분한 것입니다. 가로로 움직인 길이도 $r\sin\theta$에 비례하므로 둘이 약분되고, 넓이는 아래 변이 반원에서 차지하는 각의 폭과 같아집니다. 그 폭이 $\pi$에서 두 각을 뺀 것입니다.

세 꼭짓점이 모두 상반평면에 있으면 변 $PQ$를 이상점까지 늘입니다. 그러면 이상 꼭짓점이 하나인 큰 삼각형이 원래 삼각형과 이상 꼭짓점이 하나인 작은 삼각형으로 나뉩니다. 큰 넓이에서 작은 넓이를 빼면 새로 생긴 각이 지워지고 원래의 세 각만 남습니다.

증명에서 길이를 차지하는 것은 적분이 아니라 (2)와 (3)입니다. 그림에서는 뻔한 "변 위의 점으로 자르면 두 삼각형이 된다"를 반평면의 말로 확인하는 부분입니다.

## 증명

:::idea
(1)–(3)은 한 점에서 나가는 반직선이 직선의 한 쪽에만 든다는 사실로 보인다. 넓이는 이상 꼭짓점이 하나라도 있으면 그것을 $[1 : 0]$으로 옮겨 그래프 위쪽의 넓이로 적분하고, 없으면 한 변을 이상점까지 늘여 (3)으로 나눈다.
:::

:::hint
$X$를 $[1 : 0]$으로 옮기면 $X$를 지나는 두 변은 어떤 모양이고, 채운 쌍곡 삼각형은 어떤 함수의 그래프의 위쪽인가?
:::

:::hint
중심이 $m$이고 반지름이 $r$인 반원의 점 $m + r\exp(i\theta)$에서, 위로 가는 세로 반직선과 반원을 따라가는 반직선 사이의 각을 방향 $\operatorname{aim}$의 식으로 구해 보라.
:::

:::hint
$P$에서 $Q$를 지나는 반직선이 이상점 $\omega$로 간다고 하고, $R$, $P$, $\omega$를 꼭짓점으로 하는 채운 쌍곡 삼각형을 $Q$에서 나누어 보라.
:::

:::proof
"직선 (5)", "반직선 (4)", "두 쪽 (4)", "각 (7)", "넓이 (5)", "불변 (1)"처럼 쓴 것은 차례로 [[hyperbolic-line|쌍곡 직선]], [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], [[hyperbolic-angle|쌍곡 각]], [[hyperbolic-area|쌍곡 넓이]], [[invariance-of-hyperbolic-area|쌍곡 넓이의 가법성과 불변]]의 번호이다.

**정의의 확인.** 계수가 $(a, b, c)$인 $L$에 대하여 $z \in \mathfrak{H}$이면 $g(z) = a|z|^2 + b\operatorname{Re} z + c$, $s$, $t$가 실수이면 $q(s, t) = as^2 + bst + ct^2$으로 두자. $X$가 $L$에 놓이지 않으면 쌍곡 직선과 그 이상점의 정의에 의해 $g(X)$나 $q(s, t)$는 $0$이 아니다. $n = (a, b, c)/\sqrt{b^2 - 4ac}$는 정규화된 계수이고 $f_n(z)$의 부호는 $g(z)$의 부호와 같으므로, 정의한 집합은 $L$의 두 쪽 가운데 하나이다. 계수를 $k \ne 0$배하면(직선 (2)) $g$와 $q$에 함께 $k$가 곱해지고, 대표 $(s, t)$를 $k$배하면 $q$에 $k^2 > 0$이 곱해지므로 이 집합은 바뀌지 않는다. $X$, $Y$, $Z$ 가운데 둘이 같으면 서로 다른 두 점이 놓이는 쌍곡 직선에 셋이 모두 놓이므로(셋이 모두 같으면 그 점이 놓이는 아무 쌍곡 직선에), 셋이 모두 놓이는 직선이 없으면 셋은 서로 다르다.

**1의 증명.** $R$이 $w$에서 시작하여 $X$로 가는 쌍곡 반직선이라 하자.

$X = [1 : 0]$이면 $q(1, 0) = a \ne 0$이다. $|u| > 1 + (|b| + |c|)/|a|$이면 $|b\operatorname{Re} u + c| \le (|b| + |c|)|u| < |a||u|^2$이므로 $g(u)$의 부호는 $a$의 부호와 같다. [[extended-complex-plane|확장된 복소평면]]의 (5)의 (i)에 의해 이런 $u$의 $\jmath(u)$는 $[1 : 0]$을 원소로 갖는 어떤 열린집합의 점 가운데 $\jmath$의 상에 드는 것 전부이다.

$X = \jmath(x)$($x$는 실수)이면 $q(x, 1) = ax^2 + bx + c \ne 0$이다. $u \in \mathbb{C}$에서의 값이 $a|u|^2 + b\operatorname{Re} u + c$인 함수는 연속이고([[continuity-of-complex-operations|복소수 연산의 연속]]의 (2)와 (3)) $x$에서의 값이 $q(x, 1)$이므로, $x$의 어떤 열린 근방 $G$에서 그 부호가 $q(x, 1)$의 부호와 같다. 확장된 복소평면의 (4)에 의해 $\jmath(G)$는 열린집합이다.

어느 경우에나 "$X$로 간다"의 정의에 의해, $w$에서의 거리가 어떤 실수보다 큰 $u \in R$은 모두 $L$의 $X$ 쪽에 든다. 둘째 말이 보여졌다. $w = P \in L$이면 $R$은 $L$에 포함되지 않는다. 포함되면 반직선 (4)에 의해 $X$가 $L$의 이상점이 되기 때문이다. 따라서 두 쪽 (4)에 의해 $R - \{P\}$는 한 쪽에 포함되고, 둘째 말에 의해 그것은 $X$ 쪽이다.

$f$가 쌍곡 등거리사상이면 전단사이고 $f(L)$은 쌍곡 직선이며, 두 쪽 (6)의 (i)에 의해 $L$의 한 쪽의 상은 $f(L)$의 한 쪽이다. $P \in L$이라 하자. 쌍곡 등거리사상 전체의 (6)에 의해 $f(X)$는 $f(L)$에 놓이지 않고, $P$에서 $X$를 향한 반직선은 $f(P)$에서 $f(X)$를 향한 반직선으로 간다. 이 두 반직선에서 시작점을 뺀 집합은 각각 $L$의 $X$ 쪽과 $f(L)$의 $f(X)$ 쪽에 들므로 앞의 쪽은 뒤의 쪽으로 간다. $X \in \mathfrak{H}$일 때 $X$ 쪽이 $f(X)$ 쪽으로 가는 것은 분명하다.

**2의 증명.** (i) 정의는 세 꼭짓점에 대해 대칭이다. 닫힌 쌍곡 반평면은 닫힌집합이고(두 쪽 (2)와 [[interior-and-closure|내부와 폐포]]의 (1)) 쌍곡 볼록이므로([[hyperbolically-convex-set|쌍곡 볼록집합]]의 (2)) 그 교집합도 그렇다(같은 항목의 (3)의 (i)). $f$는 $L_{XY}$를 $L_{f(X)f(Y)}$로, $L_{XY}$의 $Z$ 쪽을 $L_{f(X)f(Y)}$의 $f(Z)$ 쪽으로 보내므로((1)과 쌍곡 등거리사상 전체의 (6)) 마지막 등식이 나온다.

(ii) 다음을 먼저 보인다.

(가) $J_{XY} - \{Y\}$는 $L_{YZ}$의 $X$ 쪽에 포함된다. ($Y$가 이상점이면 $J_{XY} - \{Y\} = J_{XY}$이다.) $X$, $Y$, $Z$의 역할을 바꾸어도 같다.

$Y \in \mathfrak{H}$라 하자. $X$가 이상점이면 (1)이다. $X \in \mathfrak{H}$이면 $J_{XY}$는 $Y$에서 $X$를 향한 반직선에 포함되고, 이 반직선은 $L_{YZ}$에 들지 않는 $X$를 원소로 가지므로 두 쪽 (4)에 의해 $Y$를 뺀 집합이 $X$ 쪽에 포함된다. $Y$가 이상점이라 하자. $L_{XY} \ne L_{YZ}$이고 둘 다 $Y$를 이상점으로 가지므로, 직선 (5)의 (iii)에 의해 두 직선은 만나지 않는다. $L_{XY}$는 연결이므로(쌍곡 볼록집합의 (1)과 (2)) 두 쪽 (2)에 의해 $L_{YZ}$의 한 쪽에 포함된다. $X \in \mathfrak{H}$이면 $X \in L_{XY}$이므로, $X$가 이상점이면 $X$로 가는 $L_{XY}$의 반직선에 (1)을 쓰면, 이 쪽은 $X$ 쪽이다. (가)가 보여졌다.

$J_{XY}$는 $L_{XY}$에 포함되고, (가)에 의해 $L_{YZ}$의 닫힌 $X$ 쪽과 $L_{ZX}$의 닫힌 $Y$ 쪽에 포함된다($\mathfrak{H}$의 점인 $Y$는 $L_{YZ}$에, $X$는 $L_{ZX}$에 든다). 따라서 $J_{XY} \subseteq F \cap L_{XY}$이다. 거꾸로 $u \in L_{XY}$이고 $u \notin J_{XY}$라 하자. 그러면 $X$, $Y$ 가운데 하나는 $\mathfrak{H}$의 점이고, 그 점을 $X$라 하거나 $Y$라 할 때 $u$는 그 점에서 다른 꼭짓점을 향한 반직선의 반대쪽 반직선에 들며 그 점이 아니다(반직선 (2)의 (i)과 (4)). 그 점이 $X$라 하자. $Y$를 향한 반직선은 (가)에 의해 $L_{ZX}$의 $Y$ 쪽의 점을 가지므로, 두 쪽 (4)에 의해 $u$는 $L_{ZX}$의 $Y$ 쪽이 아닌 쪽에 들고 $u \notin F$이다. 그 점이 $Y$일 때도 같다. 그러므로 $F \cap L_{XY} = J_{XY}$이다.

세 열린 쪽의 교집합 $U$는 열린집합이고 $U \subseteq F$이므로 $F$의 내부에 포함된다. $z \in F - U$이면 $z$는 세 직선 가운데 하나, 예컨대 $L_{XY}$의 점이고 방금 보인 것에 의해 $z \in J_{XY}$이다. $L_{XY}$는 $Z$ 쪽이 아닌 열린 쪽의 폐포에 포함되므로(두 쪽 (2)) $z$의 모든 근방에 $F$에 들지 않는 점이 있고, $z$는 내부의 점이 아니다. 따라서 $F$의 내부는 $U$이고 경계는 $F - U$, 곧 세 변의 합집합이다.

$U$가 공집합이 아님을 보이자. $J_{XY}$는 $X$도 $Y$도 아닌 점 $u$를 갖는다. (가)에 의해 $u$는 $L_{YZ}$의 $X$ 쪽과 $L_{ZX}$의 $Y$ 쪽에 들고, 두 쪽은 열린집합이다. $u$에서 $Z$를 향한 반직선에서 $u$를 뺀 집합은 $L_{XY}$의 $Z$ 쪽에 포함되고($Z \in \mathfrak{H}$이면 두 쪽 (4), 이상점이면 (1)), 그 위에는 $u$에 얼마든지 가까운 점이 있다(반직선 (4)). 충분히 가까운 점은 $U$에 든다.

(iii) 세 꼭짓점이 모두 $\mathfrak{H}$의 점이라 하고 $H$를 $\{X, Y, Z\}$의 쌍곡 볼록 껍질이라 하자. $F$는 쌍곡 볼록이고 세 점을 원소로 가지므로 $H \subseteq F$이다. 거꾸로 $z \in F$라 하고 $p = \operatorname{Kl}(X)$, $q = \operatorname{Kl}(Y)$, $r = \operatorname{Kl}(Z)$로 두자. $\mathbb{R}^2$의 점 $x$에서의 값이 $c_1x_1 + c_2x_2 + c_0$($c_0$, $c_1$, $c_2$는 실수)인 함수를 일차함수라 부르자. $p$, $q$, $r$에서 모두 $0$인 일차함수는 $0$뿐이다. $c_1$, $c_2$가 둘 다 $0$이면 분명하고, 아니면 [[klein-model|클라인 모형]]의 (2)의 (ii)에 의해 $X$, $Y$, $Z$를 모두 원소로 갖는 쌍곡 직선이 있어 어긋난다.

같은 (ii)에 의해 $\operatorname{Kl}(L_{YZ})$에서 $0$인, $c_1$, $c_2$가 둘 다 $0$은 아닌 일차함수가 있고, $X \notin L_{YZ}$이므로 $p$에서의 값은 $0$이 아니다. 이 값으로 나눈 것을 $\lambda_1$이라 하자. $\lambda_1(p) = 1$, $\lambda_1(q) = \lambda_1(r) = 0$이다. 꼭짓점을 바꾸어 $\lambda_2$, $\lambda_3$을 같은 방법으로 정한다. $\lambda_1 + \lambda_2 + \lambda_3 - 1$과, $k = 1$, $2$에 대하여 $x$에서의 값이 $\lambda_1(x)p_k + \lambda_2(x)q_k + \lambda_3(x)r_k - x_k$인 함수는 $p$, $q$, $r$에서 모두 $0$인 일차함수이므로 $0$이다. 곧 모든 $x \in \mathbb{R}^2$에서
$$
\begin{aligned}
&\lambda_1(x) + \lambda_2(x) + \lambda_3(x) = 1, \\
&x = \lambda_1(x)p + \lambda_2(x)q + \lambda_3(x)r
\end{aligned}
$$
이다. $x = \operatorname{Kl}(z)$라 하자. $\lambda_1(p) > 0$이고 $z$는 $L_{YZ}$의 닫힌 $X$ 쪽에 들므로 클라인 모형의 (2)의 (iii)에 의해 $\lambda_1(x) \ge 0$이고, 마찬가지로 $\lambda_2(x) \ge 0$, $\lambda_3(x) \ge 0$이다. 따라서 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 정의에 의해 $\operatorname{Kl}(z) \in \operatorname{conv}\{p, q, r\}$이고, 쌍곡 볼록집합의 (4)의 (i)에 의해 이 집합은 $\operatorname{Kl}(H)$이다. $\operatorname{Kl}$은 단사이므로 $z \in H$이다. 그러므로 $F = H$이고, 쌍곡 볼록집합의 (4)의 (iii)에 의해 콤팩트이다.

$X$가 이상점이면 $F$는 $J_{XY}$를 포함하고, $J_{XY}$는 쌍곡 반직선을 포함하므로 유계가 아니다(반직선 (4)). [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (4)에 의해 $F$는 콤팩트가 아니다. 다른 꼭짓점이 이상점일 때도 같다.

**3의 증명.** $S \in L_{YZ}$이고 $S \in \mathfrak{H}$이다. $S \ne Y$이므로 $S$와 $Y$가 놓이는 쌍곡 직선은 $L_{YZ}$뿐이고 $X$는 여기에 놓이지 않는다. $Z$에서도 같다. 곧 $L_{SY} = L_{SZ} = L_{YZ}$이고 첫 말이 성립한다.

$M = L_{XS}$로 두면 $M \ne L_{YZ}$이고, $S \in \mathfrak{H}$를 함께 가지므로 $Y$와 $Z$는 $M$에 놓이지 않는다. $S$에서 $Y$를 향한 반직선과 $Z$를 향한 반직선은 $L_{YZ}$의 서로 반대인 두 반직선이다($S \in J_{YZ}$이고 $S \ne Y$, $Z$). 두 쪽 (4)에 의해 이 둘에서 $S$를 뺀 집합은 $M$의 서로 다른 쪽에 포함되고, 그 두 쪽은 각각 $Y$ 쪽과 $Z$ 쪽이다($\mathfrak{H}$의 점이면 그 점을 원소로 갖고, 이상점이면 (1)).

(가)에 의해 $S$는 $L_{XY}$의 $Z$ 쪽과 $L_{ZX}$의 $Y$ 쪽에 든다. 따라서 $L_{XY}$의 $S$ 쪽은 $Z$ 쪽이고, $F_1 = \operatorname{Fill}(X, Y, S)$는 $L_{YZ}$의 닫힌 $X$ 쪽, $L_{XY}$의 닫힌 $Z$ 쪽, $M$의 닫힌 $Y$ 쪽의 교집합이다. $M$의 닫힌 $Y$ 쪽을 $E$라 하면 $F \cap E \subseteq F_1 \subseteq E$이다. 이제 $F_1 \subseteq F$, 곧 $F_1$이 $L_{ZX}$의 닫힌 $Y$ 쪽에 포함됨을 보인다.

아니라고 하고 $z \in F_1$이 $L_{ZX}$의 $Y$ 쪽이 아닌 열린 쪽에 든다고 하자. $S$는 $L_{ZX}$의 $Y$ 쪽에 들므로 두 쪽 (3)의 (ii)에 의해 $[S, z]_{\mathfrak{H}}$는 $L_{ZX}$의 점 $w$를 갖는다. $S$, $z \in F_1$이고 $F_1$은 쌍곡 볼록이므로 $w \in F_1$이다.

- $X$가 이상점인 경우. $L_{ZX}$와 $M$은 $X$를 이상점으로 갖는 서로 다른 직선이므로 만나지 않고, $L_{ZX}$는 연결이므로 $M$의 한 쪽에 포함된다. $S$, $X$, $Z$에 (가)를 쓰면 $J_{ZX}$가 $M$의 $Z$ 쪽에 포함되므로 그 쪽은 $Z$ 쪽이다. 그러면 $w$는 $M$의 $Z$ 쪽에 들어 $w \in E$와 어긋난다.
- $X \in \mathfrak{H}$인 경우. $X$에서 $Z$를 향한 반직선에서 $X$를 뺀 집합은 $M$의 $Z$ 쪽에 포함되고, $w \in L_{ZX} \cap E$이므로 $w$는 그 반대쪽 반직선에 든다. 한편 $X$에서 $Z$를 향한 반직선에서 $X$를 뺀 집합은 $L_{XY}$의 $Z$ 쪽에 포함되므로, 두 쪽 (4)에 의해 반대쪽 반직선에서 $X$를 뺀 집합은 $L_{XY}$의 닫힌 $Z$ 쪽과 만나지 않는다. $w \in F_1$이므로 $w = X$이다. 곧 $X \in [S, z]_{\mathfrak{H}}$이고, $z \notin L_{ZX}$이므로 $z \ne X$이다. 그러면 $z$는 $X$에서 $S$를 향한 반직선의 반대쪽 반직선에 든다. $S$가 $L_{XY}$의 $Z$ 쪽에 들므로 $z$는 다른 쪽에 들어 $z \in F_1$과 어긋난다.

따라서 $F_1 = F \cap E$이다. $Y$와 $Z$를 바꾸면 $F_2 = \operatorname{Fill}(X, S, Z)$는 $F$와 $M$의 닫힌 $Z$ 쪽의 교집합이다. 두 닫힌 쪽의 합집합은 $\mathfrak{H}$이고 교집합은 $M$이므로 $F_1 \cup F_2 = F$이고 $F_1 \cap F_2 = F \cap M = F_1 \cap M$이다. 마지막 집합은 $F_1$에 (2)의 (ii)를 쓰면 $J_{XS}$이다.

**4의 증명.** $X \in \mathfrak{H}$이면 $0 < \angle_X(Y, Z) < \pi$이다. $0$이나 $\pi$이면 각 (2)에 의해 $X$에서 $Y$를 향한 반직선과 $Z$를 향한 반직선이 한 쌍곡 직선에 포함되고, 그 직선에 $X$, $Y$, $Z$가 모두 놓이기 때문이다.

(이상점인 꼭짓점이 있을 때) (2)의 (i)과 각의 정의는 대칭이므로 $Z$가 이상점이라 해도 된다. $Z$를 이상점으로 갖는 쌍곡 직선을 허수축으로 보내는 $h_B$($B \in SL_2(\mathbb{R})$)가 있다(직선 (6)의 (iii)). 허수축의 이상점은 $\jmath(0)$과 $[1 : 0]$이고 $z$를 $-1/z$로 보내는 함수는 이 둘을 맞바꾸므로, 필요하면 이 함수를 합성해 $h_B(Z) = [1 : 0]$이 되게 한다. (2)의 (i), 불변 (4), 각 (3)에 의해 $F$를 $h_B(F)$로 바꾸어도 넓이와 세 각이 바뀌지 않는다. 그래서 $Z = [1 : 0]$이라 하자.

$L_{XY}$에는 $[1 : 0]$이 놓이지 않으므로 $L_{XY} = \{z \in \mathfrak{H} : |z - m| = r\}$인 실수 $m$과 $r > 0$이 있다. $L_{XY}$의 점은 $0 < \theta < \pi$인 $\theta$ 하나로 $m + r\exp(i\theta)$라 쓰인다([[unit-circle-parametrization|원 𝕋 의 매개화]]의 (4)와 [[inverse-cosine|아크코사인]]의 (4)의 (ii)). $L_{XY}$의 이상점 $\jmath(m + r)$과 $\jmath(m - r)$에는 각각 $\theta = 0$, $\theta = \pi$를 대응시킨다. 이렇게 $X$와 $Y$에 대응하는 수는 서로 다르다. 필요하면 $X$와 $Y$를 바꾸어 $X$에 $\theta_2$, $Y$에 $\theta_1$이 대응하고 $0 \le \theta_1 < \theta_2 \le \pi$라 하자. 그리고
$$
\begin{aligned}
x_0 &= m + r\cos\theta_2, \\
x_1 &= m + r\cos\theta_1
\end{aligned}
$$
로 둔다. $\cos$은 $[0, \pi]$에서 순감소이므로 $m - r \le x_0 < x_1 \le m + r$이다. $x_0$은 $X \in \mathfrak{H}$이면 $\operatorname{Re} X$이고, 이상점이면 $X = \jmath(x_0)$이다. $Y$와 $x_1$도 그렇다.

직선 (1)과 (5)에 의해 $L_{ZX}$는 계수가 $(0, 1, -x_0)$인 직선이다. 정의의 수는 $Y$에서 $x_1 - x_0 > 0$이므로 닫힌 $Y$ 쪽은 $x_0 \le \operatorname{Re} z$이다. 마찬가지로 $L_{YZ}$의 닫힌 $X$ 쪽은 $\operatorname{Re} z \le x_1$이다. $L_{XY}$의 계수로 $(1, -2m, m^2 - r^2)$을 쓰면 $[1 : 0]$에서의 수는 $1 > 0$이므로 닫힌 $Z$ 쪽은 $|z - m| \ge r$이다. $x_0 \le x \le x_1$이면 $|x - m| \le r$이므로
$$
g(x) = \sqrt{r^2 - (x - m)^2}
$$
으로 연속함수 $g : [x_0, x_1] \to \mathbb{R}$를 정할 수 있다. $z = x + yi$이고 $y > 0$일 때 $|z - m| \ge r$인 것은 정확히 $g(x) \le y$일 때이다. 따라서 $F$는 넓이 (5)에서 $a = x_0$, $b = x_1$로 둔 $S_g$이다.

$x_0 < x < x_1$이면 $|x - m| < r$이므로 $g(x) > 0$이다. $[x_0, x_1]$에서
$$
G(x) = -\arccos\frac{x - m}{r}
$$
으로 두면 $G$는 연속이고, 아크코사인의 (6)의 (i)과 [[chain-rule|연쇄 법칙]]의 (1)에 의해 $x_0 < x < x_1$에서
$$
\begin{aligned}
G'(x) &= \frac{1}{r}\Bigl(1 - \frac{(x - m)^2}{r^2}\Bigr)^{-1/2} \\
&= \frac{1}{g(x)}
\end{aligned}
$$
이다(지수 $-1/2$은 제곱근의 역수를 뜻한다). 넓이 (5)의 (iv)와 $\arccos(\cos\theta) = \theta$($0 \le \theta \le \pi$)에 의해 $F$는 쌍곡 넓이를 갖고
$$
\begin{aligned}
\operatorname{area}_{\mathfrak{H}}(F) &= G(x_1) - G(x_0) \\
&= \theta_2 - \theta_1
\end{aligned}
$$
이다.

이제 두 각을 구한다. $\theta_2 < \pi$, 곧 $X \in \mathfrak{H}$라 하자. $X$에서 시작하는 $L_{XY}$의 두 반직선은 $\jmath(m + r)$과 $\jmath(m - r)$로 간다. (1)을 세로 직선 $L_{ZX}$에 쓰면 $X$를 뺀 앞의 반직선에서는 $\operatorname{Re} u > x_0$, 뒤의 반직선에서는 $\operatorname{Re} u < x_0$이다. $Y \in \mathfrak{H}$이면 $\operatorname{Re} Y = x_1 > x_0$이고 이상점이면 $Y = \jmath(m + r)$이므로, $X$에서 $Y$를 향한 반직선은 $\jmath(m + r)$로 간다. $e = \exp(i\theta_2)$로 두면 $\overline{e} = 1/e$이므로 각 (1)에 의해
$$
\begin{aligned}
\operatorname{aim}_X(Y) &= \frac{(m + r) - X}{(m + r) - \overline{X}} \\
&= \frac{1 - e}{1 - 1/e} = -e
\end{aligned}
$$
이고 $\operatorname{aim}_X([1 : 0]) = 1$이다. 따라서 $\cos\angle_X(Y, Z) = -\cos\theta_2 = \cos(\pi - \theta_2)$이고 $\angle_X(Y, Z) = \pi - \theta_2$이다. $\theta_1 > 0$, 곧 $Y \in \mathfrak{H}$이면 같은 까닭으로 $Y$에서 $X$를 향한 반직선은 $\jmath(m - r)$로 가고, $e = \exp(i\theta_1)$로 두면
$$
\begin{aligned}
\operatorname{aim}_Y(X) &= \frac{(m - r) - Y}{(m - r) - \overline{Y}} \\
&= \frac{1 + e}{1 + 1/e} = e
\end{aligned}
$$
이므로 $\angle_Y(X, Z) = \theta_1$이다. $\theta_2 = \pi$이거나 $\theta_1 = 0$이면 그 꼭짓점은 이상점이고 각은 약속에 의해 $0$이므로, 어느 경우에나 $X$의 각은 $\pi - \theta_2$이고 $Y$의 각은 $\theta_1$이다. 세 각의 합은 $\pi - \theta_2 + \theta_1 + 0$이고, 이것을 $\pi$에서 빼면 $\theta_2 - \theta_1$이다.

(세 꼭짓점이 모두 $\mathfrak{H}$의 점일 때) 꼭짓점을 $P$, $Q$, $R$, 그 각을 $\alpha$, $\beta$, $\gamma$라 하자. $P$에서 $Q$를 향한 반직선이 가는 이상점을 $\omega$라 하면 $Q \in J_{P\omega}$이고 $Q$는 $P$도 $\omega$도 아니다. $P$와 $\omega$가 놓이는 직선은 $L_{PQ}$뿐이고 $R$은 여기에 들지 않는다. 그러므로 (3)을 $X = R$, $Y = P$, $Z = \omega$, $S = Q$로 쓸 수 있다. $T = \operatorname{Fill}(P, Q, R)$로 두면
$$
\begin{aligned}
&\operatorname{Fill}(R, P, \omega) = T \cup \operatorname{Fill}(R, Q, \omega), \\
&T \cap \operatorname{Fill}(R, Q, \omega) = [R, Q]_{\mathfrak{H}}
\end{aligned}
$$
이다. $T$는 $\mathfrak{H}$에서 닫혀 있고 경계가 세 쌍곡 직선의 합집합에 포함되며 쌍곡 넓이를 갖는 $\operatorname{Fill}(R, P, \omega)$의 부분집합이므로, 불변 (3)에 의해 쌍곡 넓이를 갖는다. $[R, Q]_{\mathfrak{H}}$의 넓이는 $0$이므로(넓이 (4)) 불변 (1)에 의해
$$
\begin{aligned}
\operatorname{area}_{\mathfrak{H}}(T) &= \operatorname{area}_{\mathfrak{H}}(\operatorname{Fill}(R, P, \omega)) \\
&\quad - \operatorname{area}_{\mathfrak{H}}(\operatorname{Fill}(R, Q, \omega))
\end{aligned}
$$
이다. $\delta = \angle_R(Q, \omega)$로 두자. $P$에서 $\omega$를 향한 반직선은 $Q$를 향한 반직선이므로 $\angle_P(R, \omega) = \alpha$이다. 각 (7)에 의해 $\angle_R(P, \omega) = \gamma + \delta$이고, $Q \in J_{P\omega}$이므로 같은 (7)에 의해 $\angle_Q(R, \omega) = \pi - \beta$이다. 이상점인 꼭짓점이 있을 때의 결과에서
$$
\begin{aligned}
\operatorname{area}_{\mathfrak{H}}(T) &= \bigl(\pi - \alpha - (\gamma + \delta)\bigr) \\
&\quad - \bigl(\pi - (\pi - \beta) - \delta\bigr) \\
&= \pi - (\alpha + \beta + \gamma)
\end{aligned}
$$
이다.

(i)과 (ii)는 이상점인 꼭짓점의 각이 $0$이라는 약속을 넣은 것이다. (iii) (3)의 두 조각은 쌍곡 넓이를 갖고 교집합 $J_{XS}$는 쌍곡 직선의 부분집합이며 $\mathfrak{H}$에서 닫혀 있으므로 넓이가 $0$이다(넓이 (4)). 불변 (1)이 결론이다.

**5의 증명.** (i) $P$, $Q$, $R$를 모두 원소로 갖는 쌍곡 직선이 없으므로 (4)를 쓸 수 있다. 오른쪽은 각의 결손이고 [[angle-sum-of-a-hyperbolic-triangle|쌍곡 삼각형의 각의 합]]의 (1)에 의해 $0$보다 크고 $\pi$보다 작다. (ii) $\varphi = (\pi - t)/3$이면 $0 < \varphi$이고 $3\varphi = \pi - t < \pi$이다. [[hyperbolic-triangle-from-sides-or-angles|세 변이나 세 각으로 정해지는 삼각형]]의 (3)에 의해 세 각이 모두 $\varphi$인 쌍곡 삼각형이 있고, (i)에 의해 그 넓이는 $t$이다.

**6의 증명.** 쌍곡 직선의 이상점은 둘뿐이므로(직선 (5)의 (i)) 서로 다른 세 이상점이 모두 놓이는 쌍곡 직선은 없다. $X$, $Y$, $Z$를 차례로 $[1 : 0]$, $\jmath(0)$, $\jmath(1)$로 보내는 쌍곡 등거리사상이 있음을 보이면 된다. $X'$, $Y'$, $Z'$에서도 그런 것을 잡아 그 역함수를 합성하면 되기 때문이다(쌍곡 등거리사상 전체의 (3)과 (6)의 (i)). (4)의 증명에서처럼 $L_{XY}$를 허수축으로 보내고 필요하면 $z$를 $-1/z$로 보내는 함수를 합성해 $X$를 $[1 : 0]$으로, $Y$를 $\jmath(0)$으로 보낸다. $Z$는 이 둘과 다른 이상점으로 가므로 $0$이 아닌 실수 $c$에 대한 $\jmath(c)$로 간다. $c < 0$이면 $\operatorname{ref}_0$을 합성해 $\jmath(-c)$로 옮긴다. 끝으로 $z$를 $z/|c|$로 보내는 함수를 합성하면 $\jmath(1)$이 된다. 뒤의 두 함수는 $[1 : 0]$과 $\jmath(0)$을 고정한다.

세 각이 모두 $0$이므로 (4)에 의해 이상 삼각형의 넓이는 $\pi$이다. 꼭짓점 하나라도 $\mathfrak{H}$의 점이면 그 각은 양수이고 다른 각은 $0$ 이상이므로 넓이는 $\pi$보다 작다.
:::

## 예시와 반례

:::example[이상점 0, 1, [1 : 0] 을 꼭짓점으로 하는 이상 삼각형]
$\operatorname{Fill}(\jmath(0), \jmath(1), [1 : 0])$은
$$
\begin{aligned}
\{z \in \mathfrak{H} :\ &0 \le \operatorname{Re} z \le 1, \\
&|z - \tfrac{1}{2}| \ge \tfrac{1}{2}\}
\end{aligned}
$$
입니다. 아래쪽 두 구석에서 실수축에 한없이 다가가고 위로도 끝없이 뻗지만 쌍곡 넓이는 $\pi$입니다. (6)에 의해 모든 이상 삼각형은 이 집합을 쌍곡 등거리사상으로 옮긴 것입니다. 가로가 $0$에서 $1$까지인 세로 띠 전체는 쌍곡 넓이를 갖지 않으므로, 아래쪽에서 반원판을 덜어 낸 것이 중요합니다.
:::

:::example[꼭짓점 하나만 상반평면에 있는 삼각형을 둘로 나누기]
$F = \operatorname{Fill}(i, \jmath(1), [1 : 0])$은 $0 \le \operatorname{Re} z \le 1$이고 $|z| \ge 1$인 $z \in \mathfrak{H}$의 집합입니다. $i$에서 세로 직선과 단위원은 수직으로 만나므로 각은 $\tfrac{\pi}{2}$이고, (4)의 (ii)에 의해 넓이는 $\pi - \tfrac{\pi}{2} = \tfrac{\pi}{2}$입니다. 허수축에 대칭인 $\operatorname{Fill}(i, \jmath(-1), [1 : 0])$의 넓이도 $\tfrac{\pi}{2}$입니다. 두 집합을 붙이면 이상점 $\jmath(-1)$, $\jmath(1)$, $[1 : 0]$을 꼭짓점으로 하는 이상 삼각형이 되고, 넓이는 (4)의 (iii)대로 $\pi$입니다.
:::

:::example[꼭짓점 하나가 이상점인 삼각형]
$X = \tfrac{-1 + \sqrt{3}\,i}{2}$, $Y = \tfrac{\sqrt{2}}{2}(1 + i)$는 단위원의 점이고 $X = \exp(2\pi i/3)$, $Y = \exp(\pi i/4)$입니다. $\operatorname{Fill}(X, Y, [1 : 0])$의 넓이는 (4)의 증명의 식으로 $\tfrac{2\pi}{3} - \tfrac{\pi}{4} = \tfrac{5\pi}{12}$입니다. $X$의 각은 $\tfrac{\pi}{3}$, $Y$의 각은 $\tfrac{\pi}{4}$이고, $\pi - \tfrac{\pi}{3} - \tfrac{\pi}{4}$도 $\tfrac{5\pi}{12}$입니다.
:::

:::counterexample[넓이가 π/4 로 같지만 합동이 아닌 두 삼각형]
세 각이 $\tfrac{\pi}{4}$, $\tfrac{\pi}{4}$, $\tfrac{\pi}{4}$인 쌍곡 삼각형과 $\tfrac{\pi}{2}$, $\tfrac{\pi}{8}$, $\tfrac{\pi}{8}$인 쌍곡 삼각형은 [[hyperbolic-triangle-from-sides-or-angles|세 변이나 세 각으로 정해지는 삼각형]]의 (3)에 의해 있습니다. 각의 합이 모두 $\tfrac{3\pi}{4}$이므로 넓이는 모두 $\tfrac{\pi}{4}$입니다. 각이 다르므로 같은 항목의 (1)에 의해 두 삼각형은 꼭짓점의 순서를 어떻게 잡아도 합동이 아닙니다. 넓이는 세 각의 합만 기억합니다.
:::

:::counterexample[아래 변이 쌍곡 직선에 들지 않는 띠]
$\{z \in \mathfrak{H} : 0 \le \operatorname{Re} z \le 1,\ 1 \le \operatorname{Im} z\}$는 위로 끝없이 뻗고, 아래쪽 두 구석에서 경계가 직각으로 꺾입니다. (4)의 식을 흉내 내면 $\pi - \tfrac{\pi}{2} - \tfrac{\pi}{2} = 0$이지만 이 집합의 쌍곡 넓이는 $1$입니다. 가로 선분 $\operatorname{Im} z = 1$은 쌍곡 선분이 아니어서 이 집합은 채운 쌍곡 삼각형이 아닙니다.
:::

## 확인 질문

:::check[변의 길이를 얼마든지 늘리면 삼각형의 쌍곡 넓이도 얼마든지 커지는가?]
아닙니다. (5)에 의해 상반평면의 세 점을 꼭짓점으로 하는 삼각형의 넓이는 늘 $\pi$보다 작습니다. 넓이를 $\pi$에 가깝게 하려면 세 각의 합을 $0$에 가깝게 해야 하고, $\pi$가 되는 것은 세 꼭짓점이 모두 이상점일 때뿐입니다.
:::

:::check[세 점이 한 쌍곡 직선 위에 있으면 (5)의 식은 어떻게 되는가?]
$\operatorname{Fill}$은 세 점이 모두 놓이는 쌍곡 직선이 없을 때만 정의했으므로 (5)를 쓸 수 없습니다. 서로 다른 세 점이 한 쌍곡 직선 위에 있으면 세 각은 $0$, $0$, $\pi$이고 $\pi$에서 뺀 값은 $0$입니다. 세 점의 쌍곡 볼록 껍질은 쌍곡 선분이어서 넓이가 $0$이므로 식의 값과는 맞습니다.
:::

:::check[$\operatorname{Fill}(P, Q, R)$를 $[Q, R]_{\mathfrak{H}}$ 위의 점 $S$로 나누었을 때 넓이가 더해진다는 것과, 각의 결손이 더해진다는 것은 서로 맞는가?]
맞습니다. (5)에 의해 넓이가 각의 결손이므로 (4)의 (iii)은 [[angle-sum-of-a-hyperbolic-triangle|쌍곡 삼각형의 각의 합]]의 (2)와 같은 등식입니다. 두 조각의 각을 모두 더하면 $S$에서 $\pi$가 더 생기고, 조각이 둘이라 $\pi$를 두 번 쓰므로 꼭 상쇄됩니다.
:::
