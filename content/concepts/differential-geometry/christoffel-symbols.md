---
title: 크리스토펠 기호
title_en: Christoffel Symbols
aliases: [크리스토펠 기호, 이계 편도함수의 분해, Christoffel symbols, Christoffel symbols of a parametrized surface]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 𝐱 의 이계 편도함수 ∂ᵢ∂ⱼ𝐱(p) 를 기저 ∂₁𝐱(p), ∂₂𝐱(p), ν(p) 로 펼치면 법선 쪽 계수는 제2 기본 형식의 성분이고, 두 접선 쪽 계수를 크리스토펠 기호라 한다. 크리스토펠 기호는 아래 두 첨자에 대하여 대칭이고, 제1 기본 형식의 역행렬과 이계 편도함수와 두 편도함수의 내적으로 정해지며, 매개화가 r번 연속미분가능하면 r − 2번 연속미분가능하다. 열린집합으로의 제한, 강체 운동, 수배와 평행이동에서 변하지 않는다."
requires: [real-function-space, standard-inner-product, euclidean-metric-on-rn, open-set-in-metric-space, basis, matrix-vector-product, orthogonal-matrix, rigid-motion-of-rn, cross-product, partial-derivative, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, first-fundamental-form, second-fundamental-form]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, (†), Example 1, p.57–59; 2.3 Exercises, 연습문제 2, p.64"
    checked: original
    note: "출처는 2.3절 첫머리(p.57)에서 {x_u, x_v, n} 이 ℝ³ 의 기저이므로 x_uu = Γ^u_uu x_u + Γ^v_uu x_v + ℓn, x_uv = Γ^u_uv x_u + Γ^v_uv x_v + mn, x_vv = Γ^u_vv x_u + Γ^v_vv x_v + nn 인 함수들이 있다고 적고((†)), 'Note that x_uv = x_vu dictates the symmetries Γ^•_uv = Γ^•_vu' 라 한 뒤 이 함수들을 Christoffel symbols 라 부른다. 이 항목의 정의와 (1), (2)가 이것이다. 출처는 첨자에 u, v 를 쓰고 이 항목은 1, 2 를 쓰며, 곡면의 이름을 위첨자에 함께 적는다. 출처의 ℓ, m, n 을 이 항목은 L, M, N 으로 쓴다. 출처는 바로 뒤(p.58)에서 (†)와 x_u, x_v 의 내적을 E, F, G 로 적은 여섯 식을 쓰고, (3)이 그 식들이다. Example 1(p.57–59)은 단위 구면의 매개화 (sin u cos v, sin u sin v, cos u) 의 이계 편도함수를 직접 계산해 0 이 아닌 크리스토펠 기호가 Γ^v_uv = Γ^v_vu = cot u 와 Γ^u_vv = −sin u cos u 뿐이라고 얻는다. 예시 '원기둥의 크리스토펠 기호'와 '안장 (p₁, p₂, p₁p₂) 의 크리스토펠 기호'는 이계 편도함수를 직접 기저로 펼친다는 점에서 Example 1 과 같은 방법이다. 2.3절 연습문제 2(p.64)의 a 는 평면의 극좌표 매개화 (u cos v, u sin v, 0) 의 크리스토펠 기호를 구하라 하고, 반례 '같은 평면의 다른 매개화'는 평면의 곧지 않은 매개화의 크리스토펠 기호를 본다는 점에서 같은 발상이다."
  - ref: teo-brioschi-formula
    loc: "2 Classical Theory of Surfaces, 크리스토펠 기호, p.4, Brioschi_Formula_for_Gaussian_Curvature.tex:140–151"
    checked: original
    note: "출처는 {σ_u, σ_v, N} 이 ℝ³ 의 기저이고 σ_u, σ_v 가 N 과 수직이라는 것과 L, M, N 의 정의로 σ_uu = Γ¹₁₁σ_u + Γ²₁₁σ_v + LN, σ_uv = Γ¹₁₂σ_u + Γ²₁₂σ_v + MN, σ_vv = Γ¹₂₂σ_u + Γ²₂₂σ_v + NN 인 함수들이 있다고 적고, 그것을 Christoffel symbols 라 부른 뒤 σ_u, σ_v 와 내적해 제1 기본 형식의 행렬과 크리스토펠 기호의 행렬의 곱을 내적의 행렬로 적는다. 첨자의 위치(위가 성분의 번호, 아래가 미분의 번호)는 이 항목과 같다. (1)과 (3)이 이것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 제1 기본 형식 $\mathbf{I}_{\mathbf{x}}(p)$와 그 계수 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 사상의 이계 편도함수 $\partial_i \partial_j \mathbf{x}(p)$와 제2 기본 형식 $\mathbf{II}_{\mathbf{x}}(p)$, 그 성분 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$는 [[second-fundamental-form|제2 기본 형식]]의 것이다. $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]], 기저와 좌표는 [[basis|기저]], 행렬과 벡터의 곱은 [[matrix-vector-product|행렬과 벡터의 곱]], 강체 운동은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이다.

**크리스토펠 기호.** $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고 $p \in U$, $i, j \in \{1, 2\}$라 하자. $c$를 $\mathbf{II}_{\mathbf{x}}(p)$의 $(i, j)$ 성분이라 하면 제2 기본 형식의 (4)에 의해 $\partial_i \partial_j \mathbf{x}(p) - c\,\nu_{\mathbf{x}}(p) \in T_p\mathbf{x}$이므로, 접평면의 (1)에 의해
$$
\begin{aligned}
&\partial_i \partial_j \mathbf{x}(p) - c\,\nu_{\mathbf{x}}(p) \\
&\quad = a\,\partial_1 \mathbf{x}(p) + b\,\partial_2 \mathbf{x}(p)
\end{aligned}
$$
인 실수 $a$, $b$가 있고 하나뿐이다. 이 $a$, $b$를 차례로 $\Gamma^{\mathbf{x},1}_{ij}(p)$, $\Gamma^{\mathbf{x},2}_{ij}(p)$로 쓰고, 이 수들을 $\mathbf{x}$의 $p$에서의 **크리스토펠 기호**(Christoffel symbols)라 한다. $k \in \{1, 2\}$마다 $p$에서의 값이 $\Gamma^{\mathbf{x},k}_{ij}(p)$인 함수 $\Gamma^{\mathbf{x},k}_{ij} : U \to \mathbb{R}$도 크리스토펠 기호라 한다. 위첨자 $k$는 접선 쪽 성분의 번호이고, 아래첨자 $i$, $j$는 편미분의 번호이다. 곡면의 이름 $\mathbf{x}$를 위첨자에 늘 함께 적는다.

다음이 성립한다. 아래 (1)–(3)에서 $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이고 $p \in U$이며, $\Gamma^{k}_{ij}$는 $\Gamma^{\mathbf{x},k}_{ij}(p)$를 줄여 쓴 것이고, $E$, $F$, $G$, $L$, $M$, $N$은 $p$에서의 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$, $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$의 값이다. $\partial_j \mathbf{x}$와 $\nu_{\mathbf{x}}$도 $p$에서의 값이다.

1. (분해) 길이 $3$인 열 $\partial_1 \mathbf{x}, \partial_2 \mathbf{x}, \nu_{\mathbf{x}}$는 $\mathbb{R}^3$의 기저이고, 이 기저에 관한 이계 편도함수의 좌표는 다음과 같다.
   $$
   \begin{aligned}
   &\partial_1 \partial_1 \mathbf{x}(p) \\
   &= \Gamma^1_{11}\,\partial_1 \mathbf{x} + \Gamma^2_{11}\,\partial_2 \mathbf{x} \\
   &\quad + L\,\nu_{\mathbf{x}}, \\
   &\partial_1 \partial_2 \mathbf{x}(p) \\
   &= \Gamma^1_{12}\,\partial_1 \mathbf{x} + \Gamma^2_{12}\,\partial_2 \mathbf{x} \\
   &\quad + M\,\nu_{\mathbf{x}}, \\
   &\partial_2 \partial_2 \mathbf{x}(p) \\
   &= \Gamma^1_{22}\,\partial_1 \mathbf{x} + \Gamma^2_{22}\,\partial_2 \mathbf{x} \\
   &\quad + N\,\nu_{\mathbf{x}}
   \end{aligned}
   $$
   또 $i, j \in \{1, 2\}$에서, 실수 $\alpha$, $\beta$, $\gamma$가 $\partial_i \partial_j \mathbf{x}(p) = \alpha\,\partial_1 \mathbf{x} + \beta\,\partial_2 \mathbf{x} + \gamma\,\nu_{\mathbf{x}}$를 만족하면 $\alpha = \Gamma^1_{ij}$, $\beta = \Gamma^2_{ij}$이고 $\gamma$는 $\mathbf{II}_{\mathbf{x}}(p)$의 $(i, j)$ 성분이다.
2. (대칭) $\partial_2 \partial_1 \mathbf{x}(p) = \partial_1 \partial_2 \mathbf{x}(p)$이고, $k \in \{1, 2\}$에서 $\Gamma^k_{21} = \Gamma^k_{12}$이다. 따라서 여덟 수 $\Gamma^k_{ij}$ 가운데 서로 다를 수 있는 것은 $\Gamma^1_{11}$, $\Gamma^2_{11}$, $\Gamma^1_{12}$, $\Gamma^2_{12}$, $\Gamma^1_{22}$, $\Gamma^2_{22}$의 여섯이다.
3. (내적으로) $i, j \in \{1, 2\}$에서
   $$
   \begin{aligned}
   &\langle \partial_i \partial_j \mathbf{x}(p), \partial_1 \mathbf{x} \rangle \\
   &= \Gamma^1_{ij}E + \Gamma^2_{ij}F, \\
   &\langle \partial_i \partial_j \mathbf{x}(p), \partial_2 \mathbf{x} \rangle \\
   &= \Gamma^1_{ij}F + \Gamma^2_{ij}G
   \end{aligned}
   $$
   이다. 곧 $g_{ij} = \bigl(\langle \partial_i \partial_j \mathbf{x}(p), \partial_1 \mathbf{x} \rangle,\ \allowbreak \langle \partial_i \partial_j \mathbf{x}(p), \partial_2 \mathbf{x} \rangle\bigr) \in \mathbb{R}^2$로 두면 $\mathbf{I}_{\mathbf{x}}(p)\bigl(\Gamma^1_{ij}, \Gamma^2_{ij}\bigr) = g_{ij}$이고
   $$
   \bigl(\Gamma^1_{ij}, \Gamma^2_{ij}\bigr) = \mathbf{I}_{\mathbf{x}}(p)^{-1} g_{ij}
   $$
   이다. 글자 $g_{ij}$는 이 번호 안에서만 쓴다.
4. (미분 횟수) $r \ge 2$인 정수 $r$에서 $\mathbf{x} : U \to \mathbb{R}^3$이 $r$번 연속미분가능한 정칙 매개 곡면이면, $i, j, k \in \{1, 2\}$에서 함수 $\Gamma^{\mathbf{x},k}_{ij} : U \to \mathbb{R}$는 $r - 2$번 연속미분가능하다. 특히 연속이고, $r \ge 3$이면 연속미분가능하다.
5. (제한, 강체 운동, 수배) $r$이 자연수이고 $\mathbf{x} : U \to \mathbb{R}^3$이 $r$번 연속미분가능한 정칙 매개 곡면이며 $r \ge 2$라 하자. $\mathbf{x}|_V$, $f \circ \mathbf{x}$, $a\mathbf{x} + b$는 정칙 매개 곡면의 (3)의 사상이다. $i, j, k \in \{1, 2\}$이다.
   - (i) $V \subseteq U$가 열린집합이면 모든 $q \in V$에서 $\Gamma^{\mathbf{x}|_V,k}_{ij}(q) = \Gamma^{\mathbf{x},k}_{ij}(q)$이다.
   - (ii) $f$가 $\mathbb{R}^3$의 강체 운동이면 모든 $q \in U$에서 $\Gamma^{f \circ \mathbf{x},k}_{ij}(q) = \Gamma^{\mathbf{x},k}_{ij}(q)$이다.
   - (iii) $a$가 $0$이 아닌 실수이고 $b \in \mathbb{R}^3$이면 모든 $q \in U$에서 $\Gamma^{a\mathbf{x} + b,k}_{ij}(q) = \Gamma^{\mathbf{x},k}_{ij}(q)$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open and $\mathbf{x} : U \to \mathbb{R}^3$ a $2$ times continuously differentiable regular parametrized surface. For $p \in U$ and $i, j \in \{1, 2\}$, the vector $\partial_i \partial_j \mathbf{x}(p) - c\,\nu_{\mathbf{x}}(p)$, where $c$ is the $(i, j)$ entry of $\mathbf{II}_{\mathbf{x}}(p)$, lies in $T_p\mathbf{x}$; its coordinates with respect to $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$ are denoted $\Gamma^{\mathbf{x},1}_{ij}(p)$, $\Gamma^{\mathbf{x},2}_{ij}(p)$ and called the **Christoffel symbols** of $\mathbf{x}$ at $p$.

1. (Decomposition) $\partial_1 \mathbf{x}, \partial_2 \mathbf{x}, \nu_{\mathbf{x}}$ is a basis of $\mathbb{R}^3$, and $\partial_i \partial_j \mathbf{x} = \Gamma^1_{ij}\partial_1 \mathbf{x} + \Gamma^2_{ij}\partial_2 \mathbf{x} + h_{ij}\nu_{\mathbf{x}}$, where $h_{11} = L$, $h_{12} = h_{21} = M$, $h_{22} = N$; these coefficients are unique.
2. (Symmetry) $\Gamma^k_{21} = \Gamma^k_{12}$.
3. (Via inner products) $\langle \partial_i \partial_j \mathbf{x}, \partial_1 \mathbf{x} \rangle = \Gamma^1_{ij}E + \Gamma^2_{ij}F$ and $\langle \partial_i \partial_j \mathbf{x}, \partial_2 \mathbf{x} \rangle = \Gamma^1_{ij}F + \Gamma^2_{ij}G$, so $(\Gamma^1_{ij}, \Gamma^2_{ij}) = \mathbf{I}_{\mathbf{x}}(p)^{-1}(\langle \partial_i \partial_j \mathbf{x}, \partial_1 \mathbf{x} \rangle, \langle \partial_i \partial_j \mathbf{x}, \partial_2 \mathbf{x} \rangle)$.
4. (Smoothness) If $\mathbf{x}$ is $r$ times continuously differentiable ($r \ge 2$), each $\Gamma^{\mathbf{x},k}_{ij}$ is $r - 2$ times continuously differentiable.
5. (Restriction, rigid motions, scaling) The Christoffel symbols of $\mathbf{x}|_V$, $f \circ \mathbf{x}$ for a rigid motion $f$, and $a\mathbf{x} + b$ with $a \ne 0$ equal those of $\mathbf{x}$.
:::

## 직관

곡면 위를 걷는 사람이 좌표 $p_j$를 바꿀 때 움직이는 방향이 $\partial_j \mathbf{x}$이고, 이계 편도함수 $\partial_i \partial_j \mathbf{x}$는 그 방향이 $p_i$를 따라 어떻게 바뀌는지를 잽니다. 이 변화를 접평면에 수직인 쪽과 접평면 쪽으로 나눌 수 있습니다. 수직인 쪽의 크기는 이미 3단원에서 제2 기본 형식으로 쟀습니다. 곡면이 공간 속에서 얼마나 휘는지가 거기에 담깁니다. 크리스토펠 기호는 남은 접평면 쪽을 접평면의 기저 $\partial_1 \mathbf{x}, \partial_2 \mathbf{x}$로 적은 좌표입니다.

접평면 쪽의 변화는 매개화가 좌표를 어떻게 펼쳤는지에 따라 달라집니다. 같은 평면이라도 좌표를 휘게 잡으면 크리스토펠 기호가 $0$이 아니고(아래 반례), 원기둥처럼 휜 곡면이라도 좌표의 간격과 각이 어디서나 같으면 모두 $0$일 수 있습니다(아래 첫 예시). 접평면 쪽 좌표는 내적으로 읽으므로 (3)처럼 제1 기본 형식의 역행렬이 다리가 됩니다. 다음 항목은 이 내적이 $E$, $F$, $G$의 편도함수로 적힌다는 것을 보입니다.

## 증명

:::idea
$\partial_1 \mathbf{x}, \partial_2 \mathbf{x}, \nu_{\mathbf{x}}$가 기저이므로 이계 편도함수의 좌표는 하나뿐이고, 법선 쪽 좌표는 제2 기본 형식의 성분이다. (2)는 혼합 편도함수의 대칭, (3)은 제1 기본 형식으로 접벡터의 좌표를 읽는 식, (4)는 (3)의 식에 미분 규칙을 쓴 것이고, (5)는 바뀐 곡면의 이계 편도함수와 법벡터를 같은 꼴로 펼쳐 (1)의 유일성을 쓴다.
:::

:::proof
**(1)** [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (2)에 의해 $\partial_1 \mathbf{x}, \partial_2 \mathbf{x}, \nu_{\mathbf{x}}$는 $\mathbb{R}^3$의 기저이다. $i, j \in \{1, 2\}$이고 $c$가 $\mathbf{II}_{\mathbf{x}}(p)$의 $(i, j)$ 성분이면, 정의의 식의 양쪽에 $c\,\nu_{\mathbf{x}}$를 더해
$$
\begin{aligned}
\partial_i \partial_j \mathbf{x}(p) &= \Gamma^1_{ij}\,\partial_1 \mathbf{x} + \Gamma^2_{ij}\,\partial_2 \mathbf{x} \\
&\quad + c\,\nu_{\mathbf{x}}
\end{aligned}
$$
이다. 제1 기본 형식과 제2 기본 형식의 정의에 의해 $\mathbf{II}_{\mathbf{x}}(p)$의 $(1, 1)$, $(1, 2)$, $(2, 2)$ 성분은 $L$, $M$, $N$이므로, $(i, j)$를 $(1, 1)$, $(1, 2)$, $(2, 2)$로 두면 세 식이다. 실수 $\alpha$, $\beta$, $\gamma$가 $\partial_i \partial_j \mathbf{x}(p) = \alpha\,\partial_1 \mathbf{x} + \beta\,\partial_2 \mathbf{x} + \gamma\,\nu_{\mathbf{x}}$를 만족하면, 같은 벡터의 이 기저에 관한 두 표현이므로 [[basis|기저]]의 정의의 유일성에 의해 $\alpha = \Gamma^1_{ij}$, $\beta = \Gamma^2_{ij}$, $\gamma = c$이다.

**(2)** 첫 등식은 [[second-fundamental-form|제2 기본 형식]]의 (1)의 (ii)이다. $\mathbf{II}_{\mathbf{x}}(p)$는 제2 기본 형식의 (2)에 의해 대칭이므로 $(2, 1)$ 성분과 $(1, 2)$ 성분은 둘 다 $M$이다. (1)에서 $(i, j) = (2, 1)$로 둔 식과 $(1, 2)$로 둔 식의 왼쪽이 같은 벡터이고 법선 쪽 좌표도 $M$으로 같으므로, (1)의 유일성에 의해 $\Gamma^1_{21} = \Gamma^1_{12}$, $\Gamma^2_{21} = \Gamma^2_{12}$이다.

**(3)** $w = \Gamma^1_{ij}\,\partial_1 \mathbf{x} + \Gamma^2_{ij}\,\partial_2 \mathbf{x}$로 두면 정의에 의해 $w \in T_p\mathbf{x}$이고 $\partial_i \partial_j \mathbf{x}(p) = w + c\,\nu_{\mathbf{x}}$이다. 단위 법벡터의 (1)에 의해 $\langle \nu_{\mathbf{x}}, \partial_1 \mathbf{x} \rangle = \langle \nu_{\mathbf{x}}, \partial_2 \mathbf{x} \rangle = 0$이므로, 내적의 선형성에 의해 $m \in \{1, 2\}$에서 $\langle \partial_i \partial_j \mathbf{x}(p), \partial_m \mathbf{x} \rangle = \langle w, \partial_m \mathbf{x} \rangle$이다. [[first-fundamental-form|제1 기본 형식]]의 (4)의 첫째 식에 의해 $\mathbf{I}_{\mathbf{x}}(p)(\Gamma^1_{ij}, \Gamma^2_{ij}) = (\langle w, \partial_1 \mathbf{x} \rangle, \langle w, \partial_2 \mathbf{x} \rangle) = g_{ij}$이고, 그 둘째 식에 의해 $(\Gamma^1_{ij}, \Gamma^2_{ij}) = \mathbf{I}_{\mathbf{x}}(p)^{-1}g_{ij}$이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 정의로 $\mathbf{I}_{\mathbf{x}}(p)(\Gamma^1_{ij}, \Gamma^2_{ij})$의 두 성분을 적으면 $\Gamma^1_{ij}E + \Gamma^2_{ij}F$, $\Gamma^1_{ij}F + \Gamma^2_{ij}G$이므로 두 식이다.

**(4)** $i, j \in \{1, 2\}$를 고정한다. 제2 기본 형식의 (1)의 (iii)에 의해 사상 $\partial_i \partial_j \mathbf{x} : U \to \mathbb{R}^3$은 $r - 2$번 연속미분가능하다. [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (i)에 의해 $m \in \{1, 2\}$에서 사상 $\partial_m \mathbf{x}$는 $r - 1$번 연속미분가능하고, 그 항목의 (2)의 (ii)에 의해 $r - 2$번 연속미분가능하다. 표준내적의 정의에 의해 $q$에서의 값이 $\langle \partial_i \partial_j \mathbf{x}(q), \partial_m \mathbf{x}(q) \rangle$인 함수는 두 사상의 성분 함수의 곱 셋의 합이므로, [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)에 의해 $r - 2$번 연속미분가능하다. 제1 기본 형식의 (5)에 의해 $q$에서의 값이 $\mathbf{I}_{\mathbf{x}}(q)^{-1}$의 각 성분인 네 함수는 $r - 1$번 연속미분가능하고, k번 연속미분가능한 함수의 (2)의 (ii)에 의해 $r - 2$번 연속미분가능하다. (3)에 의해 $\Gamma^{\mathbf{x},k}_{ij}(q)$는 $\mathbf{I}_{\mathbf{x}}(q)^{-1}$의 $k$번째 행의 두 성분과 $g_{ij}$의 두 성분의 곱 둘의 합이므로, 같은 규칙에 의해 $\Gamma^{\mathbf{x},k}_{ij}$는 $r - 2$번 연속미분가능하다. 마지막 문장은 k번 연속미분가능한 함수의 (2)의 (iii)이다.

**(5)** $q \in U$에서 세 경우 모두 바뀐 곡면 $\mathbf{y}$에 대하여
$$
\begin{aligned}
\partial_i \partial_j \mathbf{y}(q) &= \Gamma^{\mathbf{x},1}_{ij}(q)\,\partial_1 \mathbf{y}(q) \\
&\quad + \Gamma^{\mathbf{x},2}_{ij}(q)\,\partial_2 \mathbf{y}(q) \\
&\quad + \gamma\,\nu_{\mathbf{y}}(q)
\end{aligned}
$$
인 실수 $\gamma$가 있음을 보이면, $\mathbf{y}$에 쓴 (1)의 유일성에 의해 $\Gamma^{\mathbf{y},k}_{ij}(q) = \Gamma^{\mathbf{x},k}_{ij}(q)$이다. 아래에서 $c$는 $\mathbf{II}_{\mathbf{x}}(q)$의 $(i, j)$ 성분이고, $\mathbf{x}$에 쓴 (1)에 의해 $\partial_i \partial_j \mathbf{x}(q) = \Gamma^{\mathbf{x},1}_{ij}(q)\,\partial_1 \mathbf{x}(q) + \Gamma^{\mathbf{x},2}_{ij}(q)\,\partial_2 \mathbf{x}(q) + c\,\nu_{\mathbf{x}}(q)$이다.

(i) $\mathbf{y} = \mathbf{x}|_V$, $q \in V$이다. [[regular-parametrized-surface|정칙 매개 곡면]]의 (3)의 (i), 제2 기본 형식의 (6)의 (i), 단위 법벡터의 (4)의 (i)에 의해 $\partial_m \mathbf{y}(q) = \partial_m \mathbf{x}(q)$, $\partial_i \partial_j \mathbf{y}(q) = \partial_i \partial_j \mathbf{x}(q)$, $\nu_{\mathbf{y}}(q) = \nu_{\mathbf{x}}(q)$이므로 $\gamma = c$로 두면 된다.

(ii) $\mathbf{y} = f \circ \mathbf{x}$이고 모든 $z \in \mathbb{R}^3$에서 $f(z) = Qz + e$라 하자. 정칙 매개 곡면의 (3)의 (ii), 제2 기본 형식의 (6)의 (ii), 단위 법벡터의 (4)의 (ii)에 의해 $\partial_m \mathbf{y}(q) = Q\,\partial_m \mathbf{x}(q)$, $\partial_i \partial_j \mathbf{y}(q) = Q\,\partial_i \partial_j \mathbf{x}(q)$, $\nu_{\mathbf{y}}(q) = (\det Q)\,Q\,\nu_{\mathbf{x}}(q)$이다. $\mathbf{x}$의 식의 양쪽에 $Q$를 곱하면 행렬과 벡터의 곱의 선형성에 의해 $Q\,\nu_{\mathbf{x}}(q)$의 계수가 $c$인 식을 얻는다. [[orthogonal-matrix|직교행렬]]의 행렬식은 $1$이나 $-1$이므로 $(\det Q)^2 = 1$이고 $Q\,\nu_{\mathbf{x}}(q) = (\det Q)\,\nu_{\mathbf{y}}(q)$이다. 따라서 $\gamma = (\det Q)\,c$로 두면 된다.

(iii) $\mathbf{y} = a\mathbf{x} + b$이다. 정칙 매개 곡면의 (3)의 (iii), 제2 기본 형식의 (6)의 (iii), 단위 법벡터의 (4)의 (iii)에 의해 $\partial_m \mathbf{y}(q) = a\,\partial_m \mathbf{x}(q)$, $\partial_i \partial_j \mathbf{y}(q) = a\,\partial_i \partial_j \mathbf{x}(q)$, $\nu_{\mathbf{y}}(q) = \nu_{\mathbf{x}}(q)$이다. $\mathbf{x}$의 식의 양쪽에 $a$를 곱하면 $\nu_{\mathbf{y}}(q)$의 계수가 $ac$인 식을 얻으므로 $\gamma = ac$로 두면 된다.
:::

## 예시와 반례

:::example[원기둥의 크리스토펠 기호]
$r > 0$이고 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$이 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (5)의 원기둥이라 하자. 그 항목의 (5)에 의해 $\partial_1 \mathbf{x}(p) = (0, 0, 1)$, $\partial_2 \mathbf{x}(p) = (-r\sin p_2,\ r\cos p_2,\ 0)$이고, 단위 법벡터의 (5)의 (v)에 의해 $\nu_{\mathbf{x}}(p) = (-\cos p_2,\ -\sin p_2,\ 0)$이다. 성분마다 편미분하면
$$
\begin{aligned}
&\partial_1 \partial_1 \mathbf{x}(p) = (0, 0, 0), \\
&\partial_1 \partial_2 \mathbf{x}(p) = (0, 0, 0), \\
&\partial_2 \partial_2 \mathbf{x}(p) \\
&= (-r\cos p_2,\ -r\sin p_2,\ 0) \\
&= r\,\nu_{\mathbf{x}}(p)
\end{aligned}
$$
이다. 세 식의 오른쪽은 모두 $0 \cdot \partial_1 \mathbf{x}(p) + 0 \cdot \partial_2 \mathbf{x}(p) + \gamma\,\nu_{\mathbf{x}}(p)$ 꼴이고 $\gamma$는 차례로 $0$, $0$, $r$이므로, (1)의 유일성에 의해 모든 $p$와 $i, j, k$에서 $\Gamma^{\mathbf{x},k}_{ij}(p) = 0$이고 $L_{\mathbf{x}}(p) = M_{\mathbf{x}}(p) = 0$, $N_{\mathbf{x}}(p) = r$이다. 원기둥은 휘어 있지만($N_{\mathbf{x}} \ne 0$) 이계 편도함수에 접평면 쪽 성분이 없습니다.
:::

:::example[안장 (p₁, p₂, p₁p₂) 의 크리스토펠 기호]
$\mathbf{x}(p) = (p_1,\ p_2,\ p_1 p_2)$를 $h(p) = p_1p_2$의 그래프 매개화로 보자. [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (1)에 의해 $\partial_1 \mathbf{x}(p) = (1, 0, p_2)$, $\partial_2 \mathbf{x}(p) = (0, 1, p_1)$이다. $w = \sqrt{1 + p_1^2 + p_2^2}$로 두면 단위 법벡터의 (5)의 (i)에 의해 $\nu_{\mathbf{x}}(p) = w^{-1}(-p_2,\ -p_1,\ 1)$이다. 성분마다 편미분하면 $\partial_1 \partial_1 \mathbf{x}(p) = \partial_2 \partial_2 \mathbf{x}(p) = (0, 0, 0)$이므로 (1)의 유일성에 의해 $\Gamma^{\mathbf{x},k}_{11}(p) = \Gamma^{\mathbf{x},k}_{22}(p) = 0$이다. 남은 $\partial_1 \partial_2 \mathbf{x}(p) = (0, 0, 1)$은
$$
\begin{aligned}
&(0, 0, 1) \\
&= \frac{p_2}{w^2}(1, 0, p_2) \\
&\quad + \frac{p_1}{w^2}(0, 1, p_1) \\
&\quad + \frac{1}{w}\cdot\frac{1}{w}(-p_2,\ -p_1,\ 1)
\end{aligned}
$$
로 펼쳐진다. 세 성분을 차례로 맞춰 보면 $p_2/w^2 - p_2/w^2 = 0$, $p_1/w^2 - p_1/w^2 = 0$, $(p_2^2 + p_1^2 + 1)/w^2 = 1$이다. 따라서
$$
\begin{aligned}
\Gamma^{\mathbf{x},1}_{12}(p) &= \frac{p_2}{1 + p_1^2 + p_2^2}, \\
\Gamma^{\mathbf{x},2}_{12}(p) &= \frac{p_1}{1 + p_1^2 + p_2^2}
\end{aligned}
$$
이고 $M_{\mathbf{x}}(p) = w^{-1}$이다. 원점에서는 크리스토펠 기호가 모두 $0$이지만 $(1, 0)$에서는 $\Gamma^{\mathbf{x},2}_{12} = 1/2$입니다.
:::

:::counterexample[같은 평면의 다른 매개화]
크리스토펠 기호는 곡면의 상이 아니라 매개화에 딸린 수이다. $\mathbf{x}(p) = (p_1,\ p_2 + p_1^2,\ 0)$으로 정한 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$의 상은 평면 $\{y : y_3 = 0\}$ 전체이다(점 $(y_1, y_2, 0)$은 $p = (y_1,\ y_2 - y_1^2)$의 상이다). 성분마다 편미분하면 $\partial_1 \mathbf{x}(p) = (1,\ 2p_1,\ 0)$, $\partial_2 \mathbf{x}(p) = (0, 1, 0)$이고 두 벡터의 [[cross-product|외적]]은 $(0, 0, 1) \ne 0_{\mathbb{R}^3}$이다. 성분 함수가 좌표 함수의 곱과 합이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 $\mathbf{x}$는 $2$번 연속미분가능하고, [[regular-parametrized-surface|정칙 매개 곡면]]의 (1)에 의해 정칙이며, 단위 법벡터의 정의에 의해 $\nu_{\mathbf{x}}(p) = (0, 0, 1)$이다. 이계 편도함수는 $\partial_1 \partial_1 \mathbf{x}(p) = (0, 2, 0)$, $\partial_1 \partial_2 \mathbf{x}(p) = \partial_2 \partial_2 \mathbf{x}(p) = (0, 0, 0)$이고, $(0, 2, 0) = 0 \cdot \partial_1 \mathbf{x}(p) + 2\,\partial_2 \mathbf{x}(p) + 0 \cdot \nu_{\mathbf{x}}(p)$이므로 (1)의 유일성에 의해
$$
\Gamma^{\mathbf{x},2}_{11}(p) = 2
$$
이고 나머지 크리스토펠 기호는 모두 $0$이다. 같은 평면을 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (2)로 $(p_1, p_2, 0)$처럼 매개화하면 이계 편도함수가 모두 $0_{\mathbb{R}^3}$이라 크리스토펠 기호가 모두 $0$이다.
:::

## 확인 질문

:::check[𝐱(p) = (p₁, p₁ + p₂, 0) 의 크리스토펠 기호는?]
모두 $0$이다. $\partial_1 \mathbf{x}(p) = (1, 1, 0)$, $\partial_2 \mathbf{x}(p) = (0, 1, 0)$은 상수이므로 이계 편도함수가 모두 $(0, 0, 0)$이고, $(0, 0, 0) = 0 \cdot \partial_1 \mathbf{x} + 0 \cdot \partial_2 \mathbf{x} + 0 \cdot \nu_{\mathbf{x}}$이므로 (1)의 유일성에 의해 모든 $\Gamma^{\mathbf{x},k}_{ij}(p)$가 $0$이다.
:::

:::check[원기둥을 2배로 키운 2𝐱 의 크리스토펠 기호는?]
원기둥 $\mathbf{x}$의 것과 같이 모두 $0$이다. (5)의 (iii)에 $a = 2$, $b = 0_{\mathbb{R}^3}$을 넣으면 된다. 법선 쪽 계수는 $\partial_2 \partial_2 (2\mathbf{x}) = 2r\,\nu_{\mathbf{x}}$에서 $N_{2\mathbf{x}} = 2r$로 바뀌지만, 접평면 쪽 계수는 이계 편도함수와 편도함수가 함께 $2$배가 되어 그대로이다.
:::
