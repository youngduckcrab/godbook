---
title: 빈 스택과 끝 상태
title_en: Acceptance by Empty Stack and by Accepting States
aliases: [빈 스택으로 받아들이기, 끝 상태로 받아들이기, 바닥 기호, empty stack acceptance, final state acceptance, bottom marker]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 푸시다운 오토마톤이 단어를 받아들이는 두 방식, 곧 스택을 비우는 것과 끝 상태에 이르는 것은 언어 전체로 보면 같은 언어들을 준다. 스택의 맨 아래에 새 기호를 하나 깔아 두면 한 방식의 기계를 다른 방식의 기계로 바꿀 수 있다.
requires: [pushdown-automaton, string-of-symbols, mathematical-induction]
proof: full
sources:
  - ref: afp-formal-languages
    loc: "Stack_To_Final_PDA.thy:37–51 (final_of_stack_delta, final_of_stack_pda), 338 (final_of_stack); Final_To_Stack_PDA.thy:35–49 (stack_of_final_delta, stack_of_final_pda), 433 (final_to_stack)"
    checked: original
    note: "(1)과 (2)는 각각 final_of_stack 과 final_to_stack 이다. (1)의 기계는 출처의 것과 같다. (2)에서 출처의 기계는 끝 상태에서 새 상태로 갈 때 맨 위 기호를 그대로 두고, 여기서는 그때 기호 하나를 꺼낸다."
  - ref: moore-automata-languages-grammars
    loc: "9절, Theorem 7 의 증명, p.20"
    checked: original
    note: "빈 스택일 때만 받아들인다고 해도 된다는 것을, 글자를 읽지 않는 걸음으로 남은 기호를 꺼내면 된다는 한 문장으로 적는다. (2)의 기계가 상태 d 에서 하는 일이 그것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 무작위 기계와 문법의 변환, 짧은 나무의 한계, CYK 표를 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
푸시다운 오토마톤, 배치, 걸음, $N(\mathcal{P})$와 $L(\mathcal{P})$는 [[pushdown-automaton|푸시다운 오토마톤]]의 것이다. $\mathcal{P} = (Q, \Sigma, \Gamma, E, q_0, Z_0, F)$가 푸시다운 오토마톤이라 하자. $Q$의 원소가 아닌 서로 다른 두 상태 $q'$, $d$와, $\Gamma$의 원소가 아닌 스택 기호 $Z'$을 새로 두고 $\Gamma' = \Gamma \cup \{Z'\}$, $Q' = Q \cup \{q', d\}$라 하자. 전이의 집합 $E_1$, $E_2$를
$$
\begin{aligned}
E_1 = {}&E \cup \{(q', \varepsilon, Z', q_0, Z_0Z')\} \\
&\cup \{(q, \varepsilon, Z', d, \varepsilon) : q \in Q\}, \\
E_2 = {}&E \cup \{(q', \varepsilon, Z', q_0, Z_0Z')\} \\
&\cup \{(q, \varepsilon, Z, d, \varepsilon) : \\
&\qquad q \in F \cup \{d\},\ Z \in \Gamma'\}
\end{aligned}
$$
로 정하고
$$
\begin{aligned}
\mathcal{P}_1 &= (Q', \Sigma, \Gamma', E_1, q', Z', \{d\}), \\
\mathcal{P}_2 &= (Q', \Sigma, \Gamma', E_2, q', Z', \emptyset)
\end{aligned}
$$
로 둔다.

1. (빈 스택을 끝 상태로) $L(\mathcal{P}_1) = N(\mathcal{P})$이다.
2. (끝 상태를 빈 스택으로) $N(\mathcal{P}_2) = L(\mathcal{P})$이다.
3. (같은 언어들) $\Sigma$ 위의 언어 $K$에 대하여, $K = N(\mathcal{P})$인 푸시다운 오토마톤 $\mathcal{P}$가 있는 것은 정확히 $K = L(\mathcal{P})$인 푸시다운 오토마톤 $\mathcal{P}$가 있을 때이다.
:::

:::english
Pushdown automata, configurations, steps, $N(\mathcal{P})$ and $L(\mathcal{P})$ are as in "pushdown automaton". Let $\mathcal{P} = (Q, \Sigma, \Gamma, E, q_0, Z_0, F)$ be a pushdown automaton. Introduce two distinct new states $q'$, $d$ not in $Q$ and a new stack symbol $Z'$ not in $\Gamma$, and put $\Gamma' = \Gamma \cup \{Z'\}$, $Q' = Q \cup \{q', d\}$. Define the sets of transitions
$$
\begin{aligned}
E_1 = {}&E \cup \{(q', \varepsilon, Z', q_0, Z_0Z')\} \\
&\cup \{(q, \varepsilon, Z', d, \varepsilon) : q \in Q\}, \\
E_2 = {}&E \cup \{(q', \varepsilon, Z', q_0, Z_0Z')\} \\
&\cup \{(q, \varepsilon, Z, d, \varepsilon) : \\
&\qquad q \in F \cup \{d\},\ Z \in \Gamma'\}
\end{aligned}
$$
and put
$$
\begin{aligned}
\mathcal{P}_1 &= (Q', \Sigma, \Gamma', E_1, q', Z', \{d\}), \\
\mathcal{P}_2 &= (Q', \Sigma, \Gamma', E_2, q', Z', \emptyset).
\end{aligned}
$$

1. (From empty stack to accepting states) $L(\mathcal{P}_1) = N(\mathcal{P})$.
2. (From accepting states to empty stack) $N(\mathcal{P}_2) = L(\mathcal{P})$.
3. (The same languages) For a language $K$ over $\Sigma$, there is a pushdown automaton $\mathcal{P}$ with $K = N(\mathcal{P})$ exactly when there is a pushdown automaton $\mathcal{P}$ with $K = L(\mathcal{P})$.
:::

## 직관

스택이 비면 기계는 움직일 수 없습니다. 그래서 "스택이 비었다"는 것을 기계가 스스로 알아차리고 끝 상태로 갈 수가 없습니다. 방법은 처음에 스택 맨 아래에 표지 $Z'$을 깔아 두는 것입니다. 원래 기계의 스택이 비는 순간에 $Z'$이 맨 위로 드러나므로, 그것을 보고 끝 상태로 가면 됩니다.

반대 방향도 표지가 필요합니다. 끝 상태에 이르면 스택에 남은 것을 모두 버리는 상태 $d$로 갑니다. 그런데 원래 기계가 끝 상태가 아닌 곳에서 우연히 스택을 비울 수도 있습니다. 끝 상태로 받아들이는 기계에서는 아무 뜻이 없던 일이지만, 빈 스택으로 받아들이는 기계에서는 단어를 받아들인 것이 됩니다. 맨 아래에 $Z'$이 있으면 원래 전이로는 $Z'$을 꺼낼 수 없으므로 이런 사고가 생기지 않습니다.

## 증명

:::idea
새 기계가 원래 상태에 있는 동안 스택은 늘 $\gamma Z'$($\gamma \in \Gamma^*$) 꼴이고, 그동안의 걸음은 원래 기계의 걸음에 $Z'$을 깔아 놓은 것이다.
:::

:::hint
$E$의 전이가 꺼내고 얹는 기호는 모두 $\Gamma$의 원소이다. 스택이 $Z'$뿐일 때와 아닐 때로 나누어 쓸 수 있는 전이를 살펴라.
:::

:::proof
[[pushdown-automaton|푸시다운 오토마톤]]의 번호에 "PDA"를 붙여 인용한다.

**원래 상태에서의 걸음.** $\mathcal{P}_1$이나 $\mathcal{P}_2$의 배치 $(q, w, \gamma Z')$에서 $q \in Q$, $\gamma \in \Gamma^*$라 하자. $E$의 전이를 쓰는 걸음은 맨 위 기호가 $\Gamma$의 원소일 때, 곧 $\gamma \ne \varepsilon$일 때만 있고, 그 결과는 $(p, w_1, \gamma_1Z')$이며 $\mathcal{P}$에서 $(q, w, \gamma) \to (p, w_1, \gamma_1)$이다. 거꾸로 $\mathcal{P}$의 이런 걸음마다 새 기계의 걸음이 있다(PDA (2)를 $\eta = Z'$으로 쓴 것과 같다). 왼쪽 상태가 $q'$인 전이는 쓸 수 없으므로 남은 걸음은 $d$로 가는 것뿐이다. 새 기계에서 $d$로 간 뒤에는 $Q$의 상태로 돌아오지 않는다. 걸음의 수에 대한 [[mathematical-induction|귀납법]]으로 다음을 얻는다.

(가) 새 기계에서 $(q_0, w, Z_0Z')$으로부터 상태가 모두 $Q$의 원소인 계산으로 배치 $C$에 이르는 것은 정확히 $C = (q, w_1, \gamma Z')$이고 $(q_0, w, Z_0) \to_{\mathcal{P}}^{*} (q, w_1, \gamma)$인 $q \in Q$, $w_1$, $\gamma \in \Gamma^*$가 있을 때이다.

또 처음 배치 $(q', w, Z')$에서 할 수 있는 걸음은 $(q_0, w, Z_0Z')$으로 가는 것 하나이고, $q' \ne d$이다.

**(1)** $w \in L(\mathcal{P}_1)$이라 하자. $(q', w, Z')$에서 상태가 $d$이고 남은 단어가 $\varepsilon$인 배치에 이른다. 상태 $d$에서 쓸 수 있는 전이가 $E_1$에 없으므로 $d$로 가는 걸음이 마지막 걸음이다. 그 앞까지의 상태는 첫 배치를 빼면 $Q$의 원소이므로 (가)에 의해 마지막 걸음은 $(q, w_1, \gamma Z')$에서 일어나고, $d$로 가는 $E_1$의 전이는 $Z'$을 꺼내고 글자를 읽지 않으므로 $\gamma = \varepsilon$이고 $w_1 = \varepsilon$이다. 따라서 $(q_0, w, Z_0) \to_{\mathcal{P}}^{*} (q, \varepsilon, \varepsilon)$이고 $w \in N(\mathcal{P})$이다. 거꾸로 $(q_0, w, Z_0) \to_{\mathcal{P}}^{*} (q, \varepsilon, \varepsilon)$이면 (가)에 의해
$$
\begin{aligned}
(q', w, Z') &\to (q_0, w, Z_0Z') \\
&\to^{*} (q, \varepsilon, Z') \to (d, \varepsilon, \varepsilon)
\end{aligned}
$$
이므로 $w \in L(\mathcal{P}_1)$이다.

**(2)** $w \in N(\mathcal{P}_2)$라 하자. $(q', w, Z')$에서 스택이 $\varepsilon$이고 남은 단어도 $\varepsilon$인 배치에 이른다. 상태가 $Q$의 원소인 동안은 (가)에 의해 스택에 $Z'$이 있으므로, 도중에 $d$로 가는 걸음이 있다. 처음으로 $d$로 가는 걸음은 (가)와 $E_2$의 정의에 의해 $q \in F$인 배치 $(q, w_1, \gamma Z')$에서 일어난다. 그 뒤로는 상태가 늘 $d$이고 글자를 읽지 않으므로 $w_1 = \varepsilon$이다. 따라서 $(q_0, w, Z_0) \to_{\mathcal{P}}^{*} (q, \varepsilon, \gamma)$이고 $q \in F$이므로 $w \in L(\mathcal{P})$이다. 거꾸로 $f \in F$이고 $(q_0, w, Z_0) \to_{\mathcal{P}}^{*} (f, \varepsilon, \gamma)$이면 (가)에 의해 $(q', w, Z') \to^{*} (f, \varepsilon, \gamma Z')$이고, $\gamma Z'$의 기호를 상태 $d$로 가며 하나씩 꺼내면 $(d, \varepsilon, \varepsilon)$에 이른다. 따라서 $w \in N(\mathcal{P}_2)$이다.

**(3)** (1)과 (2)이다.
:::

## 예시와 반례

:::example[괄호열의 기계를 끝 상태로 받아들이게 바꾸기]
올바른 괄호열을 빈 스택으로 받아들이는 기계의 전이는 $(0, a, Z, 0, AZ)$, $(0, a, A, 0, AA)$, $(0, b, A, 0, \varepsilon)$, $(0, \varepsilon, Z, 0, \varepsilon)$이고 처음 스택 기호는 $Z$입니다. $\mathcal{P}_1$에는 $(q', \varepsilon, Z', 0, ZZ')$과 $(0, \varepsilon, Z', d, \varepsilon)$이 더 있습니다. $ab$를 읽으면
$$
\begin{aligned}
(q', ab, Z') &\to (0, ab, ZZ') \\
&\to (0, b, AZZ') \\
&\to (0, \varepsilon, ZZ') \\
&\to (0, \varepsilon, Z') \to (d, \varepsilon, \varepsilon)
\end{aligned}
$$
이고 끝 상태 $d$에 이릅니다.
:::

:::example[끝 상태에 이르렀지만 글자가 남았을 때]
$\mathcal{P}_2$는 상태가 $F$의 원소일 때 언제든 $d$로 갈 수 있습니다. 글자가 남았는데 $d$로 가면 스택은 비울 수 있어도 남은 글자를 읽을 수 없으므로 그 계산은 단어를 받아들이지 않습니다. 비결정적 기계이므로 이런 헛된 계산이 있어도 괜찮습니다. 다 읽은 뒤에 $d$로 가는 계산이 따로 있으면 됩니다.
:::

:::counterexample[바닥 기호 없이 끝 상태를 빈 스택으로 바꾸면]
상태가 $0$, $1$이고 전이가 $(0, a, Z, 1, \varepsilon)$ 하나이며 $F = \emptyset$인 기계를 봅시다. 끝 상태가 없으므로 $L(\mathcal{P}) = \emptyset$입니다. 바닥 기호를 깔지 않고 처음 스택 기호 $Z$에서 그대로 시작하면 $(0, a, Z) \to (1, \varepsilon, \varepsilon)$이 되어 $a$를 빈 스택으로 받아들입니다. $Z'$을 깔면 $(1, \varepsilon, Z')$에서 멈추고 스택이 비지 않습니다.
:::

:::counterexample[기계를 바꾸지 않으면 두 언어는 다를 수 있다]
(3)은 같은 기계의 $N(\mathcal{P})$와 $L(\mathcal{P})$가 같다는 말이 아닙니다. 바로 위의 기계에서 $N(\mathcal{P}) = \{a\}$이고 $L(\mathcal{P}) = \emptyset$입니다.
:::

## 확인 질문

:::check[끝 상태로 받아들이는 기계에서 스택이 비어 있는 채로 끝 상태에 이른 단어도 빈 스택의 기계로 옮겨질까요?]
옮겨집니다. 그때 $\mathcal{P}_2$의 스택에는 $Z'$만 남아 있고, $E_2$에는 $Z'$을 꺼내며 $d$로 가는 전이가 있으므로 $(f, \varepsilon, Z') \to (d, \varepsilon, \varepsilon)$입니다.
:::

:::check[빈 스택을 끝 상태로 바꾼 기계에서 상태 d 로 간 뒤에 글자를 더 읽을 수 있을까요?]
$\mathcal{P}_1$에서는 읽을 수 없습니다. 상태 $d$에서 시작하는 전이가 $E_1$에 없고, $d$로 간 순간 스택도 비어 있습니다.
:::
