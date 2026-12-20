---
title: 크리스토펠 기호를 제1 기본 형식으로 쓰기
title_en: Christoffel Symbols in Terms of the First Fundamental Form
aliases: [크리스토펠 기호의 공식, 제1 기본 형식과 크리스토펠 기호, 직교 매개화의 크리스토펠 기호, 회전면의 크리스토펠 기호, Christoffel symbols in terms of E F G]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면에서 이계 편도함수와 두 편도함수의 내적 여섯 개는 E, F, G 의 편도함수로 적히고, 그래서 크리스토펠 기호는 E, F, G 와 그 일계 편도함수만으로 정해진다. 여섯 크리스토펠 기호의 식을 적고, 같은 정의역 위에서 E, F, G 가 같은 두 매개 곡면은 크리스토펠 기호도 같다는 것, 직교 매개화와 회전면에서의 꼴을 진술한다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, matrix-vector-product, invertible-matrix, partial-derivative, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, derivative-rules, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, regular-parametrized-surface, examples-of-parametrized-surfaces, surface-of-revolution, unit-normal-of-parametrized-surface, first-fundamental-form, angle-and-orthogonal-parametrization, second-fundamental-form, christoffel-symbols]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, (♠), (‡), Example 2, p.58–59; 2.3 Exercises, 연습문제 1, 2, 9, p.64–65; 2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Proposition 4.4 의 증명, p.73; 3.1 Holonomy and the Gauss-Bonnet Theorem, Proposition 1.1 의 증명, p.80"
    checked: original
    note: "출처는 (†)와 x_u, x_v 의 내적을 적은 뒤(p.58) (♠)에서 x_uu·x_u = ½E_u, x_uv·x_u = ½E_v, x_uv·x_v = ½G_u, x_uu·x_v = F_u − ½E_v, x_vv·x_u = F_v − ½G_u, x_vv·x_v = ½G_v 를 적고, (‡)에서 세 쌍의 크리스토펠 기호를 [E F; F G]⁻¹ 에 이 값들을 곱한 것으로 적는다. 이어 'the Christoffel symbols … can be computed just from knowing E, F, and G' 라고 쓴다. 이 항목의 (1), (2)의 연립방정식, (3)이 이것이다. (2)의 여섯 분수식은 (‡)의 역행렬을 제1 기본 형식의 (3)의 식으로 풀어 적은 것이다. 출처의 (♠)는 (x_u·x_u)_u 처럼 내적의 편도함수로 적을 뿐 곱의 미분 규칙을 성분으로 풀어 쓰지 않고, 이 항목의 증명은 그것을 성분마다 한다. Example 2(p.58–59)는 단위 구면에서 E = 1, F = 0, G = sin²u 로 (‡)를 써서 Example 1 의 값을 다시 얻는다. 예시 '안장에서 (2)의 식으로 다시 계산하기'는 앞 항목에서 직접 구한 값을 공식으로 다시 얻는다는 점에서 Example 2 와 같은 발상이다. 연습문제 1(p.64)은 원뿔 (u cos v, u sin v, u) 의 크리스토펠 기호를 직접과 (‡)로 구하라 하고, 연습문제 2(p.64)는 극좌표 평면, 나선면, 원뿔, 그리고 (d)에서 f′(u)² + g′(u)² = 1 인 회전면 (f(u) cos v, f(u) sin v, g(u)) 의 크리스토펠 기호를 구하라 한다. (5)는 (d)를 속력이 1 이라는 가정 없이 한 것이고, 예시 '회전 원환면의 크리스토펠 기호'는 그 연습문제 (d)와 같은 종류의 계산이다. 2.4절 Proposition 4.4(Clairaut's relation)의 증명(p.73)은 연습문제 2.3.2(d)를 들어 E = 1, F = 0, G = f(u)² 인 회전면의 0 이 아닌 크리스토펠 기호가 Γ^v_uv = Γ^v_vu = f′(u)/f(u) 와 Γ^u_vv = −f(u)f′(u) 뿐이라고 적는다. (5)의 마지막 문장이 그 값이다. 연습문제 9(p.65)의 a 는 I 가 같고 합동이 아닌 매개 곡면의 예를 들라 하고, 반례 '평면과 원기둥: 같은 E, F, G 와 다른 N'은 같은 종류의 예이다. 출처는 직교 매개화의 크리스토펠 기호를 따로 진술하지 않고 p.60 에서 F = 0 일 때의 가우스 곡률 식 (∗)을 연습문제 3 으로 남긴다. (4)는 (2)에 F = 0 을 넣은 것이다. 3.1절 Proposition 1.1(p.80)의 증명은 직교 매개화에서 x_uu·x_v, x_uv·x_v 를 p.58 의 (♠)로 −½E_v, ½G_u 로 바꾼다."
  - ref: teo-brioschi-formula
    loc: "2 Classical Theory of Surfaces, 크리스토펠 기호와 제1 기본 형식, p.4, Brioschi_Formula_for_Gaussian_Curvature.tex:146–151"
    checked: original
    note: "출처는 크리스토펠 기호를 σ_u, σ_v 와 내적해, 제1 기본 형식의 행렬과 크리스토펠 기호의 2 × 3 행렬의 곱이 성분 ½E_u, ½E_v, F_v − ½G_u, F_u − ½E_v, ½G_u, ½G_v 인 행렬과 같다고 적고, 크리스토펠 기호가 E, F, G 와 그 편도함수로 적힌다고 결론짓는다. (1)과 (2)의 연립방정식이 이것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 제1 기본 형식 $\mathbf{I}_{\mathbf{x}}(p)$와 그 계수 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 사상의 이계 편도함수 $\partial_i \partial_j \mathbf{x}(p)$는 [[second-fundamental-form|제2 기본 형식]], 크리스토펠 기호 $\Gamma^{\mathbf{x},k}_{ij}$는 [[christoffel-symbols|크리스토펠 기호]], 직교 매개화는 [[angle-and-orthogonal-parametrization|각과 직교 매개화]], 회전면 $\mathbf{x}_\alpha$와 $U_I$는 [[surface-of-revolution|회전면]]의 것이다. 실숫값 함수의 편도함수 $\partial_j g(p)$는 [[partial-derivative|편도함수와 방향 미분계수]], 곡선과 그 도함수 $\alpha'$, $\alpha''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선은 [[regular-curve|정칙 곡선]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이다.

아래 (1), (2)에서 $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이고 $p \in U$이다. 제1 기본 형식의 (5)에 의해 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 연속미분가능하므로 $U$의 모든 점에서 두 편도함수가 있다. $E$, $F$, $G$는 $E_{\mathbf{x}}(p)$, $F_{\mathbf{x}}(p)$, $G_{\mathbf{x}}(p)$이고, $\partial_j E$, $\partial_j F$, $\partial_j G$는 $\partial_j E_{\mathbf{x}}(p)$, $\partial_j F_{\mathbf{x}}(p)$, $\partial_j G_{\mathbf{x}}(p)$이며, $\Delta = EG - F^2$이다. 제1 기본 형식의 (3)에 의해 $\Delta > 0$이다. $\Gamma^k_{ij}$는 $\Gamma^{\mathbf{x},k}_{ij}(p)$이고, $\partial_j \mathbf{x}$는 $\partial_j \mathbf{x}(p)$이다.

1. (이계 편도함수와 편도함수의 내적)
   $$
   \begin{aligned}
   &\langle \partial_1 \partial_1 \mathbf{x}(p), \partial_1 \mathbf{x} \rangle \\
   &= \tfrac{1}{2}\partial_1 E, \\
   &\langle \partial_1 \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x} \rangle \\
   &= \partial_1 F - \tfrac{1}{2}\partial_2 E, \\
   &\langle \partial_1 \partial_2 \mathbf{x}(p), \partial_1 \mathbf{x} \rangle \\
   &= \tfrac{1}{2}\partial_2 E, \\
   &\langle \partial_1 \partial_2 \mathbf{x}(p), \partial_2 \mathbf{x} \rangle \\
   &= \tfrac{1}{2}\partial_1 G, \\
   &\langle \partial_2 \partial_2 \mathbf{x}(p), \partial_1 \mathbf{x} \rangle \\
   &= \partial_2 F - \tfrac{1}{2}\partial_1 G, \\
   &\langle \partial_2 \partial_2 \mathbf{x}(p), \partial_2 \mathbf{x} \rangle \\
   &= \tfrac{1}{2}\partial_2 G
   \end{aligned}
   $$
   이다.
2. (크리스토펠 기호의 식) 세 연립방정식
   $$
   \begin{aligned}
   &\mathbf{I}_{\mathbf{x}}(p)\bigl(\Gamma^1_{11}, \Gamma^2_{11}\bigr) \\
   &= \bigl(\tfrac{1}{2}\partial_1 E,\ \partial_1 F - \tfrac{1}{2}\partial_2 E\bigr), \\
   &\mathbf{I}_{\mathbf{x}}(p)\bigl(\Gamma^1_{12}, \Gamma^2_{12}\bigr) \\
   &= \bigl(\tfrac{1}{2}\partial_2 E,\ \tfrac{1}{2}\partial_1 G\bigr), \\
   &\mathbf{I}_{\mathbf{x}}(p)\bigl(\Gamma^1_{22}, \Gamma^2_{22}\bigr) \\
   &= \bigl(\partial_2 F - \tfrac{1}{2}\partial_1 G,\ \tfrac{1}{2}\partial_2 G\bigr)
   \end{aligned}
   $$
   이 성립하고, 풀어 쓰면
   $$
   \begin{aligned}
   \Gamma^1_{11} &= \frac{1}{2\Delta}\bigl(G\,\partial_1 E - 2F\,\partial_1 F \\
   &\qquad + F\,\partial_2 E\bigr), \\
   \Gamma^2_{11} &= \frac{1}{2\Delta}\bigl(2E\,\partial_1 F - E\,\partial_2 E \\
   &\qquad - F\,\partial_1 E\bigr), \\
   \Gamma^1_{12} &= \frac{G\,\partial_2 E - F\,\partial_1 G}{2\Delta}, \\
   \Gamma^2_{12} &= \frac{E\,\partial_1 G - F\,\partial_2 E}{2\Delta}, \\
   \Gamma^1_{22} &= \frac{1}{2\Delta}\bigl(2G\,\partial_2 F - G\,\partial_1 G \\
   &\qquad - F\,\partial_2 G\bigr), \\
   \Gamma^2_{22} &= \frac{1}{2\Delta}\bigl(E\,\partial_2 G - 2F\,\partial_2 F \\
   &\qquad + F\,\partial_1 G\bigr)
   \end{aligned}
   $$
   이다. 크리스토펠 기호의 (2)에 의해 $\Gamma^k_{21} = \Gamma^k_{12}$이다.
3. (제1 기본 형식이 같은 두 곡면) $\mathbf{x}, \tilde{\mathbf{x}} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고 $E_{\mathbf{x}} = E_{\tilde{\mathbf{x}}}$, $F_{\mathbf{x}} = F_{\tilde{\mathbf{x}}}$, $G_{\mathbf{x}} = G_{\tilde{\mathbf{x}}}$이면, 모든 $p \in U$와 $i, j, k \in \{1, 2\}$에서 $\Gamma^{\mathbf{x},k}_{ij}(p) = \Gamma^{\tilde{\mathbf{x}},k}_{ij}(p)$이다.
4. (직교 매개화) $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고 직교 매개화이며 $p \in U$라 하자. (2)의 약속으로
   $$
   \begin{aligned}
   \Gamma^1_{11} &= \frac{\partial_1 E}{2E}, \\
   \Gamma^2_{11} &= -\frac{\partial_2 E}{2G}, \\
   \Gamma^1_{12} &= \frac{\partial_2 E}{2E}, \\
   \Gamma^2_{12} &= \frac{\partial_1 G}{2G}, \\
   \Gamma^1_{22} &= -\frac{\partial_1 G}{2E}, \\
   \Gamma^2_{22} &= \frac{\partial_2 G}{2G}
   \end{aligned}
   $$
   이다.
5. (회전면) $I$가 구간이면서 $\mathbb{R}$의 열린집합이고, $\alpha : I \to \mathbb{R}^2$가 $2$번 연속미분가능한 정칙 곡선이며 모든 $t \in I$에서 $\alpha_1(t) > 0$이라 하자. $\mathbf{x}_\alpha : U_I \to \mathbb{R}^3$의 크리스토펠 기호는 $p \in U_I$에서, 오른쪽의 $\alpha_1$, $\alpha_1'$, $\alpha'$, $\alpha''$을 모두 $p_1$에서의 값으로 두면
   $$
   \begin{aligned}
   \Gamma^{\mathbf{x}_\alpha,1}_{11}(p) &= \frac{\langle \alpha', \alpha'' \rangle}{\lVert \alpha' \rVert^2}, \\
   \Gamma^{\mathbf{x}_\alpha,2}_{12}(p) &= \frac{\alpha_1'}{\alpha_1}, \\
   \Gamma^{\mathbf{x}_\alpha,1}_{22}(p) &= -\frac{\alpha_1\alpha_1'}{\lVert \alpha' \rVert^2}
   \end{aligned}
   $$
   이고, $\Gamma^{\mathbf{x}_\alpha,2}_{11}(p) = \Gamma^{\mathbf{x}_\alpha,1}_{12}(p) = \Gamma^{\mathbf{x}_\alpha,2}_{22}(p) = 0$이다. 특히 모든 $t \in I$에서 $\lVert \alpha'(t) \rVert = 1$이면 $\Gamma^{\mathbf{x}_\alpha,1}_{11}(p) = 0$이고 $\Gamma^{\mathbf{x}_\alpha,1}_{22}(p) = -\alpha_1\alpha_1'$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open and $\mathbf{x} : U \to \mathbb{R}^3$ a $2$ times continuously differentiable regular parametrized surface; write $E, F, G$ and their partial derivatives at $p$, and $\Delta = EG - F^2$.

1. $\langle \partial_1\partial_1\mathbf{x}, \partial_1\mathbf{x} \rangle = \frac12\partial_1E$, $\langle \partial_1\partial_1\mathbf{x}, \partial_2\mathbf{x} \rangle = \partial_1F - \frac12\partial_2E$, $\langle \partial_1\partial_2\mathbf{x}, \partial_1\mathbf{x} \rangle = \frac12\partial_2E$, $\langle \partial_1\partial_2\mathbf{x}, \partial_2\mathbf{x} \rangle = \frac12\partial_1G$, $\langle \partial_2\partial_2\mathbf{x}, \partial_1\mathbf{x} \rangle = \partial_2F - \frac12\partial_1G$, $\langle \partial_2\partial_2\mathbf{x}, \partial_2\mathbf{x} \rangle = \frac12\partial_2G$.
2. Hence $\mathbf{I}_{\mathbf{x}}(p)(\Gamma^1_{ij}, \Gamma^2_{ij})$ equals the corresponding pair of these values, and the six Christoffel symbols are given explicitly, e.g. $\Gamma^1_{11} = (G\partial_1E - 2F\partial_1F + F\partial_2E)/(2\Delta)$.
3. Two such surfaces on the same $U$ with the same $E, F, G$ have the same Christoffel symbols.
4. If $\mathbf{x}$ is orthogonal ($F = 0$), then $\Gamma^1_{11} = \partial_1E/(2E)$, $\Gamma^2_{11} = -\partial_2E/(2G)$, $\Gamma^1_{12} = \partial_2E/(2E)$, $\Gamma^2_{12} = \partial_1G/(2G)$, $\Gamma^1_{22} = -\partial_1G/(2E)$, $\Gamma^2_{22} = \partial_2G/(2G)$.
5. For a surface of revolution $\mathbf{x}_\alpha$ with $\alpha$ twice continuously differentiable, the nonzero Christoffel symbols can only be $\Gamma^1_{11} = \langle\alpha', \alpha''\rangle/\lVert\alpha'\rVert^2$, $\Gamma^2_{12} = \Gamma^2_{21} = \alpha_1'/\alpha_1$, $\Gamma^1_{22} = -\alpha_1\alpha_1'/\lVert\alpha'\rVert^2$, evaluated at $p_1$.
:::

## 직관

앞 항목에서 크리스토펠 기호는 이계 편도함수 $\partial_i \partial_j \mathbf{x}$와 두 편도함수의 내적으로 정해졌습니다. 그런데 이 내적은 제1 기본 형식의 계수를 미분하면 나옵니다. 예를 들어 $E = \langle \partial_1 \mathbf{x}, \partial_1 \mathbf{x} \rangle$을 $p_1$로 미분하면 곱의 법칙으로 $2\langle \partial_1 \partial_1 \mathbf{x}, \partial_1 \mathbf{x} \rangle$이 나옵니다. 여섯 내적 가운데 넷은 이렇게 $E$나 $G$를 한 번 미분한 것이고, 나머지 둘은 $F$를 미분한 식에서 이미 아는 내적 하나를 빼서 얻습니다.

그래서 크리스토펠 기호는 곡면이 공간에 어떻게 놓였는지를 몰라도, 곡면 위에서 길이와 각을 재는 $E$, $F$, $G$만 알면 계산됩니다. 법선 쪽 계수인 제2 기본 형식은 그렇지 않습니다. 아래 반례에서 평면과 원기둥은 $E$, $F$, $G$가 같아 크리스토펠 기호도 같지만 제2 기본 형식은 다릅니다.

## 증명

:::idea
내적의 편도함수는 성분마다 곱의 법칙을 쓰면 두 항의 합이다. $E$, $F$, $G$를 $p_1$, $p_2$로 미분한 여섯 식에 혼합 편도함수의 대칭을 넣어 (1)을 얻고, 크리스토펠 기호의 (3)과 제1 기본 형식의 역행렬로 (2)를 얻는다. (3)–(5)는 (2)에 값을 넣은 것이다.
:::

:::proof
**(1)** 먼저 한 가지를 보인다. $f, g : U \to \mathbb{R}^3$이 $p$에서 $\ell$번째 편도함수를 가지면, $q$에서의 값이 $\langle f(q), g(q) \rangle$인 함수 $\langle f, g \rangle$도 그렇고
$$
\begin{aligned}
&\partial_\ell \langle f, g \rangle(p) \\
&= \langle \partial_\ell f(p), g(p) \rangle \\
&\quad + \langle f(p), \partial_\ell g(p) \rangle
\end{aligned}
$$
이다. 표준내적의 정의에 의해 $\langle f, g \rangle = f_1g_1 + f_2g_2 + f_3g_3$이고, [[partial-derivative|편도함수와 방향 미분계수]]의 $\mathbb{R}^m$ 값 사상의 정의에 의해 $\partial_\ell f(p)$의 $s$번째 성분은 $\partial_\ell f_s(p)$이며 $g$도 같다. 그 항목의 (5)의 곱과 합의 규칙에 의해 $\partial_\ell \langle f, g \rangle(p) = \sum_{s=1}^{3}\bigl(\partial_\ell f_s(p)\,g_s(p) + f_s(p)\,\partial_\ell g_s(p)\bigr)$이고, 이것이 오른쪽이다.

[[second-fundamental-form|제2 기본 형식]]의 이계 편도함수의 정의에 의해 $\ell, m \in \{1, 2\}$에서 사상 $\partial_m \mathbf{x}$는 $p$에서 $\ell$번째 편도함수 $\partial_\ell \partial_m \mathbf{x}(p)$를 갖는다. 제1 기본 형식의 정의에 의해 $E_{\mathbf{x}} = \langle \partial_1 \mathbf{x}, \partial_1 \mathbf{x} \rangle$, $F_{\mathbf{x}} = \langle \partial_1 \mathbf{x}, \partial_2 \mathbf{x} \rangle$, $G_{\mathbf{x}} = \langle \partial_2 \mathbf{x}, \partial_2 \mathbf{x} \rangle$이므로, 위의 식과 내적의 대칭에 의해
$$
\begin{aligned}
\partial_\ell E &= 2\langle \partial_\ell \partial_1 \mathbf{x}(p), \partial_1 \mathbf{x} \rangle, \\
\partial_\ell G &= 2\langle \partial_\ell \partial_2 \mathbf{x}(p), \partial_2 \mathbf{x} \rangle, \\
\partial_\ell F &= \langle \partial_\ell \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x} \rangle \\
&\quad + \langle \partial_1 \mathbf{x}, \partial_\ell \partial_2 \mathbf{x}(p) \rangle
\end{aligned}
$$
이다. 제2 기본 형식의 (1)의 (ii)에 의해 $\partial_2 \partial_1 \mathbf{x}(p) = \partial_1 \partial_2 \mathbf{x}(p)$이다. 첫째 식에서 $\ell = 1$, $\ell = 2$로 두면 (1)의 첫째 식과 셋째 식이고, 둘째 식에서 $\ell = 1$, $\ell = 2$로 두면 넷째 식과 여섯째 식이다. 셋째 식에서 $\ell = 1$로 두면 $\partial_1 F = \langle \partial_1 \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x} \rangle + \langle \partial_1 \partial_2 \mathbf{x}(p), \partial_1 \mathbf{x} \rangle$이고, 오른쪽 둘째 항은 이미 보인 셋째 식에 의해 $\tfrac{1}{2}\partial_2 E$이므로 둘째 식을 얻는다. 셋째 식에서 $\ell = 2$로 두면 $\partial_2 F = \langle \partial_1 \partial_2 \mathbf{x}(p), \partial_2 \mathbf{x} \rangle + \langle \partial_2 \partial_2 \mathbf{x}(p), \partial_1 \mathbf{x} \rangle$이고, 오른쪽 첫째 항은 넷째 식에 의해 $\tfrac{1}{2}\partial_1 G$이므로 다섯째 식을 얻는다.

**(2)** [[christoffel-symbols|크리스토펠 기호]]의 (3)에 의해 $\mathbf{I}_{\mathbf{x}}(p)(\Gamma^1_{ij}, \Gamma^2_{ij})$는 $\bigl(\langle \partial_i \partial_j \mathbf{x}(p), \partial_1 \mathbf{x} \rangle, \langle \partial_i \partial_j \mathbf{x}(p), \partial_2 \mathbf{x} \rangle\bigr)$이고, $(i, j)$를 $(1, 1)$, $(1, 2)$, $(2, 2)$로 두어 (1)의 값을 넣으면 세 연립방정식이다. 같은 항목의 (3)에 의해 $(\Gamma^1_{ij}, \Gamma^2_{ij}) = \mathbf{I}_{\mathbf{x}}(p)^{-1}(g_1, g_2)$이고(여기서 $(g_1, g_2)$는 연립방정식의 오른쪽), [[first-fundamental-form|제1 기본 형식]]의 (3)에 의해 $\mathbf{I}_{\mathbf{x}}(p)^{-1}$은 $\Delta^{-1}$에 성분이 $G$, $-F$, $-F$, $E$인 행렬을 곱한 것이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해
$$
\begin{aligned}
\Gamma^1_{ij} &= \Delta^{-1}(G g_1 - F g_2), \\
\Gamma^2_{ij} &= \Delta^{-1}(-F g_1 + E g_2)
\end{aligned}
$$
이다. $(i, j) = (1, 1)$이면 $g_1 = \tfrac{1}{2}\partial_1 E$, $g_2 = \partial_1 F - \tfrac{1}{2}\partial_2 E$이므로 $Gg_1 - Fg_2 = \tfrac{1}{2}(G\,\partial_1 E - 2F\,\partial_1 F + F\,\partial_2 E)$이고 $-Fg_1 + Eg_2 = \tfrac{1}{2}(2E\,\partial_1 F - E\,\partial_2 E - F\,\partial_1 E)$이다. $(i, j) = (1, 2)$이면 $g_1 = \tfrac{1}{2}\partial_2 E$, $g_2 = \tfrac{1}{2}\partial_1 G$이므로 $Gg_1 - Fg_2 = \tfrac{1}{2}(G\,\partial_2 E - F\,\partial_1 G)$, $-Fg_1 + Eg_2 = \tfrac{1}{2}(E\,\partial_1 G - F\,\partial_2 E)$이다. $(i, j) = (2, 2)$이면 $g_1 = \partial_2 F - \tfrac{1}{2}\partial_1 G$, $g_2 = \tfrac{1}{2}\partial_2 G$이므로 $Gg_1 - Fg_2 = \tfrac{1}{2}(2G\,\partial_2 F - G\,\partial_1 G - F\,\partial_2 G)$, $-Fg_1 + Eg_2 = \tfrac{1}{2}(E\,\partial_2 G - 2F\,\partial_2 F + F\,\partial_1 G)$이다. 각각을 $\Delta$로 나누면 여섯 식이다.

**(3)** 두 곡면의 계수 함수가 $U$ 위에서 같으므로 $p \in U$에서 그 값과 편도함수가 같다. (2)의 여섯 식의 오른쪽은 $p$에서의 $E$, $F$, $G$의 값과 편도함수로만 정해지므로 두 곡면에서 같고, $\Gamma^k_{21} = \Gamma^k_{12}$이므로 여덟 수가 모두 같다.

**(4)** 직교 매개화의 정의에 의해 $F_{\mathbf{x}}$는 $U$ 위의 상수함수 $0$이므로 편도함수의 (6)의 (i)에 의해 $F = \partial_1 F = \partial_2 F = 0$이고 $\Delta = EG$이다. 제1 기본 형식의 (3)에 의해 $E > 0$, $G > 0$이다. (2)에 넣으면
$$
\begin{aligned}
\Gamma^1_{11} &= \frac{G\,\partial_1 E}{2EG}, \\
\Gamma^2_{11} &= \frac{-E\,\partial_2 E}{2EG}, \\
\Gamma^1_{12} &= \frac{G\,\partial_2 E}{2EG}, \\
\Gamma^2_{12} &= \frac{E\,\partial_1 G}{2EG}, \\
\Gamma^1_{22} &= \frac{-G\,\partial_1 G}{2EG}, \\
\Gamma^2_{22} &= \frac{E\,\partial_2 G}{2EG}
\end{aligned}
$$
이고 약분하면 (4)이다.

**(5)** [[surface-of-revolution|회전면]]의 (1)에 의해 $\mathbf{x}_\alpha$는 $2$번 연속미분가능한 정칙 매개 곡면이다. [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (i)에 의해 $\mathbf{x}_\alpha$는 직교 매개화이고 $q \in U_I$에서 $E_{\mathbf{x}_\alpha}(q) = \lVert \alpha'(q_1) \rVert^2$, $G_{\mathbf{x}_\alpha}(q) = \alpha_1(q_1)^2$이다. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 정의에 의해 $\alpha_1$, $\alpha_2$는 $2$번 연속미분가능한 실함수이므로 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 뜻으로 $\alpha_1$, $\alpha_1'$, $\alpha_2'$은 연속미분가능하다. $u(t) = \alpha_1'(t)^2 + \alpha_2'(t)^2$, $v(t) = \alpha_1(t)^2$로 둔 $u, v : I \to \mathbb{R}$는 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (2), (4)에 의해 미분가능하고
$$
\begin{aligned}
u'(t) &= 2\alpha_1'(t)\alpha_1''(t) \\
&\quad + 2\alpha_2'(t)\alpha_2''(t) \\
&= 2\langle \alpha'(t), \alpha''(t) \rangle, \\
v'(t) &= 2\alpha_1(t)\alpha_1'(t)
\end{aligned}
$$
이며, 같은 규칙에 의해 $u'$, $v'$은 연속이다. $q$에서의 값이 $q_1$인 좌표 함수는 $U_I$ 위에서 값이 $I$에 들므로, [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (6)을 $k = 1$로 쓰면, $q$에서의 값이 각각 $u(q_1)$, $v(q_1)$인 함수 $E_{\mathbf{x}_\alpha}$, $G_{\mathbf{x}_\alpha}$의 $p$에서의 편도함수는
$$
\begin{aligned}
\partial_1 E &= 2\langle \alpha', \alpha'' \rangle, & \partial_2 E &= 0, \\
\partial_1 G &= 2\alpha_1\alpha_1', & \partial_2 G &= 0
\end{aligned}
$$
이다(오른쪽은 $p_1$에서의 값. 좌표 함수의 편도함수는 편도함수의 (6)의 (ii)). $\alpha$가 정칙이므로 $E = \lVert \alpha' \rVert^2 > 0$이다. (4)에 넣으면
$$
\begin{aligned}
\Gamma^1_{11} &= \frac{2\langle \alpha', \alpha'' \rangle}{2\lVert \alpha' \rVert^2}, \\
\Gamma^2_{12} &= \frac{2\alpha_1\alpha_1'}{2\alpha_1^2}, \\
\Gamma^1_{22} &= -\frac{2\alpha_1\alpha_1'}{2\lVert \alpha' \rVert^2}, \\
\Gamma^2_{11} &= \Gamma^1_{12} = \Gamma^2_{22} = 0
\end{aligned}
$$
이고, $\alpha_1 > 0$으로 약분하면 (5)의 식이다. 모든 $t$에서 $\lVert \alpha'(t) \rVert = 1$이면 $u$는 상수함수 $1$이므로 $u' = 0$, 곧 $\langle \alpha', \alpha'' \rangle = 0$이고, 분모 $\lVert \alpha' \rVert^2 = 1$을 넣으면 마지막 문장이다.
:::

## 예시와 반례

:::example[안장에서 (2)의 식으로 다시 계산하기]
[[christoffel-symbols|크리스토펠 기호]]의 예시 '안장 (p₁, p₂, p₁p₂) 의 크리스토펠 기호'에서 이계 편도함수를 직접 펼쳐 얻은 값을 (2)로 다시 얻어 보자. $\mathbf{x}(p) = (p_1,\ p_2,\ p_1p_2)$에서 $\partial_1 \mathbf{x}(p) = (1, 0, p_2)$, $\partial_2 \mathbf{x}(p) = (0, 1, p_1)$이므로
$$
\begin{aligned}
E &= 1 + p_2^2, \quad F = p_1p_2, \\
G &= 1 + p_1^2, \\
\Delta &= 1 + p_1^2 + p_2^2
\end{aligned}
$$
이고, 편도함수는 $\partial_1 E = 0$, $\partial_2 E = 2p_2$, $\partial_1 F = p_2$, $\partial_2 F = p_1$, $\partial_1 G = 2p_1$, $\partial_2 G = 0$이다. (2)에 넣으면
$$
\begin{aligned}
\Gamma^1_{11} &= \frac{0 - 2p_1p_2^2 + 2p_1p_2^2}{2\Delta} = 0, \\
\Gamma^1_{12} &= \frac{2p_2(1 + p_1^2) - 2p_1^2p_2}{2\Delta} \\
&= \frac{p_2}{\Delta}, \\
\Gamma^2_{12} &= \frac{2p_1(1 + p_2^2) - 2p_1p_2^2}{2\Delta} \\
&= \frac{p_1}{\Delta}
\end{aligned}
$$
이고, 같은 계산으로 $\Gamma^2_{11} = (2(1 + p_2^2)p_2 - 2(1 + p_2^2)p_2 - 0)/(2\Delta) = 0$, $\Gamma^1_{22} = (2(1 + p_1^2)p_1 - 2(1 + p_1^2)p_1 - 0)/(2\Delta) = 0$, $\Gamma^2_{22} = (0 - 2p_1^2p_2 + 2p_1^2p_2)/(2\Delta) = 0$이다. 직접 펼친 값과 같다.
:::

:::example[회전 원환면의 크리스토펠 기호]
$0 < r < R$이고 $\alpha(t) = (R + r\cos t,\ r\sin t)$라 하자. $\mathbf{x}_\alpha$는 [[surface-of-revolution|회전면]]의 (5)의 (iv)의 회전 원환면이다. $\alpha_1(t) = R + r\cos t \ge R - r > 0$이고 $\alpha'(t) = (-r\sin t,\ r\cos t)$, $\alpha''(t) = (-r\cos t,\ -r\sin t)$이므로 $\lVert \alpha'(t) \rVert^2 = r^2$, $\langle \alpha'(t), \alpha''(t) \rangle = r^2\sin t\cos t - r^2\cos t\sin t = 0$이다. (5)에 의해 $p \in \mathbb{R}^2$에서
$$
\begin{aligned}
&\Gamma^{\mathbf{x}_\alpha,1}_{11}(p) = 0, \\
&\Gamma^{\mathbf{x}_\alpha,2}_{12}(p) = \frac{-r\sin p_1}{R + r\cos p_1}, \\
&\Gamma^{\mathbf{x}_\alpha,1}_{22}(p) \\
&= \frac{(R + r\cos p_1)\sin p_1}{r}
\end{aligned}
$$
이고 나머지는 $0$이다. 바깥쪽 적도 $p_1 = 0$과 안쪽 적도 $p_1 = \pi$에서는 $\sin p_1 = 0$이라 모든 크리스토펠 기호가 $0$입니다.
:::

:::counterexample[평면과 원기둥: 같은 E, F, G 와 다른 N]
(3)은 제1 기본 형식이 같으면 크리스토펠 기호가 같다는 것이고, 제2 기본 형식까지 같다는 것은 아니다. 평면 $\mathbf{x}(p) = (p_1, p_2, 0)$과 반지름 $1$인 원기둥 $\tilde{\mathbf{x}}(p) = (\cos p_2,\ \sin p_2,\ p_1)$을 보자. $\partial_1 \mathbf{x}(p) = (1, 0, 0)$, $\partial_2 \mathbf{x}(p) = (0, 1, 0)$이고, [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (5)에 $r = 1$을 넣으면 $\partial_1 \tilde{\mathbf{x}}(p) = (0, 0, 1)$, $\partial_2 \tilde{\mathbf{x}}(p) = (-\sin p_2,\ \cos p_2,\ 0)$이다. 둘 다 모든 $p$에서 $E = G = 1$, $F = 0$이므로 (3)에 의해 크리스토펠 기호가 같고, (2)에서 $E$, $F$, $G$의 편도함수가 모두 $0$이므로 둘 다 모두 $0$이다. 그러나 평면은 이계 편도함수가 모두 $0_{\mathbb{R}^3}$이라 $N_{\mathbf{x}} = 0$이고, 원기둥은 크리스토펠 기호의 예시 '원기둥의 크리스토펠 기호'에서처럼 $N_{\tilde{\mathbf{x}}} = 1$이다.
:::

## 확인 질문

:::check[E, F, G 가 모두 상수인 매개화의 크리스토펠 기호는?]
모두 $0$이다. 상수함수의 편도함수는 $0$이므로 (2)의 여섯 식의 분자가 모두 $0$이다.
:::

:::check[직교 매개화에서 ∂₂E 가 늘 0 이면 0 이 되는 크리스토펠 기호는?]
$\Gamma^{\mathbf{x},2}_{11}$과 $\Gamma^{\mathbf{x},1}_{12}$(그리고 그와 같은 $\Gamma^{\mathbf{x},1}_{21}$)이다. (4)에서 이 둘의 분자가 $\partial_2 E$이다. 나머지는 $E$의 $p_1$ 방향 변화나 $G$의 변화에 따라 $0$이 아닐 수 있다. 회전면이 그런 예이다.
:::
