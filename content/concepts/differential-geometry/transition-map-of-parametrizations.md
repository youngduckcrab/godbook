---
title: 두 매개화의 전이 사상
title_en: Transition Map between Two Parametrizations
aliases: [전이 사상, 좌표 바꾸기 사상, transition map, change of coordinates map]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "𝐱 가 단사이고 그 역 𝐱(U) → U 가 연속인 정칙 매개 곡면이고 다른 정칙 매개 곡면 𝐱̃ 의 상이 𝐱 의 상에 들면, τ = 𝐱⁻¹ ∘ 𝐱̃ 는 𝐱̃ 와 같은 횟수만큼 연속미분가능하고 야코비 행렬식이 어디서나 0 이 아니며 𝐱 ∘ τ = 𝐱̃ 이다. 두 매개화가 모두 그런 것이고 상이 같으면 τ 는 미분동형이므로, 𝐱̃ 는 𝐱 의 매개변수를 바꾼 것이다. 역의 연속을 빼면 τ 가 연속이 아닐 수 있다."
requires: [real-function-space, standard-inner-product, inner-product-space, norm-in-inner-product-space, euclidean-metric-on-rn, metric-space-examples, open-ball, open-set-in-metric-space, continuity-in-metric-spaces, total-derivative, partial-derivative, jacobian-matrix, chain-rule-for-total-derivative, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, determinant, cross-product, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, square-root-exists, diffeomorphism-of-open-sets, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, change-of-parameters-of-a-surface, local-graph-form-of-a-surface]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "8 Definitions, F Local parametrizations, 8.4 Proposition 의 증명, p.79, surfaces-def.tex:129–163; 8.5 Exercise, p.79, surfaces-def.tex:165–167; Semisolutions 1.2(b), p.185, sol-new.tex:18; 8.5, p.193, sol-new.tex:1164; 그래프의 차트를 다루는 문단, p.79, surfaces-def.tex:178–185; 8.6 Corollary, p.79, surfaces-def.tex:186–188; 매끄러운 함수의 정의와 8.7 Exercise, p.80, surfaces-def.tex:190–198"
    checked: original
    note: "출처는 차트(chart)를 정칙 매장(embedding) — 상으로 가는 위상동형인 사상 — 으로 두고(8.4 Proposition 뒤의 문단), 그래프 z = h(x, y) 의 차트 (u, v) ↦ (u, v, h(u, v)) 에서는 역 (u, v, h(u, v)) ↦ (u, v) 가 연속이므로 매장이라고 적는다(p.79). 이 항목의 (3)의 (i)이 그 사실이다. 8.4 Proposition 의 증명은 매장이라는 가정을 써서 그래프가 Σ 에서 열린 부분이라고 하고, 8.5 Exercise 는 상이 곡면이 아닌 매끄러운 정칙 단사 사상 s : ℝ² → ℝ³ 을 만들어 보게 한다. 반례 '역이 연속이 아닌 8자 기둥'의 𝐱 는 정의역이 (0, 2π) × ℝ 인 그런 정칙 단사 사상이다. 8.5 Exercise 의 풀이(p.193, sol-new.tex:1164)는 1.2(b)의 풀이를 고치라고 하고, 그 풀이(p.185, sol-new.tex:18)는 'The image of γ might have the shape of the digit 8 or 9' 라고 적는다. 반례의 8자 꼴 단면이 같은 발상이다. 출처는 곡면 위의 함수 g 가 매끄럽다는 것을 모든 차트 s 에서 g ∘ s 가 매끄러운 것으로 정의하고(p.80), 8.7 Exercise 에서 그것을 ℝ³ 의 근방에서 매끄러운 함수로 넓히는 것과 같다는 것을 보이게 한다. 두 차트 사이의 바꾸기 s⁻¹ ∘ s̃ 를 명제로 진술하지는 않는다. 이 항목의 (1), (2)는 그 바꾸기를 진술하고 증명한 것이다."
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, 각주 1, p.35; Exercises 2.1 의 15, p.43"
    checked: original
    note: "출처는 regular parametrization 을 단사인 C³ 함수로 정의하고, 각주 1 에서 역함수 x⁻¹ : x(U) → U 의 연속도 요구해야 하지만 이 과정에서는 다루지 않는다고 적는다(p.35). 이 항목의 '단사이고 역이 연속이다'가 그 조건이다. Exercise 15(p.43)는 같은 점 근처의 두 매개화 x, y 에서 Span(x_u, x_v) = Span(y_s, y_t) 를 보이게 하고, 힌트로 f = x⁻¹ ∘ y 가 C¹ 사상이라는 것을 주고 연쇄법칙을 쓰라고 한다. 이 항목의 (1)의 (i)이 그 힌트의 사실이고, (1)의 (ii)의 접평면의 같음이 그 연습문제의 결론이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], $k$번 연속미분가능한 미분동형은 [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]], 매개변수 바꾸기와 기호 $\mathbf{x} \circ \varphi$는 [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 것이다. $\mathbb{R}^3$의 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를 준다. 아래에서 $k$는 자연수이고 $U$, $\tilde{U}$는 $\mathbb{R}^2$의 열린집합이며, $\mathbf{x} : U \to \mathbb{R}^3$과 $\tilde{\mathbf{x}} : \tilde{U} \to \mathbb{R}^3$은 $k$번 연속미분가능한 정칙 매개 곡면이다.

**단사이고 역이 연속이다.** $\mathbf{x}$가 단사이고, 상 $\mathbf{x}(U)$의 점 $y$에서의 값이 $\mathbf{x}(p) = y$인 하나뿐인 $p \in U$인 함수 $\mathbf{x}^{-1} : \mathbf{x}(U) \to U$가 연속일 때, 이 항목에서는 "$\mathbf{x}$는 단사이고 역이 연속이다"라고 줄여 말한다.

1. (전이 사상) $\mathbf{x}$는 단사이고 역이 연속이며 $\tilde{\mathbf{x}}(\tilde{U}) \subseteq \mathbf{x}(U)$라 하자. $q \in \tilde{U}$에서의 값이 $\mathbf{x}^{-1}(\tilde{\mathbf{x}}(q))$인 함수를 $\tau : \tilde{U} \to U$라 하자.
   - (i) 모든 $q \in \tilde{U}$에서 $\mathbf{x}(\tau(q)) = \tilde{\mathbf{x}}(q)$이고, $\tau$를 $\tilde{U}$에서 $\mathbb{R}^2$로의 사상으로 보면 $k$번 연속미분가능하다.
   - (ii) 모든 $q \in \tilde{U}$에서 $\det\,[D\tau(q)] \ne 0$이다. 따라서 [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 (1), (3), (4)를 $\varphi = \tau$에 쓸 수 있다. 곧 $j \in \{1, 2\}$에서
     $$
     \begin{aligned}
     &\partial_j \tilde{\mathbf{x}}(q) \\
     &\quad = \partial_j \tau_1(q)\,\partial_1 \mathbf{x}(\tau(q)) \\
     &\qquad + \partial_j \tau_2(q)\,\partial_2 \mathbf{x}(\tau(q))
     \end{aligned}
     $$
     이고, $\partial_1 \tilde{\mathbf{x}}(q) \times \partial_2 \tilde{\mathbf{x}}(q) = \det\,[D\tau(q)] \cdot \bigl(\partial_1 \mathbf{x}(\tau(q)) \times \partial_2 \mathbf{x}(\tau(q))\bigr)$이며, $T_q\tilde{\mathbf{x}} = T_{\tau(q)}\mathbf{x}$이고, $\nu_{\tilde{\mathbf{x}}}(q)$는 $\det\,[D\tau(q)]$가 양수이면 $\nu_{\mathbf{x}}(\tau(q))$, 음수이면 $-\nu_{\mathbf{x}}(\tau(q))$이다.
2. (같은 상의 두 매개화) $\mathbf{x}$와 $\tilde{\mathbf{x}}$가 모두 단사이고 역이 연속이며 $\tilde{\mathbf{x}}(\tilde{U}) = \mathbf{x}(U)$라 하자. 그러면 (1)의 $\tau$는 $\tilde{U}$에서 $U$로의 $k$번 연속미분가능한 미분동형이고, 그 역함수의 $p \in U$에서의 값은 $\tilde{\mathbf{x}}^{-1}(\mathbf{x}(p))$이며, $\tilde{\mathbf{x}} = \mathbf{x} \circ \tau$이다. 곧 $\tilde{\mathbf{x}}$는 $\mathbf{x}$의 매개변수를 $\tau$로 바꾼 매개 곡면이다.
3. (가정을 만족하는 매개 곡면)
   - (i) [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (1)의 그래프 매개화는 단사이고 역이 연속이다. 그 역은 상의 점 $y$를 $(y_1, y_2)$로 보낸다.
   - (ii) $\mathbf{x}$가 단사이고 역이 연속이며 $U'$이 $U$에 포함된 열린집합이면, $\mathbf{x}$를 $U'$으로 제한한 정칙 매개 곡면도 단사이고 역이 연속이다.
   - (iii) 모든 $p \in U$에 대하여 $p \in V \subseteq U$인 열린집합 $V$가 있어 $\mathbf{x}|_V$는 단사이고 역이 연속이다. 이때 $V$를 $p$를 중심으로 하는 열린 공으로 잡을 수 있다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ and $\tilde{\mathbf{x}} : \tilde{U} \to \mathbb{R}^3$ be $k$ times continuously differentiable regular parametrized surfaces. Say that $\mathbf{x}$ is injective with continuous inverse if $\mathbf{x}$ is injective and $\mathbf{x}^{-1} : \mathbf{x}(U) \to U$ is continuous (subspace metric).

1. (Transition map) If $\mathbf{x}$ is injective with continuous inverse and $\tilde{\mathbf{x}}(\tilde{U}) \subseteq \mathbf{x}(U)$, let $\tau = \mathbf{x}^{-1} \circ \tilde{\mathbf{x}} : \tilde{U} \to U$. (i) $\mathbf{x} \circ \tau = \tilde{\mathbf{x}}$ and $\tau$ is $k$ times continuously differentiable. (ii) $\det[D\tau(q)] \ne 0$ for all $q$; hence (1), (3), (4) of the entry on change of parameters apply with $\varphi = \tau$: the partial derivatives and the cross product transform as stated there, $T_q\tilde{\mathbf{x}} = T_{\tau(q)}\mathbf{x}$, and $\nu_{\tilde{\mathbf{x}}}(q) = \pm\nu_{\mathbf{x}}(\tau(q))$ according to the sign of $\det[D\tau(q)]$.
2. (Two parametrizations with the same image) If both are injective with continuous inverse and $\tilde{\mathbf{x}}(\tilde{U}) = \mathbf{x}(U)$, then $\tau$ is a $k$ times continuously differentiable diffeomorphism $\tilde{U} \to U$ whose inverse has value $\tilde{\mathbf{x}}^{-1}(\mathbf{x}(p))$ at $p$, and $\tilde{\mathbf{x}} = \mathbf{x} \circ \tau$; that is, $\tilde{\mathbf{x}}$ is obtained from $\mathbf{x}$ by changing the parameters by $\tau$.
3. (Surfaces satisfying the hypothesis) (i) Graph parametrizations are injective with continuous inverse sending $y$ to $(y_1, y_2)$. (ii) So is the restriction of such an $\mathbf{x}$ to an open subset. (iii) Every $p \in U$ has an open neighborhood $V$ (which may be an open ball centered at $p$) such that $\mathbf{x}|_V$ is injective with continuous inverse.
:::

## 직관

같은 곡면 조각을 두 매개화 $\mathbf{x}$, $\tilde{\mathbf{x}}$가 덮고 있으면, $\tilde{\mathbf{x}}$의 매개변수 $q$에서 곡면 위의 점 $\tilde{\mathbf{x}}(q)$로 간 뒤 $\mathbf{x}$의 매개변수로 돌아오는 사전 $\tau$가 생깁니다. 이 사전이 매끄럽다는 것이 이 정리이고, 그 덕분에 접평면, 단위 법벡터의 방향, 그리고 2단원의 넓이처럼 매개화로 정한 양이 어느 매개화로 재든 같은지를 [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 식으로 따질 수 있습니다.

어려운 점은 $\mathbf{x}^{-1}$이 곡면 위의 점에서 정의된 함수라서 미분을 바로 말할 수 없다는 것입니다. [[local-graph-form-of-a-surface|매개 곡면의 국소 그래프 꼴]]이 길을 열어 줍니다. $\mathbf{x}$의 한 점 근처에서 $\mathbf{x}^{-1}$은 "좌표 두 개를 읽고 미분동형 $\varphi^{-1}$로 돌아가기"이므로, $\tau$는 그 근처에서 $\varphi^{-1}$과 $\tilde{\mathbf{x}}$의 두 좌표의 합성입니다.

역의 연속이 하는 일은 "$\tilde{\mathbf{x}}(q)$가 가까우면 $\mathbf{x}$의 매개변수도 가깝다"는 것입니다. 그것이 없으면 $\tilde{\mathbf{x}}(q)$가 $\mathbf{x}$의 상에서 한 가지를 따라 다가가는데 $\mathbf{x}$의 매개변수는 멀리 떨어진 다른 가지에 있을 수 있고, 그러면 $\tau$가 뛰어오릅니다(아래 반례).

## 증명

:::idea
먼저 $\tau$가 연속임을 보인다. 한 점 근처에서는 국소 그래프 꼴의 $\varphi$로 $\tau = \varphi^{-1} \circ (\tilde{\mathbf{x}}_s, \tilde{\mathbf{x}}_t)$이므로 $\tau$는 미분가능하다. 그러면 연쇄법칙의 식을 외적과 내적으로 풀어 $\partial_j \tau_m$을 전역에서 쓰는 식을 얻고, 그 식으로 미분 횟수를 하나씩 올린다.
:::

:::proof
이 증명에서 $n(p) = \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)$($p \in U$)로 쓴다. [[regular-parametrized-surface|정칙 매개 곡면]]의 (2)의 (i)에 의해 $n : U \to \mathbb{R}^3$은 $k - 1$번 연속미분가능하고, 정칙이므로 $n(p) \ne 0_{\mathbb{R}^3}$이다.

**(1)의 (i): 연속.** $\tilde{\mathbf{x}}(q) \in \mathbf{x}(U)$이므로 $\tau$는 잘 정해지고, $\mathbf{x}^{-1}$의 정의에 의해 $\mathbf{x}(\tau(q)) = \tilde{\mathbf{x}}(q)$이다. $q_0 \in \tilde{U}$이고 $\varepsilon > 0$이라 하자. $\mathbf{x}^{-1}$이 $\tilde{\mathbf{x}}(q_0)$에서 연속이므로 [[continuity-in-metric-spaces|거리공간 사이의 연속]]의 (1)의 (c)에 의해, $\lVert y - \tilde{\mathbf{x}}(q_0) \rVert < \eta$인 모든 $y \in \mathbf{x}(U)$에서 $\lVert \mathbf{x}^{-1}(y) - \tau(q_0) \rVert < \varepsilon$인 $\eta > 0$이 있다. $\tilde{\mathbf{x}}$는 연속이므로([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (iii)) $\lVert q - q_0 \rVert < \delta$인 모든 $q \in \tilde{U}$에서 $\lVert \tilde{\mathbf{x}}(q) - \tilde{\mathbf{x}}(q_0) \rVert < \eta$인 $\delta > 0$이 있다. 그러면 그런 $q$에서 $\lVert \tau(q) - \tau(q_0) \rVert < \varepsilon$이다. 같은 항목의 (2)에 의해 $\tau$는 연속이다.

**(1)의 (i): 미분가능.** $q_0 \in \tilde{U}$이고 $p_0 = \tau(q_0)$라 하자. [[local-graph-form-of-a-surface|매개 곡면의 국소 그래프 꼴]]의 (1)의 (i)에 의해 $p_0$에서 $n(p_0)$의 $l$번째 성분이 $0$이 아닌 $l$이 있고, 그 정리의 (2)를 $O = U$로 쓰면 그 정리의 $s$, $t$와 열린집합 $V \ni p_0$, $W$, 미분동형 $\varphi : V \to W$가 있다. $V$는 열린집합이고 $\tau$는 $q_0$에서 연속이며 $\tilde{U}$는 열린집합이므로, 열린 공 $B = B(q_0, \delta)$가 $B \subseteq \tilde{U}$이고 $\tau(B) \subseteq V$가 되는 $\delta > 0$이 있다. $q \in B$에서의 값이 $(\tilde{\mathbf{x}}_s(q),\ \tilde{\mathbf{x}}_t(q))$인 사상을 $\psi : B \to \mathbb{R}^2$라 하면, $q \in B$에서 $\tau(q) \in V$이고
$$
\begin{aligned}
\varphi(\tau(q)) &= \bigl(\mathbf{x}_s(\tau(q)),\ \mathbf{x}_t(\tau(q))\bigr) \\
&= \bigl(\tilde{\mathbf{x}}_s(q),\ \tilde{\mathbf{x}}_t(q)\bigr) = \psi(q)
\end{aligned}
$$
이므로 $\psi(q) \in W$이고 $\tau(q) = \varphi^{-1}(\psi(q))$이다. $\psi$의 성분은 $\tilde{\mathbf{x}}$의 성분을 $B$로 제한한 것이므로 연속미분가능하고($k \ge 1$, [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (iii)과 (3)), $\varphi^{-1}$도 연속미분가능하다. 연속미분가능한 사상은 모든 점에서 미분가능하므로([[continuously-differentiable-map|연속미분가능한 사상]]의 정의) [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (1)에 의해 $\tau|_B = \varphi^{-1} \circ \psi$는 $q_0$에서 미분가능하고, [[total-derivative|전미분]]의 (4)의 (i)에 의해 $\tau$는 $q_0$에서 미분가능하다.

**(1)의 (i): 편도함수의 식.** $\tau$는 $\tilde{U}$의 모든 점에서 미분가능하고 $\mathbf{x}$도 그러하며 $\mathbf{x} \circ \tau = \tilde{\mathbf{x}}$이므로, [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 (1)의 (i)에 의해 $q \in \tilde{U}$, $j \in \{1, 2\}$에서
$$
\partial_j \tilde{\mathbf{x}}(q) = a\,u_1 + b\,u_2
$$
이다. 여기서 $a = \partial_j \tau_1(q)$, $b = \partial_j \tau_2(q)$, $u_m = \partial_m \mathbf{x}(\tau(q))$이다. [[cross-product|외적]]의 (1)에 의해 $\partial_j \tilde{\mathbf{x}}(q) \times u_2 = a(u_1 \times u_2)$이고 $u_1 \times \partial_j \tilde{\mathbf{x}}(q) = b(u_1 \times u_2)$이다. $u_1 \times u_2 = n(\tau(q))$이므로 양쪽과 $n(\tau(q))$의 내적을 잡고 [[inner-product-space|내적과 내적공간]]의 (1)과 [[norm-in-inner-product-space|노름]]의 (2)를 쓰면
$$
\begin{aligned}
&\partial_j \tau_1(q) = \lVert n(\tau(q)) \rVert^{-2} \\
&\quad \cdot \bigl\langle \partial_j \tilde{\mathbf{x}}(q) \times \partial_2 \mathbf{x}(\tau(q)), \\
&\qquad\ n(\tau(q)) \bigr\rangle, \\
&\partial_j \tau_2(q) = \lVert n(\tau(q)) \rVert^{-2} \\
&\quad \cdot \bigl\langle \partial_1 \mathbf{x}(\tau(q)) \times \partial_j \tilde{\mathbf{x}}(q), \\
&\qquad\ n(\tau(q)) \bigr\rangle
\end{aligned}
$$
이다($n(\tau(q)) \ne 0_{\mathbb{R}^3}$이므로 분모는 $0$이 아니다). 아래에서 이 두 식을 "편도함수의 식"이라 부른다.

**(1)의 (i): 미분 횟수.** $r$이 $0 \le r \le k$인 정수일 때 $\tau$가 $r$번 연속미분가능하다는 것을 $r$에 대한 귀납으로 보인다. $r = 0$은 연속이므로 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (i)에 의해 성립한다. $r < k$에서 $\tau$가 $r$번 연속미분가능하다고 하자. 같은 항목의 (2)의 (i)에 의해 $\partial_1 \mathbf{x}$, $\partial_2 \mathbf{x}$, $\partial_1 \tilde{\mathbf{x}}$, $\partial_2 \tilde{\mathbf{x}}$는 $k - 1$번 연속미분가능하고, $r \le k - 1$이므로 (2)의 (ii)에 의해 $r$번 연속미분가능하다. $n$도 그러하다. [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (5)에 의해 $\partial_m \mathbf{x} \circ \tau$와 $n \circ \tau$는 $r$번 연속미분가능하다. 편도함수의 식의 분자와 분모는 이 사상들의 성분의 곱의 합과 차이므로 규칙의 (2)에 의해 $r$번 연속미분가능하고, 분모는 $0$이 아니므로 규칙의 (3)에 의해 $\partial_j \tau_1$, $\partial_j \tau_2$는 $r$번 연속미분가능하다. 특히 이들은 연속이므로 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $\tau$는 연속미분가능하고, 사상 $\partial_j \tau$는 성분이 $r$번 연속미분가능하므로 $r$번 연속미분가능하다. [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (i)에 의해 $\tau$는 $r + 1$번 연속미분가능하다. $r = k$에서 (1)의 (i)이 나온다.

**(1)의 (ii).** 매개변수 바꾸기의 (1)의 (ii)에 의해 $\partial_1 \tilde{\mathbf{x}}(q) \times \partial_2 \tilde{\mathbf{x}}(q) = \det\,[D\tau(q)] \cdot n(\tau(q))$이고, $\tilde{\mathbf{x}}$가 정칙이므로 왼쪽은 $0_{\mathbb{R}^3}$이 아니다. 따라서 $\det\,[D\tau(q)] \ne 0$이다. 그러면 $\tau$는 매개변수 바꾸기의 (2)의 (i)의 가정(값이 $U$에 있는 $k$번 연속미분가능한 사상)과 (3)의 행렬식 조건을 만족하고 $\mathbf{x} \circ \tau = \tilde{\mathbf{x}}$이므로, 그 항목의 (1), (3), (4)가 나머지를 준다.

**(2).** $\mathbf{x}(U) = \tilde{\mathbf{x}}(\tilde{U})$이므로 $p \in U$에서의 값이 $\tilde{\mathbf{x}}^{-1}(\mathbf{x}(p))$인 함수 $\sigma : U \to \tilde{U}$가 정해진다. (1)을 $\mathbf{x}$와 $\tilde{\mathbf{x}}$의 자리를 바꾸어 쓰면 $\sigma$는 $k$번 연속미분가능하다. $q \in \tilde{U}$이면 $\mathbf{x}(\tau(q)) = \tilde{\mathbf{x}}(q)$이므로 $\sigma(\tau(q)) = \tilde{\mathbf{x}}^{-1}(\tilde{\mathbf{x}}(q)) = q$이고, $p \in U$이면 $\tilde{\mathbf{x}}(\sigma(p)) = \mathbf{x}(p)$이므로 $\tau(\sigma(p)) = \mathbf{x}^{-1}(\mathbf{x}(p)) = p$이다. 따라서 $\tau$는 전단사이고 역함수는 $\sigma$이다. $\tau$와 $\sigma$가 모두 $k$번 연속미분가능하므로 미분동형의 정의의 (가), (나), (다)가 성립한다. $\tilde{\mathbf{x}} = \mathbf{x} \circ \tau$는 (1)의 (i)이다.

**(3).** (i) 그래프 매개화 $\mathbf{y}(p) = (p_1, p_2, h(p))$($p \in W$)는 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (1)에 의해 단사이다. $y = \mathbf{y}(p)$이면 $p = (y_1, y_2)$이므로 역은 상의 점 $y$를 $(y_1, y_2)$로 보낸다. $y, y' \in \mathbf{y}(W)$이면 [[norm-in-inner-product-space|노름]]의 (8)에 의해 $\lVert (y'_1, y'_2) - (y_1, y_2) \rVert \le \lVert y' - y \rVert$이므로 [[continuity-in-metric-spaces|거리공간 사이의 연속]]의 (2)에서 $\delta = \varepsilon$으로 두면 역은 연속이다.

(ii) $\mathbf{x}|_{U'}$은 정칙 매개 곡면의 (3)의 (i)에 의해 $k$번 연속미분가능한 정칙 매개 곡면이고 단사이다. 그 역은 $\mathbf{x}^{-1}$을 $\mathbf{x}(U')$으로 제한한 것이므로, $\mathbf{x}^{-1}$에 대한 (1)의 (c)의 $\delta$를 그대로 쓰면 연속이다.

(iii) $p \in U$에서 국소 그래프 꼴의 (1)의 (i)로 $l$을 고르고 그 정리의 (2)를 $O = U$로 쓰면, 그 정리의 (2)의 (iv)에 의해 그 $V$가 원하는 것이고, 그 정리의 (2)에 의해 $V$를 $p$를 중심으로 하는 열린 공으로 잡을 수 있다. $\blacksquare$
:::

## 예시와 반례

:::example[위반구의 그래프 매개화와 구면 좌표 사이의 전이 사상]
$r > 0$이고, $\mathbf{x}$를 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (3)의 위반구, 곧 $W = B((0, 0), r)$ 위의 $h(p) = \sqrt{r^2 - p_1^2 - p_2^2}$의 그래프 매개화라 하자. (3)의 (i)에 의해 $\mathbf{x}$는 단사이고 역이 연속이다. $\tilde{\mathbf{x}}$는 같은 항목의 (4)의 구면 좌표를 $\tilde{U} = \{q \in \mathbb{R}^2 : 0 < q_1 < \pi/2\}$로 제한한 것이다($\tilde{U}$는 띠 $S$에 포함된 열린집합이다).

$q \in \tilde{U}$이면 [[definition-of-pi|원주율의 정의]]의 (2)의 (ii)와 (3)의 (i)에 의해 $\cos q_1 > 0$, $\sin q_1 > 0$이다. $w = r\cos q_1\,(\cos q_2,\ \sin q_2)$로 두면 [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\lVert w \rVert = r\cos q_1 < r$이므로 $w \in W$이고, $h(w) = \sqrt{r^2 - r^2\cos^2 q_1} = r\sin q_1$이다($r \sin q_1 > 0$이고 그 제곱이 $r^2 - r^2\cos^2 q_1$이다). 따라서 $\tilde{\mathbf{x}}(q) = \mathbf{x}(w)$이고, $\tilde{\mathbf{x}}(\tilde{U}) \subseteq \mathbf{x}(W)$이며
$$
\tau(q) = r\cos q_1\,(\cos q_2,\ \sin q_2)
$$
이다. 직접 계산하면
$$
\begin{aligned}
&\det\,[D\tau(q)] \\
&\quad = (-r\sin q_1 \cos q_2) \\
&\qquad\quad \cdot (r\cos q_1 \cos q_2) \\
&\qquad - (-r\cos q_1 \sin q_2) \\
&\qquad\quad \cdot (-r\sin q_1 \sin q_2) \\
&\quad = -r^2 \sin q_1 \cos q_1 < 0
\end{aligned}
$$
이다. 그러므로 (1)의 (ii)에 의해 $\nu_{\tilde{\mathbf{x}}}(q) = -\nu_{\mathbf{x}}(\tau(q))$이다. 이것은 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (iii)과 (iv)가 위반구의 바늘을 바깥쪽 $r^{-1}\mathbf{x}$로, 구면 좌표의 바늘을 안쪽 $-r^{-1}\tilde{\mathbf{x}}$로 준다는 것과 맞는다. $\tau((q_1, q_2 + 2\pi)) = \tau(q)$이므로 $\tau$는 단사가 아니다. (1)은 $\tau$의 단사를 주장하지 않는다.
:::

:::counterexample[역이 연속이 아닌 8자 기둥]
$\mathbf{x}(u, v) = (\sin u \cos u,\ \sin u,\ v)$로 정한 사상을 $U = \{(u, v) : 0 < u < 2\pi\}$ 위에서 보자. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]와 규칙의 (6), (2), (4)에 의해 모든 $k$에서 $k$번 연속미분가능하고, $\partial_1 \mathbf{x} = (\cos^2 u - \sin^2 u,\ \cos u,\ 0)$, $\partial_2 \mathbf{x} = (0, 0, 1)$이며 외적은 $(\cos u,\ -(\cos^2 u - \sin^2 u),\ 0)$이다. $\cos u = 0$이면 [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\sin^2 u = 1$이어서 둘째 성분이 $1$이므로, 외적은 $0_{\mathbb{R}^3}$이 아니다. $\mathbf{x}$는 단사이다: $\mathbf{x}(u, v) = \mathbf{x}(u', v')$이면 $v = v'$, $\sin u = \sin u'$이고, $\sin u \ne 0$이면 $\cos u = \cos u'$이므로 [[cosine-and-sine|코사인과 사인]]의 (1)에 의해 $\exp(iu) = \exp(iu')$, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (6)에 의해 $u - u' \in 2\pi\mathbb{Z}$이고 $|u - u'| < 2\pi$이므로 $u = u'$이다. $\sin u = 0$이면 같은 항목의 (5)에 의해 $u = u' = \pi$이다.

$\tilde{\mathbf{x}}$를 같은 식의 사상을 $\tilde{U} = \{(u, v) : -\pi/2 < u < \pi/2\}$로 제한한 것이라 하자. 주기성의 (4)에 의해 $u < 0$이면 $\tilde{\mathbf{x}}(u, v) = \mathbf{x}(u + 2\pi, v)$이고, $\tilde{\mathbf{x}}(0, v) = (0, 0, v) = \mathbf{x}(\pi, v)$이므로 $\tilde{\mathbf{x}}(\tilde{U}) \subseteq \mathbf{x}(U)$이다. 그러면 $\tau = \mathbf{x}^{-1} \circ \tilde{\mathbf{x}}$의 $(u, v)$에서의 값은 $0 < u < \pi/2$이면 $(u, v)$, $u = 0$이면 $(\pi, v)$, $-\pi/2 < u < 0$이면 $(u + 2\pi, v)$이다. $0 < t < \pi/2$이면 $\lVert \tau(t, 0) - \tau(0, 0) \rVert = \pi - t > \pi/2$이므로 $\tau$는 $(0, 0)$에서 연속이 아니다. 따라서 (1)의 결론이 성립하지 않고, (1)에 의해 $\mathbf{x}$의 역은 연속일 수 없다. 상의 단면은 원점에서 스스로 만나는 8자 모양의 곡선이고, $\tilde{\mathbf{x}}$는 원점을 지나는 한 가지를 따라 매끄럽게 지나가지만 $\mathbf{x}$는 그 가지의 두 끝을 $u \to 0$과 $u \to 2\pi$로 따로 다가가고 원점 자체는 다른 가지의 $u = \pi$에서 지난다.
:::

## 확인 질문

:::check[(1)의 가정에서 $\tilde{\mathbf{x}} = \mathbf{x}$이면 $\tau$는 무엇인가?]
$\tau(q) = \mathbf{x}^{-1}(\mathbf{x}(q)) = q$이므로 $\tau$는 $U$ 위의 항등함수이고, $\det\,[D\tau(q)] = 1 > 0$이다. (1)의 (ii)는 $\nu_{\mathbf{x}}(q) = \nu_{\mathbf{x}}(q)$를 준다.
:::

:::check[같은 평면을 두 그래프 매개화로 쓸 수 있는가? 예를 들어 $\mathbf{x}(p) = (p_1, p_2, 0)$과 $\tilde{\mathbf{x}}(q) = (q_1 + q_2,\ q_1 - q_2,\ 0)$($q \in \mathbb{R}^2$)에서 $\tau$를 구하라.]
$\mathbf{x}$는 $h = 0$의 그래프 매개화이므로 (3)의 (i)에 의해 단사이고 역이 연속이며 역은 상의 점 $y$를 $(y_1, y_2)$로 보낸다. $\tilde{\mathbf{x}}(\mathbb{R}^2) \subseteq \mathbf{x}(\mathbb{R}^2)$이므로 $\tau(q) = (q_1 + q_2,\ q_1 - q_2)$이고 $\det\,[D\tau(q)] = -2 < 0$이다. 따라서 $\nu_{\tilde{\mathbf{x}}} = -e_3$이다. $\tilde{\mathbf{x}}$는 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (2)에서 $a = e_1 + e_2$, $b = e_1 - e_2$인 평면이고 단사이며, 상의 점 $y$를 $((y_1 + y_2)/2,\ (y_1 - y_2)/2)$로 보내는 그 역은 $\lVert \cdot \rVert$로 재어 두 점 사이의 거리를 늘리지 않으므로 연속이다. 또 $(q_1 + q_2,\ q_1 - q_2)$는 $\mathbb{R}^2$의 모든 점을 지나므로 두 상은 같고, (2)에 의해 $\tau$는 미분동형이다.
:::
