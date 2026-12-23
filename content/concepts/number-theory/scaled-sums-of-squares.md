---
title: 배율을 곱한 제곱의 합
title_en: Scaled Sums of Squares
aliases: [제곱의 합의 배율, c 배 한 제곱의 합과 제곱의 합의 동치, scaled sums of squares, multiples of a sum of squares]
kind: proposition
field: number-theory
msc: ["11E12", "11E25"]
level: undergrad
summary: k개의 제곱의 합에 0 이 아닌 유리수 c 를 곱한 이차형식이 언제 유리수 위에서 다시 k개의 제곱의 합과 동치인지를 k 를 4 로 나눈 나머지로 판정한다. k 가 홀수이면 c 가 제곱일 때, k 가 4 의 배수이면 c 가 양수일 때이다. 남은 경우에는 c 가 양수이고 4 로 나누어 3 이 남는 소수의 지수가 모두 짝수일 때이고, c 가 자연수이면 이것은 c 가 두 제곱수의 합이라는 것과 같다.
proof: full
requires: [prime-number, congruence-modulo-n, rational-numbers-field, irrationality-of-square-root-of-nonsquare, exponent-of-a-prime-in-a-rational-number, sum-of-two-squares-for-primes, sum-of-two-squares-theorem, p-adic-numbers, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, base-change-of-quadratic-forms, real-quadratic-forms-up-to-equivalence, hilbert-symbol, hilbert-symbol-for-odd-primes, hasse-invariant, invariants-of-rational-quadratic-forms]
sources:
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.1 Classification of quadratic forms over Q in dimension 2, Proposition 6 과 증명, p.6–7; Theorem 7, Corollary 8 과 그 뒤의 문단, p.7"
    checked: original
    note: "k = 2 인 경우이다. Proposition 6 은 소수 p 에 대하여 계수가 p, p 인 대각형이 계수가 1, 1 인 대각형과 닮은 것이 p 가 두 제곱수의 합일 때와 같다고 증명한다. Corollary 8 은 두 변수의 이차형식이 계수가 1, 1 인 대각형과 닮은 것이, a 가 0 이 아닌 두 제곱수의 합이고 x 가 0 이 아닌 정수일 때의 계수 a, x²a 인 대각형으로 적힐 때라고 진술한다. 출처는 성분의 식과 법 4 의 계산으로 증명하고, 이 항목은 하세 불변량으로 증명한다. 예시 '두 제곱수의 합으로 만드는 변수 바꾸기' 의 행렬은 Proposition 6 의 증명의 행렬과 같은 꼴이다. Corollary 8 뒤의 문단은 4 로 나누어 3 이 남는 서로 다른 소수 p, q 에 대하여 계수가 p, p 인 것과 q, q 인 것이 닮지 않았다고 증명한다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.1 Classification of quadratic forms over Q in dimension 2, Theorem 9 와 증명, p.8; 2.2 Legendre and Hilbert symbols, Theorem 16 과 증명, p.10"
    checked: original
    note: "두 변수에서 두 배율 n 과 m 을 견준다. 출처의 조건은 제곱 인수를 뺀 부분을 나누고 4 로 나누어 3 이 남는 소수들이 같다는 것이고, Theorem 16 은 이것을 홀수인 소수의 힐베르트 기호로 적는다. 확인 질문 '배율이 둘일 때, $c$배 한 것과 $c'$배 한 것은 언제 동치입니까?' 의 k = 2 인 경우이다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "4.1절 The Bruck-Ryser Theorem, Theorem 31 의 증명, p.18"
    checked: original
    note: "같은 계수 n 이 n² + n 개인 부분의 하세 불변량을 (n, n)_p 의 거듭제곱으로 적고 지수의 짝홀을 n 을 4 로 나눈 나머지로 정한다. (1)의 계산과 같다. 이어서 n 이 두 제곱수의 합이라는 조건을 얻는데, (4)의 (i)의 조건과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$는 자연수이고 $c$는 $0$이 아닌 [[rational-numbers-field|유리수]]이다. 계수 $1$이 $k$개인 [[diagonalization-of-quadratic-forms|대각형]] $\mathsf{q}[1, \dots, 1]$을 이 항목에서 $\mathsf{u}_k$로 쓴다. 곧 $\mathsf{u}_k(x) = x_1^2 + \cdots + x_k^2$이고, $c\,\mathsf{u}_k$는 계수 $c$가 $k$개인 대각형 $\mathsf{q}[c, \dots, c]$이다. $\mathsf{s}_K$는 [[hasse-invariant|이차형식의 하세 불변량]], $(a, b)_K$는 [[hilbert-symbol|힐베르트 기호]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 유리수에서 $p$의 지수는 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]], "두 제곱수의 합"은 [[sum-of-two-squares-for-primes|페르마의 두 제곱수 정리]]의 것이다. 다음이 성립한다.

1. (하세 불변량) $K$가 $\mathbb{R}$이거나, 어떤 [[prime-number|소수]] $p$에 대한 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$라 하자. $k$를 $4$로 나눈 나머지가 $0$이나 $1$이면 $\mathsf{s}_K(c\,\mathsf{u}_k) = 1$이고, $2$나 $3$이면 $\mathsf{s}_K(c\,\mathsf{u}_k) = (c, -1)_K$이다.
2. (음수) $c < 0$이면 $c\,\mathsf{u}_k$와 $\mathsf{u}_k$는 $\mathbb{Q}$ 위에서 동치가 아니다.
3. (양수) $c > 0$이라 하자.
   - (i) $k$가 홀수이면, $c\,\mathsf{u}_k$와 $\mathsf{u}_k$가 $\mathbb{Q}$ 위에서 동치인 것은 정확히 $c$가 유리수의 제곱일 때이다.
   - (ii) $k$를 $4$로 나눈 나머지가 $2$이면, $c\,\mathsf{u}_k$와 $\mathsf{u}_k$가 $\mathbb{Q}$ 위에서 동치인 것은 정확히 $p \equiv 3 \pmod 4$인 모든 소수 $p$에 대하여 $c$에서 $p$의 지수가 짝수일 때이다.
   - (iii) $k$가 $4$의 배수이면 $c\,\mathsf{u}_k$와 $\mathsf{u}_k$는 $\mathbb{Q}$ 위에서 동치이다.
4. (자연수) $c$가 자연수이면 $\mathbb{Q}$ 위에서 다음이 성립한다.
   - (i) $\mathsf{q}[c, c]$와 $\mathsf{q}[1, 1]$이 동치인 것은 정확히 $c$가 두 제곱수의 합일 때이다.
   - (ii) $\mathsf{q}[c, c, c]$와 $\mathsf{q}[1, 1, 1]$이 동치인 것은 정확히 $c$가 [[irrationality-of-square-root-of-nonsquare|제곱수]]일 때이다.
   - (iii) $\mathsf{q}[c, c, c, c]$와 $\mathsf{q}[1, 1, 1, 1]$은 동치이다.
:::

:::english
Let $k$ be a natural number and $c$ a nonzero rational number. In this entry we write $\mathsf{u}_k$ for the diagonal form $\mathsf{q}[1, \dots, 1]$ with $k$ coefficients $1$. Thus $\mathsf{u}_k(x) = x_1^2 + \cdots + x_k^2$, and $c\,\mathsf{u}_k$ is the diagonal form $\mathsf{q}[c, \dots, c]$ with $k$ coefficients $c$. Let $\mathsf{s}_K$ be the Hasse invariant and $(a, b)_K$ the Hilbert symbol. The following hold.

1. (Hasse invariant) Let $K$ be $\mathbb{R}$ or $\mathbb{Q}_p$ for some prime number $p$. If the remainder of $k$ on division by $4$ is $0$ or $1$, then $\mathsf{s}_K(c\,\mathsf{u}_k) = 1$. If it is $2$ or $3$, then $\mathsf{s}_K(c\,\mathsf{u}_k) = (c, -1)_K$.
2. (Negative numbers) If $c < 0$, then $c\,\mathsf{u}_k$ and $\mathsf{u}_k$ are not equivalent over $\mathbb{Q}$.
3. (Positive numbers) Let $c > 0$.
   - (i) If $k$ is odd, then $c\,\mathsf{u}_k$ and $\mathsf{u}_k$ are equivalent over $\mathbb{Q}$ exactly when $c$ is the square of a rational number.
   - (ii) If the remainder of $k$ on division by $4$ is $2$, then $c\,\mathsf{u}_k$ and $\mathsf{u}_k$ are equivalent over $\mathbb{Q}$ exactly when the exponent of $p$ in $c$ is even for every prime number $p \equiv 3 \pmod 4$.
   - (iii) If $k$ is a multiple of $4$, then $c\,\mathsf{u}_k$ and $\mathsf{u}_k$ are equivalent over $\mathbb{Q}$.
4. (Natural numbers) If $c$ is a natural number, the following hold over $\mathbb{Q}$.
   - (i) $\mathsf{q}[c, c]$ and $\mathsf{q}[1, 1]$ are equivalent exactly when $c$ is a sum of two squares.
   - (ii) $\mathsf{q}[c, c, c]$ and $\mathsf{q}[1, 1, 1]$ are equivalent exactly when $c$ is a perfect square.
   - (iii) $\mathsf{q}[c, c, c, c]$ and $\mathsf{q}[1, 1, 1, 1]$ are equivalent.
:::

## 직관

$c\,\mathsf{u}_k$가 $\mathsf{u}_k$와 동치라는 것은 $\mathbb{Q}^k$에 서로 내적이 $0$이고 길이의 제곱이 모두 $c$인 벡터 $k$개가 있다는 뜻입니다. $c = 5$이고 $k = 2$이면 $(2, 1)$과 $(-1, 2)$가 그런 벡터입니다. $c = 3$이고 $k = 2$이면 길이의 제곱이 $3$인 유리수 벡터부터 없습니다.

$c < 0$이면 이런 벡터는 하나도 없으므로 $c > 0$일 때만 물으면 됩니다. 벡터가 많아질수록 조건이 까다로워질 것 같지만 실제로는 $k$를 $4$로 나눈 나머지가 정합니다. $k$가 홀수이면 행렬식 $c^k$이 제곱이 되지 않아 막히는 일이 생깁니다. $k$가 짝수이면 행렬식은 늘 제곱이고, 남은 장애물은 하세 불변량입니다. 하세 불변량은 짝 $k(k-1)/2$개마다 $(c, c)_K = (c, -1)_K$를 하나씩 곱한 것이므로 짝의 개수가 짝수이면 $1$입니다. $k$가 $4$의 배수이면 행렬식도 하세 불변량도 막지 않습니다.

$k = 4$이면 아무 자연수 $c$나 됩니다. 예를 들어 길이의 제곱이 $7$이고 서로 내적이 $0$인 유리수 벡터 네 개가 $\mathbb{Q}^4$에 있습니다. 아래의 예시에서 이런 벡터를 적습니다.

## 증명

:::idea
앞 항목의 (4)의 (i)은 이차형식이 $\mathsf{u}_k$와 동치인지를 양의 관성지수, 행렬식, 홀수인 소수의 하세 불변량으로 판정한다. $c\,\mathsf{u}_k$의 세 값을 계산해 넣는다.
:::

:::hint
$k$개의 $c$에서 두 개를 고르는 방법은 $k(k-1)/2$가지입니다. 이 수는 언제 짝수인가요?
:::

:::hint
$p$가 홀수인 소수이고 $c$에서 $p$의 지수가 $m$이면 $(c, -1)_p$는 $m$과 $p$로 어떻게 적히나요?
:::

:::proof
“분류의 (4)”는 [[invariants-of-rational-quadratic-forms|유리수 위의 이차형식의 분류]]의 (4)의 (i)을 뜻한다. $c \ne 0$이므로 $c\,\mathsf{u}_k$는 비퇴화이고 그 대칭행렬의 행렬식은 $c^k$이다(이차형식의 대각화의 (1)).

**(1)의 증명.** 힐베르트 기호의 (6)에 의해 $(c, c)_K = (c, -1)_K$이다. $1 \le i < j \le k$인 순서쌍 $(i, j)$는 $k(k-1)/2$개이고, 이 짝마다 기호의 값이 $(c, -1)_K$이다. $(c, -1)_K = 1$이면 $\mathsf{s}_K(c\,\mathsf{u}_k) = 1$이다. $(c, -1)_K = -1$이면 이차형식의 하세 불변량의 (1)의 (ii)에 의해 $\mathsf{s}_K(c\,\mathsf{u}_k) = (-1)^{k(k-1)/2}$이다. $k$가 $4j$나 $4j + 1$이면 $k(k-1)/2$는 $2j(4j-1)$이나 $2j(4j+1)$이므로 짝수이고, $4j + 2$나 $4j + 3$이면 $(2j+1)(4j+1)$이나 $(4j+3)(2j+1)$이므로 홀수이다. 따라서 나머지가 $0$이나 $1$이면 값은 어느 경우에나 $1$이고, $2$나 $3$이면 값은 어느 경우에나 $(c, -1)_K$이다.

**(2)의 증명.** $\mathsf{u}_k$의 값은 모두 $0$ 이상인데 $c\,\mathsf{u}_k(e_1) = c < 0$이다. 이차형식의 동치의 (3)의 (ii)에 의해 둘은 동치가 아니다.

**(3)의 증명.** $c > 0$이므로 $c\,\mathsf{u}_k$를 $\mathbb{R}$로 옮긴 것의 [[real-quadratic-forms-up-to-equivalence|양의 관성지수]]는 $k$이다. 분류의 (4)에 의해 $c\,\mathsf{u}_k$와 $\mathsf{u}_k$가 동치인 것은 정확히 다음 두 조건이 성립할 때이다.

- (가) $c^k$이 유리수의 제곱이다.
- (나) 모든 홀수인 소수 $p$에서 $\mathsf{s}_p(c\,\mathsf{u}_k) = 1$이다.

(i) $k = 2j + 1$이라 하자. 동치이면 (가)에 의해 $c^k = t^2$인 유리수 $t$가 있고, $c = c^k/(c^j)^2 = (t/c^j)^2$은 유리수의 제곱이다. 거꾸로 $c = t^2$이면 $t \ne 0$이고, 이차형식의 대각화의 (4)의 (ii)에 의해 $c\,\mathsf{u}_k = \mathsf{q}[1 \cdot t^2, \dots, 1 \cdot t^2]$은 $\mathsf{u}_k$와 동치이다.

(ii) $k$는 짝수이므로 $c^k = (c^{k/2})^2$이고 (가)는 늘 성립한다. (1)에 의해 (나)는 모든 홀수인 소수 $p$에서 $(c, -1)_p = 1$이라는 것이다. $p$가 홀수인 소수이고 $m$이 $c$에서 $p$의 지수이면, $-1$에서 $p$의 지수는 $0$이므로 [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (3)의 (ii)에 의해 $(c, -1)_p = \lambda_p(-1)^m$이다. 같은 (3)의 (iii)에 의해 $\lambda_p(-1)$은 $p \equiv 1 \pmod 4$이면 $1$, $p \equiv 3 \pmod 4$이면 $-1$이다. 따라서 $(c, -1)_p = -1$인 것은 정확히 $p \equiv 3 \pmod 4$이고 $m$이 홀수일 때이다. (나)는 $p \equiv 3 \pmod 4$인 모든 소수 $p$의 지수가 짝수라는 것과 같다.

(iii) (ii)에서와 같이 (가)가 성립하고, (1)에 의해 (나)가 성립한다.

**(4)의 증명.** 자연수 $c$는 양수이고, 유리수 $c$에서 $p$의 지수는 자연수 $c$에서 $p$의 지수와 같다(유리수에서 소수의 지수의 (1)의 (ii)). (i)은 (3)의 (ii)를 $k = 2$에 쓴 것과 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 (2)에서 나온다. 두 조건은 $p \equiv 3 \pmod 4$인 모든 소수 $p$의 지수가 짝수라는 같은 조건이다. (ii)는 (3)의 (i)을 $k = 3$에 쓴 것이다. 유리수에서 소수의 지수의 (6)의 (i)과 (ii)에 의해, 자연수 $c$가 유리수의 제곱인 것과 제곱수인 것은 둘 다 모든 소수의 지수가 짝수라는 것과 같다. (iii)은 (3)의 (iii)을 $k = 4$에 쓴 것이다.
:::

## 예시와 반례

:::example[두 제곱수의 합으로 만드는 변수 바꾸기]
$c = a^2 + b^2$이고 $a$, $b$가 유리수이며 $c \ne 0$이면 행렬을 바로 적을 수 있습니다.
$$
\begin{aligned}
M &= \begin{pmatrix} a & -b \\ b & a \end{pmatrix}, \\
M^T M &= \begin{pmatrix} c & 0 \\ 0 & c \end{pmatrix}
\end{aligned}
$$
따라서 $\mathsf{q}[c, c]$는 $\mathsf{q}[1, 1]$과 동치입니다. $c = 13 = 3^2 + 2^2$이면 $(3x - 2y)^2 + (2x + 3y)^2 = 13x^2 + 13y^2$입니다.
:::

:::example[7 배 한 네 제곱의 합]
$7$은 두 제곱수의 합이 아니고 제곱수도 아니므로 $\mathsf{q}[7, 7]$과 $\mathsf{q}[7, 7, 7]$은 제곱의 합과 동치가 아닙니다. 그러나 $\mathsf{q}[7, 7, 7, 7]$은 $\mathsf{q}[1, 1, 1, 1]$과 동치입니다.
$$
M = \begin{pmatrix}
2 & -1 & -1 & -1 \\
1 & 2 & -1 & 1 \\
1 & 1 & 2 & -1 \\
1 & -1 & 1 & 2
\end{pmatrix}
$$
의 네 열은 둘씩 내적이 $0$이고 성분의 제곱의 합이 모두 $4 + 1 + 1 + 1 = 7$이므로 $M^T M = 7I_4$입니다.
:::

:::counterexample[행렬식이 제곱인데 동치가 아닌 [3, 3]]
$k = 2$, $c = 3$이면 행렬식 $9$는 제곱이고 두 이차형식 모두 양수만 나타냅니다. 그러나 $3 \equiv 3 \pmod 4$이고 $3$의 지수가 $1$이므로 $\mathsf{q}[3, 3]$은 $\mathsf{q}[1, 1]$과 동치가 아닙니다. 실제로 $\mathsf{q}[1, 1]$은 $3$을 나타내지 않습니다. 두 변수에서는 부호와 행렬식만으로 판정할 수 없습니다.
:::

:::counterexample[분수인 배율과 정수의 조건]
(4)의 (i)은 자연수에 관한 말입니다. $c = \frac{5}{4}$는 정수 두 개의 제곱의 합이 아니지만 $\mathsf{q}[c, c]$는 $\mathsf{q}[1, 1]$과 동치입니다. $\frac{5}{4}$에서 $p \equiv 3 \pmod 4$인 소수의 지수는 모두 $0$이므로 (3)의 (ii)의 조건이 성립합니다. $\frac{5}{4} = 1^2 + \left(\frac{1}{2}\right)^2$처럼 유리수 두 개의 제곱의 합이기도 합니다.
:::

## 확인 질문

:::check[배율이 둘일 때, $c$배 한 것과 $c'$배 한 것은 언제 동치입니까?]
$c, c' > 0$이라 합시다. $c\,\mathsf{u}_k$와 $c'\,\mathsf{u}_k$가 동치이면 둘에 $c$를 곱한 것도 동치입니다(이차형식의 동치의 (3)의 (iv)). $c^2\,\mathsf{u}_k$는 $\mathsf{u}_k$와 동치이므로, 이것은 $cc'\,\mathsf{u}_k$와 $\mathsf{u}_k$가 동치라는 말입니다. 거꾸로 이것이 성립하면 다시 $c$를 곱해 처음으로 돌아옵니다. 그래서 $cc'$에 (3)을 쓰면 됩니다. $k = 2$이면 $p \equiv 3 \pmod 4$인 모든 소수 $p$에서 $c$와 $c'$의 지수의 짝홀이 같다는 것입니다.
:::

:::check[$k = 6$이고 $c = 15$일 때 $c\,\mathsf{u}_k$는 $\mathsf{u}_k$와 동치입니까?]
아닙니다. $6$을 $4$로 나눈 나머지는 $2$이고 $15$에서 $3$의 지수는 $1$입니다. $k = 8$이면 동치입니다. 여덟 변수를 네 개씩 묶어 $k = 4$인 경우를 두 번 써도 됩니다.
:::
