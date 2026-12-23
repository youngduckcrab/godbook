---
title: 회로망의 부분합 공식
title_en: Summation by Parts on a Network
aliases: [회로망의 그린 공식, 회로망의 에너지 보존, summation by parts on a network, discrete Green identity, conservation of energy on a network]
kind: lemma
field: probability
msc: ["31C20", "05C50"]
level: undergrad
summary: 두 방향의 값이 부호만 다른 함수를 회로망의 변마다 전위차와 곱해 더한 것이, 점마다 전위와 그 점에서 나가는 양을 곱해 더한 것과 같다는 것을 증명한다. 전류에 쓰면 전위차의 곱을 더한 에너지 꼴의 합이 라플라시안으로 적히고, 유한한 회로망에서는 나가는 양을 모두 더하면 0 이다.
requires: [weighted-network, examples-of-networks, harmonic-function-on-a-network, function, set-operations, cartesian-product, injective-surjective-bijective, subset-of-finite-set, real-number-arithmetic, sum-over-a-finite-set]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.3.5 Currents minimize energy dissipation, 흐름의 정의 (p.48), Conservation of Energy (p.49), Exercise 1.3.11 (p.50)"
    checked: original
    note: "출처 p.48 은 유한한 회로에서 두 점 a, b 를 빼고 나가는 합이 0 이며 이웃하지 않은 두 점에서 0 인 반대칭 함수를 a 에서 b 로의 흐름 j 라 하고, 모든 점에서 나가는 양을 더하면 0 이라는 것으로 j_b = −j_a 를 보인다. p.49 의 Conservation of Energy 는 아무 함수 w 에 대하여 (w_a − w_b)j_a 가 (w_x − w_y)j_xy 를 모든 x, y 에 걸쳐 더한 것의 절반이라는 등식이고, 증명은 합을 w_x j_xy 의 합과 w_y j_xy 의 합으로 갈라 앞의 것은 y, 뒤의 것은 x 에 대해 먼저 더하는 것이다. (1)의 증명도 합을 이렇게 둘로 가르고, 나가는 양이 0 이라는 조건을 두지 않으며 점이 무한히 많은 회로망도 담으려고 유한집합 K 밖에서 0 인 u 로 적었다. (2)의 왼쪽에서 u = v 로 둔 것이 출처 p.48 과 Exercise 1.3.11(p.50)의 에너지이다. (4)의 첫 식은 p.48 이 j_b = −j_a 를 얻을 때 하는 계산이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망 $(V, c)$, $\operatorname{nb}(x)$, 고리와 바깥 이웃의 집합 $\partial K$는 [[weighted-network|회로망과 전도도]]의 것이고, $\mathrm{L}_c$는 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $(V, c)$는 회로망이고 $K$는 $V$의 유한 부분집합이라 하자. $V$는 무한집합이어도 되고, 연결 회로망이라고 가정하지 않는다.

**$K$에 닿는 순서쌍.**
$$
\begin{aligned}
&\mathbf{E}(K) = \{(x, y) \in V \times V : \\
&\qquad c(x, y) > 0, \\
&\qquad x \in K\text{이거나 } y \in K\}
\end{aligned}
$$
로 쓴다. 서로 다른 두 이웃 $x$, $y$는 $(x, y)$와 $(y, x)$로 두 번 들어가고, $x \in K$에 있는 고리는 $(x, x)$로 한 번 들어간다.

**나가는 양.** 함수 $\theta : V \times V \to \mathbb{R}$가 모든 $x, y \in V$에서 $\theta(y, x) = -\theta(x, y)$이고 $c(x, y) = 0$이면 $\theta(x, y) = 0$일 때, $\theta$를 $(V, c)$ **위의 반대칭 함수**라 한다. $x \in V$에 대하여
$$
\operatorname{net}_\theta(x) = \sum_{y \in \operatorname{nb}(x)} \theta(x, y)
$$
로 쓰고 $x$에서 **나가는 $\theta$의 양**(net flow out of $x$)이라 한다. $v : V \to \mathbb{R}$가 함수이면 $\theta(x, y) = c(x, y)(v(x) - v(y))$는 $(V, c)$ 위의 반대칭 함수이고 $\operatorname{net}_\theta(x) = \mathrm{L}_c v(x)$이다. 이 $\theta$를 $v$가 정하는 **전류**(current)라 한다.

$\mathbf{E}(K)$는 유한집합이고, $(x, y) \in \mathbf{E}(K)$이면 $(y, x) \in \mathbf{E}(K)$이다. 다음이 성립한다. 아래에서 $u$, $v$는 $V$ 위의 실숫값 함수이다.

1. (부분합 공식) $\theta$가 $(V, c)$ 위의 반대칭 함수이고 $u$가 $V - K$에서 $0$이면
   $$
   \begin{aligned}
   &\frac{1}{2} \sum_{(x, y) \in \mathbf{E}(K)} \theta(x, y) \bigl(u(x) - u(y)\bigr) \\
   &\quad = \sum_{x \in K} u(x) \operatorname{net}_\theta(x)
   \end{aligned}
   $$
   이다.
2. (전류의 경우) $u$가 $V - K$에서 $0$이면
   $$
   \begin{aligned}
   &\frac{1}{2} \sum_{(x, y) \in \mathbf{E}(K)} c(x, y) \\
   &\qquad \cdot \bigl(u(x) - u(y)\bigr) \\
   &\qquad \cdot \bigl(v(x) - v(y)\bigr) \\
   &\quad = \sum_{x \in K} u(x)\, \mathrm{L}_c v(x)
   \end{aligned}
   $$
   이다.
3. (대칭) $u$와 $v$가 모두 $V - K$에서 $0$이면
   $$
   \begin{aligned}
   &\sum_{x \in K} u(x)\, \mathrm{L}_c v(x) \\
   &\quad = \sum_{x \in K} v(x)\, \mathrm{L}_c u(x)
   \end{aligned}
   $$
   이다.
4. (유한한 회로망) $V$가 유한집합이면 (1)–(3)은 $K = V$로 모든 $u$, $v$에 대하여 성립한다. 특히 $(V, c)$ 위의 모든 반대칭 함수 $\theta$와 모든 함수 $v : V \to \mathbb{R}$에서
   $$
   \begin{gathered}
   \sum_{x \in V} \operatorname{net}_\theta(x) = 0, \\
   \sum_{x \in V} \mathrm{L}_c v(x) = 0
   \end{gathered}
   $$
   이다.
:::

:::english
Networks $(V, c)$, $\operatorname{nb}(x)$, loops and the set $\partial K$ of outer neighbours are as in the entry on networks and conductances, and $\mathrm{L}_c$ is as in the entry on harmonic functions on a network. Sums over finite sets are as in the entry on sums over a finite set. Let $(V, c)$ be a network and let $K$ be a finite subset of $V$. The set $V$ may be infinite, and the network is not assumed to be connected.

**Ordered pairs touching $K$.** Write
$$
\begin{aligned}
&\mathbf{E}(K) = \{(x, y) \in V \times V : \\
&\qquad c(x, y) > 0, \\
&\qquad x \in K \text{ or } y \in K\}.
\end{aligned}
$$
Two distinct neighbours $x$, $y$ enter twice, as $(x, y)$ and as $(y, x)$, and a loop at $x \in K$ enters once, as $(x, x)$.

**Net flow out.** A function $\theta : V \times V \to \mathbb{R}$ is called an **antisymmetric function on** $(V, c)$ when $\theta(y, x) = -\theta(x, y)$ for all $x, y \in V$ and $\theta(x, y) = 0$ whenever $c(x, y) = 0$. For $x \in V$ write
$$
\operatorname{net}_\theta(x) = \sum_{y \in \operatorname{nb}(x)} \theta(x, y)
$$
and call it the **net flow** of $\theta$ **out of** $x$. If $v : V \to \mathbb{R}$ is a function, then $\theta(x, y) = c(x, y)(v(x) - v(y))$ is an antisymmetric function on $(V, c)$ and $\operatorname{net}_\theta(x) = \mathrm{L}_c v(x)$. This $\theta$ is called the **current** determined by $v$.

The set $\mathbf{E}(K)$ is finite, and $(x, y) \in \mathbf{E}(K)$ implies $(y, x) \in \mathbf{E}(K)$. The following hold. Below, $u$ and $v$ are real-valued functions on $V$.

1. (Summation by parts) If $\theta$ is an antisymmetric function on $(V, c)$ and $u$ vanishes on $V - K$, then
   $$
   \begin{aligned}
   &\frac{1}{2} \sum_{(x, y) \in \mathbf{E}(K)} \theta(x, y) \bigl(u(x) - u(y)\bigr) \\
   &\quad = \sum_{x \in K} u(x) \operatorname{net}_\theta(x).
   \end{aligned}
   $$
2. (The case of a current) If $u$ vanishes on $V - K$, then
   $$
   \begin{aligned}
   &\frac{1}{2} \sum_{(x, y) \in \mathbf{E}(K)} c(x, y) \\
   &\qquad \cdot \bigl(u(x) - u(y)\bigr) \\
   &\qquad \cdot \bigl(v(x) - v(y)\bigr) \\
   &\quad = \sum_{x \in K} u(x)\, \mathrm{L}_c v(x).
   \end{aligned}
   $$
3. (Symmetry) If both $u$ and $v$ vanish on $V - K$, then
   $$
   \begin{aligned}
   &\sum_{x \in K} u(x)\, \mathrm{L}_c v(x) \\
   &\quad = \sum_{x \in K} v(x)\, \mathrm{L}_c u(x).
   \end{aligned}
   $$
4. (Finite networks) If $V$ is finite, then (1)–(3) hold with $K = V$ for all $u$, $v$. In particular, for every antisymmetric function $\theta$ on $(V, c)$ and every function $v : V \to \mathbb{R}$
   $$
   \begin{gathered}
   \sum_{x \in V} \operatorname{net}_\theta(x) = 0, \\
   \sum_{x \in V} \mathrm{L}_c v(x) = 0.
   \end{gathered}
   $$
:::

## 직관

$\theta(x, y)$를 $x$에서 $y$로 길을 따라 흐르는 물의 양이라고 생각합시다. 거꾸로 $y$에서 $x$로 흐르는 양은 부호만 바꾼 것입니다. $\operatorname{net}_\theta(x)$는 $x$에서 이웃으로 나가는 양에서 들어오는 양을 뺀 것이므로, 양수이면 그 점에서 물이 새로 솟고 음수이면 빠져나갑니다.

이제 $u(x)$를 $x$에서의 물값이라고 합시다. 솟는 곳에서 물을 사고 빠지는 곳에서 물을 판다면 치른 돈은 모두 $\sum_x u(x) \operatorname{net}_\theta(x)$입니다. 같은 돈을 길마다 셀 수도 있습니다. 값이 $u(x)$인 곳에서 $u(y)$인 곳으로 $\theta(x, y)$만큼 옮기면 $\theta(x, y)(u(x) - u(y))$만큼 값이 떨어집니다. (1)은 점마다 센 돈과 길마다 센 돈이 같다는 말입니다. 길 하나가 $(x, y)$와 $(y, x)$로 두 번 들어가고 두 항의 값이 같으므로 반으로 나눕니다.

(4)의 첫 식은 물값이 어디서나 $1$일 때입니다. 유한한 회로망에서는 솟은 물이 모두 어딘가에서 빠집니다. 점이 무한히 많으면 물이 끝없이 멀리 흘러가 버릴 수 있어서, 유한한 $K$ 밖에서 $u$가 $0$이라는 조건으로 합을 묶어 둡니다.

## 증명

:::idea
왼쪽의 합을 $\theta(x, y)u(x)$의 합과 $\theta(x, y)u(y)$의 합으로 가른다. 둘째 합에서 두 자리를 맞바꾸면 반대칭 때문에 첫째 합의 부호를 바꾼 것이 된다.
:::

:::hint
$u(x) \ne 0$이면 $x \in K$이고, $x \in K$이면 $x$의 모든 이웃 $y$에서 $(x, y) \in \mathbf{E}(K)$입니다.
:::

:::proof
**진술 앞부분의 확인.** $S = K \cup \partial K$로 둔다. 회로망과 전도도의 (1)의 (iii)과 유한집합 위의 합의 (5)의 (iv)에 의해 $S$는 유한집합이고, $x \in K$이면 $\operatorname{nb}(x) \subseteq S$이다. $c(x, y) = c(y, x)$이므로 $(x, y) \in \mathbf{E}(K)$이면 $(y, x) \in \mathbf{E}(K)$이고, 둘 가운데 하나가 $K$에 들면 다른 하나는 그 이웃이므로 $S$에 든다. 따라서 $\mathbf{E}(K) \subseteq S \times S$이고, 유한집합 위의 합의 (7)과 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\mathbf{E}(K)$는 유한집합이다. $\theta(x, y) = c(x, y)(v(x) - v(y))$이면 $c$의 대칭에 의해 $\theta(y, x) = -\theta(x, y)$이고, $c(x, y) = 0$이면 $\theta(x, y) = 0$이며, 나가는 양은 $\mathrm{L}_c v(x)$의 정의 그대로이다.

**(1)의 증명.** 합 $\Sigma_1$, $\Sigma_2$를
$$
\begin{aligned}
\Sigma_1 &= \sum_{(x, y) \in \mathbf{E}(K)} \theta(x, y)\, u(x), \\
\Sigma_2 &= \sum_{(x, y) \in \mathbf{E}(K)} \theta(x, y)\, u(y)
\end{aligned}
$$
로 두면 왼쪽은 유한집합 위의 합의 (4)의 (i)에 의해 $\frac{1}{2}(\Sigma_1 - \Sigma_2)$이다. $(x, y)$를 $(y, x)$로 보내는 함수는 $\mathbf{E}(K)$에서 자기 자신으로의 전단사이므로 유한집합 위의 합의 (3)에 의해
$$
\begin{aligned}
\Sigma_2 &= \sum_{(x, y) \in \mathbf{E}(K)} \theta(y, x)\, u(x) \\
&= -\Sigma_1
\end{aligned}
$$
이다. 따라서 왼쪽은 $\Sigma_1$이다.

$x \notin K$이면 $u(x) = 0$이므로 유한집합 위의 합의 (5)의 (iii)에 의해 $\Sigma_1$은 $x \in K$인 $(x, y) \in \mathbf{E}(K)$ 위의 합과 같다. $x \in K$일 때 $(x, y) \in \mathbf{E}(K)$인 것은 정확히 $y \in \operatorname{nb}(x)$일 때이다. 첫째 성분으로 조각을 나누면 유한집합 위의 합의 (6), (3), (4)의 (i)에 의해
$$
\begin{aligned}
\Sigma_1 &= \sum_{x \in K} \sum_{y \in \operatorname{nb}(x)} \theta(x, y)\, u(x) \\
&= \sum_{x \in K} u(x) \operatorname{net}_\theta(x)
\end{aligned}
$$
이다. $K = \emptyset$이면 $\mathbf{E}(K) = \emptyset$이고 양쪽이 빈 합 $0$이다.

**(2)의 증명.** $v$가 정하는 전류를 (1)의 $\theta$로 쓴다.

**(3)의 증명.** (2)의 왼쪽은 $u$와 $v$를 맞바꾸어도 같은 수이다. $v$도 $V - K$에서 $0$이므로 맞바꾼 식의 오른쪽은 $\sum_{x \in K} v(x)\, \mathrm{L}_c u(x)$이다.

**(4)의 증명.** $K = V$이면 $V - K = \emptyset$이므로 $u$, $v$에 관한 조건이 언제나 성립한다. 모든 점에서 $u = 1$로 두면 (1)의 왼쪽은 $0$이고 오른쪽은 $\sum_{x \in V} \operatorname{net}_\theta(x)$이다. $\theta$를 $v$가 정하는 전류로 두면 둘째 식이 된다.
:::

## 예시와 반례

:::example[네 점 회로망에서 양쪽을 셈하기]
$c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$, $c(3, 3) = 1$이고 대칭이며 나머지가 $0$인 회로망에서 $K = \{2, 4\}$, $u(2) = 1$, $u(4) = 2$, $u(1) = u(3) = 0$이고 $v(1) = 1$, $v(2) = 0$, $v(3) = 2$, $v(4) = 1$이라 합시다. $\mathrm{L}_c v(2) = 2(0 - 1) + 1(0 - 2) = -4$, $\mathrm{L}_c v(4) = 3(1 - 2) + 1(1 - 1) = -3$이므로 (2)의 오른쪽은 $1 \cdot (-4) + 2 \cdot (-3) = -10$입니다. 왼쪽을 서로 다른 두 점마다 한 번씩 세면 $\{1, 2\}$에서 $-2$, $\{2, 3\}$에서 $-2$, $\{3, 4\}$에서 $-6$, $\{1, 4\}$에서 $0$이고 합은 $-10$입니다. $3$의 고리는 $\mathbf{E}(K)$에 들지 않습니다.
:::

:::example[두 점과 고리]
$V = \{1, 2\}$, $c(1, 2) = c(2, 1) = \gamma > 0$, $c(1, 1) = 5$, $c(2, 2) = 0$이고 $K = \{1\}$이면 $\mathbf{E}(K) = \{(1, 1), (1, 2), (2, 1)\}$입니다. $u(2) = 0$이면 (2)의 왼쪽은 $\frac{1}{2}\bigl(0 + 2 \gamma\, u(1)(v(1) - v(2))\bigr)$이고 오른쪽은 $u(1) \cdot \gamma (v(1) - v(2))$로 같습니다. 고리의 전도도 $5$는 어느 쪽에도 나타나지 않습니다.
:::

:::counterexample[끝없는 반직선에서 나가는 양의 합이 0 이 아닌 함수]
전도도가 모두 $1$인 반직선 회로망([[examples-of-networks|회로망의 예]]의 (2))에서 $v(k) = k$라 합시다. $\mathrm{L}_c v(0) = 0 - 1 = -1$이고 $k \ge 1$이면 $\mathrm{L}_c v(k) = 0$입니다. $0$이 아닌 값이 하나뿐이므로 모든 점에 걸쳐 더한 것은 $-1$입니다. (4)의 둘째 식은 $V$가 무한집합이면 이렇게 깨질 수 있습니다. 모든 이웃한 두 점 사이에 크기 $1$인 전류가 $0$ 쪽으로 흐르고, 그 전류가 솟는 점은 없습니다.
:::

## 확인 질문

:::check[$K$ 에서 $u = 1$ 이고 밖에서 $0$ 이면 (1)은 무슨 말이 되는가?]
$x$와 $y$가 함께 $K$에 들면 $u(x) - u(y) = 0$이므로 하나만 $K$에 드는 순서쌍만 남습니다. $x \in K$, $y \notin K$인 항은 $\theta(x, y)$이고, 거꾸로인 항은 $\theta(y, x) \cdot (-1) = \theta(x, y)$로 같습니다. 그래서 $K$의 점들에서 나가는 양을 모두 더한 것은 $K$에서 $\partial K$로 건너가는 $\theta$의 합입니다. $K$ 안에서 오간 것은 서로 지워집니다.
:::

:::check[(2)에서 $u = v$ 이면 부호에 대해 무엇을 알 수 있는가?]
$v$가 $V - K$에서 $0$이면 $\sum_{x \in K} v(x)\, \mathrm{L}_c v(x)$는 $c(x, y)(v(x) - v(y))^2$을 더한 것의 절반이므로 $0$ 이상입니다. $0$이 되는 것은 $\mathbf{E}(K)$의 모든 $(x, y)$에서 $v(x) = v(y)$일 때뿐입니다.
:::
