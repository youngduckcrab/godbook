---
title: 세로 단순 영역과 가로 단순 영역
title_en: Vertically and Horizontally Simple Regions
aliases: [세로 단순 영역, 가로 단순 영역, 단순 영역, 경계 곡선열, 조각마다 연속미분가능한 실함수, type I 영역, type II 영역, vertically simple region, horizontally simple region]
kind: definition
field: real-analysis
msc: ["26B15", "26B20"]
level: undergrad
summary: "a ≤ x ≤ b 에서 조각마다 연속미분가능한 두 함수 f ≤ g 의 그래프 사이에 있는 평면의 닫힌 집합을 세로 단순 영역, 좌표의 역할을 바꾼 것을 가로 단순 영역이라 하고, 아래 그래프·오른쪽 세로 변·위 그래프·왼쪽 세로 변을 차례로 도는 닫힌 곡선열을 그 경계 곡선열이라 한다. 이 영역은 콤팩트이고 조르당 가측이며, 그 위의 연속함수의 적분은 반복 적분이고, 경계 곡선열 위의 P dx 와 Q dy 는 그래프 위의 적분과 세로 변(가로 단순 영역에서는 가로 변) 위의 적분으로 계산되며 분할에 기대지 않는다. 변의 길이가 모두 양수인 닫힌 상자는 두 가지 단순 영역이고, 평면의 선분은 부피가 0 이다."
requires: [set, subset, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, real-valued-function, finite-sum-of-reals, linearity-and-order-of-finite-sums, partition-of-an-interval, derivative, limit-of-a-function, continuous-function, continuously-differentiable, square-root-exists, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, additivity-of-the-integral, real-function-space, rn-identifications-and-concatenation, euclidean-metric-on-rn, linear-map, continuity-of-maps-into-rn, continuous-map, subspace-and-continuity, composition-of-continuous-maps, continuity-agrees-with-analysis, compact-space, continuous-image-of-compact, closed-box-in-rn, set-of-content-zero, jordan-measurable-set, integral-over-a-jordan-measurable-set, iterated-integrals-on-a-box, region-between-two-graphs, curves-and-mean-value-inequality, curve-on-a-closed-interval, chain-of-curves, piecewise-continuously-differentiable-curve, open-set-in-metric-space, vector-field-and-line-integral, properties-of-line-integrals, reparametrization-and-line-integrals]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Definition 10.6.1 과 Definition 10.6.2 (p.128), Proposition 10.6.3, Theorem 10.6.4 뒤 type I·II·III 의 정의 (p.129), Figure 10.15 와 Theorem 10.6.4 의 type III 증명 (pp.129–130); 10.5절, Proposition 10.5.8 (p.126); 10.6.1소절 Exercises, Exercise 10.6.5 (p.133)"
    checked: original
    note: "출처는 Definition 10.6.1 에서 경계가 유한 개의 단순 닫힌 조각마다 매끄러운 경로의 상의 서로소인 합집합인 유계 연결 열린집합을 bounded domain with piecewise smooth boundary 라 하고, Definition 10.6.2 에서 경계의 양의 방향을 정한다. Theorem 10.6.4 뒤에서 그런 U 가 a < b 와 연속함수 f, g : [a, b] → ℝ 로 U = {(x, y) : a < x < b, f(x) < y < g(x)} 이면 type I, c < d 와 연속함수 h, k 로 U = {(x, y) : c < y < d, h(y) < x < k(y)} 이면 type II, 둘 다이면 type III 이라 하고, 직사각형과 원판이 type III 이라고 적는다. 이 항목의 세로 단순 영역과 가로 단순 영역은 type I 과 type II 에 해당하지만 세 가지가 다르다: 경계를 넣은 닫힌 집합 K 를 정의하고, f(x) ≤ g(x) 로 두어 f(x) = g(x) 인 점을 허락하며(출처의 type I 은 열린집합 {f(x) < y < g(x)} 로 주어지고, 증명이 쓰는 Proposition 10.5.8 은 (a, b) 의 모든 x 에서 f(x) < g(x) 를 가정한다), f, g 가 분할의 조각마다 연속미분가능하기를 요구한다. 출처의 type III 증명은 x 를 (x, f(x)) 와 (x, g(x)) 로 보내는 매개화를 경로로 쓰는데 type I 의 정의는 f, g 의 연속만 요구한다. 이 항목은 그래프가 곡선열이 되도록 조각마다 연속미분가능을 정의에 넣었다. 출처는 경계 ∂U 위의 적분을 양의 방향의 매개화로 정하고, 이 항목은 경계 곡선열을 곡선의 열로 직접 적고 방향을 정의하지 않는다. (5)의 (ii)의 ∫_{λ_x} P dx = 0 은 출처 증명의 'The one-form P dx integrates to zero along the straight vertical lines in the boundary (if there are any)' 이고, (5)의 (i)은 그것과 위 그래프의 방향을 바꾸는 계산을 진술로 올린 것이다. (6)의 (ii)의 ∫_{μ_y} Q dy = 0 은 출처의 'The form Q dy integrates to zero along horizontal lines' 이고, (6)의 (i)이 그 계산이다. 출처 Proposition 10.6.3 (p.129)은 경계가 null set(바깥 측도가 0 인 집합)이라는 것으로 영역이 Jordan measurable 임을 보이고, type III 증명 (p.130)은 Proposition 10.5.8 (p.126)로 U 가 Jordan measurable 이며 U 위의 적분이 ∫_a^b ∫_{f(x)}^{g(x)} 의 반복 적분이라는 것을 얻는다. 이 항목의 (2), (3)은 두 그래프 사이의 영역으로 보이며 출처의 Proposition 10.5.8 과 같은 길이다. (9)는 선분의 상에 대하여 유한 개의 상자로 덮는 '부피가 0 인 집합'을 진술한다. 반례 '가로 단순 영역이지만 세로 단순 영역이 아닌 집합'의 집합의 내부 {(x, y) : 0 < x < 1, √x < y < 1} 은 연속함수 f(x) = √x, g(x) = 1 로 쓰이므로 출처의 type I 의 꼴이다. 예시 '두 가지 자료로 주어지는 삼각형'의 삼각형은 출처 Exercise 10.6.5 (p.133)가 넓이를 묻는 삼각형에서 꼭짓점이 (0, 0), (1, 0), (1, 1) 인 경우이다."
  - ref: trench-real-analysis
    loc: "7.2 Iterated Integrals and Multiple Integrals, 'Integrals over More General Sets', 식 (7.2.17)–(7.2.22)와 Theorem 7.2.6, trench_real_analysis.tex:33587–33656; Example 7.2.6, trench_real_analysis.tex:33665–33712; Example 7.2.7, trench_real_analysis.tex:33716–33765; Example 7.2.8, trench_real_analysis.tex:33777–33798; Example 7.2.10, trench_real_analysis.tex:33924–33965"
    checked: original
    note: "Trench 는 식 (7.2.17)의 S = {(x, y) : u(y) ≤ x ≤ v(y), c ≤ y ≤ d} 꼴(이 항목의 가로 단순 영역의 꼴) 위의 적분을 Theorem 7.2.6 에서 반복 적분으로 쓰고, x 와 y 를 바꾼 식 (7.2.21)의 S = {(x, y) : u(x) ≤ y ≤ v(x), a ≤ x ≤ b} 꼴(세로 단순 영역의 꼴)에서 식 (7.2.22)를 적는다. 이 항목의 (3)의 (ii)와 (i)이 두 꼴의 반복 적분이다. 확인 질문 '$\\{(x, y) : 0 \\le x \\le 1,\\ x^2 \\le y \\le x\\}$의 넓이와 세로 변은?'의 집합은 Trench Example 7.2.6 (trench_real_analysis.tex:33665–33712)의 S = {(x, y) : y² ≤ x ≤ y, 0 ≤ y ≤ 1} 의 두 좌표를 맞바꾼 집합이고, Trench 는 같은 예에서 S 를 식 (7.2.21)의 꼴 {(x, y) : x ≤ y ≤ √x, 0 ≤ x ≤ 1} 로도 쓴다. 예시 '두 가지 자료로 주어지는 삼각형'은 Trench Example 7.2.10 이 삼각형 S = {(x, y) : 0 ≤ x ≤ y, 0 ≤ y ≤ 1} 을 {(x, y) : x ≤ y ≤ 1, 0 ≤ x ≤ 1} 로도 쓰는 것과 같은 발상이고, 이 예시의 삼각형은 Trench 의 S 의 두 좌표를 맞바꾼 집합이다. 예시 '꺾인 아래 그래프'는 Trench Example 7.2.7 이 S = {(x, y) : −1 ≤ x ≤ 1, 0 ≤ y ≤ 1 + |x|} 를 꺾이는 점 x = 0 에서 S₁, S₂ 로 나누어 적분하는 것과 같은 발상(그래프가 꺾이는 점에서 나눈다)이다. (2)의 vol(K) = ∫_a^b (g − f) 는 Trench Example 7.2.8 이 y = x² + 1 과 y = 9 − x² 사이의 넓이를 ∫_{−2}^{2} ((9 − x²) − (x² + 1)) dx 로 구하는 것과 같은 계산이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예의 값(꺾인 그래프의 7/3, 가로 영역의 1/3, 2/3)과 출처 위치(Trench Example 7.2.6)를 표본 확인했고, 이름 '그린 등식'을 쓰지 않게 한 고침을 word-diff 로 읽었다."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$의 원소 $(x, y)$, 함수 $P : U \to \mathbb{R}$의 값 $P(x, y)$, 벡터장의 선적분과 그 표기 $\int_\Gamma P\,dx + Q\,dy$, $\int_\Gamma P\,dx$, $\int_\Gamma Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, $\mathbb{R}^2$의 부분집합 위의 함수 $F$의 $(x, y)$에서의 값도 $F(x, y)$로 쓴다. 전단사 $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$($\varphi(s, t)$는 $\mathbb{R}^2$의 원소 $(s, t)$이다)는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (3)의 것이다. $[a, b]$의 분할과 그 점은 [[partition-of-an-interval|구간의 분할]]의 것이고, 실함수의 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]]의 것이다. 곡선, 연속미분가능한 곡선과 그 시작점, 끝점, 상, 선분 곡선 $\sigma_{p,q}$, 뒤집은 곡선 $\gamma^-$, 그래프 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 곡선열, 이은 곡선열, 뒤집은 곡선열, 닫힌 곡선열, "$S$ 안의" 곡선열은 [[chain-of-curves|곡선열]]의 것이며, 조각마다 연속미분가능한 곡선 $\gamma$와 곡선열 $\gamma_T$는 [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]]의 것이다. 닫힌 상자는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이며, 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이고, 리만 적분가능과 $\int_K F$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. 좌표 맞바꾸기 $\tau_{1,2}$는 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (3)의 것이다. $\mathbb{R}^2$에는 유클리드 거리와 그 거리위상을 주고, 콤팩트 부분집합은 [[compact-space]]의 것이다.

**조각마다 연속미분가능한 실함수.** $a < b$인 실수 $a$, $b$와 점이 $a_0, \dots, a_m$인 $[a, b]$의 분할 $T$, 함수 $u : [a, b] \to \mathbb{R}$가 있다고 하자. $1 \le i \le m$인 모든 정수 $i$에서 $u$를 $[a_{i-1}, a_i]$로 제한한 함수 $u_i$가 연속미분가능할 때, $u$가 **$T$에 대해 조각마다 연속미분가능하다**고 한다. 이때 $u_i$의 도함수를 $u_i'$으로 쓴다. 분할점 $a_i$에서 $u_i'(a_i)$와 $u_{i+1}'(a_i)$는 다를 수 있다.

**세로 단순 영역.** 다섯 가지 $(a, b, T, f, g)$가 다음을 만족할 때 이것을 **세로 단순 영역의 자료**라 한다: $a < b$인 실수 $a$, $b$와 점이 $a_0, \dots, a_m$인 $[a, b]$의 분할 $T$가 있고, $f, g : [a, b] \to \mathbb{R}$가 $T$에 대해 조각마다 연속미분가능하며, $[a, b]$의 모든 $x$에서 $f(x) \le g(x)$이다. 그 자료가 정하는 집합
$$
\begin{aligned}
K = \{&(x, y) \in \mathbb{R}^2 : a \le x \le b, \\
&f(x) \le y \le g(x)\}
\end{aligned}
$$
을 **세로 단순 영역**(vertically simple region)이라 한다. 곧 $\mathbb{R}^2$의 부분집합이 세로 단순 영역인 것은 정확히 어떤 세로 단순 영역의 자료가 정하는 집합일 때이다. $1 \le i \le m$에서 $f_i$와 $g_i$의 그래프 곡선([[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (8)의 (i))을 $\beta_i, \theta_i : [a_{i-1}, a_i] \to \mathbb{R}^2$로 쓰고, $x \in [a, b]$이면 세로 선분 곡선
$$
\lambda_x = \sigma_{(x, f(x)),\, (x, g(x))}
$$
을 쓴다. 곡선 $2m + 2$개로 된 곡선열
$$
\begin{aligned}
\Gamma = \bigl(&\beta_1, \dots, \beta_m,\ \lambda_b, \\
&\theta_m^-, \dots, \theta_1^-,\ \lambda_a^-\bigr)
\end{aligned}
$$
를 자료 $(a, b, T, f, g)$의 **경계 곡선열**(boundary chain)이라 한다(아래 (4)에 의해 곡선열이다). 아래 그래프를 왼쪽에서 오른쪽으로, 오른쪽 세로 변을 위로, 위 그래프를 오른쪽에서 왼쪽으로, 왼쪽 세로 변을 아래로 가는 곡선열이다. $\lambda_a^- = \sigma_{(a, g(a)),\, (a, f(a))}$이다.

**가로 단순 영역.** 같은 조건을 만족하는 $(c, d, T, f, g)$, 곧 $c < d$인 실수 $c$, $d$, 점이 $c_0, \dots, c_m$인 $[c, d]$의 분할 $T$, $T$에 대해 조각마다 연속미분가능하고 $[c, d]$의 모든 $y$에서 $f(y) \le g(y)$인 $f, g : [c, d] \to \mathbb{R}$를 **가로 단순 영역의 자료**라 하고, 그것이 정하는 집합
$$
\begin{aligned}
K = \{&(x, y) \in \mathbb{R}^2 : c \le y \le d, \\
&f(y) \le x \le g(y)\}
\end{aligned}
$$
을 **가로 단순 영역**(horizontally simple region)이라 한다. $1 \le i \le m$에서 $f_i$와 $g_i$의 좌표를 뒤바꾼 그래프 곡선(같은 항목의 (8)의 (ii))을 $\hat{\beta}_i, \hat{\theta}_i : [c_{i-1}, c_i] \to \mathbb{R}^2$로 쓰고, $y \in [c, d]$이면 가로 선분 곡선 $\mu_y = \sigma_{(f(y), y),\, (g(y), y)}$를 쓴다. 곡선열
$$
\begin{aligned}
\Gamma = \bigl(&\mu_c,\ \hat{\theta}_1, \dots, \hat{\theta}_m, \\
&\mu_d^-,\ \hat{\beta}_m^-, \dots, \hat{\beta}_1^-\bigr)
\end{aligned}
$$
를 자료 $(c, d, T, f, g)$의 **경계 곡선열**이라 한다. 아래 변을 오른쪽으로, 오른쪽 그래프를 위로, 위 변을 왼쪽으로, 왼쪽 그래프를 아래로 간다.

글자 $\beta_i$, $\theta_i$, $\lambda_x$, $\hat{\beta}_i$, $\hat{\theta}_i$, $\mu_y$는 자료와 함께 쓰는 이름이다. 경계 곡선열의 방향("왼쪽으로" 등)은 설명의 말이고, 이 사이트는 경계의 방향을 따로 정의하지 않는다.

다음이 성립한다.

1. (조각마다 연속미분가능한 실함수) $a < b$이고 $u : [a, b] \to \mathbb{R}$가 점이 $a_0, \dots, a_m$인 $[a, b]$의 분할 $T$에 대해 조각마다 연속미분가능하다고 하자.
   - (i) $x$에서의 값이 $(x, u(x))$인 곡선 $\psi_u : [a, b] \to \mathbb{R}^2$와 $(u(x), x)$인 곡선 $\hat{\psi}_u : [a, b] \to \mathbb{R}^2$는 $T$에 대해 조각마다 연속미분가능하고, $(\psi_u)_T$는 $u_1, \dots, u_m$의 그래프 곡선의 곡선열, $(\hat{\psi}_u)_T$는 좌표를 뒤바꾼 그래프 곡선의 곡선열이다. $\psi_u$, $\hat{\psi}_u$는 이 항목 안의 이름이다.
   - (ii) $u$는 [[continuous-function|연속함수]]이다.
   - (iii) $u$가 $[a, b]$에서 연속미분가능하면 $u$는 $[a, b]$의 모든 분할에 대해 조각마다 연속미분가능하고, 모든 $i$에서 $u_i'$은 $u'$을 $[a_{i-1}, a_i]$로 제한한 것이다.
2. (콤팩트, 조르당 가측, 부피) $K$가 자료 $(a, b, T, f, g)$가 정하는 세로 단순 영역이면 $K$는 [[region-between-two-graphs|두 그래프 사이의 영역]]의 (5)의 $W_0$($g_0 = f$, $h_0 = g$)과 같다. $K$가 자료 $(c, d, T, f, g)$가 정하는 가로 단순 영역이면, 같은 (5)의 $W_0$을 $[c, d]$와 $g_0 = f$, $h_0 = g$로 만들 때 $K = \tau_{1,2}(W_0)$이다. 어느 경우에도 $K$는 $\mathbb{R}^2$의 공집합이 아닌 콤팩트 부분집합이고 조르당 가측이며, $g - f$는 리만 적분가능하고 $\operatorname{vol}(K) = \int_a^b (g - f)$(가로이면 $\int_c^d (g - f)$)이다.
3. (반복 적분) $F : K \to \mathbb{R}$가 연속이라 하자. 그러면 $F$는 $K$ 위에서 리만 적분가능하다.
   - (i) $K$가 자료 $(a, b, T, f, g)$의 세로 단순 영역이면, $f(x) < g(x)$인 $x$에서 $\int_{f(x)}^{g(x)} F(x, y)\,dy$, $f(x) = g(x)$인 $x$에서 $0$을 값으로 갖는 함수 $G_0 : [a, b] \to \mathbb{R}$는 리만 적분가능하고 $\int_K F = \int_a^b G_0$이다.
   - (ii) $K$가 자료 $(c, d, T, f, g)$의 가로 단순 영역이면, $f(y) < g(y)$인 $y$에서 $\int_{f(y)}^{g(y)} F(x, y)\,dx$, $f(y) = g(y)$인 $y$에서 $0$을 값으로 갖는 함수 $H_0 : [c, d] \to \mathbb{R}$는 리만 적분가능하고 $\int_K F = \int_c^d H_0$이다.

   $G_0$, $H_0$은 이 번호 안의 이름이다.
4. (경계 곡선열) 세로 단순 영역의 자료 $(a, b, T, f, g)$의 경계 곡선열 $\Gamma$는 $(a, f(a))$에서 $(a, f(a))$로 가는 닫힌 곡선열이고, 그 상은 $K$의 부분집합이다. 모든 $x \in [a, b]$에서 $\lambda_x$는 $K$ 안의 곡선이다. 가로 단순 영역의 자료 $(c, d, T, f, g)$의 경계 곡선열은 $(f(c), c)$에서 $(f(c), c)$로 가는 닫힌 곡선열이고 그 상은 $K$의 부분집합이며, 모든 $y \in [c, d]$에서 $\mu_y$는 $K$ 안의 곡선이다. 따라서 $U \subseteq \mathbb{R}^2$이고 $K \subseteq U$이면 경계 곡선열과 $\lambda_x$, $\mu_y$는 $U$ 안에 있다.
5. (세로 단순 영역의 경계 곡선열 위의 적분) $(a, b, T, f, g)$가 세로 단순 영역의 자료, $K$가 그 영역, $\Gamma$가 그 경계 곡선열이고, $U$가 $K \subseteq U$인 $\mathbb{R}^2$의 열린집합, $P, Q : U \to \mathbb{R}$가 연속이라 하자. 그러면 $x$에서의 값이 $P(x, f(x))$, $P(x, g(x))$인 함수 $[a, b] \to \mathbb{R}$와, $1 \le i \le m$에서 $x$에서의 값이 $Q(x, f(x))f_i'(x)$, $Q(x, g(x))g_i'(x)$인 함수 $[a_{i-1}, a_i] \to \mathbb{R}$는 연속이고 리만 적분가능하며, 다음이 성립한다.
   - (i)
     $$
     \begin{aligned}
     &\int_\Gamma P\,dx \\
     &\quad = \int_a^b P(x, f(x))\,dx \\
     &\qquad - \int_a^b P(x, g(x))\,dx.
     \end{aligned}
     $$
   - (ii) $x \in [a, b]$이면 $\int_{\lambda_x} P\,dx = 0$이고
     $$
     \begin{aligned}
     &\int_{\lambda_x} Q\,dy \\
     &= \int_0^1 Q\bigl(x, f(x) \\
     &\qquad + s(g(x) - f(x))\bigr) \\
     &\qquad \cdot (g(x) - f(x))\,ds
     \end{aligned}
     $$
     이다.
   - (iii)
     $$
     \begin{aligned}
     &\int_\Gamma Q\,dy \\
     &= \sum_{i=1}^{m} \int_{a_{i-1}}^{a_i} Q(x, f(x)) \\
     &\qquad\qquad \cdot f_i'(x)\,dx \\
     &\quad - \sum_{i=1}^{m} \int_{a_{i-1}}^{a_i} Q(x, g(x)) \\
     &\qquad\qquad \cdot g_i'(x)\,dx \\
     &\quad + \int_{\lambda_b} Q\,dy - \int_{\lambda_a} Q\,dy.
     \end{aligned}
     $$
6. (가로 단순 영역의 경계 곡선열 위의 적분) $(c, d, T, f, g)$가 가로 단순 영역의 자료이고 $K$, $\Gamma$, $U$, $P$, $Q$가 (5)와 같다고 하자. 그러면 (5)에서와 같이 아래 식의 피적분함수는 연속이고 리만 적분가능하며, 다음이 성립한다.
   - (i)
     $$
     \begin{aligned}
     &\int_\Gamma Q\,dy \\
     &\quad = \int_c^d Q(g(y), y)\,dy \\
     &\qquad - \int_c^d Q(f(y), y)\,dy.
     \end{aligned}
     $$
   - (ii) $y \in [c, d]$이면 $\int_{\mu_y} Q\,dy = 0$이고
     $$
     \begin{aligned}
     &\int_{\mu_y} P\,dx \\
     &= \int_0^1 P\bigl(f(y) \\
     &\qquad + s(g(y) - f(y)), y\bigr) \\
     &\qquad \cdot (g(y) - f(y))\,ds
     \end{aligned}
     $$
     이다.
   - (iii)
     $$
     \begin{aligned}
     &\int_\Gamma P\,dx \\
     &= \sum_{i=1}^{m} \int_{c_{i-1}}^{c_i} P(g(y), y) \\
     &\qquad\qquad \cdot g_i'(y)\,dy \\
     &\quad - \sum_{i=1}^{m} \int_{c_{i-1}}^{c_i} P(f(y), y) \\
     &\qquad\qquad \cdot f_i'(y)\,dy \\
     &\quad + \int_{\mu_c} P\,dx - \int_{\mu_d} P\,dx.
     \end{aligned}
     $$
7. (영역이 정하는 것과 분할에 무관함)
   - (i) 두 세로 단순 영역의 자료 $(a, b, T, f, g)$와 $(a', b', T', f', g')$이 같은 집합 $K$를 정하면 $a = a'$, $b = b'$, $f = f'$, $g = g'$이다. 가로 단순 영역의 자료에서도 같다.
   - (ii) (i)의 두 자료의 경계 곡선열을 $\Gamma$, $\Gamma'$이라 하고 $U$, $P$, $Q$가 (5)와 같으면 $\int_\Gamma P\,dx = \int_{\Gamma'} P\,dx$, $\int_\Gamma Q\,dy = \int_{\Gamma'} Q\,dy$이고 따라서 $\int_\Gamma P\,dx + Q\,dy = \int_{\Gamma'} P\,dx + Q\,dy$이다. 가로 단순 영역의 두 자료에서도 같다.

   곧 세로 단순 영역 $K$의 경계 곡선열 위의 선적분은 $K$만으로 정해지고, 가로 단순 영역에서도 그렇다. 한 집합이 세로 단순 영역이면서 가로 단순 영역일 때 두 경계 곡선열의 적분이 같은지는 이 번호가 말하지 않는다.
8. (닫힌 상자) $a < b$, $c < d$인 실수로 $E = \{(x, y) : a \le x \le b,\ c \le y \le d\}$라 하자. $E$는 $(a, c)$와 $(b, d)$가 정하는 비퇴화 닫힌 상자이고, 값이 $c$와 $d$인 상수함수로 만든 자료 $(a, b, \{a, b\}, c, d)$의 세로 단순 영역이며, 값이 $a$와 $b$인 상수함수로 만든 자료 $(c, d, \{c, d\}, a, b)$의 가로 단순 영역이다. $U$, $P$, $Q$가 (5)와 같고 $E \subseteq U$이면, 두 경계 곡선열을 따른 $P\,dx$, $Q\,dy$, $P\,dx + Q\,dy$의 적분은 각각 $(a, c), (b, c), (b, d), (a, d), (a, c)$를 차례로 잇는 꺾은선
   $$
   \begin{aligned}
   \Pi = \bigl(&\sigma_{(a, c), (b, c)},\ \sigma_{(b, c), (b, d)}, \\
   &\sigma_{(b, d), (a, d)},\ \sigma_{(a, d), (a, c)}\bigr)
   \end{aligned}
   $$
   를 따른 적분과 같다.
9. (선분은 부피가 $0$이다) $p, q \in \mathbb{R}^2$이면 $\sigma_{p,q}$의 상은 부피가 $0$인 집합이고, 조르당 가측이며 부피가 $0$이다.
:::

:::english
Let $a < b$ and let $T$ be a partition of $[a, b]$ with points $a_0, \dots, a_m$. A function $u : [a, b] \to \mathbb{R}$ is **piecewise continuously differentiable with respect to $T$** if each restriction $u_i$ of $u$ to $[a_{i-1}, a_i]$ is continuously differentiable. If $f, g : [a, b] \to \mathbb{R}$ are piecewise continuously differentiable with respect to $T$ and $f \le g$, the set $K = \{(x, y) : a \le x \le b,\ f(x) \le y \le g(x)\}$ is a **vertically simple region** with data $(a, b, T, f, g)$, and its **boundary chain** is $(\beta_1, \dots, \beta_m, \lambda_b, \theta_m^-, \dots, \theta_1^-, \lambda_a^-)$, where $\beta_i$, $\theta_i$ are the graph curves of $f_i$, $g_i$ and $\lambda_x$ is the segment curve from $(x, f(x))$ to $(x, g(x))$. **Horizontally simple regions** $\{(x, y) : c \le y \le d,\ f(y) \le x \le g(y)\}$ and their boundary chains $(\mu_c, \hat{\theta}_1, \dots, \hat{\theta}_m, \mu_d^-, \hat{\beta}_m^-, \dots, \hat{\beta}_1^-)$ are defined with the roles of the coordinates exchanged.

1. A piecewise continuously differentiable $u$ is continuous; its graph map is a piecewise continuously differentiable curve whose chain consists of the graph curves of the pieces.
2. $K$ is a nonempty compact Jordan measurable set and $\operatorname{vol}(K) = \int (g - f)$.
3. For continuous $F$ on $K$, $\int_K F$ is the iterated integral (inner integral $0$ where $f = g$).
4. The boundary chain is a closed chain whose image lies in $K$.
5. For a vertically simple region and continuous $P$, $Q$ on an open $U \supseteq K$: $\int_\Gamma P\,dx = \int_a^b P(x, f(x))\,dx - \int_a^b P(x, g(x))\,dx$; $P\,dx$ integrates to $0$ on $\lambda_x$ and $\int_{\lambda_x} Q\,dy = \int_0^1 Q(x, f(x) + s(g(x) - f(x)))(g(x) - f(x))\,ds$; and $\int_\Gamma Q\,dy = \sum_i \int Q(x, f(x)) f_i'(x)\,dx - \sum_i \int Q(x, g(x)) g_i'(x)\,dx + \int_{\lambda_b} Q\,dy - \int_{\lambda_a} Q\,dy$.
6. The same with the coordinates exchanged for horizontally simple regions.
7. The set $K$ determines $a$, $b$, $f$, $g$; the line integrals along the boundary chain do not depend on the partition.
8. A nondegenerate closed box is both kinds of region, and both boundary chains give the same integrals as the rectangle polygon.
9. The image of a segment curve in $\mathbb{R}^2$ has content zero.
:::

## 직관

세로 단순 영역은 $a \le x \le b$에서 세로선으로 잘랐을 때 단면이 늘 선분 하나(또는 점 하나)인 영역입니다. $x$를 $a$에서 $b$까지 움직이면 단면 $\{(x, y) : f(x) \le y \le g(x)\}$이 영역을 빈틈없이 쓸고 지나가므로, 그 위의 적분은 단면마다 적분한 뒤 $x$로 적분하는 반복 적분이 됩니다((3)).

경계 곡선열은 영역의 가장자리를 한 바퀴 도는 곡선들의 열입니다. 아래 그래프를 따라 오른쪽으로 가고, 오른쪽 세로 변을 따라 올라가고, 위 그래프를 따라 왼쪽으로 돌아오고, 왼쪽 세로 변을 따라 내려옵니다. 세로 변 위에서는 $x$가 변하지 않으므로 $P\,dx$의 적분이 $0$이고((5)의 (ii)), 그래서 $\int_\Gamma P\,dx$는 두 그래프 위의 적분의 차만 남습니다((5)의 (i)). $Q\,dy$의 적분은 그래프 위에서 기울기 $f_i'$, $g_i'$을 곱한 적분과 두 세로 변 위의 적분으로 나뉩니다((5)의 (iii)).

$f$와 $g$가 연속이기만 하면 영역과 반복 적분은 뜻이 있지만, 그래프를 곡선으로 따라가려면 미분할 수 있어야 합니다. 그래서 그래프가 몇 군데에서 꺾이는 것은 허락하고(분할 $T$의 점에서), 조각마다 연속미분가능하기를 요구했습니다. $f(a) = g(a)$이면 왼쪽 세로 변 $\lambda_a$는 한 점에 머무는 상수 곡선이 되고, 그 위의 적분은 $0$입니다. 이런 영역(예: 삼각형)도 허락합니다.

## 증명

:::idea
집합과 적분에 관한 (2), (3)은 이미 있는 "두 그래프 사이의 영역"에 맞추면 되고, 가로 단순 영역은 두 좌표를 맞바꾸어 세로 쪽으로 옮깁니다. 선적분의 계산 (5), (6)은 곡선열을 네 토막(아래 그래프, 오른쪽 변, 위 그래프, 왼쪽 변)으로 나누어 토막마다 그래프 곡선의 공식과 선분 공식을 쓰는 것이고, 분할에 무관함 (7)은 그래프 사상이 조각마다 연속미분가능한 곡선 하나라는 데서 나옵니다.
:::

:::proof
"곡선 ($n$)", "곡선열 ($n$)", "조각 ($n$)", "벡터장 ($n$)", "성질 ($n$)", "다시 매기기 ($n$)", "영역 ($n$)"은 차례로 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]], [[chain-of-curves|곡선열]], [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]], [[vector-field-and-line-integral|벡터장의 선적분]], [[properties-of-line-integrals|선적분의 성질]], [[reparametrization-and-line-integrals|다시 매기기와 선적분]], [[region-between-two-graphs|두 그래프 사이의 영역]]의 번호이다. $\mathbb{R}^2$의 원소의 합과 실수배는 자리마다 계산한다([[real-function-space|실숫값 함수의 공간]]). 그래서 실수 $x$, $y$, $y'$, $s$에 대하여 $(x, y) + s\bigl((x, y') - (x, y)\bigr) = (x, y + s(y' - y))$이다([[real-number-arithmetic|실수의 계산 법칙]]).

**1의 증명.** (i): $1 \le i \le m$이면 $a_{i-1} < a_i$이고([[partition-of-an-interval|구간의 분할]]의 (2)), $\psi_u$를 $[a_{i-1}, a_i]$로 제한한 곡선은 $x$에서의 값이 $(x, u_i(x))$이므로 연속미분가능한 $u_i$의 그래프 곡선이며 곡선 (8)의 (i)에 의해 연속미분가능한 곡선이다. 따라서 $\psi_u$는 $T$에 대해 조각마다 연속미분가능하고 $(\psi_u)_T$의 $i$번째 곡선은 $u_i$의 그래프 곡선이다. $\hat{\psi}_u$도 곡선 (8)의 (ii)로 같다.

(ii): 조각 (1)에 의해 $\psi_u$는 연속이다. $\psi_u$의 둘째 성분 함수는 $u$이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)에 의해 $u : [a, b] \to \mathbb{R}$는 위상의 뜻으로 연속이고, [[continuity-agrees-with-analysis|두 연속의 일치]]의 (3)에 의해 해석학 입문의 뜻의 연속함수이다.

(iii): [[continuously-differentiable|연속미분가능한 함수]]의 (2)를 $J = [a_{i-1}, a_i]$에 쓴다.

**2의 증명.** 세로: $(x, y)$는 $\varphi(x, y)$이므로 $K$와 영역 (5)의 $W_0$은 같은 조건으로 정한 같은 집합이다. (1)의 (ii)에 의해 $f$, $g$는 연속함수이므로 영역 (5)에 의해 $K$는 콤팩트이고 조르당 가측이며 $g - f$는 리만 적분가능하고 $\operatorname{vol}(K) = \int_a^b (g - f)$이다. $(a, f(a)) \in K$이므로 공집합이 아니다.

가로: $\tau = \tau_{1,2}$는 $\mathbb{R}^2$의 원소 $(s, t)$를 $(t, s)$로 보낸다. 그래서 $\tau(W_0) = \{(t, s) : c \le s \le d,\ f(s) \le t \le g(s)\}$이고 이름을 $s = y$, $t = x$로 바꾸면 $K$이다. 영역 (5)에 의해 $W_0$은 콤팩트이고 조르당 가측이며 $\operatorname{vol}(W_0) = \int_c^d (g - f)$이다. [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (3)의 (i)에 의해 $\tau$는 선형사상이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (iii)에 의해 연속이고, [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)에 의해 $K = \tau(W_0)$은 콤팩트이다. 영역 (4)의 (i)에 의해 $K$는 조르당 가측이고 $\operatorname{vol}(K) = \operatorname{vol}(W_0)$이다. $(f(c), c) \in K$이다.

**3의 증명.** (i): (2)에 의해 $K = W_0$이고, 영역 (5)의 $G_0$은 $F(\varphi(x, y)) = F(x, y)$로 쓴 이 $G_0$과 같으므로 영역 (5)가 결론이다.

(ii): $\tau$는 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $F \circ \tau : W_0 \to \mathbb{R}$는 연속이다(정의역에는 부분공간 위상을 주고 [[subspace-and-continuity|부분공간 위상과 연속]]의 (2), (3)으로 정의역과 공역을 맞춘다). $(F \circ \tau)(\varphi(s, t)) = F(t, s)$이므로 영역 (5)를 $F \circ \tau$에 쓰면 $F \circ \tau$는 $W_0$ 위에서 리만 적분가능하고 $\int_{W_0} F \circ \tau = \int_c^d H_0$이다(적분 변수의 이름 $t$를 $x$로, $s$를 $y$로 바꾼다). 영역 (4)의 (ii)에 의해 $F$는 $\tau(W_0) = K$ 위에서 리만 적분가능하고 $\int_K F = \int_{W_0} F \circ \tau$이다.

**4의 증명.** 세로: (1)의 (i)에 의해 $(\psi_f)_T = (\beta_1, \dots, \beta_m)$은 $(a, f(a))$에서 $(b, f(b))$로 가는 곡선열이고, $(\psi_g)_T = (\theta_1, \dots, \theta_m)$은 $(a, g(a))$에서 $(b, g(b))$로 가는 곡선열이다. 곡선열 (4)에 의해 $(\theta_m^-, \dots, \theta_1^-)$은 $(b, g(b))$에서 $(a, g(a))$로 가는 곡선열이다. 곡선 (3)에 의해 $\lambda_b$는 $(b, f(b))$에서 $(b, g(b))$로, 곡선 (4)에 의해 $\lambda_a^-$는 $(a, g(a))$에서 $(a, f(a))$로 가는 곡선이다. 앞 토막의 끝점이 다음 토막의 시작점이므로, 곡선열 (1)과 (3)을 세 번 쓰면 $\Gamma$는 이 네 곡선열을 차례로 이은 곡선열이고 $(a, f(a))$에서 $(a, f(a))$로 가는 닫힌 곡선열이다. 상은 네 상의 합집합이다(곡선열 (3), (4)). $\beta_i$의 상은 $\{(x, f(x)) : a_{i-1} \le x \le a_i\} \subseteq K$이고 $\theta_i$의 상도 그렇다. $x \in [a, b]$이고 $0 \le s \le 1$이면 $\lambda_x(s) = (x, f(x) + s(g(x) - f(x)))$이고, $0 \le s(g(x) - f(x)) \le g(x) - f(x)$이므로([[order-properties-of-reals|순서의 성질]]) 둘째 좌표가 $f(x)$ 이상 $g(x)$ 이하이다. 그래서 $\lambda_x$는 $K$ 안의 곡선이고, $\lambda_a^-$의 상은 $\lambda_a$의 상이다(곡선 (4)). 가로도 좌표의 자리만 바꾸어 같다: $(\mu_c)$, $(\hat{\theta}_1, \dots, \hat{\theta}_m)$, $(\mu_d^-)$, $(\hat{\beta}_m^-, \dots, \hat{\beta}_1^-)$이 차례로 $(f(c), c) \to (g(c), c) \to (g(d), d) \to (f(d), d) \to (f(c), c)$를 잇는다.

**5의 증명.** 연속: $\psi_f$는 연속이고((1)의 (ii)의 증명) 값이 $K \subseteq U$에 있으므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)과 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $x$에서의 값이 $P(x, f(x))$인 함수는 연속이고, [[continuity-agrees-with-analysis|두 연속의 일치]]의 (3)으로 연속함수이며 [[continuous-implies-integrable|연속함수는 적분가능하다]]의 (1)에 의해 리만 적분가능하다. $g$와 $Q$, 조각 위의 함수도 같고, $f_i'$, $g_i'$은 연속이므로 곱도 연속이다.

(4)에 의해 모든 곡선이 $U$ 안에 있다. $P$와 값이 $0$인 상수함수, 또 값이 $0$인 상수함수와 $Q$로 만든 두 벡터장에 성질 (4)의 (ii)를 세 번, 곡선열의 선적분의 정의(벡터장의 정의 뒤 식)를 $(\beta_1, \dots, \beta_m)$에, 성질 (5)를 $(\theta_m^-, \dots, \theta_1^-) = ((\theta_1, \dots, \theta_m))^-$에 쓰면, 두 벡터장 어느 쪽 $F$에서도
$$
\begin{aligned}
\int_\Gamma F &= \sum_{i=1}^{m} \int_{\beta_i} F + \int_{\lambda_b} F \\
&\quad - \sum_{i=1}^{m} \int_{\theta_i} F - \int_{\lambda_a} F
\end{aligned}
$$
이다. 마지막 항은 성질 (5)로 $\int_{\lambda_a^-} F = -\int_{\lambda_a} F$를 쓴 것이다.

(ii): 곡선 (3)에 의해 $\lambda_x(s) = (x, f(x) + s(g(x) - f(x)))$이고 $\lambda_x'(s) = (0, g(x) - f(x))$이다. 첫째 성분이 상수이므로 벡터장 (3)의 (ii)에 의해 $\int_{\lambda_x} P\,dx = 0$이고, 벡터장 (3)의 (i)의 식이 $Q\,dy$의 식이다.

(i): 벡터장 (4)의 (i)에 의해 $\int_{\beta_i} P\,dx = \int_{a_{i-1}}^{a_i} P(x, f(x))\,dx$, $\int_{\theta_i} P\,dx = \int_{a_{i-1}}^{a_i} P(x, g(x))\,dx$이고, (ii)에 의해 세로 변의 항은 $0$이다. [[additivity-of-the-integral|적분의 구간 덧셈]]의 (3)에 의해 $\sum_{i=1}^{m} \int_{a_{i-1}}^{a_i} P(x, f(x))\,dx = \int_a^b P(x, f(x))\,dx$이고 $g$도 같다.

(iii): 벡터장 (4)의 (i)에 의해 $\int_{\beta_i} Q\,dy = \int_{a_{i-1}}^{a_i} Q(x, f(x))\,f_i'(x)\,dx$, $\int_{\theta_i} Q\,dy = \int_{a_{i-1}}^{a_i} Q(x, g(x))\,g_i'(x)\,dx$이다. 위의 식에 넣는다.

**6의 증명.** 5의 증명에서 좌표의 자리를 바꾼다. 같은 이유로
$$
\begin{aligned}
\int_\Gamma F &= \int_{\mu_c} F + \sum_{i=1}^{m} \int_{\hat{\theta}_i} F \\
&\quad - \int_{\mu_d} F - \sum_{i=1}^{m} \int_{\hat{\beta}_i} F
\end{aligned}
$$
이다. $\mu_y(s) = (f(y) + s(g(y) - f(y)), y)$이고 $\mu_y'(s) = (g(y) - f(y), 0)$이므로 벡터장 (3)의 (ii)에 의해 $\int_{\mu_y} Q\,dy = 0$이고 (3)의 (i)이 (ii)의 식이다. 벡터장 (4)의 (ii)에 의해 $\int_{\hat{\theta}_i} Q\,dy = \int_{c_{i-1}}^{c_i} Q(g(y), y)\,dy$, $\int_{\hat{\theta}_i} P\,dx = \int_{c_{i-1}}^{c_i} P(g(y), y)\,g_i'(y)\,dy$이고 $\hat{\beta}_i$와 $f$도 같다. 적분의 구간 덧셈의 (3)으로 (i)이, 위의 식에 넣어 (iii)이 나온다.

**7의 증명.** (i): (2)에 의해 $K$의 점 $(x, y)$에서 $a \le x \le b$이고 $(a, f(a))$, $(b, f(b)) \in K$이므로, $a$와 $b$는 $K$의 점의 첫째 좌표 전체의 집합의 최솟값과 최댓값이다. $a \le x \le b$이면 $(x, y) \in K$인 $y$ 전체의 집합은 $\{y : f(x) \le y \le g(x)\}$이고 그 최솟값과 최댓값이 $f(x)$, $g(x)$이다. 두 $\mathbb{R}^2$의 원소가 같은 것은 정확히 두 자리의 값이 같을 때이므로, 같은 $K$를 정하는 두 자료에서 이 값들이 같다. 가로도 둘째 좌표와 첫째 좌표의 역할을 바꾸어 같다.

(ii): (i)에 의해 두 자료는 분할만 다르다. 5의 증명의 첫 식과 같이 $\int_\Gamma F = \int_{(\psi_f)_T} F + \int_{\lambda_b} F - \int_{(\psi_g)_T} F - \int_{\lambda_a} F$이고 $\Gamma'$도 $T'$으로 같다. $\psi_f$는 $T$에 대해서도 $T'$에 대해서도 조각마다 연속미분가능하고((1)의 (i)) 상이 $K \subseteq U$에 있으므로, 다시 매기기 (4)에 의해 $\int_{(\psi_f)_T} F = \int_{(\psi_f)_{T'}} F$이고 $g$도 같다. 세로 변은 두 자료에서 같은 곡선이다. 가로도 $\hat{\psi}$로 같다. 마지막 등식은 벡터장 (3)의 (i)이다.

**8의 증명.** [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (7)의 (ii)에 의해 $E$는 $\varphi(a, c) = (a, c)$와 $\varphi(b, d) = (b, d)$가 정하는 닫힌 상자이고 $a < b$, $c < d$이므로 비퇴화이다. [[partition-of-an-interval|구간의 분할]]의 (4)에 의해 $\{a, b\}$는 점이 $a_0 = a$, $a_1 = b$인 분할이고, 상수함수는 연속미분가능하므로([[continuously-differentiable|연속미분가능한 함수]]의 (4)) $(a, b, \{a, b\}, c, d)$는 세로 단순 영역의 자료이며 그 영역은 $E$이다. 가로도 같다.

세로 자료의 경계 곡선열은 $(\beta_1, \lambda_b, \theta_1^-, \lambda_a^-)$이고, $\beta_1(x) = (x, c)$, $\theta_1(x) = (x, d)$($x \in [a, b]$), $\lambda_b = \sigma_{(b, c), (b, d)}$, $\lambda_a^- = \sigma_{(a, d), (a, c)}$이다(곡선 (4)). $x \in [a, b]$이면 $(a, c) + (x - a)(b - a)^{-1}\bigl((b, c) - (a, c)\bigr) = (x, c)$이므로 다시 매기기 (3)에 의해 $\int_{\beta_1} F = \int_{\sigma_{(a, c), (b, c)}} F$이고, 같은 식으로 $\int_{\theta_1} F = \int_{\sigma_{(a, d), (b, d)}} F = -\int_{\sigma_{(b, d), (a, d)}} F$이므로 성질 (5)에 의해 $\int_{\theta_1^-} F = \int_{\sigma_{(b, d), (a, d)}} F$이다. 곡선열의 적분은 곡선마다의 적분의 합이므로 $\int_\Gamma F = \int_\Pi F$이다. 가로 자료의 경계 곡선열은 $(\mu_c, \hat{\theta}_1, \mu_d^-, \hat{\beta}_1^-)$이고 $\mu_c = \sigma_{(a, c), (b, c)}$, $\mu_d^- = \sigma_{(b, d), (a, d)}$, $\hat{\theta}_1(y) = (b, y)$, $\hat{\beta}_1(y) = (a, y)$($y \in [c, d]$)이다. 다시 매기기 (3)에 의해 $\int_{\hat{\theta}_1} F = \int_{\sigma_{(b, c), (b, d)}} F$이고 $\int_{\hat{\beta}_1} F = -\int_{\sigma_{(a, d), (a, c)}} F$이므로 $\int_{\hat{\beta}_1^-} F = \int_{\sigma_{(a, d), (a, c)}} F$이다. 따라서 이것도 $\int_\Pi F$이다. $F$를 $P\,dx$, $Q\,dy$, $P\,dx + Q\,dy$의 벡터장으로 둔다. $\Pi$가 꺾은선인 것은 곡선열 (5)이다.

**9의 증명.** $p = (p_1, p_2)$, $q = (q_1, q_2)$라 하고 $S$를 $\sigma_{p,q}$의 상이라 하자. 곡선 (3)에 의해 $S = \{(p_1 + t(q_1 - p_1),\ p_2 + t(q_2 - p_2)) : 0 \le t \le 1\}$이다.

$p_1 < q_1$인 경우: $s \in [p_1, q_1]$에서 $u(s) = p_2 + (s - p_1)(q_1 - p_1)^{-1}(q_2 - p_2)$로 정한 $u$는 일차함수라 연속이다. $t \in [0, 1]$과 $s = p_1 + t(q_1 - p_1)$은 서로를 정하고($t = (s - p_1)(q_1 - p_1)^{-1}$) $s$는 $[p_1, q_1]$을 지나며, 그때 $u(s) = p_2 + t(q_2 - p_2)$이다. 그래서 $S = \{\varphi(s, t') : p_1 \le s \le q_1,\ u(s) \le t' \le u(s)\}$, 곧 영역 (5)의 $W_0$($g_0 = h_0 = u$)이다. 영역 (5)에 의해 $S$는 조르당 가측이고 $\operatorname{vol}(S) = \int_{p_1}^{q_1} (u - u) = 0$이다. [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (3)에 의해 $S$는 부피가 $0$이다.

$q_1 < p_1$인 경우: 곡선 (4)에 의해 $\sigma_{q,p} = (\sigma_{p,q})^-$의 상은 $S$이므로 앞의 경우를 $q$, $p$에 쓴다.

$p_1 = q_1$인 경우: $S$의 모든 점의 첫째 좌표는 $p_1$이고 둘째 좌표는 $p_2$와 $q_2$ 가운데 작은 쪽 $r$ 이상, 큰 쪽 $r'$ 이하이다. 그래서 $S$는 $(p_1, r)$과 $(p_1, r')$이 정하는 닫힌 상자의 부분집합이고, 이 상자는 첫째 변의 길이가 $0$이라 퇴화이다. [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iv)와 (i)에 의해 $S$는 부피가 $0$이다.

어느 경우에도 조르당 가측 집합과 부피의 (3)에 의해 $S$는 조르당 가측이고 부피가 $0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[두 가지 자료로 주어지는 삼각형]
$K = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le x\}$는 값이 $0$인 상수함수 $f$와 항등함수 $g$로 만든 자료 $(0, 1, \{0, 1\}, f, g)$의 세로 단순 영역입니다. 같은 집합은 $\{(x, y) : 0 \le y \le 1,\ y \le x \le 1\}$로도 쓸 수 있습니다: $0 \le y \le x \le 1$이 두 조건 모두와 같은 말이기 때문입니다. 그래서 $K$는 자료 $(0, 1, \{0, 1\}, \tilde{f}, \tilde{g})$($\tilde{f}(y) = y$, $\tilde{g}(y) = 1$)의 가로 단순 영역이기도 합니다.

(2)로 넓이를 두 번 구하면 $\int_0^1 (x - 0)\,dx = 1/2$와 $\int_0^1 (1 - y)\,dy = 1/2$로 같습니다. 세로 자료의 경계 곡선열은
$$
\begin{aligned}
\bigl(&\beta_1,\ \sigma_{(1, 0), (1, 1)}, \\
&\theta_1^-,\ \sigma_{(0, 0), (0, 0)}\bigr)
\end{aligned}
$$
이고, $f(0) = g(0) = 0$이라 마지막 곡선은 상수 곡선입니다. 가로 자료의 경계 곡선열은 $(\sigma_{(0, 0), (1, 0)}, \hat{\theta}_1, \sigma_{(1, 1), (1, 1)}, \hat{\beta}_1^-)$이고, 여기서는 위 변이 상수 곡선입니다($\tilde{f}(1) = \tilde{g}(1) = 1$).
:::

:::example[꺾인 아래 그래프]
$f(x) = |x - 1|$, $g(x) = 2$($0 \le x \le 2$), $T = \{0, 1, 2\}$로 두면 $f_1(x) = 1 - x$, $f_2(x) = x - 1$은 일차함수라 연속미분가능하므로 $(0, 2, T, f, g)$는 세로 단순 영역의 자료입니다. $f$는 $1$에서 미분가능하지 않지만 상관없습니다. 넓이는 $\int_0^2 (2 - |x - 1|)\,dx = 4 - 1 = 3$이고, 경계 곡선열은 곡선 여섯 개
$$
\begin{aligned}
\bigl(&\beta_1, \beta_2,\ \sigma_{(2, 1), (2, 2)}, \\
&\theta_2^-, \theta_1^-,\ \sigma_{(0, 2), (0, 1)}\bigr)
\end{aligned}
$$
입니다. $P(x, y) = y$, $Q(x, y) = x$($U = \mathbb{R}^2$)로 (5)를 쓰면
$$
\begin{aligned}
\int_\Gamma P\,dx &= \int_0^2 |x - 1|\,dx - \int_0^2 2\,dx \\
&= 1 - 4 = -3
\end{aligned}
$$
이고, $f_1' = -1$, $f_2' = 1$, $g_i' = 0$이며 $\int_{\lambda_2} Q\,dy = \int_0^1 2 \cdot (2 - 1)\,ds = 2$, $\int_{\lambda_0} Q\,dy = \int_0^1 0\,ds = 0$이므로
$$
\begin{aligned}
\int_\Gamma Q\,dy &= \int_0^1 (-x)\,dx + \int_1^2 x\,dx \\
&\quad + 2 - 0 \\
&= -\tfrac{1}{2} + \tfrac{3}{2} + 2 = 3
\end{aligned}
$$
입니다.
:::

:::counterexample[가로 단순 영역이지만 세로 단순 영역이 아닌 집합]
$K = \{(x, y) : 0 \le y \le 1,\ 0 \le x \le y^2\}$는 자료 $(0, 1, \{0, 1\}, f, g)$($f(y) = 0$, $g(y) = y^2$)의 가로 단순 영역입니다. $0 \le x$, $0 \le y$이면 $x \le y^2$인 것은 정확히 $\sqrt{x} \le y$일 때이므로([[square-root-exists|제곱근의 존재]]의 (2)) $K = \{(x, y) : 0 \le x \le 1,\ \sqrt{x} \le y \le 1\}$이기도 합니다.

그러나 $K$는 세로 단순 영역이 아닙니다. 어떤 자료 $(a, b, T, u, v)$가 $K$를 정한다면, $K$의 점의 첫째 좌표의 최솟값과 최댓값이 $a$와 $b$이므로 $a = 0$, $b = 1$이고, $(x, y) \in K$인 $y$의 최솟값이 $u(x)$이므로 $u(x) = \sqrt{x}$입니다. $T$의 첫 작은 구간 $[0, a_1]$에서 $u$의 제한은 $0$에서 미분가능해야 하는데, $0 < x \le a_1$에서 차분몫은 $\sqrt{x}/x = 1/\sqrt{x}$이고 $x \le (|L| + 2)^{-2}$이면 $1/\sqrt{x} \ge |L| + 2$이므로, 어떤 실수 $L$로도 $|1/\sqrt{x} - L| < 1$이 $0$ 근처에서 성립하지 않습니다. 영역은 같아도 어느 좌표로 자르느냐에 따라 경계를 곡선열로 따라갈 수 있는지가 달라집니다.
:::

## 확인 질문

:::check[$\{(x, y) : 0 \le x \le 1,\ x^2 \le y \le x\}$의 넓이와 세로 변은?]
$0 \le x \le 1$이면 $x^2 \le x$이므로 $f(x) = x^2$, $g(x) = x$와 $T = \{0, 1\}$이 세로 단순 영역의 자료입니다. (2)에 의해 넓이는 $\int_0^1 (x - x^2)\,dx = 1/2 - 1/3 = 1/6$입니다. $f(0) = g(0) = 0$, $f(1) = g(1) = 1$이므로 두 세로 변 $\lambda_0 = \sigma_{(0, 0), (0, 0)}$, $\lambda_1 = \sigma_{(1, 1), (1, 1)}$은 모두 상수 곡선이고, 경계 곡선열은 아래 그래프를 따라 갔다가 위 그래프를 따라 돌아옵니다.
:::

:::check[$f = g$인 자료의 경계 곡선열 위에서 $P\,dx$와 $Q\,dy$의 적분은?]
$K$는 $f$의 그래프이고 (2)에 의해 넓이가 $0$입니다. (5)의 (i)에서 두 적분이 같으므로 $\int_\Gamma P\,dx = 0$입니다. (5)의 (iii)에서 두 합은 같은 항들이라 지워지고, 모든 $x$에서 $g(x) - f(x) = 0$이므로 (5)의 (ii)에 의해 $\int_{\lambda_b} Q\,dy = \int_{\lambda_a} Q\,dy = 0$입니다. 따라서 $\int_\Gamma Q\,dy = 0$입니다. 경계 곡선열은 그래프를 따라 갔다가 같은 그래프를 거꾸로 돌아오고, 세로 변은 모두 상수 곡선입니다.
:::
