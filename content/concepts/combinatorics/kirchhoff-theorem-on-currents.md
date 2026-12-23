---
title: 전류에 관한 키르히호프 정리
title_en: Kirchhoff's Theorem on Currents and Spanning Trees
aliases: [키르히호프의 유효저항 공식, 생성나무로 적은 전류, 두 조각 숲과 유효저항, Kirchhoff's effective resistance formula, Kirchhoff's formula, Maxwell's rule]
kind: theorem
field: combinatorics
msc: ["05C05", "94C05", "05C22"]
level: undergrad
summary: 유한한 연결 회로망에서 단위 전류는 무게에 비례하는 무작위 생성나무에서 두 점을 잇는 경로를 따르는 흐름의 평균과 같다는 것을 증명한다. 단위 전류의 전위는 두 조각 숲의 무게로 적히고, 유효저항은 두 점을 가르는 두 조각 숲의 무게의 합을 생성나무의 무게의 합으로 나눈 것이다.
requires: [weighted-network, harmonic-function-on-a-network, greens-identity-on-a-network, effective-conductance, voltage-and-expected-visits, unit-current-potential, effective-resistance-examples, walk-and-path-in-a-graph, components-of-a-graph, unique-paths-in-a-tree, spanning-tree, weighted-spanning-trees, sum-over-a-finite-set, expectation, real-number-arithmetic]
proof: full
sources:
  - ref: cibulka-et-al-rayleigh-monotonicity
    loc: "첫 문단 (p.1)"
    checked: original
    note: "출처 p.1 은 변 e 를 지운 회로망에서 e 의 두 끝 사이의 유효 전도도가 T(G ∖ {e}; y) / T(G/{e}; y) 라고 진술하고, 'due to Kirchhoff' 이며 'also known as Maxwell’s Rule' 이라고 적는다. 증명은 적지 않고 문헌을 가리킨다. G/{e} 의 생성나무는 G ∖ {e} 에서 e 의 두 끝을 가르는 두 조각 숲에 대응하므로, 이것이 (3)을 뒤집은 꼴이다. 그래프에 고리와 겹친 변을 허락한다. (1)의 증명은 나무마다의 흐름의 평균이 전위에서 나오는 전류임을 보이고 전위의 유일성을 쓴다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "5.17 More on Laplacians, 첫 문단 (p.274)"
    checked: original
    note: "출처는 행렬-나무 정리의 처음 꼴을 키르히호프가 전기를 연구하며 찾았다고 적고, 두 마디 사이의 유효저항이 생성나무의 개수의 비라는 것을 다른 문헌을 가리키며 말로 적는다. 무게를 붙인 셈이 필요하다는 것도 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 연결 회로망은 [[weighted-network|회로망과 전도도]]의 것이고, $\mathrm{L}_c$는 [[harmonic-function-on-a-network|회로망 위의 조화함수]], 반대칭 함수와 $\operatorname{net}_\theta(x)$는 [[greens-identity-on-a-network|회로망의 부분합 공식]]의 것이다. 전압 $u_{a,b}$, $\operatorname{Ceff}(a, b)$, $\operatorname{Reff}(a, b)$는 [[effective-conductance|유효 전도도와 유효저항]], $\varphi_{a,b}$, $\theta_{a,b}$와 $\operatorname{Reff}(a, a) = 0$은 [[unit-current-potential|단위 전류의 전위]]의 것이다. $[x = a]$는 [[voltage-and-expected-visits|방문 횟수와 전압, 건넌 횟수와 전류]]에서처럼 $x = a$이면 $1$, 아니면 $0$인 실수이다. $\mathsf{ST}_c$, $w$, $\mathrm{W}_c$, $\mathbb{E}_c$, $\mathsf{F}(a, b)$, $\mathrm{W}_c(a, b)$와 "$a$ 쪽", "$x$에서 $y$로 건넌다"는 [[weighted-spanning-trees|생성나무와 두 조각 숲의 무게]]의 것이다.

$(V, c)$는 연결 회로망이고 $V$는 유한집합이며 $a, b \in V$라 하자. $a = b$여도 된다.

**나무의 경로를 따르는 흐름.** $T \in \mathsf{ST}_c$이고 $p$가 $a$에서 $b$로 가는 $T$의 하나뿐인 경로, $k$가 그 길이라 하자. $x, y \in V$에 대하여 $p$가 $x$에서 $y$로 건너면 $\theta_T(x, y) = 1$, $y$에서 $x$로 건너면 $\theta_T(x, y) = -1$, 둘 다 아니면 $\theta_T(x, y) = 0$으로 정한다. $p$가 단사이므로 앞의 두 경우는 함께 일어나지 않는다. $a = b$이면 $k = 0$이고 $\theta_T = 0$이다.

다음이 성립한다. 아래에서 $x, y \in V$이다.

1. (단위 전류는 나무의 평균) $\theta_T$는 $(V, c)$ 위의 반대칭 함수이고
   $$
   \begin{aligned}
   \operatorname{net}_{\theta_T}(x) &= [x = a] \\
   &\quad - [x = b]
   \end{aligned}
   $$
   이다. 또
   $$
   \begin{aligned}
   &\theta_{a,b}(x, y) \\
   &\quad = \frac{1}{\mathrm{W}_c} \sum_{T \in \mathsf{ST}_c} w(T)\, \theta_T(x, y) \\
   &\quad = \mathbb{E}_c\bigl(\theta_T(x, y)\bigr)
   \end{aligned}
   $$
   이다. 곧 $\theta_{a,b}(x, y)$는 무게에 비례하는 무작위 생성나무에서 $a$에서 $b$로 가는 경로가 $x$에서 $y$로 건널 확률에서 $y$에서 $x$로 건널 확률을 뺀 것이다.
2. (전위는 두 조각 숲으로) $x$가 $a$ 쪽에 있는 $H \in \mathsf{F}(a, b)$ 전체에서 더한 무게로
   $$
   \varphi_{a,b}(x) = \frac{1}{\mathrm{W}_c} \sum_{\substack{H \in \mathsf{F}(a, b) \\ x \in [a]_H}} w(H)
   $$
   이다. $a \ne b$이면
   $$
   u_{a,b}(x) = \frac{1}{\mathrm{W}_c(a, b)} \sum_{\substack{H \in \mathsf{F}(a, b) \\ x \in [a]_H}} w(H)
   $$
   이다.
3. (유효저항)
   $$
   \operatorname{Reff}(a, b) = \frac{\mathrm{W}_c(a, b)}{\mathrm{W}_c}
   $$
   이고, $a \ne b$이면 $\operatorname{Ceff}(a, b) = \mathrm{W}_c / \mathrm{W}_c(a, b)$이다.
:::

:::english
The operator $\mathrm{L}_c$, antisymmetric functions, $\operatorname{net}_\theta(x)$, the voltage $u_{a,b}$, $\operatorname{Ceff}(a, b)$, $\operatorname{Reff}(a, b)$, the potential $\varphi_{a,b}$, the unit current $\theta_{a,b}$ and the convention $\operatorname{Reff}(a, a) = 0$ are as in the earlier items on networks. The number $[x = a]$ is $1$ if $x = a$ and $0$ otherwise. The notation $\mathsf{ST}_c$, $w$, $\mathrm{W}_c$, $\mathbb{E}_c$, $\mathsf{F}(a, b)$, $\mathrm{W}_c(a, b)$, "the $a$ side" and "crosses from $x$ to $y$" is that of the item on weights of spanning trees.

Let $(V, c)$ be a connected network with $V$ finite and let $a, b \in V$; $a = b$ is allowed.

**The flow along the path of a tree.** Let $T \in \mathsf{ST}_c$, let $p$ be the unique path of $T$ from $a$ to $b$ and let $k$ be its length. For $x, y \in V$ put $\theta_T(x, y) = 1$ if $p$ crosses from $x$ to $y$, $\theta_T(x, y) = -1$ if it crosses from $y$ to $x$, and $\theta_T(x, y) = 0$ otherwise. Since $p$ is injective, the first two cases do not occur together. If $a = b$ then $k = 0$ and $\theta_T = 0$.

The following hold for $x, y \in V$.

1. (The unit current is an average over trees) $\theta_T$ is an antisymmetric function on $(V, c)$ and $\operatorname{net}_{\theta_T}(x) = [x = a] - [x = b]$. Moreover
   $$
   \begin{aligned}
   &\theta_{a,b}(x, y) \\
   &\quad = \frac{1}{\mathrm{W}_c} \sum_{T \in \mathsf{ST}_c} w(T)\, \theta_T(x, y) \\
   &\quad = \mathbb{E}_c\bigl(\theta_T(x, y)\bigr).
   \end{aligned}
   $$
   In other words, $\theta_{a,b}(x, y)$ is the probability that the path from $a$ to $b$ in the random spanning tree weighted by $c$ crosses from $x$ to $y$, minus the probability that it crosses from $y$ to $x$.
2. (The potential in terms of two-component forests) Summing over all $H \in \mathsf{F}(a, b)$ with $x$ on the $a$ side,
   $$
   \varphi_{a,b}(x) = \frac{1}{\mathrm{W}_c} \sum_{\substack{H \in \mathsf{F}(a, b) \\ x \in [a]_H}} w(H).
   $$
   If $a \ne b$, then
   $$
   u_{a,b}(x) = \frac{1}{\mathrm{W}_c(a, b)} \sum_{\substack{H \in \mathsf{F}(a, b) \\ x \in [a]_H}} w(H).
   $$
3. (Effective resistance) We have $\operatorname{Reff}(a, b) = \mathrm{W}_c(a, b) / \mathrm{W}_c$, and if $a \ne b$ then $\operatorname{Ceff}(a, b) = \mathrm{W}_c / \mathrm{W}_c(a, b)$.
:::

## 직관

생성나무 하나만 남기고 나머지 변을 모두 끊으면, $a$에서 $b$로 가는 길은 하나뿐이고 단위 전류는 그 길을 따라 $1$씩 흐릅니다. 이 정리는 원래 회로망의 전류가 이런 외길 전류를 모든 생성나무에 걸쳐 무게로 평균한 것이라고 말합니다. 전류를 구하려고 연립방정식을 푸는 대신 나무를 셀 수 있습니다.

나무마다의 흐름이 $a$에서 $1$을 내보내고 $b$에서 $1$을 받는다는 것은 분명하고, 평균을 내도 그대로입니다. 그러나 그런 흐름은 여럿 있을 수 있습니다. 평균한 흐름이 바로 전류가 되는 까닭은 그것이 어떤 함수의 차에 전도도를 곱한 꼴이기 때문입니다. 그 함수의 $x$에서의 값은 $x$가 $a$ 쪽에 붙어 있는 두 조각 숲의 무게의 합입니다. $x$에서 $y$로 건너는 나무에서 변 $\{x, y\}$를 빼면 $x$는 $a$ 쪽, $y$는 $b$ 쪽에 있는 숲이 되고, 이때 빠져나온 전도도가 전류의 식의 $c(x, y)$입니다. $x$와 $y$가 같은 쪽에 있는 숲은 두 값의 차에서 지워집니다.

전압 $u_{a,b}(x)$는 두 조각 숲을 무게에 비례하는 확률로 골랐을 때 $x$가 $a$ 쪽에 있을 확률로 읽힙니다.

## 증명

:::idea
$x$가 $a$ 쪽에 있는 두 조각 숲의 무게의 합을 $\Phi(x)$라 한다. 나무마다의 흐름을 무게로 더한 것이 $c(x, y)(\Phi(x) - \Phi(y))$임을 보이면, $\Phi$는 단위 전류의 전위의 조건을 $\mathrm{W}_c$배로 만족한다. 전위의 유일성을 쓴다.
:::

:::hint
$x$를 $a$, $b$, 경로의 다른 점, 경로가 지나지 않는 점으로 나누어 $\theta_T$가 $x$에서 나가는 양을 구해 봅시다.
:::

:::hint
경로가 $x$에서 $y$로 건너는 나무의 무게의 합을 [[weighted-spanning-trees|생성나무와 두 조각 숲의 무게]]의 (4)로 숲의 무게로 바꾸고, 방향이 반대인 것과의 차를 봅니다.
:::

:::hint
$\mathsf{F}(a, b)$를 $x$와 $y$가 각각 어느 쪽에 있는지에 따라 네 조각으로 나누어 $\Phi(x)$와 $\Phi(y)$를 적습니다.
:::

:::proof
"무게의 (n)"은 생성나무와 두 조각 숲의 무게의 (n)을, "합의 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (n)을 뜻한다.

**나무마다의 흐름.** $T \in \mathsf{ST}_c$이고 $p$, $k$가 진술의 것이라 하자. $p$가 $x$에서 $y$로 건너고 $y$에서 $x$로도 건넌다면 $p(h - 1) = x = p(i)$, $p(h) = y = p(i - 1)$인 $h$, $i$가 있고, $p$가 단사이므로 $i = h - 1$, $i - 1 = h$가 되어 모순이다. 따라서 $\theta_T$는 잘 정해지고, 정의에서 $\theta_T(y, x) = -\theta_T(x, y)$이다. $\theta_T(x, y) \ne 0$이면 $\{x, y\}$는 $T$의 변이므로 $E_c$의 원소이고 $c(x, y) > 0$이다. 그러므로 $\theta_T$는 $(V, c)$ 위의 반대칭 함수이다. $\theta_T(x, x) = 0$이다.

$x \in V$라 하자. $x$가 $p$가 지나는 점이 아니면 모든 $y$에서 $\theta_T(x, y) = 0$이고, $x \ne a$, $x \ne b$이므로 $\operatorname{net}_{\theta_T}(x) = 0 = [x = a] - [x = b]$이다. $x = p(j)$인 $0 \le j \le k$가 있으면 $p$가 단사이므로 $j$는 하나뿐이다. $j < k$이면 $\theta_T(x, p(j + 1)) = 1$이고, $j > 0$이면 $\theta_T(x, p(j - 1)) = -1$이며, 그 밖의 $y$에서 $\theta_T(x, y) = 0$이다. $p(j + 1)$과 $p(j - 1)$은 서로 다르고 모두 $x$의 이웃이다. 따라서 $\operatorname{net}_{\theta_T}(x)$는 $j < k$일 때의 $1$과 $j > 0$일 때의 $-1$을 더한 것이다. $j < k$인 것은 정확히 $x \ne b$일 때이고 $j > 0$인 것은 정확히 $x \ne a$일 때이므로
$$
\begin{aligned}
\operatorname{net}_{\theta_T}(x) &= (1 - [x = b]) \\
&\quad - (1 - [x = a]) \\
&= [x = a] - [x = b]
\end{aligned}
$$
이다. $a = b$이면 $k = 0$이고 양변이 모두 $0$이다.

**무게로 더한 흐름.** $x, y \in V$에 대하여
$$
\theta(x, y) = \sum_{T \in \mathsf{ST}_c} w(T)\, \theta_T(x, y)
$$
로 두자. $\theta$도 $(V, c)$ 위의 반대칭 함수이고, 합의 (7)과 (4)의 (i)로 더하는 순서를 바꾸면
$$
\begin{aligned}
\operatorname{net}_\theta(x) &= \sum_{T \in \mathsf{ST}_c} w(T) \operatorname{net}_{\theta_T}(x) \\
&= \mathrm{W}_c \bigl([x = a] \\
&\qquad\quad - [x = b]\bigr)
\end{aligned}
$$
이다.

**숲으로 정한 함수.** $x \in V$에 대하여 $x$가 $a$ 쪽에 있는 $H \in \mathsf{F}(a, b)$ 전체에서 더한 $w(H)$의 합을 $\Phi(x)$라 하자. 모든 $x, y \in V$에서
$$
\theta(x, y) = c(x, y) \bigl(\Phi(x) - \Phi(y)\bigr)
$$
임을 보이자. $x = y$이거나 $c(x, y) = 0$이면 양변이 모두 $0$이다. $x \ne y$이고 $c(x, y) > 0$이라 하자. 그러면 $\{x, y\} \in E_c$이다. $s, t \in V$에 대하여 $s$가 $a$ 쪽, $t$가 $b$ 쪽에 있는 $H \in \mathsf{F}(a, b)$ 전체에서 더한 무게의 합을 $A(s, t)$로 쓰자. $\theta_T(x, y) = 1$인 $T$는 정확히 $a$에서 $b$로 가는 경로가 $x$에서 $y$로 건너는 것이고 $\theta_T(x, y) = -1$인 $T$는 $y$에서 $x$로 건너는 것이므로, 무게의 (4)의 (iii)을 $(x, y)$와 $(y, x)$에 써서
$$
\begin{aligned}
\theta(x, y) &= c(x, y) A(x, y) \\
&\quad - c(y, x) A(y, x) \\
&= c(x, y) \bigl(A(x, y) \\
&\qquad\qquad - A(y, x)\bigr)
\end{aligned}
$$
를 얻는다.

한편 $H \in \mathsf{F}(a, b)$이면 $V$의 모든 점은 $a$ 쪽과 $b$ 쪽 가운데 꼭 한쪽에 있다. $x$와 $y$가 모두 $a$ 쪽에 있는 $H$ 전체에서 더한 무게의 합을 $B$라 하자. $x$가 $a$ 쪽에 있는 $H$를 $y$가 어느 쪽에 있는지로 나누면 $\Phi(x) = B + A(x, y)$이고, $y$가 $a$ 쪽에 있는 $H$를 $x$가 어느 쪽에 있는지로 나누면 $\Phi(y) = B + A(y, x)$이다(합의 (5)의 (ii)). 따라서 $\Phi(x) - \Phi(y) = A(x, y) - A(y, x)$이고, 바라던 식이 나온다.

**전위의 유일성.** $v = \Phi / \mathrm{W}_c$라 하자. $v$가 정하는 전류는 방금 보인 식에 의해 $\theta / \mathrm{W}_c$이므로, 회로망의 부분합 공식에서 정한 것에 의해 모든 $x \in V$에서
$$
\begin{aligned}
\mathrm{L}_c v(x) &= \frac{\operatorname{net}_\theta(x)}{\mathrm{W}_c} \\
&= [x = a] - [x = b]
\end{aligned}
$$
이다. $b$는 $a$ 쪽에 있지 않으므로 $\Phi(b) = 0$이고 $v(b) = 0$이다. 단위 전류의 전위의 (1)의 (ii)에 의해 이런 함수는 $\varphi_{a,b}$뿐이므로 $v = \varphi_{a,b}$이다. 이것이 (2)의 첫 식이다. $\varphi_{a,b}$가 정하는 전류가 $\theta_{a,b}$이므로 $\theta_{a,b} = \theta / \mathrm{W}_c$이다. 이것이 (1)의 식이고, 확률로 읽은 것은 기댓값과 확률의 정의이다.

**(3)과 (2)의 둘째 식.** $a$는 모든 $H \in \mathsf{F}(a, b)$에서 $a$ 쪽에 있으므로 $\Phi(a) = \mathrm{W}_c(a, b)$이다. 단위 전류의 전위의 (2)에 의해 $\operatorname{Reff}(a, b) = \varphi_{a,b}(a) = \mathrm{W}_c(a, b) / \mathrm{W}_c$이다. $a \ne b$이면 무게의 (1)의 (ii)에 의해 이 수는 양수이고 $\operatorname{Ceff}(a, b)$는 그 역수이다. 또 단위 전류의 전위의 (1)의 (ii)에 의해 $u_{a,b} = \varphi_{a,b} / \operatorname{Reff}(a, b)$이므로 $u_{a,b}(x) = \Phi(x) / \mathrm{W}_c(a, b)$이다.
:::

## 예시와 반례

:::example[전도도가 1, 2, 3 인 삼각형의 전류]
$c(1, 2) = 1$, $c(2, 3) = 2$, $c(1, 3) = 3$이고 $a = 1$, $b = 2$라 합시다. 생성나무의 무게는 $\{1, 2\}$, $\{2, 3\}$이 $2$, $\{1, 2\}$, $\{1, 3\}$이 $3$, $\{2, 3\}$, $\{1, 3\}$이 $6$이고 $\mathrm{W}_c = 11$입니다. 앞의 두 나무에서는 $1$에서 $2$로 바로 가고 셋째 나무에서는 $3$을 거쳐 가므로
$$
\begin{gathered}
\theta_{1,2}(1, 2) = \tfrac{5}{11}, \\
\theta_{1,2}(1, 3) = \theta_{1,2}(3, 2) = \tfrac{6}{11}
\end{gathered}
$$
입니다. 두 조각 숲은 변이 $\{2, 3\}$인 것(무게 $2$, $3$은 $2$ 쪽)과 변이 $\{1, 3\}$인 것(무게 $3$, $3$은 $1$ 쪽)이므로 $\varphi_{1,2}$의 $1$, $3$, $2$에서의 값은 $\frac{5}{11}$, $\frac{3}{11}$, $0$입니다. $c(1, 3)(\frac{5}{11} - \frac{3}{11}) = \frac{6}{11}$로 맞습니다. $\operatorname{Reff}(1, 2) = \frac{5}{11}$입니다.
:::

:::example[가운데 변이 있는 네 점]
$V = \{a, x, y, b\}$이고 $c(a, x) = c(y, b) = c(x, y) = 1$, $c(a, y) = c(x, b) = 2$라 합시다. 변 다섯 가운데 셋을 고른 열 가지에서 세 점 $a, x, y$나 $x, y, b$를 둘러싼 둘을 빼면 생성나무는 여덟이고 $\mathrm{W}_c = 21$입니다. $a$와 $b$를 가르는 두 조각 숲도 여덟이고 무게의 합은 $15$입니다. 그 가운데 $x$가 $a$ 쪽에 있는 것의 무게의 합은 $6$, $y$가 $a$ 쪽에 있는 것은 $9$이므로
$$
\begin{gathered}
\operatorname{Reff}(a, b) = \tfrac{15}{21} = \tfrac{5}{7}, \\
u_{a,b}(x) = \tfrac{6}{15} = \tfrac{2}{5}, \\
u_{a,b}(y) = \tfrac{9}{15} = \tfrac{3}{5}
\end{gathered}
$$
입니다. [[effective-resistance-examples|유효저항의 계산 예]]의 (5)의 (ii)에서 연립방정식으로 얻은 값과 같습니다.
:::

:::counterexample[무게를 무시하고 나무마다 똑같이 낸 평균]
위의 삼각형에서 세 나무를 똑같이 $\frac{1}{3}$씩 평균하면 $1$에서 $2$로 $\frac{2}{3}$, $3$을 거쳐 $\frac{1}{3}$이 흐릅니다. 이것도 $1$에서 $2$로의 단위 흐름이지만 전류가 아닙니다. 전도도로 나눈 차를 두 길로 구하면 바로 가는 길에서 $\frac{2}{3}$, 돌아가는 길에서 $\frac{1}{3} \cdot \frac{1}{3} + \frac{1}{3} \cdot \frac{1}{2} = \frac{5}{18}$로 달라, 어떤 함수의 차로도 적을 수 없습니다. 세 나무의 무게가 모두 같을 때는 똑같이 평균해도 되지만 여기서는 무게가 서로 다릅니다.
:::

## 확인 질문

:::check[$G_c$ 가 나무이면 (1)과 (3)은 무엇을 말하는가?]
생성나무가 $G_c$ 하나뿐이므로 단위 전류는 $a$에서 $b$로 가는 하나뿐인 경로를 따라 흐르는 $1$입니다. $\mathsf{F}(a, b)$의 원소는 그 경로의 변 하나를 지운 것이므로 $\mathrm{W}_c(a, b) / \mathrm{W}_c$는 경로의 변마다 $\frac{1}{c(e)}$을 더한 것입니다. 한 줄로 이은 저항의 합입니다.
:::

:::check[$a = b$ 이면 정리는 성립하는가?]
성립합니다. $\mathsf{F}(a, a) = \emptyset$이므로 (2)의 첫 식과 (3)의 오른쪽은 $0$이고, $\varphi_{a,a} = 0$, $\operatorname{Reff}(a, a) = 0$입니다. $a$에서 $a$로 가는 경로는 길이가 $0$이어서 $\theta_T = 0$이고 (1)의 양변도 $0$입니다. 전압과 유효 전도도의 식은 $a \ne b$일 때만 뜻이 있습니다.
:::

:::check[$\theta_{a,b}(x, y)$ 의 절댓값이 $1$ 을 넘을 수 있는가?]
넘을 수 없습니다. (1)에 의해 함께 일어나지 않는 두 사건의 확률의 차이기 때문입니다. 단위 전류를 흘릴 때 어느 변에도 $1$보다 많은 전류가 흐르지 않는다는 말입니다.
:::
