---
title: 내림 곱 다항식과 거듭제곱의 전개
title_en: Falling Factorial Polynomials and the Expansion of Powers
aliases: [내림 곱 다항식, 올림 곱 다항식, 내림 계승 다항식, 거듭제곱을 내림 곱으로 쓰기, falling factorial polynomial, rising factorial polynomial, expansion of powers in falling factorials]
kind: theorem
field: combinatorics
msc: ["05A10", "11B73"]
level: undergrad
summary: 정수 계수 다항식 X(X − 1)⋯(X − k + 1)을 내림 곱 다항식이라 하고, 이것이 k 차의 모닉 다항식이며 0 이상인 정수 m 을 넣으면 순열의 수 P(m, k)가 된다는 것, 거듭제곱 X^n 이 제2종 스털링 수 S(n, k)를 계수로 하는 내림 곱 다항식들의 합이라는 것, 그런 계수가 하나뿐이라는 것을 증명한다.
requires: [mathematical-induction, prime-number, well-ordering-principle, even-and-odd, ring, ring-examples, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, number-of-injections, stirling-number-of-the-second-kind]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.8 Stirling numbers, Exercises 1.8 의 5번과 6번, p.42"
    checked: original
    note: "5번은 k = 0 부터 n − 1 까지의 x − k 의 곱을 falling factorial, x + k 의 곱을 rising factorial 이라 부르고, 6번은 n ≥ 1 에서 S(n, k)를 계수로 하는 내림 곱의 합이 x^n 임을 보이라고 한다. 이 항목의 (3)이 그 등식이고 n = 0 도 포함한다. 출처는 x 의 식으로 쓰고, 이 항목은 다항식환 ℤ[X]의 원소로 쓴다. 6번은 5번이 내림 곱을 x 의 거듭제곱으로, 6번이 x 의 거듭제곱을 내림 곱으로 나타내는 방법이라고 덧붙인다. 직관의 환산표와 같은 발상이다."
  - ref: mathlib4-relations-boolean-algebras-stirling
    loc: "Mathlib/Combinatorics/Enumerative/Stirling.lean:174–193 (pow_eq_sum_stirlingSecond_mul_descFactorial)"
    checked: original
    note: "출처는 0 이상인 정수 n 의 거듭제곱 n^k 가 S(k, j)와 내림 곱 수의 곱의 합이라는 정수의 등식을 k 에 대한 귀납법으로 증명한다. 이 항목의 (3)의 증명도 지수에 대한 귀납법과 점화식을 쓰며, 수가 아니라 다항식의 등식이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
환 $\mathbb{Z}$는 [[ring-examples|환의 예]]의 (1)의 것이다. 다항식환 $\mathbb{Z}[X]$, 계수 $\operatorname{coef}_n$, 부정원 $X$와 상수를 읽는 약속은 [[polynomial-ring|다항식환]]의 것이고, 차수와 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 정수 $m$을 대입한 값 $f(m)$은 [[evaluation-homomorphism|대입 준동형]]의 것이다. 유한 합 $\sum_{k=0}^{n}$은 [[finite-sums-in-a-ring|환의 유한 합]], 유한 곱과 빈 곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 순열의 수 $P(m, k)$는 [[number-of-injections|단사의 개수와 순열의 수]]의 것이고 $S(n, k)$는 [[stirling-number-of-the-second-kind|제2종 스털링 수]]의 것이다.

**내림 곱 다항식과 올림 곱 다항식.** $0$ 이상인 정수 $k$에 대하여 $i$번째 항이 $X - (i - 1)$인 길이 $k$인 열의 곱을
$$
X^{\underline{k}} = X(X - 1) \cdots (X - k + 1)
$$
로 쓰고 **내림 곱 다항식**(falling factorial polynomial)이라 한다. $i$번째 항이 $X + (i - 1)$인 길이 $k$인 열의 곱을
$$
X^{\overline{k}} = X(X + 1) \cdots (X + k - 1)
$$
로 쓰고 **올림 곱 다항식**(rising factorial polynomial)이라 한다. 둘 다 $\mathbb{Z}[X]$의 원소이고, $k = 0$이면 빈 곱 $1$이다.

다음이 성립한다. 아래에서 $n$, $k$, $m$은 $0$ 이상인 정수이다.

1. (점화식과 차수)
   - (i) $X^{\underline{0}} = 1$이고 $X^{\underline{k+1}} = X^{\underline{k}}(X - k)$이다. 따라서 $X \cdot X^{\underline{k}} = X^{\underline{k+1}} + k X^{\underline{k}}$이다.
   - (ii) $X^{\overline{0}} = 1$이고 $X^{\overline{k+1}} = X^{\overline{k}}(X + k)$이다.
   - (iii) $X^{\underline{k}}$와 $X^{\overline{k}}$는 차수가 $k$인 모닉 다항식이다.
2. (대입) $X^{\underline{k}}$에 $m$을 대입한 값은 $P(m, k)$이다. 특히 $m < k$이면 이 값은 $0$이다.
3. (거듭제곱의 전개)
   $$
   X^n = \sum_{k=0}^{n} S(n, k)\, X^{\underline{k}}
   $$
   이다.
4. (계수는 하나뿐이다) $0 \le k \le n$에서 정수 $a_k$, $b_k$가 정해져 있고 $\sum_{k=0}^{n} a_k X^{\underline{k}} = \sum_{k=0}^{n} b_k X^{\underline{k}}$이면, $0 \le k \le n$인 모든 $k$에서 $a_k = b_k$이다.

증명에서 정수의 순서에 관하여 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (나)와 (Z5)–(Z7)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다.
:::

:::english
The ring $\mathbb{Z}$ is as in (1) of the entry on examples of rings. The polynomial ring $\mathbb{Z}[X]$, the coefficients $\operatorname{coef}_n$, the indeterminate $X$ and the convention for reading constants are as in the entry on polynomial rings, degree and monic are as in the entry on the degree of a polynomial, and the value $f(m)$ at an integer $m$ is as in the entry on the evaluation homomorphism. Finite sums $\sum_{k=0}^{n}$ are as in the entry on finite sums in a ring, and finite products and the empty product are as in the entry on finite products and powers in a commutative ring. The number of permutations $P(m, k)$ is as in the entry on the number of injections, and $S(n, k)$ is as in the entry on Stirling numbers of the second kind.

**Falling and rising factorial polynomials.** For an integer $k \ge 0$, the product of the sequence of length $k$ whose $i$th term is $X - (i - 1)$ is written
$$
X^{\underline{k}} = X(X - 1) \cdots (X - k + 1)
$$
and called a **falling factorial polynomial**. The product of the sequence of length $k$ whose $i$th term is $X + (i - 1)$ is written
$$
X^{\overline{k}} = X(X + 1) \cdots (X + k - 1)
$$
and called a **rising factorial polynomial**. Both are elements of $\mathbb{Z}[X]$, and for $k = 0$ they are the empty product $1$.

The following hold. Below, $n$, $k$, $m$ are integers at least $0$.

1. (Recurrences and degree)
   - (i) $X^{\underline{0}} = 1$ and $X^{\underline{k+1}} = X^{\underline{k}}(X - k)$. Hence $X \cdot X^{\underline{k}} = X^{\underline{k+1}} + k X^{\underline{k}}$.
   - (ii) $X^{\overline{0}} = 1$ and $X^{\overline{k+1}} = X^{\overline{k}}(X + k)$.
   - (iii) $X^{\underline{k}}$ and $X^{\overline{k}}$ are monic polynomials of degree $k$.
2. (Evaluation) The value of $X^{\underline{k}}$ at $m$ is $P(m, k)$. In particular this value is $0$ if $m < k$.
3. (Expansion of powers)
   $$
   X^n = \sum_{k=0}^{n} S(n, k)\, X^{\underline{k}}.
   $$
4. (Uniqueness of the coefficients) If integers $a_k$, $b_k$ are given for $0 \le k \le n$ and $\sum_{k=0}^{n} a_k X^{\underline{k}} = \sum_{k=0}^{n} b_k X^{\underline{k}}$, then $a_k = b_k$ for every $k$ with $0 \le k \le n$.

In the proofs we use, for the order of the integers, (Z1) of the entry on prime numbers and the greatest-element statement and (Z5)–(Z7) of the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

색 $m$가지로 공 세 개를 칠하는 방법은 $m^3$가지입니다. 이것을 "실제로 쓰인 색이 몇 가지인가"로 나누어 봅시다. 먼저 같은 색이 될 공끼리 묶고, 묶음마다 서로 다른 색을 줍니다. 묶음이 $k$개이면 묶는 방법이 $S(3, k)$가지, 색을 주는 방법이 $m(m - 1) \cdots (m - k + 1)$가지입니다. $S(3, 1) = 1$, $S(3, 2) = 3$, $S(3, 3) = 1$이므로
$$
\begin{aligned}
m^3 &= m + 3m(m - 1) \\
&\quad + m(m - 1)(m - 2)
\end{aligned}
$$
입니다. $m = 4$이면 $4 + 36 + 24 = 64$가 맞습니다.

(3)은 이 등식이 수 $m$마다의 우연이 아니라 다항식의 등식이라는 말입니다. 다항식에는 $1, X, X^2, \dots$라는 눈금자와 $1, X, X(X - 1), \dots$라는 눈금자가 있고, 스털링 수는 첫째 눈금자로 잰 것을 둘째 눈금자로 옮겨 적을 때의 환산표입니다. (4)는 둘째 눈금자로도 적는 방법이 하나뿐이라는 것이고, 뒤에서 환산표를 거꾸로 읽을 때 씁니다.

같은 모양의 실수 곱 $x(x - 1) \cdots (x - k + 1)$은 이산 확률의 [[moments-from-generating-function|생성함수로 구하는 기댓값과 분산]]에서 내림 곱이라는 이름으로 나옵니다. 그쪽은 실수이고 $k \ge 1$이며, 여기 것은 다항식이고 $k = 0$을 넣습니다.

## 증명

:::idea
(3)은 $n$에 대한 귀납법이다. $X^n$의 전개에 $X$를 곱하면 (1)의 (i)에 의해 $X^{\underline{k}}$가 $X^{\underline{k+1}}$과 $kX^{\underline{k}}$로 갈라지고, $X^{\underline{k}}$의 계수를 모으면 $S(n, k - 1) + kS(n, k)$가 된다. (4)는 차에서 가장 큰 번호의 항을 본다.
:::

:::hint
$X$를 $(X - k) + k$로 쓰면 $X \cdot X^{\underline{k}}$가 어떻게 됩니까?
:::

:::hint
(4)에서는 $c_k = a_k - b_k$로 두고, $c_K \ne 0$인 가장 큰 $K$에 대하여 합의 $K$차 계수를 계산하세요. 번호가 $K$보다 작은 항은 차수가 $K$보다 작습니다.
:::

:::proof
"곱의 (n)"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (n), "합의 (n)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 (n)을 뜻한다.

**(1)의 증명.** (i) 빈 곱은 $1$이고, 길이 $k + 1$인 열의 끝항은 $X - k$이므로 곱의 (2)에 의해 $X^{\underline{k+1}} = X^{\underline{k}}(X - k)$이다. $X = (X - k) + k$이므로 분배법칙([[ring|환]])에 의해 $X \cdot X^{\underline{k}} = X^{\underline{k}}(X - k) + k X^{\underline{k}} = X^{\underline{k+1}} + k X^{\underline{k}}$이다. (ii)도 끝항이 $X + k$이므로 곱의 (2)에서 나온다.

(iii) $k$에 대한 [[mathematical-induction|수학적 귀납법]]이다. $X^{\underline{0}} = X^{\overline{0}} = 1$은 차수가 $0$인 모닉 다항식이다. $X^{\underline{k}}$와 $X^{\overline{k}}$가 차수가 $k$인 모닉이면, $X - k$와 $X + k$는 차수가 $1$인 모닉이므로([[degree-of-a-polynomial|다항식의 차수]]의 (2)) 그 항목의 (5)와 (i), (ii)에 의해 $X^{\underline{k+1}}$과 $X^{\overline{k+1}}$은 차수가 $k + 1$인 모닉이다.

**(2)의 증명.** $X^{\underline{k}}$에 $m$을 대입한 값을 $q(k)$라 하자. [[evaluation-homomorphism|대입 준동형]]의 (1)과 (2)에 의해 $q(0) = 1$이고 (1)의 (i)에서 $q(k + 1) = q(k)(m - k)$이다. [[number-of-injections|단사의 개수와 순열의 수]]의 (1)의 둘째 문장에 의해 모든 $k \ge 0$에서 $q(k) = P(m, k)$이다. $m < k$이면 그 항목의 (3)에 의해 $P(m, k) = 0$이다.

**(3)의 증명.** $n$에 대한 수학적 귀납법이다. $n = 0$이면 오른쪽은 $S(0, 0)\, X^{\underline{0}} = 1 = X^0$이다. $n$에서 성립한다고 하자. 합의 (9)와 (1)의 (i), 합의 (6)의 (i)에 의해
$$
\begin{aligned}
X^{n+1} &= X \sum_{k=0}^{n} S(n, k)\, X^{\underline{k}} \\
&= \sum_{k=0}^{n} S(n, k)\, X^{\underline{k+1}} \\
&\quad + \sum_{k=0}^{n} k S(n, k)\, X^{\underline{k}}
\end{aligned}
$$
이다. 첫째 합은 합의 (5)로 첨자를 옮기면 $\sum_{k=1}^{n+1} S(n, k - 1)\, X^{\underline{k}}$이고, $S(n, -1) = 0$이므로 합의 (2)에 의해 $k = 0$인 항을 더해도 같다. 둘째 합은 $S(n, n + 1) = 0$이므로 $k = n + 1$인 항을 더해도 같다. 여기서 쓴 두 값 $0$은 [[stirling-number-of-the-second-kind|제2종 스털링 수]]의 (2)이다. 두 합을 합의 (6)의 (i)로 더하고 제2종 스털링 수의 (3)을 쓰면
$$
\begin{aligned}
X^{n+1} &= \sum_{k=0}^{n+1} \bigl(S(n, k - 1) \\
&\qquad\quad + k S(n, k)\bigr) X^{\underline{k}} \\
&= \sum_{k=0}^{n+1} S(n + 1, k)\, X^{\underline{k}}
\end{aligned}
$$
이다.

**(4)의 증명.** $c_k = a_k - b_k$로 두면 합의 (6)의 (ii)에 의해 $\sum_{k=0}^{n} c_k X^{\underline{k}} = 0$이다. $c_k \ne 0$인 $k$가 있다고 하자. 그런 $k$는 $n$ 이하이므로 [[well-ordering-principle|정렬 원리]]의 (나)에 의해 그 가운데 가장 큰 $K$가 있다. [[polynomial-ring|다항식환]]의 (2)와 (3)의 (iii)에 의해 왼쪽의 $K$차 계수는 $\sum_{k=0}^{n} c_k \operatorname{coef}_K(X^{\underline{k}})$이다. $k < K$이면 (1)의 (iii)에 의해 $X^{\underline{k}}$의 차수가 $K$보다 작으므로 $\operatorname{coef}_K(X^{\underline{k}}) = 0$이고, $k > K$이면 $c_k = 0$이며, $\operatorname{coef}_K(X^{\underline{K}}) = 1$이다. 따라서 합의 (6)의 (v)에 의해 왼쪽의 $K$차 계수는 $c_K \ne 0$이다. 이것은 왼쪽이 영다항식이라는 것에 어긋난다. 그러므로 모든 $k$에서 $c_k = 0$, 곧 $a_k = b_k$이다.
:::

## 예시와 반례

:::example[네제곱의 전개]
$S(4, 0) = 0$, $S(4, 1) = 1$, $S(4, 2) = 7$, $S(4, 3) = 6$, $S(4, 4) = 1$이므로 (3)은
$$
X^4 = X^{\underline{1}} + 7X^{\underline{2}} + 6X^{\underline{3}} + X^{\underline{4}}
$$
입니다. 펼쳐서 확인하면
$$
\begin{aligned}
X^{\underline{2}} &= X^2 - X, \\
X^{\underline{3}} &= X^3 - 3X^2 + 2X, \\
X^{\underline{4}} &= X^4 - 6X^3 + 11X^2 - 6X
\end{aligned}
$$
이고, $X$의 계수는 $1 - 7 + 12 - 6 = 0$, $X^2$의 계수는 $7 - 18 + 11 = 0$, $X^3$의 계수는 $6 - 6 = 0$, $X^4$의 계수는 $1$입니다.
:::

:::example[내림 곱으로 옮겨 적는 법]
$X^2 + X + 1$을 내림 곱 다항식의 합으로 적어 봅니다. (3)에 의해 $X^2 = X^{\underline{1}} + X^{\underline{2}}$이고 $X = X^{\underline{1}}$, $1 = X^{\underline{0}}$이므로
$$
X^2 + X + 1 = X^{\underline{2}} + 2X^{\underline{1}} + X^{\underline{0}}
$$
입니다. (4)에 의해 이 계수 $1$, $2$, $1$ 말고 다른 정수를 계수로 쓸 수는 없습니다. $5$를 대입하면 왼쪽은 $31$이고 오른쪽은 $20 + 10 + 1 = 31$입니다.
:::

:::counterexample[지수법칙을 그대로 옮긴 식]
$X^{\underline{1}} \cdot X^{\underline{1}} = X^2$이지만 $X^{\underline{2}} = X^2 - X$이므로 둘은 다릅니다. 거듭제곱의 $X^{j} X^{k} = X^{j+k}$를 내림 곱에 그대로 쓰면 안 됩니다. (1)의 (i)의 등식에서 $k = 1$인 경우 $X \cdot X^{\underline{1}} = X^{\underline{2}} + X^{\underline{1}}$이 두 식의 차이를 알려 줍니다.
:::

## 확인 질문

:::check[2 를 네제곱의 전개의 양변에 대입하면 무엇이 되는가? 오른쪽에서 0 이 되는 항은 어느 것인가?]
왼쪽은 $2^4 = 16$입니다. (2)에 의해 $X^{\underline{1}}$, $X^{\underline{2}}$, $X^{\underline{3}}$, $X^{\underline{4}}$의 값은 $2$, $2$, $0$, $0$이므로 오른쪽은 $2 + 7 \cdot 2 = 16$입니다. $k > 2$인 두 항이 $0$입니다.
:::

:::check[올림 곱 다항식에 1 을 대입한 값은 무엇인가? k = 3 으로 확인하라.]
$X^{\overline{k}}$에 $1$을 대입하면 $1 \cdot 2 \cdots k$입니다. $k = 3$이면 $X^{\overline{3}} = X(X + 1)(X + 2)$이고 값은 $1 \cdot 2 \cdot 3 = 6$입니다. $k = 0$이면 빈 곱이므로 $1$입니다.
:::
