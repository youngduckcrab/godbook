---
title: 곡선을 따른 연쇄법칙
title_en: Chain Rule Along a Curve
aliases: [곡선과 사상의 합성의 미분, 직선을 따른 미분, 선분을 따른 미분, chain rule along a curve, derivative along a line]
kind: theorem
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: "곡선 γ 가 t 에서 미분가능하고 사상 f 가 γ(t) 에서 전미분가능하면 곡선 f ∘ γ 는 t 에서 미분가능하고 (f ∘ γ)′(t) = Df(γ(t))γ′(t) 이다. 구간의 끝점에서도 성립한다. 특수한 경우로, p 를 지나는 직선 위의 곡선 s 에서의 값이 f(p + sv) 인 곡선의 0 에서의 미분계수가 Df(p)v 이고, 선분을 따라가는 곡선의 미분계수도 같은 꼴이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, derivative, derivative-rules, vector-space-basic-properties, linear-map, matrix-of-a-linear-map, standard-inner-product, norm-in-inner-product-space, triangle-inequality-for-norm, open-ball, euclidean-metric-on-rn, operator-norm, curves-and-mean-value-inequality, total-derivative, differentiation-rules-in-rn]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.3절 8.3.3소절 Gradients, curves, and directional derivatives, 곡선 위의 합성과 방향 미분의 문단 (pp.41–42); 8.3.2소절 Partial derivatives, Proposition 8.3.9 (p.39); 8.3.5소절 연습문제 8.3.1 (p.43); 8.4절 8.4.1소절 Bounding the derivative, Proposition 8.4.2 의 증명 (p.46)"
    checked: original
    note: "(1)과 (2)는 출처(p.41)가 열린구간 위의 미분가능한 곡선 γ 와 미분가능한 f : U → ℝ 에 대해 g(t) = f(γ(t)) 가 미분가능하고 g′(t) = f′(γ(t))γ′(t) 라고 적는 것을, 곡선의 미분과 전미분을 같은 것으로 보지 않고 벡터값 f 와 구간의 끝점까지 넓혀 진술한 것이다. 출처는 g 가 미분가능하다는 것을 따로 증명하지 않고 g′(t) 를 수로 보아 계산하며, 이 항목은 곡선의 미분가능의 ε–δ 꼴과 전미분의 미분 조건으로 직접 증명한다. (3)은 출처(pp.41–42)가 단위벡터 u 와 γ(t) = x + tu 로 방향 미분 D_u f(x) 를 정의하고 그 값을 계산하는 것과 같은 계산을 단위벡터로 제한하지 않은 v 에 대해 진술한 것이다. (4)는 출처 Proposition 8.4.2 의 증명(p.46)이 (1 − t)p + tq 를 따라 f 를 미분해 f′((1 − t)p + tq)(q − p) 를 얻는 단계와 같은 내용이다. 확인 질문 '같은 점에서 같은 미분계수를 갖는 두 곡선을 따라가면 무엇이 같은가?'는 출처 연습문제 8.3.1(p.43)과 같은 발상이고, 출처(p.42)가 방향 미분의 계산 뒤에 'this computation holds whenever γ is any curve such that γ(0) = x and γ′(0) = u' 라고 적는 것과도 같은 내용이다. 확인 질문 '$f$가 $p$에서 미분가능할 때, $s$에서의 값이 $f(p + se_j)$인 곡선의 $0$에서의 미분계수는 행렬 $[Df(p)]$의 무엇인가?'는 출처(p.41)가 u = e_j 이면 D_u f 가 편도함수 ∂f/∂x_j 라고 적는 것과 Proposition 8.3.9(p.39: f′(p) 의 행렬의 성분은 편도함수)를 함께 쓰는 것과 같은 내용이다."
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, Definition 5.3.1, trench_real_analysis.tex:22518–22534; 연습문제 5.3.19 (a), tex:23907–23916"
    checked: original
    note: "출처 Definition 5.3.1(tex:22518)은 단위벡터 Φ 방향의 방향 미분을 (f(X₀ + tΦ) − f(X₀))/t 의 극한으로 정의한다. 이 항목 (3)의 실숫값 꼴은 f 가 미분가능할 때 그 극한이 벡터 c 와의 내적 ⟨c, v⟩ 라는 것이고, 단위벡터로 제한하지 않는다. 출처 연습문제 5.3.19 (a)(tex:23907: f 가 X₀ 에서 미분가능하면 방향 미분이 f_{x_i}(X₀)φ_i 의 합임을 보여라)가 (3)의 (ii)와 같은 내용이다. 이 항목은 '방향 미분'이라는 이름을 붙이지 않는다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(특수형의 정의역 r = ρ(‖v‖ + 1)⁻¹ 의 경계 v = 0 대입, 뒤 단원 경로 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$m$, $n$은 자연수이다. $\mathbb{R}^n$, $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. [[interval|구간]]과 실함수의 미분계수는 해석학 입문의 것이고, 곡선과 그 미분가능, 미분계수 $\gamma'(t)$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이다. 미분가능, 전미분 $Df(p)$, 실숫값 함수의 미분가능과 그 벡터([[total-derivative|전미분]]의 (5)의 (ii))는 [[total-derivative|전미분]]의 것이고, 열린 공 $B(p, r)$는 [[open-ball]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고 $f : U \to \mathbb{R}^m$, $g : U \to \mathbb{R}$이다.

1. (곡선과 사상의 합성) $I$가 구간이고 곡선 $\gamma : I \to \mathbb{R}^n$이 모든 $s \in I$에서 $\gamma(s) \in U$를 만족한다고 하자. $t \in I$에서 $\gamma$가 미분가능하고 $f$가 $\gamma(t)$에서 미분가능하면, $s$에서의 값이 $f(\gamma(s))$인 곡선 $f \circ \gamma : I \to \mathbb{R}^m$은 $t$에서 미분가능하고 $(f \circ \gamma)'(t) = Df(\gamma(t))\gamma'(t)$이다. $t$가 $I$의 끝점이어도 된다.
2. (실숫값 함수) (1)의 $\gamma$와 $t$에 대하여 $g$가 $\gamma(t)$에서 미분가능하고 그 벡터가 $c$이면, 실함수 $g \circ \gamma : I \to \mathbb{R}$는 $t$에서 미분가능하고 $(g \circ \gamma)'(t) = \langle c, \gamma'(t) \rangle$이다.
3. (직선을 따라가기) $p \in U$, $v \in \mathbb{R}^n$이고 $\rho$가 $B(p, \rho) \subseteq U$인 양수라 하자($U$가 열린집합이므로 그런 $\rho$가 있다). $r = \rho(\lVert v \rVert + 1)^{-1}$로 두면 $r$은 양수이고, 열린구간 $(-r, r)$는 $0$을 원소로 갖는 구간이며, 모든 $s \in (-r, r)$에서 $p + sv \in U$이다.
   - (i) $f$가 $p$에서 미분가능하면, $s \in (-r, r)$에서의 값이 $f(p + sv)$인 곡선 $(-r, r) \to \mathbb{R}^m$은 $0$에서 미분가능하고 그 $0$에서의 미분계수는 $Df(p)v$이다.
   - (ii) $g$가 $p$에서 미분가능하고 그 벡터가 $c$이면, $s \in (-r, r)$에서의 값이 $g(p + sv)$인 실함수 $(-r, r) \to \mathbb{R}$는 $0$에서 미분가능하고 그 $0$에서의 미분계수는 $\langle c, v \rangle$이다.
4. (선분을 따라가기) $p, q \in \mathbb{R}^n$이고, $0 \le s \le 1$인 모든 실수 $s$에서 $(1 - s)p + sq \in U$이며 $f$가 이 점들에서 모두 미분가능하다고 하자. 그러면 $s \in [0, 1]$에서의 값이 $f((1 - s)p + sq)$인 곡선 $[0, 1] \to \mathbb{R}^m$은 $[0, 1]$에서 미분가능하고 연속이며, 모든 $s \in [0, 1]$에서 그 미분계수는 $Df((1 - s)p + sq)(q - p)$이다.
:::

:::english
Let $m$ and $n$ be natural numbers. Give $\mathbb{R}^n$ and $\mathbb{R}^m$ the standard inner product, its norm $\lVert \cdot \rVert$ and the euclidean metric. Intervals and derivatives of real functions are those of the introductory analysis course; curves, their differentiability and the derivative $\gamma'(t)$ are as before. Differentiability, the total derivative $Df(p)$, and differentiability of a real-valued function together with its vector ((5)(ii) of the total derivative entry) are as in the total derivative entry; open balls $B(p, r)$ are as before. Below, $U$ is an open subset of $\mathbb{R}^n$, $f : U \to \mathbb{R}^m$ and $g : U \to \mathbb{R}$.

1. (Composition of a curve and a map) Let $I$ be an interval and let the curve $\gamma : I \to \mathbb{R}^n$ satisfy $\gamma(s) \in U$ for all $s \in I$. If $\gamma$ is differentiable at $t \in I$ and $f$ is differentiable at $\gamma(t)$, then the curve $f \circ \gamma : I \to \mathbb{R}^m$ whose value at $s$ is $f(\gamma(s))$ is differentiable at $t$ and $(f \circ \gamma)'(t) = Df(\gamma(t))\gamma'(t)$. Here $t$ may be an endpoint of $I$.
2. (Real-valued functions) For $\gamma$ and $t$ as in (1), if $g$ is differentiable at $\gamma(t)$ with vector $c$, then the real function $g \circ \gamma : I \to \mathbb{R}$ is differentiable at $t$ and $(g \circ \gamma)'(t) = \langle c, \gamma'(t) \rangle$.
3. (Along a line) Let $p \in U$, $v \in \mathbb{R}^n$, and let $\rho$ be a positive number with $B(p, \rho) \subseteq U$ (such a $\rho$ exists since $U$ is open). Put $r = \rho(\lVert v \rVert + 1)^{-1}$. Then $r$ is positive, the open interval $(-r, r)$ is an interval containing $0$, and $p + sv \in U$ for all $s \in (-r, r)$.
   - (i) If $f$ is differentiable at $p$, then the curve $(-r, r) \to \mathbb{R}^m$ whose value at $s \in (-r, r)$ is $f(p + sv)$ is differentiable at $0$, and its derivative at $0$ is $Df(p)v$.
   - (ii) If $g$ is differentiable at $p$ with vector $c$, then the real function $(-r, r) \to \mathbb{R}$ whose value at $s \in (-r, r)$ is $g(p + sv)$ is differentiable at $0$, and its derivative at $0$ is $\langle c, v \rangle$.
4. (Along a segment) Let $p, q \in \mathbb{R}^n$, suppose $(1 - s)p + sq \in U$ for every real $s$ with $0 \le s \le 1$, and suppose $f$ is differentiable at all these points. Then the curve $[0, 1] \to \mathbb{R}^m$ whose value at $s \in [0, 1]$ is $f((1 - s)p + sq)$ is differentiable on $[0, 1]$ and continuous, and its derivative at every $s \in [0, 1]$ is $Df((1 - s)p + sq)(q - p)$.
:::

## 직관

곡선 $\gamma$를 따라 움직이는 점에서 사상 $f$의 값을 읽는다고 해 봅시다. 시각 $t$ 근처에서 점은 속도 $\gamma'(t)$로 움직이고, 점이 $k$만큼 움직이면 $f$의 값은 대략 $Df(\gamma(t))k$만큼 바뀝니다. 그래서 값이 바뀌는 빠르기는 $Df(\gamma(t))\gamma'(t)$입니다. 지도 위의 길을 따라 걸으며 높이를 재는 것에 빗대면, 걷는 속도가 $\gamma'(t)$, 그 자리의 땅의 기울기가 $Df(\gamma(t))$, 높이가 바뀌는 빠르기가 둘을 합친 것입니다.

곡선의 정의역은 $\mathbb{R}^1$의 열린집합이 아니라 구간이어서 앞 항목의 연쇄법칙을 그대로 쓸 수는 없습니다. 그러나 곡선의 미분가능도 "오차가 걸린 시간의 $\varepsilon$배 이하"라는 꼴로 쓸 수 있으므로, 같은 계산으로 끝점까지 포함해 증명할 수 있습니다.

(3)과 (4)는 뒤에서 자주 쓰는 두 경우입니다. 점 $p$에서 벡터 $v$ 쪽으로 곧게 가는 곡선을 따라가면 $0$에서의 빠르기가 $Df(p)v$이고, 두 점을 잇는 선분을 따라가면 매 시각의 빠르기가 $Df(\text{그 점})(q - p)$입니다. 앞의 것에서 $v = 0_{\mathbb{R}^n}$이면 곡선이 움직이지 않으므로 미분계수도 $0_{\mathbb{R}^m}$입니다.

## 증명

:::idea
$q = \gamma(t)$, $k = \gamma(s) - q$로 두면 $f(\gamma(s)) - f(q) - (s - t)Av$는 $f$의 오차 $f(q + k) - f(q) - Ak$와 $A(k - (s - t)v)$의 합이다. 곡선의 어림 $\lVert k \rVert \le (\lVert v \rVert + 1)|s - t|$로 앞의 것을, 곡선의 미분가능의 ε–δ 꼴로 뒤의 것을 누른다.
:::

:::hint
곡선의 미분과 평균값 부등식의 (1)의 (다)와 (2)를 함께 씁니다.
:::

:::hint
(3)은 $s$에서의 값이 $p + sv$인 곡선에 (1)을 쓰는 것입니다. 그 곡선이 $U$ 안에 머문다는 것은 $|s|\lVert v \rVert < \rho$에서 나옵니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]]의 번호, "곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호, "전미분 (n)"은 [[total-derivative|전미분]]의 번호이다. 실수의 계산 (K…)은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 벡터의 계산은 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B…)와 벡터공간의 공리로 한다. 양수 몇 개의 최소는 [[absolute-value|절댓값]]의 (10)을 거듭 써서 잡는다. 실수 $c \ge 0$이면 순서 (6)의 (iv)에 의해 $c(c + 1)^{-1} \le 1$이다.

**(1).** $q = \gamma(t)$, $v = \gamma'(t)$, $A = Df(q)$로 두고 $c_0 = \lVert v \rVert + 1$이라 하자. $\varepsilon > 0$에 대하여 $\varepsilon_1 = \varepsilon(2c_0)^{-1}$, $\varepsilon_2 = \varepsilon(2(\lVert A \rVert_{\mathrm{op}} + 1))^{-1}$로 둔다.

- $f$의 미분 조건을 $\varepsilon_1$에 써서 $\delta_f$를 잡는다.
- 곡선 (2)에 의해 $s \in I$, $|s - t| < \delta_0$이면 $\lVert \gamma(s) - q \rVert \le c_0|s - t|$인 양수 $\delta_0$이 있다.
- 곡선 (1)의 (가)에서 (다)를 $\varepsilon_2$에 써서 $\delta_\gamma$를 잡는다: $s \in I$, $|s - t| < \delta_\gamma$이면 $\lVert \gamma(s) - q - (s - t)v \rVert \le \varepsilon_2|s - t|$이다.

$\delta = \min\{\delta_0, \delta_\gamma, \delta_f c_0^{-1}\}$로 두고 $s \in I$, $|s - t| < \delta$라 하자. $k = \gamma(s) - q$로 두면 $q + k = \gamma(s) \in U$이고 $\lVert k \rVert \le c_0|s - t| < c_0\delta \le \delta_f$이다(순서 (4)의 (i), (iii)). [[linear-map|선형사상]]의 (T2)와 (T-배)에 의해 $A(k - (s - t)v) = Ak - (s - t)Av$이므로, 벡터의 계산으로

$$
\begin{aligned}
&f(\gamma(s)) - f(\gamma(t)) - (s - t)Av \\
&\quad = \bigl(f(q + k) - f(q) - Ak\bigr) \\
&\qquad + A\bigl(k - (s - t)v\bigr)
\end{aligned}
$$

이다. [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)과 [[operator-norm|연산자 노름]]의 (2)에 의해 그 노름은 $\varepsilon_1\lVert k \rVert + \lVert A \rVert_{\mathrm{op}}\varepsilon_2|s - t| \le \varepsilon_1c_0|s - t| + \tfrac{\varepsilon}{2}|s - t| = \varepsilon|s - t|$ 이하이다. 곡선 (1)의 (다)에서 (가)에 의해 $f \circ \gamma$는 $t$에서 미분가능하고 $(f \circ \gamma)'(t) = Av$이다.

**(2).** $ge_1 : U \to \mathbb{R}^1$은 정의에 의해 $\gamma(t)$에서 미분가능하고 모든 $k$에서 $D(ge_1)(\gamma(t))k = \langle c, k \rangle e_1$이다. (1)을 $ge_1$에 쓰면 $s$에서의 값이 $g(\gamma(s))e_1$인 곡선 $I \to \mathbb{R}^1$은 $t$에서 미분가능하고 그 미분계수는 $\langle c, \gamma'(t) \rangle e_1$이다. 이 곡선의 유일한 성분 함수는 $g \circ \gamma$이므로, 곡선의 미분가능의 정의에 의해 $g \circ \gamma$는 $t$에서 미분가능하고 $(g \circ \gamma)'(t)$는 그 미분계수의 $1$에서의 값 $\langle c, \gamma'(t) \rangle$이다.

**(3).** $\lVert v \rVert + 1$은 양수이므로([[norm-in-inner-product-space|노름]]의 (1)) 순서 (6)의 (i)과 (4)에 의해 $r$은 양수이고, $-r < 0 < r$이므로(순서 (3)의 (ii)) [[interval|구간]]의 (1)에 의해 $(-r, r)$는 $0$을 원소로 갖는 구간이다. $s \in (-r, r)$이면 절댓값의 (7)에 의해 $|s| < r$이고, 노름 (3)에 의해

$$
\begin{aligned}
\lVert (p + sv) - p \rVert &= |s|\lVert v \rVert \\
&\le |s|(\lVert v \rVert + 1) \\
&< r(\lVert v \rVert + 1) = \rho
\end{aligned}
$$

이다(순서 (4)의 (i), (iii)). 따라서 $p + sv \in B(p, \rho) \subseteq U$이다([[open-ball|열린 공]]의 정의와 노름 (3)).

$\lambda : (-r, r) \to \mathbb{R}^n$을 $\lambda(s) = p + sv$로 두면 곡선 (4)에 의해 $\lambda$는 미분가능하고 $\lambda'(0) = v$이며 $\lambda(0) = p$이다. (i): (1)을 $\gamma = \lambda$, $t = 0$에 쓰면 $f \circ \lambda$, 곧 $s$에서의 값이 $f(p + sv)$인 곡선은 $0$에서 미분가능하고 그 미분계수는 $Df(p)v$이다. (ii): (2)를 같은 $\lambda$에 쓰면 된다.

**(4).** $s$에서의 값이 $(1 - s)p + sq$인 곡선 $\lambda : [0, 1] \to \mathbb{R}^n$을 생각하자. 벡터의 계산으로 $(1 - s)p + sq = p + s(q - p)$이므로, 곡선 (4)에 의해 $\lambda$는 미분가능하고 모든 $s$에서 $\lambda'(s) = q - p$이다. $[0, 1]$은 구간이고(구간의 (1)) 가정에 의해 $\lambda$의 값은 모두 $U$에 든다. $s \in [0, 1]$마다 $f$가 $\lambda(s)$에서 미분가능하므로 (1)에 의해 $f \circ \lambda$는 $s$에서 미분가능하고 그 미분계수는 $Df(\lambda(s))(q - p)$이다. 따라서 $f \circ \lambda$는 $[0, 1]$에서 미분가능하고, 곡선 (2)에 의해 연속이다.
:::

## 예시와 반례

:::example[포물선을 따라 두 좌표의 곱을 읽기]
$\gamma(t) = (t, tt)$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$와 $g(x) = x_1x_2$인 $g : \mathbb{R}^2 \to \mathbb{R}$를 생각합니다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)에 의해 $\gamma'(t) = (1, 2t)$입니다. [[differentiation-rules-in-rn|전미분의 규칙]]의 (4)를 좌표 함수 $x_1$, $x_2$(그 벡터는 [[total-derivative|전미분]]의 (3), (5)에 의해 $e_1$, $e_2$)에 쓰면, $g$는 모든 점 $x$에서 미분가능하고 그 벡터는 $(x_2, x_1)$입니다. $\gamma(t) = (t, tt)$에서 그 벡터는 $(tt, t)$이므로 (2)에 의해

$$
(g \circ \gamma)'(t) = \langle (tt, t), (1, 2t) \rangle = 3tt
$$

입니다. 직접 계산하면 $g(\gamma(t)) = ttt$이고, 곱의 법칙으로 그 미분계수도 $3tt$입니다.
:::

:::counterexample[합성은 미분가능하지만 곡선은 미분가능하지 않은 예]
$\gamma(t) = (|t|, 0)$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$는 첫째 성분 $|t|$가 [[derivative|미분계수와 도함수]]의 (3)에 의해 $0$에서 미분가능하지 않으므로 $0$에서 미분가능하지 않습니다. 그러나 $g(x) = x_1x_1$이면 $g(\gamma(t)) = |t||t| = tt$이고([[absolute-value|절댓값]]의 (5)), 이 실함수는 $0$에서 미분가능하며 미분계수는 $0$입니다. 이때 $\gamma'(0)$이 없으므로 (2)의 식은 쓸 수 없고, 합성이 미분가능하다는 것만으로 곡선이 미분가능하다고 말할 수는 없습니다.
:::

## 확인 질문

:::check[$f$가 $p$에서 미분가능할 때, $s$에서의 값이 $f(p + se_j)$인 곡선의 $0$에서의 미분계수는 행렬 $[Df(p)]$의 무엇인가?]
(3)의 (i)에 의해 그 미분계수는 $Df(p)e_j$이고, [[matrix-of-a-linear-map|선형사상의 행렬]]의 정의에 의해 이것은 $[Df(p)]$의 $j$번째 열입니다.
:::

:::check[같은 점에서 같은 미분계수를 갖는 두 곡선을 따라가면 무엇이 같은가?]
두 곡선 $\gamma$, $\eta$가 $\gamma(t) = \eta(t)$이고 $\gamma'(t) = \eta'(t)$이며 $f$가 그 점에서 미분가능하면, (1)에 의해 $(f \circ \gamma)'(t) = Df(\gamma(t))\gamma'(t) = Df(\eta(t))\eta'(t) = (f \circ \eta)'(t)$입니다. 곧 $f$를 따라 읽은 값이 바뀌는 빠르기가 같습니다.
:::
