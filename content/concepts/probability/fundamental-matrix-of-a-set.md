---
title: 집합에 대한 근본 행렬
title_en: The Fundamental Matrix of a Set
aliases: [N_A, 근본 행렬, fundamental matrix, "(I − Q)의 역행렬"]
kind: definition
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: A 밖의 모든 상태에서 A 에 갈 수 있을 때 I_t − Q_A 가 가역이라는 것을 보이고 그 역행렬 N_A 를 A 에 대한 근본 행렬로 정의한다. N_A 가 Q_A 의 거듭제곱의 급수의 합이고 성분이 0 이상이며, (I_t − Q_A)X = Y 꼴의 방정식의 하나뿐인 해가 N_A Y 이고, N_A R_A 의 행의 합이 1 이라는 것을 증명한다.
requires: [mathematical-induction, real-number-arithmetic, finite-sum-of-vectors, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, power-of-linear-map, invertible-matrix, stochastic-matrix, limit-of-matrix-sequence, neumann-series-of-a-matrix, accessible-states, transition-matrix-outside-a-set, geometric-bound-for-staying-outside]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.2절 Absorbing Markov Chains, 소절 The Fundamental Matrix 의 Theorem 11.4 와 그 증명 (p.418), Definition 11.3 과 Example 11.14 (p.419), 연습문제 22 (p.426), 연습문제 34 (p.431); 11.1절 연습문제 7 (p.414)
    checked: original
    note: "출처의 Theorem 11.4 는 흡수 연쇄에서 I − Q 가 역행렬 N 을 갖고 N = I + Q + Q^2 + ⋯ 이며 N 의 ij 성분이 'the expected number of times the chain is in state s_j, given that it starts in state s_i' 이고 i = j 이면 처음 상태도 센다는 것이다(p.418). 증명의 앞부분은 (I − Q)x = 0 이면 x = Qx 이고 따라서 x = Q^n x 이며 Q^n → 0 이므로 x = 0 이라는 것으로 가역을 보이고, (I − Q)(I + Q + ⋯ + Q^n) = I − Q^{n+1} 에서 n → ∞ 로 N = I + Q + Q^2 + ⋯ 를 얻는다(p.418). Definition 11.3(p.419)은 흡수 연쇄의 N = (I − Q)^{-1} 을 'fundamental matrix' 라 부르고, Example 11.14(p.419)는 술 취한 사람의 걸음의 N 을 계산한다. 이 항목은 흡수 상태의 집합 대신 가정 (H)를 만족하는 아무 집합 A 에 대해 N_A 를 정의하며, 방문 횟수의 해석은 싣지 않는다. 가역과 급수의 합은 이 사이트의 '거듭제곱이 영행렬로 가는 행렬의 노이만 급수' 항목에서 인용하고, 그 항목의 증명이 출처의 위 논법과 같다. (4)의 (i)의 X = Q_A X + Y 꼴은 출처 11.2절 연습문제 34(p.431)가 흡수 확률에 대해 b_ij = p_ij + Σ_k p_ik b_kj 를 행렬로 쓰고 B = NR 을 끌어내라고 하는 것과 같은 발상이고, (4)의 (ii)의 X = XQ_A + Y 꼴은 연습문제 22(b), (c)(p.426)의 x = xQ + d 와 같은 꼴이다. 반례 '가정 (H)가 없으면 역행렬이 없다' 의 P = I₂ 는 11.1절 연습문제 7(p.414)의 첫째 행렬이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 유한열 항목 메모의 출처 주장('countabl' 등 세 검색어 22건)을 다시 찾아 표본 확인했다."
added: 2026-12-03
---

:::statement
전이행렬, 성분별 순서 $\le$, $\ge O$와 $c_m$은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 가역과 역행렬은 [[invertible-matrix|가역행렬]]의 것이다. 행렬의 급수와 그 합 $\sum_{n=0}^{\infty}$, 부분합 $I_t + Q + \cdots + Q^N$은 [[limit-of-matrix-sequence|행렬열의 극한]]과 [[neumann-series-of-a-matrix|거듭제곱이 영행렬로 가는 행렬의 노이만 급수]]의 것이다. $s$, $t$, $\tau$, $Q_A$, $R_A$와 $A$ 밖의 상태는 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 것이고, 가정 (H)는 [[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]의 것이다. 아래에서 $r$은 자연수, $P$는 $r \times r$ 전이행렬, $A$는 $\{1, \dots, r\}$의 부분집합이고 $t \ge 1$이며 (H), 곧 $A$ 밖의 모든 상태에서 $A$에 갈 수 있다는 것을 가정한다.

**근본 행렬.** 아래 (1)에 의해 $I_t - Q_A$는 가역이다. 그 역행렬 $(I_t - Q_A)^{-1}$을 $N_A$로 쓰고 **$A$에 대한 근본 행렬**(fundamental matrix)이라 한다. $N_A$는 $P$에 따라 정해지며, $P$는 문맥에서 정해진다.

다음이 성립한다.

1. (가역) $I_t - Q_A$는 가역이다.
2. (급수)
   - (i) $0$ 이상인 모든 정수 $N$에서 $I_t + Q_A + \cdots + Q_A^N = N_A (I_t - Q_A^{N+1})$이고, 행렬의 급수 $\sum_{n=0}^{\infty} Q_A^n$은 수렴하며 그 합은 $N_A$이다.
   - (ii) $q$가 자연수이고 $Y$가 $t \times q$ 행렬이면 행렬의 급수 $\sum_{n=0}^{\infty} Q_A^n Y$는 수렴하고 그 합은 $N_A Y$이다.
   - (iii) 특히 모든 $k \in \{1, \dots, t\}$에서, $n$에서의 값이 $(Q_A^n c_t)_k$인 0부터 번호가 붙은 수열의 급수는 수렴하고 그 합은 $(N_A c_t)_k$이다.
3. (성분이 $0$ 이상) $0$ 이상인 모든 정수 $N$에서 $O \le I_t + Q_A + \cdots + Q_A^N \le N_A$이고, $N_A \ge I_t \ge O$이다. $q$가 자연수이고 $Y$가 $t \times q$ 행렬이며 $Y \ge O$이면 $N_A Y \ge O$이다.
4. (방정식) $q$가 자연수라 하자.
   - (i) $X$, $Y$가 $t \times q$ 행렬이면, $(I_t - Q_A)X = Y$인 것은 정확히 $X = N_A Y$일 때이고, 또 정확히 $X = Q_A X + Y$일 때이다.
   - (ii) $X$, $Y$가 $q \times t$ 행렬이면, $X(I_t - Q_A) = Y$인 것은 정확히 $X = Y N_A$일 때이고, 또 정확히 $X = X Q_A + Y$일 때이다.
5. (한 단계 식) $N_A = I_t + Q_A N_A = I_t + N_A Q_A$이다.
6. ($R_A$와의 곱) (H)에서 $s \ge 1$이고, $N_A R_A \ge O$이며 $N_A R_A c_s = c_t$이다. 곧 $N_A R_A$의 각 행은 확률벡터이다.
:::

:::english
Transition matrices, the entrywise order $\le$, $\ge O$ and $c_m$ are as in the entry on probability vectors and transition matrices, and invertibility and inverse matrices are as in the entry on invertible matrices. Series of matrices and their sums $\sum_{n=0}^{\infty}$, and partial sums $I_t + Q + \cdots + Q^N$, are as in the entries on limits of sequences of matrices and on the Neumann series. $s$, $t$, $\tau$, $Q_A$, $R_A$ and states outside $A$ are as in the entry on the transition matrix restricted outside a set, and the assumption (H) is that of the entry on the geometric bound for staying outside. Below, $r$ is a natural number, $P$ an $r \times r$ transition matrix and $A$ a subset of $\{1, \dots, r\}$ with $t \ge 1$, and we assume (H): from every state outside $A$ one can go to $A$.

**Fundamental matrix.** By (1) below, $I_t - Q_A$ is invertible. Its inverse $(I_t - Q_A)^{-1}$ is denoted $N_A$ and called the **fundamental matrix for $A$**. It depends on $P$, which is fixed by the context.

The following hold.

1. (Invertible) $I_t - Q_A$ is invertible.
2. (Series)
   - (i) For every integer $N \ge 0$, $I_t + Q_A + \cdots + Q_A^N = N_A (I_t - Q_A^{N+1})$, and the series of matrices $\sum_{n=0}^{\infty} Q_A^n$ converges with sum $N_A$.
   - (ii) If $q$ is a natural number and $Y$ a $t \times q$ matrix, the series $\sum_{n=0}^{\infty} Q_A^n Y$ converges and its sum is $N_A Y$.
   - (iii) In particular, for every $k \in \{1, \dots, t\}$ the series of the sequence indexed from $0$ whose value at $n$ is $(Q_A^n c_t)_k$ converges, with sum $(N_A c_t)_k$.
3. (Nonnegative entries) For every integer $N \ge 0$, $O \le I_t + Q_A + \cdots + Q_A^N \le N_A$, and $N_A \ge I_t \ge O$. If $q$ is a natural number, $Y$ a $t \times q$ matrix and $Y \ge O$, then $N_A Y \ge O$.
4. (Equations) Let $q$ be a natural number.
   - (i) For $t \times q$ matrices $X$, $Y$: $(I_t - Q_A)X = Y$ exactly when $X = N_A Y$, and exactly when $X = Q_A X + Y$.
   - (ii) For $q \times t$ matrices $X$, $Y$: $X(I_t - Q_A) = Y$ exactly when $X = Y N_A$, and exactly when $X = X Q_A + Y$.
5. (One-step identity) $N_A = I_t + Q_A N_A = I_t + N_A Q_A$.
6. (Product with $R_A$) Under (H), $s \ge 1$, $N_A R_A \ge O$ and $N_A R_A c_s = c_t$; that is, every row of $N_A R_A$ is a probability vector.
:::

## 직관

실수 $q$가 $0 \le q < 1$이면 $1 + q + q^2 + \cdots = \frac{1}{1 - q}$입니다. $N_A$는 이것을 행렬로 옮긴 것이고, $Q_A^n$이 영행렬로 간다는 [[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]의 (4)가 $|q| < 1$의 몫을 합니다. (2)의 (i)에 의해 $N_A$의 $(k, l)$ 성분은 $\tau(k)$에서 출발해 $A$ 밖에 머물며 $\tau(l)$에 있는 경로의 무게를 모든 단계 수 $n$에 걸쳐 더한 값입니다([[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (3)의 (i)). 출처는 흡수 연쇄에서 이것을 "흡수되기 전 그 상태에 머무는 횟수의 기댓값"으로 읽는데, 그 읽기에는 확률공간이 필요해 이 항목은 행렬의 사실만 다룹니다.

(4)는 $X = Q_A X + Y$ 꼴의 방정식이 해를 정확히 하나 갖는다는 것입니다. "한 단계 움직인 뒤의 값에 이번 단계의 몫을 더한다"는 꼴의 식은 첫걸음으로 나누어 얻는 식들의 공통된 모양이어서, 그런 식을 세우기만 하면 답이 $N_A Y$로 정해집니다. (6)의 $N_A R_A$는 $\sum_n Q_A^n R_A$이므로 $A$ 밖에 머물다가 한 걸음에 $A$의 각 상태로 들어가는 경로의 무게를 모은 것이고, 각 행의 합이 $1$이라는 것은 (H) 아래에서 그 무게가 빠짐없이 $A$에 들어간다는 뜻입니다.

## 증명

:::idea
[[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]의 (4)로 $(Q_A^n)_{n \ge 0}$이 $O$로 수렴하므로 [[neumann-series-of-a-matrix|노이만 급수]]의 (1)–(3)을 $Q_A$에 쓴다. 나머지는 역행렬을 양쪽에 곱하는 계산이다.
:::

:::hint
(6)은 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (2)의 (ii)의 $Q_A c_t + R_A c_s = c_t$를 $R_A c_s = (I_t - Q_A) c_t$로 고쳐 쓰고 (4)를 쓰라.
:::

:::proof
행렬의 곱의 결합법칙, 분배법칙, 단위행렬은 [[matrix-product-properties|행렬의 곱의 성질]]의 (1), (2), (4)이고, 역행렬 $N_A$는 [[invertible-matrix|가역행렬]]의 (1)에 의해 $(I_t - Q_A) N_A = N_A (I_t - Q_A) = I_t$를 만족한다. 아래에서 $Q = Q_A$, $I = I_t$로 줄여 쓴다.

[[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]의 (4)에 의해 (H) 아래에서 0부터 번호가 붙은 행렬열 $(Q^n)_{n \ge 0}$은 $O$로 수렴한다.

**(1)–(3)의 증명.** [[neumann-series-of-a-matrix|거듭제곱이 영행렬로 가는 행렬의 노이만 급수]]의 (1), (2), (3)을 자연수 $t$와 $t \times t$ 행렬 $Q$에 쓰면 $I - Q$는 가역이고, (2)의 (i)과 (3)의 앞부분이 그대로 나온다. $Q \ge O$는 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (2)의 (i)이다.

(2)의 (ii): $0$ 이상인 정수 $N$에 대하여 $Q^0 Y + Q^1 Y + \cdots + Q^N Y = (I + Q + \cdots + Q^N) Y$임을 $N$에 대한 [[mathematical-induction|수학적 귀납법]]과 분배법칙으로 얻는다(합은 [[finite-sum-of-vectors|벡터의 유한 합]]의 것이다). [[limit-of-matrix-sequence|행렬열의 극한]]의 (2)의 (iii)에 의해 오른쪽의 행렬열은 $N_A Y$로 수렴하므로 급수 $\sum_{n=0}^{\infty} Q^n Y$는 수렴하고 합은 $N_A Y$이다.

(2)의 (iii): (ii)를 $q = 1$, $Y = c_t$에 쓰고, 행렬열의 극한의 (3)의 (ii)로 $(k, 1)$ 성분을 읽는다.

(3)의 뒷부분: $Y \ge O$이고 $N_A \ge O$이므로 [[stochastic-matrix|확률벡터와 전이행렬]]의 (4)의 (ii)에 의해 $N_A Y \ge O$이다.

**(4)의 증명.** (i) $(I - Q)X = Y$이면 왼쪽에 $N_A$를 곱해 $X = N_A (I - Q) X = N_A Y$이다. 거꾸로 $X = N_A Y$이면 $(I - Q)X = (I - Q) N_A Y = Y$이다. 또 분배법칙에 의해 $(I - Q)X = X - QX$이므로, $(I - Q)X = Y$인 것은 정확히 $X - QX = Y$, 곧 $X = QX + Y$일 때이다. (ii)도 오른쪽에 $N_A$를 곱해 같은 방법으로 얻는다.

**(5)의 증명.** (4)의 (i)을 $q = t$, $X = N_A$, $Y = I$에 쓰면 $(I - Q) N_A = I$이므로 $N_A = Q N_A + I$이다. (4)의 (ii)를 같은 $X$, $Y$에 쓰면 $N_A = N_A Q + I$이다.

**(6)의 증명.** 밖에 머물 확률의 기하 어림의 (2)에 의해 (H)에서 $s \ge 1$이므로 $R_A$가 정해진다. 집합 밖으로 제한한 행렬의 (2)의 (ii)에 의해 $R_A \ge O$이고 $Q c_t + R_A c_s = c_t$이므로 $R_A c_s = c_t - Q c_t = (I - Q) c_t$이다. (4)의 (i)($q = 1$, $X = c_t$, $Y = R_A c_s$)에 의해 $c_t = N_A R_A c_s$이다. (3)에 의해 $N_A R_A \ge O$이다. 각 행이 확률벡터라는 것은 확률벡터와 전이행렬의 (1)의 (ii)를 $1 \times s$ 행렬인 각 행에 쓴 것이다.
:::

## 예시와 반례

:::example[네 상태의 예에서 N_A]
[[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 예시 '상태가 넷이고 목적지가 둘인 경우'에서 $Q_A = \begin{pmatrix} 1/2 & 1/4 \\ 1/3 & 1/3 \end{pmatrix}$이므로
$$
I_2 - Q_A = \begin{pmatrix} 1/2 & -1/4 \\ -1/3 & 2/3 \end{pmatrix}
$$
이고
$$
N_A = \begin{pmatrix} 8/3 & 1 \\ 4/3 & 2 \end{pmatrix}
$$
입니다. 곱해 보면 $(I_2 - Q_A) N_A = I_2$이고 $N_A (I_2 - Q_A) = I_2$입니다. 예컨대 $(I_2 - Q_A) N_A$의 첫 행과 첫 열은 $\frac{1}{2} \cdot \frac{8}{3} - \frac{1}{4} \cdot \frac{4}{3} = \frac{4}{3} - \frac{1}{3} = 1$입니다. $N_A \ge I_2$이고, $N_A c_2 = (\frac{11}{3}, \frac{10}{3})$이며
$$
N_A R_A = \begin{pmatrix} 2/3 & 1/3 \\ 1/3 & 2/3 \end{pmatrix}
$$
의 각 행의 합은 $1$입니다. (5)도 확인할 수 있습니다. $Q_A N_A = \begin{pmatrix} 5/3 & 1 \\ 4/3 & 1 \end{pmatrix}$이고 여기에 $I_2$를 더하면 $N_A$입니다.
:::

:::counterexample[가정 (H)가 없으면 역행렬이 없다]
$r = 2$, $P = I_2$, $A = \{2\}$이면 $t = 1$, $\tau(1) = 1$이고 $Q_A = (1)$입니다. $I_1 - Q_A = (0)$은 가역이 아닙니다. $1 \times 1$ 행렬 $(0)$에 무엇을 곱해도 $(0)$이어서 $I_1 = (1)$이 되지 않기 때문입니다. 상태 $1$에서는 $1$에 머물기만 하므로 $A$에 갈 수 없고, (H)가 성립하지 않습니다. 이 예에서는 $Q_A^n = (1)$이 $O$로 가지 않고 급수 $\sum_n Q_A^n$도 수렴하지 않습니다.
:::

## 확인 질문

:::check[A 밖의 상태가 하나이면 N_A 는?]
$t = 1$, $\tau(1) = i$이면 $Q_A = (p_{i,i})$이고 (H)는 $p_{i,i} < 1$입니다([[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]의 확인 질문). 그러면 $I_1 - Q_A = (1 - p_{i,i})$이고 $N_A = \bigl(\frac{1}{1 - p_{i,i}}\bigr)$입니다. 등비급수 $1 + p_{i,i} + p_{i,i}^2 + \cdots$의 합과 같습니다.
:::

:::check[Q_A 가 영행렬이면 N_A 는?]
$Q_A = O$이면 $A$ 밖의 모든 상태에서 한 단계에 반드시 $A$로 가므로 (H)가 성립하고, $I_t - Q_A = I_t$이므로 $N_A = I_t$입니다. (6)은 $R_A c_s = c_t$, 곧 $R_A$의 각 행의 합이 $1$이라는 것이 됩니다. [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 반례 '거듭제곱을 먼저 하고 제한한 것과 다른 예'의 $Q_A$가 이런 경우입니다.
:::
