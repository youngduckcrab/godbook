---
title: p진 절댓값
title_en: The p-adic Absolute Value
aliases: [p진 거리, 유리수의 p진 절댓값, p-adic absolute value, p-adic metric]
kind: definition
field: number-theory
msc: ["11S99", "12J25"]
level: undergrad
summary: "소수 p 를 정하고, 0 이 아닌 유리수의 p진 절댓값을 그 유리수에서 p 의 지수가 k 일 때 p 의 −k 제곱으로 정한다. 이것은 유리수체 위의 자명하지 않은 비아르키메데스 절댓값이다. 정수의 p진 절댓값은 1 이하이고, 두 정수가 p 의 큰 거듭제곱을 법으로 합동일수록 p진 거리가 가깝다."
requires: [exponent-of-a-prime-in-a-rational-number, exponent-of-a-prime-is-additive, absolute-value-on-a-field, non-archimedean-absolute-value, rational-numbers-field, real-power, prime-number, congruence-modulo-n]
sources:
  - ref: stein-algebraic-number-theory
    loc: "13.2 Types of Valuations, Example 13.2.9, p.140; 14.2.1 p-adic Numbers, Definition 14.2.6, 14.2.7, Proposition 14.2.8 과 증명, p.149–150; 18.1 Global Fields, 유리수체의 정규화된 절댓값, p.182"
    checked: original
    note: "출처의 Example 13.2.9 는 pⁿ · a/b(a, b 는 p 와 서로소)의 값을 p⁻ⁿ 으로 정하고, 이것이 discrete 이고 non-archimedean 이며 정수환이 분모가 p 로 나누어떨어지지 않는 유리수의 환이고 그 극대 아이디얼이 p 로 생성된다고 증명 없이 적는다. (1)과 (4)의 (iii)이 이에 해당한다. 같은 예의 마지막 문장은 ord(pⁿ · a/b) = pⁿ 으로 인쇄되어 있는데, Definition 13.2.3 대로이면 n 이다. Definition 14.2.6 은 소수가 아닌 N 에 대해서도 지수를 정하고 14.2.7 에서 N 진 거리를 정한다. 반례 '6으로 나누어지는 횟수'의 함수는 N = 6 일 때의 이 거리로 잰 0 까지의 거리이다. 정수 93427 과 13427 이 10진 거리로 가깝다는 보기가 Definition 14.2.7 뒤에 있고, 예시 '정수의 2진 거리'는 소수 2 와 다른 수로 같은 것을 본다. p.182 는 p진 절댓값을 p 의 −ord_p(x) 제곱으로 다시 적는다."
  - ref: semmes-p-adic-numbers
    loc: "p.1, p진 절댓값의 정의가 있는 마지막 문단; p.4, 식 (22); p.6, 식 (38)의 앞뒤"
    checked: original
    note: "출처는 이 항목과 같은 값으로 정의하고 강한 삼각부등식을 만족한다고 적는다. 식 (22)는 p진 거리의 정의이다. 정수의 p진 절댓값이 1 이하라는 (3)의 (i)은 p.6 에 있고, 식 (38)의 집합 {x ∈ ℚ : |x|_p ≤ 1} 은 (4)의 R_p 이다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Analytic perspective 절, Definition 소절, tex/calculus/p-adic.tex:327–350; Ultrametric space 소절의 Proposition, 365–374"
    checked: original
    note: "출처는 p진수에서 지수와 절댓값을 함께 정의한다. 유리수에서도 같은 정의가 된다는 말은 같은 절의 Completeness 소절에 있다. 출처는 0 의 지수를 +∞ 로 두지만 이 항목은 0 의 지수를 두지 않고 |0| 을 따로 정한다. 347–350줄은 법 pᵉ 으로 같아 보이는 두 수가 p진 거리로 가깝다는 말이고, (5)가 이에 해당한다."
  - ref: mathlib4-p-adic-numbers
    loc: "NumberTheory/Padics/PadicNorm.lean:92 (padicNorm_p_of_prime), :96 (padicNorm_of_prime_of_ne), :163 (of_int), :191 (nonarchimedean), :226 (dvd_iff_norm_le), :239 (int_eq_one_iff)"
    checked: original
    note: "차례로 (2)의 |p| 의 값과 다른 소수의 값, (3)의 (i), (1), (3)의 (ii), (iii)에 해당하는 정리이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $0$이 아닌 유리수 $x$에서 $p$의 지수는 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 것이고, 정수이다. 정수 $k$에 대한 실수 $p^{-k}$는 [[real-power|양수의 실수 거듭제곱]]의 것이다. 곧 $k \ge 0$이면 $p^{-k} = (p^k)^{-1}$이다. $\mathbb{Q}$는 [[rational-numbers-field|유리수체]]이다.

**p진 절댓값.** 유리수 $x$의 **$p$진 절댓값**($p$-adic absolute value) $|x|_p$를 다음과 같이 정한다. $x \ne 0$이고 $x$에서 $p$의 지수가 $k$이면
$$
|x|_p = p^{-k}
$$
이고, $|0|_p = 0$이다. 아래 (1)에 의해 $|\cdot|_p$는 $\mathbb{Q}$ 위의 [[absolute-value-on-a-field|절댓값]]이다. 이것이 정하는 거리, 곧 $|x - y|_p$를 $\mathbb{Q}$의 **$p$진 거리**($p$-adic metric)라 한다. $p$ 자리에 구체적인 소수를 쓰면 $|x|_2$, $|x|_3$은 $2$진, $3$진 절댓값이다. 보통 절댓값 $|\cdot|_{\infty}$의 $\infty$는 이름의 일부이고 소수가 아니다.

다음이 성립한다. 아래에서 $x$, $y$는 유리수이다.

1. (절댓값) $|\cdot|_p$는 $\mathbb{Q}$ 위의 자명하지 않은 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]이다.
2. (값)
   - (i) $|p|_p = 1/p$이고, 모든 정수 $k$에서 $|p^k|_p = p^{-k}$이다. $\ell$이 $p$와 다른 소수이면 모든 정수 $k$에서 $|\ell^k|_p = 1$이다.
   - (ii) $c$, $d$가 $p \nmid c$, $p \nmid d$인 정수이고 $k$가 정수이면 $|p^k \cdot (c/d)|_p = p^{-k}$이다.
   - (iii) $0$이 아닌 유리수의 $p$진 절댓값 전체의 집합은 $\{p^k : k \in \mathbb{Z}\}$이다. 따라서 정수 $k$에 대하여 $|x|_p < p^{-k}$인 것은 정확히 $|x|_p \le p^{-(k+1)}$일 때이다. 특히 $|x|_p < 1$인 것은 정확히 $|x|_p \le 1/p$일 때이다.
3. (정수) $c$가 정수이고 $k$가 $0$ 이상인 정수라 하자.
   - (i) $|c|_p \le 1$이다.
   - (ii) $|c|_p \le p^{-k}$인 것은 정확히 $p^k \mid c$일 때이다.
   - (iii) $|c|_p = 1$인 것은 정확히 $p \nmid c$일 때이다.
   - (iv) $c$가 자연수이면 $1/c \le |c|_p \le 1$이다.
4. (분모가 $p$로 나누어떨어지지 않는 유리수) $R_p$와 $p^k R_p$는 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (7)의 집합이다.
   - (i) $0$ 이상인 정수 $k$에 대하여 $|x|_p \le p^{-k}$인 것은 정확히 $x \in p^k R_p$일 때이다.
   - (ii) $|x|_p \le 1$인 것은 정확히 $x = a/b$이고 $p \nmid b$인 정수 $a$, $b$가 있을 때이다.
   - (iii) $|\cdot|_p$의 [[non-archimedean-absolute-value|정수환]]은 $R_p$이고, 그 하나뿐인 극대 아이디얼은 $pR_p$이다.
5. (합동과 $p$진 거리) 정수 $a$, $b$와 $0$ 이상인 정수 $k$에 대하여, $|a - b|_p \le p^{-k}$인 것은 정확히 $a \equiv b \pmod{p^k}$일 때이다.
:::

:::english
Let $p$ be a prime. For a nonzero rational number $x$, the exponent of $p$ in $x$ is the integer defined earlier. For an integer $k$, the real number $p^{-k}$ is a real power of a positive number, so $p^{-k} = (p^k)^{-1}$ if $k \ge 0$. $\mathbb{Q}$ is the field of rational numbers.

**The $p$-adic absolute value.** The **$p$-adic absolute value** $|x|_p$ of a rational number $x$ is defined as follows. If $x \ne 0$ and the exponent of $p$ in $x$ is $k$, then $|x|_p = p^{-k}$. Also $|0|_p = 0$. By (1) below, $|\cdot|_p$ is an absolute value on $\mathbb{Q}$. The metric it defines, $|x - y|_p$, is called the **$p$-adic metric** on $\mathbb{Q}$. With specific primes in place of $p$, $|x|_2$ and $|x|_3$ are the $2$-adic and $3$-adic absolute values. The $\infty$ in the usual absolute value $|\cdot|_{\infty}$ is part of the name, not a prime.

The following hold, where $x$ and $y$ are rational numbers.

1. (Absolute value) $|\cdot|_p$ is a nontrivial non-archimedean absolute value on $\mathbb{Q}$.
2. (Values)
   - (i) $|p|_p = 1/p$, and $|p^k|_p = p^{-k}$ for every integer $k$. If $\ell$ is a prime different from $p$, then $|\ell^k|_p = 1$ for every integer $k$.
   - (ii) If $c$, $d$ are integers with $p \nmid c$, $p \nmid d$ and $k$ is an integer, then $|p^k \cdot (c/d)|_p = p^{-k}$.
   - (iii) The set of $p$-adic absolute values of nonzero rational numbers is $\{p^k : k \in \mathbb{Z}\}$. Hence, for an integer $k$, $|x|_p < p^{-k}$ if and only if $|x|_p \le p^{-(k+1)}$. In particular $|x|_p < 1$ if and only if $|x|_p \le 1/p$.
3. (Integers) Let $c$ be an integer and $k$ an integer with $k \ge 0$.
   - (i) $|c|_p \le 1$.
   - (ii) $|c|_p \le p^{-k}$ if and only if $p^k \mid c$.
   - (iii) $|c|_p = 1$ if and only if $p \nmid c$.
   - (iv) If $c$ is a natural number, then $1/c \le |c|_p \le 1$.
4. (Rational numbers with denominator not divisible by $p$) Let $R_p$ and $p^k R_p$ be the sets in (7) of the item on the exponent of a prime in a rational number.
   - (i) For an integer $k \ge 0$, $|x|_p \le p^{-k}$ if and only if $x \in p^k R_p$.
   - (ii) $|x|_p \le 1$ if and only if there are integers $a$, $b$ with $x = a/b$ and $p \nmid b$.
   - (iii) The ring of integers of $|\cdot|_p$ is $R_p$, and its only maximal ideal is $pR_p$.
5. (Congruences and the $p$-adic metric) For integers $a$, $b$ and an integer $k \ge 0$, $|a - b|_p \le p^{-k}$ if and only if $a \equiv b \pmod{p^k}$.
:::

## 직관

정수를 $p$로 몇 번 나눌 수 있는지는 그 수의 산술에 관한 정보입니다. $p$진 절댓값은 이 횟수를 크기로 바꾸어 읽습니다. 많이 나누어떨어질수록 작다고 정하는 것입니다. $0$은 $p$의 어떤 거듭제곱으로도 나누어떨어지므로 크기가 $0$인 것이 자연스럽습니다.

지수를 그대로 쓰지 않고 $p^{-k}$로 바꾸는 까닭은 두 가지입니다. 곱의 지수는 지수의 합이므로, 지수 자리에 올리면 곱이 곱으로 갑니다. 또 두 수가 모두 $p^k$로 나누어떨어지면 합도 그러하므로, 합의 크기는 두 크기 가운데 큰 것을 넘지 못합니다. 이것이 강한 삼각부등식입니다.

이 거리에서 두 정수가 가깝다는 것은 $p$의 큰 거듭제곱을 법으로 합동이라는 뜻입니다. 그래서 "법 $p$로, 법 $p^2$으로, 법 $p^3$으로 차례로 맞추어 간다"는 정수론의 계산이 $p$진 거리로는 "점점 가까이 간다"는 극한의 말이 됩니다.

## 성질의 증명

:::proof
유리수 $x \ne 0$에서 $p$의 지수를 이 증명에서만 $e(x)$로 쓴다. $|x|_p = p^{-e(x)}$이다. $p > 1$이므로 [[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)에 의해 정수 $j$, $k$에 대하여 $p^{-j} \le p^{-k}$인 것은 정확히 $k \le j$일 때이다. 이것을 '단조'라 부른다. 특히 $p^{-j} = p^{-k}$이면 $j = k$이다. "지수 항목"은 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]를 가리킨다.

**(1).** $x \ne 0$이면 $|x|_p = p^{-e(x)} > 0$이고 $|0|_p = 0$이므로 [[absolute-value-on-a-field|체 위의 절댓값]]의 조건 (i)이 성립한다. 곱의 등식은 $x = 0$이거나 $y = 0$이면 양변이 $0$이다. 둘 다 $0$이 아니면 지수 항목의 (3)의 (i)에 의해 $e(xy) = e(x) + e(y)$이므로, [[real-power|양수의 실수 거듭제곱]]의 (4)의 (ii)에 의해 $|xy|_p = p^{-e(x) - e(y)} = |x|_p\,|y|_p$이다.

강한 삼각부등식을 보자. $x = 0$, $y = 0$, $x + y = 0$ 가운데 하나라도 성립하면 분명하다($x = 0$이면 양변이 $|y|_p$이고, $x + y = 0$이면 왼쪽이 $0$이다). 셋 다 아니면 지수 항목의 (4)의 (i)에 의해 $e(x + y)$는 $e(x)$와 $e(y)$ 가운데 작은 것 이상이므로, 단조에 의해 $|x + y|_p$는 $|x|_p$와 $|y|_p$ 가운데 큰 것 이하이다. 최대는 두 수의 합 이하이므로 삼각부등식도 성립한다. $|p|_p = p^{-1} < 1$이고((2)의 (i)) $p \ne 0$이므로 자명하지 않다.

**(2).** (ii) $k \ge 0$이면 지수 항목의 (2)의 (i)에 의해, $k < 0$이면 $p^k \cdot (c/d) = c/(p^{-k}d)$이므로 같은 (2)의 (ii)에 의해 $p^k \cdot (c/d)$에서 $p$의 지수는 $k$이다. $p \nmid c$이면 $c \ne 0$이므로 이 수는 $0$이 아니다.

(i) $c = d = 1$로 둔 (ii)에서 $|p^k|_p = p^{-k}$이고, $k = 1$이면 $1/p$이다. $\ell$이 $p$와 다른 소수이면 $\ell$의 양의 약수는 $1$과 $\ell$뿐이고 $p$는 둘과 다르므로 $p \nmid \ell$이다. (ii)를 $k = 0$, $c = \ell$, $d = 1$로 쓰면 $|\ell|_p = 1$이고, [[absolute-value-on-a-field|체 위의 절댓값]]의 (1)의 (iii)에 의해 $|\ell^k|_p = 1$이다.

(iii) 값은 모두 $p^{-e(x)}$ 꼴이고, 정수 $k$에 대하여 $p^k = |p^{-k}|_p$이다. $x = 0$이면 두 부등식이 모두 성립한다. $x \ne 0$이면 단조에 의해 $|x|_p < p^{-k}$인 것은 $e(x) > k$, 곧 $e(x) \ge k + 1$인 것이고, 이것은 $|x|_p \le p^{-(k+1)}$이라는 것이다. $k = 0$이 마지막 문장이다.

**(3).** $c = 0$이면 (i), (ii)의 진술이 모두 성립하고($p^k \mid 0$), (iii)은 $|0|_p = 0 \ne 1$이고 $p \mid 0$이므로 성립한다. $c \ne 0$이라 하자. 지수 항목의 (1)의 (iii)에 의해 $e(c) \ge 0$이고, $p^k \mid c$인 것은 정확히 $k \le e(c)$일 때이다. 단조에 의해 앞의 것이 (i)이고, 뒤의 것이 (ii)이다. (iii)은 (i)과, (ii)를 $k = 1$로 쓴 것과, (2)의 (iii)의 마지막 문장에서 나온다.

(iv) $c$가 자연수이면 지수 항목의 (1)의 (ii)와 [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]의 (2)의 (ii)에 의해 $p^{e(c)} \le c$이므로 $|c|_p = (p^{e(c)})^{-1} \ge c^{-1}$이다.

**(4).** (i) 지수 항목의 (7)의 (ii)에 의해 $p^k R_p$는 $0$과, $p$의 지수가 $k$ 이상인 $0$이 아닌 유리수로 이루어진 집합이다. $x = 0$이면 양쪽이 성립하고, $x \ne 0$이면 단조에 의해 $|x|_p \le p^{-k}$인 것은 $e(x) \ge k$인 것이다.

(ii) (i)에서 $k = 0$이면 $|x|_p \le 1$인 것은 $x \in R_p$인 것이고, 지수 항목의 (7)의 (i)이 이것을 분모로 판정한다.

(iii) 정수환은 $\{x \in \mathbb{Q} : |x|_p \le 1\}$이므로 (i)에 의해 $R_p$이다. [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (4)의 (iii)에 의해 그 극대 아이디얼은 $\{x : |x|_p < 1\}$ 하나뿐이고, (2)의 (iii)과 (i)에 의해 이것은 $\{x : |x|_p \le p^{-1}\} = pR_p$이다.

**(5).** $a - b$는 정수이므로 (3)의 (ii)에 의해 $|a - b|_p \le p^{-k}$인 것은 정확히 $p^k \mid a - b$일 때이고, 이것이 [[congruence-modulo-n|합동]]의 정의이다.
:::

## 예시와 반례

:::example[유리수 하나의 여러 절댓값]
$x = -\dfrac{84}{275}$라 합시다. $84 = 2^2 \cdot 3 \cdot 7$이고 $275 = 5^2 \cdot 11$이므로
$$
\begin{gathered}
|x|_2 = \tfrac{1}{4}, \quad |x|_3 = \tfrac{1}{3}, \quad |x|_5 = 25, \\
|x|_7 = \tfrac{1}{7}, \quad |x|_{11} = 11
\end{gathered}
$$
이고, 이 다섯과 다른 소수 $p$에서는 $|x|_p = 1$입니다. 분모에 든 소수에서는 값이 $1$보다 커집니다. 부호는 어느 값에도 영향을 주지 않습니다.
:::

:::example[정수의 2진 거리]
$3$과 $1027$은 보통 거리로는 $1024$만큼 떨어져 있지만 $|1027 - 3|_2 = |2^{10}|_2 = 1/1024$이므로 $2$진 거리로는 아주 가깝습니다. $3$과 $4$는 보통 거리로 이웃이지만 $|4 - 3|_2 = 1$이고, (3)의 (i)에 의해 이것은 두 정수 사이의 $2$진 거리로는 가장 먼 것입니다.
:::

:::counterexample[6으로 나누어지는 횟수]
$p$가 소수가 아니면 같은 방법으로 절댓값을 얻지 못할 수 있습니다. $0$이 아닌 정수 $c$에 대하여 $6^k \mid c$인 가장 큰 정수 $k \ge 0$으로 $f(c) = 6^{-k}$이라 합시다. $f(2) = f(3) = 1$이지만 $f(2 \cdot 3) = 1/6$이므로 곱이 곱으로 가지 않습니다. 소수에서 이런 일이 없는 것은 $p$가 곱을 나누면 두 인수 가운데 하나를 나누기 때문입니다.
:::

:::counterexample[값이 같은 두 수의 차]
$|x|_p = |y|_p$라고 해서 $x$와 $y$가 가까운 것은 아니고, 언제나 먼 것도 아닙니다. $|1|_5 = |2|_5 = |26|_5 = 1$이지만 $|2 - 1|_5 = 1$이고 $|26 - 1|_5 = 1/25$입니다.
:::

## 확인 질문

:::check[$\left|\dfrac{50}{9}\right|_5$와 $\left|\dfrac{50}{9}\right|_3$은 얼마일까요?]
$50/9 = 5^2 \cdot (2/9)$이고 $5 \nmid 2$, $5 \nmid 9$이므로 (2)의 (ii)에 의해 첫째는 $1/25$입니다. $50/9 = 3^{-2} \cdot 50$이고 $3 \nmid 50$이므로 둘째는 $3^2 = 9$입니다.
:::

:::check[$|c|_p < 1/c$인 자연수 $c$가 있을까요?]
없습니다. (3)의 (iv)에 의해 $|c|_p \ge 1/c$입니다. 등호는 $c = p^{k}$($k \ge 0$) 꼴일 때 성립합니다. $c$에서 $p$의 지수가 $k$이고 $|c|_p = p^{-k} = 1/c$이면 $c = p^k$이기 때문입니다.
:::
