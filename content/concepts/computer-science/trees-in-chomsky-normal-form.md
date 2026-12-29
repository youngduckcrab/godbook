---
title: 촘스키 정규형의 유도 나무
title_en: Derivation Trees in Chomsky Normal Form
aliases: [촘스키 정규형의 유도, 촘스키 정규형에서 단어의 길이와 높이, derivations in Chomsky normal form, yield length and height]
kind: theorem
field: computer-science
msc: ["68Q42", "68Q45"]
level: undergrad
summary: 촘스키 정규형 문법의 유도 나무에서는 단어의 길이가 크기를 정하고, 높이는 단어의 길이를 위아래로 묶는다. 길이가 n인 단어의 나무는 크기가 2n−1이고, 높이가 h인 나무의 단어는 길이가 h 이상이며 2의 h−1제곱 이하이다.
requires: [chomsky-normal-form, context-free-grammar, derivation-tree, derivations-and-derivation-trees, formal-language, string-of-symbols, subset-of-finite-set]
proof: full
sources:
  - ref: afp-formal-languages
    loc: "Pumping_Lemma_CFG.thy:102 (lpath), 116 (lpath_length); Context_Free_Grammar.thy:2363, 2379 (deriven_bound_if_Unit_Eps_free, deriven_bound_if_Unit_Eps_free_NtTm); Parse_Tree.thy:163 (parse_tree_bound_if_Unit_Eps_free_NtTm), 205 (finite_ptrees_height_le); Chomsky_Normal_Form.thy:1052 (cnf_length_derive), 1097 (cnf_word)"
    checked: original
    note: "출처의 lpath_length 는 나무에서 가장 긴 길의 길이로 단어의 길이를 위로 묶고, 바로 앞의 주석에 지수를 하나 줄일 수 있다고 적었다. 이 항목의 (2)는 그 줄인 꼴이다. 출처의 deriven_bound_if_Unit_Eps_free_NtTm 과 parse_tree_bound_if_Unit_Eps_free_NtTm 은 빈 규칙과 단위 규칙이 없는 문법에서 길이가 n 인 단어로 가는 유도의 길이와 나무의 크기가 2n − 1 이하라는 것이고, (1)은 촘스키 정규형에서 두 수가 바로 2n − 1 이라는 것이다. 출처의 finite_ptrees_height_le 는 크기가 정해진 수 이하인 나무가 유한 개라는 것이고, (4)는 단어를 정했을 때의 진술이다."
  - ref: moore-automata-languages-grammars
    loc: "§10, Lemma 2 의 증명, p.21–22"
    checked: original
    note: "출처는 정규형으로 고치지 않은 문법에서 규칙의 오른쪽이 만드는 기호의 최대 개수와 나무의 깊이로 단어의 길이를 위로 묶는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 무작위 문법에서 정규형과 교집합의 구성을 셈해 맞추고 펌핑의 경우 나누기를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
촘스키 정규형은 [[chomsky-normal-form|촘스키 정규형]]의 것이다. 유도 나무와 그 뿌리 변수, 수확 $\operatorname{yd}$, 크기 $\operatorname{sz}$, 높이 $\operatorname{ht}$, 자식 나무는 [[derivation-tree|유도 나무]]의 것이고, 단어의 길이 $|w|$는 [[formal-language|언어와 언어의 연산]]의 것이다. $G = (V, \Sigma, P, S)$가 촘스키 정규형 문법이고, $t$가 $G$의 유도 나무이며 $w = \operatorname{yd}(t)$, $n = |w|$, $h = \operatorname{ht}(t)$라 하자.

1. (크기) $n \ge 1$이고 $\operatorname{sz}(t) = 2n - 1$이다. 따라서 $A \in V$, $w' \in \Sigma^*$, $m \ge 0$에 대하여 $A \Rightarrow^{m} w'$이면 $|w'| \ge 1$이고 $m = 2|w'| - 1$이다.
2. (높이) $h \le n \le 2^{h-1}$이다.
3. (첫 규칙) $h = 1$인 것은 정확히 $t$의 첫 규칙이 $A \to a$ 꼴일 때이고, 이때 $w = a$이다. $h \ge 2$이면 첫 규칙은 $A \to BC$ 꼴이고, 뿌리 변수가 각각 $B$, $C$인 두 자식 나무 $t_1$, $t_2$에 대하여 $w = \operatorname{yd}(t_1)\operatorname{yd}(t_2)$이며 두 수확은 모두 $\varepsilon$이 아니다. 따라서 자식 나무의 수확은 $w$보다 짧다.
4. (유한 개) $\Sigma$ 위의 단어마다, 그 단어를 수확으로 갖는 $G$의 유도 나무 전체의 집합은 유한집합이다.
:::

:::english
Chomsky normal form is as in "Chomsky normal form". Derivation trees, their root variables, yield $\operatorname{yd}$, size $\operatorname{sz}$, height $\operatorname{ht}$ and child trees are as in "derivation tree", and the length $|w|$ of a word is as in "languages and operations on languages". Let $G = (V, \Sigma, P, S)$ be a grammar in Chomsky normal form, let $t$ be a derivation tree of $G$, and let $w = \operatorname{yd}(t)$, $n = |w|$, $h = \operatorname{ht}(t)$.

1. (Size) $n \ge 1$ and $\operatorname{sz}(t) = 2n - 1$. Hence, for $A \in V$, $w' \in \Sigma^*$ and $m \ge 0$, if $A \Rightarrow^{m} w'$ then $|w'| \ge 1$ and $m = 2|w'| - 1$.
2. (Height) $h \le n \le 2^{h-1}$.
3. (First rule) $h = 1$ exactly when the first rule of $t$ has the shape $A \to a$, and then $w = a$. If $h \ge 2$, the first rule has the shape $A \to BC$, and for the two child trees $t_1$, $t_2$ with root variables $B$, $C$ respectively, $w = \operatorname{yd}(t_1)\operatorname{yd}(t_2)$ and both yields are different from $\varepsilon$. Hence the yield of a child tree is shorter than $w$.
4. (Finitely many) For every word over $\Sigma$, the set of all derivation trees of $G$ with that word as yield is finite.
:::

## 직관

촘스키 정규형의 나무는 토너먼트 대진표를 거꾸로 놓은 것과 닮았습니다. 글자 하나하나가 참가자이고, 규칙 $A \to BC$가 경기 하나입니다. 참가자가 $n$명이면 우승자를 정하는 경기는 $n - 1$번입니다. 여기에 글자를 만드는 규칙 $A \to a$가 $n$번 있으므로 쓰인 규칙은 모두 $(n - 1) + n = 2n - 1$번입니다. 경기를 어떤 순서로 짜도 이 수는 같습니다.

높이는 대진표에 따라 달라집니다. 골고루 반씩 나누면 한 층 올라갈 때마다 참가자가 두 배가 되므로 높이가 $h$일 때 $2^{h-1}$명까지 넣을 수 있습니다. 한 사람씩 차례로 도전하는 방식이면 한 층에 한 명씩만 늘어 높이가 $n$까지 커집니다. (2)는 모든 나무가 이 두 극단 사이에 있다고 말합니다. 긴 단어의 나무는 높을 수밖에 없다는 것이 다음 항목에서 쓰입니다.

## 증명

:::idea
나무에 대한 귀납법을 쓴다. 첫 규칙이 $A \to a$이면 바로 계산되고, $A \to BC$이면 두 자식 나무의 값을 더한다.
:::

:::hint
$h \le n$에서는 $1 + \max\{n_1, n_2\} \le n_1 + n_2$를 쓴다. $n_1$과 $n_2$가 모두 $1$ 이상이기 때문이다.
:::

:::proof
[[derivation-tree|유도 나무]]의 번호에 "DT"를 붙여 인용한다. 나무에 대한 귀납법은 DT (2)이다.

**(1), (2)** 두 주장을 함께 귀납법으로 보인다. 첫 규칙 $r$가 $A \to a$이면 $t = \bar{r}\bar{a}$이고 $w = a$, $n = 1$, $\operatorname{sz}(t) = 1$, $h = 1$이므로 $1 = 2 \cdot 1 - 1$이고 $1 \le 1 \le 2^0$이다.

첫 규칙 $r$가 $A \to BC$이면 $t = \bar{r}t_1t_2$이다. $n_i = |\operatorname{yd}(t_i)|$, $h_i = \operatorname{ht}(t_i)$라 하자. DT (6)에 의해 $w = \operatorname{yd}(t_1)\operatorname{yd}(t_2)$이고 $n = n_1 + n_2$이다. 귀납 가정에 의해 $n_1, n_2 \ge 1$이므로 $n \ge 1$이고
$$
\begin{aligned}
\operatorname{sz}(t) &= 1 + (2n_1 - 1) + (2n_2 - 1) \\
&= 2n - 1
\end{aligned}
$$
이다. $h = 1 + \max\{h_1, h_2\}$이다. $h_i \le n_i$이고 $n_1, n_2 \ge 1$이므로
$$
\begin{aligned}
h &\le 1 + \max\{n_1, n_2\} \\
&\le n_1 + n_2 = n
\end{aligned}
$$
이다. 또 $h_i \le h - 1$이므로 $n_i \le 2^{h_i - 1} \le 2^{h-2}$이고 $n \le 2 \cdot 2^{h-2} = 2^{h-1}$이다.

$A \Rightarrow^{m} w'$이면 [[derivations-and-derivation-trees|유도와 유도 나무]]의 (1)에 의해 뿌리 변수가 $A$이고 수확이 $w'$이며 크기가 $m$인 유도 나무가 있으므로 $|w'| \ge 1$이고 $m = 2|w'| - 1$이다.

**(3)** 높이의 정의에 의해, 첫 규칙이 $A \to a$ 꼴이면 자식 나무가 없어 $h = 1$이고, $A \to BC$ 꼴이면 자식 나무가 있어 $h \ge 2$이다. 촘스키 정규형의 규칙은 이 두 꼴뿐이다. 나머지는 DT (6)과, 두 자식 나무에 쓴 (1)이다.

**(4)** $w \in \Sigma^*$이고 $n = |w|$라 하자. $\operatorname{yd}(t) = w$인 유도 나무 $t$는 유한집합인 나무 기호의 집합 $Y$ 위의 기호열이고, 규칙 기호가 $\operatorname{sz}(t)$번, 글자 기호가 $|w|$번 나온다. $n = 0$이면 (1)에 의해 그런 나무가 없다. $n \ge 1$이면 (1)에 의해 $t$의 길이는 $(2n - 1) + n = 3n - 1$이다. [[formal-language|언어와 언어의 연산]]의 (2)(ii)를 알파벳 $Y$에 쓰면 길이가 $3n - 1$인 $Y$ 위의 기호열은 유한 개이고, [[subset-of-finite-set|유한집합의 부분집합]]은 유한집합이다.
:::

## 예시와 반례

:::example[같은 단어의 높은 나무와 낮은 나무]
$S \to SS \mid a$에서 두 규칙의 기호를 차례로 $\mathsf{s}$, $\mathsf{l}$로 쓰면, $a^4$의 유도 나무 가운데 둘은 다음과 같습니다.
$$
\begin{gathered}
\mathsf{s}\ \mathsf{s}\,\mathsf{l}\bar{a}\,\mathsf{l}\bar{a}\ \mathsf{s}\,\mathsf{l}\bar{a}\,\mathsf{l}\bar{a}, \\
\mathsf{s}\,\mathsf{l}\bar{a}\ \mathsf{s}\,\mathsf{l}\bar{a}\ \mathsf{s}\,\mathsf{l}\bar{a}\,\mathsf{l}\bar{a}
\end{gathered}
$$
위의 것은 $a^2$과 $a^2$으로 나누고 다시 반으로 나눈 것이라 높이가 $3$이고 $4 = 2^{3-1}$입니다. 아래의 것은 글자를 하나씩 떼어 낸 것이라 높이가 $4$이고 $n$과 같습니다. 둘 다 규칙 기호가 $7 = 2 \cdot 4 - 1$번 나오고 길이는 $11 = 3 \cdot 4 - 1$입니다.
:::

:::example[유도의 길이로 확인하기]
$S \to T_a Z$, $Z \to S T_b \mid b$, $T_a \to a$, $T_b \to b$에서 $aabb$로 가는 유도는 어떤 순서로 해도 $2 \cdot 4 - 1 = 7$걸음입니다. $T_a Z$로 쪼개는 규칙을 두 번, $S T_b$로 쪼개는 규칙을 한 번, 글자를 만드는 규칙을 네 번 씁니다.
:::

:::counterexample[빈 규칙이 있는 문법의 끝없이 많은 나무]
$S \to SS \mid a \mid \varepsilon$은 촘스키 정규형이 아닙니다. $S \to SS$를 쓰고 앞의 $S$를 $\varepsilon$으로 바꾸는 일을 몇 번이든 되풀이할 수 있으므로 단어 $a$의 유도 나무가 무한히 많고, 크기와 높이에도 끝이 없습니다. (1), (2), (4)가 모두 성립하지 않습니다.
:::

:::counterexample[단위 규칙이 있는 문법의 높은 나무]
$S \to S \mid a$에서는 $S \to S$를 몇 번이든 쓸 수 있습니다. 단어 $a$의 유도 나무의 높이는 $1$ 이상인 모든 정수가 될 수 있어서 (2)의 $h \le n$이 성립하지 않습니다.
:::

## 확인 질문

:::check[촘스키 정규형 문법에서 높이가 5 인 유도 나무가 만드는 단어의 길이는 어떤 범위에 있을까요?]
$5$ 이상 $2^4 = 16$ 이하입니다. 거꾸로 길이가 $17$ 이상인 단어의 유도 나무는 높이가 $6$ 이상입니다.
:::

:::check[촘스키 정규형 문법에서 길이가 10 인 단어로 가는 유도가 20 걸음일 수 있을까요?]
없습니다. (1)에 의해 걸음의 수는 정확히 $2 \cdot 10 - 1 = 19$입니다. 변수 하나에서 단어로 가는 유도의 걸음의 수는 늘 홀수입니다.
:::
