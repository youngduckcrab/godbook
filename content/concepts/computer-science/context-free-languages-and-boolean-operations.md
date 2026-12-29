---
title: 문맥자유언어의 교집합과 여집합
title_en: Intersections and Complements of Context-Free Languages
aliases: [문맥자유언어는 교집합에 닫혀 있지 않다, 문맥자유언어는 여집합에 닫혀 있지 않다, 복사 언어의 여집합, non-closure of context-free languages]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 두 문맥자유언어의 교집합은 문맥자유가 아닐 수 있고, 문맥자유언어의 여집합도 그렇다. 문맥자유가 아닌 두 언어, 곧 세 글자의 개수가 같은 언어와 같은 단어를 두 번 쓴 언어의 여집합이 오히려 문맥자유임을 문법을 적어 보인다.
requires: [languages-that-are-not-context-free, intersection-with-a-regular-language, operations-on-context-free-languages, right-linear-grammars, boolean-operations-on-regular-languages, context-free-grammar, splitting-a-derivation, formal-language, ambiguous-grammar, languages-that-are-not-regular, kleenes-theorem, regular-expression, string-of-symbols, mathematical-induction]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "§10, p.23 (Exercise 45, Exercise 46, Exercise 50 과 그 사이의 본문)"
    checked: original
    note: "(1)–(3)의 문맥자유라는 부분은 출처에서 연습문제이다. Exercise 45 는 두 문맥자유언어의 교집합을, Exercise 46 은 aⁿbⁿcⁿ 의 여집합을, Exercise 50 은 복사 언어의 여집합의 문법을 묻는다. 예시 '합집합과 여집합으로 교집합 만들기'는 출처가 Exercise 45 뒤의 본문에서 여집합에 대해 닫혀 있지 않다는 것을 보이는 논법이다."
  - ref: afp-formal-languages
    loc: "CFL_Not_Intersection_Closed.thy:103 (anbn_CFL), 177 (intersection_anbncn), 202 (CFL_intersection_not_closed)"
    checked: original
    note: "(1)에 해당한다. 출처도 같은 두 언어를 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 무작위 문법에서 정규형과 교집합의 구성을 셈해 맞추고 펌핑의 경우 나누기를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유문법과 문맥자유언어는 [[context-free-grammar|문맥자유문법]]의 것이고, 언어의 여집합과 이어 붙이기는 [[formal-language|언어와 언어의 연산]]의 것이다. $a, b, c$는 서로 다른 글자이다.

1. (교집합) $\{a, b, c\}$ 위의 두 언어 $M_1 = \{a^nb^nc^k : n, k \ge 0\}$과 $M_2 = \{a^kb^nc^n : n, k \ge 0\}$은 문맥자유언어이지만
   $$
   M_1 \cap M_2 = \{a^nb^nc^n : n \ge 0\}
   $$
   은 문맥자유언어가 아니다.
2. (여집합) $\{a, b, c\}^* - \{a^nb^nc^n : n \ge 0\}$은 문맥자유언어이고, 그 여집합은 문맥자유언어가 아니다.
3. (복사 언어의 여집합) 변수가 $S$, $A$, $B$이고 규칙이
   $$
   \begin{aligned}
   S &\to A \mid B \mid AB \mid BA, \\
   A &\to a \mid aAa \mid aAb \mid bAa \mid bAb, \\
   B &\to b \mid aBa \mid aBb \mid bBa \mid bBb
   \end{aligned}
   $$
   인 $\{a, b\}$ 위의 문법이 만드는 언어는 $\{a, b\}^* - \{ww : w \in \{a, b\}^*\}$이다. 따라서 이 언어는 문맥자유언어이고, 그 여집합은 문맥자유언어가 아니다.
:::

:::english
Context-free grammars and context-free languages are as in "context-free grammar"; complements and concatenations of languages are as in "languages and operations on languages". Let $a, b, c$ be distinct letters.

1. (Intersection) The two languages $M_1 = \{a^nb^nc^k : n, k \ge 0\}$ and $M_2 = \{a^kb^nc^n : n, k \ge 0\}$ over $\{a, b, c\}$ are context-free, but
   $$
   M_1 \cap M_2 = \{a^nb^nc^n : n \ge 0\}
   $$
   is not context-free.
2. (Complement) $\{a, b, c\}^* - \{a^nb^nc^n : n \ge 0\}$ is context-free, and its complement is not context-free.
3. (Complement of the copy language) The grammar over $\{a, b\}$ with variables $S$, $A$, $B$ and rules
   $$
   \begin{aligned}
   S &\to A \mid B \mid AB \mid BA, \\
   A &\to a \mid aAa \mid aAb \mid bAa \mid bAb, \\
   B &\to b \mid aBa \mid aBb \mid bBa \mid bBb
   \end{aligned}
   $$
   generates $\{a, b\}^* - \{ww : w \in \{a, b\}^*\}$. Hence this language is context-free, and its complement is not context-free.
:::

## 직관

정규언어에서는 두 오토마톤을 나란히 돌려 교집합을 얻었습니다. 문법에서는 이것이 안 됩니다. $M_1$은 앞의 두 덩어리를 짝짓고 $M_2$는 뒤의 두 덩어리를 짝짓습니다. 하나씩은 할 수 있지만, 둘을 동시에 요구하면 세 덩어리를 한꺼번에 맞추라는 뜻이 되어 버립니다.

여집합은 뜻밖의 모습을 보입니다. "세 개수가 모두 같다"는 확인하기 어렵지만, "같지 않다"는 어긋난 곳을 하나만 가리키면 됩니다. $a$와 $b$의 개수가 다르거나, $b$와 $c$의 개수가 다르거나, 애초에 글자의 순서가 틀렸거나입니다. 문법은 이 가운데 하나를 골라 그것만 보이면 됩니다.

$ww$의 여집합도 그렇습니다. 길이가 $2n$인 단어가 $ww$ 꼴이 아니면 $i$번째 글자와 $n + i$번째 글자가 다른 $i$가 있습니다. 그 두 글자를 각각 가운데에 둔 두 조각으로 단어를 자르면, 앞 조각의 길이는 $2i - 1$이고 뒤 조각의 길이는 $2(n - i) + 1$입니다. 둘을 더하면 $2n$으로 꼭 맞습니다. 조각마다 가운데 글자의 양쪽 길이가 같게만 만들면 되므로 문법으로 할 수 있는 일입니다.

## 증명

:::idea
(2)는 여집합을 정규언어 하나와, 두 글자의 개수가 다른 언어로 만든 문맥자유언어들의 합집합으로 쓴다. (3)은 $A$가 만드는 것이 "가운데 글자가 $a$인 홀수 길이의 단어"임을 먼저 보인다.
:::

:::hint
$\{a^ib^j : i \ne j\}$는 $\{a\}^{+}\{a^nb^n : n \ge 0\}$과 $\{a^nb^n : n \ge 0\}\{b\}^{+}$의 합집합이다.
:::

:::hint
길이가 $2i - 1$인 단어의 가운데 글자는 $i$번째이다. $AB$가 만드는 단어에서 두 가운데 글자의 자리를 전체 단어의 자리로 적어 보라.
:::

:::proof
[[operations-on-context-free-languages|문맥자유언어의 합집합, 이어 붙이기, 별, 대입]]의 번호에 "OP"를 붙여 인용한다. $\{a^nb^n : n \ge 0\}$은 규칙 $S \to aSb \mid \varepsilon$이, $\{b^nc^n : n \ge 0\}$은 $S \to bSc \mid \varepsilon$이 만드는 문맥자유언어이다.

**(1)** $M_1 = \{a^nb^n : n \ge 0\}\{c\}^{\star}$, $M_2 = \{a\}^{\star}\{b^nc^n : n \ge 0\}$이므로 OP (3)에 의해 문맥자유언어이다. $w \in M_1 \cap M_2$이면 $|w|_a = |w|_b$이고 $|w|_b = |w|_c$이며 $w$는 $a^ib^jc^k$ 꼴이므로 $w = a^nb^nc^n$이다. 거꾸로는 분명하다. 이 언어가 문맥자유가 아닌 것은 [[languages-that-are-not-context-free|문맥자유가 아닌 언어]]의 (1)이다.

**(2)** $R = \{a\}^{\star}\{b\}^{\star}\{c\}^{\star}$라 하자. $R$는 정규표현식 $a^{\star}b^{\star}c^{\star}$가 나타내는 언어이므로 [[kleenes-theorem|클레이니 정리]]의 (1)에 의해 정규언어이고, [[boolean-operations-on-regular-languages|정규언어의 여집합, 교집합, 합집합]]의 (3)과 [[right-linear-grammars|오른쪽 선형 문법과 정규언어]]의 (3)에 의해 $R' = \{a, b, c\}^* - R$는 정규언어이고 문맥자유언어이다. $R$의 단어는 $a^ib^jc^k$ 꼴이고, $i, j, k$는 글자의 개수이므로 하나로 정해진다. 그것이 $\{a^nb^nc^n : n \ge 0\}$에 들지 않는 것은 $i \ne j$이거나 $j \ne k$일 때이다. 따라서 구하는 여집합은
$$
\begin{aligned}
R' &\cup \{a^ib^j : i \ne j\}\{c\}^{\star} \\
&\cup \{a\}^{\star}\{b^jc^k : j \ne k\}
\end{aligned}
$$
이다. 여기서
$$
\begin{aligned}
\{a^ib^j : i \ne j\} = {}&\{a\}^{+}\{a^nb^n : n \ge 0\} \\
&\cup \{a^nb^n : n \ge 0\}\{b\}^{+}
\end{aligned}
$$
이고($i > j$이면 앞의 것, $i < j$이면 뒤의 것이다), $\{b^jc^k : j \ne k\}$도 글자만 바꾸어 같은 꼴이다. OP (3)에 의해 모두 문맥자유언어이다. 여집합의 여집합은 처음 언어이고, 그것은 (1)에 의해 문맥자유언어가 아니다.

**(3)** 이 문법을 $W$라 하자.

**$A$와 $B$의 언어.** $L_A(W) = \{xay : x, y \in \{a, b\}^*,\ |x| = |y|\}$이고 $L_B(W) = \{xby : x, y \in \{a, b\}^*,\ |x| = |y|\}$임을 보인다. 오른쪽 집합을 각각 $K_A$, $K_B$라 하고 $K_S = \{a, b\}^*$로 두면, $a \in K_A$이고 $x, y$의 바깥에 글자를 하나씩 붙여도 두 길이가 같으므로 [[splitting-a-derivation|유도를 나누기]]의 (4)의 조건이 모든 규칙에서 성립한다. 따라서 $L_A(W) \subseteq K_A$이고 $L_B(W) \subseteq K_B$이다. 거꾸로 $|x| = |y| = m$이면 $xay \in L_A(W)$임을 $m$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $m = 0$이면 규칙 $A \to a$이다. $m \ge 1$이면 $x = gx'$, $y = y'h$($g, h \in \{a, b\}$)로 쓰면 귀납 가정에 의해 $A \Rightarrow gAh \Rightarrow^{*} gx'ay'h = xay$이다. $B$도 같다.

**시작 변수.** [[context-free-grammar|문맥자유문법]]의 (3)과 유도를 나누기의 (3)에 의해
$$
\begin{aligned}
L(W) = {}&K_A \cup K_B \\
&\cup K_AK_B \cup K_BK_A
\end{aligned}
$$
이다. 길이가 홀수인 단어는 가운데 글자가 $a$이거나 $b$이므로 $K_A \cup K_B$는 길이가 홀수인 단어 전체이다. $ww$ 꼴의 단어는 길이가 짝수이므로 이들은 모두 여집합에 든다. $K_AK_B$와 $K_BK_A$의 단어는 길이가 짝수이다. 이제 길이가 $2n$인 단어 $z$에 대하여, $z$가 $ww$ 꼴이 아닌 것과 $z \in K_AK_B \cup K_BK_A$인 것이 같음을 보이면 된다.

$z$가 $ww$ 꼴이 아니면 $z(i) \ne z(n + i)$인 $1 \le i \le n$이 있다. $z = z_1z_2$, $|z_1| = 2i - 1$, $|z_2| = 2(n - i) + 1$로 자른다. $z_1$의 가운데 글자는 $z(i)$이고, $z_2$의 가운데는 $z_2$의 $(n - i + 1)$번째이므로 $z$에서는 $(2i - 1) + (n - i + 1) = n + i$번째이다. 두 글자가 다르므로 $z \in K_AK_B$이거나 $z \in K_BK_A$이다.

거꾸로 $z = z_1z_2$이고 $z_1$과 $z_2$가 하나는 $K_A$, 다른 하나는 $K_B$의 원소라 하자. $|z_1| = 2i - 1$, $|z_2| = 2j - 1$($i, j \ge 1$)로 쓰면 $n = i + j - 1$이고 $1 \le i \le n$이다. $z_1$의 가운데 글자는 $z(i)$, $z_2$의 가운데 글자는 $z(2i - 1 + j) = z(n + i)$이다. 둘이 다르므로 $z$는 $ww$ 꼴이 아니다.

여집합의 여집합 $\{ww : w \in \{a, b\}^*\}$이 문맥자유가 아닌 것은 문맥자유가 아닌 언어의 (3)이다.
:::

## 예시와 반례

:::example[어긋난 자리로 단어를 자르기]
$z = aabb$에서 $n = 2$입니다. $z(1) = a$이고 $z(3) = b$이므로 $i = 1$로 자르면 $z_1 = a$, $z_2 = abb$입니다. $z_2$의 가운데 글자는 $b$입니다. 유도는
$$
\begin{aligned}
S &\Rightarrow AB \Rightarrow aB \\
&\Rightarrow aaBb \Rightarrow aabb
\end{aligned}
$$
입니다. $z(2) = a$와 $z(4) = b$도 다르므로 $i = 2$로 잘라 $z_1 = aab$, $z_2 = b$로 할 수도 있습니다. 같은 단어에 유도 나무가 둘 이상 있으므로 이 문법은 [[ambiguous-grammar|모호합니다]].
:::

:::example[합집합과 여집합으로 교집합 만들기]
$\Sigma^* - ((\Sigma^* - L) \cup (\Sigma^* - M)) = L \cap M$입니다. 문맥자유언어의 합집합은 문맥자유이므로, 만약 여집합도 늘 문맥자유라면 교집합도 늘 문맥자유가 됩니다. (1)에 의해 그렇지 않으므로, 여집합이 문맥자유가 아닌 문맥자유언어가 있다는 것을 언어를 보지 않고도 알 수 있습니다. (2)와 (3)은 그런 언어를 직접 줍니다.
:::

:::counterexample[교집합이 늘 문맥자유가 아닌 것은 아니다]
문맥자유언어와 정규언어의 교집합은 늘 문맥자유언어입니다. 또 $L = M$이면 $L \cap M = L$입니다. (1)은 교집합이 문맥자유가 아닌 때가 있다는 것이지, 언제나 그렇다는 것이 아닙니다.
:::

:::counterexample[$AB$만 두면]
(3)의 문법에서 $S \to BA$를 빼면 $z(i) = b$, $z(n + i) = a$로만 어긋난 단어를 잃습니다. 단어 $ba$는 $AB$로 만들 수 없습니다. $AB$에서 나온 길이 $2$인 단어는 $ab$뿐입니다.
:::

## 확인 질문

:::check[문맥자유언어 둘의 차 L − M 은 늘 문맥자유언어일까요?]
아닙니다. $L = \{a, b, c\}^*$는 문맥자유언어이고, $M$을 (2)의 여집합 언어로 두면 $L - M = \{a^nb^nc^n : n \ge 0\}$은 문맥자유가 아닙니다. $M$이 정규언어일 때는 늘 문맥자유언어입니다.
:::

:::check[어떤 언어와 그 여집합이 둘 다 문맥자유이면 그 언어는 정규언어일까요?]
아닙니다. $\{a, b\}$ 위의 $\{a^nb^n : n \ge 0\}$은 문맥자유이고, [[languages-that-are-not-regular|정규언어가 아닌 언어]]의 (2)에 의해 정규언어가 아닙니다. 그 여집합도 (2)의 증명과 같은 방법으로 $\{a\}^{\star}\{b\}^{\star}$의 여집합과 $\{a^ib^j : i \ne j\}$의 합집합이어서 문맥자유언어입니다.
:::
