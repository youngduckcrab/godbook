---
title: 횡단 선분
title_en: Transversal Segments
aliases: [횡단 호, 횡단 선분의 중심과 방향, 지나는 시각, 도착 시각, transversal segment, transversal arc, local section, crossing time, arrival time]
kind: definition
field: dynamical-systems
msc: ["34C05", "37E35", "37C10"]
level: undergrad
summary: "평면의 자율 연립 방정식에서, 모든 점에서 화살표가 같은 쪽으로 가로지르는 선분을 횡단 선분이라 한다. 평형점이 아닌 점마다 그 점을 가운데에 둔 횡단 선분이 있다. 그 점 가까이에서 출발한 해는 짧은 시간 안에 선분을 정확히 한 번 지나고, 그 시각은 출발점에 따라 연속으로 바뀐다. 유계인 닫힌 시간 구간에서 해가 횡단 선분을 지나는 시각은 유한 개이다."
requires: [set, subset, function, finite-set, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, intermediate-value-theorem, derivative-and-monotonicity, maximum-of-finite-set, real-function-space, linear-map, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, open-set-in-metric-space, open-ball, continuity-in-metric-spaces, continuity-of-maps-into-rn, continuous-map, closed-set, topology-examples, subspace-topology, compact-space, closed-interval-is-compact, closed-subset-of-compact, continuous-image-of-compact, compact-metric-closed-and-bounded, convex-set, curves-and-mean-value-inequality, plane-and-complex-plane, equilibrium-and-stability, flow-of-an-autonomous-system, flow-examples, limit-cycle-example, omega-limit-set]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "7.3절 The Poincaré–Bendixson theorem, arc 와 transversal 의 설명과 지나는 시각의 문단 (pp.220–221), Corollary 7.10 앞의 문단 (p.222); 6.4절 The Poincaré map, transversal 의 정의와 Lemma 6.9 (p.197)"
    checked: original
    note: "출처 7.3절은 도함수가 0 이 아닌 매끄러운 사상으로 매개된 arc Σ 를 쓰고, 평형점이 아닌 점마다 그 점을 품고 f 에 transversal 인, 곧 접벡터와 f 로 만든 행렬식이 0 이 아닌 arc 를 찾을 수 있다고 적는다((2)의 (i)). 이 항목은 선분만 쓰고, 화살표가 가로지르는 쪽을 단위벡터 ν 로 정해 정의에 넣는다. 출처 6.4절은 ℝⁿ 의 여차원 1 인 부분다양체에 대하여 transversal 을 정의하고, Lemma 6.9 에서 Φ(T, x) ∈ Σ 이면 x 의 근방에서 Φ(τ(y), y) ∈ Σ 이고 τ(x) = T 인 C^k 함수 τ 가 있음을 음함수 정리로 보인다. 진술 (3)은 T = 0 이고 Σ 가 선분인 경우이며, 이 항목은 τ 의 연속만 말하고 단조와 사잇값 정리로 증명한다. 대신 시각의 범위 안에서 지나는 시각이 하나뿐이라는 것을 진술에 넣는다. 출처 p.221 은 지나는 점이 무한히 많으면 그 시각이 해의 존재 구간의 끝으로 가야 한다는 것을 극한점 가까이에서 흐름을 곧게 펴서 보인다. 진술 (4)의 (ii)가 이 사실에 해당한다. 출처 p.222 는 y ∈ Σ ∩ ω₊(x) 이면 Σ 와 x 의 궤도의 공통점으로 y 에 다가갈 수 있음을 Lemma 6.9 로 보인다. 진술 (5)가 이것이고, 이 항목은 y 가 선분의 끝점이 아니라는 조건을 적는다."
  - ref: afp-poincare-bendixson
    loc: "transversal_segment, Poincare_Bendixson.thy:550–552; transversal_segment_exists, Poincare_Bendixson.thy:634–637; flow_transversal_segment_finite_intersections, Poincare_Bendixson.thy:699–702; cross_time_continuous, Poincare_Bendixson.thy:2008–2016; ω_limit_crossings, Poincare_Bendixson.thy:2096–2104; cx, cy, Examples.thy:14–15"
    checked: original
    note: "이 원본의 transversal_segment a b 는 서로 다른 두 점을 잇고 정의역에 포함되는 닫힌 선분으로, 모든 점에서 f 와 선분에 수직인 벡터의 내적이 0 이 아닌 것이다. 이 항목은 그 내적이 양수가 되는 쪽의 단위벡터 ν 를 함께 적는다. transversal_segment_exists 는 평형점이 아닌 점마다 그 점을 양 끝이 아닌 자리에 둔 횡단 선분이 있다는 것이고((2)의 (i)), flow_transversal_segment_finite_intersections 는 존재 구간에 포함되는 닫힌 시간 구간에서 지나는 시각이 유한 개라는 것이다((4)의 (ii)). cross_time_continuous 와 ω_limit_crossings 는 (3)과 (5)에 해당한다. 반례 '끝점에만 다가가는 해'의 방정식은 Examples.thy 의 첫 예와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$U$는 $\mathbb{R}^2$의 열린집합이고 $f : U \to \mathbb{R}^2$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^2$와 평형점은 그 항목의 것이다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $\lVert \cdot \rVert$는 그 [[norm-in-inner-product-space|노름]]이고, 직각 회전 $J$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이다. $B(z, \delta)$는 [[open-ball|열린 공]]이다.

**횡단 선분.** $p \in \mathbb{R}^2$이고 $\nu \in \mathbb{R}^2$는 단위벡터이며 $r$은 양수라 하자. 집합
$$
\Sigma = \{p + sJ\nu : -r \le s \le r\}
$$
가 $x' = f(x)$의 **횡단 선분**(transversal segment)이라는 것은 정확히 $\Sigma \subseteq U$이고 모든 $z \in \Sigma$에서 $0 < \langle f(z), \nu \rangle$일 때이다. $p$를 $\Sigma$의 **중심**, $\nu$를 **방향**, $r$을 **반지름**이라 하고, 횡단 선분을 말할 때는 이 셋을 함께 정해 둔 것으로 본다.

**자리와 높이.** $z \in \mathbb{R}^2$에 대하여 $a(z) = \langle z - p, J\nu \rangle$를 $z$의 **자리**, $h(z) = \langle z - p, \nu \rangle$를 $z$의 **높이**라 한다. 두 수는 $p$와 $\nu$가 정하고 $r$에는 달려 있지 않다.

**지나는 시각.** $x \in U$일 때 $\varphi_x(t) \in \Sigma$인 $t \in I_x$를 $\varphi_x$가 $\Sigma$를 **지나는 시각**(crossing time)이라 한다.

다음이 성립한다. (1), (4), (5)에서 $\Sigma$는 중심이 $p$, 방향이 $\nu$, 반지름이 $r$인 횡단 선분이다.

1. (모양과 시각 뒤집기)
   - (i) $\Sigma$는 볼록하고 콤팩트이며, $z \in \mathbb{R}^2$에 대하여 $z \in \Sigma$인 것은 정확히 $h(z) = 0$이고 $|a(z)| \le r$일 때이다. 이때 $z = p + a(z)J\nu$이다. $\Sigma$는 평형점을 품지 않는다.
   - (ii) $\Sigma$는 중심이 $p$, 방향이 $-\nu$, 반지름이 $r$인 $x' = -f(x)$의 횡단 선분이다. 방향을 $-\nu$로 바꾸면 자리와 높이의 부호가 모두 바뀐다.
2. (횡단 선분이 있다)
   - (i) $p \in U$이고 $\nu$가 $0 < \langle f(p), \nu \rangle$인 단위벡터이면, 양수 $r$이 있어 중심이 $p$, 방향이 $\nu$, 반지름이 $r$인 횡단 선분이 있다. $p \in U$가 평형점이 아니면 $\nu = \lVert f(p) \rVert^{-1}f(p)$가 그런 단위벡터이다.
   - (ii) (늘리기) $\Sigma$가 횡단 선분이면 $r < r'$인 실수 $r'$이 있어, 중심과 방향이 $\Sigma$와 같고 반지름이 $r'$인 횡단 선분이 있다.
3. (도착 시각) $z_0 \in U$이고 $\nu$는 $0 < \langle f(z_0), \nu \rangle$인 단위벡터이며 $\varepsilon$은 양수라 하자. 그러면 $0 < \tau_0 \le \varepsilon$인 실수 $\tau_0$과 양수 $\delta$가 있어, $B(z_0, \delta) \subseteq U$이고 모든 $x \in B(z_0, \delta)$에서 다음이 성립한다.
   - (i) $[-\tau_0, \tau_0] \subseteq I_x$이고, $|t| \le \tau_0$인 모든 $t$에서 $\lVert \varphi_x(t) - z_0 \rVert < \varepsilon$이다.
   - (ii) $t \in [-\tau_0, \tau_0]$에서의 값이 $\langle \varphi_x(t) - z_0, \nu \rangle$인 함수는 순증가이고, 값이 $0$인 시각이 정확히 하나 있다. 그 시각을 $\tau(x)$라 하면 $-\tau_0 < \tau(x) < \tau_0$이다.
   - (iii) (ii)로 정한 함수 $\tau : B(z_0, \delta) \to \mathbb{R}$는 연속이고, $\langle x - z_0, \nu \rangle = 0$이면 $\tau(x) = 0$이다.
   - (iv) $\Sigma$가 방향이 $\nu$이고 반지름이 $r$인 횡단 선분이고 $z_0 \in \Sigma$이며 $\varepsilon \le r - |a(z_0)|$이면, $|t| \le \tau_0$인 $t$에 대하여 $\varphi_x(t) \in \Sigma$인 것은 정확히 $t = \tau(x)$일 때이다.
4. (지나는 시각) $x \in U$라 하자.
   - (i) $s$가 $\varphi_x$가 $\Sigma$를 지나는 시각이면 양수 $\eta$가 있어 $(s - \eta, s + \eta) \subseteq I_x$이고, $s - \eta < t < s$이면 $h(\varphi_x(t)) < 0$, $s < t < s + \eta$이면 $0 < h(\varphi_x(t))$이다. 따라서 $(s - \eta, s + \eta)$ 안의 지나는 시각은 $s$뿐이다.
   - (ii) $c$, $d \in I_x$이고 $c \le d$이면 $c \le t \le d$인 지나는 시각 $t$ 전체의 집합은 유한집합이다.
   - (iii) $s < t$이고 둘 다 지나는 시각이면, $s$보다 큰 지나는 시각 가운데 가장 작은 것 $s'$이 있고 $s' \le t$이다. 또 $t$보다 작은 지나는 시각 가운데 가장 큰 것이 있고 $s$ 이상이다.
5. (ω-극한집합의 점 가까이) $x \in U$이고 $0$ 이상인 모든 실수가 $I_x$에 들며, $y \in \omega_f(x)$([[omega-limit-set|ω-극한집합]])이고 $y \in \Sigma$이며 $|a(y)| < r$이라 하자. 그러면 $0 \le T$인 모든 실수 $T$와 모든 양수 $\varepsilon$에 대하여, $T < t$이고 $\varphi_x(t) \in \Sigma$이며 $\lVert \varphi_x(t) - y \rVert < \varepsilon$인 $t$가 있다.
:::

:::english
$U$ is an open subset of $\mathbb{R}^2$ and $f : U \to \mathbb{R}^2$ satisfies the assumption of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^2$ and equilibrium points are those of that entry. $\langle \cdot, \cdot \rangle$ is the standard inner product, $\lVert \cdot \rVert$ is its norm, and the rotation $J$ by a right angle is that of the entry on ℝ² and ℂ. $B(z, \delta)$ is an open ball.

**Transversal segments.** Let $p \in \mathbb{R}^2$, let $\nu \in \mathbb{R}^2$ be a unit vector and let $r$ be a positive number. The set
$$
\Sigma = \{p + sJ\nu : -r \le s \le r\}
$$
is a **transversal segment** of $x' = f(x)$ exactly when $\Sigma \subseteq U$ and $0 < \langle f(z), \nu \rangle$ for all $z \in \Sigma$. We call $p$ the **center**, $\nu$ the **direction** and $r$ the **radius** of $\Sigma$, and when we speak of a transversal segment these three are taken to be fixed along with it.

**Position and height.** For $z \in \mathbb{R}^2$ we call $a(z) = \langle z - p, J\nu \rangle$ the **position** of $z$ and $h(z) = \langle z - p, \nu \rangle$ the **height** of $z$. The two numbers are determined by $p$ and $\nu$ and do not depend on $r$.

**Crossing times.** For $x \in U$, a number $t \in I_x$ with $\varphi_x(t) \in \Sigma$ is called a **crossing time** of $\varphi_x$ with $\Sigma$.

The following hold. In (1), (4) and (5), $\Sigma$ is a transversal segment with center $p$, direction $\nu$ and radius $r$.

1. (Shape and reversal of time)
   - (i) $\Sigma$ is convex and compact, and for $z \in \mathbb{R}^2$ we have $z \in \Sigma$ exactly when $h(z) = 0$ and $|a(z)| \le r$. In this case $z = p + a(z)J\nu$. $\Sigma$ contains no equilibrium point.
   - (ii) $\Sigma$ is a transversal segment of $x' = -f(x)$ with center $p$, direction $-\nu$ and radius $r$. Changing the direction to $-\nu$ changes the sign of both position and height.
2. (Transversal segments exist)
   - (i) If $p \in U$ and $\nu$ is a unit vector with $0 < \langle f(p), \nu \rangle$, then there is a positive number $r$ such that there is a transversal segment with center $p$, direction $\nu$ and radius $r$. If $p \in U$ is not an equilibrium point, then $\nu = \lVert f(p) \rVert^{-1}f(p)$ is such a unit vector.
   - (ii) (Enlarging) If $\Sigma$ is a transversal segment, then there is a real number $r'$ with $r < r'$ such that there is a transversal segment with the same center and direction as $\Sigma$ and radius $r'$.
3. (Arrival time) Let $z_0 \in U$, let $\nu$ be a unit vector with $0 < \langle f(z_0), \nu \rangle$ and let $\varepsilon$ be positive. Then there are a real number $\tau_0$ with $0 < \tau_0 \le \varepsilon$ and a positive number $\delta$ such that $B(z_0, \delta) \subseteq U$ and the following hold for all $x \in B(z_0, \delta)$.
   - (i) $[-\tau_0, \tau_0] \subseteq I_x$, and $\lVert \varphi_x(t) - z_0 \rVert < \varepsilon$ for all $t$ with $|t| \le \tau_0$.
   - (ii) The function whose value at $t \in [-\tau_0, \tau_0]$ is $\langle \varphi_x(t) - z_0, \nu \rangle$ is strictly increasing, and there is exactly one time at which its value is $0$. Writing $\tau(x)$ for that time, we have $-\tau_0 < \tau(x) < \tau_0$.
   - (iii) The function $\tau : B(z_0, \delta) \to \mathbb{R}$ defined by (ii) is continuous, and $\tau(x) = 0$ if $\langle x - z_0, \nu \rangle = 0$.
   - (iv) If $\Sigma$ is a transversal segment with direction $\nu$ and radius $r$, $z_0 \in \Sigma$ and $\varepsilon \le r - |a(z_0)|$, then for $t$ with $|t| \le \tau_0$ we have $\varphi_x(t) \in \Sigma$ exactly when $t = \tau(x)$.
4. (Crossing times) Let $x \in U$.
   - (i) If $s$ is a crossing time of $\varphi_x$ with $\Sigma$, then there is a positive number $\eta$ such that $(s - \eta, s + \eta) \subseteq I_x$, $h(\varphi_x(t)) < 0$ for $s - \eta < t < s$, and $0 < h(\varphi_x(t))$ for $s < t < s + \eta$. Hence $s$ is the only crossing time in $(s - \eta, s + \eta)$.
   - (ii) If $c$, $d \in I_x$ and $c \le d$, then the set of all crossing times $t$ with $c \le t \le d$ is a finite set.
   - (iii) If $s < t$ and both are crossing times, then there is a smallest crossing time $s'$ among those greater than $s$, and $s' \le t$. Also there is a largest crossing time among those less than $t$, and it is at least $s$.
5. (Near a point of the ω-limit set) Let $x \in U$, suppose that every real number that is at least $0$ belongs to $I_x$, and let $y \in \omega_f(x)$ (the ω-limit set), $y \in \Sigma$ and $|a(y)| < r$. Then for every real number $T$ with $0 \le T$ and every positive $\varepsilon$ there is $t$ with $T < t$, $\varphi_x(t) \in \Sigma$ and $\lVert \varphi_x(t) - y \rVert < \varepsilon$.
:::

## 직관

강을 가로질러 줄을 하나 쳐 두었다고 생각해 봅시다. 줄의 어느 곳에서나 물이 같은 쪽으로 줄을 넘어 흐르면 그 줄이 횡단 선분입니다. $\nu$는 물이 넘어가는 쪽이고, 줄 자체는 $\nu$에 수직인 $J\nu$ 쪽으로 뻗어 있습니다. 넘어가기만 하면 되고 줄에 수직으로 넘을 필요는 없습니다. 그래서 조건은 $f(z)$가 $\nu$와 나란하다는 것이 아니라 $\langle f(z), \nu \rangle$가 양수라는 것입니다.

줄에서는 두 수만 보면 됩니다. 자리 $a(z)$는 줄을 따라 잰 위치이고, 높이 $h(z)$는 줄을 이미 넘었는지($h(z) > 0$) 아직 넘지 않았는지($h(z) < 0$)를 말해 줍니다. 해가 줄을 지날 때마다 높이는 음수에서 양수로 바뀝니다((4)의 (i)). 반대로 바뀌는 일은 없습니다.

(3)은 줄 위의 점 $z_0$ 바로 옆에 떨어진 나뭇잎 이야기입니다. 물살이 그 근처에서 모두 $\nu$ 쪽을 향하므로, 나뭇잎은 곧 줄을 넘거나 조금 전에 넘었습니다. 어느 쪽이든 짧은 시간 안에 넘는 시각은 하나뿐이고, 나뭇잎을 조금 옮겨 놓으면 그 시각도 조금만 바뀝니다. 아래 증명은 음함수 정리를 쓰지 않습니다. 높이가 순증가이므로 부호만 보면 됩니다.

(5)에서 $y$가 줄의 끝이 아니라고 한 데에는 까닭이 있습니다. $y$ 옆을 지나는 해가 끝점의 바깥으로 비켜 지나갈 수 있기 때문입니다. 아래의 반례가 그런 경우입니다. 끝점이 문제가 될 때는 (2)의 (ii)로 줄을 조금 늘리면 됩니다.

## 성질의 증명

:::proof
"흐름 (n)"은 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 번호이다. 모든 $x \in U$와 $z_0 \in \mathbb{R}^2$에 대하여, $t \in I_x$에서의 값이 $\langle \varphi_x(t) - z_0, \nu \rangle$인 함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3), (4)와 흐름 (1)에 의해 미분가능하고 그 도함수는 $\langle f(\varphi_x(t)), \nu \rangle$이다. $\varphi_x$는 같은 항목의 (2)에 의해 연속이다. 또 $f$가 연속이므로 $z \in U$에서의 값이 $\langle f(z), \nu \rangle$인 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 연속이고, 단위벡터 $w$와 $z$, $z' \in \mathbb{R}^2$에 대하여 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $|\langle z - z', w \rangle| \le \lVert z - z' \rVert$이다. 이것을 (코)라 부른다.

**(1)의 (i)** [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (6)에 의해 $\nu$, $J\nu$는 정규직교 기저이고 모든 $z$에서 $z = p + h(z)\nu + a(z)J\nu$이다. $z = p + sJ\nu$이면 $h(z) = 0$이고 $a(z) = s$이다. 따라서 $z \in \Sigma$인 것은 정확히 $h(z) = 0$이고 $|a(z)| \le r$일 때이다. $\Sigma$는 볼록집합 $\{s \in \mathbb{R} : -r \le s \le r\}$를 선형사상으로 옮긴 뒤 $p$만큼 평행이동한 것이므로 [[convex-set|볼록집합]]의 (2)에 의해 볼록하다. $s$에서의 값이 $p + sJ\nu$인 함수는 연속이므로(ℝᵐ 값 함수의 연속의 (4)의 (ii)) $\Sigma$는 콤팩트 집합 $[-r, r]$의 연속인 상이고, [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 콤팩트이다. $z \in \Sigma$이면 $\langle f(z), \nu \rangle \ne 0$이므로 $f(z) \ne 0$이다.

**(1)의 (ii)** $J$가 선형이므로 $J(-\nu) = -J\nu$이고, $s$가 $-r \le s \le r$을 움직이면 $-s$도 같은 범위를 움직이므로 두 집합은 같다. $\langle -f(z), -\nu \rangle = \langle f(z), \nu \rangle$이고, 흐름 (6)에 의해 $-f$도 가정을 만족한다. $\langle z - p, -J\nu \rangle = -a(z)$이고 $\langle z - p, -\nu \rangle = -h(z)$이다.

**(2)의 (i)** $U$가 열린집합이고 $\langle f(z), \nu \rangle$가 $z$에 대하여 연속이므로, 양수 $\rho$가 있어 $B(p, \rho) \subseteq U$이고 이 공의 모든 점 $z$에서 $0 < \langle f(z), \nu \rangle$이다. $r = \rho/2$로 두면 $|s| \le r$일 때 $\lVert (p + sJ\nu) - p \rVert = |s| < \rho$이다. $f(p) \ne 0$이고 $\nu = \lVert f(p) \rVert^{-1}f(p)$이면 $\nu$는 단위벡터이고 $\langle f(p), \nu \rangle = \lVert f(p) \rVert > 0$이다.

**(2)의 (ii)** 두 끝점 $q_1 = p + rJ\nu$와 $q_2 = p - rJ\nu$는 $U$의 점이고 거기에서 $\langle f(\cdot), \nu \rangle$는 양수이다. (i)에서처럼 양수 $\rho$가 있어 $B(q_1, \rho)$와 $B(q_2, \rho)$는 $U$에 포함되고 그 모든 점에서 $\langle f(\cdot), \nu \rangle$가 양수이다. $r' = r + \rho/2$라 하자. $|s| \le r$이면 $p + sJ\nu \in \Sigma$이고, $r < |s| \le r'$이면 $p + sJ\nu$와 $q_1$, $q_2$ 가운데 하나와의 거리는 $|s| - r \le \rho/2 < \rho$이다. 어느 경우나 이 점은 $U$에 들고 거기에서 $\langle f(\cdot), \nu \rangle$는 양수이다.

**(3)** $U$가 열린집합이고 $\langle f(\cdot), \nu \rangle$가 연속이므로 $0 < \rho \le \varepsilon$인 $\rho$가 있어 $B(z_0, \rho) \subseteq U$이고 이 공의 모든 점에서 $\langle f(\cdot), \nu \rangle$가 양수이다. $x \in U$에 대하여 $t \in I_x$에서의 값이 $\langle \varphi_x(t) - z_0, \nu \rangle$인 함수를 $u_x$라 하자. $\varphi_{z_0}$은 연속이고 $I_{z_0}$은 $0$을 품고 최댓값도 최솟값도 갖지 않는 구간이므로(흐름 (1)), $0 < \tau_0 \le \varepsilon$인 $\tau_0$이 있어 $[-\tau_0, \tau_0] \subseteq I_{z_0}$이고 $|t| \le \tau_0$이면 $\lVert \varphi_{z_0}(t) - z_0 \rVert < \rho/2$이다. 이 구간에서 $u_{z_0}' > 0$이므로 $u_{z_0}$은 순증가이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)) $u_{z_0}(0) = 0$이다. 따라서 $m = \min\{-u_{z_0}(-\tau_0),\ u_{z_0}(\tau_0)\}$은 양수이다. 흐름 (3)의 (i)을 $a = -\tau_0$, $b = \tau_0$에 쓰면 양수 $\delta_1$과 $0 \le C$인 $C$가 있어, $\lVert x - z_0 \rVert < \delta_1$이면 $x \in U$, $[-\tau_0, \tau_0] \subseteq I_x$이고 $|t| \le \tau_0$에서
$$
\begin{aligned}
&\lVert \varphi_x(t) - \varphi_{z_0}(t) \rVert \\
&\quad \le C\lVert x - z_0 \rVert
\end{aligned}
$$
이다. $\delta_1$, $\dfrac{\rho}{2(C + 1)}$, $\dfrac{m}{C + 1}$ 가운데 가장 작은 것을 $\delta$라 하자. $x \in B(z_0, \delta)$이면 위 식의 오른쪽 변은 $\rho/2$보다도 $m$보다도 작다.

*(i)* $|t| \le \tau_0$이면 $\lVert \varphi_x(t) - z_0 \rVert < \rho/2 + \rho/2 = \rho \le \varepsilon$이다.

*(ii)* (i)의 계산에 의해 $|t| \le \tau_0$이면 $\varphi_x(t) \in B(z_0, \rho)$이므로 $u_x'(t) > 0$이고 $u_x$는 $[-\tau_0, \tau_0]$에서 순증가이다. (코)에 의해 $|u_x(\pm\tau_0) - u_{z_0}(\pm\tau_0)| < m$이므로 $u_x(-\tau_0) < 0 < u_x(\tau_0)$이다. [[intermediate-value-theorem|사잇값 정리]]의 (3)에 의해 $u_x(t) = 0$인 $t \in (-\tau_0, \tau_0)$이 있고, 순증가이므로 하나뿐이다.

*(iii)* $x_0 \in B(z_0, \delta)$이고 $\eta$가 양수라 하자. $\eta$를 줄여 $\tau(x_0) - \eta$와 $\tau(x_0) + \eta$가 $[-\tau_0, \tau_0]$에 든다고 해도 된다. $u_{x_0}(\tau(x_0) - \eta) < 0 < u_{x_0}(\tau(x_0) + \eta)$이다. 흐름 (4)의 (ii)와 (코)에 의해, $x_0$에 충분히 가까운 $x \in B(z_0, \delta)$에서는 두 시각에서의 $u_x$의 값이 $u_{x_0}$의 값과 부호가 같다. 그런 $x$에서 $u_x$는 순증가이므로 $\tau(x_0) - \eta < \tau(x) < \tau(x_0) + \eta$이다. 따라서 $\tau$는 연속이다. $\langle x - z_0, \nu \rangle = 0$이면 $u_x(0) = 0$이므로 $\tau(x) = 0$이다.

*(iv)* $h(z_0) = 0$이므로 $h(\varphi_x(t)) = u_x(t)$이다. $\varphi_x(t) \in \Sigma$이면 (1)의 (i)에 의해 $u_x(t) = 0$이므로 $t = \tau(x)$이다. 거꾸로 $t = \tau(x)$이면 $h(\varphi_x(t)) = 0$이고, (코)와 (i)에 의해 $|a(\varphi_x(t))| \le |a(z_0)| + \lVert \varphi_x(t) - z_0 \rVert < |a(z_0)| + \varepsilon \le r$이므로 $\varphi_x(t) \in \Sigma$이다.

**(4)의 (i)** $t \in I_x$에서의 값이 $h(\varphi_x(t))$인 함수의 도함수는 $\langle f(\varphi_x(t)), \nu \rangle$이고, 이것은 연속이며 $s$에서 양수이다. $I_x$에는 최댓값도 최솟값도 없으므로 양수 $\eta$가 있어 $(s - \eta, s + \eta) \subseteq I_x$이고 이 구간에서 도함수가 양수이다. 따라서 $h(\varphi_x(t))$는 이 구간에서 순증가이고, $h(\varphi_x(s)) = 0$이다. $t \ne s$이면 $h(\varphi_x(t)) \ne 0$이므로 $t$는 지나는 시각이 아니다.

**(4)의 (ii)** $D = \{t \in \mathbb{R} : c \le t \le d\}$라 하고, $D$에 드는 지나는 시각 전체의 집합을 $E$라 하자. $\Sigma$는 콤팩트이므로 [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (3)에 의해 닫힌집합이고, $E$는 연속함수 $\varphi_x|_D$에 의한 $\Sigma$의 역상이므로 $D$에서 닫힌집합이다. $D$는 [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (2)에 의해 콤팩트이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (1)에 의해 $E$는 콤팩트이다. (i)에 의해 $s \in E$마다 $E \cap (s - \eta, s + \eta) = \{s\}$인 양수 $\eta$가 있으므로, $E$의 부분공간 위상에서 한 점 집합은 모두 열린집합이고 따라서 $E$의 모든 부분집합이 열린집합이다. 이산위상에서 콤팩트인 집합은 유한집합이므로([[compact-space|열린 덮개와 콤팩트 공간]]의 (8)의 (iv)) $E$는 유한집합이다.

**(4)의 (iii)** (ii)에 의해 $s \le t' \le t$인 지나는 시각 $t'$ 전체는 유한집합이다. 거기에서 $s$를 뺀 집합은 $t$를 품는 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1), (3)에 의해 최솟값 $s'$을 갖는다. $s$보다 큰 지나는 시각은 $t$ 이하이면 $s'$ 이상이고 $t$보다 크면 $s'$보다 크다. $t$를 뺀 집합의 최댓값이 둘째 문장의 시각이다.

**(5)** $\varepsilon' = \min\{\varepsilon,\ r - |a(y)|\}$는 양수이다. $z_0 = y$와 $\varepsilon'$에 (3)을 써서 $\tau_0$, $\delta$, $\tau$를 얻는다. ω-극한집합의 정의에 의해 $T + \tau_0 \le t'$이고 $\lVert \varphi_x(t') - y \rVert < \delta$인 $t'$이 있다. $x' = \varphi_x(t')$이라 하고 $t = t' + \tau(x')$이라 하자. $-\tau_0 < \tau(x')$이므로 $T < t$이다. 흐름 (2)에 의해 $\varphi_x(t) = \varphi_{x'}(\tau(x'))$이고, (3)의 (iv)와 (i)에 의해 이 점은 $\Sigma$에 들고 $y$와의 거리가 $\varepsilon'$보다 작다.
:::

## 예시와 반례

:::example[원점 둘레를 도는 방정식의 횡단 선분]
$U = \mathbb{R}^2$이고 $f(x) = Jx = (-x_2, x_1)$이라 합시다. $p = 2e_1$, $\nu = e_2$로 두면 $J\nu = -e_1$이고, 반지름 $r$의 선분은 $e_1$축 위의 $2 - r$과 $2 + r$ 사이입니다. 선분의 점 $z = z_1e_1$에서 $\langle f(z), e_2 \rangle = z_1$이므로, 이 선분이 횡단 선분인 것은 정확히 $r < 2$일 때입니다. $r = 2$이면 끝점이 평형점 $0$입니다.

$r = 1$이라 합시다. [[flow-examples|흐름의 예]]의 (5)에 의해 해는 원점이 중심인 원 위를 $2\pi$마다 한 바퀴 돕니다. $1 \le \lVert x \rVert \le 3$이면 $\varphi_x$는 $2\pi$ 간격으로 이 선분을 지나고, 지나는 자리는 늘 같은 점 $\lVert x \rVert e_1$입니다. 길이가 유한한 시간 동안에는 유한 번만 지나지만((4)의 (ii)), 지나는 시각 전체는 무한히 많습니다. $\lVert x \rVert < 1$이거나 $\lVert x \rVert > 3$이면 한 번도 지나지 않습니다.
:::

:::counterexample[해를 따라 놓인 선분]
$U = \mathbb{R}^2$이고 모든 $x$에서 $f(x) = e_1$이라 합시다. $\nu = e_2$로 두고 $e_1$축 위의 $-1$과 $1$ 사이의 선분을 잡으면, 모든 점에서 $\langle f(z), \nu \rangle = 0$이므로 횡단 선분이 아닙니다. $x = 0$에서 출발한 해 $\varphi_x(t) = te_1$은 $-1 \le t \le 1$인 모든 시각에 이 선분 위에 있습니다. 조건 $0 < \langle f(z), \nu \rangle$가 없으면 (4)의 (i)과 (ii)가 성립하지 않을 수 있다는 것을 보여 줍니다.
:::

:::counterexample[끝점에만 다가가는 해]
[[limit-cycle-example|단위원으로 다가가는 해]]의 방정식 $f(x) = (1 - \lVert x \rVert^2)x + Jx$를 생각합시다. $0 < c$이면 $\langle f(ce_1), e_2 \rangle = c$이므로, $\tfrac{1}{2}e_1$과 $e_1$을 잇는 선분은 중심이 $\tfrac{3}{4}e_1$, 방향이 $e_2$, 반지름이 $\tfrac{1}{4}$인 횡단 선분입니다. $\lVert x \rVert > 1$이면 그 항목의 (5)에 의해 $\omega_f(x)$는 단위원이고 끝점 $e_1$을 품습니다. 그런데 그 항목의 (3)의 식에 의해 $0 \le t$에서 $\lVert \varphi_x(t) \rVert > 1$이므로, 이 해는 $0$ 이상인 시각에 선분을 한 번도 지나지 않습니다. (5)의 $|a(y)| < r$은 이런 경우를 막습니다. 반지름을 $\tfrac{1}{2}$로 늘리면 $e_1$은 끝점이 아니게 되고, 해는 늘린 선분을 끝없이 지납니다.
:::

## 확인 질문

:::check[해가 횡단 선분을 어느 시각에 지났고, 그 뒤 다시 지났다. 두 시각 사이에 높이 $h(\varphi_x(t))$가 $0$인 시각이 또 있는가?]
있습니다. $s < t$가 지나는 두 시각이라 합시다. (4)의 (i)에 의해 $s$ 바로 뒤에서 높이는 양수이고 $t$ 바로 앞에서는 음수입니다. 사잇값 정리에 의해 그 사이에 높이가 $0$인 시각이 있습니다. 그 시각에 해는 선분을 양쪽으로 늘린 직선 위에 있습니다. 그 점이 선분 $\Sigma$ 안에 든다는 뜻은 아닙니다. 위의 원점 둘레를 도는 해에서 $r = 1$이면 그 사이에 해는 $-\lVert x \rVert e_1$을 지나고, 이 점은 $\Sigma$에 들지 않습니다.
:::

:::check[평형점 $p$를 중심으로 하는 횡단 선분은 왜 없는가? $p$ 바로 옆의 점에서는 어떤가?]
$f(p) = 0$이면 어느 단위벡터 $\nu$에서도 $\langle f(p), \nu \rangle = 0$이므로 조건이 $p$에서 깨집니다. $p$ 옆의 점 $q$가 평형점이 아니면 (2)의 (i)에 의해 $q$를 중심으로 하는 횡단 선분이 있습니다. 다만 횡단 선분은 평형점을 품지 않으므로, 두 점을 잇는 직선에 수직인 방향 $\nu$를 쓰는 선분이라면 반지름은 $\lVert q - p \rVert$보다 작아야 합니다.
:::
