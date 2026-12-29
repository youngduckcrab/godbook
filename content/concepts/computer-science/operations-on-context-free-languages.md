---
title: 문맥자유언어의 합집합, 이어 붙이기, 별, 대입
title_en: Union, Concatenation, Star and Substitution of Context-Free Languages
aliases: [문맥자유언어의 닫힘 성질, 글자에 언어를 대입하기, 문맥자유언어의 뒤집기, 문맥자유언어의 준동형의 상, closure properties of context-free languages, substitution of languages]
kind: theorem
field: computer-science
msc: ["68Q42", "68Q45"]
level: undergrad
summary: 유한 언어는 문맥자유언어이고, 문맥자유언어의 합집합, 이어 붙이기, 별, 뒤집기, 준동형의 상은 다시 문맥자유언어이다. 가운데에 놓이는 것은 글자마다 문맥자유언어를 하나씩 정해 그 자리에 넣는 대입이고, 합집합과 이어 붙이기와 별은 단어가 한두 개인 간단한 언어에 대입한 것으로 얻는다.
requires: [context-free-grammar, splitting-a-derivation, formal-language, reversal-and-homomorphisms-of-regular-languages, string-of-symbols, set-operations, finite-set, mathematical-induction]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "9절, p.19, Exercise 39 와 그 앞의 {aᵐbⁿ : m > n} 의 문법"
    checked: original
    note: "(3)과 (4)는 이 연습문제가 묻는 것이다. 출처는 풀이를 적지 않는다. 예시 '두 언어를 이어 붙인 문법'은 aⁿbⁿ 을 만드는 변수 하나에 남는 글자를 만드는 규칙을 더한다는 점에서 출처의 {aᵐbⁿ : m > n} 의 문법과 같은 발상이다."
  - ref: afp-formal-languages
    loc: "Context_Free_Language.thy:66 (CFL_Un_closed), 95 (CFL_concat_closed)"
    checked: original
    note: "형식화는 두 문법의 변수를 서로 다른 표지로 떼어 놓고 새 시작 변수를 더해 합집합과 이어 붙이기를 바로 만든다. 이 항목은 변수를 떼어 놓는 일을 (2)에서 한 번만 하고 (3)을 (2)에서 이끈다."
  - ref: mathlib4-formal-languages
    loc: "Mathlib/Computability/ContextFreeGrammar.lean:346 (language_reverse), 351 (IsContextFree.reverse)"
    checked: original
    note: "(4)에 해당하고, 규칙의 오른쪽을 뒤집는 방법도 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 유도와 유도 나무의 증명을 다시 따지고 작은 문법에서 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유문법, $L_\alpha(G)$, 문맥자유언어는 [[context-free-grammar|문맥자유문법]]의 것이고, 언어의 이어 붙이기 $LM$, 별 $L^{\star}$, $L^{+}$는 [[formal-language|언어와 언어의 연산]]의 것이다. 언어 $K_1, \dots, K_n$을 차례로 이어 붙인 언어 $K_1 \cdots K_n$은 [[splitting-a-derivation|유도를 나누기]]의 것이고($n = 0$이면 $\{\varepsilon\}$), 뒤집은 언어 $\operatorname{rev}(L)$과 준동형 $h : \Sigma^* \to \Gamma^*$는 [[reversal-and-homomorphisms-of-regular-languages|정규언어의 뒤집기와 준동형]]의 것이다. $\Sigma$와 $\Gamma$는 알파벳이다.

**대입.** 글자 $a \in \Sigma$마다 $\Gamma$ 위의 언어 $K_a$가 주어져 있다고 하자. 단어 $w = a_1 \cdots a_n \in \Sigma^*$와 언어 $L \subseteq \Sigma^*$에 대하여
$$
\begin{aligned}
s(w) &= K_{a_1} \cdots K_{a_n}, \\
s(L) &= \bigcup \{s(w) : w \in L\}
\end{aligned}
$$
로 둔다. $s(w)$와 $s(L)$은 $\Gamma$ 위의 언어이고 $s(\varepsilon) = \{\varepsilon\}$이다. $s(L)$을 $L$의 글자 $a$에 $K_a$를 **대입한 언어**(substitution)라 한다.

1. (유한 언어) $\Sigma$ 위의 유한 언어는 문맥자유언어이다. 특히 $\emptyset$과 $\{\varepsilon\}$이 그렇다.
2. (대입) $L$이 $\Sigma$ 위의 문맥자유언어이고 모든 $a \in \Sigma$에서 $K_a$가 $\Gamma$ 위의 문맥자유언어이면, $s(L)$은 $\Gamma$ 위의 문맥자유언어이다.
3. (합집합, 이어 붙이기, 별) $L$과 $M$이 $\Sigma$ 위의 문맥자유언어이면 $L \cup M$, $LM$, $L^{\star}$, $L^{+}$도 문맥자유언어이다.
4. (뒤집기) $L$이 문맥자유언어이면 $\operatorname{rev}(L)$도 문맥자유언어이다.
5. (준동형의 상) $L$이 $\Sigma$ 위의 문맥자유언어이고 $h : \Sigma^* \to \Gamma^*$가 준동형이면, $h(L)$은 $\Gamma$ 위의 문맥자유언어이다.
:::

:::english
Context-free grammars, $L_\alpha(G)$ and context-free languages are as in "context-free grammar"; the concatenation $LM$, the star $L^{\star}$ and $L^{+}$ are as in "languages and operations on languages". The concatenation $K_1 \cdots K_n$ of languages in order is as in "splitting a derivation" (it is $\{\varepsilon\}$ for $n = 0$), and the reversed language $\operatorname{rev}(L)$ and homomorphisms $h : \Sigma^* \to \Gamma^*$ are as in "reversal and homomorphisms of regular languages". $\Sigma$ and $\Gamma$ are alphabets.

**Substitution.** Suppose that a language $K_a$ over $\Gamma$ is given for each letter $a \in \Sigma$. For a word $w = a_1 \cdots a_n \in \Sigma^*$ and a language $L \subseteq \Sigma^*$ put
$$
\begin{aligned}
s(w) &= K_{a_1} \cdots K_{a_n}, \\
s(L) &= \bigcup \{s(w) : w \in L\}.
\end{aligned}
$$
These are languages over $\Gamma$, and $s(\varepsilon) = \{\varepsilon\}$. We call $s(L)$ the language obtained from $L$ by **substituting** $K_a$ for each letter $a$.

1. (Finite languages) Every finite language over $\Sigma$ is context-free. In particular $\emptyset$ and $\{\varepsilon\}$ are.
2. (Substitution) If $L$ is a context-free language over $\Sigma$ and $K_a$ is a context-free language over $\Gamma$ for every $a \in \Sigma$, then $s(L)$ is a context-free language over $\Gamma$.
3. (Union, concatenation, star) If $L$ and $M$ are context-free languages over $\Sigma$, then so are $L \cup M$, $LM$, $L^{\star}$ and $L^{+}$.
4. (Reversal) If $L$ is context-free, then so is $\operatorname{rev}(L)$.
5. (Homomorphic images) If $L$ is a context-free language over $\Sigma$ and $h : \Sigma^* \to \Gamma^*$ is a homomorphism, then $h(L)$ is a context-free language over $\Gamma$.
:::

## 직관

두 문법이 있을 때 "첫째 언어의 단어이거나 둘째 언어의 단어"를 만들고 싶으면, 새 시작 변수 $S$를 두고 $S \to S_1 \mid S_2$라는 규칙을 더하면 됩니다. "첫째의 단어 뒤에 둘째의 단어"는 $S \to S_1 S_2$이고, 별은 $S \to S_1 S \mid \varepsilon$입니다. 세 경우 모두 큰 틀을 정하는 작은 문법이 있고, 그 문법의 글자 자리에 다른 문법의 시작 변수가 들어가 있습니다.

이것을 한 번에 말한 것이 대입입니다. 글자 $1$과 $2$만 쓰는 언어 $\{1, 2\}$에서 $1$의 자리에 $L$을, $2$의 자리에 $M$을 넣으면 $L \cup M$이고, $\{12\}$에 넣으면 $LM$, $\{1\}^{\star}$에 넣으면 $L^{\star}$입니다.

조심할 것은 하나입니다. 두 문법이 같은 이름의 변수를 쓰고 있으면, 합쳤을 때 한쪽의 변수에 다른 쪽의 규칙을 쓰는 일이 생깁니다. 그래서 먼저 변수의 이름을 서로 겹치지 않게 바꿉니다.

## 증명

:::idea
글자 $a$의 자리에 $K_a$를 만드는 문법의 시작 변수를 넣는다. 새 문법이 만드는 단어가 $s(L)$에 든다는 것은 규칙마다 확인하고, 거꾸로는 $L$의 단어로 가는 유도를 그대로 옮긴다.
:::

:::hint
변수의 이름을 서로 겹치지 않게 바꾼 뒤, 규칙의 오른쪽에 있는 글자 $a$를 시작 변수 $S_a$로 바꾸어 보라.
:::

:::hint
$s(MN) = s(M)s(N)$이다. 변수 $A$가 만들 언어를 $s(L_A(G))$로 두고 [[splitting-a-derivation|유도를 나누기]]의 (4)를 쓰라.
:::

:::proof
[[context-free-grammar|문맥자유문법]]의 번호에 "CFG", [[splitting-a-derivation|유도를 나누기]]의 번호에 "SD"를 붙여 인용한다.

**(1)** $L$이 유한 언어라 하자. $\Sigma$에 들지 않는 $S$를 잡고, 변수가 $S$ 하나이고 규칙이 $S \to w$($w \in L$)인 문법을 $G$라 하자. $L$이 유한집합이므로 규칙은 유한 개이고, CFG (3)과 (2)에 의해 $L(G) = \bigcup \{\{w\} : w \in L\} = L$이다.

**(2)** $L = L(G)$인 문법 $G = (V, \Sigma, P, S)$와, $a \in \Sigma$마다 $K_a = L(G_a)$인 문법 $G_a = (V_a, \Gamma, P_a, S_a)$를 잡는다. $\Sigma$가 유한집합이므로 $a$마다, 그리고 $G$에 CFG (5)(ii)를 차례로 쓸 수 있다. 이때 $N$으로 $\Gamma$와 앞에서 이미 고른 변수 전체의 합집합을 잡으면, $V$와 모든 $V_a$가 서로소이고 모두 $\Gamma$와도 서로소라고 해도 된다. $W$를 $V$와 모든 $V_a$의 합집합이라 하자.

기호열 $\alpha \in (V \cup \Sigma)^*$에 나오는 글자 $a$를 모두 변수 $S_a$로 바꾸고 변수는 그대로 둔 기호열을 $\tau(\alpha) \in W^*$로 쓴다. $\tau(\alpha\beta) = \tau(\alpha)\tau(\beta)$이다. 변수의 집합이 $W$, 시작 변수가 $S$이고 생성규칙이
- $(A, \gamma) \in P$마다 $A \to \tau(\gamma)$,
- $a \in \Sigma$마다 $P_a$의 규칙 전체

인 $\Gamma$ 위의 문법을 $G'$이라 하자. 왼쪽이 $V_a$의 원소인 $G'$의 규칙 전체는 $P_a$이므로 CFG (4)에 의해 $B \in V_a$에서 $L_B(G') = L_B(G_a)$이고, 특히 $L_{S_a}(G') = K_a$이다.

$s(L) \subseteq L(G')$: $w = a_1 \cdots a_n \in L$이라 하자. $G$에서 $x \Rightarrow y$이면 $x = \alpha A \beta$, $y = \alpha\gamma\beta$이고 $(A, \gamma) \in P$이므로 $G'$에서 $\tau(x) = \tau(\alpha) A \tau(\beta) \Rightarrow \tau(\alpha)\tau(\gamma)\tau(\beta) = \tau(y)$이다. 따라서 $S \Rightarrow_G^{*} w$에서 $S \Rightarrow_{G'}^{*} \tau(w) = S_{a_1} \cdots S_{a_n}$을 얻고, SD (3)에 의해
$$
\begin{aligned}
L(G') &\supseteq L_{S_{a_1} \cdots S_{a_n}}(G') \\
&= K_{a_1} \cdots K_{a_n} = s(w)
\end{aligned}
$$
이다.

$L(G') \subseteq s(L)$: $u, v \in \Sigma^*$이면 $s(uv) = s(u)s(v)$이므로, $M, N \subseteq \Sigma^*$이면 $s(MN) = s(M)s(N)$이다. $A \in V$에서 $J_A = s(L_A(G))$, $B \in V_a$에서 $J_B = L_B(G_a)$로 두고 SD (4)의 조건을 규칙마다 확인한다. $P_a$의 규칙에서는 SD (4)의 마지막 문장에 의해 성립한다. $(A, X_1 \cdots X_k) \in P$라 하자. $X_i$가 변수이면 $\tau(X_i) = X_i$이고 $J_{X_i} = s(L_{X_i}(G))$이며, $X_i$가 글자 $a$이면 $\tau(X_i) = S_a$이고 $J_{S_a} = K_a = s(\{a\}) = s(L_a(G))$이다. 따라서 SD (3)과 CFG (3)에 의해
$$
\begin{aligned}
&J_{\tau(X_1)} \cdots J_{\tau(X_k)} \\
&\quad = s(L_{X_1}(G)) \cdots s(L_{X_k}(G)) \\
&\quad = s(L_{X_1 \cdots X_k}(G)) \\
&\quad \subseteq s(L_A(G)) = J_A
\end{aligned}
$$
이다($k = 0$이면 양쪽이 $\{\varepsilon\}$이다). SD (4)에 의해 $L(G') = L_S(G') \subseteq J_S = s(L)$이다.

**(3)** 알파벳 $\{1, 2\}$ 위에서 $K_1 = L$, $K_2 = M$으로 두면
$$
\begin{gathered}
s(\{1, 2\}) = L \cup M, \qquad s(\{12\}) = LM, \\
s(\{1\}^{\star}) = L^{\star}, \qquad s(\{1\}^{+}) = L^{+}
\end{gathered}
$$
이다. 뒤의 둘은 $\{1\}^{\star}$와 $\{1\}^{+}$가 $1$을 $n$번 이어 붙인 단어 $1^n$($n \ge 0$, $n \ge 1$) 전체이고 $s(1^n) = L^n$이기 때문이다. $\{1, 2\}$와 $\{12\}$는 유한 언어이므로 (1)에 의해 문맥자유언어이고, $\{1\}^{\star}$와 $\{1\}^{+}$는 변수가 $S$ 하나이고 규칙이 각각 $S \to 1S \mid \varepsilon$과 $S \to 1S \mid 1$인 문법이 만든다. (2)를 쓴다.

**(4)** $L = L(G)$, $G = (V, \Sigma, P, S)$라 하자. $V \cup \Sigma$ 위의 기호열 $x$도 같은 식으로 뒤집어 $\operatorname{rev}(x)$로 쓰면 $\operatorname{rev}(xy) = \operatorname{rev}(y)\operatorname{rev}(x)$이고 $\operatorname{rev}(\operatorname{rev}(x)) = x$이다($V \cup \Sigma$도 유한집합이므로 뒤집기의 (1)을 이 알파벳에 쓴다). $P' = \{(A, \operatorname{rev}(\gamma)) : (A, \gamma) \in P\}$, $G' = (V, \Sigma, P', S)$로 두자. $G$에서 $\alpha A \beta \Rightarrow \alpha\gamma\beta$이면 $G'$에서 $\operatorname{rev}(\beta) A \operatorname{rev}(\alpha) \Rightarrow \operatorname{rev}(\beta)\operatorname{rev}(\gamma)\operatorname{rev}(\alpha)$이다. 곧 $x \Rightarrow_G y$이면 $\operatorname{rev}(x) \Rightarrow_{G'} \operatorname{rev}(y)$이므로 $\operatorname{rev}(L(G)) \subseteq L(G')$이다. $G'$에서 같은 방법으로 만든 문법은 $G$이므로 $\operatorname{rev}(L(G')) \subseteq L(G)$이고, 양쪽을 뒤집으면 $L(G') \subseteq \operatorname{rev}(L(G))$이다.

**(5)** $K_a = \{h(a)\}$로 두면 $s(a_1 \cdots a_n) = \{h(a_1) \cdots h(a_n)\} = \{h(a_1 \cdots a_n)\}$이므로 $s(L) = h(L)$이다. (1)에 의해 $K_a$는 문맥자유언어이므로 (2)를 쓴다.
:::

## 예시와 반례

:::example[두 언어를 이어 붙인 문법]
$L = \{a^n b^n : n \ge 0\}$은 규칙 $T \to aTb \mid \varepsilon$이, $M = \{b\}^{\star}$는 규칙 $U \to bU \mid \varepsilon$이 만듭니다. 변수가 겹치지 않으므로 $S \to TU$를 더하면
$$
LM = \{a^n b^m : 0 \le n \le m\}
$$
을 만드는 문법이 됩니다. 단어 $abb$는 $S \Rightarrow TU \Rightarrow aTbU \Rightarrow abU \Rightarrow abbU \Rightarrow abb$로 만들어집니다.
:::

:::example[글자에 언어를 대입하기]
$L = \{x^n y^n : n \ge 0\}$의 $x$에 $\{a, b\}$를, $y$에 $\{c\}$를 대입하면 $a$와 $b$로 된 단어 뒤에 그 길이만큼 $c$가 이어지는 단어 전체가 됩니다. (2)의 증명이 주는 문법은
$$
\begin{gathered}
S \to XSY \mid \varepsilon, \\
X \to a \mid b, \qquad Y \to c
\end{gathered}
$$
입니다. 규칙 $S \to xSy$의 글자 $x$, $y$가 변수 $X$, $Y$로 바뀌었습니다. 같은 $x$라도 자리마다 $a$와 $b$를 따로 고를 수 있어서 $abcc$도 만들어집니다. 준동형은 글자마다 단어를 하나로 정하므로 이런 선택이 없습니다.
:::

:::counterexample[변수의 이름을 바꾸지 않고 합치기]
$\{a\}^{\star}$는 $S \to aS \mid \varepsilon$이, $\{b\}^{\star}$는 $S \to bS \mid \varepsilon$이 만듭니다. 두 문법의 변수가 같은 $S$인 채로 규칙을 모으면 $S \to aS \mid bS \mid \varepsilon$이고, 이 문법은 $ab$를 만듭니다. $ab$는 $\{a\}^{\star} \cup \{b\}^{\star}$의 단어가 아닙니다.
:::

:::counterexample[새 시작 변수를 두지 않고 별 만들기]
$L = \{a^n b^n : n \ge 1\}$은 규칙 $S \to aSb \mid ab$가 만듭니다. 새 변수를 두지 않고 규칙 $S \to SS \mid \varepsilon$을 더하면 $S \Rightarrow aSb \Rightarrow aSSb \Rightarrow aabSb \Rightarrow aababb$가 됩니다. $aababb$는 $L$의 단어를 이어 붙인 것이 아닙니다. 첫 조각은 $a^n b^n$ 꼴의 앞부분이어야 하는데 $aababb$의 앞부분 가운데 그런 것이 없습니다. 되풀이는 단어의 바깥에서만 일어나야 하므로 시작 변수를 따로 둡니다.
:::

## 확인 질문

:::check[문맥자유언어 L 에서 빈 단어를 넣거나 유한 개의 단어를 더해도 문맥자유언어일까요?]
그렇습니다. 더하는 단어의 집합은 유한 언어이므로 (1)에 의해 문맥자유언어이고, (3)에 의해 합집합도 문맥자유언어입니다.
:::

:::check[어떤 글자 a 에서 K_a 가 공집합이면 s(L) 은 어떻게 될까요?]
$a$가 나오는 단어 $w$에서는 이어 붙일 것이 없으므로 $s(w) = \emptyset$입니다. 따라서 $s(L)$은 $a$가 나오지 않는 $L$의 단어에서만 얻어집니다. (2)는 이때도 성립하고, 문법에서는 $S_a$가 아무 단어도 만들지 못하는 변수가 됩니다.
:::
