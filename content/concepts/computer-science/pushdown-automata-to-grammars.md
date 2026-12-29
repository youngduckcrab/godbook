---
title: 푸시다운 오토마톤에서 문법으로
title_en: From Pushdown Automata to Grammars
aliases: [문맥자유언어와 푸시다운 오토마톤의 동치, 푸시다운 오토마톤의 문법, PDA to grammar, equivalence of pushdown automata and context-free grammars]
kind: theorem
field: computer-science
msc: ["68Q42", "68Q45"]
level: undergrad
summary: 푸시다운 오토마톤이 있으면, 스택 기호 하나를 비우는 계산의 처음 상태와 마지막 상태를 변수의 이름에 적어 문맥자유문법을 만든다. 이 문법은 기계가 빈 스택으로 받아들이는 언어를 만든다. 따라서 문맥자유언어는 정확히 푸시다운 오토마톤이 받아들이는 언어이다.
requires: [pushdown-automaton, grammars-to-pushdown-automata, empty-stack-and-accepting-states, context-free-grammar, splitting-a-derivation, formal-language, finite-set, strong-induction]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "Theorem 7, p.20"
    checked: original
    note: "비결정적 푸시다운 오토마톤이 알아보는 언어가 문맥자유임을, 스택을 처음과 같게 되돌려 놓는 계산의 처음 상태와 마지막 상태를 적은 변수와, 한 걸음을 나타내는 변수로 증명한다. 이 항목의 변수는 스택 기호 하나를 비우는 계산을 나타내므로 규칙의 꼴이 다르다."
  - ref: afp-formal-languages
    loc: "PDA_To_CFG.thy:12 (pda_nt), 28–46 (empty_rule, trans_rule, eps_rule, split_rule, start_rule, G), 186, 266, 368 (pda_to_cfg)"
    checked: original
    note: "(2)는 pda_to_cfg 와 같은 결과이다. 출처는 스택 기호열을 이름에 적은 변수를 더 두고 규칙 split_rule 로 기호를 하나씩 떼어 낸다. 이 항목은 그런 변수 없이, 가운데 상태를 모두 적은 규칙 하나로 한꺼번에 나눈다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 무작위 기계와 문법의 변환, 짧은 나무의 한계, CYK 표를 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
푸시다운 오토마톤, 배치, 걸음, $N(\mathcal{P})$와 $L(\mathcal{P})$는 [[pushdown-automaton|푸시다운 오토마톤]]의 것이고, 문맥자유문법, 생성규칙, $L_A(G)$, 문맥자유언어는 [[context-free-grammar|문맥자유문법]]의 것이다. $\mathcal{P} = (Q, \Sigma, \Gamma, E, q_0, Z_0, F)$가 푸시다운 오토마톤이라 하자.

**기계의 문법.** $(p, Z, q) \in Q \times \Gamma \times Q$마다 변수 $[p, Z, q]$를, 그리고 시작 변수 $S$를 새로 둔다. 곧 이들은 서로 다르고 $\Sigma$의 원소가 아니다. 이 변수들과 다음 규칙 전체로 된 $\Sigma$ 위의 문법을 $G_{\mathcal{P}}$라 하자.
- (시작) $q \in Q$마다 $S \to [q_0, Z_0, q]$.
- (전이) $(p, c, Z, p_1, Z_1 \cdots Z_k) \in E$($k \ge 0$, $Z_i \in \Gamma$)와, $r_0 = p_1$인 상태의 열 $r_0, r_1, \dots, r_k$마다
  $$
  \begin{aligned}
  [p, Z, r_k] \to c\,&[r_0, Z_1, r_1] [r_1, Z_2, r_2] \\
  &\cdots [r_{k-1}, Z_k, r_k].
  \end{aligned}
  $$
  $c$는 $\varepsilon$이거나 글자 하나이다. $k = 0$이면 이 규칙은 $[p, Z, p_1] \to c$이다.

1. (변수가 만드는 언어) 모든 $p, q \in Q$와 $Z \in \Gamma$에서
   $$
   \begin{aligned}
   &L_{[p, Z, q]}(G_{\mathcal{P}}) \\
   &\quad = \{w \in \Sigma^* : \\
   &\qquad (p, w, Z) \to_{\mathcal{P}}^{*} (q, \varepsilon, \varepsilon)\}
   \end{aligned}
   $$
   이다.
2. (언어) $L(G_{\mathcal{P}}) = N(\mathcal{P})$이다.
3. (문맥자유언어와 푸시다운 오토마톤) $\Sigma$ 위의 언어 $K$에 대하여 다음 넷은 서로 같다.
   - (i) $K$는 문맥자유언어이다.
   - (ii) $K = N(\mathcal{P})$인 푸시다운 오토마톤 $\mathcal{P}$가 있다.
   - (iii) $K = L(\mathcal{P})$인 푸시다운 오토마톤 $\mathcal{P}$가 있다.
   - (iv) $K = N(\mathcal{P})$이고 상태가 하나인 푸시다운 오토마톤 $\mathcal{P}$가 있다.
:::

:::english
Pushdown automata, configurations, steps, $N(\mathcal{P})$ and $L(\mathcal{P})$ are as in "pushdown automaton"; context-free grammars, production rules, $L_A(G)$ and context-free languages are as in "context-free grammar". Let $\mathcal{P} = (Q, \Sigma, \Gamma, E, q_0, Z_0, F)$ be a pushdown automaton.

**The grammar of the machine.** Introduce a new variable $[p, Z, q]$ for each $(p, Z, q) \in Q \times \Gamma \times Q$ and a new start variable $S$; that is, these are pairwise distinct and not elements of $\Sigma$. Let $G_{\mathcal{P}}$ be the grammar over $\Sigma$ with these variables and all of the following rules.
- (Start) $S \to [q_0, Z_0, q]$ for each $q \in Q$.
- (Transitions) For each $(p, c, Z, p_1, Z_1 \cdots Z_k) \in E$ ($k \ge 0$, $Z_i \in \Gamma$) and each sequence of states $r_0, r_1, \dots, r_k$ with $r_0 = p_1$,
  $$
  \begin{aligned}
  [p, Z, r_k] \to c\,&[r_0, Z_1, r_1] [r_1, Z_2, r_2] \\
  &\cdots [r_{k-1}, Z_k, r_k].
  \end{aligned}
  $$
  Here $c$ is $\varepsilon$ or a single letter. If $k = 0$ this rule is $[p, Z, p_1] \to c$.

1. (Language of a variable) For all $p, q \in Q$ and $Z \in \Gamma$,
   $$
   \begin{aligned}
   &L_{[p, Z, q]}(G_{\mathcal{P}}) \\
   &\quad = \{w \in \Sigma^* : \\
   &\qquad (p, w, Z) \to_{\mathcal{P}}^{*} (q, \varepsilon, \varepsilon)\}.
   \end{aligned}
   $$
2. (Languages) $L(G_{\mathcal{P}}) = N(\mathcal{P})$.
3. (Context-free languages and pushdown automata) For a language $K$ over $\Sigma$ the following four are equivalent.
   - (i) $K$ is context-free.
   - (ii) There is a pushdown automaton $\mathcal{P}$ with $K = N(\mathcal{P})$.
   - (iii) There is a pushdown automaton $\mathcal{P}$ with $K = L(\mathcal{P})$.
   - (iv) There is a pushdown automaton $\mathcal{P}$ with a single state and $K = N(\mathcal{P})$.
:::

## 직관

상태가 하나뿐인 기계라면 문법으로 바꾸기가 쉽습니다. 스택 기호를 변수로 보고, 전이 "$a$를 읽고 $Z$를 꺼내 $Z_1Z_2$를 얹는다"를 규칙 $Z \to aZ_1Z_2$로 읽으면 됩니다. 상태가 여럿이면 이것만으로는 모자랍니다. $Z_1$을 비우고 났을 때의 상태에 따라 $Z_2$에서 할 수 있는 일이 달라지기 때문입니다.

그래서 변수의 이름에 상태 둘을 적습니다. $[p, Z, q]$는 "상태 $p$에서 시작해 $Z$ 하나를 비우고 나면 상태가 $q$인 계산이 읽는 단어"를 만듭니다. 전이가 $Z_1Z_2$를 얹으면 $Z_1$을 비운 뒤의 상태 $r_1$과 $Z_2$를 비운 뒤의 상태 $r_2$를 추측해 $[p, Z, r_2] \to a[p_1, Z_1, r_1][r_1, Z_2, r_2]$로 적습니다. 이웃한 변수가 같은 상태 $r_1$을 나누어 가지므로 앞의 계산이 끝난 곳에서 뒤의 계산이 시작합니다. 정규언어와의 교집합을 만들 때 쓴 방법과 같습니다.

## 증명

:::idea
푸시다운 오토마톤의 (5)는 스택 $Z_1 \cdots Z_k$를 비우는 계산이 기호마다의 계산으로 나뉘고 가운데 상태가 이어진다는 것이다. 전이의 규칙은 첫 걸음과 이 나누기를 합친 것이다.
:::

:::hint
$\subseteq$는 규칙마다 확인하고, $\supseteq$는 계산의 걸음의 수에 대한 귀납법으로 보인다.
:::

:::proof
[[context-free-grammar|문맥자유문법]]의 번호에 "CFG", [[splitting-a-derivation|유도를 나누기]]의 번호에 "SD", [[pushdown-automaton|푸시다운 오토마톤]]의 번호에 "PDA"를 붙여 인용한다. $Q$, $\Gamma$, $E$가 [[finite-set|유한집합]]이므로 변수와 규칙은 유한 개이다.

(1)의 오른쪽 집합을 $J_{[p, Z, q]}$로 쓴다.

**(1)** $\subseteq$: $K_{[p, Z, q]} = J_{[p, Z, q]}$, $K_S = N(\mathcal{P})$로 두고 SD (4)를 쓴다. 시작 규칙에서 $J_{[q_0, Z_0, q]} \subseteq N(\mathcal{P})$는 $N(\mathcal{P})$의 정의이다. 전이의 규칙에서 $w_i \in J_{[r_{i-1}, Z_i, r_i]}$($1 \le i \le k$)라 하자. PDA (5)에 의해 $(r_0, w_1 \cdots w_k, Z_1 \cdots Z_k) \to^{*} (r_k, \varepsilon, \varepsilon)$이고, 전이 $(p, c, Z, p_1, Z_1 \cdots Z_k)$와 $r_0 = p_1$에 의해
$$
\begin{aligned}
&(p, cw_1 \cdots w_k, Z) \\
&\quad \to (r_0, w_1 \cdots w_k, Z_1 \cdots Z_k) \\
&\quad \to^{*} (r_k, \varepsilon, \varepsilon)
\end{aligned}
$$
이다. 따라서 $cw_1 \cdots w_k \in J_{[p, Z, r_k]}$이다. $k = 0$이면 $(p, c, Z) \to (p_1, \varepsilon, \varepsilon)$이다.

$\supseteq$: 모든 $p$, $Z$, $q$, $w$에서 $(p, w, Z) \to^{n} (q, \varepsilon, \varepsilon)$이면 $w \in L_{[p, Z, q]}(G_{\mathcal{P}})$임을 $n$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. PDA (3)을 $\eta = \varepsilon$으로 쓰면 $n \ge 1$이고, $w = cw'$이며 $(p_1, w', Z_1 \cdots Z_k) \to^{n-1} (q, \varepsilon, \varepsilon)$인 전이 $(p, c, Z, p_1, Z_1 \cdots Z_k) \in E$가 있다. PDA (5)에 의해 $r_0 = p_1$, $r_k = q$인 상태의 열과 $w' = w_1 \cdots w_k$, $n - 1 = n_1 + \dots + n_k$가 있어 $(r_{i-1}, w_i, Z_i) \to^{n_i} (r_i, \varepsilon, \varepsilon)$이다. $n_i \le n - 1 < n$이므로 귀납 가정에 의해 $w_i \in L_{[r_{i-1}, Z_i, r_i]}(G_{\mathcal{P}})$이다. 이 전이와 상태열이 주는 규칙의 왼쪽은 $[p, Z, r_k] = [p, Z, q]$이므로, SD (3)과 CFG (3)에 의해 $w = cw_1 \cdots w_k \in L_{[p, Z, q]}(G_{\mathcal{P}})$이다.

**(2)** 왼쪽이 $S$인 규칙은 시작 규칙뿐이므로 CFG (3)과 (1)에 의해 $L(G_{\mathcal{P}})$는 $J_{[q_0, Z_0, q]}$($q \in Q$)의 합집합이고, 이것은 $N(\mathcal{P})$이다.

**(3)** (i)이면 [[grammars-to-pushdown-automata|문법에서 푸시다운 오토마톤으로]]의 (3)에 의해 (iv)이고, (iv)이면 (ii)이며, (ii)이면 위의 (2)에 의해 (i)이다. (ii)와 (iii)이 같은 것은 [[empty-stack-and-accepting-states|빈 스택과 끝 상태]]의 (3)이다.
:::

## 예시와 반례

:::example[$a^n b^n$의 기계에서 얻는 문법]
상태가 $0$, $1$이고 처음 상태가 $0$, 처음 스택 기호가 $Z$이며 전이가
$$
\begin{gathered}
(0, a, Z, 0, AZ), \quad (0, a, A, 0, AA), \\
(0, b, A, 1, \varepsilon), \quad (1, b, A, 1, \varepsilon), \\
(0, \varepsilon, Z, 1, \varepsilon), \quad (1, \varepsilon, Z, 1, \varepsilon)
\end{gathered}
$$
인 기계는 $\{a^nb^n : n \ge 0\}$을 빈 스택으로 받아들입니다. 앞의 두 전이는 가운데 상태와 마지막 상태를 고르는 방법이 넷씩이므로 규칙을 넷씩 주고, 나머지 넷은 하나씩 줍니다. 시작 규칙 둘을 더하면 모두 $14$개입니다. 그 가운데 단어를 만드는 데 쓰이는 것은
$$
\begin{aligned}
S &\to [0, Z, 1], \\
[0, Z, 1] &\to a[0, A, 1][1, Z, 1] \mid \varepsilon, \\
[0, A, 1] &\to a[0, A, 1][1, A, 1] \mid b, \\
[1, A, 1] &\to b, \qquad [1, Z, 1] \to \varepsilon
\end{aligned}
$$
입니다. $aabb$는 $S$에서 $a[0, A, 1][1, Z, 1]$, $aa[0, A, 1][1, A, 1][1, Z, 1]$을 거쳐 만들어집니다.
:::

:::example[상태가 하나인 기계]
상태가 $0$ 하나이면 $[0, Z, 0]$을 그냥 $Z$로 써도 됩니다. 올바른 괄호열의 기계의 전이 $(0, a, Z, 0, AZ)$, $(0, a, A, 0, AA)$, $(0, b, A, 0, \varepsilon)$, $(0, \varepsilon, Z, 0, \varepsilon)$에서 $Z \to aAZ \mid \varepsilon$, $A \to aAA \mid b$를 얻습니다. $A$는 닫는 괄호가 하나 더 많아지는 순간까지의 단어를 만듭니다.
:::

:::counterexample[상태를 적지 않고 규칙을 읽으면]
첫 예의 기계에서 상태를 지우고 $Z \to aAZ \mid \varepsilon$, $A \to aAA \mid b$로 읽으면 $Z \Rightarrow aAZ \Rightarrow abZ \Rightarrow abaAZ \Rightarrow ababZ \Rightarrow abab$가 됩니다. 그런데 기계는 $b$를 읽은 뒤 상태 $1$에 있고 거기서는 $a$를 읽을 수 없으므로 $abab$를 받아들이지 않습니다.
:::

:::counterexample[이웃한 변수의 상태를 따로 고르면]
규칙에서 $[r_0, Z_1, r_1]$ 다음에 $[r_1, Z_2, r_2]$가 아니라 아무 상태 $s$로 $[s, Z_2, r_2]$를 허락하면, 앞의 계산이 상태 $1$에서 끝났는데 뒤의 계산을 상태 $0$에서 시작하게 됩니다. 첫 예에서 $[0, Z, 1] \to a[0, A, 1][0, Z, 1]$이 생기고 역시 $abab$가 만들어집니다. 가운데 상태가 같다는 조건이 두 계산을 잇습니다.
:::

## 확인 질문

:::check[상태가 n 개이고 스택 기호가 g 개인 기계의 문법에는 변수가 몇 개 있을까요?]
$[p, Z, q]$가 $n \cdot g \cdot n$개이고 $S$가 하나이므로 $gn^2 + 1$개입니다.
:::

:::check[상태가 여럿인 푸시다운 오토마톤을 상태가 하나인 것으로 바꿀 수 있을까요?]
빈 스택으로 받아들이는 언어만 같으면 된다면 그렇습니다. 기계를 문법 $G_{\mathcal{P}}$로 바꾸고, 그 문법에서 다시 기계를 만들면 상태가 하나입니다. 상태가 하던 일은 스택 기호의 이름 $[p, Z, q]$로 옮겨 갔습니다. (3)의 (ii)와 (iv)가 같다는 것이 이 뜻입니다.
:::
