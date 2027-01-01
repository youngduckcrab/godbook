---
title: 연속시간 선택 방정식
title_en: The Selection Equation in Continuous Time
aliases: [연속시간 선택 모형, 대칭인 복제자 방정식, 자연선택의 기본정리, continuous-time selection model, fundamental theorem of natural selection, symmetric replicator equation]
kind: theorem
field: mathematical-biology
msc: ["92D15", "34D05", "37C10"]
level: undergrad
summary: 대칭행렬이 정하는 복제자 방정식을 시간이 연속인 선택 방정식으로 읽는다. 평균 적합도의 변화율이 주변 적합도의 분산의 두 배임을 보이고, 평형점이 아닌 곳에서 출발하면 평균 적합도가 순증가하므로 주기해가 없고 해가 평형점들에 다가간다는 것을 증명한다.
requires: [set, subset, matrix, real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-over-a-finite-set, finite-set, derivative, derivative-and-monotonicity, limit-at-infinity, matrix-vector-product, standard-inner-product, compact-space, matrix-game, rules-for-k-times-continuously-differentiable-maps, equilibrium-and-stability, orbit-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, derivative-along-solutions, lasalle-invariance-principle, replicator-equation, folk-theorem-of-evolutionary-game-theory, hardy-weinberg-law, selection-equation]
proof: full
sources:
  - ref: burger-migration-selection
    loc: "2.4절 The continuous-time selection model, pp.14–16. 방정식은 식 (2.19) (p.15), 평형점의 비교는 식 (2.20)과 그 아래 (p.15), 평균 적합도는 식 (2.21) (p.15)과 그 계산 (p.16). 더해지는 적합도는 2.2절 식 (2.10) (p.10)"
    checked: original
    note: "(2.21)과 그 계산이 (1)의 등식이고, 출처도 대칭을 써서 한 줄로 적는다. 출처는 적합도를 m 으로 쓰고 출생률에서 사망률을 뺀 수로 둔다. 출처는 (2.20)처럼 W 의 성분을 1 에 작은 수를 더한 것으로 두었을 때 두 시간의 방정식이 같은 평형점을 갖는다고 말하고, 이 항목의 (5)는 같은 W 를 두 방정식에 쓴 것이다. 이산시간의 식을 늘려 이 방정식을 얻는 출처의 형식적인 극한은 다루지 않는다. 예시 '적합도가 더해질 때'의 적합도는 이산시간의 식 (2.10)에 적힌 더해지는 적합도와 같은 꼴이다."
  - ref: bratus-replicator-systems
    loc: "2.1절 식 (2.3) (p.38)과 그 아래의 A 가 대칭인 경우의 식 (p.39), 1.2절 독립 복제의 식 (1.6)과 그 계산 (pp.5–6)"
    checked: original
    note: "출처는 일반 행렬에서 평균 적합도의 변화율을 대칭 부분과 반대칭 부분으로 나누어 적고, 대칭이면 분산의 두 배가 되어 0 이상이라고 말한다. 이어서 평균 적합도가 줄지 않는 조건 아래에서 라살의 정리를 써서 해가 변화율이 0 인 집합 안의 가장 큰 불변집합으로 간다고 적는다(p.39). (3)의 증명이 그 길을 따른다. 출처의 p.38 은 평균 적합도의 변화를 피셔의 자연선택의 기본정리와 견준다. 예시 '적합도가 더해질 때'에서 얻는 방정식은 1.2절의 독립 복제와 같은 꼴이고, 출처도 그 평균의 변화율이 분산이라는 것을 적는다(p.6)."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고 $W$는 $(i, j)$ 성분이 $w_{i,j}$인 대칭 $n \times n$ 실[[matrix|행렬]], 곧 모든 $i$, $j$에서 $w_{i,j} = w_{j,i}$인 행렬이다. 성분은 음수여도 된다. $\operatorname{Mix}_n$은 [[matrix-game|행렬 게임]], $W$가 정하는 복제자 방정식 $x' = f(x)$와 그 최대 해 $\varphi_p$는 [[replicator-equation|복제자 방정식]]의 것이고, 평형점은 [[equilibrium-and-stability|평형점과 점근 안정]], 주기해는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]], $\omega_f(p)$는 [[omega-limit-set|ω-극한집합]]의 것이다. 대립유전자, 유전자형, 대립유전자 빈도는 [[hardy-weinberg-law|하디–바인베르크 법칙]]의 것이다.

**연속시간 선택 방정식.** $w_{i,j}$를 유전자형 $(i, j)$의 출생률에서 사망률을 뺀 수로 보고, $p \in \operatorname{Mix}_n$을 대립유전자 빈도로 본다. 이때 $W$가 정하는 복제자 방정식, 곧
$$
p_i' = p_i\bigl((Wp)_i - \bar w(p)\bigr)
$$
를 **연속시간 선택 방정식**(continuous-time selection equation)이라 한다. 여기서
$$
\bar w(p) = \langle p, Wp \rangle = \sum_{i=1}^{n} p_i\,(Wp)_i
$$
이다. 이 항목에서는 $w_{i,j}$를 적합도, $(Wp)_i$를 주변 적합도, $\bar w(p)$를 평균 적합도라 부른다. 이 적합도는 [[selection-equation|선택 방정식]]의 적합도와 달리 비가 아니라 빠르기이다.

$p \in \operatorname{Mix}_n$이라 하자. 복제자 방정식의 (1)에 의해 $\varphi_p$는 모든 실수에서 정해지고 그 값은 $\operatorname{Mix}_n$의 원소이다. 실수 $t$에서의 값이 $u(t) = \bar w(\varphi_p(t))$인 함수를 $u : \mathbb{R} \to \mathbb{R}$라 하자. 다음이 성립한다.

1. (변화율) $u$는 미분가능하고, 모든 실수 $t$에서 $q = \varphi_p(t)$라 하면
   $$
   u'(t) = 2\sum_{i=1}^{n} q_i\bigl((Wq)_i - \bar w(q)\bigr)^2 \ge 0
   $$
   이다. 등호는 정확히 $p$가 평형점일 때 성립한다.
2. (평균 적합도의 증가) $p$가 평형점이면 $u$는 상수함수이고, $p$가 평형점이 아니면 $u$는 순증가이다. 어느 경우에나 $t$가 $\infty$로 갈 때 $u(t)$는 수렴한다. 그 극한을 $\ell$이라 하자.
3. (해가 다가가는 곳) $\omega_f(p)$는 공집합이 아니고, 그 원소는 모두 $\operatorname{Mix}_n$에 드는 평형점이며 $\bar w$의 값이 $\ell$이다. 특히 $\operatorname{Mix}_n$에 드는 평형점이 유한 개이면, $t$가 $\infty$로 갈 때 $\varphi_p(t)$는 그 가운데 하나로 수렴한다.
4. (주기해와 최대점)
   - (i) $\varphi_p$는 주기해가 아니다.
   - (ii) 모든 $x \in \operatorname{Mix}_n$에서 $\bar w(x) \le \bar w(p)$이면 $p$는 평형점이다.
5. (이산시간과 견주기) $W$의 성분이 모두 $0$ 이상이고 $\bar w(p) > 0$이라 하자. $p$가 연속시간 선택 방정식의 평형점인 것은 정확히 선택 방정식의 함수 $F_W$에 대하여 $F_W(p) = p$일 때이다.
:::

:::english
$n$ is a natural number and $W$ is a symmetric real $n \times n$ matrix with $(i, j)$ entry $w_{i,j}$, that is, $w_{i,j} = w_{j,i}$ for all $i$, $j$. Entries may be negative. The set $\operatorname{Mix}_n$ is that of the entry on matrix games, and the replicator equation $x' = f(x)$ determined by $W$ and its maximal solution $\varphi_p$ are those of the entry on the replicator equation. Equilibrium points are as in the entry on equilibrium points and asymptotic stability, periodic solutions as in the entry on orbits and periodic solutions, and $\omega_f(p)$ as in the entry on the ω-limit set. Alleles, genotypes and allele frequencies are those of the entry on the Hardy–Weinberg law.

**The selection equation in continuous time.** Read $w_{i,j}$ as the birth rate minus the death rate of genotype $(i, j)$, and $p \in \operatorname{Mix}_n$ as allele frequencies. The replicator equation determined by $W$, namely
$$
p_i' = p_i\bigl((Wp)_i - \bar w(p)\bigr),
$$
is then called the **continuous-time selection equation**. Here
$$
\bar w(p) = \langle p, Wp \rangle = \sum_{i=1}^{n} p_i\,(Wp)_i.
$$
In this entry $w_{i,j}$ is called the fitness, $(Wp)_i$ the marginal fitness and $\bar w(p)$ the mean fitness. Unlike the fitness in the entry on the selection equation, this fitness is a rate and not a ratio.

Let $p \in \operatorname{Mix}_n$. By (1) of the entry on the replicator equation, $\varphi_p$ is defined at every real number and its values lie in $\operatorname{Mix}_n$. Let $u : \mathbb{R} \to \mathbb{R}$ be the function with value $u(t) = \bar w(\varphi_p(t))$ at $t$. Then the following hold.

1. (Rate of change) The function $u$ is differentiable, and for every real $t$, writing $q = \varphi_p(t)$,
   $$
   u'(t) = 2\sum_{i=1}^{n} q_i\bigl((Wq)_i - \bar w(q)\bigr)^2 \ge 0,
   $$
   with equality exactly when $p$ is an equilibrium point.
2. (Mean fitness increases) If $p$ is an equilibrium point, then $u$ is constant, and if $p$ is not an equilibrium point, then $u$ is strictly increasing. In either case $u(t)$ converges as $t$ tends to $\infty$. Let $\ell$ be the limit.
3. (Where solutions go) The set $\omega_f(p)$ is nonempty, and all its elements are equilibrium points in $\operatorname{Mix}_n$ at which $\bar w$ has the value $\ell$. In particular, if $\operatorname{Mix}_n$ contains only finitely many equilibrium points, then $\varphi_p(t)$ converges to one of them as $t$ tends to $\infty$.
4. (Periodic solutions and maximum points)
   - (i) $\varphi_p$ is not a periodic solution.
   - (ii) If $\bar w(x) \le \bar w(p)$ for every $x \in \operatorname{Mix}_n$, then $p$ is an equilibrium point.
5. (Comparison with discrete time) Suppose that all entries of $W$ are at least $0$ and $\bar w(p) > 0$. Then $p$ is an equilibrium point of the continuous-time selection equation exactly when $F_W(p) = p$ for the function $F_W$ of the selection equation.
:::

## 직관

세대가 또렷이 나뉘지 않고 늘 태어나고 죽는 집단에서는 빈도의 변화를 한 걸음이 아니라 빠르기로 적습니다. 주변 적합도가 평균보다 높은 대립유전자는 늘고 낮은 것은 줍니다. 식은 진화 게임의 복제자 방정식과 같고, 다른 점은 행렬이 대칭이라는 것뿐입니다. 유전자형 $(i, j)$와 $(j, i)$는 같은 몸이므로 적합도가 같습니다.

대칭 하나가 많은 것을 바꿉니다. 복제자 방정식의 해는 일반적으로 맴돌 수 있지만, 여기서는 평균 적합도가 오르막을 재는 높이가 됩니다. 평형점이 아닌 곳에서는 쉬지 않고 올라가므로 지나온 자리로 돌아올 수 없습니다.

얼마나 빨리 오르는지도 (1)이 알려 줍니다. 대립유전자 $i$를 확률 $q_i$로 뽑아 주변 적합도를 읽으면 그 평균이 $\bar w(q)$이고, 오른쪽의 합은 분산입니다. 평균 적합도는 이 분산의 두 배의 빠르기로 오릅니다. 지금 있는 대립유전자들의 주변 적합도가 모두 같은 곳에서는 분산이 $0$이고 평균 적합도가 오르지 않습니다. 이런 꼴의 명제를 흔히 피셔의 자연선택의 기본정리와 견줍니다. 여기서 증명하는 것은 위의 방정식에 대한 등식입니다.

한 걸음씩 가는 선택 방정식에서도 대칭이면 평균 적합도가 줄지 않지만, 그 증명에는 부등식을 여러 번 쓰는 수고가 듭니다. 시간이 연속이면 곱을 미분하는 것으로 끝납니다.

평균 적합도가 수렴한다고 해서 빈도가 한 점으로 간다는 것이 곧바로 나오지는 않습니다. 높이가 같은 평형점이 죽 이어져 있으면, 높이만 보아서는 해가 그 곁을 따라 천천히 움직이는 일을 막지 못합니다. 평형점이 유한 개이면 그럴 자리가 없습니다.

## 증명

:::idea
$\bar w$를 해를 따라 미분한다. 대칭 덕분에 그래디언트가 $2Wx$이고, 성장률의 평균이 $0$이라는 것을 쓰면 제곱의 합이 된다. 나머지는 라살의 불변 원리를 $-\bar w$에 쓰는 것이다.
:::

:::hint
$\partial_k \bar w(x)$를 계산한다. $w_{k,j}$와 $w_{j,k}$가 어디에 나오는지 본다.
:::

:::hint
$\sum_i q_i\bigl((Wq)_i - \bar w(q)\bigr) = 0$이다. 이것에 $\bar w(q)$를 곱해 빼도 합이 바뀌지 않는다.
:::

:::hint
(3)에서 유한집합인 ω-극한집합은 한 점이다.
:::

:::proof
$x \in \mathbb{R}^n$에서의 값이 $\langle x, Wx \rangle$인 함수도 $\bar w$로 쓴다. 이것은 좌표 함수의 곱의 상수배를 더한 것이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 연속미분가능하다. 복제자 방정식의 $f$는 $f_i(x) = x_i\bigl((Wx)_i - \bar w(x)\bigr)$이고 평형점과 점근 안정의 가정을 만족한다.

**(해를 따른 도함수)** $\bar w(x) = \sum_{i}\sum_{j} w_{i,j}x_ix_j$이므로 모든 $k$에서
$$
\begin{aligned}
\partial_k \bar w(x) &= \sum_{j=1}^{n} w_{k,j}\,x_j + \sum_{i=1}^{n} w_{i,k}\,x_i \\
&= 2(Wx)_k
\end{aligned}
$$
이다. 둘째 등호에서 $w_{i,k} = w_{k,i}$를 썼다. [[derivative-along-solutions|해를 따른 도함수]] $\bar w_f(x) = \sum_k \partial_k\bar w(x)\,f_k(x)$는
$$
\bar w_f(x) = 2\sum_{i=1}^{n} (Wx)_i\,x_i\bigl((Wx)_i - \bar w(x)\bigr)
$$
이다. $x \in \operatorname{Mix}_n$이면 $\sum_i x_i = 1$이므로
$$
\begin{aligned}
&\sum_{i=1}^{n} x_i\bigl((Wx)_i - \bar w(x)\bigr) \\
&\quad = \bar w(x) - \bar w(x) = 0
\end{aligned}
$$
이다. 이 등식에 $2\bar w(x)$를 곱해 앞의 식에서 빼면 모든 $x \in \operatorname{Mix}_n$에서
$$
\bar w_f(x) = 2\sum_{i=1}^{n} x_i\bigl((Wx)_i - \bar w(x)\bigr)^2
$$
이다. 이 식을 (가)라 하자. 모든 항이 $0$ 이상이므로 $\bar w_f(x) \ge 0$이다. $\bar w_f(x) = 0$인 것은 정확히 $x_i > 0$인 모든 $i$에서 $(Wx)_i = \bar w(x)$일 때이고, 복제자 방정식의 (3)의 (i)에 의해 이것은 정확히 $x$가 평형점일 때이다.

**(1)** 해를 따른 도함수와 제일적분의 (1)에 의해 $u$는 미분가능하고 $u'(t) = \bar w_f(\varphi_p(t))$이다. $q = \varphi_p(t) \in \operatorname{Mix}_n$이므로 (가)에서 식과 부등식을 얻는다. 등호는 정확히 $\varphi_p(t)$가 평형점일 때 성립한다. 해의 궤도와 주기해의 (4)의 (ii)에 의해 $\varphi_p(t)$가 평형점이면 $p$가 평형점이고, 거꾸로 $p$가 평형점이면 $\varphi_p(t) = p$이다.

**(2)** $p$가 평형점이면 $\varphi_p$가 상수이므로 $u$도 상수이다. $p$가 평형점이 아니면 (1)에 의해 모든 $t$에서 $u'(t) > 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $u$는 순증가이다. 수렴은 (3)의 증명에서 보인다.

**(3)** [[lasalle-invariance-principle|라살의 불변 원리]]의 (1)을 $O = U = \mathbb{R}^n$, $V = -\bar w$, $K = \operatorname{Mix}_n$, $x = p$, $t_1 = 0$으로 쓴다. $\operatorname{Mix}_n$은 행렬 게임의 (1)의 (ii)에 의해 콤팩트이고, 모든 $y \in \operatorname{Mix}_n$에서 $V_f(y) = -\bar w_f(y) \le 0$이며, 모든 $t$에서 $\varphi_p(t) \in \operatorname{Mix}_n$이므로 가정이 성립한다. 그 (ii)에 의해 $-u(t)$는 $t$가 $\infty$로 갈 때 수렴하므로 $u(t)$도 수렴한다. 극한이 $\ell$이면 모든 $y \in \omega_f(p)$에서 $\bar w(y) = \ell$이다. 그 (i)에 의해 $\omega_f(p)$는 공집합이 아니고 $\operatorname{Mix}_n$에 포함된다. 그 (iii)에 의해 모든 $y \in \omega_f(p)$에서 $\bar w_f(y) = 0$이므로 $y$는 평형점이다.

$\operatorname{Mix}_n$에 드는 평형점이 유한 개이면 $\omega_f(p)$는 유한집합이다. [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (6)에 의해 $\omega_f(p) = \{y\}$인 평형점 $y$가 있고 $\varphi_p(t)$는 $y$로 수렴한다. $y \in \operatorname{Mix}_n$이다.

**(4)** (i) $\varphi_p$가 주기해라 하자. 그러면 $p$는 평형점이 아니고 $\varphi_p(T) = p$인 양수 $T$가 있다. 이때 $u(T) = u(0)$인데, (2)에 의해 $u$는 순증가이므로 모순이다.

(ii) $p$가 평형점이 아니면 (2)에 의해 $u(0) < u(1)$이다. 곧 $x = \varphi_p(1) \in \operatorname{Mix}_n$에서 $\bar w(p) < \bar w(x)$이므로 가정에 어긋난다.

**(5)** 복제자 방정식의 (3)의 (i)에 의해 $p$가 평형점인 것은 정확히 $p_i > 0$인 모든 $i$에서 $(Wp)_i = \bar w(p)$일 때이다. 가정에 의해 $p \in \mathcal{D}_W$이므로, 선택 방정식의 (4)에 의해 이것은 $F_W(p) = p$와 동치이다.
:::

## 예시와 반례

:::example[이형접합이 나을 때]
$W = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이라 합시다. $p = (x, 1 - x)$이면 $Wp = (1 - x, x)$이고 $\bar w(p) = 2x(1 - x)$입니다. $p = \left(\frac14, \frac34\right)$에서는 $\bar w(p) = \frac38$이므로 (1)의 식은 $t = 0$에서
$$
\begin{aligned}
u'(0) &= 2\Bigl(\tfrac14\bigl(\tfrac34 - \tfrac38\bigr)^2 + \tfrac34\bigl(\tfrac14 - \tfrac38\bigr)^2\Bigr) \\
&= 2 \cdot \tfrac{12}{256} = \tfrac{3}{32}
\end{aligned}
$$
입니다. $\operatorname{Mix}_2$의 평형점은 $e_1$, $e_2$, $\left(\frac12, \frac12\right)$의 셋이고 평균 적합도는 차례로 $0$, $0$, $\frac12$입니다. $0 < x < 1$에서 출발하면 평균 적합도가 양수이고 줄지 않으므로 $e_1$이나 $e_2$로는 갈 수 없습니다. 따라서 (3)에 의해 해는 $\left(\frac12, \frac12\right)$로 갑니다.
:::

:::example[적합도가 더해질 때]
$g \in \mathbb{R}^n$이고 모든 $i$, $j$에서 $w_{i,j} = g_i + g_j$라 합시다. $p \in \operatorname{Mix}_n$에서 $\bar g = \langle g, p \rangle$로 쓰면 $(Wp)_i = g_i + \bar g$이고 $\bar w(p) = 2\bar g$이므로, 방정식은 $p_i' = p_i(g_i - \bar g)$가 됩니다. 대립유전자마다 점수가 정해져 있는 반수체의 모습입니다. 복제자 방정식의 (4)로 두 빈도의 비를 구해 정리하면 해는
$$
\varphi_{p,i}(t) = \frac{p_i\,e^{g_it}}{\sum_{j=1}^{n} p_j\,e^{g_jt}}
$$
입니다. (1)의 등식을 $2$로 나누면 $\bar g$의 변화율이 $\sum_i p_i(g_i - \bar g)^2$, 곧 점수의 분산과 같다는 말이 됩니다. 평균 적합도 앞의 $2$는 한 몸에 대립유전자가 둘 있어서 생긴 것입니다.
:::

:::example[평형점이 끝없이 많을 때]
$W = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$이라 합시다. $1$과 $2$는 이름만 다르고 적합도가 같습니다. 그래서 $0 \le a \le \frac12$인 모든 $a$에서 $\left(a, \frac12 - a, \frac12\right)$은 평형점입니다. 유한 개라는 (3)의 가정은 성립하지 않습니다. 그래도 이 예에서는 해가 수렴합니다. $p$의 성분이 모두 양수이면 $1$과 $2$의 비율의 비는 변하지 않고, 둘의 합은 첫째 예의 첫 성분과 같은 방정식을 따라 $\frac12$로 갑니다. 극한은 $\left(\frac{p_1}{2(p_1 + p_2)}, \frac{p_2}{2(p_1 + p_2)}, \frac12\right)$이고 출발점에 따라 다릅니다.
:::

:::counterexample[대칭이 아니면 평균 적합도가 줄 수 있다]
$A = \begin{pmatrix} 2 & 4 \\ 1 & 3 \end{pmatrix}$이 정하는 복제자 방정식을 봅시다. $p = (x, 1 - x)$이면 $Ap = (4 - 2x, 3 - 2x)$이고 $\langle p, Ap \rangle = 3 - x$입니다. 따라서 $x' = x\bigl((4 - 2x) - (3 - x)\bigr) = x(1 - x)$입니다. $0 < x < 1$이면 $x$는 늘고 평균 $3 - x$는 줄어듭니다. $1$은 누구를 만나든 $2$보다 $1$만큼 더 얻지만, $1$이 늘수록 모두의 이득이 줄기 때문입니다.
:::

## 확인 질문

:::check[모든 적합도에 같은 수 c 를 더하면 해는 어떻게 바뀔까요?]
바뀌지 않습니다. $p \in \operatorname{Mix}_n$이면 모든 주변 적합도와 평균 적합도에 똑같이 $c$가 더해져 차이가 그대로입니다. 복제자 방정식의 (2)에서 확인한 것입니다. 그래서 적합도가 음수여도 괜찮습니다. 이산시간의 선택 방정식에서는 비를 쓰므로 같은 수를 더하면 한 걸음의 크기가 달라질 수 있습니다.
:::

:::check[(4)의 (ii)의 역은 성립할까요?]
성립하지 않습니다. 첫째 예의 $e_1$은 평형점이지만 그곳의 평균 적합도 $0$은 가장 작은 값입니다. 없는 대립유전자는 저절로 생기지 않으므로, 대립유전자가 하나뿐인 빈도는 언제나 평형점입니다.
:::

:::check[안쪽에서 출발한 해가 수렴하면 극한에서 없는 대립유전자의 주변 적합도는 평균보다 클 수 있을까요?]
클 수 없습니다. [[folk-theorem-of-evolutionary-game-theory|복제자 방정식의 평형점과 내시 균형]]의 (3)에 의해, 극한 $\hat x$에서는 모든 $k$에 대하여 $(W\hat x)_k \le \bar w(\hat x)$입니다. 첫째 예의 해가 $e_1$로 가지 않는 것을 이것으로도 알 수 있습니다. $e_1$에서 $2$의 주변 적합도는 $1$이고 평균 적합도는 $0$입니다.
:::
