---
title: 도박꾼의 파산
title_en: Gambler's Ruin
aliases: [도박꾼의 파산 문제, 파산 확률, 기대 지속 시간, gambler's ruin, probability of ruin, expected duration]
kind: proposition
field: probability
msc: ["60J10"]
level: undergrad
summary: 한 판에 확률 p 로 1 을 따고 1 − p 로 1 을 잃으며 돈이 0 이나 M 이 되면 멈추는 도박을 흡수 연쇄로 쓰고, M 에 먼저 닿을 확률과 끝날 때까지 걸리는 판 수의 기댓값을 닫힌 꼴로 구한다. 후보 식이 경계값 문제의 식을 만족한다는 것을 대입으로 확인하고 해가 하나뿐이라는 것을 쓴다.
requires: [set, function, finite-set, increasing-listing-of-finite-set, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sum-over-a-finite-set, matrix, power-of-linear-map, stochastic-matrix, accessible-states, examples-of-transition-matrices, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, expectation, transition-matrix-outside-a-set, first-hitting-path-space, absorbing-chain, absorption-is-certain, expected-time-to-absorption, absorption-probabilities, boundary-value-problem-for-absorbing-chains]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 12.2절 Gambler's Ruin 의 첫머리 (p.486)와 소절 The Gambler's Ruin Problem (p.487–489), 12.2절 연습문제 1 (p.490), 9–11 (p.492), 11.2절 Example 11.13 (p.416), 11.2절 연습문제 13 (p.424), 23–26 (p.426–427), 33 (p.431)
    checked: original
    note: "출처 12.2절(p.486)은 p, q 를 p + q = 1 인 0 이상인 실수로 두고, 소절 The Gambler's Ruin Problem(p.487)은 돈이 M 이나 0 이 될 때까지 하는 도박에서 두 값이 마르코프 연쇄의 흡수 상태에 해당한다고 한다. 출처는 q_k 를 처음 돈이 k 일 때 M 보다 먼저 0 에 닿을 확률로 두고(p.487) q_k = p q_{k+1} + q q_{k−1} 에서 망원 합으로 p ≠ q 이면 q_z = ((q/p)^M − (q/p)^z)/((q/p)^M − 1), p = q = 1/2 이면 q_z = (M − z)/M 을 얻는다(p.488, 뒤의 것은 12.2절 연습문제 10(p.492)으로 미룬다). 이것은 이 항목의 파산 확률 1 − w_z 와 같다. 출처 p.488 의 계산에서 q_z − q_0 = (q_1 − q_0) Σ_{k=0}^{z−1} (q/p)^k 다음 줄은 '−(q_1 − q_0)((q/p)^z − 1)/((q/p) − 1)' 로 앞에 음의 부호가 붙어 있는데, 바로 앞 줄과 같으려면 부호가 없어야 한다. 그다음 줄의 −((q/p)^z − 1)/((q/p)^M − 1) 은 q_1 − q_0 의 값을 넣은 것으로 맞다. 출처 p.488–489 는 M 에 먼저 닿을 확률을 p_z 로 정의한 뒤 그 식을 'q_z = ((q/p)^z − 1)/((q/p)^M − 1)', 'q_z = z/M' 으로 적는다. 출처는 'it is not obvious that p_z + q_z = 1' 이라 하고 두 식을 더해 확인하는데, 이 항목에서는 도달한 상태가 늘 흡수 상태라는 것과 흡수는 확실하다의 (1)에서 바로 나온다. 출처 p.489 의 '무한히 부유한 상대' 는 이 항목이 다루지 않는다. 11.2절 연습문제 23(p.426–427)은 같은 문제를 상태 0, 1, …, T 의 흡수 연쇄로 보게 하는데, 이 항목은 목표 금액에 T 대신 M 을 쓴다(T 는 도달 시각이다). 연습문제 24(p.427)는 w_x = p w_{x+1} + q w_{x−1}, w_0 = 0, w_T = 1 이 w_x 를 정한다는 것과 x/T, ((q/p)^x − 1)/((q/p)^T − 1) 이 그 조건을 만족한다는 것을 보이게 하는데, 이것이 (2)의 증명의 길이다. 연습문제 33(p.431)은 f(i) = i 와 f(i) = (q/p)^i 가 연습문제 27 의 뜻으로 harmonic 이라는 것에서 같은 b_iN 을 얻게 한다. (3)의 p = 1/2 인 경우는 연습문제 26(p.427)의 x(n − x) 이다. 12.2절 연습문제 1(p.490)은 처음 돈이 1 일 때 0 에 닿을 때까지의 판 수 T 의 생성함수 h 를 구하고 q > p 이면 h′(1) = 1/(q − p) 임을 보이게 한다. 그 문제에는 목표 금액 M 이 나오지 않는다. 예시 'M = 4, p = 1/2 이면 술 취한 사람의 걸음' 은 출처 Example 11.13(p.416)과 Example 11.15(p.420–421)의 값과 같고, 출처 소절 Computation(p.421–422)은 M = 5, p = 1/2 인 경우의 B 와 t 를 보인다. 12.2절 연습문제 9(p.492)는 드 무아브르의 방식으로 돈이 a 일 때의 재산을 (q/p)^a 로 두면 공정한 놀이가 된다는 것에서 파산 확률을 구하게 하는데, 이것은 (2)의 증명이 ρ^z 를 쓰는 것과 같은 발상이다. 11.2절 연습문제 13(a)(p.424)는 3 달러로 8 달러를 노리며 한 번에 1 달러씩 이길 확률 .4 로 거는 경우로, M = 8, p = 2/5, z = 3 인 이 항목의 경우이고, 예시 'M = 5, p = 2/5 인 불리한 도박' 과 p 가 같다. 12.2절 연습문제 11(p.492)은 숫자 38 개 가운데 빨강 18 개인 룰렛에서 빨강에 1 달러씩 걸어 40 달러로 시작해 50 달러나 0 에 닿는 경우를 묻는다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, p = 1/2 의 z(M − z)와 일반 p 의 기대 지속 시간 식 대조). 확률 0 인 경로와 M = 2 에서 거짓이던 문장 3건과 출처 메모 2건을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
전이행렬은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이다. 흡수 상태, 흡수 연쇄, 일시 상태, $A_P$, $t$, $s$, $\tau$, $\sigma$는 [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 것이고, 첫 도달 경로 공간 $\mathcal{H}_i^{A_P}$, 그 확률 $P_i^{A_P}$와 기댓값 $\mathbb{E}_i^{A_P}$, 도달 시각 $T$, 도달한 상태 $X_T$는 [[first-hitting-path-space|첫 도달 경로 공간]]의 것이다. 술 취한 사람의 걸음의 행렬 $D$는 [[examples-of-transition-matrices|전이행렬의 예]]의 (5)의 것이다.

아래에서 $M$은 $2$ 이상인 정수, $p$는 $0 < p < 1$인 실수이고 $q = 1 - p$이다. $p \ne \tfrac{1}{2}$이면 $\rho = q / p$로 둔다.

**도박꾼의 파산 연쇄.** $(M + 1) \times (M + 1)$ 행렬 $P = (p_{i,j})$를 $p_{1,1} = p_{M+1,M+1} = 1$, $2 \le j \le M$인 $j$에서 $p_{j,j+1} = p$, $p_{j,j-1} = q$, 나머지 성분은 $0$으로 정한다. 상태 $j$는 도박꾼의 돈이 $j - 1$인 것을 뜻한다. 곧 한 판에 확률 $p$로 $1$을 따고 확률 $q$로 $1$을 잃으며, 돈이 $0$이나 $M$이 되면 멈춘다. $0 \le z \le M$인 정수 $z$에 대하여
$$
w_z = P_{z+1}^{A_P}(X_T = M + 1)
$$
로 쓴다. 곧 처음 돈이 $z$일 때 $0$보다 먼저 $M$에 닿을 확률이다.

다음이 성립한다.

1. (흡수 연쇄) $P$는 전이행렬이고 흡수 연쇄이다. $A_P = \{1, M + 1\}$이고 $t = M - 1$, $s = 2$이며, $1 \le k \le M - 1$에서 $\tau(k) = k + 1$이고 $\sigma(1) = 1$, $\sigma(2) = M + 1$이다. $M = 4$, $p = \tfrac{1}{2}$이면 $P = D$이다.
2. (이길 확률과 파산 확률) $0 \le z \le M$인 정수 $z$에서
   $$
   w_z = \begin{cases} \dfrac{z}{M} & (p = \tfrac{1}{2}), \\[1ex] \dfrac{\rho^z - 1}{\rho^M - 1} & (p \ne \tfrac{1}{2}) \end{cases}
   $$
   이다. 여기서 $p \ne \tfrac{1}{2}$이면 $\rho > 0$, $\rho \ne 1$이고 $\rho^M \ne 1$이다. 또 $P_{z+1}^{A_P}(X_T = 1) = 1 - w_z$이다. 곧 $M$보다 먼저 $0$에 닿을 확률은 $1 - w_z$이다.
3. (기대 지속 시간) $1 \le z \le M - 1$인 정수 $z$에서
   $$
   \begin{aligned}
   &\mathbb{E}_{z+1}^{A_P}(T) \\
   &\ = \begin{cases} z(M - z) & (p = \tfrac{1}{2}), \\[1ex] \dfrac{z - M w_z}{q - p} & (p \ne \tfrac{1}{2}) \end{cases}
   \end{aligned}
   $$
   이다.
:::

:::english
Transition matrices are as in the entry on probability vectors and transition matrices. Absorbing states, absorbing chains, transient states, $A_P$, $t$, $s$, $\tau$ and $\sigma$ are as in the entry on absorbing states and absorbing chains, and the first-hitting path space $\mathcal{H}_i^{A_P}$, its probability $P_i^{A_P}$ and expectation $\mathbb{E}_i^{A_P}$, the hitting time $T$ and the state reached $X_T$ are as in the entry on first-hitting path spaces. The drunkard's walk matrix $D$ is that of (5) of the entry on examples of transition matrices.

Below, $M$ is an integer $\ge 2$, $p$ is a real number with $0 < p < 1$, and $q = 1 - p$. If $p \ne \tfrac{1}{2}$, put $\rho = q / p$.

**The gambler's ruin chain.** Define the $(M + 1) \times (M + 1)$ matrix $P = (p_{i,j})$ by $p_{1,1} = p_{M+1,M+1} = 1$, $p_{j,j+1} = p$ and $p_{j,j-1} = q$ for $2 \le j \le M$, and all other entries $0$. State $j$ means that the gambler has $j - 1$ units of money: on each play she wins $1$ with probability $p$ and loses $1$ with probability $q$, and she stops when her money reaches $0$ or $M$. For an integer $z$ with $0 \le z \le M$ write
$$
w_z = P_{z+1}^{A_P}(X_T = M + 1),
$$
the probability of reaching $M$ before $0$ when starting with $z$.

The following hold.

1. (Absorbing chain) $P$ is a transition matrix and an absorbing chain. $A_P = \{1, M + 1\}$, $t = M - 1$ and $s = 2$; $\tau(k) = k + 1$ for $1 \le k \le M - 1$, and $\sigma(1) = 1$, $\sigma(2) = M + 1$. If $M = 4$ and $p = \tfrac{1}{2}$, then $P = D$.
2. (Probabilities of winning and of ruin) For every integer $z$ with $0 \le z \le M$,
   $$
   w_z = \begin{cases} \dfrac{z}{M} & (p = \tfrac{1}{2}), \\[1ex] \dfrac{\rho^z - 1}{\rho^M - 1} & (p \ne \tfrac{1}{2}). \end{cases}
   $$
   Here, if $p \ne \tfrac{1}{2}$, then $\rho > 0$, $\rho \ne 1$ and $\rho^M \ne 1$. Moreover $P_{z+1}^{A_P}(X_T = 1) = 1 - w_z$; that is, the probability of reaching $0$ before $M$ is $1 - w_z$.
3. (Expected duration) For every integer $z$ with $1 \le z \le M - 1$,
   $$
   \begin{aligned}
   &\mathbb{E}_{z+1}^{A_P}(T) \\
   &\ = \begin{cases} z(M - z) & (p = \tfrac{1}{2}), \\[1ex] \dfrac{z - M w_z}{q - p} & (p \ne \tfrac{1}{2}). \end{cases}
   \end{aligned}
   $$
:::

## 직관

돈이 $z$일 때 한 판을 하면 확률 $p$로 $z + 1$이, 확률 $q$로 $z - 1$이 됩니다. 그래서 이길 확률은 "지금의 값은 다음 판 뒤의 값의 평균"이라는 식 $w_z = p\,w_{z+1} + q\,w_{z-1}$을 만족하고, 양 끝에서 $w_0 = 0$, $w_M = 1$입니다. 이것은 [[boundary-value-problem-for-absorbing-chains|흡수 연쇄의 경계값 문제]]이고 해는 하나뿐이므로, 이 식을 만족하는 후보를 하나 찾으면 그것이 답입니다. 공정한 도박($p = \tfrac{1}{2}$)에서는 일차식 $z/M$이, 그렇지 않으면 $\rho^z$를 쓴 식이 후보가 됩니다. $p\,\rho^{z+1} + q\,\rho^{z-1} = \rho^z$이기 때문입니다.

기대 지속 시간도 같습니다. 한 판을 하고 나면 남은 판 수의 기댓값이 남으므로 $d_z = p\,d_{z+1} + q\,d_{z-1} + 1$이고, 양 끝의 값은 $0$으로 둡니다. 이 $0$은 경계값 문제에서 흡수 상태에 준 값이고, 흡수 상태에서 출발할 때의 $T$의 기댓값 $1$과는 다릅니다. $p \ne \tfrac{1}{2}$인 경우의 식은 $\frac{z}{q - p} - \frac{M}{q - p} \cdot \frac{1 - \rho^z}{1 - \rho^M}$으로도 쓸 수 있습니다.

공정한 도박에서 돈 $z$로 $M$을 노리면 이길 확률은 $z/M$입니다. 예시 'M = 5, p = 2/5 인 불리한 도박'에서는 목표까지 한 걸음 남은 $z = 4$에서 출발해도 이길 확률이 $\frac{4}{5}$가 아니라 약 $0.616$입니다.

## 증명

:::idea
(1)은 정의를 확인한다. (2)는 후보 $u$를 모든 상태에서 정해, 흡수 연쇄에서 한 단계 평균과 같은 함수라는 것을 대입으로 확인하고 [[boundary-value-problem-for-absorbing-chains|흡수 연쇄의 경계값 문제]]의 (4)의 (ii)를 쓴다. (3)은 후보가 $(0, 1)$의 경계값 문제의 해라는 것을 대입으로 확인하고 같은 항목의 (3)을 쓴다.
:::

:::proof
$P_i^{A_P}$, $\mathbb{E}_i^{A_P}$를 줄여 $P_i$, $\mathbb{E}_i$로 쓴다. $2 \le j \le M$이면 $j - 1 \ne j + 1$이므로 $P$의 $j$번째 행에서 $0$이 아닌 성분은 $p_{j,j-1} = q$와 $p_{j,j+1} = p$뿐이다. 따라서 $u : \{1, \dots, M + 1\} \to \mathbb{R}$이면 [[sum-over-a-finite-set|유한집합 위의 합]](아래에서 "유한 합 항목")의 (5)의 (i), (ii), (1)의 (iii), (4)의 (iv)에 의해
$$
\begin{aligned}
&\sum_{k=1}^{M+1} p_{j,k}\, u(k) \\
&\quad = q\, u(j - 1) + p\, u(j + 1)
\end{aligned}
$$
이다. 이 등식을 행의 식이라 하자.

**(1)의 증명.** 성분은 모두 $0$ 이상이다. 첫째와 $(M + 1)$번째 행의 합은 $1$이고, $2 \le j \le M$이면 행의 식을 상수함수 $1$에 써서 행의 합이 $q + p = 1$이다. 따라서 $P$는 전이행렬이다. $p_{1,1} = p_{M+1,M+1} = 1$이고, $2 \le j \le M$이면 $j \ne j \pm 1$이므로 $p_{j,j} = 0$이다. 따라서 $A_P = \{1, M + 1\} \ne \emptyset$이다. [[accessible-states|갈 수 있는 상태]]의 (5)의 (i)에 의해 $1$과 $M + 1$에서 $A_P$에 갈 수 있다. $2 \le j \le M$이면 $p_{j,j-1} = q > 0$이고 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]에 의해 $P^1 = P$이므로 $j$에서 $j - 1$로 갈 수 있다. 따라서 $j = 2, 3, \dots, M$의 차례로, 갈 수 있는 상태의 (5)의 (iv)에 의해 $j$에서 $A_P$에 갈 수 있다($j - 1$에서 $A_P$에 갈 수 있기 때문이다). 곧 $P$는 흡수 연쇄이다. 일시 상태는 $2, \dots, M$이므로 $t = M - 1$, $s = 2$이다. $k$에서의 값이 $k + 1$인 함수 $\{1, \dots, M - 1\} \to \{2, \dots, M\}$은 전단사이고 $k < l$이면 $k + 1 < l + 1$이므로, [[increasing-listing-of-finite-set|유한집합의 크기순 나열]]의 유일성에 의해 $\tau(k) = k + 1$이다. 같은 까닭으로 $\sigma(1) = 1$, $\sigma(2) = M + 1$이다. $M = 4$, $p = \tfrac{1}{2}$이면 $q = \tfrac{1}{2}$이고, 정의를 성분마다 대조하면 $P = D$이다.

**(2)의 증명.** $0 \le z \le M$인 정수 $z$에 대하여 $W(z)$를 진술의 오른쪽, 곧 $p = \tfrac{1}{2}$이면 $z / M$, $p \ne \tfrac{1}{2}$이면 $(\rho^z - 1)/(\rho^M - 1)$로 둔다.

먼저 $p \ne \tfrac{1}{2}$인 경우의 $\rho$를 본다. $p > 0$, $q > 0$이므로 $\rho > 0$이다. $\rho = 1$이면 $q = p$이고 $p + q = 1$에서 $p = \tfrac{1}{2}$이므로, $\rho \ne 1$이다. $\rho^M = 1$이라 하면 [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (iv)에 의해 $\rho^M = 1^M$이고, 같은 항목의 (6)의 (iii)($a = \rho$, $b = 1$, $n = M \ge 1$)에 의해 $\rho = 1$이 되어 모순이다. 따라서 $\rho^M - 1 \ne 0$이고 $W$가 정해진다. 거듭제곱의 정의에 의해 $\rho^0 = 1$이므로 $W(0) = 0$, $W(M) = 1$이다. $p = \tfrac{1}{2}$일 때도 $W(0) = 0$, $W(M) = 1$이다.

$1 \le z \le M - 1$이면
$$
q\, W(z - 1) + p\, W(z + 1) = W(z)
$$
이다. 이 등식을 평균의 식이라 하자. $p = \tfrac{1}{2}$이면 왼쪽은 $\tfrac{1}{2} \cdot \tfrac{(z - 1) + (z + 1)}{M} = \tfrac{z}{M}$이다. $p \ne \tfrac{1}{2}$이면 $p \rho = q$이고 $q = p \rho$이므로
$$
\begin{aligned}
q\, \rho^{z-1} + p\, \rho^{z+1} &= p \rho^z + q \rho^z \\
&= \rho^z
\end{aligned}
$$
이고, $q + p = 1$이므로 $q(\rho^{z-1} - 1) + p(\rho^{z+1} - 1) = \rho^z - 1$이다. 양변을 $\rho^M - 1$로 나누면 평균의 식이다.

이제 상태 $j$에서의 값이 $W(j - 1)$인 함수 $u : \{1, \dots, M + 1\} \to \mathbb{R}$를 생각한다. 흡수 상태 $1$, $M + 1$에서는 $p_{j,j} = 1$이고 다른 성분이 $0$이므로 $\sum_k p_{j,k}\, u(k) = u(j)$이다. $2 \le j \le M$이면 $z = j - 1$로 두어 행의 식과 평균의 식에 의해 $\sum_k p_{j,k}\, u(k) = q\, W(z - 1) + p\, W(z + 1) = W(z) = u(j)$이다. $P$는 (1)에 의해 흡수 연쇄이고 $t = M - 1 \ge 1$이므로, 흡수 연쇄의 경계값 문제의 (4)의 (ii)에 의해 모든 상태 $i$에서 $u(i) = \mathbb{E}_i(u(X_T))$이다. 첫 도달 경로 공간의 (1)의 (i)에 의해 $X_T$의 값은 $A_P = \{1, M + 1\}$에 있고 $u(1) = W(0) = 0$, $u(M + 1) = W(M) = 1$이므로, 확률변수 $u(X_T)$는 사건 $E = \{X_T = M + 1\}$의 지시확률변수 $\chi_E$이다. [[expectation|기댓값]]의 (4)에 의해 $\mathbb{E}_i(\chi_E) = P_i(E)$이므로 $i = z + 1$로 두어 $w_z = P_{z+1}(E) = u(z + 1) = W(z)$이다.

$X_T$의 값이 $\{1, M + 1\}$에 있으므로 $\{X_T = 1\}$은 $E$의 여사건이다. [[absorption-is-certain|흡수는 확실하다]]의 (1)에 의해 $\mathcal{H}_{z+1}^{A_P}$는 이산 확률공간이고, [[properties-of-probability|확률의 성질]]의 (2)에 의해 $P_{z+1}(X_T = 1) = 1 - w_z$이다.

**(3)의 증명.** $0 \le z \le M$인 정수 $z$에 대하여 $d(z)$를 진술의 오른쪽, 곧 $p = \tfrac{1}{2}$이면 $z(M - z)$, $p \ne \tfrac{1}{2}$이면 $(z - M\, W(z))/(q - p)$로 둔다. $p \ne \tfrac{1}{2}$이면 $q - p = 1 - 2p \ne 0$이다. $W(0) = 0$, $W(M) = 1$이므로 두 경우 모두 $d(0) = d(M) = 0$이다.

$1 \le z \le M - 1$이면 $q\, d(z - 1) + p\, d(z + 1) + 1 = d(z)$이다. $p = \tfrac{1}{2}$이면
$$
\begin{aligned}
&(z - 1)(M - z + 1) \\
&\quad + (z + 1)(M - z - 1) \\
&\quad = 2z(M - z) - 2
\end{aligned}
$$
이므로 왼쪽은 $z(M - z) - 1 + 1$이다. $p \ne \tfrac{1}{2}$이면 $q(z - 1) + p(z + 1) = z - (q - p)$이고 평균의 식에 의해 $q\, W(z - 1) + p\, W(z + 1) = W(z)$이므로
$$
\begin{aligned}
&q\, d(z - 1) + p\, d(z + 1) \\
&\quad = \frac{z - (q - p) - M\, W(z)}{q - p} \\
&\quad = d(z) - 1
\end{aligned}
$$
이다.

이제 일시 상태 $j$($2 \le j \le M$)에서의 값이 $d(j - 1)$인 함수 $f$를 생각한다. [[boundary-value-problem-for-absorbing-chains|흡수 연쇄의 경계값 문제]]를 $A = A_P$, $g = 0$, $h = 1$로 쓴다. 일시 상태에서 $f$와 같고 흡수 상태 $1$, $M + 1$에서 $0$인 함수를 $\tilde{f}$라 하면, $j$에서의 경계값 문제의 식의 오른쪽 $\sum_{x' \notin A_P} p_{j,x'} f(x') + \sum_{a \in A_P} p_{j,a} \cdot 0 + 1$은 유한 합 항목의 (5)의 (ii)에 의해 $\sum_{k=1}^{M+1} p_{j,k}\, \tilde{f}(k) + 1$이고, 행의 식에 의해 $q\, \tilde{f}(j - 1) + p\, \tilde{f}(j + 1) + 1$이다. $d(0) = d(M) = 0$이므로 모든 상태 $k$에서 $\tilde{f}(k) = d(k - 1)$이고, 위의 식에 의해 오른쪽은 $q\, d(z - 1) + p\, d(z + 1) + 1 = d(z) = f(j)$이다($z = j - 1$). 따라서 $f$는 $(0, 1)$의 경계값 문제의 해이고, [[absorption-is-certain|흡수는 확실하다]]의 (1)에 의해 $A_P$는 그 항목의 가정을 만족하므로 그 (3)에 의해 $f(j) = \mathbb{E}_j(T)$이다. $j = z + 1$로 두면 진술의 식이다.
:::

## 예시와 반례

:::example[M = 4, p = 1/2 이면 술 취한 사람의 걸음]
(1)에 의해 이 경우의 $P$는 술 취한 사람의 걸음의 $D$입니다. (2)에 의해 모퉁이 $z + 1$($z = 1, 2, 3$)에서 출발해 상태 $5$에 먼저 닿을 확률은 $\frac{1}{4}$, $\frac{1}{2}$, $\frac{3}{4}$이고, (3)에 의해 흡수까지의 시간의 기댓값은 $1 \cdot 3 = 3$, $2 \cdot 2 = 4$, $3 \cdot 1 = 3$입니다. 이것은 [[absorption-probabilities|흡수 확률과 근본 행렬]]의 예시 '술 취한 사람의 흡수 확률'의 $N R$의 둘째 열과, [[expected-time-to-absorption|흡수까지 걸리는 시간의 기댓값]]의 예시 '술 취한 사람의 흡수까지의 시간'의 $N c_3$와 같습니다.
:::

:::example[M = 3, p = 3/4 인 유리한 도박]
$q = \frac{1}{4}$, $\rho = \frac{1}{3}$이고 $\rho^3 - 1 = -\frac{26}{27}$입니다. (2)에 의해
$$
\begin{aligned}
w_1 &= \frac{1/3 - 1}{-26/27} = \frac{9}{13}, \\
w_2 &= \frac{1/9 - 1}{-26/27} = \frac{12}{13}
\end{aligned}
$$
이고, (3)에 의해 $q - p = -\frac{1}{2}$이므로 기대 지속 시간은
$$
\begin{aligned}
\frac{1 - 27/13}{-1/2} &= \frac{28}{13}, \\
\frac{2 - 36/13}{-1/2} &= \frac{20}{13}
\end{aligned}
$$
입니다. 근본 행렬로 확인하면 $Q = \begin{pmatrix} 0 & 3/4 \\ 1/4 & 0 \end{pmatrix}$, $R = \begin{pmatrix} 1/4 & 0 \\ 0 & 3/4 \end{pmatrix}$이고
$$
\begin{gathered}
N = \begin{pmatrix} 16/13 & 12/13 \\ 4/13 & 16/13 \end{pmatrix}, \\
N R = \begin{pmatrix} 4/13 & 9/13 \\ 1/13 & 12/13 \end{pmatrix}, \\
N c_2 = \begin{pmatrix} 28/13 \\ 20/13 \end{pmatrix}
\end{gathered}
$$
이어서 같은 값이 나옵니다.
:::

:::example[M = 5, p = 2/5 인 불리한 도박]
$\rho = \frac{3}{2}$이고 $\rho^5 - 1 = \frac{211}{32}$입니다. (2)에 의해 처음 돈이 $z = 1, 2, 3, 4$일 때 이길 확률은
$$
w_z = \tfrac{16}{211},\ \tfrac{40}{211},\ \tfrac{76}{211},\ \tfrac{130}{211}
$$
이고, 대략 $0.076$, $0.190$, $0.360$, $0.616$입니다. 공정한 도박이면 $\frac{z}{5}$, 곧 $0.2$, $0.4$, $0.6$, $0.8$이므로, 목표까지 한 걸음 남은 $z = 4$에서도 이길 확률이 $0.8$에서 약 $0.616$으로 줄어듭니다. (3)에 의해 기대 지속 시간은 $\frac{655}{211}$, $\frac{1110}{211}$, $\frac{1265}{211}$, $\frac{970}{211}$, 대략 $3.10$, $5.26$, $6.00$, $4.60$입니다.
:::

## 확인 질문

:::check[M = 2 이면 이길 확률과 기대 지속 시간은?]
$M = 2$이면 일시 상태는 $2$ 하나이고 처음 돈은 $z = 1$입니다. 한 판으로 끝나므로 이길 확률은 $p$이고 지속 시간은 늘 $1$이어야 합니다. (2)의 식과 맞는가?

$p = \frac{1}{2}$이면 $w_1 = \frac{1}{2} = p$입니다. $p \ne \frac{1}{2}$이면
$$
w_1 = \frac{\rho - 1}{\rho^2 - 1} = \frac{1}{\rho + 1} = \frac{p}{q + p} = p
$$
입니다. (3)은 $p = \frac{1}{2}$이면 $1 \cdot 1 = 1$이고, $p \ne \frac{1}{2}$이면 $\frac{1 - 2p}{q - p} = 1$입니다($1 - 2p = q - p$).
:::

:::check[이길 확률과 파산 확률을 더하면 왜 1 인가?]
첫 도달 경로는 흡수 상태 $1$이나 $M + 1$에 처음 닿을 때 끝나므로 $X_T$의 값은 그 둘 가운데 하나이고, [[absorption-is-certain|흡수는 확실하다]]의 (1)에 의해 첫 도달 경로의 확률을 모두 더하면 $1$입니다. 그래서 (2)의 두 확률의 합은 식을 따로 구하지 않아도 $1$입니다. 도박이 끝나지 않을 확률이 $0$이라는 것은 이 공간이 확률공간이라는 데에 이미 들어 있습니다.
:::
