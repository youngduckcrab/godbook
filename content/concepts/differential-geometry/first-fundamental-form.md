---
title: 제1 기본 형식
title_en: First Fundamental Form
aliases: [제1 기본 형식, 제1 기본 형식의 계수, 첫째 기본 형식, first fundamental form, metric coefficients]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "정칙 매개 곡면 𝐱 의 두 편도함수의 내적 E_𝐱 = ⟨∂₁𝐱, ∂₁𝐱⟩, F_𝐱 = ⟨∂₁𝐱, ∂₂𝐱⟩, G_𝐱 = ⟨∂₂𝐱, ∂₂𝐱⟩ 를 성분으로 하는 2 × 2 행렬 𝐈_𝐱(p) 를 정의한다. 𝐈_𝐱(p) = [D𝐱(p)]ᵀ[D𝐱(p)] 이고, 접벡터의 내적과 길이를 좌표로 계산하게 해 주며, E_𝐱G_𝐱 − F_𝐱² = ‖∂₁𝐱 × ∂₂𝐱‖² > 0 이어서 양의 정부호 대칭행렬이다. 그 역행렬, 매끄러움, 강체 운동과 수배에 따른 변화도 진술한다."
requires: [real-function-space, standard-inner-product, inner-product-space, norm-in-inner-product-space, matrix, matrix-vector-product, matrix-product, transpose, determinant, characteristic-polynomial-2x2, invertible-matrix, matrix-of-a-linear-map, self-adjoint-map, positive-definite-matrix, linear-independence, total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map, continuity-of-maps-into-rn, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, rigid-motion-of-rn, cauchy-schwarz-inequality, cross-product, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, Example 1 (a), p.35, first fundamental form, p.39, Example 6, p.40, p.40–41; 2.2 The Gauss Map and the Second Fundamental Form, Example 6, p.49"
    checked: original
    note: "출처는 접평면 T_P M 위의 제1 기본 형식을 I_P(U, V) = U · V 로 정하고, 정칙 매개화의 기저 x_u, x_v 에서 E = x_u · x_u, F = x_u · x_v = x_v · x_u, G = x_v · x_v 를 대칭행렬 I_P 의 성분으로 둔 뒤, U = a x_u + b x_v, V = c x_u + d x_v 에서 U · V = E(ac) + F(ad + bc) + G(bd), ‖U‖² = Ea² + 2Fab + Gb² 를 적는다(p.39). 이 항목의 정의와 (2)이다. p.40–41 에서는 I_P 가 열이 x_u, x_v 인 행렬의 전치와 그 행렬의 곱이라는 것을 적고, 셋째 열을 n 으로 채운 3 × 3 행렬의 행렬식을 거쳐 EG − F² = ‖x_u × x_v‖² > 0 을 얻는다. 이 항목의 (1)과 (3)의 첫 부분이다. 이 항목은 (3)의 등식을 외적의 라그랑주 항등식으로 증명한다. 출처는 정칙 매개화를 C³ 이고 단사인 함수로 정의한다(p.35). Example 6(p.40)은 평면 x(u, v) = (u, v, 0) 과 원기둥 x*(u, v) = (cos u, sin u, v) 에서 E = E* = 1, F = F* = 0, G = G* = 1 을 계산한다. 확인 질문 '원기둥의 매개화 $(\\cos p_2, \\sin p_2, p_1)$의 제1 기본 형식은 무엇인가?' 와 같은 대상이고 좌표의 순서만 다르다. 2.2절 Example 6(p.49)은 안장 곡면 x(u, v) = (u, v, uv) 에서 E = 1 + v², F = uv, G = 1 + u² 를 계산한다. 예 '안장 모양 곡면의 제1 기본 형식' 과 같은 대상과 결론이다. Example 1 (a)(p.35)는 함수의 그래프를 x(u, v) = (u, v, f(u, v)) 로 매개화한다. 예 '그래프 매개화의 제1 기본 형식' 의 사상이다."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, D Shape operator, 각주, p.94, surfaces-curvature.tex:192–202; 9 First-order structure, D Differential of map, p.86, first-order.tex:213–224; 18 Semigeodesic charts, G Intrinsic isometries, p.160, polar-chart.tex:690–691"
    checked: original
    note: "출처는 각주에서 접평면 위의 쌍선형 형식 I(v, w) = ⟨v, w⟩ 를 첫째 기본 형식이라 부르고, 역사적으로는 모양 연산자보다 먼저 도입되었지만 이 책에서는 다루지 않겠다고 적는다(p.94). D 절은 차트 s 에서 jac s = |s_v × s_u| = √(⟨s_u, s_u⟩⟨s_v, s_v⟩ − ⟨s_u, s_v⟩²) = √det[(Jac s)ᵀ · Jac s] 라고 적는다(p.86). 이 항목의 (1)과 (3)의 등식 E_𝐱G_𝐱 − F_𝐱² = ‖∂₁𝐱 × ∂₂𝐱‖² 와 같은 내용이다. G 절은 s(x, y) = (cos x, sin x, y) 로 평면을 원기둥에 감는 사상을 길이를 지키는 사상의 예로 든다(p.160). 확인 질문 '원기둥의 매개화 $(\\cos p_2, \\sin p_2, p_1)$의 제1 기본 형식은 무엇인가?' 와 같은 사상이고 좌표의 순서만 다르다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$, 전미분 $D\mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]]의 것이다. 야코비 행렬 $[D\mathbf{x}(p)]$는 [[jacobian-matrix|야코비 행렬]], 전치행렬 $A^T$는 [[transpose|전치행렬]], 행렬의 곱은 [[matrix-product|행렬의 곱]], 행렬과 벡터의 곱 $Ah$는 [[matrix-vector-product|행렬과 벡터의 곱]], 행렬식 $\det$는 [[determinant|행렬식]], 역행렬 $A^{-1}$은 [[invertible-matrix|가역행렬과 역행렬]], 대칭행렬은 [[self-adjoint-map|대칭행렬]], 양의 정부호는 [[positive-definite-matrix|양의 정부호 행렬]], 외적 $\times$는 [[cross-product|외적]]의 것이다. $U$는 $\mathbb{R}^2$의 열린집합이다.

**제1 기본 형식.** $\mathbf{x} : U \to \mathbb{R}^3$이 정칙 매개 곡면이라 하자. $p \in U$마다 실수
$$
\begin{aligned}
E_{\mathbf{x}}(p) &= \langle \partial_1 \mathbf{x}(p), \partial_1 \mathbf{x}(p) \rangle, \\
F_{\mathbf{x}}(p) &= \langle \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle, \\
G_{\mathbf{x}}(p) &= \langle \partial_2 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle
\end{aligned}
$$
가 정해지고, 이것으로 함수 $E_{\mathbf{x}}, F_{\mathbf{x}}, G_{\mathbf{x}} : U \to \mathbb{R}$가 정해진다. $2 \times 2$ 행렬
$$
\mathbf{I}_{\mathbf{x}}(p) = \begin{pmatrix} E_{\mathbf{x}}(p) & F_{\mathbf{x}}(p) \\ F_{\mathbf{x}}(p) & G_{\mathbf{x}}(p) \end{pmatrix}
$$
를 $\mathbf{x}$의 $p$에서의 **제1 기본 형식**(first fundamental form)이라 하고, $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$를 **제1 기본 형식의 계수**라 한다. 아래 (2)처럼 이 행렬은 접평면 $T_p\mathbf{x}$ 위에서 $\mathbb{R}^3$의 내적을 기저 $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$의 좌표로 계산하게 해 준다. 굵은 $\mathbf{I}$는 단위행렬 $I_2$와 다른 기호이고, 늘 곡면의 이름을 아래첨자로 붙인다.

다음이 성립한다. 아래에서 $\mathbf{x} : U \to \mathbb{R}^3$은 정칙 매개 곡면이고 $p \in U$이다.

1. (행렬 꼴) $\mathbf{I}_{\mathbf{x}}(p) = [D\mathbf{x}(p)]^T [D\mathbf{x}(p)]$이고, $\mathbf{I}_{\mathbf{x}}(p)$는 대칭행렬이다.
2. (접벡터의 내적) 모든 $h, h' \in \mathbb{R}^2$에서
   $$
   \begin{aligned}
   &\langle D\mathbf{x}(p)h,\ D\mathbf{x}(p)h' \rangle \\
   &\quad = \langle \mathbf{I}_{\mathbf{x}}(p)h,\ h' \rangle
   \end{aligned}
   $$
   이다. 곧 실수 $a$, $b$, $c$, $d$에 대하여 $w = a\,\partial_1 \mathbf{x}(p) + b\,\partial_2 \mathbf{x}(p)$, $w' = c\,\partial_1 \mathbf{x}(p) + d\,\partial_2 \mathbf{x}(p)$이면 ($E$, $F$, $G$는 $E_{\mathbf{x}}(p)$, $F_{\mathbf{x}}(p)$, $G_{\mathbf{x}}(p)$)
   $$
   \begin{aligned}
   \langle w, w' \rangle &= Eac + F(ad + bc) \\
   &\quad + Gbd, \\
   \lVert w \rVert^2 &= Ea^2 + 2Fab + Gb^2
   \end{aligned}
   $$
   이다.
3. (양의 정부호) $0 < E_{\mathbf{x}}(p)$, $0 < G_{\mathbf{x}}(p)$이고
   $$
   \begin{aligned}
   \det \mathbf{I}_{\mathbf{x}}(p) &= E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) \\
   &\quad - F_{\mathbf{x}}(p)^2 \\
   &= \lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert^2 \\
   &> 0
   \end{aligned}
   $$
   이다. 따라서 $F_{\mathbf{x}}(p)^2 < E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)$이고, $\mathbf{I}_{\mathbf{x}}(p)$는 양의 정부호 대칭행렬이며 가역이고, $D = E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2$로 두면
   $$
   \begin{aligned}
   &\mathbf{I}_{\mathbf{x}}(p)^{-1} \\
   &\quad = D^{-1} \begin{pmatrix} G_{\mathbf{x}}(p) & -F_{\mathbf{x}}(p) \\ -F_{\mathbf{x}}(p) & E_{\mathbf{x}}(p) \end{pmatrix}
   \end{aligned}
   $$
   이다. 글자 $D$는 이 번호 안에서만 쓴다.
4. (접벡터의 좌표) $w \in T_p\mathbf{x}$이고 $w = a\,\partial_1 \mathbf{x}(p) + b\,\partial_2 \mathbf{x}(p)$이면
   $$
   \begin{aligned}
   \mathbf{I}_{\mathbf{x}}(p)(a, b) &= \bigl(\langle w, \partial_1 \mathbf{x}(p) \rangle, \\
   &\qquad \langle w, \partial_2 \mathbf{x}(p) \rangle\bigr), \\
   (a, b) &= \mathbf{I}_{\mathbf{x}}(p)^{-1} \\
   &\qquad \bigl(\langle w, \partial_1 \mathbf{x}(p) \rangle, \\
   &\qquad \langle w, \partial_2 \mathbf{x}(p) \rangle\bigr)
   \end{aligned}
   $$
   이다. 곧 접벡터의 좌표는 그 벡터와 두 편도함수의 내적으로 정해진다.
5. (연속과 미분 횟수) $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 연속이고, $p$에서의 값이 $\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}$인 함수 $U \to \mathbb{R}$는 $p$에서의 값이 $\lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert$인 함수와 같고, 연속이며 값이 모두 양수이다. $k$가 자연수이고 $\mathbf{x}$가 $k$번 연속미분가능하면 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$와, $p$에서의 값이 $\mathbf{I}_{\mathbf{x}}(p)^{-1}$의 각 성분인 네 함수 $U \to \mathbb{R}$는 모두 $k - 1$번 연속미분가능하다.
6. (제한, 강체 운동, 수배) $k$가 자연수이고 $\mathbf{x}$가 $k$번 연속미분가능하다고 하자.
   - (i) $V \subseteq U$가 열린집합이면 $\mathbf{x}|_V$의 제1 기본 형식의 계수는 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$를 $V$로 제한한 것이다.
   - (ii) $f$가 $\mathbb{R}^3$의 강체 운동이면 모든 $p \in U$에서 $\mathbf{I}_{f \circ \mathbf{x}}(p) = \mathbf{I}_{\mathbf{x}}(p)$이다.
   - (iii) $a \ne 0$인 실수 $a$와 $b \in \mathbb{R}^3$에 대하여 모든 $p \in U$에서 $\mathbf{I}_{a\mathbf{x} + b}(p) = a^2\,\mathbf{I}_{\mathbf{x}}(p)$이다.
:::

:::english
$\mathbb{R}^2$ and $\mathbb{R}^3$ carry the standard inner product and norm; $U \subseteq \mathbb{R}^2$ is open.

**First fundamental form.** For a regular parametrized surface $\mathbf{x} : U \to \mathbb{R}^3$ and $p \in U$ set $E_{\mathbf{x}}(p) = \langle \partial_1 \mathbf{x}(p), \partial_1 \mathbf{x}(p) \rangle$, $F_{\mathbf{x}}(p) = \langle \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle$, $G_{\mathbf{x}}(p) = \langle \partial_2 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle$. The $2 \times 2$ matrix $\mathbf{I}_{\mathbf{x}}(p)$ with rows $(E_{\mathbf{x}}(p), F_{\mathbf{x}}(p))$ and $(F_{\mathbf{x}}(p), G_{\mathbf{x}}(p))$ is the **first fundamental form** of $\mathbf{x}$ at $p$, and $E_{\mathbf{x}}, F_{\mathbf{x}}, G_{\mathbf{x}}$ are its **coefficients**. The bold $\mathbf{I}$ always carries the name of the surface and differs from the identity matrix $I_2$.

1. (Matrix form) $\mathbf{I}_{\mathbf{x}}(p) = [D\mathbf{x}(p)]^T[D\mathbf{x}(p)]$, a symmetric matrix.
2. (Inner products of tangent vectors) $\langle D\mathbf{x}(p)h, D\mathbf{x}(p)h' \rangle = \langle \mathbf{I}_{\mathbf{x}}(p)h, h' \rangle$ for all $h, h' \in \mathbb{R}^2$. For $w = a\partial_1 \mathbf{x}(p) + b\partial_2 \mathbf{x}(p)$ and $w' = c\partial_1 \mathbf{x}(p) + d\partial_2 \mathbf{x}(p)$: $\langle w, w' \rangle = Eac + F(ad + bc) + Gbd$ and $\lVert w \rVert^2 = Ea^2 + 2Fab + Gb^2$.
3. (Positive definiteness) $E_{\mathbf{x}}(p) > 0$, $G_{\mathbf{x}}(p) > 0$ and $\det \mathbf{I}_{\mathbf{x}}(p) = E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2 = \lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert^2 > 0$. Hence $F_{\mathbf{x}}(p)^2 < E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)$, $\mathbf{I}_{\mathbf{x}}(p)$ is a positive definite symmetric matrix, and its inverse is $(EG - F^2)^{-1}$ times the matrix with rows $(G, -F)$ and $(-F, E)$.
4. (Coordinates of tangent vectors) If $w = a\partial_1 \mathbf{x}(p) + b\partial_2 \mathbf{x}(p)$, then $\mathbf{I}_{\mathbf{x}}(p)(a, b) = (\langle w, \partial_1 \mathbf{x}(p) \rangle, \langle w, \partial_2 \mathbf{x}(p) \rangle)$, so $(a, b)$ is $\mathbf{I}_{\mathbf{x}}(p)^{-1}$ applied to these two inner products.
5. (Continuity and smoothness) $E_{\mathbf{x}}, F_{\mathbf{x}}, G_{\mathbf{x}}$ are continuous; $\sqrt{E_{\mathbf{x}}G_{\mathbf{x}} - F_{\mathbf{x}}^2} = \lVert \partial_1 \mathbf{x} \times \partial_2 \mathbf{x} \rVert$ is continuous and positive. If $\mathbf{x}$ is $k$ times continuously differentiable, then $E_{\mathbf{x}}, F_{\mathbf{x}}, G_{\mathbf{x}}$ and the four entries of $\mathbf{I}_{\mathbf{x}}^{-1}$ are $k - 1$ times continuously differentiable.
6. (Restriction, rigid motions, scaling) For a $k$ times continuously differentiable $\mathbf{x}$: restricting to an open $V$ restricts the coefficients; $\mathbf{I}_{f \circ \mathbf{x}} = \mathbf{I}_{\mathbf{x}}$ for a rigid motion $f$; $\mathbf{I}_{a\mathbf{x} + b} = a^2\,\mathbf{I}_{\mathbf{x}}$ for real $a \ne 0$ and $b \in \mathbb{R}^3$.
:::

## 직관

매개변수 평면에 모눈종이를 깔고 그 종이를 사상 $\mathbf{x}$로 공간에 옮겨 놓았다고 생각해 봅시다. 종이 위에서는 가로로 한 칸, 세로로 한 칸 움직이는 것이 같은 거리이고 두 방향은 직각입니다. 공간에 옮겨 놓은 뒤에는 그렇지 않습니다. 가로 방향으로 조금 움직일 때의 속도가 $\partial_1 \mathbf{x}(p)$, 세로 방향의 속도가 $\partial_2 \mathbf{x}(p)$이고, $\sqrt{E_{\mathbf{x}}(p)}$와 $\sqrt{G_{\mathbf{x}}(p)}$는 두 방향의 칸이 공간에서 얼마나 늘어났는지, $F_{\mathbf{x}}(p)$는 두 방향이 직각에서 얼마나 벗어났는지를 재는 수입니다.

이 세 수만 알면 종이 위의 방향 $(a, b)$로 움직일 때 공간에서의 속력과, 두 방향 사이의 공간에서의 각을 모두 계산할 수 있습니다((2)). 곡면 위의 길이, 각, 넓이가 모두 이 행렬에서 나오기 때문에, 곡면을 공간에 어떻게 놓았는지 몰라도 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$만 아는 사람이 곡면 위에서 잴 수 있는 것이 무엇인지가 곡면을 공부할 때 되풀이되는 물음입니다. (3)은 이 행렬이 내적처럼 행동한다는 것, 곧 $0$이 아닌 방향의 속력이 $0$이 되지 않는다는 것이고, 이것이 정칙이라는 조건이 하는 일입니다.

## 증명

:::idea
$[D\mathbf{x}(p)]$의 두 열이 $\partial_1 \mathbf{x}(p)$와 $\partial_2 \mathbf{x}(p)$이므로 (1)은 $A^TA$의 성분이 열끼리의 내적이라는 것이다. (2)와 (4)는 내적의 쌍선형성으로 전개한 것이고, (3)은 외적의 라그랑주 항등식과 $M^TM$이 양의 정부호가 되는 판정이다. (5)는 성분 함수의 곱과 합의 규칙, (6)은 편도함수가 바뀌는 방식에서 나온다.
:::

:::proof
아래에서 $p$를 고정하고 $E = E_{\mathbf{x}}(p)$, $F = F_{\mathbf{x}}(p)$, $G = G_{\mathbf{x}}(p)$, $A = [D\mathbf{x}(p)]$, $u_j = \partial_j \mathbf{x}(p)$로 쓴다(이 증명 안에서만 쓰는 글자이다). [[jacobian-matrix|야코비 행렬]]의 (2)에 의해 $A$는 $j$번째 열이 $u_j$인 $3 \times 2$ 행렬이다.

**(1).** [[standard-inner-product|ℝⁿ 의 표준내적]]의 (5)에 의해 $A^TA$의 $(j, k)$ 성분은 $\langle u_j, u_k \rangle$이다. 따라서 $(1, 1)$, $(1, 2)$, $(2, 2)$ 성분은 $E$, $F$, $G$이고, $(2, 1)$ 성분은 [[inner-product-space|내적]]의 조건 (i)(대칭)에 의해 $\langle u_2, u_1 \rangle = \langle u_1, u_2 \rangle = F$이다. 곧 $A^TA = \mathbf{I}_{\mathbf{x}}(p)$이다. [[positive-definite-matrix|양의 정부호 행렬]]의 (9)에 의해 $A^TA$는 대칭행렬이다.

**(2).** [[tangent-plane-of-parametrized-surface|접평면]]의 (1)에 의해 $D\mathbf{x}(p)h = h_1 u_1 + h_2 u_2$이다. $h = (a, b)$, $h' = (c, d)$로 두면 $D\mathbf{x}(p)h = w$, $D\mathbf{x}(p)h' = w'$이다. 내적의 조건 (i), (ii)에 의해 내적은 두 자리에서 모두 선형이므로
$$
\begin{aligned}
\langle w, w' \rangle &= ac\langle u_1, u_1 \rangle \\
&\quad + ad\langle u_1, u_2 \rangle \\
&\quad + bc\langle u_2, u_1 \rangle \\
&\quad + bd\langle u_2, u_2 \rangle \\
&= Eac + F(ad + bc) \\
&\quad + Gbd
\end{aligned}
$$
이다. 한편 [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 $\mathbf{I}_{\mathbf{x}}(p)h = (Ea + Fb,\ Fa + Gb)$이므로 표준내적의 정의에 의해 $\langle \mathbf{I}_{\mathbf{x}}(p)h, h' \rangle = (Ea + Fb)c + (Fa + Gb)d$이고, 이것은 위의 값과 같다. $w' = w$, 곧 $(c, d) = (a, b)$로 두면 $\lVert w \rVert^2 = \langle w, w \rangle$([[norm-in-inner-product-space|노름]]의 (2))는 $Ea^2 + 2Fab + Gb^2$이다.

**(3).** [[regular-parametrized-surface|정칙 매개 곡면]]의 (1)에 의해 $u_1, u_2$는 [[linear-independence|일차독립]]이므로 $u_1 \ne 0_{\mathbb{R}^3}$이고 $u_2 \ne 0_{\mathbb{R}^3}$이다(영벡터를 항으로 갖는 열은 일차종속이다). 노름의 (1), (2)에 의해 $E = \lVert u_1 \rVert^2 > 0$이고 $G = \lVert u_2 \rVert^2 > 0$이다. [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)에 의해 $\det \mathbf{I}_{\mathbf{x}}(p) = EG - FF = EG - F^2$이다. [[cross-product|외적]]의 (4)(라그랑주 항등식)에 의해
$$
\begin{aligned}
\lVert u_1 \times u_2 \rVert^2 &= \lVert u_1 \rVert^2 \lVert u_2 \rVert^2 \\
&\quad - \langle u_1, u_2 \rangle^2 \\
&= EG - F^2
\end{aligned}
$$
이다. 정칙 매개 곡면의 정의에 의해 $u_1 \times u_2 \ne 0_{\mathbb{R}^3}$이므로 노름의 (1)에 의해 이 값은 양수이고, 따라서 $F^2 < EG$이다. $A$의 열이 일차독립이므로 양의 정부호 행렬의 (9)에 의해 $A^TA = \mathbf{I}_{\mathbf{x}}(p)$는 양의 정부호이다. 마지막으로 $D = EG - F^2 \ne 0$이고 $B = D^{-1}\begin{pmatrix} G & -F \\ -F & E \end{pmatrix}$로 두면 [[matrix-product|행렬의 곱]]의 정의에 의해
$$
\begin{aligned}
&\mathbf{I}_{\mathbf{x}}(p)\begin{pmatrix} G & -F \\ -F & E \end{pmatrix} \\
&\quad = \begin{pmatrix} EG - F^2 & -EF + FE \\ FG - GF & -F^2 + GE \end{pmatrix} \\
&\quad = DI_2
\end{aligned}
$$
이다. 양변에 $D^{-1}$을 곱하면 $\mathbf{I}_{\mathbf{x}}(p)B = I_2$이고, 같은 계산으로 $B\,\mathbf{I}_{\mathbf{x}}(p) = I_2$이다. [[invertible-matrix|가역행렬과 역행렬]]의 정의에 의해 $\mathbf{I}_{\mathbf{x}}(p)$는 가역이고 그 역행렬은 $B$이다.

**(4).** 내적의 선형성과 대칭에 의해 $\langle w, u_1 \rangle = a\langle u_1, u_1 \rangle + b\langle u_2, u_1 \rangle = Ea + Fb$이고 $\langle w, u_2 \rangle = Fa + Gb$이다. (2)의 증명에서 본 것처럼 이것은 $\mathbf{I}_{\mathbf{x}}(p)(a, b)$의 두 성분이다. 두 변에 (3)의 $\mathbf{I}_{\mathbf{x}}(p)^{-1}$을 곱하면([[matrix-vector-product|행렬과 벡터의 곱]]과 [[matrix-product|행렬의 곱]]의 결합) 둘째 식을 얻는다.

**(5).** $\mathbf{x}$는 연속미분가능하므로 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (ii)에 의해 $1$번 연속미분가능하다. 그래서 $k \ge 1$이고 $\mathbf{x}$가 $k$번 연속미분가능할 때 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$와 역행렬의 성분이 $k - 1$번 연속미분가능하다는 것을 보이면, $k = 1$로 두고 같은 항목의 (1)의 (i)을 쓰면 연속도 나온다.

$\mathbf{x}$가 $k$번 연속미분가능하다고 하자. 같은 항목의 (2)의 (i)에 의해 사상 $\partial_j \mathbf{x} : U \to \mathbb{R}^3$은 $k - 1$번 연속미분가능하고, 사상의 정의에 의해 그 성분 함수 $\partial_j \mathbf{x}_i$ ($i \in \{1, 2, 3\}$)는 $k - 1$번 연속미분가능하다. 표준내적의 정의에 의해 $E_{\mathbf{x}}$는 $p$에서의 값이 $\partial_1 \mathbf{x}_1(p)\partial_1 \mathbf{x}_1(p) + \partial_1 \mathbf{x}_2(p)\partial_1 \mathbf{x}_2(p) + \partial_1 \mathbf{x}_3(p)\partial_1 \mathbf{x}_3(p)$인 함수이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)에 의해 $k - 1$번 연속미분가능하다. $F_{\mathbf{x}}$, $G_{\mathbf{x}}$도 같다. (3)에 의해 모든 $p$에서 $\det \mathbf{I}_{\mathbf{x}}(p) \ne 0$이므로 같은 규칙의 (8)을 $N = 2$, 성분 함수 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$에 쓰면 역행렬의 네 성분 함수는 $k - 1$번 연속미분가능하다.

제곱근의 함수에 대해서는, (3)과 [[norm-in-inner-product-space|노름]]의 (2)에 의해 모든 $p$에서 $\lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert$는 $0$ 이상이고 그 제곱이 $E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2$이므로, 이 값은 $\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}$과 같다. 정칙 매개 곡면의 (2)에 의해 $p$에서의 값이 $\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)$인 사상은 연속이고, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 그 노름의 함수는 연속이다. 값이 양수라는 것은 (3)이다.

**(6).** (i) 정칙 매개 곡면의 (3)의 (i)에 의해 $\mathbf{x}|_V$의 편도함수는 $V$의 점에서 $\mathbf{x}$의 편도함수와 같으므로 계수도 같다.

(ii) $f(y) = Qy + c$라 하자. 정칙 매개 곡면의 (3)의 (ii)에 의해 $\partial_j(f \circ \mathbf{x})(p) = Q\,\partial_j \mathbf{x}(p)$이고, [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (3)에 의해 $\langle Qy, Qz \rangle = \langle y, z \rangle$이므로 세 계수가 모두 같다.

(iii) 정칙 매개 곡면의 (3)의 (iii)에 의해 $\partial_j(a\mathbf{x} + b)(p) = a\,\partial_j \mathbf{x}(p)$이고, 내적의 선형성에 의해 $\langle au_j, au_k \rangle = a^2\langle u_j, u_k \rangle$이다. $\blacksquare$
:::

## 예시와 반례

:::example[안장 모양 곡면의 제1 기본 형식]
$\mathbf{x}(p) = (p_1,\ p_2,\ p_1 p_2)$로 정한 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$은 $\partial_1 \mathbf{x}(p) = (1, 0, p_2)$, $\partial_2 \mathbf{x}(p) = (0, 1, p_1)$이다. 외적이 $(-p_2, -p_1, 1)$이어서 셋째 성분이 늘 $1$이므로 $\mathbf{x}$는 정칙 매개 곡면이다. 따라서
$$
\begin{aligned}
E_{\mathbf{x}}(p) &= 1 + p_2^2, \\
F_{\mathbf{x}}(p) &= p_1 p_2, \\
G_{\mathbf{x}}(p) &= 1 + p_1^2
\end{aligned}
$$
이고 $E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2 = 1 + p_1^2 + p_2^2$이다. (3)대로 외적의 노름의 제곱과 같다. $p = (1, 1)$에서는
$$
\begin{gathered}
\mathbf{I}_{\mathbf{x}}(p) = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}, \\
\mathbf{I}_{\mathbf{x}}(p)^{-1} = \frac{1}{3}\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}
\end{gathered}
$$
이다. 접벡터 $w = \partial_1 \mathbf{x}(p) - \partial_2 \mathbf{x}(p) = (1, -1, 0)$의 길이의 제곱은 (2)로 $2 \cdot 1 - 2 \cdot 1 + 2 \cdot 1 = 2$이고, 직접 계산한 $1 + 1 + 0$과 같다. (4)로 거꾸로 가면 $\langle w, \partial_1 \mathbf{x}(p) \rangle = 1$, $\langle w, \partial_2 \mathbf{x}(p) \rangle = -1$이고 $\tfrac{1}{3}(2 + 1,\ -1 - 2) = (1, -1)$이 $w$의 좌표이다.
:::

:::example[그래프 매개화의 제1 기본 형식]
$W \subseteq \mathbb{R}^2$가 열린집합이고 $h : W \to \mathbb{R}$가 연속미분가능할 때 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (1)의 그래프 매개화 $\mathbf{x}(p) = (p_1, p_2, h(p))$의 편도함수는 $(1, 0, \partial_1 h(p))$, $(0, 1, \partial_2 h(p))$이므로
$$
\begin{aligned}
E_{\mathbf{x}} &= 1 + (\partial_1 h)^2, \\
F_{\mathbf{x}} &= \partial_1 h\,\partial_2 h, \\
G_{\mathbf{x}} &= 1 + (\partial_2 h)^2
\end{aligned}
$$
이고 $E_{\mathbf{x}}G_{\mathbf{x}} - F_{\mathbf{x}}^2 = 1 + (\partial_1 h)^2 + (\partial_2 h)^2$이다(각 점에서의 값으로 읽는다). $\partial_1 h(p) = \partial_2 h(p) = 0$인 점, 곧 접평면이 수평인 점에서 $\mathbf{I}_{\mathbf{x}}(p) = I_2$이다. 앞의 예는 $h(p) = p_1 p_2$인 경우이다.
:::

:::counterexample[정칙이 아닌 점에서 같은 식으로 만든 행렬]
$\mathbf{z}(p) = (p_1,\ p_2^3,\ 0)$으로 정한 $\mathbf{z} : \mathbb{R}^2 \to \mathbb{R}^3$은 $\partial_1 \mathbf{z}(p) = (1, 0, 0)$, $\partial_2 \mathbf{z}(p) = (0, 3p_2^2, 0)$이므로 외적은 $(0, 0, 3p_2^2)$이고, $p_2 = 0$인 점에서 정칙이 아니다. 그런 점에서 같은 식으로 행렬을 만들면 $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$이 되어 행렬식이 $0$이고 양의 정부호가 아니다. 방향 $(0, 1)$로 움직이는 속력 $\lVert D\mathbf{z}(p)(0, 1) \rVert$가 $0$이 되기 때문이다. (3)의 증명은 $\mathbf{x}$가 $p$에서 정칙이라는 것을 쓴다.
:::

## 확인 질문

:::check[원기둥의 매개화 $(\cos p_2, \sin p_2, p_1)$의 제1 기본 형식은 무엇인가?]
[[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (5)에서 $r = 1$로 두면 $\partial_1 \mathbf{x}(p) = (0, 0, 1)$, $\partial_2 \mathbf{x}(p) = (-\sin p_2, \cos p_2, 0)$이므로 $E_{\mathbf{x}} = 1$, $F_{\mathbf{x}} = 0$, $G_{\mathbf{x}} = \cos^2 p_2 + \sin^2 p_2 = 1$이고 모든 점에서 $\mathbf{I}_{\mathbf{x}}(p) = I_2$이다. 평면의 매개화 $(p_1, p_2, 0)$의 것과 같다. 원기둥은 평면이 아니지만 제1 기본 형식만으로는 둘을 구별할 수 없다.
:::

:::check[(3)에 의해 $|F_{\mathbf{x}}(p)| < \sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)}$이다. 등호가 성립하면 무엇이 깨지는가?]
등호는 $\langle \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle^2 = \lVert \partial_1 \mathbf{x}(p) \rVert^2 \lVert \partial_2 \mathbf{x}(p) \rVert^2$을 뜻하고, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (3)에 의해 두 편도함수가 일차종속이 된다. 그러면 $\mathbf{x}$는 $p$에서 정칙이 아니다. 정칙 매개 곡면에서는 일어나지 않는다.
:::
