---
title: 평균 첫 도달 시간과 평균 귀환 시간
title_en: Mean First Passage Times and Mean Recurrence Times
aliases: [평균 첫 도달 시간, 평균 귀환 시간, 평균 첫 도달 시간 행렬, mean first passage time, mean recurrence time, mean first passage matrix]
kind: definition
field: probability
msc: ["60J10"]
level: undergrad
summary: 에르고딕 연쇄에서는 한 상태로 이루어진 집합의 첫 도달 경로 공간이 모든 출발 상태에 대해 있다는 것을 보이고, 상태 i 에서 j 로 가는 평균 첫 도달 시간과 j 의 평균 귀환 시간을 도달 시각의 기댓값으로 정의한 뒤, 이것들이 1 이상의 실수이고 그 집합에 대한 근본 행렬로 구해진다는 것을 증명한다.
requires: [set, set-operations, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, power-of-linear-map, stochastic-matrix, accessible-states, ergodic-and-regular-chains, expectation, transition-matrix-outside-a-set, fundamental-matrix-of-a-set, first-hitting-path-space, first-step-equations]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.5절 Mean First Passage Time for Ergodic Chains 첫머리 (p.452–453), 소절 Mean First Passage Time 의 Definition 11.7 (p.453)과 Example 11.24 (p.453–454), 소절 Mean Recurrence Time 의 Definition 11.8 (p.454), Corollary 11.1 의 증명 (p.456); 11.5절 연습문제 6, 7 (p.467); 11.3절 소절 Regular Markov Chains 둘째 문단 (p.434), 연습문제 1 (p.442), 7 (p.443)
    checked: original
    note: "출처의 Definition 11.7(p.453)은 에르고딕 연쇄가 s_i 에서 출발했을 때 s_j 에 처음 닿기까지의 단계 수의 기댓값을 mean first passage time m_ij 라 하고 'By convention m_ii = 0' 이라 적으며, Definition 11.8(p.454)은 s_i 에서 출발해 처음 s_i 로 돌아오기까지의 단계 수의 기댓값을 mean recurrence time r_i 라 한다. 이 항목은 이 강의에서 r 이 상태의 개수이고 m_{i,n} 이 경로 공간의 확률 질량 함수이므로 기호를 μ_{i,j}, ρ_j 로 바꿨다. 출처는 11.5절 첫머리(p.452–453)에서 s_j 를 흡수 상태로 바꾼 새 연쇄가 'will behave exactly like the original chain up to the first time that state s_j is reached' 라고 말로 설명하고 그 새 연쇄의 근본 행렬 N 과 Nc 로 m_ij 를 읽는다. 이 항목은 처음부터 원래 연쇄의 첫 도달 경로 공간에서 정의하므로 새 연쇄를 만들지 않는다. 그 새 연쇄의 Q 는 P 에서 s_j 의 행과 열을 뺀 행렬이므로, Example 11.24 처럼 남은 상태를 작은 번호부터 늘어놓으면 새 연쇄의 근본 행렬은 (3)의 N_A(A = {j})와 같은 행렬이다. 출처는 m_ij 와 r_i 가 유한하다는 것을 따로 증명하지 않고 기댓값으로 다루며, 11.5절 첫머리(p.452)는 에르고딕 연쇄가 'will eventually reach state s_j' 라고만 적고, Corollary 11.1 의 증명(p.456)은 'We know that the values of r_i are finite' 라고만 적는다. 이 항목의 (1), (2)는 첫걸음 방정식 항목의 (2)로 유한함과 1 이상임을 보인다. 출처의 Definition 11.8 바로 앞 문단(p.454)은 '어느 상태에서든 결국 s_i 로 돌아와야 한다'를 'It is clear that we must return' 이라 적는다. 이 항목의 (1)이 그 자리이다. 예시 '세 상태 연쇄에서 상태 3 까지의 평균 첫 도달 시간'은 출처 Example 11.24(p.453–454)가 미로의 가운데 칸을 흡수 상태로 바꿔 N 과 Nc 를 구하는 것과 같은 방법이고, 11.5절 연습문제 6(p.467)은 오즈의 날씨에서 비를 흡수 상태로 바꾼 N 을 구하게 한다. 확인 질문 '두 상태를 맞바꾸는 2 × 2 행렬에서 μ₁₂ 와 ρ₁ 은?'의 행렬은 출처 Example 11.16(p.433)의 행렬과 같다. 11.5절 연습문제 7(p.467)의 (d) 도 다른 미로에서 방 5 에 처음 닿기까지의 평균 걸음 수를 묻는다. 반례 '상태 2 에 갈 수 없는 상태가 있는 2 × 2 행렬' 의 행렬은 11.3절 소절 Regular Markov Chains 둘째 문단(p.434)의 흡수 연쇄의 예, 11.3절 연습문제 7(p.443)의 a = 0, b = 1/2 인 행렬과 같다. 확인 질문 '평균 귀환 시간이 2 보다 작을 수 있는가?' 의 행렬은 11.3절 연습문제 1(p.442)의 (b) 의 행렬과 같다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, Cor 11.1 증명의 유한성 문장 직접 검색, ρ = 1/w 대조). r = 1 에서 부정확하던 문장 1건과 출처 메모·근거를 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
전이행렬, 상태, 성분별 순서 $\le$, $\ge O$와 모든 성분이 $1$인 $m \times 1$ 행렬 $c_m$은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고($m$은 자연수), "$i$에서 $j$로 갈 수 있다"와 "집합에 갈 수 있다"는 [[accessible-states|갈 수 있는 상태]]의 것, 에르고딕 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이다. 첫 도달 경로 공간 $(\mathcal{H}_i^A, m_i^A)$, 그 기댓값 $\mathbb{E}_i^A$와 도달 시각 $T$는 [[first-hitting-path-space|첫 도달 경로 공간]]의 것이고, $t$, $\tau$와 $A$ 밖의 상태는 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 것, 근본 행렬 $N_A$는 [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 것이다. 기댓값이 있다는 것은 [[expectation|기댓값]]의 것이다. 아래에서 $r$은 자연수이고 $P$는 에르고딕 연쇄인 $r \times r$ 전이행렬이다.

**평균 첫 도달 시간.** 아래 (1)에 의해 모든 상태 $i$, $j$에서 $i$에서 시작하는 $\{j\}$의 첫 도달 경로 공간 위의 도달 시각의 기댓값 $\mathbb{E}_i^{\{j\}}(T)$는 실수이다. $i \ne j$일 때 $\mu_{i,j} = \mathbb{E}_i^{\{j\}}(T)$로 쓰고 **$i$에서 $j$로 가는 평균 첫 도달 시간**(mean first passage time)이라 한다. 상태 $j$마다 $\mu_{j,j} = 0$으로 둔다.

**평균 귀환 시간.** 상태 $j$에 대하여 $\rho_j = \mathbb{E}_j^{\{j\}}(T)$로 쓰고 **$j$의 평균 귀환 시간**(mean recurrence time)이라 한다. 곧 $j$에서 출발해 $1$ 이상인 시각 가운데 처음으로 다시 $j$에 있는 시각의 기댓값이다. $\mu_{j,j}$는 $\mathbb{E}_j^{\{j\}}(T)$가 아니다.

**평균 첫 도달 시간 행렬.** $(i, j)$ 성분이 $\mu_{i,j}$인 $r \times r$ 행렬을 $M$으로 쓰고 **평균 첫 도달 시간 행렬**(mean first passage matrix)이라 한다. $\mu_{i,j}$, $\rho_j$와 $M$은 $P$에 따라 정해지며, $P$는 문맥에서 정해진다.

다음이 성립한다.

1. (첫 도달 경로 공간) 모든 상태 $j$에서, $\{j\}$ 밖의 모든 상태에서 $\{j\}$에 갈 수 있다. 따라서 모든 상태 $i$, $j$에서 $i$에서 시작하는 $\{j\}$의 첫 도달 경로 공간 $(\mathcal{H}_i^{\{j\}}, m_i^{\{j\}})$은 이산 확률공간이고, 그 위에서 $T$의 기댓값이 있다.
2. (1 이상의 실수) $i \ne j$인 모든 상태 $i$, $j$에서 $\mu_{i,j} \ge 1$이고, 모든 상태 $j$에서 $\rho_j \ge 1$이다. $M$의 대각성분은 모두 $0$이다.
3. (근본 행렬로 구하기) $r \ge 2$이고 $j$가 상태이며 $A = \{j\}$라 하자. 그러면 $t = r - 1$이고, $A$ 밖의 모든 상태는 어떤 $\kappa \in \{1, \dots, r - 1\}$에 대해 $\tau(\kappa)$이다. $i = \tau(\kappa)$이면
   $$
   \mu_{i,j} = (N_A c_{r-1})_\kappa
   $$
   이고,
   $$
   \rho_j = 1 + \sum_{l=1}^{r-1} p_{j,\tau(l)} \, \mu_{\tau(l),j}
   $$
   이다.
4. (상태가 하나) $r = 1$이면 $M$은 $1 \times 1$ 영행렬이고 $\rho_1 = 1$이다.
:::

:::english
Probability vectors, transition matrices, states, the entrywise order $\le$, $\ge O$, and the $m \times 1$ matrix $c_m$ all of whose entries are $1$ are as in the entry on stochastic matrices ($m$ a natural number); "it is possible to go from $i$ to $j$" and "it is possible to go to a set" are as in the entry on accessible states; ergodic chains are as in the entry on ergodic and regular chains. The first-hitting path space $(\mathcal{H}_i^A, m_i^A)$, its expectation $\mathbb{E}_i^A$ and the hitting time $T$ are as in the entry on the first-hitting path space; $t$, $\tau$ and the states outside $A$ are as in the entry on the matrix restricted outside a set; the fundamental matrix $N_A$ is as in the entry on the fundamental matrix of a set. "The expectation exists" is as in the entry on expectation. Below, $r$ is a natural number and $P$ is an $r \times r$ transition matrix which is an ergodic chain.

**Mean first passage time.** By (1) below, for all states $i$, $j$ the expectation $\mathbb{E}_i^{\{j\}}(T)$ of the hitting time on the first-hitting path space of $\{j\}$ starting at $i$ is a real number. For $i \ne j$ we write $\mu_{i,j} = \mathbb{E}_i^{\{j\}}(T)$ and call it the **mean first passage time** from $i$ to $j$. For every state $j$ we set $\mu_{j,j} = 0$.

**Mean recurrence time.** For a state $j$ we write $\rho_j = \mathbb{E}_j^{\{j\}}(T)$ and call it the **mean recurrence time** of $j$. That is, it is the expectation of the first time, among the times $\ge 1$, at which a chain started at $j$ is again at $j$. The number $\mu_{j,j}$ is not $\mathbb{E}_j^{\{j\}}(T)$.

**Mean first passage matrix.** The $r \times r$ matrix whose $(i, j)$ entry is $\mu_{i,j}$ is written $M$ and is called the **mean first passage matrix**. The numbers $\mu_{i,j}$, $\rho_j$ and the matrix $M$ depend on $P$, which is fixed by the context.

The following hold.

1. (First-hitting path spaces) For every state $j$, it is possible to go to $\{j\}$ from every state outside $\{j\}$. Hence for all states $i$, $j$ the first-hitting path space $(\mathcal{H}_i^{\{j\}}, m_i^{\{j\}})$ of $\{j\}$ starting at $i$ is a discrete probability space, and the expectation of $T$ on it exists.
2. (Real numbers at least $1$) For all states $i \ne j$ we have $\mu_{i,j} \ge 1$, and for every state $j$ we have $\rho_j \ge 1$. All diagonal entries of $M$ are $0$.
3. (Computation by the fundamental matrix) Let $r \ge 2$, let $j$ be a state and $A = \{j\}$. Then $t = r - 1$, and every state outside $A$ equals $\tau(\kappa)$ for some $\kappa \in \{1, \dots, r - 1\}$. If $i = \tau(\kappa)$, then
   $$
   \mu_{i,j} = (N_A c_{r-1})_\kappa
   $$
   and
   $$
   \rho_j = 1 + \sum_{l=1}^{r-1} p_{j,\tau(l)} \, \mu_{\tau(l),j}.
   $$
4. (One state) If $r = 1$, then $M$ is the $1 \times 1$ zero matrix and $\rho_1 = 1$.
:::

## 직관

연쇄가 상태 $j$를 처음 만날 때까지 몇 걸음이 걸리는지는 우연에 달려 있지만, 그 평균은 하나의 수입니다. 방 여러 개를 한 걸음에 한 방씩 무작위로 옮겨 다니는 사람을 떠올려 봅시다. 다른 방 $i$에서 출발해 $j$번 방에 처음 들어서기까지 걸음 수의 평균이 평균 첫 도달 시간이고, $j$번 방에서 출발해 다시 $j$번 방에 있게 되기까지의 평균이 평균 귀환 시간입니다. 비유의 "걸음 수"는 도달 시각 $T$에, "출발한 방"은 첫 도달 경로 공간의 시작 상태에 해당합니다.

두 경우 모두 셈은 시각 $1$부터 합니다. 그래서 $j$에서 출발하면 시각 $0$에 이미 $j$에 있어도 그것을 도달로 치지 않고, $\rho_j$는 적어도 $1$입니다. 반면 $\mu_{j,j} = 0$은 "이미 $j$에 있으면 기다릴 것이 없다"는 약속이고, 도달 시각의 기댓값이 아닙니다. 이 약속은 행렬 $M$의 대각성분을 채우기 위한 것으로, 뒤의 방정식이 $i = j$인 칸에서 $\rho_j$와 이어지게 해 줍니다.

에르고딕이라는 가정은 (1)을 보이는 데 쓰이고, (2)–(4)는 (1)을 거쳐 그 가정에 기댑니다. 모든 상태에서 $j$로 갈 수 있으므로 첫 도달 경로들의 질량의 합이 $1$이 되어 확률공간이 생기고, 그다음은 3단원의 첫걸음 방정식과 근본 행렬이 값을 계산해 줍니다.

## 성질의 증명

:::proof
**(1)의 증명.** $j$를 상태, $A = \{j\}$로 두고 $x$를 $A$ 밖의 상태라 하자. $P$가 에르고딕 연쇄이므로 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 정의에 의해 $x$에서 $j$로 갈 수 있고, $j \in A$이므로 [[accessible-states|갈 수 있는 상태]]의 "집합에 갈 수 있다"의 정의에 의해 $x$에서 $A$에 갈 수 있다. 곧 $A$ 밖의 모든 상태에서 $A$에 갈 수 있으므로 [[first-hitting-path-space|첫 도달 경로 공간]]의 (4)에 의해 모든 상태 $i$에서 $(\mathcal{H}_i^A, m_i^A)$는 이산 확률공간이다. 같은 가정 아래 [[first-step-equations|첫걸음 방정식]]의 (2)에 의해 모든 상태 $i$에서 $T$의 기댓값이 있고, 따라서 [[expectation|기댓값]]의 정의에 의해 $\mathbb{E}_i^A(T)$는 실수이다.

**(2), (3), (4)의 증명.** $j$를 상태, $A = \{j\}$라 하자. (1)에 의해 첫걸음 방정식의 가정이 성립한다. [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (1)의 (i)에 의해 $s + t = r$이고 $s = |A| = 1$이므로 $t = r - 1$이다.

$r = 1$이면 $t = 0$이므로 첫걸음 방정식의 (2)에 의해 $\rho_1 = \mathbb{E}_1^{\{1\}}(T) = 1 \ge 1$이다. 상태는 $1$ 하나뿐이므로 $i \ne j$인 상태의 쌍은 없고, $M$의 유일한 성분은 $\mu_{1,1} = 0$이다. 이것으로 $r = 1$일 때의 (2)와 (4)가 증명되었다.

$r \ge 2$라 하자. 그러면 $t = r - 1 \ge 1$이고, 집합 밖으로 제한한 행렬의 (1)의 (i)에 의해 $\tau : \{1, \dots, t\} \to \{1, \dots, r\} - A$는 전단사이다. 따라서 $A$ 밖의 상태 $i$, 곧 $i \ne j$인 상태마다 $\tau(\kappa) = i$인 $\kappa \in \{1, \dots, r - 1\}$가 있다([[injective-surjective-bijective|전사]]). 이때 첫걸음 방정식의 (2)에 의해
$$
\mu_{i,j} = \mathbb{E}_i^A(T) = (N_A c_t)_\kappa
$$
이다. 이것이 (3)의 첫 등식이다. [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 (3)에 의해 $N_A \ge I_t$이고 $c_t \ge O$이므로, [[stochastic-matrix|확률벡터와 전이행렬]]의 (4)의 (i)에 의해 $I_t c_t \le N_A c_t$이다. [[matrix-product-properties|행렬의 곱의 성질]]에 의해 $I_t c_t = c_t$이므로 모든 $l \in \{1, \dots, t\}$에서 $1 \le (N_A c_t)_l$이다. 특히 $\mu_{i,j} \ge 1$이다.

첫걸음 방정식의 (2)를 $A$ 안의 상태 $i = j$에 쓰면
$$
\rho_j = 1 + \sum_{l=1}^{t} p_{j,\tau(l)} (N_A c_t)_l
$$
이다. 각 $l$에서 $\tau(l) \ne j$이므로 앞 문단을 $i = \tau(l)$, $\kappa = l$에 쓰면 $(N_A c_t)_l = \mu_{\tau(l),j}$이고, 이것이 (3)의 둘째 등식이다. $P$가 전이행렬이므로 $p_{j,\tau(l)} \ge 0$이고 $(N_A c_t)_l \ge 1 > 0$이므로, [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iv)에 의해 각 항은 $0$ 이상이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (i)과 (4)의 (ii)에 의해 합은 $0$ 이상이고, 실수의 순서의 성질의 (2)의 (i)에 의해 $\rho_j \ge 1$이다.

마지막으로 $M$의 $(j, j)$ 성분은 정의에 의해 $\mu_{j,j} = 0$이다.
:::

## 예시와 반례

:::example[세 상태 연쇄에서 상태 3 까지의 평균 첫 도달 시간]
$$
P = \begin{pmatrix} 0 & 1 & 0 \\ \tfrac{1}{3} & \tfrac{1}{3} & \tfrac{1}{3} \\ 0 & \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}
$$
이라 합시다. 행의 합이 모두 $1$이고 성분이 $0$ 이상이므로 전이행렬입니다. $p_{1,2}$, $p_{2,1}$, $p_{2,3}$, $p_{3,2}$가 양수이고 $P^1 = P$이므로 이 네 쌍은 한 단계로 갈 수 있습니다. [[accessible-states|갈 수 있는 상태]]의 (1)(자기 자신)과 (2)(상태 $2$를 거치기)에 의해 모든 상태에서 모든 상태로 갈 수 있고, $P$는 에르고딕 연쇄입니다.

$A = \{3\}$이면 $A$ 밖의 상태는 $1$, $2$이고 크기순 나열은 $\tau(1) = 1$, $\tau(2) = 2$입니다. 그러면
$$
\begin{gathered}
I_2 - Q_A = \begin{pmatrix} 1 & -1 \\ -\tfrac{1}{3} & \tfrac{2}{3} \end{pmatrix}, \\
N_A = \begin{pmatrix} 2 & 3 \\ 1 & 3 \end{pmatrix}
\end{gathered}
$$
입니다. 실제로 두 행렬을 곱하면 $I_2$가 나옵니다. $N_A c_2$의 성분은 $5$, $4$이므로 (3)에 의해 $\mu_{1,3} = 5$, $\mu_{2,3} = 4$이고,
$$
\begin{aligned}
\rho_3 &= 1 + p_{3,1} \mu_{1,3} + p_{3,2} \mu_{2,3} \\
&= 1 + 0 \cdot 5 + \tfrac{1}{2} \cdot 4 = 3
\end{aligned}
$$
입니다. $\mu_{1,3} = \mu_{2,3} + 1$인 것은 상태 $1$에서 첫 걸음에 반드시 $2$로 가기 때문입니다.
:::

:::counterexample[상태 2 에 갈 수 없는 상태가 있는 2 × 2 행렬]
$$
P = \begin{pmatrix} 1 & 0 \\ \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}
$$
은 전이행렬이지만 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (4)에 의해 에르고딕 연쇄가 아닙니다. 상태 $1$에서 출발해 처음 $2$에 닿는 경로는 $1$에 몇 번 머문 뒤 $2$로 넘어가는 것인데, 마지막 걸음의 성분 $p_{1,2}$가 $0$이므로 그런 경로의 질량은 모두 $0$이고 질량의 합은 $1$이 아니라 $0$입니다. 그래서 $\mathcal{H}_1^{\{2\}}$ 위에는 확률공간이 생기지 않고, "$1$에서 $2$로 가는 평균 첫 도달 시간"을 정할 수 없습니다. (1)이 에르고딕 가정을 쓰는 곳이 여기입니다.
:::

## 확인 질문

:::check[두 상태를 맞바꾸는 2 × 2 행렬에서 μ₁₂ 와 ρ₁ 은?]
$P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이면 상태 $1$에서 첫 걸음에 반드시 $2$로 가므로 $\mathcal{H}_1^{\{2\}}$의 질량이 양수인 원소는 길이 $1$인 경로 $1 \to 2$ 하나이고 $\mu_{1,2} = 1$입니다. $\{1\}$로의 첫 도달 경로 가운데 질량이 양수인 것은 $1 \to 2 \to 1$ 하나이므로 $\rho_1 = 2$입니다. (3)으로 확인하면 $A = \{1\}$, $\tau(1) = 2$, $Q_A$는 성분이 $p_{2,2} = 0$인 $1 \times 1$ 행렬이어서 $N_A = I_1$이고, $\mu_{2,1} = 1$, $\rho_1 = 1 + p_{1,2} \cdot 1 = 2$입니다.
:::

:::check[평균 귀환 시간이 2 보다 작을 수 있는가?]
있습니다. $P = \begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{2} \\ 1 & 0 \end{pmatrix}$은 에르고딕 연쇄이고, 상태 $2$에서는 한 걸음에 반드시 $1$로 가므로 $\mu_{2,1} = 1$입니다. (3)에 의해 $\rho_1 = 1 + p_{1,2} \mu_{2,1} = 1 + \tfrac{1}{2} = \tfrac{3}{2}$입니다. 첫 걸음에 제자리에 머무는 몫 $p_{1,1}$이 있으면 그 경로는 시각 $1$에 끝나므로 평균이 $2$보다 작아질 수 있습니다. (2)의 아래 한계 $1$은 $r = 1$에서 등호가 됩니다.
:::
