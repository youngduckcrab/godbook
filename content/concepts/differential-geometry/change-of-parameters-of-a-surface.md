---
title: 매개변수 바꾸기
title_en: Change of Parameters of a Surface
aliases: [매개변수 바꾸기, 다시 매개화, change of parameters, reparametrization of a surface]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "정칙 매개 곡면 𝐱 에 열린집합 사이의 미분동형 φ 를 합성한 𝐱 ∘ φ 는 다시 정칙 매개 곡면이고 상이 같다. 편도함수는 ∂_j(𝐱 ∘ φ)(q) = ∂_jφ₁(q)∂₁𝐱(φ(q)) + ∂_jφ₂(q)∂₂𝐱(φ(q)), 외적은 det[Dφ(q)] 배가 되며, 접평면은 같고 단위 법벡터는 det[Dφ(q)] 의 부호만큼 바뀐다. 연결인 정의역에서는 그 부호가 일정하다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, absolute-value, inner-product-space, linear-map, total-derivative, partial-derivative, jacobian-matrix, chain-rule-for-total-derivative, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, determinant, determinant-and-invertibility, matrix-of-a-linear-map, nth-root, cross-product, diffeomorphism-of-open-sets, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, cosine-and-sine, derivatives-of-cosine-and-sine]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "9 First-order structure, B Directional derivative, 9.6 Proposition-Definition, p.83–84, first-order.tex:76–123; D Differential of map, p.85–86, first-order.tex:163–224; E Surface integral and area, p.86–87, first-order.tex:226–242"
    checked: original
    note: "출처는 차트에 평면의 미분동형을 합성한 것의 편도함수와 외적을 명제로 적지 않는다. 9.6 Proposition-Definition 의 증명(p.83–84)은 곡선 γ(t) = s(u(t), v(t)) 에 연쇄법칙을 써서 γ′(0) = u′(0)·s_u + v′(0)·s_v 를 얻고, s_u, s_v 가 일차독립이므로 계수가 하나로 정해진다고 한다. 이 항목의 (1)의 (i)은 같은 연쇄법칙을 곡선 대신 평면의 사상 φ 에 쓴 것이다. D 절(p.85–86)은 곡면 사이의 사상의 미분 d_{p₀}s 와 jac_{p₀}s = |det M| 을 정하고, 합성에서 jac_{p₀}(r ∘ s) = jac_{p₁}r · jac_{p₀}s 라고 적은 뒤, 차트 s 에서는 jac s = |s_v × s_u| = √(⟨s_u, s_u⟩⟨s_v, s_v⟩ − ⟨s_u, s_v⟩²) 라고 적는다(p.86). (1)의 (ii)의 노름을 취하면 ‖∂₁(𝐱 ∘ φ)(q) × ∂₂(𝐱 ∘ φ)(q)‖ = |det[Dφ(q)]| · ‖∂₁𝐱(φ(q)) × ∂₂𝐱(φ(q))‖ 이고, 이것은 그 합성 공식을 φ 와 𝐱 에 쓴 것과 같은 꼴이다. E Surface integral and area 절(p.86–87)은 넓이 적분 ∬_R h 의 정의가 차트에 기대지 않는다는 것을 치환 규칙(A.27)으로 맞다고 적는다(first-order.tex:238–242)."
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, Remark, p.38–39; Exercises 2.1 의 15, p.43"
    checked: original
    note: "출처는 접평면 T_P M 을 정칙 매개화 x 의 x_u, x_v 의 생성으로 정의한 뒤(p.38), Remark 에서 두 사람이 서로 다른 매개화를 고르면 같은 평면이 나오는지를 묻고 이 과정에서는 깊이 다루지 않겠다며 Exercise 15 를 풀어 보라고 한다(p.38–39). Exercise 15(p.43)는 같은 점 P 근처의 두 매개화 x, y 에서 Span(x_u, x_v) = Span(y_s, y_t) 를 보이게 하고, 힌트로 f = x⁻¹ ∘ y 가 C¹ 사상이라는 것을 주고 연쇄법칙으로 y_s, y_t ∈ Span(x_u, x_v) 를 보이라고 한다. 이 항목의 (3)은 그 결론을 𝐱 ∘ φ 의 꼴에서 진술한 것이다. 출처가 힌트에서 주는 사실, 곧 x⁻¹ ∘ y 가 C¹ 사상이라는 것은 이 사이트에서는 두 매개화의 전이 사상 항목이 증명한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 것이다. $k$번 연속미분가능한 미분동형과 연결 열린집합은 [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 것이다. 전미분 $D\varphi(q)$는 [[total-derivative|전미분]], 야코비 행렬 $[D\varphi(q)]$와 그 성분 $\partial_j \varphi_m(q)$는 [[jacobian-matrix|야코비 행렬]], 행렬식은 [[determinant|행렬식]], 외적 $\times$는 [[cross-product|외적]]의 것이다. 아래에서 $U$, $V$는 $\mathbb{R}^2$의 열린집합이고, $\varphi_1$, $\varphi_2$는 $\varphi : V \to \mathbb{R}^2$의 성분 함수이다. $\mathbf{x} : U \to \mathbb{R}^3$과 모든 $q \in V$에서 $\varphi(q) \in U$인 $\varphi : V \to \mathbb{R}^2$에 대하여 $q$에서의 값이 $\mathbf{x}(\varphi(q))$인 사상 $V \to \mathbb{R}^3$을 $\mathbf{x} \circ \varphi$로 쓴다.

1. (한 점에서의 변환식) $\mathbf{x} : U \to \mathbb{R}^3$이고, $\varphi : V \to \mathbb{R}^2$가 모든 $q \in V$에서 $\varphi(q) \in U$를 만족한다고 하자. $q \in V$에서 $\varphi$가 미분가능하고 $\varphi(q)$에서 $\mathbf{x}$가 미분가능하면 $\mathbf{x} \circ \varphi$는 $q$에서 미분가능하고 다음이 성립한다.
   - (i) $[D(\mathbf{x} \circ \varphi)(q)] = [D\mathbf{x}(\varphi(q))]\,[D\varphi(q)]$이고, $j \in \{1, 2\}$에서
     $$
     \begin{aligned}
     &\partial_j(\mathbf{x} \circ \varphi)(q) \\
     &\quad = \partial_j \varphi_1(q)\,\partial_1 \mathbf{x}(\varphi(q)) \\
     &\qquad + \partial_j \varphi_2(q)\,\partial_2 \mathbf{x}(\varphi(q))
     \end{aligned}
     $$
     이다.
   - (ii) 두 편도함수의 외적은
     $$
     \begin{aligned}
     &\partial_1(\mathbf{x} \circ \varphi)(q) \\
     &\quad \times \partial_2(\mathbf{x} \circ \varphi)(q) \\
     &\quad = \det\,[D\varphi(q)] \\
     &\qquad \cdot \bigl(\partial_1 \mathbf{x}(\varphi(q)) \\
     &\qquad\quad \times \partial_2 \mathbf{x}(\varphi(q))\bigr)
     \end{aligned}
     $$
     이다.
2. (정칙이 지켜지는 때) $k$가 자연수이고 $\mathbf{x} : U \to \mathbb{R}^3$이 $k$번 연속미분가능한 정칙 매개 곡면이라 하자.
   - (i) $\varphi : V \to \mathbb{R}^2$가 $k$번 연속미분가능하고 모든 $q \in V$에서 $\varphi(q) \in U$이면 $\mathbf{x} \circ \varphi$는 $k$번 연속미분가능하다. $\mathbf{x} \circ \varphi$가 정칙 매개 곡면인 것은 정확히 모든 $q \in V$에서 $\det\,[D\varphi(q)] \ne 0$일 때이다.
   - (ii) $\varphi : V \to U$가 $k$번 연속미분가능한 미분동형이면 $\mathbf{x} \circ \varphi$는 $V$ 위의 $k$번 연속미분가능한 정칙 매개 곡면이고, 그 상은 $\mathbf{x}$의 상과 같다. 곧 $\{\mathbf{x}(\varphi(q)) : q \in V\} = \{\mathbf{x}(p) : p \in U\}$이다.

   (ii)의 $\mathbf{x} \circ \varphi$를 $\mathbf{x}$의 매개변수를 $\varphi$로 **바꾼** 매개 곡면이라 한다.
3. (접평면) (2)의 (i)의 가정 아래에서 모든 $q \in V$에서 $\det\,[D\varphi(q)] \ne 0$이라 하고 $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi$로 두자. 그러면 모든 $q \in V$에서 $T_q\tilde{\mathbf{x}} = T_{\varphi(q)}\mathbf{x}$이다. (2)의 (ii)의 가정 아래에서는 이 행렬식의 조건이 늘 성립한다.
4. (단위 법벡터) (3)의 가정 아래에서, $q \in V$이고 $\det\,[D\varphi(q)] > 0$이면 $\nu_{\tilde{\mathbf{x}}}(q) = \nu_{\mathbf{x}}(\varphi(q))$이고, $\det\,[D\varphi(q)] < 0$이면 $\nu_{\tilde{\mathbf{x}}}(q) = -\nu_{\mathbf{x}}(\varphi(q))$이다. (2)의 (ii)의 가정 아래에서 $V$가 연결 열린집합이면 모든 $q \in V$에서 $\nu_{\tilde{\mathbf{x}}}(q) = \nu_{\mathbf{x}}(\varphi(q))$이거나, 모든 $q \in V$에서 $\nu_{\tilde{\mathbf{x}}}(q) = -\nu_{\mathbf{x}}(\varphi(q))$이다.
5. (거꾸로 바꾸기) (2)의 (ii)의 가정 아래에서 $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi$로 두면 $\varphi^{-1} : U \to V$는 $k$번 연속미분가능한 미분동형이고 모든 $p \in U$에서 $\tilde{\mathbf{x}}(\varphi^{-1}(p)) = \mathbf{x}(p)$이다. 곧 $\mathbf{x}$는 $\tilde{\mathbf{x}}$의 매개변수를 $\varphi^{-1}$로 바꾼 매개 곡면이다. 또 $\det\,[D\varphi^{-1}(\varphi(q))] = \bigl(\det\,[D\varphi(q)]\bigr)^{-1}$이므로 두 행렬식의 부호는 같다.
:::

:::english
Let $U$, $V$ be open subsets of $\mathbb{R}^2$, and for $\mathbf{x} : U \to \mathbb{R}^3$ and $\varphi : V \to \mathbb{R}^2$ with values in $U$ write $\mathbf{x} \circ \varphi$ for the map whose value at $q$ is $\mathbf{x}(\varphi(q))$.

1. (Transformation at a point) If $\varphi$ is differentiable at $q$ and $\mathbf{x}$ at $\varphi(q)$, then $\mathbf{x} \circ \varphi$ is differentiable at $q$; (i) $[D(\mathbf{x} \circ \varphi)(q)] = [D\mathbf{x}(\varphi(q))][D\varphi(q)]$ and $\partial_j(\mathbf{x} \circ \varphi)(q) = \partial_j\varphi_1(q)\partial_1\mathbf{x}(\varphi(q)) + \partial_j\varphi_2(q)\partial_2\mathbf{x}(\varphi(q))$; (ii) $\partial_1(\mathbf{x} \circ \varphi)(q) \times \partial_2(\mathbf{x} \circ \varphi)(q) = \det[D\varphi(q)]\,(\partial_1\mathbf{x}(\varphi(q)) \times \partial_2\mathbf{x}(\varphi(q)))$.
2. (When regularity is kept) Let $\mathbf{x}$ be a $k$ times continuously differentiable regular parametrized surface. (i) If $\varphi$ is $k$ times continuously differentiable with values in $U$, then $\mathbf{x} \circ \varphi$ is $k$ times continuously differentiable, and it is regular exactly when $\det[D\varphi(q)] \ne 0$ for all $q$. (ii) If $\varphi : V \to U$ is a $k$ times continuously differentiable diffeomorphism, then $\mathbf{x} \circ \varphi$ is a $k$ times continuously differentiable regular parametrized surface with the same image as $\mathbf{x}$; it is obtained from $\mathbf{x}$ by **changing the parameters** by $\varphi$.
3. (Tangent planes) Under the hypothesis of (2)(i), if $\det[D\varphi(q)] \ne 0$ for all $q$ and $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi$, then $T_q\tilde{\mathbf{x}} = T_{\varphi(q)}\mathbf{x}$. Under the hypothesis of (2)(ii) the condition on the determinant always holds.
4. (Unit normals) $\nu_{\tilde{\mathbf{x}}}(q) = \nu_{\mathbf{x}}(\varphi(q))$ if $\det[D\varphi(q)] > 0$ and $\nu_{\tilde{\mathbf{x}}}(q) = -\nu_{\mathbf{x}}(\varphi(q))$ if $\det[D\varphi(q)] < 0$; under the hypothesis of (2)(ii), if $V$ is connected, the same sign holds on all of $V$.
5. (Changing back) Under the hypothesis of (2)(ii), $\varphi^{-1}$ is a $k$ times continuously differentiable diffeomorphism, $\tilde{\mathbf{x}} \circ \varphi^{-1} = \mathbf{x}$, and $\det[D\varphi^{-1}(\varphi(q))] = (\det[D\varphi(q)])^{-1}$ has the same sign as $\det[D\varphi(q)]$.
:::

## 직관

같은 곡면 조각을 매개변수 평면의 다른 좌표로 읽는 것이 매개변수 바꾸기입니다. 지도를 새 격자로 다시 그리는 것과 비슷합니다. 미분동형 $\varphi$는 새 좌표 $q$를 옛 좌표 $\varphi(q)$로 옮기는 사전이고, 곡면 위의 점은 그대로입니다.

(1)의 (i)은 연쇄법칙을 편도함수로 적은 것입니다. 새 좌표의 $j$번째 방향으로 한 걸음 움직이면 옛 좌표에서는 $(\partial_j \varphi_1(q), \partial_j \varphi_2(q))$만큼 움직이므로, 곡면 위의 속도는 옛 편도함수 두 개를 그 비율로 섞은 것입니다. 그래서 새 편도함수 둘은 늘 옛 편도함수 둘이 생성하는 평면 안에 있고, (3)에서 접평면이 바뀌지 않습니다.

(1)의 (ii)는 두 편도함수가 만드는 평행사변형이 얼마나 늘어나고 뒤집히는지를 말합니다. 외적은 쌍선형이고 같은 벡터끼리의 외적은 $0$이므로 섞는 비율의 $2 \times 2$ 행렬식만 남습니다. 행렬식의 크기는 넓이의 배율이고 부호는 두 편도함수의 순서가 뒤집히는지입니다. 그래서 (4)에서 단위 법벡터는 크기가 아니라 부호만 영향을 받습니다. 정칙이 지켜지려면 그 행렬식이 $0$이 아니어야 하고, 미분동형은 (1)의 전미분 가역성으로 그것을 보장합니다.

## 증명

:::idea
연쇄법칙으로 야코비 행렬의 곱을 얻고, 그 열을 읽으면 (1)의 (i)이 된다. (ii)는 외적의 쌍선형과 교대성으로 전개한다. 나머지는 (1)과 미분동형의 성질에서 바로 나온다.
:::

:::proof
**(1).** $\varphi$는 $q$에서, $\mathbf{x}$는 $\varphi(q)$에서 미분가능하므로 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (1), (3)에 의해 $\mathbf{x} \circ \varphi$는 $q$에서 미분가능하고 $D(\mathbf{x} \circ \varphi)(q) = D\mathbf{x}(\varphi(q)) \circ D\varphi(q)$이며 $[D(\mathbf{x} \circ \varphi)(q)] = [D\mathbf{x}(\varphi(q))]\,[D\varphi(q)]$이다.

(i) 이 증명에서 $a_{m,j} = \partial_j \varphi_m(q)$, $u_m = \partial_m \mathbf{x}(\varphi(q))$로 쓴다($m, j \in \{1, 2\}$). [[jacobian-matrix|야코비 행렬]]의 (1)에 의해 $\partial_j \varphi(q) = D\varphi(q)e_j$이고 그 $m$번째 성분은 $a_{m,j}$이므로 $D\varphi(q)e_j = a_{1,j}e_1 + a_{2,j}e_2$이다. 같은 (1)과 $D\mathbf{x}(\varphi(q))$의 선형성에 의해
$$
\begin{aligned}
&\partial_j(\mathbf{x} \circ \varphi)(q) \\
&\quad = D\mathbf{x}(\varphi(q))\bigl(D\varphi(q)e_j\bigr) \\
&\quad = a_{1,j}\,D\mathbf{x}(\varphi(q))e_1 \\
&\qquad + a_{2,j}\,D\mathbf{x}(\varphi(q))e_2 \\
&\quad = a_{1,j}u_1 + a_{2,j}u_2
\end{aligned}
$$
이다.

(ii) $v_j = \partial_j(\mathbf{x} \circ \varphi)(q)$로 쓰면 (i)에 의해 $v_j = a_{1,j}u_1 + a_{2,j}u_2$이므로 [[cross-product|외적]]의 (1)의 (i)(쌍선형)에 의해
$$
\begin{aligned}
&v_1 \times v_2 \\
&\quad = a_{1,1}a_{1,2}(u_1 \times u_1) \\
&\qquad + a_{1,1}a_{2,2}(u_1 \times u_2) \\
&\qquad + a_{2,1}a_{1,2}(u_2 \times u_1) \\
&\qquad + a_{2,1}a_{2,2}(u_2 \times u_2)
\end{aligned}
$$
이다. 외적의 (1)의 (ii)에 의해 $u_1 \times u_1 = u_2 \times u_2 = 0_{\mathbb{R}^3}$이고 $u_2 \times u_1 = -(u_1 \times u_2)$이므로 이 값은 $(a_{1,1}a_{2,2} - a_{2,1}a_{1,2})(u_1 \times u_2)$이다. [[jacobian-matrix|야코비 행렬]]의 (2)에 의해 $[D\varphi(q)]$의 $(m, j)$ 성분은 $a_{m,j}$이므로 [[determinant|행렬식]]의 (4)에 의해 $a_{1,1}a_{2,2} - a_{2,1}a_{1,2} = \det\,[D\varphi(q)]$이다.

**(2).** (i) [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (5)에 의해 $\mathbf{x} \circ \varphi$는 $k$번 연속미분가능하다. $k \ge 1$이므로 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (iii)에 의해 $\varphi$와 $\mathbf{x}$는 연속미분가능하고, 따라서 ([[continuously-differentiable-map|연속미분가능한 사상]]의 정의) 모든 점에서 미분가능하다. 그러므로 모든 $q \in V$에서 (1)의 (ii)가 성립한다. $\mathbf{x}$가 정칙이므로 $\partial_1 \mathbf{x}(\varphi(q)) \times \partial_2 \mathbf{x}(\varphi(q)) \ne 0_{\mathbb{R}^3}$이고, 실수 $c$와 $0$이 아닌 $w \in \mathbb{R}^3$에서 $cw = 0_{\mathbb{R}^3}$인 것은 정확히 $c = 0$일 때이다($c = 0$이면 $cw = 0_{\mathbb{R}^3}$이고, $c \ne 0$이면 $w = c^{-1}(cw)$이므로 $cw = 0_{\mathbb{R}^3}$일 수 없다). 따라서 $\mathbf{x} \circ \varphi$의 $q$에서의 외적이 $0_{\mathbb{R}^3}$이 아닌 것은 정확히 $\det\,[D\varphi(q)] \ne 0$일 때이다.

(ii) 미분동형의 정의의 (나)에 의해 $\varphi$는 $k$번 연속미분가능하고 값이 $U$에 있다. [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 (1)에 의해 모든 $q \in V$에서 $\det\,[D\varphi(q)] \ne 0$이므로, (i)에 의해 $\mathbf{x} \circ \varphi$는 $k$번 연속미분가능한 정칙 매개 곡면이다. $\varphi$는 전사이므로 모든 $p \in U$에 $\varphi(q) = p$인 $q \in V$가 있어 $\mathbf{x}(p) = \mathbf{x}(\varphi(q))$이고, 거꾸로 $\mathbf{x}(\varphi(q))$는 $\varphi(q) \in U$에서의 $\mathbf{x}$의 값이다. 따라서 두 상은 같다.

**(3).** (2)의 (ii)의 가정 아래에서는 (2)의 (ii)의 증명에서 본 대로 모든 $q$에서 $\det\,[D\varphi(q)] \ne 0$이다. $k \ge 1$이므로 (2)의 (i)의 증명에서처럼 $\varphi$와 $\mathbf{x}$는 모든 점에서 미분가능하다. $n = \partial_1 \mathbf{x}(\varphi(q)) \times \partial_2 \mathbf{x}(\varphi(q))$, $d = \det\,[D\varphi(q)]$로 두면 (1)의 (ii)에 의해 $\tilde{\mathbf{x}}$의 $q$에서의 외적은 $dn$이고 $d \ne 0$이다. [[tangent-plane-of-parametrized-surface|접평면]]의 (3)에 의해 $T_q\tilde{\mathbf{x}} = \{w \in \mathbb{R}^3 : \langle w, dn \rangle = 0\}$이고 $T_{\varphi(q)}\mathbf{x} = \{w \in \mathbb{R}^3 : \langle w, n \rangle = 0\}$이다. [[inner-product-space|내적과 내적공간]]의 (1)에 의해 $\langle w, dn \rangle = d\langle w, n \rangle$이고 $d \ne 0$이므로 두 조건은 같다.

**(4).** (3)의 $n$, $d$로 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 정의와 [[norm-in-inner-product-space|노름]]의 (3)(동차성) $\lVert dn \rVert = |d|\,\lVert n \rVert$에 의해
$$
\begin{aligned}
\nu_{\tilde{\mathbf{x}}}(q) &= \lVert dn \rVert^{-1}(dn) \\
&= \frac{d}{|d|}\,\lVert n \rVert^{-1}n \\
&= \frac{d}{|d|}\,\nu_{\mathbf{x}}(\varphi(q))
\end{aligned}
$$
이다. [[absolute-value|절댓값]]의 정의에 의해 $d > 0$이면 $d/|d| = 1$이고 $d < 0$이면 $d/|d| = -1$이다. (2)의 (ii)의 가정 아래에서 $V$가 연결 열린집합이면 [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 (5)에 의해 $d$의 부호는 $q$에 따라 바뀌지 않으므로 마지막 문장이 나온다.

**(5).** 미분동형의 (3)의 (ii)에 의해 $\varphi^{-1}$은 $U$에서 $V$로의 $k$번 연속미분가능한 미분동형이다. $p \in U$이면 $\varphi(\varphi^{-1}(p)) = p$이므로 $\tilde{\mathbf{x}}(\varphi^{-1}(p)) = \mathbf{x}(\varphi(\varphi^{-1}(p))) = \mathbf{x}(p)$이다. 행렬식의 식은 미분동형의 (1)의 마지막 등식 $\det\,[D\varphi^{-1}(\varphi(q))] \cdot \det\,[D\varphi(q)] = 1$이다. 곱이 양수인 두 실수는 부호가 같다. $\blacksquare$
:::

## 예시와 반례

:::example[나선을 따라 매개변수를 바꾼 원기둥]
[[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (5)의 원기둥 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$($r > 0$)과 실수 $c$에 대하여 $\varphi(q) = (q_1,\ q_2 + cq_1)$로 정한 $\varphi : \mathbb{R}^2 \to \mathbb{R}^2$를 보자. $\varphi$는 $A = \begin{pmatrix} 1 & 0 \\ c & 1 \end{pmatrix}$와의 곱이고 $\det A = 1 \ne 0$이므로 [[determinant-and-invertibility|행렬식과 가역성]]의 (1)에 의해 $A$는 가역이다. 따라서 [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 (4)에 의해 $\varphi$는 모든 $k$에서 $k$번 연속미분가능한 미분동형이다. [[total-derivative|전미분]]의 (3)에 의해 $D\varphi(q)$는 $A$와의 곱이고, [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $[D\varphi(q)] = A$이다. $\theta = q_2 + cq_1$로 두면
$$
\begin{aligned}
\tilde{\mathbf{x}}(q) &= \mathbf{x}(\varphi(q)) \\
&= (r\cos\theta,\ r\sin\theta,\ q_1)
\end{aligned}
$$
이다. 원기둥의 편도함수 $\partial_1 \mathbf{x} = (0, 0, 1)$, $\partial_2 \mathbf{x}(\varphi(q)) = (-r\sin\theta,\ r\cos\theta,\ 0)$에 (1)의 (i)을 쓰면
$$
\begin{aligned}
&\partial_1 \tilde{\mathbf{x}}(q) \\
&\quad = (-rc\sin\theta,\ rc\cos\theta,\ 1), \\
&\partial_2 \tilde{\mathbf{x}}(q) \\
&\quad = (-r\sin\theta,\ r\cos\theta,\ 0)
\end{aligned}
$$
이다. 외적을 정의대로 계산하면 $(-r\cos\theta,\ -r\sin\theta,\ rc\sin\theta\cos\theta - rc\cos\theta\sin\theta) = (-r\cos\theta,\ -r\sin\theta,\ 0)$이고, 이것은 (1)의 (ii)대로 $\det A = 1$에 원기둥의 외적 $(-r\cos\theta, -r\sin\theta, 0)$을 곱한 것이다. 따라서 (4)에 의해 단위 법벡터는 원기둥의 것 $(-\cos\theta, -\sin\theta, 0)$과 같다. $c \ne 0$이면 $q_2$를 고정한 좌표 곡선, 곧 $t$에서의 값이 $\tilde{\mathbf{x}}((t, q_2))$인 곡선은 원기둥을 감아 오르는 나선이므로, 같은 원기둥을 수직선과 원 대신 나선과 원으로 짠 격자로 읽은 것이다.
:::

:::counterexample[첫째 좌표를 세제곱으로 바꾼 평면]
[[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (2)에서 $c = 0_{\mathbb{R}^3}$, $a = e_1$, $b = e_2$로 둔 평면 $\mathbf{x}(p) = (p_1,\ p_2,\ 0)$은 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이다. $\varphi(q) = (q_1^3,\ q_2)$로 정한 $\varphi : \mathbb{R}^2 \to \mathbb{R}^2$는 모든 $k$에서 $k$번 연속미분가능하고 전단사이다($s \ge 0$이면 $t^3 = s$인 실수 $t$는 [[nth-root|n제곱근]]의 (1)에 의해 $\sqrt[3]{s}$ 하나뿐이고, $s < 0$이면 $t$는 음수여야 하므로 $-\sqrt[3]{-s}$ 하나뿐이다). 그러나 $\det\,[D\varphi(q)] = 3q_1^2$이므로 (1)의 (ii)에 의해
$$
\begin{aligned}
&\partial_1(\mathbf{x} \circ \varphi)(q) \times \partial_2(\mathbf{x} \circ \varphi)(q) \\
&\quad = 3q_1^2\,e_3
\end{aligned}
$$
이고, $q_1 = 0$인 점에서 $0_{\mathbb{R}^3}$이다. 상은 여전히 평면 $\{y : y_3 = 0\}$ 전체이지만 $\mathbf{x} \circ \varphi$는 정칙 매개 곡면이 아니다. (2)의 (ii)의 미분동형 가정을 "$k$번 연속미분가능한 전단사"로 바꿀 수 없다.
:::

## 확인 질문

:::check[매개 곡면의 예의 (4)의 구면 좌표를 띠 $S$로 제한한 것에서 $\varphi(q) = (q_1, -q_2)$로 매개변수를 바꾸면 단위 법벡터는 구의 안쪽과 바깥쪽 가운데 어디를 향하는가?]
$\varphi$는 행렬식이 $-1$인, 따라서 ([[determinant-and-invertibility|행렬식과 가역성]]의 (1)) 가역인 행렬과의 곱이므로 미분동형의 (4)와 (3)의 (iv)에 의해 $S$에서 $\varphi(S) = S$로의 미분동형이다($|q_1| < \pi/2$는 바뀌지 않는다). (4)에 의해 $\nu_{\tilde{\mathbf{x}}}(q) = -\nu_{\mathbf{x}|_S}(\varphi(q))$이고, [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (iv)에 의해 $\nu_{\mathbf{x}|_S}(\varphi(q)) = -r^{-1}\mathbf{x}(\varphi(q))$이므로 $\nu_{\tilde{\mathbf{x}}}(q) = r^{-1}\tilde{\mathbf{x}}(q)$이다. 위치 벡터와 같은 방향, 곧 바깥쪽을 향한다.
:::

:::check[매개 곡면의 예의 (2)의 평면 $c + p_1a + p_2b$에서 $\varphi(q) = (q_1 + q_2,\ q_1 - q_2)$로 매개변수를 바꾸면 두 편도함수의 외적은 무엇인가?]
$[D\varphi(q)] = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$이고 행렬식은 $-2$이므로 (1)의 (ii)에 의해 $-2(a \times b)$이다. 직접 계산해도 편도함수가 $a + b$, $a - b$이고 $(a + b) \times (a - b) = -(a \times b) + (b \times a) = -2(a \times b)$이다.
:::
