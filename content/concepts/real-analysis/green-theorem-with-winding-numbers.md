---
title: 감는 수로 쓴 그린 정리
title_en: Green's Theorem in Terms of Winding Numbers
aliases: [닫힌 곡선의 그린 정리, 일반 그린 정리, 감는 수를 무게로 하는 그린 정리, 닫힌 곡선의 부호 있는 넓이, Green's theorem with winding numbers, general Green formula, signed area of a closed curve]
kind: theorem
field: real-analysis
msc: ["26B20", "26B15"]
level: undergrad
summary: 평면의 유한 개의 닫힌 곡선열을 따른 P dx + Q dy 의 적분은, 감는 수에 ∂₁Q − ∂₂P 를 곱한 함수를 평면에서 적분한 값과 같다. 곡선이 자기 자신과 만나거나 되돌아가도 되고, 감는 수가 유계이며 P 와 Q 의 정의역 밖에서 0 이기만 하면 된다. 특히 (−y dx + x dy)/2 의 적분은 감는 수를 무게로 하여 센 넓이이다.
requires: [set, function, finite-set, real-number-arithmetic, order-properties-of-reals, archimedean-property, floor-function, finite-sum-of-reals, sum-over-a-finite-set, real-function-space, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, euclidean-metric-on-rn, open-set-in-metric-space, closed-set, continuous-map, heine-borel-in-rn, distance-to-a-set, continuous-on-compact-is-uniformly-continuous, convex-set, connected-space, partial-derivative, continuously-differentiable-map, closed-box-in-rn, partition-of-a-box, riemann-integral-on-a-box, integral-over-subboxes, set-of-content-zero, continuous-except-on-content-zero-is-integrable, integral-over-a-jordan-measurable-set, curve-on-a-closed-interval, chain-of-curves, length-of-a-curve, vector-field-and-line-integral, properties-of-line-integrals, fundamental-theorem-for-line-integrals, vortex-vector-field, simple-regions-in-the-plane, green-theorem, plane-and-complex-plane, path-in-the-complex-plane, homotopy-invariance-of-path-integrals, winding-number, dog-on-a-leash, winding-number-and-ray-crossings, homology-form-of-cauchy-theorem]
proof: full
sources:
  - ref: cufi-verdera-green-formula
    loc: "1절 Introduction, Theorem (p.1), Corollary 와 그 앞뒤 문단 (p.2), Theorem (pointwise version) (pp.2–3)"
    checked: original
    note: "출처의 정리는 길이가 유한한 닫힌 곡선 γ 하나와, 감는 수가 0 이 아닌 점의 집합 D 와 γ 를 합한 집합 위의 연속함수 f 에 대하여, f 의 ∂̄-도함수가 초함수의 뜻으로 L²(D) 에 들면 ∫_γ f dz 가 ∂̄f 와 감는 수의 곱의 적분의 2i 배와 같다고 진술한다. 이 항목은 닫힌 곡선열의 유한 열과 연속미분가능한 P, Q 를 쓰고, 감는 수가 유계라고 가정해 리만 적분으로 진술한다. 증명은 출처와 다르다: 출처는 곡선을 그대로 두고 f 를 근사하는데('keeps the curve fixed'), 이 항목은 곡선을 좌표축에 나란한 꺾은선으로 근사한다. 출처(p.2)는 J. H. Michael 이 정사각형들의 경계로 만든 사슬로 γ 를 근사하는 정리를 써서 Corollary(정칙함수의 경우)를 보였다고 적는다. 증명의 여섯째 단계에서 감는 수의 제곱의 합을 어림하는 것은 출처가 감는 수가 L²(ℂ) 에 든다고 적는 사실에 해당하는 유한한 꼴이다. 감는 수가 유계라는 가정에 대해 출처는 'With the extra hypothesis that Ind(γ, z) is bounded on C \\ γ the Corollary was proven by Nöbeling in 1949' 라고 적는다. 반례 '한 점에 모이는 원들을 점점 더 여러 번 도는 곡선'은 감는 수가 유계가 아닌 예이고, 출처 p.2 는 p > 2 이면 감는 수가 Lᵖ(ℂ) 에 들지 않을 수 있다고 예 없이 적는다. 출처의 pointwise version 은 초함수 대신 점마다의 편도함수로 진술한 꼴이다."
  - ref: lebl-guide-complex-analysis
    loc: "4.6절 Cauchy via Green's, 4.6.1소절 Green's theorem in the complex plane, Theorem 4.6.1 (p.114)"
    checked: original
    note: "출처는 모든 점에서 감는 수가 0 이거나 1 인 cycle Γ 에 대하여 그린 정리를 진술하고, 증명은 하지 않는다('Let us state a version of Green\\'s theorem without proof'). 출처의 식의 오른쪽은 감는 수가 1 인 점의 집합 위의 적분이다. 이 항목의 (2)는 감는 수가 다른 값을 가져도 되는 꼴이다."
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, Example 9.3.7 (p.88); 10.6절 Green's theorem, Example 10.6.5 와 Figure 10.16 (pp.131–132)"
    checked: original
    note: "반례 '정의역의 구멍을 한 번 도는 정사각형 둘레'의 벡터장은 출처의 vortex vector field 이다. 출처는 Example 9.3.7 에서 이 벡터장에 퍼텐셜이 없음을 단위원을 따른 적분 2π 로 보이고, Example 10.6.5 에서 원점을 안에 둔 직사각형을 따른 적분도 2π 임을 보인다. Example 10.6.5 는 직사각형과, 거꾸로 도는 작은 원 사이의 영역에서 그린 정리를 쓴다. 예시 '반대로 도는 두 정사각형 사이'가 안쪽 원을 정사각형으로 바꾼 같은 종류의 영역이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^2$와 그 원소 $(x_1, x_2)$는 [[real-function-space|실숫값 함수의 공간]]의 것이고, $\mathbb{R}^2$에는 표준내적의 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$와 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 열린집합은 [[open-set-in-metric-space]]의 것이다. 닫힌 곡선열과 그 상은 [[chain-of-curves|곡선열]], 선적분 $\int_\Gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이다. 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]], 실숫값 함수의 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. 비퇴화 닫힌 상자는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]], 상자 위의 적분 $\int_R$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]], 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이다. $\varpi : \mathbb{R}^2 \to \mathbb{C}$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것, 곧 $\varpi(x) = x_1 + x_2 i$이다.

**평면의 닫힌 곡선열의 유한 열.** $m$이 $0$ 이상인 정수이고 $\Gamma_1, \dots, \Gamma_m$이 $\mathbb{R}^2$의 닫힌 곡선열일 때 $\boldsymbol{\Gamma} = (\Gamma_1, \dots, \Gamma_m)$을 **닫힌 곡선열의 유한 열**이라 한다. 그 **상** $\mathcal{G}$는 $m$개의 상의 합집합이고($m = 0$이면 $\emptyset$), $\mathcal{G}$를 품는 열린집합 위의 연속함수 $P$, $Q$에 대하여
$$
\begin{aligned}
&\int_{\boldsymbol{\Gamma}} P\,dx + Q\,dy \\
&\quad = \sum_{i=1}^{m} \int_{\Gamma_i} P\,dx + Q\,dy
\end{aligned}
$$
로 정한다. $\Gamma_i = (\gamma_1, \dots, \gamma_k)$이면 $\varpi \circ \Gamma_i = (\varpi \circ \gamma_1, \dots, \varpi \circ \gamma_k)$는 $\mathbb{C}$의 닫힌 경로열이다([[path-in-the-complex-plane|경로]]의 뜻으로, 아래 증명). $x \in \mathbb{R}^2 - \mathcal{G}$에 대하여 $(\varpi \circ \Gamma_1, \dots, \varpi \circ \Gamma_m)$의 $\varpi(x)$ 둘레의 감는 수([[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]])를 $W(\boldsymbol{\Gamma}, x)$로 쓴다.

**감는 수의 함수.** $w : \mathbb{R}^2 \to \mathbb{R}$를 $x \notin \mathcal{G}$이면 $w(x) = W(\boldsymbol{\Gamma}, x)$, $x \in \mathcal{G}$이면 $w(x) = 0$으로 정한다.

아래에서 $U$는 $\mathbb{R}^2$의 열린집합, $P, Q : U \to \mathbb{R}$는 연속미분가능한 함수, $\boldsymbol{\Gamma}$는 상 $\mathcal{G}$가 $U$의 부분집합인 닫힌 곡선열의 유한 열이고, 다음 두 가지를 가정한다.

- $\mathbb{R}^2 - U$의 모든 점 $x$에서 $w(x) = 0$이다.
- $w$는 유계이다. 곧 모든 $x \in \mathbb{R}^2$에서 $|w(x)| \le B$인 실수 $B$가 있다.

$x \in U$이면 값이 $w(x)\bigl(\partial_1 Q(x) - \partial_2 P(x)\bigr)$이고 $x \notin U$이면 값이 $0$인 함수를 $G : \mathbb{R}^2 \to \mathbb{R}$라 하자. 다음이 성립한다.

1. (오른쪽의 적분이 정해진다) $\mathcal{G}$는 부피가 $0$이고, $K = \mathcal{G} \cup \{x \in \mathbb{R}^2 : w(x) \ne 0\}$은 $U$에 포함되는 $\mathbb{R}^2$의 콤팩트 부분집합이다. $K$를 품는 비퇴화 닫힌 상자 $R$가 있고, 그런 모든 $R$에서 $G$는 리만 적분가능하며 $\int_R G$는 $R$를 고르는 방법에 따르지 않는다.
2. (**감는 수로 쓴 그린 정리**) $K$를 품는 모든 비퇴화 닫힌 상자 $R$에서
   $$
   \int_{\boldsymbol{\Gamma}} P\,dx + Q\,dy = \int_R G
   $$
   이다.
3. (감는 수를 무게로 하는 넓이) $K$를 품는 모든 비퇴화 닫힌 상자 $R$에서 $w$는 리만 적분가능하고
   $$
   \begin{aligned}
   \int_R w &= \int_{\boldsymbol{\Gamma}} -\frac{y}{2}\,dx + \frac{x}{2}\,dy \\
   &= \int_{\boldsymbol{\Gamma}} x\,dy
   \end{aligned}
   $$
   이다. 여기서 $x$, $y$는 점 $(x, y)$에서의 값이 $x$, $y$인 함수이다.
:::

:::english
$\mathbb{R}^2$ and its elements $(x_1, x_2)$ are as in the entry on spaces of real-valued functions, and $\mathbb{R}^2$ carries the norm $\lVert \cdot \rVert$ of the standard inner product and the Euclidean metric. Open sets are as in the entry on them. Closed chains of curves and their images are as in the entry on chains of curves, and the line integral $\int_\Gamma P\,dx + Q\,dy$ as in the entry on line integrals of vector fields. Partial derivatives are as in their entry, and continuous differentiability of real-valued functions as in the entry on continuously differentiable maps. Nondegenerate closed boxes, the integral $\int_R$ over a box, and sets of content zero are as in their entries. The map $\varpi : \mathbb{R}^2 \to \mathbb{C}$ is that of the entry on $\mathbb{R}^2$ and $\mathbb{C}$, that is, $\varpi(x) = x_1 + x_2 i$.

**Finite sequences of closed chains in the plane.** If $m$ is an integer with $m \ge 0$ and $\Gamma_1, \dots, \Gamma_m$ are closed chains of curves in $\mathbb{R}^2$, we call $\boldsymbol{\Gamma} = (\Gamma_1, \dots, \Gamma_m)$ a **finite sequence of closed chains**. Its **image** $\mathcal{G}$ is the union of the $m$ images ($\emptyset$ if $m = 0$), and for continuous functions $P$, $Q$ on an open set containing $\mathcal{G}$ we put
$$
\begin{aligned}
&\int_{\boldsymbol{\Gamma}} P\,dx + Q\,dy \\
&\quad = \sum_{i=1}^{m} \int_{\Gamma_i} P\,dx + Q\,dy.
\end{aligned}
$$
If $\Gamma_i = (\gamma_1, \dots, \gamma_k)$, then $\varpi \circ \Gamma_i = (\varpi \circ \gamma_1, \dots, \varpi \circ \gamma_k)$ is a closed chain of paths in $\mathbb{C}$ (see the proof). For $x \in \mathbb{R}^2 - \mathcal{G}$ we write $W(\boldsymbol{\Gamma}, x)$ for the winding number of $(\varpi \circ \Gamma_1, \dots, \varpi \circ \Gamma_m)$ about $\varpi(x)$, as in the entry on Cauchy's theorem in terms of winding numbers.

**The winding number function.** Define $w : \mathbb{R}^2 \to \mathbb{R}$ by $w(x) = W(\boldsymbol{\Gamma}, x)$ if $x \notin \mathcal{G}$ and $w(x) = 0$ if $x \in \mathcal{G}$.

Below, $U$ is an open subset of $\mathbb{R}^2$, $P, Q : U \to \mathbb{R}$ are continuously differentiable functions, and $\boldsymbol{\Gamma}$ is a finite sequence of closed chains whose image $\mathcal{G}$ is a subset of $U$. We assume the following two conditions.

- $w(x) = 0$ at every point $x$ of $\mathbb{R}^2 - U$.
- $w$ is bounded; that is, there is a real $B$ with $|w(x)| \le B$ for all $x \in \mathbb{R}^2$.

Let $G : \mathbb{R}^2 \to \mathbb{R}$ be the function whose value is $w(x)\bigl(\partial_1 Q(x) - \partial_2 P(x)\bigr)$ if $x \in U$ and $0$ if $x \notin U$. Then the following hold.

1. (The integral on the right is defined) $\mathcal{G}$ has content zero, and $K = \mathcal{G} \cup \{x \in \mathbb{R}^2 : w(x) \ne 0\}$ is a compact subset of $\mathbb{R}^2$ contained in $U$. There is a nondegenerate closed box $R$ containing $K$; for every such $R$ the function $G$ is Riemann integrable on $R$, and $\int_R G$ does not depend on the choice of $R$.
2. (**Green's theorem in terms of winding numbers**) For every nondegenerate closed box $R$ containing $K$,
   $$
   \int_{\boldsymbol{\Gamma}} P\,dx + Q\,dy = \int_R G.
   $$
3. (Area weighted by the winding number) For every nondegenerate closed box $R$ containing $K$ the function $w$ is Riemann integrable on $R$ and
   $$
   \begin{aligned}
   \int_R w &= \int_{\boldsymbol{\Gamma}} -\frac{y}{2}\,dx + \frac{x}{2}\,dy \\
   &= \int_{\boldsymbol{\Gamma}} x\,dy.
   \end{aligned}
   $$
   Here $x$ and $y$ denote the functions whose values at the point $(x, y)$ are $x$ and $y$.
:::

## 직관

[[green-theorem|그린 정리]]는 세로 단순 영역이나 가로 단순 영역의 둘레를 한 바퀴 돈 선적분을 그 영역 위의 적분으로 바꿉니다. 그런데 닫힌 곡선이 자기 자신과 여러 번 만나면 "곡선이 두르는 영역"이 하나로 정해지지 않습니다. 어떤 부분은 두 번 감기고, 어떤 부분은 거꾸로 감깁니다. 이 정리는 영역을 정하는 대신, 평면의 점마다 곡선이 그 점을 몇 번 감는지를 무게로 매깁니다. 두 번 감긴 곳은 두 번 세고, 거꾸로 한 번 감긴 곳은 한 번 뺍니다.

왜 그런지는 모눈종이를 떠올리면 됩니다. 칸의 변만 따라 걷는 닫힌 길이 있다고 합시다. 칸마다 그 칸을 감는 수만큼 칸의 둘레를 돈 것을 모두 더하면, 두 칸 사이의 변은 두 감는 수의 차만큼 남습니다. 그런데 [[winding-number-and-ray-crossings|반직선을 건너는 횟수와 감는 수]]의 (2)에 의해 그 차는 길이 그 변을 실제로 지나간 횟수입니다. 그래서 길을 따른 적분은 칸의 둘레를 따른 적분의 합이 되고, 칸 하나에서는 이미 아는 그린 정리가 있습니다. 일반 곡선은 이런 길로 가까이 따라갑니다.

두 가정은 서로 다른 자리에서 쓰입니다. $U$ 밖에서 감는 수가 $0$이라는 가정은 무게가 $0$이 아닌 칸이 모두 $P$와 $Q$의 정의역 안에 있게 합니다. 감는 수가 유계라는 가정은 오른쪽의 함수를 유계로 만들어 리만 적분을 말할 수 있게 하고, 곡선 가까이의 칸이 오른쪽 적분에 주는 몫을 작게 합니다.

## 증명

:::idea
곡선을 짧은 조각으로 나누고 나눔점을 한 변이 $h$인 칸의 꼭짓점으로 옮겨, 칸의 변만 따라가는 닫힌 꺾은선 $\boldsymbol{\Delta}$를 만든다. 세 가지를 어림한다. 첫째, $\boldsymbol{\Gamma}$와 $\boldsymbol{\Delta}$를 따른 선적분의 차는 $P$, $Q$의 고른 연속으로 작다. 둘째, $\boldsymbol{\Delta}$를 따른 선적분은 칸마다의 (감는 수) × (칸 위의 $\partial_1 Q - \partial_2 P$의 적분)의 합과 정확히 같다. 셋째, 그 합과 $\int_R G$의 차는 $\boldsymbol{\Gamma}$ 가까이의 칸에서만 생긴다. 가까운 칸의 넓이는 $h$의 상수배 이하이지만 $\boldsymbol{\Delta}$의 감는 수는 $h$가 작아질 때 커질 수 있다. 그래서 감는 수의 제곱의 합을 띠와 기둥을 지나는 변의 수로 어림한다.
:::

:::hint
한 변이 $h$인 칸의 변만 따라가는 닫힌 길에서, 이웃한 두 칸의 감는 수의 차는 무엇을 세는가?
:::

:::hint
가로 띠 하나를 생각하자. 왼쪽 끝 바깥의 감는 수도, 오른쪽 끝 바깥의 감는 수도 $0$이다. 띠 안의 칸의 감는 수를 그 칸의 왼쪽에 있는 세로 변으로도, 오른쪽에 있는 세로 변으로도 셀 수 있다. 두 식을 더하면 감는 수의 절댓값의 두 배는 무엇 이하인가?
:::

:::hint
칸 $(p, q)$의 감는 수를 $W_{p,q}$라 하자. $4W_{p,q}^2 \le V_q H_p$이다. 여기서 $V_q$는 $q$번째 띠의 세로 변을, $H_p$는 $p$번째 기둥의 가로 변을 지난 횟수이다. 모든 칸에 대하여 더하고, 곡선 가까이의 칸에 코시–슈바르츠 부등식을 쓴다.
:::

:::proof
**준비.** $D = \partial_1 Q - \partial_2 P : U \to \mathbb{R}$로 쓴다. [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $D$는 연속이고, 그 (3)에 의해 $P$, $Q$도 연속이다. $F : U \to \mathbb{R}^2$를 성분이 $P$, $Q$인 벡터장이라 하면 $\int_\Gamma F = \int_\Gamma P\,dx + Q\,dy$이다. $\gamma$가 $\mathbb{R}^2$의 연속미분가능한 곡선이면 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (8)의 (i)에 의해 $\varpi \circ \gamma$는 C¹ 경로이다. $\varpi$는 전단사이므로 끝점과 시작점의 관계가 그대로 옮겨져 $\varpi \circ \Gamma_i$는 닫힌 경로열이다. $\varpi$는 거리를 보존하는 선형 전단사이므로(그 항목의 (1), (2), (3)의 (i)) 아래에서 [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 (1), (2)를 $\mathbb{R}^2$의 점과 집합의 말로 옮겨 쓴다. 이 두 번호를 "감는 수 (1)", "감는 수 (2)"라 부른다.

$\boldsymbol{\Gamma}$의 곡선열들을 이루는 곡선의 총수를 $k$라 하고, 그 곡선들을 $\gamma_j : [a_j, b_j] \to \mathbb{R}^2$($1 \le j \le k$)라 하자. $\nu_j$를 $\gamma_j$의 속력의 최댓값([[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (2)), $C$를 $1$과 모든 $\nu_j(b_j - a_j)$ 가운데 가장 큰 수라 하자. $\Lambda = kC$로 둔다.

자연수 $n$에 대하여 $h = C/n$으로 두고, 각 $\gamma_j$를 정의역을 $n$등분한 구간으로 제한해 $n$개의 **조각**으로 나눈다. 조각은 모두 $N = kn$개이고 $Nh = \Lambda$이다. 조각의 [[length-of-a-curve|곡선의 길이]]는 속력의 적분이므로 $\nu_j(b_j - a_j)/n \le h$ 이하이고, 그 항목의 (2)와 (1)에 의해 한 조각의 두 점 사이의 거리는 $h$ 이하이다.

**(1)의 증명.** ($\mathcal{G}$의 부피) 조각마다 그 끝점을 가운데로 하고 한 변이 $2h$인, 변이 좌표축에 나란한 닫힌 정사각형을 잡으면 이 정사각형 $N$개가 $\mathcal{G}$를 덮는다. 부피의 합은 $4h^2 N = 4\Lambda C/n$이고, $n$을 크게 하면 이 수는 주어진 어떤 양수보다도 작다([[archimedean-property|아르키메데스 성질]]). 따라서 $\mathcal{G}$는 부피가 $0$이다. $k = 0$이면 $\mathcal{G} = \emptyset$이고 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (ii)에 의해 같다.

($K$는 콤팩트이고 $U$에 포함된다) $x \notin K$이면 $x \notin \mathcal{G}$이고 $w(x) = 0$이므로, 감는 수 (2)의 (i)에 의해 $x$를 중심으로 하는 어떤 열린 공이 $\mathcal{G}$와 만나지 않고 그 위에서 $w = 0$이다. 이 공은 $K$와 만나지 않으므로 $K$는 닫힌집합이다. 감는 수 (2)의 (ii)에 의해 $\mathcal{G}$의 모든 점의 노름이 $M_0$ 이하인 실수 $M_0$이 있고, 노름이 $M_0$보다 큰 점에서는 $w = 0$이다. 따라서 $K$는 유계이고, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다. $\mathcal{G} \subseteq U$이고 $U$ 밖에서 $w = 0$이므로 $K \subseteq U$이다. $K$가 유계이므로 $K$를 품는 비퇴화 닫힌 상자가 있다.

(적분가능) $R$가 $K$를 품는 비퇴화 닫힌 상자라 하자. $K = \emptyset$이면 $G$는 모든 점에서 $0$이다. $K \ne \emptyset$이면 $K$ 위의 연속함수 $|D|$의 최댓값 $S_0$이 있고([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)), $K$ 밖에서 $G = 0$이므로 모든 점에서 $|G| \le BS_0$이다. $x \in R - \mathcal{G}$라 하자. 감는 수 (2)의 (i)에 의해 $x$를 중심으로 하는 열린 공이 있어 $\mathcal{G}$와 만나지 않고 그 위에서 $w$는 일정한 값 $w(x)$를 갖는다. $x \in U$이면 공을 줄여 $U$에 포함되게 할 수 있고, 그 위에서 $G = w(x)D$이므로 $G$는 $x$에서 연속이다. $x \notin U$이면 $w(x) = 0$이므로 그 공 위에서 $G = 0$이고 $G$는 $x$에서 연속이다. 곧 $G$는 $R$에서 유계이고 부피가 $0$인 $\mathcal{G}$ 밖의 모든 점에서 연속이므로, [[continuous-except-on-content-zero-is-integrable|부피가 0 인 집합 밖에서 연속인 함수의 적분가능성]]의 (1)에 의해 리만 적분가능하다.

($R$에 무관) $R_1$, $R_2$가 $K$를 품는 비퇴화 닫힌 상자이면 $R_1 \cap R_2 \supseteq K$ 밖에서 $G = 0$이다. [[integral-over-subboxes|작은 상자 위의 적분과 더하기]]의 (6)에 의해 $\int_{R_1} G = \int_{R_2} G$이다. (1)이 증명되었다.

**(2)의 증명.** $m = 0$이면 $w$는 모든 점에서 $0$이고 양변이 $0$이다. $m \ge 1$이라 하자. 그러면 $k \ge 1$이고 $K \supseteq \mathcal{G}$는 공집합이 아니다.

*첫째 단계: 상수.* 실수 $\rho > 0$을 다음과 같이 잡는다. $U = \mathbb{R}^2$이면 $\rho = 1$이다. $U \ne \mathbb{R}^2$이면 $\operatorname{dist}(x, \mathbb{R}^2 - U)$는 $x$의 연속함수이고 $K$의 점에서 양수이므로([[distance-to-a-set|점과 집합 사이의 거리]]의 (3), (5)) $K$ 위에서 최솟값 $\mu > 0$을 갖는다. $\rho = \mu/2$로 둔다. 어느 경우이든
$$
K_\rho = \{y \in \mathbb{R}^2 : \operatorname{dist}(y, K) \le \rho\}
$$
는 $U$의 부분집합이다. 실제로 $U \ne \mathbb{R}^2$이고 $y \in K_\rho$이면 $\lVert x - y \rVert < \mu$인 $x \in K$가 있고 $\mu \le \operatorname{dist}(x, \mathbb{R}^2 - U)$이므로 $y \in U$이다. $K_\rho$는 닫힌집합이고 유계이므로 콤팩트이다. $S$를 $K_\rho$ 위의 $|D|$의 최댓값이라 하자. 수 $C$, $k$, $\Lambda$, $\rho$, $S$, $B$는 아래의 $\varepsilon$과 $n$에 무관하다.

실수 $\varepsilon > 0$을 잡는다. [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (2)에 의해 실수 $\delta > 0$이 있어, $\lVert y - y' \rVert < \delta$인 $K_\rho$의 모든 점 $y$, $y'$에서 $\lVert F(y) - F(y') \rVert \le \varepsilon$이다. 이제 $n$을 $5h \le \rho$이고 $5h < \delta$일 만큼 크게 잡는다.

*둘째 단계: 꺾은선.* $x \in \mathbb{R}^2$에 대하여
$$
v(x) = \Bigl( h\Bigl\lfloor \frac{x_1}{h} \Bigr\rfloor,\ h\Bigl\lfloor \frac{x_2}{h} \Bigr\rfloor \Bigr)
$$
로 둔다. $x$와 $v(x)$의 좌표의 차는 $0$ 이상 $h$ 미만이므로([[floor-function|바닥 함수]]의 (1)) $\lVert x - v(x) \rVert \le \sqrt{2}\,h$이다. $1 \le i \le m$인 $i$를 잡고, $\Gamma_i$의 곡선들의 조각을 차례로 늘어놓은 곡선열을 $(\beta_1, \dots, \beta_r)$, $\beta_l$의 시작점을 $x_{l-1}$, 끝점을 $x_l$이라 하자. $x_0 = x_r$이다. $v_l = v(x_l)$로 쓴다. $\lVert x_l - x_{l-1} \rVert \le h$이므로 $x_{l-1}/h$와 $x_l/h$의 같은 자리의 좌표의 차는 $1$ 이하이고, 실수 $a \le b \le a + 1$이면 $\lfloor a \rfloor \le \lfloor b \rfloor \le \lfloor a \rfloor + 1$이므로([[floor-function|바닥 함수]]의 (2)) $v_{l-1}$과 $v_l$의 같은 자리의 좌표의 차는 $-h$, $0$, $h$ 가운데 하나이다. $v_l$의 첫째 좌표와 $v_{l-1}$의 둘째 좌표를 갖는 점을 $u_l$이라 하고,
$$
v_0,\ u_1,\ v_1,\ u_2,\ v_2,\ \dots,\ u_r,\ v_r
$$
을 차례로 잇는 꺾은선을 $\Delta_i$라 하자. $v_0 = v_r$이므로 $\Delta_i$는 선분 곡선 $2r$개로 된 닫힌 곡선열이다. $l$마다 두 선분 곡선이 있고, 앞의 것은 가로로 $h$만큼 가거나 상수 곡선이며, 뒤의 것은 세로로 $h$만큼 가거나 상수 곡선이다. $\boldsymbol{\Delta} = (\Delta_1, \dots, \Delta_m)$으로 둔다.

$l$번째 두 선분 곡선의 점 $y$는 좌표마다 $v_{l-1}$과 $v_l$의 좌표 사이에 있으므로 $\lVert y - v_l \rVert \le \sqrt{2}\,h$이고
$$
\lVert y - x_l \rVert \le 2\sqrt{2}\,h < 3h
$$
이다. 특히 $\boldsymbol{\Delta}$의 상의 모든 점은 $\mathcal{G}$의 어떤 점에서 $3h$ 미만의 거리에 있어 $K_\rho \subseteq U$에 든다.

(멀리서의 감는 수) $a \in \mathbb{R}^2$이고 $\operatorname{dist}(a, \mathcal{G}) \ge 4h$이면 $a$는 $\boldsymbol{\Delta}$의 상에 들지 않고 $W(\boldsymbol{\Delta}, a) = W(\boldsymbol{\Gamma}, a)$이다. 실제로 감는 수 (1)의 (iii)에 의해 $\varpi \circ \Gamma_i$ 대신 조각으로 쪼갠 경로열을 써도 감는 수가 같다. [[homotopy-invariance-of-path-integrals|경로 적분의 호모토피 불변성]]의 뜻으로 그 경로열을 이어 매긴 연속 경로 $\eta$를 시각 $l/r$($0 \le l \le r$)로 잡고, $\varpi \circ \Delta_i$를 이어 매긴 연속 경로 $\theta$를 시각 $l/(2r)$($0 \le l \le 2r$)로 잡는다. $\frac{l-1}{r} \le t \le \frac{l}{r}$이면 $\eta(t)$는 $\varpi \circ \beta_l$의 점이고 $\theta(t)$는 $l$번째 두 선분의 점이므로
$$
\begin{aligned}
|\theta(t) - \eta(t)| &\le 2\sqrt{2}\,h + h \\
&< 4h \le |\eta(t) - \varpi(a)|
\end{aligned}
$$
이다. [[dog-on-a-leash|목줄 보조정리]]의 (2)에 의해 $W(\theta, \varpi(a)) = W(\eta, \varpi(a))$이고, $i$에 대하여 더한다.

*셋째 단계: 두 선적분의 차.* 위의 $i$와 $l$에서 $d_l = x_l - v_l$로 쓰면 $\lVert d_l \rVert \le \sqrt{2}\,h$이고 $d_0 = d_r$이다. 값이 $F(x_l)$인 상수 벡터장을 어떤 곡선열을 따라 선적분한 값은 $F(x_l)$과 (끝점) $-$ (시작점)의 내적이다. $y$에서의 값이 $\langle F(x_l), y \rangle$인 함수가 이 상수 벡터장의 퍼텐셜이기 때문이다([[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (2)). $\beta_l$의 점과 $x_l$의 거리는 $h$ 이하이고 $\beta_l$의 길이는 $h$ 이하이다. $l$번째 두 선분의 점과 $x_l$의 거리는 $3h$ 미만이고 두 선분의 길이의 합은 $2h$ 이하이다. 이 점들은 모두 $K_\rho$에 들므로 [[properties-of-line-integrals|선적분의 성질]]의 (1)과 (7)에 의해
$$
\begin{aligned}
&\left| \int_{\beta_l} F - \langle F(x_l), x_l - x_{l-1} \rangle \right| \le \varepsilon h, \\
&\left| \int_{(\sigma_{v_{l-1},u_l},\,\sigma_{u_l,v_l})} F \right. \\
&\qquad \left. {} - \langle F(x_l), v_l - v_{l-1} \rangle \right| \le 2\varepsilon h
\end{aligned}
$$
이다. 두 내적의 차는 $\langle F(x_l), d_l - d_{l-1} \rangle$이다. $x_0 = x_r$이고 $d_0 = d_r$이므로 $\sum_{l=1}^{r} \langle F(x_l), d_l \rangle = \sum_{l=1}^{r} \langle F(x_{l-1}), d_{l-1} \rangle$이고, 따라서
$$
\begin{aligned}
&\left| \sum_{l=1}^{r} \langle F(x_l), d_l - d_{l-1} \rangle \right| \\
&\; = \left| \sum_{l=1}^{r} \langle F(x_{l-1}) - F(x_l), d_{l-1} \rangle \right| \\
&\; \le r\,\varepsilon\,\sqrt{2}\,h \le 2r\varepsilon h
\end{aligned}
$$
이다([[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)). [[properties-of-line-integrals|선적분의 성질]]의 (3), (4)에 의해 $\int_{\Gamma_i} F$는 조각들을 따른 선적분의 합이므로 $\left| \int_{\Gamma_i} F - \int_{\Delta_i} F \right| \le 5r\varepsilon h$이다. $r$를 모든 $i$에 대하여 더하면 $N$이므로
$$
\left| \int_{\boldsymbol{\Gamma}} F - \int_{\boldsymbol{\Delta}} F \right| \le 5\varepsilon N h = 5\Lambda\varepsilon
$$
이다.

*넷째 단계: 칸과 변.* 정수 $p$, $q$에 대하여 $(ph, qh)$와 $((p+1)h, (q+1)h)$가 정하는 닫힌 상자를 칸 $E_{p,q}$, 그 가운데 점을 $c_{p,q}$라 하자. 정수 $M \ge 5$를 $K$의 모든 점의 노름이 $(M - 4)h$ 이하이도록 잡고, $I = \{-M, \dots, M-1\}$, $I^+ = \{-M, \dots, M\}$으로 둔다. $\boldsymbol{\Delta}$의 상의 모든 점의 노름은 둘째 단계에 의해 $(M - 1)h$ 미만이다. $\boldsymbol{\Delta}$의 상의 점은 적어도 한 좌표가 $h$의 정수배이므로 $c_{p,q}$도 칸의 내부의 점도 $\boldsymbol{\Delta}$의 상에 들지 않는다. $W_{p,q} = W(\boldsymbol{\Delta}, c_{p,q})$로 쓴다. $p \notin I$이거나 $q \notin I$이면 $\lVert c_{p,q} \rVert > Mh$이므로 감는 수 (2)의 (ii)에 의해 $W_{p,q} = 0$이다.

$(ph, qh)$에서 $((p+1)h, qh)$로 가는 선분 곡선을 가로 변 $\sigma_{p,q}$, $(ph, qh)$에서 $(ph, (q+1)h)$로 가는 선분 곡선을 세로 변 $\tau_{p,q}$라 하자. $\boldsymbol{\Delta}$의 상수 곡선이 아닌 선분 곡선은 모두 가로 변이거나 세로 변이거나 그것을 뒤집은 곡선이다. 그 가운데 $\sigma_{p,q}$인 것의 개수에서 뒤집은 $\sigma_{p,q}$인 것의 개수를 뺀 정수를 $X_{p,q}$, $\tau_{p,q}$에 대하여 같은 방법으로 정한 정수를 $Y_{p,q}$라 하자. 다음을 보인다.
$$
\begin{aligned}
X_{p,q} &= W_{p,q} - W_{p,q-1}, \\
Y_{p,q} &= W_{p-1,q} - W_{p,q}
\end{aligned}
$$
$i$마다 $\Delta_i$의 몫을 보이고 더하면 된다. $\theta$를 둘째 단계의 $\varpi \circ \Delta_i$를 이어 매긴 연속 경로, $c$를 $\varpi$로 옮긴 $\sigma_{p,q}$의 가운데 점이라 하자. $c$를 지나는 선분 곡선은 $\sigma_{p,q}$이거나 그것을 뒤집은 것뿐이고, 그런 선분마다 $\theta$는 그 시간 구간의 안쪽의 한 시각에만 $c$를 지난다. 따라서 $\theta(t) = c$인 $t$의 집합은 $(0, 1)$의 유한 부분집합이다. 그런 시각 $t_0$의 가까이에서 $\operatorname{Re}(\theta(t) - c)$는 $\sigma_{p,q}$이면 $t - t_0$의 양수배이고 뒤집은 것이면 음수배이므로 부호의 변화는 각각 $1$, $-1$이다. [[winding-number-and-ray-crossings|반직선을 건너는 횟수와 감는 수]]의 (2)의 (i)를 $u = 1$에 쓰면, 작은 모든 $s > 0$에서 $W(\theta, c + is) - W(\theta, c - is)$는 $\Delta_i$에서 센 $X_{p,q}$의 몫과 같다. $s < h$이면 $c + is$는 $E_{p,q}$의 내부, $c - is$는 $E_{p,q-1}$의 내부의 점을 $\varpi$로 옮긴 것이다. 칸의 내부는 볼록집합이라 연결이고 $\Delta_i$의 상과 만나지 않으므로 감는 수 (2)의 (i)에 의해 두 감는 수는 $c_{p,q}$와 $c_{p,q-1}$에서의 감는 수와 같다. 이것이 첫 식이다. 세로 변에서는 $c$를 $\tau_{p,q}$의 가운데 점으로 하고 $u = i$에 같은 번호를 쓴다. 이때 $\operatorname{Re}\bigl((\theta(t) - c)\,\overline{i}\bigr) = \operatorname{Im}(\theta(t) - c)$이고 $c + isu = c - s$는 왼쪽 칸 $E_{p-1,q}$, $c - isu = c + s$는 오른쪽 칸 $E_{p,q}$의 쪽이므로 둘째 식을 얻는다.

*다섯째 단계: 칸의 등식.* $\sigma_{p,q}$가 $U$ 안의 곡선이면 $a_{p,q} = \int_{\sigma_{p,q}} P\,dx$, 아니면 $a_{p,q} = 0$으로 두고, $\tau_{p,q}$가 $U$ 안의 곡선이면 $b_{p,q} = \int_{\tau_{p,q}} Q\,dy$, 아니면 $b_{p,q} = 0$으로 둔다. $\boldsymbol{\Delta}$의 상은 $U$의 부분집합이므로 $\boldsymbol{\Delta}$가 지나는 변은 모두 $U$ 안에 있다. 가로 변을 따른 $Q\,dy$의 적분과 세로 변을 따른 $P\,dx$의 적분, 상수 곡선을 따른 적분은 $0$이고 뒤집은 곡선은 부호를 바꾼다([[vector-field-and-line-integral|벡터장의 선적분]]의 (3)의 (ii), [[properties-of-line-integrals|선적분의 성질]]의 (5), (6)). $\boldsymbol{\Delta}$가 지나는 변의 꼭짓점의 좌표는 절댓값이 $Mh$보다 작으므로
$$
\begin{aligned}
&\int_{\boldsymbol{\Delta}} F = \sum_{p \in I} \sum_{q \in I^+} X_{p,q}\,a_{p,q} \\
&\qquad + \sum_{q \in I} \sum_{p \in I^+} Y_{p,q}\,b_{p,q}
\end{aligned}
$$
이다. 넷째 단계의 식을 넣는다. $W_{p,M} = W_{p,-M-1} = 0$이고 $W_{M,q} = W_{-M-1,q} = 0$이므로 합의 첨자를 하나 옮겨 정리하면
$$
\begin{aligned}
&\int_{\boldsymbol{\Delta}} F = \sum_{(p,q) \in I \times I} W_{p,q}\,e_{p,q}, \\
&e_{p,q} = a_{p,q} + b_{p+1,q} \\
&\qquad\quad - a_{p,q+1} - b_{p,q}
\end{aligned}
$$
이다.

$W_{p,q} \ne 0$이면 $E_{p,q} \subseteq K_\rho$임을 보이자. $\operatorname{dist}(c_{p,q}, \mathcal{G}) \ge 4h$이면 둘째 단계에 의해 $w(c_{p,q}) = W_{p,q} \ne 0$이므로 $c_{p,q} \in K$이다. 아니면 $\operatorname{dist}(c_{p,q}, \mathcal{G}) < 4h$이다. 어느 경우이든 $\operatorname{dist}(c_{p,q}, K) < 4h$이고, 칸의 점과 $c_{p,q}$의 거리는 $h/\sqrt{2} < h$ 이하이므로 칸의 모든 점과 $K$의 거리는 $5h \le \rho$ 미만이다. 그러므로 $W_{p,q} \ne 0$이면 $E_{p,q} \subseteq U$이고, $e_{p,q}$는 칸의 둘레 꺾은선을 따른 $P\,dx + Q\,dy$의 적분이다. [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8)과 [[green-theorem|그린 정리]]의 (1), [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (2)에 의해
$$
e_{p,q} = \int_{E_{p,q}} D
$$
이다. 곧 $\int_{\boldsymbol{\Delta}} F$는 $W_{p,q} \ne 0$인 $(p, q) \in I \times I$에 대한 $W_{p,q}\int_{E_{p,q}} D$의 합이다.

*여섯째 단계: 감는 수의 제곱의 합.* 정수 $q$에 대하여 $\boldsymbol{\Delta}$의 선분 곡선 가운데 $\tau_{p,q}$이거나 그것을 뒤집은 것인 것($p$는 아무 정수)의 개수를 $V_q$, 정수 $p$에 대하여 $\sigma_{p,q}$이거나 그것을 뒤집은 것인 것($q$는 아무 정수)의 개수를 $H_p$라 하자. $(p, q) \in I \times I$이면 넷째 단계의 둘째 식을 더해
$$
\begin{aligned}
\sum_{p'=-M}^{p} Y_{p',q} &= W_{-M-1,q} - W_{p,q} \\
&= -W_{p,q}, \\
\sum_{p'=p+1}^{M} Y_{p',q} &= W_{p,q} - W_{M,q} \\
&= W_{p,q}
\end{aligned}
$$
를 얻는다. $|Y_{p',q}|$는 $\boldsymbol{\Delta}$가 변 $\tau_{p',q}$를 어느 방향으로든 지나는 선분 곡선의 개수 이하이다. 첫 합은 $p' \le p$인 변만, 둘째 합은 $p' > p$인 변만 세므로 겹쳐 세는 변이 없고, 두 식의 절댓값을 더하면 $2|W_{p,q}| \le V_q$이다. 첫째 식을 $q$에 대하여 더하면 같은 방법으로
$$
\begin{aligned}
\sum_{q'=-M}^{q} X_{p,q'} &= W_{p,q}, \\
\sum_{q'=q+1}^{M} X_{p,q'} &= -W_{p,q}
\end{aligned}
$$
이고 $2|W_{p,q}| \le H_p$이다. 둘을 곱하면 $4W_{p,q}^2 \le V_q H_p$이다. 조각마다 $\boldsymbol{\Delta}$의 가로 선분은 많아야 하나, 세로 선분도 많아야 하나이므로 $\sum_{q \in I} V_q \le N$이고 $\sum_{p \in I} H_p \le N$이다. 따라서
$$
\begin{aligned}
&\sum_{(p,q) \in I \times I} W_{p,q}^2 \\
&\quad \le \frac{1}{4} \Bigl( \sum_{p \in I} H_p \Bigr) \Bigl( \sum_{q \in I} V_q \Bigr) \\
&\quad \le \frac{N^2}{4}
\end{aligned}
$$
이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii)와 (8)).

*일곱째 단계: $G$의 적분과 비교.* $R = \{x \in \mathbb{R}^2 : |x_1| \le Mh,\ |x_2| \le Mh\}$로 두면 $R$는 $K$를 품는다. $R$의 $2M$등분 균등 분할([[partition-of-a-box|상자의 분할]])의 작은 상자는 $(p, q) \in I \times I$인 칸 $E_{p,q}$이므로 [[integral-over-subboxes|작은 상자 위의 적분과 더하기]]의 (5)에 의해 $\int_R G = \sum_{(p,q) \in I \times I} \int_{E_{p,q}} G$이다. $\operatorname{dist}(c_{p,q}, \mathcal{G}) < 4h$인 $(p, q) \in I \times I$를 *가까운 칸*, 나머지를 *먼 칸*이라 하고 가까운 칸 전체의 집합을 $\mathcal{N}$이라 하자.

먼 칸에서는 두 몫이 같다. 칸의 점과 $c_{p,q}$의 거리는 $h$ 미만이므로 칸은 $\mathcal{G}$와 만나지 않는다. 칸은 [[convex-set|볼록집합]]이라 [[connected-space|연결공간]]의 뜻으로 연결이므로 감는 수 (2)의 (i)에 의해 $w$는 칸에서 일정하고, 그 값은 둘째 단계에 의해 $W_{p,q}$이다. $W_{p,q} \ne 0$이면 칸은 $U$에 포함되고 그 위에서 $G = W_{p,q}D$이므로 $\int_{E_{p,q}} G = W_{p,q}\int_{E_{p,q}} D$이다. $W_{p,q} = 0$이면 칸 위에서 $G = 0$이고 두 몫은 모두 $0$이다.

가까운 칸의 수를 센다. $(p, q) \in \mathcal{N}$이면 $\lVert c_{p,q} - z \rVert < 4h$인 $z \in \mathcal{G}$가 있고, $z$를 지나는 조각의 끝점 $x$는 $\lVert z - x \rVert \le h$이므로 $\lVert c_{p,q} - x \rVert < 5h$이다. 점 $x$ 하나에 대하여 $|(p + \frac{1}{2})h - x_1| < 5h$인 정수 $p$는 길이 $10$인 열린구간에 들어 많아야 $10$개이고 $q$도 그렇다. 조각의 끝점은 많아야 $N$개이므로 $|\mathcal{N}| \le 100N$이고, 가까운 칸의 부피의 합은 $100Nh^2 = 100\Lambda h$ 이하이다.

모든 점에서 $|G| \le BS$이므로([[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (3)) 가까운 칸 위의 $G$의 적분의 합의 절댓값은 $100\Lambda BSh$ 이하이다. $W_{p,q} \ne 0$인 가까운 칸은 $K_\rho$에 포함되므로 $\left| W_{p,q}\int_{E_{p,q}} D \right| \le |W_{p,q}|\,Sh^2$이다. 코시–슈바르츠 부등식([[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4))과 여섯째 단계에 의해
$$
\begin{aligned}
\sum_{(p,q) \in \mathcal{N}} |W_{p,q}| &\le \sqrt{|\mathcal{N}|}\,\sqrt{\frac{N^2}{4}} \\
&\le 5N\sqrt{N}
\end{aligned}
$$
이다. $N = \Lambda/h$이므로 이 몫의 합의 절댓값은 $5SN\sqrt{N}\,h^2 = 5S\Lambda\sqrt{\Lambda h}$ 이하이다. 따라서
$$
\begin{aligned}
&\left| \int_{\boldsymbol{\Delta}} F - \int_R G \right| \\
&\quad \le 100\Lambda BSh + 5S\Lambda\sqrt{\Lambda h}
\end{aligned}
$$
이다.

*마무리.* 셋째 단계와 일곱째 단계를 합치면
$$
\begin{aligned}
&\left| \int_{\boldsymbol{\Gamma}} F - \int_R G \right| \\
&\quad \le 5\Lambda\varepsilon + 100\Lambda BSh \\
&\qquad + 5S\Lambda\sqrt{\Lambda h}
\end{aligned}
$$
이다. (1)에 의해 $\int_R G$는 $R$에 따르지 않으므로 왼쪽은 $n$과 $\varepsilon$에 무관한 수이다. $\varepsilon$을 고정하고 $n$을 크게 하면 $h = C/n$이 얼마든지 작아지므로 왼쪽은 $5\Lambda\varepsilon$ 이하이고, $\varepsilon > 0$은 아무 수이므로 왼쪽은 $0$이다. (2)가 증명되었다.

**(3)의 증명.** $P$, $Q$가 $\mathbb{R}^2$ 전체에서 정의된 함수일 때에는 두 가정 가운데 첫째가 저절로 성립한다. $U = \mathbb{R}^2$로 두고 (2)를 $P(x, y) = -y/2$, $Q(x, y) = x/2$에 쓰면 $\partial_1 Q - \partial_2 P = \frac{1}{2} + \frac{1}{2} = 1$이므로 $G = w$이고 첫 등식을 얻는다. $P = 0$, $Q(x, y) = x$에 쓰면 $\partial_1 Q - \partial_2 P = 1$이므로 다시 $G = w$이고 둘째 등식을 얻는다.
:::

## 예시와 반례

:::example[두 번 감긴 부분이 있는 꺾은선의 넓이]
$(1, -1)$, $(1, 1)$, $(-1, 1)$, $(-1, -2)$, $(2, -2)$, $(2, 2)$, $(-2, 2)$, $(-2, -1)$, $(1, -1)$을 차례로 잇는 닫힌 꺾은선을 $\Gamma$라 합시다. 점 $p$를 상 밖에서 잡고 $p$에서 오른쪽으로 나가는 반직선을 [[winding-number-and-ray-crossings|반직선을 건너는 횟수와 감는 수]]의 (1)로 세면(반직선이 꼭짓점이나 가로 선분을 지나지 않게 잡고, 그 밖의 점은 같은 조각의 점으로 옮겨 셉니다), 안쪽 정사각형 $\{|x| < 1,\ |y| < 1\}$에서 감는 수는 $2$입니다. 큰 정사각형 $\{|x| < 2,\ |y| < 2\}$의 나머지에서는 왼쪽 아래의 $\{-2 < x < -1,\ -2 < y < -1\}$에서만 $0$이고, 그 밖에서는 $1$입니다. 감는 수로 무게를 매긴 넓이는
$$
2 \cdot 4 + 1 \cdot (16 - 4 - 1) = 19
$$
입니다.

(3)의 왼쪽을 선적분으로도 계산해 봅시다. $x\,dy$의 적분은 세로 선분에서만 생기고, 세로 선분마다 $x$ 좌표에 $y$의 변화를 곱한 값입니다. 네 세로 선분은 $x = 1$에서 $2$, $x = -1$에서 $-3$, $x = 2$에서 $4$, $x = -2$에서 $-3$만큼 움직이므로
$$
\begin{aligned}
&1 \cdot 2 + (-1)(-3) \\
&\quad + 2 \cdot 4 + (-2)(-3) = 19
\end{aligned}
$$
로 같습니다.
:::

:::example[두 부분을 반대로 도는 8자 꼴 꺾은선]
$(-1, -1)$, $(1, 1)$, $(1, -1)$, $(-1, 1)$, $(-1, -1)$을 차례로 잇는 닫힌 꺾은선은 원점을 두 번 지납니다. 오른쪽 삼각형 $\{|y| < x < 1\}$에서는 감는 수가 $-1$, 왼쪽 삼각형 $\{|y| < -x < 1\}$에서는 $1$이고, 그 밖에서는 $0$입니다. 두 삼각형의 넓이는 모두 $1$이므로 감는 수로 무게를 매긴 넓이는 $-1 + 1 = 0$입니다. 그림이 두르는 넓이는 $2$인데 (3)의 값은 $0$입니다.

그래도 다른 벡터장의 선적분은 $0$이 아닐 수 있습니다. $P = 0$, $Q(x, y) = x^2$이면 $\partial_1 Q - \partial_2 P = 2x$이고, 오른쪽 삼각형에서 $2x$의 적분은 $\int_0^1 2x \cdot 2x\,dx = \frac{4}{3}$, 왼쪽에서는 $-\frac{4}{3}$입니다. (2)의 오른쪽은 $(-1) \cdot \frac{4}{3} + 1 \cdot \bigl(-\frac{4}{3}\bigr) = -\frac{8}{3}$입니다. 직접 계산해도 네 선분의 몫은 차례로 $\frac{2}{3}$, $-2$, $\frac{2}{3}$, $-2$이고 합은 $-\frac{8}{3}$입니다.
:::

:::example[반대로 도는 두 정사각형 사이]
정의역에 구멍이 있어도 됩니다. $U = \mathbb{R}^2 - \{(0, 0)\}$이라 하고, $\Gamma_1$을 $(-2, -2)$, $(2, -2)$, $(2, 2)$, $(-2, 2)$, $(-2, -2)$를 차례로 잇는 꺾은선, $\Gamma_2$를 $(-1, -1)$, $(-1, 1)$, $(1, 1)$, $(1, -1)$, $(-1, -1)$을 차례로 잇는 꺾은선이라 합시다. 원점 둘레의 감는 수는 $1$과 $-1$이므로 $\boldsymbol{\Gamma} = (\Gamma_1, \Gamma_2)$의 감는 수는 $0$이고 가정이 성립합니다. 감는 수는 두 정사각형 사이에서 $1$, 상 밖의 다른 점에서 $0$입니다. 그래서 $U$에서 연속미분가능한 모든 $P$, $Q$에서, 바깥 둘레와 거꾸로 돈 안쪽 둘레를 따른 선적분의 합은 사이의 영역에서 $\partial_1 Q - \partial_2 P$를 적분한 값입니다.
:::

:::counterexample[정의역의 구멍을 한 번 도는 정사각형 둘레]
$U$ 밖에서 감는 수가 $0$이라는 가정을 빼 봅시다. $U = \mathbb{R}^2 - \{(0, 0)\}$에서 [[vortex-vector-field|회오리 벡터장]]의 성분 $P$, $Q$를 잡으면 그 항목의 (2)에 의해 $U$의 모든 점에서 $\partial_1 Q - \partial_2 P = 0$입니다. $(-1, -1)$, $(1, -1)$, $(1, 1)$, $(-1, 1)$, $(-1, -1)$을 차례로 잇는 꺾은선은 $U$에 들지 않는 원점을 한 번 감습니다. 이때 $G$는 모든 점에서 $0$이지만, 그 항목의 (3)에 의해 이 꺾은선을 따른 선적분은 $4$ 이상입니다. (2)의 등식은 성립하지 않습니다.
:::

:::counterexample[한 점에 모이는 원들을 점점 더 여러 번 도는 곡선]
연속미분가능한 닫힌 곡선 하나로도 감는 수가 유계가 아닐 수 있습니다. 자연수 $j$마다 $r_j = 2^{-j}$로 두고, 구간 $\bigl[\frac{1}{j+1}, \frac{1}{j}\bigr]$에서 $s = j(j+1)\bigl(t - \frac{1}{j+1}\bigr)$, $\varphi = 3s^2 - 2s^3$으로 놓아
$$
\varpi(\gamma(t)) = r_j\bigl(1 - \exp(2\pi i j \varphi)\bigr)
$$
로 정하고 $\gamma(0) = (0, 0)$으로 정합시다. $\gamma : [0, 1] \to \mathbb{R}^2$는 이 구간에서 중심이 $(r_j, 0)$이고 반지름이 $r_j$인 원을 원점에서 출발해 $j$번 돕니다.

$\varphi$는 $s$가 $0$에서 $1$로 갈 때 $0$에서 $1$로 가고 양 끝에서 도함수가 $0$입니다. 그래서 이웃한 구간의 끝에서 $\gamma$의 도함수는 둘 다 $0$으로 이어집니다. $\varphi$를 $s$로 미분한 값은 $\frac{3}{2}$ 이하이므로 $j$번째 구간에서 속력은 $2^{-j} \cdot 2\pi j \cdot \frac{3}{2}\,j(j+1)$ 이하이고, 이것은 $j$가 커질 때 $0$으로 갑니다. 또 그 구간에서 $\lVert \gamma(t) \rVert \le 2r_j$이고 $t \ge \frac{1}{j+1}$이므로 $\lVert \gamma(t) \rVert / t \le 2^{1-j}(j+1)$도 $0$으로 갑니다. 따라서 $\gamma'(0) = (0, 0)$이고 $\gamma$는 연속미분가능합니다.

$2r_{J+1} < x < 2r_J$인 $x$를 잡아 점 $(x, 0)$을 봅시다. $j \le J$인 원들은 이 점을 안에 두고 $j$번씩 돌고, $j > J$인 나머지 부분은 원점에서 원점으로 가는 닫힌 곡선이며 원점과의 거리가 $x$보다 작은 곳에만 머무르므로 이 점을 $0$번 감습니다. 그래서 이 점에서 감는 수는 $1 + 2 + \cdots + J$입니다. 감는 수의 함수 $w$가 유계가 아니므로 $w$는 리만 적분가능하지 않고, (3)의 왼쪽은 이 항목의 적분으로는 뜻이 없습니다.
:::

## 확인 질문

:::check[닫힌 곡선을 한 바퀴 돈 뒤 그대로 되돌아오면 (2)의 양변은 얼마인가?]
둘 다 $0$입니다. 닫힌 곡선열 $\Gamma$와 뒤집은 곡선열 $\Gamma^-$를 이으면 감는 수는 $W(\Gamma, x) - W(\Gamma, x) = 0$이므로 $w = 0$이고 $G = 0$입니다. 선적분도 $\Gamma$를 따른 값과 그 부호를 바꾼 값의 합입니다. $U$ 밖에서 $\Gamma$의 감는 수가 $0$이 아니어도 이은 곡선열에서는 $0$이므로 가정이 성립합니다.
:::

:::check[$U$의 모든 점에서 $\partial_1 Q = \partial_2 P$이면 (2)는 무엇을 말하는가?]
$G = 0$이므로 두 가정을 만족하는 모든 $\boldsymbol{\Gamma}$에서 선적분이 $0$입니다. $U$에 구멍이 있어 퍼텐셜이 없는 벡터장이어도, 구멍을 감지 않는 닫힌 곡선을 따라서는 적분이 $0$이라는 뜻입니다.
:::

:::check[증명에서 가까운 칸의 $W_{p,q}$를 $B$로 어림하지 않은 까닭은 무엇인가?]
$|w| \le B$는 $\boldsymbol{\Gamma}$의 감는 수에 대한 가정이고, $W_{p,q}$는 꺾은선 $\boldsymbol{\Delta}$의 감는 수이기 때문입니다. 두 감는 수가 같다는 것은 $\mathcal{G}$에서 $4h$ 이상 떨어진 점에서만 보였습니다. 가까운 칸에서는 $\boldsymbol{\Delta}$가 같은 변을 여러 번 지날 수 있으므로, 여섯째 단계에서 제곱의 합을 따로 어림합니다.
:::
