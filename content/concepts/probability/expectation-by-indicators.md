---
title: 지시확률변수로 구하는 기댓값
title_en: Expected Values via Indicator Random Variables
aliases: [고정점의 개수의 기댓값, 생일이 같은 쌍의 수의 기댓값, method of indicators, expected number of fixed points]
kind: proposition
field: probability
msc: ["60A05", "05A05"]
level: undergrad
summary: 유한 개의 사건 가운데 일어나는 사건의 개수의 기댓값은 그 사건들의 확률의 합이다. 이것으로 무작위 치환의 고정점의 개수의 기댓값이 1 이고, k 명의 생일을 N 개의 날에서 균등하게 고를 때 생일이 같은 쌍의 수의 기댓값이 C(k, 2)/N 임을 계산한다.
requires: [set, set-operations, function, adding-or-removing-an-element, real-number-arithmetic, prime-power-divisors, finite-set, number-of-elements-is-unique, extended-nonnegative-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, binomial-coefficient, number-of-subsets-of-given-size, number-of-functions, number-of-injections, symmetric-group, derangement, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, expectation, linearity-of-expectation]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 6.1절 Expected Value of Discrete Random Variables, Example 6.8 (p.232), Example 6.11 (p.234–235), 연습문제 14 (p.248–249), 25 (p.250); 6.2절 Variance of Discrete Random Variables, 연습문제 15 (p.265); 3.1절 Permutations, Example 3.3 (p.77–78), 소절 Historical Remarks 의 frustration solitaire 문단 (p.86); 3.2절 Combinations, Example 3.12 와 Table 3.9 (p.105–106)
    checked: original
    note: "출처 Example 6.8(p.232)은 무작위 치환의 고정점의 개수 F 를 i 가 고정되면 1 인 X_i 의 합으로 쓰고 Theorem 6.2 로 E(F) = 1 을 얻는다. 'E(X_i) = 1/n 은 쉽게 알 수 있다(it is easy to see)'고만 적는데, (2)는 그 확률을 derangement (1)의 (i)로 센다. 출처 3.2절 Example 3.12(p.105)는 포함배제로 고정점이 없을 확률을 구하는 가운데 i 번째 원소가 고정되는 사건의 확률을 P(A_i) = (n − 1)!/n! = 1/n 으로 세는데, (2)의 셈과 같은 발상이다. 출처는 그 앞에서 {a, b, c} 의 여섯 치환의 고정점의 수를 Table 6.3 으로 늘어놓고 평균 1 을 직접 계산한다. 같은 대상을 출처 연습문제 14(p.248–249, 모자 문제의 X_j 의 E(X_j) 와 E(X_j X_k))와 6.2절 연습문제 15(p.265, 모자를 돌려받는 사람 수 S_n 의 E(S_n²) = 2, V(S_n) = 1)가 다룬다. Example 6.11(p.234–235)은 눈 기록이 세워지는 해의 수를 해마다의 지시확률변수의 합으로 써 그 기댓값을 1 + 1/2 + ⋯ + 1/n 으로 얻는 같은 방법의 예이고, 연습문제 25(p.250)는 정보 없이 짐작할 때 맞힌 카드 수의 기댓값 10 을 '쉽게 계산된다'고 적는다. 출처 3.1절의 frustration solitaire 문단(p.86)은 카드를 1 부터 13 까지 세며 넘길 때 맞는 경우의 수의 기댓값이 4 라는 vos Savant 의 말을 옮긴다. (3)의 표본공간(k 명의 생일을 N 개의 날에서 고르는 함수 전체 위의 균등 확률공간)은 출처 Example 3.3(p.77–78)의 생일 문제와 같다. (1)의 진술과 증명(셈을 지시함수의 합으로 쓰고 합의 차례를 바꾸기)은 이 사이트가 썼다. 예시 '원소가 넷인 집합의 치환의 고정점'은 출처 Example 6.8 의 Table 6.3 을 n = 4 로 늘린 것과 같은 종류다. 그 예시의 고정점이 없는 치환 9개(확률 9/24 = .375)는 출처 Example 3.12 의 Table 3.9(p.106)의 n = 4 인 값이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(수치 161/36·253/365 재계산, 초기하분포의 두 원소 확률 (5)(iii)을 6단원을 위해 진술에 더함). 독립 검토 없음."
added: 2026-12-03
---

:::statement
기댓값, 기댓값이 있다는 것, 지시확률변수 $\chi_E$는 [[expectation|기댓값]]의 것이고, 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이다. 유한집합 위의 합 $\sum_{i \in I}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, 원소의 개수 $|I|$는 [[number-of-elements-is-unique]]의 것이며 실수로도 본다. 집합 $Y$의 치환 전체의 집합 $S_Y$는 [[symmetric-group|대칭군]]의 것이고 고정점은 [[derangement|교란순열]]의 것이다. 함수 전체의 집합 $B^A$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, $\mathscr{P}_2(A)$와 정수 구간 $\{1, \dots, k\}$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이며, 이항계수 $C(k, 2)$는 [[binomial-coefficient|이항계수]]의 것이고 실수로 본다.

다음이 성립한다.

1. (일어나는 사건의 개수) $(\Omega, m)$이 이산 확률공간이고 $P$, $\mathbb{E}$가 그 확률과 기댓값이라 하자. $I$가 유한집합이고 $i \in I$마다 사건 $A_i$가 정해져 있다고 하자. $\omega \in \Omega$에서의 값이 $|\{i \in I : \omega \in A_i\}|$인 확률변수를 $X$라 하면, 모든 $\omega$에서 $X(\omega) = \sum_{i \in I} \chi_{A_i}(\omega)$이고, $X$는 $0$ 이상이며 기댓값이 있고
   $$
   \mathbb{E}(X) = \sum_{i \in I} P(A_i)
   $$
   이다.
2. (무작위 치환의 고정점) $n$이 자연수이고 $Y$가 원소를 $n$개 갖는 집합이라 하자. $S_Y$ 위의 균등 확률공간에서, $y \in Y$마다 $y$가 고정점인 치환 전체의 사건 $\{\sigma \in S_Y : \sigma(y) = y\}$의 확률은 $1/n$이다. $\sigma$에서의 값이 $\sigma$의 고정점의 개수인 확률변수를 $X$라 하면 $X$의 기댓값이 있고 $\mathbb{E}(X) = 1$이다.
3. (값이 같은 쌍) $N$이 자연수, $k$가 $0$ 이상인 정수이고 $A = \{1, \dots, k\}$, $B$가 원소를 $N$개 갖는 집합이라 하자. $B^A$ 위의 균등 확률공간에서, $i$, $j$가 $A$의 서로 다른 원소이면 사건 $\{\omega \in B^A : \omega(i) = \omega(j)\}$의 확률은 $1/N$이다. $\omega$에서의 값이 "$T$의 모든 원소 $i$, $j$에서 $\omega(i) = \omega(j)$"인 $T \in \mathscr{P}_2(A)$의 개수인 확률변수를 $Z$라 하면 $Z$의 기댓값이 있고
   $$
   \mathbb{E}(Z) = \frac{C(k, 2)}{N}
   $$
   이다.
:::

:::english
Expected values, having an expected value, and indicator random variables $\chi_E$ are as in the entry on expected value, and uniform probability spaces as in the entry on the uniform distribution. The sum $\sum_{i \in I}$ over a finite set is as in the entry of that name, and the number of elements $|I|$ is also regarded as a real number. The set $S_Y$ of permutations of a set $Y$ is as in the entry on the symmetric group, and fixed points as in the entry on derangements. The set $B^A$ of all functions is as in the entry on the number of functions; $\mathscr{P}_2(A)$ and integer intervals $\{1, \dots, k\}$ are as in the entry on the number of subsets of a given size, and the binomial coefficient $C(k, 2)$ is as in the entry on binomial coefficients, regarded as a real number.

The following hold.

1. (Number of events that occur) Let $(\Omega, m)$ be a discrete probability space with probability $P$ and expected value $\mathbb{E}$. Let $I$ be a finite set and suppose an event $A_i$ is given for each $i \in I$. If $X$ is the random variable whose value at $\omega \in \Omega$ is $|\{i \in I : \omega \in A_i\}|$, then $X(\omega) = \sum_{i \in I} \chi_{A_i}(\omega)$ for all $\omega$, $X$ is nonnegative and has an expected value, and
   $$
   \mathbb{E}(X) = \sum_{i \in I} P(A_i).
   $$
2. (Fixed points of a random permutation) Let $n$ be a natural number and $Y$ a set with $n$ elements. In the uniform probability space on $S_Y$, for each $y \in Y$ the event $\{\sigma \in S_Y : \sigma(y) = y\}$ that $y$ is a fixed point has probability $1/n$. If $X$ is the random variable whose value at $\sigma$ is the number of fixed points of $\sigma$, then $X$ has an expected value and $\mathbb{E}(X) = 1$.
3. (Pairs with equal values) Let $N$ be a natural number, $k$ an integer $\ge 0$, $A = \{1, \dots, k\}$, and $B$ a set with $N$ elements. In the uniform probability space on $B^A$, if $i$ and $j$ are distinct elements of $A$, the event $\{\omega \in B^A : \omega(i) = \omega(j)\}$ has probability $1/N$. If $Z$ is the random variable whose value at $\omega$ is the number of $T \in \mathscr{P}_2(A)$ such that $\omega(i) = \omega(j)$ for all elements $i$, $j$ of $T$, then $Z$ has an expected value and
   $$
   \mathbb{E}(Z) = \frac{C(k, 2)}{N}.
   $$
:::

## 직관

"몇 개가 일어나는가"를 세는 확률변수는 사건마다 "일어나면 $1$, 아니면 $0$"인 지시확률변수를 더한 것입니다. 기댓값은 더하기를 지키고 지시확률변수의 기댓값은 그 사건의 확률이므로, 세는 확률변수의 기댓값은 확률들의 합입니다((1)). 사건들이 서로 얽혀 있어도(독립이 아니어도) 된다는 것이 이 방법의 힘입니다. 고정점의 개수나 같은 생일의 쌍의 수는 분포를 구하기가 번거롭지만, 사건 하나하나의 확률은 쉽게 셀 수 있습니다.

(2)에서 원소 $y$ 하나가 제자리에 있을 확률은 $1/n$이고 그런 원소가 $n$개이므로, 평균 고정점 수는 $n$에 관계없이 $1$입니다. (3)에서 두 사람의 생일이 같을 확률은 $1/N$이고 쌍이 $C(k, 2)$개이므로 평균 쌍의 수는 $C(k, 2)/N$입니다. 예를 들어 $k = 23$, $N = 365$이면 $253/365$로 $0.69$쯤입니다.

## 증명

:::proof
[[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (4)"처럼, [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "유한 합의 (4)"처럼, [[expectation|기댓값]]의 번호를 "기댓값의 (4)"처럼 쓴다. 모든 값이 실수인 유한집합 위의 합은 합의 (2)의 (i)과 그 항목의 정의에 의해 유한 합의 합과 같은 실수이다.

**1의 증명.** $\omega \in \Omega$를 고정하고 $I_\omega = \{i \in I : \omega \in A_i\}$라 하자. $i$에서의 값이 $\chi_{A_i}(\omega)$인 함수는 $I_\omega$에서 $1$이고 $I - I_\omega$에서 $0$이므로, 유한 합의 (5)의 (iii)의 등호의 경우와 (4)의 (iv)에 의해 $\sum_{i \in I} \chi_{A_i}(\omega) = \sum_{i \in I_\omega} 1 = |I_\omega| = X(\omega)$이다. 특히 $X(\omega) \ge 0$이다. $(\omega, i) \in \Omega \times I$에서 $w(\omega, i) = \chi_{A_i}(\omega)\,m(\omega)$로 두면 $w$의 값은 $0$ 이상인 실수이고, 합의 (4)의 상수배($c = m(\omega)$)에 의해 $\sum_{i \in I} w(\omega, i) = X(\omega)\,m(\omega)$이다. 기댓값의 정의와 합의 (9)(토넬리, $B = \Omega$, $C = I$)에 의해
$$
\begin{aligned}
\mathbb{E}(X) &= \sum_{\omega \in \Omega} \sum_{i \in I} w(\omega, i) \\
&= \sum_{i \in I} \sum_{\omega \in \Omega} \chi_{A_i}(\omega)\,m(\omega)
\end{aligned}
$$
이다. 안쪽 합은 $\mathbb{E}(\chi_{A_i})$이고 기댓값의 (4)와 (1)의 (i)에 의해 $P(A_i)$이다. $I$가 유한집합이고 $P(A_i)$가 모두 실수이므로 $\sum_{i \in I} P(A_i)$는 실수이고, 기댓값의 (1)의 (i)에 의해 $X$의 기댓값이 있으며 $\mathbb{E}(X) = \sum_{i \in I} P(A_i)$이다.

**2의 증명.** [[number-of-injections|단사의 개수와 순열의 수]]의 (8)에 의해 $S_Y$는 원소를 $P(n, n)$개 갖는 유한집합이고, 그 항목의 (3)에 의해 $P(n, n)$은 자연수이므로 $S_Y$ 위의 균등 확률공간이 있다. $y \in Y$마다 $A_y = \{\sigma \in S_Y : \sigma(y) = y\}$로 두면, 이것은 [[derangement|교란순열]]의 (1)의 (i)에서 $K = \{y\}$로 둔 $F_K$이고 $|K| = 1$이므로 원소를 $P(n - 1, n - 1)$개 갖는다. 단사의 개수의 (4)를 $n - 1$, $n - 1$에 쓰면 $P(n, n) = n \cdot P(n - 1, n - 1)$이다. [[uniform-distribution|균등 분포]]의 (2)에 의해
$$
P(A_y) = \frac{P(n - 1, n - 1)}{n \cdot P(n - 1, n - 1)} = \frac{1}{n}
$$
이다. $X(\sigma)$는 $\sigma(y) = y$인 $y$의 개수, 곧 $|\{y \in Y : \sigma \in A_y\}|$이므로 (1)에 의해 $X$의 기댓값이 있고, 유한 합의 (4)의 (iv)에 의해 $\mathbb{E}(X) = \sum_{y \in Y} 1/n = n \cdot (1/n) = 1$이다.

**3의 증명.** [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)에 의해 $A$는 원소를 $k$개 갖는다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $B^A$는 원소를 $N^k$개 갖는 유한집합이고 $N^k \ge 1$이므로 $B^A$ 위의 균등 확률공간이 있다.

$i \ne j$인 $A$의 원소 $i$, $j$를 고정하고 $E = \{\omega \in B^A : \omega(i) = \omega(j)\}$, $A' = A - \{j\}$라 하자. $A'$은 유한집합이고 $A = A' \cup \{j\}$, $A' \cap \{j\} = \emptyset$이므로 유한 합의 (5)의 (i)에 의해 $A'$은 원소를 $k - 1$개 갖는다. $j \notin A'$이므로 함수의 개수의 (2)에 의해 $\omega$에 $(\omega|_{A'}, \omega(j))$를 대응시키는 $\Phi : B^A \to B^{A'} \times B$는 전단사이다. $i \in A'$이고 $\omega|_{A'}(i) = \omega(i)$이므로, $\Phi$는 $E$를 $G = \{(g, b) \in B^{A'} \times B : b = g(i)\}$ 위로 전단사로 보낸다. 또 $g$에 $(g, g(i))$를 대응시키는 함수 $B^{A'} \to G$는 전단사이다(역은 첫째 자리를 꺼내는 것이다). 따라서 $E$와 $B^{A'}$ 사이에 전단사가 있고, 함수의 개수의 (3)에 의해 $|E| = N^{k-1}$이다. [[prime-power-divisors]]의 (1)의 (i)에 의해 $N^k = N^{k-1} \cdot N$이므로 균등 분포의 (2)에 의해 $P(E) = N^{k-1}/N^k = 1/N$이다.

$T \in \mathscr{P}_2(A)$마다 $A_T = \{\omega \in B^A : T\text{의 모든 원소 } i, j\text{에서 } \omega(i) = \omega(j)\}$로 두자. $T$는 원소를 $2$개 가지므로 $T = \{i, j\}$이고 $i \ne j$인 $i$, $j$가 있고([[finite-set]]의 원소를 $2$개 갖는다는 정의의 전단사 $\{1, 2\} \to T$의 두 값), $T$의 원소의 쌍은 $(i, i)$, $(i, j)$, $(j, i)$, $(j, j)$뿐이므로 $A_T$는 앞 문단의 $E$이고 $P(A_T) = 1/N$이다. $Z(\omega) = |\{T \in \mathscr{P}_2(A) : \omega \in A_T\}|$이므로 (1)에 의해 $Z$의 기댓값이 있고, 원소의 개수가 정해진 부분집합의 개수의 (1)에 의해 $|\mathscr{P}_2(A)| = C(k, 2)$이므로 유한 합의 (4)의 (iv)에 의해
$$
\mathbb{E}(Z) = \sum_{T \in \mathscr{P}_2(A)} \frac{1}{N} = \frac{C(k, 2)}{N}
$$
이다. $k \le 1$이면 $\mathscr{P}_2(A) = \emptyset$이고 양쪽이 모두 $0$이다.
:::

## 예시와 반례

:::example[원소가 넷인 집합의 치환의 고정점]
$Y = \{1, 2, 3, 4\}$이면 $S_Y$의 치환 $24$개 가운데 고정점이 $0$, $1$, $2$, $3$, $4$개인 것은 차례로 $9$, $8$, $6$, $0$, $1$개입니다. 고정점의 개수의 평균은
$$
\begin{aligned}
&\frac{0 \cdot 9 + 1 \cdot 8 + 2 \cdot 6 + 3 \cdot 0 + 4 \cdot 1}{24} \\
&\quad= \frac{24}{24} = 1
\end{aligned}
$$
로, (2)와 같습니다. 고정점이 정확히 셋인 치환은 없습니다. 세 원소가 제자리에 있으면 남은 하나도 제자리에 있어야 하기 때문입니다.
:::

:::counterexample[기댓값과 같은 값이 나올 확률이 1/3 인 예]
위 예시에서 고정점의 개수 $X$의 기댓값은 $1$이지만 $P(X = 1) = 8/24 = 1/3$이고, $P(X = 0) = 9/24$가 더 큽니다. 기댓값은 평균일 뿐이고, 이 예에서는 가장 자주 나오는 값과도 다르고 그 값이 나올 확률도 $1/2$보다 작습니다.
:::

## 확인 질문

:::check[$S_Y$ 위의 균등 확률공간에서 $Y$가 원소를 $10$개 가지면, 정해진 원소 $y$가 고정점일 확률은 얼마인가?]
$1/10$입니다. (2)에 의해 그 확률은 $1/n$이고 $n = 10$입니다. 고정점의 개수의 기댓값은 여전히 $1$입니다.
:::

:::check[동전을 세 번 던진 결과를 $\{0, 1\}^{\{1, 2, 3\}}$ 위의 균등 확률공간으로 볼 때, 같은 면이 나온 두 번의 쌍의 수의 기댓값은 얼마인가?]
$3/2$입니다. (3)에서 $k = 3$, $N = 2$이므로 $C(3, 2)/2 = 3/2$입니다. 직접 세면 여덟 결과 가운데 세 번이 모두 같은 두 결과에서는 쌍이 $3$개, 나머지 여섯 결과에서는 $1$개이므로 평균은 $(2 \cdot 3 + 6 \cdot 1)/8 = 3/2$입니다.
:::
