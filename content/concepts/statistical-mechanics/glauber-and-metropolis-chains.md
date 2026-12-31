---
title: 글라우버 연쇄와 메트로폴리스 연쇄
title_en: Glauber and Metropolis Chains
aliases: [글라우버 연쇄, 글라우버 동역학, 메트로폴리스 연쇄, 메트로폴리스 알고리즘, Glauber dynamics, heat-bath dynamics, Metropolis algorithm, Markov chain Monte Carlo]
kind: definition
field: statistical-mechanics
msc: ["60J10", "82C20", "65C40"]
level: undergrad
summary: 주어진 확률분포를 고정 분포로 갖는 마르코프 연쇄를 만드는 두 방법을 정의한다. 글라우버 연쇄는 꼭짓점 하나를 골라 그 스핀을 조건부 확률로 다시 뽑고, 메트로폴리스 연쇄는 제안을 받아들이거나 물리친다. 분배함수를 몰라도 두 연쇄를 돌릴 수 있다.
requires: [ising-model-on-a-finite-graph, stochastic-matrix, power-of-linear-map, ergodic-and-regular-chains, accessible-states, examples-of-ergodic-chains, reversible-chain, fixed-vector-of-an-ergodic-chain, matrix-power-as-path-sum, entropy-of-a-finite-distribution]
sources:
  - ref: levin-luczak-peres-curie-weiss
    loc: "1.1절, 식 (1.3), p.2, 2.1절, 식 (2.1a), p.5"
    checked: original
    note: "글라우버 연쇄의 정의이다. 출처는 모든 변의 상호작용이 같고 외부장이 없는 경우이고, 고른 꼭짓점의 새 스핀이 1 일 확률을 지수함수의 비로 적는다. 가역이라는 것은 쉽게 보인다고만 적는다. 완전그래프에서 이 확률을 쌍곡탄젠트로 쓴 것이 (2.1a)이다."
  - ref: robert-metropolis-hastings
    loc: "2.1절, p.2, 2.2절, Algorithm 1, pp.3–4"
    checked: original
    note: "출처의 알고리즘은 밀도 위에서 정의되고 제안이 대칭이 아니어도 된다. 여기서는 유한집합 위에서 제안이 대칭인 경우만 다룬다. 출처는 연쇄가 기약이면 목표 밀도가 보존된다고 증명 없이 적는다. 확인 질문 '메트로폴리스 연쇄를 돌릴 때 분배함수를 몰라도 되는 까닭은 무엇인가?'는 목표 밀도를 상수배까지만 알면 된다는 2.1절의 말과 같은 내용이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$X$는 공집합이 아닌 유한집합이고 $r = |X|$이다. $\{1, \dots, r\}$에서 $X$로의 전단사 하나로 $X$의 원소에 번호를 붙인다. 모든 $x$, $y \in X$에서 $P(x, y) \ge 0$이고 모든 $x$에서 $\sum_{y \in X}P(x, y) = 1$인 함수 $P : X \times X \to \mathbb{R}$를 **$X$ 위의 전이행렬**이라 하고, 번호를 써서 $r \times r$ [[stochastic-matrix|전이행렬]]로 본다. $P^t(x, y)$는 행렬의 거듭제곱의 성분이고, $B \subseteq X$이면 $P^t(x, B) = \sum_{y \in B}P^t(x, y)$로 쓴다. 번호를 바꾸면 행과 열의 자리가 함께 바뀔 뿐이므로, 이 값과 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 말은 번호를 붙이는 방법에 따라 달라지지 않는다. $\mu$는 $X$ 위의 [[entropy-of-a-finite-distribution|확률 질량 함수]]이고 값이 모두 양수라 하자. 모든 $x$, $y$에서
$$
\mu(x)P(x, y) = \mu(y)P(y, x)
$$
이면 $P$가 $\mu$와 상세 균형을 이룬다고 한다. 이것은 $\mu$의 값들이 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (2)의 상세 균형 조건을 만족한다는 말이다.

**글라우버 연쇄.** $G = (V, E)$ 위의 상호작용 $J$, 외부장 $h$인 [[ising-model-on-a-finite-graph|이징 모형]]의 분포를 $\mu$라 하고 $n = |V|$라 하자. $x \in V$와 $\sigma \in \{-1, 1\}^V$에 대하여 $x$의 스핀을 $1$, $-1$로 바꾼 배열을 $\sigma^{x+}$, $\sigma^{x-}$라 하고
$$
\begin{aligned}
b_x(\sigma) &= h_x + \sum_{y \in \Gamma_G(x)}J_{xy}\sigma_y, \\
a_x(\sigma) &= \tfrac{1}{2}(1 + \tanh b_x(\sigma))
\end{aligned}
$$
로 둔다. $\{-1, 1\}^V$ 위의 전이행렬 $P_x$를 $P_x(\sigma, \sigma^{x+}) = a_x(\sigma)$, $P_x(\sigma, \sigma^{x-}) = 1 - a_x(\sigma)$, 나머지는 $0$으로 정하고
$$
P(\sigma, \tau) = \frac{1}{n}\sum_{x \in V}P_x(\sigma, \tau)
$$
로 둔다. $P$를 이 모형의 **글라우버 연쇄**(Glauber dynamics)라 한다. 꼭짓점 $x$를 균등하게 고르고, 나머지 스핀이 주어졌을 때의 조건부 확률로 $x$의 스핀을 다시 뽑는 것이다.

**메트로폴리스 연쇄.** $Q$는 $X$ 위의 전이행렬이고 에르고딕 연쇄이며, 모든 $x$, $y$에서 $Q(x, y) = Q(y, x)$라 하자. $x \ne y$이면
$$
P(x, y) = Q(x, y)\min\Bigl\{1, \frac{\mu(y)}{\mu(x)}\Bigr\}
$$
로 두고, $P(x, x)$는 $1$에서 $y \ne x$인 $P(x, y)$를 모두 뺀 수로 둔다. $P$를 제안 $Q$, 목표 $\mu$의 **메트로폴리스 연쇄**(Metropolis chain)라 한다.

다음이 성립한다.

1. (상세 균형) $X$ 위의 전이행렬 $P$가 $\mu$와 상세 균형을 이룬다고 하자.
   - (i) $0$ 이상인 모든 정수 $t$와 $y \in X$에서 $\sum_{x \in X}\mu(x)P^t(x, y) = \mu(y)$이다.
   - (ii) $P$가 에르고딕 연쇄이면 $P$는 [[reversible-chain|가역 연쇄]]이고 그 고정 확률벡터는 $\mu$이다. $P$가 정칙 연쇄이면 모든 $x$, $y \in X$에서 $t$가 커질 때 $P^t(x, y)$는 $\mu(y)$로 수렴한다.
2. (글라우버 연쇄) 글라우버 연쇄 $P$는 $\mu$와 상세 균형을 이룬다. 또 모든 $\sigma$, $\tau$에서 $P^n(\sigma, \tau) > 0$이다. 따라서 $P$는 정칙 연쇄이고 $P^t(\sigma, \tau)$는 $\mu(\tau)$로 수렴한다.
3. (메트로폴리스 연쇄) 메트로폴리스 연쇄 $P$는 $X$ 위의 전이행렬이고 에르고딕 연쇄이며 $\mu$와 상세 균형을 이룬다. $P(x, x) > 0$인 $x$가 있으면 $P$는 정칙 연쇄이고 $P^t(x, y)$는 $\mu(y)$로 수렴한다. $\mu$가 상수함수가 아니거나 $Q(x, x) > 0$인 $x$가 있으면 이 조건이 성립한다.
:::

:::english
Let $X$ be a nonempty finite set and $r = |X|$. Number the elements of $X$ by a bijection from $\{1, \dots, r\}$ to $X$. A function $P : X \times X \to \mathbb{R}$ with $P(x, y) \ge 0$ for all $x$, $y \in X$ and $\sum_{y \in X}P(x, y) = 1$ for every $x$ is called a **transition matrix on $X$**, and by means of the numbering it is regarded as an $r \times r$ transition matrix. $P^t(x, y)$ is the entry of the matrix power, and for $B \subseteq X$ write $P^t(x, B) = \sum_{y \in B}P^t(x, y)$. Changing the numbering only permutes rows and columns together, so these values and the notions of ergodic and regular chain do not depend on the numbering. Let $\mu$ be a probability mass function on $X$ all of whose values are positive. If
$$
\mu(x)P(x, y) = \mu(y)P(y, x)
$$
for all $x$, $y$, we say that $P$ is in detailed balance with $\mu$. This says that the values of $\mu$ satisfy the detailed balance condition defined earlier.

**The Glauber chain.** Let $\mu$ be the distribution of the Ising model on $G = (V, E)$ with coupling $J$ and external field $h$, and let $n = |V|$. For $x \in V$ and $\sigma \in \{-1, 1\}^V$ let $\sigma^{x+}$, $\sigma^{x-}$ be the configurations obtained by changing the spin at $x$ to $1$, $-1$, and put
$$
\begin{aligned}
b_x(\sigma) &= h_x + \sum_{y \in \Gamma_G(x)}J_{xy}\sigma_y, \\
a_x(\sigma) &= \tfrac{1}{2}(1 + \tanh b_x(\sigma)).
\end{aligned}
$$
Define the transition matrix $P_x$ on $\{-1, 1\}^V$ by $P_x(\sigma, \sigma^{x+}) = a_x(\sigma)$, $P_x(\sigma, \sigma^{x-}) = 1 - a_x(\sigma)$, the other values being $0$, and put
$$
P(\sigma, \tau) = \frac{1}{n}\sum_{x \in V}P_x(\sigma, \tau).
$$
$P$ is called the **Glauber chain** (Glauber dynamics) of the model. It chooses a vertex $x$ uniformly and draws the spin at $x$ again from its conditional probability given the other spins.

**The Metropolis chain.** Let $Q$ be a transition matrix on $X$ that is an ergodic chain and satisfies $Q(x, y) = Q(y, x)$ for all $x$, $y$. For $x \ne y$ put
$$
P(x, y) = Q(x, y)\min\Bigl\{1, \frac{\mu(y)}{\mu(x)}\Bigr\},
$$
and let $P(x, x)$ be $1$ minus the sum of all $P(x, y)$ with $y \ne x$. $P$ is called the **Metropolis chain** with proposal $Q$ and target $\mu$.

The following hold.

1. (Detailed balance) Let the transition matrix $P$ on $X$ be in detailed balance with $\mu$.
   - (i) For every integer $t \ge 0$ and $y \in X$, $\sum_{x \in X}\mu(x)P^t(x, y) = \mu(y)$.
   - (ii) If $P$ is an ergodic chain, then $P$ is a reversible chain and its fixed probability vector is $\mu$. If $P$ is a regular chain, then for all $x$, $y \in X$, $P^t(x, y)$ converges to $\mu(y)$ as $t$ grows.
2. (Glauber chain) The Glauber chain $P$ is in detailed balance with $\mu$. Moreover $P^n(\sigma, \tau) > 0$ for all $\sigma$, $\tau$. Hence $P$ is a regular chain and $P^t(\sigma, \tau)$ converges to $\mu(\tau)$.
3. (Metropolis chain) The Metropolis chain $P$ is a transition matrix on $X$, is an ergodic chain and is in detailed balance with $\mu$. If $P(x, x) > 0$ for some $x$, then $P$ is a regular chain and $P^t(x, y)$ converges to $\mu(y)$. This condition holds if $\mu$ is not constant or if $Q(x, x) > 0$ for some $x$.
:::

## 직관

깁스 분포의 식은 간단하지만, 분배함수는 항이 $2^{|V|}$개인 합이라 꼭짓점이 많으면 직접 더할 수 없습니다. 그래서 분포를 계산하지 않고 그 분포를 따르는 배열을 만들어 내는 길을 찾습니다. 아무 배열에서나 시작해 조금씩 고쳐 나가되, 고치는 규칙이 목표 분포를 바꾸지 않게 하는 것입니다.

상세 균형은 그 가장 쉬운 방법입니다. 목표 분포를 따라 많은 사람이 흩어져 있을 때, $x$에서 $y$로 옮기는 사람과 $y$에서 $x$로 옮기는 사람의 수가 언제나 같으면 전체의 분포는 변하지 않습니다.

두 연쇄 모두 분배함수를 쓰지 않습니다. 글라우버 연쇄는 이웃의 스핀만 보고, 메트로폴리스 연쇄는 두 확률의 비만 봅니다. 메트로폴리스 연쇄는 확률이 커지는 제안은 늘 받아들이고, 작아지는 제안은 비율만큼만 받아들입니다. 물리치면 그 자리에 머뭅니다.

수렴한다는 것과 빨리 수렴한다는 것은 다른 말입니다. (2)와 (3)은 몇 걸음이면 충분한지 말해 주지 않습니다.

## 증명

:::idea
상세 균형은 정의의 식을 대입해 확인한다. 정칙 연쇄라는 것은 모든 상태 사이를 정해진 걸음 수로 갈 수 있다는 것이다.
:::

:::hint
글라우버 연쇄에서 $\sigma$에서 $\tau$로 가려면 꼭짓점을 차례로 한 번씩 골라 스핀을 $\tau$의 것으로 뽑으면 된다.
:::

:::proof
**(1)** 번호를 붙여 $\mu$를 $1 \times r$ 행렬로 보면, [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (2)의 (i)에 의해 $\mu P = \mu$이고, 되풀이하면 $\mu P^t = \mu$이다. 이것이 (i)이다. $P$가 에르고딕 연쇄이면 가역 연쇄의 (2)에 의해 가역 연쇄이고, 성분의 합이 $1$이므로 고정 확률벡터는 $\mu$이다. $P$가 정칙 연쇄이면 에르고딕 연쇄이고(에르고딕 연쇄와 정칙 연쇄의 (1)), [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (4)에 의해 $P^t$는 모든 행이 $\mu$인 행렬로 수렴한다.

**(2)** 유한 그래프 위의 이징 모형의 (2)에 의해 $a_x(\sigma)$는 $x$ 밖의 스핀이 $\sigma$와 같다는 조건에서 $x$의 스핀이 $1$일 확률이다. 따라서 $c = \mu(\sigma^{x+}) + \mu(\sigma^{x-})$라 하면 $\mu(\sigma^{x+}) = c\,a_x(\sigma)$이고 $\mu(\sigma^{x-}) = c(1 - a_x(\sigma))$이다. $a_x(\sigma^{x+}) = a_x(\sigma^{x-})$이므로
$$
\begin{aligned}
&\mu(\sigma^{x+})P_x(\sigma^{x+}, \sigma^{x-}) \\
&\quad = c\,a_x(\sigma)(1 - a_x(\sigma)) \\
&\quad = \mu(\sigma^{x-})P_x(\sigma^{x-}, \sigma^{x+})
\end{aligned}
$$
이다. $\sigma$와 $\tau$가 $x$ 밖에서 다르면 $P_x(\sigma, \tau) = P_x(\tau, \sigma) = 0$이고, $\sigma = \tau$이면 상세 균형의 식은 당연하다. 그러므로 $P_x$는 $\mu$와 상세 균형을 이루고, $x$에 대하여 더해 $n$으로 나누면 $P$도 그렇다.

$V$의 원소를 $x_1, \dots, x_n$이라 하고 $\sigma$, $\tau$가 주어졌다고 하자. $\tau_0 = \sigma$라 하고, $\tau_i$는 $\tau_{i-1}$에서 $x_i$의 스핀을 $\tau$의 것으로 바꾼 배열이라 하면 $\tau_n = \tau$이다. $|\tanh| < 1$이므로 $0 < a_{x_i} < 1$이고 $P(\tau_{i-1}, \tau_i) \ge \frac{1}{n}P_{x_i}(\tau_{i-1}, \tau_i) > 0$이다. [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (ii)에 의해 $P^n(\sigma, \tau) > 0$이다. 따라서 $P$는 정칙 연쇄이고, 수렴은 (1)의 (ii)이다.

**(3)** $y \ne x$인 $P(x, y)$의 합은 $y \ne x$인 $Q(x, y)$의 합 이하이므로 $P(x, x) \ge Q(x, x) \ge 0$이고 $P$는 전이행렬이다. $x \ne y$이면
$$
\begin{aligned}
&\mu(x)P(x, y) \\
&= Q(x, y)\min\{\mu(x), \mu(y)\} \\
&= \mu(y)P(y, x)
\end{aligned}
$$
이다. $x \ne y$일 때 $Q(x, y) > 0$이면 $P(x, y) > 0$이다. $Q$로 $x$에서 $y$로 갈 수 있으면 제자리에 머무는 걸음을 뺀 경로로도 갈 수 있으므로 $P$로도 갈 수 있다. 따라서 $P$는 에르고딕 연쇄이다.

$P(a, a) > 0$이라 하자. 상태 $x$, $y$마다 $P^{k_x}(x, a) > 0$, $P^{l_y}(a, y) > 0$인 $0$ 이상의 정수 $k_x$, $l_y$가 있다. $N$을 모든 $k_x + l_y$ 이상인 자연수로 잡으면 행렬의 거듭제곱과 경로의 합의 (4)의 (iii)에 의해
$$
\begin{aligned}
&P^N(x, y) \\
&\ge P^{k_x}(x, a)P(a, a)^{N - k_x - l_y}P^{l_y}(a, y) \\
&> 0
\end{aligned}
$$
이다. 그러므로 $P$는 정칙 연쇄이고 (1)의 (ii)를 쓰면 된다.

$Q(x, x) > 0$이면 $P(x, x) \ge Q(x, x) > 0$이다. $\mu$가 상수함수가 아니라 하자. $\mu$가 최댓값을 갖는 상태에서 그렇지 않은 상태로 $Q$로 가는 경로가 있고, 이 경로에는 $Q(x, y) > 0$이고 $\mu(y) < \mu(x)$인 이웃한 두 상태 $x$, $y$가 있다. 이때
$$
\begin{aligned}
P(x, x) &\ge Q(x, y) - P(x, y) \\
&= Q(x, y)\Bigl(1 - \frac{\mu(y)}{\mu(x)}\Bigr) > 0
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[꼭짓점이 하나인 글라우버 연쇄]
$V = \{x\}$이면 $P$의 두 행은 모두 $\bigl(\frac{1 + \tanh h_x}{2}, \frac{1 - \tanh h_x}{2}\bigr)$, 곧 $\mu$입니다. 한 걸음이면 어디에서 시작했든 분포가 정확히 $\mu$가 됩니다.
:::

:::example[이징 모형의 메트로폴리스 연쇄]
$Q(\sigma, \tau)$를 $\tau$가 $\sigma$의 스핀 하나를 뒤집은 배열일 때 $\frac{1}{n}$로 둡니다. $\tau$가 $x$의 스핀을 뒤집은 것이고 $b = h_x + \sum_y J_{xy}\sigma_y$이면 $\frac{\mu(\tau)}{\mu(\sigma)} = \exp(-2b\sigma_x)$입니다. $b\sigma_x \le 0$이면 늘 뒤집고, 아니면 확률 $\exp(-2b\sigma_x)$로 뒤집습니다. 글라우버 연쇄가 뒤집을 확률은 $\frac{1}{1 + \exp(2b\sigma_x)}$이므로 메트로폴리스 연쇄가 더 자주 뒤집습니다.
:::

:::counterexample[머무는 상태가 없으면 수렴하지 않을 수 있다]
$X = \{u, v\}$이고 $\mu(u) = \mu(v) = \frac{1}{2}$, $Q(u, v) = Q(v, u) = 1$이라 합시다. 모든 제안을 받아들이므로 $P = Q$이고, $P^t(u, u)$는 $t$가 짝수이면 $1$, 홀수이면 $0$이어서 수렴하지 않습니다. $P$는 에르고딕 연쇄이고 $\mu$와 상세 균형을 이루지만 정칙 연쇄가 아닙니다.
:::

## 확인 질문

:::check[메트로폴리스 연쇄를 돌릴 때 분배함수를 몰라도 되는 까닭은 무엇인가?]
받아들이는 확률에 $\mu(y)/\mu(x)$만 나타나고, 두 값에 같은 분배함수가 나누어져 있어 약분되기 때문입니다. 글라우버 연쇄의 $a_x(\sigma)$도 이웃의 스핀과 $J$, $h$만으로 정해집니다.
:::

:::check[꼭짓점을 무작위로 고르지 않고 정해진 순서로 돌아가며 다시 뽑아도 μ 가 고정되는가?]
고정됩니다. $P_x$마다 $\mu P_x = \mu$이므로 순서대로 곱한 행렬 $P_{x_1}\cdots P_{x_n}$도 $\mu$를 고정합니다. 다만 이 곱은 일반적으로 상세 균형을 이루지 않습니다.
:::
