---
title: 평균 첫 도달 시간과 귀환 시간의 예
title_en: Examples of Mean First Passage and Recurrence Times
aliases: [평균 시간의 예, 오즈의 날씨의 평균 첫 도달 시간, 원 위의 걸음의 평균 첫 도달 시간, examples of mean first passage times]
kind: proposition
field: probability
msc: ["60J10"]
level: undergrad
summary: 오즈의 날씨, 에렌페스트 모형, 미로 속의 쥐, 확률 1/2 로 움직이는 원 위의 걸음에서 평균 귀환 시간과 평균 첫 도달 시간을 구한다. 원 위의 걸음에서는 시계 방향 거리 d 에 대해 평균 첫 도달 시간이 d(r − d) 이다.
requires: [set-operations, real-number-arithmetic, order-properties-of-reals, finite-sum-of-vectors, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, invertible-matrix, stochastic-matrix, accessible-states, ergodic-and-regular-chains, examples-of-transition-matrices, fixed-vector-of-a-regular-chain, fixed-vector-of-an-ergodic-chain, examples-of-ergodic-chains, ergodic-fundamental-matrix, mean-first-passage-and-recurrence-times, mean-passage-time-equations, mean-recurrence-time-theorem, mean-first-passage-formula, kemeny-constant]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.5절 Mean First Passage Time for Ergodic Chains, Example 11.24 (p.453–454), Example 11.25 와 그 뒤 문단 (p.456), Example 11.26 (p.458), Example 11.27 (p.460), 소절 Computation 의 에렌페스트 모형 계산 결과 (p.460–461), Example 11.28 (p.461); 11.5절 연습문제 9 (p.467), 14 (p.468)
    checked: original
    note: "(1)은 출처의 오즈의 날씨 계산을 모은 것이다. 평균 귀환 시간 5/2, 5, 5/2 는 Example 11.25 뒤 문단(p.456)이 w = (2/5, 1/5, 2/5) 의 역수로 적고, Z 는 Example 11.26(p.458)이 I − P + W 의 역행렬로 구하며, M 은 Example 11.27(p.460)이 Theorem 11.16 으로 m_12 = 4 를 계산한 뒤 적는다. 케메니 상수 32/15 는 이 항목이 tr Z − 1 로 계산했다. (2)는 소절 Computation(p.460–461)이 프로그램 ErgodicChain 으로 공 네 개인 에렌페스트 모형에서 얻은 r = (16, 4, 2.6667, 4, 16) 과 M 을 소수로 적은 것에서 이 항목의 두 열을 분수로 적은 것이다. 출처는 상태를 0 부터 4 까지 첫째 항아리의 공의 수로 번호 붙이고, 이 항목은 상태 k 가 공 k − 1 개인 것으로 읽는다. 출처는 그 뒤에 '0 balls 에서 2 balls 로 가는 평균 2.6667 걸음, 반대로는 18.6667' 이라 적고 'This reflects the fact that the model exhibits a central tendency.' 라 한다. 예시 '에렌페스트 모형에서 가운데로 가는 시간과 끝으로 가는 시간'이 이것이다. Example 11.28(p.461)은 공이 2n 개인 에렌페스트 모형에서 평균 귀환 시간이 2^{2n}/C(2n, i) 임을 적으며, (2)의 ρ 는 n = 2 인 경우이다. (3)의 ρ 는 Example 11.25(p.456)가 미로의 w 의 역수로 적은 r = (12, 8, 12, 8, 6, 8, 12, 8, 12) 이고, 가운데 방까지의 평균 첫 도달 시간 6, 5 는 Example 11.24(p.453–454)가 상태 5 를 흡수 상태로 바꿔 Nc 로 얻은 값이다. 출처의 미로는 상태 번호가 이 사이트의 미로 속의 쥐와 같다. 이 항목은 후보를 첫걸음 방정식에 넣어 확인하고 해가 하나뿐이라는 것으로 정한다. (4)는 11.5절 연습문제 9(p.467)가 원 둘레 n 위의 걸음에서 n = 5, p = .5 일 때 평균 첫 도달 시간 행렬을 구해 m_ij = d(n − d)(d 는 i 에서 j 까지의 시계 방향 거리)임을 확인하라고 하는 것을 모든 r ≥ 3 에 대해 증명한 것이다. 반례 '평균 첫 도달 시간 행렬은 대칭이 아니다'는 11.5절 연습문제 14(p.468)가 힌트로 오즈의 날씨를 들어 평균 시간이 i 에서 j 로와 j 에서 i 로 같은지 묻는 것과 같은 수치를 쓴다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 오즈의 케메니 상수 32/15 와 원 위의 걸음 r = 5 의 값 4 를 sympy로 재계산). 계산으로 거짓이던 반례 문장 1건과 직관·확인 질문의 경계 문장을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
전이행렬, 상태, 확률벡터, 모든 성분이 $1$인 $r \times 1$ 행렬 $c_r$과 줄여 쓴 성분은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 에르고딕 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이다. 고정 확률벡터 $w$와 $W = c_r w$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 것, 근본 행렬 $Z$는 [[ergodic-fundamental-matrix|에르고딕 연쇄의 근본 행렬]]의 것, 평균 첫 도달 시간 $\mu_{i,j}$, 평균 귀환 시간 $\rho_j$와 평균 첫 도달 시간 행렬 $M$은 [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 것, 케메니 상수는 [[kemeny-constant|케메니 상수]]의 것이다. 오즈의 날씨 행렬과 에렌페스트 모형의 행렬 $E$는 [[examples-of-transition-matrices|전이행렬의 예]]의 (1), (4)의 것이고, 미로 속의 쥐의 행렬 $H$와 원 위의 걸음의 행렬 $A$는 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (5), (6)의 것이다.

1. (오즈의 날씨) 오즈의 날씨 행렬 $P$는 에르고딕 연쇄이고, $w = \left(\tfrac{2}{5}, \tfrac{1}{5}, \tfrac{2}{5}\right)$, $(\rho_1, \rho_2, \rho_3) = \left(\tfrac{5}{2}, 5, \tfrac{5}{2}\right)$이며
   $$
   \begin{gathered}
   Z = \begin{pmatrix} \tfrac{86}{75} & \tfrac{1}{25} & -\tfrac{14}{75} \\ \tfrac{2}{25} & \tfrac{21}{25} & \tfrac{2}{25} \\ -\tfrac{14}{75} & \tfrac{1}{25} & \tfrac{86}{75} \end{pmatrix}, \\
   M = \begin{pmatrix} 0 & 4 & \tfrac{10}{3} \\ \tfrac{8}{3} & 0 & \tfrac{8}{3} \\ \tfrac{10}{3} & 4 & 0 \end{pmatrix}
   \end{gathered}
   $$
   이고, 케메니 상수는 $\tfrac{32}{15}$이다.
2. (에렌페스트 모형) $E$에서 $(\rho_1, \dots, \rho_5) = \left(16, 4, \tfrac{8}{3}, 4, 16\right)$이다. 상태 $1$로 가는 평균 첫 도달 시간은 $\mu_{2,1} = 15$, $\mu_{3,1} = \tfrac{56}{3}$, $\mu_{4,1} = \tfrac{61}{3}$, $\mu_{5,1} = \tfrac{64}{3}$이고, 상태 $3$으로 가는 평균 첫 도달 시간은 $\mu_{1,3} = \mu_{5,3} = \tfrac{8}{3}$, $\mu_{2,3} = \mu_{4,3} = \tfrac{5}{3}$이다.
3. (미로 속의 쥐) $H$에서 $\rho_1 = \rho_3 = \rho_7 = \rho_9 = 12$, $\rho_2 = \rho_4 = \rho_6 = \rho_8 = 8$, $\rho_5 = 6$이다. 가운데 방 $5$로 가는 평균 첫 도달 시간은 $i \in \{1, 3, 7, 9\}$이면 $\mu_{i,5} = 6$, $i \in \{2, 4, 6, 8\}$이면 $\mu_{i,5} = 5$이다.
4. (원 위의 걸음) $r \ge 3$이고 $A$가 $p = \tfrac{1}{2}$인 원 위의 걸음의 $r \times r$ 행렬이라 하자. 모든 상태 $i$에서 $\rho_i = r$이다. 상태 $i$, $j$에 대하여 $i \le j$이면 $d = j - i$, $i > j$이면 $d = j - i + r$로 두면($i$에서 번호가 커지는 쪽으로 $j$까지 가는 걸음 수)
   $$
   \mu_{i,j} = d\,(r - d)
   $$
   이다. 특히 $r = 5$이면 케메니 상수는 $4$이다.
:::

:::english
Transition matrices, states, probability vectors, the $r \times 1$ matrix $c_r$ all of whose entries are $1$ and abbreviated entries are as in the entry on stochastic matrices; ergodic chains are as in the entry on ergodic and regular chains. The fixed probability vector $w$ and $W = c_r w$ are as in the entry on fixed vectors of an ergodic chain, the fundamental matrix $Z$ is as in the entry on the fundamental matrix of an ergodic chain, the mean first passage times $\mu_{i,j}$, mean recurrence times $\rho_j$ and the mean first passage matrix $M$ are as in the entry on mean first passage and recurrence times, and Kemeny's constant is as in the entry on Kemeny's constant. The Land of Oz matrix and the Ehrenfest matrix $E$ are as in (1), (4) of the entry on examples of transition matrices, and the maze matrix $H$ and the circle-walk matrix $A$ are as in (5), (6) of the entry on examples of ergodic chains.

1. (Land of Oz) The Land of Oz matrix $P$ is an ergodic chain, $w = \left(\tfrac{2}{5}, \tfrac{1}{5}, \tfrac{2}{5}\right)$, $(\rho_1, \rho_2, \rho_3) = \left(\tfrac{5}{2}, 5, \tfrac{5}{2}\right)$,
   $$
   \begin{gathered}
   Z = \begin{pmatrix} \tfrac{86}{75} & \tfrac{1}{25} & -\tfrac{14}{75} \\ \tfrac{2}{25} & \tfrac{21}{25} & \tfrac{2}{25} \\ -\tfrac{14}{75} & \tfrac{1}{25} & \tfrac{86}{75} \end{pmatrix}, \\
   M = \begin{pmatrix} 0 & 4 & \tfrac{10}{3} \\ \tfrac{8}{3} & 0 & \tfrac{8}{3} \\ \tfrac{10}{3} & 4 & 0 \end{pmatrix},
   \end{gathered}
   $$
   and Kemeny's constant is $\tfrac{32}{15}$.
2. (Ehrenfest model) For $E$, $(\rho_1, \dots, \rho_5) = \left(16, 4, \tfrac{8}{3}, 4, 16\right)$. The mean first passage times to state $1$ are $\mu_{2,1} = 15$, $\mu_{3,1} = \tfrac{56}{3}$, $\mu_{4,1} = \tfrac{61}{3}$, $\mu_{5,1} = \tfrac{64}{3}$, and those to state $3$ are $\mu_{1,3} = \mu_{5,3} = \tfrac{8}{3}$, $\mu_{2,3} = \mu_{4,3} = \tfrac{5}{3}$.
3. (Rat in a maze) For $H$, $\rho_1 = \rho_3 = \rho_7 = \rho_9 = 12$, $\rho_2 = \rho_4 = \rho_6 = \rho_8 = 8$, $\rho_5 = 6$. The mean first passage times to the central room $5$ are $\mu_{i,5} = 6$ for $i \in \{1, 3, 7, 9\}$ and $\mu_{i,5} = 5$ for $i \in \{2, 4, 6, 8\}$.
4. (Walk on a circle) Let $r \ge 3$ and let $A$ be the $r \times r$ circle-walk matrix with $p = \tfrac{1}{2}$. Then $\rho_i = r$ for every state $i$. For states $i$, $j$ put $d = j - i$ if $i \le j$ and $d = j - i + r$ if $i > j$ (the number of steps from $i$ to $j$ in the direction of increasing labels). Then
   $$
   \mu_{i,j} = d\,(r - d).
   $$
   In particular, for $r = 5$ Kemeny's constant is $4$.
:::

## 직관

앞 항목들이 준 세 가지 계산법을 예마다 골라 씁니다. 평균 귀환 시간은 [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]로 고정 확률벡터의 역수를 취하면 되고, 고정 확률벡터는 앞 단원에서 이미 구해 두었습니다. 평균 첫 도달 시간은 근본 행렬 $Z$를 구했다면 [[mean-first-passage-formula|평균 첫 도달 시간의 공식]]으로 한꺼번에 얻고(오즈의 날씨), 대칭성으로 답을 맞힐 수 있으면 그 후보를 [[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]에 넣어 확인합니다(에렌페스트 모형, 미로, 원). 첫걸음 방정식의 (4)에 의해 해는 하나뿐이므로, 방정식을 만족하는 후보를 찾기만 하면 그것이 답입니다.

원 위의 걸음의 $d(r - d)$는 "출발점에서 $d$만큼, 반대쪽으로 $r - d$만큼 떨어진 두 끝 가운데 한쪽에 닿을 때까지"의 평균 시간과 같은 꼴입니다. 실제로 원을 $j$에서 잘라 펴면 $j$는 양 끝에 하나씩 있는 셈이고, 공평한 걸음이 길이 $r$인 구간의 안쪽 점 $d$에서 한쪽 끝에 닿기까지의 평균이 $d(r - d)$입니다. 확인은 $f(d) = d(r - d)$가 $f(d) = 1 + \tfrac{1}{2} f(d - 1) + \tfrac{1}{2} f(d + 1)$을 만족한다는 한 줄 계산입니다.

## 증명

:::idea
에르고딕임과 $w$는 앞 항목들에서 가져오고 $\rho$는 평균 귀환 시간 정리로 얻는다. (1)의 $Z$는 곱이 단위행렬인지 확인해 얻고 $M$은 공식으로 계산한다. (2)–(4)의 평균 첫 도달 시간은 후보를 첫걸음 방정식의 (4)에 넣는다.
:::

:::proof
행렬의 곱의 성분은 [[matrix-product|행렬의 곱]]의 (2)로 계산한다. "방정식 항목"은 [[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]을 뜻한다. 방정식 항목의 (4)를 쓸 때는 $\sum_{k \ne j}$ 안에서 전이 확률이 $0$인 항을 빼고 적는다([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)). 평균 귀환 시간은 모두 [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]의 (1) $\rho_i = \tfrac{1}{w_i}$로 얻는다.

**(1)의 증명.** [[examples-of-transition-matrices|전이행렬의 예]]의 (1)에 의해 모든 상태에서 모든 상태로 갈 수 있으므로 $P$는 에르고딕 연쇄이다. $w = \left(\tfrac{2}{5}, \tfrac{1}{5}, \tfrac{2}{5}\right)$는 성분이 $0$ 이상이고 합이 $1$인 확률벡터이며
$$
\begin{aligned}
(wP)_1 &= \tfrac{2}{5} \cdot \tfrac{1}{2} + \tfrac{1}{5} \cdot \tfrac{1}{2} + \tfrac{2}{5} \cdot \tfrac{1}{4} = \tfrac{2}{5}, \\
(wP)_2 &= \tfrac{2}{5} \cdot \tfrac{1}{4} + 0 + \tfrac{2}{5} \cdot \tfrac{1}{4} = \tfrac{1}{5}, \\
(wP)_3 &= \tfrac{2}{5} \cdot \tfrac{1}{4} + \tfrac{1}{5} \cdot \tfrac{1}{2} + \tfrac{2}{5} \cdot \tfrac{1}{2} = \tfrac{2}{5}
\end{aligned}
$$
이므로 $wP = w$이고, [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)에 의해 이것이 하나뿐인 고정 확률벡터이다. 그 역수가 $\rho$이다.

$W$의 행은 모두 $w$이므로
$$
I_3 - P + W = \begin{pmatrix} \tfrac{9}{10} & -\tfrac{1}{20} & \tfrac{3}{20} \\ -\tfrac{1}{10} & \tfrac{6}{5} & -\tfrac{1}{10} \\ \tfrac{3}{20} & -\tfrac{1}{20} & \tfrac{9}{10} \end{pmatrix}
$$
이고, 이 행렬과 진술의 $Z$를 곱하면 성분마다 계산해 $I_3$이 된다. 예를 들어 $(1, 1)$ 성분은 분모를 $1500$으로 맞추면 $\tfrac{9}{10} \cdot \tfrac{86}{75} - \tfrac{1}{20} \cdot \tfrac{2}{25} - \tfrac{3}{20} \cdot \tfrac{14}{75} = \tfrac{1548 - 6 - 42}{1500} = 1$이다. [[ergodic-fundamental-matrix|에르고딕 연쇄의 근본 행렬]]의 (1)에 의해 $I_3 - P + W$는 가역이고, 진술의 행렬은 그 오른쪽 역이므로 [[invertible-matrix|가역행렬]]의 (1)에 의해 역행렬 $(I_3 - P + W)^{-1} = Z$와 같다.

[[mean-first-passage-formula|평균 첫 도달 시간의 공식]]의 (3)으로 $M$의 성분을 계산하면
$$
\begin{aligned}
\mu_{1,2} &= \left(\tfrac{21}{25} - \tfrac{1}{25}\right) \cdot 5 = 4, \\
\mu_{3,2} &= \left(\tfrac{21}{25} - \tfrac{1}{25}\right) \cdot 5 = 4, \\
\mu_{2,1} &= \left(\tfrac{86}{75} - \tfrac{6}{75}\right) \cdot \tfrac{5}{2} = \tfrac{8}{3}, \\
\mu_{3,1} &= \left(\tfrac{86}{75} + \tfrac{14}{75}\right) \cdot \tfrac{5}{2} = \tfrac{10}{3}
\end{aligned}
$$
이고, 같은 방법으로 $\mu_{1,3} = \left(\tfrac{86}{75} + \tfrac{14}{75}\right) \cdot \tfrac{5}{2} = \tfrac{10}{3}$, $\mu_{2,3} = \left(\tfrac{86}{75} - \tfrac{6}{75}\right) \cdot \tfrac{5}{2} = \tfrac{8}{3}$이다. 대각성분은 정의에 의해 $0$이다. [[kemeny-constant|케메니 상수]]의 (1)에 의해 케메니 상수는 $\operatorname{tr} Z - 1 = \tfrac{86 + 63 + 86}{75} - 1 = \tfrac{160}{75} = \tfrac{32}{15}$이다.

**(2)의 증명.** [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (3)에 의해 $E$는 에르고딕 연쇄이고 $w = \tfrac{1}{16}(1, 4, 6, 4, 1)$이므로 $\rho = \left(16, 4, \tfrac{16}{6}, 4, 16\right)$이고 $\tfrac{16}{6} = \tfrac{8}{3}$이다. $E$의 $0$이 아닌 성분은 $e_{1,2} = 1$, $e_{2,1} = \tfrac{1}{4}$, $e_{2,3} = \tfrac{3}{4}$, $e_{3,2} = e_{3,4} = \tfrac{1}{2}$, $e_{4,3} = \tfrac{3}{4}$, $e_{4,5} = \tfrac{1}{4}$, $e_{5,4} = 1$이다.

상태 $1$로 가는 쪽: $x = \left(0, 15, \tfrac{56}{3}, \tfrac{61}{3}, \tfrac{64}{3}\right)^T$로 두면 $x_1 = 0$이고
$$
\begin{aligned}
x_2 &= 1 + \tfrac{3}{4} x_3 = 1 + 14 = 15, \\
x_3 &= 1 + \tfrac{1}{2} x_2 + \tfrac{1}{2} x_4 \\
&= \tfrac{6 + 45 + 61}{6} = \tfrac{56}{3}, \\
x_4 &= 1 + \tfrac{3}{4} x_3 + \tfrac{1}{4} x_5 \\
&= 1 + 14 + \tfrac{16}{3} = \tfrac{61}{3}, \\
x_5 &= 1 + x_4 = \tfrac{64}{3}
\end{aligned}
$$
이 성립한다. 곧 $x$는 방정식 항목의 (4)의 식을 만족한다(상태 $2$의 식에서 $k = 1$인 항은 $\sum_{k \ne 1}$에 들지 않는다). 방정식 항목의 (4)에 의해 $\mu_{i,1} = x_i$이다.

상태 $3$으로 가는 쪽: $y = \left(\tfrac{8}{3}, \tfrac{5}{3}, 0, \tfrac{5}{3}, \tfrac{8}{3}\right)^T$로 두면 $y_3 = 0$이고 $1 + y_2 = \tfrac{8}{3} = y_1$, $1 + \tfrac{1}{4} y_1 = \tfrac{5}{3} = y_2$, $1 + \tfrac{1}{4} y_5 = \tfrac{5}{3} = y_4$, $1 + y_4 = \tfrac{8}{3} = y_5$이다(상태 $2$, $4$의 식에서 $k = 3$인 항은 합에 들지 않는다). 방정식 항목의 (4)에 의해 $\mu_{i,3} = y_i$이다.

**(3)의 증명.** 에르고딕 연쇄의 예의 (5)에 의해 $H$는 에르고딕 연쇄이고 $w_i = \tfrac{g_i}{24}$이므로 $\rho_i = \tfrac{24}{g_i}$이며, $g_i$가 $2$, $3$, $4$일 때 각각 $12$, $8$, $6$이다.

$i \in \{1, 3, 7, 9\}$이면 $x_i = 6$, $i \in \{2, 4, 6, 8\}$이면 $x_i = 5$, $x_5 = 0$인 $9 \times 1$ 행렬 $x$를 잡는다. 에르고딕 연쇄의 예의 (5)의 이웃의 집합에서 $N_1$, $N_3$, $N_7$, $N_9$는 원소가 둘이고 모두 $\{2, 4, 6, 8\}$의 원소이며, $N_2$, $N_4$, $N_6$, $N_8$은 원소가 셋이고 $5$와 $\{1, 3, 7, 9\}$의 두 원소로 이루어진다. 따라서 $i \in \{1, 3, 7, 9\}$이면 $1 + \tfrac{1}{2} \cdot 5 + \tfrac{1}{2} \cdot 5 = 6 = x_i$이고, $i \in \{2, 4, 6, 8\}$이면 $k = 5$인 항이 합에 들지 않으므로 $1 + \tfrac{1}{3} \cdot 6 + \tfrac{1}{3} \cdot 6 = 5 = x_i$이다. 방정식 항목의 (4)에 의해 $\mu_{i,5} = x_i$이다.

**(4)의 증명.** 에르고딕 연쇄의 예의 (6)의 (i)에 의해 $A$는 에르고딕 연쇄이고 모든 $j$에서 $w_j = \tfrac{1}{r}$이므로 $\rho_i = r$이다.

상태 $i$에 대하여 $i < r$이면 $i^+ = i + 1$, $i = r$이면 $i^+ = 1$로 두고, $i > 1$이면 $i^- = i - 1$, $i = 1$이면 $i^- = r$로 둔다. $A$의 정의에 의해 $i$번째 행에서 $0$이 아닌 성분은 $a_{i,i^+} = \tfrac{1}{2}$과 $a_{i,i^-} = \tfrac{1}{2}$뿐이고, $r \ge 3$이므로 $i^+ \ne i^-$이다.

$j$를 상태라 하고, 상태 $i$마다 진술의 $d$를 $d(i)$로 쓴다. $d(i)$는 $0$ 이상 $r - 1$ 이하인 정수이고, $d(i) = 0$인 것은 정확히 $i = j$일 때이다. $i \ne j$이면 다음 두 가지가 성립한다.

- (가) $d(i^+) = d(i) - 1$이다. $i < j$이면 $i < r$이고 $i + 1 \le j$이므로 $d(i^+) = j - i - 1$이다. $j < i < r$이면 $i + 1 > j$이므로 $d(i^+) = j - i - 1 + r$이다. $i = r$이면 $j < r$이고 $i^+ = 1 \le j$이므로 $d(i^+) = j - 1 = (j - r + r) - 1$이다.
- (나) $i^- = j$인 것은 정확히 $d(i) = r - 1$일 때이고, 그렇지 않으면 $d(i^-) = d(i) + 1$이다. $1 < i < j$이면 $i^- = i - 1 < j$이므로 $i^- \ne j$, $d(i^-) = j - i + 1$이고 $d(i) = j - i \le r - 2$이다. $i = 1 < j = r$이면 $i^- = r = j$이고 $d(i) = r - 1$이다. $i = 1 < j < r$이면 $i^- = r \ne j$이고 $d(i) = j - 1 \le r - 2$, $d(r) = j - r + r = j = d(1) + 1$이다. $i > j$이고 $i - 1 = j$이면 $i^- = j$이고 $d(i) = j - i + r = r - 1$이다. $i > j$이고 $i - 1 > j$이면 $i^- = i - 1 \ne j$이고 $d(i) = j - i + r \le r - 2$, $d(i^-) = j - i + 1 + r = d(i) + 1$이다. $i \ne j$이면 이 다섯 경우 가운데 하나이다.

$f(n) = n(r - n)$으로 두면 $f(0) = f(r) = 0$이고, 모든 정수 $n$에서
$$
\begin{aligned}
&\tfrac{1}{2} f(n - 1) + \tfrac{1}{2} f(n + 1) \\
&\quad = \tfrac{1}{2}\bigl(2n(r - n) - 2\bigr) = f(n) - 1
\end{aligned}
$$
이다. 왼쪽 괄호 안의 계산은 $(n - 1)(r - n + 1) + (n + 1)(r - n - 1) = 2n(r - n) - 2$이다.

$x_i = f(d(i))$인 $r \times 1$ 행렬 $x$를 잡으면 $x_j = f(0) = 0$이다. $i \ne j$라 하자. (가)에 의해 $x_{i^+} = f(d(i) - 1)$이다. (나)에 의해 $i^- \ne j$이면 $x_{i^-} = f(d(i) + 1)$이고, $i^- = j$이면 $d(i) + 1 = r$이므로 $x_{i^-} = x_j = 0 = f(d(i) + 1)$이다. $k = j$인 항은 $x_j = 0$이므로 합에 넣어도 빼도 같고, 따라서
$$
\begin{aligned}
&1 + \sum_{k \ne j} a_{i,k}\, x_k \\
&\quad = 1 + \tfrac{1}{2} x_{i^+} + \tfrac{1}{2} x_{i^-} \\
&\quad = 1 + f(d(i)) - 1 = x_i
\end{aligned}
$$
이다. 방정식 항목의 (4)에 의해 모든 $i$에서 $\mu_{i,j} = x_i = d(i)\bigl(r - d(i)\bigr)$이다.

$r = 5$이면 상태 $1$에서 $d$는 $j = 1, \dots, 5$에 대해 $0, 1, 2, 3, 4$이므로 $\mu_{1,j}$는 $0, 4, 6, 6, 4$이고, 케메니 상수의 (1)에 의해 케메니 상수는 $\tfrac{1}{5}(0 + 4 + 6 + 6 + 4) = 4$이다.
:::

## 예시와 반례

:::example[에렌페스트 모형에서 가운데로 가는 시간과 끝으로 가는 시간]
(2)에서 첫째 항아리가 빈 상태 $1$에서 공이 반씩 나뉜 상태 $3$으로 가는 데는 평균 $\mu_{1,3} = \tfrac{8}{3}$걸음이면 되지만, 반대로 상태 $3$에서 상태 $1$로 가는 데는 평균 $\mu_{3,1} = \tfrac{56}{3}$걸음이 걸립니다. 공이 많은 쪽 항아리에서 공을 꺼낼 확률이 더 크므로 연쇄는 가운데로 끌려가고, 끝으로 가려면 그 흐름을 거슬러야 하기 때문입니다. 평균 귀환 시간도 같은 모습으로, 가운데 상태 $3$은 $\tfrac{8}{3}$걸음마다, 양 끝 상태는 $16$걸음마다 돌아옵니다.
:::

:::counterexample[평균 첫 도달 시간 행렬은 대칭이 아니다]
(1)의 오즈의 날씨에서 $\mu_{1,2} = 4$이지만 $\mu_{2,1} = \tfrac{8}{3}$입니다. $i$에서 $j$로 가는 평균 시간과 $j$에서 $i$로 가는 평균 시간은 일반적으로 다릅니다. 같은 연쇄에서 $\mu_{1,3} = \mu_{3,1} = \tfrac{10}{3}$처럼 같은 쌍이 있을 수는 있습니다. 한편 (4)의 원 위의 걸음에서는 $j$에서 $i$로의 $d$가 $r - d(i)$($i \ne j$일 때)이므로 $\mu_{j,i} = (r - d)d = \mu_{i,j}$이어서 $M$이 대칭입니다.
:::

## 확인 질문

:::check[원 위의 걸음에서 r = 4 이면 정반대 상태까지 평균 몇 걸음인가?]
$r = 4$에서 상태 $1$과 상태 $3$은 $d = 2$이므로 (4)에 의해 $\mu_{1,3} = 2 \cdot (4 - 2) = 4$입니다. 이웃한 상태 $2$까지는 $d = 1$이므로 $\mu_{1,2} = 1 \cdot 3 = 3$이고, 상태 $4$까지는 $d = 3$이므로 $\mu_{1,4} = 3 \cdot 1 = 3$입니다.
:::

:::check[미로의 가운데 방의 평균 귀환 시간을 첫걸음으로 확인하면?]
[[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]의 (2)에 의해 $\rho_5 = 1 + \sum_{k \ne 5} h_{5,k}\, \mu_{k,5}$입니다. $N_5 = \{2, 4, 6, 8\}$이므로 $h_{5,k} = \tfrac{1}{4}$인 $k$는 이 네 방이고, (3)에 의해 그 $\mu_{k,5}$는 모두 $5$이므로 $\rho_5 = 1 + 4 \cdot \tfrac{1}{4} \cdot 5 = 6$입니다. 이것은 (3)의 $\rho_5 = \tfrac{1}{w_5} = 6$과 같습니다.
:::
