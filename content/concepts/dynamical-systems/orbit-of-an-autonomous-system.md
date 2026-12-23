---
title: 해의 궤도와 주기해
title_en: Orbits and Periodic Solutions of an Autonomous System
aliases: [궤도, 앞쪽 궤도, 주기해, 가장 작은 주기, 닫힌 궤도, 주기 궤도, orbit, trajectory, forward orbit, periodic solution, minimal period, closed orbit, periodic orbit]
kind: definition
field: dynamical-systems
msc: ["37C10", "34C25"]
level: undergrad
summary: "점 x 에서 출발한 최대 해가 지나는 점 전체를 x 의 궤도라 한다. 자율 연립 방정식의 궤도들은 서로 만나지 않고 정의역을 나눈다. 해가 처음 자리로 되돌아오면 모든 시각에서 있고 주기 곡선이 되며, 어느 해든 상수이거나, 가장 작은 주기를 갖고 되풀이하거나, 같은 점을 두 번 지나지 않거나 가운데 정확히 하나이다."
requires: [set, subset, function, injective-surjective-bijective, partition, real-number-arithmetic, real-order-axioms, order-properties-of-reals, archimedean-property, mathematical-induction, interval, upper-bound-and-supremum, infimum-exists, floor-function, cosine-and-sine, unit-circle-parametrization, group-action, orbit-of-an-action, real-function-space, norm-in-inner-product-space, continuity-in-metric-spaces, compact-space, closed-interval-is-compact, continuous-image-of-compact, connected-space, connected-subsets-of-reals, continuous-image-of-connected, curves-and-mean-value-inequality, periodic-curve, equilibrium-and-stability, flow-of-an-autonomous-system, flow-examples]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.3절 Orbits and invariant sets, 식 (6.15), (6.16)과 그 둘레의 정의와 분류 (i)–(iii) (p.192), σ complete 의 문단 (p.193), Problem 6.9 (p.196); 6.2절 The flow of an autonomous equation, Problem 6.1 (p.191); 2.6절 Extensibility of solutions, Problem 2.19 (p.54); 3.2절 Linear autonomous first-order systems 의 순허수 고윳값 문단 (p.69)"
    checked: original
    note: "출처 (6.15)는 x 의 orbit 을 γ(x) = Φ(I_x × {x}) 로 정의하고, y ∈ γ(x) 이면 γ(x) = γ(y) 이므로 서로 다른 orbit 은 서로소라고 적는다. 이것이 진술 (1)이고, Problem 2.19 도 두 최대 해의 상이 같거나 서로소임을 보이라고 한다. 출처 (6.16)의 forward orbit 은 Φ((0, T₊(x)), x) 여서 시각 0 을 넣지 않는데, 이 항목의 앞쪽 궤도는 시각 0 을 넣는다. 출처는 Φ(T, x) = x 인 T > 0 이 있는 점을 periodic point 라 하고 그런 T 의 하한을 period T(x) 라 부른다. 평형점도 period 가 0 인 periodic point 이다. 이 항목은 그런 T 를 모두 주기라 부르고, 주기해에서 평형점을 뺀다. 출처는 orbit 을 fixed orbit, regular periodic orbit, non-closed orbit 의 셋으로 나누며, 이것이 진술 (3)의 세 경우이다. 같은 쪽에서 출처는 regular 인 점, 곧 γ(x) ≠ {x} 인 점에서 Φ(·, x) 가 injective 라고도 적는데, regular periodic orbit 의 점에서는 Φ(T(x), x) = Φ(0, x) 이므로 이 말이 성립하지 않는다. 이 항목은 주기가 없는 경우에만 단사라고 진술한다. 출처 Problem 6.9 는 주기의 정수배, T(x) 의 정수배뿐이라는 것, T(x) = 0 이 평형점과 같다는 것, 같은 orbit 의 점들의 period 가 같다는 것을 묻는다. 진술 (2)와 (3)이 그 내용이다. 출처는 증명을 이 문제로 맡기고, 이 항목의 증명은 이 사이트가 썼다. 출처 p.193 은 periodic point 가 complete, 곧 양쪽의 모든 시각에서 해가 있는 점이라고 적는다((2)의 (i)). 출처 Problem 6.1 은 (sin t, sin 2t) 가 자율 방정식의 해일 수 있는지 궤도를 그려 판단하라고 한다. 확인 질문 '스스로 가로지르는 곡선이 자율 연립 방정식의 최대 해일 수 있는가?'가 이것과 같은 발상이다."
  - ref: mathlib4-dynamics
    loc: "orbit, Dynamics/Flow.lean:212–215; forwardOrbit, Dynamics/Flow.lean:242–246"
    checked: original
    note: "이 원본은 모든 시각에서 정의된 흐름의 orbit 을 덧셈 모노이드의 작용의 궤도로, forwardOrbit 을 0 이상인 시각의 값 전체로 정의한다. 앞쪽 궤도에 시각 0 을 넣는 것이 이 항목과 같다. (1)의 (iv)는 모든 해가 ℝ 위에서 있을 때 두 정의가 같다는 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이며, $f : U \to \mathbb{R}^n$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. $x \in U$에서 출발한 $x' = f(x)$의 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$과 평형점은 그 항목의 것이다. 양의 실수 $T$에 대하여 $T\mathbb{Z}$는 정수 $m$에 대한 $mT$ 전체의 집합이다.

**궤도.** $x \in U$라 하자. $U$의 부분집합
$$
\{\varphi_x(t) : t \in I_x\}
$$
를 $x$의 **궤도**(orbit)라 하고, 부분집합 $\{\varphi_x(t) : t \in I_x,\ 0 \le t\}$를 $x$의 **앞쪽 궤도**(forward orbit)라 한다. 군의 작용에도 [[orbit-of-an-action|궤도]]라는 말이 있다. 둘 사이의 관계는 아래 (1)의 (iv)이고, 구별해야 할 때는 "해의 궤도", "작용의 궤도"라고 한다.

**주기와 주기해.** 양의 실수 $T$가 $\varphi_x$의 **주기**(period)라는 것은 정확히 $T \in I_x$이고 $\varphi_x(T) = x$일 때이다. $x$가 평형점이 아니고 $\varphi_x$의 주기가 있으면 $\varphi_x$를 $x' = f(x)$의 **주기해**(periodic solution)라 한다. 주기는 가장 작은 것을 뜻하지 않는다.

다음이 성립한다. 아래에서 $x$, $y \in U$이다.

1. (궤도는 서로 만나지 않는다)
   - (i) $x$는 $x$의 궤도의 원소이다. $y$가 $x$의 궤도의 원소이면 $x$의 궤도와 $y$의 궤도는 같다.
   - (ii) $U$의 점의 궤도 전체의 집합은 $U$의 [[partition|분할]]이다.
   - (iii) $y$가 $x$의 앞쪽 궤도의 원소이면 $y$의 앞쪽 궤도는 $x$의 앞쪽 궤도에 포함된다.
   - (iv) 모든 $z \in U$에서 $I_z = \mathbb{R}$이면, $x$의 궤도는 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (5)의 (ii)의 작용에 대한 $x$의 궤도 $\mathbb{R} \cdot x$와 같은 집합이다.
2. (주기가 있으면 모든 시각에서 있다)
   - (i) $T$가 $\varphi_x$의 주기이면 $I_x = \mathbb{R}$이고, 모든 실수 $t$에서 $\varphi_x(t + T) = \varphi_x(t)$이다. 곧 $\varphi_x$는 [[periodic-curve|주기 곡선]]의 뜻으로 $T$-주기 곡선이다. 거꾸로 $I_x = \mathbb{R}$이고 $T > 0$이며 $\varphi_x$가 $T$-주기 곡선이면 $T$는 $\varphi_x$의 주기이다.
   - (ii) $s$, $t \in I_x$이고 $s < t$이며 $\varphi_x(s) = \varphi_x(t)$이면 $t - s$는 $\varphi_x$의 주기이다.
   - (iii) $y$가 $x$의 궤도의 원소이면 $\varphi_y$의 주기와 $\varphi_x$의 주기는 같다. 곧 양수 $T$가 $\varphi_y$의 주기인 것은 정확히 $\varphi_x$의 주기일 때이다.
3. (세 가지 해) 다음 셋 가운데 정확히 하나가 성립한다.
   - (i) $x$는 평형점이다. 이때 $I_x = \mathbb{R}$이고 $\varphi_x$는 값이 $x$인 상수이며, $x$의 궤도는 $\{x\}$이고 모든 양수가 $\varphi_x$의 주기이다.
   - (ii) $\varphi_x$는 주기해이다. 이때 $\varphi_x$의 주기 가운데 가장 작은 것 $T_0$이 있고, 모든 실수 $s$, $t$에서 $\varphi_x(s) = \varphi_x(t)$인 것은 정확히 $s - t \in T_0\mathbb{Z}$일 때이다. 따라서 $\varphi_x$는 단순 $T_0$-주기 곡선이고, $\varphi_x$의 주기는 정확히 자연수 $m$에 대한 $mT_0$이다. $T_0$을 $\varphi_x$의 **가장 작은 주기**(minimal period)라 한다.
   - (iii) $\varphi_x : I_x \to \mathbb{R}^n$은 [[injective-surjective-bijective|단사]]이다.
4. (평형점)
   - (i) $x$가 평형점인 것은 정확히 $x$의 궤도가 $\{x\}$일 때이다.
   - (ii) 어떤 $t \in I_x$에서 $\varphi_x(t)$가 평형점이면 $x = \varphi_x(t)$이고 $x$가 그 평형점이다. 곧 평형점이 아닌 점에서 출발한 해는 어느 시각에도 평형점에 닿지 않는다.
5. (궤도의 모양)
   - (i) $x$의 궤도와 앞쪽 궤도는 $\mathbb{R}^n$의 연결 부분집합이다.
   - (ii) $T$가 $\varphi_x$의 주기이면 $x$의 궤도는 $\{\varphi_x(t) : 0 \le t \le T\}$이고 $x$의 앞쪽 궤도와 같으며, $\mathbb{R}^n$의 콤팩트 부분집합이다.
:::

:::english
$n$ is a natural number, $U$ is an open subset of $\mathbb{R}^n$, and $f : U \to \mathbb{R}^n$ satisfies the assumption of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^n$ of $x' = f(x)$ starting at $x \in U$ and equilibrium points are those of that entry. For a positive real number $T$, $T\mathbb{Z}$ is the set of all $mT$ for integers $m$.

**Orbits.** Let $x \in U$. The subset
$$
\{\varphi_x(t) : t \in I_x\}
$$
of $U$ is called the **orbit** of $x$, and the subset $\{\varphi_x(t) : t \in I_x,\ 0 \le t\}$ is called the **forward orbit** of $x$. The word orbit is also used for actions of groups. The relation between the two is (1)(iv) below, and when they must be distinguished we say "orbit of the solution" and "orbit of the action".

**Periods and periodic solutions.** A positive real number $T$ is a **period** of $\varphi_x$ exactly when $T \in I_x$ and $\varphi_x(T) = x$. If $x$ is not an equilibrium point and $\varphi_x$ has a period, then $\varphi_x$ is called a **periodic solution** of $x' = f(x)$. A period is not meant to be the smallest one.

The following hold. Below, $x$, $y \in U$.

1. (Orbits do not meet each other)
   - (i) $x$ is an element of the orbit of $x$. If $y$ is an element of the orbit of $x$, then the orbit of $x$ and the orbit of $y$ are equal.
   - (ii) The set of all orbits of points of $U$ is a partition of $U$.
   - (iii) If $y$ is an element of the forward orbit of $x$, then the forward orbit of $y$ is contained in the forward orbit of $x$.
   - (iv) If $I_z = \mathbb{R}$ for all $z \in U$, then the orbit of $x$ is the same set as the orbit $\mathbb{R} \cdot x$ of $x$ for the action in (5)(ii) of the entry on the flow of an autonomous system.
2. (A solution with a period exists for all time)
   - (i) If $T$ is a period of $\varphi_x$, then $I_x = \mathbb{R}$ and $\varphi_x(t + T) = \varphi_x(t)$ for all real $t$. That is, $\varphi_x$ is a $T$-periodic curve in the sense of the entry on periodic curves. Conversely, if $I_x = \mathbb{R}$, $T > 0$ and $\varphi_x$ is a $T$-periodic curve, then $T$ is a period of $\varphi_x$.
   - (ii) If $s$, $t \in I_x$, $s < t$ and $\varphi_x(s) = \varphi_x(t)$, then $t - s$ is a period of $\varphi_x$.
   - (iii) If $y$ is an element of the orbit of $x$, then $\varphi_y$ and $\varphi_x$ have the same periods. That is, a positive number $T$ is a period of $\varphi_y$ exactly when it is a period of $\varphi_x$.
3. (Three kinds of solutions) Exactly one of the following three holds.
   - (i) $x$ is an equilibrium point. In this case $I_x = \mathbb{R}$, $\varphi_x$ is constant with value $x$, the orbit of $x$ is $\{x\}$, and every positive number is a period of $\varphi_x$.
   - (ii) $\varphi_x$ is a periodic solution. In this case there is a smallest period $T_0$ of $\varphi_x$, and for all real numbers $s$, $t$ we have $\varphi_x(s) = \varphi_x(t)$ exactly when $s - t \in T_0\mathbb{Z}$. Hence $\varphi_x$ is a simple $T_0$-periodic curve, and the periods of $\varphi_x$ are exactly the numbers $mT_0$ for natural numbers $m$. $T_0$ is called the **minimal period** of $\varphi_x$.
   - (iii) $\varphi_x : I_x \to \mathbb{R}^n$ is injective.
4. (Equilibrium points)
   - (i) $x$ is an equilibrium point exactly when the orbit of $x$ is $\{x\}$.
   - (ii) If $\varphi_x(t)$ is an equilibrium point for some $t \in I_x$, then $x = \varphi_x(t)$, and $x$ is that equilibrium point. That is, a solution starting at a point that is not an equilibrium point does not reach an equilibrium point at any time.
5. (The shape of orbits)
   - (i) The orbit and the forward orbit of $x$ are connected subsets of $\mathbb{R}^n$.
   - (ii) If $T$ is a period of $\varphi_x$, then the orbit of $x$ is $\{\varphi_x(t) : 0 \le t \le T\}$, it is equal to the forward orbit of $x$, and it is a compact subset of $\mathbb{R}^n$.
:::

## 직관

해는 "언제 어디에 있는가"를 모두 말해 주는 곡선이고, 궤도는 거기에서 시각을 지우고 지나간 자리만 남긴 것입니다. 눈밭에 남은 발자국과 같습니다. 발자국만 보아서는 얼마나 빨리 걸었는지, 한 바퀴를 돌았는지 열 바퀴를 돌았는지 알 수 없습니다.

두 궤도가 한 점에서 만난다고 합시다. 자율 연립 방정식에서는 그 점에 있다는 것만으로 앞날과 지난날이 모두 정해지므로, 만난 뒤에도 만나기 전에도 같은 길을 가야 합니다. 그래서 두 궤도는 처음부터 같은 것이었습니다((1)). 평면의 화살표 그림에 궤도를 그리면 서로 가로지르는 두 궤도를 볼 수 없는 까닭이 이것입니다. 속도가 시각에도 달려 있는 방정식에서는 같은 점을 다른 시각에 다른 방향으로 지나갈 수 있어서 이 말이 성립하지 않을 수 있습니다.

같은 까닭으로 한 해가 이미 지나간 점에 다시 오면 그때부터는 앞에서 한 일을 그대로 되풀이합니다. 되돌아오는 데 걸린 시간이 주기입니다. 되풀이는 끝이 없으므로 해는 모든 시각에서 있습니다((2)). 한 번도 같은 점을 두 번 지나지 않는 해, 되풀이하는 해, 아예 움직이지 않는 해의 셋으로 나뉘는 것이 (3)입니다. 되풀이하면서 움직이는 해에서 가장 작은 주기가 있다는 것은 증명이 필요한 말입니다. 주기를 얼마든지 짧게 잡을 수 있다면, 해는 짧은 시간마다 $x$로 돌아와야 하고 그동안 멀리 갈 수 없으므로 결국 $x$에서 움직이지 않습니다.

(4)의 (ii)는 평형점으로 다가가는 해가 있어도 유한한 시각에 닿지는 못한다는 말입니다. 닿는다면 그 평형점의 궤도 $\{p\}$와 만나는 것이기 때문입니다.

## 성질의 증명

:::proof
"흐름 (n)"은 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 번호, "평형 (n)"은 [[equilibrium-and-stability|평형점과 점근 안정]]의 번호이다. $\varphi_x$는 미분가능하므로 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (2)에 의해 연속이다.

**(1)의 (i)** $0 \in I_x$이고 $\varphi_x(0) = x$이므로 $x$는 $x$의 궤도의 원소이다. $s \in I_x$이고 $y = \varphi_x(s)$라 하자. 흐름 (2)에 의해 $t \in I_y$이면 $s + t \in I_x$이고 $\varphi_y(t) = \varphi_x(s + t)$이므로 $y$의 궤도는 $x$의 궤도에 포함된다. 또 $-s \in I_y$이고 $x = \varphi_y(-s)$이므로 $x$는 $y$의 궤도의 원소이고, 같은 까닭으로 $x$의 궤도는 $y$의 궤도에 포함된다.

**(1)의 (ii)** 궤도는 공집합이 아닌 $U$의 부분집합이고, $U$의 모든 점 $x$는 $x$의 궤도에 든다. $x$의 궤도와 $y$의 궤도가 공통 원소 $z$를 가지면 (i)에 의해 둘 다 $z$의 궤도와 같다. 따라서 서로 다른 두 궤도는 공통 원소를 갖지 않는다.

**(1)의 (iii)** $0 \le s \in I_x$이고 $y = \varphi_x(s)$이며 $0 \le t \in I_y$이면 $0 \le s + t \in I_x$이고 $\varphi_y(t) = \varphi_x(s + t)$이다.

**(1)의 (iv)** 작용의 궤도는 $\{t \cdot x : t \in \mathbb{R}\} = \{\varphi_x(t) : t \in \mathbb{R}\}$이고 $I_x = \mathbb{R}$이다.

**(2)의 (i)** $T$가 $\varphi_x$의 주기라 하자. 흐름 (2)를 $s = T$에 쓰면 $\varphi_x(T) = x$이므로
$$
I_x = \{t \in \mathbb{R} : T + t \in I_x\}
$$
이고 모든 $t \in I_x$에서 $\varphi_x(t) = \varphi_x(T + t)$이다. 곧 실수 $t$에 대하여 $t \in I_x$인 것은 정확히 $t + T \in I_x$일 때이다. $0 \in I_x$이므로 귀납법에 의해 모든 자연수 $m$에서 $mT \in I_x$이고 $-mT \in I_x$이다. 실수 $t$가 주어지면 [[archimedean-property|아르키메데스 성질]]의 (2)에 의해 $|t| < mT$인 자연수 $m$이 있고, $I_x$는 $-mT$와 $mT$를 품는 구간이므로 $t \in I_x$이다. 따라서 $I_x = \mathbb{R}$이고 모든 실수 $t$에서 $\varphi_x(t + T) = \varphi_x(t)$이다. 거꾸로 $I_x = \mathbb{R}$이고 이 등식이 모든 $t$에서 성립하면 $t = 0$에서 $\varphi_x(T) = \varphi_x(0) = x$이다.

**(2)의 (ii)** $y = \varphi_x(s)$라 하자. 흐름 (2)에 의해 $t - s \in I_y$이고 $\varphi_y(t - s) = \varphi_x(t) = y$이므로 $t - s$는 $\varphi_y$의 주기이다. (i)에 의해 $I_y = \mathbb{R}$이고, $x = \varphi_y(-s)$이므로 흐름 (2)를 $y$와 시각 $-s$에 쓰면 $I_x = \mathbb{R}$이고
$$
\begin{aligned}
\varphi_x(t - s) &= \varphi_y(-s + (t - s)) \\
&= \varphi_y(-s) = x
\end{aligned}
$$
이다. 둘째 등호는 (i)이다.

**(2)의 (iii)** $s \in I_x$이고 $y = \varphi_x(s)$라 하자. $T$가 $\varphi_y$의 주기이면 $T \in I_y$이고 흐름 (2)에 의해 $s + T \in I_x$이며 $\varphi_x(s + T) = \varphi_y(T) = y = \varphi_x(s)$이므로, (ii)에 의해 $T$는 $\varphi_x$의 주기이다. (1)의 (i)에 의해 $x$는 $y$의 궤도의 원소이므로 $x$와 $y$를 바꾸어도 된다.

**(3)** 먼저 셋 가운데 하나는 성립한다는 것을 보인다. $\varphi_x$가 단사가 아니라 하자. 그러면 $\varphi_x(s) = \varphi_x(t)$인 $s < t$가 있고, (2)의 (ii)에 의해 $\varphi_x$의 주기가 있다. (2)의 (i)에 의해 $I_x = \mathbb{R}$이다. $\varphi_x$의 주기 전체의 집합을 $G$라 하자. $G$는 공집합이 아니고 $0$을 하계로 가지므로 하한 $T_0 = \inf G$가 있고([[infimum-exists|하한의 존재]]의 (4)) $0 \le T_0$이다. 정수 $m$과 $T \in G$에 대하여, [[periodic-curve|주기 곡선]]의 (1)의 (ii)에 의해 모든 실수 $t$에서 $\varphi_x(t + mT) = \varphi_x(t)$이다.

*(가) $T_0 = 0$이면 $x$는 평형점이다.* $t$가 실수이고 $\varepsilon$이 양수라 하자. $\varphi_x$가 $0$에서 연속이므로 양수 $\delta$가 있어 $|u| < \delta$이면 $\lVert \varphi_x(u) - x \rVert < \varepsilon$이다. $\inf G = 0 < \delta$이므로 $T < \delta$인 $T \in G$가 있다. $m = \lfloor t/T \rfloor$라 하면 [[floor-function|바닥 함수]]의 (1)에 의해 $0 \le t - mT < T < \delta$이고 $\varphi_x(t) = \varphi_x(t - mT)$이므로 $\lVert \varphi_x(t) - x \rVert < \varepsilon$이다. $\varepsilon$은 아무 양수나 되므로 $\varphi_x(t) = x$이다. 따라서 $\varphi_x$는 값이 $x$인 상수이고 평형 (3)에 의해 $x$는 평형점이다.

*(나) $0 < T_0$이면 (ii)가 성립한다.* $\varphi_x(T_0) \ne x$라 하고 $\varepsilon = \lVert \varphi_x(T_0) - x \rVert$라 하자. $\varphi_x$가 $T_0$에서 연속이므로 양수 $\delta$가 있어 $|u - T_0| < \delta$이면 $\lVert \varphi_x(u) - \varphi_x(T_0) \rVert < \varepsilon$이다. $T_0 \le T < T_0 + \delta$인 $T \in G$가 있고 $\varphi_x(T) = x$이므로 $\varepsilon < \varepsilon$이 되어 모순이다. 따라서 $T_0 \in G$이고 $T_0$은 $G$의 가장 작은 원소이다. $x$가 평형점이면 모든 양수가 주기여서 $T_0 = 0$이 되므로, $x$는 평형점이 아니고 $\varphi_x$는 주기해이다. $s - t = mT_0$($m$은 정수)이면 $\varphi_x(s) = \varphi_x(t + mT_0) = \varphi_x(t)$이다. 거꾸로 $\varphi_x(s) = \varphi_x(t)$라 하자. $s = t$이면 $s - t = 0 \in T_0\mathbb{Z}$이다. $s \ne t$이면 두 글자를 바꾸어도 되므로 $t < s$라 하자. (2)의 (ii)에 의해 $T = s - t$는 주기이다. $m = \lfloor T/T_0 \rfloor$, $r = T - mT_0$이라 하면 $0 \le r < T_0$이고 $\varphi_x(r) = \varphi_x(T) = x$이다. $0 < r$이면 $r$는 $T_0$보다 작은 주기가 되어 모순이므로 $r = 0$이고 $s - t = mT_0$이다. 이 동치와 주기 곡선의 (6)의 (i)에 의해 $\varphi_x$는 단순 $T_0$-주기 곡선이다. 양수 $T$가 주기인 것은 정확히 $\varphi_x(T) = \varphi_x(0)$일 때이므로 정확히 $T \in T_0\mathbb{Z}$일 때이고, $T$와 $T_0$이 양수이므로 이것은 $T = mT_0$인 자연수 $m$이 있다는 것과 같다.

이제 둘 이상이 함께 성립하지 않는다는 것을 보인다. $x$가 평형점이면 정의에 의해 $\varphi_x$는 주기해가 아니다. $x$가 평형점이면 평형 (3)에 의해 $I_x = \mathbb{R}$이고 $\varphi_x$가 상수이므로 단사가 아니며, 궤도는 $\{x\}$이고 모든 양수가 주기이다. $\varphi_x$가 주기해이고 $T$가 주기이면 $\varphi_x(T) = \varphi_x(0)$이고 $T \ne 0$이므로 단사가 아니다. 또 이때 $\varphi_x$는 단사가 아니고 $x$는 평형점이 아니므로 (가)에 의해 $T_0 = 0$일 수 없고, (나)에 의해 (ii)에 적은 것이 모두 성립한다.

**(4)의 (i)** $x$가 평형점이면 (3)의 (i)에 의해 궤도는 $\{x\}$이다. 거꾸로 $x$의 궤도가 $\{x\}$이면 $\varphi_x$는 $I_x$에서 값이 $x$인 상수이므로 $f(x) = \varphi_x'(0) = 0$이다(흐름 (1)과 곡선의 미분과 평균값 부등식의 (4)).

**(4)의 (ii)** $p = \varphi_x(t)$가 평형점이면 (1)의 (i)에 의해 $x$는 $p$의 궤도의 원소이고, 그 궤도는 (i)에 의해 $\{p\}$이다. 따라서 $x = p$이다.

**(5)의 (i)** $I_x$는 구간이므로 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 연결이고, 궤도는 연속함수 $\varphi_x$에 의한 그 상이므로 [[continuous-image-of-connected|연결공간의 연속 상]]의 (1)에 의해 연결이다. $I_x$에는 최댓값이 없으므로 $\{t \in I_x : 0 \le t\}$에는 서로 다른 두 원소가 있고, 이 집합은 두 원소 사이의 실수를 모두 품으므로 구간이다. 앞쪽 궤도는 이 구간의 상이다.

**(5)의 (ii)** (2)의 (i)에 의해 $I_x = \mathbb{R}$이다. $t$가 실수이면 $m = \lfloor t/T \rfloor$에 대하여 $0 \le t - mT < T$이고 $\varphi_x(t) = \varphi_x(t - mT)$이므로, 궤도는 $\{\varphi_x(t) : 0 \le t \le T\}$에 포함된다. 이 집합은 앞쪽 궤도에, 앞쪽 궤도는 궤도에 포함되므로 셋은 같다. $[0, T]$는 콤팩트이므로([[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)) 그 연속인 상은 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 $\mathbb{R}^n$의 콤팩트 부분집합이다.
:::

## 예시와 반례

:::example[평면을 돌리는 방정식]
$n = 2$, $U = \mathbb{R}^2$이고 $f(x) = (-x_2, x_1)$이라 합시다. [[flow-examples|흐름의 예]]의 (5)에 의해 $x \ne 0$이면 $\varphi_x(t) = x$인 것은 정확히 $t \in 2\pi\mathbb{Z}$일 때입니다. 따라서 $\varphi_x$는 주기해이고 가장 작은 주기는 $2\pi$입니다. $4\pi$, $6\pi$도 주기입니다. $x$의 궤도는 원점이 중심이고 $x$를 지나는 원입니다. 궤도의 점은 모두 노름이 $\lVert x \rVert$이고, 거꾸로 노름이 $\lVert x \rVert$인 점 $z$에 대하여 $a = (x_1z_1 + x_2z_2)/\lVert x \rVert^2$, $b = (x_1z_2 - x_2z_1)/\lVert x \rVert^2$로 두면 $a^2 + b^2 = 1$이고, $\cos t = a$, $\sin t = b$인 $t$가 있어([[unit-circle-parametrization|원 𝕋 의 매개화]]의 (4)) $\varphi_x(t) = z$입니다. 원점의 궤도는 $\{0\}$입니다. $\mathbb{R}^2$는 원점과 원들로 나뉩니다.
:::

:::example[직선 위의 세 궤도]
$n = 1$이고 $f(x) = x$라 합시다. 흐름의 예의 (4)에 의해 $\varphi_x(t) = \exp(t)x$입니다. 평형점은 $0$뿐이고, $x \ne 0$이면 $\exp$가 순증가이므로 $\varphi_x$는 단사입니다. 궤도는 $\{0\}$, $\{x \in \mathbb{R}^1 : 0 < x_1\}$, $\{x \in \mathbb{R}^1 : x_1 < 0\}$의 셋입니다. $x_1 > 0$인 점은 시각을 뒤로 돌리면 $0$에 얼마든지 가까워지지만 닿지 않습니다((4)의 (ii)). $x = e_1$의 앞쪽 궤도는 $\{x \in \mathbb{R}^1 : 1 \le x_1\}$이고 궤도보다 작습니다.
:::

:::counterexample[시각에 따라 바뀌는 방정식의 만나는 두 해]
속도가 시각에도 달려 있는 방정식에서는 해가 지나간 자리들이 만나고도 서로 다를 수 있습니다. $n = 1$이고 $x' = te_1$이라 합시다. 시각 $0$에서 $0$인 해는 $t$에서의 값이 $\tfrac{1}{2}t^2e_1$인 곡선이고 지나간 자리는 $\{x \in \mathbb{R}^1 : 0 \le x_1\}$입니다. 시각 $0$에서 $e_1$인 해는 값이 $(1 + \tfrac{1}{2}t^2)e_1$이고 지나간 자리는 $\{x \in \mathbb{R}^1 : 1 \le x_1\}$입니다. 두 집합은 만나지만 같지 않습니다. 또 첫 해는 시각 $-1$과 $1$에 같은 점 $\tfrac{1}{2}e_1$에 있지만 되풀이하지 않습니다. (1)과 (2)의 증명은 시각을 옮긴 해가 다시 해라는 것을 쓰는데, 이 방정식에서는 그렇지 않습니다.
:::

## 확인 질문

:::check[주기해의 정의에서 "평형점이 아니다"를 빼면 (3)의 (ii)의 어느 부분이 거짓이 되는가?]
$x$가 평형점이면 모든 양수 $T$에서 $\varphi_x(T) = x$이므로 모든 양수가 주기입니다. 양수 가운데 가장 작은 것은 없으므로 가장 작은 주기 $T_0$이 있다는 말이 거짓이 됩니다. $\varphi_x(s) = \varphi_x(t)$인 것이 모든 $s$, $t$에서 성립하므로 어떤 $T_0$으로도 (ii)의 동치를 맞출 수 없습니다.
:::

:::check[스스로 가로지르는 곡선이 자율 연립 방정식의 최대 해일 수 있는가?]
곡선 $\gamma$가 최대 해이고 $s < t$에서 $\gamma(s) = \gamma(t)$라 합시다. 두 시각의 속도는 $\gamma'(s) = f(\gamma(s))$와 $\gamma'(t) = f(\gamma(t))$이므로 같습니다. 따라서 숫자 $8$ 모양의 한가운데처럼 서로 다른 방향으로 두 번 지나는 점은 있을 수 없습니다. 더구나 (2)의 (ii)에 의해 $t - s$가 주기이므로, 그 점을 다시 지난 뒤에는 앞에서 간 길을 그대로 되풀이합니다.
:::

:::check[$\varphi_x$가 가장 작은 주기 $6$을 갖는 주기해이면 $9$는 $\varphi_x$의 주기인가? $12$와 $15$가 둘 다 $\varphi_y$의 주기이면 $\varphi_y$의 가장 작은 주기에 대해 무엇을 말할 수 있는가?]
주기는 정확히 $6m$($m$은 자연수) 꼴이므로 $9$는 주기가 아닙니다. $\varphi_y$가 주기해라 하고 가장 작은 주기를 $T_0$이라 하면 $12 = mT_0$, $15 = kT_0$인 자연수 $m$, $k$가 있고 $3 = (k - m)T_0$이므로 $3$도 주기입니다. 따라서 $T_0$은 어떤 자연수 $j$에 대한 $3/j$ 꼴입니다. $y$가 평형점이면 $12$와 $15$가 주기이지만 가장 작은 주기는 없습니다.
:::
