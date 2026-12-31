---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-31
---

:::exercise[대각선이 두 겹인 네 점 회로망]
점 $1, 2, 3, 4$를 이 순서로 둥글게 잇는 네 변의 전도도가 $1$이고 $c(1, 3) = 2$, $c(2, 4) = 0$인 정수 회로망을 생각하자. 칩 배치를 $(\xi(1), \xi(2), \xi(3), \xi(4))$로 적는다.

1. 회로망의 종수, 표준 칩 배치, 야코비 군의 위수를 구하라.
2. $\xi = (-4, 3, 3, 2)$와 $\eta = (-3, 0, 5, 0)$의 $1$-줄인 배치를 불태우기로 구하고, 빚을 없앨 수 있는지 판정하라.
3. $\xi$와 $\eta$의 랭크를 구하라.
:::

:::solution
**1.** $c_1 = c_3 = 4$, $c_2 = c_4 = 2$이므로 변의 수는 $6$, 회로망의 종수는 $6 - 4 + 1 = 3$이고 $K_G = (2, 0, 2, 0)$이다.

[[order-of-the-jacobian-of-a-network|야코비 군의 위수와 생성나무]]의 (2)에 의해 위수는 생성나무의 무게의 합이다. $1$과 $3$을 잇는 변을 쓰지 않는 생성나무는 사이클에서 변 하나를 뺀 것 $4$개이고 무게는 $1$이다. 쓰는 생성나무는 $2$와 $4$를 저마다 $1$이나 $3$에 이은 것 $4$개이고 무게는 $2$이다. 위수는 $4 + 8 = 12$이다.

**2.** [[dhar-burning-algorithm|다르의 불태우기]]의 (3)을 되풀이해 쓴다. $q = 1$이다.

$\xi = (-4, 3, 3, 2)$에서 점 $1$의 불은 $2$, $3$, $4$에 $1$, $2$, $1$개씩 다가온다. 칩이 $3, 3, 2$개이므로 아무것도 타지 않는다. $\{2, 3, 4\}$를 한꺼번에 발사하면 $(0, 2, 1, 1)$이다. 다시 불을 붙이면 $3$이 $1 < 2$로 탄다. 그다음 $4$에는 $1$과 $3$에서 불이 둘 다가와 $1 < 2$로 타고, $2$에도 둘이 다가오지만 칩이 $2$개라 타지 않는다. $\{2\}$를 발사하면 $(1, 0, 2, 1)$이다. 이제 $2$가 $0 < 1$로 타고, $3$에 불이 $2 + 1 = 3$개 다가와 $2 < 3$으로 타고, $4$에 불이 둘 다가와 $1 < 2$로 탄다. 따라서 $\operatorname{red}_1 \xi = (1, 0, 2, 1)$이고, $1$에서의 값이 $1 \ge 0$이므로 빚을 없앨 수 있다([[reduced-chip-configurations|줄인 칩 배치]]의 (4)).

$\eta = (-3, 0, 5, 0)$에서는 $2$와 $4$가 $0 < 1$로 타고, $3$에는 불이 $2 + 1 + 1 = 4$개 다가오지만 칩이 $5$개라 타지 않는다. $\{3\}$을 발사하면 $(-1, 1, 1, 1)$이다. 여기서는 $3$이 $1 < 2$로 타고, 그다음 $2$와 $4$가 $1 < 2$로 탄다. 따라서 $\operatorname{red}_1 \eta = (-1, 1, 1, 1)$이고 $\eta$의 빚은 없앨 수 없다.

**3.** 빚을 없앨 수 없으므로 $\operatorname{rk} \eta = -1$이다.

$\deg \xi = 4 = \deg K_G$이다. $K_G = (2, 0, 2, 0)$에서 불을 붙이면 $2$와 $4$가 $0 < 1$로 타고 $3$이 $2 < 4$로 타므로 $K_G$는 $1$-줄인 배치이다. $\operatorname{red}_1 \xi \ne K_G$이므로 줄인 칩 배치의 (3)에 의해 $\xi \not\sim K_G$이다. $K_G - \xi$는 칩의 수가 $0$이고 $0$과 동치가 아니므로 [[rank-of-a-chip-configuration|칩 배치의 랭크]]의 (2)에 의해 랭크가 $-1$이다. [[riemann-roch-for-networks|회로망의 리만–로흐 정리]]의 (1)에서
$$
\operatorname{rk} \xi = 4 - 3 + 1 + (-1) = 1
$$
이다.
:::

:::exercise[모든 변을 k 겹으로 바꾸기]
$(V, c)$는 점이 $n$개인 정수 회로망이고 $k$는 자연수이다. 전도도를 모두 $k$배 한 정수 회로망을 $(V, kc)$로 쓴다.

1. 칩 배치 $\xi$가 $(V, kc)$에서 $0$과 동치인 것은 정확히, $\xi = k\eta$이고 $(V, c)$에서 $\eta \sim 0$인 칩 배치 $\eta$가 있을 때임을 보여라.
2. $|\operatorname{Jac}(V, kc)| = k^{n-1}\,|\operatorname{Jac}(V, c)|$임을 보여라.
3. $G_c$가 나무이고 그 변의 전도도가 모두 $1$이면 $\operatorname{Jac}(V, kc)$는 $\mathbb{Z}_k$를 $n - 1$개 곱한 직곱과 동형임을 보여라.
:::

:::solution
**1.** 라플라스 연산의 식에서 모든 $f : V \to \mathbb{Z}$에 대하여 $\mathrm{L}_{kc} f = k\,\mathrm{L}_c f$이다. $\xi$가 $(V, kc)$에서 $0$과 동치라는 것은 $\xi = k\,\mathrm{L}_c f$인 $f$가 있다는 것이고, $\eta = \mathrm{L}_c f$로 두면 원하는 말이다.

**2.** [[order-of-the-jacobian-of-a-network|야코비 군의 위수와 생성나무]]의 (2)에 의해 두 위수는 $\mathrm{W}_{kc}$와 $\mathrm{W}_c$이고, [[weighted-spanning-trees|생성나무와 두 조각 숲의 무게]]의 (3)의 (ii)에 의해 $\mathrm{W}_{kc} = k^{n-1}\,\mathrm{W}_c$이다.

**3.** 야코비 군의 위수와 생성나무의 (3)에 의해 $\operatorname{Jac}(V, c)$의 원소는 하나이다. 곧 칩의 수가 $0$인 배치는 모두 $(V, c)$에서 $0$과 동치이다. 1에 의해 $\operatorname{Prin}(V, kc) = \{k\eta : \eta \in \operatorname{Chip}^0(V)\}$이다.

$q \in V$를 하나 고정하고 $V - \{q\} = \{x_1, \dots, x_{n-1}\}$이라 하자. $\xi \in \operatorname{Chip}^0(V)$에 $([\xi(x_1)], \dots, [\xi(x_{n-1})])$을 대응시키는, $\mathbb{Z}_k$를 $n - 1$개 곱한 직곱으로 가는 함수 $\varphi$는 준동형이다. $q$ 밖의 값을 마음대로 정하고 $\xi(q)$를 칩의 수가 $0$이 되게 정할 수 있으므로 전사이다. $\varphi(\xi) = 0$인 것은 $q$ 밖의 값이 모두 $k$의 배수인 것이고, 그러면 $\xi(q)$도 $k$의 배수이므로 $\xi = k\eta$이다. $k\deg \eta = 0$이므로 $\eta \in \operatorname{Chip}^0(V)$이다. 거꾸로 이런 $k\eta$는 $\varphi$의 핵에 든다. 따라서 핵은 $\operatorname{Prin}(V, kc)$이고, [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에서 결론이 나온다.
:::

:::exercise[칩 하나를 빼면 랭크가 반드시 줄어드는 범위]
$(V, c)$는 정수 회로망이고 $g \ge 1$은 그 종수이다.

1. $\deg \xi \ge 2g$이면 모든 $x \in V$에서 $\operatorname{rk}(\xi - \chi_x) = \operatorname{rk} \xi - 1$임을 보여라.
2. 칩의 수가 $2g - 1$인 배치 가운데 어떤 점 $x$에서 $\operatorname{rk}(\xi - \chi_x) = \operatorname{rk} \xi$인 것이 있음을 보여라.
3. $\deg \xi = 2g - 1$일 때, 2의 등식이 성립하는 $x$가 있는 $\xi$는 동치를 빼면 정확히 $K_G + \chi_x$($x \in V$) 꼴임을 보여라.
:::

:::solution
**1.** $\xi$와 $\xi - \chi_x$의 칩의 수는 모두 $2g - 1$ 이상, 곧 $2g - 2$보다 크다. [[consequences-of-network-riemann-roch|회로망의 리만–로흐 정리에서 나오는 것]]의 (3)에 의해 두 랭크는 $\deg \xi - g$와 $\deg \xi - 1 - g$이다.

**2.** $x \in V$이고 $\xi = K_G + \chi_x$라 하자. $\deg \xi = 2g - 1$이므로 같은 항목의 (3)에 의해 $\operatorname{rk} \xi = g - 1$이다. $\xi - \chi_x = K_G$이고 (1)에 의해 $\operatorname{rk} K_G = g - 1$이다.

**3.** $\deg \xi = 2g - 1$이면 $\operatorname{rk} \xi = g - 1$이다. $\zeta = \xi - \chi_x$의 칩의 수는 $2g - 2$이므로 [[riemann-roch-for-networks|회로망의 리만–로흐 정리]]의 (1)에서
$$
\begin{aligned}
\operatorname{rk} \zeta &= (2g - 2) - g + 1 \\
&\quad + \operatorname{rk}(K_G - \zeta) \\
&= g - 1 + \operatorname{rk}(K_G - \zeta)
\end{aligned}
$$
이다. 따라서 $\operatorname{rk} \zeta = \operatorname{rk} \xi$인 것은 $\operatorname{rk}(K_G - \zeta) = 0$인 것과 같다. $K_G - \zeta$의 칩의 수는 $0$이므로 [[rank-of-a-chip-configuration|칩 배치의 랭크]]의 (2)에 의해 이것은 $K_G - \zeta \sim 0$, 곧 $\xi \sim K_G + \chi_x$와 같다.
:::

:::exercise[칩 하나만 있으면 살아나는 배치]
$(V, c)$는 정수 회로망이고 $g$는 그 종수이다. 칩 배치 $\xi$의 빚을 없앨 수 없지만 모든 $x \in V$에서 $\xi + \chi_x$의 빚은 없앨 수 있을 때, $\xi$를 **아슬아슬한** 배치라 하자.

1. $\xi$의 빚을 없앨 수 없고 $\deg \xi < g - 1$이면, $\xi + \chi_x$의 빚도 없앨 수 없는 $x \in V$가 있음을 보여라.
2. $\xi$가 아슬아슬한 배치인 것은 정확히 $\xi \sim \nu_o$인 $V$의 순서 $o$가 있을 때임을 보여라.
3. 두 점을 변 $m$개로 이은 회로망에서 아슬아슬한 배치를 모두 구하라.
:::

:::solution
**1.** [[configurations-from-vertex-orders|점의 순서가 주는 칩 배치]]의 (4)에 의해 $\nu_o - \xi \sim \zeta$이고 $\zeta \ge 0$인 순서 $o$와 $\zeta$가 있다. 같은 항목의 (1)에 의해 $\deg \zeta = g - 1 - \deg \xi \ge 1$이므로 $\zeta(x) \ge 1$인 $x$가 있다. 그러면
$$
\nu_o - (\xi + \chi_x) \sim \zeta - \chi_x \ge 0
$$
이므로 $\nu_o - (\xi + \chi_x)$의 빚을 없앨 수 있다. (4)에서는 둘 가운데 정확히 하나만 성립하므로 $\xi + \chi_x$의 빚은 없앨 수 없다.

**2.** $\xi$가 아슬아슬하다고 하자. [[consequences-of-network-riemann-roch|회로망의 리만–로흐 정리에서 나오는 것]]의 (2)에 의해 $\deg \xi \le g - 1$이고, 1에 의해 $\deg \xi < g - 1$일 수 없다. 따라서 $\deg \xi = g - 1$이고, 점의 순서가 주는 칩 배치의 (6)에 의해 $\xi \sim \nu_o$인 $o$가 있다.

거꾸로 $\xi \sim \nu_o$라 하자. 점의 순서가 주는 칩 배치의 (2)에 의해 $\xi$의 빚은 없앨 수 없다. $\deg(\xi + \chi_x) = g$이므로 회로망의 리만–로흐 정리에서 나오는 것의 (2)에 의해 $\xi + \chi_x$의 빚은 언제나 없앨 수 있다.

**3.** 순서는 둘이고 $\nu_o$는 $(-1, m - 1)$과 $(m - 1, -1)$이다. 점 $2$를 한 번 발사하면 앞의 것이 뒤의 것이 되므로 둘은 동치이다. 이 회로망에서 발사는 칩 $m$개를 한 점에서 다른 점으로 옮기므로, 아슬아슬한 배치는 정수 $k$에 대한 $(km - 1,\ (1 - k)m - 1)$ 전체이다.
:::

:::exercise[완전그래프의 줄인 배치를 크기순으로 알아보기]
$r \ge 3$이고 $k$는 자연수이다. $V = \{1, \dots, r\}$의 서로 다른 두 점의 전도도가 모두 $k$인 정수 회로망을 생각하자. $q \in V$이고, 칩 배치 $\xi$의 $q$ 밖의 값 $r - 1$개를 작은 것부터 적은 것을 $b_1 \le b_2 \le \cdots \le b_{r-1}$이라 하자.

1. $\xi$가 $q$-줄인 배치인 것은 정확히 $b_1 \ge 0$이고 $1 \le i \le r - 1$인 모든 $i$에서 $b_i < ki$일 때임을 보여라.
2. $0$ 이상인 정수의 길이 $r - 1$인 열 가운데, 작은 것부터 다시 적으면 $1 \le i \le r - 1$인 모든 $i$에서 $i$째 항이 $ki$보다 작은 것은 몇 개인가?
3. $r = 3$, $k = 2$일 때 2의 답을 직접 세어 확인하라.
:::

:::solution
**1.** $b_1 \ge 0$은 $q$ 밖에 빚이 없다는 말이다. 이것을 가정하고 [[dhar-burning-algorithm|다르의 불태우기]]의 (4)를 쓴다. $o(q) = 1$인 순서 $o$에서 $x \ne q$보다 앞에 있는 점은 $o(x) - 1$개이고 전도도가 모두 $k$이므로, (4)의 조건은
$$
\xi(x) < k\,(o(x) - 1) \quad (x \ne q)
$$
이다.

모든 $i$에서 $b_i < ki$라 하자. $q$를 맨 앞에 두고 나머지 점을 $\xi$의 값이 작은 것부터 놓으면, $o(x) = i + 1$인 점 $x$에서 $\xi(x) = b_i < ki$이므로 조건이 성립한다.

거꾸로 조건을 만족하는 $o$가 있다고 하자. $1 \le i \le r - 1$이면 $2 \le o(x) \le i + 1$인 점 $x$가 $i$개 있고, 그 점에서 $\xi(x) < k(o(x) - 1) \le ki$이다. $ki$보다 작은 값이 $i$개 이상이므로 $b_i < ki$이다.

**2.** 칩의 수를 하나, 예컨대 $0$으로 정하자. $q$ 밖의 값이 정해지면 $\xi(q)$가 하나로 정해지므로, 1에 의해 구하는 개수는 칩의 수가 $0$인 $q$-줄인 배치의 개수이다. [[order-of-the-jacobian-of-a-network|야코비 군의 위수와 생성나무]]의 (2)에 의해 그것은 생성나무의 무게의 합이다. $k = 1$이면 같은 항목의 (2)와 (4)의 (iii)에 의해 $r^{r-2}$이고, 전도도를 $k$배 하면 [[weighted-spanning-trees|생성나무와 두 조각 숲의 무게]]의 (3)의 (ii)에 의해 $k^{r-1}$배가 된다. 답은 $k^{r-1}r^{r-2}$이다.

**3.** 조건은 작은 값이 $2$보다 작고 큰 값이 $4$보다 작은 것이다. 두 값이 모두 $0, 1, 2, 3$ 가운데 있는 $16$쌍에서 두 값이 모두 $2$ 이상인 $4$쌍을 빼면 $12$쌍이고, $2^2 \cdot 3^1 = 12$와 맞는다.
:::

:::exercise[사이클의 동치류마다 들어 있는 빚 없는 배치]
$r \ge 3$이고, $V = \{1, \dots, r\}$은 이 순서로 둥글게 이어진 전도도 $1$인 사이클이다. $1$과 $r$도 이웃이다. 칩 배치 $\xi$에 대하여
$$
\Phi(\xi) = \Bigl[\sum_{i=1}^{r} i\,\xi(i)\Bigr] \in \mathbb{Z}_r
$$
로 둔다.

1. $\xi \sim \eta$인 것은 정확히 $\deg \xi = \deg \eta$이고 $\Phi(\xi) = \Phi(\eta)$일 때임을 보여라.
2. $d$가 자연수이고 $\gcd(d, r) = 1$이면, 칩의 수가 $d$인 모든 동치류에 빚이 없는 배치가 똑같이 $\frac{1}{r}\,C(d + r - 1, r - 1)$개씩 들어 있음을 보여라. $C(n, k)$는 [[binomial-coefficient|이항계수]]이다.
3. $\gcd(d, r) = 1$이라는 가정을 뺄 수 없음을 $r = 4$, $d = 2$에서 보여라.
:::

:::solution
**1.** $\Phi$는 $\operatorname{Chip}(V)$에서 $\mathbb{Z}_r$로 가는 준동형이다. 점 $i$를 발사하면 $i$는 둘을 잃고 두 이웃은 하나씩 얻는다. $2 \le i \le r - 1$이면 $\sum i\,\xi(i)$는 $-2i + (i - 1) + (i + 1) = 0$만큼, $i = 1$이면 $-2 + 2 + r = r$만큼, $i = r$이면 $-2r + (r - 1) + 1 = -r$만큼 변한다. 어느 경우에나 $\Phi$는 그대로이다. [[linear-equivalence-of-chip-configurations|칩 배치의 동치와 야코비 군]]의 (2)에 의해 동치인 두 배치는 발사와 거두기로 옮겨 가므로 $\Phi$의 값이 같고, (1)에 의해 칩의 수도 같다.

따라서 $[\xi]$에 $\Phi(\xi)$를 대응시키는 함수 $\operatorname{Jac}(V, c) \to \mathbb{Z}_r$가 정해지고 준동형이다. $\Phi(\chi_1 - \chi_r) = [1 - r] = [1]$이므로 전사이다. [[order-of-the-jacobian-of-a-network|야코비 군의 위수와 생성나무]]의 (4)의 (ii)에 의해 두 군의 원소는 모두 $r$개이므로 이 함수는 단사이다. $\deg \xi = \deg \eta$이고 $\Phi(\xi) = \Phi(\eta)$이면 $\xi - \eta \in \operatorname{Chip}^0(V)$이고 $\Phi(\xi - \eta) = [0]$이므로 $\xi - \eta \sim 0$, 곧 $\xi \sim \eta$이다.

**2.** 칩의 수가 $d$이고 빚이 없는 배치 가운데 $\Phi$의 값이 $\kappa$인 것의 개수를 $N(\kappa)$라 하자. 배치 $\xi$를 한 칸 돌린 것을 $\rho\xi$라 하자. 곧 $i < r$이면 $(\rho\xi)(i + 1) = \xi(i)$이고 $(\rho\xi)(1) = \xi(r)$이다. $\mathbb{Z}_r$에서 $[1] = [r + 1]$이므로
$$
\begin{aligned}
\Phi(\rho\xi) &= \Bigl[\sum_{i=1}^{r} (i + 1)\,\xi(i)\Bigr] \\
&= \Phi(\xi) + [d]
\end{aligned}
$$
이다. $\rho$는 칩의 수가 $d$이고 빚이 없는 배치 전체에서 자신으로 가는 전단사이므로 모든 $\kappa$에서 $N(\kappa) = N(\kappa + [d])$이다. $\gcd(d, r) = 1$이면 $[d], [2d], \dots, [rd]$가 $\mathbb{Z}_r$의 원소 전부이므로 $N$은 상수이다. 배치 전체의 개수는 [[number-of-multisets|중복집합의 개수]]의 (1)에 의해 $C(d + r - 1, r - 1)$이다. 칩의 수가 $d$인 동치류는 1에 의해 $\Phi$의 값마다 하나씩이므로(칩 $d$개인 배치에 $\chi_1 - \chi_r$를 더해 가면 모든 값이 나온다) 결론을 얻는다.

**3.** 칩 둘을 놓은 자리의 번호를 더해 $4$로 나눈 나머지를 본다. 자리의 쌍은 $10$가지이고 $4$의 배수가 아니므로 네 동치류에 똑같이 나뉠 수 없다. 실제로 $\Phi = [0]$인 것은 $\{1, 3\}$, $\{2, 2\}$, $\{4, 4\}$의 셋이고, $\Phi = [1]$인 것은 $\{1, 4\}$, $\{2, 3\}$의 둘이다.
:::

:::exercise[칩이 두 개이고 랭크가 1 인 배치]
$(V, c)$는 정수 회로망이고 $g \ge 1$은 그 종수이다.

1. $\deg \xi = 2$이고 $\operatorname{rk} \xi \ge 1$이면 $(g - 1)\xi \sim K_G$임을 보여라.
2. 네 점의 서로 다른 두 점의 전도도가 모두 $1$인 회로망에서 $\xi = 2\chi_1$은 $(g - 1)\xi \sim K_G$를 만족하지만 $\operatorname{rk} \xi = 0$임을 보여라. 1의 역은 거짓이다.
3. 2의 회로망에는 $\deg \xi = 2$이고 $\operatorname{rk} \xi \ge 1$인 칩 배치가 없음을 보여라.
:::

:::solution
**1.** $\zeta = (g - 1)\xi$라 하자. $g = 1$이면 $\zeta = 0$이고 $\operatorname{rk} \zeta = 0$이다. $g \ge 2$이면 [[rank-of-a-chip-configuration|칩 배치의 랭크]]의 (3)을 되풀이해 써서 $\operatorname{rk} \zeta \ge (g - 1)\operatorname{rk} \xi \ge g - 1$이다. 어느 경우에나 $\operatorname{rk} \zeta \ge g - 1$이다. $\deg \zeta = 2g - 2$이므로 [[riemann-roch-for-networks|회로망의 리만–로흐 정리]]의 (1)에서
$$
\begin{aligned}
&\operatorname{rk}(K_G - \zeta) \\
&\quad = \operatorname{rk} \zeta - (2g - 2) + g - 1 \\
&\quad \ge 0
\end{aligned}
$$
이다. $\deg(K_G - \zeta) = 0$이고 랭크가 $-1$이 아니므로 칩 배치의 랭크의 (2)에 의해 $K_G - \zeta \sim 0$이다.

**2.** 변의 수는 $6$이므로 $g = 3$이고 $K_G = (1, 1, 1, 1)$이다. $2\xi = (4, 0, 0, 0)$에서 점 $1$을 발사하면 $(1, 1, 1, 1)$이므로 $(g - 1)\xi \sim K_G$이다.

$q = 2$라 하자. $\xi = (2, 0, 0, 0)$의 $q$ 밖의 값을 작은 것부터 적으면 $0, 0, 2$이고 차례로 $1, 2, 3$보다 작다. 앞의 문제 "완전그래프의 줄인 배치를 크기순으로 알아보기"의 1($r = 4$, $k = 1$)에 의해 $\xi$는 $2$-줄인 배치이고 $(\operatorname{red}_2 \xi)(2) = 0 < 1$이다. 칩 배치의 랭크의 (5)에 의해 $\operatorname{rk} \xi \ge 1$이 아니다. $\xi \ge 0$이므로 $\operatorname{rk} \xi = 0$이다.

**3.** $\deg \xi = 2$이고 $\operatorname{rk} \xi \ge 1$이라 하자. $\xi - \chi_1$의 빚을 없앨 수 있고 칩의 수가 $1$이므로 $\xi - \chi_1 \sim \chi_y$인 $y \in V$가 있다. 곧 $\xi \sim \chi_1 + \chi_y$이고 두 랭크는 같다. $y = 1$이면 2에 의해 랭크가 $0$이므로 모순이다. $y \ne 1$이면 $1$도 $y$도 아닌 점 $q$를 잡는다. $\chi_1 + \chi_y$의 $q$ 밖의 값은 작은 것부터 $0, 1, 1$이고 차례로 $1, 2, 3$보다 작으므로 $q$-줄인 배치이다. $q$에서의 값이 $0$이므로 칩 배치의 랭크의 (5)에 의해 랭크가 $1$ 이상일 수 없다. 역시 모순이다.
:::
