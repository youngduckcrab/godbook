---
title: 혼합 편도함수의 대칭
title_en: Symmetry of Mixed Partial Derivatives
aliases: [혼합 편도함수의 순서 교환, 편미분의 순서 바꾸기, 이계 편도함수의 대칭, symmetry of second derivatives, equality of mixed partials]
kind: theorem
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: ℝⁿ 의 열린집합 위의 실숫값 함수 g 와 서로 다른 ℓ, m 에 대하여, 점 p 둘레의 열린 공에서 ∂ℓg, ∂ₘg, ∂ₘ∂ℓg 가 있고 ∂ₘ∂ℓg 가 p 에서 연속이면 ∂ℓ∂ₘg(p) 도 있고 두 혼합 편도함수가 같다. 특히 두 번 연속미분가능한 함수의 혼합 편도함수는 편미분의 순서에 무관하다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, cluster-point, limit-of-a-function, limit-laws-for-functions, limits-of-functions-and-inequalities, derivative, derivative-rules, differentiable-implies-continuous, mean-value-theorem, real-function-space, vector-space, standard-basis, norm-in-inner-product-space, triangle-inequality-for-norm, metric-space, metric-space-examples, open-ball, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, euclidean-metric-on-rn, partial-derivative, second-partial-derivatives, mixed-partials-not-symmetric-example]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, Example 5.3.4, Theorem 5.3.3 과 그 증명, Theorem 5.3.4, trench_real_analysis.tex:22702–22890; 연습문제 5.3.10, 5.3.21, tex:23806–23812, 23942–23986"
    checked: original
    note: "(1)은 출처 Theorem 5.3.3(tex:22774: f, f_x, f_y, f_{xy} 가 (x₀, y₀) 의 근방에서 있고 f_{xy} 가 (x₀, y₀) 에서 연속이면 f_{yx}(x₀, y₀) 가 있고 f_{yx}(x₀, y₀) = f_{xy}(x₀, y₀))를 ℝⁿ 의 두 좌표 방향으로 진술한 것이고, 출처 연습문제 5.3.10(tex:23806)이 바로 이 ℝⁿ 판을 Theorem 5.3.3 으로 증명하라고 한다. 출처의 f_{xy} 는 (f_x)_y 이므로 이 항목의 기호로는 ∂_m∂_ℓ g 에 해당한다. 증명은 출처의 길(두 번의 평균값 정리로 A(h, k) = f_{xy}(x̂, ŷ)hk, 이어 k 에 대한 한 변수 극한)을 따른다. 출처는 마지막에 'Taking the limit as h → 0 yields |f_{yx}(x₀, y₀) − f_{xy}(x₀, y₀)| ≤ ε' 라고 적어 f_{yx}(x₀, y₀) 가 있다는 것을 그 극한을 취하는 데서 먼저 쓰는 것처럼 적는다. 이 항목은 바로 앞의 부등식이 모든 ε 에서 성립한다는 것이 곧 그 차분몫이 수렴한다는 정의라는 것으로 존재를 증명한다. 평균값 정리로 얻는 점 x̂, ŷ 는 부등식에만 쓰고 h, k 의 함수로 쓰지 않는다. 출처 Theorem 5.3.4(tex:22861)는 r계까지 연속인 함수의 편미분의 순서를 진술하고 증명은 연습문제로 둔다. 이 항목의 (2)는 그 r = 2 인 경우이다. 출처 연습문제 5.3.21(tex:23942)은 f_x, f_y 가 그 점에서 미분가능하다는 다른 가정으로 같은 결론을 얻게 한다. 예시 'ℝ³ 의 함수 x₁³x₂² + x₂x₃'는 출처 Example 5.3.3(tex:22679: 3x²y³ + xy 의 두 혼합 편도함수가 모두 18xy² + 1 이다)과 같은 발상이다. 반례 '원점에서 혼합 편도함수가 연속이 아닌 함수'는 출처 Example 5.3.4(tex:22702: 원점에서 f_{xy}(0, 0) = −1, f_{yx}(0, 0) = 1 인 함수)와 같은 결론(원점의 두 혼합 편도함수가 다르다)이고, 출처는 그 예 뒤(tex:22770)에서 다음 정리가 가벼운 조건에서 둘이 같다는 것을 보인다고 적는다."
  - ref: lebl-basic-analysis-2
    loc: "8.6절 Higher order derivatives, Proposition 8.6.2 와 그 증명, 그 뒤 문단 (pp.60–62); 8.6.1소절 연습문제 8.6.1, 8.6.2 (p.62)"
    checked: original
    note: "출처 Proposition 8.6.2(p.60)는 C² 함수 f : U → ℝ 에서 ∂²f/∂x_m∂x_ℓ = ∂²f/∂x_ℓ∂x_m 이라고 진술하고, 증명 뒤(p.62)에서 관련된 두 이계 편도함수만 연속이면 된다고 적는다. 출처의 증명(p.61)은 0 < s₀ ≤ s, 0 < t₀ ≤ t 이면 p + s₀e_ℓ + t₀e_m ∈ U 가 되는 s, t 를 잡는다고 적은 뒤 그 조건 밖의 점 p + se_ℓ, p + te_m 도 쓰고, 평균값 정리로 얻은 (s₀, t₀) 가 (s, t) 가 (0, 0) 으로 갈 때 (0, 0) 으로 간다며 g(s, t) 의 두 변수 극한을 쓴다. 이 항목은 두 변수 극한을 쓰지 않는 출처 Trench 의 길을 따르고, 가정도 한쪽 혼합 편도함수의 연속으로 약하다. (2)가 출처 Proposition 8.6.2 와 같은 결론이고, 반례에 쓴 함수는 출처 연습문제 8.6.2(p.62)와 같은 발상이다. 증명의 A(h, k)/(hk) 는 출처 증명의 g(s, t) 와 같은 수이고, 출처 연습문제 8.6.1(p.62: Proposition 8.6.2 의 증명으로 f 의 값만으로 된 식 가운데 극한이 이계 편도함수인 것을 찾아라)이 찾으라는 식과 같은 발상이다. 두 출처는 이 정리에 사람 이름을 붙이지 않는다(Lebl II 와 Trench 에서 'Clairaut' 0건, 'Schwarz' 는 모두 부등식의 이름(Lebl II 의 Cauchy–Schwarz inequality, Trench 의 Schwarz's inequality), Lebl II 에서 'mixed' 0건)."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(반례의 두 혼합 편도함수 값 0, 1 을 손으로 다시 계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, $\mathbb{R}$에는 보통 거리를, $\mathbb{R}^n$의 부분집합에는 부분공간 거리([[metric-space-examples]]의 (1), (3))를 준다. 열린집합은 [[open-set-in-metric-space]]의 것이고, 열린 공 $B(p, r)$는 [[open-ball]]의 것이며, $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다. 편도함수 $\partial_j g$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 이계 편도함수 $\partial_m \partial_\ell g$와 "두 번 연속미분가능"은 [[second-partial-derivatives|이계 편도함수]]의 것이며, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고 $g : U \to \mathbb{R}$는 함수이다.

1. (한쪽 혼합 편도함수의 연속) $\ell, m \in \{1, \dots, n\}$이고 $\ell \ne m$이라 하자. $p \in U$이고 실수 $r > 0$이 $B(p, r) \subseteq U$를 만족한다고 하자. $B(p, r)$의 모든 점에서 $\partial_\ell g$, $\partial_m g$, $\partial_m \partial_\ell g$가 있고, 함수 $\partial_m \partial_\ell g : B(p, r) \to \mathbb{R}$가 $p$에서 연속이면, $\partial_\ell \partial_m g(p)$가 있고
   $$
   \partial_\ell \partial_m g(p) = \partial_m \partial_\ell g(p)
   $$
   이다.
2. (두 번 연속미분가능한 함수) $g$가 $U$ 위에서 두 번 연속미분가능하면, 모든 $\ell, m \in \{1, \dots, n\}$과 모든 $x \in U$에서 $\partial_m \partial_\ell g(x) = \partial_\ell \partial_m g(x)$이다.
:::

:::english
$n$ is a natural number; $\mathbb{R}^n$ carries the euclidean metric, $\mathbb{R}$ the standard metric, and subsets of $\mathbb{R}^n$ the subspace metric ((1), (3) of the entry on examples of metric spaces). Open sets are as in the entry on open sets in metric spaces, open balls $B(p, r)$ as in the entry on open balls, and $e_1, \dots, e_n$ is the standard basis. Partial derivatives $\partial_j g$ are as in the entry on partial derivatives and directional derivatives, second-order partial derivatives $\partial_m \partial_\ell g$ and "twice continuously differentiable" are as in the entry on second-order partial derivatives, and continuity is as in the entry on continuous maps between topological spaces. Below, $U$ is an open subset of $\mathbb{R}^n$ and $g : U \to \mathbb{R}$ is a function.

1. (Continuity of one mixed partial derivative) Let $\ell, m \in \{1, \dots, n\}$ with $\ell \ne m$. Let $p \in U$ and let a real number $r > 0$ satisfy $B(p, r) \subseteq U$. If $\partial_\ell g$, $\partial_m g$ and $\partial_m \partial_\ell g$ exist at every point of $B(p, r)$ and the function $\partial_m \partial_\ell g : B(p, r) \to \mathbb{R}$ is continuous at $p$, then $\partial_\ell \partial_m g(p)$ exists and
   $$
   \partial_\ell \partial_m g(p) = \partial_m \partial_\ell g(p).
   $$
2. (Twice continuously differentiable functions) If $g$ is twice continuously differentiable on $U$, then $\partial_m \partial_\ell g(x) = \partial_\ell \partial_m g(x)$ for all $\ell, m \in \{1, \dots, n\}$ and all $x \in U$.
:::

## 직관

$p$ 둘레의 작은 직사각형의 네 꼭짓점에서 $g$의 값을 더하고 빼서 만든 수
$$
\begin{aligned}
A(h, k) &= g(p + he_\ell + ke_m) \\
&\quad - g(p + he_\ell) \\
&\quad - g(p + ke_m) + g(p)
\end{aligned}
$$
가 열쇠입니다. 이 식은 $\ell$ 방향의 차를 먼저 잡고 그것의 $m$ 방향의 차를 보는 것으로 읽을 수도 있고, 순서를 바꾸어 읽을 수도 있습니다. 앞의 읽기에 평균값 정리를 두 번 쓰면 $A(h, k)$는 직사각형 안의 한 점에서의 $\partial_m \partial_\ell g$에 $hk$를 곱한 것이 되고, $\partial_m \partial_\ell g$가 $p$에서 연속이므로 $A(h, k)/(hk)$는 $\partial_m \partial_\ell g(p)$에 가깝습니다. 뒤의 읽기로 $k$만 $0$으로 보내면 $A(h, k)/(hk)$는 $\partial_m g$의 $\ell$ 방향의 차분몫이 됩니다. 두 읽기를 맞추면 그 차분몫이 $\partial_m \partial_\ell g(p)$에 가까워진다는 것, 곧 $\partial_\ell \partial_m g(p)$가 있고 같은 값이라는 것이 나옵니다.

가정에서 연속을 요구하는 것은 $\partial_m \partial_\ell g$ 하나뿐이고 $\partial_\ell \partial_m g$는 있다고 가정하지도 않습니다. 그것이 있다는 것까지 결론입니다. 연속 가정은 평균값 정리로 얻은, 어디인지 모르는 점에서의 값을 $p$에서의 값으로 바꾸는 단 한 곳에서 쓰입니다. 이 가정이 없으면 결론이 깨질 수 있다는 것은 아래 반례가 보여 줍니다.

## 증명

:::idea
$A(h, k)$를 $\ell$ 방향으로 먼저, 다음에 $m$ 방향으로 평균값 정리를 써서 $hk\,\partial_m \partial_\ell g(\text{어떤 점})$으로 쓰고, 연속으로 $\partial_m \partial_\ell g(p)$와 $\varepsilon$ 안으로 누른다. 이어서 $h$를 고정하고 $k$에 대한 한 변수 극한을 취하면 $\partial_m g$의 $\ell$ 방향의 차분몫이 같은 범위에 든다.
:::

:::hint
$|h|, |k| < \delta$이고 $\delta \le r/2$이면 $\lVert he_\ell + ke_m \rVert \le |h| + |k| < r$이므로 직사각형의 점은 모두 $B(p, r)$에 듭니다.
:::

:::hint
$h$를 고정하면 $A(h, k)/k$는 $q = p + he_\ell$에서의 $\partial_m g$의 차분몫과 $p$에서의 그것의 차입니다. 극한과 부등식의 관계로 "$< \varepsilon$"이 "$\le \varepsilon$"이 됩니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals]]의 번호, "절댓값 (n)"은 [[absolute-value]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|노름]]의 번호, "유클리드 (n)"은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 번호, "편미분 (n)"은 [[partial-derivative|편도함수와 방향 미분계수]]의 번호, "이계 (n)"은 [[second-partial-derivatives|이계 편도함수]]의 번호, "극한 법칙 (n)"은 [[limit-laws-for-functions]]의 번호, "극한과 부등식 (n)"은 [[limits-of-functions-and-inequalities]]의 번호이다. 실수의 계산은 [[real-number-arithmetic]]의 (K…)로 하고, $\mathbb{R}^n$의 덧셈과 스칼라배는 성분마다 하며 [[vector-space|벡터공간]]의 (V1), (V2)를 쓴다.

**(1).** $B = B(p, r)$로 둔다. $B$는 열린집합이다. $y \in B$이면 [[open-ball]]의 (3)에 의해 $B(y, s) \subseteq B$인 $s > 0$이 있기 때문이다. 가정에 의해 $B$의 모든 점에서 $\partial_\ell g$와 $\partial_m g$가 있으므로 함수 $\partial_\ell g, \partial_m g : B \to \mathbb{R}$가 있고, 이계 (1)에 의해 $B$의 점에서의 $\partial_m \partial_\ell g$와 $\partial_\ell \partial_m g$는 이계 편도함수의 정의에서 $V = B$로 두고 계산해도 된다. $L = \partial_m \partial_\ell g(p)$로 둔다.

*점이 공 안에 든다.* 실수 $s$, $t$에 대하여 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)과 노름 (3), (8)에 의해 $\lVert se_\ell + te_m \rVert \le |s| \lVert e_\ell \rVert + |t| \lVert e_m \rVert = |s| + |t|$이고, 유클리드 (2)에 의해 $d(p + se_\ell + te_m, p) = \lVert se_\ell + te_m \rVert$이다. 이것을 (가)라 부른다.

*$\varepsilon$과 $\delta$.* 양의 실수 $\varepsilon$을 잡는다. $\partial_m \partial_\ell g : B \to \mathbb{R}$가 $p$에서 연속이므로 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)에 의해, $y \in B$이고 $d(y, p) < \delta_1$이면 $|\partial_m \partial_\ell g(y) - L| < \varepsilon$인 $\delta_1 > 0$이 있다. $\delta = 2^{-1}\min\{r, \delta_1\}$로 두면 $\delta > 0$이고(절댓값 (10), 순서 (8)) $2\delta \le r$, $2\delta \le \delta_1$이다. $|s| < \delta$이고 $|t| < \delta$이면 (가)와 순서 (2)의 (iv)에 의해 $d(p + se_\ell + te_m, p) < 2\delta$이므로, 점 $p + se_\ell + te_m$은 $B$에 들고 $p$와의 거리가 $\delta_1$보다 작다. 이것을 (나)라 부른다.

*$A(h, k)$를 평균값 정리로 쓰기.* $h$, $k$가 $0 < |h| < \delta$, $0 < |k| < \delta$인 실수라 하자. (나)에 의해 아래의 네 점은 $B$에 든다.
$$
\begin{aligned}
A(h, k) &= g(p + he_\ell + ke_m) \\
&\quad - g(p + he_\ell) \\
&\quad - g(p + ke_m) + g(p)
\end{aligned}
$$
로 둔다. $K$를 $0$과 $h$ 사이의 닫힌구간, 곧 $h > 0$이면 $[0, h]$, $h < 0$이면 $[h, 0]$으로 둔다([[interval]]의 (1)). $\tau \in K$이면 $|\tau| \le |h| < \delta$이다(절댓값 (1), (7)). $K$ 위의 실함수 $\varphi_1(\tau) = g((p + ke_m) + \tau e_\ell)$와 $\varphi_2(\tau) = g(p + \tau e_\ell)$를 생각한다. (나)에 의해 $(p + ke_m) + \tau e_\ell$과 $p + \tau e_\ell$은 $B$에 들고, 그 점들에서 $\partial_\ell g$가 있다. 편미분 (2)를 $a = p + ke_m$, $a = p$와 $w = e_\ell$에 쓰면 $\varphi_1$과 $\varphi_2$는 $K$의 모든 점에서 미분가능하고 $\varphi_1'(\tau) = \partial_\ell g(p + ke_m + \tau e_\ell)$, $\varphi_2'(\tau) = \partial_\ell g(p + \tau e_\ell)$이다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (3)에 의해 $\varphi = \varphi_1 - \varphi_2$도 $K$의 모든 점에서 미분가능하고 $\varphi'(\tau) = \partial_\ell g(p + \tau e_\ell + ke_m) - \partial_\ell g(p + \tau e_\ell)$이다((V1), (V2)). [[differentiable-implies-continuous|미분가능하면 연속]]의 (2)에 의해 $\varphi$는 연속함수이고, [[derivative|미분계수와 도함수]]의 정의에 의해 $K$의 양 끝점을 뺀 열린구간에서 미분가능하다. [[mean-value-theorem|평균값 정리]]에 의해 $0$과 $h$ 사이(끝점 제외)의 실수 $c_1$이 있어 $\varphi(h) - \varphi(0) = \varphi'(c_1)\,h$이다($h < 0$이면 평균값 정리가 주는 $\varphi(0) - \varphi(h) = \varphi'(c_1)(0 - h)$에서 같은 식이 나온다). $\varphi(h) - \varphi(0) = A(h, k)$이므로
$$
\begin{aligned}
A(h, k) &= h\,\bigl(\partial_\ell g(p + c_1 e_\ell + ke_m) \\
&\qquad - \partial_\ell g(p + c_1 e_\ell)\bigr)
\end{aligned}
$$
이다.

이번에는 $K'$을 $0$과 $k$ 사이의 닫힌구간으로 두고 $\psi(\sigma) = \partial_\ell g((p + c_1 e_\ell) + \sigma e_m)$로 정한 $\psi : K' \to \mathbb{R}$를 생각한다. $\sigma \in K'$이면 $|\sigma| \le |k| < \delta$이고 $|c_1| < |h| < \delta$이므로 (나)에 의해 $p + c_1 e_\ell + \sigma e_m$은 $B$에 들고 그 점에서 $\partial_m \partial_\ell g$가 있다. 이계 (2)를 $V = B$, $a = p + c_1 e_\ell$에 쓰면 $\psi$는 $K'$의 모든 점에서 미분가능하고 $\psi'(\sigma) = \partial_m \partial_\ell g(p + c_1 e_\ell + \sigma e_m)$이다. 위와 같이 평균값 정리에 의해 $0$과 $k$ 사이(끝점 제외)의 실수 $c_2$가 있어 $\psi(k) - \psi(0) = \psi'(c_2)\,k$이다. 따라서 $y_{h,k} = p + c_1 e_\ell + c_2 e_m$으로 두면
$$
A(h, k) = hk\,\partial_m \partial_\ell g(y_{h,k})
$$
이다. $|c_1| < \delta$, $|c_2| < \delta$이므로 (나)에 의해 $d(y_{h,k}, p) < \delta_1$이고, $hk \ne 0$이므로(K10)
$$
\left| \frac{A(h, k)}{hk} - L \right| < \varepsilon
$$
이다. 점 $y_{h,k}$는 이 부등식에만 쓴다. 이것을 (다)라 부른다.

*$k$에 대한 극한.* $h$를 $0 < |h| < \delta$인 실수로 고정하고 $q = p + he_\ell$로 둔다. $S = (-\delta, \delta) - \{0\}$으로 두면 [[derivative|미분계수와 도함수]]의 진술에 의해 $0$은 $S$의 집적점이다. $|t| < \delta$이면 (나)에 의해 $q + te_m$과 $p + te_m$은 $B \subseteq U$에 드므로, $\delta$는 $q$와 $p$에서 $e_m$ 방향에 대해 편미분 (1)의 (i)의 조건을 만족한다. $\partial_m g(q)$와 $\partial_m g(p)$가 있으므로 편미분 (1)의 (ii)와 [[derivative|미분계수와 도함수]]의 정의에 의해, $k \in S$에서의 값이 각각
$$
\begin{aligned}
D_q(k) &= \frac{g(q + ke_m) - g(q)}{k}, \\
D_p(k) &= \frac{g(p + ke_m) - g(p)}{k}
\end{aligned}
$$
인 두 실함수 $D_q, D_p : S \to \mathbb{R}$는 $0$에서 각각 $\partial_m g(q)$와 $\partial_m g(p)$로 수렴한다. $k \in S$이면 $A(h, k)/(hk) = h^{-1}(D_q(k) - D_p(k))$이므로((V1), (V2)와 (K1)–(K3), 나눗셈의 정의), 극한 법칙 (4), (6)에 의해 $k$에서 $A(h, k)/(hk)$로 가는 $S$ 위의 함수는 $0$에서
$$
Q(h) = \frac{\partial_m g(p + he_\ell) - \partial_m g(p)}{h}
$$
로 수렴한다. (다)와 절댓값 (8)에 의해 $S$의 모든 $k$에서 $L - \varepsilon < A(h, k)/(hk) < L + \varepsilon$이므로, 극한과 부등식 (3)에 의해 $L - \varepsilon \le Q(h) \le L + \varepsilon$, 곧 절댓값 (8)에 의해 $|Q(h) - L| \le \varepsilon$이다.

*결론.* 지금까지 보인 것은 다음이다: 모든 양의 실수 $\varepsilon$에 대하여 $\delta$가 있어 $0 < |h| < \delta$이면 $|Q(h) - L| \le \varepsilon$이다. 양의 실수 $\eta$가 주어지면 이것을 $\varepsilon = 2^{-1}\eta$에 써서, $0 < |h| < \delta$이면 $|Q(h) - L| \le 2^{-1}\eta < \eta$인 $\delta$를 얻는다(순서 (8)). 이 $\delta$는 $r$ 이하이다. 한편 편미분 (1)의 (i)에 의해 $r$는 $p$에서 $e_\ell$ 방향에 대해 조건을 만족하고, $\beta(h) = \partial_m g(p + he_\ell)$로 정한 $\beta : (-r, r) \to \mathbb{R}$의 $0$에서의 차분몫은 $0 < |h| < r$에서 $Q(h)$이다. 따라서 이 차분몫은 [[limit-of-a-function|함수의 극한]]의 정의에 의해 $0$에서 $L$로 수렴하고, $\beta$는 $0$에서 미분가능하며 $\beta'(0) = L$이다. 편도함수의 정의에 의해 함수 $\partial_m g : B \to \mathbb{R}$는 $p$에서 $\ell$번째 변수에 대하여 편미분가능하고 그 편도함수는 $L$이다. 이계 편도함수의 정의($V = B$)에 의해 $\partial_\ell \partial_m g(p)$가 있고 $\partial_\ell \partial_m g(p) = L = \partial_m \partial_\ell g(p)$이다.

**(2).** $\ell = m$이면 두 변은 같은 것이다. $\ell \ne m$이고 $x \in U$라 하자. $U$가 열린집합이므로 $B(x, r) \subseteq U$인 $r > 0$이 있다. 두 번 연속미분가능의 정의에 의해 $U$의 모든 점, 따라서 $B(x, r)$의 모든 점에서 $\partial_\ell g$, $\partial_m g$, $\partial_m \partial_\ell g$가 있고, 이계 (1)에 의해 $B(x, r)$의 점에서 $\partial_m \partial_\ell g$의 값은 $V = U$로 계산한 값과 같다. $\partial_m \partial_\ell g : U \to \mathbb{R}$가 $x$에서 연속이므로 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)에 의해 모든 $\varepsilon > 0$에 $\delta > 0$이 있어 $y \in U$, $d(y, x) < \delta$이면 $|\partial_m \partial_\ell g(y) - \partial_m \partial_\ell g(x)| < \varepsilon$이고, 같은 $\delta$가 $B(x, r)$의 점 $y$에 대해서도 이 부등식을 준다. 같은 항목의 (1)에 의해 $\partial_m \partial_\ell g : B(x, r) \to \mathbb{R}$는 $x$에서 연속이다. (1)을 $p = x$에 쓰면 결론이 나온다.
:::

## 예시와 반례

:::example[ℝ³ 의 함수 x₁³x₂² + x₂x₃]
$g(x) = x_1^3 x_2^2 + x_2 x_3$로 정한 $g : \mathbb{R}^3 \to \mathbb{R}$에서 $\ell = 1$, $m = 2$를 봅니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)으로 계산하면 모든 점에서 $\partial_1 g(x) = 3x_1^2 x_2^2$, $\partial_2 g(x) = 2x_1^3 x_2 + x_3$이고, 한 번 더 편미분하면 $\partial_2 \partial_1 g(x) = 6x_1^2 x_2$, $\partial_1 \partial_2 g(x) = 6x_1^2 x_2$입니다. $\partial_2 \partial_1 g$는 좌표 함수의 곱의 상수배이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2), (4)의 (i)에 의해 연속이고, (1)이 말하는 대로 두 혼합 편도함수가 모든 점에서 같습니다.
:::

:::counterexample[원점에서 혼합 편도함수가 연속이 아닌 함수]
[[mixed-partials-not-symmetric-example|혼합 편도함수가 다른 예]]의 함수 $g : \mathbb{R}^2 \to \mathbb{R}$에서는 그 (1)에 의해 $\partial_1 g$, $\partial_2 g$가 모든 점에서 있고 (3)에 의해 $\partial_2 \partial_1 g$도 모든 점에서 있지만, (2)에 의해 $\partial_2 \partial_1 g(0) = 0 \ne 1 = \partial_1 \partial_2 g(0)$입니다. (1)의 가정 가운데 빠진 것은 $\partial_2 \partial_1 g$의 원점에서의 연속이고, 실제로 그 (3)이 그것이 연속이 아님을 보입니다. 그래서 (1)에서 연속 가정을 지우면 결론이 깨질 수 있습니다.
:::

## 확인 질문

:::check[(1)의 가정에서 $\partial_m \partial_\ell g$ 대신 $\partial_\ell \partial_m g$가 $B(p, r)$의 모든 점에서 있고 $p$에서 연속이라고 하면 무엇을 말할 수 있는가?]
$\partial_m \partial_\ell g(p)$가 있고 두 혼합 편도함수가 $p$에서 같습니다. (1)은 서로 다른 모든 $\ell$, $m$에 대한 진술이므로 두 번호의 역할을 바꾸어 쓰면 됩니다.
:::

:::check[$\mathbb{R}^2$ 위의 $g$에서 $\partial_1 g$, $\partial_2 g$가 모든 점에서 있고 모든 $x$에서 $\partial_1 \partial_2 g(x) = x_1 + x_2$라 하자. $\partial_2 \partial_1 g(3, 4)$는?]
$7$입니다. $\partial_1 \partial_2 g$는 두 좌표 함수의 합이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2), (4)의 (i)에 의해 연속이고, (1)을 $\ell = 2$, $m = 1$, $p = (3, 4)$와 아무 $r > 0$에 쓰면 $\partial_2 \partial_1 g(3, 4) = \partial_1 \partial_2 g(3, 4) = 3 + 4 = 7$입니다.
:::
