---
title: "야코비의 두 제곱수 정리"
title_en: "Jacobi's Two-Square Theorem"
aliases: ["두 제곱수의 합으로 쓰는 방법의 수", "Jacobi two-square theorem", "number of representations as a sum of two squares"]
kind: theorem
field: number-theory
msc: ["11E25", "11A25"]
level: undergrad
summary: "자연수를 두 정수의 제곱의 합으로 쓰는 방법의 수는, 4 로 나눈 나머지가 1 인 양의 약수의 개수에서 나머지가 3 인 것의 개수를 뺀 수의 네 배이다."
requires: [injective-surjective-bijective, finite-set, number-of-elements-is-unique, divisibility, prime-number, even-and-odd, prime-power-divisors, congruence-modulo-n, ring, formal-power-series, invertible-formal-power-series, coefficientwise-limit, summable-family-of-power-series, rescaling-substitution-of-power-series, gauss-square-and-triangular-identities, two-squares-lambert-identity, theta-function-on-upper-half-plane, sum-of-two-squares-for-primes, sum-of-two-squares-theorem]
proof: full
sources:
  - ref: defranco-two-squares
    loc: "1 Introduction, (1)과 (2), p. 1; p. 2"
    checked: original
    note: "(2)의 진술은 출처의 식 (1)이다. 출처는 이것이 급수의 등식 (2)와 같은 말이라고 적는다. 이 항목의 증명도 급수의 등식의 계수를 견주는 것이다."
  - ref: afp-partitions-and-q-series
    loc: "sum_of_two_squares_eq, Sum_Of_Squares_Count/Sum_Of_Squares_Count.thy:1421 (소절 Jacobi's two-square Theorem, 1265행부터); card_gauss_ints_with_norm'_prime_power, 978행; count_sos_2_double, 1477행; count_sos_2_eq_0_iff, 1485행"
    checked: original
    note: "출처는 같은 정리를 가우스 정수의 환에서 증명한다. 이 항목은 멱급수로 한다. 따름으로 r₂(2n) = r₂(n)((4)의 둘째 식)과, r₂(n) = 0 인 것은 4로 나눈 나머지가 3인 소수 가운데 n 에서의 지수가 홀수인 것이 있을 때라는 판정('$n = 9$에서 판정과 견주기'가 쓰는 판정)을 적는다. 978행의 정리는 노름이 소수의 거듭제곱인 가우스 정수를 네 가역원을 곱한 것끼리 묶어 센 수이고, 네 배 하면 두 확인 질문의 r₂(pᵏ) 이다."
  - ref: cohen-introduction-modular-forms
    loc: "6.5절 Modular Forms with Characters, p. 50"
    checked: original
    note: "출처는 무게 1 의 모듈러 형식의 공간이 1차원이라는 것에서 같은 식을 얻는다. 약수마다 4 로 나눈 나머지가 1 이면 1, 3 이면 −1 을 주어 더한 수의 네 배로 적는다. 이 식을 본질적으로 페르마가 발견했다고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$이 $0$ 이상인 정수일 때 $r_2(n)$은 $a^2 + b^2 = n$인 정수의 순서쌍 $(a, b)$의 개수이다. 이것은 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]가 정한 $r_s(n)$의 $s = 2$인 경우이고, 순서나 부호가 다른 쌍은 다른 것으로 센다. 자연수 $n$에 대하여 $d_1(n)$은 $n$의 양의 [[divisibility|약수]] 가운데 $4$로 나눈 나머지가 $1$인 것의 개수이고, $d_3(n)$은 나머지가 $3$인 것의 개수이다. "두 제곱수의 합"은 [[sum-of-two-squares-for-primes|페르마의 두 제곱수 정리]]의 것이다.

1. (생성함수) 부정원이 $q$인 $\mathbb{Z}$ 위의 [[formal-power-series|형식적 멱급수환]]에서 다음이 성립한다.
   $$
   \Bigl( \sum_{n \in \mathbb{Z}} q^{n^2} \Bigr)^2 = \sum_{n \ge 0} r_2(n)\,q^n
   $$
2. (방법의 수) 모든 자연수 $n$에서 다음이 성립한다.
   $$
   r_2(n) = 4\bigl(d_1(n) - d_3(n)\bigr)
   $$
3. (홀수인 소수) $p$가 [[prime-number|소수]]이고 $p \equiv 1 \pmod 4$이면 $r_2(p) = 8$이다. $p$가 소수이고 $p \equiv 3 \pmod 4$이면 $r_2(p) = 0$이다.
4. (따름) $n$이 자연수라 하자.
   - (i) $d_1(n) \ge d_3(n)$이다. $n$이 두 제곱수의 합인 것은 정확히 $d_1(n) > d_3(n)$일 때이다.
   - (ii) $r_2(2n) = r_2(n)$이다.
   - (iii) $n \equiv 3 \pmod 4$이면 $r_2(n) = 0$이고 $d_1(n) = d_3(n)$이다.
:::

:::english
For an integer $n \ge 0$, $r_2(n)$ is the number of ordered pairs $(a, b)$ of integers with $a^2 + b^2 = n$. This is the case $s = 2$ of the number $r_s(n)$ defined in the entry on the theta function on the upper half-plane; pairs differing in order or in signs are counted as different. For a natural number $n$, $d_1(n)$ is the number of positive divisors of $n$ that leave remainder $1$ on division by $4$, and $d_3(n)$ is the number of those that leave remainder $3$. "Sum of two squares" is as in the entry on Fermat's two-square theorem.

1. (Generating function) In the ring of formal power series over $\mathbb{Z}$ in the indeterminate $q$ the following holds.
   $$
   \Bigl( \sum_{n \in \mathbb{Z}} q^{n^2} \Bigr)^2 = \sum_{n \ge 0} r_2(n)\,q^n
   $$
2. (Number of representations) For every natural number $n$ the following holds.
   $$
   r_2(n) = 4\bigl(d_1(n) - d_3(n)\bigr)
   $$
3. (Odd primes) If $p$ is a prime with $p \equiv 1 \pmod 4$, then $r_2(p) = 8$. If $p$ is a prime with $p \equiv 3 \pmod 4$, then $r_2(p) = 0$.
4. (Consequences) Let $n$ be a natural number.
   - (i) $d_1(n) \ge d_3(n)$, and $n$ is a sum of two squares exactly when $d_1(n) > d_3(n)$.
   - (ii) $r_2(2n) = r_2(n)$.
   - (iii) If $n \equiv 3 \pmod 4$, then $r_2(n) = 0$ and $d_1(n) = d_3(n)$.
:::

## 직관

두 제곱수의 합 정리는 어떤 수가 두 제곱수의 합인지를 판정합니다. 이 정리는 방법이 몇 가지인지까지 셉니다. 답에 나오는 것은 약수뿐입니다. $4$로 나눈 나머지가 $1$인 약수는 방법을 늘리고 나머지가 $3$인 약수는 줄이며, 짝수인 약수는 아무 영향도 주지 않습니다.

앞에 붙은 $4$는 좌표평면에서 보면 자연스럽습니다. $a^2 + b^2 = n$인 점 $(a, b)$를 원점을 중심으로 직각만큼 돌리면 $(-b, a)$이고, 이것도 같은 원 위의 점입니다. $n \ge 1$이면 네 번 돌려 얻는 네 점이 서로 다르므로 방법의 수는 $4$의 배수입니다. 이 설명은 증명에는 쓰지 않습니다.

증명은 앞 항목의 급수의 등식에서 $n$차 계수를 읽는 것입니다. $\frac{q^m}{1 - q^m}$은 $m$의 배수 자리마다 계수가 $1$이므로, 이런 급수를 더하면 $n$차 계수에 $n$의 약수가 하나씩 세어집니다.

## 증명

:::idea
제곱을 펼친 급수의 $n$차 계수는 쌍의 개수이다. 앞 항목의 오른쪽에서 $\frac{q^m}{1 - q^m} = \sum_{j \ge 1} q^{mj}$로 펼치면 $n$차 계수는 $mj = n$인 $m$의 개수, 곧 약수의 개수이다.
:::

:::hint
$(a, b)$에 걸친 $q^{a^2 + b^2}$의 합에서 $q^n$이 몇 번 나오는가?
:::

:::hint
(4)의 (iii)에서는 정수의 제곱을 $4$로 나눈 나머지가 $0$이거나 $1$이라는 것을 쓴다.
:::

:::proof
**1의 증명.** $n$에서의 값이 $q^{n^2}$인 족은 합산 가능하다([[gauss-square-and-triangular-identities|가우스의 제곱수와 삼각수 등식]]의 (4)가 다룬 족이다). [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (5)의 (iii)에 의해 제곱은 $(a, b) \in \mathbb{Z} \times \mathbb{Z}$에 걸친 $q^{a^2 + b^2}$의 합이다. $n \ge 0$인 정수에 대하여 $a^2 + b^2 = n$인 쌍은 유한 개이므로([[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (5). 쌍 $(a, b)$와 길이가 $2$인 열은 하나씩 짝이 맞는다) 같은 항목의 (2)의 (ii)에 의해 $n$차 계수는 $r_2(n)$이다.

**2의 증명.** $m$이 자연수이면 [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (2)의 (iv)에서 $c = 1$로 두어 $(1 - q^m)^{-1} = \sum_{j \ge 0} q^{mj}$이고, 따라서
$$
\frac{q^m}{1 - q^m} = \sum_{j \ge 1} q^{mj}
$$
이다. $i = 1, 3$이라 하고 $I$를 $4$로 나눈 나머지가 $i$인 자연수 전체의 집합이라 하자. $(m, j) \in I \times \mathbb{N}$에 무게 $mj$를 주면 $n \ge 0$인 정수마다 $mj = n$인 쌍은 유한 개이다($m \le n$이고 $j \le n$이다). 그러므로 $q^{mj}$의 족은 합산 가능하고, 합산 가능한 족의 (4)에 의해
$$
\sum_{m \in I} \frac{q^m}{1 - q^m} = \sum_{(m, j) \in I \times \mathbb{N}} q^{mj}
$$
이다. (2)의 (ii)에 의해 $n \ge 1$일 때 이 합의 $n$차 계수는 $mj = n$인 쌍 $(m, j) \in I \times \mathbb{N}$의 개수이다. $n$과 $m$이 $j$를 정하므로 이것은 $m \mid n$인 $m \in I$의 개수, 곧 $d_i(n)$이다.

$4n - 3$과 $4n - 1$($n \ge 1$)은 $4$로 나눈 나머지가 $1$인 자연수와 $3$인 자연수를 한 번씩 지난다. 그러므로 [[two-squares-lambert-identity|제곱수의 급수의 제곱]]의 (1)을 $R = \mathbb{Z}$에서 쓰고 양쪽의 $n$차 계수를 견주면, $n \ge 1$일 때 (1)에 의해 왼쪽은 $r_2(n)$이고 오른쪽은 $4(d_1(n) - d_3(n))$이다.

**3의 증명.** 소수 $p$의 양의 약수는 $1$과 $p$이다. $p \equiv 1 \pmod 4$이면 $d_1(p) = 2$, $d_3(p) = 0$이고, $p \equiv 3 \pmod 4$이면 $d_1(p) = d_3(p) = 1$이다. (2)에 넣으면 된다.

**4의 증명.** (i) $r_2(n) \ge 0$이므로 (2)에서 $d_1(n) \ge d_3(n)$이다. $n$이 두 제곱수의 합인 것은 정확히 $r_2(n) \ne 0$일 때이고, (2)에 의해 이것은 정확히 $d_1(n) > d_3(n)$일 때이다.

(ii) $2n$의 홀수인 양의 약수 $m$은 $n$의 약수이다. $2n = mk$에서 $m$이 홀수이므로 $k$가 짝수이고, $k = 2l$이면 $n = ml$이기 때문이다. 거꾸로 $n$의 약수는 $2n$의 약수이다. $4$로 나눈 나머지가 $1$이거나 $3$인 수는 홀수이므로 $d_1(2n) = d_1(n)$이고 $d_3(2n) = d_3(n)$이다. (2)를 쓰면 된다.

(iii) 정수 $a$가 짝수이면 $a^2 \equiv 0 \pmod 4$이고, $a = 2k + 1$이면 $a^2 = 4(k^2 + k) + 1 \equiv 1 \pmod 4$이다([[even-and-odd|짝수와 홀수]]). 그러므로 $a^2 + b^2$은 법 $4$로 $0$, $1$, $2$ 가운데 하나와 합동이고 $3$과는 합동이 아니다. 따라서 $r_2(n) = 0$이고, (2)에서 $d_1(n) = d_3(n)$이다.
:::

## 예시와 반례

:::example[$n = 1$, $5$, $25$]
$n = 1$의 약수는 $1$뿐이므로 $r_2(1) = 4$이고, 쌍은 $(\pm 1, 0)$, $(0, \pm 1)$입니다. $n = 5$의 약수는 $1$, $5$이고 모두 $4$로 나눈 나머지가 $1$이므로 $r_2(5) = 8$입니다. 쌍은 $(\pm 1, \pm 2)$와 $(\pm 2, \pm 1)$입니다. $n = 25$의 약수는 $1$, $5$, $25$이므로 $r_2(25) = 12$입니다. $(\pm 5, 0)$, $(0, \pm 5)$의 넷과 $(\pm 3, \pm 4)$, $(\pm 4, \pm 3)$의 여덟입니다.
:::

:::example[$n = 9$에서 판정과 견주기]
$9$의 약수는 $1$, $3$, $9$이므로 $d_1(9) = 2$, $d_3(9) = 1$이고 $r_2(9) = 4$입니다. [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 (2)는 $9$에서 $3$의 지수가 $2$로 짝수이므로 $9$가 두 제곱수의 합이라고 말합니다. $9 = 3^2 + 0^2$이고, 방법은 $(\pm 3, 0)$, $(0, \pm 3)$의 넷뿐입니다.
:::

:::counterexample[$n = 0$에는 (2)를 쓸 수 없다]
$0^2 + 0^2 = 0$뿐이므로 $r_2(0) = 1$이고, 이것은 $4$의 배수가 아닙니다. 모든 자연수가 $0$의 약수이므로 $d_1(0)$과 $d_3(0)$은 정할 수도 없습니다. 급수의 등식에서는 상수항 $1$이 따로 나와 있어 이 경우를 맡습니다.
:::

:::counterexample[$d_3(n) = 0$이 아니어도 두 제곱수의 합일 수 있다]
$n = 45$의 약수는 $1, 3, 5, 9, 15, 45$이고 $3$과 $15$는 $4$로 나눈 나머지가 $3$입니다. $d_1(45) = 4$, $d_3(45) = 2$이므로 $r_2(45) = 8$입니다. 실제로 $45 = 3^2 + 6^2$입니다. 판정하는 것은 $d_3(n)$이 $0$인지가 아니라 $d_1(n)$과 $d_3(n)$이 다른지입니다.
:::

## 역사와 맥락

드프랑코의 글은 이 정리를 두 제곱수의 합에 대한 야코비의 등식이라 부르고, 1829년에 나온 야코비의 책을 근거로 듭니다. 같은 글은 이 정리가 앞 항목의 (1)과 같은 말이라고 적습니다. 네 제곱수의 합으로 쓰는 방법의 수는 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 $r_4(n)$이고, 모듈러 형식 입문 강의에서 다룹니다.

## 확인 질문

:::check[$p$가 $4$로 나눈 나머지가 $1$인 소수이고 $k \ge 0$일 때 $r_2(p^k)$은 얼마인가?]
[[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $p^k$의 양의 약수는 $1, p, \dots, p^k$의 $k + 1$개이고 모두 $4$로 나눈 나머지가 $1$입니다. 따라서 $r_2(p^k) = 4(k + 1)$입니다. $k = 0$이면 $r_2(1) = 4$입니다.
:::

:::check[$p$가 $4$로 나눈 나머지가 $3$인 소수이면 $r_2(p^k)$은 $k$에 따라 어떻게 되는가?]
$p^j$을 $4$로 나눈 나머지는 $j$가 짝수이면 $1$, 홀수이면 $3$입니다. $k$가 홀수이면 두 종류가 같은 개수여서 $r_2(p^k) = 0$이고, $k$가 짝수이면 나머지가 $1$인 것이 하나 많아 $r_2(p^k) = 4$입니다. 뒤의 네 쌍은 $(\pm p^{k/2}, 0)$과 $(0, \pm p^{k/2})$입니다.
:::
