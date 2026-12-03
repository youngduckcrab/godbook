---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.3절 Ergodic Markov Chains, 연습문제 12 (p.443)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.5절 Mean First Passage Time for Ergodic Chains, 연습문제 1 (p.466)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.3절 Ergodic Markov Chains, 연습문제 27, 28 (p.445)"
added: 2026-11-26
---

:::exercise[양 끝에서 되돌아오는 네 상태 연쇄]
$$
P = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 1/3 & 0 & 2/3 & 0 \\ 0 & 1/2 & 0 & 1/2 \\ 0 & 0 & 1 & 0 \end{pmatrix}
$$
이라 하자.

1. $P$가 에르고딕 연쇄이고 정칙 연쇄가 아니며, $(P^n)_{n \ge 0}$이 수렴하지 않음을 보여라.
2. 상세 균형 조건을 써서 $P$의 고정 확률벡터 $w$를 구하라.
3. $u$가 $1 \times 4$ 확률벡터일 때, $n$번째 항이 $\frac{1}{n} \sum_{d \in \{0, \dots, n-1\}} (uP^d)_3$인 수열의 극한을 구하라.
:::

:::solution
**(1)** $p_{1,2}$, $p_{2,1}$, $p_{2,3}$, $p_{3,2}$, $p_{3,4}$, $p_{4,3}$이 양수이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)에 의해 $1$과 $2$, $2$와 $3$, $3$과 $4$ 사이는 어느 쪽으로도 갈 수 있다. 같은 항목의 (1)과 (2)를 이어 쓰면 모든 상태에서 모든 상태로 갈 수 있으므로, [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 정의에 의해 $P$는 에르고딕 연쇄이다.

$P$의 양수인 성분은 위의 여섯 개뿐이고, 그 첨자의 합 $3$, $3$, $5$, $5$, $7$, $7$은 모두 홀수이다. 따라서 $i + j$가 짝수인 모든 상태 $i$, $j$에서 $p_{i,j} = 0$이고, $r = 4 \ge 2$이므로 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (1)의 (ii), (iii)에 의해 $P$는 정칙 연쇄가 아니고 $(P^n)_{n \ge 0}$은 수렴하지 않는다.

**(2)** $(d_1, d_2, d_3, d_4) = (1, 3, 4, 2)$로 둔다. 이웃한 상태에서
$$
\begin{aligned}
d_1 p_{1,2} &= 1 = 3 \cdot \tfrac{1}{3} = d_2 p_{2,1}, \\
d_2 p_{2,3} &= 2 = 4 \cdot \tfrac{1}{2} = d_3 p_{3,2}, \\
d_3 p_{3,4} &= 2 = 2 \cdot 1 = d_4 p_{4,3}
\end{aligned}
$$
이고, $i = j$이면 두 변은 같은 수이며, $|i - j| \ge 2$이면 $p_{i,j} = p_{j,i} = 0$이므로 두 변은 $0$이다. 따라서 모든 상태 $i$, $j$에서 $d_i p_{i,j} = d_j p_{j,i}$이다. (1)에 의해 $P$는 에르고딕 연쇄이고 $s = 1 + 3 + 4 + 2 = 10$이므로, 에르고딕 연쇄의 예의 (2)의 (ii)에 의해
$$
w = \tfrac{1}{10}(1, 3, 4, 2) = \left( \tfrac{1}{10}, \tfrac{3}{10}, \tfrac{2}{5}, \tfrac{1}{5} \right)
$$
이다.

**(3)** (1)에 의해 $P$는 에르고딕 연쇄이므로 [[cesaro-limit-of-powers|거듭제곱의 평균의 극한]]의 (5)에 의해 이 수열은 $u$에 상관없이 $w_3 = \frac{2}{5}$로 수렴한다. 거듭제곱 자체는 (1)에 의해 수렴하지 않는다.
:::

:::exercise[정칙 연쇄가 아닌 네 상태 연쇄의 근본 행렬]
$$
P = \begin{pmatrix} 0 & 1/2 & 0 & 1/2 \\ 2/3 & 0 & 1/3 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}
$$
이라 하자.

1. $P$가 에르고딕 연쇄이고 $(P^n)_{n \ge 0}$이 수렴하지 않음을 보여라.
2. $P$의 고정 확률벡터 $w$를 구하라.
3. $P$의 근본 행렬 $Z$를 구하고, $Zc_4 = c_4$, $wZ = w$를 확인하라.
4. 시각 $0, \dots, n - 1$ 가운데 상태 $2$에 머문 횟수를 $S_2$라 할 때, $P_m\left(\left| \frac{S_2}{n} - w_2 \right| \ge \frac{1}{10}\right) \le \frac{1}{10}$이 되는 자연수 $n$ 하나를 구하라. 연쇄는 [[law-of-large-numbers-for-ergodic-chains|에르고딕 연쇄의 큰 수의 법칙]]의 머문 횟수의 정의에서와 같이 아무 처음 분포로 이산 확률공간 위에 주어진 것이다.
:::

:::solution
**(1)** $p_{1,2}$, $p_{2,1}$, $p_{2,3}$, $p_{3,2}$, $p_{1,4}$, $p_{4,3}$이 양수이다. [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)와 (1), (2)에 의해, $1$, $3$에서는 한 걸음에, $4$에서는 $3$을 거쳐 $2$로 갈 수 있고, $2$에서는 $1$, $3$으로 한 걸음에, $4$로는 $1$을 거쳐 갈 수 있다. 다시 (2)를 쓰면 모든 상태에서 모든 상태로 갈 수 있으므로 $P$는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 정의에 의해 에르고딕 연쇄이다. 양수인 성분의 첨자의 합 $3$, $3$, $5$, $5$, $5$, $7$은 모두 홀수이므로 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (1)의 (iii)에 의해 $(P^n)_{n \ge 0}$은 수렴하지 않는다.

**(2)** $v = (1, a, b, c)$로 두고 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (5)의 (ii)를 쓴다. [[matrix-product|행렬의 곱]]의 (2)에 의해 $(vP)_1 = v_1$, $(vP)_2 = v_2$, $(vP)_3 = v_3$은
$$
\begin{gathered}
\tfrac{2}{3} a = 1, \qquad \tfrac{1}{2} + b = a, \\
\tfrac{1}{3} a + c = b
\end{gathered}
$$
이므로 $a = \frac{3}{2}$, $b = 1$, $c = \frac{1}{2}$이다. $s = 1 + \frac{3}{2} + 1 + \frac{1}{2} = 4$이므로
$$
w = \tfrac{1}{4} v = \left( \tfrac{1}{4}, \tfrac{3}{8}, \tfrac{1}{4}, \tfrac{1}{8} \right)
$$
이다. 넷째 성분도 $(wP)_4 = \frac{1}{2} \cdot \frac{1}{4} = \frac{1}{8}$로 맞는다.

**(3)** $W = c_4 w$의 행은 모두 $w$이므로
$$
\begin{gathered}
I_4 - P + W \\
= \frac{1}{24} \begin{pmatrix} 30 & -3 & 6 & -9 \\ -10 & 33 & -2 & 3 \\ 6 & -15 & 30 & 3 \\ 6 & 9 & -18 & 27 \end{pmatrix}, \\
Z = \frac{1}{8} \begin{pmatrix} 6 & 0 & 0 & 2 \\ 2 & 6 & 0 & 0 \\ 0 & 3 & 6 & -1 \\ -2 & 0 & 4 & 6 \end{pmatrix}
\end{gathered}
$$
이다. 행렬의 곱의 (2)로 $(I_4 - P + W)Z$를 계산하면 $I_4$가 나온다. 예를 들어 첫째 행과 첫째 열의 곱은 $\frac{15}{16} - \frac{1}{32} + 0 + \frac{3}{32} = 1$이고, 첫째 행과 넷째 열의 곱은 $\frac{5}{16} + 0 - \frac{1}{32} - \frac{9}{32} = 0$이다. [[ergodic-fundamental-matrix|에르고딕 연쇄의 근본 행렬]]의 (1)에 의해 $I_4 - P + W$는 가역이므로, [[invertible-matrix|가역행렬과 역행렬]]의 (1)에 의해 이 $Z$가 근본 행렬이다.

$Z$의 행의 합은 $\frac{3}{4} + \frac{1}{4}$, $\frac{1}{4} + \frac{3}{4}$, $\frac{3}{8} + \frac{3}{4} - \frac{1}{8}$, $-\frac{1}{4} + \frac{1}{2} + \frac{3}{4}$로 모두 $1$이므로 $Zc_4 = c_4$이다. $wZ$의 성분은
$$
\begin{aligned}
&\tfrac{3}{16} + \tfrac{3}{32} - \tfrac{1}{32} = \tfrac{1}{4}, \qquad \tfrac{9}{32} + \tfrac{3}{32} = \tfrac{3}{8}, \\
&\tfrac{3}{16} + \tfrac{1}{16} = \tfrac{1}{4}, \qquad \tfrac{1}{16} - \tfrac{1}{32} + \tfrac{3}{32} = \tfrac{1}{8}
\end{aligned}
$$
이므로 $wZ = w$이다. 이것은 근본 행렬의 (2)와 맞는다.

**(4)** (3)의 $Z$의 성분의 절댓값은 모두 $\frac{3}{4}$ 이하이므로, 큰 수의 법칙에서 $K = \frac{3}{4}$로 잡을 수 있다. 그 (3)을 $j = 2$, $\varepsilon = \frac{1}{10}$로 쓰면
$$
\begin{aligned}
&P_m\left( \left| \frac{S_2}{n} - w_2 \right| \ge \frac{1}{10} \right) \\
&\quad \le \frac{12 \cdot \frac{3}{4}}{n \cdot \frac{1}{100}} = \frac{900}{n}
\end{aligned}
$$
이다. 따라서 $n = 9000$이면 오른쪽이 $\frac{1}{10}$이 되어 원하는 부등식이 성립한다. 이 어림은 처음 분포에 기대지 않는다.
:::

:::exercise[거듭제곱이 수렴하는 에르고딕 연쇄]
$r$이 자연수이고 $P$가 에르고딕 연쇄인 $r \times r$ 전이행렬이며, $w$와 $W = c_r w$가 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1), (3)의 것이라 하자. 0부터 번호가 붙은 행렬열 $(P^n)_{n \ge 0}$이 어떤 행렬 $L$로 수렴한다고 하자.

1. $L = W$임을 증명하라.
2. $P$가 정칙 연쇄임을 증명하라.
:::

:::solution
**(1)** [[stochastic-matrix|확률벡터와 전이행렬]]의 (2)에 의해 모든 $n$에서 $P^n$은 전이행렬이므로 [[limit-of-matrix-sequence|행렬열의 극한]]의 (5)의 (iii)에 의해 $L$은 전이행렬이다. [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $P^{n+1} = P^n P$이다. 행렬열의 극한의 (2)의 (iii)에 의해 $n$번째 항이 $P^n P$인 행렬열은 $LP$로 수렴하고, 같은 (2)의 (v)에 의해 $n$번째 항이 $P^{n+1}$인 행렬열은 $L$로 수렴한다. 두 행렬열은 같으므로 (1)에 의해 $LP = L$이다.

상태 $i$를 잡고 $L$의 $i$번째 행을 $1 \times r$ 행렬 $l$로 둔다. [[matrix-product|행렬의 곱]]의 (2)에 의해 모든 $j$에서 $(lP)_j = (LP)_{i,j} = l_j$이므로 $lP = l$이고, $L$이 전이행렬이므로 $l$은 확률벡터이다. 고정 벡터의 (1)에 의해 $l = w$이다. 모든 행이 $w$이므로 $L = c_r w = W$이다.

**(2)** 고정 벡터의 (1)에 의해 모든 $j$에서 $w_j > 0$이다. 상태 $i$, $j$를 잡는다. (1)과 수렴의 정의에 의해 $(i, j)$ 성분 수열 $((P^n)_{i,j})_{n \ge 1}$은 $w_j$로 수렴하므로, [[limit-of-sequence|수열의 극한]]의 정의를 $\varepsilon = w_j$로 쓰면 "$M$ 이상인 모든 자연수 $n$에서 $|(P^n)_{i,j} - w_j| < w_j$"인 자연수 $M$ 전체의 집합은 $\mathbb{N}$의 공집합이 아닌 부분집합이다. [[well-ordering-principle|정렬 원리]]의 (2)에 의해 그 최소 원소가 있고, 그것을 $M_{i,j}$로 둔다. $\{M_{i,j} : i, j \in \{1, \dots, r\}\}$는 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최댓값 $q$를 갖는다.

모든 $i$, $j$에서 $q \ge M_{i,j}$이므로 $|(P^q)_{i,j} - w_j| < w_j$이고, 수열의 극한의 (1)에 의해 $(P^q)_{i,j} > w_j - w_j = 0$이다. 따라서 $P^q > O$이고 $q$는 자연수이므로 $P$는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 정의에 의해 정칙 연쇄이다.
:::

:::exercise[제자리에 머무는 몫이 t 인 연쇄]
$r$이 자연수이고 $P$가 에르고딕 연쇄인 $r \times r$ 전이행렬이며, $w$와 $W$가 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1), (3)의 것이라 하자. $0 < t < 1$인 실수 $t$에 대하여
$$
P_t = (1 - t) I_r + tP
$$
로 둔다. 다음을 증명하라.

1. $P_t$는 전이행렬이다.
2. $0$ 이상인 모든 정수 $n$에서 $P_t^{\,n} \ge t^n P^n$이다. 따라서 $P_t$는 에르고딕 연쇄이다.
3. $P_t$는 정칙 연쇄이다.
4. $1 \times r$ 행렬 $v$에서 $vP_t = v$인 것은 정확히 $vP = v$일 때이다.
5. $(P_t^{\,n})_{n \ge 0}$은 $W$로 수렴한다.
:::

:::solution
**(1)** $i = j$이면 $(P_t)_{i,i} = (1 - t) + t p_{i,i}$, $i \ne j$이면 $(P_t)_{i,j} = t p_{i,j}$이고, $1 - t > 0$, $t > 0$, $p_{i,j} \ge 0$이므로 $P_t \ge O$이다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i)에 의해 $Pc_r = c_r$이므로 $P_t c_r = (1 - t)c_r + tc_r = c_r$이고, 같은 (1)의 (i)에 의해 $P_t$는 전이행렬이다.

**(2)** $(1 - t)I_r \ge O$이므로 확률벡터와 전이행렬의 (4)의 (iii)에 의해 $P_t \ge tP$이다. $n$에 대한 귀납법으로 보인다. $n = 0$이면 두 변은 $I_r$이다. $P_t^{\,n} \ge t^n P^n$이면, $P_t^{\,n} \ge O$, $tP \ge O$이므로 같은 (4)의 (i)과 (iii)에 의해
$$
\begin{aligned}
P_t^{\,n+1} &= P_t^{\,n} P_t \ge P_t^{\,n}(tP) \\
&\ge (t^n P^n)(tP) = t^{n+1} P^{n+1}
\end{aligned}
$$
이다([[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii), [[matrix-product-properties|행렬 곱의 성질]]의 (3), [[power-of-a-real-number|실수의 거듭제곱]]의 (1)). 이제 $P$에서 $i$에서 $j$로 갈 수 있으면 $(P^n)_{i,j} > 0$인 $n$이 있고, $t^n > 0$(실수의 거듭제곱의 (6)의 (i))이므로 $(P_t^{\,n})_{i,j} \ge t^n (P^n)_{i,j} > 0$이다. 따라서 [[accessible-states|갈 수 있는 상태]]의 정의에 의해 $P_t$에서도 $i$에서 $j$로 갈 수 있고, $P$가 에르고딕 연쇄이므로 $P_t$도 에르고딕 연쇄이다.

**(3)** 모든 상태 $i$에서 $(P_t)_{i,i} = (1 - t) + t p_{i,i} \ge 1 - t > 0$이다. (2)에 의해 $P_t$는 에르고딕 연쇄이므로 [[lazy-version-of-a-chain|머뭇거리는 연쇄]]의 (3)을 $P_t$에 쓰면 $P_t^{\,r} > O$이고, $P_t$는 정칙 연쇄이다.

**(4)** 행렬 곱의 성질의 (2), (3), (4)에 의해 $vP_t = (1 - t)v + t\,vP$이므로 $vP_t - v = t(vP - v)$이다. $t \ne 0$이므로 $vP_t = v$인 것은 정확히 $vP - v = O$, 곧 $vP = v$일 때이다.

**(5)** (4)에 의해 $P_t$의 고정 확률벡터는 $P$의 고정 확률벡터와 같고, 고정 벡터의 (1)에 의해 그것은 $w$ 하나뿐이다. (2)에 의해 $P_t$는 에르고딕 연쇄이므로 고정 벡터의 (1), (3)을 $P_t$에 쓰면 $P_t$의 고정 확률벡터 $w$로 만든 행렬은 $c_r w = W$이다. (3)에 의해 $P_t$는 정칙 연쇄이므로 고정 벡터의 (4)에 의해 $P_t$의 극한 행렬은 $W$, 곧 $(P_t^{\,n})_{n \ge 0}$은 $W$로 수렴한다.

$t = 1$이면 $P_t = P$이다. 예를 들어 $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 에르고딕 연쇄이지만 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (1)의 (iii)에 의해 거듭제곱이 수렴하지 않으므로, (5)에는 $t < 1$이 필요하다.
:::

:::exercise[대칭인 에르고딕 연쇄의 근본 행렬]
$r$이 자연수이고 $P$가 에르고딕 연쇄인 $r \times r$ 전이행렬이며 모든 $i$, $j$에서 $p_{i,j} = p_{j,i}$라 하자. $Z$는 $P$의 근본 행렬이다.

1. $P$의 고정 확률벡터 $w$를 구하고, $W = c_r w$가 $W^T = W$를 만족함을 보여라.
2. $Z^T = Z$임을 증명하라.
3. $C = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$의 근본 행렬을 구하고, $C$가 이중확률행렬인 에르고딕 연쇄인데 그 근본 행렬은 $Z^T = Z$를 만족하지 않음을 보여라.
:::

:::solution
**(1)** [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 (2)에 의해 $P$는 이중확률행렬이고, [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (6)에 의해 모든 $j$에서 $w_j = \frac{1}{r}$이다. 그러면 $W = c_r w$의 모든 성분은 $\frac{1}{r}$이므로 $W^T = W$이다([[transpose|전치행렬]]의 정의).

**(2)** 전치행렬의 (1), (3)과 $P^T = P$, $W^T = W$에 의해 $(I_r - P + W)^T = I_r - P + W$이다. [[ergodic-fundamental-matrix|에르고딕 연쇄의 근본 행렬]]의 (1)에 의해 $(I_r - P + W)Z = I_r$이므로, 전치행렬의 (4)와 (3)에 의해
$$
\begin{aligned}
&Z^T (I_r - P + W) \\
&\quad = Z^T (I_r - P + W)^T \\
&\quad = \bigl( (I_r - P + W)Z \bigr)^T \\
&\quad = I_r^T = I_r
\end{aligned}
$$
이다. 곧 $Z^T$는 $I_r - P + W$의 왼쪽 역이고, $Z$는 그 오른쪽 역이므로 [[invertible-matrix|가역행렬과 역행렬]]의 (1)에 의해 $Z^T = Z$이다.

**(3)** $C$는 성분이 $0$ 이상이고 행의 합과 열의 합이 모두 $1$이므로 이중확률행렬인 전이행렬이다. $c_{1,2}$, $c_{2,3}$, $c_{3,1}$이 양수이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)와 (1), (2)에 의해 $1 \to 2 \to 3 \to 1$을 따라 모든 상태에서 모든 상태로 갈 수 있고, $C$는 에르고딕 연쇄이다. 에르고딕 연쇄의 고정 벡터의 (6)에 의해 $W$의 모든 성분은 $\frac{1}{3}$이다.
$$
\begin{gathered}
I_3 - C + W = \frac{1}{3} \begin{pmatrix} 4 & -2 & 1 \\ 1 & 4 & -2 \\ -2 & 1 & 4 \end{pmatrix}, \\
Y = \frac{1}{3} \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 1 \\ 1 & 0 & 2 \end{pmatrix}
\end{gathered}
$$
로 두고 [[matrix-product|행렬의 곱]]의 (2)로 곱하면, 예를 들어 첫째 행과 첫째 열의 곱은 $\frac{1}{9}(8 + 0 + 1) = 1$, 첫째 행과 둘째 열의 곱은 $\frac{1}{9}(4 - 4 + 0) = 0$이고, 모든 성분을 계산하면 $(I_3 - C + W)Y = I_3$이다. 근본 행렬의 (1)에 의해 $I_3 - C + W$는 가역이므로, 가역행렬과 역행렬의 (1)에 의해 $C$의 근본 행렬은 $Y$이다. $Y$의 $(1, 2)$ 성분은 $\frac{1}{3}$, $(2, 1)$ 성분은 $0$이므로 $Y^T \ne Y$이다. 따라서 (2)에서 "$P$가 대칭"을 "$P$가 이중확률행렬"로 바꿀 수는 없다.
:::

:::exercise[두 에르고딕 연쇄의 평균의 고정 확률벡터]
$r$이 자연수이고 $P$, $Q$가 에르고딕 연쇄인 $r \times r$ 전이행렬이라 하자. $A = \frac{1}{2}(P + Q)$로 둔다.

1. $A$가 에르고딕 연쇄인 전이행렬임을 증명하라. 또 $P$와 $Q$의 고정 확률벡터가 같은 $w$이면 $A$의 고정 확률벡터도 $w$임을 증명하라.
2. $r = 2$이고 $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, $Q = \begin{pmatrix} 1/2 & 1/2 \\ 1 & 0 \end{pmatrix}$일 때, $A$의 고정 확률벡터가 $P$의 것과 $Q$의 것의 평균이 아님을 보여라.
:::

:::solution
**(1)** $P$, $Q$는 $O$ 이상이고 [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i)에 의해 $Pc_r = Qc_r = c_r$이므로 $A \ge O$이고 $Ac_r = \frac{1}{2}(c_r + c_r) = c_r$이다. 같은 (1)의 (i)에 의해 $A$는 전이행렬이다. $\frac{1}{2}Q \ge O$이므로 같은 항목의 (4)의 (iii)에 의해 $A \ge \frac{1}{2}P$이다. 이제 $0$ 이상인 모든 정수 $n$에서 $A^n \ge \left(\frac{1}{2}\right)^n P^n$임을 귀납법으로 보인다. $n = 0$이면 두 변은 $I_r$이다. $A^n \ge \left(\frac{1}{2}\right)^n P^n$이면 $A^n \ge O$, $\frac{1}{2}P \ge O$이므로 (4)의 (i), (iii)에 의해
$$
\begin{aligned}
A^{n+1} &= A^n A \ge A^n \left(\tfrac{1}{2} P\right) \\
&\ge \left(\tfrac{1}{2}\right)^n P^n \left(\tfrac{1}{2} P\right) \\
&= \left(\tfrac{1}{2}\right)^{n+1} P^{n+1}
\end{aligned}
$$
이다([[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii), [[matrix-product-properties|행렬 곱의 성질]]의 (3), [[power-of-a-real-number|실수의 거듭제곱]]의 (1)). $P$에서 $i$에서 $j$로 갈 수 있으면 $(P^n)_{i,j} > 0$인 $n$이 있고 $(A^n)_{i,j} \ge \left(\frac{1}{2}\right)^n (P^n)_{i,j} > 0$이므로, [[accessible-states|갈 수 있는 상태]]의 정의에 의해 $A$에서도 $i$에서 $j$로 갈 수 있다. 따라서 $A$는 에르고딕 연쇄이다.

$wP = w$, $wQ = w$이면 행렬 곱의 성질의 (2), (3)에 의해 $wA = \frac{1}{2}(wP + wQ) = w$이고 $w$는 확률벡터이므로, [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)에 의해 $w$는 $A$의 하나뿐인 고정 확률벡터이다.

**(2)** $P$는 $p_{1,2} = p_{2,1} = 1 > 0$이므로 에르고딕 연쇄이고 대칭이므로, [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 (2)와 에르고딕 연쇄의 고정 벡터의 (6)에 의해 그 고정 확률벡터는 $\left(\frac{1}{2}, \frac{1}{2}\right)$이다. $Q$는 [[examples-of-regular-chains|정칙 연쇄의 예]]의 (2)의 꼴에서 $a = \frac{1}{2}$, $b = 1$이므로 같은 (2)의 (ii), (iii)에 의해 정칙 연쇄이고 극한 행렬의 행은 $\left(\frac{2}{3}, \frac{1}{3}\right)$이다. 정칙 연쇄는 에르고딕 연쇄이고([[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (1)), 에르고딕 연쇄의 고정 벡터의 (4)에 의해 이것이 $Q$의 고정 확률벡터이다.

$A = \begin{pmatrix} 1/4 & 3/4 \\ 1 & 0 \end{pmatrix}$은 같은 꼴에서 $a = \frac{3}{4}$, $b = 1$이고 $a + b = \frac{7}{4} < 2$이므로, 같은 이유로 그 고정 확률벡터는 $\left(\frac{1}{7/4}, \frac{3/4}{7/4}\right) = \left(\frac{4}{7}, \frac{3}{7}\right)$이다. 반면 두 고정 확률벡터의 평균은 $\left(\frac{7}{12}, \frac{5}{12}\right)$이고, $\frac{4}{7} \ne \frac{7}{12}$이다. 따라서 (1)의 뒷부분에서 "고정 확률벡터가 같다"는 가정을 뺄 수 없다.
:::
