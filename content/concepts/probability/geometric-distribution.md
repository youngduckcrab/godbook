---
title: 기하분포
title_en: Geometric Distribution
aliases: [기하분포, 무기억성, geometric distribution, memoryless property]
kind: definition
field: probability
msc: ["60E05"]
level: undergrad
summary: 성공 확률이 p(0 < p ≤ 1)인 기하분포를 자연수 위의 확률 질량 함수 g_p(j) = q^{j−1} p 로 정의한다. 끝없이 되풀이하는 시행 없이, n 번의 베르누이 시행에서 처음 j − 1 번이 실패하고 j 번째에 처음 성공할 확률이 g_p(j) 라는 것으로 기하분포를 시행과 잇는다. 기하분포를 따르는 확률변수가 k 보다 클 확률 q^k, 무기억성, 0 부터 센 기하분포를 보인다.
requires: [set, subset, set-operations, function, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-product-of-reals, sum-of-nonnegative-terms-over-a-set, operations-on-countable-sets, discrete-probability-space, properties-of-probability, discrete-probability-space-examples, conditional-probability, product-probability-space, random-variable-and-its-distribution]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 5.1절 Important Distributions, 소절 Geometric Distribution (p.184–185), Example 5.1 (p.186); 5.1절 연습문제 7, 8 (p.197–198); 10.1절 Generating Functions for Discrete Distributions, Example 10.6 (p.372)
    checked: original
    note: "출처 5.1절 소절 Geometric Distribution(p.184)은 베르누이 시행을 끝없이 이어 가는 실험을 생각하고 '2.2절에서 무한 나무에 확률 분포를 주는 방법을 보였다'고 적은 뒤, 처음 성공까지의 시행 횟수 T 가 P(T = n) = q^{n−1} p 를 갖는다고 하고 p + qp + q²p + ⋯ = p/(1 − q) = 1 을 등비급수로 보인다. 이 항목은 끝없는 시행의 확률공간을 쓰지 않는다. 대신 (1)에서 ℕ 위의 g_p 가 확률 질량 함수라는 것을 이 강의 1단원의 예에서 가져오고, (2)에서 n 번의 베르누이 시행의 곱 확률공간에서 '처음 성공이 j 번째'인 사건의 확률이 g_p(j) 임을 보여 기하분포를 시행과 잇는다. 출처 p.185 는 0 < p < 1 일 때 기하분포를 정의하고 P(T = j + 1)/P(T = j) = q < 1 이어서 가장 그럴듯한 값이 1 이라고 적는다. 이 항목은 p = 1 도 허용하고(g_1 은 1 에 질량 1), (1)에 같은 비를 곱의 꼴로 둔다. 출처 Example 5.1(p.186)은 P(T > k) = q^k 를 급수로 구한 뒤 'k 번 잇달아 도착이 없을 확률'로도 얻고, P(T > r + s | T > r) = q^s 를 무기억성(memoryless property)이라 부른다. 이 항목의 (2)의 (i)이 앞의 셈을 곱 확률공간에서 한 것이고, (3)이 P(X > k) = q^k 와 무기억성을 기하분포를 따르는 아무 확률변수에 대해 진술한다. 출처 5.1절 연습문제 7(p.197–198)은 주사위를 처음 6 이 나올 때까지 굴린 횟수 T 의 P(T > 3), P(T > 6 | T > 3) 을 묻고 연습문제 8(p.198)은 동전에서 같은 꼴의 조건부 확률을 묻는데, 예시 '성공 확률이 1/4 인 기하분포'는 같은 발상의 계산이다. 출처 10.1절 Example 10.6(p.372)은 값이 0 이상인 정수이고 p_X(j) = q^j p 인 분포를 기하분포라 부른다. 출처 안에서 첨자가 1 부터인 것과 0 부터인 것이 함께 쓰이고, 이 항목의 (4)가 둘을 잇는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(합성곱의 결합 법칙 증명 통독, 포아송 극한의 λ ≤ n 경계). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간, 확률 $P$, 확률 질량 함수는 [[discrete-probability-space|이산 확률공간]]의 것이고, 함수가 정하는 사건, 분포를 따른다, 합성 $\varphi(X)$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 조건부 확률 $P(E \mid F)$는 [[conditional-probability|조건부 확률]]의 것이고, 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간은 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 것이다. 실수의 거듭제곱 $a^j$($a^0 = 1$)는 [[power-of-a-real-number]]의 것이고, $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$이다. 확률변수 $X$와 실수 $c$에 대하여 $\{X > c\} = \{\omega \in \Omega : X(\omega) > c\}$로 쓰고 그 확률을 $P(X > c)$로 쓴다.

**기하분포.** $p$를 $0 < p \le 1$인 실수라 하고 $q = 1 - p$로 두자. 자연수 $j$에서의 값이
$$
g_p(j) = q^{j-1}\,p
$$
인 함수 $g_p : \mathbb{N} \to \mathbb{R}$를 생각한다. 아래 (1)에 의해 $(\mathbb{N}, g_p)$는 이산 확률공간이고, 이것을 성공 확률이 $p$인 **기하분포**(geometric distribution)라 한다. 이산 확률공간 $(\Omega, m)$ 위의 함수 $X : \Omega \to S$($\mathbb{N} \subseteq S$)가 $(\mathbb{N}, g_p)$를 따를 때 "$X$는 기하분포 $g_p$를 따른다"고 한다.

다음이 성립한다. 아래에서 $p$, $q$는 위와 같다. 단 (2)에서는 $p = 0$도 허용한다.

1. (확률 질량 함수) $(\mathbb{N}, g_p)$는 이산 확률공간이고, 모든 자연수 $j$에서 $g_p(j + 1) = q\,g_p(j)$이며, 모든 자연수 $k$에서 $\{j \in \mathbb{N} : k \le j\}$의 확률은 $q^{k-1}$이다. $p < 1$이면 $g_p$의 값은 모두 양수이다. $p = 1$이면 $g_1(1) = 1$이고 $j \ge 2$에서 $g_1(j) = 0$이다.
2. ($n$번의 베르누이 시행에서 처음 성공) $n$이 자연수이고 $p$가 $0 \le p \le 1$인 실수이며, $(\Omega', m')$이 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간이고 $P'$이 그 확률이라 하자. $0 \le j \le n$인 정수 $j$마다 $G_j = \{\omega \in \Omega' : 1 \le i \le j \text{인 모든 정수 } i \text{에서 } \omega(i) = 0\}$($j$번째까지 모두 실패)로 두고, $1 \le j \le n$이면 $F_j = \{\omega \in G_{j-1} : \omega(j) = 1\}$($j$번째에 처음 성공)로 둔다.
   - (i) $0 \le j \le n$이면 $P'(G_j) = q^j$이다.
   - (ii) $1 \le j \le n$이면 $P'(F_j) = q^{j-1}\,p$이다. 따라서 $0 < p$이면 $P'(F_j) = g_p(j)$이다.
   - (iii) $F_1, \dots, F_n, G_n$ 가운데 어느 둘도 만나지 않고, 그 합집합은 $\Omega'$이다.
3. (꼬리와 무기억성) 확률변수 $X$가 기하분포 $g_p$를 따른다고 하자.
   - (i) $0$ 이상인 모든 정수 $k$에서 $P(X > k) = q^k$이다.
   - (ii) $k$, $l$이 $0$ 이상인 정수이고 $P(X > k) > 0$이면
     $$
     \begin{aligned}
     &P(X > k + l \mid X > k) \\
     &\quad = q^l = P(X > l)
     \end{aligned}
     $$
     이다. $p < 1$이거나 $k = 0$이면 $P(X > k) > 0$이다.
4. ($0$부터 센 기하분포) $\mathbb{Z}_{\ge 0}$의 원소 $j$에서의 값이 $q^j\,p$인 함수를 $g^0_p$라 하면 $(\mathbb{Z}_{\ge 0}, g^0_p)$는 이산 확률공간이다. 확률변수 $X$가 기하분포 $g_p$를 따르는 것은 정확히 $\omega$에서의 값이 $X(\omega) - 1$인 확률변수 $X - 1$이 $(\mathbb{Z}_{\ge 0}, g^0_p)$를 따를 때이다.
:::

:::english
Discrete probability spaces, the probability $P$, and probability mass functions are as in the entry on discrete probability spaces, and the events determined by a function, having a given distribution, and the composite $\varphi(X)$ are as in the entry on random variables and their distributions. Conditional probability $P(E \mid F)$ is as in the entry on conditional probability, and the probability space of $n$ Bernoulli trials with success probability $p$ is as in the entry on product probability spaces and Bernoulli trials. The power $a^j$ of a real number ($a^0 = 1$) is as in the entry on powers of real numbers, and $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$. For a random variable $X$ and a real number $c$, we write $\{X > c\} = \{\omega \in \Omega : X(\omega) > c\}$ and denote its probability by $P(X > c)$.

**Geometric distribution.** Let $p$ be a real number with $0 < p \le 1$ and put $q = 1 - p$. Consider the function $g_p : \mathbb{N} \to \mathbb{R}$ whose value at a natural number $j$ is
$$
g_p(j) = q^{j-1}\,p.
$$
By (1) below, $(\mathbb{N}, g_p)$ is a discrete probability space; it is called the **geometric distribution** with success probability $p$. When a function $X : \Omega \to S$ ($\mathbb{N} \subseteq S$) on a discrete probability space $(\Omega, m)$ has distribution $(\mathbb{N}, g_p)$, we say "$X$ has the geometric distribution $g_p$".

The following hold. Below, $p$, $q$ are as above, except that $p = 0$ is also allowed in (2).

1. (Probability mass function) $(\mathbb{N}, g_p)$ is a discrete probability space, $g_p(j + 1) = q\,g_p(j)$ for every natural number $j$, and for every natural number $k$ the probability of $\{j \in \mathbb{N} : k \le j\}$ is $q^{k-1}$. If $p < 1$, all values of $g_p$ are positive. If $p = 1$, then $g_1(1) = 1$ and $g_1(j) = 0$ for $j \ge 2$.
2. (First success in $n$ Bernoulli trials) Let $n$ be a natural number, $p$ a real number with $0 \le p \le 1$, $(\Omega', m')$ the probability space of $n$ Bernoulli trials with success probability $p$, and $P'$ its probability. For each integer $j$ with $0 \le j \le n$ let $G_j = \{\omega \in \Omega' : \omega(i) = 0 \text{ for all integers } i \text{ with } 1 \le i \le j\}$ (failures up to the $j$th trial), and for $1 \le j \le n$ let $F_j = \{\omega \in G_{j-1} : \omega(j) = 1\}$ (first success at the $j$th trial).
   - (i) If $0 \le j \le n$, then $P'(G_j) = q^j$.
   - (ii) If $1 \le j \le n$, then $P'(F_j) = q^{j-1}\,p$. Hence if $0 < p$, then $P'(F_j) = g_p(j)$.
   - (iii) No two of $F_1, \dots, F_n, G_n$ meet, and their union is $\Omega'$.
3. (Tails and memorylessness) Let $X$ be a random variable having the geometric distribution $g_p$.
   - (i) For every integer $k \ge 0$, $P(X > k) = q^k$.
   - (ii) If $k$, $l$ are integers $\ge 0$ and $P(X > k) > 0$, then
     $$
     \begin{aligned}
     &P(X > k + l \mid X > k) \\
     &\quad = q^l = P(X > l).
     \end{aligned}
     $$
     If $p < 1$ or $k = 0$, then $P(X > k) > 0$.
4. (Geometric distribution counted from $0$) Let $g^0_p$ be the function whose value at $j \in \mathbb{Z}_{\ge 0}$ is $q^j\,p$. Then $(\mathbb{Z}_{\ge 0}, g^0_p)$ is a discrete probability space. A random variable $X$ has the geometric distribution $g_p$ exactly when the random variable $X - 1$, whose value at $\omega$ is $X(\omega) - 1$, has distribution $(\mathbb{Z}_{\ge 0}, g^0_p)$.
:::

## 직관

동전을 앞면이 나올 때까지 던지는 실험은 몇 번 던질지 미리 정해져 있지 않습니다. 그러나 "처음 앞면이 $j$번째에 나온다"는 것은 처음 $j$번만 보면 정해지므로, 넉넉히 $n \ge j$번 던지는 실험에서 그 확률을 계산할 수 있고, 그 값 $q^{j-1}p$는 $n$에 기대지 않습니다((2)). 기하분포는 이 값들을 자연수 위에 모은 확률 질량 함수입니다.

기하분포를 따르는 확률변수는 "기다린 시간"으로 읽습니다. $k$번째까지 성공이 없었다는 조건 아래에서 $l$번 더 기다려야 할 확률은 처음부터 $l$번 기다려야 할 확률과 같습니다. 이 무기억성은 이미 기다린 시간이 앞으로의 기다림에 아무 정보도 주지 않는다는 뜻입니다. $\{1, 2\}$ 위의 균등 분포처럼 이 성질을 갖지 않는 분포도 있습니다(아래 반례).

## 증명

:::idea
(1)은 이 강의 1단원의 예를 $r = q$로 읽은 것이다. (2)는 $G_j$와 $F_j$가 곱 사건이라는 것과 곱 확률공간의 곱 공식이다. (3)은 (1)의 꼬리 확률을 분포로 옮기고 조건부 확률의 정의를 쓴다.
:::

:::proof
[[random-variable-and-its-distribution|확률변수와 그 분포]]의 번호를 "분포의 (3)"처럼, [[product-probability-space|곱 확률공간과 베르누이 시행]]의 번호를 "곱 확률공간의 (3)"처럼, [[power-of-a-real-number]]의 번호를 "거듭제곱의 (2)"처럼, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (7)"처럼 쓴다. 실수의 계산과 순서는 [[real-number-arithmetic]], [[order-properties-of-reals]]의 것이다.

**1의 증명.** $0 < p \le 1$이므로 $0 \le q < 1$이고, 모든 자연수 $j$에서 $g_p(j) = (1 - q)\,q^{j-1}$이다. [[discrete-probability-space-examples|이산 확률공간의 예]]의 (2)를 $r = q$에 쓰면 $(\mathbb{N}, g_p)$는 이산 확률공간이고, 그 (2)의 (i)에 의해 $\{j \in \mathbb{N} : k \le j\}$의 확률은 $q^{k-1}$이다. 거듭제곱의 (1)에 의해 $q^{j} = q^{j-1}q$이므로 $g_p(j + 1) = q^j p = q\,g_p(j)$이다. $p < 1$이면 $0 < q$이므로 거듭제곱의 (6)의 (i)에 의해 $q^{j-1} > 0$이고, $p > 0$이므로 $g_p(j) > 0$이다. $p = 1$이면 $q = 0$이고, 거듭제곱의 (2)의 (iv)에 의해 $g_1(1) = 0^0 \cdot 1 = 1$, $j \ge 2$에서 $g_1(j) = 0^{j-1} \cdot 1 = 0$이다.

**2의 증명.** $1 \le i \le n$마다 $\Omega'$의 $i$번째 성분의 공간은 $(\{0, 1\}, m_i)$, $m_i(1) = p$, $m_i(0) = q$이고 그 확률을 $P_i$로 쓰면 $P_i(\{0\}) = q$, $P_i(\{1\}) = p$, $P_i(\{0, 1\}) = 1$이다.

(i) $1 \le i \le j$이면 $A_i = \{0\}$, $j < i \le n$이면 $A_i = \{0, 1\}$로 두면 $G_j = \operatorname{Seq}(A_1, \dots, A_n)$이다. 곱 확률공간의 (3)에 의해 $P'(G_j)$는 $i$번째 항이 $P_i(A_i)$인 길이 $n$인 열의 곱이고, 그 항은 $i \le j$에서 $q$, $i > j$에서 $1$이다. 곱 확률공간의 (1)에 의해 $1$인 항을 떼면 이 곱은 모든 항이 $q$인 길이 $j$인 열의 곱이고, 이것은 [[finite-product-of-reals|실수의 유한 곱]]의 (4)에 의해 $q^j$이다($j = 0$이면 빈 곱 $1 = q^0$).

(ii) $1 \le i \le j - 1$이면 $A_i = \{0\}$, $A_j = \{1\}$, $j < i \le n$이면 $A_i = \{0, 1\}$로 두면 $F_j = \operatorname{Seq}(A_1, \dots, A_n)$이다. (i)과 같이 곱 확률공간의 (3)과 (1)에 의해 $P'(F_j)$는 길이 $j$인 열 $q, \dots, q, p$($q$가 $j - 1$개)의 곱이고, 실수의 유한 곱의 (1)과 (4)에 의해 $q^{j-1}p$이다. $0 < p$이면 이것은 $g_p(j)$이다.

(iii) $1 \le j < j' \le n$이면 $F_{j'} \subseteq G_{j'-1}$의 원소 $\omega$는 $\omega(j) = 0$이고 $F_j$의 원소는 $\omega(j) = 1$이므로 $F_j \cap F_{j'} = \emptyset$이다. $G_n$의 원소는 $\omega(j) = 0$이므로 $F_j \cap G_n = \emptyset$이다. $\omega \in \Omega' - G_n$이면 $\omega(i) = 1$인 $i \in \{1, \dots, n\}$이 있으므로 [[well-ordering-principle]]에 의해 그런 $i$ 가운데 가장 작은 것 $j$가 있다. 그러면 $1 \le i < j$에서 $\omega(i) \ne 1$이므로 $\omega(i) = 0$이고 $\omega(j) = 1$이어서 $\omega \in F_j$이다. 따라서 합집합은 $\Omega'$이다.

**3의 증명.** (i) $B = \{x \in \mathbb{R} : x > k\}$로 두면 $\{X > k\} = \{X \in B\}$이다. 분포의 (3)의 (ii)에 의해
$$
P(X > k) = \sum_{j \in B \cap \mathbb{N}} g_p(j)
$$
이고, 자연수 $j$가 $j > k$인 것은 정확히 $k + 1 \le j$일 때이므로($k$와 $j$는 정수) $B \cap \mathbb{N} = \{j \in \mathbb{N} : k + 1 \le j\}$이다. $k + 1$은 자연수이므로 (1)에 의해 오른쪽은 $q^{k}$이다.

(ii) $X(\omega) > k + l$이면 $X(\omega) > k$이므로 $\{X > k + l\} \subseteq \{X > k\}$이고 두 사건의 교집합은 $\{X > k + l\}$이다. 조건부 확률의 정의와 (i), 거듭제곱의 (2)의 (i)에 의해
$$
\begin{aligned}
&P(X > k + l \mid X > k) \\
&\quad = \frac{P(X > k + l)}{P(X > k)} = \frac{q^{k} q^{l}}{q^k} = q^l
\end{aligned}
$$
이고, (i)에 의해 $q^l = P(X > l)$이다. $p < 1$이면 $0 < q$이므로 거듭제곱의 (6)의 (i)에 의해 $q^k > 0$이고, $k = 0$이면 $q^0 = 1 > 0$이다.

**4의 증명.** $\mathbb{N}$의 원소 $j$에 $j - 1$을 대응시키는 함수 $\tau : \mathbb{N} \to \mathbb{Z}_{\ge 0}$는 전단사이다($n$에 $n + 1$을 대응시키는 함수가 역함수이다). $g^0_p(\tau(j)) = q^{j-1}p = g_p(j)$이므로 합의 (7)에 의해 $\sum_{x \in \mathbb{Z}_{\ge 0}} g^0_p(x) = \sum_{j \in \mathbb{N}} g_p(j) = 1$이다. $g^0_p$의 값은 $0$ 이상이고([[order-properties-of-reals|실수의 순서]]와 거듭제곱의 (6)의 (i)), $\mathbb{Z}_{\ge 0}$은 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (6)에 의해 가산이므로 $(\mathbb{Z}_{\ge 0}, g^0_p)$는 이산 확률공간이다.

$\varphi(x) = x - 1$인 $\varphi : \mathbb{R} \to \mathbb{R}$에 대하여 $X - 1 = \varphi(X)$이고, 실수 $y$에서 $\varphi^{-1}(\{y\}) = \{y + 1\}$이므로 분포의 (6)에 의해 $P(X - 1 = y) = P(X = y + 1)$이다. $j \in \mathbb{Z}_{\ge 0}$이면 $j + 1 \in \mathbb{N}$이고 $g^0_p(j) = g_p(j + 1)$이다. 따라서 "모든 $j \in \mathbb{Z}_{\ge 0}$에서 $P(X - 1 = j) = g^0_p(j)$"는 "모든 $j \in \mathbb{Z}_{\ge 0}$에서 $P(X = j + 1) = g_p(j + 1)$"과 같고, $\tau$가 전단사이므로 이것은 "모든 자연수 $j'$에서 $P(X = j') = g_p(j')$"과 같다.
:::

## 예시와 반례

:::example[성공 확률이 1/4 인 기하분포]
$p = 1/4$이면 $q = 3/4$이고 $g_{1/4}(1) = 1/4$, $g_{1/4}(2) = 3/16$, $g_{1/4}(3) = 9/64$입니다. 확률변수 $X$가 이 분포를 따르면 (3)의 (i)에 의해 $P(X > 3) = 27/64$이고, (3)의 (ii)에 의해 $P(X > 5 \mid X > 3) = (3/4)^2 = 9/16$으로 $P(X > 2)$와 같습니다. (2)의 (ii)에 따라 이 값들은 성공 확률이 $1/4$인 $n$번의 베르누이 시행($n \ge 3$)에서 처음 성공이 첫째, 둘째, 셋째 시행일 확률이기도 합니다.
:::

:::counterexample[두 값의 균등 분포에는 무기억성이 없다]
확률변수 $Y$가 $\{1, 2\}$ 위의 균등 분포를 따른다고 합시다. $P(Y > 1) = 1/2 > 0$이고 $\{Y > 2\}$의 확률은 $0$이므로 $P(Y > 2 \mid Y > 1) = 0$이지만 $P(Y > 1) = 1/2$입니다. 그래서 (3)의 (ii)의 등식이 $k = l = 1$에서 성립하지 않고, $Y$는 어떤 기하분포도 따르지 않습니다.
:::

## 확인 질문

:::check[확률변수 $X$가 기하분포 $g_1$을 따르면 $P(X > 1 \mid X > 1)$을 (3)의 (ii)로 계산할 수 있는가?]
없습니다. $p = 1$이면 $q = 0$이고 (3)의 (i)에 의해 $P(X > 1) = 0$이므로 $\{X > 1\}$을 조건으로 하는 조건부 확률이 정의되지 않습니다. (3)의 (ii)는 $P(X > k) > 0$을 가정합니다.
:::

:::check[(2)의 기호에서 $1 \le j \le n$이면 $P'(G_{j-1}) = P'(F_j) + P'(G_j)$인가?]
그렇습니다. $\omega \in G_{j-1}$이면 $\omega(j)$가 $1$일 때 $\omega \in F_j$, $0$일 때 $\omega \in G_j$이고, $F_j$와 $G_j$는 $\omega(j)$의 값이 달라 만나지 않으며 둘 다 $G_{j-1}$에 들어 있으므로 $G_{j-1} = F_j \cup G_j$입니다. [[properties-of-probability|확률의 기본 성질]]의 (3)에 의해 등식이 성립하고, (2)의 (i)과 (ii)로 쓰면 $q^{j-1} = q^{j-1}p + q^{j-1}q$입니다.
:::
