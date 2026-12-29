---
title: 유도와 유도 나무
title_en: Derivations and Derivation Trees
aliases: [맨 왼쪽 유도, 규칙열, 유도 나무와 맨 왼쪽 유도의 대응, leftmost derivation, correspondence between parse trees and leftmost derivations]
kind: theorem
field: computer-science
msc: ["68Q42", "68Q45"]
level: undergrad
summary: 변수에서 단어로 가는 길이 n 인 유도가 있는 것은 그 단어를 수확으로 갖는 크기 n 인 유도 나무가 있는 것과 같다. 늘 가장 왼쪽의 변수를 바꾸는 맨 왼쪽 유도는 유도 나무와 일대일로 대응한다. 나무에서 규칙만 왼쪽부터 읽으면 그 유도에서 쓴 규칙의 열이 된다.
requires: [derivation-tree, splitting-a-derivation, context-free-grammar, formal-language, string-of-symbols, injective-surjective-bijective, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: afp-formal-languages
    loc: "Parse_Tree.thy:45–58 (fringe_deriven_if_parse_tree, derives_fringe_if_parse_tree), 118–143 (parse_tree_if_deriven, parse_tree_if_derives); Context_Free_Grammar.thy:1208–1221 (subsection Leftmost/Rightmost Derivations: derivel, deriveln), 1538 (deriveln_iff_deriven)"
    checked: original
    note: "(1)은 fringe_deriven_if_parse_tree 와 parse_tree_if_deriven 을 단어의 경우로 적은 것이다. 출처는 뒤의 것을 유도의 마지막 걸음을 떼고 잎을 바꾸는 귀납법으로, 이 항목은 첫 규칙을 떼고 유도를 조각마다 나누는 귀납법으로 증명한다. 맨 왼쪽 유도의 정의는 derivel 과 같고, (3)은 deriveln_iff_deriven 의 한 방향이다. 출처의 Parse_Tree.thy 는 나무를 유도와 잇고 맨 왼쪽 유도와는 잇지 않는다. (2)의 전단사는 이 항목에서 적었다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 유도와 유도 나무의 증명을 다시 따지고 작은 문법에서 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유문법 $G = (V, \Sigma, P, S)$와 유도 $\Rightarrow^{n}$은 [[context-free-grammar|문맥자유문법]]의 것이고, 유도 나무, 나무 기호 $\bar{a}$, $\bar{r}$와 그 집합 $Y$, 뿌리 변수, 수확 $\operatorname{yd}$, 크기 $\operatorname{sz}$는 [[derivation-tree|유도 나무]]의 것이다. 기호열은 [[string-of-symbols|기호열]]의 것이다.

**맨 왼쪽 유도.** $x, y \in (V \cup \Sigma)^*$와 생성규칙 $r = (A, \gamma)$에 대하여
$$
x = u A \beta, \qquad y = u \gamma \beta
$$
인 $u \in \Sigma^*$와 $\beta \in (V \cup \Sigma)^*$가 있다는 것을 $x \Rightarrow_{r} y$로 쓴다. $u$에 변수가 없으므로 $A$는 $x$의 가장 왼쪽 변수이다. 생성규칙의 열 $\rho = \langle r_1, \dots, r_n \rangle \in P^*$에 대하여, $x_0 = x$, $x_n = y$이고 $1 \le j \le n$인 모든 $j$에서 $x_{j-1} \Rightarrow_{r_j} x_j$인 열 $x_0, \dots, x_n$이 있다는 것을 $x \Rightarrow_{\rho} y$로 쓰고, 이 열을 규칙열이 $\rho$인 **맨 왼쪽 유도**(leftmost derivation)라 한다.

$s \in Y^*$에서 글자 기호를 지우고 규칙 기호 $\bar{r}$를 $r$로 바꾼 $P$ 위의 기호열을 $\operatorname{rl}(s)$로 쓰고 $s$의 **규칙열**이라 한다. $\operatorname{rl}(ss') = \operatorname{rl}(s)\operatorname{rl}(s')$이고 $\operatorname{rl}(s)$의 길이는 $\operatorname{sz}(s)$이다.

아래에서 $A \in V$이고 $w \in \Sigma^*$이다.

1. (유도와 나무) $n \ge 0$일 때, $A \Rightarrow^{n} w$인 것은 정확히 뿌리 변수가 $A$, 수확이 $w$, 크기가 $n$인 유도 나무가 있을 때이다. 따라서 $w \in L_A(G)$인 것은 정확히 뿌리 변수가 $A$이고 수확이 $w$인 유도 나무가 있을 때이다.
2. (맨 왼쪽 유도와 나무)
   - (i) $x$와 $\rho$에 대하여 $x \Rightarrow_{\rho} y$인 $y$는 많아야 하나이고, 그때 맨 왼쪽 유도의 항 $x_0, \dots, x_n$도 하나로 정해진다.
   - (ii) $t$가 뿌리 변수가 $A$이고 수확이 $w$인 유도 나무이면 $A \Rightarrow_{\operatorname{rl}(t)} w$이다.
   - (iii) $t$를 $\operatorname{rl}(t)$로 보내는 함수는, 뿌리 변수가 $A$이고 수확이 $w$인 유도 나무 전체의 집합에서 $A \Rightarrow_{\rho} w$인 $\rho \in P^*$ 전체의 집합으로의 전단사이다.
3. (차례는 문제가 되지 않는다) $A \Rightarrow^{n} w$이면 $A$에서 $w$로 가는 길이 $n$인 맨 왼쪽 유도가 있다.
:::

:::english
Context-free grammars $G = (V, \Sigma, P, S)$ and derivations $\Rightarrow^{n}$ are as in "context-free grammar"; derivation trees, the tree symbols $\bar{a}$, $\bar{r}$ and their set $Y$, root variables, the yield $\operatorname{yd}$ and the size $\operatorname{sz}$ are as in "derivation tree". Strings are as in "string of symbols".

**Leftmost derivations.** For $x, y \in (V \cup \Sigma)^*$ and a production rule $r = (A, \gamma)$ we write $x \Rightarrow_{r} y$ if there are $u \in \Sigma^*$ and $\beta \in (V \cup \Sigma)^*$ with
$$
x = u A \beta, \qquad y = u \gamma \beta.
$$
Since $u$ contains no variable, $A$ is the leftmost variable of $x$. For a sequence of production rules $\rho = \langle r_1, \dots, r_n \rangle \in P^*$ we write $x \Rightarrow_{\rho} y$ if there is a sequence $x_0, \dots, x_n$ with $x_0 = x$, $x_n = y$ and $x_{j-1} \Rightarrow_{r_j} x_j$ for all $1 \le j \le n$; this sequence is called a **leftmost derivation** with rule sequence $\rho$.

For $s \in Y^*$, the string over $P$ obtained from $s$ by deleting the letter symbols and replacing each rule symbol $\bar{r}$ by $r$ is written $\operatorname{rl}(s)$ and called the **rule sequence** of $s$. We have $\operatorname{rl}(ss') = \operatorname{rl}(s)\operatorname{rl}(s')$, and the length of $\operatorname{rl}(s)$ is $\operatorname{sz}(s)$.

Below, $A \in V$ and $w \in \Sigma^*$.

1. (Derivations and trees) For $n \ge 0$, $A \Rightarrow^{n} w$ exactly when there is a derivation tree with root variable $A$, yield $w$ and size $n$. Hence $w \in L_A(G)$ exactly when there is a derivation tree with root variable $A$ and yield $w$.
2. (Leftmost derivations and trees) (i) For given $x$ and $\rho$ there is at most one $y$ with $x \Rightarrow_{\rho} y$, and then the terms $x_0, \dots, x_n$ of the leftmost derivation are also uniquely determined. (ii) If $t$ is a derivation tree with root variable $A$ and yield $w$ then $A \Rightarrow_{\operatorname{rl}(t)} w$. (iii) The function sending $t$ to $\operatorname{rl}(t)$ is a bijection from the set of all derivation trees with root variable $A$ and yield $w$ to the set of all $\rho \in P^*$ with $A \Rightarrow_{\rho} w$.
3. (The order does not matter) If $A \Rightarrow^{n} w$ then there is a leftmost derivation of length $n$ from $A$ to $w$.
:::

## 직관

같은 단어로 가는 유도가 여럿일 때, 어떤 것은 순서만 다르고 어떤 것은 정말로 다른 방법입니다. 유도 나무는 순서를 잊은 것이므로, 나무가 같으면 순서만 다른 것입니다. 그런데 나무 하나에서 유도를 하나 골라 내고 싶을 때가 있습니다. "늘 가장 왼쪽 변수부터 바꾼다"고 정하면 순서가 하나로 정해집니다. 그래서 나무마다 맨 왼쪽 유도가 꼭 하나씩 있습니다.

나무를 기호열로 적을 때 위에서 아래로, 왼쪽 가지부터 적었습니다. 맨 왼쪽 유도에서 규칙을 쓰는 순서도 이와 같습니다. 변수를 바꾸면 그 변수에서 나온 것들을 왼쪽부터 끝내고 나서야 오른쪽으로 넘어가기 때문입니다. 그래서 나무의 기호열에서 글자를 지우기만 하면 맨 왼쪽 유도의 규칙이 차례로 나옵니다.

거꾸로 규칙의 열만 알면 나무를 되살릴 수 있습니다. 맨 왼쪽 유도에서는 다음에 어느 변수를 바꿀지 묻지 않아도 되므로, 규칙의 열을 따라가기만 하면 됩니다.

## 증명

:::idea
첫 규칙을 떼면 유도는 오른쪽 기호마다의 유도로 나뉘고, 나무는 자식 나무로 나뉜다. (2)에서는 나무 하나 대신, 기호열 $X_1 \cdots X_k$의 기호마다 조각을 하나씩 준 열을 다룬다. 가장 왼쪽 변수의 나무에서 첫 기호를 떼는 것이 맨 왼쪽 유도의 한 걸음과 맞는다.
:::

:::hint
(1)은 $n$에 대한 귀납법이다. $A \Rightarrow^{n} w$의 첫 규칙이 $A \to X_1 \cdots X_k$이면 나머지 $n - 1$걸음을 $X_i$마다 나눈다.
:::

:::hint
(2)(iii)에서는 "$X_1 \cdots X_k \Rightarrow_{\rho} w$이면 규칙열을 차례로 이은 것이 $\rho$인 조각의 열이 정확히 하나 있다"를 $\rho$의 길이에 대한 귀납법으로 보인다.
:::

:::proof
[[context-free-grammar|문맥자유문법]], [[splitting-a-derivation|유도를 나누기]], [[derivation-tree|유도 나무]]의 번호를 각각 "CFG", "SD", "DT"를 붙여 인용한다. 귀납법은 [[mathematical-induction|수학적 귀납법]]이다.

**(1)** $n$에 대한 귀납법으로 모든 $A$, $w$에서 보인다. $n$보다 작은 걸음에서 성립한다고 하자. $n = 0$이면 CFG (3)에 의해 $A \Rightarrow^{0} w$가 아니고, DT (6)에 의해 크기가 $0$인 유도 나무도 없다. $n \ge 1$이라 하자.

CFG (3)과 SD (2)에 의해 $A \Rightarrow^{n} w$인 것은 정확히, 규칙 $r = (A, X_1 \cdots X_k)$와 $w = w_1 \cdots w_k$, $n - 1 = n_1 + \dots + n_k$, $X_i \Rightarrow^{n_i} w_i$인 $w_i \in \Sigma^*$, $n_i \ge 0$이 있을 때이다. $X_i \in V$이면 $n_i < n$이므로 귀납 가정에 의해 $X_i \Rightarrow^{n_i} w_i$인 것은 정확히 뿌리 변수 $X_i$, 수확 $w_i$, 크기 $n_i$인 유도 나무 $t_i$가 있을 때이다. $X_i \in \Sigma$이면 $X_i \Rightarrow^{n_i} w_i$인 것은 정확히 $n_i = 0$, $w_i = X_i$일 때이고, 이것은 $t_i = \bar{X_i}$의 규칙 기호의 개수와 수확이다. 그러므로 DT (1)과 (6)에 의해, 위의 조건은 정확히 뿌리 변수 $A$, 수확 $w_1 \cdots w_k = w$, 크기 $1 + n_1 + \dots + n_k = n$인 유도 나무 $\bar{r}t_1 \cdots t_k$가 있다는 것이다. ($t_i$는 유한 개이므로 하나씩 잡으면 된다.)

**(2)** (i) $x \Rightarrow_{r} y$, $r = (A, \gamma)$라 하자. $x$에 나오는 변수의 자리 가운데 가장 작은 것이 $i$이면 $x = uA\beta$, $u \in \Sigma^*$에서 $u$의 길이는 $i - 1$이다. 따라서 $u$와 $\beta$가 $x$로 정해지고 $y = u\gamma\beta$도 정해진다. $\rho$의 길이에 대한 귀납법으로 모든 항이 정해진다.

**조각의 열.** $\alpha = X_1 \cdots X_k \in (V \cup \Sigma)^*$에 대하여, $X_i \in \Sigma$이면 $t_i = \bar{X_i}$이고 $X_i \in V$이면 $t_i$가 뿌리 변수가 $X_i$인 유도 나무인 열 $\tau = (t_1, \dots, t_k)$를 $\alpha$에 **맞는 열**이라 하자. $\operatorname{yd}(\tau) = \operatorname{yd}(t_1) \cdots \operatorname{yd}(t_k)$, $\operatorname{rl}(\tau) = \operatorname{rl}(t_1) \cdots \operatorname{rl}(t_k)$로 쓴다.

다음 셋을 보인다. 여기서 $\alpha \in (V \cup \Sigma)^*$, $\rho \in P^*$이다.

> (가) $\alpha = uB\beta$이고 $u \in \Sigma^*$, $B \in V$, $r = (B, \gamma) \in P$라 하자. $\alpha$에 맞는 열 $\tau$로서 $\operatorname{rl}(\tau)$의 첫 항이 $r$인 것 전체와, $u\gamma\beta$에 맞는 열 $\tau'$ 전체 사이에 $\operatorname{rl}(\tau) = r\operatorname{rl}(\tau')$이고 $\operatorname{yd}(\tau) = \operatorname{yd}(\tau')$인 전단사가 있다.
>
> (나) $\tau$가 $\alpha$에 맞는 열이면 $\alpha \Rightarrow_{\operatorname{rl}(\tau)} \operatorname{yd}(\tau)$이다.
>
> (다) $w \in \Sigma^*$이고 $\alpha \Rightarrow_{\rho} w$이면, $\alpha$에 맞는 열 $\tau$로서 $\operatorname{rl}(\tau) = \rho$인 것이 정확히 하나 있고, 이때 $\operatorname{yd}(\tau) = w$이다.

(가) $\alpha$에 맞는 열은 $u$의 글자마다 글자 기호, $B$에서 유도 나무 $s$, $\beta$에 맞는 열로 이루어진다. 글자 기호의 규칙열은 $\varepsilon$이므로 $\operatorname{rl}(\tau)$의 첫 항은 $s$의 첫 규칙이다. 그것이 $r$이면 DT (1)과 (4)에 의해 $s = \bar{r}s_1 \cdots s_m$이고 $(s_1, \dots, s_m)$은 $\gamma$에 맞는 열이며 $s$로 정해진다. $s$의 자리에 $s_1, \dots, s_m$을 늘어놓으면 $u\gamma\beta$에 맞는 열 $\tau'$이고, $\operatorname{rl}(\tau) = r\operatorname{rl}(\tau')$, $\operatorname{yd}(\tau) = \operatorname{yd}(\tau')$이다. 거꾸로 $u\gamma\beta$에 맞는 열에서 $\gamma$의 자리에 있는 $s_1, \dots, s_m$을 $\bar{r}s_1 \cdots s_m$ 하나로 묶으면 $\alpha$에 맞는 열이고, 두 대응은 서로 역이다.

(나) $\operatorname{rl}(\tau)$의 길이에 대한 귀납법이다. 길이가 $0$이면 유도 나무는 규칙 기호를 갖는다는 것에 의해 $\alpha \in \Sigma^*$이고 $\operatorname{yd}(\tau) = \alpha$이므로 $\alpha \Rightarrow_{\varepsilon} \alpha$이다. 길이가 $1$ 이상이면 $\alpha$에 변수가 있다. 가장 왼쪽 변수를 $B$라 하고 $\alpha = uB\beta$로 쓰면, (가)의 $r$과 $\tau'$에 대하여 $\alpha \Rightarrow_{r} u\gamma\beta$이고, 귀납 가정에 의해 $u\gamma\beta \Rightarrow_{\operatorname{rl}(\tau')} \operatorname{yd}(\tau')$이다. 둘을 이으면 된다.

(다) $\rho$의 길이에 대한 귀납법이다. $\rho = \varepsilon$이면 $\alpha = w \in \Sigma^*$이고, $\alpha$에 맞는 열은 글자 기호의 열 하나뿐이며 그 규칙열은 $\varepsilon$, 수확은 $w$이다. $\rho = r\rho'$이고 $r = (B, \gamma)$이면 $\alpha = uB\beta$, $u \in \Sigma^*$이고 $u\gamma\beta \Rightarrow_{\rho'} w$이다. 귀납 가정에 의해 $u\gamma\beta$에 맞고 규칙열이 $\rho'$인 열은 정확히 하나이고 그 수확은 $w$이다. (가)에 의해 $\alpha$에 맞고 규칙열이 $r\rho'$인 열도 정확히 하나이고 수확은 $w$이다.

$\alpha = A$이면 $\alpha$에 맞는 열은 뿌리 변수가 $A$인 유도 나무 하나이다. 따라서 (나)가 (ii)이고, (다)가 (iii)의 함수가 전단사라는 것이다.

**(3)** (1)에 의해 크기가 $n$인 유도 나무 $t$가 있고, (2)(ii)에 의해 $A \Rightarrow_{\operatorname{rl}(t)} w$이다. $\operatorname{rl}(t)$의 길이는 $\operatorname{sz}(t) = n$이다.
:::

## 예시와 반례

:::example[나무에서 맨 왼쪽 유도 읽기]
규칙이 $r = (S, aSbS)$, $e = (S, \varepsilon)$인 문법에서 다음 나무를 봅시다.
$$
t = \bar{r}\,\bar{a}\,\bar{r}\,\bar{a}\,\bar{e}\,\bar{b}\,\bar{e}\,\bar{b}\,\bar{e}
$$
글자 기호를 지우면 $\operatorname{rl}(t) = \langle r, r, e, e, e \rangle$이고, 규칙 기호를 지우면 $\operatorname{yd}(t) = aabb$입니다. $S$에서 시작해 규칙을 차례로 가장 왼쪽 $S$에 쓰면
$$
\begin{aligned}
S &\Rightarrow aSbS \Rightarrow aaSbSbS \\
&\Rightarrow aabSbS \Rightarrow aabbS \\
&\Rightarrow aabb
\end{aligned}
$$
이고 다섯 걸음입니다. 크기 $5$와 같습니다.
:::

:::example[규칙열에서 나무 되살리기]
같은 문법에서 규칙열 $\langle r, e, r, e, e \rangle$를 가장 왼쪽 $S$에 차례로 쓰면
$$
\begin{aligned}
S &\Rightarrow aSbS \Rightarrow abS \Rightarrow abaSbS \\
&\Rightarrow ababS \Rightarrow abab
\end{aligned}
$$
입니다. 첫 $r$의 첫 $S$에는 $e$를, 둘째 $S$에는 $r$를 썼으므로 나무는
$$
\bar{r}\,\bar{a}\,\bar{e}\,\bar{b}\,(\bar{r}\,\bar{a}\,\bar{e}\,\bar{b}\,\bar{e})
$$
이고, 괄호로 묶은 것이 둘째 $S$의 나무입니다.
:::

:::counterexample[나무 하나에 유도는 여럿일 수 있다]
규칙이 $S \to AB$, $A \to a$, $B \to b$이면 $S$에서 $ab$로 가는 유도는 $S \Rightarrow AB \Rightarrow aB \Rightarrow ab$와 $S \Rightarrow AB \Rightarrow Ab \Rightarrow ab$ 둘이지만, 유도 나무는 하나뿐입니다. 둘째 유도는 $B$를 먼저 바꾸므로 맨 왼쪽 유도가 아닙니다. (2)(iii)의 전단사는 모든 유도가 아니라 맨 왼쪽 유도와의 것입니다.
:::

:::counterexample[규칙열이 끝까지 갈 수 없을 때]
같은 문법에서 규칙열 $\langle S \to AB,\ B \to b,\ A \to a \rangle$는 맨 왼쪽 유도를 주지 않습니다. $AB$의 가장 왼쪽 변수는 $A$인데 둘째 규칙의 왼쪽은 $B$이기 때문입니다. 규칙을 아무렇게나 늘어놓은 열이 모두 나무의 규칙열인 것은 아닙니다.
:::

## 확인 질문

:::check[같은 단어로 가는 두 유도 나무의 크기는 늘 같을까요?]
아닙니다. 규칙이 $S \to SS \mid a \mid \varepsilon$이면 $S \to a$만 쓴 크기 $1$인 나무도 수확이 $a$이고, $S \to SS$를 쓴 뒤 하나를 $\varepsilon$, 하나를 $a$로 바꾼 크기 $3$인 나무도 수확이 $a$입니다.
:::

:::check[뿌리 변수가 A 이고 수확이 w 인 나무가 정확히 둘이면 맨 왼쪽 유도는 몇 개일까요?]
둘입니다. (2)(iii)의 전단사에 의해 규칙열이 정확히 둘이고, (2)(i)에 의해 규칙열마다 유도의 항이 하나로 정해집니다. 서로 다른 규칙열이 같은 항의 열을 줄 수는 없습니다. $uA\beta$와 $u\gamma\beta$를 알면 소거에 의해 $\gamma$를 알기 때문입니다.
:::
