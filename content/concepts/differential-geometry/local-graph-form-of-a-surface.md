---
title: 매개 곡면의 국소 그래프 꼴
title_en: Local Graph Form of a Parametrized Surface
aliases: [국소 그래프 꼴, 곡면은 국소적으로 그래프이다, local graph form, surface is locally a graph]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "정칙 매개 곡면 𝐱 의 점 p 에서 외적 ∂₁𝐱(p) × ∂₂𝐱(p) 의 l번째 성분이 0 이 아니면, p 의 근방 V 에서 𝐱 의 상은 나머지 두 좌표의 k번 연속미분가능한 함수 h 의 그래프이고, 나머지 두 좌표로 정한 사상 φ 는 V 에서 열린집합 W 로의 미분동형이며, 𝐱|_V 는 단사이고 그 역은 연속이다. 셋째 성분이 0 이 아니면 𝐱|_V 는 h 의 그래프 매개화의 매개변수를 φ 로 바꾼 것이다."
requires: [real-function-space, standard-basis, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, metric-space-examples, open-ball, open-set-in-metric-space, continuity-in-metric-spaces, total-derivative, partial-derivative, jacobian-matrix, determinant, determinant-and-invertibility, invertible-linear-maps, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, inverse-function-theorem, k-times-differentiable-inverse-function-theorem, square-root-exists, cross-product, cosine-and-sine, definition-of-pi, diffeomorphism-of-open-sets, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, change-of-parameters-of-a-surface]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "8 Definitions, B Smooth surfaces, Examples, p.76–77, surfaces-def.tex:42–50; F Local parametrizations, 8.4 Proposition, p.78–79, surfaces-def.tex:126–163; 8.5 Exercise, p.79, surfaces-def.tex:165–167; 그래프의 차트를 다루는 문단, p.79, surfaces-def.tex:178–185; 9 First-order structure, A Tangent plane, 9.4 Exercise, p.83, first-order.tex:53–56"
    checked: original
    note: "8.4 Proposition 은 열린 연결집합 위의 매끄러운 정칙 매장(embedding)의 상이 매끄러운 곡면이라는 명제이고, 그 증명(p.78–79)이 이 항목의 (2)의 길이다. 출처는 s = (x, y, z) 로 쓰고, 좌표를 바꾸어 행렬 (x_u x_v; y_u y_v) 가 원점에서 가역이라고 둔 뒤, 그것이 (u, v) ↦ (x, y) 의 야코비 행렬이라는 것과 역함수 정리로 (x, y) ↦ (u, v) 인 매끄러운 w 를 얻어 s ∘ w(x, y) = (x, y, f(x, y)), f = z ∘ w 라고 적는다. 이 항목은 좌표를 바꾸는 대신 외적의 성분 n_l 이 0 이 아닌 l 을 고르고 나머지 두 좌표 (s, t) 를 쓰며, (1)에서 그 2 × 2 행렬식이 n_l 과 같다는 것을 증명한다. 출처는 그 다음 단계에서 s 가 매장이라는 가정을 써서 그래프가 Σ 에서 열린 부분이라고 하고, 8.5 Exercise 는 상이 곡면이 아닌 매끄러운 정칙 단사 사상 ℝ² → ℝ³ 을 만들어 보게 한다. 이 항목의 (2)의 (iv)는 매장 가정 없이 V 위에서의 단사와 역의 연속을 진술한다. 8.5 Exercise 뒤의 문단(p.79)은 그래프 z = h(x, y) 에서 (u, v) ↦ (u, v, h(u, v)) 가 차트이고 역 (u, v, h(u, v)) ↦ (u, v) 가 연속이라고 적는다. (2)의 (v)는 이 그래프 매개화로 옮긴 것이다. 9.4 Exercise(p.83)는 곡면 Σ 의 p 근처가 그래프 z = f(x, y) 인 것과 접평면 T_p 가 수직이 아닌 것이 같다는 것을 보이게 한다. 이 항목의 (1)의 n₃ ≠ 0 인 것과 e₃ ∉ T_p𝐱 가 같다는 것, 그리고 (2)를 l = 3 에 쓴 것이 그 한 방향이다. 예시 '적도 위의 점 근처에서 구면 좌표가 그리는 그래프'의 그래프 함수 √(r² − w₁² − w₂²) 는 B 절의 Examples(p.76–77, surfaces-def.tex:42–50)가 단위 구를 덮는 여섯 그래프 x = ±√(1 − y² − z²) 등과 같은 대상이다(출처는 반지름 1)."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 외적 $\times$는 [[cross-product|외적]], $k$번 연속미분가능한 미분동형은 [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]], 그래프 매개화는 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (1)의 것이다. $e_1$, $e_2$, $e_3$은 $\mathbb{R}^3$의 [[standard-basis|표준기저]]이고, 열린 공 $B(c, r)$는 [[open-ball]]의 것이다. $y \in \mathbb{R}^3$의 $m$에서의 값을 $y_m$으로 쓰고, $\mathbf{x}$의 $m$번째 성분 함수를 $\mathbf{x}_m$으로 쓴다. $\mathbb{R}^3$의 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를 준다.

아래에서 $k$는 자연수이고, $U$는 $\mathbb{R}^2$의 열린집합, $\mathbf{x} : U \to \mathbb{R}^3$은 $k$번 연속미분가능한 정칙 매개 곡면, $p \in U$이며, $n = \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)$이고 $n$의 $l$에서의 값을 $n_l$로 쓴다. $l \in \{1, 2, 3\}$마다 $(l, s, t)$가 $(1, 2, 3)$, $(2, 3, 1)$, $(3, 1, 2)$ 가운데 하나가 되도록 $s$, $t$를 정한다. 곧 $l = 1$이면 $(s, t) = (2, 3)$, $l = 2$이면 $(s, t) = (3, 1)$, $l = 3$이면 $(s, t) = (1, 2)$이다.

1. (어느 성분이 $0$이 아닌가)
   - (i) $n_1$, $n_2$, $n_3$ 가운데 $0$이 아닌 것이 있다.
   - (ii) $l \in \{1, 2, 3\}$이면 첫째 행이 $(\partial_1 \mathbf{x}_s(p),\ \partial_2 \mathbf{x}_s(p))$이고 둘째 행이 $(\partial_1 \mathbf{x}_t(p),\ \partial_2 \mathbf{x}_t(p))$인 $2 \times 2$ 행렬의 행렬식은 $n_l$이다.
   - (iii) $n_l \ne 0$인 것은 정확히 $e_l \notin T_p\mathbf{x}$일 때이다.
2. (국소 그래프 꼴) $l \in \{1, 2, 3\}$에서 $n_l \ne 0$이고, $O$가 $p \in O \subseteq U$인 열린집합이라 하자. 그러면 $p \in V \subseteq O$인 열린집합 $V$, $\mathbb{R}^2$의 열린집합 $W$, $k$번 연속미분가능한 함수 $h : W \to \mathbb{R}$가 있어 다음이 모두 성립한다. 이때 $V$를 $p$를 중심으로 하는 열린 공으로 잡을 수 있다.
   - (i) $q \in V$에서의 값이 $(\mathbf{x}_s(q),\ \mathbf{x}_t(q))$인 함수 $\varphi : V \to W$는 $V$에서 $W$로의 $k$번 연속미분가능한 미분동형이다.
   - (ii) 모든 $w \in W$에서 $\mathbf{x}(\varphi^{-1}(w))$의 $s$, $t$, $l$에서의 값은 차례로 $w_1$, $w_2$, $h(w)$이다.
   - (iii) $\{\mathbf{x}(q) : q \in V\} = \{y \in \mathbb{R}^3 : (y_s, y_t) \in W,\ y_l = h((y_s, y_t))\}$이다.
   - (iv) $\mathbf{x}$를 $V$로 제한한 $\mathbf{x}|_V$는 단사이고, $\mathbf{x}(V)$의 점 $y$에서의 값이 $\varphi^{-1}((y_s, y_t))$인 함수 $\mathbf{x}(V) \to V$는 $\mathbf{x}|_V$를 $V \to \mathbf{x}(V)$로 본 전단사의 역함수이며 연속이다.
   - (v) $l = 3$이면 $\varphi(q) = (\mathbf{x}_1(q),\ \mathbf{x}_2(q))$이고, $\mathbf{y}$를 $h$의 그래프 매개화라 하면 모든 $q \in V$에서 $\mathbf{x}(q) = \mathbf{y}(\varphi(q))$이다. 곧 $\mathbf{x}|_V$는 $\mathbf{y}$의 매개변수를 $\varphi$로 바꾼 매개 곡면([[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 (2)의 (ii))이다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a $k$ times continuously differentiable regular parametrized surface, $p \in U$, $n = \partial_1\mathbf{x}(p) \times \partial_2\mathbf{x}(p)$ with components $n_l$, and for each $l$ let $(l, s, t)$ be a cyclic permutation of $(1, 2, 3)$.

1. (i) Some $n_l$ is nonzero. (ii) The determinant of the $2 \times 2$ matrix with rows $(\partial_1\mathbf{x}_s(p), \partial_2\mathbf{x}_s(p))$ and $(\partial_1\mathbf{x}_t(p), \partial_2\mathbf{x}_t(p))$ is $n_l$. (iii) $n_l \ne 0$ exactly when $e_l \notin T_p\mathbf{x}$.
2. (Local graph form) Let $n_l \ne 0$ and let $O$ be an open set with $p \in O \subseteq U$. Then there are an open set $V$ with $p \in V \subseteq O$ (which may be taken to be an open ball centered at $p$), an open set $W \subseteq \mathbb{R}^2$ and a $k$ times continuously differentiable $h : W \to \mathbb{R}$ such that: (i) $\varphi(q) = (\mathbf{x}_s(q), \mathbf{x}_t(q))$ defines a $k$ times continuously differentiable diffeomorphism $\varphi : V \to W$; (ii) for $w \in W$ the $s$-, $t$- and $l$-components of $\mathbf{x}(\varphi^{-1}(w))$ are $w_1$, $w_2$, $h(w)$; (iii) $\mathbf{x}(V) = \{y : (y_s, y_t) \in W,\ y_l = h((y_s, y_t))\}$; (iv) $\mathbf{x}|_V$ is injective and its inverse on $\mathbf{x}(V)$, whose value at $y$ is $\varphi^{-1}((y_s, y_t))$, is continuous; (v) if $l = 3$, then $\mathbf{x}(q) = \mathbf{y}(\varphi(q))$ for the graph parametrization $\mathbf{y}$ of $h$, so $\mathbf{x}|_V$ is obtained from $\mathbf{y}$ by changing the parameters by $\varphi$.
:::

## 직관

정칙 매개 곡면을 한 점 근처에서 들여다보면, 접평면 안에 놓이지 않은 좌표축이 적어도 하나 있습니다. 그 축 방향을 높이로 보고 나머지 두 좌표 평면에 곡면 조각을 내려 비추면, 내려 비춘 그림자는 매개변수 영역을 거의 그대로 옮긴 모양이 됩니다. 접평면이 그 축에 나란하지 않으니 비추는 사이에 넓이가 짓눌리지 않기 때문입니다. 그러면 그림자의 점마다 그 위의 곡면 점이 하나뿐이고, 곡면 조각은 그림자 위에서 정의된 함수의 그래프가 됩니다.

"짓눌리지 않는다"를 식으로 쓴 것이 (1)의 (ii)입니다. 두 좌표 $(\mathbf{x}_s, \mathbf{x}_t)$로 가는 사상의 야코비 행렬식이 바로 외적의 $l$번째 성분이므로, 그 성분이 $0$이 아니면 역함수 정리가 그림자에서 매개변수로 돌아가는 사상 $\varphi^{-1}$를 줍니다. 높이 함수 $h$는 그림자의 점에서 매개변수로 돌아간 뒤 $\mathbf{x}_l$을 읽은 것입니다.

이것은 한 점 근처의 이야기입니다. 구면 좌표처럼 곡면 전체를 여러 번 덮는 매개 곡면도 작은 근방에서는 단사이고 역이 연속이며(아래 반례), 다음 항목인 [[transition-map-of-parametrizations|두 매개화의 전이 사상]]은 이 (iv)를 써서 두 매개화 사이의 바꾸기가 미분동형임을 보입니다.

## 증명

:::idea
두 좌표 $(\mathbf{x}_s, \mathbf{x}_t)$로 가는 사상 $f$의 야코비 행렬식이 외적의 $l$번째 성분이라는 것을 확인하고, $f$에 $k$번 연속미분가능한 역함수 정리를 쓴다. 높이 함수는 $h = \mathbf{x}_l \circ \varphi^{-1}$이다.
:::

:::proof
이 증명에서 $a_{m,j} = \partial_j \mathbf{x}_m(p)$로 쓴다($m \in \{1, 2, 3\}$, $j \in \{1, 2\}$). [[jacobian-matrix|야코비 행렬]]의 (1)에 의해 $\partial_j \mathbf{x}(p)$의 $m$번째 성분은 $a_{m,j}$이다.

**(1).** (i) $\mathbf{x}$는 정칙이므로 $n \ne 0_{\mathbb{R}^3}$이고, $\mathbb{R}^3$의 두 원소는 세 성분이 모두 같을 때 같으므로([[real-function-space|실숫값 함수의 공간]]) $n$의 성분 가운데 $0$이 아닌 것이 있다.

(ii) [[cross-product|외적]]의 정의에 의해 $(l, s, t)$가 $(1, 2, 3)$, $(2, 3, 1)$, $(3, 1, 2)$ 가운데 하나이면 $n_l = a_{s,1}a_{t,2} - a_{t,1}a_{s,2}$이다. 주어진 행렬의 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$ 성분은 차례로 $a_{s,1}$, $a_{s,2}$, $a_{t,1}$, $a_{t,2}$이므로 [[determinant|행렬식]]의 (4)에 의해 그 행렬식은 $a_{s,1}a_{t,2} - a_{t,1}a_{s,2} = n_l$이다.

(iii) [[tangent-plane-of-parametrized-surface|접평면]]의 (3)에 의해 $e_l \in T_p\mathbf{x}$인 것은 정확히 $\langle e_l, n \rangle = 0$일 때이고, [[standard-inner-product|표준내적]]의 (2)에 의해 $\langle e_l, n \rangle = n_l$이다.

**(2).** $q \in U$에서의 값이 $(\mathbf{x}_s(q),\ \mathbf{x}_t(q))$인 사상을 $f : U \to \mathbb{R}^2$라 하자. $f$의 성분 함수 $\mathbf{x}_s$, $\mathbf{x}_t$는 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 사상에 대한 정의에 의해 $k$번 연속미분가능하므로 $f$도 $k$번 연속미분가능하다. [[jacobian-matrix|야코비 행렬]]의 (2)에 의해 $[Df(p)]$의 $(1, j)$ 성분은 $\partial_j \mathbf{x}_s(p)$, $(2, j)$ 성분은 $\partial_j \mathbf{x}_t(p)$이므로 $[Df(p)]$는 (1)의 (ii)의 행렬이고 그 행렬식은 $n_l \ne 0$이다. [[determinant-and-invertibility|행렬식과 가역성]]의 (1)에 의해 $[Df(p)]$는 가역이고, [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 $Df(p)$는 가역이다.

[[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (2)에 의해 [[inverse-function-theorem|다변수 역함수 정리]]의 (1)을 만족하는 열린집합 $V$, $W$가 있고, 그 정리의 (3)에 의해 $V \subseteq O$이고 $V$가 $p$를 중심으로 하는 열린 공이 되게 잡을 수 있다. 곧 $p \in V \subseteq O \subseteq U$, $W = f(V)$이고 $f|_V$는 단사이며, 그 역함수 $g : W \to V$는 ($W$에서 $\mathbb{R}^2$로의 사상으로 보아) $k$번 연속미분가능하다. $h = \mathbf{x}_l \circ g : W \to \mathbb{R}$로 두면, $g$의 값은 $V \subseteq U$에 있고 $\mathbf{x}_l$은 $k$번 연속미분가능하므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (5)에 의해 $h$는 $k$번 연속미분가능하다.

(i) $\varphi$는 $f$를 $V$로 제한하고 공역을 $W$로 둔 것이다. 역함수 정리의 (1)에 의해 $\varphi$는 전단사이고 그 역함수는 $g$이다. $V$에서 $\mathbb{R}^2$로의 사상으로 본 $\varphi$는 $f|_V$이므로 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (3)에 의해 $k$번 연속미분가능하고, $\varphi^{-1} = g$도 $k$번 연속미분가능하다. 따라서 미분동형의 정의의 (가), (나), (다)가 성립한다.

(ii) $w \in W$이고 $q = g(w)$이면 $\varphi(q) = w$이므로 $\mathbf{x}_s(q) = w_1$, $\mathbf{x}_t(q) = w_2$이고, $\mathbf{x}_l(q) = \mathbf{x}_l(g(w)) = h(w)$이다.

(iii) $q \in V$이고 $y = \mathbf{x}(q)$이면 $(y_s, y_t) = \varphi(q) \in W$이고 $y_l = \mathbf{x}_l(q) = \mathbf{x}_l(g(\varphi(q))) = h(\varphi(q)) = h((y_s, y_t))$이다. 거꾸로 $y$가 오른쪽 집합의 원소이면 $w = (y_s, y_t) \in W$이고 $q = g(w) \in V$이며, (ii)에 의해 $\mathbf{x}(q)$의 $s$, $t$, $l$에서의 값은 차례로 $y_s$, $y_t$, $h(w) = y_l$이므로 $\mathbf{x}(q) = y$이다.

(iv) $q$, $q' \in V$에서 $\mathbf{x}(q) = \mathbf{x}(q')$이면 $\varphi(q) = \varphi(q')$이므로 $q = q'$이다. $\mathbf{x}(V)$의 점 $y$에서의 값이 $g((y_s, y_t))$인 함수를 $\rho : \mathbf{x}(V) \to V$라 하자((iii)에 의해 $(y_s, y_t) \in W$이다). $q \in V$이면 $\rho(\mathbf{x}(q)) = g(\varphi(q)) = q$이고, $y = \mathbf{x}(q) \in \mathbf{x}(V)$이면 $\mathbf{x}(\rho(y)) = \mathbf{x}(q) = y$이므로 $\rho$는 $\mathbf{x}|_V : V \to \mathbf{x}(V)$의 역함수이다.

$\rho$의 연속: $y \in \mathbf{x}(V)$이고 $\varepsilon > 0$이라 하자. $g$는 연속이므로([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (iii)) [[continuity-in-metric-spaces|거리공간 사이의 연속]]의 (1)의 (c)에 의해 $\lVert w' - (y_s, y_t) \rVert < \delta$인 모든 $w' \in W$에서 $\lVert g(w') - g((y_s, y_t)) \rVert < \varepsilon$인 $\delta > 0$이 있다. $y' \in \mathbf{x}(V)$이고 $\lVert y' - y \rVert < \delta$이면, [[norm-in-inner-product-space|노름]]의 (8)에 의해
$$
\begin{aligned}
&\lVert (y'_s, y'_t) - (y_s, y_t) \rVert^2 \\
&\quad = (y'_s - y_s)^2 + (y'_t - y_t)^2 \\
&\quad \le \lVert y' - y \rVert^2 < \delta^2
\end{aligned}
$$
이므로 $\lVert \rho(y') - \rho(y) \rVert < \varepsilon$이다. 같은 항목의 (2)에 의해 $\rho$는 연속이다.

(v) $l = 3$이면 $(s, t) = (1, 2)$이다. $q \in V$이면 $\mathbf{y}(\varphi(q)) = (\mathbf{x}_1(q),\ \mathbf{x}_2(q),\ h(\varphi(q)))$이고 $h(\varphi(q)) = \mathbf{x}_3(g(\varphi(q))) = \mathbf{x}_3(q)$이므로 $\mathbf{y}(\varphi(q)) = \mathbf{x}(q)$이다. $\mathbf{y}$는 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (1)에 의해 $W$ 위의 $k$번 연속미분가능한 정칙 매개 곡면이고 $\varphi$는 (i)의 미분동형이므로, 이것이 매개변수 바꾸기의 (2)의 (ii)의 꼴이다. $\blacksquare$
:::

## 예시와 반례

:::example[적도 위의 점 근처에서 구면 좌표가 그리는 그래프]
[[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (4)의 구면 좌표 $\mathbf{x}(p) = r(\cos p_1 \cos p_2,\ \cos p_1 \sin p_2,\ \sin p_1)$($r > 0$)과 $p = (0, 0)$을 보자. 같은 항목의 편도함수 식과 [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $\partial_1 \mathbf{x}(p) = (0, 0, r)$, $\partial_2 \mathbf{x}(p) = (0, r, 0)$이고, 외적의 정의대로 계산하면 $n = (-r^2, 0, 0)$이다. 따라서 (2)를 쓸 수 있는 것은 $l = 1$뿐이고 $(s, t) = (2, 3)$이다. 곧 점 $(r, 0, 0)$ 근처의 구면을 $yz$ 좌표 위의 그래프 $y_1 = h((y_2, y_3))$로 본다.

$O = B((0, 0), \pi/2)$로 두고 (2)를 쓰면 $V \subseteq O$, $W$, $h$가 있고 $\varphi(q) = (r\cos q_1 \sin q_2,\ r\sin q_1)$이다. $q \in V$이면 $|q_1|, |q_2| \le \lVert q \rVert < \pi/2$이므로 [[definition-of-pi|원주율의 정의]]의 (2)의 (iii)에 의해 $\cos q_1 > 0$, $\cos q_2 > 0$이고, 따라서 $\mathbf{x}_1(q) > 0$이다. 같은 항목의 (4)의 $\lVert \mathbf{x}(q) \rVert = r$에서 $\mathbf{x}_1(q)^2 = r^2 - \mathbf{x}_2(q)^2 - \mathbf{x}_3(q)^2$이므로, $w = \varphi(q)$에서
$$
h(w) = \mathbf{x}_1(q) = \sqrt{r^2 - w_1^2 - w_2^2}
$$
이다([[square-root-exists|제곱근의 존재]]의 제곱근은 $0$ 이상인 하나뿐인 수이다). 매개 곡면의 예의 (3)의 위반구를 $e_1$ 쪽으로 눕힌 모양이다.
:::

:::counterexample[띠 전체를 V로 잡을 수 없는 구면 좌표]
(2)는 $p$의 근방 $V$를 주는 정리이고, $V$를 $\mathbf{x}$가 정칙인 열린집합 전체로 잡을 수 있다는 정리가 아니다. 구면 좌표를 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (4)의 띠 $S = \{p : |p_1| < \pi/2\}$로 제한한 $\mathbf{x}|_S$는 정칙이고 $p = (0, 0)$에서 $n_1 \ne 0$이다(위 예시). 그러나 같은 항목의 (4)에 의해 $\mathbf{x}((0, 0)) = \mathbf{x}((0, 2\pi))$이고 $(0, 0) \ne (0, 2\pi)$이므로 $\mathbf{x}|_S$는 단사가 아니다. (2)의 (iv)에 의해 $\mathbf{x}$는 $V$ 위에서 단사이므로, 어느 $l$로도 $V = S$인 (2)의 결론은 성립하지 않는다.
:::

## 확인 질문

:::check[매개 곡면의 예의 (5)의 원기둥에서 $p = (0, 0)$일 때 (2)를 쓸 수 있는 $l$은 무엇이고, $O = B((0, 0), \pi/2)$로 잡으면 $h$는 무엇인가?]
원기둥의 외적은 $(-r\cos p_2,\ -r\sin p_2,\ 0)$이므로 $p = (0, 0)$에서 $n = (-r, 0, 0)$이고 $l = 1$뿐이다. $(s, t) = (2, 3)$이고 $\varphi(q) = (r\sin q_2,\ q_1)$이다. $q \in V \subseteq O$이면 $|q_2| < \pi/2$이므로 $\mathbf{x}_1(q) = r\cos q_2 > 0$이고, [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\mathbf{x}_1(q)^2 + \mathbf{x}_2(q)^2 = r^2$이다. 따라서 $w = \varphi(q)$에서 $h(w) = \sqrt{r^2 - w_1^2}$이다. $h$는 $w_2$(높이)에 기대지 않는다.
:::

:::check[$h$의 그래프 매개화 $\mathbf{y}$ 자신에 $l = 3$으로 (2)를 쓰면 $\varphi$와 높이 함수는 무엇인가?]
그래프 매개화의 외적은 $(-\partial_1 h(p), -\partial_2 h(p), 1)$이므로 모든 점에서 $n_3 = 1 \ne 0$이다. $\varphi(q) = (\mathbf{y}_1(q), \mathbf{y}_2(q)) = q$이므로 $\varphi$는 $V$ 위의 항등함수이고, 높이 함수는 $\mathbf{y}_3(\varphi^{-1}(w)) = h(w)$, 곧 $h$를 $W = V$로 제한한 것이다.
:::
