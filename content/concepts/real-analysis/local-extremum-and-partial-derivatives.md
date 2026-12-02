---
title: 극값과 편도함수
title_en: Local Extrema and Partial Derivatives
aliases: [다변수 함수의 극값, 극값에서 편도함수는 0, local extremum in several variables]
kind: theorem
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: ℝⁿ 의 열린집합 위의 실숫값 함수가 점 p 에서 극대이거나 극소이면, p 에서 있는 방향의 미분계수와 편도함수는 모두 0 이고, p 에서 미분가능하면 그 벡터와 전미분이 0 이다. 극대·극소를 정의하고 한 변수의 극대·극소와 같음을 보인다. 역은 성립하지 않는다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, derivative, interior-extremum, upper-bound-and-supremum, standard-basis, standard-inner-product, norm-in-inner-product-space, open-ball, open-set-in-metric-space, euclidean-metric-on-rn, rn-identifications-and-concatenation, total-derivative, derivative-in-one-variable-and-total-derivative, differentiation-rules-in-rn, partial-derivative, jacobian-matrix, linear-map-examples]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.3절 8.3.5소절 연습문제 8.3.9 와 그 앞 문단, 연습문제 8.3.10, 8.3.11 (p.45)"
    checked: original
    note: "극대·극소의 정의는 출처 p.45 의 연습문제 앞 문단('f : U → ℝ has a relative maximum at p ∈ U if there exists a δ > 0 such that f(q) ≤ f(p) for all q ∈ B(p, δ) ∩ U')과 같다. (3)은 출처 연습문제 8.3.9(미분가능한 f 가 p 에서 극대이면 f′(p) = 0 임을 보여라)이다. 출처는 f′(p) = 0 인 점을 critical point 라 부른다. 이 사이트는 그 이름을 두지 않는다. 반례 '원점에서 편도함수가 모두 0 이지만 극값이 아닌 함수'는 출처 연습문제 8.3.11(페아노 곡면 (x − y²)(2y² − x): 원점에서 f′ = 0 이고 원점을 지나는 모든 직선 위에서는 원점에서 극대이지만 원점에서 극대가 아니다)과 결론(편도함수가 0 이어도 극값이 아니다)이 같다. 출처 연습문제 8.3.10 은 단위원 위에서 0 인 미분가능한 함수에 두 편도함수가 함께 0 인 점이 있음을 보이라고 한다."
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, Maxima and Minima 의 정의, Theorem 5.3.11 과 그 뒤 문단, trench_real_analysis.tex:23634–23701"
    checked: original
    note: "극대·극소의 정의는 출처 Maxima and Minima 의 정의(tex:23636–23648: S_δ(X_0) ∩ D_f 의 모든 X 에서 f(X) ≤ f(X_0) 이면 local maximum point)와 같은 꼴이다. (2)의 편도함수의 경우는 출처 Theorem 5.3.11(tex:23653: f 가 X_0 의 근방에서 정의되고 편도함수들이 X_0 에서 있으면 극값점에서 f_{x_i}(X_0) = 0)과 같고, 증명도 같은 길(g_i(t) = f(X_0 + tE_i) 에 한 변수의 정리)이다. 출처는 미분가능성을 가정하지 않는다. 이 항목도 (2)에서 미분가능성을 가정하지 않는다. 출처는 그 뒤 문단에서 x³ + y³ 의 원점을 들어 역이 거짓이라고 적고, 편도함수가 모두 0 인 점을 critical point 라 부른다. 반례 '원점에서 편도함수가 모두 0 이지만 극값이 아닌 함수'는 그와 같은 결론이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(출처 주장 대조, 경계 문장). 자기 검토에서 근거 없는 반례 문장·제목, ‖x‖ 의 원점에서 거짓이던 직관 문장 둘, 기호 겹침(J₁, ι)을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 방향으로 미분가능, 방향의 미분계수, 편도함수 $\partial_j g(p)$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 실숫값 함수의 미분가능과 그 벡터, $ge_1$, 전미분은 [[total-derivative|전미분]]의 것이다. 한 변수 실함수의 극대와 극소는 [[interior-extremum|극값에서 미분계수는 0 이다]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고, $g : U \to \mathbb{R}$, $p \in U$이다.

**극대와 극소.** $g$가 $p$에서 **극대**(relative maximum)라는 것은 정확히, 양수 $\delta$가 있어 $\lVert x - p \rVert < \delta$인 모든 $x \in U$에서 $g(x) \le g(p)$일 때이다. $g$가 $p$에서 **극소**(relative minimum)라는 것은 정확히, 양수 $\delta$가 있어 $\lVert x - p \rVert < \delta$인 모든 $x \in U$에서 $g(p) \le g(x)$일 때이다. $g$가 $p$에서 극대이거나 극소일 때 $g$가 $p$에서 **극값**(relative extremum)을 갖는다고 한다.

다음이 성립한다.

1. (최댓값과 최솟값) $g(p)$가 상 $g(U)$의 최댓값이면 $g$는 $p$에서 극대이고, 최솟값이면 극소이다.
2. (방향의 미분계수와 편도함수) $g$가 $p$에서 극값을 갖고, $v \in \mathbb{R}^n$이며 $g$가 $p$에서 $v$ 방향으로 미분가능하면, 그 $v$ 방향의 미분계수는 $0$이다. 특히 $j \in \{1, \dots, n\}$이고 $\partial_j g(p)$가 있으면 $\partial_j g(p) = 0$이다. 이 번호는 $g$가 $p$에서 미분가능하다는 것을 가정하지 않는다.
3. (전미분) $g$가 $p$에서 극값을 갖고 $p$에서 미분가능하면, 모든 $j$에서 $\partial_j g(p) = 0$이고 $g$의 벡터는 $0_{\mathbb{R}^n}$이며, $D(ge_1)(p)$는 영사상 $o$이다.
4. (한 변수) $I$가 구간이고 $\mathbb{R}$의 열린집합이며 $u : I \to \mathbb{R}$, $t \in I$라 하자. [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 옮긴 집합 $U_I$와 옮긴 함수 $\hat{u} : U_I \to \mathbb{R}$에 대하여, $\hat{u}$가 $te_1$에서 극대인 것은 정확히 $u$가 $t$에서 극대일 때이고, 극소도 같다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$ carries the standard inner product, its norm $\lVert \cdot \rVert$ and the euclidean metric. Differentiability in a direction, directional derivatives and the partial derivatives $\partial_j g(p)$ are as in the entry on partial and directional derivatives, and differentiability of real-valued functions with its vector, $ge_1$, and the total derivative are as in the total derivative entry. Relative maxima and minima of real functions of one variable are as in the entry on the derivative at an interior extremum. Below, $U$ is an open subset of $\mathbb{R}^n$, $g : U \to \mathbb{R}$ and $p \in U$.

**Relative maxima and minima.** $g$ has a **relative maximum** at $p$ exactly when there is a positive $\delta$ such that $g(x) \le g(p)$ for all $x \in U$ with $\lVert x - p \rVert < \delta$. $g$ has a **relative minimum** at $p$ exactly when there is a positive $\delta$ such that $g(p) \le g(x)$ for all $x \in U$ with $\lVert x - p \rVert < \delta$. When $g$ has a relative maximum or a relative minimum at $p$, we say $g$ has a **relative extremum** at $p$.

The following hold.

1. (Maximum and minimum values) If $g(p)$ is the maximum of the image $g(U)$, then $g$ has a relative maximum at $p$; if it is the minimum, a relative minimum.
2. (Directional and partial derivatives) If $g$ has a relative extremum at $p$, $v \in \mathbb{R}^n$, and $g$ is differentiable at $p$ in the direction $v$, then the directional derivative in the direction $v$ is $0$. In particular, if $j \in \{1, \dots, n\}$ and $\partial_j g(p)$ exists, then $\partial_j g(p) = 0$. This item does not assume that $g$ is differentiable at $p$.
3. (Total derivative) If $g$ has a relative extremum at $p$ and is differentiable at $p$, then $\partial_j g(p) = 0$ for every $j$, the vector of $g$ is $0_{\mathbb{R}^n}$, and $D(ge_1)(p)$ is the zero map $o$.
4. (One variable) Let $I$ be an interval that is an open subset of $\mathbb{R}$, $u : I \to \mathbb{R}$, and $t \in I$. For the transported set $U_I$ and transported function $\hat{u} : U_I \to \mathbb{R}$ of the entry on one-variable derivatives and total derivatives, $\hat{u}$ has a relative maximum at $te_1$ exactly when $u$ has a relative maximum at $t$, and likewise for relative minima.
:::

## 직관

산꼭대기에 서 있으면, 그 방향으로 높이가 바뀌는 빠르기가 정해지는 한, 어느 방향으로 한 걸음을 떼든 처음에는 올라가지도 내려가지도 않습니다. 정확히는, 꼭대기를 지나는 직선 하나를 골라 그 위의 높이만 보면 한 변수 함수의 극대가 되고, 해석학 입문에서 본 것처럼 그 미분계수가 $0$입니다((2)). 직선의 방향이 비유의 "걸음의 방향"이고, 높이가 $g$의 값입니다. 좌표축 방향을 고르면 편도함수가 $0$이고, $g$가 미분가능하면 전미분이 편도함수로 정해지므로 전미분도 $0$입니다((3)).

거꾸로는 성립하지 않습니다. 말 안장의 가운데처럼 한 방향으로는 내려가고 다른 방향으로는 올라가는 점에서도 편도함수는 모두 $0$일 수 있습니다. 아래 반례가 그런 점입니다. 그래서 편도함수가 있는 점 가운데서는 그것이 모두 $0$인 점만 극값의 후보이고, 후보라고 해서 극값인 것은 아니며, 이 항목은 그 후보가 극값인지 가리는 방법을 다루지 않습니다.

(2)는 $g$가 $p$에서 미분가능하다는 것을 쓰지 않습니다. 한 직선 위의 한 변수 함수만 보기 때문입니다.

## 증명

:::idea
$p$를 지나는 $v$ 방향의 직선 위에서 $g$의 값은 한 변수 함수이고, $g$가 $p$에서 극대이면 그 함수는 $0$에서 극대이다. 해석학 입문의 정리로 미분계수가 $0$이다.
:::

:::hint
$t$의 범위를 $\lvert t \rvert(\lVert v \rVert + 1) < \delta$가 되게 줄이면 $p + tv$는 $p$에서 $\delta$보다 가깝습니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "절댓값 (n)"은 [[absolute-value|절댓값]]의 번호, "편도함수 (n)"은 [[partial-derivative|편도함수와 방향 미분계수]]의 번호이다.

**(1).** $g(p)$가 $g(U)$의 최댓값이면 [[upper-bound-and-supremum|상계와 상한]]의 최댓값의 정의에 의해 모든 $x \in U$에서 $g(x) \le g(p)$이므로, 어떤 양수 $\delta$(예를 들어 $1$)로도 정의의 조건이 성립한다. 최솟값도 같다.

**(2).** $g$가 $p$에서 극대라 하고, 정의의 양수 $\delta$를 잡는다. 편도함수 항목의 정의와 편도함수 (1)의 (ii)에 의해 "$-r < t < r$인 모든 $t$에서 $p + tv \in U$"를 만족하는 양수 $r$와, $\alpha_r(t) = g(p + tv)$로 정한 $\alpha_r : (-r, r) \to \mathbb{R}$가 $0$에서 미분가능하고 $\alpha_r'(0)$이 $v$ 방향의 미분계수 $L$인 것이 있다. $r' = \min\{r,\ \delta(\lVert v \rVert + 1)^{-1}\}$로 두면 절댓값 (10)과 순서 (6)의 (i)에 의해 $r' > 0$이고, $r'$도 같은 조건을 만족하므로 편도함수 (1)의 (ii)에 의해 $\alpha_{r'}$은 $0$에서 미분가능하고 $\alpha_{r'}'(0) = L$이다.

$-r' < t < r'$이면 [[norm-in-inner-product-space|노름]]의 (3)과 순서 (4)의 (iii), (1)의 (v)에 의해

$$
\begin{aligned}
\lVert (p + tv) - p \rVert &= |t|\,\lVert v \rVert \\
&\le |t| (\lVert v \rVert + 1) \\
&< r' (\lVert v \rVert + 1) \le \delta
\end{aligned}
$$

이다. 곧 $p + tv$는 $\lVert x - p \rVert < \delta$인 $U$의 점이므로 $\alpha_{r'}(t) = g(p + tv) \le g(p) = \alpha_{r'}(0)$이다. 따라서 $\alpha_{r'}$은 [[interior-extremum|극값에서 미분계수는 0 이다]]의 뜻으로 $0$에서 극대이다(그 정의의 $\delta$로 $r'$을 잡는다). 구간 $(-r', r')$의 원소 $a = -2^{-1}r'$, $b = 2^{-1}r'$은 $a < 0 < b$를 만족하므로(순서 (8)), 그 항목의 (3)에 의해 $L = \alpha_{r'}'(0) = 0$이다. $g$가 $p$에서 극소이면 부등호가 모두 뒤집히고, 같은 논법에서 $\alpha_{r'}$이 $0$에서 극소이므로 역시 $L = 0$이다. 끝 문장은 $v = e_j$인 경우이다.

**(3).** $g$의 벡터를 $a$라 하면 [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 모든 $j$에서 $\partial_j g(p)$가 있고 $a_j = \partial_j g(p)$이며, (2)에 의해 이것은 $0$이다. 따라서 $a = 0_{\mathbb{R}^n}$이고, [[total-derivative|전미분]]의 (5)의 (ii)에 의해 모든 $h$에서 $D(ge_1)(p)h = \langle 0_{\mathbb{R}^n}, h \rangle e_1 = 0 e_1 = 0_{\mathbb{R}^1}$이다([[standard-inner-product|표준내적]]의 정의와 (K9)). 곧 $D(ge_1)(p)$는 [[linear-map-examples|선형사상의 예]]의 영사상 $o$이다.

**(4).** [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 (1)의 (i)에 의해 $U_I$의 원소는 정확히 $s \in I$인 $se_1$이고 $\hat{u}(se_1) = u(s)$이다(그 항목의 (1)의 (ii)). [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 $\lVert se_1 - te_1 \rVert = |s - t|$이다. 그래서 양수 $\delta$에 대하여 "$\lVert x - te_1 \rVert < \delta$인 모든 $x \in U_I$에서 $\hat{u}(x) \le \hat{u}(te_1)$"은 정확히 "$|s - t| < \delta$인 모든 $s \in I$에서 $u(s) \le u(t)$"와 같은 말이다. 앞의 것이 성립하는 $\delta$가 있는 것은 정의에 의해 $\hat{u}$가 $te_1$에서 극대라는 것이고, 뒤의 것이 성립하는 $\delta$가 있는 것은 [[interior-extremum|극값에서 미분계수는 0 이다]]의 정의에 의해 $u$가 $t$에서 극대라는 것이다. 극소도 부등호를 바꾸어 같다.
:::

## 예시와 반례

:::example[최솟값을 갖는 점에서의 편도함수]
$g(x) = x_1 x_1 + x_2 x_2 - 2x_1$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$는 $g(x) = (x_1 - 1)^2 + x_2^2 - 1$이므로([[real-number-arithmetic]]의 (K1)–(K3)) 모든 $x$에서 $-1 \le g(x)$이고(순서 (5)의 (iii), (2)의 (iii)), $g(1, 0) = -1$입니다. 곧 $-1$은 $g(\mathbb{R}^2)$의 최솟값이고 (1)에 의해 $g$는 $(1, 0)$에서 극소입니다. 실제로 [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)으로 계산하면 $\partial_1 g(x) = 2x_1 - 2$, $\partial_2 g(x) = 2x_2$이고, $(1, 0)$에서 둘 다 $0$이어서 (2)와 맞습니다.
:::

:::counterexample[원점에서 편도함수가 모두 0 이지만 극값이 아닌 함수]
$g(x) = x_1 x_1 - x_2 x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$는 좌표 함수의 곱과 차이므로 [[differentiation-rules-in-rn|전미분의 규칙]]의 (4), (6)과 [[total-derivative|전미분]]의 (3), (5)에 의해 원점에서 미분가능합니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 $\partial_1 g(x) = 2x_1$, $\partial_2 g(x) = -2x_2$이므로 원점에서 두 편도함수는 $0$이고, [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 원점에서 $g$의 벡터는 $0_{\mathbb{R}^2}$입니다.

그러나 $g$는 원점에서 극대도 극소도 아닙니다. 어떤 양수 $\delta$를 잡아도 $t = 2^{-1}\delta$이면 $te_1$과 $te_2$는 원점에서 거리가 $t < \delta$인 점이고, $g(te_1) = t^2 > 0 = g(0)$, $g(te_2) = -t^2 < 0$입니다(순서 (5)의 (i), (3)의 (ii)). 앞의 것이 극대를, 뒤의 것이 극소를 막습니다.
:::

## 확인 질문

:::check[$g(x) = x_1 + 2x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$는 어떤 점에서 극값을 갖는가?]
어떤 점에서도 갖지 않습니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 모든 점에서 $\partial_1 g = 1$이고, (2)에 의해 극값을 갖는 점에서는 $\partial_1 g$가 $0$이어야 하기 때문입니다.
:::

:::check[$g(x) = x_1 x_1 x_2 x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$는 점 $(3, 0)$에서 극값을 갖는가?]
극소를 갖습니다. 모든 $x$에서 $g(x) = (x_1 x_2)^2 \ge 0 = g(3, 0)$이므로 $0$은 $g(\mathbb{R}^2)$의 최솟값이고 (1)에 의해 극소입니다. (2)와 맞게 $\partial_1 g(3, 0) = 2 \cdot 3 \cdot 0^2 = 0$, $\partial_2 g(3, 0) = 2 \cdot 3^2 \cdot 0 = 0$입니다.
:::
