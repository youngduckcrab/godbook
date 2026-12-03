---
title: 평균 귀환 시간 정리
title_en: Mean Recurrence Time Theorem
aliases: [평균 귀환 시간과 고정 확률벡터, mean recurrence time theorem, Kac formula for finite chains]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: 에르고딕 연쇄에서 상태 i 의 평균 귀환 시간은 고정 확률벡터의 i 번째 성분의 역수라는 것을 평균 시간의 행렬 방정식에 고정 확률벡터를 곱해 증명하고, 이중확률행렬이면 평균 귀환 시간이 모두 상태의 개수라는 것을 얻는다.
requires: [real-number-arithmetic, finite-sum-of-vectors, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, transpose, diagonalizable, stochastic-matrix, ergodic-and-regular-chains, fixed-vector-of-a-regular-chain, fixed-vector-of-an-ergodic-chain, mean-first-passage-and-recurrence-times, mean-passage-time-equations]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.5절 Mean First Passage Time for Ergodic Chains, 소절 Mean First Passage Matrix and Mean Recurrence Matrix 의 Theorem 11.15 와 그 증명 (p.455), Corollary 11.1 (p.456), Example 11.25 (p.456); 11.5절 연습문제 5 (p.466); 11.3절 연습문제 8 (p.443)
    checked: original
    note: "출처의 Theorem 11.15(p.455)는 에르고딕 연쇄에서 s_i 의 평균 귀환 시간이 r_i = 1/w_i 라고 진술하고, 식 (11.6) (I − P)M = C − D 의 양변에 w 를 곱해 w(I − P) = 0 으로 wC − wD = 0 을 얻은 뒤 'wC is a row vector with all entries 1 and wD is a row vector with ith entry w_i r_i' 라 하여 증명한다. 이 항목의 (1)과 증명이 이것이고, 기호는 ρ_i 이다. 출처는 그 증명에서 두 행벡터를 (1, 1, …, 1) = (w_1 r_1, w_2 r_2, …, w_n r_n) 으로 적는데, 상태의 개수가 r 이므로 마지막 첨자 n 은 r 이어야 한다. 이 항목은 w(c_r c_r^T) = (wc_r)c_r^T 와 wc_r 이 성분 1 인 1 × 1 행렬이라는 것을 근거로 적었다. Corollary 11.1(p.456)은 w 의 성분이 모두 양수라는 것을 'the values of r_i are finite and so w_i = 1/r_i cannot be 0' 으로 증명한다. 이 사이트에서는 그 사실이 에르고딕 연쇄의 고정 벡터 항목의 (1)에 먼저 있고, 이 항목의 (2)는 같은 결론을 이 정리로 다시 얻는다. (3)은 출처 11.5절 연습문제 5(p.466)가 주사위를 거듭 던질 때 한 눈이 다시 나오기까지의 평균 시간이 6 임을 이 절의 결과로 보이라고 하는 것과 같은 발상이다(모든 성분이 1/6 인 6 × 6 전이행렬은 이중확률행렬이다). 예시 '세 상태 연쇄의 고정 확률벡터를 평균 귀환 시간으로' 는 Example 11.25(p.456)가 미로의 w 의 역수로 평균 귀환 시간을 적는 것의 반대 방향의 계산이다. 반례 '모든 확률벡터가 고정되는 2 × 2 단위행렬' 은 11.3절 연습문제 8(p.443)이 고정 확률벡터가 둘 이상인 3 × 3 행렬을 보이게 하는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, Cor 11.1 증명의 유한성 문장 직접 검색, ρ = 1/w 대조). r = 1 에서 부정확하던 문장 1건과 출처 메모·근거를 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
전이행렬, 확률벡터, 상태와 줄여 쓴 성분 $u_j$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 에르고딕 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것, 이중확률행렬은 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 것이다. 평균 귀환 시간 $\rho_j$는 [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 것이다. 아래에서 $r$은 자연수이고 $P$는 에르고딕 연쇄인 $r \times r$ 전이행렬이며, $w$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)의 하나뿐인 고정 확률벡터이다.

1. (평균 귀환 시간 정리) 모든 상태 $i$에서 $w_i \rho_i = 1$이다. 곧
   $$
   \rho_i = \frac{1}{w_i}
   $$
   이다.
2. (고정 확률벡터를 평균 귀환 시간으로) 모든 상태 $j$에서 $w_j = \tfrac{1}{\rho_j}$이다. 따라서 $w$는 $j$번째 성분이 $\tfrac{1}{\rho_j}$인 $1 \times r$ 행렬이고, $\tfrac{1}{\rho_1} + \cdots + \tfrac{1}{\rho_r} = 1$이며, 모든 $j$에서 $w_j > 0$이다.
3. (이중확률행렬) $P$가 이중확률행렬이면 모든 상태 $i$에서 $\rho_i = r$이다.
:::

:::english
Transition matrices, probability vectors, states and the abbreviated entries $u_j$ are as in the entry on stochastic matrices; ergodic chains are as in the entry on ergodic and regular chains, and doubly stochastic matrices are as in the entry on fixed vectors of a regular chain. The mean recurrence times $\rho_j$ are as in the entry on mean first passage times and mean recurrence times. Below, $r$ is a natural number, $P$ is an $r \times r$ transition matrix which is an ergodic chain, and $w$ is the unique fixed probability vector of (1) in the entry on fixed vectors of an ergodic chain.

1. (Mean recurrence time theorem) For every state $i$ we have $w_i \rho_i = 1$. That is,
   $$
   \rho_i = \frac{1}{w_i}.
   $$
2. (The fixed probability vector from mean recurrence times) For every state $j$ we have $w_j = \tfrac{1}{\rho_j}$. Hence $w$ is the $1 \times r$ matrix whose $j$th entry is $\tfrac{1}{\rho_j}$, $\tfrac{1}{\rho_1} + \cdots + \tfrac{1}{\rho_r} = 1$, and $w_j > 0$ for every $j$.
3. (Doubly stochastic matrices) If $P$ is doubly stochastic, then $\rho_i = r$ for every state $i$.
:::

## 직관

[[law-of-large-numbers-for-ergodic-chains|에르고딕 연쇄의 큰 수의 법칙]]에 따르면 오래 지켜볼 때 연쇄가 상태 $i$에 머무는 시각의 비율은 높은 확률로 $w_i$에 가깝습니다. $i$에 한 번 머물 때마다 다음에 다시 $i$에 오기까지 평균 $\rho_i$걸음이 걸린다면, 긴 시간 $n$ 동안 $i$에 머무는 횟수는 대략 $n / \rho_i$이고 그 비율은 $1 / \rho_i$입니다. 정리는 이 두 비율이 정확히 같다는 것입니다.

다만 이 문단의 "대략"은 증명이 아닙니다. 증명은 시간의 비율을 전혀 쓰지 않고, 평균 시간의 행렬 방정식 $(I_r - P)M = c_r c_r^T - \operatorname{diag}(\rho_1, \dots, \rho_r)$에 왼쪽에서 $w$를 곱하는 계산 한 줄입니다. $wP = w$이므로 왼쪽이 사라지고, 오른쪽에서 $1 = w_i \rho_i$가 남습니다. $M$의 값은 하나도 몰라도 됩니다.

## 증명

:::idea
[[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]의 (3)의 양변에 왼쪽에서 $w$를 곱한다.
:::

:::hint
$w(I_r - P) = w - wP$이고 $wc_r$은 성분이 $1$인 $1 \times 1$ 행렬이다.
:::

:::proof
**(1)의 증명.** [[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]의 (3)에 의해
$$
\begin{aligned}
&(I_r - P) M \\
&\quad = c_r c_r^T - \operatorname{diag}(\rho_1, \dots, \rho_r)
\end{aligned}
$$
이다. 양변에 왼쪽에서 $1 \times r$ 행렬 $w$를 곱한다. [[matrix-product-properties|행렬의 곱의 성질]]의 (1)–(4)와 [[matrix|행렬]]의 (1)에 의해 왼쪽은 $(w - wP)M$이고, [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)에 의해 $wP = w$이므로 $1 \times r$ 영행렬과 $M$의 곱, 곧 $1 \times r$ 영행렬이다([[matrix-product|행렬의 곱]]의 (2)).

오른쪽의 첫 항은 행렬의 곱의 성질의 (1)에 의해 $(wc_r)c_r^T$이다. $w$가 확률벡터이므로 [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (ii)에 의해 $wc_r = I_1$이고, 행렬의 곱의 성질의 (4)에 의해 $I_1 c_r^T = c_r^T$이다. [[transpose|전치행렬]]의 정의에 의해 이것은 모든 성분이 $1$인 $1 \times r$ 행렬이다.

오른쪽의 둘째 항 $w \operatorname{diag}(\rho_1, \dots, \rho_r)$의 $j$번째 성분은 행렬의 곱의 (2)에 의해 $w_1 d_{1,j} + \cdots + w_r d_{r,j}$이다. 여기서 $d_{k,j}$는 $\operatorname{diag}(\rho_1, \dots, \rho_r)$의 $(k, j)$ 성분이고, [[diagonalizable|대각화 가능]]의 정의에 의해 $k = j$이면 $\rho_j$, $k \ne j$이면 $0$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (ii)에 의해 이 합은 $\{1, \dots, r\}$ 위의 합이고, 그 (5)의 (ii)를 $E = \{j\}$에 쓰면 $\{j\}$ 위의 합 $w_j \rho_j$(그 (1)의 (iii))와 $\{1, \dots, r\} - \{j\}$ 위의 합의 합이다. 뒤의 합은 모든 항이 $0$이므로 그 (4)의 (iv)에 의해 $0$이다. 따라서 그 성분은 $w_j \rho_j$이다.

두 변의 $j$번째 성분을 비교하면([[matrix|행렬]]의 (2)) $0 = 1 - w_j \rho_j$, 곧 $w_j \rho_j = 1$이다. 그러면 $w_j \ne 0$이고([[real-number-arithmetic|실수의 계산 법칙]]에서 $0 \cdot \rho_j = 0 \ne 1$), 양변에 $w_j^{-1}$을 곱하면 $\rho_j = \tfrac{1}{w_j}$이다.

**(2)의 증명.** (1)에서 $w_j \rho_j = 1$이고 $\rho_j \ne 0$이므로 같은 방법으로 $w_j = \tfrac{1}{\rho_j}$이다. $w$가 확률벡터이므로 $w_1 + \cdots + w_r = 1$이고, 이것이 $\tfrac{1}{\rho_1} + \cdots + \tfrac{1}{\rho_r} = 1$이다. [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 (2)에 의해 $\rho_j \ge 1 > 0$이므로 그 역수 $w_j$는 양수이다.

**(3)의 증명.** 에르고딕 연쇄의 고정 벡터의 (6)에 의해 모든 $j$에서 $w_j = \tfrac{1}{r}$이므로 (1)에 의해 $\rho_j = r$이다.
:::

## 예시와 반례

:::example[세 상태 연쇄의 고정 확률벡터를 평균 귀환 시간으로]
[[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]의 예시 '세 상태 연쇄의 평균 첫 도달 시간 행렬'에서
$$
P = \begin{pmatrix} 0 & 1 & 0 \\ \tfrac{1}{3} & \tfrac{1}{3} & \tfrac{1}{3} \\ 0 & \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}
$$
의 평균 귀환 시간은 $\rho_1 = 6$, $\rho_2 = 2$, $\rho_3 = 3$이었습니다. (2)에 의해
$$
w = \begin{pmatrix} \tfrac{1}{6} & \tfrac{1}{2} & \tfrac{1}{3} \end{pmatrix}
$$
이고, 실제로 $\tfrac{1}{6} + \tfrac{1}{2} + \tfrac{1}{3} = 1$입니다. $wP$를 직접 계산하면 첫째 성분은 $\tfrac{1}{2} \cdot \tfrac{1}{3} = \tfrac{1}{6}$, 둘째 성분은 $\tfrac{1}{6} + \tfrac{1}{6} + \tfrac{1}{6} = \tfrac{1}{2}$, 셋째 성분은 $\tfrac{1}{6} + \tfrac{1}{6} = \tfrac{1}{3}$이어서 $wP = w$입니다. 상태 $2$를 가장 자주 지나고, 그만큼 그 평균 귀환 시간이 가장 짧습니다.
:::

:::counterexample[모든 확률벡터가 고정되는 2 × 2 단위행렬]
$P = I_2$는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (4)에 의해 에르고딕 연쇄가 아닙니다. 모든 $1 \times 2$ 확률벡터 $v$가 $vI_2 = v$를 만족하므로, 고정 확률벡터가 하나로 정해지지 않습니다. 상태 $1$에서 출발하면 첫 걸음에 반드시 $1$에 머무르므로 처음 다시 $1$에 있는 시각은 늘 $1$인데, 고정 확률벡터 $\begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}$로 $\tfrac{1}{w_1}$을 계산하면 $2$입니다. 에르고딕이 아니면 (1)의 등식은 어느 고정 확률벡터를 쓰느냐에 따라 맞지 않을 수 있습니다.
:::

## 확인 질문

:::check[세 상태를 한 방향으로 도는 행렬의 평균 귀환 시간은?]
$P = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$은 열의 합도 모두 $1$이므로 이중확률행렬이고, $1 \to 2 \to 3 \to 1$로 모든 상태에서 모든 상태로 갈 수 있어 에르고딕 연쇄입니다. (3)에 의해 모든 $i$에서 $\rho_i = 3$입니다. 실제로 어느 상태에서 출발하든 질량이 양수인 첫 도달 경로는 세 걸음 만에 돌아오는 것 하나뿐입니다.
:::

:::check[평균 귀환 시간이 모든 상태에서 같으면 그 값은?]
모든 $j$에서 $\rho_j = c$이면 (2)에 의해 $\tfrac{1}{c} + \cdots + \tfrac{1}{c} = \tfrac{r}{c} = 1$이므로 $c = r$이고, $w$의 모든 성분은 $\tfrac{1}{r}$입니다. $wP = w$의 $j$번째 성분을 [[matrix-product|행렬의 곱]]의 (2)로 쓰면 $\tfrac{1}{r}(p_{1,j} + \cdots + p_{r,j}) = \tfrac{1}{r}$이므로 $P$의 모든 열의 합이 $1$이고, $P$는 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 뜻으로 이중확률행렬입니다. 곧 (3)의 역도 성립합니다.
:::
