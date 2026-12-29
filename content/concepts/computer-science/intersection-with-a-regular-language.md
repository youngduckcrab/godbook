---
title: 문맥자유언어와 정규언어의 교집합
title_en: Intersection of a Context-Free Language with a Regular Language
aliases: [정규언어와의 교집합, 바-힐렐 구성, 문법과 오토마톤의 곱, Bar-Hillel construction, triple construction]
kind: theorem
field: computer-science
msc: ["68Q42", "68Q45"]
level: undergrad
summary: 문맥자유문법과 유한 오토마톤이 있으면, 변수마다 오토마톤이 단어를 읽기 전과 읽은 뒤의 상태를 함께 적어 두 언어의 교집합을 만드는 문법을 바로 쓸 수 있다. 그래서 문맥자유언어와 정규언어의 교집합은 문맥자유언어이고, 문맥자유언어에서 정규언어를 뺀 것도 그렇다.
requires: [context-free-grammar, splitting-a-derivation, deterministic-finite-automaton, boolean-operations-on-regular-languages, formal-language, finite-set]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "Exercise 33, Exercise 34, p.17; 9절, p.21; §10, p.22"
    checked: original
    note: "정규언어와의 교집합에 대한 닫힘을 결정적 푸시다운 오토마톤과 비결정적 푸시다운 오토마톤의 언어에 대해 각각 묻는 연습문제이다. 이 항목은 푸시다운 오토마톤을 거치지 않고 문법과 결정적 유한 오토마톤에서 새 문법을 바로 만든다. 출처는 p.21 에서 이 닫힘은 문법보다 비결정적 푸시다운 오토마톤으로 생각하는 쪽이 훨씬 쉬워 보인다고 적는다. 정규언어를 뺀 것에 관한 진술은 정규언어의 여집합에서 따라 나온다. 예시 '정규언어로 단어의 꼴을 정하기'는 출처가 p.22 에서 세 글자의 개수가 같은 언어를 aⁿbⁿcⁿ 으로 줄이는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 무작위 문법에서 정규형과 교집합의 구성을 셈해 맞추고 펌핑의 경우 나누기를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유문법, 생성규칙과 $L_A(G)$는 [[context-free-grammar|문맥자유문법]]의 것이고, 결정적 유한 오토마톤, $\hat{\delta}$, 정규언어는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이다. $\Sigma$가 알파벳이고, $G = (V, \Sigma, P, S)$가 문맥자유문법, $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$가 결정적 유한 오토마톤이라 하자.

**상태를 적은 문법.** $(p, A, q) \in Q \times V \times Q$마다 변수 $[p, A, q]$를, 그리고 시작 변수 $S'$을 새로 둔다. 곧 이들은 서로 다르고 $\Sigma$의 원소가 아니다. 이 변수들과 다음 규칙 전체로 된 $\Sigma$ 위의 문법을 $G_{\mathcal{A}}$라 하자.
- (시작) $f \in F$마다 $S' \to [q_0, S, f]$.
- (상태열) $(A, X_1 \cdots X_k) \in P$($k \ge 0$, $X_i \in V \cup \Sigma$)와, $X_i \in \Sigma$인 모든 $i$에서 $\delta(p_{i-1}, X_i) = p_i$인 상태의 열 $p_0, p_1, \dots, p_k$마다
  $$
  [p_0, A, p_k] \to Y_1 Y_2 \cdots Y_k.
  $$
  여기서 $X_i \in \Sigma$이면 $Y_i = X_i$이고, $X_i \in V$이면 $Y_i = [p_{i-1}, X_i, p_i]$이다. $k = 0$이면 상태 $p_0$마다 $[p_0, A, p_0] \to \varepsilon$이다.

1. (변수가 만드는 언어) 모든 $p, q \in Q$와 $A \in V$에서
   $$
   \begin{aligned}
   &L_{[p, A, q]}(G_{\mathcal{A}}) \\
   &\quad = \{w \in L_A(G) : \hat{\delta}(p, w) = q\}
   \end{aligned}
   $$
   이다.
2. (교집합의 문법) $L(G_{\mathcal{A}}) = L(G) \cap L(\mathcal{A})$이다.
3. (닫힘) $L$이 $\Sigma$ 위의 문맥자유언어이고 $R$가 $\Sigma$ 위의 정규언어이면 $L \cap R$와 $L - R$는 문맥자유언어이다.
:::

:::english
Context-free grammars, production rules and $L_A(G)$ are as in "context-free grammar"; deterministic finite automata, $\hat{\delta}$ and regular languages are as in "deterministic finite automaton". Let $\Sigma$ be an alphabet, $G = (V, \Sigma, P, S)$ a context-free grammar and $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$ a deterministic finite automaton.

**The grammar with states.** Introduce a new variable $[p, A, q]$ for each $(p, A, q) \in Q \times V \times Q$ and a new start variable $S'$; that is, these are pairwise distinct and not elements of $\Sigma$. Let $G_{\mathcal{A}}$ be the grammar over $\Sigma$ with these variables and all of the following rules.
- (Start) $S' \to [q_0, S, f]$ for each $f \in F$.
- (State sequences) For each $(A, X_1 \cdots X_k) \in P$ ($k \ge 0$, $X_i \in V \cup \Sigma$) and each sequence of states $p_0, p_1, \dots, p_k$ with $\delta(p_{i-1}, X_i) = p_i$ for all $i$ with $X_i \in \Sigma$,
  $$
  [p_0, A, p_k] \to Y_1 Y_2 \cdots Y_k.
  $$
  Here $Y_i = X_i$ if $X_i \in \Sigma$, and $Y_i = [p_{i-1}, X_i, p_i]$ if $X_i \in V$. If $k = 0$, this is $[p_0, A, p_0] \to \varepsilon$ for each state $p_0$.

1. (Language of a variable) For all $p, q \in Q$ and $A \in V$,
   $$
   \begin{aligned}
   &L_{[p, A, q]}(G_{\mathcal{A}}) \\
   &\quad = \{w \in L_A(G) : \hat{\delta}(p, w) = q\}.
   \end{aligned}
   $$
2. (Grammar of the intersection) $L(G_{\mathcal{A}}) = L(G) \cap L(\mathcal{A})$.
3. (Closure) If $L$ is a context-free language over $\Sigma$ and $R$ is a regular language over $\Sigma$, then $L \cap R$ and $L - R$ are context-free.
:::

## 직관

문법은 단어를 만들고 오토마톤은 단어를 읽습니다. 만드는 일과 읽는 일을 동시에 하려면, 변수 $A$가 나중에 만들 단어를 오토마톤이 읽었을 때 상태가 어디에서 어디로 가는지를 미리 정해 두면 됩니다. 그 약속을 변수의 이름에 적은 것이 $[p, A, q]$입니다. "$A$가 만드는 단어이면서, 상태 $p$에서 읽기 시작하면 $q$에서 끝나는 것"을 만드는 변수입니다.

규칙 $A \to BC$를 쓸 때는 $B$의 단어를 읽은 뒤의 상태 $r$를 추측해서 $[p, A, q] \to [p, B, r][r, C, q]$로 적습니다. 가능한 $r$마다 규칙을 하나씩 두므로 맞는 추측이 언제나 들어 있습니다. 틀린 추측은 해롭지 않습니다. 약속을 지킬 수 없는 변수는 아무 단어도 만들지 못할 뿐입니다. 규칙에 글자가 있으면 추측할 것이 없고, 오토마톤의 전이가 다음 상태를 정합니다.

## 증명

:::idea
한쪽 포함은 새 문법의 규칙마다, 다른 쪽 포함은 원래 문법의 규칙마다 확인한다. 뒤의 것에서는 "모든 출발 상태 $p$에서 알맞은 변수가 이 단어를 만든다"를 변수 $A$가 만드는 단어의 성질로 잡는다.
:::

:::hint
단어 $w_1 \cdots w_k$를 상태 $p_0$에서 읽으면, $w_i$를 읽은 뒤의 상태 $p_i = \hat{\delta}(p_{i-1}, w_i)$가 하나씩 정해진다.
:::

:::hint
"모든 $p \in Q$에서 $w \in L_{[p, A, \hat{\delta}(p, w)]}(G_{\mathcal{A}})$"인 단어 $w$ 전체를 $K_A$로 두고 [[splitting-a-derivation|유도를 나누기]]의 (4)를 $G$에 쓰라.
:::

:::proof
[[context-free-grammar|문맥자유문법]]의 번호에 "CFG", [[splitting-a-derivation|유도를 나누기]]의 번호에 "SD"를 붙여 인용한다. $P$와 $Q$가 [[finite-set|유한집합]]이므로 규칙과 상태의 열을 고르는 방법이 유한 가지이고, $G_{\mathcal{A}}$는 문맥자유문법이다.

먼저 다음에 주의한다. $w = w_1 \cdots w_k$이고 $1 \le i \le k$에서 $p_i = \hat{\delta}(p_{i-1}, w_i)$이면, [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 (1)을 되풀이하여 $\hat{\delta}(p_0, w) = p_k$이다. $k = 0$이면 $w = \varepsilon$이고 $\hat{\delta}(p_0, \varepsilon) = p_0$이다.

**(1)** $\subseteq$: $K_{[p, A, q]}$를 (1)의 오른쪽 집합으로, $K_{S'}$을 $K_{[q_0, S, f]}$($f \in F$)의 합집합으로 두고 $G_{\mathcal{A}}$에 SD (4)를 쓴다. 시작 규칙에서는 분명하다. $(A, X_1 \cdots X_k) \in P$와 $p_0, \dots, p_k$에서 나온 규칙을 보고 $w_i \in K_{Y_i}$라 하자. $X_i \in \Sigma$이면 $w_i = X_i$이고 $\hat{\delta}(p_{i-1}, w_i) = \delta(p_{i-1}, X_i) = p_i$이다. $X_i \in V$이면 $w_i \in L_{X_i}(G)$이고 $\hat{\delta}(p_{i-1}, w_i) = p_i$이다. 따라서 $w = w_1 \cdots w_k$는 SD (3)과 CFG (3)에 의해 $L_A(G)$의 원소이고 $\hat{\delta}(p_0, w) = p_k$이다. 곧 $w \in K_{[p_0, A, p_k]}$이다.

$\supseteq$: $A \in V$마다
$$
\begin{aligned}
K_A = \{&w \in \Sigma^* : \text{모든 } p \in Q \text{에서} \\
&w \in L_{[p, A, \hat{\delta}(p, w)]}(G_{\mathcal{A}})\}
\end{aligned}
$$
로 두고 $G$에 SD (4)를 쓴다. $(A, X_1 \cdots X_k) \in P$이고 $w_i \in K_{X_i}$, $w = w_1 \cdots w_k$라 하자. $p \in Q$를 잡고 $p_0 = p$, $p_i = \hat{\delta}(p_{i-1}, w_i)$로 두면 $p_k = \hat{\delta}(p, w)$이다. $X_i \in \Sigma$이면 $w_i = X_i$이므로 $\delta(p_{i-1}, X_i) = p_i$이고, 따라서 이 상태열에서 나온 규칙 $[p_0, A, p_k] \to Y_1 \cdots Y_k$가 있다. $X_i \in \Sigma$이면 $w_i = Y_i$이고, $X_i \in V$이면 $w_i \in K_{X_i}$의 뜻에 의해 $w_i \in L_{[p_{i-1}, X_i, p_i]}(G_{\mathcal{A}}) = L_{Y_i}(G_{\mathcal{A}})$이다. SD (3)과 CFG (3)에 의해 $w \in L_{[p, A, p_k]}(G_{\mathcal{A}})$이다. $p$가 임의였으므로 $w \in K_A$이다. SD (4)에 의해 $L_A(G) \subseteq K_A$이다. $w \in L_A(G)$이고 $\hat{\delta}(p, w) = q$이면 $w \in L_{[p, A, q]}(G_{\mathcal{A}})$이다.

**(2)** 왼쪽이 $S'$인 규칙은 시작 규칙뿐이므로 CFG (3)과 (1)에 의해 $L(G_{\mathcal{A}})$는 $w \in L(G)$이고 어떤 $f \in F$에서 $\hat{\delta}(q_0, w) = f$인 단어 $w$ 전체, 곧 $L(G) \cap L(\mathcal{A})$이다.

**(3)** $L = L(G)$, $R = L(\mathcal{A})$로 두면 앞의 것은 (2)이다. [[boolean-operations-on-regular-languages|정규언어의 여집합, 교집합, 합집합]]의 (3)에 의해 $\Sigma^* - R$는 정규언어이고 $L - R = L \cap (\Sigma^* - R)$이다.
:::

## 예시와 반례

:::example[$a$의 개수가 짝수인 $a^n b^n$]
$S \to aSb \mid \varepsilon$과, $a$가 짝수 번 나온 단어를 받아들이는 오토마톤을 봅시다. 상태는 $0$, $1$이고 $0$이 처음 상태이자 끝 상태이며, $a$를 읽으면 상태가 바뀌고 $b$를 읽으면 그대로입니다. 규칙 $S \to aSb$의 상태열은 $p$, $1 - p$, $q$, $q$ 꼴이므로 규칙은
$$
\begin{aligned}
S' &\to [0, S, 0], \\
[0, S, q] &\to a[1, S, q]b, \\
[1, S, q] &\to a[0, S, q]b, \\
[0, S, 0] &\to \varepsilon, \quad [1, S, 1] \to \varepsilon
\end{aligned}
$$
입니다($q = 0, 1$). $S'$에서 시작하면 $[0, S, 0]$과 $[1, S, 0]$을 번갈아 지나고 $[0, S, 0]$에서만 끝낼 수 있습니다. 예를 들어 $S' \Rightarrow [0, S, 0] \Rightarrow a[1, S, 0]b \Rightarrow aa[0, S, 0]bb \Rightarrow aabb$입니다. 만드는 언어는 $\{a^{2m} b^{2m} : m \ge 0\}$입니다.
:::

:::example[정규언어로 단어의 꼴을 정하기]
$\{a, b\}$ 위에서 $a$와 $b$가 같은 횟수로 나오는 단어 전체의 언어와 $\{a\}^{\star}\{b\}^{\star}$의 교집합은 $\{a^n b^n : n \ge 0\}$입니다. 정규언어와의 교집합은 이렇게 복잡한 언어에서 보기 쉬운 꼴의 단어만 남길 때 씁니다. 남은 언어가 문맥자유가 아니면 처음 언어도 문맥자유가 아닙니다.
:::

:::counterexample[글자의 전이를 확인하지 않으면]
상태열의 조건 "$X_i \in \Sigma$이면 $\delta(p_{i-1}, X_i) = p_i$"를 빼 봅시다. 규칙이 $S \to a$ 하나인 문법과 위의 오토마톤에서 $[0, S, 0] \to a$라는 규칙이 생기고, 새 문법은 단어 $a$를 만듭니다. 그런데 이 단어에는 $a$가 한 번 나오므로 오토마톤이 받아들이지 않습니다.
:::

:::counterexample[이를 수 없는 변수]
첫 예의 $[0, S, 1]$은 단어 $a^n b^n$ 가운데 $n$이 홀수인 것을 만듭니다. 이 변수는 단어를 만들지만 $S'$에서 시작한 유도에는 나오지 않습니다. 이 구성이 변수가 가장 적은 문법을 주는 것은 아닙니다.
:::

## 확인 질문

:::check[문법의 변수가 m 개이고 오토마톤의 상태가 n 개이면 새 문법의 변수는 몇 개일까요?]
$[p, A, q]$가 $n \cdot m \cdot n$개이고 $S'$이 하나 있으므로 $mn^2 + 1$개입니다.
:::

:::check[L 이 정규언어이고 M 이 문맥자유언어이면 L − M 도 문맥자유언어라고 이 정리로 말할 수 있을까요?]
말할 수 없습니다. (3)이 다루는 차는 문맥자유언어에서 정규언어를 뺀 것뿐입니다. $L - M = L \cap (\Sigma^* - M)$인데, 문맥자유언어의 여집합에 대해서는 이 항목이 아무것도 말하지 않습니다.
:::
