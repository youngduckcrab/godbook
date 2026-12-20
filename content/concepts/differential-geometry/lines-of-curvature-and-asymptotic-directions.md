---
title: 곡률선과 점근 방향
title_en: Lines of Curvature and Asymptotic Directions
aliases: [곡률선, 점근 방향, 점근 곡선, line of curvature, asymptotic direction, asymptotic curve, 로드리그 판정]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "법곡률이 0 인 접방향을 점근 방향, 늘 점근 방향으로 달리는 곡선을 점근 곡선, 단위 접벡터가 늘 주방향인 곡선을 곡률선이라 한다. 점근 방향은 가우스 곡률이 0 이하인 점에만 있고, 음수이면 주방향이 이등분하는 두 직선 방향이다. 곡선이 곡률선인 것은 바늘의 변화가 속도의 실수배일 때이고, 직교 매개화에서 제2 기본 형식의 비대각 성분이 0 이면 좌표 곡선이 곡률선이다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, orthonormal-basis, basis, linear-independence, square-root-exists, inverse-cosine, interval, curves-and-mean-value-inequality, regular-curve, regular-parametrized-surface, angle-and-orthogonal-parametrization, examples-of-parametrized-surfaces, surface-of-revolution, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, first-fundamental-form, second-fundamental-form, shape-operator, examples-of-shape-operator, principal-curvatures, gauss-and-mean-curvature, curvatures-of-surface-of-revolution, examples-of-gauss-curvature, curve-on-a-parametrized-surface, normal-and-geodesic-curvature, normal-curvature-and-shape-operator, euler-formula-for-normal-curvature]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Definition (principal curvatures, line of curvature), p.47; Definition (asymptotic direction), Example 3, Corollary 2.4, Example 4, p.48; Example 6, p.49–50; Example 7, p.50–51; 2.2 Exercises, 연습문제 1, 4, 5, 8, 11, 15, p.53–55"
    checked: original
    note: "출처는 주곡률을 정의한 뒤 'A curve in M is called a line of curvature if its tangent vector at each point is a principal direction' 이라 하고(p.47), 'If the normal slice in direction V has zero curvature, i.e., if II_P(V, V) = 0, then we call V an asymptotic direction. A curve in M is called an asymptotic curve if its tangent vector at each point is an asymptotic direction' 이라 한다(p.48, 각주에 V ≠ 0). 두 정의가 이 항목의 정의 문단이다. Example 3 은 '곡면에 든 직선은 점근 곡선' 을 normal slice 로 보이고, (5)가 이것을 가속도가 0 인 곡선의 법곡률로 보인다. Corollary 2.4 는 'There is an asymptotic direction at P if and only if k₁k₂ ≤ 0' 이고 증명은 오일러 공식에서 tan²θ = −k₁/k₂ 를 푼다. (2)가 이 진술을 넓혀 방향을 모두 적는다. Example 4 는 나선면의 생성선과 나선이 점근 곡선이라 하고 계산을 연습문제 5 로 넘긴다. 확인 질문 '나선면에서 점근 방향은?' 이 같은 곡면의 점근 방향이다. Example 6 은 안장 (u, v, uv) 에서 'the u- and v-curves are asymptotic curves' 라 하고 주방향 √(1 + u²)x_u ± √(1 + v²)x_v 에서 곡률선을 v = ±(cosh c)u + (sinh c)√(1 + u²) 로 구하며 'When c = 0, we get v = ±u' 라 적는다. 예 '안장의 대각선은 곡률선이다' 가 이 c = 0 의 곡선이다. Example 7 은 원환면의 바깥 띠와 안쪽 띠의 수평원·수직원을 곡률선이라 한다. 연습문제 1 은 '... the parameter curves are lines of curvature, then F = m = 0 ... Conversely, prove that if F = m = 0, then the parameter curves are lines of curvature' 이고 (6)의 (i)과 (ii)가 이것이다(출처는 첫 방향에 'no umbilic points' 를 둔다. 반례 '배꼽점에서는 F ≠ 0 이어도 좌표 곡선이 곡률선일 수 있다' 가 그 가정이 쓰이는 곳이다). 연습문제 8(a) 는 'the principal directions bisect the asymptotic directions at a hyperbolic point' 이고 (2)의 (ii)의 ⟨a₊, b₁⟩ = ⟨a₋, b₁⟩ 이 이것이다. 연습문제 15(a) 는 'α is a line of curvature in M if and only if (n∘α)′(t) = k(t)α′(t)' 이고 (3)이 이것이다(출처의 S_P(V) = −D_Vn 이므로 부호가 출처의 k 와 반대인 −λ 로 적힌다). 연습문제 11 은 점근 곡선과 곡률선을 ℓ, m, n 과 E, F, G 의 식으로 판정하게 한다. (1)의 (i)이 점근 쪽이다."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, B Principal curvatures, p.93, surfaces-curvature.tex:110–124; 10.1 Exercise, p.93; 11.7 Exercise, p.100, surfaces-curvature.tex:590–602; 13 Saddle surfaces, A Definitions, p.110, saddle.tex:414–416"
    checked: original
    note: "출처는 'A smooth curve on a surface Σ that always runs in the principal directions is called a line of curvature of Σ' 라 하고(surfaces-curvature.tex:116), 'If k₁(p) ≠ k₂(p), then p has exactly two principal directions, which are perpendicular to each other; if k₁(p) = k₂(p), then all tangent directions at p are principal' 이라 적는다. (4)의 (i)이 둘째 경우를 곡선에 쓴 것이다. 10.1 Exercise 는 평면에 대해 거울대칭인 곡면이 그 평면과 만나는 곡선이 곡률선임을 보이게 한다. 11.7 Exercise 의 (a) 'Show that the parallels and meridians are lines of curvature on Σ' 가 (7)이다(출처는 x축 둘레로 돌린다). 점근 방향과 점근 곡선은 13장에서 'A tangent direction on a smooth surface with vanishing normal curvature is called asymptotic. A smooth curve that always runs in an asymptotic direction is called an asymptotic line' 로 정의된다. (1)의 (ii)가 이 정의와 이 항목의 정의가 같다는 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^3$의 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$, 전미분 $D\mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$와 $\mathbf{II}_{\mathbf{x}}(p)$는 [[second-fundamental-form|제2 기본 형식]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]], 주곡률 $k_{\mathbf{x},1}(p) \le k_{\mathbf{x},2}(p)$, 주방향, 배꼽점, 평면점은 [[principal-curvatures|주곡률과 주방향]], 가우스 곡률 $K_{\mathbf{x}}$와 평균 곡률 $H_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]], 법곡률 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$와 측지 곡률 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)$는 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 것이다. 구간은 [[interval]], 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], $\mathbf{x}$ 위의 곡선은 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이다.

**점근 방향.** $p \in U$라 하자. $v \in T_p\mathbf{x}$가 $0_{\mathbb{R}^3}$이 아니고
$$
\bigl\langle \operatorname{Shape}_{\mathbf{x}}(p)(v),\ v \bigr\rangle = 0
$$
일 때 $v$를 $\mathbf{x}$의 $p$에서의 **점근 방향**(asymptotic direction)이라 한다.

**점근 곡선과 곡률선.** $J$가 구간이고 $c : J \to \mathbb{R}^2$가 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이며 $\gamma = \mathbf{x} \circ c$라 하자. 모든 $t \in J$에서 $\gamma'(t)$가 $\mathbf{x}$의 $c(t)$에서의 점근 방향일 때 $c$를 $\mathbf{x}$의 **점근 곡선**(asymptotic curve)이라 하고, 모든 $t \in J$에서 $\mathbf{t}_\gamma(t)$가 $\mathbf{x}$의 $c(t)$에서의 주방향일 때 $c$를 $\mathbf{x}$의 **곡률선**(line of curvature)이라 한다. 두 이름은 매개변수 평면의 곡선 $c$에 붙이고, $\mathbf{x}$ 위의 곡선 $\gamma$를 두고도 같은 이름으로 부른다.

다음이 성립한다. 아래 (1)–(5)에서 $J$, $c$, $\gamma$는 위와 같다.

1. (법곡률로)
   - (i) $p \in U$이고 $h \in \mathbb{R}^2$가 $0_{\mathbb{R}^2}$이 아니며 $v = D\mathbf{x}(p)h$이면, $v$가 $p$에서의 점근 방향인 것은 정확히 $\langle \mathbf{II}_{\mathbf{x}}(p)h, h \rangle = L h_1^2 + 2M h_1 h_2 + N h_2^2 = 0$일 때이다($L$, $M$, $N$은 $p$에서의 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$의 값). $v$가 점근 방향이고 $a$가 $0$이 아닌 실수이면 $av$도 점근 방향이다.
   - (ii) $c$가 점근 곡선인 것은 정확히 모든 $t \in J$에서 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) = 0$일 때이다.
2. (점근 방향의 개수) $p \in U$이고 $k_1 = k_{\mathbf{x},1}(p)$, $k_2 = k_{\mathbf{x},2}(p)$, $K = K_{\mathbf{x}}(p)$이며, $b_1, b_2$는 [[euler-formula-for-normal-curvature|법곡률의 오일러 공식]]의 정규직교 기저($j = 1, 2$에서 $b_j$는 $k_j$에 속하는 주방향)라 하자.
   - (i) $p$에서의 점근 방향이 있는 것은 정확히 $K \le 0$일 때이다.
   - (ii) $K < 0$이면
     $$
     \begin{aligned}
     \alpha &= \sqrt{\frac{k_2}{k_2 - k_1}}, \\
     \beta &= \sqrt{\frac{-k_1}{k_2 - k_1}}
     \end{aligned}
     $$
     은 양수이고, 길이가 $1$인 점근 방향은 정확히 서로 다른 네 벡터 $\pm\alpha\, b_1 \pm \beta\, b_2$이다(부호는 따로 고른다). $a_+ = \alpha\, b_1 + \beta\, b_2$, $a_- = \alpha\, b_1 - \beta\, b_2$로 두면(글자 $\alpha$, $\beta$, $a_\pm$는 이 번호 안에서만 쓴다)
     $$
     \begin{aligned}
     \langle a_+, b_1 \rangle &= \langle a_-, b_1 \rangle = \alpha, \\
     \langle a_+, a_- \rangle &= \frac{2H_{\mathbf{x}}(p)}{k_2 - k_1}
     \end{aligned}
     $$
     이다. 곧 $b_1$은 두 점근 방향 $a_+$, $a_-$와 같은 각을 이룬다.
   - (iii) $K = 0$이고 $p$가 평면점이 아니면, $k_1 = 0 < k_2$일 때 길이가 $1$인 점근 방향은 정확히 $\pm b_1$이고, $k_1 < 0 = k_2$일 때 정확히 $\pm b_2$이다.
   - (iv) $p$가 평면점이면 $T_p\mathbf{x}$의 $0_{\mathbb{R}^3}$이 아닌 모든 원소가 점근 방향이다.
3. (곡률선의 판정) $c$가 곡률선인 것은 정확히 모든 $t \in J$에서
   $$
   (\nu_{\mathbf{x}} \circ c)'(t) = -\lambda\,\gamma'(t)
   $$
   인 실수 $\lambda$가 있을 때이다. 이때 그 $\lambda$는 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$이고, $k_{\mathbf{x},1}(c(t))$나 $k_{\mathbf{x},2}(c(t))$이다.
4. (배꼽점과 평면점)
   - (i) 모든 $t \in J$에서 $c(t)$가 배꼽점이면 $c$는 곡률선이다.
   - (ii) 모든 $t \in J$에서 $c(t)$가 평면점이면 $c$는 곡률선이면서 점근 곡선이다.
5. (직선) $a$, $w \in \mathbb{R}^3$, $w \ne 0_{\mathbb{R}^3}$이고 모든 $t \in J$에서 $\gamma(t) = a + tw$이면, 모든 $t \in J$에서 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) = \kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = 0$이고 $c$는 점근 곡선이다.
6. (좌표 곡선) $p \in U$이고 $E$, $F$, $G$, $L$, $M$, $N$은 $p$에서의 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$, $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$의 값이라 하자.
   - (i) $F = M = 0$이면 $\operatorname{Shape}_{\mathbf{x}}(p)(\partial_1 \mathbf{x}(p)) = (L/E)\,\partial_1 \mathbf{x}(p)$이고 $\operatorname{Shape}_{\mathbf{x}}(p)(\partial_2 \mathbf{x}(p)) = (N/G)\,\partial_2 \mathbf{x}(p)$이다. 따라서 $E^{-1/2}\partial_1 \mathbf{x}(p)$는 $L/E$에, $G^{-1/2}\partial_2 \mathbf{x}(p)$는 $N/G$에 속하는 주방향이다. 특히 모든 점에서 $F_{\mathbf{x}} = M_{\mathbf{x}} = 0$이면, 실수 $v_0$, $u_0$에 대하여 구간 $J$ 위에서 $t$에서의 값이 $(t, v_0)$인 곡선과 $(u_0, t)$인 곡선은 값이 모두 $U$에 있는 한 곡률선이다.
   - (ii) $p$가 배꼽점이 아니고 $\partial_1 \mathbf{x}(p)$와 $\partial_2 \mathbf{x}(p)$가 모두 $\operatorname{Shape}_{\mathbf{x}}(p)$의 고유벡터이면 $F = M = 0$이다.
7. (회전면) $I$가 구간이면서 $\mathbb{R}$의 열린집합이고 $\alpha : I \to \mathbb{R}^2$가 $2$번 연속미분가능한 정칙 곡선이며 모든 $t \in I$에서 $\alpha_1(t) > 0$이라 하자. [[surface-of-revolution|회전면]] $\mathbf{x}_\alpha : U_I \to \mathbb{R}^3$에서, 실수 $v$마다 $t \in I$에서의 값이 $(t, v)$인 곡선 $I \to \mathbb{R}^2$와 $t_0 \in I$마다 $s$에서의 값이 $(t_0, s)$인 곡선 $\mathbb{R} \to \mathbb{R}^2$는 $\mathbf{x}_\alpha$의 곡률선이다. 곧 경선과 위선은 곡률선이다.
:::

:::english
Let $\mathbf{x}$ be a $C^2$ regular parametrized surface. A nonzero $v \in T_p\mathbf{x}$ with $\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), v \rangle = 0$ is an **asymptotic direction** at $p$. A $C^2$ regular curve $c$ in $U$ with $\gamma = \mathbf{x} \circ c$ is an **asymptotic curve** if every $\gamma'(t)$ is an asymptotic direction at $c(t)$, and a **line of curvature** if every $\mathbf{t}_\gamma(t)$ is a principal direction at $c(t)$.
1. $v = D\mathbf{x}(p)h$ is asymptotic iff $Lh_1^2 + 2Mh_1h_2 + Nh_2^2 = 0$; $c$ is asymptotic iff $\kappa_{\mathrm{n}}^{\mathbf{x}}[c] \equiv 0$.
2. An asymptotic direction exists at $p$ iff $K_{\mathbf{x}}(p) \le 0$. If $K < 0$, the unit asymptotic directions are exactly $\pm\alpha b_1 \pm \beta b_2$ with $\alpha = \sqrt{k_2/(k_2 - k_1)}$, $\beta = \sqrt{-k_1/(k_2 - k_1)}$; $b_1$ makes equal angles with $a_\pm = \alpha b_1 \pm \beta b_2$, and $\langle a_+, a_- \rangle = 2H_{\mathbf{x}}(p)/(k_2 - k_1)$. If $K = 0$ and $p$ is not planar, they are $\pm b_1$ (if $k_1 = 0$) or $\pm b_2$ (if $k_2 = 0$). At a planar point every nonzero tangent vector is asymptotic.
3. (Rodrigues) $c$ is a line of curvature iff for every $t$ there is $\lambda$ with $(\nu_{\mathbf{x}} \circ c)'(t) = -\lambda\gamma'(t)$; then $\lambda = \kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$ is a principal curvature at $c(t)$.
4. A curve through umbilic points only is a line of curvature; through planar points only, also an asymptotic curve.
5. If $\gamma(t) = a + tw$ with $w \ne 0$, then $\kappa_{\mathrm{n}} = \kappa_{\mathrm{g}} = 0$ and $c$ is asymptotic.
6. If $F = M = 0$ at $p$, then $\partial_1 \mathbf{x}(p)$, $\partial_2 \mathbf{x}(p)$ are eigenvectors with eigenvalues $L/E$, $N/G$; if $F = M = 0$ everywhere, coordinate curves are lines of curvature. Conversely, at a non-umbilic point where both coordinate vectors are eigenvectors, $F = M = 0$.
7. Meridians and parallels of a surface of revolution are lines of curvature.
:::

## 직관

법곡률은 접방향마다 정해지는 수이고, 오일러 공식에 의해 두 주곡률 사이를 오갑니다. 그 값이 $0$이 되는 방향이 점근 방향입니다. 두 주곡률의 부호가 같으면, 곧 가우스 곡률이 양수이면, 법곡률은 $0$을 지나지 않으므로 점근 방향이 없습니다. 가우스 곡률이 음수이면 법곡률이 음수에서 양수로 넘어가는 곳이 두 번 있고, 그 두 방향은 첫째 주방향 $b_1$의 양쪽에 같은 각으로 놓입니다((2)의 (ii)). 안장에 놓인 직선이 점근 곡선인 것은 직선의 가속도가 $0$이어서 법곡률이 $0$이기 때문입니다((5)).

곡률선은 늘 주방향으로 달리는 곡선입니다. 주방향은 바늘을 그 방향으로 움직일 때 바늘이 진행 방향과 같은 쪽으로만 기우는 방향이므로, 곡선을 따라 바늘의 변화가 늘 속도의 실수배인 곡선이 곡률선입니다((3)). 배꼽점에서는 모든 방향이 주방향이므로 아무 곡선이나 곡률선이 됩니다. 그래서 (6)의 (ii)처럼 "좌표 방향이 주방향이면 $F = M = 0$"을 말할 때는 배꼽점을 빼야 합니다.

## 증명

:::idea
점근 방향은 오일러 공식의 (3)의 (ii)를 값 $\lambda = 0$에 쓰면 모두 적힌다. $0$이 두 주곡률 사이에 있는 것이 $K \le 0$이다. 곡률선의 판정은 모양 연산자가 곡선을 따라 바늘의 변화를 준다는 것(모양 연산자의 (2))을 고유벡터의 정의에 넣은 것이다. 좌표 곡선은 $F = M = 0$일 때 모양 연산자의 행렬이 대각이라는 것에서 나온다.
:::

:::hint[힌트 1]
(2)에서 $K = k_1k_2 \le 0$인 것은 $k_1 \le 0 \le k_2$와 같다. 그런데 오일러 공식의 (3)의 (ii)는 $k_1 < k_2$일 때 값이 $\lambda$인 방향을 모두 준다.
:::

:::hint[힌트 2]
(6)의 (i)에서 $F = 0$이면 $E^{-1/2}\partial_1 \mathbf{x}(p)$, $G^{-1/2}\partial_2 \mathbf{x}(p)$는 $T_p\mathbf{x}$의 정규직교 기저이다. $\operatorname{Shape}_{\mathbf{x}}(p)(\partial_1 \mathbf{x}(p))$를 이 기저로 전개하는 계수는 모양 연산자의 (3)으로 구한다.
:::

:::proof
아래에서 $S = \operatorname{Shape}_{\mathbf{x}}(p)$로 줄여 쓴다($p$는 각 번호의 점이다).

**(1)** (i) [[shape-operator|모양 연산자]]의 (3)을 $k = h$에 쓰면 $\langle S(v), v \rangle = \langle \mathbf{II}_{\mathbf{x}}(p)h, h \rangle = Lh_1^2 + 2Mh_1h_2 + Nh_2^2$이다. [[tangent-plane-of-parametrized-surface|접평면]]의 (1)에 의해 $v \in T_p\mathbf{x}$이고, [[regular-parametrized-surface|정칙 매개 곡면]]의 정의의 (다)에 의해 $D\mathbf{x}(p)$는 단사이므로 $h \ne 0_{\mathbb{R}^2}$이면 $v \ne 0_{\mathbb{R}^3}$이다. $S$가 선형이므로 $\langle S(av), av \rangle = a^2\langle S(v), v \rangle$이고, $a \ne 0$이면 $av \ne 0_{\mathbb{R}^3}$이다.

(ii) [[normal-curvature-and-shape-operator|법곡률은 방향에만 의존한다]]의 (1)에 의해 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) = \langle S(\gamma'(t)), \gamma'(t) \rangle / \lVert \gamma'(t) \rVert^2$이고($S$는 $c(t)$에서의 것), 정칙 곡선이므로 $\gamma'(t) \ne 0_{\mathbb{R}^3}$이다. [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (1)에 의해 $\gamma'(t) \in T_{c(t)}\mathbf{x}$이다. 따라서 $\gamma'(t)$가 점근 방향인 것은 정확히 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) = 0$일 때이다.

**(2)** (1)의 (i)에 의해 점근 방향 $v$가 있으면 $\lVert v \rVert^{-1}v$도 점근 방향이므로, 길이가 $1$인 점근 방향만 보면 된다. 그것은 $\langle S(v), v \rangle = 0$인 단위벡터 $v \in T_p\mathbf{x}$이다. [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (1)에 의해 $K = k_1k_2$이다.

(i) [[euler-formula-for-normal-curvature|법곡률의 오일러 공식]]의 (3)의 (iii)에 의해 그런 $v$가 있는 것은 정확히 $k_1 \le 0 \le k_2$일 때이다. 가우스 곡률과 평균 곡률의 (4)의 (i)에 의해 $K > 0$인 것은 정확히 $0 < k_1$이거나 $k_2 < 0$일 때, 곧 $k_1 \le 0 \le k_2$가 아닐 때이다($k_1 \le k_2$). 따라서 점근 방향이 있는 것은 정확히 $K \le 0$일 때이다.

(ii) 가우스 곡률과 평균 곡률의 (4)의 (ii)에 의해 $k_1 < 0 < k_2$이다. 오일러 공식의 (3)의 (ii)를 $\lambda = 0$에 쓰면 그 $\alpha$, $\beta$가 여기의 것이고, $0$이 $k_1$과 $k_2$ 사이에 엄격하게 있으므로 $\alpha$, $\beta > 0$이며 네 벡터는 서로 다르다. [[orthonormal-basis|정규직교 기저]]의 (3)에 의해 $\langle a_\pm, b_1 \rangle = \alpha$이고 $\langle a_+, a_- \rangle = \alpha^2 - \beta^2 = (k_2 + k_1)/(k_2 - k_1)$이다. 가우스 곡률과 평균 곡률의 (1)에 의해 $k_1 + k_2 = 2H_{\mathbf{x}}(p)$이다. $\lVert a_\pm \rVert = \lVert b_1 \rVert = 1$이므로 [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 각의 정의에 의해 $\angle(b_1, a_+) = \angle(b_1, a_-) = \arccos\alpha$이다.

(iii) 가우스 곡률과 평균 곡률의 (4)의 (iii)과 (iv)에 의해 $k_1 = 0$이거나 $k_2 = 0$이고 둘 다 $0$은 아니다. $k_1 \le k_2$이므로 $k_1 = 0 < k_2$이거나 $k_1 < 0 = k_2$이다. 앞의 경우 $\lambda = 0 = k_1$에 오일러 공식의 (3)의 (ii)를 쓰면 정확히 $\pm b_1$이고, 뒤의 경우 $\lambda = k_2$에 쓰면 정확히 $\pm b_2$이다.

(iv) [[principal-curvatures|주곡률과 주방향]]의 (5)에 의해 $S$는 영사상이므로 모든 $v$에서 $\langle S(v), v \rangle = 0$이다.

**(3)** $t \in J$라 하고 $q = c(t)$, $S = \operatorname{Shape}_{\mathbf{x}}(q)$라 하자. 모양 연산자의 (2)에 의해 $(\nu_{\mathbf{x}} \circ c)'(t) = -S(\gamma'(t))$이고, [[regular-curve|정칙 곡선과 단위 접벡터]]의 (2)의 (i)에 의해 $\gamma'(t) = \lVert \gamma'(t) \rVert\,\mathbf{t}_\gamma(t)$, $\lVert \gamma'(t) \rVert > 0$이다. 주방향의 정의에 의해 $\mathbf{t}_\gamma(t)$가 주방향인 것은 정확히 어떤 $\lambda$에서 $S(\mathbf{t}_\gamma(t)) = \lambda\,\mathbf{t}_\gamma(t)$일 때이고($\mathbf{t}_\gamma(t)$는 길이가 $1$이어서 $0_{\mathbb{R}^3}$이 아니다), $S$가 선형이므로 이것은 $S(\gamma'(t)) = \lambda\,\gamma'(t)$, 곧 $(\nu_{\mathbf{x}} \circ c)'(t) = -\lambda\,\gamma'(t)$와 같다. 이때 법곡률은 방향에만 의존한다의 (1)에 의해 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) = \langle S(\mathbf{t}_\gamma(t)), \mathbf{t}_\gamma(t) \rangle = \lambda$이고, $\lambda$는 $S$의 고윳값이므로 주곡률과 주방향의 (1)에 의해 $k_{\mathbf{x},1}(q)$나 $k_{\mathbf{x},2}(q)$이다.

**(4)** (i) 주곡률과 주방향의 (4)의 (가)에서 (다)로 가는 방향에 의해 배꼽점에서는 길이가 $1$인 모든 접벡터가 주방향이다. 매개 곡면 위의 곡선의 (1)과 정칙 곡선의 (2)의 (i)에 의해 $\mathbf{t}_\gamma(t)$는 $T_{c(t)}\mathbf{x}$의 길이가 $1$인 원소이다.

(ii) 주곡률과 주방향의 (5)에 의해 평면점은 배꼽점이므로 (i)에 의해 곡률선이다. (2)의 (iv)에 의해 $\gamma'(t)$는 점근 방향이다.

**(5)** [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해 모든 $t$에서 $\gamma'(t) = w$이고 $\gamma''(t) = 0_{\mathbb{R}^3}$이다. [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 정의에서 두 곡률의 분자가 $\gamma''(t)$와의 내적이므로 둘 다 $0$이고, (1)의 (ii)에 의해 $c$는 점근 곡선이다.

**(6)** (i) [[first-fundamental-form|제1 기본 형식]]의 정의에 의해 $\lVert \partial_1 \mathbf{x}(p) \rVert^2 = E > 0$, $\lVert \partial_2 \mathbf{x}(p) \rVert^2 = G > 0$이고, $F = 0$이므로 $e = E^{-1/2}\partial_1 \mathbf{x}(p)$, $\tilde{e} = G^{-1/2}\partial_2 \mathbf{x}(p)$(두 글자는 이 증명 안에서만 쓴다)는 정규직교 열이다. 접평면의 (1)에 의해 $T_p\mathbf{x}$의 차원이 $2$이므로 정규직교 기저의 (1)에 의해 $e, \tilde{e}$는 $T_p\mathbf{x}$의 정규직교 기저이다. 모양 연산자의 (3)에 의해 $\langle S(\partial_1 \mathbf{x}(p)), \partial_1 \mathbf{x}(p) \rangle = L$, $\langle S(\partial_1 \mathbf{x}(p)), \partial_2 \mathbf{x}(p) \rangle = M = 0$이므로, 정규직교 기저의 (2)에 의해
$$
\begin{aligned}
S(\partial_1 \mathbf{x}(p)) &= \langle S(\partial_1 \mathbf{x}(p)), e \rangle\, e \\
&\quad + \langle S(\partial_1 \mathbf{x}(p)), \tilde{e} \rangle\, \tilde{e} \\
&= E^{-1}L\,\partial_1 \mathbf{x}(p)
\end{aligned}
$$
이다. 같은 계산으로 $S(\partial_2 \mathbf{x}(p)) = G^{-1}N\,\partial_2 \mathbf{x}(p)$이다. 따라서 $e$는 $L/E$에, $\tilde{e}$는 $N/G$에 속하는 주방향이다. 모든 점에서 $F_{\mathbf{x}} = M_{\mathbf{x}} = 0$이고 $c(t) = (t, v_0)$이면 매개 곡면 위의 곡선의 (1)에 의해 $\gamma'(t) = \partial_1 \mathbf{x}(c(t))$이므로 $\mathbf{t}_\gamma(t) = E_{\mathbf{x}}(c(t))^{-1/2}\partial_1 \mathbf{x}(c(t))$는 $c(t)$에서의 주방향이다. $c$의 성분은 일차식이고 $c'(t) = (1, 0)$이므로 $c$는 $2$번 연속미분가능한 정칙 곡선이다([[regular-curve|정칙 곡선과 단위 접벡터]]의 (4)의 (i)). $t$에서의 값이 $(u_0, t)$인 곡선도 같다.

(ii) $\partial_1 \mathbf{x}(p)$, $\partial_2 \mathbf{x}(p)$가 속하는 고윳값을 $\mu_1$, $\mu_2$라 하자. $\mu_1 = \mu_2$이면 $S$가 선형이고 $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$가 기저이므로 모든 $v$에서 $S(v) = \mu_1 v$이고, $0_{\mathbb{R}^3}$이 아닌 모든 접벡터가 고유벡터이어서 주곡률과 주방향의 (4)의 (다)에서 (가)로 가는 방향에 의해 $p$가 배꼽점이 된다. 따라서 $\mu_1 \ne \mu_2$이고, 주곡률과 주방향의 (1)에 의해 둘은 $k_{\mathbf{x},1}(p)$와 $k_{\mathbf{x},2}(p)$이다. 같은 항목의 (4)의 마지막 문단에 의해 $\partial_1 \mathbf{x}(p)$와 $\partial_2 \mathbf{x}(p)$는 각각 (1)의 $u_1$이나 $u_2$의 실수배이고 서로 다른 쪽의 실수배이므로 수직이다. 곧 $F = 0$이다. 모양 연산자의 (3)에 의해 $M = \langle S(\partial_1 \mathbf{x}(p)), \partial_2 \mathbf{x}(p) \rangle = \mu_1\langle \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle = \mu_1 F = 0$이다.

**(7)** [[surface-of-revolution|회전면]]의 (1)에 의해 $\mathbf{x}_\alpha$는 $2$번 연속미분가능한 정칙 매개 곡면이다. 두 곡선은 성분이 일차식이므로 $2$번 연속미분가능한 정칙 곡선이고 값이 모두 $U_I$에 있다. 매개 곡면 위의 곡선의 (1)에 의해 첫째 곡선의 $t$에서의 속도는 $\partial_1 \mathbf{x}_\alpha((t, v))$, 둘째 곡선의 $s$에서의 속도는 $\partial_2 \mathbf{x}_\alpha((t_0, s))$이고, 회전면의 (1)에 의해 그 길이는 $\lVert \alpha'(t) \rVert$와 $\alpha_1(t_0)$이다. 따라서 단위 접벡터는 $\lVert \alpha'(t) \rVert^{-1}\partial_1 \mathbf{x}_\alpha((t, v))$와 $\alpha_1(t_0)^{-1}\partial_2 \mathbf{x}_\alpha((t_0, s))$이고, [[curvatures-of-surface-of-revolution|회전면의 곡률]]의 (2)의 (iii)에 의해 둘 다 주방향이다.
:::

## 예시와 반례

:::example[안장의 대각선은 곡률선이다]
[[examples-of-shape-operator|모양 연산자의 예]]의 (3)의 안장 $\mathbf{x}(p) = (p_1, p_2, p_1p_2)$에서 $c(t) = (t, t)$($t \in \mathbb{R}$)를 보자. $\gamma(t) = (t, t, t^2)$, $\gamma'(t) = (1, 1, 2t)$이다. [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (i)에 의해 $\nu_{\mathbf{x}}(p) = w^{-1}(-p_2, -p_1, 1)$, $w = \sqrt{1 + p_1^2 + p_2^2}$이므로, $m(t) = \sqrt{1 + 2t^2}$로 두면 $\nu_{\mathbf{x}}(c(t)) = m(t)^{-1}(-t, -t, 1)$이다. 성분마다 미분하면
$$
\begin{aligned}
&(\nu_{\mathbf{x}} \circ c)'(t) \\
&\quad = \frac{(-1, -1, 0)}{m(t)} - \frac{2t\,(-t, -t, 1)}{m(t)^3} \\
&\quad = -\frac{(1, 1, 2t)}{m(t)^3}
\end{aligned}
$$
이다($m' = 2t/m$). 곧 $(\nu_{\mathbf{x}} \circ c)'(t) = -m(t)^{-3}\gamma'(t)$이므로 (3)에 의해 $c$는 곡률선이고 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) = (1 + 2t^2)^{-3/2}$이다. [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (6)의 (iv)에 $p_1 = p_2 = t$를 넣으면 $k_{\mathbf{x},2}(c(t)) = (-t^2 + (1 + t^2))w^{-3} = (1 + 2t^2)^{-3/2}$이어서, 이 값은 둘째 주곡률이다. 한편 $t$에서의 값이 $(t, v_0)$인 좌표 곡선이 주는 곡선은 $(t, v_0, v_0 t)$로 직선이므로 (5)에 의해 점근 곡선이다.
:::

:::counterexample[배꼽점에서는 F ≠ 0 이어도 좌표 곡선이 곡률선일 수 있다]
(6)의 (ii)에는 배꼽점이 아니라는 가정이 필요하다. [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (3)의 위반구 $\mathbf{x}(p) = (p_1, p_2, h(p))$, $h(p) = \sqrt{r^2 - p_1^2 - p_2^2}$를 보자. $\partial_j \mathbf{x}(p)$는 $e_j$에 $\partial_j h(p) = -p_j/h(p)$배의 $e_3$을 더한 것이므로 $F_{\mathbf{x}}(p) = \partial_1 h(p)\,\partial_2 h(p) = p_1p_2/h(p)^2$이고, $p_1p_2 \ne 0$이면 $0$이 아니다. 그런데 [[examples-of-shape-operator|모양 연산자의 예]]의 (1)의 (iii)에 의해 위반구에서는 그 항목의 $\sigma$가 $1$이고 그 (1)의 (ii)에 의해 모든 $v$에서 $\operatorname{Shape}_{\mathbf{x}}(p)(v) = -r^{-1}v$이므로 모든 점이 배꼽점이고, (4)의 (i)에 의해 좌표 곡선을 비롯한 모든 곡선이 곡률선이다. $\partial_1 \mathbf{x}(p)$와 $\partial_2 \mathbf{x}(p)$는 둘 다 고유벡터이지만 서로 수직이 아니다.
:::

## 확인 질문

:::check[나선면에서 점근 방향은?]
[[examples-of-shape-operator|모양 연산자의 예]]의 (4)에 의해 나선면에서 $E = 1$, $F = 0$, $G = w^2$, $L = N = 0$이고 $\det \operatorname{Shape}_{\mathbf{x}}(p) = -b^2/w^4 < 0$이다. (1)의 (i)에서 $h = (1, 0)$과 $h = (0, 1)$이면 $Lh_1^2 + 2Mh_1h_2 + Nh_2^2$이 $L = 0$, $N = 0$이므로 $\partial_1 \mathbf{x}(p)$와 $\partial_2 \mathbf{x}(p)$는 점근 방향이다. $K < 0$이므로 (2)의 (ii)에 의해 길이가 $1$인 점근 방향은 정확히 네 개이고, 그것은 $\pm\partial_1 \mathbf{x}(p)$와 $\pm w^{-1}\partial_2 \mathbf{x}(p)$이다. 두 방향이 수직이므로 (2)의 (ii)의 식에서 $H_{\mathbf{x}}(p) = 0$이고, 이것은 가우스 곡률과 평균 곡률의 (6)의 (v)와 맞는다. 좌표 곡선은 모두 점근 곡선이다.
:::

:::check[원뿔에서 점근 방향은?]
[[examples-of-gauss-curvature|가우스 곡률의 예]]의 (4)의 원뿔에서 $k_{\mathbf{x},1}(p) = 0 < k_{\mathbf{x},2}(p)$이므로 $K = 0$이고 평면점이 아니다. (2)의 (iii)에 의해 길이가 $1$인 점근 방향은 $0$에 속하는 주방향 $\pm b_1$뿐이다. 원뿔은 생성 곡선 $\alpha(t) = (t, t)$의 회전면이고 $\lambda_\alpha(p_1) = 1/(\sqrt{2}\,p_1) \ne 0$이다. [[curvatures-of-surface-of-revolution|회전면의 곡률]]의 (2)의 (i)에서 $\lambda_\alpha \le k_\alpha$이면 $k_{\mathbf{x},1}(p) = \lambda_\alpha \ne 0$이 되므로 $k_\alpha \le \lambda_\alpha$이고 $k_\alpha = k_{\mathbf{x},1}(p) = 0$이다. 같은 항목의 (2)의 (iii)에 의해 $0$에 속하는 주방향은 경선 방향 $\pm 2^{-1/2}\partial_1 \mathbf{x}(p)$이다($\lVert \alpha' \rVert = \sqrt{2}$). $t$에서의 값이 $t(\cos v, \sin v, 1)$인 경선은 직선이어서 (5)로도 점근 곡선이다.
:::
