---
title: 푸앵카레 보조정리
title_en: Poincaré Lemma
aliases: [푸앵카레 보조정리, 푸앵카레 정리, Poincaré lemma, Poincare lemma, 별 모양 열린집합 위의 퍼텐셜]
kind: theorem
field: real-analysis
msc: ["26B12"]
level: undergrad
summary: "ℝⁿ 의 열린집합 U 가 점 p 에 대해 별 모양이고 F 가 U 위의 회전이 없는 연속미분가능한 벡터장이면, p 에서 x 로 가는 선분 곡선을 따른 F 의 선적분을 x 에서의 값으로 하는 함수가 F 의 퍼텐셜이다. 이 퍼텐셜은 두 번 연속미분가능하고 p 에서 0 이며, 모든 퍼텐셜은 여기에 상수를 더한 것이다. 따라서 별 모양 열린집합 위의 연속미분가능한 벡터장은 회전이 없을 때 정확히 퍼텐셜을 갖는다."
requires: [real-number-arithmetic, real-function-space, standard-basis, inner-product-space, standard-inner-product, open-ball, derivative, derivative-rules, differentiable-implies-continuous, riemann-integral, linearity-of-the-integral, antiderivative-and-integral-of-power, fundamental-theorem-of-calculus-first-form, continuous-function-on-a-rectangle, continuity-of-parameter-integral, leibniz-integral-rule, continuity-of-maps-into-rn, subspace-and-continuity, composition-of-continuous-maps, curves-and-mean-value-inequality, chain-rule-along-a-curve, total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map, second-partial-derivatives, zero-derivative-on-connected-open-set, curve-on-a-closed-interval, vector-field-and-line-integral, potential-of-a-vector-field, curl-free-vector-field, star-shaped-open-set-in-rn]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, 9.3.1소절 Path independent integrals, Definition 9.3.5 앞 문단 (p.86), Theorem 9.3.6 과 그 뒤 문단, 증명 (p.87); 9.1절 Differentiation under the integral, Theorem 9.1.1 (p.65); 9.2.2소절 Path integral of a one-form, Example 9.2.13 (p.77)"
    checked: original
    note: "출처 Theorem 9.3.6(Poincaré lemma)은 별 모양 영역 U 위의 연속미분가능한 일차 미분형식 ω = ω₁ dx₁ + ⋯ + ω_n dx_n 이 모든 j, k 에서 ∂ω_j/∂x_k = ∂ω_k/∂x_j 를 만족하면 df = ω 인 두 번 연속미분가능한 f : U → ℝ 가 있다고 한다. 이 항목은 일차 미분형식 대신 벡터장으로 진술하고((2)의 '퍼텐셜이 있다'가 출처의 df = ω 이다), (1)에서 퍼텐셜을 식으로 밝히며 g(p) = 0 을 덧붙이고, (3)에서 퍼텐셜이 상수 차이로만 정해진다는 것을 덧붙였다. (2)의 '⇒' 는 출처가 정리 뒤 문단에서 '조건은 분명히 필요하다'고 적는 것이다. 출처의 증명은 기준점 p 에서 x 로 가는 경로 γ(t) = (1 − t)p + tx 를 따른 ω 의 적분으로 f(x) 를 정하고, '편도함수를 포함해 모두 연속이므로' 적분 기호 아래에서 x_j 로 미분해, 대칭 조건으로 피적분함수를 d/dt[t ω_j((1 − t)p + tx)] 로 바꾸어 ω_j(x) 를 얻는다. 이 항목의 증명은 같은 길을 따르되, 출처가 말하지 않는 두 가지를 채운다. 출처의 Theorem 9.1.1(Leibniz integral rule)은 닫힌 직사각형 [a, b] × [c, d] 위의 함수에 대한 것인데 출처의 증명은 직사각형을 밝히지 않는다. 이 항목은 x₀ 의 j 번째 좌표 방향의 닫힌구간 [−δ, δ] 와 [0, 1] 의 곱을 잡고, 그 위의 점이 모두 U 안에 있다는 것을 별 모양에서 보인다. 또 출처는 증명에서 f 가 두 번 연속미분가능하다는 것을 따로 말하지 않는데, 이 항목은 이것을 회전이 없는 벡터장의 (3)으로 얻는다. 출처 p.86 의 Definition 9.3.5 앞 문단은 공이 별 모양이므로 결과를 국소적으로 얻는다고 적고, 같은 문단에서 별 모양의 경우의 증명이 원시함수를 식으로 만든다는 것을 'As a bonus the proof in the star-shaped case constructs the antiderivative explicitly' 라고 적는다. 반례 '회전이 있는 벡터장에 쓴 공식'의 벡터장 (−x₂, x₁) 은 출처 Example 9.2.13(p.77)이 원을 따라 적분하는 일차 미분형식 −y dx + x dy 와 같다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 증명의 빈틈에 대한 메모(직사각형을 정하지 않음, 두 번 연속미분가능을 보이지 않음)를 Lebl II Theorem 9.3.6 원문과 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
벡터장, 그 성분 $F_j$, 선적분 $\int_\gamma F$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, 선분 곡선 $\sigma_{p,x}$와 "$U$ 안의" 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이다. 연속미분가능한 벡터장과 회전이 없는 벡터장은 [[curl-free-vector-field|회전이 없는 벡터장]]의 것이고, 퍼텐셜은 [[potential-of-a-vector-field|퍼텐셜]]의 것이며, "두 번 연속미분가능"은 [[second-partial-derivatives|이계 편도함수]]의 것이다. "$p$에 대해 별 모양"과 별 모양 열린집합은 [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 것이다. 아래에서 $n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이다.

1. (선분을 따른 적분이 퍼텐셜이다) $U$가 점 $p \in U$에 대해 별 모양이고 $F$가 $U$ 위의 회전이 없는 벡터장이라 하자. 모든 $x \in U$에서 선분 곡선 $\sigma_{p,x}$는 $U$ 안의 곡선이므로
   $$
   \begin{aligned}
   g(x) &= \int_{\sigma_{p,x}} F \\
   &= \int_0^1 \langle F((1 - t)p + tx), \\
   &\qquad\qquad x - p \rangle\,dt
   \end{aligned}
   $$
   로 함수 $g : U \to \mathbb{R}$를 정할 수 있다. 이 $g$는 $F$의 퍼텐셜이고, $U$ 위에서 두 번 연속미분가능하며, $g(p) = 0$이다.
2. (퍼텐셜이 있을 조건) $U$가 별 모양 열린집합이고 $F$가 $U$ 위의 연속미분가능한 벡터장이면, $F$가 퍼텐셜을 갖는 것은 정확히 $F$가 회전이 없을 때이다.
3. (모든 퍼텐셜) (1)의 $U$, $p$, $F$, $g$에 대하여, 함수 $h : U \to \mathbb{R}$가 $F$의 퍼텐셜인 것은 정확히 모든 $x \in U$에서 $h(x) = g(x) + c$인 실수 $c$가 있을 때이다. 특히 $F$의 모든 퍼텐셜 $h$와 모든 $x \in U$에서
   $$
   h(x) - h(p) = \int_{\sigma_{p,x}} F
   $$
   이다.
:::

:::english
Vector fields, their components $F_j$ and line integrals, segment curves $\sigma_{p,x}$, continuously differentiable and curl-free vector fields, potentials, twice continuous differentiability, and star-shapedness are those of the cited entries. Let $n$ be a natural number and $U$ an open subset of $\mathbb{R}^n$.

1. (The integral along segments is a potential) Let $U$ be star-shaped with respect to a point $p \in U$ and let $F$ be a curl-free vector field on $U$. For every $x \in U$ the segment curve $\sigma_{p,x}$ is a curve in $U$, so we may define $g : U \to \mathbb{R}$ by $g(x) = \int_{\sigma_{p,x}} F = \int_0^1 \langle F((1 - t)p + tx),\, x - p \rangle\,dt$. Then $g$ is a potential of $F$, is twice continuously differentiable on $U$, and $g(p) = 0$.
2. (When a potential exists) If $U$ is a star-shaped open set and $F$ is a continuously differentiable vector field on $U$, then $F$ has a potential exactly when $F$ is curl-free.
3. (All potentials) With $U$, $p$, $F$, $g$ as in (1), a function $h : U \to \mathbb{R}$ is a potential of $F$ exactly when there is a real number $c$ with $h(x) = g(x) + c$ for all $x \in U$. In particular, for every potential $h$ of $F$ and every $x \in U$, $h(x) - h(p) = \int_{\sigma_{p,x}} F$.
:::

## 직관

퍼텐셜은 기울기 지도 $F$로부터 높이를 되살린 것입니다. 높이를 재려면 기준점 $p$의 높이를 $0$으로 정하고, $p$에서 $x$까지 걸어가며 발밑의 기울기를 모두 더하면 됩니다. 별 모양이면 $p$에서 모든 점까지 곧은길이 집합 안에 있으므로, 그 곧은길 $\sigma_{p,x}$를 따라 더한 값을 $x$의 높이로 정할 수 있습니다((1)).

이렇게 정한 높이 $g$가 정말 $F$를 기울기로 갖는지가 증명의 내용입니다. $x$를 $j$번째 좌표 방향으로 조금 옮기면 곧은길 전체가 조금씩 기울어지고, 그 변화를 적분 기호 아래에서 미분해 셉니다. 이때 길 위의 각 점에서 생기는 변화는 $\partial_j F_k$로 적히는데, 회전이 없다는 조건 $\partial_j F_k = \partial_k F_j$가 그것을 "$F_j$를 길을 따라 미분한 것"으로 바꾸어 줍니다. 그러면 적분이 미적분의 기본정리로 끝점의 값 $F_j(x)$ 하나로 줄어듭니다. 회전이 없다는 가정은 이 한 단계에서만 쓰입니다(아래 반례).

거꾸로 퍼텐셜이 있으면 회전이 없다는 것은 [[curl-free-vector-field|회전이 없는 벡터장]]에서 이미 보았으므로, 별 모양 열린집합 위에서는 편도함수의 등식만 확인하면 퍼텐셜이 있는지 판정됩니다((2)). $n = 1$이면 회전이 없다는 조건은 늘 참이므로, $\mathbb{R}^1$의 별 모양 열린집합 위의 연속미분가능한 벡터장에는 늘 퍼텐셜이 있습니다.

## 증명

:::idea
$x_0$을 $j$번째 좌표 방향으로 움직이는 짧은 닫힌구간과 $[0, 1]$의 곱인 닫힌 직사각형 위에서 라이프니츠 규칙을 써서 $\partial_j g(x_0)$를 적분으로 나타냅니다. 회전이 없다는 조건으로 피적분함수가 $t\,F_j(\sigma_{p,x_0}(t))$의 도함수가 되므로, 미적분의 기본정리로 $F_j(x_0)$가 나옵니다.
:::

:::hint
$y(t, \tau) = (1 - t)p + t(x_0 + \tau e_j)$로 두면, $t$를 고정할 때 $\tau$에서의 값이 $y(t, \tau)$인 곡선은 방향이 $te_j$인 직선입니다. $\tau$에서의 값이 $F_k(y(t, \tau))$인 함수의 도함수는 $t\,\partial_j F_k(y(t, \tau))$입니다.
:::

:::hint
$\tau = 0$에서 피적분함수는 $t\langle \partial_j F(y), x_0 - p \rangle + F_j(y)$이고, 회전이 없으므로 $\partial_j F(y)$는 $F_j$의 $y$에서의 벡터와 같습니다.
:::

:::proof
"연속 ($n$)", "곡선 ($n$)", "편도 ($n$)", "직사각형 ($n$)", "연속미분 ($n$)", "회전 ($n$)", "퍼텐셜 ($n$)"은 차례로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]], [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], [[partial-derivative|편도함수와 방향 미분계수]], [[continuous-function-on-a-rectangle]], [[continuously-differentiable-map|연속미분가능한 사상]], [[curl-free-vector-field|회전이 없는 벡터장]], [[potential-of-a-vector-field|퍼텐셜]]의 번호이다. $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이고, $e_j$의 $k$에서의 값은 $k = j$이면 $1$, $k \ne j$이면 $0$이다. 내적의 계산에는 [[inner-product-space|내적과 내적공간]]의 조건 (ii)와 (1), (2), 그리고 [[standard-inner-product|표준내적]]의 (2)의 $\langle v, e_j \rangle = v_j$를 쓴다. $\mathbb{R}^n$의 원소의 합과 실수배는 [[real-function-space|실숫값 함수의 공간]]의 연산이다.

$F$는 연속미분가능한 사상이므로 연속미분 (1)의 (다)에 의해 모든 $j$에서 $U$의 모든 점에서 $\partial_j F$가 있고 $\partial_j F : U \to \mathbb{R}^n$은 연속이다. 여기서 $\partial_j F(y)$의 $k$에서의 값은 $\partial_j F_k(y)$이다. 또 회전 (1)의 (나)에 의해 모든 성분 $F_k$는 연속미분가능하므로, 연속미분가능의 정의와 [[total-derivative|전미분]]의 실숫값 함수의 미분가능의 정의에 의해 $U$의 모든 점에서 미분가능하다. [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 $F_k$의 $y \in U$에서의 벡터는 $b_k(y) = (\partial_1 F_k(y), \dots, \partial_n F_k(y))$이고, 모든 $v \in \mathbb{R}^n$에서 $F_k$는 $y$에서 $v$ 방향으로 미분가능하며 그 미분계수는 $\langle b_k(y), v \rangle$이다.

**1의 증명.** **(가) $g$가 정해진다.** $x \in U$이면 별 모양의 정의에 의해 $0 \le t \le 1$인 모든 $t$에서 $(1 - t)p + tx \in U$이다. [[vector-field-and-line-integral|벡터장의 선적분]]의 (2)에 의해 $\sigma_{p,x}$는 $U$ 안의 곡선이고, 진술의 두 식은 같은 실수이다. 그래서 $g : U \to \mathbb{R}$가 정해진다.

**(나) 직사각형.** $x_0 \in U$와 $j \in \{1, \dots, n\}$을 고정한다. 편도 (1)의 (i)에 의해 $B(x_0, \rho) \subseteq U$인 $\rho > 0$이 있고, $-\rho < \tau < \rho$인 모든 $\tau$에서 $x_0 + \tau e_j \in U$이다. $\delta = \rho/2$, $J = [-\delta, \delta]$로 두면 $J$의 모든 $\tau$에서 $-\rho < \tau < \rho$이므로 $x_0 + \tau e_j \in U$이다. $t \in [0, 1]$, $\tau \in J$에서
$$
\begin{aligned}
y(t, \tau) &= (1 - t)p + t(x_0 + \tau e_j), \\
\eta(\tau) &= x_0 + \tau e_j - p
\end{aligned}
$$
로 두면, 별 모양의 정의에 의해 $y(t, \tau) \in U$이다. (가)를 $x = x_0 + \tau e_j$에 쓰면
$$
\begin{aligned}
&g(x_0 + \tau e_j) = \int_0^1 \Psi(t, \tau)\,dt, \\
&\Psi(t, \tau) = \langle F(y(t, \tau)),\, \eta(\tau) \rangle
\end{aligned}
$$
이다.

**(다) $\tau$에 대한 미분.** $t \in [0, 1]$을 고정하고 $a = (1 - t)p + tx_0$, $w = te_j$로 두면 $y(t, \tau) = a + \tau w$이다. $k \in \{1, \dots, n\}$에서, 위에서 본 대로 $F_k$는 $a + \tau w$에서 $w$ 방향으로 미분가능하고 그 미분계수는 $\langle b_k(y(t, \tau)), te_j \rangle = t\,\partial_j F_k(y(t, \tau))$이다. 편도 (2)를 $g = F_k$, 구간 $I = J$에 쓰면, $\tau$에서의 값이 $F_k(y(t, \tau))$인 함수는 $J$의 모든 점(끝점 $\pm\delta$ 포함)에서 미분가능하고 그 미분계수는 $t\,\partial_j F_k(y(t, \tau))$이다. 따라서 곡선의 미분의 정의에 의해 곡선 $\Gamma(\tau) = F(y(t, \tau))$, $\Gamma : J \to \mathbb{R}^n$은 $J$에서 미분가능하고 $\Gamma'(\tau) = t\,\partial_j F(y(t, \tau))$이다. 곡선 (4)에 의해 곡선 $\eta(\tau) = (x_0 - p) + \tau e_j$는 $J$에서 미분가능하고 $\eta'(\tau) = e_j$이다. 곡선 (3)의 내적의 규칙에 의해 $\tau$에서의 값이 $\Psi(t, \tau)$인 함수는 $J$에서 미분가능하고, 그 $\tau$에서의 미분계수는
$$
\begin{aligned}
E(t, \tau) &= \langle t\,\partial_j F(y(t, \tau)),\, \eta(\tau) \rangle \\
&\quad + \langle F(y(t, \tau)),\, e_j \rangle \\
&= t\,\langle \partial_j F(y(t, \tau)),\, \eta(\tau) \rangle \\
&\quad + F_j(y(t, \tau))
\end{aligned}
$$
이다.

**(라) 연속.** 직사각형 (1)에 의해 $X = [0, 1] \times J$의 위상은 최대 거리의 부분공간 거리 $d'$의 거리위상이므로, $X$ 위의 함수가 직사각형 위의 연속함수인 것은 정확히 거리공간 $(X, d')$ 위의 함수로서 연속일 때이다. 직사각형 (2)의 (i)에 의해 $(t, \tau)$에서의 값이 $t$, $\tau$, 상수인 함수는 연속이다. $y(t, \tau)$의 $k$에서의 값은 $(1 - t)p_k + tx_{0,k} + t\tau\,e_j(k)$이고 $\eta(\tau)$의 $k$에서의 값은 $x_{0,k} - p_k + \tau\,e_j(k)$이므로(여기서 $x_{0,k}$는 $x_0$의 $k$에서의 값이다), 연속 (2)와 (1)에 의해 $(t, \tau)$에서의 값이 $y(t, \tau)$인 사상과 $\eta(\tau)$인 사상은 $X$에서 $\mathbb{R}^n$으로 가는 연속함수이다. $y$의 값은 모두 $U$에 있으므로 [[subspace-and-continuity]]의 (3)의 (i)에 의해 $y$는 $X$에서 $U$로 가는 연속함수이기도 하다. $F$와 $\partial_j F$는 $U$에서 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $(t, \tau)$에서의 값이 $F(y(t, \tau))$인 사상과 $\partial_j F(y(t, \tau))$인 사상은 연속이다. 연속 (3), (1), (2)에 의해 $\Psi$와 $E$는 $X$ 위의 연속함수이다.

**(마) 라이프니츠 규칙.** [[leibniz-integral-rule|라이프니츠 규칙]]을 $a = 0$, $b = 1$, $c = -\delta$, $d = \delta$와 (라)의 연속함수 $\Psi$, $E$에 쓴다. (다)에 의해 모든 $t \in [0, 1]$에서 $\tau$에서의 값이 $\Psi(t, \tau)$인 함수는 $J$에서 미분가능하고 그 미분계수가 $E(t, \tau)$이다. 그러므로 그 (1)에 의해, $G(\tau) = \int_0^1 \Psi(t, \tau)\,dt = g(x_0 + \tau e_j)$로 정한 $G : J \to \mathbb{R}$는 미분가능하고
$$
G'(0) = \int_0^1 E(t, 0)\,dt
$$
이다. $-\delta < \tau < \delta$인 모든 $\tau$에서 $x_0 + \tau e_j \in U$이고, $\alpha(\tau) = g(x_0 + \tau e_j)$로 정한 $\alpha : (-\delta, \delta) \to \mathbb{R}$는 $G$의 제한이므로 [[derivative|미분계수와 도함수]]의 (2)에 의해 $0$에서 미분가능하고 $\alpha'(0) = G'(0)$이다. 편도함수의 정의($r = \delta$)에 의해 $\partial_j g(x_0)$가 있고 $\partial_j g(x_0) = \int_0^1 E(t, 0)\,dt$이다.

**(바) 적분의 계산.** $\sigma = \sigma_{p,x_0}$로 두면 $\sigma(t) = p + t(x_0 - p) = y(t, 0)$이고 $\eta(0) = x_0 - p$이다. 곡선 (4)에 의해 $\sigma$는 $[0, 1]$에서 미분가능하고 $\sigma'(t) = x_0 - p$이다. $\varphi(t) = F_j(\sigma(t))$로 정한 $\varphi : [0, 1] \to \mathbb{R}$에 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)를 쓰면, $\varphi$는 $[0, 1]$의 모든 점에서 미분가능하고 $\varphi'(t) = \langle b_j(\sigma(t)), x_0 - p \rangle$이다. $F$가 회전이 없으므로 모든 $y \in U$와 $k$에서 $b_j(y)$의 $k$에서의 값 $\partial_k F_j(y)$는 $\partial_j F_k(y)$, 곧 $\partial_j F(y)$의 $k$에서의 값과 같다. 그래서 $b_j(y) = \partial_j F(y)$이고
$$
E(t, 0) = t\,\varphi'(t) + \varphi(t)
$$
이다. $\psi(t) = t\varphi(t)$로 정한 $\psi : [0, 1] \to \mathbb{R}$는 [[derivative|미분계수와 도함수]]의 (1)(항등함수의 미분계수 $1$)과 [[derivative-rules|미분법]]의 (4)에 의해 미분가능한 함수이고 $\psi'(t) = \varphi(t) + t\varphi'(t) = E(t, 0)$이다. [[differentiable-implies-continuous|미분가능하면 연속]]에 의해 $\psi$는 연속함수이고, [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (2)에 의해 $t$에서의 값이 $E(t, 0)$인 함수는 리만 적분가능하다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\begin{aligned}
\partial_j g(x_0) &= \int_0^1 E(t, 0)\,dt \\
&= \psi(1) - \psi(0) \\
&= \varphi(1) - 0 = F_j(x_0)
\end{aligned}
$$
이다.

**(사) 마무리.** $x_0 \in U$와 $j$가 아무것이었으므로, 퍼텐셜 (1)의 (나)에 의해 $g$는 $F$의 퍼텐셜이다. 회전 (3)에 의해 $g$는 $U$ 위에서 두 번 연속미분가능하다. $x = p$이면 $x - p = 0_{\mathbb{R}^n}$이므로 피적분함수는 모든 $t$에서 $\langle F(p), 0_{\mathbb{R}^n} \rangle = 0$이고, [[riemann-integral]]의 (5)에 의해 $g(p) = 0$이다.

**2의 증명.** $F$가 퍼텐셜을 가지면 회전 (3)에 의해 $F$는 회전이 없다. 거꾸로 $F$가 회전이 없으면, $U$는 별 모양 열린집합이므로 $U$가 그 점에 대해 별 모양인 $p \in U$가 있고, (1)에 의해 $F$는 퍼텐셜을 갖는다.

**3의 증명.** [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (2)에 의해 $U$는 연결 부분집합이므로, [[zero-derivative-on-connected-open-set|연결 열린집합에서 도함수가 0 인 사상]]의 뜻으로 연결 열린집합이다. $h$가 $F$의 퍼텐셜이면, $g$도 퍼텐셜이므로 퍼텐셜 (2)의 (ii)에 의해 모든 $x \in U$에서 $h(x) = g(x) + c$인 실수 $c$가 있다. 거꾸로 그런 $c$가 있으면 퍼텐셜 (2)의 (i)에 의해 $h$는 퍼텐셜이다. 끝으로 $h$가 퍼텐셜이면 $g(p) = 0$이므로 $h(x) - h(p) = (g(x) + c) - (0 + c) = g(x) = \int_{\sigma_{p,x}} F$이다([[real-number-arithmetic|실수의 계산 법칙]]). $\blacksquare$
:::

## 예시와 반례

:::example[평면의 벡터장에서 공식으로 구한 퍼텐셜]
$U = \mathbb{R}^2$, $p = (0, 0)$이고 $F(x) = (2x_1 x_2,\ x_1^2 + 1)$이라 합시다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)으로 계산하면 $\partial_1 F_1(x) = 2x_2$, $\partial_2 F_1(x) = 2x_1$, $\partial_1 F_2(x) = 2x_1$, $\partial_2 F_2(x) = 0$이고 모두 연속이므로, [[curl-free-vector-field|회전이 없는 벡터장]]의 (1)과 (2)의 (iii)에 의해 $F$는 회전이 없습니다. $\mathbb{R}^2$는 [[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (1)에 의해 $p$에 대해 별 모양입니다.

$(1 - t)p + tx = tx$이므로 $F(tx) = (2t^2 x_1 x_2,\ t^2 x_1^2 + 1)$이고
$$
\begin{aligned}
\langle F(tx), x \rangle &= 2t^2 x_1^2 x_2 \\
&\quad + (t^2 x_1^2 + 1)x_2 \\
&= 3t^2 x_1^2 x_2 + x_2
\end{aligned}
$$
입니다. [[linearity-of-the-integral|적분의 선형성]]과 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)에 의해 $\int_0^1 t^2\,dt = \tfrac{1}{3}$, $\int_0^1 1\,dt = 1$이므로, (1)의 공식으로 $g(x) = \int_0^1 (3t^2 x_1^2 x_2 + x_2)\,dt = x_1^2 x_2 + x_2$입니다. 실제로 $\partial_1 g(x) = 2x_1 x_2$, $\partial_2 g(x) = x_1^2 + 1$이고 $g(0, 0) = 0$입니다. (3)에 의해 $F$의 퍼텐셜은 $x_1^2 x_2 + x_2 + c$ 꼴뿐입니다.
:::

:::counterexample[회전이 있는 벡터장에 쓴 공식]
$U = \mathbb{R}^2$, $p = (0, 0)$이고 $F(x) = (-x_2,\ x_1)$이라 합시다. 공식의 적분은 여전히 정해집니다. $\langle F(tx), x \rangle = -tx_2 x_1 + tx_1 x_2 = 0$이므로 모든 $x$에서 $g(x) = 0$입니다. 그런데 $\partial_1 g(x) = 0$이고 $F_1(x) = -x_2$이므로, $x_2 \ne 0$인 점에서 $g$는 $F$의 퍼텐셜이 아닙니다.

실제로 $\partial_2 F_1(x) = -1 \ne 1 = \partial_1 F_2(x)$이므로 [[curl-free-vector-field|회전이 없는 벡터장]]의 (5)에 의해 $F$는 어떤 퍼텐셜도 갖지 않습니다. 증명에서 회전이 없다는 가정은 (바)의 $b_j(y) = \partial_j F(y)$에서만 쓰였고, 이 벡터장에서는 바로 그 등식이 깨집니다.
:::

## 확인 질문

:::check[$U = \mathbb{R}^3$에서 상수 벡터장 $F(x) = v$($v \in \mathbb{R}^3$는 정해진 원소)에 (1)의 공식을 기준점 $p$로 쓰면 $g$는 무엇인가?]
$F$의 모든 편도함수는 $0$이므로 $F$는 회전이 없고, $\mathbb{R}^3$는 모든 점에 대해 별 모양입니다. 피적분함수는 $t$에 무관한 $\langle v, x - p \rangle$이므로 [[riemann-integral]]의 (5)에 의해 $g(x) = \langle v, x - p \rangle = v_1(x_1 - p_1) + v_2(x_2 - p_2) + v_3(x_3 - p_3)$입니다. $\partial_j g(x) = v_j$이고 $g(p) = 0$입니다.
:::

:::check[$U \subseteq \mathbb{R}^1$이 별 모양 열린집합이면 $U$ 위의 연속미분가능한 벡터장은 늘 퍼텐셜을 갖는가?]
그렇습니다. [[curl-free-vector-field|회전이 없는 벡터장]]의 (2)의 (ii)에 의해 $n = 1$이면 연속미분가능한 벡터장은 모두 회전이 없고, (2)에 의해 퍼텐셜을 갖습니다.
:::
