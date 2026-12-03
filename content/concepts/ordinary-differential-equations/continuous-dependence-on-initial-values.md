---
title: 초깃값에 대한 연속 의존성
title_en: Continuous Dependence on Initial Values
aliases: [초깃값에 대한 연속성, 해의 연속 의존성, 초깃값과 오른쪽 변에 대한 의존성, continuous dependence on initial conditions, dependence on initial values]
kind: theorem
field: ordinary-differential-equations
msc: ["34A12"]
level: undergrad
summary: "F 가 연속이고 상태 변수에 대하여 국소 립시츠이면, 닫힌구간 위에서 x′ = F(t, x) 의 해와 x′ = G(t, x) 의 해의 차는 (초깃값의 차 + M|t − t₀|) exp(L|t − t₀|) 이하이다. L 과 M 은 두 그래프 조각을 합친 콤팩트 집합에서 정한다. 같은 방정식이면 차는 초깃값의 차의 exp(L|t − t₀|) 배 이하이다. 정의역이 열려 있으면 최대 구간에 든 닫힌구간 [a, b] 마다 초깃값이 충분히 가까운 해의 최대 구간도 [a, b] 를 품고 이 어림을 만족한다."
requires: [set, subset, function, set-operations, real-number-arithmetic, derivative-rules, closed-interval-is-compact, real-order-axioms, order-properties-of-reals, absolute-value, interval, upper-bound-and-supremum, infimum-exists, real-valued-function, continuous-function, oriented-integral, monotonicity-of-the-integral, exponential-function, derivative, chain-rule, real-function-space, norm-in-inner-product-space, triangle-inequality-for-norm, metric-space, metric-space-examples, open-ball, continuous-map, continuity-in-metric-spaces, max-metric-and-product-topology, compact-space, continuous-image-of-compact, product-of-compact-spaces, heine-borel-in-rn, lebesgue-number-lemma, family-of-sets, lipschitz-map, continuity-of-maps-into-rn, curves-and-mean-value-inequality, integral-of-vector-valued-function, system-of-first-order-equations, lipschitz-in-the-state-variable, uniqueness-on-an-interval, maximal-solution, maximal-solution-leaves-compact-sets, gronwall-inequality]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "2.4절 Dependence on the initial condition, Theorem 2.8 과 그 증명 (pp.43–44), 식 (2.42)–(2.43) 과 그 뒤 문단 (p.44), Theorem 2.9 와 그 증명 (pp.44–45), 연습문제 2.13 (p.48)"
    checked: original
    note: "출처 Theorem 2.8(p.43)은 f, g 의 해 x, y 에 대하여 |x(t) − y(t)| ≤ |x₀ − y₀|e^{L|t−t₀|} + (M/L)(e^{L|t−t₀|} − 1) 을 진술하고, L 과 M 을 두 그래프를 품는 '어떤 집합' V 위의 상한으로 정한다. 이 항목의 (2)는 같은 길(삼각부등식과 그론월 부등식)로 증명하되, 그론월 부등식의 이 사이트판 (3)의 약한 꼴을 써서 오른쪽을 (|x₀ − y₀| + M|t − t₀|)e^{L|t−t₀|} 으로 진술한다. 이 꼴은 출처의 꼴 이상이고 L = 0 에서도 따로 다루지 않아도 된다(출처의 M/L 은 L = 0 에서 정해지지 않는다). V 는 두 그래프 조각의 합집합으로 정해 콤팩트라는 것을 (1)로 보이며, 출처가 '일반성을 잃지 않고 t₀ = 0' 으로 두고 t ≥ 0 만 적는 것과 달리 t ≤ t₀ 도 함께 다룬다. (3)은 출처 (2.43)(p.44)과 같은 어림이고, 출처는 그 뒤 문단에서 1차원 선형 방정식 ẋ = x 가 이보다 나은 어림이 일반적으로 없음을 보인다고 적는다. 예시 '앞쪽에서 등호가 되는 방정식'은 같은 발상의 예이다. 예시 '같은 초깃값에서 오른쪽 변만 다른 두 방정식'은 출처의 부등식 (2.40) 이 등식이 되는 자율 방정식 f(x), g(x) 를 찾으라는 출처 연습문제 2.13(p.48)과 같은 종류의 물음이다. (4)는 출처 Theorem 2.9(pp.44–45)의 증명이 국소 존재 정리의 상자를 반으로 줄여 가까운 초깃값의 해가 같은 시각 구간에 있음을 얻는 것과 같은 종류의 결론을, 최대 해의 정의역에 든 임의의 닫힌구간 [a, b] 에 대해 관(tube)과 르베그 수로 보인 것이다. 출처의 f 의 정의역 U 는 ℝ^{n+1} 의 열린집합이다."
  - ref: lebl-diffyqs
    loc: "1.2.1소절 Slope fields, 그림 1.4 뒤 문단 (p.28)"
    checked: original
    note: "출처(p.28)는 y′ = xy 의 기울기장에서 초깃값의 작은 변화가 해의 행동을 크게 바꿀 수 있다고 비형식으로 적는다. 증명은 출처에 없다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(로지스틱 예의 해와 발산 시각 ln 2, √(1+t) 의 끝 재계산). 독립 검토 없음."
added: 2026-12-02
---

:::statement
$n$은 자연수이고, $\mathbb{R} \times \mathbb{R}^n$의 거리 $d$, 연립 1계 미분방정식과 그 해, 초깃값 문제와 그 해는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이며, 상태 변수에 대한 $L$-립시츠와 국소 립시츠는 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이고, 최대 해는 [[maximal-solution|최대 해]]의 것이다. $\exp$는 [[exponential-function]]의 것이다. 아래에서 $D \subseteq \mathbb{R} \times \mathbb{R}^n$이고, $F, G : D \to \mathbb{R}^n$는 연속이며, $F$는 상태 변수에 대하여 국소 립시츠이다.

1. (그래프 조각과 상수) $a < b$인 실수 $a$, $b$와 $t_0 \in [a, b]$에 대하여 $\varphi : [a, b] \to \mathbb{R}^n$이 $[a, b]$ 위에서 $x' = F(t, x)$의 해이고 $\psi : [a, b] \to \mathbb{R}^n$이 $[a, b]$ 위에서 $x' = G(t, x)$의 해라 하자. 그러면
   $$
   \begin{aligned}
   V = {}&\{(t, \varphi(t)) : t \in [a, b]\} \\
   &\cup \{(t, \psi(t)) : t \in [a, b]\}
   \end{aligned}
   $$
   는 $D$의 콤팩트 부분집합이고, $F$가 $V$ 위에서 상태 변수에 대하여 $L$-립시츠인 실수 $L \ge 0$과 $V$의 모든 점 $q$에서 $\lVert F(q) - G(q) \rVert \le M$인 실수 $M \ge 0$이 있다.
2. (두 방정식의 해의 차) (1)의 $\varphi$, $\psi$, $V$와, $F$가 $V$ 위에서 상태 변수에 대하여 $L$-립시츠이고 $V$의 모든 점에서 $\lVert F - G \rVert \le M$인 실수 $L, M \ge 0$에 대하여, $c = \lVert \varphi(t_0) - \psi(t_0) \rVert$로 두면 $[a, b]$의 모든 $t$에서
   $$
   \begin{aligned}
   &\lVert \varphi(t) - \psi(t) \rVert \\
   &\quad \le (c + M|t - t_0|) \\
   &\qquad \cdot \exp(L|t - t_0|)
   \end{aligned}
   $$
   이다.
3. (같은 방정식) $G = F$이면 (2)를 $M = 0$으로 쓸 수 있다. 곧 (1)의 $\varphi$, $\psi$와 $F$가 $V$ 위에서 상태 변수에 대하여 $L$-립시츠인 $L \ge 0$에 대하여 $[a, b]$의 모든 $t$에서 $\lVert \varphi(t) - \psi(t) \rVert \le \lVert \varphi(t_0) - \psi(t_0) \rVert \exp(L|t - t_0|)$이다.
4. (가까운 초깃값의 해는 같은 구간에 있다) $D$가 $(\mathbb{R} \times \mathbb{R}^n, d)$의 열린집합이고, $(t_0, x_0) \in D$이며, $\varphi : J \to \mathbb{R}^n$이 초깃값 문제 $x' = F(t, x)$, $x(t_0) = x_0$의 최대 해라 하자. $a < b$이고 $t_0 \in [a, b] \subseteq J$이면, 양수 $r$와 실수 $L \ge 0$이 있어 다음이 성립한다. $\lVert y_0 - x_0 \rVert < r\exp(-L(b - a))$인 모든 $y_0 \in \mathbb{R}^n$에 대하여 $(t_0, y_0) \in D$이고, 초깃값 문제 $x' = F(t, x)$, $x(t_0) = y_0$의 최대 해 $\psi : J_{y_0} \to \mathbb{R}^n$은 $[a, b] \subseteq J_{y_0}$를 만족하며, $[a, b]$의 모든 $t$에서
   $$
   \begin{aligned}
   &\lVert \psi(t) - \varphi(t) \rVert \\
   &\quad \le \lVert y_0 - x_0 \rVert \\
   &\qquad \cdot \exp(L|t - t_0|) < r
   \end{aligned}
   $$
   이다.
:::

:::english
$n$ is a natural number, and the metric $d$ on $\mathbb{R} \times \mathbb{R}^n$, systems of first-order differential equations and their solutions, and initial value problems and their solutions are those of the entry on systems of first-order differential equations; $L$-Lipschitz continuity and local Lipschitz continuity in the state variable are those of the entry on the Lipschitz condition in the state variable, and maximal solutions are those of the entry on maximal solutions. $\exp$ is that of the entry on the exponential function. Throughout, $D \subseteq \mathbb{R} \times \mathbb{R}^n$, $F, G : D \to \mathbb{R}^n$ are continuous, and $F$ is locally Lipschitz in the state variable.

1. (Pieces of graphs and constants) Let $a < b$ be real numbers and $t_0 \in [a, b]$, let $\varphi : [a, b] \to \mathbb{R}^n$ be a solution of $x' = F(t, x)$ on $[a, b]$, and let $\psi : [a, b] \to \mathbb{R}^n$ be a solution of $x' = G(t, x)$ on $[a, b]$. Then
   $$
   \begin{aligned}
   V = {}&\{(t, \varphi(t)) : t \in [a, b]\} \\
   &\cup \{(t, \psi(t)) : t \in [a, b]\}
   \end{aligned}
   $$
   is a compact subset of $D$, and there are a real number $L \ge 0$ such that $F$ is $L$-Lipschitz in the state variable on $V$ and a real number $M \ge 0$ such that $\lVert F(q) - G(q) \rVert \le M$ at every point $q$ of $V$.
2. (The difference of solutions of two equations) For $\varphi$, $\psi$, $V$ as in (1) and real numbers $L, M \ge 0$ such that $F$ is $L$-Lipschitz in the state variable on $V$ and $\lVert F - G \rVert \le M$ at every point of $V$, putting $c = \lVert \varphi(t_0) - \psi(t_0) \rVert$, for every $t$ in $[a, b]$
   $$
   \begin{aligned}
   &\lVert \varphi(t) - \psi(t) \rVert \\
   &\quad \le (c + M|t - t_0|) \\
   &\qquad \cdot \exp(L|t - t_0|).
   \end{aligned}
   $$
3. (The same equation) If $G = F$, then (2) may be used with $M = 0$. That is, for $\varphi$, $\psi$ as in (1) and $L \ge 0$ such that $F$ is $L$-Lipschitz in the state variable on $V$, $\lVert \varphi(t) - \psi(t) \rVert \le \lVert \varphi(t_0) - \psi(t_0) \rVert \exp(L|t - t_0|)$ for every $t$ in $[a, b]$.
4. (Solutions with nearby initial values live on the same interval) Let $D$ be open in $(\mathbb{R} \times \mathbb{R}^n, d)$, $(t_0, x_0) \in D$, and let $\varphi : J \to \mathbb{R}^n$ be the maximal solution of the initial value problem $x' = F(t, x)$, $x(t_0) = x_0$. If $a < b$ and $t_0 \in [a, b] \subseteq J$, then there are a positive number $r$ and a real number $L \ge 0$ such that the following holds. For every $y_0 \in \mathbb{R}^n$ with $\lVert y_0 - x_0 \rVert < r\exp(-L(b - a))$, we have $(t_0, y_0) \in D$, the maximal solution $\psi : J_{y_0} \to \mathbb{R}^n$ of the initial value problem $x' = F(t, x)$, $x(t_0) = y_0$ satisfies $[a, b] \subseteq J_{y_0}$, and for every $t$ in $[a, b]$
   $$
   \begin{aligned}
   &\lVert \psi(t) - \varphi(t) \rVert \\
   &\quad \le \lVert y_0 - x_0 \rVert \\
   &\qquad \cdot \exp(L|t - t_0|) < r.
   \end{aligned}
   $$
:::

## 직관

같은 법칙을 따르는 두 점이 처음에 조금 떨어져 있으면 시간이 지나며 얼마나 벌어질 수 있을까요? 국소 립시츠 조건은 "가까운 두 상태의 속도 차이는 거리의 $L$배 이하"라는 말이므로, 거리가 벌어지는 빠르기도 거리의 $L$배 이하입니다. 그래서 거리는 많아야 지수함수 $\exp(L|t - t_0|)$의 빠르기로 자랍니다. 법칙 자체가 $M$만큼 다르면 그 차이가 매 순간 더해지므로 $M|t - t_0|$이 붙습니다. 이 셈을 정확히 하는 도구가 [[gronwall-inequality|그론월 부등식]]의 상수 꼴입니다.

(4)는 이 어림을 최대 해에 씁니다. 해 $\varphi$의 그래프를 알맞게 작은 반지름 $r$인 관(tube)으로 감싸면, 그 관은 콤팩트이고 $D$ 안에 있습니다. 가까운 초깃값의 해는 관을 떠나기 전까지 (3)의 어림을 만족하는데, 초깃값의 차가 $r\exp(-L(b - a))$보다 작으면 그 어림이 $r$보다 작아 관을 떠날 수 없습니다. 관 안에 머무는 최대 해는 [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다]]에 의해 $[a, b]$ 안에서 끝날 수 없습니다.

$0 < L$이면 어림의 오른쪽은 $|t - t_0|$이 커질 때 지수함수로 커지고, (4)는 닫힌구간 $[a, b]$마다 따로 $r$를 줍니다. 아래 반례 '모든 시각에서 통하는 r 이 없는 방정식'은 실수 전체에서 해가 있어도 한 $r$로 모든 시각을 덮을 수는 없는 경우를 보입니다.

## 증명

:::idea
적분방정식에서 두 해의 차를 쓰고 삼각부등식으로 $\lVert F(s, \varphi) - G(s, \psi) \rVert \le L\lVert \varphi - \psi \rVert + M$을 얻으면, 그론월 부등식의 상수 꼴이 (2)를 준다. (4)는 $\varphi$의 그래프를 감싸는 콤팩트한 관 위에서 상수 $L$을 정하고, 가까운 해가 관을 처음 떠나는 시각들의 하한을 보아 떠날 수 없음을 보인다.
:::

:::hint
(2)에서 $t < t_0$일 때도 $\bigl\lVert \int_{t_0}^{t} H \bigr\rVert \le \bigl|\int_{t_0}^{t} \lVert H(s) \rVert\,ds\bigr|$라는 방향 있는 적분의 어림을 쓰면 그론월 부등식의 (3)의 (ii)의 꼴이 됩니다.
:::

:::hint
(4)에서 관 $T$를 $[a, b] \times C(0_{\mathbb{R}^n}, r)$의 연속 상으로 쓰면 콤팩트입니다. 앞쪽과 뒤쪽을 한 번에 다루려면 $t_0$에서 $\sigma \in \{1, -1\}$ 방향으로 $u$만큼 간 시각 $t_0 + \sigma u$를 쓰세요.
:::

:::proof
"연립 (n)"은 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]], "적분 (n)"은 [[integral-of-vector-valued-function|벡터값 함수의 적분]], "그론월 (n)"은 [[gronwall-inequality|그론월 부등식]], "최대 (n)"은 [[maximal-solution|최대 해]], "탈출 (n)"은 [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다]]의 번호이다. $X = \mathbb{R} \times \mathbb{R}^n$에 거리 $d$를 준다.

**(1).** 연립 (2)의 (i)의 끝 문장에 의해 두 그래프 조각은 $D$의 콤팩트 부분집합이고, [[compact-space]]의 (6)에 의해 그 합집합 $V$도 그렇다. 국소 립시츠의 정의에 의해 $F$가 $V$ 위에서 상태 변수에 대하여 $L$-립시츠인 $L \ge 0$이 있다. $q$에서의 값이 $F(q) - G(q)$인 함수 $D \to \mathbb{R}^n$은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2), (3)에 의해 연속이므로, 연립 (5)의 끝 문장을 이 함수와 $V$에 쓰면 $M \ge 0$이 있다.

**(2).** $s \in [a, b]$에서의 값이 $H(s) = F(s, \varphi(s)) - G(s, \psi(s))$인 곡선 $H$와 $g(s) = \lVert \varphi(s) - \psi(s) \rVert$로 정한 $g : [a, b] \to \mathbb{R}$를 생각한다. 연립 (2)의 (i)과 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 $H$, $\lVert H \rVert$, $g$는 연속이고 $0 \le g$이다. 연립 (2)의 (ii)를 두 해에 쓰고 적분 (3)을 쓰면 $[a, b]$의 모든 $t$에서
$$
\begin{aligned}
&\varphi(t) - \psi(t) \\
&\quad = \varphi(t_0) - \psi(t_0) + \int_{t_0}^{t} H
\end{aligned}
$$
이다. $s \in [a, b]$이면 $(s, \varphi(s))$와 $(s, \psi(s))$는 $V$의 같은 시각의 두 점이고 $(s, \psi(s)) \in V$이므로, $H_1(s) = F(s, \varphi(s)) - F(s, \psi(s))$, $H_2(s) = F(s, \psi(s)) - G(s, \psi(s))$로 두면 $H(s) = H_1(s) + H_2(s)$이고 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)에 의해
$$
\begin{aligned}
\lVert H(s) \rVert &\le \lVert H_1(s) \rVert + \lVert H_2(s) \rVert \\
&\le Lg(s) + M
\end{aligned}
$$
이다. $c = \lVert \varphi(t_0) - \psi(t_0) \rVert$로 두면, 삼각부등식의 (1)과 적분 (7)에 의해 $g(t) \le c + \bigl|\int_{t_0}^{t} \lVert H(s) \rVert\,ds\bigr|$이다. $t_0 \le t$이면 [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)에 의해 $\int_{t_0}^{t} \lVert H(s) \rVert\,ds \le \int_{t_0}^{t} (Lg(s) + M)\,ds$이고, 두 적분은 같은 이유로 $0$ 이상이다. $t < t_0$이면 [[oriented-integral|방향 있는 적분]]의 (1)에 의해 두 적분의 절댓값은 $\int_{t}^{t_0}$로 쓴 적분이고 같은 비교가 성립한다. 따라서 $[a, b]$의 모든 $t$에서
$$
g(t) \le c + \Bigl|\int_{t_0}^{t} (Lg(s) + M)\,ds\Bigr|
$$
이다. 그론월 (3)의 (ii)를 $I = [a, b]$, $\psi$ 대신 $g$에 쓰면 (2)가 나온다.

**(3).** $G = F$이면 $V$의 모든 점에서 $\lVert F - G \rVert = 0$이므로 (2)를 $M = 0$으로 쓸 수 있다.

**(4).** *(가) 관 $T$와 상수.* 연립 (2)의 (i)의 끝 문장에 의해 $\Gamma = \{(t, \varphi(t)) : t \in [a, b]\}$는 $D$의 콤팩트 부분집합이고 [[compact-space]]의 (4)에 의해 $X$의 콤팩트 부분집합이다. $\{D\}$는 $\Gamma$를 덮는 열린집합들의 집합족이므로([[family-of-sets]]의 (3)) [[lebesgue-number-lemma|르베그 수 보조정리]]의 (1)에 의해 $\Gamma$에 대한 르베그 수 $\delta > 0$이 있다. $r = \delta/2$로 두고
$$
\begin{aligned}
T = \{&(t, z) : t \in [a, b], \\
&\lVert z - \varphi(t) \rVert \le r\}
\end{aligned}
$$
라 하자. $(t, z) \in T$이면 $d((t, z), (t, \varphi(t))) = \lVert z - \varphi(t) \rVert \le r < \delta$이므로 $(t, z) \in B((t, \varphi(t)), \delta) \subseteq D$이다. 따라서 $T \subseteq D$이다.

$T$는 콤팩트이다. $[a, b] \times C(0_{\mathbb{R}^n}, r)$에 $X$의 거리의 부분공간 거리를 주고 $h(t, w) = (t, \varphi(t) + w)$로 정한 $h : [a, b] \times C(0_{\mathbb{R}^n}, r) \to X$를 생각한다. $h$의 상은 $T$이다($z = \varphi(t) + w$, $\lVert w \rVert \le r$). $(s, v)$에서 $h$가 연속임을 보이자. 양수 $\varepsilon$이 주어지면 $\varphi$는 $s$에서 연속이므로([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (2), [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)) 양수 $\delta_1$이 있어 $t \in [a, b]$, $|t - s| < \delta_1$이면 $\lVert \varphi(t) - \varphi(s) \rVert < \varepsilon/2$이다. $\delta' = \min\{\delta_1, \varepsilon/2\}$로 두면, $d((t, w), (s, v)) < \delta'$일 때 $|t - s| < \delta'$이고 $\lVert w - v \rVert < \varepsilon/2$이므로 노름의 삼각부등식에 의해
$$
\begin{aligned}
&d(h(t, w), h(s, v)) \\
&\quad \le \max\{|t - s|, \\
&\qquad\ \lVert \varphi(t) - \varphi(s) \rVert + \lVert w - v \rVert\} \\
&\quad < \varepsilon
\end{aligned}
$$
이다. 거리공간의 연속의 (1)에 의해 $h$는 연속이다. $[a, b]$는 콤팩트이고([[closed-interval-is-compact|닫힌구간의 콤팩트성]]의 (1)) $C(0_{\mathbb{R}^n}, r)$은 콤팩트이므로([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)) [[product-of-compact-spaces|콤팩트 공간의 곱]]의 (4)와 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (1)에 의해 정의역은 콤팩트이다. [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)에 의해 $T$는 $X$의 콤팩트 부분집합이고, $T \subseteq D$이므로 [[compact-space]]의 (4)에 의해 $D$의 콤팩트 부분집합이다. 국소 립시츠의 정의에 의해 $F$가 $T$ 위에서 상태 변수에 대하여 $L$-립시츠인 $L \ge 0$이 있다. 이 $r$, $L$이 (4)의 수이다.

*(나) 초깃값.* $\lVert y_0 - x_0 \rVert < r\exp(-L(b - a))$라 하자. $0 \le L(b - a)$이므로 $\exp(-L(b - a)) \le 1$이고([[exponential-function]]의 (1), (2)), $\lVert y_0 - \varphi(t_0) \rVert < r$이다. 따라서 $(t_0, y_0) \in T \subseteq D$이고, $D$가 열려 있으므로 최대 (3)에 의해 최대 해 $\psi : J_{y_0} \to \mathbb{R}^n$이 있다. $J_{y_0}$를 줄여 $J'$로 쓴다.

*(다) 어림이 성립하는 곳.* $t \in J' \cap [a, b]$이고 $t \ne t_0$이며, $t_0$과 $t$ 사이의 닫힌구간을 $P$라 하자. $P$의 모든 $s$에서 $(s, \psi(s)) \in T$이면, $P \subseteq J \cap J'$이므로 $\varphi|_P$와 $\psi|_P$는 $P$ 위에서 $x' = F(t, x)$의 해이고(연립 (3)의 (i)), (1)의 $V$를 이 둘로 만들면 $V \subseteq T$이다([[set-operations|합집합]]). [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (1)에 의해 $F$는 $V$ 위에서 $L$-립시츠이므로, (3)에 의해
$$
\begin{aligned}
&\lVert \psi(t) - \varphi(t) \rVert \\
&\quad \le \lVert y_0 - x_0 \rVert \exp(L|t - t_0|) \\
&\quad \le \lVert y_0 - x_0 \rVert \exp(L(b - a)) \\
&\quad < r
\end{aligned}
$$
이다([[exponential-function]]의 (2)와 $|t - t_0| \le b - a$, 같은 항목의 (5)의 $\exp(L(b - a))\exp(-L(b - a)) = 1$). 이것을 (다′)이라 부른다. $t = t_0$이면 같은 어림은 $\lVert y_0 - x_0 \rVert < r$이다.

*(라) 해는 관을 떠나지 않는다.* $\sigma \in \{1, -1\}$을 하나 정하고, $\ell$을 $\sigma = 1$이면 $b - t_0$, $\sigma = -1$이면 $t_0 - a$로 두자. $\ell = 0$이면 할 것이 없으므로 $0 < \ell$이라 하자. $0 \le u \le \ell$이면 $p(u) = t_0 + \sigma u \in [a, b]$이다. $U = \{u \in \mathbb{R} : 0 \le u \le \ell,\ p(u) \in J'\}$은 $0$을 품고, $u \in U$이고 $0 \le u' \le u$이면 $p(u')$는 $t_0$과 $p(u)$ 사이에 있어 $J'$에 드므로 $u' \in U$이다. $u \in U$에서의 값이 $k(u) = \lVert \psi(p(u)) - \varphi(p(u)) \rVert$인 함수 $k : U \to \mathbb{R}$는 연속이다($\psi$, $\varphi$의 연속과 $p$의 연속, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)).

$A = \{u \in U : r \le k(u)\}$가 공집합이 아니라고 하자. $A$는 $0$으로 아래로 유계이므로 [[infimum-exists|하한의 존재]]의 (4)에 의해 하한 $\tau$가 있고, $A$의 원소 $u_1$에 대해 $0 \le \tau \le u_1$이므로 $\tau \in U$이다.
- $0 \le u < \tau$인 $u$는 $A$에 들지 않으므로 $k(u) < r$이다.
- $k(\tau) \le r$이다. $\tau = 0$이면 $k(0) = \lVert y_0 - x_0 \rVert < r$이다. $0 < \tau$이고 $r < k(\tau)$이면, $\varepsilon = k(\tau) - r$에 $k$의 $\tau$에서의 연속을 쓴 양수 $\eta$에 대하여 $u = \tau - \tfrac{1}{2}\min\{\eta, \tau\}$는 $0 \le u < \tau$이고 $k(u) > r$이 되어 앞 줄과 어긋난다.
- 따라서 $0 \le u \le \tau$이면 $(p(u), \psi(p(u))) \in T$이다. $t_0$과 $p(\tau)$ 사이의 시각은 모두 이런 $p(u)$이므로, (다)에 의해 $k(\tau) < r$이다.
- $\varepsilon = r - k(\tau)$에 $k$의 $\tau$에서의 연속을 쓰면 양수 $\eta'$이 있어 $u \in U$, $|u - \tau| < \eta'$이면 $k(u) < r$이다. 첫째 줄과 함께 $u < \tau + \eta'$인 $U$의 원소는 $A$에 들지 않으므로 $\tau + \eta'$이 $A$의 하계가 되어 $\tau$가 하한이라는 것과 어긋난다([[upper-bound-and-supremum]]).

따라서 $A = \emptyset$이다. $\sigma = 1$, $-1$ 모두에 대해 이것이 성립하므로, $J' \cap [a, b]$의 모든 $t$에서 $\lVert \psi(t) - \varphi(t) \rVert < r$, 곧 $(t, \psi(t)) \in T$이다.

*(마) $[a, b] \subseteq J'$.* $b \notin J'$이라 하자. $J'$의 원소 가운데 $b$보다 큰 것이 있으면 $t_0 \le b$이므로 [[interval]]의 조건 (ii)에 의해 $b \in J'$이 되어야 하므로, $J'$은 $b$로 위로 유계이고 $\beta = \sup J' \le b$이다. 최대 (3)의 (i)에 의해 $\beta \notin J'$이고 $t_0 \le t < \beta$인 모든 $t$가 $J'$에 들며 $t_0 < \beta$이다. 탈출 (1)을 $K = T$에 쓰면 $t_1 \in J'$이 있어 $t_1 < t$인 $J'$의 모든 $t$에서 $(t, \psi(t)) \notin T$이다. 최대 (3)에 의해 $J'$은 최댓값을 갖지 않으므로 $\max\{t_1, t_0\} < t$인 $t \in J'$이 있다. 이 $t$는 $t_0 < t < \beta \le b$이므로 $J' \cap [a, b]$에 들고, (라)에 의해 $(t, \psi(t)) \in T$이다. 어긋나므로 $b \in J'$이다. $a \notin J'$이라 하면 같은 이유로 $J'$은 $a$로 아래로 유계이고 $\alpha = \inf J' \ge a$이며, 최대 (3)의 (ii)와 탈출 (2)를 $K = T$에 쓰고 $t < \min\{t_1, t_0\}$인 $t \in J'$을 잡으면 같은 어긋남이 나온다. 따라서 $a, b \in J'$이고 $[a, b] \subseteq J'$이다.

마지막으로 (라)에 의해 $[a, b]$의 모든 $t$에서 (다)의 가정이 성립하므로 (다′)이 $[a, b]$ 전체에서 성립한다. $\blacksquare$
:::

## 예시와 반례

:::example[앞쪽에서 등호가 되는 방정식]
$D = \mathbb{R} \times \mathbb{R}^1$이고 $F(t, x) = 3x$라 합시다. 같은 시각의 두 점에서 $\lVert 3x - 3y \rVert = 3\lVert x - y \rVert$이므로 $F$는 상태 변수에 대하여 $3$-립시츠이고([[norm-in-inner-product-space|노름]]의 (3)), 둘째 사영([[lipschitz-map|립시츠 사상]]의 (6)의 (iv))의 $3$배이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2), (3)에 의해 연속입니다. 실수 $c$에 대하여 $\varphi_c(t) = c\exp(3t)e_1$은 [[chain-rule|연쇄법칙]]과 [[exponential-function]]의 (3)에 의해 $\varphi_c'(t) = 3c\exp(3t)e_1 = F(t, \varphi_c(t))$이므로 $\mathbb{R}$ 위의 해이고, $\varphi_c(0) = ce_1$입니다.

$[a, b] = [-1, 1]$, $t_0 = 0$에서 두 해 $\varphi_c$, $\varphi_{c'}$에 (3)을 $L = 3$으로 쓰면 $\lVert \varphi_c(t) - \varphi_{c'}(t) \rVert \le |c - c'|\exp(3|t|)$입니다. 실제 차는 $|c - c'|\exp(3t)$이므로 $0 \le t$에서는 등호이고, $t < 0$에서는 실제 차가 어림보다 작습니다. 앞쪽 시각에서는 지수 $L|t - t_0|$을 더 줄일 수 없다는 것을 이 예가 보입니다.
:::

:::example[같은 초깃값에서 오른쪽 변만 다른 두 방정식]
$D = \mathbb{R} \times \mathbb{R}^2$이고 $F(t, x) = (0, 0)$, $G(t, x) = (1, 0)$이라 합시다. $F$는 상태 변수에 대하여 $0$-립시츠이고, 모든 점에서 $\lVert F - G \rVert = 1$입니다. 초깃값 $x(0) = (2, 5)$에 대하여 $\varphi(t) = (2, 5)$는 $x' = F(t, x)$의, $\psi(t) = (2 + t, 5)$는 $x' = G(t, x)$의 $\mathbb{R}$ 위의 해입니다([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)). $[a, b]$가 $0$을 품는 닫힌구간이면 (2)를 $L = 0$, $M = 1$로 써서 $\lVert \varphi(t) - \psi(t) \rVert \le (0 + |t|)\exp(0) = |t|$를 얻고, 실제 차는 $\lVert (-t, 0) \rVert = |t|$이므로 등호입니다.
:::

:::counterexample[모든 시각에서 통하는 r 이 없는 방정식]
$D = \mathbb{R} \times \mathbb{R}^2$이고 $F(t, x) = (x_2,\ 2x_1x_2)$, $x_0 = (0, 0)$, $t_0 = 0$이라 합시다. $F$는 각 성분이 좌표의 곱과 좌표이므로 연속이고, 콤팩트 집합 $K$ 위에서 $\lVert x \rVert \le c_K$이면 같은 시각의 두 점에서 $\lVert F(t, x) - F(t, y) \rVert \le (1 + 4c_K)\lVert x - y \rVert$이어서([[euclidean-metric-on-rn|유클리드 거리]]의 (3)) 국소 립시츠입니다. $F(t, (0, 0)) = (0, 0)$이므로 최대 해는 $\mathbb{R}$ 위의 영곡선이고, (4)에 의해 닫힌구간 $[0, b]$마다 $r$와 $L$이 있습니다.

그러나 한 $r$로 $0 \le t$ 전체를 덮을 수는 없습니다. $0 < \varepsilon \le 1$이면 $\{t \in \mathbb{R} : t < \varepsilon^{-1}\}$ 위의 $\psi_\varepsilon(t) = \bigl(\varepsilon(1 - \varepsilon t)^{-1},\ \varepsilon^2(1 - \varepsilon t)^{-2}\bigr)$는 [[derivative-rules|미분법]]의 (4), (5)에 의해 첫 성분의 도함수가 $\varepsilon^2(1 - \varepsilon t)^{-2}$, 둘째 성분의 도함수가 $2\varepsilon^3(1 - \varepsilon t)^{-3}$이어서 해이고, $\psi_\varepsilon(0) = (\varepsilon, \varepsilon^2)$입니다. 최대 해를 $\Psi$, 최대 구간을 $J_\varepsilon$이라 하면 [[maximal-solution|최대 해]]의 (2)에 의해 $\{t : t < \varepsilon^{-1}\} \subseteq J_\varepsilon$이고 거기서 $\Psi = \psi_\varepsilon$입니다.

$\varepsilon^{-1} \in J_\varepsilon$이라 합시다. $\Psi$는 $\varepsilon^{-1}$에서 연속이므로 양수 $\eta$가 있어 $|t - \varepsilon^{-1}| < \eta$인 $J_\varepsilon$의 $t$에서 $\lVert \Psi(t) \rVert < B$입니다. 여기서 $B = \lVert \Psi(\varepsilon^{-1}) \rVert + 1 \ge 1$입니다. $h = \tfrac{1}{2}\min\{\eta, B^{-1}\}$, $t = \varepsilon^{-1} - h$로 두면 $h \le \tfrac{1}{2}$이므로 $0 < t < \varepsilon^{-1}$이고 $1 - \varepsilon t = \varepsilon h$인데, $\lVert \Psi(t) \rVert \ge \varepsilon(1 - \varepsilon t)^{-1} = h^{-1} \ge 2B$이므로([[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)) 어긋납니다. 따라서 $\varepsilon^{-1} \notin J_\varepsilon$이고, $0 \in J_\varepsilon$이므로 $J_\varepsilon$은 $\varepsilon^{-1}$보다 큰 원소도 갖지 않습니다. 이제 양수 $r$가 주어지면 $\varepsilon = \min\{1, r/3\}$에 대해 $\lVert (\varepsilon, \varepsilon^2) \rVert \le \varepsilon + \varepsilon^2 \le 2\varepsilon < r$이지만 최대 구간은 $[0, \varepsilon^{-1}]$을 품지 않습니다. 곧 (4)의 $r$는 $b$가 커지면 함께 작아져야 합니다.
:::

## 확인 질문

:::check[$D = \mathbb{R} \times \mathbb{R}^2$, $F(t, x) = -2x$일 때 (3)은 $[-1, 1]$ 위의 두 해에 대해 어떤 어림을 주고, 실제 차는 무엇인가?]
같은 시각의 두 점에서 $\lVert -2x + 2y \rVert = 2\lVert x - y \rVert$이므로 $L = 2$로 (3)을 쓸 수 있고, $t_0 = 0$에서 $\lVert \varphi(t) - \psi(t) \rVert \le \lVert \varphi(0) - \psi(0) \rVert\exp(2|t|)$입니다. 해는 $\exp(-2t)$에 초깃값을 곱한 것이므로 실제 차는 $\lVert \varphi(0) - \psi(0) \rVert\exp(-2t)$입니다. $t \le 0$에서는 어림과 같고, $0 < t$에서는 어림보다 훨씬 작습니다.
:::

:::check[(3)에서 $\varphi(t_0) = \psi(t_0)$이면 무엇을 얻는가?]
오른쪽이 $0$이므로 $[a, b]$의 모든 $t$에서 $\varphi(t) = \psi(t)$입니다. 같은 방정식의 두 해가 한 시각에서 같으면 $[a, b]$ 전체에서 같다는 유일성을 (3)이 다시 줍니다.
:::
