---
title: 짧은 단어로 정규언어 판정하기
title_en: Short Words Decide Regular Languages
aliases: [짧은 단어로 도달하기, 정규언어가 비어 있는지 판정하기, 두 정규언어가 같은지 판정하기, emptiness of regular languages, equivalence of finite automata]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 상태가 n 개인 오토마톤에서 한 상태에서 다른 상태로 갈 수 있으면 길이가 n 보다 작은 단어로 갈 수 있다. 그래서 언어가 비어 있는지, 단어 전체인지는 길이가 n 보다 작은 단어만 보고 알 수 있고, 상태가 n 개와 m 개인 두 오토마톤의 언어가 포함 관계에 있는지, 같은지는 길이가 nm 보다 작은 단어만 보고 알 수 있다.
requires: [boolean-operations-on-regular-languages, deterministic-finite-automaton, formal-language, string-of-symbols, pigeonhole-principle, well-ordering-principle]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "1절, p.4, Exercise 6"
    checked: original
    note: "(3)(ii), 곧 두 언어가 다르면 길이가 n₁n₂ 보다 작은 단어로 구별된다는 것이 출처의 연습문제이고 풀이는 없다. 증명은 가장 짧은 단어의 달림에 비둘기집 원리를 쓰고 곱 오토마톤에 옮긴 것이다."
  - ref: mathlib4-formal-languages
    loc: "Mathlib/Computability/DFA.lean:128 (evalFrom_split)"
    checked: original
    note: "길이가 상태의 수 이상인 단어를 읽으면 되풀이되는 상태가 있어 단어를 셋으로 나눌 수 있다는 보조정리이다. (1)의 증명이 같은 생각을 쓴다."
  - ref: coq-reglang
    loc: "dfa.v:178 (exseqP), 233 (dfa_inhabP), 238 (dfa_emptyP), 250 (dfa_equiv_correct), 261 (dfa_incl_correct)"
    checked: original
    note: "exseqP 는 되풀이되는 값 사이를 잘라 내어, 찾는 단어가 있으면 길이가 상태의 수 이하인 것이 있음을 보인다. 이 항목의 (1), (2)는 상태의 수보다 작은 길이로 적는다. 포함과 같음은 형식화도 곱 오토마톤의 언어가 비어 있는지로 바꾸어 판정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
오토마톤, $\hat{\delta}$, 정규언어는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이다. $\Sigma$가 알파벳이고 $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$, $\mathcal{B}$가 $\Sigma$ 위의 결정적 유한 오토마톤이며, $\mathcal{A}$의 상태가 $n$개, $\mathcal{B}$의 상태가 $m$개라 하자.

1. (짧은 단어로 가기) $p, q \in Q$이고 $\hat{\delta}(p, w) = q$인 $w \in \Sigma^*$가 있으면, 그런 $w$ 가운데 $|w| < n$인 것이 있다. 특히 도달 가능한 상태는 길이가 $n$보다 작은 단어로 도달된다.
2. (비어 있는가, 전체인가)
   - (i) $L(\mathcal{A}) \ne \emptyset$인 것은 정확히 $L(\mathcal{A})$가 길이가 $n$보다 작은 단어를 가질 때이다.
   - (ii) $L(\mathcal{A}) = \Sigma^*$인 것은 정확히 길이가 $n$보다 작은 $\Sigma$ 위의 단어가 모두 $L(\mathcal{A})$의 원소일 때이다.
3. (포함되는가, 같은가)
   - (i) $L(\mathcal{A}) \subseteq L(\mathcal{B})$인 것은 정확히 길이가 $nm$보다 작은 $L(\mathcal{A})$의 단어가 모두 $L(\mathcal{B})$의 원소일 때이다.
   - (ii) $L(\mathcal{A}) = L(\mathcal{B})$인 것은 정확히 길이가 $nm$보다 작은 모든 단어 $w$에서 $w \in L(\mathcal{A})$와 $w \in L(\mathcal{B})$가 함께 성립하거나 함께 성립하지 않을 때이다.
:::

:::english
Automata, $\hat{\delta}$ and regular languages are as in "deterministic finite automaton". Let $\Sigma$ be an alphabet and let $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$ and $\mathcal{B}$ be deterministic finite automata over $\Sigma$, where $\mathcal{A}$ has $n$ states and $\mathcal{B}$ has $m$ states.

1. (Going by a short word) If $p, q \in Q$ and $\hat{\delta}(p, w) = q$ for some $w \in \Sigma^*$, then there is such a $w$ with $|w| < n$. In particular a reachable state is reached by a word of length less than $n$.
2. (Empty, or everything)
   - (i) $L(\mathcal{A}) \ne \emptyset$ exactly when $L(\mathcal{A})$ contains a word of length less than $n$.
   - (ii) $L(\mathcal{A}) = \Sigma^*$ exactly when every word over $\Sigma$ of length less than $n$ is in $L(\mathcal{A})$.
3. (Inclusion and equality)
   - (i) $L(\mathcal{A}) \subseteq L(\mathcal{B})$ exactly when every word of $L(\mathcal{A})$ of length less than $nm$ is in $L(\mathcal{B})$.
   - (ii) $L(\mathcal{A}) = L(\mathcal{B})$ exactly when, for every word $w$ of length less than $nm$, either both or neither of $w \in L(\mathcal{A})$ and $w \in L(\mathcal{B})$ hold.
:::

## 직관

방이 $n$개인 미로에서 어떤 방으로 가는 길이 있다면, 같은 방을 두 번 지나지 않는 길도 있습니다. 두 번 지났다면 그 사이에 돌아온 부분을 잘라 내면 되기 때문입니다. 방을 두 번 지나지 않는 길은 처음 방을 포함해 많아야 $n$개의 방을 지나므로 옮겨 다닌 횟수는 $n - 1$ 이하입니다. 오토마톤에서 방은 상태이고, 옮겨 다닌 횟수는 읽은 글자의 수입니다.

그래서 언어가 비어 있는지를 알려고 무한히 많은 단어를 시험할 필요가 없습니다. 길이가 $n$보다 작은 단어만 읽혀 보면 됩니다. 두 오토마톤을 견줄 때는 곱 오토마톤을 만들어 "한쪽만 받아들이는 단어가 있는가"라는, 비어 있는지의 물음으로 바꿉니다. 상태가 $nm$개이므로 길이 $nm$보다 작은 단어까지 보면 됩니다.

## 증명

:::idea
가장 짧은 단어를 잡는다. 길이가 $n$ 이상이면 읽는 동안 같은 상태에 두 번 있게 되고, 그 사이에 읽은 부분을 빼면 더 짧은 단어가 된다.
:::

:::hint
길이가 $n$ 이상인 단어의 달림 $p_0, p_1, \dots$에서 처음 $n + 1$개를 보고 비둘기집 원리를 써 봅시다.
:::

:::hint
(3)은 $L(\mathcal{A}) - L(\mathcal{B})$를 받아들이는 곱 오토마톤에 (2)를 쓰면 됩니다.
:::

:::proof
**(1)** 정수 $l \ge 0$ 가운데 $\hat{\delta}(p, w) = q$인 길이 $l$인 $w$가 있는 것의 집합은 비어 있지 않으므로 [[well-ordering-principle|정렬 원리]]에 의해 가장 작은 원소 $l$을 갖는다. $w = a_1 \cdots a_l$이 그런 단어이고 $p_0, \dots, p_l$이 $w$에서 $p$부터의 달림이라 하자. $l \ge n$이라 하자. $i \in \{0, 1, \dots, n\}$에 $p_i$를 대응시키는 함수는 원소가 $n + 1$개인 집합에서 원소가 $n$개인 집합 $Q$로 가므로, [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $p_i = p_j$이고 $0 \le i < j \le n$인 $i, j$가 있다. $u = a_1 \cdots a_i$, $v = a_{j+1} \cdots a_l$이라 하자. 결정적 유한 오토마톤의 (3)과 (1)에 의해
$$
\begin{aligned}
\hat{\delta}(p, uv) &= \hat{\delta}(p_i, v) = \hat{\delta}(p_j, v) \\
&= \hat{\delta}(p, a_1 \cdots a_j v) \\
&= \hat{\delta}(p, w) = q
\end{aligned}
$$
이다. $|uv| = i + (l - j) < l$이므로 $l$이 가장 작다는 것에 어긋난다. 따라서 $l < n$이다. 도달 가능한 상태에 관한 문장은 $p = q_0$인 경우이다.

**(2)** (i) $w \in L(\mathcal{A})$이면 $q = \hat{\delta}(q_0, w) \in F$이고, (1)에 의해 $\hat{\delta}(q_0, w') = q$이고 $|w'| < n$인 $w'$이 있어 $w' \in L(\mathcal{A})$이다. 거꾸로는 분명하다. (ii) [[boolean-operations-on-regular-languages|정규언어의 여집합과 교집합]]의 (1)에 의해 $\Sigma^* - L(\mathcal{A})$는 상태가 $n$개인 오토마톤의 언어이다. (i)을 여기에 쓰면 $\Sigma^* - L(\mathcal{A}) = \emptyset$인 것은 정확히 이 언어에 길이가 $n$보다 작은 단어가 없을 때이다.

**(3)** (i) $L(\mathcal{A}) \subseteq L(\mathcal{B})$인 것은 정확히 $L(\mathcal{A}) - L(\mathcal{B}) = \emptyset$일 때이다. 정규언어의 여집합과 교집합의 (2)에 의해 이 차집합은 상태가 $nm$개인 오토마톤의 언어이므로, (2)(i)에 의해 이것은 정확히 $L(\mathcal{A}) - L(\mathcal{B})$에 길이가 $nm$보다 작은 단어가 없을 때이다. (ii) 두 언어가 같은 것은 정확히 서로를 포함할 때이므로 (i)을 두 방향으로 쓴다. $\mathcal{B}$와 $\mathcal{A}$를 바꾸어도 상태의 수의 곱은 $nm$이다.
:::

## 예시와 반례

:::example[상태가 하나인 오토마톤]
$n = 1$이면 길이가 $1$보다 작은 단어는 $\varepsilon$뿐입니다. 상태가 하나이면 모든 단어를 같은 상태로 읽으므로, $\varepsilon$을 받아들이면 언어는 $\Sigma^*$이고 아니면 $\emptyset$입니다. (2)가 말하는 그대로입니다.
:::

:::counterexample[길이가 n − 1 인 단어까지 보아야 한다]
$\Sigma = \{a\}$, $Q = \{0, 1, \dots, n-1\}$이고 $\delta(r, a)$를 $r + 1$을 $n$으로 나눈 나머지, $q_0 = 0$, $F = \{n - 1\}$이라 합시다. 받아들여지는 가장 짧은 단어는 $a^{n-1}$입니다. 그러므로 (2)(i)에서 "길이가 $n$보다 작은"을 "길이가 $n - 1$보다 작은"으로 바꿀 수 없습니다.
:::

:::counterexample[길이가 nm − 1 인 단어에서야 구별되는 두 언어]
$\Sigma = \{a\}$이고 $\mathcal{A}$가 길이가 홀수인 단어를($n = 2$), $\mathcal{B}$가 길이를 $3$으로 나눈 나머지가 $2$가 아닌 단어를($m = 3$) 받아들인다고 합시다. $L(\mathcal{A}) - L(\mathcal{B})$의 단어는 길이가 홀수이면서 $3$으로 나눈 나머지가 $2$인 것입니다. $2$는 짝수이고 그다음은 $5$이므로 가장 짧은 것은 $a^5$이고, $5 = nm - 1$입니다. 길이가 $5$보다 작은 단어만 보면 $L(\mathcal{A}) \subseteq L(\mathcal{B})$라고 잘못 답하게 됩니다.
:::

## 확인 질문

:::check[글자가 2 개이고 상태가 10 개인 오토마톤의 언어가 비어 있는지 보려면 단어를 몇 개까지 읽혀 보면 될까요?]
길이가 $0$부터 $9$까지인 단어이므로 $1 + 2 + 4 + \cdots + 2^9 = 1023$개입니다. 유한하지만 상태가 늘면 금방 많아집니다. 처음 상태에서 시작해 한 글자로 갈 수 있는 상태를 거듭 모으면, 상태가 $10$개이므로 훨씬 적은 일로 도달 가능한 상태를 모두 찾을 수 있습니다.
:::

:::check[(1)의 증명에서 자른 뒤의 단어도 같은 상태로 가는 까닭은 무엇일까요?]
$p_i = p_j$이기 때문입니다. $u$를 읽은 뒤의 상태와 $a_1 \cdots a_j$를 읽은 뒤의 상태가 같으므로, 그 뒤에 같은 $v$를 읽으면 같은 곳에 닿습니다. 오토마톤이 그 사이에 한 바퀴 돈 것을 기억하지 못한다는 성질을 쓴 것입니다.
:::
