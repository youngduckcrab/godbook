---
title: 함수의 면적분
title_en: Surface Integral of a Function
aliases: [함수의 면적분, 면적분, 넓이에 대한 적분, 2-입방체의 넓이, surface integral of a function, surface integral, integral with respect to surface area]
kind: definition
field: differential-geometry
msc: ["26B20", "26B15"]
level: undergrad
summary: "ℝ³ 의 2-입방체 c : T → ℝ³ 와 그 상 위에서 연속인 실숫값 함수 f 에 대하여 ∫_c f dA = ∫_T f(c(t))‖∂₁c(t) × ∂₂c(t)‖ dt 를 정하고, f = 1 일 때의 값을 c 의 넓이라 한다. 선형성과 단조성, 넓이가 0 인 입방체의 판정, 상자를 쪼갤 때의 가법성, 반복 적분 꼴을 진술하고, 상자의 내부에서만 단사이고 가역인 매개변수 바꾸기에서 값이 그대로라는 것, 강체 운동과 닮음에서의 변화, 정칙 매개 곡면의 제한이면 매개 곡면의 넓이와 같은 수라는 것을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, real-function-space, standard-basis, linear-independence, norm-in-inner-product-space, euclidean-metric-on-rn, metric-space-examples, open-set-in-metric-space, open-ball, interior-and-closure, compact-space, extreme-value-theorem-for-compact-spaces, subspace-and-continuity, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, continuity-of-maps-into-rn, matrix-of-a-linear-map, determinant, determinant-and-invertibility, orthogonal-matrix, alternating-form, total-derivative, invertible-linear-maps, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, injective-surjective-bijective, closed-box-in-rn, rn-identifications-and-concatenation, set-of-content-zero, jordan-measurable-set, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, riemann-integral-on-a-box, continuous-functions-on-a-box-are-integrable, linearity-and-monotonicity-on-a-box, absolute-value-and-product-on-a-box, iterated-integrals-on-a-box, riemann-integral-on-a-box-in-low-dimensions, riemann-integral, line-integral-of-a-function, cross-product, rigid-motion-of-rn, regular-parametrized-surface, first-fundamental-form, area-of-a-parametrized-surface, examples-of-parametrized-surfaces, cosine-and-sine, definition-of-pi, fundamental-theorem-of-calculus-first-form, change-of-variables-with-degenerate-boundary, cube-in-rn]
sources:
  - ref: guichard-calculus-online
    loc: "16.7 Surface Integrals, 첫머리의 정의 문단, Example 16.7.1, Exercises 16.7.1–16.7.4; 16.6 Vector Functions for Surfaces, Example 16.6.4"
    checked: original
    note: "출처 16.7절은 넓이의 적분에서 |r_u × r_v| du dv 를 dS 로 줄여 쓰는 것이 자연스럽다고 한 뒤('it is reasonable to abbreviate it $dS$'), 곡면의 벡터함수 r(u, v) 로 f 의 적분을 ∫_a^b ∫_c^d f(x(u,v), y(u,v), z(u,v)) |r_u × r_v| du dv 로 계산한다. 이 항목의 정의는 이 식이고, 출처의 dS 를 dA 로 쓴다. 출처의 dA 는 평면 영역 위의 적분의 기호이다. 출처의 16.7절은 r 이 단사이거나 외적이 0 이 아닐 것을 조건으로 적지 않는다. Example 16.7.1 은 밀도가 z 인 단위 반구면의 질량과 무게중심을, Exercises 16.7.1–16.7.4 는 밀도가 주어진 반구면, z = xy, 원뿔의 조각의 무게중심과 직원뿔 옆면의 중심을 구하게 한다. 16.6절의 Example 16.6.4 는 나선면의 한 조각의 넓이를 구한다. 예 '나선면 조각 위의 적분' 은 그 곡면 위에서 넓이가 아니라 함수 √(1 + x₁² + x₂²) 를 적분한 것이고, 같은 식의 밀도가 Exercise 16.7.2 의 곡면 z = xy 에 쓰인다."
  - ref: petrunin-curves-and-surfaces
    loc: "9 First-order structure, E Surface integral and area, p.86–87, first-order.tex:226–271"
    checked: original
    note: "출처는 곡면 Σ 의 보렐 집합 R 이 차트 s : U → Σ 의 상에 들 때 함수 h 의 적분을 ∬_R h := ∬_{s⁻¹(R)} h ∘ s · jac s du dv 로 정의하고, 그 값이 차트에 기대지 않는다는 것을 'By the substitution rule' 이라고 적으며, 넓이를 area R = ∬_R 1 로 정한다. 출처의 적분은 곡면(점의 집합)의 영역 R 에 붙고 이 항목의 적분은 사상 c 에 붙는다. 이 항목의 (7)의 (ii)는 출처의 차트 사이의 바꾸기에 해당하는 진술이고, 상자의 변에서 단사와 가역을 요구하지 않는다. 9.8 Area formula 는 곡면 사이의 미분동형 s 에 대하여 ∬_R (f ∘ s)·jac s = ∬_{s(R)} f 라고 진술한다. (8)은 s 가 강체 운동이면 jac s = 1, 0 이 아닌 λ 배의 닮음이면 jac s = λ² 인 경우에 해당한다."
  - ref: chen-napkin
    loc: "Differential forms, Tangential remark: Arc length ds is not a 1-form, tex/diffgeo/forms.tex:619–704; Integrating differential forms, Back to Earth: A comparison to what you learned in vector calculus, tex/diffgeo/stokes.tex:660–670"
    checked: original
    note: "출처는 호의 길이 ds 가 선형이 아니어서 1-형식이 아니라고 설명하고, 뒤 장에서 함수의 선적분과 면적분은 미분형식의 적분이 아니라고 적은 뒤 'Similarly, surface area isn't a differential form either.' 라고 한다. 예 '넓이는 교대형식이 아니다' 는 그 문장의 까닭을 두 벡터의 외적의 노름으로 계산해 본 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$과 노름 $\lVert \cdot \rVert$는 [[real-function-space|실숫값 함수의 공간]]과 [[norm-in-inner-product-space|내적공간의 노름]]의 것이고, 두 공간에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 2-입방체와 그 정의역, 상, 편도함수 $\partial_j c(t)$, 상수 입방체는 [[cube-in-rn|k-입방체]]의 것이고, 외적 $\times$는 [[cross-product|외적]]의 것이다. 닫힌 상자, 비퇴화, 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]], 적분 $\int_T$와 적분 변수의 약속은 [[riemann-integral-on-a-box|상자 위의 리만 적분]], 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이다. $K \subseteq S \subseteq \mathbb{R}^3$일 때 $f : S \to \mathbb{R}$가 $K$ 위에서 연속이라는 것은 [[line-integral-of-a-function|함수의 선적분]]에서와 같이 제한 $f|_K$가 연속이라는 뜻이다.

**함수의 면적분.** $T \subseteq \mathbb{R}^2$이 비퇴화 닫힌 상자이고 $c : T \to \mathbb{R}^3$이 2-입방체이며 $K = c(T)$가 그 상이라 하자. $K \subseteq S \subseteq \mathbb{R}^3$이고 $f : S \to \mathbb{R}$가 $K$ 위에서 연속이면, 실수
$$
\begin{aligned}
&\int_c f\,dA \\
&\quad = \int_T f(c(t))\,\lVert \partial_1 c(t) \times \partial_2 c(t) \rVert\,dt
\end{aligned}
$$
를 $c$ 위의 $f$의 **면적분**(surface integral)이라 하고 $\int_c f(x)\,dA$로도 쓴다. 아래 (1)의 (i)에 의해 오른쪽 적분이 있다. 값이 $1$인 상수함수의 면적분 $\int_c 1\,dA$를 $c$의 **넓이**(area)라 한다.

글자 $x$와 $dA$는 이 기호 안에서만 쓰는 이름이고, "$\int_c (x\text{에 대한 식})\,dA$"는 $S$의 각 점 $x$에서의 값이 그 식인 함수의 면적분을 뜻한다. $dA$는 2-형식이 아니다. 면적분과 넓이는 사상 $c$로 정해지며, 상 $K$만으로 정해지는 수가 아니다. $c$가 단사가 아니면 같은 점을 여러 번 센다.

다음이 성립한다. (1)–(8)에서 $T$, $c$, $K$, $S$는 위와 같고, $f, g : S \to \mathbb{R}$는 $K$ 위에서 연속이다.

1. (정해짐과 상수함수)
   - (i) $t$에서의 값이 $\partial_1 c(t) \times \partial_2 c(t)$인 사상 $T \to \mathbb{R}^3$과, $t$에서의 값이 $f(c(t))\,\lVert \partial_1 c(t) \times \partial_2 c(t) \rVert$인 함수 $T \to \mathbb{R}$는 연속이다. 뒤의 함수는 $T$에서 리만 적분가능하다.
   - (ii) $\int_c f\,dA$는 $K$ 위의 $f$의 값만으로 정해진다. 곧 $K$의 모든 점 $x$에서 $f(x) = \tilde{f}(x)$이면 $\int_c \tilde{f}\,dA = \int_c f\,dA$이고, 이때 $\tilde{f}$의 정의역은 $K$를 포함하는 $\mathbb{R}^3$의 아무 부분집합이어도 된다.
   - (iii) 실수 $\alpha$에 대하여 $\int_c \alpha\,dA = \alpha \int_c 1\,dA$이다.
2. (선형성) 실수 $\alpha$, $\beta$에 대하여
   $$
   \begin{aligned}
   &\int_c (\alpha f(x) + \beta g(x))\,dA \\
   &\quad = \alpha \int_c f\,dA + \beta \int_c g\,dA
   \end{aligned}
   $$
   이다.
3. (단조성과 어림)
   - (i) $K$의 모든 점 $x$에서 $f(x) \le g(x)$이면 $\int_c f\,dA \le \int_c g\,dA$이다. 특히 $0 \le \int_c 1\,dA$이다.
   - (ii) 실수 $m$, $M$이 $K$의 모든 점 $x$에서 $m \le f(x) \le M$을 만족하면
     $$
     \begin{aligned}
     m \int_c 1\,dA &\le \int_c f\,dA \\
     &\le M \int_c 1\,dA
     \end{aligned}
     $$
     이다. $K$는 공집합이 아니고 콤팩트하므로 이런 $m$, $M$은 늘 있다.
   - (iii) $\bigl|\int_c f\,dA\bigr| \le \int_c |f(x)|\,dA$이다. 실수 $M$이 $K$의 모든 점 $x$에서 $|f(x)| \le M$을 만족하면 $\bigl|\int_c f\,dA\bigr| \le M \int_c 1\,dA$이다.
4. (넓이가 $0$인 입방체) 다음 셋은 서로 같다.
   - (가) $\int_c 1\,dA = 0$이다.
   - (나) $T$의 모든 점 $t$에서 $\partial_1 c(t) \times \partial_2 c(t) = 0_{\mathbb{R}^3}$이다.
   - (다) $\operatorname{Int} T$의 모든 점 $t$에서 길이 $2$인 열 $\partial_1 c(t), \partial_2 c(t)$가 [[linear-independence|일차종속]]이다.

   이때 $K$ 위에서 연속인 모든 $f$에서 $\int_c f\,dA = 0$이다. 상수 입방체는 이 경우이다.
5. (상자를 쪼개기)
   - (i) $T_1$, $T_2$가 $\mathbb{R}^2$의 비퇴화 닫힌 상자이고 $T = T_1 \cup T_2$이며 $T_1 \cap T_2$가 부피가 $0$이면
     $$
     \begin{aligned}
     &\int_c f\,dA \\
     &\quad = \int_{c|_{T_1}} f\,dA + \int_{c|_{T_2}} f\,dA
     \end{aligned}
     $$
     이다.
   - (ii) $T$가 $a$와 $b$가 정하는 닫힌 상자이고 $j \in \{1, 2\}$이며 $a_j < \sigma < b_j$이면, $T_1 = \{t \in T : t_j \le \sigma\}$과 $T_2 = \{t \in T : \sigma \le t_j\}$는 (i)의 가정을 만족한다.
6. (반복 적분) $T = \{t \in \mathbb{R}^2 : a_1 \le t_1 \le b_1,\ a_2 \le t_2 \le b_2\}$이고 $h : T \to \mathbb{R}$가 $h(t) = f(c(t))\,\lVert \partial_1 c(t) \times \partial_2 c(t) \rVert$이면
   $$
   \begin{aligned}
   &\int_c f\,dA \\
   &\quad = \int_{a_1}^{b_1} \Bigl( \int_{a_2}^{b_2} h((s, u))\,du \Bigr)\,ds \\
   &\quad = \int_{a_2}^{b_2} \Bigl( \int_{a_1}^{b_1} h((s, u))\,ds \Bigr)\,du
   \end{aligned}
   $$
   이다. 안쪽 적분은 모두 있고, 바깥쪽 변수에 대하여 연속이다.
7. (매개변수 바꾸기) $Q \subseteq \mathbb{R}^2$이 비퇴화 닫힌 상자이고 $\varphi : Q \to \mathbb{R}^2$이 $\varphi(Q) \subseteq T$인 2-입방체라 하자. $c \circ \varphi : Q \to \mathbb{R}^3$은 2-입방체이다.
   - (i) $Q$의 모든 점 $s$에서
     $$
     \begin{aligned}
     &\partial_1 (c \circ \varphi)(s) \\
     &\qquad \times \partial_2 (c \circ \varphi)(s) \\
     &\quad = \det\,[D\varphi(s)] \\
     &\qquad \cdot \bigl( \partial_1 c(\varphi(s)) \\
     &\qquad\qquad \times \partial_2 c(\varphi(s)) \bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $\varphi(Q) = T$이고 $\varphi$가 $\operatorname{Int} Q$에서 단사이며 $\operatorname{Int} Q$의 모든 점 $s$에서 $\det\,[D\varphi(s)] \ne 0$이면
     $$
     \int_{c \circ \varphi} f\,dA = \int_c f\,dA
     $$
     이다. 특히 두 입방체의 넓이는 같다. $\det\,[D\varphi(s)]$의 부호에는 조건이 없다.
8. (강체 운동과 닮음)
   - (i) $\psi$가 $\mathbb{R}^3$의 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]이면 $\psi \circ c$는 상이 $\psi(K)$인 2-입방체이다. $\psi(K) \subseteq S' \subseteq \mathbb{R}^3$이고 $k : S' \to \mathbb{R}$가 $\psi(K)$ 위에서 연속이면
     $$
     \int_{\psi \circ c} k\,dA = \int_c k(\psi(x))\,dA
     $$
     이다. 특히 $\psi \circ c$와 $c$의 넓이는 같다.
   - (ii) $\lambda$가 실수이고 $b \in \mathbb{R}^3$이며 $\psi(x) = \lambda x + b$이면 $\psi \circ c$는 상이 $\psi(K)$인 2-입방체이고, $\psi(K)$ 위에서 연속인 $k$에 대하여
     $$
     \begin{aligned}
     &\int_{\psi \circ c} k\,dA \\
     &\quad = \lambda^2 \int_c k(\lambda x + b)\,dA
     \end{aligned}
     $$
     이다. 특히 $\psi \circ c$의 넓이는 $c$의 넓이의 $\lambda^2$배이다.

   (i)과 (ii)의 오른쪽 피적분함수의 정의역은 $\{x \in \mathbb{R}^3 : \psi(x) \in S'\}$이다.
9. (매개 곡면의 넓이와 같은 수) 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]], $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], $\operatorname{Area}(\mathbf{x}; T)$는 [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 것이다.
   - (i) $U$가 $\mathbb{R}^2$의 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$이 정칙 매개 곡면이며 $T \subseteq U$가 비퇴화 닫힌 상자이면, $\mathbf{x}|_T$는 2-입방체이고
     $$
     \int_{\mathbf{x}|_T} 1\,dA = \operatorname{Area}(\mathbf{x}; T)
     $$
     이다. $f$가 $\mathbf{x}(T)$ 위에서 연속이면 $\int_{\mathbf{x}|_T} f\,dA$는 $p$에서의 값이 $f(\mathbf{x}(p))$와 $\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}$의 곱인 함수의 $T$ 위의 적분이다.
   - (ii) 2-입방체 $c : T \to \mathbb{R}^3$에 대하여, $\mathbf{x}|_T = c$이고 정의역이 $T$를 포함하는 정칙 매개 곡면 $\mathbf{x}$가 있는 것은 정확히 $T$의 모든 점 $t$에서 $\partial_1 c(t) \times \partial_2 c(t) \ne 0_{\mathbb{R}^3}$일 때이다.
:::

:::english
$\mathbb{R}^2$ and $\mathbb{R}^3$ carry the Euclidean metric, 2-cubes and their partial derivatives $\partial_j c(t)$ are those of the entry on $k$-cubes, and $\times$ is the cross product. For $K \subseteq S \subseteq \mathbb{R}^3$, a function $f : S \to \mathbb{R}$ is continuous on $K$ when $f|_K$ is continuous.

**Surface integral of a function.** Let $T \subseteq \mathbb{R}^2$ be a nondegenerate closed box, $c : T \to \mathbb{R}^3$ a 2-cube with image $K = c(T)$, $K \subseteq S \subseteq \mathbb{R}^3$, and $f : S \to \mathbb{R}$ continuous on $K$. The real number
$$
\begin{aligned}
&\int_c f\,dA \\
&\quad = \int_T f(c(t))\,\lVert \partial_1 c(t) \times \partial_2 c(t) \rVert\,dt
\end{aligned}
$$
is the **surface integral** of $f$ over $c$, also written $\int_c f(x)\,dA$. The integral on the right exists by (1)(i). The number $\int_c 1\,dA$ is the **area** of $c$. The symbols $x$ and $dA$ have no meaning outside this notation; $dA$ is not a 2-form. The integral and the area are determined by the map $c$, not by its image $K$ alone; if $c$ is not injective, points are counted repeatedly.

In (1)–(8), $T$, $c$, $K$, $S$ are as above and $f, g : S \to \mathbb{R}$ are continuous on $K$.

1. (i) The map $T \to \mathbb{R}^3$ with value $\partial_1 c(t) \times \partial_2 c(t)$ at $t$ and the function $T \to \mathbb{R}$ with value $f(c(t))\,\lVert \partial_1 c(t) \times \partial_2 c(t) \rVert$ at $t$ are continuous, and the latter is Riemann integrable on $T$. (ii) $\int_c f\,dA$ depends only on the values of $f$ on $K$: if $\tilde{f} = f$ on $K$, where the domain of $\tilde{f}$ is any subset of $\mathbb{R}^3$ containing $K$, then $\int_c \tilde{f}\,dA = \int_c f\,dA$. (iii) $\int_c \alpha\,dA = \alpha \int_c 1\,dA$ for every real $\alpha$.
2. (Linearity) $\int_c (\alpha f(x) + \beta g(x))\,dA = \alpha \int_c f\,dA + \beta \int_c g\,dA$ for real $\alpha$, $\beta$.
3. (Monotonicity and estimates) (i) If $f \le g$ on $K$, then $\int_c f\,dA \le \int_c g\,dA$; in particular $0 \le \int_c 1\,dA$. (ii) If $m \le f \le M$ on $K$, then $m \int_c 1\,dA \le \int_c f\,dA \le M \int_c 1\,dA$; since $K$ is nonempty and compact, such $m$, $M$ always exist. (iii) $\bigl|\int_c f\,dA\bigr| \le \int_c |f(x)|\,dA$, and if $|f| \le M$ on $K$ then $\bigl|\int_c f\,dA\bigr| \le M \int_c 1\,dA$.
4. (Cubes of area $0$) The following are equivalent: (a) $\int_c 1\,dA = 0$; (b) $\partial_1 c(t) \times \partial_2 c(t) = 0_{\mathbb{R}^3}$ for every $t \in T$; (c) $\partial_1 c(t), \partial_2 c(t)$ is linearly dependent for every $t \in \operatorname{Int} T$. In that case $\int_c f\,dA = 0$ for every $f$ continuous on $K$. Constant cubes are of this kind.
5. (Splitting the box) (i) If $T_1$, $T_2$ are nondegenerate closed boxes in $\mathbb{R}^2$ with $T = T_1 \cup T_2$ and $T_1 \cap T_2$ of content zero, then $\int_c f\,dA = \int_{c|_{T_1}} f\,dA + \int_{c|_{T_2}} f\,dA$. (ii) If $T$ is determined by $a$ and $b$, $j \in \{1, 2\}$ and $a_j < \sigma < b_j$, then $T_1 = \{t \in T : t_j \le \sigma\}$ and $T_2 = \{t \in T : \sigma \le t_j\}$ satisfy the hypotheses of (i).
6. (Iterated integrals) If $T = \{t : a_1 \le t_1 \le b_1,\ a_2 \le t_2 \le b_2\}$ and $h(t) = f(c(t))\,\lVert \partial_1 c(t) \times \partial_2 c(t) \rVert$, then
   $$
   \begin{aligned}
   &\int_c f\,dA \\
   &\quad = \int_{a_1}^{b_1} \Bigl( \int_{a_2}^{b_2} h((s, u))\,du \Bigr)\,ds \\
   &\quad = \int_{a_2}^{b_2} \Bigl( \int_{a_1}^{b_1} h((s, u))\,ds \Bigr)\,du .
   \end{aligned}
   $$
   All inner integrals exist and depend continuously on the outer variable.
7. (Change of parameters) Let $Q \subseteq \mathbb{R}^2$ be a nondegenerate closed box and $\varphi : Q \to \mathbb{R}^2$ a 2-cube with $\varphi(Q) \subseteq T$. Then $c \circ \varphi$ is a 2-cube. (i) For every $s \in Q$, $\partial_1 (c \circ \varphi)(s) \times \partial_2 (c \circ \varphi)(s)$ equals $\det\,[D\varphi(s)]$ times $\partial_1 c(\varphi(s)) \times \partial_2 c(\varphi(s))$. (ii) If $\varphi(Q) = T$, $\varphi$ is injective on $\operatorname{Int} Q$ and $\det\,[D\varphi(s)] \ne 0$ for every $s \in \operatorname{Int} Q$, then $\int_{c \circ \varphi} f\,dA = \int_c f\,dA$. In particular the two cubes have the same area. No condition is put on the sign of $\det\,[D\varphi(s)]$.
8. (Rigid motions and similarities) (i) If $\psi$ is a rigid motion of $\mathbb{R}^3$, then $\psi \circ c$ is a 2-cube with image $\psi(K)$. If $\psi(K) \subseteq S' \subseteq \mathbb{R}^3$ and $k : S' \to \mathbb{R}$ is continuous on $\psi(K)$, then $\int_{\psi \circ c} k\,dA = \int_c k(\psi(x))\,dA$; in particular $\psi \circ c$ and $c$ have the same area. (ii) If $\lambda$ is real, $b \in \mathbb{R}^3$ and $\psi(x) = \lambda x + b$, then $\psi \circ c$ is a 2-cube with image $\psi(K)$ and, for $k$ continuous on $\psi(K)$, $\int_{\psi \circ c} k\,dA = \lambda^2 \int_c k(\lambda x + b)\,dA$; in particular the area is multiplied by $\lambda^2$. The integrands on the right in (i) and (ii) have domain $\{x \in \mathbb{R}^3 : \psi(x) \in S'\}$.
9. (Agreement with the area of a parametrized surface) (i) If $U \subseteq \mathbb{R}^2$ is open, $\mathbf{x} : U \to \mathbb{R}^3$ is a regular parametrized surface and $T \subseteq U$ is a nondegenerate closed box, then $\mathbf{x}|_T$ is a 2-cube and $\int_{\mathbf{x}|_T} 1\,dA = \operatorname{Area}(\mathbf{x}; T)$. If $f$ is continuous on $\mathbf{x}(T)$, then $\int_{\mathbf{x}|_T} f\,dA$ is the integral over $T$ of $f(\mathbf{x}(p))\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}$. (ii) For a 2-cube $c : T \to \mathbb{R}^3$, there is a regular parametrized surface $\mathbf{x}$ whose domain contains $T$ and with $\mathbf{x}|_T = c$ if and only if $\partial_1 c(t) \times \partial_2 c(t) \ne 0_{\mathbb{R}^3}$ for every $t \in T$.
:::

## 직관

비스듬한 지붕에 눈이 쌓였다고 합시다. 지붕의 자리마다 눈이 얼마나 두껍게 쌓였는지를 $f$라 하면, 눈의 양은 지붕을 잘게 나눈 조각마다 두께에 조각의 넓이를 곱해 더한 것입니다. 면적분은 이 셈입니다.

2-입방체 $c$는 네모난 고무판 $T$를 공간 속에 놓는 방법입니다. $T$의 점 $t$ 둘레의 작은 정사각형은 $\partial_1 c(t)$와 $\partial_2 c(t)$ 방향의 작은 평행사변형으로 늘어나거나 줄어들고, 두 벡터의 외적의 노름은 그 평행사변형의 넓이가 원래 정사각형의 넓이의 몇 배인지를 말합니다. 그래서 $f(c(t))$에 이 배율을 곱해 $T$ 위에서 적분합니다. 한 벡터가 $0$이거나 두 벡터가 나란한 점에서는 정사각형이 선분이나 점으로 눌려 배율이 $0$입니다. 이런 점이 있어도 정의에는 지장이 없습니다.

같은 지붕을 다른 고무판으로 덮으면 배율은 달라지지만 눈의 양은 그대로여야 합니다. (7)이 그것입니다. 고무판을 바꾸는 사상 $\varphi$의 배율 $|\det\,[D\varphi(s)]|$가 변수 바꾸기 정리에서 한 번, 외적에서 한 번 나타나 꼭 맞습니다. 절댓값이 붙으므로 고무판을 뒤집어 덮어도 값이 바뀌지 않습니다. [[line-integral-of-a-function|함수의 선적분]] $\int_\gamma f\,ds$가 곡선을 거꾸로 지나가도 그대로인 것과 같습니다.

## 증명

:::idea
피적분함수는 연속함수 $f \circ c$와 외적의 노름의 곱이므로 (1)–(6)은 상자 위의 적분의 성질을 옮긴 것입니다. (4)에서는 외적이 한 점에서라도 $0$이 아니면 작은 상자 하나에서 노름이 양의 상수보다 크다는 것을 씁니다. (7)은 연쇄법칙으로 외적이 $\det\,[D\varphi(s)]$배가 되는 것을 확인한 뒤 [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]의 상자 꼴을 씁니다. (9)는 두 정의의 피적분함수가 같다는 것입니다.
:::

:::hint
(7)의 (i)에서 $\varphi$의 편도함수를 표준기저로 쓰면 $\partial_j (c \circ \varphi)(s)$는 $\partial_1 c(\varphi(s))$와 $\partial_2 c(\varphi(s))$의 일차결합입니다. 두 일차결합의 외적을 외적의 쌍선형과 교대성으로 펼쳐 보세요.
:::

:::hint
(4)의 (가)에서 (나)로 갈 때, 외적이 $0$이 아닌 점이 $T$의 변 위에 있을 수도 있습니다. $T$가 자기 내부의 폐포라는 사실로 그 가까이의 내부 점을 찾으세요.
:::

:::proof
$t \in T$에서 $n(t) = \partial_1 c(t) \times \partial_2 c(t)$, $w(t) = \lVert n(t) \rVert$, $h(t) = f(c(t))\,w(t)$로 쓴다. 아래에서 "상자 위의 적분가능"은 [[continuous-functions-on-a-box-are-integrable|상자 위의 연속함수의 적분가능성]], "선형과 단조"는 [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]], "조르당 적분"은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]], "조르당 적분의 성질"은 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]], "입방체"는 [[cube-in-rn|k-입방체]]를 가리킨다. 비퇴화 닫힌 상자는 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)에 의해 조르당 가측이고, 상자 위에서 리만 적분가능한 함수의 두 뜻의 적분은 조르당 적분의 (2)에 의해 같다.

**1의 증명.** (i) 입방체 (1)의 (i)에 의해 $\partial_1 c$, $\partial_2 c : T \to \mathbb{R}^3$은 연속이다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)에 의해 그 성분 함수는 연속이고, $n$의 성분은 [[cross-product|외적]]의 정의에 의해 이 함수들의 곱의 차이므로 같은 항목의 (2)에 의해 연속이다. 다시 (1)에 의해 $n$이 연속이고 (3)에 의해 $w$가 연속이다. 입방체 (2)에 의해 $c$는 연속이므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 $c$를 $T$에서 $K$로 가는 사상으로 본 것도 연속이고, $f|_K$와의 합성은 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속이다. 곱 $h$는 연속이고, 상자 위의 적분가능의 (1)에 의해 리만 적분가능하다.

(ii) $t \in T$이면 $c(t) \in K$이므로 두 피적분함수가 같다. (iii) $h = \alpha w$이므로 선형과 단조의 (3)이다.

**2의 증명.** $K$ 위에서 $\alpha f + \beta g$는 연속이고($f|_K$, $g|_K$와 상수함수에 ℝᵐ 값 함수의 연속의 (2)를 쓴다), $t \in T$에서 피적분함수는 $\alpha f(c(t))w(t) + \beta g(c(t))w(t)$이다. 선형과 단조의 (3)에서 나온다.

**3의 증명.** (i) $0 \le w(t)$이므로 $T$의 모든 점에서 $f(c(t))w(t) \le g(c(t))w(t)$이고, 선형과 단조의 (4)에서 나온다. $f = 0$, $g = 1$로 두면 $0 \le \int_c 1\,dA$이다. (ii) (i)을 값이 $m$인 상수함수와 $f$, $f$와 값이 $M$인 상수함수에 쓰고 (1)의 (iii)을 쓴다. $K$는 입방체 (2)에 의해 공집합이 아니고 콤팩트하므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)에 의해 $f|_K$는 최솟값과 최댓값을 갖는다. (iii) [[triangle-inequality|삼각부등식]]의 (2)에 의해 실수 $\alpha$, $\beta$에서 $\bigl||\alpha| - |\beta|\bigr| \le |\alpha - \beta|$이므로, $f|_K$가 $x$에서 연속이면 같은 $\delta$로 $x$에서의 값이 $|f(x)|$인 함수 $K \to \mathbb{R}$도 $x$에서 연속이다([[continuity-in-metric-spaces|거리공간의 연속]]의 (1)). $|h(t)| = |f(c(t))|\,w(t)$이므로 [[absolute-value-and-product-on-a-box|상자 위의 절댓값과 곱의 적분가능성]]의 (1)에 의해 $\bigl|\int_T h\bigr| \le \int_T |h| = \int_c |f(x)|\,dA$이다. $|f| \le M$이면 (ii)를 $|f|$에 써서 마지막 부등식을 얻는다.

**4의 증명.** (나)이면 $w$는 값이 $0$인 상수함수이므로 모든 $f$에서 $h = 0$이고 $\int_c f\,dA = 0$이다([[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (6)). 특히 (가)이다. 또 외적의 (5)에 의해 (다)이다. 이제 (나)가 아니라고 하고 (가)와 (다)가 모두 거짓임을 보인다.

$w(t_0) > 0$인 $t_0 \in T$가 있다. $m = w(t_0)/2 > 0$으로 두면 $w$의 연속에 의해, $\lVert t - t_0 \rVert < \delta$인 $T$의 모든 점 $t$에서 $w(t) > m$인 양수 $\delta$가 있다. [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]의 (4)의 (i)에 의해 $\operatorname{Int} T$는 열린집합이고 $T = \overline{\operatorname{Int} T}$이므로, 열린 공 $B(t_0, \delta)$는 $\operatorname{Int} T$의 점 $q$를 갖는다([[interior-and-closure|내부와 폐포]]의 (6): $B(t_0, \delta) \cap \operatorname{Int} T = \emptyset$이면 $t_0 \in \operatorname{Int}(\mathbb{R}^2 - \operatorname{Int} T) = \mathbb{R}^2 - T$이다). $q \in \operatorname{Int} T$이고 $w(q) > m > 0$이므로 $n(q) \ne 0_{\mathbb{R}^3}$이고, 외적의 (5)에 의해 (다)는 거짓이다.

$B(t_0, \delta) \cap \operatorname{Int} T$는 $q$를 갖는 열린집합이므로 양수 $\eta$가 있어 $B(q, 2\eta)$가 여기에 포함된다. $R = \{t \in \mathbb{R}^2 : |t_1 - q_1| \le \eta,\ |t_2 - q_2| \le \eta\}$는 부피가 $4\eta^2$인 비퇴화 닫힌 상자이고, $t \in R$이면 $\lVert t - q \rVert^2 \le 2\eta^2 < (2\eta)^2$이므로 $R \subseteq B(q, 2\eta)$이다. $R$의 모든 점에서 $w(t) > m$이므로 조르당 적분의 성질의 (8)과 (2)에 의해
$$
\int_T w \ge \int_R w \ge 4\eta^2 m > 0
$$
이고 (가)는 거짓이다. 상수 입방체에서는 입방체 (5)에 의해 $\partial_1 c$, $\partial_2 c$의 값이 $0_{\mathbb{R}^3}$이므로 (나)가 성립한다.

**5의 증명.** (i) 입방체 (6)에 의해 $i \in \{1, 2\}$에서 $c|_{T_i}$는 2-입방체이고 $T_i$의 점에서 $c|_{T_i}$의 편도함수는 $c$의 것과 같다. $c(T_i) \subseteq K$이므로 $f$는 $c(T_i)$ 위에서 연속이고($f|_K$의 제한), $\int_{c|_{T_i}} f\,dA = \int_{T_i} h$이다. $h$는 $T_1$ 위에서와 $T_2$ 위에서 리만 적분가능하므로 조르당 적분의 성질의 (4)에 의해 $\int_T h = \int_{T_1} h + \int_{T_2} h$이다.

(ii) $T_1$은 $a$와, $b$의 $j$번째 자리를 $\sigma$로 바꾼 점이 정하는 닫힌 상자이고, $T_2$는 $a$의 $j$번째 자리를 $\sigma$로 바꾼 점과 $b$가 정하는 닫힌 상자이다. $a_j < \sigma < b_j$이므로 둘 다 비퇴화이고 합집합은 $T$이다. $T_1 \cap T_2 = \{t \in T : t_j = \sigma\}$는 퇴화 닫힌 상자이므로 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iv)에 의해 부피가 $0$이다.

**6의 증명.** $R_1 = \{se_1 : a_1 \le s \le b_1\}$, $R_2 = \{ue_1 : a_2 \le u \le b_2\}$로 두면 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (7)의 (i)에 의해 둘은 $\mathbb{R}^1$의 비퇴화 닫힌 상자이다. [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 정의에 의해 $(se_1) \frown (ue_1)$은 $1$, $2$에서의 값이 $s$, $u$인 점 $(s, u)$이므로 $R_1 \frown R_2 = T$이다. $h$는 연속이므로 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (1)과 (2)에 의해 $x \in R_1$에서의 값이 $\int_{R_2} h(x \frown y)\,dy$인 함수와 $y \in R_2$에서의 값이 $\int_{R_1} h(x \frown y)\,dx$인 함수는 연속이고 리만 적분가능하며, 그 $R_1$, $R_2$ 위의 적분은 모두 $\int_T h$이다. $x$, $y$를 정하면 피적분함수는 $\mathbb{R}^1$의 상자 위의 연속함수이다. [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)로 $\mathbb{R}^1$의 상자 위의 적분을 모두 닫힌구간 위의 적분으로 바꾸면 두 식이 된다. $s$를 $se_1$로 보내는 함수는 ℝ¹, ℝ² 와의 대응의 (2)에 의해 거리를 보존하므로 바깥쪽 변수에 대한 연속도 그대로이다.

**7의 증명.** 입방체 (4)의 (ii)에 의해 $c \circ \varphi$는 2-입방체이고 $\partial_j (c \circ \varphi)(s) = Dc(\varphi(s))\,\partial_j \varphi(s)$이다.

(i) $s \in Q$라 하고 $[D\varphi(s)]$의 $(i, j)$ 성분을 $\alpha_{i,j}$라 하자. [[matrix-of-a-linear-map|선형사상의 행렬]]의 정의에 의해 그 $j$번째 열은 $D\varphi(s)e_j = \partial_j \varphi(s)$이므로 $\partial_j \varphi(s) = \alpha_{1,j}e_1 + \alpha_{2,j}e_2$이고, $u = \partial_1 c(\varphi(s))$, $v = \partial_2 c(\varphi(s))$로 두면
$$
\partial_j (c \circ \varphi)(s) = \alpha_{1,j}\,u + \alpha_{2,j}\,v
$$
이다. 외적의 (1)에 의해 $u \times u = v \times v = 0$이고 $v \times u = -(u \times v)$이므로
$$
\begin{aligned}
&(\alpha_{1,1}u + \alpha_{2,1}v) \times (\alpha_{1,2}u + \alpha_{2,2}v) \\
&\quad = (\alpha_{1,1}\alpha_{2,2} - \alpha_{2,1}\alpha_{1,2})\,(u \times v)
\end{aligned}
$$
이고, 괄호 안의 수는 [[determinant|행렬식]]의 (4)에 의해 $\det\,[D\varphi(s)]$이다.

(ii) $\hat{\varphi} : O \to \mathbb{R}^2$을 $\varphi$의 확장이라 하자. $O$는 $Q$를 포함하는 열린집합이고 $\hat{\varphi}$는 연속미분가능하며([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (ii)), $Q$의 점에서 $D\hat{\varphi} = D\varphi$이다(입방체 (1)). $\hat{\varphi}$는 $\operatorname{Int} Q$에서 단사이고, 행렬식이 $0$이 아니므로 [[determinant-and-invertibility|행렬식과 가역성]]의 (1)과 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 $\operatorname{Int} Q$의 모든 점에서 $D\hat{\varphi}(s)$는 가역이다. $\hat{\varphi}(Q) = T$이고 $h : T \to \mathbb{R}$는 (1)에 의해 연속이다. 안쪽에서만 단사인 변수 바꾸기의 (4)의 (ii)를 $g = \hat{\varphi}$, 상자 $Q$, 연속함수 $h$에 쓰면
$$
\begin{aligned}
&\int_T h \\
&\quad = \int_Q h(\varphi(s))\,|\det\,[D\varphi(s)]|\,ds
\end{aligned}
$$
이다. (i)과 노름의 동차성([[norm-in-inner-product-space|내적공간의 노름]]의 (3))에 의해 $w(\varphi(s))\,|\det\,[D\varphi(s)]|$는 $\partial_1 (c \circ \varphi)(s) \times \partial_2 (c \circ \varphi)(s)$의 노름이므로, 오른쪽의 피적분함수는 $f((c \circ \varphi)(s))$에 이 노름을 곱한 것이다. $(c \circ \varphi)(Q) = c(T) = K$이므로 오른쪽 적분은 $\int_{c \circ \varphi} f\,dA$이다. $f = 1$이면 넓이의 등식이다.

**8의 증명.** 두 경우 모두 $\psi(x) = Ax + b$인 $A \in L(\mathbb{R}^3, \mathbb{R}^3)$과 $b \in \mathbb{R}^3$이 있다. [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)에 의해 $\psi$는 연속미분가능하고 [[total-derivative|전미분]]의 (3)에 의해 $D\psi = A$이다. 입방체 (4)의 (i)에 의해 $\psi \circ c$는 2-입방체이고 $\partial_j (\psi \circ c)(t) = A\,\partial_j c(t)$이다. $\psi|_K$는 $K$에서 $\psi(K)$로 가는 연속함수이므로 $k(\psi(x))$는 $K$ 위에서 연속이다.

(i) $\psi$의 직교행렬 부분을 $P$라 하면 $Ax = Px$이고, 외적의 (6)에 의해 $P\,\partial_1 c(t) \times P\,\partial_2 c(t) = (\det P)\,P\,n(t)$이다. [[orthogonal-matrix|직교행렬]]의 (5)에 의해 $|\det P| = 1$이고 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (3)에 의해 $\lVert P\,n(t) \rVert = \lVert n(t) \rVert$이므로 이 외적의 노름은 $w(t)$이다. 따라서 두 면적분의 피적분함수는 모두 $k(\psi(c(t)))\,w(t)$이다.

(ii) $Ax = \lambda x$이고 외적의 (1)에 의해 $\lambda\,\partial_1 c(t) \times \lambda\,\partial_2 c(t) = \lambda^2 n(t)$이며 그 노름은 $\lambda^2 w(t)$이다. 선형과 단조의 (3)에서 나온다. $\lambda = 0$이면 $\psi \circ c$는 상수 입방체이고 양변이 $0$이다.

**9의 증명.** (i) 정칙 매개 곡면 $\mathbf{x}$는 $T$를 포함하는 열린집합 $U$ 위의 연속미분가능한 사상이므로 $\mathbf{x}|_T$의 확장이고, 입방체 (1)의 (i)에 의해 $\partial_j (\mathbf{x}|_T)(t) = \partial_j \mathbf{x}(t)$이다. $T$는 콤팩트하고 조르당 가측이므로(ℝⁿ 의 닫힌 상자와 부피의 (3)) [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (1)에 의해 $\operatorname{Area}(\mathbf{x}; T) = \int_T \lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert\,dp$이고, 이것은 $\mathbf{x}|_T$의 넓이의 정의와 같은 식이다. [[first-fundamental-form|제1 기본 형식]]의 (5)에 의해 $U$의 모든 점에서 이 노름은 $\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p) - F_{\mathbf{x}}(p)^2}$이므로 둘째 문장도 성립한다.

(ii) $\mathbf{x}|_T = c$이면 (i)의 증명에서처럼 $T$의 모든 점에서 $\partial_1 c(t) \times \partial_2 c(t) = \partial_1 \mathbf{x}(t) \times \partial_2 \mathbf{x}(t) \ne 0_{\mathbb{R}^3}$이다. 거꾸로 $T$의 모든 점에서 외적이 $0_{\mathbb{R}^3}$이 아니라 하고 $\hat{c} : O \to \mathbb{R}^3$을 $c$의 확장이라 하자. [[regular-parametrized-surface|정칙 매개 곡면]]의 (2)의 (ii)에 의해 $U_0 = \{p \in O : \partial_1 \hat{c}(p) \times \partial_2 \hat{c}(p) \ne 0_{\mathbb{R}^3}\}$은 $\mathbb{R}^2$의 열린집합이고 $\hat{c}|_{U_0}$은 정칙 매개 곡면이다. 입방체 (1)에 의해 $T \subseteq U_0$이고 $\hat{c}|_{U_0}$을 $T$로 제한하면 $c$이다.
:::

## 예시와 반례

:::example[평행사변형 위의 일차함수]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$이고 $a = (2, 0, 1)$, $b = (0, 1, 2)$이며 $c(t) = t_1a + t_2b$라 합시다. $c$는 [[cube-in-rn|k-입방체]]의 (5)의 꼴이므로 2-입방체이고, $\partial_1 c(t) = a$, $\partial_2 c(t) = b$, $a \times b = (-1, -4, 2)$, $\lVert a \times b \rVert = \sqrt{21}$입니다. 넓이는 $\sqrt{21}$이고, $f(x) = x_3$이면 $f(c(t)) = t_1 + 2t_2$이므로 (6)에 의해
$$
\begin{aligned}
&\int_c x_3\,dA \\
&\quad = \sqrt{21} \int_0^1 \Bigl( \int_0^1 (s + 2u)\,du \Bigr)\,ds \\
&\quad = \sqrt{21} \int_0^1 (s + 1)\,ds = \frac{3\sqrt{21}}{2}
\end{aligned}
$$
입니다. 평행사변형의 가운데 점 $c((1/2, 1/2)) = (1, 1/2, 3/2)$에서의 $f$의 값 $3/2$에 넓이를 곱한 것과 같습니다.
:::

:::example[나선면 조각 위의 적분]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 2\pi\}$이고 $c(t) = (t_1\cos t_2,\ t_1\sin t_2,\ t_2)$라 합시다. $c$는 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (7)의 나선면을 $b = 1$로 두고 $T$로 제한한 것이고, 그 항목에 의해 $\lVert \partial_1 c(t) \times \partial_2 c(t) \rVert = \sqrt{1 + t_1^2}$입니다. $f(x) = \sqrt{1 + x_1^2 + x_2^2}$이면 [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $f(c(t)) = \sqrt{1 + t_1^2}$이므로
$$
\begin{aligned}
&\int_c f\,dA \\
&\quad = \int_0^1 \Bigl( \int_0^{2\pi} (1 + s^2)\,du \Bigr)\,ds \\
&\quad = 2\pi \Bigl( 1 + \frac{1}{3} \Bigr) = \frac{8\pi}{3}
\end{aligned}
$$
입니다.
:::

:::example[넓이는 교대형식이 아니다]
$u, v \in \mathbb{R}^3$에 대하여 $N(u, v) = \lVert u \times v \rVert$로 둡시다. 면적분은 $f(c(t))\,N(\partial_1 c(t), \partial_2 c(t))$의 적분입니다. $N$은 $\mathbb{R}^3$ 위의 [[alternating-form|2-교대형식]]이 아닙니다. $N(e_1, e_2) = N(-e_1, e_2) = 1$이어서 합은 $2$이지만, 첫째 자리의 두 벡터를 더하면 $N(0_{\mathbb{R}^3}, e_2) = 0$이므로 $N$은 첫째 자리에 대하여 선형이 아닙니다. 또 $N(e_2, e_1) = N(e_1, e_2) = 1$이라 두 자리를 맞바꾸어도 부호가 바뀌지 않습니다. 이 점이 $dA$를 2-형식으로 읽지 않는 까닭이고, (7)의 (ii)에서 $\det\,[D\varphi(s)]$의 부호를 묻지 않아도 되는 까닭입니다.
:::

:::counterexample[한 번 접은 정사각형의 넓이]
$Q = \{s \in \mathbb{R}^2 : -1 \le s_1 \le 1,\ 0 \le s_2 \le 1\}$이고 $T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$이라 합시다. $c(t) = (t_1, t_2, 0)$, $\varphi(s) = (s_1^2, s_2)$로 정하면 $\varphi(Q) = T$이고 $c \circ \varphi$와 $c$의 상은 같습니다. $\lVert \partial_1 c(t) \times \partial_2 c(t) \rVert = 1$이므로 $c$의 넓이는 $1$입니다. $\det\,[D\varphi(s)] = 2s_1$이므로 (7)의 (i)과 (6)에 의해 $c \circ \varphi$의 넓이는
$$
\int_{-1}^1 |2s_1|\,ds_1 = 2
$$
입니다. $\varphi$는 $s_1$과 $-s_1$을 같은 곳으로 보내므로 $\operatorname{Int} Q$에서 단사가 아니고, $s_1 = 0$에서는 가역도 아닙니다. 종이를 반으로 접어 놓으면 두 겹이 되는 것처럼 넓이가 두 번 세어집니다. $Q$를 $s_1 = 0$에서 쪼개면 (5)에 의해 두 조각의 넓이의 합이고, 각 조각에서는 (7)의 (ii)의 가정이 성립하여 넓이가 $1$씩입니다.
:::

## 확인 질문

:::check[넓이가 0 인 2-입방체의 상은 점 하나인가?]
그렇지 않을 수 있습니다. $0 \le t_1 \le 1$, $0 \le t_2 \le 1$에서 $c(t) = (t_1 + t_2,\ 0,\ 0)$이면 $\partial_1 c(t) = \partial_2 c(t) = e_1$이고 $e_1 \times e_1 = 0_{\mathbb{R}^3}$이므로 (4)에 의해 넓이가 $0$입니다. 그러나 상은 $0_{\mathbb{R}^3}$과 $2e_1$을 잇는 선분입니다. (4)가 말하는 것은 모든 점에서 두 편도함수가 일차종속이라는 것입니다.
:::

:::check[면적분이 0 이면 상 위에서 f = 0 인가?]
아닙니다. $-1 \le t_1 \le 1$, $0 \le t_2 \le 1$에서 $c(t) = (t_1, t_2, 0)$이고 $f(x) = x_1$이면 (6)에 의해 $\int_c f\,dA = \int_{-1}^1 s\,ds = 0$이지만 $f$는 상 위에서 $0$이 아닌 값을 가집니다. 양의 값과 음의 값이 서로 지웁니다.
:::

:::check[(7)의 (ii)에서 상자의 변에서는 det [Dφ(s)] = 0 이어도 되는가?]
됩니다. (ii)는 $\operatorname{Int} Q$의 점만 봅니다. $Q = T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$에서 $\varphi(s) = (s_1^2, s_2)$이면 $\det\,[D\varphi(s)] = 2s_1$이고, 이 값은 $s_1 = 0$인 변에서 $0$입니다. $c(t) = (t_1, t_2, 0)$이면 $c$의 넓이는 $1$이고 $c \circ \varphi$의 넓이도 $\int_0^1 2s\,ds = 1$입니다. 변의 부피가 $0$이어서 적분에 영향을 주지 않는다는 것이 [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]의 내용입니다.
:::
