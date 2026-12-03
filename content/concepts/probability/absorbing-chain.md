---
title: 흡수 상태와 흡수 연쇄
title_en: Absorbing States and Absorbing Chains
aliases: [흡수 상태, 흡수 연쇄, 일시 상태, 흡수 연쇄의 근본 행렬, 흡수 연쇄의 정준형, absorbing state, absorbing chain, transient state, fundamental matrix, canonical form]
kind: definition
field: probability
msc: ["60J10"]
level: undergrad
summary: 대각성분이 1 인 상태를 흡수 상태라 하고, 흡수 상태가 있고 모든 상태에서 흡수 상태의 집합에 갈 수 있는 전이행렬을 흡수 연쇄라 정의한다. 흡수 연쇄에서 흡수 상태가 아닌 상태를 일시 상태라 하고, 일시 상태가 있으면 R 이 영행렬이 아니라는 것과 P 의 거듭제곱을 Q 와 R 로 나타내는 식을 증명한다.
requires: [set, set-operations, function, injective-surjective-bijective, finite-set, increasing-listing-of-finite-set, prime-number, well-ordering-principle, mathematical-induction, proof-by-contradiction, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, series-indexed-from-zero, matrix, matrix-product, matrix-product-properties, power-of-linear-map, stochastic-matrix, limit-of-matrix-sequence, accessible-states, examples-of-transition-matrices, transition-matrix-outside-a-set, geometric-bound-for-staying-outside, fundamental-matrix-of-a-set]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.2절 Absorbing Markov Chains 첫머리의 Definition 11.1, Definition 11.2, Example 11.13 (p.416), 소절 Canonical Form (p.416–417), Definition 11.3 과 Example 11.14 (p.419), Example 11.15 (p.421), 연습문제 2 (p.422); 11.1절 Example 11.7 (p.410), 연습문제 7 (p.414); 11.3절 연습문제 33 (p.447)
    checked: original
    note: "출처의 Definition 11.1(p.416)은 p_ii = 1 인 상태, 곧 떠날 수 없는 상태를 흡수 상태라 하고, 흡수 상태가 하나 이상 있고 모든 상태에서 (한 걸음이 아니어도) 흡수 상태로 갈 수 있는 연쇄를 흡수 연쇄라 한다. Definition 11.2(p.416)는 흡수 연쇄에서 흡수 상태가 아닌 상태를 'transient' 라 부른다. 이 항목의 정의는 이 둘과 같고, '흡수 상태로 갈 수 있다' 를 이 사이트의 '흡수 상태의 집합에 갈 수 있다' 로 쓴다. 소절 Canonical Form(p.416–417)은 일시 상태가 먼저 오도록 번호를 다시 매겨 P 를 블록 꼴 (Q R; 0 I) 로 쓰고 R 을 'a nonzero t-by-r matrix' 라 적으며(p.417), 그 까닭은 적지 않는다. 이어서 P^n 이 (Q^n *; 0 I) 꼴임을 'standard matrix algebra argument' 로 얻는다고 하고, 오른쪽 위 블록 * 은 'complicated and is not needed at this time' 이라며 식을 적지 않는다(p.417). 이 항목은 번호를 다시 매기지 않고 집합 밖으로 제한한 행렬의 기호로 Q, R 을 정하며, R 이 영행렬이 아니라는 것을 (3)으로, P^n 의 네 부분과 * 의 식을 (4)로 증명한다. 출처의 r 은 흡수 상태의 개수이고 이 항목의 r 은 상태 전체의 개수이며, 흡수 상태의 개수는 s 로 쓴다. 'fundamental matrix' 라는 이름은 Definition 11.3(p.419)이 흡수 연쇄의 N = (I − Q)^{-1} 에 붙인 것이다. 예시 '술 취한 사람의 걸음은 흡수 연쇄' 는 출처 Example 11.13(p.416)과 같은 연쇄를 같은 까닭(일시 상태에서 흡수 상태에 갈 수 있다)으로 흡수 연쇄라 판정하고, 거기서 적은 Q 와 R 은 Example 11.14(p.419)의 정준형의 Q 와 Example 11.15(p.421)의 R 과 같다. 반례 '흡수 상태가 있어도 흡수 연쇄가 아닌 예' 의 연쇄는 11.3절 연습문제 33(p.447)이 찾으라고 하는 '흡수 연쇄도 에르고딕 연쇄도 아닌 연쇄' 의 하나이다. 확인 질문 '상태가 셋이고 한 상태만 흡수 상태인 연쇄' 는 출처 Example 11.13(p.416)이 일시 상태에서 흡수 상태에 갈 수 있으므로 흡수 연쇄라고 판정하는 것과 같은 판정을 한다. 11.2절 연습문제 2(p.422)도 흡수 상태가 하나(H)인 Example 11.7 의 연쇄가 흡수 연쇄임을 보이라고 한다. 확인 질문 'P 가 단위행렬이면 일시 상태와 Q 는 어떻게 되는가?' 의 P 는 r = 2 이면 11.1절 연습문제 7(p.414)의 첫째 행렬이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, R 이 영행렬이 아니라는 출처 문장 L20965 직접 검색). 경계 경우의 설명 문장 4건, 근거 2건, 이름 하나와 출처 메모 4건을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
전이행렬, 상태, 모든 성분이 $1$인 $m \times 1$ 행렬 $c_m$, 성분별 순서 $\le$, $\ge O$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 거듭제곱 $P^n$($n$은 $0$ 이상인 정수)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. "$i$에서 $j$로 갈 수 있다"와 "$i$에서 집합 $S$에 갈 수 있다"는 [[accessible-states|갈 수 있는 상태]]의 것이다. $s$, $t$, $\tau$, $\sigma$, $Q_A$, $R_A$와 $A$ 밖의 상태는 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 것이고, 가정 (H)는 [[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]의 것이며, 근본 행렬 $N_A$는 [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 것이다. 행렬열의 부분합 $A_0 + A_1 + \cdots + A_N$은 [[limit-of-matrix-sequence|행렬열의 극한]]의 것이다. 아래에서 $r$은 자연수이고 $P$는 $r \times r$ 전이행렬이다.

**흡수 상태.** $p_{a,a} = 1$인 상태 $a$를 $P$의 **흡수 상태**(absorbing state)라 하고, $P$의 흡수 상태 전체의 집합을 $A_P$로 쓴다.

**흡수 연쇄.** $A_P \ne \emptyset$이고 모든 상태에서 $A_P$에 갈 수 있을 때, 그리고 그때에만 $P$를 **흡수 연쇄**(absorbing chain)의 전이행렬이라 하고, 줄여서 $P$가 흡수 연쇄라고 한다. 흡수 연쇄에서 흡수 상태가 아닌 상태를 **일시 상태**(transient state)라 한다.

**흡수 연쇄의 기호.** $P$가 흡수 연쇄일 때 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 기호를 $A = A_P$로 쓴다. 곧 $s = |A_P|$는 흡수 상태의 개수, $t$는 일시 상태의 개수이고, $t \ge 1$이면 $\tau : \{1, \dots, t\} \to \{1, \dots, r\} - A_P$는 일시 상태의 크기순 나열, $\sigma : \{1, \dots, s\} \to A_P$는 흡수 상태의 크기순 나열이다. $t \ge 1$일 때 $Q = Q_{A_P}$, $R = R_{A_P}$로 쓰고, 아래 (3)에 의해 $A_P$에 대해 (H)가 성립하므로 $N_{A_P}$가 정해진다. 이것을 $N = N_{A_P}$로 쓰고 **흡수 연쇄의 근본 행렬**(fundamental matrix of the absorbing chain)이라 한다. 줄인 기호 $Q$, $R$, $N$은 흡수 연쇄를 다룰 때만 쓴다.

다음이 성립한다. 아래에서 $n$은 $0$ 이상인 정수이다.

1. (흡수 상태의 행) $a$가 $P$의 흡수 상태이면 $x \ne a$인 모든 상태 $x$에서 $p_{a,x} = 0$이고, $(P^n)_{a,a} = 1$, $(P^n)_{a,x} = 0$이다. 따라서 $a$에서 갈 수 있는 상태는 $a$뿐이다.
2. (흡수 상태의 개수) $P$가 흡수 연쇄라 하자.
   - (i) $s \ge 1$이고 $s + t = r$이다.
   - (ii) $t = 0$인 것은 정확히 $P = I_r$일 때이다. 또 $I_r$는 흡수 연쇄이다. 특히 $r = 1$이면 $P = I_1$은 흡수 연쇄이고 $t = 0$이다.
3. (일시 상태가 있을 때) $P$가 흡수 연쇄이고 $t \ge 1$이라 하자. 그러면 $A_P$에 대해 (H)가 성립하고, $R$은 영행렬이 아니다. 곧 $p_{\tau(k), \sigma(b)} > 0$인 $k \in \{1, \dots, t\}$와 $b \in \{1, \dots, s\}$가 있다.
4. (거듭제곱의 모양) $P$가 흡수 연쇄이고 $t \ge 1$이라 하자. $k, l \in \{1, \dots, t\}$, $b, b' \in \{1, \dots, s\}$이다.
   - (i) $(P^n)_{\tau(k), \tau(l)} = (Q^n)_{k,l}$이다.
   - (ii) $(P^n)_{\sigma(b), \sigma(b')}$은 $b = b'$이면 $1$, $b \ne b'$이면 $0$이고, $(P^n)_{\sigma(b), \tau(l)} = 0$이다.
   - (iii) $(P^{n+1})_{\tau(k), \sigma(b)} = (P^n)_{\tau(k), \sigma(b)} + (Q^n R)_{k,b}$이다. 따라서 $(P^0)_{\tau(k), \sigma(b)} = 0$이고, $n \ge 1$이면 $(P^n)_{\tau(k), \sigma(b)}$는 0부터 번호가 붙은 행렬열 $(Q^m R)_{m \ge 0}$의 $(n - 1)$번째 부분합
     $$
     Q^0 R + Q^1 R + \cdots + Q^{n-1} R
     $$
     의 $(k, b)$ 성분이다.
   - (iv) $(Q^n c_t)_k + \sum_{a \in A_P} (P^n)_{\tau(k), a} = 1$이다.
:::

:::english
Transition matrices, states, the $m \times 1$ matrix $c_m$ of all ones and the entrywise order $\le$, $\ge O$ are as in the entry on probability vectors and transition matrices, and the power $P^n$ ($n$ a nonnegative integer) is the matrix power. "It is possible to go from $i$ to $j$" and "it is possible to go from $i$ to a set $S$" are as in the entry on accessible states. $s$, $t$, $\tau$, $\sigma$, $Q_A$, $R_A$ and the states outside $A$ are as in the entry on the transition matrix restricted outside a set, the hypothesis (H) is as in the entry on the geometric bound for staying outside a set, and the fundamental matrix $N_A$ is as in the entry on the fundamental matrix of a set. The partial sums $A_0 + A_1 + \cdots + A_N$ of a sequence of matrices are as in the entry on limits of sequences of matrices. Below, $r$ is a natural number and $P$ is an $r \times r$ transition matrix.

**Absorbing states.** A state $a$ with $p_{a,a} = 1$ is called an **absorbing state** of $P$, and the set of all absorbing states of $P$ is denoted $A_P$.

**Absorbing chains.** $P$ is called the transition matrix of an **absorbing chain**, or briefly an absorbing chain, if and only if $A_P \ne \emptyset$ and it is possible to go from every state to $A_P$. In an absorbing chain, a state that is not absorbing is called a **transient state**.

**Notation for absorbing chains.** When $P$ is an absorbing chain we use the notation of the entry on the restricted matrix with $A = A_P$: $s = |A_P|$ is the number of absorbing states, $t$ the number of transient states, and if $t \ge 1$, $\tau : \{1, \dots, t\} \to \{1, \dots, r\} - A_P$ is the listing of the transient states in increasing order and $\sigma : \{1, \dots, s\} \to A_P$ that of the absorbing states. When $t \ge 1$ we write $Q = Q_{A_P}$ and $R = R_{A_P}$; by (3) below, (H) holds for $A_P$, so $N_{A_P}$ is defined. We write it $N = N_{A_P}$ and call it the **fundamental matrix of the absorbing chain**. The short symbols $Q$, $R$, $N$ are used only for absorbing chains.

The following hold, $n$ being a nonnegative integer.

1. (Rows of absorbing states) If $a$ is an absorbing state of $P$, then $p_{a,x} = 0$ for every state $x \ne a$, and $(P^n)_{a,a} = 1$, $(P^n)_{a,x} = 0$. Hence the only state that can be reached from $a$ is $a$.
2. (Number of absorbing states) Let $P$ be an absorbing chain.
   - (i) $s \ge 1$ and $s + t = r$.
   - (ii) $t = 0$ exactly when $P = I_r$. Moreover $I_r$ is an absorbing chain. In particular, if $r = 1$, then $P = I_1$ is an absorbing chain with $t = 0$.
3. (When there are transient states) Let $P$ be an absorbing chain with $t \ge 1$. Then (H) holds for $A_P$, and $R$ is not the zero matrix; that is, there are $k \in \{1, \dots, t\}$ and $b \in \{1, \dots, s\}$ with $p_{\tau(k), \sigma(b)} > 0$.
4. (Shape of the powers) Let $P$ be an absorbing chain with $t \ge 1$, and let $k, l \in \{1, \dots, t\}$ and $b, b' \in \{1, \dots, s\}$.
   - (i) $(P^n)_{\tau(k), \tau(l)} = (Q^n)_{k,l}$.
   - (ii) $(P^n)_{\sigma(b), \sigma(b')}$ is $1$ if $b = b'$ and $0$ if $b \ne b'$, and $(P^n)_{\sigma(b), \tau(l)} = 0$.
   - (iii) $(P^{n+1})_{\tau(k), \sigma(b)} = (P^n)_{\tau(k), \sigma(b)} + (Q^n R)_{k,b}$. Hence $(P^0)_{\tau(k), \sigma(b)} = 0$, and for $n \ge 1$, $(P^n)_{\tau(k), \sigma(b)}$ is the $(k, b)$ entry of the $(n - 1)$st partial sum
     $$
     Q^0 R + Q^1 R + \cdots + Q^{n-1} R
     $$
     of the sequence of matrices $(Q^m R)_{m \ge 0}$ indexed from zero.
   - (iv) $(Q^n c_t)_k + \sum_{a \in A_P} (P^n)_{\tau(k), a} = 1$.
:::

## 직관

흡수 상태는 한번 들어가면 나오지 못하는 상태입니다. 대각성분이 $1$이고 행의 합이 $1$이므로 그 행의 나머지 성분은 모두 $0$이고, 몇 단계가 지나도 그 상태에 머뭅니다. 흡수 연쇄는 이런 상태가 있고, 어느 상태에서 출발해도 언젠가 그 가운데 하나에 들어갈 수 있는 연쇄입니다. 게임이 끝나는 상태(파산이나 목표 금액)가 있는 도박이 전형적인 예입니다. 흡수 상태에 들어가는 것이 "게임이 끝난다"에 해당하고, 일시 상태는 게임이 아직 진행 중인 상태입니다.

흡수 연쇄에서는 목적지 $A$를 흡수 상태 전체로 잡은 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]과 [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]이 그대로 쓰입니다. 그 항목들에서 $Q_A^n$의 성분은 $n$단계 내내 $A$ 밖에 머무는 경로만 더한 것이어서 일반적으로 $P^n$의 성분과 달랐습니다. 흡수 연쇄에서는 흡수 상태에 들어갔다가 일시 상태로 돌아오는 경로가 흡수 상태에서 다른 상태로 가는 걸음, 곧 확률이 $0$인 걸음을 품으므로 둘이 같아집니다. 이것이 (4)의 (i)입니다. 그리고 일시 상태에서 흡수 상태로 가는 $P^n$의 성분은 "$m$단계 동안 일시 상태에 머물다가 다음 한 걸음에 흡수된다"를 $m = 0, \dots, n - 1$에 대해 더한 것이 됩니다. 이것이 (4)의 (iii)입니다. 흡수된 뒤에는 그 자리에 머무므로 한 번 더해진 몫은 그대로 남습니다.

일시 상태가 있을 때 (3)의 "$R$이 영행렬이 아니다"는 일시 상태 가운데 적어도 하나는 한 걸음에 흡수 상태로 갈 수 있다는 말입니다. 모든 일시 상태가 일시 상태로만 간다면 일시 상태에서 출발한 경로는 영원히 일시 상태에 머물러 흡수 상태에 갈 수 없습니다. 다만 모든 일시 상태가 한 걸음에 흡수될 수 있다는 뜻은 아닙니다(확인 질문 '상태가 셋이고 한 상태만 흡수 상태인 연쇄').

## 증명

:::idea
(1)은 행의 합이 $1$이라는 것과 $P^{n+1} = P^n P$에 대한 귀납이다. (3)은 $R = O$이면 $Q c_t = c_t$가 되어 밖에 머물 확률의 기하 어림과 어긋난다는 귀류이다. (4)는 $P^{n+1} = P^n P$의 성분을 일시 상태에 대한 합과 흡수 상태에 대한 합으로 나누고 (1)을 쓰는 귀납이다.
:::

:::hint
$(P^{n+1})_{\tau(k), x} = \sum_{y} (P^n)_{\tau(k), y} \, p_{y, x}$의 합을 $y$가 일시 상태인 부분과 흡수 상태인 부분으로 나누어 보라. 흡수 상태 $y$에서 $p_{y,x}$는 (1)에 의해 거의 다 $0$이다.
:::

:::proof
정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. "합 항목"은 [[sum-over-a-finite-set|유한집합 위의 합]]을 뜻한다. [[matrix-product|행렬의 곱]]의 성분의 식과 합 항목의 (2)의 (ii)에 의해, $r \times r$ 행렬 $M$, $M'$의 곱의 성분은 $(MM')_{i,x} = \sum_{y \in \{1, \dots, r\}} m_{i,y} m'_{y,x}$이다. 이것을 (가)라 부른다. [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 정의에 의해 $P^0 = I_r$이고 $P^{n+1} = P^n P$이다.

**(1)의 증명.** $a$가 흡수 상태라 하자. [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i)과 합 항목의 (2)의 (ii)에 의해 $\sum_{x \in \{1, \dots, r\}} p_{a,x} = 1$이고, 합 항목의 (5)의 (ii)와 (1)의 (iii)에 의해 이것은 $p_{a,a} + \sum_{x \in \{1, \dots, r\} - \{a\}} p_{a,x}$이다. $p_{a,a} = 1$이므로 [[real-number-arithmetic|실수의 계산 법칙]]에 의해 $\sum_{x \ne a} p_{a,x} = 0$이다. $x \ne a$인 상태 $x$를 하나 잡으면, 전이행렬의 성분은 $0$ 이상이므로 합 항목의 (5)의 (iii)에 의해 $p_{a,x} = \sum_{x' \in \{x\}} p_{a,x'} \le \sum_{x' \ne a} p_{a,x'} = 0$이고, [[order-properties-of-reals|실수의 순서의 성질]]에 의해 $p_{a,x} = 0$이다.

이제 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 "$(P^n)_{a,a} = 1$이고 $x \ne a$이면 $(P^n)_{a,x} = 0$"을 보인다. $n = 0$이면 $P^0 = I_r$이므로 [[matrix|행렬]]의 (6)에 의해 맞다. $n$에서 성립한다고 하자. 모든 상태 $x$에서 (가)와 합 항목의 (5)의 (ii)에 의해
$$
\begin{aligned}
&(P^{n+1})_{a,x} = (P^n)_{a,a} \, p_{a,x} \\
&\quad + \sum_{y \ne a} (P^n)_{a,y} \, p_{y,x}
\end{aligned}
$$
이고, 귀납 가정에 의해 둘째 합의 항은 모두 $0$이므로 합 항목의 (4)의 (iv)에 의해 그 합은 $0$이다. 따라서 $(P^{n+1})_{a,x} = p_{a,x}$이고, 이것은 $x = a$이면 $1$, $x \ne a$이면 앞 문단에 의해 $0$이다. 그러므로 모든 $n$에서 $(P^n)_{a,x} = 0$($x \ne a$)이고, [[accessible-states|갈 수 있는 상태]]의 정의에 의해 $a$에서 $x$로 갈 수 없다. $a$에서 $a$로는 같은 항목의 (1)에 의해 갈 수 있다.

**(2)의 증명.** (i) 흡수 연쇄의 정의에 의해 $A_P \ne \emptyset$이므로 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (1)의 (i)에 의해 $s \ge 1$이고 $s + t = r$이다.

(ii) $P$가 흡수 연쇄이고 $t = 0$이면, 같은 항목의 (1)의 (i)에 의해 $A_P = \{1, \dots, r\}$이다. 곧 모든 상태 $i$에서 $p_{i,i} = 1$이고, (1)에 의해 $x \ne i$이면 $p_{i,x} = 0$이다. 따라서 $P$와 $I_r$은 모든 성분이 같고 행렬의 (2)에 의해 $P = I_r$이다. 거꾸로 $P = I_r$이면 모든 상태 $i$에서 $p_{i,i} = 1$이므로 $A_P = \{1, \dots, r\}$이고, $r \ge 1$이므로 $A_P \ne \emptyset$이다. 모든 상태 $i$는 $A_P$에 속하므로 갈 수 있는 상태의 (5)의 (i)에 의해 $i$에서 $A_P$에 갈 수 있다. 따라서 $I_r$은 흡수 연쇄이고, 그 일시 상태는 없으므로 $t = 0$이다. $r = 1$이면 확률벡터와 전이행렬의 (6)에 의해 $P = I_1$이므로 앞의 결과에서 나머지가 나온다.

**(3)의 증명.** 흡수 연쇄의 정의에 의해 모든 상태, 특히 $A_P$ 밖의 모든 상태에서 $A_P$에 갈 수 있으므로 $A_P$에 대해 (H)가 성립한다. (2)의 (i)에 의해 $s \ge 1$이므로 $R$이 정해진다. [[proof-by-contradiction|귀류법]]으로 $R = O$라 하자. 집합 밖으로 제한한 행렬의 (2)의 (ii)에 의해 $Q c_t + R c_s = c_t$이고, 행렬의 곱의 성분의 식에 의해 $R c_s = O \, c_s$는 $t \times 1$ 영행렬이므로 $Q c_t = c_t$이다. $n$에 대한 귀납으로 모든 $n$에서 $Q^n c_t = c_t$이다. $n = 0$이면 $Q^0 = I_t$이고, $Q^n c_t = c_t$이면 [[matrix-product-properties|행렬 곱의 성질]]의 결합법칙에 의해 $Q^{n+1} c_t = (Q^n Q) c_t = Q^n (Q c_t) = Q^n c_t = c_t$이다. 그런데 [[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]의 (2)에 의해 (H) 아래에서 $r \ge 2$이고 $Q^{r-1} c_t$의 성분은 모두 $1$보다 작다. $r - 1$은 $0$ 이상인 정수이므로 이것은 $Q^{r-1} c_t = c_t$와 어긋난다. 따라서 $R \ne O$이고, $0$이 아닌 성분 $(R)_{k,b} = p_{\tau(k), \sigma(b)}$가 있다. 집합 밖으로 제한한 행렬의 (2)의 (ii)에 의해 $R \ge O$이므로 이 성분은 양수이다.

**(4)의 증명.** $X = \{1, \dots, r\} - A_P$를 일시 상태의 집합이라 하자. $\tau : \{1, \dots, t\} \to X$는 집합 밖으로 제한한 행렬의 (1)의 (i)에 의해, $\sigma : \{1, \dots, s\} \to A_P$는 [[increasing-listing-of-finite-set|유한집합을 크기순으로 늘어놓기]]의 정의에 의해 전단사이다. 모든 $x$에서, (가)와 합 항목의 (5)의 (ii)로 합을 $X$와 $A_P$로 나누고 $X$ 위의 합을 합 항목의 (3)과 (2)의 (i), (ii)로 $\tau$를 따라 옮기면
$$
\begin{aligned}
&(P^{n+1})_{\tau(k), x} \\
&\ = \sum_{l'=1}^{t} (P^n)_{\tau(k), \tau(l')} \, p_{\tau(l'), x} \\
&\ \ + \sum_{y \in A_P} (P^n)_{\tau(k), y} \, p_{y, x}
\end{aligned}
$$
이다. 이 등식을 (나)라 부른다.

먼저 (i)을 "모든 $k$, $l$에서"의 꼴로 $n$에 대한 귀납으로 보인다. $n = 0$이면 $P^0 = I_r$, $Q^0 = I_t$이고 $\tau$는 단사이므로 $(I_r)_{\tau(k), \tau(l)}$과 $(I_t)_{k,l}$은 둘 다 $k = l$일 때 $1$, 아닐 때 $0$이다. $n$에서 (i)이 성립한다고 하자. (나)에 $x = \tau(l)$을 넣는다. 흡수 상태 $y \in A_P$와 일시 상태 $\tau(l)$은 다르므로 (1)에 의해 $p_{y, \tau(l)} = 0$이고, 합 항목의 (4)의 (iv)에 의해 둘째 합은 $0$이다. 첫째 합은 귀납 가정과 $Q$의 정의 $(Q)_{l',l} = p_{\tau(l'), \tau(l)}$에 의해 $\sum_{l'} (Q^n)_{k,l'} (Q)_{l',l}$이고, $Q^{n+1} = Q^n Q$와 행렬의 곱의 성분의 식에 의해 $(Q^{n+1})_{k,l}$이다.

(iii) 모든 $n$에서 (i)이 성립하므로, (나)에 $x = \sigma(b)$를 넣는다. 첫째 합은 (i)과 $R$의 정의 $(R)_{l',b} = p_{\tau(l'), \sigma(b)}$에 의해 $\sum_{l'} (Q^n)_{k,l'} (R)_{l',b} = (Q^n R)_{k,b}$이다. 둘째 합에서 $y \in A_P - \{\sigma(b)\}$이면 (1)에 의해 $p_{y, \sigma(b)} = 0$이고 $p_{\sigma(b), \sigma(b)} = 1$이다. 따라서 합 항목의 (5)의 (iii)(등호의 경우)과 (1)의 (iii)에 의해 둘째 합은 $(P^n)_{\tau(k), \sigma(b)}$이다. 이것으로 $(P^{n+1})_{\tau(k), \sigma(b)} = (P^n)_{\tau(k), \sigma(b)} + (Q^n R)_{k,b}$이다. $\tau(k) \notin A_P$, $\sigma(b) \in A_P$이므로 두 상태는 다르고 행렬의 (6)에 의해 $(P^0)_{\tau(k), \sigma(b)} = (I_r)_{\tau(k), \sigma(b)} = 0$이다.

$S_j = Q^0 R + \cdots + Q^j R$($j \ge 0$)을 [[limit-of-matrix-sequence|행렬열의 극한]]의 부분합이라 하자. 그 항목의 (3)의 (i)에 의해 $S_j$의 $(k, b)$ 성분은 $\sum_{m=0}^{j} (Q^m R)_{k,b}$이다. $n \ge 1$에 대한 귀납으로 $(P^n)_{\tau(k), \sigma(b)} = (S_{n-1})_{k,b}$를 보인다. $n = 1$이면 앞 등식에서 $(P^1)_{\tau(k), \sigma(b)} = 0 + (Q^0 R)_{k,b}$이고, [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (1)에 의해 이것은 $(S_0)_{k,b}$이다. $n$에서 성립하면 앞 등식과 같은 항목의 (2)에 의해 $(P^{n+1})_{\tau(k), \sigma(b)} = \sum_{m=0}^{n-1} (Q^m R)_{k,b} + (Q^n R)_{k,b} = \sum_{m=0}^{n} (Q^m R)_{k,b} = (S_n)_{k,b}$이다.

(ii) $\sigma(b)$는 흡수 상태이므로 (1)에 의해 $(P^n)_{\sigma(b), \sigma(b)} = 1$이고, $x \ne \sigma(b)$이면 $(P^n)_{\sigma(b), x} = 0$이다. $b \ne b'$이면 $\sigma$가 단사이므로 $\sigma(b') \ne \sigma(b)$이고, $\tau(l)$은 일시 상태이므로 $\sigma(b)$와 다르다.

(iv) 확률벡터와 전이행렬의 (2)에 의해 $P^n$은 전이행렬이므로 같은 항목의 (1)의 (i)과 합 항목의 (2)의 (ii)에 의해 $\sum_{x \in \{1, \dots, r\}} (P^n)_{\tau(k), x} = 1$이다. 합을 $X$와 $A_P$로 나누고(합 항목의 (5)의 (ii)) $X$ 위의 합을 $\tau$로 옮기면(합 항목의 (3), (2)의 (i)), (i)에 의해 그것은 $\sum_{l=1}^{t} (Q^n)_{k,l}$이고, 행렬의 곱의 성분의 식과 합 항목의 (2)의 (ii)에 의해 $(Q^n c_t)_k$이다.
:::

## 예시와 반례

:::example[네 상태의 예는 흡수 연쇄]
[[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 예시 '상태가 넷이고 목적지가 둘인 경우'의
$$
P = \begin{pmatrix} 1/2 & 1/4 & 1/4 & 0 \\ 0 & 1 & 0 & 0 \\ 1/3 & 0 & 1/3 & 1/3 \\ 0 & 0 & 0 & 1 \end{pmatrix}
$$
에서 $p_{2,2} = p_{4,4} = 1$이고 $p_{1,1} = \frac{1}{2}$, $p_{3,3} = \frac{1}{3}$이므로 $A_P = \{2, 4\}$입니다. $p_{1,2} > 0$, $p_{3,4} > 0$이므로 상태 $1$, $3$에서 한 걸음에 $A_P$로 갈 수 있고, $2$, $4$는 $A_P$에 속합니다. 따라서 $P$는 흡수 연쇄이고 $t = 2$, $\tau(1) = 1$, $\tau(2) = 3$, $s = 2$, $\sigma(1) = 2$, $\sigma(2) = 4$입니다. 그 예시에서 계산한 대로
$$
\begin{gathered}
Q = \begin{pmatrix} 1/2 & 1/4 \\ 1/3 & 1/3 \end{pmatrix}, \\
R = \begin{pmatrix} 1/4 & 0 \\ 0 & 1/3 \end{pmatrix}
\end{gathered}
$$
이고, 흡수 연쇄의 근본 행렬은 [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 예시 '네 상태의 예에서 N_A'의 $N = \begin{pmatrix} 8/3 & 1 \\ 4/3 & 2 \end{pmatrix}$입니다.

(4)를 $n = 2$에서 확인합니다. 직접 곱하면
$$
P^2 = \begin{pmatrix} 1/3 & 3/8 & 5/24 & 1/12 \\ 0 & 1 & 0 & 0 \\ 5/18 & 1/12 & 7/36 & 4/9 \\ 0 & 0 & 0 & 1 \end{pmatrix}
$$
입니다. 일시 상태의 행과 열 $(1, 3)$에서 $\begin{pmatrix} 1/3 & 5/24 \\ 5/18 & 7/36 \end{pmatrix}$은 $Q^2$와 같습니다((i)). $Q R = \begin{pmatrix} 1/8 & 1/12 \\ 1/12 & 1/9 \end{pmatrix}$이므로 $R + QR = \begin{pmatrix} 3/8 & 1/12 \\ 1/12 & 4/9 \end{pmatrix}$이고, 이것은 $P^2$의 행 $1, 3$과 열 $2, 4$의 성분과 같습니다((iii)). 첫 행에서 $(Q^2 c_2)_1 = \frac{1}{3} + \frac{5}{24} = \frac{13}{24}$과 $\frac{3}{8} + \frac{1}{12} = \frac{11}{24}$의 합은 $1$입니다((iv)).
:::

:::example[술 취한 사람의 걸음은 흡수 연쇄]
[[examples-of-transition-matrices|전이행렬의 예]]의 (5)의 $5 \times 5$ 행렬 $D$에서 $d_{1,1} = d_{5,5} = 1$이고 $k \in \{2, 3, 4\}$이면 $d_{k,k} = 0$이므로 $A_D = \{1, 5\}$입니다. 같은 항목의 (5)의 (iii)에 의해 모든 상태에서 $\{1, 5\}$에 갈 수 있으므로 $D$는 흡수 연쇄이고, 일시 상태는 $2, 3, 4$, 곧 $t = 3$, $s = 2$입니다.
$$
\begin{gathered}
Q = \begin{pmatrix} 0 & 1/2 & 0 \\ 1/2 & 0 & 1/2 \\ 0 & 1/2 & 0 \end{pmatrix}, \\
R = \begin{pmatrix} 1/2 & 0 \\ 0 & 0 \\ 0 & 1/2 \end{pmatrix}
\end{gathered}
$$
입니다. $R$의 둘째 행은 영행이지만 $R$은 영행렬이 아닙니다. 가운데 상태 $3$에서는 한 걸음에 흡수되지 못합니다.
:::

:::counterexample[흡수 상태가 있어도 흡수 연쇄가 아닌 예]
$$
P = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}
$$
이라 합시다. $p_{1,1} = 1$이고 $p_{2,2} = p_{3,3} = 0$이므로 $A_P = \{1\} \ne \emptyset$입니다. 그런데 $n$이 짝수이면 $P^n$의 둘째 행은 $(0, 1, 0)$, 홀수이면 $(0, 0, 1)$이므로 $(P^n)_{2,1} = 0$이 모든 $n$에서 성립하고, 상태 $2$에서 $A_P$에 갈 수 없습니다. 따라서 이 $P$는 흡수 연쇄가 아닙니다. 흡수 상태가 있다는 것만으로는 흡수 연쇄가 되지 않고, 정의의 둘째 조건이 따로 필요합니다.
:::

## 확인 질문

:::check[P 가 단위행렬이면 일시 상태와 Q 는 어떻게 되는가?]
(2)의 (ii)에 의해 $I_r$은 흡수 연쇄이고 모든 상태가 흡수 상태이므로 일시 상태가 없습니다($t = 0$). $Q$, $R$, $N$은 $t \ge 1$일 때만 정하므로 이 경우에는 정해지지 않고, (3)과 (4)도 쓰이지 않습니다.
:::

:::check[상태가 셋이고 한 상태만 흡수 상태인 연쇄]
$p_{1,1} = 1$, $p_{2,1} = p_{2,3} = \frac{1}{2}$, $p_{3,2} = 1$이고 나머지 성분이 $0$인 $3 \times 3$ 전이행렬 $P$는 흡수 연쇄인가?

$p_{2,2} = 0$, $p_{3,3} = 0$이므로 $A_P = \{1\}$입니다. 상태 $2$에서는 $p_{2,1} > 0$이므로 한 걸음에 $1$로 갈 수 있고, 상태 $3$에서는 $p_{3,2} p_{2,1} = \frac{1}{2} > 0$이어서 [[accessible-states|갈 수 있는 상태]]의 (2)에 의해 두 걸음에 $1$로 갈 수 있습니다. 따라서 흡수 연쇄이고 $\tau(1) = 2$, $\tau(2) = 3$,
$$
Q = \begin{pmatrix} 0 & 1/2 \\ 1 & 0 \end{pmatrix}, \quad
R = \begin{pmatrix} 1/2 \\ 0 \end{pmatrix}
$$
입니다. $R$의 둘째 행이 $0$이어서 상태 $3$에서는 한 걸음에 흡수되지 않지만, (3)대로 $R$ 자체는 영행렬이 아닙니다.
:::
