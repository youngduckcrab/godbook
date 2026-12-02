---
title: ℝᵐ 값 함수의 연속
title_en: Continuity of Maps into ℝᵐ
aliases: [성분 함수, 벡터값 함수의 연속, 성분별 연속, component functions, continuity of vector-valued functions]
kind: theorem
field: real-analysis
msc: ["26B05", "54C05"]
level: undergrad
summary: 거리공간에서 ℝᵐ 으로 가는 함수가 한 점에서 연속인 것은 정확히 모든 성분 함수가 그 점에서 연속일 때이다. 실숫값 함수의 합과 곱, ℝᵐ 값 함수의 합과 실숫값 함수배, 내적과 노름은 연속성을 지키고, 좌표 함수, 노름, 평행이동, 직선, ℝⁿ 에서 ℝᵐ 으로의 선형사상은 연속이다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, function, image-and-preimage, finite-set, image-of-finite-set, upper-bound-and-supremum, maximum-of-finite-set, finite-preimages-lemma, mathematical-induction, real-function-space, finite-sum-of-vectors, linear-map, vector-space-basic-properties, standard-basis, matrix-of-a-linear-map, bound-for-matrix-times-vector, standard-inner-product, norm-in-inner-product-space, triangle-inequality-for-norm, metric-space, metric-space-examples, topology-examples, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, max-metric-and-product-topology, lipschitz-map, euclidean-metric-on-rn]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "5.2 Continuous Real-Valued Functions of n Variables, 소절 Continuity, Definition 5.2.6, Theorem 5.2.7, Example 5.2.9, Theorem 5.2.8, trench_real_analysis.tex:21962–22050; 소절 Vector-Valued Functions and Composite Functions, Theorem 5.2.9, tex:22052–22105"
    checked: original
    note: "출처는 벡터값 함수 G = (g₁, …, gₙ) 이 한 점에서 연속이라는 것을 성분 함수가 모두 그 점에서 연속인 것으로 정의하고(tex:22053–22072), Theorem 5.2.9(tex:22080)에서 그것이 |G(U) − G(U₀)| < ε 꼴의 ε–δ 조건과 같다고 진술하며 증명은 생략한다(tex:22074–22076, 'We omit the proof'). 이 사이트는 연속을 거리공간의 ε–δ(위상수학 입문)로 정의해 두었으므로 (1)이 그 동치를 증명하는 정리가 된다. 출처의 정의역은 ℝⁿ 의 부분집합이고 한 점이 정의역의 극한점일 때만 연속을 정의하지만(Definition 5.2.6, tex:21967), 이 항목은 정의역을 일반 거리공간으로 두고 고립된 점에서도 연속을 정의한다. (2)의 합과 곱은 출처 Theorem 5.2.8(tex:22046: 집합 S 위에서 연속인 f, g 의 합, 차, 곱이 연속)의 한 점 꼴이다. 출처의 (1) ⇐ 에 해당하는 생략된 증명은 성분마다의 δ 를 모아야 하는데, 이 항목은 유한 열 보조정리(finite-preimages-lemma)로 δ 의 열을 얻고 최솟값을 잡는다. 예시 '성분이 곱, 합, 노름인 사상'은 출처 Example 5.2.9(tex:22001: 1 − x² − 2y² 이 ℝ² 위에서 연속이다)처럼 좌표의 곱과 합으로 만든 함수의 연속을 보이는 같은 발상이다."
  - ref: lebl-basic-analysis-2
    loc: "8.2절 8.2.1소절 Norms, Proposition 8.2.4 (p.22); 8.2.2소절 Matrices, Proposition 8.2.7 앞의 어림 (p.26); 8.3절 8.3.2소절 Partial derivatives, Proposition 8.3.9 의 증명 (p.40)"
    checked: original
    note: "출처 Proposition 8.2.4(p.22)는 유한차원 노름 공간 사이의 선형사상이 연산자 노름을 상수로 하는 립시츠 함수라는 것이다. 이 항목의 (4)의 (iii)은 그 상수 대신 행렬의 프로베니우스 노름(선형대수 3 의 bound-for-matrix-times-vector)을 쓴다. 출처는 Proposition 8.3.9 의 증명(p.40)에서 'Taking a limit in ℝᵐ is the same as taking the limit in each component separately' 라고 성분별로 보는 것을 근거를 들지 않고 쓴다. 예시 '행렬로 주어진 선형사상의 어림'은 출처 8.2.2소절(p.26)의 어림 ‖A‖ ≤ √(Σ (a_{i,j})²) 를 한 행렬에 쓴 것과 같은 발상이다."
  - ref: lebl-basic-analysis
    loc: "3.2절 3.2.3소절 Discontinuous functions, Example 3.2.10 (p.125); 3.2.4소절 연습문제 3.2.7 (p.128); 7.5절 7.5.1소절 Continuity, Example 7.5.3 (p.288), Example 7.5.4 (p.289); 7.5.4소절 Uniform continuity, Example 7.5.13 (p.292)"
    checked: original
    note: "(4)에서 립시츠 어림으로 연속을 얻는 것은 출처 Example 7.5.13(p.292: 립시츠 함수는 고르게 연속이고 δ = ε/K 로 잡는다)과 같은 논법이고, 이 사이트에서는 lipschitz-map 의 (3)이다. 출처 Example 7.5.4(p.289)는 거리공간에서 ℂ 로 가는 함수가 한 점에서 연속인 것은 정확히 실수부와 허수부가 그 점에서 연속일 때라는 것을 수열로 보이고, 이것은 (1)을 m = 2 에서 복소수로 적은 꼴이다. 예시 '성분이 곱, 합, 노름인 사상'의 첫째·둘째 성분은 출처 Example 7.5.3(p.288: ℝ² 위의 두 변수 다항식은 연속이다)의 다항식과 같은 대상이다. 반례 '노름이 상수인데 0 에서 연속이 아닌 사상'의 성분 함수 f₁ 은 출처 Example 3.2.10(p.125: x < 0 이면 −1, x ≥ 0 이면 1 인 함수는 0 에서 연속이 아니다)의 함수와 같은 대상이다. (5)는 출처 연습문제 3.2.7(p.128: S ⊂ ℝ 위의 연속함수를 A ⊂ S 로 제한한 함수는 연속이다)을 거리공간과 한 점의 꼴로 적은 것이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(성분 비교 부등식의 경계, 동일시 대신 거리 보존 전단사). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$(X, d_X)$는 거리공간이고 $m$, $n$은 자연수이다. $\mathbb{R}^m$, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, $\mathbb{R}$에는 보통 거리([[metric-space-examples]]의 (1))를 주고, 모두 거리위상([[topology-examples]]의 (4))을 준다. 연속과 "$p$에서 연속"은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, 거리공간에서는 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1), (2)에 의해 $\varepsilon$–$\delta$로 판정된다. $\mathbb{R}^m$의 원소 $y$의 $k$에서의 값은 $y_k$이고, $\lVert \cdot \rVert$와 $\langle \cdot, \cdot \rangle$은 [[norm-in-inner-product-space|노름]]과 [[standard-inner-product|표준내적]]이다.

**성분 함수.** $f : X \to \mathbb{R}^m$이 함수이면, $k \in \{1, \dots, m\}$마다 $x \in X$에서의 값이 $f(x)_k$인 함수 $f_k : X \to \mathbb{R}$가 있다([[real-function-space|실숫값 함수의 공간]]의 (G)). $f_k$를 $f$의 **$k$번째 성분 함수**(component function)라 한다. 거꾸로 $g_1, \dots, g_m$이 $X$에서 $\mathbb{R}$로의 함수의 열이면, $x \in X$마다 $k$에서의 값이 $g_k(x)$인 $\mathbb{R}^m$의 원소가 (G)에 의해 하나 정해지므로, 다시 (G)에 의해 $x$에서의 값이 그 원소인 함수 $g : X \to \mathbb{R}^m$이 있고, $g$의 $k$번째 성분 함수는 $g_k$이다.

**식으로 정한 함수.** 아래에서 $u, v : X \to \mathbb{R}$와 $f, g : X \to \mathbb{R}^m$에 대하여 $u + v$, $uv$, $f + g$, $uf$, $\langle f, g \rangle$, $\lVert f \rVert$는 $x \in X$에서의 값이 차례로 $u(x) + v(x)$, $u(x)v(x)$, $f(x) + g(x)$, $u(x)f(x)$, $\langle f(x), g(x) \rangle$, $\lVert f(x) \rVert$인 함수이다((G)). 앞의 둘과 뒤의 둘은 $X$에서 $\mathbb{R}$로, 가운데 둘은 $X$에서 $\mathbb{R}^m$으로 가는 함수이다.

다음이 성립한다. 아래에서 $p \in X$이다.

1. (성분으로 판정) $f : X \to \mathbb{R}^m$이 $p$에서 연속인 것은 정확히 모든 $k \in \{1, \dots, m\}$에서 $f_k$가 $p$에서 연속일 때이다. $f$가 연속인 것은 정확히 모든 $f_k$가 연속일 때이다.
2. (실숫값 함수의 합과 곱) $u, v : X \to \mathbb{R}$가 $p$에서 연속이면 $u + v$와 $uv$는 $p$에서 연속이다. 상수함수 $X \to \mathbb{R}$는 연속이다.
3. ($\mathbb{R}^m$ 값 함수의 연산) $f, g : X \to \mathbb{R}^m$과 $u : X \to \mathbb{R}$가 $p$에서 연속이면 $f + g$, $uf$, $\langle f, g \rangle$, $\lVert f \rVert$는 $p$에서 연속이다. 상수함수 $X \to \mathbb{R}^m$은 연속이다.
4. (립시츠 어림과 연속)
   - (i) 모든 $y, z \in \mathbb{R}^n$과 $a \in \mathbb{R}^n$, $k \in \{1, \dots, n\}$에서
     $$
     \begin{aligned}
     &|y_k - z_k| \le \lVert y - z \rVert, \\
     &\bigl|\lVert y \rVert - \lVert z \rVert\bigr| \le \lVert y - z \rVert, \\
     &\lVert (y + a) - (z + a) \rVert \\
     &\quad = \lVert y - z \rVert
     \end{aligned}
     $$
     이다. 따라서 $y$에서의 값이 차례로 $y_k$, $\lVert y \rVert$, $y + a$인 함수 $\mathbb{R}^n \to \mathbb{R}$, $\mathbb{R}^n \to \mathbb{R}$, $\mathbb{R}^n \to \mathbb{R}^n$은 [[lipschitz-map|립시츠 사상]]의 뜻으로 $1$-립시츠이고 연속이다. 앞의 것을 **$k$번째 좌표 함수**(coordinate function), 뒤의 것을 $a$만큼의 **평행이동**(translation)이라 한다.
   - (ii) (직선) $a, v \in \mathbb{R}^n$이면 모든 실수 $t$, $s$에서 $\lVert (a + tv) - (a + sv) \rVert = |t - s| \lVert v \rVert$이다. 따라서 $t$에서의 값이 $a + tv$인 함수 $\mathbb{R} \to \mathbb{R}^n$은 $\lVert v \rVert$-립시츠이고 연속이다.
   - (iii) $T : \mathbb{R}^n \to \mathbb{R}^m$이 [[linear-map|선형사상]]이고 $[T]$가 [[matrix-of-a-linear-map|선형사상의 행렬]], $\lVert [T] \rVert_F$가 그 [[bound-for-matrix-times-vector|프로베니우스 노름]]이면 모든 $y, z \in \mathbb{R}^n$에서 $\lVert Ty - Tz \rVert \le \lVert [T] \rVert_F \lVert y - z \rVert$이다. 따라서 $T$는 $\lVert [T] \rVert_F$-립시츠이고 연속이다.
5. (제한) $S \subseteq X$에 부분공간 거리([[metric-space-examples]]의 (3))를 주고 $p \in S$라 하자. $f : X \to \mathbb{R}^m$이 $p$에서 연속이면 $f$를 $S$로 제한한 함수 $f|_S : S \to \mathbb{R}^m$은 $p$에서 연속이다.
:::

:::english
$(X, d_X)$ is a metric space and $m$, $n$ are natural numbers. $\mathbb{R}^m$ and $\mathbb{R}^n$ carry the euclidean metric, $\mathbb{R}$ carries the standard metric ((1) of the entry on examples of metric spaces), and all carry their metric topologies ((4) of the entry on examples of topologies). Continuity and "continuous at $p$" are as in the entry on continuous maps between topological spaces, and in metric spaces they are decided by $\varepsilon$–$\delta$ by (1), (2) of the entry on continuity in metric spaces. The value of an element $y$ of $\mathbb{R}^m$ at $k$ is $y_k$, and $\lVert \cdot \rVert$ and $\langle \cdot, \cdot \rangle$ are the norm and the standard inner product.

**Component functions.** If $f : X \to \mathbb{R}^m$ is a function, then for each $k \in \{1, \dots, m\}$ there is a function $f_k : X \to \mathbb{R}$ whose value at $x \in X$ is $f(x)_k$ (by (G) of the entry on spaces of real-valued functions). $f_k$ is called the **$k$th component function** of $f$. Conversely, if $g_1, \dots, g_m$ is a sequence of functions from $X$ to $\mathbb{R}$, then for each $x \in X$ the element of $\mathbb{R}^m$ whose value at $k$ is $g_k(x)$ is determined by (G), so again by (G) there is a function $g : X \to \mathbb{R}^m$ whose value at $x$ is that element, and the $k$th component function of $g$ is $g_k$.

**Functions given by formulas.** Below, for $u, v : X \to \mathbb{R}$ and $f, g : X \to \mathbb{R}^m$, the functions $u + v$, $uv$, $f + g$, $uf$, $\langle f, g \rangle$, $\lVert f \rVert$ are those whose values at $x \in X$ are $u(x) + v(x)$, $u(x)v(x)$, $f(x) + g(x)$, $u(x)f(x)$, $\langle f(x), g(x) \rangle$, $\lVert f(x) \rVert$, respectively (by (G)). The first two and the last two go from $X$ to $\mathbb{R}$, and the middle two go from $X$ to $\mathbb{R}^m$.

The following hold. Below, $p \in X$.

1. (Componentwise test) $f : X \to \mathbb{R}^m$ is continuous at $p$ exactly when $f_k$ is continuous at $p$ for every $k \in \{1, \dots, m\}$. $f$ is continuous exactly when every $f_k$ is continuous.
2. (Sums and products of real-valued functions) If $u, v : X \to \mathbb{R}$ are continuous at $p$, then $u + v$ and $uv$ are continuous at $p$. Constant functions $X \to \mathbb{R}$ are continuous.
3. (Operations on $\mathbb{R}^m$-valued functions) If $f, g : X \to \mathbb{R}^m$ and $u : X \to \mathbb{R}$ are continuous at $p$, then $f + g$, $uf$, $\langle f, g \rangle$ and $\lVert f \rVert$ are continuous at $p$. Constant functions $X \to \mathbb{R}^m$ are continuous.
4. (Lipschitz estimates and continuity)
   - (i) For all $y, z \in \mathbb{R}^n$, $a \in \mathbb{R}^n$ and $k \in \{1, \dots, n\}$,
     $$
     \begin{aligned}
     &|y_k - z_k| \le \lVert y - z \rVert, \\
     &\bigl|\lVert y \rVert - \lVert z \rVert\bigr| \le \lVert y - z \rVert, \\
     &\lVert (y + a) - (z + a) \rVert \\
     &\quad = \lVert y - z \rVert.
     \end{aligned}
     $$
     Hence the functions $\mathbb{R}^n \to \mathbb{R}$, $\mathbb{R}^n \to \mathbb{R}$, $\mathbb{R}^n \to \mathbb{R}^n$ whose values at $y$ are $y_k$, $\lVert y \rVert$, $y + a$, respectively, are $1$-Lipschitz in the sense of the entry on Lipschitz maps, and continuous. The first is called the **$k$th coordinate function** and the last the **translation** by $a$.
   - (ii) (Lines) If $a, v \in \mathbb{R}^n$, then $\lVert (a + tv) - (a + sv) \rVert = |t - s| \lVert v \rVert$ for all real $t$, $s$. Hence the function $\mathbb{R} \to \mathbb{R}^n$ whose value at $t$ is $a + tv$ is $\lVert v \rVert$-Lipschitz and continuous.
   - (iii) If $T : \mathbb{R}^n \to \mathbb{R}^m$ is a linear map, $[T]$ is its matrix and $\lVert [T] \rVert_F$ is the Frobenius norm of that matrix, then $\lVert Ty - Tz \rVert \le \lVert [T] \rVert_F \lVert y - z \rVert$ for all $y, z \in \mathbb{R}^n$. Hence $T$ is $\lVert [T] \rVert_F$-Lipschitz and continuous.
5. (Restriction) Give $S \subseteq X$ the subspace metric ((3) of the entry on examples of metric spaces) and let $p \in S$. If $f : X \to \mathbb{R}^m$ is continuous at $p$, then the restriction $f|_S : S \to \mathbb{R}^m$ of $f$ to $S$ is continuous at $p$.
:::

## 직관

여러 개의 계기판이 달린 기계를 떠올려 봅시다. 손잡이를 조금만 돌렸을 때 바늘 전체가 조금만 움직이는 것은, 바늘 하나하나가 조금만 움직이는 것과 같습니다. $\mathbb{R}^m$ 값 함수에서 바늘 하나가 성분 함수 $f_k$이고, "바늘 전체의 움직임"을 재는 것이 유클리드 거리입니다. [[euclidean-metric-on-rn|유클리드 거리]]의 (3)이 성분의 차와 거리를 두 방향으로 견주어 주므로 (1)이 나옵니다.

(1)의 한 방향에서는 성분마다 "이만큼 가까우면 된다"는 반지름 $\delta$가 따로 나오므로, 성분 $m$개에 함께 통하는 반지름 하나를 얻으려면 그것들을 모아 가장 작은 것을 잡아야 합니다. 성분이 유한 개라서 [[finite-preimages-lemma|유한 열 보조정리]]로 반지름의 열을 얻을 수 있습니다.

(1) 덕분에 합, 실숫값 함수배, 내적은 모두 실숫값 함수의 합과 곱으로 돌아갑니다. 노름은 거리를 늘리지 않는 함수($\lVert y \rVert$와 $\lVert z \rVert$의 차가 $\lVert y - z \rVert$ 이하)여서 연속이고, 그것과의 합성으로 $\lVert f \rVert$가 연속입니다. (5)는 정의역을 줄여도 연속이 깨지지 않는다는 것입니다. 거꾸로 줄인 정의역에서 연속이어도 원래 정의역에서는 연속이 아닐 수 있습니다.

## 증명

:::idea
성분의 차와 거리를 견주는 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)으로 $\varepsilon$–$\delta$를 성분으로 옮긴다. 실숫값 함수의 합과 곱은 순서쌍으로 묶은 함수와 $\mathbb{R} \times \mathbb{R}$ 위의 덧셈·곱셈의 합성이다.
:::

:::hint
(1)의 뒤 방향에서는 $\varepsilon/m$에 대한 반지름 $\delta_1, \dots, \delta_m$을 열로 얻고, 집합 $\{\delta_1, \dots, \delta_m\}$의 최솟값을 생각합니다.
:::

:::hint
(3)의 내적은 $\langle f(x), g(x) \rangle = f_1(x)g_1(x) + \cdots + f_m(x)g_m(x)$이므로, 처음 $j$개 항의 합이 $p$에서 연속이라는 것을 $j$에 대한 귀납으로 보입니다.
:::

:::proof
"유클리드 (n)"은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 번호, "연속 (n)"은 [[continuity-in-metric-spaces|거리공간의 연속]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "절댓값 (n)"은 [[absolute-value|절댓값]]의 번호이다. 연속 (2)와 (1)에 의해, 거리공간 사이의 함수가 연속인 것은 정확히 정의역의 모든 점에서 연속일 때이다. 이것을 (가)라 부른다.

**(1).** $f$가 $p$에서 연속이고 $k \in \{1, \dots, m\}$, $\varepsilon > 0$이라 하자. 연속 (1)에 의해 $d_X(x, p) < \delta$인 모든 $x \in X$에서 $\lVert f(x) - f(p) \rVert < \varepsilon$인 $\delta > 0$이 있다. 이 $x$에서 유클리드 (3)의 (i)과 순서 (1)의 (v)에 의해 $|f_k(x) - f_k(p)| = |f(x)_k - f(p)_k| \le \lVert f(x) - f(p) \rVert < \varepsilon$이다. 연속 (1)에 의해 $f_k$는 $p$에서 연속이다.

거꾸로 모든 $f_k$가 $p$에서 연속이라 하고 $\varepsilon > 0$이라 하자. 순서 (10), (6)의 (i), (4)의 (i)에 의해 $\varepsilon/m > 0$이다. $k \in \{1, \dots, m\}$와 실수 $\delta$에 관한 열린 문장 $P(k, \delta)$를 "$0 < \delta$이고, $d_X(x, p) < \delta$인 모든 $x \in X$에서 $|f_k(x) - f_k(p)| < \varepsilon/m$"이라 하면, 연속 (1)에 의해 모든 $k$에 대하여 $P(k, \delta)$가 참인 실수 $\delta$가 있다. [[finite-preimages-lemma|유한 열 보조정리]]의 (1)을 $A = \mathbb{R}$, $r = m$에 쓰면 모든 $k$에서 $P(k, \delta_k)$가 참인 실수의 열 $\delta_1, \dots, \delta_m$이 있다. [[finite-set|유한집합]]의 (F2)와 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $D = \{\delta_1, \dots, \delta_m\}$은 유한집합이고, $m \ge 1$이므로 $\delta_1 \in D$이어서 공집합이 아니다. [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)에 의해 최솟값 $\delta = \min D$가 있고, $D$의 원소가 모두 양수이므로 같은 항목의 (5)에 의해 $0 < \delta$이다. [[upper-bound-and-supremum|상계와 상한]]의 최솟값의 정의에 의해 $\delta$는 $D$의 하계이므로 모든 $k$에서 $\delta \le \delta_k$이다.

$d_X(x, p) < \delta$이면 모든 $k$에서 $d_X(x, p) < \delta_k$이므로 $|f_k(x) - f_k(p)| = |f(x)_k - f(p)_k| < \varepsilon/m$이다. 유클리드 (3)의 (iii)을 $c = \varepsilon/m$에 쓰면 $\lVert f(x) - f(p) \rVert < m \cdot (\varepsilon/m) = \varepsilon$이다. 연속 (1)에 의해 $f$는 $p$에서 연속이다.

둘째 문장은 첫째 문장을 모든 점 $p$에 쓰고 (가)를 쓴 것이다.

**(2).** $\mathbb{R} \times \mathbb{R}$에 최대 거리 $d_{\max}$([[metric-space-examples]]의 (5))를 주고, $x$에서의 값이 순서쌍 $(u(x), v(x))$인 함수 $w : X \to \mathbb{R} \times \mathbb{R}$를 둔다((G)). $\varepsilon > 0$이면 연속 (1)에 의해 $d_X(x, p) < \delta_u$이면 $|u(x) - u(p)| < \varepsilon$인 $\delta_u > 0$과, $d_X(x, p) < \delta_v$이면 $|v(x) - v(p)| < \varepsilon$인 $\delta_v > 0$이 있다. $\delta = \min\{\delta_u, \delta_v\}$는 절댓값 (10)에 의해 $\delta_u$이거나 $\delta_v$이므로 양수이고 두 수 이하이다. $d_X(x, p) < \delta$이면 두 부등식이 모두 성립하고, $\max\{|u(x) - u(p)|, |v(x) - v(p)|\}$는 절댓값 (10)에 의해 두 수 가운데 하나이므로 $d_{\max}(w(x), w(p)) < \varepsilon$이다. 연속 (1)에 의해 $w$는 $(\mathbb{R} \times \mathbb{R}, d_{\max})$로의 함수로서 $p$에서 연속이다.

[[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2)에 의해 $d_{\max}$의 거리위상은 $\mathbb{R} \times \mathbb{R}$의 보통 위상이고, 같은 항목의 (3)에 의해 $s(a, b) = a + b$와 $\mu(a, b) = ab$로 정한 $s, \mu : \mathbb{R} \times \mathbb{R} \to \mathbb{R}$는 연속이다(그 항목은 곱셈 함수를 $m$으로 쓰지만, 여기서는 $m$이 차원이므로 $\mu$로 쓴다). (가)에 의해 $s$와 $\mu$는 $w(p)$에서 연속이고, [[composition-of-continuous-maps|연속함수의 합성]]의 (2)에 의해 $s \circ w$와 $\mu \circ w$는 $p$에서 연속이다. 모든 $x$에서 $(s \circ w)(x) = u(x) + v(x)$이고 $(\mu \circ w)(x) = u(x)v(x)$이므로 $s \circ w = u + v$, $\mu \circ w = uv$이다. 상수함수는 [[continuous-map|위상공간 사이의 연속함수]]의 (2)에 의해 연속이다.

**(3).** $x \in X$와 $k \in \{1, \dots, m\}$에서 [[real-function-space|실숫값 함수의 공간]]의 진술의 둘째 줄에 의해 $(f(x) + g(x))_k = f_k(x) + g_k(x)$이고 $(u(x)f(x))_k = u(x)f_k(x)$이다. 곧 $f + g$의 $k$번째 성분 함수는 $f_k + g_k$이고 $uf$의 $k$번째 성분 함수는 $uf_k$이다. (1)에 의해 $f_k$, $g_k$는 $p$에서 연속이므로 (2)에 의해 $f_k + g_k$와 $uf_k$는 $p$에서 연속이고, (1)에 의해 $f + g$와 $uf$는 $p$에서 연속이다.

내적. $0 \le j \le m$인 정수 $j$에 대하여, $x$에서의 값이 "$k$번째 항이 $f_k(x)g_k(x)$인 길이 $m$인 실수의 열의 처음 $j$개의 합"인 함수 $h_j : X \to \mathbb{R}$를 둔다. [[standard-inner-product|표준내적]]의 정의에 의해 $h_m = \langle f, g \rangle$이다. $h_j$가 $p$에서 연속임을 $j$에 대한 [[mathematical-induction|수학적 귀납법]](시작점 $0$)으로 보인다. $h_0$은 값이 $0$인 상수함수이므로 연속이다([[finite-sum-of-vectors|벡터의 유한 합]]의 빈 열의 합). $j < m$에서 $h_j$가 $p$에서 연속이면, 합의 재귀적 정의에 의해 모든 $x$에서 $h_{j+1}(x) = h_j(x) + f_{j+1}(x)g_{j+1}(x)$이므로 $h_{j+1} = h_j + f_{j+1}g_{j+1}$이고, (1)과 (2)에 의해 $f_{j+1}g_{j+1}$은 $p$에서 연속이며, 다시 (2)에 의해 $h_{j+1}$은 $p$에서 연속이다. 따라서 $\langle f, g \rangle = h_m$은 $p$에서 연속이다.

노름. 아래 (4)의 (i)에 의해 $y$에서의 값이 $\lVert y \rVert$인 함수 $N : \mathbb{R}^m \to \mathbb{R}$는 연속이고 (가)에 의해 $f(p)$에서 연속이다. $\lVert f \rVert = N \circ f$이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (2)에 의해 $\lVert f \rVert$는 $p$에서 연속이다((4)는 (3)을 쓰지 않으므로 순환하지 않는다).

상수함수 $X \to \mathbb{R}^m$은 [[continuous-map|위상공간 사이의 연속함수]]의 (2)에 의해 연속이다.

**(4)의 (i).** 첫 부등식은 유클리드 (3)의 (i)이고, 둘째는 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (4)이며, 셋째 등식은 유클리드 (2)이다. 세 식은 차례로 세 함수가 [[lipschitz-map|립시츠 사상]]의 정의에서 $K = 1$인 부등식을 만족한다는 것이고($0 \le 1$이다. 앞의 둘의 공역은 보통 거리의 $\mathbb{R}$이다), 같은 항목의 (3)에 의해 세 함수는 연속이다.

**(4)의 (ii).** [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B11)과 성분마다의 계산에 의해 $(a + tv) - (a + sv) = tv - sv = (t - s)v$이고, [[norm-in-inner-product-space|노름]]의 (3)에 의해 그 노름은 $|t - s| \lVert v \rVert$이다. 노름의 (1)에 의해 $0 \le \lVert v \rVert$이고 $|t - s|$는 $\mathbb{R}$의 보통 거리이므로 이 함수는 $\lVert v \rVert$-립시츠이고, [[lipschitz-map|립시츠 사상]]의 (3)에 의해 연속이다.

**(4)의 (iii).** $T$가 선형이므로 $Ty - Tz = T(y - z)$이고([[linear-map|선형사상]]의 정의와 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B11)), [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)에 의해 $T(y - z) = [T](y - z)$이며, [[bound-for-matrix-times-vector|행렬과 벡터의 곱의 어림]]의 (2)에 의해 $\lVert [T](y - z) \rVert \le \lVert [T] \rVert_F \lVert y - z \rVert$이다. 같은 항목의 (1)에 의해 $0 \le \lVert [T] \rVert_F$이므로 $T$는 $\lVert [T] \rVert_F$-립시츠이고, [[lipschitz-map|립시츠 사상]]의 (3)에 의해 연속이다.

**(5).** $\varepsilon > 0$이면 연속 (1)에 의해 $d_X(x, p) < \delta$인 모든 $x \in X$에서 $\lVert f(x) - f(p) \rVert < \varepsilon$인 $\delta > 0$이 있다. $S$의 점 $x$가 부분공간 거리로 $d_S(x, p) < \delta$이면 [[metric-space-examples]]의 (3)에 의해 $d_X(x, p) = d_S(x, p) < \delta$이므로 $\lVert f|_S(x) - f|_S(p) \rVert = \lVert f(x) - f(p) \rVert < \varepsilon$이다. 연속 (1)에 의해 $f|_S$는 $p$에서 연속이다.
:::

## 예시와 반례

:::example[성분이 곱, 합, 노름인 사상]
$x$에서의 값이 $(x_1 x_2,\ x_1 + 5,\ \lVert x \rVert)$인 함수 $f : \mathbb{R}^2 \to \mathbb{R}^3$을 봅시다. 첫째 성분 함수는 두 좌표 함수의 곱이고, 둘째는 첫째 좌표 함수와 값이 $5$인 상수함수의 합이며, 셋째는 노름입니다. (4)의 (i)에 의해 좌표 함수와 노름은 연속이고, (2)를 모든 점에서 쓰면 곱과 합은 모든 점에서 연속이므로 [[continuity-in-metric-spaces|거리공간의 연속]]의 (2)에 의해 연속입니다. (1)에 의해 $f$는 연속입니다.
:::

:::example[행렬로 주어진 선형사상의 어림]
$x$에서의 값이 $(2x_1 - x_2,\ 3x_2)$인 함수 $T : \mathbb{R}^2 \to \mathbb{R}^2$는 성분마다 계산하면 합과 스칼라배를 보존하므로 선형사상이고, $Te_1 = (2, 0)$, $Te_2 = (-1, 3)$이므로 $[T]$의 열은 이 둘입니다. [[bound-for-matrix-times-vector|프로베니우스 노름]]의 (1)에 의해 $\lVert [T] \rVert_F^2 = (4 + 0) + (1 + 9) = 14$이므로 (4)의 (iii)은 모든 $y$, $z$에서 $\lVert Ty - Tz \rVert \le \sqrt{14}\,\lVert y - z \rVert$를 줍니다.
:::

:::counterexample[노름이 상수인데 0 에서 연속이 아닌 사상]
$\mathbb{R}$에 보통 거리를 주고, $0 \le t$이면 $f(t) = e_1$, $t < 0$이면 $f(t) = -e_1$인 함수 $f : \mathbb{R} \to \mathbb{R}^1$을 봅시다([[standard-basis|표준기저]]의 $e_1$). [[norm-in-inner-product-space|노름]]의 (3)과 (8)에 의해 모든 $t$에서 $\lVert f(t) \rVert = 1$이므로 $\lVert f \rVert$는 상수함수라서 연속입니다. 그러나 $f$의 성분 함수 $f_1$은 $0 \le t$에서 $1$, $t < 0$에서 $-1$이고, $\varepsilon = 1$이면 어떤 $\delta > 0$에 대해서도 $t = -\delta/2$가 $|t - 0| < \delta$이면서 $|f_1(t) - f_1(0)| = 2 \ge 1$을 만족하므로 $f_1$은 $0$에서 연속이 아닙니다. (1)에 의해 $f$는 $0$에서 연속이 아닙니다. 그래서 (3)의 "$\lVert f \rVert$는 연속"은 거꾸로 읽을 수 없습니다.
:::

## 확인 질문

:::check[$u : X \to \mathbb{R}$가 $p$에서 연속이고 $f : X \to \mathbb{R}^m$이 $p$에서 연속이 아니면, $uf$는 $p$에서 연속일 수 있는가?]
있습니다. $u$가 값이 $0$인 상수함수이면 모든 $x$에서 $u(x)f(x) = 0f(x) = 0_{\mathbb{R}^m}$이므로([[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B3)) $uf$는 상수함수이고 (3)에 의해 연속입니다. (3)은 $u$와 $f$가 모두 연속일 때의 결론만 말합니다.
:::

:::check[$a \in \mathbb{R}^n$이고 $T : \mathbb{R}^n \to \mathbb{R}^m$이 선형사상이면, $y$에서의 값이 $T(y + a)$인 함수는 연속인가?]
연속입니다. 이 함수는 $a$만큼의 평행이동과 $T$의 합성이고, (4)의 (i)과 (iii)에 의해 둘 다 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속입니다.
:::
