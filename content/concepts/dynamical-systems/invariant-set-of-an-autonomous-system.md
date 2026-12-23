---
title: 자율 연립 방정식의 불변집합
title_en: Invariant Sets of an Autonomous System
aliases: [불변집합, 앞쪽 불변, 앞쪽 불변집합, 양의 불변집합, invariant set, forward invariant set, positively invariant set]
kind: definition
field: dynamical-systems
msc: ["37C10", "34C45"]
level: undergrad
summary: "그 안에서 출발한 해가 있는 동안 늘 그 안에 머무는 집합을 자율 연립 방정식의 불변집합이라 하고, 앞쪽의 시각에서만 그런 집합을 앞쪽 불변이라 한다. 불변집합은 정확히 궤도들의 합집합이고, 합집합과 교집합과 여집합과 정의역 안의 폐포도 불변이다. 앞쪽 불변인 콤팩트 집합에서 출발한 해는 뒤의 모든 시각에서 있다."
requires: [set, subset, set-operations, family-of-sets, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, exponential-function, real-power, real-function-space, norm-in-inner-product-space, triangle-inequality-for-norm, open-ball, interior-and-closure, closure-in-a-metric-space, compact-space, curves-and-mean-value-inequality, system-of-first-order-equations, equilibrium-and-stability, flow-of-an-autonomous-system, flow-examples, orbit-of-an-autonomous-system]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.3절 Orbits and invariant sets, 식 (6.17)과 그 앞뒤 문단, Lemma 6.4 와 그 증명 (p.193); 2.6절 Extensibility of solutions, Problem 2.20 (p.54)"
    checked: original
    note: "출처 (6.17)은 M 의 부분집합 U 가 σ invariant (σ 는 + 또는 −)라는 것을 U 의 모든 점의 앞쪽 또는 뒤쪽 궤도가 U 에 든다는 것으로, invariant 를 둘 다인 것으로 정의한다. 앞쪽 불변이 + invariant 이다. 출처 Lemma 6.4 는 σ invariant 인 집합들의 임의의 합집합과 교집합, 폐포가 σ invariant 이고, invariant 인 두 집합 U, V 에 대하여 U∖V 도 invariant 라고 진술한다. 진술 (2)와 (3)이 그 내용이다. 출처의 폐포는 상태가 움직이는 열린집합 M 안에서의 폐포이고, 이 항목은 이것을 ℝⁿ 에서의 폐포와 U 의 교집합으로 적는다. 출처의 증명은 폐포의 점으로 수렴하는 수열을 잡지만, 이 항목은 ε 마다 가까운 점이 있다는 것만 쓴다. 출처는 Lemma 6.4 바로 앞에서 콤팩트인 σ invariant 집합의 점은 모두 σ complete 라고 적는다((4)). 출처 Problem 2.20 은 f(0) = f(1) = 0 인 한 변수 방정식에서 [0, 1] 에서 출발한 해가 이 구간을 떠나지 않는다는 것을 묻는다. 확인 질문 '평형점 둘을 끝점으로 하는 구간은 불변인가?'가 이것과 같다."
  - ref: mathlib4-dynamics
    loc: "IsInvariant, Dynamics/Flow.lean:47–49; IsForwardInvariant, Dynamics/Flow.lean:56–58; isInvariant_orbit, Dynamics/Flow.lean:229–231; isForwardInvariant_forwardOrbit, Dynamics/Flow.lean:248–250"
    checked: original
    note: "이 원본은 모든 시각에서 정의된 함수의 족에 대하여 invariant 를 모든 t 에서 s 의 상이 s 에 든다는 것으로, forward-invariant 를 0 ≤ t 에서만 그렇다는 것으로 정의한다. 궤도와 앞쪽 궤도에 대한 두 정리가 진술 (5)의 (i)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이며, $f : U \to \mathbb{R}^n$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$과 평형점은 그 항목의 것이고, 궤도와 앞쪽 궤도는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 것이다. 집합족과 그 합집합, 교집합은 [[family-of-sets]]의 것이고, $\overline{M}$은 $\mathbb{R}^n$에서의 [[interior-and-closure|폐포]]이다. 콤팩트 부분집합은 [[compact-space]]의 것이다.

**불변집합.** $M$이 $U$의 부분집합이라 하자.

- (a) $M$이 $x' = f(x)$에 대하여 **앞쪽 불변**(forward invariant)이라는 것은 정확히 모든 $x \in M$과 $0 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in M$일 때이다.
- (b) $M$이 $x' = f(x)$에 대하여 **불변**(invariant)이라는 것은 정확히 모든 $x \in M$과 모든 $t \in I_x$에서 $\varphi_x(t) \in M$일 때이다. 이때 $M$을 $x' = f(x)$의 **불변집합**이라 한다.

어느 방정식인지 분명하면 "$x' = f(x)$에 대하여"를 뺀다. 두 정의 모두 해가 모든 시각에서 있을 것을 요구하지 않고, 해가 있는 시각에 대해서만 말한다.

다음이 성립한다. 아래에서 $M$은 $U$의 부분집합이다.

1. (같은 말) 다음 넷은 서로 같은 말이다.
   - (가) $M$은 $x' = f(x)$에 대하여 불변이다.
   - (나) 모든 $x \in M$에서 $x$의 궤도는 $M$에 포함된다.
   - (다) $M$은 $U$의 점의 궤도 몇 개의 합집합이다. 곧 궤도들을 원소로 하는 $U$의 집합족 $\mathcal{O}$가 있어 $M = \bigcup \mathcal{O}$이다. $\mathcal{O} = \emptyset$이어도 된다.
   - (라) $M$은 $x' = f(x)$에 대하여 앞쪽 불변이고, $x' = -f(x)$에 대해서도 앞쪽 불변이다.
2. (합집합, 교집합, 여집합)
   - (i) $\mathcal{A}$가 $U$의 집합족이고 그 원소가 모두 앞쪽 불변이면 $\bigcup \mathcal{A}$와 $\bigcap \mathcal{A}$는 앞쪽 불변이다. $\mathcal{A}$의 원소가 모두 불변이면 $\bigcup \mathcal{A}$와 $\bigcap \mathcal{A}$는 불변이다. $\mathcal{A} = \emptyset$이어도 되며, 이때 두 집합은 $\emptyset$과 $U$이다.
   - (ii) $M$이 $x' = f(x)$에 대하여 앞쪽 불변인 것은 정확히 $U - M$이 $x' = -f(x)$에 대하여 앞쪽 불변일 때이다. $M$이 불변인 것은 정확히 $U - M$이 불변일 때이다.
3. ($U$ 안의 폐포) $M$이 앞쪽 불변이면 $\overline{M} \cap U$는 앞쪽 불변이다. $M$이 불변이면 $\overline{M} \cap U$는 불변이다.
4. (콤팩트 집합) $K$가 $U$의 콤팩트 부분집합이라 하자. $K$가 앞쪽 불변이면 모든 $x \in K$에서 $0 \le t$인 모든 실수 $t$가 $I_x$에 든다. $K$가 불변이면 모든 $x \in K$에서 $I_x = \mathbb{R}$이다.
5. (점과 궤도)
   - (i) $x \in U$이면 $x$의 궤도는 불변이고, $x$를 품는 모든 불변집합에 포함된다. $x$의 앞쪽 궤도는 앞쪽 불변이고, $x$를 품는 모든 앞쪽 불변인 집합에 포함된다.
   - (ii) $p \in U$에 대하여 다음 셋은 서로 같은 말이다: $p$는 평형점이다; $\{p\}$는 불변이다; $\{p\}$는 앞쪽 불변이다.
:::

:::english
$n$ is a natural number, $U$ is an open subset of $\mathbb{R}^n$, and $f : U \to \mathbb{R}^n$ satisfies the assumption of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^n$ and equilibrium points are those of that entry, and orbits and forward orbits are those of the entry on orbits and periodic solutions. Families of sets and their unions and intersections are those of the entry on families of sets, and $\overline{M}$ is the closure in $\mathbb{R}^n$. Compact subsets are those of the entry on compact spaces.

**Invariant sets.** Let $M$ be a subset of $U$.

- (a) $M$ is **forward invariant** for $x' = f(x)$ exactly when $\varphi_x(t) \in M$ for all $x \in M$ and all $t \in I_x$ with $0 \le t$.
- (b) $M$ is **invariant** for $x' = f(x)$ exactly when $\varphi_x(t) \in M$ for all $x \in M$ and all $t \in I_x$. In this case $M$ is called an **invariant set** of $x' = f(x)$.

When the equation is clear, "for $x' = f(x)$" is omitted. Neither definition requires solutions to exist for all time; both speak only of the times at which the solution exists.

The following hold. Below, $M$ is a subset of $U$.

1. (Equivalent statements) The following four are equivalent.
   - (가) $M$ is invariant for $x' = f(x)$.
   - (나) For all $x \in M$, the orbit of $x$ is contained in $M$.
   - (다) $M$ is a union of some orbits of points of $U$. That is, there is a family $\mathcal{O}$ of subsets of $U$ whose elements are orbits such that $M = \bigcup \mathcal{O}$. $\mathcal{O} = \emptyset$ is allowed.
   - (라) $M$ is forward invariant for $x' = f(x)$ and also forward invariant for $x' = -f(x)$.
2. (Unions, intersections, complements)
   - (i) If $\mathcal{A}$ is a family of subsets of $U$ all of whose elements are forward invariant, then $\bigcup \mathcal{A}$ and $\bigcap \mathcal{A}$ are forward invariant. If all elements of $\mathcal{A}$ are invariant, then $\bigcup \mathcal{A}$ and $\bigcap \mathcal{A}$ are invariant. $\mathcal{A} = \emptyset$ is allowed, in which case the two sets are $\emptyset$ and $U$.
   - (ii) $M$ is forward invariant for $x' = f(x)$ exactly when $U - M$ is forward invariant for $x' = -f(x)$. $M$ is invariant exactly when $U - M$ is invariant.
3. (The closure within $U$) If $M$ is forward invariant, then $\overline{M} \cap U$ is forward invariant. If $M$ is invariant, then $\overline{M} \cap U$ is invariant.
4. (Compact sets) Let $K$ be a compact subset of $U$. If $K$ is forward invariant, then for all $x \in K$ every real number $t$ with $0 \le t$ belongs to $I_x$. If $K$ is invariant, then $I_x = \mathbb{R}$ for all $x \in K$.
5. (Points and orbits)
   - (i) If $x \in U$, then the orbit of $x$ is invariant and is contained in every invariant set containing $x$. The forward orbit of $x$ is forward invariant and is contained in every forward invariant set containing $x$.
   - (ii) For $p \in U$ the following three are equivalent: $p$ is an equilibrium point; $\{p\}$ is invariant; $\{p\}$ is forward invariant.
:::

## 직관

불변집합은 해가 드나들지 않는 집합입니다. 안에서 출발한 해는 나가지 못하고, 여집합도 불변이므로((2)의 (ii)) 밖에서 출발한 해는 들어오지 못합니다. 궤도를 조각으로 생각하면, 불변집합은 궤도를 자르지 않고 통째로 모은 것입니다((1)).

앞쪽 불변은 한쪽 방향만 막힌 집합입니다. 나갈 수는 없지만 밖에서 들어올 수는 있습니다. 통발처럼 한번 들어오면 갇히는 곳입니다. 해가 먼 뒤에 어디로 가는지를 알고 싶을 때는 이런 집합을 하나 찾는 것이 첫걸음이 됩니다. 찾은 집합이 콤팩트이면 해가 도중에 끊어질 걱정도 없어집니다((4)).

(3)의 폐포를 $U$와의 교집합으로 적은 까닭은 폐포의 점이 $U$ 밖에 있을 수 있기 때문입니다. $U$ 밖의 점에서는 방정식이 정해져 있지 않아 거기에서 출발한 해를 말할 수 없습니다. 폐포도 불변이라는 것은, 폐포의 점 바로 옆에 $M$의 점이 있고, 정해 둔 시각까지는 옆에서 출발한 두 해가 나란히 가기 때문입니다.

## 성질의 증명

:::proof
"흐름 (n)"은 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 번호, "궤도 (n)"은 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 번호이다. 흐름 (6)에 의해 $x' = -f(x)$의 $x$에서 출발한 최대 해는 $\{t : -t \in I_x\}$에서 정의되고 $t$에서의 값이 $\varphi_x(-t)$이다. 따라서 $M$이 $x' = -f(x)$에 대하여 앞쪽 불변인 것은 정확히 모든 $x \in M$과 $t \le 0$인 모든 $t \in I_x$에서 $\varphi_x(t) \in M$일 때이다.

**(1)** (가)와 (나)는 궤도의 정의에 의해 같은 말이다. $I_x$의 원소는 $0$ 이상이거나 $0$ 이하이므로 위에서 말한 것에 의해 (가)와 (라)는 같은 말이다. (나)가 성립하면 $M$의 점의 궤도 전체의 집합을 $\mathcal{O}$라 할 때 $\bigcup \mathcal{O} \subseteq M$이고, $x \in M$은 $x$의 궤도의 원소이므로 $M \subseteq \bigcup \mathcal{O}$이다. 거꾸로 $M = \bigcup \mathcal{O}$이고 $\mathcal{O}$의 원소가 모두 궤도라 하자. $x \in M$이면 $x$를 원소로 갖는 궤도가 $\mathcal{O}$에 있고, 궤도 (1)의 (i)에 의해 그것은 $x$의 궤도이므로 $x$의 궤도는 $M$에 포함된다.

**(2)의 (i)** $\mathcal{A}$의 원소가 모두 앞쪽 불변이라 하자. $x \in \bigcup \mathcal{A}$이고 $0 \le t \in I_x$이면 $x \in A$인 $A \in \mathcal{A}$가 있고 $\varphi_x(t) \in A \subseteq \bigcup \mathcal{A}$이다. $x \in \bigcap \mathcal{A}$이고 $0 \le t \in I_x$이면 $\varphi_x(t) \in U$이고 모든 $A \in \mathcal{A}$에서 $\varphi_x(t) \in A$이므로 $\varphi_x(t) \in \bigcap \mathcal{A}$이다. $\mathcal{A} = \emptyset$이면 두 집합은 [[family-of-sets]]의 약속에 의해 $\emptyset$과 $U$이고 위의 논의가 그대로 맞는다. 불변인 경우는 조건 $0 \le t$를 빼면 된다.

**(2)의 (ii)** $M$이 $x' = f(x)$에 대하여 앞쪽 불변이라 하자. $x \in U - M$이고 $t \in I_x$이며 $t \le 0$일 때 $y = \varphi_x(t)$가 $M$의 원소라 하면, 흐름 (2)에 의해 $-t \in I_y$이고 $\varphi_y(-t) = x$이며 $0 \le -t$이므로 $x \in M$이 되어 모순이다. 따라서 $y \in U - M$이고, $U - M$은 $x' = -f(x)$에 대하여 앞쪽 불변이다. 거꾸로는 이것을 $-f$와 $U - M$에 쓰면 된다. $-(-f) = f$이고 $U - (U - M) = M$이다. 불변인 경우는 (1)의 (가)와 (라)가 같은 말이라는 것에서 따라 나온다.

**(3)** $M$이 앞쪽 불변이고 $x \in \overline{M} \cap U$, $0 \le t \in I_x$라 하자. $z = \varphi_x(t) \in U$이다. $\varepsilon$이 양수이면 흐름 (4)의 (ii)에 의해 양수 $\delta$가 있어, $\lVert y - x \rVert < \delta$인 모든 $y$는 $y \in U$, $t \in I_y$이고 $\lVert \varphi_y(t) - z \rVert < \varepsilon$이다. $x \in \overline{M}$이므로 [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (1)에 의해 $\lVert y - x \rVert < \delta$인 $y \in M$이 있고, $M$이 앞쪽 불변이므로 $\varphi_y(t) \in M$이다. 곧 $z$에서 거리가 $\varepsilon$보다 작은 $M$의 점이 있다. $\varepsilon$은 아무 양수나 되므로 같은 (1)에 의해 $z \in \overline{M}$이다. $M$이 불변이면 $f$와 $-f$에 각각 쓰고 (1)의 (라)를 쓴다.

**(4)** $x \in K$라 하자. $K$가 앞쪽 불변이면 $0 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in K$이므로 흐름 (7)의 (i)을 $t_1 = 0$에 쓴다. $K$가 불변이면 흐름 (7)의 (iii)을 쓴다.

**(5)의 (i)** 궤도는 (1)의 (다)에 의해 불변이고, $x$를 품는 불변집합은 (1)의 (나)에 의해 $x$의 궤도를 포함한다. $y$가 $x$의 앞쪽 궤도의 원소이면 궤도 (1)의 (iii)에 의해 $y$의 앞쪽 궤도가 $x$의 앞쪽 궤도에 포함되므로 $x$의 앞쪽 궤도는 앞쪽 불변이다. $x$를 품는 앞쪽 불변인 집합은 정의에 의해 $x$의 앞쪽 궤도를 포함한다.

**(5)의 (ii)** $p$가 평형점이면 궤도 (4)의 (i)에 의해 $\{p\}$는 $p$의 궤도이므로 불변이다. 불변이면 앞쪽 불변이다. $\{p\}$가 앞쪽 불변이라 하자. $I_p$에는 최댓값이 없으므로 $0 < b$인 $b \in I_p$가 있고, 제한 $\varphi_p|_{[0, b]}$는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 (3)의 (i)에 의해 $[0, b]$ 위에서 $x' = f(x)$의 해이며 값이 $p$인 상수이다. [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)에 의해 그 도함수는 $0$이므로 시각 $0$에서 $f(p) = 0$이다.
:::

## 예시와 반례

:::example[돌리는 방정식의 불변집합]
$f(x) = (-x_2, x_1)$인 $\mathbb{R}^2$의 방정식에서 해는 원점과의 거리를 바꾸지 않습니다([[flow-examples|흐름의 예]]의 (5)). 따라서 $E$가 $0$ 이상인 실수의 집합이면 $\{x \in \mathbb{R}^2 : \lVert x \rVert \in E\}$는 불변입니다. 원점이 중심인 원, 원판, 원판에서 원점을 뺀 것, 두 원 사이의 부분이 모두 불변입니다. 정사각형 $\{x : |x_1| \le 1,\ |x_2| \le 1\}$은 앞쪽 불변도 아닙니다. 꼭짓점 $(1, 1)$은 돌아서 $(0, \sqrt{2})$를 지나는데, 이 점은 정사각형 밖에 있습니다.
:::

:::example[축이 넘지 못할 벽이 되는 경우]
$f(x) = (x_1, -x_2)$이면 흐름의 예의 (4)에 의해 $\varphi_x(t) = (\exp(t)x_1, \exp(-t)x_2)$입니다. $\exp$의 값은 양수이므로 두 좌표의 부호는 바뀌지 않습니다. 그래서 두 좌표축과, 좌표축을 뺀 네 사분면이 모두 불변입니다. 첫째 사분면 $M = \{x : 0 < x_1,\ 0 < x_2\}$의 폐포는 $\{x : 0 \le x_1,\ 0 \le x_2\}$이고 (3)이 말하는 대로 이것도 불변입니다. 가로축 둘레의 띠 $\{x : |x_2| \le 1\}$은 앞쪽 불변이지만 불변은 아닙니다. $(0, 1)$에서 출발한 해는 $t < 0$에서 둘째 좌표가 $\exp(-t) > 1$입니다.
:::

:::counterexample[앞쪽 불변이지만 불변이 아닌 구간]
$n = 1$이고 $f(x) = -x$라 합시다. $\varphi_x(t) = \exp(-t)x$이므로 $K = \{x \in \mathbb{R}^1 : 0 \le x_1 \le 1\}$은 앞쪽 불변입니다. $0 \le t$이면 $0 < \exp(-t) \le 1$이기 때문입니다. 그러나 $e_1 \in K$에서 출발한 해는 $t < 0$에서 $\exp(-t) > 1$이므로 $K$를 벗어나고, $K$는 불변이 아닙니다. 여집합 $\mathbb{R}^1 - K$는 앞쪽 불변이 아닙니다. $2e_1$에서 출발한 해가 시각 $1$에 $2\exp(-1)e_1$에 있고, $2 < e$이므로([[real-power|양수의 실수 거듭제곱]]의 (8)) 이 점은 $K$에 듭니다. (2)의 (ii)에서 앞쪽 불변인 집합의 여집합이 $x' = -f(x)$에 대하여 앞쪽 불변이라고 말한 까닭입니다.
:::

## 확인 질문

:::check[모든 해가 모든 시각에서 있고, 모든 $x \in M$에서 $\varphi_x(1) \in M$이라 하자. $M$은 앞쪽 불변인가?]
그렇지 않을 수 있습니다. $f(x) = (-2\pi x_2, 2\pi x_1)$이라 합시다. 흐름의 예의 (5)의 해를 $2\pi$배 빠르게 따라가는 것이 이 방정식의 해이므로, 모든 해가 시각 $1$마다 제자리로 돌아옵니다. $M = \{(1, 0)\}$은 물음의 조건을 만족하지만, 해는 그 사이에 원을 한 바퀴 돌므로 $M$은 앞쪽 불변이 아닙니다. 앞쪽 불변은 $0$ 이상인 모든 시각에 대한 조건입니다.
:::

:::check[평형점 둘을 끝점으로 하는 구간은 불변인가?]
$n = 1$이고 $g$가 평형점과 점근 안정의 (4)의 조건을 만족하며, $y' = g(y)$에서 $a < b$, $g(a) = g(b) = 0$이라 합시다. $a < y_0 < b$에서 출발한 해의 값이 어느 시각에 $a$ 이하이거나 $b$ 이상이 되려면, 해가 연속이므로 그 사이에 $a$나 $b$를 지나야 합니다. 그런데 평형점이 아닌 점에서 출발한 해는 평형점에 닿지 않고([[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (4)의 (ii)), $y_0$이 평형점이면 해는 $y_0$에 머뭅니다. 따라서 $\{ye_1 : a \le y \le b\}$는 불변이고, 콤팩트이므로 (4)에 의해 거기에서 출발한 해는 모든 시각에서 있습니다.
:::
