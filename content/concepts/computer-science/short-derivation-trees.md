---
title: 짧은 유도 나무
title_en: Short Derivation Trees
aliases: [낮은 유도 나무, 높이가 제한된 유도 나무, 문맥자유언어의 공집합과 유한성, bounded height derivation trees, emptiness and finiteness of context-free languages]
kind: theorem
field: computer-science
msc: ["68Q42", "68Q45"]
level: undergrad
summary: 변수가 단어를 하나라도 만들면 높이가 변수의 개수 이하인 유도 나무가 있고, 길이가 n인 단어를 만들면 높이가 변수의 개수의 n+1배 이하인 나무가 있다. 촘스키 정규형 문법이 만드는 언어가 무한한지는 정해진 범위의 길이를 가진 단어가 있는지로 알 수 있다.
requires: [derivation-tree, derivations-and-derivation-trees, context-free-grammar, chomsky-normal-form, pumping-lemma-for-context-free-languages, formal-language, string-of-symbols, pigeonhole-principle, well-ordering-principle, double-counting]
proof: full
sources:
  - ref: afp-formal-languages
    loc: "Pumping_Lemma_CFG.thy:161 (substitution); Infinite_iff_Pumpable.thy:21, 160 (reach_Tm_ctxt1, infinite_Lang_iff_pumpable); Parse_Tree.thy:205 (finite_ptrees_height_le)"
    checked: original
    note: "큰 나무의 자리에 작은 나무를 넣는 방법은 substitution 과 같은 생각이다. (3)과 견줄 수 있는 출처의 infinite_Lang_iff_pumpable 은, 쓸모 있는 변수만 있는 아무 문법에서 언어가 무한한 것을 어떤 변수가 글자를 더하며 자기 자신에 이르는 것으로 나타낸다. 이 항목의 (3)은 촘스키 정규형에서 단어의 길이로 나타낸다. 확인 질문 '(1) 에서 높이가 |V| 이하인 유도 나무는 유한 개일까요?'는 finite_ptrees_height_le 와 같은 발상이고, 출처의 그 진술은 높이가 아니라 크기를 묶는다."
  - ref: moore-automata-languages-grammars
    loc: "§10, Lemma 2 의 증명, p.21–22"
    checked: original
    note: "나무의 한 길에서 같은 변수가 두 번 나오면 그 사이를 되풀이하거나 없앨 수 있다는 논법이 있다. 이 항목은 없애는 쪽을 크기가 가장 작은 나무에 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 무작위 기계와 문법의 변환, 짧은 나무의 한계, CYK 표를 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유문법 $G = (V, \Sigma, P, S)$와 $L_A(G)$는 [[context-free-grammar|문맥자유문법]]의 것이고, 유도 나무와 그 뿌리 변수, 수확, 높이는 [[derivation-tree|유도 나무]]의 것이다. 촘스키 정규형은 [[chomsky-normal-form|촘스키 정규형]]의 것이고 단어의 길이 $|w|$는 [[formal-language|언어와 언어의 연산]]의 것이다. (1)과 (2)에서 $G$는 아무 문맥자유문법이고 $A \in V$이다.

1. (단어가 있는가) $L_A(G) \ne \emptyset$인 것은 정확히 뿌리 변수가 $A$이고 높이가 $|V|$ 이하인 $G$의 유도 나무가 있을 때이다.
2. (이 단어를 만드는가) $w \in \Sigma^*$라 하자. $w \in L_A(G)$인 것은 정확히 뿌리 변수가 $A$, 수확이 $w$이고 높이가 $|V|(|w| + 1)$ 이하인 $G$의 유도 나무가 있을 때이다.
3. (무한한가) $G$가 촘스키 정규형이고 $p = 2^{|V|}$라 하자. $L(G)$가 무한집합인 것은 정확히 $p \le |w| < 2p$인 $w \in L(G)$가 있을 때이다.
:::

:::english
Context-free grammars $G = (V, \Sigma, P, S)$ and $L_A(G)$ are as in "context-free grammar"; derivation trees, their root variables, yields and heights are as in "derivation tree". Chomsky normal form is as in "Chomsky normal form", and the length $|w|$ of a word is as in "languages and operations on languages". In (1) and (2), $G$ is an arbitrary context-free grammar and $A \in V$.

1. (Is there a word?) $L_A(G) \ne \emptyset$ exactly when $G$ has a derivation tree with root variable $A$ and height at most $|V|$.
2. (Is this word generated?) Let $w \in \Sigma^*$. Then $w \in L_A(G)$ exactly when $G$ has a derivation tree with root variable $A$, yield $w$ and height at most $|V|(|w| + 1)$.
3. (Is the language infinite?) Let $G$ be in Chomsky normal form and $p = 2^{|V|}$. Then $L(G)$ is infinite exactly when there is $w \in L(G)$ with $p \le |w| < 2p$.
:::

## 직관

문법이 단어를 하나라도 만드는지 알고 싶다고 합시다. 유도는 무한히 많으므로 다 해 볼 수 없습니다. 하지만 어떤 나무의 한 길에서 같은 변수 $B$가 두 번 나온다면, 위의 $B$의 자리에 아래의 $B$의 나무를 바로 넣어도 여전히 나무입니다. 이렇게 줄여 나가면 어느 길에서도 변수가 되풀이되지 않는 나무가 남고, 그 높이는 변수의 개수를 넘지 않습니다. 그런 나무는 유한 개뿐입니다. 미로에서 같은 방을 두 번 지나지 않아도 출구에 갈 수 있다는 것과 같습니다.

정해진 단어 $w$를 만드는지 물을 때는 조심해야 합니다. 아무렇게나 줄이면 만드는 단어가 달라집니다. 같은 변수가 두 번 나오고 두 부분나무가 만드는 단어의 길이까지 같을 때만 줄입니다. 아래 나무는 위 나무의 일부이므로 길이가 같으면 만드는 단어도 같습니다. 길이는 $0$부터 $|w|$까지 $|w| + 1$가지이므로, 길 위의 나무가 $|V|(|w| + 1)$개보다 많으면 반드시 줄일 수 있습니다.

언어가 무한한지는 정규언어 때처럼 봅니다. 긴 단어가 하나라도 있으면 펌핑으로 무한히 많이 만들 수 있습니다. 거꾸로 무한하면 긴 단어가 있고, 펌핑으로 조금씩 줄이면 정해진 범위 안에 떨어집니다. 한 번에 줄어드는 길이가 $p$ 이하여서 범위를 건너뛰지 못하기 때문입니다.

## 증명

:::idea
조건에 맞는 나무 가운데 크기가 가장 작은 것을 잡는다. 너무 높으면 가장 긴 길에서 되풀이를 찾아 더 작은 나무를 만들 수 있으므로 모순이다.
:::

:::hint
자식 나무의 크기는 부모의 크기보다 작다. 그래서 길 위에서 위에 있는 나무를 아래에 있는 나무로 바꾸면 전체의 크기가 준다.
:::

:::hint
(3)의 한쪽은 길이가 $p$ 이상인 단어 가운데 가장 짧은 것을 잡고 펌핑 보조정리에서 $i = 0$으로 둔다.
:::

:::proof
[[derivation-tree|유도 나무]]의 번호에 "DT"를 붙여 인용한다. [[derivations-and-derivation-trees|유도와 유도 나무]]의 (1)에 의해, $w \in L_A(G)$인 것은 뿌리 변수가 $A$이고 수확이 $w$인 유도 나무가 있는 것과 같다. 이것으로 (1)과 (2)에서 나무가 있으면 왼쪽이 성립한다. 거꾸로의 방향을 보인다.

**길 위의 나무.** 유도 나무 $t$의 높이가 $h$일 때 DT (8)의 열 $s_1 = t, \dots, s_h$를 잡는다. $1 \le j < j' \le h$이면 등식 $s_i = \alpha_is_{i+1}\beta_i$를 차례로 넣어
$$
t = \alpha' s_j \beta', \qquad s_j = \alpha s_{j'} \beta
$$
를 얻는다. DT (6)에 의해 자식 나무의 크기는 부모의 크기보다 작으므로 $\operatorname{sz}(s_{j'}) < \operatorname{sz}(s_j)$이다. $s_j$와 $s_{j'}$의 뿌리 변수가 같으면 DT (7)에 의해 $t' = \alpha' s_{j'} \beta'$은 $t$와 뿌리 변수가 같은 유도 나무이고 $\operatorname{sz}(t') < \operatorname{sz}(t)$이다. 또 $\operatorname{yd}(t) = \operatorname{yd}(\alpha')\operatorname{yd}(s_j)\operatorname{yd}(\beta')$이고 $\operatorname{yd}(t') = \operatorname{yd}(\alpha')\operatorname{yd}(s_{j'})\operatorname{yd}(\beta')$이다.

**(1)** $L_A(G) \ne \emptyset$이면 뿌리 변수가 $A$인 유도 나무가 있다. 그 가운데 크기가 가장 작은 것 $t$를 잡는다([[well-ordering-principle|정렬 원리]]의 (가)). 높이 $h$가 $|V|$보다 크면 [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $s_1, \dots, s_h$ 가운데 뿌리 변수가 같은 $s_j$, $s_{j'}$($j < j'$)이 있고, 위의 $t'$은 뿌리 변수가 $A$이면서 크기가 더 작으므로 모순이다.

**(2)** $w \in L_A(G)$이면 뿌리 변수가 $A$이고 수확이 $w$인 유도 나무가 있다. 그 가운데 크기가 가장 작은 것 $t$를 잡고 높이를 $h$라 하자. $s_j$의 수확은 $w$의 부분단어이므로 그 길이는 $0$ 이상 $|w|$ 이하이다. $s_j$에 뿌리 변수와 수확의 길이의 쌍을 대응시키면, 쌍은 [[double-counting|곱의 원리]]에 의해 $|V|(|w| + 1)$가지이다. $h > |V|(|w| + 1)$이면 비둘기집 원리의 (2)에 의해 $j < j'$이고 두 값이 모두 같은 $s_j$, $s_{j'}$이 있다. $\operatorname{yd}(s_j) = \operatorname{yd}(\alpha)\operatorname{yd}(s_{j'})\operatorname{yd}(\beta)$이고 길이가 같으므로 $\operatorname{yd}(\alpha) = \operatorname{yd}(\beta) = \varepsilon$이며 $\operatorname{yd}(s_j) = \operatorname{yd}(s_{j'})$이다. 따라서 위의 $t'$은 뿌리 변수가 $A$이고 수확이 $w$이면서 크기가 더 작으므로 모순이다.

**(3)** $w \in L(G)$이고 $|w| \ge p$이면 [[pumping-lemma-for-context-free-languages|문맥자유언어의 펌핑 보조정리]]의 (1)에 의해 $w = uvxyz$이고 모든 $i \ge 0$에서 $uv^ixy^iz \in L(G)$이다. 이 단어의 길이는 $|w| + (i - 1)|vy|$이고 $|vy| \ge 1$이므로 $L(G)$의 단어의 길이에는 끝이 없다. [[formal-language|언어와 언어의 연산]]의 (2)(iii)에 의해 $L(G)$는 무한집합이다.

거꾸로 $L(G)$가 무한집합이면 같은 (2)(iii)에 의해 길이가 $p$ 이상인 단어가 있다. 그 가운데 가장 짧은 것 $w$를 잡는다. $|w| \ge 2p$라면 펌핑 보조정리의 (1)의 조각에서 $uxz \in L(G)$이고, $1 \le |vy| \le |vxy| \le p$이므로
$$
p \le |w| - p \le |uxz| < |w|
$$
이다. 이것은 $w$를 고른 것에 모순이다. 따라서 $p \le |w| < 2p$이다.
:::

## 예시와 반례

:::example[높이가 꼭 변수의 개수만큼 필요한 문법]
$A_1 \to A_2$, $A_2 \to A_3$, $A_3 \to a$에서 뿌리 변수가 $A_1$인 유도 나무는 하나뿐이고 높이가 $3$입니다. 변수도 $3$개이므로 (1)의 수를 더 줄일 수 없습니다.
:::

:::example[유한한지 확인하기]
$S \to AB$, $A \to a$, $B \to b$는 촘스키 정규형이고 $|V| = 3$, $p = 8$입니다. $L(G) = \{ab\}$에는 길이가 $8$ 이상 $16$ 미만인 단어가 없으므로 (3)에 의해 유한집합입니다. 규칙 $B \to AB$를 더하면 $L(G) = \{a^nb : n \ge 1\}$이 되고, $a^7b$의 길이가 $8$이므로 무한집합입니다.
:::

:::counterexample[촘스키 정규형이 아닐 때의 (3)]
$S \to a^{100}S \mid \varepsilon$에서는 변수가 하나이므로 $p = 2$입니다. 이 문법이 만드는 단어의 길이는 $100$의 배수뿐이라 길이가 $2$나 $3$인 단어가 없지만 언어는 무한집합입니다. 규칙의 오른쪽이 길면 (3)의 범위를 뛰어넘을 수 있습니다. 먼저 촘스키 정규형으로 고친 뒤 그 문법의 변수의 개수로 $p$를 정해야 합니다.
:::

:::counterexample[(2)에서 뿌리 변수만 보고 줄이면]
$S \to aSb \mid \varepsilon$에서 $aabb$의 나무에는 $S$가 세 번 이어서 나옵니다. 뿌리 변수가 같다고 첫째 것을 둘째 것으로 바꾸면 수확이 $ab$로 줄어듭니다. 이 나무의 높이 $3$은 변수의 개수 $1$보다 크지만, 수확을 지키면서 줄일 수는 없습니다. (2)의 수는 $1 \cdot (4 + 1) = 5$입니다.
:::

## 확인 질문

:::check[(1) 에서 높이가 |V| 이하인 유도 나무는 유한 개일까요?]
그렇습니다. 높이가 $1$인 나무는 규칙 하나로 정해지므로 유한 개이고, 높이가 $h + 1$ 이하인 나무는 규칙 하나와 높이가 $h$ 이하인 자식 나무들로 정해지므로 역시 유한 개입니다. 그래서 하나씩 만들어 보는 것으로 $L_A(G)$가 비어 있는지 알 수 있습니다.
:::

:::check[아무 문맥자유문법이 만드는 언어가 무한한지는 어떻게 알 수 있을까요?]
[[chomsky-normal-form|촘스키 정규형]]의 구성으로 $L(G) - \{\varepsilon\}$을 만드는 촘스키 정규형 문법을 얻습니다. 빈 단어 하나는 무한한지에 영향을 주지 않으므로 그 문법에 (3)을 씁니다. 길이가 $p$ 이상 $2p$ 미만인 단어는 유한 개이고, 각각이 언어에 드는지는 (2)로 알 수 있습니다.
:::
