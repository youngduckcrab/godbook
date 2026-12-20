---
title: 모양 연산자의 행렬
title_en: The Matrix of the Shape Operator
aliases: [모양 연산자의 행렬, 바인가르텐 방정식, 바인가르텐 행렬, matrix of the shape operator, Weingarten equations]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 𝐱 의 점 p 에서, 접평면의 기저 ∂₁𝐱(p), ∂₂𝐱(p) 에 관한 모양 연산자의 행렬은 제1 기본 형식의 역행렬과 제2 기본 형식의 곱 𝐈⁻¹𝐈𝐈 이다. 그 성분을 E, F, G, L, M, N 으로 적고, 단위 법벡터의 편도함수를 접평면의 기저로 펼친 식(바인가르텐 방정식), 모양 연산자의 행렬식 (LN − M²)/(EG − F²) 과 대각합 (EN − 2FM + GL)/(EG − F²), 고윳값의 판정 det(𝐈𝐈 − λ𝐈) = 0, 직교 매개화에서의 꼴과 미분 횟수를 진술한다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, vector-space, subspace, basis, dimension, linear-map, linear-map-examples, linear-maps-form-a-vector-space, matrix, matrix-vector-product, matrix-product, matrix-product-properties, invertible-matrix, determinant, determinant-of-product, determinant-and-invertibility, trace, matrix-in-bases, determinant-and-trace-of-linear-map, eigenvalue-and-eigenvector, self-adjoint-map, partial-derivative, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, cosine-and-sine, derivatives-of-cosine-and-sine, square-root-exists, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, first-fundamental-form, second-fundamental-form, derivatives-of-unit-normal, shape-operator, shape-operator-is-self-adjoint]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, p.47; 2.2 Exercises, 연습문제 1, 2, p.53; 2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, (††), p.59"
    checked: original
    note: "출처는 p.47 에서 {x_u, x_v} 가 정규직교 기저이면 행렬 II_P 가 모양 연산자를 나타낸다고 적고, 일반적으로 기저 {x_u, x_v} 에 관한 S_P 의 행렬이 I_P⁻¹II_P 라는 것은 연습문제 2 로 미룬다. 2.2 Exercises 의 연습문제 2(p.53)는 (a) 이 행렬이 I_P⁻¹II_P 임을 보이라고 하고(힌트: S_P(x_u) = ax_u + bx_v, S_P(x_v) = cx_u + dx_v 로 두고 ℓ, m, n 의 정의로 a, b, c, d 의 연립일차방정식을 얻는다), (b) K = (ℓn − m²)/(EG − F²) 를 이끌어 내라고 한다. (1)이 (a)이고, (4)의 행렬식이 (b)이다. 연습문제 1(p.53)은 배꼽점이 없고 매개변수 곡선이 곡률선이면 F = m = 0 이고 주곡률이 ℓ/E, n/G 이며, 거꾸로 F = m = 0 이면 매개변수 곡선이 곡률선이라는 것을 보이라고 한다. (6)의 (iii)이 그 둘째 부분의 한 점에서의 꼴이다. 2.3절 p.59 는 연습문제 2 에 의해 이 행렬이 1/(EG − F²) 에 성분 ℓG − mF, mG − nF, −ℓF + mE, −mF + nE 인 행렬을 곱한 것이라고 적고, (††)에서 n_u = −(ax_u + bx_v), n_v = −(cx_u + dx_v) 를 적는다. (2)와 (3)이 이것이다. 출처의 ℓ, m, n 을 이 항목은 L, M, N 으로 쓴다(출처의 n 은 단위 법벡터의 이름이기도 하다). 출처는 매개화를 C³ 으로 가정하고, 이 항목은 두 번 연속미분가능만 가정한다."
  - ref: teo-brioschi-formula
    loc: "2 Classical Theory of Surfaces, 바인가르텐 사상의 행렬과 가우스 곡률, p.3–4, Brioschi_Formula_for_Gaussian_Curvature.tex:127–138"
    checked: original
    note: "출처는 가우스 곡률을 바인가르텐 사상의 행렬식으로 정의하고, 기저 {σ_u, σ_v} 에 관한 그 행렬을 A 로 두어 𝒲(σ_u) = aσ_u + cσ_v, 𝒲(σ_v) = bσ_u + dσ_v 에서 σ_u, σ_v 와의 내적으로 L = aE + cF, M = aF + cG, M = bE + dF, N = bF + dG 를 얻은 뒤 A = ℱ_I⁻¹ℱ_II 와 K = det A = (LN − M²)/(EG − F²) 를 적는다. (1)의 증명은 같은 내적을 제1 기본 형식의 (4)로 정리한 것이고, (4)의 행렬식이 출처의 마지막 식이다. 이 항목은 행렬식의 값만 진술하고 가우스 곡률이라는 이름은 붙이지 않는다."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, D Shape operator, 10.4 Theorem, p.94–95, surfaces-curvature.tex:218–280"
    checked: original
    note: "출처의 10.4 Theorem 은 모양 연산자와 매개화의 편도함수의 내적 ⟨Shape(s_u), s_u⟩ = ⟨s_uu, ν⟩ 등을 진술할 뿐 기저 s_u, s_v 에 관한 행렬을 적지 않는다. (1)의 증명이 쓰는 내적은 이 정리의 식과 같은 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$, 전미분 $D\mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 제1 기본 형식 $\mathbf{I}_{\mathbf{x}}(p)$와 그 계수 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 제2 기본 형식 $\mathbf{II}_{\mathbf{x}}(p)$와 그 성분 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$는 [[second-fundamental-form|제2 기본 형식]], 단위 법벡터의 편도함수 $\partial_j \nu_{\mathbf{x}}(p)$는 [[derivatives-of-unit-normal|단위 법벡터의 편도함수]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]]의 것이다. 기저에 관한 선형사상의 행렬 $[T]_{\mathcal{B}}$와 좌표벡터 $[v]_{\mathcal{B}}$는 [[matrix-in-bases|기저에 관한 선형사상의 행렬]], 선형사상의 행렬식 $\det T$와 대각합 $\operatorname{tr} T$는 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]], 고윳값과 고유벡터는 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]], 행렬의 대각합 $\operatorname{tr}$은 [[trace|대각합]], 역행렬은 [[invertible-matrix|가역행렬]], 단위행렬 $I_2$는 [[matrix|행렬]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이다.

아래 (1)–(6)에서 $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이고 $p \in U$이다. $\mathcal{B}_p$를 길이 $2$인 열 $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$로 둔다. 접평면의 (1)에 의해 $\mathcal{B}_p$는 $T_p\mathbf{x}$의 기저이다. $E$, $F$, $G$, $L$, $M$, $N$은 $p$에서의 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$, $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$의 값이고, $\Delta = EG - F^2$이다. 제1 기본 형식의 (3)에 의해 $\Delta > 0$이고 $\mathbf{I}_{\mathbf{x}}(p)$는 가역이다.

1. (행렬) $A = \mathbf{I}_{\mathbf{x}}(p)^{-1}\mathbf{II}_{\mathbf{x}}(p)$로 두면
   $$
   [\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{B}_p} = A
   $$
   이다. 곧 $\mathbf{I}_{\mathbf{x}}(p)\,[\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{B}_p} = \mathbf{II}_{\mathbf{x}}(p)$이고, 모든 $h \in \mathbb{R}^2$에서
   $$
   \begin{aligned}
   &\operatorname{Shape}_{\mathbf{x}}(p)\bigl(D\mathbf{x}(p)h\bigr) \\
   &\quad = D\mathbf{x}(p)(Ah)
   \end{aligned}
   $$
   이다. 또 $2 \times 2$ 행렬 $B$가 $\mathbf{I}_{\mathbf{x}}(p)B = \mathbf{II}_{\mathbf{x}}(p)$를 만족하면 $B = A$이다.
2. (성분) $A$의 $(i, j)$ 성분을 $a_{i,j}$로 쓰면
   $$
   \begin{aligned}
   \Delta\, a_{1,1} &= GL - FM, \\
   \Delta\, a_{1,2} &= GM - FN, \\
   \Delta\, a_{2,1} &= EM - FL, \\
   \Delta\, a_{2,2} &= EN - FM
   \end{aligned}
   $$
   이다.
3. (바인가르텐 방정식) (2)의 $a_{i,j}$에 대하여 $j = 1, 2$에서
   $$
   \begin{aligned}
   &\operatorname{Shape}_{\mathbf{x}}(p)\bigl(\partial_j \mathbf{x}(p)\bigr) \\
   &\quad = a_{1,j}\,\partial_1 \mathbf{x}(p) + a_{2,j}\,\partial_2 \mathbf{x}(p), \\
   &\partial_j \nu_{\mathbf{x}}(p) \\
   &\quad = -a_{1,j}\,\partial_1 \mathbf{x}(p) - a_{2,j}\,\partial_2 \mathbf{x}(p)
   \end{aligned}
   $$
   이다.
4. (행렬식과 대각합) 모양 연산자의 행렬식과 대각합은
   $$
   \begin{aligned}
   &\det \operatorname{Shape}_{\mathbf{x}}(p) \\
   &\quad = \frac{LN - M^2}{\Delta}, \\
   &\operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p) \\
   &\quad = \frac{EN - 2FM + GL}{\Delta}
   \end{aligned}
   $$
   이다. 특히 $\det \operatorname{Shape}_{\mathbf{x}}(p) = \det \mathbf{II}_{\mathbf{x}}(p) / \det \mathbf{I}_{\mathbf{x}}(p)$이고, 그 부호는 $\det \mathbf{II}_{\mathbf{x}}(p)$의 부호와 같다.
5. (고윳값과 고유벡터) $\lambda$가 실수이고 $h \in \mathbb{R}^2$라 하자.
   - (i) $\operatorname{Shape}_{\mathbf{x}}(p)\bigl(D\mathbf{x}(p)h\bigr) = \lambda\, D\mathbf{x}(p)h$인 것은 정확히 $Ah = \lambda h$일 때이고, 정확히 $\mathbf{II}_{\mathbf{x}}(p)h = \lambda\,\mathbf{I}_{\mathbf{x}}(p)h$일 때이다. 따라서 $D\mathbf{x}(p)h$가 $\lambda$에 속하는 $\operatorname{Shape}_{\mathbf{x}}(p)$의 고유벡터인 것은 정확히 $h \ne 0$이고 $\mathbf{II}_{\mathbf{x}}(p)h = \lambda\,\mathbf{I}_{\mathbf{x}}(p)h$일 때이다.
   - (ii) $\lambda$가 $\operatorname{Shape}_{\mathbf{x}}(p)$의 고윳값인 것은 정확히 $\det\bigl(\mathbf{II}_{\mathbf{x}}(p) - \lambda\,\mathbf{I}_{\mathbf{x}}(p)\bigr) = 0$일 때이고, 정확히
     $$
     \begin{aligned}
     &\lambda^2 - \bigl(\operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p)\bigr)\lambda \\
     &\quad + \det \operatorname{Shape}_{\mathbf{x}}(p) = 0
     \end{aligned}
     $$
     일 때이다. 모든 실수 $\lambda$에서 $\det\bigl(\mathbf{II}_{\mathbf{x}}(p) - \lambda\,\mathbf{I}_{\mathbf{x}}(p)\bigr)$는 이 식의 왼쪽에 $\Delta$를 곱한 것이다.
6. (특별한 매개화)
   - (i) $F = 0$이면 $A = \begin{pmatrix} L/E & M/E \\ M/G & N/G \end{pmatrix}$이다.
   - (ii) $\mathbf{I}_{\mathbf{x}}(p) = I_2$, 곧 $\mathcal{B}_p$가 정규직교이면 $A = \mathbf{II}_{\mathbf{x}}(p)$이다.
   - (iii) $F = M = 0$이면 $A$는 대각성분이 $L/E$, $N/G$인 대각행렬이고, $\partial_1 \mathbf{x}(p)$는 $L/E$에 속하는, $\partial_2 \mathbf{x}(p)$는 $N/G$에 속하는 $\operatorname{Shape}_{\mathbf{x}}(p)$의 고유벡터이다.
7. (미분 횟수) $k \ge 2$인 정수 $k$에서 $\mathbf{x} : U \to \mathbb{R}^3$이 $k$번 연속미분가능한 정칙 매개 곡면이라 하자. $p \in U$에서의 값이 각각 $[\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{B}_p}$의 네 성분, $\det \operatorname{Shape}_{\mathbf{x}}(p)$, $\operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p)$인 여섯 함수 $U \to \mathbb{R}$는 모두 $k - 2$번 연속미분가능하다. 특히 연속이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open, $\mathbf{x} : U \to \mathbb{R}^3$ a $2$ times continuously differentiable regular parametrized surface, $p \in U$, and $\mathcal{B}_p = \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$. Write $E, F, G, L, M, N$ for the values at $p$ and $\Delta = EG - F^2 > 0$.

1. (Matrix) With $A = \mathbf{I}_{\mathbf{x}}(p)^{-1}\mathbf{II}_{\mathbf{x}}(p)$ we have $[\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{B}_p} = A$, i.e. $\operatorname{Shape}_{\mathbf{x}}(p)(D\mathbf{x}(p)h) = D\mathbf{x}(p)(Ah)$ for all $h$; $A$ is the only matrix $B$ with $\mathbf{I}_{\mathbf{x}}(p)B = \mathbf{II}_{\mathbf{x}}(p)$.
2. (Entries) $A = \Delta^{-1}\begin{pmatrix} GL - FM & GM - FN \\ EM - FL & EN - FM \end{pmatrix}$.
3. (Weingarten equations) $\partial_j \nu_{\mathbf{x}}(p) = -a_{1,j}\partial_1 \mathbf{x}(p) - a_{2,j}\partial_2 \mathbf{x}(p)$, where $a_{i,j}$ are the entries of $A$.
4. (Determinant and trace) $\det \operatorname{Shape}_{\mathbf{x}}(p) = (LN - M^2)/\Delta$ and $\operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p) = (EN - 2FM + GL)/\Delta$.
5. (Eigenvalues) $D\mathbf{x}(p)h$ is an eigenvector for $\lambda$ iff $h \ne 0$ and $\mathbf{II}_{\mathbf{x}}(p)h = \lambda\mathbf{I}_{\mathbf{x}}(p)h$; $\lambda$ is an eigenvalue iff $\det(\mathbf{II}_{\mathbf{x}}(p) - \lambda\mathbf{I}_{\mathbf{x}}(p)) = 0$ iff $\lambda^2 - (\operatorname{tr}\operatorname{Shape}_{\mathbf{x}}(p))\lambda + \det\operatorname{Shape}_{\mathbf{x}}(p) = 0$.
6. (Special parametrizations) If $F = 0$ then $A = \begin{pmatrix} L/E & M/E \\ M/G & N/G \end{pmatrix}$; if $\mathcal{B}_p$ is orthonormal then $A = \mathbf{II}_{\mathbf{x}}(p)$; if $F = M = 0$ then $\partial_1 \mathbf{x}(p)$, $\partial_2 \mathbf{x}(p)$ are eigenvectors with eigenvalues $L/E$, $N/G$.
7. (Smoothness) If $\mathbf{x}$ is $k$ times continuously differentiable ($k \ge 2$), the entries of the matrix and the determinant and trace of the shape operator are $k - 2$ times continuously differentiable functions of $p$.
:::

## 직관

모양 연산자는 접평면 위의 선형사상이므로, 접평면의 기저를 하나 정하면 $2 \times 2$ 행렬로 적을 수 있습니다. 매개화가 주는 기저 $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$는 대개 정규직교가 아니어서, 제2 기본 형식 $\mathbf{II}_{\mathbf{x}}(p)$가 곧바로 그 행렬이 되지는 않습니다. $\mathbf{II}_{\mathbf{x}}(p)$의 성분은 모양 연산자의 값과 기저 벡터의 **내적**이고, 행렬의 성분은 모양 연산자의 값의 **좌표**입니다. 내적에서 좌표로 가는 다리가 제1 기본 형식의 역행렬이라는 것([[first-fundamental-form|제1 기본 형식]]의 (4))이 이 명제의 전부입니다. 기저가 정규직교이면 내적이 곧 좌표이므로 $\mathbf{I}_{\mathbf{x}}(p) = I_2$이고 두 행렬이 같아집니다((6)의 (ii)).

행렬식과 대각합은 기저를 바꿔도 변하지 않으므로, 이 행렬로 계산한 $(LN - M^2)/\Delta$와 $(EN - 2FM + GL)/\Delta$는 매개화의 기저에 기대지 않는 모양 연산자 자신의 수입니다. 행렬 $A$ 자체는 대칭이 아닐 수 있지만(아래 예시), 고윳값은 $\mathbf{II}_{\mathbf{x}}(p)h = \lambda\,\mathbf{I}_{\mathbf{x}}(p)h$라는 대칭행렬 두 개로 된 식으로 찾을 수 있습니다.

## 증명

:::idea
$\operatorname{Shape}_{\mathbf{x}}(p)(\partial_j \mathbf{x}(p))$의 좌표는 제1 기본 형식의 (4)에 의해 $\mathbf{I}_{\mathbf{x}}(p)^{-1}$에 그 벡터와 $\partial_1 \mathbf{x}(p)$, $\partial_2 \mathbf{x}(p)$의 내적을 곱한 것이고, 그 내적은 모양 연산자의 (3)에 의해 $\mathbf{II}_{\mathbf{x}}(p)$의 $j$번째 열이다. 나머지는 이 행렬로 하는 계산이다.
:::

:::proof
$S = \operatorname{Shape}_{\mathbf{x}}(p)$, $\mathbf{I} = \mathbf{I}_{\mathbf{x}}(p)$, $\mathbf{II} = \mathbf{II}_{\mathbf{x}}(p)$로 줄여 쓴다. $\mathbf{I}$의 $(i, j)$ 성분은 $\langle \partial_i \mathbf{x}(p), \partial_j \mathbf{x}(p) \rangle$이고, 제1 기본 형식의 (1)과 제2 기본 형식의 (2)에 의해 $\mathbf{I}$와 $\mathbf{II}$는 대칭행렬이다.

**(1)** $j \in \{1, 2\}$라 하고 $w = S(\partial_j \mathbf{x}(p))$로 두자. $w \in T_p\mathbf{x}$이므로 접평면의 (1)에 의해 $w = c_1 \partial_1 \mathbf{x}(p) + c_2 \partial_2 \mathbf{x}(p)$인 실수 $c_1$, $c_2$가 하나씩 있고, [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (1)에 의해 $[w]_{\mathcal{B}_p} = (c_1, c_2)$이다. 그 항목의 (2)에 의해 $(c_1, c_2)$는 $[S]_{\mathcal{B}_p}$의 $j$번째 열이다. [[shape-operator|모양 연산자]]의 (3)에 의해 $i \in \{1, 2\}$에서 $\langle w, \partial_i \mathbf{x}(p) \rangle$는 $\mathbf{II}$의 $(j, i)$ 성분이고, $\mathbf{II}$가 대칭이므로 $(i, j)$ 성분이다. 곧 $(\langle w, \partial_1 \mathbf{x}(p) \rangle, \langle w, \partial_2 \mathbf{x}(p) \rangle)$는 $\mathbf{II}$의 $j$번째 열이다. 제1 기본 형식의 (4)의 첫째 식에 의해 $\mathbf{I}(c_1, c_2)$는 이 열이다. [[matrix-product|행렬의 곱]]의 (2)의 성분 공식에 의해 $\mathbf{I}[S]_{\mathcal{B}_p}$의 $j$번째 열은 $\mathbf{I}$에 $[S]_{\mathcal{B}_p}$의 $j$번째 열을 곱한 $\mathbf{I}(c_1, c_2)$이므로, 두 열이 모두 같아 $\mathbf{I}[S]_{\mathcal{B}_p} = \mathbf{II}$이다.

$2 \times 2$ 행렬 $B$가 $\mathbf{I}B = \mathbf{II}$를 만족하면 [[matrix-product-properties|행렬의 곱의 성질]]의 (1)과 (4)에 의해 $B = I_2 B = (\mathbf{I}^{-1}\mathbf{I})B = \mathbf{I}^{-1}(\mathbf{I}B) = \mathbf{I}^{-1}\mathbf{II} = A$이다. $B = [S]_{\mathcal{B}_p}$로 두면 $[S]_{\mathcal{B}_p} = A$이다.

$h \in \mathbb{R}^2$이면 접평면의 (1)에 의해 $D\mathbf{x}(p)h = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$이므로 $[D\mathbf{x}(p)h]_{\mathcal{B}_p} = h$이다. 기저에 관한 선형사상의 행렬의 (3)에 의해 $[S(D\mathbf{x}(p)h)]_{\mathcal{B}_p} = Ah$이고, 다시 그 항목의 (1)에 의해 $S(D\mathbf{x}(p)h) = (Ah)_1 \partial_1 \mathbf{x}(p) + (Ah)_2 \partial_2 \mathbf{x}(p) = D\mathbf{x}(p)(Ah)$이다.

**(2)** 제1 기본 형식의 (3)에 의해 $\mathbf{I}^{-1} = \Delta^{-1}\begin{pmatrix} G & -F \\ -F & E \end{pmatrix}$이다. [[matrix-product-properties|행렬의 곱의 성질]]의 (3)에 의해 $A$는 $\begin{pmatrix} G & -F \\ -F & E \end{pmatrix}\mathbf{II}$에 $\Delta^{-1}$을 곱한 것이고, $\mathbf{II} = \begin{pmatrix} L & M \\ M & N \end{pmatrix}$이므로 [[matrix-product|행렬의 곱]]의 (2)에 의해 이 곱의 성분은 차례로 $GL - FM$, $GM - FN$, $-FL + EM$, $-FM + EN$이다. 양쪽에 $\Delta$를 곱하면 (2)이다.

**(3)** 첫째 식은 (1)의 증명에서 $(c_1, c_2) = (a_{1,j}, a_{2,j})$라는 것이다. 모양 연산자의 정의에 의해 $S(\partial_j \mathbf{x}(p)) = -\partial_j \nu_{\mathbf{x}}(p)$이므로 양쪽에 $-1$을 곱하면 둘째 식이다.

**(4)** [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 정의에 의해 $\det S = \det A$, $\operatorname{tr} S = \operatorname{tr} A$이다. [[determinant|행렬식]]의 (4)와 이 명제의 (2)의 성분으로
$$
\begin{aligned}
&\det A \\
&= \Delta^{-2}\bigl((GL - FM)(EN - FM) \\
&\qquad - (GM - FN)(EM - FL)\bigr)
\end{aligned}
$$
이다. 괄호 안의 두 곱을 펼쳐 빼면
$$
\begin{aligned}
&EGLN - FGLM - EFMN \\
&\quad + F^2M^2 - EGM^2 \\
&\quad + FGLM + EFMN - F^2LN \\
&= (EG - F^2)(LN - M^2)
\end{aligned}
$$
이므로 $\det A = \Delta^{-1}(LN - M^2)$이다. [[trace|대각합]]의 정의에 의해 $\operatorname{tr} A = \Delta^{-1}\bigl((GL - FM) + (EN - FM)\bigr) = \Delta^{-1}(EN - 2FM + GL)$이다. $\det \mathbf{I} = \Delta$이고 $\det \mathbf{II} = LN - M^2$이므로 $\det S = \det \mathbf{II}/\det \mathbf{I}$이고, $\Delta > 0$이므로 부호가 같다.

**(5)** (i) (1)에 의해 $S(D\mathbf{x}(p)h) = D\mathbf{x}(p)(Ah)$이고, $\lambda D\mathbf{x}(p)h = D\mathbf{x}(p)(\lambda h)$이다. 접평면의 (1)에 의해 $D\mathbf{x}(p) : \mathbb{R}^2 \to T_p\mathbf{x}$는 전단사이므로, 두 값이 같은 것은 정확히 $Ah = \lambda h$일 때이다. $\mathbf{I}$가 가역이므로 $Ah = \lambda h$인 것은 왼쪽에 $\mathbf{I}$를 곱한 $\mathbf{II}h = \lambda\,\mathbf{I}h$와 같고, 거꾸로 이 식의 왼쪽에 $\mathbf{I}^{-1}$을 곱하면 $Ah = \lambda h$이다. $D\mathbf{x}(p)$가 단사이고 선형이므로 $D\mathbf{x}(p)h \ne 0_{\mathbb{R}^3}$인 것은 정확히 $h \ne 0$일 때이고, [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 정의에 의해 마지막 문장이 따른다.

(ii) $T_p\mathbf{x}$의 모든 원소는 $D\mathbf{x}(p)h$ 꼴이므로, (i)에 의해 $\lambda$가 $S$의 고윳값인 것은 정확히 $Ah = \lambda h$이고 $h \ne 0$인 $h \in \mathbb{R}^2$가 있을 때, 곧 $\lambda$가 행렬 $A$의 고윳값일 때이다. 고윳값과 고유벡터의 (4)에 의해 이것은 $A - \lambda I_2$가 가역이 아닐 때이고, [[determinant-and-invertibility|행렬식과 가역성]]의 (1)에 의해 $\det(A - \lambda I_2) = 0$일 때이다. 행렬의 곱의 성질의 (2), (3), (4)와 (1)의 $\mathbf{I}A = \mathbf{II}$에 의해 $\mathbf{I}(A - \lambda I_2) = \mathbf{I}A - \lambda\mathbf{I} = \mathbf{II} - \lambda\mathbf{I}$이므로, [[determinant-of-product|곱의 행렬식]]의 (1)에 의해
$$
\begin{aligned}
&\det(\mathbf{II} - \lambda\mathbf{I}) \\
&\quad = \Delta \det(A - \lambda I_2)
\end{aligned}
$$
이고 $\Delta \ne 0$이다. 또 (2)의 $a_{i,j}$에 대하여 행렬식의 (4)에 의해
$$
\begin{aligned}
&\det(A - \lambda I_2) \\
&= (a_{1,1} - \lambda)(a_{2,2} - \lambda) - a_{2,1}a_{1,2} \\
&= \lambda^2 - (\operatorname{tr} A)\lambda + \det A
\end{aligned}
$$
이다. (4)의 증명에서 $\operatorname{tr} A = \operatorname{tr} S$, $\det A = \det S$이므로 세 조건이 같고, 마지막 문장은 위의 두 식을 합친 것이다.

**(6)** (i) (2)에서 $F = 0$이면 $\Delta = EG$이고 성분이 $GL/(EG)$, $GM/(EG)$, $EM/(EG)$, $EN/(EG)$이므로 $L/E$, $M/E$, $M/G$, $N/G$이다.

(ii) $\mathbf{I} = I_2$이면 $\mathbf{I}^{-1} = I_2$이므로 $A = \mathbf{II}$이다. $\mathbf{I}$의 성분이 $\partial_i \mathbf{x}(p)$끼리의 내적이므로 $\mathbf{I} = I_2$인 것은 정확히 $\mathcal{B}_p$가 정규직교일 때이다.

(iii) (i)에 $M = 0$을 넣으면 $A$는 대각성분이 $L/E$, $N/G$인 대각행렬이다. (3)의 첫째 식에서 $a_{2,1} = a_{1,2} = 0$이므로 $S(\partial_1 \mathbf{x}(p)) = (L/E)\,\partial_1 \mathbf{x}(p)$, $S(\partial_2 \mathbf{x}(p)) = (N/G)\,\partial_2 \mathbf{x}(p)$이고, 두 벡터는 $0_{\mathbb{R}^3}$이 아니다.

**(7)** 제1 기본 형식의 (5)에 의해 $p$에서의 값이 $\mathbf{I}_{\mathbf{x}}(p)^{-1}$의 각 성분인 네 함수는 $k - 1$번 연속미분가능하고, [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (ii)에 의해 $k - 2$번 연속미분가능하다. 제2 기본 형식의 (2)에 의해 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$는 $k - 2$번 연속미분가능하다. (1)에 의해 $[S]_{\mathcal{B}_p}$의 각 성분은 이 함수들의 곱 둘의 합이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)에 의해 $k - 2$번 연속미분가능하다. $\det S = a_{1,1}a_{2,2} - a_{2,1}a_{1,2}$와 $\operatorname{tr} S = a_{1,1} + a_{2,2}$도 같은 규칙에 의해 그렇다. 마지막 문장은 k번 연속미분가능한 함수의 (2)의 (iii)이다.
:::

## 예시와 반례

:::example[안장 𝐱(p) = (p₁, p₂, p₁p₂) 의 행렬]
$h(p) = p_1 p_2$의 그래프 매개화 $\mathbf{x}(p) = (p_1,\ p_2,\ p_1 p_2)$를 보자. [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (1)에 의해 $\partial_1 \mathbf{x}(p) = (1, 0, p_2)$, $\partial_2 \mathbf{x}(p) = (0, 1, p_1)$이고, $w = \sqrt{1 + p_1^2 + p_2^2}$로 두면 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (i)에 의해 $\nu_{\mathbf{x}}(p) = w^{-1}(-p_2,\ -p_1,\ 1)$이다. 따라서 $E = 1 + p_2^2$, $F = p_1 p_2$, $G = 1 + p_1^2$, $\Delta = (1 + p_2^2)(1 + p_1^2) - p_1^2 p_2^2 = w^2$이다. 성분마다 편미분하면 $\partial_1 \partial_1 \mathbf{x}(p) = \partial_2 \partial_2 \mathbf{x}(p) = 0_{\mathbb{R}^3}$, $\partial_2 \partial_1 \mathbf{x}(p) = (0, 0, 1)$이므로 $L = N = 0$, $M = w^{-1}$이다. (2)에 의해
$$
\begin{aligned}
&[\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{B}_p} \\
&\quad = w^{-3}\begin{pmatrix} -p_1 p_2 & 1 + p_1^2 \\ 1 + p_2^2 & -p_1 p_2 \end{pmatrix}
\end{aligned}
$$
이다. $p_1^2 \ne p_2^2$이면 $(1, 2)$ 성분과 $(2, 1)$ 성분이 달라 대칭행렬이 아니다. (4)에 의해 $\det \operatorname{Shape}_{\mathbf{x}}(p) = -w^{-2}/w^2 = -w^{-4}$이고 $\operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p) = -2p_1 p_2\,w^{-3}$이다. 원점에서는 $w = 1$이고 행렬이 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이다. (3)으로 $\partial_1 \nu_{\mathbf{x}}(0) = -\partial_2 \mathbf{x}(0) = (0, -1, 0)$을 얻는데, 이것은 $\nu_{\mathbf{x}}(se_1) = (1 + s^2)^{-1/2}(0,\ -s,\ 1)$을 $s = 0$에서 직접 미분한 것과 같다.
:::

:::example[구면 좌표에서의 행렬과 (6)의 (iii)]
$r > 0$이고 $\mathbf{x}$가 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (4)의 구면 좌표를 띠 $S = \{p : |p_1| < \pi/2\}$로 제한한 것이라 하자. 그 항목의 (4)에 의해 $\partial_1 \mathbf{x}(p) = r(-\sin p_1 \cos p_2,\ -\sin p_1 \sin p_2,\ \cos p_1)$, $\partial_2 \mathbf{x}(p) = r(-\cos p_1 \sin p_2,\ \cos p_1 \cos p_2,\ 0)$이므로 $E = r^2$, $F = 0$, $G = r^2\cos^2 p_1$이다. 단위 법벡터의 (5)의 (iv)에 의해 $\nu_{\mathbf{x}}(p) = -r^{-1}\mathbf{x}(p)$이다. 성분마다 편미분하면 $\partial_1 \partial_1 \mathbf{x}(p) = -\mathbf{x}(p)$, $\partial_2 \partial_1 \mathbf{x}(p) = r(\sin p_1 \sin p_2,\ -\sin p_1 \cos p_2,\ 0)$, $\partial_2 \partial_2 \mathbf{x}(p) = -r\cos p_1(\cos p_2,\ \sin p_2,\ 0)$이고, $\lVert \mathbf{x}(p) \rVert = r$이므로
$$
\begin{aligned}
L &= r^{-1}\lVert \mathbf{x}(p) \rVert^2 = r, \\
M &= 0, \\
N &= r\cos^2 p_1
\end{aligned}
$$
이다. ($M$은 $\mathbf{x}(p)$와 내적하면 $r^2\cos p_1 \sin p_1(\cos p_2 \sin p_2 - \sin p_2 \cos p_2) = 0$이기 때문이고, $N$은 $r^{-1}\cdot r\cos p_1 \cdot r\cos p_1(\cos^2 p_2 + \sin^2 p_2)$이다.) $F = M = 0$이므로 (6)의 (iii)에 의해 행렬은 대각성분이 $L/E = r^{-1}$, $N/G = r^{-1}$인 대각행렬 $r^{-1}I_2$이고, $\partial_1 \mathbf{x}(p)$와 $\partial_2 \mathbf{x}(p)$가 모두 $r^{-1}$에 속하는 고유벡터이다. 이것은 [[shape-operator|모양 연산자]]의 (5)의 (iii)과 맞는다. (4)로 $\det = r^{-2}$, $\operatorname{tr} = 2r^{-1}$이다.
:::

:::counterexample[기저 ∂₁𝐱(p), ∂₂𝐱(p) 에 관한 행렬의 고윳값을 제2 기본 형식의 고윳값으로 구하면 틀릴 수 있다]
위 안장의 점 $p = (1, 0)$에서 $w^2 = 2$, $E = 1$, $F = 0$, $G = 2$, $L = N = 0$, $M = 2^{-1/2}$이다. 제2 기본 형식 $\begin{pmatrix} 0 & 2^{-1/2} \\ 2^{-1/2} & 0 \end{pmatrix}$의 고윳값은 $\lambda^2 = 1/2$에서 $\pm 2^{-1/2}$이다. 그런데 (5)의 (ii)의 식은 $\det(\mathbf{II} - \lambda\mathbf{I}) = (0 - \lambda)(0 - 2\lambda) - (2^{-1/2})^2 = 2\lambda^2 - 1/2$이므로, 모양 연산자의 고윳값은 $\lambda^2 = 1/4$에서 $\pm 1/2$이다. 실제로 (6)의 (i)로 행렬은 $\begin{pmatrix} 0 & 2^{-1/2} \\ 2^{-3/2} & 0 \end{pmatrix}$이고 $(1, 2^{-1/2})$를 곱하면 $(1/2,\ 2^{-3/2}) = \tfrac12(1, 2^{-1/2})$이다. 둘이 다른 것은 이 점에서 $\mathbf{I}_{\mathbf{x}}(p) \ne I_2$이기 때문이다.
:::

## 확인 질문

:::check[(4)의 det Shape 의 부호가 det 𝐈𝐈 의 부호와 같은데, 대각합의 부호도 tr 𝐈𝐈 의 부호와 늘 같은가?]
그렇지 않다. $\operatorname{tr} \mathbf{II}_{\mathbf{x}}(p) = L + N$이고 (4)의 대각합의 분자는 $EN - 2FM + GL$이다. 위 안장에서 $L = N = 0$이므로 $\operatorname{tr} \mathbf{II}_{\mathbf{x}}(p) = 0$이지만, $p = (1, 1)$에서 $w = \sqrt{3}$이고 $\operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p) = -2 \cdot 3^{-3/2} \ne 0$이다. 행렬식은 곱셈에 대한 성질 $\det(\mathbf{I}^{-1}\mathbf{II}) = \det \mathbf{II}/\det \mathbf{I}$가 있어 부호가 지켜지지만, 대각합에는 그런 성질이 없다.
:::

:::check[(5)의 (ii)의 이차방정식은 언제나 실근을 갖는가?]
그렇다. [[shape-operator-is-self-adjoint|모양 연산자는 자기수반이다]]의 (2)에 의해 정규직교 기저 $\mathcal{C}$에 관한 행렬 $\begin{pmatrix} \alpha & \beta \\ \beta & \delta \end{pmatrix}$가 대칭이고, 행렬식과 대각합은 기저에 따르지 않으므로 판별식은 $(\alpha + \delta)^2 - 4(\alpha\delta - \beta^2) = (\alpha - \delta)^2 + 4\beta^2 \ge 0$이다. 행렬 $A$ 자체가 대칭이 아니어도(위 안장) 그렇다.
:::
