---
title: 매개변수 바꾸기와 제1 기본 형식
title_en: Change of Parameters and the First Fundamental Form
aliases: [제1 기본 형식의 변환, 제1 기본 형식의 변환식, transformation of the first fundamental form]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "정칙 매개 곡면 𝐱 의 매개변수를 φ 로 바꾼 𝐱̃ = 𝐱 ∘ φ 의 제1 기본 형식은 𝐈_𝐱̃(q) = [Dφ(q)]ᵀ 𝐈_𝐱(φ(q)) [Dφ(q)] 이고, 행렬식은 (det[Dφ(q)])² 배, √(EG − F²) 은 |det[Dφ(q)]| 배가 된다. 𝐱̃ 위의 곡선은 같은 함수로서 𝐱 위의 곡선이므로 길이가 같다. 같은 상의 두 매개화 사이의 전이 사상에도 쓸 수 있다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, absolute-value, matrix-vector-product, matrix-product, transpose, determinant, determinant-of-product, determinant-of-transpose, total-derivative, jacobian-matrix, continuously-differentiable-map, k-times-continuously-differentiable, square-root-exists, function-composition, regular-parametrized-surface, change-of-parameters-of-a-surface, transition-map-of-parametrizations, first-fundamental-form, curve-on-a-parametrized-surface, angle-and-orthogonal-parametrization, length-of-a-curve, curve-on-a-closed-interval, k-times-continuously-differentiable-curve, chain-rule-along-a-curve, matrix-of-a-linear-map, determinant-and-invertibility, invertible-matrix, orthogonal-matrix]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "9 First-order structure, D Differential of map, p.85–86, first-order.tex:163–224; E Surface integral and area, p.86–87, first-order.tex:226–252"
    checked: original
    note: "출처는 제1 기본 형식의 변환식을 명제로 적지 않는다. D 절은 곡면 사이의 사상의 미분과 jac_{p₀}s = |det M| 을 정하고 합성에서 jac_{p₀}(r ∘ s) = jac_{p₁}r · jac_{p₀}s 를 적은 뒤, 차트에서는 jac s = √(⟨s_u, s_u⟩⟨s_v, s_v⟩ − ⟨s_u, s_v⟩²) = √det[(Jac s)ᵀ · Jac s] 라고 적는다(p.85–86). E 절은 같은 영역의 두 차트 s, s₁ 에서 넓이의 정의가 차트에 의존하지 않는다는 것을 'By the substitution rule' 이라고만 하고 넘어간다(p.86–87). 이 항목의 (2)는 그 합성 공식을 두 차트 𝐱 ∘ φ 와 𝐱 에 쓴 것과 같은 내용이다. 이 항목의 증명은 매개변수 바꾸기 항목의 야코비 행렬의 곱으로 했다."
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, Example 1 (d), p.37, p.40–41, Exercises 2.1 의 10, p.42, Exercises 2.1 의 14, 15, p.43; 2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, Exercises 2.3 의 18, p.66"
    checked: original
    note: "출처는 제1 기본 형식의 행렬이 열이 x_u, x_v 인 행렬의 전치와 그 행렬의 곱이라는 것을 적는다(p.40). 매개변수를 바꾼 뒤의 E, F, G 를 다루는 곳은 연습문제에 있다. Exercises 2.1 의 14 b(p.43)는 체비셰프 그물에서 Ẽ = G̃ = 1, F̃ = cos θ 가 되도록 국소적으로 다시 매개화하게 하고, Exercises 2.3 의 18 c(p.66)는 나선면의 u 를 sinh u 로 바꾸어 현수면과 제1 기본 형식을 맞추게 한다. Exercise 15(p.43)는 같은 점 근처의 두 매개화 x, y 에서 Span(x_u, x_v) = Span(y_s, y_t) 를 보이게 하고 힌트로 f = x⁻¹ ∘ y 의 연쇄법칙을 준다. 이 항목은 그 f 에 해당하는 전이 사상을 이 사이트의 항목에서 가져와 (4)에 쓴다. Exercise 10(p.42)은 평면의 극좌표 x(u, v) = (u cos v, u sin v, 0) 의 E, F, G 를 계산하게 한다. 예 '평면의 직교좌표에서 극좌표로' 의 사상이다. Example 1 (d)(p.37)는 단위 구면을 북극에서 잰 각 u 로 x(u, v) = (sin u cos v, sin u sin v, cos u) 로 매개화한다. 예 '구면 좌표를 위도 대신 북극에서 잰 각으로' 의 𝐱 ∘ φ 는 그 사상의 r 배이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
정칙 매개 곡면, 편도함수, 전미분은 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$, $\mathbf{I}_{\mathbf{x}}(p)$는 [[first-fundamental-form|제1 기본 형식]]의 것이다. 기호 $\mathbf{x} \circ \varphi$와 매개변수를 바꾼 매개 곡면은 [[change-of-parameters-of-a-surface|매개변수 바꾸기]], 단사이고 역이 연속인 매개 곡면과 전이 사상은 [[transition-map-of-parametrizations|두 매개화의 전이 사상]], 매개 곡면 위의 곡선은 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]], 각 $\angle$와 직교 매개화는 [[angle-and-orthogonal-parametrization|각과 직교 매개화]], 길이 $\ell$은 [[length-of-a-curve|곡선의 길이]]의 것이다. 야코비 행렬 $[D\varphi(q)]$와 그 성분 $\partial_j \varphi_m(q)$는 [[jacobian-matrix|야코비 행렬]], 전치행렬은 [[transpose|전치행렬]], 행렬식은 [[determinant|행렬식]]의 것이다.

아래 (1)–(3)에서 $U$, $V$는 $\mathbb{R}^2$의 열린집합이고, $\mathbf{x} : U \to \mathbb{R}^3$은 정칙 매개 곡면이며, $\varphi : V \to \mathbb{R}^2$는 연속미분가능하고 모든 $q \in V$에서 $\varphi(q) \in U$이고 $\det\,[D\varphi(q)] \ne 0$이다. [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 (2)의 (i)에 의해 $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi : V \to \mathbb{R}^3$은 정칙 매개 곡면이다. $\varphi$가 $V$에서 $U$로의 미분동형이면 이 가정은 늘 성립한다.

1. (변환식) 모든 $q \in V$에서
   $$
   \begin{aligned}
   &\mathbf{I}_{\tilde{\mathbf{x}}}(q) \\
   &\quad = [D\varphi(q)]^T\,\mathbf{I}_{\mathbf{x}}(\varphi(q))\,[D\varphi(q)]
   \end{aligned}
   $$
   이다. 성분으로 쓰면, $E$, $F$, $G$를 $\varphi(q)$에서의 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$로, $\varphi_{m,j}$를 $\partial_j \varphi_m(q)$로 쓸 때
   $$
   \begin{aligned}
   E_{\tilde{\mathbf{x}}}(q) &= E\varphi_{1,1}^2 \\
   &\quad + 2F\varphi_{1,1}\varphi_{2,1} \\
   &\quad + G\varphi_{2,1}^2, \\
   F_{\tilde{\mathbf{x}}}(q) &= E\varphi_{1,1}\varphi_{1,2} \\
   &\quad + F\varphi_{1,1}\varphi_{2,2} \\
   &\quad + F\varphi_{2,1}\varphi_{1,2} \\
   &\quad + G\varphi_{2,1}\varphi_{2,2}, \\
   G_{\tilde{\mathbf{x}}}(q) &= E\varphi_{1,2}^2 \\
   &\quad + 2F\varphi_{1,2}\varphi_{2,2} \\
   &\quad + G\varphi_{2,2}^2
   \end{aligned}
   $$
   이다.
2. (행렬식과 넓이 요소) 모든 $q \in V$에서 $\det \mathbf{I}_{\tilde{\mathbf{x}}}(q) = \bigl(\det\,[D\varphi(q)]\bigr)^2 \det \mathbf{I}_{\mathbf{x}}(\varphi(q))$이고, (1)에서처럼 $E$, $F$, $G$를 $\varphi(q)$에서의 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$로 쓰면
   $$
   \begin{aligned}
   &\sqrt{E_{\tilde{\mathbf{x}}}(q)G_{\tilde{\mathbf{x}}}(q) - F_{\tilde{\mathbf{x}}}(q)^2} \\
   &\quad = \bigl|\det\,[D\varphi(q)]\bigr| \\
   &\qquad \cdot \sqrt{EG - F^2}
   \end{aligned}
   $$
   이다.
3. (곡선과 길이) $J$가 구간이고 곡선 $\tilde{c} : J \to \mathbb{R}^2$가 모든 $t$에서 $\tilde{c}(t) \in V$를 만족하면, $c = \varphi \circ \tilde{c} : J \to \mathbb{R}^2$는 값이 모두 $U$에 있는 곡선이고 $\tilde{\mathbf{x}} \circ \tilde{c} = \mathbf{x} \circ c$이다. 또
   - (i) $\tilde{c}$가 $t \in J$에서 미분가능하면 $c$도 그렇고 $c'(t) = [D\varphi(\tilde{c}(t))]\,\tilde{c}'(t)$이며, $\langle \mathbf{I}_{\tilde{\mathbf{x}}}(\tilde{c}(t))\tilde{c}'(t), \tilde{c}'(t) \rangle = \langle \mathbf{I}_{\mathbf{x}}(c(t))c'(t), c'(t) \rangle$이다.
   - (ii) $a < b$이고 $\tilde{c}$가 $[a, b]$ 위의 연속미분가능한 곡선이면 $c$도 그렇고 $\ell(\tilde{\mathbf{x}} \circ \tilde{c}) = \ell(\mathbf{x} \circ c)$이다.
   - (iii) 영벡터가 아닌 $h$, $h' \in \mathbb{R}^2$와 $q \in V$에서 $[D\varphi(q)]h$, $[D\varphi(q)]h'$은 영벡터가 아니고, $D\tilde{\mathbf{x}}(q)h = D\mathbf{x}(\varphi(q))[D\varphi(q)]h$이다. 곧 $\tilde{\mathbf{x}}$의 $q$에서 방향 $h$, $h'$ 사이의 각은 $\mathbf{x}$의 $\varphi(q)$에서 방향 $[D\varphi(q)]h$, $[D\varphi(q)]h'$ 사이의 각과 같다.
4. (전이 사상) $k$가 자연수이고 $\mathbf{x} : U \to \mathbb{R}^3$, $\tilde{\mathbf{x}} : \tilde{U} \to \mathbb{R}^3$이 $k$번 연속미분가능한 정칙 매개 곡면이며, $\mathbf{x}$는 단사이고 역이 연속이고 $\tilde{\mathbf{x}}(\tilde{U}) \subseteq \mathbf{x}(U)$라 하자. [[transition-map-of-parametrizations|두 매개화의 전이 사상]]의 (1)의 $\tau : \tilde{U} \to U$에 대하여 $\tilde{\mathbf{x}} = \mathbf{x} \circ \tau$이고 (1)–(3)을 $\varphi = \tau$, $V = \tilde{U}$로 쓸 수 있다. 특히 모든 $q \in \tilde{U}$에서 $\mathbf{I}_{\tilde{\mathbf{x}}}(q) = [D\tau(q)]^T\,\mathbf{I}_{\mathbf{x}}(\tau(q))\,[D\tau(q)]$이다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a regular parametrized surface and $\varphi : V \to \mathbb{R}^2$ continuously differentiable with $\varphi(V) \subseteq U$ and $\det[D\varphi(q)] \ne 0$ for all $q$; then $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi$ is a regular parametrized surface.

1. (Transformation formula) $\mathbf{I}_{\tilde{\mathbf{x}}}(q) = [D\varphi(q)]^T\,\mathbf{I}_{\mathbf{x}}(\varphi(q))\,[D\varphi(q)]$; the component formulas for $E_{\tilde{\mathbf{x}}}$, $F_{\tilde{\mathbf{x}}}$, $G_{\tilde{\mathbf{x}}}$ follow.
2. (Determinant and area element) $\det \mathbf{I}_{\tilde{\mathbf{x}}}(q) = (\det[D\varphi(q)])^2 \det \mathbf{I}_{\mathbf{x}}(\varphi(q))$ and $\sqrt{E_{\tilde{\mathbf{x}}}G_{\tilde{\mathbf{x}}} - F_{\tilde{\mathbf{x}}}^2}(q) = |\det[D\varphi(q)]|\,\sqrt{E_{\mathbf{x}}G_{\mathbf{x}} - F_{\mathbf{x}}^2}(\varphi(q))$.
3. (Curves and length) For a curve $\tilde{c}$ in $V$, $c = \varphi \circ \tilde{c}$ is a curve in $U$ and $\tilde{\mathbf{x}} \circ \tilde{c} = \mathbf{x} \circ c$; the quadratic expressions for the speed agree, the lengths agree on closed intervals, and angles between directions $h, h'$ at $q$ for $\tilde{\mathbf{x}}$ equal angles between $[D\varphi(q)]h, [D\varphi(q)]h'$ at $\varphi(q)$ for $\mathbf{x}$.
4. (Transition maps) For two $k$ times continuously differentiable regular parametrized surfaces with $\mathbf{x}$ injective with continuous inverse and $\tilde{\mathbf{x}}(\tilde{U}) \subseteq \mathbf{x}(U)$, the transition map $\tau$ satisfies $\tilde{\mathbf{x}} = \mathbf{x} \circ \tau$ and (1)–(3) apply with $\varphi = \tau$.
:::

## 직관

같은 곡면 조각에 두 사람이 서로 다른 모눈종이를 붙였다고 생각해 봅시다. 둘째 종이의 좌표 $q$에 있는 점이 첫째 종이에서는 좌표 $\varphi(q)$에 있습니다. 둘째 종이에서 방향 $h$로 움직이는 것은 첫째 종이에서 방향 $[D\varphi(q)]h$로 움직이는 것이므로, 둘째 종이의 눈금으로 잰 내적은 첫째 종이의 행렬 $\mathbf{I}_{\mathbf{x}}$에 그 방향들을 넣은 값입니다. 그것을 행렬로 쓴 것이 (1)입니다.

행렬 $\mathbf{I}_{\mathbf{x}}$ 자체는 종이를 바꾸면 바뀌지만, 그 행렬로 계산하는 곡선의 길이와 두 방향 사이의 각은 바뀌지 않습니다((3)). 곡면 위에서 실제로 재는 양은 종이에 기대지 않는다는 것입니다. 넓이 요소 $\sqrt{EG - F^2}$은 $|\det[D\varphi]|$배가 되는데((2)), 이 배율은 평면의 적분에서 변수를 바꿀 때 나오는 배율과 같은 꼴입니다.

## 증명

:::idea
(1)은 매개변수 바꾸기의 야코비 행렬의 곱 $[D\tilde{\mathbf{x}}(q)] = [D\mathbf{x}(\varphi(q))][D\varphi(q)]$에 전치의 곱을 쓴 것이다. (2)는 행렬식의 곱셈성이고, (3)은 곡선을 따른 연쇄법칙이 같은 행렬의 곱을 준다는 것이다.
:::

:::proof
$q \in V$를 고정하고 $A = [D\mathbf{x}(\varphi(q))]$, $P = [D\varphi(q)]$로 쓴다(이 증명 안에서만 쓰는 글자이다).

**(1).** [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 (1)의 (i)에 의해 $[D\tilde{\mathbf{x}}(q)] = AP$이다. [[first-fundamental-form|제1 기본 형식]]의 (1)을 $\tilde{\mathbf{x}}$와 $\mathbf{x}$에 쓰고 [[transpose|전치행렬]]의 (4)와 [[matrix-product|행렬의 곱]]의 결합법칙을 쓰면
$$
\begin{aligned}
\mathbf{I}_{\tilde{\mathbf{x}}}(q) &= (AP)^T(AP) \\
&= P^T(A^TA)P \\
&= P^T\,\mathbf{I}_{\mathbf{x}}(\varphi(q))\,P
\end{aligned}
$$
이다. [[jacobian-matrix|야코비 행렬]]의 (2)에 의해 $P$의 $j$번째 열은 $(\varphi_{1,j}, \varphi_{2,j})$이다. 성분 식은 행렬의 곱의 정의로 $P^T\mathbf{I}_{\mathbf{x}}(\varphi(q))P$의 $(1, 1)$, $(1, 2)$, $(2, 2)$ 성분을 계산한 것이다. 예를 들어 $(1, 2)$ 성분은 $P$의 첫째 열 $(\varphi_{1,1}, \varphi_{2,1})$과 $\mathbf{I}_{\mathbf{x}}(\varphi(q))$에 둘째 열을 곱한 $(E\varphi_{1,2} + F\varphi_{2,2},\ F\varphi_{1,2} + G\varphi_{2,2})$의 내적이다. 이것은 제1 기본 형식의 (2)의 성분 식에 $(a, b) = (\varphi_{1,1}, \varphi_{2,1})$, $(c, d) = (\varphi_{1,2}, \varphi_{2,2})$를 넣은 것과 같다. $(1, 1)$, $(2, 2)$ 성분도 같은 식에 같은 열을 두 번 넣은 것이다.

**(2).** [[determinant-of-product|곱의 행렬식]]의 (1)과 [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)에 의해 $\det(P^T\mathbf{I}_{\mathbf{x}}(\varphi(q))P) = \det P \cdot \det \mathbf{I}_{\mathbf{x}}(\varphi(q)) \cdot \det P$이다. 제1 기본 형식의 (3)에 의해 두 행렬식 $\det \mathbf{I}$는 $EG - F^2$ 꼴이고 양수이다. 양수 $(\det P)^2 \det \mathbf{I}_{\mathbf{x}}(\varphi(q))$의 제곱근은 $|\det P|\sqrt{\det \mathbf{I}_{\mathbf{x}}(\varphi(q))}$이다. 이 수가 $0$ 이상이고 제곱하면 $(\det P)^2 \det \mathbf{I}_{\mathbf{x}}(\varphi(q))$이기 때문이다([[absolute-value|절댓값]]의 $|y|^2 = y^2$와 [[square-root-exists|제곱근의 존재]]의 유일성).

**(3).** $c(t) = \varphi(\tilde{c}(t)) \in U$이고, 모든 $t$에서 $(\tilde{\mathbf{x}} \circ \tilde{c})(t) = \mathbf{x}(\varphi(\tilde{c}(t))) = (\mathbf{x} \circ c)(t)$이므로 두 곡선은 같은 함수이다([[function-composition|함수의 합성]]).

(i) $\varphi$는 연속미분가능하므로 모든 점에서 미분가능하다. [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (1)의 증명과 같은 연쇄법칙([[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1)과 [[jacobian-matrix|야코비 행렬]])에 의해 $c$는 $t$에서 미분가능하고 $c'(t) = D\varphi(\tilde{c}(t))\tilde{c}'(t) = P'\tilde{c}'(t)$이다. 여기서 $P' = [D\varphi(\tilde{c}(t))]$이다. (1)을 점 $\tilde{c}(t)$에서 쓰면
$$
\begin{aligned}
&\langle \mathbf{I}_{\tilde{\mathbf{x}}}(\tilde{c}(t))\tilde{c}'(t),\ \tilde{c}'(t) \rangle \\
&\quad = \langle P'^T\,\mathbf{I}_{\mathbf{x}}(c(t))\,P'\tilde{c}'(t),\ \tilde{c}'(t) \rangle \\
&\quad = \langle \mathbf{I}_{\mathbf{x}}(c(t))c'(t),\ c'(t) \rangle
\end{aligned}
$$
이다. 마지막 등호는 [[standard-inner-product|표준내적]]의 (4) $\langle B^Ty, z \rangle = \langle y, Bz \rangle$를 $B = P'$에 쓴 것이다.

(ii) 매개 곡면 위의 곡선과 그 길이의 (1)을 열린집합 $U$의 자리에 $V$를 두고 $k = 1$, $\mathbf{y} = \varphi$, 곡선 $\tilde{c}$에 쓰면 $c$는 $1$번 연속미분가능하고, [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (ii)와 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (v)에 의해 $c$는 $[a, b]$ 위의 연속미분가능한 곡선이다. 두 곡선 $\tilde{\mathbf{x}} \circ \tilde{c}$와 $\mathbf{x} \circ c$는 같은 함수이므로 길이가 같다.

(iii) $P$는 행렬식이 $0$이 아니므로 가역이고([[determinant-and-invertibility|행렬식과 가역의 관계]]의 (1)), $Ph = 0_{\mathbb{R}^2}$이면 $h = P^{-1}Ph = 0_{\mathbb{R}^2}$이다. 매개변수 바꾸기의 (1)의 (i)과 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)에 의해 $D\tilde{\mathbf{x}}(q)h = [D\tilde{\mathbf{x}}(q)]h = A(Ph) = D\mathbf{x}(\varphi(q))(Ph)$이다. 두 각은 같은 두 벡터 사이의 각이다.

**(4).** [[transition-map-of-parametrizations|두 매개화의 전이 사상]]의 (1)의 (i)에 의해 모든 $q$에서 $\mathbf{x}(\tau(q)) = \tilde{\mathbf{x}}(q)$, 곧 $\tilde{\mathbf{x}} = \mathbf{x} \circ \tau$이고 $\tau$는 $k$번, 따라서 $1$번 연속미분가능하다. 같은 항목의 (1)의 (ii)에 의해 모든 $q$에서 $\det\,[D\tau(q)] \ne 0$이다. 따라서 $\tau$는 (1)–(3)의 $\varphi$의 가정을 만족한다. $\blacksquare$
:::

## 예시와 반례

:::example[평면의 직교좌표에서 극좌표로]
평면 $\mathbf{x}(p) = (p_1, p_2, 0)$은 $\mathbf{I}_{\mathbf{x}}(p) = I_2$이다. $V = \{q \in \mathbb{R}^2 : q_1 > 0\}$ 위에서 $\varphi(q) = (q_1 \cos q_2,\ q_1 \sin q_2)$이면
$$
[D\varphi(q)] = \begin{pmatrix} \cos q_2 & -q_1 \sin q_2 \\ \sin q_2 & q_1 \cos q_2 \end{pmatrix}
$$
이고 $\det\,[D\varphi(q)] = q_1 > 0$이다. (1)에 의해
$$
\begin{aligned}
\mathbf{I}_{\mathbf{x} \circ \varphi}(q) &= [D\varphi(q)]^T[D\varphi(q)] \\
&= \begin{pmatrix} 1 & 0 \\ 0 & q_1^2 \end{pmatrix}
\end{aligned}
$$
이다. $\mathbf{x} \circ \varphi$의 값 $(q_1 \cos q_2,\ q_1 \sin q_2,\ 0)$을 직접 편미분해 계산해도 같다. (2)의 $\sqrt{EG - F^2} = q_1$은 $|\det\,[D\varphi(q)]| \cdot 1$이다.
:::

:::example[구면 좌표를 위도 대신 북극에서 잰 각으로]
$r > 0$이고 $\mathbf{x}$가 구면 좌표 $r(\cos p_1 \cos p_2,\ \cos p_1 \sin p_2,\ \sin p_1)$을 띠 $|p_1| < \pi/2$로 제한한 것이라 하자. 이 매개화는 $E_{\mathbf{x}} = r^2$, $F_{\mathbf{x}} = 0$, $G_{\mathbf{x}}(p) = r^2\cos^2 p_1$이다([[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (i)). $V = \{q : 0 < q_1 < \pi\}$ 위에서 $\varphi(q) = (\pi/2 - q_1,\ q_2)$로 바꾸면 $[D\varphi(q)]$는 대각성분이 $-1$, $1$인 대각행렬이고, (1)에 의해 $E_{\mathbf{x} \circ \varphi} = r^2$, $F_{\mathbf{x} \circ \varphi} = 0$, $G_{\mathbf{x} \circ \varphi}(q) = r^2\cos^2(\pi/2 - q_1)$이다. 행렬식은 $-1$이므로 (2)의 넓이 요소는 바뀌지 않는다.
:::

:::counterexample[직교 매개화가 아닌 것으로 바뀌는 매개변수 바꾸기]
평면 $\mathbf{x}(p) = (p_1, p_2, 0)$의 매개변수를 $\varphi(q) = (q_1 + q_2,\ q_2)$로 바꾸면 $[D\varphi(q)]$의 열은 $(1, 0)$과 $(1, 1)$이고
$$
\mathbf{I}_{\mathbf{x} \circ \varphi}(q) = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}
$$
이다. $\mathbf{x}$는 직교 매개화이지만 $\mathbf{x} \circ \varphi$는 아니다. (3)의 (iii)대로, $\mathbf{x} \circ \varphi$의 두 좌표 방향 사이의 각은 $\mathbf{x}$에서 두 방향 $(1, 0)$, $(1, 1)$ 사이의 각 $\arccos(1/\sqrt{2})$와 같다. 제1 기본 형식의 계수는 매개화에 따라 바뀌는 양이다.
:::

## 확인 질문

:::check[(2)에서 $|\det\,[D\varphi(q)]|$의 절댓값을 빼면 무엇이 틀리는가?]
왼쪽의 제곱근은 늘 양수인데 $\det\,[D\varphi(q)]$는 음수일 수 있다. 위의 구면 좌표의 예에서 $\det\,[D\varphi(q)] = -1$이므로 절댓값 없이 쓰면 양수가 음수와 같다는 식이 된다.
:::

:::check[$R$이 $2 \times 2$ 직교행렬이고 $\varphi(q) = Rq + v$이면 $\mathbf{I}$는 어떻게 바뀌는가?]
$R$은 [[orthogonal-matrix|직교행렬]]이므로 $R^TR = I_2$이고, $[D\varphi(q)] = R$이므로 $\mathbf{I}_{\mathbf{x} \circ \varphi}(q) = R^T\,\mathbf{I}_{\mathbf{x}}(Rq + v)\,R$이다. 행렬 자체는 바뀔 수 있지만, $R^TR = I_2$의 양변의 행렬식에서 $(\det R)^2 = 1$이므로 (2)에 의해 넓이 요소는 같다. $\mathbf{I}_{\mathbf{x}}$가 늘 $I_2$인 평면이면 $R^TR = I_2$이므로 바뀌지 않는다.
:::
