---
title: 리만 합과 다르부 합
title_en: Riemann Sums and Darboux Sums
aliases: [상합은 리만 합의 상한, 하합은 리만 합의 하한, upper sum as supremum of Riemann sums, lower sum as infimum of Riemann sums]
kind: theorem
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: "[a, b] 위의 유계함수 f 와 분할 P 에서 다르부 상합은 P 위의 모든 리만 합의 상한이고 하합은 하한이다. 상합과 하합에 ε 만큼 가까운 리만 합이 있다는 것, f 가 유계가 아니면 표본점 하나만 바꾸어 리만 합을 얼마든지 크게 바꿀 수 있어 리만 합 전체의 집합이 유계가 아니라는 것, 따라서 f 가 유계인 것은 정확히 한 분할 위의 리만 합 전체의 집합이 유계일 때라는 것을 함께 진술한다. 표본점을 작은 구간마다 고르지 않고, 표본점을 하나씩 바꾸는 귀납으로 증명한다."
requires: [mathematical-induction, negation-of-quantified-statements, proof-by-contradiction, prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, upper-bound-and-supremum, supremum-and-arithmetic, real-valued-function, bounded-function, supremum-of-function-values, interval, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, partition-of-an-interval, darboux-sums, riemann-integral, riemann-sum, dirichlet-function]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "3.1 Definition of the Integral, 소절 The Integral as the Area Under a Curve, Theorem 3.1.2 와 그 증명 (trench_real_analysis.tex:8849–8913); 소절 Upper and Lower Integrals, Theorem 3.1.4 와 그 증명 (tex:8987–9033); 연습문제 3.1.2, 3.1.7, 3.1.8 (tex:9256–9270, 9317–9338)"
    checked: original
    note: "출처 Theorem 3.1.4(tex:8987–8998)는 유계인 f 와 분할 P 에서 상합 S(P) 가 P 위의 모든 리만 합의 집합의 상한이고 하합 s(P) 가 하한이라는 것이고, 이 항목의 (1)과 같다. 출처의 증명(tex:9000–9033)은 ε > 0 에 대해 작은 구간마다 f(c̄_j) > M_j − ε/(n(x_j − x_{j−1})) 인 점 c̄_j 를 고르고(choose), 그 점들의 리만 합이 S(P) − ε 보다 크다고 한다. 하합판 (b)는 연습문제 3.1.7(tex:9317–9322)로 둔다. 이 항목은 작은 구간마다 점을 고르는 대신, 리만 합의 집합의 상계 A 를 하나 두고 '앞의 k 개 항을 M_i Δx_i 로 바꾼 합도 A 이하'를 k 에 대한 귀납으로 보인다. 귀납 단계에서는 한 표본점만 바꾼 표본점 함수(riemann-sum 의 (2))를 쓰고 다르부 합의 (1)로 M_{k+1} 을 누르므로 점을 고르지 않는다. (2)의 ε 꼴은 상한의 정의에서 존재를 한 번 쓴다. 출처 Theorem 3.1.2(tex:8849–8851)는 f 가 [a, b] 에서 유계가 아니면 리만 합으로 정의한 뜻으로 적분가능하지 않다는 것이고, 증명(tex:8853–8913)은 모든 분할 P 와 M > 0 에 대해 |σ − σ′| ≥ M 인 두 리만 합이 있음을 보이며 나머지를 연습문제 3.1.2 로 둔다. 이 항목의 (3)의 (ii)는 그 증명의 핵심 부분을 진술로 올린 것이다. 출처의 증명은 귀류로 모든 j 에서 |f(x) − f(c_j)| < M/(x_j − x_{j−1}) 이라 하고 |f(x)| ≤ max_{1≤j≤n}|f(c_j)| + M/(x_j − x_{j−1}) 이라 적는데, 오른쪽의 둘째 항은 첨자 j 가 max 밖에 있어 뜻이 정해지지 않는다(최대는 두 항의 합 전체에 걸려야 한다). 이 항목은 (3)의 (i)에서 '모든 작은 구간 위에서 유계이면 [a, x_k] 위에서 유계'를 k 에 대한 귀납으로 보여 최대를 쓰지 않는다. (3)의 (iii)과 (4)는 (ii)에서 바로 나온다. 출처 연습문제 3.1.2 의 (b)(tex:9265–9269)가 가정하는 것(어떤 M > 0 이 있어 모든 δ > 0 에 메시가 δ 보다 작은 분할 위의 두 리만 합의 차가 M 이상)은 f 가 유계가 아니면 (3)의 (ii)에 의해 모든 분할에서 성립한다. 반례 '상합이 리만 합으로 나오지 않는 함수'는 출처 연습문제 3.1.8 의 (c)(tex:9335–9336, s(P) 와 S(P) 가 리만 합이 아닌 예를 들라)에 대한 한 답이다. 예시 '디리클레 함수의 리만 합'의 함수는 출처 Example 3.1.5(tex:9037–9061)가 m_j = 0, M_j = 1 을 계산하는 함수와 같다."
  - ref: lebl-basic-analysis
    loc: 5.1절(5.1.1 소절) Example 5.1.4 (p.183); 5.1절(5.1.4 소절) 연습문제 5.1.7 (p.189), 연습문제 5.1.15 (p.190)
    checked: original
    note: "출처 연습문제 5.1.7(p.189)은 적분가능한 f 에서 모든 표본점의 모임 {c_1, …, c_n} 에 대해 리만 합이 적분에 ε 보다 가까운 분할이 있음을 보이라는 물음이다. riemann-sum 의 (3)과 riemann-integral 의 (1)에 의해 모든 리만 합과 적분이 L(P, f) 와 U(P, f) 사이에 있으므로, U(P, f) − L(P, f) < ε 인 분할이 그 물음의 분할이 된다. 이 항목의 (1)은 그 범위가 가장 좁다는 것, 곧 상합과 하합이 리만 합들의 상한과 하한이라는 것이다. 확인 질문 '유계인 $f$와 분할 $P$에서 $U(P, f) = L(P, f)$이면 $P$ 위의 리만 합은 몇 가지 값을 갖는가?'는 출처 연습문제 5.1.15(p.190, 유계인 f 와 분할 P 에서 L(P, f) = U(P, f) 이면 f 가 상수함수임을 보이라)와 같은 가정을 쓴다. 예시 '디리클레 함수의 리만 합'의 함수는 출처 Example 5.1.4(p.183)가 모든 분할에서 m_i = 0, M_i = 1 을 계산하는 디리클레 함수와 같다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 표본점 고르기를 한 좌표씩 바꾸는 귀납으로 바꿨고 Trench Lemma 3.2.4 의 δ 를 고쳐 썼다"
added: 2026-11-29
---

:::statement
$[a, b]$의 분할과 그 점, 작은 구간, 길이 $\Delta x_i$는 [[partition-of-an-interval]]의 것이고, 다르부 합 $L(P, f)$, $U(P, f)$와 $m_i$, $M_i$는 [[darboux-sums]]의 것이며, 표본점 함수, 리만 합 $R(P, c, f)$, 리만 합 전체의 집합은 [[riemann-sum]]의 것이다. 함수의 유계는 [[bounded-function]]의 것이고, "집합 위에서 유계"는 [[supremum-of-function-values]]의 것이며, 상한 $\sup$, 하한 $\inf$는 [[upper-bound-and-supremum]]의 것이다. 아래에서 $a$, $b$는 $a < b$인 실수, $P$는 점이 $x_0, \dots, x_n$인 $[a, b]$의 분할, $f : [a, b] \to \mathbb{R}$이고, $f$의 $P$ 위의 리만 합 전체의 집합 $\{R(P, c, f) : c\text{는 } P\text{의 표본점 함수}\}$를 이 항목에서 $\mathcal{E}_P$로 쓴다.

1. (상합은 상한, 하합은 하한) $f$가 유계이면 $U(P, f) = \sup \mathcal{E}_P$이고 $L(P, f) = \inf \mathcal{E}_P$이다.
2. (가까운 리만 합) $f$가 유계이고 $\varepsilon$이 양수이면 $U(P, f) - \varepsilon < R(P, c, f)$인 $P$의 표본점 함수 $c$와 $R(P, c', f) < L(P, f) + \varepsilon$인 $P$의 표본점 함수 $c'$이 있다. 그런 $c$, $c'$에서 $R(P, c, f) - R(P, c', f) > U(P, f) - L(P, f) - 2\varepsilon$이다.
3. (유계가 아닌 함수) $f$가 유계가 아니라 하자.
   - (i) $1 \le j \le n$인 정수 $j$가 있어 $f$는 $[x_{j-1}, x_j]$ 위에서 유계가 아니다.
   - (ii) $P$의 모든 표본점 함수 $c$와 모든 실수 $M$에 대하여, $c$의 어떤 $j$번째 표본점을 어떤 실수 $t$로 바꾼 표본점 함수 $c'$([[riemann-sum]]의 (2))이 있어 $|R(P, c', f) - R(P, c, f)| > M$이다.
   - (iii) $P$ 위의 리만 합 전체의 집합 $\mathcal{E}_P$는 유계가 아니다.
4. (유계의 판정) $f$가 유계인 것은 정확히 $\mathcal{E}_P$가 유계일 때이다. 이것은 $[a, b]$의 어느 분할 $P$에서나 성립한다.
:::

:::english
Partitions of $[a, b]$, their points, subintervals, and lengths $\Delta x_i$ are those of the entry on partitions of an interval; the Darboux sums $L(P, f)$, $U(P, f)$ and $m_i$, $M_i$ are those of the entry on Darboux sums; and sample-point functions, Riemann sums $R(P, c, f)$, and the set of all Riemann sums are those of the entry on Riemann sums. Boundedness of a function is that of the entry on bounded functions, "bounded on a set" is that of the entry comparing suprema of function values, and $\sup$, $\inf$ are those of the entry on upper bounds and suprema. Below, $a$ and $b$ are real numbers with $a < b$, $P$ is a partition of $[a, b]$ with points $x_0, \dots, x_n$, and $f : [a, b] \to \mathbb{R}$; in this entry the set $\{R(P, c, f) : c \text{ a sample-point function of } P\}$ of all Riemann sums of $f$ over $P$ is written $\mathcal{E}_P$.

1. (The upper sum is the supremum, the lower sum the infimum) If $f$ is bounded, then $U(P, f) = \sup \mathcal{E}_P$ and $L(P, f) = \inf \mathcal{E}_P$.
2. (Nearby Riemann sums) If $f$ is bounded and $\varepsilon$ is positive, there are a sample-point function $c$ of $P$ with $U(P, f) - \varepsilon < R(P, c, f)$ and a sample-point function $c'$ of $P$ with $R(P, c', f) < L(P, f) + \varepsilon$. For such $c$ and $c'$, $R(P, c, f) - R(P, c', f) > U(P, f) - L(P, f) - 2\varepsilon$.
3. (Unbounded functions) Suppose $f$ is not bounded.
   - (i) There is an integer $j$ with $1 \le j \le n$ such that $f$ is not bounded on $[x_{j-1}, x_j]$.
   - (ii) For every sample-point function $c$ of $P$ and every real number $M$, there is a sample-point function $c'$ obtained from $c$ by replacing some $j$-th sample point by some real number $t$ (as in (2) of the entry on Riemann sums) such that $|R(P, c', f) - R(P, c, f)| > M$.
   - (iii) The set $\mathcal{E}_P$ of all Riemann sums over $P$ is not bounded.
4. (A test for boundedness) $f$ is bounded exactly when $\mathcal{E}_P$ is bounded. This holds for every partition $P$ of $[a, b]$.
:::

## 직관

상합은 작은 구간마다 값의 상한을 높이로 쓴 어림이고, 리만 합은 작은 구간마다 실제 값 하나를 높이로 쓴 어림입니다. 상한은 실제 값에 얼마든지 가깝게 다가가는 수이므로, 표본점을 잘 잡으면 리만 합도 상합에 얼마든지 가까워집니다. (1)은 이것을 "상합은 리만 합들의 상한"이라는 말로 적은 것입니다. 상한이 실제 값으로 나오지 않는 함수에서는 상합 자체가 리만 합이 아닐 수 있습니다(아래 반례).

증명에서는 작은 구간마다 상한에 가까운 점을 하나씩 고르지 않습니다. 그 대신 "모든 리만 합이 $A$ 이하이면 상합도 $A$ 이하"를 보입니다. 표본점을 첫째부터 하나씩 상한으로 바꿔도 합이 $A$를 넘지 않는다는 것을 차례로 확인하는데, 한 번에 바꾸는 것은 표본점 하나뿐이고 그 표본점이 작은 구간의 어느 점이든 합이 $A$ 이하이므로 그 작은 구간의 상한을 넣어도 $A$ 이하입니다.

$f$가 유계가 아니면 어느 작은 구간 하나에서 값이 한없이 커지거나 작아집니다. 그 작은 구간의 표본점 하나만 옮겨도 리만 합이 얼마든지 바뀌므로((3)), 리만 합들은 한 수 근처에 모일 수 없습니다.

## 증명

:::idea
(1)은 상계 $A$에 대한 귀납이다. 앞의 $k$개 항을 $M_i\Delta x_i$로, 나머지를 $f(c_i)\Delta x_i$로 둔 합이 모든 표본점 함수에서 $A$ 이하라는 것을 $k = 0$부터 $n$까지 보인다. (3)은 "모든 작은 구간 위에서 유계이면 $[a, x_k]$ 위에서 유계"의 귀납과 표본점 하나 바꾸기이다.
:::

:::hint
$k$에서 $k + 1$로 갈 때, $(k + 1)$번째 표본점을 $[x_k, x_{k+1}]$의 아무 점 $t$로 바꾼 표본점 함수에 귀납 가정을 쓰면 $f(t)\Delta x_{k+1}$이 $t$와 무관한 수 이하이다.
:::

:::hint
(3)의 (ii): $f$가 유계가 아닌 작은 구간에서 $|f(t)| > |f(c_j)| + |M|/\Delta x_j$인 $t$를 잡는다.
:::

:::proof
실수의 계산은 [[real-number-arithmetic]]의 (K1)–(K12)로, 순서는 [[real-order-axioms]]와 [[order-properties-of-reals]]로 다루며, 그 (10)에 의해 정수 사이의 부등식도 실수의 부등식으로 읽는다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7)로 다룬다. "리만 합 ($k$)", "다르부 ($k$)", "유한 합 ($k$)", "쪼개기 ($k$)", "선형성 ($k$)"은 각각 [[riemann-sum]], [[darboux-sums]], [[finite-sum-of-reals]], [[splitting-and-shifting-finite-sums]], [[linearity-and-order-of-finite-sums]]의 번호이다. 이 증명의 유한 합은 모두 $1 \le i \le n$에서 정해진 항의 합이고, 선형성 (8)에 의해 유한 합 (2)–(4)와 쪼개기 (1)을 그대로 쓴다. [[partition-of-an-interval]]의 (2)에 의해 모든 $i$에서 $\Delta x_i > 0$이다.

**1의 증명.** $f$가 유계라 하자. 리만 합 (3)에 의해 $\mathcal{E}_P$의 모든 원소는 $U(P, f)$ 이하이므로 $U(P, f)$는 $\mathcal{E}_P$의 상계이다. [[upper-bound-and-supremum]]의 상한의 정의에 의해, $\mathcal{E}_P$의 모든 상계 $A$에서 $U(P, f) \le A$임을 보이면 $U(P, f) = \sup \mathcal{E}_P$이다.

$A$를 $\mathcal{E}_P$의 상계라 하자. $P$의 표본점 함수 $c$와 $0 \le k \le n$인 정수 $k$에 대하여
$$
T_k(c) = \sum_{i=1}^{k} M_i\Delta x_i + \sum_{i=k+1}^{n} f(c_i)\Delta x_i
$$
로 두고(두 합은 각각 $1 \le i \le n$에서 정해진 항 $M_i\Delta x_i$와 $f(c_i)\Delta x_i$의 합이다), $0$ 이상의 정수 $k$에 대한 명제 $S_k$를 "$k \le n$이면 $P$의 모든 표본점 함수 $c$에서 $T_k(c) \le A$이다"로 둔다. [[mathematical-induction|수학적 귀납법]]을 시작점 $0$으로 쓴다.

$S_0$: 유한 합 (2)에 의해 $\sum_{i=1}^{0} M_i\Delta x_i = 0$이므로 $T_0(c) = R(P, c, f)$이고, 이것은 $\mathcal{E}_P$의 원소이므로 $A$ 이하이다.

$S_k \Rightarrow S_{k+1}$: $k \ge 0$이라 하고 $S_k$가 참이라 하자. $k + 1 \le n$이라 하면 $k \le n$이므로 $S_k$에 의해 모든 표본점 함수 $c$에서 $T_k(c) \le A$이다. 표본점 함수 $c$를 하나 두고
$$
W = \sum_{i=1}^{k} M_i\Delta x_i + \sum_{i=k+2}^{n} f(c_i)\Delta x_i
$$
로 둔다($k + 1 \le n$이므로 둘째 합의 시작 번호 $k + 2$와 끝 번호 $n$은 $k + 1 \le n$을 만족하고, $k + 1 = n$이면 둘째 합은 빈 합이다). $x_k \le t \le x_{k+1}$인 실수 $t$마다 $c$의 $(k + 1)$번째 표본점을 $t$로 바꾼 표본점 함수를 $c^t$라 하자(리만 합 (2)). $i \ne k + 1$이면 $c^t_i = c_i$이므로, 쪼개기 (1)과 유한 합 (2), (4)에 의해
$$
\begin{aligned}
T_k(c^t) &= \sum_{i=1}^{k} M_i\Delta x_i \\
&\quad + f(t)\Delta x_{k+1} \\
&\quad + \sum_{i=k+2}^{n} f(c_i)\Delta x_i \\
&= W + f(t)\Delta x_{k+1}
\end{aligned}
$$
이다. 귀납 가정에 의해 $W + f(t)\Delta x_{k+1} \le A$이고, $\Delta x_{k+1} > 0$이므로 [[order-properties-of-reals]]의 (2)의 (ii)와 (6)의 (i), (iv)에 의해 $f(t) \le (A - W)(\Delta x_{k+1})^{-1}$이다. 이 부등식은 $[x_k, x_{k+1}]$의 모든 $t$에서 성립하고 $W$는 $t$와 무관하므로, 다르부 (1)에 의해 $M_{k+1} \le (A - W)(\Delta x_{k+1})^{-1}$이고, 다시 (6)의 (iv)에 의해 $M_{k+1}\Delta x_{k+1} + W \le A$이다. 한편 유한 합 (3)과 덧셈의 교환·결합법칙에 의해
$$
\begin{aligned}
T_{k+1}(c) &= \sum_{i=1}^{k} M_i\Delta x_i \\
&\quad + M_{k+1}\Delta x_{k+1} \\
&\quad + \sum_{i=k+2}^{n} f(c_i)\Delta x_i \\
&= W + M_{k+1}\Delta x_{k+1}
\end{aligned}
$$
이므로 $T_{k+1}(c) \le A$이다. $c$는 아무 표본점 함수였으므로 $S_{k+1}$이 참이다. $k + 1 \le n$이 아니면 $S_{k+1}$은 가정이 거짓인 조건문이므로 참이다.

따라서 모든 $k \ge 0$에서 $S_k$가 참이고, $S_n$과 리만 합 (1)의 왼쪽 끝 표본점 함수 $c$에서 유한 합 (2)에 의해 $T_n(c) = \sum_{i=1}^{n} M_i\Delta x_i + 0 = U(P, f) \le A$이다.

하합도 같은 꼴로 보인다. 리만 합 (3)에 의해 $L(P, f)$는 $\mathcal{E}_P$의 하계이다. $A'$을 $\mathcal{E}_P$의 하계라 하고 $T'_k(c) = \sum_{i=1}^{k} m_i\Delta x_i + \sum_{i=k+1}^{n} f(c_i)\Delta x_i$로 두어, "$k \le n$이면 모든 $c$에서 $A' \le T'_k(c)$"를 같은 귀납으로 보인다. 바뀌는 곳은 귀납 단계뿐이다. $W' = \sum_{i=1}^{k} m_i\Delta x_i + \sum_{i=k+2}^{n} f(c_i)\Delta x_i$로 두면 귀납 가정에서 $A' \le W' + f(t)\Delta x_{k+1}$, 곧 $(A' - W')(\Delta x_{k+1})^{-1} \le f(t)$가 $[x_k, x_{k+1}]$의 모든 $t$에서 성립하고, 다르부 (1)의 하한 쪽 문장에 의해 $(A' - W')(\Delta x_{k+1})^{-1} \le m_{k+1}$이므로 $A' \le W' + m_{k+1}\Delta x_{k+1} = T'_{k+1}(c)$이다. 그래서 $A' \le T'_n(c) = L(P, f)$이고, 하한의 정의에 의해 $L(P, f) = \inf \mathcal{E}_P$이다.

**2의 증명.** $U(P, f) - \varepsilon < U(P, f)$이고 (1)에 의해 $U(P, f) = \sup \mathcal{E}_P$이므로, [[upper-bound-and-supremum]]의 (4)에 의해 $U(P, f) - \varepsilon < r$인 $\mathcal{E}_P$의 원소 $r$이 있다. $\mathcal{E}_P$의 뜻에 의해 $r = R(P, c, f)$인 표본점 함수 $c$가 있다. 하한 쪽도 그 (4)의 하계에 관한 문장으로 $R(P, c', f) < L(P, f) + \varepsilon$인 $c'$을 얻는다. 둘째 부등식에 $-1$을 곱해 첫째와 더하면([[order-properties-of-reals]]의 (3)의 (iii), (2)의 (iv)) $R(P, c, f) - R(P, c', f) > U(P, f) - \varepsilon - L(P, f) - \varepsilon$이다.

**3의 증명.** (i) 결론이 거짓이라 하자. 그러면 $1 \le j \le n$인 모든 $j$에서 $f$는 $[x_{j-1}, x_j]$ 위에서 유계이다. $1$ 이상의 정수 $k$에 대한 명제 $V_k$를 "$k \le n$이면 $f$는 $[x_0, x_k]$ 위에서 유계이다"로 두고 시작점 $1$인 귀납으로 보인다. ($k \ge 1$이면 [[partition-of-an-interval]]의 (1)에 의해 $x_0 < x_k$이므로 $[x_0, x_k]$라 쓸 수 있다.) $V_1$은 가정이다. $V_k$가 참이고 $k + 1 \le n$이라 하자. [[supremum-of-function-values]]의 첫째 목록의 첫째 문장에 의해 $[x_0, x_k]$의 모든 $x$에서 $|f(x)| \le B_1$인 실수 $B_1$이 있고, 가정에 의해 $[x_k, x_{k+1}]$의 모든 $x$에서 $|f(x)| \le B_2$인 실수 $B_2$가 있다. $x \in [x_0, x_{k+1}]$이면 [[order-properties-of-reals]]의 (1)의 (iii)에 의해 $x \le x_k$이거나 $x_k < x$이므로 $x \in [x_0, x_k]$이거나 $x \in [x_k, x_{k+1}]$이고, 어느 경우나 [[absolute-value]]의 (10)에 의해 $|f(x)| \le \max\{B_1, B_2\}$이다. 따라서 $V_{k+1}$이 참이다. $V_n$과 [[partition-of-an-interval]]의 (1)의 $x_0 = a$, $x_n = b$에 의해 $f$는 $[a, b]$ 위에서 유계이고, 같은 첫째 문장에 의해 [[bounded-function]]의 뜻으로 유계이다. 이것은 가정과 맞지 않으므로([[proof-by-contradiction|귀류법]]) (i)이 성립한다.

(ii) $c$를 표본점 함수, $M$을 실수라 하자. (i)에 의해 $f$가 $[x_{j-1}, x_j]$ 위에서 유계가 아닌 정수 $j$($1 \le j \le n$)가 있다. 실수 $K = |f(c_j)| + |M|(\Delta x_j)^{-1}$을 두자. $f$가 $[x_{j-1}, x_j]$ 위에서 유계가 아니므로, 같은 첫째 문장과 [[negation-of-quantified-statements|한정 기호가 있는 명제의 부정]]에 의해 "$[x_{j-1}, x_j]$의 모든 $x$에서 $|f(x)| \le K$"가 거짓이고, $|f(t)| > K$인 $t \in [x_{j-1}, x_j]$가 있다([[order-properties-of-reals]]의 (1)의 (iii)). $c'$을 $c$의 $j$번째 표본점을 $t$로 바꾼 표본점 함수라 하자. [[triangle-inequality]]의 (2)와 [[absolute-value]]의 (6)에 의해 $|f(t) - f(c_j)| \ge |f(t)| - |f(c_j)| > |M|(\Delta x_j)^{-1}$이다. 리만 합 (2)와 [[absolute-value]]의 (4), (1)에 의해
$$
\begin{aligned}
&|R(P, c', f) - R(P, c, f)| \\
&\quad = |f(t) - f(c_j)|\,\Delta x_j \\
&\quad > |M| \ge M
\end{aligned}
$$
이다. 가운데 부등식은 $\Delta x_j > 0$을 곱한 것이고([[order-properties-of-reals]]의 (4)의 (i)), 마지막은 [[absolute-value]]의 (6)이다.

(iii) $\mathcal{E}_P$가 유계라 하자. 그러면 $\mathcal{E}_P$의 하계 $l$과 상계 $u$가 있다. 리만 합 (1)의 왼쪽 끝 표본점 함수 $c$를 두고 (ii)를 $M = u - l$에 쓰면 $|R(P, c', f) - R(P, c, f)| > u - l$인 표본점 함수 $c'$이 있다. 그러나 두 리만 합은 모두 $\mathcal{E}_P$의 원소이므로 $l$ 이상 $u$ 이하이고, 그 차는 $-(u - l)$ 이상 $u - l$ 이하이므로 [[absolute-value]]의 (7)에 의해 차의 절댓값은 $u - l$ 이하이다. 이것은 맞지 않으므로 $\mathcal{E}_P$는 유계가 아니다.

**4의 증명.** $f$가 유계이면 리만 합 (3)에 의해 $\mathcal{E}_P$는 유계이다. $f$가 유계가 아니면 (3)의 (iii)에 의해 $\mathcal{E}_P$는 유계가 아니다. 따라서 $\mathcal{E}_P$가 유계이면 $f$는 유계이다. $P$는 $[a, b]$의 아무 분할이었다. $\blacksquare$
:::

## 예시와 반례

:::example[디리클레 함수의 리만 합]
$[a, b]$ 위의 디리클레 함수 $D$와 분할 $P$를 봅시다. [[dirichlet-function|디리클레 함수]]의 (3)에 의해 $L(P, D) = 0$이고 $U(P, D) = b - a$이므로, [[riemann-sum|리만 합]]의 (3)에 의해 모든 리만 합은 $0$ 이상 $b - a$ 이하입니다. 표본점 함수 $c$의 리만 합은 $c_i$가 유리수인 $i$에서는 $\Delta x_i$를, 무리수인 $i$에서는 $0$을 더한 수입니다.

(1)은 이 수들의 상한이 정확히 $b - a$이고 하한이 정확히 $0$이라는 것이고, (2)는 양수 $\varepsilon$이 아무리 작아도 $b - a - \varepsilon$보다 큰 리만 합과 $\varepsilon$보다 작은 리만 합이 이 분할 위에 함께 있다는 것입니다. 그래서 두 리만 합의 차가 $b - a - 2\varepsilon$보다 큰 표본점 함수의 쌍이 있습니다. 상합과 하합의 차 $b - a$는 분할을 바꾸어도 작아지지 않습니다. 디리클레 함수가 적분가능하지 않다는 것([[riemann-integral|리만 적분]]의 (5))을 리만 합으로 보면 이렇게 보입니다.
:::

:::counterexample[상합이 리만 합으로 나오지 않는 함수]
$[0, 2]$ 위에서 $x \ne 1$이면 $f(x) = 1 - |x - 1|$, $f(1) = 0$인 함수 $f$와 분할 $P = \{0, 2\}$를 봅시다. $x \ne 1$이면 $|x - 1| > 0$이어서 $f(x) < 1$이고, $f(1) = 0 < 1$이므로 $f$의 값은 모두 $1$보다 작습니다. 한편 $0 < s < 1$인 $s$에 대해 $x = 1 + s$는 $[0, 2]$의 점이고 $f(x) = 1 - s$이므로 $1$보다 작은 어떤 수도 상계가 아닙니다. 그래서 $M_1 = 1$이고 $U(P, f) = 1 \cdot 2 = 2$입니다.

$P$의 표본점 함수는 $c_1$ 하나로 정해지고 리만 합은 $2f(c_1) < 2$입니다. 그래서 $U(P, f) = 2$는 리만 합이 아니고, (1)이 말하는 상한은 최댓값이 아닙니다. (2)대로 $\varepsilon$이 양수이면 $0 < s < 1$이고 $s < \varepsilon/2$인 $s$를 잡아 $c_1 = 1 + s$로 두면 리만 합 $2 - 2s$가 $2 - \varepsilon$보다 큽니다. 하합은 $f(0) = 0$이 값으로 나오므로 $L(P, f) = 0$이고, $c_1 = 0$의 리만 합이 하합입니다.
:::

:::counterexample[아래로는 유계인 리만 합의 집합]
$[0, 2]$ 위에서 $x \ne 1$이면 $g(x) = 1/|x - 1|$, $g(1) = 0$인 함수 $g$는 $0$ 이상이고 유계가 아닙니다. 분할 $\{0, 2\}$ 위의 리만 합은 $2g(c_1)$이므로 모두 $0$ 이상이어서 리만 합 전체의 집합은 아래로는 유계입니다. 그래도 위로는 유계가 아니므로(자연수 $N$에 대해 $c_1 = 1 + 1/N$이면 리만 합이 $2N$), (3)의 (iii)대로 유계가 아닙니다. (3)의 (iii)은 "위로도 아래로도 유계가 아니다"를 말하지 않습니다.
:::

## 확인 질문

:::check[분할 $\{a, b\}$ 위에서 유계인 $f$의 리만 합 전체의 집합은 무엇이고, (1)은 무엇을 말하는가?]
표본점 함수는 $c_1 \in [a, b]$ 하나로 정해지므로 리만 합 전체의 집합은 $\{(b - a)f(t) : t \in [a, b]\}$입니다. (1)은 그 상한이 $U(\{a, b\}, f)$라는 것이고, [[darboux-sums|다르부 합]]의 (5)에 의해 이 값은 $\sup f([a, b]) \cdot (b - a)$입니다. [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (2)에 의해 양수 $b - a$를 곱한 집합의 상한은 원래 집합의 상한에 $b - a$를 곱한 것이므로 두 말이 맞습니다.
:::

:::check[유계인 $f$와 분할 $P$에서 $U(P, f) = L(P, f)$이면 $P$ 위의 리만 합은 몇 가지 값을 갖는가?]
한 가지입니다. [[riemann-sum|리만 합]]의 (3)에 의해 모든 리만 합은 $L(P, f)$ 이상 $U(P, f)$ 이하이고 두 수가 같으므로, 모든 리만 합이 그 수와 같습니다. 표본점 함수가 있으므로(그 (1)) 그런 리만 합이 실제로 있습니다.
:::
