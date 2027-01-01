---
title: 돌연변이 방정식
title_en: The Mutation Equation
aliases: [돌연변이, 돌연변이 행렬, 양방향 돌연변이, 돌연변이 평형, mutation, mutation matrix, two-way mutation, recurrent mutation, mutation equilibrium]
kind: theorem
field: mathematical-biology
msc: ["92D10", "60J10", "39A06"]
level: undergrad
summary: 대립유전자가 정해진 확률로 다른 것으로 바뀌는 일만 있을 때 빈도의 변화를 전이행렬로 적는다. 대립유전자가 둘이면 빈도를 명시적인 식으로 풀어 언제 수렴하는지를 모두 정하고, 몇 가지이든 전이행렬이 정칙 연쇄이면 출발점과 상관없이 하나의 빈도로 수렴한다는 것을 보인다.
requires: [matrix, matrix-product, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, finite-sum-of-reals, sum-over-a-finite-set, mathematical-induction, limit-of-sequence, limit-of-sum-and-product, geometric-sequence-limit, limit-of-matrix-sequence, matrix-vector-product, transpose, power-of-linear-map, matrix-game, iterates-of-a-map, first-order-linear-recurrence, stochastic-matrix, ergodic-and-regular-chains, limit-theorem-for-regular-chains, fixed-vector-of-a-regular-chain, irreducible-nonnegative-matrix, hardy-weinberg-law]
proof: full
sources:
  - ref: coop-population-genetics
    loc: "Mutation–Selection Balance 절 (Interaction_selection_mut_mig.tex:49, 62–66)"
    checked: original
    note: "출처는 대립유전자가 둘이고 1 에서 2 로만 바뀔 때 돌연변이 뒤의 빈도를 q' = μ(1 − q) + q 로 적는다(62–66줄). 반대 방향의 비율은 μ_{2→1} 로 이름만 붙이고 0 으로 둔다(49줄). 이 항목의 (2)에서 ν = 0 이고 p = 1 − q 이면 그 식이다."
  - ref: bratus-replicator-systems
    loc: "1.5절, 식 (1.27) 아래의 문단과 식 (1.28), p.22"
    checked: original
    note: "출처는 유형 j 가 유형 i 를 낳을 확률을 q_ij 로 적으므로 이 항목의 행렬 U 를 전치한 것이 출처의 Q 이다. 이 항목의 식은 출처의 (1.28)에서 적합도가 모두 같은 경우이다. 출처는 같은 자리에서 q_ii 를 1 에서 j ≠ i 인 q_ij 의 합을 뺀 것으로 적는다. 위의 뜻대로 읽으면 유형 i 가 낳는 자손 전체에 대한 합이어야 하므로 빼는 것은 q_ji 의 합이고, 이 항목에서 U 의 행의 합이 1 이라는 조건이 그것이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\operatorname{Mix}_n$은 [[matrix-game|행렬 게임과 혼합 전략]]의 것이고 그 원소를 빈도라 부른다. 대립유전자는 [[hardy-weinberg-law|하디–바인베르크 법칙]]의 것이고, 전이행렬과 확률벡터는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이다. $A^T$는 [[transpose|전치행렬]], $A^t$은 [[power-of-linear-map|행렬의 거듭제곱]]이다. 에르고딕 연쇄와 정칙 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]], 고정 확률벡터는 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 것이다. 함수의 반복과 고정점은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이고, $\mathbb{R}^n$의 점의 수렴은 성분마다의 수렴이다.

**돌연변이.** 대립유전자가 $1, \dots, n$이고, 부모의 대립유전자 $i$가 자손에게 $j$로 전해질 확률이 $u_{i,j}$라 하자. 곧 $U = (u_{i,j})$는 $n \times n$ 전이행렬이다. $i \ne j$일 때 $i$가 $j$로 바뀌는 것을 **돌연변이**(mutation)라 하고 $U$를 **돌연변이 행렬**(mutation matrix)이라 한다. 지금의 빈도가 $p \in \operatorname{Mix}_n$일 때 한 세대 뒤의 빈도를
$$
M_U(p) = U^Tp, \quad M_U(p)_j = \sum_{i=1}^{n} p_i\,u_{i,j}
$$
로 놓는 것을 **돌연변이 방정식**(mutation equation)이라 한다.

1. (빈도는 빈도로) $M_U(p) \in \operatorname{Mix}_n$이고, $0$ 이상인 모든 정수 $t$에서 $M_U^t(p) = (U^T)^tp$이다. $p$를 $1 \times n$ 확률벡터 $\pi$로 쓰면($\pi_j = p_j$) $M_U^t(p)$는 $\pi U^t$이다. 특히 $M_U(p) = p$인 것은 정확히 $\pi$가 $U$의 고정 확률벡터일 때이다.
2. (둘일 때의 해) $n = 2$이고 $0 \le \mu \le 1$, $0 \le \nu \le 1$이며
   $$
   U = \begin{pmatrix} 1 - \mu & \mu \\ \nu & 1 - \nu \end{pmatrix}
   $$
   라 하자. 출발점의 첫째 성분이 $p_0 \in [0, 1]$일 때 $t$세대 뒤의 첫째 성분을 $p_t$라 하자. $\mu + \nu > 0$이면 $0$ 이상인 모든 정수 $t$에서
   $$
   \begin{aligned}
   &p_t - \frac{\nu}{\mu + \nu} \\
   &\ = (1 - \mu - \nu)^t\Bigl(p_0 - \frac{\nu}{\mu + \nu}\Bigr)
   \end{aligned}
   $$
   이다. $\mu = \nu = 0$이면 모든 $t$에서 $p_t = p_0$이다.
3. (둘일 때의 수렴) (2)에서 $0 < \mu + \nu < 2$이면 $p_t$는 $p_0$과 상관없이 $\frac{\nu}{\mu + \nu}$로 수렴한다. $\mu = \nu = 1$이면 $p_t$가 수렴하는 것은 정확히 $p_0 = \frac12$일 때이다.
4. (여럿일 때의 수렴) $U$가 정칙 연쇄이면 $M_U$의 고정점 $q \in \operatorname{Mix}_n$이 정확히 하나 있다. $q$의 성분은 모두 양수이고, 모든 $p \in \operatorname{Mix}_n$에서 $t \to \infty$일 때 $M_U^t(p)$는 $q$로 수렴한다.
5. (충분조건) $U$가 에르고딕 연쇄이고 $u_{i,i} > 0$인 $i$가 하나라도 있으면 $U$는 정칙 연쇄이다.
:::

:::english
The set $\operatorname{Mix}_n$ is that of the entry on matrix games and mixed strategies, and its elements are called frequency vectors. Alleles are as in the entry on the Hardy–Weinberg law, and transition matrices and probability vectors are as in the entry on probability vectors and transition matrices. $A^T$ is the transpose and $A^t$ a power of a matrix. Ergodic and regular chains are as in the entry on ergodic and regular chains, and fixed probability vectors are as in the entry on fixed vectors of a regular chain. Iterates and fixed points of a function are as in the entry on iterates and orbits of a map, and convergence of points of $\mathbb{R}^n$ is convergence in each component.

**Mutation.** Let the alleles be $1, \dots, n$, and let $u_{i,j}$ be the probability that an allele $i$ of a parent is passed on to the offspring as $j$. That is, $U = (u_{i,j})$ is an $n \times n$ transition matrix. For $i \ne j$, the change of $i$ into $j$ is called a **mutation**, and $U$ is called the **mutation matrix**. Taking
$$
M_U(p) = U^Tp, \quad M_U(p)_j = \sum_{i=1}^{n} p_i\,u_{i,j}
$$
as the frequencies one generation later when the present frequencies are $p \in \operatorname{Mix}_n$ is called the **mutation equation**.

1. (Frequencies go to frequencies) We have $M_U(p) \in \operatorname{Mix}_n$, and $M_U^t(p) = (U^T)^tp$ for every integer $t \ge 0$. If $p$ is written as a $1 \times n$ probability vector $\pi$ (with $\pi_j = p_j$), then $M_U^t(p)$ is $\pi U^t$. In particular $M_U(p) = p$ exactly when $\pi$ is a fixed probability vector of $U$.
2. (Solution for two alleles) Let $n = 2$, $0 \le \mu \le 1$, $0 \le \nu \le 1$ and
   $$
   U = \begin{pmatrix} 1 - \mu & \mu \\ \nu & 1 - \nu \end{pmatrix}.
   $$
   When the first component of the starting point is $p_0 \in [0, 1]$, let $p_t$ be the first component after $t$ generations. If $\mu + \nu > 0$, then for every integer $t \ge 0$
   $$
   \begin{aligned}
   &p_t - \frac{\nu}{\mu + \nu} \\
   &\ = (1 - \mu - \nu)^t\Bigl(p_0 - \frac{\nu}{\mu + \nu}\Bigr).
   \end{aligned}
   $$
   If $\mu = \nu = 0$, then $p_t = p_0$ for every $t$.
3. (Convergence for two alleles) In (2), if $0 < \mu + \nu < 2$, then $p_t$ converges to $\frac{\nu}{\mu + \nu}$ regardless of $p_0$. If $\mu = \nu = 1$, then $p_t$ converges exactly when $p_0 = \frac12$.
4. (Convergence for several alleles) If $U$ is a regular chain, then $M_U$ has exactly one fixed point $q \in \operatorname{Mix}_n$. All components of $q$ are positive, and for every $p \in \operatorname{Mix}_n$, $M_U^t(p)$ converges to $q$ as $t \to \infty$.
5. (A sufficient condition) If $U$ is an ergodic chain and $u_{i,i} > 0$ for at least one $i$, then $U$ is a regular chain.
:::

## 직관

대립유전자를 전할 때 가끔 잘못 베낀다고 합시다. 유형 $1$은 확률 $\mu$로 $2$가 되고, 유형 $2$는 확률 $\nu$로 $1$이 됩니다. 둘 다 $0$은 아니라고 합시다. 어느 쪽이 더 잘 살아남는지는 따지지 않습니다.

유형 $1$이 많으면 $1$에서 $2$로 나가는 양 $\mu p$가 크고, 적으면 들어오는 양 $\nu(1 - p)$가 큽니다. 두 양이 같아지는 곳 $\mu p = \nu(1 - p)$에서 빈도가 멈춥니다. 그곳이 $p = \frac{\nu}{\mu + \nu}$입니다. 이 점은 출발점과 상관이 없습니다.

멈추는 곳과의 차이는 세대마다 $1 - \mu - \nu$배가 됩니다. 돌연변이의 확률이 작으면 이 수가 $1$에 가까우므로 아주 천천히 다가갑니다.

빈도를 확률로 읽으면 이것은 마르코프 연쇄입니다. 한 대립유전자의 혈통을 부모에서 자손으로 따라가면 상태가 $U$에 따라 바뀌고, 빈도의 변화는 분포의 변화입니다. 그래서 연쇄의 극한 정리를 그대로 가져올 수 있습니다.

선택과 견주면 차이가 뚜렷합니다. 돌연변이 방정식은 $p$의 일차식이고 나누기가 없습니다. 없던 유형을 만들어 낼 수도 있습니다.

## 증명

:::idea
빈도를 행벡터로 바꾸면 돌연변이 방정식은 전이행렬을 오른쪽에서 곱하는 것이다. 둘일 때는 일계 선형 점화식을 풀고, 여럿일 때는 정칙 연쇄의 극한 정리를 쓴다.
:::

:::hint
$n = 2$일 때 $p_{t+1}$을 $p_t$만의 일차식으로 써 본다.
:::

:::proof
**(1)** $\pi U$의 $(1, j)$ 성분은 $\sum_i p_iu_{i,j} = M_U(p)_j$이다. $p \in \operatorname{Mix}_n$이므로 $\pi$는 확률벡터이고([[matrix-game|행렬 게임과 혼합 전략]]의 (1)의 (iii)), [[stochastic-matrix|확률벡터와 전이행렬]]의 (3)에 의해 $\pi U$도 확률벡터이다. 곧 $M_U(p) \in \operatorname{Mix}_n$이다. $M_U^{t+1}(p) = U^T M_U^t(p)$이므로 귀납법에 의해 $M_U^t(p) = (U^T)^tp$이고, 행벡터로 쓰면 $(\pi U^t)U = \pi U^{t+1}$이므로 역시 귀납법에 의해 $\pi U^t$이다. $M_U(p) = p$는 $\pi U = \pi$와 같은 말이다.

**(2)** 첫째 성분은
$$
\begin{aligned}
p_{t+1} &= p_t(1 - \mu) + (1 - p_t)\nu \\
&= (1 - \mu - \nu)\,p_t + \nu
\end{aligned}
$$
를 만족한다. $\mu + \nu > 0$이면 $1 - \mu - \nu \ne 1$이므로 [[first-order-linear-recurrence|일계 선형 점화식]]의 (4)를 $c = 1 - \mu - \nu$, $d = \nu$로 쓴다. 이때 $e = \nu/(\mu + \nu)$이고 원하는 식을 얻는다. $\mu = \nu = 0$이면 $p_{t+1} = p_t$이다.

**(3)** $0 < \mu + \nu < 2$이면 $|1 - \mu - \nu| < 1$이므로 [[geometric-sequence-limit|거듭제곱 수열의 극한]]의 (1)과 (2)의 식에 의해 $p_t$는 $\frac{\nu}{\mu + \nu}$로 수렴한다. $\mu = \nu = 1$이면 $p_t = \frac12 + (-1)^t\left(p_0 - \frac12\right)$이다. $p_0 = \frac12$이면 늘 $\frac12$이다. $p_0 \ne \frac12$이고 $p_t$가 수렴한다면 $(-1)^t = \left(p_t - \frac12\right)/\left(p_0 - \frac12\right)$도 수렴해야 하는데, 이것은 거듭제곱 수열의 극한의 (4)와 모순이다.

**(4)** [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 (3)에 의해 $U$의 고정 확률벡터는 정확히 하나이고 성분이 모두 양수이다. (1)에 의해 이것이 $M_U$의 하나뿐인 고정점 $q$이다. [[limit-theorem-for-regular-chains|정칙 연쇄의 극한 정리]]의 (7)에 의해 모든 확률벡터 $\pi$에서 $\pi U^t$은 극한 행렬의 행으로 수렴하고, 그 행이 바로 이 고정 확률벡터이다(정칙 연쇄의 고정 벡터의 (3)). 따라서 $M_U^t(p)$는 $q$로 수렴한다.

**(5)** [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]]의 (8)에 의해 $U$는 기약 비음행렬이다. 대각성분 하나가 양수이므로 같은 항목의 (6)의 (ii)에 의해 $U$는 원시 비음행렬이고, 다시 (8)에 의해 정칙 연쇄이다.
:::

## 예시와 반례

:::example[두 방향의 돌연변이]
만든 수 $\mu = \frac1{10}$, $\nu = \frac15$를 봅시다. $\frac{\nu}{\mu + \nu} = \frac23$이고 $1 - \mu - \nu = \frac7{10}$이므로
$$
p_t = \frac23 + \Bigl(\frac7{10}\Bigr)^t\Bigl(p_0 - \frac23\Bigr)
$$
입니다. 유형 $1$이 하나도 없는 집단 $p_0 = 0$에서도 한 세대 뒤에 $p_1 = \frac15$이 되고, 결국 $\frac23$로 갑니다.
:::

:::example[한쪽으로만 바뀔 때]
$0 < \mu \le 1$이고 $\nu = 0$이면 $p_t = (1 - \mu)^tp_0$이므로 유형 $1$은 사라집니다. $\mu = 1$이면 한 세대 만에 사라집니다. 이때 $U$는 정칙 연쇄가 아니지만 (3)에 의해 수렴합니다. (4)의 가정은 수렴의 충분조건이고, 성분이 모두 양수인 극한까지 말해 줍니다.
:::

:::example[바뀌는 정도가 서로 같은 세 유형]
$n = 3$이고 모든 $i$에서 $u_{i,i} = \frac12$, $i \ne j$이면 $u_{i,j} = \frac14$이라 합시다. 모든 성분이 양수이므로 정칙 연쇄입니다. 열의 합도 모두 $1$이므로 $q = \left(\frac13, \frac13, \frac13\right)$이 고정점이고, 어디에서 출발해도 세 유형의 빈도가 같아지는 쪽으로 갑니다.
:::

:::counterexample[돌아가며 바뀌면 수렴하지 않을 수 있다]
$n = 3$이고 $1$은 늘 $2$로, $2$는 늘 $3$으로, $3$은 늘 $1$로 바뀐다고 합시다. 어느 유형에서도 모든 유형으로 갈 수 있으므로 에르고딕 연쇄이지만 대각성분이 모두 $0$입니다. $p = e_1$에서 출발하면 빈도는 $e_1, e_2, e_3, e_1, \dots$로 돌아가며 수렴하지 않습니다. (5)에서 $u_{i,i} > 0$인 $i$가 있다는 가정을 뺄 수 없고, (4)에서 정칙을 에르고딕으로 바꿀 수도 없습니다.
:::

## 확인 질문

:::check[돌연변이만 있을 때 없던 대립유전자가 생길 수 있을까요?]
있습니다. $p_j = 0$이어도 $p_i > 0$이고 $u_{i,j} > 0$인 $i$가 있으면 다음 빈도는 양수입니다. 적합도만 있는 선택 방정식에서는 $p_j = 0$이면 다음에도 $0$이었습니다.
:::

:::check[두 돌연변이 확률을 모두 절반으로 줄이면 고정점이 바뀔까요?]
바뀌지 않습니다($\mu + \nu > 0$일 때). $\frac{\nu}{\mu + \nu}$는 두 확률의 비에만 기댑니다. 바뀌는 것은 다가가는 빠르기입니다. 차이에 곱하는 수가 $1 - \mu - \nu$에서 $1 - \frac{\mu + \nu}{2}$로 바뀝니다.
:::
