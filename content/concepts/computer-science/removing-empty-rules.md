---
title: 빈 규칙 없애기
title_en: Removing Empty Rules
aliases: [빈 생성규칙의 제거, 지워지는 변수, 엡실론 규칙 제거, epsilon-rule elimination, nullable variable]
kind: theorem
field: computer-science
msc: ["68Q42", "68Q45"]
level: undergrad
summary: 문맥자유문법에서 빈 단어를 만들 수 있는 변수를 유한 단계에 모두 찾고, 규칙의 오른쪽에서 그런 변수를 지운 규칙을 더한 뒤 오른쪽이 빈 규칙을 버린다. 그러면 변수마다 만드는 언어에서 빈 단어만 빠진다.
requires: [context-free-grammar, splitting-a-derivation, formal-language, string-of-symbols, finite-set, subset-of-finite-set, number-of-elements-is-unique, mathematical-induction, strong-induction]
proof: full
sources:
  - ref: afp-formal-languages
    loc: "Context_Free_Grammar.thy:2220 (subsection Epsilon-Freeness), 2276 (Eps_free); Chomsky_Normal_Form.thy:1006–1036 (cnf_of 와 cnf_of_CNF_Lang 에서 eps_elim, lang_eps_elim 을 쓰는 곳)"
    checked: original
    note: "출처의 Eps_free 는 오른쪽이 빈 규칙이 없다는 뜻이다. Chomsky_Normal_Form.thy 는 빈 규칙을 없앤 문법 eps_elim ps 의 언어가 원래 언어에서 빈 단어를 뺀 것이라는 lang_eps_elim 을 인용해 쓴다. 이 항목은 새 규칙의 집합을 식으로 적고, 포함 관계 하나는 규칙마다의 확인으로, 다른 하나는 유도의 길이에 대한 귀납법으로 증명한다."
  - ref: moore-automata-languages-grammars
    loc: "Exercise 41, p.19; §10, Lemma 2 의 증명, p.22"
    checked: original
    note: "촘스키 정규형으로 고치라는 연습문제이다. 출처의 정의는 규칙이 시작 변수에서 빈 단어로 가는 것 하나뿐인 문법을 예외로 허락한다. 이 항목은 예외를 두지 않고 언어에서 빈 단어를 뺀다. Lemma 2 의 증명은 시작 변수 말고는 빈 단어를 만드는 변수가 없는 문법으로 고칠 수 있다는 것을 독자의 연습으로 두고, 첫째 확인 질문이 그런 문법을 얻는 방법이다."
  - ref: bousquet-melou-rational-algebraic-series
    loc: "Example 3.6, p.20 (Dyck words)"
    checked: original
    note: "예시 '올바른 괄호열의 문법'에서 얻는 네 규칙은 출처가 비지 않은 Dyck words 의 문법으로 드는 네 규칙과 같다. 출처의 문맥자유문법은 처음부터 규칙의 오른쪽이 비지 않은 것으로 정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 무작위 문법에서 정규형과 교집합의 구성을 셈해 맞추고 펌핑의 경우 나누기를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유문법 $G = (V, \Sigma, P, S)$와 생성규칙, 언어 $L_\alpha(G)$는 [[context-free-grammar|문맥자유문법]]의 것이고, 기호열을 차례로 이어 붙인 $c_1 \cdots c_k$는 [[formal-language|언어와 언어의 연산]]의 것이다. 오른쪽이 $\varepsilon$인 생성규칙 $A \to \varepsilon$을 **빈 규칙**(empty rule)이라 한다.

**지워지는 변수.** $\varepsilon \in L_A(G)$인 변수 $A \in V$를 **지워지는 변수**(nullable variable)라 하고, 그 전체의 집합을 $N$으로 쓴다. 또 $V$의 부분집합 $N_0, N_1, N_2, \dots$를
$$
\begin{aligned}
N_0 &= \emptyset, \\
N_{j+1} &= \{A \in V : \gamma \in N_j^* \text{인} \\
&\qquad (A, \gamma) \in P \text{가 있다}\}
\end{aligned}
$$
로 정한다. $N_j^*$는 $N_j$ 위의 기호열 전체이다.

**빈 규칙을 없앤 문법.** 생성규칙 $(A, X_1 \cdots X_k) \in P$($X_i \in V \cup \Sigma$)와, $1 \le i \le k$마다 다음 가운데 하나를 만족하는 $c_1, \dots, c_k$를 생각한다.
- $c_i = X_i$이다.
- $X_i \in N$이고 $c_i = \varepsilon$이다.

이런 규칙과 $c_1, \dots, c_k$로서 $c_1 \cdots c_k \ne \varepsilon$인 것 모두에서 얻는 $(A, c_1 \cdots c_k)$ 전체의 집합을 $P'$이라 하고, $G' = (V, \Sigma, P', S)$로 둔다.

1. (지워지는 변수 찾기) 모든 $j \ge 0$에서 $N_j \subseteq N_{j+1}$이고, $j \ge |V|$이면 $N_j = N$이다.
2. (지워지는 기호열) $\gamma \in (V \cup \Sigma)^*$에 대하여 $\varepsilon \in L_\gamma(G)$인 것은 정확히 $\gamma \in N^*$일 때이다.
3. (언어) $G'$은 빈 규칙이 없는 문맥자유문법이고, 모든 $A \in V$에서
   $$
   L_A(G') = L_A(G) - \{\varepsilon\}
   $$
   이다. 특히 $L(G') = L(G) - \{\varepsilon\}$이다. $P'$의 규칙의 오른쪽의 길이는 그 규칙을 얻은 $P$의 규칙의 오른쪽의 길이 이하이다.
:::

:::english
Context-free grammars $G = (V, \Sigma, P, S)$, production rules and the languages $L_\alpha(G)$ are as in "context-free grammar"; the concatenation $c_1 \cdots c_k$ of several strings is as in "languages and operations on languages". A production rule $A \to \varepsilon$ with right-hand side $\varepsilon$ is called an **empty rule**.

**Nullable variables.** A variable $A \in V$ with $\varepsilon \in L_A(G)$ is called **nullable**; the set of all nullable variables is written $N$. Define subsets $N_0, N_1, N_2, \dots$ of $V$ by
$$
\begin{aligned}
N_0 &= \emptyset, \\
N_{j+1} &= \{A \in V : \text{there is } (A, \gamma) \in P \\
&\qquad \text{with } \gamma \in N_j^*\}.
\end{aligned}
$$
Here $N_j^*$ is the set of all strings over $N_j$.

**The grammar without empty rules.** Consider a production rule $(A, X_1 \cdots X_k) \in P$ ($X_i \in V \cup \Sigma$) and $c_1, \dots, c_k$ such that for each $1 \le i \le k$ one of the following holds.
- $c_i = X_i$.
- $X_i \in N$ and $c_i = \varepsilon$.

Let $P'$ be the set of all $(A, c_1 \cdots c_k)$ obtained from such rules and such $c_1, \dots, c_k$ with $c_1 \cdots c_k \ne \varepsilon$, and put $G' = (V, \Sigma, P', S)$.

1. (Finding the nullable variables) $N_j \subseteq N_{j+1}$ for all $j \ge 0$, and $N_j = N$ for $j \ge |V|$.
2. (Nullable strings) For $\gamma \in (V \cup \Sigma)^*$, $\varepsilon \in L_\gamma(G)$ exactly when $\gamma \in N^*$.
3. (Languages) $G'$ is a context-free grammar without empty rules, and for all $A \in V$
   $$
   L_A(G') = L_A(G) - \{\varepsilon\}.
   $$
   In particular $L(G') = L(G) - \{\varepsilon\}$. The right-hand side of a rule of $P'$ is at most as long as the right-hand side of the rule of $P$ it was obtained from.
:::

## 직관

빈 규칙이 있으면 유도 도중에 기호열이 길어졌다가 다시 짧아질 수 있습니다. 그러면 길이가 $3$인 단어를 만드는 유도가 얼마나 긴 기호열을 거치는지 짐작하기 어렵습니다. 빈 규칙이 없으면 기호열의 길이는 줄지 않습니다.

빈 규칙을 그냥 버리면 안 됩니다. $S \to aSb \mid \varepsilon$에서 $S \to \varepsilon$을 버리면 유도가 끝나지 않습니다. 대신 "나중에 $\varepsilon$이 될 변수는 처음부터 쓰지 않는다"고 생각합니다. $aSb$의 $S$가 나중에 사라질 것이라면 처음부터 $ab$로 쓰면 됩니다. 그래서 $S \to aSb$ 옆에 $S \to ab$를 더합니다. 이렇게 사라질 변수를 미리 지운 규칙을 모두 더해 두면 빈 규칙은 필요 없어지고, 처음부터 끝까지 아무것도 남지 않는 단어 $\varepsilon$만 잃습니다.

어떤 변수가 사라질 수 있는지는 차례로 찾습니다. 빈 규칙이 있는 변수가 먼저이고, 오른쪽이 이미 찾은 변수로만 되어 있는 규칙이 있으면 그 왼쪽도 사라질 수 있습니다. 새로 찾은 변수가 없으면 멈춥니다. 변수가 유한 개이므로 반드시 멈춥니다.

## 증명

:::idea
단어 $w = w_1 \cdots w_k$를 규칙 $A \to X_1 \cdots X_k$로 만들 때 $w_i = \varepsilon$인 $X_i$를 미리 지운다. 거꾸로 지운 변수는 원래 문법에서 $\varepsilon$으로 바꿀 수 있다.
:::

:::hint
(1)에서 $N_j = N_{j+1}$이 한 번 일어나면 그 뒤로는 바뀌지 않는다. 처음으로 이렇게 되는 $j$가 $|V|$보다 클 수 있는가?
:::

:::hint
$L_A(G) \subseteq K_A$ 꼴의 포함 관계는 [[splitting-a-derivation|유도를 나누기]]의 (4)로 규칙마다 확인한다. (1)에서는 $A \notin N_{|V|}$일 때 $K_A = \Sigma^* - \{\varepsilon\}$으로 두라.
:::

:::proof
[[context-free-grammar|문맥자유문법]]의 번호에 "CFG", [[splitting-a-derivation|유도를 나누기]]의 번호에 "SD"를 붙여 인용한다.

**(2)** $\gamma = X_1 \cdots X_k$라 하자. SD (3)에 의해 $L_\gamma(G) = L_{X_1}(G) \cdots L_{X_k}(G)$이고, 단어를 이어 붙인 것이 $\varepsilon$인 것은 모든 조각이 $\varepsilon$일 때뿐이므로, $\varepsilon \in L_\gamma(G)$인 것은 정확히 모든 $i$에서 $\varepsilon \in L_{X_i}(G)$일 때이다. $X_i$가 글자이면 $L_{X_i}(G) = \{X_i\}$이므로 아니고, 변수이면 이것은 $X_i \in N$이라는 것이다.

**(1)** $N_0 = \emptyset \subseteq N_1$이고, $N_{j-1} \subseteq N_j$이면 $N_{j-1}^* \subseteq N_j^*$이므로 $N_j \subseteq N_{j+1}$이다. [[mathematical-induction|수학적 귀납법]]으로 첫 주장을 얻는다. $N_{j+1}$은 $N_j$만으로 정해지므로 $N_j = N_{j+1}$이면 $i \ge j$인 모든 $i$에서 $N_i = N_j$이다. $0 \le j \le |V|$인 모든 $j$에서 $N_j \ne N_{j+1}$이라면 $|N_{j+1}| \ge |N_j| + 1$이므로 $|N_{|V|+1}| \ge |V| + 1$이 되어 $V$의 [[subset-of-finite-set|부분집합]]의 원소가 $|V|$개보다 많게 되므로 모순이다. 따라서 $N_j = N_{j+1}$인 $j \le |V|$가 있고, $M = N_{|V|}$로 두면 $i \ge |V|$인 모든 $i$에서 $N_i = M$이다. $M = N$을 보이면 된다.

$M \subseteq N$: 모든 $j$에서 $N_j \subseteq N$임을 귀납법으로 보인다. $N_0 = \emptyset$이다. $N_j \subseteq N$이고 $A \in N_{j+1}$이면 $\gamma \in N_j^* \subseteq N^*$인 $(A, \gamma) \in P$가 있고, (2)와 CFG (3)에 의해 $\varepsilon \in L_\gamma(G) \subseteq L_A(G)$이다.

$N \subseteq M$: $A \in M$이면 $K_A = \Sigma^*$, $A \in V - M$이면 $K_A = \Sigma^* - \{\varepsilon\}$으로 두고 SD (4)의 조건을 확인한다. 규칙 $A \to X_1 \cdots X_k$에서 $A \in M$이면 분명하다. $A \notin M$이라 하자. $M = N_{|V|+1}$이므로 $X_1 \cdots X_k \notin M^*$이고, $X_i \notin M$인 $i$가 있다. $X_i$가 글자이든 $V - M$의 변수이든 $K_{X_i}$에 $\varepsilon$이 없으므로 $K_{X_1} \cdots K_{X_k}$에도 $\varepsilon$이 없다. SD (4)에 의해 $L_A(G) \subseteq K_A$이고, $A \notin M$이면 $\varepsilon \notin L_A(G)$, 곧 $A \notin N$이다.

**(3)** $P$가 유한집합이고 규칙마다 $c_1, \dots, c_k$를 정하는 방법은 유한 가지이므로 $P'$은 유한집합이다. $c_i$의 길이는 $1$ 이하이므로 $c_1 \cdots c_k$의 길이는 $k$ 이하이다. 정의에 의해 $P'$에는 빈 규칙이 없다.

$L_A(G') \subseteq L_A(G) - \{\varepsilon\}$: $A \in V$마다 $K_A = L_A(G) - \{\varepsilon\}$으로 두고, 글자 $a$에서 $K_a = \{a\}$로 두어 $G'$에 SD (4)를 쓴다. 규칙 $(A, c_1 \cdots c_k) \in P'$이 $(A, X_1 \cdots X_k) \in P$에서 나왔다고 하고, $w$가 이 규칙의 오른쪽에 나오는 기호의 $K$를 차례로 이어 붙인 언어의 원소라 하자. $c_i = \varepsilon$인 $i$에서 $w_i = \varepsilon$으로 두면 $w = w_1 \cdots w_k$이고, $c_i = X_i$인 $i$에서 $w_i \in K_{X_i} \subseteq L_{X_i}(G)$이다. $c_i = \varepsilon$이면 $X_i \in N$이므로 역시 $w_i = \varepsilon \in L_{X_i}(G)$이다. SD (3)과 CFG (3)에 의해 $w \in L_{X_1 \cdots X_k}(G) \subseteq L_A(G)$이다. $c_1 \cdots c_k \ne \varepsilon$이므로 $c_i = X_i$인 $i$가 있고, 그 $w_i$는 $\varepsilon$이 아니므로 $w \ne \varepsilon$이다. 따라서 $w \in K_A$이다.

$L_A(G) - \{\varepsilon\} \subseteq L_A(G')$: 모든 $A \in V$와 $w \ne \varepsilon$에서 $A \Rightarrow_G^{n} w$이면 $w \in L_A(G')$임을 $n$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. CFG (3)과 SD (2)에 의해 $(A, X_1 \cdots X_k) \in P$와 $w = w_1 \cdots w_k$, $X_i \Rightarrow_G^{n_i} w_i$, $n_1 + \dots + n_k = n - 1$이 있다. $w_i \ne \varepsilon$이면 $c_i = X_i$로, $w_i = \varepsilon$이면 $c_i = \varepsilon$으로 둔다. $w_i = \varepsilon$이면 $X_i$는 글자가 아니고 $\varepsilon \in L_{X_i}(G)$이므로 $X_i \in N$이다. $w \ne \varepsilon$이므로 $w_i \ne \varepsilon$인 $i$가 있고 $c_1 \cdots c_k \ne \varepsilon$이다. 따라서 $(A, c_1 \cdots c_k) \in P'$이다. $w_i \ne \varepsilon$이고 $X_i \in V$이면 $n_i < n$이므로 귀납 가정에 의해 $w_i \in L_{X_i}(G') = L_{c_i}(G')$이고, $X_i$가 글자이면 $w_i = X_i$이다. $w_i = \varepsilon$이면 $w_i \in \{\varepsilon\} = L_{c_i}(G')$이다. SD (3)과 CFG (3)에 의해 $w \in L_{c_1 \cdots c_k}(G') \subseteq L_A(G')$이다.
:::

## 예시와 반례

:::example[올바른 괄호열의 문법]
$S \to aSbS \mid \varepsilon$에서는 $N_1 = \{S\}$이므로 $N = \{S\}$입니다. $aSbS$의 두 $S$를 각각 남기거나 지우면
$$
S \to aSbS \mid abS \mid aSb \mid ab
$$
를 얻습니다. 빈 규칙에서는 $c_1 \cdots c_k = \varepsilon$이므로 새 규칙이 나오지 않습니다. 단어 $aabb$의 원래 유도는 바깥 괄호를 만든 뒤 남는 $S$를 $\varepsilon$으로 바꾸어 끝나는데, 새 문법에서는 $S \Rightarrow aSb \Rightarrow aabb$ 두 걸음입니다.
:::

:::example[단계를 거쳐 찾는 지워지는 변수]
규칙이
$$
\begin{gathered}
S \to AB, \qquad A \to BB \mid a, \\
B \to b \mid \varepsilon
\end{gathered}
$$
인 문법에서 $N_1 = \{B\}$, $N_2 = \{A, B\}$, $N_3 = \{S, A, B\}$입니다. 변수가 셋이므로 (1)에 의해 $N = N_3$입니다. 새 규칙은
$$
\begin{gathered}
S \to AB \mid A \mid B, \\
A \to BB \mid B \mid a, \qquad B \to b
\end{gathered}
$$
입니다. $S \to A$나 $A \to B$처럼 오른쪽이 변수 하나인 규칙이 새로 생겼습니다.
:::

:::counterexample[빈 규칙을 버리기만 하면]
$S \to aSb \mid \varepsilon$에서 $S \to \varepsilon$만 버리면 $S \to aSb$가 남습니다. 이 문법에서 유도되는 기호열에는 늘 $S$가 하나 남아 있어 만드는 언어가 $\emptyset$입니다. $S \to ab$를 더해야 $\{a^n b^n : n \ge 1\}$이 됩니다.
:::

:::counterexample[지워지지 않는 변수까지 지우면]
$S \to aB$, $B \to b$가 만드는 언어는 $\{ab\}$입니다. $B$는 지워지는 변수가 아닙니다. 그런데도 $B$를 지운 규칙 $S \to a$를 더하면 원래 없던 단어 $a$가 생깁니다.
:::

## 확인 질문

:::check[L(G) 에 빈 단어가 있을 때, 빈 단어까지 그대로 만드는 문법을 얻으려면 어떻게 할까요?]
$G'$에 새 시작 변수 $S'$과 규칙 $S' \to S \mid \varepsilon$을 더하면 됩니다. $L_S$는 바뀌지 않으므로 새 문법이 만드는 언어는 $L(G') \cup \{\varepsilon\} = L(G)$입니다. 빈 규칙은 시작 변수에 하나만 남고, $S'$은 어느 규칙의 오른쪽에도 나오지 않습니다.
:::

:::check[규칙의 오른쪽에 지워지는 변수가 다섯 번 나오고 글자도 하나 있으면, 그 규칙에서 새 규칙이 많아야 몇 개 나올까요?]
변수마다 남기거나 지우므로 많아야 $2^5 = 32$개입니다. 글자가 있으므로 오른쪽이 $\varepsilon$이 되는 경우는 없습니다. 다르게 지워도 같은 기호열이 될 수 있어서 $32$개보다 적을 수도 있습니다. 예를 들어 $aSS$에서 앞의 $S$를 지운 것과 뒤의 $S$를 지운 것은 모두 $aS$입니다.
:::
