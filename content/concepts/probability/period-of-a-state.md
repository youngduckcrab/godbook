---
title: 상태의 주기
title_en: The Period of a State
aliases: [연쇄의 주기, 주기적인 연쇄, 비주기 연쇄, 비주기적 연쇄, 순환 조각, 덧셈에 닫힌 자연수의 집합, period of a state, aperiodic chain, periodic chain, cyclic classes, numerical semigroup]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: "떠난 상태로 돌아올 수 있는 시각들을 모두 나누는 가장 큰 자연수를 그 상태의 주기라 한다. 서로 오가는 상태는 주기가 같고, 주기의 충분히 큰 배수인 시각에는 언제나 돌아올 수 있다. 기약 연쇄의 상태는 주기만큼의 조각으로 나뉘어 연쇄가 조각을 차례로 돈다."
requires: [markov-chain-on-countable-states, communicating-classes, examples-of-countable-markov-chains, ergodic-and-regular-chains, stochastic-matrix, power-of-linear-map, weighted-network, path-space-of-a-network, divisibility, division-theorem, well-ordering-principle, maximum-of-finite-set, mathematical-induction]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "4.2절, Definition 4.2.9, Example 4.2.10 (p.56); 4.3절 Classification of chains, Theorem 4.3.2 (p.56)"
    checked: original
    note: "출처는 d(i) = gcd{n : p_n(i, i) > 0} 으로 정하고 1 이면 aperiodic 이라 한다. Example 4.2.10 은 '한 방향으로 도는 세 상태'의 연쇄이다. Theorem 4.3.2 의 셋째 줄이 (2)인데 출처의 증명은 첫째 줄만 다룬다."
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/06-Classification.Rmd:129–132 (주기의 정의), source/06-Classification.Rmd:696–719 (주기가 류의 성질이라는 연습문제와 풀이), source/06-Classification.Rmd:856–859 (걷기의 주기), source/06-Classification.Rmd:891–892 (Deterministically monotone Markov chain 의 주기)"
    checked: original
    note: "출처는 돌아올 수 있는 시각의 집합을 return set R(i) 라 하고, 그것이 공집합이면 d(i) = 1 로 정한다. 이 항목은 그 경우에 주기를 정하지 않는다. (2)의 증명은 출처의 풀이와 같은 길이다. 예시 '회로망 위의 걷기'에 나오는 정수 위의 걷기의 주기 2 는 셋째 자리에 있고, 반례 '주기가 정해지지 않는 상태'의 연쇄는 넷째 자리의 연쇄와 같은 대상이다."
  - ref: berglund-processus-aleatoires
    loc: "2.3절, Définition 2.3.5, Remarque 2.3.6 (p.41); 2.5절 Convergence vers la distribution stationnaire, Théorème 2.5.1 의 증명의 둘째와 셋째 항 (p.45)"
    checked: original
    note: "출처는 주기 1 인 상태에서 어떤 때부터 모든 시각에 돌아올 수 있다는 것을, 서로소인 두 시각이 있는 경우에 베주의 정리로 자세히 쓰고 나머지 경우는 쉽게 맞출 수 있다고 적는다. (1)은 원소들의 차 가운데 가장 작은 양수를 써서 두 경우를 나누지 않는다. (3)의 (iii)은 출처의 셋째 항이다. Définition 2.3.5 가 주기의 정의이고, 그 뒤에서 주기가 류마다 같다는 것을 증명 없이 적는다. Remarque 2.3.6 은 어떤 n 에서 n단계 전이확률이 모두 양수인 연쇄의 주기가 1 이라는 것이다."
  - ref: afp-markov-chains-and-martingales
    loc: "Classifying_Markov_Chain_States.thy:9 (eventually_mult_Gcd), 1737 (period_eq), 1821 (eventually_periodic)"
    checked: original
    note: "형식 증명의 원본이다. 첫째 보조정리가 (1)의 (ii)에, 뒤의 둘이 (2)와 (3)의 (i)에 해당한다. 형식 증명을 옮기지 않았다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이함수 $p$와 $p_n$은 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]], $i \to j$, 류, 기약, 닫힌 집합은 [[communicating-classes|서로 오가는 상태의 류]], 나누어떨어짐 $d \mid n$은 [[divisibility|나누어떨어짐]]의 것이다. $S$는 공집합이 아닌 가산집합, $p$는 $S$ 위의 전이함수, $i, j \in S$이다. $\mathbb{N}$은 $1$ 이상인 정수의 집합이다.

**주기.** $R(i) = \{n \in \mathbb{N} : p_n(i, i) > 0\}$으로 쓴다. $R(i)$가 공집합이 아닐 때, $R(i)$의 모든 원소를 나누는 자연수 가운데 가장 큰 것을 $i$의 **주기**(period)라 하고 $d(i)$로 쓴다. 그런 자연수는 $R(i)$의 원소 하나보다 클 수 없고 $1$은 언제나 그런 수이므로 $d(i)$가 정해진다. $R(i) = \emptyset$이면 주기를 정하지 않는다.

다음이 성립한다.

1. (덧셈에 닫힌 자연수의 집합) $A$가 $\mathbb{N}$의 공집합이 아닌 부분집합이고 $a, b \in A$이면 언제나 $a + b \in A$라 하자. $A$의 모든 원소를 나누는 가장 큰 자연수를 $d$라 하자.
   - (i) $A$의 모든 원소를 나누는 자연수는 $d$를 나눈다.
   - (ii) 자연수 $m_0$이 있어, $m \ge m_0$인 모든 자연수 $m$에서 $md \in A$이다.
2. (류의 성질) $i$와 $j$가 서로 오가고 $i \ne j$이면 $R(i)$와 $R(j)$는 공집합이 아니고 $d(i) = d(j)$이다. $p$가 기약이면 모든 상태의 주기가 정해지고 같다. 이 수를 **연쇄의 주기**라 한다.
3. (돌아올 수 있는 시각)
   - (i) $R(i) \ne \emptyset$이면 $d(i) \nmid n$인 자연수 $n$에서 $p_n(i, i) = 0$이고, 충분히 큰 모든 자연수 $m$에서 $p_{m\,d(i)}(i, i) > 0$이다.
   - (ii) $p(i, i) > 0$이거나, 어떤 자연수 $n$에서 $n$과 $n + 1$이 모두 $R(i)$에 들면 $d(i) = 1$이다.
   - (iii) $p$가 주기 $1$인 기약 연쇄인 것은 정확히, 모든 $i, j \in S$에 대하여 $N$이 있어 $n \ge N$이면 $p_n(i, j) > 0$일 때이다.
4. (조각을 차례로 돈다) $p$가 주기 $d$인 기약 연쇄라 하자. $S$를 공집합이 아니고 쌍마다 서로소인 $D_0, D_1, \dots, D_{d-1}$로 나누어 다음이 성립하게 할 수 있다. 아래에서 $0 \le r, s \le d - 1$이다.
   - (i) $i \in D_r$, $j \in D_s$이고 $p_n(i, j) > 0$이면 $d \mid n - (s - r)$이다. 거꾸로 $i \in D_r$, $j \in D_s$이면, $d \mid n - (s - r)$인 충분히 큰 모든 $n$에서 $p_n(i, j) > 0$이다. 특히 한 걸음마다 $D_r$에서 $D_{r+1}$로($r = d - 1$이면 $D_0$으로) 옮긴다.
   - (ii) $p_d$를 $D_r \times D_r$로 제한한 것은 $D_r$ 위의 전이함수이고, 주기 $1$인 기약 연쇄이다.
5. (상태가 유한 개일 때) $S = \{1, \dots, N\}$이면, $p$가 주기 $1$인 기약 연쇄인 것은 정확히 $p$의 [[stochastic-matrix|전이행렬]]이 [[ergodic-and-regular-chains|정칙 연쇄]]의 것일 때이다.
:::

:::english
The transition function $p$ and $p_n$ are as in the entry on Markov chains on countably many states, $i \to j$, classes, irreducibility and closed sets as in the entry on communicating classes, and divisibility $d \mid n$ as in the entry on divisibility. $S$ is a nonempty countable set, $p$ is a transition function on $S$ and $i, j \in S$. $\mathbb{N}$ is the set of integers at least $1$.

**The period.** Write $R(i) = \{n \in \mathbb{N} : p_n(i, i) > 0\}$. If $R(i)$ is nonempty, the largest natural number dividing every element of $R(i)$ is called the **period** of $i$ and denoted by $d(i)$. Such a number cannot exceed any one element of $R(i)$, and $1$ is always such a number, so $d(i)$ is determined. If $R(i) = \emptyset$, no period is defined.

The following hold.

1. (Sets of natural numbers closed under addition) Let $A$ be a nonempty subset of $\mathbb{N}$ such that $a + b \in A$ whenever $a, b \in A$. Let $d$ be the largest natural number dividing every element of $A$.
   - (i) Every natural number dividing every element of $A$ divides $d$.
   - (ii) There is a natural number $m_0$ such that $md \in A$ for all natural numbers $m \ge m_0$.
2. (A class property) If $i$ and $j$ communicate and $i \ne j$, then $R(i)$ and $R(j)$ are nonempty and $d(i) = d(j)$. If $p$ is irreducible, all states have a period and the periods are equal. This number is called the **period of the chain**.
3. (Possible return times)
   - (i) If $R(i) \ne \emptyset$, then $p_n(i, i) = 0$ for natural numbers $n$ with $d(i) \nmid n$, and $p_{m\,d(i)}(i, i) > 0$ for all sufficiently large natural numbers $m$.
   - (ii) If $p(i, i) > 0$, or if $n$ and $n + 1$ both belong to $R(i)$ for some natural number $n$, then $d(i) = 1$.
   - (iii) $p$ is an irreducible chain of period $1$ if and only if for all $i, j \in S$ there is an $N$ such that $p_n(i, j) > 0$ for $n \ge N$.
4. (Going around the pieces) Let $p$ be an irreducible chain of period $d$. Then $S$ can be divided into nonempty pairwise disjoint sets $D_0, D_1, \dots, D_{d-1}$ so that the following hold. Here $0 \le r, s \le d - 1$.
   - (i) If $i \in D_r$, $j \in D_s$ and $p_n(i, j) > 0$, then $d \mid n - (s - r)$. Conversely, if $i \in D_r$ and $j \in D_s$, then $p_n(i, j) > 0$ for all sufficiently large $n$ with $d \mid n - (s - r)$. In particular each step leads from $D_r$ to $D_{r+1}$ (to $D_0$ if $r = d - 1$).
   - (ii) The restriction of $p_d$ to $D_r \times D_r$ is a transition function on $D_r$ and is an irreducible chain of period $1$.
5. (Finitely many states) If $S = \{1, \dots, N\}$, then $p$ is an irreducible chain of period $1$ if and only if the transition matrix of $p$ is that of a regular chain.
:::

## 직관

정수 위에서 한 칸씩 오른쪽이나 왼쪽으로 가는 걷기는 홀수 번 걸은 뒤에 제자리에 있을 수 없습니다. 짝수인 자리와 홀수인 자리를 번갈아 밟기 때문입니다. 주기는 연쇄가 이렇게 박자를 타는 정도를 잽니다. 이 걷기의 주기는 $2$이고, 짝수와 홀수가 (4)의 두 조각입니다.

박자가 있으면 오래 기다려도 박자가 사라지지 않습니다. 짝수 시각에는 짝수 자리에, 홀수 시각에는 홀수 자리에 있다는 것을 언제까지나 알 수 있기 때문입니다. 반대로 주기가 $1$이면 충분히 긴 시간 뒤에는 어느 시각에나 어느 상태에나 있을 수 있다는 것이 (3)의 (iii)입니다.

(1)은 자연수에 관한 사실입니다. $6$걸음과 $10$걸음과 $15$걸음에 돌아올 수 있다고 합시다. 이 셋을 모두 나누는 수는 $1$뿐이지만, 어느 둘도 서로소가 아닙니다. 그래도 이어 붙이면 $30$부터는 모든 시각에 돌아올 수 있습니다. 돌아오는 길은 이어 붙일 수 있으므로 돌아올 수 있는 시각의 집합은 덧셈에 닫혀 있고, 덧셈에 닫힌 집합은 멀리 가면 주기의 배수를 빠짐없이 담습니다.

## 증명

:::idea
(1)은 $A$의 두 원소의 차로 얻는 가장 작은 양의 정수가 $d$라는 데서 시작한다. $a - b = d$인 두 원소가 있으면, 큰 배수를 $a$와 $b$를 알맞은 횟수로 섞어 만든다. 나머지는 가는 길과 돌아오는 길을 이어 붙이는 셈이다.
:::

:::hint
(1)에서 $H = \{a - b : a, b \in A\}$는 덧셈과 뺄셈에 닫혀 있다. 가장 작은 양의 원소로 나머지 원소를 나누어 본다.
:::

:::hint
$b = d\beta$이고 $m = q\beta + r$, $0 \le r < \beta$이면 $md = qb + rd$이다. $rd = r(a - b)$를 넣어 본다.
:::

:::hint
(4)에서 상태 $o$를 하나 정하고, $o$에서 $j$로 가는 데 걸리는 걸음 수를 $d$로 나눈 나머지로 $j$를 나눈다.
:::

:::proof
**(1)** $H = \{a - b : a, b \in A\}$라 하자. $A$가 덧셈에 닫혀 있으므로 $(a - b) + (a' - b') = (a + a') - (b + b')$과 $(a - b) - (a' - b') = (a + b') - (b + a')$은 $H$의 원소이다. $a \in A$이면 $2a \in A$이므로 $a = 2a - a \in H$이다. 따라서 $H$에는 양의 원소가 있고, [[well-ordering-principle|정렬 원리]]에 의해 가장 작은 양의 원소 $h$가 있다. $H$는 덧셈과 뺄셈에 닫혀 있고 $0 = h - h$를 원소로 가지므로 $h$의 모든 정수배를 원소로 갖는다. $x \in H$를 [[division-theorem|나눗셈 정리]]로 $x = kh + t$, $0 \le t < h$로 쓰면 $t = x - kh \in H$이므로 $h$가 가장 작다는 데서 $t = 0$이다. 곧 $h$는 $H$의 모든 원소를, 특히 $A$의 모든 원소를 나눈다. 따라서 $h \le d$이다. 한편 $h = a - b$인 $a, b \in A$가 있으므로 $A$의 모든 원소를 나누는 자연수는 $h$를 나눈다. $d$도 그러하므로 $d \le h$이고, $d = h$이다. (i)이 증명되었다.

(ii) $d = a - b$인 $a, b \in A$를 잡고 $b = d\beta$라 하자. $\beta$는 자연수이다. $m_0 = \beta^2$이라 하고 $m \ge m_0$이라 하자. $m = q\beta + r$, $0 \le r < \beta$로 쓰면 $q\beta > m - \beta \ge \beta(\beta - 1)$이므로 $q \ge \beta > r$이다. 그러면
$$
\begin{aligned}
md &= qb + rd = qb + r(a - b) \\
&= (q - r)\,b + r\,a
\end{aligned}
$$
이다. $q - r \ge 1$이고 $r \ge 0$이므로 이것은 $A$의 원소를 유한 번(한 번 이상) 더한 것이고 $A$의 원소이다.

**(가)** 아래에서 $p_{m+n}(i, j) \ge p_m(i, k)\,p_n(k, j)$를 거듭 쓴다. [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 (2)에서 한 항만 남긴 것이다. 이에 의해 $m, n \in R(i)$이면 $m + n \in R(i)$이므로, $R(i)$가 공집합이 아니면 (1)을 $A = R(i)$, $d = d(i)$로 쓸 수 있다.

**(2)** $i \ne j$이므로 $p_m(i, j) > 0$, $p_n(j, i) > 0$인 $m, n \ge 1$이 있다. (가)에 의해 $m + n$은 $R(i)$와 $R(j)$에 모두 든다. $l \in R(j)$이면 $p_{m+l+n}(i, i) \ge p_m(i, j)\,p_l(j, j)\,p_n(j, i) > 0$이므로 $m + l + n \in R(i)$이다. $d(i)$는 $m + n$과 $m + n + l$을 나누므로 $l$을 나눈다. 곧 $d(i)$는 $R(j)$의 모든 원소를 나누므로 $d(i) \le d(j)$이다. $i$와 $j$를 바꾸면 $d(j) \le d(i)$이다. $p$가 기약이라 하자. 상태가 둘 이상이면 앞의 결과를 쓴다. $S = \{i\}$이면 $p(i, i) = 1$이므로 $1 \in R(i)$이고 $d(i) = 1$이다.

**(3)** (i) 앞부분은 $n \in R(i)$이면 $d(i) \mid n$이라는 것이고 뒷부분은 (1)의 (ii)이다. (ii) $1 \in R(i)$이면 $d(i) \mid 1$이다. $n, n + 1 \in R(i)$이면 $d(i)$는 차 $1$을 나눈다. (iii) $p$가 주기 $1$인 기약 연쇄라 하자. $p_l(i, j) > 0$인 $l \ge 0$과, $m \ge m_0$이면 $p_m(j, j) > 0$인 $m_0$을 잡으면 $n \ge l + m_0$일 때 $p_n(i, j) \ge p_l(i, j)\,p_{n-l}(j, j) > 0$이다. 거꾸로 오른쪽 조건이 성립하면 모든 $i$, $j$에서 $i \to j$이고, $R(i)$가 이웃한 두 자연수를 원소로 가지므로 (ii)에 의해 주기는 $1$이다.

**(4)** $o \in S$를 하나 정한다. $j \in S$라 하고 $p_l(j, o) > 0$인 $l \ge 0$을 잡자. $p_m(o, j) > 0$이고 $p_n(o, j) > 0$이면 $p_{m+l}(o, o) > 0$이고 $p_{n+l}(o, o) > 0$이다. $m + l$과 $n + l$은 $0$이거나 $R(o)$의 원소이므로 $d$가 둘을 나누고, 따라서 $d \mid m - n$이다. 곧 $p_n(o, j) > 0$인 모든 $n \ge 0$을 $d$로 나눈 나머지는 같다. 그런 $n$이 있으므로 이 나머지가 $s$인 $j$ 전체의 집합을 $D_s$라 하면 $S$는 쌍마다 서로소인 $D_0, \dots, D_{d-1}$의 합집합이다. $p_0(o, o) = 1$이므로 $o \in D_0$이다.

(i) $i \in D_r$, $j \in D_s$이고 $p_n(i, j) > 0$이라 하자. $p_m(o, i) > 0$인 $m$을 잡으면 $d \mid m - r$이고, $p_{m+n}(o, j) > 0$이므로 $d \mid m + n - s$이다. 두 수의 차 $n - (s - r)$도 $d$로 나누어떨어진다. 특히 $n = 1$로 두면 $D_r$에서는 $D_{r+1}$로만($r = d - 1$이면 $D_0$으로만) 옮긴다. 모든 상태에서 $p(i, j) > 0$인 $j$가 있으므로, $o \in D_0$에서 시작해 차례로 $D_1, \dots, D_{d-1}$이 공집합이 아니다. 거꾸로 $i \in D_r$, $j \in D_s$라 하자. $p_l(i, j) > 0$인 $l$을 잡으면 $d \mid l - (s - r)$이고, (3)의 (i)에 의해 $m \ge m_0$이면 $p_{md}(j, j) > 0$이다. $n \ge l + m_0 d$이고 $d \mid n - (s - r)$이면 $n - l$은 $m_0 d$ 이상인 $d$의 배수이므로 $p_n(i, j) \ge p_l(i, j)\,p_{n-l}(j, j) > 0$이다.

(ii) (i)에 의해 $i \in D_r$이면 $p_d(i, j) > 0$인 $j$는 모두 $D_r$에 든다. 따라서 $\sum_{j \in D_r} p_d(i, j) = 1$이고 제한 $q$는 전이함수이다. $D_r$은 전이함수 $p_d$에 대하여 닫힌 집합이고 $p_d$의 $m$단계 전이확률은 $p_{md}$이므로(가산 상태의 마르코프 연쇄의 (2)), 서로 오가는 상태의 류의 (2)의 (iii)에 의해 $i, j \in D_r$에서 $q_m(i, j) = p_{md}(i, j)$이다. (i)에 의해 이것은 충분히 큰 모든 $m$에서 양수이므로 (3)의 (iii)에 의해 $q$는 주기 $1$인 기약 연쇄이다.

**(5)** 전이행렬을 $P$라 하면 $p_n(i, j)$는 [[power-of-linear-map|행렬의 거듭제곱]] $P^n$의 $(i, j)$ 성분이다(가산 상태의 마르코프 연쇄의 (6)). $P$가 정칙 연쇄이고 $P^q$의 모든 성분이 양수이면, 에르고딕 연쇄와 정칙 연쇄의 (2)에 의해 $n \ge q$인 모든 $n$에서 그러하므로 (3)의 (iii)을 쓴다. 거꾸로 $p$가 주기 $1$인 기약 연쇄이면 (3)의 (iii)의 $N$이 유한 개의 쌍 $(i, j)$마다 있으므로, 쌍마다 가장 작은 것을 잡고 그 가운데 가장 큰 수([[maximum-of-finite-set|유한집합의 최댓값]])와 $1$ 가운데 큰 수를 $q$로 두면 $P^q$의 모든 성분이 양수이다.
:::

## 예시와 반례

:::example[한 방향으로 도는 세 상태]
$0 \to 1 \to 2 \to 0$으로 확률 $1$로 도는 연쇄에서 $R(0) = \{3, 6, 9, \dots\}$이고 주기는 $3$입니다. (4)의 조각은 상태 하나씩입니다. $2$에서 $0$으로 갈 확률을 $\tfrac{1}{2}$로 줄이고 $2$에 머물 확률을 $\tfrac{1}{2}$로 두면, $p(2, 2) > 0$이므로 (3)의 (ii)와 (2)에 의해 모든 상태의 주기가 $1$이 됩니다. $0$에서는 한 걸음에 제자리에 올 수 없지만 $3$걸음과 $4$걸음에 올 수 있습니다.
:::

:::example[회로망 위의 걷기]
[[weighted-network|회로망]] 위의 걷기에서는 이웃으로 갔다가 바로 돌아올 확률이 양수이므로([[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 (1)) 모든 상태 $x$에서 $2 \in R(x)$이고 주기는 $1$이거나 $2$입니다. 제자리로 돌아오는 홀수 걸음의 경로가 하나라도 있으면 $1$이고, 하나도 없으면 $2$입니다. 양쪽으로 갈 수 있는 [[examples-of-countable-markov-chains|정수 위의 걷기]]는 $2$이고, 삼각형 위의 걷기는 $2$걸음과 $3$걸음에 모두 돌아올 수 있어 $1$입니다.
:::

:::example[6, 10, 15 걸음의 고리]
상태 $0$에서 길이가 $6$, $10$, $15$인 세 고리 가운데 하나를 골라 돌고 오는 연쇄를 생각합시다. $R(0)$은 $6, 10, 15$를 여러 번 더해 얻는 자연수의 집합이고 주기는 $1$입니다. $29$는 이렇게 얻을 수 없고 $30$부터는 모두 얻을 수 있습니다. $30 = 15 + 15$, $31 = 6 + 10 + 15$, $32 = 6 \cdot 2 + 10 \cdot 2$, $33 = 6 \cdot 3 + 15$, $34 = 6 \cdot 4 + 10$, $35 = 10 \cdot 2 + 15$이고, 그 뒤는 $6$씩 더하면 됩니다.
:::

:::counterexample[주기 1 이어도 한 걸음에 돌아올 수 있는 것은 아니다]
위의 고리가 셋인 연쇄에서 주기는 $1$이지만 $0$으로 가장 빨리 돌아오는 데 $6$걸음이 걸립니다. 주기는 돌아올 수 있는 가장 짧은 시간이 아니라 돌아올 수 있는 시각들을 모두 나누는 가장 큰 수입니다.
:::

:::counterexample[주기가 정해지지 않는 상태]
$S = \mathbb{Z}_{\ge 0}$에서 $p(n, n + 1) = 1$이면 어느 상태로도 돌아올 수 없어 $R(n) = \emptyset$입니다. 이런 상태에는 주기를 정하지 않았습니다. 기약 연쇄에는 이런 상태가 없습니다.
:::

## 확인 질문

:::check[주기가 $d$인 상태 $i$에서 $p_d(i, i) > 0$인가?]
꼭 그렇지는 않습니다. $R(i) = \{4, 6, 8, 10, \dots\}$이면 주기는 $2$이지만 $p_2(i, i) = 0$입니다. (3)의 (i)이 말하는 것은 충분히 큰 배수에서는 양수라는 것입니다.
:::

:::check[상태가 무한히 많은 주기 1 인 기약 연쇄에서, 어떤 $n$ 하나로 모든 $i$, $j$에서 $p_n(i, j) > 0$이라 할 수 있는가?]
없을 수 있습니다. (3)의 (iii)의 $N$은 $i$와 $j$에 따라 다릅니다. $0$에서 막힌 걷기는 $p(0, 0) > 0$이므로 주기가 $1$이지만, $n$걸음으로는 $0$에서 $n$보다 먼 상태에 갈 수 없습니다. 상태가 유한 개이면 $N$들의 최댓값을 쓸 수 있고, 그것이 정칙 연쇄입니다.
:::
