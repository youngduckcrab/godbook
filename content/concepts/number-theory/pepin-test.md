---
title: 페팽 판정
title_en: Pépin's Test
aliases: [페팽 판정법, 페팽의 판정, 페르마 수의 소수 판정, Pepin test, Pépin primality test]
kind: theorem
field: number-theory
msc: ["11Y11", "11A51"]
level: undergrad
summary: k ≥ 1일 때 N = 2^(2ᵏ) + 1이라 하고 N − 1 = 2m이라 하면, N이 소수인 것은 3ᵐ ≡ −1 (mod N)일 때이다. 밑 3을 쓸 수 있는 까닭은 이런 N에서 야코비 기호 (3/N)이 언제나 −1이기 때문이다. 3에서 시작해 2ᵏ − 1번 제곱하는 계산으로 65537이 소수라는 것을 확인하고, 2³² + 1은 합성수임을 본다.
requires: [divisibility, division-theorem, prime-number, greatest-common-divisor, congruence-modulo-n, congruence-arithmetic, laws-of-exponents-for-integers, prime-power-divisors, coprime-to-modulus, legendre-symbol-of-three-and-five, jacobi-symbol, jacobi-reciprocity, fermat-prime, proth-theorem]
proof: full
sources:
  - ref: thery-primality-tests-and-prime-certificate
    loc: "6 Pocklington certificate, Definition 6.1 과 Theorem 6.3 (Pepin Test), pp.9–10"
    checked: original
    note: "출처 Theorem 6.3 은 3^{(F_p −1)/2} ≡ −1 이면 F_p 가 소수라는 한 방향을 크기 조건이 붙은 포클링턴 판정(Theorem 6.2)으로 얻는다. 이 사이트는 프로스 정리를 거쳐 같은 길을 가고, 야코비 기호로 반대 방향도 증명한다. 출처의 Definition 6.1 은 페르마 수를 '2^{2^p} − 1' 로 찍었는데, Theorem 6.3 의 증명에서 F1 = 2^{2^p} 를 쓰고, 이 사이트는 2^{2^k} + 1 로 적는다. 가정 p > 1 대신 이 사이트는 k ≥ 1 로 둔다."
  - ref: mathlib4-primality
    loc: "Mathlib/NumberTheory/Fermat.lean, pepin_primality Fermat.lean:137–148, pepin_primality' Fermat.lean:150–156"
    checked: original
    note: "출처는 3^(2^(2^n − 1)) = −1 이면 2^(2^n) + 1 이 소수라는 한 방향을 루카스의 소수 판정(lucas_primality)에서 얻는다. 지수를 2^(2^n − 1) 로 적는 것이 이 항목의 m 과 같다."
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "1.9.6 Fermat numbers, Definition 1.17, Theorem 1.24, Example 1.9.5, p.31"
    checked: original
    note: "출처는 2^{2^k} + 1 을 k ≥ 0 에서 페르마 수라 부르고 k = 0, …, 5 의 값을 적으며, k = 0, …, 4 의 값은 소수이고 F_5 = 4294967297 = 641·6700417 은 합성수라고 한다. (4)가 적는 값들과 등식이다."
  - ref: judson-abstract-algebra
    loc: "2.2 The Division Algorithm, Historical Note, p.23"
    checked: original
    note: "페르마가 2^{2^n} + 1 이 모든 n 에서 소수라고 추측했고 오일러가 2^{2^5} + 1 = 4,294,967,297 이 합성수임을 보였다는 역사의 근거이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 자연수이고
$$N = 2^{2^k} + 1, \qquad m = 2^{2^k - 1}$$
이라 하자. $k \ge 1$이므로 $2^k - 1 \ge 1$이고, $m$은 자연수이며 $N - 1 = 2m$이다. $N$은 $5$ 이상인 홀수이다. 야코비 기호 $\left(\frac{a}{N}\right)$은 [[jacobi-symbol|야코비 기호]]의 것이다.

1. ($3$과 $5$의 기호) $N \equiv 1 \pmod 4$이고 $N \equiv 2 \pmod 3$이며 $\left(\frac{3}{N}\right) = -1$이다. $k \ge 2$이면 $N \equiv 2 \pmod 5$이고 $\left(\frac{5}{N}\right) = -1$이다.
2. (페팽 판정) $N$이 소수인 것은 정확히 $3^m \equiv -1 \pmod N$일 때이다. $k \ge 2$이면, $N$이 소수인 것은 정확히 $5^m \equiv -1 \pmod N$일 때이기도 하다.
3. (제곱의 되풀이로 계산하기) 정수 $t_0, t_1, \dots, t_{2^k - 1}$이 $t_0 = 3$이고, $0 \le j < 2^k - 1$인 모든 정수 $j$에서 $t_{j+1} \equiv t_j^2 \pmod N$을 만족한다고 하자. 그러면 $N$이 소수인 것은 정확히 $t_{2^k - 1} \equiv -1 \pmod N$일 때이다.
4. (작은 $k$) $k = 1, 2, 3, 4$에서 $N$은 차례로 $5$, $17$, $257$, $65537$이고 모두 소수이다. $k = 5$에서 $N = 4294967297 = 641 \cdot 6700417$은 소수가 아니다.
:::

:::english
Let $k$ be a natural number and let
$$N = 2^{2^k} + 1, \qquad m = 2^{2^k - 1}.$$
Since $k \ge 1$, we have $2^k - 1 \ge 1$, so $m$ is a natural number and $N - 1 = 2m$. The number $N$ is odd and $N \ge 5$. The Jacobi symbol $\left(\frac{a}{N}\right)$ is that of the entry on the Jacobi symbol.

1. (The symbols of $3$ and $5$) $N \equiv 1 \pmod 4$, $N \equiv 2 \pmod 3$ and $\left(\frac{3}{N}\right) = -1$. If $k \ge 2$, then $N \equiv 2 \pmod 5$ and $\left(\frac{5}{N}\right) = -1$.
2. (Pépin's test) $N$ is prime exactly when $3^m \equiv -1 \pmod N$. If $k \ge 2$, then $N$ is also prime exactly when $5^m \equiv -1 \pmod N$.
3. (Computing by repeated squaring) Let $t_0, t_1, \dots, t_{2^k - 1}$ be integers with $t_0 = 3$ and $t_{j+1} \equiv t_j^2 \pmod N$ for every integer $j$ with $0 \le j < 2^k - 1$. Then $N$ is prime exactly when $t_{2^k - 1} \equiv -1 \pmod N$.
4. (Small $k$) For $k = 1, 2, 3, 4$ the number $N$ is $5$, $17$, $257$, $65537$ respectively, and all four are prime. For $k = 5$ the number $N = 4294967297 = 641 \cdot 6700417$ is not prime.
:::

## 직관

$N = 1 \cdot 2^{2^k} + 1$은 [[proth-theorem|프로스 정리]]에서 $h = 1$인 경우입니다. 그 정리의 (4)를 쓰려면 야코비 기호가 $-1$인 수가 하나 필요한데, 보통은 $N$마다 새로 찾아야 합니다. 이 꼴의 $N$에서는 찾을 필요가 없습니다. $2^{2^k}$은 $4$의 거듭제곱이어서 $3$으로 나눈 나머지가 늘 $1$이고, 그래서 $N$은 늘 $3$으로 나누어 $2$가 남습니다. 상호법칙이 이것을 $\left(\frac{3}{N}\right) = -1$로 바꾸어 줍니다. 모든 $k \ge 1$에서 밑 $3$ 하나면 됩니다.

지수 $m$이 $2$의 거듭제곱이므로 $3^m$은 $3$을 거듭 제곱해서 얻습니다. $2^k - 1$번 제곱하고, 한 번 할 때마다 $N$으로 나눈 나머지로 바꿉니다((3)). 마지막 값이 $-1$, 곧 $N - 1$이면 소수이고, 아니면 합성수입니다. 합성수라는 답이 나올 때 인수는 알려 주지 않습니다.

## 증명

:::idea
$4 \equiv 1 \pmod 3$이고 $16 \equiv 1 \pmod 5$이므로 $N$의 나머지가 $k$와 상관없이 정해진다. 상호법칙으로 기호를 구한 뒤 프로스 정리의 (4)를 $h = 1$에 쓴다.
:::

:::hint
$2^{2^k} = 4^{2^{k-1}}$이고, $k \ge 2$이면 $2^{2^k} = 16^{2^{k-2}}$이다.
:::

:::proof
거듭제곱의 계산은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 것이다. $2^k = (2^k - 1) + 1$이므로 $2^{2^k} = 2^{2^k - 1} \cdot 2 = 2m$이고 $N - 1 = 2m$이다. $2^k \ge 2$이므로 $N \ge 2^2 + 1 = 5$이다.

**(1)** $2^k \ge 2$이므로 $4 \mid 2^{2^k}$이고 $N \equiv 1 \pmod 4$이다. $2^k = 2 \cdot 2^{k-1}$이므로 $2^{2^k} = (2^2)^{2^{k-1}} = 4^{2^{k-1}}$이고, $4 \equiv 1 \pmod 3$이므로 [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $2^{2^k} \equiv 1$, $N \equiv 2 \pmod 3$이다. 따라서 $3 \nmid N$이고 $\gcd(3, N) = 1$이다. $N \equiv 1 \pmod 4$이므로 [[jacobi-reciprocity|야코비 기호의 상호법칙]]의 (5), [[jacobi-symbol|야코비 기호]]의 (5)(i)과 (2), [[legendre-symbol-of-three-and-five|3, 5, −3의 르장드르 기호]]의 (4)에 의해
$$
\left(\frac{3}{N}\right) = \left(\frac{N}{3}\right) = \left(\frac{2}{3}\right) = -1
$$
이다. $k \ge 2$이면 $2^k = 4 \cdot 2^{k-2}$이므로 $2^{2^k} = 16^{2^{k-2}} \equiv 1 \pmod 5$이고 $N \equiv 2 \pmod 5$이다. $\gcd(5, N) = 1$이므로 같은 인용으로
$$
\left(\frac{5}{N}\right) = \left(\frac{N}{5}\right) = \left(\frac{2}{5}\right) = -1
$$
이다.

**(2)** [[proth-theorem|프로스 정리]]의 $h$를 $1$로, $k$를 $2^k$으로 두면 $1 < 2^{2^k}$이고 그 정리의 $N$과 $m$은 여기의 $N$과 $m$이다. (1)에 의해 $a = 3$은, 또 $k \ge 2$이면 $a = 5$도, 그 정리의 (4)의 가정을 만족한다. 그 결론이 (2)이다.

**(3)** $0 \le j \le 2^k - 1$인 모든 $j$에서 $t_j \equiv 3^{2^j} \pmod N$임을 $j$에 대한 귀납으로 보인다. $j = 0$이면 $t_0 = 3 = 3^{2^0}$이다. $j < 2^k - 1$이고 $t_j \equiv 3^{2^j}$이면 $t_{j+1} \equiv t_j^2 \equiv (3^{2^j})^2 = 3^{2^{j+1}} \pmod N$이다. $j = 2^k - 1$에서 $t_{2^k - 1} \equiv 3^m \pmod N$이므로 (2)와 같은 조건이다.

**(4)** 네 값은 $2^2 + 1$, $2^4 + 1$, $2^8 + 1$, $2^{16} + 1$이다. (3)의 열을 법 $N$에서 $-1$이 나올 때까지 적는다. 음수로 적은 것은 나머지에서 $N$을 뺀 값이다.

- $k = 1$, $N = 5$: $3$, $9 \equiv -1$.
- $k = 2$, $N = 17$: $3$, $9$, $81 \equiv -4$, $16 \equiv -1$.
- $k = 3$, $N = 257$: $3$, $9$, $81$, $6561 \equiv -121$, $14641 \equiv -8$, $64$, $4096 \equiv -16$, $256 \equiv -1$.
- $k = 4$, $N = 65537$: $3$, $9$, $81$, $6561$, $-11088$, $-3668$, $19139$, $15028$, $282$, $13987$, $8224$, $-8$, $64$, $4096$, $-256$, $65536 \equiv -1$.

각 줄의 마지막 항의 번호는 차례로 $1$, $3$, $7$, $15$, 곧 $2^k - 1$이므로 (3)에 의해 네 수는 모두 소수이다. $k = 5$에서 $641 \cdot 6700417 = 4294967297 = 2^{32} + 1$이고 $1 < 641 < N$이므로 $N$은 소수가 아니다.
:::

## 예시와 반례

:::example[17과 257의 계산]
$N = 17$에서는 $3^2 = 9$, $3^4 \equiv 81 = 17 \cdot 5 - 4 \equiv -4$, $3^8 \equiv 16 \equiv -1 \pmod{17}$이고 $m = 8$이므로 $17$은 소수입니다.

$N = 257$에서는 $3^8 = 6561 = 257 \cdot 25 + 136$이고 $136 - 257 = -121$입니다. $121^2 = 14641 = 257 \cdot 57 - 8$이므로 $3^{16} \equiv -8$, $3^{32} \equiv 64$, $3^{64} \equiv 4096 = 257 \cdot 16 - 16 \equiv -16$, $3^{128} \equiv 256 \equiv -1$입니다. $m = 128$이므로 $257$은 소수입니다. 일곱 번 제곱했습니다. 두 결과는 [[fermat-prime|페르마 소수]]의 (3)과 맞습니다.
:::

:::counterexample[밑을 2로 바꾼 17]
밑 $3$을 $2$로 바꾸면 판정이 틀립니다. $2^4 = 16 \equiv -1 \pmod{17}$이므로 $2^8 \equiv 1 \pmod{17}$이고 $2^m \equiv -1$이 아니지만, $17$은 소수입니다. $17 \equiv 1 \pmod 8$이어서 $\left(\frac{2}{17}\right) = 1$이고([[jacobi-reciprocity|야코비 기호의 상호법칙]]의 (4)), 프로스 정리의 (4)를 쓸 수 없는 밑입니다.
:::

:::counterexample[$k = 0$에서 깨지는 판정]
$k = 0$이면 $2^{2^0} + 1 = 3$은 소수입니다. 그러나 $3^j \equiv 0 \pmod 3$이므로 $3$의 어떤 거듭제곱도 $-1$과 합동이 아닙니다. 그래서 $k \ge 1$이라는 가정을 둡니다. $k = 1$에서 밑 $5$를 쓸 수 없는 것도 같은 까닭입니다. $N = 5$가 $5$를 나눕니다.
:::

## 역사와 맥락

저드슨의 책은 페르마가 모든 $n$에서 $2^{2^n} + 1$이 소수라고 추측했고, 뒤에 오일러가 $2^{2^5} + 1 = 4294967297$이 합성수임을 보였다고 적습니다. (4)의 $k = 5$가 그 수입니다.

## 확인 질문

:::check[$2^{32} + 1$이 합성수라는 것을 안다. $3^{2^{31}}$을 법 $2^{32} + 1$로 계산하면 $-1$이 나올 수 있는가?]
나올 수 없습니다. $k = 5$에서 $m = 2^{31}$이고, $3^m \equiv -1$이면 (2)에 의해 $2^{32} + 1$이 소수여야 하기 때문입니다.
:::

:::check[$k = 4$에서 (3)의 열을 구하려면 제곱을 몇 번 하는가?]
$2^4 - 1 = 15$번입니다. $t_0 = 3$에서 시작해 $t_{15}$까지 갑니다. $3^m = 3^{32768}$을 $3$의 곱으로 하나씩 곱해 가면 곱셈이 $32767$번 필요합니다.
:::
