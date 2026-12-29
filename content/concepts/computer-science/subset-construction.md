---
title: 부분집합 구성
title_en: Subset Construction
aliases: [비결정적 오토마톤의 결정화, 멱집합 구성, powerset construction, determinization]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 비결정적 유한 오토마톤이 단어를 읽은 뒤 있을 수 있는 상태 전체의 집합을 한 상태로 보면, 같은 언어를 받아들이는 결정적 유한 오토마톤이 된다. 따라서 비결정적 유한 오토마톤의 언어는 정확히 정규언어이고, 상태가 n 개이면 결정적 오토마톤의 상태는 2ⁿ 개로 충분하다.
requires: [nondeterministic-finite-automaton, deterministic-finite-automaton, string-of-symbols, power-set, number-of-functions]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "2절, p.5, Theorem 1; p.6, Exercise 9"
    checked: original
    note: "구성은 출처와 같다. 출처는 상태의 집합이 읽은 뒤 있을 수 있는 상태 전체라는 것을 말로 설명하고, 이 항목은 아무 부분집합 T 에서 시작하는 꼴 (1)로 적어 단어에 대한 귀납법으로 증명한다. 반례 '부분집합의 모든 원소가 끝 상태일 필요는 없다'와 관계있는 것으로, Exercise 9 는 모든 계산이 끝 상태에서 끝나야 받아들이는 기계를 다룬다."
  - ref: mathlib4-formal-languages
    loc: "Mathlib/Computability/NFA.lean:307 (toDFA), 313 (toDFA_correct)"
    checked: original
    note: "(2)의 언어가 같다는 문장에 해당한다."
  - ref: coq-reglang
    loc: "nfa.v:102 (nfa_to_dfa), 108 (nfa_to_dfa_correct)"
    checked: original
    note: "구성이 같다. 형식화도 처음의 부분집합을 아무 것으로나 둔 꼴을 단어에 대한 귀납법으로 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
비결정적 유한 오토마톤과 $R_w$는 [[nondeterministic-finite-automaton|비결정적 유한 오토마톤]]의 것이고, $\hat{\delta}$와 정규언어는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이다. $\mathscr{P}(Q)$는 [[power-set|멱집합]]이다. $\mathcal{N} = (Q, \Sigma, E, I, F)$가 비결정적 유한 오토마톤이라 하고, $T \subseteq Q$와 $a \in \Sigma$에 대하여
$$
\begin{aligned}
\delta(T, a) = \{&q \in Q : (p, a, q) \in E \text{인} \\
&p \in T \text{가 있다}\}
\end{aligned}
$$
로, $\mathcal{F} = \{T \subseteq Q : T \cap F \ne \emptyset\}$로 두자.

1. $\mathcal{D} = (\mathscr{P}(Q), \Sigma, \delta, I, \mathcal{F})$는 결정적 유한 오토마톤이고, 모든 $T \subseteq Q$와 $w \in \Sigma^*$에서
   $$
   \begin{aligned}
   &\hat{\delta}(T, w) \\
   &\quad = \{q \in Q : (p, q) \in R_w \\
   &\qquad \text{인 } p \in T \text{가 있다}\}
   \end{aligned}
   $$
   이다.
2. $L(\mathcal{D}) = L(\mathcal{N})$이다. $Q$의 원소가 $n$개이면 $\mathcal{D}$의 상태는 $2^n$개이다.
3. $\Sigma$ 위의 언어 $L$이 정규언어인 것은 정확히 $L = L(\mathcal{N})$인 비결정적 유한 오토마톤 $\mathcal{N}$이 있을 때이다.
:::

:::english
Nondeterministic finite automata and $R_w$ are as in "nondeterministic finite automaton", and $\hat{\delta}$ and regular languages are as in "deterministic finite automaton". $\mathscr{P}(Q)$ is the power set. Let $\mathcal{N} = (Q, \Sigma, E, I, F)$ be a nondeterministic finite automaton, and for $T \subseteq Q$ and $a \in \Sigma$ put
$$
\begin{aligned}
\delta(T, a) = \{&q \in Q : (p, a, q) \in E \\
&\text{for some } p \in T\}
\end{aligned}
$$
and $\mathcal{F} = \{T \subseteq Q : T \cap F \ne \emptyset\}$.

1. $\mathcal{D} = (\mathscr{P}(Q), \Sigma, \delta, I, \mathcal{F})$ is a deterministic finite automaton, and for all $T \subseteq Q$ and $w \in \Sigma^*$
   $$
   \begin{aligned}
   &\hat{\delta}(T, w) \\
   &\quad = \{q \in Q : (p, q) \in R_w \\
   &\qquad \text{for some } p \in T\}.
   \end{aligned}
   $$
2. $L(\mathcal{D}) = L(\mathcal{N})$. If $Q$ has $n$ elements, then $\mathcal{D}$ has $2^n$ states.
3. A language $L$ over $\Sigma$ is regular exactly when there is a nondeterministic finite automaton $\mathcal{N}$ with $L = L(\mathcal{N})$.
:::

## 직관

보드게임에서 말이 어느 칸에 있는지 모르지만 "있을 수 있는 칸"은 안다고 합시다. 주사위 대신 글자가 하나 나오면, 있을 수 있는 칸마다 그 글자로 갈 수 있는 칸을 모두 표시합니다. 표시한 칸 전체가 새로운 "있을 수 있는 칸"입니다. 말이 움직이는 것은 정해져 있지 않아도, 표시가 바뀌는 것은 정해져 있습니다. 다 읽었을 때 표시한 칸 가운데 끝 상태가 하나라도 있으면 받아들이는 달림이 있는 것입니다.

끝에서 둘째 글자가 $a$인 단어를 알아보던 비결정적 오토마톤은 $0$에서 $a$로 $\{0, 1\}$에, $b$로 $\{0\}$에 가고, $1$에서 어느 글자로나 $2$에 가며, $2$에서는 갈 곳이 없었습니다. $\{0\}$에서 시작해 닿는 집합만 적으면 다음과 같습니다.

| 상태 | $a$ | $b$ |
|---|---|---|
| $\{0\}$ (처음) | $\{0, 1\}$ | $\{0\}$ |
| $\{0, 1\}$ | $\{0, 1, 2\}$ | $\{0, 2\}$ |
| $\{0, 2\}$ (끝) | $\{0, 1\}$ | $\{0\}$ |
| $\{0, 1, 2\}$ (끝) | $\{0, 1, 2\}$ | $\{0, 2\}$ |

부분집합은 $8$개이지만 닿는 것은 $4$개입니다. 이 네 상태는 "마지막 두 글자 가운데 어느 것이 $a$였는가"를 기억합니다.

## 증명

:::idea
$w$를 읽은 뒤 있을 수 있는 상태 전체를 $R_w$로 적고, 글자를 하나 더 붙일 때 이 집합이 $\delta$로 옮겨 간다는 것을 확인한다.
:::

:::hint
$(p, q) \in R_{wa}$를 $R_w$와 $E$로 나누어 적어 봅시다. 비결정적 유한 오토마톤의 (1)(iii)과 (1)(ii)를 씁니다.
:::

:::hint
(3)의 한쪽은 결정적 오토마톤을 비결정적 오토마톤으로 보는 것이고, 다른 쪽은 (2)입니다.
:::

:::proof
**(1)** [[number-of-functions|함수의 개수]]의 (5)(ii)에 의해 $\mathscr{P}(Q)$는 원소가 $2^n$개인 유한집합이고($n = |Q|$), $\delta$는 $\mathscr{P}(Q) \times \Sigma$에서 $\mathscr{P}(Q)$로의 함수이며 $I \in \mathscr{P}(Q)$이다. 따라서 $\mathcal{D}$는 결정적 유한 오토마톤이다. 등식은 $w$에 대한 귀납법([[string-of-symbols|기호열]]의 (7))으로 보인다. $w = \varepsilon$이면 [[nondeterministic-finite-automaton|비결정적 유한 오토마톤]]의 (1)(i)에 의해 오른쪽은 $T$이고 왼쪽도 $T$이다. $w$에서 성립한다고 하자. $q \in \hat{\delta}(T, wa) = \delta(\hat{\delta}(T, w), a)$인 것은 정확히 $(r, a, q) \in E$인 $r \in \hat{\delta}(T, w)$가 있을 때이고, 귀납 가정에 의해 이것은 정확히 $p \in T$와 $r \in Q$로서 $(p, r) \in R_w$이고 $(r, a, q) \in E$인 것이 있을 때이다. 비결정적 유한 오토마톤의 (1)(ii)와 (iii)에 의해 이것은 정확히 $(p, q) \in R_{wa}$인 $p \in T$가 있을 때이다.

**(2)** (1)에 의해 $\hat{\delta}(I, w) \cap F \ne \emptyset$인 것은 정확히 $(p, q) \in R_w$인 $p \in I$와 $q \in F$가 있을 때, 곧 $w \in L(\mathcal{N})$일 때이다. 상태의 수는 (1)에서 보았다.

**(3)** $L$이 정규언어이면 비결정적 유한 오토마톤의 (2)에 의해 $L$은 비결정적 유한 오토마톤의 언어이다. 거꾸로 $L = L(\mathcal{N})$이면 (2)에 의해 $L = L(\mathcal{D})$이므로 정규언어이다.
:::

## 예시와 반례

:::example[상태가 없는 오토마톤]
$Q = \emptyset$이면 $\mathscr{P}(Q) = \{\emptyset\}$이고 $\mathcal{D}$의 상태는 $2^0 = 1$개입니다. $\emptyset \cap F = \emptyset$이므로 끝 상태가 없고 언어는 $\emptyset$입니다. 비결정적 오토마톤에서 모든 길이 막힌 것은 결정적 오토마톤에서 상태 $\emptyset$에 있는 것에 해당합니다. $\emptyset$에서는 어떤 글자를 읽어도 $\emptyset$입니다.
:::

:::example[닿는 부분집합만 쓰기]
위의 표처럼 $I$에서 시작해 글자마다 다음 집합을 적어 나가고, 새로 나온 집합이 없으면 멈춥니다. 부분집합이 유한 개이므로 이 일은 끝납니다. 닿지 않는 상태를 빼도 언어가 같다는 것은 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 (7)입니다.
:::

:::counterexample[부분집합의 모든 원소가 끝 상태일 필요는 없다]
$\mathcal{F}$를 $T \subseteq F$인 $T$ 전체로 바꾸면 다른 언어가 됩니다. 위의 표에서 $\{0, 2\}$와 $\{0, 1, 2\}$는 $F = \{2\}$의 부분집합이 아니므로, 닿을 수 있는 끝 상태가 하나도 없게 되어 아무 단어도 받아들이지 않습니다. 받아들이는 달림이 하나라도 있으면 된다는 정의에 맞는 조건은 $T \cap F \ne \emptyset$입니다.
:::

## 확인 질문

:::check[비결정적 오토마톤의 언어의 여집합도 정규언어일까요?]
그렇습니다. (2)로 결정적 오토마톤으로 바꾼 뒤 끝 상태를 뒤집으면 됩니다. 뒤집은 끝 상태는 $T \cap F = \emptyset$인 $T$ 전체이고, 이것은 모든 달림이 실패한다는 조건입니다.
:::

:::check[결정적 오토마톤을 비결정적으로 본 뒤 다시 부분집합 구성을 하면 어떤 상태에 닿을까요?]
원소가 하나인 집합에만 닿습니다. $I = \{q_0\}$이고 $\delta(\{q\}, a)$는 $q$에서 $a$로 가는 상태 하나로 된 집합이기 때문입니다. 닿는 부분만 보면 원래 오토마톤의 도달 가능한 부분과 이름만 다릅니다.
:::
