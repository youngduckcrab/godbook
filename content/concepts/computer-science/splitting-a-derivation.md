---
title: 유도를 나누기
title_en: Splitting a Derivation
aliases: [유도의 분해, 문법의 언어에 대한 귀납, 문법이 만드는 언어의 최소성, decomposing derivations, least solution of a grammar]
kind: lemma
field: computer-science
msc: ["68Q42", "68Q45"]
level: undergrad
summary: 이어 붙인 기호열에서 시작하는 문맥자유문법의 유도는 조각마다의 유도로 나뉘고, 걸음의 수는 조각의 것을 더한 것이다. 그래서 기호열이 만드는 언어는 기호마다의 언어를 이어 붙인 것이고, 규칙마다 포함 관계 하나만 확인하면 문법이 만드는 언어가 주어진 언어에 들어 있음을 알 수 있다.
requires: [context-free-grammar, formal-language, string-of-symbols, set, subset, family-of-sets, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: afp-formal-languages
    loc: "Context_Free_Grammar.thy:541–543 (deriven_concat1), 607–625 (derive_appendD), 627–659 (deriven_appendD); Context_Free_Language.thy:381–388 (Lang_lfp_eq_Lang, Lang_unfold), 407–408 (Langs_eq_inst_syms_Lang), 410–419 (Lang_subset_if)"
    checked: original
    note: "(1)은 deriven_appendD, (2)의 거꾸로 방향은 deriven_concat1, (3)의 첫 식은 Langs_eq_inst_syms_Lang 에 해당한다. (4)의 포함 관계는 Lang_subset_if 와 같은 진술이다. 출처는 변수마다의 언어가 규칙이 주는 연산의 가장 작은 고정점이라는 Lang_lfp_eq_Lang 에서 그것을 얻고, 이 항목은 고정점 없이 유도의 길이에 대한 귀납법으로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 유도와 유도 나무의 증명을 다시 따지고 작은 문법에서 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유문법 $G = (V, \Sigma, P, S)$와 생성규칙, 유도 $\Rightarrow^{n}$, $\Rightarrow^{*}$, 언어 $L_\alpha(G)$는 [[context-free-grammar|문맥자유문법]]의 것이고, 언어의 이어 붙이기와 여러 단어를 차례로 이어 붙인 $w_1 \cdots w_k$는 [[formal-language|언어와 언어의 연산]]의 것이다. 언어 $K_1, \dots, K_k$를 차례로 이어 붙인 언어를 $K_1 \cdots K_k$로 쓴다. 곧 $K_1 \cdots K_k = \{w_1 \cdots w_k : w_i \in K_i \ (1 \le i \le k)\}$이고, $k = 0$이면 $\{\varepsilon\}$이다. 아래에서 $x, y, z \in (V \cup \Sigma)^*$이고 $n \ge 0$이다.

1. (둘로 나누기) $xy \Rightarrow^{n} z$인 것은 정확히 다음을 만족하는 $z_1, z_2 \in (V \cup \Sigma)^*$와 정수 $n_1, n_2 \ge 0$이 있을 때이다.
   $$
   \begin{gathered}
   z = z_1 z_2, \qquad n = n_1 + n_2, \\
   x \Rightarrow^{n_1} z_1, \qquad y \Rightarrow^{n_2} z_2
   \end{gathered}
   $$
2. (기호마다 나누기) $k \ge 0$이고 $X_1, \dots, X_k \in V \cup \Sigma$라 하자. $X_1 \cdots X_k \Rightarrow^{n} z$인 것은 정확히 다음을 만족하는 $z_1, \dots, z_k$와 정수 $n_1, \dots, n_k \ge 0$이 있을 때이다.
   $$
   \begin{gathered}
   z = z_1 \cdots z_k, \\
   n = n_1 + \dots + n_k, \\
   X_i \Rightarrow^{n_i} z_i \quad (1 \le i \le k)
   \end{gathered}
   $$
   이때 $X_i \in \Sigma$이면 $n_i = 0$이고 $z_i = X_i$이다. $k = 0$이면 $n = 0$이고 $z = \varepsilon$이다.
3. (언어로 읽기) $L_{xy}(G) = L_x(G) L_y(G)$이다. 따라서 $X_1, \dots, X_k \in V \cup \Sigma$이면
   $$
   L_{X_1 \cdots X_k}(G) = L_{X_1}(G) \cdots L_{X_k}(G)
   $$
   이고, 글자 $a$에서 $L_a(G) = \{a\}$이다.
4. (만드는 언어에 대한 귀납) 변수 $A \in V$마다 $\Sigma$ 위의 언어 $K_A$가 주어져 있고, 글자 $a$에서 $K_a = \{a\}$로 두자. 모든 생성규칙 $A \to X_1 \cdots X_k$에서
   $$
   K_{X_1} \cdots K_{X_k} \subseteq K_A
   $$
   이면, 모든 $A \in V$에서 $L_A(G) \subseteq K_A$이다. 여기서 $K_A = L_A(G)$도 이 조건을 만족한다.
:::

:::english
Context-free grammars $G = (V, \Sigma, P, S)$, production rules, derivations $\Rightarrow^{n}$, $\Rightarrow^{*}$ and the languages $L_\alpha(G)$ are as in "context-free grammar"; the concatenation of languages and the concatenation $w_1 \cdots w_k$ of several words are as in "languages and operations on languages". The concatenation of languages $K_1, \dots, K_k$ in this order is written $K_1 \cdots K_k$; that is, $K_1 \cdots K_k = \{w_1 \cdots w_k : w_i \in K_i \ (1 \le i \le k)\}$, which is $\{\varepsilon\}$ if $k = 0$. Below, $x, y, z \in (V \cup \Sigma)^*$ and $n \ge 0$.

1. (Splitting in two) $xy \Rightarrow^{n} z$ exactly when there are $z_1, z_2 \in (V \cup \Sigma)^*$ and integers $n_1, n_2 \ge 0$ with
   $$
   \begin{gathered}
   z = z_1 z_2, \qquad n = n_1 + n_2, \\
   x \Rightarrow^{n_1} z_1, \qquad y \Rightarrow^{n_2} z_2.
   \end{gathered}
   $$
2. (Splitting symbol by symbol) Let $k \ge 0$ and $X_1, \dots, X_k \in V \cup \Sigma$. Then $X_1 \cdots X_k \Rightarrow^{n} z$ exactly when there are $z_1, \dots, z_k$ and integers $n_1, \dots, n_k \ge 0$ with
   $$
   \begin{gathered}
   z = z_1 \cdots z_k, \\
   n = n_1 + \dots + n_k, \\
   X_i \Rightarrow^{n_i} z_i \quad (1 \le i \le k).
   \end{gathered}
   $$
   Here $n_i = 0$ and $z_i = X_i$ whenever $X_i \in \Sigma$. If $k = 0$ then $n = 0$ and $z = \varepsilon$.
3. (In terms of languages) $L_{xy}(G) = L_x(G) L_y(G)$. Hence for $X_1, \dots, X_k \in V \cup \Sigma$
   $$
   L_{X_1 \cdots X_k}(G) = L_{X_1}(G) \cdots L_{X_k}(G),
   $$
   and $L_a(G) = \{a\}$ for a letter $a$.
4. (Induction on the generated languages) Let a language $K_A$ over $\Sigma$ be given for each variable $A \in V$, and put $K_a = \{a\}$ for letters $a$. If
   $$
   K_{X_1} \cdots K_{X_k} \subseteq K_A
   $$
   for every production rule $A \to X_1 \cdots X_k$, then $L_A(G) \subseteq K_A$ for all $A \in V$. The languages $K_A = L_A(G)$ themselves satisfy this condition.
:::

## 직관

$aSbS$에서 시작하는 유도를 생각해 봅시다. 걸음마다 바뀌는 변수는 앞의 $S$에서 나온 것이거나 뒤의 $S$에서 나온 것입니다. 앞에서 나온 것은 끝까지 앞쪽에, 뒤에서 나온 것은 끝까지 뒤쪽에 있고 서로 섞이지 않습니다. 규칙이 이웃을 보지 않으므로 한쪽에서 하는 일이 다른 쪽에 영향을 주지도 않습니다. 그러니 앞쪽의 걸음만 모아도 유도이고 뒤쪽의 걸음만 모아도 유도입니다. 이것이 (1)과 (2)입니다.

(4)는 문법이 만드는 언어를 확인하는 편한 방법입니다. 변수마다 "이 변수에서는 이런 단어만 나온다"는 추측 $K_A$를 세워 놓고, 규칙마다 오른쪽의 기호를 추측의 원소로 바꾼 것이 왼쪽의 추측에 드는지 봅니다. 규칙은 유한 개이므로 확인할 것도 유한 개이고, 유도를 직접 들여다볼 필요가 없습니다. 거꾸로 $K_A$의 단어가 모두 나온다는 것은 따로 보여야 합니다.

## 증명

:::idea
$xy$에서 한 걸음에 바뀌는 변수는 $x$ 안에 있거나 $y$ 안에 있다. 이것으로 유도의 길이에 대한 귀납법을 쓴다.
:::

:::hint
$xy = \alpha A \beta$이면 $\alpha A$가 $x$의 앞부분이거나, $x$가 $\alpha$의 앞부분이다.
:::

:::hint
(4)는 "$A \Rightarrow^{n} w$이면 $w \in K_A$"를 $n$에 대한 귀납법으로 보인다. 첫 규칙을 떼고 (2)로 나누면 조각의 유도는 모두 $n$보다 짧다.
:::

:::proof
[[context-free-grammar|문맥자유문법]]의 번호는 "CFG"를 붙여, [[string-of-symbols|기호열]]의 번호는 "기호열의"를 붙여 인용한다. 귀납법은 [[mathematical-induction|수학적 귀납법]]이다.

**(1)** $z_1$, $z_2$, $n_1$, $n_2$가 있으면 CFG (1)(iii)에 의해 $xy \Rightarrow^{n_1} z_1 y \Rightarrow^{n_2} z_1 z_2$이고, CFG (1)(ii)에 의해 $xy \Rightarrow^{n} z$이다.

거꾸로의 방향을 $n$에 대한 귀납법으로 모든 $x$, $y$에서 보인다. $n = 0$이면 $z = xy$이므로 $z_1 = x$, $z_2 = y$, $n_1 = n_2 = 0$으로 둔다. $xy \Rightarrow^{n+1} z$라 하고 첫 걸음을 $xy \Rightarrow x'$, 나머지를 $x' \Rightarrow^{n} z$라 하자. $xy = \alpha A \beta$, $x' = \alpha\gamma\beta$인 $(A, \gamma) \in P$가 있다. $\alpha A$와 $x$는 모두 $xy$의 앞부분이므로 기호열의 (5)(iii)에 의해 한쪽이 다른 쪽의 앞부분이다.
- $\alpha A$가 $x$의 앞부분이면 $x = \alpha A \beta_1$이고, 소거에 의해 $\beta = \beta_1 y$이다. $x_1 = \alpha\gamma\beta_1$로 두면 $x \Rightarrow x_1$이고 $x' = x_1 y$이다. 귀납 가정에 의해 $z = z_1 z_2$, $n = m_1 + n_2$, $x_1 \Rightarrow^{m_1} z_1$, $y \Rightarrow^{n_2} z_2$이고, $n_1 = m_1 + 1$로 두면 된다.
- $\alpha A$가 $x$의 앞부분이 아니면 $x$는 $\alpha A$의 진앞부분이므로 길이가 $\alpha$의 길이 이하이고, $x$와 $\alpha$가 모두 $\alpha A$의 앞부분이므로 $x$는 $\alpha$의 앞부분이다. $\alpha = x \alpha_1$이라 하면 $y = \alpha_1 A \beta$이다. $y_1 = \alpha_1 \gamma \beta$로 두면 $y \Rightarrow y_1$이고 $x' = x y_1$이다. 귀납 가정에 의해 $z = z_1 z_2$, $n = n_1 + m_2$, $x \Rightarrow^{n_1} z_1$, $y_1 \Rightarrow^{m_2} z_2$이고, $n_2 = m_2 + 1$로 두면 된다.

**(2)** $k$에 대한 귀납법으로 보인다. $k = 0$이면 $\varepsilon \Rightarrow^{n} z$인 것은 CFG (2)에 의해 정확히 $n = 0$이고 $z = \varepsilon$일 때이고, 빈 열의 이어 붙이기는 $\varepsilon$, 빈 합은 $0$이다. $k$에서 성립하면 $x = X_1 \cdots X_k$, $y = X_{k+1}$로 (1)을 쓰고 $x$에 귀납 가정을 쓴다. $X_i \in \Sigma$이면 CFG (2)에 의해 $n_i = 0$이고 $z_i = X_i$이다.

**(3)** $w \in L_{xy}(G)$이면 (1)에 의해 $w = z_1 z_2$, $x \Rightarrow^{*} z_1$, $y \Rightarrow^{*} z_2$이다. $w \in \Sigma^*$이므로 $z_1, z_2 \in \Sigma^*$이고 $w \in L_x(G)L_y(G)$이다. 거꾸로도 (1)에서 나온다. $k$에 대한 귀납법으로 둘째 식을 얻고, $k = 0$이면 CFG (2)에 의해 $L_\varepsilon(G) = \{\varepsilon\}$이다. $L_a(G) = \{a\}$도 CFG (2)이다.

**(4)** 모든 $n \ge 0$, $A \in V$, $w \in \Sigma^*$에서 $A \Rightarrow^{n} w$이면 $w \in K_A$임을 $n$에 대한 귀납법으로 보인다. $n$보다 작은 걸음에서 성립한다고 하고 $A \Rightarrow^{n} w$라 하자. CFG (3)에 의해 $n \ge 1$이고 $\gamma \Rightarrow^{n-1} w$인 $(A, \gamma) \in P$가 있다. $\gamma = X_1 \cdots X_k$라 하면 (2)에 의해 $w = w_1 \cdots w_k$, $X_i \Rightarrow^{n_i} w_i$, $n_1 + \dots + n_k = n - 1$이다. $w \in \Sigma^*$이므로 $w_i \in \Sigma^*$이다. $X_i \in V$이면 $n_i \le n - 1 < n$이므로 귀납 가정에 의해 $w_i \in K_{X_i}$이고, $X_i \in \Sigma$이면 $w_i = X_i \in K_{X_i}$이다. 따라서 $w \in K_{X_1} \cdots K_{X_k} \subseteq K_A$이다.

$K_A = L_A(G)$로 두면 규칙 $A \to X_1 \cdots X_k$에서 (3)과 CFG (3)에 의해 $L_{X_1}(G) \cdots L_{X_k}(G) = L_{X_1 \cdots X_k}(G) \subseteq L_A(G)$이다.
:::

## 예시와 반례

:::example[유도 하나를 두 조각으로 나누기]
규칙이 $S \to aSb \mid \varepsilon$인 문법에서 $SS$로부터 $abaabb$를 다음과 같이 유도합니다. 바뀔 $S$에 밑줄을 그었습니다.
$$
\begin{aligned}
\underline{S}S &\Rightarrow aSb\underline{S} \Rightarrow a\underline{S}baSb \\
&\Rightarrow aba\underline{S}b \Rightarrow abaa\underline{S}bb \\
&\Rightarrow abaabb
\end{aligned}
$$
앞의 $S$에서 나온 걸음은 첫째와 셋째이고, 모으면 $S \Rightarrow aSb \Rightarrow ab$입니다. 뒤의 $S$에서 나온 걸음은 둘째, 넷째, 다섯째이고, 모으면 $S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aabb$입니다. $2 + 3 = 5$걸음이고 $ab \cdot aabb = abaabb$입니다.
:::

:::example[추측을 규칙마다 확인하기]
규칙이 $S \to aS \mid bT$, $T \to aT \mid \varepsilon$인 문법에서, $S$는 $b$가 꼭 한 번 나오는 단어만, $T$는 $b$가 나오지 않는 단어만 만든다고 추측해 봅시다. $K_S = \{w : |w|_b = 1\}$, $K_T = \{w : |w|_b = 0\}$입니다. 네 규칙에서
$$
\begin{gathered}
\{a\}K_S \subseteq K_S, \quad \{b\}K_T \subseteq K_S, \\
\{a\}K_T \subseteq K_T, \quad \{\varepsilon\} \subseteq K_T
\end{gathered}
$$
가 모두 맞으므로 (4)에 의해 $L_S(G) \subseteq K_S$이고 $L_T(G) \subseteq K_T$입니다.
:::

:::counterexample[(4)의 조건을 만족하는 언어가 만드는 언어보다 클 때]
규칙이 $S \to S$ 하나뿐인 문법에서는 어떤 언어 $K_S$도 $K_S \subseteq K_S$를 만족합니다. 그런데 $L_S(G) = \emptyset$입니다. (4)는 $L_A(G)$가 $K_A$에 들어 있다는 것만 말하고, 같다는 것은 말하지 않습니다.
:::

:::counterexample[이웃을 보는 규칙이 있으면]
문맥자유문법이 아닌, 변수 둘을 한꺼번에 바꾸는 규칙 $AB \to c$를 허락해 봅시다. $AB$에서 $c$로 한 걸음에 갑니다. $A$와 $B$를 따로 두면 쓸 수 있는 규칙이 없으므로, $c = z_1 z_2$이고 $A$에서 $z_1$, $B$에서 $z_2$로 가도록 나눌 수 없습니다. (1)은 규칙의 왼쪽이 변수 하나라는 데 기댑니다.
:::

## 확인 질문

:::check[SS ⇒ⁿ w 이고 S 에서 단어로 가는 유도의 길이가 모두 홀수이면 n 은 짝수일까요?]
그렇습니다. (1)에 의해 $w = w_1 w_2$, $n = n_1 + n_2$이고 $S \Rightarrow^{n_1} w_1$, $S \Rightarrow^{n_2} w_2$입니다. $w_1$, $w_2$는 단어이므로 $n_1$, $n_2$가 홀수이고 합은 짝수입니다.
:::

:::check[L_S(G) 가 공집합이면 오른쪽에 S 가 나오는 규칙 A → αSβ 로는 단어를 만들 수 없을까요?]
그렇습니다. (3)에 의해 $L_{\alpha S \beta}(G) = L_\alpha(G) L_S(G) L_\beta(G)$이고, 가운데가 $\emptyset$이면 이어 붙인 언어도 $\emptyset$입니다.
:::
