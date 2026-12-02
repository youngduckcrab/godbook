---
title: 원시근이 있는 법
title_en: Moduli with Primitive Roots
aliases: [원시근 존재 정리, U(n)이 순환군일 조건, primitive root theorem, existence of primitive roots modulo n]
kind: theorem
field: number-theory
msc: ["11A07"]
level: undergrad
summary: 자연수 n을 법으로 하는 원시근이 있는 것, 곧 U(n)이 순환군인 것은 정확히 n이 1, 2, 4이거나 홀수인 소수 p와 자연수 k에 대한 pᵏ 또는 2pᵏ일 때이다. 그 밖의 n은 2의 세제곱 이상의 거듭제곱이거나 3 이상인 서로소인 두 수의 곱이고, 뒤의 경우 서로소인 모든 수의 φ(n)/2제곱이 1과 합동이다.
requires: [even-and-odd, prime-number, well-ordering-principle, divisibility, divisibility-is-transitive, greatest-common-divisor, euclids-lemma, finite-product, prime-factorization-exists, congruence-modulo-n, division-theorem, prime-power-divisors, euler-phi-function, group-of-units-modulo-n, order-modulo-n, primitive-root-modulo-n, primitive-root-test, euler-phi-of-prime-power, euler-phi-is-multiplicative, primitive-roots-modulo-odd-prime-powers, no-primitive-root-modulo-power-of-two]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "2.5절 The Structure of (Z/pZ)*, Definition 2.5.1 뒤 둘째 문단과 SAGE Example 2.5.2, p.40; 2.6절, 연습문제 2.29, p.47; Answers and Hints, 2장의 29번, p.151; 2.3.2절 How to Compute a^m (mod n), Example 2.3.14, pp.35–36; 2.5.2절, Example 2.5.13, p.43"
    checked: original
    note: "출처는 이 분류를 연습문제 2.29(p.47, '(*) In terms of the prime factorization of n, characterize the integers n such that there is a primitive root modulo n')로 두고, 답(p.151)에서 (Z/nZ)* ≅ ∏(Z/p_i^{e_i}Z)* 라는 직곱의 동형(연습문제 2.16 을 'slightly generalizing'), 8 | n 이면 순환군이 아니라는 것, '순환군들의 곱이 순환군인 것은 정확히 인수들의 위수가 서로소일 때'(연습문제 2.16 에서 나온다고만 적는다), p_i − 1 이 짝수라는 것으로 '(Z/nZ)* is cyclic if and only if n is an odd prime power, twice an odd prime power, or n = 4' 라고 결론짓는다. 답의 결론은 n = 1, 2 를 따로 말하지 않고, 소수의 거듭제곱의 지수를 1 이상으로 읽으면 n = 1, 2 가 빠진다. 두 법에서 U(n) 은 원소가 하나인 순환군이고, 출처 SAGE Example 2.5.2(p.40)도 p = 2 의 가장 작은 원시근을 1 로 낸다. 이 사이트는 직곱과 '순환군들의 곱이 순환군일 조건'을 쓰지 않고, n 을 (2)의 다섯 갈래로 나눈 뒤 서로소이고 3 이상인 두 인수 a, b 가 있으면 φ(a), φ(b) 가 짝수라는 것과 법 a, 법 b 로 나누어 보기로 모든 수의 φ(n)/2제곱이 1 과 합동임을 보인다((1)). 출처 p.40 의 둘째 문단은 홀수인 소수의 거듭제곱과 법 2ⁿ (n ≥ 3)을 적는다. 반례 '법 45에서 2의 위수'와 확인 질문 '법 $100$에는 원시근이 있는가?'는 출처의 연습문제 2.29 의 답과 같은 판정을 한 법에서 한 것이다. 확인 질문 '법 $100$에는 원시근이 있는가?'의 φ(100) = 40 은 출처 Example 2.3.14(p.35)의 ϕ(100) = (2² − 2)·(5² − 5) = 40 과 같은 셈이고, 그 예의 7⁴ ≡ 49² ≡ 1 (mod 100)(p.36)은 법 100 과 서로소이고 위수가 40 보다 작은 수의 한 경우이다. 예시 '법 162와 법 81'의 원시근 5 는 출처 Example 2.5.13(p.43)이 드는 법 9 의 원시근 5 와 같은 수를 3 의 더 높은 거듭제곱(과 그 두 배)에서 다룬다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(예의 원시근 재계산, 출처의 n = 1, 2 누락 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$이 자연수라 하자. **홀수인 소수**는 $2$가 아닌 [[prime-number|소수]]를 말한다. $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $a^k$($a^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이고, $\varphi$는 [[euler-phi-function|오일러 피 함수]], $\operatorname{ord}_m$은 [[order-modulo-n|법 n에서의 위수]], 법 $m$의 원시근은 [[primitive-root-modulo-n|법 n의 원시근]], $U(m)$은 [[group-of-units-modulo-n|법 n의 단원군]]의 것이다.

1. (서로소인 두 인수) $a$, $b$가 $a \ge 3$, $b \ge 3$, $\gcd(a, b) = 1$이고 $n = ab$인 자연수라 하자. 그러면 $\varphi(n) = 2c$인 자연수 $c$가 있고, $\gcd(x, n) = 1$인 모든 정수 $x$에 대하여 $x^c \equiv 1 \pmod n$이며 $\operatorname{ord}_n(x) \le c < \varphi(n)$이다. 따라서 법 $n$의 원시근은 없다.
2. (다섯 갈래) $n$은 다음 가운데 적어도 하나이다.
   - (i) $n = 1$, $n = 2$, $n = 4$ 가운데 하나이다.
   - (ii) 홀수인 소수 $p$와 자연수 $k$가 있어 $n = p^k$이다.
   - (iii) 홀수인 소수 $p$와 자연수 $k$가 있어 $n = 2p^k$이다.
   - (iv) $3$ 이상인 정수 $r$이 있어 $n = 2^r$이다.
   - (v) $a \ge 3$, $b \ge 3$, $\gcd(a, b) = 1$, $n = ab$인 자연수 $a$, $b$가 있다.
3. (분류) 법 $n$의 원시근이 있는 것은 정확히 $n$이 (2)의 (i), (ii), (iii) 가운데 하나를 만족할 때이다. 원시근이 있는 것은 정확히 $U(n)$이 순환군일 때이므로, $U(n)$이 순환군인 것도 정확히 그때이다.
:::

:::english
Let $n$ be a natural number. An **odd prime** is a prime other than $2$. For an integer $k \ge 0$ the integer power $a^k$ ($a^0 = 1$) is that of the entry on prime powers and their divisors; $\varphi$ is Euler's phi function, $\operatorname{ord}_m$ is the order modulo $m$, primitive roots modulo $m$ are those of the entry on primitive roots modulo $n$, and $U(m)$ is the group of units modulo $m$.

1. (Two coprime factors) Let $a$, $b$ be natural numbers with $a \ge 3$, $b \ge 3$, $\gcd(a, b) = 1$ and $n = ab$. Then there is a natural number $c$ with $\varphi(n) = 2c$, and for every integer $x$ with $\gcd(x, n) = 1$ we have $x^c \equiv 1 \pmod n$ and $\operatorname{ord}_n(x) \le c < \varphi(n)$. Hence there is no primitive root modulo $n$.
2. (Five cases) At least one of the following holds for $n$.
   - (i) $n$ is one of $1$, $2$, $4$.
   - (ii) There are an odd prime $p$ and a natural number $k$ with $n = p^k$.
   - (iii) There are an odd prime $p$ and a natural number $k$ with $n = 2p^k$.
   - (iv) There is an integer $r \ge 3$ with $n = 2^r$.
   - (v) There are natural numbers $a$, $b$ with $a \ge 3$, $b \ge 3$, $\gcd(a, b) = 1$ and $n = ab$.
3. (Classification) There is a primitive root modulo $n$ exactly when $n$ satisfies one of (i), (ii), (iii) of (2). Since a primitive root exists exactly when $U(n)$ is cyclic, $U(n)$ is cyclic exactly in that case.
:::

## 직관

원시근이 없게 만드는 것은 두 가지입니다. 하나는 법 $2^r$($r \ge 3$)이고, 다른 하나는 $3$ 이상이고 서로소인 두 인수 $a$, $b$로 나뉘는 법입니다. 뒤의 경우 $\varphi(a)$와 $\varphi(b)$가 둘 다 짝수여서, $\varphi(a)$의 배수이면서 $\varphi(b)$의 배수인 지수 $c = \varphi(n)/2$가 있습니다. 서로소인 수 $x$는 법 $a$에서도 법 $b$에서도 $c$제곱하면 $1$과 합동이므로 법 $n$에서도 그렇고, 위수가 $\varphi(n)$에 이르지 못합니다((1)).

두 톱니바퀴에 비유할 수 있습니다. 칸 수가 $\varphi(a)$, $\varphi(b)$인 두 바퀴를 한 칸씩 함께 돌리면, 두 칸 수가 모두 짝수이므로 $\varphi(a)\varphi(b)/2$칸을 돌았을 때 두 바퀴가 이미 함께 처음 자리에 와 있습니다. 그래서 두 바퀴를 맞물린 전체는 $\varphi(n) = \varphi(a)\varphi(b)$개의 자리를 다 돌기 전에 처음 자리로 돌아옵니다. 한 칸은 "$x$를 한 번 더 곱하기", 처음 자리는 $1$과의 합동이고, 한 바퀴의 칸 수가 위수 그 자체가 아니라 위수의 배수라는 점이 비유와 다릅니다.

모든 자연수는 (2)의 다섯 갈래 가운데 하나에 듭니다. $n$에서 $2$의 거듭제곱을 떼어 내고 남은 홀수 부분에 서로 다른 소인수가 둘 이상 있거나, $2$의 거듭제곱이 $4$ 이상이면서 홀수 부분이 $1$보다 크면 (v)가 되고, 그렇지 않으면 (i)–(iv) 가운데 하나입니다. 원시근이 있는 (i)–(iii)은 앞 항목들이 보였습니다.

## 증명

:::idea
(1)은 $\varphi(a)$와 $\varphi(b)$가 짝수라는 것과 법 $a$, $b$로 나누어 보기이다. (2)는 $n$에서 $2$의 거듭제곱과 홀수인 소수 하나의 거듭제곱을 떼어 내어 경우를 나눈다. (3)은 (2)의 갈래마다 앞 항목과 (1)을 쓴다.
:::

:::hint
$\varphi(a) = 2k$, $\varphi(b) = 2l$이면 $\varphi(n) = 4kl$이고 $c = 2kl$은 $\varphi(a)$의 배수이면서 $\varphi(b)$의 배수이다.
:::

:::hint
$n = 2^r m$($m$ 홀수)으로 쓰고, $m \ne 1$이면 $m$의 소인수 $q$ 하나로 $m = q^s m'$($q \nmid m'$)으로 쓴다.
:::

:::proof
아래에서 (Z1)–(Z3)은 [[prime-number|소수]]의 진술, (Z5)–(Z7)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술의 것이고, 자연수 $k$의 양의 약수 $d$가 $1 \le d \le k$를 만족한다는 것은 소수의 진술에 있다. 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이다. "거듭제곱의 ($k$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($k$), "위수의 ($k$)"는 [[order-modulo-n|법 n에서의 위수]]의 ($k$), "곱셈성의 ($k$)"는 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 ($k$)이다.

$2$의 양의 약수 $d$는 $1 \le d \le 2$이고 $d \ne 1$이면 (Z5)와 (Z1)에 의해 $d \ge 2$이므로 (L2)에 의해 $d = 2$이다. 따라서 $2$의 양의 약수는 $1$과 $2$뿐이고 $2$는 소수이다. 이것을 (가)라 부른다.

**보조 사실 (나)** $q$가 홀수인 소수이고 $s$가 $0$ 이상인 정수이면 $2 \nmid q^s$이고, 따라서 $q^s$는 홀수이다. $2 \mid q^s$라면 $2$는 $q^s$의 양의 약수이므로 거듭제곱의 (3)에 의해 $2 = q^j$인 정수 $j \ge 0$이 있다. $q^0 = 1 \ne 2$이므로 $j \ge 1$이고 거듭제곱의 (2)에 의해 $q \mid 2$이다. (가)에 의해 $q = 1$이거나 $q = 2$인데, $q$는 소수이므로 $q \ne 1$이고 홀수인 소수이므로 $q \ne 2$이어서 어긋난다. [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 $2$로 나누어떨어지지 않는 정수는 홀수이다.

**(1)** $a \ge 3$, $b \ge 3$이므로 곱셈성의 (5)에 의해 $\varphi(a) = 2k$, $\varphi(b) = 2l$인 자연수 $k$, $l$이 있다. 곱셈성의 (3)에 의해 $\varphi(n) = \varphi(a)\varphi(b) = 4kl$이다. $c = 2kl$로 두면 $c$는 자연수이고 $\varphi(n) = 2c$이다.

$\gcd(x, n) = 1$이라 하자. 위수의 (8)에 의해 $\gcd(x, a) = 1$, $\gcd(x, b) = 1$이다. 위수의 (4)에 의해 $\operatorname{ord}_a(x) \mid \varphi(a)$이고 $c = \varphi(a) \cdot l$이므로 $\varphi(a) \mid c$이며, [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $\operatorname{ord}_a(x) \mid c$이다. 위수의 (2)에 의해 $x^c \equiv 1 \pmod a$이다. 같은 이유로 $c = \varphi(b) \cdot k$에서 $x^c \equiv 1 \pmod b$이다. 위수의 (8)에 의해 $x^c \equiv 1 \pmod n$이고, 위수의 (1)에 의해 $\operatorname{ord}_n(x) \le c$이다. $c \ge 1$이므로 (Z7)에 의해 $c < c + c = \varphi(n)$이다.

법 $n$의 원시근 $g$가 있다면 $\gcd(g, n) = 1$이고 $\operatorname{ord}_n(g) = \varphi(n)$인데, 위 문단에 의해 $\operatorname{ord}_n(g) < \varphi(n)$이어서 (Z5)에 어긋난다. 따라서 원시근은 없다.

**(2)** 거듭제곱의 (5)를 소수 $2$에 쓰면 $n = 2^r m$이고 $2 \nmid m$인 $0$ 이상인 정수 $r$과 자연수 $m$이 있다. 짝수와 홀수에서 받아들인 사실에 의해 $m$은 홀수이다.

$m = 1$인 경우. $n = 2^r$이다. $r = 0, 1, 2$이면 $n = 1, 2, 4$이므로 (i)이고, 그렇지 않으면 (Z5)와 (Z1)에 의해 $r \ge 3$이므로 (iv)이다.

$m \ne 1$인 경우. $m \ge 1$이므로 (Z5)와 (Z1)에 의해 $m \ge 2$이고, [[prime-factorization-exists|소인수분해의 존재]]에 의해 $m = q_1 q_2 \cdots q_t$($t \ge 1$)인 소수 $q_1, \dots, q_t$가 있다. $q = q_1$로 두면 [[finite-product|유한 곱]]의 (P4)에 의해 $q \mid m$이다. $q = 2$이면 $2 \mid m$이 되어 어긋나므로 $q$는 홀수인 소수이다. 거듭제곱의 (5)를 소수 $q$와 $m$에 쓰면 $m = q^s m'$이고 $q \nmid m'$인 $0$ 이상인 정수 $s$와 자연수 $m'$이 있고, $q^1 \mid m$이므로 같은 (5)에 의해 $1 \le s$이다. $m'$이 짝수라면 $m' = 2e$이고 $m = 2(q^s e)$가 되어 $m$이 홀수라는 것에 어긋나므로 $m'$은 홀수이다. 거듭제곱의 (2)에 의해 $q^s \ge q \ge 3$이다(홀수인 소수 $q$는 $q \ge 2$이고 $q \ne 2$이므로 (Z5)와 (Z1)에 의해 $q \ge 3$).

- $m' \ne 1$이라 하자. $m' \ge 2$이고, $m' = 2$는 짝수이므로 $m' \ne 2$이어서 (Z5)와 (Z1)에 의해 $m' \ge 3$이다. $a = q^s$, $b = 2^r m'$로 두면 $n = ab$이다. 거듭제곱의 (2)에 의해 $2^r \ge 1$이므로 (Z3)에 의해 $b \ge m' \ge 3$이다. $q \mid b$라면 [[euclids-lemma|유클리드 보조정리]]의 1에 의해 $q \mid 2^r$이거나 $q \mid m'$이다. $q \mid m'$은 위와 어긋나고, $q \mid 2^r$이면 $q$는 $2^r$의 양의 약수이므로 거듭제곱의 (3)에 의해 $q = 2^j$($0 \le j \le r$)이고, $q \ne 1$이므로 $j \ge 1$이며 거듭제곱의 (2)에 의해 $2 \mid q$이다. 그러면 $2$는 소수 $q$의 양의 약수이므로 $2 = q$가 되어 어긋난다. 따라서 $q \nmid b$이고, 거듭제곱의 (4)에 의해 $\gcd(q^s, b) = 1$이다. 곧 (v)이다.
- $m' = 1$이라 하자. $n = 2^r q^s$이다. $r = 0$이면 $n = q^s$이므로 (ii)이고, $r = 1$이면 $n = 2q^s$이므로 (iii)이다. 그렇지 않으면 $r \ge 2$이다. $a = 2^r$, $b = q^s$로 두면 $n = ab$이고, 거듭제곱의 (2)에 의해 $a \ge 2^2 = 4 \ge 3$이며 $b \ge 3$이다. 보조 사실 (나)에 의해 $2 \nmid q^s$이므로 거듭제곱의 (4)를 소수 $2$에 쓰면 $\gcd(2^r, q^s) = 1$이다. 곧 (v)이다.

**(3)** (i), (ii), (iii) 가운데 하나를 만족한다고 하자. $n = 1, 2, 4$이면 [[no-primitive-root-modulo-power-of-two|2의 거듭제곱 법의 원시근]]의 (3)에 의해 원시근이 있다($1$, $1$, $3$). (ii)이면 [[primitive-roots-modulo-odd-prime-powers|홀수인 소수의 거듭제곱 법의 원시근]]의 (2)에 의해, (iii)이면 그 항목의 (3)에 의해 원시근이 있다.

거꾸로 (i), (ii), (iii)을 하나도 만족하지 않는다고 하자. (2)에 의해 $n$은 (iv)나 (v)를 만족한다. (iv)이면 2의 거듭제곱 법의 원시근의 (2)에 의해, (v)이면 (1)에 의해 법 $n$의 원시근이 없다. 따라서 원시근이 있으면 (i), (ii), (iii) 가운데 하나를 만족한다.

마지막 문장은 [[primitive-root-modulo-n|법 n의 원시근]]의 (2)이다.
:::

## 예시와 반례

:::example[법 162와 법 81]
$162 = 2 \cdot 81 = 2 \cdot 3^4$이고 $3$은 홀수인 소수이므로($3$의 양의 약수 $d \le 3$ 가운데 $2$는 $3 = 2 \cdot 1 + 1$이어서 $3$을 나누지 않는다) (2)의 (iii)이고 (3)에 의해 원시근이 있습니다. 실제로 $5$가 그 하나입니다. 법 $81$에서 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $\varphi(81) = 27 \cdot 2 = 54$입니다. $54 = 2 \cdot 3 \cdot 3 \cdot 3$이므로 $54$의 소인수는 [[euclids-lemma|유클리드 보조정리]]의 2에 의해 $2$나 $3$을 나누고, 그 양의 약수이면서 $1$이 아니므로 $2$이거나 $3$입니다. $54 = 2 \cdot 27 = 3 \cdot 18$이므로 [[primitive-root-test|원시근 판정법]]의 (2)에 의해 $5^{27}$과 $5^{18}$이 $1$과 합동이 아님을 보면 됩니다. 계산하면 $5^{27} \equiv 80$, $5^{18} \equiv 55 \pmod{81}$이어서 $5$는 법 $81$의 원시근이고, 홀수이므로 [[primitive-roots-modulo-odd-prime-powers|홀수인 소수의 거듭제곱 법의 원시근]]의 (3)에 의해 법 $162$의 원시근입니다.
:::

:::counterexample[법 45에서 2의 위수]
$45 = 9 \cdot 5$이고 $9 = 3^2$입니다. $3$은 $2$로, $5$는 $2, 3, 4$로 나누어떨어지지 않으므로([[division-theorem|나눗셈 정리]]) 둘 다 소수이고, $3 \nmid 5$이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $\gcd(9, 5) = 1$입니다. $9 \ge 3$, $5 \ge 3$이므로 (2)의 (v)입니다. [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $\varphi(9) = 6$, $\varphi(5) = 4$이고, [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)에 의해 $\varphi(45) = 24$입니다. (1)의 $c$는 $12$입니다. 그래서 $45$와 서로소인 모든 수의 $12$제곱이 법 $45$로 $1$과 합동이고 원시근이 없습니다. $45$가 홀수라는 것만으로는 원시근이 있다고 할 수 없는 예입니다. 예를 들어 $2^{12} = 4096 = 45 \cdot 91 + 1$이고, $12 = 2 \cdot 2 \cdot 3$의 소인수는 [[euclids-lemma|유클리드 보조정리]]의 2에 의해 $2$와 $3$뿐이고, $12 = 2 \cdot 6 = 3 \cdot 4$에서 $2^6 = 64 \equiv 19$와 $2^4 = 16$이 $1$과 합동이 아니므로 [[primitive-root-test|원시근 판정법]]의 (1)에 의해 $\operatorname{ord}_{45}(2) = 12$입니다.
:::

## 확인 질문

:::check[법 $100$에는 원시근이 있는가?]
없습니다. $100 = 4 \cdot 25$이고 $4 \ge 3$, $25 \ge 3$이며, $25 = 5^2$이고 $5 \nmid 4$이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $\gcd(4, 25) = 1$입니다. (2)의 (v)이므로 (1)에 의해 원시근이 없습니다. $\varphi(100) = 2 \cdot 20 = 40$이고, 서로소인 모든 수의 $20$제곱이 $1$과 합동입니다.
:::

:::check[$2p^k$ 꼴이 아닌 짝수 가운데 원시근이 있는 법은 무엇인가?]
$2$와 $4$뿐입니다. 짝수 $n$이 (3)에 의해 원시근을 가지려면 (2)의 (i), (ii), (iii) 가운데 하나여야 합니다. (ii)의 $p^k$는 보조 사실 (나)처럼 홀수이므로 짝수가 아니고, (iii)은 $2p^k$ 꼴이며, (i)에서 짝수는 $2$와 $4$입니다.
:::
