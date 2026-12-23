---
title: 세 삼각수 정리
title_en: The Three Triangular Number Theorem
aliases: [가우스의 세 삼각수 정리, 삼각수, 유레카 정리, triangular number, "Gauss's Eureka theorem", sums of three triangular numbers]
kind: theorem
field: number-theory
msc: ["11E25", "11D09"]
level: undergrad
summary: 1 부터 k 까지의 합 0, 1, 3, 6, 10, … 을 삼각수라 한다. 0 이상인 정수는 모두 세 삼각수의 합이다. 8n + 3 을 세 홀수의 제곱의 합으로 쓰는 것과 n 을 세 삼각수의 합으로 쓰는 것이 같은 일이기 때문이다.
proof: full
requires: [even-and-odd, congruence-modulo-n, sum-of-two-squares-theorem, three-square-theorem]
sources:
  - ref: moreno-three-squares
    loc: "1. Introduction, p.1; 1절 On sums of squares and triangular numbers 의 첫 문단, Theorem 1, 2, p.2; Theorem 4 앞의 문장, p.3"
    checked: original
    note: "p.1 은 모든 자연수가 세 개 이하의 삼각수의 합이라는 가우스의 정리를 1796년 7월 10일의 일기와 함께 소개하고, 이것이 8m + 3 꼴의 수가 모두 세 홀수의 제곱의 합이라는 진술과 동치라고 증명 없이 적는다. (1)의 (ii)가 그 까닭이다. p.2 는 t_k = k(k+1)/2 를 k 번째 삼각수라 부른다. 같은 절의 Theorem 2(p.2)는 두 삼각수의 합으로 쓰는 방법의 개수를 4n + 1 의 약수로 세는 정리이고, 확인 질문 '두 삼각수의 합인 $n$에 대하여 $4n + 1$은 두 제곱수의 합임을 보이고, $5$가 두 삼각수의 합이 아님을 설명해 보세요.' 에도 4n + 1 이 나온다. Theorem 1(p.2)은 양의 정수가 두 제곱수와 삼각수 하나의 합이고 두 삼각수와 제곱수 하나의 합이기도 하다는 정리이다. p.3 은 가우스의 정리를 Eureka theorem 이라 부른다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "3.2절 Combinations, 표 3.11 과 그 아래의 문단, p.108; 그림 3.8, p.109"
    checked: original
    note: "삼각형으로 늘어놓은 점의 개수 1, 3, 6, 10, … 을 삼각수라 부르고 n 번째 삼각수가 처음 n 개의 자연수의 합이라고 적는다. 직관의 첫 문장과 같은 설명이다. 0 은 넣지 않는다."
  - ref: open-logic-project-text
    loc: "Pairing Functions and Codes 절, content/sets-functions-relations/size-of-sets/pairing.tex:31–35"
    checked: original
    note: "0 부터 시작하는 삼각수의 열과 식 k(k+1)/2 를 적는다. 이 항목처럼 0 도 삼각수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
정수 $n$이 **삼각수**(triangular number)인 것은 정확히 $2n = k(k + 1)$인 정수 $k \ge 0$이 있을 때이다. $k$가 정수이면 $k$와 $k + 1$ 가운데 하나는 [[even-and-odd|짝수]]이므로 $\dfrac{k(k+1)}{2}$은 정수이고, $k = 0, 1, 2, \dots$에 대하여 $0, 1, 3, 6, 10, 15, \dots$가 삼각수이다. $0$도 삼각수이다. 다음이 성립한다.

1. (제곱수로 옮기기) $n$은 정수이다.
   - (i) $n$이 삼각수인 것은 정확히 $8n + 1$이 어떤 정수의 제곱일 때이다.
   - (ii) $k$, $l$, $m$이 $0$ 이상인 정수라 하자. 다음 두 등식은 같은 조건이다.
     $$
     \begin{aligned}
     &n = \frac{k(k+1)}{2} + \frac{l(l+1)}{2} \\
     &\quad + \frac{m(m+1)}{2}, \\
     &8n + 3 \\
     &\quad = (2k+1)^2 + (2l+1)^2 \\
     &\quad\quad + (2m+1)^2.
     \end{aligned}
     $$
2. (**세 삼각수 정리**, 가우스) $0$ 이상인 모든 정수는 세 삼각수의 합이다.
:::

:::english
An integer $n$ is a **triangular number** if and only if there is an integer $k \ge 0$ with $2n = k(k + 1)$. For every integer $k$ one of $k$ and $k + 1$ is even, so $\dfrac{k(k+1)}{2}$ is an integer, and for $k = 0, 1, 2, \dots$ the triangular numbers are $0, 1, 3, 6, 10, 15, \dots$. The number $0$ is also triangular. The following hold.

1. (Passing to squares) Let $n$ be an integer.
   - (i) $n$ is a triangular number if and only if $8n + 1$ is the square of an integer.
   - (ii) Let $k$, $l$, $m$ be nonnegative integers. The following two equations are equivalent.
     $$
     \begin{aligned}
     &n = \frac{k(k+1)}{2} + \frac{l(l+1)}{2} \\
     &\quad + \frac{m(m+1)}{2}, \\
     &8n + 3 \\
     &\quad = (2k+1)^2 + (2l+1)^2 \\
     &\quad\quad + (2m+1)^2.
     \end{aligned}
     $$
2. (**The three triangular number theorem**, Gauss) Every nonnegative integer is the sum of three triangular numbers.
:::

## 직관

점을 $1$개, $2$개, …, $k$개씩 줄지어 놓으면 삼각형 모양이 되고, 점의 개수가 $k$번째 삼각수입니다. 한 변에 점이 $2k + 1$개인 정사각형에서 한가운데의 점 하나를 빼면, 남은 점은 이런 삼각형 여덟 개로 나누어집니다. 식으로 쓰면 $8 \cdot \frac{k(k+1)}{2} + 1 = (2k + 1)^2$입니다.

그래서 삼각수에 관한 물음은 홀수의 제곱에 관한 물음으로 바뀝니다. 세 개를 더하면 $1$이 세 번 붙어 $8n + 3$이 됩니다. $8$로 나눈 나머지가 $3$인 수는 세 제곱수의 합 정리에서 막히지 않고, 그 세 수는 모두 홀수일 수밖에 없습니다. 남은 일은 홀수를 $2k + 1$로 쓰는 것뿐입니다.

## 증명

:::idea
$4k(k+1) + 1 = (2k+1)^2$으로 삼각수를 홀수의 제곱으로 옮기고, $8n + 3$에 세 제곱수의 합 정리를 쓴다.
:::

:::hint
$2n = k(k+1)$이면 $8n + 1$은 무엇의 제곱입니까?
:::

:::proof
정수 $k$에 대하여
$$
4k(k + 1) + 1 = (2k + 1)^2
$$
이다. 이것을 (가)라 하자.

**(1)의 증명.** (i) $2n = k(k+1)$이면 $8n + 1 = 4k(k+1) + 1 = (2k+1)^2$이다. 거꾸로 $8n + 1 = y^2$인 정수 $y$가 있다고 하자. $8n + 1$은 홀수이므로 $y$는 홀수이고, $y$를 $-y$로 바꾸어도 되므로 $y \ge 1$이라 해도 된다. $y = 2k + 1$인 정수 $k \ge 0$이 있고, (가)에 의해 $8n + 1 = 4k(k+1) + 1$이다. 따라서 $2n = k(k+1)$이다.

(ii) (가)를 $k$, $l$, $m$에 써서 더하면 둘째 등식의 오른쪽은
$$
\begin{aligned}
8\Bigl(&\frac{k(k+1)}{2} + \frac{l(l+1)}{2} \\
&+ \frac{m(m+1)}{2}\Bigr) + 3
\end{aligned}
$$
이다. 이것이 $8n + 3$과 같은 것은 정확히 첫째 등식이 성립할 때이다.

**(2)의 증명.** $n$이 $0$ 이상인 정수이면 $8n + 3$은 $0$ 이상이고 $8n + 3 \equiv 3 \pmod 8$이다([[congruence-modulo-n|합동]]). [[three-square-theorem|세 제곱수의 합 정리]]의 (3)에 의해 $8n + 3 = x^2 + y^2 + z^2$인 양의 홀수 $x$, $y$, $z$가 있다. $x = 2k + 1$, $y = 2l + 1$, $z = 2m + 1$인 정수 $k, l, m \ge 0$이 있고, (1)의 (ii)에 의해 $n$은 세 삼각수의 합이다.
:::

## 예시와 반례

:::example[4 와 5]
$8 \cdot 4 + 3 = 35 = 5^2 + 3^2 + 1^2$입니다. $5 = 2 \cdot 2 + 1$, $3 = 2 \cdot 1 + 1$, $1 = 2 \cdot 0 + 1$이므로 $4 = 3 + 1 + 0$입니다. $8 \cdot 5 + 3 = 43 = 5^2 + 3^2 + 3^2$이므로 $5 = 3 + 1 + 1$입니다.
:::

:::example[방법이 여럿인 10]
$83 = 9^2 + 1^2 + 1^2$에서 $10 = 10 + 0 + 0$을 얻고, $83 = 7^2 + 5^2 + 3^2$에서 $10 = 6 + 3 + 1$을 얻습니다. (1)의 (ii)에 의해 삼각수로 쓰는 방법과 양의 홀수의 제곱으로 쓰는 방법은 하나씩 짝이 맞습니다.
:::

:::counterexample[0 을 빼면]
$0$을 삼각수로 치지 않으면 (2)는 거짓입니다. $1$과 $2$는 세 양수의 합이 될 수 없습니다. $4$도 되지 않습니다. $4$보다 작은 양의 삼각수는 $1$과 $3$이고, 세 개를 더하면 $3$이거나 $5$ 이상이기 때문입니다.
:::

:::counterexample[세 개를 두 개로 줄이면]
$5$는 두 삼각수의 합이 아닙니다. $5$ 이하의 삼각수는 $0$, $1$, $3$이고, 둘을 더해 얻는 수는 $0$, $1$, $2$, $3$, $4$, $6$입니다.
:::

## 역사와 맥락

가우스는 1796년 7월 10일의 일기에 "ΕΥΡΗΚΑ! num = ∆ + ∆ + ∆"라고 적었습니다. 모든 자연수가 세 삼각수의 합이라는 뜻입니다(Moreno, p.1). 그래서 이 정리를 유레카 정리라고도 부릅니다(같은 글, p.3).

## 확인 질문

:::check[$2n = k(k+1)$인 음수 $k$가 있어도 $n$은 삼각수입니까?]
그렇습니다. $k \le -1$이면 $k' = -k - 1$은 $0$ 이상이고 $k'(k' + 1) = (-k - 1)(-k) = k(k + 1)$입니다. 그래서 정의에서 $k \ge 0$을 빼도 같은 수들을 얻습니다.
:::

:::check[두 삼각수의 합인 $n$에 대하여 $4n + 1$은 두 제곱수의 합임을 보이고, $5$가 두 삼각수의 합이 아님을 설명해 보세요.]
$2n = k(k+1) + l(l+1)$이면
$$
\begin{aligned}
&(k + l + 1)^2 + (k - l)^2 \\
&\quad = 2k^2 + 2l^2 + 2k + 2l + 1 \\
&\quad = 4n + 1
\end{aligned}
$$
입니다. $n = 5$이면 $4n + 1 = 21 = 3 \cdot 7$입니다. $3 \equiv 3 \pmod 4$이고 $21$에서 $3$의 지수가 $1$이므로 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 (2)에 의해 $21$은 두 제곱수의 합이 아닙니다. 따라서 $5$는 두 삼각수의 합이 아닙니다.
:::
