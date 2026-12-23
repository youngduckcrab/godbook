---
title: 어느 k명도 함께 이기는 사람이 있는 토너먼트
title_en: Tournaments in Which Every k Vertices Have a Common Winner
aliases: [슈테 성질, 공통의 승자, 모두를 이기는 꼭짓점, Schütte property, property S_k, common winner]
kind: theorem
field: combinatorics
msc: ["05C20", "05D40"]
level: undergrad
summary: "C(n, k)(1 − 1/2^k)^(n−k) < 1 이면, 원소가 k개인 부분집합마다 그 원소를 모두 이기는 원소가 있는 토너먼트가 있음을 기댓값으로 증명하고, k 마다 충분히 큰 모든 n 에서 이 부등식이 성립함을 보인다."
requires: [set, subset, set-operations, power-set, cartesian-product, function, number-of-elements-is-unique, disjoint-union-count, subset-of-finite-set, well-ordering-principle, mathematical-induction, binomial-coefficient, number-of-subsets-of-given-size, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-product-of-reals, limit-of-sequence, geometric-sequence-limit, sum-over-a-finite-set, properties-of-probability, mutually-independent-events, random-graph, first-moment-principle, tournament]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Exercises, source/s_ramsey_exercises.ptx:13–17"
    checked: original
    note: "같은 성질을 크기가 log n/10 인 모든 집합 S 에 대해 무작위 토너먼트가 높은 확률로 갖는다는 것을 연습문제로 낸다. 출처에는 풀이가 없다. 이 항목은 k 를 정해 두고 그런 토너먼트가 있다는 것만 진술하며, 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
토너먼트와 "이긴다"는 [[tournament|토너먼트와 레데이 정리]]의 것이고, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이며, 거듭제곱은 [[power-of-a-real-number]]의 것이다. $k$는 자연수이다.

1. $n$이 $n \ge k$인 정수이고
   $$
   C(n, k) \Bigl(1 - \frac{1}{2^k}\Bigr)^{n - k} < 1
   $$
   이라 하자. 그러면 $V = \{1, \dots, n\}$ 위의 토너먼트 가운데 다음 성질을 갖는 것이 있다: 원소가 $k$개인 모든 $S \subseteq V$에 대하여, $S$의 모든 원소를 이기는 $x \in V - S$가 있다.
2. 이 성질을 갖는 토너먼트에서는, 원소가 $k$개 이하인 모든 $S \subseteq V$에 대하여 $S$의 모든 원소를 이기는 $x \in V - S$가 있다.
3. 자연수 $N \ge k$가 있어 $n \ge N$인 모든 정수 $n$에서 (1)의 부등식이 성립한다. 따라서 모든 자연수 $k$에 대하여 (1)의 성질을 갖는 토너먼트가 있다.
:::

:::english
Tournaments and "beats" are as in the entry on tournaments and Rédei's theorem, the binomial coefficient $C(n, k)$ as in its entry, and powers as in the entry on powers of a real number. Let $k$ be a natural number.

1. Let $n$ be an integer with $n \ge k$ and
   $$
   C(n, k) \Bigl(1 - \frac{1}{2^k}\Bigr)^{n - k} < 1.
   $$
   Then there is a tournament on $V = \{1, \dots, n\}$ with the following property: for every $S \subseteq V$ with $k$ elements there is $x \in V - S$ that beats every element of $S$.
2. In a tournament with this property, for every $S \subseteq V$ with at most $k$ elements there is $x \in V - S$ that beats every element of $S$.
3. There is a natural number $N \ge k$ such that the inequality of (1) holds for every integer $n \ge N$. Hence for every natural number $k$ there is a tournament with the property of (1).
:::

## 직관

대회가 끝난 뒤 상을 줄 $k$명을 고르려 합니다. 고른 $k$명을 혼자서 모두 이긴 다른 선수가 있으면 불평이 나올 것입니다. 정리는 선수가 충분히 많으면, $k$명을 어떻게 골라도 그런 불평이 나오는 대회 결과가 있다고 말합니다.

$k = 1$이면 모두를 이긴 사람이 없는 결과를 찾는 일이고, 세 사람이 돌아가며 이기면 됩니다. $k = 2$만 되어도 손으로 만들기가 쉽지 않습니다. 확률로는 간단합니다. $S$에 든 $k$명을 정하면, 밖의 한 사람이 $k$명을 모두 이길 확률은 $1/2^k$입니다. 작은 수이지만 밖의 사람이 $n - k$명이나 되므로 아무도 해내지 못할 확률 $(1 - 1/2^k)^{n-k}$은 $n$이 커지면 $0$에 가까워집니다. $S$의 개수 $C(n, k)$도 커지지만 이쪽은 다항식의 빠르기여서 등비수열에 집니다. 그것이 (3)입니다.

이 정리도 그런 결과가 있다고 말할 뿐 보여 주지는 않습니다.

## 증명

:::idea
승부를 공정한 동전으로 정하고, "$S$의 원소를 모두 이기는 사람이 밖에 없다"는 사건을 $S$마다 생각한다. 밖의 사람이 다르면 보는 승부가 겹치지 않으므로 독립이고, 확률은 $(1 - 1/2^k)^{n-k}$이다. 이 확률의 합이 $1$보다 작다. (3)은 $n$을 하나 늘릴 때마다 왼쪽이 $1$보다 작은 정해진 비 이하로 줄어드는 것을 보인다.
:::

:::hint
$x \notin S$일 때 "$x$가 $S$를 모두 이긴다"는 사건을 정하는 쌍은 $\{x, y\}$ ($y \in S$)입니다. $x$와 $x'$이 다르면 이 쌍들이 겹칠 수 있나요?
:::

:::hint
(3)에서 $a_n$을 (1)의 왼쪽이라 하고 $a_{n+1}/a_n$을 이항계수의 흡수 등식으로 계산해 보세요.
:::

:::proof
$c = 1 - 1/2^k$으로 두자. $k \ge 1$이므로 $1/2 \le c < 1$이다.

**(1)의 증명.** 꼭짓점이 $n$개이고 변의 확률이 $1/2$인 [[random-graph|무작위 그래프]]의 확률공간과, $E$를 토너먼트 $D_E$로 보내는 [[tournament|토너먼트와 레데이 정리]]의 (2)의 대응을 쓴다. $S \in \mathscr{P}_k(V)$와 $x \in V - S$에 대하여, $x$가 $D_E$에서 $S$의 모든 원소를 이긴다는 사건을 $W_{S,x}$라 하자. $Q = \{(x, y) : y \in S\}$로 두면 $W_{S,x} = \{E : Q \subseteq D_E\}$이고, $x \notin S$이므로 $Q$는 토너먼트와 레데이 정리의 (2)의 조건을 만족하며 원소를 $k$개 갖는다. 따라서 $P(W_{S,x}) = 1/2^k$이다.

$A_S$를 $S$의 모든 원소를 이기는 $x \in V - S$가 없다는 사건이라 하자. 곧 $A_S$는 $x \in V - S$에 대한 $\Omega - W_{S,x}$ 전체의 교집합이다. $P(A_S) = c^{n - k}$임을 보이자. $n = k$이면 $V - S = \emptyset$이므로 $A_S = \Omega$이고 양쪽이 $1$이다. $n > k$이면, $x \in V - S$마다 $B_x = \{\{x, y\} : y \in S\}$로 두자. $D_E$의 정의에 의해 $\Omega - W_{S,x}$는 $B_x$로 정해지는 사건이다. $x$와 $x'$이 $V - S$의 서로 다른 원소이면 $B_x \cap B_{x'} = \emptyset$이다. $\{x, y\} = \{x', y'\}$이고 $y, y' \in S$이면 $x \ne x'$이므로 $x = y'$인데, $x \notin S$이고 $y' \in S$이기 때문이다. $V - S$의 원소 $n - k$개를 늘어놓고 무작위 그래프의 (4)의 (ii)를 쓰면 사건 $\Omega - W_{S,x}$들은 서로 독립이다. 각각의 확률은 $c$이므로 [[mutually-independent-events|여러 사건의 독립]]의 (4)와 [[finite-product-of-reals|실수의 유한 곱]]의 (4)에 의해 $P(A_S) = c^{n-k}$이다.

$|\mathscr{P}_k(V)| = C(n, k)$이므로 $\sum_{S \in \mathscr{P}_k(V)} P(A_S) = C(n, k)\,c^{n-k} < 1$이다. [[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (3)에 의해 어느 $A_S$에도 들지 않는 $E$가 있고, $D_E$가 구하는 토너먼트이다.

**(2)의 증명.** $n \ge k$이므로 $|S| \le k$인 $S$에 대하여 $S \subseteq S' \subseteq V$이고 $|S'| = k$인 $S'$이 있다([[number-of-subsets-of-given-size|부분집합의 개수]]의 (1)에 의해 $V - S$에는 원소가 $k - |S|$개인 부분집합이 있고, 그것을 $S$에 더한다). $S'$의 모든 원소를 이기는 $x \in V - S'$은 $V - S$의 원소이고 $S$의 모든 원소를 이긴다.

**(3)의 증명.** $M = 2^k$, $a_n = C(n, k)\,c^{n - k}$ ($n \ge k$)으로 두자. $c = (M - 1)/M$이다. [[binomial-coefficient|이항계수]]의 (3)과 (4)에 의해
$$
\begin{aligned}
&(n + 1 - k)\,C(n + 1, k) \\
&\quad = (n + 1)\,C(n, k)
\end{aligned}
$$
이다($C(n + 1, k) = C(n + 1, n + 1 - k)$에 흡수 등식을 쓰면 $(n + 1 - k)\,C(n + 1, n + 1 - k) = (n + 1)\,C(n, n - k)$이다). 따라서
$$
a_{n + 1} = \frac{n + 1}{n + 1 - k} \cdot c \cdot a_n
$$
이다. $N_0 = 2kM$이라 하자. $n \ge N_0$이면 $n + 1 - k \ge 2kM - k = k(2M - 1) > 0$이므로
$$
\begin{aligned}
\frac{n + 1}{n + 1 - k} &= 1 + \frac{k}{n + 1 - k} \\
&\le 1 + \frac{1}{2M - 1} \\
&= \frac{2M}{2M - 1}
\end{aligned}
$$
이고
$$
\begin{aligned}
a_{n + 1} &\le \frac{2M}{2M - 1} \cdot \frac{M - 1}{M} \cdot a_n \\
&= r\,a_n, \qquad r = \frac{2M - 2}{2M - 1}
\end{aligned}
$$
이다. $M \ge 2$이므로 $0 < r < 1$이다. 귀납법에 의해 모든 자연수 $j$에서 $0 \le a_{N_0 + j} \le r^j a_{N_0}$이다. [[geometric-sequence-limit|등비수열의 극한]]의 1에 의해 $r^j$은 $0$으로 수렴하고 $a_{N_0} > 0$이므로, $j \ge J$인 모든 $j$에서 $r^j < 1/a_{N_0}$인 자연수 $J$가 있다. $N = N_0 + J$로 두면 $n \ge N$인 모든 $n$에서 $a_n < 1$이다.
:::

## 예시와 반례

:::example[부등식이 처음 성립하는 n]
$k = 1$이면 (1)의 왼쪽은 $n/2^{n-1}$이고 $n = 3$에서 $3/4$이 되어 처음으로 $1$보다 작습니다. 계산해 보면 $k = 2$에서는 $n = 21$, $k = 3$에서는 $n = 91$이 처음입니다. 성질을 갖는 토너먼트가 이보다 작은 $n$에서도 있을 수 있습니다. 다음 예가 그렇습니다.
:::

:::example[원소가 일곱인 토너먼트]
$V = \{0, 1, \dots, 6\}$에서 $y - x$를 $7$로 나눈 나머지가 $1$, $2$, $4$ 가운데 하나일 때 $x$가 $y$를 이긴다고 합시다. $1, 2, 4$의 음수를 $7$로 나눈 나머지는 $6, 5, 3$이므로, 서로 다른 두 원소에서 정확히 한쪽이 이깁니다. 이 토너먼트는 $k = 2$의 성질을 갖습니다. $1$과 $2$를 모두 이기는 것은 $0$이고, $1$과 $4$는 $0$이, $2$와 $4$도 $0$이 이깁니다. 나머지 쌍을 봅시다. 두 원소의 차를 $7$로 나눈 나머지 $1, 2, 3$은 차례로 $\{1, 2\}$, $\{2, 4\}$, $\{1, 4\}$의 차이므로, 모든 쌍은 이 셋 가운데 하나에 같은 수를 더한 것이고 이기는 원소도 $0$에 그 수를 더한 것입니다($7$로 나눈 나머지로 봅니다).
:::

:::counterexample[원소가 셋인 돌아가며 이기는 토너먼트]
$\{(1, 2), (2, 3), (3, 1)\}$은 $k = 1$의 성질을 갖지만 $k = 2$의 성질은 갖지 않습니다. $\{1, 2\}$의 밖에는 $3$뿐이고 $3$은 $2$에게 집니다. (2)는 $k$를 줄이는 쪽으로만 성립합니다.
:::

## 확인 질문

:::check[이기는 사람이 S 안에 있을 수 있는가]
$S$의 모든 원소를 이기는 $x$가 $S$의 원소일 수 있나요?

---

없습니다. $x \in S$이면 $x$가 $x$ 자신을 이겨야 하는데 토너먼트에서는 $(x, x) \notin D$입니다. 진술에서 $x \in V - S$라고 적은 것은 이 사실을 드러낸 것입니다.
:::

:::check[n 이 k 와 같을 때]
$n = k$이면 (1)의 부등식이 성립하나요?

---

성립하지 않습니다. 왼쪽이 $C(k, k) \cdot c^0 = 1$입니다. 실제로 $S = V$이면 밖에 아무도 없으므로 성질도 성립하지 않습니다.
:::
