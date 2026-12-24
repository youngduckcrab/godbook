---
title: 밀러–라빈 판정
title_en: The Miller–Rabin Test
aliases: [밀러-라빈 소수 판정, 밀러 라빈 알고리즘, 확률적 소수 판정, Miller-Rabin primality test, Rabin-Miller test]
kind: method
field: number-theory
msc: ["11Y11", "11Y16"]
level: undergrad
summary: 밑 a 를 하나 골라 a 의 거듭제곱(지수는 n − 1 의 홀수 부분)을 구하고 제곱을 되풀이하며 −1 이 나오는지 보는 절차이다. 소수는 언제나 통과하고, 홀수인 합성수가 고르게 고른 밑 t 개를 모두 통과할 확률은 1/4 의 t 제곱 이하이다. 곱셈의 횟수를 n − 1 의 이진 자릿수로 어림하고, 판정에 걸린 밑에서 약수가 나오는 경우를 가린다.
requires: [prime-number, congruence-modulo-n, greatest-common-divisor, prime-power-divisors, residues-modulo-n, coprime-to-modulus, group-of-units-modulo-n, euler-phi-function, double-and-add, power-by-repeated-squaring-in-a-ring, uniform-distribution, product-probability-space, fermat-pseudoprime, fermat-liars-subgroup, euler-liars-subgroup, solovay-strassen-test, strong-probable-prime, miller-rabin-bound, power-of-a-real-number, finite-product-of-reals]
sources:
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.7.1소절 The Miller-Rabin primality test, Theorem 4.9 와 그 증명, pp.150–151, Algorithm 12, p.152, Algorithm 13, p.153, Proposition 4.5, Lemma 4.9, p.154; 4.7.6소절, Proposition 4.9, pp.162–164"
    checked: original
    note: "Algorithm 12 는 밑 하나로, Algorithm 13 은 밑 t 개로 판정한다. 출처는 밑을 {2, 3, …, n − 2} 에서 고르고 최대공약수를 먼저 본다. 이 항목은 밑을 {1, …, n − 1} 에서 고르고 최대공약수를 보지 않는다. 서로소가 아닌 밑은 (가)에 의해 저절로 걸린다. (나)는 Proposition 4.5 의 어림이다. 출처는 합성수라고 답할 확률이 1 − 4^{−t} 이상이라고 적고, 이 항목은 확률공간을 밝혀 모두 통과할 확률로 적는다. Lemma 4.9 는 실행 시간을 O 기호로 말한다. 이 항목은 곱셈의 횟수를 (다)에서 센다. Proposition 4.9 는 n 이 소수일 확률을 1/ln n 으로 두고 t 번 통과했을 때 합성수일 확률을 (ln n − 1)/4^t 이하로 어림한다. 확인 질문 '(나)에서 t = 10 이면 확률은 얼마 이하입니까? 이것으로 열 번 통과한 수가 소수일 확률을 말할 수 있습니까?'가 구별하는 두 확률 가운데 뒤의 것이다."
  - ref: stein-elementary-number-theory
    loc: "2.4절, Algorithm 2.4.4 (Miller-Rabin Primality Test)와 그 증명, p.38"
    checked: original
    note: "출처의 네 단계(2 의 거듭제곱 떼기, 밑 고르기, 홀수 지수, 짝수 지수)가 이 항목의 절차와 같다. 출처는 1 < a < n 에서 밑을 고르고, 'do not prove anything about the probability that it will succeed' 라고 적는다. (가)의 뒷부분은 출처의 증명과 같은 내용이다."
  - ref: schoof-four-primality-testing-algorithms
    loc: "1절 A probabilistic test, p.2 의 첫 문단과 Theorem 1.1 뒤의 문단, pp.3–4"
    checked: original
    note: "출처는 고르게 고른 x 가 집합 B 에 드는지 보는 것을 'n passes a Miller-Rabin test' 라 하고, 한 번의 거듭제곱에 드는 곱셈의 횟수를 O(log n) 으로 적는다. p.4 는 합성수 n 이 한 번의 판정을 통과할 확률이 25% 이하라고 하고, log n 번 통과할 확률을 1/n 보다 작다고 어림한다. (나)와 같은 추론이다."
  - ref: oi-wiki-primality-and-factoring
    loc: "Miller–Rabin 素性测试, prime.md:87–97, 112"
    checked: original
    note: "출처는 밑마다 a^u 를 구한 뒤 제곱을 많아야 t 번 한다고 적고(n − 1 = u·2^t), k 개의 밑에서 합성수를 소수로 잘못 볼 확률이 1/4^k 를 넘지 않는다고 적는다."
  - ref: planetmath-dynamical-systems
    loc: "Miller-Rabin prime test, 11Y11-MillerRabinPrimeTest.tex:59–73"
    checked: original
    note: "출처는 2 ≤ a ≤ N − 1 에서 밑을 고르고, 최대공약수를 보고, 조건을 확인하는 세 단계로 절차를 적는다. 63줄은 통과했을 때 N 이 소수가 아닐 확률이 1/4 보다 작다고 적는다. (나)는 합성수 n 을 정해 두고 밑을 고르는 확률이다. 71줄은 어떤 밑에서 이 판정을 통과하면 솔로베이–슈트라센 판정도 통과한다고 증명 없이 적는데, 그것이 (마)의 대우이다. 73줄은 합성수라는 답은 언제나 맞다고 적는다((가))."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
합성수는 [[prime-number|소수]], 나머지는 [[residues-modulo-n|법 n에 대한 나머지]], $\gcd$는 [[greatest-common-divisor|최대공약수]], $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다. "밑 $a$의 강한 판정을 통과한다"와 $B(n)$은 [[strong-probable-prime|강한 판정과 강한 유사소수]]의 것이다. 균등 확률공간은 [[uniform-distribution|균등 분포]], 곱 확률공간과 $\operatorname{Seq}$는 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 것이다. 자연수 $j$에 대하여 $2^r \le j < 2^{r+1}$인 $0$ 이상인 정수 $r$은 [[double-and-add|두 배와 더하기로 스칼라배 구하기]]의 (가)의 것이다.

**밀러–라빈 판정**(Miller–Rabin test)은 다음 절차이다.

1. (입력) 홀수 $n \ge 3$과 $1 \le a \le n - 1$인 정수 $a$를 받는다. $n - 1$을 $2$로 나누어떨어지는 동안 나누어 $n - 1 = 2^k m$, $m$은 홀수로 쓴다. $k \ge 1$이다.
2. (홀수 지수) $a^m$을 $n$으로 나눈 나머지 $b_0$을 [[power-by-repeated-squaring-in-a-ring|환에서 반복 제곱으로 거듭제곱 구하기]]의 (라)로 구한다. $b_0 = 1$이거나 $b_0 = n - 1$이면 "통과"를 출력하고 끝낸다.
3. (제곱) $i = 1, 2, \dots, k - 1$에서 차례로 $b_{i-1}b_{i-1}$을 $n$으로 나눈 나머지 $b_i$를 구한다. $b_i = n - 1$이면 "통과"를 출력하고 끝낸다. $k = 1$이면 이 단계에서 아무것도 하지 않는다.
4. (출력) 여기까지 왔으면 "합성수"를 출력한다.

이 절차는 다음 성질을 가진다.

- (가) (출력의 뜻) "통과"를 출력하는 것은 정확히 $n$이 밑 $a$의 강한 판정을 통과할 때이다. $n$이 소수이면 언제나 "통과"를 출력한다. 따라서 "합성수"를 출력하면 $n$은 합성수이다.
- (나) (합성수가 통과할 확률) $n$이 홀수인 합성수이고 $\Omega = \{1, \dots, n - 1\}$이라 하자. $\Omega$ 위의 균등 확률공간에서 "통과"가 출력되는 밑의 사건 $A$의 확률은
  $$
  \frac{|B(n)|}{n - 1} \le \frac{1}{4}
  $$
  이다. $n = 9$이면 이 확률은 $\dfrac{1}{4}$이고, $n > 9$이면 $\dfrac{\varphi(n)}{4(n - 1)}$ 이하여서 $\dfrac{1}{4}$보다 작다. $t$가 자연수일 때, $\Omega$ 위의 균등 확률공간 $t$개의 곱 확률공간에서 밑 $t$개에 모두 "통과"가 출력되는 사건 $\operatorname{Seq}(A, \dots, A)$의 확률은 $\left(\dfrac{1}{4}\right)^t$ 이하이다.
- (다) (곱셈의 횟수) $2^R \le n - 1 < 2^{R+1}$이면 $k \le R$이고, 2단계와 3단계에서 법 $n$의 곱셈을 하는 횟수는 $2R - k - 1$번을 넘지 않는다.
- (라) (약수가 나오는 경우) "합성수"가 출력되었다고 하자. $b_k$를 $b_{k-1}b_{k-1}$을 $n$으로 나눈 나머지라 한다. $b_k = 1$이면, $0 \le i \le k - 1$이고 $b_i \ne 1$, $b_{i+1} = 1$인 $i$가 정확히 하나 있고
  $$
  1 < \gcd(b_i - 1, n) < n
  $$
  이다. $b_k \ne 1$인 것은 정확히 $n$이 밑 $a$의 페르마 판정을 통과하지 못할 때이다.
- (마) (솔로베이–슈트라센 판정과의 비교) 같은 $n$과 $a$에서 [[solovay-strassen-test|솔로베이–슈트라센 판정]]이 "합성수"를 출력하면 밀러–라빈 판정도 "합성수"를 출력한다.
:::

:::english
Composite numbers are those of the entry on prime numbers, remainders are those of the entry on residues modulo $n$, $\gcd$ is that of the entry on the greatest common divisor, and $\varphi$ is Euler's phi function. "Passes the strong test to base $a$" and $B(n)$ are those of the entry on the strong test and strong pseudoprimes. Uniform probability spaces are those of the entry on the uniform distribution, and product probability spaces and $\operatorname{Seq}$ are those of the entry on product probability spaces and Bernoulli trials. For a natural number $j$, the integer $r \ge 0$ with $2^r \le j < 2^{r+1}$ is that of (a) of the entry on double-and-add.

The **Miller–Rabin test** is the following procedure.

1. (Input) Take an odd $n \ge 3$ and an integer $a$ with $1 \le a \le n - 1$. Dividing $n - 1$ by $2$ as long as possible, write $n - 1 = 2^k m$ with $m$ odd. Then $k \ge 1$.
2. (Odd exponent) Compute the remainder $b_0$ of $a^m$ on division by $n$ by (d) of the entry on powers by repeated squaring in a ring. If $b_0 = 1$ or $b_0 = n - 1$, output "pass" and stop.
3. (Squaring) For $i = 1, 2, \dots, k - 1$ in turn compute the remainder $b_i$ of $b_{i-1}b_{i-1}$ on division by $n$. If $b_i = n - 1$, output "pass" and stop. If $k = 1$, nothing is done in this step.
4. (Output) If this point is reached, output "composite".

This procedure has the following properties.

- (a) (Meaning of the output) The output is "pass" exactly when $n$ passes the strong test to base $a$. If $n$ is prime, the output is always "pass". Hence if the output is "composite", then $n$ is composite.
- (b) (Probability that a composite number passes) Let $n$ be an odd composite number and $\Omega = \{1, \dots, n - 1\}$. In the uniform probability space on $\Omega$, the event $A$ of bases for which the output is "pass" has probability
  $$
  \frac{|B(n)|}{n - 1} \le \frac{1}{4}.
  $$
  For $n = 9$ this probability is $\dfrac{1}{4}$, and for $n > 9$ it is at most $\dfrac{\varphi(n)}{4(n - 1)}$ and hence less than $\dfrac{1}{4}$. If $t$ is a natural number, then in the product probability space of $t$ copies of the uniform probability space on $\Omega$, the event $\operatorname{Seq}(A, \dots, A)$ that the output is "pass" for all $t$ bases has probability at most $\left(\dfrac{1}{4}\right)^t$.
- (c) (Number of multiplications) If $2^R \le n - 1 < 2^{R+1}$, then $k \le R$, and steps 2 and 3 use at most $2R - k - 1$ multiplications modulo $n$.
- (d) (When a divisor is obtained) Suppose that the output is "composite". Let $b_k$ be the remainder of $b_{k-1}b_{k-1}$ on division by $n$. If $b_k = 1$, then there is exactly one $i$ with $0 \le i \le k - 1$, $b_i \ne 1$ and $b_{i+1} = 1$, and
  $$
  1 < \gcd(b_i - 1, n) < n.
  $$
  We have $b_k \ne 1$ exactly when $n$ does not pass the Fermat test to base $a$.
- (e) (Comparison with the Solovay–Strassen test) If the Solovay–Strassen test outputs "composite" for the same $n$ and $a$, then so does the Miller–Rabin test.
:::

## 직관

페르마 판정을 하려고 $a^{n-1}$을 구하는 사람은 마지막에 제곱을 여러 번 하게 됩니다. 밀러–라빈 판정은 그 도중의 값을 버리지 않고 봅니다. $1$이 되기 직전에 $-1$이 있었는지를 확인하는 것만으로 판정이 훨씬 까다로워집니다. 계산은 늘어나지 않습니다. (다)의 횟수는 마지막 제곱 하나를 하지 않은 만큼이 빠진 것입니다.

"합성수"라는 출력은 증명입니다. 밑 $a$와 계산 과정을 남겨 두면 누구나 다시 확인할 수 있습니다. "통과"라는 출력은 증명이 아닙니다. (나)는 합성수 $n$을 하나 정해 두었을 때 고르게 고른 밑 가운데 많아야 $1/4$만 통과한다는 말이고, 통과한 $n$이 소수일 확률에 대한 말이 아닙니다.

확률에서 밑 $a = 1$과 $a = n - 1$은 언제나 통과하는 밑입니다. $n = 9$에서는 통과하는 밑이 이 둘뿐인데도 $2/8 = 1/4$이 됩니다. $n$이 크면 이 두 밑의 몫은 작아지지만 통과하는 다른 밑이 있을 수 있습니다. $n = 703$에서는 밑 $702$개 가운데 $162$개가 통과합니다.

판정에 걸리는 까닭은 둘로 나뉩니다. $a^{n-1}$이 $1$이 아니어서 걸리면 합성수라는 것만 알게 됩니다. $a^{n-1}$은 $1$인데 걸리면 $1$의 새로운 제곱근을 찾은 것이고, (라)에 의해 $n$의 약수까지 나옵니다.

## 왜 올바른가

반복 제곱의 (라)에 의해 $b_0 \equiv a^m$이고, $b_i \equiv b_{i-1}^2$이므로 $0 \le i \le k$에서 $b_i \equiv a^{2^i m} \pmod n$입니다. $b_i$는 $0$ 이상 $n - 1$ 이하이므로, $b_i = 1$인 것은 정확히 $a^{2^i m} \equiv 1$일 때이고 $b_i = n - 1$인 것은 정확히 $a^{2^i m} \equiv -1 \pmod n$일 때입니다([[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)).

**(가) 출력의 뜻.** "통과"가 나오는 것은 $a^m \equiv 1$이거나 어떤 $0 \le i \le k - 1$에서 $a^{2^i m} \equiv -1$일 때이고, 이것이 강한 판정을 통과한다는 정의입니다. $n$이 소수이면 $1 \le a \le n - 1$에서 $n \nmid a$이므로 강한 판정과 강한 유사소수의 (4)에 의해 "통과"가 나옵니다.

**(나) 합성수가 통과할 확률.** (가)에 의해 $A = \{a \in \Omega : [a] \in B(n)\}$입니다. [[fermat-liars-subgroup|페르마 판정을 통과하는 밑의 군]]의 (4)의 (i), (ii)를 $T = B(n)$에 쓰면($T$는 부분군이 아니어도 됩니다) $A$의 확률은 $|B(n)|/(n - 1)$이고 $\operatorname{Seq}(A, \dots, A)$의 확률은 그 $t$제곱입니다. [[miller-rabin-bound|강한 판정을 통과하는 밑은 넷 가운데 하나를 넘지 않는다]]의 (6)에 의해 $4|B(n)| \le n - 1$이고 $n = 9$에서 등호가 성립합니다. $t$제곱의 부등식은 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (ii)입니다. $n > 9$이면 같은 항목의 (5)에 의해 $|B(n)| \le \varphi(n)/4$입니다. $1 < d < n$인 $n$의 양의 약수 $d$는 $\gcd(d, n) = d \ne 1$이므로 [[euler-phi-function|오일러 피 함수]]의 (3)에 의해 $\varphi(n) < n - 1$이고, 확률은 $1/4$보다 작습니다.

**(다) 곱셈의 횟수.** $2^r \le m < 2^{r+1}$이라 합시다. $2^{r+k} \le 2^k m < 2^{r+k+1}$이므로 $R = r + k$이고 $k \le R$입니다. 2단계의 곱셈은 반복 제곱의 (나)에 의해 $2r$번 이하이고, 3단계의 곱셈은 $k - 1$번 이하입니다. 합은 $2(R - k) + k - 1 = 2R - k - 1$번 이하입니다.

**(라) 약수가 나오는 경우.** $b_k \equiv a^{2^k m} = a^{n-1} \pmod n$이므로 $b_k = 1$인 것은 정확히 $n$이 밑 $a$의 페르마 판정을 통과할 때입니다. $b_k = 1$이고 "합성수"가 출력되었으면 (가)에 의해 강한 판정은 통과하지 못한 것이므로, 강한 판정과 강한 유사소수의 (3)을 쓸 수 있습니다. $b_{i+1} \equiv b_i^2$이므로 거기서 하나뿐인 $i$가 여기의 $i$이고, $y = a^{2^i m} \equiv b_i$입니다. $y - 1$과 $b_i - 1$은 법 $n$으로 합동이어서 $n$과의 최대공약수가 같습니다.

**(마) 솔로베이–슈트라센 판정과의 비교.** 밀러–라빈 판정이 "통과"를 출력하면 (가)와 강한 판정과 강한 유사소수의 (6)에 의해 $n$은 밑 $a$의 [[euler-liars-subgroup|오일러 판정]]을 통과하고, 솔로베이–슈트라센 판정의 (가)에 의해 그 판정도 "통과"를 출력합니다. 이것의 대우입니다.

## 예시와 반례

:::example[n = 1729, a = 2]
$1728 = 2^6 \cdot 27$이므로 $k = 6$, $m = 27$입니다. $2^{13} = 8192 \equiv 1276$, $2^{26} \equiv 1276^2 \equiv 1187$이므로 $b_0 = 645$입니다. 이어서 $b_1 = 1065$, $b_2 = 1$이고 그 뒤도 모두 $1$입니다. $1728$이 나오지 않으므로 "합성수"가 출력됩니다.

$1729$는 카마이클 수여서 페르마 판정으로는 이 밑에서 드러나지 않습니다. 여기서는 $b_1 \ne 1$, $b_2 = 1$이므로 (라)에 의해
$$
\begin{aligned}
\gcd(1064, 1729) &= 133, \\
\gcd(1066, 1729) &= 13
\end{aligned}
$$
에서 약수가 나옵니다. $1729 = 133 \cdot 13$입니다.
:::

:::example[n = 97, a = 5]
$96 = 2^5 \cdot 3$이므로 $k = 5$, $m = 3$입니다. $b_0 = 125 - 97 = 28$, $b_1 = 8$($28^2 = 784 = 8 \cdot 97 + 8$), $b_2 = 64$, $b_3 = 22$($64^2 = 4096 = 42 \cdot 97 + 22$), $b_4 = 484 - 4 \cdot 97 = 96$입니다. $b_4 = n - 1$이므로 "통과"입니다. $k - 1 = 4$이므로 볼 수 있는 마지막 자리에서 $-1$이 나왔습니다. $2^6 \le 96 < 2^7$이므로 $R = 6$이고 (다)의 한계는 $2 \cdot 6 - 5 - 1 = 6$번입니다. 실제로는 $5^3$에 $2$번, 제곱에 $4$번 모두 $6$번 곱했습니다.
:::

:::counterexample[흔한 실수: 도중에 1이 나온 것을 통과로 보기]
3단계에서 $b_i = 1$을 만나는 것은 통과가 아닙니다. 위의 $n = 1729$, $a = 2$에서 $b_2 = 1$이지만 그 앞의 $b_1 = 1065$는 $-1$이 아닙니다. $i \ge 1$에서 처음으로 $b_i = 1$이 나오면 그 뒤는 모두 $1$이므로 $n - 1$이 나올 수 없고, 계산을 거기서 멈추고 "합성수"를 출력해도 됩니다.
:::

:::counterexample[짝수에 쓴 절차]
$n$이 홀수라는 조건이 없으면 절차의 첫 단계가 뜻을 잃습니다. $n = 4$이면 $n - 1 = 3 = 2^0 \cdot 3$이므로 $k = 0$이고, 제곱하는 자리가 하나도 없습니다. $2$가 아닌 짝수는 바로 합성수이므로 판정할 필요가 없습니다.
:::

## 확인 질문

:::check[(나)에서 t = 10 이면 확률은 얼마 이하입니까? 이것으로 열 번 통과한 수가 소수일 확률을 말할 수 있습니까?]
$(1/4)^{10} = 1/1048576$ 이하입니다. 이것은 홀수인 합성수 $n$을 하나 정해 두고 밑 열 개를 고르게 고를 때, 열 번 모두 통과할 확률입니다. $n$은 이 확률공간에서 고르는 것이 아니므로 "$n$이 소수일 확률"이라는 말은 여기에 없습니다.
:::

:::check[$\gcd(a, n) > 1$ 인 밑을 넣으면 어떤 출력이 나옵니까?]
"합성수"입니다. 강한 판정과 강한 유사소수의 (1)에 의해 통과하는 밑은 $n$과 서로소이기 때문입니다. 예를 들어 $n = 15$, $a = 5$이면 $m = 7$이고 $5^7 \equiv 5 \pmod{15}$입니다($5^2 = 25 \equiv 10$, $5^3 \equiv 50 \equiv 5$). $5$는 $1$도 $14$도 아닙니다. 이때는 $b_k \ne 1$이므로 (라)로 약수가 나오지는 않지만, $\gcd(5, 15) = 5$가 바로 약수입니다.
:::
