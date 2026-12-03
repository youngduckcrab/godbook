---
title: 곱 확률공간과 베르누이 시행
title_en: Product Probability Spaces and Bernoulli Trials
aliases: [곱 확률공간, 곱 분포, 베르누이 시행, 독립 시행, product probability space, product distribution, Bernoulli trials, independent trials]
kind: theorem
field: probability
msc: ["60A05"]
level: undergrad
summary: 유한 개의 이산 확률공간에서 성분을 하나씩 고르는 함수 전체 위에 질량의 곱을 주면 이산 확률공간이 되고, 성분마다 고른 사건들의 곱 사건의 확률이 각 확률의 곱이며, 좌표마다의 사건들이 서로 독립이라는 것을 증명한다. 성공 확률이 p 인 n 번의 베르누이 시행의 확률공간에서 결과의 질량이 p 의 성공 횟수 제곱과 1 − p 의 실패 횟수 제곱의 곱임을 보인다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, mathematical-induction, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-sum-of-vectors, finite-product-of-reals, extended-nonnegative-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, countably-infinite-set, operations-on-countable-sets, family-of-sets, discrete-probability-space, properties-of-probability, independent-events, mutually-independent-events]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 3.2절 Combinations, 소절 Bernoulli Trials 의 Definition 3.5 (p.96)와 그 뒤 문단 (p.97); 4.1절 Discrete Conditional Probability, Example 4.7 (p.140), Definition 4.2 뒤의 문단 (p.141), Example 4.11, Example 4.12 (p.142–143), 소절 Independent Trials Processes 의 Definition 4.5 와 그 뒤 문단 (p.144), Example 4.14 (p.144–145), Example 4.15 (p.145); 1.1절 Simulation of Discrete Probabilities, Example 1.3 뒤 문단 (p.5)
    checked: original
    note: "출처 Definition 4.5 뒤 문단(p.144)은 한 실험의 표본공간 R 과 질량을 n 번 되풀이한 실험의 표본공간을 R × R × ⋯ × R 의 n-짝 전체로 두고 곱 분포 m(ω) = m(ω_1)⋯m(ω_n) 을 준다. 이 항목은 성분마다 다른 이산 확률공간을 허용하고, n-짝 대신 operations-on-countable-sets 의 Seq(Ω_1, …, Ω_n)(성분을 고르는 함수)를 쓰며, 질량의 곱을 finite-product-of-reals 의 열의 곱으로 정한다. 출처는 곱 분포의 합이 1 이라는 것을 증명하지 않는데, (2)와 (3)은 이것과 곱 사건의 확률을 n 에 대한 귀납과 operations-on-countable-sets (4)의 (ii)의 전단사 Φ 로 증명한다. 출처 Definition 3.5(p.96)는 베르누이 시행을 '성공과 실패의 두 결과를 갖고 성공 확률 p 가 실험마다 같으며 앞의 결과를 알아도 영향받지 않는 n 번의 실험'으로 정의하고, p.97 은 나무의 경로에 가지의 확률의 곱을 주며 '다음 장에서 이것이 사건들이 독립이라는 뜻임을 보일 것'이라 적는다. 출처 p.141 은 '베르누이 시행 과정의 가능한 결과의 열 (S, S, F, F, S, …, S) 이 서로 독립인 사건의 열을 이룬다는 것은 사실이다' 라고만 적는데, (4)와 (5)의 (iii)이 이것을 증명한다. 출처는 성공 확률을 'a real number between 0 and 1' 로 두고(p.99 의 Definition 3.6), 이 항목은 p = 0, 1 도 허용한다(0⁰ = 1). 예시 '세 결과의 균등 확률공간과 치우친 동전의 곱'은 출처 Example 4.14(p.144–145)의 세 번 굴린 주사위(곱 1/216)와 Example 4.7(p.140)의 두 번 던진 동전(p², pq)처럼 곱 분포로 결과와 사건의 확률을 계산하는 것과 같은 발상이다. 반례 '좌표 사건의 확률은 곱 확률공간과 같지만 독립이 아닌 예'는 출처 Example 4.11–4.12(p.142–143)의 Ȳ 처럼 결합분포가 각 분포의 곱이 아닌 경우와 같은 발상이다. 확인 질문 '성공 확률이 $1/3$인 $3$번의 베르누이 시행에서 결과 101 의 질량은?'은 출처 p.97 이 세 번의 베르누이 시행의 경로 SFS 에 확률 pqp 를 주는 것과 같은 발상이다. 확인 질문 '같은 시행에서 한 번도 성공하지 못할 확률과 적어도 한 번 성공할 확률은?'은 출처 1.1절(p.5)이 네 번 모두 6 이 나오지 않을 확률을 (5/6)^4 로 곱하고 여사건으로 적어도 한 번 6 이 나올 확률을 구하는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(출처 p.141 의 'it is a fact' 대조, 경계 경우 P(F) = 0, 1). 독립 검토 없음."
added: 2026-12-02
---

:::statement
이산 확률공간과 그 확률은 [[discrete-probability-space|이산 확률공간]]의 것이고, 서로 독립은 [[mutually-independent-events|여러 사건의 독립]]의 것이다. 길이 $n$인 실수의 열의 곱 $c_1 \cdots c_n$(빈 곱은 $1$)은 [[finite-product-of-reals|실수의 유한 곱]]의 것이고, 거듭제곱은 [[power-of-a-real-number]]의 것이며($r^0 = 1$), 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. $X$가 집합이고 $1 \le i \le n$인 정수 $i$마다 $X$의 부분집합 $A_i$가 정해져 있을 때, $\{1, \dots, n\}$에서 $X$로의 함수 $g$ 가운데 모든 $i$에서 $g(i) \in A_i$인 것 전체의 집합 $\operatorname{Seq}(A_1, \dots, A_n)$과 전단사 $\Phi$는 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 것이고, 이 항목에서도 같은 뜻으로 쓴다.

**곱 확률공간.** $n$을 자연수, $X$를 집합이라 하고, $1 \le i \le n$인 정수 $i$마다 $X$의 부분집합 $\Omega_i$와 함수 $m_i : \Omega_i \to \mathbb{R}$가 정해져 있어 $(\Omega_i, m_i)$가 이산 확률공간이라 하자. 그 확률을 $P_i$로 쓴다. $\Omega = \operatorname{Seq}(\Omega_1, \dots, \Omega_n)$으로 두고, $\omega \in \Omega$마다 $i$번째 항이 $m_i(\omega(i))$인 길이 $n$인 실수의 열의 곱
$$
\begin{aligned}
m(\omega) = {}& m_1(\omega(1))\,m_2(\omega(2)) \\
&\cdots m_n(\omega(n))
\end{aligned}
$$
으로 $m : \Omega \to \mathbb{R}$를 정한다. 아래 (3)에 의해 $(\Omega, m)$은 이산 확률공간이고, 이것을 $(\Omega_1, m_1), \dots, (\Omega_n, m_n)$의 **곱 확률공간**(product probability space)이라 한다. 그 확률을 $P$로 쓴다.

**베르누이 시행.** $p$가 $0 \le p \le 1$인 실수이고 $q = 1 - p$라 하자. 위에서 $X = \{0, 1\}$이고 모든 $i$에서 $\Omega_i = \{0, 1\}$, $m_i(1) = p$, $m_i(0) = q$인 곱 확률공간을 성공 확률이 $p$인 $n$번의 **베르누이 시행**(Bernoulli trials)의 확률공간이라 한다. 값 $1$을 성공, $0$을 실패로 읽는다. $\omega \in \Omega$마다 $k(\omega) = |\{i \in \{1, \dots, n\} : \omega(i) = 1\}|$를 $\omega$의 성공 횟수라 한다.

다음이 성립한다.

1. ($1$인 항 떼기) $n$이 $0$ 이상인 정수, $b_1, \dots, b_n$이 길이 $n$인 실수의 열이고, $j_1, \dots, j_r$($r \ge 0$)이 $\{1, \dots, n\}$의 원소로 이루어진 열로서 $1 \le s \le r - 1$에서 $j_s < j_{s+1}$이라 하자. $i \in \{1, \dots, n\}$이 어느 $j_s$와도 같지 않을 때마다 $b_i = 1$이면 $b_1 \cdots b_n = b_{j_1} \cdots b_{j_r}$이다.
2. (곱 사건의 합) 곱 확률공간의 기호에서 $1 \le i \le n$인 $i$마다 $A_i \subseteq \Omega_i$이면 $\operatorname{Seq}(A_1, \dots, A_n) \subseteq \Omega$이고, $m$의 값은 $0$ 이상이며
   $$
   \begin{aligned}
   &\sum_{\omega \in \operatorname{Seq}(A_1, \dots, A_n)} m(\omega) \\
   &\quad = P_1(A_1) \cdots P_n(A_n)
   \end{aligned}
   $$
   이다. 왼쪽은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]이다.
3. (곱 확률공간) $(\Omega, m)$은 이산 확률공간이고, (2)의 $A_i$에서 $P(\operatorname{Seq}(A_1, \dots, A_n)) = P_1(A_1) \cdots P_n(A_n)$이다.
4. (좌표 사건) $i \in \{1, \dots, n\}$이고 $A \subseteq \Omega_i$이면 $P(\{\omega \in \Omega : \omega(i) \in A\}) = P_i(A)$이다. $1 \le i \le n$인 $i$마다 $A_i \subseteq \Omega_i$이고 $E_i = \{\omega \in \Omega : \omega(i) \in A_i\}$이면 사건의 열 $E_1, \dots, E_n$은 서로 독립이다.
5. (베르누이 시행) 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간에서
   - (i) 각 $(\Omega_i, m_i)$는 이산 확률공간이다.
   - (ii) 모든 $\omega \in \Omega$에서 $k(\omega)$는 $0 \le k(\omega) \le n$인 정수이고 $m(\omega) = p^{k(\omega)}\,q^{n - k(\omega)}$이다.
   - (iii) $S_i = \{\omega \in \Omega : \omega(i) = 1\}$($i$번째 시행의 성공)로 두면 $P(S_i) = p$이고 $S_1, \dots, S_n$은 서로 독립이다.
:::

:::english
Discrete probability spaces and their probabilities are as in the entry on discrete probability spaces, and mutual independence is as in the entry on mutual independence of events. The product $c_1 \cdots c_n$ of a sequence of reals of length $n$ (the empty product being $1$) is as in the entry on finite products of reals, powers are as in the entry on powers of reals ($r^0 = 1$), and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. When $X$ is a set and a subset $A_i$ of $X$ is given for each integer $i$ with $1 \le i \le n$, the set $\operatorname{Seq}(A_1, \dots, A_n)$ of all functions $g$ from $\{1, \dots, n\}$ to $X$ with $g(i) \in A_i$ for all $i$, and the bijection $\Phi$, are as in the entry on subsets, images, and products of countable sets, and are used here with the same meaning.

**Product probability space.** Let $n$ be a natural number and $X$ a set, and suppose that for each integer $i$ with $1 \le i \le n$ a subset $\Omega_i$ of $X$ and a function $m_i : \Omega_i \to \mathbb{R}$ are given such that $(\Omega_i, m_i)$ is a discrete probability space. Write $P_i$ for its probability. Put $\Omega = \operatorname{Seq}(\Omega_1, \dots, \Omega_n)$, and define $m : \Omega \to \mathbb{R}$ by letting $m(\omega)$ be the product of the sequence of reals of length $n$ whose $i$-th term is $m_i(\omega(i))$:
$$
\begin{aligned}
m(\omega) = {}& m_1(\omega(1))\,m_2(\omega(2)) \\
&\cdots m_n(\omega(n)).
\end{aligned}
$$
By (3) below, $(\Omega, m)$ is a discrete probability space; it is called the **product probability space** of $(\Omega_1, m_1), \dots, (\Omega_n, m_n)$. Its probability is written $P$.

**Bernoulli trials.** Let $p$ be a real number with $0 \le p \le 1$ and $q = 1 - p$. The product probability space above with $X = \{0, 1\}$ and $\Omega_i = \{0, 1\}$, $m_i(1) = p$, $m_i(0) = q$ for all $i$ is called the probability space of $n$ **Bernoulli trials** with success probability $p$. The value $1$ is read as success and $0$ as failure. For $\omega \in \Omega$, $k(\omega) = |\{i \in \{1, \dots, n\} : \omega(i) = 1\}|$ is called the number of successes of $\omega$.

The following hold.

1. (Removing terms equal to $1$) Let $n$ be an integer $\ge 0$, $b_1, \dots, b_n$ a sequence of reals of length $n$, and $j_1, \dots, j_r$ ($r \ge 0$) a sequence of elements of $\{1, \dots, n\}$ with $j_s < j_{s+1}$ for $1 \le s \le r - 1$. If $b_i = 1$ whenever $i \in \{1, \dots, n\}$ is equal to none of the $j_s$, then $b_1 \cdots b_n = b_{j_1} \cdots b_{j_r}$.
2. (Sums over product events) In the notation of the product probability space, if $A_i \subseteq \Omega_i$ for each $i$ with $1 \le i \le n$, then $\operatorname{Seq}(A_1, \dots, A_n) \subseteq \Omega$, the values of $m$ are nonnegative, and
   $$
   \begin{aligned}
   &\sum_{\omega \in \operatorname{Seq}(A_1, \dots, A_n)} m(\omega) \\
   &\quad = P_1(A_1) \cdots P_n(A_n).
   \end{aligned}
   $$
   The left side is the sum of nonnegative terms over a set.
3. (Product probability space) $(\Omega, m)$ is a discrete probability space, and for $A_i$ as in (2), $P(\operatorname{Seq}(A_1, \dots, A_n)) = P_1(A_1) \cdots P_n(A_n)$.
4. (Coordinate events) If $i \in \{1, \dots, n\}$ and $A \subseteq \Omega_i$, then $P(\{\omega \in \Omega : \omega(i) \in A\}) = P_i(A)$. If $A_i \subseteq \Omega_i$ for each $i$ with $1 \le i \le n$ and $E_i = \{\omega \in \Omega : \omega(i) \in A_i\}$, then the sequence of events $E_1, \dots, E_n$ is mutually independent.
5. (Bernoulli trials) In the probability space of $n$ Bernoulli trials with success probability $p$:
   - (i) Each $(\Omega_i, m_i)$ is a discrete probability space.
   - (ii) For every $\omega \in \Omega$, $k(\omega)$ is an integer with $0 \le k(\omega) \le n$, and $m(\omega) = p^{k(\omega)}\,q^{n - k(\omega)}$.
   - (iii) If $S_i = \{\omega \in \Omega : \omega(i) = 1\}$ (success on the $i$-th trial), then $P(S_i) = p$, and $S_1, \dots, S_n$ are mutually independent.
:::

## 직관

여러 실험을 서로 영향을 주지 않게 차례로 할 때, 전체 실험의 결과는 실험마다의 결과를 차례로 적은 것, 곧 $i$번째 자리에 $i$번째 실험의 결과를 적은 함수 $\omega$입니다. 각 실험이 서로 영향을 주지 않는다는 것을 질량의 곱으로 나타낸 것이 곱 확률공간입니다. 나무 그림으로 그리면 결과는 뿌리에서 잎까지의 경로이고, 경로의 질량은 그 경로의 가지에 붙은 확률의 곱입니다.

이렇게 정한 질량의 합이 $1$인지, 좌표마다의 사건이 정말 서로 독립인지는 따로 보여야 합니다. 실험을 하나씩 늘리며 보면 됩니다. $n + 1$번째 실험을 붙인 결과는 앞의 $n$번의 결과와 새 결과의 쌍과 하나씩 짝지어지고(전단사 $\Phi$), 곱의 합은 합의 곱이 되므로 귀납으로 $(2)$가 나옵니다. 좌표마다의 사건을 고르지 않은 자리에는 전체 $\Omega_i$를 넣으면 확률 $1$이 곱해질 뿐이어서 서로 독립이 됩니다((1), (4)).

$p = 1/2$인 $3$번의 베르누이 시행에서는 모든 결과의 질량이 $(1/2)^3 = 1/8$이어서, $\{1, 2, 3\}$에서 $\{0, 1\}$로의 함수 여덟 개 위의 균등 확률공간과 같은 것이 됩니다.

## 증명

:::idea
(1)은 길이에 대한 귀납이다. (2)는 실험의 개수 $l$에 대한 귀납으로, $\operatorname{Seq}(A_1, \dots, A_{l+1})$을 $\Phi$로 $\operatorname{Seq}(A_1, \dots, A_l) \times A_{l+1}$과 짝짓고 곱집합 위의 합의 곱셈 공식을 쓴다. (4)는 고르지 않은 좌표에 $\Omega_i$를 넣은 곱 사건과 (1)로 얻는다.
:::

:::hint
$l = 0$에서 시작하면 $\operatorname{Seq}()$는 원소가 하나뿐이고 그 질량은 빈 곱 $1$이다.
:::

:::hint
$\Phi(h, a)$의 질량은 $h$의 질량과 $m_{l+1}(a)$의 곱이다. 유한 곱의 끝항 떼기를 쓴다.
:::

:::proof
[[finite-product-of-reals|실수의 유한 곱]]의 번호를 "유한 곱의 (1)"처럼, [[sum-of-nonnegative-terms-over-a-set]]의 번호를 "음 아닌 합의 (9)"처럼, [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 번호를 "가산집합의 (4)"처럼 쓴다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z8)로, 실수의 계산은 [[real-number-arithmetic]]으로 다룬다. $[0, \infty)$의 원소끼리의 곱은 [[extended-nonnegative-reals]]의 곱셈의 정의에 의해 실수의 곱이다.

**1의 증명.** $n$에 대한 귀납법([[mathematical-induction]]의 시작점이 $0$인 꼴)으로 보인다. $n = 0$이면 $\{1, \dots, 0\} = \emptyset$([[finite-set]]의 (F1))이어서 그 원소로 된 열은 길이가 $0$뿐이므로 $r = 0$이고 양변이 빈 곱 $1$이다. $n$에서 참이라 하고 길이 $n + 1$인 열 $b$와 조건을 만족하는 $j_1, \dots, j_r$을 잡자.

- $j_s = n + 1$인 $s$가 없으면 $b_{n+1} = 1$이고, 모든 $j_s$는 $n + 1$ 이하이면서 $n + 1$이 아니므로 (Z5)와 (Z1)에 의해 $n$ 이하이다. 처음 $n$개의 항 $b_1, \dots, b_n$은 귀납 가정의 조건을 만족하므로 유한 곱의 (1)과 (K4)에 의해 $b_1 \cdots b_{n+1} = (b_1 \cdots b_n) \cdot 1 = b_{j_1} \cdots b_{j_r}$이다.
- $j_t = n + 1$인 $t$가 있으면 $t = r$이다. $t < r$이면 [[mutually-independent-events|여러 사건의 독립]]의 (2)의 첫 문장에 의해 $j_r > j_t = n + 1$이 되어 $j_r \in \{1, \dots, n + 1\}$에 어긋나기 때문이다. 같은 문장에 의해 $s < r$에서 $j_s < n + 1$이므로 $j_s \le n$이다. $i \le n$이 $j_1, \dots, j_{r-1}$ 어느 것과도 같지 않으면 $j_r = n + 1$과도 같지 않으므로 $b_i = 1$이다. 귀납 가정에 의해 $b_1 \cdots b_n = b_{j_1} \cdots b_{j_{r-1}}$이고, 유한 곱의 (1)을 양쪽에 쓰면 $b_1 \cdots b_{n+1} = (b_1 \cdots b_n)\,b_{n+1} = (b_{j_1} \cdots b_{j_{r-1}})\,b_{j_r} = b_{j_1} \cdots b_{j_r}$이다.

**2의 증명.** $0 \le l \le n$인 정수 $l$마다, $h \in \operatorname{Seq}(\Omega_1, \dots, \Omega_l)$에서 $i$번째 항이 $m_i(h(i))$인 길이 $l$인 열의 곱을 $m^{(l)}(h)$로 둔다. $m^{(n)} = m$이다. 다음 명제 $S(l)$을 $l$에 대한 귀납법으로 보인다: "$m^{(l)}$의 값은 $0$ 이상이고, $1 \le i \le l$인 $i$마다 $A_i \subseteq \Omega_i$이면 $\operatorname{Seq}(A_1, \dots, A_l) \subseteq \operatorname{Seq}(\Omega_1, \dots, \Omega_l)$이며 $\sum_{h \in \operatorname{Seq}(A_1, \dots, A_l)} m^{(l)}(h) = P_1(A_1) \cdots P_l(A_l)$이다."

포함 관계는 $\operatorname{Seq}$의 정의에서 바로 나온다($h(i) \in A_i$이면 $h(i) \in \Omega_i$). $l = 0$이면 가산집합의 (4)의 (i)에 의해 $\operatorname{Seq}()$는 원소가 하나 $e$뿐이고 $m^{(0)}(e)$는 빈 곱 $1$이다. 음 아닌 합의 (1)의 (i)에 의해 합은 $1$이고 오른쪽도 빈 곱 $1$이다.

$S(l)$이 참이고 $l + 1 \le n$이라 하자. $1 \le i \le l + 1$에서 $A_i \subseteq \Omega_i$를 잡고, 가산집합의 (4)의 (ii)의 전단사
$$
\begin{aligned}
\Phi : {}&\operatorname{Seq}(A_1, \dots, A_l) \times A_{l+1} \\
&\to \operatorname{Seq}(A_1, \dots, A_{l+1})
\end{aligned}
$$
를 쓴다. $(h, a)$에서 $\Phi(h, a)$의 $i$번째 값은 $i \le l$이면 $h(i)$, $i = l + 1$이면 $a$이므로, $\Phi(h, a)$의 질량을 정하는 열의 처음 $l$개의 항은 $m_i(h(i))$이고 마지막 항은 $m_{l+1}(a)$이다. 유한 곱의 (1)에 의해
$$
m^{(l+1)}(\Phi(h, a)) = m^{(l)}(h)\,m_{l+1}(a)
$$
이다. $A_i = \Omega_i$로 두면 $\Phi$는 전사이므로 $\operatorname{Seq}(\Omega_1, \dots, \Omega_{l+1})$의 모든 원소가 이 꼴이고, $S(l)$과 [[order-properties-of-reals]]의 (4)의 (iv)에 의해 $m^{(l+1)}$의 값은 $0$ 이상이다. 음 아닌 합의 (7)과 (9)의 마지막 문장에 의해
$$
\begin{aligned}
&\sum_{\omega \in \operatorname{Seq}(A_1, \dots, A_{l+1})} m^{(l+1)}(\omega) \\
&\quad = \sum_{(h, a)} m^{(l)}(h)\,m_{l+1}(a) \\
&\quad = \Bigl( \sum_{h} m^{(l)}(h) \Bigr) \Bigl( \sum_{a \in A_{l+1}} m_{l+1}(a) \Bigr)
\end{aligned}
$$
이다. 가운데의 합은 $\operatorname{Seq}(A_1, \dots, A_l) \times A_{l+1}$ 위의 합이고, 오른쪽 첫 인수의 합은 $\operatorname{Seq}(A_1, \dots, A_l)$ 위의 합이다. $S(l)$에 의해 첫 인수는 $P_1(A_1) \cdots P_l(A_l)$이고, 둘째 인수는 정의에 의해 $P_{l+1}(A_{l+1})$이므로, 유한 곱의 (1)에 의해 전체는 $P_1(A_1) \cdots P_{l+1}(A_{l+1})$이다. 그래서 $S(l + 1)$이 참이다. $l = n$이 (2)이다.

**3의 증명.** 각 $\Omega_i$는 가산이므로 가산집합의 (4)의 (iii)에 의해 $\Omega$는 가산이다. (2)에서 $A_i = \Omega_i$로 두면 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $P_i(\Omega_i) = 1$이므로, 유한 곱의 (4)에 의해 $\sum_{\omega \in \Omega} m(\omega) = 1$이다. $m$의 값은 $0$ 이상이므로 $(\Omega, m)$은 이산 확률공간이고, 확률의 정의에 의해 둘째 문장은 (2)이다.

**4의 증명.** $J \subseteq \{1, \dots, n\}$과 $i \in J$마다 $A_i \subseteq \Omega_i$가 주어졌다고 하고, $i \in J$이면 $B_i = A_i$, $i \notin J$이면 $B_i = \Omega_i$로 두자. $\omega \in \Omega$가 $\operatorname{Seq}(B_1, \dots, B_n)$의 원소인 것은 정확히 모든 $i \in J$에서 $\omega(i) \in A_i$일 때이다($i \notin J$에서 $\omega(i) \in \Omega_i$는 늘 참이다). (3)에 의해 그 확률은 $i$번째 항이 $P_i(B_i)$인 열의 곱이고, $i \notin J$에서 $P_i(B_i) = 1$이다.

첫 문장: $J = \{i\}$, $A_i = A$로 두면 위의 집합은 $\{\omega \in \Omega : \omega(i) \in A\}$이고, (1)을 길이 $1$인 열 $j_1 = i$에 쓰면 그 확률은 $P_i(A)$이다.

둘째 문장: $\{1, \dots, n\}$ 안의 증가하는 번호의 열 $j_1 < \cdots < j_r$($r \ge 1$)을 잡고 $J = \{j_1, \dots, j_r\}$로 두자. 집합족의 교집합의 정의([[family-of-sets|집합족의 합집합과 교집합]])에 의해 $\omega \in \bigcap_{s=1}^{r} E_{j_s}$인 것은 정확히 $\omega \in \Omega$이고 모든 $s$에서 $\omega(j_s) \in A_{j_s}$일 때이므로, 이 교집합은 위의 $\operatorname{Seq}(B_1, \dots, B_n)$이다. (1)에 의해 그 확률은 $P_{j_1}(A_{j_1}) \cdots P_{j_r}(A_{j_r})$이고, 첫 문장에 의해 이것은 $P(E_{j_1}) \cdots P(E_{j_r})$이다. 그래서 $E_1, \dots, E_n$은 서로 독립이다.

**5의 증명.** (i) $0 \le p \le 1$이므로 $0 \le p$이고 [[order-properties-of-reals]]의 (3)의 (i)에 의해 $0 \le q$이다. $0 \ne 1$이므로 $\{0, 1\}$은 원소가 $2$개인 유한집합이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)과 (1)의 (iii)에 의해 합은 $q + p = 1$이다. 이산 확률공간의 (3)에 의해 이산 확률공간이다.

(ii) $\{i \in \{1, \dots, n\} : \omega(i) = 1\}$은 $\{1, \dots, n\}$의 부분집합이므로 [[subset-of-finite-set]]의 1에 의해 유한집합이고 $0 \le k(\omega) \le n$이다. (2)의 증명의 $m^{(l)}$과 $h \in \operatorname{Seq}(\Omega_1, \dots, \Omega_l)$의 성공 횟수 $k_l(h) = |\{i \in \{1, \dots, l\} : h(i) = 1\}|$에 대해 "$m^{(l)}(h) = p^{k_l(h)} q^{l - k_l(h)}$"를 $l$에 대한 귀납법으로 보인다. $l = 0$이면 $k_0(e) = |\emptyset| = 0$이고 양변이 $1$이다. $l$에서 참이고 $\omega = \Phi(h, a)$라 하자. $\{i \le l + 1 : \omega(i) = 1\}$은 $\{i \le l : h(i) = 1\}$과, $a = 1$이면 $\{l + 1\}$, $a = 0$이면 $\emptyset$인 집합의 서로소인 합집합이므로 유한집합 위의 합의 (5)의 (i)에 의해 $k_{l+1}(\omega) = k_l(h) + a$이다. $k = k_l(h)$로 쓰면 $a = 1$일 때
$$
\begin{aligned}
m^{(l+1)}(\omega) &= p^{k} q^{l - k}\,p \\
&= p^{k + 1} q^{(l + 1) - (k + 1)}
\end{aligned}
$$
이고, $a = 0$일 때 $m^{(l+1)}(\omega) = p^{k} q^{l - k}\,q = p^{k} q^{(l + 1) - k}$이다([[power-of-a-real-number]]의 (1), (K1), (K2)). $\Phi$는 전사이므로 모든 $\omega$에서 성립하고, $l = n$이 (ii)이다.

(iii) $S_i = \{\omega \in \Omega : \omega(i) \in \{1\}\}$이므로 (4)의 첫 문장과 이산 확률공간의 (1)에 의해 $P(S_i) = P_i(\{1\}) = m_i(1) = p$이고, (4)의 둘째 문장($A_i = \{1\}$)에 의해 $S_1, \dots, S_n$은 서로 독립이다.
:::

## 예시와 반례

:::example[세 결과의 균등 확률공간과 치우친 동전의 곱]
$X = \{0, 1, 2, 3\}$, $\Omega_1 = \{1, 2, 3\}$ 위의 균등 분포 $m_1$, $\Omega_2 = \{0, 1\}$ 위의 $m_2(1) = 1/4$, $m_2(0) = 3/4$의 곱 확률공간을 생각합시다. $\omega(1) = x$, $\omega(2) = y$인 원소를 $xy$로 적으면 $\Omega$는 $10, 11, 20, 21, 30, 31$의 여섯 원소이고, 예컨대 $m(21) = (1/3)(1/4) = 1/12$입니다. (3)에 의해 "첫째가 $2$ 이상이고 둘째가 $1$"인 사건 $\operatorname{Seq}(\{2, 3\}, \{1\}) = \{21, 31\}$의 확률은 $(2/3)(1/4) = 1/6$입니다. 곱 사건이 아닌 "두 값의 합이 $3$"인 사건 $\{21, 30\}$의 확률은 질량을 더해 $1/12 + (1/3)(3/4) = 1/3$입니다.
:::

:::counterexample[좌표 사건의 확률은 곱 확률공간과 같지만 독립이 아닌 예]
$\Omega = \operatorname{Seq}(\{0, 1\}, \{0, 1\})$의 원소를 위처럼 $00, 01, 10, 11$로 적고 $m(00) = m(11) = 1/2$, $m(01) = m(10) = 0$으로 두면 값이 $0$ 이상이고 유한 합이 $1$이므로 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 이산 확률공간입니다. "첫째가 $1$"과 "둘째가 $1$"의 확률은 각각 $m(10) + m(11) = 1/2$, $m(01) + m(11) = 1/2$로, 성공 확률이 $1/2$인 두 번의 베르누이 시행과 같습니다. 그러나 둘이 함께 일어날 확률은 $m(11) = 1/2 \ne 1/4$이어서 두 사건은 독립이 아닙니다. 좌표마다의 확률만으로는 표본공간의 질량이 곱으로 정해지지 않습니다.
:::

## 확인 질문

:::check[성공 확률이 $1/3$인 $3$번의 베르누이 시행에서 결과 101 의 질량은?]
성공 횟수가 $2$이므로 (5)의 (ii)에 의해 $(1/3)^2 (2/3)^1 = 2/27$입니다.
:::

:::check[같은 시행에서 한 번도 성공하지 못할 확률과 적어도 한 번 성공할 확률은?]
한 번도 성공하지 못하는 결과는 $000$ 하나이고 성공 횟수가 $0$이므로 그 확률은 $(2/3)^3 = 8/27$입니다. [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 적어도 한 번 성공할 확률은 $1 - 8/27 = 19/27$입니다.
:::
