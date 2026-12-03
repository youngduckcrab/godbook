---
title: 두 제곱수의 합의 곱
title_en: Products of Sums of Two Squares
aliases: [두 제곱수의 합끼리의 곱, 두 제곱수의 합과 4로 나눈 나머지, product of sums of two squares, Brahmagupta–Fibonacci identity]
kind: proposition
field: ring-theory
msc: ["11E25", "11A07"]
level: undergrad
summary: 두 제곱수의 합인 두 정수의 곱도 두 제곱수의 합이고, 그 표현은 가우스 정수의 노름의 곱셈성이 주는 등식으로 얻는다. 정수의 제곱을 곱해도 두 제곱수의 합으로 남는다. 두 제곱수의 합은 0 이상이고 4 로 나눈 나머지가 3 이 아니다.
requires: [divisibility, prime-number, well-ordering-principle, even-and-odd, congruence-modulo-n, gaussian-integers, norm-of-gaussian-integer, sum-of-two-squares-for-primes]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "1.3절 Exercises, 1.13 (p.20); 5.7절 Sums of Two Squares, Theorem 5.7.1 뒤의 예 (p.117), SAGE Example 5.7.2 (p.118), Theorem 5.7.1 (⇒) 의 증명 뒤 문단의 등식 (5.7.1) (p.119); 5.8절 Exercises 5.8, 5.9, 5.11 (p.122); Answers and Hints, Chapter 5 의 9, 11 (p.153)"
    checked: original
    note: "출처는 Theorem 5.7.1 (⇐) 의 증명을 준비하며 등식 (5.7.1)(p.119), 곧 (x₁² + y₁²)(x₂² + y₂²) = (x₁x₂ − y₁y₂)² + (x₁y₂ + x₂y₁)² 을 적고 'so a product of two numbers that are sums of two squares is also a sum of two squares' 라고 말한다. 이 항목의 (1)은 그 문장이고, 등식은 norm-of-gaussian-integer 의 (2)에 있는 것을 인용한다. (2)의 k²n 꼴은 출처가 같은 자리에서 n = n₁²n₂ 로 써서 n₂ 만 보이면 된다고 하는 단계와 같은 내용이고, 연습문제 5.9(p.122)의 답(Answers and Hints, Chapter 5 의 9, p.153)이 d²n = (dx)² + (dy)² 로 쓰는 것도 같은 꼴이다. 연습문제 1.13 (a)(p.20)는 완전제곱수가 4k + 3 꼴이 아님을 (4m)², (4m + 1)², (4m + 2)², (4m + 3)² 을 4 로 나눈 나머지로 보이라고 하며, (3)의 둘째 문장과 같은 내용이다. 연습문제 5.11(p.122)은 연속한 네 정수 가운데 하나는 두 제곱수의 합이 아님을 보이라 하고, Answers and Hints 의 Chapter 5 의 11(p.153)은 법 8 의 제곱이 0, 1, 4 라는 것으로 답한다. (3)의 법 4 의 논법은 같은 발상을 법 4 로 쓴 것이다. 출처 SAGE Example 5.7.2(p.118)가 2007 이 두 제곱수의 합이 아니라고 하는 것은 확인 질문 '$2023$은 두 제곱수의 합인가?' 와 같은 종류의 수(4 로 나눈 나머지가 3)이다. 예시 '$29$와 $37$의 곱' 이 1073 의 표현 둘을 얻는 것은 연습문제 5.8(p.122, 표현이 셋 이상인 수를 찾으라)과 같은 쪽의 발상이다. 반례 '$4$로 나눈 나머지가 $1$이지만 두 제곱수의 합이 아닌 $33$' 은 출처가 Theorem 5.7.1 뒤(p.117)에서 두 제곱수의 합이 아니라고 하는 2001(4 로 나눈 나머지가 1)과 같은 종류의 수이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 11 + 13i 와 221 의 분해를 다시 계산하고 Judson 에서 가우스 정수의 기약원 분류 진술을 검색으로 찾아보았으며 n = 1 경계를 따졌다."
added: 2026-12-03
---

:::statement
"두 제곱수의 합"은 [[sum-of-two-squares-for-primes|페르마의 두 제곱수 정리]]의 정의, 곧 정수 $n$에 대하여 $n = a^2 + b^2$인 정수 $a$, $b$가 있다는 것이다. 노름 $N(\alpha)$는 [[norm-of-gaussian-integer|가우스 정수의 노름]]의 것이고, 합동 $a \equiv b \pmod n$은 [[congruence-modulo-n|합동]]의 것이다. 아래에서 $k$, $m$, $n$은 정수이다.

1. (곱) $m$과 $n$이 두 제곱수의 합이면 $mn$도 두 제곱수의 합이다. 표현은 가우스 정수의 노름의 (2)의 등식이 준다. 곧 $m = a^2 + b^2$, $n = c^2 + d^2$이면 $mn$은 그 등식의 오른쪽 꼴이다.
2. (제곱을 곱하기) $n = a^2 + b^2$이면 $k^2 n = (ka)^2 + (kb)^2$이다. 따라서 $n$이 두 제곱수의 합이면 $k^2 n$도 두 제곱수의 합이다.
3. (부호와 법 $4$) 두 제곱수의 합은 $0$ 이상이다. 모든 정수 $a$에 대하여 $a^2 \equiv 0 \pmod 4$이거나 $a^2 \equiv 1 \pmod 4$이다. 두 제곱수의 합 $n$은 $n \equiv 3 \pmod 4$를 만족하지 않는다.
:::

:::english
"Sum of two squares" is the definition in the entry on Fermat's theorem on sums of two squares: for an integer $n$, there are integers $a$, $b$ with $n = a^2 + b^2$. The norm $N(\alpha)$ is that of the entry on the norm of a Gaussian integer, and the congruence $a \equiv b \pmod n$ is that of the entry on congruences. Below, $k$, $m$, $n$ are integers.

1. (Products) If $m$ and $n$ are sums of two squares, then so is $mn$. A representation is given by the identity in item (2) of the entry on the norm of a Gaussian integer: if $m = a^2 + b^2$ and $n = c^2 + d^2$, then $mn$ has the form of the right-hand side of that identity.
2. (Multiplying by a square) If $n = a^2 + b^2$, then $k^2 n = (ka)^2 + (kb)^2$. Hence if $n$ is a sum of two squares, so is $k^2 n$.
3. (Sign and modulo $4$) A sum of two squares is at least $0$. For every integer $a$ we have $a^2 \equiv 0 \pmod 4$ or $a^2 \equiv 1 \pmod 4$. A sum of two squares $n$ does not satisfy $n \equiv 3 \pmod 4$.
:::

## 직관

$m = a^2 + b^2$은 가우스 정수 $a + bi$의 노름이고 $n = c^2 + d^2$은 $c + di$의 노름입니다. 노름은 곱을 지키므로 $mn$은 곱 $(a + bi)(c + di) = (ac - bd) + (ad + bc)i$의 노름, 곧 $(ac - bd)^2 + (ad + bc)^2$입니다. 예를 들어 $2 = 1^2 + 1^2$, $13 = 2^2 + 3^2$에서 $(1 + i)(2 + 3i) = -1 + 5i$이므로 $26 = (-1)^2 + 5^2$입니다.

(3)은 반대쪽, 곧 두 제곱수의 합이 될 수 없는 수를 걸러 냅니다. 제곱수를 $4$로 나눈 나머지는 $0$이거나 $1$이므로 두 제곱수의 합의 나머지는 $0$, $1$, $2$ 가운데 하나이고 $3$이 될 수 없습니다. 그래서 $3$, $7$, $11$, $15$, $\dots$는 두 제곱수의 합이 아닙니다. 거꾸로 나머지가 $3$이 아니라고 해서 두 제곱수의 합인 것은 아닙니다. $33 \equiv 1 \pmod 4$이지만 $33$은 두 제곱수의 합이 아닙니다(아래 반례).

## 증명

:::idea
(1)은 노름의 곱셈성, (2)는 정수의 계산이다. (3)은 정수를 짝수와 홀수로 나누어 제곱을 $4$로 나눈 나머지를 구한다.
:::

:::proof
**쓰는 사실.** 정수의 계산 법칙은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것을, 정수의 순서는 [[prime-number|소수]]의 (Z1)–(Z3)과 정렬 원리의 (Z5)–(Z8), (L1), (L2)를, 정수끼리의 합·곱이 정수라는 것과 모든 정수가 짝수이거나 홀수라는 것은 [[even-and-odd|짝수와 홀수]]의 것을 쓴다.

**1.** $m = a^2 + b^2$, $n = c^2 + d^2$이라 하자. [[norm-of-gaussian-integer|가우스 정수의 노름]]의 (2)의 등식에 의해
$$
mn = (ac - bd)^2 + (ad + bc)^2
$$
이고, $ac - bd$와 $ad + bc$는 정수이므로 $mn$은 두 제곱수의 합이다.

**2.** 정수의 곱셈의 교환·결합법칙과 분배법칙으로 $k^2 n = k^2 a^2 + k^2 b^2 = (ka)^2 + (kb)^2$이고, $ka$, $kb$는 정수이다.

**3.** 정수 $a$에 대하여 $a \ge 0$이면 (Z3)에 의해 $a \cdot a \ge 0 \cdot a = 0$이고, $a < 0$이면 $-a > 0$이고 $a^2 = (-a)(-a) \ge 0$이다. 따라서 $a^2 + b^2 \ge 0$이다.

$a$가 짝수이면 $a = 2c$인 정수 $c$가 있고 $a^2 - 0 = 4c^2$이므로 $a^2 \equiv 0 \pmod 4$이다. $a$가 홀수이면 $a = 2c + 1$인 정수 $c$가 있고 $a^2 - 1 = 4c^2 + 4c = 4(c^2 + c)$이므로 $a^2 \equiv 1 \pmod 4$이다.

$n = a^2 + b^2$이라 하자. 앞 문단에 의해 $a^2 = 4s + e$, $b^2 = 4t + f$이고 $e, f \in \{0, 1\}$인 정수 $s$, $t$, $e$, $f$가 있다. 그러면 $n = 4(s + t) + (e + f)$이고 $e + f \in \{0, 1, 2\}$이다. $n \equiv 3 \pmod 4$라 하면 $n - 3 = 4u$인 정수 $u$가 있고, $3 - (e + f) = 4(s + t - u)$이다. $3 - (e + f)$는 $1$, $2$, $3$ 가운데 하나이므로 양수이고, $4$는 그 양의 약수가 된다. 소수의 진술에 의해 양의 약수는 그 수 이하이므로 $4 \le 3$인데, 이것은 (L1)과 어긋난다. $\blacksquare$
:::

## 예시와 반례

:::example[$29$와 $37$의 곱]
$29 = 2^2 + 5^2$이고 $37 = 1^2 + 6^2$입니다. (1)의 등식에 $a = 2$, $b = 5$, $c = 1$, $d = 6$을 넣으면 $ac - bd = 2 - 30 = -28$, $ad + bc = 12 + 5 = 17$이므로
$$
\begin{aligned}
29 \cdot 37 &= 1073 \\
&= (-28)^2 + 17^2 \\
&= 784 + 289
\end{aligned}
$$
입니다. $b$의 부호를 바꾼 $29 = 2^2 + (-5)^2$을 넣으면 $ac - bd = 2 + 30 = 32$, $ad + bc = 12 - 5 = 7$이어서 $1073 = 32^2 + 7^2$이라는 다른 표현이 나옵니다.
:::

:::counterexample[$4$로 나눈 나머지가 $1$이지만 두 제곱수의 합이 아닌 $33$]
$33 = 4 \cdot 8 + 1$이므로 (3)으로는 걸러지지 않습니다. 그러나 $0 \le a$, $0 \le b$이고 $a^2 + b^2 = 33$인 정수를 찾으면 $b^2 \le 33$이어서 $b \le 5$이고, $33 - 25 = 8$, $33 - 16 = 17$, $33 - 9 = 24$, $33 - 4 = 29$, $33 - 1 = 32$, $33 - 0 = 33$ 어느 것도 제곱수가 아니므로 $33$은 두 제곱수의 합이 아닙니다(부호를 바꾸어도 제곱은 같습니다). (3)의 조건은 두 제곱수의 합이 되기 위해 필요할 뿐 충분하지 않습니다.
:::

## 확인 질문

:::check[$2023$은 두 제곱수의 합인가?]
아닙니다. $2023 = 4 \cdot 505 + 3$이므로 $2023 \equiv 3 \pmod 4$이고, (3)에 의해 두 제곱수의 합이 아닙니다.
:::

:::check[$10$과 $9 \cdot 10$을 두 제곱수의 합으로 나타내라.]
$10 = 1^2 + 3^2$이고, (2)에 $k = 3$을 넣으면 $90 = 3^2 \cdot 10 = 3^2 + 9^2$입니다.
:::
