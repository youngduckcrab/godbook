---
title: 집합 밖으로 제한한 행렬
title_en: The Transition Matrix Restricted Outside a Set
aliases: [Q_A, R_A, 밖에 머무는 경로, 정준형의 Q 와 R, restriction of a transition matrix, canonical form blocks]
kind: definition
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: 전이행렬 P 와 상태의 집합 A 에 대하여, A 밖의 상태를 크기순으로 나열해 P 의 성분 가운데 A 밖에서 A 밖으로 가는 것으로 만든 정사각행렬 Q_A 와 A 밖에서 A 로 가는 것으로 만든 행렬 R_A 를 정의하고, Q_A 의 거듭제곱의 성분이 A 밖에만 머무는 경로를 따른 곱의 합이라는 것과 그 행의 합의 어림을 증명한다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, bijective-iff-inverse-is-a-function, function-composition, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, finite-sum-of-vectors, sum-over-a-finite-set, increasing-listing-of-finite-set, matrix, matrix-product, power-of-linear-map, stochastic-matrix, matrix-power-as-path-sum]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.2절 Absorbing Markov Chains, 소절 Canonical Form (p.416–417); 11.3절 연습문제 1 (p.442)
    checked: original
    note: "출처는 흡수 연쇄의 상태를 흡수하지 않는 상태(transient) t 개가 먼저, 흡수 상태 r 개가 나중에 오도록 번호를 다시 매기고, 전이행렬을 블록 꼴 (Q R; 0 I) 로 쓴다(p.416–417). 여기서 Q 는 t × t, R 은 영행렬이 아닌 t × r 행렬이다(p.417). 이어서 P^n 이 (Q^n *; 0 I) 꼴이고 'the entries of Q^n give the probabilities for being in each of the transient states after n steps for each possible transient starting state' 라고 적고, P^n 의 꼴은 'standard matrix algebra argument' 로 얻는다고만 한다(p.417). 출처의 r 은 흡수 상태의 개수이고 이 항목의 r 은 상태 전체의 개수이며, 이 항목의 t 가 출처의 t 에 해당한다. 이 항목은 번호를 다시 매기지 않고 A 밖의 상태를 크기순으로 나열해 Q_A, R_A 를 정하며, A 가 흡수 상태의 집합이라고 가정하지 않는다. (3)의 경로의 합과 (4)의 어림은 출처의 위 문장을 경로의 말로 진술하고 증명한 것이다. 확인 질문 '두 상태가 모두 반반으로 움직일 때 목적지가 상태 2 이면?' 의 P 는 11.3절 연습문제 1(a)(p.442)의 행렬과 같다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 유한열 항목 메모의 출처 주장('countabl' 등 세 검색어 22건)을 다시 찾아 표본 확인했다."
added: 2026-12-03
---

:::statement
전이행렬, 상태, 성분별 순서 $\le$, $\ge O$와 모든 성분이 $1$인 $m \times 1$ 행렬 $c_m$은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고($m$은 자연수), 거듭제곱 $P^n$($n$은 $0$ 이상인 정수)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. $n$단계 경로, $\Omega_n$, $\Omega_n(i, j)$와 경로를 따른 곱 $\theta_P(\omega)$는 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 것이고, 유한집합 위의 합 $\sum_{x \in E}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 크기순 나열은 [[increasing-listing-of-finite-set|유한집합의 크기순 나열]]의 것이고, 원소의 개수 $|E|$는 [[number-of-elements-is-unique]]의 것이다. 아래에서 $r$은 자연수, $P$는 $r \times r$ 전이행렬, $A$는 $\{1, \dots, r\}$의 부분집합이다. $A$에 속하지 않는 상태를 **$A$ 밖의 상태**라 한다. 그 집합은 $\{1, \dots, r\} - A$이다.

**개수와 나열.** $s = |A|$, $t = |\{1, \dots, r\} - A|$로 둔다. $t \ge 1$이면 $\{1, \dots, r\} - A$의 크기순 나열을 $\tau : \{1, \dots, t\} \to \{1, \dots, r\} - A$로 쓰고, $s \ge 1$이면 $A$의 크기순 나열을 $\sigma : \{1, \dots, s\} \to A$로 쓴다.

**A 밖으로 제한한 행렬.** $t \ge 1$일 때, $(k, l)$ 성분이 $p_{\tau(k), \tau(l)}$인 $t \times t$ 행렬을 $Q_A$로 쓰고 **$P$를 $A$ 밖으로 제한한 행렬**이라 한다. $t \ge 1$이고 $s \ge 1$일 때, $(k, b)$ 성분이 $p_{\tau(k), \sigma(b)}$인 $t \times s$ 행렬을 $R_A$로 쓴다. 두 기호는 $P$에 따라 정해지며, $P$는 문맥에서 정해진다.

**A 밖에 머무는 경로.** $0$ 이상인 정수 $n$과 상태 $i$, $j$에 대하여
$$
\begin{aligned}
&\Omega_n^A(i) = \{\omega \in \Omega_n : \omega(0) = i, \\
&\qquad \omega(h) \notin A \ (0 \le h \le n)\}
\end{aligned}
$$
로 쓰고, $\Omega_n^A(i, j) = \{\omega \in \Omega_n^A(i) : \omega(n) = j\}$로 쓴다. 곧 시각 $0, \dots, n$의 상태가 모두 $A$ 밖에 있는 경로들이다.

다음이 성립한다. 아래에서 $n$은 $0$ 이상인 정수이다.

1. (개수와 나열)
   - (i) $s + t = r$이다. $t \ge 1$인 것은 정확히 $A \ne \{1, \dots, r\}$일 때이고, $s \ge 1$인 것은 정확히 $A \ne \emptyset$일 때이다. $t \ge 1$이면 $\tau$는 전단사이고 $k < l$이면 $\tau(k) < \tau(l)$이다.
   - (ii) $A = \emptyset$이면 $t = r$이고 모든 $k$에서 $\tau(k) = k$이며, $Q_A = P$이고 $\Omega_n^A(i, j) = \Omega_n(i, j)$이다.
2. (성분과 행의 합) $t \ge 1$이라 하자.
   - (i) $Q_A \ge O$이고, 모든 $k \in \{1, \dots, t\}$에서
     $$
     \begin{aligned}
     &(Q_A c_t)_k \\
     &\quad = \sum_{x \in \{1, \dots, r\} - A} p_{\tau(k), x}
     \end{aligned}
     $$
     이며, $Q_A c_t \le c_t$이다.
   - (ii) $s \ge 1$이면 $R_A \ge O$이고, 모든 $k$에서 $(R_A c_s)_k = \sum_{a \in A} p_{\tau(k), a}$이며, $Q_A c_t + R_A c_s = c_t$이다.
   - (iii) $s = 0$이면 $Q_A c_t = c_t$이다.
3. (경로의 합) $t \ge 1$이고 $k, l \in \{1, \dots, t\}$라 하자.
   - (i) $(Q_A^n)_{k,l} = \sum_{\omega \in \Omega_n^A(\tau(k), \tau(l))} \theta_P(\omega)$이다.
   - (ii) $(Q_A^n c_t)_k = \sum_{\omega \in \Omega_n^A(\tau(k))} \theta_P(\omega)$이다.
   - (iii) $s \ge 1$이고 $b \in \{1, \dots, s\}$이면, 시각 $0, \dots, n$의 상태가 모두 $A$ 밖에 있는 $\eta \in \Omega_{n+1}(\tau(k), \sigma(b))$ 전체의 집합을 $E$라 할 때 $(Q_A^n R_A)_{k,b} = \sum_{\eta \in E} \theta_P(\eta)$이다.
4. (거듭제곱과의 비교) $t \ge 1$이고 $k, l \in \{1, \dots, t\}$라 하자.
   - (i) $0 \le (Q_A^n)_{k,l} \le (P^n)_{\tau(k), \tau(l)}$이다.
   - (ii) $(Q_A^n c_t)_k + \sum_{a \in A} (P^n)_{\tau(k), a} \le 1$이다.
:::

:::english
Transition matrices, states, the entrywise order $\le$, $\ge O$ and the $m \times 1$ matrix $c_m$ of all ones are as in the entry on probability vectors and transition matrices; the power $P^n$ ($n \ge 0$) is the matrix power. $n$-step paths, $\Omega_n$, $\Omega_n(i, j)$ and the product along a path $\theta_P(\omega)$ are as in the entry on matrix powers as sums over paths, and sums over a finite set are as in that entry. Listings in increasing order are as in the entry on such listings, and $|E|$ is the number of elements. Below, $r$ is a natural number, $P$ an $r \times r$ transition matrix and $A$ a subset of $\{1, \dots, r\}$. A state not in $A$ is called a **state outside $A$**; their set is $\{1, \dots, r\} - A$.

**Counts and listings.** Let $s = |A|$ and $t = |\{1, \dots, r\} - A|$. If $t \ge 1$, let $\tau : \{1, \dots, t\} \to \{1, \dots, r\} - A$ be the listing of $\{1, \dots, r\} - A$ in increasing order; if $s \ge 1$, let $\sigma : \{1, \dots, s\} \to A$ be the listing of $A$ in increasing order.

**Matrix restricted outside $A$.** If $t \ge 1$, the $t \times t$ matrix whose $(k, l)$ entry is $p_{\tau(k), \tau(l)}$ is denoted $Q_A$ and called **$P$ restricted outside $A$**. If $t \ge 1$ and $s \ge 1$, the $t \times s$ matrix whose $(k, b)$ entry is $p_{\tau(k), \sigma(b)}$ is denoted $R_A$. Both depend on $P$, which is fixed by the context.

**Paths staying outside $A$.** For an integer $n \ge 0$ and states $i$, $j$, let
$$
\begin{aligned}
&\Omega_n^A(i) = \{\omega \in \Omega_n : \omega(0) = i, \\
&\qquad \omega(h) \notin A \ (0 \le h \le n)\}
\end{aligned}
$$
and $\Omega_n^A(i, j) = \{\omega \in \Omega_n^A(i) : \omega(n) = j\}$: the paths whose states at times $0, \dots, n$ all lie outside $A$.

The following hold, $n$ being an integer $\ge 0$.

1. (Counts and listings)
   - (i) $s + t = r$. We have $t \ge 1$ exactly when $A \ne \{1, \dots, r\}$, and $s \ge 1$ exactly when $A \ne \emptyset$. If $t \ge 1$, then $\tau$ is a bijection and $k < l$ implies $\tau(k) < \tau(l)$.
   - (ii) If $A = \emptyset$, then $t = r$, $\tau(k) = k$ for all $k$, $Q_A = P$ and $\Omega_n^A(i, j) = \Omega_n(i, j)$.
2. (Entries and row sums) Let $t \ge 1$.
   - (i) $Q_A \ge O$, and for every $k \in \{1, \dots, t\}$
     $$
     \begin{aligned}
     &(Q_A c_t)_k \\
     &\quad = \sum_{x \in \{1, \dots, r\} - A} p_{\tau(k), x};
     \end{aligned}
     $$
     moreover $Q_A c_t \le c_t$.
   - (ii) If $s \ge 1$, then $R_A \ge O$, $(R_A c_s)_k = \sum_{a \in A} p_{\tau(k), a}$ for all $k$, and $Q_A c_t + R_A c_s = c_t$.
   - (iii) If $s = 0$, then $Q_A c_t = c_t$.
3. (Sums over paths) Let $t \ge 1$ and $k, l \in \{1, \dots, t\}$.
   - (i) $(Q_A^n)_{k,l} = \sum_{\omega \in \Omega_n^A(\tau(k), \tau(l))} \theta_P(\omega)$.
   - (ii) $(Q_A^n c_t)_k = \sum_{\omega \in \Omega_n^A(\tau(k))} \theta_P(\omega)$.
   - (iii) If $s \ge 1$ and $b \in \{1, \dots, s\}$, let $E$ be the set of all $\eta \in \Omega_{n+1}(\tau(k), \sigma(b))$ whose states at times $0, \dots, n$ all lie outside $A$; then $(Q_A^n R_A)_{k,b} = \sum_{\eta \in E} \theta_P(\eta)$.
4. (Comparison with powers) Let $t \ge 1$ and $k, l \in \{1, \dots, t\}$.
   - (i) $0 \le (Q_A^n)_{k,l} \le (P^n)_{\tau(k), \tau(l)}$.
   - (ii) $(Q_A^n c_t)_k + \sum_{a \in A} (P^n)_{\tau(k), a} \le 1$.
:::

## 직관

전이행렬 $P$에서 상태의 집합 $A$를 "목적지"로 정하면, 목적지에 닿기 전까지의 움직임은 $A$ 밖의 상태끼리 오가는 성분만으로 정해집니다. $Q_A$는 그 성분만 모은 작은 정사각행렬이고, $R_A$는 $A$ 밖에서 한 걸음에 목적지로 들어가는 성분을 모은 행렬입니다. 출처는 상태의 번호를 다시 매겨 $P$를 네 블록으로 나누지만, 여기서는 번호를 그대로 두고 $A$ 밖의 상태를 작은 것부터 $\tau(1), \tau(2), \dots$로 불러 같은 행렬을 얻습니다.

$Q_A$의 $n$제곱은 $P^n$을 먼저 구한 뒤 $A$ 밖의 행과 열만 남긴 것이 아닙니다. $(Q_A^n)_{k,l}$은 $\tau(k)$에서 $\tau(l)$까지 $n$단계 동안 **한 번도 $A$에 들르지 않는** 경로만 더한 값이고, $P^n$의 성분은 $A$에 들렀다 나오는 경로도 더합니다. 그래서 (4)의 (i)은 일반적으로 등호가 아닙니다(아래 반례). $(Q_A^n c_t)_k$는 $\tau(k)$에서 시작해 $n$단계 내내 $A$ 밖에 머무는 경로의 무게이고, 이것과 시각 $n$에 $A$ 안에 있는 경로의 무게를 더해도 $1$을 넘지 않는다는 것이 (4)의 (ii)입니다. 두 종류의 경로가 겹치지 않기 때문입니다.

$A$가 공집합이면 목적지가 없으므로 $Q_A$는 $P$ 자신이고, $A$가 모든 상태이면 밖이 비어 있어 $Q_A$를 정의하지 않습니다.

## 증명

:::idea
$\tau$가 $\{1, \dots, t\}$와 $A$ 밖의 상태를 잇는 전단사이므로, $Q_A$의 경로는 $\tau$를 합성해 $A$ 밖에 머무는 $P$의 경로와 하나씩 대응한다. 그 뒤로는 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (3)을 $Q_A$에 쓰고 합을 조각으로 나눈다.
:::

:::hint
$\{1, \dots, t\}$ 위의 $n$단계 경로 $\omega'$를 합성 $\tau \circ \omega'$로 보내는 함수가 무엇에서 무엇으로의 전단사인지 먼저 정하라.
:::

:::proof
정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z8), (L1)–(L3)으로 다룬다.

**(1)의 증명.** (i) [[finite-set]]에 의해 $\{1, \dots, r\}$은 원소를 $r$개 갖고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $A$와 $\{1, \dots, r\} - A$는 유한집합이다. 두 집합은 서로소이고 합집합이 $\{1, \dots, r\}$이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해 $s + t = r$이다. 원소의 개수가 $0$인 것은 정확히 공집합일 때이므로 $s \ge 1$인 것은 정확히 $A \ne \emptyset$일 때이고, $t \ge 1$인 것은 정확히 $\{1, \dots, r\} - A \ne \emptyset$, 곧 $A \ne \{1, \dots, r\}$일 때이다. $t \ge 1$이면 [[increasing-listing-of-finite-set|유한집합의 크기순 나열]]의 (1)에 의해 $\tau$는 하나로 정해지고, 정의에 의해 전단사이며 같은 항목의 (2)에 의해 $k < l$이면 $\tau(k) < \tau(l)$이다. $\sigma$도 같다.

(ii) $A = \emptyset$이면 $\{1, \dots, r\} - A = \{1, \dots, r\}$이므로 $t = r$이다. $\{1, \dots, r\}$ 위의 항등함수는 전단사이고 순증가이므로 $\{1, \dots, r\}$의 크기순 나열이며, 크기순 나열의 유일성에 의해 $\tau$는 항등함수이다. 따라서 모든 $k$, $l$에서 $(Q_A)_{k,l} = p_{k,l}$이고 [[matrix|행렬]]의 (2)에 의해 $Q_A = P$이다. $\omega(h) \notin \emptyset$은 언제나 참이므로 $\Omega_n^A(i, j) = \Omega_n(i, j)$이다.

**(2)의 증명.** (i) $Q_A$의 성분은 $P$의 성분이고 $P \ge O$이므로 $Q_A \ge O$이다. [[matrix-product|행렬의 곱]]의 성분의 식에 의해 $(Q_A c_t)_k$는 $l$번째 항이 $p_{\tau(k), \tau(l)} \cdot 1$인 길이 $t$인 열의 합이다. 유한집합 위의 합의 (2)의 (ii)에 의해 이것은 $\sum_{l \in \{1, \dots, t\}} p_{\tau(k), \tau(l)}$이고, 유한집합 위의 합의 (3)을 전단사 $\tau$에 쓰면 $\sum_{x \in \{1, \dots, r\} - A} p_{\tau(k), x}$이다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i)과 유한집합 위의 합의 (2)의 (ii)에 의해 $\sum_{x \in \{1, \dots, r\}} p_{\tau(k), x} = 1$이고, 유한집합 위의 합의 (5)의 (ii)에 의해
$$
\begin{aligned}
1 &= \sum_{x \in \{1, \dots, r\} - A} p_{\tau(k), x} \\
&\qquad + \sum_{a \in A} p_{\tau(k), a}
\end{aligned}
$$
이다. 이 등식을 (★)이라 하자. 둘째 합은 유한집합 위의 합의 (4)의 (ii)에 의해 $0$ 이상이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (2)에 의해 첫째 합은 $1$ 이하이다. 곧 $Q_A c_t \le c_t$이다.

(ii) $R_A \ge O$와 $(R_A c_s)_k$의 식은 (i)과 같은 방법으로 $\sigma$를 써서 얻는다. 그러면 (★)은 $(Q_A c_t)_k + (R_A c_s)_k = 1$이고, 모든 $k$에서 성립하므로 $Q_A c_t + R_A c_s = c_t$이다.

(iii) $s = 0$이면 $A = \emptyset$이므로 (★)의 둘째 합은 빈 집합 위의 합 $0$이고(유한집합 위의 합의 (1)의 (ii)), $(Q_A c_t)_k = 1$이다.

**(3)의 증명.** $t \ge 1$이라 하자. [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]을 $t$와 $t \times t$ 행렬 $Q_A$에 쓴다. $\{1, \dots, t\}$ 위의 $n$단계 경로 가운데 $0$에서의 값이 $k$, $n$에서의 값이 $l$인 것 전체의 집합을 이 증명 안에서 $\Lambda_n(k, l)$로 쓰면, 그 항목의 (3)에 의해
$$
(Q_A^n)_{k,l} = \sum_{\omega' \in \Lambda_n(k, l)} \theta_{Q_A}(\omega')
$$
이다.

(i) $\omega' \in \Lambda_n(k, l)$이면 $\tau \circ \omega'$은 $\{0, \dots, n\}$에서 $\{1, \dots, r\}$로의 함수이고 값이 모두 $\{1, \dots, r\} - A$에 있으며 $0$, $n$에서의 값이 $\tau(k)$, $\tau(l)$이므로 $\Omega_n^A(\tau(k), \tau(l))$의 원소이다. $\omega'$을 $\tau \circ \omega'$로 보내는 함수를 $\Phi$라 하자. $\tau$가 단사이므로 $\tau \circ \omega'_1 = \tau \circ \omega'_2$이면 모든 시각에서 $\omega'_1$과 $\omega'_2$의 값이 같아 $\Phi$는 단사이다. $\omega \in \Omega_n^A(\tau(k), \tau(l))$이면 $\omega$의 값은 $\tau$의 치역에 있으므로 [[bijective-iff-inverse-is-a-function|전단사일 조건]]의 역함수 $\tau^{-1}$에 대해 $\omega' = \tau^{-1} \circ \omega$는 $\{1, \dots, t\}$ 위의 $n$단계 경로이고 $\omega'(0) = \tau^{-1}(\tau(k)) = k$, $\omega'(n) = l$이며 $\tau \circ \omega' = \omega$이다. 따라서 $\Phi$는 $\Lambda_n(k, l)$에서 $\Omega_n^A(\tau(k), \tau(l))$로의 전단사이다. 또 $1 \le h \le n$인 모든 $h$에서
$$
(Q_A)_{\omega'(h-1), \omega'(h)} = p_{\tau(\omega'(h-1)), \tau(\omega'(h))}
$$
이므로 두 곱의 열은 항마다 같고, $\theta_{Q_A}(\omega') = \theta_P(\tau \circ \omega')$이다. 유한집합 위의 합의 (3)에 의해
$$
\begin{aligned}
(Q_A^n)_{k,l} &= \sum_{\omega' \in \Lambda_n(k, l)} \theta_P(\Phi(\omega')) \\
&= \sum_{\omega \in \Omega_n^A(\tau(k), \tau(l))} \theta_P(\omega)
\end{aligned}
$$
이다.

(ii) 행렬의 곱의 성분의 식과 유한집합 위의 합의 (2)의 (ii)에 의해 $(Q_A^n c_t)_k = \sum_{l \in \{1, \dots, t\}} (Q_A^n)_{k,l}$이다. $\Omega_n^A(\tau(k))$는 유한집합 $\Omega_n$의 부분집합이므로 유한집합이고, $\omega \in \Omega_n^A(\tau(k))$에 $\tau^{-1}(\omega(n)) \in \{1, \dots, t\}$를 대응시키는 함수로 나누면 $l$번째 조각은 $\Omega_n^A(\tau(k), \tau(l))$이다. 유한집합 위의 합의 (6)과 이 항목의 (3)의 (i)에 의해
$$
\begin{aligned}
&\sum_{\omega \in \Omega_n^A(\tau(k))} \theta_P(\omega) \\
&\quad = \sum_{l \in \{1, \dots, t\}} (Q_A^n)_{k,l} = (Q_A^n c_t)_k
\end{aligned}
$$
이다.

(iii) 행렬의 곱의 성분의 식, 유한집합 위의 합의 (2)의 (ii)와 이 항목의 (3)의 (i)에 의해
$$
\begin{aligned}
&(Q_A^n R_A)_{k,b} \\
&\ = \sum_{l} (Q_A^n)_{k,l} \, p_{\tau(l), \sigma(b)} \\
&\ = \sum_{l} \sum_{\omega \in \Omega_n^A(\tau(k), \tau(l))} \theta_P(\omega) \, p_{\tau(l), \sigma(b)}
\end{aligned}
$$
이다(합은 $l \in \{1, \dots, t\}$에 대한 것이고, 둘째 등호에서 유한집합 위의 합의 (4)의 (i)을 쓴다). 경로의 합 항목의 (1)의 (iii)에 의해 $\eta$를 $\eta|_{\{0, \dots, n\}}$으로 보내는 함수는 $\{\eta \in \Omega_{n+1}(\tau(k), \sigma(b)) : \eta(n) = \tau(l)\}$에서 $\Omega_n(\tau(k), \tau(l))$로의 전단사이고, $\eta$의 시각 $0, \dots, n$의 상태는 $\eta|_{\{0, \dots, n\}}$의 상태와 같으므로 이 전단사는 $E_l = \{\eta \in E : \eta(n) = \tau(l)\}$을 $\Omega_n^A(\tau(k), \tau(l))$ 위로 보낸다. 같은 항목의 (2)에 의해 $\theta_P(\eta) = \theta_P(\eta|_{\{0, \dots, n\}}) \, p_{\tau(l), \sigma(b)}$이므로, 유한집합 위의 합의 (3)에 의해 안쪽 합은 $\sum_{\eta \in E_l} \theta_P(\eta)$이다. $E$의 원소 $\eta$는 $\eta(n) \notin A$이므로 $\tau^{-1}(\eta(n))$으로 $E$를 조각 $E_1, \dots, E_t$로 나눌 수 있고, 유한집합 위의 합의 (6)에 의해 $(Q_A^n R_A)_{k,b} = \sum_{\eta \in E} \theta_P(\eta)$이다.

**(4)의 증명.** (i) 경로의 합 항목의 (4)의 (i)에 의해 모든 경로에서 $\theta_P(\omega) \ge 0$이고, $\Omega_n^A(\tau(k), \tau(l)) \subseteq \Omega_n(\tau(k), \tau(l))$이므로 (3)의 (i), 같은 항목의 (3), 유한집합 위의 합의 (4)의 (ii)와 (5)의 (iii)에 의해 $0 \le (Q_A^n)_{k,l} \le (P^n)_{\tau(k), \tau(l)}$이다.

(ii) $i = \tau(k)$로 두고 $W = \{\omega \in \Omega_n : \omega(0) = i\}$라 하자. 경로의 합 항목의 (3)에 의해 $(P^n)_{i,a} = \sum_{\omega \in \Omega_n(i, a)} \theta_P(\omega)$이고, $a \in A$마다의 $\Omega_n(i, a)$는 서로소이며 합집합은 $D = \{\omega \in W : \omega(n) \in A\}$이므로 유한집합 위의 합의 (6)에 의해 $\sum_{a \in A} (P^n)_{i,a} = \sum_{\omega \in D} \theta_P(\omega)$이다($A = \emptyset$이면 두 변이 모두 $0$이다). $\Omega_n^A(i)$의 원소는 $\omega(n) \notin A$이므로 $\Omega_n^A(i)$와 $D$는 $W$의 서로소인 부분집합이다. (3)의 (ii)와 유한집합 위의 합의 (5)의 (i), (iii), 경로의 합 항목의 (5)의 (ii)에 의해
$$
\begin{aligned}
&(Q_A^n c_t)_k + \sum_{a \in A} (P^n)_{i,a} \\
&\quad = \sum_{\omega \in \Omega_n^A(i) \cup D} \theta_P(\omega) \\
&\quad \le \sum_{\omega \in W} \theta_P(\omega) = 1
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[상태가 넷이고 목적지가 둘인 경우]
$r = 4$, $A = \{2, 4\}$이고
$$
P = \begin{pmatrix} 1/2 & 1/4 & 1/4 & 0 \\ 0 & 1 & 0 & 0 \\ 1/3 & 0 & 1/3 & 1/3 \\ 0 & 0 & 0 & 1 \end{pmatrix}
$$
이라 합시다. $A$ 밖의 상태는 $1$, $3$이므로 $t = 2$, $\tau(1) = 1$, $\tau(2) = 3$이고 $s = 2$, $\sigma(1) = 2$, $\sigma(2) = 4$입니다.
$$
\begin{gathered}
Q_A = \begin{pmatrix} 1/2 & 1/4 \\ 1/3 & 1/3 \end{pmatrix}, \\
R_A = \begin{pmatrix} 1/4 & 0 \\ 0 & 1/3 \end{pmatrix}
\end{gathered}
$$
이고, $Q_A c_2 + R_A c_2$의 성분은 $\frac{3}{4} + \frac{1}{4} = 1$, $\frac{2}{3} + \frac{1}{3} = 1$입니다.

$Q_A^2 = \begin{pmatrix} 1/3 & 5/24 \\ 5/18 & 7/36 \end{pmatrix}$입니다. (3)의 (i)로 $(Q_A^2)_{1,2}$를 확인하면, 상태 $1$에서 $3$까지 $A$ 밖에 머무는 $2$단계 경로는 $1 \to 1 \to 3$과 $1 \to 3 \to 3$ 둘이고 그 곱은 $\frac{1}{2} \cdot \frac{1}{4} = \frac{1}{8}$, $\frac{1}{4} \cdot \frac{1}{3} = \frac{1}{12}$이며 합은 $\frac{5}{24}$입니다.

$Q_A R_A = \begin{pmatrix} 1/8 & 1/12 \\ 1/12 & 1/9 \end{pmatrix}$입니다. 예컨대 $(Q_A R_A)_{1,1} = \frac{1}{8}$은 (3)의 (iii)에서 $1 \to 1 \to 2$의 곱 $\frac{1}{2} \cdot \frac{1}{4}$ 하나뿐입니다. $1 \to 3 \to 2$는 $p_{3,2} = 0$이어서 곱이 $0$입니다.

$Q_A c_2$, $Q_A^2 c_2$, $Q_A^3 c_2$의 성분은 차례로 $(\frac{3}{4}, \frac{2}{3})$, $(\frac{13}{24}, \frac{17}{36})$, $(\frac{7}{18}, \frac{73}{216})$이어서 $n$이 커질수록 줄어듭니다. 이 $P$에서는 상태 $2$와 $4$에 들어가면 나오지 않으므로 (4)의 (ii)가 등호입니다. 예컨대 $n = 1$, $k = 1$에서 $\frac{3}{4} + (p_{1,2} + p_{1,4}) = \frac{3}{4} + \frac{1}{4} = 1$입니다.
:::

:::counterexample[거듭제곱을 먼저 하고 제한한 것과 다른 예]
$r = 3$, $A = \{2\}$이고
$$
P = \begin{pmatrix} 0 & 1 & 0 \\ 1/2 & 0 & 1/2 \\ 0 & 1 & 0 \end{pmatrix}
$$
이라 합시다. $\tau(1) = 1$, $\tau(2) = 3$이고 $Q_A = \begin{pmatrix} p_{1,1} & p_{1,3} \\ p_{3,1} & p_{3,3} \end{pmatrix} = O$이므로 모든 $n \ge 1$에서 $Q_A^n = O$입니다. 그런데 $(P^2)_{1,1} = p_{1,2}p_{2,1} = \frac{1}{2}$입니다. 상태 $1$에서 $1$로 돌아오는 $2$단계 경로는 $A$의 원소 $2$를 지나야 하기 때문입니다. 따라서 $Q_A^2$는 $P^2$에서 $A$ 밖의 행과 열만 남긴 행렬 $\begin{pmatrix} 1/2 & 1/2 \\ 1/2 & 1/2 \end{pmatrix}$와 다르고, (4)의 (i)의 부등호는 등호가 아닐 수 있습니다. 이 예에서는 $A$에 들어간 뒤 다시 나오므로 (4)의 (ii)도 $n = 2$에서 $0 + (P^2)_{1,2} = 0 < 1$로 등호가 아닙니다.
:::

## 확인 질문

:::check[A 가 공집합이면 (4)의 (ii)는 무엇을 말하는가?]
(1)의 (ii)에 의해 $Q_A = P$이고 $\tau$는 항등함수이며, $\sum_{a \in \emptyset}$는 $0$입니다. 그러면 (4)의 (ii)는 $(P^n c_r)_k \le 1$이고, $P^n$이 전이행렬이므로 실제로는 $(P^n c_r)_k = 1$입니다([[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i), (2)).
:::

:::check[두 상태가 모두 반반으로 움직일 때 목적지가 상태 2 이면?]
$P = \begin{pmatrix} 1/2 & 1/2 \\ 1/2 & 1/2 \end{pmatrix}$, $A = \{2\}$이면 $t = 1$, $\tau(1) = 1$, $Q_A = (1/2)$이고 $Q_A^n = ((1/2)^n)$입니다. $P^n = P$($n \ge 1$)이므로 (4)의 (ii)의 왼쪽은 $n \ge 1$에서 $(\frac{1}{2})^n + \frac{1}{2}$입니다. $n = 1$이면 $1$이고, $n \ge 2$이면 $1$보다 작습니다. 상태 $2$에 갔다가 $1$로 돌아오는 경로가 어느 쪽 합에도 들지 않기 때문입니다.
:::
