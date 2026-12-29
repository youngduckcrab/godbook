---
title: 문맥자유언어의 펌핑 보조정리
title_en: Pumping Lemma for Context-Free Languages
aliases: [바-힐렐 보조정리, 문맥자유언어의 반복 보조정리, Bar-Hillel lemma, uvxyz lemma]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 문맥자유언어의 충분히 긴 단어는 다섯 조각으로 나눌 수 있고, 둘째와 넷째 조각을 같은 횟수만큼 되풀이하거나 지워도 그 언어에 남는다. 긴 단어의 유도 나무는 높고, 높은 나무의 가장 긴 길에는 같은 변수가 두 번 나오기 때문이다.
requires: [chomsky-normal-form, trees-in-chomsky-normal-form, derivation-tree, derivations-and-derivation-trees, context-free-grammar, formal-language, string-of-symbols, pigeonhole-principle, mathematical-induction]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "§10, Lemma 2 와 Figure 9, p.21–22; Exercise 44, p.22; 5절, p.12"
    checked: original
    note: "Lemma 2 는 상수보다 긴 단어를 다섯 조각으로 나누고, 가운데 세 조각의 길이에 관한 조건은 Exercise 44 가 따로 묻는다. 둘째와 넷째 조각이 함께 비지 않게 하려고 문법을 먼저 고치는데, 그렇게 고칠 수 있다는 것은 출처에서 독자의 연습이다. 이 항목은 촘스키 정규형에서 두 조건을 한꺼번에 증명하고, 단어의 길이가 상수와 같을 때도 넣는다. 확인 질문 '펌핑 보조정리의 조건이 성립하면 그 언어는 문맥자유언어라고 말할 수 있을까요?'는 출처가 정규언어의 펌핑 보조정리에 대해 p.12 에서 하는 말과 같은 내용이고, 반례 '한 조각만 되풀이하려 하면'의 aⁿbⁿ 은 같은 쪽에서 정규언어의 펌핑 보조정리를 쓰는 예이다."
  - ref: afp-formal-languages
    loc: "Pumping_Lemma_CFG.thy:161 (substitution), 296 (inner_pumping), 354 (pumping_property), 358 (Pumping_Lemma_CNF), 363 (Pumping_Lemma)"
    checked: original
    note: "진술은 출처의 pumping_property 와 같은 꼴이다. 출처의 증명은 나무에서 가장 긴 길을 변수의 목록으로 적고, 이 항목은 길 위의 부분나무의 열로 적는다. 상수는 출처의 inner_pumping 이 변수의 개수보다 하나 큰 지수를, 이 항목은 변수의 개수를 지수로 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 무작위 문법에서 정규형과 교집합의 구성을 셈해 맞추고 펌핑의 경우 나누기를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유문법과 문맥자유언어는 [[context-free-grammar|문맥자유문법]]의 것이고, 촘스키 정규형은 [[chomsky-normal-form|촘스키 정규형]]의 것이다. 단어의 길이와 $v^i$는 [[formal-language|언어와 언어의 연산]]의 것이다. $v^0 = \varepsilon$이다. $\Sigma$는 알파벳이다.

1. (문법으로) $G = (V, \Sigma, P, S)$가 촘스키 정규형 문법이고 $p = 2^{|V|}$라 하자. $w \in L(G)$이고 $|w| \ge p$이면 다음을 모두 만족하는 $u, v, x, y, z \in \Sigma^*$가 있다.
   - $w = uvxyz$
   - $|vxy| \le p$
   - $vy \ne \varepsilon$
   - $i \ge 0$인 모든 정수 $i$에서 $uv^ixy^iz \in L(G)$
2. (언어로) $L$이 $\Sigma$ 위의 문맥자유언어이면 다음을 만족하는 정수 $p \ge 1$이 있다: $|w| \ge p$인 모든 $w \in L$에 대하여 $w = uvxyz$, $|vxy| \le p$, $vy \ne \varepsilon$이고, $i \ge 0$인 모든 정수 $i$에서 $uv^ixy^iz \in L$인 $u, v, x, y, z \in \Sigma^*$가 있다.
:::

:::english
Context-free grammars and context-free languages are as in "context-free grammar", and Chomsky normal form is as in "Chomsky normal form". The length of a word and $v^i$ are as in "languages and operations on languages"; $v^0 = \varepsilon$. Let $\Sigma$ be an alphabet.

1. (For grammars) Let $G = (V, \Sigma, P, S)$ be a grammar in Chomsky normal form and $p = 2^{|V|}$. If $w \in L(G)$ and $|w| \ge p$, then there are $u, v, x, y, z \in \Sigma^*$ satisfying all of the following.
   - $w = uvxyz$
   - $|vxy| \le p$
   - $vy \ne \varepsilon$
   - $uv^ixy^iz \in L(G)$ for all integers $i \ge 0$
2. (For languages) If $L$ is a context-free language over $\Sigma$, then there is an integer $p \ge 1$ such that for every $w \in L$ with $|w| \ge p$ there are $u, v, x, y, z \in \Sigma^*$ with $w = uvxyz$, $|vxy| \le p$, $vy \ne \varepsilon$, and $uv^ixy^iz \in L$ for all integers $i \ge 0$.
:::

## 직관

규칙이 $S \to aSb \mid \varepsilon$인 문법에서 $S$로부터 $aSb$가 나옵니다. $S$ 안에 다시 $S$가 있으므로, 같은 일을 한 번 더 하면 $aaSbb$, 또 하면 $aaaSbbb$가 됩니다. 안 하면 그냥 $S$입니다. 어떤 변수 $B$에서 시작해 $vBy$에 이르렀다면, 이 과정은 몇 번이든 되풀이할 수 있고 한 번도 하지 않을 수도 있습니다. 그때마다 $v$와 $y$가 같은 횟수로 나타납니다.

그러니 물어야 할 것은 "$B$ 안에 다시 $B$가 나오는 일이 반드시 일어나는가"입니다. 단어가 길면 그렇습니다. 촘스키 정규형에서 높이가 $h$인 나무는 길이가 $2^{h-1}$ 이하인 단어만 만듭니다. 단어의 길이가 $2^{|V|}$ 이상이면 나무의 높이는 변수의 개수보다 크고, 뿌리에서 잎까지 가장 긴 길을 따라 내려가면 같은 변수를 두 번 만납니다.

정규언어의 펌핑에서는 되풀이되는 조각이 하나였습니다. 여기서는 변수의 왼쪽과 오른쪽이 함께 늘어나므로 조각이 둘이고, 둘의 횟수가 늘 같습니다. 괄호를 열고 닫는 것처럼 짝을 맞추는 일이 이렇게 일어납니다.

## 증명

:::idea
단어의 유도 나무에서 가장 긴 길을 잡고, 그 길의 아래쪽 $|V| + 1$개의 부분나무만 본다. 뿌리 변수가 같은 두 부분나무가 있으면 큰 것의 자리에 작은 것을 넣거나 작은 것의 자리에 큰 것을 넣을 수 있다.
:::

:::hint
$|vxy| \le p$를 얻으려면 되풀이되는 변수를 길의 아래쪽에서 찾아야 한다. 높이가 $|V| + 1$ 이하인 부분나무의 수확은 길이가 $2^{|V|}$ 이하이다.
:::

:::hint
$vy \ne \varepsilon$은 단어의 길이로 본다. 자식 나무의 수확은 부모의 수확보다 짧다.
:::

:::proof
[[derivation-tree|유도 나무]]의 번호에 "DT", [[trees-in-chomsky-normal-form|촘스키 정규형의 유도 나무]]의 번호에 "CT"를 붙여 인용한다.

**(1)** $w \in L(G)$이므로 [[derivations-and-derivation-trees|유도와 유도 나무]]의 (1)에 의해 뿌리 변수가 $S$이고 수확이 $w$인 유도 나무 $t$가 있다. $h = \operatorname{ht}(t)$라 하자. $h \le |V|$이면 CT (2)에 의해 $|w| \le 2^{h-1} \le 2^{|V|-1} < p$이므로 모순이다. 따라서 $h \ge |V| + 1$이다.

**되풀이되는 변수.** DT (8)의 열 $s_1 = t, s_2, \dots, s_h$를 잡는다. $\operatorname{ht}(s_j) = h + 1 - j$이고, $1 \le j < h$에서 $s_{j+1}$은 $s_j$의 자식 나무이며 $s_j = \alpha_j s_{j+1} \beta_j$이다. $h - |V| \le j \le h$인 번호 $j$는 $|V| + 1$개이고 변수는 $|V|$개이므로, [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $h - |V| \le j < j' \le h$이고 $s_j$와 $s_{j'}$의 뿌리 변수가 같은 $j$, $j'$이 있다. 그 변수를 $B$라 하고 $s = s_j$, $s' = s_{j'}$으로 쓴다. 등식 $s_i = \alpha_i s_{i+1} \beta_i$를 차례로 넣으면
$$
t = \alpha' s \beta', \qquad s = \alpha s' \beta
$$
인 기호열 $\alpha', \beta', \alpha, \beta$를 얻는다. 이제
$$
\begin{gathered}
u = \operatorname{yd}(\alpha'), \quad v = \operatorname{yd}(\alpha), \quad x = \operatorname{yd}(s'), \\
y = \operatorname{yd}(\beta), \quad z = \operatorname{yd}(\beta')
\end{gathered}
$$
로 둔다. $\operatorname{yd}$는 이어 붙인 것을 이어 붙인 것으로 보내므로 $\operatorname{yd}(s) = vxy$이고 $w = \operatorname{yd}(t) = uvxyz$이다.

**길이.** $\operatorname{ht}(s) = h + 1 - j \le |V| + 1$이므로 CT (2)에 의해 $|vxy| = |\operatorname{yd}(s)| \le 2^{|V|} = p$이다.

**비지 않는다.** $j < j' \le h$이므로 $s_{j+1}$은 $s$의 자식 나무이고, CT (3)에 의해 $|\operatorname{yd}(s_{j+1})| < |\operatorname{yd}(s)|$이다. $s_{j+1}$은 $s'$의 앞뒤에 기호열을 이어 붙인 것이므로($j' = j + 1$이면 $s'$ 자신이다) $|x| = |\operatorname{yd}(s')| \le |\operatorname{yd}(s_{j+1})|$이다. 따라서 $|x| < |vxy|$이고 $vy \ne \varepsilon$이다.

**되풀이하기.** $r_0 = s'$, $r_{i+1} = \alpha r_i \beta$로 두자. 모든 $i \ge 0$에서 $r_i$가 뿌리 변수가 $B$이고 수확이 $v^ixy^i$인 유도 나무임을 $i$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $i = 0$이면 $r_0 = s'$이다. $i$에서 성립한다고 하자. $s = \alpha s' \beta$에서 $s'$과 $r_i$의 뿌리 변수가 모두 $B$이므로, DT (7)에 의해 $r_{i+1} = \alpha r_i \beta$는 $s$와 뿌리 변수가 같은 유도 나무이고 수확은 $v v^i x y^i y = v^{i+1} x y^{i+1}$이다.

다시 $t = \alpha' s \beta'$에 DT (7)을 써서 $s$를 $r_i$로 바꾸면 $\alpha' r_i \beta'$은 뿌리 변수가 $S$이고 수확이 $u v^i x y^i z$인 유도 나무이다. 유도와 유도 나무의 (1)에 의해 $uv^ixy^iz \in L(G)$이다.

**(2)** [[chomsky-normal-form|촘스키 정규형]]의 (3)에 의해 $L - \{\varepsilon\} = L(G)$인 촘스키 정규형 문법 $G$가 있다. $p = 2^{|V|}$로 두자. $w \in L$이고 $|w| \ge p \ge 1$이면 $w \ne \varepsilon$이므로 $w \in L(G)$이고, (1)의 조각을 쓰면 $uv^ixy^iz \in L(G) \subseteq L$이다.
:::

## 예시와 반례

:::example[나무에서 조각을 읽기]
$S \to aSb \mid ab$에서 $aaabbb$로 가는 유도는 $S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aaabbb$입니다. 둘째 기호열의 $S$와 셋째 기호열의 $S$를 봅시다. 앞의 $S$가 만드는 단어는 $aabb$, 뒤의 $S$가 만드는 단어는 $ab$이므로
$$
\begin{gathered}
u = a, \quad v = a, \quad x = ab, \\
y = b, \quad z = b
\end{gathered}
$$
입니다. $i = 0$이면 $aabb$, $i = 2$이면 $aaaabbbb$이고, 일반적으로 $uv^ixy^iz = a^{i+2}b^{i+2}$입니다. 이 문법은 촘스키 정규형이 아니지만 같은 변수를 바꿔 넣는 방법은 같습니다.
:::

:::example[유한 언어]
유한 언어 $L$은 문맥자유언어입니다. 이때 (2)의 $p$를 가장 긴 단어의 길이보다 크게 잡으면 $|w| \ge p$인 $w \in L$이 없으므로 조건은 저절로 성립합니다. (2)는 긴 단어가 있을 때만 무언가를 말합니다.
:::

:::counterexample[한 조각만 되풀이하려 하면]
정규언어처럼 한 조각만 되풀이할 수는 없습니다. $L = \{a^n b^n : n \ge 0\}$은 문맥자유언어입니다. $w = a^n b^n$($n \ge 1$)을 $w = uvx$, $v \ne \varepsilon$으로 나누면 $uv^2x$는 $L$에 들지 않습니다. $v$에 글자가 한 종류뿐이면 $a$와 $b$의 개수가 달라지고, 두 종류이면 $v^2$에 $b$ 뒤의 $a$가 생깁니다. $a$와 $b$에서 한 조각씩, 두 곳을 함께 늘려야 합니다.
:::

:::counterexample[마음대로 고른 조각]
$w = a^n b^n$($n \ge 2$)에서 $v = aa$, $y = b$로 고르면 $i = 2$일 때 $a$가 두 개, $b$가 한 개 늘어 언어를 벗어납니다. 그렇다고 (2)가 틀린 것은 아닙니다. (2)는 알맞은 조각이 있다고 말할 뿐, 아무 조각이나 된다고 말하지 않습니다. 그래서 어떤 언어가 문맥자유가 아님을 보일 때는 $|vxy| \le p$, $vy \ne \varepsilon$인 모든 나누기를 살펴야 합니다.
:::

## 확인 질문

:::check[변수가 3 개인 촘스키 정규형 문법이 길이 8 인 단어를 만들면 그 언어는 무한집합일까요?]
그렇습니다. $2^3 = 8$이므로 (1)을 쓸 수 있고, $uv^ixy^iz$의 길이는 $8 + (i - 1)|vy|$입니다. $|vy| \ge 1$이므로 $i$를 키우면 길이가 끝없이 커져 서로 다른 단어가 무한히 많습니다.
:::

:::check[펌핑 보조정리의 조건이 성립하면 그 언어는 문맥자유언어라고 말할 수 있을까요?]
말할 수 없습니다. (2)는 문맥자유언어이면 조건이 성립한다는 한쪽 방향뿐입니다. 이 보조정리는 조건이 깨지는 것을 보여 문맥자유가 아니라고 말할 때 씁니다. 조건이 성립한다는 것만으로는 어느 쪽인지 알 수 없습니다.
:::
