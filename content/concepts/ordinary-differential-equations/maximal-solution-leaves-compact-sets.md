---
title: 최대 해는 콤팩트 집합을 벗어난다
title_en: Maximal Solutions Leave Compact Sets
aliases: [콤팩트 집합 탈출, 최대 해의 끝에서의 행동, 해의 폭발, 해가 무한대로 간다, maximal solutions leave every compact set, blow-up alternative, escape from compact sets]
kind: theorem
field: ordinary-differential-equations
msc: ["34A12"]
level: undergrad
summary: "D 가 열려 있고 F 가 연속이며 상태 변수에 대하여 국소 립시츠이면, 최대 구간 J 가 위로 유계일 때 최대 해의 그래프는 D 의 어느 콤팩트 부분집합에서든 J 의 위쪽 끝 가까이에서는 벗어나 있다. 아래쪽 끝도 같다. 그래서 그래프가 한 콤팩트 집합에 머무르면 최대 구간은 그쪽으로 끝이 없고, D = I × ℝⁿ 이면 최대 구간의 끝이 I 안에 있을 때 해의 노름이 무한대로 발산한다. 수열을 고르지 않고 르베그 수, 집합까지의 거리, 고르게 연속인 함수의 연장으로 증명한다."
requires: [set, subset, function, set-operations, family-of-sets, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, least-upper-bound-property, upper-bound-and-supremum, infimum-exists, real-valued-function, uniform-continuity, one-sided-limit, function-diverges-to-infinity, extension-of-uniformly-continuous-function, real-function-space, norm-in-inner-product-space, metric-space, metric-space-examples, open-ball, open-set-in-metric-space, closed-set, continuous-map, continuity-in-metric-spaces, max-metric-and-product-topology, compact-space, closed-interval-is-compact, closed-subset-of-compact, compact-metric-closed-and-bounded, product-of-compact-spaces, lebesgue-number-lemma, distance-to-a-set, lipschitz-map, euclidean-metric-on-rn, heine-borel-in-rn, continuity-of-maps-into-rn, extreme-value-theorem-for-compact-spaces, curves-and-mean-value-inequality, derivative, derivative-rules, integral-of-vector-valued-function, system-of-first-order-equations, lipschitz-in-the-state-variable, maximal-solution]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "2.6절 Extensibility of solutions, Lemma 2.14 와 그 증명 (p.52), Corollary 2.15 와 그 증명 (pp.52–53), Corollary 2.16 (p.53); 1.5절 Qualitative analysis of first-order equations, 식 (1.64) 뒤 문단 (pp.21–22); 6.3절 Orbits and invariant sets, Lemma 6.3 (p.193)"
    checked: original
    note: "출처 Lemma 2.14(p.52)는 (t₋, t₊) 위의 해가 t₊ 너머로 늘어나는 것이 (t_m, φ(t_m)) → (t₊, y) ∈ U 인 수열 t_m 이 있는 것과 같다고 진술한다. 증명은 수열의 부분수열을 잡고, φ(t) → y 가 아니라면 |φ(τ_m) − y| ≥ γ 인 수열 τ_m 을 찾는 귀류를 쓴 뒤 t₊ 에서의 국소 해를 이어 붙인다. 이 항목의 (1)은 그 한 방향을 수열 없이 쓴 것이다. 출처가 τ_m 을 번호마다 고르는 곳(가산 선택)은, 콤팩트 집합 K 에 대한 르베그 수 δ 와 집합까지의 거리로 만든 콤팩트 집합 K′ 위의 상계 M, 그래프가 처음으로 δ/2 만큼 벗어나는 시각들의 하한으로 바꿨다. 극한점은 고르게 연속인 성분 함수의 연장으로 얻고, 그 점에서 국소 해를 이어 붙이는 대신 적분방정식이 끝점에서도 성립한다는 것으로 해를 늘린다. 출처 Corollary 2.15(pp.52–53)는 [t₀, t₊] × C ⊂ U 인 콤팩트 집합에 φ(t_m) 이 드는 수열이 있으면 늘어난다고 하고 증명에서 부분수열을 잡는다. 출처 Corollary 2.16(p.53)은 T₊ < ∞ 이면 해가 [t₀, T₊] × C ⊂ U 인 모든 콤팩트 집합 C 를 '결국 벗어난다'고 하고, U = ℝ × ℝⁿ 이면 해가 무한대로 간다고 적는다. 이 항목의 (1)은 D 의 모든 콤팩트 부분집합에 대해 같은 결론을 진술하고, (4)는 D = I × ℝⁿ 일 때 노름의 발산을 이상적분 강의의 '∞ 로 발산한다'의 뜻으로 진술한다. 출처 1.5절(pp.21–22)은 해가 모든 t 에서 있지 않으면 ±∞ 로 가야 한다는 것을 Corollary 2.16 으로 미룬다. 출처 6.3절 Lemma 6.3(p.193)은 자율 방정식에서 앞쪽(뒤쪽) 궤도가 콤팩트 부분집합에 들면 해가 앞쪽(뒤쪽)으로 끝까지 있다고 진술한다. (3)은 비자율 방정식의 그래프에 대한 같은 꼴의 사실이다. 출처의 f 의 정의역은 ℝ^{n+1} 의 열린집합이다."
  - ref: lebl-diffyqs
    loc: "1.2절 Example 1.2.3 (p.30)"
    checked: original
    note: "출처 Example 1.2.3(p.30)은 y′ = y², y(0) = 1 의 해가 x = 1 에서 'blows up' 하고 구간 (−∞, 1) 에서만 있다고 적는다. 예시 '두 성분이 함께 커지는 평면의 방정식'의 첫 성분 (1 − t)⁻¹ 은 이 해와 같은 함수이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(콤팩트 탈출 증명 통독 — 르베그 수, K′, 처음 벗어나는 시각의 하한으로 선택 없이). 자기 검토에서 거짓이거나 근거 없던 설명 문장 7건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이고, $\mathbb{R} \times \mathbb{R}^n$의 거리 $d$, 연립 1계 미분방정식과 그 해, 초깃값 문제와 그 해는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이며, 상태 변수에 대한 국소 립시츠는 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이고, 최대 해는 [[maximal-solution|최대 해]]의 것이다. 콤팩트 부분집합은 [[compact-space]]의 것이다. 아래에서 $D$는 $(\mathbb{R} \times \mathbb{R}^n, d)$의 열린집합이고, $F : D \to \mathbb{R}^n$는 연속이며 상태 변수에 대하여 국소 립시츠이고, $(t_0, x_0) \in D$이며, $\varphi : J \to \mathbb{R}^n$은 초깃값 문제 $x' = F(t, x)$, $x(t_0) = x_0$의 최대 해이다(최대 해의 (3)에 의해 있다).

1. (위쪽 끝) $J$가 위로 유계이면, $D$의 모든 콤팩트 부분집합 $K$에 대하여 $t_1 \in J$가 있어 $t_1 < t$인 $J$의 모든 원소 $t$에서 $(t, \varphi(t)) \notin K$이다.
2. (아래쪽 끝) $J$가 아래로 유계이면, $D$의 모든 콤팩트 부분집합 $K$에 대하여 $t_1 \in J$가 있어 $t < t_1$인 $J$의 모든 원소 $t$에서 $(t, \varphi(t)) \notin K$이다.
3. (콤팩트 집합에 머무르면) $K$가 $D$의 콤팩트 부분집합이고 $t_2 \in J$라 하자. $t_2 \le t$인 $J$의 모든 원소 $t$에서 $(t, \varphi(t)) \in K$이면, $J$는 위로 유계가 아니고 $t_0 \le t$인 모든 실수 $t$가 $J$에 든다. $t \le t_2$인 $J$의 모든 원소 $t$에서 $(t, \varphi(t)) \in K$이면, $J$는 아래로 유계가 아니고 $t \le t_0$인 모든 실수 $t$가 $J$에 든다.
4. ($D = I \times \mathbb{R}^n$인 경우) $I$가 최댓값도 최솟값도 갖지 않는 구간이고 $D = I \times \mathbb{R}^n$이라 하자. 그러면 $D$는 열린집합이고 $J \subseteq I$이다.
   - (i) $J$가 위로 유계이고 $\beta = \sup J$가 $I$의 원소이면, 모든 실수 $R$에 대하여 $t_1 \in J$가 있어 $t_1 < t$인 $J$의 모든 원소 $t$에서 $R < \lVert \varphi(t) \rVert$이다. 곧 $t$에서의 값이 $\lVert \varphi(t) \rVert$인 실함수 $J \to \mathbb{R}$는 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 뜻으로 $\beta^-$에서 $\infty$로 발산한다. $J$가 아래로 유계이고 $\alpha = \inf J$가 $I$의 원소이면, 모든 실수 $R$에 대하여 $t_1 \in J$가 있어 $t < t_1$인 $J$의 모든 원소 $t$에서 $R < \lVert \varphi(t) \rVert$이고, 같은 함수가 $\alpha^+$에서 $\infty$로 발산한다.
   - (ii) 실수 $R$가 있어 $t_0 \le t$인 $J$의 모든 원소 $t$에서 $\lVert \varphi(t) \rVert \le R$이면, $t_0 \le t$인 $I$의 모든 원소 $t$가 $J$에 든다. 실수 $R$가 있어 $t \le t_0$인 $J$의 모든 원소 $t$에서 $\lVert \varphi(t) \rVert \le R$이면, $t \le t_0$인 $I$의 모든 원소 $t$가 $J$에 든다.
:::

:::english
$n$ is a natural number, and the metric $d$ on $\mathbb{R} \times \mathbb{R}^n$, systems of first-order differential equations and their solutions, and initial value problems and their solutions are those of the entry on systems of first-order differential equations; local Lipschitz continuity in the state variable is that of the entry on the Lipschitz condition in the state variable, and maximal solutions are those of the entry on maximal solutions. Compact subsets are those of the entry on compact spaces. Throughout, $D$ is an open set of $(\mathbb{R} \times \mathbb{R}^n, d)$, $F : D \to \mathbb{R}^n$ is continuous and locally Lipschitz in the state variable, $(t_0, x_0) \in D$, and $\varphi : J \to \mathbb{R}^n$ is the maximal solution of the initial value problem $x' = F(t, x)$, $x(t_0) = x_0$ (it exists by item (3) of the entry on maximal solutions).

1. (Upper end) If $J$ is bounded above, then for every compact subset $K$ of $D$ there is $t_1 \in J$ such that $(t, \varphi(t)) \notin K$ for every element $t$ of $J$ with $t_1 < t$.
2. (Lower end) If $J$ is bounded below, then for every compact subset $K$ of $D$ there is $t_1 \in J$ such that $(t, \varphi(t)) \notin K$ for every element $t$ of $J$ with $t < t_1$.
3. (Staying in a compact set) Let $K$ be a compact subset of $D$ and $t_2 \in J$. If $(t, \varphi(t)) \in K$ for every element $t$ of $J$ with $t_2 \le t$, then $J$ is not bounded above and every real number $t$ with $t_0 \le t$ lies in $J$. If $(t, \varphi(t)) \in K$ for every element $t$ of $J$ with $t \le t_2$, then $J$ is not bounded below and every real number $t$ with $t \le t_0$ lies in $J$.
4. (The case $D = I \times \mathbb{R}^n$) Let $I$ be an interval with neither a maximum nor a minimum and let $D = I \times \mathbb{R}^n$. Then $D$ is open and $J \subseteq I$.
   - (i) If $J$ is bounded above and $\beta = \sup J$ is an element of $I$, then for every real number $R$ there is $t_1 \in J$ such that $R < \lVert \varphi(t) \rVert$ for every element $t$ of $J$ with $t_1 < t$. That is, the real-valued function $J \to \mathbb{R}$ whose value at $t$ is $\lVert \varphi(t) \rVert$ diverges to $\infty$ at $\beta^-$ in the sense of the entry on functions diverging to infinity. If $J$ is bounded below and $\alpha = \inf J$ is an element of $I$, then for every real number $R$ there is $t_1 \in J$ such that $R < \lVert \varphi(t) \rVert$ for every element $t$ of $J$ with $t < t_1$, and the same function diverges to $\infty$ at $\alpha^+$.
   - (ii) If there is a real number $R$ with $\lVert \varphi(t) \rVert \le R$ for every element $t$ of $J$ with $t_0 \le t$, then every element $t$ of $I$ with $t_0 \le t$ lies in $J$. If there is a real number $R$ with $\lVert \varphi(t) \rVert \le R$ for every element $t$ of $J$ with $t \le t_0$, then every element $t$ of $I$ with $t \le t_0$ lies in $J$.
:::

## 직관

최대 해는 왜 멈출까요? 해가 $D$의 콤팩트 집합 $K$ 안을 끝까지 맴돈다고 해 봅시다. $K$ 둘레의 조금 더 큰 콤팩트 집합에서 $F$의 크기가 $M$ 이하라면 해의 속력도 $M$ 이하이므로, 해는 끝 시각 $\beta$에 다가가며 한 점 $y$로 모입니다. 그 점 $(\beta, y)$가 $D$ 안에 있으면 해를 $\beta$까지 늘일 수 있으니 최대 해라는 것과 어긋납니다. 그래서 최대 구간이 위로 유계이면, 최대 해는 그 끝 가까이에서 $D$의 어느 콤팩트 집합에도 남아 있을 수 없습니다.

이 정리는 "해가 무한대로 간다"보다 넓은 말입니다. 아래 반례 '상태가 반직선에 갇힌 방정식'에서는 상태가 유계인 채로 그래프가 $D$에 들지 않는 점으로 다가가며 해가 멈춥니다. 상태 공간 전체가 허락된 $D = I \times \mathbb{R}^n$에서 끝 시각이 $I$ 안에 있으면 남는 길은 상태가 커지는 것뿐이라는 것이 (4)입니다.

증명에서 수열을 쓰지 않는 것이 이 항목의 특징입니다. "콤팩트 집합에 다시 들어오는 시각" 하나를 잡고, 그 뒤로 그래프가 처음 $\delta/2$만큼 벗어나는 시각들의 하한을 보면 벗어날 수 없다는 것이 나옵니다. 그 뒤로는 해가 립시츠이므로 끝점의 값이 고르게 연속인 함수의 연장으로 정해집니다.

## 증명

:::idea
$K$에 대한 르베그 수 $\delta$로 $K$를 $\delta/2$만큼 부풀린 콤팩트 집합 $K' \subseteq D$를 만들고, 그 위에서 $\lVert F \rVert \le M$이라 하자. 끝 시각 $\beta$에 아주 가까운 시각 $s$에 그래프가 $K$에 있으면, 그 뒤로 그래프는 $K'$을 떠나지 못하고 해는 $M$-립시츠이므로 $\beta$에서 극한 $y$를 갖는다. $(\beta, y) \in D$이고 적분방정식이 $\beta$에서도 성립하므로 해를 늘일 수 있어 어긋난다.
:::

:::hint
$s$를 고를 때 $\beta - s$와 $M(\beta - s)$가 둘 다 $\delta/2$보다 작게 하세요. 그러면 $[s, \beta)$ 위에서 그래프가 $(s, \varphi(s))$로부터 시각으로도 상태로도 $\delta/2$보다 멀어질 수 없다는 것을 "처음 멀어지는 시각들의 하한"으로 보일 수 있습니다.
:::

:::hint
(2)는 [[maximal-solution|최대 해]]의 (6)의 시각 뒤집기로 (1)에서 얻습니다.
:::

:::proof
"연립 (n)"은 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]], "적분 (n)"은 [[integral-of-vector-valued-function|벡터값 함수의 적분]], "최대 (n)"은 [[maximal-solution|최대 해]]의 번호이다. $X = \mathbb{R} \times \mathbb{R}^n$에 거리 $d$를 주고, $B(p, r)$, $C(p, r)$는 $(X, d)$의 공([[open-ball]])이다. $J$에는 $\mathbb{R}$의 보통 거리의 부분공간 거리를 준다.

**보조 사실 (가).** $a < b$이고 $h : [a, b] \to \mathbb{R}$가 $b$에서 연속이며 실수 $m$이 $[a, b)$의 모든 $u$에서 $h(u) \le m$을 만족하면 $h(b) \le m$이다. 증명: $m < h(b)$라 하자. $\varepsilon = h(b) - m$에 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)를 쓰면 양수 $\delta'$이 있어 $u \in [a, b]$, $|u - b| < \delta'$이면 $|h(u) - h(b)| < \varepsilon$이다. $u = b - \tfrac{1}{2}\min\{\delta', b - a\}$로 두면 $a \le u < b$이고 $|u - b| < \delta'$이므로 $h(u) > h(b) - \varepsilon = m$이 되어 가정과 어긋난다.

**(1).** $J$가 위로 유계이고 $K$가 $D$의 콤팩트 부분집합이라 하자. $K = \emptyset$이면 $t_1 = t_0$으로 된다. 이제 $K \ne \emptyset$이라 하자. 최대 (3)의 (i)에 의해 $\beta = \sup J$는 $J$에 들지 않고 $t_0 \le t < \beta$인 모든 실수 $t$가 $J$에 든다. $t_0 \in J$이므로 $t_0 < \beta$이다.

*(나) 르베그 수.* [[compact-space]]의 (4)에 의해 $K$는 $X$의 콤팩트 부분집합이다. $\{D\}$는 $X$의 열린집합들의 집합족이고 $K \subseteq D = \bigcup\{D\}$이다([[family-of-sets]]의 (3)). [[lebesgue-number-lemma|르베그 수 보조정리]]의 (1)에 의해 $K$에 대한 $\{D\}$의 르베그 수 $\delta > 0$이 있다. 곧 $K$의 모든 점 $p$에서 $B(p, \delta) \subseteq D$이다.

*(다) 부풀린 집합 $K'$.* [[distance-to-a-set|점과 집합 사이의 거리]]의 $\operatorname{dist}(q, K)$로
$$
\begin{aligned}
K' = \{&q \in X : \\
&\operatorname{dist}(q, K) \le \delta/2\}
\end{aligned}
$$
라 하자.
- $q \in K'$이면 $d(q, p) < \delta$인 $p \in K$가 있고, 따라서 $q \in D$이다. 같은 항목의 (2)를 $\varepsilon = \delta/2$에 쓰면 $d(q, p) < \operatorname{dist}(q, K) + \delta/2 \le \delta$인 $p \in K$가 있고, (나)에 의해 $q \in B(p, \delta) \subseteq D$이다.
- $K'$은 $(X, d)$에서 닫힌집합이다. $q \notin K'$이면 $r = \operatorname{dist}(q, K) - \delta/2 > 0$이고, $z \in B(q, r)$이면 같은 항목의 (3)에 의해 $\operatorname{dist}(z, K) \ge \operatorname{dist}(q, K) - d(q, z) > \delta/2$이므로 $z \notin K'$이다. [[open-set-in-metric-space]]의 (3)에 의해 $K'$은 닫힌집합이다.
- $K'$은 $D$의 콤팩트 부분집합이다. [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 (3)과 (1)의 (ii)에 의해 $p_0 = (0, 0_{\mathbb{R}^n})$과 실수 $r_0 > 0$이 있어 $K \subseteq B(p_0, r_0)$이다. $q \in K'$이면 첫째 줄의 $p$로 $d(q, p_0) \le d(q, p) + d(p, p_0) < \delta + r_0$이므로 $K' \subseteq C(p_0, \delta + r_0)$이다. 연립 (5)를 $t_0 = 0$, $x_0 = 0_{\mathbb{R}^n}$, $a = b = \delta + r_0$에 쓰면 $C(p_0, \delta + r_0)$는 $X$의 콤팩트 부분집합이다. [[closed-set]]의 (6)과 [[closed-subset-of-compact|콤팩트 집합의 닫힌 부분집합]]의 (2)에 의해 $K'$은 $X$의 콤팩트 부분집합이고, 첫째 줄에 의해 $K' \subseteq D$이므로 [[compact-space]]의 (4)에 의해 $D$의 콤팩트 부분집합이다.

연립 (5)의 끝 문장에 의해 $K'$의 모든 점에서 $\lVert F(q) \rVert \le M$인 실수 $M \ge 0$이 있다.

*(라) 귀류의 가정과 시각 $s$.* (1)의 결론이 이 $K$에 대하여 거짓이라 하자. 곧 모든 $t_1 \in J$에 대하여 $t_1 < t$이고 $(t, \varphi(t)) \in K$인 $t \in J$가 있다. $\eta = \delta\,(2(M + 1))^{-1}$로 두면 $0 < \eta$이고, $t_1 = \max\{t_0, \beta - \eta\}$는 $t_0 \le t_1 < \beta$이므로 $J$에 든다. 가정에 의해 $t_1 < s$이고 $(s, \varphi(s)) \in K$인 $s \in J$가 있다. $s \le \beta$이고 $s \ne \beta$이므로 $s < \beta$이고, $\beta - s < \beta - t_1 \le \eta$이다. 따라서
$$
\begin{aligned}
\beta - s &< \eta \le \delta/2, \\
M(\beta - s) &\le M\eta < \delta/2
\end{aligned}
$$
이다($M(M + 1)^{-1} < 1$). $t_0 \le s$이므로 $s \le t < \beta$인 모든 $t$가 $J$에 든다.

*(마) 적분방정식과 함수 $g$.* $G(r) = F(r, \varphi(r))$로 정한 곡선 $G : J \to \mathbb{R}^n$은 연립 (2)의 (i)에 의해 연속이다. 연립 (2)의 (ii)와 적분 (4)에 의해 $J$의 원소 $u$, $v$에서
$$
\varphi(u) - \varphi(v) = \int_v^u G
$$
이다. $t \in J$에서의 값이 $\lVert \varphi(t) - \varphi(s) \rVert$인 함수를 $g : J \to \mathbb{R}$라 하자. $\varphi$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (2)에 의해 연속이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 $g$는 연속이다. $s \le r < \beta$이고 $g(r) \le \delta/2$이면 $d((r, \varphi(r)), (s, \varphi(s))) = \max\{r - s, g(r)\} \le \delta/2$이고 $(s, \varphi(s)) \in K$이므로 [[distance-to-a-set|점과 집합 사이의 거리]]의 (1)에 의해 $(r, \varphi(r)) \in K'$이고 $\lVert G(r) \rVert \le M$이다. 이것을 (마′)이라 부른다.

*(바) $[s, \beta)$의 모든 $t$에서 $g(t) < \delta/2$이다.* $A = \{t \in J : s \le t,\ \delta/2 \le g(t)\}$가 공집합이 아니라고 하자. $A$는 $s$로 아래로 유계이므로 [[infimum-exists|하한의 존재]]의 (4)에 의해 하한 $\tau$가 있고 $s \le \tau$이다. $A$의 원소 $a$는 $a < \beta$이고 $\tau \le a$이므로 $s \le \tau < \beta$, 곧 $\tau \in J$이다.
- $s \le r < \tau$인 $r$은 $A$에 들지 않으므로($\tau$는 $A$의 하계) $g(r) < \delta/2$이다.
- $g(\tau) \le \delta/2$이다. $\tau = s$이면 $g(s) = 0$이다. $s < \tau$이면 앞 줄과 보조 사실 (가)를 $g$의 $[s, \tau]$로의 제한(연속, [[subspace-and-continuity]]의 (2))에 쓴다.
- 따라서 (마′)에 의해 $s \le r \le \tau$인 모든 $r$에서 $\lVert G(r) \rVert \le M$이고, 적분 (7)에 의해 $g(\tau) = \bigl\lVert \int_s^\tau G \bigr\rVert \le M(\tau - s) \le M(\beta - s) < \delta/2$이다.
- $\varepsilon = \delta/2 - g(\tau) > 0$에 $g$의 $\tau$에서의 연속을 쓰면 양수 $\delta''$이 있어 $r \in J$, $|r - \tau| < \delta''$이면 $g(r) < g(\tau) + \varepsilon = \delta/2$이다. 첫째 줄과 함께 보면 $s \le r < \tau + \delta''$인 $J$의 원소 $r$은 $A$에 들지 않으므로, $A$의 모든 원소는 $\tau + \delta''$ 이상이다. 곧 $\tau + \delta''$이 $A$의 하계인데 하한 $\tau$보다 크므로 [[upper-bound-and-supremum]]의 하한의 정의와 어긋난다.

따라서 $A = \emptyset$이고 $[s, \beta)$의 모든 $t$에서 $g(t) < \delta/2$이다. (마′)에 의해 $[s, \beta)$의 모든 $r$에서 $\lVert G(r) \rVert \le M$이고, $u$, $v \in [s, \beta)$이면 적분 (7)에 의해
$$
\lVert \varphi(u) - \varphi(v) \rVert \le M|u - v|
$$
이다.

*(사) 끝점의 값.* $k \in \{1, \dots, n\}$이면 $[s, \beta)$ 위의 실함수 $\varphi_k|_{[s, \beta)}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $|\varphi_k(u) - \varphi_k(v)| \le M|u - v|$를 만족한다. 양수 $\varepsilon$마다 $\delta_\varepsilon = \varepsilon(M + 1)^{-1}$을 쓰면 [[uniform-continuity]]의 뜻으로 고르게 연속이다. [[extension-of-uniformly-continuous-function|고르게 연속인 함수의 연장]]의 (3)에 의해 이 함수는 $\beta$에서 왼쪽에서 수렴하고, $y_k = \lim_{u \to \beta^-} \varphi_k|_{[s, \beta)}(u)$로 늘인 함수 $[s, \beta] \to \mathbb{R}$는 연속이다. $k$에서의 값이 $y_k$인 $y \in \mathbb{R}^n$을 잡고([[real-function-space|실숫값 함수의 공간]]의 (G)), $\hat{\varphi} = \varphi \cup \{(\beta, y)\}$로 둔다. $\beta \notin J$이므로 $\hat{\varphi}$는 $J \cup \{\beta\}$에서 $\mathbb{R}^n$으로의 함수이다.

$J \cup \{\beta\}$는 구간이다. $J$가 서로 다른 두 원소를 가지므로 이 집합도 그렇다. $x < w < z$이고 $x$, $z \in J \cup \{\beta\}$이면, $\beta$는 이 집합의 상계이므로 $x \ne \beta$, 곧 $x \in J$이다. $z \in J$이면 $w \in J$이다. $z = \beta$이면 $w < \beta$이므로 [[upper-bound-and-supremum]]의 (4)에 의해 $w < u$인 $u \in J$가 있고, $x < w < u$이므로 $w \in J$이다.

$\hat{\varphi}$의 $[s, \beta]$로의 제한은 성분이 모두 위의 연속함수이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)에 의해 연속이다. 따라서 $\hat{\varphi}$는 $J \cup \{\beta\}$ 위에서 연속이다. $t \in J$이면 $t$와의 거리가 $\beta - t$보다 작은 $J \cup \{\beta\}$의 원소는 $J$에 들고 거기서 $\hat{\varphi} = \varphi$이며 $\varphi$는 $t$에서 연속이기 때문이고, $t = \beta$이면 $\beta$와의 거리가 $\beta - s$보다 작은 원소는 $[s, \beta]$에 들기 때문이다(두 경우 모두 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)에서 $\delta$를 이 거리와의 최솟값으로 줄인다).

*(아) $(\beta, y) \in D$.* $h(u) = \lVert \hat{\varphi}(u) - \varphi(s) \rVert$로 정한 $h : [s, \beta] \to \mathbb{R}$는 연속이고 $[s, \beta)$에서 $h = g < \delta/2$이다. 보조 사실 (가)에 의해 $h(\beta) \le \delta/2$이고, $\beta - s < \delta/2$이므로 $d((\beta, y), (s, \varphi(s))) \le \delta/2 < \delta$이다. $(s, \varphi(s)) \in K$이므로 (나)에 의해 $(\beta, y) \in B((s, \varphi(s)), \delta) \subseteq D$이다.

*(자) $\hat{\varphi}$는 초깃값 문제의 해이다.* (아)와 $\varphi$의 (a)에 의해 $J \cup \{\beta\}$의 모든 $t$에서 $(t, \hat{\varphi}(t)) \in D$이다. 연립 (2)의 (i)에 의해 $\hat{G}(r) = F(r, \hat{\varphi}(r))$로 정한 곡선 $\hat{G} : J \cup \{\beta\} \to \mathbb{R}^n$은 연속이고, 적분 (5)의 (i)에 의해 $\Gamma(u) = \int_{t_0}^u \hat{G}$로 정한 곡선 $\Gamma$는 연속이다. $t \in J$이면 $t_0$과 $t$ 사이에서 $\hat{G} = G$이므로 적분 (2)의 (ii)와 $\varphi$의 적분방정식에 의해 $\hat{\varphi}(t) = x_0 + \Gamma(t)$이다. $k(u) = \lVert \hat{\varphi}(u) - x_0 - \Gamma(u) \rVert$로 정한 $k : [s, \beta] \to \mathbb{R}$는 연속이고 $[s, \beta)$에서 $0$이므로, 보조 사실 (가)에 의해 $k(\beta) \le 0$이고 [[norm-in-inner-product-space|노름]]의 (1)에 의해 $\hat{\varphi}(\beta) = x_0 + \Gamma(\beta)$이다. 따라서 $\hat{\varphi}$는 연속이고 (a)와 적분방정식을 $J \cup \{\beta\}$ 전체에서 만족하므로, 연립 (2)의 (ii)에 의해 $J \cup \{\beta\}$ 위에서 초깃값 문제의 해이다.

*(차) 어긋남.* $\varphi$가 최대 해이므로 $J \cup \{\beta\} \subseteq J$인데 $\beta \notin J$이다. 따라서 (1)의 결론이 성립한다.

**(2).** 최대 (6)의 기호 $\rho$, $D^-$, $F^-$, $\varphi^-$를 쓴다. 최대 (6)의 (i), (ii)에 의해 $D^-$는 열린집합이고 $F^-$는 연속이며 국소 립시츠이다. $(t_0, x_0) \in D$이므로 $(-t_0, x_0) \in D^-$이고, 최대 (6)의 (iv)에 의해 $\varphi^- : -J \to \mathbb{R}^n$은 초깃값 문제 $x' = F^-(t, x)$, $x(-t_0) = x_0$의 최대 해이다. [[infimum-exists|하한의 존재]]의 (1)에 의해 $-J$는 위로 유계이다. $K$가 $D$의 콤팩트 부분집합이면 [[compact-space]]의 (4)와 최대 (6)의 (i)에 의해 $\rho(K)$는 $X$의 콤팩트 부분집합이고 $\rho(K) \subseteq D^-$이므로 $D^-$의 콤팩트 부분집합이다. 이미 보인 (1)을 $D^-$, $F^-$, $\varphi^-$, $\rho(K)$에 쓰면 $t_1' \in -J$가 있어 $t_1' < t$인 $-J$의 모든 $t$에서 $(t, \varphi^-(t)) \notin \rho(K)$이다. $t_1 = -t_1'$로 두면 $t_1 \in J$이다. $t \in J$이고 $t < t_1$이면 $-t \in -J$이고 $t_1' < -t$이므로 $\rho(t, \varphi(t)) = (-t, \varphi^-(-t)) \notin \rho(K)$이고, 따라서 $(t, \varphi(t)) \notin K$이다.

**(3).** $t_2 \le t$인 $J$의 모든 $t$에서 $(t, \varphi(t)) \in K$이고 $J$가 위로 유계라 하자. (1)에 의해 $t_1 < t$인 $J$의 모든 $t$에서 $(t, \varphi(t)) \notin K$인 $t_1 \in J$가 있다. $t_3 = \max\{t_1, t_2\}$는 $J$의 원소이고, 최대 (3)에 의해 $J$는 최댓값을 갖지 않으므로 $t_3 < t$인 $t \in J$가 있다. 이 $t$에서 $(t, \varphi(t)) \in K$이면서 $(t, \varphi(t)) \notin K$가 되어 어긋난다. 따라서 $J$는 위로 유계가 아니고, 최대 (3)의 (i)에 의해 $t_0 \le t$인 모든 실수 $t$가 $J$에 든다. 아래쪽은 (2)와 최대 (3)의 (ii)로 같은 논법을 쓴다. $t_2 \ge t$인 $J$의 모든 $t$에서 $(t, \varphi(t)) \in K$이고 $J$가 아래로 유계이면, (2)의 $t_1$과 $t_3 = \min\{t_1, t_2\}$에 대하여 $t < t_3$인 $t \in J$가 있어 같은 어긋남이 나온다.

**(4).** *$D$는 열려 있고 $J \subseteq I$이다.* $(t, x) \in D$이면 $t$는 $I$의 최댓값도 최솟값도 아니므로 $w < t < u$인 $u$, $w \in I$가 있다. $r = \min\{u - t, t - w\}$로 두면 $0 < r$이고, $(s, z) \in B((t, x), r)$이면 $|s - t| < r$이므로 $w < s < u$, 곧 $s \in I$이고 $(s, z) \in D$이다. 따라서 $D$는 열린집합이다. $t \in J$이면 (a)에 의해 $(t, \varphi(t)) \in I \times \mathbb{R}^n$이므로 $t \in I$이다.

*(i).* $J$가 위로 유계이고 $\beta = \sup J \in I$이며 $R$이 실수라 하자. 최대 (3)의 (i)에 의해 $\beta \notin J$이고 $t_0 < \beta$이다. $R_1 = \max\{R, 1\}$로 두고 $K = [t_0, \beta] \times C(0_{\mathbb{R}^n}, R_1)$이라 하자. $t_0$, $\beta \in I$이므로 $[t_0, \beta] \subseteq I$이고 $K \subseteq D$이다. [[closed-interval-is-compact|닫힌구간의 콤팩트성]]의 (1), [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3), [[product-of-compact-spaces|콤팩트 공간의 곱]]의 (4), [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (1)에 의해 $K$는 $X$의 콤팩트 부분집합이고, [[compact-space]]의 (4)에 의해 $D$의 콤팩트 부분집합이다. (1)에 의해 $t_1 \in J$가 있어 $t_1 < t$인 $J$의 모든 $t$에서 $(t, \varphi(t)) \notin K$이다. $t_1' = \max\{t_1, t_0\}$로 두면 $t_1' \in J$이다. $t \in J$이고 $t_1' < t$이면 $t_0 < t < \beta$이므로 $t \in [t_0, \beta]$이고, 따라서 $\varphi(t) \notin C(0_{\mathbb{R}^n}, R_1)$이다. [[euclidean-metric-on-rn|유클리드 거리]]의 (2)에 의해 $R \le R_1 < \lVert \varphi(t) \rVert$이다.

발산: 최대 (3)의 (i)에 의해 $(t_0, \beta) \subseteq J$이므로 [[one-sided-limit|한쪽 극한]]의 (2)의 (ii)에 의해 $\beta$는 $J_{<\beta}$의 집적점이고, $\beta^-$는 $J$의 자리이다. 실수 $R$마다 위의 $t_1'$에 대하여 $\delta_0 = \beta - t_1' > 0$으로 두면, $t \in J$이고 $\beta - \delta_0 < t < \beta$이면 $t_1' < t$이므로 $R < \lVert \varphi(t) \rVert$이다. 곧 "$R < \lVert \varphi(t) \rVert$"가 $\beta$의 왼쪽 가까이에서 성립하고, [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 정의에 의해 이 함수는 $\beta^-$에서 $\infty$로 발산한다.

아래쪽: $\alpha = \inf J \in I$이면 최대 (3)의 (ii)에 의해 $\alpha \notin J$, $\alpha < t_0$이다. $K = [\alpha, t_0] \times C(0_{\mathbb{R}^n}, R_1)$에 (2)를 쓰고 $t_1' = \min\{t_1, t_0\}$로 두면 같은 논법으로 $t < t_1'$인 $J$의 모든 $t$에서 $R < \lVert \varphi(t) \rVert$이다. $(\alpha, t_0) \subseteq J$이므로 한쪽 극한의 (8)에 의해 $\alpha^+$는 $J$의 자리이고, $\delta_0 = t_1' - \alpha$로 같은 논법을 쓰면 $\alpha^+$에서 $\infty$로 발산한다.

*(ii).* $t_0 \le t$인 $J$의 모든 $t$에서 $\lVert \varphi(t) \rVert \le R$이고 $u \in I$, $t_0 \le u$라 하자. $J$가 위로 유계가 아니면 최대 (3)의 (i)에 의해 $u \in J$이다. $J$가 위로 유계이고 $\beta = \sup J$라 하자. $\beta \in I$이면 (i)에 의해 $t_1' < t$인 $J$의 모든 $t$에서 $R < \lVert \varphi(t) \rVert$인 $t_1' \in J$가 있고, 이것을 $t_1'' = \max\{t_1', t_0\} \in J$로 바꿔도 된다. $J$는 최댓값이 없으므로 $t_1'' < t$인 $t \in J$가 있고, 이 $t$에서 $t_0 \le t$이므로 $\lVert \varphi(t) \rVert \le R < \lVert \varphi(t) \rVert$가 되어 어긋난다. 따라서 $\beta \notin I$이다. 이제 $\beta \le u$라면 $u = \beta$이거나 $t_0 < \beta < u$이고 $t_0$, $u \in I$이므로 $\beta \in I$가 되어 어긋난다. 따라서 $t_0 \le u < \beta$이고 최대 (3)의 (i)에 의해 $u \in J$이다. 아래쪽도 (i)의 아래쪽과 최대 (3)의 (ii)로 같은 논법을 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[두 성분이 함께 커지는 평면의 방정식]
$D = \mathbb{R} \times \mathbb{R}^2$이고 $F(t, x) = (x_2,\ 2x_1x_2)$, 초깃값이 $x(0) = (1, 1)$이라 합시다. $F$의 두 성분은 좌표 함수([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i))와 둘째 사영([[lipschitz-map|립시츠 사상]]의 (6)의 (iv))의 합성과 그 곱이므로 같은 항목의 (2)에 의해 연속입니다. $K$가 $D$의 공집합이 아닌 콤팩트 부분집합이면 $(t, x)$를 $\lVert x \rVert$로 보내는 연속함수가 $K$ 위에서 최댓값 $c_K$를 가지므로([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 최대·최소 정리]]의 (2)), 같은 시각의 두 점에서 $|x_2 - y_2| \le \lVert x - y \rVert$이고
$$
\begin{aligned}
&|2x_1x_2 - 2y_1y_2| \\
&\quad = 2|x_1(x_2 - y_2) + y_2(x_1 - y_1)| \\
&\quad \le 4c_K\lVert x - y \rVert
\end{aligned}
$$
입니다([[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)). 같은 항목의 (3)의 (ii)에 의해 $F$는 $K$ 위에서 상태 변수에 대하여 $(1 + 4c_K)$-립시츠이므로 국소 립시츠입니다.

$I_* = \{t \in \mathbb{R} : t < 1\}$ 위에서 $\varphi(t) = \bigl((1 - t)^{-1},\ (1 - t)^{-2}\bigr)$로 둡니다. [[derivative-rules|미분법]]의 (5)와 (4)에 의해 첫 성분의 도함수는 $(1 - t)^{-2}$, 둘째 성분의 도함수는 $2(1 - t)^{-3}$이고, 이것은 차례로 $\varphi_2(t)$와 $2\varphi_1(t)\varphi_2(t)$입니다. $\varphi(0) = (1, 1)$이므로 $\varphi$는 $I_*$ 위의 해이고, [[maximal-solution|최대 해]]의 (2)에 의해 최대 구간 $J$는 $I_*$를 품고 최대 해는 $I_*$에서 $\varphi$와 같습니다. $1 \in J$라 하고 최대 해를 $\Phi$라 합시다. $\Phi$는 $1$에서 연속이므로 양수 $\eta$가 있어 $|t - 1| < \eta$인 $J$의 $t$에서 $\lVert \Phi(t) \rVert < B$입니다. 여기서 $B = \lVert \Phi(1) \rVert + 1$입니다. $B \ge 1$이므로 $t = 1 - \tfrac{1}{2}\min\{\eta, B^{-1}\}$은 $\tfrac{1}{2} \le t < 1$이고 $|t - 1| < \eta$인데, $\lVert \Phi(t) \rVert = \lVert \varphi(t) \rVert \ge |\varphi_1(t)| = (1 - t)^{-1} \ge 2B$이므로([[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)) 어긋납니다. 그래서 $1 \notin J$입니다. $1 < u$인 $u \in J$가 있다면 $0 < 1 < u$이므로 $1 \in J$가 되어야 하므로, $J = I_*$입니다. $J$의 상한 $1$은 $\mathbb{R}$의 원소이므로 (4)의 (i)에 의해 $\lVert \varphi(t) \rVert$는 $1^-$에서 $\infty$로 발산하고, 실제로 $(1 - t)^{-1}$ 이상입니다.
:::

:::counterexample[상태가 반직선에 갇힌 방정식]
$D = \{(t, x) \in \mathbb{R} \times \mathbb{R}^1 : x_1 < 1\}$이고 $F(t, x) = e_1$, 초깃값이 $x(0) = 0e_1$이라 합시다. $(t, x) \in D$이고 $r = 1 - x_1$이면, $(s, z) \in B((t, x), r)$일 때 $|z_1 - x_1| \le \lVert z - x \rVert < r$([[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i))이므로 $z_1 < 1$입니다. 그래서 $D$는 열린집합입니다. $F$는 상수이므로 연속이고 국소 립시츠입니다([[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (3)).

구간 $I'$ 위의 해 $\psi$는 적분방정식에 의해 $\psi(t) = 0e_1 + \int_0^t e_1\,ds = te_1$이고([[integral-of-vector-valued-function|벡터값 함수의 적분]]의 (3)), (a)에 의해 $t < 1$이어야 합니다. 거꾸로 $\{t \in \mathbb{R} : t < 1\}$ 위의 $te_1$은 해입니다. 따라서 최대 구간은 $\{t \in \mathbb{R} : t < 1\}$이고 위로 유계입니다. 그런데 $0 \le t < 1$에서 $\lVert \varphi(t) \rVert = t < 1$이어서 노름은 발산하지 않습니다. $D$가 $I \times \mathbb{R}^1$ 꼴이 아니어서 (4)를 쓸 수 없고, (1)은 그대로 성립합니다. 그래프 $(t, te_1)$이 $D$에 들지 않는 점 $(1, e_1)$로 다가가므로, $D$의 콤팩트 부분집합은 $1$ 가까이의 그래프를 품지 못합니다.
:::

## 확인 질문

:::check[$D = \mathbb{R} \times \mathbb{R}^2$이고 최대 해가 최대 구간 $J$의 모든 $t$에서 $\lVert \varphi(t) \rVert \le 5$를 만족하면 $J$는 무엇인가?]
$I = \mathbb{R}$은 최댓값도 최솟값도 없는 구간이므로 (4)의 (ii)를 두 쪽에 쓸 수 있습니다. $t_0 \le t$인 모든 실수와 $t \le t_0$인 모든 실수가 $J$에 들므로 $J = \mathbb{R}$입니다.
:::

:::check[$I = \{t \in \mathbb{R} : t < 1\}$, $D = I \times \mathbb{R}^1$, $F(t, x) = 0e_1$이고 초깃값이 $x(0) = e_1$이면 최대 해는 무엇이고, (4)의 (i)과 (ii)는 각각 무엇을 말하는가?]
해의 도함수는 $0e_1$이므로 적분방정식에 의해 값은 늘 $e_1$이고, (a)에 의해 정의역은 $I$에 들어야 합니다. $I$ 위의 상수 곡선 $e_1$이 해이므로 최대 해는 그것이고 $J = I$입니다. $\sup J = 1$은 $I$의 원소가 아니므로 (i)은 아무것도 말하지 않고, 실제로 노름은 늘 $1$입니다. (ii)는 노름이 유계이므로 $0 \le t$인 $I$의 모든 원소가 $J$에 든다고 말하며, 이는 $J = I$와 맞습니다.
:::
