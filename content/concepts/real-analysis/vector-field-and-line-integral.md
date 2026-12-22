---
title: 벡터장의 선적분
title_en: Line Integral of a Vector Field
aliases: [벡터장의 선적분, 벡터장, 곡선을 따른 벡터장의 적분, vector field, line integral of a vector field, path integral of a vector field]
kind: definition
field: real-analysis
msc: ["26B15", "26B20"]
level: undergrad
summary: "열린집합 U ⊆ ℝⁿ 위의 연속 사상 F 를 벡터장이라 하고, U 안의 연속미분가능한 곡선 γ 를 따른 선적분을 ∫_γ F = ∫_a^b ⟨F(γ(t)), γ′(t)⟩ dt 로, 곡선열에는 합으로 정한다. 선분 곡선 위의 식, n = 2 에서 쓰는 표기 ∫_γ P dx + Q dy 와 그 계산 규칙, 그래프 곡선 위의 식을 진술한다."
requires: [interval, real-number-arithmetic, real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, subspace-topology, metric-subspace-topology, subspace-and-continuity, function-composition, continuous-map, composition-of-continuous-maps, continuity-of-maps-into-rn, continuity-agrees-with-analysis, convex-set, continuously-differentiable, curves-and-mean-value-inequality, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, finite-sum-of-reals, linearity-and-order-of-finite-sums, curve-on-a-closed-interval, chain-of-curves, line-integral-of-a-function]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2.2소절 Path integral of a one-form, Definition 9.2.7, Example 9.2.8, Definition 9.2.9 (p.74); Example 9.2.13 과 그 뒤 문단 (pp.77–78); 9.3.1소절 Path independent integrals, Example 9.3.1 (p.83); 9.3.2소절 Vector fields, 첫 문단과 Definition 9.3.8 (p.88); 10.6절 Green's theorem, Theorem 10.6.4 의 type III 영역에 대한 증명 (pp.129–130)"
    checked: original
    note: "출처 Definition 9.3.8 은 집합 U ⊂ ℝⁿ 위의 연속함수 v : U → ℝⁿ 을 vector field 라 하고, γ([a, b]) ⊂ U 인 매끄러운 경로 γ 를 따라 ∫_γ v · dγ := ∫_a^b v(γ(t)) · γ′(t) dt 로 정하며, 조각마다 매끄러운 경로는 조각마다 적분해 더한다고 적는다. 이 항목은 U 를 열린집합으로 두고(퍼텐셜과 미분을 쓰려고), 기호 ∫_γ v · dγ 대신 ∫_γ F 를 쓰며, γ′ ≠ 0 을 요구하지 않는다. 출처의 매끄러운 경로(Definition 9.2.1, p.71)는 γ′(t) ≠ 0 을 요구하지만, 출처도 Example 9.2.13 뒤 문단(pp.77–78)에서 모든 연속미분가능한 γ 에 같은 식으로 적분을 정하고 γ 가 상수이면 적분이 0 이라고 적는다. 출처는 벡터장보다 먼저 일차 미분형식 ω = ω₁ dx₁ + ⋯ + ω_n dx_n 을 연속함수 ω_j 의 형식적인 식으로 정하고(Definition 9.2.7. 'S 에서 ℝⁿ 으로 가는 연속함수로 나타낼 수도 있지만 다른 대상으로 생각하는 편이 낫다'고 적는다), ∫_γ ω = ∫_a^b Σ_j ω_j(γ(t))γ_j′(t) dt 로 정한 뒤(Definition 9.2.9) 'x_j 가 γ_j(t) 이므로 dx_j 가 γ_j′(t) dt 가 된다'고 기억하는 법을 적는다. Definition 9.3.8 뒤에서 ∫_γ v · dγ = ∫_γ v₁ dx₁ + ⋯ + v_n dx_n 이라 풀어 적는다. 이 항목은 일차 미분형식을 정의하지 않고, (3)에서 n = 2 일 때 ∫_γ P dx + Q dy 를 벡터장 Pe₁ + Qe₂ 의 선적분의 다른 표기로만 둔다. (3)의 (i)의 식은 출처 Definition 9.2.9 의 n = 2 경우이다. 출처 Example 9.2.8 은 −y/(x² + y²) dx + x/(x² + y²) dy 를 ℝ² ∖ {(0, 0)} 위의 일차 미분형식의 예로 든다. 예시 '사분원 대신 선분 위의 −y dx + x dy'의 −y dx + x dy 는 출처 Example 9.2.13 이 원을 한 번 도는 경로와 두 번 도는 경로를 따라 적분하는 일차 미분형식(값 2π, 4π)과 같다. 예시 '가로 선분 위의 적분'의 곡선 (t, 0) 은 출처 Example 9.3.1 이 y dx 를 적분하는 경로 γ(t) = (t, 0) 과 같다. 직관의 '힘이 한 일'은 출처 9.3.2소절 첫 문단(p.88)이 벡터장의 경로 적분이 예컨대 힘의 장이 경로를 따라 움직이는 입자에 한 일을 계산한다고 적는 것과 같다. 출처 10.6절 Green 정리의 type III 영역에 대한 증명(p.130)은 P dx 의 적분이 경계의 수직선분에서, Q dy 의 적분이 수평선분에서 0 이라고 적는데, 이것은 (3)의 (ii)와 같은 사실이다. 같은 증명이 x 를 (x, f(x)) 로 보내는 매개화로 P dx 의 적분을 ∫_a^b P(x, f(x)) dx 로, Q dy 의 적분을 Q(k(y), y) 의 y 에 대한 적분으로 적는 것은 (4)의 (i)의 첫 식과 (ii)의 둘째 식과 같은 계산이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 '선형성과 어림은 명제로 없다'를 Lebl II 9.2절에서 다시 찾고, 다시 매기기 정리를 끝값만 쓰는 치환으로 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]]의 것이며, $x \in \mathbb{R}^n$의 $j$에서의 값을 $x_j$로 쓴다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 주고, 그 부분집합에는 부분공간 위상([[subspace-topology]])을 준다. 열린집합은 [[open-set-in-metric-space]]의 것이고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이며, 성분 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 것이다. 연속미분가능한 곡선, 그 성분 $\gamma_j$와 도함수, 시작점, 끝점, 상, "$S$ 안의" 곡선, 선분 곡선 $\sigma_{p,q}$, 그래프 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 곡선열과 그 상, "$S$ 안의" 곡선열은 [[chain-of-curves|곡선열]]의 것이다. 리만 적분과 적분 변수의 약속은 [[riemann-integral]]의 것이고, 유한 합과 범위에서만 정해진 항의 합은 [[finite-sum-of-reals]]의 것이다.

**벡터장.** $U$가 $\mathbb{R}^n$의 열린집합일 때, 연속 사상 $F : U \to \mathbb{R}^n$을 $U$ 위의 **벡터장**(vector field)이라 한다. $x \in U$에서 $F(x)$의 $j$에서의 값을 $F_j(x)$로 쓰고, 함수 $F_j : U \to \mathbb{R}$를 $F$의 $j$번째 **성분**이라 한다.

**벡터장의 선적분.** $F$가 $U$ 위의 벡터장이고, $a < b$이며 $\gamma : [a, b] \to \mathbb{R}^n$이 $U$ 안의 연속미분가능한 곡선이라 하자. 그러면 $t$에서의 값이 $\langle F(\gamma(t)), \gamma'(t) \rangle$인 함수 $[a, b] \to \mathbb{R}$는 연속이고 리만 적분가능하다(아래 (1)). 실수
$$
\int_\gamma F = \int_a^b \langle F(\gamma(t)), \gamma'(t) \rangle\,dt
$$
를 $\gamma$를 따른 $F$의 **선적분**(line integral)이라 한다. $\Gamma = (\gamma_1, \dots, \gamma_k)$가 $U$ 안의 곡선열이면
$$
\int_\Gamma F = \sum_{j=1}^{k} \int_{\gamma_j} F
$$
로 정한다(범위에서만 정해진 항의 합). 이것을 $\Gamma$를 따른 $F$의 선적분이라 한다.

다음이 성립한다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고 $F$는 $U$ 위의 벡터장이다.

1. (피적분함수) $a < b$이고 $\gamma : [a, b] \to \mathbb{R}^n$이 $U$ 안의 연속미분가능한 곡선이면, $t$에서의 값이 $\langle F(\gamma(t)), \gamma'(t) \rangle$인 함수 $[a, b] \to \mathbb{R}$는 연속이고 리만 적분가능하다. 그 $t$에서의 값은
   $$
   \begin{aligned}
   &F_1(\gamma(t))\,\gamma_1'(t) + \cdots \\
   &\quad + F_n(\gamma(t))\,\gamma_n'(t)
   \end{aligned}
   $$
   이다. 곧 $j$번째 항이 $F_j(\gamma(t))\,\gamma_j'(t)$인 길이 $n$인 실수의 열의 합이다.
2. (선분 곡선) $p$, $q \in \mathbb{R}^n$이고 $0 \le t \le 1$인 모든 실수 $t$에서 $(1 - t)p + tq \in U$이면, 선분 곡선 $\sigma_{p,q}$는 $U$ 안의 곡선이고
   $$
   \begin{aligned}
   &\int_{\sigma_{p,q}} F \\
   &\quad = \int_0^1 \langle F(\sigma_{p,q}(t)),\, q - p \rangle\,dt
   \end{aligned}
   $$
   이다. 여기서 $\sigma_{p,q}(t) = (1 - t)p + tq$이다. $U$가 [[convex-set|볼록집합]]이고 $p$, $q \in U$이면 이 가정이 성립한다.
3. ($n = 2$의 표기) $n = 2$라 하자. $\mathbb{R}^2$의 원소 $(x, y)$는 [[real-function-space|실숫값 함수의 공간]]의 것, 곧 $1$에서의 값이 $x$, $2$에서의 값이 $y$인 함수이고, 함수 $P : U \to \mathbb{R}$의 $(x, y)$에서의 값 $P((x, y))$를 $P(x, y)$로 줄여 쓴다. $P$, $Q : U \to \mathbb{R}$가 연속이면 $x$에서의 값이 $P(x)e_1 + Q(x)e_2$인 사상 $U \to \mathbb{R}^2$는 성분이 $P$, $Q$인 벡터장이다. $\gamma$가 $U$ 안의 연속미분가능한 곡선이거나 곡선열일 때, 이 벡터장의 선적분을
   $$
   \int_\gamma P\,dx + Q\,dy
   $$
   로도 쓰고, $Q$ 자리에 값이 $0$인 상수함수를 둔 것을 $\int_\gamma P\,dx$, $P$ 자리에 값이 $0$인 상수함수를 둔 것을 $\int_\gamma Q\,dy$로 쓴다. 이 항목에서 글자 $dx$, $dy$는 이 기호를 이루는 이름일 뿐이고 따로 정의하지 않는다. $U$ 위의 모든 벡터장 $F$는 $P = F_1$, $Q = F_2$로 이렇게 쓸 수 있다.
   - (i) $a < b$이고 $\gamma : [a, b] \to \mathbb{R}^2$가 $U$ 안의 연속미분가능한 곡선이면
     $$
     \begin{aligned}
     &\int_\gamma P\,dx \\
     &\quad = \int_a^b P(\gamma(t))\,\gamma_1'(t)\,dt, \\
     &\int_\gamma Q\,dy \\
     &\quad = \int_a^b Q(\gamma(t))\,\gamma_2'(t)\,dt
     \end{aligned}
     $$
     이고
     $$
     \begin{aligned}
     &\int_\gamma P\,dx + Q\,dy \\
     &\quad = \int_\gamma P\,dx + \int_\gamma Q\,dy
     \end{aligned}
     $$
     이다. 왼쪽은 위의 표기이고 오른쪽은 두 실수의 합이다. $\gamma$ 대신 $U$ 안의 곡선열이어도 이 등식이 성립한다.
   - (ii) (i)의 $\gamma$의 첫째 성분 $\gamma_1$이 상수함수이면 $\int_\gamma P\,dx = 0$이고, 둘째 성분 $\gamma_2$가 상수함수이면 $\int_\gamma Q\,dy = 0$이다.
4. (그래프 곡선) $n = 2$이고 $P$, $Q$는 (3)의 것이라 하자. $a < b$이고 $u : [a, b] \to \mathbb{R}$가 [[continuously-differentiable|연속미분가능한]] 실함수라 하고, $u$의 그래프 곡선과 좌표를 뒤바꾼 그래프 곡선([[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (8))을 이 번호 안에서 각각 $\beta$, $\hat{\beta}$로 쓴다.
   - (i) $\beta$가 $U$ 안의 곡선이면
     $$
     \begin{aligned}
     &\int_\beta P\,dx \\
     &\quad = \int_a^b P(x, u(x))\,dx, \\
     &\int_\beta Q\,dy \\
     &\; = \int_a^b Q(x, u(x))\,u'(x)\,dx
     \end{aligned}
     $$
     이다. 여기서 오른쪽의 글자 $x$는 적분 변수이다.
   - (ii) $\hat{\beta}$가 $U$ 안의 곡선이면
     $$
     \begin{aligned}
     &\int_{\hat{\beta}} P\,dx \\
     &\; = \int_a^b P(u(y), y)\,u'(y)\,dy, \\
     &\int_{\hat{\beta}} Q\,dy \\
     &\quad = \int_a^b Q(u(y), y)\,dy
     \end{aligned}
     $$
     이다. 여기서 오른쪽의 글자 $y$는 적분 변수이다.

이 선적분은 [[line-integral-of-a-function|함수의 선적분]] $\int_\gamma f\,ds$(실숫값 함수에 속력 $\lVert \gamma'(t) \rVert$를 곱한다)와 다르고, 복소해석의 경로 적분 $\int_\gamma f$(값이 복소수인 함수에 $\gamma'(t)$를 복소수로 곱한다)와도 다른 것이다.
:::

:::english
Let $U \subseteq \mathbb{R}^n$ be open. A continuous map $F : U \to \mathbb{R}^n$ is a **vector field** on $U$, with components $F_j$. If $a < b$ and $\gamma : [a, b] \to \mathbb{R}^n$ is a continuously differentiable curve in $U$, the **line integral** of $F$ along $\gamma$ is
$$
\int_\gamma F = \int_a^b \langle F(\gamma(t)), \gamma'(t) \rangle\,dt,
$$
and along a chain of curves $\Gamma = (\gamma_1, \dots, \gamma_k)$ in $U$ it is $\sum_{j=1}^{k} \int_{\gamma_j} F$.

1. (Integrand) The integrand is continuous and Riemann integrable, and its value at $t$ is $F_1(\gamma(t))\gamma_1'(t) + \cdots + F_n(\gamma(t))\gamma_n'(t)$.
2. (Segment curves) If $(1 - t)p + tq \in U$ for all $t \in [0, 1]$, then $\sigma_{p,q}$ is a curve in $U$ and $\int_{\sigma_{p,q}} F = \int_0^1 \langle F(\sigma_{p,q}(t)), q - p \rangle\,dt$, where $\sigma_{p,q}(t) = (1 - t)p + tq$. This holds when $U$ is convex and $p, q \in U$.
3. (Notation for $n = 2$) For continuous $P, Q : U \to \mathbb{R}$, the map whose value at $x$ is $P(x)e_1 + Q(x)e_2$ is a vector field, and its line integral is also written $\int_\gamma P\,dx + Q\,dy$; $\int_\gamma P\,dx$ and $\int_\gamma Q\,dy$ denote the cases $Q = 0$ and $P = 0$. Every vector field on $U$ can be written this way. (i) $\int_\gamma P\,dx = \int_a^b P(\gamma(t))\gamma_1'(t)\,dt$, $\int_\gamma Q\,dy = \int_a^b Q(\gamma(t))\gamma_2'(t)\,dt$, and $\int_\gamma P\,dx + Q\,dy = \int_\gamma P\,dx + \int_\gamma Q\,dy$, also for chains of curves. (ii) If $\gamma_1$ is constant then $\int_\gamma P\,dx = 0$; if $\gamma_2$ is constant then $\int_\gamma Q\,dy = 0$.
4. (Graph curves) For a continuously differentiable $u : [a, b] \to \mathbb{R}$, let $\beta(x) = (x, u(x))$ and $\hat{\beta}(y) = (u(y), y)$. (i) If $\beta$ is a curve in $U$, then $\int_\beta P\,dx = \int_a^b P(x, u(x))\,dx$ and $\int_\beta Q\,dy = \int_a^b Q(x, u(x))\,u'(x)\,dx$. (ii) If $\hat{\beta}$ is a curve in $U$, then $\int_{\hat{\beta}} P\,dx = \int_a^b P(u(y), y)\,u'(y)\,dy$ and $\int_{\hat{\beta}} Q\,dy = \int_a^b Q(u(y), y)\,dy$.

This line integral differs from the line integral $\int_\gamma f\,ds$ of a real-valued function and from the path integral $\int_\gamma f$ of complex analysis.
:::

## 직관

$F(x)$를 점 $x$에서 물체를 미는 힘이라 생각해 봅시다. 시각 $t$부터 아주 짧은 시간 동안 물체는 대략 $\gamma'(t)$에 그 시간을 곱한 만큼 움직이고, 힘이 그동안 한 일은 힘 가운데 움직이는 방향의 몫, 곧 내적 $\langle F(\gamma(t)), \gamma'(t) \rangle$에 시간을 곱한 값입니다. 이것을 모두 더한 것이 선적분입니다. 그래서 움직이는 방향과 수직인 힘은 일을 하지 않고, 같은 길을 거꾸로 가면 일의 부호가 바뀝니다(이것은 [[properties-of-line-integrals|선적분의 성질]]이 보입니다).

[[line-integral-of-a-function|함수의 선적분]]은 속력 $\lVert \gamma'(t) \rVert$, 곧 크기만 곱하므로 방향을 잊습니다. 벡터장의 선적분은 $\gamma'(t)$를 벡터 그대로 내적에 넣으므로 방향을 기억합니다.

$n = 2$의 표기 $\int_\gamma P\,dx + Q\,dy$는 "$x = \gamma_1(t)$이면 $dx = \gamma_1'(t)\,dt$"라고 읽으면 (3)의 (i)의 식이 됩니다. 이것은 식을 기억하는 방법일 뿐이고, 이 항목은 $dx$, $dy$를 따로 정의하지 않습니다. 뒤의 강의 '미분형식과 스토크스 정리'는 1-형식 $dx_1$, $dx_2$를 정의하고, $\gamma$를 1-입방체로 옮긴 것 위에서 1-형식 $P\,dx_1 + Q\,dx_2$를 적분한 값이 이 선적분과 같다는 것을 증명합니다. 가로로만 움직이는 곡선에서는 $y$가 바뀌지 않으므로 $\int_\gamma Q\,dy = 0$이라는 것이 (3)의 (ii)입니다.

## 증명

:::idea
피적분함수는 연속 사상의 합성과 연속인 도함수의 내적이므로 연속입니다. 나머지는 정의에 선분 곡선과 그래프 곡선의 도함수를 넣고 내적을 성분으로 풀어 쓴 것입니다.
:::

:::proof
"닫힌 곡선 ($n$)"은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 번호이고, "연속 ($n$)"은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 번호이다. 구간 $[a, b]$에는 $\mathbb{R}$의 보통 거리의 부분공간 거리와 그 거리위상을 준다.

**정의가 말이 되는 것.** $x$에서의 값이 $P(x)e_1 + Q(x)e_2$인 사상의 $1$, $2$에서의 값은 [[real-function-space|실숫값 함수의 공간]]의 연산에 의해 $P(x)$, $Q(x)$이므로 그 성분은 $P$, $Q$이고, 연속 (1)에 의해 이 사상은 연속, 곧 벡터장이다. 거꾸로 $U$ 위의 벡터장 $F$에서 $F(x) = F_1(x)e_1 + F_2(x)e_2$이고 연속 (1)에 의해 $F_1$, $F_2$는 연속이다. $U$에 $\mathbb{R}^n$의 거리의 부분공간 거리를 주면 그 거리위상은 부분공간 위상이므로([[metric-subspace-topology|거리공간의 부분공간 위상]]의 (2)), 연속 (1)–(3)을 거리공간 $U$와 $[a, b]$ 위의 사상에 쓸 수 있다.

**1의 증명.** 닫힌 곡선 (1)에 의해 $\gamma$와 $\gamma'$은 연속이다. $\gamma$가 $U$ 안의 곡선이므로 모든 $t$에서 $\gamma(t) \in U$이고, [[subspace-and-continuity]]의 (3)의 (i)에 의해 공역을 $U$로 줄인 $\gamma_U : [a, b] \to U$는 연속이다. [[function-composition|합성]]의 값에 의해 $t$에서의 값이 $F(\gamma(t))$인 사상은 $F \circ \gamma_U$이고, [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속이다. 연속 (3)에 의해 $t$에서의 값이 $\langle F(\gamma(t)), \gamma'(t) \rangle$인 함수는 연속이고, [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)과 [[continuous-implies-integrable|연속함수의 적분가능성]]의 (1)에 의해 리만 적분가능하다. 표준내적의 정의에 의해 그 값은 $j$번째 항이 $F(\gamma(t))$의 $j$에서의 값과 $\gamma'(t)$의 $j$에서의 값의 곱인 열의 합이고, 앞의 것은 $F_j(\gamma(t))$, 뒤의 것은 곡선의 미분계수의 정의([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]])에 의해 $\gamma_j'(t)$이다. 정의의 곡선열을 따른 선적분은 이 실수를 $\gamma_j$마다 구해 더한 것이다.

**2의 증명.** 닫힌 곡선 (3)에 의해 $\sigma_{p,q}$는 $[0, 1]$ 위의 연속미분가능한 곡선이고, 모든 $t \in [0, 1]$에서 $\sigma_{p,q}(t) = (1 - t)p + tq \in U$이므로 $U$ 안의 곡선이며, $\sigma_{p,q}'(t) = q - p$이다. 이것을 정의에 넣으면 등식이다. $U$가 볼록집합이고 $p$, $q \in U$이면 닫힌 곡선 (3)에 의해 $\sigma_{p,q}$는 $U$ 안의 곡선, 곧 모든 $t \in [0, 1]$에서 $(1 - t)p + tq \in U$이다.

**3의 증명.** (i): $F = Pe_1 + Qe_2$의 성분은 $F_1 = P$, $F_2 = Q$이므로 (1)에 의해 $\int_\gamma P\,dx + Q\,dy = \int_a^b (P(\gamma(t))\gamma_1'(t) + Q(\gamma(t))\gamma_2'(t))\,dt$이다. $Q$가 값이 $0$인 상수함수이면 피적분함수는 $P(\gamma(t))\gamma_1'(t) + 0 \cdot \gamma_2'(t) = P(\gamma(t))\gamma_1'(t)$이고([[real-number-arithmetic|실수의 계산 법칙]]), $P$가 $0$이면 $Q(\gamma(t))\gamma_2'(t)$이다. 이 두 함수는 (1)에 의해 리만 적분가능하므로 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 합의 적분은 적분의 합이다. 곡선열이면 곡선마다 이 등식을 쓰고 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (1)과 (8)에 의해 더한다. (ii): $\gamma_1$이 상수함수이면 모든 $t$에서 $\gamma_1'(t) = 0$이므로 (i)의 첫 식의 피적분함수는 값이 $0$인 상수함수이고, [[riemann-integral]]의 (5)에 의해 그 적분은 $0 \cdot (b - a) = 0$이다. $\gamma_2$도 같다.

**4의 증명.** 닫힌 곡선 (8)에 의해 $\beta$는 $[a, b]$ 위의 연속미분가능한 곡선이고 $\beta(x) = (x, u(x))$, $\beta'(x) = (1, u'(x))$이다. 곧 $\beta_1'(x) = 1$, $\beta_2'(x) = u'(x)$이므로 (3)의 (i)에 의해 $\int_\beta P\,dx = \int_a^b P(x, u(x)) \cdot 1\,dx$, $\int_\beta Q\,dy = \int_a^b Q(x, u(x))\,u'(x)\,dx$이다(적분 변수의 글자는 [[riemann-integral]]의 약속에 의해 바꿔 써도 된다). $\hat{\beta}$는 $\hat{\beta}(y) = (u(y), y)$, $\hat{\beta}'(y) = (u'(y), 1)$이므로 같은 방식으로 (ii)가 성립한다. $\blacksquare$
:::

## 예시와 반례

:::example[사분원 대신 선분 위의 −y dx + x dy]
$U = \mathbb{R}^2$, $P(x, y) = -y$, $Q(x, y) = x$라 하고, $p = (1, 0)$에서 $q = (0, 1)$로 가는 선분 곡선 $\sigma_{p,q}(t) = (1 - t, t)$를 따라 적분해 봅시다. $\sigma_{p,q}'(t) = (-1, 1)$이므로 (3)의 (i)에 의해
$$
\begin{aligned}
&\int_{\sigma_{p,q}} -y\,dx + x\,dy \\
&= \int_0^1 \bigl( (-t)(-1) + (1 - t) \cdot 1 \bigr)\,dt \\
&= \int_0^1 1\,dt = 1
\end{aligned}
$$
입니다. 따로 구하면 $\int_{\sigma_{p,q}} -y\,dx = \int_0^1 t\,dt = 1/2$이고 $\int_{\sigma_{p,q}} x\,dy = \int_0^1 (1 - t)\,dt = 1/2$이며, 합은 $1$입니다.
:::

:::example[가로 선분 위의 적분]
$U = \mathbb{R}^2$이고 $P$, $Q$가 아무 연속함수라 합시다. $(0, 0)$에서 $(1, 0)$으로 가는 선분 곡선 $\gamma(t) = (t, 0)$은 둘째 성분이 상수이므로 (3)의 (ii)에 의해 $\int_\gamma Q\,dy = 0$이고, (3)의 (i)에 의해 $\int_\gamma P\,dx + Q\,dy = \int_0^1 P(t, 0)\,dt$입니다. 예를 들어 $P(x, y) = x^2 + y$이면 값은 $\int_0^1 t^2\,dt = 1/3$입니다. 이 곡선은 $u(x) = 0$인 그래프 곡선이기도 하고, (4)의 (i)로 구해도 $\int_0^1 P(x, 0)\,dx$로 같습니다.
:::

:::counterexample[dx 를 dt 로 바꿔 읽으면 값이 달라지는 예]
$U = \mathbb{R}^2$이고 $P$가 값이 $1$인 상수함수, $\gamma : [0, 1] \to \mathbb{R}^2$가 $\gamma(t) = (2t, 0)$이라 합시다. $\gamma_1'(t) = 2$이므로 (3)의 (i)에 의해 $\int_\gamma P\,dx = \int_0^1 1 \cdot 2\,dt = 2$입니다. "$dx$"를 그냥 "$dt$"로 바꿔 $\int_0^1 P(\gamma(t))\,dt$를 계산하면 $1$이 나오는데, 이것은 선적분이 아닙니다. $dx$는 $\gamma_1'(t)\,dt$로 읽어야 합니다. 곡선의 첫째 성분이 $0$부터 $2$까지 움직였으므로 값 $2$는 $\int_0^2 1\,dx$와도 같습니다.
:::

## 확인 질문

:::check[벡터장 $F$가 $\gamma$의 상의 모든 점에서 $0_{\mathbb{R}^n}$이면 $\int_\gamma F$는 얼마인가?]
$0$입니다. 모든 $t$에서 $F(\gamma(t)) = 0_{\mathbb{R}^n}$이므로 피적분함수 $\langle F(\gamma(t)), \gamma'(t) \rangle$의 값이 모두 $0$이고, 값이 $0$인 상수함수의 적분은 $0$입니다. $F$가 상 밖에서 어떤 값이든 상관없습니다.
:::

:::check[$U = \mathbb{R}^2$, $P(x, y) = y$, $Q(x, y) = 0$이고 $\gamma$가 $(0, 1)$에서 $(0, 5)$로 가는 선분 곡선이면 $\int_\gamma P\,dx$는 얼마인가?]
$0$입니다. $\gamma(t) = (0, 1 + 4t)$의 첫째 성분은 값이 $0$인 상수함수이므로 (3)의 (ii)에 의해 $\int_\gamma P\,dx = 0$입니다. $P$가 그 선분 위에서 $1$부터 $5$까지의 값을 갖는 것과 상관없습니다.
:::
