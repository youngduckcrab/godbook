---
title: 계산 기록의 여집합
title_en: Complements of Computation Histories
aliases: [기록이 아닌 단어의 문법, 어긋난 기록, 잘못된 계산의 언어, invalid computations, complement of valid computations]
kind: theorem
field: computer-science
msc: ["68Q45", "68Q04", "03D10"]
level: undergrad
summary: 계수기 기계의 멈추는 계산을 적은 단어 전체의 여집합은 문맥자유언어이다. 단어가 기록이 아니라는 것은 꼴이 틀렸거나, 처음이나 끝이 틀렸거나, 이웃한 두 배치가 어긋난 곳이 하나 있다는 것이기 때문이다. 입력은 이 문법의 규칙 둘에만 나온다.
requires: [computation-history-grammars, counter-machine, context-free-grammar, splitting-a-derivation, operations-on-context-free-languages, right-linear-grammars, boolean-operations-on-regular-languages, concatenation-and-star-of-regular-languages, finite-languages-are-regular, reversal-and-homomorphisms-of-regular-languages, deterministic-finite-automaton, formal-language, context-free-languages-and-boolean-operations, finite-set]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "13절, Exercise 59, p.27, Exercise 61, p.28"
    checked: original
    note: "튜링 기계의 받아들이는 계산을 적은 단어 전체가 문맥자유언어의 여집합이라는 것(Exercise 59 의 둘째 물음)과, 그 문맥자유언어로 계수기 하나의 비결정적 기계가 알아보는 것을 잡을 수 있다는 것(Exercise 61)을 묻는 연습문제이다. 이 항목은 계수기 기계의 기록으로 바꾸어 문법으로 증명하고, 입력이 들어가는 규칙이 둘뿐임을 밝힌다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 부호와 한계의 식, 배치의 짝, 환원의 방향을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
계수기 기계 $\mathcal{N} = (Q, q_0, h, I)$, 계수기의 개수 $r$, 멈춤 배치, $W_r$, $\vec{0}_m$은 [[counter-machine|계수기 기계]]의 것이고, 알파벳 $\Sigma = Q \cup \{a_1, \dots, a_r, \#\}$, $\operatorname{enc}$, $\dashrightarrow$, $L_1$, $L_2(x)$는 [[computation-history-grammars|계산 기록의 문법]]의 것이다. 문맥자유문법과 문맥자유언어는 [[context-free-grammar|문맥자유문법]]의 것이고 정규언어는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이며, 언어의 연산은 [[formal-language|언어와 언어의 연산]]의 것이고, $\operatorname{rev}$는 [[reversal-and-homomorphisms-of-regular-languages|정규언어의 뒤집기와 준동형]]의 것이다. 수는 $0$ 이상인 정수이다. 다음과 같이 둔다.
$$
\begin{aligned}
C &= \{\operatorname{enc}(q, x) : q \in Q,\ x \in W_r\}, \\
D &= C\{\#\}\operatorname{rev}(C)\{\#\}
\end{aligned}
$$

1. (기록의 꼴) $D^{+}$는 정규언어이다. $w \in D^{+}$이면
   $$
   \begin{aligned}
   w = {}&\operatorname{enc}(c_1)\#\operatorname{rev}(\operatorname{enc}(c_2))\# \cdots \\
   &\operatorname{enc}(c_{2k-1})\# \\
   &\quad \operatorname{rev}(\operatorname{enc}(c_{2k}))\#
   \end{aligned}
   $$
   인 $k \ge 1$과 배치 $c_1, \dots, c_{2k}$가 꼭 한 벌 있다. 모든 수 $x$에서 $L_1 \cap L_2(x) \subseteq D^{+}$이고, 위의 $w$가 $L_1 \cap L_2(x)$의 원소인 것은 정확히 다음이 모두 성립할 때이다.
   - (i) $c_1 = (q_0, \langle x \rangle \frown \vec{0}_{r-1})$이다.
   - (ii) $c_{2k}$는 멈춤 배치이다.
   - (iii) $1 \le i < 2k$인 모든 $i$에서 $c_i \dashrightarrow c_{i+1}$이다.
2. (어긋난 쌍) 다음 두 언어는 $\Sigma$ 위의 문맥자유언어이다. $c$, $d$는 배치이다.
   $$
   \begin{aligned}
   B &= \{\operatorname{enc}(c)\#\operatorname{rev}(\operatorname{enc}(d))\# \\
   &\qquad : c \dashrightarrow d \text{가 아니다}\}, \\
   B' &= \{\operatorname{rev}(\operatorname{enc}(c))\#\operatorname{enc}(d)\# \\
   &\qquad : c \dashrightarrow d \text{가 아니다}\}
   \end{aligned}
   $$
3. (여집합의 문법) 모든 수 $x$에서 $\Sigma^* - (L_1 \cap L_2(x + 1))$은 문맥자유언어이다. 또 $\Sigma$ 위의 문맥자유문법 $(V, \Sigma, P_0, S)$와 변수 $Y, Z, Z' \in V$가 있어, 모든 수 $x$에서 $P_0$에 두 규칙
   $$
   S \to q_0a_1^{x+2}Z, \qquad S \to q_0Y^xZ'
   $$
   를 더한 문법이 이 언어를 만든다. $V$, $P_0$, $S$, $Y$, $Z$, $Z'$은 $x$와 관계없다.
4. (멈추지 않음) $\Sigma^* - (L_1 \cap L_2(x + 1)) = \Sigma^*$인 것은 정확히 $\mathcal{N}$이 $(q_0, \langle x + 1 \rangle \frown \vec{0}_{r-1})$에서 멈추지 않을 때이다.
:::

:::english
Counter machines $\mathcal{N} = (Q, q_0, h, I)$, the number $r$ of counters, halting configurations, $W_r$ and $\vec{0}_m$ are as in "counter machine"; the alphabet $\Sigma = Q \cup \{a_1, \dots, a_r, \#\}$, $\operatorname{enc}$, $\dashrightarrow$, $L_1$ and $L_2(x)$ are as in "grammars for computation histories". Context-free grammars and languages are as in "context-free grammar", regular languages as in "deterministic finite automaton", operations on languages as in "languages and operations on languages", and $\operatorname{rev}$ as in "reversal and homomorphisms of regular languages". Numbers are integers $\ge 0$. Put
$$
\begin{aligned}
C &= \{\operatorname{enc}(q, x) : q \in Q,\ x \in W_r\}, \\
D &= C\{\#\}\operatorname{rev}(C)\{\#\}.
\end{aligned}
$$

1. (The shape of a history) $D^{+}$ is regular. If $w \in D^{+}$, there are $k \ge 1$ and configurations $c_1, \dots, c_{2k}$, uniquely determined, with
   $$
   \begin{aligned}
   w = {}&\operatorname{enc}(c_1)\#\operatorname{rev}(\operatorname{enc}(c_2))\# \cdots \\
   &\operatorname{enc}(c_{2k-1})\# \\
   &\quad \operatorname{rev}(\operatorname{enc}(c_{2k}))\#.
   \end{aligned}
   $$
   For every number $x$, $L_1 \cap L_2(x) \subseteq D^{+}$, and this $w$ belongs to $L_1 \cap L_2(x)$ exactly when all of the following hold: (i) $c_1 = (q_0, \langle x \rangle \frown \vec{0}_{r-1})$; (ii) $c_{2k}$ is a halting configuration; (iii) $c_i \dashrightarrow c_{i+1}$ for all $1 \le i < 2k$.
2. (Mismatched pairs) The following two languages over $\Sigma$, where $c$, $d$ are configurations, are context-free.
   $$
   \begin{aligned}
   B &= \{\operatorname{enc}(c)\#\operatorname{rev}(\operatorname{enc}(d))\# \\
   &\qquad : \text{not } c \dashrightarrow d\}, \\
   B' &= \{\operatorname{rev}(\operatorname{enc}(c))\#\operatorname{enc}(d)\# \\
   &\qquad : \text{not } c \dashrightarrow d\}
   \end{aligned}
   $$
3. (A grammar for the complement) For every number $x$, $\Sigma^* - (L_1 \cap L_2(x + 1))$ is a context-free language. Moreover, there are a context-free grammar $(V, \Sigma, P_0, S)$ over $\Sigma$ and variables $Y, Z, Z' \in V$ such that for every number $x$ this language is generated by the grammar obtained by adding to $P_0$ the two rules
   $$
   S \to q_0a_1^{x+2}Z, \qquad S \to q_0Y^xZ'.
   $$
   Here $V$, $P_0$, $S$, $Y$, $Z$, $Z'$ do not depend on $x$.
4. (Not halting) $\Sigma^* - (L_1 \cap L_2(x + 1)) = \Sigma^*$ exactly when $\mathcal{N}$ does not halt from $(q_0, \langle x + 1 \rangle \frown \vec{0}_{r-1})$.
:::

## 직관

앞 항목에서 올바른 기록을 확인하는 데에는 문맥자유언어가 둘 필요했습니다. 이웃한 쌍을 모두 보아야 했기 때문입니다. 그런데 기록이 틀렸다는 것을 보이는 일은 다릅니다. 긴 계산을 채점할 때 "다 맞았다"고 하려면 모든 줄을 보아야 하지만, "틀렸다"고 하려면 틀린 줄 하나를 가리키면 됩니다. 문법은 가리킬 줄을 하나 고르고, 그 앞뒤는 꼴만 맞게 아무렇게나 만듭니다. [[context-free-languages-and-boolean-operations|문맥자유언어의 교집합과 여집합]]에서 본 일이 더 큰 규모로 되풀이됩니다.

이웃한 두 배치가 어긋난다는 것도 계수기 하나에서 어긋난 것을 보이면 됩니다. 이때 상태 둘을 보면 그 사이에 있을 수 있는 걸음의 종류가 하나로 정해져 있어야 합니다. 그래야 "이 계수기의 값은 이래야 하는데 아니다"라고 말할 수 있습니다. [[counter-machine|계수기 기계]]의 빼기 명령에서 두 다음 상태가 다르다고 정한 것이 여기서 쓰입니다.

처음 배치가 틀렸다는 것에는 "$a_1$의 개수가 $x + 1$이 아니다"가 들어 있습니다. 많은 쪽은 $a_1$을 $x + 2$개 쓴 뒤 더 붙이고, 적은 쪽은 $a_1$이거나 빈 단어인 자리를 $x$개 둡니다. 입력을 $x$가 아니라 $x + 1$로 둔 까닭은 적은 쪽에 있습니다. 개수가 $0$이어야 하는 처음 배치에서는 "그보다 적다"가 있을 수 없어서 규칙의 꼴이 달라지기 때문입니다.

## 증명

:::idea
여집합을 여섯 가지 잘못으로 나눈다. 꼴이 틀림, 처음 배치의 상태나 다른 계수기가 틀림, 처음 배치의 $a_1$이 많음 또는 적음, 끝이 멈춤 상태가 아님, 이웃한 쌍이 어긋남이다. 마지막 것은 쌍의 앞이 홀수째인지 짝수째인지로 둘로 나눈다.
:::

:::hint
$\{(k, k + 1) : k \ge 0\}$의 여집합은 $j \ge i + 2$인 $(i, j)$ 전체와 $i \ge j$인 $(i, j)$ 전체의 합집합이다. 나머지 세 관계의 여집합도 두 조각으로 나누어 보라.
:::

:::hint
$i$가 짝수일 때, $i$째와 $i + 1$째 조각의 앞에는 조각이 홀수 개, 뒤에도 홀수 개 있다.
:::

:::proof
[[computation-history-grammars|계산 기록의 문법]]의 번호에 "HG"를 붙여 인용한다. 정규언어의 합집합, 여집합, 차집합은 [[boolean-operations-on-regular-languages|정규언어의 여집합, 교집합, 합집합]]의 (3)에 의해, 이어 붙이기와 별은 [[concatenation-and-star-of-regular-languages|정규언어의 이어 붙이기와 별]]에 의해, 유한 언어는 [[finite-languages-are-regular|유한 언어는 정규언어이다]]에 의해 정규언어이다. 정규언어는 [[right-linear-grammars|오른쪽 선형 문법과 정규언어]]의 (3)에 의해 문맥자유언어이고, 문맥자유언어의 합집합, 이어 붙이기, 별은 [[operations-on-context-free-languages|문맥자유언어의 합집합, 이어 붙이기, 별, 대입]]의 (3)에 의해 문맥자유언어이다.

**(1)** $C = Q\{a_1\}^{\star} \cdots \{a_r\}^{\star}$, $\operatorname{rev}(C) = \{a_r\}^{\star} \cdots \{a_1\}^{\star}Q$이므로 $C$, $\operatorname{rev}(C)$, $D$, $D^{+} = DD^{\star}$는 정규언어이다. $w \in D^{+}$이면 [[formal-language|언어와 언어의 연산]]의 (1)에 의해 적힌 꼴의 $c_1, \dots, c_{2k}$가 있다. $\#$은 $C$의 단어에 나오지 않으므로 $\#$으로 끝나는 조각은 하나로 정해지고(조각의 끝은 $\#$이 나오는 자리이다), $\operatorname{enc}(q, x)$는 첫 글자 $q$와 $a_i$가 나오는 횟수 $x(i)$로 $(q, x)$를 정하므로 $c_i$도 하나로 정해진다.

$L_1 = P^{+}$이고 $P \subseteq D$이므로 $L_1 \subseteq D^{+}$이다. 위의 $w$가 $L_1$의 원소인 것은, 조각이 하나로 정해지므로, $1 \le j \le k$인 모든 $j$에서 $c_{2j-1} \dashrightarrow c_{2j}$인 것이다. 마찬가지로 조각을 하나, 둘씩, 하나로 묶어 보면 $w \in L_2(x)$인 것은 $\operatorname{enc}(c_1) = q_0a_1^x$이고, $1 \le j < k$인 모든 $j$에서 $c_{2j} \dashrightarrow c_{2j+1}$이며, $c_{2k}$가 멈춤 배치인 것이다. 둘을 합치면 (i), (ii), (iii)이다.

**(2)** 끼울 수 있는 관계는 HG의 것이다. 네 관계의 여집합은 다음과 같다. 왼쪽 칸의 관계에 들지 않는 $(i, j) \in \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$ 전체가 오른쪽 두 조건 가운데 적어도 하나를 만족하는 $(i, j)$ 전체이다.

| 관계 | 여집합 |
|---|---|
| $\{(k, k) : k \ge 0\}$ | $j \ge i + 1$ 또는 $i \ge j + 1$ |
| $\{(k, k + 1) : k \ge 0\}$ | $j \ge i + 2$ 또는 $i \ge j$ |
| $\{(k + 1, k) : k \ge 0\}$ | $j \ge i$ 또는 $i \ge j + 2$ |
| $\{(0, 0)\}$ | $i \ge 1$ 또는 $j \ge 1$ |

HG (1)의 (ii), (iii), (iv)에 의해 네 여집합은 모두 끼울 수 있는 관계이고, $\mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$ 전체도 HG (1)(iii)에서 $s = t = 0$으로 둔 것이므로 그렇다.

$q, p \in Q$를 고정하고, $(q, x) \dashrightarrow (p, y)$가 아닌 $x, y \in W_r$를 생각한다. HG (3)의 (i)이면 모든 $x$, $y$가 그렇다. HG (3)의 (ii)이면, $(x(i), y(i)) \notin \rho_i$인 $i$가 있는 $x$, $y$가 그렇다. $1 \le i \le r$마다, $i$에서는 $\rho_i$의 여집합을, 다른 자리에서는 $\mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$ 전체를 조건으로 두면, HG (2)에 의해 그런 $x$, $y$의 $\operatorname{enc}(q, x)\#\operatorname{rev}(\operatorname{enc}(p, y))\#$ 전체와 $\operatorname{rev}(\operatorname{enc}(q, x))\#\operatorname{enc}(p, y)\#$ 전체는 문맥자유언어이다. $i$와 $(q, p) \in Q \times Q$에 대한 유한 합집합을 만들면 $B$와 $B'$이다.

**(3)** $N = \{\#\}\operatorname{rev}(C)\{\#\}D^{\star}$라 하고 다음 언어를 생각한다.
$$
\begin{aligned}
F_0 &= \Sigma^* - D^{+}, \\
F_1 &= (C - \{q_0\}\{a_1\}^{\star})N, \\
F_2 &= \{q_0a_1^{x+2}\}\{a_1\}^{\star}N, \\
F_3 &= \{q_0\}\{\varepsilon, a_1\}^xN, \\
F_4 &= D^{\star}C\{\#\} \\
&\quad\ (\operatorname{rev}(C) - \{a_r\}^{\star} \cdots \{a_1\}^{\star}\{h\}) \\
&\quad\ \{\#\}, \\
F_5 &= D^{\star}BD^{\star}, \\
F_6 &= C\{\#\}(D')^{\star}B'(D')^{\star} \\
&\quad\ \operatorname{rev}(C)\{\#\}
\end{aligned}
$$
여기서 $D' = \operatorname{rev}(C)\{\#\}C\{\#\}$이다. $N$, $D$, $D'$이 정규언어이고 (2)가 있으므로 모두 문맥자유언어이다. 이들의 합집합이 $\Sigma^* - (L_1 \cap L_2(x + 1))$임을 보인다.

$F_1, \dots, F_6$은 $D^{+}$의 부분집합이다. $CN = D^{+}$이고, 배치의 조각을 그대로와 뒤집은 것으로 번갈아 적은 단어 가운데 그대로 적은 것으로 시작해 뒤집은 것으로 끝나는 것은 모두 $D^{+}$의 원소이기 때문이다. $w \in D^{+}$를 (1)처럼 $c_1, \dots, c_{2k}$로 쓰자. 조각이 하나로 정해지므로 다음이 성립한다.
- $w \in F_1$인 것은 $\operatorname{enc}(c_1)$이 $q_0a_1^i$ 꼴이 아닌 것이다. $w \in F_2$인 것은 $i \ge x + 2$인 $i$로, $w \in F_3$인 것은 $0 \le i \le x$인 $i$로 $\operatorname{enc}(c_1) = q_0a_1^i$인 것이다. 따라서 $w \in F_1 \cup F_2 \cup F_3$인 것은 $\operatorname{enc}(c_1) \ne q_0a_1^{x+1}$인 것, 곧 $c_1 \ne (q_0, \langle x + 1 \rangle \frown \vec{0}_{r-1})$인 것이다.
- $w \in F_4$인 것은 $c_{2k}$의 상태가 $h$가 아닌 것이다.
- $w \in F_5$인 것은 $c_i \dashrightarrow c_{i+1}$이 아닌 홀수 $i$($1 \le i < 2k$)가 있는 것이다. $i$가 홀수이면 $i$째와 $i + 1$째 조각의 앞뒤에 조각이 짝수 개씩 있어 둘씩 묶으면 $D^{\star}$의 단어이다.
- $w \in F_6$인 것은 $c_i \dashrightarrow c_{i+1}$이 아닌 짝수 $i$($1 \le i < 2k$)가 있는 것이다. $i$가 짝수이면 앞의 $i - 1$개는 첫 조각과 $D'$의 단어들이고, 뒤의 $2k - i - 1$개는 $D'$의 단어들과 마지막 조각이다.

그러므로 $w \in F_1 \cup \dots \cup F_6$인 것은 (1)의 (i)($x$ 대신 $x + 1$), (ii), (iii) 가운데 하나라도 성립하지 않는 것, 곧 $w \notin L_1 \cap L_2(x + 1)$인 것이다. $L_1 \cap L_2(x + 1) \subseteq D^{+}$이므로 $D^{+}$에 들지 않는 단어는 모두 여집합에 들고, 그것이 $F_0$이다.

**문법.** $F_0 \cup F_1 \cup F_4 \cup F_5 \cup F_6$과 $\{a_1\}^{\star}N$, $N$, $\{\varepsilon, a_1\}$은 $x$와 관계없는 문맥자유언어이다. [[context-free-grammar|문맥자유문법]]의 (5)(ii)를 거듭 써서, 이들을 만드는 문법을 변수의 집합이 쌍마다 서로소이게 잡고 그 시작 변수를 차례로 $S_0$, $Z$, $Z'$, $Y$라 하자. 네 문법의 변수와 새 변수 $S$ 전체를 $V$, 네 문법의 규칙과 $S \to S_0$ 전체를 $P_0$이라 한다. $P_0$에 진술의 두 규칙을 더하면, 왼쪽이 네 문법의 변수인 규칙은 그 문법의 것뿐이므로 문맥자유문법의 (4)에 의해 $S_0$, $Z$, $Z'$, $Y$가 만드는 언어는 그대로이다. 문맥자유문법의 (3)과 [[splitting-a-derivation|유도를 나누기]]의 (3)에 의해 이 문법이 만드는 언어는
$$
\begin{aligned}
(F_0 \cup F_1 \cup{} &F_4 \cup F_5 \cup F_6) \\
&\cup \{q_0a_1^{x+2}\}\{a_1\}^{\star}N \\
&\cup \{q_0\}\{\varepsilon, a_1\}^xN
\end{aligned}
$$
이고, 이것은 $F_0, \dots, F_6$의 합집합이다. $x = 0$이면 $Y^0 = \varepsilon$이고 $\{\varepsilon, a_1\}^0 = \{\varepsilon\}$이므로 이때에도 맞는다.

**(4)** 여집합이 $\Sigma^*$인 것은 $L_1 \cap L_2(x + 1) = \emptyset$인 것이고, HG (5)에 의해 $\mathcal{N}$이 $(q_0, \langle x + 1 \rangle \frown \vec{0}_{r-1})$에서 멈추지 않는 것이다.
:::

## 예시와 반례

:::example[틀린 기록에서 틀린 곳 하나 찾기]
계산 기록의 문법의 예에 나온, 첫째 계수기를 둘째로 옮기는 기계를 다시 봅시다. $I(q) = \operatorname{dec}(1, p, h)$, $I(p) = \operatorname{inc}(2, q)$이고 $a_1 = a$, $a_2 = b$입니다. $x + 1 = 1$, 곧 $x = 0$일 때 다음 단어들은 모두 기록이 아닙니다.

- $qa\#p\#qb$: $\#$으로 끝나지 않습니다. $F_0$의 단어입니다.
- $qab\#bp\#qbb\#bbh\#$: 처음 배치에 $b$가 있습니다. $F_1$의 단어입니다.
- $qaa\#ap\#$: 처음에 $a$가 많고 끝이 멈춤 상태가 아닙니다. $F_2$와 $F_4$의 단어입니다.
- $q\#h\#$: 처음에 $a$가 적습니다. $F_3$의 단어입니다.
- $qa\#p\#$: 끝이 멈춤 상태가 아닙니다. $F_4$의 단어입니다.
- $qa\#p\#qbb\#bbh\#$: $2$째와 $3$째 배치가 어긋납니다. $F_6$의 단어입니다.

셋째 단어처럼 잘못이 둘 이상인 단어는 언어 여럿에 듭니다. 합집합이므로 하나에만 들면 됩니다.
:::

:::example[어긋난 쌍의 문법 하나]
위의 기계에서 $q$에서 $p$로 가는 걸음은 첫째 계수기를 하나 줄이고 둘째를 그대로 둡니다. 첫째에서 어긋난 것은 $j \ge i$이거나 $i \ge j + 2$인 $qa^ib^k\#b^la^jp\#$입니다. 앞의 것은
$$
\begin{aligned}
S &\to qAp\#, \\
A &\to aAa \mid J, \\
J &\to Ja \mid R, \\
R &\to bR \mid Rb \mid \#
\end{aligned}
$$
이 만듭니다. $J$는 오른쪽에만 $a$를 더하고, $R$는 $b$를 양쪽에 마음대로 붙입니다. 둘째 계수기는 맞든 틀리든 상관하지 않습니다.
:::

:::counterexample[두 다음 상태가 같은 빼기 명령]
계수기가 하나인 기계에 $I(q) = \operatorname{dec}(1, p, p)$를 허락했다고 합시다. $(q, \langle i \rangle)$ 다음은 $i \ge 1$이면 $(p, \langle i - 1 \rangle)$, $i = 0$이면 $(p, \langle 0 \rangle)$입니다. 그러면 $q$에서 $p$로 가는 걸음의 $(i, j)$ 전체는 $\{(k + 1, k) : k \ge 0\} \cup \{(0, 0)\}$이고 계산 기록의 문법의 (3)의 네 관계 가운데 하나가 아닙니다. 계수기가 여럿이면 한 걸음의 조건이 계수기마다의 조건 한 벌로 적히지 않아서, 위의 증명처럼 계수기 하나만 가리키는 것으로 끝나지 않습니다.
:::

:::counterexample[여집합이 문맥자유라고 해서]
$L_1 \cap L_2(x + 1)$의 여집합이 문맥자유이고 $L_1$과 $L_2(x + 1)$이 모두 문맥자유여도, 이것만으로 $L_1 \cap L_2(x + 1)$이 문맥자유라고 말할 수는 없습니다. 문맥자유언어의 교집합과 여집합의 (1)과 (2)가 보여 주듯이 두 연산은 모두 문맥자유언어를 문맥자유가 아닌 언어로 보내기도 합니다.
:::

## 확인 질문

:::check[예시의 기계에서 x = 0 일 때 여집합에 들지 않는 가장 짧은 단어는 무엇일까요?]
처음 배치는 $(q, \langle 1, 0 \rangle)$이고 배치 네 개를 지나 멈춥니다. 여집합에 들지 않는 단어는 $qa\#p\#qb\#bh\#$과, 그 끝에 $hb\#bh\#$을 몇 번 붙인 것입니다. 가장 짧은 것은 길이가 $2 + 1 + 1 + 1 + 2 + 1 + 2 + 1 = 11$인 $qa\#p\#qb\#bh\#$입니다.
:::

:::check[기계가 멈추지 않으면 (3)의 문법은 어떤 언어를 만들까요?]
(4)에 의해 $\Sigma^*$입니다. 변수 하나와, $S \to \varepsilon$과 글자마다의 $S \to aS$만으로 만들 수 있는 쉬운 언어인데, (3)의 문법은 그것을 아주 복잡한 방법으로 만듭니다. 문법의 모양만 보고는 이 언어가 모든 단어인지 알아채기 어렵습니다.
:::
