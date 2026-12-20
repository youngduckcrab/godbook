---
title: 각과 직교 매개화
title_en: Angles and Orthogonal Parametrizations
aliases: [두 벡터 사이의 각, 곡면 위의 각, 직교 매개화, 등각 매개화, angle between vectors, orthogonal parametrization, conformal parametrization]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "영벡터가 아닌 두 벡터 사이의 각 ∠(v, w) 를 아크코사인으로 정의하고, 정칙 매개 곡면 위의 두 접벡터 사이의 각을 제1 기본 형식으로 계산한다. 두 좌표 방향 사이의 각의 코사인은 F_𝐱/√(E_𝐱G_𝐱) 이다. 모든 점에서 F_𝐱 = 0 인 매개화를 직교 매개화, 거기에 더해 E_𝐱 = G_𝐱 인 것을 등각 매개화라 하고, 직교 매개화에서는 정규화한 두 편도함수와 단위 법벡터가 양의 방향 정규직교 기저라는 것과 등각 매개화는 정확히 매개변수 평면의 각을 곡면 위에서 지키는 매개화임을 보인다. 회전면은 직교 매개화이고 현수면은 등각 매개화이다."
requires: [real-function-space, standard-inner-product, inner-product-space, norm-in-inner-product-space, cauchy-schwarz-inequality, orthogonal-matrix, rigid-motion-of-rn, linear-map, cross-product, orthonormal-list, positively-oriented-orthonormal-basis, inverse-cosine, cosine-and-sine, hyperbolic-cosine-and-sine, regular-parametrized-surface, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, examples-of-parametrized-surfaces, surface-of-revolution, first-fundamental-form, curve-on-a-parametrized-surface]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, conformal, p.40, Exercises 2.1 의 3, p.41, Exercises 2.1 의 6, 10, p.42; 2.2 The Gauss Map and the Second Fundamental Form, Example 6, p.49; 2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Proposition 4.2, p.70; 3.1 Holonomy and the Gauss-Bonnet Theorem, p.79; 3.3 Surface Theory with Differential Forms, p.101–102"
    checked: original
    note: "출처는 매개화 x(u, v) 가 모든 P 에서 uv 평면에서 잰 각과 T_P M 에서 대응하는 각이 같을 때 conformal 이라 부르고, 이것이 E = G, F = 0 과 같다는 것을 Exercise 6 으로 남긴다(p.40, p.42). 이 항목의 등각 매개화의 정의와 (4)가 그 연습문제의 진술이다. Proposition 4.2 의 증명(p.70)은 X 와 Y 사이의 각 θ 에 대한 cos θ = X · Y/‖X‖‖Y‖ 를 'famous formula' 로 쓴다. 이 항목의 각의 정의와 같은 식이다. Exercise 3(p.41)은 반지름 a 인 구면 a(sin u cos v, sin u sin v, cos u), 원환면, 나선면, 현수면 a(cosh u cos v, cosh u sin v, u) 의 E, F, G 를 구하게 한다. 이 항목의 (5)의 (i)의 구면 좌표·원환면과 (5)의 (ii)의 현수면(a = 1)이 같은 대상이고, 확인 질문 '구면 좌표 $\\mathbf{x}(p) = r(\\cos p_1 \\cos p_2,\\ \\cos p_1 \\sin p_2,\\ \\sin p_1)$을 띠 $|p_1| < \\pi/2$로 제한한 것은 등각 매개화인가?' 의 E, F, G 도 그 계산과 같은 발상이다(출처의 u 는 북극에서 잰 각이다). Exercise 10(p.42)은 평면의 극좌표 x(u, v) = (u cos v, u sin v, 0) 의 E, F, G 를 다른 매개화와 비교하게 한다. 예 '평면의 극좌표는 직교 매개화이지만 등각 매개화가 아니다' 와 같은 사상이다. 2.2절 Example 6(p.49)은 안장 곡면 x(u, v) = (u, v, uv) 의 E = 1 + v², F = uv, G = 1 + u² 를 계산한다. 예 '안장 모양 곡면의 좌표 방향 사이의 각' 은 그 값으로 각을 계산한 것이다. 3장 1절(p.79)은 직교 매개화에서 e₁ = x_u/√E, e₂ = x_v/√G 로 두고, 이것이 곡선의 경우처럼 각 점에서 접평면의 정규직교 기저를 준다고 적는다. 3장 3절(p.101–102)은 각 점에서 ℝ³ 의 정규직교 기저이고 e₁, e₂ 가 접평면의 기저이며 e₃ = n 인 움직이는 틀을 쓰고, x_u, x_v 에 그람–슈미트 과정을 쓰면 그런 틀을 얻는다고 적는다. 이 항목의 (3)의 (iii)은 직교 매개화에서 그 틀이 정규화만으로 얻어지고 셋째 벡터가 단위 법벡터라는 것이다."
  - ref: petrunin-curves-and-surfaces
    loc: "2 Length, H Spherical curves, p.24, length-new.tex:486; 18 Semigeodesic charts, C Gauss curvature, p.151, polar-chart.tex:152–155, p.154, polar-chart.tex:364–365; 18.7 Exercise, p.154–155, polar-chart.tex:429–441"
    checked: original
    note: "출처는 벡터 u, v 사이의 각을 ∡(u, v) 로 쓰고 'Recall that' 로 들여온다(p.24). 출처는 모든 (u, v) 에서 s_u ⊥ s_v 인 차트를 orthogonal 이라 부른다(p.154). 이 항목의 직교 매개화와 같은 정의이다. 같은 절의 앞(p.151)은 v 를 고정할 때마다 u 의 곡선 s(u, v) 가 단위 속력 측지선이고 s_u ⊥ s_v 인 semigeodesic 사상에서 단위 법벡터 ν 와 벡터 s_u, ν × s_u 를 정규직교 틀(orthonormal frame)로 쓴다. 이 항목의 (3)의 (iii)은 직교 매개화 일반에서 두 편도함수를 정규화한 것과 ν_𝐱 가 그런 틀이라는 것이다. 18.7 Exercise 는 b = |s_u| = |s_v| 이고 s_u ⊥ s_v 인 차트를 conformal chart, b 를 conformal factor 라 부르고 그런 차트의 가우스 곡률의 식을 보이게 한다(p.154–155). 이 항목의 등각 매개화와 같은 조건이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 아크코사인 $\arccos$와 원주율 $\pi$는 [[inverse-cosine|아크코사인]]의 것이다. $\mathbb{R}^2$, $\mathbb{R}^3$, 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$, 전미분 $D\mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$, $\mathbf{I}_{\mathbf{x}}(p)$는 [[first-fundamental-form|제1 기본 형식]], 매개 곡면 위의 곡선은 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 것이다. $U$는 $\mathbb{R}^2$의 열린집합이다.

**두 벡터 사이의 각.** $v$, $w \in \mathbb{R}^n$이 영벡터가 아니라 하자. 아래 (1)의 (i)에 의해 $-1 \le \langle v, w \rangle (\lVert v \rVert \lVert w \rVert)^{-1} \le 1$이므로
$$
\angle(v, w) = \arccos \frac{\langle v, w \rangle}{\lVert v \rVert\,\lVert w \rVert}
$$
가 정해진다. 이 실수를 $v$와 $w$ **사이의 각**(angle)이라 한다. 영벡터와 다른 벡터 사이의 각은 정하지 않는다.

**직교 매개화와 등각 매개화.** 정칙 매개 곡면 $\mathbf{x} : U \to \mathbb{R}^3$이 모든 $p \in U$에서 $F_{\mathbf{x}}(p) = 0$을 만족할 때 $\mathbf{x}$를 **직교 매개화**(orthogonal parametrization)라 한다. 직교 매개화 $\mathbf{x}$가 모든 $p \in U$에서 $E_{\mathbf{x}}(p) = G_{\mathbf{x}}(p)$도 만족하면 $\mathbf{x}$를 **등각 매개화**(conformal parametrization)라 한다.

다음이 성립한다.

1. (각의 성질) $v$, $w \in \mathbb{R}^n$이 영벡터가 아니라 하자.
   - (i) $-1 \le \langle v, w \rangle (\lVert v \rVert \lVert w \rVert)^{-1} \le 1$이고, $0 \le \angle(v, w) \le \pi$이며, $\cos \angle(v, w) = \langle v, w \rangle (\lVert v \rVert \lVert w \rVert)^{-1}$이다. $\angle(v, w) = \angle(w, v)$이다.
   - (ii) $\angle(v, w) = \pi/2$인 것은 정확히 $\langle v, w \rangle = 0$일 때이다. $\angle(v, v) = 0$이고 $\angle(v, -v) = \pi$이다.
   - (iii) $a$, $b$가 양수이면 $\angle(av, bw) = \angle(v, w)$이다.
   - (iv) $Q$가 $n \times n$ [[orthogonal-matrix|직교행렬]]이면 $Qv$, $Qw$는 영벡터가 아니고 $\angle(Qv, Qw) = \angle(v, w)$이다.
2. (곡면 위의 각) $\mathbf{x} : U \to \mathbb{R}^3$이 정칙 매개 곡면이고 $p \in U$이며 $h$, $h' \in \mathbb{R}^2$가 영벡터가 아니라 하자. 그러면 $D\mathbf{x}(p)h$와 $D\mathbf{x}(p)h'$은 영벡터가 아니고
   $$
   \begin{aligned}
   &\cos \angle\bigl(D\mathbf{x}(p)h,\ D\mathbf{x}(p)h'\bigr) \\
   &\quad = \frac{\langle \mathbf{I}_{\mathbf{x}}(p)h, h' \rangle}{\sqrt{\langle \mathbf{I}_{\mathbf{x}}(p)h, h \rangle \langle \mathbf{I}_{\mathbf{x}}(p)h', h' \rangle}}
   \end{aligned}
   $$
   이다. 특히 두 좌표 방향 사이의 각은
   $$
   \begin{aligned}
   &\cos \angle\bigl(\partial_1 \mathbf{x}(p),\ \partial_2 \mathbf{x}(p)\bigr) \\
   &\quad = \frac{F_{\mathbf{x}}(p)}{\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)}}
   \end{aligned}
   $$
   를 만족한다. 곡선 $c$, $d$가 값이 모두 $U$에 있고 $t$, $s$에서 미분가능하며 $c(t) = d(s) = p$이고 $c'(t)$, $d'(s)$가 영벡터가 아니면, $\mathbf{x}$ 위의 두 곡선의 속도 $(\mathbf{x} \circ c)'(t)$와 $(\mathbf{x} \circ d)'(s)$ 사이의 각은 위의 식에 $h = c'(t)$, $h' = d'(s)$를 넣은 것이다.
3. (직교 매개화) 정칙 매개 곡면 $\mathbf{x} : U \to \mathbb{R}^3$에 대하여 다음이 성립한다.
   - (i) $\mathbf{x}$가 직교 매개화인 것은 정확히 모든 $p \in U$에서 $\angle(\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)) = \pi/2$일 때이다.
   - (ii) $\mathbf{x}$가 직교 매개화이면 모든 $p \in U$와 실수 $a$, $b$에서 $\lVert a\,\partial_1 \mathbf{x}(p) + b\,\partial_2 \mathbf{x}(p) \rVert^2 = E_{\mathbf{x}}(p)a^2 + G_{\mathbf{x}}(p)b^2$이고, $\mathbf{I}_{\mathbf{x}}(p)^{-1}$은 대각성분이 $E_{\mathbf{x}}(p)^{-1}$, $G_{\mathbf{x}}(p)^{-1}$이고 나머지 성분이 $0$인 행렬이다.
   - (iii) $\mathbf{x}$가 직교 매개화이고 $p \in U$이며
     $$
     \begin{aligned}
     b_1 &= \frac{\partial_1 \mathbf{x}(p)}{\sqrt{E_{\mathbf{x}}(p)}}, \\
     b_2 &= \frac{\partial_2 \mathbf{x}(p)}{\sqrt{G_{\mathbf{x}}(p)}}
     \end{aligned}
     $$
     이라 하자(글자 $b_1$, $b_2$는 이 번호 안에서만 쓴다). 그러면 $\nu_{\mathbf{x}}(p) = b_1 \times b_2$이고, 길이 $3$인 열 $b_1, b_2, \nu_{\mathbf{x}}(p)$는 $\mathbb{R}^3$의 양의 방향 정규직교 기저이다. 단위 법벡터 $\nu_{\mathbf{x}}(p)$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 외적 $\times$는 [[cross-product|외적]], 양의 방향 정규직교 기저는 [[positively-oriented-orthonormal-basis|양의 방향 정규직교 기저]]의 것이다.
4. (등각 매개화와 각) 정칙 매개 곡면 $\mathbf{x} : U \to \mathbb{R}^3$에 대하여 다음 둘은 서로 같다.
   - (가) $\mathbf{x}$는 등각 매개화이다.
   - (나) 모든 $p \in U$와 영벡터가 아닌 모든 $h$, $h' \in \mathbb{R}^2$에서 $\angle(D\mathbf{x}(p)h, D\mathbf{x}(p)h') = \angle(h, h')$이다.

   이때 모든 $p$와 $h$, $h'$에서 $\langle D\mathbf{x}(p)h, D\mathbf{x}(p)h' \rangle = E_{\mathbf{x}}(p)\langle h, h' \rangle$이다.
5. (예)
   - (i) [[surface-of-revolution|회전면]] $\mathbf{x}_\alpha$는 직교 매개화이고, $E_{\mathbf{x}_\alpha}(p) = \lVert \alpha'(p_1) \rVert^2$, $G_{\mathbf{x}_\alpha}(p) = \alpha_1(p_1)^2$이다. 특히 그 항목의 (5)의 구면 좌표(띠로 제한한 것), 원기둥, 원뿔($p_1 > 0$으로 제한한 것), 회전 원환면은 직교 매개화이다.
   - (ii) (**현수면**) $\alpha(t) = (\cosh t,\ t)$로 정한 $\alpha : \mathbb{R} \to \mathbb{R}^2$의 회전면 $\mathbf{x}_\alpha(p) = (\cosh p_1 \cos p_2,$ $\cosh p_1 \sin p_2,$ $p_1)$은 등각 매개화이고 $E_{\mathbf{x}_\alpha}(p) = G_{\mathbf{x}_\alpha}(p) = (\cosh p_1)^2$이다. $\cosh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이다.
   - (iii) $\mathbf{x}$가 직교 매개화(등각 매개화)이면, 열린집합으로 제한한 것, $\mathbb{R}^3$의 강체 운동 $f$와의 합성 $f \circ \mathbf{x}$, $a \ne 0$인 실수 $a$와 $b \in \mathbb{R}^3$에 대한 $a\mathbf{x} + b$도 직교 매개화(등각 매개화)이다.
:::

:::english
**Angle between two vectors.** For nonzero $v, w \in \mathbb{R}^n$, $\angle(v, w) = \arccos(\langle v, w \rangle / (\lVert v \rVert \lVert w \rVert))$ is the **angle** between them; no angle is defined when one vector is zero.

**Orthogonal and conformal parametrizations.** A regular parametrized surface $\mathbf{x} : U \to \mathbb{R}^3$ with $F_{\mathbf{x}} = 0$ everywhere is an **orthogonal parametrization**; if moreover $E_{\mathbf{x}} = G_{\mathbf{x}}$ everywhere, it is a **conformal parametrization**.

1. (Properties) The quotient lies in $[-1, 1]$, $0 \le \angle(v, w) \le \pi$, $\cos \angle(v, w)$ is the quotient, and $\angle$ is symmetric. $\angle(v, w) = \pi/2$ exactly when $\langle v, w \rangle = 0$; $\angle(v, v) = 0$, $\angle(v, -v) = \pi$. Positive rescaling and orthogonal matrices preserve angles.
2. (Angles on a surface) For nonzero $h, h' \in \mathbb{R}^2$, $\cos \angle(D\mathbf{x}(p)h, D\mathbf{x}(p)h') =$ $\langle \mathbf{I}_{\mathbf{x}}(p)h, h' \rangle /$ $\sqrt{\langle \mathbf{I}_{\mathbf{x}}(p)h, h \rangle \langle \mathbf{I}_{\mathbf{x}}(p)h', h' \rangle}$; in particular the cosine of the angle between the coordinate directions is $F_{\mathbf{x}}(p)/\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)}$. The same formula gives the angle between velocities of two curves on $\mathbf{x}$ through the same parameter point.
3. (Orthogonal parametrizations) $\mathbf{x}$ is orthogonal exactly when the coordinate directions are perpendicular at every point; then $\lVert a\partial_1 \mathbf{x} + b\partial_2 \mathbf{x} \rVert^2 = E_{\mathbf{x}}a^2 + G_{\mathbf{x}}b^2$ and $\mathbf{I}_{\mathbf{x}}^{-1}$ is diagonal with entries $E_{\mathbf{x}}^{-1}$, $G_{\mathbf{x}}^{-1}$. Moreover, with $b_1 = \partial_1 \mathbf{x}(p)/\sqrt{E_{\mathbf{x}}(p)}$ and $b_2 = \partial_2 \mathbf{x}(p)/\sqrt{G_{\mathbf{x}}(p)}$, we have $\nu_{\mathbf{x}}(p) = b_1 \times b_2$, and $b_1, b_2, \nu_{\mathbf{x}}(p)$ is a positively oriented orthonormal basis of $\mathbb{R}^3$.
4. (Conformal parametrizations) $\mathbf{x}$ is conformal exactly when $\angle(D\mathbf{x}(p)h, D\mathbf{x}(p)h') = \angle(h, h')$ for all $p$ and all nonzero $h, h'$; then $\langle D\mathbf{x}(p)h, D\mathbf{x}(p)h' \rangle = E_{\mathbf{x}}(p)\langle h, h' \rangle$.
5. (Examples) Surfaces of revolution $\mathbf{x}_\alpha$ are orthogonal with $E = \lVert \alpha' \rVert^2$, $G = \alpha_1^2$; the **catenoid** $(\cosh p_1 \cos p_2, \cosh p_1 \sin p_2, p_1)$ is conformal with $E = G = \cosh^2 p_1$. Restriction, rigid motions and $a\mathbf{x} + b$ ($a \ne 0$) preserve both properties.
:::

## 직관

평면 위에서 두 방향이 이루는 각은 그 두 방향의 단위벡터의 내적의 아크코사인으로 잴 수 있습니다. 곡면 위의 두 방향, 곧 같은 점의 두 접벡터 사이의 각도 같은 식으로 재고, 접벡터의 내적은 [[first-fundamental-form|제1 기본 형식]]으로 계산되므로 각도 제1 기본 형식만으로 계산됩니다((2)).

모눈종이를 곡면에 옮겨 놓았을 때 가로줄과 세로줄이 곡면 위에서도 늘 직각으로 만나면 직교 매개화입니다. 지구본의 경선과 위선이 그렇습니다. 직교 매개화에서는 행렬 $\mathbf{I}_{\mathbf{x}}$가 대각행렬이 되어 계산이 크게 줄어듭니다((3)의 (ii)). 등각 매개화는 여기에 더해 가로와 세로의 눈금이 같은 비율로 늘어나는 매개화입니다. 한 점에서 모든 방향의 칸이 같은 비율로 늘어나므로 종이 위의 각이 곡면 위에서 그대로 보입니다((4)). 길이는 그 비율 $\sqrt{E_{\mathbf{x}}(p)}$만큼 바뀌므로 등각 매개화도 대개 길이를 지키지는 않습니다.

## 증명

:::idea
(1)은 코시–슈바르츠 부등식과 아크코사인의 성질이다. (2)는 제1 기본 형식의 (2)를 분자와 분모에 쓴 것이고, (3)의 (i), (ii)는 그 특수한 경우이고, (iii)은 $F_{\mathbf{x}} = 0$이면 외적의 노름이 $\sqrt{E_{\mathbf{x}}}\sqrt{G_{\mathbf{x}}}$여서 정규화한 두 편도함수의 외적이 바로 단위 법벡터라는 것이다. (4)의 (가)에서 (나)는 내적이 $E_{\mathbf{x}}(p)$배가 된다는 것으로, (나)에서 (가)는 직각인 두 쌍 $e_1, e_2$와 $e_1 + e_2, e_1 - e_2$를 넣어 $F_{\mathbf{x}} = 0$, $E_{\mathbf{x}} = G_{\mathbf{x}}$를 얻는다.
:::

:::proof
**(1).** (i) $v$, $w$가 영벡터가 아니므로 [[norm-in-inner-product-space|노름]]의 (1)에 의해 $\lVert v \rVert \lVert w \rVert > 0$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $-\lVert v \rVert \lVert w \rVert \le \langle v, w \rangle \le \lVert v \rVert \lVert w \rVert$이고, 양수 $\lVert v \rVert \lVert w \rVert$로 나누면 부등식을 얻는다. 나머지는 [[inverse-cosine|아크코사인]]의 (2)와 내적의 대칭([[inner-product-space|내적]]의 조건 (i))이다.

(ii) 아크코사인의 (3)에 의해 $\arccos 0 = \pi/2$이다. 거꾸로 $\arccos y = \pi/2$이면 아크코사인의 (2)에 의해 $y = \cos(\arccos y) = \cos(\pi/2) = \cos(\arccos 0) = 0$이다. $\lVert v \rVert \lVert w \rVert$로 나눈 값이 $0$인 것은 $\langle v, w \rangle = 0$일 때이므로 첫 문장이 성립한다. 노름의 (2)에 의해 $\langle v, v \rangle (\lVert v \rVert \lVert v \rVert)^{-1} = 1$이고, 내적의 선형성과 노름의 (3)에 의해 $\langle v, -v \rangle (\lVert v \rVert \lVert -v \rVert)^{-1} = -1$이므로, 아크코사인의 (3)에 의해 두 각은 $0$과 $\pi$이다.

(iii) 노름의 (1), (3)에 의해 $av$, $bw$는 영벡터가 아니고 $\lVert av \rVert = a\lVert v \rVert$, $\lVert bw \rVert = b\lVert w \rVert$이다. 내적의 선형성에 의해 $\langle av, bw \rangle = ab\langle v, w \rangle$이므로 아크코사인 안의 수가 같다.

(iv) [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (5)의 (i)에 의해 $x$에서의 값이 $Qx$인 함수는 직교행렬 부분이 $Q$인 강체 운동이므로, 같은 항목의 (3)에 의해 $\langle Qv, Qw \rangle = \langle v, w \rangle$이고 $\lVert Qv \rVert = \lVert v \rVert$, $\lVert Qw \rVert = \lVert w \rVert$이다. 따라서 $Qv$, $Qw$는 영벡터가 아니고 아크코사인 안의 수가 같다.

**(2).** [[regular-parametrized-surface|정칙 매개 곡면]]의 (1)에 의해 선형사상 $D\mathbf{x}(p)$는 단사이므로, $h \ne 0_{\mathbb{R}^2}$이면 $D\mathbf{x}(p)h \ne D\mathbf{x}(p)0_{\mathbb{R}^2} = 0_{\mathbb{R}^3}$이다. $h'$도 같다. [[first-fundamental-form|제1 기본 형식]]의 (2)에 의해 $\langle D\mathbf{x}(p)h, D\mathbf{x}(p)h' \rangle = \langle \mathbf{I}_{\mathbf{x}}(p)h, h' \rangle$이고, $h' = h$로 두면 노름의 (2)에 의해 $\lVert D\mathbf{x}(p)h \rVert = \sqrt{\langle \mathbf{I}_{\mathbf{x}}(p)h, h \rangle}$이다. $h'$도 같다. 두 제곱근의 곱은 곱의 제곱근이므로 (1)의 (i)의 코사인의 식에 넣으면 첫 식을 얻는다. [[tangent-plane-of-parametrized-surface|접평면]]의 (1)에 의해 $D\mathbf{x}(p)e_j = \partial_j \mathbf{x}(p)$이고, $\langle \mathbf{I}_{\mathbf{x}}(p)e_1, e_2 \rangle = F_{\mathbf{x}}(p)$, $\langle \mathbf{I}_{\mathbf{x}}(p)e_1, e_1 \rangle = E_{\mathbf{x}}(p)$, $\langle \mathbf{I}_{\mathbf{x}}(p)e_2, e_2 \rangle = G_{\mathbf{x}}(p)$이므로 둘째 식을 얻는다. 곡선에 대해서는 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (2)의 (i)의 증명에서처럼 $(\mathbf{x} \circ c)'(t) = D\mathbf{x}(p)c'(t)$이고 $(\mathbf{x} \circ d)'(s) = D\mathbf{x}(p)d'(s)$이다.

**(3).** (i) (1)의 (ii)에 의해 $\angle(\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)) = \pi/2$인 것은 정확히 $F_{\mathbf{x}}(p) = \langle \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle = 0$일 때이다. 두 편도함수가 영벡터가 아니라는 것은 (2)에서 보았다.

(ii) 제1 기본 형식의 (2)의 성분 식에 $F_{\mathbf{x}}(p) = 0$을 넣으면 첫 식이다. 제1 기본 형식의 (3)의 역행렬의 식에 $F_{\mathbf{x}}(p) = 0$을 넣으면 $D = E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)$이고, $D^{-1}G_{\mathbf{x}}(p) = E_{\mathbf{x}}(p)^{-1}$, $D^{-1}E_{\mathbf{x}}(p) = G_{\mathbf{x}}(p)^{-1}$이다.

(iii) 제1 기본 형식의 (3)에 의해 $E_{\mathbf{x}}(p) > 0$, $G_{\mathbf{x}}(p) > 0$이므로 $b_1$, $b_2$가 정해진다. 내적의 선형성과 $F_{\mathbf{x}}(p) = 0$에 의해
$$
\begin{aligned}
\langle b_1, b_1 \rangle &= \frac{E_{\mathbf{x}}(p)}{E_{\mathbf{x}}(p)} = 1, \\
\langle b_2, b_2 \rangle &= \frac{G_{\mathbf{x}}(p)}{G_{\mathbf{x}}(p)} = 1, \\
\langle b_1, b_2 \rangle &= \frac{F_{\mathbf{x}}(p)}{\sqrt{E_{\mathbf{x}}(p)}\sqrt{G_{\mathbf{x}}(p)}} = 0
\end{aligned}
$$
이므로 길이 $2$인 열 $b_1, b_2$는 [[orthonormal-list|정규직교 열]]이다. [[cross-product|외적]]의 (1)의 쌍선형성에 의해 $b_1 \times b_2 = \bigl(\sqrt{E_{\mathbf{x}}(p)}\sqrt{G_{\mathbf{x}}(p)}\bigr)^{-1}(\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p))$이다. 한편 제1 기본 형식의 (3)에 의해 $\lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert^2 = E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - 0^2$이고 노름은 $0$ 이상이므로 $\lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert = \sqrt{E_{\mathbf{x}}(p)}\sqrt{G_{\mathbf{x}}(p)}$이다. 따라서 $b_1 \times b_2$는 외적을 그 노름으로 나눈 것이고, [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 정의에 의해 $\nu_{\mathbf{x}}(p)$이다. [[positively-oriented-orthonormal-basis|양의 방향 정규직교 기저]]의 (3)에 의해 $b_1, b_2, b_1 \times b_2$는 양의 방향 정규직교 기저이다.

**(4).** 아래에서 $p$를 고정하고 $E = E_{\mathbf{x}}(p)$, $F = F_{\mathbf{x}}(p)$, $G = G_{\mathbf{x}}(p)$로 쓴다.

(가)에서 (나). $F = 0$이고 $E = G$이면 $\mathbf{I}_{\mathbf{x}}(p)h = Eh$이므로 제1 기본 형식의 (2)에 의해 $\langle D\mathbf{x}(p)h, D\mathbf{x}(p)h' \rangle = E\langle h, h' \rangle$이다(이것이 마지막 문장이다). 따라서 $\lVert D\mathbf{x}(p)h \rVert = \sqrt{E}\,\lVert h \rVert$, $\lVert D\mathbf{x}(p)h' \rVert = \sqrt{E}\,\lVert h' \rVert$이고, $E > 0$(제1 기본 형식의 (3))이므로 아크코사인 안의 수는
$$
\frac{E\langle h, h' \rangle}{\sqrt{E}\lVert h \rVert \sqrt{E}\lVert h' \rVert} = \frac{\langle h, h' \rangle}{\lVert h \rVert \lVert h' \rVert}
$$
이다. 곧 두 각이 같다.

(나)에서 (가). $h = e_1$, $h' = e_2$로 두면 $\langle e_1, e_2 \rangle = 0$이므로 (1)의 (ii)에 의해 $\angle(e_1, e_2) = \pi/2$이고, (나)에 의해 $\angle(\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)) = \pi/2$이다. (1)의 (ii)에 의해 $F = 0$이다. 다음으로 $h = e_1 + e_2 = (1, 1)$, $h' = e_1 - e_2 = (1, -1)$로 두면 $\langle h, h' \rangle = 1 - 1 = 0$이므로 같은 논법으로 $\langle D\mathbf{x}(p)h, D\mathbf{x}(p)h' \rangle = 0$이다. 제1 기본 형식의 (2)의 성분 식에 $a = b = c = 1$, $d = -1$을 넣으면 이 내적은 $E + F(-1 + 1) - G = E - G$이므로 $E = G$이다. $p$가 아무 점이었으므로 $\mathbf{x}$는 등각 매개화이다.

**(5).** (i) [[surface-of-revolution|회전면]]의 (1)에 의해 $\langle \partial_1 \mathbf{x}_\alpha(p), \partial_2 \mathbf{x}_\alpha(p) \rangle = 0$, $\lVert \partial_1 \mathbf{x}_\alpha(p) \rVert = \lVert \alpha'(p_1) \rVert$, $\lVert \partial_2 \mathbf{x}_\alpha(p) \rVert = \alpha_1(p_1)$이고, 노름의 (2)에 의해 제곱하면 $E$와 $G$이다. 네 예가 회전면이라는 것은 같은 항목의 (5)이다.

(ii) [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (4)에 의해 $\cosh$는 무한 번 미분가능하고 $\alpha'(t) = (\sinh t, 1)$은 둘째 성분이 $1$이어서 영벡터가 아니며, 같은 항목의 (3)의 (i)에 의해 $\alpha_1(t) = \cosh t \ge 1 > 0$이다. 따라서 $\alpha$는 회전면의 가정을 만족하고(모든 $k$에서 성분 함수가 $k$번 연속미분가능하다), (i)에 의해 $F_{\mathbf{x}_\alpha} = 0$, $E_{\mathbf{x}_\alpha}(p) = (\sinh p_1)^2 + 1$, $G_{\mathbf{x}_\alpha}(p) = (\cosh p_1)^2$이다. 같은 항목의 (2)에 의해 $(\sinh p_1)^2 + 1 = (\cosh p_1)^2$이므로 $E_{\mathbf{x}_\alpha} = G_{\mathbf{x}_\alpha}$이다.

(iii) [[first-fundamental-form|제1 기본 형식]]의 (6)에 의해 세 경우의 제1 기본 형식은 각각 제한한 것, 같은 것, $a^2$배이므로 $F = 0$과 $E = G$가 지켜진다. 제1 기본 형식의 (6)은 $\mathbf{x}$가 $k$번 연속미분가능하다는 가정을 두지만, 정칙 매개 곡면은 $1$번 연속미분가능하므로 $k = 1$로 쓰면 된다. $\blacksquare$
:::

## 예시와 반례

:::example[평면의 극좌표는 직교 매개화이지만 등각 매개화가 아니다]
$V = \{p \in \mathbb{R}^2 : p_1 > 0\}$ 위에서 $\mathbf{x}(p) = (p_1 \cos p_2,\ p_1 \sin p_2,\ 0)$이면 $\partial_1 \mathbf{x}(p) = (\cos p_2, \sin p_2, 0)$, $\partial_2 \mathbf{x}(p) = (-p_1 \sin p_2,\ p_1 \cos p_2,\ 0)$이고, 외적은 $(0, 0, p_1)$이어서 $\mathbf{x}$는 정칙 매개 곡면이다. $E_{\mathbf{x}}(p) = 1$, $F_{\mathbf{x}}(p) = 0$, $G_{\mathbf{x}}(p) = p_1^2$이므로 직교 매개화이다. $p_1 \ne 1$인 점에서 $E_{\mathbf{x}}(p) \ne G_{\mathbf{x}}(p)$이므로 등각 매개화가 아니다. 실제로 $p = (2, 0)$에서 $h = (1, 1)$, $h' = (1, -1)$은 직각이지만 $D\mathbf{x}(p)h = (1, 2, 0)$, $D\mathbf{x}(p)h' = (1, -2, 0)$의 내적은 $1 - 4 = -3$이어서 $\cos \angle = -3/5$이다.
:::

:::example[안장 모양 곡면의 좌표 방향 사이의 각]
$\mathbf{x}(p) = (p_1,\ p_2,\ p_1 p_2)$는 $\partial_1 \mathbf{x}(p) = (1, 0, p_2)$, $\partial_2 \mathbf{x}(p) = (0, 1, p_1)$이므로 $E_{\mathbf{x}}(p) = 1 + p_2^2$, $F_{\mathbf{x}}(p) = p_1 p_2$, $G_{\mathbf{x}}(p) = 1 + p_1^2$이다. 원점에서는 $F_{\mathbf{x}} = 0$이므로 좌표 방향이 직각이지만, $p = (1, 1)$에서는 $\cos \angle(\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)) = 1/\sqrt{2 \cdot 2} = 1/2$이고 각은 $\arccos(1/2)$이다. $F_{\mathbf{x}}$가 $p_1 = 0$이나 $p_2 = 0$인 점에서만 $0$이므로 이 매개화는 직교 매개화가 아니다.
:::

:::counterexample[일부 점에서만 각을 지키는 매개화]
앞의 극좌표 $\mathbf{x}$는 $p_1 = 1$인 점 $p$들에서는 $\mathbf{I}_{\mathbf{x}}(p) = I_2$이므로 그 점에서 모든 각을 지킨다. 그러나 (4)의 (나)는 모든 점에서의 조건이고, $p_1 \ne 1$인 점에서는 위의 예처럼 깨진다. 등각 매개화는 점마다 성립하는 조건을 모든 점에서 요구하는 이름이다.
:::

## 확인 질문

:::check[구면 좌표 $\mathbf{x}(p) = r(\cos p_1 \cos p_2,$ $\cos p_1 \sin p_2,$ $\sin p_1)$을 띠 $|p_1| < \pi/2$로 제한한 것은 등각 매개화인가?]
(5)의 (i)에 의해 직교 매개화이고 $E_{\mathbf{x}}(p) = r^2$, $G_{\mathbf{x}}(p) = r^2 \cos^2 p_1$이다. $0 < p_1 < \pi/2$인 점에서는 [[inverse-cosine|아크코사인]]의 (1)의 (i), (iv)에 의해 $0 = \cos(\pi/2) < \cos p_1 < \cos 0 = 1$이므로 $\cos^2 p_1 < 1$이고 $E_{\mathbf{x}}(p) \ne G_{\mathbf{x}}(p)$이다. 따라서 등각 매개화가 아니다. 적도 위의 점 $p_1 = 0$에서는 $E_{\mathbf{x}}(p) = G_{\mathbf{x}}(p)$이다.
:::

:::check[직교 매개화의 매개변수를 바꾸면 늘 직교 매개화가 되는가?]
아니다. 평면 $\mathbf{x}(p) = (p_1, p_2, 0)$은 등각 매개화이지만, 매개변수를 $\varphi(q) = (q_1 + q_2, q_2)$로 바꾼 $\tilde{\mathbf{x}}(q) = (q_1 + q_2, q_2, 0)$은 $\partial_1 \tilde{\mathbf{x}} = (1, 0, 0)$, $\partial_2 \tilde{\mathbf{x}} = (1, 1, 0)$이어서 $F_{\tilde{\mathbf{x}}} = 1$이다. 직교와 등각은 곡면의 상이 아니라 매개화의 성질이다.
:::
