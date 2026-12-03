---
title: 여러 사건의 독립
title_en: Mutual Independence of Events
aliases: [서로 독립, 상호 독립, 쌍마다 독립, mutually independent events, pairwise independent events]
kind: definition
field: probability
msc: ["60A05"]
level: undergrad
summary: 사건 A₁, …, Aₙ 가운데 번호가 증가하는 순서로 고른 어느 사건들에 대해서도 그 교집합의 확률이 그 순서로 늘어놓은 확률들의 곱일 때 서로 독립이라 하고, 쌍마다 독립을 정의한다. 원소 하나와 둘인 경우, 부분 열과 쌍마다 독립, 몇 사건을 여사건으로 바꾸어도 서로 독립이라는 것, 모든 사건의 교집합의 확률을 보인다.
requires: [set, subset, set-operations, power-set, function, family-of-sets, finite-set, prime-number, well-ordering-principle, mathematical-induction, real-number-arithmetic, finite-sum-of-vectors, finite-product-of-reals, discrete-probability-space, properties-of-probability, independent-events, uniform-distribution]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 4.1절 Discrete Conditional Probability, Definition 4.2 와 그 뒤의 두 문단 (p.141); 4.1절 연습문제 5 (p.150–151), 7, 8 (p.151), 33 (p.155)
    checked: original
    note: "출처 Definition 4.2(p.141)는 사건의 집합 {A_1, …, A_n} 이 '그 부분집합 {A_i, A_j, …, A_m} 마다 P(A_i ∩ A_j ∩ ⋯ ∩ A_m) = P(A_i)P(A_j)⋯P(A_m)' 일 때 서로 독립(mutually independent)이라 정의하고, 이것이 '각 Ā_j 를 A_j 나 그 여사건으로 바꾼 모든 열에서 P(Ā_1 ∩ ⋯ ∩ Ā_n) = P(Ā_1)⋯P(Ā_n)' 과 같다고 적은 뒤 n = 3 의 증명을 연습문제 33(p.155)으로 둔다. 이 항목은 고른 사건들을 번호가 증가하는 순서로 늘어놓은 열의 곱(finite-product-of-reals)으로 정의를 쓰고(실수의 곱의 재배열을 쓰지 않으려는 것이다), 출처의 동치 가운데 한 방향(서로 독립이면 여사건으로 바꾼 열도 서로 독립)을 (3)과 (4)로 증명한다. 반대 방향은 이 항목에 없다. 출처 p.141 은 쌍마다 독립이어도 서로 독립이 아닐 수 있다는 예를 연습문제 7(p.151)로, 모든 사건의 교집합에서만 곱의 등식이 맞아도 서로 독립이 아닐 수 있다는 예를 연습문제 8(p.151)로 둔다. 반례 '모든 사건의 교집합에서만 곱이 맞는 예'는 연습문제 8 과 같은 결론을 확률 0 인 사건으로 보인 것이다. 예시 '여덟 개의 결과 위의 서로 독립인 세 사건'은 출처 연습문제 5 의 (b)(p.151)가 세 번 던진 동전의 세 사건이 독립인지 묻는 것과 같은 발상이다. 확인 질문 '$A_1$, $A_2$, $A_3$이 서로 독립이면 $A_1$과 $A_2 \\cap A_3$은 독립인가?'는 출처 연습문제 7 의 (b)(p.151, C 가 A, B 와 각각 독립이지만 A ∩ B 와는 독립이 아닌 예)와 같은 대상(한 사건과 다른 두 사건의 교집합의 독립)을 서로 독립인 경우에 묻는 것이다. '쌍마다 독립'(pairwise independent)은 출처 연습문제 7 의 (a)(p.151)가 쓰는 말이고, p.141 은 같은 것을 'all pairs of a set of events are independent' 라고 적는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(출처 p.141 의 'it is a fact' 대조, 경계 경우 P(F) = 0, 1). 독립 검토 없음."
added: 2026-12-02
---

:::statement
이산 확률공간, 사건, 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 두 사건의 독립은 [[independent-events|두 사건의 독립]]의 것이다. $\{1, \dots, n\}$은 [[finite-set]]의 것이고, 집합족의 교집합과 빈 집합족은 [[family-of-sets|집합족의 합집합과 교집합]]의 것이며, 길이 $r$인 실수의 열의 곱 $c_1 \cdots c_r$(빈 곱은 $1$)은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이며 $n$은 자연수이다.

**사건의 열과 증가하는 번호의 열.** 함수 $\{1, \dots, n\} \to \mathscr{P}(\Omega)$를 **길이 $n$인 사건의 열**이라 하고, $k$에서의 값을 $A_k$로, 열을 $A_1, \dots, A_n$으로 쓴다. $r$가 $0$ 이상인 정수이고 $j_1, \dots, j_r$이 $\{1, \dots, n\}$의 원소로 이루어진 길이 $r$인 열이며 $1 \le s \le r - 1$인 모든 $s$에서 $j_s < j_{s+1}$이면, 이 열을 $\{1, \dots, n\}$ 안의 **증가하는 번호의 열**이라 하고 $j_1 < j_2 < \cdots < j_r$로 쓴다. 이때
$$
\bigcap_{s=1}^{r} A_{j_s} = \bigcap \{A_{j_s} : s \in \{1, \dots, r\}\}
$$
는 $\Omega$의 집합족으로 본 교집합이다. 곧 $\omega$가 그 원소인 것은 정확히 $\omega \in \Omega$이고 모든 $s$에서 $\omega \in A_{j_s}$일 때이고, $r = 0$이면 이것은 $\Omega$이다. 특히 $j_s = s$이면 $\bigcap_{k=1}^{n} A_k$로 쓴다.

**서로 독립과 쌍마다 독립.** 사건의 열 $A_1, \dots, A_n$이 **서로 독립**(mutually independent)인 것은 정확히 $1 \le r$인 모든 정수 $r$와 $\{1, \dots, n\}$ 안의 모든 증가하는 번호의 열 $j_1 < \cdots < j_r$에서
$$
\begin{aligned}
&P\Bigl( \bigcap_{s=1}^{r} A_{j_s} \Bigr) \\
&\quad = P(A_{j_1})\,P(A_{j_2}) \cdots P(A_{j_r})
\end{aligned}
$$
일 때이다. 오른쪽은 $s$번째 항이 $P(A_{j_s})$인 길이 $r$인 실수의 열의 곱이다. $A_1, \dots, A_n$이 **쌍마다 독립**(pairwise independent)인 것은 정확히 $j \ne k$인 모든 $j, k \in \{1, \dots, n\}$에서 $A_j$와 $A_k$가 독립일 때이다.

다음이 성립한다. 아래에서 $A_1, \dots, A_n$은 길이 $n$인 사건의 열이다.

1. (작은 경우) 위의 등식은 모든 사건의 열에서 $r = 0$일 때(양변이 $1$)와 $r = 1$일 때 성립한다. 따라서 $n = 1$이면 $A_1$은 서로 독립이다. $n = 2$이면 $A_1, A_2$가 서로 독립인 것은 정확히 $A_1$과 $A_2$가 독립일 때이다.
2. (부분 열과 쌍마다 독립) 증가하는 번호의 열 $j_1 < \cdots < j_r$에서 $s < t$이면 $j_s < j_t$이다. $A_1, \dots, A_n$이 서로 독립이고 $k_1 < \cdots < k_q$가 $\{1, \dots, n\}$ 안의 증가하는 번호의 열($q \ge 1$)이면, $t$번째 항이 $A_{k_t}$인 길이 $q$인 사건의 열도 서로 독립이다. 특히 서로 독립이면 쌍마다 독립이다.
3. (여사건으로 바꾸기) $A_1, \dots, A_n$이 서로 독립이고 $K \subseteq \{1, \dots, n\}$이며, $k \in K$이면 $B_k = \Omega - A_k$, $k \notin K$이면 $B_k = A_k$로 두면 $B_1, \dots, B_n$도 서로 독립이다.
4. (모든 사건의 교집합) $A_1, \dots, A_n$이 서로 독립이면
   $$
   P\Bigl( \bigcap_{k=1}^{n} A_k \Bigr) = P(A_1) \cdots P(A_n)
   $$
   이고, (3)의 $B_1, \dots, B_n$에 대해서도 $P\bigl( \bigcap_{k=1}^{n} B_k \bigr) = P(B_1) \cdots P(B_n)$이다.
:::

:::english
Discrete probability spaces, events, and the probability $P$ are as in the entry on discrete probability spaces, and independence of two events is as in the entry of that name. $\{1, \dots, n\}$ is as in the entry on finite sets, intersections of families of sets and the empty family are as in the entry on unions and intersections of families of sets, and the product $c_1 \cdots c_r$ of a sequence of reals of length $r$ (the empty product being $1$) is as in the entry on finite products of reals. Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability, and $n$ a natural number.

**Sequences of events and increasing sequences of indices.** A function $\{1, \dots, n\} \to \mathscr{P}(\Omega)$ is called a **sequence of events of length $n$**; its value at $k$ is written $A_k$ and the sequence $A_1, \dots, A_n$. If $r$ is an integer $\ge 0$, $j_1, \dots, j_r$ is a sequence of length $r$ of elements of $\{1, \dots, n\}$, and $j_s < j_{s+1}$ for all $s$ with $1 \le s \le r - 1$, this sequence is called an **increasing sequence of indices** in $\{1, \dots, n\}$ and written $j_1 < j_2 < \cdots < j_r$. Then
$$
\bigcap_{s=1}^{r} A_{j_s} = \bigcap \{A_{j_s} : s \in \{1, \dots, r\}\}
$$
is the intersection taken as a family of subsets of $\Omega$; that is, $\omega$ belongs to it exactly when $\omega \in \Omega$ and $\omega \in A_{j_s}$ for all $s$, and for $r = 0$ it is $\Omega$. In particular, for $j_s = s$ it is written $\bigcap_{k=1}^{n} A_k$.

**Mutual and pairwise independence.** A sequence of events $A_1, \dots, A_n$ is **mutually independent** exactly when for every integer $r \ge 1$ and every increasing sequence of indices $j_1 < \cdots < j_r$ in $\{1, \dots, n\}$,
$$
\begin{aligned}
&P\Bigl( \bigcap_{s=1}^{r} A_{j_s} \Bigr) \\
&\quad = P(A_{j_1})\,P(A_{j_2}) \cdots P(A_{j_r}).
\end{aligned}
$$
The right side is the product of the sequence of reals of length $r$ whose $s$-th term is $P(A_{j_s})$. $A_1, \dots, A_n$ are **pairwise independent** exactly when $A_j$ and $A_k$ are independent for all $j, k \in \{1, \dots, n\}$ with $j \ne k$.

The following hold. Below, $A_1, \dots, A_n$ is a sequence of events of length $n$.

1. (Small cases) The equality above holds for every sequence of events when $r = 0$ (both sides equal $1$) and when $r = 1$. Hence for $n = 1$, $A_1$ is mutually independent. For $n = 2$, $A_1, A_2$ are mutually independent exactly when $A_1$ and $A_2$ are independent.
2. (Subsequences and pairwise independence) In an increasing sequence of indices $j_1 < \cdots < j_r$, $j_s < j_t$ whenever $s < t$. If $A_1, \dots, A_n$ are mutually independent and $k_1 < \cdots < k_q$ is an increasing sequence of indices in $\{1, \dots, n\}$ ($q \ge 1$), then the sequence of events of length $q$ whose $t$-th term is $A_{k_t}$ is mutually independent. In particular, mutually independent events are pairwise independent.
3. (Passing to complements) If $A_1, \dots, A_n$ are mutually independent, $K \subseteq \{1, \dots, n\}$, and $B_k = \Omega - A_k$ for $k \in K$ and $B_k = A_k$ for $k \notin K$, then $B_1, \dots, B_n$ are mutually independent.
4. (Intersection of all the events) If $A_1, \dots, A_n$ are mutually independent, then
   $$
   P\Bigl( \bigcap_{k=1}^{n} A_k \Bigr) = P(A_1) \cdots P(A_n),
   $$
   and also $P\bigl( \bigcap_{k=1}^{n} B_k \bigr) = P(B_1) \cdots P(B_n)$ for $B_1, \dots, B_n$ of (3).
:::

## 직관

동전을 여러 번 던질 때 "첫째가 앞면", "둘째가 앞면", "셋째가 앞면" 같은 사건들은 어느 것들이 일어났는지를 알아도 나머지의 확률이 바뀌지 않습니다. 이것을 식으로 쓴 것이 서로 독립입니다. 사건들 가운데 아무 몇 개를 골라도 그것들이 모두 일어날 확률이 각 확률의 곱이어야 합니다. 전부의 교집합 하나에서만 곱의 등식을 확인하는 것으로는 모자랄 수 있습니다(아래의 반례).

곱은 고른 사건들을 번호가 커지는 순서로 늘어놓아 계산합니다. 실수의 유한 곱은 열의 곱으로 정의되어 있고, 항의 순서를 바꾸어도 곱이 같다는 것은 한 항을 떼어 내는 그 항목의 (6) 말고는 진술되어 있지 않으므로 순서를 하나로 정해 둔 것입니다. 여사건으로 바꾸는 계산((3))에는 그 (6)으로 충분합니다.

## 성질의 증명

:::proof
[[family-of-sets|집합족의 합집합과 교집합]], [[finite-product-of-reals|실수의 유한 곱]], [[properties-of-probability|확률의 기본 성질]]의 번호를 "집합족의 (3)", "유한 곱의 (1)", "기본 성질의 (1)"처럼 쓴다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z8)로 다룬다. 실수의 계산은 [[real-number-arithmetic]]의 것이다. 두 집합족이 같은 원소를 가지면 교집합도 같다.

**1의 증명.** $r = 0$이면 왼쪽은 $P(\Omega) = 1$([[discrete-probability-space|이산 확률공간]]의 (1))이고 오른쪽은 빈 곱 $1$이다. $r = 1$이면 집합족 $\{A_{j_1}\}$의 교집합은 집합족의 (3)에 의해 $A_{j_1}$이고, 유한 곱의 (1)에 의해 길이 $1$인 열의 곱은 $P(A_{j_1})$이다. $\{1, \dots, n\}$ 안의 증가하는 번호의 열 $j_1 < \cdots < j_r$에서는 $j_1 \ge 1$이고 (Z1)에 의해 $j_{s+1} \ge j_s + 1$이므로, $s$에 대한 귀납으로 $j_s \ge s$이고 특히 $r \le j_r \le n$이다. 그래서 $n = 1$이면 $r \ge 1$인 열은 $r = 1$뿐이다. $n = 2$이면 $r = 1$은 늘 성립하고, $r = 2$인 열은 $j_1 \ge 1$, $j_2 \ge 2$, $j_2 \le 2$에서 $j_2 = 2$이고 $j_1 < 2$이므로 $1 < 2$뿐이다. 그 등식은 집합족의 (3)과 유한 곱의 (1)에 의해 $P(A_1 \cap A_2) = P(A_1)\,P(A_2)$이다.

**2의 증명.** 첫 문장: $s$를 고정하고 $t = s + 1, \dots, r$에 대해 귀납법([[mathematical-induction]]의 시작점이 $s + 1$인 꼴)으로 보인다. $t = s + 1$이면 정의이고, $j_s < j_t$이며 $t + 1 \le r$이면 $j_t < j_{t+1}$이므로 (Z6)의 추이성에 의해 $j_s < j_{t+1}$이다.

둘째 문장: $C_t = A_{k_t}$로 두고 $\{1, \dots, q\}$ 안의 증가하는 번호의 열 $i_1 < \cdots < i_p$($p \ge 1$)를 잡자. $l_s = k_{i_s}$로 두면 $l_s \in \{1, \dots, n\}$이고, $i_s < i_{s+1}$이므로 첫 문장에 의해 $l_s = k_{i_s} < k_{i_{s+1}} = l_{s+1}$이다. 그래서 $l_1 < \cdots < l_p$는 $\{1, \dots, n\}$ 안의 증가하는 번호의 열이다. $C_{i_s} = A_{l_s}$이므로 두 집합족 $\{C_{i_s}\}$, $\{A_{l_s}\}$는 같고, 두 곱의 열도 항마다 같으므로, $A$의 서로 독립에서 $P\bigl(\bigcap_s C_{i_s}\bigr) = P(C_{i_1}) \cdots P(C_{i_p})$이다.

쌍마다 독립: $j \ne k$이면 (Z5)에 의해 $j < k$이거나 $k < j$이다. $j < k$이면 길이 $2$인 증가하는 번호의 열 $j < k$에 정의를 쓰면 집합족의 (3)과 유한 곱의 (1)에 의해 $P(A_j \cap A_k) = P(A_j)\,P(A_k)$이다. $k < j$이면 같은 방법으로 $A_k$와 $A_j$가 독립이고, [[independent-events|두 사건의 독립]]의 (2)에 의해 $A_j$와 $A_k$가 독립이다.

**3의 증명.** 먼저 다음을 보인다.

(가) $A_1, \dots, A_n$이 서로 독립이고 $k \in \{1, \dots, n\}$이며, $A'_k = \Omega - A_k$, $i \ne k$에서 $A'_i = A_i$로 두면 $A'_1, \dots, A'_n$도 서로 독립이다.

증명. 증가하는 번호의 열 $j_1 < \cdots < j_r$($r \ge 1$)을 잡자. $j_s = k$인 $s$가 없으면 모든 $s$에서 $A'_{j_s} = A_{j_s}$이므로 등식은 $A$의 것과 같다. $j_t = k$인 $t$가 있으면, (2)의 첫 문장에 의해 $s \ne t$에서 $j_s \ne k$이다. $t$번째 항을 지운 열을 $j^\circ_1, \dots, j^\circ_{r-1}$이라 하면(유한 곱의 진술의 "$k$번째 항을 지운 열") 이것도 증가하는 번호의 열이다($1 < t < r$이면 $t$의 양옆의 두 항은 (2)의 첫 문장에 의해 $j_{t-1} < j_{t+1}$을 만족한다). $D = \bigcap_{s=1}^{r-1} A_{j^\circ_s}$라 하면 집합족 $\{A_{j_s}\}$는 $\{A_{j^\circ_s}\}$와 $\{A_k\}$의 합집합이므로 집합족의 (7)과 (3)에 의해 $\bigcap_s A_{j_s} = D \cap A_k$이고, 같은 까닭으로 $\bigcap_s A'_{j_s} = D \cap (\Omega - A_k)$이다. $\Pi^\circ = P(A_{j^\circ_1}) \cdots P(A_{j^\circ_{r-1}})$로 두면 $P(D) = \Pi^\circ$이다($r - 1 \ge 1$이면 서로 독립의 정의, $r - 1 = 0$이면 (1)). 유한 곱의 (6)에 의해 $P(A_{j_1}) \cdots P(A_{j_r}) = \Pi^\circ\,P(A_k)$이므로 서로 독립에서 $P(D \cap A_k) = \Pi^\circ\,P(A_k)$이다. $D - A_k = D \cap (\Omega - A_k)$이므로 기본 성질의 (4)의 첫 등식과 (2)에 의해
$$
\begin{aligned}
&P(D \cap (\Omega - A_k)) \\
&\quad = P(D) - P(D \cap A_k) \\
&\quad = \Pi^\circ\,(1 - P(A_k)) \\
&\quad = \Pi^\circ\,P(\Omega - A_k)
\end{aligned}
$$
이고, 유한 곱의 (6)에 의해 이것은 $P(A'_{j_1}) \cdots P(A'_{j_r})$이다. ∎

이제 $0$ 이상인 정수 $p$마다 $K_p = \{k \in K : k \le p\}$로 두고, $k \in K_p$이면 $B^{(p)}_k = \Omega - A_k$, 아니면 $B^{(p)}_k = A_k$로 둔다. "$B^{(p)}_1, \dots, B^{(p)}_n$이 서로 독립이다"를 $p$에 대한 귀납법으로 보인다. $p = 0$이면 $K_0 = \emptyset$이므로 $A$ 자신이다. $p$에서 참이라 하자. $p + 1 \notin K$이거나 $p + 1 > n$이면 $B^{(p+1)} = B^{(p)}$이다. $p + 1 \in K$이면 $B^{(p+1)}$은 $B^{(p)}$의 $(p + 1)$번째 항 $A_{p+1}$을 $\Omega - A_{p+1}$로 바꾼 것이므로 (가)에 의해 서로 독립이다. $p = n$이면 $K_n = K$이고 $B^{(n)} = B$이다.

**4의 증명.** $j_s = s$는 길이 $n$인 증가하는 번호의 열이므로 정의에서 첫 등식이 나온다. (3)에 의해 $B_1, \dots, B_n$이 서로 독립이므로 둘째 등식도 같다.
:::

## 예시와 반례

:::example[여덟 개의 결과 위의 서로 독립인 세 사건]
$\Omega = \{1, \dots, 8\}$ 위의 균등 확률공간에서 $A_1 = \{1, 2, 3, 4\}$, $A_2 = \{1, 2, 5, 6\}$, $A_3 = \{1, 3, 5, 7\}$이라 합시다. 각 확률은 $1/2$이고,
$$
\begin{aligned}
A_1 \cap A_2 &= \{1, 2\}, \\
A_1 \cap A_3 &= \{1, 3\}, \\
A_2 \cap A_3 &= \{1, 5\}, \\
A_1 \cap A_2 \cap A_3 &= \{1\}
\end{aligned}
$$
이므로 [[uniform-distribution|균등 분포]]의 (2)에 의해 두 개의 교집합의 확률은 $1/4 = (1/2)^2$이고 세 개의 교집합의 확률은 $1/8 = (1/2)^3$입니다. 길이 $2$와 $3$인 증가하는 번호의 열은 $1 < 2$, $1 < 3$, $2 < 3$, $1 < 2 < 3$뿐이므로 세 사건은 서로 독립입니다. (3)에 의해 예컨대 $\Omega - A_1$, $A_2$, $\Omega - A_3$도 서로 독립이고, (4)에 의해 그 교집합 $\{6\}$의 확률은 $1/8$입니다.
:::

:::counterexample[모든 사건의 교집합에서만 곱이 맞는 예]
$\Omega = \{1, 2\}$ 위의 균등 확률공간에서 $A_1 = A_2 = \{1\}$, $A_3 = \emptyset$이라 합시다. $A_1 \cap A_2 \cap A_3 = \emptyset$이므로 $P(A_1 \cap A_2 \cap A_3) = 0 = (1/2)(1/2) \cdot 0$이어서 (4)의 등식은 성립합니다. 그러나 $P(A_1 \cap A_2) = 1/2 \ne 1/4$이므로 $A_1$과 $A_2$는 독립이 아니고, (2)에 의해 세 사건은 서로 독립이 아닙니다. 모든 사건의 교집합 하나에서의 곱의 등식은 서로 독립이라는 것을 보장하지 않습니다.
:::

## 확인 질문

:::check[$A_1$, $A_2$, $A_3$이 서로 독립이고 $P(A_1) = 1/2$, $P(A_2) = 1/3$, $P(A_3) = 1/4$이면 셋 다 일어나지 않을 확률은?]
(3)과 (4)에 의해 $(\Omega - A_1) \cap (\Omega - A_2) \cap (\Omega - A_3)$의 확률은 $(1/2)(2/3)(3/4) = 1/4$입니다. 여사건의 확률은 [[properties-of-probability|확률의 기본 성질]]의 (2)로 구합니다.
:::

:::check[$A_1$, $A_2$, $A_3$이 서로 독립이면 $A_1$과 $A_2 \cap A_3$은 독립인가?]
독립입니다. 정의를 $1 < 2 < 3$과 $2 < 3$에 쓰면 $P(A_1 \cap (A_2 \cap A_3)) = P(A_1)\,P(A_2)\,P(A_3) = P(A_1)\,P(A_2 \cap A_3)$입니다. 마지막 등호에는 [[finite-product-of-reals|실수의 유한 곱]]의 (1)과 실수의 결합법칙으로 $P(A_1)\,P(A_2)\,P(A_3) = P(A_1)\,(P(A_2)\,P(A_3))$인 것도 씁니다.
:::
