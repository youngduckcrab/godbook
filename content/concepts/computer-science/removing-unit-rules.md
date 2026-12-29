---
title: 변수 하나로 가는 규칙 없애기
title_en: Removing Unit Rules
aliases: [단위 규칙, 단위 규칙의 제거, 단위 생성규칙, unit rule elimination, unit production, chain rule of a grammar]
kind: theorem
field: computer-science
msc: ["68Q42", "68Q45"]
level: undergrad
summary: 오른쪽이 변수 하나뿐인 규칙을 단위 규칙이라 한다. 단위 규칙을 따라 갈 수 있는 변수를 모두 찾아 그 변수의 나머지 규칙을 옮겨 적으면, 변수마다 만드는 언어를 바꾸지 않고 단위 규칙을 없앨 수 있다.
requires: [removing-empty-rules, context-free-grammar, splitting-a-derivation, string-of-symbols, pigeonhole-principle, well-ordering-principle, mathematical-induction, strong-induction]
proof: full
sources:
  - ref: afp-formal-languages
    loc: "Context_Free_Grammar.thy:2335 (subsection Unit-Freeness), 2337 (Unit_free), 2340 (rhs_if_Unit_Eps_free); Chomsky_Normal_Form.thy:1006–1036 (unit_elim, lang_unit_elim 을 쓰는 곳)"
    checked: original
    note: "출처의 Unit_free 는 오른쪽이 변수 하나인 규칙이 없다는 뜻이다. Chomsky_Normal_Form.thy 는 lang_unit_elim 을 인용해 단위 규칙을 없앤 문법의 언어가 그대로라는 것을 쓴다. 이 항목은 새 규칙의 집합을 식으로 적고, 빈 규칙이 있는 문법에서도 성립하므로 빈 규칙이 없다는 가정을 두지 않는다."
  - ref: moore-automata-languages-grammars
    loc: "Exercise 41, p.19"
    checked: original
    note: "모든 문맥자유문법을 촘스키 정규형으로 고칠 수 있음을 보이라는 연습문제이고, 단위 규칙을 따로 다루지는 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 무작위 문법에서 정규형과 교집합의 구성을 셈해 맞추고 펌핑의 경우 나누기를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유문법 $G = (V, \Sigma, P, S)$와 생성규칙, 언어 $L_A(G)$는 [[context-free-grammar|문맥자유문법]]의 것이다. 오른쪽이 변수 하나인 생성규칙 $A \to B$($A, B \in V$)를 **단위 규칙**(unit rule)이라 한다.

$A, B \in V$에 대하여, $B_0 = A$, $B_m = B$이고 $1 \le i \le m$인 모든 $i$에서 $(B_{i-1}, B_i) \in P$인 변수의 열 $B_0, B_1, \dots, B_m$($m \ge 0$)이 있다는 것을 $A \rightsquigarrow B$로 쓴다. $m$을 이 열의 걸음의 수라 한다. $m = 0$이어도 되므로 $A \rightsquigarrow A$이고, $A \rightsquigarrow B$이고 $B \rightsquigarrow C$이면 $A \rightsquigarrow C$이다. 이제
$$
\begin{aligned}
P' = \{(A, \gamma) :\ &A \rightsquigarrow B,\ (B, \gamma) \in P \text{이고} \\
&\gamma \text{가 변수 하나가 아닌} \\
&B \in V \text{가 있다}\}
\end{aligned}
$$
라 하고 $G' = (V, \Sigma, P', S)$로 둔다.

1. (단위 규칙 따라가기) $A \rightsquigarrow B$이면 걸음의 수가 $|V| - 1$ 이하인 그런 열이 있다.
2. (언어) $G'$은 단위 규칙이 없는 문맥자유문법이고, 모든 $A \in V$에서 $L_A(G') = L_A(G)$이다. 특히 $L(G') = L(G)$이다.
3. (오른쪽) $P'$의 규칙의 오른쪽은 모두 $P$의 어떤 규칙의 오른쪽이다. 특히 $G$에 오른쪽이 $\varepsilon$인 규칙이 없으면 $G'$에도 없다.
:::

:::english
Context-free grammars $G = (V, \Sigma, P, S)$, production rules and the languages $L_A(G)$ are as in "context-free grammar". A production rule $A \to B$ ($A, B \in V$) whose right-hand side is a single variable is called a **unit rule**.

For $A, B \in V$ write $A \rightsquigarrow B$ if there is a sequence of variables $B_0, B_1, \dots, B_m$ ($m \ge 0$) with $B_0 = A$, $B_m = B$ and $(B_{i-1}, B_i) \in P$ for all $1 \le i \le m$. The number $m$ is called the number of steps of this sequence. Since $m = 0$ is allowed, $A \rightsquigarrow A$; and if $A \rightsquigarrow B$ and $B \rightsquigarrow C$ then $A \rightsquigarrow C$. Now let
$$
\begin{aligned}
P' = \{(A, \gamma) :\ &\text{there is } B \in V \text{ with} \\
&A \rightsquigarrow B,\ (B, \gamma) \in P \text{ and} \\
&\gamma \text{ not a single variable}\}
\end{aligned}
$$
and $G' = (V, \Sigma, P', S)$.

1. (Following unit rules) If $A \rightsquigarrow B$, then there is such a sequence with at most $|V| - 1$ steps.
2. (Languages) $G'$ is a context-free grammar without unit rules, and $L_A(G') = L_A(G)$ for all $A \in V$. In particular $L(G') = L(G)$.
3. (Right-hand sides) The right-hand side of every rule of $P'$ is the right-hand side of some rule of $P$. In particular, if $G$ has no rule with right-hand side $\varepsilon$, neither has $G'$.
:::

## 직관

단위 규칙 $A \to B$는 이름만 바꿉니다. 글자가 생기지도 않고 기호열이 길어지지도 않습니다. $A \to B$와 $B \to A$가 함께 있으면 두 이름을 끝없이 오갈 수도 있습니다. 이런 걸음은 유도의 길이만 늘리므로 없애고 싶습니다.

$A$에서 이름을 몇 번 바꾸어 $C$가 되었고, 그다음에 $C \to \gamma$라는 진짜 규칙을 썼다고 합시다. 그러면 $A \to \gamma$를 규칙으로 더해 두고 한 걸음에 가면 됩니다. 이름을 바꾸어 갈 수 있는 변수마다 진짜 규칙을 $A$의 규칙으로 옮겨 적으면, 이름을 바꾸는 규칙은 더 필요하지 않습니다.

## 증명

:::idea
$A \to B$이면 $L_B(G) \subseteq L_A(G)$이다. 거꾸로 유도의 첫 규칙이 단위 규칙이면, 다음 변수에서 시작하는 더 짧은 유도에 귀납 가정을 쓰고 그 첫 규칙을 옮겨 온다.
:::

:::hint
(1)은 걸음의 수가 가장 적은 열을 잡는다. 같은 변수가 두 번 나오면 그 사이를 잘라 낼 수 있다.
:::

:::hint
(2)의 한쪽은 [[splitting-a-derivation|유도를 나누기]]의 (4)로 규칙마다 확인한다. 다른 쪽은 유도의 길이에 대한 귀납법을 쓰고, 첫 규칙이 단위 규칙인지 아닌지로 나눈다.
:::

:::proof
[[context-free-grammar|문맥자유문법]]의 번호에 "CFG", [[splitting-a-derivation|유도를 나누기]]의 번호에 "SD"를 붙여 인용한다.

**(1)** $A \rightsquigarrow B$인 열 가운데 걸음의 수 $m$이 가장 작은 것 $B_0, \dots, B_m$을 잡는다([[well-ordering-principle|정렬 원리]]의 (가)). $i < j$이고 $B_i = B_j$이면 $B_0, \dots, B_i, B_{j+1}, \dots, B_m$도 $A$에서 $B$로 가는 열이고 걸음의 수가 $m - (j - i) < m$이므로 모순이다. 따라서 $B_0, \dots, B_m$은 서로 다르고, [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $m + 1 \le |V|$이다.

**(3)** 정의에서 바로 나온다. 그래서 $P'$은 $V$와, $P$의 규칙의 오른쪽 전체로 된 유한집합의 곱의 부분집합이고, 유한집합이다.

**(2)** 정의에 의해 $P'$에는 단위 규칙이 없다.

$L_A(G') \subseteq L_A(G)$: $(B, C) \in P$이면 CFG (3)에 의해 $L_C(G) \subseteq L_B(G)$이다. 걸음의 수에 대한 [[mathematical-induction|귀납법]]으로 $A \rightsquigarrow B$이면 $L_B(G) \subseteq L_A(G)$이다. $K_A = L_A(G)$로 두고 $G'$에 SD (4)를 쓴다. $(A, X_1 \cdots X_k) \in P'$이면 $A \rightsquigarrow B$이고 $(B, X_1 \cdots X_k) \in P$인 $B$가 있으므로, SD (3)과 CFG (3)에 의해
$$
\begin{aligned}
K_{X_1} \cdots K_{X_k} &= L_{X_1 \cdots X_k}(G) \\
&\subseteq L_B(G) \subseteq L_A(G) = K_A
\end{aligned}
$$
이다.

$L_A(G) \subseteq L_A(G')$: 모든 $A \in V$와 $w \in \Sigma^*$에서 $A \Rightarrow_G^{n} w$이면 $w \in L_A(G')$임을 $n$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. CFG (3)에 의해 $\gamma \Rightarrow_G^{n-1} w$인 $(A, \gamma) \in P$가 있다.
- $\gamma$가 변수 하나 $B$이면 귀납 가정에 의해 $w \in L_B(G')$이고, CFG (3)에 의해 $w \in L_{\gamma'}(G')$인 $(B, \gamma') \in P'$이 있다. $P'$의 정의에 의해 $B \rightsquigarrow C$이고 $(C, \gamma') \in P$이며 $\gamma'$이 변수 하나가 아닌 $C$가 있다. $A \rightsquigarrow B \rightsquigarrow C$이므로 $(A, \gamma') \in P'$이고, 다시 CFG (3)에 의해 $w \in L_A(G')$이다.
- $\gamma = X_1 \cdots X_k$가 변수 하나가 아니면 $A \rightsquigarrow A$이므로 $(A, \gamma) \in P'$이다. SD (2)에 의해 $w = w_1 \cdots w_k$이고 $X_i \Rightarrow_G^{n_i} w_i$이며 $n_i \le n - 1$이다. $X_i$가 변수이면 귀납 가정에 의해 $w_i \in L_{X_i}(G')$이고, 글자이면 $w_i = X_i$이다. SD (3)과 CFG (3)에 의해 $w \in L_\gamma(G') \subseteq L_A(G')$이다.
:::

## 예시와 반례

:::example[식의 문법에서 단위 규칙 없애기]
글자가 $x$, $+$, $\times$, $($, $)$이고 규칙이
$$
\begin{gathered}
E \to E{+}T \mid T, \qquad T \to T{\times}F \mid F, \\
F \to (E) \mid x
\end{gathered}
$$
인 문법에서 단위 규칙은 $E \to T$와 $T \to F$이고 $E \rightsquigarrow T \rightsquigarrow F$입니다. 뒤에 있는 변수의 규칙을 앞으로 옮기면
$$
\begin{aligned}
E &\to E{+}T \mid T{\times}F \mid (E) \mid x, \\
T &\to T{\times}F \mid (E) \mid x, \\
F &\to (E) \mid x
\end{aligned}
$$
입니다. $x$를 만드는 유도가 $E \Rightarrow T \Rightarrow F \Rightarrow x$에서 $E \Rightarrow x$로 짧아집니다.
:::

:::example[서로를 가리키는 두 변수]
$S \to A \mid a$, $A \to S \mid b$에서 $S \rightsquigarrow A$이고 $A \rightsquigarrow S$입니다. 새 규칙은 $S \to a \mid b$와 $A \to a \mid b$입니다. 원래 문법에서는 $S \Rightarrow A \Rightarrow S \Rightarrow A \Rightarrow b$처럼 $b$로 가는 유도가 얼마든지 길어질 수 있지만 새 문법에서는 한 걸음뿐입니다.
:::

:::counterexample[바로 다음 변수의 규칙만 옮기면]
$S \to A$, $A \to B$, $B \to b$에서 단위 규칙을 한 번만 따라가서 $S$에 $A$의 규칙 가운데 단위 규칙이 아닌 것을 옮기면 옮길 것이 없습니다. 그러면 $S$에는 규칙이 하나도 없고 단어 $b$를 잃습니다. $S \rightsquigarrow B$까지 따라가야 $S \to b$를 얻습니다.
:::

:::counterexample[빈 규칙을 없애기 전에 단위 규칙을 없애면]
$S \to AB$, $A \to a \mid \varepsilon$, $B \to b$에는 단위 규칙이 없습니다. 그런데 여기서 [[removing-empty-rules|빈 규칙을 없애면]] $S \to AB \mid B$, $A \to a$, $B \to b$가 되어 단위 규칙 $S \to B$가 생깁니다. 둘 다 없애려면 빈 규칙을 먼저 없애야 합니다. (3)에 의해 단위 규칙을 없앨 때는 빈 규칙이 다시 생기지 않습니다.
:::

## 확인 질문

:::check[모든 규칙이 단위 규칙이면 새 문법은 어떻게 될까요?]
옮겨 적을 규칙이 없으므로 $P' = \emptyset$이고, 모든 변수에서 만드는 언어가 $\emptyset$입니다. 원래 문법에서도 글자가 생기지 않고 변수가 사라지지도 않으므로 단어로 가는 유도가 없습니다.
:::

:::check[단위 규칙을 없애면 규칙의 수는 줄어들까요?]
늘어날 수 있습니다. 위의 식의 문법은 규칙이 여섯 개에서 아홉 개로 늘었습니다. 줄어드는 것은 유도의 길이입니다.
:::
