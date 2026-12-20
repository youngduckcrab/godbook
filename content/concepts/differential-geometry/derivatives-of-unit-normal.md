---
title: 단위 법벡터의 편도함수
title_en: Partial Derivatives of the Unit Normal
aliases: [단위 법벡터의 편도함수, 법벡터의 미분, 바늘의 기울어짐, derivatives of the unit normal]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 𝐱 의 단위 법벡터의 편도함수 ∂ⱼν_𝐱(p) 는 접평면의 원소이고, 접평면의 두 기저 벡터와의 내적, 곧 제2 기본 형식의 성분으로 하나로 정해진다. 접평면의 기저로 쓴 계수와 두 편도함수의 외적, 곡선을 따라가는 미분, 미분 횟수, 제한·강체 운동·수배에서의 꼴, 평면·구면·원기둥에서의 값을 진술한다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, interval, linear-combination-and-span, inner-product-space, cosine-and-sine, derivatives-of-cosine-and-sine, matrix, determinant, orthogonal-matrix, cross-product, linear-map, partial-derivative, total-derivative, continuously-differentiable-map, k-times-continuously-differentiable, jacobian-matrix, chain-rule-along-a-curve, curves-and-mean-value-inequality, rigid-motion-of-rn, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, second-fundamental-form]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Proposition 2.1 의 증명, p.45–46; Example 1, p.44; Example 2, p.46; 2.2 Exercises, 연습문제 3(a), 3(c), 5, p.53; 2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, (††), p.59"
    checked: original
    note: "출처는 Proposition 2.1 의 증명(p.45–46)에서 n·x_u = 0, n·x_v = 0 을 미분해 n_u·x_v = −n·x_vu 등을 얻고, 이것으로 모양 연산자가 대칭임을 보인다. (1)은 이 식들로 n_u, n_v 가 접평면 안에서 정해진다는 것을 진술한 것이다. 2.3 의 (††)(p.59)는 n_u = −S_P(x_u) = −(a x_u + b x_v), n_v = −(c x_u + d x_v) 로 단위 법벡터의 편도함수를 x_u, x_v 의 일차결합으로 적고, 계수를 모은 모양 연산자의 행렬(첫째 행 a, c, 둘째 행 b, d)을 연습문제 2.2.2 를 들어 I_P⁻¹II_P 로 적는다. (2)의 계수는 이 a, b, c, d 에 −1 을 곱한 것이다. 출처는 단위 법벡터를 곡면 위의 함수로 보고 그 방향 미분 D_V n 을 쓰며(p.45), 이 항목은 매개변수 영역 위의 사상 ν_𝐱 의 편도함수와 곡선을 따라가는 미분 (3)으로 쓴다. 2.2 의 Example 1(p.44)은 평면에서 가우스 사상이 상수이고 원기둥에서 접평면이 rulings 를 따라 일정하다고 적는다. (6)의 (i)과 (iv)의 ∂₁ν_𝐱 = 0 이 이 사실이다. Example 2(p.46)는 반지름 a 인 원점 중심의 구면에서 n = (1/a)x 이므로 n_u = (1/a)x_u, n_v = (1/a)x_v 라고 계산한다. (6)의 (ii)가 반지름 r 인 위반구에서의 같은 계산이고, 예시 '위반구와 띠 위의 구면 좌표'가 그것을 쓴다. 2.2 Exercises 의 연습문제 3(a)(p.53)는 원기둥 x(u, v) = (a cos u, a sin u, v) 의 둘째 기본 형식과 모양 연산자의 행렬을 구하라고 한다. 예시 '원기둥에서 바늘이 기우는 방향'은 매개변수의 순서를 바꾼 같은 원기둥에서 하는 같은 계산이다. 확인 질문 '나선면 x(p) = (p₁cos p₂, p₁sin p₂, p₂) 의 원점에서 ∂₂ν 를 (1)로 구하면 무엇인가?'의 나선면은 연습문제 3(c)의 나선면에서 b = 1 인 것이고, 연습문제 5(p.53)는 같은 나선면에서 rulings 를 따라 n 이 어떻게 바뀌는지 계산하라고 한다. 출처는 매개화를 C³ 이고 단사로 가정한다(2.1 Definition, p.35)."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, D Shape operator, 10.4 Theorem 의 증명, p.95, surfaces-curvature.tex:243–280"
    checked: original
    note: "출처는 10.4 Theorem 의 증명에서 ⟨ν, s_u⟩ ≡ 0, ⟨ν, s_v⟩ ≡ 0 을 편미분해 ⟨ν_u, s_u⟩ = −⟨ν, s_uu⟩ 등을 얻고, ⟨ν, ν⟩ ≡ 1 에서 ⟨ν_u, ν⟩ = 0 을 얻는다. (1)의 접평면에 든다는 것과 내적의 값이 이것이다. 출처는 매끄러운 곡면을 다룬다."
  - ref: teo-brioschi-formula
    loc: "2 Classical Theory of Surfaces, 바인가르텐 사상과 L = −⟨σ_u, N_u⟩ 등, p.3, Brioschi_Formula_for_Gaussian_Curvature.tex:100–119"
    checked: original
    note: "출처는 바인가르텐 사상 𝒲 를 접공간에서 자기 자신으로 가는 선형사상으로 보고 𝒲(σ_u) = −N_u, 𝒲(σ_v) = −N_v 라 적으므로 N_u, N_v 가 접공간에 든다. 이어서 L = −⟨σ_u, N_u⟩, M = −⟨σ_u, N_v⟩ = −⟨σ_v, N_u⟩, N = −⟨σ_v, N_v⟩ 를 적는다. (1)의 내적의 값이 이 식들이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 제2 기본 형식 $\mathbf{II}_{\mathbf{x}}(p)$와 그 성분 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$는 [[second-fundamental-form|제2 기본 형식]]의 것이다. 사상의 편도함수 $\partial_j \nu_{\mathbf{x}}(p)$는 [[partial-derivative|편도함수와 방향 미분계수]], 전미분 $D\nu_{\mathbf{x}}(p)$는 [[total-derivative|전미분]], 구간과 곡선, 곡선의 미분계수 $c'(t)$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], 외적 $\times$는 [[cross-product|외적]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고, (1)–(5)에서 $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면, $p \in U$, $j \in \{1, 2\}$이다. 단위 법벡터의 (3)의 (ii)에 의해 모든 점에서 $\partial_j \nu_{\mathbf{x}}$가 있다.

1. (접평면 안에서 내적으로 정해진다) $\partial_j \nu_{\mathbf{x}}(p) \in T_p\mathbf{x}$이고, $i \in \{1, 2\}$에서
   $$
   \begin{aligned}
   &\langle \partial_j \nu_{\mathbf{x}}(p), \partial_i \mathbf{x}(p) \rangle \\
   &\quad = -\langle \partial_j \partial_i \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle
   \end{aligned}
   $$
   이다. 오른쪽은 $\mathbf{II}_{\mathbf{x}}(p)$의 $(j, i)$ 성분에 $-1$을 곱한 것이다. 또 $w \in T_p\mathbf{x}$가 $i = 1, 2$에서 $\langle w, \partial_i \mathbf{x}(p) \rangle = \langle \partial_j \nu_{\mathbf{x}}(p), \partial_i \mathbf{x}(p) \rangle$를 만족하면 $w = \partial_j \nu_{\mathbf{x}}(p)$이다.
2. (접평면의 기저로 쓴 계수와 외적) 실수 $a_1$, $b_1$, $a_2$, $b_2$가 있어
   $$
   \begin{aligned}
   \partial_1 \nu_{\mathbf{x}}(p) &= a_1 \partial_1 \mathbf{x}(p) + b_1 \partial_2 \mathbf{x}(p), \\
   \partial_2 \nu_{\mathbf{x}}(p) &= a_2 \partial_1 \mathbf{x}(p) + b_2 \partial_2 \mathbf{x}(p)
   \end{aligned}
   $$
   이고, 이 네 실수는 하나로 정해진다. 이때
   $$
   \begin{aligned}
   &\partial_1 \nu_{\mathbf{x}}(p) \times \partial_2 \nu_{\mathbf{x}}(p) \\
   &\quad = (a_1 b_2 - b_1 a_2) \\
   &\qquad \cdot \bigl(\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)\bigr)
   \end{aligned}
   $$
   이다.
3. (곡선을 따라가는 미분) $\nu_{\mathbf{x}}$는 $U$의 모든 점에서 미분가능하고, 모든 $h \in \mathbb{R}^2$에서 $D\nu_{\mathbf{x}}(p)h = h_1 \partial_1 \nu_{\mathbf{x}}(p) + h_2 \partial_2 \nu_{\mathbf{x}}(p)$이며 이것은 $T_p\mathbf{x}$의 원소이다. $J$가 구간이고 곡선 $c : J \to \mathbb{R}^2$이 모든 $s \in J$에서 $c(s) \in U$를 만족하며 $t \in J$에서 미분가능하면, $s$에서의 값이 $\nu_{\mathbf{x}}(c(s))$인 곡선 $\nu_{\mathbf{x}} \circ c : J \to \mathbb{R}^3$은 $t$에서 미분가능하고
   $$
   \begin{aligned}
   &(\nu_{\mathbf{x}} \circ c)'(t) \\
   &\quad = c_1'(t)\,\partial_1 \nu_{\mathbf{x}}(c(t)) \\
   &\qquad + c_2'(t)\,\partial_2 \nu_{\mathbf{x}}(c(t))
   \end{aligned}
   $$
   이며, 이것은 $T_{c(t)}\mathbf{x}$의 원소이다. $t$가 $J$의 끝점이어도 된다.
4. (미분 횟수) $k \ge 2$인 정수 $k$에서 $\mathbf{x}$가 $k$번 연속미분가능하면 사상 $\partial_j \nu_{\mathbf{x}} : U \to \mathbb{R}^3$은 $k - 2$번 연속미분가능하다. 특히 연속이다.
5. (제한, 강체 운동, 수배) $\mathbf{x}|_V$, $f \circ \mathbf{x}$, $a\mathbf{x} + b$는 정칙 매개 곡면의 (3)의 사상이다.
   - (i) $V \subseteq U$가 열린집합이고 $q \in V$이면 $\partial_j \nu_{\mathbf{x}|_V}(q) = \partial_j \nu_{\mathbf{x}}(q)$이다.
   - (ii) $f$가 $\mathbb{R}^3$의 강체 운동이고 모든 $y$에서 $f(y) = Qy + c$이면 $\partial_j \nu_{f \circ \mathbf{x}}(p) = (\det Q)\,Q\,\partial_j \nu_{\mathbf{x}}(p)$이다.
   - (iii) $a$가 $0$이 아닌 실수이고 $b \in \mathbb{R}^3$이면 $\partial_j \nu_{a\mathbf{x} + b}(p) = \partial_j \nu_{\mathbf{x}}(p)$이다.
6. (예) [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 사상들에 대하여($a$, $b$, $r$, $S$는 그 항목의 것이다) 모든 $p$와 $j \in \{1, 2\}$에서 다음이 성립한다.
   - (i) (2)의 평면에서 $\partial_j \nu_{\mathbf{x}}(p) = 0_{\mathbb{R}^3}$이다.
   - (ii) (3)의 위반구에서 $\partial_j \nu_{\mathbf{x}}(p) = r^{-1} \partial_j \mathbf{x}(p)$이다.
   - (iii) (4)의 구면 좌표를 띠 $S$로 제한한 $\mathbf{x}|_S$에서 $\partial_j \nu_{\mathbf{x}|_S}(p) = -r^{-1} \partial_j \mathbf{x}(p)$이다.
   - (iv) (5)의 원기둥에서 $\partial_1 \nu_{\mathbf{x}}(p) = 0_{\mathbb{R}^3}$이고 $\partial_2 \nu_{\mathbf{x}}(p) = -r^{-1} \partial_2 \mathbf{x}(p)$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open. In (1)–(5), $\mathbf{x} : U \to \mathbb{R}^3$ is a $2$ times continuously differentiable regular parametrized surface, $p \in U$ and $j \in \{1, 2\}$; the partial derivatives $\partial_j \nu_{\mathbf{x}}$ of the unit normal exist everywhere.

1. (Determined in the tangent plane by inner products) $\partial_j \nu_{\mathbf{x}}(p) \in T_p\mathbf{x}$ and $\langle \partial_j \nu_{\mathbf{x}}(p), \partial_i \mathbf{x}(p) \rangle = -\langle \partial_j \partial_i \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle$, which is $-1$ times the $(j, i)$ entry of $\mathbf{II}_{\mathbf{x}}(p)$. If $w \in T_p\mathbf{x}$ has the same inner products with $\partial_1 \mathbf{x}(p)$ and $\partial_2 \mathbf{x}(p)$, then $w = \partial_j \nu_{\mathbf{x}}(p)$.
2. (Coefficients and cross product) There are unique reals $a_1, b_1, a_2, b_2$ with $\partial_j \nu_{\mathbf{x}}(p) = a_j \partial_1 \mathbf{x}(p) + b_j \partial_2 \mathbf{x}(p)$, and $\partial_1 \nu_{\mathbf{x}}(p) \times \partial_2 \nu_{\mathbf{x}}(p) = (a_1 b_2 - b_1 a_2)(\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p))$.
3. (Along curves) $\nu_{\mathbf{x}}$ is differentiable everywhere, $D\nu_{\mathbf{x}}(p)h = h_1 \partial_1 \nu_{\mathbf{x}}(p) + h_2 \partial_2 \nu_{\mathbf{x}}(p) \in T_p\mathbf{x}$, and for a curve $c : J \to \mathbb{R}^2$ with values in $U$ that is differentiable at $t$ (possibly an endpoint), $\nu_{\mathbf{x}} \circ c$ is differentiable at $t$ with $(\nu_{\mathbf{x}} \circ c)'(t) = c_1'(t)\partial_1 \nu_{\mathbf{x}}(c(t)) + c_2'(t)\partial_2 \nu_{\mathbf{x}}(c(t)) \in T_{c(t)}\mathbf{x}$.
4. (Differentiability) If $k \ge 2$ and $\mathbf{x}$ is $k$ times continuously differentiable, then $\partial_j \nu_{\mathbf{x}}$ is $k - 2$ times continuously differentiable; in particular continuous.
5. (Restriction, rigid motions, multiples) $\partial_j \nu_{\mathbf{x}|_V}(q) = \partial_j \nu_{\mathbf{x}}(q)$; $\partial_j \nu_{f \circ \mathbf{x}}(p) = (\det Q)\,Q\,\partial_j \nu_{\mathbf{x}}(p)$ for a rigid motion $f(y) = Qy + c$; $\partial_j \nu_{a\mathbf{x} + b}(p) = \partial_j \nu_{\mathbf{x}}(p)$ for real $a \ne 0$.
6. (Examples) For the plane $\partial_j \nu_{\mathbf{x}} = 0$; for the upper hemisphere $\partial_j \nu_{\mathbf{x}} = r^{-1}\partial_j \mathbf{x}$; for the spherical coordinates restricted to the strip $S$, $\partial_j \nu_{\mathbf{x}|_S} = -r^{-1}\partial_j \mathbf{x}$; for the cylinder $\partial_1 \nu_{\mathbf{x}} = 0$ and $\partial_2 \nu_{\mathbf{x}} = -r^{-1}\partial_2 \mathbf{x}$.
:::

## 직관

단위 법벡터 $\nu_{\mathbf{x}}$는 길이가 늘 $1$이므로, 매개변수를 움직일 때 바늘은 길어지거나 짧아질 수 없고 기울어질 수만 있습니다. 그래서 바늘의 변화 $\partial_j \nu_{\mathbf{x}}(p)$는 바늘에 수직, 곧 접평면 안에 있습니다((1)). 접평면은 $2$차원이므로 그 안의 벡터는 두 기저 벡터 $\partial_1 \mathbf{x}(p)$, $\partial_2 \mathbf{x}(p)$와의 내적 두 개로 정해지고, 그 내적이 [[second-fundamental-form|제2 기본 형식]]의 성분에 $-1$을 곱한 것입니다. 곧 제2 기본 형식은 바늘이 어느 쪽으로 얼마나 기우는지를 모두 담고 있습니다.

(2)의 외적은 바늘이 그리는 작은 평행사변형과 곡면 위의 작은 평행사변형의 넓이를 비교합니다. 계수 $a_1 b_2 - b_1 a_2$는 바늘의 변화를 접평면의 기저로 쓴 $2 \times 2$ 행렬의 행렬식입니다. 이 수는 뒤의 단원에서 가우스 곡률이라는 이름으로 다시 나옵니다.

(3)은 곡면 위를 지나가는 점을 따라 바늘이 어떻게 기우는지를 말합니다. 바늘의 속도는 매개변수 공간의 속도 $c'(t)$를 두 편도함수에 나눠 실은 것이고, (1)에 의해 이것도 접평면 안에 있습니다.

## 증명

:::idea
(1)은 $\langle \nu_{\mathbf{x}}, \nu_{\mathbf{x}} \rangle = 1$과 $\langle \nu_{\mathbf{x}}, \partial_i \mathbf{x} \rangle = 0$을 미분한 것이고(앞의 것은 단위 법벡터의 (3)의 (ii), 뒤의 것은 제2 기본 형식의 (3)), 유일성은 접평면이 두 기저 벡터로 생성된다는 것이다. (2)는 외적의 쌍선형성과 교대성, (3)은 곡선을 따라가는 연쇄법칙이다.
:::

:::proof
아래에서 $\nu = \nu_{\mathbf{x}}$로 줄여 쓴다.

**(1)** 단위 법벡터의 (3)의 (ii)에서 $k = 2$로 두면 $\partial_j \nu(p) \in T_p\mathbf{x}$이다. 내적의 식은 [[second-fundamental-form|제2 기본 형식]]의 (3)에서 $(i, j)$를 $(j, i)$로 바꿔 읽은 것이고, 오른쪽이 $(j, i)$ 성분에 $-1$을 곱한 것이라는 것은 그 항목의 (2)이다. 유일성: $w$와 $\partial_j \nu(p)$가 모두 $T_p\mathbf{x}$에 있고 $\partial_1 \mathbf{x}(p)$, $\partial_2 \mathbf{x}(p)$와의 내적이 같다고 하자. [[inner-product-space|내적공간]]의 (4)에 의해 부분공간 $T_p\mathbf{x}$는 $\mathbb{R}^3$의 내적을 제한한 내적으로 내적공간이고, [[tangent-plane-of-parametrized-surface|접평면]]의 정의에 의해 열 $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$는 $T_p\mathbf{x}$를 생성한다. 내적공간의 (6)을 내적공간 $T_p\mathbf{x}$에 쓰면 $w = \partial_j \nu(p)$이다.

**(2)** (1)에 의해 $\partial_j \nu(p) \in T_p\mathbf{x}$이므로 접평면의 (1)에 의해 $\partial_j \nu(p) = a_j \partial_1 \mathbf{x}(p) + b_j \partial_2 \mathbf{x}(p)$인 실수 $a_j$, $b_j$가 있고 하나뿐이다. $u = \partial_1 \mathbf{x}(p)$, $v = \partial_2 \mathbf{x}(p)$로 두면 [[cross-product|외적]]의 (1)의 (i)에 의해
$$
\begin{aligned}
&(a_1 u + b_1 v) \times (a_2 u + b_2 v) \\
&= a_1 a_2 (u \times u) + a_1 b_2 (u \times v) \\
&\quad + b_1 a_2 (v \times u) + b_1 b_2 (v \times v)
\end{aligned}
$$
이고, 외적의 (1)의 (ii)에 의해 $u \times u = v \times v = 0_{\mathbb{R}^3}$, $v \times u = -(u \times v)$이므로 이것은 $(a_1 b_2 - b_1 a_2)(u \times v)$이다.

**(3)** 단위 법벡터의 (3)의 (i)에 의해 $\nu$는 연속미분가능하고, [[continuously-differentiable-map|연속미분가능한 사상]]의 정의에 의해 $U$의 모든 점에서 미분가능하다. [[jacobian-matrix|야코비 행렬]]의 (3)에서 $n = 2$로 두면 $D\nu(p)h = h_1 \partial_1 \nu(p) + h_2 \partial_2 \nu(p)$이고, (1)에 의해 두 항이 부분공간 $T_p\mathbf{x}$에 있으므로 이것도 $T_p\mathbf{x}$에 있다. 곡선 $c$에 대하여 $\nu$가 $c(t)$에서 미분가능하므로 [[chain-rule-along-a-curve|곡선을 따르는 연쇄법칙]]의 (1)에 의해 $\nu \circ c$는 $t$에서 미분가능하고 $(\nu \circ c)'(t) = D\nu(c(t))c'(t)$이며($t$가 끝점이어도 된다), 방금 본 식에서 $p = c(t)$, $h = c'(t)$로 두면 진술의 식과 $T_{c(t)}\mathbf{x}$에 든다는 것을 얻는다.

**(4)** 단위 법벡터의 (3)의 (i)에 의해 $\nu$는 $k - 1$번 연속미분가능하다. $k - 1 = (k - 2) + 1$이므로 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (i)에 의해 $\partial_j \nu : U \to \mathbb{R}^3$은 $k - 2$번 연속미분가능하고, 같은 항목의 (2)의 (iii)에 의해 연속이다.

**(5)** 세 경우 모두 정칙 매개 곡면의 (3)에 의해 새 사상이 $2$번 연속미분가능한 정칙 매개 곡면이므로 단위 법벡터의 편도함수가 있다.

(i) 단위 법벡터의 (4)의 (i)는 $V$의 모든 점에서 성립하므로 $\nu_{\mathbf{x}|_V}$는 $\nu$를 $V$로 제한한 것이다. 성분마다 [[partial-derivative|편도함수와 방향 미분계수]]의 (1)의 (iii)을 쓰면 $\partial_j \nu_{\mathbf{x}|_V}(q) = \partial_j \nu(q)$이다.

(ii) 단위 법벡터의 (4)의 (ii)는 $U$의 모든 점에서 성립하므로 모든 $q \in U$에서 $\nu_{f \circ \mathbf{x}}(q) = (\det Q)\,Q\,\nu(q)$이다. 이 사상의 $i$번째 성분 함수의 $q$에서의 값은 $(\det Q)\bigl(Q_{i,1}\nu_1(q) + Q_{i,2}\nu_2(q) + Q_{i,3}\nu_3(q)\bigr)$이므로, 편도함수의 (5)의 상수배와 합의 규칙에 의해 그 $j$번째 편도함수의 $p$에서의 값은 $(\det Q)\,Q\,\partial_j \nu(p)$의 $i$번째 성분이다.

(iii) 단위 법벡터의 (4)의 (iii)는 $U$의 모든 점에서 성립하므로 $\nu_{a\mathbf{x} + b} = \nu$이고, 두 사상의 편도함수가 같다.

**(6)** 아래에서 편도함수의 (5)의 사상의 합과 상수배 규칙을 쓴다.

(i) 단위 법벡터의 (5)의 (ii)에 의해 $\nu$는 상수 사상이므로 편도함수의 (6)의 (i)에 의해 $\partial_j \nu(p) = 0_{\mathbb{R}^3}$이다.

(ii) 단위 법벡터의 (5)의 (iii)에 의해 $W$의 모든 점에서 $\nu = r^{-1}\mathbf{x}$이므로 $\partial_j \nu(p) = r^{-1}\partial_j \mathbf{x}(p)$이다.

(iii) 단위 법벡터의 (5)의 (iv)에 의해 $S$의 모든 점 $q$에서 $\nu_{\mathbf{x}|_S}(q) = -r^{-1}\mathbf{x}(q)$이고, 성분마다 편도함수의 (1)의 (iii)을 쓰면 $\partial_j(\mathbf{x}|_S)(p) = \partial_j \mathbf{x}(p)$이므로 $\partial_j \nu_{\mathbf{x}|_S}(p) = -r^{-1}\partial_j \mathbf{x}(p)$이다.

(iv) $e_3 = (0, 0, 1)$이고 $T(q) = q_1 e_3$으로 정한 $T : \mathbb{R}^2 \to \mathbb{R}^3$은 [[linear-map|선형사상]]이며, 편도함수의 (6)의 (iii)에 의해 $\partial_1 T(p) = e_3$, $\partial_2 T(p) = 0_{\mathbb{R}^3}$이다. 단위 법벡터의 (5)의 (v)에 의해 모든 $q$에서
$$
\begin{aligned}
\nu(q) &= (-\cos q_2,\ -\sin q_2,\ 0) \\
&= -r^{-1}\bigl(\mathbf{x}(q) - T(q)\bigr)
\end{aligned}
$$
이다. 따라서 $\partial_j \nu(p) = -r^{-1}\bigl(\partial_j \mathbf{x}(p) - \partial_j T(p)\bigr)$이다. 매개 곡면의 예의 (5)에 의해 $\partial_1 \mathbf{x}(p) = (0, 0, 1) = e_3$이므로 $\partial_1 \nu(p) = 0_{\mathbb{R}^3}$이고, $\partial_2 \nu(p) = -r^{-1}\partial_2 \mathbf{x}(p)$이다.
:::

## 예시와 반례

:::example[원기둥에서 바늘이 기우는 방향]
반지름 $r$인 원기둥 $\mathbf{x}(p) = (r \cos p_2,\ r \sin p_2,\ p_1)$을 보자. (6)의 (iv)에 의해 $p_1$을 움직일 때, 곧 원기둥의 곧은 선을 따라갈 때 바늘은 변하지 않고, $p_2$를 움직일 때, 곧 둘레의 원을 따라갈 때 바늘은 $-r^{-1}\partial_2 \mathbf{x}(p)$만큼 변한다. (2)의 계수로 쓰면 $a_1 = b_1 = 0$, $a_2 = 0$, $b_2 = -r^{-1}$이므로 $a_1 b_2 - b_1 a_2 = 0$이고 $\partial_1 \nu_{\mathbf{x}}(p) \times \partial_2 \nu_{\mathbf{x}}(p) = 0_{\mathbb{R}^3}$이다. 제2 기본 형식의 (3)으로 확인하면 $L_{\mathbf{x}}(p) = -\langle \partial_1 \nu_{\mathbf{x}}(p), \partial_1 \mathbf{x}(p) \rangle = 0$, $M_{\mathbf{x}}(p) = 0$이고
$$
\begin{aligned}
N_{\mathbf{x}}(p) &= -\langle \partial_2 \nu_{\mathbf{x}}(p), \partial_2 \mathbf{x}(p) \rangle \\
&= r^{-1} \lVert \partial_2 \mathbf{x}(p) \rVert^2 = r
\end{aligned}
$$
이다. 여기서 $\partial_2 \mathbf{x}(p) = (-r \sin p_2,\ r \cos p_2,\ 0)$의 노름의 제곱은 $r^2$이다.
:::

:::example[위반구와 띠 위의 구면 좌표]
반지름 $r$인 위반구의 그래프 매개화에서는 (6)의 (ii)에 의해 $\partial_j \nu_{\mathbf{x}} = r^{-1}\partial_j \mathbf{x}$이므로 계수는 $a_1 = b_2 = r^{-1}$, $b_1 = a_2 = 0$이고 $a_1 b_2 - b_1 a_2 = r^{-2}$이다. 구면 좌표를 띠로 제한한 $\mathbf{x}|_S$에서는 (6)의 (iii)에 의해 $a_1 = b_2 = -r^{-1}$, $b_1 = a_2 = 0$이고 $a_1 b_2 - b_1 a_2 = r^{-2}$이다. 두 매개화는 같은 구면의 일부를 그리지만 바늘이 반대쪽을 향한다(단위 법벡터의 (5)의 (iii), (iv)). 그래서 계수는 부호가 바뀌지만, 두 계수를 곱한 $a_1 b_2 - b_1 a_2$는 같다.
:::

:::counterexample[𝐱 가 한 번만 연속미분가능하면 바늘의 편도함수가 없을 수 있다]
$h(p) = p_1 |p_1|$로 정한 $h : \mathbb{R}^2 \to \mathbb{R}$는 $\partial_1 h(p) = 2|p_1|$, $\partial_2 h(p) = 0$이 연속이므로 연속미분가능하고, 그 그래프 매개화 $\mathbf{x}$는 $1$번 연속미분가능한 정칙 매개 곡면이다. 단위 법벡터의 (5)의 (i)에 의해 $\nu_{\mathbf{x}}(p) = m^{-1}(-2|p_1|,\ 0,\ 1)$, $m = \sqrt{1 + 4p_1^2}$이다. $p_2$를 고정하고 $p_1 = t$만 움직이면 첫째 성분은 $-2|t|(1 + 4t^2)^{-1/2}$이고, 이 함수는 $t > 0$에서 $-2t(1 + 4t^2)^{-1/2}$, $t < 0$에서 $2t(1 + 4t^2)^{-1/2}$이므로 $0$에서의 오른쪽 기울기 $-2$와 왼쪽 기울기 $2$가 다르다. 따라서 $p_1 = 0$인 점에서 $\partial_1 \nu_{\mathbf{x}}$가 없다. 이 항목이 $\mathbf{x}$에 $2$번 연속미분가능을 가정하는 까닭이다.
:::

## 확인 질문

:::check[바늘의 편도함수 ∂ⱼν 가 바늘 자신과 수직인 까닭은 무엇인가?]
$\langle \nu_{\mathbf{x}}(q), \nu_{\mathbf{x}}(q) \rangle = 1$이 모든 $q$에서 성립하므로, 이 상수함수를 $j$번째 변수로 편미분하면 $0$이고, 곱의 규칙으로 펼치면 $2\langle \nu_{\mathbf{x}}(p), \partial_j \nu_{\mathbf{x}}(p) \rangle = 0$이다. 길이가 변하지 않는 벡터의 변화는 그 벡터에 수직이다. 단위 법벡터의 (1)에 의해 $\nu_{\mathbf{x}}(p)$에 수직인 벡터 전체가 $T_p\mathbf{x}$이므로 $\partial_j \nu_{\mathbf{x}}(p)$는 접벡터이다.
:::

:::check[나선면 x(p) = (p₁cos p₂, p₁sin p₂, p₂) 의 원점에서 ∂₂ν 를 (1)로 구하면 무엇인가?]
$b = 1$인 나선면이므로 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (7)에서 원점의 외적은 $(0, -1, 0)$이고 그 노름은 $1$이라 $\nu_{\mathbf{x}}(0, 0) = (0, -1, 0)$이다. 성분마다 편미분하면 $\partial_1 \mathbf{x}(0, 0) = (1, 0, 0)$, $\partial_2 \mathbf{x}(0, 0) = (0, 0, 1)$, $\partial_2 \partial_1 \mathbf{x}(0, 0) = (0, 1, 0)$, $\partial_2 \partial_2 \mathbf{x}(0, 0) = (0, 0, 0)$이므로 $M_{\mathbf{x}}(0, 0) = -1$, $N_{\mathbf{x}}(0, 0) = 0$이다. (1)에 의해 $\partial_2 \nu_{\mathbf{x}}(0, 0)$은 $\partial_1 \mathbf{x}(0, 0)$과의 내적이 $-M_{\mathbf{x}}(0, 0) = 1$, $\partial_2 \mathbf{x}(0, 0)$과의 내적이 $-N_{\mathbf{x}}(0, 0) = 0$인 접벡터이다. 접평면은 $(1, 0, 0)$, $(0, 0, 1)$로 생성되므로 그런 벡터는 $(1, 0, 0)$ 하나뿐이다. [[second-fundamental-form|제2 기본 형식]]의 예시 '나선면의 제2 기본 형식'의 식 $\partial_2 \nu_{\mathbf{x}}(p) = w^{-1}(b \cos p_2,\ b \sin p_2,\ 0)$에 $b = 1$, $p = (0, 0)$을 넣어도 $(1, 0, 0)$이다.
:::
