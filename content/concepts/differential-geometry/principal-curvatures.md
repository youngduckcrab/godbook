---
title: 주곡률과 주방향
title_en: Principal Curvatures and Principal Directions
aliases: [주곡률, 주방향, 배꼽점, 평면점, principal curvatures, principal directions, umbilic point, planar point]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 𝐱 의 점 p 에서 모양 연산자는 접평면 위의 자기수반사상이므로 고윳값을 갖는다. 그 가운데 가장 작은 것과 가장 큰 것을 주곡률 k_{𝐱,1}(p) ≤ k_{𝐱,2}(p), 길이가 1인 고유벡터를 주방향이라 한다. 고윳값은 이 둘뿐이고 주방향으로 된 정규직교 기저가 있으며, 합과 곱이 대각합과 행렬식이고, 단위 접벡터 v 에 대한 ⟨Shape v, v⟩ 의 최솟값과 최댓값이다. 두 주곡률이 같은 점을 배꼽점, 둘 다 0 인 점을 평면점이라 한다."
requires: [standard-inner-product, order-properties-of-reals, square-root-exists, basis, linear-map, linear-map-examples, inner-product-space, orthonormal-basis, self-adjoint-map, eigenvalue-and-eigenvector, spectral-theorem, symmetric-matrix-has-eigenvalue, matrix-in-bases, diagonalizable, determinant, trace, determinant-and-trace-of-linear-map, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, first-fundamental-form, second-fundamental-form, shape-operator, shape-operator-is-self-adjoint, examples-of-shape-operator]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Definition (principal curvatures), p.47; Proposition 2.3 (Euler's Formula), p.47–48; p.49 첫 문단; Definition (umbilic, planar point), p.50; 2.2 Exercises, 연습문제 3(a), 4, p.53, 연습문제 14, p.55; Appendix 1, Theorem 1.3 과 그 뒤 문단, p.115"
    checked: original
    note: "출처는 p.47 에서 스펙트럼 정리(부록 Theorem 1.3)에 의해 S_P 가 두 실고윳값 k₁(P), k₂(P) 를 갖는다고 적고, 그 고윳값을 주곡률, 고유벡터를 주방향이라 부르며, 주방향은 서로 수직이어서 주방향으로 된 정규직교 기저를 고를 수 있다고 적는다. 출처는 두 주곡률에 순서를 정의에서 두지 않고, p.49 에서 'Assume k₂ ≤ k₁' 로 두어 k₁cos²θ + k₂sin²θ 가 k₁ 이하이고 k₂ 이상임을 보여 주곡률이 법단면의 곡률의 최댓값과 최솟값이라고 적는다. 이 항목은 Petrunin 처럼 k_{𝐱,1}(p) ≤ k_{𝐱,2}(p) 로 순서를 정하므로 출처의 k₁, k₂ 와 이름이 맞바뀐다. (3)이 이 최댓값·최솟값의 진술을 법단면 없이 ⟨Shape v, v⟩ 로 적은 것이고, 증명의 계산은 Proposition 2.3 의 증명과 같다. p.50 의 Definition 은 k₁ = k₂ 인 점을 umbilic, k₁ = k₂ = 0 인 점을 planar point 라 부른다. 이 항목의 '배꼽점', '평면점'이 그것이고, 출처의 각주 5 는 umbilic 이 라틴어 umbilīcus(배꼽)에서 왔다고 적는다. 부록 Theorem 1.3(p.115)은 대칭인 2 × 2 행렬이 두 실고윳값을 갖고 그 둘이 다르면 고유벡터가 수직이라고 진술하고, 그 뒤 문단은 고윳값을 특성다항식 t² − (a + c)t + (ac − b²) 의 두 근으로 적는다. (1)의 첫 문장과 (2)의 근의 식이 이것과 같은 내용이다. 예시 '원기둥의 주곡률을 행렬에서 읽기'의 원기둥은 연습문제 3(a)(p.53)의 원기둥 x(u, v) = (a cos u, a sin u, v) 와 좌표의 순서만 다른 같은 대상이고, 연습문제 4 가 그 주곡률과 주방향을 구하게 한다. 연습문제 14(p.55)는 모든 점 P 에서 S_P 가 항등사상의 실수배 k(P) 인 곡면을 다룬다. (4)의 (나)가 그 가정을 한 점에서 적은 것이다."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, B Principal curvatures, p.92–93, surfaces-curvature.tex:75–118; D Shape operator, 10.6 Corollary 뒤의 문단, p.95, surfaces-curvature.tex:306"
    checked: original
    note: "출처는 접평면–법선 좌표의 헤세 행렬 M_p 를 스펙트럼 정리로 대각화한 대각성분을 주곡률 k₁, k₂ 라 하고 'We will assume k₁ ≤ k₂ unless indicated otherwise' 로 순서를 둔다. 이 항목의 순서는 이것을 따른다. 출처는 주곡률을 M_p 의 고윳값으로도 정의할 수 있고 M_p 의 고유방향을 주방향이라 하며, k₁(p) ≠ k₂(p) 이면 주방향이 정확히 둘이고 서로 수직이며 k₁(p) = k₂(p) 이면 모든 접방향이 주방향이라고 적는다. (4)가 이 진술이다. 출처는 방향을 뒤집으면 k₁ 이 −k₂ 로, k₂ 가 −k₁ 로 바뀐다고 적는다. 10.6 Corollary 뒤의 문단(:306)은 주곡률이 Shape_p 의 고윳값이고 주방향이 Shape_p 의 고유방향이라고 적는다. 이 항목은 그 문단의 꼴을 정의로 쓴다. 출처는 책 전체에서 umbilic 이라는 낱말과 planar point 라는 이름을 쓰지 않는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 제1 기본 형식의 계수 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 제2 기본 형식 $\mathbf{II}_{\mathbf{x}}(p)$와 그 성분 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$는 [[second-fundamental-form|제2 기본 형식]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]]의 것이다. 자기수반사상은 [[self-adjoint-map|자기수반사상과 대칭행렬]], 정규직교 기저는 [[orthonormal-basis|정규직교 기저]], 고윳값과 고유벡터는 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]], 기저에 관한 행렬 $[T]_{\mathcal{C}}$는 [[matrix-in-bases|기저에 관한 선형사상의 행렬]], $\operatorname{diag}$는 [[diagonalizable|대각화 가능]], 선형사상의 행렬식 $\det T$와 대각합 $\operatorname{tr} T$는 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]], 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이다.

아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이며 $p \in U$이다. [[shape-operator-is-self-adjoint|모양 연산자는 자기수반이다]]에서처럼 $T_p\mathbf{x}$는 $\mathbb{R}^3$의 표준내적을 제한한 내적으로 차원이 $2$인 내적공간이고, 그 항목의 (1)에 의해 $\operatorname{Shape}_{\mathbf{x}}(p)$는 이 내적공간 위의 자기수반사상이다.

**주곡률.** [[symmetric-matrix-has-eigenvalue|대칭행렬의 고윳값의 존재]]의 (5)에 의해 $\operatorname{Shape}_{\mathbf{x}}(p)$는 고윳값을 갖고, 그 고윳값 가운데 다른 모든 고윳값 이하인 것과 다른 모든 고윳값 이상인 것이 있다. 이런 고윳값은 각각 하나뿐이다(다른 모든 고윳값 이하인 고윳값이 둘이면 서로 상대 이하이므로 같다). 다른 모든 고윳값 이하인 고윳값을 $k_{\mathbf{x},1}(p)$, 다른 모든 고윳값 이상인 고윳값을 $k_{\mathbf{x},2}(p)$로 쓰고, 두 수를 $\mathbf{x}$의 $p$에서의 **주곡률**(principal curvatures)이라 한다. $k_{\mathbf{x},1}(p) \le k_{\mathbf{x},2}(p)$이다.

**주방향.** $v \in T_p\mathbf{x}$가 $\lVert v \rVert = 1$이고 $\operatorname{Shape}_{\mathbf{x}}(p)$의 고유벡터일 때 $v$를 $\mathbf{x}$의 $p$에서의 **주방향**(principal direction)이라 하고, $v$가 속하는 고윳값이 $\lambda$이면 $v$를 $\lambda$에 속하는 주방향이라 한다.

**배꼽점과 평면점.** $k_{\mathbf{x},1}(p) = k_{\mathbf{x},2}(p)$일 때 $p$를 $\mathbf{x}$의 **배꼽점**(umbilic point)이라 하고, $k_{\mathbf{x},1}(p) = k_{\mathbf{x},2}(p) = 0$일 때 $p$를 $\mathbf{x}$의 **평면점**(planar point)이라 한다. 배꼽점과 평면점은 상의 점 $\mathbf{x}(p)$가 아니라 매개변수 영역의 점 $p$에 붙인다.

아래 (1)–(5)에서 $k_1 = k_{\mathbf{x},1}(p)$, $k_2 = k_{\mathbf{x},2}(p)$로 줄여 쓴다.

1. (고윳값은 둘뿐이다) 실수 $\lambda$가 $\operatorname{Shape}_{\mathbf{x}}(p)$의 고윳값인 것은 정확히 $\lambda = k_1$이거나 $\lambda = k_2$일 때이다. $T_p\mathbf{x}$의 정규직교 기저 $u_1, u_2$로서 $j = 1, 2$에서 $\operatorname{Shape}_{\mathbf{x}}(p)(u_j) = k_j u_j$인 것이 있다. 곧 $u_1$은 $k_1$에, $u_2$는 $k_2$에 속하는 주방향이다. 이런 기저 $\mathcal{C} = u_1, u_2$에 관하여 $[\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{C}} = \operatorname{diag}(k_1, k_2)$이다. 특히 $\alpha < \beta$인 두 실수가 모두 $\operatorname{Shape}_{\mathbf{x}}(p)$의 고윳값이면 $k_1 = \alpha$, $k_2 = \beta$이다.
2. (대각합과 행렬식)
   $$
   \begin{aligned}
   k_1 + k_2 &= \operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p), \\
   k_1 k_2 &= \det \operatorname{Shape}_{\mathbf{x}}(p)
   \end{aligned}
   $$
   이다. $t = \operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p)$, $d = \det \operatorname{Shape}_{\mathbf{x}}(p)$로 두면 $t^2 - 4d = (k_2 - k_1)^2 \ge 0$이고
   $$
   \begin{aligned}
   k_1 &= \tfrac{1}{2}\bigl(t - \sqrt{t^2 - 4d}\bigr), \\
   k_2 &= \tfrac{1}{2}\bigl(t + \sqrt{t^2 - 4d}\bigr)
   \end{aligned}
   $$
   이다.
3. (이차식의 범위) 모든 $v \in T_p\mathbf{x}$에서
   $$
   \begin{aligned}
   k_1 \langle v, v \rangle &\le \langle \operatorname{Shape}_{\mathbf{x}}(p)(v), v \rangle \\
   &\le k_2 \langle v, v \rangle
   \end{aligned}
   $$
   이다. 곧 $h \in \mathbb{R}^2$이고 $v = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$이며 $E$, $F$, $G$, $L$, $M$, $N$이 $p$에서의 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$, $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$의 값이면
   $$
   \begin{aligned}
   &k_1 (Eh_1^2 + 2Fh_1h_2 + Gh_2^2) \\
   &\le Lh_1^2 + 2Mh_1h_2 + Nh_2^2 \\
   &\le k_2 (Eh_1^2 + 2Fh_1h_2 + Gh_2^2)
   \end{aligned}
   $$
   이다. (1)의 $u_1, u_2$에 대하여 $v = c_1 u_1 + c_2 u_2$이면 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), v \rangle = k_1 c_1^2 + k_2 c_2^2$이고 $\langle v, v \rangle = c_1^2 + c_2^2$이다. 또 $\lVert v \rVert = 1$인 $v \in T_p\mathbf{x}$ 전체에 대한 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), v \rangle$의 값의 집합은 최솟값 $k_1$과 최댓값 $k_2$를 갖고, (1)의 $u_1$에서 $k_1$을, $u_2$에서 $k_2$를 값으로 갖는다.
4. (배꼽점의 판정과 주방향) 다음 넷은 서로 같다.
   - (가) $p$는 $\mathbf{x}$의 배꼽점이다.
   - (나) 모든 $v \in T_p\mathbf{x}$에서 $\operatorname{Shape}_{\mathbf{x}}(p)(v) = k_1 v$이다.
   - (다) $T_p\mathbf{x}$의 $0_{\mathbb{R}^3}$이 아닌 모든 원소가 $\operatorname{Shape}_{\mathbf{x}}(p)$의 고유벡터이다. 곧 $T_p\mathbf{x}$의 길이가 $1$인 모든 원소가 주방향이다.
   - (라) $t^2 = 4d$이다($t$, $d$는 (2)의 것이다).

   $p$가 배꼽점이 아니면, 곧 $k_1 < k_2$이면, (1)의 아무 기저 $u_1, u_2$에 대하여 $k_1$에 속하는 고유벡터는 정확히 $0$이 아닌 실수 $c$에 대한 $cu_1$이고, $k_1$에 속하는 주방향은 정확히 $u_1$과 $-u_1$이며, $k_2$에 대해서도 $u_2$로 같다. 이때 $k_1$에 속하는 주방향과 $k_2$에 속하는 주방향은 서로 수직이다.
5. (평면점의 판정) $p$가 $\mathbf{x}$의 평면점인 것은 정확히 $\operatorname{Shape}_{\mathbf{x}}(p)$가 영사상일 때이고, 정확히 $\mathbf{II}_{\mathbf{x}}(p)$가 영행렬일 때이다. 평면점은 배꼽점이다.
6. (예) [[examples-of-parametrized-surfaces|매개 곡면의 예]]와 [[examples-of-shape-operator|모양 연산자의 예]]의 사상들에 대하여($r$, $b$는 그 항목들의 것이다) 다음이 성립한다.
   - (i) 평면에서는 모든 점이 평면점이다.
   - (ii) $r > 0$이고 모든 $q \in U$에서 $\lVert \mathbf{x}(q) \rVert = r$이면, 모양 연산자의 예의 (1)의 $\sigma$에 대하여 $k_{\mathbf{x},1}(p) = k_{\mathbf{x},2}(p) = -\sigma r^{-1}$이다. 곧 모든 점이 배꼽점이고, 평면점인 점은 없다.
   - (iii) 원기둥에서는 모든 $p$에서 $k_{\mathbf{x},1}(p) = 0$, $k_{\mathbf{x},2}(p) = r^{-1}$이고, $0$에 속하는 주방향은 정확히 $\pm\partial_1 \mathbf{x}(p)$, $r^{-1}$에 속하는 주방향은 정확히 $\pm r^{-1}\partial_2 \mathbf{x}(p)$이다.
   - (iv) 안장 $\mathbf{x}(p) = (p_1,\ p_2,\ p_1 p_2)$의 원점에서 $k_{\mathbf{x},1}(0) = -1$, $k_{\mathbf{x},2}(0) = 1$이고, $-1$에 속하는 주방향은 정확히 $\pm 2^{-1/2}(1, -1, 0)$, $1$에 속하는 주방향은 정확히 $\pm 2^{-1/2}(1, 1, 0)$이다.
   - (v) 나선면에서 $w = \sqrt{b^2 + p_1^2}$로 두면 $k_{\mathbf{x},1}(p) = -|b|/w^2$, $k_{\mathbf{x},2}(p) = |b|/w^2$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open, $\mathbf{x} : U \to \mathbb{R}^3$ a $2$ times continuously differentiable regular parametrized surface and $p \in U$. The shape operator $\operatorname{Shape}_{\mathbf{x}}(p)$ is self-adjoint on the $2$-dimensional inner product space $T_p\mathbf{x}$, so it has a smallest eigenvalue $k_{\mathbf{x},1}(p)$ and a largest eigenvalue $k_{\mathbf{x},2}(p)$, the **principal curvatures**. A unit eigenvector in $T_p\mathbf{x}$ is a **principal direction**. The point $p$ is an **umbilic point** if $k_{\mathbf{x},1}(p) = k_{\mathbf{x},2}(p)$ and a **planar point** if both are $0$.

1. The eigenvalues are exactly $k_1$ and $k_2$, and there is an orthonormal basis $u_1, u_2$ of $T_p\mathbf{x}$ with $\operatorname{Shape}_{\mathbf{x}}(p)u_j = k_j u_j$. If $\alpha < \beta$ are both eigenvalues, then $k_1 = \alpha$ and $k_2 = \beta$.
2. $k_1 + k_2 = \operatorname{tr}$, $k_1 k_2 = \det$, and $k_{1,2} = \tfrac12(t \mp \sqrt{t^2 - 4d})$.
3. $k_1\langle v, v\rangle \le \langle \operatorname{Shape}_{\mathbf{x}}(p)v, v\rangle \le k_2\langle v, v\rangle$, and $\langle \operatorname{Shape}_{\mathbf{x}}(p)v, v\rangle = k_1c_1^2 + k_2c_2^2$ for $v = c_1u_1 + c_2u_2$; on unit vectors the minimum is $k_1$ and the maximum is $k_2$.
4. $p$ is umbilic iff the shape operator is $k_1$ times the identity iff every nonzero tangent vector is an eigenvector iff $t^2 = 4d$. Otherwise the principal directions are exactly $\pm u_1$ and $\pm u_2$, and they are perpendicular.
5. $p$ is planar iff the shape operator is zero iff $\mathbf{II}_{\mathbf{x}}(p) = 0$.
6. Examples: plane (all points planar), sphere of radius $r$ ($k_1 = k_2 = -\sigma/r$), cylinder ($0$ and $1/r$), the saddle $(p_1, p_2, p_1p_2)$ at the origin ($-1$ and $1$), the helicoid ($\mp |b|/w^2$).
:::

## 직관

모양 연산자는 접평면 위에서 곡면이 방향마다 얼마나 휘는지를 모은 선형사상입니다. 단위 접벡터 $v$에 대한 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), v \rangle$는 $v$ 방향으로 지나갈 때 곡면이 바늘 쪽으로 휘는 정도이고, 그 값은 방향에 따라 달라집니다. 모양 연산자가 자기수반이므로 서로 수직인 두 방향을 골라 접평면을 돌려 보면 모양 연산자가 두 축을 각각 늘이거나 줄이기만 하는 대각 꼴이 됩니다. 그 두 방향이 주방향이고 두 늘임 비율이 주곡률입니다. (3)은 휨의 정도가 이 두 값 사이에서 움직인다는 것입니다. 한 주곡률이 $0$인 원기둥에서는 곧은 선 방향으로는 휘지 않고 둘레 방향으로만 휘며, 그 두 방향이 주방향입니다.

두 주곡률이 같으면 모양 연산자는 항등사상의 상수배여서 모든 방향으로 똑같이 휩니다. 구면의 모든 점이 그런 배꼽점입니다. 배꼽점에서는 모든 단위 접벡터가 주방향이므로 "주방향이 정확히 둘"이라는 말은 배꼽점이 아닌 점에서만 맞습니다((4)).

주곡률의 부호는 단위 법벡터 $\nu_{\mathbf{x}}$의 방향에 따릅니다. 같은 구면이라도 바늘이 바깥을 가리키는 매개화에서는 두 주곡률이 $-r^{-1}$이고, 안쪽을 가리키는 매개화에서는 $r^{-1}$입니다((6)의 (ii)).

## 증명

:::idea
스펙트럼 정리로 고유벡터로 된 정규직교 기저 $b_1, b_2$를 잡으면, 모든 접벡터를 이 기저로 펼친 계수로 계산할 수 있다. 고유벡터의 계수를 비교하면 고윳값이 $b_1$, $b_2$의 고윳값뿐이라는 것이 나오고, 나머지는 대각행렬로 하는 계산이다.
:::

:::proof
$S = \operatorname{Shape}_{\mathbf{x}}(p)$로 줄여 쓴다. $T_p\mathbf{x}$의 차원이 $2$이므로 [[orthonormal-basis|정규직교 기저]]의 (1)에 의해 그 정규직교 기저는 길이가 $2$이고, 길이가 $2$인 정규직교 열은 정규직교 기저이다.

**(1)** $S$가 자기수반이므로 [[spectral-theorem|실스펙트럼 정리]]의 (1)에 의해 $T_p\mathbf{x}$의 정규직교 기저 $b_1, b_2$로서 각 $b_j$가 $S$의 고유벡터인 것이 있다. $b_j$가 속하는 고윳값을 $\lambda_j$라 하자. 고유벡터는 $0_{\mathbb{R}^3}$이 아니므로 $\lambda_1$, $\lambda_2$는 $S$의 고윳값이다. 거꾸로 $\mu$가 $S$의 고윳값이고 $v$가 $\mu$에 속하는 고유벡터라 하자. [[basis|기저]]의 정의에 의해 $v = c_1 b_1 + c_2 b_2$인 실수 $c_1$, $c_2$가 하나씩 있고, $S$가 선형이므로
$$
\begin{aligned}
S(v) &= c_1\lambda_1 b_1 + c_2\lambda_2 b_2, \\
\mu v &= c_1\mu\, b_1 + c_2\mu\, b_2
\end{aligned}
$$
이다. 두 값이 같고 좌표는 하나로 정해지므로 $j = 1, 2$에서 $c_j\lambda_j = c_j\mu$, 곧 $c_j(\lambda_j - \mu) = 0$이다. $v \ne 0_{\mathbb{R}^3}$이므로 $c_1 \ne 0$이거나 $c_2 \ne 0$이고, 그 $j$에서 $\mu = \lambda_j$이다. 따라서 $S$의 고윳값은 정확히 $\lambda_1$과 $\lambda_2$이다.

$\lambda_1 \le \lambda_2$이면 $\lambda_1$은 다른 모든 고윳값 이하이고 $\lambda_2$는 이상이므로, 정의의 유일성에 의해 $\lambda_1 = k_1$, $\lambda_2 = k_2$이다. 이때 $u_1 = b_1$, $u_2 = b_2$로 둔다. $\lambda_2 < \lambda_1$이면 같은 까닭으로 $\lambda_2 = k_1$, $\lambda_1 = k_2$이고, $u_1 = b_2$, $u_2 = b_1$로 둔다. 어느 경우에나 $S$의 고윳값은 정확히 $k_1$과 $k_2$이고, $u_1, u_2$는 정규직교 기저이며 $S(u_j) = k_j u_j$이다. 이런 기저 $\mathcal{C}$에 관한 행렬이 $\operatorname{diag}(k_1, k_2)$라는 것은 실스펙트럼 정리의 (1)의 마지막 문장이다. 마지막으로 $\alpha < \beta$인 두 실수가 모두 $S$의 고윳값이면, 앞에서 보인 것에 의해 $\alpha$와 $\beta$는 각각 $k_1$이나 $k_2$이고 $\alpha \ne \beta$이므로 $k_1 \ne k_2$이다. $\beta = k_1$이면 $\alpha$는 $k_2$이어야 하고 $k_2 = \alpha < \beta = k_1 \le k_2$가 되어 어긋나므로 $\beta = k_2$이고, 따라서 $\alpha = k_1$이다.

**(2)** [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 정의에 의해 $\operatorname{tr} S$와 $\det S$는 (1)의 $\mathcal{C}$에 관한 행렬 $\operatorname{diag}(k_1, k_2)$의 대각합과 행렬식이다. [[trace|대각합]]의 정의에 의해 그 대각합은 $k_1 + k_2$이고, [[determinant|행렬식]]의 (4)에 의해 그 행렬식은 $k_1 k_2 - 0 \cdot 0 = k_1 k_2$이다. 따라서
$$
\begin{aligned}
t^2 - 4d &= (k_1 + k_2)^2 - 4k_1 k_2 \\
&= (k_2 - k_1)^2
\end{aligned}
$$
이다. $0 \le k_2 - k_1$이므로 [[square-root-exists|제곱근의 존재]]의 (2)의 $\sqrt{aa} = a$에 의해 $\sqrt{t^2 - 4d} = k_2 - k_1$이고, $t \mp (k_2 - k_1)$이 $2k_1$과 $2k_2$이므로 두 식이 나온다.

**(3)** $v \in T_p\mathbf{x}$의 (1)의 정규직교 기저 $u_1, u_2$에 관한 좌표를 $c_1$, $c_2$라 하자. $S(v) = c_1 k_1 u_1 + c_2 k_2 u_2$이므로 정규직교 기저의 (3)에 의해 $\langle S(v), v \rangle = k_1 c_1^2 + k_2 c_2^2$이고 $\langle v, v \rangle = c_1^2 + c_2^2$이다. 따라서
$$
\begin{aligned}
&\langle S(v), v \rangle - k_1\langle v, v \rangle \\
&\quad = (k_2 - k_1)c_2^2, \\
&k_2\langle v, v \rangle - \langle S(v), v \rangle \\
&\quad = (k_2 - k_1)c_1^2
\end{aligned}
$$
이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii)과 (4)의 (iv)에 의해 두 값은 $0$ 이상이다. 둘째 부등식은 첫째 부등식에 [[shape-operator|모양 연산자]]의 (3)의 $\langle S(v), v \rangle = Lh_1^2 + 2Mh_1h_2 + Nh_2^2$와 [[first-fundamental-form|제1 기본 형식]]의 (2)의 $\langle v, v \rangle = \lVert v \rVert^2 = Eh_1^2 + 2Fh_1h_2 + Gh_2^2$를 넣은 것이다. $\lVert v \rVert = 1$이면 $\langle v, v \rangle = 1$이므로 값이 $k_1$ 이상 $k_2$ 이하이고, $\langle S(u_1), u_1 \rangle = k_1\langle u_1, u_1 \rangle = k_1$, $\langle S(u_2), u_2 \rangle = k_2$이므로 최솟값과 최댓값이 $k_1$, $k_2$이다.

**(4)** (가)이면 $k_2 = k_1$이므로 모든 $v = c_1 u_1 + c_2 u_2$에서 $S(v) = c_1 k_1 u_1 + c_2 k_1 u_2 = k_1 v$이고, (나)이다. (나)이면 $0_{\mathbb{R}^3}$이 아닌 모든 $v$가 $S(v) = k_1 v$를 만족해 고유벡터이므로 (다)이다. (다)이면 $v = u_1 + u_2$는 기저의 정의에 의해 $0_{\mathbb{R}^3}$이 아니므로 어떤 $\mu$에 속하는 고유벡터이고, $S(v) = k_1 u_1 + k_2 u_2$와 $\mu v = \mu u_1 + \mu u_2$의 좌표를 비교하면 $k_1 = \mu = k_2$이므로 (가)이다. (2)에 의해 $t^2 - 4d = (k_2 - k_1)^2$이고, 실수의 순서의 성질의 (5)의 (i)에 의해 $(k_2 - k_1)^2 = 0$인 것은 정확히 $k_2 - k_1 = 0$일 때이므로 (가)와 (라)는 같다.

$k_1 < k_2$라 하자. $v = c_1 u_1 + c_2 u_2$가 $k_1$에 속하는 고유벡터이면 $S(v) = c_1 k_1 u_1 + c_2 k_2 u_2$와 $k_1 v = c_1 k_1 u_1 + c_2 k_1 u_2$의 둘째 좌표를 비교해 $c_2(k_2 - k_1) = 0$이므로 $c_2 = 0$이고, $v \ne 0_{\mathbb{R}^3}$이므로 $c_1 \ne 0$이다. 거꾸로 $c \ne 0$이면 $S(cu_1) = k_1(cu_1)$이고 $cu_1 \ne 0_{\mathbb{R}^3}$이다. $\lVert cu_1 \rVert = |c|$이므로 그 가운데 길이가 $1$인 것은 $c = 1$과 $c = -1$일 때이다. $k_2$에 대해서도 첫째 좌표를 비교해 같다. $\langle \pm u_1, \pm u_2 \rangle = \pm\langle u_1, u_2 \rangle = 0$이므로 두 주방향은 수직이다.

**(5)** $p$가 평면점이면 $k_1 = k_2 = 0$이므로 (4)의 (나)에 의해 모든 $v$에서 $S(v) = 0_{\mathbb{R}^3}$이다. 거꾸로 $S$가 영사상이면 $j = 1, 2$에서 $k_j u_j = S(u_j) = 0_{\mathbb{R}^3}$이고 $u_j \ne 0_{\mathbb{R}^3}$이므로 $k_j = 0$이다. $S$가 영사상인 것과 $\mathbf{II}_{\mathbf{x}}(p)$가 영행렬인 것이 같다는 것은 모양 연산자의 (3)의 마지막 문장이다. 평면점에서는 $k_1 = k_2$이므로 배꼽점이다.

**(6)** (i) 모양 연산자의 (5)의 (i)에 의해 평면에서 $S$는 영사상이므로 (5)에 의해 $p$는 평면점이다.

(ii) [[examples-of-shape-operator|모양 연산자의 예]]의 (1)의 (ii)에 의해 모든 $v \in T_p\mathbf{x}$에서 $S(v) = -\sigma r^{-1}v$이다. 따라서 $0_{\mathbb{R}^3}$이 아닌 모든 접벡터가 고유벡터이므로 (4)에 의해 $p$는 배꼽점이고, $k_1 u_1 = S(u_1) = -\sigma r^{-1}u_1$에서 $k_1 = k_2 = -\sigma r^{-1}$이다. $\sigma \in \{1, -1\}$이고 $r > 0$이므로 이 값은 $0$이 아니고, $p$는 평면점이 아니다.

(iii) 모양 연산자의 예의 (2)에 의해 $\partial_1 \mathbf{x}(p)$는 $0$에, $\partial_2 \mathbf{x}(p)$는 $r^{-1}$에 속하는 고유벡터이고, $0 < r^{-1}$이므로 (1)의 마지막 문장에 의해 $k_1 = 0$, $k_2 = r^{-1}$이다. 제1 기본 형식의 정의(성분이 $\partial_i \mathbf{x}(p)$끼리의 내적)와 모양 연산자의 예의 (2)의 $E = 1$, $F = 0$, $G = r^2$에 의해 $\lVert \partial_1 \mathbf{x}(p) \rVert^2 = 1$, $\langle \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle = 0$, $\lVert \partial_2 \mathbf{x}(p) \rVert^2 = r^2$이므로 $u_1 = \partial_1 \mathbf{x}(p)$, $u_2 = r^{-1}\partial_2 \mathbf{x}(p)$는 길이 $2$인 정규직교 열, 곧 정규직교 기저이고 $S(u_j) = k_j u_j$이다. $k_1 < k_2$이므로 (4)에 의해 주방향은 $\pm u_1$과 $\pm u_2$이다.

(iv) 모양 연산자의 예의 (3)에 의해 $(1, -1, 0)$은 $-1$에, $(1, 1, 0)$은 $1$에 속하는 고유벡터이므로 (1)의 마지막 문장에 의해 $k_1 = -1$, $k_2 = 1$이다. $u_1 = 2^{-1/2}(1, -1, 0)$, $u_2 = 2^{-1/2}(1, 1, 0)$은 고유벡터의 실수배로서 같은 고윳값에 속하는 고유벡터이고, 길이가 $1$이며 내적이 $\tfrac12(1 - 1 + 0) = 0$이다. (4)에 의해 주방향은 $\pm u_1$과 $\pm u_2$이다.

(v) 모양 연산자의 예의 (4)에 의해 $b/w^2$와 $-b/w^2$가 고윳값이다. $b \ne 0$이므로 $|b| > 0$이고 두 수는 $-|b|/w^2 < |b|/w^2$이다. (1)의 마지막 문장에 의해 $k_1 = -|b|/w^2$, $k_2 = |b|/w^2$이다.
:::

## 예시와 반례

:::example[원기둥의 주곡률을 행렬에서 읽기]
원기둥 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$에서 [[examples-of-shape-operator|모양 연산자의 예]]의 (2)에 의해 $\partial_1 \mathbf{x}(p)$는 $0$에, $\partial_2 \mathbf{x}(p)$는 $r^{-1}$에 속하는 고유벡터입니다. 그 항목의 $E = 1$, $F = 0$, $G = r^2$에서 $\lVert \partial_1 \mathbf{x}(p) \rVert = 1$, $\lVert \partial_2 \mathbf{x}(p) \rVert = r$이고 두 벡터는 수직이므로, $u_1 = \partial_1 \mathbf{x}(p)$, $u_2 = r^{-1}\partial_2 \mathbf{x}(p)$가 (1)의 정규직교 기저입니다. 곧 $k_{\mathbf{x},1}(p) = 0$이고 $k_{\mathbf{x},2}(p) = r^{-1}$입니다. (2)로 확인하면 $t = r^{-1}$, $d = 0$이고 $\tfrac12(r^{-1} \mp \sqrt{r^{-2}}) = 0,\ r^{-1}$입니다. $r = 2$이면 주곡률은 $0$과 $1/2$입니다.
:::

:::example[안장의 원점에서 이차식의 범위]
안장 $\mathbf{x}(p) = (p_1,\ p_2,\ p_1 p_2)$의 원점에서는 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (1)에 의해 $\partial_1 \mathbf{x}(0) = (1, 0, 0)$, $\partial_2 \mathbf{x}(0) = (0, 1, 0)$이므로 $E = G = 1$, $F = 0$입니다. 단위 법벡터는 $(0, 0, 1)$이고, 성분마다 편미분하면 $\partial_1 \partial_1 \mathbf{x} = \partial_2 \partial_2 \mathbf{x} = 0_{\mathbb{R}^3}$, $\partial_2 \partial_1 \mathbf{x} = (0, 0, 1)$이므로 $L = N = 0$, $M = 1$입니다. $v = h_1 \partial_1 \mathbf{x}(0) + h_2 \partial_2 \mathbf{x}(0)$이면 $\langle \operatorname{Shape}_{\mathbf{x}}(0)(v), v \rangle = 2h_1 h_2$이고 $\langle v, v \rangle = h_1^2 + h_2^2$입니다. (3)의 부등식은
$$
\begin{aligned}
&-(h_1^2 + h_2^2) \le 2h_1h_2 \\
&\quad \le h_1^2 + h_2^2
\end{aligned}
$$
이고, 이것은 $(h_1 + h_2)^2 \ge 0$과 $(h_1 - h_2)^2 \ge 0$을 펼친 것입니다. 단위벡터 $h = 2^{-1/2}(1, 1)$에서 $2h_1h_2 = 1$, $h = 2^{-1/2}(1, -1)$에서 $-1$로 두 끝값을 갖고, $h = (1, 0)$에서는 $0$으로 그 사이입니다.
:::

:::counterexample[원점에서의 안장 행렬의 대각성분은 0 이지만 주곡률은 ±1]
안장의 원점에서 기저 $\partial_1 \mathbf{x}(0), \partial_2 \mathbf{x}(0)$에 관한 모양 연산자의 행렬은 [[examples-of-shape-operator|모양 연산자의 예]]의 (3)에 의해 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이어서 대각성분이 모두 $0$입니다. 그러나 주곡률은 $-1$과 $1$입니다((6)의 (iv)). 행렬의 대각성분이 주곡률인 것은 그 기저가 주방향으로 되어 있을 때이고, 여기서 $\partial_1 \mathbf{x}(0) = (1, 0, 0)$은 고유벡터가 아닙니다($\operatorname{Shape}_{\mathbf{x}}(0)(1, 0, 0) = (0, 1, 0)$).
:::

## 확인 질문

:::check[배꼽점이 아닌 점에서 주방향은 모두 몇 개인가?]
네 개입니다. (4)에 의해 $k_1$에 속하는 주방향은 $u_1$과 $-u_1$, $k_2$에 속하는 주방향은 $u_2$와 $-u_2$뿐이고, 이 넷은 서로 다릅니다($u_1$과 $u_2$는 수직인 단위벡터이므로 $u_1 \ne \pm u_2$). 원기둥에서는 $\pm\partial_1 \mathbf{x}(p)$와 $\pm r^{-1}\partial_2 \mathbf{x}(p)$입니다. 배꼽점에서는 단위원 위의 모든 접벡터가 주방향이어서 무한히 많습니다.
:::

:::check[(2)의 근의 공식에서 두 근이 같아지는 것은 언제인가?]
$t^2 - 4d = (k_2 - k_1)^2$이므로 두 근이 같은 것은 정확히 $k_1 = k_2$, 곧 $p$가 배꼽점일 때입니다((4)의 (라)). 구면에서는 $t = -2\sigma r^{-1}$, $d = r^{-2}$이므로 $t^2 - 4d = 4r^{-2} - 4r^{-2} = 0$입니다.
:::
