---
title: 마르코프 시프트가 에르고딕일 때와 섞임일 때
title_en: When a Markov Shift Is Ergodic and When It Is Mixing
aliases: [마르코프 시프트의 에르고딕성, 마르코프 시프트의 섞임, 에르고딕 연쇄와 에르고딕 시프트, ergodicity of Markov shifts, mixing Markov shifts, irreducible Markov chain]
kind: theorem
field: dynamical-systems
msc: ["37A25", "37A50", "60J10"]
level: undergrad
summary: "고정 확률벡터의 성분이 모두 양수일 때, 마르코프 시프트가 에르고딕인 것은 전이행렬이 에르고딕 연쇄인 것과 같고, 섞임인 것은 정칙 연쇄인 것과 같음을 증명한다. 에르고딕이면 한 상태로 처음 돌아오는 시각의 평균은 그 상태의 확률의 역수이다."
requires: [stationary-measure-on-sequences, probability-on-infinite-sequences, stochastic-matrix, ergodic-and-regular-chains, matrix-power-as-path-sum, cesaro-limit-of-powers, fixed-vector-of-an-ergodic-chain, limit-theorem-for-regular-chains, fixed-vector-of-a-regular-chain, mean-recurrence-time-theorem, ergodic-map, mixing-map, kac-lemma, return-time-formula, null-sets-for-a-set-algebra, bernoulli-shift-is-mixing]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 C, Theorem C.14 와 각주 453, 454 (p.230), Proposition C.24 (p.234), 부록 B, Definition B.9 (p.224)"
    checked: original
    note: "Theorem C.14 는 상태가 유한 개인 정상 마르코프 연쇄의 시프트가 에르고딕인 것이 확률행렬이 기약인 것, 곧 이 사이트의 말로 에르고딕 연쇄인 것과 같다는 정리이다. 출처는 기약이면 에르고딕이라는 쪽의 증명을 줄거리로 적고 거꾸로는 다른 책을 인용한다. 각주 454 는 섞임인 것이 모든 성분이 양수인 거듭제곱이 있는 것과 같다는 것을 증명 없이 적는다. Proposition C.24 는 기약인 정상 마르코프 연쇄의 거의 모든 열에서 글자의 비율이 정상 확률로 간다는 것으로, (4)의 (ii)에서 상태 하나의 비율에 해당한다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.3절 Ergodic Markov Chains, Example 11.16 (p.433), Theorem 11.12 (p.439); 11.5절 Theorem 11.15 (p.455)"
    checked: original
    note: "Example 11.16 은 두 상태를 맞바꾸는 연쇄가 에르고딕 연쇄이지만 정칙 연쇄가 아니라는 예이고, 반례 '에르고딕이지만 섞임이 아닌 시프트'가 같은 전이행렬이다. Theorem 11.12 는 처음 n 걸음에서 상태 하나에 있는 비율이 고정 확률벡터의 성분에서 ε 넘게 벗어날 확률이 0 으로 간다는 것이고, (4)의 (ii)는 거의 모든 열에서의 수렴을 말한다. Theorem 11.15 는 평균 귀환 시간이 고정 확률벡터의 성분의 역수라는 것으로, (4)의 (i)과 같은 값이다. 출처는 일차방정식으로 구한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이행렬과 확률벡터, 성분별 순서 $w > O$는 [[stochastic-matrix|확률벡터와 전이행렬]], 에르고딕 연쇄와 정칙 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이다. $S^{\mathbb{N}}$, $\mathcal{C}_S$, 낱말, $[u]$는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]], $\operatorname{shift}$와 마르코프 확률 $\mu_{w,P}$는 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 것이고, 에르고딕인 보측변환은 [[ergodic-map|에르고딕 보측변환]], 섞임은 [[mixing-map|섞임 보측변환]], $\mu$-거의 어디서나는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이다. "에르고딕 연쇄"는 행렬 $P$에 관한 말이고 "에르고딕"은 보측변환에 관한 말이다.

$r$은 자연수, $S = \{1, \dots, r\}$이고 $P$는 $r \times r$ 전이행렬, $w$는 $wP = w$인 $1 \times r$ 확률벡터이며 $w > O$라 하자. $\mu = \mu_{w,P}$로 쓴다. 다음이 성립한다.

1. (두 낱말의 상관) $u$가 길이 $n \ge 1$인 낱말, $v$가 길이 $1$ 이상인 낱말이고 $k$가 $n$ 이상인 정수이면
   $$
   \begin{aligned}
   &\mu([u] \cap \operatorname{shift}^{-k}([v])) \\
   &\quad = \mu([u])\,(P^{k-n+1})_{u_n,\,v_1}\,\frac{\mu([v])}{w_{v_1}}
   \end{aligned}
   $$
   이다.
2. (에르고딕) $\operatorname{shift}$가 $(S^{\mathbb{N}}, \mathcal{C}_S, \mu)$에서 에르고딕인 것은 정확히 $P$가 에르고딕 연쇄일 때이다.
3. (섞임) $\operatorname{shift}$가 $(S^{\mathbb{N}}, \mathcal{C}_S, \mu)$에서 섞임인 것은 정확히 $P$가 정칙 연쇄일 때이다.
4. (에르고딕 연쇄일 때) $P$가 에르고딕 연쇄라 하자.
   - (i) 상태 $j$마다 $[j]$ 위의 귀환 시각의 평균([[kac-lemma|카츠의 보조정리]]의 (3))은 $\frac{1}{w_j}$이다.
   - (ii) $\mu$-거의 모든 $x$에서, 모든 상태 $i$, $j$에 대하여 처음 $n$글자 가운데 $j$의 비율은 $w_j$로, $1 \le k \le n$이고 $x_k = i$, $x_{k+1} = j$인 $k$의 비율은 $w_i P_{i,j}$로 수렴한다.
:::

:::english
Transition matrices, probability vectors and the entrywise order $w > O$ are as in the entry on probability vectors and transition matrices, and ergodic chains and regular chains as in the entry on ergodic and regular chains. $S^{\mathbb{N}}$, $\mathcal{C}_S$, words and $[u]$ are as in the entry on probabilities on spaces of infinite sequences, $\operatorname{shift}$ and the Markov probability $\mu_{w,P}$ as in the entry on stationary probabilities on sequences and the shift, ergodic measure-preserving maps as in the entry on ergodic measure-preserving maps, mixing as in the entry on mixing maps, and "$\mu$-almost everywhere" as in the entry on null sets for a set-algebra probability space. "Ergodic chain" refers to the matrix $P$, while "ergodic" refers to a measure-preserving map.

Let $r$ be a natural number, $S = \{1, \dots, r\}$, $P$ an $r \times r$ transition matrix and $w$ a $1 \times r$ probability vector with $wP = w$ and $w > O$. Write $\mu = \mu_{w,P}$. The following hold.

1. (Correlation of two words) If $u$ is a word of length $n \ge 1$, $v$ is a word of length at least $1$, and $k$ is an integer with $k \ge n$, then
   $$
   \begin{aligned}
   &\mu([u] \cap \operatorname{shift}^{-k}([v])) \\
   &\quad = \mu([u])\,(P^{k-n+1})_{u_n,\,v_1}\,\frac{\mu([v])}{w_{v_1}}.
   \end{aligned}
   $$
2. (Ergodicity) $\operatorname{shift}$ is ergodic on $(S^{\mathbb{N}}, \mathcal{C}_S, \mu)$ if and only if $P$ is an ergodic chain.
3. (Mixing) $\operatorname{shift}$ is mixing on $(S^{\mathbb{N}}, \mathcal{C}_S, \mu)$ if and only if $P$ is a regular chain.
4. (Ergodic chains) Let $P$ be an ergodic chain.
   - (i) For each state $j$, the mean return time on $[j]$ ((3) of the entry on Kac's lemma) is $\frac{1}{w_j}$.
   - (ii) For $\mu$-almost every $x$ the following holds for all states $i$, $j$: the proportion of $j$ among the first $n$ letters converges to $w_j$, and the proportion of the $k$ with $1 \le k \le n$, $x_k = i$ and $x_{k+1} = j$ converges to $w_i P_{i,j}$.
:::

## 직관

마르코프 연쇄에서는 다음 상태가 지금의 상태에만 달려 있습니다. 그래서 앞의 낱말 $u$를 본 뒤 한참 지나 낱말 $v$를 볼 확률에는 $u$의 마지막 글자에서 $v$의 첫 글자로 $k - n + 1$걸음 만에 갈 확률만 끼어듭니다. (1)이 그 식입니다. 시프트의 에르고딕성과 섞임은 결국 거듭제곱 $P^m$이 어떻게 움직이는지에 관한 물음이 됩니다.

$P^m$의 성분을 평균한 것이 $w$의 성분으로 가면 에르고딕이고, 평균하지 않아도 가면 섞임입니다. 앞의 것은 모든 상태에서 모든 상태로 갈 수 있을 때, 뒤의 것은 어떤 걸음 수에서 한꺼번에 갈 수 있을 때 성립합니다. 두 이론이 같은 낱말 "에르고딕"을 쓰는 까닭을 이 정리가 보여 줍니다.

## 증명

:::idea
$u$와 $v$ 사이에 올 수 있는 낱말에 대하여 확률을 더하면 전이행렬의 거듭제곱이 나온다. 그다음에는 마르코프 연쇄 강의의 극한 정리를 쓴다.
:::

:::hint
거꾸로 가는 쪽에서는 $A = [i]$, $B = [j]$로 둔다. 상관의 극한이 $w_i w_j > 0$이면 $(P^k)_{i,j}$는 어떤가?
:::

:::proof
$p = p_{w,P}$로 쓴다. 모든 낱말 $u$에서 $\mu([u]) = p(u)$이다.

**(1)** $v$의 길이를 $m$이라 하자. $k \ge n$이므로 $[u] \cap \operatorname{shift}^{-k}([v])$는 $utv$($t \in S^{k-n}$) 꼴의 낱말로 시작하는 열 전체의 집합이고, 그 확률은 유한 합 $\sum_{t \in S^{k-n}} p(utv)$이다([[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 (2)의 (ii)). $q = k - n$이라 하고 $t = t_1 \cdots t_q$라 하면, $p$의 정의에서 $p(v) = w_{v_1} P_{v_1, v_2} \cdots P_{v_{m-1}, v_m}$이므로
$$
\begin{aligned}
p(utv) &= p(u) \cdot \theta(t) \cdot \frac{p(v)}{w_{v_1}}, \\
\theta(t) &= P_{u_n, t_1} P_{t_1, t_2} \cdots P_{t_q, v_1}
\end{aligned}
$$
이다($q = 0$이면 $\theta(t) = P_{u_n, v_1}$이다). $t$에 $u_n, t_1, \dots, t_q, v_1$을 차례로 지나는 경로를 대응시키면 $S^q$에서 $u_n$에서 $v_1$로 가는 $q + 1$단계 경로 전체로의 전단사이고, $\theta(t)$는 그 경로를 따른 $P$의 곱이다. [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (3)에 의해 $\sum_{t} \theta(t) = (P^{q+1})_{u_n, v_1}$이다.

**(2), (3)의 준비.** $\mathcal{G}$를 길이가 $1$ 이상인 낱말 $u$의 $[u]$ 전체의 집합이라 하자. $\mathcal{C}_S$의 모든 원소는 어떤 $n \ge 1$에 대하여 앞 $n$자리로 정해지고, $[u]$($u \in S^n$) 가운데 몇 개의 서로소인 합집합이다(무한 열의 공간 위의 확률의 (1)의 (ii), (iv)). $S^n$은 유한집합이므로 유한 개의 합집합이다.

**(2)** $P$가 에르고딕 연쇄라 하자. $w$는 $P$의 하나뿐인 고정 확률벡터이다([[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)). $u$, $v$, $n$이 (1)과 같다고 하고 $i = u_n$, $j = v_1$이라 하자. $N > n$이면
$$
\begin{aligned}
&\frac{1}{N} \sum_{k=n}^{N-1} (P^{k-n+1})_{i,j} \\
&\quad = \frac{1}{N} \sum_{d=0}^{N-n} (P^d)_{i,j} - \frac{(P^0)_{i,j}}{N}
\end{aligned}
$$
이다. [[cesaro-limit-of-powers|거듭제곱의 평균의 극한]]의 (4)에 의해 $\frac{1}{N-n+1} \sum_{d=0}^{N-n} (P^d)_{i,j}$는 $w_j$로 수렴하고 $\frac{N-n+1}{N}$은 $1$로 수렴하므로, 위의 수는 $N$이 커질 때 $w_j$로 수렴한다. $k < n$인 $n$개의 항의 합은 $n$ 이하이므로 $N$으로 나누면 $0$으로 간다. 따라서 (1)에 의해
$$
\frac{1}{N} \sum_{k=0}^{N-1} \mu([u] \cap \operatorname{shift}^{-k}([v]))
$$
는 $\mu([u])\,w_j\,\frac{\mu([v])}{w_j} = \mu([u])\,\mu([v])$로 수렴한다. [[ergodic-map|에르고딕 보측변환]]의 (3)을 $\mathcal{G}$에 쓰면 $\operatorname{shift}$는 에르고딕이다.

거꾸로 $\operatorname{shift}$가 에르고딕이고 $i$, $j$가 상태라 하자. $\frac{1}{N} \sum_{k=0}^{N-1} \mu([i] \cap \operatorname{shift}^{-k}([j]))$는 $w_i w_j > 0$으로 수렴한다. $k \ge 1$인 항이 모두 $0$이면 이 평균은 $\frac{1}{N}$ 이하여서 $0$으로 가므로, $\mu([i] \cap \operatorname{shift}^{-k}([j])) > 0$인 자연수 $k$가 있다. (1)에 의해 이 수는 $w_i\,(P^k)_{i,j}$이므로 $(P^k)_{i,j} > 0$이다. 곧 모든 상태에서 모든 상태로 갈 수 있다.

**(3)** $P$가 정칙 연쇄라 하자. [[limit-theorem-for-regular-chains|정칙 연쇄의 극한 정리]]의 (4)와 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 (3)에 의해 $m$이 커질 때 모든 $i$, $j$에서 $(P^m)_{i,j}$는 $w_j$로 수렴한다. (1)에 의해 $\mu([u] \cap \operatorname{shift}^{-k}([v]))$는 $\mu([u])\,\mu([v])$로 수렴하고, [[mixing-map|섞임 보측변환]]의 (4)의 (ii), (iii)을 $\mathcal{G}$에 쓰면 $\operatorname{shift}$는 섞임이다.

거꾸로 $\operatorname{shift}$가 섞임이면 모든 상태 $i$, $j$에서 $w_i\,(P^k)_{i,j} = \mu([i] \cap \operatorname{shift}^{-k}([j]))$가 $w_i w_j$로 수렴하므로 $(P^k)_{i,j}$는 $w_j > 0$으로 수렴한다. 상태의 쌍은 유한 개이므로 모든 $i$, $j$에서 $(P^k)_{i,j} > 0$인 자연수 $k$가 있다. 곧 $P$는 정칙 연쇄이다.

**(4)** (2)에 의해 $\operatorname{shift}$는 에르고딕이다. (i) $\mu([j]) = w_j > 0$이므로 카츠의 보조정리의 (3)을 $A = [j]$에 쓴다. (ii) [[bernoulli-shift-is-mixing|베르누이 시프트는 섞임]]의 (3)을 낱말 $j$와 $ij$에 쓴다. $p(j) = w_j$이고 $p(ij) = w_i P_{i,j}$이다.
:::

## 예시와 반례

:::example[$1$이 잇달아 나오지 않는 열]
$r = 2$이고
$$
P = \begin{pmatrix} 0 & 1 \\ \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}, \qquad w = \bigl(\tfrac{1}{3}, \tfrac{2}{3}\bigr)
$$
이면 $wP = w$입니다. $P^2$의 성분은 $\tfrac{1}{2}, \tfrac{1}{2}, \tfrac{1}{4}, \tfrac{3}{4}$으로 모두 양수이므로 $P$는 정칙 연쇄이고 시프트는 섞임입니다. $(P^k)_{1,1} = \tfrac{1}{3} + \tfrac{2}{3}(-\tfrac{1}{2})^k$이므로 $\mu([1] \cap \operatorname{shift}^{-k}([1])) = \tfrac{1}{9} + \tfrac{2}{9}(-\tfrac{1}{2})^k$입니다. $k = 1$에서 $0$, $k = 2$에서 $\tfrac{1}{6}$이고 $\tfrac{1}{9}$로 갑니다. 베르누이 시프트와 달리 어느 $k$에서도 곱과 정확히 같지는 않습니다. $[1]$ 위의 귀환 시각의 평균은 $3$입니다.
:::

:::counterexample[에르고딕이지만 섞임이 아닌 시프트]
$r = 2$이고 $P$가 두 상태를 맞바꾸는 행렬, 곧 $P_{1,2} = P_{2,1} = 1$인 전이행렬이면 $w = (\tfrac{1}{2}, \tfrac{1}{2})$입니다. 두 상태는 서로 갈 수 있으므로 $P$는 에르고딕 연쇄이고 시프트는 에르고딕입니다. $P$의 거듭제곱에는 늘 $0$인 성분이 있으므로 정칙 연쇄가 아니고 시프트는 섞임이 아닙니다. $\mu([1] \cap \operatorname{shift}^{-k}([1]))$은 $k$가 짝수이면 $\tfrac{1}{2}$, 홀수이면 $0$입니다.
:::

:::counterexample[$w$에 $0$인 성분이 있으면]
$r = 2$이고 $P$의 두 행이 모두 $(1, 0)$이면 $w = (1, 0)$입니다. 이때 $\mu([1^n]) = 1$이고($1^n$은 $1$을 $n$번 이은 낱말) 다른 낱말의 확률은 $0$이므로 $\mathcal{C}_S$의 모든 원소의 확률이 $0$이거나 $1$이고 시프트는 섞임입니다. 그러나 상태 $1$에서 상태 $2$로 갈 수 없으므로 $P$는 에르고딕 연쇄가 아닙니다. (2)와 (3)에서 $w > O$라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$P$가 단위행렬 $I_2$이고 $w = (\tfrac{1}{2}, \tfrac{1}{2})$이면 거의 모든 열에서 글자 $1$의 비율은 어디로 가는가?]
처음 글자가 끝까지 이어지므로 비율은 확률 $\tfrac{1}{2}$로 $1$, 확률 $\tfrac{1}{2}$로 $0$입니다. $w_1 = \tfrac{1}{2}$로 가지 않습니다. $I_2$는 에르고딕 연쇄가 아니므로 (4)를 쓸 수 없고, (2)에 의해 시프트도 에르고딕이 아닙니다. $I_2$의 고정 확률벡터는 하나가 아니라는 점도 에르고딕 연쇄와 다릅니다.
:::

:::check[(4)의 (i)은 [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]와 어떤 관계인가?]
두 값은 모두 $\tfrac{1}{w_j}$로 같습니다. 그 정리의 평균 귀환 시간은 상태 $j$에서 출발하는 유한한 경로들의 확률로 정하고 일차방정식으로 구합니다. 여기서는 무한 열의 공간에서 [[return-time-formula|처음 돌아오는 시각]]이라는 함수 하나를 적분합니다. 카츠의 보조정리는 전이행렬이 없는 에르고딕 보측변환에서도 성립하므로 더 넓은 정리입니다.
:::
