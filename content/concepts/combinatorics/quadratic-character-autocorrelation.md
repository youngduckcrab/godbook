---
title: 제곱 판정값을 옮겨 곱한 합
title_en: Autocorrelation of the Quadratic Character
aliases: [제곱 판정값의 자기상관, 이차 지표의 자기상관, autocorrelation of the quadratic character]
kind: lemma
field: combinatorics
msc: ["11T24", "05B20"]
level: undergrad
summary: 원소의 개수 q가 홀수인 유한체에서, 제곱 판정값의 표를 옮겨 원래의 표와 칸마다 곱하여 모두 더하면 늘 −1이다. 이것으로 두 칸의 값을 미리 정한 자리의 개수를 센다. −1이 제곱인지는 q를 4로 나눈 나머지로 정해진다.
requires: [even-and-odd, division-theorem, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, set-operations, ring, ring-basic-properties, field, finite-products-in-a-commutative-ring, order-of-a-finite-field, squares-in-a-finite-field, sum-over-a-finite-set-in-an-abelian-group, congruence-modulo-n, integers-modulo-n]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "6절 Squares in finite fields, Corollary 6.2 와 Lemma 6.4, p. 29; Theorem 6.14 의 증명, p. 35–36"
    checked: original
    note: "출처도 q 가 홀수인 아무 유한체에서 말한다. Corollary 6.2 가 (1)이다. Lemma 6.4 는 a + b = c 인 쌍에 걸친 σ(a)σ(b) 의 합이 c ≠ 0 이면 −σ(−1), c = 0 이면 σ(−1)(q − 1) 이라는 것이고, a 를 −x 로, b 를 x + c 로 놓으면 (2)가 된다. 0 이 아닌 a 마다 제곱을 떼어 내고 a 의 역원으로 바꾸어 더하는 길도 출처의 것이다. 출처는 먼저 c = 1 로 옮긴 뒤 계산하고, 이 항목은 옮기지 않고 계산한다. (3)의 마지막 문장의 개수는 Theorem 6.14 의 증명에 있다. 출처는 x² − y² = v − w 의 해의 개수로 세고, 이 항목은 (2)의 합에서 네 가지 부호의 경우를 한꺼번에 센다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.4절 The Assmus-Mattson Theorem and analogues, 제곱 판정값 χ 의 정의, p.15"
    checked: original
    note: "홀수인 소수의 거듭제곱 q 마다 원소가 q 개인 체에서 0, 1, −1 의 값을 갖는 같은 함수를 정하고 르장드르 기호라 부른다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[order-of-a-finite-field|유한체]]이고 원소의 개수 $q = |F|$가 홀수라 하자. [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 (1)에 의해 $F$의 표수는 $2$가 아니므로 그 항목의 제곱 판정값 $s_F$가 정해진다. 곧 $s_F(0) = 0$이고, $c \ne 0$이면 $c$가 제곱일 때 $s_F(c) = 1$, 아닐 때 $s_F(c) = -1$이다. $s_F(c)$는 정수이고, 아래의 합은 정수의 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]이다. $\equiv$는 [[congruence-modulo-n|합동]]이다. $q$는 홀수이므로 $q \equiv 1 \pmod 4$이거나 $q \equiv 3 \pmod 4$이다. 다음이 성립한다.

1. ($-1$의 제곱 판정값) $q \equiv 1 \pmod 4$이면 $s_F(-1) = 1$이고, $q \equiv 3 \pmod 4$이면 $s_F(-1) = -1$이다. 따라서 $c \in F$이면 앞의 경우에 $s_F(-c) = s_F(c)$이고 뒤의 경우에 $s_F(-c) = -s_F(c)$이다.
2. (옮겨 곱한 합) $a, b \in F$이면
   $$
   \begin{aligned}
   &\sum_{x \in F} s_F(x - a)\, s_F(x - b) \\
   &\quad = \begin{cases} q - 1 & (a = b) \\ -1 & (a \ne b) \end{cases}
   \end{aligned}
   $$
   이다. 특히 $u \in F$이고 $u \ne 0$이면 $\sum_{x \in F} s_F(x)\, s_F(x + u) = -1$이다.
3. (두 값을 정한 자리의 개수) $u \in F$, $u \ne 0$이고 $\alpha, \beta \in \{1, -1\}$이라 하자. $s_F(x) = \alpha$이고 $s_F(x + u) = \beta$인 $x \in F$의 개수를 $N$이라 하면
   $$
   \begin{aligned}
   4N = q - 2 &- \alpha\, s_F(-u) \\
   &- \beta\, s_F(u) - \alpha\beta
   \end{aligned}
   $$
   이다. 특히 $q \equiv 3 \pmod 4$이면, $x$와 $x + u$가 둘 다 $0$이 아닌 제곱인 $x \in F$는 $u$와 무관하게 $\frac{q - 3}{4}$개이다.
:::

:::english
Let $F$ be a finite field whose number of elements $q = |F|$ is odd. Then the characteristic of $F$ is not $2$, so the quadratic character $s_F$ is defined: $s_F(0) = 0$, and for $c \ne 0$ we have $s_F(c) = 1$ if $c$ is a square and $s_F(c) = -1$ if it is not. The value $s_F(c)$ is an integer, and the sums below are sums of integers over a finite set. The symbol $\equiv$ denotes congruence. Since $q$ is odd, $q \equiv 1 \pmod 4$ or $q \equiv 3 \pmod 4$. The following hold.

1. (The value at $-1$) If $q \equiv 1 \pmod 4$ then $s_F(-1) = 1$, and if $q \equiv 3 \pmod 4$ then $s_F(-1) = -1$. Consequently, for $c \in F$, we have $s_F(-c) = s_F(c)$ in the former case and $s_F(-c) = -s_F(c)$ in the latter.
2. (Sums of shifted products) If $a, b \in F$, then
   $$
   \begin{aligned}
   &\sum_{x \in F} s_F(x - a)\, s_F(x - b) \\
   &\quad = \begin{cases} q - 1 & (a = b) \\ -1 & (a \ne b). \end{cases}
   \end{aligned}
   $$
   In particular, if $u \in F$ and $u \ne 0$, then $\sum_{x \in F} s_F(x)\, s_F(x + u) = -1$.
3. (Counting positions with two prescribed values) Let $u \in F$, $u \ne 0$, and $\alpha, \beta \in \{1, -1\}$. If $N$ is the number of $x \in F$ with $s_F(x) = \alpha$ and $s_F(x + u) = \beta$, then
   $$
   \begin{aligned}
   4N = q - 2 &- \alpha\, s_F(-u) \\
   &- \beta\, s_F(u) - \alpha\beta.
   \end{aligned}
   $$
   In particular, if $q \equiv 3 \pmod 4$, then the number of $x \in F$ such that $x$ and $x + u$ are both nonzero squares is $\frac{q - 3}{4}$, independently of $u$.
:::

## 직관

체의 원소를 한 줄로 늘어놓고 칸마다 제곱이면 $+$, 아니면 $-$, $0$이면 $0$을 적어 봅니다. 이 띠를 한 장 더 만들어 $u$만큼 옮긴 뒤 원래의 띠와 겹칩니다. 두 띠의 부호가 같은 칸은 $+1$, 다른 칸은 $-1$로 세어 모두 더한 것이 (2)의 합입니다.

옮기지 않으면 $0$이 아닌 칸이 모두 맞으므로 합은 $q - 1$로 가장 큽니다. 조금이라도 옮기면 맞는 칸과 어긋나는 칸이 거의 반반이 되고, 합은 옮긴 거리와 관계없이 $-1$입니다. 이 띠는 옮긴 자신과 거의 닮지 않았고, 닮지 않은 정도까지 고릅니다. 옮긴 띠들을 행으로 쌓아 행렬을 만들면 서로 다른 두 행이 거의 직교하는 것은 이 때문입니다.

$q \equiv 1 \pmod 4$일 때의 (2)의 둘째 문장은 [[paley-graph|페일리 그래프]]의 (3)에 있습니다. 여기서는 $q \equiv 3 \pmod 4$인 체까지 한꺼번에 다룹니다. 두 경우의 차이는 (1)이 말하는 부호에서 나타납니다.

## 증명

:::idea
$y \ne 0$이면 $y(y + u) = y^2(1 + uy^{-1})$이다. 제곱을 곱해도 제곱 판정값은 바뀌지 않으므로 $s_F(y)s_F(y + u) = s_F(1 + uy^{-1})$이고, $1 + uy^{-1}$은 $1$이 아닌 모든 원소를 한 번씩 지난다.
:::

:::hint
$s_F$를 $F$ 전체에서 더하면 얼마입니까? 거기에서 $x = 1$ 하나만 빼면 얼마입니까?
:::

:::hint
(3)에서는 $\alpha$, $\beta$가 $1$이나 $-1$일 때 $(1 + \alpha s)(1 + \beta t)$가 $s, t \in \{1, -1\}$에서 어떤 값을 갖는지 보십시오.
:::

:::proof
유한체의 제곱인 원소의 번호를 그대로 쓴다. 체의 원소의 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, 유한집합 위의 합의 번호는 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 것이다. 나눗셈 정리([[division-theorem]])에 의해 $q$를 $4$로 나눈 나머지는 $0, 1, 2, 3$ 가운데 하나이고, $q$가 홀수이므로 $1$이나 $3$이다.

**(1).** 유한체의 제곱인 원소의 (1)에 의해 $q = 2m + 1$인 자연수 $m$이 있고, (2)에 의해 $(-1)^m = s_F(-1) \cdot 1$이다. $q \equiv 1 \pmod 4$이면 $2m$이 $4$의 배수이므로 $m$은 짝수이고, $(-1)(-1) = 1$([[ring-basic-properties|환의 기본 성질]]의 (6))이므로 $(-1)^m = 1$이다. $q \equiv 3 \pmod 4$이면 $2m - 2$가 $4$의 배수이므로 $m$은 홀수이고 $(-1)^m = -1$이다. $0, 1, -1$은 $F$의 서로 다른 원소이므로(유한체의 제곱인 원소의 (2)) $s_F(-1)$은 앞의 경우 $1$, 뒤의 경우 $-1$이다. 나머지는 $-c = (-1)c$와 곱셈성 (3)에서 나온다.

**(2).** $a = b$이면 합의 항은 $x = a$에서 $0$이고 나머지 $q - 1$개의 $x$에서 $s_F(x - a)^2 = 1$이므로 합은 $q - 1$이다.

$a \ne b$라 하고 $u = a - b$로 두면 $u \ne 0$이다. $x$를 $x - a$로 보내는 함수 $F \to F$는 전단사이고 $x - b = (x - a) + u$이므로, 유한집합 위의 합의 (3)에 의해 구하는 합은 $\sum_{y \in F} s_F(y)\, s_F(y + u)$이다. $y = 0$인 항은 $0$이다. $y \ne 0$이면
$$
y(y + u) = (1 + uy^{-1})\,y^2
$$
이므로 곱셈성 (3)에 의해
$$
s_F(y)\,s_F(y + u) = s_F(1 + uy^{-1})
$$
이다. $y$를 $1 + uy^{-1}$로 보내는 함수 $F - \{0\} \to F - \{1\}$은 전단사이다. $y \ne 0$이면 $uy^{-1} \ne 0$이므로 값이 $F - \{1\}$에 들고, $z$를 $u(z - 1)^{-1}$로 보내는 함수 $F - \{1\} \to F - \{0\}$이 역함수이기 때문이다. 따라서 합은
$$
\begin{aligned}
\sum_{z \in F - \{1\}} s_F(z) &= \sum_{z \in F} s_F(z) - s_F(1) \\
&= 0 - 1 = -1
\end{aligned}
$$
이다. 첫 등식은 유한집합 위의 합의 (7)의 (ii), 둘째 등식은 유한체의 제곱인 원소의 (5)와 $1 = 1^2$에서 나온다. 특히 $u \ne 0$이면 $a = 0$, $b = -u$로 두어 마지막 문장을 얻는다.

**(3).** $E = F - \{0, -u\}$로 두면 $u \ne 0$이므로 $|E| = q - 2$이다. $x \in E$이면 $s_F(x)$와 $s_F(x + u)$는 $1$이나 $-1$이고, 정수
$$
(1 + \alpha s_F(x))(1 + \beta s_F(x + u))
$$
는 $s_F(x) = \alpha$이고 $s_F(x + u) = \beta$일 때 $4$, 그 밖에는 $0$이다. $\alpha s_F(x)$는 $s_F(x) = \alpha$이면 $1$, 아니면 $-1$이고 $\beta s_F(x + u)$도 그렇기 때문이다. $x = 0$이거나 $x = -u$이면 두 값 가운데 하나가 $0$이므로 $N$에 세지 않는다. 따라서 이 정수를 $E$ 위에서 더하고 유한집합 위의 합의 (4)와 (6)으로 펼치면
$$
\begin{aligned}
4N = |E| &+ \alpha \sum_{x \in E} s_F(x) \\
&+ \beta \sum_{x \in E} s_F(x + u) \\
&+ \alpha\beta \sum_{x \in E} s_F(x)\,s_F(x + u)
\end{aligned}
$$
이다. 유한체의 제곱인 원소의 (5)와 $s_F(0) = 0$에 의해 첫째 합은 $-s_F(-u)$이다. $x$를 $x + u$로 보내는 함수 $F \to F$는 전단사이므로 $\sum_{x \in F} s_F(x + u) = 0$이고, 여기에서 $x = 0$과 $x = -u$의 항 $s_F(u)$, $0$을 빼면 둘째 합은 $-s_F(u)$이다. 셋째 합에서 뺀 두 항은 $0$이므로 셋째 합은 (2)에 의해 $-1$이다. 이것을 넣으면 식을 얻는다.

$q \equiv 3 \pmod 4$이고 $\alpha = \beta = 1$이면 (1)에 의해 $s_F(-u) + s_F(u) = 0$이므로 $4N = q - 3$이다.
:::

## 예시와 반례

:::example[원소가 일곱인 체]
$F = \mathbb{Z}_7$에서 $0$이 아닌 제곱은 $[1]$, $[2]$, $[4]$입니다. $x = [0], [1], \dots, [6]$의 차례로 $s_F(x)$와 $s_F(x + [1])$을 적으면 다음과 같습니다.

| $x$ | $[0]$ | $[1]$ | $[2]$ | $[3]$ | $[4]$ | $[5]$ | $[6]$ |
|---|---|---|---|---|---|---|---|
| $s_F(x)$ | $0$ | $1$ | $1$ | $-1$ | $1$ | $-1$ | $-1$ |
| $s_F(x + [1])$ | $1$ | $1$ | $-1$ | $1$ | $-1$ | $-1$ | $0$ |
| 곱 | $0$ | $1$ | $-1$ | $-1$ | $-1$ | $1$ | $0$ |

곱의 합은 $-1$입니다. $x$와 $x + [1]$이 둘 다 $0$이 아닌 제곱인 것은 $x = [1]$ 하나이고, (3)의 $\frac{7 - 3}{4} = 1$과 맞습니다. $7 \equiv 3 \pmod 4$이므로 $s_F(-c) = -s_F(c)$이고, 실제로 첫 줄은 $[1]$과 $[6]$, $[2]$와 $[5]$, $[3]$과 $[4]$에서 부호가 서로 반대입니다.
:::

:::example[원소가 다섯인 체에서는 개수가 u에 따라 다르다]
$F = \mathbb{Z}_5$에서 $0$이 아닌 제곱은 $[1]$, $[4]$입니다. $u = [1]$이면 $x$와 $x + u$가 둘 다 $0$이 아닌 제곱인 $x$는 없고, $u = [3]$이면 $x = [1]$ 하나입니다. (3)의 식도 $u = [1]$에서 $4N = 5 - 2 - 1 - 1 - 1 = 0$, $u = [3]$에서 $4N = 5 - 2 + 1 + 1 - 1 = 4$를 줍니다. 두 체의 차이는 (1)에 있습니다. 여기서는 $s_F(u) + s_F(-u)$가 $0$이 아니라 $2s_F(u)$입니다.
:::

:::counterexample[체 대신 법 9의 정수를 쓰면]
$\mathbb{Z}_9$는 체가 아닙니다. $0$이 아닌 제곱은 $[1]$, $[4]$, $[7]$이고, 제곱이 아닌 원소는 $[2]$, $[3]$, $[5]$, $[6]$, $[8]$로 다섯입니다. 같은 규칙으로 $[0]$에 $0$, 앞의 셋에 $1$, 뒤의 다섯에 $-1$을 주면 모두 더한 값부터 $0$이 아니라 $-2$입니다. $u = [3]$만큼 옮겨 곱한 합도 $-1$이 아닙니다. $[0]$과 $[6]$에서는 곱이 $0$이고, $[3]$에서는 $-1$과 $-1$의 곱인 $1$, 나머지 여섯 원소에서는 $x$와 $x + [3]$의 값이 같아 $1$이므로 합은 $7$입니다. 원소가 아홉 개인 체를 쓰려면 $\mathbb{Z}_9$가 아니라 다른 환을 써야 합니다.
:::

## 확인 질문

:::check[원소가 $11$개인 체에서 $x$는 제곱이 아니고 $x + 1$은 $0$이 아닌 제곱인 $x$는 몇 개인가?]
$11 \equiv 3 \pmod 4$이므로 $s_F(-1) = -1$이고 $s_F(1) = 1$입니다. (3)에 $\alpha = -1$, $\beta = 1$, $u = 1$을 넣으면 $4N = 11 - 2 + s_F(-1) - s_F(1) + 1 = 9 - 1 - 1 + 1 = 8$이므로 두 개입니다. $\mathbb{Z}_{11}$의 $0$이 아닌 제곱 $[1]$, $[3]$, $[4]$, $[5]$, $[9]$로 직접 찾으면 $x = [2]$와 $x = [8]$입니다.
:::

:::check[원소가 $q$개인 체에서 $\sum_{x \in F} (s_F(x) - s_F(x + u))^2$은 $u \ne 0$일 때 얼마인가?]
제곱을 펼치면 $\sum s_F(x)^2 + \sum s_F(x + u)^2 - 2\sum s_F(x)s_F(x + u)$입니다. 앞의 두 합은 $q - 1$씩이고 (2)에 의해 마지막 합은 $-1$이므로 $2(q - 1) + 2 = 2q$입니다. $u$에 따라 달라지지 않습니다.
:::
