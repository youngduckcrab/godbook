---
title: 오각수
title_en: Generalized Pentagonal Numbers
aliases: ["일반화된 오각수", "일반 오각수", "pentagonal numbers", "generalized pentagonal numbers"]
kind: definition
field: number-theory
msc: ["11B83", "11P81", "05A17"]
level: undergrad
summary: "정수 j 에 대한 수 j(3j − 1)/2 를 오각수로 정의하고, 서로 다른 j 가 서로 다른 수를 준다는 것, 크기순, 이어지는 정수의 합으로 쓰는 식, 24m + 1 이 제곱수인지로 하는 판정을 증명한다."
requires: [even-and-odd, finite-sum-of-reals, division-theorem]
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.2. Euler’s pentagonal number theorem, Definition 4.2.1, p. 224; 4.3.4. Application: A recursion for the sum of divisors, p. 238"
    checked: original
    note: "정의는 Definition 4.2.1 과 같다. 출처는 k 가 음수인 것까지 모두 pentagonal number 라 부르고, −5 부터 5 까지의 표를 준다. (3)의 크기순 부등식은 238 쪽에 확인하기 쉬운 사실로 적혀 있고, 거기서 오각수가 서로 다르며 주어진 수가 오각수일 때 그 번호가 하나로 정해진다는 것((4)의 뒷부분)을 얻는다."
  - ref: mathlib4-integer-partitions
    loc: "Combinatorics/Enumerative/Pentagonal/Basic.lean, def pentagonal, 33행, pentagonal_neg, 37행, two_mul_natCast_pentagonal, 43행, pentagonal_injective, 50행, pentagonal_lt_pentagonal_neg, 59행, pentagonal_neg_lt_pentagonal_add_one, 62행"
    checked: original
    note: "정수 전체에서 정의하고, 두 배한 식과 단사, (3)의 두 부등식을 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
정수 $j$에 대하여
$$
\omega(j) = \frac{j(3j - 1)}{2}
$$
로 정한다. $j$가 홀수이면 $3j - 1$이 짝수이므로 $j$와 $3j - 1$ 가운데 하나는 짝수이고, 따라서 $\omega(j)$는 정수이다([[even-and-odd|짝수와 홀수]]). 어떤 정수 $j$에 대하여 $\omega(j)$인 정수를 **오각수**(pentagonal number)라 한다. $j \ge 1$인 $\omega(j)$만 오각수라 하고 여기서 정한 것은 "일반화된 오각수"라 부르는 책도 있다. 이 강의에서는 $j$가 $0$이거나 음수인 것도 오각수라 한다.

다음이 성립한다.

1. (간단한 식) $j$가 정수이면 다음이 성립한다.
   $$
   \begin{aligned}
   &2\omega(j) = j(3j - 1), \\
   &\omega(-j) = \frac{j(3j + 1)}{2} = \omega(j) + j, \\
   &24\omega(j) + 1 = (6j - 1)^2
   \end{aligned}
   $$
2. (이어지는 정수의 합) $j \ge 1$이면 다음이 성립한다. $\sum$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다.
   $$
   \begin{aligned}
   &\omega(j) = \sum_{i=1}^{j} (3i - 2) = \sum_{i=j}^{2j-1} i, \\
   &\omega(-j) = \sum_{i=j+1}^{2j} i
   \end{aligned}
   $$
3. (크기순) $j \ge 1$이면 $\omega(-j) - \omega(j) = j$이고 $\omega(j + 1) - \omega(-j) = 2j + 1$이다. 따라서
   $$
   \begin{aligned}
   &0 = \omega(0) < \omega(1) < \omega(-1) \\
   &\quad < \omega(2) < \omega(-2) \\
   &\quad < \omega(3) < \cdots
   \end{aligned}
   $$
   이다. 처음 몇 개는 $0, 1, 2, 5, 7, 12, 15$, $22, 26, 35, 40, 51, 57$이다.
4. (서로 다르다) 모든 정수 $j$에서 $\omega(j) \ge |j|$이다. $j \ne j'$인 정수이면 $\omega(j) \ne \omega(j')$이다. 따라서 정수 $n$에 대하여 $\omega(j) \le n$인 정수 $j$는 유한 개이고, $\omega(j) = n$인 정수 $j$는 많아야 하나이다.
5. (판정) 정수 $m$이 오각수인 것은 정확히 $24m + 1$이 어떤 정수의 제곱일 때이다.
:::

:::english
For an integer $j$ put
$$
\omega(j) = \frac{j(3j - 1)}{2}.
$$
One of $j$ and $3j - 1$ is even (the first if $j$ is even, the second if $j$ is odd), so $\omega(j)$ is an integer. An integer of the form $\omega(j)$ for some integer $j$ is called a **pentagonal number**. Some books reserve this name for $\omega(j)$ with $j \ge 1$ and call the numbers defined here "generalized pentagonal numbers". In this course the numbers with $j$ zero or negative are also called pentagonal numbers.

The following hold.

1. (Simple formulas) For an integer $j$,
   $$
   \begin{aligned}
   &2\omega(j) = j(3j - 1), \\
   &\omega(-j) = \frac{j(3j + 1)}{2} = \omega(j) + j, \\
   &24\omega(j) + 1 = (6j - 1)^2.
   \end{aligned}
   $$
2. (Sums of consecutive integers) For $j \ge 1$, with $\sum$ the finite sum of real numbers,
   $$
   \begin{aligned}
   &\omega(j) = \sum_{i=1}^{j} (3i - 2) = \sum_{i=j}^{2j-1} i, \\
   &\omega(-j) = \sum_{i=j+1}^{2j} i.
   \end{aligned}
   $$
3. (Order) For $j \ge 1$, $\omega(-j) - \omega(j) = j$ and $\omega(j + 1) - \omega(-j) = 2j + 1$. Hence
   $$
   \begin{aligned}
   &0 = \omega(0) < \omega(1) < \omega(-1) \\
   &\quad < \omega(2) < \omega(-2) \\
   &\quad < \omega(3) < \cdots.
   \end{aligned}
   $$
   The first few are $0, 1, 2, 5, 7, 12, 15$, $22, 26, 35, 40, 51, 57$.
4. (Distinctness) $\omega(j) \ge |j|$ for every integer $j$. If $j \ne j'$ are integers, then $\omega(j) \ne \omega(j')$. Hence for an integer $n$ there are only finitely many integers $j$ with $\omega(j) \le n$, and at most one integer $j$ with $\omega(j) = n$.
5. (A test) An integer $m$ is a pentagonal number if and only if $24m + 1$ is the square of an integer.
:::

## 직관

$1$, $1 + 4 = 5$, $1 + 4 + 7 = 12$처럼 $3$씩 커지는 수를 차례로 더하면 $j \ge 1$인 $\omega(j)$가 나옵니다. $1, 2, 3, \dots$을 더한 삼각수, $1, 3, 5, \dots$를 더한 제곱수의 다음 차례입니다.

같은 식에 음의 정수를 넣으면 $2, 7, 15, \dots$가 나옵니다. 두 줄을 함께 크기순으로 놓으면 $1, 2, 5, 7, 12, 15, \dots$로 번갈아 나타나고, 이웃한 수의 차는 $1, 3, 2, 5, 3, 7, 4, 9, \dots$입니다. 두 줄을 하나로 묶어 주는 것이 $24\omega(j) + 1 = (6j - 1)^2$입니다. $6j - 1$은 $j$가 정수 전체를 움직일 때 부호를 무시하면 $2$와 $3$으로 나누어떨어지지 않는 양의 정수를 꼭 한 번씩 지나갑니다. 그래서 오각수인지 묻는 것이 제곱수인지 묻는 것으로 바뀝니다.

## 증명

:::idea
(1)은 전개이고 (2)–(4)는 (1)에서 나온다. (5)는 $24m + 1 = x^2$이면 $x$가 $2$로도 $3$으로도 나누어떨어지지 않아 $x$나 $-x$가 $6j - 1$ 꼴이라는 것을 쓴다.
:::

:::hint
$x$를 $6$으로 나눈 나머지는 $1$이나 $5$이다. 나머지가 $1$이면 $-x$를 본다.
:::

:::proof
**1의 증명.** 첫째는 정의이다. $\omega(-j) = \frac{(-j)(-3j - 1)}{2} = \frac{j(3j + 1)}{2}$이고, $\frac{j(3j+1)}{2} - \frac{j(3j-1)}{2} = j$이다. $24\omega(j) + 1 = 12j(3j - 1) + 1 = 36j^2 - 12j + 1 = (6j - 1)^2$이다.

**3의 증명.** 첫 등식은 (1)이다. (1)에 의해
$$
\begin{aligned}
&2\omega(j + 1) - 2\omega(-j) \\
&\quad = (j + 1)(3j + 2) - j(3j + 1) \\
&\quad = 4j + 2
\end{aligned}
$$
이므로 둘째 등식이 성립한다. $j \ge 1$이면 $j > 0$이고 $2j + 1 > 0$이며, $\omega(0) = 0 < 1 = \omega(1)$이므로 부등식들이 성립한다. 값은 식에 $j = 0, 1, -1, \dots, 6, -6$을 넣은 것이다.

**2의 증명.** $j$에 대한 귀납법을 쓴다. $j = 1$이면 $\omega(1) = 1$이고 세 합은 차례로 $1$, $1$, $2$이다. $\omega(-1) = 2$이다. $j$에서 성립한다고 하자. (3)에 의해 $\omega(j + 1) = \omega(j) + 3j + 1$이다. 첫째 합은 $3(j + 1) - 2 = 3j + 1$만큼 커진다. 둘째 합은 $j$부터 $2j - 1$까지의 합에서 $j + 1$부터 $2j + 1$까지의 합으로 바뀌므로 $2j + (2j + 1) - j = 3j + 1$만큼 커진다. $\omega(-(j + 1)) = \omega(j + 1) + (j + 1)$이고, 셋째 합은 둘째 합에서 $j$를 빼고 $2j$를 더한 것이므로 언제나 둘째 합보다 $j$만큼 크다. 그러므로 $j + 1$에서도 성립한다.

**4의 증명.** $j = 0$이면 $\omega(0) = 0$이다. $j \ge 1$이면 $3j - 1 \ge 2$이므로 $2\omega(j) \ge 2j$이고, $\omega(-j) = \omega(j) + j \ge j$이다. 따라서 $\omega(j) \ge |j|$이다. $\omega(j) = \omega(j')$이면 (1)에 의해 $(6j - 1)^2 = (6j' - 1)^2$이므로 $6j - 1 = 6j' - 1$이거나 $6j - 1 = -(6j' - 1)$이다. 뒤의 경우 $6(j + j') = 2$, 곧 $3(j + j') = 1$인데 $1$은 $3$의 배수가 아니다. 따라서 $j = j'$이다. $\omega(j) \le n$이면 $|j| \le n$이므로 그런 $j$는 유한 개이다.

**5의 증명.** $m = \omega(j)$이면 (1)에 의해 $24m + 1 = (6j - 1)^2$이다. 거꾸로 $24m + 1 = x^2$인 정수 $x$가 있다고 하자. $x$를 $6$으로 나눈 나머지를 $r$이라 하자([[division-theorem|나눗셈 정리]]). $r$이 $0$, $2$, $4$이면 $x$가 짝수이므로 $x^2$이 짝수이고, $r = 3$이면 $x$가 $3$의 배수이므로 $x^2$이 $3$의 배수이다. 그러나 $24m + 1$은 홀수이고, $3 \cdot 8m + 1$이므로 $3$의 배수가 아니다. 따라서 $r = 1$이거나 $r = 5$이다. $x = 6k + 5$이면 $j = k + 1$로 두어 $x = 6j - 1$이고, $x = 6k + 1$이면 $j = -k$로 두어 $-x = 6j - 1$이다. 어느 경우나 $24m + 1 = (6j - 1)^2 = 24\omega(j) + 1$이므로 $m = \omega(j)$이다.
:::

## 예시와 반례

:::example[$100$이 오각수인지]
$24 \cdot 100 + 1 = 2401 = 49^2$이므로 (5)에 의해 $100$은 오각수입니다. $49 = 6 \cdot 8 + 1$이므로 $j = -8$이고, 실제로 $\omega(-8) = \frac{8 \cdot 25}{2} = 100$입니다. $101$은 $24 \cdot 101 + 1 = 2425$이고 $49^2 < 2425 < 50^2$이므로 오각수가 아닙니다.
:::

:::example[가장 작은 항이 $j$인 이어지는 $j$개의 수]
$j = 4$이면 $4 + 5 + 6 + 7 = 22 = \omega(4)$이고 $5 + 6 + 7 + 8 = 26 = \omega(-4)$입니다. (2)의 뒤의 두 식이고, 두 합의 차는 $8 - 4 = 4$입니다.
:::

:::counterexample[제곱근의 나머지]
(5)의 증명에서 $x$가 언제나 $6j - 1$ 꼴인 것은 아닙니다. $m = 2$이면 $24m + 1 = 49$이고 $7 = 6 \cdot 1 + 1$입니다. $6j - 1$ 꼴인 것은 $-7 = 6 \cdot (-1) - 1$이고, 그래서 $2 = \omega(-1)$입니다. $j \ge 1$만 허락하면 $24m + 1$이 제곱수인데도 오각수가 아닌 $m = 2$가 생깁니다.
:::

## 확인 질문

:::check[$n = 13$일 때 $\omega(j) \le n$인 정수 $j$는 몇 개인가?]
$6$개입니다. $13$ 이하인 오각수는 $0, 1, 2, 5, 7, 12$이고, 차례로 $j = 0, 1, -1, 2, -2, 3$입니다. (4)에 의해 오각수마다 $j$는 하나뿐입니다.
:::

:::check[음의 정수 가운데 오각수가 있는가?]
없습니다. (4)에 의해 $\omega(j) \ge |j| \ge 0$입니다. (5)로 보아도 $m \le -1$이면 $24m + 1 < 0$이어서 제곱이 될 수 없습니다.
:::
