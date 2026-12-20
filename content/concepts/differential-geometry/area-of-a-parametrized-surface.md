---
title: 매개 곡면의 넓이
title_en: Area of a Parametrized Surface
aliases: [매개 곡면의 넓이, 곡면의 넓이, 곡면적, 넓이 요소, surface area, area of a parametrized surface, area element]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "정칙 매개 곡면 𝐱 : U → ℝ³ 와 매개변수 영역 안의 콤팩트하고 조르당 가측인 집합 S 에서, 연속함수 √(E_𝐱G_𝐱 − F_𝐱²) = ‖∂₁𝐱 × ∂₂𝐱‖ 의 S 위의 적분을 𝐱 의 S 위의 넓이 Area(𝐱; S) 로 정의한다. 넓이가 0 인 것은 S 의 부피가 0 일 때이고, 부피가 0 인 곳에서 겹치는 두 집합에서 더해지며, 강체 운동으로 바뀌지 않고 a𝐱 + b 에서 a² 배가 된다. 좌표 직사각형 위에서는 반복 적분이고, 회전면에서는 (d − c)∫α₁‖α′‖ 이다. 구면의 띠, 원기둥, 원환면의 넓이를 계산한다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, compact-space, extreme-value-theorem-for-compact-spaces, upper-bound-and-supremum, k-times-continuously-differentiable, closed-box-in-rn, rn-identifications-and-concatenation, jordan-measurable-set, jordan-measurable-set-operations, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, riemann-integral-on-a-box, iterated-integrals-on-a-box, riemann-integral-on-a-box-in-low-dimensions, riemann-integral, linearity-of-the-integral, fundamental-theorem-of-calculus-first-form, cosine-and-sine, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, definition-of-pi, periodicity-of-trigonometric-functions, square-root-exists, rigid-motion-of-rn, regular-parametrized-surface, examples-of-parametrized-surfaces, surface-of-revolution, first-fundamental-form]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, p.40–41, Exercises 2.1 의 4, p.41, Exercises 2.1 의 16, p.43; 3.1 Holonomy and the Gauss-Bonnet Theorem, p.82"
    checked: original
    note: "출처는 1절 끝에서 EG − F² = ‖x_u × x_v‖² > 0 을 적고, 매개 곡면 x : U → M 의 넓이를 이중적분 ∬_U ‖x_u × x_v‖ du dv = ∬_U √(EG − F²) du dv 로 계산한다는 것을 독자에게 상기시킨다(p.40–41). 출처는 적분하는 집합을 매개변수 영역 U 로 두고 그 집합에 조건을 적지 않는다. 이 항목은 콤팩트하고 조르당 가측인 S ⊆ U 에만 넓이를 정의한다. 3장 1절(p.82)은 같은 식을 넓이 요소 dA = ‖x_u × x_v‖ du dv = √(EG − F²) du dv 로 다시 적는다. Exercises 2.1 의 4 는 (a) 원환면 x(u, v) = ((a + b cos u) cos v, (a + b cos u) sin v, b sin u) 의 0 ≤ u, v ≤ 2π 위의 넓이, (b) 나선면의 1 < u < 3, 0 ≤ v ≤ 2π 위의 넓이, (c) 구면 x(u, v) = a(sin u cos v, sin u sin v, cos u) 의 0 ≤ u₀ ≤ u ≤ u₁ ≤ π, 0 ≤ v ≤ 2π 위의 넓이(zone)를 구하게 하고, 각주 3 에서 두 평행 평면 사이의 구면의 넓이가 평면 사이의 거리에만 기댄다는 결과를 얻게 될 것이라고 적는다(p.41). 이 항목의 (7)의 (iii)은 (a)의 넓이를 이 항목의 매개화로 계산한 것이고, (7)의 (ii)와 예 '구면의 띠와 구 전체에 다가가기' 는 (c)와 각주 3 의 내용을 위도 p₁ 으로 매개화한 구면 좌표에서 계산한 것이다. (c)에서 u₀ = 0 이나 u₁ = π 를 허락하면 그 점에서 sin u = 0 이어서 x_v = 0 이고 x_u × x_v = 0 이다. Exercises 2.1 의 16 a(p.43)는 현수면 x(u, v) = (a cosh u cos v, a cosh u sin v, au) 의 |u| ≤ 1/a 인 부분의 넓이를 구하게 한다."
  - ref: petrunin-curves-and-surfaces
    loc: "9 First-order structure, D Differential of map, p.86, first-order.tex:213–223; E Surface integral and area, p.86–88, first-order.tex:226–252, 9.9 Theorem, first-order.tex:279–310; A.17 Lemma 의 증명, p.178, prelim.tex:354–362"
    checked: original
    note: "출처는 차트 s 에서 jac s = |s_v × s_u| = √(⟨s_u, s_u⟩⟨s_v, s_v⟩ − ⟨s_u, s_v⟩²) 를 적고(p.86), 곡면 Σ 의 보렐 집합 R 이 한 차트 s : U → Σ 의 상에 들 때 ∬_R h := ∬_{s⁻¹(R)} h ∘ s · jac s du dv 로 정의한 뒤, 넓이를 area R = ∬_R 1 로 정의한다(p.86–87). 그 정의가 차트에 기대지 않는다는 것은 'By the substitution rule' 이라고만 한다. 출처는 넓이를 곡면(점의 집합)의 영역 R 에 붙이고, 이 항목은 매개 곡면과 매개변수 영역의 집합 S 에 붙인다. 그래서 𝐱 가 S 위에서 단사가 아니면 이 항목의 넓이는 같은 점을 여러 번 센다(반례 '상이 같아도 넓이가 다른 두 상자'). 출처 9.9 Theorem(p.87–88)은 넓이 범함수의 시그마 가법성, 길이를 늘이지 않는 사상에 대한 단조성, 단위 정사각형의 넓이 1 을 진술하고 증명은 책의 범위를 넘는다고 적는다. 이 항목의 (3)은 부피가 0 인 곳에서만 겹치는 두 집합의 가법성이고, (7)의 (i)은 평면 매개화에서 넓이가 부피와 같다는 것이다. 부록 A.17 Lemma 의 증명(p.178)은 단위 구의 넓이 4π 와 두 경선 사이의 조각 S_α 의 넓이 2α 를 쓴다. 예 '구면의 띠와 구 전체에 다가가기' 의 값 4πr² cos δ 와 그 예의 경선 사이 조각의 값은 r = 1 에서 δ 가 0 에 가까울수록 그 두 값에 가까워진다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]]의 것이다. $\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 주고, 콤팩트 부분집합은 [[compact-space]]의 것이다. 닫힌 상자와 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]], 조르당 가측과 부피가 $0$인 집합은 [[jordan-measurable-set|조르당 가측 집합과 부피]], "$S$ 위에서 리만 적분가능"과 적분 $\int_S h$, 적분 변수를 밝힌 $\int_S h(p)\,dp$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. 구간 위의 적분 $\int_a^b$는 [[riemann-integral|리만 적분]], $te_1$과 $\mathbb{R}^2$의 원소 $(s, t)$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2), (3)의 것이다. $U$는 $\mathbb{R}^2$의 열린집합이다.

**넓이.** $\mathbf{x} : U \to \mathbb{R}^3$이 정칙 매개 곡면이고, $S \subseteq U$가 $\mathbb{R}^2$의 콤팩트 부분집합이며 조르당 가측이라 하자. 아래 (1)에 의해 $p$에서의 값이 $\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}$인 함수는 $S$ 위에서 리만 적분가능하다. 그 적분
$$
\begin{aligned}
&\operatorname{Area}(\mathbf{x}; S) \\
&\quad = \int_S \sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}\,dp
\end{aligned}
$$
를 $\mathbf{x}$의 $S$ **위의 넓이**(area of $\mathbf{x}$ over $S$)라 한다. 이 넓이는 매개 곡면 $\mathbf{x}$와 매개변수 영역의 집합 $S$로 정해지고, 상 $\mathbf{x}(S)$만으로 정해지는 수가 아니다. $\mathbf{x}$가 $S$ 위에서 단사가 아니면 같은 점을 여러 번 센다. 콤팩트가 아니거나 조르당 가측이 아닌 $S$에는 넓이를 정의하지 않는다.

다음이 성립한다. 아래에서 $\mathbf{x} : U \to \mathbb{R}^3$은 정칙 매개 곡면이다.

1. (잘 정의됨) $S \subseteq U$가 콤팩트하고 조르당 가측이면, $p$에서의 값이 $\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}$인 함수 $S \to \mathbb{R}$는 연속이고 유계이며 $S$ 위에서 리만 적분가능하다. $0 \le \operatorname{Area}(\mathbf{x}; S)$이고
   $$
   \begin{aligned}
   &\operatorname{Area}(\mathbf{x}; S) \\
   &\quad = \int_S \lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert\,dp
   \end{aligned}
   $$
   이다.
2. (부피와의 비교) $S \subseteq U$가 콤팩트하고 조르당 가측이라 하자.
   - (i) 실수 $m$, $M$이 $S$의 모든 점 $p$에서 $m \le \sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2} \le M$을 만족하면 $m \operatorname{vol}(S) \le \operatorname{Area}(\mathbf{x}; S) \le M \operatorname{vol}(S)$이다.
   - (ii) $\operatorname{Area}(\mathbf{x}; S) = 0$인 것은 정확히 $\operatorname{vol}(S) = 0$일 때이다. 특히 $\operatorname{Area}(\mathbf{x}; \emptyset) = 0$이다.
3. (가법성과 단조성) $S$, $T \subseteq U$가 콤팩트하고 조르당 가측이라 하자.
   - (i) $S \cup T$는 콤팩트하고 조르당 가측이다. $S \cap T$가 부피가 $0$인 집합이면 $\operatorname{Area}(\mathbf{x}; S \cup T) = \operatorname{Area}(\mathbf{x}; S) + \operatorname{Area}(\mathbf{x}; T)$이다.
   - (ii) $T \subseteq S$이면 $\operatorname{Area}(\mathbf{x}; T) \le \operatorname{Area}(\mathbf{x}; S)$이다.
4. (제한, 강체 운동, 수배) $S \subseteq U$가 콤팩트하고 조르당 가측이라 하자.
   - (i) $V$가 열린집합이고 $S \subseteq V \subseteq U$이면 $\operatorname{Area}(\mathbf{x}|_V; S) = \operatorname{Area}(\mathbf{x}; S)$이다.
   - (ii) $f$가 $\mathbb{R}^3$의 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]이면 $\operatorname{Area}(f \circ \mathbf{x}; S) = \operatorname{Area}(\mathbf{x}; S)$이다.
   - (iii) $a \ne 0$인 실수 $a$와 $b \in \mathbb{R}^3$에 대하여 $\operatorname{Area}(a\mathbf{x} + b; S) = a^2 \operatorname{Area}(\mathbf{x}; S)$이다.
5. (좌표 직사각형) $a < b$, $c < d$인 실수에 대하여
   $$
   \begin{aligned}
   T = \{&p \in \mathbb{R}^2 : a \le p_1 \le b, \\
   &c \le p_2 \le d\}
   \end{aligned}
   $$
   가 $U$에 포함된다고 하자. $T$는 $(a, c)$와 $(b, d)$가 정하는 비퇴화 닫힌 상자이고, 콤팩트하며 조르당 가측이다. $g(p) = \sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}$로 쓰면, 모든 $s \in [a, b]$에서 $t$에서의 값이 $g((s, t))$인 함수 $[c, d] \to \mathbb{R}$는 리만 적분가능하고, $s$에서의 값이 $\int_c^d g((s, t))\,dt$인 함수 $[a, b] \to \mathbb{R}$는 연속이며
   $$
   \begin{aligned}
   &\operatorname{Area}(\mathbf{x}; T) \\
   &\quad = \int_a^b \Bigl( \int_c^d g((s, t))\,dt \Bigr)\,ds
   \end{aligned}
   $$
   이다. 이런 $T$를 $\mathbf{x}$의 **좌표 직사각형**이라 부른다.
6. (회전면) $\mathbf{x}_\alpha : U_I \to \mathbb{R}^3$이 [[surface-of-revolution|회전면]]의 회전면이고, $a < b$, $c < d$이며 $[a, b] \subseteq I$라 하자. (5)의 $T$는 $U_I$에 포함되고
   $$
   \begin{aligned}
   &\operatorname{Area}(\mathbf{x}_\alpha; T) \\
   &\quad = (d - c) \int_a^b \alpha_1(s)\,\lVert \alpha'(s) \rVert\,ds
   \end{aligned}
   $$
   이다.
7. (예) 아래 (ii)–(iv)의 매개 곡면은 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 것이고, $T$는 (5)의 좌표 직사각형이다.
   - (i) (평면) $\mathbf{x}(p) = (p_1, p_2, 0)$이면, $U = \mathbb{R}^2$ 안의 콤팩트하고 조르당 가측인 모든 $S$에서 $\operatorname{Area}(\mathbf{x}; S) = \operatorname{vol}(S)$이다.
   - (ii) (구면의 띠) $r > 0$이고 $\mathbf{x}$가 그 항목의 (4)의 구면 좌표를 띠 $W = \{p \in \mathbb{R}^2 : |p_1| < \pi/2\}$로 제한한 것이며, $-\pi/2 < a < b < \pi/2$이면 $\operatorname{Area}(\mathbf{x}; T) = r^2 (d - c)(\sin b - \sin a)$이다.
   - (iii) (회전 원환면) $0 < r < R$이고 $\mathbf{x}$가 그 항목의 (8)의 회전 원환면이면 $\operatorname{Area}(\mathbf{x}; T) = r(d - c)\bigl(R(b - a) + r(\sin b - \sin a)\bigr)$이다. 특히 $a = c = 0$, $b = d = 2\pi$이면 $\operatorname{Area}(\mathbf{x}; T) = 4\pi^2 Rr$이다.
   - (iv) (원기둥) $r > 0$이고 $\mathbf{x}$가 그 항목의 (5)의 원기둥이면 $\operatorname{Area}(\mathbf{x}; T) = r(b - a)(d - c)$이다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a regular parametrized surface and $S \subseteq U$ a compact Jordan measurable set. The function $\sqrt{E_{\mathbf{x}}G_{\mathbf{x}} - F_{\mathbf{x}}^2}$ is Riemann integrable on $S$, and its integral $\operatorname{Area}(\mathbf{x}; S)$ is the **area of $\mathbf{x}$ over $S$**. It depends on $\mathbf{x}$ and $S$, not only on the image; points are counted with multiplicity when $\mathbf{x}$ is not injective on $S$. No area is defined for other sets.

1. The integrand is continuous and bounded on $S$; $\operatorname{Area}(\mathbf{x}; S) = \int_S \lVert \partial_1 \mathbf{x} \times \partial_2 \mathbf{x} \rVert \ge 0$.
2. $m \operatorname{vol}(S) \le \operatorname{Area}(\mathbf{x}; S) \le M \operatorname{vol}(S)$ for bounds $m$, $M$ of the integrand; the area is $0$ exactly when $\operatorname{vol}(S) = 0$.
3. $S \cup T$ is compact and Jordan measurable, and the area is additive when $S \cap T$ has content zero; it is monotone in $S$.
4. It is unchanged by restriction to an open $V \supseteq S$ and by rigid motions, and is multiplied by $a^2$ for $a\mathbf{x} + b$.
5. On a coordinate rectangle $T = [a, b] \times [c, d] \subseteq U$ the area is the iterated integral $\int_a^b \bigl(\int_c^d \sqrt{EG - F^2}((s, t))\,dt\bigr)\,ds$.
6. For a surface of revolution, $\operatorname{Area}(\mathbf{x}_\alpha; T) = (d - c)\int_a^b \alpha_1 \lVert \alpha' \rVert$.
7. Examples: the plane $(p_1, p_2, 0)$ gives $\operatorname{vol}(S)$; a zone of the sphere gives $r^2(d - c)(\sin b - \sin a)$; the torus gives $r(d - c)(R(b - a) + r(\sin b - \sin a))$, in particular $4\pi^2 Rr$; the cylinder gives $r(b - a)(d - c)$.
:::

## 직관

곡면을 매개변수 평면의 작은 정사각형들로 나눠 생각해 봅시다. 점 $p$ 근처의 변의 길이가 $h$인 정사각형은 곡면 위에서 거의 두 벡터 $h\,\partial_1 \mathbf{x}(p)$와 $h\,\partial_2 \mathbf{x}(p)$가 만드는 평행사변형으로 옮겨집니다. 그 평행사변형의 넓이는 외적의 노름 $h^2\lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert$이고, 이것은 [[first-fundamental-form|제1 기본 형식]]의 (3)에 의해 $h^2\sqrt{EG - F^2}$입니다. 정사각형의 넓이 $h^2$에 곱해지는 배율 $\sqrt{EG - F^2}$을 모두 더한 것, 곧 그 적분을 곡면의 넓이로 삼습니다. 이 그림은 정의를 고른 까닭일 뿐이고, 아래의 성질은 모두 적분의 성질에서 나옵니다.

배율 $\sqrt{EG - F^2}$은 $E$, $F$, $G$만으로 정해지므로, 넓이도 길이처럼 매개변수 평면의 좌표만 가진 사람이 잴 수 있는 양입니다. 넓이를 매개변수 영역의 집합에 붙이는 까닭은 이 강의의 매개 곡면이 단사가 아닐 수 있기 때문입니다. 원기둥을 두 바퀴 감는 집합에서는 넓이가 두 배로 셉니다.

## 증명

:::idea
(1)은 콤팩트 집합 위의 연속함수가 유계라는 것과 조르당 가측 집합 위의 연속인 유계 함수가 적분가능하다는 것이다. (2)–(4)는 적분의 단조성, 가법성과 피적분함수의 비교이고, (5)는 좌표 직사각형이 $\mathbb{R}^1$의 두 닫힌 상자를 이어 붙인 상자라서 반복 적분을 쓸 수 있다는 것이다. (6), (7)은 (5)에서 안쪽 적분이 상수인 경우를 계산한 것이다.
:::

:::proof
이 증명에서 $g$는 (5)에서처럼 $p$에서의 값이 $\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}$인 함수 $U \to \mathbb{R}$이다. [[first-fundamental-form|제1 기본 형식]]의 (5)에 의해 $g$는 연속이고 값이 모두 양수이며, 모든 $p$에서 $g(p) = \lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert$이다.

**(1).** 연속함수 $g$를 $S$로 제한한 $g|_S$는 연속이다. $S = \emptyset$이면 $g|_S$는 유계이다(조건이 비어 있다). $S \ne \emptyset$이면 $S$는 콤팩트 공간이므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)에 의해 $g(S)$는 유계이고, $g$의 값이 양수이므로 $S$의 모든 점에서 $|g(p)| = g(p) \le \max g(S)$이다. 따라서 $g|_S$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 뜻으로 유계이고, 그 항목의 (5)에 의해 $S$ 위에서 리만 적분가능하다. $g$의 값이 $0$ 이상이므로 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (2)에 의해 $0 \le \int_S g$이다. 두 피적분함수는 같은 함수이므로 두 적분은 같다.

**(2).** (i) 조르당 가측 집합 위의 적분의 성질의 (2)이다.

(ii) $\operatorname{vol}(S) = 0$이면 같은 항목의 (2)의 마지막 문장에 의해 $\operatorname{Area}(\mathbf{x}; S) = 0$이다. 특히 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (3)에 의해 $\operatorname{vol}(\emptyset) = 0$이므로 $\operatorname{Area}(\mathbf{x}; \emptyset) = 0$이다. 거꾸로 $\operatorname{vol}(S) \ne 0$이라 하자. 그러면 $S \ne \emptyset$이고(공집합의 부피는 $0$이다), 콤팩트 공간 위의 최대·최소 정리의 (2)에 의해 $g$가 $S$에서 최솟값을 갖는 점 $c'$이 있다. $m = g(c') > 0$이다. [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (6)을 두 집합 모두 $S$로 두고 쓰면 $0 \le \operatorname{vol}(S)$이므로 $0 < \operatorname{vol}(S)$이고, (i)에 의해 $0 < m \operatorname{vol}(S) \le \operatorname{Area}(\mathbf{x}; S)$이다.

**(3).** (i) [[compact-space]]의 (6)에 의해 $S \cup T$는 콤팩트하고, [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 $S \cup T$는 조르당 가측이다. $S \cup T \subseteq U$이다. (1)에 의해 $g|_{S \cup T}$는 $S$ 위에서와 $T$ 위에서 리만 적분가능하므로, 조르당 가측 집합 위의 적분의 성질의 (4)에 의해 $\int_{S \cup T} g = \int_S g + \int_T g$이다.

(ii) $g|_S$는 $S$ 위에서 리만 적분가능하고 값이 $0$ 이상이므로 조르당 가측 집합 위의 적분의 성질의 (8)에 의해 $\int_T g \le \int_S g$이다. 왼쪽은 $g|_T$의 적분이므로 $\operatorname{Area}(\mathbf{x}; T)$이다.

**(4).** 정칙 매개 곡면은 연속미분가능하므로 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (ii)에 의해 $1$번 연속미분가능하고, 제1 기본 형식의 (6)을 $k = 1$로 쓸 수 있다. (i) 그 (6)의 (i)에 의해 $\mathbf{x}|_V$의 계수는 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$의 제한이므로 $S$ 위의 두 피적분함수는 같다. (ii) 그 (6)의 (ii)에 의해 모든 $p$에서 $\mathbf{I}_{f \circ \mathbf{x}}(p) = \mathbf{I}_{\mathbf{x}}(p)$이므로 두 피적분함수는 같다. (iii) 그 (6)의 (iii)에 의해 $E_{a\mathbf{x} + b}G_{a\mathbf{x} + b} - F_{a\mathbf{x} + b}^2 = a^4(E_{\mathbf{x}}G_{\mathbf{x}} - F_{\mathbf{x}}^2)$이고, 양수 $a^4 y$의 제곱근은 $a^2\sqrt{y}$이다(이 수가 양수이고 제곱하면 $a^4 y$이다. [[square-root-exists|제곱근의 존재]]의 유일성). 조르당 가측 집합 위의 적분의 성질의 (1)에 의해 $\operatorname{Area}(a\mathbf{x} + b; S) = a^2 \operatorname{Area}(\mathbf{x}; S)$이다.

**(5).** $T$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 정의 그대로 $(a, c)$와 $(b, d)$가 정하는 닫힌 상자이고, $a < b$, $c < d$이므로 비퇴화이다. 그 항목의 (3)에 의해 콤팩트하고, [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)에 의해 조르당 가측이다. 따라서 넓이가 정해지고, [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (2)에 의해 $\operatorname{Area}(\mathbf{x}; T)$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 뜻의 적분 $\int_T g|_T$와 같다.

$R_1 = \{se_1 : a \le s \le b\}$, $R_2 = \{te_1 : c \le t \le d\}$로 두면 닫힌 상자의 (7)의 (i)에 의해 둘은 $\mathbb{R}^1$의 비퇴화 닫힌 상자이고, 같은 항목의 (8)에 의해 $R_1 \frown R_2$는 $ae_1 \frown ce_1$과 $be_1 \frown de_1$이 정하는 닫힌 상자이다. [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 정의에 의해 $(se_1) \frown (te_1)$은 $1$, $2$에서의 값이 $s$, $t$인 $\mathbb{R}^2$의 원소, 곧 $(s, t)$이므로 $R_1 \frown R_2 = T$이다. $g|_T$는 연속이므로 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (4)를 $N = 2$, $F = g|_T$에 쓸 수 있다. 그러면 $R_1$의 모든 $x = se_1$에서 $t$에서의 값이 $g(x \frown te_1) = g((s, t))$인 함수는 리만 적분가능하고, $x$에서의 값이 $h(x) = \int_c^d g(x \frown te_1)\,dt$인 함수 $h : R_1 \to \mathbb{R}$는 연속이며 $\int_T g|_T = \int_{R_1} h$이다. [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)에 의해 $\int_{R_1} h = \int_a^b h(se_1)\,ds$이고, $h(se_1) = \int_c^d g((s, t))\,dt$이다. $s$를 $se_1$로 보내는 함수는 ℝ¹, ℝ² 와의 대응의 (2)에 의해 거리를 보존하므로, 그것과 연속함수 $h$의 합성, 곧 $s$에서의 값이 $h(se_1)$인 함수는 $[a, b]$ 위의 연속함수이다.

**(6).** [[surface-of-revolution|회전면]]의 정의에 의해 $U_I = \{p : p_1 \in I\}$이고 $[a, b] \subseteq I$이므로 $T \subseteq U_I$이다. 그 항목의 (1)과 제1 기본 형식의 (5)에 의해 $g((s, t)) = \lVert \partial_1 \mathbf{x}_\alpha((s, t)) \times \partial_2 \mathbf{x}_\alpha((s, t)) \rVert = \alpha_1(s)\lVert \alpha'(s) \rVert$이고, 이 값은 $t$에 기대지 않는다. 그래서 [[riemann-integral|리만 적분]]의 (5)에 의해 (5)의 안쪽 적분은 $(d - c)\,\alpha_1(s)\lVert \alpha'(s) \rVert$이다. (5)에 의해 이 함수는 $[a, b]$ 위에서 적분가능하고, [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $s$에서의 값이 $\alpha_1(s)\lVert \alpha'(s) \rVert$인 함수(그 함수의 $(d - c)^{-1}$배)도 적분가능하며 $\int_a^b (d - c)\alpha_1\lVert \alpha' \rVert = (d - c)\int_a^b \alpha_1\lVert \alpha' \rVert$이다.

**(7).** (i) [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (2)를 $c = 0_{\mathbb{R}^3}$, $a = e_1$, $b = e_2$에 쓰면 $\partial_1 \mathbf{x}(p) = e_1$, $\partial_2 \mathbf{x}(p) = e_2$이므로 $E_{\mathbf{x}} = G_{\mathbf{x}} = 1$, $F_{\mathbf{x}} = 0$이고 $g$는 값이 $1$인 상수함수이다. 조르당 가측 집합 위의 적분의 (4)에 의해 $\operatorname{Area}(\mathbf{x}; S) = \operatorname{vol}(S)$이다.

(ii)–(iv) [[surface-of-revolution|회전면]]의 (5)의 (i), (iv), (ii)에 의해 세 매개 곡면은 각각 $\alpha(t) = (r\cos t,\ r\sin t)$ ($I = (-\pi/2, \pi/2)$), $\alpha(t) = (R + r\cos t,\ r\sin t)$ ($I = \mathbb{R}$), $\alpha(t) = (r, t)$ ($I = \mathbb{R}$)의 회전면이다. 앞의 둘에서 $\alpha'(t) = (-r\sin t,\ r\cos t)$이므로 [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\lVert \alpha'(t) \rVert = r$이고([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)), 셋째에서 $\alpha'(t) = (0, 1)$이므로 $\lVert \alpha'(t) \rVert = 1$이다. (ii)에서는 $-\pi/2 < a < b < \pi/2$이므로 $[a, b] \subseteq I$이다. (6)을 쓰면
$$
\begin{aligned}
\text{(ii)}\quad &(d - c)\int_a^b r^2 \cos s\,ds, \\
\text{(iii)}\quad &(d - c)\int_a^b r(R + r\cos s)\,ds, \\
\text{(iv)}\quad &(d - c)\int_a^b r\,ds
\end{aligned}
$$
이다. $\sin' = \cos$이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해 $\int_a^b \cos s\,ds = \sin b - \sin a$이고, 적분의 선형성의 (4)와 리만 적분의 (5)로 (ii)–(iv)의 값을 얻는다. (iii)에서 $a = c = 0$, $b = d = 2\pi$이면 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 $\sin(2\pi) = \sin 0 = 0$이므로 값은 $2\pi \cdot r \cdot 2\pi R = 4\pi^2 Rr$이다. $\blacksquare$
:::

## 예시와 반례

:::example[구면의 띠와 구 전체에 다가가기]
(7)의 (ii)에서 $c = 0$, $d = 2\pi$로 두면 위도가 $a$에서 $b$까지인 띠를 한 바퀴 도는 넓이는
$$
\begin{aligned}
&\operatorname{Area}(\mathbf{x}; T) \\
&\quad = 2\pi r \cdot (r\sin b - r\sin a)
\end{aligned}
$$
입니다. [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (4)에 의해 $\mathbf{x}(p)$의 셋째 좌표는 $r\sin p_1$이므로, $r\sin b - r\sin a$는 띠의 위아래를 자르는 두 수평 평면 사이의 거리입니다. 그래서 띠의 넓이는 두 평면 사이의 거리에 $2\pi r$을 곱한 것이고, 평면을 어느 높이에 두는지에는 기대지 않습니다.

$0 < \delta < \pi/2$에서 $a = -\pi/2 + \delta$, $b = \pi/2 - \delta$로 두면 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)와 $\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$([[definition-of-pi|원주율]]의 (1), (3)의 (ii))에 의해 $\sin b = \cos \delta$, $\sin a = -\cos \delta$이므로 넓이는 $4\pi r^2\cos\delta$입니다. 경선 사이의 각이 $\theta$인 조각($0 < \theta$, $c = 0$, $d = \theta$)이면 $2\theta r^2\cos\delta$입니다. $\delta$를 $0$에 가까이 하면 이 값들은 $4\pi r^2$과 $2\theta r^2$에 가까워지지만, $\delta = 0$인 닫힌 직사각형은 띠 $W$에 포함되지 않아 이 정의로는 그 넓이를 쓸 수 없습니다. 실제로 $p_1 = \pm\pi/2$에서 구면 좌표의 외적은 $0_{\mathbb{R}^3}$이어서 그 점들은 정칙 매개 곡면의 매개변수 영역에 들어가지 못합니다.
:::

:::counterexample[상이 같아도 넓이가 다른 두 상자]
(7)의 (iv)의 원기둥 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$에서 $T_1$을 $0 \le p_1 \le 1$, $0 \le p_2 \le 2\pi$인 좌표 직사각형, $T_2$를 $0 \le p_1 \le 1$, $0 \le p_2 \le 4\pi$인 좌표 직사각형이라 합시다. $T_1 \subseteq T_2$이므로 $\mathbf{x}(T_1) \subseteq \mathbf{x}(T_2)$이고, $T_2$의 점 $(s, t)$에서 $t > 2\pi$이면 [[surface-of-revolution|회전면]]의 (3)에 의해 $\mathbf{x}((s, t)) = \mathbf{x}((s, t - 2\pi))$이며 $(s, t - 2\pi) \in T_1$이므로 $\mathbf{x}(T_2) \subseteq \mathbf{x}(T_1)$입니다. 곧 두 상은 같습니다. 그러나 (7)의 (iv)에 의해 $\operatorname{Area}(\mathbf{x}; T_1) = 2\pi r$이고 $\operatorname{Area}(\mathbf{x}; T_2) = 4\pi r$입니다. 넓이는 상 $\mathbf{x}(S)$의 함수가 아니고, 단사가 아닌 곳에서는 겹쳐 셉니다.
:::

## 확인 질문

:::check[$\operatorname{Area}(\mathbf{x}; S) = 0$이면 $S$에 대해 무엇을 알 수 있는가?]
(2)의 (ii)에 의해 $\operatorname{vol}(S) = 0$입니다. 증명의 핵심은 $\sqrt{EG - F^2}$이 정칙 매개 곡면에서 늘 양수라는 것입니다. 콤팩트한 $S \ne \emptyset$에서 그 최솟값 $m$은 양수이고 $m\operatorname{vol}(S) \le \operatorname{Area}(\mathbf{x}; S)$입니다. 정칙이 아닌 점, 예를 들어 구면 좌표의 $p_1 = \pi/2$에서는 피적분함수가 $0$이 되므로 이 논법이 통하지 않습니다.
:::

:::check[(7)의 (ii)의 띠 $W$ 전체에서 넓이 $\operatorname{Area}(\mathbf{x}; W)$를 정의할 수 있는가?]
없습니다. 넓이는 콤팩트하고 조르당 가측인 집합에만 정의합니다. $W$는 유계가 아닙니다. 실수 $\rho$가 $W$의 모든 점에서 $|p_2| \le \rho$를 만족한다면 $(0, \rho + 1) \in W$와 어긋납니다. [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (1)의 (ii)에 의해 조르당 가측 집합은 유계이므로 $W$는 조르당 가측이 아닙니다. 이 강의는 매개 곡면 전체의 넓이를 이상적분으로 두지 않고, 콤팩트한 조각의 넓이만 씁니다.
:::
