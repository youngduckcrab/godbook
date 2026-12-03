---
title: 가역 연쇄
title_en: Reversible Chain
aliases: [가역적인 마르코프 연쇄, 시간 가역 연쇄, reversible chain, reversible Markov chain, time-reversible Markov chain]
kind: definition
field: probability
msc: ["60J10"]
level: undergrad
summary: 에르고딕 연쇄 P 가 시간을 뒤집은 연쇄와 같을 때 가역 연쇄라 하고, 이것이 고정 확률벡터 w 가 상세 균형 조건 wᵢpᵢⱼ = wⱼpⱼᵢ 를 만족하는 것, 상세 균형 조건을 만족하는 양수 d₁, …, dᵣ 가 있는 것, 모든 경로와 그것을 거꾸로 읽은 경로의 확률이 같은 것과 동치임을 증명한다. 대칭인 전이행렬과 상태가 둘 이하인 에르고딕 연쇄는 가역 연쇄이다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-sum-of-vectors, matrix, matrix-product, matrix-product-properties, invertible-matrix, stochastic-matrix, power-of-linear-map, matrix-power-as-path-sum, path-space-of-a-transition-matrix, markov-chain, accessible-states, ergodic-and-regular-chains, fixed-vector-of-a-regular-chain, fixed-vector-of-an-ergodic-chain, examples-of-ergodic-chains, reversed-chain]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.5절 Mean First Passage Time for Ergodic Chains, 소절 Reversibility 의 첫 문단과 넷째 문단 (p.463); 11.5절 연습문제 12, 15 (p.468); 11.3절 Ergodic Markov Chains 의 Example 11.16 (p.433), 11.3절 연습문제 1, 3 (p.442), 4, 6, 9 (p.443)
    checked: original
    note: "출처는 에렌페스트 모형에서 P* = P 를 계산한 뒤 'When this occurs the process is called reversible. Clearly, an ergodic chain is reversible if, and only if, for every pair of states si and sj, wi pij = wj pji' 라 하고(p.463), 그 증명은 적지 않는다. 이 항목의 정의는 출처의 정의이고 (1)은 그 동치를 진술하고 증명한 것이다. 출처는 이 조건에 이름을 붙이지 않는다. 이 항목은 에르고딕 연쇄의 예 항목의 (2)의 이름 '상세 균형 조건' 을 쓴다. (2)의 '양수 d 로 맞히기' 는 출처의 Example 11.22(p.440–441)가 미로의 고정 벡터를 방의 문의 수에 비례하게 맞혀 구하는 것과 같은 발상이다. (3)은 11.5절 연습문제 15(p.468)의 'Show that any ergodic Markov chain with a symmetric transition matrix (i.e., pij = pji) is reversible' 이다. (4)와 (6)은 이 항목이 진술하고 증명했다('reversib', 'two-state', '2 × 2', 'wi pij' 로 책 전체를 찾고 11.3절과 11.5절의 연습문제를 처음부터 읽었다. 11.3절 연습문제 3(p.442)은 일반 2 × 2 전이행렬이 흡수·에르고딕·정칙일 조건을 묻고, 연습문제 4(p.443)는 그 가운데 에르고딕인 것의 고정 벡터를 묻는다). (5)는 소절 Reversibility 첫 문단(p.463)의 'If the Ehrenfest model is started in equilibrium, then the process has no apparent time direction' 을 일반 가역 연쇄에 대해 경로의 확률로 진술한 것이다. 반례 '가역 연쇄와 가역행렬' 의 Y 는 11.5절 연습문제 12(p.468)의 'Give an example of a three-state ergodic Markov chain that is not reversible' 의 한 답이다. 반례 '가역 연쇄와 가역행렬' 의 Q 는 11.3절 연습문제 1(a)(p.442)의 행렬과 같다. 확인 질문 '가역 연쇄 P 의 제곱 P² 도 가역 연쇄인가?' 의 P 는 출처 Example 11.16(p.433)이 에르고딕이지만 정칙이 아닌 연쇄로 드는 행렬이고 11.3절 연습문제 1(d)(p.442)와 연습문제 6(p.443, 연습문제 3 에서 a = b = 1)의 행렬과 같다. 확인 질문 '대칭인 3 × 3 전이행렬이 에르고딕 연쇄이면 w 는 무엇인가?' 의 결론과 (3)의 w_j = 1/r 은 11.3절 연습문제 9(p.443)의 '(1/3, 1/3, 1/3) is a fixed probability vector'(열의 합이 1 인 3 × 3 전이행렬)와 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 출처의 as a transition matrix 문장 직접 검색, r ≤ 2 의 가역성을 대입으로 확인). 경계 경우에서 거짓이던 직관 문장 1건, 증명의 첨자 오기와 출처 메모를 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
전이행렬, 상태와 확률벡터는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 거듭제곱 $P^n$($n$은 $0$ 이상인 정수)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. 에르고딕 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이고, 에르고딕 연쇄의 고정 확률벡터 $w$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)의 것이다. 상세 균형 조건은 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (2)의 것이다. 곧 양의 실수 $d_1, \dots, d_r$가 모든 상태 $i$, $j$에서 $d_i \, p_{i,j} = d_j \, p_{j,i}$를 만족할 때 $d_1, \dots, d_r$가 상세 균형 조건을 만족한다고 한다. 시간을 뒤집은 전이행렬 $\widetilde{P}$와 경로를 거꾸로 읽는 $\operatorname{rev}_n$은 [[reversed-chain|시간을 뒤집은 연쇄]]의 것이다. $n$단계 경로, $\Omega_n$은 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 것이고, $n$단계 경로 공간의 확률 질량 함수 $m_{u,n}$은 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 것이며, 마르코프 연쇄와 확률 $P_m$은 [[markov-chain|마르코프 연쇄]]의 것이다. 아래에서 $r$은 자연수이고 $P$는 에르고딕 연쇄인 $r \times r$ 전이행렬이며 $w$는 그 고정 확률벡터이다.

**가역 연쇄.** $\widetilde{P} = P$일 때 $P$를 **가역 연쇄**(reversible chain)라 한다. 에르고딕 연쇄가 아닌 전이행렬에는 이 말을 쓰지 않는다. 가역 연쇄는 [[invertible-matrix|가역행렬]](역행렬을 갖는 행렬)과 다른 말이다.

다음이 성립한다.

1. (고정 확률벡터의 상세 균형) $P$가 가역 연쇄인 것은 정확히 모든 상태 $i$, $j$에서 $w_i \, p_{i,j} = w_j \, p_{j,i}$일 때, 곧 $w_1, \dots, w_r$가 상세 균형 조건을 만족할 때이다.
2. (양수로 맞히기) $P$가 가역 연쇄인 것은 정확히 상세 균형 조건을 만족하는 양의 실수 $d_1, \dots, d_r$가 있을 때이다. 이때 $s = d_1 + \cdots + d_r$이라 하면 $s > 0$이고 모든 $j$에서 $w_j = \tfrac{1}{s} d_j$이다.
3. (대칭인 전이행렬) 모든 $i$, $j$에서 $p_{i,j} = p_{j,i}$이면 $P$는 가역 연쇄이고 모든 $j$에서 $w_j = \tfrac{1}{r}$이다.
4. (상태가 둘 이하) $r \le 2$이면 $P$는 가역 연쇄이다.
5. (경로를 거꾸로 읽은 확률) 다음은 서로 동치이다.
   - (i) $P$는 가역 연쇄이다.
   - (ii) $0$ 이상인 모든 정수 $n$과 모든 $\omega \in \Omega_n$에서 $m_{w,n}(\omega) = m_{w,n}(\operatorname{rev}_n(\omega))$이다.
   - (iii) 모든 $\omega \in \Omega_1$에서 $m_{w,1}(\omega) = m_{w,1}(\operatorname{rev}_1(\omega))$이다.

   또 $P$가 가역 연쇄이고, $N$이 $0$ 이상인 정수이며 $X_0, \dots, X_N$이 이산 확률공간 $(\Omega, m)$ 위의 처음 분포 $w$, 전이행렬 $P$의 마르코프 연쇄이면, $Y_t = X_{N-t}$로 둔 $Y_0, \dots, Y_N$도 처음 분포 $w$, 전이행렬 $P$의 마르코프 연쇄이다. 따라서 모든 $\omega \in \Omega_N$에서
   $$
   \begin{aligned}
   &P_m(X_0 = \omega(0), \dots, \\
   &\qquad X_N = \omega(N)) \\
   &\quad = P_m(X_N = \omega(0), \dots, \\
   &\qquad X_0 = \omega(N))
   \end{aligned}
   $$
   이다.
6. (거듭제곱의 상세 균형) $P$가 가역 연쇄이면 $0$ 이상인 모든 정수 $n$과 모든 상태 $i$, $j$에서 $w_i \, (P^n)_{i,j} = w_j \, (P^n)_{j,i}$이다.
:::

:::english
Transition matrices, states and probability vectors are as in the entry on probability vectors and transition matrices, and the power $P^n$ ($n$ a nonnegative integer) is the matrix power of the entry on powers of linear maps and matrices. Ergodic chains are as in the entry on ergodic chains and regular chains, and the fixed probability vector $w$ of an ergodic chain is as in (1) of the entry on fixed vectors of an ergodic chain. Detailed balance is as in (2) of the entry on examples of ergodic chains: positive real numbers $d_1, \dots, d_r$ satisfy detailed balance when $d_i \, p_{i,j} = d_j \, p_{j,i}$ for all states $i$, $j$. The reverse transition matrix $\widetilde{P}$ and the backward reading $\operatorname{rev}_n$ of paths are as in the entry on the reversed chain. $n$-step paths and $\Omega_n$ are as in the entry on matrix powers as sums over paths, the probability mass function $m_{u,n}$ of the $n$-step path space is as in the entry on path spaces of finite time, and Markov chains and the probability $P_m$ are as in the entry on Markov chains. Below, $r$ is a natural number, $P$ is an $r \times r$ transition matrix that is an ergodic chain, and $w$ is its fixed probability vector.

**Reversible chain.** When $\widetilde{P} = P$, we call $P$ a **reversible chain**. We do not use this term for a transition matrix that is not an ergodic chain. A reversible chain is a different notion from an invertible matrix (a matrix having an inverse).

The following hold.

1. (Detailed balance of the fixed probability vector) $P$ is a reversible chain exactly when $w_i \, p_{i,j} = w_j \, p_{j,i}$ for all states $i$, $j$, that is, when $w_1, \dots, w_r$ satisfy detailed balance.
2. (Guessing with positive numbers) $P$ is a reversible chain exactly when there are positive real numbers $d_1, \dots, d_r$ satisfying detailed balance. In that case, with $s = d_1 + \cdots + d_r$, we have $s > 0$ and $w_j = \tfrac{1}{s} d_j$ for every $j$.
3. (Symmetric transition matrices) If $p_{i,j} = p_{j,i}$ for all $i$, $j$, then $P$ is a reversible chain and $w_j = \tfrac{1}{r}$ for every $j$.
4. (At most two states) If $r \le 2$, then $P$ is a reversible chain.
5. (Probabilities of paths read backwards) The following are equivalent.
   - (i) $P$ is a reversible chain.
   - (ii) $m_{w,n}(\omega) = m_{w,n}(\operatorname{rev}_n(\omega))$ for every nonnegative integer $n$ and every $\omega \in \Omega_n$.
   - (iii) $m_{w,1}(\omega) = m_{w,1}(\operatorname{rev}_1(\omega))$ for every $\omega \in \Omega_1$.

   Moreover, if $P$ is a reversible chain, $N$ is a nonnegative integer and $X_0, \dots, X_N$ is a Markov chain on a discrete probability space $(\Omega, m)$ with initial distribution $w$ and transition matrix $P$, then $Y_0, \dots, Y_N$ with $Y_t = X_{N-t}$ is also a Markov chain with initial distribution $w$ and transition matrix $P$. Hence for every $\omega \in \Omega_N$
   $$
   \begin{aligned}
   &P_m(X_0 = \omega(0), \dots, \\
   &\qquad X_N = \omega(N)) \\
   &\quad = P_m(X_N = \omega(0), \dots, \\
   &\qquad X_0 = \omega(N)).
   \end{aligned}
   $$
6. (Detailed balance for powers) If $P$ is a reversible chain, then $w_i \, (P^n)_{i,j} = w_j \, (P^n)_{j,i}$ for every nonnegative integer $n$ and all states $i$, $j$.
:::

## 직관

평형에서 한 단계에 $i$에서 $j$로 건너가는 흐름은 $w_i \, p_{i,j}$입니다. 고정 확률벡터라는 것은 상태마다 들어오는 흐름의 합과 나가는 흐름의 합이 같다는 뜻일 뿐이고, 두 상태 사이의 흐름이 짝마다 맞는다는 뜻은 아닙니다. 가역 연쇄는 짝마다 맞는 연쇄입니다((1)). 그래서 평형에서 찍은 영상을 거꾸로 돌려도 확률로는 구별되지 않습니다((5)). 세 상태를 한 방향으로 도는 연쇄는 평형에서도 도는 방향이 보이므로 가역 연쇄가 아닙니다(아래 반례).

(2)는 $w$를 모를 때 쓰는 방법입니다. 짝마다 흐름이 맞는 양수 $d_1, \dots, d_r$를 하나 맞히면, 그것만으로 가역 연쇄임이 확인되고 합으로 나눈 것이 $w$입니다. 상세 균형 조건은 $w$를 찾는 충분조건으로 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (2)에 이미 있었고, 이 항목은 그 조건을 만족하는 $d$가 있는 것이 정확히 가역 연쇄라는 것을 덧붙입니다.

상태가 둘이면 흐름의 짝이 하나뿐이고, 상태 $1$로 들어오는 흐름과 나가는 흐름이 같다는 것이 곧 그 짝의 흐름이 같다는 것입니다((4)). 상태가 셋 이상이면 그렇지 않을 수 있습니다.

## 증명

:::idea
(1)은 [[reversed-chain|시간을 뒤집은 연쇄]]의 (1)의 (i) $w_i \tilde{p}_{i,j} = w_j p_{j,i}$에 $w_i \ne 0$을 쓴 것이다. (2)는 (1)과 에르고딕 연쇄의 예의 (2), (5)는 시간을 뒤집은 연쇄의 (4), (5)에 $\widetilde{P} = P$를 넣은 것이다.
:::

:::hint
(4)에서는 $(wP)_1 = w_1$과 $p_{1,1} + p_{1,2} = 1$을 씁니다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]]과 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로, 실수의 열의 합은 [[finite-sum-of-vectors|벡터의 유한 합]]의 번호로, 곱의 성분은 [[matrix-product|행렬의 곱]]의 (2), 행렬의 같음은 [[matrix|행렬]]의 (2)로 인용한다. 에르고딕 연쇄의 고정 벡터의 (1)에 의해 모든 $i$에서 $w_i > 0$이고, 순서의 성질 (1)의 (i)에 의해 $w_i \ne 0$이다.

**(1)의 증명.** 행렬의 (2)에 의해 $\widetilde{P} = P$인 것은 정확히 모든 $i$, $j$에서 $\tilde{p}_{i,j} = p_{i,j}$일 때이다. $w_i \ne 0$이므로 (K11)에 의해 $\tilde{p}_{i,j} = p_{i,j}$인 것은 정확히 $w_i \tilde{p}_{i,j} = w_i p_{i,j}$일 때이고, 시간을 뒤집은 연쇄의 (1)의 (i)에 의해 왼쪽은 $w_j p_{j,i}$이다. 따라서 $\widetilde{P} = P$인 것은 정확히 모든 $i$, $j$에서 $w_j p_{j,i} = w_i p_{i,j}$일 때이다. $w_1, \dots, w_r$는 양수이므로 이것은 $w_1, \dots, w_r$가 상세 균형 조건을 만족한다는 것이다.

**(2)의 증명.** $P$가 가역 연쇄이면 (1)에 의해 $d_j = w_j$가 상세 균형 조건을 만족하는 양수이다. 거꾸로 양수 $d_1, \dots, d_r$가 상세 균형 조건을 만족한다고 하자. $P$는 에르고딕 연쇄이므로 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (2)의 (ii)에 의해 $s \ne 0$이고 모든 $j$에서 $w_j = s^{-1} d_j$이다. 그러면 (K2), (K1)에 의해
$$
\begin{aligned}
w_i p_{i,j} &= s^{-1}(d_i p_{i,j}) \\
&= s^{-1}(d_j p_{j,i}) = w_j p_{j,i}
\end{aligned}
$$
이므로 (1)에 의해 $P$는 가역 연쇄이다. $s > 0$은 양수의 합이기 때문이다. 길이 $k$인 양수의 열의 합이 $k \ge 1$이면 양수라는 것은 $k$에 대한 귀납법으로, (H0)과 합의 정의, 순서의 성질 (2)의 (iv)($0 + 0 < a + b$)로 나온다. $r \ge 1$이므로 $s > 0$이다.

**(3)의 증명.** [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 (2)에 의해 $P$는 이중확률행렬이고, 에르고딕 연쇄의 고정 벡터의 (6)에 의해 모든 $j$에서 $w_j = \tfrac{1}{r}$이다. 그러면 $w_i p_{i,j} = \tfrac{1}{r} p_{i,j} = \tfrac{1}{r} p_{j,i} = w_j p_{j,i}$이므로 (1)에 의해 $P$는 가역 연쇄이다.

**(4)의 증명.** (1)에 의해 모든 $i$, $j$에서 $w_i p_{i,j} = w_j p_{j,i}$임을 보이면 된다. $i = j$이면 양변이 같다. 따라서 $r = 1$이면 끝난다. $r = 2$이고 $i \ne j$이면 $\{i, j\} = \{1, 2\}$이고, (K1)에 의해 $w_1 p_{1,2} = w_2 p_{2,1}$만 보이면 된다. $wP = w$의 첫째 성분을 곱의 성분과 (H0)으로 쓰고, $P$의 첫째 행의 합이 $1$인 것과 (K3), (K4)를 쓰면
$$
\begin{aligned}
w_1 p_{1,1} + w_2 p_{2,1} &= w_1 \\
&= w_1(p_{1,1} + p_{1,2}) \\
&= w_1 p_{1,1} + w_1 p_{1,2}
\end{aligned}
$$
이다. 양변에 $-(w_1 p_{1,1})$을 더하면 (K1), (K2), (K5)와 (K4)에 의해 $w_2 p_{2,1} = w_1 p_{1,2}$이다.

**(5)의 증명.** (i)이면 (ii): 시간을 뒤집은 연쇄의 (4)에 의해 $m_{w,n}(\omega) = \tilde{m}_{w,n}(\operatorname{rev}_n(\omega))$이고, $\widetilde{P} = P$이면 처음 분포 $w$, 전이행렬 $\widetilde{P}$의 경로 공간은 처음 분포 $w$, 전이행렬 $P$의 경로 공간과 같으므로 $\tilde{m}_{w,n} = m_{w,n}$이다.

(ii)이면 (iii): $n = 1$인 경우이다.

(iii)이면 (i): 상태 $i$, $j$에 대하여 $0$에서 $i$, $1$에서 $j$인 $1$단계 경로를 $\omega$로 두면 $\operatorname{rev}_1(\omega)$는 $0$에서 $j$, $1$에서 $i$인 경로이다. [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (2)를 $n = 0$에 쓰면 $\theta_P(\omega) = 1 \cdot p_{i,j}$이고 $\theta_P(\operatorname{rev}_1(\omega)) = 1 \cdot p_{j,i}$이므로, [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 정의에 의해 $m_{w,1}(\omega) = w_i p_{i,j}$, $m_{w,1}(\operatorname{rev}_1(\omega)) = w_j p_{j,i}$이다. (iii)에 의해 이 둘이 같으므로 (1)에 의해 $P$는 가역 연쇄이다.

마지막 주장은 시간을 뒤집은 연쇄의 (5)의 (i)에 $\widetilde{P} = P$를 넣은 것이다. 그러면 $Y_0, \dots, Y_N$이 처음 분포 $w$, 전이행렬 $P$의 마르코프 연쇄이므로, [[markov-chain|마르코프 연쇄]]의 정의를 $X_0, \dots, X_N$과 $Y_0, \dots, Y_N$에 쓰면 두 확률 $P_m(X_0 = \omega(0), \dots, X_N = \omega(N))$과 $P_m(Y_0 = \omega(0), \dots, Y_N = \omega(N))$이 모두 $m_{w,N}(\omega)$이다. 뒤의 것은 $Y_t = X_{N-t}$이므로 $P_m(X_N = \omega(0), \dots, X_0 = \omega(N))$이다.

**(6)의 증명.** 시간을 뒤집은 연쇄의 (2)에 의해 $w_i (\widetilde{P}^n)_{i,j} = w_j (P^n)_{j,i}$이고, $\widetilde{P} = P$이므로 왼쪽은 $w_i (P^n)_{i,j}$이다.
:::

## 예시와 반례

:::example[양수를 맞혀 가역 연쇄임을 보이기]
$$
B = \begin{pmatrix} 0 & 1 & 0 \\ \tfrac{1}{3} & \tfrac{1}{3} & \tfrac{1}{3} \\ 0 & 1 & 0 \end{pmatrix}
$$
은 성분이 $0$ 이상이고 행의 합이 모두 $1$인 전이행렬입니다. $b_{1,2}$, $b_{2,1}$, $b_{2,3}$, $b_{3,2}$가 양수이므로 $1$과 $2$, $2$와 $3$ 사이를 두 방향으로 갈 수 있고, [[accessible-states|갈 수 있는 상태]]의 (1), (2)에 의해 모든 상태에서 모든 상태로 갈 수 있습니다. 곧 $B$는 에르고딕 연쇄입니다.

$d = (1, 3, 1)$로 맞혀 보면 $d_1 b_{1,2} = 1 \cdot 1 = 1 = 3 \cdot \tfrac{1}{3} = d_2 b_{2,1}$이고 $d_2 b_{2,3} = 1 = d_3 b_{3,2}$입니다. $b_{1,3} = b_{3,1} = 0$이므로 짝 $(1, 3)$에서는 양변이 $0$이고, $i = j$인 짝에서는 양변이 같습니다. 따라서 $d$는 상세 균형 조건을 만족하고, (2)에 의해 $B$는 가역 연쇄이며 $s = 5$이므로
$$
w = \left( \tfrac{1}{5}, \tfrac{3}{5}, \tfrac{1}{5} \right)
$$
입니다. 곱의 공식으로 $wB = \left(\tfrac{1}{5}, \tfrac{1}{5} + \tfrac{1}{5} + \tfrac{1}{5}, \tfrac{1}{5}\right) = w$로도 확인됩니다. 방정식 $wB = w$를 풀지 않고 $w$를 얻었습니다.
:::

:::counterexample[가역 연쇄와 가역행렬]
어느 쪽도 다른 쪽을 뜻하지 않습니다. [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 반례 '세 상태를 차례로 도는 연쇄'의 $Y$($y_{1,2} = y_{2,3} = y_{3,1} = 1$)는 에르고딕 연쇄이고 각 열에도 $1$이 하나씩 있어 이중확률행렬이므로 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (6)에 의해 $w$의 성분은 모두 $\tfrac{1}{3}$입니다. $w_1 y_{1,2} = \tfrac{1}{3}$이지만 $w_2 y_{2,1} = 0$이므로 (1)에 의해 $Y$는 가역 연쇄가 아닙니다. 그런데 $Y^3 = I_3$이므로 $Y \cdot Y^2 = Y^2 \cdot Y = I_3$이고, $Y$는 가역행렬입니다.

거꾸로
$$
Q = \begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{2} \\ \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}
$$
는 성분이 모두 양수이므로 정칙 연쇄, 따라서 에르고딕 연쇄이고 $r = 2$이므로 (4)에 의해 가역 연쇄입니다. 그런데 $x = (1, -1)^T$이면 $Qx = (0, 0)^T$입니다. $Q$에 역행렬 $Q'$이 있다면 $x = Q'Qx = Q'(0, 0)^T = (0, 0)^T$가 되어 어긋나므로 $Q$는 가역행렬이 아닙니다.
:::

## 확인 질문

:::check[가역 연쇄 P 의 제곱 P² 도 가역 연쇄인가?]
그렇지 않을 수 있습니다. $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 $1$과 $2$ 사이를 두 방향으로 한 단계에 갈 수 있으므로 에르고딕 연쇄이고, $r = 2$이므로 (4)에 의해 가역 연쇄입니다. 그런데 $P^2 = I_2$에서는 $(I_2^n)_{1,2} = 0$이 모든 $n$에서 성립하므로 $1$에서 $2$로 갈 수 없어 $P^2$는 에르고딕 연쇄가 아니고, 따라서 가역 연쇄라는 말을 쓰지 않습니다. 대신 (6)의 등식 $w_i (P^2)_{i,j} = w_j (P^2)_{j,i}$는 성립합니다($w = \left(\tfrac{1}{2}, \tfrac{1}{2}\right)$이고 $P^2 = I_2$는 대칭입니다).
:::

:::check[대칭인 3 × 3 전이행렬이 에르고딕 연쇄이면 w 는 무엇인가?]
(3)에 의해 가역 연쇄이고 $w = \left(\tfrac{1}{3}, \tfrac{1}{3}, \tfrac{1}{3}\right)$입니다. 예를 들어 $p_{1,2} = p_{2,1} = p_{2,3} = p_{3,2} = \tfrac{1}{2}$, $p_{1,1} = p_{3,3} = \tfrac{1}{2}$, 나머지 $0$인 행렬은 대칭이고 $1$과 $2$, $2$와 $3$ 사이를 두 방향으로 갈 수 있으므로 에르고딕 연쇄입니다. 대칭이 아니어도 고정 확률벡터가 균등할 수 있습니다. 위 반례의 $Y$는 대칭이 아니고 가역 연쇄도 아니지만 $w$의 성분이 모두 $\tfrac{1}{3}$입니다.
:::
