---
title: 횡단 선분을 지나는 차례
title_en: Successive Crossings of a Transversal Segment Are Monotone
aliases: [지나는 자리의 단조, 횡단 선분과 조르당 곡선, 되돌아오는 해와 조르당 곡선, monotone crossings, monotonicity lemma, omega-limit set meets a transversal at most once]
kind: theorem
field: dynamical-systems
msc: ["37E35", "34C05"]
level: undergrad
proof: full
summary: "평면의 해가 횡단 선분을 서로 다른 두 자리에서 잇따라 지나면, 그 사이의 해와 두 자리를 잇는 선분이 단순 닫힌 곡선을 이루고, 그 뒤의 해와 그 앞의 해는 이 곡선의 서로 다른 쪽에 갇힌다. 그래서 해가 횡단 선분을 지나는 자리는 시각에 따라 한쪽으로만 움직이고, ω-극한집합은 횡단 선분과 많아야 한 점에서 만난다."
requires: [set, subset, set-operations, function, finite-set, injective-surjective-bijective, real-number-arithmetic, real-order-axioms, order-properties-of-reals, archimedean-property, absolute-value, interval, upper-bound-and-supremum, infimum-exists, maximum-of-finite-set, derivative-and-monotonicity, real-function-space, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, continuity-of-maps-into-rn, open-set-in-metric-space, closed-interval-is-compact, continuous-image-of-compact, compact-metric-closed-and-bounded, interior-and-closure, boundary, distance-to-a-set, connected-space, union-of-connected-sets, convex-set, continuous-path, curves-and-mean-value-inequality, plane-and-complex-plane, arcs-do-not-separate-the-plane, simple-closed-curve, jordan-curve-theorem, winding-number, winding-number-of-a-simple-closed-curve, winding-number-and-ray-crossings, equilibrium-and-stability, flow-of-an-autonomous-system, flow-examples, limit-cycle-example, orbit-of-an-autonomous-system, omega-limit-set, transversal-segment]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "7.3절 The Poincaré–Bendixson theorem, Lemma 7.9 와 그 증명 (p.221), Corollary 7.10 과 그 증명 (p.222)"
    checked: original
    note: "출처 Lemma 7.9 는 평형점이 아닌 점 x₀ 을 품는 횡단 호 Σ 에서, x₀ 의 앞쪽 궤도(또는 뒤쪽 궤도)가 Σ 와 만나는 점을 시각의 차례로 늘어놓은 x_n 이 Σ 의 순서로 단조라는 것이고, Corollary 7.10 은 ω±(x) 가 Σ 와 많아야 한 점에서 만난다는 것이다((3)). 출처의 증명도 x₀ 에서 x₁ 까지의 해와 Σ 의 부분을 이은 조르당 곡선을 쓰고, Σ 의 그 부분에서 화살표가 늘 같은 쪽 성분을 향한다고 적은 뒤, 해가 그 성분에 갇힌다고 한다. 이 항목은 어느 성분인지를 감는 수의 차이로 가르고, x₁ 과 x₂ 가까이의 반원판으로 해가 어느 쪽에서 나오고 들어가는지를 따진다. 단조는 (1)에서 앞의 해와 뒤의 해가 서로 다른 성분에 갇힌다는 것으로 얻고, 출처의 증명은 'Iterating this procedure proves the claim.' 으로 끝난다. Corollary 7.10 의 증명은 두 점으로 다가가는 점의 열 둘이 한 단조인 열의 부분열이라는 것이다. 이 항목은 점의 열을 고르지 않고 세 시각만 쓴다."
  - ref: afp-poincare-bendixson
    loc: "flow0_transversal_segment_monotone_step, Poincare_Bendixson.thy:1028–1035; flow0_transversal_segment_monotone_step_reverse, Poincare_Bendixson.thy:1830–1838; flow0_transversal_segment_monotone, Poincare_Bendixson.thy:1900–1907; no_two_ω_limit_points, Poincare_Bendixson.thy:2247–2253; unique_transversal_segment_intersection, Poincare_Bendixson.thy:2309–2313; cx, cy, Examples.thy:14–15"
    checked: original
    note: "이 원본의 flow0_transversal_segment_monotone_step 은 해가 횡단 선분의 양 끝이 아닌 점 둘을 잇따라 지나고 둘째가 첫째보다 b 쪽이면, 그 뒤의 해는 a 와 둘째 점 사이의 열린 선분을 지나지 않는다는 것이다((1)의 (v)의 앞 문장). flow0_transversal_segment_monotone 은 두 시각 사이에 다른 지나는 시각이 있어도 된다고 한 꼴이다. 이 항목은 지나는 점이 선분의 끝점이어도 되는 꼴로 진술하고, 시각을 거꾸로 돌린 쪽을 함께 적는다. no_two_ω_limit_points 와 unique_transversal_segment_intersection 은 (3)이며, 원본은 선분의 끝점을 뺀 부분에서 진술한다. 이 항목은 선분을 늘려 끝점도 넣는다. 예시 '원으로 다가가는 해가 지나는 자리'의 방정식은 Examples.thy 의 첫 예와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$U$는 $\mathbb{R}^2$의 열린집합이고 $f : U \to \mathbb{R}^2$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^2$는 그 항목의 것이다. $\Sigma$는 중심이 $p$, 방향이 $\nu$, 반지름이 $r$인 $x' = f(x)$의 [[transversal-segment|횡단 선분]]이고, 점 $z$의 자리 $a(z)$와 지나는 시각은 그 항목의 것이다. $\mathbb{R}^2$의 단순 닫힌 곡선은 [[simple-closed-curve|단순 닫힌 곡선]]의 (5)의 뜻이고, 그 안쪽 $\operatorname{ins}$와 바깥쪽 $\operatorname{outs}$는 [[jordan-curve-theorem|조르당 곡선 정리]]의 (7)의 것이다. $x \in U$라 하자. 다음이 성립한다.

1. (잇따라 지나는 두 자리) $t_1 < t_2$가 $\varphi_x$가 $\Sigma$를 지나는 시각이고, $t_1 < t < t_2$인 지나는 시각 $t$는 없으며, $q_1 = \varphi_x(t_1)$과 $q_2 = \varphi_x(t_2)$가 서로 다르다고 하자. $q_1$과 $q_2$를 잇는 선분을 $B$라 하고
   $$
   \mathcal{J} = \varphi_x([t_1, t_2]) \cup B
   $$
   라 하자. 그러면 다음이 성립한다.
   - (i) $\mathcal{J}$는 $\mathbb{R}^2$의 단순 닫힌 곡선이다.
   - (ii) $\operatorname{ins}(\mathcal{J})$와 $\operatorname{outs}(\mathcal{J})$ 가운데 하나를 $D^+$, 다른 하나를 $D^-$라 하여, $q_1$도 $q_2$도 아닌 $B$의 점 $m$마다 양수 $\rho$가 있어 $0 < s < \rho$인 모든 $s$에서 $m + s\nu \in D^+$이고 $m - s\nu \in D^-$이도록 할 수 있다. 이런 이름 붙이기는 하나뿐이다.
   - (iii) $t_2 < t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in D^+$이고, $t < t_1$인 모든 $t \in I_x$에서 $\varphi_x(t) \in D^-$이다.
   - (iv) $\varphi_x$는 단사이다.
   - (v) $a(q_1) < a(q_2)$이면, $t_2 < t$인 지나는 시각 $t$에서는 $a(q_2) < a(\varphi_x(t))$이고 $t < t_1$인 지나는 시각 $t$에서는 $a(\varphi_x(t)) < a(q_1)$이다. $a(q_2) < a(q_1)$이면 두 부등식의 방향이 모두 반대이다.
2. (지나는 자리는 한쪽으로만 움직인다)
   - (i) $\varphi_x$가 단사이면, 지나는 시각 전체의 집합에서 정의되고 $t$에서의 값이 $a(\varphi_x(t))$인 함수는 순증가이거나 순감소이다.
   - (ii) $\varphi_x$가 단사가 아니면, 곧 $x$가 평형점이거나 $\varphi_x$가 [[orbit-of-an-autonomous-system|주기해]]이면, $x$의 궤도는 $\Sigma$와 많아야 한 점에서 만난다.
3. (ω-극한집합) $0$ 이상인 모든 실수가 $I_x$에 들면, [[omega-limit-set|ω-극한집합]] $\omega_f(x)$는 $\Sigma$와 많아야 한 점에서 만난다.
:::

:::english
$U$ is an open subset of $\mathbb{R}^2$ and $f : U \to \mathbb{R}^2$ satisfies the assumption of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^2$ is that of that entry. $\Sigma$ is a transversal segment of $x' = f(x)$ with center $p$, direction $\nu$ and radius $r$, and the position $a(z)$ of a point $z$ and crossing times are those of the entry on transversal segments. A simple closed curve in $\mathbb{R}^2$ is meant in the sense of (5) of the entry on simple closed curves, and its inside $\operatorname{ins}$ and outside $\operatorname{outs}$ are those of (7) of the Jordan curve theorem. Let $x \in U$. The following hold.

1. (Two successive crossings) Let $t_1 < t_2$ be crossing times of $\varphi_x$ with $\Sigma$, suppose there is no crossing time $t$ with $t_1 < t < t_2$, and suppose that $q_1 = \varphi_x(t_1)$ and $q_2 = \varphi_x(t_2)$ are distinct. Let $B$ be the line segment joining $q_1$ and $q_2$ and let
   $$
   \mathcal{J} = \varphi_x([t_1, t_2]) \cup B.
   $$
   Then the following hold.
   - (i) $\mathcal{J}$ is a simple closed curve in $\mathbb{R}^2$.
   - (ii) One of $\operatorname{ins}(\mathcal{J})$ and $\operatorname{outs}(\mathcal{J})$ can be called $D^+$ and the other $D^-$ in such a way that for every point $m$ of $B$ other than $q_1$ and $q_2$ there is a positive $\rho$ with $m + s\nu \in D^+$ and $m - s\nu \in D^-$ for all $s$ with $0 < s < \rho$. There is only one such way of naming them.
   - (iii) $\varphi_x(t) \in D^+$ for all $t \in I_x$ with $t_2 < t$, and $\varphi_x(t) \in D^-$ for all $t \in I_x$ with $t < t_1$.
   - (iv) $\varphi_x$ is injective.
   - (v) If $a(q_1) < a(q_2)$, then $a(q_2) < a(\varphi_x(t))$ for crossing times $t$ with $t_2 < t$, and $a(\varphi_x(t)) < a(q_1)$ for crossing times $t$ with $t < t_1$. If $a(q_2) < a(q_1)$, both inequalities are reversed.
2. (The position of a crossing moves in one direction only)
   - (i) If $\varphi_x$ is injective, then the function defined on the set of all crossing times whose value at $t$ is $a(\varphi_x(t))$ is strictly increasing or strictly decreasing.
   - (ii) If $\varphi_x$ is not injective, that is, if $x$ is an equilibrium point or $\varphi_x$ is a periodic solution, then the orbit of $x$ meets $\Sigma$ in at most one point.
3. (The ω-limit set) If every real number that is at least $0$ belongs to $I_x$, then the ω-limit set $\omega_f(x)$ meets $\Sigma$ in at most one point.
:::

## 직관

해가 줄 $\Sigma$를 $q_1$에서 넘고, 한 바퀴 돌아 $q_2$에서 다시 넘었다고 합시다. 해가 지나간 길에 줄의 $q_1$과 $q_2$ 사이를 덧대면 울타리 하나가 완성됩니다. 조르당 곡선 정리에 의해 이 울타리는 평면을 정확히 두 쪽으로 나눕니다.

$q_2$를 넘은 해는 이제 이 울타리의 한쪽에 있고, 거기에서 빠져나올 수 없습니다. 울타리의 휘어진 부분은 해 자신의 길입니다. 거기로 나가려면 이미 지나간 점으로 되돌아와야 합니다. 줄로 된 부분은 문이지만 한 방향으로만 열립니다. 물살이 늘 $\nu$ 쪽으로 넘어가기 때문에, 이미 넘어온 해가 그 문으로 되돌아갈 수는 없습니다.

갇힌 해가 다시 줄을 넘는다면 어디에서 넘어야 할까요? $q_1$과 $q_2$ 사이는 울타리이고, $q_1$ 너머는 울타리의 반대쪽입니다. 남는 곳은 $q_2$ 너머뿐입니다. 그래서 지나는 자리는 $q_1$, $q_2$, 그 너머, 또 그 너머의 차례로 한쪽으로만 움직입니다. 한쪽으로만 움직이는 자리가 서로 다른 두 곳에 번갈아 얼마든지 가까이 올 수는 없으므로 (3)이 나옵니다.

이 이야기가 평면에서만 통하는 까닭은 울타리에 있습니다. 공간에서는 닫힌 곡선 하나가 공간을 두 쪽으로 나누지 않습니다.

## 증명

:::idea
어느 쪽이 "넘어간 쪽"인지는 그림이 아니라 감는 수로 정한다. 선분 $B$의 한 점을 사이에 둔 가까운 두 점의 감는 수는 정확히 $1$만큼 다르고, 그 차이의 부호는 $B$ 위의 어느 점에서나 같다. 그래서 $B$의 $\nu$ 쪽은 모두 한 성분이고 반대쪽은 모두 다른 성분이다. $q_2$ 가까이에서는 곡선이 $\nu$ 쪽 반원판에 들어오지 않고, $q_1$ 가까이에서는 반대쪽 반원판에 들어오지 않는다. 이것으로 해가 $D^+$로 나온다는 것과 $D^+$에서 나갈 수 없다는 것을 보인다. 앞 시각은 방정식을 뒤집어 얻는다.
:::

:::hint
$\varphi_x$가 $[t_1, t_2]$에서 같은 점을 두 번 지난다면 그 시각의 차는 주기이다. $q_1$은 그 주기만큼 뒤에 어디에 있는가?
:::

:::hint
$t_2$ 뒤에 해가 $D^+$ 밖에 있는 시각이 있다면 그런 시각의 하한 $t^*$를 잡는다. $\varphi_x(t^*)$는 $\mathcal{J}$ 위에 있다. 선분 위의 점일 때와 해가 지나간 점일 때로 나누어, $t^*$ 바로 앞의 해가 어디에 있는지 본다.
:::

:::hint
(3)에서 두 점 $y_1$, $y_2$가 있으면 해는 $y_1$ 가까이, $y_2$ 가까이, 다시 $y_1$ 가까이의 차례로 횡단 선분을 지난다.
:::

:::proof
"횡단 (n)"은 [[transversal-segment|횡단 선분]]의 번호, "궤도 (n)"은 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 번호, "조르당 (n)"은 [[jordan-curve-theorem|조르당 곡선 정리]]의 번호이다. $h(z)$는 $z$의 높이이고, $\Sigma$의 점은 자리로 정해진다(횡단 (1)의 (i)). $\mathbb{R}^2$의 점과 집합은 [[plane-and-complex-plane|ℝ² 를 ℂ 로 옮기는 사상]] $\varpi$로 옮겨 읽는다. $\varpi$는 거리를 보존하는 위상동형사상이다.

**(1)의 (i)** $\varphi_x$는 $[t_1, t_2]$에서 단사이다. 그렇지 않으면 $t_1 \le s < t \le t_2$이고 $\varphi_x(s) = \varphi_x(t)$인 $s$, $t$가 있고, 궤도 (2)의 (ii)에 의해 $P = t - s$는 $\varphi_x$의 주기이다. 그러면 $\varphi_x(t_1 + P) = q_1 \in \Sigma$이고 $t_1 < t_1 + P \le t_2$이므로, $t_1$과 $t_2$ 사이에 지나는 시각이 없다는 가정에서 $t_1 + P = t_2$이다. 이것은 $q_1 = q_2$를 뜻하므로 모순이다.

$A = \varphi_x([t_1, t_2])$라 하자. $s \in [0, 1]$에서의 값이 $\varpi(\varphi_x(t_1 + s(t_2 - t_1)))$인 $\alpha$는 단사인 연속 경로이므로 $\varpi(A)$는 끝점이 $\varpi(q_1)$, $\varpi(q_2)$인 단순 호이다. $\beta(s) = \varpi((1 - s)q_2 + sq_1)$로 정한 $\beta$는 $\varpi(q_2)$에서 $\varpi(q_1)$로 가는 $\varpi(B)$의 매개화이고, $\varpi(B)$는 [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 (5)에 의해 단순 호이다. $\Sigma$는 볼록하므로 $B \subseteq \Sigma$이고, $A$와 $\Sigma$의 공통점은 $q_1$과 $q_2$뿐이므로 $A \cap B = \{q_1, q_2\}$이다. 단순 닫힌 곡선의 (2)의 (ii)에 의해 $\mathcal{J}$는 단순 닫힌 곡선이고 $\gamma = \alpha \ast \beta$는 $\varpi(\mathcal{J})$의 매개화이다.

**(1)의 (ii)** $a(q_1) < a(q_2)$이면 $\kappa = 1$, $a(q_2) < a(q_1)$이면 $\kappa = -1$이라 하자. $m$이 $q_1$도 $q_2$도 아닌 $B$의 점이라 하자. $0 < s_0 < 1$인 $s_0$에 대하여 $m = (1 - s_0)q_2 + s_0q_1$이고, $\gamma(t) = \varpi(m)$인 $t$는 $t_0 = (1 + s_0)/2$뿐이며 $0 < t_0 < 1$이다. $t_0$ 가까이에서 $\gamma(t) = \varpi(q_2 + (2t - 1)(q_1 - q_2))$이므로
$$
\begin{aligned}
\gamma'(t_0) &= 2\varpi(q_1 - q_2) \\
&= 2(a(q_1) - a(q_2))\,\varpi(J\nu)
\end{aligned}
$$
이고, $u = \gamma'(t_0)/|\gamma'(t_0)| = -\kappa\,\varpi(J\nu) = -\kappa i\,\varpi(\nu)$, $iu = \kappa\,\varpi(\nu)$이다. [[winding-number-and-ray-crossings|반직선을 건너는 횟수와 감는 수]]의 (2)의 (iii)에 의해 양수 $\rho$가 있어, $0 < s < \rho$인 모든 $s$에서 $m + s\nu$와 $m - s\nu$는 $\mathcal{J}$의 점이 아니고
$$
\begin{aligned}
&W(\gamma, \varpi(m + s\nu)) \\
&\quad - W(\gamma, \varpi(m - s\nu)) = \kappa
\end{aligned}
$$
이다($\kappa = 1$이면 그 등식 그대로이고, $\kappa = -1$이면 두 점의 구실이 바뀐다). [[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (1)에 의해 $\varepsilon \in \{1, -1\}$이 있어 $W(\gamma, \varpi(z))$는 $z \in \operatorname{ins}(\mathcal{J})$이면 $\varepsilon$, $z \in \operatorname{outs}(\mathcal{J})$이면 $0$이다. 따라서 $\varepsilon = \kappa$이면 $m + s\nu$는 안쪽, $m - s\nu$는 바깥쪽의 점이고, $\varepsilon = -\kappa$이면 그 반대이다. $\varepsilon$과 $\kappa$는 $m$과 $s$에 달려 있지 않으므로, $\varepsilon = \kappa$이면 $D^+ = \operatorname{ins}(\mathcal{J})$, $\varepsilon = -\kappa$이면 $D^+ = \operatorname{outs}(\mathcal{J})$라 하고 나머지 하나를 $D^-$라 하면 된다. $q_1 \ne q_2$이므로 이런 $m$이 있고, $D^+ \cap D^- = \emptyset$이므로 이름 붙이기는 하나뿐이다.

**$\mathcal{J}$ 가까이의 반원판.** $z \in \mathbb{R}^2$와 양수 $\rho$에 대하여
$$
\begin{aligned}
&H^+(z, \rho) \\
&\quad = \{w \in B(z, \rho) : 0 < h(w)\}, \\
&H^-(z, \rho) \\
&\quad = \{w \in B(z, \rho) : h(w) < 0\}
\end{aligned}
$$
이라 하자. $h$는 아핀 함수이고 $B(z, \rho)$는 볼록하므로 두 집합은 볼록하고, [[convex-set|볼록집합]]의 (5)에 의해 연결이다. 아래의 (가)–(라)를 보인다.

*(가) $m$이 $q_1$도 $q_2$도 아닌 $B$의 점이면 양수 $\rho$가 있어 $H^-(m, \rho) \subseteq D^-$이다.* $A$는 콤팩트이고 $m \notin A$이므로 $\rho = \operatorname{dist}(m, A)$는 양수이다([[distance-to-a-set|점과 집합 사이의 거리]]의 (5)). $B(m, \rho)$는 $A$와 만나지 않고 $B$의 점의 높이는 $0$이므로 $H^-(m, \rho)$는 $\mathcal{J}$와 만나지 않는다. (ii)에 의해 이 집합은 $D^-$의 점 $m - s\nu$를 품으므로, 조르당 (4)에 의해 $D^-$에 포함된다.

*(나) 양수 $\rho_2$가 있어 $H^+(q_2, \rho_2) \subseteq D^+$이다.* 횡단 (4)의 (i)에 의해 $t_1 < t_2 - \eta$인 양수 $\eta$가 있어 $t_2 - \eta < t < t_2$이면 $h(\varphi_x(t)) < 0$이다. $A' = \varphi_x([t_1, t_2 - \eta])$는 콤팩트이고 $\varphi_x$가 $[t_1, t_2]$에서 단사이므로 $q_2 \notin A'$이다. $\rho_2 = \operatorname{dist}(q_2, A')$로 두면, $B(q_2, \rho_2)$에 드는 $A$의 점은 높이가 $0$ 이하이고 $B$의 점은 높이가 $0$이므로 $H^+(q_2, \rho_2)$는 $\mathcal{J}$와 만나지 않는다. $q_2$에 충분히 가까운 $m \in B$($m \ne q_1, q_2$)과 충분히 작은 양수 $s$를 잡으면 $m + s\nu$는 $H^+(q_2, \rho_2)$와 $D^+$에 함께 든다. 조르당 (4)를 쓴다.

*(다) 양수 $\rho_1$이 있어 $H^-(q_1, \rho_1) \subseteq D^-$이다.* 횡단 (4)의 (i)에 의해 $q_1$을 지난 바로 뒤에서 $h(\varphi_x(t)) > 0$이다. (나)와 같이 $t_1 + \eta < t_2$인 $\eta$를 잡고 $\varphi_x([t_1 + \eta, t_2])$까지의 거리를 $\rho_1$로 둔다. $B(q_1, \rho_1)$에 드는 $\mathcal{J}$의 점은 높이가 $0$ 이상이고, $q_1$ 가까이의 $m \in B$에 대한 $m - s\nu$가 $D^-$의 점이다.

*(라) $\Sigma$의 점 가운데 $\kappa a(q_2) < \kappa a(z)$인 $z$는 $D^+$에 들고, $\kappa a(z) < \kappa a(q_1)$인 $z$는 $D^-$에 든다.* 앞의 집합을 $R$이라 하자. $R$은 볼록하고, $B$의 점에서는 $\kappa a \le \kappa a(q_2)$이며 $A \cap \Sigma = \{q_1, q_2\}$이므로 $R$은 $\mathcal{J}$와 만나지 않는다. $z \in R$이면 $z$와 $q_2$를 잇는 선분에서 $q_2$를 뺀 것은 $R$에 포함되므로, $R$은 $B(q_2, \rho_2)$에 드는 점 $z'$을 갖는다. $z'$은 $\mathcal{J}$의 점이 아니고 $0 < s$이면 $h(z' + s\nu) = s$이므로, 작은 양수 $s$에서 $z' + s\nu \in H^+(q_2, \rho_2) \subseteq D^+$이다. 따라서 $z' \in \overline{D^+}$이고, 조르당 (3)에 의해 $z' \in D^+$이다. 조르당 (4)에 의해 $R \subseteq D^+$이다. 뒤의 집합에서는 (다)와 $z' - s\nu$를 써서 같은 논법을 쓴다.

**(1)의 (iii)** 먼저 $t_2 < t$인 경우를 보인다. $\{t \in I_x : t_2 < t,\ \varphi_x(t) \notin D^+\}$이 공집합이 아니라 하고 그 하한을 $t^*$라 하자. $t_2 \le t^*$이고 $t^* \in I_x$이다. 횡단 (4)의 (i)과 $\varphi_x$의 연속에 의해 $t_2$보다 조금 큰 $t$에서는 $\varphi_x(t) \in H^+(q_2, \rho_2) \subseteq D^+$이므로 $t_2 < t^*$이다. $D^+$는 열린집합이므로 $\varphi_x(t^*) \in D^+$이면 $t^*$ 가까이의 모든 $t$에서 $\varphi_x(t) \in D^+$가 되어 $t^*$가 하한이라는 것과 어긋난다. 따라서 $\varphi_x(t^*) \notin D^+$이고, $t_2 < t < t^*$이면 $\varphi_x(t) \in D^+$이다. 그러면 $\varphi_x(t^*) \in \overline{D^+}$이므로 조르당 (3)에 의해 $\varphi_x(t^*) \in \mathcal{J}$이다. 두 경우로 나눈다.

- $\varphi_x(t^*)$가 $q_1$도 $q_2$도 아닌 $B$의 점이라 하자. $t^*$는 지나는 시각이므로 $t^*$보다 조금 작은 $t$에서 $h(\varphi_x(t)) < 0$이고, (가)에 의해 $\varphi_x(t) \in D^-$이다. 이런 $t$를 $t_2$보다 크게 잡으면 $\varphi_x(t) \in D^+$이므로 모순이다.
- $\varphi_x(t^*) \in A$라 하자. $\varphi_x(t^*) = \varphi_x(s)$인 $s \in [t_1, t_2]$가 있고 $P = t^* - s$는 $\varphi_x$의 주기이다(궤도 (2)의 (ii)). 따라서 모든 실수 $t$에서 $\varphi_x(t - P) = \varphi_x(t)$이다. $t_1 < s$이면, $t^*$보다 조금 작은 $t$에서 $t_1 < t - P < s$이므로 $\varphi_x(t) = \varphi_x(t - P) \in A \subseteq \mathcal{J}$이고, $t_2 < t$이면 $\varphi_x(t) \in D^+$이므로 모순이다. $s = t_1$이면 $\varphi_x(t^*) = q_1$이고 $t^*$는 지나는 시각이므로, $t^*$보다 조금 작은 $t$에서 $\varphi_x(t) \in H^-(q_1, \rho_1) \subseteq D^-$가 되어 역시 모순이다.

그러므로 $t_2 < t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in D^+$이다.

$t < t_1$인 경우는 방정식 $x' = -f(x)$에 앞의 결과를 쓴다. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (6)에 의해 이 방정식의 $x$에서 출발한 최대 해는 $-t \in I_x$인 $t$에서의 값이 $\varphi_x(-t)$인 함수이고, 횡단 (1)의 (ii)에 의해 $\Sigma$는 방향이 $-\nu$인 이 방정식의 횡단 선분이다. $-t_2 < -t_1$은 이 해가 잇따라 지나는 두 시각이고 그때의 점은 $q_2$, $q_1$이며, 단순 닫힌 곡선은 같은 $\mathcal{J}$이다. (ii)에서 $\nu$를 $-\nu$로 바꾸면 $D^+$와 $D^-$의 이름이 바뀐다. 따라서 $-t_1 < -t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in D^-$이다.

**(1)의 (iv)** $\varphi_x$가 단사가 아니면 궤도 (2)의 (ii)와 (i)에 의해 $\varphi_x$의 주기 $P$가 있고 $I_x = \mathbb{R}$이다. [[archimedean-property|아르키메데스 성질]]의 (2)에 의해 $t_2 < t_1 + kP$인 자연수 $k$가 있고 $\varphi_x(t_1 + kP) = q_1 \in \mathcal{J}$이다. 이것은 (iii)과 어긋난다.

**(1)의 (v)** $t_2 < t$가 지나는 시각이면 $z = \varphi_x(t)$는 $\Sigma \cap D^+$의 점이다. $\kappa a(z) < \kappa a(q_1)$이면 (라)에 의해 $z \in D^-$이고, $\kappa a(q_1) \le \kappa a(z) \le \kappa a(q_2)$이면 $z \in B \subseteq \mathcal{J}$이므로 둘 다 아니다. 따라서 $\kappa a(q_2) < \kappa a(z)$이다. $t < t_1$이면 $z \in \Sigma \cap D^-$이고, 같은 까닭으로 $\kappa a(z) < \kappa a(q_1)$이다. $\kappa = 1$이면 앞 문장, $\kappa = -1$이면 뒤 문장이다.

**(2)의 (i)** $s < s'$이 지나는 시각이고 그 사이에 지나는 시각이 없을 때 $(s, s')$을 이웃한 쌍이라 하자. $\varphi_x$가 단사이므로 두 점은 서로 다르고 자리도 다르다. $a(\varphi_x(t))$를 $b(t)$로 쓰고, $b(s) < b(s')$이면 늘어나는 쌍, $b(s') < b(s)$이면 줄어드는 쌍이라 하자. (1)의 (v)에 의해, $(s, s')$이 늘어나는 쌍이면 $s' \le t$인 지나는 시각 $t$에서 $b(s') \le b(t)$이고 $t \le s$인 지나는 시각 $t$에서 $b(t) \le b(s)$이다. 줄어드는 쌍이면 부등호가 반대이다.

늘어나는 쌍 $(s, s')$과 줄어드는 쌍 $(v, v')$이 함께 있다고 하자. 둘은 다른 쌍이므로 $s' \le v$이거나 $v' \le s$이다. $s' \le v$이면 앞의 쌍에서 $b(s) < b(s') \le b(v)$이고, 뒤의 쌍에서는 $s \le v$이므로 $b(v) \le b(s)$이다. $v' \le s$이면 뒤의 쌍에서 $b(s) \le b(v') < b(v)$이고, 앞의 쌍에서는 $v \le s$이므로 $b(v) \le b(s)$이다. 어느 쪽이나 모순이다. 따라서 모든 이웃한 쌍이 늘어나거나 모든 이웃한 쌍이 줄어든다.

모두 늘어난다고 하자. $s < t$가 지나는 시각이면 횡단 (4)의 (iii)에 의해 $s$ 바로 다음의 지나는 시각 $s'$이 있고 $s' \le t$이며, $b(s) < b(s') \le b(t)$이다. 곧 $b$는 순증가이다. 모두 줄어들면 같은 까닭으로 순감소이다. 이웃한 쌍이 없으면 횡단 (4)의 (iii)에 의해 지나는 시각이 많아야 하나이고, 그때는 둘 다 성립한다.

**(2)의 (ii)** 궤도 (3)에 의해 $\varphi_x$가 단사가 아닌 것은 정확히 $x$가 평형점이거나 $\varphi_x$가 주기해일 때이다. $x$의 궤도가 $\Sigma$와 서로 다른 두 점에서 만난다고 하자. 지나는 시각 $s < t$가 있어 $\varphi_x(s) \ne \varphi_x(t)$이다. 횡단 (4)의 (ii)에 의해 $s \le t' \le t$이고 $\varphi_x(t') = \varphi_x(s)$인 $t'$은 유한 개이고 모두 지나는 시각이다. 그 가운데 가장 큰 것을 $t_1$이라 하면 $t_1 < t$이다. $t_1$ 바로 다음의 지나는 시각을 $t_2$라 하면 $t_2 \le t$이고 $\varphi_x(t_2) \ne \varphi_x(s) = \varphi_x(t_1)$이다. (1)의 (iv)에 의해 $\varphi_x$는 단사이므로 모순이다.

**(3)** $y_1$, $y_2$가 $\omega_f(x) \cap \Sigma$의 서로 다른 두 점이라 하자. 이름을 바꾸어 $a(y_1) < a(y_2)$라 하고 $\varepsilon = \tfrac{1}{2}(a(y_2) - a(y_1))$이라 하자. 횡단 (2)의 (ii)에 의해 중심과 방향이 같고 반지름이 $r' > r$인 횡단 선분 $\Sigma'$이 있고, $|a(y_1)|$과 $|a(y_2)|$는 $r'$보다 작다. 횡단 (5)를 $\Sigma'$에 세 번 쓰면 $s_1 < s_2 < s_3$이 있어, 세 시각에 해는 $\Sigma'$을 지나고 그때의 점은 차례로 $y_1$, $y_2$, $y_1$에서 거리가 $\varepsilon$보다 작다. $|a(z) - a(z')| \le \lVert z - z' \rVert$이므로([[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)) 첫째와 셋째 자리는 $a(y_1) + \varepsilon$보다 작고, 둘째 자리는 $a(y_2) - \varepsilon = a(y_1) + \varepsilon$보다 크다. 이것은 $\varphi_x$가 단사이면 (2)의 (i)과, 단사가 아니면 (2)의 (ii)와 어긋난다. (2)는 $\Sigma'$에 쓴다.
:::

## 예시와 반례

:::example[원으로 다가가는 해가 지나는 자리]
[[limit-cycle-example|단위원으로 다가가는 해]]의 방정식 $f(x) = (1 - \lVert x \rVert^2)x + Jx$에서 $\tfrac{1}{4}e_1$과 $\tfrac{7}{4}e_1$을 잇는 선분은 중심이 $e_1$, 방향이 $e_2$, 반지름이 $\tfrac{3}{4}$인 횡단 선분입니다. 자리는 $a(z) = \langle z - e_1, Je_2 \rangle = 1 - z_1$입니다. $0 < \lVert x \rVert < 1$인 점에서 출발한 해는 $\lVert \varphi_x(t) \rVert$가 $\tfrac{1}{4}$ 이상이 되면 그때부터 $2\pi$마다 이 선분을 지나고, $\lVert \varphi_x(t) \rVert$가 순증가하므로 자리는 순감소하여 $0$으로 갑니다. $\lVert x \rVert > 1$이면 $\lVert \varphi_x(t) \rVert$가 $\tfrac{7}{4}$ 이하인 동안 $2\pi$마다 지나고, 자리는 순증가하여 $0$으로 갑니다. $\lVert x \rVert = 1$이면 주기해이고 늘 $e_1$만 지납니다. 세 경우 모두 ω-극한집합은 단위원이고 선분과는 $e_1$ 한 점에서 만납니다.
:::

:::counterexample[해가 두 방향으로 넘는 선분]
$f(x) = Jx$이고 $-2e_1$과 $2e_1$을 잇는 선분을 생각합시다. $x = e_1$에서 출발한 해는 단위원을 돌며 $e_1$과 $-e_1$을 번갈아 지납니다. 주기해인데 선분과 두 점에서 만나고, 그 점들은 ω-극한집합인 단위원과 선분의 공통점이기도 합니다. (2)의 (ii)와 (3)이 둘 다 성립하지 않습니다. 이 선분은 횡단 선분이 아닙니다. 가운데에 평형점 $0$이 있고, $e_1$에서는 해가 $e_2$ 쪽으로, $-e_1$에서는 $-e_2$ 쪽으로 넘습니다.
:::

## 확인 질문

:::check[$\varphi_x$가 자리가 $2$, $5$, $3$인 점을 이 차례로 지나는 횡단 선분이 있을 수 있는가?]
있을 수 없습니다. 세 자리가 서로 다르므로 (2)의 (ii)에 의해 $\varphi_x$는 단사입니다. 그러면 (2)의 (i)에 의해 자리는 순증가하거나 순감소해야 하는데, $2$에서 $5$로는 커지고 $5$에서 $3$으로는 작아집니다. 세 시각 사이에 다른 지나는 시각이 있어도 마찬가지입니다.
:::

:::check[$U$가 $\mathbb{R}^2$ 전체가 아니라 $\mathbb{R}^2 - \{0\}$처럼 구멍이 있는 집합이어도 증명은 그대로 통하는가?]
통합니다. $\mathcal{J}$는 $U$에 포함되지만 그 안쪽 $\operatorname{ins}(\mathcal{J})$가 $U$에 포함된다는 말은 증명의 어디에서도 쓰지 않습니다. 조르당 곡선 정리는 $\mathbb{R}^2$ 전체에서 쓰고, 해에 대해서는 $\varphi_x(t)$가 $\mathcal{J}$의 어느 쪽에 있는지만 따집니다. 안쪽에 $f$가 정의되지 않은 점이 있어도 상관없습니다.
:::
