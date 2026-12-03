---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.5절 Mean First Passage Time for Ergodic Chains, 연습문제 2 (p.466)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.5절 Mean First Passage Time for Ergodic Chains, 연습문제 1 (p.466)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.5절 Mean First Passage Time for Ergodic Chains, 연습문제 5 (p.466)"
added: 2026-11-26
---

:::exercise[첫째 상태에 머물 수 있는 세 상태 연쇄의 평균 시간]
$$
P = \begin{pmatrix} 1/2 & 1/2 & 0 \\ 1/2 & 0 & 1/2 \\ 0 & 1 & 0 \end{pmatrix}
$$
이라 하자.

1. $P$가 에르고딕 연쇄임을 보이고, 고정 확률벡터 $w$와 평균 귀환 시간 $\rho_1$, $\rho_2$, $\rho_3$을 구하라.
2. 평균 첫 도달 시간 행렬 $M$을 열마다 첫걸음 방정식을 풀어 구하라.
3. (2)의 $M$으로 평균 귀환 시간을 다시 구해 (1)과 맞는지 확인하라.
:::

:::solution
**(1)** $p_{1,2}$, $p_{2,1}$, $p_{2,3}$, $p_{3,2}$가 양수이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)와 (1), (2)에 의해 상태 $2$를 거쳐 모든 상태에서 모든 상태로 갈 수 있고, $P$는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 정의에 의해 에르고딕 연쇄이다. $v = (1, a, b)$로 두고 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (5)의 (ii)를 쓰면, [[matrix-product|행렬의 곱]]의 (2)에 의해 $(vP)_1 = v_1$, $(vP)_2 = v_2$는
$$
\tfrac{1}{2} + \tfrac{1}{2} a = 1, \qquad \tfrac{1}{2} + b = a
$$
이므로 $a = 1$, $b = \frac{1}{2}$이다. $s = \frac{5}{2}$이므로 $w = \frac{2}{5} v = \left(\frac{2}{5}, \frac{2}{5}, \frac{1}{5}\right)$이다. [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]의 (1)에 의해
$$
\rho_1 = \tfrac{5}{2}, \qquad \rho_2 = \tfrac{5}{2}, \qquad \rho_3 = 5
$$
이다.

**(2)** [[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]의 (4)를 열마다 쓴다.

첫째 열: $x_1 = 0$이고 $x_2 = 1 + p_{2,2} x_2 + p_{2,3} x_3 = 1 + \frac{1}{2} x_3$, $x_3 = 1 + p_{3,2} x_2 + p_{3,3} x_3 = 1 + x_2$이다. 둘째 식을 첫째 식에 넣으면 $x_2 = \frac{3}{2} + \frac{1}{2} x_2$이므로 $x_2 = 3$, $x_3 = 4$이다.

둘째 열: $x_2 = 0$이고 $x_1 = 1 + p_{1,1} x_1 + p_{1,3} x_3 = 1 + \frac{1}{2} x_1$, $x_3 = 1 + p_{3,1} x_1 + p_{3,3} x_3 = 1$이므로 $x_1 = 2$, $x_3 = 1$이다.

셋째 열: $x_3 = 0$이고 $x_1 = 1 + \frac{1}{2} x_1 + \frac{1}{2} x_2$, $x_2 = 1 + \frac{1}{2} x_1 + 0 \cdot x_2$이다. 첫째 식에서 $x_1 = 2 + x_2$이고, 이것을 둘째 식에 넣으면 $x_2 = 2 + \frac{1}{2} x_2$이므로 $x_2 = 4$, $x_1 = 6$이다.

같은 (4)에 의해 이 세 열이 $M$의 열이므로
$$
M = \begin{pmatrix} 0 & 2 & 6 \\ 3 & 0 & 4 \\ 4 & 1 & 0 \end{pmatrix}
$$
이다.

**(3)** 첫걸음 방정식의 (2)에 의해
$$
\begin{aligned}
\rho_1 &= 1 + p_{1,2} \mu_{2,1} + p_{1,3} \mu_{3,1} \\
&= 1 + \tfrac{1}{2} \cdot 3 = \tfrac{5}{2}, \\
\rho_2 &= 1 + p_{2,1} \mu_{1,2} + p_{2,3} \mu_{3,2} \\
&= 1 + 1 + \tfrac{1}{2} = \tfrac{5}{2}, \\
\rho_3 &= 1 + p_{3,1} \mu_{1,3} + p_{3,2} \mu_{2,3} \\
&= 1 + 4 = 5
\end{aligned}
$$
이고, (1)과 같다.
:::

:::exercise[근본 행렬로 다시 구한 평균 첫 도달 시간과 케메니 상수]
문제 1의 $P$에 대하여 다음을 하라.

1. 근본 행렬 $Z$를 구하라.
2. 평균 첫 도달 시간의 공식으로 $\mu_{2,1}$, $\mu_{3,1}$, $\mu_{1,3}$을 구해 문제 1의 $M$과 비교하라.
3. 케메니 상수를 구하고, 문제 1의 $M$에서 $Mw^T$를 계산해 맞는지 확인하라.
:::

:::solution
**(1)** 문제 1에서 $w = \left(\frac{2}{5}, \frac{2}{5}, \frac{1}{5}\right)$이고 $W = c_3 w$의 행은 모두 $w$이므로
$$
\begin{gathered}
I_3 - P + W \\
= \frac{1}{10} \begin{pmatrix} 9 & -1 & 2 \\ -1 & 14 & -3 \\ 4 & -6 & 12 \end{pmatrix}, \\
Z = \frac{1}{5} \begin{pmatrix} 6 & 0 & -1 \\ 0 & 4 & 1 \\ -2 & 2 & 5 \end{pmatrix}
\end{gathered}
$$
이다. [[matrix-product|행렬의 곱]]의 (2)로 $(I_3 - P + W)Z$를 계산하면 $I_3$이 나온다. 예를 들어 첫째 행과 첫째 열의 곱은 $\frac{27}{25} + 0 - \frac{2}{25} = 1$, 첫째 행과 둘째 열의 곱은 $0 - \frac{2}{25} + \frac{2}{25} = 0$이다. [[ergodic-fundamental-matrix|에르고딕 연쇄의 근본 행렬]]의 (1)에 의해 $I_3 - P + W$는 가역이므로 [[invertible-matrix|가역행렬과 역행렬]]의 (1)에 의해 이것이 근본 행렬이다.

**(2)** [[mean-first-passage-formula|평균 첫 도달 시간의 공식]]의 (3)에 의해
$$
\begin{aligned}
\mu_{2,1} &= \frac{z_{1,1} - z_{2,1}}{w_1} = \tfrac{6}{5} \cdot \tfrac{5}{2} = 3, \\
\mu_{3,1} &= \frac{z_{1,1} - z_{3,1}}{w_1} = \tfrac{8}{5} \cdot \tfrac{5}{2} = 4, \\
\mu_{1,3} &= \frac{z_{3,3} - z_{1,3}}{w_3} = \tfrac{6}{5} \cdot 5 = 6
\end{aligned}
$$
이고, 문제 1의 $M$과 같다.

**(3)** [[kemeny-constant|케메니 상수]]의 (1)에 의해 케메니 상수는 $\operatorname{tr} Z - 1 = \frac{6}{5} + \frac{4}{5} + 1 - 1 = 2$이다. 문제 1의 $M$으로 계산하면
$$
Mw^T = \begin{pmatrix} 2 \cdot \frac{2}{5} + 6 \cdot \frac{1}{5} \\ 3 \cdot \frac{2}{5} + 4 \cdot \frac{1}{5} \\ 4 \cdot \frac{2}{5} + 1 \cdot \frac{2}{5} \end{pmatrix} = \begin{pmatrix} 2 \\ 2 \\ 2 \end{pmatrix}
$$
이므로 케메니 상수의 (1)의 $Mw^T = (\operatorname{tr} Z - 1) c_3$과 맞는다.
:::

:::exercise[첫걸음 방정식으로 본 평균 시간의 아래 어림]
$r$이 자연수이고 $P$가 에르고딕 연쇄인 $r \times r$ 전이행렬이라 하자. 다음을 증명하라.

1. $i \ne j$인 상태 $i$, $j$에서 $p_{i,i} < 1$이고 $\mu_{i,j} \ge \dfrac{1}{1 - p_{i,i}}$이다.
2. 모든 상태 $j$에서 $\rho_j \ge 2 - p_{j,j}$이다.
3. (2)에서 등호가 성립하는 것은 정확히, $k \ne j$이고 $p_{j,k} > 0$인 모든 상태 $k$에서 $p_{k,j} = 1$일 때이다.
:::

:::solution
아래에서 $\sum_{k \ne j}$는 $\{1, \dots, r\} - \{j\}$ 위의 합이고, 합의 계산은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i), (ii)와 (5)의 (ii), (iii)으로 한다. [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 (2)에 의해 $i \ne j$이면 $\mu_{i,j} \ge 1$이고 $\mu_{j,j} = 0$이므로, 모든 $k$에서 $\mu_{k,j} \ge 0$이다.

**(1)** $i \ne j$이므로 $r \ge 2$이다. $p_{i,i} = 1$이면 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (4)에 의해 $P$는 에르고딕 연쇄가 아니므로 $p_{i,i} < 1$이다. [[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]의 (1)에서 $i \in \{1, \dots, r\} - \{j\}$이고 나머지 항은 $0$ 이상이므로
$$
\mu_{i,j} = 1 + \sum_{k \ne j} p_{i,k} \mu_{k,j} \ge 1 + p_{i,i} \mu_{i,j}
$$
이다. 따라서 $(1 - p_{i,i}) \mu_{i,j} \ge 1$이고, $1 - p_{i,i} > 0$으로 나누면 원하는 부등식을 얻는다.

**(2)** 첫걸음 방정식의 (2)와 $\mu_{k,j} \ge 1$($k \ne j$)에 의해
$$
\begin{aligned}
\rho_j &= 1 + \sum_{k \ne j} p_{j,k} \mu_{k,j} \ge 1 + \sum_{k \ne j} p_{j,k} \\
&= 1 + (1 - p_{j,j}) = 2 - p_{j,j}
\end{aligned}
$$
이다. 가운데 등식은 $j$번째 행의 합이 $1$이라는 것([[stochastic-matrix|확률벡터와 전이행렬]]의 정의)과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii), (2)의 (ii)이다.

**(3)** (2)의 부등식은 항마다의 부등식 $p_{j,k} \mu_{k,j} \ge p_{j,k}$를 더한 것이므로, 등호가 성립하는 것은 정확히 $k \ne j$인 모든 $k$에서 $p_{j,k} \mu_{k,j} = p_{j,k}$일 때, 곧 $p_{j,k} > 0$인 모든 $k \ne j$에서 $\mu_{k,j} = 1$일 때이다. 실제로 두 변의 차는 $0$ 이상인 항 $p_{j,k}(\mu_{k,j} - 1)$의 합이고, 어떤 항이 양수이면 유한집합 위의 합의 (5)의 (iii)과 (1)의 (iii)에 의해 그 합은 그 항 이상이어서 양수이다.

$k \ne j$에서 $\mu_{k,j} = 1$인 것과 $p_{k,j} = 1$인 것이 같음을 보인다. 첫걸음 방정식의 (1)과 $\mu_{l,j} \ge 1$($l \ne j$)에 의해
$$
\begin{aligned}
\mu_{k,j} &= 1 + \sum_{l \ne j} p_{k,l} \mu_{l,j} \\
&\ge 1 + \sum_{l \ne j} p_{k,l} = 2 - p_{k,j}
\end{aligned}
$$
이므로 $\mu_{k,j} = 1$이면 $p_{k,j} \ge 1$이고, [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (iii)에 의해 $p_{k,j} = 1$이다. 거꾸로 $p_{k,j} = 1$이면 행의 합이 $1$이므로 $l \ne j$에서 $p_{k,l} = 0$이고, 첫걸음 방정식의 (1)에 의해 $\mu_{k,j} = 1 + 0 = 1$이다.
:::

:::exercise[행이 모두 같은 연쇄의 평균 시간과 케메니 상수]
$r$이 자연수이고 $v$가 $v > O$인 $1 \times r$ 확률벡터이며 $P = c_r v$라 하자.

1. $P$가 에르고딕 연쇄이고 $w = v$이며 근본 행렬이 $Z = I_r$임을 보여라.
2. $i \ne j$인 모든 상태 $i$, $j$에서 $\mu_{i,j} = \dfrac{1}{v_j}$이고, 모든 $j$에서 $\rho_j = \dfrac{1}{v_j}$이며, 케메니 상수는 $r - 1$임을 보여라.
3. $r = 3$, $v = \left(\frac{1}{2}, \frac{1}{3}, \frac{1}{6}\right)$일 때 $M$을 쓰고, $M$의 첫째 열이 평균 시간의 첫걸음 방정식의 (4)의 연립방정식을 만족함을 확인하라.
:::

:::solution
**(1)** [[examples-of-regular-chains|정칙 연쇄의 예]]의 (3)에 의해 $v > O$이므로 $P$는 정칙 연쇄이고 에르고딕 연쇄이며, 그 극한 행렬은 $P$이고 그 행은 $v$이다. [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (4)에 의해 $P$의 고정 확률벡터 $w$는 극한 행렬의 행 $v$이고, $W = c_r w = P$이다. 따라서 $I_r - P + W = I_r$이고, [[matrix-product-properties|행렬 곱의 성질]]의 (4)에 의해 $I_r I_r = I_r$이므로 근본 행렬은 $Z = I_r^{-1} = I_r$이다([[invertible-matrix|가역행렬과 역행렬]]의 (1)).

**(2)** $Z = I_r$이므로 $z_{j,j} = 1$이고 $i \ne j$이면 $z_{i,j} = 0$이다. [[mean-first-passage-formula|평균 첫 도달 시간의 공식]]의 (3)에 의해 $i \ne j$이면 $\mu_{i,j} = \frac{1 - 0}{v_j} = \frac{1}{v_j}$이다. [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]의 (1)에 의해 $\rho_j = \frac{1}{w_j} = \frac{1}{v_j}$이다. [[kemeny-constant|케메니 상수]]의 (1)과 [[trace|대각합]]의 (4)에 의해 케메니 상수는 $\operatorname{tr} I_r - 1 = r - 1$이다.

**(3)** (2)에 의해
$$
M = \begin{pmatrix} 0 & 3 & 6 \\ 2 & 0 & 6 \\ 2 & 3 & 0 \end{pmatrix}
$$
이다. 첫째 열 $x = (0, 2, 2)^T$에서 $i = 2, 3$이면 $p_{i,2} = \frac{1}{3}$, $p_{i,3} = \frac{1}{6}$이므로
$$
\begin{aligned}
1 + p_{i,2} x_2 + p_{i,3} x_3 &= 1 + \tfrac{2}{3} + \tfrac{1}{3} \\
&= 2 = x_i
\end{aligned}
$$
이고, [[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]의 (4)의 식을 만족한다.
:::

:::exercise[머뭇거리는 연쇄의 평균 시간]
$r$이 자연수이고 $P$가 에르고딕 연쇄인 $r \times r$ 전이행렬이며 $\bar{P}$가 그 머뭇거리는 연쇄라 하자. $\bar{P}$의 평균 첫 도달 시간과 평균 귀환 시간을 $\bar{\mu}_{i,j}$, $\bar{\rho}_j$로 쓰고, $P$와 $\bar{P}$의 근본 행렬을 $Z$, $\bar{Z}$로 쓴다. 다음을 증명하라.

1. $\bar{P}$는 에르고딕 연쇄이고, 모든 상태 $j$에서 $\bar{\rho}_j = \rho_j$이다.
2. 모든 상태 $i$, $j$에서 $\bar{\mu}_{i,j} = 2\mu_{i,j}$이다.
3. $\operatorname{tr} \bar{Z} - 1 = 2(\operatorname{tr} Z - 1)$이다.
:::

:::solution
**(1)** [[lazy-version-of-a-chain|머뭇거리는 연쇄]]의 (4)에 의해 $\bar{P}$는 정칙 연쇄이고, [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (1)에 의해 에르고딕 연쇄이다. 머뭇거리는 연쇄의 (5)에 의해 $P$와 $\bar{P}$는 고정 행벡터가 같으므로 고정 확률벡터도 같고, [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)에 의해 둘의 하나뿐인 고정 확률벡터는 같은 $w$이다. [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]의 (1)을 두 연쇄에 쓰면 $\bar{\rho}_j = \frac{1}{w_j} = \rho_j$이다.

**(2)** 상태 $j$를 잡고 $r \times 1$ 행렬 $x$를 $x_i = 2\mu_{i,j}$로 둔다. $\mu_{j,j} = 0$이므로 $x_j = 0$이다. $i \ne j$이면 $i \in \{1, \dots, r\} - \{j\}$이고, 머뭇거리는 연쇄의 (1)에 의해 $\bar{p}_{i,i} = \frac{1}{2} + \frac{1}{2} p_{i,i}$, $k \ne i$에서 $\bar{p}_{i,k} = \frac{1}{2} p_{i,k}$이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)과 (5)의 (ii)에 의해
$$
\begin{aligned}
\sum_{k \ne j} \bar{p}_{i,k} x_k &= \tfrac{1}{2} x_i + \tfrac{1}{2} \sum_{k \ne j} p_{i,k} x_k \\
&= \mu_{i,j} + \sum_{k \ne j} p_{i,k} \mu_{k,j}
\end{aligned}
$$
이다. [[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]의 (1)에 의해 $\sum_{k \ne j} p_{i,k} \mu_{k,j} = \mu_{i,j} - 1$이므로
$$
\begin{aligned}
1 + \sum_{k \ne j} \bar{p}_{i,k} x_k &= 1 + \mu_{i,j} + \mu_{i,j} - 1 \\
&= x_i
\end{aligned}
$$
이다. (1)에 의해 $\bar{P}$는 에르고딕 연쇄이므로, 첫걸음 방정식의 (4)를 $\bar{P}$에 쓰면 모든 $i$에서 $x_i = \bar{\mu}_{i,j}$이다. 곧 $\bar{\mu}_{i,j} = 2\mu_{i,j}$이다.

**(3)** (1)에서 두 연쇄의 고정 확률벡터는 같은 $w$이다. [[kemeny-constant|케메니 상수]]의 (1)을 두 연쇄에 쓰고 (2)와 유한집합 위의 합의 (4)의 (i)을 쓰면, 상태 $1$에서
$$
\begin{aligned}
\operatorname{tr} \bar{Z} - 1 &= \sum_{j \in \{1, \dots, r\}} w_j \bar{\mu}_{1,j} \\
&= 2 \sum_{j \in \{1, \dots, r\}} w_j \mu_{1,j} \\
&= 2(\operatorname{tr} Z - 1)
\end{aligned}
$$
이다.
:::

:::exercise[목표를 고르게 고를 때의 평균 첫 도달 시간]
$r$이 자연수이고 $P$가 에르고딕 연쇄인 $r \times r$ 전이행렬이라 하자. 상태 $i$마다 $a_i = \frac{1}{r} \sum_{j \in \{1, \dots, r\}} \mu_{i,j}$로 둔다. 목표 상태를 고르게 골랐을 때 $i$에서 출발해 목표에 처음 닿기까지의 평균 시간이다(목표가 $i$ 자신이면 $0$으로 센다).

1. $P$가 이중확률행렬이면 $a_i$가 $i$에 따라 달라지지 않고 케메니 상수와 같음을 증명하라.
2. 문제 1의 $P$에서 $a_1$, $a_2$, $a_3$을 구하고, 이 값들이 서로 다름을 보여라.
:::

:::solution
**(1)** [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (6)에 의해 모든 $j$에서 $w_j = \frac{1}{r}$이다. [[kemeny-constant|케메니 상수]]의 (1)과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)에 의해 모든 $i$에서
$$
\begin{aligned}
a_i &= \sum_{j \in \{1, \dots, r\}} \tfrac{1}{r} \mu_{i,j} \\
&= \sum_{j \in \{1, \dots, r\}} w_j \mu_{i,j} = \operatorname{tr} Z - 1
\end{aligned}
$$
이다.

**(2)** 문제 1의 $M$의 행의 합은 $0 + 2 + 6 = 8$, $3 + 0 + 4 = 7$, $4 + 1 + 0 = 5$이므로
$$
a_1 = \tfrac{8}{3}, \qquad a_2 = \tfrac{7}{3}, \qquad a_3 = \tfrac{5}{3}
$$
이고 서로 다르다. 반면 문제 2에서 고정 확률벡터로 가중한 합은 모든 출발점에서 케메니 상수 $2$였다. 문제 1의 $P$는 둘째 열의 합이 $\frac{1}{2} + 0 + 1 = \frac{3}{2}$이어서 이중확률행렬이 아니고, $w = \left(\frac{2}{5}, \frac{2}{5}, \frac{1}{5}\right)$는 균등하지 않다. 따라서 (1)에서 "이중확률행렬"이라는 가정을 뺄 수 없다.
:::
