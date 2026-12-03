---
title: 첫걸음 방정식
title_en: First-Step Equations
aliases: [첫걸음 분석, 첫 단계 분석, first-step analysis, 도달 시각의 기댓값, 도달 확률의 방정식]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: 첫 도달 경로 공간에서 도달한 상태의 확률, 도달 시각의 기댓값, 도달한 상태의 함수의 기댓값이 첫걸음으로 나눈 방정식을 만족한다는 것과, 도달 시각의 기댓값이 유한하고 A 밖에서 출발하면 근본 행렬 N_A 와 c_t 의 곱의 성분이라는 것을 증명한다.
requires: [set, function, real-number-arithmetic, absolute-value, extended-nonnegative-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, series-indexed-from-zero, matrix, matrix-product, stochastic-matrix, invertible-matrix, limit-of-matrix-sequence, accessible-states, discrete-probability-space, random-variable-and-its-distribution, expectation, tail-sum-formula-for-expectation, transition-matrix-outside-a-set, geometric-bound-for-staying-outside, fundamental-matrix-of-a-set, first-hitting-path-space, hitting-time-distribution]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.5절 Mean First Passage Time 의 식 (11.2)–(11.4) 앞뒤 (p.454–455); 11.2절 연습문제 24 (a), 26 (p.427) 와 34 (p.431); 12.2절 Gambler's Ruin 의 q_k 의 관계식 (p.487)
    checked: original
    note: "출처는 11.5절(p.454–455)에서 평균 첫 도달 시간 m_ij 를 'take the expected number of steps required given the outcome of the first step, multiply by the probability that this outcome occurs, and add' 로 계산해 m_ij = p_ij + Σ_{k≠j} p_ik(m_kj + 1) 과 식 (11.2) m_ij = 1 + Σ_{k≠j} p_ik m_kj 를 얻고, 평균 귀환 시간에 대해 식 (11.3)–(11.4) 를 같은 방법으로 얻는다. 이 항목의 (3)이 A = {j} 일 때 이 식들이다. 출처는 그 문단에서 m_kj 를 실수로 놓고 계산한다. 이 항목은 (3)을 [0, ∞]에서 먼저 세우고 (2)로 유한함을 얻는다. 흡수 확률에 대해서는 11.2절 연습문제 34(p.431)가 b_ij = p_ij + Σ_k p_ik b_kj(합은 일시 상태 s_k 에 대해)를 세우고 행렬 꼴로 B = NR 을 이끌게 하는데, 그 식이 이 항목의 (1)이다. 연습문제 24 (a)(p.427)의 w_x = p w_{x+1} + q w_{x−1} 과 12.2절(p.487)의 q_k = p q_{k+1} + q q_{k−1} 도 같은 꼴의 식이다. 11.2절 연습문제 26(p.427)은 술 취한 사람의 걸음에서 흡수까지의 시간의 기댓값 f(x) 가 f(0) = f(n) = 0 과 f(x) = (1/2)f(x − 1) + (1/2)f(x + 1) + 1 을 만족한다는 것을 보이라고 하는데, 이것은 (3)을 그 연쇄에 쓴 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 예시의 N_A, N_A c, P(T > k) 를 sympy로 재계산). 경계 경우(시각 0, k = 0, p = 0)에서 거짓이던 설명 문장 5건과 기호 하나를 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
첫 도달 경로 공간 $(\mathcal{H}_i^A, m_i^A)$, 그 확률 $P_i^A$와 기댓값 $\mathbb{E}_i^A$, 도달 시각 $T$, 도달한 상태 $X_T$는 [[first-hitting-path-space|첫 도달 경로 공간]]의 것이고, 사건의 기호 $P_i^A(T > k)$ 등은 [[hitting-time-distribution|첫 도달 시각의 분포]]의 것이다. $s$, $t$, $\tau$, $Q_A$, $A$ 밖의 상태는 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 것이고, 근본 행렬 $N_A$는 [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 것이다. 기댓값, 기댓값이 있다는 것, $X^+$, $X^-$는 [[expectation|기댓값]]의 것이다. 아래에서 $r$은 자연수, $P = (p_{i,j})$는 $r \times r$ 전이행렬, $A$는 $\{1, \dots, r\}$의 부분집합이고, $A$ 밖의 모든 상태에서 $A$에 갈 수 있다고 가정한다. $g : A \to \mathbb{R}$가 함수이면 $\zeta$에서의 값이 $g(X_T(\zeta))$인 확률변수를 $g(X_T)$로 쓴다.

다음이 성립한다. 아래에서 $i$는 상태이다.

1. (도달한 상태) $a \in A$이면
   $$
   \begin{aligned}
   &P_i^A(X_T = a) = p_{i,a} \\
   &\quad + \sum_{x \notin A} p_{i,x} \, P_x^A(X_T = a)
   \end{aligned}
   $$
   이다. 합은 $A$ 밖의 상태 $x$ 전체에 대한 것이고, $t = 0$이면 빈 합 $0$이다.
2. (도달 시각의 기댓값은 유한) 모든 상태 $i$에서 $T$의 기댓값이 있다. $t = 0$이면 $\mathbb{E}_i^A(T) = 1$이다. $t \ge 1$이면
   $$
   \mathbb{E}_i^A(T) = 1 + \sum_{l=1}^{t} p_{i,\tau(l)} (N_A c_t)_l
   $$
   이고, 특히 $i = \tau(\kappa)$이면 $\mathbb{E}_i^A(T) = (N_A c_t)_\kappa$이다.
3. (도달 시각) $[0, \infty]$에서
   $$
   \mathbb{E}_i^A(T) = 1 + \sum_{x \notin A} p_{i,x} \, \mathbb{E}_x^A(T)
   $$
   이다. (2)에 의해 양쪽은 실수이다.
4. (도달한 상태의 함수) $g : A \to \mathbb{R}$가 함수이면 $g(X_T)$의 기댓값이 있고
   $$
   \begin{aligned}
   &\mathbb{E}_i^A(g(X_T)) \\
   &\quad = \sum_{a \in A} p_{i,a} \, g(a) \\
   &\quad\ \ + \sum_{x \notin A} p_{i,x} \, \mathbb{E}_x^A(g(X_T))
   \end{aligned}
   $$
   이다.
:::

:::english
The space of first-hitting paths $(\mathcal{H}_i^A, m_i^A)$, its probability $P_i^A$ and expectation $\mathbb{E}_i^A$, the hitting time $T$ and the state hit $X_T$ are as in the entry on that space, and event notation such as $P_i^A(T > k)$ is as in the entry on the distribution of the hitting time. $s$, $t$, $\tau$, $Q_A$ and states outside $A$ are as in the entry on the transition matrix restricted outside a set, and the fundamental matrix $N_A$ is as in its entry. Expectation, having an expectation, $X^+$ and $X^-$ are as in the entry on expectation. Below, $r$ is a natural number, $P = (p_{i,j})$ an $r \times r$ transition matrix and $A$ a subset of $\{1, \dots, r\}$, and we assume that from every state outside $A$ one can go to $A$. For a function $g : A \to \mathbb{R}$, $g(X_T)$ denotes the random variable whose value at $\zeta$ is $g(X_T(\zeta))$.

The following hold, $i$ being a state.

1. (State hit) If $a \in A$, then
   $$
   \begin{aligned}
   &P_i^A(X_T = a) = p_{i,a} \\
   &\quad + \sum_{x \notin A} p_{i,x} \, P_x^A(X_T = a),
   \end{aligned}
   $$
   the sum being over all states $x$ outside $A$ (the empty sum $0$ if $t = 0$).
2. (The expected hitting time is finite) For every state $i$, $T$ has an expectation. If $t = 0$, then $\mathbb{E}_i^A(T) = 1$. If $t \ge 1$, then
   $$
   \mathbb{E}_i^A(T) = 1 + \sum_{l=1}^{t} p_{i,\tau(l)} (N_A c_t)_l,
   $$
   and in particular $\mathbb{E}_i^A(T) = (N_A c_t)_\kappa$ if $i = \tau(\kappa)$.
3. (Hitting time) In $[0, \infty]$,
   $$
   \mathbb{E}_i^A(T) = 1 + \sum_{x \notin A} p_{i,x} \, \mathbb{E}_x^A(T).
   $$
   By (2), both sides are real numbers.
4. (Functions of the state hit) If $g : A \to \mathbb{R}$ is a function, then $g(X_T)$ has an expectation and
   $$
   \begin{aligned}
   &\mathbb{E}_i^A(g(X_T)) \\
   &\quad = \sum_{a \in A} p_{i,a} \, g(a) \\
   &\quad\ \ + \sum_{x \notin A} p_{i,x} \, \mathbb{E}_x^A(g(X_T)).
   \end{aligned}
   $$
:::

## 직관

첫걸음 하나를 내디디면 두 경우가 있습니다. 곧바로 $A$에 들어가면 거기서 끝나고, $A$ 밖의 상태 $x$로 가면 그 순간부터는 $x$에서 새로 출발한 것과 같습니다. 그래서 $i$에서 출발했을 때의 양은 "첫걸음에 끝나는 몫"과 "$x$에서 출발했을 때의 양에 $p_{i,x}$를 곱한 것들의 합"으로 나뉩니다. 도달 시각을 셀 때는 이미 내디딘 한 걸음을 더해야 하므로 (3)에 $1$이 붙습니다.

이 "새로 출발한 것과 같다"는 말을 증명하는 것이 [[first-hitting-path-space|첫 도달 경로 공간]]의 (2)입니다. 경로의 맨 앞에 $i$를 붙이는 함수 $\operatorname{pre}_i$가 $x$에서 시작하는 첫 도달 경로를 첫걸음이 $x$인 경로로 옮기면서 질량에 $p_{i,x}$를 곱하고 $T$에 $1$을 더합니다.

(3)에서 기댓값이 무한대일 가능성을 먼저 배제하지 않는 것에 주의하세요. 등식은 $[0, \infty]$에서 성립하고, 유한하다는 것은 (2)가 [[hitting-time-distribution|첫 도달 시각의 분포]]와 근본 행렬로 따로 보입니다. 유한하지 않은 양에 대해 "$h = 1 + Qh$"를 풀어서 값을 구하면 $\infty = 1 + \infty$ 같은 식도 해가 되어 버리기 때문입니다.

## 증명

:::idea
(1), (3), (4)는 [[first-hitting-path-space|첫 도달 경로 공간]]의 (2)의 (iii)을 알맞은 함수 $F$에 쓴 것이다. (2)는 꼬리 합 공식과 [[hitting-time-distribution|첫 도달 시각의 분포]]의 (2)로 $\mathbb{E}(T)$를 $\sum_n (Q_A^n c_t)_\kappa$로 바꾸고 근본 행렬의 급수를 쓴다.
:::

:::hint
(3)에는 $F = T$를 쓴다. $T(\operatorname{pre}_i \zeta) = T(\zeta) + 1$이고 $\sum_{\zeta \in \mathcal{H}_x^A} m_x^A(\zeta) = 1$이다.
:::

:::proof
"합 항목"은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]을, "공간 항목"은 [[first-hitting-path-space|첫 도달 경로 공간]]을 뜻한다. 가정에 의해 공간 항목의 (4)가 모든 상태에서 쓰이므로, 모든 상태 $x$에서 $\sum_{\zeta \in \mathcal{H}_x^A} m_x^A(\zeta) = 1$이다. $0$ 이상인 확률변수 $Y$에 대해 [[expectation|기댓값]]의 정의에 의해 $\mathbb{E}_i^A(Y) = \sum_{\zeta \in \mathcal{H}_i^A} Y(\zeta) \, m_i^A(\zeta)$이다. $P$의 행의 합은 $1$이므로 $\sum_{a \in A} p_{i,a} + \sum_{x \notin A} p_{i,x} = 1$이다.

**(1)의 증명.** $F$를 사건 $\{X_T = a\}$의 지시함수로 두고 공간 항목의 (2)의 (iii)을 쓰자. 합 항목의 (3)의 등호인 경우($F m_i^A$는 사건 밖에서 $0$이다)에 의해 왼쪽은 $P_i^A(X_T = a)$이다. $X_T(1, (i, a')) = a'$이므로 오른쪽의 첫 합 $\sum_{a' \in A} p_{i,a'} F(1, (i, a'))$은 $p_{i,a}$이다. $x \notin A$이면 공간 항목의 (2)의 (ii)에 의해 $X_T(\operatorname{pre}_i \zeta) = X_T(\zeta)$이므로 $\zeta$에서의 값이 $F(\operatorname{pre}_i \zeta)$인 함수는 $\mathcal{H}_x^A$ 위의 사건 $\{X_T = a\}$의 지시함수이고, 안쪽 합은 $P_x^A(X_T = a)$이다. 모든 항이 $[0, 1]$의 실수이므로 등식은 실수의 등식이다.

**(3)의 증명.** (2)보다 먼저 보인다. $F = T$로 두고 공간 항목의 (2)의 (iii)을 쓰면 왼쪽은 $\mathbb{E}_i^A(T)$이고, 오른쪽의 첫 합은 $T(1, (i, a)) = 1$이므로 $\sum_{a \in A} p_{i,a}$이다. $x \notin A$이면 $T(\operatorname{pre}_i \zeta) = T(\zeta) + 1$이므로 합 항목의 (4)에 의해
$$
\begin{aligned}
&\sum_{\zeta \in \mathcal{H}_x^A} (T(\zeta) + 1) \, m_x^A(\zeta) \\
&\quad = \mathbb{E}_x^A(T) + 1
\end{aligned}
$$
이다. [[extended-nonnegative-reals|확장된 0 이상의 실수]]의 (4)의 분배법칙과 유한 합의 덧셈(합 항목의 (1)의 (iii))으로 정리하면 $[0, \infty]$에서
$$
\begin{aligned}
\mathbb{E}_i^A(T) &= \sum_{a \in A} p_{i,a} + \sum_{x \notin A} p_{i,x} \\
&\quad + \sum_{x \notin A} p_{i,x} \, \mathbb{E}_x^A(T)
\end{aligned}
$$
이고, 앞의 두 합의 합은 $1$이다.

**(2)의 증명.** $t \ge 1$이고 $i = \tau(\kappa)$라 하자. 공간 항목의 (4)에 의해 $T$는 값이 자연수인 확률변수이므로 [[tail-sum-formula-for-expectation|꼬리 합으로 구하는 기댓값]]의 (1)에 의해
$$
\mathbb{E}_i^A(T) = \sum_{n \in \mathbb{Z}_{\ge 0}} P_i^A(T > n)
$$
이다. [[hitting-time-distribution|첫 도달 시각의 분포]]의 (2)에 의해 $P_i^A(T > n) = (Q_A^n c_t)_\kappa$이고, [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 (2)의 (iii)에 의해 $n$에서의 값이 $(Q_A^n c_t)_\kappa$인 0부터 번호가 붙은 수열의 급수는 수렴하고 그 합은 $(N_A c_t)_\kappa$이다. 합 항목의 (10)의 (iii)에 의해 위의 합은 실수 $(N_A c_t)_\kappa$이다. 따라서 [[expectation|기댓값]]의 (1)의 (i)에 의해 $T$의 기댓값이 있고 $\mathbb{E}_i^A(T) = (N_A c_t)_\kappa$이다.

이제 $i$를 아무 상태라 하자. $t = 0$이면 (3)의 합은 빈 합이므로 $\mathbb{E}_i^A(T) = 1$이다. $t \ge 1$이면 $\tau$는 $\{1, \dots, t\}$에서 $A$ 밖의 상태 전체로의 전단사이므로 (3)의 합을 $x = \tau(l)$로 옮기고 앞 문단을 쓰면
$$
\mathbb{E}_i^A(T) = 1 + \sum_{l=1}^{t} p_{i,\tau(l)} (N_A c_t)_l
$$
이고 이것은 실수이다. 어느 경우든 기댓값의 (1)의 (i)에 의해 $T$의 기댓값이 있다.

**(4)의 증명.** 가정에 의해 $A \ne \emptyset$이다($A$ 밖의 상태가 있으면 거기서 $A$에 가야 하고, 없으면 $A = \{1, \dots, r\}$이다). $M = \sum_{a \in A} |g(a)|$로 두면 모든 $a \in A$에서 $|g(a)| \le M$이다. 합 항목의 (3)과 (4)에 의해
$$
\begin{aligned}
\mathbb{E}_i^A(|g(X_T)|) &\le \sum_{\zeta \in \mathcal{H}_i^A} M \, m_i^A(\zeta) \\
&= M < \infty
\end{aligned}
$$
이므로 $g(X_T)$의 기댓값이 있다. 같은 까닭으로 모든 상태 $x$에서 $\mathcal{H}_x^A$ 위의 $g(X_T)$의 기댓값이 있다.

$a \in A$에서 $g^+(a) = \max\{g(a), 0\}$, $g^-(a) = \max\{-g(a), 0\}$으로 두면 $g(X_T)^+$는 $\zeta$에서의 값이 $g^+(X_T(\zeta))$인 확률변수이다. $F = g(X_T)^+$에 공간 항목의 (2)의 (iii)을 쓰면, (1)의 증명과 같이 $X_T(1, (i, a)) = a$와 $X_T(\operatorname{pre}_i \zeta) = X_T(\zeta)$에 의해
$$
\begin{aligned}
&\mathbb{E}_i^A(g(X_T)^+) \\
&\quad = \sum_{a \in A} p_{i,a} \, g^+(a) \\
&\quad\ \ + \sum_{x \notin A} p_{i,x} \, \mathbb{E}_x^A(g(X_T)^+)
\end{aligned}
$$
이다. 기댓값의 (2)에 의해 모든 항은 실수이다. $g^-$에 대해서도 같은 식을 얻는다. 두 식을 빼고 기댓값의 (2)의 $\mathbb{E}(Y) = \mathbb{E}(Y^+) - \mathbb{E}(Y^-)$와 $g^+(a) - g^-(a) = g(a)$를 쓰면 (4)의 등식을 얻는다.
:::

## 예시와 반례

:::example[네 상태의 예에서 첫걸음 방정식]
[[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 예시 '상태가 넷이고 목적지가 둘인 경우'에서 $A = \{2, 4\}$, $\tau(1) = 1$, $\tau(2) = 3$입니다.
$$
\begin{gathered}
I_2 - Q_A = \begin{pmatrix} 1/2 & -1/4 \\ -1/3 & 2/3 \end{pmatrix}, \\
N_A = \begin{pmatrix} 8/3 & 1 \\ 4/3 & 2 \end{pmatrix}
\end{gathered}
$$
이므로 (2)에 의해 $\mathbb{E}_1^A(T) = \frac{8}{3} + 1 = \frac{11}{3}$, $\mathbb{E}_3^A(T) = \frac{4}{3} + 2 = \frac{10}{3}$입니다. (3)을 $i = 1$에서 확인하면 $1 + \frac{1}{2} \cdot \frac{11}{3} + \frac{1}{4} \cdot \frac{10}{3} = 1 + \frac{11}{6} + \frac{5}{6} = \frac{11}{3}$입니다.

$N_A R_A$의 첫째 행은 $(\frac{2}{3}, \frac{1}{3})$입니다. $P_1^A(X_T = 2) = \frac{2}{3}$, $P_3^A(X_T = 2) = \frac{1}{3}$을 (1)에 넣으면 $\frac{1}{4} + \frac{1}{2} \cdot \frac{2}{3} + \frac{1}{4} \cdot \frac{1}{3} = \frac{1}{4} + \frac{1}{3} + \frac{1}{12} = \frac{2}{3}$이어서 맞습니다. $A$ 안의 상태 $2$에서 출발하면 $p_{2,2} = 1$이므로 (1)과 (3)은 $P_2^A(X_T = 2) = 1$, $\mathbb{E}_2^A(T) = 1$을 줍니다.
:::

:::example[출발한 상태로 돌아오는 시각]
$r = 3$, $A = \{2\}$이고
$$
P = \begin{pmatrix} 0 & 1 & 0 \\ 1/2 & 0 & 1/2 \\ 0 & 1 & 0 \end{pmatrix}
$$
이라 합시다. 상태 $1$과 $3$에서는 한 걸음에 $2$로 가므로 $\mathbb{E}_1^A(T) = \mathbb{E}_3^A(T) = 1$입니다. $2$에서 출발한 첫 도달 경로는 $2 \to 1 \to 2$와 $2 \to 3 \to 2$뿐이고, (3)은 $\mathbb{E}_2^A(T) = 1 + \frac{1}{2} \cdot 1 + \frac{1}{2} \cdot 1 = 2$를 줍니다. 이것은 두 경로의 길이 $2$의 평균과 같습니다. $A$에 상태 하나만 두고 그 상태에서 출발하면 $T$는 그 상태로 처음 돌아오는 시각입니다.
:::

:::counterexample[A 에 갈 수 없는 상태가 있으면 방정식이 값을 정하지 못하는 예]
$r = 2$, $P = I_2$, $A = \{2\}$라 합시다. 상태 $1$에서는 $A$에 갈 수 없으므로 가정이 성립하지 않습니다. $\mathcal{H}_1^A$의 원소는 $1$에 머물다가 마지막에 $2$로 가는 경로인데 $p_{1,2} = 0$이므로 질량이 모두 $0$이고, 질량의 합은 $1$이 아니라 $0$입니다. (1)의 꼴로 $h(1) = p_{1,2} + p_{1,1} h(1)$을 세우면 $h(1) = h(1)$이 되어 모든 실수가 이 식을 만족합니다. 첫걸음 방정식은 가정 아래에서 참인 식이고, 그 식만으로 값이 하나로 정해지는 것은 아닙니다. 가정 아래에서 $t \ge 1$이면 (3)을 $A$ 밖의 상태에 대해 늘어놓은 식의 해가 하나뿐이라는 것은 [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 (4)의 (i)이 줍니다(확인 질문 'i = τ(κ) 일 때 (3)과 (2)의 식이 서로 맞는 까닭은?').
:::

## 확인 질문

:::check[t = 0 이면 (3)은 무엇을 말하는가?]
모든 상태가 $A$에 속하므로 합은 빈 합이고 $\mathbb{E}_i^A(T) = 1$입니다. [[first-hitting-path-space|첫 도달 경로 공간]]의 (1)의 (ii)에 의해 모든 원소에서 $T = 1$이므로 맞습니다.
:::

:::check[i = τ(κ) 일 때 (3)과 (2)의 식이 서로 맞는 까닭은?]
(3)을 $l$에 대해 늘어놓으면 $t$개 성분의 열 $h = (\mathbb{E}_{\tau(l)}^A(T))_l$이 $h = Q_A h + c_t$를 만족한다는 말입니다. [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 (4)의 (i)에 의해 이 식의 해는 $N_A c_t$ 하나뿐이므로 (2)의 $h = N_A c_t$와 같습니다.
:::
