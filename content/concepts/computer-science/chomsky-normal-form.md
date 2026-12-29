---
title: 촘스키 정규형
title_en: Chomsky Normal Form
aliases: [CNF, 문맥자유문법의 정규형, Chomsky normal form of a context-free grammar]
kind: theorem
field: computer-science
msc: ["68Q42", "68Q45"]
level: undergrad
summary: 모든 규칙의 오른쪽이 변수 둘이거나 글자 하나인 문법을 촘스키 정규형이라 한다. 어떤 문맥자유문법에서도 네 단계의 정해진 절차로, 만드는 언어에서 빈 단어만 뺀 언어를 만드는 촘스키 정규형 문법을 얻는다.
requires: [context-free-grammar, splitting-a-derivation, removing-empty-rules, removing-unit-rules, formal-language, string-of-symbols, finite-set, mathematical-induction]
proof: full
sources:
  - ref: afp-formal-languages
    loc: "Chomsky_Normal_Form.thy:34 (CNF), 950 (CNF_eq), 1006 (cnf_of), 1009 (cnf_of_CNF_Lang), 1041 (cnf_exists)"
    checked: original
    note: "(3)의 존재는 cnf_exists 이다. 출처의 cnf_of 는 빈 규칙을 먼저 없애고, 단위 규칙을 없앤 다음, 글자를 새 변수로 바꾸고, 마지막에 긴 규칙을 자른다. 이 항목은 글자를 바꾸고 긴 규칙을 자르는 일을 먼저 한다. 그러면 빈 규칙을 없앨 때 오른쪽의 길이가 2 이하여서 규칙 하나에서 나오는 새 규칙이 많아야 셋이다. 출처는 새 변수를 하나씩 더하는 걸음을 되풀이하고, 여기서는 새 변수를 규칙과 번호로 한꺼번에 이름 붙인다."
  - ref: moore-automata-languages-grammars
    loc: "Exercise 41, p.19"
    checked: original
    note: "촘스키 정규형의 정의와, 모든 문맥자유문법을 그 꼴로 고칠 수 있음을 보이라는 연습문제이다. 출처는 규칙이 시작 변수에서 빈 단어로 가는 것 하나뿐인 문법을 예외로 허락하지만, 이 항목의 촘스키 정규형에는 예외가 없고 빈 단어를 만들지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 무작위 문법에서 정규형과 교집합의 구성을 셈해 맞추고 펌핑의 경우 나누기를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유문법 $G = (V, \Sigma, P, S)$와 생성규칙, 언어 $L_A(G)$는 [[context-free-grammar|문맥자유문법]]의 것이다.

**촘스키 정규형.** 모든 생성규칙이 다음 두 꼴 가운데 하나인 문맥자유문법을 **촘스키 정규형**(Chomsky normal form)이라 한다.
- $A \to BC$($A, B, C \in V$)
- $A \to a$($A \in V$, $a \in \Sigma$)

**글자를 바꾸고 긴 규칙을 자른 문법.** 글자 $a \in \Sigma$마다 $T_a$를, 오른쪽의 길이가 $k \ge 3$인 생성규칙 $r \in P$와 $2 \le i \le k - 1$마다 $Z_{r,i}$를 새 변수로 둔다. 곧 이들은 서로 다르고 $V \cup \Sigma$의 원소가 아니다. $X \in V$이면 $\hat{X} = X$, $a \in \Sigma$이면 $\hat{a} = T_a$로 쓴다. $V$에 새 변수를 모두 더한 집합을 $V_1$이라 하고, 다음 규칙 전체의 집합을 $P_1$, $G_1 = (V_1, \Sigma, P_1, S)$라 하자.
- $a \in \Sigma$마다 $T_a \to a$.
- 오른쪽의 길이가 $1$ 이하인 $r \in P$마다 $r$ 자신.
- $r = (A, X_1 X_2) \in P$마다 $A \to \hat{X}_1 \hat{X}_2$.
- $k \ge 3$인 $r = (A, X_1 \cdots X_k) \in P$마다
  $$
  \begin{aligned}
  A &\to \hat{X}_1 Z_{r,2}, \\
  Z_{r,i} &\to \hat{X}_i Z_{r,i+1} \ \ (2 \le i \le k - 2), \\
  Z_{r,k-1} &\to \hat{X}_{k-1} \hat{X}_k.
  \end{aligned}
  $$

**나머지 두 단계.** $G_1$에 [[removing-empty-rules|빈 규칙 없애기]]의 구성을 써서 얻은 문법을 $G_2$, $G_2$에 [[removing-unit-rules|변수 하나로 가는 규칙 없애기]]의 구성을 써서 얻은 문법을 $G_3$이라 하자.

1. (앞의 두 단계) 모든 $A \in V$에서 $L_A(G_1) = L_A(G)$이다. $P_1$의 규칙의 오른쪽은 길이가 $2$ 이하이고, 길이가 $2$이면 두 기호가 모두 변수이다.
2. (촘스키 정규형) $G_3$은 촘스키 정규형이고, 모든 $A \in V$에서 $L_A(G_3) = L_A(G) - \{\varepsilon\}$이다. 특히 $L(G_3) = L(G) - \{\varepsilon\}$이다.
3. (언어로 읽기) 언어 $L$이 $\Sigma$ 위의 문맥자유언어이면 $L - \{\varepsilon\}$을 만드는 $\Sigma$ 위의 촘스키 정규형 문법이 있다. 거꾸로 $L$이 $\Sigma$ 위의 언어이고 $L - \{\varepsilon\}$을 만드는 $\Sigma$ 위의 문맥자유문법이 있으면 $L$은 문맥자유언어이다. 촘스키 정규형 문법 $H$와 그 변수 $A$에서는 $\varepsilon \notin L_A(H)$이다.
:::

:::english
Context-free grammars $G = (V, \Sigma, P, S)$, production rules and the languages $L_A(G)$ are as in "context-free grammar".

**Chomsky normal form.** A context-free grammar is in **Chomsky normal form** if every production rule has one of the following two shapes.
- $A \to BC$ ($A, B, C \in V$)
- $A \to a$ ($A \in V$, $a \in \Sigma$)

**Replacing letters and cutting long rules.** Introduce a new variable $T_a$ for each letter $a \in \Sigma$, and a new variable $Z_{r,i}$ for each production rule $r \in P$ whose right-hand side has length $k \ge 3$ and each $2 \le i \le k - 1$; that is, these are pairwise distinct and not elements of $V \cup \Sigma$. Write $\hat{X} = X$ for $X \in V$ and $\hat{a} = T_a$ for $a \in \Sigma$. Let $V_1$ be $V$ together with all new variables, let $P_1$ be the set of all of the following rules, and let $G_1 = (V_1, \Sigma, P_1, S)$.
- $T_a \to a$ for each $a \in \Sigma$.
- $r$ itself for each $r \in P$ whose right-hand side has length at most $1$.
- $A \to \hat{X}_1 \hat{X}_2$ for each $r = (A, X_1 X_2) \in P$.
- For each $r = (A, X_1 \cdots X_k) \in P$ with $k \ge 3$,
  $$
  \begin{aligned}
  A &\to \hat{X}_1 Z_{r,2}, \\
  Z_{r,i} &\to \hat{X}_i Z_{r,i+1} \ \ (2 \le i \le k - 2), \\
  Z_{r,k-1} &\to \hat{X}_{k-1} \hat{X}_k.
  \end{aligned}
  $$

**The remaining two steps.** Let $G_2$ be the grammar obtained from $G_1$ by the construction of "removing empty rules", and $G_3$ the grammar obtained from $G_2$ by the construction of "removing unit rules".

1. (The first two steps) $L_A(G_1) = L_A(G)$ for all $A \in V$. The right-hand sides of the rules of $P_1$ have length at most $2$, and if the length is $2$ then both symbols are variables.
2. (Chomsky normal form) $G_3$ is in Chomsky normal form, and $L_A(G_3) = L_A(G) - \{\varepsilon\}$ for all $A \in V$. In particular $L(G_3) = L(G) - \{\varepsilon\}$.
3. (In terms of languages) If $L$ is a context-free language over $\Sigma$, then some grammar over $\Sigma$ in Chomsky normal form generates $L - \{\varepsilon\}$. Conversely, if $L$ is a language over $\Sigma$ and some context-free grammar over $\Sigma$ generates $L - \{\varepsilon\}$, then $L$ is context-free. If $H$ is a grammar in Chomsky normal form and $A$ is a variable of $H$, then $\varepsilon \notin L_A(H)$.
:::

## 직관

문법의 규칙은 오른쪽이 길 수도 있고, 글자와 변수가 섞여 있을 수도 있고, 비어 있을 수도 있습니다. 문법에 관한 증명이나 계산을 할 때마다 이 모든 경우를 살피는 것은 번거롭습니다. 규칙이 "변수를 둘로 쪼갠다"와 "변수를 글자 하나로 바꾼다" 두 가지뿐이면 훨씬 간단합니다. 유도 나무는 가지가 둘씩 갈라지는 나무가 되고, 갈라질 때마다 양쪽이 모두 글자를 하나 이상 만듭니다.

고치는 방법은 네 단계입니다. 먼저 $S \to aSb$의 글자를 $S \to T_a S T_b$처럼 변수로 바꿉니다. 다음으로 셋 이상 늘어선 것을 앞에서부터 하나씩 떼어 냅니다. $S \to T_a S T_b$는 "$T_a$와 나머지"로, 나머지는 "$S$와 $T_b$"로 쪼갭니다. "나머지"의 이름이 $Z_{r,i}$입니다. 어느 규칙의 몇 번째부터의 나머지인지를 이름에 적어 두므로 서로 다른 규칙의 나머지가 섞이지 않습니다. 그다음 빈 규칙을 없애고, 마지막으로 단위 규칙을 없앱니다.

순서가 중요합니다. 빈 규칙을 없애면 $S \to AB$에서 $S \to A$ 같은 단위 규칙이 생기므로, 단위 규칙은 그 뒤에 없애야 합니다. 또 긴 규칙을 먼저 잘라 두면 빈 규칙을 없앨 때 규칙이 많이 늘지 않습니다.

## 증명

:::idea
$Z_{r,i}$는 $X_i \cdots X_k$가 만드는 언어를 그대로 만든다. 그 뒤의 두 단계는 오른쪽을 짧게 하거나 그대로 옮기기만 하므로 모양이 유지된다.
:::

:::hint
$L_{Z_{r,i}}(G_1)$을 $i = k - 1$부터 거꾸로 내려가며 계산하라. 왼쪽이 $Z_{r,i}$인 규칙은 하나뿐이다.
:::

:::hint
$G_2$의 규칙 가운데 오른쪽의 길이가 $1$인 것은 글자이거나 변수이다. 변수인 것은 마지막 단계에서 없어진다.
:::

:::proof
[[context-free-grammar|문맥자유문법]]의 번호에 "CFG", [[splitting-a-derivation|유도를 나누기]]의 번호에 "SD"를 붙여 인용한다. $V \cup \Sigma$는 [[finite-set|유한집합]]이고 필요한 새 변수도 유한 개이므로, 예를 들어 $V \cup \Sigma$의 원소가 아닌 양의 정수를 작은 것부터 차례로 새 변수로 쓰면 된다.

**(1)** 오른쪽의 모양은 $P_1$의 정의에서 바로 나온다.

$L_A(G_1) \subseteq L_A(G)$: $A \in V$에서 $K_A = L_A(G)$, 새 변수에서 $K_{T_a} = \{a\}$, $r = (A, X_1 \cdots X_k)$일 때 $K_{Z_{r,i}} = L_{X_i \cdots X_k}(G)$로 두고 $G_1$에 SD (4)를 쓴다. $X \in V \cup \Sigma$이면 $K_{\hat{X}} = L_X(G)$이다. $T_a \to a$에서는 분명하다. $P$의 규칙 $A \to X_1 \cdots X_k$에서 나온 규칙은 SD (3)과 CFG (3)에 의해 다음과 같이 확인된다.
- $k \le 2$이면 오른쪽의 $K$를 이어 붙인 것은 $L_{X_1 \cdots X_k}(G) \subseteq L_A(G)$이다.
- $k \ge 3$이면 $K_{\hat{X}_1} K_{Z_{r,2}} = L_{X_1 \cdots X_k}(G) \subseteq L_A(G)$이고, $2 \le i \le k - 2$에서 $K_{\hat{X}_i} K_{Z_{r,i+1}} = L_{X_i \cdots X_k}(G) = K_{Z_{r,i}}$이며, $K_{\hat{X}_{k-1}} K_{\hat{X}_k} = L_{X_{k-1} X_k}(G) = K_{Z_{r,k-1}}$이다.

$L_A(G) \subseteq L_A(G_1)$: 이번에는 $K_A = L_A(G_1)$로 두고 $G$에 SD (4)를 쓴다. 왼쪽이 $T_a$인 $P_1$의 규칙은 $T_a \to a$뿐이므로 CFG (3)과 (2)에 의해 $L_{T_a}(G_1) = \{a\}$이고, 모든 $X \in V \cup \Sigma$에서 $K_X = L_{\hat{X}}(G_1)$이다. $P$의 규칙 $r = (A, X_1 \cdots X_k)$를 보자. $k \le 1$이면 $r \in P_1$이므로 SD (3)과 CFG (3)에 의해 $K_{X_1} \cdots K_{X_k} \subseteq K_A$이다. $k = 2$이면 $(A, \hat{X}_1 \hat{X}_2) \in P_1$이므로 같은 까닭으로 $K_{X_1} K_{X_2} \subseteq K_A$이다. $k \ge 3$이라 하자. 왼쪽이 $Z_{r,i}$인 규칙은 하나뿐이므로 CFG (3)과 SD (3)에 의해
$$
\begin{aligned}
L_{Z_{r,k-1}}(G_1) &= K_{X_{k-1}} K_{X_k}, \\
L_{Z_{r,i}}(G_1) &= K_{X_i} L_{Z_{r,i+1}}(G_1)
\end{aligned}
$$
이다($2 \le i \le k - 2$). $i$를 줄여 가는 [[mathematical-induction|귀납법]]으로 $L_{Z_{r,2}}(G_1) = K_{X_2} \cdots K_{X_k}$이고, $(A, \hat{X}_1 Z_{r,2}) \in P_1$이므로 $K_{X_1} \cdots K_{X_k} \subseteq K_A$이다.

**(2)** 빈 규칙 없애기의 (3)에 의해 $G_2$에는 빈 규칙이 없고, 변수 하나로 가는 규칙 없애기의 (2)와 (3)에 의해 $G_3$에는 빈 규칙도 단위 규칙도 없다. $A \in V$에서
$$
\begin{aligned}
L_A(G_3) &= L_A(G_2) = L_A(G_1) - \{\varepsilon\} \\
&= L_A(G) - \{\varepsilon\}
\end{aligned}
$$
이다. $G_2$의 규칙의 오른쪽은 $P_1$의 규칙의 오른쪽에서 변수를 $0$개 이상 지운 것이다. 그 길이는 $2$ 이하이고, 길이가 $2$이면 아무것도 지우지 않은 것이므로 두 기호가 모두 변수이다. $G_3$의 규칙의 오른쪽은 $G_2$의 규칙의 오른쪽이므로 역시 그렇다. 길이가 $0$인 것과 변수 하나인 것은 없으므로 남는 것은 변수 둘과 글자 하나뿐이다.

**(3)** 첫 문장은 $L = L(G)$인 $G$에 (2)를 쓴 것이다. 거꾸로 $L - \{\varepsilon\} = L(G')$이라 하자. $\varepsilon \notin L$이면 끝났다. $\varepsilon \in L$이면 $G'$에 새 시작 변수 $S'$과 규칙 $S' \to S \mid \varepsilon$을 더한다. CFG (4)에 의해 $L_S$는 바뀌지 않으므로 CFG (3)에 의해 새 문법의 언어는 $L(G') \cup \{\varepsilon\} = L$이다. 마지막 문장은 $H$의 모든 변수에서 $K_A = \Sigma^* - \{\varepsilon\}$으로 두고 SD (4)를 쓰면 나온다. $K_B K_C$와 $\{a\}$에는 $\varepsilon$이 없다.
:::

## 예시와 반례

:::example[$a^n b^n$의 문법을 고치기]
$S \to aSb \mid \varepsilon$을 고쳐 봅시다. 긴 규칙이 $S \to aSb$ 하나뿐이므로 $Z_{r,2}$를 $Z$로 씁니다.

| 단계 | 규칙 |
|---|---|
| $G_1$ | $S \to T_a Z \mid \varepsilon$, $\ Z \to S T_b$, $\ T_a \to a$, $\ T_b \to b$ |
| $G_2$ | $S \to T_a Z$, $\ Z \to S T_b \mid T_b$, $\ T_a \to a$, $\ T_b \to b$ |
| $G_3$ | $S \to T_a Z$, $\ Z \to S T_b \mid b$, $\ T_a \to a$, $\ T_b \to b$ |

$G_1$에서 지워지는 변수는 $S$ 하나이고, $G_2$의 단위 규칙은 $Z \to T_b$ 하나입니다. $G_3$에서 $aabb$는
$$
\begin{aligned}
S &\Rightarrow T_a Z \Rightarrow aZ \Rightarrow aST_b \\
&\Rightarrow aT_a Z T_b \Rightarrow aaZT_b \\
&\Rightarrow aabT_b \Rightarrow aabb
\end{aligned}
$$
로 만들어집니다. $G_3$이 만드는 언어는 $\{a^n b^n : n \ge 1\}$입니다.
:::

:::example[빈 단어만 만드는 문법]
$S \to \varepsilon$ 하나뿐인 문법에서는 $G_2$의 규칙이 $T_a \to a$($a \in \Sigma$)뿐입니다. 왼쪽이 $S$인 규칙이 없으므로 $L(G_3) = \emptyset$이고, $\{\varepsilon\} - \{\varepsilon\} = \emptyset$과 맞습니다. 규칙이 하나도 없는 문법도 촘스키 정규형입니다.
:::

:::counterexample[이름을 규칙마다 다르게 붙이지 않으면]
$S \to abc \mid cba$의 두 규칙에서 "두 번째부터의 나머지"를 같은 변수 $Z$로 쓰면 $S \to T_a Z \mid T_c Z$, $Z \to T_b T_c \mid T_b T_a$가 됩니다. 그러면 $S \Rightarrow T_a Z \Rightarrow T_a T_b T_a$이므로 원래 없던 단어 $aba$가 만들어집니다. $Z_{r,i}$에 규칙 $r$를 적는 까닭입니다.
:::

:::counterexample[오른쪽의 길이가 2 이하이면 촘스키 정규형일까]
$S \to aS \mid b$는 오른쪽의 길이가 모두 $2$ 이하이지만, $aS$에 글자와 변수가 섞여 있으므로 촘스키 정규형이 아닙니다. $S \to T_a S \mid b$, $T_a \to a$로 고쳐야 합니다.
:::

## 확인 질문

:::check[오른쪽의 길이가 5 인 규칙 하나를 자르면 Z 꼴의 새 변수가 몇 개 생길까요?]
$2 \le i \le 4$이므로 셋입니다. 규칙은 $A \to \hat{X}_1 Z_{r,2}$, $Z_{r,2} \to \hat{X}_2 Z_{r,3}$, $Z_{r,3} \to \hat{X}_3 Z_{r,4}$, $Z_{r,4} \to \hat{X}_4 \hat{X}_5$의 넷이 됩니다.
:::

:::check[촘스키 정규형 문법이 만드는 언어에 빈 단어가 들어 있을 수 있을까요?]
없습니다. 두 꼴의 규칙은 모두 기호를 줄이지 않으므로 변수 하나에서 시작한 기호열의 길이는 늘 $1$ 이상입니다. (3)의 마지막 문장입니다. 그래서 빈 단어가 든 언어는 $L - \{\varepsilon\}$으로 바꾸어 다룹니다.
:::
