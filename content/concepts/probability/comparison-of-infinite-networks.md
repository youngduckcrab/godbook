---
title: 무한 회로망의 비교
title_en: Comparing Infinite Networks
aliases: [무한 회로망의 비교, 되돌아옴의 비교, 부분회로망과 되돌아옴, 유한 개의 변을 바꾼 회로망, comparison of infinite networks, comparing recurrence of networks]
kind: theorem
field: probability
msc: ["60J45", "31C20", "05C81"]
level: undergrad
summary: 한 회로망을 다른 회로망 안에 겹치지 않게 넣어 전도도가 상수배를 넘지 않게 할 수 있으면 무한과의 유효 전도도도 그 상수배를 넘지 않는다는 것을 증명한다. 그래서 되돌아오는 회로망의 연결된 부분회로망은 되돌아오고, 전도도를 서로 상수배 안에서 바꾸거나 유한 개의 변만 바꾸어도 되돌아오는 회로망인지는 바뀌지 않는다.
requires: [weighted-network, effective-conductance, greens-identity-on-a-network, energy-on-a-network, dirichlet-principle-on-a-network, rayleigh-monotonicity, recurrent-network, escape-to-infinity, hitting-probability-in-a-network, sum-over-a-finite-set, injective-surjective-bijective, limit-of-sum-and-product, limits-preserve-inequalities, examples-of-networks]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "2.4.1 Random walks on infinite networks (p.101); 2.4.3 Comparing two networks (p.102–103), Exercise 2.4.2, 2.4.3 (p.103); 2.4.4 The k-fuzz of a graph (p.103–105); 2.1.9 Rayleigh: shorting shows recurrence in the plane, cutting shows transience in space (p.73–74); 2.2.9 But does NT3 fit in the three-dimensional lattice? (p.92)"
    checked: original
    note: "출처 p.102 는 같은 그래프 위의 두 전도도에서 한쪽이 다른 쪽보다 작으면 단조성 법칙에 의해 작은 쪽이 transient 일 때 큰 쪽도 transient 이고 큰 쪽이 recurrent 일 때 작은 쪽도 recurrent 라 하고, 같은 쪽의 Theorem 은 u C_xy ≤ C̄_xy ≤ v C_xy (0 < u ≤ v < ∞)이면 두 걷기가 같은 유형이라 한다. 증명은 상수배한 회로망의 걷기가 같다는 것을 쓴다. p.103 의 Corollary 는 전도도가 두 양수 사이에 있으면 모든 전도도가 같은 걷기와 같은 유형이라는 것이다. (3)이 이 두 진술이다. 출처는 변의 개수가 한 수로 눌리는 그래프를 가정하지만(2.4.1, p.101) 이 항목은 그 가정을 쓰지 않는다. Exercise 2.4.2 와 2.4.3(p.103)은 격자의 변마다 1 옴이나 2 옴의 저항을 놓은 회로망을 묻는데, (3)을 쓰는 꼴이다. 예 '저항이 1 과 2 사이인 반직선'은 같은 발상을 반직선에서 쓴 것이다. p.74 는 변을 잘라 낸 회로망의 저항이 유한하면 원래 회로망도 transient 라는 계획을 적는다. p.92 는 3차원 격자에서 무한까지의 저항이 유한한 무한 부분그래프를 찾은 것으로 증명을 끝내는데, (2)를 쓰는 꼴이다. p.104–105 의 Theorem 은 한 그래프가 다른 그래프의 k-fuzz(k 걸음 안에 갈 수 있는 두 점을 변으로 이은 그래프)에 들어가면 transient 가 옮겨 간다는 것으로, 단사 함수로 견주는 (2)와 같은 종류의 비교를 더 넓힌 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 연결 회로망, 고리는 [[weighted-network|회로망과 전도도]]의 것이고, 되돌아오는 회로망과 되돌아오지 않는 회로망은 [[recurrent-network|되돌아오는 회로망]], $\operatorname{Ceff}_\infty(o)$는 [[escape-to-infinity|무한으로 벗어날 확률과 유효 전도도]]의 것이다. 단사는 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. $(V, c)$와 $(W, b)$는 연결 회로망이라 하자. $(W, b)$에서의 유효 전도도를 $\operatorname{Ceff}^b$로 쓴다.

1. (유효 전도도의 비교) $W$가 무한집합이고 $\varphi : W \to V$가 단사이며 $\kappa$가 양의 실수이고, $x \ne y$인 모든 $x, y \in W$에서
   $$
   b(x, y) \le \kappa\, c(\varphi(x), \varphi(y))
   $$
   라 하자. 그러면 $V$는 무한집합이고, 모든 $o \in W$에서
   $$
   \operatorname{Ceff}^b_\infty(o) \le \kappa \operatorname{Ceff}_\infty(\varphi(o))
   $$
   이다. 고리에는 조건이 없다.
2. (되돌아옴의 비교) $\varphi : W \to V$가 단사이고 $\kappa$가 양의 실수이며 (1)의 부등식이 성립한다고 하자. $W$와 $V$는 유한집합이어도 된다. $(V, c)$가 되돌아오는 회로망이면 $(W, b)$도 되돌아오는 회로망이다. 곧 $(W, b)$가 되돌아오지 않는 회로망이면 $(V, c)$도 되돌아오지 않는 회로망이다. 특히 $W \subseteq V$이고 $x \ne y$인 모든 $x, y \in W$에서 $b(x, y) \le c(x, y)$일 때 성립한다.
3. (서로 상수배 안에 있는 전도도) $W = V$이고 $0 < \alpha \le \beta$이며 $x \ne y$인 모든 $x, y \in V$에서
   $$
   \alpha\, c(x, y) \le b(x, y) \le \beta\, c(x, y)
   $$
   이면, $(V, c)$가 되돌아오는 회로망인 것은 정확히 $(V, b)$가 되돌아오는 회로망일 때이다. $V$가 무한집합이면 모든 $o \in V$에서 $\alpha \operatorname{Ceff}_\infty(o) \le \operatorname{Ceff}^b_\infty(o) \le \beta \operatorname{Ceff}_\infty(o)$이다. 특히 $x \ne y$이고 $c(x, y) > 0$인 모든 $x, y \in V$에서 $\alpha \le c(x, y) \le \beta$이고 $V$가 두 점 이상이면, 그런 순서쌍의 전도도를 모두 $1$로, 나머지 순서쌍의 전도도를 $0$으로 바꾼 것은 고리가 없는 연결 회로망이고, 그것이 되돌아오는 회로망인 것은 정확히 $(V, c)$가 되돌아오는 회로망일 때이다.
4. (유한 개의 변을 바꾸기) $W = V$이고, $x \ne y$이며 $b(x, y) \ne c(x, y)$인 순서쌍 $(x, y) \in V \times V$ 전체의 집합이 유한집합이면, $(V, c)$가 되돌아오는 회로망인 것은 정확히 $(V, b)$가 되돌아오는 회로망일 때이다. $0$이던 전도도를 양수로 바꾸거나 양수이던 전도도를 $0$으로 바꾸어도 된다. 다만 $(V, c)$와 $(V, b)$가 모두 연결 회로망이라는 가정은 있어야 한다.
:::

:::english
Networks, connected networks and loops are those of the entry on networks and conductances, recurrent and transient networks are those of the entry on recurrent networks, and $\operatorname{Ceff}_\infty(o)$ is that of the entry on escape to infinity and effective conductance. Injections are those of the entry on injective, surjective and bijective functions. Let $(V, c)$ and $(W, b)$ be connected networks, and write $\operatorname{Ceff}^b$ for effective conductances in $(W, b)$.

1. (Comparing effective conductances) Let $W$ be infinite, $\varphi : W \to V$ injective, $\kappa$ a positive real, and suppose that for all $x, y \in W$ with $x \ne y$
   $$
   b(x, y) \le \kappa\, c(\varphi(x), \varphi(y)).
   $$
   Then $V$ is infinite, and for every $o \in W$
   $$
   \operatorname{Ceff}^b_\infty(o) \le \kappa \operatorname{Ceff}_\infty(\varphi(o)).
   $$
   There is no condition on loops.
2. (Comparing recurrence) Let $\varphi : W \to V$ be injective, $\kappa$ a positive real, and suppose the inequality of (1) holds. The sets $W$ and $V$ may be finite. If $(V, c)$ is a recurrent network, so is $(W, b)$; that is, if $(W, b)$ is a transient network, so is $(V, c)$. In particular this holds when $W \subseteq V$ and $b(x, y) \le c(x, y)$ for all $x, y \in W$ with $x \ne y$.
3. (Conductances within constant factors) If $W = V$, $0 < \alpha \le \beta$ and
   $$
   \alpha\, c(x, y) \le b(x, y) \le \beta\, c(x, y)
   $$
   for all $x, y \in V$ with $x \ne y$, then $(V, c)$ is a recurrent network if and only if $(V, b)$ is. If $V$ is infinite, then $\alpha \operatorname{Ceff}_\infty(o) \le \operatorname{Ceff}^b_\infty(o) \le \beta \operatorname{Ceff}_\infty(o)$ for every $o \in V$. In particular, if $\alpha \le c(x, y) \le \beta$ for all $x, y \in V$ with $x \ne y$ and $c(x, y) > 0$, and $V$ has at least two points, then replacing the conductances of these ordered pairs by $1$ and those of all other ordered pairs by $0$ gives a connected network without loops, which is recurrent if and only if $(V, c)$ is.
4. (Changing finitely many edges) If $W = V$ and the set of all ordered pairs $(x, y) \in V \times V$ with $x \ne y$ and $b(x, y) \ne c(x, y)$ is finite, then $(V, c)$ is a recurrent network if and only if $(V, b)$ is. A conductance equal to $0$ may be changed to a positive one, and a positive one to $0$, but the assumption that both $(V, c)$ and $(V, b)$ are connected is needed.
:::

## 직관

되돌아오는지는 $\operatorname{Ceff}_\infty(o)$가 $0$인지로 정해집니다. 정확한 값은 몰라도 됩니다. 그러니 값을 아는 회로망과 견주기만 해도 답이 나옵니다. 작은 회로망이 이미 무한으로 전류를 흘려 보낸다면, 그것을 품는 큰 회로망도 그렇습니다. 큰 회로망에서 전류가 무한으로 새지 않는다면, 그 일부만 남긴 회로망에서도 새지 않습니다.

상수배도 문제가 되지 않습니다. 전도도를 모두 두 배로 하면 유효 전도도도 두 배가 될 뿐이고, $0$의 두 배는 $0$입니다. 그래서 저항이 $1$과 $2$ 사이에서 제멋대로 놓인 회로망도 저항이 모두 $1$인 회로망과 같은 답을 줍니다.

(4)는 멀리서 일어나는 일이 답을 정한다는 뜻입니다. 가까운 곳의 변 몇 개를 바꾸면 돌아올 확률의 값은 달라질 수 있지만, 그 확률이 $1$인지 아닌지는 달라지지 않습니다. 되돌아오는 회로망에서는 유한집합을 키울수록 전압이 $o$ 둘레에서 $1$로 평평해지므로, 거기에 변을 몇 개 더 놓아도 에너지가 거의 늘지 않습니다.

## 증명

:::idea
(1)은 유한집합 $D$마다 레일리의 단조성을 쓰고 하한을 잡는다. (4)는 바꾼 변에서 전압의 차가 $0$으로 간다는 것을 에너지로 보이고, 그 전압을 바뀐 회로망의 디리클레 원리에 넣는다.
:::

:::hint
두 회로망의 $D_r(o)$는 서로 다를 수 있습니다. $\operatorname{Ceff}_\infty$를 $D_r(o)$의 극한이 아니라 유한집합 전체에 대한 하한으로 읽으면 이 문제가 없어집니다.
:::

:::hint
(4)에서 $c(x, y) = 0$인 두 점 $x$, $y$ 사이에 변을 새로 놓는다고 합시다. $(V, c)$에서 $x$와 $y$를 잇는 경로를 따라가면 전압의 차 $u(x) - u(y)$를 변마다의 차의 합으로 적을 수 있습니다. 변마다의 차는 에너지로 누를 수 있습니다.
:::

:::proof
$(V, c)$에서의 유효 전도도는 $\operatorname{Ceff}$, 유한집합 $D$에 대하여 $\{o\}$와 $D$의 바깥 사이의 것은 $\operatorname{Ceff}(\{o\}, V - D)$이다. [[effective-conductance|유효 전도도와 유효저항]]을 "유효 전도도의 항목"으로, 무한으로 벗어날 확률과 유효 전도도를 "무한의 항목"으로 줄여 부른다.

**(1)의 증명.** $\varphi$가 단사이고 $W$가 무한집합이므로 $V$는 무한집합이다. 먼저 $W \subseteq V$이고 모든 $x \in W$에서 $\varphi(x) = x$인 경우를 보인다. $o \in W$라 하고 $D$를 $o$를 품는 $V$의 유한 부분집합이라 하자. $D' = D \cap W$는 $o$를 품는 $W$의 유한 부분집합이고 $W - D' = (V - D) \cap W$는 $W$가 무한집합이므로 공집합이 아니다. 모든 $x \in W$에서 $c'(x, x) = \max\{\kappa c(x, x), b(x, x)\}$, 그 밖의 $x \in V$에서 $c'(x, x) = \kappa c(x, x)$, $x \ne y$에서 $c'(x, y) = \kappa c(x, y)$로 두면, 유효 전도도의 항목의 (6)과 (5)의 (i)에 의해 $(V, c')$은 연결 회로망이고 거기서 $\{o\}$와 $V - D$ 사이의 유효 전도도는 $\kappa \operatorname{Ceff}(\{o\}, V - D)$이다. 모든 $x, y \in W$에서 $b(x, y) \le c'(x, y)$이므로 [[rayleigh-monotonicity|레일리의 단조성]]의 (1)에 의해
$$
\begin{aligned}
&\operatorname{Ceff}^b(\{o\}, W - D') \\
&\quad \le \kappa \operatorname{Ceff}(\{o\}, V - D)
\end{aligned}
$$
이다. 무한의 항목의 (1)의 (ii)에 의해 왼쪽은 $\operatorname{Ceff}^b_\infty(o)$ 이상이다. 따라서 $\frac{1}{\kappa}\operatorname{Ceff}^b_\infty(o)$는 모든 $D$에서 얻은 $\operatorname{Ceff}(\{o\}, V - D)$의 집합의 하계이고, 그 하한 $\operatorname{Ceff}_\infty(o)$ 이하이다.

일반의 경우 $W' = \varphi(W) \subseteq V$라 하고, $b'(\varphi(x), \varphi(y)) = b(x, y)$로 $W'$ 위의 회로망을 정한다. $\varphi$는 $W$에서 $W'$으로의 전단사이므로 회로망과 전도도의 (6)에 의해 $(W', b')$은 연결 회로망이고, 무한의 항목의 (5)의 (iii)에 의해 $\operatorname{Ceff}^{b'}_\infty(\varphi(o)) = \operatorname{Ceff}^b_\infty(o)$이다. $W'$의 서로 다른 두 점에서 $b' \le \kappa c$이므로 앞의 경우를 쓴다.

**(2)의 증명.** $W$가 유한집합이면 되돌아오는 회로망의 (4)에 의해 $(W, b)$는 되돌아오는 회로망이다. $W$가 무한집합이면 $V$도 무한집합이다. $(V, c)$가 되돌아오는 회로망이고 $o \in W$이면 무한의 항목의 (3)의 (iii)에 의해 $\operatorname{Ceff}_\infty(\varphi(o)) = 0$이다. (1)에 의해 $0 \le \operatorname{Ceff}^b_\infty(o) \le 0$이므로 같은 (iii)에 의해 $(W, b)$는 되돌아오는 회로망이다. 마지막 문장은 $\varphi(x) = x$, $\kappa = 1$인 경우이다.

**(3)의 증명.** $\varphi(x) = x$로 두고 (1)과 (2)를 $\kappa = \beta$로 쓰고, $c(x, y) \le \frac{1}{\alpha} b(x, y)$이므로 두 회로망을 맞바꾸어 $\kappa = \frac{1}{\alpha}$로 쓴다. 특별한 경우를 보자. $V$가 두 점 이상이므로 회로망과 전도도의 (4)에 의해 모든 점에 자기 자신이 아닌 이웃이 있고, 따라서 바꾼 것은 고리가 없는 회로망이다. 같은 항목의 (2)의 (ii)에 의해 두 점을 잇는 경로가 있으면 단순 경로가 있고, 단순 경로는 고리를 쓰지 않으므로 바꾼 회로망의 경로이다. 그래서 연결 회로망이다. $x \ne y$에서 바꾼 전도도를 $b(x, y)$라 하면 $\frac{1}{\beta} c(x, y) \le b(x, y) \le \frac{1}{\alpha} c(x, y)$이다.

**(4)의 증명.** $V$가 유한집합이면 두 회로망이 모두 되돌아오는 회로망이다. $V$가 무한집합이라 하자. 가정은 $b$와 $c$를 맞바꾸어도 그대로이므로, $(V, c)$가 되돌아오는 회로망일 때 $(V, b)$도 그렇다는 것을 보이면 된다. $o \in V$라 하고 $T$를 $x \ne y$, $b(x, y) \ne c(x, y)$인 순서쌍 $(x, y)$ 전체의 유한집합이라 하자. $D_r(o)$는 $(V, c)$의 것이고, $B_r = V - D_r(o)$, $u_r = u_{\{o\},B_r}$를 $(V, c)$에서의 전압이라 하자. $\operatorname{En}$은 [[energy-on-a-network|함수의 에너지와 흐름의 에너지]]의 것이다. 그 항목의 (5)에 의해 $(V, c)$에서 $\operatorname{En}(u_r) = \operatorname{Ceff}_r(o)$이고, $r$이 커지면 이 수는 $\operatorname{Ceff}_\infty(o) = 0$으로 수렴한다.

이웃한 두 점의 전압의 차가 $0$으로 가는 것을 보이자. $x \ne y$이고 $c(x, y) > 0$이라 하자. $x$와 $y$가 모두 $B_r$에 들면 $u_r(x) - u_r(y) = 0$이다. 그렇지 않으면 $(x, y)$와 $(y, x)$가 모두 $\mathbf{E}(D_r(o))$에 들고 에너지의 다른 항은 $0$ 이상이므로
$$
c(x, y)\bigl(u_r(x) - u_r(y)\bigr)^2 \le \operatorname{Ceff}_r(o)
$$
이다. 어느 경우에나 이 부등식이 성립한다. $\varepsilon > 0$이면 충분히 큰 모든 $r$에서 $\operatorname{Ceff}_r(o) < c(x, y)\, \varepsilon^2$이고 $|u_r(x) - u_r(y)| < \varepsilon$이다. 곧 $u_r(x) - u_r(y)$는 $0$으로 수렴한다. $x$와 $y$가 아무 두 점이면, $(V, c)$가 연결 회로망이므로 $x$에서 $y$로 가는 $n$걸음 경로 $\omega$가 있고 $u_r(x) - u_r(y) = \sum_{h=1}^{n} (u_r(\omega(h - 1)) - u_r(\omega(h)))$이다. 항의 개수 $n$은 $r$과 무관하고 각 항이 $0$으로 수렴하므로($\omega(h - 1) = \omega(h)$인 항은 $0$이다) $u_r(x) - u_r(y)$도 $0$으로 수렴한다.

$(V, b)$에서도 $\{o\}$와 $B_r$는 (F)를 만족한다. $u_r$는 $o$에서 $1$, $B_r$에서 $0$이므로 [[dirichlet-principle-on-a-network|회로망의 디리클레 원리]]의 (3)에 의해 $\operatorname{Ceff}^b(\{o\}, B_r)$는 $(V, b)$에서의 $u_r$의 에너지 이하이다. $(V, c)$나 $(V, b)$에서 $D_r(o)$에 닿는 순서쌍을 모두 모은 유한집합 위에서 더하면, 전도도가 $0$인 항은 $0$이므로 두 에너지는 이 집합 위의 합으로 적힌다. $x = y$인 항은 $0$이고, $x \ne y$이고 $(x, y) \notin T$이면 두 전도도가 같다. 따라서
$$
\begin{aligned}
&\operatorname{Ceff}^b(\{o\}, B_r) \\
&\ \le \operatorname{Ceff}_r(o) \\
&\quad + \frac{1}{2} \sum_{(x, y) \in T} |b(x, y) - c(x, y)| \\
&\qquad\qquad \cdot \bigl(u_r(x) - u_r(y)\bigr)^2
\end{aligned}
$$
이다. $T$는 $r$과 무관한 유한집합이므로 [[limit-of-sum-and-product]]의 (1), (3), (5)에 의해 오른쪽은 $0$으로 수렴한다. $r$이 커질 때 $D_r(o)$는 무한의 항목의 (2)의 조건을 만족하는 유한집합의 열이므로 $(V, b)$에서도 왼쪽은 $\operatorname{Ceff}^b_\infty(o)$로 수렴한다. [[limits-preserve-inequalities]]의 (1)에 의해 $\operatorname{Ceff}^b_\infty(o) = 0$이고, $(V, b)$는 되돌아오는 회로망이다.
:::

## 예시와 반례

:::example[저항이 1 과 2 사이인 반직선]
반직선 회로망에서 $k$마다 $\gamma_k$가 $\frac{1}{2}$ 이상 $1$ 이하인 아무 수라 합시다. 전도도가 모두 $1$인 반직선에서는 $\operatorname{Ceff}(\{0\}, V - \{0, \dots, r\}) = \frac{1}{r + 1}$이 $0$으로 가므로 되돌아오는 회로망입니다. (3)에 의해 $\gamma_k$를 어떻게 정했든 되돌아옵니다. $\gamma_k$에 규칙이 없어도 됩니다.
:::

:::example[두 배씩 커지는 반직선에 가지를 단 회로망]
$c(k, k + 1) = 2^k$인 반직선은 $\operatorname{Ceff}_\infty(0) = \frac{1}{2}$인 되돌아오지 않는 회로망입니다. 여기에 점과 변을 아무리 더해도 새 회로망이 연결 회로망이기만 하면, 반직선이 그 부분이므로 (2)에 의해 되돌아오지 않습니다. (1)에 의해 새 회로망에서도 $\operatorname{Ceff}_\infty(0) \ge \frac{1}{2}$입니다.
:::

:::counterexample[상수배로 눌리지 않는 두 전도도]
$0$ 이상인 정수 위에서 $b(k, k + 1) = 1$과 $c(k, k + 1) = 2^k$를 봅시다. 이웃인 쌍은 똑같습니다. 그러나 앞의 것은 되돌아오는 회로망이고 뒤의 것은 되돌아오지 않는 회로망입니다. $2^k \le \beta$가 모든 $k$에서 성립하는 $\beta$가 없으므로 (3)을 쓸 수 없습니다. 어느 점이 이웃인지만으로는 답이 정해지지 않습니다.
:::

:::counterexample[전도도를 키웠는데 돌아올 확률도 커지는 회로망]
$c(k, k + 1) = 2^k$인 반직선에서 $F(0) = \frac{1}{2}$입니다. $0$에 전도도 $1$인 고리를 달면 $\operatorname{Ceff}_\infty(0) = \frac{1}{2}$은 그대로이고 $c_0 = 2$가 되므로 $F(0) = 1 - \frac{1}{4} = \frac{3}{4}$입니다. (1)이 견주는 것은 $\operatorname{Ceff}_\infty$이지 $F$가 아닙니다. $F$에 대해서는 $1$인지 아닌지만 견줄 수 있습니다.
:::

## 확인 질문

:::check[되돌아오지 않는 회로망의 무한하고 연결된 부분회로망은 되돌아오지 않는가?]
그렇지 않을 수 있습니다. $0$ 이상인 정수에서 $c(k, k + 1) = 2^k$인 반직선과, 음의 정수 쪽으로 전도도가 모두 $1$인 반직선을 $0$에서 이어 붙인 직선 회로망은 (2)에 의해 되돌아오지 않습니다. 그 부분인 $0$ 이하의 정수의 회로망은 전도도가 모두 $1$인 반직선과 이름만 다르므로 되돌아옵니다. (2)는 한 방향으로만 말합니다.
:::

:::check[(4)에서 변 하나를 없애 두 조각으로 나누면 어떻게 되는가?]
없앤 뒤의 것이 연결 회로망이 아니므로 (4)를 쓸 수 없습니다. 앞 질문의 직선 회로망에서 $0$과 $-1$ 사이의 변을 없애면 한 조각은 되돌아오고 다른 조각은 되돌아오지 않습니다. 되돌아오는 회로망인지는 연결 회로망에만 묻습니다.
:::
