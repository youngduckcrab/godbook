---
title: 서로 오가는 상태의 류
title_en: Communicating Classes
aliases: [기약 연쇄, 서로 오간다, 상태의 류, 닫힌 집합과 연쇄, 연쇄의 분해, irreducible chain, irreducible Markov chain, communicating class, communicating states, closed set of states, decomposition of a Markov chain]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: "가산 상태의 연쇄에서 서로 갈 수 있는 상태끼리 묶어 류로 나누고, 모든 상태가 한 류인 연쇄를 기약이라 부른다. 되돌아오는지는 류마다 함께 정해지고, 되돌아오는 류에서는 나갈 수 없으며, 유한한 류가 되돌아오는 것은 정확히 나갈 수 없을 때라는 것을 증명한다. 상태가 유한 개인 에르고딕 연쇄와 연결 회로망이 기약 연쇄라는 것도 밝힌다."
requires: [recurrent-and-transient-states, number-of-visits-to-a-state, markov-chain-on-countable-states, events-with-determined-probability, sum-of-nonnegative-terms-over-a-set, equivalence-relation, equivalence-class, equivalence-classes-form-a-partition, accessible-states, ergodic-and-regular-chains, weighted-network, path-space-of-a-network, examples-of-countable-markov-chains, path-space-over-countable-times]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "4.3절, Definition 4.3.1, Theorem 4.3.2 (p.56), Definition 4.3.3, Theorem 4.3.4, Lemma 4.3.5 (p.57)"
    checked: original
    note: "출처의 i → j 는 어떤 n ≥ 1 에서 p_n(i, j) > 0 이라는 것이고, 이 항목은 앞의 강의의 약속대로 n ≥ 0 으로 둔다. 두 약속은 i = j 일 때에만 다르다. 출처는 Theorem 4.3.2 의 세 가지 가운데 되돌아오는지가 류의 성질이라는 첫째만 증명하고, 상태공간의 분해(Theorem 4.3.4)는 증명 없이 적는다. 그것이 (4)의 (i)과 (iii)이다. Lemma 4.3.5 는 상태가 유한 개이면 되돌아오는 상태가 있고 되돌아오는 상태는 모두 양으로 되돌아온다는 것이다. 앞부분의 증명은 (5)와 같다. 뒷부분을 출처는 증명하지 않은 Theorem 4.2.8 에 기대어 얻고, 이 항목은 유한한 에르고딕 연쇄에서 평균 귀환 시간이 실수라는 것으로 얻는다."
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/06-Classification.Rmd:184–300 (Classes), source/06-Classification.Rmd:653–694 (Class properties), source/06-Classification.Rmd:721–821 (The Canonical Decomposition), source/06-Classification.Rmd:861–874 (Gambler's ruin)"
    checked: original
    note: "출처는 류와 닫힌 집합을 정하고, 닫힌 것이 한 걸음의 전이확률로 판정된다는 것, 되돌아오는지가 류의 성질이라는 것, 되돌아오는 류는 닫혀 있다는 것, 상태가 유한 개이면 류가 되돌아오는 것과 닫힌 것이 같다는 것을 풀이가 있는 연습문제로 증명한다. (2)의 (i), (4), (5)에 해당한다. 두 끝만 흡수 상태이고 나머지 상태가 닫히지 않은 한 류를 이루는 Gambler's ruin 은 예시 '흡수 연쇄'에 드는 연쇄이다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5장 3절, Lemma 3.5 (p.134–135), Remark 3.6, Theorem 3.7, Definition 3.8 (p.135)"
    checked: original
    note: "Lemma 3.5 는 되돌아오는 x 에서 y 로 갈 수 있으면 y 도 되돌아오고 y 에서 x 에 닿을 확률이 1 이라는 것이다. 출처는 x 를 떠나 y 에 닿은 뒤 x 로 돌아오지 않는 사건을 강한 마르코프 성질로 셈한다. (3)은 y 로 가는 경로 하나를 정해 정해진 시각의 마르코프 성질로 셈한다. 증명 가운데 'Q_{n1}(x, y) ≥ 0' 이라 적은 곳에서 뒤의 결론은 이 수가 양수라는 것을 쓴다. Theorem 3.7 은 되돌아오는 상태들이 갈 수 있는 관계로 나뉜다는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이함수 $p$, $p_n$, $P_\nu$, $P_i$, $X_n$은 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 것이고, $f_n(i, j)$, $F(i, j)$, $G(i, j)$, 평균 귀환 시각 $m_i$, 되돌아오는 상태와 양으로 되돌아온다는 것은 [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]]의 것이다. [[equivalence-relation|동치관계]]와 [[equivalence-class|동치류]]는 그 항목들의 것이다. $S$는 공집합이 아닌 가산집합, $p$는 $S$ 위의 전이함수, $i, j, k \in S$이다.

**갈 수 있다, 서로 오간다.** $0$ 이상인 어떤 정수 $n$에서 $p_n(i, j) > 0$이면 $i$에서 $j$로 **갈 수 있다**($j$ is accessible from $i$)고 하고 $i \to j$로 쓴다. $i \to j$이고 $j \to i$이면 $i$와 $j$가 **서로 오간다**(communicate)고 하고 $i \leftrightarrow j$로 쓴다. 아래 (1)에 의해 이것은 $S$ 위의 동치관계이고, 그 동치류를 $p$의 **류**(communicating class)라 한다. $S$ 전체가 한 류일 때, 곧 모든 $i, j \in S$에서 $i \to j$일 때 $p$를 **기약**(irreducible)이라 하고, 그 연쇄를 **기약 연쇄**라 한다. 기약다항식이나 기약표현의 "기약"과는 다른 낱말이다.

**닫힌 집합.** $C$가 $S$의 공집합이 아닌 부분집합이고, 모든 $i \in C$와 $j \in S - C$에서 $p(i, j) = 0$이면 $C$를 $p$에 대하여 **닫힌 집합**(closed set)이라 한다.

다음이 성립한다.

1. (갈 수 있는 상태)
   - (i) $i \to i$이다. $i \to j$이고 $j \to k$이면 $i \to k$이다. 따라서 $\leftrightarrow$는 동치관계이고, 류들은 $S$의 분할이다.
   - (ii) $i \to j$인 것은 정확히 $u(0) = i$, $u(n) = j$이고 $1 \le t \le n$이면 $p(u(t-1), u(t)) > 0$인 $n \ge 0$과 $u : \{0, \dots, n\} \to S$가 있을 때이다.
   - (iii) $i \ne j$이면, $i \to j$인 것은 정확히 $F(i, j) > 0$일 때이다. $F(i, i) > 0$인 것은 정확히 $p_n(i, i) > 0$인 자연수 $n$이 있을 때이다.
2. (닫힌 집합)
   - (i) 공집합이 아닌 $C \subseteq S$가 닫힌 집합인 것은 정확히 $i \in C$이고 $i \to j$이면 언제나 $j \in C$일 때이다. $\{j \in S : i \to j\}$는 $i$를 원소로 갖는 가장 작은 닫힌 집합이다.
   - (ii) $C$가 닫힌 집합이고 $i \in C$이면 $P_i$에 대하여 거의 확실히 모든 $n \ge 0$에서 $X_n \in C$이다.
   - (iii) (제한) $C$가 닫힌 집합이면 $q(i, j) = p(i, j)$($i, j \in C$)는 $C$ 위의 전이함수이다. $i, j \in C$에서 $q_n(i, j) = p_n(i, j)$이고, $f_n(i, j)$, $F(i, j)$, $G(i, j)$, $m_i$는 $q$로 정해도 $p$로 정해도 같다. $C$가 닫힌 류이면 $q$는 기약이다.
3. (되돌아오는 상태에서 갈 수 있는 상태) $i$가 되돌아오는 상태이고 $i \to j$이면, $j$도 되돌아오는 상태이고 $j \to i$이며 $F(i, j) = F(j, i) = 1$이다.
4. (류의 성질)
   - (i) 한 류의 상태들은 모두 되돌아오거나 모두 되돌아오지 않는다. 앞의 것을 **되돌아오는 류**, 뒤의 것을 **되돌아오지 않는 류**라 한다.
   - (ii) 되돌아오는 류는 닫힌 집합이다. 따라서 닫힌 집합이 아닌 류는 되돌아오지 않는다.
   - (iii) (분해) $S$는 되돌아오지 않는 상태 전체의 집합과 되돌아오는 류들로 나뉜다. 되돌아오는 류는 모두 닫힌 집합이고, 서로 다른 둘은 서로소이다.
5. (유한한 닫힌 집합)
   - (i) $C$가 유한한 닫힌 집합이면 $C$에는 양으로 되돌아오는 상태가 있다. $C$가 유한한 닫힌 류이면 $C$의 모든 상태가 양으로 되돌아온다.
   - (ii) $S$가 유한집합이면, 류가 되돌아오는 것은 정확히 닫힌 집합일 때이고, 되돌아오는 상태는 적어도 하나 있으며 모두 양으로 되돌아온다. 또 $P_\nu$에 대하여 거의 확실히, 어떤 되돌아오는 류 $C$와 $N$이 있어 $n \ge N$이면 $X_n \in C$이다.
6. (앞의 강의와의 일치)
   - (i) $S = \{1, \dots, r\}$이면 $i \to j$는 $p$의 [[stochastic-matrix|전이행렬]]에서 [[accessible-states|갈 수 있는 상태]]의 뜻으로 $i$에서 $j$로 갈 수 있다는 것이고, $p$가 기약인 것은 정확히 그 전이행렬이 [[ergodic-and-regular-chains|에르고딕 연쇄]]의 것일 때이다.
   - (ii) $(V, c)$가 $V$가 가산집합인 [[weighted-network|회로망]]이고 $p$가 그 위의 걷기의 전이함수이면, $i \to j$인 것은 정확히 $i$에서 $j$로 가는 경로가 있을 때이고, 이때 $j \to i$이다. $p$가 기약인 것은 정확히 $(V, c)$가 연결 회로망일 때이다.
:::

:::english
The transition function $p$, $p_n$, $P_\nu$, $P_i$ and $X_n$ are as in the entry on Markov chains on countably many states, and $f_n(i, j)$, $F(i, j)$, $G(i, j)$, the mean recurrence time $m_i$, recurrent states and positive recurrence as in the entry on recurrent and transient states. Equivalence relations and equivalence classes are as in the entries with those names. $S$ is a nonempty countable set, $p$ is a transition function on $S$, and $i, j, k \in S$.

**Accessible and communicating states.** If $p_n(i, j) > 0$ for some integer $n \ge 0$, we say that $j$ is **accessible** from $i$ and write $i \to j$. If $i \to j$ and $j \to i$, we say that $i$ and $j$ **communicate** and write $i \leftrightarrow j$. By (1) below this is an equivalence relation on $S$; its equivalence classes are called the **communicating classes**, or simply classes, of $p$. If all of $S$ is one class, that is, if $i \to j$ for all $i, j \in S$, we call $p$ **irreducible** and the chain an **irreducible chain**. The word is unrelated to irreducible polynomials or irreducible representations.

**Closed sets.** A nonempty subset $C$ of $S$ with $p(i, j) = 0$ for all $i \in C$ and $j \in S - C$ is called a **closed set** for $p$.

The following hold.

1. (Accessible states)
   - (i) $i \to i$. If $i \to j$ and $j \to k$, then $i \to k$. Hence $\leftrightarrow$ is an equivalence relation, and the classes form a partition of $S$.
   - (ii) $i \to j$ if and only if there are $n \ge 0$ and $u : \{0, \dots, n\} \to S$ with $u(0) = i$, $u(n) = j$ and $p(u(t-1), u(t)) > 0$ for $1 \le t \le n$.
   - (iii) If $i \ne j$, then $i \to j$ if and only if $F(i, j) > 0$. We have $F(i, i) > 0$ if and only if $p_n(i, i) > 0$ for some natural number $n$.
2. (Closed sets)
   - (i) A nonempty $C \subseteq S$ is closed if and only if $i \in C$ and $i \to j$ always imply $j \in C$. The set $\{j \in S : i \to j\}$ is the smallest closed set containing $i$.
   - (ii) If $C$ is closed and $i \in C$, then with respect to $P_i$ almost surely $X_n \in C$ for all $n \ge 0$.
   - (iii) (Restriction) If $C$ is closed, then $q(i, j) = p(i, j)$ ($i, j \in C$) is a transition function on $C$. For $i, j \in C$ we have $q_n(i, j) = p_n(i, j)$, and $f_n(i, j)$, $F(i, j)$, $G(i, j)$ and $m_i$ are the same whether defined by $q$ or by $p$. If $C$ is a closed class, $q$ is irreducible.
3. (States accessible from a recurrent state) If $i$ is recurrent and $i \to j$, then $j$ is recurrent, $j \to i$, and $F(i, j) = F(j, i) = 1$.
4. (Class properties)
   - (i) The states of one class are either all recurrent or all transient. In the first case the class is called **recurrent**, in the second **transient**.
   - (ii) A recurrent class is closed. Hence a class that is not closed is transient.
   - (iii) (Decomposition) $S$ is divided into the set of all transient states and the recurrent classes. All recurrent classes are closed, and any two different ones are disjoint.
5. (Finite closed sets)
   - (i) If $C$ is a finite closed set, some state in $C$ is positive recurrent. If $C$ is a finite closed class, all states in $C$ are positive recurrent.
   - (ii) If $S$ is finite, a class is recurrent if and only if it is closed, there is at least one recurrent state, and all recurrent states are positive recurrent. Moreover, with respect to $P_\nu$, almost surely there are a recurrent class $C$ and an $N$ such that $X_n \in C$ for $n \ge N$.
6. (Agreement with earlier courses)
   - (i) If $S = \{1, \dots, r\}$, then $i \to j$ means that it is possible to go from $i$ to $j$, in the sense of the entry on accessible states, for the transition matrix of $p$, and $p$ is irreducible if and only if that matrix is the transition matrix of an ergodic chain.
   - (ii) If $(V, c)$ is a network with $V$ countable and $p$ is the transition function of the walk on it, then $i \to j$ if and only if there is a path from $i$ to $j$, and then $j \to i$. $p$ is irreducible if and only if $(V, c)$ is a connected network.
:::

## 직관

상태를 점으로, 양의 전이확률을 화살표로 그려 봅시다. 화살표를 따라 갔다가 돌아올 수 있는 점끼리 묶으면 그림이 덩어리로 나뉩니다. 이 덩어리가 류입니다. 덩어리에서 다른 덩어리로 가는 화살표는 있을 수 있지만, 한번 나가면 돌아오는 길은 없습니다. 돌아오는 길이 있다면 처음부터 한 덩어리였을 것이기 때문입니다.

되돌아오는 상태 $i$에서 $j$로 갈 수 있는데 $j$에서 $i$로 돌아올 확률이 $1$보다 작다고 합시다. 그러면 $i$를 떠나 $j$에 들른 다음 영영 돌아오지 않는 일이 양의 확률로 일어나므로, $i$로 반드시 돌아온다는 것과 어긋납니다. 그래서 되돌아오는 류에는 나가는 화살표가 없습니다. 거꾸로 나가는 화살표가 없어도 되돌아오지 않을 수 있습니다. 갈 곳이 무한히 많으면 덩어리 안에서 멀리 떠나 버릴 수 있습니다. 덩어리가 유한하면 떠날 곳이 없으므로 되돌아옵니다.

이 분해 덕분에 되돌아오는 상태들은 류마다 하나의 기약 연쇄로 나누어 살필 수 있습니다. 되돌아오는 류에 들어간 연쇄는 그 안에서만 움직이는 기약 연쇄이고, 바깥의 상태는 (2)의 (iii)에 따라 잊어도 됩니다.

## 증명

:::idea
되돌아오는 $i$에서 $j$로 가는 경로 가운데 $i$를 마지막으로 떠난 뒤의 부분만 남긴다. 그 경로를 따라간 다음 $i$로 돌아오지 않으면 $i$로 영영 돌아오지 않는 것이므로, 그럴 확률은 $0$이어야 한다.
:::

:::hint
$j$가 되돌아온다는 것은 $p_{a+n+b}(j, j) \ge p_a(j, i)\,p_n(i, i)\,p_b(i, j)$를 $n$에 걸쳐 더해 얻는다.
:::

:::hint
$C$가 유한하고 닫혀 있으면 $i \in C$에서 모든 $n$에 대해 $\sum_{j \in C} p_n(i, j) = 1$이다. $C$의 상태가 모두 되돌아오지 않으면 이 합의 항들은 어떻게 되는가?
:::

:::proof
[[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 번호를 "연쇄의 (n)", [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]]의 번호를 "판정의 (n)", [[events-with-determined-probability|확률이 정해지는 사건]]의 번호를 "사건의 (n)"으로 인용한다.

**(1)** (i) $p_0(i, i) = 1$이다. 연쇄의 (2)에 의해 $p_{m+n}(i, k) \ge p_m(i, j)\,p_n(j, k)$이므로 추이성이 나온다. $\leftrightarrow$는 정의에 의해 대칭이고 앞의 두 가지에 의해 반사적이고 추이적이다. 동치류들은 분할을 이룬다([[equivalence-classes-form-a-partition|동치류 전체는 분할을 이룬다]]).

(ii) 연쇄의 (3)의 (i)에 의해 $p_n(i, j)$는 그런 $u$의 전이확률의 곱의 합이고, $0$ 이상인 항의 합이 양수인 것은 정확히 양수인 항이 있을 때이다.

(iii) $n \ge 1$이면 $\{X_n = j\} \subseteq \{T_j \le n\}$이므로 $p_n(i, j) \le F(i, j)$이다. 또 $\{T_j = n\} \subseteq \{X_n = j\}$이므로 $F(i, j) = \sum_{n=1}^{\infty} f_n(i, j) \le \sum_{n=1}^{\infty} p_n(i, j)$이다. 따라서 $F(i, j) > 0$인 것은 정확히 $p_n(i, j) > 0$인 자연수 $n$이 있을 때이다. $i \ne j$이면 $p_0(i, j) = 0$이므로 이것은 $i \to j$와 같다.

**(2)** (i) $C$가 닫힌 집합이고 $i \in C$에서 $j$로 (ii)와 같은 $u$가 있으면, $t$에 대한 귀납법으로 모든 $u(t)$가 $C$에 든다. 거꾸로 조건이 성립하고 $i \in C$, $j \notin C$이면 $i \to j$가 아니므로 $p(i, j) = p_1(i, j) = 0$이다. $\{j : i \to j\}$는 추이성에 의해 이 조건을 만족하고 $i$를 원소로 가지며, $i$를 원소로 갖는 닫힌 집합은 이 집합을 품는다.

(ii) $j \notin C$이면 $i \to j$가 아니므로 $P_i(X_n = j) = p_n(i, j) = 0$이다. $P_i(X_n \notin C) = \sum_{j \in S - C} p_n(i, j) = 0$이고, 사건의 (3)의 (i)에 의해 $n$에 걸친 합집합의 확률도 $0$이다.

(iii) $i \in C$이면 $\sum_{j \in C} p(i, j) = \sum_{j \in S} p(i, j) = 1$이다. $i \in C$에서 출발하는 $u : \{0, \dots, n\} \to S$ 가운데 $C$ 밖의 값을 갖는 것은 전이확률의 곱이 $0$이다. $C$에서 $C$ 밖으로 나가는 걸음이 있기 때문이다. 그러므로 $\{0, \dots, n\}$으로 정해지는 집합의 확률은 $C$에 값을 갖는 $u$만 더해 얻고, $q$의 연쇄에서 같은 조건으로 정한 집합의 확률과 같다. $q_n(i, j)$, $f_n(i, j)$, $P_i(T_i > n)$이 이런 확률이고 $F$, $G$, $m_i$는 이들의 합이다. $C$가 류이면 $i, j \in C$에서 $p_n(i, j) > 0$인 $n$이 있으므로 $q$는 기약이다.

**(3)** $i = j$이면 가정이 곧 결론이다. $i \ne j$라 하자. (1)의 (ii)의 $u$를 하나 잡고 $u(s) = i$인 가장 큰 $s$를 고른다. $s < n$이다. $\ell = n - s$로 두고 $0 \le t \le \ell$에서 $v(t) = u(s + t)$라 하면 $v(0) = i$, $v(\ell) = j$이고 $1 \le t \le \ell$이면 $v(t) \ne i$이며, 전이확률의 곱 $\alpha$는 양수이다. $A = \{X_t = v(t) \ (0 \le t \le \ell)\}$로 두면 $P_i(A) = \alpha$이고 $A \subseteq \{X_\ell = j\}$이다. $x \in A$이고 $\operatorname{sh}_\ell(x)$에서 $T_i = \infty$이면 $x$에서도 $T_i = \infty$이므로, 연쇄의 (4)의 (ii)에 의해
$$
\begin{aligned}
0 = 1 - F(i, i) &= P_i(T_i = \infty) \\
&\ge \alpha\,P_j(T_i = \infty) \\
&= \alpha\,(1 - F(j, i))
\end{aligned}
$$
이다. 따라서 $F(j, i) = 1$이고 (1)의 (iii)에 의해 $j \to i$이다.

$p_a(j, i) > 0$, $p_b(i, j) > 0$인 $a$, $b$를 잡으면 연쇄의 (2)를 두 번 써서
$$
\begin{aligned}
G(j, j) &\ge \sum_{n=0}^{\infty} p_{a+n+b}(j, j) \\
&\ge p_a(j, i)\,G(i, i)\,p_b(i, j)
\end{aligned}
$$
이다. 판정의 (3)의 (ii)에 의해 $G(i, i) = \infty$이므로 $G(j, j) = \infty$이고, 판정의 (4)에 의해 $j$는 되돌아오는 상태이다. 이제 $j$가 되돌아오는 상태이고 $j \to i$이므로, 앞에서 보인 것을 $i$와 $j$를 바꾸어 쓰면 $F(i, j) = 1$이다.

**(4)** (i)과 (ii)는 (3)에서 바로 나온다. (ii)에서는 (2)의 (i)의 조건을 쓴다. $i$가 되돌아오는 류의 원소이고 $i \to j$이면 $j \to i$이므로 $j$는 같은 류에 든다. (iii)은 (i), (ii)와 류들이 분할을 이룬다는 것이다.

**(5)** (i) (2)의 (iii)에 의해 $S = C$라 해도 된다. $C$의 모든 상태가 되돌아오지 않는다고 하고 $i \in C$를 하나 잡자. 모든 $n$에서 $\sum_{j \in C} p_n(i, j) = 1$이다. 그런데 $C$는 유한집합이고 판정의 (5)에 의해 항마다 $0$으로 수렴하므로 합도 $0$으로 수렴한다. 이것은 모순이다. 따라서 되돌아오는 상태 $j \in C$가 있다. $j$의 류 $C'$은 (4)의 (ii)에 의해 닫힌 집합이므로 (2)의 (i)에 의해 $C' \subseteq C$이고 유한하다. $C'$으로 제한한 연쇄는 기약이고 상태가 유한 개이다. $C'$의 원소에 $1, \dots, r$의 번호를 붙이면 (6)의 (i)에 의해 에르고딕 연쇄이므로, 판정의 (7)의 (ii)에 의해 $C'$의 모든 상태가 양으로 되돌아온다. $C$가 류이면 $C' = C$이다.

(ii) 닫힌 류는 (i)에 의해, 되돌아오는 류는 (4)의 (ii)에 의해 앞의 동치가 나온다. $S$는 스스로 닫힌 집합이므로 되돌아오는 상태가 있고, 되돌아오는 상태의 류는 유한한 닫힌 류이므로 (i)에 의해 그 상태는 양으로 되돌아온다. 되돌아오지 않는 상태 전체의 집합 $D$는 유한집합이므로 [[number-of-visits-to-a-state|상태를 방문하는 횟수]]의 (5)에 의해 거의 확실히 어떤 $N$부터 $X_n \notin D$이다. 또 $p(X_n, X_{n+1}) = 0$인 $n$이 있을 확률은 $0$이다. $n$과 $p(i, j) = 0$인 $(i, j)$마다 $P_\nu(X_n = i, X_{n+1} = j) = 0$이고 이런 사건은 가산 개이기 때문이다(사건의 (3)의 (i)). 두 예외 밖의 경로에서 $X_N$이 드는 되돌아오는 류를 $C$라 하면, $C$는 닫힌 집합이므로 $n \ge N$이면 $X_n \in C$이다.

**(6)** (i) 연쇄의 (6)에 의해 $p_n(i, j)$는 전이행렬의 $n$제곱의 $(i, j)$ 성분이므로 두 정의가 같다.

(ii) [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 (1)의 (i)에 의해 $p(x, y) > 0$인 것은 정확히 $y$가 $x$의 이웃일 때이다. 따라서 (1)의 (ii)의 $u$는 회로망의 $n$걸음 경로이다. $c(x, y) = c(y, x)$이므로 경로를 거꾸로 읽은 것도 경로이다.
:::

## 예시와 반례

:::example[류가 둘인 연쇄]
$S = \{1, 2, 3, 4\}$이고 $p(1, 2) = 1$, $p(2, 1) = p(2, 3) = \tfrac{1}{2}$, $p(3, 3) = p(3, 4) = \tfrac{1}{2}$, $p(4, 3) = 1$이라 합시다. $1$과 $2$는 서로 오가고, $3$과 $4$도 서로 오갑니다. $2$에서 $3$으로 갈 수 있지만 돌아올 수 없으므로 류는 $\{1, 2\}$와 $\{3, 4\}$입니다. 뒤의 것만 닫힌 집합이고, (5)에 의해 $3$과 $4$는 되돌아오며 $1$과 $2$는 되돌아오지 않습니다. $1$에서 출발한 연쇄도 거의 확실히 언젠가 $3$으로 넘어가 그 뒤로는 $3$과 $4$만 오갑니다.
:::

:::example[흡수 연쇄]
상태가 유한 개인 [[absorbing-chain|흡수 연쇄]]에서 흡수 상태 $a$ 하나로 된 $\{a\}$는 닫힌 류이고 되돌아옵니다. 흡수 상태가 아닌 상태에서는 어떤 흡수 상태로 갈 수 있지만 거기서 돌아올 수 없으므로, 그 상태의 류는 닫힌 집합이 아니고 되돌아오지 않습니다. 그래서 흡수 연쇄에서는 "일시 상태"가 되돌아오지 않는 상태와 같습니다. 흡수 연쇄가 아닌 연쇄에서는 흡수 상태가 아니면서 되돌아오는 상태가 있을 수 있습니다.
:::

:::counterexample[나갈 수 없는데도 되돌아오지 않는 류]
(5)에서 유한하다는 가정을 빼면 결론이 깨질 수 있습니다. [[examples-of-countable-markov-chains|가산 상태의 연쇄의 예]]의 (4)에서 $a_n = 1 - \tfrac{1}{(n+2)^2}$이면 모든 $n$에서 $n + 1$과 $0$으로 갈 확률이 양수이므로 연쇄는 기약이고 $S$ 전체가 닫힌 류입니다. 그러나 $0$에서 출발해 한 번도 $0$으로 돌아오지 않을 확률이 $\tfrac{1}{2}$이므로 되돌아오지 않는 류입니다.
:::

## 확인 질문

:::check[$i \to j$이고 $F(j, i) = 1$이면 $i$는 되돌아오는 상태인가?]
$i \ne j$라 해도 그렇다고 할 수 없습니다. $S = \{0, 1, 2\}$이고 $p(0, 1) = p(0, 2) = \tfrac{1}{2}$, $p(1, 0) = 1$, $p(2, 2) = 1$이면 $0 \to 1$이고 $F(1, 0) = 1$이지만 $F(0, 0) = \tfrac{1}{2}$입니다. $0$에서 갈 수 있는 다른 상태 $2$에서 돌아오지 못하기 때문입니다.
:::

:::check[되돌아오지 않는 상태에서 되돌아오는 상태로 갈 수 있는가? 거꾸로는?]
앞의 것은 됩니다. 위의 류가 둘인 연쇄에서 $2$에서 $3$으로 갈 수 있습니다. 거꾸로는 안 됩니다. (3)에 의해 되돌아오는 상태에서 갈 수 있는 상태는 모두 되돌아오는 상태입니다.
:::
