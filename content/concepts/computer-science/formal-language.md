---
title: 언어와 언어의 연산
title_en: Languages and Operations on Languages
aliases: [형식언어, 단어, 글자, 알파벳, 언어의 이어 붙이기, 언어의 거듭제곱, 언어의 별, 클리니 별, 클레이니 별, 부분단어, 끝부분, formal language, word, letter, concatenation of languages, Kleene star, Kleene plus, factor, suffix]
kind: definition
field: computer-science
msc: ["68Q45", "68R15"]
level: undergrad
summary: 유한집합 Σ 위의 기호열을 단어라 하고, 단어의 집합을 Σ 위의 언어라 한다. 두 언어의 이어 붙이기, 거듭제곱, 별과 L⁺ 를 정의하고, 거듭제곱과 별의 원소가 언어의 단어를 유한 개 차례로 이어 붙인 것임을, 별이 빈 단어를 갖고 이어 붙이기에 닫힌 언어 가운데 L 을 포함하는 가장 작은 것임을 보인다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, family-of-sets, prime-number, well-ordering-principle, mathematical-induction, recursion-theorem, prime-power-divisors, string-of-symbols, strings-over-countable-alphabet-are-countable]
sources:
  - ref: wingbrant-regular-languages-derivatives
    loc: "1.1절, Definition 2 (문자열), p.4, Definition 7–9 (부분 문자열, 앞부분, 끝부분), p.6; 1.2절, Definition 10 (언어), p.6, Definition 11 (이어 붙이기), p.7, Definition 12 (거듭제곱), pp.7–8, Theorem 3 의 식 (1.17), p.7, Definition 13 (별), p.8; 1.3절, Theorem 5, p.8"
    checked: original
    note: "출처는 별을 귀납적으로, 곧 빈 문자열을 갖고 오른쪽에 L 의 문자열을 붙이는 것에 닫힌 것으로 정의하고 Theorem 5 에서 거듭제곱의 합집합과 같다는 것을 보인다. 이 항목은 거듭제곱의 합집합을 정의로 삼고 (4)에서 닫힌 가장 작은 언어임을 보인다. 출처는 언어의 별을 Σ* 와 같은 별 기호로 쓰고 이 항목은 별표 ⋆ 로 구별해 쓴다. 출처의 문자열 정의(Definition 2)는 따르지 않고 이 사이트의 기호열을 쓴다. 공집합과 이어 붙이면 공집합이라는 것은 출처의 식 (1.17)이다."
  - ref: moore-automata-languages-grammars
    loc: "1절, p.2 (유한 문자열 전체 A* 와 언어), p.4 (이어 붙이기 L₁L₂); 2절, p.6 (별)"
    checked: original
    note: "출처는 p.6 에서 별을 L 의 문자열 t 개(t ≥ 0)를 이어 붙인 것 전체로 정의하고, 이어 붙이는 문자열들이 서로 달라도 된다는 것을 짚는다. 이 항목의 (1)과 반례 '같은 단어만 되풀이하는 것과 언어의 거듭제곱'이 그것이다."
  - ref: mathlib4-formal-languages
    loc: "Mathlib/Computability/Language.lean:140 (mem_mul), 146 (mem_kstar), 197 (mem_kstar_iff_exists_nonempty), 248 (mem_pow), 261 (kstar_eq_iSup_pow)"
    checked: original
    note: "(1)은 mem_pow 와 kstar_eq_iSup_pow 에 해당하고, (3)은 별의 원소를 빈 단어가 아닌 단어들로 이어 붙일 수 있다는 mem_kstar_iff_exists_nonempty 와 가까운 꼴이다."
  - ref: bousquet-melou-rational-algebraic-series
    loc: "2.3절, p.6 (알파벳, 단어, 글자의 횟수, 언어의 곱과 별)"
    checked: original
    note: "글자 a 가 단어에 나오는 횟수를 |u| 에 아래첨자 a 를 붙여 쓰는 것과, 별을 거듭제곱 전체의 합집합으로 정의하는 것이 이 항목과 같다. 출처는 알파벳을 유한집합으로 둔다."
  - ref: afp-formal-languages
    loc: "Regular_Set.thy:11 (conc), 26 (lang_pow), 36 (star), 197 (append_in_starI), 273 (star_conv_concat), 317 (star_image_single)"
    checked: original
    note: "별을 거듭제곱의 합집합으로 정의한다. 거듭제곱은 L 을 왼쪽에 붙여 정하고, 이 항목은 오른쪽에 붙여 정한다. star_conv_concat 은 (1)의 별에 대한 문장, star_image_single 은 (2)(i)의 별에 대한 문장, append_in_starI 는 별이 이어 붙이기에 닫혀 있다는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합의 연산은 [[set-operations|집합의 연산]], 집합족의 합집합은 [[family-of-sets|집합족]], 유한집합과 원소의 개수는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 기호열, $X^*$, 길이, 빈 기호열 $\varepsilon$, 이어 붙이기와 그 줄임 $st$, 앞부분, 나오는 횟수는 [[string-of-symbols|기호열]]의 것이다.

**알파벳과 단어.** 이 강의에서 **알파벳**(alphabet)은 유한집합이고 그 원소를 **글자**(letter)라 한다. 공집합도 알파벳으로 허락한다. $\Sigma$가 알파벳일 때 $\Sigma$ 위의 기호열, 곧 $\Sigma^*$의 원소를 $\Sigma$ 위의 **단어**(word)라 하고, $\varepsilon$을 빈 단어라고도 부른다. 단어 $w$의 길이를 $|w|$로, 글자 $a$가 $w$에 나오는 횟수를 $|w|_a$로 쓴다. 글자 $a_1, \dots, a_n$을 붙여 쓴 $a_1 a_2 \cdots a_n$은 단어 $\langle a_1, \dots, a_n \rangle$을 뜻하고, 특히 길이가 $1$인 단어 $\langle a \rangle$도 뜻이 분명하면 $a$로 쓴다.

**차례로 이어 붙이기.** 단어의 유한 열 $w_1, \dots, w_n$($n \ge 0$)은 집합 $\Sigma^*$ 위의 기호열이다. 기호열의 (7)에 의해 빈 열에는 $\varepsilon$을, $w_1, \dots, w_n, w_{n+1}$에는 $(w_1 \cdots w_n) w_{n+1}$을 대응시키는 함수가 하나로 정해지고, 그 값을 $w_1 w_2 \cdots w_n$으로 쓴다. 모든 항이 $w$인 길이 $n$인 열에서의 값을 $w^n$으로 쓴다. 곧 $w^0 = \varepsilon$이고 $w^{n+1} = w^n w$이다.

**부분단어.** $u, w \in \Sigma^*$에 대하여 $w = xuy$인 $x, y \in \Sigma^*$가 있으면 $w$가 $u$를 **품는다**고 하고 $u$를 $w$의 **부분단어**(factor)라 한다. $w = xu$인 $x \in \Sigma^*$가 있으면 $u$를 $w$의 **끝부분**(suffix)이라 한다.

**언어.** $\Sigma^*$의 부분집합을 $\Sigma$ 위의 **언어**(language)라 한다. 언어 $L$의 여집합은 $\Sigma^* - L$이다. $\Sigma$ 위의 언어 $L$, $M$의 **이어 붙이기**(concatenation)는
$$
LM = \{st : s \in L,\ t \in M\}
$$
이다. **거듭제곱** $L^n$($n \ge 0$)은 [[recursion-theorem|재귀 정리]]에 의해
$$
L^0 = \{\varepsilon\}, \qquad L^{n+1} = L^n L
$$
로 정한다. $L$의 **별**(Kleene star) $L^{\star}$와 $L^{+}$는
$$
\begin{aligned}
L^{\star} &= \bigcup \{L^n : n \in \mathbb{Z},\ n \ge 0\}, \\
L^{+} &= \bigcup \{L^n : n \in \mathbb{Z},\ n \ge 1\}
\end{aligned}
$$
이다. 언어의 별 $L^{\star}$와, 집합 $X$ 위의 기호열 전체 $X^*$는 다른 기호이다.

다음이 성립한다. 아래에서 $\Sigma$는 알파벳이고 $L$은 $\Sigma$ 위의 언어이다.

1. (거듭제곱과 별의 원소) $n \ge 0$일 때 단어 $w$가 $L^n$의 원소인 것은 정확히 $w = w_1 w_2 \cdots w_n$이고 모든 $w_i$가 $L$의 원소인 길이 $n$인 열 $w_1, \dots, w_n$이 있을 때이다. 따라서 $w \in L^{\star}$인 것은 정확히 어떤 $n \ge 0$에 대해, $w \in L^{+}$인 것은 정확히 어떤 $n \ge 1$에 대해 그런 열이 있을 때이다. 특히 $L^{\star} = \{\varepsilon\} \cup L^{+}$이고, $\varepsilon \in L^{+}$인 것은 정확히 $\varepsilon \in L$일 때이다.
2. (글자와 길이)
   - (i) 글자 하나로 된 단어 전체의 언어 $\{a : a \in \Sigma\}$의 $n$제곱은 길이가 $n$인 단어 전체의 집합이고, 별은 $\Sigma^*$이다.
   - (ii) 길이가 $n$인 단어 전체의 집합은 원소를 $|\Sigma|^n$개 갖는 유한집합이다($n \ge 0$).
   - (iii) $N \ge 0$이 정수이면 길이가 $N$ 이하인 단어 전체의 집합은 유한집합이다. $L$이 유한집합인 것은 정확히 모든 $w \in L$에서 $|w| \le N$인 정수 $N \ge 0$이 있을 때이다.
3. (첫 조각 떼기) $w \in L^{\star}$이고 $w \ne \varepsilon$이면 $w = uv$인 $u \in L - \{\varepsilon\}$과 $v \in L^{\star}$가 있다.
4. (가장 작은 것) $L \subseteq L^{\star}$이고 $\varepsilon \in L^{\star}$이며, $u, v \in L^{\star}$이면 $uv \in L^{\star}$이다. $K \subseteq \Sigma^*$가 $L \subseteq K$, $\varepsilon \in K$이고 $u, v \in K$일 때 늘 $uv \in K$이면 $L^{\star} \subseteq K$이다.
5. (이어 붙인 것의 계산) $w_1, \dots, w_n$이 단어의 열이고 $0 \le m \le n$이며 $w$가 단어, $k, l \ge 0$이 정수라 하자.
   - (i) $(w_1 \cdots w_m)(w_{m+1} \cdots w_n) = w_1 \cdots w_n$이다.
   - (ii) $|w_1 \cdots w_n| = |w_1| + \dots + |w_n|$이고, 모든 글자 $a$에서 $|w_1 \cdots w_n|_a = |w_1|_a + \dots + |w_n|_a$이다($n = 0$이면 오른쪽은 $0$이다). 특히 모든 $i$에서 $|w_i| \le |w_1 \cdots w_n|$이다.
   - (iii) $w^{k+l} = w^k w^l$이고 $|w^k| = k|w|$이다.
   - (iv) 모든 $w_i$가 길이 $1$인 단어 $\langle a_i \rangle$이면 $w_1 \cdots w_n = \langle a_1, \dots, a_n \rangle$이다.
6. (빈 언어와 빈 단어) $\emptyset L = L \emptyset = \emptyset$이고 $\{\varepsilon\} L = L \{\varepsilon\} = L$이다. $n \ge 1$이면 $\emptyset^n = \emptyset$이다. $\emptyset^{\star} = \{\varepsilon\}^{\star} = \{\varepsilon\}$이고 $\emptyset^{+} = \emptyset$이다. $\Sigma = \emptyset$이면 $\Sigma^* = \{\varepsilon\}$이고 $\Sigma$ 위의 언어는 $\emptyset$과 $\{\varepsilon\}$ 둘뿐이다.
:::

:::english
Set operations, unions of families, finite sets and numbers of elements are as in the cited entries. Strings, $X^*$, length, the empty string $\varepsilon$, concatenation and its abbreviation $st$, prefixes and numbers of occurrences are as in "string of symbols".

**Alphabets and words.** In this course an **alphabet** is a finite set, and its elements are called **letters**. The empty set is allowed as an alphabet. If $\Sigma$ is an alphabet, a string over $\Sigma$, that is, an element of $\Sigma^*$, is called a **word** over $\Sigma$, and $\varepsilon$ is also called the empty word. The length of a word $w$ is written $|w|$, and the number of occurrences of a letter $a$ in $w$ is written $|w|_a$. Letters written side by side, $a_1 a_2 \cdots a_n$, denote the word $\langle a_1, \dots, a_n \rangle$; in particular the word $\langle a \rangle$ of length $1$ is also written $a$ when the meaning is clear.

**Concatenation of several words.** A finite sequence $w_1, \dots, w_n$ ($n \ge 0$) of words is a string over the set $\Sigma^*$. By (7) of "string of symbols" there is a unique function sending the empty sequence to $\varepsilon$ and $w_1, \dots, w_n, w_{n+1}$ to $(w_1 \cdots w_n) w_{n+1}$; its value is written $w_1 w_2 \cdots w_n$. Its value at the sequence of length $n$ all of whose terms are $w$ is written $w^n$. Thus $w^0 = \varepsilon$ and $w^{n+1} = w^n w$.

**Factors.** For $u, w \in \Sigma^*$, if $w = xuy$ for some $x, y \in \Sigma^*$, we say that $w$ **contains** $u$ and call $u$ a **factor** of $w$. If $w = xu$ for some $x \in \Sigma^*$, then $u$ is called a **suffix** of $w$.

**Languages.** A subset of $\Sigma^*$ is called a **language** over $\Sigma$. The complement of a language $L$ is $\Sigma^* - L$. The **concatenation** of languages $L$, $M$ over $\Sigma$ is
$$
LM = \{st : s \in L,\ t \in M\}.
$$
The **powers** $L^n$ ($n \ge 0$) are defined by the recursion theorem as
$$
L^0 = \{\varepsilon\}, \qquad L^{n+1} = L^n L.
$$
The **Kleene star** $L^{\star}$ of $L$ and $L^{+}$ are
$$
\begin{aligned}
L^{\star} &= \bigcup \{L^n : n \in \mathbb{Z},\ n \ge 0\}, \\
L^{+} &= \bigcup \{L^n : n \in \mathbb{Z},\ n \ge 1\}.
\end{aligned}
$$
The star $L^{\star}$ of a language and the set $X^*$ of all strings over a set $X$ are different notations.

The following hold. Below, $\Sigma$ is an alphabet and $L$ is a language over $\Sigma$.

1. (Elements of powers and stars) For $n \ge 0$, a word $w$ is in $L^n$ exactly when there is a sequence $w_1, \dots, w_n$ of length $n$ with $w = w_1 w_2 \cdots w_n$ and every $w_i$ in $L$. Hence $w \in L^{\star}$ exactly when there is such a sequence for some $n \ge 0$, and $w \in L^{+}$ exactly when there is one for some $n \ge 1$. In particular $L^{\star} = \{\varepsilon\} \cup L^{+}$, and $\varepsilon \in L^{+}$ exactly when $\varepsilon \in L$.
2. (Letters and length)
   - (i) The $n$-th power of the language $\{a : a \in \Sigma\}$ of all one-letter words is the set of all words of length $n$, and its star is $\Sigma^*$.
   - (ii) The set of all words of length $n$ is a finite set with $|\Sigma|^n$ elements ($n \ge 0$).
   - (iii) For an integer $N \ge 0$, the set of all words of length at most $N$ is finite. $L$ is finite exactly when there is an integer $N \ge 0$ with $|w| \le N$ for all $w \in L$.
3. (Splitting off the first piece) If $w \in L^{\star}$ and $w \ne \varepsilon$, then $w = uv$ for some $u \in L - \{\varepsilon\}$ and $v \in L^{\star}$.
4. (The smallest one) $L \subseteq L^{\star}$, $\varepsilon \in L^{\star}$, and $uv \in L^{\star}$ whenever $u, v \in L^{\star}$. If $K \subseteq \Sigma^*$ satisfies $L \subseteq K$, $\varepsilon \in K$, and $uv \in K$ whenever $u, v \in K$, then $L^{\star} \subseteq K$.
5. (Computing with concatenations) Let $w_1, \dots, w_n$ be a sequence of words, $0 \le m \le n$, $w$ a word, and $k, l \ge 0$ integers.
   - (i) $(w_1 \cdots w_m)(w_{m+1} \cdots w_n) = w_1 \cdots w_n$.
   - (ii) $|w_1 \cdots w_n| = |w_1| + \dots + |w_n|$, and $|w_1 \cdots w_n|_a = |w_1|_a + \dots + |w_n|_a$ for every letter $a$ (the right-hand sides are $0$ if $n = 0$). In particular $|w_i| \le |w_1 \cdots w_n|$ for every $i$.
   - (iii) $w^{k+l} = w^k w^l$ and $|w^k| = k|w|$.
   - (iv) If every $w_i$ is the word $\langle a_i \rangle$ of length $1$, then $w_1 \cdots w_n = \langle a_1, \dots, a_n \rangle$.
6. (The empty language and the empty word) $\emptyset L = L \emptyset = \emptyset$ and $\{\varepsilon\} L = L \{\varepsilon\} = L$. If $n \ge 1$ then $\emptyset^n = \emptyset$. We have $\emptyset^{\star} = \{\varepsilon\}^{\star} = \{\varepsilon\}$ and $\emptyset^{+} = \emptyset$. If $\Sigma = \emptyset$, then $\Sigma^* = \{\varepsilon\}$ and the only languages over $\Sigma$ are $\emptyset$ and $\{\varepsilon\}$.
:::

## 직관

"$0$과 $1$로 된 문자열 가운데 이진 표기로 읽어 $3$의 배수가 되는 것"을 생각해 봅시다. 이런 조건은 문자열마다 "예"나 "아니요"로 답합니다. "예"인 문자열을 모두 모으면 집합 하나가 되고, 그 집합을 알면 조건을 아는 것과 같습니다. 그래서 단어에 관한 질문을 단어의 집합으로 다루고, 그 집합을 언어라 부릅니다. 글자, 단어, 언어라는 말은 비유입니다. 여기서 언어는 뜻이나 문법이 없어도 되는, 단어의 아무 집합입니다.

언어는 집합이므로 합집합, 교집합, 여집합을 그대로 쓸 수 있습니다. 여기에 단어를 이어 붙이는 연산이 더해집니다. $LM$은 앞쪽을 $L$에서, 뒤쪽을 $M$에서 가져와 이어 붙인 단어 전체입니다. $L^n$은 $L$의 단어를 $n$번 가져와 이어 붙인 것인데, 번마다 다른 단어를 가져와도 됩니다. 별 $L^{\star}$는 가져오는 횟수를 정하지 않은 것이고, 한 번도 가져오지 않는 것도 허락하므로 $\varepsilon$이 늘 들어 있습니다.

블록 장난감에 견주면 $L$은 가지고 있는 블록의 종류이고, 종류마다 블록이 얼마든지 있습니다. $L^{\star}$는 블록을 한 줄로 이어 만들 수 있는 모양 전체입니다. (4)는 이것을 뒤집어 말합니다. 아무것도 놓지 않은 것과 블록 하나를 놓은 것을 갖고, 두 모양을 이으면 다시 그 안에 드는 모음은 만들 수 있는 모양을 모두 갖습니다.

## 성질의 증명

:::proof
정수의 계산과 순서는 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), [[prime-number]]의 (Z1)로 하고, 귀납법은 [[mathematical-induction|수학적 귀납법]]이다. (5), (1), (2), (4), (3), (6)의 순서로 보인다.

**(5)** (i) $m$을 고정하고 $n \ge m$에 대한 귀납법으로 보인다. $n = m$이면 뒤의 열이 빈 열이고 기호열의 (3)(ii)에 의해 $(w_1 \cdots w_m)\varepsilon = w_1 \cdots w_m$이다. $n$에서 성립하면 기호열의 (3)(iii)의 결합법칙에 의해
$$
\begin{aligned}
&(w_1 \cdots w_m)(w_{m+1} \cdots w_{n+1}) \\
&= (w_1 \cdots w_m)\bigl((w_{m+1} \cdots w_n) w_{n+1}\bigr) \\
&= \bigl((w_1 \cdots w_m)(w_{m+1} \cdots w_n)\bigr) w_{n+1} \\
&= (w_1 \cdots w_n) w_{n+1} = w_1 \cdots w_{n+1}
\end{aligned}
$$
이다.

(ii) $n = 0$이면 $|\varepsilon| = 0$이고 $|\varepsilon|_a = 0$이다. 기호열의 (3)(i)과 (8)에 의해 $|(w_1 \cdots w_n)w_{n+1}| = |w_1 \cdots w_n| + |w_{n+1}|$이고 $|\cdot|_a$도 같으므로 $n$에 대한 귀납법으로 나온다. 길이는 $0$ 이상이므로 합의 한 항은 합 이하이다.

(iii) 모든 항이 $w$인 길이 $k + l$인 열에 (i)을 $m = k$로 쓰면 $w^k w^l = w^{k+l}$이다. $|w^k| = k|w|$는 (ii)에서 나온다.

(iv) $n = 0$이면 두 쪽이 $\varepsilon$이다. $w_1 \cdots w_n = \langle a_1, \dots, a_n \rangle$이면 기호열의 (3)(vi)에 의해 $(w_1 \cdots w_n)\langle a_{n+1} \rangle = \langle a_1, \dots, a_{n+1} \rangle$이다.

**(1)** $n$에 대한 귀납법으로 보인다. 길이가 $0$인 열은 빈 열뿐이고 그 값은 $\varepsilon$이므로 $n = 0$일 때 맞다. $n$에서 성립한다고 하자. $w \in L^{n+1} = L^n L$인 것은 정확히 $w = u w_{n+1}$인 $u \in L^n$과 $w_{n+1} \in L$이 있을 때이고, 귀납 가정에 의해 이것은 정확히 $L$의 원소의 열 $w_1, \dots, w_n, w_{n+1}$로 $w = (w_1 \cdots w_n) w_{n+1}$일 때이다. $L^{\star}$와 $L^{+}$에 관한 문장은 [[family-of-sets|집합족]]의 (9)와 이것에서 나온다. $L^{\star}$는 $L^0 = \{\varepsilon\}$과 $L^{+}$의 합집합이다. $\varepsilon \in L$이면 $\varepsilon \in L^1 \subseteq L^{+}$이다($L^1 = \{\varepsilon\}L = L$). 거꾸로 $\varepsilon = w_1 \cdots w_n$이고 $n \ge 1$이며 모든 $w_i \in L$이면 (5)(ii)에 의해 $|w_1| = 0$이므로 $w_1 = \varepsilon \in L$이다.

**(2)** (i) (1)과 (5)(iv)에 의해 $\{a : a \in \Sigma\}^n$의 원소는 정확히 $\langle a_1, \dots, a_n \rangle$($a_i \in \Sigma$) 꼴의 단어이고, 기호열의 (2)에 의해 이것은 길이가 $n$인 단어 전체이다. 모든 단어는 어떤 $n \ge 0$에 대해 길이가 $n$이므로 별은 $\Sigma^*$이다.

(ii) [[strings-over-countable-alphabet-are-countable|가산 알파벳 위의 기호열]]의 (4)이다. 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 정수의 거듭제곱이고 $0^0 = 1$이다.

(iii) $N = 0$이면 $\{\varepsilon\}$이다. 길이가 $N + 1$ 이하인 단어 전체는 길이가 $N$ 이하인 단어 전체와 길이가 $N + 1$인 단어 전체의 합집합이므로, 귀납 가정과 (ii), [[disjoint-union-count|합집합의 원소의 개수]]의 (3)에 의해 유한집합이다. 모든 $w \in L$에서 $|w| \le N$이면 $L$은 이 유한집합의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다. 거꾸로 $L$이 원소를 $n$개 가지면 [[injective-surjective-bijective|전단사]] $h : \{1, \dots, n\} \to L$이 있다. $N = |h(1) h(2) \cdots h(n)|$으로 두면 (5)(ii)에 의해 모든 $i$에서 $|h(i)| \le N$이고, $L$의 원소는 모두 어떤 $h(i)$이다.

**(4)** $\varepsilon \in L^0$이고 $L = L^1$이므로 앞의 두 가지는 맞다. $u, v \in L^{\star}$이면 (1)에 의해 $L$의 원소의 열로 $u = u_1 \cdots u_m$, $v = v_1 \cdots v_n$이고, (5)(i)에 의해 $uv = u_1 \cdots u_m v_1 \cdots v_n \in L^{m+n} \subseteq L^{\star}$이다. $K$가 진술의 조건을 만족한다고 하자. $L^0 = \{\varepsilon\} \subseteq K$이고, $L^n \subseteq K$이면 $L^{n+1}$의 원소는 $K$의 두 원소를 이어 붙인 것이므로 $L^{n+1} \subseteq K$이다. 따라서 모든 $n \ge 0$에서 $L^n \subseteq K$이고 집합족의 (2)(i)에 의해 $L^{\star} \subseteq K$이다.

**(3)** (1)에 의해 $L$의 원소의 열로 $w = w_1 \cdots w_n$이다. 모든 $w_i$가 $\varepsilon$이면 (5)(ii)에 의해 $|w| = 0$이 되어 $w \ne \varepsilon$에 어긋난다. 그러므로 $w_i \ne \varepsilon$인 $i$가 있고, 그 가운데 가장 작은 것을 $i$라 하자(정렬 원리). $j < i$이면 $w_j = \varepsilon$이므로 (5)(ii)에 의해 $w_1 \cdots w_{i-1} = \varepsilon$이고 $w_1 \cdots w_i = \varepsilon w_i = w_i$이다. $u = w_i$, $v = w_{i+1} \cdots w_n$이라 하면 (5)(i)에 의해 $w = uv$이고 (1)에 의해 $v \in L^{\star}$이다.

**(6)** $\emptyset L$과 $L \emptyset$의 원소를 만들려면 $\emptyset$의 원소가 있어야 하므로 둘 다 $\emptyset$이다. 기호열의 (3)(ii)에 의해 $\{\varepsilon\}L = \{\varepsilon s : s \in L\} = L$이고 $L\{\varepsilon\} = L$이다. $n \ge 1$이면 $\emptyset^n = \emptyset^{n-1}\emptyset = \emptyset$이다. 따라서 $\emptyset^{+} = \emptyset$이고 (1)에 의해 $\emptyset^{\star} = \{\varepsilon\}$이다. $\{\varepsilon\}^n$은 (1)에 의해 $\varepsilon$만 이어 붙인 것이므로 $\{\varepsilon\}$이고, $\{\varepsilon\}^{\star} = \{\varepsilon\}$이다. $\Sigma = \emptyset$이면 길이가 $1$ 이상인 단어의 첫째 글자가 있을 수 없으므로 $\Sigma^* = \{\varepsilon\}$이고, 원소가 하나인 집합의 부분집합은 $\emptyset$과 자기 자신이다.
:::

## 예시와 반례

:::example[두 언어를 이어 붙이기]
$\Sigma = \{a, b\}$, $L = \{a, ab\}$, $M = \{\varepsilon, b\}$라 합시다. $L$에서 하나, $M$에서 하나를 가져와 이으면
$$
\begin{aligned}
a \cdot \varepsilon &= a, & a \cdot b &= ab, \\
ab \cdot \varepsilon &= ab, & ab \cdot b &= abb
\end{aligned}
$$
이므로 $LM = \{a, ab, abb\}$입니다. 여기서 점은 이어 붙이는 자리를 보이려고 적은 것입니다. 가져오는 방법은 네 가지이지만 $ab$가 두 번 나와 원소는 셋입니다. 순서를 바꾼 $ML = \{a, ab, ba, bab\}$는 다른 언어입니다.
:::

:::example[별의 원소 나열하기]
같은 $L = \{a, ab\}$에서 $L^0 = \{\varepsilon\}$, $L^1 = \{a, ab\}$이고
$$
L^2 = \{aa, aab, aba, abab\}
$$
입니다. $L^{\star}$의 원소를 길이가 짧은 것부터 적으면
$$
\varepsilon,\ a,\ aa,\ ab,\ aaa,\ aab,\ aba,\ \dots
$$
입니다. $\varepsilon$이 아닌 원소는 모두 $a$로 시작하고 $bb$를 품지 않습니다. 조각마다 $b$ 앞에 $a$가 있기 때문입니다.
:::

:::counterexample[같은 단어만 되풀이하는 것과 언어의 거듭제곱]
$L = \{a, b\}$이면 $L^2 = \{aa, ab, ba, bb\}$입니다. $\{w^2 : w \in L\} = \{aa, bb\}$와 다릅니다. $L^2$을 만들 때 첫째 조각과 둘째 조각은 서로 다른 단어여도 됩니다.
:::

:::counterexample[L⁺ 와 별에서 빈 단어를 뺀 것]
$L = \{\varepsilon, a\}$이면 $\varepsilon \in L$이므로 (1)에 의해 $\varepsilon \in L^{+}$입니다. 따라서 $L^{+}$는 $L^{\star} - \{\varepsilon\}$과 같지 않고, 이 $L$에서는 $L^{+} = L^{\star}$입니다. $L^{+}$는 "조각을 하나 이상 쓴다"는 것이지 "빈 단어가 아니다"는 것이 아닙니다.
:::

:::remark[다른 강의의 단어, 낱말, 언어]
부호 이론의 단어는 유한체 $F$의 원소를 $n$개 늘어놓은 것이고, 자유군의 낱말은 글자와 그 역을 나타내는 기호를 늘어놓은 것입니다. 모두 어떤 집합의 원소를 유한 개 늘어놓은 것이라는 점은 같습니다. 수리논리 입문의 "1차 논리의 언어"는 기호의 집합을 가리키므로 여기의 언어와 다른 뜻입니다.
:::

## 확인 질문

:::check[언어 {aa, aaa} 의 별에 들지 않는, 글자 a 로만 된 단어는 무엇일까요?]
$a$ 하나뿐입니다. $\varepsilon = a^0$은 별의 원소입니다. $n \ge 2$가 짝수이면 $a^n$은 $aa$를 $n/2$번 이은 것이고, $n \ge 3$이 홀수이면 $aaa$ 하나 뒤에 $aa$를 $(n-3)/2$번 이은 것입니다. $a$는 길이가 $1$인데, 조각을 하나 이상 쓰면 (5)(ii)에 의해 길이가 $2$ 이상이므로 만들 수 없습니다.
:::

:::check[L 과 M 의 원소가 각각 3개와 4개이면 LM 의 원소는 많아야 몇 개이고, 그보다 적을 수 있을까요?]
가져오는 방법이 $3 \cdot 4 = 12$가지이므로 많아야 $12$개입니다. 적을 수 있습니다. $L = \{\varepsilon, a, aa\}$, $M = \{\varepsilon, a, aa, aaa\}$이면 $LM = \{a^n : 0 \le n \le 5\}$이고 원소가 $6$개입니다.
:::
