---
title: 무한으로 가는 흐름
title_en: Flows to Infinity
aliases: [무한으로 가는 흐름, 무한으로 가는 단위 흐름, 흐름으로 하는 되돌아옴의 판정, 에너지가 유한한 흐름, flow to infinity, unit flow to infinity, flow criterion for transience]
kind: theorem
field: probability
msc: ["60J45", "31C20", "05C21"]
level: undergrad
summary: 점이 무한히 많은 연결 회로망에서 한 점 o 에서만 나와 무한으로 빠져나가는 흐름을 정의하고, 에너지가 유한한 단위 흐름이 있는 것은 정확히 되돌아오지 않는 회로망일 때라는 것을 증명한다. 그런 흐름의 에너지의 최솟값은 o 와 무한 사이의 유효저항이고, 그 값을 갖는 흐름은 o 에 닿을 확률을 전위로 하는 전류에서 꼭 하나 나온다.
requires: [weighted-network, path-space-of-a-network, harmonic-function-on-a-network, hitting-probability-in-a-network, greens-identity-on-a-network, effective-conductance, energy-on-a-network, thomson-principle, recurrent-network, escape-to-infinity, sum-over-a-finite-set, series-indexed-from-zero, upper-bound-and-supremum, least-upper-bound-property, limit-of-sum-and-product, limits-preserve-inequalities, monotone-convergence-theorem, well-ordering-principle, injective-surjective-bijective, examples-of-networks]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "2.4.6 Solving the type problem by flows: a variant of the cutting method (p.110–111), Exercise 2.4.8 (p.111); 2.4.7 (p.114); 1.3.5 Currents minimize energy dissipation (p.48)"
    checked: original
    note: "출처 p.111 은 0 에서 무한으로 가는 흐름을 (a) j_xy = j_yx, (b) x ≠ 0 이면 Σ_y j_xy = 0 으로 정의한다. (a)는 인쇄본에 이렇게 적혀 있는데 부호가 빠진 것이다. 유한한 경우의 흐름(1.3.5, p.48)처럼 j_xy = −j_yx 여야 한다. 에너지는 (1/2) Σ_{x,y} j_xy² R_xy 이다. 같은 쪽의 Theorem 은 0 에서 무한까지의 유효저항이 무한으로 가는 아무 단위 흐름의 에너지 이하라는 것이고, 흐름을 유한한 그래프 G^(r) 로 제한해 단위 전류의 에너지와 견준다. (2)가 이 정리이고 증명도 같은 길이다. p.110 은 유한한 에너지의 단위 흐름을 만들면 transient 임을 보이기에 충분하다고 적는다. 거꾸로 되돌아오지 않는 회로망에 그런 흐름이 있다는 (3)은 유한집합 바깥과의 전압이 단조증가한다는 것과 그 극한이 닿을 확률이라는 (1)로 보였다. p.114 는 2차원 격자에서 만든 단위 흐름의 에너지가 무한대이고 그럴 수밖에 없다고 적는다. 반례 '단위 흐름은 있지만 에너지가 유한하지 않은 회로망'과 같은 현상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 연결 회로망, $c_o$, $D_r(o)$는 [[weighted-network|회로망과 전도도]]의 것이고, $\mathbf{E}(K)$, $(V, c)$ 위의 반대칭 함수, 나가는 양 $\operatorname{net}_\theta(x)$는 [[greens-identity-on-a-network|회로망의 부분합 공식]]의 것이며, $\mathrm{L}_c$는 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 것이다. 전압 $u_{A,B}$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이고, $\operatorname{hit}(x, o)$와 되돌아오는 회로망, 되돌아오지 않는 회로망은 [[recurrent-network|되돌아오는 회로망]]의 것이며, $\operatorname{Ceff}_\infty(o)$와 $\operatorname{Reff}_\infty(o)$는 [[escape-to-infinity|무한으로 벗어날 확률과 유효 전도도]]의 것이다. 상한은 [[upper-bound-and-supremum]]의 것이다. $(V, c)$가 연결 회로망이고 **$V$가 무한집합**이며 $o \in V$라 하자.

**무한으로 가는 흐름.** $(V, c)$ 위의 반대칭 함수 $\theta$가 $x \ne o$인 모든 $x \in V$에서 $\operatorname{net}_\theta(x) = 0$일 때 $\theta$를 $o$에서 **무한으로 가는 흐름**(flow from $o$ to infinity)이라 하고, 실수 $\operatorname{net}_\theta(o)$를 그 **세기**라 한다. 세기가 $1$이면 **단위 흐름**이라 한다. 두 집합 $A$, $B$ 사이의 흐름과 달리 흐름이 들어가는 점은 없다. "무한으로"는 $o$ 말고는 어느 점에서도 흐름이 생기거나 없어지지 않는다는 뜻일 뿐이다.

**에너지.** $(V, c)$ 위의 반대칭 함수 $\theta$와 $V$의 유한 부분집합 $K$에 대하여
$$
\operatorname{En}_K(\theta) = \frac{1}{2} \sum_{(x, y) \in \mathbf{E}(K)} \frac{\theta(x, y)^2}{c(x, y)}
$$
으로 쓴다. 어떤 실수 $H$가 있어 모든 유한 부분집합 $K$에서 $\operatorname{En}_K(\theta) \le H$일 때 $\theta$의 **에너지가 유한하다**고 하고, 수 $\operatorname{En}_K(\theta)$ 전체의 집합의 상한을 $\operatorname{En}_\infty(\theta)$로 쓰고 $\theta$의 **에너지**라 한다. 에너지가 유한하지 않으면 이 기호를 쓰지 않는다. $K \subseteq K'$이면 $\operatorname{En}_K(\theta) \le \operatorname{En}_{K'}(\theta)$이다.

다음이 성립한다. 아래에서 $h(x) = \operatorname{hit}(x, o)$ $(x \in V)$이고, $0$ 이상인 정수 $r$에 대하여 $u_r = u_{\{o\}, V - D_r(o)}$이다.

1. (전압의 극한)
   - (i) 모든 $x \in V$와 $r$에서 $u_r(x) \le u_{r+1}(x) \le h(x)$이고 $\lim_{r \to \infty} u_r(x) = h(x)$이다.
   - (ii) $x \ne o$이면 $\mathrm{L}_c h(x) = 0$이고, $\mathrm{L}_c h(o) = \operatorname{Ceff}_\infty(o)$이다.
2. (흐름이 있으면) $\theta$가 $o$에서 무한으로 가는 세기 $s$인 흐름이고 에너지가 유한하면
   $$
   s^2 \le \operatorname{Ceff}_\infty(o)\, \operatorname{En}_\infty(\theta)
   $$
   이다. 따라서 $s \ne 0$이면 $(V, c)$는 되돌아오지 않는 회로망이고 $\operatorname{Reff}_\infty(o) \le \dfrac{\operatorname{En}_\infty(\theta)}{s^2}$이다. 특히 $\theta$가 단위 흐름이고 모든 $K$에서 $\operatorname{En}_K(\theta) \le H$이면 $H > 0$이고, $\operatorname{Reff}_\infty(o) \le H$이며, $o$로 돌아오지 않을 확률 $1 - F(o)$는 $\dfrac{1}{c_o H}$ 이상이다.
3. (되돌아오지 않으면) $(V, c)$가 되돌아오지 않는 회로망이라 하자.
   $$
   \begin{aligned}
   &\theta_o(x, y) = \operatorname{Reff}_\infty(o)\, c(x, y) \\
   &\qquad\qquad \cdot \bigl(h(x) - h(y)\bigr)
   \end{aligned}
   $$
   로 정하면 $\theta_o$는 $o$에서 무한으로 가는 단위 흐름이고, 에너지가 유한하며 $\operatorname{En}_\infty(\theta_o) = \operatorname{Reff}_\infty(o)$이다. 따라서 $o$에서 무한으로 가는, 에너지가 유한한 단위 흐름의 에너지 가운데 가장 작은 것은 $\operatorname{Reff}_\infty(o)$이다. 에너지가 이 값인 단위 흐름은 $\theta_o$뿐이다.
4. (판정) $(V, c)$가 되돌아오지 않는 회로망인 것은 정확히 $o$에서 무한으로 가는, 에너지가 유한한 단위 흐름이 있을 때이다. $o$를 어느 점으로 잡아도 같다.
5. (한 길로 가는 흐름) $0$ 이상인 정수 전체에서 $V$로의 단사 함수 $\omega$가 $\omega(0) = o$이고 모든 $j \ge 0$에서 $\omega(j + 1) \in \operatorname{nb}(\omega(j))$를 만족한다고 하자. $j$에서의 값이 $\frac{1}{c(\omega(j), \omega(j + 1))}$인 급수가 수렴하면 $(V, c)$는 되돌아오지 않는 회로망이고
   $$
   \begin{aligned}
   &\operatorname{Reff}_\infty(o) \\
   &\quad \le \sum_{j=0}^{\infty} \frac{1}{c(\omega(j), \omega(j + 1))}
   \end{aligned}
   $$
   이다. 급수는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 것이다.
:::

:::english
Networks, connected networks, $c_o$ and $D_r(o)$ are those of the entry on networks and conductances; $\mathbf{E}(K)$, antisymmetric functions on $(V, c)$ and the net flow $\operatorname{net}_\theta(x)$ are those of the entry on summation by parts on a network; $\mathrm{L}_c$ is that of the entry on harmonic functions on a network. Voltages $u_{A,B}$ are those of the entry on effective conductance and effective resistance; $\operatorname{hit}(x, o)$, recurrent networks and transient networks are those of the entry on recurrent networks; $\operatorname{Ceff}_\infty(o)$ and $\operatorname{Reff}_\infty(o)$ are those of the entry on escape to infinity and effective conductance. Let $(V, c)$ be a connected network with **$V$ infinite** and let $o \in V$.

**Flows to infinity.** An antisymmetric function $\theta$ on $(V, c)$ with $\operatorname{net}_\theta(x) = 0$ for all $x \in V$, $x \ne o$, is called a **flow from $o$ to infinity**, and the real number $\operatorname{net}_\theta(o)$ is its **strength**. If the strength is $1$, it is a **unit flow**. Unlike a flow between two sets $A$ and $B$, there is no point where the flow enters. "To infinity" only means that the flow is neither created nor destroyed at any point other than $o$.

**Energy.** For an antisymmetric function $\theta$ on $(V, c)$ and a finite subset $K$ of $V$ write
$$
\operatorname{En}_K(\theta) = \frac{1}{2} \sum_{(x, y) \in \mathbf{E}(K)} \frac{\theta(x, y)^2}{c(x, y)}.
$$
If there is a real $H$ with $\operatorname{En}_K(\theta) \le H$ for all finite subsets $K$, then $\theta$ is said to have **finite energy**, and the supremum of the set of all numbers $\operatorname{En}_K(\theta)$ is written $\operatorname{En}_\infty(\theta)$ and called the **energy** of $\theta$. If the energy is not finite, this symbol is not used. If $K \subseteq K'$, then $\operatorname{En}_K(\theta) \le \operatorname{En}_{K'}(\theta)$.

The following hold. Below, $h(x) = \operatorname{hit}(x, o)$ for $x \in V$, and $u_r = u_{\{o\}, V - D_r(o)}$ for integers $r \ge 0$.

1. (Limit of the voltages)
   - (i) For all $x \in V$ and $r$, $u_r(x) \le u_{r+1}(x) \le h(x)$, and $\lim_{r \to \infty} u_r(x) = h(x)$.
   - (ii) $\mathrm{L}_c h(x) = 0$ for $x \ne o$, and $\mathrm{L}_c h(o) = \operatorname{Ceff}_\infty(o)$.
2. (If there is a flow) If $\theta$ is a flow from $o$ to infinity of strength $s$ with finite energy, then
   $$
   s^2 \le \operatorname{Ceff}_\infty(o)\, \operatorname{En}_\infty(\theta).
   $$
   Hence if $s \ne 0$, then $(V, c)$ is a transient network and $\operatorname{Reff}_\infty(o) \le \dfrac{\operatorname{En}_\infty(\theta)}{s^2}$. In particular, if $\theta$ is a unit flow with $\operatorname{En}_K(\theta) \le H$ for all $K$, then $H > 0$, $\operatorname{Reff}_\infty(o) \le H$, and the probability $1 - F(o)$ of not returning to $o$ is at least $\dfrac{1}{c_o H}$.
3. (If the network is transient) Let $(V, c)$ be a transient network. Then
   $$
   \begin{aligned}
   &\theta_o(x, y) = \operatorname{Reff}_\infty(o)\, c(x, y) \\
   &\qquad\qquad \cdot \bigl(h(x) - h(y)\bigr)
   \end{aligned}
   $$
   defines a unit flow $\theta_o$ from $o$ to infinity with finite energy, and $\operatorname{En}_\infty(\theta_o) = \operatorname{Reff}_\infty(o)$. Hence the smallest energy of a finite-energy unit flow from $o$ to infinity is $\operatorname{Reff}_\infty(o)$. The only unit flow with this energy is $\theta_o$.
4. (Criterion) $(V, c)$ is a transient network if and only if there is a unit flow from $o$ to infinity with finite energy. This is the same whichever point $o$ is.
5. (A flow along one path) Let $\omega$ be an injective function from the integers $j \ge 0$ to $V$ with $\omega(0) = o$ and $\omega(j + 1) \in \operatorname{nb}(\omega(j))$ for all $j \ge 0$. If the series with value $\frac{1}{c(\omega(j), \omega(j + 1))}$ at $j$ converges, then $(V, c)$ is a transient network and
   $$
   \begin{aligned}
   &\operatorname{Reff}_\infty(o) \\
   &\quad \le \sum_{j=0}^{\infty} \frac{1}{c(\omega(j), \omega(j + 1))}.
   \end{aligned}
   $$
:::

## 직관

$o$에 물을 $1$만큼씩 붓고, 다른 점에서는 들어온 만큼 내보낸다고 합시다. 점이 유한 개라면 이런 일은 할 수 없습니다. 부은 물이 어디선가 고여야 하기 때문입니다. 점이 무한히 많으면 물을 끝없이 멀리 밀어 보낼 수 있습니다. 문제는 값입니다. 길이 좁으면 밀어 보내는 데 드는 에너지가 한없이 쌓이고, 길이 충분히 빨리 넓어지면 물을 넓게 펴서 유한한 에너지로 보낼 수 있습니다.

(4)는 유한한 에너지로 보낼 수 있는 것이 정확히 걷는 사람이 돌아오지 않을 수 있을 때라는 뜻입니다. 되돌아오지 않는다는 것을 보이려면 흐름을 하나만 만들면 됩니다. 가장 좋은 흐름일 필요가 없고, 확률을 계산할 필요도 없습니다.

(3)은 가장 좋은 흐름이 무엇인지 말합니다. 각 점의 전위를 "거기서 출발해 $o$에 닿을 확률"로 두면 됩니다. $o$에서는 $1$이고, 멀리 달아나기 쉬운 점일수록 낮습니다.

## 증명

:::idea
흐름이 있으면 유한집합 $D_r(o)$마다 톰슨 원리를 쓰고 $r$을 키운다. 거꾸로는 유한집합마다의 전압이 $r$에 대해 단조증가하므로 점마다 극한이 있고, 그 극한이 정하는 전류의 에너지를 유한 합의 극한으로 누른다.
:::

:::hint
$\theta$가 $o$에서 무한으로 가는 흐름이면, $o$를 품는 유한집합 $D$마다 $\theta$는 $\{o\}$에서 $V - D$로의 흐름이기도 합니다. $V - D$에 대한 에너지는 $\operatorname{En}_D(\theta)$입니다.
:::

:::hint
(3)에서는 유한집합 $K$를 먼저 정합니다. $K \subseteq D_r(o)$이면 $\mathbf{E}(K)$ 위에서 더한 $u_r$의 에너지는 $\operatorname{Ceff}_r(o)$ 이하입니다. $\mathbf{E}(K)$는 $r$과 무관한 유한집합입니다.
:::

:::proof
$M_r = D_r(o) - \{o\}$, $B_r = V - D_r(o)$로 쓴다. 무한으로 벗어날 확률과 유효 전도도를 "무한의 항목"으로 줄여 부르고, $\operatorname{Ceff}_r(o)$는 그 항목의 것이다. $K \subseteq K'$이면 $\mathbf{E}(K) \subseteq \mathbf{E}(K')$이고 에너지의 항은 $0$ 이상이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)에 의해 $\operatorname{En}_K(\theta) \le \operatorname{En}_{K'}(\theta)$이다. 에너지가 유한하면 [[least-upper-bound-property]]에 의해 상한이 있다.

**(1)의 증명.** (i) 전압의 정의에 의해 $u_r(x)$는 [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]]의 $h^{M_r}_{\{o\}}(x)$, 곧 $h^{M_r}_{\{o\},N}(x)$의 $N$에 대한 극한이다. $h^{M_r}_{\{o\},N}(x)$를 정하는 사건은 $\omega(t) = o$이고 $0 \le j < t$인 모든 $j$에서 $\omega(j) \in M_r$인 $0 \le t \le N$이 있다는 것이다. $M_r \subseteq M_{r+1}$이므로 이 사건은 $M_{r+1}$로 정한 사건에 포함되고, $\operatorname{hit}_N(x, o)$를 정하는 사건에도 포함된다. $N$을 키우면 $u_r(x) \le u_{r+1}(x) \le h(x)$이다. 따라서 [[monotone-convergence-theorem]]의 (1)과 [[limits-preserve-inequalities]]의 (3)에 의해 $\lim_{r \to \infty} u_r(x)$가 있고 $h(x)$ 이하이다.

거꾸로 $x \in D_s(o)$인 $s$를 잡고(회로망과 전도도의 (3)) $N$을 $0$ 이상인 정수라 하자. $r = s + N$으로 두면, [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 (1)의 (ii)와 회로망과 전도도의 (2)의 (iv)에 의해 모든 $\omega \in \operatorname{Pa}_N(x)$와 $0 \le t \le N$에서 $\omega(t) \in D_N(x) \subseteq D_{s+N}(o) = D_r(o)$이다. $\omega$가 $\operatorname{hit}_N(x, o)$의 사건에 들면 $\omega(t) = o$인 가장 작은 $t$([[well-ordering-principle|정렬 원리]]의 (3))보다 앞의 값은 $D_r(o) - \{o\} = M_r$에 든다. 그러므로 $\operatorname{hit}_N(x, o) = h^{M_r}_{\{o\},N}(x) \le u_r(x)$이고, 오른쪽은 $\lim_{r \to \infty} u_r(x)$ 이하이다. $N$을 키우면 $h(x) \le \lim_{r \to \infty} u_r(x)$이다.

(ii) $x \ne o$이면 되돌아오는 회로망의 (1)의 (iii)에 의해 $h(x) = \sum_{y \in \operatorname{nb}(x)} p(x, y) h(y)$이므로 회로망 위의 조화함수의 (1)에 의해 $\mathrm{L}_c h(x) = 0$이다. $h(o) = 1$이고 같은 (iii)에 의해 $\sum_{y \in \operatorname{nb}(o)} p(o, y) h(y) = F(o)$이므로 $\mathrm{L}_c h(o) = c_o(1 - F(o))$이다. 무한의 항목의 (3)의 (ii)에 의해 이 수는 $\operatorname{Ceff}_\infty(o)$이다.

**(2)의 증명.** $r \ge 0$이라 하자. $(V, c)$, $\{o\}$, $B_r$는 (F)를 만족하고, 모든 $x \in M_r$에서 $\operatorname{net}_\theta(x) = 0$이므로 $\theta$는 $\{o\}$에서 $B_r$로의 세기 $s$인 흐름이다. $V - B_r = D_r(o)$이므로 [[energy-on-a-network|함수의 에너지와 흐름의 에너지]]의 $B_r$에 대한 에너지는 $\operatorname{En}_{D_r(o)}(\theta)$이다. [[thomson-principle|톰슨 원리]]의 (2)에 의해
$$
\begin{aligned}
s^2 &\le \operatorname{Ceff}_r(o)\, \operatorname{En}_{D_r(o)}(\theta) \\
&\le \operatorname{Ceff}_r(o)\, \operatorname{En}_\infty(\theta)
\end{aligned}
$$
이다. $r$을 키우면 [[limit-of-sum-and-product]]의 (5)와 [[limits-preserve-inequalities]]의 (3)에 의해 부등식을 얻는다. $s \ne 0$이면 오른쪽이 양수이므로 $\operatorname{Ceff}_\infty(o) > 0$이고, 무한의 항목의 (3)의 (iii)에 의해 되돌아오지 않는 회로망이다. 양변을 $s^2 \operatorname{Ceff}_\infty(o)$로 나누면 유효저항의 부등식이다. $\theta$가 단위 흐름이고 모든 $K$에서 $\operatorname{En}_K(\theta) \le H$이면 $0 < \operatorname{Reff}_\infty(o) \le \operatorname{En}_\infty(\theta) \le H$이다. 마지막 부등식은 무한의 항목의 (4)의 $1 - F(o) = \frac{1}{c_o \operatorname{Reff}_\infty(o)}$에서 따른다.

**(3)의 증명.** $C = \operatorname{Ceff}_\infty(o)$, $R = \operatorname{Reff}_\infty(o)$로 쓴다. $C > 0$이고 $R = \frac{1}{C}$이다. $h$가 정하는 전류 $i(x, y) = c(x, y)(h(x) - h(y))$는 $(V, c)$ 위의 반대칭 함수이고 $\operatorname{net}_i(x) = \mathrm{L}_c h(x)$이다. (1)의 (ii)에 의해 $i$는 $o$에서 무한으로 가는 세기 $C$인 흐름이고 $\theta_o = R\, i$는 단위 흐름이다.

에너지를 보자. $K$를 $V$의 유한 부분집합이라 하고 $K \subseteq D_q(o)$인 $q$를 잡는다. $r \ge q$이면 $\mathbf{E}(K) \subseteq \mathbf{E}(D_r(o))$이고, 유효 전도도와 유효저항의 (2)에 의해
$$
\begin{aligned}
&\frac{1}{2} \sum_{(x, y) \in \mathbf{E}(K)} c(x, y) \\
&\qquad \cdot \bigl(u_r(x) - u_r(y)\bigr)^2 \\
&\quad \le \operatorname{Ceff}_r(o)
\end{aligned}
$$
이다. $\mathbf{E}(K)$는 $r$과 무관한 유한집합이므로 $r$을 키우면 (1)의 (i)과 limit-of-sum-and-product의 (1)–(3), (5)에 의해 왼쪽은 $\frac{1}{2} \sum_{(x, y) \in \mathbf{E}(K)} c(x, y)(h(x) - h(y))^2 = \operatorname{En}_K(i)$로, 오른쪽은 $C$로 수렴한다. 따라서 $\operatorname{En}_K(i) \le C$이고 $\operatorname{En}_K(\theta_o) = R^2 \operatorname{En}_K(i) \le R$이다. $\theta_o$의 에너지는 유한하고 $R$ 이하이며, (2)에 의해 $R$ 이상이다. (2)에 의해 에너지가 유한한 단위 흐름의 에너지는 모두 $R$ 이상이므로 $R$이 최솟값이다.

하나뿐이라는 것을 보자. $\theta$가 $\operatorname{En}_\infty(\theta) = R$인 단위 흐름이라 하자. $\eta = \frac{1}{2}(\theta + \theta_o)$와 $\delta = \frac{1}{2}(\theta - \theta_o)$는 $(V, c)$ 위의 반대칭 함수이고, 실수 $a$, $b$에서 $\left(\frac{a + b}{2}\right)^2 + \left(\frac{a - b}{2}\right)^2 = \frac{a^2 + b^2}{2}$이므로 모든 유한집합 $K$에서
$$
\begin{aligned}
&\operatorname{En}_K(\eta) + \operatorname{En}_K(\delta) \\
&\quad = \tfrac{1}{2} \operatorname{En}_K(\theta) + \tfrac{1}{2} \operatorname{En}_K(\theta_o) \le R
\end{aligned}
$$
이다. $\eta$도 단위 흐름이고 에너지가 유한하므로 $\operatorname{En}_\infty(\eta) \ge R$이다. $K$를 유한집합, $\varepsilon > 0$이라 하면 $\operatorname{En}_{K_1}(\eta) > R - \varepsilon$인 유한집합 $K_1$이 있다. $K' = K \cup K_1$이라 하면 $\operatorname{En}_{K'}(\eta) > R - \varepsilon$이므로 $\operatorname{En}_K(\delta) \le \operatorname{En}_{K'}(\delta) < \varepsilon$이다. $\varepsilon$은 아무 양수이므로 $\operatorname{En}_K(\delta) = 0$이고, $\mathbf{E}(K)$의 모든 순서쌍에서 $\delta = 0$이다. $K$는 아무 유한집합이고 $c(x, y) = 0$인 순서쌍에서는 반대칭 함수가 $0$이므로 $\delta = 0$, 곧 $\theta = \theta_o$이다.

**(4)의 증명.** (2)와 (3)이다. 되돌아오지 않는 회로망이라는 말은 $o$를 쓰지 않으므로 $o$를 어느 점으로 잡아도 같다.

**(5)의 증명.** $j \ge 0$마다 $\theta(\omega(j), \omega(j + 1)) = 1$, $\theta(\omega(j + 1), \omega(j)) = -1$로 두고 나머지 순서쌍에서 $\theta = 0$으로 둔다. $\omega$가 단사이므로 이 순서쌍들은 모두 다르고, $\theta$는 $(V, c)$ 위의 반대칭 함수이다. $\omega$의 값이 아닌 점에서는 $\operatorname{net}_\theta = 0$이고, $j \ge 1$이면 $\operatorname{net}_\theta(\omega(j)) = 1 - 1 = 0$이며, $\operatorname{net}_\theta(o) = 1$이다. 곧 $\theta$는 단위 흐름이다. $K$가 유한집합이면, $\omega$가 단사이므로 $\omega(j) \in K$이거나 $\omega(j + 1) \in K$인 $j$는 유한 개이다. $m$ 이하의 $j$만 그렇다고 하면 $\operatorname{En}_K(\theta)$는 $0 \le j \le m$에서 더한 $\frac{1}{c(\omega(j), \omega(j + 1))}$의 합 이하이고, 이것은 0부터 번호가 붙은 수열의 합의 (10)의 (ii)에 의해 급수의 합 이하이다. (2)를 쓴다.
:::

## 예시와 반례

:::example[전도도가 두 배씩 커지는 반직선의 흐름]
$c(k, k + 1) = 2^k$인 반직선 회로망에서 $0$에서 나온 흐름은 오른쪽으로 갈 수밖에 없으므로, 무한으로 가는 단위 흐름은 $\theta(k, k + 1) = 1$인 것 하나뿐입니다. 에너지는 $\sum_{k=0}^{\infty} 2^{-k} = 2$입니다. 그래서 $\operatorname{Reff}_\infty(0) = 2$이고, $c_0 = 1$이므로 돌아오지 않을 확률은 $\frac{1}{2}$입니다. $k$에서 출발해 $0$에 닿을 확률은 $h(k) = 2^{-k}$이고, 실제로 $\operatorname{Reff}_\infty(0) \cdot 2^k (h(k) - h(k + 1)) = 2 \cdot 2^k \cdot 2^{-k-1} = 1$입니다.
:::

:::example[양쪽으로 두 배씩 커지는 직선의 흐름]
$V = \mathbb{Z}$이고 $k \ge 0$에서 $c(k, k + 1) = c(-k, -k - 1) = 2^k$라 합시다. $0$에서 오른쪽으로 $s$, 왼쪽으로 $1 - s$를 보내는 단위 흐름의 에너지는 $2s^2 + 2(1 - s)^2$입니다. $s = 1$이면 $2$, $s = \frac{1}{2}$이면 $1$이고, $\frac{1}{2}$에서 가장 작습니다. 따라서 $\operatorname{Reff}_\infty(0) = 1$입니다. $c_0 = 2$이므로 돌아오지 않을 확률은 $\frac{1}{2}$입니다. 한쪽으로만 보낸 흐름으로도 되돌아오지 않는 회로망이라는 것은 알 수 있습니다.
:::

:::counterexample[단위 흐름은 있지만 에너지가 유한하지 않은 회로망]
$c(k, k + 1) = 1$인 반직선에서 $\theta(k, k + 1) = 1$은 $0$에서 무한으로 가는 단위 흐름입니다. $K = \{0, \dots, m\}$이면 $\operatorname{En}_K(\theta) = m + 1$이므로 에너지는 유한하지 않습니다. 무한으로 가는 단위 흐름은 이것뿐이므로 (4)에 의해 되돌아오는 회로망입니다. 흐름이 있다는 것만으로는 아무것도 알 수 없습니다.
:::

## 확인 질문

:::check[$V$ 가 유한집합이면 한 점에서만 나오는 단위 흐름이 있는가?]
없습니다. [[greens-identity-on-a-network|회로망의 부분합 공식]]의 (4)에 의해 유한한 회로망의 모든 반대칭 함수에서 $\sum_{x \in V} \operatorname{net}_\theta(x) = 0$입니다. $o$ 말고는 모두 $0$이면 $o$에서도 $0$이어야 합니다. 그래서 이 항목은 $V$가 무한집합일 때만 흐름을 정의했습니다.
:::

:::check[에너지가 $5$ 인 단위 흐름을 하나 찾았고 $c_o = 4$ 이다. 무엇을 알 수 있는가?]
(2)에 의해 되돌아오지 않는 회로망이고 $\operatorname{Reff}_\infty(o) \le 5$입니다. 돌아오지 않을 확률은 $\frac{1}{4 \cdot 5} = \frac{1}{20}$ 이상입니다. 더 좋은 흐름이 있을 수 있으므로 정확한 값은 알 수 없습니다.
:::
