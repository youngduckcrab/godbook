---
title: 올바른 괄호열의 개수와 생성함수
title_en: Counting Balanced Words
aliases: [올바른 괄호열의 개수, 괄호열의 생성함수, 카탈란 수의 생성함수, number of balanced words, generating function of the Dyck language, Catalan generating function]
kind: theorem
field: combinatorics
msc: ["05A15", "68Q45", "68R15"]
level: undergrad
summary: 길이가 짝수인 올바른 괄호열의 개수는 카탈란 수이다. 괄호열을 첫 괄호 쌍의 안과 뒤로 나누는 방법이 하나뿐이라는 사실에서 개수의 생성함수가 만족하는 이차방정식을 얻고, 이 생성함수가 두 다항식의 몫으로 나타나지 않음을 차수와 최고차계수로 증명한다.
requires: [balanced-words-and-equal-counts, formal-language, string-of-symbols, formal-power-series, generating-function, degree-of-a-polynomial, ballot-theorem, simple-walk-on-integers, hook-length-formula-examples, binomial-coefficient, counting-by-fibres, double-counting, number-of-functions, finite-sum-of-reals, polynomial-ring, real-number-arithmetic]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "11절, p.24, 생성함수의 정의, Exercise 52와 식 (3)"
    checked: original
    note: "(1)의 방정식과 (3)의 개수는 괄호가 한 쌍일 때의 Exercise 52 이다. 출처는 방정식의 근을 제곱근으로 적어 개수를 얻게 하고, 이 항목의 (3)은 투표 정리에서 얻는다."
  - ref: bousquet-melou-rational-algebraic-series
    loc: "Example 3.6, p.20 (Dyck words); p.21 (문법에서 얻는 방정식); p.31 (카탈란 수)"
    checked: original
    note: "출처의 언어에는 빈 단어가 없다. 문법에서 유도 나무의 생성함수의 방정식을 얻는 방법은 p.21 에 있고, p.31 은 카탈란 수가 Dyck words 를 센다는 것을 문헌을 들어 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 유도와 유도 나무의 증명을 다시 따지고 작은 문법에서 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
올바른 괄호열과 그 전체의 언어 $D \subseteq \{a, b\}^*$는 [[balanced-words-and-equal-counts|올바른 괄호열과 두 글자의 개수가 같은 단어]]의 것이고 단어의 길이 $|w|$는 [[formal-language|언어와 언어의 연산]]의 것이다. 형식적 멱급수환 $\mathbb{R}[[X]]$와 다항식환 $\mathbb{R}[X] \subseteq \mathbb{R}[[X]]$는 [[formal-power-series|형식적 멱급수환]]의 것이고, 생성함수는 [[generating-function|수열의 생성함수]]의 것이다. $C(n, k)$는 [[binomial-coefficient|이항계수]]이고 카탈란 수는 [[hook-length-formula-examples|두 행 분할, 훅 모양 분할과 카탈란 수]]의 (3)의 것이다.

$0$ 이상인 정수 $n$에 대하여 길이가 $n$인 올바른 괄호열의 개수를 $d_n$이라 하고, 그 생성함수를
$$
A = \sum_{n \ge 0} d_n X^n \in \mathbb{R}[[X]]
$$
라 하자. 길이가 $n$인 단어는 $2^n$개이므로 $d_n$은 유한한 수이다.

1. (점화식과 방정식) $d_0 = 1$, $d_1 = 0$이고 $n \ge 0$이면
   $$
   d_{n+2} = \sum_{k=0}^{n} d_k\, d_{n-k}
   $$
   이다. 따라서 $A = 1 + X^2 A^2$이다.
2. (유리함수가 아니다) $QA = P$이고 $Q \ne 0$인 다항식 $P, Q \in \mathbb{R}[X]$는 없다.
3. (개수) $n$이 홀수이면 $d_n = 0$이고, $m \ge 0$이면
   $$
   d_{2m} = \frac{1}{m + 1}\, C(2m, m)
   $$
   이다. 곧 $d_{2m}$은 $m$번째 카탈란 수이고, $m = 0, 1, 2, 3, 4, 5$에서 차례로 $1, 1, 2, 5, 14, 42$이다.
:::

:::english
Balanced words and the language $D \subseteq \{a, b\}^*$ of all balanced words are as in "balanced words and words with equally many letters"; the length $|w|$ of a word is as in "languages and operations on languages". The ring of formal power series $\mathbb{R}[[X]]$ and the polynomial ring $\mathbb{R}[X] \subseteq \mathbb{R}[[X]]$ are as in "ring of formal power series", and generating functions are as in "generating function of a sequence". $C(n, k)$ is the binomial coefficient, and the Catalan numbers are those of (3) of "two-row partitions, hook partitions and Catalan numbers".

For an integer $n \ge 0$ let $d_n$ be the number of balanced words of length $n$, and let
$$
A = \sum_{n \ge 0} d_n X^n \in \mathbb{R}[[X]]
$$
be the generating function. There are $2^n$ words of length $n$, so $d_n$ is finite.

1. (Recurrence and equation) $d_0 = 1$, $d_1 = 0$, and for $n \ge 0$
   $$
   d_{n+2} = \sum_{k=0}^{n} d_k\, d_{n-k}.
   $$
   Hence $A = 1 + X^2 A^2$.
2. (Not a rational function) There are no polynomials $P, Q \in \mathbb{R}[X]$ with $QA = P$ and $Q \ne 0$.
3. (The numbers) $d_n = 0$ for odd $n$, and for $m \ge 0$
   $$
   d_{2m} = \frac{1}{m + 1}\, C(2m, m).
   $$
   That is, $d_{2m}$ is the $m$-th Catalan number; for $m = 0, 1, 2, 3, 4, 5$ it is $1, 1, 2, 5, 14, 42$.
:::

## 직관

빈 단어가 아닌 올바른 괄호열은 "첫 여는 괄호, 그 안의 괄호열 $u$, 짝이 되는 닫는 괄호, 뒤에 남은 괄호열 $v$"로 딱 한 가지로 나뉩니다. 길이 $n + 2$인 괄호열을 세는 것은 길이의 합이 $n$인 두 괄호열의 쌍을 세는 것과 같습니다. 생성함수에서 "길이의 합이 $n$인 쌍"은 곱 $A \cdot A$의 $n$차 계수이고, 괄호 두 개가 늘어나는 것은 $X^2$을 곱하는 것입니다. 그래서 $A = 1 + X^2 A^2$입니다. 문법의 규칙 $S \to aSbS \mid \varepsilon$에서 $S$를 $A$로, 글자를 $X$로, $\varepsilon$을 $1$로 바꾸어 읽은 것과 같은 모양입니다. 나누는 방법이 하나뿐이어서 같은 단어를 두 번 세지 않는다는 점이 중요합니다.

이 이차방정식을 완전제곱으로 고치면 $(1 - 2X^2 A)^2 = 1 - 4X^2$입니다. $A$가 다항식의 몫이라면 $1 - 4X^2$이 다항식의 몫의 제곱이 됩니다. 그런데 제곱의 최고차계수는 양수이고 $-4X^2$의 계수는 음수이므로 그럴 수 없습니다.

## 증명

:::idea
(1)은 쪼개기가 전단사라는 것을 길이로 나누어 센 것이다. (2)는 $1 - 2X^2 A$의 제곱이 $1 - 4X^2$이라는 데서, (3)은 괄호열을 뒤지지 않는 개표의 차례로 읽는 데서 나온다.
:::

:::hint
길이가 $n + 2$인 괄호열 $aubv$에서 $|u| = k$이면 $|v|$는 얼마인가?
:::

:::hint
(2)에서는 $R = Q - 2X^2 P$로 두고 $R^2$을 셈한 뒤 최고차계수의 부호를 보라.
:::

:::proof
**(1)** [[number-of-functions|함수의 개수]]에 의해 길이가 $n$인 단어는 $2^n$개이다. 길이가 $n$인 올바른 괄호열 전체의 집합을 $D_n$이라 하면 $|D_n| = d_n$이다. $D_0 = \{\varepsilon\}$이고, $a$와 $b$의 높이는 $0$이 아니므로 $D_1 = \emptyset$이다. $n \ge 0$이라 하자. [[balanced-words-and-equal-counts|올바른 괄호열과 두 글자의 개수가 같은 단어]]의 (1)(i)에 의해 $(u, v)$를 $aubv$로 보내는 함수는
$$
T = \{(u, v) \in D \times D : |u| + |v| = n\}
$$
에서 $D_{n+2}$로의 전단사이다. $T$의 원소를 $|u|$의 값 $k$로 나누면 $k$ 위의 섬유는 $D_k \times D_{n-k}$이고($0 \le k \le n$), [[double-counting|두 가지로 세기]]의 (4)에 의해 원소가 $d_k d_{n-k}$개이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 점화식을 얻는다.

[[generating-function|수열의 생성함수]]의 (3)과 (4)에 의해 $X^2 A^2$의 계수는 $0$차와 $1$차에서 $0$이고 $n + 2$차에서 $\sum_{k=0}^{n} d_k d_{n-k} = d_{n+2}$이다. 따라서 $1 + X^2 A^2$과 $A$의 계수가 모두 같다.

**(2)** $\mathbb{R}[[X]]$는 가환환이므로 (1)에 의해
$$
\begin{aligned}
&(1 - 2X^2 A)^2 \\
&\quad = 1 - 4X^2 A + 4X^4 A^2 \\
&\quad = 1 - 4X^2 (A - X^2 A^2) \\
&\quad = 1 - 4X^2
\end{aligned}
$$
이다. $QA = P$이고 $Q \ne 0$인 $P, Q \in \mathbb{R}[X]$가 있다고 하고 $R = Q - 2X^2 P \in \mathbb{R}[X]$로 두자. $R = Q(1 - 2X^2 A)$이므로
$$
R^2 = Q^2 (1 - 4X^2)
$$
이다. [[formal-power-series|형식적 멱급수환]]의 (3)에 의해 이것은 $\mathbb{R}[X]$의 등식이기도 하다. $Q$의 최고차계수를 $q$라 하자. $\mathbb{R}$이 정역이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 오른쪽은 $0$이 아니고 최고차계수가 $-4q^2 < 0$이다. 따라서 $R \ne 0$이고, $R$의 최고차계수를 $r$이라 하면 왼쪽의 최고차계수는 $r^2 > 0$이다. 모순이다.

**(3)** 올바른 괄호열은 $a$와 $b$가 같은 횟수로 나오므로 길이가 짝수이다. $m \ge 0$이라 하자. 길이가 $2m$인 단어 $w$에서 $a$를 $1$로, $b$를 $-1$로 바꾼 열을 $\omega$라 하면, 이 대응은 길이가 $2m$인 단어 전체에서 [[simple-walk-on-integers|정수 위의 단순 걷기]]의 $\mathsf{W}_{2m}$으로의 전단사이고, $0 \le t \le 2m$에서 $w|_t$의 높이는 위치 $s_t(\omega)$이다. 따라서 $w \in D$인 것은 정확히 $s_{2m}(\omega) = 0$이고 모든 $t$에서 $s_t(\omega) \ge 0$일 때이다. [[ballot-theorem|투표 정리]]의 (1)에 의해 이것은 $\omega$가 $\mathsf{B}_{m,m}$의 원소이고 A가 뒤지지 않는다는 뜻이며, 투표 정리의 (4)에 의해 그런 $\omega$는 $\frac{1}{m+1} C(2m, m)$개이다. 이 수가 $m$번째 카탈란 수이고, 처음 여섯 값은 두 행 분할, 훅 모양 분할과 카탈란 수의 (3)에 있다.
:::

## 예시와 반례

:::example[점화식으로 d_6 과 d_8 구하기]
홀수 번째 항이 $0$이므로 짝수 번째만 더하면 됩니다. $d_0 = 1$에서 시작하여
$$
\begin{aligned}
d_2 &= d_0 d_0 = 1, \\
d_4 &= d_0 d_2 + d_2 d_0 = 2, \\
d_6 &= d_0 d_4 + d_2 d_2 + d_4 d_0 \\
&= 2 + 1 + 2 = 5, \\
d_8 &= d_0 d_6 + d_2 d_4 + d_4 d_2 + d_6 d_0 \\
&= 5 + 2 + 2 + 5 = 14
\end{aligned}
$$
입니다. (3)의 식으로는 $d_8 = \frac{1}{5} C(8, 4) = \frac{70}{5} = 14$입니다.
:::

:::example[방정식의 계수를 견주기]
$A = 1 + X^2 + 2X^4 + 5X^6 + \cdots$에서 $A^2$의 $4$차 계수는 $1 \cdot 2 + 1 \cdot 1 + 2 \cdot 1 = 5$입니다. $X^2$을 곱하면 $6$차 계수가 되고, 이것이 $A$의 $6$차 계수 $5$와 같습니다.
:::

:::counterexample[개수만 같은 단어를 세면]
$a$와 $b$가 같은 횟수로 나오는 단어 전체로 바꾸면 개수가 달라집니다. 길이 $2m$인 단어 가운데 $a$가 $m$번 나오는 것은 $C(2m, m)$개로, $m = 0, 1, 2$에서 $1, 2, 6$입니다. 문법 $S \to aSbS \mid bSaS \mid \varepsilon$을 그대로 식으로 옮긴 $B = 1 + 2X^2 B^2$의 계수는 이 개수가 아닙니다. 이 식을 만족하는 $B$의 $2$차 계수는 $2$이지만 $4$차 계수는 $2(2 + 2) = 8$입니다. 이 문법은 모호해서 $abab$와 $baba$가 두 번씩 세어지기 때문입니다.
:::

## 확인 질문

:::check[길이가 10 인 올바른 괄호열은 몇 개일까요?]
$d_{10} = \frac{1}{6} C(10, 5) = \frac{252}{6} = 42$개입니다. 점화식으로는 $14 + 5 + 4 + 5 + 14 = 42$입니다.
:::

:::check[(2)의 증명은 실수 대신 복소수를 계수로 하는 다항식에서도 그대로 될까요?]
그대로는 안 됩니다. 복소수의 제곱은 음수일 수 있어서 $r^2 = -4q^2$이 모순이 아닙니다. 다른 방법을 씁니다. $1 - 4X^2 = (1 - 2X)(1 + 2X)$에서 $\frac{1}{2}$이 근으로 나오는 횟수를 보면, 왼쪽 $R^2$에서는 짝수이고 오른쪽 $Q^2(1 - 4X^2)$에서는 홀수이므로 모순입니다.
:::
