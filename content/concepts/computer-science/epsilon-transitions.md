---
title: ε-이동의 제거
title_en: Eliminating Epsilon Transitions
aliases: [엡실론 이동, 글자를 읽지 않는 이동, ε-이동이 있는 오토마톤, epsilon transition, epsilon-NFA, silent transition]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 글자를 읽지 않고 상태를 옮기는 ε-이동을 허락한 유한 오토마톤을 정의하고, ε-이동 여러 번과 글자 하나를 읽는 이동을 한 전이로 묶으면 ε-이동이 없는 비결정적 유한 오토마톤이 같은 언어를 받아들임을 보인다. 따라서 ε-이동을 허락해도 얻는 언어는 정규언어뿐이다.
requires: [subset-construction, nondeterministic-finite-automaton, formal-language, string-of-symbols, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: mathlib4-formal-languages
    loc: "Mathlib/Computability/EpsilonNFA.lean:39 (εNFA), 188 (IsPath), 209 (isPath_append), 282 (mem_accepts_iff_exists_path), 299 (toNFA), 310 (toNFA_correct)"
    checked: original
    note: "형식화의 toNFA 는 글자를 읽은 뒤에 ε-이동을 붙이고 처음 상태의 집합을 ε-이동으로 넓힌다. 이 항목의 E′ 는 글자를 읽기 앞에 ε-이동을 붙이고 끝 상태의 집합을 넓힌다. 걸음마다 글자나 '없음'을 표로 단 길로 달림을 적는 것은 IsPath 와 같은 방식이다."
  - ref: moore-automata-languages-grammars
    loc: "2절, pp.5–6"
    checked: original
    note: "출처는 두 오토마톤 가운데 하나를 골라 달리는 예에서 ε-이동을 쓰고, 이것을 허락해도 비결정적 오토마톤의 정의가 달라지지 않는다는 것을 독자의 연습문제로 남긴다. 이 항목의 (2)가 그 증명이다."
  - ref: coq-reglang
    loc: "nfa.v:68 (nfa_of), 73 (enfaE), 87 (nfa_ofP)"
    checked: original
    note: "ε-이동의 제거이다. 형식화는 글자를 읽은 뒤에 ε-이동을 붙이고 처음 상태의 집합을 넓히며, 이 항목은 글자를 읽기 앞에 붙이고 끝 상태의 집합을 넓힌다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
단어와 단어의 열을 이어 붙인 $c_1 c_2 \cdots c_m$은 [[formal-language|언어와 언어의 연산]]의 것이고, 비결정적 유한 오토마톤은 [[nondeterministic-finite-automaton|비결정적 유한 오토마톤]]의 것이다. $\Sigma$가 알파벳이라 하자.

**ε-이동이 있는 오토마톤.** $Q$가 유한집합이고 $E \subseteq Q \times \Sigma \times Q$, $D \subseteq Q \times Q$, $I, F \subseteq Q$일 때 $\mathcal{M} = (Q, \Sigma, E, D, I, F)$를 $\Sigma$ 위의 **ε-이동이 있는 유한 오토마톤**이라 하고, $D$의 원소를 **ε-이동**(epsilon transition)이라 한다.

**달림.** $p$에서 $q$로의 **달림**은 상태의 열 $r_0, r_1, \dots, r_m$($m \ge 0$)과 단어의 열 $c_1, \dots, c_m$으로서, $r_0 = p$, $r_m = q$이고 $1 \le i \le m$인 모든 $i$에서 다음 가운데 하나가 성립하는 것이다.
- $c_i$는 글자 하나로 된 단어 $a$이고 $(r_{i-1}, a, r_i) \in E$이다.
- $c_i = \varepsilon$이고 $(r_{i-1}, r_i) \in D$이다.

이 달림이 **읽는 단어**는 $c_1 c_2 \cdots c_m$이고 $m$을 걸음의 수라 한다. $w$를 읽는 $p$에서 $q$로의 달림이 있는 $(p, q)$ 전체의 집합을 $S_w$로 쓰고, $(p, q) \in S_\varepsilon$이면 $p \rightsquigarrow q$로 쓴다. 어떤 $p \in I$와 $q \in F$에서 $(p, q) \in S_w$인 단어 $w$ 전체의 언어를 $L(\mathcal{M})$으로 쓴다.

다음이 성립한다. 아래에서 $\mathcal{M} = (Q, \Sigma, E, D, I, F)$는 ε-이동이 있는 유한 오토마톤이다.

1. (단어와 관계) $p, q \in Q$, $a \in \Sigma$, $u, v \in \Sigma^*$라 하자.
   - (i) $p \rightsquigarrow p$이다. $(p, q) \in D$이면 $p \rightsquigarrow q$이고, $(p, a, q) \in E$이면 $(p, q) \in S_a$이다. $p \rightsquigarrow q$이고 $q \rightsquigarrow r$이면 $p \rightsquigarrow r$이다.
   - (ii) $(p, q) \in S_{uv}$인 것은 정확히 $(p, r) \in S_u$이고 $(r, q) \in S_v$인 $r \in Q$가 있을 때이다.
   - (iii) $(p, q) \in S_a$인 것은 정확히 $p \rightsquigarrow p'$, $(p', a, q') \in E$, $q' \rightsquigarrow q$인 $p', q' \in Q$가 있을 때이다.
2. (제거)
   $$
   \begin{aligned}
   E' = \{&(p, a, q) \in Q \times \Sigma \times Q : \\
   &p \rightsquigarrow p',\ (p', a, q) \in E \text{인} \\
   &p' \in Q \text{가 있다}\}, \\
   F' = \{&p \in Q : p \rightsquigarrow q \text{인} \\
   &q \in F \text{가 있다}\}
   \end{aligned}
   $$
   이면 비결정적 유한 오토마톤 $\mathcal{N} = (Q, \Sigma, E', I, F')$의 언어는 $L(\mathcal{M})$이다.
3. $L(\mathcal{M})$은 정규언어이다. $D = \emptyset$이면 $L(\mathcal{M})$은 비결정적 유한 오토마톤 $(Q, \Sigma, E, I, F)$의 언어이다.
:::

:::english
Words and the concatenation $c_1 c_2 \cdots c_m$ of a sequence of words are as in "languages and operations on languages", and nondeterministic finite automata are as in their entry. Let $\Sigma$ be an alphabet.

**Automata with epsilon transitions.** If $Q$ is a finite set, $E \subseteq Q \times \Sigma \times Q$, $D \subseteq Q \times Q$ and $I, F \subseteq Q$, then $\mathcal{M} = (Q, \Sigma, E, D, I, F)$ is called a **finite automaton with epsilon transitions** over $\Sigma$, and the elements of $D$ are called **epsilon transitions**.

**Runs.** A **run** from $p$ to $q$ consists of a sequence of states $r_0, r_1, \dots, r_m$ ($m \ge 0$) and a sequence of words $c_1, \dots, c_m$ such that $r_0 = p$, $r_m = q$ and, for every $1 \le i \le m$, one of the following holds.
- $c_i$ is a one-letter word $a$ and $(r_{i-1}, a, r_i) \in E$.
- $c_i = \varepsilon$ and $(r_{i-1}, r_i) \in D$.

The word **read** by this run is $c_1 c_2 \cdots c_m$, and $m$ is called its number of steps. The set of all $(p, q)$ for which there is a run from $p$ to $q$ reading $w$ is written $S_w$, and we write $p \rightsquigarrow q$ if $(p, q) \in S_\varepsilon$. The language of all words $w$ with $(p, q) \in S_w$ for some $p \in I$ and $q \in F$ is written $L(\mathcal{M})$.

The following hold. Below, $\mathcal{M} = (Q, \Sigma, E, D, I, F)$ is a finite automaton with epsilon transitions.

1. (Words and relations) Let $p, q \in Q$, $a \in \Sigma$ and $u, v \in \Sigma^*$.
   - (i) $p \rightsquigarrow p$. If $(p, q) \in D$ then $p \rightsquigarrow q$, and if $(p, a, q) \in E$ then $(p, q) \in S_a$. If $p \rightsquigarrow q$ and $q \rightsquigarrow r$, then $p \rightsquigarrow r$.
   - (ii) $(p, q) \in S_{uv}$ exactly when there is $r \in Q$ with $(p, r) \in S_u$ and $(r, q) \in S_v$.
   - (iii) $(p, q) \in S_a$ exactly when there are $p', q' \in Q$ with $p \rightsquigarrow p'$, $(p', a, q') \in E$ and $q' \rightsquigarrow q$.
2. (Elimination) If
   $$
   \begin{aligned}
   E' = \{&(p, a, q) \in Q \times \Sigma \times Q : \\
   &p \rightsquigarrow p',\ (p', a, q) \in E \\
   &\text{for some } p' \in Q\}, \\
   F' = \{&p \in Q : p \rightsquigarrow q \\
   &\text{for some } q \in F\},
   \end{aligned}
   $$
   then the language of the nondeterministic finite automaton $\mathcal{N} = (Q, \Sigma, E', I, F')$ is $L(\mathcal{M})$.
3. $L(\mathcal{M})$ is a regular language. If $D = \emptyset$, then $L(\mathcal{M})$ is the language of the nondeterministic finite automaton $(Q, \Sigma, E, I, F)$.
:::

## 직관

ε-이동은 표를 내지 않고 지나가는 문입니다. 글자를 읽어야만 방을 옮길 수 있던 기계에, 언제든 그냥 지나갈 수 있는 문을 몇 개 달아 줍니다. 두 기계를 이어 붙일 때 편리합니다. 첫 기계의 끝 상태에서 둘째 기계의 처음 상태로 문을 내면, 첫 기계가 앞부분을 다 읽은 뒤 아무것도 읽지 않고 둘째 기계로 넘어갈 수 있습니다.

문이 있어도 새로운 언어가 생기지는 않습니다. "문을 몇 번 지난 뒤 글자 $a$를 읽는다"를 $a$를 읽는 전이 하나로 미리 묶어 두면 되기 때문입니다. 마지막 글자를 읽은 뒤에 문을 지나 끝 상태로 가는 경우만 남는데, 문을 지나 끝 상태에 갈 수 있는 상태를 모두 끝 상태로 만들면 이것도 해결됩니다.

예를 들어 $Q = \{0, 1\}$, $E = \{(0, a, 0), (1, b, 1)\}$, $D = \{(0, 1)\}$, $I = \{0\}$, $F = \{1\}$이라 합시다. $0$에서 $a$를 몇 번 읽고 문을 지나 $1$에서 $b$를 몇 번 읽습니다. 언어는 $\{a\}^{\star}\{b\}^{\star}$입니다. $0 \rightsquigarrow 1$이므로 (2)의 $E'$은 $E$에 $(0, b, 1)$을 더한 것이고 $F' = \{0, 1\}$입니다.

## 증명

:::idea
달림을 자를 곳은 읽은 글자의 수로 찾는다. 걸음마다 글자를 많아야 하나 읽으므로, 읽은 글자의 수는 $0$에서 시작해 한 번에 많아야 하나씩 늘고 어떤 중간값도 건너뛰지 않는다. 제거는 단어의 길이에 대한 귀납법으로 보인다.
:::

:::hint
(1)(ii)에서 $uv$를 읽는 달림이 있을 때, $|c_1 \cdots c_j| = |u|$가 되는 가장 작은 $j$에서 잘라 봅시다.
:::

:::hint
(2)에서는 "$(p, q) \in S_w$인 것은 정확히 $\mathcal{N}$에서 $w$를 읽어 $p$에서 어떤 $q'$에 가고 $q' \rightsquigarrow q$일 때이다"를 $w$에 대한 귀납법으로 보입니다.
:::

:::proof
**(1)** (i) 걸음의 수가 $0$인 달림 $r_0 = p$는 $\varepsilon$을 읽는다. $D$와 $E$의 원소는 걸음의 수가 $1$인 달림이다. 마지막 문장은 (ii)에서 $u = v = \varepsilon$인 경우이다.

(ii) $u$를 읽는 $p$에서 $r$로의 달림과 $v$를 읽는 $r$에서 $q$로의 달림을 이으면 [[formal-language|언어와 언어의 연산]]의 (5)(i)에 의해 $uv$를 읽는 달림이다. 거꾸로 $r_0, \dots, r_m$과 $c_1, \dots, c_m$이 $uv$를 읽는 $p$에서 $q$로의 달림이라 하자. $l_j = |c_1 \cdots c_j|$로 두면 $l_0 = 0$, $l_m = |uv| \ge |u|$이고, 같은 (5)(ii)에 의해 $l_{j+1} - l_j = |c_{j+1}| \in \{0, 1\}$이다. $l_j \ge |u|$인 가장 작은 $j$를 잡으면([[well-ordering-principle|정렬 원리]]) $l_j = |u|$이다. $j = 0$이면 $|u| \le 0$이므로 그렇고, $j \ge 1$이면 $l_{j-1} \le |u| - 1$이므로 $l_j \le |u|$이다. $c_1 \cdots c_j$와 $u$는 둘 다 $uv = (c_1 \cdots c_j)(c_{j+1} \cdots c_m)$의 앞부분이고 길이가 같으므로 [[string-of-symbols|기호열]]의 (5)(i)에 의해 같고, 소거(기호열의 (3)(iv))에 의해 $c_{j+1} \cdots c_m = v$이다. $r = r_j$로 두면 된다.

(iii) 오른쪽 조건이 성립하면 $a = \varepsilon a \varepsilon$이므로 (i)과 (ii)에 의해 $(p, q) \in S_a$이다. 거꾸로 달림이 $a$를 읽으면 $|c_1| + \dots + |c_m| = 1$이므로 길이가 $1$인 $c_i$가 정확히 하나 있고 나머지는 $\varepsilon$이다. 그러면 $c_1 \cdots c_m = c_i = a$이고 $(r_{i-1}, a, r_i) \in E$이다. 앞쪽의 $c_1, \dots, c_{i-1}$과 뒤쪽의 $c_{i+1}, \dots, c_m$은 모두 $\varepsilon$이므로 $p \rightsquigarrow r_{i-1}$이고 $r_i \rightsquigarrow q$이다.

**(2)** $\mathcal{N}$에서 단어 $w$를 읽는 달림의 관계를 $R'_w$로 쓴다. 모든 $w \in \Sigma^*$에서 다음을 보인다.

> $(p, q) \in S_w$인 것은 정확히 $(p, q') \in R'_w$이고 $q' \rightsquigarrow q$인 $q' \in Q$가 있을 때이다.

$w = \varepsilon$이면 $(p, q') \in R'_\varepsilon$인 것은 정확히 $q' = p$일 때이므로 두 쪽이 $p \rightsquigarrow q$이다. $w$에서 성립한다고 하자.

$(p, q) \in S_{wa}$이면 (1)(ii)와 (iii)에 의해 $(p, r) \in S_w$, $r \rightsquigarrow r'$, $(r', a, q'') \in E$, $q'' \rightsquigarrow q$인 $r, r', q''$이 있다. 귀납 가정에 의해 $(p, q') \in R'_w$이고 $q' \rightsquigarrow r$인 $q'$이 있다. (1)(i)에 의해 $q' \rightsquigarrow r'$이므로 $(q', a, q'') \in E'$이고, [[nondeterministic-finite-automaton|비결정적 유한 오토마톤]]의 (1)(ii)와 (iii)에 의해 $(p, q'') \in R'_{wa}$이다. $q'' \rightsquigarrow q$이다.

거꾸로 $(p, q'') \in R'_{wa}$이고 $q'' \rightsquigarrow q$이면 $(p, q') \in R'_w$이고 $(q', a, q'') \in E'$인 $q'$이 있다. $q' \rightsquigarrow q'$이므로 귀납 가정에 의해 $(p, q') \in S_w$이다. $E'$의 정의와 (1)(iii)에 의해 $(q', q) \in S_a$이고, (1)(ii)에 의해 $(p, q) \in S_{wa}$이다.

이제 $w \in L(\mathcal{M})$인 것은 정확히 $p \in I$, $q \in F$, $q' \in Q$로서 $(p, q') \in R'_w$이고 $q' \rightsquigarrow q$인 것이 있을 때이고, 이것은 정확히 $(p, q') \in R'_w$인 $p \in I$와 $q' \in F'$이 있을 때이다.

**(3)** 첫 문장은 (2)와 [[subset-construction|부분집합 구성]]의 (3)이다. $D = \emptyset$이면 $\varepsilon$을 읽는 달림의 걸음의 수는 $0$이므로 $p \rightsquigarrow q$인 것은 정확히 $p = q$일 때이고, $E' = E$, $F' = F$이다.
:::

## 예시와 반례

:::example[문을 두 번 지나는 경우]
$Q = \{0, 1, 2\}$, $E = \{(2, a, 2)\}$, $D = \{(0, 1), (1, 2)\}$, $I = \{0\}$, $F = \{2\}$라 합시다. $aa$를 읽는 달림은 $0, 1, 2, 2, 2$이고 걸음마다 읽는 단어는 $\varepsilon, \varepsilon, a, a$입니다. $\rightsquigarrow$는 $0 \rightsquigarrow 2$도 포함하므로 $E' = \{(0, a, 2), (1, a, 2), (2, a, 2)\}$이고 $F' = \{0, 1, 2\}$입니다. 언어는 $\{a\}^{\star}$입니다.
:::

:::counterexample[끝 상태를 넓히지 않으면]
위 예에서 $F'$ 대신 $F = \{2\}$를 그대로 쓰면 $\varepsilon$을 받아들이지 않게 됩니다. $0$은 끝 상태가 아니기 때문입니다. 원래의 오토마톤은 문 둘을 지나 $2$에 가서 $\varepsilon$을 받아들입니다. 마지막 글자를 읽은 뒤에 지나는 문은 $E'$에 들어 있지 않으므로 끝 상태 쪽에서 챙겨야 합니다.
:::

:::counterexample[문을 한 번만 묶으면]
$E'$을 정할 때 $p \rightsquigarrow p'$ 대신 "$p = p'$이거나 $(p, p') \in D$"를 쓰면 위 예에서 $(0, a, 2)$가 빠집니다. 그러면 $0$에서 읽을 수 있는 글자가 없어져 $a$를 받아들이지 않습니다. ε-이동을 여러 번 이은 것까지 묶어야 합니다.
:::

## 확인 질문

:::check[ε-이동이 한 바퀴 도는 경우, 곧 (p, q) 와 (q, p) 가 모두 D 에 있으면 문제가 생길까요?]
생기지 않습니다. $\varepsilon$을 읽으며 얼마든지 돌 수 있어 같은 단어를 읽는 달림이 무한히 많아지지만, 받아들이는지는 달림이 있는가로만 정합니다. 이때 $p \rightsquigarrow q$이고 $q \rightsquigarrow p$이므로, $p$와 $q$에서 갈 수 있는 곳이 같아질 뿐입니다.
:::

:::check[상태의 수는 ε-이동을 없애는 동안 늘어날까요?]
늘지 않습니다. (2)의 $\mathcal{N}$은 상태의 집합이 $Q$ 그대로입니다. 바뀌는 것은 전이와 끝 상태입니다. 결정적 오토마톤으로 바꿀 때 부분집합 구성에서 상태가 늘어날 수 있습니다.
:::
