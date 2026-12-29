---
title: 정규언어의 여집합과 교집합
title_en: Boolean Operations on Regular Languages
aliases: [정규언어의 합집합, 곱 오토마톤, 정규언어의 닫힘 성질, product automaton, closure under complement, closure under intersection]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 끝 상태와 나머지 상태를 맞바꾸면 여집합의 오토마톤이 되고, 두 오토마톤을 나란히 돌리는 곱 오토마톤에서 끝 상태를 고르면 교집합, 합집합, 차집합의 오토마톤이 된다. 따라서 정규언어는 여집합과 유한 개의 합집합, 교집합에 닫혀 있다.
requires: [deterministic-finite-automaton, formal-language, string-of-symbols, set-operations, family-of-sets, cartesian-product, double-counting, finite-set, pigeonhole-principle, mathematical-induction]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "1절, p.3, Exercise 4, Proposition 1, p.4, Exercise 5; 3절, p.9, Exercise 15"
    checked: original
    note: "교집합은 출처의 증명(곱 오토마톤)과 같다. 여집합은 출처의 연습문제이다. 출처는 합집합을 드 모르간 법칙으로 얻고 곱 오토마톤으로 바로 보이는 것을 Exercise 5 로 남겼는데, 이 항목은 끝 상태의 집합 G 를 고르는 한 문장으로 교집합, 합집합, 차집합을 함께 보인다. 확인 질문 '드 모르간 법칙과 (1), 그리고 교집합만으로 합집합을 얻을 수 있을까요?'가 출처의 그 유도이다. 반례 '교집합의 오토마톤에 상태가 꼭 nm 개 필요한 것은 아니다'는 p.3 의 증명 뒤에서 묻는 것이고, Exercise 15 는 곱만큼의 상태가 꼭 필요한 두 언어를 다룬다."
  - ref: mathlib4-formal-languages
    loc: "Mathlib/Computability/DFA.lean:278 (accepts_compl), 307 (accepts_union), 336 (accepts_inter)"
    checked: original
    note: "여집합, 합집합, 교집합의 언어가 각각 한 정리로 있다."
  - ref: wingbrant-regular-languages-derivatives
    loc: "2.2절, Theorem 23, pp.21–22, Corollary 6, p.22"
    checked: original
    note: "(3)의 여집합과 불 연산에 대한 닫힘이다. 출처는 오토마톤 대신 왼쪽 몫들의 연립식에서 빈 단어가 드는지를 뒤집어 여집합을 얻고, 다른 연산은 합집합과 여집합으로 얻는다."
  - ref: coq-reglang
    loc: "dfa.v:94 (dfa_compl), 99 (dfa_compl_correct), 108 (dfa_op), 113 (dfa_op_correct), 127 (regular_inter)"
    checked: original
    note: "(1)은 dfa_compl_correct 이다. dfa_op 는 참과 거짓의 이항연산 하나를 골라 곱 오토마톤의 끝 상태를 정하며, (2)에서 G 를 고르는 것과 같은 방식이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
오토마톤, 정규언어, $\hat{\delta}$는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이고, 언어의 여집합은 [[formal-language|언어와 언어의 연산]]의 것이다. $\Sigma$가 알파벳이고 $\mathcal{A}_1 = (Q_1, \Sigma, \delta_1, q_1, F_1)$, $\mathcal{A}_2 = (Q_2, \Sigma, \delta_2, q_2, F_2)$가 같은 알파벳 $\Sigma$ 위의 결정적 유한 오토마톤이라 하자.

1. (여집합) 오토마톤 $(Q_1, \Sigma, \delta_1, q_1, Q_1 - F_1)$의 언어는 $\Sigma^* - L(\mathcal{A}_1)$이다.
2. (곱 오토마톤) $Q = Q_1 \times Q_2$, $q_0 = (q_1, q_2)$이고
   $$
   \delta((p, q), a) = (\delta_1(p, a), \delta_2(q, a))
   $$
   라 하자. 모든 $w \in \Sigma^*$와 $(p, q) \in Q$에서 $\hat{\delta}((p, q), w) = (\hat{\delta}_1(p, w), \hat{\delta}_2(q, w))$이다. $G \subseteq Q$이면 $(Q, \Sigma, \delta, q_0, G)$는 결정적 유한 오토마톤이고, 그 언어는 $(\hat{\delta}_1(q_1, w), \hat{\delta}_2(q_2, w)) \in G$인 $w$ 전체이다. 특히 $G$와 언어는 다음과 같이 짝이 된다.

   | $G$ | 언어 |
   |---|---|
   | $\{(p, q) : p \in F_1 \text{이고 } q \in F_2\}$ | $L(\mathcal{A}_1) \cap L(\mathcal{A}_2)$ |
   | $\{(p, q) : p \in F_1 \text{이거나 } q \in F_2\}$ | $L(\mathcal{A}_1) \cup L(\mathcal{A}_2)$ |
   | $\{(p, q) : p \in F_1 \text{이고 } q \notin F_2\}$ | $L(\mathcal{A}_1) - L(\mathcal{A}_2)$ |

   $Q_1$의 원소가 $n$개이고 $Q_2$의 원소가 $m$개이면 $Q$의 원소는 $nm$개이다.
3. (닫힘) $\Sigma$ 위의 정규언어 $L$, $M$에 대하여 $\Sigma^* - L$, $L \cap M$, $L \cup M$, $L - M$은 정규언어이다. $\mathcal{L}$이 $\Sigma$ 위의 정규언어들의 유한집합이면 $\Sigma^*$의 집합족으로 본 $\bigcup \mathcal{L}$과 $\bigcap \mathcal{L}$은 정규언어이다($\mathcal{L} = \emptyset$이면 각각 $\emptyset$과 $\Sigma^*$이다).
:::

:::english
Automata, regular languages and $\hat{\delta}$ are as in "deterministic finite automaton", and the complement of a language is as in "languages and operations on languages". Let $\Sigma$ be an alphabet and let $\mathcal{A}_1 = (Q_1, \Sigma, \delta_1, q_1, F_1)$ and $\mathcal{A}_2 = (Q_2, \Sigma, \delta_2, q_2, F_2)$ be deterministic finite automata over the same alphabet $\Sigma$.

1. (Complement) The language of the automaton $(Q_1, \Sigma, \delta_1, q_1, Q_1 - F_1)$ is $\Sigma^* - L(\mathcal{A}_1)$.
2. (Product automaton) Let $Q = Q_1 \times Q_2$, $q_0 = (q_1, q_2)$ and
   $$
   \delta((p, q), a) = (\delta_1(p, a), \delta_2(q, a)).
   $$
   For all $w \in \Sigma^*$ and $(p, q) \in Q$ we have $\hat{\delta}((p, q), w) = (\hat{\delta}_1(p, w), \hat{\delta}_2(q, w))$. If $G \subseteq Q$, then $(Q, \Sigma, \delta, q_0, G)$ is a deterministic finite automaton whose language consists of all $w$ with $(\hat{\delta}_1(q_1, w), \hat{\delta}_2(q_2, w)) \in G$. In particular $G$ and the languages are paired as follows.

   | $G$ | language |
   |---|---|
   | $\{(p, q) : p \in F_1 \text{ and } q \in F_2\}$ | $L(\mathcal{A}_1) \cap L(\mathcal{A}_2)$ |
   | $\{(p, q) : p \in F_1 \text{ or } q \in F_2\}$ | $L(\mathcal{A}_1) \cup L(\mathcal{A}_2)$ |
   | $\{(p, q) : p \in F_1 \text{ and } q \notin F_2\}$ | $L(\mathcal{A}_1) - L(\mathcal{A}_2)$ |

   If $Q_1$ has $n$ elements and $Q_2$ has $m$ elements, then $Q$ has $nm$ elements.
3. (Closure) If $L$ and $M$ are regular languages over $\Sigma$, then $\Sigma^* - L$, $L \cap M$, $L \cup M$ and $L - M$ are regular languages. If $\mathcal{L}$ is a finite set of regular languages over $\Sigma$, then $\bigcup \mathcal{L}$ and $\bigcap \mathcal{L}$, taken as for families of subsets of $\Sigma^*$, are regular languages (for $\mathcal{L} = \emptyset$ they are $\emptyset$ and $\Sigma^*$ respectively).
:::

## 직관

오토마톤이 단어를 다 읽으면 반드시 어떤 상태 하나에 있습니다. 끝 상태에 있으면 "예", 아니면 "아니요"입니다. 모든 단어에 답이 하나 있으므로, "예"와 "아니요"를 맞바꾸면 여집합을 알아보는 기계가 됩니다.

두 조건을 함께 확인하려면 두 기계를 나란히 놓고 같은 단어를 동시에 들려주면 됩니다. 오른손과 왼손으로 두 표를 각각 짚어 가는 것과 같습니다. 어느 순간의 모습은 두 상태의 짝 $(p, q)$로 정해지고, 짝의 개수도 유한하므로 이 둘을 합친 것도 유한 오토마톤입니다. 마지막에 두 답을 어떻게 합칠지는 끝 상태의 집합 $G$가 정합니다.

## 증명

:::idea
글자 하나를 읽는 규칙이 성분마다 따로 움직이면 단어를 읽는 것도 성분마다 따로 움직인다. 이것을 단어의 길이에 관한 귀납법으로 확인하고, 끝 상태의 정의를 풀어 쓴다.
:::

:::hint
$w$에서 성립하는 등식 $\hat{\delta}((p, q), w) = (\hat{\delta}_1(p, w), \hat{\delta}_2(q, w))$의 두 쪽에 글자 $a$를 하나 더 읽혀 봅시다.
:::

:::hint
정규언어가 유한 개일 때는 원소의 개수에 관한 귀납법을 씁니다. 언어가 하나도 없을 때부터 시작해야 합니다.
:::

:::proof
**(1)** $w \in \Sigma^*$이면 $\hat{\delta}_1(q_1, w)$는 $Q_1$의 원소이므로, 이것이 $Q_1 - F_1$의 원소인 것은 정확히 $F_1$의 원소가 아닐 때이다.

**(2)** $w$에 대한 귀납법([[string-of-symbols|기호열]]의 (7))으로 보인다. $w = \varepsilon$이면 두 쪽이 $(p, q)$이다. $w$에서 성립하면
$$
\begin{aligned}
&\hat{\delta}((p, q), wa) \\
&= \delta\bigl((\hat{\delta}_1(p, w), \hat{\delta}_2(q, w)), a\bigr) \\
&= \bigl(\delta_1(\hat{\delta}_1(p, w), a), \\
&\qquad \delta_2(\hat{\delta}_2(q, w), a)\bigr) \\
&= (\hat{\delta}_1(p, wa), \hat{\delta}_2(q, wa))
\end{aligned}
$$
이다. [[double-counting|두 가지로 세기]]의 (4)에 의해 $Q$는 원소가 $nm$개인 유한집합이므로 $(Q, \Sigma, \delta, q_0, G)$는 결정적 유한 오토마톤이고, 언어에 관한 문장은 $(p, q) = (q_1, q_2)$인 경우이다. $w \in L(\mathcal{A}_1)$인 것은 정확히 $\hat{\delta}_1(q_1, w) \in F_1$일 때이고 $\mathcal{A}_2$도 같으므로, 표의 세 줄은 교집합, 합집합, 차집합의 정의이다.

**(3)** 앞 문장은 (1)과 (2)이다. $\mathcal{L}$의 원소의 개수 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 뒤 문장을 보인다. $k = 0$이면 [[family-of-sets|집합족]]의 정의에 의해 $\bigcup \mathcal{L} = \emptyset$, $\bigcap \mathcal{L} = \Sigma^*$이고, 둘은 결정적 유한 오토마톤의 (6)에 의해 정규언어이다. $\mathcal{L}$의 원소가 $k + 1$개이면 $\mathcal{L} = \mathcal{L}' \cup \{M\}$이고 $\mathcal{L}'$의 원소는 $k$개이다. 집합족의 (7)과 (3)에 의해 $\bigcup \mathcal{L} = (\bigcup \mathcal{L}') \cup M$이고 $\bigcap \mathcal{L} = (\bigcap \mathcal{L}') \cap M$이므로 귀납 가정과 앞 문장에 의해 정규언어이다.
:::

## 예시와 반례

:::example[두 나머지를 함께 기억하기]
$\Sigma = \{a, b\}$에서 $a$가 짝수 번 나오고 $b$로 끝나는 단어를 알아봅시다. $\mathcal{A}_1$은 $|w|_a$를 $2$로 나눈 나머지를, $\mathcal{A}_2$는 마지막 글자가 $b$이면 $1$, 아니면 $0$을 상태로 갖습니다. 곱 오토마톤의 전이표는 다음과 같습니다.

| 상태 | $a$ | $b$ |
|---|---|---|
| $(0, 0)$ (처음) | $(1, 0)$ | $(0, 1)$ |
| $(0, 1)$ (끝) | $(1, 0)$ | $(0, 1)$ |
| $(1, 0)$ | $(0, 0)$ | $(1, 1)$ |
| $(1, 1)$ | $(0, 0)$ | $(1, 1)$ |

$aab$를 읽으면 $(0,0), (1,0), (0,0), (0,1)$로 가서 받아들이고, $ab$를 읽으면 $(0,0), (1,0), (1,1)$로 가서 받아들이지 않습니다. "둘 가운데 하나라도"로 바꾸려면 끝 상태를 $(0, 0)$, $(0, 1)$, $(1, 1)$로 고르면 되고 표는 그대로입니다.
:::

:::counterexample[교집합의 오토마톤에 상태가 꼭 nm 개 필요한 것은 아니다]
$\mathcal{A}_1$과 $\mathcal{A}_2$가 같은 오토마톤이고 상태가 $n \ge 2$개이면 곱 오토마톤의 상태는 $n^2$개이지만, 교집합은 $L(\mathcal{A}_1)$ 자신이므로 상태가 $n$개인 오토마톤으로 충분합니다. 이때 처음 상태 $(q_1, q_1)$에서 갈 수 있는 곳은 $(q, q)$ 꼴의 상태뿐입니다.
:::

:::counterexample[무한 개의 합집합]
단어 하나로 된 언어는 정규언어입니다. 예를 들어 상태가 $0, 1, \dots, n+1$이고 $a$를 읽을 때마다 상태가 하나씩 커지다가 $n + 1$에 머무는 $\{a\}$ 위의 오토마톤에서 끝 상태를 $n$으로 잡으면 $\{a^n\}$을 받아들입니다. 그런데 $\{a\}$ 위의 모든 언어는 이런 언어들의 합집합이고, 그 가운데 정규언어가 아닌 것이 있습니다. $S = \{a^{N^2} : N \ge 0\}$을 상태가 $n$개인 오토마톤이 받아들인다고 해 봅시다. $a^0, a^1, \dots, a^n$을 읽은 상태는 $n + 1$번 적히므로 [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $0 \le i < j \le n$이고 $a^i$와 $a^j$를 읽은 상태가 같은 $i, j$가 있습니다. $d = j - i$라 하면 $1 \le d \le n$이고, 두 단어 뒤에 $a^{n^2 - i}$를 더 읽어도 상태가 같으므로($n^2 \ge n \ge i$) $a^{n^2}$과 $a^{n^2 + d}$는 함께 받아들여집니다. 그런데 $n^2 < n^2 + d < (n + 1)^2$이므로 $n^2 + d$는 제곱수가 아니고, 모순입니다. 증명에서도 원소의 개수에 관한 귀납법이 유한집합에서만 끝에 닿습니다.
:::

## 확인 질문

:::check[두 정규언어 가운데 정확히 하나에만 드는 단어 전체도 정규언어일까요?]
그렇습니다. $(L - M) \cup (M - L)$이므로 (3)에서 바로 나옵니다. 곱 오토마톤에서는 $G$를 $p \in F_1$과 $q \in F_2$ 가운데 정확히 하나만 성립하는 $(p, q)$ 전체로 잡으면 됩니다.
:::

:::check[드 모르간 법칙과 (1), 그리고 교집합만으로 합집합을 얻을 수 있을까요?]
그렇습니다. $L \cup M = \Sigma^* - ((\Sigma^* - L) \cap (\Sigma^* - M))$입니다. 여집합을 만들 때 상태의 수가 그대로이므로 이 길로 얻는 오토마톤의 상태도 $nm$개이고, 실제로 (2)의 합집합 오토마톤과 같습니다.
:::
