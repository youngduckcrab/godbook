---
title: 오른쪽 선형 문법과 정규언어
title_en: Right-Linear Grammars and Regular Languages
aliases: [오른쪽 선형 문법, 정규문법, 정규언어는 문맥자유언어이다, right-linear grammar, regular grammar]
kind: theorem
field: computer-science
msc: ["68Q42", "68Q45"]
level: undergrad
summary: 규칙의 오른쪽이 모두 글자 하나와 변수 하나를 이은 것이거나 빈 단어인 문법을 오른쪽 선형 문법이라 한다. 변수를 상태로, 규칙을 전이로 읽으면 이런 문법은 비결정적 유한 오토마톤과 같은 것이고, 오른쪽 선형 문법이 만드는 언어는 정확히 정규언어이다. 따라서 정규언어는 모두 문맥자유언어이다.
requires: [context-free-grammar, splitting-a-derivation, ambiguous-grammar, nondeterministic-finite-automaton, deterministic-finite-automaton, subset-construction, formal-language, string-of-symbols, injective-surjective-bijective, finite-set, mathematical-induction]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "9절, Theorem 6, p.19 (정규문법의 정의와 진술. 증명은 Exercise 40); 1절, p.3, Exercise 2 의 1; 11절, p.24 (DPDA 언어는 모호하지 않다는 본문)"
    checked: original
    note: "출처는 이런 문법을 regular 라 부르고 Theorem 6 의 증명을 연습문제로 남긴다. Exercise 40 은 \"What do the variables correspond to?\" 라고 묻고, (1)과 (2)에서 변수는 오토마톤의 상태에 해당한다. 예시 'b 가 짝수 번 나오는 단어의 문법'의 언어는 Exercise 2 의 1 의 언어이다. 출처는 결정적 푸시다운 오토마톤을 문법으로 바꾸면 모호하지 않은 문법을 얻는다고 적고, (2)는 결정적 유한 오토마톤에서 같은 일을 보인다."
  - ref: afp-formal-languages
    loc: "Right_Linear_Automata.thy:16–22 (nfa_rlin2), 115–117 (Prods_dfa), 161–170 (Prods_dfa_iff_dfa)"
    checked: original
    note: "(1)의 오토마톤은 nfa_rlin2, (2)의 문법은 Prods_dfa 와 같은 구성이다. (2)의 모호하지 않다는 말은 이 두 구성의 진술에 들어 있지 않다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 유도와 유도 나무의 증명을 다시 따지고 작은 문법에서 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유문법, 유도 $\Rightarrow^{n}$, $L_A(G)$는 [[context-free-grammar|문맥자유문법]]의 것이고, 비결정적 유한 오토마톤 $\mathcal{N} = (Q, \Sigma, E, I, F)$와 $R_w$, $L(\mathcal{N})$은 [[nondeterministic-finite-automaton|비결정적 유한 오토마톤]]의 것이다. 결정적 유한 오토마톤 $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$와 $\hat{\delta}$, $L(\mathcal{A})$, 정규언어는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이고, 모든 변수에서 모호하지 않다는 것은 [[ambiguous-grammar|모호한 문법]]의 것이다. $\Sigma$는 알파벳이다.

$\Sigma$ 위의 문맥자유문법 $G = (V, \Sigma, P, S)$의 모든 생성규칙이 다음 두 꼴 가운데 하나이면 $G$를 **오른쪽 선형 문법**(right-linear grammar)이라 한다.
$$
A \to aB \quad (a \in \Sigma,\ B \in V), \qquad A \to \varepsilon
$$

1. (문법에서 오토마톤으로) $G = (V, \Sigma, P, S)$가 오른쪽 선형 문법이라 하고
   $$
   \begin{aligned}
   E &= \{(A, a, B) : (A, aB) \in P\}, \\
   F &= \{A \in V : (A, \varepsilon) \in P\}
   \end{aligned}
   $$
   로 두자. $\mathcal{N}_G = (V, \Sigma, E, \{S\}, F)$에 대하여 다음이 성립한다.
   - (i) $A, B \in V$이고 $u \in \Sigma^*$이면, $A \Rightarrow^{*} uB$인 것은 정확히 $(A, B) \in R_u$일 때이다. 이때 유도의 길이는 늘 $|u|$이다.
   - (ii) $A \in V$이면 $L_A(G) = \{w \in \Sigma^* : (A, B) \in R_w \text{인 } B \in F \text{가 있다}\}$이다. 특히 $L(G) = L(\mathcal{N}_G)$이다.
2. (오토마톤에서 문법으로) $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$가 결정적 유한 오토마톤이고 $Q \cap \Sigma = \emptyset$이라 하자. 변수의 집합이 $Q$, 시작 변수가 $q_0$이고 생성규칙이
   $$
   \begin{aligned}
   q &\to a\,\delta(q, a) \quad (q \in Q,\ a \in \Sigma), \\
   q &\to \varepsilon \quad (q \in F)
   \end{aligned}
   $$
   인 문법 $G_{\mathcal{A}}$는 오른쪽 선형 문법이고, 모든 $q \in Q$에서 $L_q(G_{\mathcal{A}}) = \{w \in \Sigma^* : \hat{\delta}(q, w) \in F\}$이다. 특히 $L(G_{\mathcal{A}}) = L(\mathcal{A})$이다. $G_{\mathcal{A}}$는 모든 변수에서 모호하지 않다.
3. (정규언어) $\Sigma$ 위의 언어 $L$이 정규언어인 것은 정확히 $L = L(G)$인 $\Sigma$ 위의 오른쪽 선형 문법 $G$가 있을 때이다. 따라서 정규언어는 모두 문맥자유언어이고, 모호하지 않은 문법으로 만들어진다.
:::

:::english
Context-free grammars, derivations $\Rightarrow^{n}$ and $L_A(G)$ are as in "context-free grammar"; nondeterministic finite automata $\mathcal{N} = (Q, \Sigma, E, I, F)$, $R_w$ and $L(\mathcal{N})$ are as in "nondeterministic finite automaton". Deterministic finite automata $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$, $\hat{\delta}$, $L(\mathcal{A})$ and regular languages are as in "deterministic finite automaton", and "unambiguous at every variable" is as in "ambiguous grammar". $\Sigma$ is an alphabet.

A context-free grammar $G = (V, \Sigma, P, S)$ over $\Sigma$ is a **right-linear grammar** if each of its production rules has one of the two forms
$$
A \to aB \quad (a \in \Sigma,\ B \in V), \qquad A \to \varepsilon.
$$

1. (From grammars to automata) Let $G = (V, \Sigma, P, S)$ be a right-linear grammar and put
   $$
   \begin{aligned}
   E &= \{(A, a, B) : (A, aB) \in P\}, \\
   F &= \{A \in V : (A, \varepsilon) \in P\}.
   \end{aligned}
   $$
   Then the following hold for $\mathcal{N}_G = (V, \Sigma, E, \{S\}, F)$. (i) For $A, B \in V$ and $u \in \Sigma^*$, $A \Rightarrow^{*} uB$ exactly when $(A, B) \in R_u$, and the length of such a derivation is always $|u|$. (ii) For $A \in V$, $L_A(G)$ is the set of all $w \in \Sigma^*$ for which there is $B \in F$ with $(A, B) \in R_w$. In particular $L(G) = L(\mathcal{N}_G)$.
2. (From automata to grammars) Let $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$ be a deterministic finite automaton with $Q \cap \Sigma = \emptyset$. The grammar $G_{\mathcal{A}}$ whose set of variables is $Q$, whose start variable is $q_0$ and whose production rules are
   $$
   \begin{aligned}
   q &\to a\,\delta(q, a) \quad (q \in Q,\ a \in \Sigma), \\
   q &\to \varepsilon \quad (q \in F)
   \end{aligned}
   $$
   is right-linear, and $L_q(G_{\mathcal{A}}) = \{w \in \Sigma^* : \hat{\delta}(q, w) \in F\}$ for all $q \in Q$. In particular $L(G_{\mathcal{A}}) = L(\mathcal{A})$. $G_{\mathcal{A}}$ is unambiguous at every variable.
3. (Regular languages) A language $L$ over $\Sigma$ is regular exactly when $L = L(G)$ for some right-linear grammar $G$ over $\Sigma$. Hence every regular language is context-free, and is generated by an unambiguous grammar.
:::

## 직관

오른쪽 선형 문법의 유도에서는 도중에 변수가 늘 하나뿐이고 맨 오른쪽에 있습니다. $aabB$라는 기호열은 "$aab$를 이미 적었고 지금은 $B$ 상태이다"로 읽을 수 있습니다. 규칙 $B \to bC$를 쓰면 글자 $b$를 하나 더 적고 $C$로 갑니다. 규칙 $B \to \varepsilon$을 쓰면 거기서 끝냅니다. 오토마톤이 글자를 읽으며 상태를 옮기는 것과 똑같고, 다른 것은 글자를 읽는 대신 적는다는 것뿐입니다.

그래서 변수는 상태, $A \to aB$는 $a$를 읽고 $A$에서 $B$로 가는 전이, $A \to \varepsilon$은 "$A$는 끝 상태"라는 말입니다. 한 변수에 $A \to aB$와 $A \to aC$가 함께 있어도 되므로 대응하는 오토마톤은 비결정적입니다. 결정적 오토마톤에서 만든 문법에서는 단어를 정하면 다음에 쓸 규칙이 늘 하나로 정해지므로 모호하지 않습니다.

## 증명

:::idea
$A$에서 유도되는 기호열은 $uB$이거나 단어뿐이다. $uB$에 이르는 것이 $u$를 읽는 달림이 있는 것과 같음을 걸음의 수에 대한 귀납법으로 보인다.
:::

:::hint
$uB$에서 한 걸음에 갈 수 있는 곳은 $B \to aC$에 의한 $uaC$와 $B \to \varepsilon$에 의한 $u$뿐이다.
:::

:::hint
(2)의 문법에 (1)을 쓰면 $\mathcal{A}$를 비결정적 오토마톤으로 본 것이 나온다.
:::

:::proof
[[context-free-grammar|문맥자유문법]], [[nondeterministic-finite-automaton|비결정적 유한 오토마톤]], [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 번호를 각각 "CFG", "NFA", "DFA"를 붙여 인용한다.

**(1)** $n$에 대한 [[mathematical-induction|귀납법]]으로 다음을 보인다: $A \Rightarrow^{n} x$인 $x \in (V \cup \Sigma)^*$는 다음 두 꼴의 기호열이고 이것뿐이다.
- $|u| = n$이고 $(A, B) \in R_u$인 $uB$($u \in \Sigma^*$, $B \in V$).
- $n \ge 1$일 때, $|u| = n - 1$이고 $(A, C) \in R_u$인 $C \in F$가 있는 $u \in \Sigma^*$.

$n = 0$이면 $x = A$이고, NFA (1)(i)에 의해 $(A, B) \in R_\varepsilon$인 것은 정확히 $B = A$일 때이므로 맞다. $n$에서 성립한다고 하자. CFG (1)(ii)에 의해 $A \Rightarrow^{n+1} x$인 것은 $A \Rightarrow^{n} y$이고 $y \Rightarrow x$인 $y$가 있다는 것이다. CFG (2)에 의해 단어에서는 더 갈 수 없으므로 $y = uB$, $|u| = n$, $(A, B) \in R_u$이고, $uB$에 나오는 변수는 맨 끝의 $B$뿐이다. 따라서 $x$는 $(B, a, C) \in E$인 $uaC$이거나, $B \in F$일 때의 $u$이다. 길이가 $n + 1$인 단어는 모두 $ua$ 꼴이고 NFA (1)(ii)와 (iii)에 의해 $(A, C) \in R_{ua}$인 것은 정확히 $(A, B) \in R_u$이고 $(B, a, C) \in E$인 $B$가 있을 때이므로, 앞의 것 전체는 $|u'| = n + 1$이고 $(A, C) \in R_{u'}$인 $u'C$ 전체이다. 뒤의 것 전체는 둘째 꼴에서 $n$을 $n + 1$로 바꾼 것이다.

(i)은 첫째 꼴, (ii)는 둘째 꼴을 모든 $n$에서 모은 것이다. $A = S$로 두면 $\mathcal{N}_G$의 처음 상태가 $S$ 하나이므로 $L(G) = L(\mathcal{N}_G)$이다.

**(2)** $Q$와 $\Sigma$가 유한집합이므로 규칙은 유한 개이고, $G_{\mathcal{A}}$는 오른쪽 선형 문법이다. (1)의 $E$는 $\{(q, a, \delta(q, a)) : q \in Q,\ a \in \Sigma\}$이고 $F$는 $\mathcal{A}$의 것과 같다. NFA (2)에 의해 $(q, p) \in R_w$인 것은 정확히 $p = \hat{\delta}(q, w)$일 때이므로, (1)(ii)에 의해 $L_q(G_{\mathcal{A}}) = \{w : \hat{\delta}(q, w) \in F\}$이다.

[[ambiguous-grammar|모호한 문법]]의 (2)의 두 조건을 본다. 왼쪽이 $q$인 규칙은 글자 $a$마다 하나씩인 $q \to a\,\delta(q, a)$와, 많아야 하나인 $q \to \varepsilon$이다. [[splitting-a-derivation|유도를 나누기]]의 (3)에 의해 $q \to a\,\delta(q, a)$의 오른쪽이 만드는 단어는 $a$로 시작하므로, 서로 다른 규칙의 오른쪽이 만드는 언어는 만나지 않는다. $aw = aw'$이면 $w = w'$이므로 둘째 조건도 성립한다.

**(3)** $L$이 정규언어이면 $L = L(\mathcal{A})$인 결정적 유한 오토마톤 $\mathcal{A}$가 있다. 상태가 $k$개라 하고, $\Sigma$에 드는 정수보다 모두 큰 정수 $M \ge 0$을 잡으면, DFA (4)에 의해 상태의 이름을 $M + 1, \dots, M + k$로 바꾸어도 언어가 같다. 이때 상태의 집합은 $\Sigma$와 서로소이므로 (2)의 문법 $G_{\mathcal{A}}$가 $L$을 만들고, 모호하지 않다. 거꾸로 $L = L(G)$이고 $G$가 오른쪽 선형 문법이면 (1)에 의해 $L = L(\mathcal{N}_G)$이고, [[subset-construction|부분집합 구성]]의 (3)에 의해 $L$은 정규언어이다. 오른쪽 선형 문법은 문맥자유문법이므로 정규언어는 문맥자유언어이다.
:::

## 예시와 반례

:::example[b 가 짝수 번 나오는 단어의 문법]
$\Sigma = \{a, b\}$에서 $b$가 짝수 번 나오는 단어를 알아보는 결정적 유한 오토마톤의 전이표는 다음과 같습니다. 처음 상태는 $T$이고 끝 상태도 $T$뿐입니다.

| 상태 | $a$ | $b$ |
|---|---|---|
| $T$ | $T$ | $U$ |
| $U$ | $U$ | $T$ |

(2)의 문법은 시작 변수가 $T$이고 규칙이
$$
\begin{aligned}
T &\to aT \mid bU \mid \varepsilon, \\
U &\to aU \mid bT
\end{aligned}
$$
입니다. $bab$는 $T \Rightarrow bU \Rightarrow baU \Rightarrow babT \Rightarrow bab$로 만들어집니다. 네 걸음 가운데 앞의 셋이 글자를 읽는 것에, 마지막이 끝 상태에서 끝나는 것에 해당합니다.
:::

:::example[문법에서 만든 비결정적 오토마톤]
규칙이 $S \to aS \mid bS \mid aA$, $A \to bB$, $B \to \varepsilon$인 문법은 $ab$로 끝나는 단어를 만듭니다. (1)의 오토마톤의 전이표는 다음과 같고 끝 상태는 $B$뿐입니다.

| 상태 | $a$ | $b$ |
|---|---|---|
| $S$ | $S$, $A$ | $S$ |
| $A$ | | $B$ |
| $B$ | | |

$S$에서 $a$를 읽으면 $S$로도 $A$로도 갈 수 있습니다. 규칙 $S \to aS$와 $S \to aA$가 함께 있기 때문입니다.
:::

:::counterexample[글자가 변수의 양쪽에 있는 규칙]
규칙 $S \to aSb$는 오른쪽 선형 문법의 꼴이 아닙니다. 규칙이 $S \to aSb \mid \varepsilon$인 문법의 유도에서는 $aaSbb$처럼 변수 뒤에 글자가 남아 있습니다. 이때 변수만 보아서는 뒤에 $b$를 몇 개 적어 놓았는지 알 수 없으므로, 변수를 상태로 읽는 (1)의 방법을 쓸 수 없습니다.
:::

:::counterexample[오른쪽 선형 문법이지만 모호한 문법]
규칙이 $S \to aA \mid aB$, $A \to \varepsilon$, $B \to \varepsilon$이면 $a$를 만드는 유도 나무가 $A$를 거치는 것과 $B$를 거치는 것 둘입니다. (2)의 모호하지 않다는 말은 결정적 오토마톤에서 만든 문법에 관한 것이고, 모든 오른쪽 선형 문법에 관한 것이 아닙니다.
:::

## 확인 질문

:::check[오른쪽 선형 문법에서 길이가 n 인 단어로 가는 유도의 길이는 얼마일까요?]
$n + 1$입니다. $A \to aB$ 꼴의 규칙은 글자를 하나씩 만들므로 $n$번, 끝에 $A \to \varepsilon$을 한 번 씁니다.
:::

:::check[규칙이 A → a 꼴도 허락하면 정규언어가 아닌 언어도 만들 수 있을까요?]
아닙니다. 새 변수 $Z$와 규칙 $Z \to \varepsilon$을 더하고 $A \to a$를 $A \to aZ$로 바꾸면 만드는 언어가 같습니다. 바꾼 문법은 오른쪽 선형 문법이므로 (3)에 의해 정규언어를 만듭니다.
:::
