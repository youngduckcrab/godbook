---
title: 마이힐–네로드 정리
title_en: Myhill–Nerode Theorem
aliases: [마이힐-네로드 정리, 마이힐 네로드 정리, 왼쪽 몫 오토마톤, 오토마톤의 상태의 수의 하한, Myhill-Nerode theorem, automaton of left quotients, state complexity]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 언어가 정규언어인 것은 정확히 왼쪽 몫이 유한 개일 때, 곧 언어에 관한 동치류가 유한 개일 때이다. 그때 왼쪽 몫 자신을 상태로 삼은 오토마톤이 그 언어를 받아들이고, 그 언어를 받아들이는 어떤 오토마톤도 상태가 그보다 적지 않다. 둘씩 구별되는 단어가 무한히 많으면 정규언어가 아니다.
requires: [nerode-equivalence, left-quotient-of-a-language, deterministic-finite-automaton, formal-language, string-of-symbols, finite-set, number-of-elements-is-unique, pigeonhole-principle, mathematical-induction, languages-that-are-not-regular, subset-of-finite-set, injective-surjective-bijective]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "3절, p.8, Corollary 1, Theorem 2와 그 증명 (pp.8–9); 4절, p.10, Corollary 2; 5절, p.12, Exercise 22 의 2"
    checked: original
    note: "출처는 동치류를 상태로 삼는다. 이 항목은 왼쪽 몫을 상태로 삼으며, 언어가 정하는 동치관계의 (3)에 의해 이름만 다른 오토마톤이다. (3)은 Corollary 2, 상태의 수의 하한은 Corollary 1 이다. 예시 '회문을 동치류로 보기'의 언어는 출처가 동치류의 방법으로 먼저 보이라고 하는 Exercise 22 의 2 이다."
  - ref: wingbrant-regular-languages-derivatives
    loc: "2.1절, Theorem 18, p.18, Theorem 22, p.20; 2.3절, pp.22–23, Theorem 24; p.23, Example 4; 4.3절, Theorem 30, pp.37–38"
    checked: original
    note: "출처는 정규언어의 왼쪽 몫이 유한 개라는 것을 언어를 만드는 연산의 수에 대한 귀납으로 보인다(Theorem 18). (2)처럼 왼쪽 몫을 상태로 삼는 구성은 Theorem 30 에 있다. Example 4 는 왼쪽 몫이 무한히 많다는 것으로 정규언어가 아님을 보이는 예이다."
  - ref: mathlib4-formal-languages
    loc: "Mathlib/Computability/MyhillNerode.lean:68 (toDFA), 90 (accepts_toDFA), 105 (isRegular_iff_finite_range_leftQuotient)"
    checked: original
    note: "왼쪽 몫을 상태로 삼는 구성과 증명이 (2), (3)과 같다."
  - ref: afp-formal-languages
    loc: "Myhill.thy:9 (Myhill_Nerode); Non_Regular_Languages.thy:88 (not_regular_langI)"
    checked: original
    note: "(3)의 동치류에 대한 문장이 Myhill_Nerode, (4)(ii)가 not_regular_langI 이다. 형식화의 정규언어는 정규표현식이 나타내는 언어이다."
  - ref: coq-reglang
    loc: "dfa.v:428 (residual_langP); myhill_nerode.v:150 (mg_to_dfa), 160 (mg_minimal)"
    checked: original
    note: "residual_langP 는 (4)(ii)에 해당한다. mg_to_dfa 는 동치류를 상태로 삼는 오토마톤이고 mg_minimal 은 그 상태의 수가 가장 작다는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 끝의 경우와 무작위 오토마톤에서 진술을 다시 셈하고, 출처가 적지 않은 것에 관한 문장을 바로잡았다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
왼쪽 몫 $u^{-1}L$은 [[left-quotient-of-a-language|왼쪽 몫 언어]]의 것이고, $\equiv_L$, 구별한다는 말, 왼쪽 몫 전체의 집합 $\mathcal{Q}_L$은 [[nerode-equivalence|언어가 정하는 동치관계]]의 것이다. 오토마톤, $\hat{\delta}$, 정규언어는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이다. $\Sigma$가 알파벳이고 $L$이 $\Sigma$ 위의 언어라 하자.

1. (상태의 수의 하한) $L$이 정규언어이면 $\mathcal{Q}_L$은 유한집합이고, $L$을 받아들이는 결정적 유한 오토마톤의 상태는 $|\mathcal{Q}_L|$개 이상이다.
2. (왼쪽 몫 오토마톤) $\mathcal{Q}_L$이 유한집합이라 하자. $M \in \mathcal{Q}_L$과 $a \in \Sigma$에서 $\delta_L(M, a) = a^{-1}M$으로, $F_L = \{M \in \mathcal{Q}_L : \varepsilon \in M\}$으로 두면
   $$
   \mathcal{A}_L = (\mathcal{Q}_L, \Sigma, \delta_L, L, F_L)
   $$
   은 결정적 유한 오토마톤이다. 모든 $M \in \mathcal{Q}_L$과 $w \in \Sigma^*$에서 $\hat{\delta}_L(M, w) = w^{-1}M$이고, $L(\mathcal{A}_L) = L$이다. $\mathcal{A}_L$을 $L$의 **왼쪽 몫 오토마톤**이라 한다.
3. (판정) $L$이 정규언어인 것은 정확히 $\mathcal{Q}_L$이 유한집합일 때이고, 이것은 정확히 $\equiv_L$의 동치류 전체의 집합 $\Sigma^*/{\equiv_L}$이 유한집합일 때이다. 이때 $|\mathcal{Q}_L| = |\Sigma^*/{\equiv_L}|$은 $L$을 받아들이는 결정적 유한 오토마톤의 상태의 수 가운데 가장 작은 것이다.
4. (둘씩 구별되는 단어) $S \subseteq \Sigma^*$이고, $u \ne v$인 모든 $u, v \in S$에 대하여 $u$와 $v$를 $L$에 관하여 구별하는 단어가 있다고 하자.
   - (i) $S$가 원소를 $k$개 갖는 유한집합이면, $L$을 받아들이는 결정적 유한 오토마톤의 상태는 $k$개 이상이다.
   - (ii) $S$가 무한집합이면 $L$은 정규언어가 아니다.
:::

:::english
The left quotient $u^{-1}L$ is as in "left quotient of a language"; $\equiv_L$, the word "distinguish" and the set $\mathcal{Q}_L$ of all left quotients are as in "the equivalence relation of a language". Automata, $\hat{\delta}$ and regular languages are as in "deterministic finite automaton". Let $\Sigma$ be an alphabet and $L$ a language over $\Sigma$.

1. (A lower bound on the number of states) If $L$ is regular, then $\mathcal{Q}_L$ is a finite set, and every deterministic finite automaton accepting $L$ has at least $|\mathcal{Q}_L|$ states.
2. (The left quotient automaton) Suppose $\mathcal{Q}_L$ is a finite set. Put $\delta_L(M, a) = a^{-1}M$ for $M \in \mathcal{Q}_L$ and $a \in \Sigma$, and $F_L = \{M \in \mathcal{Q}_L : \varepsilon \in M\}$. Then
   $$
   \mathcal{A}_L = (\mathcal{Q}_L, \Sigma, \delta_L, L, F_L)
   $$
   is a deterministic finite automaton. We have $\hat{\delta}_L(M, w) = w^{-1}M$ for all $M \in \mathcal{Q}_L$ and $w \in \Sigma^*$, and $L(\mathcal{A}_L) = L$. We call $\mathcal{A}_L$ the **left quotient automaton** of $L$.
3. (Criterion) $L$ is regular exactly when $\mathcal{Q}_L$ is a finite set, which holds exactly when the set $\Sigma^*/{\equiv_L}$ of equivalence classes of $\equiv_L$ is finite. In that case $|\mathcal{Q}_L| = |\Sigma^*/{\equiv_L}|$ is the least number of states of a deterministic finite automaton accepting $L$.
4. (Pairwise distinguished words) Let $S \subseteq \Sigma^*$ and suppose that for all $u, v \in S$ with $u \ne v$ there is a word distinguishing $u$ and $v$ with respect to $L$.
   - (i) If $S$ is a finite set with $k$ elements, then every deterministic finite automaton accepting $L$ has at least $k$ states.
   - (ii) If $S$ is infinite, then $L$ is not regular.
:::

## 직관

언어를 바르게 알아보려면 동치류의 수만큼은 기억해야 한다는 것을 앞 항목에서 보았습니다. 이 정리는 그만큼이면 충분하다고 말합니다. 기억해야 할 것이 유한 가지뿐이면 그 가짓수를 그대로 상태로 삼으면 됩니다.

상태에 붙일 이름으로 가장 자연스러운 것은 "앞으로 무엇이 오면 받아들일 것인가"입니다. $u$를 읽은 뒤에 받아들일 단어 전체가 $u^{-1}L$입니다. 처음에는 $L$ 자체를 기다립니다. 글자 $a$가 오면 $L$의 단어 가운데 $a$로 시작하는 것만 남기고 그 $a$를 떼어 낸 $a^{-1}L$을 기다립니다. 다 읽었을 때 기다리는 것 가운데 빈 단어가 있으면 받아들입니다. 할 일 목록에서 끝낸 일을 하나씩 지워 가다가 "여기서 멈추어도 된다"가 목록에 있는지 보는 것과 같습니다.

(4)는 정규언어가 아님을 보이는 가장 간단한 방법입니다. 둘씩 구별되는 단어를 무한히 많이 찾으면 됩니다. 펌핑 보조정리와 달리 이 방법은 (3)에 의해 정규언어가 아닌 모든 언어에 통합니다.

## 증명

:::idea
언어를 상태로 쓴다. 상태 $M$에서 $a$를 읽으면 $a^{-1}M$으로 간다. 왼쪽 몫을 거듭 취하는 규칙이 그대로 $\hat{\delta}_L$의 규칙이다.
:::

:::hint
$a^{-1}(u^{-1}L) = (ua)^{-1}L$이므로 $\delta_L$의 값은 다시 $\mathcal{Q}_L$의 원소입니다.
:::

:::hint
(4)에서는 $u \in S$에 $u^{-1}L$을 대응시키는 함수가 단사인지 봅시다.
:::

:::proof
**(1)** 왼쪽 몫 언어의 (5)이다.

**(2)** $M = u^{-1}L \in \mathcal{Q}_L$이면 왼쪽 몫 언어의 (1)에 의해 $a^{-1}M = (ua)^{-1}L \in \mathcal{Q}_L$이므로 $\delta_L$은 $\mathcal{Q}_L \times \Sigma$에서 $\mathcal{Q}_L$로의 함수이다. $L = \varepsilon^{-1}L \in \mathcal{Q}_L$이다. $\mathcal{Q}_L$이 유한집합이므로 $\mathcal{A}_L$은 결정적 유한 오토마톤이다.

$\hat{\delta}_L(M, w) = w^{-1}M$을 $w$의 길이에 대한 [[mathematical-induction|귀납법]]으로 보인다. $w = \varepsilon$이면 두 쪽 다 $M$이다. $w$에서 맞으면 $a \in \Sigma$에 대하여
$$
\begin{aligned}
\hat{\delta}_L(M, wa) &= \delta_L(w^{-1}M, a) \\
&= a^{-1}(w^{-1}M) \\
&= (wa)^{-1}M
\end{aligned}
$$
이다. 마지막 등식은 왼쪽 몫 언어의 (1)이다. 이제 $w \in L(\mathcal{A}_L)$인 것은 정확히 $w^{-1}L \in F_L$, 곧 $\varepsilon \in w^{-1}L$일 때이고, 왼쪽 몫 언어의 (1)에 의해 정확히 $w \in L$일 때이다.

**(3)** $L$이 정규언어이면 (1)에 의해 $\mathcal{Q}_L$은 유한집합이다. $\mathcal{Q}_L$이 유한집합이면 (2)에 의해 $L = L(\mathcal{A}_L)$은 정규언어이다. 언어가 정하는 동치관계의 (3)의 전단사에 의해 $\mathcal{Q}_L$이 유한집합인 것은 정확히 $\Sigma^*/{\equiv_L}$이 유한집합일 때이고, 그때 두 집합의 원소의 개수는 같다. $\mathcal{A}_L$은 $L$을 받아들이고 상태가 $|\mathcal{Q}_L|$개이며, (1)에 의해 이보다 상태가 적은 것은 없다.

**(4)** $u \in S$에 $u^{-1}L$을 대응시키는 함수 $S \to \mathcal{Q}_L$을 생각한다. $u, v \in S$이고 $u \ne v$이면 $u \equiv_L v$가 아니므로 $u^{-1}L \ne v^{-1}L$이다. 곧 이 함수는 단사이다. $L$이 정규언어라 하고 상태가 $n$개인 결정적 유한 오토마톤이 $L$을 받아들인다고 하자. (1)에 의해 $\mathcal{Q}_L$은 유한집합이고 $|\mathcal{Q}_L| \le n$이다. $S$에서 $\mathcal{Q}_L$의 부분집합인 상으로의 [[injective-surjective-bijective|전단사]]가 있고 그 상은 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이므로, $S$도 유한집합이다([[finite-set|유한집합]]의 (F3), (F4)). 따라서 $S$가 무한집합이면 $L$은 정규언어가 아니고, 이것이 (ii)이다. $S$의 원소가 $k$개이면 [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $k \le |\mathcal{Q}_L| \le n$이고, 이것이 (i)이다.
:::

## 예시와 반례

:::example[ab 로 끝나는 단어의 왼쪽 몫 오토마톤]
$\Sigma = \{a, b\}$이고 $L$이 $ab$로 끝나는 단어 전체라 합시다. $L$에서 시작해 글자를 하나씩 떼면 새로운 언어가 두 번 나오고 멈춥니다.

| 상태 | $a$ | $b$ | $\varepsilon$을 갖는가 |
|---|---|---|---|
| $L$ | $L \cup \{b\}$ | $L$ | 아니요 |
| $L \cup \{b\}$ | $L \cup \{b\}$ | $L \cup \{\varepsilon\}$ | 아니요 |
| $L \cup \{\varepsilon\}$ | $L \cup \{b\}$ | $L$ | 예 |

예를 들어 $a^{-1}L$은 $av$가 $ab$로 끝나는 $v$ 전체인데, $v$가 스스로 $ab$로 끝나거나 $v = b$입니다. 세 언어는 서로 다르므로 이 언어를 받아들이는 오토마톤에는 상태가 적어도 $3$개 있어야 하고, 위의 표가 상태가 $3$개인 오토마톤입니다.
:::

:::example[회문을 동치류로 보기]
$\Sigma = \{a, b\}$ 위의 회문 전체의 언어를 $L$이라 합시다. $u_i = a^i b$로 두면 $i \ne j$일 때 $u_i a^i = a^i b a^i$는 회문이고 $u_j a^i = a^j b a^i$는 회문이 아닙니다. 따라서 $S = \{a^i b : i \ge 0\}$의 단어는 둘씩 구별되고, (4)(ii)에 의해 $L$은 정규언어가 아닙니다. [[languages-that-are-not-regular|정규언어가 아닌 언어]]의 (4)에서는 같은 것을 펌핑 보조정리로 보였습니다.
:::

:::counterexample[이웃한 단어만 구별되어서는 모자란다]
$\Sigma = \{a\}$이고 $L$이 길이가 짝수인 단어 전체라 합시다. $a^i$와 $a^{i+1}$은 $\varepsilon$이 구별하므로, 무한 집합 $\{a^i : i \ge 0\}$에서 이웃한 두 단어는 모두 구별됩니다. 그러나 $L$은 정규언어입니다. (4)는 집합의 서로 다른 두 단어를 어떻게 잡아도 구별되어야 한다고 말합니다. $a^0$과 $a^2$은 구별되지 않습니다.
:::

## 확인 질문

:::check[k 가 0 이상인 정수일 때 단어 하나로 된 언어 {aᵏ} 를 받아들이려면 상태가 적어도 몇 개 필요할까요?]
$\Sigma = \{a\}$이면 $k + 2$개입니다. $0 \le i \le k$에서 $a^i$의 왼쪽 몫은 $\{a^{k-i}\}$이고, $i > k$이면 $\emptyset$입니다. 모두 $k + 2$개의 서로 다른 언어입니다.
:::

:::check[상태가 7 개인 오토마톤이 L 을 받아들이고 L 의 왼쪽 몫은 4 개입니다. 무엇을 알 수 있을까요?]
상태가 $4$개인 오토마톤으로도 $L$을 받아들일 수 있고, 상태가 $3$개인 오토마톤으로는 받아들일 수 없습니다. 주어진 오토마톤에는 도달되지 않는 상태가 있거나, 뒤에 무엇을 읽어도 답이 같은 두 상태가 있습니다.
:::
