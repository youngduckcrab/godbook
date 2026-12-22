---
title: 순열의 역전표
title_en: Inversion Code of a Permutation
aliases: [역전, 역전표, 역전의 수, 순열의 기록, inversion of a permutation, number of inversions, record of a permutation, left-to-right maximum]
kind: proposition
field: combinatorics
msc: ["05A05", "60C05"]
level: undergrad
summary: "순열 σ 와 자리 k 마다 앞자리에 있으면서 σ(k) 보다 큰 값의 개수 c_k(σ) 를 세어 만든 역전표는 순열 전체와 {0} × {0, 1} × ⋯ × {0, …, n − 1} 사이의 전단사이다. 그래서 균등한 순열에서 c_1, …, c_n 은 서로 독립이고 c_k 는 균등 분포를 따른다. 역전의 수는 c_k 의 합이고 기록의 수는 c_k = 0 인 k 의 개수이다."
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, inverse-function, function-composition, composition-preserves-injectivity-and-surjectivity, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, factorial, symmetric-group, order-of-symmetric-group, real-number-arithmetic, finite-product-of-reals, sum-over-a-finite-set, double-counting, operations-on-countable-sets, discrete-probability-space, uniform-distribution, product-probability-space, random-variable-and-its-distribution, joint-distribution, independent-random-variables, expectation, linearity-of-expectation]
proof: full
sources:
  - ref: kahle-stump-inversions-descents
    loc: "2 Probability distributions from Coxeter group statistics, Inv(π) 의 정의 p.3, 순열 [2, 5, 1, 3, 6, 4] 의 역전 p.3–4, 식 (2.2) p.4; 3 The Mahonian distribution, Proposition 3.3 과 그 증명, A_n 형의 차수 p.6; 6.2절의 식 (6.1) p.22"
    checked: original
    note: "출처는 Inv(π) = {(i, j) | 1 ≤ i < j ≤ n, π(i) > π(j)} 로 역전을 정하고, 계수가 n 이고 차수가 d_1, …, d_n 인 유한 콕세터 군에서 역전의 수의 생성함수가 [d_1]_z ⋯ [d_n]_z 라는 것을 다른 문헌을 인용해 (2.2)로 적는다. A_n = S_{n+1} 의 차수는 2, 3, …, n + 1 이므로(p.6) S_n 에서는 [2]_z[3]_z ⋯ [n]_z 이다. (6.1)은 그 곱에서 역전의 수를 {0, …, d_i − 1} 위에 균등한 서로 독립인 확률변수들의 합으로 나타낸 것이다. 이 항목의 (2)와 (3)은 그 확률변수를 순열 위의 함수 c_k 로 직접 적은 꼴이고, 증명은 생성함수를 쓰지 않는다. Proposition 3.3 의 증명도 [d_1]_z ⋯ [d_n]_z 를 생성함수로 갖는 확률변수를 균등한 서로 독립인 확률변수들의 합으로 적는다. 출처는 순열 [2, 5, 1, 3, 6, 4] 의 역전을 모두 늘어놓는다. 예시 'n = 3 인 순열 여섯 개의 역전표'도 순열을 값의 열로 적고 역전을 센다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "3.1 Permutations 의 Records 소절, Definition 3.4 p.83; 3.1 의 Exercise 23 p.92; 6.1 Expected Value of Discrete Random Variables 의 Example 6.11 (Records) p.234–235"
    checked: original
    note: "출처의 Definition 3.4 는 i = 1 이거나 모든 j = 1, …, i − 1 에서 σ(j) < σ(i) 인 i 를 순열 σ 의 기록(record)이라 한다. 이 항목의 정의와 같다. Example 6.11 은 j 번째가 기록일 확률이 1/j 이라는 것을 대칭으로 설명하고 기록의 수의 기댓값 1 + 1/2 + ⋯ + 1/n 을 구한다. 확인 질문 '기록의 수의 기댓값은 얼마인가?'의 답이 이 식이다. 3.1절 Exercise 23 은 n 명의 지원자가 무작위 순서로 올 때 지금까지 만난 사람 가운데의 순위만 알 수 있는 상황을 다룬다. 1 위를 가장 큰 값으로 읽으면 k 번째 사람이 처음 k 명 가운데 차지하는 순위는 c_k + 1 이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$을 자연수라 하자. 대칭군 $S_n$과 그 원소인 $\{1, \dots, n\}$의 치환은 [[symmetric-group|대칭군]]의 것이고, 이 항목에서는 치환을 **순열**이라고도 부른다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다. $k$가 자연수일 때 $A_k = \{a \in \mathbb{Z} : 0 \le a \le k - 1\}$로 두고, $\{1, \dots, n\}$에서 $\mathbb{R}$로의 함수 $a$ 가운데 모든 $k$에서 $a(k) \in A_k$인 것 전체의 집합 $\operatorname{Seq}(A_1, \dots, A_n)$은 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 것이다.

**역전.** $\sigma \in S_n$이라 하자. $1 \le i < j \le n$이고 $\sigma(i) > \sigma(j)$인 순서쌍 $(i, j)$를 $\sigma$의 **역전**(inversion)이라 하고, 역전 전체의 집합의 원소의 개수를 $\sigma$의 **역전의 수** $\operatorname{inv}(\sigma)$라 한다.

**역전표.** $1 \le k \le n$인 정수 $k$마다
$$
\begin{aligned}
c_k(\sigma) = \bigl|\{j \in \mathbb{Z} :{} &1 \le j < k, \\
&\sigma(j) > \sigma(k)\}\bigr|
\end{aligned}
$$
로 정하고, $k$에서의 값이 $c_k(\sigma)$인 함수, 곧 길이 $n$인 열 $(c_1(\sigma), \dots, c_n(\sigma))$를 $\sigma$의 **역전표**(inversion code)라 한다.

**기록.** $1 \le k \le n$인 정수 $k$가 $\sigma$의 **기록**(record)인 것은 정확히 $1 \le j < k$인 모든 정수 $j$에서 $\sigma(j) < \sigma(k)$일 때이다.

다음이 성립한다.

1. (전단사)
   - (i) $0 \le c_k(\sigma) \le k - 1$이고 $\sigma(n) = n - c_n(\sigma)$이다.
   - (ii) $\sigma$에 그 역전표를 짝짓는 함수 $S_n \to \operatorname{Seq}(A_1, \dots, A_n)$은 전단사이다.
2. (균등한 순열) $S_n$ 위의 [[uniform-distribution|균등 확률공간]]에서 $c_1, \dots, c_n$을 $S_n$ 위의 확률변수로 보자. $c_1, \dots, c_n$은 [[independent-random-variables|서로 독립]]이고, $c_k$는 $A_k$ 위의 균등 분포를 따른다. 곧 $a \in A_k$이면 $P(c_k = a) = 1/k$이다.
3. (역전의 수) $\operatorname{inv}(\sigma) = \sum_{k=1}^{n} c_k(\sigma)$이다.
4. (기록)
   - (i) $k$가 $\sigma$의 기록인 것은 정확히 $c_k(\sigma) = 0$일 때이다. $1$은 언제나 기록이다.
   - (ii) $E_k = \{\sigma \in S_n : c_k(\sigma) = 0\}$으로 두면 $\sigma$의 기록의 개수는 $\sum_{k=1}^{n} \chi_{E_k}(\sigma)$이다. $\chi_{E_k}$는 $E_k$의 [[random-variable-and-its-distribution|지시확률변수]]이다.
   - (iii) (2)의 확률공간에서 $\chi_{E_1}, \dots, \chi_{E_n}$은 서로 독립이고 $P(E_k) = 1/k$이다.
:::

:::english
Let $n$ be a natural number. The symmetric group $S_n$ and its elements, the permutations of $\{1, \dots, n\}$, are those of the entry on symmetric groups. The number of elements $|A|$ is that of the entry on the number of elements. For a natural number $k$ put $A_k = \{a \in \mathbb{Z} : 0 \le a \le k - 1\}$. The set $\operatorname{Seq}(A_1, \dots, A_n)$ of all functions $a$ from $\{1, \dots, n\}$ to $\mathbb{R}$ with $a(k) \in A_k$ for every $k$ is that of the entry on subsets, images and products of countable sets.

**Inversions.** Let $\sigma \in S_n$. An ordered pair $(i, j)$ with $1 \le i < j \le n$ and $\sigma(i) > \sigma(j)$ is called an **inversion** of $\sigma$, and the number of elements of the set of all inversions is called the **number of inversions** $\operatorname{inv}(\sigma)$ of $\sigma$.

**Inversion code.** For each integer $k$ with $1 \le k \le n$ put
$$
\begin{aligned}
c_k(\sigma) = \bigl|\{j \in \mathbb{Z} :{} &1 \le j < k, \\
&\sigma(j) > \sigma(k)\}\bigr|.
\end{aligned}
$$
The function whose value at $k$ is $c_k(\sigma)$, that is, the sequence $(c_1(\sigma), \dots, c_n(\sigma))$ of length $n$, is called the **inversion code** of $\sigma$.

**Records.** An integer $k$ with $1 \le k \le n$ is a **record** of $\sigma$ exactly when $\sigma(j) < \sigma(k)$ for every integer $j$ with $1 \le j < k$.

The following hold.

1. (Bijection)
   - (i) $0 \le c_k(\sigma) \le k - 1$ and $\sigma(n) = n - c_n(\sigma)$.
   - (ii) The function $S_n \to \operatorname{Seq}(A_1, \dots, A_n)$ assigning to $\sigma$ its inversion code is a bijection.
2. (Uniform permutations) On the uniform probability space on $S_n$, regard $c_1, \dots, c_n$ as random variables on $S_n$. Then $c_1, \dots, c_n$ are mutually independent and $c_k$ follows the uniform distribution on $A_k$; that is, $P(c_k = a) = 1/k$ for $a \in A_k$.
3. (Number of inversions) $\operatorname{inv}(\sigma) = \sum_{k=1}^{n} c_k(\sigma)$.
4. (Records)
   - (i) $k$ is a record of $\sigma$ exactly when $c_k(\sigma) = 0$. The integer $1$ is always a record.
   - (ii) With $E_k = \{\sigma \in S_n : c_k(\sigma) = 0\}$, the number of records of $\sigma$ is $\sum_{k=1}^{n} \chi_{E_k}(\sigma)$, where $\chi_{E_k}$ is the indicator random variable of $E_k$.
   - (iii) On the probability space of (2), $\chi_{E_1}, \dots, \chi_{E_n}$ are mutually independent and $P(E_k) = 1/k$.
:::

## 직관

$\sigma(1), \sigma(2), \dots, \sigma(n)$을 차례로 받아 적으면서, 새 값이 올 때마다 "이미 나온 값 가운데 이것보다 큰 것이 몇 개인가"를 적는다고 합시다. 이렇게 적은 $n$개의 수가 역전표입니다. $k$번째 값이 올 때 이미 나온 값은 $k - 1$개이므로 답은 $0$부터 $k - 1$까지 $k$가지입니다.

$k$번째에 적은 수는 $k$번째 값이 지금까지 나온 $k$개 가운데 몇째로 큰지를 말할 뿐, 앞의 $k - 1$개가 자기들끼리 어떤 차례로 놓였는지는 말하지 않습니다. 앞의 것들의 차례가 무엇이든 새 값이 끼어드는 자리는 $k$가지가 똑같이 가능합니다. 그래서 역전표의 자리마다 값을 마음대로 고를 수 있고((1)), 순열을 고르게 뽑으면 각 자리의 수가 서로 독립이고 균등합니다((2)).

이것이 쓸모 있는 까닭은, $n \ge 2$이면 순열의 값 $\sigma(1), \dots, \sigma(n)$ 자신은 서로 독립이 아니기 때문입니다. 한 값이 쓰이면 다른 자리에서 그 값을 다시 쓸 수 없습니다. 역전표로 옮기면 역전의 수와 기록의 수가 서로 독립인 확률변수들의 합이 됩니다((3), (4)).

## 증명

:::idea
$n + 1$개짜리 순열은 마지막 값 $b$와, 나머지 값을 차례를 지키며 $\{1, \dots, n\}$으로 옮긴 순열 $\tau$로 정해지고 거꾸로도 그렇다. 이때 역전표의 앞 $n$자리는 $\tau$의 역전표이고 마지막 자리는 $n + 1 - b$이다. 그래서 $n$에 대한 귀납으로 전단사를 얻는다. (2)는 전단사가 균등 확률공간을 곱 확률공간으로 옮긴다는 것이다.
:::

:::hint
$b$를 뺀 $\{1, \dots, n + 1\}$과 $\{1, \dots, n\}$ 사이의, 차례를 지키는 전단사를 적어 보세요. 이 전단사를 거쳐도 앞자리끼리의 크고 작음은 그대로입니다.
:::

:::hint
(2)에서는 각 열의 확률이 $1/n!$이라는 것과, $A_1, \dots, A_n$ 위의 균등 확률공간들의 곱 확률공간에서도 각 열의 확률이 $(1/1)(1/2)\cdots(1/n)$이라는 것을 견주세요.
:::

:::proof
정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)로 다루고, 정수의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이다. "$\sigma$가 단사이므로 $j \ne k$이면 $\sigma(j) \ne \sigma(k)$"를 자주 쓴다.

**1의 (i)의 증명.** $\{j : 1 \le j < k,\ \sigma(j) > \sigma(k)\}$는 원소가 $k - 1$개인 집합 $\{1, \dots, k - 1\}$의 부분집합이므로, [[subset-of-finite-set|유한집합의 부분집합]]에 의해 원소의 개수는 $0$ 이상 $k - 1$ 이하이다. $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$은 전단사이므로, $k = n$일 때의 그 집합을 $\{y \in \mathbb{Z} : \sigma(n) < y \le n\}$으로 보내는 전단사로 제한된다. 실제로 $\sigma(n) < y \le n$이면 $y = \sigma(j)$인 $j$가 있고 $j \ne n$이다. 이 집합은 $y$에 $y - \sigma(n)$을 짝지으면 $\{1, \dots, n - \sigma(n)\}$과 전단사로 대응하므로 원소가 $n - \sigma(n)$개이다. 따라서 $c_n(\sigma) = n - \sigma(n)$이다.

**1의 (ii)의 증명.** (i)에 의해 역전표는 $\operatorname{Seq}(A_1, \dots, A_n)$의 원소이다. 그 함수를 $T_n$이라 하고, $T_n$이 전단사임을 $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다.

$n = 1$이면 $S_1$의 원소는 항등함수 하나이고 $A_1 = \{0\}$이므로 $\operatorname{Seq}(A_1)$의 원소도 하나이다. 원소가 하나인 두 집합 사이의 함수 $T_1$은 전단사이다.

$T_n$이 전단사라 하자. $B = \{1, \dots, n + 1\}$로 둔다. $b \in B$마다 $y \in \{1, \dots, n\}$에서
$$
s_b(y) = \begin{cases} y & (y < b) \\ y + 1 & (y \ge b) \end{cases}
$$
로 함수 $s_b : \{1, \dots, n\} \to B - \{b\}$를 정한다. $s_b$는 전단사이다. $z \in B$이고 $z < b$이면 $z \le n$이고 $s_b(z) = z$이며, $z > b$이면 $z - 1 \ge b$이고 $s_b(z - 1) = z$이므로 전사이다. 또 $y < y'$이면 $s_b(y) < s_b(y')$이다. $y' < b$이면 두 값은 $y$, $y'$이고, $y' \ge b$이면 $s_b(y) \le y + 1 < y' + 1 = s_b(y')$이기 때문이다. 따라서 $s_b$는 단사이고, $1$부터 $n$까지의 정수 $y$, $y'$에서 $y > y'$인 것은 정확히 $s_b(y) > s_b(y')$일 때이다.

$\tau \in S_n$과 $b \in B$에 대하여 $j \le n$이면 $s_b(\tau(j))$, $j = n + 1$이면 $b$를 값으로 갖는 함수 $G(\tau, b) : B \to B$를 생각하자. $s_b \circ \tau$는 $\{1, \dots, n\}$에서 $B - \{b\}$로의 전단사이므로 $G(\tau, b) \in S_{n+1}$이다. 함수 $G : S_n \times B \to S_{n+1}$은 전단사이다. 실제로 $\sigma \in S_{n+1}$이 주어지면 $G(\tau, b) = \sigma$인 것은 정확히 $b = \sigma(n + 1)$이고 모든 $j \le n$에서 $\tau(j) = s_b^{-1}(\sigma(j))$일 때이며, $\sigma$를 $\{1, \dots, n\}$으로 제한한 것은 $B - \{\sigma(n + 1)\}$로의 전단사이므로 이렇게 정한 $\tau$는 $S_n$의 원소이다.

$\sigma = G(\tau, b)$라 하자. $k \le n$이고 $j < k$이면 $\sigma(j) > \sigma(k)$인 것은 정확히 $\tau(j) > \tau(k)$일 때이므로 $c_k(\sigma) = c_k(\tau)$이다. (i)을 $S_{n+1}$에 쓰면 $c_{n+1}(\sigma) = n + 1 - b$이다. [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (4)의 (ii)의 전단사를
$$
\begin{aligned}
\Psi : {}&\operatorname{Seq}(A_1, \dots, A_n) \times A_{n+1} \\
&\to \operatorname{Seq}(A_1, \dots, A_{n+1})
\end{aligned}
$$
라 하면, 곧 열 끝에 수 하나를 덧붙이는 함수라 하면
$$
\begin{aligned}
&T_{n+1}(G(\tau, b)) \\
&\quad = \Psi\bigl(T_n(\tau),\ n + 1 - b\bigr)
\end{aligned}
$$
이다. $b$에 $n + 1 - b$를 짝짓는 함수 $B \to A_{n+1}$은 전단사이고 $T_n$도 전단사이므로, $(\tau, b)$에 $(T_n(\tau), n + 1 - b)$를 짝짓는 함수 $S_n \times B \to \operatorname{Seq}(A_1, \dots, A_n) \times A_{n+1}$은 전단사이다. 이것과 $\Psi$의 합성이 $T_{n+1} \circ G$이므로 [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 (3)에 의해 $T_{n+1} \circ G$는 전단사이고, $T_{n+1} = (T_{n+1} \circ G) \circ G^{-1}$도 전단사이다.

**2의 증명.** 균등 확률공간의 확률을 $P$로 쓴다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)에 의해 $|S_n| = n!$이다. $k = 1, \dots, n$마다 $A_k$ 위의 균등 확률공간을 $(A_k, \mu_k)$라 하자. $A_k$의 원소는 $k$개이므로 $\mu_k(a) = 1/k$이다. $(A_1, \mu_1), \dots, (A_n, \mu_n)$의 [[product-probability-space|곱 확률공간]]의 확률 질량 함수를 $m^{\times}$라 하면, 모든 $a \in \operatorname{Seq}(A_1, \dots, A_n)$에서 $m^{\times}(a)$는 $k$번째 항이 $1/k$인 길이 $n$인 열의 곱이다. 이 곱은 $1/n!$이다. $n = 1$이면 둘 다 $1$이고, 길이 $n$에서 맞으면 [[finite-product-of-reals|실수의 유한 곱]]의 (1)과 [[factorial|계승]]의 (1)에 의해 길이 $n + 1$인 열의 곱은 $(1/n!)(1/(n + 1)) = 1/(n + 1)!$이다.

$c_1, \dots, c_n$의 결합 함수 $\vec{c}$는 $\sigma$에 그 역전표를 짝짓는 함수이다. $a \in \operatorname{Seq}(A_1, \dots, A_n)$이면 (1)의 (ii)에 의해 역전표가 $a$인 순열은 정확히 하나이므로, [[uniform-distribution|균등 분포]]의 (2)에 의해 $P(\vec{c} = a) = 1/n! = m^{\times}(a)$이다. 곧 $\vec{c}$는 곱 확률공간을 따른다. [[independent-random-variables|독립인 확률변수]]의 (6)의 (ii)에 의해 $c_1, \dots, c_n$은 서로 독립이고 $c_k$는 $(A_k, \mu_k)$를 따른다.

**3의 증명.** 역전 전체의 집합 $R$은 $\{1, \dots, n\} \times \{1, \dots, n\}$의 부분집합이다. $1 \le k \le n$이면 $(j, k) \in R$인 $j$ 전체의 집합은 $\{j : 1 \le j < k,\ \sigma(j) > \sigma(k)\}$이고 원소의 개수는 $c_k(\sigma)$이다. [[double-counting|두 가지로 세기]]의 (2)에 의해 $|R| = \sum_{k \in \{1, \dots, n\}} c_k(\sigma)$이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (i)에 의해 이것은 $\sum_{k=1}^{n} c_k(\sigma)$이다.

**4의 증명.** (i) $c_k(\sigma) = 0$인 것은 정확히 $1 \le j < k$이고 $\sigma(j) > \sigma(k)$인 $j$가 없을 때이다. $j \ne k$이면 $\sigma(j) \ne \sigma(k)$이므로, 이것은 정확히 $1 \le j < k$인 모든 $j$에서 $\sigma(j) < \sigma(k)$일 때이다. $k = 1$이면 그런 $j$가 없으므로 $c_1(\sigma) = 0$이고 $1$은 기록이다.

(ii) (i)에 의해 $k$가 $\sigma$의 기록이면 $\chi_{E_k}(\sigma) = 1$이고 아니면 $0$이다. $\{1, \dots, n\}$을 기록인 것과 아닌 것으로 나누어 더하면([[sum-over-a-finite-set|유한집합 위의 합]]의 (6)과 (4)의 (iv)) 합은 기록의 개수이다.

(iii) $t = 0$이면 $1$, $t \ne 0$이면 $0$을 값으로 갖는 함수 $h : \mathbb{R} \to \mathbb{R}$에 대하여 $\chi_{E_k} = h(c_k)$이다. (2)와 독립인 확률변수의 (4)의 (ii)에 의해 $\chi_{E_1}, \dots, \chi_{E_n}$은 서로 독립이고, $0 \in A_k$이므로 $P(E_k) = P(c_k = 0) = 1/k$이다.
:::

## 예시와 반례

:::example[n = 3 인 순열 여섯 개의 역전표]
순열을 값의 열 $\sigma(1)\,\sigma(2)\,\sigma(3)$으로 적습니다.

| $\sigma$ | 역전표 | 역전의 수 | 기록 |
|---|---|---|---|
| $1\,2\,3$ | $(0, 0, 0)$ | $0$ | $1, 2, 3$ |
| $1\,3\,2$ | $(0, 0, 1)$ | $1$ | $1, 2$ |
| $2\,1\,3$ | $(0, 1, 0)$ | $1$ | $1, 3$ |
| $2\,3\,1$ | $(0, 0, 2)$ | $2$ | $1, 2$ |
| $3\,1\,2$ | $(0, 1, 1)$ | $2$ | $1$ |
| $3\,2\,1$ | $(0, 1, 2)$ | $3$ | $1$ |

둘째 자리의 $0$, $1$과 셋째 자리의 $0$, $1$, $2$로 만들 수 있는 여섯 쌍이 한 번씩 나옵니다.
:::

:::example[역전표 (0, 0, 2, 1, 3) 에서 순열을 되찾기]
뒤에서부터 정합니다. (1)의 (i)에 의해 $\sigma(5) = 5 - 3 = 2$입니다. 남은 값 $1, 3, 4, 5$ 가운데 $\sigma(4)$보다 큰 것이 $1$개이므로 $\sigma(4) = 4$입니다. 남은 값 $1, 3, 5$ 가운데 $\sigma(3)$보다 큰 것이 $2$개이므로 $\sigma(3) = 1$입니다. 남은 $3, 5$ 가운데 $\sigma(2)$보다 큰 것이 없으므로 $\sigma(2) = 5$이고 $\sigma(1) = 3$입니다. 순열은 $3\,5\,1\,4\,2$이고 역전의 수는 $0 + 0 + 2 + 1 + 3 = 6$입니다.
:::

:::counterexample[균등하지 않은 순열에서는 c_2 와 c_3 이 독립이 아닐 수 있다]
(2)는 $S_n$ 위의 균등 확률공간에서의 진술입니다. $n = 3$이고 순열 $1\,2\,3$과 $3\,2\,1$에 확률 $1/2$씩, 나머지 넷에 확률 $0$을 주면 역전표는 $(0, 0, 0)$이거나 $(0, 1, 2)$입니다. 그러면 $P(c_2 = 0, c_3 = 0) = 1/2$인데 $P(c_2 = 0)P(c_3 = 0) = 1/4$이므로 $c_2$와 $c_3$은 독립이 아닙니다.
:::

:::counterexample[n ≥ 2 일 때 값 σ(1) 과 σ(2) 는 독립이 아니다]
균등 확률공간에서 $P(\sigma(1) = 1) = P(\sigma(2) = 1) = 1/n$입니다. 한 점의 상을 정한 순열이 $(n - 1)!$개이기 때문입니다. 그런데 $\sigma$는 단사이므로 $P(\sigma(1) = 1, \sigma(2) = 1) = 0$이고, 이것은 $1/n^2$이 아닙니다. 서로 독립인 것은 값들이 아니라 역전표의 자리들입니다.
:::

## 확인 질문

:::check[기록의 수의 기댓값은 얼마인가?]
(4)와 [[linearity-of-expectation|기댓값의 선형성]]의 (5), [[expectation|기댓값]]의 (4)에 의해 $\sum_{k=1}^{n} P(E_k) = 1 + 1/2 + \cdots + 1/n$입니다. $n = 3$이면 $11/6$이고, 위의 표에서 기록의 개수를 모두 더한 $3 + 2 + 2 + 2 + 1 + 1 = 11$을 $6$으로 나눈 것과 같습니다.
:::

:::check[역전의 수가 가장 큰 순열은 몇 개이고 그때 역전의 수는 얼마인가?]
$c_k(\sigma) \le k - 1$이므로 $\operatorname{inv}(\sigma) \le 0 + 1 + \cdots + (n - 1) = n(n - 1)/2$이고, 등호는 모든 $k$에서 $c_k(\sigma) = k - 1$일 때입니다. (1)의 (ii)에 의해 그런 순열은 정확히 하나이고, 그것은 $\sigma(k) = n + 1 - k$인 순열입니다.
:::
