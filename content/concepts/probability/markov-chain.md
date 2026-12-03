---
title: 마르코프 연쇄
title_en: Markov Chain
aliases: [마르코프 체인, 처음 분포, 경로 함수, 모든 시각의 마르코프 연쇄, Markov chain, initial distribution, transition probabilities]
kind: definition
field: probability
msc: ["60J10"]
level: undergrad
summary: 이산 확률공간 위의 함수 X_0, …, X_N 이 처음 분포 u 와 전이행렬 P 의 마르코프 연쇄라는 것을 상태의 열이 일어날 확률이 u 의 성분과 전이확률의 곱이라는 것으로 정의하고, 연쇄에 대한 확률이 경로 공간에서 계산된다는 것, 앞 시각들도 연쇄를 이룬다는 것, 조건부 확률로 쓴 동치인 꼴, 경로 공간의 좌표가 연쇄라는 것을 증명한다.
requires: [set, function, adding-or-removing-an-element, mathematical-induction, real-number-arithmetic, order-properties-of-reals, stochastic-matrix, matrix-power-as-path-sum, path-space-of-a-transition-matrix, discrete-probability-space, properties-of-probability, conditional-probability, random-variable-and-its-distribution, uniform-distribution]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.1절 Introduction, 소절 Specifying a Markov Chain (p.405–406), Theorem 11.2 앞 문단 (p.407); 11.1절 연습문제 19 (p.415)
    checked: original
    note: "출처 소절 Specifying a Markov Chain(p.405–406)은 마르코프 연쇄를 상태의 집합 {s_1, …, s_r} 위에서 한 단계마다 s_i 에서 s_j 로 확률 p_ij 로 옮겨 가는 과정으로 말로 설명하고 'this probability does not depend upon which states the chain was in before the current state' 라고 적으며, 시작 상태를 'An initial probability distribution, defined on S' 로 정한다고 한다. 확률공간과 확률변수로는 정의하지 않는다. 이 항목은 연쇄를 이산 확률공간 위의 함수의 열로 두고, 시각 0, …, N 의 상태의 열마다 그 확률이 처음 분포의 성분과 전이확률의 곱이라는 것으로 정의한다. 출처의 말인 '앞의 상태에 기대지 않는다' 는 (2)의 조건부 꼴에 해당하고, 조건이 되는 사건의 확률이 0 이면 조건부 확률이 정해지지 않으므로 곱의 꼴을 정의로 두었다. 처음 분포를 확률벡터로 주는 것은 Theorem 11.2 앞 문단(p.407)을 따른 것이다. 반례 '동전 하나를 골라 계속 던지는 과정' 은 출처 11.1절 연습문제 19(p.415)의 과정(공정한 동전과 양면이 앞면인 동전 가운데 하나를 1/2 씩의 확률로 골라 계속 던진다)을 세 번 던지는 것으로 줄인 것이고, 연습문제 19 의 (a)와 (c)가 묻는 두 조건부 확률을 계산해 (d)가 묻는 '마르코프 연쇄인가' 에 답한 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 note 의 '11장은 표본공간을 따로 세우지 않는다'를 Grinstead 11장(pp.405–470)에서 다시 찾아 표본 확인했다."
added: 2026-12-03
---

:::statement
이산 확률공간, 사건, 확률 질량 함수는 [[discrete-probability-space|이산 확률공간]]의 것이고, 조건부 확률은 [[conditional-probability|조건부 확률]]의 것이며, 함수가 정하는 사건 $\{X \in B\}$, $\{X = x\}$와 분포를 따른다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 전이행렬, 확률벡터, 상태, 줄여 쓴 성분 $u_j$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, $\{0, \dots, n\}$, $\Omega_n$, 경로를 따른 곱 $\theta_P$는 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 것이며, $n$단계 경로 공간 $(\Omega_n, m_{u,n})$과 그 확률 $P_{u,n}$, 제한 $\omega|_{\{0, \dots, k\}}$는 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 것이다.

아래에서 $(\Omega, m)$은 이산 확률공간이고, 이 강의에서는 그 확률을 전이행렬 $P$와 구별하여 $P_m$으로 쓰며, 조건부 확률도 $P_m(E \mid F)$로 쓴다. $\Omega$의 원소는 $\xi$로 쓴다. $r$은 자연수, $N$은 $0$ 이상인 정수이고, $0 \le t \le N$인 정수 $t$마다 함수 $X_t : \Omega \to \{1, \dots, r\}$가 정해져 있다.

**경로 함수와 사건의 기호.** $\xi \in \Omega$마다 $t \in \{0, \dots, N\}$에서의 값이 $X_t(\xi)$인 $N$단계 경로를 $\hat{X}(\xi)$로 쓰고, 함수 $\hat{X} : \Omega \to \Omega_N$을 $X_0, \dots, X_N$의 **경로 함수**라 한다. $P_m$의 괄호 안에 조건을 쉼표로 늘어놓은 것은 그 조건들이 정하는 사건들의 교집합의 확률이다. 예를 들어 $0 \le k \le N$이고 $\alpha \in \Omega_k$이면 $P_m(X_0 = \alpha(0), \dots, X_k = \alpha(k))$는 사건
$$
\begin{aligned}
&\{\xi \in \Omega : 0 \le t \le k \text{인 모든 정수 } t \\
&\qquad \text{에서 } X_t(\xi) = \alpha(t)\} \\
&\quad = \{\xi \in \Omega : \hat{X}(\xi)|_{\{0, \dots, k\}} = \alpha\}
\end{aligned}
$$
의 확률이다. 조건부 확률의 조건에도 같은 꼴을 쓴다.

**마르코프 연쇄.** $u$를 $1 \times r$ 확률벡터, $P$를 $r \times r$ 전이행렬이라 하자. 모든 $\omega \in \Omega_N$에서
$$
\begin{aligned}
&P_m(X_0 = \omega(0), \dots, X_N = \omega(N)) \\
&\quad = u_{\omega(0)} \, p_{\omega(0), \omega(1)} \cdots p_{\omega(N-1), \omega(N)}
\end{aligned}
$$
일 때, 곧 모든 $\omega \in \Omega_N$에서 $P_m(\hat{X} = \omega) = m_{u,N}(\omega)$일 때, $X_0, \dots, X_N$을 **처음 분포**(initial distribution) $u$, **전이행렬** $P$의 **마르코프 연쇄**(Markov chain)라 한다. $X_t$를 시각 $t$의 상태라 하고, $p_{i,j}$를 **전이확률**(transition probability)이라 한다.

**모든 시각의 마르코프 연쇄.** $\mathbb{Z}_{\ge 0} = \{t \in \mathbb{Z} : 0 \le t\}$로 쓰자. 함수 $X : \mathbb{Z}_{\ge 0} \times \Omega \to \{1, \dots, r\}$가 주어지고 $X_t(\xi) = X(t, \xi)$로 쓸 때, $0$ 이상인 모든 정수 $N$에서 $X_0, \dots, X_N$이 처음 분포 $u$, 전이행렬 $P$의 마르코프 연쇄이면 $X$를 처음 분포 $u$, 전이행렬 $P$의 **모든 시각의 마르코프 연쇄**라 한다.

다음이 성립한다. (1)에서는 $X_0, \dots, X_N$이 처음 분포 $u$, 전이행렬 $P$의 마르코프 연쇄라 한다.

1. (경로 공간에서 계산하기)
   - (i) 모든 $B \subseteq \Omega_N$에서 $P_m(\hat{X} \in B) = P_{u,N}(B)$이다.
   - (ii) $0 \le k \le N$인 정수 $k$와 $\alpha \in \Omega_k$에서
     $$
     \begin{aligned}
     &P_m(X_0 = \alpha(0), \\
     &\qquad \dots, X_k = \alpha(k)) \\
     &\quad = m_{u,k}(\alpha)
     \end{aligned}
     $$
     이다. 따라서 $X_0, \dots, X_k$도 처음 분포 $u$, 전이행렬 $P$의 마르코프 연쇄이고, 모든 상태 $a$에서 $P_m(X_0 = a) = u_a$이다.
2. (조건부 꼴) 마르코프 연쇄라고 가정하지 않은 함수 $X_0, \dots, X_N$이 처음 분포 $u$, 전이행렬 $P$의 마르코프 연쇄인 것은 정확히 다음 둘이 성립할 때이다.
   - (i) 모든 상태 $a$에서 $P_m(X_0 = a) = u_a$이다.
   - (ii) $0 \le k \le N - 1$인 정수 $k$와 $\alpha \in \Omega_k$가 $P_m(X_0 = \alpha(0), \dots, X_k = \alpha(k)) > 0$을 만족하면, 모든 상태 $b$에서
     $$
     \begin{aligned}
     &P_m(X_{k+1} = b \mid X_0 = \alpha(0), \\
     &\qquad\qquad \dots, X_k = \alpha(k)) \\
     &\quad = p_{\alpha(k), b}
     \end{aligned}
     $$
     이다.
3. (경로 공간의 좌표) $u$가 확률벡터이고 $P$가 전이행렬이면, 경로 공간 $(\Omega_N, m_{u,N})$ 위에서 $X_t(\omega) = \omega(t)$로 정한 함수 $X_0, \dots, X_N$은 처음 분포 $u$, 전이행렬 $P$의 마르코프 연쇄이고, 그 경로 함수 $\hat{X}$는 $\Omega_N$ 위의 항등함수이다.
:::

:::english
Discrete probability spaces, events, mass functions, conditional probabilities, the events $\{X \in B\}$, $\{X = x\}$ and following a distribution are as in the discrete probability course. Transition matrices, probability vectors, states and the abbreviated entries $u_j$ are as in the entry on probability vectors and transition matrices; $\{0, \dots, n\}$, $\Omega_n$ and the product $\theta_P$ along a path are as in the entry on matrix powers as sums over paths; the $n$-step path space $(\Omega_n, m_{u,n})$, its probability $P_{u,n}$ and the restriction $\omega|_{\{0, \dots, k\}}$ are as in the entry on the path space.

Below, $(\Omega, m)$ is a discrete probability space; in this course its probability is written $P_m$, to distinguish it from a transition matrix $P$, and conditional probabilities are written $P_m(E \mid F)$. Elements of $\Omega$ are written $\xi$. $r$ is a natural number, $N$ is a nonnegative integer, and for each integer $t$ with $0 \le t \le N$ a function $X_t : \Omega \to \{1, \dots, r\}$ is given.

**Path function and notation for events.** For $\xi \in \Omega$, the $N$-step path whose value at $t \in \{0, \dots, N\}$ is $X_t(\xi)$ is written $\hat{X}(\xi)$, and the function $\hat{X} : \Omega \to \Omega_N$ is called the **path function** of $X_0, \dots, X_N$. A list of conditions separated by commas inside $P_m$ denotes the probability of the intersection of the events they define. For example, if $0 \le k \le N$ and $\alpha \in \Omega_k$, then $P_m(X_0 = \alpha(0), \dots, X_k = \alpha(k))$ is the probability of the event
$$
\begin{aligned}
&\{\xi \in \Omega : X_t(\xi) = \alpha(t) \text{ for every} \\
&\qquad \text{integer } t \text{ with } 0 \le t \le k\} \\
&\quad = \{\xi \in \Omega : \hat{X}(\xi)|_{\{0, \dots, k\}} = \alpha\}.
\end{aligned}
$$
The same notation is used for the conditions of conditional probabilities.

**Markov chain.** Let $u$ be a $1 \times r$ probability vector and $P$ an $r \times r$ transition matrix. If for every $\omega \in \Omega_N$
$$
\begin{aligned}
&P_m(X_0 = \omega(0), \dots, X_N = \omega(N)) \\
&\quad = u_{\omega(0)} \, p_{\omega(0), \omega(1)} \cdots p_{\omega(N-1), \omega(N)},
\end{aligned}
$$
that is, if $P_m(\hat{X} = \omega) = m_{u,N}(\omega)$ for every $\omega \in \Omega_N$, then $X_0, \dots, X_N$ is called a **Markov chain** with **initial distribution** $u$ and **transition matrix** $P$. $X_t$ is called the state at time $t$, and the $p_{i,j}$ are called **transition probabilities**.

**Markov chain for all times.** Write $\mathbb{Z}_{\ge 0} = \{t \in \mathbb{Z} : 0 \le t\}$. Given a function $X : \mathbb{Z}_{\ge 0} \times \Omega \to \{1, \dots, r\}$ and writing $X_t(\xi) = X(t, \xi)$, if $X_0, \dots, X_N$ is a Markov chain with initial distribution $u$ and transition matrix $P$ for every integer $N \ge 0$, then $X$ is called a **Markov chain for all times** with initial distribution $u$ and transition matrix $P$.

The following hold. In (1), $X_0, \dots, X_N$ is a Markov chain with initial distribution $u$ and transition matrix $P$.

1. (Computing in the path space)
   - (i) For every $B \subseteq \Omega_N$, $P_m(\hat{X} \in B) = P_{u,N}(B)$.
   - (ii) For every integer $k$ with $0 \le k \le N$ and every $\alpha \in \Omega_k$,
     $$
     \begin{aligned}
     &P_m(X_0 = \alpha(0), \\
     &\qquad \dots, X_k = \alpha(k)) \\
     &\quad = m_{u,k}(\alpha).
     \end{aligned}
     $$
     Hence $X_0, \dots, X_k$ is also a Markov chain with initial distribution $u$ and transition matrix $P$, and $P_m(X_0 = a) = u_a$ for every state $a$.
2. (Conditional form) Functions $X_0, \dots, X_N$, not assumed to be a Markov chain, form a Markov chain with initial distribution $u$ and transition matrix $P$ exactly when the following two conditions hold.
   - (i) $P_m(X_0 = a) = u_a$ for every state $a$.
   - (ii) Whenever an integer $k$ with $0 \le k \le N - 1$ and $\alpha \in \Omega_k$ satisfy $P_m(X_0 = \alpha(0), \dots, X_k = \alpha(k)) > 0$, for every state $b$
     $$
     \begin{aligned}
     &P_m(X_{k+1} = b \mid X_0 = \alpha(0), \\
     &\qquad\qquad \dots, X_k = \alpha(k)) \\
     &\quad = p_{\alpha(k), b}.
     \end{aligned}
     $$
3. (Coordinates of the path space) If $u$ is a probability vector and $P$ a transition matrix, then on the path space $(\Omega_N, m_{u,N})$ the functions $X_t(\omega) = \omega(t)$ form a Markov chain with initial distribution $u$ and transition matrix $P$, and its path function $\hat{X}$ is the identity function of $\Omega_N$.
:::

## 직관

출처는 마르코프 연쇄를 "지금 상태에서 다음 상태로 가는 확률이 그 전의 상태들에 기대지 않는 과정"이라고 말로 설명합니다. 이 항목은 그 말을 확률공간 위의 함수로 옮깁니다. 시각 $0$부터 $N$까지의 상태를 적은 열이 $\omega$일 확률이, 처음 상태의 확률 $u_{\omega(0)}$에 단계마다의 전이확률을 곱한 값이 되는 것을 정의로 삼습니다. 그러면 연쇄에 대한 모든 확률은 경로가 어떤 집합에 드는지의 확률이 되고, 그것은 경로 공간에서의 확률과 같습니다((1)의 (i)). 연쇄가 놓인 공간 $(\Omega, m)$이 무엇이든 연쇄에 대한 계산은 경로 공간에서 하면 됩니다.

출처의 말에 더 가까운 꼴은 조건부 확률로 쓴 (2)입니다. 지금까지의 상태가 $\alpha(0), \dots, \alpha(k)$였다는 조건 아래 다음 상태가 $b$일 확률이, 지금 상태 $\alpha(k)$만으로 정해지는 $p_{\alpha(k), b}$라는 것입니다. 그러나 조건이 되는 사건의 확률이 $0$이면 조건부 확률이 정해지지 않으므로, 곱의 꼴을 정의로 두고 조건부 꼴은 확률이 양수인 역사에 대해서만 말합니다. 확률이 $0$인 역사에 대해서는 정의가 전이확률에 아무것도 요구하지 않으므로, 연쇄가 한 번도 가지 않는 상태의 행은 연쇄로부터 정해지지 않을 수 있습니다(확인 질문).

정의는 마지막 시각 $N$까지의 열만 요구하지만 앞 시각들의 확률은 거기서 따라 나옵니다((1)의 (ii)). 뒤에 이어지는 상태들의 확률을 모두 더하면 행의 합이 $1$이어서 사라지기 때문입니다. 마르코프 연쇄가 있는지는 경로 공간의 좌표가 답합니다((3)). 시각이 끝없이 이어지는 연쇄는 이 항목에서 정의만 해 둡니다. 시각이 유한한 연쇄는 경로 공간이 늘 실어 주지만, 모든 시각의 연쇄가 있는지는 경로 공간의 좌표만으로는 답할 수 없습니다. 경로 공간마다 마지막 시각이 있기 때문입니다.

## 증명

:::idea
정의는 경로 함수 $\hat{X}$가 경로 공간 $(\Omega_N, m_{u,N})$을 따른다는 말이다. (1)은 분포를 따르는 함수의 확률 공식과 경로 공간의 주변 일치에서, (2)는 조건부 확률의 정의와 시각에 대한 귀납법에서 나온다.
:::

:::proof
$0 \le k \le N$이고 $\alpha \in \Omega_k$이면 사건 $\{\xi \in \Omega : \hat{X}(\xi)|_{\{0, \dots, k\}} = \alpha\}$를 $H(\alpha)$로 쓴다. 그 확률은 $P_m(X_0 = \alpha(0), \dots, X_k = \alpha(k))$이다. $k = N$이면 $H(\alpha) = \{\hat{X} = \alpha\}$이다. 두 함수가 같은 것은 모든 점에서 값이 같을 때이기 때문이다.

**정의를 다시 읽기.** $\Omega_N$은 유한집합이고 $(\Omega_N, m_{u,N})$은 이산 확률공간이다([[path-space-of-a-transition-matrix|경로 공간]]의 (1)의 (ii)). 위의 관찰에 의해 정의의 조건은 모든 $\omega \in \Omega_N$에서 $P_m(\hat{X} = \omega) = m_{u,N}(\omega)$라는 것이고, 이것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 뜻으로 $\hat{X}$가 $(\Omega_N, m_{u,N})$을 따른다는 것이다($S = T = \Omega_N$).

**(1)의 증명.** (i) 확률변수와 그 분포의 (3)의 (ii)에 의해 $P_m(\hat{X} \in B) = \sum_{\omega \in B} m_{u,N}(\omega)$이고, 이것은 [[discrete-probability-space|이산 확률공간]]의 확률의 정의에 의해 $P_{u,N}(B)$이다.

(ii) $B = \{\omega \in \Omega_N : \omega|_{\{0, \dots, k\}} = \alpha\}$로 두면 $H(\alpha) = \{\hat{X} \in B\}$이다. (i)과 경로 공간의 (3)의 (i)에 의해 $P_m(H(\alpha)) = P_{u,N}(B) = m_{u,k}(\alpha)$이다. 이것은 $X_0, \dots, X_k$에 대한 정의의 조건이다($X_0, \dots, X_k$의 경로 함수의 값은 $\hat{X}(\xi)|_{\{0, \dots, k\}}$이다). $k = 0$이고 $\alpha(0) = a$이면 경로 공간의 (1)의 (iii)에 의해 $m_{u,0}(\alpha) = u_a$이다.

**(2)의 증명.** 앞의 방향: $X_0, \dots, X_N$이 마르코프 연쇄라 하자. (i)은 (1)의 (ii)이다. (ii) $0 \le k \le N - 1$이고 $P_m(H(\alpha)) > 0$이라 하자. $\alpha$ 뒤에 시각 $k + 1$의 값 $b$를 붙인 $(k + 1)$단계 경로를 $\eta$라 하면 $H(\eta) = H(\alpha) \cap \{X_{k+1} = b\}$이다. (1)의 (ii)와 [[matrix-power-as-path-sum|경로의 합]]의 (2)에 의해
$$
\begin{aligned}
P_m(H(\eta)) &= m_{u,k+1}(\eta) \\
&= m_{u,k}(\alpha) \, p_{\alpha(k), b} \\
&= P_m(H(\alpha)) \, p_{\alpha(k), b}
\end{aligned}
$$
이다($m_{u,k+1}(\eta) = u_{\eta(0)} \theta_P(\eta)$이고 $\eta|_{\{0, \dots, k\}} = \alpha$이다). 양변을 $P_m(H(\alpha)) > 0$으로 나누면 [[conditional-probability|조건부 확률]]의 정의에 의해 (ii)를 얻는다.

뒤의 방향: (i), (ii)가 성립한다고 하자. $0 \le k \le N$인 정수 $k$에 대하여 "모든 $\alpha \in \Omega_k$에서 $P_m(H(\alpha)) = m_{u,k}(\alpha)$이다"를 $k$에 관한 [[mathematical-induction|귀납법]]으로 보인다. $k = N$일 때가 정의의 조건이다. $k = 0$이면 $H(\alpha) = \{X_0 = \alpha(0)\}$이고 (i)과 경로 공간의 (1)의 (iii)에 의해 $P_m(H(\alpha)) = u_{\alpha(0)} = m_{u,0}(\alpha)$이다. $k < N$에서 성립한다고 하고 $\eta \in \Omega_{k+1}$, $\alpha = \eta|_{\{0, \dots, k\}}$, $b = \eta(k + 1)$이라 하자. 경로의 합의 (2)에 의해 $m_{u,k+1}(\eta) = m_{u,k}(\alpha) \, p_{\alpha(k), b}$이고, $H(\eta) = H(\alpha) \cap \{X_{k+1} = b\}$이다.
- $P_m(H(\alpha)) > 0$이면 (ii)와 조건부 확률의 정의에 의해 $P_m(H(\eta)) = P_m(H(\alpha)) \, p_{\alpha(k), b}$이고, 귀납 가정에 의해 이것은 $m_{u,k}(\alpha) \, p_{\alpha(k), b} = m_{u,k+1}(\eta)$이다.
- $P_m(H(\alpha)) = 0$이면 $H(\eta) \subseteq H(\alpha)$이므로 [[properties-of-probability|확률의 성질]]의 (1)과 이산 확률공간의 (1)에 의해 $0 \le P_m(H(\eta)) \le 0$, 곧 $P_m(H(\eta)) = 0$이다. 귀납 가정에 의해 $m_{u,k}(\alpha) = 0$이므로 $m_{u,k+1}(\eta) = 0 \cdot p_{\alpha(k), b} = 0$이다.

어느 경우에나 $P_m(H(\eta)) = m_{u,k+1}(\eta)$이다.

**(3)의 증명.** $\omega \in \Omega_N$이면 $\hat{X}(\omega)$는 $t$에서의 값이 $\omega(t)$인 경로이므로 $\omega$ 자신이다. 따라서 $\{\hat{X} = \omega\} = \{\omega\}$이고 이산 확률공간의 (1)에 의해 $P_{u,N}(\{\omega\}) = m_{u,N}(\omega)$이다.
:::

## 예시와 반례

:::example[네 원소 균등 공간 위의 두 시각 연쇄]
$\Omega = \{1, 2, 3, 4\}$ 위의 균등 확률공간([[uniform-distribution|균등 분포]])에서 $X_0(\xi)$는 $\xi \le 2$이면 $1$, 아니면 $2$로, $X_1(\xi)$는 $\xi$가 홀수이면 $1$, 짝수이면 $2$로 정합니다. 네 가지 열 $(X_0, X_1) = (1, 1), (1, 2), (2, 1), (2, 2)$는 각각 $\xi = 1, 2, 3, 4$ 하나에서만 일어나므로 확률이 모두 $\tfrac{1}{4}$입니다. 이것은 $u = \bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr)$이고 $P$의 네 성분이 모두 $\tfrac{1}{2}$일 때의 $u_a p_{a,b} = \tfrac{1}{2} \cdot \tfrac{1}{2}$과 같으므로, $X_0, X_1$은 처음 분포 $u$, 전이행렬 $P$의 마르코프 연쇄입니다($N = 1$). 연쇄가 놓인 공간은 경로 공간이 아니어도 됩니다.
:::

:::counterexample[동전 하나를 골라 계속 던지는 과정]
공정한 동전과 양면이 모두 앞면인 동전 가운데 하나를 확률 $\tfrac{1}{2}$씩으로 골라, 그 동전만 세 번 던진다고 합시다. 앞면을 상태 $1$, 뒷면을 상태 $2$로 하여 $\Omega = \{1, 2\} \times \Omega_2$($r = 2$)로 두고, 첫 성분 $1$은 공정한 동전, $2$는 양면 동전을 고른 것으로 합니다. $m(1, \omega) = \tfrac{1}{16}$, $m(2, \omega)$는 $\omega$가 늘 $1$이면 $\tfrac{1}{2}$이고 아니면 $0$으로 두면 합이 $\tfrac{8}{16} + \tfrac{1}{2} = 1$이고, $X_t(c, \omega) = \omega(t)$입니다. 그러면
$$
\begin{aligned}
&P_m(X_0 = 1) = \tfrac{4}{16} + \tfrac{1}{2} = \tfrac{3}{4}, \\
&P_m(X_0 = 1, X_1 = 1) = \tfrac{2}{16} + \tfrac{1}{2} = \tfrac{5}{8}, \\
&P_m(X_0 = 1, X_1 = 1, X_2 = 1) \\
&\quad = \tfrac{1}{16} + \tfrac{1}{2} = \tfrac{9}{16}
\end{aligned}
$$
이므로 $P_m(X_1 = 1 \mid X_0 = 1) = \tfrac{5}{6}$이고 $P_m(X_2 = 1 \mid X_0 = 1, X_1 = 1) = \tfrac{9}{10}$입니다. 마르코프 연쇄라면 (2)의 (ii)에 의해 두 값이 모두 $p_{1,1}$이어야 하므로, 이 $X_0, X_1, X_2$는 어떤 처음 분포와 전이행렬로도 마르코프 연쇄가 아닙니다. 앞면이 이어질수록 양면 동전일 가능성이 커져서, 다음 결과가 지금 상태만이 아니라 그 전의 결과에도 기댑니다.
:::

## 확인 질문

:::check[연쇄가 전이행렬을 하나로 정하는가?]
처음 분포는 정합니다((1)의 (ii)의 $P_m(X_0 = a) = u_a$). 그러나 전이행렬은 정하지 않을 수 있습니다. $r = 2$, $u = (1, 0)$이고 $X_t$가 모든 시각에 상태 $1$인 함수라 합시다(아무 이산 확률공간 위에서). 첫 행이 $(1, 0)$인 전이행렬 $P$이면 둘째 행이 무엇이든 $u_{\omega(0)} \theta_P(\omega)$는 $\omega$가 늘 $1$일 때 $1$, 아니면 $0$이어서 정의의 조건을 만족합니다. 연쇄가 한 번도 가지 않는 상태 $2$의 행은 아무 확률에도 나타나지 않습니다.
:::

:::check[N = 0 이면 마르코프 연쇄는 무엇인가?]
$\Omega_0$의 경로는 상태 하나로 정해지고 정의의 조건은 $P_m(X_0 = a) = u_a$뿐입니다. 곧 $X_0$이 상태 위의 분포 $u$를 갖는 것이고, 전이행렬은 아무것이어도 됩니다.
:::
