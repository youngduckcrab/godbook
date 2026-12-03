---
title: 케메니 상수
title_en: Kemeny's Constant
aliases: [케메니의 상수, Kemeny's constant, Kemeny constant]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: 에르고딕 연쇄에서 상태 i 에서 출발해 고정 확률벡터 w 의 가중치로 평균 첫 도달 시간을 더한 Σⱼ wⱼ μᵢⱼ 가 출발점 i 와 무관하게 tr Z − 1 이라는 것과, w 에서 출발한 쪽의 가중합 Σₖ wₖ μₖᵢ 는 zᵢᵢ/wᵢ − 1 이라는 것을 근본 행렬로 증명한다.
requires: [set-operations, real-number-arithmetic, order-properties-of-reals, finite-sum-of-vectors, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, transpose, trace, stochastic-matrix, ergodic-and-regular-chains, fixed-vector-of-an-ergodic-chain, ergodic-fundamental-matrix, mean-first-passage-and-recurrence-times, mean-recurrence-time-theorem, mean-first-passage-formula]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.5절 Mean First Passage Time for Ergodic Chains, 연습문제 1, 4 (p.466), 17 (p.468), 19 (p.468–469), 24 (p.470); 소절 Using the Fundamental Matrix to Calculate the Mean First Passage Matrix, Theorem 11.16 의 증명의 식 (11.9) (p.460)
    checked: original
    note: "출처 11.5절 연습문제 19(p.468–469)는 에르고딕 연쇄에서 Σ_j m_ij w_j = Σ_j z_jj − 1 = K 임을 보이라고 하고(Theorem 11.16 을 가리킨다), 'The second expression above shows that the number K is independent of i. The number K is called Kemeny's constant.' 라 적은 뒤, 이 합이 i 와 무관한 것에 직관적으로 그럴듯한 까닭을 처음 대는 사람에게 상이 걸렸다고 적는다. 이 항목의 (1)이 이 연습문제이고, Σ_j z_jj 를 대각합 tr Z 로 썼다. 증명은 연습문제의 형태로만 주어져 있고, 이 항목은 평균 첫 도달 시간의 공식 항목의 (3)과 Zc_r = c_r 로 썼다. 연습문제 24(p.470)는 Peter Doyle 의 설명, 곧 w 로 목표 상태를 골라 처음 닿을 때까지의 기댓값 K_i 가 K_i = Σ_j P_ij K_j 를 만족하므로 최대 원리에 의해 상수라는 논법을 소개하고 'Should Peter have been given the prize?' 라 묻는다. 이 항목의 직관 둘째 문단이 그 읽는 법이고, 증명은 최대 원리를 쓰지 않는다. 연습문제 17(p.468)은 w 에서 출발했을 때 s_i 가 다음에 나오기까지의 평균 m̄_i = Σ_k w_k m_ki + w_i r_i 가 z_ii/w_i 임을 wZ = w 와 m_ki = (z_ii − z_ki)/w_i 로 보이라고 한다. 이 항목의 (2)가 이것이고, 증명은 평균 첫 도달 시간의 공식 항목의 (2)를 거친다. 예시 '두 상태 연쇄의 케메니 상수'는 연습문제 1(p.466)이 두 상태 행렬 (1/2 1/2; 1/4 3/4) 의 Z 와 M 을 구하게 하는 것, 연습문제 4(p.466)가 같은 꼴의 두 상태 연쇄를 일반 a, b 로 다루게 하는 것과 겹친다. 반례 '출발점 쪽이 아닌 목표 쪽으로 가중합을 하면 상태마다 다르다' 의 합 Σ_k w_k μ_{k,i} 는 Theorem 11.16 의 증명의 식 (11.9)(p.460)의 (wM)_j = z_jj r_j − 1 이고, 연습문제 17 의 m̄_i 에서 w_i r_i 를 뺀 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 오즈의 케메니 상수 32/15 와 원 위의 걸음 r = 5 의 값 4 를 sympy로 재계산). 계산으로 거짓이던 반례 문장 1건과 직관·확인 질문의 경계 문장을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
전이행렬, 상태, 모든 성분이 $1$인 $r \times 1$ 행렬 $c_r$과 줄여 쓴 성분 $u_j$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 전치행렬 $w^T$는 [[transpose|전치행렬]]의 것, 대각합 $\operatorname{tr}$는 [[trace|대각합]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 에르고딕 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이고, $w$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)의 것, 근본 행렬 $Z$와 그 성분 $z_{i,j}$는 [[ergodic-fundamental-matrix|에르고딕 연쇄의 근본 행렬]]과 [[mean-first-passage-formula|평균 첫 도달 시간의 공식]]의 것이다. 평균 첫 도달 시간 $\mu_{i,j}$, 평균 귀환 시간 $\rho_j$와 평균 첫 도달 시간 행렬 $M$은 [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 것이다. 아래에서 $r$은 자연수이고 $P$는 에르고딕 연쇄인 $r \times r$ 전이행렬이다.

1. (케메니 상수) 모든 상태 $i$에서
   $$
   \sum_{j \in \{1, \dots, r\}} w_j \, \mu_{i,j} = \operatorname{tr} Z - 1
   $$
   이다. 곧 왼쪽은 $i$에 따라 달라지지 않고, $Mw^T = (\operatorname{tr} Z - 1)\,c_r$이다. 실수 $\operatorname{tr} Z - 1$을 $P$의 **케메니 상수**(Kemeny's constant)라 한다.
2. (고정 확률벡터 쪽의 가중합) 모든 상태 $i$에서
   $$
   \sum_{k \in \{1, \dots, r\}} w_k \, \mu_{k,i} + w_i \rho_i = \frac{z_{i,i}}{w_i}
   $$
   이다. 곧 $\sum_{k \in \{1, \dots, r\}} w_k \, \mu_{k,i} = (wM)_i = \tfrac{z_{i,i}}{w_i} - 1$이다.
3. (크기) $r = 1$이면 케메니 상수는 $0$이다. $r \ge 2$이면 모든 상태 $i$에서 $\operatorname{tr} Z - 1 \ge 1 - w_i > 0$이다.
:::

:::english
Transition matrices, states, the $r \times 1$ matrix $c_r$ all of whose entries are $1$ and the abbreviated entries $u_j$ are as in the entry on stochastic matrices; the transpose $w^T$ is as in the entry on transposes, and the trace $\operatorname{tr}$ is as in the entry on the trace. Sums over finite sets are as in the entry on sums over a finite set. Ergodic chains are as in the entry on ergodic and regular chains; $w$ is as in (1) of the entry on fixed vectors of an ergodic chain, and the fundamental matrix $Z$ and its entries $z_{i,j}$ are as in the entries on the fundamental matrix of an ergodic chain and on the formula for mean first passage times. The mean first passage times $\mu_{i,j}$, the mean recurrence times $\rho_j$ and the mean first passage matrix $M$ are as in the entry on mean first passage times and mean recurrence times. Below, $r$ is a natural number and $P$ is an $r \times r$ transition matrix which is an ergodic chain.

1. (Kemeny's constant) For every state $i$,
   $$
   \sum_{j \in \{1, \dots, r\}} w_j \, \mu_{i,j} = \operatorname{tr} Z - 1.
   $$
   That is, the left side does not depend on $i$, and $Mw^T = (\operatorname{tr} Z - 1)\,c_r$. The real number $\operatorname{tr} Z - 1$ is called **Kemeny's constant** of $P$.
2. (The weighted sum on the side of the fixed probability vector) For every state $i$,
   $$
   \sum_{k \in \{1, \dots, r\}} w_k \, \mu_{k,i} + w_i \rho_i = \frac{z_{i,i}}{w_i}.
   $$
   That is, $\sum_{k \in \{1, \dots, r\}} w_k \, \mu_{k,i} = (wM)_i = \tfrac{z_{i,i}}{w_i} - 1$.
3. (Size) If $r = 1$, Kemeny's constant is $0$. If $r \ge 2$, then $\operatorname{tr} Z - 1 \ge 1 - w_i > 0$ for every state $i$.
:::

## 직관

(1)의 왼쪽은 이렇게 읽을 수 있습니다. 목표 상태 $j$를 확률 $w_j$로 하나 고르고, 상태 $i$에서 출발해 그 목표에 처음 닿기까지의 평균 시간을 잽니다. 다만 목표가 출발점 $i$ 자신이면 시간을 $0$으로 칩니다($\mu_{i,i} = 0$). (1)은 이 평균이 어디서 출발하든 같다고 말합니다. 목표에서 가까운 곳에서 출발하면 그 목표에는 빨리 닿지만 다른 목표들에는 늦게 닿아, 가중치 $w$로 평균하면 그 차이가 정확히 상쇄됩니다.

출발점과 무관하다는 것은 이렇게도 볼 수 있습니다. 위의 평균을 $K_i$라 하면, $i$에서 한 걸음 가면 목표가 $i$였던 몫 $w_i$에서는 그 걸음이 $\rho_i = \tfrac{1}{w_i}$걸음짜리 귀환의 첫걸음이 되므로, 첫걸음으로 경우를 나누면 $K_i + w_i \cdot \tfrac{1}{w_i} = 1 + \sum_j p_{i,j} K_j$, 곧 $K_i = \sum_j p_{i,j} K_j$가 나옵니다. 이런 $K$는 고정 열벡터이고, [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (2)에 의해 에르고딕 연쇄의 고정 열벡터는 성분이 모두 같습니다. 이 문단은 읽는 법이고, 아래 증명은 [[mean-first-passage-formula|평균 첫 도달 시간의 공식]]의 (3)을 그대로 더합니다.

(2)는 반대 방향의 가중합입니다. 출발점을 $w$의 확률로 고르고 정해진 상태 $i$에 처음 닿기까지의 평균인데, 이것은 $i$에 따라 달라집니다(아래 반례).

## 증명

:::idea
(1)은 평균 첫 도달 시간의 공식의 (3)을 넣으면 $w_j$가 약분되어 $\sum_j (z_{j,j} - z_{i,j})$가 남고, 이것은 $\operatorname{tr} Z$에서 $Z$의 $i$번째 행의 합을 뺀 것이다. (2)는 그 공식 항목의 (2)이다.
:::

:::hint
$Zc_r = c_r$이므로 $Z$의 각 행의 합은 $1$이다.
:::

:::proof
행렬의 곱의 성분은 [[matrix-product|행렬의 곱]]의 (2)로 계산하고, "합 항목"은 [[sum-over-a-finite-set|유한집합 위의 합]]을 뜻한다. 합 항목의 (2)의 (ii)에 의해 길이 $r$인 실수의 열의 합 $a_1 + \cdots + a_r$은 $\sum_{j \in \{1, \dots, r\}} a_j$와 같으므로 두 꼴을 바꾸어 쓴다. 그리고 [[mean-first-passage-formula|평균 첫 도달 시간의 공식]]을 "공식 항목"이라 부른다.

**(1)의 증명.** $i$를 상태라 하자. 공식 항목의 (3)에 의해 모든 상태 $j$에서 $w_j \mu_{i,j} = z_{j,j} - z_{i,j}$이다. 따라서 합 항목의 (4)의 (i)에 의해
$$
\begin{aligned}
\sum_{j \in \{1, \dots, r\}} w_j \, \mu_{i,j}
&= \sum_{j \in \{1, \dots, r\}} z_{j,j} \\
&\qquad - \sum_{j \in \{1, \dots, r\}} z_{i,j}
\end{aligned}
$$
이다. 첫 합은 [[trace|대각합]]의 정의에 의해 $z_{1,1} + \cdots + z_{r,r} = \operatorname{tr} Z$이다. 둘째 합 $z_{i,1} + \cdots + z_{i,r}$은 행렬의 곱의 (2)에 의해 $Zc_r$의 $i$번째 성분이고, [[ergodic-fundamental-matrix|에르고딕 연쇄의 근본 행렬]]의 (2)에 의해 $Zc_r = c_r$이므로 $1$이다. 따라서 왼쪽은 $\operatorname{tr} Z - 1$이다.

[[transpose|전치행렬]]의 정의에 의해 $w^T$는 $(j, 1)$ 성분이 $w_j$인 $r \times 1$ 행렬이므로 $Mw^T$의 $i$번째 성분은 $\mu_{i,1} w_1 + \cdots + \mu_{i,r} w_r$이고, 앞 문단에 의해 이것은 $\operatorname{tr} Z - 1$, 곧 $(\operatorname{tr} Z - 1)c_r$의 $i$번째 성분이다. [[matrix|행렬]]의 (2)에 의해 $Mw^T = (\operatorname{tr} Z - 1)c_r$이다.

**(2)의 증명.** $i$를 상태라 하자. 행렬의 곱의 (2)에 의해 $(wM)_i = w_1 \mu_{1,i} + \cdots + w_r \mu_{r,i} = \sum_{k \in \{1, \dots, r\}} w_k \mu_{k,i}$이고, 공식 항목의 (2)에 의해 이것은 $\tfrac{z_{i,i}}{w_i} - 1$이다. [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]의 (1)에 의해 $w_i \rho_i = 1$이므로 양변에 $w_i \rho_i$를 더하면 (2)의 등식이 나온다.

**(3)의 증명.** $r = 1$이면 상태는 $1$ 하나이고 $\mu_{1,1} = 0$이므로 (1)에 의해 $\operatorname{tr} Z - 1 = w_1 \mu_{1,1} = 0$이다.

$r \ge 2$라 하고 $i$를 상태라 하자. $B = \{1, \dots, r\} - \{i\}$로 두면 $\{i\}$는 $\{1, \dots, r\}$의 부분집합이고 $r \ge 2$이므로 $B$는 공집합이 아니다([[set-operations|집합의 연산]]). 합 항목의 (5)의 (ii)를 $E = \{i\}$에 쓰고 $\mu_{i,i} = 0$과 그 (1)의 (iii)을 쓰면
$$
\sum_{j \in \{1, \dots, r\}} w_j \, \mu_{i,j} = \sum_{j \in B} w_j \, \mu_{i,j}
$$
이다. $j \in B$이면 [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 (2)에 의해 $\mu_{i,j} \ge 1$이고 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)에 의해 $w_j > 0$이므로, [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iii)에 의해 $w_j \mu_{i,j} \ge w_j$이다. 합 항목의 (4)의 (ii)에 의해 오른쪽은 $\sum_{j \in B} w_j$ 이상이다. 같은 방법으로 $\{1, \dots, r\}$를 $\{i\}$와 $B$로 나누면, $w$가 확률벡터이므로([[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (ii)) $1 = w_i + \sum_{j \in B} w_j$, 곧 $\sum_{j \in B} w_j = 1 - w_i$이다. $B$의 원소 $b$를 하나 잡아 합 항목의 (5)의 (iii)을 $E = \{b\}$에 쓰면 모든 항이 $0$ 이상이므로 $\sum_{j \in B} w_j \ge w_b > 0$이다. (1)과 모으면 $\operatorname{tr} Z - 1 \ge 1 - w_i > 0$이다.
:::

## 예시와 반례

:::example[두 상태 연쇄의 케메니 상수]
$0 < a \le 1$, $0 < b \le 1$이고 $P = \begin{pmatrix} 1 - a & a \\ b & 1 - b \end{pmatrix}$라 합시다. $p_{1,2} = a > 0$, $p_{2,1} = b > 0$이므로 $P$는 에르고딕 연쇄이고, $w = \left(\tfrac{b}{a + b}, \tfrac{a}{a + b}\right)$는 $wP = w$를 만족하는 확률벡터이므로 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)의 하나뿐인 고정 확률벡터입니다. $W$의 두 행은 모두 $w$이고
$$
\begin{aligned}
I_2 - P &= \begin{pmatrix} a & -a \\ -b & b \end{pmatrix} \\
&= (a + b)(I_2 - W)
\end{aligned}
$$
입니다. $W = c_2 w$이고 $wc_2 = I_1$이므로 $W^2 = c_2(wc_2)w = W$이고, 따라서 $(I_2 - W)W = W(I_2 - W) = O$, $(I_2 - W)^2 = I_2 - W$이고, 이것으로 곱을 계산하면
$$
\begin{aligned}
&\bigl((a + b)(I_2 - W) + W\bigr) \\
&\quad \cdot \Bigl(W + \tfrac{1}{a + b}(I_2 - W)\Bigr) = I_2
\end{aligned}
$$
입니다. 따라서 $Z = W + \tfrac{1}{a + b}(I_2 - W)$이고, $\operatorname{tr} W = w_1 + w_2 = 1$, $\operatorname{tr}(I_2 - W) = 2 - 1 = 1$이므로
$$
\operatorname{tr} Z - 1 = 1 + \tfrac{1}{a + b} - 1 = \tfrac{1}{a + b}
$$
입니다. (1)로 확인하면 상태 $1$에서는 $w_2 \mu_{1,2} = \tfrac{a}{a + b} \cdot \tfrac{1}{a} = \tfrac{1}{a + b}$, 상태 $2$에서는 $w_1 \mu_{2,1} = \tfrac{b}{a + b} \cdot \tfrac{1}{b} = \tfrac{1}{a + b}$로 같습니다($\mu_{1,2} = \tfrac{1}{a}$, $\mu_{2,1} = \tfrac{1}{b}$는 [[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]의 확인 질문 '2 × 2 전이행렬의 평균 첫 도달 시간은?'에서 구했습니다).
:::

:::counterexample[출발점 쪽이 아닌 목표 쪽으로 가중합을 하면 상태마다 다르다]
(1)에서 $\mu_{i,j}$의 두 첨자를 바꾼 합 $\sum_k w_k \mu_{k,i}$, 곧 출발점을 $w$로 고르고 목표 $i$를 정한 평균은 $i$에 따라 달라질 수 있습니다. [[mean-first-passage-formula|평균 첫 도달 시간의 공식]]의 예시 '세 상태 연쇄의 근본 행렬로 구한 평균 첫 도달 시간'의 연쇄에서 $w = \left(\tfrac{1}{6}, \tfrac{1}{2}, \tfrac{1}{3}\right)$이고
$$
M = \begin{pmatrix} 0 & 1 & 5 \\ 5 & 0 & 4 \\ 7 & 2 & 0 \end{pmatrix}
$$
이므로
$$
\begin{aligned}
(wM)_1 &= \tfrac{1}{2} \cdot 5 + \tfrac{1}{3} \cdot 7 = \tfrac{29}{6}, \\
(wM)_2 &= \tfrac{1}{6} \cdot 1 + \tfrac{1}{3} \cdot 2 = \tfrac{5}{6}, \\
(wM)_3 &= \tfrac{1}{6} \cdot 5 + \tfrac{1}{2} \cdot 4 = \tfrac{17}{6}
\end{aligned}
$$
로 모두 다릅니다. 반면 (1)의 쪽은 $Mw^T$의 성분이 $\tfrac{1}{2} + \tfrac{5}{3} = \tfrac{13}{6}$, $\tfrac{5}{6} + \tfrac{4}{3} = \tfrac{13}{6}$, $\tfrac{7}{6} + 1 = \tfrac{13}{6}$으로 모두 같고, 공식 항목의 예시의 $Z$로 $\operatorname{tr} Z - 1 = \tfrac{35}{36} + \tfrac{11}{12} + \tfrac{23}{18} - 1 = \tfrac{13}{6}$입니다. (2)로 확인하면 $\tfrac{z_{1,1}}{w_1} - 1 = \tfrac{35}{6} - 1 = \tfrac{29}{6}$입니다.
:::

## 확인 질문

:::check[세 상태를 한 방향으로 도는 연쇄의 케메니 상수는?]
$P = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$이면 [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]의 확인 질문에서 본 것처럼 에르고딕 연쇄이고 모든 $j$에서 $w_j = \tfrac{1}{3}$입니다. 상태 $1$에서는 다음 걸음에 반드시 $2$, 그다음에 반드시 $3$에 가므로 질량이 양수인 첫 도달 경로는 하나씩이고 $\mu_{1,2} = 1$, $\mu_{1,3} = 2$입니다. (1)에 의해 케메니 상수는 $\tfrac{1}{3}(0 + 1 + 2) = 1$입니다.
:::

:::check[(3)의 아래 한계에서 등호가 성립하는 연쇄가 있는가?]
있습니다. 두 상태를 맞바꾸는 행렬, 곧 예시에서 $a = b = 1$이면 케메니 상수는 $\tfrac{1}{2}$이고, $w_1 = \tfrac{1}{2}$이므로 $1 - w_1 = \tfrac{1}{2}$과 같습니다. 이때 $\mu_{1,2} = 1$이어서 (3)의 증명의 부등식 $w_j \mu_{i,j} \ge w_j$가 등식이 됩니다.
:::
