---
title: 지수 벡터로 제곱수인 곱 찾기
title_en: Square Products from Exponent Vectors
aliases: [지수 벡터, 법 2의 지수 벡터, 제곱수인 부분곱, 매끄러운 수의 곱, exponent vectors modulo 2, square product, combining relations]
kind: theorem
field: number-theory
msc: ["11Y05", "15A03"]
level: undergrad
summary: x_i² 를 n 으로 나눈 나머지가 정해진 k 개의 소수로만 이루어질 때, 그 지수를 법 2 로 줄인 벡터는 체 ℤ₂ 위의 k 차원 공간에 있으므로 k + 1 개 이상이면 일차종속이다. 그 종속 관계가 고른 x_i 의 곱 X 와 지수의 반으로 만든 Y 는 X² ≡ Y² (mod n) 을 만족한다. X 가 ±Y 와 합동이 아니면 n 의 약수가 나온다.
proof: full
requires: [prime-number, even-and-odd, divisibility, congruence-modulo-n, congruence-arithmetic, integers-modulo-n, ring-examples, finite-integral-domain-is-a-field, group-homomorphism, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, prime-power-divisors, mathematical-induction, congruence-of-squares-factoring]
sources:
  - ref: tordable-mapreduce-for-integer-factorization
    loc: "3.1 Finding Squares, pp.2–3"
    checked: original
    note: "출처는 B-smooth 인 수 x_1, …, x_L 마다 i번째 소수의 지수를 법 2 로 줄인 벡터 v^i 를 두고, 부분곱이 제곱수인 것은 그 벡터들의 합이 법 2 로 0 인 것과 같으므로 법 2 의 연립일차방정식을 풀면 된다고 적는다. 출처의 x_i 는 이 항목의 c_i 에 해당한다. 출처의 예는 'B = 4' 라고 적지만 처음 네 소수 2, 3, 5, 7 의 지수 벡터를 쓴다. (1)은 벡터의 개수가 소수의 개수보다 많으면 그런 묶음이 있다는 것을 차원으로 보이고, (2)는 X 와 Y 를 밝힌다."
  - ref: elia-continued-fractions-and-factoring
    loc: "3 Factorization, 셋째·넷째 항목, p.5"
    checked: original
    note: "출처는 수렴분수에서 A_m^2 − N B_m^2 이 제곱수 d^2 이면 A_m 과 d 로 인수를 찾는다. 이 항목의 c_i 하나가 그 자체로 제곱수인 경우, 곧 모든 지수가 짝수여서 v_i = 0 인 경우이고, 확인 질문 '$c_i$가 이미 제곱수이면 무엇을 얻습니까?'가 묻는 것과 같다. 넷째 항목은 ∆_m = ∆_n 인 두 항에서 A_m^2 ≡ A_n^2 (mod N) 을 얻는다. c_i 가 서로 같은 두 줄을 묶는 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
합동은 [[congruence-modulo-n|합동]]의 것이고, 정수의 거듭제곱 $a^e$($a^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 체 $\mathbb{Z}_2$는 [[ring-examples|환의 예]]의 (3)의 환으로 [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 체이고, 동치류 $[a]$는 [[integers-modulo-n|법 n의 정수]]의 것이다. $\mathbb{Z}_2^k$, 일차종속, 차원은 [[vector-space-over-a-field|체 위의 벡터공간]], [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], [[dimension-over-a-field|체 위의 차원]]의 것이다. 환 $\mathbb{Z}$의 원소의 열의 합 $\sum$과 곱은 [[finite-sums-in-a-ring|환의 유한 합]]과 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다.

**설정.** $n \ge 2$와 $k$, $m$이 자연수이고 $m > k$이며, $p_1, \dots, p_k$가 서로 다른 [[prime-number|소수]]라 하자. 정수 $x_1, \dots, x_m$, 자연수 $c_1, \dots, c_m$과 $0$ 이상인 정수 $e_{i,j}$($1 \le i \le m$, $1 \le j \le k$)가 모든 $i$에서
$$
\begin{gathered}
x_i^2 \equiv c_i \pmod n, \\
c_i = p_1^{e_{i,1}} p_2^{e_{i,2}} \cdots p_k^{e_{i,k}}
\end{gathered}
$$
을 만족한다고 하자. $1 \le i \le m$마다 $j$번째 성분이 $[e_{i,j}]$인 $\mathbb{Z}_2^k$의 원소를 $v_i$라 하고, $c_i$의 **법 $2$의 지수 벡터**라 부른다.

1. (일차종속) $\mathbb{Z}_2^k$의 열 $v_1, \dots, v_m$은 $\mathbb{Z}_2$ 위에서 일차종속이다. 따라서 값이 $0$이나 $1$이고 모두 $0$은 아닌 정수의 열 $\varepsilon_1, \dots, \varepsilon_m$으로서, 모든 $j \in \{1, \dots, k\}$에서
   $$
   \sum_{i=1}^{m} \varepsilon_i e_{i,j}
   $$
   가 짝수인 것이 있다.
2. (제곱의 합동) (1)의 성질을 갖는 $\varepsilon_1, \dots, \varepsilon_m$에 대하여, $j$마다 $2f_j = \sum_{i=1}^{m} \varepsilon_i e_{i,j}$인 $0$ 이상인 정수 $f_j$가 하나씩 있다.
   $$
   \begin{aligned}
   X &= x_1^{\varepsilon_1} x_2^{\varepsilon_2} \cdots x_m^{\varepsilon_m}, \\
   Y &= p_1^{f_1} p_2^{f_2} \cdots p_k^{f_k}
   \end{aligned}
   $$
   로 두면 $X^2 \equiv Y^2 \pmod n$이다.
3. (인수) (2)의 $X$, $Y$가 $X \not\equiv Y$, $X \not\equiv -Y \pmod n$을 만족하면 $1 < \gcd(X - Y, n) < n$이다. $X \equiv Y$이거나 $X \equiv -Y$일 수도 있다.
:::

:::english
Congruences are those of the entry on congruence, and integer powers $a^e$ ($a^0 = 1$) are those of the entry on prime powers and their divisors. The field $\mathbb{Z}_2$ is the ring of (3) of the entry on examples of rings, which is a field by (3) of the entry stating that finite integral domains are fields, and classes $[a]$ are those of the entry on integers modulo $n$. $\mathbb{Z}_2^k$, linear dependence and dimension are those of the entries on vector spaces over a field, span and independence over a field, and dimension over a field. Sums $\sum$ and products of sequences in the ring $\mathbb{Z}$ are those of the entries on finite sums in a ring and on finite products and powers in a commutative ring.

**Setting.** Let $n \ge 2$, $k$ and $m$ be natural numbers with $m > k$, and let $p_1, \dots, p_k$ be distinct primes. Suppose that integers $x_1, \dots, x_m$, natural numbers $c_1, \dots, c_m$ and integers $e_{i,j} \ge 0$ ($1 \le i \le m$, $1 \le j \le k$) satisfy, for all $i$,
$$
\begin{gathered}
x_i^2 \equiv c_i \pmod n, \\
c_i = p_1^{e_{i,1}} p_2^{e_{i,2}} \cdots p_k^{e_{i,k}}.
\end{gathered}
$$
For $1 \le i \le m$ let $v_i$ be the element of $\mathbb{Z}_2^k$ whose $j$th component is $[e_{i,j}]$, and call it the **exponent vector modulo $2$** of $c_i$.

1. (Linear dependence) The sequence $v_1, \dots, v_m$ in $\mathbb{Z}_2^k$ is linearly dependent over $\mathbb{Z}_2$. Hence there is a sequence $\varepsilon_1, \dots, \varepsilon_m$ of integers with values $0$ or $1$, not all $0$, such that for every $j \in \{1, \dots, k\}$
   $$
   \sum_{i=1}^{m} \varepsilon_i e_{i,j}
   $$
   is even.
2. (Congruence of squares) For $\varepsilon_1, \dots, \varepsilon_m$ with the property in (1), for each $j$ there is a unique integer $f_j \ge 0$ with $2f_j = \sum_{i=1}^{m} \varepsilon_i e_{i,j}$. Put
   $$
   \begin{aligned}
   X &= x_1^{\varepsilon_1} x_2^{\varepsilon_2} \cdots x_m^{\varepsilon_m}, \\
   Y &= p_1^{f_1} p_2^{f_2} \cdots p_k^{f_k}.
   \end{aligned}
   $$
   Then $X^2 \equiv Y^2 \pmod n$.
3. (A factor) If $X$, $Y$ of (2) satisfy $X \not\equiv Y$ and $X \not\equiv -Y \pmod n$, then $1 < \gcd(X - Y, n) < n$. It can also happen that $X \equiv Y$ or $X \equiv -Y$.
:::

## 직관

[[congruence-of-squares-factoring|제곱의 합동에서 얻는 인수]]를 쓰려면 $X^2 \equiv Y^2$인 두 수가 필요합니다. 아무 $x$나 제곱해서는 법 $n$의 나머지가 제곱수가 되는 일이 드뭅니다. 그래서 나머지가 제곱수가 아니어도 몇 개의 작은 소수로만 이루어진 $x$를 모아 두고, 그 가운데 몇 개를 곱해 지수가 모두 짝수가 되게 합니다. 지수가 모두 짝수인 수는 제곱수입니다.

곱하면 지수가 더해지고, 짝수인지만 보면 되므로 지수를 법 $2$로 줄여 $\mathbb{Z}_2$의 벡터로 보면 "곱이 제곱수"는 "벡터의 합이 $0$"이 됩니다. 소수가 $k$개이면 벡터는 $k$차원 공간에 있고, 벡터가 $k$개보다 많으면 일차종속이어서 합이 $0$인 묶음이 반드시 있습니다. 이 항목은 그 "반드시"를 차원으로 보입니다. 묶음을 실제로 찾는 일은 $\mathbb{Z}_2$ 위의 연립일차방정식을 푸는 일입니다.

나머지가 작은 소수로만 이루어진 $x$를 어디서 얻는지는 이 항목이 말하지 않습니다. $\sqrt{n}$의 연분수 전개가 그런 $x$를 얻는 한 가지 길입니다.

## 증명

:::idea
(1)은 길이가 차원보다 긴 열이 일차종속이라는 것이다. (2)는 $X^2$를 $c_i^{\varepsilon_i}$의 곱으로 바꾸고, 같은 소수의 지수를 모은다.
:::

:::hint
$\alpha_i \in \mathbb{Z}_2$는 $[0]$이거나 $[1]$이다. $\sum_i \alpha_i v_i$의 $j$번째 성분은 무엇인가?
:::

:::hint
(2)에서 $c_1^{\varepsilon_1} \cdots c_m^{\varepsilon_m} = p_1^{\sum_i \varepsilon_i e_{i,1}} \cdots p_k^{\sum_i \varepsilon_i e_{i,k}}$를 $m$에 대한 귀납으로 보인다.
:::

:::proof
이 증명의 곱과 거듭제곱은 환 $\mathbb{Z}$에서의 것이고, [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (10)의 (i)에 의해 정수의 곱과 거듭제곱과 같다. 그 항목을 "유한 곱"이라 줄여 쓴다.

**(1)** [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\mathbb{Z}_2^k$는 $\mathbb{Z}_2$ 위에서 $k$차원이고, 같은 항목의 (5)의 (iii)에 의해 길이 $m > k$인 열 $v_1, \dots, v_m$은 일차종속이다. 곧 길이 $m$인 $\mathbb{Z}_2$의 원소의 열 $\alpha_1, \dots, \alpha_m$으로서 $\sum_{i=1}^{m} \alpha_i v_i = 0$이고 $\alpha_l \ne [0]$인 $l$이 있는 것이 있다. [[integers-modulo-n|법 n의 정수]]의 1에 의해 $\mathbb{Z}_2 = \{[0], [1]\}$이므로 $i$마다 $\alpha_i = [\varepsilon_i]$인 $\varepsilon_i \in \{0, 1\}$이 하나씩 있고, $\varepsilon_l = 1$이다.

$j$를 고정하자. [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (ii)에 의해 $\sum_i \alpha_i v_i$의 $j$번째 성분은
$$
\sum_{i=1}^{m} [\varepsilon_i][e_{i,j}] = \sum_{i=1}^{m} [\varepsilon_i e_{i,j}]
$$
이고, 이것이 영벡터의 성분 $[0]$이다. 법 $n$의 정수의 2에 의해 $a$를 $[a]$로 보내는 함수 $\mathbb{Z} \to \mathbb{Z}_2$는 덧셈에 관한 [[group-homomorphism|군 준동형]]이므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (7)에 의해 왼쪽은 $\bigl[\sum_{i} \varepsilon_i e_{i,j}\bigr]$이다. 따라서 $\sum_i \varepsilon_i e_{i,j} \equiv 0 \pmod 2$이고, 이 합은 짝수이다([[even-and-odd|짝수와 홀수]]).

**(2)** $\sum_i \varepsilon_i e_{i,j}$는 짝수이고 $0$ 이상이므로 $2f_j$ 꼴이고, $f_j \ge 0$이며 $f_j$는 하나뿐이다. 먼저 다음을 $m$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. 아래에서 $m$은 $0$ 이상인 아무 정수이고, $\varepsilon_i$와 $e_{i,j}$는 위와 같이 정해진 $0$ 이상인 정수이다.
$$
\begin{aligned}
&c_1^{\varepsilon_1} \cdots c_m^{\varepsilon_m} \\
&\quad = p_1^{E_1(m)} \cdots p_k^{E_k(m)}, \\
&E_j(m) = \sum_{i=1}^{m} \varepsilon_i e_{i,j}
\end{aligned}
$$
모든 항이 $1$인 열의 곱은 유한 곱의 (6)의 (v)에 의해 $1$이다. $m = 0$이면 왼쪽은 빈 곱 $1$이고 모든 $E_j(0)$은 빈 합 $0$이므로 오른쪽도 모든 항이 $p_j^0 = 1$인 열의 곱 $1$이다. $m$에서 성립하면, 유한 곱의 (2)에 의해 $m + 1$에서의 왼쪽은 $\bigl(p_1^{E_1(m)} \cdots p_k^{E_k(m)}\bigr) c_{m+1}^{\varepsilon_{m+1}}$이다. $\varepsilon_{m+1}$은 $0$이나 $1$이므로, $0$이면 양쪽이 모두 $1$이고 $1$이면 $c_{m+1}$의 정의에 의해
$$
c_{m+1}^{\varepsilon_{m+1}} = p_1^{\varepsilon_{m+1} e_{m+1,1}} \cdots p_k^{\varepsilon_{m+1} e_{m+1,k}}
$$
이고, 유한 곱의 (5)에 의해 두 곱의 곱은 $j$번째 항이 $p_j^{E_j(m)} p_j^{\varepsilon_{m+1} e_{m+1,j}}$인 열의 곱이다. (6)의 (ii)에 의해 이 항은 $p_j^{E_j(m) + \varepsilon_{m+1} e_{m+1,j}}$이고, 환의 유한 합의 (2)에 의해 지수는 $E_j(m + 1)$이다.

이제 $X^2 = XX$에 유한 곱의 (5)를 쓰고 항마다 (6)의 (ii), (iii)으로 $x_i^{\varepsilon_i} x_i^{\varepsilon_i} = x_i^{2\varepsilon_i} = (x_i^2)^{\varepsilon_i}$로 바꾸면
$$
X^2 = (x_1^2)^{\varepsilon_1} \cdots (x_m^2)^{\varepsilon_m}
$$
이다. 유한 곱의 (10)의 (ii)를 환 $\mathbb{Z}_n$에 쓰고 $[x_i^2] = [c_i]$를 넣으면
$$
\begin{aligned}
[X^2] &= [x_1^2]^{\varepsilon_1} \cdots [x_m^2]^{\varepsilon_m} \\
&= [c_1]^{\varepsilon_1} \cdots [c_m]^{\varepsilon_m} \\
&= [c_1^{\varepsilon_1} \cdots c_m^{\varepsilon_m}]
\end{aligned}
$$
이므로 $X^2 \equiv c_1^{\varepsilon_1} \cdots c_m^{\varepsilon_m} \pmod n$이다. 위의 등식에서 $E_j(m) = 2f_j$이므로 유한 곱의 (6)의 (iii)과 (5)에 의해
$$
c_1^{\varepsilon_1} \cdots c_m^{\varepsilon_m} = (p_1^{f_1})^2 \cdots (p_k^{f_k})^2 = Y^2
$$
이다. 따라서 $X^2 \equiv Y^2 \pmod n$이다.

**(3)** 앞의 것은 (2)와 제곱의 합동에서 얻는 인수의 (1)이다. 뒤의 것은 아래 반례 '$X \equiv Y$가 되는 $n = 143$'이 보인다.
:::

## 예시와 반례

:::example[$n = 1649$와 소수 $2$, $5$]
$41^2 = 1681 \equiv 32 = 2^5$, $43^2 = 1849 \equiv 200 = 2^3 \cdot 5^2$, $57^2 = 3249 \equiv 1600 = 2^6 \cdot 5^2 \pmod{1649}$입니다. $k = 2$, $m = 3$이고 지수 벡터는 $v_1 = ([1], [0])$, $v_2 = ([1], [0])$, $v_3 = ([0], [0])$입니다. $v_1 + v_2 = 0$이므로 $\varepsilon = (1, 1, 0)$으로 잡으면 지수의 합은 $(8, 2)$이고 $f = (4, 1)$입니다.
$$
\begin{gathered}
X = 41 \cdot 43 = 1763 \equiv 114, \\
Y = 2^4 \cdot 5 = 80
\end{gathered}
$$
이고 $114^2 - 80^2 = 6596 = 4 \cdot 1649$입니다. $\gcd(114 - 80, 1649) = \gcd(34, 1649) = 17$이고 $1649 = 17 \cdot 97$입니다. $\varepsilon = (0, 0, 1)$로 잡아도 $X = 57$, $Y = 40$에서 $\gcd(17, 1649) = 17$을 얻습니다. $v_3 = 0$은 나머지 $1600$이 그 자체로 제곱수라는 뜻입니다.
:::

:::counterexample[$X \equiv Y$가 되는 $n = 143$]
소수 $2$, $3$으로 $17^2 = 289 \equiv 3$, $34^2 = 1156 \equiv 12 = 2^2 \cdot 3 \pmod{143}$입니다. 지수 벡터는 $([0], [1])$과 $([0], [1])$이므로 $\varepsilon = (1, 1)$이 (1)의 성질을 갖고, 지수의 합 $(2, 2)$에서 $Y = 2 \cdot 3 = 6$입니다. 그런데 $X = 17 \cdot 34 = 578 = 4 \cdot 143 + 6 \equiv 6$이어서 $X \equiv Y$이고 $\gcd(0, 143) = 143$입니다. $34 = 2 \cdot 17$이므로 $X = 2 \cdot 17^2 \equiv 2 \cdot 3$이 처음부터 정해져 있었습니다. 여기서는 $m = 2 = k$이지만 열이 일차종속이어서 (2)가 그대로 쓰입니다.
:::

## 확인 질문

:::check[$m \le k$이면 (1)의 결론이 성립하지 않을 수 있습니까?]
그렇습니다. 소수 $2$, $5$에서 $c_1 = 2$, $c_2 = 5$이면 지수 벡터는 $([1], [0])$, $([0], [1])$로 일차독립이고, $2$, $5$, $2 \cdot 5 = 10$ 가운데 제곱수가 없으므로 (1)의 성질을 갖는 열이 없습니다. 위의 반례처럼 $m \le k$여도 열이 우연히 일차종속일 수는 있습니다.
:::

:::check[$c_i$가 이미 제곱수이면 무엇을 얻습니까?]
지수가 모두 짝수이므로 $v_i = 0$이고, $\varepsilon_i$만 $1$인 열이 (1)의 성질을 갖습니다. 그때 $X = x_i$, $Y^2 = c_i$이고 (2)는 $x_i^2 \equiv Y^2$이라는 것입니다.
:::
