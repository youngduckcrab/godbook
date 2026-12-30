---
title: 정상분포와 정상측도
title_en: Stationary Distributions and Stationary Measures
aliases: [불변분포, 불변측도, 정상상태 분포, 평형분포, 상세 균형, 가역측도, stationary distribution, invariant distribution, stationary measure, invariant measure, equilibrium distribution, detailed balance, reversible measure]
kind: definition
field: probability
msc: ["60J10"]
level: undergrad
summary: "한 걸음 옮겨도 달라지지 않는 상태의 분포를 정상분포라 하고, 합이 1 이라는 조건을 뺀 것을 정상측도라 한다. 정상분포에서 출발한 연쇄는 어느 시각부터 보아도 처음부터 본 것과 확률이 같다. 두 상태 사이를 오가는 양이 서로 같다는 상세 균형은 정상측도를 찾는 쉬운 길이다."
requires: [markov-chain-on-countable-states, communicating-classes, examples-of-countable-markov-chains, independent-coordinates-and-transfer, events-with-determined-probability, integral-on-a-set-algebra, sum-of-nonnegative-terms-over-a-set, extended-nonnegative-reals, discrete-probability-space, stochastic-matrix, fixed-vector-of-a-regular-chain, fixed-vector-of-an-ergodic-chain, ergodic-and-regular-chains, reversible-chain, stationary-measure-on-sequences, weighted-network, path-space-of-a-network, geometric-series, mathematical-induction]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "4.4절 Stationary distributions and the limit theorem, Definition 4.4.1, Example 4.4.2 (p.58), Example 4.4.4 (pp.59–60); 4.5절, Definition 4.5.4, Theorem 4.5.5 (p.61); 4.2절, Example 4.2.10 (p.56)"
    checked: original
    note: "출처는 π = πP 이고 합이 1 인 행벡터를 stationary 또는 invariant distribution 이라 하고, 거기서 출발하면 모든 시각의 분포가 π 라는 것을 셈한다. Example 4.4.2 는 '상태가 둘인 연쇄'의 셈이고, Example 4.4.4 는 (5)의 (ii)의 연쇄에서 π = πP 를 풀어 π(n) = (p/q)^n π(0) 을 얻는다. (5)의 (ii)는 같은 것을 상세 균형으로 얻는다. Definition 4.5.4 가 상세 균형이고, Theorem 4.5.5 는 상세 균형을 이루는 분포가 정상분포라는 것으로 (3)의 (i)에 해당한다. 반례 '상세 균형을 이루지 않는 정상분포'의 연쇄는 Example 4.2.10 의 세 상태를 도는 연쇄와 같은 대상이다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5장 4절 Invariant measures, Definition 4.1, 4.1 Interpretation, Example 4.2 (p.137), Definition 4.3, Proposition 4.4, Remark 4.5, Example 4.6 (p.138)"
    checked: original
    note: "출처는 0 이 아니고 값이 유한한 측도로서 µQ = µ 인 것을 invariant measure 라 하고, µ(x)Q(x, y) = µ(y)Q(y, x) 이면 reversible 이라 한다. (2)의 등식은 4.1 Interpretation 의 E_µ[F ∘ Θ_1] = E_µ[F], (3)의 (i)은 Proposition 4.4, (4)의 (iii)은 Example 4.6 을 전도도가 있는 회로망으로 넓힌 것이다. Example 4.2 는 격자 위의 걷기에서 셈측도가 정상측도라는 것이고, Remark 4.5 는 정상이지만 reversible 이 아닌 측도가 있다는 것을 말한다."
  - ref: berglund-processus-aleatoires
    loc: "2.4절 Distributions stationnaires, Définition 2.4.1 (p.42), Exemple 2.4.5 (p.44)"
    checked: original
    note: "출처는 distribution stationnaire 와 mesure invariante 를 이 항목과 같이 나눈다. Exemple 2.4.5 는 격자 위의 걷기에서 모든 점에 같은 값을 주는 측도가 정상측도라는 것을 적는다."
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/08-Stationary-Distributions.Rmd:113–151 (정상분포), source/08-Stationary-Distributions.Rmd:290–309 (정상분포가 여럿이거나 없는 예)"
    checked: original
    note: "출처는 정상분포에서 출발하면 모든 시각의 분포가 같다는 것과 π = πP 가 같은 조건임을 다룬다. 반례 '정상분포가 여럿인 연쇄'는 둘째 자리의 P = I 인 예와, '정상측도가 없는 연쇄'는 이어지는 Deterministically Monotone Markov chain 의 예와 같은 연쇄이다. 출처는 뒤의 연쇄에 정상분포가 없다는 것을 상태를 1 부터 세어 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이함수 $p$, $n$단계 전이확률 $p_n$, 분포, $\nu p$, 연쇄의 확률 $P_\nu$, 좌표 $X_n$, 경로의 집합 $\Omega$, 집합대수 $\mathcal{C}$, 이동 $\operatorname{sh}_m$은 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 것이고, $i \to j$와 기약은 [[communicating-classes|서로 오가는 상태의 류]]의 것이다. $[0, \infty]$에서의 합은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이고, 확률이 정해지는 사건은 [[events-with-determined-probability|확률이 정해지는 사건]], 적분가능은 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 것이다. $S$는 공집합이 아닌 가산집합이고 $p$는 $S$ 위의 전이함수이다. 함수 $\gamma : S \to [0, \infty)$에 대해서도 $(\gamma p)(j) = \sum_{i \in S} \gamma(i)\,p(i, j) \in [0, \infty]$로 쓴다. $\gamma p_n$도 같다.

**정상측도와 정상분포.** 값이 모두 $0$은 아닌 함수 $\gamma : S \to [0, \infty)$가 모든 $j \in S$에서
$$
\sum_{i \in S} \gamma(i)\,p(i, j) = \gamma(j)
$$
일 때, 곧 $\gamma p = \gamma$일 때 $\gamma$를 $p$의 **정상측도**(stationary measure)라 한다. 이에 더해 $\sum_{j \in S} \gamma(j) = 1$이면 $\gamma$를 $p$의 **정상분포**(stationary distribution)라 한다. 정상측도의 값의 합은 $\infty$일 수 있다.

**상세 균형.** 함수 $\gamma : S \to [0, \infty)$가 모든 $i, j \in S$에서
$$
\gamma(i)\,p(i, j) = \gamma(j)\,p(j, i)
$$
이면 $\gamma$가 $p$에 대하여 **상세 균형**(detailed balance)을 이룬다고 한다.

다음이 성립한다. $m$, $n$은 $0$ 이상인 정수이다.

1. (기본 성질)
   - (i) $\gamma$가 정상측도이면 모든 $n$에서 $\gamma p_n = \gamma$이다. $c$가 양의 실수이면 $c\gamma$도 정상측도이다. $\gamma$의 값의 합 $s$가 유한하면 $\frac{1}{s}\gamma$는 정상분포이다.
   - (ii) $\gamma$가 정상측도이고 $\gamma(i) > 0$, $i \to j$이면 $\gamma(j) > 0$이다. 특히 $p$가 기약이면 정상측도의 값은 모두 양수이다.
   - (iii) $\lambda : S \to [0, \infty)$의 값의 합이 유한하고 모든 $j$에서 $(\lambda p)(j) \le \lambda(j)$이면 $\lambda p = \lambda$이다.
2. (정상분포에서 출발한 연쇄) $\pi$가 $S$ 위의 분포라 하자. $\pi$가 정상분포인 것은 정확히 모든 $j$에서 $P_\pi(X_1 = j) = \pi(j)$일 때이다. 이때 다음이 성립한다.
   - (i) 모든 $n$, $j$에서 $P_\pi(X_n = j) = \pi(j)$이고, 모든 $m$과 $B \in \mathcal{C}$에서 $P_\pi(\operatorname{sh}_m^{-1}(B)) = P_\pi(B)$이다.
   - (ii) $E$의 확률이 $P_\pi$에 대하여 정해지면 $\operatorname{sh}_m^{-1}(E)$의 확률도 정해지고 $P_\pi(E)$와 같다. $f : \Omega \to \mathbb{R}$가 $P_\pi$에 대하여 적분가능하면 $f \circ \operatorname{sh}_m$도 그러하고 $\mathbb{E}_\pi(f \circ \operatorname{sh}_m) = \mathbb{E}_\pi(f)$이다.
3. (상세 균형)
   - (i) 값이 모두 $0$은 아닌 $\gamma : S \to [0, \infty)$가 상세 균형을 이루면 $\gamma$는 정상측도이다.
   - (ii) 분포 $\pi$가 상세 균형을 이루는 것은 정확히, 모든 $n$과 $u : \{0, \dots, n\} \to S$에서
     $$
     \begin{aligned}
     &P_\pi(X_0 = u(0), \dots, \\
     &\qquad X_n = u(n)) \\
     &\ = P_\pi(X_0 = u(n), \dots, \\
     &\qquad X_n = u(0))
     \end{aligned}
     $$
     일 때이다.
4. (앞의 강의와의 일치)
   - (i) $S = \{1, \dots, N\}$이고 $(i, j)$ 성분이 $p(i, j)$인 [[stochastic-matrix|전이행렬]]을 $P$라 하자. $p$의 정상분포는 $P$의 [[fixed-vector-of-a-regular-chain|고정 확률벡터]]와 같은 것이다. $P$가 [[ergodic-and-regular-chains|에르고딕 연쇄]]이면 정상분포는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)의 $w$ 하나뿐이고, 상세 균형을 이루는 $0$이 아닌 $\gamma$가 있는 것은 정확히 $P$가 [[reversible-chain|가역 연쇄]]일 때이다.
   - (ii) (i)에서 확률벡터 $w$가 $p$의 정상분포인 것은 정확히 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 (4)의 $p_{w,P}$가 정상일 때이다.
   - (iii) $(V, c)$가 $V$가 가산집합인 [[weighted-network|회로망]]이고 $p$가 그 위의 걷기의 전이함수이면 $\gamma(x) = c_x$는 상세 균형을 이루고 값이 모두 양수이다. 따라서 이것은 정상측도이다.
5. (보기) $0 < a < 1$, $b = 1 - a$, $q = a/b$라 하자.
   - (i) (정수 위의 걷기) [[examples-of-countable-markov-chains|가산 상태의 연쇄의 예]]의 (3)의 $p$에서, 값이 모두 $1$인 함수와 $\gamma(i) = q^i$인 함수는 정상측도이다. 뒤의 것은 상세 균형을 이룬다.
   - (ii) ($0$에서 막힌 걷기) $S = \mathbb{Z}_{\ge 0}$이고 $n \ge 0$에서 $p(n, n + 1) = a$, $n \ge 1$에서 $p(n, n - 1) = b$, $p(0, 0) = b$, 나머지 $p(i, j)$는 $0$이라 하자. $\gamma(n) = q^n$은 상세 균형을 이루는 정상측도이다. 그 합이 유한한 것은 정확히 $a < \tfrac{1}{2}$일 때이고, 이때 $\pi(n) = (1 - q)\,q^n$은 정상분포이다.
:::

:::english
The transition function $p$, the $n$-step transition probabilities $p_n$, distributions, $\nu p$, the probability $P_\nu$ of the chain, the coordinates $X_n$, the set $\Omega$ of paths, the set algebra $\mathcal{C}$ and the shift $\operatorname{sh}_m$ are as in the entry on Markov chains on countably many states, and $i \to j$ and irreducibility as in the entry on communicating classes. Sums in $[0, \infty]$ are as in the entry on sums of nonnegative terms over a set, events whose probability is determined as in the entry of that name, and integrability as in the entry on integrable functions on a set algebra. $S$ is a nonempty countable set and $p$ is a transition function on $S$. For a function $\gamma : S \to [0, \infty)$ we also write $(\gamma p)(j) = \sum_{i \in S} \gamma(i)\,p(i, j) \in [0, \infty]$, and similarly $\gamma p_n$.

**Stationary measures and stationary distributions.** A function $\gamma : S \to [0, \infty)$, not identically $0$, is called a **stationary measure** of $p$ if
$$
\sum_{i \in S} \gamma(i)\,p(i, j) = \gamma(j)
$$
for all $j \in S$, that is, if $\gamma p = \gamma$. If in addition $\sum_{j \in S} \gamma(j) = 1$, then $\gamma$ is called a **stationary distribution** of $p$. The sum of the values of a stationary measure may be $\infty$.

**Detailed balance.** A function $\gamma : S \to [0, \infty)$ is said to satisfy **detailed balance** with respect to $p$ if
$$
\gamma(i)\,p(i, j) = \gamma(j)\,p(j, i)
$$
for all $i, j \in S$.

The following hold. Here $m$, $n$ are nonnegative integers.

1. (Basic properties)
   - (i) If $\gamma$ is a stationary measure, then $\gamma p_n = \gamma$ for all $n$. If $c$ is a positive real number, $c\gamma$ is also a stationary measure. If the sum $s$ of the values of $\gamma$ is finite, $\frac{1}{s}\gamma$ is a stationary distribution.
   - (ii) If $\gamma$ is a stationary measure, $\gamma(i) > 0$ and $i \to j$, then $\gamma(j) > 0$. In particular, if $p$ is irreducible, all values of a stationary measure are positive.
   - (iii) If the sum of the values of $\lambda : S \to [0, \infty)$ is finite and $(\lambda p)(j) \le \lambda(j)$ for all $j$, then $\lambda p = \lambda$.
2. (The chain started from a stationary distribution) Let $\pi$ be a distribution on $S$. Then $\pi$ is a stationary distribution if and only if $P_\pi(X_1 = j) = \pi(j)$ for all $j$. In that case the following hold.
   - (i) $P_\pi(X_n = j) = \pi(j)$ for all $n$, $j$, and $P_\pi(\operatorname{sh}_m^{-1}(B)) = P_\pi(B)$ for all $m$ and $B \in \mathcal{C}$.
   - (ii) If the probability of $E$ is determined with respect to $P_\pi$, then so is that of $\operatorname{sh}_m^{-1}(E)$, and it equals $P_\pi(E)$. If $f : \Omega \to \mathbb{R}$ is integrable with respect to $P_\pi$, then so is $f \circ \operatorname{sh}_m$, and $\mathbb{E}_\pi(f \circ \operatorname{sh}_m) = \mathbb{E}_\pi(f)$.
3. (Detailed balance)
   - (i) If $\gamma : S \to [0, \infty)$ is not identically $0$ and satisfies detailed balance, then $\gamma$ is a stationary measure.
   - (ii) A distribution $\pi$ satisfies detailed balance if and only if
     $$
     \begin{aligned}
     &P_\pi(X_0 = u(0), \dots, \\
     &\qquad X_n = u(n)) \\
     &\ = P_\pi(X_0 = u(n), \dots, \\
     &\qquad X_n = u(0))
     \end{aligned}
     $$
     for all $n$ and all $u : \{0, \dots, n\} \to S$.
4. (Agreement with earlier courses)
   - (i) Let $S = \{1, \dots, N\}$ and let $P$ be the transition matrix with $(i, j)$ entry $p(i, j)$. The stationary distributions of $p$ are the same as the fixed probability vectors of $P$. If $P$ is an ergodic chain, the only stationary distribution is the vector $w$ of (1) of the entry on the fixed vector of an ergodic chain, and a nonzero $\gamma$ satisfying detailed balance exists if and only if $P$ is a reversible chain.
   - (ii) In (i), a probability vector $w$ is a stationary distribution of $p$ if and only if the function $p_{w,P}$ of (4) of the entry on stationary probabilities on infinite sequences is stationary.
   - (iii) If $(V, c)$ is a network with $V$ countable and $p$ is the transition function of the walk on it, then $\gamma(x) = c_x$ satisfies detailed balance and all its values are positive. Hence it is a stationary measure.
5. (Examples) Let $0 < a < 1$, $b = 1 - a$ and $q = a/b$.
   - (i) (Walk on the integers) For the $p$ of (3) of the entry on examples of countable Markov chains, the constant function $1$ and the function $\gamma(i) = q^i$ are stationary measures. The latter satisfies detailed balance.
   - (ii) (Walk blocked at $0$) Let $S = \mathbb{Z}_{\ge 0}$, $p(n, n + 1) = a$ for $n \ge 0$, $p(n, n - 1) = b$ for $n \ge 1$, $p(0, 0) = b$, and let all other $p(i, j)$ be $0$. Then $\gamma(n) = q^n$ is a stationary measure satisfying detailed balance. Its sum is finite if and only if $a < \tfrac{1}{2}$, and then $\pi(n) = (1 - q)\,q^n$ is a stationary distribution.
:::

## 직관

상태마다 모래를 쌓아 두고, 한 걸음마다 $i$에 있던 모래를 전이확률의 비율대로 나누어 보낸다고 합시다. $\gamma(i)$가 $i$에 쌓인 모래의 양이면 $(\gamma p)(j)$는 한 걸음 뒤 $j$에 모이는 양입니다. 정상측도는 모든 자리에서 나간 만큼 들어와 쌓인 모양이 그대로인 분배입니다. 모래알은 계속 움직이지만 더미의 모양은 변하지 않습니다. 모래의 전체 양이 $1$이면 그것을 확률로 읽을 수 있고, 이것이 정상분포입니다.

상태가 무한히 많으면 전체 양이 무한한 정상측도도 있습니다. 정수마다 모래를 한 줌씩 놓고 좌우로 반씩 보내면 모든 자리가 다시 한 줌입니다. 이런 분배는 확률이 아니지만, 자리끼리의 비율은 여전히 뜻을 가집니다.

상세 균형은 더 강한 조건입니다. 정상측도는 자리마다 들어온 양과 나간 양의 합이 같기만 하면 되지만, 상세 균형은 두 자리 $i$, $j$를 잇는 길마다 가는 양과 오는 양이 같아야 합니다. 조건이 강한 대신 확인하기 쉽습니다. 식 하나에 상태가 둘만 나오므로, 이웃한 상태의 값의 비를 차례로 곱해 $\gamma$를 찾을 수 있습니다. 정상분포가 상세 균형을 이루면 연쇄를 찍은 영상을 거꾸로 돌려도 확률로는 구별할 수 없습니다.

## 증명

:::idea
(1)은 $0$ 이상인 항의 합의 차례를 바꾸는 셈이다. (2)는 시각 $m$의 분포가 다시 $\pi$라는 것을 경로 전체의 확률로 옮긴다. (3)은 상세 균형의 등식을 한쪽 상태에 대해 더하거나 길을 따라 되풀이해 쓴다.
:::

:::hint
(1)의 (iii)에서 $\lambda p$의 값의 합과 $\lambda$의 값의 합을 견준다.
:::

:::hint
(3)의 (ii)에서 $\pi(u(0))\,p(u(0), u(1)) = p(u(1), u(0))\,\pi(u(1))$로 $\pi$를 한 칸 오른쪽으로 옮긴다.
:::

:::proof
[[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 번호를 "연쇄의 (n)", [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (n)"으로 인용한다.

**(1)** (i) $n = 0$이면 $(\gamma p_0)(j) = \gamma(j)$이다. $\gamma p_n = \gamma$이면 합의 (4)와 (9)에 의해
$$
\begin{aligned}
&(\gamma p_{n+1})(j) \\
&\ = \sum_{i \in S} \gamma(i) \sum_{k \in S} p_n(i, k)\,p(k, j) \\
&\ = \sum_{k \in S} (\gamma p_n)(k)\,p(k, j) \\
&\ = (\gamma p)(j) = \gamma(j)
\end{aligned}
$$
이다. 합의 (4)에 의해 $(c\gamma)p = c(\gamma p) = c\gamma$이다. $\gamma$의 값이 모두 $0$은 아니므로 $s > 0$이고, $s < \infty$이면 $c = \frac{1}{s}$로 두어 값의 합이 $1$인 정상측도를 얻는다.

(ii) $p_n(i, j) > 0$인 $n \ge 0$이 있다. (i)과 합의 (2)의 (ii)에 의해 $\gamma(j) = (\gamma p_n)(j) \ge \gamma(i)\,p_n(i, j) > 0$이다. 정상측도에는 값이 양수인 상태가 있으므로 $p$가 기약이면 모든 상태에서 값이 양수이다.

(iii) 합의 (9)와 (4)에 의해
$$
\begin{aligned}
\sum_{j \in S} (\lambda p)(j) &= \sum_{i \in S} \lambda(i) \sum_{j \in S} p(i, j) \\
&= \sum_{i \in S} \lambda(i)
\end{aligned}
$$
이다. $d(j) = \lambda(j) - (\lambda p)(j)$는 $0$ 이상인 실수이고 $\lambda(j) = (\lambda p)(j) + d(j)$이다. $j$에 걸쳐 더하면 $\sum_{j} \lambda(j) = \sum_{j} \lambda(j) + \sum_{j} d(j)$이고 $\sum_{j} \lambda(j)$가 실수이므로 $\sum_{j} d(j) = 0$이다. 합의 (5)에 의해 모든 $d(j)$가 $0$이다.

**(2)** 연쇄의 (3)의 (i)에 의해 $P_\pi(X_1 = j) = (\pi p)(j)$이므로 앞의 동치가 성립한다($\pi$는 합이 $1$이므로 값이 모두 $0$일 수 없다). $\pi$가 정상분포라 하자.

(i) $P_\pi(X_n = j) = (\pi p_n)(j) = \pi(j)$이다. 연쇄의 (5)의 (iii)에 의해 $P_\pi(\operatorname{sh}_m^{-1}(B)) = P_{\pi p_m}(B) = P_\pi(B)$이다.

(ii) [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (3)을 $\Phi = \operatorname{sh}_m$, $P = P' = P_\pi$, $F'_n = \{0, \dots, n\}$으로 쓴다. 사건 $\{x : \operatorname{sh}_m(x)(t) = a\} = \{X_{m+t} = a\}$는 $\mathcal{C}$의 원소이므로 (a)가 성립하고, (b)는 (i)에서 $B = [u]$로 둔 것이다. 그 항목의 (3)의 (iii)이 결론이다.

**(3)** (i) $\sum_{i \in S} \gamma(i)\,p(i, j) = \sum_{i \in S} \gamma(j)\,p(j, i) = \gamma(j)$이다.

(ii) $\pi$가 상세 균형을 이룬다고 하자. $n$에 대한 귀납법으로
$$
\begin{aligned}
&\pi(u(0))\,p(u(0), u(1)) \\
&\quad \cdots p(u(n - 1), u(n)) \\
&\ = p(u(1), u(0)) \cdots \\
&\quad p(u(n), u(n - 1))\,\pi(u(n))
\end{aligned}
$$
임을 보인다. $n = 0$이면 두 쪽이 $\pi(u(0))$이다. $n$에서 성립하면, $n + 1$일 때의 왼쪽은 $n$일 때의 왼쪽에 $p(u(n), u(n+1))$을 곱한 것이고 $\pi(u(n))\,p(u(n), u(n+1)) = p(u(n+1), u(n))\,\pi(u(n+1))$이므로 $n + 1$에서도 성립한다. 왼쪽은 $u$의, 오른쪽은 거꾸로 읽은 $u$의 확률이다. 거꾸로 이 등식이 언제나 성립하면 $n = 1$, $u(0) = i$, $u(1) = j$로 두어 $\pi(i)\,p(i, j) = \pi(j)\,p(j, i)$를 얻는다.

**(4)** (i) $j$번째 성분이 $\pi(j)$인 $1 \times N$ 행렬 $w$에서 $\pi p = \pi$는 $wP = w$이고, $\pi$가 분포라는 것은 $w$가 확률벡터라는 것이다. $P$가 에르고딕 연쇄이면 고정 확률벡터는 $w$ 하나뿐이다. 이때 $\gamma$가 $0$이 아니고 상세 균형을 이루면 (3)의 (i)에 의해 정상측도이고, 에르고딕 연쇄에서는 모든 $i$, $j$에서 $i \to j$이므로([[communicating-classes|서로 오가는 상태의 류]]의 (6)의 (i)) (1)의 (ii)에 의해 값이 모두 양수이다. 그러면 가역 연쇄의 (2)에 의해 $P$는 가역 연쇄이다. 거꾸로 $P$가 가역 연쇄이면 가역 연쇄의 (1)에 의해 $w$가 상세 균형을 이룬다.

(ii) 그 항목의 (4)의 (ii)에 의해 $p_{w,P}$가 정상인 것은 정확히 $wP = w$일 때이다.

(iii) [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 (1)의 (i)에 의해 $c_x\,p(x, y) = c(x, y) = c_y\,p(y, x)$이다. $c_x > 0$이므로 (3)의 (i)에서 결론이 나온다.

**(5)** (i) 값이 모두 $1$이면 $(\gamma p)(j) = p(j - 1, j) + p(j + 1, j) = a + b = 1$이다. $\gamma(i) = q^i$이면 $\gamma(i + 1)\,p(i + 1, i) = q^{i+1} b = q^i a = \gamma(i)\,p(i, i + 1)$이다. $|i - j| \ne 1$이면 $p(i, j) = p(j, i) = 0$이므로 상세 균형이 성립하고, (3)의 (i)을 쓴다.

(ii) $n \ge 0$에서 $\gamma(n + 1)\,p(n + 1, n) = q^{n+1} b = q^n a = \gamma(n)\,p(n, n + 1)$이고, 이웃하지 않은 서로 다른 두 상태 사이의 전이확률은 두 방향 모두 $0$이며, $i = j$이면 등식은 저절로 성립한다. $q > 0$이므로 $\sum_{n=0}^{\infty} q^n$은 $q < 1$이면 $\frac{1}{1-q}$로 유한하고([[geometric-series|등비급수]]) $q \ge 1$이면 모든 항이 $1$ 이상이어서 $\infty$이다. $q < 1$은 $a < b$, 곧 $a < \tfrac{1}{2}$이라는 것이다. 정상분포는 (1)의 (i)에서 나온다.
:::

## 예시와 반례

:::example[상태가 둘인 연쇄]
$S = \{0, 1\}$이고 $p(0, 1) = \alpha$, $p(1, 0) = \beta$가 $0$과 $1$ 사이의 수라 합시다. 상세 균형은 $\gamma(0)\,\alpha = \gamma(1)\,\beta$ 하나이므로 $\gamma = (\beta, \alpha)$가 정상측도이고, 정상분포는 $\pi(0) = \frac{\beta}{\alpha + \beta}$, $\pi(1) = \frac{\alpha}{\alpha + \beta}$입니다. $\alpha = \tfrac{1}{4}$, $\beta = \tfrac{1}{2}$이면 $\pi = (\tfrac{2}{3}, \tfrac{1}{3})$입니다. 덜 떠나는 상태에 더 많이 쌓입니다.
:::

:::example[줄의 길이]
(5)의 (ii)의 $X_n$을 가게 앞에 선 줄의 길이로 읽어 봅시다. 매 순간 확률 $a$로 한 사람이 늘고 확률 $b$로 한 사람이 줄되, 줄이 비었으면 줄지 않습니다. $a = \tfrac{1}{3}$이면 $q = \tfrac{1}{2}$이고 정상분포는 $\pi(n) = \tfrac{1}{2^{n+1}}$입니다. 줄이 비어 있을 확률이 $\tfrac{1}{2}$, 한 사람일 확률이 $\tfrac{1}{4}$입니다.
:::

:::counterexample[상세 균형을 이루지 않는 정상분포]
$S = \{0, 1, 2\}$에서 $0 \to 1 \to 2 \to 0$으로 확률 $1$로 도는 연쇄에서는 값이 모두 $\tfrac{1}{3}$인 분포가 정상분포입니다. 그러나 $\pi(0)\,p(0, 1) = \tfrac{1}{3}$이고 $\pi(1)\,p(1, 0) = 0$이므로 상세 균형은 깨집니다. 자리마다의 양은 그대로여도 한 방향으로 흐르고 있고, 영상을 거꾸로 돌리면 도는 방향이 바뀌어 바로 알아볼 수 있습니다.
:::

:::counterexample[정상측도가 없는 연쇄]
$S = \mathbb{Z}_{\ge 0}$에서 $p(n, n + 1) = 1$이면 정상측도가 없습니다. $0$으로 들어오는 길이 없으므로 $\gamma(0) = 0$이고, $\gamma(n + 1) = \gamma(n)$이므로 모든 값이 $0$입니다. 모래가 한 칸씩 끝없이 밀려나기만 합니다.
:::

:::counterexample[정상분포가 여럿인 연쇄]
움직이지 않는 연쇄, 곧 모든 $i$에서 $p(i, i) = 1$인 연쇄에서는 모든 분포가 정상분포입니다. 상태가 둘 이상이면 정상분포가 무한히 많습니다. 이 연쇄는 기약이 아닙니다.
:::

## 확인 질문

:::check[정상분포에서 출발하면 상태는 시간이 지나도 변하지 않는가?]
아닙니다. 변하지 않는 것은 시각 $n$의 상태의 분포이지 상태 자신이 아닙니다. 상태가 둘인 위의 예에서 연쇄는 끝없이 두 상태를 오갑니다. 다만 아무 시각에나 들여다보았을 때 $0$에 있을 확률이 언제나 $\tfrac{2}{3}$입니다.
:::

:::check[값의 합이 무한한 정상측도에 작은 수를 곱해 정상분포를 만들 수 있는가?]
없습니다. 양수 $c$를 곱하면 합은 여전히 무한합니다. 정수 위의 공정한 걷기에서 값이 모두 $1$인 정상측도는 어떤 상수를 곱해도 확률이 되지 않습니다. 합이 유한한 정상측도를 따로 찾을 수 있는지는 다른 물음입니다.
:::
