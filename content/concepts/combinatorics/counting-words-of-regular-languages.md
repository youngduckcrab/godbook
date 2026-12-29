---
title: 정규언어의 단어의 개수를 세는 예
title_en: Examples of Counting Words of Regular Languages
aliases: [bb 를 품지 않는 단어의 개수, aba 를 품는 단어의 개수, 길이가 2 의 거듭제곱인 단어의 언어, 유리 생성함수와 정규언어, words avoiding a factor, gaps in the lengths of a regular language]
kind: theorem
field: combinatorics
msc: ["05A15", "68Q45"]
level: undergrad
summary: bb 를 품지 않는 단어의 개수는 앞의 두 항을 더하는 점화식을 만족하고, aba 를 품는 단어의 개수도 짧은 점화식으로 센다. 상태가 n 개인 오토마톤의 언어에서 이어진 n 개의 길이에 단어가 하나도 없으면 그보다 긴 단어도 없다. 생성함수가 유리함수라고 해서 정규언어인 것은 아니다.
requires: [generating-function-of-a-regular-language, generating-function, formal-power-series, invertible-formal-power-series, languages-that-are-not-regular, examples-of-finite-automata, deterministic-finite-automaton, formal-language, string-of-symbols, disjoint-union-count, mathematical-induction]
proof: full
sources:
  - ref: bousquet-melou-rational-algebraic-series
    loc: "2.3절, p.7 (오토마톤에서 길이마다의 생성함수를 얻는 예; Definition 2.4, 음이 아닌 정수 계수의 유리급수)"
    checked: original
    note: "오토마톤에서 생성함수를 얻는 방법이 같고, 이 항목은 그것을 작은 언어에 쓴다."
  - ref: moore-automata-languages-grammars
    loc: "1절, p.2 (bb 를 품지 않는 단어의 언어); 5절, p.12, Exercise 22 의 1"
    checked: original
    note: "(1)의 언어는 p.2 의 예이고, (3)의 길이가 2 의 거듭제곱인 언어는 Exercise 22 의 1 이다. 출처는 뒤의 것을 동치류와 펌핑 보조정리로 보이라고 하고, 이 항목은 단어의 개수의 점화식으로 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 작은 언어에서 구문 모노이드와 단어의 개수를 셈해 맞추고 곱과 합성의 순서를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
단어의 길이, 품는다는 말은 [[formal-language|언어와 언어의 연산]]의 것이고, 생성함수는 [[generating-function|수열의 생성함수]]의 것이며, $A$, $P$, $Q$와 유리함수라는 말은 [[generating-function-of-a-regular-language|정규언어의 생성함수]]의 것이다. (1)과 (2)에서 $\Sigma = \{a, b\}$이고 $a \ne b$이다.

1. ($bb$를 품지 않는 단어) 길이가 $m$이고 $bb$를 품지 않는 단어의 개수를 $b_m$이라 하자. $b_0 = 1$, $b_1 = 2$이고 모든 $m \ge 0$에서 $b_{m+2} = b_{m+1} + b_m$이다. $m = 0, 1, \dots, 7$에서 차례로 $1, 2, 3, 5, 8, 13, 21, 34$이고, 생성함수는
   $$
   (1 + X)(1 - X - X^2)^{-1}
   $$
   이다.
2. ($aba$를 품는 단어) 길이가 $m$이고 $aba$를 품지 않는 단어의 개수를 $c_m$이라 하자. $c_0 = 1$, $c_1 = 2$, $c_2 = 4$이고 모든 $m \ge 0$에서
   $$
   c_{m+3} = 2c_{m+2} - c_{m+1} + c_m
   $$
   이다. 그 생성함수는 $(1 + X^2)(1 - 2X + X^2 - X^3)^{-1}$이다. $aba$를 품는 단어의 개수는 $2^m - c_m$이고 $m = 0, 1, \dots, 9$에서 차례로
   $$
   0, 0, 0, 1, 4, 11, 27, 63, 142, 312
   $$
   이다.
3. (길이의 빈틈) $L$이 상태가 $n$개인 [[deterministic-finite-automaton|결정적 유한 오토마톤]]이 받아들이는 언어이고, 어떤 $m \ge 0$에서 길이가 $m, m + 1, \dots, m + n - 1$인 단어가 $L$에 하나도 없으면, 길이가 $m$ 이상인 단어는 $L$에 없다. 따라서 $a$가 알파벳 $\Sigma$의 글자이면 $\{a^{2^k} : k \ge 0\}$은 정규언어가 아니다.
4. (유리함수이지만 정규언어가 아니다) $a$, $b$가 서로 다른 글자이면 $\{a^n b^n : n \ge 0\}$의 단어의 개수의 생성함수는 유리함수 $(1 - X^2)^{-1}$이지만, 이 언어는 정규언어가 아니다.
:::

:::english
The length of a word and the word "contain" are as in "languages and operations on languages", generating functions are as in "generating function of a sequence", and $A$, $P$, $Q$ and "rational function" are as in "generating function of a regular language". In (1) and (2), $\Sigma = \{a, b\}$ with $a \ne b$.

1. (Words not containing $bb$) Let $b_m$ be the number of words of length $m$ that do not contain $bb$. Then $b_0 = 1$, $b_1 = 2$ and $b_{m+2} = b_{m+1} + b_m$ for all $m \ge 0$. For $m = 0, 1, \dots, 7$ the values are $1, 2, 3, 5, 8, 13, 21, 34$, and the generating function is
   $$
   (1 + X)(1 - X - X^2)^{-1}.
   $$
2. (Words containing $aba$) Let $c_m$ be the number of words of length $m$ that do not contain $aba$. Then $c_0 = 1$, $c_1 = 2$, $c_2 = 4$ and, for all $m \ge 0$,
   $$
   c_{m+3} = 2c_{m+2} - c_{m+1} + c_m.
   $$
   Its generating function is $(1 + X^2)(1 - 2X + X^2 - X^3)^{-1}$. The number of words containing $aba$ is $2^m - c_m$, and for $m = 0, 1, \dots, 9$ the values are
   $$
   0, 0, 0, 1, 4, 11, 27, 63, 142, 312.
   $$
3. (Gaps in the lengths) Let $L$ be a language accepted by a deterministic finite automaton with $n$ states. If, for some $m \ge 0$, no word of $L$ has length $m, m + 1, \dots, m + n - 1$, then no word of $L$ has length $m$ or more. Hence, if $a$ is a letter of an alphabet $\Sigma$, the language $\{a^{2^k} : k \ge 0\}$ is not regular.
4. (Rational but not regular) If $a$ and $b$ are different letters, the generating function of the number of words of $\{a^n b^n : n \ge 0\}$ is the rational function $(1 - X^2)^{-1}$, but the language is not regular.
:::

## 직관

(1)은 단어의 끝을 보고 셉니다. $a$로 끝나면 그 앞은 $bb$를 품지 않는 아무 단어나 되고, $b$로 끝나면 바로 앞이 $a$여야 합니다. 두 경우의 수를 더하면 피보나치 수열의 점화식이 됩니다. (2)에서는 끝부분이 $aba$에 얼마나 가까운지를 상태로 기억해야 하므로 세 수를 함께 굴린 뒤 하나로 합칩니다. 어느 쪽이나 오토마톤의 상태를 따라 세는 것입니다.

(3)은 개수의 점화식에서 바로 나옵니다. 이어진 $n$개의 항이 모두 $0$이면 다음 항도 $0$이고, 그다음도 그렇습니다. 그래서 무한한 정규언어의 단어의 길이는 $n$보다 넓은 빈틈을 만들 수 없습니다. $2$의 거듭제곱 사이의 빈틈은 끝없이 넓어지므로 $\{a^{2^k}\}$는 정규언어가 아닙니다. (4)는 앞 정리의 역이 거짓임을 보여 줍니다. 생성함수는 길이마다의 개수만 기억하고 어떤 단어인지는 잊기 때문입니다.

## 증명

:::idea
단어의 끝부분으로 경우를 나누어 점화식을 얻고, 점화식에 해당하는 다항식을 생성함수에 곱해 앞의 몇 계수만 남긴다.
:::

:::hint
(2)에서는 [[examples-of-finite-automata|유한 오토마톤의 예]]의 (2)의 상태 $0$, $1$, $2$에 있는 단어를 따로 세어 봅시다.
:::

:::hint
(3)에서는 정규언어의 생성함수의 (2)에서 가장 큰 번호의 항의 계수가 $0$이 아니라는 것을 씁니다.
:::

:::proof
**(1)** 길이가 $0$과 $1$인 단어는 모두 $bb$를 품지 않으므로 $b_0 = 1$, $b_1 = 2$이다. 길이가 $m + 2$인 단어 $w$를 생각한다. $w = va$이면 $w$가 $bb$를 품지 않는 것은 정확히 길이가 $m + 1$인 $v$가 $bb$를 품지 않을 때이다. $w$가 $b$로 끝나면 $w$가 $bb$를 품지 않는 것은 정확히 $w = v'ab$이고 길이가 $m$인 $v'$이 $bb$를 품지 않을 때이다. 두 경우는 함께 일어나지 않으므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]에 의해 $b_{m+2} = b_{m+1} + b_m$이다. 값은 차례로 더해 얻는다.

생성함수를 $B$라 하면 $(1 - X - X^2)B$의 $0$차 계수는 $b_0 = 1$, $1$차 계수는 $b_1 - b_0 = 1$, $m + 2$차 계수는 $b_{m+2} - b_{m+1} - b_m = 0$이다. 따라서 $(1 - X - X^2)B = 1 + X$이다. $1 - X - X^2$은 상수항이 $1$이므로 [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (1)에 의해 가역이다.

**(2)** 유한 오토마톤의 예의 (2)의 오토마톤은 처음 상태가 $0$이고 $aba$를 품는 단어를 상태 $3$으로, 나머지를 상태 $0$, $1$, $2$로 보낸다. 길이가 $m$이고 상태 $0$, $1$, $2$로 가는 단어의 개수를 각각 $x_m$, $y_m$, $z_m$이라 하자. $c_m = x_m + y_m + z_m$이다. 전이표에 의해 $0$으로는 $0$과 $2$에서 $b$로, $1$로는 $0$과 $1$에서 $a$로, $2$로는 $1$에서 $b$로 간다. 따라서
$$
\begin{gathered}
x_{m+1} = x_m + z_m, \\
y_{m+1} = x_m + y_m, \qquad z_{m+1} = y_m
\end{gathered}
$$
이다. 셋을 더하면 $c_{m+1} = 2x_m + 2y_m + z_m = 2c_m - z_m$이고, $z_{m+2} = y_{m+1} = x_m + y_m = c_m - z_m$이다. 앞의 식에서 $z_m = 2c_m - c_{m+1}$이므로 이것을 뒤의 식에 넣으면
$$
2c_{m+2} - c_{m+3} = c_m - 2c_m + c_{m+1}
$$
이고, 정리하면 $c_{m+3} = 2c_{m+2} - c_{m+1} + c_m$이다. 길이가 $2$ 이하인 단어는 $aba$를 품지 않으므로 $c_0 = 1$, $c_1 = 2$, $c_2 = 4$이고, 점화식으로 $c_3, \dots, c_9$는 $7, 12, 21, 37, 65, 114, 200$이다. 길이가 $m$인 단어는 $2^m$개이므로 $aba$를 품는 것은 $2^m - c_m$개이고, $1, 2, 4, 8, 16, 32, 64, 128, 256, 512$에서 빼면 진술의 값이 나온다.

생성함수를 $C$라 하면 $(1 - 2X + X^2 - X^3)C$의 계수는 $0$차에서 $1$, $1$차에서 $c_1 - 2c_0 = 0$, $2$차에서 $c_2 - 2c_1 + c_0 = 1$이고 $m + 3$차에서 $0$이다. 따라서 이 곱은 $1 + X^2$이고, $1 - 2X + X^2 - X^3$은 상수항이 $1$이므로 가역이다.

**(3)** 길이가 $l$인 $L$의 단어의 개수를 $a_l$이라 하자. 정규언어의 생성함수의 (2)에서 $c_n = (-1)^n$이므로 모든 $l \ge 0$에서
$$
\begin{aligned}
a_{l+n} = -(-1)^n (&c_0 a_l + \cdots \\
&+ c_{n-1} a_{l+n-1})
\end{aligned}
$$
이다. $a_m = \cdots = a_{m+n-1} = 0$이다. $l \ge m$이고 $a_l = \cdots = a_{l+n-1} = 0$이면 이 식에 의해 $a_{l+n} = 0$이다. [[mathematical-induction|귀납법]]에 의해 모든 $l \ge m$에서 $a_l = 0$이다.

$L = \{a^{2^k} : k \ge 0\}$을 받아들이는 상태가 $n$개인 결정적 유한 오토마톤이 있다고 하자. $2^k > n$인 $k$를 잡는다($k = n$이면 된다). $m = 2^k + 1$로 두면 $m + n - 1 = 2^k + n < 2^{k+1}$이므로 길이가 $m, \dots, m + n - 1$인 단어는 $L$에 없다. 그러나 길이가 $2^{k+1} \ge m$인 단어 $a^{2^{k+1}}$은 $L$에 있으므로 앞 문장에 어긋난다.

**(4)** $a^n b^n$의 길이는 $2n$이므로 길이가 짝수이면 단어가 하나, 홀수이면 없다. 형식적 멱급수의 역원의 (3)(iii)에 의해 생성함수는 $(1 - X^2)^{-1}$이다. $Q = 1 - X^2$, $P = 1$로 두면 $QA = P$이므로 유리함수이다. [[languages-that-are-not-regular|정규언어가 아닌 언어]]의 (2)(i)에 의해 이 언어는 정규언어가 아니다.
:::

## 예시와 반례

:::example[길이가 4 이고 bb 를 품지 않는 단어]
$b_4 = 8$개를 (1)의 두 경우로 나누면 다음과 같습니다.

| 끝 | 단어 | 개수 |
|---|---|---|
| $a$ | $aaaa, abaa, baaa, aaba, baba$ | $b_3 = 5$ |
| $ab$ | $aaab, abab, baab$ | $b_2 = 3$ |

첫 줄은 길이가 $3$이고 $bb$를 품지 않는 단어 $aaa, aba, baa, aab, bab$ 뒤에 $a$를 붙인 것이고, 둘째 줄은 길이가 $2$인 $aa, ab, ba$ 뒤에 $ab$를 붙인 것입니다.
:::

:::example[생성함수가 같은 두 언어]
$\{a^n b^n : n \ge 0\}$과 $\{a^{2n} : n \ge 0\}$은 길이마다 단어의 개수가 같으므로 생성함수가 같습니다. 뒤의 것은 $\{aa\}^{\star}$이므로 정규언어입니다. 생성함수만 보고 정규언어인지 가려낼 수 없습니다.
:::

:::counterexample[빈틈이 n − 1 개여서는 모자란다]
$\Sigma = \{a\}$이고 $L$이 길이가 $n$의 배수인 단어 전체이면, 상태가 $n$개인 오토마톤이 $L$을 받아들입니다. 길이가 $1, 2, \dots, n - 1$인 단어는 $L$에 없지만 길이가 $n$인 단어는 있습니다. (3)의 "이어진 $n$개"를 "이어진 $n - 1$개"로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[길이가 10 이고 aba 를 품는 단어는 몇 개일까요?]
$673$개입니다. $c_{10} = 2 \cdot 200 - 114 + 65 = 351$이고 $1024 - 351 = 673$입니다.
:::

:::check[(3)으로 길이가 제곱수인 단어 전체의 언어가 정규언어가 아님을 보일 수 있을까요?]
보일 수 있습니다. $k^2$과 $(k + 1)^2$ 사이에는 제곱수가 아닌 수가 이어서 $2k$개 있습니다. 상태가 $n$개인 오토마톤이 있다고 하고 $2k \ge n$인 $k$를 잡으면 (3)에 어긋납니다.
:::
