---
title: 매개변수 바꾸기와 제2 기본 형식
title_en: The Second Fundamental Form under a Change of Parameters
aliases: [매개변수 바꾸기와 제2 기본 형식, 제2 기본 형식의 변환식, 모양 연산자의 변환, second fundamental form under reparametrization, change of parameters and the shape operator]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 𝐱 의 매개변수를 두 번 연속미분가능하고 야코비 행렬식이 0 이 아닌 φ 로 바꾼 𝐱̃ = 𝐱 ∘ φ 에서, 야코비 행렬식의 부호를 ε 라 하면 제2 기본 형식은 𝐈𝐈_𝐱̃(q) = ε[Dφ(q)]ᵀ𝐈𝐈_𝐱(φ(q))[Dφ(q)] 로 바뀌고, 같은 접평면 위의 모양 연산자는 Shape_𝐱̃(q) = ε Shape_𝐱(φ(q)) 이다. 따라서 모양 연산자의 행렬식은 바뀌지 않고 대각합과 고윳값은 ε 배가 된다. 이계 편도함수의 연쇄법칙도 진술한다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, vector-space, subspace, linear-map, linear-maps-form-a-vector-space, matrix, matrix-vector-product, matrix-product, transpose, determinant, determinant-of-product, determinant-of-transpose, dimension, determinant-and-trace-of-linear-map, eigenvalue-and-eigenvector, partial-derivative, total-derivative, continuously-differentiable-map, k-times-continuously-differentiable, jacobian-matrix, second-partial-derivatives, differentiation-rules-in-rn, diffeomorphism-of-open-sets, regular-parametrized-surface, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, change-of-parameters-of-a-surface, second-fundamental-form, shape-operator, examples-of-parametrized-surfaces]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, p.49; 2.3 Exercises, 연습문제 9, p.65"
    checked: original
    note: "출처는 p.49 에서 단위 법벡터 n 의 방향을 뒤집으면 주곡률의 부호가 바뀌고, 가우스 곡률은 둘의 곱이라 단위 법벡터의 선택에 따르지 않으며, 평균 곡률의 부호는 그 선택에 따른다고 적는다. (4)가 매개변수를 바꿔 단위 법벡터가 −1 배가 될 때(ε = −1) 같은 것을 모양 연산자의 행렬식, 대각합, 고윳값으로 진술한 것이다. 2.3 Exercises 의 연습문제 9(p.65)는 국소적으로 합동이 아닌 두 매개 곡면으로 I = I 인 것과 II = II 인 것의 예를 들라고 하고, (b)에 'Try reparametrizing some of our simplest surfaces' 라는 힌트를 단다. 매개변수를 바꿀 때 제2 기본 형식이 (2)대로 바뀐다는 것이 그 힌트가 기대는 사실이다. 출처는 곡면 M 위에서 단위 법벡터와 모양 연산자를 정의하고 II_P 를 접벡터의 쌍선형형식으로 두며, 매개변수를 바꿀 때 행렬 II_P 가 어떻게 바뀌는지를 명제나 연습문제로 적지 않는다. 2.1 Exercises 의 연습문제 14(b)(p.43)와 2.3 Exercises 의 연습문제 18(c)(p.66)는 매개변수를 바꿔 제1 기본 형식을 원하는 꼴로 만드는 문제이고 제2 기본 형식은 다루지 않는다."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, B Principal curvatures, p.93, surfaces-curvature.tex:114; C More curvatures, p.93–94, surfaces-curvature.tex:148, 170; D Shape operator, 10.4 Theorem, p.94–95, surfaces-curvature.tex:218–280"
    checked: original
    note: "출처는 곡면 Σ 의 방향(단위 법벡터장 ν)을 뒤집으면 주곡률이 부호와 번호를 바꿔 k₁ 이 −k₂ 로, k₂ 가 −k₁ 로 된다고 적고(:114), 방향을 뒤집어도 가우스 곡률은 바뀌지 않으며(:148) 평균 곡률은 부호가 바뀐다고 적는다(:170). (4)가 이것을 매개변수 바꾸기의 ε 로 진술한 것이다. 출처는 모양 연산자를 방향이 주어진 곡면 위에서 매개화 없이 정의하고, 10.4 Theorem 에서 ⟨Shape(s_u), s_u⟩ = ⟨s_uu, ν⟩ 등을 곡면의 아무 매개화 s 에 대해 진술한다."
  - ref: teo-brioschi-formula
    loc: "3 Brioschi Formula, p.5, Brioschi_Formula_for_Gaussian_Curvature.tex:168"
    checked: original
    note: "출처는 브리오스키 공식 앞에서 'Although the second fundamental form of a surface depends on the orientation of a surface, the Gaussian curvature does not' 라고 적는다. (2)의 ε 와 (4)의 행렬식이 이 문장의 매개 곡면판이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$, 전미분 $D\mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 사상의 이계 편도함수 $\partial_m \partial_\ell \mathbf{x}(p)$와 제2 기본 형식 $\mathbf{II}_{\mathbf{x}}(p)$, 그 성분 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$는 [[second-fundamental-form|제2 기본 형식]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]]의 것이다. 기호 $\mathbf{x} \circ \varphi$와 매개변수를 바꾼 매개 곡면, $k$번 연속미분가능한 미분동형과 연결 열린집합은 [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 것이다. 야코비 행렬 $[D\varphi(q)]$와 그 성분 $\partial_j \varphi_m(q)$는 [[jacobian-matrix|야코비 행렬]], 실숫값 함수의 이계 편도함수 $\partial_i \partial_j \varphi_m(q)$는 [[second-partial-derivatives|이계 편도함수]], 전치행렬은 [[transpose|전치행렬]], 행렬식은 [[determinant|행렬식]], 선형사상의 행렬식과 대각합은 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]], 고윳값과 고유벡터는 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것이다.

아래 (1)–(4)에서 $U$, $V$는 $\mathbb{R}^2$의 열린집합이고, $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이며, $\varphi : V \to \mathbb{R}^2$는 $2$번 연속미분가능하고 모든 $q \in V$에서 $\varphi(q) \in U$이고 $\det\,[D\varphi(q)] \ne 0$이다. 매개변수 바꾸기의 (2)의 (i)에 의해 $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi : V \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이다. $q \in V$이고 $p = \varphi(q)$이며, $J = [D\varphi(q)]$, $\varphi_{m,j} = \partial_j \varphi_m(q)$, $\varphi_{m,ij} = \partial_i \partial_j \varphi_m(q)$로 쓴다. $\det J > 0$이면 $\varepsilon = 1$, $\det J < 0$이면 $\varepsilon = -1$로 둔다. $\varepsilon$은 $q$에 따라 정해지는 수이다.

1. (이계 편도함수의 연쇄법칙) $i, j \in \{1, 2\}$에서
   $$
   \begin{aligned}
   \partial_i \partial_j \tilde{\mathbf{x}}(q) &= \varphi_{1,i}\varphi_{1,j}\,\partial_1 \partial_1 \mathbf{x}(p) \\
   &\quad + \varphi_{1,i}\varphi_{2,j}\,\partial_1 \partial_2 \mathbf{x}(p) \\
   &\quad + \varphi_{2,i}\varphi_{1,j}\,\partial_2 \partial_1 \mathbf{x}(p) \\
   &\quad + \varphi_{2,i}\varphi_{2,j}\,\partial_2 \partial_2 \mathbf{x}(p) \\
   &\quad + \varphi_{1,ij}\,\partial_1 \mathbf{x}(p) \\
   &\quad + \varphi_{2,ij}\,\partial_2 \mathbf{x}(p)
   \end{aligned}
   $$
   이다.
2. (제2 기본 형식의 변환식)
   $$
   \begin{aligned}
   &\mathbf{II}_{\tilde{\mathbf{x}}}(q) \\
   &\quad = \varepsilon\,J^T\,\mathbf{II}_{\mathbf{x}}(p)\,J
   \end{aligned}
   $$
   이다. 성분으로 쓰면, $L$, $M$, $N$을 $p$에서의 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$의 값으로 쓸 때
   $$
   \begin{aligned}
   L_{\tilde{\mathbf{x}}}(q) &= \varepsilon\bigl(L\varphi_{1,1}^2 \\
   &\qquad + 2M\varphi_{1,1}\varphi_{2,1} \\
   &\qquad + N\varphi_{2,1}^2\bigr), \\
   M_{\tilde{\mathbf{x}}}(q) &= \varepsilon\bigl(L\varphi_{1,1}\varphi_{1,2} \\
   &\qquad + M\varphi_{1,1}\varphi_{2,2} \\
   &\qquad + M\varphi_{2,1}\varphi_{1,2} \\
   &\qquad + N\varphi_{2,1}\varphi_{2,2}\bigr), \\
   N_{\tilde{\mathbf{x}}}(q) &= \varepsilon\bigl(L\varphi_{1,2}^2 \\
   &\qquad + 2M\varphi_{1,2}\varphi_{2,2} \\
   &\qquad + N\varphi_{2,2}^2\bigr)
   \end{aligned}
   $$
   이다. 특히 $\det \mathbf{II}_{\tilde{\mathbf{x}}}(q) = (\det J)^2 \det \mathbf{II}_{\mathbf{x}}(p)$이다.
3. (모양 연산자) 매개변수 바꾸기의 (3)에 의해 $T_q\tilde{\mathbf{x}} = T_p\mathbf{x}$이고, 이 평면 위의 두 선형사상에 대하여
   $$
   \operatorname{Shape}_{\tilde{\mathbf{x}}}(q) = \varepsilon \operatorname{Shape}_{\mathbf{x}}(p)
   $$
   이다. 곧 모든 $v \in T_p\mathbf{x}$에서 $\operatorname{Shape}_{\tilde{\mathbf{x}}}(q)(v) = \varepsilon\operatorname{Shape}_{\mathbf{x}}(p)(v)$이다.
4. (행렬식, 대각합, 고윳값)
   $$
   \begin{aligned}
   \det \operatorname{Shape}_{\tilde{\mathbf{x}}}(q) &= \det \operatorname{Shape}_{\mathbf{x}}(p), \\
   \operatorname{tr} \operatorname{Shape}_{\tilde{\mathbf{x}}}(q) &= \varepsilon \operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p)
   \end{aligned}
   $$
   이다. 또 실수 $\lambda$와 $v \in T_p\mathbf{x}$에 대하여, $v$가 $\lambda$에 속하는 $\operatorname{Shape}_{\mathbf{x}}(p)$의 고유벡터인 것은 정확히 $v$가 $\varepsilon\lambda$에 속하는 $\operatorname{Shape}_{\tilde{\mathbf{x}}}(q)$의 고유벡터일 때이다. 따라서 $\lambda$가 $\operatorname{Shape}_{\mathbf{x}}(p)$의 고윳값인 것은 정확히 $\varepsilon\lambda$가 $\operatorname{Shape}_{\tilde{\mathbf{x}}}(q)$의 고윳값일 때이다.
5. (미분동형과 연결 열린집합) $U$, $V$가 $\mathbb{R}^2$의 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이며, $\varphi : V \to U$가 $2$번 연속미분가능한 미분동형이고 $V$가 연결이라 하자. 그러면 모든 $q \in V$에서 $\det\,[D\varphi(q)] > 0$이거나, 모든 $q \in V$에서 $\det\,[D\varphi(q)] < 0$이다. 곧 (1)–(4)의 $\varepsilon$은 $q$에 따르지 않는 하나의 수이고, 모든 $q \in V$에서 $\operatorname{Shape}_{\mathbf{x} \circ \varphi}(q) = \varepsilon \operatorname{Shape}_{\mathbf{x}}(\varphi(q))$이다.
:::

:::english
Let $U, V \subseteq \mathbb{R}^2$ be open, $\mathbf{x} : U \to \mathbb{R}^3$ a $2$ times continuously differentiable regular parametrized surface, and $\varphi : V \to \mathbb{R}^2$ $2$ times continuously differentiable with $\varphi(V) \subseteq U$ and $\det[D\varphi(q)] \ne 0$ for all $q$. Put $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi$, fix $q \in V$, $p = \varphi(q)$, $J = [D\varphi(q)]$, and let $\varepsilon = \pm 1$ be the sign of $\det J$.

1. (Chain rule for second partials) $\partial_i \partial_j \tilde{\mathbf{x}}(q) = \sum_{\ell, m} \partial_i \varphi_\ell(q)\,\partial_j \varphi_m(q)\,\partial_\ell \partial_m \mathbf{x}(p) + \sum_m \partial_i \partial_j \varphi_m(q)\,\partial_m \mathbf{x}(p)$.
2. (Transformation law) $\mathbf{II}_{\tilde{\mathbf{x}}}(q) = \varepsilon J^T \mathbf{II}_{\mathbf{x}}(p) J$; in particular $\det \mathbf{II}_{\tilde{\mathbf{x}}}(q) = (\det J)^2 \det \mathbf{II}_{\mathbf{x}}(p)$.
3. (Shape operator) $T_q\tilde{\mathbf{x}} = T_p\mathbf{x}$ and $\operatorname{Shape}_{\tilde{\mathbf{x}}}(q) = \varepsilon\operatorname{Shape}_{\mathbf{x}}(p)$.
4. (Invariants) $\det \operatorname{Shape}_{\tilde{\mathbf{x}}}(q) = \det \operatorname{Shape}_{\mathbf{x}}(p)$ and $\operatorname{tr} \operatorname{Shape}_{\tilde{\mathbf{x}}}(q) = \varepsilon \operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p)$; $v$ is an eigenvector of $\operatorname{Shape}_{\mathbf{x}}(p)$ for $\lambda$ iff it is an eigenvector of $\operatorname{Shape}_{\tilde{\mathbf{x}}}(q)$ for $\varepsilon\lambda$.
5. (Connected domain) If $\varphi : V \to U$ is a $2$ times continuously differentiable diffeomorphism and $V$ is connected, then the sign of $\det[D\varphi(q)]$, hence $\varepsilon$, does not depend on $q$.
:::

## 직관

같은 곡면을 다른 매개변수로 그려도 접평면은 그대로이지만, 단위 법벡터는 매개변수의 방향에 따라 반대쪽을 가리킬 수 있습니다([[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 (4)). 모양 연산자는 바늘이 기우는 속도에 $-1$을 곱한 것이므로, 바늘을 반대로 꽂으면 모양 연산자도 $-1$배가 되고, 바늘이 그대로이면 모양 연산자도 그대로입니다. 모양 연산자는 매개화로 정의했지만 같은 접평면 위의 사상이고, (3)은 그것이 매개화에 따라 부호 말고는 바뀌지 않는다는 진술입니다. 두 좌표를 맞바꾸는 것처럼 이름표만 바꾸는 듯한 매개변수 바꾸기도 야코비 행렬식이 음수이면 바늘을 뒤집으므로 부호를 바꿉니다. 반면 행렬 $\mathbf{II}_{\mathbf{x}}(p)$는 그 사상의 값과 매개화의 기저 벡터의 내적을 모은 것이므로, 기저가 바뀌는 만큼 $J^T(\cdot)J$로 바뀝니다.

그래서 모양 연산자의 행렬식은 매개화를 어떻게 바꿔도 같고($\varepsilon^2 = 1$), 대각합은 바늘의 방향에 따라 부호만 바뀝니다.

## 증명

:::idea
$\partial_j \tilde{\mathbf{x}}$는 매개변수 바꾸기의 (1)의 (i)에 의해 $\varphi_{1,j}(\partial_1 \mathbf{x} \circ \varphi) + \varphi_{2,j}(\partial_2 \mathbf{x} \circ \varphi)$ 꼴이고, 이것을 한 번 더 미분하면 (1)이다. 단위 법벡터와 내적하면 $\partial_m \mathbf{x}(p)$의 항은 사라지고 $\tilde{\mathbf{x}}$의 단위 법벡터는 $\varepsilon\nu_{\mathbf{x}}(p)$이므로 (2)가 나온다. (3)은 모양 연산자의 값과 접벡터의 내적이 제2 기본 형식이라는 것과 (2)를 맞춰 본 것이다.
:::

:::proof
$\nu = \nu_{\mathbf{x}}$, $\tilde{\nu} = \nu_{\tilde{\mathbf{x}}}$로 쓴다. $\varphi$가 $2$번 연속미분가능하므로 성분 함수 $\varphi_m$이 그렇고([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 정의), 그 항목의 (2)의 (i)에 의해 $\partial_j \varphi_m : V \to \mathbb{R}$는 $1$번 연속미분가능하며, 같은 항목의 (2)의 (iii)에 의해 연속미분가능하므로 [[continuously-differentiable-map|연속미분가능한 사상]]의 정의에 의해 $V$의 모든 점에서 미분가능하다. 같은 까닭으로 $\partial_m \mathbf{x} : U \to \mathbb{R}^3$은 $U$의 모든 점에서 미분가능하고, [[second-fundamental-form|제2 기본 형식]]의 정의에 의해 그 $\ell$번째 편도함수는 $\partial_\ell \partial_m \mathbf{x}$이다.

**(1)** $j \in \{1, 2\}$라 하자. 매개변수 바꾸기의 (1)의 (i)는 $V$의 모든 점에서 성립하므로, $V$의 점 $q'$에서의 값이 $\partial_j \varphi_m(q')$인 함수를 $a_m$, $\partial_m \mathbf{x}(\varphi(q'))$인 사상을 $y_m = \partial_m \mathbf{x} \circ \varphi$로 쓰면 $\partial_j \tilde{\mathbf{x}} = a_1 y_1 + a_2 y_2$이다. 매개변수 바꾸기의 (1)의 (i)를 사상 $\partial_m \mathbf{x}$와 $\varphi$에 쓰면(그 (1)은 $\mathbf{x}$가 정칙일 것을 요구하지 않는다) $y_m$은 $q$에서 미분가능하고
$$
\begin{aligned}
\partial_i y_m(q) &= \varphi_{1,i}\,\partial_1 \partial_m \mathbf{x}(p) \\
&\quad + \varphi_{2,i}\,\partial_2 \partial_m \mathbf{x}(p)
\end{aligned}
$$
이다. [[differentiation-rules-in-rn|ℝⁿ 에서의 미분 법칙]]의 (4)와 (1)에 의해 $a_1 y_1 + a_2 y_2$는 $q$에서 미분가능하고, [[jacobian-matrix|야코비 행렬]]의 (1)과 (4)로 $e_i$에서의 값을 읽으면
$$
\begin{aligned}
\partial_i(a_m y_m)(q) &= \partial_i a_m(q)\,y_m(q) \\
&\quad + a_m(q)\,\partial_i y_m(q)
\end{aligned}
$$
이다. 여기서 $\partial_i a_m(q) = \varphi_{m,ij}$, $y_m(q) = \partial_m \mathbf{x}(p)$, $a_m(q) = \varphi_{m,j}$이다. $m = 1, 2$의 두 식을 더하고 $\partial_i y_m(q)$에 위의 식을 넣으면 (1)의 여섯 항이 나온다.

**(2)** 제2 기본 형식의 (2)에 의해 $\mathbf{II}_{\tilde{\mathbf{x}}}(q)$의 $(i, j)$ 성분은 $\langle \partial_i \partial_j \tilde{\mathbf{x}}(q), \tilde{\nu}(q) \rangle$이고, 매개변수 바꾸기의 (4)에 의해 $\tilde{\nu}(q) = \varepsilon\nu(p)$이다. [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (1)에 의해 $\langle \partial_m \mathbf{x}(p), \nu(p) \rangle = 0$이고, 제2 기본 형식의 (2)에 의해 $\langle \partial_\ell \partial_m \mathbf{x}(p), \nu(p) \rangle$는 $\mathbf{II}_{\mathbf{x}}(p)$의 $(\ell, m)$ 성분 $b_{\ell,m}$이다. 따라서 (1)과 내적의 선형성으로
$$
\begin{aligned}
&\langle \partial_i \partial_j \tilde{\mathbf{x}}(q), \tilde{\nu}(q) \rangle \\
&= \varepsilon\bigl(\varphi_{1,i}b_{1,1}\varphi_{1,j} + \varphi_{1,i}b_{1,2}\varphi_{2,j} \\
&\qquad + \varphi_{2,i}b_{2,1}\varphi_{1,j} + \varphi_{2,i}b_{2,2}\varphi_{2,j}\bigr)
\end{aligned}
$$
이다. $J$의 $(m, j)$ 성분은 $\varphi_{m,j}$이므로 $J^T$의 $(i, \ell)$ 성분은 $\varphi_{\ell,i}$이고, [[matrix-product|행렬의 곱]]의 (2)를 두 번 쓰면 괄호 안은 $J^T \mathbf{II}_{\mathbf{x}}(p) J$의 $(i, j)$ 성분이다. 성분의 식은 $(i, j)$에 $(1, 1)$, $(1, 2)$, $(2, 2)$를 넣고 $b_{1,1} = L$, $b_{1,2} = b_{2,1} = M$, $b_{2,2} = N$으로 쓴 것이다. 행렬식은 [[determinant-of-product|곱의 행렬식]]의 (1)과 (4), [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)로 $\det(\varepsilon J^T \mathbf{II}_{\mathbf{x}}(p) J) = \varepsilon^2 (\det J)^2 \det \mathbf{II}_{\mathbf{x}}(p)$이고 $\varepsilon^2 = 1$이다.

**(3)** $S = \operatorname{Shape}_{\mathbf{x}}(p)$, $\tilde{S} = \operatorname{Shape}_{\tilde{\mathbf{x}}}(q)$로 쓴다. 둘은 같은 평면 $T_q\tilde{\mathbf{x}} = T_p\mathbf{x}$ 위의 선형사상이다. 먼저 모든 $h \in \mathbb{R}^2$에서 $D\tilde{\mathbf{x}}(q)h = D\mathbf{x}(p)(Jh)$임을 보인다. 접평면의 (1)을 $\tilde{\mathbf{x}}$와 $\mathbf{x}$에 쓰고 매개변수 바꾸기의 (1)의 (i)를 쓰면
$$
\begin{aligned}
&D\tilde{\mathbf{x}}(q)h \\
&= h_1 \partial_1 \tilde{\mathbf{x}}(q) + h_2 \partial_2 \tilde{\mathbf{x}}(q) \\
&= (\varphi_{1,1}h_1 + \varphi_{1,2}h_2)\,\partial_1 \mathbf{x}(p) \\
&\quad + (\varphi_{2,1}h_1 + \varphi_{2,2}h_2)\,\partial_2 \mathbf{x}(p)
\end{aligned}
$$
이고, 두 괄호는 [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 $Jh$의 두 성분이므로 이것은 $D\mathbf{x}(p)(Jh)$이다.

$v, w \in T_p\mathbf{x}$라 하자. 접평면의 (1)에 의해 $v = D\tilde{\mathbf{x}}(q)h$, $w = D\tilde{\mathbf{x}}(q)k$인 $h, k \in \mathbb{R}^2$가 있고, 위에 의해 $v = D\mathbf{x}(p)(Jh)$, $w = D\mathbf{x}(p)(Jk)$이다. [[shape-operator|모양 연산자]]의 (3)을 $\tilde{\mathbf{x}}$에 쓰고 (2)를 쓰면
$$
\begin{aligned}
\langle \tilde{S}(v), w \rangle &= \langle \mathbf{II}_{\tilde{\mathbf{x}}}(q)h, k \rangle \\
&= \varepsilon\langle J^T \mathbf{II}_{\mathbf{x}}(p) J h, k \rangle \\
&= \varepsilon\langle \mathbf{II}_{\mathbf{x}}(p)(Jh), Jk \rangle
\end{aligned}
$$
이다. 마지막 등식은 [[matrix-product|행렬의 곱]]의 (1)과 [[standard-inner-product|ℝⁿ 의 표준내적]]의 (4)이다. 모양 연산자의 (3)을 $\mathbf{x}$에 쓰면 $\langle \mathbf{II}_{\mathbf{x}}(p)(Jh), Jk \rangle = \langle S(v), w \rangle$이다. 따라서 $u = \tilde{S}(v) - \varepsilon S(v)$로 두면 $u \in T_p\mathbf{x}$이고 모든 $w \in T_p\mathbf{x}$에서 $\langle u, w \rangle = 0$이다. $w = u$로 두면 $\langle u, u \rangle = 0$이므로 표준내적의 양의 정부호성에 의해 $u = 0_{\mathbb{R}^3}$이다. 곧 $\tilde{S}(v) = \varepsilon S(v)$이다.

**(4)** (3)에 의해 $\tilde{S} = \varepsilon S$이고 $T_p\mathbf{x}$는 차원이 $2$이므로 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 (5)에 의해 $\det \tilde{S} = \varepsilon^2 \det S = \det S$, $\operatorname{tr} \tilde{S} = \varepsilon \operatorname{tr} S$이다. $v \in T_p\mathbf{x}$이고 $S(v) = \lambda v$이면 $\tilde{S}(v) = \varepsilon\lambda v$이고, 거꾸로 $\tilde{S}(v) = \varepsilon\lambda v$이면 양쪽에 $\varepsilon$을 곱해 $\varepsilon^2 = 1$로 $S(v) = \lambda v$이다. 두 조건 모두 $v \ne 0_{\mathbb{R}^3}$을 요구하므로, [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 정의에 의해 고유벡터와 고윳값에 대한 두 문장이 따른다.

**(5)** 미분동형은 $2$번 연속미분가능하고 매개변수 바꾸기의 (3)의 마지막 문장에 의해 모든 $q \in V$에서 $\det\,[D\varphi(q)] \ne 0$이므로 (1)–(4)의 가정이 성립한다. 매개변수 바꾸기의 (4)의 둘째 문장에 의해 모든 $q \in V$에서 $\tilde{\nu}(q) = \nu(\varphi(q))$이거나, 모든 $q \in V$에서 $\tilde{\nu}(q) = -\nu(\varphi(q))$이다. 앞의 경우에 어떤 $q'$에서 $\det\,[D\varphi(q')] < 0$이면 같은 항목의 (4)의 첫째 문장에 의해 $\tilde{\nu}(q') = -\nu(\varphi(q'))$이기도 하므로 $\nu(\varphi(q')) = -\nu(\varphi(q'))$, 곧 $\nu(\varphi(q')) = 0_{\mathbb{R}^3}$이 되어 단위 법벡터의 (1)의 $\lVert \nu(\varphi(q')) \rVert = 1$과 어긋난다. 따라서 모든 $q$에서 $\det\,[D\varphi(q)] > 0$이다. 뒤의 경우도 같은 논법으로 모든 $q$에서 $\det\,[D\varphi(q)] < 0$이다. 마지막 문장은 (3)이다.
:::

## 예시와 반례

:::example[위반구의 두 좌표를 바꾸면 모양 연산자의 부호가 바뀐다]
$r > 0$, $W = B(0_{\mathbb{R}^2}, r)$이고 $\mathbf{x}$가 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (3)의 위반구, $\varphi(q) = (q_2, q_1)$이라 하자. $\varphi$는 $W$에서 $W$로의 전단사이고 $\varphi(\varphi(q)) = q$이며, 성분이 좌표 함수라 모든 $k$에서 $k$번 연속미분가능하다. $J = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이므로 $\det J = -1$, $\varepsilon = -1$이다. [[shape-operator|모양 연산자]]의 (5)의 (ii)에 의해 $\operatorname{Shape}_{\mathbf{x}}(p) = -r^{-1}$ 곱하기이므로, (3)에 의해 $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi$에서 $\operatorname{Shape}_{\tilde{\mathbf{x}}}(q)(v) = r^{-1}v$이다.

직접 확인하면, $h(p) = \sqrt{r^2 - p_1^2 - p_2^2}$일 때 $\tilde{\mathbf{x}}(q) = (q_2,\ q_1,\ h(q))$이고($h(q_2, q_1) = h(q)$) $\partial_1 \tilde{\mathbf{x}}(q) = (0, 1, -q_1/h(q))$, $\partial_2 \tilde{\mathbf{x}}(q) = (1, 0, -q_2/h(q))$이다. 외적은
$$
\begin{aligned}
&\partial_1 \tilde{\mathbf{x}}(q) \times \partial_2 \tilde{\mathbf{x}}(q) \\
&\quad = (-q_2/h(q),\ -q_1/h(q),\ -1) \\
&\quad = -h(q)^{-1}\tilde{\mathbf{x}}(q)
\end{aligned}
$$
이고 $\lVert \tilde{\mathbf{x}}(q) \rVert = r$이므로 $\tilde{\nu}(q) = -r^{-1}\tilde{\mathbf{x}}(q)$, 곧 바늘이 구의 중심 쪽을 가리킨다. 그러면 $\partial_j \tilde{\nu}(q) = -r^{-1}\partial_j \tilde{\mathbf{x}}(q)$이고 모양 연산자의 정의에 의해 $\operatorname{Shape}_{\tilde{\mathbf{x}}}(q)(\partial_j \tilde{\mathbf{x}}(q)) = r^{-1}\partial_j \tilde{\mathbf{x}}(q)$이어서 위와 같다. 행렬식 $r^{-2}$는 그대로이고 대각합은 $-2r^{-1}$에서 $2r^{-1}$로 바뀐다.
:::

:::example[늘이기만 하는 매개변수 바꾸기에서의 제2 기본 형식]
$\mathbf{x}$가 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (5)의 반지름 $r$인 원기둥 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$이고 $c > 0$, $\varphi(q) = (q_1,\ cq_2)$라 하자. $J = \begin{pmatrix} 1 & 0 \\ 0 & c \end{pmatrix}$, $\det J = c > 0$이므로 $\varepsilon = 1$이고 $\varphi$의 이계 편도함수는 모두 $0$이다. 원기둥에서 $\partial_1 \partial_1 \mathbf{x} = \partial_2 \partial_1 \mathbf{x} = 0_{\mathbb{R}^3}$이고 $\partial_2 \partial_2 \mathbf{x}(p) = (-r\cos p_2,\ -r\sin p_2,\ 0)$이며, [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (v)에 의해 $\nu_{\mathbf{x}}(p) = (-\cos p_2,\ -\sin p_2,\ 0)$이므로 $L = M = 0$, $N = r$이다. (2)의 성분 식으로 $L_{\tilde{\mathbf{x}}}(q) = M_{\tilde{\mathbf{x}}}(q) = 0$, $N_{\tilde{\mathbf{x}}}(q) = rc^2$이다. 직접 계산하면 $\tilde{\mathbf{x}}(q) = (r\cos cq_2,\ r\sin cq_2,\ q_1)$에서 $\partial_2 \partial_2 \tilde{\mathbf{x}}(q) = c^2(-r\cos cq_2,\ -r\sin cq_2,\ 0)$이고 $\tilde{\nu}(q) = (-\cos cq_2,\ -\sin cq_2,\ 0)$이므로 같은 값이다. 제2 기본 형식의 성분은 $c^2$배가 되었지만, (3)에 의해 모양 연산자는 바뀌지 않는다.
:::

:::counterexample[원기둥의 성분 N 은 매개변수를 늘이면 부호 말고도 바뀐다]
위 예시에서 $c = 2$이면 $N_{\mathbf{x}}(\varphi(q)) = r$인데 $N_{\tilde{\mathbf{x}}}(q) = 4r$이다. 그러니 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$ 하나하나는 곡면의 모양만으로 정해지는 수가 아니다. 매개변수에 따르지 않는 것은 (4)의 모양 연산자의 행렬식과, 부호를 빼고 본 대각합이다.
:::

## 확인 질문

:::check[(1)에서 φ 의 이계 편도함수가 들어간 두 항은 (2)에서 왜 사라지는가?]
두 항은 $\varphi_{1,ij}\,\partial_1 \mathbf{x}(p) + \varphi_{2,ij}\,\partial_2 \mathbf{x}(p)$이고 접평면 $T_p\mathbf{x}$의 원소이다. $\tilde{\mathbf{x}}$의 단위 법벡터는 $\pm\nu_{\mathbf{x}}(p)$이고 접평면에 수직이므로([[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (1)) 내적이 $0$이다. 그래서 $\varphi$가 선형이 아니어도 (2)는 $\varphi$의 일계 편도함수만으로 적힌다.
:::

:::check[φ 가 V 위의 미분동형이지만 V 가 연결이 아니면, (4)의 대각합의 부호는 점마다 다를 수 있는가?]
그렇다. $r > 0$이고 $V$를 열린 원판 $B(0_{\mathbb{R}^2}, r)$에서 선분 $\{q : q_1 = 0\}$을 뺀 집합이라 하자. $q_1 > 0$에서는 $\varphi(q) = q$, $q_1 < 0$에서는 $\varphi(q) = (q_1, -q_2)$로 두면 $\varphi$는 $V$에서 $V$로의 전단사이고 $\varphi(\varphi(q)) = q$이며, 두 조각 위에서 선형이라 $2$번 연속미분가능한 미분동형이다. 야코비 행렬식은 $q_1 > 0$에서 $1$, $q_1 < 0$에서 $-1$이다. $\mathbf{x}$를 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (3)의 위반구를 $V$로 제한한 것이라 하면, [[shape-operator|모양 연산자]]의 (5)의 (ii)와 (3)에 의해 $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi$의 모양 연산자는 $q_1 > 0$에서 $-r^{-1}$ 곱하기, $q_1 < 0$에서 $r^{-1}$ 곱하기이고, 대각합은 $-2r^{-1}$과 $2r^{-1}$이다. (5)가 연결을 요구하는 까닭이다.
:::
