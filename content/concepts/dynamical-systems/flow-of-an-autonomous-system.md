---
title: 자율 연립 방정식의 흐름
title_en: The Flow of an Autonomous System
aliases: [흐름, 국소 흐름, 최대 흐름, 지수 법칙, flow, local flow, flow of an autonomous differential equation, group law of a flow]
kind: theorem
field: dynamical-systems
msc: ["37C10", "34A12"]
level: undergrad
proof: full
summary: "자율 연립 방정식 x′ = f(x) 의 최대 해를 처음 자리 x 와 시각 t 의 함수로 한꺼번에 본 것을 흐름이라 한다. 해 위의 점에서 다시 시작하면 같은 해를 시각만 옮긴 것이 되고, 흐름의 정의역은 열린집합이며 흐름은 연속이다. 앞으로 콤팩트 집합 안에 머무는 해는 뒤의 모든 시각에서 있다. 모든 해가 모든 실수 시각에서 있으면 흐름은 덧셈군 ℝ 의 작용이 된다."
requires: [set, subset, function, function-composition, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, upper-bound-and-supremum, exponential-function, separable-equation-examples, group, number-groups, group-action, real-function-space, norm-in-inner-product-space, triangle-inequality-for-norm, metric-space-examples, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, homeomorphism, max-metric-and-product-topology, compact-space, closed-interval-is-compact, product-of-compact-spaces, curves-and-mean-value-inequality, system-of-first-order-equations, maximal-solution, maximal-solution-leaves-compact-sets, global-existence-under-linear-growth, continuous-dependence-on-initial-values, equilibrium-and-stability, continuously-differentiable-maps-are-locally-lipschitz]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.2절 The flow of an autonomous equation, 식 (6.7) (p.188), 식 (6.8)–(6.10), Theorem 6.1 과 식 (6.11) (p.189), 그 증명과 뒤 문단 (pp.189–190), Problem 6.6 (p.192); 6.1절 Dynamical systems, 식 (6.1), (6.2) (p.187), (6.6) (p.188); 6.3절 Orbits and invariant sets, Lemma 6.3 과 뒤 문단 (p.193); 1.2절 Classification of differential equations, Problem 1.8 (p.8); 1.3절 First order autonomous equations 의 예와 식 (1.34), (1.35) (p.11), 해의 시각을 옮기는 문장 (p.9); 2.4절 Dependence on the initial condition 의 문단 (p.45); 2.6절 Extensibility of solutions, Corollary 2.15 (pp.52–53), Corollary 2.16, Theorem 2.17 (p.53), Problem 2.19 (p.54)"
    checked: original
    note: "출처 (6.8), (6.9)(p.189)는 최대 적분곡선의 정의역을 모은 집합을 W, 그 위의 함수를 Φ : W → M 으로 쓰고 이것을 the flow of our differential equation 이라 부른다. 이 항목의 정의는 같은 것이고, 값은 평형점과 점근 안정의 기호 φ_x(t) 로 쓴다. 출처 (6.10)이 진술 (2)이다. 출처 Theorem 6.1 은 f 가 C^k (k ≥ 1)일 때 W 가 열린집합이고 Φ 가 C^k 라고 진술한다. 이 항목은 f 가 연속이고 콤팩트 부분집합마다 립시츠라는 가정에서 연속까지만 말하고, 미분가능성은 다루지 않는다. 출처의 증명은 해가 지나간 콤팩트 집합을 유한 개의 근방으로 덮고 짧은 시간의 흐름을 거듭 합성하지만, 이 항목은 초깃값에 대한 연속 의존의 (4)를 바로 쓴다. 출처 p.190 은 (6.11)에서 Φ_{−t} 가 Φ_t 의 역함수라는 것과, f 를 −f 로 바꾸면 Φ(t, x) 가 Φ(−t, x) 로 바뀐다는 것을 적는다((5), (6)). 출처 (6.1), (6.2)는 dynamical system 을 반군의 작용으로 정의하고 (6.6)에서 자율 방정식의 흐름을 G = ℝ 의 예로 든다((5)의 (ii)). 출처 Lemma 6.3(p.193)은 앞쪽 궤도가 콤팩트 부분집합에 들면 해가 앞쪽의 모든 시각에서 있다는 것이고 Corollary 2.15 를 근거로 든다((7)). 이 항목은 어느 시각부터 콤팩트 집합에 머물러도 되는 꼴로 진술한다. 출처 Corollary 2.16 은 해가 유한한 시각에서 끝나면 그 시각에 가까워질 때 콤팩트 집합을 벗어난다고 뒤집어 말한다. 출처 Problem 1.8, p.9 의 문장, p.45 의 문단, Problem 2.19 의 앞부분은 자율 방정식의 해의 시각을 옮겨도 해라는 것을 말한다. 출처 Problem 6.6 은 최대 구간의 끝점이 초깃값에 대하여 반연속이라는 것을 묻는데, (3)과 같은 내용을 끝점으로 말한 것이다. 출처 Theorem 2.17 은 선형 증가 조건 아래 모든 해가 ℝ 에서 있다는 것이다((5)의 (iii)). 반례 '제곱근이 든 방정식'에서 쓰는 두 해는 출처 p.11 의 예 f(x) = √|x| 와 식 (1.35)에 나오는 이어 붙인 해와 같은 종류이다."
  - ref: mathlib4-dynamics
    loc: "Flow 의 정의, Dynamics/Flow.lean:81–89; toAddAction, Dynamics/Flow.lean:193–198; toHomeomorph, Dynamics/Flow.lean:299–304"
    checked: original
    note: "이 원본의 Flow 는 위상공간 위에서 덧셈 모노이드 τ 의 모든 원소에 대하여 정의된 연속 작용이다. 시각의 집합이 점마다 다른 흐름은 이 정의에 들지 않는다. (5)의 (i), (ii)는 모든 해가 ℝ 위에서 있을 때 이 항목의 흐름이 그 정의를 만족한다는 것과 같은 말이고, 역함수가 시각 −t 의 함수라는 것이 toHomeomorph 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이다. 자율 연립 방정식 $x' = f(x)$와 그 해, 최대 해와 최대 구간, 함수 $f : U \to \mathbb{R}^n$에 대한 **가정**($f$가 연속이고 $U$의 콤팩트 부분집합마다 립시츠라는 것), $x \in U$에서 출발한 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$은 모두 [[equilibrium-and-stability|평형점과 점근 안정]]의 것이다. $f$가 연속미분가능하면 [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 그 가정이 성립한다. $\mathbb{R}^n$에는 유클리드 거리 $\lVert x - y \rVert$를, $\mathbb{R} \times \mathbb{R}^n$에는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 거리 $d$를 주고, 그 부분집합에는 부분공간 거리를 준다. 콤팩트 부분집합은 [[compact-space]]의 것이다. 아래에서 $f : U \to \mathbb{R}^n$은 이 가정을 만족한다.

**흐름.** 집합
$$
\begin{aligned}
\mathscr{W}_f = \{&(t, x) \in \mathbb{R} \times U : \\
&t \in I_x\}
\end{aligned}
$$
에서 정의되고 $(t, x)$에서의 값이 $\varphi_x(t)$인 함수 $\mathscr{W}_f \to U$를 $x' = f(x)$의 **흐름**(flow)이라 한다. $U$의 점마다 거기에서 출발한 최대 해를 모두 모아 $t$와 $x$ 두 자리의 함수로 본 것이다. 해의 존재 구간 $I_x$는 $x$마다 다를 수 있다.

다음이 성립한다. 아래에서 $x \in U$이다.

1. (시각 $0$) $(0, x) \in \mathscr{W}_f$이고 $\varphi_x(0) = x$이다. $I_x$는 $0$을 품고 최댓값도 최솟값도 갖지 않는 구간이며, $\varphi_x$는 연속미분가능하고 모든 $t \in I_x$에서 $\varphi_x'(t) = f(\varphi_x(t))$이다.
2. (시각 옮기기) $s \in I_x$이고 $y = \varphi_x(s)$이면
   $$
   I_y = \{t \in \mathbb{R} : s + t \in I_x\}
   $$
   이고, 모든 $t \in I_y$에서 $\varphi_y(t) = \varphi_x(s + t)$이다. 특히 $-s \in I_y$이고 $\varphi_y(-s) = x$이다.
3. (정의역은 열려 있다)
   - (i) $x_0 \in U$이고 $a$, $b \in I_{x_0}$이며 $a \le 0 \le b$라 하자. 그러면 양수 $\delta$와 $0 \le C$인 실수 $C$가 있어, $\lVert x - x_0 \rVert < \delta$인 모든 $x \in \mathbb{R}^n$은 $x \in U$이고 $a$, $b \in I_x$이며, $a \le t \le b$인 모든 실수 $t$에서
     $$
     \begin{aligned}
     &\lVert \varphi_x(t) - \varphi_{x_0}(t) \rVert \\
     &\quad \le C\lVert x - x_0 \rVert
     \end{aligned}
     $$
     이다.
   - (ii) $\mathscr{W}_f$는 $(\mathbb{R} \times \mathbb{R}^n, d)$의 열린집합이다.
4. (연속)
   - (i) 흐름 $\mathscr{W}_f \to U$는 연속이다.
   - (ii) (시각을 고정하면) $y \in U$, $s \in I_y$이고 $\varepsilon$이 양수이면 양수 $\delta$가 있어, $\lVert z - y \rVert < \delta$인 모든 $z \in \mathbb{R}^n$은 $z \in U$, $s \in I_z$이고 $\lVert \varphi_z(s) - \varphi_y(s) \rVert < \varepsilon$이다.
5. (모든 해가 모든 시각에서 있을 때) 모든 $x \in U$에서 $I_x = \mathbb{R}$이라 하자. 그러면 $\mathscr{W}_f = \mathbb{R} \times U$이고 다음이 성립한다.
   - (i) 실수 $t$마다, $x$에서의 값이 $\varphi_x(t)$인 함수 $U \to U$는 [[homeomorphism|위상동형사상]]이고, 그 역함수는 $x$에서의 값이 $\varphi_x(-t)$인 함수이다.
   - (ii) $t \cdot x = \varphi_x(t)$로 정한 함수 $\mathbb{R} \times U \to U$는 덧셈군 $(\mathbb{R}, +)$의 $U$ 위의 [[group-action|작용]]이다.
   - (iii) $U = \mathbb{R}^n$이고 $0$ 이상인 실수 $M$, $L$이 있어 모든 $x \in \mathbb{R}^n$에서 $\lVert f(x) \rVert \le M + L\lVert x \rVert$이면, 모든 $x$에서 $I_x = \mathbb{R}$이다.
6. (시각 뒤집기) $-f : U \to \mathbb{R}^n$도 가정을 만족한다. $x' = -f(x)$의 $x$에서 출발한 최대 해는 $\{t \in \mathbb{R} : -t \in I_x\}$에서 정의되고 $t$에서의 값이 $\varphi_x(-t)$인 함수이다. 여기서 $I_x$와 $\varphi_x$는 $x' = f(x)$의 것이다.
7. (콤팩트 집합에 머무는 해) $K$가 $U$의 콤팩트 부분집합이고 $t_1 \in I_x$라 하자.
   - (i) $t_1 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in K$이면, $I_x$는 위로 유계가 아니고 $0 \le t$인 모든 실수 $t$가 $I_x$에 든다.
   - (ii) $t \le t_1$인 모든 $t \in I_x$에서 $\varphi_x(t) \in K$이면, $I_x$는 아래로 유계가 아니고 $t \le 0$인 모든 실수 $t$가 $I_x$에 든다.
   - (iii) 모든 $t \in I_x$에서 $\varphi_x(t) \in K$이면 $I_x = \mathbb{R}$이다.
8. (해는 모두 흐름에서 나온다)
   - (i) $\psi : I' \to \mathbb{R}^n$이 구간 $I'$ 위에서 $x' = f(x)$의 해이고 $t_1 \in I'$이며 $y = \psi(t_1)$이라 하자. 그러면 $y \in U$이고, 모든 $t \in I'$에서 $t - t_1 \in I_y$이며 $\psi(t) = \varphi_y(t - t_1)$이다.
   - (ii) (더 작은 열린집합) $O$가 $\mathbb{R}^n$의 열린집합이고 $x \in O \subseteq U$라 하자. 제한 $f|_O$도 가정을 만족한다. $x' = f|_O(x)$의 $x$에서 출발한 최대 해의 최대 구간을 $I^O_x$라 하면 $I^O_x \subseteq I_x$이고, 그 최대 해는 $\varphi_x$의 $I^O_x$로의 제한이다. 또 $I'$이 $0$을 품는 구간이고 $I' \subseteq I_x$이며 모든 $t \in I'$에서 $\varphi_x(t) \in O$이면 $I' \subseteq I^O_x$이다.
:::

:::english
$n$ is a natural number and $U$ is an open subset of $\mathbb{R}^n$. The autonomous system $x' = f(x)$ and its solutions, maximal solutions and maximal intervals, the **assumption** on a function $f : U \to \mathbb{R}^n$ (that $f$ is continuous and is Lipschitz on each compact subset of $U$), and the maximal solution $\varphi_x : I_x \to \mathbb{R}^n$ starting at $x \in U$ are all those of the entry on equilibrium points and asymptotic stability. If $f$ is continuously differentiable, the assumption holds by (4) of the entry on continuously differentiable maps being locally Lipschitz in the state variable. $\mathbb{R}^n$ is given the Euclidean metric $\lVert x - y \rVert$, $\mathbb{R} \times \mathbb{R}^n$ is given the metric $d$ of the entry on systems of first-order differential equations, and their subsets are given the subspace metric. Compact subsets are those of the entry on compact spaces. Below, $f : U \to \mathbb{R}^n$ satisfies this assumption.

**Flow.** The function $\mathscr{W}_f \to U$ defined on the set
$$
\begin{aligned}
\mathscr{W}_f = \{&(t, x) \in \mathbb{R} \times U : \\
&t \in I_x\}
\end{aligned}
$$
whose value at $(t, x)$ is $\varphi_x(t)$ is called the **flow** of $x' = f(x)$. It collects the maximal solutions starting at all the points of $U$ and regards them as one function of the two places $t$ and $x$. The interval of existence $I_x$ may differ from one $x$ to another.

The following hold. Below, $x \in U$.

1. (Time $0$) $(0, x) \in \mathscr{W}_f$ and $\varphi_x(0) = x$. $I_x$ is an interval that contains $0$ and has neither a maximum nor a minimum, $\varphi_x$ is continuously differentiable, and $\varphi_x'(t) = f(\varphi_x(t))$ for all $t \in I_x$.
2. (Shifting time) If $s \in I_x$ and $y = \varphi_x(s)$, then
   $$
   I_y = \{t \in \mathbb{R} : s + t \in I_x\}
   $$
   and $\varphi_y(t) = \varphi_x(s + t)$ for all $t \in I_y$. In particular $-s \in I_y$ and $\varphi_y(-s) = x$.
3. (The domain is open)
   - (i) Let $x_0 \in U$, $a$, $b \in I_{x_0}$ and $a \le 0 \le b$. Then there are a positive number $\delta$ and a real number $C$ with $0 \le C$ such that every $x \in \mathbb{R}^n$ with $\lVert x - x_0 \rVert < \delta$ satisfies $x \in U$ and $a$, $b \in I_x$, and for all real numbers $t$ with $a \le t \le b$
     $$
     \begin{aligned}
     &\lVert \varphi_x(t) - \varphi_{x_0}(t) \rVert \\
     &\quad \le C\lVert x - x_0 \rVert .
     \end{aligned}
     $$
   - (ii) $\mathscr{W}_f$ is an open subset of $(\mathbb{R} \times \mathbb{R}^n, d)$.
4. (Continuity)
   - (i) The flow $\mathscr{W}_f \to U$ is continuous.
   - (ii) (With the time fixed) If $y \in U$, $s \in I_y$ and $\varepsilon$ is positive, then there is a positive number $\delta$ such that every $z \in \mathbb{R}^n$ with $\lVert z - y \rVert < \delta$ satisfies $z \in U$, $s \in I_z$ and $\lVert \varphi_z(s) - \varphi_y(s) \rVert < \varepsilon$.
5. (When every solution exists for all time) Suppose $I_x = \mathbb{R}$ for all $x \in U$. Then $\mathscr{W}_f = \mathbb{R} \times U$ and the following hold.
   - (i) For each real number $t$, the function $U \to U$ whose value at $x$ is $\varphi_x(t)$ is a homeomorphism, and its inverse is the function whose value at $x$ is $\varphi_x(-t)$.
   - (ii) The function $\mathbb{R} \times U \to U$ given by $t \cdot x = \varphi_x(t)$ is an action of the additive group $(\mathbb{R}, +)$ on $U$.
   - (iii) If $U = \mathbb{R}^n$ and there are real numbers $M$, $L \ge 0$ with $\lVert f(x) \rVert \le M + L\lVert x \rVert$ for all $x \in \mathbb{R}^n$, then $I_x = \mathbb{R}$ for all $x$.
6. (Reversing time) $-f : U \to \mathbb{R}^n$ also satisfies the assumption. The maximal solution of $x' = -f(x)$ starting at $x$ is the function defined on $\{t \in \mathbb{R} : -t \in I_x\}$ whose value at $t$ is $\varphi_x(-t)$. Here $I_x$ and $\varphi_x$ are those of $x' = f(x)$.
7. (Solutions that stay in a compact set) Let $K$ be a compact subset of $U$ and $t_1 \in I_x$.
   - (i) If $\varphi_x(t) \in K$ for all $t \in I_x$ with $t_1 \le t$, then $I_x$ is not bounded above and every real number $t$ with $0 \le t$ belongs to $I_x$.
   - (ii) If $\varphi_x(t) \in K$ for all $t \in I_x$ with $t \le t_1$, then $I_x$ is not bounded below and every real number $t$ with $t \le 0$ belongs to $I_x$.
   - (iii) If $\varphi_x(t) \in K$ for all $t \in I_x$, then $I_x = \mathbb{R}$.
8. (Every solution comes from the flow)
   - (i) Let $\psi : I' \to \mathbb{R}^n$ be a solution of $x' = f(x)$ on an interval $I'$, let $t_1 \in I'$, and let $y = \psi(t_1)$. Then $y \in U$, and for all $t \in I'$ we have $t - t_1 \in I_y$ and $\psi(t) = \varphi_y(t - t_1)$.
   - (ii) (A smaller open set) Let $O$ be an open subset of $\mathbb{R}^n$ with $x \in O \subseteq U$. The restriction $f|_O$ also satisfies the assumption. If $I^O_x$ denotes the maximal interval of the maximal solution of $x' = f|_O(x)$ starting at $x$, then $I^O_x \subseteq I_x$ and that maximal solution is the restriction of $\varphi_x$ to $I^O_x$. Moreover, if $I'$ is an interval containing $0$ with $I' \subseteq I_x$ and $\varphi_x(t) \in O$ for all $t \in I'$, then $I' \subseteq I^O_x$.
:::

## 직관

해 하나를 볼 때는 처음 자리 $x$를 정해 두고 시각 $t$를 움직입니다. 흐름은 같은 수 $\varphi_x(t)$를 두고 $x$도 함께 움직여 보자는 것입니다. 강물에 비유하면, 해 하나는 나뭇잎 한 장이 지나간 길이고 흐름은 물 전체의 움직임입니다. 시각 $t$를 고정하면 "지금 $x$에 있는 물이 $t$만큼 뒤에 어디에 있는가"를 말하는 함수가 됩니다. 비유가 맞지 않는 곳도 있습니다. 강물은 어제와 오늘의 빠르기가 다를 수 있지만, 여기서는 속도 $f(x)$가 자리에만 달려 있고 시각에는 달려 있지 않습니다. 또 나뭇잎은 언제까지나 떠내려가지만, 방정식의 해는 유한한 시각 뒤에 더 이을 수 없게 되기도 합니다. 그래서 흐름의 정의역은 $\mathbb{R} \times U$ 전체가 아니라 $\mathscr{W}_f$입니다.

(2)는 "$s$만큼 간 다음 다시 $t$만큼 가는 것은 한 번에 $s + t$만큼 가는 것과 같다"는 말입니다. 속도가 시각에 달려 있지 않으므로, 도중의 점 $y$에서 시계를 $0$으로 되돌려도 그 뒤의 길은 바뀌지 않습니다. 해가 하나뿐이라는 것이 여기에 꼭 필요합니다. 한 점에서 갈라지는 길이 둘 있으면 "$t$만큼 뒤의 자리"라는 말에 뜻이 없습니다.

(3)과 (4)는 처음 자리를 조금 바꾸었을 때의 이야기입니다. $x_0$에서 출발한 해가 시각 $a$에서 $b$까지 있으면, 충분히 가까운 곳에서 출발한 해도 같은 동안 있고 그동안 가까이에 있습니다. 여기서 $a$, $b$는 미리 정해 둔 시각입니다. $b$를 늘리면 $\delta$는 더 작아지고 $C$는 더 커질 수 있으므로, 먼 뒤의 모습까지 가깝다는 말은 아닙니다.

(7)은 해가 끊어지는 방식을 말해 줍니다. 해가 어느 시각에 끊어지려면 $U$의 어떤 콤팩트 부분집합에도 머물러 있을 수 없습니다. 거꾸로, 콤팩트 집합 안에 갇힌 것만 확인하면 그 해는 뒤의 모든 시각에서 있습니다. 해의 식을 모르고도 "$t$가 한없이 커질 때"를 말할 수 있게 해 주는 것이 이 사실입니다.

## 증명

:::idea
새로 만드는 것은 거의 없다. 시각을 옮긴 해와 뒤집은 해가 다시 해라는 것에 최대 해의 유일성을 더하면 (2), (6), (8)이 나온다. (3)과 (4)는 초깃값에 대한 연속 의존 정리를 $0$을 안에 품는 닫힌구간에 쓰는 것이고, (7)은 최대 해가 시각과 상태를 함께 본 콤팩트 집합을 벗어난다는 정리를 $[t_1, \beta] \times K$에 쓰는 것이다.
:::

:::hint
(2)에서 $\varphi_x$ 자신이 초깃값 문제 $x' = f(x)$, $x(s) = y$의 최대 해라는 것을 먼저 확인하고, 같은 문제의 최대 해를 $\varphi_y$로도 적어 보라.
:::

:::hint
(3)의 (i)에서 $a = 0$이거나 $b = 0$일 수 있고 둘 다 $0$일 수도 있다. $I_{x_0}$에 최댓값도 최솟값도 없다는 것을 써서 $a' < a$, $b < b'$인 $a'$, $b'$을 $I_{x_0}$에서 잡아라.
:::

:::hint
(7)의 (i)에서 $I_x$가 위로 유계라고 가정하고 상한을 $\beta$라 하면, $t_1 \le t$인 동안 $(t, \varphi_x(t))$는 어느 콤팩트 집합 안에 있는가?
:::

:::proof
"평형 (n)"은 [[equilibrium-and-stability|평형점과 점근 안정]], "연립 (n)"은 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]], "최대 (n)"은 [[maximal-solution|최대 해]]의 번호이다. $F_f : \mathbb{R} \times U \to \mathbb{R}^n$은 평형점과 점근 안정에서처럼 $F_f(t, x) = f(x)$인 함수이다. 평형 (1)에 의해 $\mathbb{R} \times U$는 $(\mathbb{R} \times \mathbb{R}^n, d)$의 열린집합이고 $F_f$는 연속이며 상태 변수에 대하여 국소 립시츠이다. 따라서 $x' = F_f(t, x)$에 최대 (1)–(4)를 쓸 수 있다.

**(1)** 평형 (1)에 의해 $0 \in I_x$이고 $I_x$는 최댓값도 최솟값도 갖지 않는 구간이며 $\varphi_x$의 값은 모두 $U$에 든다. $\varphi_x$는 초깃값 문제 $x' = f(x)$, $x(0) = x$의 해이므로 $\varphi_x(0) = x$이고 모든 $t \in I_x$에서 $\varphi_x'(t) = f(\varphi_x(t))$이다. $F_f$가 연속이므로 연립 (2)의 (iii)에 의해 $\varphi_x$는 연속미분가능하다.

**(2)** $s \in I_x$이고 $y = \varphi_x(s) \in U$라 하자. 최대 (4)에 의해 $\varphi_x$는 초깃값 문제 $x' = f(x)$, $x(s) = y$의 최대 해이다. 한편 평형 (2)에 의해 $I_y + s = \{t + s : t \in I_y\}$ 위에서 $t$에서의 값이 $\varphi_y(t - s)$인 곡선도 같은 초깃값 문제의 최대 해이다. 최대 해는 하나뿐이므로(최대 (1)) $I_x = I_y + s$이고, 모든 $t \in I_x$에서 $\varphi_x(t) = \varphi_y(t - s)$이다. 따라서 실수 $t$에 대하여 $t \in I_y$인 것은 정확히 $s + t \in I_x$일 때이고, 그때 $\varphi_y(t) = \varphi_x(s + t)$이다. $s + (-s) = 0 \in I_x$이므로 $-s \in I_y$이고 $\varphi_y(-s) = \varphi_x(0) = x$이다.

**(3)의 (i)** (1)에 의해 $I_{x_0}$에는 최댓값도 최솟값도 없으므로 $a' < a$이고 $b < b'$인 $a'$, $b' \in I_{x_0}$이 있다. $a' < 0 < b'$이고, [[interval|구간]]의 (4)에 의해 $[a', b'] \subseteq I_{x_0}$이다. [[continuous-dependence-on-initial-values|초깃값에 대한 연속 의존성]]의 (4)를 $D = \mathbb{R} \times U$, $F = F_f$, $t_0 = 0$과 $[a', b']$에 써서 얻은 양수 $r$와 실수 $L \ge 0$에 대하여
$$
\begin{aligned}
\delta &= r\exp(-L(b' - a')), \\
C &= \exp(L(b' - a'))
\end{aligned}
$$
라 하자. $\lVert x - x_0 \rVert < \delta$이면 그 (4)에 의해 $(0, x) \in \mathbb{R} \times U$이므로 $x \in U$이고, 초깃값 문제 $x' = f(x)$, $x(0) = x$의 최대 해, 곧 $\varphi_x$의 최대 구간은 $[a', b'] \subseteq I_x$를 만족하며, $[a', b']$의 모든 $t$에서 $\lVert \varphi_x(t) - \varphi_{x_0}(t) \rVert \le \lVert x - x_0 \rVert \exp(L|t|)$이다. $a'$과 $b'$ 사이의 $t$에서는 $|t| \le b' - a'$이고 $\exp$는 증가함수이므로([[exponential-function|지수함수]]의 (2)) $\exp(L|t|) \le C$이다. $a$, $b$와 그 사이의 $t$는 $[a', b']$에 든다.

**(3)의 (ii)** $(t_1, x_0) \in \mathscr{W}_f$라 하자. (1)에 의해 $t_1$과 $0$보다 큰 $b \in I_{x_0}$과, $t_1$과 $0$보다 작은 $a \in I_{x_0}$이 있다. $a$, $b$에 (i)을 써서 $\delta$를 얻고 $\rho = \min\{\delta,\ b - t_1,\ t_1 - a\}$라 하면 $0 < \rho$이다. $(t, x) \in \mathbb{R} \times \mathbb{R}^n$이고 $d((t, x), (t_1, x_0)) < \rho$이면 $d$의 정의에 의해 $\lVert x - x_0 \rVert < \delta$이고 $a < t < b$이다. 따라서 $x \in U$이고 $a$, $b \in I_x$이며, $I_x$가 구간이므로 $t \in I_x$, 곧 $(t, x) \in \mathscr{W}_f$이다. 그러므로 $\mathscr{W}_f$는 [[open-set-in-metric-space|열린집합]]이다.

**(4)의 (i)** $(t_1, x_0) \in \mathscr{W}_f$이고 $\varepsilon$이 양수라 하자. (3)의 (ii)의 증명에서처럼 $a < t_1 < b$, $a < 0 < b$인 $a$, $b \in I_{x_0}$을 잡고, (3)의 (i)의 $\delta$, $C$를 얻는다. $\varphi_{x_0}$은 미분가능하므로 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (2)에 의해 연속이고, 양수 $\delta_1$이 있어 $t \in I_{x_0}$, $|t - t_1| < \delta_1$이면 $\lVert \varphi_{x_0}(t) - \varphi_{x_0}(t_1) \rVert < \varepsilon/2$이다. $\rho$를 다섯 수 $\delta$, $\delta_1$, $b - t_1$, $t_1 - a$, $\varepsilon/(2(C + 1))$ 가운데 가장 작은 것이라 하자. $(t, x) \in \mathscr{W}_f$이고 $d((t, x), (t_1, x_0)) < \rho$이면 $a < t < b$이고 $\lVert x - x_0 \rVert < \delta$이므로
$$
\begin{aligned}
&\lVert \varphi_x(t) - \varphi_{x_0}(t_1) \rVert \\
&\quad \le \lVert \varphi_x(t) - \varphi_{x_0}(t) \rVert \\
&\qquad + \lVert \varphi_{x_0}(t) - \varphi_{x_0}(t_1) \rVert \\
&\quad \le C\lVert x - x_0 \rVert \\
&\qquad + \lVert \varphi_{x_0}(t) - \varphi_{x_0}(t_1) \rVert
\end{aligned}
$$
이다([[triangle-inequality-for-norm|노름의 삼각부등식]]). 마지막 줄의 첫째 항은 $C\varepsilon/(2(C + 1))$ 이하이므로 $\varepsilon/2$보다 작고, 둘째 항은 $t \in I_{x_0}$, $|t - t_1| < \delta_1$이므로 $\varepsilon/2$보다 작다. 따라서 합은 $\varepsilon$보다 작고, [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)에 의해 흐름은 연속이다.

**(4)의 (ii)** $a$를 $0$과 $s$ 가운데 크지 않은 것, $b$를 작지 않은 것이라 하면 $a$, $b \in I_y$이고 $a \le 0 \le b$, $a \le s \le b$이다. (3)의 (i)을 $x_0 = y$에 써서 얻은 $\delta_0$, $C$에 대하여 $\delta = \min\{\delta_0,\ \varepsilon/(C + 1)\}$이라 하자. $\lVert z - y \rVert < \delta$이면 $z \in U$이고 $a$, $b \in I_z$이므로 $s \in I_z$이며, $\lVert \varphi_z(s) - \varphi_y(s) \rVert \le C\lVert z - y \rVert \le C\varepsilon/(C + 1) < \varepsilon$이다.

**(5)** 모든 $x$에서 $I_x = \mathbb{R}$이므로 $\mathscr{W}_f = \mathbb{R} \times U$이다. 실수 $t$에 대하여 $h_t(x) = \varphi_x(t)$로 정한 함수를 $h_t : U \to U$라 하자. (1)에 의해 $h_0$은 항등함수이다. (2)를 $y = \varphi_x(s)$에 쓰면 모든 실수 $s$, $t$에서 $h_t(h_s(x)) = \varphi_y(t) = \varphi_x(s + t) = h_{s + t}(x)$이다.

(i) $h_t \circ h_{-t} = h_{-t} \circ h_t = h_0$이다. (4)의 (ii)와 거리공간에서 연속과 ε–δ의 (2)에 의해 $h_t$와 $h_{-t}$는 연속이다. [[homeomorphism|위상동형사상]]의 (5)에 의해 $h_t$는 위상동형사상이고 $h_{-t}$가 그 역함수이다.

(ii) $(\mathbb{R}, +)$는 항등원이 $0$인 군이다([[number-groups|수로 이루어진 군]]의 (2)). $0 \cdot x = h_0(x) = x$이고, $(t + s) \cdot x = h_{s + t}(x) = h_t(h_s(x)) = t \cdot (s \cdot x)$이므로 [[group-action|군의 작용]]의 두 조건이 성립한다.

(iii) $F_f$는 $\mathbb{R} \times \mathbb{R}^n$에서 연속이고 상태 변수에 대하여 국소 립시츠이며, 모든 $t$와 $x$에서 $\lVert F_f(t, x) \rVert \le M + L\lVert x \rVert$이므로 조건 (선형 증가)를 만족한다. [[global-existence-under-linear-growth|선형 증가 조건과 전역 존재]]의 (1)을 $I = \mathbb{R}$에 쓰면 $I_x = \mathbb{R}$이다.

**(6)** 최대 (6)의 $F^-$를 $F = F_f$, $D = \mathbb{R} \times U$에 대하여 만들면 $D^- = \mathbb{R} \times U$이고 $F^-(t, x) = -F_f(-t, x) = -f(x)$이다. $f$가 연속이므로 $-f$도 연속이고, $\lVert -f(x) + f(y) \rVert = \lVert f(x) - f(y) \rVert$이므로 $-f$는 가정을 만족한다. 최대 (6)의 (iv)를 $t_0 = 0$에 쓰면, $-I_x$에서 정의되고 $t$에서의 값이 $\varphi_x(-t)$인 함수는 초깃값 문제 $x' = -f(x)$, $x(0) = x$의 최대 해이다. $-I_x = \{t : -t \in I_x\}$이다.

**(7)의 (i)** $I_x$가 위로 유계라고 가정하고 $\beta = \sup I_x$라 하자. $I_x$에는 최댓값이 없으므로 $t_1 < \beta$이다. [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)에 의해 $[t_1, \beta]$는 $\mathbb{R}$의 콤팩트 부분집합이고, [[compact-space]]의 (4)에 의해 $K$는 $\mathbb{R}^n$의 콤팩트 부분집합이다. [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)과 [[product-of-compact-spaces|두 콤팩트 공간의 곱]]의 (4)에 의해 $[t_1, \beta] \times K$는 $(\mathbb{R} \times \mathbb{R}^n, d)$의 콤팩트 부분집합이고, $\mathbb{R} \times U$에 포함되므로 다시 [[compact-space]]의 (4)에 의해 $\mathbb{R} \times U$의 콤팩트 부분집합이다. $t_1 \le t$인 모든 $t \in I_x$에서 $t \le \beta$이고 $\varphi_x(t) \in K$이므로 $(t, \varphi_x(t)) \in [t_1, \beta] \times K$이다. 그러면 [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다]]의 (3)에 의해 $I_x$는 위로 유계가 아니어서 가정과 어긋난다. 따라서 $I_x$는 위로 유계가 아니고, 평형 (1)에 의해 $0 \le t$인 모든 실수 $t$가 $I_x$에 든다.

**(7)의 (ii)** (6)에 의해 $x' = -f(x)$의 $x$에서 출발한 최대 해는 구간 $-I_x$ 위에서 $t$에서의 값이 $\varphi_x(-t)$인 함수이다. $-t_1 \in -I_x$이고, $-t_1 \le t$인 모든 $t \in -I_x$에서 $-t \in I_x$, $-t \le t_1$이므로 $\varphi_x(-t) \in K$이다. (i)을 $-f$와 $-t_1$에 쓰면 $-I_x$는 위로 유계가 아니고 $0$ 이상인 모든 실수를 품는다. 곧 $I_x$는 아래로 유계가 아니고 $0$ 이하인 모든 실수를 품는다.

**(7)의 (iii)** $t_1 = 0$에 (i)과 (ii)를 쓰면 된다.

**(8)의 (i)** 해의 정의에 의해 $(t_1, y) \in \mathbb{R} \times U$이므로 $y \in U$이다. $\psi$는 $I'$ 위에서 초깃값 문제 $x' = f(x)$, $x(t_1) = y$의 해이다. 평형 (2)에 의해 이 문제의 최대 해는 $I_y + t_1$ 위에서 $t$에서의 값이 $\varphi_y(t - t_1)$인 곡선이다. 최대 (2)에 의해 $I' \subseteq I_y + t_1$이고 $\psi$는 그 제한이다.

**(8)의 (ii)** 연속함수의 제한은 연속이고, $O$의 콤팩트 부분집합은 [[compact-space]]의 (4)에 의해 $U$의 콤팩트 부분집합이므로 $f|_O$는 가정을 만족한다. $F_{f|_O}$는 $F_f$를 $\mathbb{R} \times O$로 제한한 것이다. 연립 (3)의 (ii)에 의해 $x' = f|_O(x)$의 해는 $x' = f(x)$의 해이므로, 최대 (2)에 의해 $I^O_x \subseteq I_x$이고 $x' = f|_O(x)$의 최대 해는 $\varphi_x$의 제한이다. $I'$이 진술의 구간이면 연립 (3)의 (i)과 (ii)에 의해 $\varphi_x|_{I'}$은 $I'$ 위에서 초깃값 문제 $x' = f|_O(x)$, $x(0) = x$의 해이고, 최대 (2)에 의해 $I' \subseteq I^O_x$이다.
:::

## 예시와 반례

:::example[일정한 속도로 옮기는 흐름]
$U = \mathbb{R}^n$이고 $v \in \mathbb{R}^n$이며 모든 $x$에서 $f(x) = v$라 합시다. $f$는 상수함수이므로 연속이고 $L = 0$으로 가정의 립시츠 조건을 만족합니다. $t$에서의 값이 $x + tv$인 곡선은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)에 의해 도함수가 늘 $v$이고 시각 $0$에서 $x$이므로 $\mathbb{R}$ 위의 해입니다. 따라서 $I_x = \mathbb{R}$이고 $\varphi_x(t) = x + tv$입니다. (2)는 $(x + sv) + tv = x + (s + t)v$라는 말이고, (5)의 (i)의 함수는 점마다 $tv$를 더하는 평행 이동입니다. $v = 0$이면 모든 시각의 함수가 항등함수입니다.
:::

:::example[열린집합을 줄이면 끊어지는 해]
위의 예에서 $n = 1$, $v = e_1$로 두고 $O = \{x \in \mathbb{R}^1 : 0 < x_1 < 1\}$이라 합시다. $x = \tfrac{1}{4}e_1$에서 출발한 해는 $\mathbb{R}^1$ 전체에서는 모든 시각에서 있지만, $f|_O$의 해로서는 $\varphi_x(t) = (\tfrac{1}{4} + t)e_1$이 $O$에 드는 동안만 있습니다. (8)의 (ii)에 의해 그 최대 구간은 열린구간 $(-\tfrac{1}{4}, \tfrac{3}{4})$입니다. 해의 값은 유계인데도 유한한 시각에 끊어집니다. (7)과 어긋나지 않습니다. 이 해가 머무는 $O$는 콤팩트 집합이 아니고, $O$의 어떤 콤팩트 부분집합에도 이 해가 어느 시각부터 끝까지 머물지는 않습니다.
:::

:::counterexample[제곱근이 든 방정식]
가정에서 립시츠 조건을 빼면 흐름을 정의할 수 없는 경우가 있습니다. $n = 1$이고 $f(x) = \sqrt{|x_1|}\,e_1$이라 합시다. [[separable-equation-examples|변수분리형 방정식의 예]]의 (3)의 (ii)에 의해, $0 \le t$이면 $w(t) = t^2/4$, $t < 0$이면 $w(t) = 0$인 함수 $w$는 $\mathbb{R}$ 위에서 $w'(t) = \sqrt{w(t)}$를 만족합니다. $w$의 값은 $0$ 이상이므로 $t$에서의 값이 $w(t)e_1$인 곡선은 $x' = f(x)$의 해이고, 시각 $0$에서 $0$입니다. 값이 늘 $0$인 곡선도 시각 $0$에서 $0$인 해입니다. 같은 점에서 출발한 두 해가 시각 $2$에는 $e_1$과 $0$으로 갈라지므로 "$0$에서 출발해 시각 $2$에 있는 자리"가 하나로 정해지지 않습니다.
:::

## 확인 질문

:::check[(5)의 (ii)에서 모든 $x$에 대하여 $I_x = \mathbb{R}$이라는 가정을 빼면 무엇이 정의되지 않는가?]
군의 작용은 군의 모든 원소 $t$와 집합의 모든 원소 $x$에 대하여 $t \cdot x$가 정해져 있어야 합니다. $t \notin I_x$인 쌍 $(t, x)$가 하나라도 있으면 그 자리의 값 $\varphi_x(t)$가 없습니다. 그래도 (2)는 가정 없이 성립합니다. (2)는 양쪽이 뜻을 갖는 시각이 어디인지까지 함께 말하기 때문입니다.
:::

:::check[어떤 $T > 0$가 있어 모든 $x \in U$에서 $|t| < T$인 모든 $t$가 $I_x$에 들면, 모든 $x$에서 $I_x = \mathbb{R}$인가?]
그렇습니다. 어떤 $I_x$가 위로 유계라 하고 $\beta = \sup I_x$라 합시다. $\beta - T/2 < s$인 $s \in I_x$가 있고, $y = \varphi_x(s)$라 하면 가정에서 $T/2 \in I_y$입니다. (2)에 의해 $s + T/2 \in I_x$인데 $s + T/2 > \beta$이므로 모순입니다. 아래로 유계인 경우도 $-T/2$로 같은 식으로 모순입니다. 해가 끊어지는 방정식에서는 출발점에 따라 끊어질 때까지의 시간이 얼마든지 짧아진다는 것을 알 수 있습니다.
:::

:::check[$0$보다 큰 $t \in I_x$에서 $\varphi_x(t) = y$이면, $y$에서 출발해 $x$로 되돌아가는 해가 $x' = f(x)$의 해 가운데 있는가? $x' = -f(x)$의 해 가운데서는 어떤가?]
$x' = f(x)$의 해 $\varphi_y$는 (2)에 의해 $-t \in I_y$이고 $\varphi_y(-t) = x$입니다. 곧 시각을 거꾸로 돌리면 $x$에 닿습니다. 시각이 앞으로 갈 때 $x$에 닿는지는 이것만으로 알 수 없습니다. $x' = -f(x)$에서는 (6)에 의해 $y$에서 출발한 최대 해의 시각 $t$에서의 값이 $\varphi_y(-t) = x$이므로, 앞으로 $t$만큼 가서 $x$에 닿습니다.
:::
