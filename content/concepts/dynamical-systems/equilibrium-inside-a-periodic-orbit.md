---
title: 주기해의 궤도 안쪽의 평형점
title_en: Equilibrium Points inside the Orbit of a Periodic Solution
aliases: [주기 궤도 안의 평형점, 앞쪽 불변집합 안의 평형점, 고정점 정리로 얻는 평형점, equilibrium inside a periodic orbit, fixed point inside a closed orbit, equilibrium in a forward invariant disc]
kind: theorem
field: dynamical-systems
msc: ["37E35", "34C25", "54H25"]
level: undergrad
proof: full
summary: "주기해의 궤도의 안쪽이 정의역에 들면 그 안쪽에 평형점이 있다. 자신으로 가는 연속함수가 늘 고정점을 갖는 콤팩트 집합이 앞쪽 불변이면 그 집합에 평형점이 있다는 것을 먼저 보이고, 곡선과 그 안쪽을 합친 집합에 쓴다. 따라서 정의역이 단일연결이고 평형점이 없으면 주기해가 없고, 콤팩트 집합에 머무는 해도 없다."
requires: [set, subset, set-operations, function, order-properties-of-reals, archimedean-property, interval, real-function-space, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, euclidean-metric-on-rn, open-set-in-metric-space, closed-set, closed-subset-of-compact, compact-space, continuous-map, contraction-mapping, convex-set, brouwer-for-compact-convex-sets, cantor-intersection-theorem, cosine-and-sine, zero-derivative-on-a-region, simply-connected-space, plane-and-complex-plane, simple-closed-curve, jordan-curve-theorem, inside-of-a-simple-closed-curve, consequences-of-schoenflies, continuously-differentiable-map, continuously-differentiable-maps-are-locally-lipschitz, equilibrium-and-stability, flow-of-an-autonomous-system, flow-examples, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, poincare-bendixson-theorem, trapping-region]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.3절 Orbits and invariant sets, Lemma 6.8 (pp.195–196); 7.3절 The Poincaré–Bendixson theorem, Lemma 7.17 (p.226)"
    checked: original
    note: "출처 Lemma 7.17 은 모든 주기 궤도의 안쪽에 평형점이 있다는 것이다((3)). 출처의 증명은 안쪽에 궤도를 붙인 집합이 닫힌 원판과 위상동형이고 불변이라는 것에 Lemma 6.8 을 쓴다. 위상동형은 리만 사상 정리와 카라테오도리의 정리에서 가져온다. 이 항목은 안쪽이 정의역 U 에 포함된다는 가정을 적는다. U = ℝ² − {0} 이면 반례 '원점을 뺀 평면의 회전'처럼 안쪽에 평형점이 없을 수 있다. 출처 Lemma 6.8 의 뒷부분은 닫힌 원판과 위상동형인 콤팩트 불변집합에 평형점이 있다는 것이다((1), (2)). 출처의 증명은 0 으로 가는 시각의 열 T_j 마다 고정점 x_j 를 고르고 수렴하는 부분수열로 넘어간다. 이 항목은 시각을 1/2^k 로 두어, 고정점 전체의 집합이 k 를 따라 줄어드는 콤팩트 집합의 열이 되게 하고 그 교집합의 점을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수, $U$는 $\mathbb{R}^n$의 열린집합이고 $f : U \to \mathbb{R}^n$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$과 평형점은 그 항목의 것이고, 주기해는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]], 앞쪽 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 것이다. 함수 $k : K \to K$의 고정점은 [[contraction-mapping|축소 사상과 고정점]]에서와 같이 $k(x) = x$인 $x \in K$이다. $\mathbb{R}^2$의 단순 닫힌 곡선 $\mathcal{J}$는 [[simple-closed-curve|단순 닫힌 곡선]]의 (5), 그 안쪽 $\operatorname{ins}(\mathcal{J})$는 [[jordan-curve-theorem|조르당 곡선 정리]]의 (7)의 것이고, "주기해의 궤도"는 [[poincare-bendixson-theorem|푸앵카레–벤딕손 정리]]의 것이다. 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 단일연결은 [[simply-connected-space|단일연결 공간]], $\varpi : \mathbb{R}^2 \to \mathbb{C}$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이다. 다음이 성립한다.

1. (고정점에서 평형점으로) $K$가 $U$의 콤팩트 부분집합이고 앞쪽 불변이며, 모든 연속함수 $K \to K$가 고정점을 갖는다고 하자. 그러면 $K$에 평형점이 있다.
2. (앞쪽 불변인 원판 모양의 집합) $K$가 $U$의 부분집합이고 앞쪽 불변이라 하자. $K$가 다음 둘 가운데 하나이면 $K$에 평형점이 있다.
   - (i) $K$는 공집합이 아니고 콤팩트이며 [[convex-set|볼록]]하다.
   - (ii) $n = 2$이고 $K = \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$인 $\mathbb{R}^2$의 단순 닫힌 곡선 $\mathcal{J}$가 있다.
3. (주기해의 궤도의 안쪽) $n = 2$이고 $O$가 $\operatorname{ins}(O) \subseteq U$인 주기해의 궤도이면 $\operatorname{ins}(O)$에 평형점이 있다.
4. (단일연결 영역) $n = 2$이고 $\varpi(U)$가 단일연결 영역이라 하자.
   - (i) $O$가 주기해의 궤도이면 $\operatorname{ins}(O) \subseteq U$이고 $\operatorname{ins}(O)$에 평형점이 있다. 따라서 $U$에 평형점이 없으면 주기해도 없다.
   - (ii) $U$에 평형점이 없으면, $U$의 콤팩트 부분집합 $K$와 $x \in U$ 가운데 $0 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in K$인 것은 없다.
:::

:::english
Let $n$ be a natural number, let $U$ be an open subset of $\mathbb{R}^n$ and let $f : U \to \mathbb{R}^n$ satisfy the assumption of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^n$ and equilibrium points are those of that entry, periodic solutions are those of the entry on orbits, and forward invariance is that of the entry on invariant sets. As in the entry on contractions and fixed points, a fixed point of a function $k : K \to K$ is an $x \in K$ with $k(x) = x$. A simple closed curve $\mathcal{J}$ in $\mathbb{R}^2$ is that of part (5) of the entry on simple closed curves, its inside $\operatorname{ins}(\mathcal{J})$ is that of part (7) of the Jordan curve theorem, and "the orbit of a periodic solution" is that of the Poincaré–Bendixson theorem. Regions, simple connectedness and $\varpi : \mathbb{R}^2 \to \mathbb{C}$ are those of the entries on regions, on simply connected spaces and on $\mathbb{R}^2$ and $\mathbb{C}$. The following hold.

1. (From fixed points to equilibrium points) Let $K$ be a compact subset of $U$ that is forward invariant, and suppose that every continuous function $K \to K$ has a fixed point. Then $K$ contains an equilibrium point.
2. (Forward invariant sets shaped like a disc) Let $K$ be a subset of $U$ that is forward invariant. If $K$ is one of the following two, then $K$ contains an equilibrium point.
   - (i) $K$ is nonempty, compact and convex.
   - (ii) $n = 2$ and there is a simple closed curve $\mathcal{J}$ in $\mathbb{R}^2$ with $K = \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$.
3. (The inside of the orbit of a periodic solution) If $n = 2$ and $O$ is the orbit of a periodic solution with $\operatorname{ins}(O) \subseteq U$, then $\operatorname{ins}(O)$ contains an equilibrium point.
4. (Simply connected regions) Let $n = 2$ and let $\varpi(U)$ be a simply connected region.
   - (i) If $O$ is the orbit of a periodic solution, then $\operatorname{ins}(O) \subseteq U$ and $\operatorname{ins}(O)$ contains an equilibrium point. Hence, if $U$ contains no equilibrium point, then there is no periodic solution either.
   - (ii) If $U$ contains no equilibrium point, then there are no compact subset $K$ of $U$ and $x \in U$ such that $\varphi_x(t) \in K$ for all $t \in I_x$ with $0 \le t$.
:::

## 직관

해가 닫힌 곡선을 따라 돌고 있다면, 그 안쪽에 갇힌 해들은 어떻게 움직일까요? 해는 서로 건너지 못하므로 안쪽의 해는 언제까지나 안쪽에 있습니다. 이 항목은 그 안에 전혀 움직이지 않는 점이 적어도 하나 있다고 말합니다.

까닭은 고정점 정리입니다. 시각 $s$를 하나 정하고, 안쪽의 점마다 $s$만큼 시간이 지난 뒤의 자리를 대응시킵시다. 이것은 원판 모양의 집합에서 자신으로 가는 연속함수이므로 제자리로 돌아오는 점이 있습니다. 다만 이 점은 시각 $s$에 돌아올 뿐이고, 그 사이에 한 바퀴 돌고 왔을 수도 있습니다. 그래서 $s$를 $\tfrac{1}{2}, \tfrac{1}{4}, \tfrac{1}{8}, \dots$로 줄여 갑니다. $\tfrac{1}{4}$ 만에 돌아오는 점은 $\tfrac{1}{2}$ 만에도 돌아오므로, 돌아오는 점의 집합은 점점 줄어들면서 겹쳐 있습니다. 모든 집합에 함께 드는 점은 아무리 짧은 시간에도 제자리로 돌아오는 점입니다. 한 바퀴 도는 데에는 정해진 시간이 걸리므로 그런 점은 멈춰 있을 수밖에 없습니다.

(4)는 이것을 거꾸로 읽은 것입니다. 구멍이 없는 평면의 영역에 평형점이 없으면 해는 어디에서도 돌지 못하고, 어떤 콤팩트 집합에도 계속 머물지 못합니다. 평형점은 $f(x) = 0$을 풀면 찾을 수 있으므로, 이것은 주기해가 없다는 것을 보이는 한 방법입니다.

## 증명

:::idea
시각 $2^{-k}$에 제자리로 돌아오는 $K$의 점 전체의 집합은 공집합이 아닌 콤팩트 집합이고 $k$를 따라 줄어든다. 칸토어 교집합 정리로 얻는 공통의 점은 모든 $2^{-k}$을 주기로 가지므로 주기해일 수 없다.
:::

:::hint
$\varphi_x(s) = x$이면 $\varphi_x(2s)$는 무엇인가?
:::

:::hint
주기해에는 가장 작은 주기가 있다. $2^{-k}$이 모두 주기이면 어떻게 되는가?
:::

:::hint
(4)의 (ii)에서 $K$에 머무는 해가 있다면 푸앵카레–벤딕손 정리는 그 ω-극한집합에 대하여 무엇을 말하는가?
:::

:::proof
**(1)** 빈 함수 $\emptyset \to \emptyset$에는 고정점이 없으므로 가정에 의해 $K \ne \emptyset$이다. $K$는 콤팩트이고 앞쪽 불변이므로 $x \in K$이면 $0$ 이상인 모든 실수가 $I_x$에 들고([[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 (4)), $0 \le s$이면 $\varphi_x(s) \in K$이다. 따라서 $0 \le s$인 실수 $s$마다 $x$에서의 값이 $\varphi_x(s)$인 함수 $P_s : K \to K$가 정해지고, [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (4)의 (ii)에 의해 $P_s$는 연속이다.

자연수 $k$에 대하여
$$
A_k = \{x \in K : \varphi_x(2^{-k}) = x\}
$$
라 하자. 이것은 $P_s$($s = 2^{-k}$)의 고정점 전체의 집합이므로 가정에 의해 공집합이 아니다. $x$에서의 값이 $\lVert P_s(x) - x \rVert$인 함수 $K \to \mathbb{R}$는 연속이고 $A_k$는 그 값이 $0$인 점 전체이므로, $A_k$는 $K$에서 닫힌집합이고 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]에 의해 콤팩트이다. $x \in A_{k+1}$이면 $s = 2^{-(k+1)}$에 대하여 $\varphi_x(s) = x$이므로 자율 연립 방정식의 흐름의 (2)에 의해 $\varphi_x(2s) = \varphi_x(s) = x$이고 $x \in A_k$이다. 곧 $A_{k+1} \subseteq A_k$이다. [[cantor-intersection-theorem|칸토어 교집합 정리]]의 (3)에 의해 모든 자연수 $k$에서 $q \in A_k$인 점 $q$가 있다.

모든 $k$에서 $2^{-k}$은 $\varphi_q$의 주기이다. $q$가 평형점이 아니라 하면 $\varphi_q$는 주기해이고, [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (3)의 (ii)에 의해 가장 작은 주기 $T_0 > 0$이 있다. 그런데 $2^{-k} < T_0$인 자연수 $k$가 있으므로 모순이다. 따라서 $q \in K$는 평형점이다.

**(2)** (i)의 $K$에서 연속함수 $K \to K$는 [[brouwer-for-compact-convex-sets|콤팩트 볼록집합의 브라우어 고정점 정리]]의 (1)에 의해 고정점을 갖는다. (ii)의 $K$는 조르당 곡선 정리의 (3)에 의해 콤팩트이고, 연속함수 $K \to K$는 [[consequences-of-schoenflies|쇤플리스 정리의 따름]]의 (2)의 (ii)에 의해 고정점을 갖는다. 두 경우 모두 (1)을 쓴다.

**(3)** 푸앵카레–벤딕손 정리의 (7)에 의해 $O$는 $\mathbb{R}^2$의 단순 닫힌 곡선이고 $K = \operatorname{ins}(O) \cup O$는 $U$의 부분집합이며 불변이다. 따라서 앞쪽 불변이고, (2)의 (ii)에 의해 $K$에 평형점 $q$가 있다. 평형점이 아닌 점에서 출발한 해는 평형점에 닿지 않으므로(해의 궤도와 주기해의 (4)의 (ii)) $q \notin O$이다. 그러므로 $q \in \operatorname{ins}(O)$이다.

**(4)의 (i)** $\varpi(O)$는 $\varpi(U)$에 포함되는 $\mathbb{C}$의 단순 닫힌 곡선이다. [[inside-of-a-simple-closed-curve|안쪽은 원판과 위상동형이다]]의 (4)에 의해 $\operatorname{ins}(\varpi(O)) \subseteq \varpi(U)$이고, 조르당 곡선 정리의 (7)에 의해 $\operatorname{ins}(O) \subseteq U$이다. (3)에 의해 $\operatorname{ins}(O)$에 평형점이 있다.

**(4)의 (ii)** 그런 $K$와 $x$가 있다고 하자. [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (1)과 (2)에 의해 $\omega_f(x)$([[omega-limit-set|ω-극한집합]])가 정의되고 $\omega_f(x) \subseteq K \subseteq U$이다. $U$에 평형점이 없으므로 푸앵카레–벤딕손 정리의 (1)에 의해 $\omega_f(x)$는 주기해의 궤도이다. 이것은 (i)과 어긋난다.
:::

## 예시와 반례

:::example[풀지 않고 얻는 평형점]
$\mathbb{R}^2$에서
$$
\begin{aligned}
f_1(x) &= -x_1 + \tfrac{1}{2}\cos x_2, \\
f_2(x) &= -x_2 + \tfrac{1}{2}\sin x_1
\end{aligned}
$$
이라 합시다. $f$는 연속미분가능하므로 가정을 만족합니다. $\lVert x \rVert = 1$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
&\langle f(x), x \rangle \\
&\; = -1 + \tfrac{1}{2}(x_1\cos x_2 + x_2\sin x_1) \\
&\; \le -1 + \tfrac{\sqrt{2}}{2} < 0
\end{aligned}
$$
입니다. $V(x) = \lVert x \rVert^2$은 $-1$이라는 값을 갖지 않으므로, [[trapping-region|해를 가두는 영역과 주기해]]의 (2)를 $a = -1$, $b = 1$로 쓰면 $K = \{x : \lVert x \rVert \le 1\}$은 앞쪽 불변입니다. $K$는 볼록하고 콤팩트이므로 (2)의 (i)에 의해 평형점이 $K$에 있습니다. 곧 $x_1 = \tfrac{1}{2}\cos x_2$이고 $x_2 = \tfrac{1}{2}\sin x_1$인 점이 단위 원판에 있습니다.
:::

:::counterexample[원점을 뺀 평면의 회전]
$U = \mathbb{R}^2 - \{0\}$에서 $f(x) = Jx$라 합시다. $J$는 [[plane-and-complex-plane|직각 회전]]입니다. $U$에는 평형점이 없지만 [[flow-examples|흐름의 예]]의 (5)에 의해 모든 해가 주기해입니다. 궤도의 안쪽은 $0$을 품으므로 $U$에 포함되지 않습니다. (3)에서 $\operatorname{ins}(O) \subseteq U$라는 가정과 (4)에서 $\varpi(U)$가 단일연결이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[고리 위의 회전]
$\mathbb{R}^2$에서 $f(x) = Jx$라 하고 $K = \{x : 1 \le \lVert x \rVert \le 2\}$라 합시다. $K$는 공집합이 아닌 콤팩트 집합이고 앞쪽 불변이지만 평형점을 품지 않습니다. $x$를 $-x$로 보내는 연속함수 $K \to K$에는 고정점이 없습니다. (1)에서 고정점에 관한 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[주기해의 궤도의 안쪽에 있는 평형점은 언제나 하나인가?]
아닙니다. $a = (\tfrac{1}{2}, 0)$이고 $\mathbb{R}^2$에서 $f(x) = \lVert x - a \rVert^2Jx$라 합시다. 평형점은 $0$과 $a$이고 둘 다 단위원의 안쪽에 있습니다. $\lVert x \rVert = 1$이면 $\tfrac{1}{4} \le \lVert x - a \rVert^2 \le \tfrac{9}{4}$이므로, 단위원 위의 해는 멈추지 않고 한 방향으로 돌아 제자리로 옵니다. 단위원은 안쪽에 평형점을 둘 품는 주기해의 궤도입니다.
:::

:::check[$\mathbb{R}^2$ 위의 방정식에 평형점이 없으면, 유계인 해가 있을 수 있는가?]
$0 \le t$인 $t \in I_x$에서 $\varphi_x(t)$의 값이 모두 어떤 닫힌 원판에 드는 해는 없습니다. 닫힌 원판은 $\mathbb{R}^2$의 콤팩트 부분집합이고 $\varpi(\mathbb{R}^2) = \mathbb{C}$는 단일연결 영역이므로 (4)의 (ii)가 이것을 말해 줍니다. $x' = -f(x)$에 같은 것을 쓰면, $t \le 0$인 쪽에서도 유계인 해는 없습니다.
:::
