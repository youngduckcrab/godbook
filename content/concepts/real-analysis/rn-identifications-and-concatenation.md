---
title: ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기
title_en: ℝ¹, ℝ² and Concatenation of Vectors
aliases: [거리를 보존하는 전단사, 이어 붙인 벡터, 벡터 이어 붙이기, ℝ 과 ℝ¹, ℝ × ℝ 과 ℝ², distance-preserving bijection, concatenation of vectors]
kind: theorem
field: real-analysis
msc: ["54E35", "26B99"]
level: undergrad
summary: 거리를 보존하는 전단사는 열린 공, 열린집합, 콤팩트성, 수렴과 코시 수열, 완비성, 연속성을 그대로 옮긴다. 실수 t 를 te₁ 로 보내는 ℝ → ℝ¹ 과 순서쌍을 함수로 보는 ℝ × ℝ → ℝ² 는 그런 전단사이다. ℝⁿ 의 벡터와 ℝᵐ 의 벡터를 차례로 늘어놓은 ℝⁿ⁺ᵐ 의 벡터 x ⌢ y 는 선형이고 내적을 더해 주며, 이어 붙이기는 곱위상을 준 ℝⁿ × ℝᵐ 에서 ℝⁿ⁺ᵐ 으로의 위상동형사상이다.
requires: [set, function, image-and-preimage, cartesian-product, inverse-function, bijective-iff-inverse-is-a-function, injective-surjective-bijective, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, power-of-a-real-number, prime-number, well-ordering-principle, real-function-space, vector-space, vector-space-basic-properties, finite-sum-of-vectors, standard-basis, linear-map, standard-inner-product, norm-in-inner-product-space, triangle-inequality-for-norm, metric-space, metric-space-examples, open-ball, open-set-in-metric-space, topology-examples, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, homeomorphism, compact-space, continuous-image-of-compact, product-topology, product-of-compact-spaces, max-metric-and-product-topology, sequence-in-a-space, convergence-in-metric-spaces, cauchy-sequence-in-metric-space, complete-metric-space, basic-limits, closed-interval-is-compact, euclidean-metric-on-rn]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.2절 8.2.1소절 Norms, Definition 8.2.3 뒤 문단 (p.21); 8.2.2소절 Matrices, Proposition 8.2.7 (p.26); 8.3절 8.3.3소절 Gradients, curves, and directional derivatives (p.41); 8.5절 8.5.1소절 Implicit function theorem (p.55); 10.2절 Iterated integrals and the Fubini theorem (p.104)"
    checked: original
    note: "출처는 서로 다른 집합을 같은 것으로 본다. p.21 은 ℝ¹ 위의 선형사상과 실수를 'we identify a ∈ ℝ with the corresponding element of L(X)' 라고 같은 것으로 보고, p.41 은 'we identify L(ℝ¹) and ℝ … We also identify L(ℝ¹, ℝⁿ) with ℝⁿ' 이라고 적는다. 8.5.1소절(p.55)은 'Let (x, y) ∈ ℝⁿ⁺ᵐ denote the coordinates (x₁, …, xₙ, y₁, …, yₘ)' 라고 ℝⁿ⁺ᵐ 의 점을 순서쌍 (x, y) 로 쓰고, 10.2절(p.104)은 'Write the coordinates on ℝⁿ⁺ᵐ = ℝⁿ × ℝᵐ as (x, y)' 라고 두 집합을 같은 것으로 쓴다. 이 사이트는 ℝⁿ 을 함수의 집합으로 두므로 어느 것도 같은 것으로 보지 않고, (2)(3)의 전단사와 (4)의 이어 붙인 벡터 x ⌢ y 로 진술한다. 기호 ⌢ 와 '이어 붙인 벡터', '거리를 보존하는 전단사'라는 이름은 이 사이트가 정했다(Lebl II 와 Lebl I 에서 'isometr', 'distance-preserving', 'concatenat' 를 찾으면 'concatenat' 1건(Lebl II p.75, 경로를 잇는 것)뿐이다). (1)의 (vi)은 출처 Proposition 8.2.7 의 둘째 문단(p.26: 선형사상을 행렬의 성분의 nm 개 순서쌍으로 옮기는 π 에 대하여 f 가 연속인 것은 정확히 π ∘ f 가 연속일 때이고, g 와 g ∘ π⁻¹ 도 같다)과 같은 꼴을 거리를 보존하는 전단사에 대해 진술한 것이다. (1)과 (4)의 증명은 이 사이트가 썼다."
  - ref: lebl-basic-analysis
    loc: "7.1절 Metric spaces, ℝⁿ 의 표기 문단 (p.257), Example 7.1.5 (p.258), Example 7.1.6 (p.259)"
    checked: original
    note: "출처는 ℝⁿ 을 ℝ × ℝ × ⋯ × ℝ 로 쓰고(p.257), Example 7.1.5(p.258)에서 n = 1 의 거리가 실수의 거리와 같다고 적으며, Example 7.1.6(p.259)에서 복소수 집합을 거리공간 ℝ² 로 본다. 이 사이트의 ℝ² 와 곱집합 ℝ × ℝ 는 다른 집합이므로 (3)이 둘 사이의 전단사 φ 가 유클리드 거리를 보존한다는 것을 진술한다."
  - ref: trench-real-analysis
    loc: "5.1 Structure of ℝⁿ, 연습문제 5.1.27, trench_real_analysis.tex:21451–21457"
    checked: original
    note: "(4)의 (vii)은 출처 연습문제 5.1.27(tex:21451: ℝⁿ 의 콤팩트 집합 D₁, D₂ 에 대하여 {(X, Y) : X ∈ D₁, Y ∈ D₂} 가 ℝ²ⁿ 의 콤팩트 집합임을 보여라)을 ℝⁿ 과 ℝᵐ 으로 넓힌 것이고, 출처는 그 집합의 원소를 (X, Y) 로 쓴다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(성분 비교 부등식의 경계, 동일시 대신 거리 보존 전단사). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]]의 것이고, $n$이 자연수이면 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 준다. $\mathbb{R}$의 보통 거리, 곱집합 $\mathbb{R} \times \mathbb{R}$ 위의 유클리드 거리 $d_E$, 곱집합 위의 최대 거리 $d_{\max}$와 합 거리 $d_{\mathrm{sum}}$은 [[metric-space-examples]]의 것이다. 열린 공 $B_X(x, r)$는 [[open-ball]]의 것이고, 위상동형사상은 [[homeomorphism]]의 것이며, 콤팩트 부분집합은 [[compact-space]]의 것이고, 곱위상은 [[product-topology|두 공간의 곱위상]]의 것이다. 수열의 수렴, 코시 수열, 완비는 [[sequence-in-a-space|위상공간의 수열과 수렴]], [[cauchy-sequence-in-metric-space]], [[complete-metric-space]]의 것이다.

**거리를 보존하는 전단사.** $(X, d_X)$, $(Y, d_Y)$가 거리공간이라 하자. [[injective-surjective-bijective|전단사]] $h : X \to Y$가 $X$의 모든 점 $x$, $x'$에서 $d_Y(h(x), h(x')) = d_X(x, x')$를 만족하면 $h$를 **거리를 보존하는 전단사**(distance-preserving bijection)라 한다.

1. (옮겨지는 것들) $h : X \to Y$가 거리를 보존하는 전단사라 하자.
   - (i) 역함수 $h^{-1} : Y \to X$도 거리를 보존하는 전단사이다.
   - (ii) $x \in X$이고 $r > 0$이면 $h(B_X(x, r)) = B_Y(h(x), r)$이다.
   - (iii) $h$는 위상동형사상이다. 따라서 $U \subseteq X$가 열린집합인 것은 정확히 $h(U)$가 $Y$에서 열린집합일 때이고, $F \subseteq X$가 닫힌집합인 것은 정확히 $h(F)$가 $Y$에서 닫힌집합일 때이다.
   - (iv) $K \subseteq X$가 $X$의 콤팩트 부분집합인 것은 정확히 $h(K)$가 $Y$의 콤팩트 부분집합일 때이다.
   - (v) $(x_j)$가 $X$의 수열이고 $p \in X$이면, $j$번째 항이 $h(x_j)$인 $Y$의 수열을 $(h(x_j))$라 할 때, $(x_j)$가 $p$로 수렴하는 것은 정확히 $(h(x_j))$가 $h(p)$로 수렴할 때이고, $(x_j)$가 코시 수열인 것은 정확히 $(h(x_j))$가 코시 수열일 때이다. $(X, d_X)$가 완비인 것은 정확히 $(Y, d_Y)$가 완비일 때이다.
   - (vi) $(Z, \mathcal{T}_Z)$가 위상공간이고 $g : Y \to Z$, $x \in X$라 하자. $g$가 $h(x)$에서 연속인 것은 정확히 $g \circ h$가 $x$에서 연속일 때이고, $g$가 연속인 것은 정확히 $g \circ h$가 연속일 때이다. 또 $k : Z \to X$와 $z \in Z$에 대하여, $k$가 $z$에서 연속인 것은 정확히 $h \circ k$가 $z$에서 연속일 때이다.
2. ($\mathbb{R}$과 $\mathbb{R}^1$) $\mathbb{R}^1$의 [[standard-basis|표준기저]]는 $e_1$ 하나이고, 실수 $t$에 대하여 $te_1$은 $1$에서의 값이 $t$인 $\mathbb{R}^1$의 원소이다. $t$에서의 값이 $te_1$인 함수 $\mathbb{R} \to \mathbb{R}^1$은 [[linear-map|선형사상]]이고, 보통 거리를 준 $\mathbb{R}$에서 $\mathbb{R}^1$로의 거리를 보존하는 전단사이다. 곧 모든 실수 $t$, $s$에서 $\lVert te_1 - se_1 \rVert = |t - s|$이다. 그 역함수는 $x$에서의 값이 $x_1$인 함수이다.
3. ($\mathbb{R} \times \mathbb{R}$와 $\mathbb{R}^2$) [[real-function-space|실숫값 함수의 공간]]의 전단사 $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$는 순서쌍 $(a, b)$를 $\mathbb{R}^2$의 원소 $(a, b) = ae_1 + be_2$로 보낸다. 모든 $p, q \in \mathbb{R} \times \mathbb{R}$에서 $\lVert \varphi(p) - \varphi(q) \rVert = d_E(p, q)$이다. 따라서 $\varphi$는 $(\mathbb{R} \times \mathbb{R}, d_E)$에서 $\mathbb{R}^2$로의 거리를 보존하는 전단사이고, $\mathbb{R} \times \mathbb{R}$의 보통 위상([[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2))에서 $\mathbb{R}^2$로의 위상동형사상이다.
4. (이어 붙인 벡터) $n$, $m$이 자연수라 하자. $x \in \mathbb{R}^n$과 $y \in \mathbb{R}^m$에 대하여, $i \in \{1, \dots, n\}$에서의 값이 $x_i$이고 $n < i \le n + m$인 정수 $i$에서의 값이 $y_{i - n}$인 $\mathbb{R}^{n+m}$의 원소를 $x \frown y$로 쓰고 $x$와 $y$를 **이어 붙인 벡터**(concatenation)라 한다. 아래에서 $x, x' \in \mathbb{R}^n$, $y, y' \in \mathbb{R}^m$이고 $\alpha$는 실수이다.
   - (i) (전단사) $\mathbb{R}^{n+m}$의 모든 원소 $z$에 대하여 $z = x \frown y$인 $(x, y) \in \mathbb{R}^n \times \mathbb{R}^m$이 정확히 하나 있고, 그것은 $i \in \{1, \dots, n\}$에서 $x_i = z_i$, $j \in \{1, \dots, m\}$에서 $y_j = z_{n+j}$인 것이다. 따라서 $(x, y)$에서의 값이 $x \frown y$인 함수 $\mathbb{R}^n \times \mathbb{R}^m \to \mathbb{R}^{n+m}$은 전단사이다. 이 함수를 **이어 붙이기 사상**이라 한다.
   - (ii) (선형) $(x \frown y) + (x' \frown y') = (x + x') \frown (y + y')$이고 $\alpha(x \frown y) = (\alpha x) \frown (\alpha y)$이며, $0_{\mathbb{R}^n} \frown 0_{\mathbb{R}^m} = 0_{\mathbb{R}^{n+m}}$이다.
   - (iii) (내적과 노름) $\langle x \frown y, x' \frown y' \rangle = \langle x, x' \rangle + \langle y, y' \rangle$이다. 특히 $\lVert x \frown y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$이고, $\lVert x \rVert \le \lVert x \frown y \rVert$, $\lVert y \rVert \le \lVert x \frown y \rVert$, $\lVert x \frown y \rVert \le \lVert x \rVert + \lVert y \rVert$이다.
   - (iv) (표준기저) $j \in \{1, \dots, n\}$이면 $\mathbb{R}^{n+m}$의 $e_j$는 $\mathbb{R}^n$의 $e_j$와 $0_{\mathbb{R}^m}$을 이어 붙인 벡터이고, $j \in \{1, \dots, m\}$이면 $\mathbb{R}^{n+m}$의 $e_{n+j}$는 $0_{\mathbb{R}^n}$과 $\mathbb{R}^m$의 $e_j$를 이어 붙인 벡터이다.
   - (v) (거리) 곱집합 $\mathbb{R}^n \times \mathbb{R}^m$에 두 유클리드 거리로 만든 $d_{\max}$와 $d_{\mathrm{sum}}$을 주면, 모든 $(x, y)$, $(x', y')$에서
     $$
     \begin{aligned}
     &d_{\max}((x, y), (x', y')) \\
     &\quad \le \lVert x \frown y - x' \frown y' \rVert \\
     &\quad \le d_{\mathrm{sum}}((x, y), (x', y'))
     \end{aligned}
     $$
     이다. 따라서 이어 붙이기 사상은 곱위상을 준 $\mathbb{R}^n \times \mathbb{R}^m$에서 $\mathbb{R}^{n+m}$으로의 위상동형사상이다.
   - (vi) (공) $p \in \mathbb{R}^n$, $q \in \mathbb{R}^m$, $r > 0$이라 하자. $\lVert x - p \rVert < r/2$이고 $\lVert y - q \rVert < r/2$이면 $\lVert x \frown y - p \frown q \rVert < r$이다. $\lVert x \frown y - p \frown q \rVert < r$이면 $\lVert x - p \rVert < r$이고 $\lVert y - q \rVert < r$이다.
   - (vii) (콤팩트) $K$가 $\mathbb{R}^n$의 콤팩트 부분집합이고 $L$이 $\mathbb{R}^m$의 콤팩트 부분집합이면, $\{x \frown y : x \in K, y \in L\}$은 $\mathbb{R}^{n+m}$의 콤팩트 부분집합이다.
   - (viii) (한쪽을 고정하기) $x_0 \in \mathbb{R}^n$, $y_0 \in \mathbb{R}^m$이면 $\lVert x \frown y_0 - x' \frown y_0 \rVert = \lVert x - x' \rVert$이고 $\lVert x_0 \frown y - x_0 \frown y' \rVert = \lVert y - y' \rVert$이다. 따라서 $x$에서의 값이 $x \frown y_0$인 함수 $\mathbb{R}^n \to \mathbb{R}^{n+m}$과 $y$에서의 값이 $x_0 \frown y$인 함수 $\mathbb{R}^m \to \mathbb{R}^{n+m}$은 연속이다.
:::

:::english
$\mathbb{R}^n$ is as in the entry on spaces of real-valued functions, and for a natural number $n$, $\mathbb{R}^n$ carries the euclidean metric and its metric topology. The standard metric on $\mathbb{R}$, the euclidean metric $d_E$ on the product set $\mathbb{R} \times \mathbb{R}$, and the max metric $d_{\max}$ and sum metric $d_{\mathrm{sum}}$ on a product set are as in the entry on examples of metric spaces. Open balls $B_X(x, r)$ are as in the entry on open balls, homeomorphisms as in the entry on homeomorphisms, compact subsets as in the entry on compact spaces, and the product topology as in the entry on the product topology of two spaces. Convergence of sequences, Cauchy sequences and completeness are as in the entries on sequences in a topological space, Cauchy sequences in a metric space and complete metric spaces.

**Distance-preserving bijections.** Let $(X, d_X)$, $(Y, d_Y)$ be metric spaces. A bijection $h : X \to Y$ with $d_Y(h(x), h(x')) = d_X(x, x')$ for all points $x$, $x'$ of $X$ is called a **distance-preserving bijection**.

1. (What is carried over) Let $h : X \to Y$ be a distance-preserving bijection.
   - (i) The inverse $h^{-1} : Y \to X$ is also a distance-preserving bijection.
   - (ii) If $x \in X$ and $r > 0$, then $h(B_X(x, r)) = B_Y(h(x), r)$.
   - (iii) $h$ is a homeomorphism. Hence $U \subseteq X$ is open exactly when $h(U)$ is open in $Y$, and $F \subseteq X$ is closed exactly when $h(F)$ is closed in $Y$.
   - (iv) $K \subseteq X$ is a compact subset of $X$ exactly when $h(K)$ is a compact subset of $Y$.
   - (v) If $(x_j)$ is a sequence in $X$ and $p \in X$, and $(h(x_j))$ denotes the sequence in $Y$ whose $j$th term is $h(x_j)$, then $(x_j)$ converges to $p$ exactly when $(h(x_j))$ converges to $h(p)$, and $(x_j)$ is a Cauchy sequence exactly when $(h(x_j))$ is a Cauchy sequence. $(X, d_X)$ is complete exactly when $(Y, d_Y)$ is complete.
   - (vi) Let $(Z, \mathcal{T}_Z)$ be a topological space, $g : Y \to Z$ and $x \in X$. $g$ is continuous at $h(x)$ exactly when $g \circ h$ is continuous at $x$, and $g$ is continuous exactly when $g \circ h$ is continuous. Also, for $k : Z \to X$ and $z \in Z$, $k$ is continuous at $z$ exactly when $h \circ k$ is continuous at $z$.
2. ($\mathbb{R}$ and $\mathbb{R}^1$) The standard basis of $\mathbb{R}^1$ consists of $e_1$ alone, and for a real number $t$, $te_1$ is the element of $\mathbb{R}^1$ whose value at $1$ is $t$. The function $\mathbb{R} \to \mathbb{R}^1$ whose value at $t$ is $te_1$ is a linear map and a distance-preserving bijection from $\mathbb{R}$ with the standard metric to $\mathbb{R}^1$. That is, $\lVert te_1 - se_1 \rVert = |t - s|$ for all real $t$, $s$. Its inverse is the function whose value at $x$ is $x_1$.
3. ($\mathbb{R} \times \mathbb{R}$ and $\mathbb{R}^2$) The bijection $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$ of the entry on spaces of real-valued functions sends the ordered pair $(a, b)$ to the element $(a, b) = ae_1 + be_2$ of $\mathbb{R}^2$. For all $p, q \in \mathbb{R} \times \mathbb{R}$, $\lVert \varphi(p) - \varphi(q) \rVert = d_E(p, q)$. Hence $\varphi$ is a distance-preserving bijection from $(\mathbb{R} \times \mathbb{R}, d_E)$ to $\mathbb{R}^2$, and a homeomorphism from $\mathbb{R} \times \mathbb{R}$ with its standard topology ((2) of the entry on the max metric and the product topology) to $\mathbb{R}^2$.
4. (Concatenated vectors) Let $n$, $m$ be natural numbers. For $x \in \mathbb{R}^n$ and $y \in \mathbb{R}^m$, the element of $\mathbb{R}^{n+m}$ whose value at $i \in \{1, \dots, n\}$ is $x_i$ and whose value at an integer $i$ with $n < i \le n + m$ is $y_{i-n}$ is written $x \frown y$ and called the **concatenation** of $x$ and $y$. Below, $x, x' \in \mathbb{R}^n$, $y, y' \in \mathbb{R}^m$, and $\alpha$ is a real number.
   - (i) (Bijection) For every element $z$ of $\mathbb{R}^{n+m}$ there is exactly one $(x, y) \in \mathbb{R}^n \times \mathbb{R}^m$ with $z = x \frown y$, namely the one with $x_i = z_i$ for $i \in \{1, \dots, n\}$ and $y_j = z_{n+j}$ for $j \in \{1, \dots, m\}$. Hence the function $\mathbb{R}^n \times \mathbb{R}^m \to \mathbb{R}^{n+m}$ whose value at $(x, y)$ is $x \frown y$ is a bijection. This function is called the **concatenation map**.
   - (ii) (Linearity) $(x \frown y) + (x' \frown y') = (x + x') \frown (y + y')$, $\alpha(x \frown y) = (\alpha x) \frown (\alpha y)$, and $0_{\mathbb{R}^n} \frown 0_{\mathbb{R}^m} = 0_{\mathbb{R}^{n+m}}$.
   - (iii) (Inner product and norm) $\langle x \frown y, x' \frown y' \rangle = \langle x, x' \rangle + \langle y, y' \rangle$. In particular $\lVert x \frown y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$, and $\lVert x \rVert \le \lVert x \frown y \rVert$, $\lVert y \rVert \le \lVert x \frown y \rVert$, $\lVert x \frown y \rVert \le \lVert x \rVert + \lVert y \rVert$.
   - (iv) (Standard basis) If $j \in \{1, \dots, n\}$, then $e_j$ of $\mathbb{R}^{n+m}$ is the concatenation of $e_j$ of $\mathbb{R}^n$ and $0_{\mathbb{R}^m}$; if $j \in \{1, \dots, m\}$, then $e_{n+j}$ of $\mathbb{R}^{n+m}$ is the concatenation of $0_{\mathbb{R}^n}$ and $e_j$ of $\mathbb{R}^m$.
   - (v) (Distances) If the product set $\mathbb{R}^n \times \mathbb{R}^m$ carries the $d_{\max}$ and $d_{\mathrm{sum}}$ built from the two euclidean metrics, then for all $(x, y)$, $(x', y')$
     $$
     \begin{aligned}
     &d_{\max}((x, y), (x', y')) \\
     &\quad \le \lVert x \frown y - x' \frown y' \rVert \\
     &\quad \le d_{\mathrm{sum}}((x, y), (x', y')).
     \end{aligned}
     $$
     Hence the concatenation map is a homeomorphism from $\mathbb{R}^n \times \mathbb{R}^m$ with the product topology to $\mathbb{R}^{n+m}$.
   - (vi) (Balls) Let $p \in \mathbb{R}^n$, $q \in \mathbb{R}^m$, $r > 0$. If $\lVert x - p \rVert < r/2$ and $\lVert y - q \rVert < r/2$, then $\lVert x \frown y - p \frown q \rVert < r$. If $\lVert x \frown y - p \frown q \rVert < r$, then $\lVert x - p \rVert < r$ and $\lVert y - q \rVert < r$.
   - (vii) (Compactness) If $K$ is a compact subset of $\mathbb{R}^n$ and $L$ is a compact subset of $\mathbb{R}^m$, then $\{x \frown y : x \in K, y \in L\}$ is a compact subset of $\mathbb{R}^{n+m}$.
   - (viii) (Fixing one side) If $x_0 \in \mathbb{R}^n$ and $y_0 \in \mathbb{R}^m$, then $\lVert x \frown y_0 - x' \frown y_0 \rVert = \lVert x - x' \rVert$ and $\lVert x_0 \frown y - x_0 \frown y' \rVert = \lVert y - y' \rVert$. Hence the function $\mathbb{R}^n \to \mathbb{R}^{n+m}$ whose value at $x$ is $x \frown y_0$ and the function $\mathbb{R}^m \to \mathbb{R}^{n+m}$ whose value at $y$ is $x_0 \frown y$ are continuous.
:::

## 직관

같은 지도를 두 가지 종이에 그렸다고 해 봅시다. 한 장의 두 점 사이의 거리와 다른 장의 대응하는 두 점 사이의 거리가 늘 같으면, 한 장에서 "가깝다", "모여 간다", "구멍이 없다"고 말할 수 있는 것은 다른 장에서도 그대로 말할 수 있습니다. (1)이 이것을 진술합니다. 지도의 "점의 대응"이 전단사 $h$이고, "거리가 늘 같다"가 $d_Y(h(x), h(x')) = d_X(x, x')$입니다.

이 사이트에서 $\mathbb{R}^1$은 $\{1\}$에서 $\mathbb{R}$로의 함수의 집합이라 $\mathbb{R}$ 자체가 아니고, $\mathbb{R}^2$는 함수의 집합이라 순서쌍의 집합 $\mathbb{R} \times \mathbb{R}$이 아닙니다. 그래도 (2)와 (3)의 전단사가 거리를 보존하므로, 해석학 입문의 실수와 위상수학 입문의 평면 $\mathbb{R} \times \mathbb{R}$에서 증명한 것을 (1)로 $\mathbb{R}^1$과 $\mathbb{R}^2$로 옮길 수 있습니다. 두 집합을 같은 것이라고 말하지 않고, 옮기는 함수를 늘 밝혀 씁니다.

이어 붙인 벡터 $x \frown y$는 $x$의 성분 $n$개 뒤에 $y$의 성분 $m$개를 늘어놓은 것입니다. [[finite-sum-of-vectors|벡터의 유한 합]]의 (H2)가 두 열을 차례로 늘어놓은 것과 같은 일입니다. 성분을 늘어놓기만 했으므로 합과 스칼라배는 두 부분에서 따로 하고, 내적은 두 부분의 내적의 합이 됩니다((iii)). 그래서 이어 붙인 벡터의 노름은 두 부분의 노름보다 작지 않고 둘의 합보다 크지 않으며, 이 부등식 덕분에 이어 붙이기 사상이 곱위상을 준 $\mathbb{R}^n \times \mathbb{R}^m$과 $\mathbb{R}^{n+m}$ 사이의 위상동형사상이 됩니다((v)).

## 증명

:::idea
거리를 보존하는 전단사는 $\delta = \varepsilon$으로 연속이고 역함수도 그렇다. 이어 붙인 벡터의 성질은 성분마다의 계산과 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H2)이고, 노름의 부등식은 $x \frown y = (x \frown 0) + (0 \frown y)$와 삼각부등식이다.
:::

:::hint
(1)의 (ii)에서 $B_Y(h(x), r)$의 점 $w$는 $h(h^{-1}(w))$입니다.
:::

:::hint
(4)의 (iii)에서 $\langle x \frown y, x' \frown y' \rangle$는 길이 $n + m$인 열의 합이고, 그 열은 $k$번째 항이 $x_k x'_k$인 길이 $n$인 열과 $j$번째 항이 $y_j y'_j$인 길이 $m$인 열을 차례로 늘어놓은 것입니다.
:::

:::proof
"연속 (n)"은 [[continuity-in-metric-spaces|거리공간의 연속]]의 번호, "위상동형 (n)"은 [[homeomorphism|위상동형사상]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다.

**(1)의 (i).** [[bijective-iff-inverse-is-a-function|전단사일 조건]]에 의해 역관계 $h^{-1}$은 $Y$에서 $X$로의 함수이고, [[inverse-function|역관계와 역함수]]에 의해 $h(h^{-1}(w)) = w$이고 $h^{-1}(h(x)) = x$이므로 $h^{-1}$은 전단사이다. $w, w' \in Y$이면 $d_X(h^{-1}(w), h^{-1}(w')) = d_Y(h(h^{-1}(w)), h(h^{-1}(w'))) = d_Y(w, w')$이다.

**(1)의 (ii).** $z \in B_X(x, r)$이면 $d_Y(h(x), h(z)) = d_X(x, z) < r$이므로 $h(z) \in B_Y(h(x), r)$이다. 거꾸로 $w \in B_Y(h(x), r)$이면 $z = h^{-1}(w)$에 대하여 $h(z) = w$이고 $d_X(x, z) = d_Y(h(x), w) < r$이므로 $w \in h(B_X(x, r))$이다.

**(1)의 (iii).** $x \in X$와 $\varepsilon > 0$에 대하여 $\delta = \varepsilon$으로 두면, $d_X(x, z) < \delta$인 모든 $z$에서 $d_Y(h(x), h(z)) = d_X(x, z) < \varepsilon$이다. 연속 (1)과 (2)에 의해 $h$는 모든 점에서 연속이고 연속이다. (i)에 의해 $h^{-1}$에도 같은 논증이 되므로 $h^{-1}$도 모든 점에서 연속이고 연속이다. $h$는 전단사이므로 위상동형사상이다. 뒤의 두 문장은 위상동형 (2)의 (i)이다.

**(1)의 (iv).** $K$가 $X$의 콤팩트 부분집합이면 (iii)에서 $h$가 연속이므로 [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)에 의해 $h(K)$는 $Y$의 콤팩트 부분집합이다. 거꾸로 $h(K)$가 콤팩트 부분집합이면 같은 항목을 연속인 $h^{-1}$에 쓴다. $h$가 전단사이므로 $h^{-1}(h(K)) = K$이다(위상동형 (2)의 (ii)). 여기서 왼쪽은 역함수 $h^{-1}$에 의한 $h(K)$의 상이고, 역함수에 의한 상과 $h$에 의한 역상은 같은 집합이다.

**(1)의 (v).** 모든 $j$에서 $d_Y(h(x_j), h(p)) = d_X(x_j, p)$이므로 두 수열의 $\varepsilon$–$M$ 조건([[convergence-in-metric-spaces|거리공간의 수렴]]의 (1))은 같은 조건이다. 코시 조건도 $d_Y(h(x_j), h(x_i)) = d_X(x_j, x_i)$이므로 같은 조건이다([[cauchy-sequence-in-metric-space|거리공간의 코시 수열]]의 정의). $(X, d_X)$가 완비이고 $(w_j)$가 $Y$의 코시 수열이라 하자. $j$번째 항이 $h^{-1}(w_j)$인 $X$의 수열은 (i)과 지금 보인 것을 $h^{-1}$에 써서 코시 수열이므로 어떤 $p \in X$로 수렴하고, 다시 지금 보인 것에 의해 $h(h^{-1}(w_j)) = w_j$의 수열은 $h(p)$로 수렴한다. 따라서 $(Y, d_Y)$는 완비이다. (i)에 의해 $h^{-1}$에 같은 논증을 쓰면 거꾸로도 성립한다.

**(1)의 (vi).** (iii)의 증명에서 $h$와 $h^{-1}$은 모든 점에서 연속이다. $g$가 $h(x)$에서 연속이면 [[composition-of-continuous-maps|연속함수의 합성]]의 (2)에 의해 $g \circ h$는 $x$에서 연속이다. 거꾸로 $g \circ h$가 $x$에서 연속이면, $h^{-1}$이 $h(x)$에서 연속이고 $h^{-1}(h(x)) = x$이므로 같은 (2)에 의해 $(g \circ h) \circ h^{-1}$은 $h(x)$에서 연속이고, 이 함수는 모든 $w \in Y$에서 값이 $g(h(h^{-1}(w))) = g(w)$이므로 $g$이다. 둘째 문장은 같은 항목의 (1)로 같은 논증을 한 것이다. 셋째 문장은 $k$가 $z$에서 연속이면 $h$가 $k(z)$에서 연속이므로 $h \circ k$가 $z$에서 연속이고, 거꾸로 $h \circ k$가 $z$에서 연속이면 $h^{-1}$이 $h(k(z))$에서 연속이므로 $h^{-1} \circ (h \circ k) = k$가 $z$에서 연속이라는 것이다.

**(2).** $\mathbb{R}^1$의 표준기저는 $e_1$ 하나이고($\{1, \dots, 1\} = \{1\}$), $te_1$의 $1$에서의 값은 [[real-function-space|실숫값 함수의 공간]]의 스칼라배의 정의에 의해 $t \cdot 1 = t$이다((K4)). $t$에서의 값이 $te_1$인 함수를 $\theta$, $x$에서의 값이 $x_1$인 함수를 $\eta$라 하자(이 증명 안의 이름). 모든 $t$에서 $\eta(\theta(t)) = t$이고, [[standard-basis|표준기저]]의 (3)에 의해 모든 $x \in \mathbb{R}^1$에서 $x = x_1 e_1$, 곧 $\theta(\eta(x)) = x$이다. 위상동형 (5)의 첫 문장에 의해 $\theta$는 전단사이고 역함수는 $\eta$이다. [[vector-space|벡터공간]]의 공리에 의해 $(t + s)e_1 = te_1 + se_1$이고 $(\alpha t)e_1 = \alpha(te_1)$이므로 $\theta$는 선형사상이다. 끝으로 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B11)에 의해 $te_1 - se_1 = (t - s)e_1$이고, 노름 (3)과 (8)에 의해 $\lVert (t - s)e_1 \rVert = |t - s| \lVert e_1 \rVert = |t - s|$이다. 이것은 보통 거리 $|t - s|$와 같다.

**(3).** [[real-function-space|실숫값 함수의 공간]]의 진술에 의해 $\varphi(a, b)$는 $1$에서의 값이 $a$, $2$에서의 값이 $b$인 함수, 곧 $\mathbb{R}^2$의 원소 $(a, b)$이고, [[standard-basis|표준기저]]의 (3)에 의해 $(a, b) = ae_1 + be_2$이다. $p = (p_1, p_2)$, $q = (q_1, q_2)$이면 $\varphi(p) - \varphi(q) = (p_1 - q_1, p_2 - q_2)$이고(성분마다의 뺄셈), 노름 (8)과 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H0)에 의해
$$
\begin{aligned}
&\lVert \varphi(p) - \varphi(q) \rVert \\
&\quad = \sqrt{(p_1 - q_1)^2 + (p_2 - q_2)^2} \\
&\quad = d_E(p, q)
\end{aligned}
$$
이다([[metric-space-examples]]의 (5)). $\varphi$는 전단사이므로 거리를 보존하는 전단사이고, (1)의 (iii)에 의해 $(\mathbb{R} \times \mathbb{R}, \mathcal{T}_{d_E})$에서 $\mathbb{R}^2$로의 위상동형사상이다. [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2)에 의해 $\mathcal{T}_{d_E}$는 $\mathbb{R} \times \mathbb{R}$의 보통 위상이다.

**(4)의 준비.** $\{1, \dots, n + m\}$의 정수 $i$는 $i \le n$이거나 $n < i$이고([[well-ordering-principle|정렬 원리]]의 삼분법 (Z5)), 뒤의 경우 $0 < i - n$이므로 [[prime-number|소수]]의 (Z1)에 의해 $1 \le i - n$이고 $i \le n + m$에서 $i - n \le m$이다. 따라서 각 $i$에 실수 하나가 정해지고, [[real-function-space|실숫값 함수의 공간]]의 (G)에 의해 $x \frown y$가 있다. $j \in \{1, \dots, m\}$이면 $n < n + j \le n + m$이고 $(x \frown y)_{n+j} = y_j$이다.

**(4)의 (i).** $z \in \mathbb{R}^{n+m}$이면 (G)에 의해 $x_i = z_i$인 $x \in \mathbb{R}^n$과 $y_j = z_{n+j}$인 $y \in \mathbb{R}^m$이 있다. $i \le n$이면 $(x \frown y)_i = x_i = z_i$이고, $n < i$이면 $(x \frown y)_i = y_{i-n} = z_{n + (i - n)} = z_i$이므로 $x \frown y = z$이다. $x \frown y = x' \frown y'$이면 $i \le n$에서 $x_i = (x \frown y)_i = (x' \frown y')_i = x'_i$이고 $j \le m$에서 $y_j = (x \frown y)_{n+j} = y'_j$이므로 $x = x'$, $y = y'$이다. 따라서 이어 붙이기 사상은 전사이고 단사이다.

**(4)의 (ii).** 두 쪽의 $i$에서의 값을 견준다. $i \le n$이면 왼쪽은 $x_i + x'_i$, 오른쪽은 $(x + x')_i = x_i + x'_i$이고, $n < i$이면 둘 다 $y_{i-n} + y'_{i-n}$이다. 스칼라배도 같다. 영벡터는 모든 성분이 $0$이므로 $0 \frown 0$의 모든 성분도 $0$이다.

**(4)의 (iii).** [[standard-inner-product|표준내적]]의 정의에 의해 $\langle x \frown y, x' \frown y' \rangle$는 $i$번째 항이 $(x \frown y)_i (x' \frown y')_i$인 길이 $n + m$인 열의 합이다. 이 열의 $i \le n$인 항은 $x_i x'_i$이고 $(n + j)$번째 항은 $y_j y'_j$이므로, 이 열은 $k$번째 항이 $x_k x'_k$인 길이 $n$인 열과 $j$번째 항이 $y_j y'_j$인 길이 $m$인 열을 차례로 늘어놓은 열이다. [[finite-sum-of-vectors|벡터의 유한 합]]의 (H2)에 의해 그 합은 $\langle x, x' \rangle + \langle y, y' \rangle$이다. $x' = x$, $y' = y$로 두면 노름 (2)에 의해 $\lVert x \frown y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$이다.

$\lVert y \rVert^2 \ge 0$이므로 $\lVert x \rVert \lVert x \rVert = \lVert x \rVert^2 \le \lVert x \frown y \rVert^2 = \lVert x \frown y \rVert \lVert x \frown y \rVert$이고([[power-of-a-real-number|거듭제곱]]의 (1), 순서 (2)의 (i)), 두 노름이 $0$ 이상이므로 순서 (7)의 (iii)에 의해 $\lVert x \rVert \le \lVert x \frown y \rVert$이다. $y$도 같다. 끝으로 (ii)에 의해 $x \frown y = (x \frown 0_{\mathbb{R}^m}) + (0_{\mathbb{R}^n} \frown y)$이고((K4)와 성분마다의 계산), 방금 보인 등식에 의해 $\lVert x \frown 0_{\mathbb{R}^m} \rVert^2 = \lVert x \rVert^2 + 0$, $\lVert 0_{\mathbb{R}^n} \frown y \rVert^2 = 0 + \lVert y \rVert^2$이므로 노름 (2)의 둘째 문장에 의해 $\lVert x \frown 0_{\mathbb{R}^m} \rVert = \lVert x \rVert$, $\lVert 0_{\mathbb{R}^n} \frown y \rVert = \lVert y \rVert$이다. [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)에 의해 $\lVert x \frown y \rVert \le \lVert x \rVert + \lVert y \rVert$이다.

**(4)의 (iv).** $j \le n$이면 $e_j \frown 0_{\mathbb{R}^m}$의 $i \le n$에서의 값은 $\mathbb{R}^n$의 $e_j$의 $i$에서의 값($i = j$이면 $1$, 아니면 $0$)이고 $n < i$에서의 값은 $0$이다. 이것은 $\mathbb{R}^{n+m}$의 $e_j$의 값과 모든 $i$에서 같다. $0_{\mathbb{R}^n} \frown e_j$($j \le m$)의 $i \le n$에서의 값은 $0$이고, $i = n + j'$($1 \le j' \le m$)에서의 값은 $j' = j$이면 $1$, 아니면 $0$이며, $n + j' = n + j$인 것은 정확히 $j' = j$일 때이므로 이것은 $\mathbb{R}^{n+m}$의 $e_{n+j}$이다.

**(4)의 (v).** (ii)와 (B5)에 의해 $-(x' \frown y') = (-1)(x' \frown y') = (-x') \frown (-y')$이므로 $x \frown y - x' \frown y' = (x - x') \frown (y - y')$이다. (iii)을 $x - x'$, $y - y'$에 쓰면 $\lVert x - x' \rVert$와 $\lVert y - y' \rVert$는 둘 다 $\lVert x \frown y - x' \frown y' \rVert$ 이하이고, [[absolute-value|절댓값]]의 (10)에 의해 그 최대인 $d_{\max}$도 그 이하이다. 또 $\lVert x \frown y - x' \frown y' \rVert \le \lVert x - x' \rVert + \lVert y - y' \rVert = d_{\mathrm{sum}}$이다([[metric-space-examples]]의 (4)).

이어 붙이기 사상을 $c$라 하자(이 증명 안의 이름). [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (1)에 의해 $d_{\mathrm{sum}} \le 2\, d_{\max}$이다. 점 $(x', y')$와 $\varepsilon > 0$에 대하여 $d_{\max}((x, y), (x', y')) < \varepsilon/2$이면 $\lVert c(x, y) - c(x', y') \rVert \le 2\, d_{\max} < \varepsilon$이므로, 연속 (1), (2)에 의해 $c : (\mathbb{R}^n \times \mathbb{R}^m, d_{\max}) \to \mathbb{R}^{n+m}$은 연속이다. 역함수 $c^{-1}$은 (i)에 의해 함수이고, $\lVert z - z' \rVert < \varepsilon$이면 위의 왼쪽 부등식에 의해 $d_{\max}(c^{-1}(z), c^{-1}(z')) < \varepsilon$이므로 연속이다. 따라서 $c$는 $(\mathbb{R}^n \times \mathbb{R}^m, \mathcal{T}_{d_{\max}})$에서 $\mathbb{R}^{n+m}$으로의 위상동형사상이고, 같은 항목의 (1)에 의해 $\mathcal{T}_{d_{\max}}$는 두 거리위상의 곱위상이다.

**(4)의 (vi).** 첫 문장은 (v)의 오른쪽 부등식과 $r/2 + r/2 = r$, 순서 (2)의 (iv)이다. 둘째 문장은 (v)의 왼쪽 부등식과 [[absolute-value|절댓값]]의 (10)(두 수는 그 최대 이하)이다.

**(4)의 (vii).** [[product-of-compact-spaces|콤팩트 공간의 곱]]의 (4)에 의해 $K \times L$은 곱위상을 준 $\mathbb{R}^n \times \mathbb{R}^m$의 콤팩트 부분집합이다. (v)에 의해 $c$는 연속이므로 [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)에 의해 $c(K \times L) = \{x \frown y : x \in K, y \in L\}$은 $\mathbb{R}^{n+m}$의 콤팩트 부분집합이다.

**(4)의 (viii).** (v)의 증명 첫 문장에 의해 $x \frown y_0 - x' \frown y_0 = (x - x') \frown (y_0 - y_0) = (x - x') \frown 0_{\mathbb{R}^m}$이고, (iii)의 증명에서 보인 것처럼 그 노름은 $\lVert x - x' \rVert$이다. 둘째 등식도 같다. 따라서 두 함수에서 $\delta = \varepsilon$으로 연속 (1)의 (c)가 성립하고, 연속 (2)에 의해 두 함수는 연속이다.
:::

## 예시와 반례

:::example[ℝ² 의 두 벡터를 이어 붙인 ℝ⁴ 의 벡터]
$x = (3, -1) \in \mathbb{R}^2$와 $y = (0, 4) \in \mathbb{R}^2$를 이어 붙이면 $x \frown y = (3, -1, 0, 4) \in \mathbb{R}^4$이고, $y \frown x = (0, 4, 3, -1)$입니다. 두 벡터는 첫째 성분이 달라 서로 다른 벡터입니다. 노름은 $\lVert x \rVert^2 = 10$, $\lVert y \rVert^2 = 16$이고 $\lVert x \frown y \rVert^2 = 9 + 1 + 0 + 16 = 26 = 10 + 16$이어서 (4)의 (iii)과 맞습니다. $\sqrt{10} \le \sqrt{26} \le \sqrt{10} + 4$도 확인할 수 있습니다($10 < 26$이고 $26 < 10 + 8\sqrt{10} + 16$).
:::

:::example[ℝ × ℝ 의 수렴을 ℝ² 로 옮기기]
곱집합 $\mathbb{R} \times \mathbb{R}$에서 $j$번째 항이 $(j^{-1}, 2)$인 수열은 두 성분의 수열이 [[basic-limits|기본 극한]]의 (2)와 (1)에 의해 $0$과 $2$로 수렴하므로 [[convergence-in-metric-spaces|거리공간의 수렴]]의 (4)에 의해 $d_E$로 $(0, 2)$에 수렴합니다. (3)과 (1)의 (v)에 의해 $j$번째 항이 $\varphi(j^{-1}, 2) = (j^{-1}, 2)$인 $\mathbb{R}^2$의 수열은 $\varphi(0, 2) = 2e_2$로 수렴합니다.
:::

:::counterexample[거리를 보존하지만 전사가 아닌 함수]
$t$에서의 값이 $(t, 0) = te_1$인 함수 $\mathbb{R} \to \mathbb{R}^2$는 [[norm-in-inner-product-space|노름]]의 (3)과 (8)에 의해 $\lVert te_1 - se_1 \rVert = |t - s|$를 만족하지만 $e_2$는 그 상에 없습니다(상의 원소는 둘째 성분이 $0$입니다). 그래서 이 함수는 거리를 보존하는 전단사가 아니고, (1)의 (iii)처럼 열린집합을 열린집합으로 보내지도 않습니다. 상 $\{te_1 : t \in \mathbb{R}\}$은 이 함수에 의한 열린집합 $\mathbb{R}$의 상이지만, 그 원소 $0_{\mathbb{R}^2}$을 중심으로 하는 어떤 열린 공 $B(0_{\mathbb{R}^2}, r)$도 $\lVert (r/2)e_2 \rVert = r/2 < r$이어서 상에 없는 점 $(r/2)e_2$를 포함하므로, 이 상은 $\mathbb{R}^2$에서 열린집합이 아닙니다.
:::

## 확인 질문

:::check[$\mathbb{R}^2$의 $e_2$와 $\mathbb{R}^1$의 $e_1$을 이어 붙인 $\mathbb{R}^3$의 벡터는 무엇인가?]
$e_2 \frown e_1 = (0, 1, 1)$입니다. 앞의 두 성분은 $\mathbb{R}^2$의 $e_2 = (0, 1)$이고 셋째 성분은 $\mathbb{R}^1$의 $e_1$의 $1$에서의 값 $1$입니다. (4)의 (iv)에 의해 $\mathbb{R}^3$의 $e_2$는 $e_2 \frown 0_{\mathbb{R}^1}$, $e_3$은 $0_{\mathbb{R}^2} \frown e_1$이므로, (4)의 (ii)에 의해 이것은 $\mathbb{R}^3$의 $e_2$와 $e_3$의 합이기도 합니다.
:::

:::check[$K = \{x \in \mathbb{R}^1 : \lVert x \rVert \le 1\}$이 $\mathbb{R}^1$의 콤팩트 부분집합임을 앞 강의의 정리로 보일 수 있는가?]
있습니다. $K$는 (2)의 함수($t$에서의 값이 $te_1$인 함수)에 의한 닫힌구간 $[-1, 1]$의 상입니다($\lVert te_1 \rVert = |t|$이고 [[absolute-value|절댓값]]의 (7)에 의해 $|t| \le 1$은 $-1 \le t \le 1$과 같습니다). [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]에 의해 $[-1, 1]$은 $\mathbb{R}$의 콤팩트 부분집합이므로 (1)의 (iv)에 의해 $K$는 $\mathbb{R}^1$의 콤팩트 부분집합입니다.
:::
