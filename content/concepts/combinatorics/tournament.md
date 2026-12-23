---
title: 토너먼트와 레데이 정리
title_en: Tournaments and Rédei's Theorem
aliases: [토너먼트, 이긴다, 토너먼트의 해밀턴 경로, 레데이 정리, 무작위 토너먼트, tournament, Hamiltonian path in a tournament, Rédei's theorem, random tournament]
kind: definition
field: combinatorics
msc: ["05C20", "05D40"]
level: undergrad
summary: "모든 두 원소가 한 번씩 겨루어 한쪽이 이긴 결과를 토너먼트로 정의한다. 무작위 그래프와의 대응으로 토너먼트의 개수와 정해진 승부가 나올 확률을 구하고, 모든 토너먼트에 해밀턴 경로가 있다는 레데이 정리를 귀납으로, 해밀턴 경로가 n!/2^(n−1) 개 이상인 토너먼트가 있다는 정리를 기댓값으로 증명한다."
requires: [set, subset, set-operations, power-set, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, image-of-finite-set, well-ordering-principle, mathematical-induction, factorial, order-of-symmetric-group, symmetric-group, binomial-coefficient, number-of-functions, number-of-subsets-of-given-size, real-number-arithmetic, power-of-a-real-number, sum-over-a-finite-set, graph, uniform-distribution, expectation-by-indicators, random-graph, first-moment-principle]
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "4.10.1. Definition, Definition 4.10.1 과 Example 4.10.2, p. 140; Example 4.10.3 과 그 뒤의 문장, p. 141; 4.10.2. The Rédei theorems, Theorem 4.10.5, Theorem 4.10.6, p. 142, 증명 p. 142–145; 4.10.4. Application of tournaments to the Vandermonde determinant, p. 148; 10.2.3. Applications, p. 434; 7.1. Definition and the Caro–Wei theorem, Exercise 7.2, p. 326"
    checked: original
    note: "Definition 4.10.1 은 고리가 없는 단순 방향 그래프 가운데 서로 다른 두 꼭짓점 u, v 마다 (u, v) 와 (v, u) 가운데 정확히 하나가 있는 것이다. 이 항목은 방향 그래프를 따로 정의하지 않고 순서쌍의 집합으로 적고, 꼭짓점 집합이 공집합이 아니라고 둔다. Theorem 4.10.5 가 (3)이다. 출처는 (3)을 해밀턴 경로의 개수가 홀수라는 Theorem 4.10.6 에서 이끌어 내고, 짧은 직접 증명은 다른 강의록을 가리킨다. 이 항목은 꼭짓점 하나를 끼워 넣는 귀납으로 직접 증명하고, 홀수라는 더 강한 정리는 증명하지 않는다. p. 434 는 갈라이–밀그램 정리로 (3)을 다시 증명한다. Exercise 7.2 는 (4)를 연습문제로 낸다. p. 141 은 토너먼트를 변마다 방향을 준 완전그래프로 볼 수 있다고 적는다. Example 4.10.2 (a)의 두 그림은 꼭짓점 셋이 차례로 이기는 것과 돌아가며 이기는 것이고, p. 148 은 꼭짓점이 1, 2, 3 인 토너먼트 여덟 개를 모두 그린다. 예시 '원소가 셋인 토너먼트'가 같은 대상이다. Example 4.10.2 (b)의 첫 그림은 한 쌍에 화살표가 없어서 토너먼트가 아니고, 반례 '무승부가 있는 결과표'와 같은 까닭이다. Theorem 4.10.6 의 증명의 끝(p. 144–145)은 i < j 인 (i, j) 전체로 된 토너먼트의 해밀턴 경로가 1, 2, …, n 하나뿐이라는 것을 쓴다. 예시 '번호가 작은 쪽이 늘 이기는 토너먼트'가 그것이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.11 Directed Graphs, Exercises 5.11 의 3번, 4번, p.134"
    checked: original
    note: "3번이 토너먼트를 정의하고 모든 토너먼트에 해밀턴 경로가 있다는 것((3))을 묻는다. 4번은 (v, w) 를 v 가 w 를 이긴 것으로 읽는다. 이 항목의 '이긴다'가 그 말이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Exercises, source/s_ramsey_exercises.ptx:13–22"
    checked: original
    note: "연습문제에서 쌍마다 공정한 동전을 던져 방향을 정하는 무작위 토너먼트를 말로 정의한다. (2)는 같은 것을 변의 확률이 1/2 인 무작위 그래프로 옮긴 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
곱집합과 순서쌍은 [[cartesian-product|곱집합]]의 것이고, 유한집합과 원소의 개수는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이다. 이항계수 $C(n, 2)$는 [[binomial-coefficient|이항계수]], 계승 $n!$은 [[factorial|계승]]의 것이다. 표본공간 $\Omega = \mathscr{P}(\mathscr{P}_2(\{1, \dots, n\}))$과 변의 확률은 [[random-graph|무작위 그래프]]의 것이고, 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이다.

**토너먼트.** $V$가 공집합이 아닌 유한집합이라 하자. $D \subseteq V \times V$가 $V$ 위의 **토너먼트**(tournament)인 것은 정확히 다음 두 조건이 성립할 때이다.

- (i) 모든 $x \in V$에서 $(x, x) \notin D$이다.
- (ii) $V$의 서로 다른 모든 두 원소 $x$, $y$에 대하여 $(x, y) \in D$와 $(y, x) \in D$ 가운데 정확히 하나가 성립한다.

$(x, y) \in D$일 때 $D$에서 $x$가 $y$를 **이긴다**(beats)고 한다.

**토너먼트의 해밀턴 경로.** $|V| = n$이고 $D$가 $V$ 위의 토너먼트일 때, 전단사 $v : \{1, \dots, n\} \to V$로서 $1 \le i \le n - 1$인 모든 정수 $i$에서 $(v(i), v(i + 1)) \in D$인 것을 $D$의 **해밀턴 경로**(Hamiltonian path)라 한다. 곧 모든 원소를 한 번씩 늘어놓아 앞의 것이 바로 뒤의 것을 이기게 한 것이다. $n = 1$이면 확인할 $i$가 없으므로 하나뿐인 전단사가 해밀턴 경로이다. 이것은 변에 방향이 없는 그래프의 해밀턴 경로와 다른 말이다.

다음이 성립한다. 아래에서 $n$은 자연수이고 $V$는 원소를 $n$개 갖는 집합이다.

1. (개수) $V$ 위의 토너먼트는 정확히 $2^{C(n, 2)}$개이다.
2. (무작위 그래프와의 대응) $V = \{1, \dots, n\}$이라 하자. $E \in \Omega$에 대하여
   $$
   \begin{aligned}
   D_E = {}& \{(i, j) \in V \times V : \\
   &\quad i < j,\ \{i, j\} \in E\} \\
   &\cup \{(j, i) \in V \times V : \\
   &\quad i < j,\ \{i, j\} \notin E\}
   \end{aligned}
   $$
   로 두면, $D_E$는 $V$ 위의 토너먼트이고 $E$를 $D_E$로 보내는 것은 $\Omega$에서 $V$ 위의 토너먼트 전체의 집합으로의 전단사이다. 변의 확률이 $1/2$인 무작위 그래프의 확률을 $P$라 하자. $Q \subseteq V \times V$가 원소를 $k$개 갖고, 모든 $(x, y) \in Q$에서 $x \ne y$이고 $(y, x) \notin Q$이면
   $$
   P(\{E : Q \subseteq D_E\}) = \frac{1}{2^k}
   $$
   이다.
3. (레데이 정리) 모든 토너먼트에는 해밀턴 경로가 있다.
4. (해밀턴 경로가 많은 토너먼트) $V$ 위의 토너먼트 가운데 해밀턴 경로가 $n!/2^{n-1}$개 이상인 것이 있다.
:::

:::english
Products of sets and ordered pairs are as in the entry on the Cartesian product; finite sets and the number of elements are as in their entries. The binomial coefficient $C(n, 2)$ and the factorial $n!$ are as in their entries. The sample space $\Omega = \mathscr{P}(\mathscr{P}_2(\{1, \dots, n\}))$ and the edge probability are as in the entry on the random graph, and uniform probability spaces as in the entry on the uniform distribution.

**Tournament.** Let $V$ be a nonempty finite set. A set $D \subseteq V \times V$ is a **tournament** on $V$ exactly when the following two conditions hold.

- (i) $(x, x) \notin D$ for every $x \in V$.
- (ii) For any two different elements $x$, $y$ of $V$, exactly one of $(x, y) \in D$ and $(y, x) \in D$ holds.

When $(x, y) \in D$, we say that $x$ **beats** $y$ in $D$.

**Hamiltonian path of a tournament.** Let $|V| = n$ and let $D$ be a tournament on $V$. A bijection $v : \{1, \dots, n\} \to V$ with $(v(i), v(i + 1)) \in D$ for every integer $i$ with $1 \le i \le n - 1$ is called a **Hamiltonian path** of $D$. That is, all elements are listed once each so that each one beats the next. If $n = 1$, there is no $i$ to check, so the only bijection is a Hamiltonian path. This is different from a Hamiltonian path of a graph, whose edges have no direction.

The following hold. Below, $n$ is a natural number and $V$ is a set with $n$ elements.

1. (Number) There are exactly $2^{C(n, 2)}$ tournaments on $V$.
2. (Correspondence with the random graph) Let $V = \{1, \dots, n\}$. For $E \in \Omega$ put
   $$
   \begin{aligned}
   D_E = {}& \{(i, j) \in V \times V : \\
   &\quad i < j,\ \{i, j\} \in E\} \\
   &\cup \{(j, i) \in V \times V : \\
   &\quad i < j,\ \{i, j\} \notin E\}.
   \end{aligned}
   $$
   Then $D_E$ is a tournament on $V$, and sending $E$ to $D_E$ is a bijection from $\Omega$ to the set of all tournaments on $V$. Let $P$ be the probability of the random graph with edge probability $1/2$. If $Q \subseteq V \times V$ has $k$ elements and $x \ne y$ and $(y, x) \notin Q$ for every $(x, y) \in Q$, then
   $$
   P(\{E : Q \subseteq D_E\}) = \frac{1}{2^k}.
   $$
3. (Rédei's theorem) Every tournament has a Hamiltonian path.
4. (A tournament with many Hamiltonian paths) There is a tournament on $V$ with at least $n!/2^{n-1}$ Hamiltonian paths.
:::

## 직관

여러 선수가 모두 서로 한 번씩 겨루고 무승부가 없는 대회를 생각합니다. 토너먼트는 그 결과표입니다. 이름과 달리 진 사람이 떨어져 나가는 대회가 아니라 모두가 모두와 만나는 대회입니다. 누가 누구를 이기는지에는 아무 규칙이 없습니다. $a$가 $b$를 이기고 $b$가 $c$를 이기고 $c$가 $a$를 이길 수도 있습니다.

그래서 실력 순으로 한 줄을 세우는 일은 뜻이 없을 수 있습니다. 레데이 정리는 조금 약한 줄 세우기는 언제나 된다고 말합니다. 앞사람이 바로 뒷사람만 이기면 되는 줄입니다. 새 선수가 오면 줄의 앞에서부터 보면서 새 선수가 처음으로 이기는 사람 바로 앞에 세웁니다. 그 앞에 있던 사람은 새 선수를 이겼으므로 줄이 깨지지 않습니다.

쌍마다 결과가 둘이므로 토너먼트는 쌍마다 동전 하나를 던진 것과 같습니다. (2)는 이 동전을 무작위 그래프의 동전으로 읽는 방법입니다. 번호가 작은 쪽이 이기면 변이 있는 것으로 적습니다. 그러면 정해진 승부 $k$개가 그대로 나올 확률은 $1/2^k$입니다. (4)는 여기에 기댓값을 씁니다. 줄 하나가 해밀턴 경로가 되려면 승부 $n - 1$개가 맞아야 하고, 줄은 모두 $n!$개입니다.

## 증명

:::idea
(1)과 (2)는 쌍 $\{i, j\}$마다 두 결과 가운데 하나를 고르는 일을 $\mathscr{P}_2(V)$의 부분집합 하나로 적는 것이다. (3)은 꼭짓점의 개수에 대한 귀납이고, 새 원소를 처음으로 이기는 상대 바로 앞에 끼운다. (4)는 해밀턴 경로의 개수의 기댓값이 $n!/2^{n-1}$이라는 것에서 나온다.
:::

:::hint
(3)에서 $y$를 뺀 토너먼트의 해밀턴 경로 $v(1), \dots, v(n)$이 있다고 합시다. $y$가 이기는 $v(i)$ 가운데 번호가 가장 작은 것을 보세요. 그런 것이 없으면 어디에 놓으면 될까요?
:::

:::hint
(4)에서 $\{1, \dots, n\}$의 치환 $\sigma$ 하나를 정하면, $\sigma$가 $D_E$의 해밀턴 경로일 확률은 (2)에서 원소가 $n - 1$개인 $Q$의 경우입니다.
:::

:::proof
**(2)의 증명.** $x$, $y$가 $V$의 서로 다른 두 원소이면 $x < y$이거나 $y < x$이다. 작은 쪽을 $i$, 큰 쪽을 $j$라 하면 $\{i, j\} \in E$일 때 $(i, j)$만, $\{i, j\} \notin E$일 때 $(j, i)$만 $D_E$에 든다. $(x, x)$는 $D_E$에 들지 않으므로 $D_E$는 토너먼트이다. 거꾸로 $V$ 위의 토너먼트 $D$에
$$
\begin{aligned}
E_D = \bigl\{\{i, j\} :{} & i, j \in V,\ i < j, \\
& (i, j) \in D\bigr\}
\end{aligned}
$$
를 대응시키면, $i < j$일 때 "$\{i, j\} \in E_D$"와 "$(i, j) \in D$"가 같은 조건이고 토너먼트의 (ii)에 의해 "$\{i, j\} \notin E_D$"와 "$(j, i) \in D$"가 같은 조건이다. 따라서 $D_{E_D} = D$이고, 같은 방법으로 $E_{D_E} = E$이다. 두 대응은 서로 역이므로 전단사이다.

$Q$가 주어졌다고 하고
$$
\begin{aligned}
F &= \bigl\{\{x, y\} : (x, y) \in Q,\ x < y\bigr\}, \\
F' &= \bigl\{\{x, y\} : (x, y) \in Q,\ y < x\bigr\}
\end{aligned}
$$
로 두자. $D_E$의 정의에 의해 $Q \subseteq D_E$인 것은 정확히 $F \subseteq E$이고 $F' \cap E = \emptyset$일 때이다. $(x, y) \in Q$를 $\{x, y\}$로 보내는 함수는 단사이다. $\{x, y\} = \{x', y'\}$이면 $(x', y')$은 $(x, y)$이거나 $(y, x)$인데 $(y, x) \notin Q$이기 때문이다. 따라서 $F \cap F' = \emptyset$이고 $|F| + |F'| = k$이다. [[random-graph|무작위 그래프]]의 (3)에 의해 확률은 $(1/2)^{|F|}(1/2)^{|F'|} = 1/2^k$이다.

**(1)의 증명.** $V = \{1, \dots, n\}$이면 (2)와 $|\Omega| = 2^{C(n, 2)}$(무작위 그래프의 (6)의 (i))에서 나온다. 일반의 경우에는 전단사 $h : \{1, \dots, n\} \to V$를 하나 잡는다. $D$를 $\{(h(i), h(j)) : (i, j) \in D\}$로 보내는 것은 $\{1, \dots, n\}$ 위의 토너먼트 전체의 집합에서 $V$ 위의 토너먼트 전체의 집합으로의 전단사이므로 개수가 같다.

**(3)의 증명.** 원소의 개수 $n$에 대한 [[mathematical-induction|귀납법]]으로 "원소를 $n$개 갖는 집합 위의 모든 토너먼트에 해밀턴 경로가 있다"를 보인다. $n = 1$이면 정의에서 보았다. $n$에서 성립한다고 하고, $D$를 원소를 $n + 1$개 갖는 집합 $V'$ 위의 토너먼트라 하자. $y \in V'$을 하나 잡고 $V = V' - \{y\}$로 두면 $|V| = n \ge 1$이고 $D \cap (V \times V)$는 $V$ 위의 토너먼트이다. 귀납 가정에 의해 그 해밀턴 경로 $v(1), \dots, v(n)$이 있다. $y$가 이기는 $v(i)$의 번호 전체의 집합을 $I = \{i \in \{1, \dots, n\} : (y, v(i)) \in D\}$라 하자.

$I = \emptyset$이면 $v(n) \ne y$이고 $(y, v(n)) \notin D$이므로 $(v(n), y) \in D$이다. 따라서 $v(1), \dots, v(n), y$가 $D$의 해밀턴 경로이다.

$I \ne \emptyset$이면 [[well-ordering-principle|정렬 원리]]의 2에 의해 $I$의 최소 원소 $j$가 있다. $v(j)$ 바로 앞에 $y$를 넣은 열
$$
v(1), \dots, v(j - 1), y, v(j), \dots, v(n)
$$
을 생각한다. $V'$의 모든 원소가 한 번씩 나온다. $(y, v(j)) \in D$이고, $j \ge 2$이면 $j - 1 \notin I$이므로 $(v(j - 1), y) \in D$이다. 나머지 이웃한 두 원소는 $v$에서도 이웃하므로 이 열은 $D$의 해밀턴 경로이다.

**(4)의 증명.** (1)의 증명의 전단사는 해밀턴 경로 $v$를 해밀턴 경로 $h \circ v$로 옮기므로 해밀턴 경로의 개수를 바꾸지 않는다. 따라서 $V = \{1, \dots, n\}$이라 해도 된다. 변의 확률이 $1/2$인 무작위 그래프의 확률공간에서, $\sigma \in S_n$마다 $A_\sigma$를 $\sigma$가 $D_E$의 해밀턴 경로라는 사건이라 하고 $X(E) = |\{\sigma \in S_n : E \in A_\sigma\}|$로 두자. $X(E)$는 $D_E$의 해밀턴 경로의 개수이다.

$\sigma \in S_n$에 대하여 $Q_\sigma = \{(\sigma(i), \sigma(i + 1)) : 1 \le i \le n - 1\}$로 두면 $A_\sigma = \{E : Q_\sigma \subseteq D_E\}$이다. $\sigma$가 단사이므로 $Q_\sigma$는 원소를 $n - 1$개 갖고 각 원소의 두 성분은 다르다. $(\sigma(i), \sigma(i + 1))$과 $(\sigma(i + 1), \sigma(i))$가 둘 다 $Q_\sigma$에 들면, 어떤 $j$에서 $\sigma(j) = \sigma(i + 1)$이고 $\sigma(j + 1) = \sigma(i)$이므로 $j = i + 1$이고 $j + 1 = i$가 되어 모순이다. 따라서 (2)에 의해 $P(A_\sigma) = 1/2^{n - 1}$이다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)에 의해 $|S_n| = n!$이므로 [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해
$$
\mathbb{E}(X) = \sum_{\sigma \in S_n} P(A_\sigma) = \frac{n!}{2^{n - 1}}
$$
이다. [[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (1)의 (i)에 의해 $X(E) \ge n!/2^{n-1}$인 $E$가 있고, $D_E$가 구하는 토너먼트이다.
:::

## 예시와 반례

:::example[원소가 셋인 토너먼트]
$V = \{1, 2, 3\}$ 위의 토너먼트는 $2^3 = 8$개입니다. 그 가운데 둘은 세 원소가 돌아가며 이기는 것, 곧 $\{(1, 2), (2, 3), (3, 1)\}$과 $\{(2, 1), (3, 2), (1, 3)\}$입니다. 앞의 것의 해밀턴 경로는 $1, 2, 3$과 $2, 3, 1$과 $3, 1, 2$의 셋입니다. 나머지 여섯은 모두를 이기는 원소와 모두에게 지는 원소가 있고 해밀턴 경로가 하나입니다. 평균은 $(2 \cdot 3 + 6 \cdot 1)/8 = 3/2$이고, 이것은 $3!/2^2$입니다. (4)가 말하는 토너먼트는 돌아가며 이기는 둘입니다.
:::

:::example[번호가 작은 쪽이 늘 이기는 토너먼트]
$V = \{1, \dots, n\}$이고 $D = \{(i, j) : i < j\}$이면 해밀턴 경로는 $1, 2, \dots, n$ 하나뿐입니다. 이웃한 두 원소에서 번호가 늘어나야 하기 때문입니다. 레데이 정리의 "하나 이상"을 둘 이상으로 바꿀 수 없다는 예입니다. 무작위 그래프와의 대응에서 이 토너먼트는 완전그래프에 대응합니다.
:::

:::counterexample[무승부가 있는 결과표]
$V = \{1, 2, 3\}$이고 $D = \{(1, 2), (1, 3)\}$이면 $2$와 $3$ 가운데 어느 쪽도 이기지 않으므로 토너먼트가 아닙니다. 이때 $2$와 $3$은 아무도 이기지 못하므로, 앞의 것이 뒤의 것을 이기게 세 원소를 늘어놓을 수 없습니다. 레데이 정리에서 모든 쌍에 승부가 있다는 조건을 뺄 수 없다는 예입니다.
:::

## 확인 질문

:::check[해밀턴 경로의 양 끝]
$v(1), \dots, v(n)$이 토너먼트의 해밀턴 경로이고 $n \ge 3$이면 $v(1)$은 $v(n)$을 이기나요?

---

그렇다고 할 수 없습니다. 돌아가며 이기는 토너먼트 $\{(1, 2), (2, 3), (3, 1)\}$에서 $1, 2, 3$은 해밀턴 경로이지만 $3$이 $1$을 이깁니다. 해밀턴 경로의 조건은 바로 이웃한 두 원소에 대한 것뿐입니다.
:::

:::check[서로 어긋나는 승부]
(2)에서 $(y, x) \notin Q$라는 조건이 없으면 확률의 식이 틀리는 예를 들어 보세요.

---

$n = 2$이고 $Q = \{(1, 2), (2, 1)\}$이면 원소가 $2$개이지만, 두 승부가 함께 일어날 수 없으므로 $Q \subseteq D_E$일 확률은 $1/4$이 아니라 $0$입니다.
:::
