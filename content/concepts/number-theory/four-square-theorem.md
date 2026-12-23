---
title: 라그랑주의 네 제곱수 정리
title_en: Lagrange's Four-Square Theorem
aliases: [네 제곱수의 합 정리, 네 제곱수의 합, 오일러의 네 제곱수 등식, Lagrange's four-square theorem, sums of four squares, Euler's four-square identity]
kind: theorem
field: number-theory
msc: ["11E25", "11D09"]
level: undergrad
summary: 0 이상인 정수는 모두 네 정수의 제곱의 합이다. 세 제곱수의 합이 아닌 수에서는 4 의 거듭제곱 하나를 빼면 세 제곱수의 합이 남는다. 네 제곱수의 합끼리 곱하면 다시 네 제곱수의 합이 되는 등식을 4 × 4 행렬로 적는다.
proof: full
requires: [prime-power-divisors, rational-numbers-field, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, three-square-theorem]
sources:
  - ref: clark-euclidean-adc-forms
    loc: "Introduction, 각주 1, p.2; 2.3절 Example 2.3, p.9; Example 2.8, p.10–11"
    checked: original
    note: "출처는 네 제곱수의 정리를 세 제곱수의 정리와 오일러의 네 제곱수 등식에서 쉽게 끌어낼 수 있다고만 적는다. 이 항목의 (1)과 (2)는 세 제곱수의 합 정리만 쓰고, 등식 (3)은 쓰지 않는다. 출처 2.3절의 Example 2.8(p.10–11)은 x₁² + x₂² + x₃² + x₄² 에도 오브리의 논법을 고친 Weil 의 증명이 통한다고 적는데, 확인 질문 '네 유리수의 제곱의 합인 정수는 네 정수의 제곱의 합입니까?'의 답과 같은 내용이다. Example 2.3(p.9)은 양의 정수를 모두 나타내는 양의 정부호 이차형식이면 유리수에서 나타내는 정수를 정수에서도 나타낸다고 하는데, 그 답이 쓰는 논법이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.3절 Representations, Corollary 6.16 의 c) (Theorem of Lagrange), p.80"
    checked: original
    note: "출처는 양의 정수로 진술하고, 공약수가 없는 네 정수로 쓸 수 있는 것은 정확히 8 로 나누어떨어지지 않을 때라는 것도 함께 진술한다. 증명은 격자의 동치류가 하나뿐인 종(genus)에 관한 정리를 쓴다."
  - ref: mathlib4-quadratic-forms
    loc: "euler_four_squares, Mathlib/NumberTheory/SumFourSquares.lean:26–29; Nat.sum_four_squares, 198–210"
    checked: original
    note: "(3)의 (ii)의 등식은 euler_four_squares 와 변수 이름까지 같고 항의 순서만 다르다. 출처는 단위원을 갖는 가환환에서 진술한다. 출처의 정리의 증명은 이 등식으로 소수의 경우로 줄인 다음 소수에서 따로 증명하는 것이어서 이 항목의 증명과 다르다."
  - ref: moreno-three-squares
    loc: "1. Introduction, p.1"
    checked: original
    note: "라그랑주의 정리의 연도 1772 의 근거이다. 출처는 모든 자연수가 세 개 이하의 삼각수의 합이라는 가우스의 정리에서 라그랑주의 정리가 나온다고 적는다."
  - ref: krishnaswami-sachdev-quaternions
    loc: "1절 Introduction, 식 (8)과 그 앞뒤의 문단, p.4"
    checked: original
    note: "(3)의 (ii)의 등식을 두 사원수의 곱의 노름이 노름의 곱이라는 식으로 적는다. 오일러가 1749년에 이 등식을 찾았다는 것도 거기에 있다."
  - ref: eastwood-moore-four-squares
    loc: "1. Introduction, p.2"
    checked: original
    note: "(1)의 진술이다. 출처는 라그랑주가 증명한 해를 1770년으로 적는다. 출처의 증명은 홀수인 경우로 줄인 다음 네 제곱수로 쓰는 방법의 수를 세는 야코비의 공식을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
정수 $n$이 **네 제곱수의 합**(sum of four squares)인 것은 정확히 $n = a^2 + b^2 + c^2 + d^2$인 정수 $a$, $b$, $c$, $d$가 있을 때이다. $0 = 0^2$도 제곱수로 친다. "세 제곱수의 합"은 [[three-square-theorem|세 제곱수의 합 정리]]의 것이고, $4^k$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 거듭제곱이다.

1. (**라그랑주의 네 제곱수 정리**) $0$ 이상인 모든 정수는 네 제곱수의 합이다.
2. (넷째 제곱수) $n$이 $0$ 이상인 정수라 하자. $n$은 세 제곱수의 합이거나, $n = 4^k(8m + 7)$인 $0$ 이상의 정수 $k$, $m$이 있다. 뒤의 경우에 $n - 4^k$은 세 제곱수의 합이고, 따라서
   $$
   n = a^2 + b^2 + c^2 + (2^k)^2
   $$
   인 정수 $a$, $b$, $c$가 있다.
3. (**오일러의 네 제곱수 등식**, Euler's four-square identity) $a$, $b$, $c$, $d$가 [[rational-numbers-field|유리수]]이고 $s = a^2 + b^2 + c^2 + d^2$이라 하자. $M_{4 \times 4}(\mathbb{Q})$와 단위행렬 $I_4$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 곱과 전치는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이다.
   - (i) $M_{4 \times 4}(\mathbb{Q})$의 원소
     $$
     E = \begin{pmatrix}
     a & -b & -c & -d \\
     b & a & -d & c \\
     c & d & a & -b \\
     d & -c & b & a
     \end{pmatrix}
     $$
     에 대하여 $E^T E = E E^T = sI_4$이다. $s \ne 0$이면 $E$는 [[invertible-matrix-over-a-field|가역행렬]]이고 $E^{-1} = s^{-1}E^T$이다.
   - (ii) 모든 유리수 $x$, $y$, $z$, $w$에 대하여
     $$
     \begin{aligned}
     &s\,(x^2 + y^2 + z^2 + w^2) \\
     &= (ax - by - cz - dw)^2 \\
     &\quad + (bx + ay - dz + cw)^2 \\
     &\quad + (cx + dy + az - bw)^2 \\
     &\quad + (dx - cy + bz + aw)^2
     \end{aligned}
     $$
     이다. 따라서 네 제곱수의 합인 두 정수의 곱은 네 제곱수의 합이다.
:::

:::english
An integer $n$ is a **sum of four squares** if and only if there are integers $a$, $b$, $c$, $d$ with $n = a^2 + b^2 + c^2 + d^2$. Here $0 = 0^2$ counts as a square. "Sum of three squares" is that of the entry on the three-square theorem, and $4^k$ is the power of the entry on prime powers and their divisors.

1. (**Lagrange's four-square theorem**) Every nonnegative integer is a sum of four squares.
2. (The fourth square) Let $n$ be a nonnegative integer. Either $n$ is a sum of three squares, or there are nonnegative integers $k$, $m$ with $n = 4^k(8m + 7)$. In the latter case $n - 4^k$ is a sum of three squares, and hence there are integers $a$, $b$, $c$ with
   $$
   n = a^2 + b^2 + c^2 + (2^k)^2.
   $$
3. (**Euler's four-square identity**) Let $a$, $b$, $c$, $d$ be rational numbers and let $s = a^2 + b^2 + c^2 + d^2$. The set $M_{4 \times 4}(\mathbb{Q})$ and the identity matrix $I_4$ are those of the entry on matrices over a ring, and products and transposes are those of the entry on matrix products over a ring.
   - (i) For the element
     $$
     E = \begin{pmatrix}
     a & -b & -c & -d \\
     b & a & -d & c \\
     c & d & a & -b \\
     d & -c & b & a
     \end{pmatrix}
     $$
     of $M_{4 \times 4}(\mathbb{Q})$ we have $E^T E = E E^T = sI_4$. If $s \ne 0$, then $E$ is invertible and $E^{-1} = s^{-1}E^T$.
   - (ii) For all rational numbers $x$, $y$, $z$, $w$,
     $$
     \begin{aligned}
     &s\,(x^2 + y^2 + z^2 + w^2) \\
     &= (ax - by - cz - dw)^2 \\
     &\quad + (bx + ay - dz + cw)^2 \\
     &\quad + (cx + dy + az - bw)^2 \\
     &\quad + (dx - cy + bz + aw)^2.
     \end{aligned}
     $$
     Hence the product of two integers that are sums of four squares is a sum of four squares.
:::

## 직관

세 제곱수로는 $7$, $15$, $23$, $28$ 같은 수가 빠집니다. 넷째 제곱수는 이 빈자리를 모두 메웁니다. $7$에서 $1^2$을 빼면 $6 = 2^2 + 1^2 + 1^2$이 남습니다. $28 = 4 \cdot 7$에서는 $1$ 대신 $2^2 = 4$를 빼서 $24 = 4 \cdot 6 = 4^2 + 2^2 + 2^2$을 얻습니다. 빼는 수를 $4^k$으로 맞추면 언제나 $4^k(8m + 6)$이 남고, 이 수는 $2$로 나누어지는 횟수가 홀수라서 막히는 꼴이 될 수 없습니다.

이 정리는 네 제곱수가 있다는 것만 말합니다. 쓰는 방법이 몇 가지인지는 다른 물음이고, 모듈러 형식 입문 강의가 다룹니다.

(3)은 (1)의 증명에 쓰이지 않습니다. 두 제곱수의 합을 곱하는 등식 $(a^2 + b^2)(c^2 + d^2) = (ac - bd)^2 + (ad + bc)^2$과 닮은 식입니다. 열이 서로 직교하고 길이의 제곱이 모두 $s$인 행렬 $E$를 곱하면 벡터의 길이의 제곱이 $s$배가 된다고 읽으면 됩니다. 이 등식을 쓰면 (1)을 소수에서만 증명해도 됩니다. $0$과 $1$은 바로 보이고, $2$ 이상인 정수는 소수의 곱이기 때문입니다. 이 항목은 그 길을 가지 않습니다.

## 증명

:::idea
세 제곱수의 합이 아닌 수는 $4^k(8m + 7)$ 꼴이다. 여기서 $4^k = (2^k)^2$을 빼면 세 제곱수의 합 정리를 쓸 수 있는 수가 남는다. (3)은 행렬의 곱을 성분마다 계산한다.
:::

:::hint
$7$, $15$, $23$에서 $1$을 빼면 어떤 수가 됩니까? $28$에서는 $1$과 $4$ 가운데 무엇을 빼는 것이 좋습니까?
:::

:::proof
**(2)의 증명.** [[three-square-theorem|세 제곱수의 합 정리]]의 (1)에 의해, $n$이 세 제곱수의 합이 아니면 $n = 4^k(8m + 7)$인 $0$ 이상의 정수 $k$, $m$이 있다. 이제 $n = 4^k(8m + 7)$이라 하자.
$$
n - 4^k = 4^k(8m + 6)
$$
이다. $8m + 6$은 $4$로 나누어떨어지지 않고 $8$로 나눈 나머지가 $6$이므로 세 제곱수의 합 정리의 (2)의 (i)에 의해 $8m + 6 = x^2 + y^2 + z^2$인 정수 $x$, $y$, $z$가 있다. $4^k = (2^k)^2$이므로 $a = 2^k x$, $b = 2^k y$, $c = 2^k z$로 두면 $n - 4^k = a^2 + b^2 + c^2$이고 $n = a^2 + b^2 + c^2 + (2^k)^2$이다.

**(1)의 증명.** $n$이 $0$ 이상인 정수라 하자. $n = a^2 + b^2 + c^2$인 정수가 있으면 $n = a^2 + b^2 + c^2 + 0^2$이다. 그런 정수가 없으면 (2)의 뒤의 경우이므로 $n$은 네 제곱수의 합이다.

**(3)의 증명.** (i) $E^T E$의 $(j, k)$ 성분은 $E$의 $j$번째 열과 $k$번째 열을 자리마다 곱해 더한 것이다. $j = k$이면 $a$, $b$, $c$, $d$의 제곱을 어떤 순서로 더한 것이므로 $s$이다. $j < k$인 여섯 경우는
$$
\begin{aligned}
(1, 2) &: -ab + ba + cd - dc = 0, \\
(1, 3) &: -ac - bd + ca + db = 0, \\
(1, 4) &: -ad + bc - cb + da = 0, \\
(2, 3) &: bc - ad + da - cb = 0, \\
(2, 4) &: bd + ac - db - ca = 0, \\
(3, 4) &: cd - dc - ab + ba = 0
\end{aligned}
$$
이다. $(k, j)$ 성분은 $(j, k)$ 성분과 같으므로 $E^T E = sI_4$이다. $E^T$은 $E$에서 $b$, $c$, $d$를 $-b$, $-c$, $-d$로 바꾼 행렬이고, 이렇게 바꾸어도 $s$는 그대로이다. 그러므로 방금 증명한 등식을 $a$, $-b$, $-c$, $-d$에 쓰면 $E E^T = sI_4$이다. $s \ne 0$이면 $s^{-1}E^T$은 $E$의 왼쪽 역이면서 오른쪽 역이므로 $E$는 가역이고 $E^{-1} = s^{-1}E^T$이다.

(ii) $v \in \mathbb{Q}^4$의 네 성분의 제곱의 합을 $h(v)$로 쓰자. $v$를 $4 \times 1$ 행렬로 보면 $h(v)$는 $v^T v$의 하나뿐인 성분이다. $u = (x, y, z, w)$이면 환 위의 행렬의 곱과 전치의 (3)과 (5)의 (iii)에 의해
$$
\begin{aligned}
(Eu)^T(Eu) &= u^T(E^T E)u \\
&= s\,u^T u
\end{aligned}
$$
이므로 $h(Eu) = s\,h(u)$이다. $Eu$의 네 성분은 차례로 등식의 오른쪽에서 제곱한 네 식이다. $a$, $b$, $c$, $d$, $x$, $y$, $z$, $w$가 정수이면 네 식의 값도 정수이므로 마지막 문장이 성립한다.
:::

## 예시와 반례

:::example[넷째 제곱수를 고르기]
$23 = 8 \cdot 2 + 7$이므로 $k = 0$입니다. $23 - 1 = 22 = 3^2 + 3^2 + 2^2$이므로 $23 = 3^2 + 3^2 + 2^2 + 1^2$입니다. $60 = 4 \cdot 15$이므로 $k = 1$입니다. $60 - 4 = 56 = 6^2 + 4^2 + 2^2$이므로 $60 = 6^2 + 4^2 + 2^2 + 2^2$입니다.
:::

:::example[3 과 5 를 곱하기]
$3 = 1^2 + 1^2 + 1^2 + 0^2$이고 $5 = 2^2 + 1^2 + 0^2 + 0^2$입니다. (3)의 (ii)에 $(a, b, c, d) = (1, 1, 1, 0)$과 $(x, y, z, w) = (2, 1, 0, 0)$을 넣으면 네 식의 값은 $1$, $3$, $2$, $-1$이고
$$
15 = 1^2 + 3^2 + 2^2 + (-1)^2
$$
입니다. $3$과 $5$는 세 제곱수의 합이지만 $15$는 아니므로, 넷째 자리가 꼭 필요합니다.
:::

:::counterexample[0 을 빼고 양의 정수 네 개로]
$0^2$을 허락하지 않으면 (1)은 $8$에서 거짓입니다. $8$보다 작은 양의 제곱수는 $1$과 $4$뿐입니다. 넷 가운데 $4$가 하나이면 합은 $4 + 3 = 7$이고 둘이면 $8 + 2 = 10$이므로 $8$은 나오지 않습니다.
:::

:::counterexample[언제나 1 을 빼기]
(2)에서 $4^k$ 대신 늘 $1$을 빼면 안 되는 수가 있습니다. $n = 112 = 4^2 \cdot 7$에서 $1$을 빼면 $111 = 8 \cdot 13 + 7$이 남고, 이 수도 세 제곱수의 합이 아닙니다. $4^2 = 16$을 빼면 $96 = 8^2 + 4^2 + 4^2$이 남습니다.
:::

## 역사와 맥락

라그랑주가 1772년에 증명한 정리입니다(Moreno, p.1). 이 항목처럼 세 제곱수의 합 정리에서 끌어내면 증명은 짧지만, 뒤에 하세–민코프스키 정리가 놓여 있습니다.

## 확인 질문

:::check[네 유리수의 제곱의 합인 정수는 네 정수의 제곱의 합입니까?]
그렇습니다. 유리수의 제곱은 $0$ 이상이므로 그런 정수는 $0$ 이상이고, (1)에 의해 네 제곱수의 합입니다. 다벤포트–캐슬스 보조정리의 가정은 네 변수에서 깨지지만, 결론은 이렇게 다른 길로 얻습니다.
:::

:::check[$n = 4^k(8m + 7)$일 때 $n - 4^k$ 대신 $n - 4^{k+1}$도 세 제곱수의 합입니까?]
그렇습니다. $n - 4^{k+1} = 4^k(8m + 3)$입니다. $8m + 3$을 $8$로 나눈 나머지는 $3$이므로 세 제곱수의 합이고, $4^k = (2^k)^2$을 곱해도 그렇습니다. 예를 들어 $7 - 4 = 3 = 1^2 + 1^2 + 1^2$이고, $7 - 1 = 6$으로 얻은 것과 같은 표현 $7 = 2^2 + 1^2 + 1^2 + 1^2$이 됩니다.
:::
