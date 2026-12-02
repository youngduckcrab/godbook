---
title: 전미분
title_en: Total Derivative
aliases: [전미분가능, 다변수 사상의 미분, 프레셰 미분, total derivative, Fréchet derivative, derivative of a map between euclidean spaces]
kind: definition
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: "ℝⁿ 의 열린집합 U 위의 사상 f : U → ℝᵐ 가 점 p 에서 미분가능하다는 것을, 모든 ε > 0 에 δ > 0 이 있어 ‖h‖ < δ 이고 p + h ∈ U 인 모든 h 에서 ‖f(p + h) − f(p) − Th‖ ≤ ε‖h‖ 인 선형사상 T 가 있다는 것으로 정의한다. 그런 T 는 하나뿐이고 이것을 전미분 Df(p) 라 한다. 같은 조건의 여러 꼴, 아핀 사상의 전미분, 열린집합으로의 제한, 실숫값 함수를 ℝ¹ 값 사상으로 옮겨 미분하는 법을 함께 다룬다."
requires: [function, adding-or-removing-an-element, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, vector-space-basic-properties, linear-map, linear-map-examples, linear-maps-form-a-vector-space, standard-basis, standard-inner-product, norm-in-inner-product-space, triangle-inequality-for-norm, open-ball, open-set-in-metric-space, topology-examples, euclidean-metric-on-rn, rn-identifications-and-concatenation, operator-norm, operator-norm-properties, operator-norm-examples]
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.3절 8.3.1소절 The derivative, Definition 8.3.1 (p.35), Proposition 8.3.2 (pp.35–36), Example 8.3.3 (p.36), Example 8.3.4 (pp.36–37); 8.2절 8.2.4소절 연습문제 8.2.6 (p.32); 8.3.5소절 연습문제 8.3.3, 8.3.9 (pp.43–45)"
    checked: original
    note: "출처 Definition 8.3.1(p.35)은 열린 U ⊂ ℝⁿ 과 f : U → ℝᵐ 에 대해 0 이 아닌 h 로 나눈 몫 ‖f(x + h) − f(x) − Ah‖/‖h‖ 가 h → 0 에서 0 으로 가는 A ∈ L(ℝⁿ, ℝᵐ) 가 있을 때 미분가능이라 하고, 그 A 를 Df(x) 와 f′(x) 두 기호로 쓴다. 이 사이트에는 ℝⁿ 사이 함수의 극한이 없으므로 같은 내용을 나눗셈 없는 ε–δ 꼴로 정의하고(h = 0 도 넣는다), 출처의 몫의 꼴에 가까운 것은 (2)의 (라)로 둔다. 기호는 Df(p) 만 쓴다. (1)은 출처 Proposition 8.3.2(pp.35–36)이고 증명의 길(단위벡터 v 에 h = (δ/2)v 를 넣어 ‖(A − B)v‖ 를 누르고 연산자 노름으로 마무리)이 같다. 출처는 0 이 아닌 h 로 나눈 두 몫을 더하고 'δ-ball around the origin' 안의 h 를 쓰며, 이 항목은 나누지 않고 두 부등식을 더하고 B(p, r) ⊆ U 인 r 로 δ 를 줄여 p + h ∈ U 를 확인한다. (3)의 선형사상의 경우는 출처 Example 8.3.3(p.36)이다. (5)의 (i)은 출처 연습문제 8.2.6 b)(p.32: Bx = b · x 로 정한 B ∈ L(ℝⁿ, ℝ) 의 연산자 노름은 ‖b‖)를 ℝ 대신 ℝ¹ 위에서 진술한 것이다. 출처는 실숫값 함수의 미분을 L(ℝⁿ, ℝ) 의 원소로 다루고(연습문제 8.3.9, p.45: 'the zero mapping in L(ℝⁿ, ℝ)'), 이 사이트는 ℝ 과 ℝ¹ 을 같은 것으로 보지 않으므로 g 대신 ge₁ 을 미분한다. 예시 '두 좌표의 곱'은 출처 Example 8.3.4(pp.36–37: 성분이 다항식 꼴인 ℝ² → ℝ² 의 사상을 원점에서 정의로 직접 미분)와 연습문제 8.3.3(p.43)과 같은 발상이다."
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, Definition 5.3.5, Example 5.3.5, trench_real_analysis.tex:22954–23005; 연습문제 5.3.16, 5.3.25, tex:23874–23882, 24030–24037; 6.2 Continuity and Differentiability of Transformations, Theorem 6.2.2 와 그 증명 뒤 문단, tex:27108–27185; 연습문제 6.2.2, tex:27902–27931"
    checked: original
    note: "출처 Definition 5.3.5(tex:22954)는 실숫값 함수 f 와 정의역의 내부의 점 X₀ 에서, 극한 X → X₀ 의 몫 (f(X) − f(X₀) − Σ m_i(x_i − x_{i0}))/|X − X₀| 이 0 인 상수 m_1, …, m_n 이 있을 때 미분가능이라 한다. 이 항목 (5)의 (ii)의 벡터 a 가 그 상수들 (m_1, …, m_n) 에 해당한다. 출처는 정의역을 열린집합으로 두지 않고 내부의 점에서 정의하며, 이 항목은 정의역을 처음부터 열린집합으로 둔다. 출처 Theorem 6.2.2(tex:27108)는 벡터값 사상의 미분가능(성분마다의 미분가능, Definition 5.4.1)을 행렬 A 의 몫의 극한으로 바꿔 말하고 A 가 편도함수로 하나로 정해진다고 하며, 증명 뒤 문단(tex:27176–27185)은 U + A(X − X₀) 꼴의 사상을 affine 이라 부른다. 이 항목 (3)의 아핀 사상과 같은 꼴이다. 출처 연습문제 5.3.25(tex:24030: 미분가능한 f 에서 몫이 0 으로 가는 상수 a, b, c 는 f(x₀, y₀), f_x, f_y 이다)는 (5)의 (ii)의 a 가 하나뿐이라는 것과 같은 발상이다. 예시 '두 좌표의 곱'은 출처 Example 5.3.5(tex:22967: x² + 2xy 를 정의로 직접 미분)와 연습문제 5.3.16 (a), (b)(tex:23874), 6.2.2 (b)(tex:27919: 성분에 xy 가 있는 사상)와 같은 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(특수형의 정의역 r = ρ(‖v‖ + 1)⁻¹ 의 경계 v = 0 대입, 뒤 단원 경로 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$m$, $n$은 자연수이다. $\mathbb{R}^n$, $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 열린 공 $B(p, r)$는 [[open-ball]]의 것이고, $\mathbb{R}^n$의 열린집합은 [[open-set-in-metric-space]]의 것이다. $L(\mathbb{R}^n, \mathbb{R}^m)$과 영사상 $o$는 [[linear-maps-form-a-vector-space|선형사상의 공간]]과 [[linear-map-examples|선형사상의 예]]의 것이고, 연산자 노름 $\lVert \cdot \rVert_{\mathrm{op}}$과 행렬 $[T]$의 행은 [[operator-norm|선형사상의 연산자 노름]]의 것이다. $|\cdot|$은 [[absolute-value|절댓값]]이고, 함수의 제한 $f|_V$는 [[adding-or-removing-an-element|함수의 제한]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합, $p$는 $U$의 점, $f : U \to \mathbb{R}^m$은 함수이다.

**미분 조건.** $T \in L(\mathbb{R}^n, \mathbb{R}^m)$가 다음을 만족할 때 "$T$는 $p$에서 $f$의 **미분 조건**을 만족한다"고 한다: 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\lVert h \rVert < \delta$이고 $p + h \in U$인 모든 $h \in \mathbb{R}^n$에서

$$
\lVert f(p + h) - f(p) - Th \rVert \le \varepsilon \lVert h \rVert
$$

이다. $h = 0_{\mathbb{R}^n}$도 이 조건에 든다.

**미분가능과 전미분.** $f$가 $p$에서 **미분가능하다**(differentiable at $p$)는 것은 정확히 $p$에서 $f$의 미분 조건을 만족하는 $T \in L(\mathbb{R}^n, \mathbb{R}^m)$가 있을 때이다. 그런 $T$는 하나뿐이고(아래 (1)), 그것을 $f$의 $p$에서의 **전미분**(total derivative)이라 하며 $Df(p)$로 쓴다. $f$가 $p$에서 미분가능하지 않으면 기호 $Df(p)$를 쓰지 않는다. 이 강의에서 정의역이 $\mathbb{R}^n$의 열린집합인 사상에 "미분가능"이라고만 쓰면 이 뜻이고, 구간 위의 실함수나 곡선의 미분가능과 구별할 때는 **전미분가능**이라 한다.

**집합에서 미분가능.** $A \subseteq U$일 때 $f$가 **$A$에서 미분가능하다**는 것은 정확히 $A$의 모든 점에서 $f$가 미분가능할 때이다. $f$가 $U$에서 미분가능하면 $f$를 **미분가능한 사상**이라 하고, $x \in U$에서의 값이 $Df(x)$인 함수 $Df : U \to L(\mathbb{R}^n, \mathbb{R}^m)$을 $f$의 **전미분**이라 한다.

**실숫값 함수.** $e_1$은 $\mathbb{R}^1$의 [[standard-basis|표준기저]]이고, 실수 $c$에 대하여 $ce_1$은 $1$에서의 값이 $c$인 $\mathbb{R}^1$의 원소이다([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)). 함수 $g : U \to \mathbb{R}$에 대하여 $x \in U$에서의 값이 $g(x)e_1$인 사상 $U \to \mathbb{R}^1$을 $ge_1$로 쓴다. $g$가 $p$에서 **미분가능하다**는 것은 정확히 $ge_1$이 $p$에서 미분가능할 때이다. 실숫값 함수에는 기호 $Dg(p)$를 따로 두지 않고 $D(ge_1)(p) \in L(\mathbb{R}^n, \mathbb{R}^1)$을 쓴다. "$A$에서 미분가능"도 같은 방식으로 정한다.

다음이 성립한다.

1. (유일성) $p$에서 $f$의 미분 조건을 만족하는 $L(\mathbb{R}^n, \mathbb{R}^m)$의 원소는 많아야 하나이다. 따라서 $f$가 $p$에서 미분가능하고 $T \in L(\mathbb{R}^n, \mathbb{R}^m)$가 $p$에서 $f$의 미분 조건을 만족하면 $T = Df(p)$이다.
2. (같은 조건의 여러 꼴) $T \in L(\mathbb{R}^n, \mathbb{R}^m)$에 대하여 다음 넷은 서로 같다.
   - (가) $T$는 $p$에서 $f$의 미분 조건을 만족한다.
   - (나) 모든 양수 $\varepsilon$에 대하여 $B(p, \delta) \subseteq U$인 양수 $\delta$가 있어, $\lVert h \rVert < \delta$인 모든 $h \in \mathbb{R}^n$에서 $p + h \in U$이고 $\lVert f(p + h) - f(p) - Th \rVert \le \varepsilon \lVert h \rVert$이다.
   - (다) 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\lVert x - p \rVert < \delta$인 모든 $x \in U$에서 $\lVert f(x) - f(p) - T(x - p) \rVert \le \varepsilon \lVert x - p \rVert$이다.
   - (라) 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $h \ne 0_{\mathbb{R}^n}$이고 $\lVert h \rVert < \delta$이며 $p + h \in U$인 모든 $h \in \mathbb{R}^n$에서 $\lVert f(p + h) - f(p) - Th \rVert < \varepsilon \lVert h \rVert$이다.
3. (아핀 사상) $T \in L(\mathbb{R}^n, \mathbb{R}^m)$이고 $b \in \mathbb{R}^m$이며 모든 $x \in U$에서 $f(x) = Tx + b$이면, $f$는 $U$에서 미분가능하고 모든 $x \in U$에서 $Df(x) = T$이다. 특히 상수 사상의 전미분은 모든 점에서 영사상 $o$이고, 선형사상 $T$를 $U$로 제한한 사상의 전미분은 모든 점에서 $T$이다.
4. (국소성) $V$가 $\mathbb{R}^n$의 열린집합이고 $V \subseteq U$이며 $p \in V$라 하자.
   - (i) $f$가 $p$에서 미분가능한 것은 정확히 $f|_V : V \to \mathbb{R}^m$이 $p$에서 미분가능할 때이고, 그때 $D(f|_V)(p) = Df(p)$이다.
   - (ii) $W$가 $\mathbb{R}^n$의 열린집합이고 $V \subseteq W$이며, $k : W \to \mathbb{R}^m$이 모든 $x \in V$에서 $k(x) = f(x)$를 만족한다고 하자. 그러면 $f$가 $p$에서 미분가능한 것은 정확히 $k$가 $p$에서 미분가능할 때이고, 그때 $Dk(p) = Df(p)$이다.
5. (실숫값 함수)
   - (i) $a \in \mathbb{R}^n$이면 $h$에서의 값이 $\langle a, h \rangle e_1$인 사상 $\mathbb{R}^n \to \mathbb{R}^1$은 $L(\mathbb{R}^n, \mathbb{R}^1)$의 원소이고 그 연산자 노름은 $\lVert a \rVert$이다. 거꾸로 $S \in L(\mathbb{R}^n, \mathbb{R}^1)$이면 모든 $h \in \mathbb{R}^n$에서 $Sh = \langle a, h \rangle e_1$인 $a \in \mathbb{R}^n$이 정확히 하나 있고, 그것은 $[S]$의 첫째 행 $r_1$이다.
   - (ii) $g : U \to \mathbb{R}$가 $p$에서 미분가능한 것은 정확히 다음을 만족하는 $a \in \mathbb{R}^n$이 있을 때이다: 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\lVert h \rVert < \delta$이고 $p + h \in U$인 모든 $h \in \mathbb{R}^n$에서 $|g(p + h) - g(p) - \langle a, h \rangle| \le \varepsilon \lVert h \rVert$이다. 그런 $a$는 하나뿐이고, 모든 $h \in \mathbb{R}^n$에서 $D(ge_1)(p)h = \langle a, h \rangle e_1$이며 $\lVert D(ge_1)(p) \rVert_{\mathrm{op}} = \lVert a \rVert$이다.
:::

:::english
Let $m$ and $n$ be natural numbers. Give $\mathbb{R}^n$ and $\mathbb{R}^m$ the standard inner product, its norm $\lVert \cdot \rVert$ and the euclidean metric. Open balls $B(p, r)$ and open subsets of $\mathbb{R}^n$ are as before. $L(\mathbb{R}^n, \mathbb{R}^m)$ is the space of linear maps with zero map $o$; the operator norm $\lVert \cdot \rVert_{\mathrm{op}}$ and the rows of the matrix $[T]$ are as before; $|\cdot|$ is the absolute value and $f|_V$ is the restriction of a function. Below, $U$ is an open subset of $\mathbb{R}^n$, $p$ is a point of $U$ and $f : U \to \mathbb{R}^m$ is a function.

**Differentiability condition.** We say that $T \in L(\mathbb{R}^n, \mathbb{R}^m)$ **satisfies the differentiability condition for $f$ at $p$** if for every positive $\varepsilon$ there is a positive $\delta$ such that for all $h \in \mathbb{R}^n$ with $\lVert h \rVert < \delta$ and $p + h \in U$,

$$
\lVert f(p + h) - f(p) - Th \rVert \le \varepsilon \lVert h \rVert .
$$

The vector $h = 0_{\mathbb{R}^n}$ is included in this condition.

**Differentiability and the total derivative.** $f$ is **differentiable at $p$** exactly when some $T \in L(\mathbb{R}^n, \mathbb{R}^m)$ satisfies the differentiability condition for $f$ at $p$. Such a $T$ is unique ((1) below); it is called the **total derivative** of $f$ at $p$ and is written $Df(p)$. If $f$ is not differentiable at $p$, the symbol $Df(p)$ is not used. In this course, "differentiable" for a map whose domain is an open subset of $\mathbb{R}^n$ has this meaning; to distinguish it from differentiability of real functions on intervals or of curves, we say **totally differentiable**.

**Differentiability on a set.** For $A \subseteq U$, $f$ is **differentiable on $A$** exactly when $f$ is differentiable at every point of $A$. If $f$ is differentiable on $U$, then $f$ is called a **differentiable map**, and the function $Df : U \to L(\mathbb{R}^n, \mathbb{R}^m)$ whose value at $x \in U$ is $Df(x)$ is called the **total derivative** of $f$.

**Real-valued functions.** $e_1$ is the standard basis vector of $\mathbb{R}^1$, and for a real number $c$, $ce_1$ is the element of $\mathbb{R}^1$ whose value at $1$ is $c$. For a function $g : U \to \mathbb{R}$, write $ge_1$ for the map $U \to \mathbb{R}^1$ whose value at $x \in U$ is $g(x)e_1$. $g$ is **differentiable at $p$** exactly when $ge_1$ is differentiable at $p$. No separate symbol $Dg(p)$ is introduced for real-valued functions; we use $D(ge_1)(p) \in L(\mathbb{R}^n, \mathbb{R}^1)$. "Differentiable on $A$" is defined in the same way.

The following hold.

1. (Uniqueness) At most one element of $L(\mathbb{R}^n, \mathbb{R}^m)$ satisfies the differentiability condition for $f$ at $p$. Hence if $f$ is differentiable at $p$ and $T \in L(\mathbb{R}^n, \mathbb{R}^m)$ satisfies the differentiability condition for $f$ at $p$, then $T = Df(p)$.
2. (Equivalent forms of the condition) For $T \in L(\mathbb{R}^n, \mathbb{R}^m)$ the following four statements are equivalent.
   - (a) $T$ satisfies the differentiability condition for $f$ at $p$.
   - (b) For every positive $\varepsilon$ there is a positive $\delta$ with $B(p, \delta) \subseteq U$ such that for all $h \in \mathbb{R}^n$ with $\lVert h \rVert < \delta$ we have $p + h \in U$ and $\lVert f(p + h) - f(p) - Th \rVert \le \varepsilon \lVert h \rVert$.
   - (c) For every positive $\varepsilon$ there is a positive $\delta$ such that for all $x \in U$ with $\lVert x - p \rVert < \delta$ we have $\lVert f(x) - f(p) - T(x - p) \rVert \le \varepsilon \lVert x - p \rVert$.
   - (d) For every positive $\varepsilon$ there is a positive $\delta$ such that for all $h \in \mathbb{R}^n$ with $h \ne 0_{\mathbb{R}^n}$, $\lVert h \rVert < \delta$ and $p + h \in U$ we have $\lVert f(p + h) - f(p) - Th \rVert < \varepsilon \lVert h \rVert$.
3. (Affine maps) If $T \in L(\mathbb{R}^n, \mathbb{R}^m)$, $b \in \mathbb{R}^m$ and $f(x) = Tx + b$ for all $x \in U$, then $f$ is differentiable on $U$ and $Df(x) = T$ for all $x \in U$. In particular, the total derivative of a constant map is the zero map $o$ at every point, and the total derivative of the restriction to $U$ of a linear map $T$ is $T$ at every point.
4. (Locality) Let $V$ be an open subset of $\mathbb{R}^n$ with $V \subseteq U$ and $p \in V$.
   - (i) $f$ is differentiable at $p$ exactly when $f|_V : V \to \mathbb{R}^m$ is differentiable at $p$, and then $D(f|_V)(p) = Df(p)$.
   - (ii) Let $W$ be an open subset of $\mathbb{R}^n$ with $V \subseteq W$, and let $k : W \to \mathbb{R}^m$ satisfy $k(x) = f(x)$ for all $x \in V$. Then $f$ is differentiable at $p$ exactly when $k$ is differentiable at $p$, and then $Dk(p) = Df(p)$.
5. (Real-valued functions)
   - (i) If $a \in \mathbb{R}^n$, then the map $\mathbb{R}^n \to \mathbb{R}^1$ whose value at $h$ is $\langle a, h \rangle e_1$ belongs to $L(\mathbb{R}^n, \mathbb{R}^1)$ and its operator norm is $\lVert a \rVert$. Conversely, if $S \in L(\mathbb{R}^n, \mathbb{R}^1)$, there is exactly one $a \in \mathbb{R}^n$ with $Sh = \langle a, h \rangle e_1$ for all $h \in \mathbb{R}^n$, namely the first row $r_1$ of $[S]$.
   - (ii) $g : U \to \mathbb{R}$ is differentiable at $p$ exactly when there is $a \in \mathbb{R}^n$ with the following property: for every positive $\varepsilon$ there is a positive $\delta$ such that for all $h \in \mathbb{R}^n$ with $\lVert h \rVert < \delta$ and $p + h \in U$, $|g(p + h) - g(p) - \langle a, h \rangle| \le \varepsilon \lVert h \rVert$. Such an $a$ is unique, $D(ge_1)(p)h = \langle a, h \rangle e_1$ for all $h \in \mathbb{R}^n$, and $\lVert D(ge_1)(p) \rVert_{\mathrm{op}} = \lVert a \rVert$.
:::

## 직관

해석학 입문의 미분계수 $f'(c)$는 $c$ 가까이에서 $f(c + h) - f(c)$를 $f'(c)h$로 어림할 때의 오차가 $|h|$에 비해 얼마든지 작아진다는 수였습니다. 변수가 여럿이고 값도 여럿이면 "수를 곱하는 것" 자리에 선형사상이 들어옵니다. 미분 조건은 $p$에서 조금 움직인 변위 $h$에 대해 값의 변화 $f(p + h) - f(p)$를 $Th$로 어림한 오차가 $\lVert h \rVert$의 $\varepsilon$배 이하라는 것이고, 이것이 원하는 $\varepsilon$마다 $p$ 가까이에서 성립해야 합니다.

지도를 확대하는 것에 빗대 볼 수 있습니다. 둥근 지구를 아무리 넓게 보아도 평면이 아니지만, 한 점 둘레를 충분히 확대하면 평면 지도와 거의 구별되지 않습니다. 여기서 "확대한 정도"가 $\delta$, "평면 지도"가 선형사상 $T$로 정한 변화 $Th$, "거의 구별되지 않는다"가 오차 $\le \varepsilon \lVert h \rVert$입니다. 비유와 다른 점은, 오차를 고정된 크기가 아니라 움직인 거리 $\lVert h \rVert$에 비례해 잰다는 것입니다. 오차가 $\lVert h \rVert$보다 빨리 작아져야 하므로 기울기를 잘못 잡은 선형사상은 조건을 만족하지 못합니다.

출처들은 오차를 $\lVert h \rVert$로 나눈 몫의 극한으로 정의하지만, 이 사이트에는 $\mathbb{R}^n$ 사이 함수의 극한이 없으므로 나눗셈 없는 부등식으로 씁니다. 그래서 $h = 0_{\mathbb{R}^n}$도 조건에 들고, 그때 양변은 모두 $0$입니다. 몫의 꼴에 가까운 것은 (2)의 (라)입니다.

(1)의 증명은 $p$에서 모든 방향으로 조금씩 움직일 수 있다는 것을 씁니다. 그래서 정의역을 열린집합으로 둡니다. $\mathbb{R}^2$의 부분집합인 정의역이 $p$를 지나는 한 직선 위에만 있으면 그 직선과 다른 방향에서의 $T$의 값은 조건에 나타나지 않으므로, 조건을 만족하는 선형사상이 하나 있으면 그 방향의 값을 바꾼 것도 조건을 만족합니다(아래 반례).

## 성질의 증명

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "절댓값 (n)"은 [[absolute-value|절댓값]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]]의 번호, "연산자 노름 (n)"은 [[operator-norm|선형사상의 연산자 노름]]의 번호이다. 실수의 계산 (K…)은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 벡터의 계산은 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B…)와 벡터공간의 공리로 한다.

**준비.** (ㄱ) $x, y \in \mathbb{R}^n$이고 $r > 0$이면, $y \in B(x, r)$인 것은 정확히 $\lVert y - x \rVert < r$일 때이다. [[open-ball|열린 공]]의 정의에 의해 $y \in B(x, r)$은 $d(x, y) = \lVert x - y \rVert < r$이고, 노름 (3)에 의해 $\lVert x - y \rVert = \lVert y - x \rVert$이기 때문이다. (ㄴ) $U$는 열린집합이고 $p \in U$이므로 [[open-set-in-metric-space|열린집합]]의 정의에 의해 $B(p, r_0) \subseteq U$인 양수 $r_0$이 있다. $h \in \mathbb{R}^n$이면 $(p + h) - p = h$이므로, $\lVert h \rVert < r_0$이면 (ㄱ)에 의해 $p + h \in B(p, r_0) \subseteq U$이다. (ㄷ) 양수 $s$, $t$에 대하여 $\min\{s, t\}$는 $s$이거나 $t$이므로 양수이고, $s$ 이하이며 $t$ 이하이다(절댓값 (10)).

**(1).** $T$, $T'$이 모두 $p$에서 $f$의 미분 조건을 만족한다고 하자. $S = T - T'$로 두면 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 (2)에 의해 $S \in L(\mathbb{R}^n, \mathbb{R}^m)$이고, [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (1)에 의해 모든 $h$에서 $Sh = Th - T'h$이다. 연산자 노름 (1)에 의해 $\lVert Sx_0 \rVert = \lVert S \rVert_{\mathrm{op}}$인 단위벡터 $x_0$이 있다.

$\eta$를 양수라 하고 $\varepsilon = \eta/2$로 두면 순서 (8)에 의해 $\varepsilon$은 양수이다. 미분 조건에 의해 $T$에 대한 $\delta_1$, $T'$에 대한 $\delta_2$가 이 $\varepsilon$에 대하여 있다. (ㄷ)을 두 번 써서 $\delta = \min\{\min\{\delta_1, \delta_2\}, r_0\}$로 두면 $\delta$는 양수이고 $\delta \le \delta_1$, $\delta \le \delta_2$, $\delta \le r_0$이다(순서 (1)의 (v)). $h = (\delta/2)x_0$으로 두면 노름 (3)과 절댓값 (1)에 의해 $\lVert h \rVert = (\delta/2)\lVert x_0 \rVert = \delta/2$이고((K4)), 순서 (8)에 의해 $\delta/2 < \delta$이다. 순서 (1)의 (v)에 의해 $\lVert h \rVert$는 $\delta_1$, $\delta_2$, $r_0$보다 작고, (ㄴ)에 의해 $p + h \in U$이다. 벡터의 계산으로

$$
\begin{aligned}
Sh &= \bigl(f(p + h) - f(p) - T'h\bigr) \\
&\quad - \bigl(f(p + h) - f(p) - Th\bigr)
\end{aligned}
$$

이므로 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)과 노름 (3), 두 미분 조건, 순서 (2)의 (iii)에 의해 $\lVert Sh \rVert \le \varepsilon\lVert h \rVert + \varepsilon\lVert h \rVert = \eta\lVert h \rVert$이다((K3), (K4)). 한편 [[linear-map|선형사상]]의 (T-배)에 의해 $Sh = (\delta/2)Sx_0$이므로 노름 (3)에 의해 $\lVert Sh \rVert = (\delta/2)\lVert S \rVert_{\mathrm{op}}$이다. 따라서 $(\delta/2)\lVert S \rVert_{\mathrm{op}} \le \eta(\delta/2)$이고((K1)), $0 < \delta/2$이므로 순서 (6)의 (iv)에 의해 $\lVert S \rVert_{\mathrm{op}} \le \eta$이다.

이것이 모든 양수 $\eta$에서 성립하므로 순서 (9)에 의해 $\lVert S \rVert_{\mathrm{op}} \le 0$이고, 연산자 노름 (1)의 $0 \le \lVert S \rVert_{\mathrm{op}}$와 순서 (1)의 (ii)에 의해 $\lVert S \rVert_{\mathrm{op}} = 0$이다. 연산자 노름 (3)에 의해 $T - T' = o$이고, (B12)에 의해 $T = T'$이다. 끝 문장은 $T$와 $Df(p)$가 모두 미분 조건을 만족하므로 방금 보인 것에서 나온다.

**(2).** (가)에서 (나): $\varepsilon > 0$이라 하고 (가)의 $\delta_1$을 잡아 $\delta = \min\{\delta_1, r_0\}$로 두자((ㄷ)). [[open-ball|열린 공]]의 (2)에 의해 $B(p, \delta) \subseteq B(p, r_0) \subseteq U$이다. $\lVert h \rVert < \delta$이면 (ㄴ)과 같은 이유로 $p + h \in B(p, \delta) \subseteq U$이고, $\lVert h \rVert < \delta_1$이므로(순서 (1)의 (v)) (가)의 부등식이 성립한다.

(나)에서 (다): $\varepsilon > 0$이라 하고 (나)의 $\delta$를 잡자. $x \in U$이고 $\lVert x - p \rVert < \delta$이면 $h = x - p$에 대하여 $p + h = x$이므로, (나)의 부등식이 바로 (다)의 부등식이다.

(다)에서 (가): $\varepsilon > 0$이라 하고 (다)의 $\delta$를 잡자. $\lVert h \rVert < \delta$이고 $p + h \in U$이면 $x = p + h$는 $U$의 점이고 $x - p = h$이므로, (다)의 부등식이 바로 (가)의 부등식이다.

(가)에서 (라): $\varepsilon > 0$이라 하고 (가)를 양수 $\varepsilon/2$에 써서 $\delta$를 잡자(순서 (8)). $h \ne 0_{\mathbb{R}^n}$이면 노름 (1)에 의해 $0 < \lVert h \rVert$이고, 순서 (8)의 $\varepsilon/2 < \varepsilon$과 순서 (4)의 (i)에 의해 $(\varepsilon/2)\lVert h \rVert < \varepsilon\lVert h \rVert$이다. 순서 (1)의 (v)에 의해 (라)의 부등식이 성립한다.

(라)에서 (가): $\varepsilon > 0$이라 하고 (라)의 $\delta$를 잡자. $\lVert h \rVert < \delta$이고 $p + h \in U$라 하자. $h = 0_{\mathbb{R}^n}$이면 [[linear-map|선형사상]]의 (T1)에 의해 $f(p) - f(p) - T0_{\mathbb{R}^n} = 0_{\mathbb{R}^m}$이고, 노름 (1)과 (K9)에 의해 양변이 $0$이므로 부등식이 성립한다. $h \ne 0_{\mathbb{R}^n}$이면 (라)의 $<$에서 [[real-order-axioms|실수의 순서]]의 $\le$의 정의에 의해 $\le$가 나온다.

**(3).** $x \in U$라 하자. $x + h \in U$인 모든 $h$에서 (T-합)에 의해 $T(x + h) = Tx + Th$이므로, 벡터의 계산으로 $f(x + h) - f(x) - Th = (Tx + Th + b) - (Tx + b) - Th = 0_{\mathbb{R}^m}$이다. 노름 (1)에 의해 왼쪽 부등식의 왼쪽은 $0$이고, 오른쪽 $\varepsilon\lVert h \rVert$는 순서 (4)의 (iv)에 의해 $0$ 이상이다. 그래서 모든 양수 $\varepsilon$에 대하여 $\delta = 1$이 미분 조건을 만족시키고, $T$는 $x$에서 $f$의 미분 조건을 만족한다. 정의와 (1)에 의해 $f$는 $x$에서 미분가능하고 $Df(x) = T$이다. 상수 사상은 $T = o$인 경우이고([[linear-map-examples|선형사상의 예]]의 (1), $o x + b = b$), 선형사상의 제한은 $b = 0_{\mathbb{R}^m}$인 경우이다.

**(4)의 (i).** $f|_V$는 $V$에서 $\mathbb{R}^m$으로의 함수이고 모든 $x \in V$에서 $f|_V(x) = f(x)$이다([[adding-or-removing-an-element|함수의 제한]]). $V$가 열린집합이고 $p \in V$이므로 $f|_V$의 $p$에서의 미분 조건과 미분가능은 정의대로 뜻이 있다.

$f$가 $p$에서 미분가능하다고 하고 $T = Df(p)$로 두자. $\varepsilon > 0$에 대하여 $f$의 미분 조건의 $\delta$를 잡는다. $\lVert h \rVert < \delta$이고 $p + h \in V$이면 $p + h \in U$이므로 $\lVert f|_V(p + h) - f|_V(p) - Th \rVert = \lVert f(p + h) - f(p) - Th \rVert \le \varepsilon\lVert h \rVert$이다. 그래서 $T$는 $p$에서 $f|_V$의 미분 조건을 만족하고, $f|_V$는 $p$에서 미분가능하며 (1)에 의해 $D(f|_V)(p) = T$이다.

거꾸로 $f|_V$가 $p$에서 미분가능하다고 하고 $T = D(f|_V)(p)$로 두자. (ㄴ)과 같은 이유로 $B(p, r_1) \subseteq V$인 양수 $r_1$이 있다. $\varepsilon > 0$에 대하여 $f|_V$의 미분 조건의 $\delta_1$을 잡고 $\delta = \min\{\delta_1, r_1\}$로 둔다((ㄷ)). $\lVert h \rVert < \delta$이고 $p + h \in U$이면 $\lVert h \rVert < r_1$이므로 (ㄱ)에 의해 $p + h \in B(p, r_1) \subseteq V$이고, $\lVert h \rVert < \delta_1$이므로 $\lVert f(p + h) - f(p) - Th \rVert = \lVert f|_V(p + h) - f|_V(p) - Th \rVert \le \varepsilon\lVert h \rVert$이다. 그래서 $T$는 $p$에서 $f$의 미분 조건을 만족하고, (1)에 의해 $Df(p) = T$이다.

**(4)의 (ii).** $f|_V$와 $k|_V$는 모두 $V$에서 $\mathbb{R}^m$으로의 함수이고 모든 점에서 값이 같으므로 [[function|함수]]의 같음에 의해 $f|_V = k|_V$이다. (i)을 $U$ 위의 $f$와 $W$ 위의 $k$에 각각 쓰면, $f$가 $p$에서 미분가능한 것은 정확히 $f|_V = k|_V$가 $p$에서 미분가능할 때이고, 이것은 정확히 $k$가 $p$에서 미분가능할 때이다. 그때 $Df(p) = D(f|_V)(p) = D(k|_V)(p) = Dk(p)$이다.

**(5)의 (i).** [[operator-norm-examples|연산자 노름의 예]]의 (3)을 $m = 1$, $\mathbb{R}^1$의 원소 $e_1$, $\mathbb{R}^n$의 원소 $a$에 쓰면, $h$에서의 값이 $\langle a, h \rangle e_1$인 사상은 선형사상이고 그 연산자 노름은 $\lVert e_1 \rVert\lVert a \rVert$이다. 노름 (8)에 의해 $\lVert e_1 \rVert = 1$이므로 이것은 $\lVert a \rVert$이다((K1), (K4)). 거꾸로 $S \in L(\mathbb{R}^n, \mathbb{R}^1)$이면 연산자 노름 (6)의 (ii)에 의해 모든 $h$에서 $Sh = \langle r_1, h \rangle e_1$이므로 $a = r_1$이 그런 원소이다. $a$, $a'$이 모두 그런 원소이면 모든 $h$에서 $\langle a, h \rangle e_1 = \langle a', h \rangle e_1$이다. $k \in \{1, \dots, n\}$에 대하여 $h = e_k$로 두고 양변의 $1$에서의 값을 보면, [[standard-inner-product|표준내적]]의 (2)에 의해 $a_k = \langle a, e_k \rangle = \langle a', e_k \rangle = a'_k$이다. 모든 자리의 값이 같으므로 $a = a'$이다.

**(5)의 (ii).** $a \in \mathbb{R}^n$에 대하여 $h$에서의 값이 $\langle a, h \rangle e_1$인 (i)의 선형사상을 $S_a$로 쓰자. $p + h \in U$이면 벡터의 계산((B11)과 분배법칙)으로

$$
\begin{aligned}
&(ge_1)(p + h) - (ge_1)(p) - S_a h \\
&\quad = \bigl(g(p + h) - g(p) \\
&\qquad - \langle a, h \rangle\bigr)e_1
\end{aligned}
$$

이고, 노름 (3)과 $\lVert e_1 \rVert = 1$에 의해 그 노름은 $|g(p + h) - g(p) - \langle a, h \rangle|$이다. 따라서 "$S_a$가 $p$에서 $ge_1$의 미분 조건을 만족한다"는 것은 정확히 "$a$가 (ii)의 조건을 만족한다"는 것이다.

$g$가 $p$에서 미분가능하면, 정의에 의해 $S = D(ge_1)(p)$가 $p$에서 $ge_1$의 미분 조건을 만족하고, (i)에 의해 어떤 $a$에 대하여 $S = S_a$이므로 이 $a$가 (ii)의 조건을 만족한다. 거꾸로 $a$가 (ii)의 조건을 만족하면 $S_a$가 $p$에서 $ge_1$의 미분 조건을 만족하므로 $ge_1$, 곧 $g$가 $p$에서 미분가능하고, (1)에 의해 $D(ge_1)(p) = S_a$이다. $a$와 $a'$이 모두 (ii)의 조건을 만족하면 $S_a$와 $S_{a'}$이 모두 미분 조건을 만족하므로 (1)에 의해 $S_a = S_{a'}$이고, (i)의 "정확히 하나"에 의해 $a = a'$이다. 끝으로 (i)에 의해 $\lVert D(ge_1)(p) \rVert_{\mathrm{op}} = \lVert S_a \rVert_{\mathrm{op}} = \lVert a \rVert$이다.
:::

## 예시와 반례

:::example[두 좌표의 곱]
$g : \mathbb{R}^2 \to \mathbb{R}$를 $g(x) = x_1x_2$로 두고, $p \in \mathbb{R}^2$에서 $a = (p_2, p_1)$으로 둡니다. $\mathbb{R}^2$는 [[open-set-in-metric-space|열린집합]]의 (1)에 의해 열린집합입니다. [[standard-inner-product|표준내적]]의 정의에 의해 $\langle a, h \rangle = p_2h_1 + p_1h_2$이므로, 전개하면

$$
\begin{aligned}
&g(p + h) - g(p) - \langle a, h \rangle \\
&\quad = (p_1 + h_1)(p_2 + h_2) - p_1p_2 \\
&\qquad - p_2h_1 - p_1h_2 = h_1h_2
\end{aligned}
$$

입니다. [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (i)을 $h$와 $0_{\mathbb{R}^2}$에 쓰면 $|h_1| \le \lVert h \rVert$이고 $|h_2| \le \lVert h \rVert$이므로, [[absolute-value|절댓값]]의 (4)와 [[order-properties-of-reals|실수의 순서의 성질]]의 (11)의 (i)에 의해 $|h_1h_2| \le \lVert h \rVert\lVert h \rVert$입니다. 그래서 양수 $\varepsilon$에 대하여 $\delta = \varepsilon$으로 잡으면 $\lVert h \rVert < \delta$에서 $|h_1h_2| \le \varepsilon\lVert h \rVert$입니다(같은 항목의 (4)의 (iii)).

(5)의 (ii)에 의해 $g$는 모든 점 $p$에서 미분가능하고 $D(ge_1)(p)h = (p_2h_1 + p_1h_2)e_1$이며, 그 연산자 노름은 $\lVert a \rVert = \sqrt{p_2p_2 + p_1p_1} = \lVert p \rVert$입니다. 예를 들어 $p = (3, 4)$이면 $D(ge_1)(p)h = (4h_1 + 3h_2)e_1$이고 연산자 노름은 $5$입니다.
:::

:::counterexample[가로축 위에서만 정의된 함수]
$A = \{x \in \mathbb{R}^2 : x_2 = 0\}$ 위의 함수 $f : A \to \mathbb{R}^1$을 모든 점에서 $0_{\mathbb{R}^1}$으로 두고, 정의역만 열린집합이 아닌 채로 미분 조건을 $p = 0_{\mathbb{R}^2}$에서 그대로 적어 봅니다. 실수 $c$마다 $T_c h = \langle ce_2, h \rangle e_1 = ch_2e_1$로 두면 (5)의 (i)에 의해 $T_c \in L(\mathbb{R}^2, \mathbb{R}^1)$입니다. $0_{\mathbb{R}^2} + h \in A$이면 $h_2 = 0$이므로 $T_ch = 0_{\mathbb{R}^1}$이고 $f(h) - f(0_{\mathbb{R}^2}) - T_ch = 0_{\mathbb{R}^1}$입니다. 그래서 모든 $c$에서 $T_c$가 그 조건을 만족하지만, $T_ce_2 = ce_1$이므로 $c$가 다르면 $T_c$도 다릅니다.

이 $A$는 $\mathbb{R}^2$의 열린집합이 아닙니다. $0_{\mathbb{R}^2} \in A$이고, 양수 $r$마다 $y = (0, r/2)$는 $\lVert y \rVert = r/2 < r$이지만 둘째 성분이 $0$이 아니어서 $A$에 들지 않으므로 [[open-set-in-metric-space|열린집합]]의 (2)가 적용됩니다. (1)의 증명은 단위벡터마다 그 방향으로 $h = (\delta/2)x_0$만큼 움직인 점이 정의역에 들어야 하고, 이 $A$에서는 $e_2$ 방향으로 움직일 수 없습니다.
:::

## 확인 질문

:::check[$f : \mathbb{R}^3 \to \mathbb{R}^3$가 $f(x) = 2x + e_3$이면 $Df(p)$와 그 연산자 노름은?]
$x$에서의 값이 $2x$인 사상은 [[linear-map-examples|선형사상의 예]]의 (3)에 의해 선형사상이므로, (3)에 의해 모든 $p$에서 $Df(p)$는 $x$를 $2x$로 보내는 사상입니다. [[operator-norm-examples|연산자 노름의 예]]의 (1)에 의해 그 연산자 노름은 $|2| = 2$입니다.
:::

:::check[$g : \mathbb{R}^2 \to \mathbb{R}$가 $\lVert x \rVert < 1$이면 $g(x) = 3x_2$이고 그 밖에서는 $g(x) = 0$일 때, $g$는 $(0, \tfrac{1}{2})$에서 미분가능한가?]
미분가능합니다. $V = B(0_{\mathbb{R}^2}, 1)$은 [[topology-examples|위상의 예]]의 (4)에 의해 열린집합이고 $p = (0, \tfrac{1}{2})$은 $\lVert p \rVert = \tfrac{1}{2} < 1$이므로 $V$의 점입니다. $k(x) = \langle 3e_2, x \rangle e_1$인 $k : \mathbb{R}^2 \to \mathbb{R}^1$은 (5)의 (i)에 의해 선형사상이고 (3)에 의해 $p$에서 미분가능하며 $Dk(p) = k$입니다. $ge_1$과 $k$는 $V$ 위에서 값이 같으므로 (4)의 (ii)에 의해 $ge_1$도 $p$에서 미분가능하고 $D(ge_1)(p)h = 3h_2e_1$입니다. 곧 (5)의 (ii)의 $a$는 $3e_2$입니다. $V$ 밖에서 $g$가 어떤 값을 갖는지는 이 판정에 쓰이지 않습니다.
:::
