---
title: 독립인 좌표와 확률을 옮기는 함수
title_en: Independent Coordinates and Maps That Transfer Probability
aliases: [독립인 좌표, 독립인 결합, 확률을 옮기는 함수, 독립인 확률변수의 무한 열, independent coordinates, independent coupling, transfer of probability]
kind: theorem
field: probability
msc: ["60A10", "60G50", "60F15"]
level: undergrad
summary: "시각마다 따로 정한 분포로 좌표가 서로 독립인 경로 공간을 만들고, 두 경로 공간을 서로 영향을 주지 않게 한 공간에 놓는다. 한 경로 공간에서 다른 경로 공간으로 가는 함수가 유한한 시각의 확률만 맞추면 영집합, 기댓값, 큰 수의 강법칙까지 옮긴다는 것을 증명한다."
requires: [path-space-over-countable-times, expectation-on-a-path-space, events-with-determined-probability, integral-on-a-set-algebra, null-sets-for-a-set-algebra, discrete-probability-space, expectation, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, product-over-a-finite-set-in-a-commutative-ring, strong-law-of-large-numbers, stationary-measure-on-sequences, probability-on-infinite-sequences, operations-on-countable-sets, pairing-of-natural-numbers, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 7.2 The strong law of large numbers, Theorem 7.11 (p.53); 5장 2절 The Canonical Markov chain, Proposition 2.1 (p.130), Remark 2.6 (p.131)"
    checked: original
    note: "Proposition 2.1 은 [0, 1) 의 이진 숫자로 서로 독립인 균등 확률변수의 열을 만든다. (1)은 그 대신 유한한 시각의 곱 확률에서 바로 만든다. Remark 2.6 은 마르코프 연쇄가 경로의 공간의 사건에 드는 확률이 표준 공간의 확률과 같다는 것이고, (3)은 그것을 두 경로 공간 사이의 함수에 대해 적은 것이다. Theorem 7.11 은 기댓값이 있는 서로 독립이고 분포가 같은 확률변수열의 강법칙이다. (4)는 무한 열의 공간에서 증명된 강법칙을 (3)으로 옮긴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
경로 공간 $S^T$, 좌표 $X_t$, $[W]_F$, $[u]$, $\mathcal{C}_{T,S}$, 일관된 족이 정하는 확률은 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]]의 것이고, 유한 시각의 함수와 그 독립, 기댓값, 급수 표현의 족은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 것이며, 확률이 정해지는 사건과 거의 확실히는 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. $P$-영집합은 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]], 이산 확률공간은 [[discrete-probability-space|이산 확률공간]], 유한집합 위의 곱 $\prod_{t \in F}$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]에서 환을 $\mathbb{R}$로 둔 것이다. 아래에서 $T$, $T'$은 가산집합이고 $S$, $S'$은 공집합이 아닌 가산집합이다.

다음이 성립한다.

1. (독립인 좌표) $t \in T$마다 이산 확률공간 $(S, \rho_t)$가 정해져 있다고 하자.
   - (i) $T$의 유한 부분집합 $F$와 $u \in S^F$에 대하여 $\pi_F(u) = \prod_{t \in F} \rho_t(u(t))$로 정하면 $(\pi_F)$는 일관된 족이다. 이 족이 정하는 확률을 $P$라 하면 모든 $t \in T$, $a \in S$에서 $P(X_t = a) = \rho_t(a)$이다.
   - (ii) $F_1, \dots, F_n$이 쌍마다 서로소인 $T$의 유한 부분집합이고 $W_i \subseteq S^{F_i}$이면 $P([W_1]_{F_1} \cap \dots \cap [W_n]_{F_n}) = P([W_1]_{F_1}) \cdots P([W_n]_{F_n})$이다. 따라서 $V$가 집합이고 $Y_i : S^T \to V$가 $F_i$의 함수이면 $Y_1, \dots, Y_n$은 서로 독립이다. 특히 좌표의 족 $(X_t)_{t \in T}$는 서로 독립이다.
   - (iii) $T = \mathbb{N}$이고 $S$가 $\{1, \dots, N\}$이거나 $\mathbb{N}$이며 모든 $\rho_t$가 $\rho$이면, $P$는 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 베르누이 확률 $\mu_\rho$이다.
2. (독립인 결합) $P$가 $\mathcal{C}_{T,S}$ 위의 확률이고 $P'$이 $\mathcal{C}_{T',S'}$ 위의 확률이라 하자. 시각의 집합 $T'' = (\{0\} \times T) \cup (\{1\} \times T')$과 상태의 집합 $S \times S'$의 경로 공간을 $\Omega''$이라 하고, $y \in \Omega''$에 대하여 $\operatorname{pr}(y)(t)$를 $y(0, t)$의 첫째 성분, $\operatorname{pr}'(y)(t')$을 $y(1, t')$의 둘째 성분으로 정해 $\operatorname{pr} : \Omega'' \to S^T$와 $\operatorname{pr}' : \Omega'' \to S'^{T'}$을 정한다.
   - (i) $A \in \mathcal{C}_{T,S}$와 $A' \in \mathcal{C}_{T',S'}$에 대하여 $\operatorname{pr}^{-1}(A)$와 $\operatorname{pr}'^{-1}(A')$은 $\mathcal{C}_{T'',S \times S'}$의 원소이고, 모든 $A$, $A'$에서
     $$
     \begin{aligned}
     &Q(\operatorname{pr}^{-1}(A) \cap \operatorname{pr}'^{-1}(A')) \\
     &\quad = P(A)\,P'(A')
     \end{aligned}
     $$
     인 $\mathcal{C}_{T'',S \times S'}$ 위의 확률 $Q$가 있다. $S$와 $S'$의 원소를 하나씩 정하면 이런 $Q$ 하나가 $P$, $P'$에서 정해진다.
   - (ii) $T = T'$이면 시각의 집합을 $T$로 둔 채로도 된다. 곧 $S \times S'$을 상태로 하는 경로 $y$의 첫째 성분의 경로와 둘째 성분의 경로를 $\operatorname{pr}(y)$, $\operatorname{pr}'(y)$이라 하면, 모든 $A$, $A'$에서 (i)의 등식을 만족하는 $\mathcal{C}_{T,S \times S'}$ 위의 확률 $Q$가 정확히 하나 있다. $P$, $P'$이 $(\pi_F)$, $(\pi'_F)$가 정하는 확률이면 $Q$는 $(w, w') \in S^F \times S'^F$에서의 값이 $\pi_F(w)\,\pi'_F(w')$인 족이 정하는 확률이다. 여기서 $(S \times S')^F$의 원소를 두 성분의 순서쌍으로 본다.
   - (iii) (i)이나 (ii)의 $Q$에서, $f : S^T \to \mathbb{R}$가 $P$에 대하여, $f' : S'^{T'} \to \mathbb{R}$가 $P'$에 대하여 적분가능하면 $f \circ \operatorname{pr}$, $f' \circ \operatorname{pr}'$과 두 함수의 곱은 $Q$에 대하여 적분가능하고
     $$
     \begin{aligned}
     &\mathbb{E}_Q\bigl((f \circ \operatorname{pr})(f' \circ \operatorname{pr}')\bigr) \\
     &\quad = \mathbb{E}_P(f)\,\mathbb{E}_{P'}(f')
     \end{aligned}
     $$
     이다. 특히 $\mathbb{E}_Q(f \circ \operatorname{pr}) = \mathbb{E}_P(f)$이다. $E$, $E'$의 확률이 $P$, $P'$에 대하여 정해지면 $\operatorname{pr}^{-1}(E) \cap \operatorname{pr}'^{-1}(E')$의 확률도 $Q$에 대하여 정해지고 그 값은 $P(E)\,P'(E')$이다.
3. (확률을 옮기는 함수) $P$가 $\mathcal{C}_{T,S}$ 위의 확률, $P'$이 $\mathcal{C}_{T',S'}$ 위의 확률이고 $\Phi : S^T \to S'^{T'}$이 함수라 하자. $T'$의 유한 부분집합 $F'_n$($n \ge 0$)이 $F'_n \subseteq F'_{n+1}$과 $\bigcup_{n \ge 0} F'_n = T'$을 만족하고, 다음 둘이 성립한다고 하자.
   - (a) $(t, a) \in T' \times S'$에 대한 사건 $\{x : \Phi(x)(t) = a\}$들의 $P$에 대한 급수 표현의 족이 주어져 있다. 이 사건들이 모두 $\mathcal{C}_{T,S}$의 원소이면 이 조건은 저절로 성립한다.
   - (b) 모든 $n \ge 0$과 $u \in S'^{F'_n}$에서 $P(\Phi^{-1}([u])) = P'([u])$이다. 왼쪽의 확률은 (a)에 의해 정해진다.

   그러면 다음이 성립한다.
   - (i) 모든 $B \in \mathcal{C}_{T',S'}$에서 $\Phi^{-1}(B)$의 확률이 정해지고 $P(\Phi^{-1}(B)) = P'(B)$이다. $K$가 가산집합이고 $k \in K$마다 $B_k \in \mathcal{C}_{T',S'}$이 정해져 있으면 $(\Phi^{-1}(B_k))_{k \in K}$의 급수 표현의 족이 정해진다.
   - (ii) $E'$이 $P'$-영집합이면 $\Phi^{-1}(E')$은 $P$-영집합이다. 따라서 $y \in S'^{T'}$에 관한 조건이 $P'$에 대하여 거의 확실히 성립하면, 그 조건은 $P$에 대하여 거의 확실히 $\Phi(x)$에서 성립한다.
   - (iii) $f' : S'^{T'} \to \mathbb{R}$가 $P'$에 대하여 적분가능하면 $f' \circ \Phi$는 $P$에 대하여 적분가능하고 $\mathbb{E}_P(f' \circ \Phi) = \mathbb{E}_{P'}(f')$이다. $J$가 가산집합이고 $(f'_j)_{j \in J}$의 급수 표현의 족이 주어져 있으면 $(f'_j \circ \Phi)_{j \in J}$의 급수 표현의 족이 정해진다. $E'$의 확률이 $P'$에 대하여 정해지면 $\Phi^{-1}(E')$의 확률이 $P$에 대하여 정해지고 $P(\Phi^{-1}(E')) = P'(E')$이다.
4. (큰 수의 강법칙 옮기기) $P$가 $\mathcal{C}_{T,S}$ 위의 확률이고, $V$가 공집합이 아닌 가산집합, $(V, \rho)$가 이산 확률공간, $Y_i : S^T \to V$($i \in \mathbb{N}$)가 함수이며, $(i, a) \in \mathbb{N} \times V$에 대한 사건 $\{Y_i = a\}$들의 급수 표현의 족이 주어져 있고, 모든 자연수 $n$과 $a_1, \dots, a_n \in V$에서
   $$
   \begin{aligned}
   &P(Y_1 = a_1, \dots, Y_n = a_n) \\
   &\quad = \rho(a_1) \cdots \rho(a_n)
   \end{aligned}
   $$
   이라 하자. $G : V \to \mathbb{R}$이고 $\mathbb{E}_\rho$는 $(V, \rho)$ 위의 [[expectation|기댓값]]이다.
   - (i) $G$의 기댓값이 있으면 모든 $G(Y_i)$는 적분가능하고 $\mathbb{E}(G(Y_i)) = \mathbb{E}_\rho(G)$이며, 거의 확실히 $\frac{1}{n} \sum_{i=1}^{n} G(Y_i(x))$는 $\mathbb{E}_\rho(G)$로 수렴한다.
   - (ii) $G$의 값이 모두 $0$ 이상이고 $\mathbb{E}_\rho(G) = \infty$이면, 거의 확실히 $\frac{1}{n} \sum_{i=1}^{n} G(Y_i(x))$는 한없이 커진다.
:::

:::english
The path space $S^T$, the coordinates $X_t$, $[W]_F$, $[u]$, $\mathcal{C}_{T,S}$ and the probability determined by a consistent family are as in the entry on path space over countably many times; functions of finitely many times and their independence, the expectation, and families of series representations as in the entry on expectation on a path space; and events with determined probability and "almost surely" as in the entry on events with determined probability. $P$-null sets are as in the entry on null sets of a set-algebra probability space, discrete probability spaces as in the entry on discrete probability spaces, and the product $\prod_{t \in F}$ over a finite set is that of the entry on products over a finite set in a commutative ring, with the ring $\mathbb{R}$. Below, $T$, $T'$ are countable sets and $S$, $S'$ are nonempty countable sets.

The following hold.

1. (Independent coordinates) Let a discrete probability space $(S, \rho_t)$ be given for each $t \in T$.
   - (i) For finite $F \subseteq T$ and $u \in S^F$ put $\pi_F(u) = \prod_{t \in F} \rho_t(u(t))$. Then $(\pi_F)$ is a consistent family. If $P$ is the probability it determines, then $P(X_t = a) = \rho_t(a)$ for all $t \in T$, $a \in S$.
   - (ii) If $F_1, \dots, F_n$ are pairwise disjoint finite subsets of $T$ and $W_i \subseteq S^{F_i}$, then $P([W_1]_{F_1} \cap \dots \cap [W_n]_{F_n}) = P([W_1]_{F_1}) \cdots P([W_n]_{F_n})$. Hence if $V$ is a set and $Y_i : S^T \to V$ is a function of $F_i$, then $Y_1, \dots, Y_n$ are mutually independent. In particular, the family of coordinates $(X_t)_{t \in T}$ is mutually independent.
   - (iii) If $T = \mathbb{N}$, $S$ is $\{1, \dots, N\}$ or $\mathbb{N}$, and every $\rho_t$ is $\rho$, then $P$ is the Bernoulli probability $\mu_\rho$ of the entry on stationary probabilities on sequences and the shift.
2. (Independent coupling) Let $P$ be a probability on $\mathcal{C}_{T,S}$ and $P'$ a probability on $\mathcal{C}_{T',S'}$. Let $\Omega''$ be the path space with set of times $T'' = (\{0\} \times T) \cup (\{1\} \times T')$ and set of states $S \times S'$. For $y \in \Omega''$ let $\operatorname{pr}(y)(t)$ be the first component of $y(0, t)$ and $\operatorname{pr}'(y)(t')$ the second component of $y(1, t')$; this defines $\operatorname{pr} : \Omega'' \to S^T$ and $\operatorname{pr}' : \Omega'' \to S'^{T'}$.
   - (i) For $A \in \mathcal{C}_{T,S}$ and $A' \in \mathcal{C}_{T',S'}$ the sets $\operatorname{pr}^{-1}(A)$ and $\operatorname{pr}'^{-1}(A')$ are elements of $\mathcal{C}_{T'',S \times S'}$, and there is a probability $Q$ on $\mathcal{C}_{T'',S \times S'}$ with
     $$
     \begin{aligned}
     &Q(\operatorname{pr}^{-1}(A) \cap \operatorname{pr}'^{-1}(A')) \\
     &\quad = P(A)\,P'(A')
     \end{aligned}
     $$
     for all $A$, $A'$. Once one element of $S$ and one of $S'$ are fixed, one such $Q$ is determined by $P$ and $P'$.
   - (ii) If $T = T'$, the set of times may be kept as $T$. That is, if $\operatorname{pr}(y)$ and $\operatorname{pr}'(y)$ are the paths of first and of second components of a path $y$ with states in $S \times S'$, there is exactly one probability $Q$ on $\mathcal{C}_{T,S \times S'}$ satisfying the equality in (i) for all $A$, $A'$. If $P$, $P'$ are determined by $(\pi_F)$, $(\pi'_F)$, then $Q$ is determined by the family whose value at $(w, w') \in S^F \times S'^F$ is $\pi_F(w)\,\pi'_F(w')$. Here an element of $(S \times S')^F$ is regarded as the ordered pair of its components.
   - (iii) For the $Q$ of (i) or (ii), if $f : S^T \to \mathbb{R}$ is integrable with respect to $P$ and $f' : S'^{T'} \to \mathbb{R}$ with respect to $P'$, then $f \circ \operatorname{pr}$, $f' \circ \operatorname{pr}'$ and the product of the two are integrable with respect to $Q$ and
     $$
     \begin{aligned}
     &\mathbb{E}_Q\bigl((f \circ \operatorname{pr})(f' \circ \operatorname{pr}')\bigr) \\
     &\quad = \mathbb{E}_P(f)\,\mathbb{E}_{P'}(f').
     \end{aligned}
     $$
     In particular $\mathbb{E}_Q(f \circ \operatorname{pr}) = \mathbb{E}_P(f)$. If the probabilities of $E$, $E'$ are determined with respect to $P$, $P'$, then the probability of $\operatorname{pr}^{-1}(E) \cap \operatorname{pr}'^{-1}(E')$ is determined with respect to $Q$ and equals $P(E)\,P'(E')$.
3. (Maps that transfer probability) Let $P$ be a probability on $\mathcal{C}_{T,S}$, $P'$ a probability on $\mathcal{C}_{T',S'}$, and $\Phi : S^T \to S'^{T'}$ a function. Let finite subsets $F'_n$ ($n \ge 0$) of $T'$ satisfy $F'_n \subseteq F'_{n+1}$ and $\bigcup_{n \ge 0} F'_n = T'$, and suppose the following two conditions hold.
   - (a) A family of series representations, with respect to $P$, of the events $\{x : \Phi(x)(t) = a\}$ for $(t, a) \in T' \times S'$ is given. If all these events are elements of $\mathcal{C}_{T,S}$, this condition holds automatically.
   - (b) $P(\Phi^{-1}([u])) = P'([u])$ for all $n \ge 0$ and $u \in S'^{F'_n}$. The probability on the left is determined by (a).

   Then the following hold.
   - (i) For every $B \in \mathcal{C}_{T',S'}$ the probability of $\Phi^{-1}(B)$ is determined and $P(\Phi^{-1}(B)) = P'(B)$. If $K$ is countable and $B_k \in \mathcal{C}_{T',S'}$ is given for each $k \in K$, a family of series representations of $(\Phi^{-1}(B_k))_{k \in K}$ is determined.
   - (ii) If $E'$ is a $P'$-null set, then $\Phi^{-1}(E')$ is a $P$-null set. Hence if a condition on $y \in S'^{T'}$ holds almost surely with respect to $P'$, then almost surely with respect to $P$ it holds for $\Phi(x)$.
   - (iii) If $f' : S'^{T'} \to \mathbb{R}$ is integrable with respect to $P'$, then $f' \circ \Phi$ is integrable with respect to $P$ and $\mathbb{E}_P(f' \circ \Phi) = \mathbb{E}_{P'}(f')$. If $J$ is countable and a family of series representations of $(f'_j)_{j \in J}$ is given, a family of series representations of $(f'_j \circ \Phi)_{j \in J}$ is determined. If the probability of $E'$ is determined with respect to $P'$, then that of $\Phi^{-1}(E')$ is determined with respect to $P$ and $P(\Phi^{-1}(E')) = P'(E')$.
4. (Transferring the strong law of large numbers) Let $P$ be a probability on $\mathcal{C}_{T,S}$, $V$ a nonempty countable set, $(V, \rho)$ a discrete probability space and $Y_i : S^T \to V$ ($i \in \mathbb{N}$) functions; let a family of series representations of the events $\{Y_i = a\}$ for $(i, a) \in \mathbb{N} \times V$ be given, and let
   $$
   \begin{aligned}
   &P(Y_1 = a_1, \dots, Y_n = a_n) \\
   &\quad = \rho(a_1) \cdots \rho(a_n)
   \end{aligned}
   $$
   for all natural numbers $n$ and $a_1, \dots, a_n \in V$. Let $G : V \to \mathbb{R}$, and let $\mathbb{E}_\rho$ be the expectation on $(V, \rho)$.
   - (i) If $G$ has an expectation, then every $G(Y_i)$ is integrable with $\mathbb{E}(G(Y_i)) = \mathbb{E}_\rho(G)$, and almost surely $\frac{1}{n} \sum_{i=1}^{n} G(Y_i(x))$ converges to $\mathbb{E}_\rho(G)$.
   - (ii) If all values of $G$ are at least $0$ and $\mathbb{E}_\rho(G) = \infty$, then almost surely $\frac{1}{n} \sum_{i=1}^{n} G(Y_i(x))$ grows without bound.
:::

## 직관

이산 확률에서는 서로 독립인 확률변수를 유한 개만 한 공간에 놓았습니다. 동전을 끝없이 던지는 일처럼 독립인 것을 무한히 많이 놓으려면 경로 공간이 필요하고, (1)이 그것을 만듭니다. 시각마다 분포가 달라도 됩니다.

(2)는 두 실험을 서로 간섭하지 않게 한 방에 나란히 놓는 일입니다. 한쪽 책상에서는 $P$에 따라, 다른 책상에서는 $P'$에 따라 일이 일어나고, 두 책상을 함께 보는 확률은 곱입니다.

(3)은 녹음과 재생의 관계와 같습니다. $\Phi$는 경로 $x$를 듣고 다른 경로 $\Phi(x)$로 받아 적는 기계입니다. 짧은 토막마다 받아 적은 결과가 원래 곡과 같은 확률로 나오기만 하면, 곡 전체에 관한 물음의 답도 같습니다. 그래서 한 번 증명한 "거의 확실히"는 다른 공간에서 다시 증명할 필요가 없습니다. (4)는 이 방법으로 큰 수의 강법칙을 가져옵니다.

$\Phi(x)$의 한 시각의 값이 $x$의 유한한 시각으로 정해지지 않아도 됩니다. 예를 들어 "처음 앞면이 나온 시각"은 얼마나 기다려야 알 수 있는지 미리 정할 수 없습니다. 그럴 때 필요한 것이 (a)의 급수 표현의 족입니다.

## 증명

:::idea
(1)과 (2)는 시각을 하나씩 더할 때 곱이 어떻게 접히는지만 보면 된다. (3)에서는 $\Phi^{-1}([u])$가 유한 교집합이고 $\Phi^{-1}(B)$가 그런 집합의 가산 합집합이라는 것에서 (i)을 얻고, 영집합은 보렐–칸텔리로, 적분가능한 함수는 단순함수의 급수로 옮긴다. (4)는 무한 열의 공간의 강법칙을 (3)으로 옮긴 것이다.
:::

:::hint
(3)의 (ii)에서 $E'$의 영 덮개열 $(B_n)$에 대하여 $\Phi^{-1}(B_n)$들의 확률의 합은 유한하다. $\Phi(x) \in E'$이면 $x$는 $\Phi^{-1}(B_n)$에 끝없이 여러 번 든다.
:::

:::hint
(2)의 (i)은 (ii)로 바꾼다. $P$를 $T''$ 위로 늘릴 때 $\{1\} \times T'$의 시각에서는 늘 정해 둔 상태에 있게 하면 된다.
:::

:::proof
[[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], [[expectation-on-a-path-space|경로 공간 위의 기댓값]], [[events-with-determined-probability|확률이 정해지는 사건]]의 번호를 "경로 공간의 (n)", "기댓값의 (n)", "사건의 (n)"으로, [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]와 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]], [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 번호를 "적분의 (n)", "합의 (n)", "곱의 (n)"으로 인용한다.

**(1)** (i) 값은 $0$ 이상이고 $\pi_{\emptyset}(\emptyset) = 1$이다(곱의 (1)의 (ii)). $t \notin F$이고 $u \in S^F$이면 곱의 (6)의 (iii)과 합의 (4)에 의해
$$
\begin{aligned}
&\sum_{a \in S} \pi_{F \cup \{t\}}(u_{t,a}) \\
&\quad = \pi_F(u) \sum_{a \in S} \rho_t(a) = \pi_F(u)
\end{aligned}
$$
이므로 경로 공간의 (3)의 (i)에 의해 일관된 족이다. $P(X_t = a) = \pi_{\{t\}}$의 값 $= \rho_t(a)$이다. (ii) $n = 2$일 때, $w \in S^{F_1 \cup F_2}$를 $(w|_{F_1}, w|_{F_2})$로 보내는 전단사와 곱의 (6)의 (i), 합의 (7), (9)에 의해
$$
\begin{aligned}
&P([W_1]_{F_1} \cap [W_2]_{F_2}) \\
&\ = \sum_{(w_1, w_2) \in W_1 \times W_2} \pi_{F_1}(w_1)\,\pi_{F_2}(w_2) \\
&\ = P([W_1]_{F_1})\,P([W_2]_{F_2})
\end{aligned}
$$
이다. $[W_1]_{F_1} \cap \dots \cap [W_{n-1}]_{F_{n-1}}$은 $F_1 \cup \dots \cup F_{n-1}$로 정해지고 이것은 $F_n$과 서로소이므로 $n$에 대한 귀납법으로 일반의 경우가 나온다. $\{Y_i = v_i\}$는 $F_i$로 정해지는 집합이므로 독립이 나온다. (iii) 길이 $n$인 낱말 $u$에서 두 확률의 $[u]$의 값은 모두 $\rho(u_1) \cdots \rho(u_n)$이므로([[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 (3), 곱의 (2)의 (i)) [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 (3)의 (i)에 의해 같다.

**(2)** (ii) $F$가 $T$의 유한 부분집합일 때 $(S \times S')^F$에서 $S^F \times S'^F$으로의 전단사가 있고, $\lambda_F(w, w') = \pi_F(w)\,\pi'_F(w')$으로 두면 합의 (9)에 의해 $(\lambda_F)$는 일관된 족이다. $F \subseteq G$일 때 $(w, w')$을 늘린 $(v, v')$에 걸친 합이 두 합의 곱이기 때문이다. 이 족이 정하는 확률을 $Q$라 하자. $A = [W]_F$, $A' = [W']_F$이면(경로 공간의 (1)의 (i)로 공통의 $F$를 잡는다) $\operatorname{pr}^{-1}(A) \cap \operatorname{pr}'^{-1}(A')$은 $W \times W'$에 해당하는 집합이고 그 확률은 다시 합의 (9)에 의해 $P(A)\,P'(A')$이다. 이 등식은 $[(w, w')]$에서의 값을 정하므로 $Q$는 하나뿐이다.

(i) $s_0 \in S$, $s'_0 \in S'$을 정한다. $T''$의 유한 부분집합 $H$에 대하여 $F_H = \{t \in T : (0, t) \in H\}$, $F'_H = \{t' \in T' : (1, t') \in H\}$이라 하자. $u \in S^H$에 대하여, $H \cap (\{1\} \times T')$에서 $u$의 값이 모두 $s_0$이면 $\hat{\pi}_H(u) = \pi_{F_H}(w)$($w(t) = u(0, t)$), 아니면 $0$으로 정한다. $H$에 $\{0\} \times T$의 시각을 하나 더할 때에는 $(\pi_F)$의 일관성이, $\{1\} \times T'$의 시각을 하나 더할 때에는 값 $s_0$ 하나만 $0$이 아닌 항을 준다는 것이 경로 공간의 (3)의 (i)의 등식을 준다. 이 족이 정하는 $\mathcal{C}_{T'',S}$ 위의 확률을 $\hat{P}$라 하면, $S^{T''}$의 경로를 $\{0\} \times T$로 제한하고 $T$의 경로로 읽은 것이 $A$에 들 확률은 $P(A)$이다(경로 공간의 (4)). $S'$에서도 $\{0\} \times T$의 시각에서 늘 $s'_0$에 있게 하여 $\hat{P}'$을 만든다. $\hat{P}$와 $\hat{P}'$에 (ii)를 써서 얻은 $\mathcal{C}_{T'',S \times S'}$ 위의 확률이 $Q$이다. $\operatorname{pr}^{-1}(A)$는 $y$의 첫째 성분의 경로가 $\mathcal{C}_{T'',S}$의 한 원소에 든다는 집합이고 $\operatorname{pr}'^{-1}(A')$도 그러하므로 등식은 (ii)에서 나온다.

(iii) $(\varphi_i)$, $(\varphi'_j)$를 $f$, $f'$의 급수 표현이라 하자. $\varphi_i$는 $\mathcal{C}_{T,S}$의 원소들의 지시함수의 유한 일차결합이므로 $\varphi_i \circ \operatorname{pr}$, $\varphi'_j \circ \operatorname{pr}'$은 단순함수이고, (i)의 등식에 의해 $\mathbb{E}_Q((\varphi_i \circ \operatorname{pr})(\varphi'_j \circ \operatorname{pr}')) = \mathbb{E}_P(\varphi_i)\,\mathbb{E}_{P'}(\varphi'_j)$이다. $|\varphi_i|$, $|\varphi'_j|$에 쓰면
$$
\begin{aligned}
&\sum_{(i,j) \in \mathbb{N} \times \mathbb{N}} \lVert (\varphi_i \circ \operatorname{pr})(\varphi'_j \circ \operatorname{pr}') \rVert_1 \\
&\quad = \Bigl(\sum_{i=1}^{\infty} \lVert \varphi_i \rVert_1\Bigr)\Bigl(\sum_{j=1}^{\infty} \lVert \varphi'_j \rVert_1\Bigr) < \infty
\end{aligned}
$$
이다. $P$-영 덮개열을 $\operatorname{pr}$로 되돌린 것은 $Q$-영 덮개열이고 $\operatorname{pr}'$에서도 그러하므로, $Q$-거의 모든 $y$에서 $\sum_{i=1}^{\infty} |\varphi_i(\operatorname{pr}(y))|$와 $\sum_{j=1}^{\infty} |\varphi'_j(\operatorname{pr}'(y))|$가 유한하고(적분의 (1)의 (i)) 두 급수의 합은 $f(\operatorname{pr}(y))$, $f'(\operatorname{pr}'(y))$이다. 그런 $y$에서 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 (8)과 (9)의 (ii)에 의해, [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]로 늘어놓은 $(\varphi_i \circ \operatorname{pr})(\varphi'_j \circ \operatorname{pr}')$의 급수의 합은 $f(\operatorname{pr}(y))\,f'(\operatorname{pr}'(y))$이다. 따라서 그것은 곱의 급수 표현이고, 기댓값은 $\sum_{(i,j)} \mathbb{E}_P(\varphi_i)\,\mathbb{E}_{P'}(\varphi'_j) = \mathbb{E}_P(f)\,\mathbb{E}_{P'}(f')$이다. $f'$이나 $f$를 값이 $1$인 상수함수로 두면 $f \circ \operatorname{pr}$과 $f' \circ \operatorname{pr}'$의 경우이고, 지시함수로 두면 사건의 경우이다.

**(3)** $\{\Phi_t = a\} = \{x : \Phi(x)(t) = a\}$로 쓴다. 이들이 모두 $\mathcal{C}_{T,S}$의 원소이면 (a)의 족은 사건의 정의에 적은 것이다.

(i) $n \ge 0$과 $u \in S'^{F'_n}$에 대하여 $\Phi^{-1}([u]) = \bigcap_{t \in F'_n} \{\Phi_t = u(t)\}$이다. $F'_n = \emptyset$이면 이것은 전체이고 $\mathcal{C}_{T,S}$의 원소이다. $F'_n \ne \emptyset$이면 지시함수가 유한 개의 최솟값이므로 기댓값의 (5)의 (ii)에 의해 $\Phi^{-1}([u])$의 확률이 정해지고, 이런 $(n, u)$ 전체에 걸친 급수 표현의 족이 (a)의 족만으로 정해진다. $k \in K$마다 $B_k$가 $F'_n$으로 정해지는 가장 작은 $n$을 $n_k$라 하고 $B_k = [W_k]_{F'_{n_k}}$이라 하자. 그런 $n$이 있다는 것은 유한집합이 어떤 $F'_n$에 들기 때문이다. $c_{F}$를 경로 공간의 (1)의 (iv)의 단사함수들($T'$, $S'$에 대한 것)이라 하고, 자연수 $i$에 대하여 $c_{F'_{n_k}}(u) = i$인 $u \in W_k$가 있으면 $E_{k,i} = \Phi^{-1}([u])$, 없으면 $E_{k,i} = \emptyset$으로 둔다. $\Phi^{-1}(B_k) = \bigcup_{i=1}^{\infty} E_{k,i}$이므로 사건의 (4)의 (iv)에 의해 급수 표현의 족이 정해지고, $i$가 다르면 $E_{k,i}$는 서로소이므로 사건의 (4)의 (ii)와 (b), 합의 (7)과 경로 공간의 (2), (5)에 의해
$$
\begin{aligned}
&P(\Phi^{-1}(B_k)) = \sum_{u \in W_k} P(\Phi^{-1}([u])) \\
&\quad = \sum_{u \in W_k} P'([u]) = P'(B_k)
\end{aligned}
$$
이다.

(ii) $(B_n)$을 $E'$의 $P'$-영 덮개열이라 하자. (i)에 의해 $(\Phi^{-1}(B_n))$의 급수 표현의 족이 있고 $\sum_{n=1}^{\infty} P(\Phi^{-1}(B_n)) = \sum_{n=1}^{\infty} P'(B_n) < \infty$이다. 사건의 (4)의 (iii)에 의해 거의 확실히 $x \in \Phi^{-1}(B_n)$인 $n$은 유한 개이다. $\Phi(x) \in E'$이면 그런 $n$이 끝없이 많으므로 $\Phi^{-1}(E')$은 $P$-영집합의 부분집합이고 $P$-영집합이다.

(iii) $(\varphi'_{j,i})$를 $(f'_j)_{j \in J}$의 급수 표현의 족이라 하자. $R_{j,i}$를 $\varphi'_{j,i}$의 값의 유한집합이라 하고 $c \in R_{j,i}$에 대하여 $B_{j,i,c} = \{\varphi'_{j,i} = c\}$라 하면
$$
\varphi'_{j,i} \circ \Phi = \sum_{c \in R_{j,i}} c\,\chi_{\Phi^{-1}(B_{j,i,c})}
$$
이다. 유한집합 $R_{j,i}$의 원소에 커지는 차례로 번호를 붙이면 $(j, i, c)$ 전체는 가산집합이므로, (i)과 기댓값의 (5)의 (ii)에 의해 $(\varphi'_{j,i} \circ \Phi)_{(j,i)}$의 급수 표현의 족이 정해진다. (i)의 확률의 등식에서
$$
\begin{aligned}
\lVert \varphi'_{j,i} \circ \Phi \rVert_1 &= \lVert \varphi'_{j,i} \rVert_1, \\
\mathbb{E}_P(\varphi'_{j,i} \circ \Phi) &= \mathbb{E}_{P'}(\varphi'_{j,i})
\end{aligned}
$$
이므로 모든 $j$에서 $\sum_{i=1}^{\infty} \lVert \varphi'_{j,i} \circ \Phi \rVert_1 < \infty$이다. $P'$-거의 모든 $y$에서 모든 $j$에 대하여 $f'_j(y) = \sum_{i=1}^{\infty} \varphi'_{j,i}(y)$이므로 (ii)에 의해 $P$-거의 모든 $x$에서 모든 $j$에 대하여 $f'_j(\Phi(x)) = \sum_{i=1}^{\infty} \varphi'_{j,i}(\Phi(x))$이다. 기댓값의 (5)의 (iii)에 의해 $(f'_j \circ \Phi)$의 급수 표현의 족이 정해지고 기댓값이 같다. 사건은 $f' = \chi_{E'}$인 경우이다.

**(4)** 단사함수 $V \to \mathbb{N}$이 있으므로 $\{1, \dots, N\}$이거나 $\mathbb{N}$인 집합 $V_0$으로의 전단사 $\sigma : V \to V_0$이 있다. $\rho_0(\sigma(a)) = \rho(a)$로 $(V_0, \rho_0)$을 정하고 $G_0 = G \circ \sigma^{-1}$이라 하자. $\Phi(x)(i) = \sigma(Y_i(x))$로 $\Phi : S^T \to V_0^{\mathbb{N}}$을 정하고 $P' = \mu_{\rho_0}$, $F'_n = \{1, \dots, n\}$으로 두면, 가정에 의해 (3)의 (a)와 (b)가 성립한다($n = 0$이면 (b)의 양쪽은 $1$이다). [[strong-law-of-large-numbers|큰 수의 강법칙]]을 $(V_0, \rho_0)$과 $G_0$에 쓴다. 합의 (7)과 절대합가능한 함수와 그 합의 (6)에 의해 $G_0$의 기댓값은 $G$의 기댓값과 함께 있고 서로 같다.

(i) $y \in V_0^{\mathbb{N}}$에서의 값이 $G_0(y_i)$인 함수는 유한 시각의 함수이고 기댓값의 (1)과 이 항목의 (1)의 (i)에 의해 적분가능하며 기댓값이 $\mathbb{E}_\rho(G)$이다. $G(Y_i(x)) = G_0(\Phi(x)(i))$이므로 (3)의 (iii)에서 첫 문장이 나온다. 강법칙의 (2)에 의해 $\mu_{\rho_0}$-거의 모든 $y$에서 $\frac{1}{n} \sum_{i=1}^{n} G_0(y_i)$가 $\mathbb{E}_\rho(G)$로 수렴하므로 (3)의 (ii)에서 둘째 문장이 나온다. (ii) 강법칙의 (4)를 같은 방법으로 옮긴다.
:::

## 예시와 반례

:::example[두 번씩 묶어 던지기]
공정한 동전을 끝없이 던지는 공간($T = \mathbb{N}$, $S = \{0, 1\}$)에서 $\Phi(x)(i) = (x(2i - 1), x(2i))$로 두면 $\Phi(x)$는 상태가 네 개인 경로입니다. $\{\Phi(x)(i) = (a, b)\}$는 두 시각으로 정해지는 집합이고, 처음 $n$쌍이 정해진 값일 확률은 $(\tfrac{1}{4})^n$입니다. (3)에 의해 $\Phi$는 네 상태에 $\tfrac{1}{4}$씩 주는 독립인 좌표의 공간으로 확률을 옮깁니다. (4)에서 $G(a, b) = ab$로 두면, 두 번이 모두 앞면인 쌍의 비율은 거의 확실히 $\tfrac{1}{4}$로 수렴합니다.
:::

:::example[처음 앞면이 나온 시각]
같은 공간에서 처음 앞면이 나온 시각을 $\tau(x)$라 하고, 앞면이 나오지 않으면 $\tau(x) = 1$로 둡니다. $k \ge 2$이면 $\{\tau = k\}$는 처음 $k$번으로 정해지는 집합이고 확률이 $(\tfrac{1}{2})^k$입니다. $\{\tau = 1\}$은 첫 번째가 앞면인 집합에 경로 하나를 더한 것이므로 유한 시각으로 정해지지 않지만, 그 경로 하나로 된 집합의 확률이 $0$이므로 확률이 정해지고 $\tfrac{1}{2}$입니다. $k \ge 2$인 사건들의 족에 이 사건 하나의 급수 표현을 더하면 (3)의 (a)의 족이 됩니다. $T' = \{1\}$, $S' = \mathbb{N}$, $\Phi(x)(1) = \tau(x)$로 두면 (3)에 의해 $\mathbb{E}(\tau) = \sum_{k=1}^{\infty} k(\tfrac{1}{2})^k = 2$입니다.
:::

:::counterexample[한 시각의 확률만 맞는 함수]
(3)의 (b)를 시각 하나로 된 집합에서만 확인하면 모자랍니다. 같은 공간에서 모든 $i$에 대하여 $\Phi(x)(i) = x(1)$로 두고 $P'$을 $P$와 같은 확률이라 합시다. 시각마다 $\Phi(x)(i) = 1$일 확률은 $\tfrac{1}{2}$로 $P'$과 맞습니다. 그러나 $\Phi(x)$는 언제나 상수 경로이고, $P'$에서 처음 두 값이 같을 확률은 $1$이 아니라 $\tfrac{1}{2}$입니다. 앞면의 비율도 $\tfrac{1}{2}$로 가지 않고 $0$이거나 $1$입니다.
:::

## 확인 질문

:::check[(3)의 $\Phi$가 확률이 0인 집합에서만 뜻이 없으면 어떻게 하는가?]
그 집합에서는 아무 경로나 하나 정해 값으로 두면 됩니다. (a)와 (b)는 영집합만큼 바뀌어도 그대로 성립하고, 결론도 거의 확실히와 확률에 관한 것뿐입니다. '처음 앞면이 나온 시각'에서 앞면이 없는 경로에 $1$을 준 것이 그런 예입니다.
:::

:::check[(2)의 결합에서 두 경로가 같을 확률은 언제나 0인가?]
아닙니다. $S = S' = \{0\}$이면 경로가 하나씩뿐이라 늘 같습니다. 독립이라는 것은 두 경로가 다르다는 뜻이 아니라 한쪽에 관한 사건과 다른 쪽에 관한 사건의 확률이 곱해진다는 뜻입니다.
:::
