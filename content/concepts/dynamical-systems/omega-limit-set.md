---
title: ω-극한집합
title_en: The Omega-Limit Set
aliases: [오메가 극한집합, 극한집합, ω-limit set, omega-limit set, positive limit set, limit set of an orbit]
kind: definition
field: dynamical-systems
msc: ["37C10", "37B20"]
level: undergrad
summary: "뒤의 모든 시각에서 있는 해가 아무리 늦은 시각 뒤에도 얼마든지 가까이 다시 오는 점 전체를 처음 점의 ω-극한집합이라 한다. 이것은 불변집합이고 같은 궤도의 점들이 함께 가지며, 해가 정의역의 한 점으로 수렴하면 그 점은 평형점이고, 주기해의 ω-극한집합은 그 궤도이다."
requires: [set, subset, function, family-of-sets, real-number-arithmetic, real-order-axioms, order-properties-of-reals, archimedean-property, absolute-value, interval, triangle-inequality, sequence, limit-of-sequence, sequence-diverges-to-infinity, limit-at-infinity, rationals-are-dense, rationals-are-countable, well-ordering-principle, real-function-space, norm-in-inner-product-space, triangle-inequality-for-norm, open-set-in-metric-space, continuity-in-metric-spaces, closed-set, interior-and-closure, closure-in-a-metric-space, metric-subspace-topology, sequence-in-a-space, compact-space, compact-metric-closed-and-bounded, curves-and-mean-value-inequality, equilibrium-and-stability, flow-of-an-autonomous-system, flow-examples, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.3절 Orbits and invariant sets, ω±-limit set 의 정의와 뒤 문단, Lemma 6.5 (p.193), Lemma 6.6 앞의 예 (p.194), Problem 6.7, 6.8 (p.196)"
    checked: original
    note: "출처는 ω₊(x) 를 Φ(t_n, x) → y 인 수열 t_n → ∞ 이 있는 점 y 전체로 정의한다. 이 항목은 수열 없이 정의하고, 두 정의가 같다는 것을 (2)에서 증명한다. 출처의 ω₋ 는 t_n → −∞ 로 바꾼 것이다. 출처는 x 가 앞쪽으로 끝없이 있지 않으면 ω₊(x) 가 공집합이라고 적고, 이 항목은 그런 x 에서 정의하지 않는다. 같은 궤도의 점은 ω±(x) 가 같다는 것이 정의 뒤 문단에, 닫힌 불변집합이라는 것이 Lemma 6.5 에 있다((1), (3), (4)). 그 증명은 폐포의 점에 가까운 점 y_n 과 시각 t_n 을 차례로 고르지만 이 항목은 고르지 않는다. 출처 p.194 의 예는 ẋ = −x 에서 ω₊(x) = {0} 이고 ω₋(x) 는 x ≠ 0 이면 공집합이라는 것이다. 예시 '직선 위의 두 방정식'의 두 방정식이 이것에 해당한다. 출처 Problem 6.8 은 해가 M 의 점 x 로 수렴하면 x 가 평형점임을 보이라고 한다((5)). 출처 Problem 6.7 은 f(0) = f(1) = 0 이고 그 사이에서 f > 0 인 한 변수 방정식의 ω±(x) 를 묻는다."
  - ref: mathlib4-dynamics
    loc: "omegaLimit, Dynamics/OmegaLimit.lean:48–50; isClosed_omegaLimit, Dynamics/OmegaLimit.lean:83–84; mem_omegaLimit_singleton_iff_mapClusterPt, Dynamics/OmegaLimit.lean:136–141; isInvariant_omegaLimit, Dynamics/OmegaLimit.lean:307–311"
    checked: original
    note: "이 원본은 집합 s 의 ω-limit 를 필터 f 의 원소 u 마다 u 의 시각에서의 상의 폐포를 만들어 모두 교집합한 것으로 정의한다. s 가 한 점이고 f 가 ∞ 로 가는 필터인 경우가 (1)의 (i)의 식이다. isClosed_omegaLimit 는 그 집합이 닫혀 있다는 정리이고, 닫힌집합들의 교집합이라는 것으로 증명한다."
  - ref: planetmath-dynamical-systems
    loc: "omega limit set, 37B99-OmegaLimitSet1.tex:45–50"
    checked: original
    note: "출처는 C^k(k ≥ 1)인 f 의 흐름 Φ 에 대하여 ω(x) 를 Φ(t_n, x) = y 이고 t_n → ∞ 인 수열이 있는 점 y 의 집합으로 적고, t_n → −∞ 로 바꾸어 alpha limit set 을 정의한다. 식이 수렴이 아니라 등호로 적혀 있어서 그대로 읽으면 이 항목의 정의와 다르다. 예를 들어 x′ = −x 에서 0 이 아닌 x 의 해는 0 과 같아지지 않는다. (2)는 등호 자리에 수렴을 둔 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이며, $f : U \to \mathbb{R}^n$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$, 평형점, "$\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다"는 말은 그 항목의 것이다. 궤도와 주기는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]], 불변집합은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 것이고, $\overline{E}$는 $\mathbb{R}^n$에서의 [[interior-and-closure|폐포]]이다.

아래에서 $x \in U$이고 $0 \le t$인 모든 실수 $t$가 $I_x$에 든다고 하자. $0 \le T$인 실수 $T$에 대하여
$$
E_T = \{\varphi_x(t) : T \le t\}
$$
라 한다.

**ω-극한집합.** $y \in U$ 가운데 다음을 만족하는 것 전체의 집합을 $x$의 **ω-극한집합**(ω-limit set)이라 하고 $\omega_f(x)$로 쓴다: $0 \le T$인 모든 실수 $T$와 모든 양수 $\varepsilon$에 대하여, $T \le t$이고 $\lVert \varphi_x(t) - y \rVert < \varepsilon$인 실수 $t$가 있다. $0$ 이상인 실수 가운데 $I_x$에 들지 않는 것이 있으면 $\omega_f(x)$를 정의하지 않는다.

다음이 성립한다.

1. (폐포로 쓰기)
   - (i) $\omega_f(x) = U \cap \bigcap\,\{\overline{E_T} : T \in \mathbb{R},\ 0 \le T\}$이다. 따라서 $\omega_f(x) = U \cap F$인 $\mathbb{R}^n$의 닫힌집합 $F$가 있고, $\omega_f(x)$는 $U$에서 닫힌집합이다.
   - (ii) $M \subseteq U$이고 $0 \le T$이며 $T \le t$인 모든 실수 $t$에서 $\varphi_x(t) \in M$이면 $\omega_f(x) \subseteq \overline{M} \cap U$이다.
2. (수열로 쓰기) $y \in U$에 대하여 $y \in \omega_f(x)$인 것은 정확히, 모든 항이 $0$ 이상이고 $\infty$로 [[sequence-diverges-to-infinity|발산하는]] 실수열 $(t_k)$가 있어 $k$번째 항이 $\varphi_x(t_k)$인 수열이 $y$로 수렴할 때이다.
3. (불변) $\omega_f(x)$는 $x' = f(x)$의 불변집합이다.
4. (같은 궤도) $y$가 $x$의 궤도의 원소이면 $0 \le t$인 모든 실수 $t$가 $I_y$에 들고 $\omega_f(y) = \omega_f(x)$이다.
5. (해가 수렴할 때) $p \in U$이고 $\varphi_x(t)$가 $t$가 $\infty$로 갈 때 $p$로 수렴하면, $\omega_f(x) = \{p\}$이고 $p$는 평형점이다.
6. (되풀이하는 해) $\varphi_x$의 주기가 있으면 $\omega_f(x)$는 $x$의 궤도이다. 특히 $x$가 평형점이면 $\omega_f(x) = \{x\}$이다.
7. (해를 따라 수렴하는 양) $O \subseteq U$이고 $V : O \to \mathbb{R}$가 연속이라 하자($O$에는 부분공간 거리, $\mathbb{R}$에는 보통 거리를 준다). $0 \le T_0$인 실수 $T_0$이 있어 $T_0 \le t$인 모든 $t$에서 $\varphi_x(t) \in O$이고, $T_0$ 이상인 실수 $t$에서의 값이 $V(\varphi_x(t))$인 실함수가 $\infty$에서 실수 $\ell$로 [[limit-at-infinity|수렴]]한다고 하자. 그러면 $\omega_f(x) \cap O$의 모든 원소 $y$에서 $V(y) = \ell$이다.
:::

:::english
$n$ is a natural number, $U$ is an open subset of $\mathbb{R}^n$, and $f : U \to \mathbb{R}^n$ satisfies the assumption of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^n$, equilibrium points, and the phrase "$\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$" are those of that entry. Orbits and periods are those of the entry on orbits and periodic solutions, invariant sets are those of the entry on invariant sets of an autonomous system, and $\overline{E}$ is the closure in $\mathbb{R}^n$.

Below, let $x \in U$ and suppose that every real number $t$ with $0 \le t$ belongs to $I_x$. For a real number $T$ with $0 \le T$, let
$$
E_T = \{\varphi_x(t) : T \le t\} .
$$

**The ω-limit set.** The set of all $y \in U$ satisfying the following is called the **ω-limit set** of $x$ and is written $\omega_f(x)$: for every real number $T$ with $0 \le T$ and every positive $\varepsilon$ there is a real number $t$ with $T \le t$ and $\lVert \varphi_x(t) - y \rVert < \varepsilon$. If some real number that is at least $0$ does not belong to $I_x$, then $\omega_f(x)$ is not defined.

The following hold.

1. (In terms of closures)
   - (i) $\omega_f(x) = U \cap \bigcap\,\{\overline{E_T} : T \in \mathbb{R},\ 0 \le T\}$. Hence there is a closed subset $F$ of $\mathbb{R}^n$ with $\omega_f(x) = U \cap F$, and $\omega_f(x)$ is closed in $U$.
   - (ii) If $M \subseteq U$, $0 \le T$, and $\varphi_x(t) \in M$ for all real $t$ with $T \le t$, then $\omega_f(x) \subseteq \overline{M} \cap U$.
2. (In terms of sequences) For $y \in U$, we have $y \in \omega_f(x)$ exactly when there is a sequence of real numbers $(t_k)$, all of whose terms are at least $0$ and which diverges to $\infty$, such that the sequence whose $k$th term is $\varphi_x(t_k)$ converges to $y$.
3. (Invariance) $\omega_f(x)$ is an invariant set of $x' = f(x)$.
4. (The same orbit) If $y$ is an element of the orbit of $x$, then every real number $t$ with $0 \le t$ belongs to $I_y$ and $\omega_f(y) = \omega_f(x)$.
5. (When the solution converges) If $p \in U$ and $\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$, then $\omega_f(x) = \{p\}$ and $p$ is an equilibrium point.
6. (Solutions that repeat) If $\varphi_x$ has a period, then $\omega_f(x)$ is the orbit of $x$. In particular, if $x$ is an equilibrium point, then $\omega_f(x) = \{x\}$.
7. (Quantities that converge along the solution) Let $O \subseteq U$ and let $V : O \to \mathbb{R}$ be continuous (with the subspace metric on $O$ and the usual metric on $\mathbb{R}$). Suppose there is a real number $T_0$ with $0 \le T_0$ such that $\varphi_x(t) \in O$ for all $t$ with $T_0 \le t$, and the real function whose value at a real number $t$ that is at least $T_0$ is $V(\varphi_x(t))$ converges to a real number $\ell$ at $\infty$. Then $V(y) = \ell$ for every element $y$ of $\omega_f(x) \cap O$.
:::

## 직관

해가 먼 뒤에 어디에 있는지를 한마디로 말하고 싶습니다. 해가 한 점으로 수렴하면 그 점을 대면 됩니다. 그런데 원을 도는 해처럼 어디로도 수렴하지 않는 해가 있습니다. 그래도 "이 해가 끝없이 되찾아오는 곳"은 말할 수 있습니다. ω-극한집합이 그것입니다. 점 $y$ 가까이에 얼마나 늦은 시각을 정하든 그 뒤에 또 온다면 $y$를 넣고, 어느 시각 뒤로는 다시 가까이 오지 않는다면 뺍니다. 앞부분에서만 지나간 곳은 빠지고, 실제로 지나지 않았더라도 점점 가까이 다가가는 곳은 들어갑니다.

정의에서 두 조건이 하는 일이 다릅니다. "$T \le t$"는 늦은 시각에도 온다는 것이고, "$\varepsilon$"은 얼마든지 가까이 온다는 것입니다.

(3)은 끝없이 되찾아오는 곳을 $y$에서 출발한 해가 떠나지 않는다는 말입니다. 우리의 해가 $y$ 바로 옆에 왔다면, 그때부터 $s$만큼 지나는 동안 $y$에서 출발한 해와 나란히 가므로 $\varphi_y(s)$ 바로 옆에도 옵니다. $y$ 옆에 끝없이 오니 $\varphi_y(s)$ 옆에도 끝없이 옵니다. (5)에서 극한이 평형점인 까닭도 이것입니다. 끝없이 되찾아오는 곳이 한 점뿐인데 그 점에서 출발한 해가 그곳을 떠나지 않으므로, 그 해는 움직이지 않습니다.

$\omega_f(x)$는 공집합일 수도 있습니다. 해가 끝없이 멀어지거나 $U$의 바깥으로 다가가면 되찾아올 점이 $U$ 안에 없습니다.

## 성질의 증명

:::proof
"흐름 (n)"은 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]], "궤도 (n)"은 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]], "불변 (n)"은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 번호이다. $I_x$는 $0$ 이상인 모든 실수를 품는 구간이고, $\varphi_x$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (2)에 의해 연속이다.

**(1)의 (i)** $y \in U$라 하자. [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (1)에 의해 $y \in \overline{E_T}$인 것은 정확히 모든 양수 $\varepsilon$에 대하여 $T \le t$이고 $\lVert \varphi_x(t) - y \rVert < \varepsilon$인 $t$가 있을 때이다. 이것이 $0 \le T$인 모든 $T$에서 성립한다는 것이 $y \in \omega_f(x)$의 정의이다. $F = \bigcap\,\{\overline{E_T} : 0 \le T\}$는 닫힌집합들의 [[family-of-sets|집합족]]의 교집합이므로 [[closed-set]]의 (2)에 의해 닫힌집합이다. $U - \omega_f(x) = U \cap (\mathbb{R}^n - F)$는 [[metric-subspace-topology|거리 부분공간의 위상]]의 (1)에 의해 $U$에서 열린집합이다.

**(1)의 (ii)** $E_T \subseteq M$이므로 [[interior-and-closure|내부와 폐포]]의 (4)와 (i)에 의해 $\omega_f(x) \subseteq U \cap \overline{E_T} \subseteq U \cap \overline{M}$이다.

**(2)** $(t_k)$가 그런 실수열이라 하자. $0 \le T$이고 $\varepsilon$이 양수이면, $(t_k)$가 $\infty$로 발산하고 $k$번째 항이 $\varphi_x(t_k)$인 수열이 $y$로 수렴하므로 $T \le t_k$이고 $\lVert \varphi_x(t_k) - y \rVert < \varepsilon$인 $k$가 있다. 따라서 $y \in \omega_f(x)$이다.

거꾸로 $y \in \omega_f(x)$라 하자. $q : \mathbb{N} \to \mathbb{Q}$를 [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (4)의 전사라 하자. 자연수 $k$에 대하여
$$
\begin{aligned}
A_k = \{&m \in \mathbb{N} : \\
&k \le q(m), \\
&\lVert \varphi_x(q(m)) - y \rVert < 1/k\}
\end{aligned}
$$
는 공집합이 아니다. 실제로 $y \in \omega_f(x)$이므로 $k \le t$이고 $\lVert \varphi_x(t) - y \rVert < 1/k$인 $t$가 있고, $\varphi_x$가 $t$에서 연속이므로 양수 $\delta$가 있어 $t \le u < t + \delta$인 모든 $u$에서 $\lVert \varphi_x(u) - y \rVert < 1/k$이다. [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $t < u < t + \delta$인 유리수 $u$가 있고, $q$가 전사이므로 $u = q(m)$인 $m$이 있다. $m \in A_k$이다. $m_k$를 $A_k$의 가장 작은 원소라 하고([[well-ordering-principle|정렬 원리]]의 (2)) $t_k = q(m_k)$라 하자. $t_k$는 $k$로 정해지고, $k \le t_k$이므로 $(t_k)$는 모든 항이 $0$ 이상이고 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $\infty$로 발산한다. $\lVert \varphi_x(t_k) - y \rVert < 1/k$이므로 같은 항목의 (3)에 의해 $k$번째 항이 $\varphi_x(t_k)$인 수열은 $y$로 수렴한다.

**(3)** $y \in \omega_f(x)$이고 $s \in I_y$라 하자. $\varphi_y(s) \in U$이다. $0 \le T$이고 $\varepsilon$이 양수라 하자. 흐름 (4)의 (ii)에 의해 양수 $\delta$가 있어 $\lVert z - y \rVert < \delta$인 모든 $z$에서 $s \in I_z$이고 $\lVert \varphi_z(s) - \varphi_y(s) \rVert < \varepsilon$이다. $y \in \omega_f(x)$이므로 $T + |s| \le t$이고 $\lVert \varphi_x(t) - y \rVert < \delta$인 $t$가 있다. $z = \varphi_x(t)$라 하면 흐름 (2)에 의해 $\varphi_z(s) = \varphi_x(t + s)$이므로
$$
\lVert \varphi_x(t + s) - \varphi_y(s) \rVert < \varepsilon
$$
이고, $T \le t - |s| \le t + s$이다. 따라서 $\varphi_y(s) \in \omega_f(x)$이다.

**(4)** $s \in I_x$이고 $y = \varphi_x(s)$라 하자. $I_x$는 $s$와 $0$ 이상인 모든 실수를 품는 구간이므로 $0 \le t$이면 $s + t \in I_x$이고, 흐름 (2)에 의해 $t \in I_y$이며 $\varphi_y(t) = \varphi_x(s + t)$이다. $z \in \omega_f(x)$라 하고 $0 \le T$, $\varepsilon$이 양수라 하자. $T + |s| \le t$이고 $\lVert \varphi_x(t) - z \rVert < \varepsilon$인 $t$가 있고, $t' = t - s$라 하면 $T \le t'$이고 $\varphi_y(t') = \varphi_x(t)$이다. 따라서 $z \in \omega_f(y)$이고 $\omega_f(x) \subseteq \omega_f(y)$이다. 궤도 (1)의 (i)에 의해 $x$는 $y$의 궤도의 원소이므로 $x$와 $y$를 바꾸면 거꾸로의 포함을 얻는다.

**(5)** $\varepsilon$이 양수라 하자. 실수 $K$가 있어 $K < t$이고 $t \in I_x$인 모든 $t$에서 $\lVert \varphi_x(t) - p \rVert < \varepsilon$이다. $0 \le T$이면 $T$ 이상이고 $K$보다 큰 $t$가 있으므로 $p \in \omega_f(x)$이다. $y \in \omega_f(x)$이면 $K < t$, $0 \le t$이고 $\lVert \varphi_x(t) - y \rVert < \varepsilon$인 $t$가 있으므로 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (3)에 의해 $\lVert y - p \rVert < 2\varepsilon$이다. $\varepsilon$은 아무 양수나 되므로 $y = p$이다. 따라서 $\omega_f(x) = \{p\}$이고, (3)과 불변 (5)의 (ii)에 의해 $p$는 평형점이다.

**(6)** $T_1$이 $\varphi_x$의 주기이고 $M$이 $x$의 궤도라 하자. 궤도 (5)의 (ii)에 의해 $M$은 콤팩트이므로 [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (3)과 내부와 폐포의 (3)에 의해 $\overline{M} = M$이고, (1)의 (ii)에 의해 $\omega_f(x) \subseteq M$이다. 거꾸로 $s$가 실수이고 $y = \varphi_x(s)$라 하자. $0 \le T$이면 아르키메데스 성질의 (2)에 의해 $T - s < mT_1$인 자연수 $m$이 있고, 궤도 (2)의 (i)을 $m$번 쓰면 $\varphi_x(s + mT_1) = y$이다. $T \le s + mT_1$이므로 $y \in \omega_f(x)$이다. $x$가 평형점이면 궤도 (3)의 (i)에 의해 모든 양수가 주기이고 궤도는 $\{x\}$이다.

**(7)** $y \in \omega_f(x) \cap O$이고 $\varepsilon$이 양수라 하자. $V$가 $y$에서 연속이므로 양수 $\delta$가 있어 $z \in O$, $\lVert z - y \rVert < \delta$이면 $|V(z) - V(y)| < \varepsilon$이다. 또 실수 $K$가 있어 $T_0 \le t$, $K < t$이면 $|V(\varphi_x(t)) - \ell| < \varepsilon$이다. $T_0 \le t$, $K < t$이고 $\lVert \varphi_x(t) - y \rVert < \delta$인 $t$가 있으므로 $|V(y) - \ell| < 2\varepsilon$이다. $\varepsilon$은 아무 양수나 되므로 $V(y) = \ell$이다.
:::

## 예시와 반례

:::example[직선 위의 두 방정식]
$n = 1$, $U = \mathbb{R}^1$이라 합시다. $f(x) = -x$이면 $\varphi_x(t) = \exp(-t)x$는 $t$가 $\infty$로 갈 때 $0$으로 수렴하므로 모든 $x$에서 $\omega_f(x) = \{0\}$입니다. $f(x) = x$이면 $\varphi_x(t) = \exp(t)x$이고, $x \ne 0$이면 $\lVert \varphi_x(t) \rVert$가 끝없이 커집니다. 점 $y$를 정하면 어느 시각 뒤로는 $\lVert \varphi_x(t) \rVert > \lVert y \rVert + 1$이어서 해가 $y$에서 거리 $1$ 안으로 오지 않습니다. 그래서 $\omega_f(x) = \emptyset$입니다. $x = 0$이면 $\omega_f(0) = \{0\}$입니다.
:::

:::example[원을 도는 해]
$f(x) = (-x_2, x_1)$인 $\mathbb{R}^2$의 방정식에서 해는 원점이 중심인 원을 돕니다([[flow-examples|흐름의 예]]의 (5)). $x \ne 0$이면 $2\pi$가 $\varphi_x$의 주기이므로 (6)에 의해 $\omega_f(x)$는 $x$의 궤도, 곧 $x$를 지나는 원 전체입니다. 해는 한 점으로 수렴하지 않지만 ω-극한집합은 공집합이 아닙니다.
:::

:::counterexample[극한이 열린집합 밖에 있는 해]
$n = 1$이고 $U = \{x \in \mathbb{R}^1 : 0 < x_1\}$, $f(x) = -x$라 합시다. $x \in U$이면 $\varphi_x(t) = \exp(-t)x$는 모든 시각에서 $U$ 안에 있습니다. 이 값은 $\mathbb{R}^1$에서 $0$에 다가가지만 $0 \notin U$입니다. $y \in U$이면 $\exp(-t)x_1 < \tfrac{1}{2}y_1$이 되는 시각 뒤로는 해가 $y$에서 거리 $\tfrac{1}{2}y_1$ 안으로 오지 않으므로 $\omega_f(x) = \emptyset$입니다. 정의에서 $y$를 $U$의 점으로 제한했기 때문입니다. $0$까지 넣으면 방정식이 정해지지 않은 점이 들어와 (3)을 말할 수 없습니다.
:::

## 확인 질문

:::check[정의에서 "$0 \le T$인 모든 실수 $T$에 대하여"를 빼고 "모든 양수 $\varepsilon$에 대하여 $0 \le t$이고 $\lVert \varphi_x(t) - y \rVert < \varepsilon$인 $t$가 있다"로만 하면 어떤 집합이 되는가?]
$x$의 앞쪽 궤도 $E_0$의 폐포와 $U$의 교집합이 됩니다. 앞쪽 궤도의 점은 모두 들어가므로 처음 점 $x$도 늘 들어갑니다. $f(x) = -x$이고 $x \ne 0$이면 이 집합은 $x$와 $0$을 잇는 선분 전체이지만 $\omega_f(x)$는 $\{0\}$입니다. 한 번만 지나간 곳을 빼는 것이 $T$의 몫입니다.
:::

:::check[$\omega_f(x)$에 평형점이 아닌 점 $y$가 있으면 $\varphi_x$는 $U$의 점으로 수렴할 수 있는가? $\omega_f(x)$의 원소는 적어도 몇 개인가?]
수렴할 수 없습니다. $U$의 점 $p$로 수렴한다면 (5)에 의해 $\omega_f(x) = \{p\}$이고 $p$가 평형점이므로 $y = p$가 되어 모순입니다. 또 (3)에 의해 $\omega_f(x)$는 $y$의 궤도를 포함합니다. $y$가 평형점이 아니므로 $\varphi_y$는 상수가 아닌 연속인 곡선이고, 그 궤도는 서로 다른 두 점을 갖는 연결집합입니다. 유한집합에 점이 둘 이상 있으면 한 점과 나머지로 갈라져 연결이 아니므로, 궤도도 $\omega_f(x)$도 무한집합입니다.
:::
