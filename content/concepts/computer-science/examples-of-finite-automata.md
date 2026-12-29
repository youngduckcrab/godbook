---
title: 유한 오토마톤의 예
title_en: Examples of Finite Automata
aliases: [글자의 개수를 세는 오토마톤, 부분단어를 찾는 오토마톤, 이진 표기와 배수, divisibility automaton, pattern matching automaton]
kind: proposition
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 글자의 개수가 k 의 배수인 단어, aba 를 품는 단어, 이진 표기로 읽은 값이 k 의 배수인 단어, bb 를 품지 않는 단어의 언어가 정규언어임을 오토마톤의 전이표를 적어 보인다. 상태마다 지금까지 읽은 단어에 관한 뜻을 붙이고, 글자 하나를 더 읽을 때 뜻이 표와 맞는지 확인하는 방법을 쓴다.
requires: [deterministic-finite-automaton, formal-language, string-of-symbols, division-theorem, well-ordering-principle]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "1절, pp.1–2 (bb 가 없는 단어의 오토마톤), p.3, Exercise 2; 4절, p.10 (a 와 b 의 개수가 같은 언어)"
    checked: original
    note: "(4)의 오토마톤은 출처의 첫 예와 같고 상태의 이름 1, 2, 3 을 0, 1, 2 로 바꿔 적었다. Exercise 2 는 b 가 짝수 번 나오는 단어, c 가 a 의 왼쪽에 있지 않은 단어, 이진 표기로 3 의 배수인 단어의 오토마톤을 만들라는 문제이다. (1)은 그 첫 문제를 k 의 배수로, (3)은 셋째 문제를 k 의 배수로 넓힌 것이고, 빈 단어를 수 0 으로 읽는 것은 출처와 같다. 출처의 Exercise 2 에는 풀이가 없고, (1)과 (3)의 증명은 상태의 뜻을 단어에 대한 귀납법으로 확인한다. 반례 '나머지를 세는 오토마톤으로 같은 개수를 알아볼 수는 없다'의 언어는 p.10 에서 정규언어가 아님을 보이는 언어이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
오토마톤, 전이함수, 끝 상태, 정규언어는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이고, 단어와 $|w|_a$, 품는다는 말, 끝부분은 [[formal-language|언어와 언어의 연산]]의 것이다. 나누었을 때의 나머지는 [[division-theorem|나눗셈 정리]]의 것이다. 곧 정수 $n$을 $k \ge 1$로 나눈 나머지는 $0$ 이상 $k - 1$ 이하인 정수이다. 다음 언어는 정규언어이고, 적은 오토마톤이 그 언어를 받아들인다.

1. (개수가 $k$의 배수) $\Sigma$가 알파벳이고 $a \in \Sigma$, $k \ge 1$이라 하자. $a$가 나오는 횟수 $|w|_a$가 $k$의 배수인 단어 $w \in \Sigma^*$ 전체의 언어. 상태는 $0, 1, \dots, k-1$이고 처음 상태와 하나뿐인 끝 상태가 $0$이며, $\delta(r, a)$는 $r + 1$을 $k$로 나눈 나머지이고 $c \ne a$이면 $\delta(r, c) = r$이다.
2. ($aba$를 품는 단어) $\Sigma = \{a, b\}$($a \ne b$)에서 $aba$를 품는 단어 전체의 언어. 상태는 $0, 1, 2, 3$이고 처음 상태는 $0$, 끝 상태는 $3$이며 전이표는 다음과 같다.

   | 상태 | $a$ | $b$ |
   |---|---|---|
   | $0$ | $1$ | $0$ |
   | $1$ | $1$ | $2$ |
   | $2$ | $3$ | $0$ |
   | $3$ | $3$ | $3$ |

3. (이진 표기로 읽은 배수) $\Sigma = \{0, 1\}$이고 $k \ge 1$이라 하자. 단어를 이진 표기로 읽은 값 $\operatorname{val}(w)$를 $\operatorname{val}(\varepsilon) = 0$, $\operatorname{val}(wc) = 2\operatorname{val}(w) + c$로 정한다($c \in \{0, 1\}$). $\operatorname{val}(w)$가 $k$의 배수인 단어 $w$ 전체의 언어. 상태는 $0, 1, \dots, k-1$이고 처음 상태와 하나뿐인 끝 상태가 $0$이며, $\delta(r, c)$는 $2r + c$를 $k$로 나눈 나머지이다. 맨 앞에 $0$이 오는 단어도 허락하고, $\varepsilon$도 이 언어의 원소이다.
4. ($bb$를 품지 않는 단어) $\Sigma = \{a, b\}$($a \ne b$)에서 $bb$를 품지 않는 단어 전체의 언어. 상태는 $0, 1, 2$이고 처음 상태는 $0$, 끝 상태는 $0$과 $1$이며 전이표는 다음과 같다.

   | 상태 | $a$ | $b$ |
   |---|---|---|
   | $0$ | $0$ | $1$ |
   | $1$ | $0$ | $2$ |
   | $2$ | $2$ | $2$ |
:::

:::english
Automata, transition functions, accepting states and regular languages are as in "deterministic finite automaton", and words, $|w|_a$, containing a factor and suffixes are as in "languages and operations on languages". Remainders are as in the division theorem; the remainder of an integer $n$ on division by $k \ge 1$ is an integer from $0$ to $k - 1$. The following languages are regular, and the automata described accept them.

1. (Number of occurrences a multiple of $k$) Let $\Sigma$ be an alphabet, $a \in \Sigma$ and $k \ge 1$. The language of all $w \in \Sigma^*$ such that the number $|w|_a$ of occurrences of $a$ is a multiple of $k$. The states are $0, 1, \dots, k-1$, the initial state and the only accepting state is $0$, $\delta(r, a)$ is the remainder of $r + 1$ on division by $k$, and $\delta(r, c) = r$ if $c \ne a$.
2. (Words containing $aba$) Over $\Sigma = \{a, b\}$ ($a \ne b$), the language of all words containing $aba$. The states are $0, 1, 2, 3$, the initial state is $0$, the accepting state is $3$, and the transition table is as follows.

   | state | $a$ | $b$ |
   |---|---|---|
   | $0$ | $1$ | $0$ |
   | $1$ | $1$ | $2$ |
   | $2$ | $3$ | $0$ |
   | $3$ | $3$ | $3$ |

3. (Multiples read in binary) Let $\Sigma = \{0, 1\}$ and $k \ge 1$. Define the value $\operatorname{val}(w)$ of a word read in binary by $\operatorname{val}(\varepsilon) = 0$ and $\operatorname{val}(wc) = 2\operatorname{val}(w) + c$ ($c \in \{0, 1\}$). The language of all words $w$ such that $\operatorname{val}(w)$ is a multiple of $k$. The states are $0, 1, \dots, k-1$, the initial state and the only accepting state is $0$, and $\delta(r, c)$ is the remainder of $2r + c$ on division by $k$. Words beginning with $0$ are allowed, and $\varepsilon$ is also in this language.
4. (Words not containing $bb$) Over $\Sigma = \{a, b\}$ ($a \ne b$), the language of all words not containing $bb$. The states are $0, 1, 2$, the initial state is $0$, the accepting states are $0$ and $1$, and the transition table is as follows.

   | state | $a$ | $b$ |
   |---|---|---|
   | $0$ | $0$ | $1$ |
   | $1$ | $0$ | $2$ |
   | $2$ | $2$ | $2$ |
:::

## 직관

오토마톤을 만드는 일은 "무엇을 기억해야 하는가"를 정하는 일입니다. 긴 단어를 한 글자씩 듣고 있고, 언제 끝날지 모르며, 끝나는 순간 답해야 한다고 상상해 봅시다.

$a$의 개수가 $k$의 배수인지 답하려면 개수를 다 셀 필요가 없고 $k$로 나눈 나머지만 돌려 가며 기억하면 됩니다. 시계의 시침이 몇 바퀴 돌았는지는 잊고 지금 가리키는 곳만 아는 것과 같습니다. $aba$가 나왔는지 답하려면, 이미 나왔는지와, 아직이라면 $aba$를 어디까지 맞춰 두었는지를 기억합니다. $ab$까지 맞춘 뒤에 $b$가 오면 처음부터 다시이지만, $a$까지 맞춘 뒤에 $a$가 또 오면 새로 온 $a$가 다시 첫 글자가 될 수 있으므로 상태 $1$에 머뭅니다.

이진 표기에서는 글자가 하나 붙을 때마다 앞의 값이 두 배가 되고 새 숫자가 더해집니다. 나머지를 알면 두 배 한 것의 나머지도 알 수 있으므로, 값 자체는 잊어도 됩니다. $k = 3$일 때 표는 다음과 같습니다.

| 상태 | $0$ | $1$ |
|---|---|---|
| $0$ | $0$ | $1$ |
| $1$ | $2$ | $0$ |
| $2$ | $1$ | $2$ |

$110$을 읽으면 $0, 1, 0, 0$으로 가서 받아들입니다. $110$은 이진 표기로 $6$입니다.

## 증명

:::idea
단어 $w$마다 상태 $s(w)$를 "지금까지 읽은 단어의 뜻"으로 정한다. $s(\varepsilon)$이 처음 상태이고 $s(wc) = \delta(s(w), c)$임을 확인하면, 결정적 유한 오토마톤의 (5)에 의해 오토마톤은 $w$를 읽고 $s(w)$에 온다.
:::

:::hint
(2)의 상태 $3$은 "이미 $aba$를 품는다"입니다. 상태 $0, 1, 2$는 아직 품지 않을 때 무엇으로 끝나는지를 나타냅니다. 각각 어떤 뜻일까요?
:::

:::hint
$wc$가 $aba$를 품는데 $w$는 품지 않는다면, $aba$는 $wc$의 어느 자리에 있어야 할까요?
:::

:::proof
네 경우 모두 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 (5)를 쓴다. 정한 함수 $s$가 $s(\varepsilon) = q_0$과 $s(wc) = \delta(s(w), c)$를 만족하는지 보고, $s(w) \in F$인 것이 정확히 $w$가 언어의 원소일 때임을 본다. 정수의 계산은 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙으로 한다.

먼저 (1)과 (3)에서 쓸 것을 적는다. 정수 $m$을 $k$로 나눈 나머지가 $r$이면 $m = kq + r$이다. $m + 1 = kq + (r + 1)$이고 $2m + c = k(2q) + (2r + c)$이므로, 나눗셈 정리에서 나머지가 하나뿐이라는 것에 의해 $m + 1$과 $r + 1$의 나머지가 같고 $2m + c$와 $2r + c$의 나머지가 같다($r + 1 = kq' + r'$이면 $m + 1 = k(q + q') + r'$이고, 다른 것도 같다).

**(1)** $s(w)$를 $|w|_a$를 $k$로 나눈 나머지로 둔다. $|\varepsilon|_a = 0$이므로 $s(\varepsilon) = 0$이다. $|wa|_a = |w|_a + 1$이고 $c \ne a$이면 $|wc|_a = |w|_a$이므로 $s(wa) = \delta(s(w), a)$이고 $s(wc) = s(w) = \delta(s(w), c)$이다. $s(w) = 0$인 것은 정확히 $|w|_a$가 $k$의 배수일 때이다.

**(3)** $\operatorname{val}$은 [[string-of-symbols|기호열]]의 (7)로 정해지는 함수이다. $s(w)$를 $\operatorname{val}(w)$를 $k$로 나눈 나머지로 두면 $s(\varepsilon) = 0$이고, $\operatorname{val}(wc) = 2\operatorname{val}(w) + c$의 나머지는 $2s(w) + c$의 나머지이므로 $s(wc) = \delta(s(w), c)$이다. $s(w) = 0$인 것은 정확히 $\operatorname{val}(w)$가 $k$의 배수일 때이다.

(2)와 (4)에서는 다음을 쓴다. $u$가 $\varepsilon$이 아닌 단어이고 $c$가 글자일 때, $wc$가 $u$를 품으면 $w$가 $u$를 품거나 $u$가 $wc$의 끝부분이다. $wc = xuy$라 하자. $y = \varepsilon$이면 $u$는 끝부분이다. $y \ne \varepsilon$이면 기호열의 (4)(i)에 의해 $y = y'c'$이고, $wc = (xuy')c'$에서 마지막 글자와 그 앞이 각각 하나로 정해지므로 $w = xuy'$이 되어 $w$가 $u$를 품는다. 거꾸로 $w$가 $u$를 품으면 $wc$도 $u$를 품는다. 또 같은 까닭으로, 단어 $v$와 글자 $d$에 대하여 $vd$가 $wc$의 끝부분인 것은 정확히 $c = d$이고 $v$가 $w$의 끝부분일 때이다.

**(2)** $w$가 $aba$를 품으면 $s(w) = 3$이라 한다. 품지 않으면, $ab$가 $w$의 끝부분일 때 $s(w) = 2$, $a$가 $w$의 끝부분일 때 $s(w) = 1$, 둘 다 아닐 때 $s(w) = 0$이라 한다. $ab$로 끝나는 단어의 마지막 글자는 $b$이므로 앞의 두 경우는 겹치지 않는다. $s(\varepsilon) = 0$이다. $s(wc) = \delta(s(w), c)$를 경우마다 본다.

- $s(w) = 3$이면 $wa$와 $wb$도 $aba$를 품으므로 둘 다 $3$이다.
- $s(w) = 2$이면 $w = xab$이므로 $wa = xaba$는 $aba$를 품고 $s(wa) = 3$이다. $wb$는 $b$로 끝나므로 $aba$가 끝부분이 아니고, $w$가 $aba$를 품지 않으므로 $wb$도 품지 않는다. $w$의 마지막 글자가 $b$이므로 $ab$는 $wb$의 끝부분이 아니고, $a$도 아니다. $s(wb) = 0$이다.
- $s(w) = 1$이면 $w$의 마지막 글자는 $a$이다. $ab$가 $w$의 끝부분이 아니므로 $aba$는 $wa$의 끝부분이 아니다. 따라서 $wa$는 $aba$를 품지 않고 $a$로 끝나 $s(wa) = 1$이다. $wb$는 $aba$를 품지 않고 $ab$로 끝나므로 $s(wb) = 2$이다.
- $s(w) = 0$이면 $ab$가 $w$의 끝부분이 아니므로 $wa$는 $aba$를 품지 않고 $s(wa) = 1$이다. $a$가 $w$의 끝부분이 아니므로 $ab$는 $wb$의 끝부분이 아니고 $s(wb) = 0$이다.

표와 모두 맞고, $s(w) = 3$인 것은 정확히 $w$가 $aba$를 품을 때이다.

**(4)** $w$가 $bb$를 품으면 $s(w) = 2$, 품지 않고 $b$로 끝나면 $s(w) = 1$, 품지 않고 $b$로 끝나지 않으면 $s(w) = 0$이라 한다. $s(\varepsilon) = 0$이다. $s(w) = 2$이면 글자를 더 붙여도 $bb$를 품는다. $s(w) \ne 2$이면 $wa$는 $a$로 끝나므로 $bb$를 품지 않고 $s(wa) = 0$이다. $s(w) = 1$이면 $w$가 $b$로 끝나므로 $wb$는 $bb$를 품고 $s(wb) = 2$이다. $s(w) = 0$이면 $b$가 $w$의 끝부분이 아니므로 $bb$는 $wb$의 끝부분이 아니고, $wb$는 $bb$를 품지 않고 $b$로 끝나 $s(wb) = 1$이다. 표와 모두 맞고, $s(w) \in \{0, 1\}$인 것은 정확히 $w$가 $bb$를 품지 않을 때이다.
:::

## 예시와 반례

:::example[aba 를 찾는 표를 따라가기]
(2)의 표에서 $aababb$를 읽으면 상태는
$$
0,\ 1,\ 1,\ 2,\ 3,\ 3,\ 3
$$
으로 갑니다. 둘째 $a$에서 $1$에 머물렀기 때문에 그 뒤의 $ba$로 $aba$가 완성됩니다. $abba$를 읽으면 $0, 1, 2, 0, 1$로 가서 받아들이지 않습니다.
:::

:::example[k 가 1 이거나 2 인 이진 표기]
$k = 1$이면 상태가 $0$ 하나이고 모든 단어를 받아들입니다. 모든 정수가 $1$의 배수이기 때문입니다. $k = 2$이면 $\delta(r, 0) = 0$, $\delta(r, 1) = 1$입니다. $2r + c$의 나머지가 $c$이기 때문입니다. 마지막 글자가 $0$이거나 빈 단어일 때 받아들이므로, 이진 표기의 짝수는 $0$으로 끝난다는 익숙한 사실이 됩니다.
:::

:::counterexample[다시 시작할 때 처음으로 돌아가면]
$aba$를 찾는 표에서 "$1$에서 $a$를 읽으면 맞지 않았으니 $0$으로"라고 고치면 $aaba$를 읽을 때 $0, 1, 0, 0, 1$로 가서 $aba$를 놓칩니다. 맞춘 것이 깨졌을 때 갈 곳은 처음이 아니라, 지금까지 읽은 단어의 끝부분에 아직 살아 있는 $aba$의 가장 긴 앞부분입니다.
:::

:::counterexample[나머지를 세는 오토마톤으로 같은 개수를 알아볼 수는 없다]
$a$와 $b$의 개수를 각각 $k$로 나눈 나머지를 기억하는 오토마톤은 두 나머지가 같은 단어를 받아들일 수 있습니다. 그러나 이 언어는 두 개수가 같은 단어의 언어와 다릅니다. $a^k$에서는 두 나머지가 모두 $0$이지만 개수는 $k$와 $0$입니다.
:::

## 확인 질문

:::check[(1)에서 "k 의 배수" 를 "k 로 나눈 나머지가 r" 로 바꾸려면 무엇을 고치면 될까요?]
끝 상태를 $0$에서 $r$로 바꾸면 됩니다($0 \le r \le k - 1$). 증명에서 $s(w)$는 $|w|_a$의 나머지이므로 $s(w) = r$인 단어가 받아들여집니다. 상태와 표는 그대로입니다.
:::

:::check[k 가 5 일 때 이진 표기 1010 을 읽으면 어떤 상태를 지날까요?]
$0$에서 $1$을 읽어 $2 \cdot 0 + 1 = 1$, $0$을 읽어 $2$, $1$을 읽어 $2 \cdot 2 + 1 = 5$의 나머지 $0$, $0$을 읽어 $0$입니다. 상태는 $0, 1, 2, 0, 0$이고 받아들입니다. $1010$은 이진 표기로 $10$이므로 $5$의 배수가 맞습니다.
:::
