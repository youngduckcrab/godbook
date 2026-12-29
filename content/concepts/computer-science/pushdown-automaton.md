---
title: 푸시다운 오토마톤
title_en: Pushdown Automaton
aliases: [PDA, 비결정적 푸시다운 오토마톤, 내리누름 오토마톤, 스택, nondeterministic pushdown automaton, stack automaton]
kind: definition
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 유한 오토마톤에 스택을 더한 기계이다. 한 걸음에 스택의 맨 위 기호 하나를 꺼내고 기호열을 얹으며, 글자를 하나 읽거나 읽지 않는다. 받아들이는 언어를 빈 스택과 끝 상태 두 가지로 정하고, 스택을 둘로 나누면 계산도 둘로 나뉨을 보인다.
requires: [formal-language, string-of-symbols, finite-set, cartesian-product, mathematical-induction, balanced-words-and-equal-counts]
sources:
  - ref: afp-formal-languages
    loc: "Pushdown_Automata.thy:17–69 (pda, step, stepn, accept_stack, accept_final), 251 (stepn_word_app), 310 (stepn_stack_app), 390 (split_stack)"
    checked: original
    note: "정의와 두 가지 언어는 출처와 같은 뜻이다. 출처는 글자를 읽는 전이와 읽지 않는 전이를 두 함수로 나누어 적고, 여기서는 하나의 유한집합으로 적는다. (2)는 stepn_word_app 의 한 방향과 stepn_stack_app 을 합친 것이고, (4)의 나누기는 split_stack 이다."
  - ref: moore-automata-languages-grammars
    loc: "§8, p.16–17 (정의, 그림 6); 9절, Theorem 8 의 증명, p.20"
    checked: original
    note: "출처의 기계는 빈 스택에서 시작하고, 한 걸음에 기호 하나를 얹거나 꺼내거나 스택을 그대로 둔다. 받아들이는 조건은 상태와 스택의 맨 위(비어 있다는 것 포함)로 정한다. 이 항목은 스택에 기호 하나를 두고 시작하고, 한 걸음에 맨 위 기호를 기호열로 바꾼다. Theorem 8 의 증명은 글자를 읽지 않는 걸음과, 한 걸음에 맨 위 기호를 꺼내고 기호열을 얹는 것을 허락하는데, 그것이 이 항목의 걸음이다. 예시 '올바른 괄호열을 받아들이는 기계'는 상태 하나로 괄호의 언어를 알아보는 p.17 의 기계와 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 무작위 기계와 문법의 변환, 짧은 나무의 한계, CYK 표를 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
알파벳, 글자, 단어는 [[formal-language|언어와 언어의 연산]]의 것이고, 기호열과 이어 붙이기는 [[string-of-symbols|기호열]]의 것이다.

**푸시다운 오토마톤.** 알파벳 $\Sigma$ 위의 **푸시다운 오토마톤**(pushdown automaton)은 다음 일곱 가지의 묶음 $\mathcal{P} = (Q, \Sigma, \Gamma, E, q_0, Z_0, F)$이다.
- $Q$는 [[finite-set|유한집합]]이고 그 원소를 **상태**라 한다. $q_0 \in Q$는 **처음 상태**이고 $F \subseteq Q$의 원소는 **끝 상태**이다.
- $\Gamma$는 유한집합이고 그 원소를 **스택 기호**(stack symbol)라 한다. $Z_0 \in \Gamma$는 **처음 스택 기호**이다. $\Sigma$와 $\Gamma$에 같은 원소가 있어도 된다.
- $E$는 $Q \times (\{\varepsilon\} \cup \{\langle a \rangle : a \in \Sigma\}) \times \Gamma \times Q \times \Gamma^*$의 유한 부분집합이고 그 원소 $(q, c, Z, p, \alpha)$를 **전이**라 한다.

**배치와 걸음.** $Q \times \Sigma^* \times \Gamma^*$의 원소 $(q, w, \gamma)$를 $\mathcal{P}$의 **배치**(configuration)라 한다. $w$는 아직 읽지 않은 단어이고, $\gamma$는 **스택**이며 $\gamma$의 첫 기호가 맨 위이다. 배치에서 배치로의 한 걸음
$$
(q, cw, Z\eta) \to_{\mathcal{P}} (p, w, \alpha\eta)
$$
가 $(q, c, Z, p, \alpha) \in E$, $w \in \Sigma^*$, $\eta \in \Gamma^*$일 때, 그리고 그때만 있다. $c = \varepsilon$이면 글자를 읽지 않고, $\alpha = \varepsilon$이면 맨 위 기호를 꺼내기만 한다. $n \ge 0$일 때 $C \to_{\mathcal{P}}^{n} D$는 $C_0 = C$, $C_n = D$이고 $1 \le j \le n$인 모든 $j$에서 $C_{j-1} \to_{\mathcal{P}} C_j$인 배치의 열 $C_0, \dots, C_n$이 있다는 것이고, 어떤 $n \ge 0$에서 그러하면 $C \to_{\mathcal{P}}^{*} D$로 쓴다. $\mathcal{P}$가 분명하면 생략한다.

**언어.** 다음 두 언어를 정한다.
$$
\begin{aligned}
N(\mathcal{P}) = \{&w \in \Sigma^* : \\
&(q_0, w, Z_0) \to^{*} (p, \varepsilon, \varepsilon) \\
&\text{인 } p \in Q \text{가 있다}\}, \\
L(\mathcal{P}) = \{&w \in \Sigma^* : \\
&(q_0, w, Z_0) \to^{*} (f, \varepsilon, \gamma) \\
&\text{인 } f \in F \text{와 } \gamma \in \Gamma^* \text{가 있다}\}
\end{aligned}
$$
$N(\mathcal{P})$를 $\mathcal{P}$가 **빈 스택으로 받아들이는 언어**, $L(\mathcal{P})$를 **끝 상태로 받아들이는 언어**라 한다.

다음이 성립한다. 아래에서 $q, p, r \in Q$, $w, w', v \in \Sigma^*$, $\gamma, \gamma', \eta \in \Gamma^*$이고 $m, n \ge 0$이다.

1. (잇기) $C$, $D$가 배치일 때, $C \to^{0} D$인 것은 정확히 $C = D$일 때이고, $C \to^{m+n} D$인 것은 정확히 $C \to^{m} C'$이고 $C' \to^{n} D$인 배치 $C'$이 있을 때이다.
2. (뒤에 덧붙이기) $(q, w, \gamma) \to^{n} (p, w', \gamma')$이면 $(q, wv, \gamma\eta) \to^{n} (p, w'v, \gamma'\eta)$이다.
3. (첫 걸음) 스택이 $\varepsilon$인 배치에서는 걸음이 없다. $Z \in \Gamma$일 때 $(q, w, Z\eta) \to^{n} (p, \varepsilon, \varepsilon)$인 것은 정확히 $n \ge 1$이고 $w = cw_1$, $(p_1, w_1, \alpha\eta) \to^{n-1} (p, \varepsilon, \varepsilon)$인 전이 $(q, c, Z, p_1, \alpha) \in E$와 $w_1 \in \Sigma^*$가 있을 때이다.
4. (스택을 나누기) $(q, w, \gamma\eta) \to^{n} (p, \varepsilon, \varepsilon)$인 것은 정확히 다음을 만족하는 $u, v \in \Sigma^*$, $r \in Q$와 정수 $n_1, n_2 \ge 0$이 있을 때이다.
   $$
   \begin{gathered}
   w = uv, \qquad n = n_1 + n_2, \\
   (q, u, \gamma) \to^{n_1} (r, \varepsilon, \varepsilon), \\
   (r, v, \eta) \to^{n_2} (p, \varepsilon, \varepsilon)
   \end{gathered}
   $$
5. (기호마다 나누기) $k \ge 0$이고 $Z_1, \dots, Z_k \in \Gamma$라 하자. $(q, w, Z_1 \cdots Z_k) \to^{n} (p, \varepsilon, \varepsilon)$인 것은 정확히 $r_0 = q$, $r_k = p$인 상태의 열 $r_0, \dots, r_k$와 $w = w_1 \cdots w_k$인 단어, $n = n_1 + \dots + n_k$인 정수 $n_i \ge 0$이 있어 $1 \le i \le k$인 모든 $i$에서 $(r_{i-1}, w_i, Z_i) \to^{n_i} (r_i, \varepsilon, \varepsilon)$일 때이다. $k = 0$이면 이 조건은 $q = p$, $w = \varepsilon$, $n = 0$이라는 것이다.
:::

:::english
Alphabets, letters and words are as in "languages and operations on languages"; strings and their concatenation are as in "strings of symbols".

**Pushdown automata.** A **pushdown automaton** over an alphabet $\Sigma$ is a tuple $\mathcal{P} = (Q, \Sigma, \Gamma, E, q_0, Z_0, F)$ of the following seven items.
- $Q$ is a finite set whose elements are called **states**; $q_0 \in Q$ is the **initial state** and the elements of $F \subseteq Q$ are the **accepting states**.
- $\Gamma$ is a finite set whose elements are called **stack symbols**; $Z_0 \in \Gamma$ is the **initial stack symbol**. $\Sigma$ and $\Gamma$ may have elements in common.
- $E$ is a finite subset of $Q \times (\{\varepsilon\} \cup \{\langle a \rangle : a \in \Sigma\}) \times \Gamma \times Q \times \Gamma^*$; its elements $(q, c, Z, p, \alpha)$ are called **transitions**.

**Configurations and steps.** An element $(q, w, \gamma)$ of $Q \times \Sigma^* \times \Gamma^*$ is called a **configuration** of $\mathcal{P}$. Here $w$ is the word not yet read and $\gamma$ is the **stack**, whose top is the first symbol of $\gamma$. There is a step
$$
(q, cw, Z\eta) \to_{\mathcal{P}} (p, w, \alpha\eta)
$$
whenever $(q, c, Z, p, \alpha) \in E$, $w \in \Sigma^*$, $\eta \in \Gamma^*$, and only then. If $c = \varepsilon$ no letter is read, and if $\alpha = \varepsilon$ the top symbol is just removed. For $n \ge 0$, $C \to_{\mathcal{P}}^{n} D$ means that there is a sequence of configurations $C_0, \dots, C_n$ with $C_0 = C$, $C_n = D$ and $C_{j-1} \to_{\mathcal{P}} C_j$ for all $1 \le j \le n$; if this holds for some $n \ge 0$ we write $C \to_{\mathcal{P}}^{*} D$. We omit $\mathcal{P}$ when it is clear.

**Languages.** Define the two languages
$$
\begin{aligned}
N(\mathcal{P}) = \{&w \in \Sigma^* : \\
&(q_0, w, Z_0) \to^{*} (p, \varepsilon, \varepsilon) \\
&\text{for some } p \in Q\}, \\
L(\mathcal{P}) = \{&w \in \Sigma^* : \\
&(q_0, w, Z_0) \to^{*} (f, \varepsilon, \gamma) \\
&\text{for some } f \in F \text{ and } \gamma \in \Gamma^*\}.
\end{aligned}
$$
$N(\mathcal{P})$ is the language **accepted by empty stack** and $L(\mathcal{P})$ the language **accepted by accepting states**.

The following hold. Below, $q, p, r \in Q$, $w, w', v \in \Sigma^*$, $\gamma, \gamma', \eta \in \Gamma^*$ and $m, n \ge 0$.

1. (Joining) For configurations $C$, $D$: $C \to^{0} D$ exactly when $C = D$, and $C \to^{m+n} D$ exactly when there is a configuration $C'$ with $C \to^{m} C'$ and $C' \to^{n} D$.
2. (Appending) If $(q, w, \gamma) \to^{n} (p, w', \gamma')$, then $(q, wv, \gamma\eta) \to^{n} (p, w'v, \gamma'\eta)$.
3. (First step) There is no step from a configuration with stack $\varepsilon$. For $Z \in \Gamma$, $(q, w, Z\eta) \to^{n} (p, \varepsilon, \varepsilon)$ exactly when $n \ge 1$ and there are a transition $(q, c, Z, p_1, \alpha) \in E$ and $w_1 \in \Sigma^*$ with $w = cw_1$ and $(p_1, w_1, \alpha\eta) \to^{n-1} (p, \varepsilon, \varepsilon)$.
4. (Splitting the stack) $(q, w, \gamma\eta) \to^{n} (p, \varepsilon, \varepsilon)$ exactly when there are $u, v \in \Sigma^*$, $r \in Q$ and integers $n_1, n_2 \ge 0$ with
   $$
   \begin{gathered}
   w = uv, \qquad n = n_1 + n_2, \\
   (q, u, \gamma) \to^{n_1} (r, \varepsilon, \varepsilon), \\
   (r, v, \eta) \to^{n_2} (p, \varepsilon, \varepsilon).
   \end{gathered}
   $$
5. (Splitting symbol by symbol) Let $k \ge 0$ and $Z_1, \dots, Z_k \in \Gamma$. Then $(q, w, Z_1 \cdots Z_k) \to^{n} (p, \varepsilon, \varepsilon)$ exactly when there are a sequence of states $r_0, \dots, r_k$ with $r_0 = q$, $r_k = p$, words with $w = w_1 \cdots w_k$ and integers $n_i \ge 0$ with $n = n_1 + \dots + n_k$ such that $(r_{i-1}, w_i, Z_i) \to^{n_i} (r_i, \varepsilon, \varepsilon)$ for all $1 \le i \le k$. If $k = 0$ this condition says $q = p$, $w = \varepsilon$, $n = 0$.
:::

## 직관

유한 오토마톤은 상태만 기억합니다. 열린 괄호가 몇 개인지는 얼마든지 커질 수 있으므로 상태로는 다 적을 수 없습니다. 그래서 접시를 쌓듯 기호를 쌓아 두는 곳을 하나 줍니다. 이것이 스택입니다. 맨 위에만 얹을 수 있고 맨 위에서만 꺼낼 수 있습니다. 여는 괄호를 읽으면 하나 얹고, 닫는 괄호를 읽으면 하나 꺼냅니다. 다 읽었을 때 스택이 비어 있으면 괄호가 맞습니다.

한 걸음은 늘 맨 위의 기호를 꺼내면서 시작합니다. 그대로 두고 싶으면 같은 기호를 다시 얹으면 됩니다. 스택이 비면 꺼낼 것이 없으므로 기계는 멈춥니다. 갈 수 있는 걸음이 여럿일 수 있고, 그 가운데 끝까지 가는 길이 하나라도 있으면 단어를 받아들입니다. 유한 오토마톤의 비결정성과 같은 뜻입니다.

(4)는 이 기계를 이해하는 열쇠입니다. 스택에 $\gamma$가 위, $\eta$가 아래에 있다고 합시다. $\eta$의 첫 기호가 맨 위로 나오기 전까지 기계는 $\eta$가 있는지조차 알 수 없습니다. 그러니 그때까지의 계산은 $\gamma$만 있을 때와 같고, 그 뒤의 계산은 $\eta$만 있을 때와 같습니다. 문법에서 이어 붙인 기호열의 유도가 조각마다 따로 일어나던 것과 닮았습니다.

## 성질의 증명

:::proof
**(1)** 배치의 열을 이어 붙이거나 $m$번째 배치에서 자른다.

**(2)** 한 걸음에서 $w = cw_1$, $\gamma = Z\gamma_1$이고 $w' = w_1$, $\gamma' = \alpha\gamma_1$이면 $wv = c(w_1v)$, $\gamma\eta = Z(\gamma_1\eta)$이므로 같은 전이로 $(q, wv, \gamma\eta) \to (p, w'v, \gamma'\eta)$이다. $n$에 대한 [[mathematical-induction|귀납법]]으로 $n$걸음에서도 성립한다.

**(3)** 걸음의 왼쪽 배치의 스택은 $Z\eta$ 꼴이므로 $\varepsilon$이 아니다. 스택이 $Z\eta$인 배치는 $(p, \varepsilon, \varepsilon)$과 다르므로 $n \ge 1$이고, (1)에 의해 첫 걸음과 나머지로 나누면 된다. 기호열의 첫 기호와 나머지는 하나로 정해지므로 첫 걸음에서 꺼내는 기호는 $Z$이고 남는 것은 $\eta$이다.

**(4)** 조각이 있으면 (2)와 (1)에 의해 $(q, uv, \gamma\eta) \to^{n_1} (r, v, \eta) \to^{n_2} (p, \varepsilon, \varepsilon)$이다.

거꾸로의 방향을 $n$에 대한 귀납법으로, 모든 $q$, $w$, $\gamma$에서 한꺼번에 보인다. $\gamma = \varepsilon$이면 $n$이 무엇이든 $u = \varepsilon$, $v = w$, $r = q$, $n_1 = 0$, $n_2 = n$으로 둔다. $n = 0$이면 $\gamma\eta = \varepsilon$이므로 이 경우이다. $n \ge 1$이고 $\gamma = Z\gamma_1$이라 하자. (3)에 의해 $w = cw_1$이고 $(p_1, w_1, \alpha\gamma_1\eta) \to^{n-1} (p, \varepsilon, \varepsilon)$인 전이 $(q, c, Z, p_1, \alpha)$가 있다. $\alpha\gamma_1$을 위쪽 조각으로 하여 귀납 가정을 쓰면 $w_1 = u_1v$, $n - 1 = m_1 + n_2$이고
$$
\begin{gathered}
(p_1, u_1, \alpha\gamma_1) \to^{m_1} (r, \varepsilon, \varepsilon), \\
(r, v, \eta) \to^{n_2} (p, \varepsilon, \varepsilon)
\end{gathered}
$$
이다. $u = cu_1$, $n_1 = m_1 + 1$로 두면 $w = uv$이고, 같은 전이로 $(q, u, Z\gamma_1) \to (p_1, u_1, \alpha\gamma_1)$이므로 $(q, u, \gamma) \to^{n_1} (r, \varepsilon, \varepsilon)$이다.

**(5)** $k$에 대한 귀납법으로 보인다. $k = 0$이면 (3)에 의해 스택이 $\varepsilon$인 배치에서 걸음이 없으므로 $n = 0$이고 $q = p$, $w = \varepsilon$이다. $k$에서 성립하면 $\gamma = Z_1 \cdots Z_k$, $\eta = Z_{k+1}$로 (4)를 쓰고 $\gamma$에 귀납 가정을 쓴다.
:::

## 예시와 반례

:::example[$a^n b^n$을 받아들이는 기계]
상태가 $0$, $1$이고 처음 상태가 $0$, 스택 기호가 $Z$, $A$이고 처음 스택 기호가 $Z$인 기계를 다음 전이로 정합니다. 표의 칸은 다음 상태와 얹는 기호열입니다.

| 상태 | 읽는 것 | 꺼내는 기호 | 다음 상태, 얹는 것 |
|---|---|---|---|
| $0$ | $a$ | $Z$ | $0$, $AZ$ |
| $0$ | $a$ | $A$ | $0$, $AA$ |
| $0$ | $b$ | $A$ | $1$, $\varepsilon$ |
| $1$ | $b$ | $A$ | $1$, $\varepsilon$ |
| $0$ | $\varepsilon$ | $Z$ | $1$, $\varepsilon$ |
| $1$ | $\varepsilon$ | $Z$ | $1$, $\varepsilon$ |

상태 $0$에서 $a$를 읽을 때마다 $A$를 하나 얹고, $b$를 읽기 시작하면 상태 $1$로 가서 하나씩 꺼냅니다. $aabb$를 읽는 계산은
$$
\begin{aligned}
(0, aabb, Z) &\to (0, abb, AZ) \\
&\to (0, bb, AAZ) \\
&\to (1, b, AZ) \\
&\to (1, \varepsilon, Z) \to (1, \varepsilon, \varepsilon)
\end{aligned}
$$
입니다. 상태 $1$에서는 $a$를 읽을 수 없고, $Z$는 맨 아래에 하나만 있으므로 스택이 비려면 $A$를 모두 꺼내야 합니다. 그래서 $N(\mathcal{P}) = \{a^nb^n : n \ge 0\}$입니다.
:::

:::example[올바른 괄호열을 받아들이는 기계]
상태 하나 $0$과 스택 기호 $Z$, $A$로 충분합니다. 전이는
$$
\begin{gathered}
(0, a, Z, 0, AZ), \quad (0, a, A, 0, AA), \\
(0, b, A, 0, \varepsilon), \quad (0, \varepsilon, Z, 0, \varepsilon)
\end{gathered}
$$
의 넷입니다. $u$를 읽은 뒤 스택은 $a$의 개수에서 $b$의 개수를 뺀 만큼의 $A$ 아래에 $Z$가 있는 것입니다. 맨 위가 $Z$일 때는 $b$를 읽을 수 없으므로 이 차가 음수가 되는 일이 없고, 스택을 비우려면 끝에서 차가 $0$이어야 합니다. $N(\mathcal{P})$는 [[balanced-words-and-equal-counts|올바른 괄호열]] 전체입니다. 괄호의 깊이를 스택의 높이가 기억합니다.
:::

:::counterexample[단어를 다 읽기 전에 스택이 비면]
첫 예의 기계에 $abb$를 넣으면 $(0, abb, Z) \to (0, bb, AZ) \to (1, b, Z) \to (1, b, \varepsilon)$이 되고, 스택이 비어 더 갈 수 없습니다. 스택은 비었지만 글자 $b$가 남았으므로 $abb$는 $N(\mathcal{P})$의 원소가 아닙니다. 빈 스택으로 받아들이려면 단어를 다 읽는 것과 스택이 비는 것이 모두 필요합니다.
:::

:::counterexample[같은 기계의 두 언어가 다른 예]
괄호열의 기계에서 $F = \{0\}$으로 둡시다. 끝 상태로 받아들일 때는 스택이 비지 않아도 되므로 $L(\mathcal{P})$는 모든 앞부분에서 $a$의 개수가 $b$의 개수 이상인 단어 전체입니다. $a$는 $L(\mathcal{P})$에 들고 $N(\mathcal{P})$에는 들지 않습니다.
:::

## 확인 질문

:::check[스택을 바꾸지 않고 글자 a 만 읽고 싶으면 전이를 어떻게 적을까요?]
맨 위에 올 수 있는 기호 $Z$마다 $(q, a, Z, p, Z)$를 둡니다. $Z$를 꺼내고 다시 $Z$를 얹으므로 스택이 그대로입니다. 스택이 비어 있을 때는 이 방법으로도 읽을 수 없습니다.
:::

:::check[스택이 AZ 이고 이 배치에서 스택을 비우는 계산이 있을 때, 그 계산에서 Z 를 처음 꺼내는 순간의 상태는 무엇을 뜻할까요?]
(4)에서 $\gamma = A$, $\eta = Z$로 두었을 때의 $r$입니다. 그때까지 읽은 단어 $u$만으로 $(q, u, A) \to^{*} (r, \varepsilon, \varepsilon)$이고, 나머지 단어 $v$로 $(r, v, Z)$에서 $Z$를 비웁니다. $r$은 앞의 계산에서 뒤의 계산으로 넘겨주는 유일한 정보입니다.
:::
