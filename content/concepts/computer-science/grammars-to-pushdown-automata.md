---
title: 문법에서 푸시다운 오토마톤으로
title_en: From Grammars to Pushdown Automata
aliases: [문법의 푸시다운 오토마톤, 하향식 파서, top-down parser, grammar to PDA]
kind: theorem
field: computer-science
msc: ["68Q42", "68Q45"]
level: undergrad
summary: 문맥자유문법이 있으면 상태가 하나뿐인 푸시다운 오토마톤을 바로 만들 수 있다. 스택에는 아직 만들지 않은 기호열을 두고, 맨 위가 변수이면 규칙의 오른쪽으로 바꾸고 글자이면 읽은 글자와 맞추어 지운다. 이 기계가 빈 스택으로 받아들이는 언어는 문법이 만드는 언어이다.
requires: [pushdown-automaton, context-free-grammar, splitting-a-derivation, formal-language, string-of-symbols, mathematical-induction, strong-induction]
proof: full
sources:
  - ref: afp-formal-languages
    loc: "CFG_To_PDA.thy:37–47 (pda_of_cfg, pda_eps_of_cfg, cfg_to_pda_pda), 133, 158, 187 (cfg_to_pda)"
    checked: original
    note: "기계는 출처의 cfg_to_pda_pda 와 같다. 이 항목은 유도와 계산의 걸음의 수 사이의 등식까지 진술에 적는다."
  - ref: moore-automata-languages-grammars
    loc: "Theorem 8 과 Figure 8, p.20–21"
    checked: original
    note: "모든 문맥자유언어를 비결정적 푸시다운 오토마톤이 알아본다는 정리이다. 증명의 기계도 스택의 맨 위가 글자이면 읽을 글자와 맞추어 꺼내고, 변수이면 규칙의 오른쪽으로 바꾼다. 출처는 스택이 유도 나무의 자라는 부분을 담는다는 말과 그림으로 까닭을 적고, 이 항목은 걸음의 수에 대한 등식으로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 무작위 기계와 문법의 변환, 짧은 나무의 한계, CYK 표를 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유문법, 유도 $\Rightarrow^{n}$, $L_\gamma(G)$는 [[context-free-grammar|문맥자유문법]]의 것이고, 푸시다운 오토마톤, 배치, 걸음, $N(\mathcal{P})$는 [[pushdown-automaton|푸시다운 오토마톤]]의 것이다. 단어의 길이 $|w|$는 [[formal-language|언어와 언어의 연산]]의 것이다. $G = (V, \Sigma, P, S)$가 문맥자유문법이라 하자. 상태가 $0$ 하나이고 스택 기호의 집합이 $V \cup \Sigma$, 처음 스택 기호가 $S$, 끝 상태의 집합이 $\emptyset$이며 전이가 다음 두 종류인 $\Sigma$ 위의 푸시다운 오토마톤을 $\mathcal{P}_G$라 하자.
- (펼치기) $(A, \gamma) \in P$마다 $(0, \varepsilon, A, 0, \gamma)$
- (맞추기) $a \in \Sigma$마다 $(0, a, a, 0, \varepsilon)$

1. (유도와 계산) $\gamma \in (V \cup \Sigma)^*$, $w \in \Sigma^*$, $n \ge 0$에 대하여, $G$에서 $\gamma \Rightarrow^{n} w$인 것은 정확히 $\mathcal{P}_G$에서
   $$
   (0, w, \gamma) \to^{n + |w|} (0, \varepsilon, \varepsilon)
   $$
   일 때이다. 또 $(0, w, \gamma) \to^{m} (0, \varepsilon, \varepsilon)$이면 $m \ge |w|$이다. 따라서 $(0, w, \gamma) \to^{*} (0, \varepsilon, \varepsilon)$인 것은 정확히 $w \in L_\gamma(G)$일 때이다.
2. (언어) $N(\mathcal{P}_G) = L(G)$이다.
3. (모든 문맥자유언어) $\Sigma$ 위의 문맥자유언어는 모두 상태가 하나인 푸시다운 오토마톤이 빈 스택으로 받아들인다.
:::

:::english
Context-free grammars, derivations $\Rightarrow^{n}$ and $L_\gamma(G)$ are as in "context-free grammar"; pushdown automata, configurations, steps and $N(\mathcal{P})$ are as in "pushdown automaton"; the length $|w|$ of a word is as in "languages and operations on languages". Let $G = (V, \Sigma, P, S)$ be a context-free grammar. Let $\mathcal{P}_G$ be the pushdown automaton over $\Sigma$ with the single state $0$, set of stack symbols $V \cup \Sigma$, initial stack symbol $S$, set of accepting states $\emptyset$, and transitions of the following two kinds.
- (Expanding) $(0, \varepsilon, A, 0, \gamma)$ for each $(A, \gamma) \in P$
- (Matching) $(0, a, a, 0, \varepsilon)$ for each $a \in \Sigma$

1. (Derivations and computations) For $\gamma \in (V \cup \Sigma)^*$, $w \in \Sigma^*$ and $n \ge 0$, $\gamma \Rightarrow^{n} w$ in $G$ exactly when
   $$
   (0, w, \gamma) \to^{n + |w|} (0, \varepsilon, \varepsilon)
   $$
   in $\mathcal{P}_G$. Moreover, if $(0, w, \gamma) \to^{m} (0, \varepsilon, \varepsilon)$ then $m \ge |w|$. Hence $(0, w, \gamma) \to^{*} (0, \varepsilon, \varepsilon)$ exactly when $w \in L_\gamma(G)$.
2. (Languages) $N(\mathcal{P}_G) = L(G)$.
3. (All context-free languages) Every context-free language over $\Sigma$ is accepted by empty stack by a pushdown automaton with a single state.
:::

## 직관

이 기계의 스택은 "앞으로 만들어야 할 것"의 목록입니다. 처음에는 $S$ 하나입니다. 맨 위에 변수가 있으면 규칙을 하나 골라 그 오른쪽으로 바꿉니다. 맨 위에 글자가 있으면 그 글자가 지금 읽을 글자와 같아야 하고, 같으면 둘 다 지웁니다. 목록이 비었을 때 단어도 다 읽었다면, 그 단어는 문법이 만드는 단어입니다.

이미 읽은 부분과 스택을 이어 붙이면 늘 유도 도중의 기호열이 됩니다. 기계는 언제나 가장 왼쪽의 변수를 바꾸므로 맨 왼쪽 유도를 따라가는 셈입니다. 어느 규칙을 쓸지는 기계가 알지 못하고, 비결정적으로 모든 선택을 허락합니다. 단어를 만드는 유도가 있으면 맞는 선택이 있습니다.

규칙을 한 번 쓸 때마다 펼치기가 한 걸음, 글자마다 맞추기가 한 걸음이므로 걸음의 수는 유도의 길이와 단어의 길이의 합입니다.

## 증명

:::idea
스택의 맨 위 기호를 보고 첫 걸음을 나눈다. 계산에서 유도로 갈 때는 걸음의 수에 대한 귀납법을, 유도에서 계산으로 갈 때는 유도의 길이와 기호열의 길이에 대한 귀납법을 쓴다.
:::

:::hint
$X\eta \Rightarrow^{n} w$이면 [[splitting-a-derivation|유도를 나누기]]의 (1)로 $X$의 유도와 $\eta$의 유도로 나눈 뒤, $X$의 첫 규칙을 앞으로 꺼낸다.
:::

:::proof
[[context-free-grammar|문맥자유문법]]의 번호에 "CFG", [[splitting-a-derivation|유도를 나누기]]의 번호에 "SD", [[pushdown-automaton|푸시다운 오토마톤]]의 번호에 "PDA"를 붙여 인용한다.

**(1)** 먼저 $(0, w, \gamma) \to^{m} (0, \varepsilon, \varepsilon)$이면 $m \ge |w|$이고 $\gamma \Rightarrow^{m - |w|} w$임을 $m$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $m = 0$이면 $w = \gamma = \varepsilon$이므로 분명하다. $m \ge 1$이면 걸음이 있으므로 PDA (3)에 의해 $\gamma = X\eta$이고 첫 걸음은 다음 가운데 하나이다.
- $X = A \in V$이고 $(A, \delta) \in P$이며 $(0, w, \delta\eta) \to^{m-1} (0, \varepsilon, \varepsilon)$이다. 귀납 가정에 의해 $m - 1 \ge |w|$이고 $\delta\eta \Rightarrow^{m-1-|w|} w$이다. $A\eta \Rightarrow \delta\eta$이므로 $\gamma \Rightarrow^{m-|w|} w$이다.
- $X = a \in \Sigma$이고 $w = aw_1$이며 $(0, w_1, \eta) \to^{m-1} (0, \varepsilon, \varepsilon)$이다. 귀납 가정에 의해 $m - 1 \ge |w_1| = |w| - 1$이고 $\eta \Rightarrow^{m-|w|} w_1$이다. CFG (1)(iii)에 의해 $\gamma = a\eta \Rightarrow^{m-|w|} aw_1 = w$이다.

거꾸로 $\gamma \Rightarrow^{n} w$이면 $(0, w, \gamma) \to^{n+|w|} (0, \varepsilon, \varepsilon)$임을 $n$에 대한 [[strong-induction|강한 귀납법]]으로 보이고, 같은 $n$ 안에서는 $\gamma$의 길이에 대한 귀납법을 쓴다. $\gamma = \varepsilon$이면 CFG (2)에 의해 $n = 0$이고 $w = \varepsilon$이다. $\gamma = X\eta$라 하자. SD (1)에 의해 $w = w_1w_2$, $n = n_1 + n_2$, $X \Rightarrow^{n_1} w_1$, $\eta \Rightarrow^{n_2} w_2$이다.
- $X = a \in \Sigma$이면 CFG (2)에 의해 $n_1 = 0$, $w_1 = a$, $n_2 = n$이다. $\eta$는 $\gamma$보다 짧으므로 귀납 가정에 의해 $(0, w_2, \eta) \to^{n+|w_2|} (0, \varepsilon, \varepsilon)$이다. 맞추기 한 걸음 $(0, aw_2, a\eta) \to (0, w_2, \eta)$를 앞에 붙이면 모두 $n + |w|$걸음이다.
- $X = A \in V$이면 CFG (3)에 의해 $n_1 \ge 1$이고 $\delta \Rightarrow^{n_1 - 1} w_1$인 $(A, \delta) \in P$가 있다. SD (1)에 의해 $\delta\eta \Rightarrow^{n-1} w$이고, 귀납 가정에 의해 $(0, w, \delta\eta) \to^{n-1+|w|} (0, \varepsilon, \varepsilon)$이다. 펼치기 한 걸음 $(0, w, A\eta) \to (0, w, \delta\eta)$를 앞에 붙이면 된다.

두 방향을 합치면 (1)의 첫 문장과 둘째 문장이다. $n = m - |w|$로 두면 마지막 문장도 나온다.

**(2)** (1)에서 $\gamma = S$로 둔다. 상태가 $0$뿐이므로 $w \in N(\mathcal{P}_G)$인 것은 $(0, w, S) \to^{*} (0, \varepsilon, \varepsilon)$일 때이다.

**(3)** 문맥자유언어 $L$에 $L = L(G)$인 $G$를 잡아 (2)를 쓴다.
:::

## 예시와 반례

:::example[$aabb$를 읽는 계산]
$S \to aSb \mid \varepsilon$에서 $S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aabb$는 길이 $3$인 유도입니다. 기계의 계산은
$$
\begin{aligned}
(aabb, S) &\to (aabb, aSb) \to (abb, Sb) \\
&\to (abb, aSbb) \to (bb, Sbb) \\
&\to (bb, bb) \to (b, b) \to (\varepsilon, \varepsilon)
\end{aligned}
$$
이고 $3 + 4 = 7$걸음입니다. 상태는 늘 $0$이므로 적지 않았습니다. 읽은 부분과 스택을 이어 붙이면 $S$, $aSb$, $aSb$, $aaSbb$, $aaSbb$, $aabb$, $aabb$, $aabb$로, 유도의 기호열이 차례로 나타납니다.
:::

:::example[규칙이 없는 변수]
$S \to T$만 있는 문법에서 기계는 $S$를 $T$로 바꾼 뒤 멈춥니다. $T$를 꺼내는 전이가 없기 때문입니다. $N(\mathcal{P}_G) = \emptyset = L(G)$입니다.
:::

:::counterexample[규칙을 잘못 고른 계산]
$S \to aSb \mid \varepsilon$에서 단어 $ab$를 읽을 때 첫 걸음에 $S \to \varepsilon$을 고르면 $(ab, S) \to (ab, \varepsilon)$이고 멈춥니다. 글자가 남았으므로 이 계산은 받아들이는 계산이 아닙니다. 그래도 $ab \in N(\mathcal{P}_G)$입니다. 받아들이는 계산이 하나라도 있으면 되기 때문입니다. 한편 $aab$에서는 어떻게 골라도 스택을 비우면서 단어를 다 읽을 수 없습니다.
:::

:::counterexample[끝나지 않는 계산]
$S \to SS \mid a$에서는 펼치기 $S \to SS$만 끝없이 쓸 수 있습니다. 스택이 $S$, $SS$, $SSS$로 계속 늘어납니다. 기계가 단어마다 반드시 멈추는 것은 아니므로, 이 기계를 그대로 따라가는 것만으로는 단어가 언어에 드는지 판정하는 방법이 되지 않습니다.
:::

## 확인 질문

:::check[촘스키 정규형 문법의 기계에서 길이 n 인 단어를 받아들이는 계산은 몇 걸음일까요?]
유도의 길이가 $2n - 1$이므로 $(2n - 1) + n = 3n - 1$걸음입니다. $n \ge 1$입니다.
:::

:::check[스택의 맨 위가 글자 a 인데 다음에 읽을 글자가 b 이면 기계는 어떻게 될까요?]
맨 위가 $a$일 때 쓸 수 있는 전이는 $(0, a, a, 0, \varepsilon)$뿐이고 이것은 $a$를 읽어야 하므로 걸음이 없습니다($a \ne b$). 그 계산은 거기서 멈추고 단어를 받아들이지 않습니다.
:::
