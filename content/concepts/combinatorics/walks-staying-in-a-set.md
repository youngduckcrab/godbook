---
title: 한 집합에 머무는 걷기
title_en: Random Walks Staying in a Set
aliases: [걷기가 집합 안에 머물 확률, 확장 그래프 위의 걷기의 머무름 어림, walks confined to a set, hitting property of expander walks, expander walk bound]
kind: theorem
field: combinatorics
msc: ["05C81", "05C50", "60J10"]
level: undergrad
summary: 정칙 회로망에서 시작점을 고르게 고르고 무작위로 걸을 때, 처음부터 k걸음 뒤까지 정해진 집합을 한 번도 벗어나지 않을 확률을 집합의 비율과 고윳값으로 어림한다.
requires: [subset, function, number-of-elements-is-unique, order-properties-of-reals, absolute-value, power-of-a-real-number, sum-over-a-finite-set, norm-in-inner-product-space, orthogonal-vectors, cauchy-schwarz-inequality, power-of-linear-map, weighted-network, path-space-of-a-network, symmetric-weight-operators, ordered-eigenvalues, expander-mixing-lemma, convergence-rate-of-walks-from-eigenvalues]
proof: full
sources:
  - ref: afp-expander-graphs
    loc: "hitting_property, Expander_Graphs_Walks.thy:415–447, 493–496"
    checked: original
    note: "출처의 hitting_property 는 꼭짓점 l 개를 지나는 걸음에서 시각의 집합 I ⊆ {0, …, l−1} 을 정하고, I 의 시각에 모두 S 에 있을 확률이 (μ + Λ_a(1−μ))^{|I|} 이하라고 한다. μ 는 이 항목의 β, Λ_a 는 σ/d 이다. I 를 모든 시각으로 두면 지수가 l = k + 1 이다. 이 항목은 모든 시각의 경우만 다루고, 시각 0 의 인수를 β 로 두어 (2)의 오른쪽이 β·(β + (σ/d)(1−β))^k 이다. β 는 그 인수 이하이므로 이 경우에는 출처의 한계보다 크지 않다. 출처는 행렬을 차례로 곱한 식을 어림하고, 이 항목은 S 로 줄인 무게의 인접 사상 하나를 거듭제곱한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망과 $\operatorname{nb}(x)$는 [[weighted-network|회로망과 전도도]]의 것이고, 전이확률 $p(x, y)$, $k$걸음 경로 공간 $\operatorname{Pa}_k(x)$와 그 확률 $\mathrm{P}^x_k$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이다. $\mathrm{M}_c$와 $\mathbb{R}^V_S$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $d$-정칙 회로망과 $\sigma(V, c)$는 [[expander-mixing-lemma|섞임 보조정리]]의 것이다.

$(V, c)$가 $d$-정칙 회로망이고 $n = |V| \ge 2$, $\sigma = \sigma(V, c)$라 하자. $S$가 $V$의 공집합이 아닌 부분집합일 때
$$
\beta = \frac{|S|}{n}, \qquad \rho = \beta + \frac{\sigma}{d} (1 - \beta)
$$
로 쓴다. $x \in V$와 $0$ 이상인 정수 $k$에 대하여, 시각 $0$부터 $k$까지 모두 $S$에 있는 경로 전체의 집합을
$$
\begin{aligned}
&A_k(x) = \{\omega \in \operatorname{Pa}_k(x) : \\
&\quad 0 \le h \le k\text{인 모든 } h\text{에서} \\
&\quad \omega(h) \in S\}
\end{aligned}
$$
로 쓴다. $x \notin S$이면 $A_k(x) = \emptyset$이다. 다음이 성립한다.

1. (이차식의 어림) $f \in \mathbb{R}^V_S$, 곧 $V - S$ 위에서 $0$인 $f \in \mathbb{R}^V$에 대하여 $|\langle \mathrm{M}_c f, f \rangle| \le d \rho \lVert f \rVert^2$이다.
2. (고르게 고른 시작점) 시작점을 $V$에서 고르게 고를 때 시각 $0$부터 $k$까지 모두 $S$에 있을 확률은 $\beta \rho^k$ 이하이다. 곧
   $$
   \frac{1}{n} \sum_{x \in V} \mathrm{P}^x_k(A_k(x)) \le \beta \rho^k
   $$
   이다.
3. (정해진 시작점) $x \in S$이면 $\mathrm{P}^x_k(A_k(x)) \le \sqrt{|S|}\, \rho^k$이다. 또 $\mathrm{P}^x_k(A_k(x)) \le \rho^k$인 $x \in S$가 있다.
4. ($\rho$의 범위) $0 < \beta \le \rho \le 1$이다. $\rho < 1$인 것은 정확히 $\sigma < d$이고 $S \ne V$일 때이다.
:::

:::english
Networks and $\operatorname{nb}(x)$ are as in the entry on networks and conductances; the transition probability $p(x, y)$, the $k$-step path space $\operatorname{Pa}_k(x)$ and its probability $\mathrm{P}^x_k$ are as in the entry on walks on a network and path spaces. $\mathrm{M}_c$ and $\mathbb{R}^V_S$ are as in the entry on the two operators determined by a symmetric weight, and $d$-regular networks and $\sigma(V, c)$ are as in the entry on the expander mixing lemma.

Let $(V, c)$ be a $d$-regular network, $n = |V| \ge 2$ and $\sigma = \sigma(V, c)$. For a nonempty subset $S$ of $V$ write
$$
\beta = \frac{|S|}{n}, \qquad \rho = \beta + \frac{\sigma}{d} (1 - \beta).
$$
For $x \in V$ and an integer $k \ge 0$, the set of all paths that are in $S$ at every time from $0$ to $k$ is written
$$
\begin{aligned}
&A_k(x) = \{\omega \in \operatorname{Pa}_k(x) : \\
&\quad \omega(h) \in S \text{ for all } h \\
&\quad \text{with } 0 \le h \le k\}.
\end{aligned}
$$
If $x \notin S$, then $A_k(x) = \emptyset$. The following hold.

1. (Estimate of the quadratic form) If $f \in \mathbb{R}^V_S$, that is, $f \in \mathbb{R}^V$ is $0$ on $V - S$, then $|\langle \mathrm{M}_c f, f \rangle| \le d \rho \lVert f \rVert^2$.
2. (Uniformly chosen starting point) If the starting point is chosen uniformly from $V$, the probability of being in $S$ at every time from $0$ to $k$ is at most $\beta \rho^k$. That is,
   $$
   \frac{1}{n} \sum_{x \in V} \mathrm{P}^x_k(A_k(x)) \le \beta \rho^k.
   $$
3. (Fixed starting point) If $x \in S$, then $\mathrm{P}^x_k(A_k(x)) \le \sqrt{|S|}\, \rho^k$. Moreover there is an $x \in S$ with $\mathrm{P}^x_k(A_k(x)) \le \rho^k$.
4. (Range of $\rho$) $0 < \beta \le \rho \le 1$. We have $\rho < 1$ if and only if $\sigma < d$ and $S \ne V$.
:::

## 직관

$V$에서 점을 $k + 1$번 따로따로 고르게 뽑으면 모두 $S$에 들 확률은 $\beta^{k + 1}$입니다. 뽑는 대신 한 점을 고른 뒤 회로망을 따라 $k$걸음을 걸으면 이웃한 두 시각의 점은 서로 관계가 있습니다. 그래도 $\frac{\sigma}{d}$가 작으면 머물 확률이 $\beta \cdot \beta^k$ 대신 $\beta \rho^k$으로 어림되고, $\rho$는 $\beta$보다 $\frac{\sigma}{d}(1 - \beta)$만큼 클 뿐입니다.

한 걸음마다 $S$ 밖으로 나간 몫을 지운다고 생각하면 식이 나옵니다. $S$에만 값이 있는 함수에 $\mathrm{M}_c$를 작용하고 $S$ 밖의 값을 $0$으로 바꾸는 일을 되풀이하는 것이고, 이 일은 $S$로 줄인 무게의 인접 사상을 거듭 작용하는 것과 같습니다. 그러니 그 사상의 고윳값만 어림하면 됩니다. $S$에만 값이 있는 함수는 $S$가 작을수록 상수함수를 닮기 어려워서, 노름의 제곱 가운데 평균이 차지하는 몫이 많아야 $\beta$입니다. 이 몫에는 $d$가, 나머지에는 $\sigma$가 곱해져 $d\beta + \sigma(1 - \beta) = d\rho$가 됩니다.

## 증명

:::idea
머물 확률 $q_k(x)$를 $S$ 위의 함수로 보면 $q_{k+1}$은 $q_k$에 $S$로 줄인 무게의 인접 사상을 작용하고 $d$로 나눈 것이다. (1)이 그 사상의 고윳값을 어림한다.
:::

:::hint
$f \in \mathbb{R}^V_S$의 평균 $\bar{f}$에 대하여 $n \bar{f}^2$을 코시–슈바르츠 부등식으로 $\lVert f \rVert^2$과 견주어 보십시오.
:::

:::hint
첫걸음으로 나누면, $x \in S$에서 $k + 1$걸음 동안 머무는 것은 $S$에 있는 이웃 $y$로 간 다음 $y$에서 $k$걸음 동안 머무는 것입니다.
:::

:::proof
섞임 보조정리의 (1)의 (i)에 의해 $d > 0$이고 $0 \le \sigma \le d$이다.

**(4).** $S \ne \emptyset$이므로 $0 < \beta \le 1$이다. $\rho - \beta = \frac{\sigma}{d}(1 - \beta) \ge 0$이고 $1 - \rho = \bigl(1 - \frac{\sigma}{d}\bigr)(1 - \beta) \ge 0$이다. 뒤의 곱이 양수인 것은 정확히 두 인수가 모두 양수일 때, 곧 $\sigma < d$이고 $S \ne V$일 때이다.

**(1).** $\bar{f} = \frac{1}{n} \sum_{x \in V} f(x)$이고 $g = f - \bar{f} e_V$라 하자. $\langle f, e_S \rangle = \sum_{x \in S} f(x) = n \bar{f}$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $n^2 \bar{f}^2 \le \lVert f \rVert^2 |S|$이고, $t = n \bar{f}^2$이라 하면 $0 \le t \le \beta \lVert f \rVert^2$이다. $g$의 평균은 $0$이고, 섞임 보조정리의 (2)에 의해 $\lVert g \rVert^2 = \lVert f \rVert^2 - t$이다. $\mathrm{M}_c e_V = d\, e_V$이고 $\mathrm{M}_c g$와 $g$는 $e_V$와 직교하므로
$$
\langle \mathrm{M}_c f, f \rangle = d t + \langle \mathrm{M}_c g, g \rangle
$$
이다. 섞임 보조정리의 (1)의 (ii)와 $d - \sigma \ge 0$에 의해
$$
\begin{aligned}
|\langle \mathrm{M}_c f, f \rangle| &\le d t + \sigma \bigl(\lVert f \rVert^2 - t\bigr) \\
&= \sigma \lVert f \rVert^2 + (d - \sigma) t \\
&\le \bigl(\sigma + (d - \sigma) \beta\bigr) \lVert f \rVert^2 \\
&= d \rho \lVert f \rVert^2
\end{aligned}
$$
이다.

**(2), (3).** $b = c|_{S \times S}$라 하자. $b$는 $S$ 위의 대칭 무게이다. $q_k \in \mathbb{R}^S$를 $q_k(x) = \mathrm{P}^x_k(A_k(x))$로 정한다. $\mathbb{R}^S$에서 모든 값이 $1$인 함수를 $u$라 하고, 모든 $k \ge 0$에서
$$
q_k = d^{-k}\, \mathrm{M}_b^k u
$$
라는 것을 귀납으로 보인다. $k = 0$이면 $x \in S$에서 $A_0(x) = \operatorname{Pa}_0(x)$이므로 $q_0 = u$이다. $k$에서 성립한다고 하고 $x \in S$라 하자. $y \in \operatorname{nb}(x)$이고 $\eta \in \operatorname{Pa}_k(y)$일 때, $\eta$ 앞에 $x$를 붙인 경로가 $A_{k+1}(x)$에 드는 것은 정확히 $\eta \in A_k(y)$일 때이다. 회로망 위의 걷기와 경로 공간의 (3)에 의해
$$
\begin{aligned}
q_{k+1}(x) &= \sum_{y \in \operatorname{nb}(x)} p(x, y)\, \mathrm{P}^y_k(A_k(y)) \\
&= \frac{1}{d} \sum_{y \in S} c(x, y)\, q_k(y) \\
&= \frac{1}{d} \mathrm{M}_b q_k(x)
\end{aligned}
$$
이다. 둘째 등호는 $y \notin S$이면 $A_k(y) = \emptyset$이고 $y \notin \operatorname{nb}(x)$이면 $c(x, y) = 0$이라는 것이다.

$g \in \mathbb{R}^S$를 $V - S$ 위에서 $0$으로 넓힌 함수를 $\hat{g}$라 하면, 대칭 무게가 정하는 두 사상의 (5)에 의해 $\lVert \hat{g} \rVert = \lVert g \rVert$이고 $\langle \mathrm{M}_b g, g \rangle = \langle \mathrm{M}_c \hat{g}, \hat{g} \rangle$이다. (1)에 의해 모든 $g \in \mathbb{R}^S$에서 $|\langle \mathrm{M}_b g, g \rangle| \le d \rho \lVert g \rVert^2$이고, $\mathrm{M}_b$는 자기수반이므로 [[ordered-eigenvalues|크기순 고윳값]]의 (7)에 의해 $\lVert \mathrm{M}_b g \rVert \le d \rho \lVert g \rVert$이다. 이것을 $k$번 쓰면 $\lVert q_k \rVert \le \rho^k \lVert u \rVert = \rho^k \sqrt{|S|}$이다.

$x \in S$이면 $q_k(x) \le \lVert q_k \rVert$이므로 (3)의 첫째 부등식이다. 또 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
\sum_{x \in S} q_k(x) &= \langle q_k, u \rangle \\
&\le \lVert q_k \rVert \sqrt{|S|} \le \rho^k |S|
\end{aligned}
$$
이다. $x \notin S$이면 $\mathrm{P}^x_k(A_k(x)) = 0$이므로 양변을 $n$으로 나누면 (2)이다. 모든 $x \in S$에서 $q_k(x) > \rho^k$이면 왼쪽이 $\rho^k |S|$보다 커지므로, $q_k(x) \le \rho^k$인 $x \in S$가 있다.
:::

## 예시와 반례

:::example[따로따로 뽑는 것과 같은 걷기]
$V$가 원소를 $n \ge 2$개 갖고, 고리까지 포함해 모든 $x, y$에서 $c(x, y) = 1$이면 한 걸음마다 $V$에서 고르게 새로 뽑는 것과 같습니다. 평균이 $0$인 $f$에서 $\mathrm{M}_c f = 0$이므로 $\sigma = 0$이고 $\rho = \beta$입니다. (2)의 오른쪽은 $\beta^{k+1}$이고, 실제 확률도 $\beta \cdot \beta^k$이라 등호입니다.
:::

:::example[완전그래프 위에서 절반에 머물기]
꼭짓점이 $10$개인 완전그래프에서 $|S| = 5$라 합시다. $d = 9$이고 $\sigma = 1$이므로(평균이 $0$인 $f$에서 $\mathrm{M}_c f = -f$입니다) $\rho = \frac{1}{2} + \frac{1}{9} \cdot \frac{1}{2} = \frac{5}{9}$입니다. $S$의 점의 이웃 $9$개 가운데 $S$에 있는 것은 $4$개이므로, 시작점을 고르게 골라 $k$걸음 동안 $S$에 머물 확률은 정확히 $\frac{1}{2} \bigl(\frac{4}{9}\bigr)^k$이고 (2)의 한계는 $\frac{1}{2} \bigl(\frac{5}{9}\bigr)^k$입니다.
:::

:::counterexample[이어져 있지 않은 회로망에서의 머무름]
꼭짓점 넷의 완전그래프 두 개를 꼭짓점이 겹치지 않게 함께 놓고, 그 하나의 꼭짓점 전체를 $S$라 합시다. $S$에서 시작하면 $S$를 벗어날 수 없으므로 시작점을 고르게 고를 때 머물 확률은 모든 $k$에서 $\frac{1}{2}$입니다. 여기서는 $\sigma = d = 3$이고 $\rho = 1$이어서 (2)의 한계도 $\frac{1}{2}$로 줄지 않습니다. $S \ne V$만으로는 머물 확률이 $0$으로 가지 않습니다.
:::

:::counterexample[(3)의 첫째 부등식에서 $\sqrt{|S|}$을 뺄 때]
네 점을 $3, 1, 2, 4$의 차례로 한 줄로 이어 이웃한 두 점 사이의 전도도를 $1$로 하고, 양 끝 $3$과 $4$에 전도도 $1$인 고리를 줍시다. 모든 $c_x$가 $2$입니다. $S = \{1, 3, 4\}$이면 $3$의 이웃은 $1$과 $3$이므로 $3$에서 출발한 걷기는 한 걸음 뒤에도 반드시 $S$에 있습니다. 이 회로망은 연결 회로망이고 고리가 있어 두 쪽으로 갈라지지 않으므로, [[convergence-rate-of-walks-from-eigenvalues|고윳값과 무작위 걷기의 빠르기]]의 (4)의 (iii)에 의해 $\sigma < 2$이고 $\rho < 1$입니다. 그런데 $\mathrm{P}^3_1(A_1(3)) = 1$은 $\rho$보다 큽니다. 시작점을 정해 두고 모든 시작점에서 성립하는 어림을 말하려면 $\sqrt{|S|}$ 같은 인수가 필요합니다.
:::

## 확인 질문

:::check[$k = 0$이면 (2)는 무엇인가? $S = V$이면?]
$k = 0$이면 양변이 모두 $\beta$입니다. 시작점이 $S$에 들 확률이 $\beta$이기 때문입니다. $S = V$이면 $\beta = \rho = 1$이고 머물 확률도 $1$이라 역시 등호입니다.
:::

:::check[$\sigma \le \frac{d}{10}$이고 $S$가 $V$의 절반이면, 시작점을 고르게 고를 때 $20$걸음 동안 $S$를 벗어나지 않을 확률은 얼마 이하인가?]
$\rho \le \frac{1}{2} + \frac{1}{10} \cdot \frac{1}{2} = \frac{11}{20}$이므로 $\frac{1}{2} \bigl(\frac{11}{20}\bigr)^{20}$ 이하입니다. 이 수는 $0.000004$보다 작습니다. 스물한 번 따로 뽑을 때의 $\bigl(\frac{1}{2}\bigr)^{21}$은 $0.0000005$쯤입니다. 어림에는 $V$의 크기가 나오지 않습니다.
:::
