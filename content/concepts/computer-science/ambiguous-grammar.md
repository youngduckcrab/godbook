---
title: 모호한 문법
title_en: Ambiguous Grammar
aliases: [모호하지 않은 문법, 문법의 모호성, 하나뿐인 유도 나무, unambiguous grammar, ambiguity of a grammar]
kind: definition
field: computer-science
msc: ["68Q42", "68Q45"]
level: undergrad
summary: 어떤 단어에 뿌리가 시작 변수인 유도 나무가 둘 이상 있는 문맥자유문법을 모호하다고 한다. 모호한 것은 맨 왼쪽 유도가 둘 이상인 단어가 있는 것과 같다. 변수마다 규칙들이 만드는 단어가 겹치지 않고 단어를 오른쪽 기호로 나누는 방법이 하나뿐인지를 보면 모호하지 않다는 것을 확인할 수 있다.
requires: [derivations-and-derivation-trees, derivation-tree, splitting-a-derivation, context-free-grammar, formal-language, string-of-symbols, mathematical-induction]
sources:
  - ref: moore-automata-languages-grammars
    loc: "11절, pp.23–24 (모호한 문법과 모호하지 않은 문법, Exercise 51)"
    checked: original
    note: "출처는 단어마다 유도 나무가 하나뿐이라는 것으로 모호하지 않은 문법을 정의하고, 괄호의 언어 D₂ 의 모호하지 않은 문법과 모호한 문법을 예로 든다. 한 언어가 모호한 문법과 모호하지 않은 문법을 함께 가질 수 있다는 것도 본문(p.23)에 있고, (3)은 그것을 더하기 기호의 식으로 보인다. (2)는 Exercise 51 같은 확인을 규칙마다의 두 조건으로 적은 것이다. 출처가 이어서 말하는, 어떤 문법으로도 모호함을 피할 수 없는 언어는 이 항목에서 다루지 않는다."
  - ref: afp-formal-languages
    loc: "Parse_Tree.thy:538–600 (subsection Ambiguity: ambiguous, unambiguous, ambiguous_if_not_laminar, ambiguous_if_disj_same)"
    checked: original
    note: "모호하다는 것의 정의가 이 항목과 같다. 출처의 두 보조정리는 문법이 모호하기 위한 충분조건이고, 이 항목의 (2)는 모든 변수에서 모호하지 않기 위한 필요충분조건이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 유도와 유도 나무의 증명을 다시 따지고 작은 문법에서 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유문법 $G = (V, \Sigma, P, S)$와 언어 $L_\alpha(G)$는 [[context-free-grammar|문맥자유문법]]의 것이고, 유도 나무와 뿌리 변수, 수확은 [[derivation-tree|유도 나무]]의 것이며, 맨 왼쪽 유도와 규칙열은 [[derivations-and-derivation-trees|유도와 유도 나무]]의 것이다.

$A \in V$와 $w \in L_A(G)$에 대하여 뿌리 변수가 $A$이고 수확이 $w$인 유도 나무는 적어도 하나 있다. 모든 $w \in L(G)$에서 뿌리 변수가 $S$이고 수확이 $w$인 유도 나무가 하나뿐이면 $G$가 **모호하지 않다**(unambiguous)고 하고, 그런 나무가 둘 이상인 $w \in L(G)$가 있으면 $G$가 **모호하다**(ambiguous)고 한다. 모든 $A \in V$와 $w \in L_A(G)$에서 뿌리 변수가 $A$이고 수확이 $w$인 유도 나무가 하나뿐이면 $G$가 **모든 변수에서 모호하지 않다**고 한다. 이때 $G$는 모호하지 않다.

다음이 성립한다.

1. (맨 왼쪽 유도) $G$가 모호한 것은 정확히, 어떤 $w \in \Sigma^*$에 대하여 $S$에서 $w$로 가는 맨 왼쪽 유도의 규칙열이 둘 이상일 때이다.
2. (규칙마다의 판정) $G$가 모든 변수에서 모호하지 않은 것은 정확히 다음 두 조건이 성립할 때이다.
   - (a) $(A, \gamma), (A, \gamma') \in P$이고 $\gamma \ne \gamma'$이면 $L_\gamma(G) \cap L_{\gamma'}(G) = \emptyset$이다.
   - (b) $(A, X_1 \cdots X_k) \in P$이고 $w_1 \cdots w_k = w'_1 \cdots w'_k$이며 모든 $i$에서 $w_i, w'_i \in L_{X_i}(G)$이면, 모든 $i$에서 $w_i = w'_i$이다.
3. (한 언어의 두 문법) $\Sigma = \{a, {+}\}$일 때 변수가 $E$ 하나인 두 문법
   $$
   \begin{aligned}
   G_1 &: \ E \to E{+}E \mid a, \\
   G_2 &: \ E \to a{+}E \mid a
   \end{aligned}
   $$
   은 같은 언어 $\{a({+}a)^n : n \ge 0\}$을 만든다. $G_1$은 모호하고 $G_2$는 모호하지 않다.
:::

:::english
Context-free grammars $G = (V, \Sigma, P, S)$ and the languages $L_\alpha(G)$ are as in "context-free grammar"; derivation trees, root variables and yields are as in "derivation tree"; leftmost derivations and rule sequences are as in "derivations and derivation trees".

For $A \in V$ and $w \in L_A(G)$ there is at least one derivation tree with root variable $A$ and yield $w$. If for every $w \in L(G)$ there is only one derivation tree with root variable $S$ and yield $w$, then $G$ is **unambiguous**; if there is $w \in L(G)$ with two or more such trees, then $G$ is **ambiguous**. If for every $A \in V$ and every $w \in L_A(G)$ there is only one derivation tree with root variable $A$ and yield $w$, we say that $G$ is **unambiguous at every variable**. In that case $G$ is unambiguous.

The following hold.

1. (Leftmost derivations) $G$ is ambiguous exactly when for some $w \in \Sigma^*$ there are two or more rule sequences of leftmost derivations from $S$ to $w$.
2. (A test rule by rule) $G$ is unambiguous at every variable exactly when the following two conditions hold. (a) If $(A, \gamma), (A, \gamma') \in P$ and $\gamma \ne \gamma'$ then $L_\gamma(G) \cap L_{\gamma'}(G) = \emptyset$. (b) If $(A, X_1 \cdots X_k) \in P$ and $w_1 \cdots w_k = w'_1 \cdots w'_k$ with $w_i, w'_i \in L_{X_i}(G)$ for all $i$, then $w_i = w'_i$ for all $i$.
3. (Two grammars for one language) Let $\Sigma = \{a, {+}\}$. The two grammars with the single variable $E$
   $$
   \begin{aligned}
   G_1 &: \ E \to E{+}E \mid a, \\
   G_2 &: \ E \to a{+}E \mid a
   \end{aligned}
   $$
   generate the same language $\{a({+}a)^n : n \ge 0\}$. $G_1$ is ambiguous and $G_2$ is unambiguous.
:::

## 직관

"$8 - 4 - 2$"를 앞에서부터 계산하면 $2$이고 뒤에서부터 계산하면 $6$입니다. 글자의 열은 하나이지만 읽는 방법이 둘이고, 방법에 따라 뜻이 달라집니다. 규칙 $E \to E{+}E$에서도 $a{+}a{+}a$를 "($a{+}a$) 더하기 $a$"로 볼 수도 있고 "$a$ 더하기 ($a{+}a$)"로 볼 수도 있습니다. 단어를 읽는 방법이 곧 유도 나무이므로, 나무가 둘이면 모호하다고 합니다.

모호함은 언어가 아니라 문법의 성질입니다. (3)처럼 같은 언어를 만드는 모호하지 않은 문법으로 바꿀 수 있을 때가 있습니다.

유도가 둘 있다는 것과 모호하다는 것은 다릅니다. 두 변수를 바꾸는 순서만 다른 유도는 나무가 같습니다. 순서를 "늘 가장 왼쪽부터"로 정해 놓고도 두 방법이 있으면 그때 모호한 것입니다((1)).

(2)는 나무를 그리지 않고 모호하지 않다는 것을 확인하는 방법입니다. 단어 하나를 받았을 때 두 가지를 묻습니다. 첫 규칙이 무엇이었는지 알 수 있는가? 그리고 그 규칙의 오른쪽 기호마다 단어의 어느 부분이 나온 것인지 알 수 있는가? 모든 변수에서 둘 다 "예"이면, 조각마다 같은 물음을 되풀이하여 나무 전체를 알아낼 수 있습니다.

## 성질의 증명

:::proof
[[context-free-grammar|문맥자유문법]], [[splitting-a-derivation|유도를 나누기]], [[derivation-tree|유도 나무]], [[derivations-and-derivation-trees|유도와 유도 나무]]의 번호를 각각 "CFG", "SD", "DT", "DD"를 붙여 인용한다. 정의에서 $w \in L_A(G)$에 유도 나무가 적어도 하나 있다는 것은 DD (1)이다.

**(1)** DD (2)(iii)에 의해 뿌리 변수가 $S$이고 수확이 $w$인 유도 나무의 집합과 $S$에서 $w$로 가는 맨 왼쪽 유도의 규칙열의 집합 사이에 전단사가 있다. 이런 나무나 규칙열이 있으면 $w \in L(G)$이다.

**(2)** 두 조건이 성립한다고 하자. 뿌리 변수와 수확이 같은 두 유도 나무 $t$, $t'$은 같다는 것을 $t$에 대한 귀납법(DT (2))으로 보인다. $t = \bar{r}t_1 \cdots t_k$, $t' = \bar{r'}t'_1 \cdots t'_{k'}$이고 $r = (A, \gamma)$, $r' = (A, \gamma')$이라 하자. DT (6), DD (1), SD (3)에 의해 수확 $w$는 $L_\gamma(G)$와 $L_{\gamma'}(G)$의 원소이므로 (a)에 의해 $\gamma = \gamma'$이고 $r = r'$이다. $\gamma = X_1 \cdots X_k$라 하고 $w_i = \operatorname{yd}(t_i)$, $w'_i = \operatorname{yd}(t'_i)$로 두면 $w_i, w'_i \in L_{X_i}(G)$이고 $w_1 \cdots w_k = w = w'_1 \cdots w'_k$이므로 (b)에 의해 $w_i = w'_i$이다. $X_i \in \Sigma$이면 $t_i = \bar{X_i} = t'_i$이고, $X_i \in V$이면 뿌리 변수와 수확이 같으므로 귀납 가정에 의해 $t_i = t'_i$이다. 따라서 $t = t'$이다.

거꾸로 $G$가 모든 변수에서 모호하지 않다고 하자. $(A, \gamma), (A, \gamma') \in P$이고 $w \in L_\gamma(G) \cap L_{\gamma'}(G)$이면, SD (3)과 DD (1)에 의해 $\gamma$의 기호마다 조각을 잡아 첫 규칙이 $(A, \gamma)$이고 수확이 $w$인 유도 나무를 만들 수 있고, $\gamma'$에서도 마찬가지이다. 두 나무가 같으므로 첫 기호를 견주면 $\gamma = \gamma'$이다. (b)의 가정에서는 $X_i \in V$인 $i$마다 뿌리 변수가 $X_i$이고 수확이 $w_i$인 유도 나무 $t_i$와 수확이 $w'_i$인 유도 나무 $t'_i$를 잡고, $X_i \in \Sigma$이면 $t_i = t'_i = \bar{X_i}$로 둔다. $r = (A, X_1 \cdots X_k)$일 때 $\bar{r}t_1 \cdots t_k$와 $\bar{r}t'_1 \cdots t'_k$는 뿌리 변수가 $A$이고 수확이 같으므로 같고, DT (4)에 의해 $t_i = t'_i$이다. 따라서 $w_i = w'_i$이다.

**(3)** $K = \{a({+}a)^n : n \ge 0\}$이라 하자. $a({+}a)^m \cdot {+} \cdot a({+}a)^n = a({+}a)^{m+n+1}$이므로 $K\{{+}\}K \subseteq K$이고, $\{a{+}\}K \subseteq K$, $a \in K$이다. SD (4)에 의해 $L(G_1) \subseteq K$이고 $L(G_2) \subseteq K$이다. 거꾸로 $G_2$에서 $E \to a{+}E$를 $n$번 쓰고 $E \to a$를 쓰면 $(a{+})^n a = a({+}a)^n$이다. $G_1$에서도 $E \Rightarrow E{+}E \Rightarrow a{+}E$이므로 같은 단어가 만들어진다. 따라서 두 언어는 $K$이다.

$G_1$에서 $p = (E, E{+}E)$, $q = (E, a)$로 두면
$$
\begin{gathered}
\bar{p}\,(\bar{p}\,\bar{q}\,\bar{a}\,\bar{+}\,\bar{q}\,\bar{a})\,\bar{+}\,\bar{q}\,\bar{a}, \\
\bar{p}\,\bar{q}\,\bar{a}\,\bar{+}\,(\bar{p}\,\bar{q}\,\bar{a}\,\bar{+}\,\bar{q}\,\bar{a})
\end{gathered}
$$
는 둘째 자리의 기호가 $\bar{p}$와 $\bar{q}$로 다른 두 유도 나무이고 수확은 모두 $a{+}a{+}a$이다(괄호는 자식 나무를 보이려고 적었다). 그러므로 $G_1$은 모호하다.

$G_2$에서 $L_a(G_2) = \{a\}$이고 $L_{a{+}E}(G_2)$의 단어는 길이가 $3$ 이상이므로 (a)가 성립한다. 오른쪽이 $a{+}E$인 규칙에서 $a{+}w_3 = a{+}w'_3$이면 소거에 의해 $w_3 = w'_3$이므로 (b)도 성립한다. (2)에 의해 $G_2$는 모호하지 않다.
:::

## 예시와 반례

:::example[a+a+a 의 두 가지 맨 왼쪽 유도]
$G_1$에서 $a{+}a{+}a$로 가는 맨 왼쪽 유도는 다음 둘입니다.
$$
\begin{aligned}
E &\Rightarrow E{+}E \Rightarrow E{+}E{+}E \\
&\Rightarrow a{+}E{+}E \Rightarrow a{+}a{+}E \\
&\Rightarrow a{+}a{+}a
\end{aligned}
$$
$$
\begin{aligned}
E &\Rightarrow E{+}E \Rightarrow a{+}E \\
&\Rightarrow a{+}E{+}E \Rightarrow a{+}a{+}E \\
&\Rightarrow a{+}a{+}a
\end{aligned}
$$
규칙열은 앞의 것이 $\langle p, p, q, q, q \rangle$, 뒤의 것이 $\langle p, q, p, q, q \rangle$입니다. 앞의 유도는 앞의 $a{+}a$를 먼저 묶은 나무, 뒤의 유도는 뒤의 $a{+}a$를 묶은 나무의 것입니다.
:::

:::example[규칙마다의 판정을 쓰기]
규칙이 $S \to aSb \mid \varepsilon$인 문법에서 $L_{aSb}(G)$의 단어는 $a$로 시작하고 $L_\varepsilon(G) = \{\varepsilon\}$이므로 겹치지 않습니다. $awb = aw'b$이면 $w = w'$입니다. (2)에 의해 이 문법은 모호하지 않습니다.
:::

:::counterexample[유도가 둘이지만 모호하지 않은 문법]
규칙이 $S \to AB$, $A \to a$, $B \to b$인 문법에서 $ab$로 가는 유도는 $A$를 먼저 바꾸는 것과 $B$를 먼저 바꾸는 것 둘입니다. 그러나 유도 나무는 하나뿐이므로 모호하지 않습니다. 유도의 개수를 그대로 세어서는 모호함을 알 수 없습니다.
:::

:::counterexample[시작 변수에서는 모호하지 않지만 다른 변수에서 나무가 둘인 문법]
변수가 $S$, $T$이고 규칙이 $S \to a$, $T \to TT \mid a$인 문법에서 시작 변수 $S$로부터는 $T$가 나오지 않으므로 $L(G) = \{a\}$이고 $G$는 모호하지 않습니다. 그런데 뿌리 변수가 $T$이고 수확이 $aaa$인 유도 나무는 둘입니다. 이 문법은 모든 변수에서 모호하지 않은 것은 아니며, (2)의 (b)가 $T \to TT$에서 성립하지 않습니다.
:::

## 확인 질문

:::check[규칙이 S → S | a 인 문법은 모호할까요?]
모호합니다. $S \to a$만 쓴 나무도, $S \to S$를 한 번 쓴 뒤 $S \to a$를 쓴 나무도 수확이 $a$입니다. $S \to S$를 몇 번이든 쓸 수 있으므로 $a$의 유도 나무는 무한히 많습니다. (2)에서는 (a)가 깨집니다. $L_S(G) = \{a\}$와 $L_a(G) = \{a\}$가 겹칩니다.
:::

:::check[G₁ 에서 a+a+a+a 의 유도 나무는 몇 개일까요?]
$5$개입니다. 첫 규칙은 $E \to E{+}E$이고, 어느 $+$가 첫 규칙의 것인지에 따라 나눕니다. 첫째 $+$이면 왼쪽이 $a$, 오른쪽이 $a{+}a{+}a$이므로 $1 \cdot 2 = 2$개, 둘째 $+$이면 $1 \cdot 1 = 1$개, 셋째 $+$이면 $2 \cdot 1 = 2$개입니다.
:::
