---
title: 시간을 뒤집은 연쇄
title_en: Reversed Chain
aliases: [시간을 뒤집은 전이행렬, 거꾸로 본 연쇄, reversed chain, reverse transition matrix, time reversal of a Markov chain]
kind: definition
field: probability
msc: ["60J10"]
level: undergrad
summary: 에르고딕 연쇄 P 와 그 고정 확률벡터 w 로 p̃ᵢⱼ = wⱼpⱼᵢ/wᵢ 인 행렬 P̃ 를 정하고, P̃ 가 같은 고정 확률벡터 w 를 갖는 에르고딕 연쇄이며 P̃ⁿ 의 성분이 wⱼ(Pⁿ)ⱼᵢ/wᵢ 라는 것, 경로를 거꾸로 읽으면 두 경로 공간의 확률이 같다는 것을 증명한다. 그 결과 처음 분포가 w 인 마르코프 연쇄를 시간을 거꾸로 읽으면 전이행렬 P̃ 의 마르코프 연쇄가 된다.
requires: [real-number-arithmetic, order-properties-of-reals, mathematical-induction, injective-surjective-bijective, finite-sum-of-vectors, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, transpose, power-of-linear-map, stochastic-matrix, matrix-power-as-path-sum, path-space-of-a-transition-matrix, markov-chain, n-step-transition-probabilities, accessible-states, ergodic-and-regular-chains, fixed-vector-of-a-regular-chain, fixed-vector-of-an-ergodic-chain, examples-of-regular-chains, examples-of-ergodic-chains]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.5절 Mean First Passage Time for Ergodic Chains, Example 11.28 의 마지막 세 문단 (p.462–463), 소절 Reversibility 의 첫 세 문단 (p.463); 11.5절 연습문제 11, 13 (p.468)
    checked: original
    note: "출처는 소절 Reversibility(p.463)에서 에르고딕 연쇄에 대해 P(X_{n−1} = j | X_n = i) = P(X_{n−1} = j)p_ji / P(X_n = i) 를 계산하고 'In general, this will depend upon n ... However, if we start with the vector w or wait until equilibrium is reached, this will not be the case' 라 한 뒤 p*_ij = w_j p_ji / w_i 를 'a transition matrix for the process watched with time reversed' 로 정하고 P* 를 'the reverse chain' 이라 부른다. 이 항목은 출처의 P* 를 P̃ 로 쓴다(이 사이트에서 A* 는 복소 행렬의 켤레전치이고 T* 는 수반사상이다. 출처도 11.4절(p.450)에서는 같은 기호 P* 를 두 연쇄를 함께 보는 다른 연쇄에 쓴다). (5)는 출처의 그 계산을 처음 분포가 w 인 경우에 진술한 것이고, 출처의 'wait until equilibrium is reached' 는 극한에 관한 말이라 이 항목은 등식을 처음 분포가 w 인 연쇄에만 둔다. (1)의 wP̃ = w 는 11.5절 연습문제 13(p.468)의 'Show that they have the same fixed probability vector w' 이다. 출처는 P* 가 전이행렬이라는 것을 따로 보이지 않고 'as a transition matrix' 라고만 쓴다. (2)의 거듭제곱의 성분, (3)의 두 번 뒤집기, (4)의 경로를 거꾸로 읽은 확률은 이 항목이 진술하고 증명했다('reverse', 'reversib', 'time revers', 'P∗', 'Xn−1 = j' 로 책 전체를 찾고 11.5절 연습문제를 처음부터 읽었다). 출처가 Example 11.28(p.462–463)에서 에렌페스트 모형의 모의실험을 시간을 거꾸로 그린 그림(Figure 11.6)과 'We note that if we had not started in equilibrium, the two graphs would typically look quite different' 라 한 것이 반례 '처음 분포가 w 가 아닌 연쇄를 거꾸로 읽으면' 과 같은 발상이다. 11.5절 연습문제 11(p.468)은 오즈의 날씨 행렬의 'reverse transition matrix' 를 계산하게 한다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 출처의 as a transition matrix 문장 직접 검색, r ≤ 2 의 가역성을 대입으로 확인). 경계 경우에서 거짓이던 직관 문장 1건, 증명의 첨자 오기와 출처 메모를 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
전이행렬, 확률벡터, 상태, 줄여 쓴 성분 $u_j$, $(uP)_j$와 모든 성분이 $1$인 $c_r$은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 거듭제곱 $P^n$($n$은 $0$ 이상인 정수)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱, 전치행렬 $A^T$는 [[transpose|전치행렬]]의 것이다. "갈 수 있다"는 [[accessible-states|갈 수 있는 상태]]의 것이고, 에르고딕 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이다. 고정 확률벡터와 이중확률행렬은 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 것이고, 에르고딕 연쇄의 고정 확률벡터 $w$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)의 것이다. $n$단계 경로, $\Omega_n$과 경로를 따른 곱 $\theta_A$는 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 것이고, $n$단계 경로 공간 $(\Omega_n, m_{u,n})$과 그 확률 $P_{u,n}$은 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 것이다. 이산 확률공간 위의 확률 $P_m$, 조건부 확률 $P_m(E \mid F)$, 마르코프 연쇄와 경로 함수 $\hat{X}$는 [[markov-chain|마르코프 연쇄]]의 것이다. 아래에서 $r$은 자연수이고 $P$는 에르고딕 연쇄인 $r \times r$ 전이행렬이며 $w$는 그 고정 확률벡터이다. 에르고딕 연쇄의 고정 벡터의 (1)에 의해 모든 상태 $i$에서 $w_i > 0$이다.

**시간을 뒤집은 연쇄.** $(i, j)$ 성분이
$$
\tilde{p}_{i,j} = \frac{w_j \, p_{j,i}}{w_i}
$$
인 $r \times r$ 행렬을 $\widetilde{P}$로 쓰고 $P$의 **시간을 뒤집은 전이행렬**(reverse transition matrix)이라 한다. 아래 (1)에 의해 $\widetilde{P}$는 전이행렬이고, 연쇄로 말할 때는 $P$의 **시간을 뒤집은 연쇄**(reversed chain)라 한다. $\widetilde{P}$는 $P$의 역행렬이 아니다(아래 예시).

**경로를 거꾸로 읽기.** $0$ 이상인 정수 $n$과 $\omega \in \Omega_n$에 대하여, $t \in \{0, \dots, n\}$에서의 값이 $\omega(n - t)$인 $n$단계 경로를 $\operatorname{rev}_n(\omega)$로 쓴다. $t \in \{0, \dots, n\}$이면 $n - t \in \{0, \dots, n\}$이므로 이 값이 정해진다. 처음 분포 $w$, 전이행렬 $\widetilde{P}$의 $n$단계 경로 공간의 확률 질량 함수와 확률을 $\tilde{m}_{w,n}$, $\widetilde{P}_{w,n}$으로 쓴다(아래첨자로 행렬 $\widetilde{P}$와 구별한다).

다음이 성립한다. 아래에서 $i$, $j$는 상태이고 $n$은 $0$ 이상인 정수이다.

1. (전이행렬과 고정 확률벡터)
   - (i) 모든 $i$, $j$에서 $w_i \, \tilde{p}_{i,j} = w_j \, p_{j,i}$이다.
   - (ii) $\widetilde{P}$는 전이행렬이고 $w\widetilde{P} = w$이다.
2. (거듭제곱) 모든 $i$, $j$에서 $w_i \, (\widetilde{P}^n)_{i,j} = w_j \, (P^n)_{j,i}$, 곧
   $$
   (\widetilde{P}^n)_{i,j} = \frac{w_j \, (P^n)_{j,i}}{w_i}
   $$
   이다. 따라서 $(\widetilde{P}^n)_{i,j} > 0$인 것은 정확히 $(P^n)_{j,i} > 0$일 때이고, $\widetilde{P}$에서 $i$에서 $j$로 갈 수 있는 것은 정확히 $P$에서 $j$에서 $i$로 갈 수 있을 때이다. $\widetilde{P}$는 에르고딕 연쇄이고 그 고정 확률벡터는 $w$이다. 또 모든 $i$에서 $(\widetilde{P}^n)_{i,i} = (P^n)_{i,i}$이다.
3. (두 번 뒤집기) $\widetilde{P}$의 시간을 뒤집은 전이행렬은 $P$이다.
4. (경로를 거꾸로 읽은 확률) $\operatorname{rev}_n$은 $\Omega_n$에서 $\Omega_n$으로의 전단사이고 $\operatorname{rev}_n(\operatorname{rev}_n(\omega)) = \omega$이다. 모든 $\omega \in \Omega_n$에서
   $$
   m_{w,n}(\omega) = \tilde{m}_{w,n}(\operatorname{rev}_n(\omega))
   $$
   이고, 따라서 모든 $E \subseteq \Omega_n$에서 $P_{w,n}(E) = \widetilde{P}_{w,n}(\operatorname{rev}_n(E))$이다. 여기서 $\operatorname{rev}_n(E) = \{\operatorname{rev}_n(\omega) : \omega \in E\}$이다.
5. (마르코프 연쇄를 거꾸로 읽기) $(\Omega, m)$이 이산 확률공간이고 $N$이 $0$ 이상인 정수이며 $X_0, \dots, X_N$이 $(\Omega, m)$ 위의 처음 분포 $w$, 전이행렬 $P$의 마르코프 연쇄라 하자. $0 \le t \le N$인 정수 $t$마다 $Y_t = X_{N-t}$로 둔다.
   - (i) $Y_0, \dots, Y_N$은 처음 분포 $w$, 전이행렬 $\widetilde{P}$의 마르코프 연쇄이다.
   - (ii) $a$, $k$가 $0 \le a \le k \le N$인 정수이면 $P_m(X_k = i) = w_i > 0$이고
     $$
     \begin{aligned}
     &P_m(X_{k-a} = j \mid X_k = i) \\
     &\quad = (\widetilde{P}^a)_{i,j} = \frac{w_j \, (P^a)_{j,i}}{w_i}
     \end{aligned}
     $$
     이다. 특히 $1 \le k \le N$이면 $P_m(X_{k-1} = j \mid X_k = i) = \tilde{p}_{i,j}$이다.
6. (이중확률행렬) $P$가 이중확률행렬이면 $\widetilde{P} = P^T$이다.
:::

:::english
Transition matrices, probability vectors, states, the abbreviated entries $u_j$, $(uP)_j$ and the column $c_r$ all of whose entries are $1$ are as in the entry on probability vectors and transition matrices; the power $P^n$ ($n$ a nonnegative integer) is the matrix power of the entry on powers of linear maps and matrices, and the transpose $A^T$ is as in the entry on the transpose. "It is possible to go" is as in the entry on accessible states, and ergodic chains are as in the entry on ergodic chains and regular chains. Fixed probability vectors and doubly stochastic matrices are as in the entry on fixed vectors of a regular chain, and the fixed probability vector $w$ of an ergodic chain is as in (1) of the entry on fixed vectors of an ergodic chain. $n$-step paths, $\Omega_n$ and the product $\theta_A$ along a path are as in the entry on matrix powers as sums over paths, and the $n$-step path space $(\Omega_n, m_{u,n})$ with its probability $P_{u,n}$ is as in the entry on path spaces of finite time. The probability $P_m$ on a discrete probability space, conditional probability $P_m(E \mid F)$, Markov chains and the path function $\hat{X}$ are as in the entry on Markov chains. Below, $r$ is a natural number, $P$ is an $r \times r$ transition matrix that is an ergodic chain, and $w$ is its fixed probability vector. By (1) of the entry on fixed vectors of an ergodic chain, $w_i > 0$ for every state $i$.

**Reversed chain.** We write $\widetilde{P}$ for the $r \times r$ matrix whose $(i, j)$ entry is
$$
\tilde{p}_{i,j} = \frac{w_j \, p_{j,i}}{w_i},
$$
and call it the **reverse transition matrix** of $P$. By (1) below, $\widetilde{P}$ is a transition matrix; speaking of chains, we call it the **reversed chain** of $P$. $\widetilde{P}$ is not the inverse matrix of $P$ (see the example below).

**Reading a path backwards.** For a nonnegative integer $n$ and $\omega \in \Omega_n$, we write $\operatorname{rev}_n(\omega)$ for the $n$-step path whose value at $t \in \{0, \dots, n\}$ is $\omega(n - t)$. If $t \in \{0, \dots, n\}$, then $n - t \in \{0, \dots, n\}$, so this value is defined. We write $\tilde{m}_{w,n}$ and $\widetilde{P}_{w,n}$ for the probability mass function and the probability of the $n$-step path space with initial distribution $w$ and transition matrix $\widetilde{P}$ (the subscript distinguishes it from the matrix $\widetilde{P}$).

The following hold. Below, $i$, $j$ are states and $n$ is a nonnegative integer.

1. (Transition matrix and fixed probability vector)
   - (i) $w_i \, \tilde{p}_{i,j} = w_j \, p_{j,i}$ for all $i$, $j$.
   - (ii) $\widetilde{P}$ is a transition matrix and $w\widetilde{P} = w$.
2. (Powers) For all $i$, $j$, $w_i \, (\widetilde{P}^n)_{i,j} = w_j \, (P^n)_{j,i}$, that is,
   $$
   (\widetilde{P}^n)_{i,j} = \frac{w_j \, (P^n)_{j,i}}{w_i}.
   $$
   Hence $(\widetilde{P}^n)_{i,j} > 0$ exactly when $(P^n)_{j,i} > 0$, and in $\widetilde{P}$ it is possible to go from $i$ to $j$ exactly when in $P$ it is possible to go from $j$ to $i$. $\widetilde{P}$ is an ergodic chain and its fixed probability vector is $w$. Moreover $(\widetilde{P}^n)_{i,i} = (P^n)_{i,i}$ for every $i$.
3. (Reversing twice) The reverse transition matrix of $\widetilde{P}$ is $P$.
4. (Probability of a path read backwards) $\operatorname{rev}_n$ is a bijection from $\Omega_n$ to $\Omega_n$, and $\operatorname{rev}_n(\operatorname{rev}_n(\omega)) = \omega$. For every $\omega \in \Omega_n$,
   $$
   m_{w,n}(\omega) = \tilde{m}_{w,n}(\operatorname{rev}_n(\omega)),
   $$
   and hence $P_{w,n}(E) = \widetilde{P}_{w,n}(\operatorname{rev}_n(E))$ for every $E \subseteq \Omega_n$, where $\operatorname{rev}_n(E) = \{\operatorname{rev}_n(\omega) : \omega \in E\}$.
5. (Reading a Markov chain backwards) Let $(\Omega, m)$ be a discrete probability space, $N$ a nonnegative integer, and $X_0, \dots, X_N$ a Markov chain on $(\Omega, m)$ with initial distribution $w$ and transition matrix $P$. For each integer $t$ with $0 \le t \le N$ let $Y_t = X_{N-t}$.
   - (i) $Y_0, \dots, Y_N$ is a Markov chain with initial distribution $w$ and transition matrix $\widetilde{P}$.
   - (ii) If $a$, $k$ are integers with $0 \le a \le k \le N$, then $P_m(X_k = i) = w_i > 0$ and
     $$
     \begin{aligned}
     &P_m(X_{k-a} = j \mid X_k = i) \\
     &\quad = (\widetilde{P}^a)_{i,j} = \frac{w_j \, (P^a)_{j,i}}{w_i}.
     \end{aligned}
     $$
     In particular, if $1 \le k \le N$, then $P_m(X_{k-1} = j \mid X_k = i) = \tilde{p}_{i,j}$.
6. (Doubly stochastic matrices) If $P$ is doubly stochastic, then $\widetilde{P} = P^T$.
:::

## 직관

처음 분포가 $w$인 연쇄는 시각마다 분포가 $w$로 같습니다. 이런 연쇄를 찍은 영상을 거꾸로 돌려 보면, 시각 $k$에 $i$에 있는 것을 보고 바로 앞 시각의 상태를 묻게 됩니다. 앞 시각에 $j$에 있고 지금 $i$에 있을 확률은 $w_j \, p_{j,i}$이고, 지금 $i$에 있을 확률은 $w_i$이므로 그 비가 $\tilde{p}_{i,j}$입니다((5)). $w_j \, p_{j,i}$는 평형에서 한 단계에 $j$에서 $i$로 건너가는 흐름이므로, $\tilde{p}_{i,j}$는 "$i$로 들어오는 흐름 가운데 $j$에서 온 몫"입니다. $w$가 고정 벡터라서 $i$로 들어오는 흐름의 합 $(wP)_i$가 $w_i$이고, 그래서 행의 합이 $1$이 됩니다((1)).

$n$단계도 같습니다. $\widetilde{P}$에서 $i$에서 $j$로 가는 경로는 $P$에서 $j$에서 $i$로 가는 경로를 거꾸로 읽은 것이고, 처음 분포 $w$를 붙인 두 경로의 확률은 같습니다((4)). 그래서 $\widetilde{P}$의 거듭제곱은 $P$의 거듭제곱을 전치해 $w$의 비로 고친 것이고((2)), 제자리로 돌아오는 확률 $(P^n)_{i,i}$는 뒤집어도 그대로입니다.

(4)와 (5)는 처음 분포가 $w$라는 가정 아래의 등식입니다. 다른 분포에서 출발하면 시각마다 분포가 달라질 수 있고, 그러면 거꾸로 본 한 단계의 확률이 $\tilde{p}_{i,j}$와 다르고 시각에 따라 바뀔 수 있습니다(아래 반례).

## 증명

:::idea
(1)과 (2)는 $w_i \tilde{p}_{i,j} = w_j p_{j,i}$와 $wP = w$에서 나오는 계산이고, (2)는 $n$에 대한 귀납법이다. (4)는 경로의 길이에 대한 귀납법으로, 끝 단계를 떼는 등식과 첫 단계를 떼는 등식을 맞물린다. (5)는 거꾸로 읽은 연쇄의 경로 함수가 $\operatorname{rev}_N \circ \hat{X}$라는 것과 (4)에서 나온다.
:::

:::hint
$\eta \in \Omega_{n+1}$이면 $\operatorname{rev}_{n+1}(\eta)$를 시각 $1$부터 본 경로가 $\operatorname{rev}_n(\eta|_{\{0, \dots, n\}})$이라는 것을 확인해 봅니다.
:::

:::proof
행렬의 같음은 [[matrix|행렬]]의 (2), 곱의 성분은 [[matrix-product|행렬의 곱]]의 (2), 곱의 결합법칙과 단위행렬은 [[matrix-product-properties|행렬의 곱의 성질]]의 (1), (4)로 인용한다. 실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]]과 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로, 실수의 열의 합은 [[finite-sum-of-vectors|벡터의 유한 합]]의 번호로 인용한다. 길이가 같은 두 실수의 열의 항이 모두 같으면 두 열은 같은 함수이므로 합도 같다. 거듭제곱의 $A^0 = I_r$, $A^{k+1} = A^k A$와 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)의 $A^{k+1} = AA^k$를 쓴다.

모든 $i$에서 $w_i > 0$이므로 [[order-properties-of-reals|순서의 성질]]의 (1)의 (i)에 의해 $w_i \ne 0$이고, (6)의 (i)에 의해 $w_i^{-1} > 0$이다.

**(1)의 증명.** (i) $w_i w_i^{-1} = 1$((K6), (K8))이므로 (K2)와 (K4)에 의해 $w_i \tilde{p}_{i,j} = w_i \bigl(w_i^{-1} (w_j p_{j,i})\bigr) = (w_i w_i^{-1})(w_j p_{j,i}) = w_j p_{j,i}$이다.

(ii) $w_j \ge 0$, $p_{j,i} \ge 0$, $w_i^{-1} > 0$이므로 순서의 성질 (4)의 (iv)를 두 번 써서 $\tilde{p}_{i,j} \ge 0$이다. $i$번째 행의 합은, 항마다 $\tilde{p}_{i,j} = w_i^{-1}(w_j p_{j,i})$이므로 (H4)와 곱의 성분에 의해
$$
\begin{aligned}
&\tilde{p}_{i,1} + \cdots + \tilde{p}_{i,r} \\
&\quad = w_i^{-1} \bigl(w_1 p_{1,i} + \cdots + w_r p_{r,i}\bigr) \\
&\quad = w_i^{-1} (wP)_i = w_i^{-1} w_i = 1
\end{aligned}
$$
이다. 따라서 [[stochastic-matrix|확률벡터와 전이행렬]]의 정의에 의해 $\widetilde{P}$는 전이행렬이다. 또 곱의 성분, (i), (H4)와 $P$의 $j$번째 행의 합이 $1$이라는 것에 의해
$$
\begin{aligned}
(w\widetilde{P})_j &= w_1 \tilde{p}_{1,j} + \cdots + w_r \tilde{p}_{r,j} \\
&= w_j p_{j,1} + \cdots + w_j p_{j,r} \\
&= w_j (p_{j,1} + \cdots + p_{j,r}) = w_j
\end{aligned}
$$
이므로 $w\widetilde{P} = w$이다.

**(2)의 증명.** 등식 $w_i (\widetilde{P}^n)_{i,j} = w_j (P^n)_{j,i}$를 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 $\widetilde{P}^0 = P^0 = I_r$이다. $i = j$이면 양변이 $w_i \cdot 1$이고, $i \ne j$이면 양변이 (K9)에 의해 $0$이다. $n$에서 성립한다고 하자. 곱의 성분과 (H4)에 의해
$$
\begin{aligned}
&w_i (\widetilde{P}^{n+1})_{i,j} = w_i (\widetilde{P}^n \widetilde{P})_{i,j} \\
&\quad = w_i (\widetilde{P}^n)_{i,1} \tilde{p}_{1,j} + \cdots \\
&\qquad + w_i (\widetilde{P}^n)_{i,r} \tilde{p}_{r,j}
\end{aligned}
$$
이다. $k$번째 항 $w_i (\widetilde{P}^n)_{i,k} \tilde{p}_{k,j}$는 귀납 가정에 의해 $w_k (P^n)_{k,i} \tilde{p}_{k,j}$이고, (K1), (K2)와 (1)의 (i)에 의해
$$
\begin{aligned}
&w_k (P^n)_{k,i} \, \tilde{p}_{k,j} = (P^n)_{k,i} (w_k \tilde{p}_{k,j}) \\
&\quad = (P^n)_{k,i} \, w_j \, p_{j,k} \\
&\quad = w_j \bigl(p_{j,k} (P^n)_{k,i}\bigr)
\end{aligned}
$$
이다. 따라서 (H4), 곱의 성분과 $P^{n+1} = PP^n$에 의해 $w_i (\widetilde{P}^{n+1})_{i,j} = w_j (PP^n)_{j,i} = w_j (P^{n+1})_{j,i}$이다. 따라서 모든 $n$에서 등식이 성립하고, 양변에 $w_i^{-1}$을 곱하면 $(\widetilde{P}^n)_{i,j} = w_i^{-1}(w_j (P^n)_{j,i})$이다.

[[stochastic-matrix|확률벡터와 전이행렬]]의 (2)와 (1)의 (iii)에 의해 $(P^n)_{j,i} \ge 0$이다. $(P^n)_{j,i} > 0$이면 $w_i^{-1}$, $w_j$, $(P^n)_{j,i}$가 모두 양수이므로 순서의 성질 (4)의 (i)와 (K9)를 두 번 써서 $(\widetilde{P}^n)_{i,j} > 0$이다. $(P^n)_{j,i} = 0$이면 (K9)에 의해 $(\widetilde{P}^n)_{i,j} = 0$이다. 따라서 $(\widetilde{P}^n)_{i,j} > 0$인 것은 정확히 $(P^n)_{j,i} > 0$일 때이고, "갈 수 있다"의 정의에 의해 $\widetilde{P}$에서 $i$에서 $j$로 갈 수 있는 것은 정확히 $P$에서 $j$에서 $i$로 갈 수 있을 때이다. $P$는 에르고딕 연쇄이므로 $P$에서 모든 상태에서 모든 상태로 갈 수 있고, 따라서 $\widetilde{P}$에서도 그렇다. (1)의 (ii)에 의해 $\widetilde{P}$는 전이행렬이므로 에르고딕 연쇄이다. $w$는 확률벡터이고 $w\widetilde{P} = w$이므로 $\widetilde{P}$의 고정 확률벡터이며, 에르고딕 연쇄의 고정 벡터의 (1)을 $\widetilde{P}$에 쓰면 $\widetilde{P}$의 고정 확률벡터는 $w$ 하나뿐이다. 마지막으로 $i = j$이면 $w_i (\widetilde{P}^n)_{i,i} = w_i (P^n)_{i,i}$이고 $w_i \ne 0$이므로 (K11)에 의해 $(\widetilde{P}^n)_{i,i} = (P^n)_{i,i}$이다.

**(3)의 증명.** (2)에 의해 $\widetilde{P}$는 에르고딕 연쇄이고 그 고정 확률벡터는 $w$이므로, $\widetilde{P}$의 시간을 뒤집은 전이행렬의 $(i, j)$ 성분은 $w_i^{-1}(w_j \tilde{p}_{j,i})$이다. (1)의 (i)에 의해 $w_j \tilde{p}_{j,i} = w_i p_{i,j}$이므로 이 성분은 $w_i^{-1}(w_i p_{i,j}) = p_{i,j}$이다.

**(4)의 증명.** $\omega \in \Omega_n$과 $t \in \{0, \dots, n\}$에서 $\operatorname{rev}_n(\operatorname{rev}_n(\omega))(t) = \operatorname{rev}_n(\omega)(n - t) = \omega(n - (n - t)) = \omega(t)$이므로 $\operatorname{rev}_n(\operatorname{rev}_n(\omega)) = \omega$이다. 따라서 $\operatorname{rev}_n(\omega) = \operatorname{rev}_n(\omega')$이면 $\omega = \operatorname{rev}_n(\operatorname{rev}_n(\omega)) = \operatorname{rev}_n(\operatorname{rev}_n(\omega')) = \omega'$이고, 모든 $\eta \in \Omega_n$은 $\eta = \operatorname{rev}_n(\operatorname{rev}_n(\eta))$이므로 $\operatorname{rev}_n$의 값이다. 곧 $\operatorname{rev}_n$은 [[injective-surjective-bijective|단사이고 전사]]인 전단사이다.

모든 $\omega \in \Omega_n$에서 다음 등식이 성립한다는 것을 $n$에 대한 귀납법으로 보인다. 이 등식을 아래에서 등식 (R)이라 부른다.
$$
\begin{aligned}
&w_{\omega(0)} \, \theta_P(\omega) \\
&\quad = w_{\omega(n)} \, \theta_{\widetilde{P}}(\operatorname{rev}_n(\omega))
\end{aligned}
$$
$n = 0$이면 $\operatorname{rev}_0(\omega) = \omega$이고 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 정의에 의해 두 곱은 빈 곱 $1$이므로 양변은 $w_{\omega(0)}$이다. $n$에서 성립한다고 하고 $\eta \in \Omega_{n+1}$, $\omega = \eta|_{\{0, \dots, n\}}$, $\zeta = \operatorname{rev}_{n+1}(\eta)$로 두자. 경로의 합의 (2)와 귀납 가정에 의해
$$
\begin{aligned}
&w_{\eta(0)} \, \theta_P(\eta) = w_{\eta(0)} \, \theta_P(\omega) \, p_{\eta(n), \eta(n+1)} \\
&\quad = w_{\eta(n)} \, p_{\eta(n), \eta(n+1)} \, \theta_{\widetilde{P}}(\operatorname{rev}_n(\omega))
\end{aligned}
$$
이다($\omega(0) = \eta(0)$, $\omega(n) = \eta(n)$). 한편 $0 \le s \le n$이면 $(\operatorname{sh}_1 \zeta)(s) = \zeta(1 + s) = \eta(n - s) = \omega(n - s) = \operatorname{rev}_n(\omega)(s)$이므로 $\operatorname{sh}_1 \zeta = \operatorname{rev}_n(\omega)$이다. 또 $\zeta|_{\{0, 1\}}$은 $0$에서 $\eta(n+1)$, $1$에서 $\eta(n)$인 $1$단계 경로이고, 경로의 합의 (2)를 $n = 0$에 쓰면 그 곱은 $1 \cdot \tilde{p}_{\eta(n+1), \eta(n)}$이다. [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 (4)의 (ii)를 $a = 1$, 행렬 $\widetilde{P}$에 쓰고 (1)의 (i)을 쓰면
$$
\begin{aligned}
&w_{\eta(n+1)} \, \theta_{\widetilde{P}}(\zeta) \\
&\quad = w_{\eta(n+1)} \, \tilde{p}_{\eta(n+1), \eta(n)} \, \theta_{\widetilde{P}}(\operatorname{rev}_n(\omega)) \\
&\quad = w_{\eta(n)} \, p_{\eta(n), \eta(n+1)} \, \theta_{\widetilde{P}}(\operatorname{rev}_n(\omega))
\end{aligned}
$$
이다. 두 식의 오른쪽이 같으므로 등식 (R)이 $n + 1$에서 성립한다.

$\operatorname{rev}_n(\omega)(0) = \omega(n)$이므로 등식 (R)의 오른쪽은 경로 공간의 정의에 의해 $\tilde{m}_{w,n}(\operatorname{rev}_n(\omega))$이고 왼쪽은 $m_{w,n}(\omega)$이다. $E \subseteq \Omega_n$이면 $\operatorname{rev}_n$을 $E$로 제한한 함수는 $E$에서 $\operatorname{rev}_n(E)$로의 전단사이다(단사는 $\operatorname{rev}_n$에서 오고, 전사는 $\operatorname{rev}_n(E)$의 정의이다). 경로 공간의 (1)의 (ii)와 [[sum-over-a-finite-set|유한집합 위의 합]]의 (3)에 의해
$$
\begin{aligned}
P_{w,n}(E) &= \sum_{\omega \in E} \tilde{m}_{w,n}(\operatorname{rev}_n(\omega)) \\
&= \sum_{\zeta \in \operatorname{rev}_n(E)} \tilde{m}_{w,n}(\zeta) \\
&= \widetilde{P}_{w,n}(\operatorname{rev}_n(E))
\end{aligned}
$$
이다.

**(5)의 증명.** (i) $\xi \in \Omega$와 $t \in \{0, \dots, N\}$에서 $Y_t(\xi) = X_{N-t}(\xi) = \hat{X}(\xi)(N - t)$이므로 $Y_0, \dots, Y_N$의 경로 함수 $\hat{Y}$는 $\hat{Y}(\xi) = \operatorname{rev}_N(\hat{X}(\xi))$를 만족한다. $\omega \in \Omega_N$이면 (4)에 의해 $\operatorname{rev}_N$을 두 번 쓰면 제자리이므로 $\operatorname{rev}_N(\hat{X}(\xi)) = \omega$인 것은 정확히 $\hat{X}(\xi) = \operatorname{rev}_N(\omega)$일 때이므로 사건 $\{\hat{Y} = \omega\}$와 $\{\hat{X} = \operatorname{rev}_N(\omega)\}$는 같다. 마르코프 연쇄의 정의와, (4)를 $\operatorname{rev}_N(\omega)$에 쓴 것과 $\operatorname{rev}_N(\operatorname{rev}_N(\omega)) = \omega$에 의해
$$
\begin{aligned}
P_m(\hat{Y} = \omega) &= P_m(\hat{X} = \operatorname{rev}_N(\omega)) \\
&= m_{w,N}(\operatorname{rev}_N(\omega)) \\
&= \tilde{m}_{w,N}(\omega)
\end{aligned}
$$
이다. $w$는 확률벡터이고 (1)에 의해 $\widetilde{P}$는 전이행렬이므로, [[markov-chain|마르코프 연쇄]]의 정의에 의해 $Y_0, \dots, Y_N$은 처음 분포 $w$, 전이행렬 $\widetilde{P}$의 마르코프 연쇄이다.

(ii) 먼저 $0$ 이상인 모든 정수 $b$에서 $w\widetilde{P}^b = w$이다. $b = 0$이면 $wI_r = w$이고, $w\widetilde{P}^b = w$이면 결합법칙과 (1)의 (ii)에 의해 $w\widetilde{P}^{b+1} = (w\widetilde{P}^b)\widetilde{P} = w\widetilde{P} = w$이다. $b = N - k$로 두면 $Y_b$와 $X_k$는 같은 함수이고 $Y_{b+a}$와 $X_{N-b-a} = X_{k-a}$도 같은 함수이며 $0 \le b$, $b + a \le N$이다. [[n-step-transition-probabilities|n 단계 전이확률]]의 (1)을 (i)의 연쇄 $Y_0, \dots, Y_N$에 쓰면 $P_m(X_k = i) = P_m(Y_b = i) = (w\widetilde{P}^b)_i = w_i > 0$이다. 같은 항목의 (2)를 $Y_0, \dots, Y_N$에 쓰면
$$
\begin{aligned}
&P_m(X_{k-a} = j \mid X_k = i) \\
&\quad = P_m(Y_{b+a} = j \mid Y_b = i) \\
&\quad = (\widetilde{P}^a)_{i,j}
\end{aligned}
$$
이고, (2)에 의해 이것은 $w_i^{-1}(w_j (P^a)_{j,i})$이다. $a = 1$이면 $\widetilde{P}^1 = \widetilde{P}$이므로 마지막 등식을 얻는다.

**(6)의 증명.** 에르고딕 연쇄의 고정 벡터의 (6)에 의해 모든 $j$에서 $w_j = \tfrac{1}{r}$이다. 따라서 $\tilde{p}_{i,j} = (\tfrac{1}{r})^{-1}(\tfrac{1}{r} p_{j,i}) = p_{j,i} = (P^T)_{i,j}$이다.
:::

## 예시와 반례

:::example[세 상태를 도는 정칙 연쇄의 시간을 뒤집은 연쇄]
[[examples-of-regular-chains|정칙 연쇄의 예]]의 (5)의
$$
A = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ \tfrac{1}{2} & \tfrac{1}{2} & 0 \end{pmatrix}
$$
은 정칙 연쇄, 따라서 에르고딕 연쇄이고 고정 확률벡터는 $w = \left(\tfrac{1}{5}, \tfrac{2}{5}, \tfrac{2}{5}\right)$입니다. 정의대로 계산하면 예를 들어 $\tilde{a}_{2,1} = \dfrac{w_1 a_{1,2}}{w_2} = \dfrac{\tfrac{1}{5} \cdot 1}{\tfrac{2}{5}} = \tfrac{1}{2}$, $\tilde{a}_{2,3} = \dfrac{w_3 a_{3,2}}{w_2} = \dfrac{\tfrac{2}{5} \cdot \tfrac{1}{2}}{\tfrac{2}{5}} = \tfrac{1}{2}$이고, 모두 적으면
$$
\widetilde{A} = \begin{pmatrix} 0 & 0 & 1 \\ \tfrac{1}{2} & 0 & \tfrac{1}{2} \\ 0 & 1 & 0 \end{pmatrix}
$$
입니다. $A$에서 상태 $1$로 들어오는 길은 $3$에서 오는 것뿐이므로, 거꾸로 보면 $1$에서는 반드시 $3$으로 갑니다. 상태 $2$로 들어오는 흐름은 $1$에서 $w_1 a_{1,2} = \tfrac{1}{5}$, $3$에서 $w_3 a_{3,2} = \tfrac{1}{5}$로 같으므로, 거꾸로 보면 $2$에서 $1$과 $3$으로 반씩 갑니다. (1)대로 $w\widetilde{A} = \left(\tfrac{1}{5}, \tfrac{2}{5}, \tfrac{2}{5}\right) = w$입니다.

(2)를 $n = 2$에서 확인하면 곱의 공식으로 $(A^2)_{2,1} = \tfrac{1}{2}$이고 $(\widetilde{A}^2)_{1,2} = 1$이며, $\dfrac{w_2 (A^2)_{2,1}}{w_1} = \dfrac{\tfrac{2}{5} \cdot \tfrac{1}{2}}{\tfrac{1}{5}} = 1$로 같습니다. $\widetilde{A}$는 $A$의 역행렬이 아닙니다. $\widetilde{A}A$의 첫째 행은 $\widetilde{A}$의 첫째 행 $(0, 0, 1)$에 $A$를 곱한 것, 곧 $A$의 셋째 행 $\left(\tfrac{1}{2}, \tfrac{1}{2}, 0\right)$이므로 $\widetilde{A}A \ne I_3$입니다.
:::

:::counterexample[처음 분포가 w 가 아닌 연쇄를 거꾸로 읽으면]
(5)는 처음 분포가 $w$일 때만 말합니다.
$$
P = \begin{pmatrix} \tfrac{1}{3} & \tfrac{2}{3} \\ \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}
$$
은 성분이 모두 양수이므로 정칙 연쇄, 따라서 에르고딕 연쇄이고, $w = \left(\tfrac{3}{7}, \tfrac{4}{7}\right)$입니다($wP = \left(\tfrac{1}{7} + \tfrac{2}{7}, \tfrac{2}{7} + \tfrac{2}{7}\right) = w$). $\tilde{p}_{2,1} = \dfrac{w_1 p_{1,2}}{w_2} = \dfrac{\tfrac{3}{7} \cdot \tfrac{2}{3}}{\tfrac{4}{7}} = \tfrac{1}{2}$입니다.

이제 처음 분포가 $u = (1, 0)$, 곧 상태 $1$에 몰린 확률벡터인 마르코프 연쇄 $X_0, X_1, X_2$를 봅시다. [[n-step-transition-probabilities|n 단계 전이확률]]의 (4)와 (1)에 의해 $P_m(X_{k-1} = 1, X_k = 2) = (uP^{k-1})_1 \, p_{1,2}$이고 $P_m(X_k = 2) = (uP^k)_2$입니다. $uP = \left(\tfrac{1}{3}, \tfrac{2}{3}\right)$, $uP^2 = \left(\tfrac{4}{9}, \tfrac{5}{9}\right)$이므로
$$
\begin{aligned}
&P_m(X_0 = 1 \mid X_1 = 2) = \frac{1 \cdot \tfrac{2}{3}}{\tfrac{2}{3}} = 1, \\
&P_m(X_1 = 1 \mid X_2 = 2) = \frac{\tfrac{1}{3} \cdot \tfrac{2}{3}}{\tfrac{5}{9}} = \frac{2}{5}
\end{aligned}
$$
입니다. 둘 다 $\tilde{p}_{2,1} = \tfrac{1}{2}$이 아니고, 시각에 따라 값이 다릅니다. 처음 분포가 $w$이면 (5)의 (ii)에 의해 두 값이 모두 $\tfrac{1}{2}$입니다.
:::

## 확인 질문

:::check[r = 1 이면 시간을 뒤집은 연쇄는 무엇인가?]
[[stochastic-matrix|확률벡터와 전이행렬]]의 (6)에 의해 $r = 1$이면 전이행렬은 $I_1$뿐이고 확률벡터도 $I_1$뿐입니다. $I_1$에서 상태 $1$에서 $1$로 갈 수 있으므로 $P = I_1$은 에르고딕 연쇄이고 $w = I_1$, 곧 $w_1 = 1$입니다. $\tilde{p}_{1,1} = \dfrac{1 \cdot 1}{1} = 1$이므로 $\widetilde{P} = I_1 = P$입니다.
:::

:::check[상태 i 에서 n 단계 뒤 다시 i 에 있을 확률은 시간을 뒤집으면 달라지는가?]
달라지지 않습니다. (2)에 의해 $(\widetilde{P}^n)_{i,i} = (P^n)_{i,i}$입니다. 위 예시의 $A$에서 $(A^3)_{1,1}$은 $1 \to 2 \to 3 \to 1$의 곱 $1 \cdot 1 \cdot \tfrac{1}{2} = \tfrac{1}{2}$이고, $(\widetilde{A}^3)_{1,1}$은 그 길을 거꾸로 읽은 $1 \to 3 \to 2 \to 1$의 곱 $1 \cdot 1 \cdot \tfrac{1}{2} = \tfrac{1}{2}$입니다. 다른 성분은 달라질 수 있습니다. 예시에서 $(A^2)_{1,2} = 0$이지만 $(\widetilde{A}^2)_{1,2} = 1$입니다.
:::

:::check[세 상태를 차례로 도는 연쇄를 거꾸로 보면 어느 방향으로 도는가?]
[[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 반례 '세 상태를 차례로 도는 연쇄'의 $Y$는 $y_{1,2} = y_{2,3} = y_{3,1} = 1$인 에르고딕 연쇄입니다. 각 열에도 $1$이 하나씩 있으므로 이중확률행렬이고, (6)에 의해 $\widetilde{Y} = Y^T$, 곧 $\tilde{y}_{2,1} = \tilde{y}_{3,2} = \tilde{y}_{1,3} = 1$입니다. $1 \to 2 \to 3 \to 1$로 돌던 것이 거꾸로 보면 $1 \to 3 \to 2 \to 1$로 돕니다.
:::
