---
title: 모든 시각의 연쇄를 실을 이산 공간이 없는 예
title_en: A Chain That No Discrete Space Carries for All Times
aliases: [독립 시행인 마르코프 연쇄, 모든 행이 같은 전이행렬의 연쇄, 모든 시각의 마르코프 연쇄가 없는 예, independent trials as a Markov chain, no Markov chain for all times]
kind: theorem
field: probability
msc: ["60J10", "60A05"]
level: undergrad
summary: 모든 행이 확률벡터 v 인 전이행렬과 처음 분포 v 의 마르코프 연쇄는 시각마다 분포가 v 이고 서로 독립이다. 그래서 v 의 양수 성분이 둘 이상이면 어떤 이산 확률공간 위에도 이 처음 분포와 전이행렬의 모든 시각의 마르코프 연쇄는 없다. v 의 양수 성분이 하나이거나 전이행렬이 단위행렬이면 모든 시각의 연쇄가 있다.
requires: [function, cartesian-product, finite-set, countably-infinite-set, real-number-arithmetic, order-properties-of-reals, finite-product-of-reals, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, power-of-linear-map, stochastic-matrix, examples-of-transition-matrices, matrix-power-as-path-sum, path-space-of-a-transition-matrix, markov-chain, n-step-transition-probabilities, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, independent-random-variables, no-infinite-independent-family-on-discrete-space]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.1절 Introduction, 소절 Examples 의 Example 11.5 (p.409–410), 11.1절 연습문제 3 (p.414), 연습문제 7 (p.414); 11.3절 연습문제 14 (p.444)
    checked: original
    note: "출처 Example 11.5(p.409–410)는 세 마리 말의 경주에서 한 말이 확률 1/2, 1/4, 1/4 로 1등, 2등, 3등을 하고 'independent of the outcome of any previous race' 인 과정을 'We have an independent trials process, but it can also be considered from the point of view of Markov chain theory' 라 하고, 모든 행이 (.5, .25, .25) 인 전이행렬을 적는다. (1)은 이 말을 거꾸로, 모든 행이 v 인 전이행렬과 처음 분포 v 의 마르코프 연쇄가 서로 독립이고 같은 분포를 갖는 함수의 열이라는 것으로 진술한 것이다. 출처는 연쇄를 시각의 끝 없이 이어지는 과정으로 말하고 그것이 놓인 확률공간을 세우지 않는다. (2)는 이 사이트의 이산 확률공간 위에서는 그런 과정을 모든 시각에 걸쳐 실을 수 없다는 것이다. 11.1절 연습문제 3(p.414)은 Example 11.5 의 P, P², P³ 와 Pⁿ 을 묻는다. 연습문제 7(p.414)은 전이행렬 I_2 와 행이 (0, 1), (1, 0) 인 전이행렬의 거듭제곱을 묻는다. (3)의 (ii)의 전이행렬(r = 2 인 경우)과 반례 '상태가 번갈아 바뀌는 연쇄' 의 전이행렬은 이 둘이다. 11.3절 연습문제 14(p.444)는 'Consider an independent trials process to be a Markov chain whose states are the possible outcomes of the individual trials' 라 하고 그 고정 확률벡터와 정칙 여부를 묻으며 Example 11.5 로 보이라고 한다. 독립 시행을 모든 행이 같은 전이행렬의 연쇄로 보는 (1)과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예의 수치(오즈의 uP = (5/12, 1/6, 5/12), 맑은 날을 피하는 27/64, 하버드 손자의 7/10)를 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
이산 확률공간, 확률 $P_m$, 마르코프 연쇄, 처음 분포, 경로 함수 $\hat{X}$, 모든 시각의 마르코프 연쇄, $\mathbb{Z}_{\ge 0}$, 쉼표로 늘어놓은 조건의 기호는 [[markov-chain|마르코프 연쇄]]의 것이고, 확률변수, $\{X = x\}$, 같은 분포를 갖는다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이며, 함수의 열이 서로 독립이라는 것은 [[independent-random-variables|독립인 확률변수]]의 것이다. 전이행렬, 확률벡터, 줄여 쓴 성분 $v_j$, 모든 성분이 $1$인 $r \times 1$ 행렬 $c_r$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, $\Omega_N$과 경로 공간의 질량 $m_{v,N}$, $i$에 몰린 확률벡터는 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 것이다. 길이 $n$인 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다.

아래에서 $r$은 자연수, $v$는 $1 \times r$ 확률벡터이고, $P = c_r v$는 모든 행이 $v$인 $r \times r$ 행렬, 곧 모든 상태 $k$, $j$에서 $p_{k,j} = v_j$인 행렬이다. [[examples-of-transition-matrices|전이행렬의 예]]의 (3)의 (i)에 의해 $P$는 전이행렬이다.

다음이 성립한다.

1. (시각이 유한한 연쇄는 독립 시행이다)
   - (i) $N$이 $0$ 이상인 정수이고 $\omega \in \Omega_N$이면 $m_{v,N}(\omega)$는 $k$번째 항이 $v_{\omega(k-1)}$인 길이 $N + 1$인 실수의 열의 곱 $v_{\omega(0)} v_{\omega(1)} \cdots v_{\omega(N)}$이다.
   - (ii) $X_0, \dots, X_N$이 이산 확률공간 $(\Omega, m)$ 위의 처음 분포 $v$, 전이행렬 $P$의 마르코프 연쇄이고 $1 \le k \le N + 1$인 정수 $k$마다 $Z_k = X_{k-1}$을 실숫값 함수로 보면, $Z_1, \dots, Z_{N+1}$은 서로 독립이다. 또 $0 \le t \le N$인 모든 정수 $t$와 모든 상태 $j$에서 $P_m(X_t = j) = v_j$이고, 따라서 $Z_1, \dots, Z_{N+1}$은 모두 같은 분포를 갖는다.
2. (모든 시각의 연쇄는 없다) $v$의 성분 가운데 양수가 둘 이상이면, 이산 확률공간 $(\Omega, m)$과 함수 $X : \mathbb{Z}_{\ge 0} \times \Omega \to \{1, \dots, r\}$로서 $X$가 처음 분포 $v$, 전이행렬 $P$의 모든 시각의 마르코프 연쇄인 것은 없다.
3. (모든 시각의 연쇄가 있는 경우)
   - (i) $v$의 성분 가운데 양수가 하나뿐이면, 그 성분의 번호를 $i$라 할 때 $v$는 $i$에 몰린 확률벡터이고, 아무 이산 확률공간 $(\Omega, m)$ 위에서 모든 $t$, $\xi$에서 $X(t, \xi) = i$인 함수 $X$는 처음 분포 $v$, 전이행렬 $P$의 모든 시각의 마르코프 연쇄이다.
   - (ii) $u$가 아무 $1 \times r$ 확률벡터이면 $\Omega = \{1, \dots, r\}$ 위에서 $m(\xi) = u_\xi$로 둔 $(\Omega, m)$은 이산 확률공간이고, 모든 $t$, $\xi$에서 $X(t, \xi) = \xi$인 함수 $X$는 처음 분포 $u$, 전이행렬 $I_r$의 모든 시각의 마르코프 연쇄이다.
:::

:::english
Discrete probability spaces, the probability $P_m$, Markov chains, initial distributions, the path function $\hat{X}$, Markov chains for all times, $\mathbb{Z}_{\ge 0}$ and the comma notation for conditions are as in the entry on Markov chains; random variables, $\{X = x\}$ and being identically distributed are as in the entry on random variables and their distributions; mutual independence of a sequence of functions is as in the entry on independent random variables. Transition matrices, probability vectors, the abbreviated entries $v_j$ and the $r \times 1$ matrix $c_r$ of ones are as in the entry on probability vectors and transition matrices; $\Omega_N$, the path-space mass $m_{v,N}$ and the probability vector concentrated at $i$ are as in the entry on the path space. The product of a sequence of $n$ reals is as in the entry on finite products of reals.

Below, $r$ is a natural number, $v$ is a $1 \times r$ probability vector, and $P = c_r v$ is the $r \times r$ matrix all of whose rows are $v$, that is, $p_{k,j} = v_j$ for all states $k$, $j$. By (3)(i) of the entry on examples of transition matrices, $P$ is a transition matrix.

The following hold.

1. (A chain with finitely many times is an independent trials process)
   - (i) If $N$ is a nonnegative integer and $\omega \in \Omega_N$, then $m_{v,N}(\omega)$ is the product $v_{\omega(0)} v_{\omega(1)} \cdots v_{\omega(N)}$ of the sequence of length $N + 1$ whose $k$th term is $v_{\omega(k-1)}$.
   - (ii) If $X_0, \dots, X_N$ is a Markov chain on a discrete probability space $(\Omega, m)$ with initial distribution $v$ and transition matrix $P$, and for each integer $k$ with $1 \le k \le N + 1$ we regard $Z_k = X_{k-1}$ as a real-valued function, then $Z_1, \dots, Z_{N+1}$ are mutually independent. Moreover $P_m(X_t = j) = v_j$ for every integer $t$ with $0 \le t \le N$ and every state $j$, so $Z_1, \dots, Z_{N+1}$ are all identically distributed.
2. (No chain for all times) If at least two entries of $v$ are positive, then there is no discrete probability space $(\Omega, m)$ with a function $X : \mathbb{Z}_{\ge 0} \times \Omega \to \{1, \dots, r\}$ that is a Markov chain for all times with initial distribution $v$ and transition matrix $P$.
3. (Cases where a chain for all times exists)
   - (i) If exactly one entry of $v$ is positive, say the $i$th, then $v$ is the probability vector concentrated at $i$, and on any discrete probability space $(\Omega, m)$ the function $X$ with $X(t, \xi) = i$ for all $t$, $\xi$ is a Markov chain for all times with initial distribution $v$ and transition matrix $P$.
   - (ii) If $u$ is any $1 \times r$ probability vector, then $(\Omega, m)$ with $\Omega = \{1, \dots, r\}$ and $m(\xi) = u_\xi$ is a discrete probability space, and the function $X$ with $X(t, \xi) = \xi$ for all $t$, $\xi$ is a Markov chain for all times with initial distribution $u$ and transition matrix $I_r$.
:::

## 직관

모든 행이 같은 전이행렬에서는 다음 상태의 확률이 지금 상태에도 기대지 않습니다. 그래서 처음 분포도 $v$이면 이 연쇄는 같은 실험을 독립으로 되풀이하는 것과 같습니다((1)). 출처도 이런 연쇄를 독립 시행이라고 부릅니다.

그런데 이산 확률 강의에서 본 것처럼, 하나의 이산 확률공간 위에서는 서로 독립이고 같은 분포를 갖는 확률변수의 무한열이 확률 $1$로 한 값만 갖습니다. 이산 확률공간에서는 결과마다 확률이 있고 그 합이 $1$인데, 한 결과의 확률은 그 결과에서의 처음 몇 시행의 값이 일어날 확률 이하이고, 한 번의 시행의 값이 확률 $1$로 정해지지 않으면 그 확률은 시행을 거듭할수록 $0$으로 작아지는 곱이기 때문입니다(예시). 그래서 $v$의 양수 성분이 둘 이상이면 이 연쇄는 모든 시각에 걸쳐 한 이산 확률공간 위에 놓일 수 없습니다((2)).

이것은 모든 행이 같은 전이행렬에 대한 정리입니다. 모든 시각의 연쇄가 놓이는지는 연쇄에 따라 다릅니다. 연쇄가 처음 상태에서 움직이지 않으면(전이행렬 $I_r$) 처음 상태를 고르는 공간 하나로 모든 시각이 실립니다((3)의 (ii)). 처음 상태 뒤의 경로가 처음 상태로 정해지는 연쇄도 그렇습니다(반례). 한편 마지막 시각 $N$이 정해진 연쇄는 어느 처음 분포와 전이행렬에서나 $N$단계 경로 공간 위에 있습니다.

## 증명

:::idea
(1)은 경로 공간의 질량이 성분 $v_{\omega(t)}$들의 곱으로 쓰인다는 것이다. 모든 시각의 연쇄가 있으면 (1)에 의해 서로 독립이고 같은 분포를 갖는 확률변수의 무한열이 생기고, 이산 확률공간 위의 그런 열은 확률 $1$로 상수이다. 그러면 $v$의 한 성분이 $1$이 되어 가정과 어긋난다.
:::

:::proof
**(1)의 (i).** $\omega \in \Omega_N$이고 $1 \le t \le N$이면 $p_{\omega(t-1), \omega(t)} = v_{\omega(t)}$이므로, [[matrix-power-as-path-sum|경로의 합]]의 정의에 의해 $\theta_P(\omega)$는 $t$번째 항이 $v_{\omega(t)}$인 길이 $N$인 열의 곱이다. 길이 $1$인 열 $v_{\omega(0)}$의 곱은 $v_{\omega(0)}$이므로([[finite-product-of-reals|실수의 유한 곱]]의 (1)), 그 (2)(이어 붙이기)에 의해 $m_{v,N}(\omega) = v_{\omega(0)} \, \theta_P(\omega)$는 $k$번째 항이 $v_{\omega(k-1)}$인 길이 $N + 1$인 열의 곱이다.

**(1)의 (ii).** 먼저 $0 \le t \le N$이면 $vP^t = v$이다. $t = 0$이면 $P^0 = I_r$이고 [[matrix-product-properties|행렬의 곱의 성질]]의 (4)에 의해 $vI_r = v$이다. $t \ge 1$이면 전이행렬의 예의 (3)의 (ii)와 (iii)에 의해 $vP^t = vP = v$이다. 따라서 [[n-step-transition-probabilities|n 단계 전이확률]]의 (1)에 의해 $P_m(X_t = j) = (vP^t)_j = v_j$이다. 그러므로 $1 \le k \le N + 1$이고 $x \in \mathbb{R}$이면 $P_m(Z_k = x)$는 $x \in \{1, \dots, r\}$일 때 $v_x$이고, 아닐 때 $\{Z_k = x\} = \emptyset$이므로 $0$이다. 이 값은 $k$에 따라 달라지지 않으므로 $Z_1, \dots, Z_{N+1}$은 모두 같은 분포를 갖는다.

서로 독립임을 보이자. $x_1, \dots, x_{N+1}$이 실수라 하자.
- 모든 $k$에서 $x_k \in \{1, \dots, r\}$이면 $\omega(t) = x_{t+1}$로 $\omega \in \Omega_N$을 두자. 사건 $\{Z_1 = x_1, \dots, Z_{N+1} = x_{N+1}\}$은 $\{\hat{X} = \omega\}$이므로 [[markov-chain|마르코프 연쇄]]의 정의와 (1)의 (i)에 의해 그 확률은 $m_{v,N}(\omega) = v_{x_1} \cdots v_{x_{N+1}}$이다. 앞 문단에 의해 이것은 $k$번째 항이 $P_m(Z_k = x_k)$인 열의 곱이다.
- 어떤 $k$에서 $x_k \notin \{1, \dots, r\}$이면 $\{Z_k = x_k\} = \emptyset$이므로 왼쪽의 사건도 공집합이어서 확률이 $0$이고, 오른쪽의 곱은 $k$번째 항이 $0$이므로 실수의 유한 곱의 (5)에 의해 $0$이다.

어느 경우에나 [[independent-random-variables|독립인 확률변수]]의 정의($W = \mathbb{R}$)의 등식이 성립한다.

**(2)의 증명.** 그런 $(\Omega, m)$과 $X$가 있다고 하자. 자연수 $k$와 $\xi \in \Omega$에서의 값이 $X(k - 1, \xi)$인 함수 $\mathbb{N} \times \Omega \to \mathbb{R}$를 생각하고, 자연수 $k$마다 $Z_k(\xi) = X(k - 1, \xi)$로 확률변수 $Z_k$를 둔다. 자연수 $n$이 주어지면 모든 시각의 마르코프 연쇄의 정의에 의해 $X_0, \dots, X_{n-1}$은 처음 분포 $v$, 전이행렬 $P$의 마르코프 연쇄이므로, (1)의 (ii)($N = n - 1$)에 의해 $Z_1, \dots, Z_n$은 서로 독립이다. 또 자연수 $k$마다 (1)의 (ii)($N = k - 1$)에 의해 $Z_k$와 $Z_1$은 같은 분포를 갖는다. 따라서 [[no-infinite-independent-family-on-discrete-space|이산 확률공간 위의 독립인 사건의 열]]의 (4)(그 항목의 $P$는 여기서 $P_m$)에 의해 어떤 실수 $c$에서 $P_m(Z_1 = c) = 1$이다.

$c \notin \{1, \dots, r\}$이면 $\{Z_1 = c\} = \emptyset$이어서 확률이 $0$이므로 $c$는 상태이다. $v$의 양수 성분이 둘 이상이므로 $v_d > 0$인 상태 $d \ne c$가 있다. 두 사건 $\{Z_1 = c\}$, $\{Z_1 = d\}$는 서로소이고 (1)의 (ii)에 의해 $P_m(Z_1 = d) = v_d$이므로, [[properties-of-probability|확률의 성질]]의 (3)에 의해
$$
\begin{aligned}
&P_m(\{Z_1 = c\} \cup \{Z_1 = d\}) \\
&\quad = 1 + v_d > 1
\end{aligned}
$$
이다. 이것은 확률이 $1$ 이하라는 것([[discrete-probability-space|이산 확률공간]]의 (1))과 어긋난다.

**(3)의 증명.** 어느 경우에나, $0$ 이상인 정수 $N$마다 $X_0, \dots, X_N$의 경로 함수를 $\hat{X}$라 할 때 모든 $\omega \in \Omega_N$에서 $P_m(\hat{X} = \omega)$가 그 처음 분포와 전이행렬의 경로 공간의 질량 $m_{v,N}(\omega)$((i)) 또는 $m_{u,N}(\omega)$((ii), 전이행렬 $I_r$)와 같음을 보이면 된다.

(i) $v$의 성분은 $0$ 이상이고 합이 $1$이며 $i$번째 말고는 $0$이므로 $v_i = 1$이고, $v$는 $i$에 몰린 확률벡터이다. $\omega \in \Omega_N$이 모든 $t$에서 $\omega(t) = i$이면 $\{\hat{X} = \omega\} = \Omega$이고, (1)의 (i)과 실수의 유한 곱의 (4)에 의해 $m_{v,N}(\omega)$는 모든 항이 $1$인 열의 곱 $1$이다. 어떤 $t$에서 $\omega(t) \ne i$이면 $\{\hat{X} = \omega\} = \emptyset$이고, $m_{v,N}(\omega)$는 항 $v_{\omega(t)} = 0$을 가지므로 실수의 유한 곱의 (5)에 의해 $0$이다. 이산 확률공간의 (1)에 의해 $P_m(\Omega) = 1$, $P_m(\emptyset) = 0$이다.

(ii) $\Omega$는 유한집합이므로 가산집합이고([[countably-infinite-set|가산 무한 집합]]), $m$의 값은 $0$ 이상이며 [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (ii)에 의해 $\sum_{\xi \in \Omega} m(\xi) = u_1 + \cdots + u_r = 1$이므로, 이산 확률공간의 (3)에 의해 $(\Omega, m)$은 이산 확률공간이다. $\omega \in \Omega_N$이 모든 $t$에서 $\omega(t) = c$인 상태 $c$를 가지면 $\{\hat{X} = \omega\} = \{c\}$이고, 이산 확률공간의 (1)에 의해 그 확률은 $m(c) = u_c$이다. $\theta_{I_r}(\omega)$의 항은 모두 $(I_r)_{c,c} = 1$이므로 $m_{u,N}(\omega) = u_c \cdot 1 = u_c$이다. 그렇지 않으면 $\omega(t-1) \ne \omega(t)$인 $t$가 있어서, 모든 시각에 같은 값을 갖는 $\hat{X}(\xi)$는 $\omega$가 아니므로 $\{\hat{X} = \omega\} = \emptyset$이고, $\theta_{I_r}(\omega)$는 항 $(I_r)_{\omega(t-1), \omega(t)} = 0$을 가지므로 $m_{u,N}(\omega) = 0$이다.
:::

## 예시와 반례

:::example[공정한 동전의 연쇄에서 한 결과의 확률]
$r = 2$, $v = \bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr)$이면 $P$의 네 성분이 모두 $\tfrac{1}{2}$입니다. 처음 분포 $v$, 전이행렬 $P$의 모든 시각의 연쇄 $X$가 $(\Omega, m)$ 위에 있다고 해 봅시다. 결과 $\xi$와 정수 $N \ge 0$마다 $\xi$는 사건 $\{\hat{X} = \hat{X}(\xi)\}$($\hat{X}$는 $X_0, \dots, X_N$의 경로 함수)에 들고, 그 확률은 (1)의 (i)에 의해 $\bigl(\tfrac{1}{2}\bigr)^{N+1}$입니다. 따라서 모든 $N$에서 $m(\xi) \le \bigl(\tfrac{1}{2}\bigr)^{N+1}$이어서 $m(\xi) = 0$이어야 하는데, 그러면 $m$의 합이 $1$이 될 수 없습니다. (2)가 말하는 것을 이 경우에 직접 본 것입니다. 마지막 시각을 $N$으로 정하면 결과가 $2^{N+1}$개인 경로 공간이 연쇄를 싣습니다.
:::

:::counterexample[상태가 번갈아 바뀌는 연쇄]
$r = 2$, $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, $u = \bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr)$이면 처음 분포의 양수 성분이 둘이지만 모든 시각의 연쇄가 있습니다. $\Omega = \{1, 2\}$ 위의 균등 확률공간에서 $X(t, \xi)$를 $t$가 짝수이면 $\xi$, 홀수이면 $3 - \xi$로 둡니다. $\omega \in \Omega_N$이 상태를 매 시각 바꾸면 $m_{u,N}(\omega) = \tfrac{1}{2}$이고 $\{\hat{X} = \omega\} = \{\omega(0)\}$이어서 확률이 $\tfrac{1}{2}$입니다. 그렇지 않으면 $m_{u,N}(\omega) = 0$이고 $\{\hat{X} = \omega\} = \emptyset$입니다. 이 $P$는 모든 행이 같지 않으므로 (2)의 가정을 만족하지 않습니다.
:::

## 확인 질문

:::check[r = 1 이면 (2)와 (3)은 어떻게 되는가?]
$r = 1$이면 확률벡터는 $v = (1)$ 하나뿐이고 양수 성분이 하나이므로 (2)의 가정을 만족하는 $v$가 없습니다. (3)의 (i)에 의해 모든 시각에 상태 $1$인 함수가 모든 시각의 연쇄입니다.
:::

:::check[정해진 마지막 시각 N 까지의 연쇄는 늘 있는가?]
있습니다. 어느 처음 분포 $u$와 전이행렬에서나 [[markov-chain|마르코프 연쇄]]의 (3)에 의해 경로 공간 $(\Omega_N, m_{u,N})$의 좌표가 마르코프 연쇄입니다. (2)가 막는 것은 하나의 이산 확률공간이 모든 $N$을 한꺼번에 싣는 것입니다.
:::
