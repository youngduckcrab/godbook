---
title: 님 합
title_en: Nim Addition
aliases: [님 덧셈, 자리마다 더하기, 이진 자리, nim sum, nim-sum, exclusive or, XOR]
kind: theorem
field: number-theory
msc: ["91A46", "11A63"]
level: undergrad
summary: "0 이상인 정수의 새 덧셈인 님 합을 2로 나눈 몫과 나머지로 정하고, 자기 자신과의 합이 0인 교환적이고 결합적인 연산이라는 것, 님 합보다 작은 수는 두 수 가운데 하나를 줄여 얻는다는 것, 2의 거듭제곱의 합으로 셈하는 법을 증명한다."
requires: [finite-position-game, function, cartesian-product, division-theorem, even-and-odd, well-ordering-principle, mathematical-induction, strong-induction, prime-power-divisors, laws-of-exponents-for-integers, group]
proof: full
sources:
  - ref: fenner-rogers-poset-games
    loc: "2.5절 Impartial games and Sprague-Grundy theory, Definition 2.27 과 그 뒤의 예 p.18, Theorem 2.28 의 증명 p.18–19"
    checked: original
    note: "출처는 m ⊕ n 을 두 수의 이진 표시를 자리마다 'exclusive OR' 한 것으로 정의한다. 이 항목은 2 로 나눈 몫과 나머지로 정하고 (5)에서 이진 표시로 셈하는 법과 잇는다. p.18 의 예 23 ⊕ 13 = 26 은 '2 의 거듭제곱으로 셈하기'와 같다. (3)의 (ii)는 출처가 Theorem 2.28 의 증명 안에서 보이는 것이다. 출처는 두 수가 처음으로 달라지는 자리를 보고, 이 항목은 몫에 대한 귀납을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{Z}_{\ge 0}$은 $0$ 이상인 정수 전체의 집합이다. 몫과 나머지는 [[division-theorem|나눗셈 정리]]의 것이고, 정수의 거듭제곱 $2^k$($k \ge 0$, $2^0 = 1$)은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. $r, s \in \{0, 1\}$에 대하여 $r + s$를 $2$로 나눈 나머지는 $r = s$이면 $0$, $r \ne s$이면 $1$이다.

**정의.** 아래 (1)이 주는 함수 $\oplus : \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$의 $(m, n)$에서의 값을 $m \oplus n$으로 쓰고 $m$과 $n$의 **님 합**(nim sum)이라 한다. 다른 강의에서 $\oplus$는 가군이나 표현의 직합을 나타낸다. 이 강의에서 두 정수 사이의 $\oplus$는 늘 님 합이다.

$n \ge 0$이고 $m_1, \dots, m_n \in \mathbb{Z}_{\ge 0}$일 때 $t_0 = 0$, $t_k = t_{k-1} \oplus m_k$($1 \le k \le n$)로 정한 $t_n$을 $m_1 \oplus \cdots \oplus m_n$으로 쓴다. $n = 0$이면 $0$이고, (2)에 의해 $n = 1$이면 $m_1$, $n = 2$이면 앞의 님 합이다.

다음이 성립한다. 문자는 따로 말하지 않으면 $\mathbb{Z}_{\ge 0}$의 원소이다.

1. (정의) 다음을 만족하는 함수 $\oplus : \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$이 정확히 하나 있다. 모든 $a, b \in \mathbb{Z}_{\ge 0}$과 $r, s \in \{0, 1\}$에 대하여
   $$
   \begin{aligned}
   &(2a + r) \oplus (2b + s) \\
   &\quad = 2(a \oplus b) + e
   \end{aligned}
   $$
   이다. 여기서 $e$는 $r + s$를 $2$로 나눈 나머지이다.
2. (계산 법칙)
   - (i) $m \oplus n = n \oplus m$이고 $(l \oplus m) \oplus n = l \oplus (m \oplus n)$이다.
   - (ii) $m \oplus 0 = m$이고 $m \oplus m = 0$이다.
   - (iii) $m \oplus c = n \oplus c$이면 $m = n$이다. $m \oplus n = 0$인 것은 정확히 $m = n$일 때이다.
   - (iv) $(\mathbb{Z}_{\ge 0}, \oplus)$는 항등원이 $0$이고 모든 원소의 역원이 자기 자신인 아벨군이다.
3. (한 수를 줄이기)
   - (i) $a' < a$이면 $a' \oplus b \ne a \oplus b$이고, $b' < b$이면 $a \oplus b' \ne a \oplus b$이다.
   - (ii) $c < a \oplus b$이면 $c \oplus b < a$이거나 $c \oplus a < b$이다. 따라서 $a' \oplus b = c$인 $a' < a$가 있거나 $a \oplus b' = c$인 $b' < b$가 있다.
   - (iii) $a \oplus b$는 $a' < a$인 $a' \oplus b$도 $b' < b$인 $a \oplus b'$도 아닌 $0$ 이상인 정수 가운데 가장 작은 것이다.
4. (여러 수의 님 합) $c = m_1 \oplus \cdots \oplus m_n$이라 하자.
   - (i) $1 \le k \le n$이고 $m_k$를 $m'$으로 바꾸면 님 합은 $c \oplus m_k \oplus m'$이 된다.
   - (ii) $d < c$이면 $m_k \oplus c \oplus d < m_k$인 $k$가 있다. 이때 $m_k$를 $m_k \oplus c \oplus d$로 바꾸면 님 합은 $d$가 된다.
   - (iii) 두 자리의 수를 서로 바꾸어도 님 합은 같다.
5. ($2$의 거듭제곱)
   - (i) $n < 2^k$이면 $2^k \oplus n = 2^k + n$이다. 또 $m, n < 2^k$이면 $m \oplus n < 2^k$이다.
   - (ii) $i_1 > i_2 > \cdots > i_q \ge 0$인 정수에 대하여 $2^{i_1} \oplus \cdots \oplus 2^{i_q} = 2^{i_1} + \cdots + 2^{i_q}$이다($q = 0$이면 양변은 $0$이다).
   - (iii) 모든 $m \in \mathbb{Z}_{\ge 0}$에 대하여 $m = 2^{i_1} + \cdots + 2^{i_q}$이고 $i_1 > \cdots > i_q \ge 0$인 열 $i_1, \dots, i_q$($q \ge 0$)가 정확히 하나 있다.
:::

:::english
$\mathbb{Z}_{\ge 0}$ is the set of integers that are at least $0$. Quotients and remainders are as in the division theorem, and the powers $2^k$ ($k \ge 0$, $2^0 = 1$) are as in the entry on prime powers and their divisors. For $r, s \in \{0, 1\}$, the remainder of $r + s$ on division by $2$ is $0$ if $r = s$ and $1$ if $r \ne s$.

**Definition.** The value at $(m, n)$ of the function $\oplus : \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$ given by (1) below is written $m \oplus n$ and called the **nim sum** of $m$ and $n$. In other courses $\oplus$ denotes the direct sum of modules or of representations. In this course $\oplus$ between two integers is always the nim sum.

For $n \ge 0$ and $m_1, \dots, m_n \in \mathbb{Z}_{\ge 0}$, put $t_0 = 0$ and $t_k = t_{k-1} \oplus m_k$ for $1 \le k \le n$, and write $m_1 \oplus \cdots \oplus m_n$ for $t_n$. For $n = 0$ it is $0$, and by (2) it is $m_1$ for $n = 1$ and the nim sum above for $n = 2$.

The following hold. Unless stated otherwise, letters denote elements of $\mathbb{Z}_{\ge 0}$.

1. (Definition) There is exactly one function $\oplus : \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$ such that for all $a, b \in \mathbb{Z}_{\ge 0}$ and $r, s \in \{0, 1\}$,
   $$
   \begin{aligned}
   &(2a + r) \oplus (2b + s) \\
   &\quad = 2(a \oplus b) + e ,
   \end{aligned}
   $$
   where $e$ is the remainder of $r + s$ on division by $2$.
2. (Laws)
   - (i) $m \oplus n = n \oplus m$ and $(l \oplus m) \oplus n = l \oplus (m \oplus n)$.
   - (ii) $m \oplus 0 = m$ and $m \oplus m = 0$.
   - (iii) If $m \oplus c = n \oplus c$, then $m = n$. We have $m \oplus n = 0$ exactly when $m = n$.
   - (iv) $(\mathbb{Z}_{\ge 0}, \oplus)$ is an abelian group with identity $0$ in which every element is its own inverse.
3. (Decreasing one number)
   - (i) If $a' < a$, then $a' \oplus b \ne a \oplus b$, and if $b' < b$, then $a \oplus b' \ne a \oplus b$.
   - (ii) If $c < a \oplus b$, then $c \oplus b < a$ or $c \oplus a < b$. Hence there is an $a' < a$ with $a' \oplus b = c$, or there is a $b' < b$ with $a \oplus b' = c$.
   - (iii) $a \oplus b$ is the least integer that is at least $0$ and is neither $a' \oplus b$ for an $a' < a$ nor $a \oplus b'$ for a $b' < b$.
4. (Nim sums of several numbers) Let $c = m_1 \oplus \cdots \oplus m_n$.
   - (i) If $1 \le k \le n$ and $m_k$ is replaced by $m'$, the nim sum becomes $c \oplus m_k \oplus m'$.
   - (ii) If $d < c$, there is a $k$ with $m_k \oplus c \oplus d < m_k$. If $m_k$ is then replaced by $m_k \oplus c \oplus d$, the nim sum becomes $d$.
   - (iii) Exchanging the numbers in two places does not change the nim sum.
5. (Powers of $2$)
   - (i) If $n < 2^k$, then $2^k \oplus n = 2^k + n$. If $m, n < 2^k$, then $m \oplus n < 2^k$.
   - (ii) For integers $i_1 > i_2 > \cdots > i_q \ge 0$ we have $2^{i_1} \oplus \cdots \oplus 2^{i_q} = 2^{i_1} + \cdots + 2^{i_q}$ (for $q = 0$ both sides are $0$).
   - (iii) For every $m \in \mathbb{Z}_{\ge 0}$ there is exactly one sequence $i_1, \dots, i_q$ ($q \ge 0$) with $i_1 > \cdots > i_q \ge 0$ and $m = 2^{i_1} + \cdots + 2^{i_q}$.
:::

## 직관

$13 = 8 + 4 + 1$처럼 모든 수는 서로 다른 $2$의 거듭제곱의 합으로 한 가지로 쓰입니다. 님 합은 두 수를 이렇게 쓴 다음, 양쪽에 함께 나온 거듭제곱을 지우고 남은 것을 더한 수입니다. 이진법으로 쓰면 자리마다 따로 더하되 받아올림을 하지 않는 덧셈입니다.

정의에서는 맨 끝자리만 봅니다. $2$로 나눈 나머지가 끝자리이고 몫이 나머지 자리들이므로, 끝자리끼리 받아올림 없이 더하고 몫끼리 다시 님 합을 합니다. 이렇게 정하면 계산 법칙을 몫에 대한 귀납으로 증명할 수 있습니다.

이상해 보이는 이 덧셈이 게임에 나오는 까닭은 (3)에 있습니다. $a$와 $b$ 가운데 하나를 줄이면 님 합은 반드시 바뀝니다. 그리고 님 합보다 작은 수는 모두, 둘 가운데 알맞은 하나를 줄여서 얻을 수 있습니다. 보통의 덧셈은 뒤의 성질을 갖지 않습니다. $0$은 $1 + 1$보다 작지만 두 $1$ 가운데 하나만 줄여서는 합이 $0$이 되지 않습니다. 님 합에서는 $1 \oplus 1$이 처음부터 $0$입니다.

## 증명

:::idea
위치 $(2a + r, 2b + s)$에서 $(a, b)$로 가는 게임을 생각하면 정의가 위치에 대한 재귀가 된다. 계산 법칙과 (3)의 (ii)는 모두 몫으로 넘어가는 귀납이다.
:::

:::hint
(3)의 (ii)에서 $a = 2a_1 + r$, $b = 2b_1 + s$, $c = 2c_1 + t$로 쓰면 $c < a \oplus b$는 $c_1 < a_1 \oplus b_1$이거나, $c_1 = a_1 \oplus b_1$이고 $t = 0$이며 $r \ne s$라는 뜻입니다.
:::

:::hint
(4)의 (ii)는 $n$에 대한 귀납입니다. $c = t_{n-1} \oplus m_n$에 (3)의 (ii)를 쓰세요.
:::

:::proof
$m \in \mathbb{Z}_{\ge 0}$은 나눗셈 정리에 의해 $m = 2a + r$, $a \in \mathbb{Z}_{\ge 0}$, $r \in \{0, 1\}$로 정확히 한 가지로 쓰인다. $m \ge 1$이면 $a < m$이고 $m = 0$이면 $a = r = 0$이다. 또 정수 $x$, $y$와 $r, s \in \{0, 1\}$에 대하여 $x < y$이면 $x + 1 \le y$이므로 $2x + r < 2x + 2 \le 2y \le 2y + s$이다. 이것을 ($*$)라 하자.

**(1)** $X = \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$으로 두고, $\operatorname{Opt}(0, 0) = \emptyset$, $(m, n) \ne (0, 0)$이고 $m = 2a + r$, $n = 2b + s$이면 $\operatorname{Opt}(m, n) = \{(a, b)\}$로 정한다. $a \le m$, $b \le n$이고 적어도 하나는 부등호가 $<$이므로 $h(m, n) = m + n$은 높이 함수이다. [[finite-position-game|번갈아 두는 유한한 게임]]의 (3)에 의해, $(0, 0)$에서 값이 $0$이고 나머지 $(m, n)$에서 값이 $2g(a, b) + e$인 함수 $g : X \to \mathbb{Z}_{\ge 0}$이 정확히 하나 있다. $g$는 $a = b = r = s = 0$일 때도 (1)의 식을 만족한다($0 = 2 \cdot 0 + 0$). 거꾸로 (1)의 식을 만족하는 함수는 $0 \oplus 0 = 2(0 \oplus 0)$에서 $0 \oplus 0 = 0$이므로 $g$와 같다.

**(2)** (i) 교환법칙을 $m + n$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $m + n = 0$이면 분명하다. 아니면 $m = 2a + r$, $n = 2b + s$에서 $a + b < m + n$이므로 $a \oplus b = b \oplus a$이고, $r + s = s + r$이므로 (1)의 식에서 나온다. 결합법칙은 $l + m + n$에 대한 강한 귀납법이다. 합이 $0$이면 양변이 $0$이다. 아니면 세 수의 몫을 $a$, $b$, $c$, 나머지를 $r$, $s$, $t$라 할 때 몫의 합이 더 작으므로 $(a \oplus b) \oplus c = a \oplus (b \oplus c)$이다. 양변의 나머지는 둘 다 $r + s + t$를 $2$로 나눈 나머지이다. $e$와 $r + s$의 차가 짝수여서 $e + t$와 $r + s + t$를 $2$로 나눈 나머지가 같고, 오른쪽도 같기 때문이다.

(ii) $m$에 대한 강한 귀납법을 쓴다. $m = 0$이면 $0 \oplus 0 = 0$이다. $m = 2a + r \ge 1$이면 $a < m$이므로 $m \oplus 0 = 2(a \oplus 0) + r = 2a + r = m$이고 $m \oplus m = 2(a \oplus a) + 0 = 0$이다.

(iii) $m \oplus c = n \oplus c$이면 양변에 $c$를 님 합하여 $m = m \oplus (c \oplus c) = n \oplus (c \oplus c) = n$이다. $m \oplus n = 0 = n \oplus n$이면 $m = n$이고, 거꾸로는 (ii)이다. (iv) (i), (ii)를 [[group|군]]의 정의에 맞춘 것이다.

**(3)** (i) (2)의 (iii)이다. 둘째 문장에는 교환법칙을 함께 쓴다.

(ii) $a + b$에 대한 강한 귀납법을 쓴다. $a + b = 0$이면 $a \oplus b = 0$이어서 $c < a \oplus b$인 $c$가 없다. $a + b \ge 1$이라 하고 $a = 2a_1 + r$, $b = 2b_1 + s$, $c = 2c_1 + t$로 쓰면 $a \oplus b = 2(a_1 \oplus b_1) + e$이다. $a_1 \oplus b_1 < c_1$이면 ($*$)에 의해 $a \oplus b < c$이므로 $c_1 \le a_1 \oplus b_1$이다.

$c_1 < a_1 \oplus b_1$이면 $a_1 + b_1 < a + b$이므로 귀납 가정에 의해 $c_1 \oplus b_1 < a_1$이거나 $c_1 \oplus a_1 < b_1$이다. 앞의 경우 $c \oplus b$는 $2(c_1 \oplus b_1)$이거나 거기에 $1$을 더한 것이므로 ($*$)에 의해 $c \oplus b < a$이고, 뒤의 경우 같은 방법으로 $c \oplus a < b$이다.

$c_1 = a_1 \oplus b_1$이면 $t < e$이므로 $t = 0$, $e = 1$이고 $r \ne s$이다. $r = 1$, $s = 0$이면 $c_1 \oplus b_1 = a_1$이므로 $c \oplus b = 2a_1 + 0 < a$이다. $r = 0$, $s = 1$이면 $c_1 \oplus a_1 = b_1$이므로 $c \oplus a = 2b_1 < b$이다.

뒤의 문장은 $a' = c \oplus b$, $b' = c \oplus a$로 두면 된다. (iii) (i)에 의해 $a \oplus b$는 두 꼴의 수가 아니고, (ii)에 의해 그보다 작은 $c$는 모두 두 꼴 가운데 하나이다.

**(4)** (i) $t_{k-1}$까지는 그대로이고, $t_k = t_{k-1} \oplus m_k$는 $t_{k-1} \oplus m' = t_k \oplus m_k \oplus m'$으로 바뀐다. 그 뒤에 같은 수를 차례로 님 합하므로 (2)의 (i)에 의해 마지막 값도 $m_k \oplus m'$을 님 합한 것으로 바뀐다.

(ii) $n$에 대한 [[mathematical-induction|귀납]]이다. $n = 0$이면 $c = 0$이어서 $d < c$인 $d$가 없다. $n \ge 1$이고 $n - 1$에서 성립한다고 하자. $c = t_{n-1} \oplus m_n$이므로 (3)의 (ii)에 의해 $d \oplus t_{n-1} < m_n$이거나 $d \oplus m_n < t_{n-1}$이다. $t_{n-1} = c \oplus m_n$이므로 앞의 경우 $k = n$이 조건을 만족한다. 뒤의 경우 $d' = d \oplus m_n < t_{n-1}$에 귀납 가정을 쓰면 $m_k \oplus t_{n-1} \oplus d' < m_k$인 $k \le n - 1$이 있고, $t_{n-1} \oplus d' = t_{n-1} \oplus m_n \oplus d = c \oplus d$이다. 바꾼 뒤의 님 합은 (i)에 의해 $c \oplus m_k \oplus m_k \oplus c \oplus d = d$이다.

(iii) $j$번째 자리의 $x$와 $k$번째 자리의 $y$를 서로 바꾸는 것은 한 자리씩 두 번 바꾸는 것이므로 (i)에 의해 님 합은 $c \oplus x \oplus y \oplus y \oplus x = c$이다.

**(5)** 거듭제곱에 대하여 $2^{k+1} = 2 \cdot 2^k$이다([[laws-of-exponents-for-integers|정수의 지수법칙]]의 1. $k = 0$이면 $2^1 = 2 \cdot 1$이다).

(i) $k$에 대한 귀납이다. $k = 0$이면 $m = n = 0$이고 $1 \oplus 0 = 1$, $0 \oplus 0 = 0$이다. $k$에서 성립하고 $m = 2a + r$, $n = 2b + s$가 $2^{k+1}$보다 작다고 하자. $2a \le m < 2 \cdot 2^k$이므로 $a < 2^k$이고 마찬가지로 $b < 2^k$이다. $2^{k+1} \oplus n = 2(2^k \oplus b) + s = 2 \cdot 2^k + 2b + s = 2^{k+1} + n$이다. $a \oplus b < 2^k$이므로 ($*$)에 의해 $m \oplus n < 2 \cdot 2^k$이다.

(ii) $q$에 대한 귀납으로, 등식과 함께 $q \ge 1$이면 합이 $2^{i_1 + 1}$보다 작다는 것을 보인다. $q = 0$이면 분명하다. $q \ge 1$이면 $i_2, \dots, i_q$에 대한 합 $n$은 $q \ge 2$일 때 $n < 2^{i_2 + 1} \le 2^{i_1}$, $q = 1$일 때 $n = 0 < 2^{i_1}$이다. (i)에 의해 $2^{i_1} \oplus n = 2^{i_1} + n < 2 \cdot 2^{i_1}$이고, $n$은 귀납 가정에 의해 나머지의 님 합이다. 결합법칙을 쓴다.

(iii) $m$에 대한 강한 귀납법이다. $m = 0$이면 $q \ge 1$인 합은 $1$ 이상이므로 $q = 0$인 것 하나뿐이다. $m = 2a + r \ge 1$이라 하자. $m$이 그런 합이면 지수가 $0$인 항은 많아야 하나이고 다른 항은 짝수이므로, $r = 1$인 것은 정확히 $i_q = 0$일 때이다. 지수가 $1$ 이상인 항만 남겨 지수를 $1$씩 줄이면 합이 $a$인 그런 열이 된다. 거꾸로 합이 $a$인 그런 열의 지수를 $1$씩 늘리고, $r = 1$이면 끝에 $0$을 붙이면 합이 $m$인 그런 열이 된다. 두 과정은 서로 역이고 $a < m$이므로 귀납 가정에 의해 정확히 하나이다.
:::

## 예시와 반례

:::example[2 의 거듭제곱으로 셈하기]
$23 = 16 + 4 + 2 + 1$이고 $13 = 8 + 4 + 1$입니다. (5)의 (ii)에 의해 두 합은 님 합으로 써도 같고, (2)에 의해 양쪽에 있는 $4$와 $1$은 지워집니다. 남은 $16 \oplus 8 \oplus 2$는 다시 (5)의 (ii)에 의해 $16 + 8 + 2 = 26$이므로 $23 \oplus 13 = 26$입니다.
:::

:::example[정의대로 셈하기]
$5 \oplus 3$을 구합니다. $5 = 2 \cdot 2 + 1$, $3 = 2 \cdot 1 + 1$이므로 $5 \oplus 3 = 2(2 \oplus 1) + 0$입니다. $2 = 2 \cdot 1 + 0$, $1 = 2 \cdot 0 + 1$이므로 $2 \oplus 1 = 2(1 \oplus 0) + 1 = 3$이고, $5 \oplus 3 = 6$입니다.

$6$보다 작은 $4$를 봅시다. $4 \oplus 3 = 7$은 $5$보다 작지 않지만 $4 \oplus 5 = 1 < 3$이므로, $3$을 $1$로 줄이면 $5 \oplus 1 = 4$가 됩니다. (3)의 (ii)가 말하는 두 경우 가운데 뒤의 것입니다.
:::

:::counterexample[큰 수를 더했는데 작아지는 님 합]
$2 < 3$이지만 $2 \oplus 1 = 3$이고 $3 \oplus 1 = 2$이므로 $2 \oplus 1 > 3 \oplus 1$입니다. 보통의 덧셈과 달리 님 합은 부등호의 방향을 지키지 않습니다. (4)의 (ii)에서 어느 자리를 줄일 수 있는지를 가려야 하는 까닭입니다.
:::

:::counterexample[거듭제곱이 겹치는 합]
$2 + 2 = 4$이지만 $2 \oplus 2 = 0$입니다. (5)의 (ii)에서 지수가 서로 다르다는 조건이 빠지면 님 합과 합은 같지 않을 수 있습니다.
:::

## 확인 질문

:::check[$m \oplus n = m + n$인 것은 언제일까요?]
두 수를 서로 다른 $2$의 거듭제곱의 합으로 썼을 때 함께 나온 거듭제곱이 없을 때입니다. 그때는 두 합을 이어 큰 것부터 늘어놓으면 (5)의 (ii)를 쓸 수 있습니다. 함께 나온 것이 있으면 님 합에서는 그 항들이 지워지므로, 지워진 것들의 합의 두 배만큼 $m + n$보다 작습니다.
:::

:::check[$1 \oplus 2 \oplus 3$은 얼마일까요?]
$1 \oplus 2 = 3$이고 $3 \oplus 3 = 0$이므로 $0$입니다. 세 수 가운데 어느 둘의 님 합도 나머지 하나입니다.
:::
