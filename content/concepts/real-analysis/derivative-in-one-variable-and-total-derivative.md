---
title: 1변수 미분과 전미분의 일치
title_en: One-Variable Derivatives as Total Derivatives
aliases: [곡선의 미분과 전미분, 실함수의 미분과 전미분, 열린구간 위의 미분과 전미분, one-variable derivative and total derivative, derivative of a curve as a total derivative]
kind: theorem
field: real-analysis
msc: ["26B05", "26A24"]
level: undergrad
summary: "ℝ 의 열린집합인 구간 I 의 점 t 를 te₁ 로 바꿔 ℝ¹ 에 옮긴 집합은 ℝ¹ 의 열린집합이다. 곡선 γ : I → ℝᵐ 가 t 에서 미분가능한 것은 정확히 옮긴 사상이 te₁ 에서 전미분가능할 때이고, 그때 전미분은 h 를 h₁γ′(t) 로 보낸다. 실함수 u 의 미분계수 u′(t) 도 같은 방식으로 전미분과 이어진다. 끝점을 원소로 갖는 구간은 ℝ 의 열린집합이 아니어서 이 대응에 들지 않는다."
requires: [function, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, derivative, derivative-rules, real-function-space, vector-space-basic-properties, linear-map, standard-basis, matrix-of-a-linear-map, standard-inner-product, norm-in-inner-product-space, open-ball, open-set-in-metric-space, topology-examples, euclidean-metric-on-rn, rn-identifications-and-concatenation, operator-norm, curves-and-mean-value-inequality, total-derivative]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.3절 8.3.1소절 The derivative, Definition 8.3.1 앞의 문단 (p.35); 8.3.3소절 Gradients, curves, and directional derivatives, 곡선의 문단 (p.41); 8.2절 8.2.4소절 연습문제 8.2.6 a) (p.32)"
    checked: original
    note: "출처(p.35)는 1변수 함수의 미분계수 a 를 h 를 ah 로 보내는 L(ℝ¹, ℝ¹) 의 원소로 보자고 하고, 이 생각으로 다변수의 미분을 정의한다. 출처(p.41)는 열린구간 (a, b) 위의 미분가능한 곡선에서 L(ℝ¹) 과 ℝ, L(ℝ¹, ℝⁿ) 과 ℝⁿ 을 같은 것으로 보아 γ′(t) 를 연산자이면서 벡터로 다루고 이것을 'slight abuse of notation' 이라 적는다. 이 사이트는 ℝ 과 ℝ¹ 을 같은 것으로 보지 않으므로, 구간의 점 t 를 te₁ 로 바꿔 ℝ¹ 에 옮긴 정의역 위에서 옮긴 사상의 전미분이 h 를 h₁γ′(t) 로 보낸다는 것을 (2)로 증명한다. (2)의 (i)은 출처 연습문제 8.2.6 a)(p.32: x 를 xa 로 보내는 A ∈ L(ℝ, ℝⁿ) 의 연산자 노름은 ‖a‖)가 다루는 사상을 ℝ 대신 ℝ¹ 위에서 적은 것이고, 확인 질문 '곡선 $\\gamma : \\mathbb{R} \\to \\mathbb{R}^3$가 $\\gamma(t) = (t, -t, 2t)$이면 $\\lVert D\\hat{\\gamma}(te_1) \\rVert_{\\mathrm{op}}$은?'은 그 연습문제를 a = (1, −1, 2) 에 쓰는 것과 같은 발상이다. 출처 8.3.3소절(p.41)의 곡선은 열린구간 (a, b) 위의 것이고, 이 항목도 정의역을 ℝ 의 열린집합인 구간으로 둔다."
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, Example 5.3.7, trench_real_analysis.tex:23204–23231"
    checked: original
    note: "출처 Example 5.3.7(tex:23204)은 1변수 함수의 미분형식을 d_{x₀}f = f′(x₀) dx(dx 는 항등함수)로 적고 3x² + 5x³ 의 x₀ = −1 에서의 값을 계산한다. 이 항목 (3)의 D(ûe₁)(te₁)h = u′(t)h₁e₁ 은 같은 내용을 ℝ¹ 위의 사상으로 적은 것이다. 확인 질문 '$u(t) = ttt$인 $u : \\mathbb{R} \\to \\mathbb{R}$에서 $D(\\hat{u}e_1)(3e_1)$은 $e_1$을 무엇으로 보내는가?'는 이 Example 과 같은 발상(다항식의 한 점에서의 미분계수를 1변수의 미분으로 읽기)이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(특수형의 정의역 r = ρ(‖v‖ + 1)⁻¹ 의 경계 v = 0 대입, 뒤 단원 경로 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
[[interval|구간]]은 해석학 입문의 것이고, 실함수의 미분가능과 미분계수 $u'(t)$는 [[derivative|미분계수와 도함수]]의 것이다. 곡선, 곡선의 미분가능과 미분계수 $\gamma'(t)$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, 미분 조건, 전미분가능, 전미분 $Df(p)$, 실숫값 함수 $g$에 대한 $ge_1$과 그 미분가능은 [[total-derivative|전미분]]의 것이다. $m$은 자연수이고, $\mathbb{R}^1$, $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]], [[euclidean-metric-on-rn|유클리드 거리]]를, $\mathbb{R}$에는 보통 거리를 준다. $e_1$은 $\mathbb{R}^1$의 [[standard-basis|표준기저]]이고, 실수 $t$에 대하여 $te_1$은 $1$에서의 값이 $t$인 $\mathbb{R}^1$의 원소이다([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)). 연산자 노름은 [[operator-norm|선형사상의 연산자 노름]]의 것이다.

아래에서 $I$는 구간이고 $\mathbb{R}$의 [[open-set-in-metric-space|열린집합]]이다. 이런 $I$를 **옮긴 집합** $U_I = \{te_1 : t \in I\} \subseteq \mathbb{R}^1$로 둔다. 곡선 $\gamma : I \to \mathbb{R}^m$과 실함수 $u : I \to \mathbb{R}$에 대하여, $x \in U_I$에서의 값이 차례로 $\gamma(x_1)$, $u(x_1)$인 함수 $\hat{\gamma} : U_I \to \mathbb{R}^m$, $\hat{u} : U_I \to \mathbb{R}$를 $\gamma$, $u$를 **옮긴 사상**이라 한다(아래 (1)의 (i)에 의해 $x \in U_I$이면 $x_1 \in I$이다).

1. (옮긴 집합)
   - (i) $\mathbb{R}^1$의 모든 원소 $x$는 $x = x_1e_1$이고, $x \in U_I$인 것은 정확히 $x_1 \in I$일 때이다. $U_I$는 $\mathbb{R}^1$의 열린집합이다.
   - (ii) $t \in I$이면 $\hat{\gamma}(te_1) = \gamma(t)$이고 $\hat{u}(te_1) = u(t)$이다. 거꾸로 모든 함수 $f : U_I \to \mathbb{R}^m$은, $t$에서의 값이 $f(te_1)$인 곡선 $\gamma : I \to \mathbb{R}^m$에 대하여 $f = \hat{\gamma}$이다.
   - (iii) $a < b$이면 열린구간 $(a, b)$는 $\mathbb{R}$의 열린집합인 구간이다. $\mathbb{R}$도 $\mathbb{R}$의 열린집합인 구간이다.
   - (iv) 구간 $J$가 가장 작은 원소나 가장 큰 원소를 가지면 $J$는 $\mathbb{R}$의 열린집합이 아니다. 따라서 닫힌구간 $[a, b]$, 반열린구간 $(a, b]$와 $[a, b)$처럼 끝점을 원소로 갖는 구간은 이 항목의 $I$가 될 수 없다.
2. (곡선)
   - (i) $v \in \mathbb{R}^m$이면 $h$에서의 값이 $h_1v$인 사상 $\mathbb{R}^1 \to \mathbb{R}^m$은 $L(\mathbb{R}^1, \mathbb{R}^m)$의 원소이다. 거꾸로 $S \in L(\mathbb{R}^1, \mathbb{R}^m)$이면 모든 $h \in \mathbb{R}^1$에서 $Sh = h_1(Se_1)$이다.
   - (ii) $\gamma : I \to \mathbb{R}^m$이고 $t \in I$라 하자. $\gamma$가 $t$에서 미분가능한 것은 정확히 $\hat{\gamma}$가 $te_1$에서 전미분가능할 때이고, 그때 모든 $h \in \mathbb{R}^1$에서 $D\hat{\gamma}(te_1)h = h_1\gamma'(t)$이다. 특히 $D\hat{\gamma}(te_1)e_1 = \gamma'(t)$이고 $\lVert D\hat{\gamma}(te_1) \rVert_{\mathrm{op}} = \lVert \gamma'(t) \rVert$이다. 따라서 $\gamma$가 $I$에서 미분가능한 것은 정확히 $\hat{\gamma}$가 $U_I$에서 전미분가능할 때이다.
3. (실함수) $u : I \to \mathbb{R}$이고 $t \in I$라 하자. $u$가 $t$에서 미분가능한 것은 정확히 $\hat{u}$가 $te_1$에서 미분가능할 때이고, 그때 모든 $h \in \mathbb{R}^1$에서 $D(\hat{u}e_1)(te_1)h = u'(t)h_1e_1$이다. 곧 [[total-derivative|전미분]]의 (5)의 (ii)의 벡터 $a$는 $u'(t)e_1$이다.
:::

:::english
Intervals are those of the introductory analysis course; differentiability and the derivative $u'(t)$ of a real function are as before. Curves, their differentiability and the derivative $\gamma'(t)$ are as before, and the differentiability condition, total differentiability, the total derivative $Df(p)$, and the map $ge_1$ for a real-valued function $g$ together with its differentiability are as before. Let $m$ be a natural number. Give $\mathbb{R}^1$ and $\mathbb{R}^m$ the standard inner product, its norm and the euclidean metric, and give $\mathbb{R}$ the usual metric. $e_1$ is the standard basis vector of $\mathbb{R}^1$, and for a real number $t$, $te_1$ is the element of $\mathbb{R}^1$ whose value at $1$ is $t$. The operator norm is as before.

Below, $I$ is an interval that is an open subset of $\mathbb{R}$. Put the **transferred set** $U_I = \{te_1 : t \in I\} \subseteq \mathbb{R}^1$. For a curve $\gamma : I \to \mathbb{R}^m$ and a real function $u : I \to \mathbb{R}$, the functions $\hat{\gamma} : U_I \to \mathbb{R}^m$ and $\hat{u} : U_I \to \mathbb{R}$ whose values at $x \in U_I$ are $\gamma(x_1)$ and $u(x_1)$ are called the **transferred maps** of $\gamma$ and $u$ (by (1)(i) below, $x \in U_I$ implies $x_1 \in I$).

1. (The transferred set)
   - (i) Every element $x$ of $\mathbb{R}^1$ equals $x_1e_1$, and $x \in U_I$ exactly when $x_1 \in I$. $U_I$ is an open subset of $\mathbb{R}^1$.
   - (ii) If $t \in I$, then $\hat{\gamma}(te_1) = \gamma(t)$ and $\hat{u}(te_1) = u(t)$. Conversely, every function $f : U_I \to \mathbb{R}^m$ equals $\hat{\gamma}$ for the curve $\gamma : I \to \mathbb{R}^m$ whose value at $t$ is $f(te_1)$.
   - (iii) If $a < b$, the open interval $(a, b)$ is an interval that is an open subset of $\mathbb{R}$. So is $\mathbb{R}$.
   - (iv) If an interval $J$ has a least or a greatest element, then $J$ is not an open subset of $\mathbb{R}$. Hence intervals containing an endpoint, such as the closed interval $[a, b]$ and the half-open intervals $(a, b]$ and $[a, b)$, cannot serve as $I$ in this entry.
2. (Curves)
   - (i) If $v \in \mathbb{R}^m$, the map $\mathbb{R}^1 \to \mathbb{R}^m$ whose value at $h$ is $h_1v$ belongs to $L(\mathbb{R}^1, \mathbb{R}^m)$. Conversely, if $S \in L(\mathbb{R}^1, \mathbb{R}^m)$, then $Sh = h_1(Se_1)$ for all $h \in \mathbb{R}^1$.
   - (ii) Let $\gamma : I \to \mathbb{R}^m$ and $t \in I$. $\gamma$ is differentiable at $t$ exactly when $\hat{\gamma}$ is totally differentiable at $te_1$, and then $D\hat{\gamma}(te_1)h = h_1\gamma'(t)$ for all $h \in \mathbb{R}^1$. In particular $D\hat{\gamma}(te_1)e_1 = \gamma'(t)$ and $\lVert D\hat{\gamma}(te_1) \rVert_{\mathrm{op}} = \lVert \gamma'(t) \rVert$. Hence $\gamma$ is differentiable on $I$ exactly when $\hat{\gamma}$ is totally differentiable on $U_I$.
3. (Real functions) Let $u : I \to \mathbb{R}$ and $t \in I$. $u$ is differentiable at $t$ exactly when $\hat{u}$ is differentiable at $te_1$, and then $D(\hat{u}e_1)(te_1)h = u'(t)h_1e_1$ for all $h \in \mathbb{R}^1$. That is, the vector $a$ of (5)(ii) of the total derivative entry is $u'(t)e_1$.
:::

## 직관

해석학 입문에서 실함수 $u$의 $t$에서의 미분계수는 수 $u'(t)$였고, 곡선의 미분계수 $\gamma'(t)$는 $\mathbb{R}^m$의 벡터였습니다. 전미분은 선형사상입니다. 세 가지가 같은 것을 말한다는 것은 "수 $c$"와 "$h$를 $ch$로 보내는 곱하기", "벡터 $v$"와 "$h$를 $h_1v$로 보내는 사상"이 서로를 정한다는 데서 나옵니다. 출처들은 이 둘을 같은 것으로 보지만, 이 사이트에서 $\mathbb{R}$과 $\mathbb{R}^1$은 다른 집합이므로 정의역의 점 $t$를 $te_1$로 옮기고, 옮긴 사상의 전미분이 $h$를 $h_1\gamma'(t)$로 보낸다는 것을 증명합니다.

증명의 중심은 곡선 항목의 (1)의 (다)입니다. 그 부등식 $\lVert \gamma(s) - \gamma(t) - (s - t)v \rVert \le \varepsilon|s - t|$에서 $s - t$를 $\mathbb{R}^1$의 원소 $h = (s - t)e_1$의 성분으로 읽으면, 그것이 그대로 옮긴 사상의 미분 조건이 됩니다. 시각을 재는 눈금자를 다른 이름의 눈금자로 바꾸어 들어도 눈금 사이의 거리는 같으므로, 속도도 같게 읽힌다는 것과 같습니다.

정의역을 $\mathbb{R}$의 열린집합인 구간으로 두는 것은 전미분이 열린집합 위에서만 정의되기 때문입니다. 곡선의 미분은 닫힌구간의 끝점에서도 정의되지만, 끝점이 있는 구간을 옮긴 집합은 열린집합이 아니어서 그 점에서의 전미분은 정의되지 않습니다(아래 반례).

## 증명

:::idea
옮긴 집합의 점은 $te_1$ 꼴이고 $\lVert (s - t)e_1 \rVert = |s - t|$이므로, 곡선의 미분가능의 $\varepsilon$–$\delta$ 꼴과 옮긴 사상의 미분 조건은 $h = (s - t)e_1$로 바꿔 쓴 같은 문장이다. $\mathbb{R}^1$ 위의 선형사상은 $e_1$에서의 값 하나로 정해진다.
:::

:::hint
$h \in \mathbb{R}^1$이면 $te_1 + h = (t + h_1)e_1$입니다. $s = t + h_1$로 두어 보십시오.
:::

:::hint
실함수 $u$는 $\mathbb{R}^1$ 값 곡선, 곧 $s$에서의 값이 $u(s)e_1$인 곡선의 유일한 성분 함수입니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "절댓값 (n)"은 [[absolute-value|절댓값]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]]의 번호, "곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호, "전미분 (n)"은 [[total-derivative|전미분]]의 번호이다. 실수의 계산 (K…)은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 벡터의 계산은 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B…)와 벡터공간의 공리로 한다. $\mathbb{R}^1$의 덧셈과 스칼라배는 $1$에서의 값으로 한다([[real-function-space|실숫값 함수의 공간]]).

**(1)의 (i).** $x \in \mathbb{R}^1$이면 $x$와 $x_1e_1$은 모두 $\{1\}$에서 $\mathbb{R}$로의 함수이고 $1$에서의 값이 $x_1$이므로, [[function|함수]]의 같음에 의해 $x = x_1e_1$이다. $x \in U_I$이면 어떤 $t \in I$에 대하여 $x = te_1$이고, $1$에서의 값을 보면 $x_1 = t \in I$이다. 거꾸로 $x_1 \in I$이면 $x = x_1e_1 \in U_I$이다. [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 $t$에서의 값이 $te_1$인 함수 $\mathbb{R} \to \mathbb{R}^1$은 거리를 보존하는 전단사이고, $U_I$는 그 함수에 의한 $I$의 상이다. $I$가 $\mathbb{R}$의 열린집합이므로 같은 항목의 (1)의 (iii)에 의해 $U_I$는 $\mathbb{R}^1$의 열린집합이다.

**(1)의 (ii).** $t \in I$이면 $te_1$의 $1$에서의 값이 $t$이므로 $\hat{\gamma}(te_1) = \gamma(t)$, $\hat{u}(te_1) = u(t)$이다. $f : U_I \to \mathbb{R}^m$이 주어지면 $t \in I$마다 (i)에 의해 $te_1 \in U_I$이므로, [[real-function-space|실숫값 함수의 공간]]의 (G)에 의해 $t$에서의 값이 $f(te_1)$인 곡선 $\gamma : I \to \mathbb{R}^m$이 있다. $x \in U_I$이면 (i)에 의해 $x = x_1e_1$이므로 $\hat{\gamma}(x) = \gamma(x_1) = f(x_1e_1) = f(x)$이고, 함수의 같음에 의해 $f = \hat{\gamma}$이다.

**(1)의 (iii).** $a < b$이면 [[interval|구간]]의 (1)에 의해 $(a, b)$는 구간이고, [[open-ball|열린 공]]의 (5)에 의해 $(a, b)$는 보통 거리의 열린 공이므로 [[topology-examples|위상의 예]]의 (4)에 의해 열린집합이다. $\mathbb{R}$은 구간의 (2)에 의해 구간이고 [[open-set-in-metric-space|열린집합]]의 (1)에 의해 열린집합이다.

**(1)의 (iv).** $c$가 $J$의 가장 작은 원소라 하자. 양수 $r$마다 $y = c - r/2$는 $|y - c| = r/2 < r$이지만(순서 (8), 절댓값 (3), (1)) $y < c$이므로 $J$에 들지 않는다. [[open-set-in-metric-space|열린집합]]의 (2)에 의해 $J$는 열린집합이 아니다. 가장 큰 원소 $c$이면 $y = c + r/2$로 같다. 닫힌구간과 반열린구간의 끝점 $a$, $b$는 [[interval|구간]]의 정의에 의해 그 구간의 가장 작은 원소나 가장 큰 원소이다.

**(2)의 (i).** $v \in \mathbb{R}^m$이고 $S_v h = h_1v$로 두자. $h, h' \in \mathbb{R}^1$, $\alpha \in \mathbb{R}$이면 $(h + h')_1 = h_1 + h'_1$, $(\alpha h)_1 = \alpha h_1$이므로 벡터공간의 공리에 의해 $S_v(h + h') = h_1v + h'_1v$, $S_v(\alpha h) = \alpha(h_1v)$이다. [[linear-map|선형사상]]의 정의에 의해 $S_v$는 선형사상이다. 거꾸로 $S \in L(\mathbb{R}^1, \mathbb{R}^m)$이면 (1)의 (i)에 의해 $h = h_1e_1$이므로 (T-배)에 의해 $Sh = h_1(Se_1)$이다.

**(2)의 (ii)의 열쇠.** $v \in \mathbb{R}^m$에 대하여 다음을 보인다: "$S_v$가 $te_1$에서 $\hat{\gamma}$의 미분 조건을 만족한다"는 것은 정확히 "곡선 (1)의 (다)가 $\gamma$, $t$, $v$에 대하여 성립한다"는 것이다. 먼저 두 가지를 적는다. $h \in \mathbb{R}^1$이고 $s = t + h_1$이면 $te_1 + h = te_1 + h_1e_1 = se_1$이고, (1)의 (i)에 의해 $te_1 + h \in U_I$인 것은 정확히 $s \in I$일 때이다. 또 노름 (3)과 노름 (8)의 $\lVert e_1 \rVert = 1$에 의해 $\lVert h \rVert = \lVert h_1e_1 \rVert = |h_1| = |s - t|$이다((K4)). 그래서 $te_1 + h \in U_I$이면

$$
\begin{aligned}
&\hat{\gamma}(te_1 + h) - \hat{\gamma}(te_1) - S_v h \\
&\quad = \gamma(s) - \gamma(t) - (s - t)v
\end{aligned}
$$

이다((1)의 (ii)).

곡선 (1)의 (다)가 성립한다고 하자. $\varepsilon > 0$에 대하여 (다)의 $\delta$를 잡는다. $\lVert h \rVert < \delta$이고 $te_1 + h \in U_I$이면, $s = t + h_1$은 $I$의 원소이고 $|s - t| = \lVert h \rVert < \delta$이므로 위 식과 (다)에 의해 $\lVert \hat{\gamma}(te_1 + h) - \hat{\gamma}(te_1) - S_v h \rVert \le \varepsilon|s - t| = \varepsilon\lVert h \rVert$이다. 거꾸로 $S_v$가 미분 조건을 만족한다고 하자. $\varepsilon > 0$에 대하여 미분 조건의 $\delta$를 잡는다. $s \in I$이고 $|s - t| < \delta$이면 $h = (s - t)e_1$에 대하여 $h_1 = s - t$이고 $t + h_1 = s$이므로, $te_1 + h = se_1 \in U_I$, $\lVert h \rVert = |s - t| < \delta$이다. 위 식과 미분 조건에 의해 (다)의 부등식이 성립한다.

**(2)의 (ii).** $\gamma$가 $t$에서 미분가능하면 곡선 (1)에 의해 (다)가 $v = \gamma'(t)$에 대하여 성립하므로, 열쇠에 의해 $S_{\gamma'(t)}$가 $te_1$에서 $\hat{\gamma}$의 미분 조건을 만족한다. 정의와 전미분 (1)에 의해 $\hat{\gamma}$는 $te_1$에서 전미분가능하고 $D\hat{\gamma}(te_1) = S_{\gamma'(t)}$이다. 거꾸로 $\hat{\gamma}$가 $te_1$에서 전미분가능하면 $S = D\hat{\gamma}(te_1)$와 $v = Se_1$에 대하여 (i)에 의해 $S = S_v$이고, 열쇠에 의해 곡선 (1)의 (다)가 이 $v$에 대하여 성립한다. 곡선 (1)에 의해 $\gamma$는 $t$에서 미분가능하고 $\gamma'(t) = v$이다. 어느 쪽이든 모든 $h$에서 $D\hat{\gamma}(te_1)h = h_1\gamma'(t)$이다.

$e_1$의 $1$에서의 값은 $1$이므로 $D\hat{\gamma}(te_1)e_1 = 1\gamma'(t) = \gamma'(t)$이고, [[operator-norm|연산자 노름]]의 (6)의 (i)에 의해 $\lVert D\hat{\gamma}(te_1) \rVert_{\mathrm{op}} = \lVert D\hat{\gamma}(te_1)e_1 \rVert = \lVert \gamma'(t) \rVert$이다. 끝 문장은 (1)의 (i)에 의해 $U_I$의 점이 정확히 $t \in I$인 $te_1$이므로 앞 문장에서 나온다.

**(3).** $s \in I$에서의 값이 $u(s)e_1$인 곡선 $\gamma : I \to \mathbb{R}^1$을 생각하자([[real-function-space|실숫값 함수의 공간]]의 (G)). $\gamma(s)$의 $1$에서의 값이 $u(s)$이므로 $\gamma$의 유일한 성분 함수 $\gamma_1$은 $u$이다. 곡선의 미분가능의 정의에 의해 $\gamma$가 $t$에서 미분가능한 것은 정확히 $u$가 $t$에서 미분가능할 때이고, 그때 $\gamma'(t)$는 $1$에서의 값이 $u'(t)$인 $u'(t)e_1$이다. 또 $x \in U_I$이면 $\hat{\gamma}(x) = u(x_1)e_1 = \hat{u}(x)e_1$이므로 함수의 같음에 의해 $\hat{\gamma} = \hat{u}e_1$이다. (2)의 (ii)에 의해 $u$가 $t$에서 미분가능한 것은 정확히 $\hat{u}e_1$이 $te_1$에서 미분가능할 때이고, 이것은 [[total-derivative|전미분]]의 실숫값 함수의 정의에 의해 정확히 $\hat{u}$가 $te_1$에서 미분가능할 때이다. 그때 모든 $h$에서 $D(\hat{u}e_1)(te_1)h = h_1(u'(t)e_1) = u'(t)h_1e_1$이다((K1), (K2)와 벡터공간의 공리).

끝으로 [[standard-inner-product|표준내적]]의 (6)에 의해 $\langle u'(t)e_1, h \rangle = u'(t)h_1$이므로 모든 $h$에서 $D(\hat{u}e_1)(te_1)h = \langle u'(t)e_1, h \rangle e_1$이다. 전미분 (5)의 (ii)의 $a$는 모든 $h$에서 $D(\hat{u}e_1)(te_1)h = \langle a, h \rangle e_1$을 만족하고, 전미분 (5)의 (i)에 의해 그런 $a$는 하나뿐이므로 $a = u'(t)e_1$이다.
:::

## 예시와 반례

:::example[포물선 모양의 곡선]
$\gamma : \mathbb{R} \to \mathbb{R}^2$를 $\gamma(t) = (tt, 1 - t)$로 둡니다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)와 [[derivative|미분계수와 도함수]]의 (1)에 의해 첫째 성분의 미분계수는 $1 \cdot t + t \cdot 1 = 2t$, 둘째 성분의 것은 $-1$이므로 $\gamma'(t) = (2t, -1)$입니다. $I = \mathbb{R}$이면 (1)의 (i)에 의해 $U_I = \mathbb{R}^1$이고 $\hat{\gamma}(x) = (x_1x_1, 1 - x_1)$입니다.

(2)의 (ii)에 의해 $\hat{\gamma}$는 $\mathbb{R}^1$의 모든 점에서 전미분가능하고 $D\hat{\gamma}(te_1)h = h_1(2t, -1)$입니다. $t = 1$이면 $h$를 $(2h_1, -h_1)$로 보내는 사상이고, 그 연산자 노름은 $\lVert (2, -1) \rVert = \sqrt{5}$입니다. [[matrix-of-a-linear-map|선형사상의 행렬]]의 정의에 의해 행렬 $[D\hat{\gamma}(e_1)]$는 하나뿐인 열이 $(2, -1)$인 $2 \times 1$ 행렬입니다.
:::

:::counterexample[닫힌구간의 왼쪽 끝점]
$u : [0, 1] \to \mathbb{R}$를 $u(t) = t$로 두면 [[derivative|미분계수와 도함수]]의 (1)에 의해 $u$는 끝점 $0$에서도 미분가능하고 $u'(0) = 1$입니다. 그러나 $A = \{te_1 : 0 \le t \le 1\}$은 $\mathbb{R}^1$의 열린집합이 아닙니다. $0e_1 \in A$이고, 양수 $r$마다 $y = (-r/2)e_1$은 $\lVert y - 0e_1 \rVert = r/2 < r$이지만 $1$에서의 값 $-r/2$가 $[0, 1]$에 들지 않아 $A$에 들지 않기 때문입니다([[open-set-in-metric-space|열린집합]]의 (2)). 그래서 $A$ 위의 사상에는 [[total-derivative|전미분]]이 정의되지 않습니다.

열린집합 $\mathbb{R}$로 넓힌 두 함수 $w_1(t) = t$와 $w_2(t) = |t|$는 모두 $[0, 1]$ 위에서 $u$와 같습니다([[absolute-value|절댓값]]의 (1)). [[derivative|미분계수와 도함수]]의 (1)에 의해 $w_1$은 $0$에서 미분가능하므로 (3)에 의해 $\hat{w}_1$은 $0e_1$에서 미분가능합니다. 그러나 [[derivative|미분계수와 도함수]]의 (3)에 의해 $w_2$는 $0$에서 미분가능하지 않으므로 (3)에 의해 $\hat{w}_2$는 $0e_1$에서 미분가능하지 않습니다. 이 $u$처럼 끝점에서의 미분계수가 있어도, 열린집합으로 넓힌 사상이 그 점에서 전미분가능한지는 넓히는 방법에 따라 달라질 수 있습니다.
:::

## 확인 질문

:::check[$u(t) = ttt$인 $u : \mathbb{R} \to \mathbb{R}$에서 $D(\hat{u}e_1)(3e_1)$은 $e_1$을 무엇으로 보내는가?]
[[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)를 $t$와 $tt$의 곱에 쓰면 $u'(t) = 1 \cdot tt + t \cdot 2t = 3tt$이므로 $u'(3) = 27$입니다. (3)에 의해 $D(\hat{u}e_1)(3e_1)e_1 = 27 \cdot 1 \cdot e_1 = 27e_1$입니다.
:::

:::check[곡선 $\gamma : \mathbb{R} \to \mathbb{R}^3$가 $\gamma(t) = (t, -t, 2t)$이면 $\lVert D\hat{\gamma}(te_1) \rVert_{\mathrm{op}}$은?]
[[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)를 $a = 0_{\mathbb{R}^3}$, $v = (1, -1, 2)$에 쓰면 모든 $t$에서 $\gamma'(t) = (1, -1, 2)$입니다. (2)의 (ii)에 의해 $\lVert D\hat{\gamma}(te_1) \rVert_{\mathrm{op}} = \lVert (1, -1, 2) \rVert = \sqrt{6}$입니다.
:::
