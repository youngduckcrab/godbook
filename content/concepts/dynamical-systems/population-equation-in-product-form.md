---
title: 성장률이 곱해진 방정식
title_en: Population Equations in Product Form
aliases: [곱 꼴의 개체수 방정식, 불변집합 안의 안정, 불변집합 안의 랴푸노프 판정, Kolmogorov equations, per-capita growth rate, stability relative to an invariant set]
kind: theorem
field: dynamical-systems
msc: ["37C75", "34D20", "92D25"]
level: undergrad
proof: full
summary: "각 좌표의 변화율이 그 좌표와 한 개체당 성장률의 곱인 방정식에서, 좌표의 부호가 바뀌지 않는 까닭과 성장률의 시간 평균, 경계의 평형점에서 밀려나는 조건을 증명한다. 또 열린집합이 아닌 불변집합 안에서 평형점이 안정이라는 말을 정의하고 그에 맞는 랴푸노프 판정을 증명한다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, upper-bound-and-supremum, infimum-exists, continuous-map, continuity-in-metric-spaces, continuity-of-maps-into-rn, metric-space-examples, open-set-in-metric-space, open-ball, compact-space, closed-subset-of-compact, heine-borel-in-rn, intermediate-value-theorem, limit-at-infinity, derivative-and-monotonicity, limits-of-monotone-functions, oriented-integral, natural-logarithm, exponential-function, laws-of-logarithm, continuously-differentiable-map, first-order-linear-equation, equilibrium-and-stability, flow-of-an-autonomous-system, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, derivative-along-solutions]
sources:
  - ref: hong-pego-lotka-volterra
    loc: "2.1절 식 (1) (p.4), 상태공간과 지지의 불변 (p.5), 2.2절 식 (3) (p.5), 2.3.2절 (pp.6–7)"
    checked: original
    note: "출처의 방정식은 성장률이 일차식인 로트카–볼테라 계이다. 모든 좌표가 0 이상인 집합이 불변이고 좌표가 양수인 종의 집합이 시간에 따라 변하지 않는다는 것을 증명 없이 말하며, (4)는 식 (3)의 평형점 조건을 일반 성장률로 쓴 것이다. 2.3.2절은 안정을 불변인 상태공간에 제한해 생각하는 것이 자연스럽다고 하고, ℝ² 에서는 안정이 아니지만 사분면에 제한하면 점근 안정인 이차식의 예를 든다. (5)의 정의는 이 생각을 일반 불변집합에 대하여 적은 것이다. 예시 '반직선 안에서만 안정인 평형점' 은 출처의 그 예(p.6)에서 둘째 식을 뺀 것과 같은 꼴이다."
  - ref: hofbauer-schreiber-invasion-graphs
    loc: "2절 식 (1) (pp.2–3), 4.1절의 시간 평균 (p.7)"
    checked: original
    note: "일부 변수만 성장률이 곱해진 꼴이고 나머지 변수는 일반적인 방정식을 따르는 모형을 쓴다. 이 항목이 곱 꼴을 성분마다 따로 정의한 것과 같은 모양이다. 4.1절은 로트카–볼테라 계에서 해의 시간 평균이 평형점으로 가고 성장률의 평균이 그 점의 성장률로 간다는 것을 적는다. (2)의 (ii)는 그 가운데 양수 둘 사이에 머무는 종의 성장률의 평균이 0 으로 간다는 부분을 일반 성장률에서 말한 것이다."
  - ref: teschl-ode-dynamical-systems
    loc: "7.1절 식 (7.13) (p.213), Problem 7.2 (p.214), 6.6절 Lemma 6.11, Theorem 6.13, 6.14 (pp.200–202)"
    checked: original
    note: "(7.13)은 두 종의 경우이다. Problem 7.2 는 로그를 미분해 한 주기에 걸쳐 적분하라고 하며, (2)는 같은 계산을 주기해가 아닌 해에도 쓴 것이다. 6.6절의 랴푸노프 정리는 열린 근방의 함수에 대한 것이고, (6)의 증명은 그 논법을 불변집합과 닫힌 공의 교집합 위로 옮겨 이 사이트가 썼다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장과 빠진 유계 가정, 출처 메모 한 문장을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이며, $f : U \to \mathbb{R}^n$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$, 평형점, 안정, 점근 안정, 불안정, "$\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $q$로 수렴한다"는 말은 그 항목의 것이고, 불변과 앞쪽 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 것이다. $\varphi_x(t)$의 $i$번째 성분을 $\varphi_{x,i}(t)$로 쓴다. 열린 공 $B(q, r)$와 닫힌 공 $C(q, r)$는 [[open-ball]], 콤팩트 부분집합은 [[compact-space]], $\ln$은 [[natural-logarithm|자연로그]], $\exp$는 [[exponential-function|지수함수]]의 것이다. $U$의 부분집합에는 부분공간 거리를 준다.

**곱 꼴.** $i \in \{1, \dots, n\}$이라 하자. 연속함수 $g_i : U \to \mathbb{R}$가 있어 모든 $x \in U$에서
$$
f_i(x) = x_i\,g_i(x)
$$
이면 $x' = f(x)$의 **$i$번째 식이 곱 꼴**이라 하고, $g_i$를 $i$번째 **한 개체당 성장률**(per-capita growth rate)이라 한다. 줄여서 성장률이라고도 한다. $x_i$를 $i$번째 종의 수로 읽으면 $g_i$는 한 개체가 수의 변화에 이바지하는 몫이다. 모든 $i$에서 그러면 $x' = f(x)$를 **성장률이 곱해진 방정식**이라 한다. 거꾸로 $g = (g_1, \dots, g_n) : U \to \mathbb{R}^n$이 평형점과 점근 안정의 가정을 만족하면, 성분이 $x_i\,g_i(x)$인 $f$도 그 가정을 만족한다.

다음이 성립한다. (1)–(3)에서 $i$번째 식은 곱 꼴이고 $g_i$는 그 성장률이다.

1. (해의 식과 부호) $x \in U$이면 모든 $t \in I_x$에서
   $$
   \begin{aligned}
   &\varphi_{x,i}(t) \\
   &\quad = x_i\exp\Bigl(\int_0^t g_i(\varphi_x(s))\,ds\Bigr)
   \end{aligned}
   $$
   이다. 따라서 $U$의 세 부분집합 $\{x : x_i = 0\}$, $\{x : 0 < x_i\}$, $\{x : x_i < 0\}$은 모두 불변이다. 모든 식이 곱 꼴이면, $\{1, \dots, n\}$의 부분집합 $J$마다 $i \in J$이면 $0 < x_i$이고 $i \notin J$이면 $x_i = 0$인 $x \in U$ 전체의 집합은 불변이고, 모든 $i$에서 $0 \le x_i$인 $x \in U$ 전체의 집합도 불변이다.
2. (성장률의 평균) $x \in U$이고 $0 < x_i$라 하자.
   - (i) $T \in I_x$이면
     $$
     \begin{aligned}
     &\int_0^T g_i(\varphi_x(t))\,dt \\
     &\quad = \ln\frac{\varphi_{x,i}(T)}{x_i}
     \end{aligned}
     $$
     이다.
   - (ii) $0 \le t$인 모든 실수 $t$가 $I_x$에 들고, 양수 $\delta$, $c$가 있어 그 모든 $t$에서 $\delta \le \varphi_{x,i}(t) \le c$라 하자. 그러면 모든 양수 $T$에서
     $$
     \begin{aligned}
     &\Bigl|\frac{1}{T}\int_0^T g_i(\varphi_x(t))\,dt\Bigr| \\
     &\quad \le \frac{1}{T}\ln\frac{c}{\delta}
     \end{aligned}
     $$
     이다. 따라서 이 평균은 $T$가 $\infty$로 갈 때 $0$으로 수렴한다.
3. (경계에서 밀려난다) $q \in U$이고 $q_i = 0$, $0 < g_i(q)$라 하자.
   - (i) 양수 $\varepsilon$이 있어, $0 < x_i$인 모든 $x \in U$와 모든 $t_1 \in I_x$에 대하여 $t_1 \le t$이고 $\varepsilon \le \lVert \varphi_x(t) - q \rVert$인 $t \in I_x$가 있다.
   - (ii) $0 < x_i$인 $x \in U$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $q$로 수렴하지 않는다.
   - (iii) $q$가 평형점이고, $q \in M \subseteq U$이며 $M$이 앞쪽 불변이고, 모든 양수 $r$에 대하여 $0 < x_i$인 $x \in M \cap B(q, r)$가 있다고 하자. 그러면 $q$는 아래 (5)의 뜻으로 $M$ 안에서 불안정이다. 특히 $M = U$일 때 $q$는 불안정이다.
4. (평형점) 모든 식이 곱 꼴이라 하자. $q \in U$가 평형점인 것은 정확히 모든 $i \in \{1, \dots, n\}$에서 $q_i = 0$이거나 $g_i(q) = 0$일 때이다.

(5)와 (6)에서 $f$의 식은 곱 꼴이 아니어도 된다. $M \subseteq U$는 앞쪽 불변이고 $q \in M$은 평형점이라 하자. $M$은 열린집합이 아니어도 된다.

5. ($M$ 안의 안정)
   - (i) $q$가 **$M$ 안에서 안정**(stable in $M$)이라는 것은 정확히 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\lVert x - q \rVert < \delta$인 모든 $x \in M$에서 $0 \le t$인 모든 실수 $t$가 $I_x$에 들고 그 모든 $t$에서 $\lVert \varphi_x(t) - q \rVert < \varepsilon$일 때이다. $q$가 **$M$ 안에서 점근 안정**이라는 것은 정확히 $q$가 $M$ 안에서 안정이고, 양수 $\eta$가 있어 $\lVert x - q \rVert < \eta$인 모든 $x \in M$에서 $\varphi_x(t)$가 $t$가 $\infty$로 갈 때 $q$로 수렴할 때이다. $M$ 안에서 안정이 아니면 **$M$ 안에서 불안정**이라 한다.
   - (ii) $M = U$이면 이 말들은 평형점과 점근 안정의 안정, 점근 안정, 불안정과 같다. $q$가 안정이면 $M$ 안에서 안정이고, $q$가 점근 안정이면 $M$ 안에서 점근 안정이다.
   - (iii) $C(q, r) \subseteq M$인 양수 $r$이 있으면 (ii)의 두 역도 성립한다.
6. ($M$ 안의 랴푸노프 판정) $q \in N \subseteq M$이고, 양수 $r_0$이 있어 $M \cap C(q, r_0)$이 콤팩트이고 $N$에 포함된다고 하자. $V : N \to \mathbb{R}$는 연속이고 $V(q) = 0$이며, $x \ne q$인 모든 $x \in N$에서 $0 < V(x)$이다. 다음 두 조건을 생각하자.
   - (c) $x \in N$, $T \in I_x$, $0 \le T$이고 $0 \le t \le T$인 모든 $t$에서 $\varphi_x(t) \in N$이면, $V(\varphi_x(T)) \le V(x)$이다.
   - (c′) (c)가 성립하고, (c)의 $x$, $T$에서 여기에 더해 $x \ne q$이고 $0 < T$이면 $V(\varphi_x(T)) < V(x)$이다.

   그러면 다음이 성립한다.
   - (i) (갇히는 집합) (c)가 성립하고, $r$이 $r \le r_0$인 양수, $m$이 양수이며 $\lVert x - q \rVert = r$인 모든 $x \in M$에서 $m \le V(x)$라 하자(그런 $x$가 없어도 된다). $x \in M$이고 $\lVert x - q \rVert < r$, $V(x) < m$이면, $0 \le t$인 모든 실수 $t$가 $I_x$에 들고 그 모든 $t$에서 $\lVert \varphi_x(t) - q \rVert < r$이고 $V(\varphi_x(t)) \le V(x)$이다. (c′)도 성립하면 이때 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $q$로 수렴한다.
   - (ii) (c)가 성립하면 $q$는 $M$ 안에서 안정이다.
   - (iii) (c′)이 성립하면 $q$는 $M$ 안에서 점근 안정이다.
   - (iv) (도함수로 확인하기) $O$가 $N \subseteq O \subseteq U$인 $\mathbb{R}^n$의 열린집합이고, [[continuously-differentiable-map|연속미분가능]]한 $W : O \to \mathbb{R}$가 있어 모든 $x \in N$에서 $V(x) = W(x)$라 하자. $W_f$는 [[derivative-along-solutions|해를 따른 도함수]]이다. 모든 $x \in N$에서 $W_f(x) \le 0$이면 (c)가 성립하고, 여기에 더해 $x \ne q$인 모든 $x \in N$에서 $W_f(x) < 0$이면 (c′)이 성립한다.
   - (v) ($r_0$이 있는 경우) $\mathbb{R}^n$의 닫힌집합 $F$와 열린집합 $G$가 있어 $M = F \cap G$이고, $\mathbb{R}^n$의 열린집합 $O$가 있어 $q \in O$이고 $N = M \cap O$이면, 위와 같은 $r_0$이 있다.
:::

:::english
Let $n$ be a natural number, let $U$ be an open set in $\mathbb{R}^n$, and let $f : U \to \mathbb{R}^n$ satisfy the hypothesis of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^n$, equilibrium points, stability, asymptotic stability, instability, and the phrase "$\varphi_x(t)$ converges to $q$ as $t$ tends to $\infty$" are those of that entry, and invariance and forward invariance are those of the entry on invariant sets of an autonomous system. We write $\varphi_{x,i}(t)$ for the $i$-th component of $\varphi_x(t)$. The open ball $B(q, r)$ and the closed ball $C(q, r)$, compact subsets, the natural logarithm $\ln$ and the exponential function $\exp$ are those of their entries. Subsets of $U$ carry the subspace metric.

**Product form.** Let $i \in \{1, \dots, n\}$. If there is a continuous function $g_i : U \to \mathbb{R}$ such that for every $x \in U$
$$
f_i(x) = x_i\,g_i(x),
$$
we say that the **$i$-th equation of $x' = f(x)$ is in product form**, and we call $g_i$ the $i$-th **per-capita growth rate**, or growth rate for short. If $x_i$ is read as the number of the $i$-th species, then $g_i$ is the share that one individual contributes to the change of the number. If this holds for every $i$, we call $x' = f(x)$ a **population equation in product form**. Conversely, if $g = (g_1, \dots, g_n) : U \to \mathbb{R}^n$ satisfies the hypothesis of the entry on equilibrium points and asymptotic stability, then so does the $f$ with components $x_i\,g_i(x)$.

The following hold. In (1)–(3) the $i$-th equation is in product form and $g_i$ is its growth rate.

1. (Formula for solutions, and signs) If $x \in U$, then for every $t \in I_x$
   $$
   \begin{aligned}
   &\varphi_{x,i}(t) \\
   &\quad = x_i\exp\Bigl(\int_0^t g_i(\varphi_x(s))\,ds\Bigr).
   \end{aligned}
   $$
   Hence the three subsets $\{x : x_i = 0\}$, $\{x : 0 < x_i\}$, $\{x : x_i < 0\}$ of $U$ are all invariant. If all equations are in product form, then for every subset $J$ of $\{1, \dots, n\}$ the set of all $x \in U$ with $0 < x_i$ for $i \in J$ and $x_i = 0$ for $i \notin J$ is invariant, and so is the set of all $x \in U$ with $0 \le x_i$ for every $i$.
2. (Averages of the growth rate) Let $x \in U$ and $0 < x_i$.
   - (i) If $T \in I_x$, then
     $$
     \begin{aligned}
     &\int_0^T g_i(\varphi_x(t))\,dt \\
     &\quad = \ln\frac{\varphi_{x,i}(T)}{x_i}.
     \end{aligned}
     $$
   - (ii) Suppose that every real $t$ with $0 \le t$ belongs to $I_x$, and that there are positive numbers $\delta$, $c$ with $\delta \le \varphi_{x,i}(t) \le c$ for all those $t$. Then for every positive $T$
     $$
     \begin{aligned}
     &\Bigl|\frac{1}{T}\int_0^T g_i(\varphi_x(t))\,dt\Bigr| \\
     &\quad \le \frac{1}{T}\ln\frac{c}{\delta}.
     \end{aligned}
     $$
     Hence this average converges to $0$ as $T$ tends to $\infty$.
3. (Being pushed away from the boundary) Let $q \in U$, $q_i = 0$ and $0 < g_i(q)$.
   - (i) There is a positive number $\varepsilon$ such that for every $x \in U$ with $0 < x_i$ and every $t_1 \in I_x$ there is $t \in I_x$ with $t_1 \le t$ and $\varepsilon \le \lVert \varphi_x(t) - q \rVert$.
   - (ii) For $x \in U$ with $0 < x_i$, $\varphi_x(t)$ does not converge to $q$ as $t$ tends to $\infty$.
   - (iii) Suppose that $q$ is an equilibrium point, $q \in M \subseteq U$, $M$ is forward invariant, and for every positive $r$ there is $x \in M \cap B(q, r)$ with $0 < x_i$. Then $q$ is unstable in $M$ in the sense of (5) below. In particular, for $M = U$, $q$ is unstable.
4. (Equilibrium points) Suppose that all equations are in product form. Then $q \in U$ is an equilibrium point exactly when, for every $i \in \{1, \dots, n\}$, $q_i = 0$ or $g_i(q) = 0$.

In (5) and (6) the equations of $f$ need not be in product form. Let $M \subseteq U$ be forward invariant and let $q \in M$ be an equilibrium point. $M$ need not be open.

5. (Stability in $M$)
   - (i) $q$ is **stable in $M$** exactly when for every positive $\varepsilon$ there is a positive $\delta$ such that, for every $x \in M$ with $\lVert x - q \rVert < \delta$, every real $t$ with $0 \le t$ belongs to $I_x$ and $\lVert \varphi_x(t) - q \rVert < \varepsilon$ for all those $t$. $q$ is **asymptotically stable in $M$** exactly when $q$ is stable in $M$ and there is a positive $\eta$ such that, for every $x \in M$ with $\lVert x - q \rVert < \eta$, $\varphi_x(t)$ converges to $q$ as $t$ tends to $\infty$. If $q$ is not stable in $M$, it is called **unstable in $M$**.
   - (ii) If $M = U$, these notions agree with stability, asymptotic stability and instability in the entry on equilibrium points and asymptotic stability. If $q$ is stable, it is stable in $M$; if $q$ is asymptotically stable, it is asymptotically stable in $M$.
   - (iii) If there is a positive $r$ with $C(q, r) \subseteq M$, then both converses in (ii) hold.
6. (Lyapunov's criterion in $M$) Let $q \in N \subseteq M$, and suppose that there is a positive $r_0$ such that $M \cap C(q, r_0)$ is compact and contained in $N$. Let $V : N \to \mathbb{R}$ be continuous with $V(q) = 0$ and $0 < V(x)$ for every $x \in N$ with $x \ne q$. Consider the following two conditions.
   - (c) If $x \in N$, $T \in I_x$, $0 \le T$, and $\varphi_x(t) \in N$ for every $t$ with $0 \le t \le T$, then $V(\varphi_x(T)) \le V(x)$.
   - (c′) Condition (c) holds and, for $x$, $T$ as in (c), if moreover $x \ne q$ and $0 < T$, then $V(\varphi_x(T)) < V(x)$.

   Then the following hold.
   - (i) (A trapping set) Suppose that (c) holds, $r$ is a positive number with $r \le r_0$, $m$ is positive, and $m \le V(x)$ for every $x \in M$ with $\lVert x - q \rVert = r$ (there may be no such $x$). If $x \in M$, $\lVert x - q \rVert < r$ and $V(x) < m$, then every real $t$ with $0 \le t$ belongs to $I_x$, and for all those $t$ we have $\lVert \varphi_x(t) - q \rVert < r$ and $V(\varphi_x(t)) \le V(x)$. If (c′) also holds, then in this case $\varphi_x(t)$ converges to $q$ as $t$ tends to $\infty$.
   - (ii) If (c) holds, then $q$ is stable in $M$.
   - (iii) If (c′) holds, then $q$ is asymptotically stable in $M$.
   - (iv) (Checking by derivatives) Let $O$ be an open set in $\mathbb{R}^n$ with $N \subseteq O \subseteq U$, and suppose that there is a continuously differentiable $W : O \to \mathbb{R}$ with $V(x) = W(x)$ for every $x \in N$. Here $W_f$ is the derivative along solutions. If $W_f(x) \le 0$ for every $x \in N$, then (c) holds; if moreover $W_f(x) < 0$ for every $x \in N$ with $x \ne q$, then (c′) holds.
   - (v) (When $r_0$ exists) If there are a closed set $F$ and an open set $G$ in $\mathbb{R}^n$ with $M = F \cap G$, and an open set $O$ in $\mathbb{R}^n$ with $q \in O$ and $N = M \cap O$, then there is an $r_0$ as above.
:::

## 직관

개체가 하나도 없는 종은 저절로 생겨나지 않는다고 합시다. 변화율이 "지금의 수 × 한 개체의 몫"인 방정식은 이 생각을 식으로 적은 것입니다. 한 종일 때의 [[logistic-growth-equation|로지스틱 방정식]] $y' = ry(1 - y/K)$도 이 꼴이고, 한 개체당 성장률은 $r(1 - y/K)$입니다. 그래서 $x_i = 0$에서 출발한 해는 그 자리에 머물고, $x_i$가 양수에서 출발한 해는 $0$에 얼마든지 가까워질 수는 있어도 $0$이 되지는 못합니다. (1)의 식에서 이것이 바로 보입니다. 처음 수에 양수를 곱한 것이 지금의 수입니다.

로그를 취하면 곱이 합으로 바뀝니다. $\ln x_i$의 변화율이 성장률이므로, 성장률을 시간에 걸쳐 모은 것은 로그의 처음과 끝의 차이뿐입니다. 수가 $0$에서도 $\infty$에서도 떨어져 있으면 그 차이는 유계이고, 시간으로 나누면 $0$으로 갑니다. 성장률 자체는 $0$으로 가지 않아도 평균은 $0$으로 갑니다.

(3)은 아주 적은 수로 들어온 종이 늘어나는지를 묻습니다. $i$번째 종이 없는 평형점 $q$에서 성장률 $g_i(q)$가 양수이면, 그 가까이에서 $x_i$는 지수함수처럼 늘어나므로 해가 $q$ 곁에 계속 머물 수 없습니다.

(5)와 (6)은 상태가 놓이는 집합이 열린집합이 아닐 때를 위한 것입니다. 비율을 좌표로 쓰면 좌표의 합이 $1$인 점만 뜻이 있고, 그 집합은 $\mathbb{R}^n$에서 아주 얇습니다. 거기서는 얇은 집합 밖으로 밀었을 때의 일은 묻지 않고, 안에서 조금 밀었을 때의 일만 묻습니다. 랴푸노프의 논법은 평형점을 둘러싼 구면에서 함수의 최솟값을 잡는 데서 시작하는데, 구면 대신 구면과 $M$의 공통부분을 써도 그대로 통합니다. 다만 그 공통부분이 콤팩트여야 하므로 $r_0$에 대한 조건이 붙었습니다.

## 증명

:::idea
(1)–(3)은 $\varphi_{x,i}$가 동차 1계 선형 방정식의 해라는 데서 나온다. (6)은 해가 처음으로 구면에 닿는 시각을 잡아 $V$의 값과 견주고, 수렴은 ω-극한집합 위에서 $V$가 상수라는 것으로 보인다.
:::

:::hint
해 $\varphi_x$를 먼저 고정하고 $a(t) = g_i(\varphi_x(t))$라 두면, $\varphi_{x,i}$는 어떤 방정식의 해인가?
:::

:::hint
(3)의 (i)에서 해가 어느 시각부터 $q$의 가까이에만 머문다고 해 보라. 그 해는 얼마나 오래 있고, $i$번째 성분은 얼마나 커지는가?
:::

:::hint
(6)의 수렴에서 ω-극한집합에 $q$가 아닌 점 $y$가 있다면, $y$에서 출발한 해 위에서 $V$의 값은 어떻게 되어야 하는가? 두 가지로 답해 보라.
:::

:::proof
**(곱 꼴의 $f$와 가정)** $g$가 가정을 만족하고 $f_i(x) = x_i\,g_i(x)$라 하자. $f$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1), (2)에 의해 연속이다. $K$가 $U$의 콤팩트 부분집합이라 하자. $K$가 공집합이면 보일 것이 없다. 아니면 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 $K$에서 $\lVert x \rVert \le c_1$, $\lVert g(x) \rVert \le c_2$인 $0$ 이상의 실수 $c_1$, $c_2$가 있다. $K$에서 $g$의 립시츠 상수를 $L$이라 하면, $x$, $y \in K$에서
$$
\begin{aligned}
&|x_i\,g_i(x) - y_i\,g_i(y)| \\
&\quad \le |x_i|\,|g_i(x) - g_i(y)| \\
&\qquad + |x_i - y_i|\,|g_i(y)| \\
&\quad \le (c_1L + c_2)\lVert x - y \rVert
\end{aligned}
$$
이다. 벡터의 노름은 성분의 절댓값의 합 이하이므로 $\lVert f(x) - f(y) \rVert \le n(c_1L + c_2)\lVert x - y \rVert$이다.

**(1)** $x \in U$라 하고 $t \in I_x$에서 $a(t) = g_i(\varphi_x(t))$라 하자. $\varphi_x$와 $g_i$가 연속이므로 $a$는 연속함수이고, $\varphi_{x,i}' = a\,\varphi_{x,i}$이다. [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 (4)의 (ii)에 의해, 모든 $t_1$, $t \in I_x$에서
$$
\begin{aligned}
&\varphi_{x,i}(t) = \varphi_{x,i}(t_1) \\
&\quad \cdot \exp\Bigl(\int_{t_1}^t g_i(\varphi_x(s))\,ds\Bigr)
\end{aligned}
$$
이다. 이 식을 (가)라 하자. $t_1 = 0$으로 두면 (1)의 식이다. 지수함수의 값은 양수이므로 $\varphi_{x,i}(t)$는 $x_i$와 부호가 같거나 둘 다 $0$이고, 세 집합은 불변이다. 모든 식이 곱 꼴일 때 나머지 집합들은 이런 집합 몇 개의 교집합과 합집합으로 쓸 수 있다. 첫째 것은 $i$마다 $\{x : 0 < x_i\}$와 $\{x : x_i = 0\}$ 가운데 하나를 골라 만든 교집합이고, 둘째 것은 첫째 것들을 모든 $J$에 대하여 합한 것이다. 따라서 자율 연립 방정식의 불변집합의 (2)의 (i)에 의해 모두 불변이다.

**(2)** (i) (1)에 의해 $0 < \varphi_{x,i}(T)$이고 $\varphi_{x,i}(T)/x_i$는 (1)의 지수함수의 값이다. 양변에 $\ln$을 취한다.

(ii) $t = 0$일 때의 가정에서 $\delta \le x_i \le c$이므로, 양수 $T$에서 $\delta/c \le \varphi_{x,i}(T)/x_i \le c/\delta$이다. 로그는 순증가이고 $\ln(\delta/c) = -\ln(c/\delta)$이므로([[laws-of-logarithm|로그의 성질]]의 (2)) (i)의 적분의 절댓값은 $\ln(c/\delta)$ 이하이다. $T$로 나누면 부등식을 얻고, 오른쪽은 $T$가 $\infty$로 갈 때 $0$으로 수렴한다.

**(3)** (i) $\kappa = g_i(q)/2$라 하면 $0 < \kappa$이다. $U$가 열린집합이고 $g_i$가 $q$에서 연속이므로, $C(q, \varepsilon) \subseteq U$이고 모든 $y \in C(q, \varepsilon)$에서 $\kappa \le g_i(y)$인 양수 $\varepsilon$이 있다. 이 $\varepsilon$에 대하여 결론이 거짓이라 하자. 곧 $0 < x_i$인 $x \in U$와 $t_1 \in I_x$가 있어 $t_1 \le t$인 모든 $t \in I_x$에서 $\lVert \varphi_x(t) - q \rVert < \varepsilon$이라 하자. $C(q, \varepsilon)$은 $U$의 콤팩트 부분집합이므로 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (7)의 (i)에 의해 $I_x$는 위로 유계가 아니다. $t_1 \le t$인 모든 $t$에서 (가)에 의해
$$
\varphi_{x,i}(t) \ge \varphi_{x,i}(t_1)\exp(\kappa(t - t_1))
$$
이고 $0 < \varphi_{x,i}(t_1)$이므로 왼쪽은 위로 유계가 아니다. 그런데 $q_i = 0$이므로 $\varphi_{x,i}(t) \le \lVert \varphi_x(t) - q \rVert < \varepsilon$이다. 모순이다.

(ii) 수렴한다면 어느 시각부터 $\lVert \varphi_x(t) - q \rVert < \varepsilon$이어서 (i)과 어긋난다.

(iii) (i)의 $\varepsilon$을 잡는다. $q$가 $M$ 안에서 안정이면 이 $\varepsilon$에 대하여 (5)의 (i)의 $\delta$가 있다. 가정에 의해 $0 < x_i$인 $x \in M \cap B(q, \delta)$가 있고, 모든 $0 \le t$에서 $\lVert \varphi_x(t) - q \rVert < \varepsilon$이다. 이것은 (i)의 $t_1 = 0$인 경우와 어긋난다. $M = U$이면 $U$는 앞쪽 불변이고, $q$의 $i$번째 성분에만 작은 양수를 더한 점이 가정의 $x$이다. 이때 $M$ 안에서 불안정은 (5)의 (ii)에 의해 불안정과 같다.

**(4)** $f(q) = 0$인 것은 정확히 모든 $i$에서 $q_i\,g_i(q) = 0$일 때이다.

**(5)** (ii) $M = U$이면 정의의 문장이 같다. $q$가 안정이거나 점근 안정이면 그 $\delta$와 $\eta$를 $M$의 점에만 쓰면 된다. (iii) $C(q, r) \subseteq M$이면 $\delta$와 $\eta$를 $r$ 이하로 줄일 수 있고, 그러면 $\lVert x - q \rVert < \delta$나 $\lVert x - q \rVert < \eta$인 $x \in U$는 모두 $M$에 든다.

**(6)** (i) $K = M \cap C(q, r)$라 하자. $K$는 콤팩트 집합 $M \cap C(q, r_0)$과 닫힌집합 $C(q, r)$의 교집합이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 콤팩트이고, $K \subseteq N$이다.

$x \in M$, $\lVert x - q \rVert < r$, $V(x) < m$이라 하자. $0 \le t$이고 $r \le \lVert \varphi_x(t) - q \rVert$인 $t \in I_x$가 있다고 하고, 그런 $t$ 전체의 하한을 $\tau$라 하자. $t$에서의 값이 $\lVert \varphi_x(t) - q \rVert$인 함수는 연속이므로 $r \le \lVert \varphi_x(\tau) - q \rVert$이다. 처음 값이 $r$보다 작으므로 $0 < \tau$이고, $0 \le t < \tau$이면 이 함수의 값은 $r$보다 작으므로 $\tau$에서의 값은 $r$ 이하, 곧 $r$이다. $M$은 앞쪽 불변이므로 $0 \le t \le \tau$에서 $\varphi_x(t) \in K \subseteq N$이고, (c)에 의해 $V(\varphi_x(\tau)) \le V(x) < m$이다. 그런데 $\varphi_x(\tau)$는 $q$까지의 거리가 $r$인 $M$의 점이므로 $m \le V(\varphi_x(\tau))$이다. 모순이다. 따라서 $0 \le t$인 모든 $t \in I_x$에서 $\lVert \varphi_x(t) - q \rVert < r$이고 $\varphi_x(t) \in K$이다. 흐름의 (7)의 (i)에 의해 $0 \le t$인 모든 실수 $t$가 $I_x$에 들고, (c)에 의해 $V(\varphi_x(t)) \le V(x)$이다.

이제 (c′)도 성립한다고 하자. $0 \le s \le t$이면 흐름의 (2)에 의해 $\varphi_x(t) = \varphi_y(t - s)$($y = \varphi_x(s)$)이므로, (c)를 $y$에 써서 $V(\varphi_x(t)) \le V(\varphi_x(s))$를 얻는다. 곧 $V(\varphi_x(t))$는 $t$에 대하여 단조감소이고 $0$ 이상이므로, [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)의 (i)에 의해 $\infty$에서 어떤 실수 $\ell$로 수렴한다. [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (1), (2)에 의해 $\omega_f(x)$는 공집합이 아니고 $K$에 포함된다. [[omega-limit-set|ω-극한집합]]의 (7)을 $O = N$으로 쓰면 $\omega_f(x)$의 모든 점에서 $V$의 값은 $\ell$이다.

$y \in \omega_f(x)$이고 $y \ne q$라 하자. $\omega_f(x)$는 불변이고(ω-극한집합의 (3)) 콤팩트이므로 불변집합의 (4)에 의해 $I_y = \mathbb{R}$이고, 모든 $t$에서 $\varphi_y(t) \in \omega_f(x) \subseteq N$이다. (c′)을 $T = 1$로 쓰면 $V(\varphi_y(1)) < V(y)$인데, 두 값은 모두 $\ell$이다. 모순이다. 따라서 $\omega_f(x) = \{q\}$이고, 콤팩트 집합에 머무는 해의 ω-극한집합의 (5)에 의해 $\varphi_x(t)$는 $q$로 수렴한다.

(ii) 양수 $\varepsilon$에 대하여 $\varepsilon$과 $r_0$ 가운데 크지 않은 것을 $r$라 하자. $S = \{x \in M : \lVert x - q \rVert = r\}$는 콤팩트 집합 $M \cap C(q, r_0)$과 닫힌집합의 교집합이므로 콤팩트이고 $N$에 포함된다. $S$가 공집합이면 $m = 1$로 둔다. 아니면 하이네–보렐 정리의 (4)에 의해 $S$에서 $V$의 최솟값이 있고, $q \notin S$이므로 그 값은 양수이다. 그것을 $m$으로 둔다. $V$는 $q$에서 연속이고 $V(q) = 0$이므로, $\delta \le r$인 양수 $\delta$가 있어 $\lVert x - q \rVert < \delta$인 모든 $x \in N$에서 $V(x) < m$이다. $\lVert x - q \rVert < \delta$인 $x \in M$은 $M \cap C(q, r_0) \subseteq N$에 드므로 (i)의 조건을 만족하고, $0 \le t$인 모든 실수 $t$에서 $\lVert \varphi_x(t) - q \rVert < r \le \varepsilon$이다.

(iii) (ii)에 의해 $q$는 $M$ 안에서 안정이다. (ii)의 증명에서 $\varepsilon = r_0$으로 얻은 $\delta$를 $\eta$로 두면, $\lVert x - q \rVert < \eta$인 모든 $x \in M$에서 (i)의 마지막 문장에 의해 $\varphi_x(t)$는 $q$로 수렴한다.

(iv) $x$, $T$가 (c)의 것이라 하자. $T = 0$이면 $\varphi_x(0) = x$이다. $0 < T$이면 $[0, T]$에서 $\varphi_x(t) \in N \subseteq O$이므로 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (3)에 의해 $W(\varphi_x(t))$는 $[0, T]$에서 단조감소이고, (c)가 성립한다. 둘째 조건에서 $x \ne q$이면 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (4)의 (ii)에 의해 모든 $t \in [0, T]$에서 $\varphi_x(t) \ne q$이므로 $W_f(\varphi_x(t)) < 0$이다. 같은 (3)에 의해 $W(\varphi_x(t))$는 순감소이고 (c′)이 성립한다.

(v) $q \in G \cap O$이고 $G \cap O$는 열린집합이므로 $C(q, r_0) \subseteq G \cap O$인 양수 $r_0$이 있다. $M \cap C(q, r_0) = F \cap C(q, r_0)$은 닫힌 유계집합이므로 콤팩트이고, $M \cap O = N$에 포함된다.
:::

## 예시와 반례

:::example[두 식만 곱 꼴인 방정식]
$\mathbb{R}^3$에서 $f(x) = (-x_1x_2,\ (x_1 - 1)x_2,\ x_2)$라 합시다. 첫째와 둘째 식은 곱 꼴이고 성장률은 $-x_2$와 $x_1 - 1$입니다. 셋째 식은 곱 꼴이 아닙니다. $x_3 = 0$이고 $x_2 \ne 0$인 점에서 $f_3(x) \ne 0$이기 때문입니다. (1)에 의해 처음 두 좌표의 부호는 해를 따라 바뀌지 않지만, 셋째 좌표는 $0$에서 출발해 양수가 될 수 있습니다. 이처럼 (1)–(3)은 곱 꼴인 식마다 따로 쓸 수 있습니다.
:::

:::example[반직선 안에서만 안정인 평형점]
$n = 1$, $f(x) = -x_1^2$이라 합시다. 성장률은 $-x_1$입니다. $M = \{x \in \mathbb{R}^1 : 0 \le x_1\}$은 (1)에 의해 불변이고 $0$은 평형점입니다. $N = M$, $V(x) = x_1$로 두고 (6)의 (iv)를 $W(x) = x_1$로 쓰면 $W_f(x) = -x_1^2$이므로, $0$은 $M$ 안에서 점근 안정입니다. 그러나 $0$은 안정이 아닙니다. $x_1 < 0$인 점에서 출발한 해는 $M$의 반대쪽으로 계속 줄어듭니다. 그 해가 어느 음수 아래로 내려가지 않는다면 단조감소이고 유계이므로 평형점으로 수렴해야 하는데, 처음 값보다 작은 평형점은 없습니다. 여기서 $V$는 $M$ 밖에서는 음수라서 보통의 랴푸노프 함수로는 쓸 수 없습니다.
:::

:::example[좌표의 합이 $1$인 선분]
$\mathbb{R}^2$에서 $f(x) = (x_1x_2,\ -x_1x_2)$라 합시다. 두 성분의 합이 $0$이므로 $x_1 + x_2$는 해를 따라 변하지 않고, (1)과 함께 보면 선분 $M = \{x : 0 \le x_1,\ 0 \le x_2,\ x_1 + x_2 = 1\}$은 불변입니다. $q = (1, 0)$은 평형점입니다. $N = \{x \in M : 0 < x_1\}$은 $M$과 열린집합의 교집합이고 $M$은 닫힌집합이므로 (6)의 (v)에 의해 $r_0$이 있습니다. $V(x) = x_2$로 두면 $N$에서 $W_f(x) = -x_1x_2$이고, $x \in N$이 $q$가 아니면 이 값은 음수입니다. 따라서 $q$는 $M$ 안에서 점근 안정입니다. 한편 축 $x_2 = 0$의 점이 모두 평형점이므로, $q$는 $\mathbb{R}^2$에서는 점근 안정이 아닙니다.
:::

:::counterexample[성장률이 경계에서 $0$인 경우]
(3)의 가정 $0 < g_i(q)$를 $0 \le g_i(q)$로 바꿀 수 없습니다. 위의 $f(x) = -x_1^2$에서 $q = 0$이면 $g_1(q) = 0$이고, $0 < x_1$에서 출발한 해는 모두 $0$으로 갑니다. 실제로 이런 해는 단조감소이고 $0$ 이상이므로 평형점으로 수렴하고, 평형점은 $0$뿐입니다.
:::

:::counterexample[$0$으로 가까워지는 해의 평균]
(2)의 (ii)에서 $\delta \le \varphi_{x,i}(t)$를 뺄 수 없습니다. $n = 1$, $f(x) = -x_1$이면 성장률은 늘 $-1$이고, 양수에서 출발한 해는 유계이지만 성장률의 평균은 $-1$입니다. $\ln x_1$이 $-\infty$로 가기 때문에 평균이 $0$이 되지 않습니다.
:::

## 확인 질문

:::check[(1)의 식에는 적분 안에 해 자신이 들어 있다. 그래도 부호에 대하여 말할 수 있는 까닭은 무엇인가?]
해는 이미 있는 것으로 놓고 그 해가 만족하는 식을 적은 것이기 때문입니다. 적분의 값이 얼마인지는 몰라도, 지수함수의 값이 양수라는 것만으로 $\varphi_{x,i}(t)$와 $x_i$의 부호가 같습니다. 해를 구하는 공식이 아니라 해의 성질을 읽는 식입니다.
:::

:::check[(6)에서 $V$의 정의역을 $M$ 전체가 아니라 $N$으로 둔 까닭은 무엇인가?]
$M$의 어떤 점에서는 정의되지 않는 함수를 쓰기 위해서입니다. 예를 들어 $x_i$의 로그가 든 함수는 $x_i = 0$인 점에서 정의되지 않습니다. $q_i$가 양수이면 $q$의 가까이에는 그런 점이 없으므로, $q$ 둘레의 $N$에서만 $V$가 있어도 충분합니다.
:::

:::check[$M$이 점 하나 $\{q\}$이면 (5)와 (6)은 무엇을 말하는가?]
$M$의 점은 $q$뿐이고 $\varphi_q$는 상수이므로 $q$는 $M$ 안에서 점근 안정입니다. (6)의 (i)에서 $q$까지의 거리가 $r$인 $M$의 점이 없어 $m$에 대한 조건은 저절로 성립합니다. 이때 $M$ 안의 안정은 방정식에 대하여 아무것도 알려 주지 않습니다.
:::
