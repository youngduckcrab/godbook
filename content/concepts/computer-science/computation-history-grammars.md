---
title: 계산 기록의 문법
title_en: Grammars for Computation Histories
aliases: [계산 기록 단어, 끼운 언어, 끼울 수 있는 관계, 멈추는 계산을 적은 단어, computation history, valid computations, nested language]
kind: theorem
field: computer-science
msc: ["68Q45", "68Q04", "03D10"]
level: undergrad
summary: 계수기 기계의 배치를 상태와 글자의 거듭제곱으로 된 단어로 적고, 배치를 하나씩 번갈아 뒤집어 늘어놓는다. 홀수째 걸음이 맞는지만 보는 언어와 짝수째 걸음이 맞는지만 보는 언어는 문맥자유언어이고, 두 언어가 만나는 것은 정확히 기계가 멈출 때이다.
requires: [counter-machine, context-free-grammar, splitting-a-derivation, operations-on-context-free-languages, reversal-and-homomorphisms-of-regular-languages, formal-language, string-of-symbols, finite-set, mathematical-induction]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "13절, Exercise 59, p.27"
    checked: original
    note: "튜링 기계의 받아들이는 계산을 적은 단어 전체가 두 결정적 푸시다운 오토마톤 언어의 교집합이라는 것을 묻는 연습문제이고, 테이프를 둘로 가르라는 실마리만 있다. 출처의 단어는 걸음마다 쓴 글자, 상태, 움직인 쪽을 적은 열이다. 이 항목은 계수기 기계의 배치 전체를 적고 하나씩 번갈아 뒤집으며, 문법으로 증명한다."
  - ref: afp-formal-languages
    loc: "Minsky.thy:63–115 (subsection Minsky machine definition)"
    checked: original
    note: "계수기 기계의 걸음의 정의만 견주었다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 부호와 한계의 식, 배치의 짝, 환원의 방향을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
계수기 기계 $\mathcal{N} = (Q, q_0, h, I)$, 배치, 걸음 $\to_{\mathcal{N}}$, 멈춤 배치, $W_r$, $\vec{0}_m$은 [[counter-machine|계수기 기계]]의 것이다. 문맥자유문법과 문맥자유언어는 [[context-free-grammar|문맥자유문법]]의 것이고, 언어의 연산은 [[formal-language|언어와 언어의 연산]]의 것이며, 뒤집은 단어 $\operatorname{rev}(w)$와 뒤집은 언어는 [[reversal-and-homomorphisms-of-regular-languages|정규언어의 뒤집기와 준동형]]의 것이다. 수는 $0$ 이상인 정수이다. 계수기가 $r \ge 1$개인 $\mathcal{N}$을 고정한다.

**배치를 적은 단어.** $Q$의 원소가 아니고 서로 다른 $a_1, \dots, a_r, \#$을 잡아 알파벳 $\Sigma = Q \cup \{a_1, \dots, a_r, \#\}$으로 둔다. 배치 $(q, x)$를 적은 단어를
$$
\operatorname{enc}(q, x) = q\, a_1^{x(1)} a_2^{x(2)} \cdots a_r^{x(r)}
$$
로 정한다. 배치 $c$, $d$에 대하여, $c \to_{\mathcal{N}} d$이거나 $c = d$가 멈춤 배치라는 것을 $c \dashrightarrow d$로 쓴다. 계수기 기계의 (1)에 의해 배치 $c$마다 $c \dashrightarrow d$인 $d$가 정확히 하나 있다. 다음과 같이 둔다.
$$
\begin{aligned}
P &= \{\operatorname{enc}(c)\,\#\operatorname{rev}(\operatorname{enc}(d))\,\# \\
&\qquad : c \dashrightarrow d\}, \\
P' &= \{\operatorname{rev}(\operatorname{enc}(c))\,\#\operatorname{enc}(d)\,\# \\
&\qquad : c \dashrightarrow d\}, \\
L_1 &= P^{+}, \\
L_2(x) &= \{q_0 a_1^x \#\}\,(P')^{\star}\,E_h
\end{aligned}
$$
여기서 $x$는 수이고 $E_h = \{\operatorname{rev}(\operatorname{enc}(h, y))\,\# : y \in W_r\}$이다.

**끼운 언어.** $\Gamma$가 알파벳이고 $a \in \Gamma$, $K \subseteq \Gamma^*$이며 $\rho \subseteq \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$일 때
$$
\begin{aligned}
&\operatorname{Nest}_{a, \rho}(K) \\
&\quad = \{a^i w a^j : w \in K,\ (i, j) \in \rho\}
\end{aligned}
$$
로 쓴다. 모든 알파벳 $\Gamma$와 $a \in \Gamma$, $\Gamma$ 위의 모든 문맥자유언어 $K$에서 $\operatorname{Nest}_{a, \rho}(K)$가 문맥자유언어이면 $\rho$를 **끼울 수 있는 관계**라 한다.

1. (끼울 수 있는 관계) $s, t$가 수일 때 다음은 모두 끼울 수 있는 관계이다.
   - (i) $\{(k + s, k + t) : k \ge 0\}$.
   - (ii) $\{(i, j) : j \ge i + t\}$와 $\{(i, j) : i \ge j + s\}$.
   - (iii) $\{(i, j) : i \ge s,\ j \ge t\}$와 $\{(0, 0)\}$.
   - (iv) 끼울 수 있는 두 관계의 합집합.
2. (계수기마다의 조건) $\rho_1, \dots, \rho_r$가 끼울 수 있는 관계이고 $q, p \in Q$이면, 모든 $1 \le i \le r$에서 $(x(i), y(i)) \in \rho_i$인 $x, y \in W_r$에 대한
   - $\operatorname{enc}(q, x)\,\#\operatorname{rev}(\operatorname{enc}(p, y))\,\#$ 전체의 언어와
   - $\operatorname{rev}(\operatorname{enc}(q, x))\,\#\operatorname{enc}(p, y)\,\#$ 전체의 언어는

   $\Sigma$ 위의 문맥자유언어이다.
3. (상태의 쌍마다의 조건) $q, p \in Q$이면 다음 가운데 하나가 성립한다.
   - (i) $(q, x) \dashrightarrow (p, y)$인 $x, y \in W_r$가 없다.
   - (ii) 다음 네 관계 가운데 하나씩인 $\rho_1, \dots, \rho_r$가 있어, 모든 $x, y \in W_r$에서 $(q, x) \dashrightarrow (p, y)$인 것은 정확히 모든 $i$에서 $(x(i), y(i)) \in \rho_i$일 때이다.
     $$
     \begin{aligned}
     &\{(k, k) : k \ge 0\}, \\
     &\{(k, k + 1) : k \ge 0\}, \\
     &\{(k + 1, k) : k \ge 0\}, \\
     &\{(0, 0)\}
     \end{aligned}
     $$
4. (문법) $P$, $P'$, $L_1$과, 모든 수 $x$에서 $L_2(x)$는 문맥자유언어이다. 또 $\Sigma$ 위의 문맥자유문법 $(V, \Sigma, P_0, S)$와 변수 $T \in V$가 있어, 모든 수 $x$에서 문법
   $$
   \begin{gathered}
   (V, \Sigma, P_0 \cup \{r_x\}, S), \\
   r_x : S \to q_0 a_1^x \# T
   \end{gathered}
   $$
   가 만드는 언어가 $L_2(x)$이다. $V$, $P_0$, $S$, $T$는 $x$와 관계없다.
5. (멈춤) $L_1 \cap L_2(x) \ne \emptyset$인 것은 정확히 $\mathcal{N}$이 $(q_0, \langle x \rangle \frown \vec{0}_{r-1})$에서 멈출 때이다.
:::

:::english
Counter machines $\mathcal{N} = (Q, q_0, h, I)$, configurations, steps $\to_{\mathcal{N}}$, halting configurations, $W_r$ and $\vec{0}_m$ are as in "counter machine". Context-free grammars and languages are as in "context-free grammar", operations on languages as in "languages and operations on languages", and the reversal $\operatorname{rev}(w)$ of a word and of a language as in "reversal and homomorphisms of regular languages". Numbers are integers $\ge 0$. Fix a machine $\mathcal{N}$ with $r \ge 1$ counters.

**Words for configurations.** Take distinct $a_1, \dots, a_r, \#$ that are not elements of $Q$ and let $\Sigma = Q \cup \{a_1, \dots, a_r, \#\}$. The word of a configuration $(q, x)$ is
$$
\operatorname{enc}(q, x) = q\, a_1^{x(1)} a_2^{x(2)} \cdots a_r^{x(r)}.
$$
For configurations $c$, $d$ write $c \dashrightarrow d$ if $c \to_{\mathcal{N}} d$ or $c = d$ is a halting configuration. By (1) of "counter machine", for each configuration $c$ there is exactly one $d$ with $c \dashrightarrow d$. Put
$$
\begin{aligned}
P &= \{\operatorname{enc}(c)\,\#\operatorname{rev}(\operatorname{enc}(d))\,\# \\
&\qquad : c \dashrightarrow d\}, \\
P' &= \{\operatorname{rev}(\operatorname{enc}(c))\,\#\operatorname{enc}(d)\,\# \\
&\qquad : c \dashrightarrow d\}, \\
L_1 &= P^{+}, \\
L_2(x) &= \{q_0 a_1^x \#\}\,(P')^{\star}\,E_h
\end{aligned}
$$
where $x$ is a number and $E_h = \{\operatorname{rev}(\operatorname{enc}(h, y))\,\# : y \in W_r\}$.

**Nested languages.** For an alphabet $\Gamma$, $a \in \Gamma$, $K \subseteq \Gamma^*$ and $\rho \subseteq \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$ write
$$
\begin{aligned}
&\operatorname{Nest}_{a, \rho}(K) \\
&\quad = \{a^i w a^j : w \in K,\ (i, j) \in \rho\}.
\end{aligned}
$$
The relation $\rho$ is **nestable** if for every alphabet $\Gamma$, every $a \in \Gamma$ and every context-free language $K$ over $\Gamma$, $\operatorname{Nest}_{a, \rho}(K)$ is context-free.

1. (Nestable relations) For numbers $s, t$ the following are nestable: (i) $\{(k + s, k + t) : k \ge 0\}$; (ii) $\{(i, j) : j \ge i + t\}$ and $\{(i, j) : i \ge j + s\}$; (iii) $\{(i, j) : i \ge s,\ j \ge t\}$ and $\{(0, 0)\}$; (iv) the union of two nestable relations.
2. (Conditions counter by counter) If $\rho_1, \dots, \rho_r$ are nestable and $q, p \in Q$, then the language of all words $\operatorname{enc}(q, x)\,\#\operatorname{rev}(\operatorname{enc}(p, y))\,\#$, and the language of all words $\operatorname{rev}(\operatorname{enc}(q, x))\,\#\operatorname{enc}(p, y)\,\#$, where $x, y \in W_r$ satisfy $(x(i), y(i)) \in \rho_i$ for all $1 \le i \le r$, are context-free languages over $\Sigma$.
3. (Conditions for each pair of states) For $q, p \in Q$ one of the following holds. (i) There are no $x, y \in W_r$ with $(q, x) \dashrightarrow (p, y)$. (ii) There are $\rho_1, \dots, \rho_r$, each one of the four relations
   $$
   \begin{aligned}
   &\{(k, k) : k \ge 0\}, \\
   &\{(k, k + 1) : k \ge 0\}, \\
   &\{(k + 1, k) : k \ge 0\}, \\
   &\{(0, 0)\},
   \end{aligned}
   $$
   such that for all $x, y \in W_r$, $(q, x) \dashrightarrow (p, y)$ exactly when $(x(i), y(i)) \in \rho_i$ for all $i$.
4. (Grammars) $P$, $P'$, $L_1$ and, for every number $x$, $L_2(x)$ are context-free languages. Moreover, there are a context-free grammar $(V, \Sigma, P_0, S)$ over $\Sigma$ and a variable $T \in V$ such that for every number $x$ the grammar
   $$
   \begin{gathered}
   (V, \Sigma, P_0 \cup \{r_x\}, S), \\
   r_x : S \to q_0 a_1^x \# T
   \end{gathered}
   $$
   generates $L_2(x)$. Here $V$, $P_0$, $S$, $T$ do not depend on $x$.
5. (Halting) $L_1 \cap L_2(x) \ne \emptyset$ exactly when $\mathcal{N}$ halts from $(q_0, \langle x \rangle \frown \vec{0}_{r-1})$.
:::

## 직관

기계가 멈출 때까지 지나온 배치를 모두 종이에 적었다고 합시다. 이 기록이 올바른지 확인하려면 이웃한 두 배치가 한 걸음의 관계인지를 모두 보아야 합니다. 배치 하나를 $qa_1^{x(1)} \cdots a_r^{x(r)}$로 적으면, 한 걸음에서 바뀌는 것은 상태와 지수 하나뿐이므로 확인할 일은 대부분 "두 지수가 같은가"입니다.

지수가 같은지를 맞추는 것은 문맥자유문법이 잘하는 일이지만 조건이 있습니다. $a^nb^n$처럼 바깥에서 안쪽으로 짝이 맞아야 합니다. 배치 둘을 그대로 늘어놓으면 $a_1^ia_2^j \# a_1^ia_2^j$가 되어 짝이 엇갈립니다. 둘째 배치를 뒤집어 적으면 $a_1^ia_2^j \# a_2^ja_1^i$가 되어 짝이 안긴 꼴로 맞습니다. 그래서 배치를 하나 걸러 하나씩 뒤집습니다.

문제는 가운데 있는 배치가 앞의 배치와도, 뒤의 배치와도 맞아야 한다는 것입니다. 문법 하나로는 한쪽만 확인합니다. 계단의 양쪽 난간을 두 사람이 하나씩 맡는 것처럼, $L_1$은 $1$–$2$째, $3$–$4$째 배치의 쌍을, $L_2(x)$는 $2$–$3$째, $4$–$5$째 쌍과 처음, 끝을 맡습니다. 둘이 모두 좋다고 하는 단어가 바로 멈추는 계산의 기록입니다. 멈춘 뒤에 같은 배치를 되풀이해 적어도 되게 한 것은 배치의 개수를 짝수로 맞추기 위해서입니다.

(4)의 뒷부분은 입력 $x$가 바뀔 때 문법이 얼마나 바뀌는지를 말합니다. 규칙 하나의 오른쪽에 있는 $a_1$의 개수만 바뀝니다. 그래서 $x$에서 문법을 만드는 일은 아주 쉬운 계산입니다.

## 증명

:::idea
양쪽에 같은 글자를 한 겹씩 두르는 규칙 $T \to aTa$로 끼운 언어를 만들고, 계수기의 개수만큼 겹쳐 쓴다. 상태의 쌍마다 걸음의 종류가 하나이므로 $P$와 $P'$은 이런 언어의 유한 합집합이다.
:::

:::hint
$\{(i, j) : j \ge i + t\}$는 $a^kwa^{l}a^{k+t}$ 꼴로 읽을 수 있다. 안쪽 언어를 $K$ 대신 $K\{a\}^{\star}$로 바꾸어 보라.
:::

:::hint
$\operatorname{enc}(q, x)\,\#\operatorname{rev}(\operatorname{enc}(p, y))$에서 $\#$에 가장 가까운 글자는 $a_r$이고 가장 먼 글자는 $a_1$이다.
:::

:::hint
$L_1$과 $L_2(x)$에 함께 드는 단어를 $\#$로 끝나는 조각으로 나누는 방법은 하나뿐이다. 조각의 개수가 짝수임을 확인하고, 두 언어가 이웃한 쌍을 번갈아 맡는 것을 보라.
:::

:::proof
[[operations-on-context-free-languages|문맥자유언어의 합집합, 이어 붙이기, 별, 대입]]의 번호에 "OP"를, 계수기 기계의 번호에 "CM"을 붙여 인용한다. OP (1)과 (3)에 의해 유한 언어, 그리고 문맥자유언어의 유한 합집합, 이어 붙이기, 별은 문맥자유언어이다.

**(1)** (i) $\rho = \{(k + s, k + t) : k \ge 0\}$이라 하고 $K = L(G)$, $G = (V, \Gamma, R, S)$라 하자. 새 변수 $T$와 규칙 $T \to aTa$, $T \to a^sSa^t$를 더하고 시작 변수를 $T$로 바꾼 문법을 $G'$이라 하자. 왼쪽이 $V$의 원소인 규칙은 $R$뿐이므로 [[context-free-grammar|문맥자유문법]]의 (4)에 의해 모든 $A \in V$에서 $L_A(G') = L_A(G)$이다. $T \Rightarrow^{*} a^kTa^k \Rightarrow a^{k+s}Sa^{k+t}$이므로 $\operatorname{Nest}_{a, \rho}(K) \subseteq L(G')$이다. 거꾸로 $K_T = \operatorname{Nest}_{a, \rho}(K)$, $A \in V$에서 $K_A = L_A(G)$로 두면 $\{a\}K_T\{a\} \subseteq K_T$이고 $\{a^s\}K\{a^t\} \subseteq K_T$이며 $R$의 규칙에서도 조건이 성립하므로, [[splitting-a-derivation|유도를 나누기]]의 (4)에 의해 $L(G') \subseteq K_T$이다.

(ii) $j \ge i + t$인 것은 $j = l + i + t$인 $l \ge 0$이 있는 것이고 $a^iwa^j = a^i(wa^l)a^{i+t}$이다. 따라서 첫째 관계의 끼운 언어는 $\{(k, k + t) : k \ge 0\}$으로 $K\{a\}^{\star}$를 끼운 것이고, (i)에 의해 문맥자유언어이다. 둘째도 $a^iwa^j = a^{j+s}(a^lw)a^j$이므로 $\{(k + s, k) : k \ge 0\}$으로 $\{a\}^{\star}K$를 끼운 것이다.

(iii) 첫째의 끼운 언어는 $\{a^s\}\{a\}^{\star}K\{a\}^{\star}\{a^t\}$이고 둘째의 것은 $K$이다. (iv) 합집합의 끼운 언어는 끼운 언어의 합집합이다.

**(2)** $K_{r+1} = \{\#\}$으로 두고 $i = r, r - 1, \dots, 1$의 차례로 $K_i = \operatorname{Nest}_{a_i, \rho_i}(K_{i+1})$로 정한다. $K_1$은 조건을 만족하는 $x$, $y$에 대한 단어
$$
a_1^{x(1)} \cdots a_r^{x(r)} \# a_r^{y(r)} \cdots a_1^{y(1)}
$$
전체의 언어이고 문맥자유언어이다. $\operatorname{rev}(\operatorname{enc}(p, y)) = a_r^{y(r)} \cdots a_1^{y(1)}p$이므로 첫째 언어는 $\{q\}K_1\{p\#\}$이다. 둘째는 안팎을 바꾼다. $K_0' = \{q\#p\}$로 두고 $i = 1, \dots, r$의 차례로 $K_i' = \operatorname{Nest}_{a_i, \rho_i}(K_{i-1}')$로 정하면 $K_r'$은 단어
$$
a_r^{x(r)} \cdots a_1^{x(1)} q\#p\, a_1^{y(1)} \cdots a_r^{y(r)}
$$
전체의 언어이고, 둘째 언어는 $K_r'\{\#\}$이다.

**(3)** $q = h$라 하자. 멈춤 배치에서는 걸음이 없으므로 $(h, x) \dashrightarrow (p, y)$인 것은 $p = h$이고 $y = x$인 것이다. $p \ne h$이면 (i)이고, $p = h$이면 모든 $\rho_i$를 $\{(k, k) : k \ge 0\}$으로 두어 (ii)이다.

$q \ne h$이면 $(q, x) \dashrightarrow (p, y)$인 것은 $(q, x) \to_{\mathcal{N}} (p, y)$인 것이다. CM (2)의 네 경우를 본다. 그 (iv)이면 (i)이다. 나머지에서는 그 경우의 $i$에 대하여 $\rho_i$를 차례로
$$
\begin{aligned}
&\{(k, k + 1) : k \ge 0\}, \\
&\{(k + 1, k) : k \ge 0\}, \\
&\{(0, 0)\}
\end{aligned}
$$
으로 두고, 다른 $j$에서 $\rho_j = \{(k, k) : k \ge 0\}$으로 둔다. 이것은 차례로 $y = x^{+i}$, $x(i) \ge 1$이고 $y = x^{-i}$, $x(i) = 0$이고 $y = x$라는 조건과 같다.

**(4)** 네 관계는 (1)에 의해 끼울 수 있는 관계이다. (2)와 (3)에 의해 $P$와 $P'$은 $(q, p) \in Q \times Q$마다 하나씩인 문맥자유언어(또는 $\emptyset$)의 합집합이고, $Q \times Q$는 유한집합이므로 문맥자유언어이다. 따라서 $L_1$도 그렇다. 또
$$
E_h = \{a_r\}^{\star} \cdots \{a_1\}^{\star}\{h\#\}
$$
이므로 $M = (P')^{\star}E_h$는 문맥자유언어이다. $M = L(G_0)$, $G_0 = (V_0, \Sigma, P_0, T)$라 하고 $V_0 \cup \Sigma$의 원소가 아닌 $S$를 잡아 $V = V_0 \cup \{S\}$로 둔다. 문법 $(V, \Sigma, P_0 \cup \{r_x\}, S)$에서 왼쪽이 $V_0$의 원소인 규칙은 $P_0$뿐이므로 $T$가 만드는 언어는 $M$이다. $S$를 왼쪽에 둔 규칙은 $r_x$ 하나이므로 문맥자유문법의 (3)과 유도를 나누기의 (3)에 의해 이 문법이 만드는 언어는 $\{q_0a_1^x\#\}M = L_2(x)$이다.

**(5) 조각.** $u_1, \dots, u_N$과 $v_1, \dots, v_M$이 $\#$이 나오지 않는 $\Sigma$ 위의 단어이고
$$
\begin{aligned}
&u_1\#u_2\# \cdots u_N\# \\
&\quad = v_1\#v_2\# \cdots v_M\#
\end{aligned}
$$
이면 $N = M$이고 모든 $i$에서 $u_i = v_i$이다. $\#$이 나오는 자리의 개수가 $N$이고 $M$이므로 $N = M$이고, $u_i$는 $i - 1$번째 $\#$과 $i$번째 $\#$ 사이의(또는 처음부터 첫째 $\#$ 앞까지의) 단어로 정해지기 때문이다. 이것을 $(\ast)$로 인용한다. 또 $\operatorname{enc}$는 단사이다. $\operatorname{enc}(q, x)$의 첫 글자가 $q$이고 $a_i$가 나오는 횟수가 $x(i)$이다. 뒤집은 단어를 다시 뒤집으면 처음 단어이므로 $\operatorname{rev}(\operatorname{enc}(c))$도 $c$를 정한다.

**(5) 멈추면 만난다.** 시작 배치 $c_1 = (q_0, \langle x \rangle \frown \vec{0}_{r-1})$에서 $n$걸음 뒤에 멈춤 배치에 이른다고 하고, 지나는 배치를 차례로 $c_1, \dots, c_{n+1}$이라 하자. $2k \ge n + 1$인 $k \ge 1$을 잡고 $n + 1 < i \le 2k$에서 $c_i = c_{n+1}$로 둔다. 그러면 $1 \le i < 2k$인 모든 $i$에서 $c_i \dashrightarrow c_{i+1}$이고 $c_{2k}$는 멈춤 배치이다. $i$가 홀수이면 $u_i = \operatorname{enc}(c_i)$, 짝수이면 $u_i = \operatorname{rev}(\operatorname{enc}(c_i))$로 두고 $w = u_1\#u_2\# \cdots u_{2k}\#$이라 하자. 둘씩 묶으면 $u_{2j-1}\#u_{2j}\# \in P$이므로 $w \in L_1$이다. 또 $u_1\# = q_0a_1^x\#$이고, $1 \le j < k$에서 $u_{2j}\#u_{2j+1}\# \in P'$이며, $u_{2k}\# \in E_h$이므로 $w \in L_2(x)$이다.

**(5) 만나면 멈춘다.** $w \in L_1 \cap L_2(x)$라 하자. $w \in L_1$이므로 $k \ge 1$과 배치 $c_1, \dots, c_{2k}$가 있어 위와 같은 $u_i$로 $w = u_1\# \cdots u_{2k}\#$이고 $1 \le j \le k$에서 $c_{2j-1} \dashrightarrow c_{2j}$이다. $w \in L_2(x)$이므로 $l \ge 0$과 배치 $d_1, \dots, d_{2l+2}$가 있어, 홀수째는 그대로, 짝수째는 뒤집어 적은 단어 $v_1, \dots, v_{2l+2}$로 $w = v_1\# \cdots v_{2l+2}\#$이고, $d_1 = (q_0, \langle x \rangle \frown \vec{0}_{r-1})$이며, $1 \le j \le l$에서 $d_{2j} \dashrightarrow d_{2j+1}$이고, $d_{2l+2}$는 멈춤 배치이다. $(\ast)$에 의해 $2k = 2l + 2$이고 $u_i = v_i$이므로 모든 $i$에서 $c_i = d_i$이다. 따라서 $1 \le i < 2k$인 모든 $i$에서 $c_i \dashrightarrow c_{i+1}$이다.

$c_i \dashrightarrow c_{i+1}$이면 한 걸음이거나 $c_{i+1} = c_i$이므로, $i$에 대한 [[mathematical-induction|귀납법]]으로 모든 $i$에서 $c_1 \to_{\mathcal{N}}^{m} c_i$인 $m$이 있다(CM (3)(ii)). $c_{2k}$가 멈춤 배치이므로 $\mathcal{N}$은 $c_1$에서 멈춘다.
:::

## 예시와 반례

:::example[계수기를 옮기는 기계의 기록]
계수기가 $2$개이고 상태가 $q$, $p$, $h$인 기계가 있습니다. 시작 상태는 $q$, 멈춤 상태는 $h$이고 명령은 $I(q) = \operatorname{dec}(1, p, h)$, $I(p) = \operatorname{inc}(2, q)$입니다. 첫째 계수기의 값을 둘째로 옮기는 기계입니다. $a_1 = a$, $a_2 = b$로 쓰고 $x = 1$에서 시작하면 배치는 다음과 같습니다.

| 차례 | 배치 | 적은 단어 |
|---|---|---|
| $1$ | $(q, \langle 1, 0 \rangle)$ | $qa$ |
| $2$ | $(p, \langle 0, 0 \rangle)$ | $p$ |
| $3$ | $(q, \langle 0, 1 \rangle)$ | $qb$ |
| $4$ | $(h, \langle 0, 1 \rangle)$ | $bh$ |

짝수째는 뒤집어 적었습니다. 기록은 $qa\#p\#qb\#bh\#$입니다. $L_1$은 $qa\#p\#$과 $qb\#bh\#$이 $P$의 단어인지를 보고, $L_2(1)$은 처음이 $qa\#$인지, $p\#qb\#$이 $P'$의 단어인지, $bh\#$이 $E_h$의 단어인지를 봅니다.
:::

:::example[걸음 하나의 문법]
위의 기계에서 $q$에서 $p$로 가는 걸음을 적은 $P$의 단어는 $qa^{i+1}b^j\#b^ja^ip\#$입니다. 문법으로 쓰면
$$
\begin{aligned}
S &\to qAp\#, \\
A &\to aAa \mid aB, \\
B &\to bBb \mid \#
\end{aligned}
$$
입니다. $A$가 바깥의 $a$를 양쪽에 하나씩 두르다가 왼쪽에 하나를 더 두고 $B$로 넘어갑니다. $qaab\#bap\#$은
$$
\begin{aligned}
S &\Rightarrow qAp\# \Rightarrow qaAap\# \\
&\Rightarrow qaaBap\# \\
&\Rightarrow qaabBbap\# \\
&\Rightarrow qaab\#bap\#
\end{aligned}
$$
로 나옵니다. 배치 $(q, \langle 2, 1 \rangle)$에서 $(p, \langle 1, 1 \rangle)$로 가는 걸음입니다.
:::

:::counterexample[한 언어만 보면 놓치는 것]
위의 기계에서 $w = qa\#p\#qbb\#bbh\#$을 봅시다. $qa\#p\#$과 $qbb\#bbh\#$은 둘 다 $P$의 단어이므로 $w \in L_1$입니다. 그러나 $2$째 배치 $(p, \langle 0, 0 \rangle)$ 다음은 $(q, \langle 0, 1 \rangle)$이어야 하는데 $3$째에는 $(q, \langle 0, 2 \rangle)$가 적혀 있습니다. $L_1$은 이 쌍을 보지 않습니다. $w \notin L_2(1)$입니다.
:::

:::counterexample[멈춘 뒤의 되풀이를 허락하지 않으면]
위의 기계를 $x = 0$에서 시작하면 $(q, \langle 0, 0 \rangle)$, $(h, \langle 0, 0 \rangle)$로 배치가 두 개라 짝이 맞습니다. 그런데 시작 상태가 곧 멈춤 상태인 기계는 처음 배치에서 이미 멈추어 지나는 배치가 하나뿐입니다. $\dashrightarrow$에서 멈춤 배치의 되풀이를 빼면 $h$로 시작하는 $P$의 단어가 없어서 $L_1 \cap L_2(x) = \emptyset$이고, 멈추는데도 (5)가 성립하지 않습니다. 되풀이를 허락하면 $h\#h\#$이 $x = 0$의 기록입니다.
:::

## 확인 질문

:::check[예시의 기계에서 x = 2 의 기록 가운데 가장 짧은 것은 무엇일까요?]
배치는 $(q, \langle 2, 0 \rangle)$, $(p, \langle 1, 0 \rangle)$, $(q, \langle 1, 1 \rangle)$, $(p, \langle 0, 1 \rangle)$, $(q, \langle 0, 2 \rangle)$, $(h, \langle 0, 2 \rangle)$의 여섯 개이고 짝수이므로 되풀이가 필요 없습니다. 짝수째를 뒤집으면
$$
qaa\#ap\#qab\#bp\#qbb\#bbh\#
$$
입니다.
:::

:::check[기계가 멈출 때 L₁ ∩ L₂(x) 의 단어는 하나뿐일까요?]
아닙니다. 멈춤 배치 $c$를 두 번 더 적은 것도 기록입니다. 기록의 끝에 $\operatorname{enc}(c)\#\operatorname{rev}(\operatorname{enc}(c))\#$을 몇 번이든 붙일 수 있으므로, 비어 있지 않으면 이 교집합은 무한집합입니다.
:::
