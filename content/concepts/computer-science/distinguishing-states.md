---
title: 상태를 구별하는 짧은 단어
title_en: Short Words Distinguishing States
aliases: [상태의 구별, 상태 합치기, 분할 다듬기, 최소 오토마톤 구하기, 두 오토마톤이 같은 언어를 받아들이는지, partition refinement, Moore's algorithm, distinguishing word]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 상태가 n 개인 오토마톤에서 길이가 k 이하인 단어로 구별되지 않는 상태끼리 묶고 k 를 하나씩 늘리면, 묶음은 갈라지기만 하고 한 번 그대로이면 그 뒤로도 그대로이다. 그래서 구별되는 두 상태는 길이가 n − 2 이하인 단어로 구별되고, 상태가 n 개와 m 개인 두 오토마톤의 언어가 다르면 길이가 n + m − 2 이하인 단어가 둘을 가른다.
requires: [minimal-automaton, deterministic-finite-automaton, formal-language, short-words-decide-regular-languages, examples-of-finite-automata, equivalence-relation, operation-on-equivalence-classes, image-of-finite-set, disjoint-union-count, well-ordering-principle, prime-number, mathematical-induction]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "3절, p.9 (동치인 상태를 합쳐 최소 오토마톤을 얻는다는 설명); 1절, p.4, Exercise 6"
    checked: original
    note: "출처는 동치인 상태를 합쳐 가는 것이 다항 시간 알고리즘이 된다고 말하고 그 단계는 적지 않는다. (4)는 Exercise 6 의 길이의 한계 n₁n₂ 를 줄인 것이고, (1)–(4)의 증명은 이 항목에서 적었다."
  - ref: wingbrant-regular-languages-derivatives
    loc: "4.2절, p.33, Definition 27"
    checked: original
    note: "모든 단어를 보는 동치만 정의한다. 이 항목은 단어의 길이를 k 이하로 제한한 것에서 시작한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 끝의 경우와 무작위 오토마톤에서 진술을 다시 셈하고, 출처가 적지 않은 것에 관한 문장을 바로잡았다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
오토마톤과 $\hat{\delta}$는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이고, 상태의 언어 $L_q$와 구별된다는 말은 [[minimal-automaton|최소 오토마톤]]의 것이다. $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$가 상태가 $n$개인 결정적 유한 오토마톤이라 하자. 정수 $k \ge 0$과 $p, q \in Q$에 대하여, 길이가 $k$ 이하인 모든 $v \in \Sigma^*$에서 $\hat{\delta}(p, v) \in F$와 $\hat{\delta}(q, v) \in F$가 함께 성립하거나 함께 성립하지 않으면 $p \sim_k q$로 쓴다. $\sim_k$는 $Q$ 위의 [[equivalence-relation|동치관계]]이고, $p \sim_{k+1} q$이면 $p \sim_k q$이다.

1. (한 글자씩 늘리기) $p \sim_0 q$인 것은 정확히 $p$와 $q$가 둘 다 $F$의 원소이거나 둘 다 아닐 때이다. $k \ge 0$이면, $p \sim_{k+1} q$인 것은 정확히 $p \sim_k q$이고 모든 $a \in \Sigma$에서 $\delta(p, a) \sim_k \delta(q, a)$일 때이다.
2. (멈추면 끝) 어떤 $k \ge 0$에서 $\sim_{k+1}$과 $\sim_k$가 같은 관계이면, 모든 $l \ge k$에서 $\sim_l$과 $\sim_k$가 같은 관계이고, $p \sim_k q$인 것은 정확히 $L_p = L_q$일 때이다.
3. (구별하는 단어의 길이) $n \ge 2$이면, $p \sim_{n-2} q$인 것은 정확히 $L_p = L_q$일 때이다. 곧 구별되는 두 상태 $p$, $q$마다 $\hat{\delta}(p, v) \in F$와 $\hat{\delta}(q, v) \in F$ 가운데 정확히 하나가 성립하는 단어 $v$로서 $|v| \le n - 2$인 것이 있다.
4. (두 오토마톤) $\mathcal{B}$가 상태가 $m$개인 $\Sigma$ 위의 결정적 유한 오토마톤이라 하자. $L(\mathcal{A}) \ne L(\mathcal{B})$이면 두 언어 가운데 정확히 하나에 드는 단어로서 길이가 $n + m - 2$ 이하인 것이 있다.
:::

:::english
Automata and $\hat{\delta}$ are as in "deterministic finite automaton"; the language $L_q$ of a state and distinguishable states are as in "minimal automaton". Let $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$ be a deterministic finite automaton with $n$ states. For an integer $k \ge 0$ and $p, q \in Q$, write $p \sim_k q$ if, for every $v \in \Sigma^*$ of length at most $k$, either both or neither of $\hat{\delta}(p, v) \in F$ and $\hat{\delta}(q, v) \in F$ hold. Each $\sim_k$ is an equivalence relation on $Q$, and $p \sim_{k+1} q$ implies $p \sim_k q$.

1. (One letter more) $p \sim_0 q$ holds exactly when $p$ and $q$ are both in $F$ or both not in $F$. For $k \ge 0$, $p \sim_{k+1} q$ holds exactly when $p \sim_k q$ and $\delta(p, a) \sim_k \delta(q, a)$ for all $a \in \Sigma$.
2. (Once it stops, it is finished) If $\sim_{k+1}$ and $\sim_k$ are the same relation for some $k \ge 0$, then $\sim_l$ and $\sim_k$ are the same relation for all $l \ge k$, and $p \sim_k q$ holds exactly when $L_p = L_q$.
3. (Length of a distinguishing word) If $n \ge 2$, then $p \sim_{n-2} q$ holds exactly when $L_p = L_q$. That is, for any two distinguishable states $p$, $q$ there is a word $v$ with $|v| \le n - 2$ such that exactly one of $\hat{\delta}(p, v) \in F$ and $\hat{\delta}(q, v) \in F$ holds.
4. (Two automata) Let $\mathcal{B}$ be a deterministic finite automaton over $\Sigma$ with $m$ states. If $L(\mathcal{A}) \ne L(\mathcal{B})$, then there is a word of length at most $n + m - 2$ that belongs to exactly one of the two languages.
:::

## 직관

처음에는 상태를 끝 상태와 나머지, 두 무리로만 나눕니다. 그다음 글자를 하나 읽었을 때 서로 다른 무리로 가는 상태들을 갈라놓습니다. 갈라진 무리를 보고 다시 같은 일을 합니다. 반을 나눈 뒤 짝을 물어 가며 더 잘게 나누는 것과 같습니다. $k$번 나눈 뒤 같은 무리에 남은 두 상태가 $p \sim_k q$인 상태들입니다.

어느 단계에서 아무 무리도 갈라지지 않으면 그 뒤에도 갈라지지 않습니다. 다음 단계의 나누기는 지금의 무리만 보고 정해지기 때문입니다. 갈라질 때마다 무리의 수가 하나 이상 늘고 무리는 $n$개를 넘지 못하므로, 두 무리에서 시작하면 많아야 $n - 2$번 갈라지고 멈춥니다. 최소 오토마톤을 손으로 구하는 방법이기도 합니다. 도달 가능하지 않은 상태를 지우고, 멈출 때까지 나눈 뒤, 무리 하나를 상태 하나로 합칩니다.

## 증명

:::idea
동치류의 개수를 센다. $\sim_k$에서 $\sim_{k+1}$로 갈 때 관계가 달라지면 동치류가 적어도 하나 늘고, 동치류는 $n$개를 넘지 못한다.
:::

:::hint
$|v| \le k + 1$이고 $v \ne \varepsilon$이면 $v = av'$으로 쓰고 첫 글자를 먼저 읽어 봅시다.
:::

:::hint
(4)에서는 두 오토마톤을 나란히 놓아 상태가 $n + m$개인 오토마톤 하나로 봅시다.
:::

:::proof
**(1)** 길이가 $0$ 이하인 단어는 $\varepsilon$뿐이고 $\hat{\delta}(p, \varepsilon) = p$이므로 첫 문장이 성립한다. 길이가 $k + 1$ 이하인 단어는 $\varepsilon$이거나, $a \in \Sigma$와 길이가 $k$ 이하인 $v'$으로 $av'$ 꼴이다. 결정적 유한 오토마톤의 (2)에 의해 $\hat{\delta}(p, av') = \hat{\delta}(\delta(p, a), v')$이다. 그러므로 $p \sim_{k+1} q$인 것은 정확히 $p \sim_0 q$이고 모든 $a$에서 $\delta(p, a) \sim_k \delta(q, a)$일 때이다. $p \sim_{k+1} q$이면 $p \sim_k q$이고 $p \sim_k q$이면 $p \sim_0 q$이므로, 여기에서 $p \sim_0 q$를 $p \sim_k q$로 바꾸어도 같은 조건이다.

**(2)** (1)에 의해 $\sim_{l+1}$은 $\sim_l$과 $\delta$만으로 정해진다. 따라서 $\sim_{l+1}$과 $\sim_l$이 같은 관계이면 $\sim_{l+2}$와 $\sim_{l+1}$도 같은 관계이다. $l = k$에서 시작해 [[mathematical-induction|귀납법]]을 쓰면 모든 $l \ge k$에서 $\sim_l$은 $\sim_k$와 같다. $L_p = L_q$이면 모든 단어 $v$에서 $\hat{\delta}(p, v) \in F$와 $\hat{\delta}(q, v) \in F$가 함께 성립하거나 함께 성립하지 않으므로 $p \sim_k q$이다. 거꾸로 $p \sim_k q$이면 모든 $l \ge k$에서 $p \sim_l q$이다. 단어 $v$마다 $k$와 $|v|$ 가운데 작지 않은 것을 $l$로 하면 $v \in L_p$와 $v \in L_q$가 함께 성립하거나 함께 성립하지 않는다. 따라서 $L_p = L_q$이다.

**(3)** $\sim_k$의 동치류의 개수를 $c_k$라 하자. $q$에 그 동치류를 대응시키는 함수가 $Q$에서 동치류 전체의 집합으로의 전사이므로 [[image-of-finite-set|유한집합의 상]]의 (4)에 의해 $c_k \le n$이다. $p \sim_{k+1} q$이면 $p \sim_k q$이므로, [[operation-on-equivalence-classes|동치류 위의 연산]]의 (1)에 의해 $\sim_{k+1}$의 동치류에 그것을 포함하는 $\sim_k$의 동치류를 대응시키는 함수가 있고 이것은 전사이다. 그러므로 $c_k \le c_{k+1}$이다. $\sim_{k+1}$과 $\sim_k$가 다르면 $p \sim_k q$이지만 $p \sim_{k+1} q$가 아닌 $p$, $q$가 있어 이 전사가 단사가 아니므로, 유한집합의 상의 (3)에 의해 $c_k < c_{k+1}$, 곧 [[prime-number]]의 (Z1)에 의해 $c_k + 1 \le c_{k+1}$이다.

$0 \le k \le n - 2$인 어떤 $k$에서 $\sim_{k+1}$과 $\sim_k$가 같음을 보인다. $F = \emptyset$이거나 $F = Q$이면 모든 $p$, $q$에서 $p \sim_0 q$이므로 (1)에 의해 모든 $p$, $q$에서 $p \sim_1 q$이고, $k = 0$이 그런 수이다. 그 밖의 경우에는 $c_0 = 2$이다. $0 \le k \le n - 2$인 모든 $k$에서 두 관계가 다르다고 하면 $c_{n-1} \ge c_0 + (n - 1) = n + 1$이고, 이것은 $c_{n-1} \le n$에 어긋난다.

이런 $k$에 (2)를 쓰면 $k \le n - 2$이므로 $\sim_{n-2}$는 $\sim_k$와 같고, $p \sim_{n-2} q$인 것은 정확히 $L_p = L_q$일 때이다. 뒤 문장은 이것을 부정으로 적은 것이다.

**(4)** $\mathcal{B} = (Q', \Sigma, \delta', q_0', F')$이라 하자. $P = \{(0, q) : q \in Q\} \cup \{(1, q) : q \in Q'\}$은 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]에 의해 원소가 $n + m$개이다. $\gamma((0, q), a) = (0, \delta(q, a))$, $\gamma((1, q), a) = (1, \delta'(q, a))$로 두고, 처음 상태를 $(0, q_0)$, 끝 상태의 집합을 $\{(0, q) : q \in F\} \cup \{(1, q) : q \in F'\}$으로 하면 상태가 $n + m$개인 결정적 유한 오토마톤이다. 단어의 길이에 대한 귀납법으로 $\hat{\gamma}((0, q), v) = (0, \hat{\delta}(q, v))$, $\hat{\gamma}((1, q), v) = (1, \hat{\delta}'(q, v))$이다. 따라서 상태 $(0, q_0)$의 언어는 $L(\mathcal{A})$이고 $(1, q_0')$의 언어는 $L(\mathcal{B})$이다. 두 언어가 다르면 두 상태는 구별되고, $n + m \ge 2$이므로 (3)에 의해 길이가 $n + m - 2$ 이하인 단어가 둘을 구별한다. 그 단어는 두 언어 가운데 정확히 하나에 든다.
:::

## 예시와 반례

:::example[4 의 배수를 알아보는 오토마톤 줄이기]
[[examples-of-finite-automata|유한 오토마톤의 예]]의 (3)에서 $k = 4$인 오토마톤을 줄여 봅시다. 끝 상태는 $0$입니다.

| 상태 | $0$ | $1$ |
|---|---|---|
| $0$ | $0$ | $1$ |
| $1$ | $2$ | $3$ |
| $2$ | $0$ | $1$ |
| $3$ | $2$ | $3$ |

$\sim_0$의 무리는 $\{0\}$과 $\{1, 2, 3\}$입니다. 글자 $0$을 읽으면 $2$는 $\{0\}$으로 가고 $1$과 $3$은 $\{1, 2, 3\}$에 남으므로 $\sim_1$의 무리는 $\{0\}$, $\{2\}$, $\{1, 3\}$입니다. $1$과 $3$의 행은 똑같으므로 더 갈라지지 않습니다. 상태는 모두 도달 가능하므로 최소 오토마톤의 상태는 $3$개입니다. 이진 표기에서 $4$의 배수인지는 끝의 $0$이 몇 개인지만 보면 된다는 것과 맞습니다.
:::

:::example[길이의 한계에 이르는 오토마톤]
$n \ge 2$이고 $\Sigma = \{a\}$, 상태가 $0, 1, \dots, n - 1$이며 $\delta(i, a) = i + 1$($i < n - 1$), $\delta(n - 1, a) = n - 1$, $F = \{n - 1\}$이라 합시다. 상태 $0$과 $1$을 구별하는 가장 짧은 단어는 $a^{n-2}$입니다. $1$에서는 $n - 1$에 닿고 $0$에서는 $n - 2$에 있습니다. 그러므로 (3)의 $n - 2$는 더 줄일 수 없습니다.
:::

:::counterexample[무리의 수가 그대로인지는 한 단계만 보면 되지만]
무리가 갈라지다가 한 번 멈추면 끝이라는 것이 (2)입니다. 그러나 "두 상태가 이번에 갈라지지 않았다"는 것은 그 두 상태가 끝까지 함께 있다는 뜻이 아닙니다. 바로 앞의 예에서 $n = 5$이면 $0$과 $1$은 $\sim_0$, $\sim_1$, $\sim_2$에서 같은 무리에 있다가 $\sim_3$에서 갈라집니다. 모든 무리가 그대로인지 보아야 합니다.
:::

## 확인 질문

:::check[상태가 10 개와 20 개인 두 오토마톤의 언어가 같은지 보려면 길이가 얼마까지인 단어를 시험하면 될까요?]
(4)에 의해 $28$까지입니다. [[short-words-decide-regular-languages|짧은 단어로 정규언어 판정하기]]의 (3)은 길이가 $200$보다 작은 단어를 모두 보라고 했으므로 크게 줄었습니다. 곱 오토마톤 대신 두 오토마톤을 나란히 놓았기 때문입니다.
:::

:::check[상태가 2 개이고 끝 상태가 하나인 오토마톤에서 두 상태는 언제나 구별될까요?]
그렇습니다. $n = 2$이면 (3)의 한계는 $0$이고, 빈 단어 $\varepsilon$이 두 상태를 구별합니다. 한쪽은 끝 상태이고 다른 쪽은 아니기 때문입니다. 두 상태가 모두 도달 가능하면 최소 오토마톤입니다.
:::
