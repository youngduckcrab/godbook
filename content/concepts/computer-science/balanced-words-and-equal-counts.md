---
title: 올바른 괄호열과 두 글자의 개수가 같은 단어
title_en: Balanced Words and Words with Equally Many Letters
aliases: [올바른 괄호열, 괄호의 언어, 뒤크 언어, 단어의 높이, a 와 b 의 개수가 같은 단어, balanced parentheses, Dyck language, equal number of letters]
kind: theorem
field: computer-science
msc: ["68Q42", "68Q45", "68R15"]
level: undergrad
summary: a 를 여는 괄호, b 를 닫는 괄호로 읽을 때 올바른 괄호열 전체의 언어는 규칙 S → aSbS 와 S → ε 으로 만들어지고 이 문법은 모호하지 않다. a 와 b 의 개수가 같은 단어 전체의 언어는 규칙 S → aSbS, S → bSaS, S → ε 으로 만들어지고 이 문법은 모호하다. 두 언어는 문맥자유언어이지만 정규언어는 아니다.
requires: [languages-that-are-not-regular, ambiguous-grammar, derivation-tree, splitting-a-derivation, context-free-grammar, formal-language, string-of-symbols, set, prime-number, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "4절, p.10 (L_{a=b}, Exercise 21: 괄호의 언어가 정규언어가 아니라는 것); 9절, p.18 (괄호 두 쌍의 문법 (1)), p.19 (Exercise 38: L_{a=b} 의 문법, aⁿbⁿ 의 문법); 11절, p.23 (Exercise 51: D₂ 의 문법이 모호하지 않다는 것, 이어지는 본문의 모호한 문법)"
    checked: original
    note: "이 항목의 D 는 괄호가 한 쌍인 Exercise 21 의 D₁ 이고, 출처가 문법을 적는 D₂ 는 괄호가 두 쌍이다. 문법의 꼴은 같다. (1)(iii)은 한 쌍일 때의 Exercise 51 이고, (2)(i)은 Exercise 38 의 답 하나이다. 출처는 두 문제를 풀지 않는다. (3)의 D 는 Exercise 21, D₌ 는 p.10 의 L_{a=b} 이고, 출처는 뒤의 것을 동치류가 무한히 많다는 것으로 보인다. 반례 '규칙의 끝에 S 를 빠뜨린 문법'의 문법은 출처가 p.19 에서 aⁿbⁿ 을 만드는 예로 드는 것이다. 확인 질문 '규칙이 S → SS | aSb | ε 인 문법도 D 를 만들까요? 모호할까요?'는 출처가 p.23 에서 같은 언어의 모호한 문법으로 S → S(S)S, ε 을 드는 것과 같은 발상이다."
  - ref: bousquet-melou-rational-algebraic-series
    loc: "Example 3.6, p.20 (Dyck words)"
    checked: original
    note: "출처의 문법은 빈 단어를 만들지 않도록 규칙을 넷으로 나눈 것이고, 언어를 두 글자의 개수와 앞부분의 조건으로 적는 것은 이 항목과 같다."
  - ref: afp-formal-languages
    loc: "Non_Regular_Languages.thy:203–212"
    checked: original
    note: "(3)의 D₌ 에 해당하는, 두 글자가 같은 횟수로 나오는 단어의 언어가 정규언어가 아니라는 보조정리이다. 한 글자만 m 번 쓴 단어들을 구별하는 논법이 이 항목이 인용하는 정리와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 유도와 유도 나무의 증명을 다시 따지고 작은 문법에서 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
단어, $|w|$, 글자가 나오는 횟수 $|w|_a$는 [[formal-language|언어와 언어의 연산]]의 것이고, 앞부분과 $w|_i$는 [[string-of-symbols|기호열]]의 것이다. 문맥자유문법과 $L(G)$는 [[context-free-grammar|문맥자유문법]]의 것이고, 모호하다는 것은 [[ambiguous-grammar|모호한 문법]]의 것이다. $\Sigma = \{a, b\}$이고 $a \ne b$라 하자.

단어 $w \in \Sigma^*$의 **높이**를 $H(w) = |w|_a - |w|_b$로 정한다. $H(\varepsilon) = 0$, $H(a) = 1$, $H(b) = -1$이고 $H(uv) = H(u) + H(v)$이다. 유도 나무의 높이와는 다른 뜻이다. 다음 두 언어를 생각한다.
$$
\begin{aligned}
D &= \{w \in \Sigma^* : H(w) = 0,\ w \text{의} \\
&\quad\ \text{모든 앞부분 } u \text{에서 } H(u) \ge 0\}, \\
D_{=} &= \{w \in \Sigma^* : H(w) = 0\}
\end{aligned}
$$
$a$를 여는 괄호, $b$를 닫는 괄호로 읽을 때 $D$의 단어를 **올바른 괄호열**(balanced word)이라 한다. $D_{=}$는 $a$와 $b$가 같은 횟수로 나오는 단어 전체이다. $D \subseteq D_{=}$이다.

1. (올바른 괄호열)
   - (i) (쪼개기) $u, v \in D$이면 $aubv \in D$이다. 거꾸로 $\varepsilon$이 아닌 $w \in D$마다 $w = aubv$인 $u, v \in D$의 쌍이 정확히 하나 있다. 이때 $aub$는 $w$의 앞부분 가운데 $\varepsilon$이 아니고 높이가 $0$인 가장 짧은 것이다.
   - (ii) 변수가 $S$ 하나이고 규칙이 $S \to aSbS \mid \varepsilon$인 문법 $G_D$에서 $L(G_D) = D$이다.
   - (iii) $G_D$는 모든 변수에서 모호하지 않다. 특히 모호하지 않다.
2. (개수가 같은 단어)
   - (i) 변수가 $S$ 하나이고 규칙이 $S \to aSbS \mid bSaS \mid \varepsilon$인 문법 $G_{=}$에서 $L(G_{=}) = D_{=}$이다.
   - (ii) $G_{=}$는 모호하다. 단어 $abab$의 유도 나무가 둘 이상 있다.
3. (정규언어가 아니다) $D$와 $D_{=}$는 둘 다 정규언어가 아니다.

(1)(ii)와 (2)(i)에 의해 $D$와 $D_{=}$는 문맥자유언어이다.
:::

:::english
Words, $|w|$ and the number of occurrences $|w|_a$ of a letter are as in "languages and operations on languages"; prefixes and $w|_i$ are as in "string of symbols". Context-free grammars and $L(G)$ are as in "context-free grammar", and ambiguity is as in "ambiguous grammar". Let $\Sigma = \{a, b\}$ with $a \ne b$.

The **height** of a word $w \in \Sigma^*$ is $H(w) = |w|_a - |w|_b$. We have $H(\varepsilon) = 0$, $H(a) = 1$, $H(b) = -1$ and $H(uv) = H(u) + H(v)$. This is unrelated to the height of a derivation tree. Consider the two languages
$$
\begin{aligned}
D &= \{w \in \Sigma^* : H(w) = 0,\ H(u) \ge 0 \\
&\quad\ \text{for every prefix } u \text{ of } w\}, \\
D_{=} &= \{w \in \Sigma^* : H(w) = 0\}.
\end{aligned}
$$
Reading $a$ as an opening and $b$ as a closing parenthesis, the words of $D$ are called **balanced words**. $D_{=}$ consists of all words in which $a$ and $b$ occur equally often, and $D \subseteq D_{=}$.

1. (Balanced words)
   - (i) (Splitting) If $u, v \in D$ then $aubv \in D$. Conversely, for every $w \in D$ other than $\varepsilon$ there is exactly one pair $u, v \in D$ with $w = aubv$. Here $aub$ is the shortest prefix of $w$ that is not $\varepsilon$ and has height $0$.
   - (ii) The grammar $G_D$ with the single variable $S$ and the rules $S \to aSbS \mid \varepsilon$ satisfies $L(G_D) = D$.
   - (iii) $G_D$ is unambiguous at every variable. In particular it is unambiguous.
2. (Words with equal counts)
   - (i) The grammar $G_{=}$ with the single variable $S$ and the rules $S \to aSbS \mid bSaS \mid \varepsilon$ satisfies $L(G_{=}) = D_{=}$.
   - (ii) $G_{=}$ is ambiguous: the word $abab$ has at least two derivation trees.
3. (Not regular) Neither $D$ nor $D_{=}$ is a regular language.

By (1)(ii) and (2)(i), $D$ and $D_{=}$ are context-free languages.
:::

## 직관

단어를 왼쪽부터 읽으면서 $a$이면 한 칸 올라가고 $b$이면 한 칸 내려간다고 합시다. 다 읽었을 때 처음 높이로 돌아오면 $D_{=}$의 단어이고, 도중에 땅 아래로 내려간 적도 없으면 $D$의 단어입니다. 괄호로 읽으면 높이는 "열렸지만 아직 닫히지 않은 괄호의 수"이고, 땅 아래로 내려간다는 것은 열지 않은 괄호를 닫았다는 뜻입니다.

(1)(i)의 쪼개기는 첫 괄호의 짝을 찾는 것입니다. 첫 글자 $a$에서 높이 $1$로 올라간 뒤 처음으로 땅에 닿는 곳의 $b$가 그 짝입니다. 짝 사이에 있는 $u$는 높이 $1$ 아래로 내려가지 않으므로, 땅을 한 칸 올려 놓고 보면 그 자체로 올바른 괄호열입니다. 짝 뒤에 남은 $v$도 땅에서 시작해 땅에서 끝납니다. 처음 땅에 닿는 곳은 하나뿐이므로 쪼개는 방법도 하나뿐이고, 그래서 문법이 모호하지 않습니다.

$D_{=}$에서는 땅 아래로도 다닐 수 있습니다. $abab$를 쪼갤 때 첫 $a$의 짝으로 둘째 글자를 잡아도 되고 넷째 글자를 잡아도 됩니다. 뒤의 경우 사이의 $ba$는 땅 아래로 갔다가 돌아오는 단어이고, $D_{=}$에서는 허락됩니다. 그래서 나무가 둘입니다.

높이는 얼마든지 커질 수 있습니다. 상태가 유한 개인 오토마톤은 지금의 높이를 모두 구별해 기억할 수 없으므로 두 언어 가운데 어느 것도 알아보지 못합니다. 이것이 (3)입니다. 문법은 이런 기억 없이도 괄호의 짝을 한꺼번에 만들어 냅니다.

## 증명

:::idea
$w \ne \varepsilon$이면 높이가 처음 $0$으로 돌아오는 곳에서 자른다. 그 앞에서는 높이가 $0$이 되지 않고 한 번에 $1$씩만 바뀌므로 줄곧 한쪽에 있다. 단어의 길이에 대한 귀납법으로 문법이 모든 단어를 만든다는 것을 보인다.
:::

:::hint
$H(w|_j) = 0$인 가장 작은 $j \ge 1$을 잡고 $w|_j$의 첫 글자와 끝 글자를 보라.
:::

:::hint
$L(G) \subseteq D$는 규칙마다 확인하면 된다. $D$와 $a$, $b$를 규칙의 오른쪽에 넣은 것이 $D$에 드는지 보라.
:::

:::proof
[[context-free-grammar|문맥자유문법]], [[splitting-a-derivation|유도를 나누기]], [[ambiguous-grammar|모호한 문법]]의 번호를 각각 "CFG", "SD", "AG"를 붙여 인용한다. $H$는 $a$에서 $1$, $b$에서 $-1$인 함수에 대한 무게이므로 [[string-of-symbols|기호열]]의 (8)에 의해 $H(uv) = H(u) + H(v)$이다. 길이가 $n$인 단어 $w$에서 $0 \le i < n$이면 $H(w|_{i+1}) - H(w|_i)$는 $1$이거나 $-1$이다. 정수의 순서와 가장 작은 수는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7), (L3)으로 다루고, 귀납법은 [[mathematical-induction|수학적 귀납법]]이다.

**처음 돌아오는 곳.** $w \in D_{=}$이고 $w \ne \varepsilon$이라 하자. $H(w) = 0$이므로 $H(w|_j) = 0$이고 $1 \le j \le |w|$인 정수 $j$가 있고, 그 가운데 가장 작은 것을 $j$라 하자. $H(w|_1)$은 $1$이거나 $-1$이므로 $j \ge 2$이다.

첫 글자가 $a$이면 $1 \le i < j$인 모든 $i$에서 $H(w|_i) \ge 1$이다. $i = 1$이면 $H(a) = 1$이고, $H(w|_i) \ge 1$이고 $i + 1 < j$이면 $H(w|_{i+1}) \ge 0$이고 $0$이 아니므로 $H(w|_{i+1}) \ge 1$이다. $H(w|_{j-1}) \ge 1$이고 $H(w|_j) = 0$이므로 $j$번째 글자는 $b$이고 $H(w|_{j-1}) = 1$이다. 따라서 $w|_j = aub$이고 $H(u) = 0$이다. 첫 글자가 $b$이면 $a$와 $b$를 바꾼 같은 논증으로 $w|_j = bua$이고 $H(u) = 0$이다. 어느 경우에나 $w = w|_j\, v$로 쓰면 $H(v) = H(w) - H(w|_j) = 0$이다.

**(1)(i)** $u, v \in D$라 하자. $H(aubv) = 1 + 0 - 1 + 0 = 0$이다. 기호열의 (5)(iv)를 거듭 쓰면 $aubv$의 앞부분은 $\varepsilon$, $au'$, $aub$, $aubv'$ 가운데 하나이다($u'$은 $u$의, $v'$은 $v$의 앞부분). 높이는 차례로 $0$, $1 + H(u') \ge 1$, $0$, $H(v') \ge 0$이다. 따라서 $aubv \in D$이다.

거꾸로 $w \in D$이고 $w \ne \varepsilon$이라 하자. $H(w|_1) \ge 0$이므로 첫 글자는 $a$이고, 위에서 $w = aubv$, $H(u) = H(v) = 0$, $|aub| = j$이다. $u'$이 $u$의 앞부분이면 $au'$은 $w|_i$이고 $1 \le i < j$이므로 $H(u') = H(au') - 1 \ge 0$이다. $v'$이 $v$의 앞부분이면 $aubv'$은 $w$의 앞부분이므로 $H(v') = H(aubv') \ge 0$이다. 따라서 $u, v \in D$이다.

$w = a\tilde{u}b\tilde{v}$이고 $\tilde{u}, \tilde{v} \in D$라 하자. 앞에서 본 것에 의해 $a\tilde{u}b$보다 짧고 $\varepsilon$이 아닌 앞부분은 높이가 $1$ 이상이고 $H(a\tilde{u}b) = 0$이다. 따라서 $|a\tilde{u}b| = j$이고, $w|_j$가 같으므로 $\tilde{u} = u$, $\tilde{v} = v$이다.

**(1)(ii)** $K_S = D$로 두면 $\{a\}D\{b\}D \subseteq D$이고 $\varepsilon \in D$이므로 SD (4)에 의해 $L(G_D) \subseteq D$이다. $w \in D$이면 $w \in L(G_D)$임을 길이에 대한 귀납법으로 보인다. $w = \varepsilon$이면 규칙 $S \to \varepsilon$을 쓴다. 아니면 (i)에 의해 $w = aubv$이고 $u$, $v$는 $w$보다 짧은 $D$의 단어이므로 귀납 가정에 의해 $L(G_D)$의 원소이다. SD (3)과 CFG (3)에 의해 $w \in L_{aSbS}(G_D) \subseteq L(G_D)$이다.

**(1)(iii)** AG (2)의 두 조건을 본다. $L_\varepsilon(G_D) = \{\varepsilon\}$이고 $L_{aSbS}(G_D)$의 단어는 $a$로 시작하므로 (a)가 성립한다. $aubv = au'bv'$이고 $u, v, u', v' \in L_S(G_D) = D$이면 (i)에 의해 $u = u'$, $v = v'$이므로 (b)가 성립한다.

**(2)(i)** $K_S = D_{=}$로 두면 $u, v \in D_{=}$일 때 $H(aubv) = H(buav) = 0$이고 $\varepsilon \in D_{=}$이므로 SD (4)에 의해 $L(G_{=}) \subseteq D_{=}$이다. 거꾸로는 (1)(ii)처럼 길이에 대한 귀납법으로 보인다. $w \in D_{=}$이고 $w \ne \varepsilon$이면 처음 돌아오는 곳에서 잘라 $w = aubv$이거나 $w = buav$이고 $u, v \in D_{=}$는 $w$보다 짧다.

**(2)(ii)** $r = (S, aSbS)$, $q = (S, bSaS)$, $e = (S, \varepsilon)$으로 두면
$$
\begin{gathered}
\bar{r}\,\bar{a}\,\bar{e}\,\bar{b}\,(\bar{r}\,\bar{a}\,\bar{e}\,\bar{b}\,\bar{e}), \\
\bar{r}\,\bar{a}\,(\bar{q}\,\bar{b}\,\bar{e}\,\bar{a}\,\bar{e})\,\bar{b}\,\bar{e}
\end{gathered}
$$
는 [[derivation-tree|유도 나무]]의 (1)에 의해 뿌리 변수가 $S$인 유도 나무이고, 셋째 기호가 $\bar{e}$와 $\bar{q}$로 다르다. 수확은 둘 다 $abab$이다(괄호는 자식 나무를 보이려고 적었다).

**(3)** $n \ge 0$이면 $a^n b^n$의 앞부분은 $a^i$($0 \le i \le n$)이거나 $a^n b^j$($0 \le j \le n$)이고, 높이는 $i \ge 0$이거나 $n - j \ge 0$이다. $H(a^n b^n) = 0$이므로 $a^n b^n \in D \subseteq D_{=}$이다. $m \ne n$이면 $H(a^m b^n) = m - n \ne 0$이므로 $a^m b^n$은 $D_{=}$의 원소가 아니고 $D$의 원소도 아니다. [[languages-that-are-not-regular|정규언어가 아닌 언어]]의 (1)에 의해 $D$와 $D_{=}$는 정규언어가 아니다.
:::

## 예시와 반례

:::example[aabbab 를 쪼개기]
$w = aabbab$의 앞부분의 높이를 차례로 적으면 다음과 같습니다.

| 길이 | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|---|
| 높이 | $0$ | $1$ | $2$ | $1$ | $0$ | $1$ | $0$ |

처음 $0$으로 돌아오는 곳은 길이 $4$입니다. $w|_4 = aabb = a \cdot ab \cdot b$이므로 $u = ab$, $v = ab$이고, 둘 다 다시 $a \cdot \varepsilon \cdot b \cdot \varepsilon$로 쪼개집니다. 괄호로 쓰면 $w$는 `(())()`이고, $u$는 첫 괄호 쌍의 안쪽 `()`, $v$는 뒤에 남은 `()`입니다.
:::

:::example[길이가 짧은 올바른 괄호열]
(1)(i)로 길이가 짧은 것부터 만들어 봅시다. 길이 $0$은 $\varepsilon$, 길이 $2$는 $ab$뿐입니다. 길이 $4$는 $u$와 $v$의 길이의 합이 $2$이므로 $a \cdot \varepsilon \cdot b \cdot ab = abab$와 $a \cdot ab \cdot b \cdot \varepsilon = aabb$입니다. 길이 $6$은 길이의 합이 $4$인 $(u, v)$에서 $2 + 1 + 2 = 5$개이고
$$
\begin{gathered}
ababab,\ abaabb,\ aabbab, \\
aababb,\ aaabbb
\end{gathered}
$$
입니다.
:::

:::counterexample[개수는 같지만 올바르지 않은 괄호열]
$ba$는 $a$와 $b$가 한 번씩 나오므로 $D_{=}$의 단어이지만, 앞부분 $b$의 높이가 $-1$이므로 $D$의 단어가 아닙니다. $abba$도 그렇습니다. 앞부분 $abb$의 높이가 $-1$입니다. 개수가 같다는 것만으로는 괄호의 짝이 맞지 않습니다.
:::

:::counterexample[규칙의 끝에 S 를 빠뜨린 문법]
규칙이 $S \to aSb \mid \varepsilon$이면 $a^n b^n$만 만들어지므로 $abab \in D$가 빠집니다. 규칙 $S \to aSbS$의 둘째 $S$는 첫 괄호 쌍이 닫힌 뒤에 이어지는 부분을 만드는 데 필요합니다.
:::

## 확인 질문

:::check[규칙이 S → SS | aSb | ε 인 문법도 D 를 만들까요? 모호할까요?]
만듭니다. $\{a\}D\{b\} \subseteq D$이고 $DD \subseteq D$이므로 만들어지는 단어는 $D$에 듭니다. 거꾸로 $aubv$는 $S \Rightarrow SS \Rightarrow aSbS$로 시작해 만들 수 있습니다. 그러나 모호합니다. $\varepsilon$만 해도 $S \to \varepsilon$을 바로 쓴 나무와 $S \to SS$를 쓴 뒤 둘 다 $\varepsilon$으로 바꾼 나무가 있습니다.
:::

:::check[D 의 단어를 거꾸로 읽고 a 와 b 를 서로 바꾸면 다시 D 의 단어일까요?]
그렇습니다. $w \in D$이고 바꾼 단어를 $w'$이라 하면 $H(w') = 0$입니다. $w = xy$에서 $y$를 거꾸로 읽고 바꾼 것이 $w'$의 앞부분이고, 그 높이는 $-H(y) = H(x) - H(w) = H(x) \ge 0$입니다. 괄호열을 거울에 비춘 것과 같습니다.
:::
