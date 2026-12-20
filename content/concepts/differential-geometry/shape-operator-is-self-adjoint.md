---
title: 모양 연산자는 자기수반이다
title_en: The Shape Operator Is Self-Adjoint
aliases: [모양 연산자의 대칭성, 모양 연산자의 자기수반성, shape operator is self-adjoint, shape operator is symmetric]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 𝐱 의 점 p 에서, 접평면에 ℝ³ 의 표준내적을 제한한 내적공간 위의 모양 연산자는 자기수반사상이다. 따라서 접평면의 정규직교 기저에 관한 모양 연산자의 행렬은 대칭행렬이고, 모양 연산자는 접벡터 v 에서의 값 ⟨Shape v, v⟩ 로 하나로 정해진다. 혼합 편도함수의 대칭이 쓰인다."
requires: [real-function-space, cosine-and-sine, derivatives-of-cosine-and-sine, square-root-exists, norm-in-inner-product-space, standard-inner-product, euclidean-metric-on-rn, open-set-in-metric-space, inner-product-space, subspace, dimension, linear-map, self-adjoint-map, orthonormal-basis, orthonormal-basis-exists, matrix-in-bases, matrix, partial-derivative, symmetry-of-mixed-partial-derivatives, mixed-partials-not-symmetric-example, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, second-fundamental-form, derivatives-of-unit-normal, shape-operator]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Proposition 2.1 과 그 증명, p.45–46; Remark, p.47; Example 6, p.49; 2.2 Exercises, 연습문제 2, p.53"
    checked: original
    note: "출처는 Proposition 2.1(p.45)에서 모양 연산자 S_P 가 접평면 위의 대칭인 선형사상, 곧 모든 U, V ∈ T_P M 에서 S_P(U)·V = U·S_P(V) 라고 진술한다. 증명(p.45–46)은 n·x_u = 0 과 n·x_v = 0 을 미분해 S_P(x_u)·x_v = −n_u·x_v = n·x_vu = n·x_uv = −n_v·x_u = S_P(x_v)·x_u 를 얻고 'Symmetry is our first important application of the equality of mixed partial derivatives' 라고 적은 뒤, 일반의 U, V 는 쌍선형성으로 얻는다. (1)의 증명은 같은 길을 제2 기본 형식의 (5)를 거쳐 간다. 출처의 p.47 Remark 는 대칭인 선형사상의 정규직교 기저(더 일반적으로 길이가 같은 벡터로 된 직교 기저)에 관한 행렬이 대칭행렬이라고 적는다. (2)가 그 정규직교 기저의 경우이다. 같은 쪽은 기저 x_u, x_v 에 관한 S_P 의 행렬이 I_P⁻¹II_P 라고 적고(연습문제 2.2.2), Remark 는 직교이고 길이가 같은 기저에서 I_P 가 단위행렬의 스칼라배라 곱이 대칭으로 남는다고 설명한다. 확인 질문 '기저 ∂₁𝐱(p), ∂₂𝐱(p) 에 관한 모양 연산자의 행렬도 언제나 대칭행렬인가?'가 같은 발상이다. 그 답의 나선면에서 두 기저 벡터는 수직이고, 길이가 같은 것(w = 1)과 행렬이 대칭인 것이 같다. Example 6(p.49)은 안장 x(u, v) = (u, v, uv) 의 기저 x_u, x_v 에 관한 S_P 의 행렬을 구하고 '(Note that this matrix is, in general, not symmetric.)' 라고 적는다. 그 확인 질문의 답과 같은 결론이다. 출처는 매개화를 C³ 이고 단사로 가정한다(2.1 Definition, p.35)."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, D Shape operator, 10.5 Exercise, p.95, surfaces-curvature.tex:282–286; 10.6 Corollary 와 그 뒤의 문단, p.95–96, surfaces-curvature.tex:290–309; Semisolutions 10.5, p.195, sol-new.tex:1340–1341"
    checked: original
    note: "출처는 모양 연산자가 자기수반이라는 것, 곧 ⟨Shape v, w⟩ = ⟨v, Shape w⟩ 를 10.5 Exercise 로 두고, 10.6 Corollary 뒤에서 'Since the Hessian matrix is symmetric, the corollary also implies that Shape is self-adjoint which gives a way to solve 10.5' 라고 적는다. 이 항목은 접평면과 법선 좌표를 쓰지 않고 10.4 Theorem 과 같은 계산(제2 기본 형식의 (3))으로 증명한다. 10.5 의 풀이(p.195, sol-new.tex:1340–1341)는 주어진 두 접벡터 u⃗, v⃗ 에 대하여 s_u(0, 0) = u⃗, s_v(0, 0) = v⃗ 인 사상 s 에 10.4 Theorem 을 쓰라고 한다. 이 항목의 증명과 같은 길이다. 출처는 매끄러운 곡면을 다룬다."
  - ref: teo-brioschi-formula
    loc: "2 Classical Theory of Surfaces, 바인가르텐 사상, p.3, Brioschi_Formula_for_Gaussian_Curvature.tex:120–124"
    checked: original
    note: "출처는 ⟨𝒲(w), w⟩ 가 둘째 기본 형식의 이차형식이라는 계산 뒤에 'Since the matrix F_II is symmetric, the Weingarten map is self-adjoint' 라고 적는다. (1)의 증명이 이 길이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 제2 기본 형식 $\mathbf{II}_{\mathbf{x}}(p)$와 그 성분 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$는 [[second-fundamental-form|제2 기본 형식]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]]의 것이다. 자기수반사상과 대칭행렬은 [[self-adjoint-map|자기수반사상과 대칭행렬]], 정규직교 기저는 [[orthonormal-basis|정규직교 기저]], 기저에 관한 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 것이다. $U$는 $\mathbb{R}^2$의 열린집합이고, $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면, $p \in U$이다. 접평면 $T_p\mathbf{x}$는 [[inner-product-space|내적공간]]의 (4)에 의해 $\mathbb{R}^3$의 표준내적을 제한한 내적으로 내적공간이고, 접평면의 (1)에 의해 차원이 $2$이다. 아래에서 $T_p\mathbf{x}$는 언제나 이 내적공간이다.

1. (자기수반) $\operatorname{Shape}_{\mathbf{x}}(p)$는 내적공간 $T_p\mathbf{x}$ 위의 자기수반사상이다. 곧 모든 $v, w \in T_p\mathbf{x}$에서
   $$
   \begin{aligned}
   &\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), w \rangle \\
   &\quad = \langle v, \operatorname{Shape}_{\mathbf{x}}(p)(w) \rangle
   \end{aligned}
   $$
   이다.
2. (정규직교 기저에 관한 행렬) $T_p\mathbf{x}$에는 길이 $2$인 정규직교 기저가 있다. $\mathcal{B} = u_1, u_2$가 $T_p\mathbf{x}$의 정규직교 기저이면 $2 \times 2$ 행렬 $[\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{B}}$는 대칭행렬이고, 그 $(i, j)$ 성분은 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(u_j), u_i \rangle$이다.
3. (이차형식으로 정해진다) $S : T_p\mathbf{x} \to T_p\mathbf{x}$가 자기수반사상이고, 모든 $h \in \mathbb{R}^2$에서 $v = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$로 둘 때
   $$
   \begin{aligned}
   &\langle S(v), v \rangle \\
   &= L_{\mathbf{x}}(p) h_1^2 + 2M_{\mathbf{x}}(p) h_1 h_2 \\
   &\quad + N_{\mathbf{x}}(p) h_2^2
   \end{aligned}
   $$
   이면 $S = \operatorname{Shape}_{\mathbf{x}}(p)$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open, $\mathbf{x} : U \to \mathbb{R}^3$ a $2$ times continuously differentiable regular parametrized surface and $p \in U$. Equip $T_p\mathbf{x}$ with the restriction of the standard inner product of $\mathbb{R}^3$; it is a $2$-dimensional inner product space.

1. (Self-adjoint) $\operatorname{Shape}_{\mathbf{x}}(p)$ is a self-adjoint map on $T_p\mathbf{x}$: $\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), w \rangle = \langle v, \operatorname{Shape}_{\mathbf{x}}(p)(w) \rangle$ for all $v, w \in T_p\mathbf{x}$.
2. (Matrix in an orthonormal basis) $T_p\mathbf{x}$ has an orthonormal basis of length $2$, and for every orthonormal basis $\mathcal{B} = u_1, u_2$ the matrix $[\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{B}}$ is symmetric with $(i, j)$ entry $\langle \operatorname{Shape}_{\mathbf{x}}(p)(u_j), u_i \rangle$.
3. (Determined by the quadratic form) If $S : T_p\mathbf{x} \to T_p\mathbf{x}$ is self-adjoint and $\langle S(v), v \rangle = L_{\mathbf{x}}(p) h_1^2 + 2M_{\mathbf{x}}(p) h_1 h_2 + N_{\mathbf{x}}(p) h_2^2$ for $v = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$ and all $h \in \mathbb{R}^2$, then $S = \operatorname{Shape}_{\mathbf{x}}(p)$.
:::

## 직관

$\langle \operatorname{Shape}_{\mathbf{x}}(p)(\partial_1 \mathbf{x}(p)), \partial_2 \mathbf{x}(p) \rangle$는 첫째 매개변수를 움직일 때 바늘이 $\partial_2 \mathbf{x}(p)$ 쪽으로 기우는 정도에 $-1$을 곱한 것이고, $\langle \partial_1 \mathbf{x}(p), \operatorname{Shape}_{\mathbf{x}}(p)(\partial_2 \mathbf{x}(p)) \rangle$는 둘째 매개변수를 움직일 때 바늘이 $\partial_1 \mathbf{x}(p)$ 쪽으로 기우는 정도에 $-1$을 곱한 것입니다. 두 수가 같다는 것이 자기수반의 핵심이고, [[second-fundamental-form|제2 기본 형식]]의 (3)에 의해 두 수는 각각 $\langle \partial_1 \partial_2 \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle$와 $\langle \partial_2 \partial_1 \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle$입니다. 곧 미분하는 순서를 바꿔도 된다는 것, 혼합 편도함수의 대칭이 이 정리의 내용입니다. 그래서 두 번 연속미분가능을 가정하고, 이 가정이 없으면 깨질 수 있습니다(아래 반례).

자기수반이라는 것은 뒤의 단원에서 쓰입니다. 자기수반사상에는 정규직교 고유벡터의 기저가 있으므로, 모양 연산자의 고윳값과 고유벡터로 곡면이 가장 많이, 가장 적게 휘는 방향을 말할 수 있게 됩니다.

## 증명

:::idea
모양 연산자의 (3)에 의해 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(v), w \rangle$는 $\langle \mathbf{II}_{\mathbf{x}}(p)h, k \rangle$이고, 제2 기본 형식의 (5)에 의해 이것은 $h$와 $k$를 바꿔도 같다. 제2 기본 형식의 대칭은 혼합 편도함수의 대칭((1)의 (ii))에서 온다. (2)와 (3)은 자기수반사상의 일반적인 성질이다.
:::

:::proof
$S_0 = \operatorname{Shape}_{\mathbf{x}}(p)$로 쓴다. 내적공간 $T_p\mathbf{x}$는 차원이 $2$이므로 유한차원이고, $S_0$은 [[shape-operator|모양 연산자]]의 정의에 의해 $T_p\mathbf{x}$에서 $T_p\mathbf{x}$로의 선형사상이다. $T_p\mathbf{x}$의 두 원소의 내적은 $\mathbb{R}^3$에서 계산한 것과 같다(내적공간의 (4)).

**(1)** $v, w \in T_p\mathbf{x}$라 하자. 접평면의 (1)에 의해 $v = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$, $w = k_1 \partial_1 \mathbf{x}(p) + k_2 \partial_2 \mathbf{x}(p)$인 $h, k \in \mathbb{R}^2$가 있다. 모양 연산자의 (3)과 제2 기본 형식의 (5)에 의해
$$
\begin{aligned}
&\langle S_0(v), w \rangle = \langle \mathbf{II}_{\mathbf{x}}(p)h, k \rangle \\
&= \langle \mathbf{II}_{\mathbf{x}}(p)k, h \rangle \\
&= \langle S_0(w), v \rangle
\end{aligned}
$$
이다. 마지막 등식은 모양 연산자의 (3)에서 $v$와 $w$, $h$와 $k$의 역할을 바꿔 쓴 것이다. 표준내적의 대칭성에 의해 $\langle S_0(w), v \rangle = \langle v, S_0(w) \rangle$이므로, [[self-adjoint-map|자기수반사상]]의 (1)에 의해 $S_0$은 자기수반이다.

**(2)** [[orthonormal-basis-exists|정규직교 기저의 존재]]의 (1)을 차원이 $2$인 내적공간 $T_p\mathbf{x}$에 쓰면 길이 $2$인 정규직교 기저가 있다. $\mathcal{B} = u_1, u_2$가 정규직교 기저이면, (1)과 자기수반사상의 (3)에 의해 $[S_0]_{\mathcal{B}}$는 대칭행렬이고, [[orthonormal-basis|정규직교 기저]]의 (4)에서 $W = V = T_p\mathbf{x}$, $\mathcal{C} = \mathcal{B}$로 두면 그 $(i, j)$ 성분은 $\langle S_0(u_j), u_i \rangle$이다.

**(3)** 모양 연산자의 (3)에 의해 모든 $v \in T_p\mathbf{x}$에서 $\langle S_0(v), v \rangle$는 가정의 식의 오른쪽과 같고(접평면의 (1)에 의해 모든 $v$가 그 꼴이다), 따라서 $\langle S(v), v \rangle = \langle S_0(v), v \rangle$이다. $S$와 $S_0$이 모두 자기수반이므로 자기수반사상의 (8)에 의해 $S = S_0$이다.
:::

## 예시와 반례

:::example[나선면의 정규직교 기저에서의 행렬]
$b \ne 0$인 나선면 $\mathbf{x}(p) = (p_1 \cos p_2,\ p_1 \sin p_2,\ b p_2)$을 보자. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)로 성분마다 편미분하면 $\partial_1 \mathbf{x}(p) = (\cos p_2,\ \sin p_2,\ 0)$, $\partial_2 \mathbf{x}(p) = (-p_1 \sin p_2,\ p_1 \cos p_2,\ b)$이므로 $\lVert \partial_1 \mathbf{x}(p) \rVert = 1$, $\lVert \partial_2 \mathbf{x}(p) \rVert = w = \sqrt{b^2 + p_1^2}$이고 두 벡터는 수직이다. 따라서 $u_1 = \partial_1 \mathbf{x}(p)$, $u_2 = w^{-1}\partial_2 \mathbf{x}(p)$는 $T_p\mathbf{x}$의 정규직교 기저이다. 모양 연산자의 (3)에 의해 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(u_j), u_i \rangle$는 $\mathbf{II}_{\mathbf{x}}(p)$의 성분에 $1$, $w^{-1}$, $w^{-2}$ 가운데 맞는 것을 곱한 것이고, [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (7)에서 $\nu_{\mathbf{x}}(p) = w^{-1}(b \sin p_2,\ -b \cos p_2,\ p_1)$이고 $\partial_1 \partial_1 \mathbf{x}(p) = 0_{\mathbb{R}^3}$, $\partial_2 \partial_1 \mathbf{x}(p) = (-\sin p_2,\ \cos p_2,\ 0)$, $\partial_2 \partial_2 \mathbf{x}(p) = (-p_1 \cos p_2,\ -p_1 \sin p_2,\ 0)$이므로 $L_{\mathbf{x}}(p) = N_{\mathbf{x}}(p) = 0$, $M_{\mathbf{x}}(p) = -b/w$이다([[second-fundamental-form|제2 기본 형식]]의 예시 '나선면의 제2 기본 형식'과 같은 계산이다). 따라서
$$
[\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{B}} = \begin{pmatrix} 0 & -b/w^2 \\ -b/w^2 & 0 \end{pmatrix}
$$
이다. (2)대로 대칭행렬이다.
:::

:::counterexample[두 번 연속미분가능하지 않으면 같은 식으로 만든 사상이 자기수반이 아닐 수 있다]
[[mixed-partials-not-symmetric-example|혼합 편도함수가 다른 예]]의 함수 $g$를 쓰자. $x \ne 0$에서 그 (1)의 식으로 $|\partial_1 g(x)| \le 2|x_2|$, $|\partial_2 g(x)| \le |x_1|$이고 원점이 아닌 점에서는 유리식이므로, $\partial_1 g$, $\partial_2 g$는 연속이고 $g$는 연속미분가능하다. 그 그래프 매개화 $\mathbf{x}$는 $1$번 연속미분가능한 정칙 매개 곡면이고, 단위 법벡터는 $\nu_{\mathbf{x}}(x) = m(x)^{-1}(-\partial_1 g(x),\ -\partial_2 g(x),\ 1)$, $m(x) = \sqrt{1 + \partial_1 g(x)^2 + \partial_2 g(x)^2}$이다. 그 (1)의 식에서 실수 $s$마다 $\partial_1 g(se_1) = 0$, $\partial_2 g(se_1) = s$, $\partial_1 g(se_2) = \partial_2 g(se_2) = 0$이므로
$$
\begin{aligned}
\nu_{\mathbf{x}}(se_1) &= (1 + s^2)^{-1/2}(0,\ -s,\ 1), \\
\nu_{\mathbf{x}}(se_2) &= (0,\ 0,\ 1)
\end{aligned}
$$
이고, $s = 0$에서 미분하면 $\partial_1 \nu_{\mathbf{x}}(0) = (0, -1, 0)$, $\partial_2 \nu_{\mathbf{x}}(0) = (0, 0, 0)$이다. 원점에서 $\partial_1 \mathbf{x}(0) = (1, 0, 0)$, $\partial_2 \mathbf{x}(0) = (0, 1, 0)$이므로, 모양 연산자의 정의와 같은 식으로 $\partial_j \mathbf{x}(0)$를 $-\partial_j \nu_{\mathbf{x}}(0)$로 보내는 선형사상 $S$를 만들면 $S(\partial_1 \mathbf{x}(0)) = (0, 1, 0)$, $S(\partial_2 \mathbf{x}(0)) = 0_{\mathbb{R}^3}$이다. 그러면 $\langle S(\partial_1 \mathbf{x}(0)), \partial_2 \mathbf{x}(0) \rangle = 1$이지만 $\langle \partial_1 \mathbf{x}(0), S(\partial_2 \mathbf{x}(0)) \rangle = 0$이므로 $S$는 자기수반이 아니다. 두 수는 원점의 두 혼합 편도함수 $\partial_1 \partial_2 g(0) = 1$, $\partial_2 \partial_1 g(0) = 0$이다. $g$는 두 번 연속미분가능하지 않으므로(그 (3)) 이 $\mathbf{x}$에는 모양 연산자가 정의되지 않는다.
:::

## 확인 질문

:::check[기저 ∂₁𝐱(p), ∂₂𝐱(p) 에 관한 모양 연산자의 행렬도 언제나 대칭행렬인가?]
그렇지 않다. (2)는 정규직교 기저에 대한 것이다. 예를 들어 반지름 $r$인 원기둥에서 [[shape-operator|모양 연산자]]의 (5)의 (iv)에 의해 이 기저에 관한 행렬은 대각성분이 $0$, $r^{-1}$인 대각행렬이라 대칭이지만, 위 예시의 나선면에서는 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(\partial_2 \mathbf{x}(p)), \partial_1 \mathbf{x}(p) \rangle = M_{\mathbf{x}}(p) = -b/w$, $\langle \operatorname{Shape}_{\mathbf{x}}(p)(\partial_2 \mathbf{x}(p)), \partial_2 \mathbf{x}(p) \rangle = N_{\mathbf{x}}(p) = 0$(모양 연산자의 (3))이고 $\lVert \partial_1 \mathbf{x}(p) \rVert = 1$, 두 벡터가 수직이므로 $\operatorname{Shape}_{\mathbf{x}}(p)(\partial_2 \mathbf{x}(p)) = -(b/w)\,\partial_1 \mathbf{x}(p)$이다. 또 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(\partial_1 \mathbf{x}(p)), \partial_2 \mathbf{x}(p) \rangle = M_{\mathbf{x}}(p) = -b/w$에서 $\operatorname{Shape}_{\mathbf{x}}(p)(\partial_1 \mathbf{x}(p))$의 $\partial_2 \mathbf{x}(p)$ 계수는 $-b/w^3$이다. ($\lVert \partial_2 \mathbf{x}(p) \rVert^2 = w^2$이고 $L_{\mathbf{x}}(p) = 0$이므로 $\partial_1 \mathbf{x}(p)$ 계수는 $0$이다.) 따라서 이 기저에 관한 행렬의 $(1, 2)$ 성분은 $-b/w$, $(2, 1)$ 성분은 $-b/w^3$이고, 두 성분이 다른 것은 정확히 $w \ne 1$, 곧 $b^2 + p_1^2 \ne 1$일 때이다. 예를 들어 $b = 1$, $p = (1, 0)$이면 $w = \sqrt{2}$이고 두 성분은 $-1/\sqrt{2}$와 $-1/(2\sqrt{2})$이다.
:::

:::check[자기수반이라는 것을 증명할 때 두 번 연속미분가능의 가정은 어디에 쓰였는가?]
제2 기본 형식 $\mathbf{II}_{\mathbf{x}}(p)$가 대칭행렬이라는 것, 곧 $\langle \partial_2 \partial_1 \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle = \langle \partial_1 \partial_2 \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle$에 쓰였다. 이것은 제2 기본 형식의 (1)의 (ii)이고, 그 증명은 성분 함수에 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]을 쓴다. 위 반례가 이 가정이 빠지면 결론이 깨질 수 있음을 보인다.
:::
