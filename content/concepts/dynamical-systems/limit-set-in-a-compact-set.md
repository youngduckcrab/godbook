---
title: 콤팩트 집합에 머무는 해의 ω-극한집합
title_en: The Omega-Limit Set of a Solution That Stays in a Compact Set
aliases: [콤팩트 집합 안의 극한집합, 극한집합의 연결성, limit set in a compact set, nonempty compact connected omega-limit set, distance to the omega-limit set]
kind: theorem
field: dynamical-systems
msc: ["37C10", "37B20"]
level: undergrad
proof: full
summary: "어느 시각부터 정의역의 콤팩트 부분집합 안에 머무는 해는 뒤의 모든 시각에서 있고, 그 ω-극한집합은 공집합이 아닌 콤팩트 연결집합이며, 해와 ω-극한집합 사이의 거리는 0 으로 간다. ω-극한집합이 유한집합이면 해는 한 평형점으로 수렴한다."
requires: [set, subset, set-operations, function, finite-set, real-number-arithmetic, real-order-axioms, order-properties-of-reals, archimedean-property, absolute-value, interval, limit-at-infinity, real-function-space, norm-in-inner-product-space, open-set-in-metric-space, metric-space-is-hausdorff, closed-set, interior-and-closure, compact-space, closed-subset-of-compact, compact-metric-closed-and-bounded, cantor-intersection-theorem, distance-to-a-set, connected-space, connected-subsets-of-reals, continuous-image-of-connected, heine-borel-in-rn, curves-and-mean-value-inequality, equilibrium-and-stability, flow-of-an-autonomous-system, flow-examples, omega-limit-set]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.3절 Orbits and invariant sets, Lemma 6.3 (p.193), Lemma 6.6, 식 (6.18), Lemma 6.7 과 두 증명 (p.194), 식 (6.19)–(6.22)의 예 (pp.194–195), Problem 6.11 (p.196)"
    checked: original
    note: "출처 Lemma 6.6 은 앞쪽 궤도가 콤팩트 집합 C 에 들면 ω₊(x) 가 공집합이 아니고 콤팩트이며 연결이라는 것이고((2), (4)), Lemma 6.7 은 같은 가정에서 d(Φ(t, x), ω₊(x)) → 0 이라는 것이다((3)의 (ii)). 이 항목은 어느 시각부터 콤팩트 집합에 머물면 되는 꼴로 진술한다. 출처의 증명은 시각의 수열을 고르고 수렴하는 부분수열을 뽑는다. 이 항목은 닫힌집합의 감소열의 교집합을 쓰고, 연결은 두 조각까지의 거리를 비교해 만든 서로소인 두 열린집합으로 보인다. 출처 pp.194–195 의 예는 해가 ℝ 전체에서 있지만 콤팩트 집합에 머물지 않는 평면의 방정식으로, 첫째 좌표가 −π/2 와 π/2 사이이고 원점이 아닌 점에서 ω₊(x) 가 두 직선 {±π/2} × ℝ 이라고 적는다. 출처 Problem 6.11 은 집합까지의 거리가 1-립시츠임을 묻는다."
  - ref: mathlib4-dynamics
    loc: "eventually_closure_subset_of_isCompact_absorbing_of_isOpen_of_omegaLimit_subset', Dynamics/OmegaLimit.lean:209–212; nonempty_omegaLimit_of_isCompact_absorbing, Dynamics/OmegaLimit.lean:274–275"
    checked: original
    note: "앞의 정리는 늦은 시각의 상의 폐포가 콤팩트 집합에 들고 ω-limit 가 열린집합 n 에 들면 어떤 늦은 시각들의 상의 폐포가 n 에 든다는 것이고((3)의 (i)), 뒤의 정리는 같은 콤팩트 가정에서 ω-limit 가 공집합이 아니라는 것이다((2))."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이며, $f : U \to \mathbb{R}^n$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$과 평형점, "$\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다"는 말은 그 항목의 것이고, $\omega_f(x)$는 [[omega-limit-set|ω-극한집합]]의 것이다. 콤팩트 부분집합은 [[compact-space]], 연결 부분집합은 [[connected-space|연결공간]]의 것이며, $A \ne \emptyset$일 때 $\operatorname{dist}(z, A)$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다.

$K$가 $U$의 콤팩트 부분집합이고 $x \in U$, $t_1 \in I_x$, $0 \le t_1$이며, $t_1 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in K$라 하자. 그러면 다음이 성립한다.

1. (모든 시각) $0 \le t$인 모든 실수 $t$가 $I_x$에 든다. 따라서 $\omega_f(x)$가 정의된다.
2. (공집합이 아닌 콤팩트 집합) $\omega_f(x)$는 공집합이 아니고 $\omega_f(x) \subseteq K$이며, $\omega_f(x)$는 $\mathbb{R}^n$의 콤팩트 부분집합이다.
3. (해는 ω-극한집합에 다가간다)
   - (i) $O$가 $\mathbb{R}^n$의 열린집합이고 $\omega_f(x) \subseteq O$이면, $0 \le T$인 실수 $T$가 있어 $T \le t$인 모든 실수 $t$에서 $\varphi_x(t) \in O$이다.
   - (ii) 모든 양수 $\varepsilon$에 대하여 $0 \le T$인 실수 $T$가 있어 $T \le t$인 모든 실수 $t$에서 $\operatorname{dist}(\varphi_x(t), \omega_f(x)) < \varepsilon$이다.
4. (연결) $\omega_f(x)$는 $\mathbb{R}^n$의 연결 부분집합이다.
5. (한 점일 때) $p \in U$이고 $\omega_f(x) = \{p\}$이면 $p$는 평형점이고, $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다.
6. (유한집합일 때) $\omega_f(x)$가 [[finite-set|유한집합]]이면 $\omega_f(x) = \{p\}$인 평형점 $p$가 있고, $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다.
:::

:::english
$n$ is a natural number, $U$ is an open subset of $\mathbb{R}^n$, and $f : U \to \mathbb{R}^n$ satisfies the assumption of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^n$, equilibrium points, and the phrase "$\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$" are those of that entry, and $\omega_f(x)$ is that of the entry on the ω-limit set. Compact subsets are those of the entry on compact spaces, connected subsets are those of the entry on connected spaces, and for $A \ne \emptyset$, $\operatorname{dist}(z, A)$ is that of the entry on the distance from a point to a set.

Let $K$ be a compact subset of $U$, let $x \in U$, $t_1 \in I_x$ and $0 \le t_1$, and suppose that $\varphi_x(t) \in K$ for all $t \in I_x$ with $t_1 \le t$. Then the following hold.

1. (All times) Every real number $t$ with $0 \le t$ belongs to $I_x$. Hence $\omega_f(x)$ is defined.
2. (A nonempty compact set) $\omega_f(x)$ is not empty, $\omega_f(x) \subseteq K$, and $\omega_f(x)$ is a compact subset of $\mathbb{R}^n$.
3. (The solution approaches the ω-limit set)
   - (i) If $O$ is an open subset of $\mathbb{R}^n$ with $\omega_f(x) \subseteq O$, then there is a real number $T$ with $0 \le T$ such that $\varphi_x(t) \in O$ for all real $t$ with $T \le t$.
   - (ii) For every positive $\varepsilon$ there is a real number $T$ with $0 \le T$ such that $\operatorname{dist}(\varphi_x(t), \omega_f(x)) < \varepsilon$ for all real $t$ with $T \le t$.
4. (Connectedness) $\omega_f(x)$ is a connected subset of $\mathbb{R}^n$.
5. (When it is one point) If $p \in U$ and $\omega_f(x) = \{p\}$, then $p$ is an equilibrium point and $\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$.
6. (When it is a finite set) If $\omega_f(x)$ is a finite set, then there is an equilibrium point $p$ with $\omega_f(x) = \{p\}$, and $\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$.
:::

## 직관

콤팩트 집합 안에 갇힌 해는 달아날 곳이 없습니다. 끝없이 움직이면서도 갇혀 있으므로 어딘가에는 끝없이 되찾아와야 합니다. 이것이 (2)의 "공집합이 아니다"입니다.

(3)은 정의보다 강한 말입니다. 정의는 $\omega_f(x)$의 점마다 해가 그 옆에 되풀이해서 온다는 것뿐이고, 그 사이에 해가 먼 곳에 다녀오는 것을 막지 않습니다. 콤팩트 집합 안에서는 그럴 수 없습니다. $\omega_f(x)$에서 떨어진 곳에 끝없이 다녀온다면, 그 떨어진 곳에도 끝없이 되찾아오는 점이 생기고 그 점은 $\omega_f(x)$에 들어야 하기 때문입니다.

(4)는 해가 이어진 곡선이라는 데서 나옵니다. $\omega_f(x)$가 떨어진 두 덩어리라면 해는 두 덩어리 사이를 끝없이 오가야 합니다. 그런데 (3)에 의해 늦은 시각의 해는 두 덩어리의 바로 옆에만 있을 수 있고, 두 덩어리의 옆은 서로 떨어져 있으므로 건너갈 길이 없습니다. (6)은 이것의 쓸모를 보여 줍니다. 해가 다가갈 수 있는 곳이 유한 개의 점뿐이라는 것만 알면, 해는 그 가운데 하나로 수렴합니다.

## 증명

:::idea
"끝없이 되찾아오는 점"은 $\varphi_x(t)$, $t_1 + m \le t$인 부분의 폐포를 $m = 1, 2, 3, \dots$에 대하여 모두 교집합한 것이다. 콤팩트 집합 안에서 공집합이 아닌 닫힌집합의 감소열은 공통 원소를 갖는다. 이것을 폐포 자체에 쓰면 (2), 폐포에서 $O$를 뺀 것에 쓰면 (3)이 나온다. (4)는 (3)과, 구간의 연속인 상이 연결이라는 것으로 얻는다.
:::

:::hint
(3)의 (i)에서 그런 $T$가 없다고 하자. $E_T$의 폐포에서 $O$를 뺀 집합은 모든 $T$에서 공집합이 아니다.
:::

:::hint
(4)에서 $\omega_f(x)$가 공집합이 아닌 두 콤팩트 집합 $A$, $B$로 나뉜다고 하자. $B$보다 $A$에 더 가까운 점 전체와, $A$보다 $B$에 더 가까운 점 전체는 서로소인 두 열린집합이다.
:::

:::hint
(6)은 유한집합이 연결이려면 점이 몇 개일 수 있는지를 묻는 것이다.
:::

:::proof
"극한 (n)"은 [[omega-limit-set|ω-극한집합]]의 번호이고, $E_T = \{\varphi_x(t) : T \le t\}$는 그 항목의 것이다.

**(1)** [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (7)의 (i)이다.

아래에서 자연수 $m$에 대하여 $D_m = \overline{E_{t_1 + m}}$이라 하자($\mathbb{R}^n$에서의 폐포). $E_{t_1 + m} \subseteq K$이고 $K$는 [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (3)에 의해 $\mathbb{R}^n$에서 닫힌집합이므로 [[interior-and-closure|내부와 폐포]]의 (2)에 의해 $D_m \subseteq K$이다. $E_{t_1 + m + 1} \subseteq E_{t_1 + m}$이므로 $D_{m+1} \subseteq D_m$이다.

*(가) 모든 자연수 $m$에서 $y \in D_m$이면 $y \in \omega_f(x)$이다.* $y \in K \subseteq U$이다. $0 \le T$이면 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $T \le t_1 + m$인 자연수 $m$이 있고, $y \in D_m \subseteq \overline{E_T}$이다. 극한 (1)의 (i)에 의해 $y \in \omega_f(x)$이다.

**(2)** $D_m$은 닫힌집합이고 $K$에 포함되므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 콤팩트이며, 공집합이 아니다. [[cantor-intersection-theorem|칸토어 교집합 정리]]의 (3)에 의해 모든 $D_m$에 드는 점이 있고, (가)에 의해 그 점은 $\omega_f(x)$의 원소이다. 극한 (1)의 (ii)를 $M = K$, $T = t_1$에 쓰면 $\omega_f(x) \subseteq \overline{K} = K$이다. 극한 (1)의 (i)에 의해 $\omega_f(x) = U \cap F$인 닫힌집합 $F$가 있고, $\omega_f(x) \subseteq K \subseteq U$이므로 $\omega_f(x) = K \cap F$이다. 따라서 $\omega_f(x)$는 콤팩트이다.

**(3)의 (i)** 그런 $T$가 없다고 하자. 그러면 $0 \le T$인 모든 $T$에서 $T \le t$이고 $\varphi_x(t) \notin O$인 $t$가 있으므로, 모든 자연수 $m$에서 $D_m - O$는 공집합이 아니다. $D_m - O = D_m \cap (\mathbb{R}^n - O)$는 콤팩트 집합과 닫힌집합의 교집합이므로 콤팩트이고, $D_{m+1} - O \subseteq D_m - O$이다. 칸토어 교집합 정리의 (3)에 의해 모든 $D_m - O$에 드는 점 $y$가 있다. (가)에 의해 $y \in \omega_f(x) \subseteq O$인데 $y \notin O$이므로 모순이다.

**(3)의 (ii)** $O = \{z \in \mathbb{R}^n : \operatorname{dist}(z, \omega_f(x)) < \varepsilon\}$이라 하자. $z \in O$이고 $r = \varepsilon - \operatorname{dist}(z, \omega_f(x))$이면, [[distance-to-a-set|점과 집합 사이의 거리]]의 (3)에 의해 $\lVert z' - z \rVert < r$인 모든 $z'$이 $O$에 든다. 따라서 $O$는 [[open-set-in-metric-space|열린집합]]이고, 같은 항목의 (1)에 의해 $\omega_f(x) \subseteq O$이다. (i)을 쓴다.

**(4)** $\omega_f(x)$가 연결이 아니라고 하자. [[connected-space|연결공간]]의 (2)에 의해 $\mathbb{R}^n$의 열린집합 $G$, $H$가 있어 $\omega_f(x) \subseteq G \cup H$이고, $A = \omega_f(x) \cap G$와 $B = \omega_f(x) \cap H$는 공집합이 아니며 서로소이다. $A = \omega_f(x) - H$이고 $B = \omega_f(x) - G$이며 $\omega_f(x)$가 닫힌집합이므로 $A$와 $B$는 닫힌집합이다.
$$
\begin{aligned}
O_A &= \{z \in \mathbb{R}^n : \\
&\qquad \operatorname{dist}(z, A) < \operatorname{dist}(z, B)\}, \\
O_B &= \{z \in \mathbb{R}^n : \\
&\qquad \operatorname{dist}(z, B) < \operatorname{dist}(z, A)\}
\end{aligned}
$$
라 하자. 두 집합은 서로소이다. $z \in O_A$이고 $r = \tfrac{1}{2}(\operatorname{dist}(z, B) - \operatorname{dist}(z, A))$이면, 거리의 (3)에 의해 $\lVert z' - z \rVert < r$인 $z'$에서
$$
\begin{aligned}
\operatorname{dist}(z', A) &< \operatorname{dist}(z, A) + r \\
&= \operatorname{dist}(z, B) - r \\
&< \operatorname{dist}(z', B)
\end{aligned}
$$
이므로 $O_A$는 열린집합이고, 같은 까닭으로 $O_B$도 그렇다. $a \in A$이면 $a \notin B$이고 $B$가 닫힌집합이므로 거리의 (1)과 (5)에 의해 $\operatorname{dist}(a, A) = 0 < \operatorname{dist}(a, B)$이다. 곧 $A \subseteq O_A$이고, 마찬가지로 $B \subseteq O_B$이다.

$\omega_f(x) = A \cup B \subseteq O_A \cup O_B$이므로 (3)의 (i)에 의해 $E_T \subseteq O_A \cup O_B$인 $T$가 있다. $E_T$는 구간 $\{t \in \mathbb{R} : T \le t\}$의 연속함수 $\varphi_x$에 의한 상이므로 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)와 [[continuous-image-of-connected|연결공간의 연속 상]]의 (1)에 의해 연결이다($\varphi_x$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (2)에 의해 연속이다). 연결공간의 (4)의 (i)에 의해 $E_T \subseteq O_A$이거나 $E_T \subseteq O_B$이다. $E_T \subseteq O_A$라 하고 $b \in B$를 하나 잡자. $O_B$는 $b$를 품는 열린집합이므로 양수 $\varepsilon$이 있어 $b$에서 거리가 $\varepsilon$보다 작은 점은 모두 $O_B$에 든다. $b \in \omega_f(x)$이므로 $T \le t$이고 $\lVert \varphi_x(t) - b \rVert < \varepsilon$인 $t$가 있고, $\varphi_x(t) \in O_A \cap O_B = \emptyset$이 되어 모순이다. $E_T \subseteq O_B$일 때는 $A$의 점을 써서 같은 모순을 얻는다.

**(5)** 거리의 (1)에 의해 $\operatorname{dist}(z, \{p\}) = \lVert z - p \rVert$이므로 (3)의 (ii)는 모든 양수 $\varepsilon$에 대하여 충분히 큰 $t$에서 $\lVert \varphi_x(t) - p \rVert < \varepsilon$이라는 말이다. (1)에 의해 $I_x$는 위로 유계가 아니므로 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다. 극한 (5)에 의해 $p$는 평형점이다.

**(6)** (2)에 의해 $p \in \omega_f(x)$가 있다. $\omega_f(x) \ne \{p\}$이면 $\{p\}$와 $\omega_f(x) - \{p\}$는 공집합이 아닌 유한집합이고, [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (2)에 의해 둘 다 $\mathbb{R}^n$에서 닫힌집합이다. $G = \mathbb{R}^n - (\omega_f(x) - \{p\})$와 $H = \mathbb{R}^n - \{p\}$는 열린집합이고 $\omega_f(x) \cap G = \{p\}$, $\omega_f(x) \cap H = \omega_f(x) - \{p\}$이므로, 연결공간의 (2)에 의해 $\omega_f(x)$는 연결이 아니다. 이것은 (4)와 어긋난다. 따라서 $\omega_f(x) = \{p\}$이고 (5)를 쓴다.
:::

## 예시와 반례

:::example[유계인 해]
$U = \mathbb{R}^n$이고, $0 \le t$인 모든 $t \in I_x$에서 $\lVert \varphi_x(t) \rVert \le r$인 양수 $r$이 있다고 합시다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $K = \{z \in \mathbb{R}^n : \lVert z \rVert \le r\}$은 콤팩트이므로 $t_1 = 0$으로 이 정리를 쓸 수 있습니다. 정의역이 $\mathbb{R}^n$ 전체이면 콤팩트 집합에 머문다는 가정은 해가 어느 시각부터 유계라는 말과 같습니다.
:::

:::example[콤팩트 집합에 머무는 두 해의 극한집합]
$f(x) = (-x_2, x_1)$이면 $x \ne 0$의 ω-극한집합은 $x$를 지나는 원이고, 공집합이 아닌 콤팩트 연결집합입니다([[omega-limit-set|ω-극한집합]]의 (6)). 이 해는 언제나 ω-극한집합 위에 있어서 (3)의 (ii)의 거리는 늘 $0$이지만, 해는 어느 점으로도 수렴하지 않습니다. $n = 1$이고 $y' = -y^3$이면 [[flow-examples|흐름의 예]]의 (2)에 의해 $y_0 \ne 0$일 때 $|u_{y_0}(t)| < 1/\sqrt{2t}$($0 < t$)이므로 해는 $0$으로 수렴하고 ω-극한집합은 $\{0\}$입니다.
:::

:::counterexample[유계이지만 콤팩트 집합에 머물지 않는 해]
$n = 1$이고 $U = \{x \in \mathbb{R}^1 : x_1 \ne 0\}$, $f(x) = -x$라 합시다. $x = e_1$에서 출발한 해 $\varphi_x(t) = \exp(-t)e_1$은 $0 \le t$에서 유계입니다. 그러나 $U$ 안에는 되찾아오는 점이 없어 $\omega_f(x) = \emptyset$입니다. (2)가 성립하지 않는 까닭은 이 해가 $U$의 콤팩트 부분집합에 머물지 않기 때문입니다. $U$의 콤팩트 부분집합 $K$는 $\mathbb{R}^1$에서 닫힌집합이고 $0 \notin K$이므로 $0$ 가까이의 점을 갖지 않는데, 해는 $0$에 얼마든지 가까이 갑니다.
:::

## 확인 질문

:::check[이 정리의 가정에서 해가 $K$에 들어가는 시각 $t_1$이 아주 크더라도 결론이 같은 까닭은 무엇인가?]
$\omega_f(x)$는 늦은 시각의 해만으로 정해지기 때문입니다. $y = \varphi_x(t_1)$로 바꾸면 $y$에서 출발한 해는 시각 $0$부터 $K$ 안에 있고, [[omega-limit-set|ω-극한집합]]의 (4)에 의해 $\omega_f(y) = \omega_f(x)$입니다.
:::

:::check[이 정리의 가정이 성립하고 $K$ 안의 평형점이 유한 개이며 $\omega_f(x)$의 점이 모두 평형점이면 해는 수렴하는가?]
수렴합니다. $\omega_f(x)$는 (2)에 의해 $K$에 포함되고 그 점이 모두 평형점이므로 유한집합입니다. (6)에 의해 해는 그 가운데 한 평형점으로 수렴합니다. 어느 평형점인지는 $x$에 따라 다를 수 있습니다.
:::
