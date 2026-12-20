---
title: 제2 기본 형식
title_en: Second Fundamental Form
aliases: [제2 기본 형식, 둘째 기본 형식, second fundamental form, 이계 편도함수와 법벡터]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 𝐱 의 점 p 에서 이계 편도함수와 단위 법벡터의 내적 L, M, N 을 정의하고, 그것을 성분으로 하는 대칭행렬을 제2 기본 형식이라 한다. 단위 법벡터의 편도함수와 편도함수의 내적이 L, M, N 의 부호를 바꾼 것이라는 것, 이계 편도함수의 법선 쪽 성분이 L, M, N 이라는 것, 접벡터의 좌표로 쓴 쌍선형 꼴, 미분 횟수, 제한·강체 운동·수배에서의 꼴, 그래프와 평면의 제2 기본 형식을 진술한다."
requires: [real-function-space, transpose, derivatives-of-cosine-and-sine, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, inner-product-space, matrix, matrix-vector-product, self-adjoint-map, determinant, orthogonal-matrix, partial-derivative, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, hessian-matrix, rigid-motion-of-rn, cosine-and-sine, square-root-exists, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface]
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Proposition 2.1 의 증명, p.46; 둘째 기본 형식 II_P 와 ℓ, m, n, p.46–47; 2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, (†), p.57; 2.2 Exercises, 연습문제 3(c)와 5, p.53; 2.2 Example 4, p.48; 2.1 Example 5, p.39"
    checked: original
    note: "출처는 모양 연산자 S_P 를 먼저 정의하고 둘째 기본 형식을 II_P(U, V) = S_P(U)·V 로 둔 뒤(p.46), Proposition 2.1 의 증명에서처럼 ℓ = II_P(x_u, x_u) = −D_{x_u}n·x_u = x_uu·n, m = II_P(x_u, x_v) = x_uv·n = II_P(x_v, x_u), n = x_vv·n 을 적고 행렬 II_P 와 II_P(U, V) = ℓ(ac) + m(bc + ad) + n(bd) 를 적는다(p.46–47). 이 항목은 순서를 거꾸로 해 L_𝐱, M_𝐱, N_𝐱 를 이계 편도함수와 단위 법벡터의 내적으로 먼저 정의하고, 출처의 첫 등식들을 (3)으로, 마지막 식을 (5)로 진술한다. 출처의 ℓ, m, n 을 L_𝐱, M_𝐱, N_𝐱 로, 단위 법벡터 n 을 ν_𝐱 로 쓴다. Proposition 2.1 의 증명(p.46)은 n·x_v = 0 을 u 로 미분해 0 = n_u·x_v + n·x_vu 를 얻는다. 이것이 (3)의 계산이다. 출처는 같은 증명에서 'Symmetry is our first important application of the equality of mixed partial derivatives' 라고 적는다. (1)의 (ii)가 그 혼합 편도함수의 같음이다. 2.3 의 (†)(p.57)는 x_uu, x_uv, x_vv 를 x_u, x_v, n 의 일차결합으로 쓰고 n 의 계수가 ℓ, m, n 이라고 적는다. (4)는 그 법선 쪽 계수에 관한 부분이다. 출처는 매개화를 C³ 이고 단사로 가정하고(2.1 Definition, p.35), 이 항목은 두 번 연속미분가능만 가정하고 단사를 요구하지 않는다. 예시 '나선면의 제2 기본 형식'은 2.2절 연습문제 3(c)(p.53)가 같은 매개화 x(u, v) = (u cos v, u sin v, bv) 의 둘째 기본 형식을 계산하라는 것과 같은 계산이다. 출처는 같은 절 Example 4(p.48)에서 같은 나선면의 rulings 와 나선이 점근곡선이라고 적고, 연습문제 5(p.53)에서 그것을 계산으로 확인하게 한다. 나선면의 외적 (b sin v, −b cos v, u) 는 2.1절 Example 5(p.39)에도 있다."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, D Shape operator, 각주(fundamental forms), p.94, surfaces-curvature.tex:193–202; 10.4 Theorem, p.94–95, surfaces-curvature.tex:218–280; A Tangent-normal coordinates, p.91, surfaces-curvature.tex:8–73; 11 Curves in a surface, B Euler's formula, 11.9 Exercise, p.101, surfaces-curvature.tex:638–642"
    checked: original
    note: "출처는 모양 연산자를 정의하는 자리의 각주에서 접평면 위의 쌍선형형식 II(v, w) = ⟨Shape v, w⟩ 를 second fundamental form 이라 부르고, 'Historically, these forms were introduced before the shape operator, but we will not touch them' 이라고 적는다. 10.4 Theorem 은 매끄러운 사상 s 에서 ⟨Shape(s_u), s_u⟩ = ⟨s_uu, ν⟩, ⟨Shape(s_v), s_u⟩ = ⟨s_uv, ν⟩ 등을 진술하고, 증명은 ⟨ν, s_u⟩ ≡ 0, ⟨ν, s_v⟩ ≡ 0 을 편미분해 ⟨ν_u, s_u⟩ + ⟨ν, s_uu⟩ = 0 등의 네 식을 얻는다. (3)은 이 네 식이다. A 절의 ℓ, m, n 은 접평면이 수평이고 원점을 지나는 그래프 z = f(x, y) 의 원점에서의 헤세 행렬의 성분이다. (7)의 (i)에서 ∂₁h(p) = ∂₂h(p) = 0 이면 앞의 계수가 1 이 되어 𝐈𝐈_𝐱(p) 가 그 헤세 행렬과 같다. 예시 '그래프 h(p) = p₁² + 2p₂² 의 세 점'의 원점이 그런 점이다. 예시 '나선면의 제2 기본 형식'의 나선면은 11.9 Exercise 가 매개화 s(u, v) = (u·sin v, u·cos v, v) 로 극소곡면임을 보이라고 하는 곡면이다."
  - ref: teo-brioschi-formula
    loc: "2 Classical Theory of Surfaces, 좌표 조각, p.2, Brioschi_Formula_for_Gaussian_Curvature.tex:76; (2.3), p.2, Brioschi_Formula_for_Gaussian_Curvature.tex:94–97; Q_II 와 F_II, p.2–3, Brioschi_Formula_for_Gaussian_Curvature.tex:98–100; L = −⟨σ_u, N_u⟩ 등, p.3, Brioschi_Formula_for_Gaussian_Curvature.tex:117–119"
    checked: original
    note: "출처는 좌표 조각 σ 에 대하여 식 (2.3)에서 L = ⟨σ_uu, N⟩, M = ⟨σ_uv, N⟩, N = ⟨σ_vv, N⟩ 으로 직접 정의하고, 둘째 기본 형식의 이차형식 Q_II(ασ_u + βσ_v) = Lα² + 2Mαβ + Nβ² 과 대칭행렬 F_II 를 적는다. 이 항목의 정의와 같은 길이다. 이어서 σ_u, σ_v 가 N 에 수직이라는 것으로 L = −⟨σ_u, N_u⟩, M = −⟨σ_u, N_v⟩ = −⟨σ_v, N_u⟩, N = −⟨σ_v, N_v⟩ 를 적는다. (3)이 이 식들이다. 출처의 좌표 조각은 매끄러운 단사 사상이다."
proof: full
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 것이다. 사상 $U \to \mathbb{R}^3$의 편도함수와 성분 함수는 [[partial-derivative|편도함수와 방향 미분계수]], $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]], 실숫값 함수의 이계 편도함수 $\partial_m \partial_\ell g(p)$는 [[second-partial-derivatives|이계 편도함수]], 헤세 행렬 $\operatorname{Hess} g(p)$는 [[hessian-matrix|헤세 행렬]]의 것이다. 행렬과 그 성분은 [[matrix|행렬]], 행렬과 벡터의 곱 $Ah$는 [[matrix-vector-product|행렬과 벡터의 곱]], 대칭행렬은 [[self-adjoint-map|자기수반사상]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이다.

**사상의 이계 편도함수.** $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 사상이고 $\ell, m \in \{1, 2\}$라 하자. $k$번 연속미분가능한 함수의 (2)의 (i)과 (1)의 (ii)에 의해 사상 $\partial_\ell \mathbf{x} : U \to \mathbb{R}^3$은 연속미분가능하므로, [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 모든 $p \in U$에서 그 $m$번째 편도함수 $\partial_m(\partial_\ell \mathbf{x})(p) \in \mathbb{R}^3$이 있다. 이것을 $\partial_m \partial_\ell \mathbf{x}(p)$로 쓰고 $\mathbf{x}$의 $p$에서의 **이계 편도함수**라 한다. 실숫값 함수에서처럼 먼저 $\ell$번째 변수로, 다음에 $m$번째 변수로 편미분한 것이다. $p$에서의 값이 $\partial_m \partial_\ell \mathbf{x}(p)$인 사상 $\partial_m \partial_\ell \mathbf{x} : U \to \mathbb{R}^3$도 생각한다.

**제2 기본 형식.** $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고 $p \in U$라 하자. 세 실수
$$
\begin{aligned}
L_{\mathbf{x}}(p) &= \langle \partial_1 \partial_1 \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle, \\
M_{\mathbf{x}}(p) &= \langle \partial_2 \partial_1 \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle, \\
N_{\mathbf{x}}(p) &= \langle \partial_2 \partial_2 \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle
\end{aligned}
$$
를 $\mathbf{x}$의 $p$에서의 **제2 기본 형식의 성분**이라 하고, $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$ 성분이 차례로 $L_{\mathbf{x}}(p)$, $M_{\mathbf{x}}(p)$, $M_{\mathbf{x}}(p)$, $N_{\mathbf{x}}(p)$인 $2 \times 2$ 행렬
$$
\mathbf{II}_{\mathbf{x}}(p) = \begin{pmatrix} L_{\mathbf{x}}(p) & M_{\mathbf{x}}(p) \\ M_{\mathbf{x}}(p) & N_{\mathbf{x}}(p) \end{pmatrix}
$$
을 $\mathbf{x}$의 $p$에서의 **제2 기본 형식**(second fundamental form)이라 한다. $p$에서의 값이 $L_{\mathbf{x}}(p)$인 함수 $L_{\mathbf{x}} : U \to \mathbb{R}$도 생각하고, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$도 같다. 아래 (5)에서처럼 $h, k \in \mathbb{R}^2$에 대한 $\langle \mathbf{II}_{\mathbf{x}}(p)h, k \rangle$는 접벡터 $h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$와 $k_1 \partial_1 \mathbf{x}(p) + k_2 \partial_2 \mathbf{x}(p)$의 쌍선형 꼴로 읽는다.

다음이 성립한다.

1. (사상의 이계 편도함수) $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 사상이고(정칙이 아니어도 된다) $\ell, m \in \{1, 2\}$, $p \in U$라 하자.
   - (i) $i \in \{1, 2, 3\}$이면 성분 함수 $\mathbf{x}_i$의 이계 편도함수 $\partial_m \partial_\ell \mathbf{x}_i(p)$가 있고, 그것은 $\partial_m \partial_\ell \mathbf{x}(p)$의 $i$번째 성분이다.
   - (ii) $\partial_2 \partial_1 \mathbf{x}(p) = \partial_1 \partial_2 \mathbf{x}(p)$이다.
   - (iii) $k \ge 2$인 정수 $k$에서 $\mathbf{x}$가 $k$번 연속미분가능하면 사상 $\partial_m \partial_\ell \mathbf{x} : U \to \mathbb{R}^3$은 $k - 2$번 연속미분가능하다. 특히 연속이다.

   아래 (2)–(7)에서 $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이고 $p \in U$이다.
2. (대칭과 미분 횟수) $M_{\mathbf{x}}(p) = \langle \partial_1 \partial_2 \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle$이고, $\mathbf{II}_{\mathbf{x}}(p)$는 대칭행렬이다. 따라서 $i, j \in \{1, 2\}$에서 $\mathbf{II}_{\mathbf{x}}(p)$의 $(i, j)$ 성분은 $\langle \partial_i \partial_j \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle$이다. $k \ge 2$인 정수 $k$에서 $\mathbf{x}$가 $k$번 연속미분가능하면 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$는 $k - 2$번 연속미분가능하다. 특히 연속이다.
3. (단위 법벡터의 편도함수) $i, j \in \{1, 2\}$이면
   $$
   \begin{aligned}
   &\langle \partial_i \nu_{\mathbf{x}}(p), \partial_j \mathbf{x}(p) \rangle \\
   &\quad = -\langle \nu_{\mathbf{x}}(p), \partial_i \partial_j \mathbf{x}(p) \rangle
   \end{aligned}
   $$
   이다. 곧 $\langle \partial_i \nu_{\mathbf{x}}(p), \partial_j \mathbf{x}(p) \rangle$는 $\mathbf{II}_{\mathbf{x}}(p)$의 $(i, j)$ 성분에 $-1$을 곱한 것이고,
   $$
   \begin{aligned}
   \langle \partial_1 \nu_{\mathbf{x}}(p), \partial_1 \mathbf{x}(p) \rangle &= -L_{\mathbf{x}}(p), \\
   \langle \partial_1 \nu_{\mathbf{x}}(p), \partial_2 \mathbf{x}(p) \rangle &= -M_{\mathbf{x}}(p), \\
   \langle \partial_2 \nu_{\mathbf{x}}(p), \partial_1 \mathbf{x}(p) \rangle &= -M_{\mathbf{x}}(p), \\
   \langle \partial_2 \nu_{\mathbf{x}}(p), \partial_2 \mathbf{x}(p) \rangle &= -N_{\mathbf{x}}(p)
   \end{aligned}
   $$
   이다. 여기서 $\partial_i \nu_{\mathbf{x}}(p)$는 단위 법벡터의 (3)의 (ii)에 의해 있다.
4. (법선 쪽 성분) $i, j \in \{1, 2\}$이고 $c$가 $\mathbf{II}_{\mathbf{x}}(p)$의 $(i, j)$ 성분이면 $\partial_i \partial_j \mathbf{x}(p) - c\,\nu_{\mathbf{x}}(p) \in T_p\mathbf{x}$이다. 또 $w \in T_p\mathbf{x}$와 실수 $c'$이 $\partial_i \partial_j \mathbf{x}(p) = w + c'\nu_{\mathbf{x}}(p)$를 만족하면 $c' = c$이다.
5. (접벡터의 쌍선형 꼴) $h = (h_1, h_2)$, $k = (k_1, k_2) \in \mathbb{R}^2$이고 $v = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$, $w = k_1 \partial_1 \mathbf{x}(p) + k_2 \partial_2 \mathbf{x}(p)$라 하자. $L$, $M$, $N$을 $L_{\mathbf{x}}(p)$, $M_{\mathbf{x}}(p)$, $N_{\mathbf{x}}(p)$로 두면
   $$
   \begin{aligned}
   &\langle \mathbf{II}_{\mathbf{x}}(p)h, k \rangle \\
   &= L h_1 k_1 + M(h_1 k_2 + h_2 k_1) \\
   &\quad + N h_2 k_2 \\
   &= -\langle h_1 \partial_1 \nu_{\mathbf{x}}(p) \\
   &\qquad + h_2 \partial_2 \nu_{\mathbf{x}}(p), w \rangle
   \end{aligned}
   $$
   이고 $\langle \mathbf{II}_{\mathbf{x}}(p)h, k \rangle = \langle \mathbf{II}_{\mathbf{x}}(p)k, h \rangle$이다. 특히 $\langle \mathbf{II}_{\mathbf{x}}(p)h, h \rangle = L h_1^2 + 2M h_1 h_2 + N h_2^2$이다.
6. (제한, 강체 운동, 수배) $\mathbf{x}|_V$, $f \circ \mathbf{x}$, $a\mathbf{x} + b$는 정칙 매개 곡면의 (3)의 사상이고 $k = 2$로 둔 것이다.
   - (i) $V \subseteq U$가 열린집합이고 $q \in V$이면 $\ell, m \in \{1, 2\}$에서 $\partial_m \partial_\ell (\mathbf{x}|_V)(q) = \partial_m \partial_\ell \mathbf{x}(q)$이고 $\mathbf{II}_{\mathbf{x}|_V}(q) = \mathbf{II}_{\mathbf{x}}(q)$이다.
   - (ii) $f$가 $\mathbb{R}^3$의 강체 운동이고 모든 $y$에서 $f(y) = Qy + c$이면 $\partial_m \partial_\ell (f \circ \mathbf{x})(p) = Q\,\partial_m \partial_\ell \mathbf{x}(p)$이고 $\mathbf{II}_{f \circ \mathbf{x}}(p) = (\det Q)\,\mathbf{II}_{\mathbf{x}}(p)$이다.
   - (iii) $a$가 $0$이 아닌 실수이고 $b \in \mathbb{R}^3$이면 $\partial_m \partial_\ell (a\mathbf{x} + b)(p) = a\,\partial_m \partial_\ell \mathbf{x}(p)$이고 $\mathbf{II}_{a\mathbf{x} + b}(p) = a\,\mathbf{II}_{\mathbf{x}}(p)$이다.
7. (예) [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 사상들에 대하여 다음이 성립한다.
   - (i) $W$가 $\mathbb{R}^2$의 열린집합이고 $h : W \to \mathbb{R}$가 $2$번 연속미분가능하며 $\mathbf{x}$가 $h$의 그래프 매개화(매개 곡면의 예의 (1))라 하자. $p \in W$에서 $\ell, m \in \{1, 2\}$이면 $\partial_m \partial_\ell \mathbf{x}(p) = (0,\ 0,\ \partial_m \partial_\ell h(p))$이고, $s = \sqrt{1 + \partial_1 h(p)^2 + \partial_2 h(p)^2}$로 두면
     $$
     \mathbf{II}_{\mathbf{x}}(p) = s^{-1} \operatorname{Hess} h(p)
     $$
     이다. 특히 $\partial_1 h(p) = \partial_2 h(p) = 0$이면 $\mathbf{II}_{\mathbf{x}}(p) = \operatorname{Hess} h(p)$이다.
   - (ii) 매개 곡면의 예의 (2)의 평면 $\mathbf{x}$에서 모든 $p \in \mathbb{R}^2$와 $\ell, m$에 대하여 $\partial_m \partial_\ell \mathbf{x}(p) = 0_{\mathbb{R}^3}$이고 $\mathbf{II}_{\mathbf{x}}(p)$는 $2 \times 2$ 영행렬이다.
:::

:::english
Let $U$ be an open subset of $\mathbb{R}^2$. If $\mathbf{x} : U \to \mathbb{R}^3$ is $2$ times continuously differentiable and $\ell, m \in \{1, 2\}$, then $\partial_\ell \mathbf{x}$ is continuously differentiable, and the **second-order partial derivative** $\partial_m \partial_\ell \mathbf{x}(p) = \partial_m(\partial_\ell \mathbf{x})(p) \in \mathbb{R}^3$ exists for every $p \in U$; we also consider the map $\partial_m \partial_\ell \mathbf{x} : U \to \mathbb{R}^3$. If $\mathbf{x}$ is a $2$ times continuously differentiable regular parametrized surface and $p \in U$, the **components of the second fundamental form** are $L_{\mathbf{x}}(p) = \langle \partial_1 \partial_1 \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle$, $M_{\mathbf{x}}(p) = \langle \partial_2 \partial_1 \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle$, $N_{\mathbf{x}}(p) = \langle \partial_2 \partial_2 \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle$, and the **second fundamental form** of $\mathbf{x}$ at $p$ is the $2 \times 2$ matrix $\mathbf{II}_{\mathbf{x}}(p)$ with entries $L_{\mathbf{x}}(p), M_{\mathbf{x}}(p); M_{\mathbf{x}}(p), N_{\mathbf{x}}(p)$. We also consider the functions $L_{\mathbf{x}}, M_{\mathbf{x}}, N_{\mathbf{x}} : U \to \mathbb{R}$, and read $\langle \mathbf{II}_{\mathbf{x}}(p)h, k \rangle$ for $h, k \in \mathbb{R}^2$ as a bilinear form in the tangent vectors $h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$ and $k_1 \partial_1 \mathbf{x}(p) + k_2 \partial_2 \mathbf{x}(p)$, as in (5).

1. (Second partials of maps) Let $\mathbf{x}$ be $2$ times continuously differentiable (not necessarily regular), $\ell, m \in \{1, 2\}$, $p \in U$. (i) For $i \in \{1, 2, 3\}$, $\partial_m \partial_\ell \mathbf{x}_i(p)$ exists and is the $i$-th component of $\partial_m \partial_\ell \mathbf{x}(p)$. (ii) $\partial_2 \partial_1 \mathbf{x}(p) = \partial_1 \partial_2 \mathbf{x}(p)$. (iii) If $k \ge 2$ and $\mathbf{x}$ is $k$ times continuously differentiable, then $\partial_m \partial_\ell \mathbf{x}$ is $k - 2$ times continuously differentiable; in particular it is continuous.

   In (2)–(7), $\mathbf{x}$ is a $2$ times continuously differentiable regular parametrized surface and $p \in U$.
2. (Symmetry and differentiability) $M_{\mathbf{x}}(p) = \langle \partial_1 \partial_2 \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle$ and $\mathbf{II}_{\mathbf{x}}(p)$ is symmetric; hence its $(i, j)$ entry is $\langle \partial_i \partial_j \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle$. If $k \ge 2$ and $\mathbf{x}$ is $k$ times continuously differentiable, then $L_{\mathbf{x}}, M_{\mathbf{x}}, N_{\mathbf{x}}$ are $k - 2$ times continuously differentiable; in particular continuous.
3. (Partial derivatives of the unit normal) For $i, j \in \{1, 2\}$, $\langle \partial_i \nu_{\mathbf{x}}(p), \partial_j \mathbf{x}(p) \rangle = -\langle \nu_{\mathbf{x}}(p), \partial_i \partial_j \mathbf{x}(p) \rangle$, i.e. it is $-1$ times the $(i, j)$ entry of $\mathbf{II}_{\mathbf{x}}(p)$: the four values are $-L_{\mathbf{x}}(p)$, $-M_{\mathbf{x}}(p)$, $-M_{\mathbf{x}}(p)$, $-N_{\mathbf{x}}(p)$. Here $\partial_i \nu_{\mathbf{x}}(p)$ exists by (3)(ii) of the unit normal.
4. (Normal component) If $c$ is the $(i, j)$ entry of $\mathbf{II}_{\mathbf{x}}(p)$, then $\partial_i \partial_j \mathbf{x}(p) - c\,\nu_{\mathbf{x}}(p) \in T_p\mathbf{x}$; and if $\partial_i \partial_j \mathbf{x}(p) = w + c'\nu_{\mathbf{x}}(p)$ with $w \in T_p\mathbf{x}$ and $c'$ real, then $c' = c$.
5. (Bilinear form on tangent vectors) For $h, k \in \mathbb{R}^2$, $v = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$, $w = k_1 \partial_1 \mathbf{x}(p) + k_2 \partial_2 \mathbf{x}(p)$, writing $L, M, N$ for the values at $p$,
   $$
   \begin{aligned}
   &\langle \mathbf{II}_{\mathbf{x}}(p)h, k \rangle \\
   &= L h_1 k_1 + M(h_1 k_2 + h_2 k_1) \\
   &\quad + N h_2 k_2 \\
   &= -\langle h_1 \partial_1 \nu_{\mathbf{x}}(p) \\
   &\qquad + h_2 \partial_2 \nu_{\mathbf{x}}(p), w \rangle,
   \end{aligned}
   $$
   and $\langle \mathbf{II}_{\mathbf{x}}(p)h, k \rangle = \langle \mathbf{II}_{\mathbf{x}}(p)k, h \rangle$. In particular $\langle \mathbf{II}_{\mathbf{x}}(p)h, h \rangle = L h_1^2 + 2M h_1 h_2 + N h_2^2$.
6. (Restriction, rigid motions, multiples) With $k = 2$: (i) for open $V \subseteq U$ and $q \in V$, $\partial_m \partial_\ell (\mathbf{x}|_V)(q) = \partial_m \partial_\ell \mathbf{x}(q)$ and $\mathbf{II}_{\mathbf{x}|_V}(q) = \mathbf{II}_{\mathbf{x}}(q)$; (ii) for a rigid motion $f(y) = Qy + c$, $\partial_m \partial_\ell (f \circ \mathbf{x})(p) = Q\,\partial_m \partial_\ell \mathbf{x}(p)$ and $\mathbf{II}_{f \circ \mathbf{x}}(p) = (\det Q)\,\mathbf{II}_{\mathbf{x}}(p)$; (iii) for real $a \ne 0$ and $b \in \mathbb{R}^3$, $\partial_m \partial_\ell (a\mathbf{x} + b)(p) = a\,\partial_m \partial_\ell \mathbf{x}(p)$ and $\mathbf{II}_{a\mathbf{x} + b}(p) = a\,\mathbf{II}_{\mathbf{x}}(p)$.
7. (Examples) (i) For the graph parametrization of a $2$ times continuously differentiable $h : W \to \mathbb{R}$, $\partial_m \partial_\ell \mathbf{x}(p) = (0, 0, \partial_m \partial_\ell h(p))$ and $\mathbf{II}_{\mathbf{x}}(p) = s^{-1} \operatorname{Hess} h(p)$ with $s = \sqrt{1 + \partial_1 h(p)^2 + \partial_2 h(p)^2}$; in particular $\mathbf{II}_{\mathbf{x}}(p) = \operatorname{Hess} h(p)$ if $\partial_1 h(p) = \partial_2 h(p) = 0$. (ii) For the plane, all second partials vanish and $\mathbf{II}_{\mathbf{x}}(p)$ is the zero matrix.
:::

## 직관

단위 법벡터는 곡면에 꽂힌 바늘이고, 곡면이 평평하면 바늘은 움직이지 않습니다. 곡면이 휘는 정도를 재는 한 가지 방법은 매개변수를 움직일 때 곡면 위의 점이 접평면에서 얼마나 떨어져 나가는지를 보는 것입니다. 점의 가속도, 곧 이계 편도함수를 바늘 방향으로 잰 것이 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$입니다. 접평면 방향의 가속도는 곡면이 휘지 않아도 생깁니다. 평면 위에서도 매개변수를 휘어진 꼴로 잡으면 점이 가속하기 때문입니다. 그래서 바늘 방향의 성분만 남깁니다((4)).

같은 수를 바늘이 기우는 정도로도 잴 수 있습니다((3)). 바늘은 늘 접평면과 수직이므로, 매개변수를 움직일 때 바늘이 한 접벡터 쪽으로 기우는 정도는 점이 그 반대쪽으로 바늘 방향으로 떨어져 나가는 정도와 같습니다. "수직"이라는 등식 $\langle \nu_{\mathbf{x}}, \partial_j \mathbf{x} \rangle = 0$을 한 번 미분한 것이 이 관계입니다. 다음 항목들의 모양 연산자는 이 두 번째 얼굴에서 나옵니다.

$\mathbf{II}_{\mathbf{x}}(p)$가 대칭인 것은 혼합 편도함수의 순서를 바꿔도 된다는 것((1)의 (ii)) 때문이고, 그래서 $\mathbf{x}$에 두 번 연속미분가능함을 요구합니다. 바늘의 방향을 고르는 것이 매개화이므로, 매개화가 바늘을 뒤집으면 $\mathbf{II}_{\mathbf{x}}$의 부호도 바뀝니다. 고유하지 않은 강체 운동에서 $\det Q = -1$이 붙는 것((6)의 (ii))이 그 한 경우입니다.

## 증명

:::idea
(1)은 사상의 편도함수가 성분마다의 편도함수라는 것과, 성분 함수에 혼합 편도함수의 대칭을 쓴 것이다. (3)은 상수 $0$인 함수 $\langle \nu_{\mathbf{x}}, \partial_j \mathbf{x} \rangle$를 $i$번째 변수로 편미분하고 곱의 규칙을 쓴 것이다. (4)는 $\nu_{\mathbf{x}}(p)$가 단위벡터이고 접평면이 그 직교 여공간이라는 것, (5)는 (3)을 쌍선형으로 넓힌 것이다.
:::

:::proof
**(1)** (i) 편도함수의 정의에 의해 모든 $q \in U$에서 $\partial_\ell \mathbf{x}(q)$의 $i$번째 성분은 $\partial_\ell \mathbf{x}_i(q)$이므로, 사상 $\partial_\ell \mathbf{x} : U \to \mathbb{R}^3$의 $i$번째 성분 함수는 함수 $\partial_\ell \mathbf{x}_i : U \to \mathbb{R}$이다. 다시 편도함수의 정의에 의해 $\partial_m(\partial_\ell \mathbf{x})(p)$의 $i$번째 성분은 그 성분 함수의 $m$번째 편도함수 $\partial_m(\partial_\ell \mathbf{x}_i)(p)$이고, 위의 정의에서 그것이 있다. $U$의 모든 점에서 $\partial_\ell \mathbf{x}_i$가 있으므로, [[second-partial-derivatives|이계 편도함수]]의 정의에서 $V = U$로 두면 이것은 $\partial_m \partial_\ell \mathbf{x}_i(p)$이다.

(ii) $k$번 연속미분가능한 함수의 정의에 의해 $\mathbf{x}$의 성분 함수 $\mathbf{x}_i$는 $2$번 연속미분가능하고, 그 (1)의 (iii)에 의해 두 번 연속미분가능하다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $\partial_2 \partial_1 \mathbf{x}_i(p) = \partial_1 \partial_2 \mathbf{x}_i(p)$이고, (i)에 의해 두 벡터의 $i$번째 성분이 같다. $i = 1, 2, 3$에서 성분이 모두 같으므로 두 벡터는 같다.

(iii) $k$번 연속미분가능한 함수의 (2)의 (i)에 의해 $\partial_\ell \mathbf{x}$는 $k - 1$번 연속미분가능하고, $k - 1 = (k - 2) + 1$이므로 같은 (2)의 (i)을 한 번 더 쓰면 $\partial_m(\partial_\ell \mathbf{x})$는 $k - 2$번 연속미분가능하다. 같은 항목의 (2)의 (iii)에 의해 연속이다.

아래에서 $\mathbf{x}$는 $2$번 연속미분가능한 정칙 매개 곡면이고, $\nu = \nu_{\mathbf{x}}$로 줄여 쓴다. 단위 법벡터의 (3)의 (i)에 의해 $\nu$는 연속미분가능하므로 연속미분가능한 사상의 (1)에 의해 모든 점에서 $\partial_i \nu$와 그 성분 $\partial_i \nu_r$($r \in \{1, 2, 3\}$)이 있다.

**(2)** (1)의 (ii)에 의해 $M_{\mathbf{x}}(p) = \langle \partial_2 \partial_1 \mathbf{x}(p), \nu(p) \rangle = \langle \partial_1 \partial_2 \mathbf{x}(p), \nu(p) \rangle$이다. $\mathbf{II}_{\mathbf{x}}(p)$의 $(1, 2)$ 성분과 $(2, 1)$ 성분은 모두 $M_{\mathbf{x}}(p)$이므로 전치행렬이 자신과 같고, 대칭행렬이다. $(1, 1)$, $(2, 2)$ 성분은 정의 그대로 $\langle \partial_1 \partial_1 \mathbf{x}(p), \nu(p) \rangle$, $\langle \partial_2 \partial_2 \mathbf{x}(p), \nu(p) \rangle$이고, $(1, 2)$, $(2, 1)$ 성분은 방금 본 두 꼴이므로 모든 $(i, j)$에서 $(i, j)$ 성분은 $\langle \partial_i \partial_j \mathbf{x}(p), \nu(p) \rangle$이다.

미분 횟수: $\mathbf{x}$가 $k$번 연속미분가능하면($k \ge 2$) 단위 법벡터의 (3)의 (i)에 의해 $\nu$는 $k - 1$번, 따라서 $k$번 연속미분가능한 함수의 (2)의 (ii)에 의해 $k - 2$번 연속미분가능하고, (1)의 (iii)에 의해 $\partial_m \partial_\ell \mathbf{x}$도 $k - 2$번 연속미분가능하다. 정의에 의해 두 사상의 성분 함수가 모두 $k - 2$번 연속미분가능하다. $L_{\mathbf{x}}$의 $q$에서의 값은 $(\partial_1 \partial_1 \mathbf{x})_1(q)\nu_1(q) + (\partial_1 \partial_1 \mathbf{x})_2(q)\nu_2(q) + (\partial_1 \partial_1 \mathbf{x})_3(q)\nu_3(q)$이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)의 곱과 합에 의해 $L_{\mathbf{x}}$는 $k - 2$번 연속미분가능하다. $M_{\mathbf{x}}$, $N_{\mathbf{x}}$도 같다. $k$번 연속미분가능한 함수의 (2)의 (iii)에 의해 연속이다.

**(3)** $j \in \{1, 2\}$이고 $q \in U$에서의 값이
$$
g(q) = \langle \nu(q), \partial_j \mathbf{x}(q) \rangle
$$
인 함수 $g : U \to \mathbb{R}$를 생각하자. 단위 법벡터의 (1)에 의해 모든 $q$에서 $g(q) = 0$이므로, [[partial-derivative|편도함수와 방향 미분계수]]의 (6)의 (i)에 의해 $\partial_i g(p) = 0$이다. 한편 표준내적의 정의에 의해 $g(q) = \nu_1(q)(\partial_j \mathbf{x})_1(q) + \nu_2(q)(\partial_j \mathbf{x})_2(q) + \nu_3(q)(\partial_j \mathbf{x})_3(q)$이다. 각 $r \in \{1, 2, 3\}$에서 $\partial_i \nu_r(p)$가 있고, (1)의 (i)에 의해 $(\partial_j \mathbf{x})_r$의 $i$번째 편도함수가 $p$에서 있으며 그 값은 $\partial_i \partial_j \mathbf{x}(p)$의 $r$번째 성분이다. 편도함수의 (5)의 곱과 합의 규칙에 의해
$$
\begin{aligned}
0 = \partial_i g(p) &= \langle \partial_i \nu(p), \partial_j \mathbf{x}(p) \rangle \\
&\quad + \langle \nu(p), \partial_i \partial_j \mathbf{x}(p) \rangle
\end{aligned}
$$
이다. 이것이 첫 등식이다. (2)에 의해 $\langle \nu(p), \partial_i \partial_j \mathbf{x}(p) \rangle$는 $\mathbf{II}_{\mathbf{x}}(p)$의 $(i, j)$ 성분이므로, $(i, j)$에 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$를 넣으면 네 줄을 얻는다.

**(4)** $t = \partial_i \partial_j \mathbf{x}(p) - c\,\nu(p)$로 두자. [[inner-product-space|내적공간]]의 (1)과 단위 법벡터의 (1)의 $\langle \nu(p), \nu(p) \rangle = \lVert \nu(p) \rVert^2 = 1$에 의해
$$
\begin{aligned}
\langle t, \nu(p) \rangle &= \langle \partial_i \partial_j \mathbf{x}(p), \nu(p) \rangle - c \\
&= c - c = 0
\end{aligned}
$$
이다. 여기서 (2)에 의해 $\langle \partial_i \partial_j \mathbf{x}(p), \nu(p) \rangle = c$이다. 따라서 $t \in \{\nu(p)\}^\perp$이고, 단위 법벡터의 (1)에 의해 이 집합은 $T_p\mathbf{x}$이다. 또 $\partial_i \partial_j \mathbf{x}(p) = w + c'\nu(p)$이고 $w \in T_p\mathbf{x}$이면, 같은 이유로 $\langle w, \nu(p) \rangle = 0$이므로 양변과 $\nu(p)$의 내적을 비교해 $c = 0 + c' \cdot 1 = c'$이다.

**(5)** [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 $\mathbf{II}_{\mathbf{x}}(p)h = (L h_1 + M h_2,\ M h_1 + N h_2)$이므로 표준내적의 정의에 의해 $\langle \mathbf{II}_{\mathbf{x}}(p)h, k \rangle = (L h_1 + M h_2)k_1 + (M h_1 + N h_2)k_2$이고, 이것을 정리하면 둘째 줄이다. 셋째 줄은 내적공간의 (3)의 (ii)로 두 일차결합의 내적을 펼친 것이다.
$$
\begin{aligned}
&-\langle h_1 \partial_1 \nu(p) + h_2 \partial_2 \nu(p), w \rangle \\
&= -\bigl(h_1 k_1 \langle \partial_1 \nu(p), \partial_1 \mathbf{x}(p) \rangle \\
&\qquad + h_1 k_2 \langle \partial_1 \nu(p), \partial_2 \mathbf{x}(p) \rangle \\
&\qquad + h_2 k_1 \langle \partial_2 \nu(p), \partial_1 \mathbf{x}(p) \rangle \\
&\qquad + h_2 k_2 \langle \partial_2 \nu(p), \partial_2 \mathbf{x}(p) \rangle\bigr)
\end{aligned}
$$
이고, (3)의 네 줄을 넣으면 $L h_1 k_1 + M h_1 k_2 + M h_2 k_1 + N h_2 k_2$가 되어 둘째 줄과 같다. 둘째 줄은 $h$와 $k$를 바꿔도 같으므로 $\langle \mathbf{II}_{\mathbf{x}}(p)h, k \rangle = \langle \mathbf{II}_{\mathbf{x}}(p)k, h \rangle$이고, $k = h$로 두면 마지막 식이다.

**(6)** 세 경우 모두 정칙 매개 곡면의 (3)에 의해 새 사상이 $2$번 연속미분가능한 정칙 매개 곡면이므로 $\mathbf{II}$가 정의된다.

(i) 정칙 매개 곡면의 (3)의 (i)에 의해 모든 $q \in V$에서 $\partial_\ell(\mathbf{x}|_V)(q) = \partial_\ell \mathbf{x}(q)$이므로 사상 $\partial_\ell(\mathbf{x}|_V)$는 $\partial_\ell \mathbf{x}$를 $V$로 제한한 것이다. 성분마다 편도함수의 (1)의 (iii)을 쓰면 $\partial_m \partial_\ell(\mathbf{x}|_V)(q) = \partial_m \partial_\ell \mathbf{x}(q)$이다. 단위 법벡터의 (4)의 (i)에 의해 $\nu_{\mathbf{x}|_V}(q) = \nu(q)$이므로 $L$, $M$, $N$이 같다.

(ii) 정칙 매개 곡면의 (3)의 (ii)는 $U$의 모든 점에서 성립하므로 모든 $q \in U$에서 $\partial_\ell(f \circ \mathbf{x})(q) = Q\,\partial_\ell \mathbf{x}(q)$이다. 이 사상의 $i$번째 성분 함수의 $q$에서의 값은 $Q_{i,1}(\partial_\ell \mathbf{x})_1(q) + Q_{i,2}(\partial_\ell \mathbf{x})_2(q) + Q_{i,3}(\partial_\ell \mathbf{x})_3(q)$이고, 편도함수의 (5)의 상수배와 합의 규칙과 (1)의 (i)에 의해 그 $m$번째 편도함수의 $p$에서의 값은 $Q\,\partial_m \partial_\ell \mathbf{x}(p)$의 $i$번째 성분이다. 따라서 $\partial_m \partial_\ell(f \circ \mathbf{x})(p) = Q\,\partial_m \partial_\ell \mathbf{x}(p)$이다. 단위 법벡터의 (4)의 (ii)에 의해 $\nu_{f \circ \mathbf{x}}(p) = (\det Q)\,Q\,\nu(p)$이므로, 내적공간의 (1)과 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (3)의 $\langle Qx, Qy \rangle = \langle x, y \rangle$에 의해
$$
\begin{aligned}
&\langle Q\,\partial_m \partial_\ell \mathbf{x}(p), (\det Q)\,Q\,\nu(p) \rangle \\
&\quad = (\det Q)\,\langle \partial_m \partial_\ell \mathbf{x}(p), \nu(p) \rangle
\end{aligned}
$$
이다. 네 성분이 모두 $\det Q$배가 되므로 $\mathbf{II}_{f \circ \mathbf{x}}(p) = (\det Q)\,\mathbf{II}_{\mathbf{x}}(p)$이다.

(iii) 정칙 매개 곡면의 (3)의 (iii)에 의해 모든 $q$에서 $\partial_\ell(a\mathbf{x} + b)(q) = a\,\partial_\ell \mathbf{x}(q)$이고, 편도함수의 (5)의 사상의 상수배 규칙에 의해 $\partial_m \partial_\ell(a\mathbf{x} + b)(p) = a\,\partial_m \partial_\ell \mathbf{x}(p)$이다. 단위 법벡터의 (4)의 (iii)에 의해 $\nu_{a\mathbf{x} + b}(p) = \nu(p)$이므로 네 성분이 모두 $a$배가 된다.

**(7)** (i) 매개 곡면의 예의 (1)에서 $k = 2$로 두면 $\mathbf{x}$는 $2$번 연속미분가능한 정칙 매개 곡면이고 모든 $q \in W$에서 $\partial_1 \mathbf{x}(q) = (1, 0, \partial_1 h(q))$, $\partial_2 \mathbf{x}(q) = (0, 1, \partial_2 h(q))$이다. 따라서 사상 $\partial_\ell \mathbf{x}$의 첫째, 둘째 성분 함수는 상수함수이고 편도함수의 (6)의 (i)에 의해 그 편도함수는 $0$이다. 셋째 성분 함수는 $\partial_\ell h : W \to \mathbb{R}$이고, $W$의 모든 점에서 $\partial_\ell h$가 있으므로 이계 편도함수의 정의($V = W$)에 의해 그 $m$번째 편도함수의 $p$에서의 값은 $\partial_m \partial_\ell h(p)$이다. 그래서 $\partial_m \partial_\ell \mathbf{x}(p) = (0, 0, \partial_m \partial_\ell h(p))$이다. 단위 법벡터의 (5)의 (i)에 의해 $\nu(p)$의 셋째 성분은 $s^{-1}$이므로 $\langle \partial_i \partial_j \mathbf{x}(p), \nu(p) \rangle = s^{-1} \partial_i \partial_j h(p)$이다. (2)에 의해 이것이 $\mathbf{II}_{\mathbf{x}}(p)$의 $(i, j)$ 성분이다. [[hessian-matrix|헤세 행렬]]의 정의에 의해 $\operatorname{Hess} h(p)$의 $(j, i)$ 성분은 $\partial_i \partial_j h(p)$이고, $h$는 $k$번 연속미분가능한 함수의 (1)의 (iii)에 의해 두 번 연속미분가능하므로 헤세 행렬의 (2)에 의해 $\operatorname{Hess} h(p)$는 대칭행렬이어서 그 $(i, j)$ 성분도 $\partial_i \partial_j h(p)$이다. 따라서 $\mathbf{II}_{\mathbf{x}}(p) = s^{-1} \operatorname{Hess} h(p)$이다. $\partial_1 h(p) = \partial_2 h(p) = 0$이면 $s = \sqrt{1} = 1$이다.

(ii) 매개 곡면의 예의 (2)에 의해 모든 $q$에서 $\partial_1 \mathbf{x}(q) = a$, $\partial_2 \mathbf{x}(q) = b$이므로 사상 $\partial_\ell \mathbf{x}$의 성분 함수는 모두 상수함수이고, 편도함수의 (6)의 (i)에 의해 $\partial_m \partial_\ell \mathbf{x}(p) = 0_{\mathbb{R}^3}$이다. 내적공간의 (2)에 의해 $L$, $M$, $N$은 모두 $0$이다.
:::

## 예시와 반례

:::example[나선면의 제2 기본 형식]
$b \ne 0$인 실수 $b$에 대하여 $\mathbf{x}(p) = (p_1 \cos p_2,\ p_1 \sin p_2,\ b p_2)$로 정한 나선면 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$([[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (7))을 보자. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)의 $\cos' = -\sin$, $\sin' = \cos$로 성분마다 편미분하면
$$
\begin{aligned}
\partial_1 \mathbf{x}(p) &= (\cos p_2,\ \sin p_2,\ 0), \\
\partial_2 \mathbf{x}(p) &= (-p_1 \sin p_2,\ p_1 \cos p_2,\ b)
\end{aligned}
$$
이고, 매개 곡면의 예의 (7)에 의해 두 벡터의 외적은 $(b \sin p_2,\ -b \cos p_2,\ p_1)$, 그 노름은 $w = \sqrt{b^2 + p_1^2}$이다. 그래서 $\nu_{\mathbf{x}}(p) = w^{-1}(b \sin p_2,\ -b \cos p_2,\ p_1)$이다. 한 번 더 편미분하면
$$
\begin{aligned}
\partial_1 \partial_1 \mathbf{x}(p) &= (0,\ 0,\ 0), \\
\partial_2 \partial_1 \mathbf{x}(p) &= (-\sin p_2,\ \cos p_2,\ 0), \\
\partial_2 \partial_2 \mathbf{x}(p) &= (-p_1 \cos p_2, \\
&\qquad -p_1 \sin p_2,\ 0)
\end{aligned}
$$
이다. 내적을 계산하면 $L_{\mathbf{x}}(p) = 0$, $M_{\mathbf{x}}(p) = w^{-1}(-b \sin^2 p_2 - b \cos^2 p_2) = -b/w$, $N_{\mathbf{x}}(p) = w^{-1}(-b p_1 \cos p_2 \sin p_2 + b p_1 \sin p_2 \cos p_2) = 0$이므로
$$
\mathbf{II}_{\mathbf{x}}(p) = \begin{pmatrix} 0 & -b/w \\ -b/w & 0 \end{pmatrix}
$$
이다. (3)을 확인해 보자. $w$는 $p_2$에 무관하므로 $\partial_2 \nu_{\mathbf{x}}(p) = w^{-1}(b \cos p_2,\ b \sin p_2,\ 0)$이고, $\langle \partial_2 \nu_{\mathbf{x}}(p), \partial_1 \mathbf{x}(p) \rangle = b/w = -M_{\mathbf{x}}(p)$, $\langle \partial_2 \nu_{\mathbf{x}}(p), \partial_2 \mathbf{x}(p) \rangle = 0 = -N_{\mathbf{x}}(p)$이다. (5)에 의해 $\langle \mathbf{II}_{\mathbf{x}}(p)h, h \rangle = -2b h_1 h_2 / w$이므로, $h = (1, 0)$이나 $h = (0, 1)$에서는 $0$이고 $h = (1, 1)$과 $h = (1, -1)$에서는 부호가 서로 반대이다.
:::

:::example[그래프 h(p) = p₁² + 2p₂² 의 세 점]
$h(p) = p_1^2 + 2p_2^2$으로 정한 $h : \mathbb{R}^2 \to \mathbb{R}$의 그래프 매개화 $\mathbf{x}$를 보자. $\partial_1 h(p) = 2p_1$, $\partial_2 h(p) = 4p_2$이고 이계 편도함수는 $\partial_1 \partial_1 h = 2$, $\partial_2 \partial_2 h = 4$, 혼합 편도함수는 $0$이므로 모든 $p$에서 $\operatorname{Hess} h(p)$는 대각성분이 $2$, $4$인 대각행렬이다. (7)의 (i)에서 $s = \sqrt{1 + 4p_1^2 + 16p_2^2}$이므로
$$
\mathbf{II}_{\mathbf{x}}(p) = \frac{1}{\sqrt{1 + 4p_1^2 + 16p_2^2}} \begin{pmatrix} 2 & 0 \\ 0 & 4 \end{pmatrix}
$$
이다. 원점에서는 $s = 1$이므로 $\mathbf{II}_{\mathbf{x}}(0, 0)$은 헤세 행렬 그대로이고, $(1, 0)$에서는 $s = \sqrt{5}$, $(0, 1)$에서는 $s = \sqrt{17}$이다. 헤세 행렬은 세 점에서 같지만 $(1, 0)$과 $(0, 1)$에서 제2 기본 형식은 원점에서의 것의 $1/\sqrt{5}$배, $1/\sqrt{17}$배이다. 바늘 $\nu_{\mathbf{x}}$가 위쪽에서 기울어지고, 이계 편도함수 $(0, 0, \partial_m \partial_\ell h)$의 바늘 쪽 성분이 그만큼 줄기 때문이다.
:::

:::counterexample[h(p) = p₁|p₁| 의 그래프에서는 p₁ = 0 인 점에서 ∂₁∂₁𝐱 가 없다]
$h(p) = p_1 |p_1|$로 정한 $h : \mathbb{R}^2 \to \mathbb{R}$는 $p_1 \ge 0$이면 $p_1^2$, $p_1 < 0$이면 $-p_1^2$이므로 $\partial_1 h(p) = 2|p_1|$, $\partial_2 h(p) = 0$이고, 두 편도함수가 연속이라 $h$는 연속미분가능하다. 따라서 그래프 매개화 $\mathbf{x}$는 $1$번 연속미분가능한 정칙 매개 곡면이고 접평면과 단위 법벡터가 모든 점에서 있다. 그러나 $\partial_1 \mathbf{x}(p) = (1, 0, 2|p_1|)$의 셋째 성분 $2|p_1|$은 $p_1 = 0$에서 $p_1$에 대하여 미분가능하지 않으므로, $p_1 = 0$인 모든 점 $(0, p_2)$에서 $\partial_1(\partial_1 \mathbf{x})$가 없고 $L_{\mathbf{x}}(0, p_2)$를 정의할 수 없다. 정의에 $2$번 연속미분가능을 가정하는 것은 이 때문이다. $p_1 \ne 0$인 점에서는 $h$가 그 근방에서 $p_1^2$이나 $-p_1^2$과 같으므로 제2 기본 형식이 있고, $p_1 > 0$인 점과 $p_1 < 0$인 점에서 $L_{\mathbf{x}}$의 부호가 반대이다.
:::

## 확인 질문

:::check[h(p) = p₁³ 의 그래프에서 원점의 제2 기본 형식은 영행렬이다. 그러면 이 곡면은 평면의 일부인가?]
아니다. $\partial_1 h(p) = 3p_1^2$, $\partial_2 h = 0$, $\partial_1 \partial_1 h(p) = 6p_1$이고 다른 이계 편도함수는 $0$이므로, (7)의 (i)에 의해 $L_{\mathbf{x}}(p) = 6p_1 / \sqrt{1 + 9p_1^4}$, $M_{\mathbf{x}}(p) = N_{\mathbf{x}}(p) = 0$이다. 원점에서는 $\mathbf{II}_{\mathbf{x}}$가 영행렬이지만 $(1, 0)$에서 $L_{\mathbf{x}}(1, 0) = 6/\sqrt{10} \ne 0$이다. 상이 한 평면 안에 있지도 않다. 상의 세 점 $\mathbf{x}(0, 0) = (0, 0, 0)$, $\mathbf{x}(1, 0) = (1, 0, 1)$, $\mathbf{x}(0, 1) = (0, 1, 0)$을 지나는 평면은 $\{y : y_3 = y_1\}$ 하나뿐인데, 상의 점 $\mathbf{x}(2, 0) = (2, 0, 8)$은 그 위에 없다. 원점에서 영행렬이라는 것은 원점에서의 이계 편도함수에 관한 사실이고, 다른 점에 대해서는 아무것도 말하지 않는다.
:::

:::check[−𝐱 의 단위 법벡터는 𝐱 의 것과 같은데, 왜 제2 기본 형식은 부호가 바뀌는가?]
(6)의 (iii)에서 $a = -1$, $b = 0_{\mathbb{R}^3}$인 경우이다. 편도함수가 모두 $-1$배가 되면 두 편도함수의 외적은 $(-1)^2 = 1$배이므로 단위 법벡터는 그대로이지만, 이계 편도함수는 $-1$배가 된다. 그래서 $L$, $M$, $N$이 모두 $-1$배가 된다. $\mathbf{II}_{\mathbf{x}}$는 상이 아니라 매개화 $\mathbf{x}$에 딸린 것이고 $-\mathbf{x}$는 다른 매개화이므로 이것은 모순이 아니다.
:::

:::check[(3)에서 ⟨∂₁ν, ∂₂𝐱⟩ 와 ⟨∂₂ν, ∂₁𝐱⟩ 가 같은 까닭은 무엇인가?]
(3)에 의해 두 수는 각각 $-\langle \nu_{\mathbf{x}}(p), \partial_1 \partial_2 \mathbf{x}(p) \rangle$와 $-\langle \nu_{\mathbf{x}}(p), \partial_2 \partial_1 \mathbf{x}(p) \rangle$이고, (1)의 (ii)에 의해 $\partial_1 \partial_2 \mathbf{x}(p) = \partial_2 \partial_1 \mathbf{x}(p)$이다. 곧 혼합 편도함수의 순서를 바꿔도 된다는 것이 쓰인다. 바늘을 $p_1$ 방향으로 움직일 때 $\partial_2 \mathbf{x}$ 쪽으로 기우는 정도와, $p_2$ 방향으로 움직일 때 $\partial_1 \mathbf{x}$ 쪽으로 기우는 정도가 같다는 뜻이다.
:::
