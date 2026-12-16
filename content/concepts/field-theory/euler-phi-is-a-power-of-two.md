---
title: φ(n) 이 2의 거듭제곱인 n
title_en: Integers n with φ(n) a Power of Two
aliases: [오일러 피 함수가 2의 거듭제곱인 수, phi(n) is a power of 2, totient a power of two]
kind: theorem
field: field-theory
msc: ["11A25", "11A41"]
level: undergrad
summary: "자연수 n 에서 오일러 피 함수의 값 φ(n) 이 2 의 거듭제곱인 것은 정확히 n 을 나누는 홀수인 소수가 모두 페르마 소수이고 그 제곱은 n 을 나누지 않을 때이다. 소수 p 에서 p − 1 이 2 의 거듭제곱인 것은 정확히 p 가 2 이거나 페르마 소수일 때이다."
requires: [even-and-odd, strong-induction, prime-number, well-ordering-principle, divisibility, divisibility-is-transitive, greatest-common-divisor, euclids-lemma, prime-power-divisors, squarefree-number, quadratic-residue, moduli-with-primitive-roots, euler-phi-function, euler-phi-is-multiplicative, euler-phi-of-prime-power, fermat-prime]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Digression 5.3.14 다음의 정다각형 문단 (p.82)"
    checked: original
    note: "출처(p.82)는 정 n각형을 작도할 수 있는 것이 정확히 'n = 2^r p_1 ⋯ p_k for some r, k ≥ 0 and distinct Fermat primes p_1, …, p_k' 일 때라고 증명 없이 적는다. 이 항목은 그 n 의 꼴을 φ(n) 이 2 의 거듭제곱이라는 조건과 잇고, 곱으로 쓰는 대신 n 을 나누는 홀수인 소수마다의 조건으로 진술한다((1)의 (ii)). 같은 문단이 소수 p 에 대해 'So p − 1 is a power of 2, that is, p is a Fermat prime' 이라고 적는 것은 (2)의 한 방향이다."
  - ref: stein-elementary-number-theory
    loc: "2.5.2절 Existence of Primitive Roots, Example 2.5.13, p.43"
    checked: original
    note: "Example 2.5.13(p.43)은 원시근의 개수로 ϕ(ϕ(17)) = ϕ(16) = 2^4 − 2^3 = 8 과 ϕ(ϕ(9)) = ϕ(6) = 2 를 계산한다. 앞의 것은 (2)의 소수 17 에서 p − 1 = 16 이 2 의 거듭제곱인 것과 같은 값이고, 뒤의 것은 반례 '$n = 9$와 $n = 7$'의 φ(9) = 6 과 같은 값이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Judson 역사 노트 대조, φ 판정의 n = 1, 2, 4 경계와 3 ≤ n ≤ 20 의 표 다시 셈, 부분군 근거의 번호). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
오일러 피 함수 $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이고, 정수의 거듭제곱 $p^j$($j$는 $0$ 이상인 정수, $p^0 = 1$)와 나누어떨어짐은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]와 [[divisibility|나누어떨어짐]]의 것이며, 페르마 소수는 [[fermat-prime|페르마 소수]]의 것이다. 소수 $p$에 대하여 $p^2 = p \cdot p$이다. 홀수인 소수는 [[moduli-with-primitive-roots|원시근이 있는 법]]에서처럼 $2$가 아닌 소수이고, 아래 증명의 (가)에 의해 이것은 홀수이고 소수인 자연수와 같다. $n$은 자연수이다.

1. (판정) 다음 두 조건은 서로 동치이다.
   - (i) $\varphi(n) = 2^j$인 $0$ 이상인 정수 $j$가 있다.
   - (ii) $n$을 나누는 모든 홀수인 소수 $p$에서 $p^2 \nmid n$이고 $p$는 페르마 소수이다.
2. (소수) $p$가 소수이면 $\varphi(p) = p - 1$이고, $p - 1 = 2^j$인 $0$ 이상인 정수 $j$가 있는 것은 정확히 $p = 2$이거나 $p$가 페르마 소수일 때이다.
:::

:::english
Euler's phi function $\varphi$ is as in "Euler's Phi Function", the integer power $p^j$ ($j$ a nonnegative integer, $p^0 = 1$) and divisibility are as in "Powers of a Prime and Their Divisors" and "Divisibility", and Fermat primes are as in "Fermat Primes". For a prime $p$, $p^2 = p \cdot p$. An odd prime is, as in "Moduli with Primitive Roots", a prime other than $2$; by (a) in the proof below, these are exactly the natural numbers that are odd and prime. Let $n$ be a natural number.

1. (Criterion) The following two conditions are equivalent.
   - (i) $\varphi(n) = 2^j$ for some nonnegative integer $j$.
   - (ii) For every odd prime $p$ dividing $n$, $p^2 \nmid n$ and $p$ is a Fermat prime.
2. (Primes) If $p$ is prime, then $\varphi(p) = p - 1$, and $p - 1 = 2^j$ for some nonnegative integer $j$ if and only if $p = 2$ or $p$ is a Fermat prime.
:::

## 직관

$n$을 소수의 거듭제곱들로 쪼개면 $\varphi(n)$은 조각마다의 값 $\varphi(p^e) = p^{e-1}(p - 1)$을 곱한 것입니다. 곱이 $2$의 거듭제곱이려면 조각마다 $2$의 거듭제곱이어야 합니다. $p = 2$인 조각은 $2^{e-1}$이라 늘 괜찮습니다. 홀수인 소수 $p$의 조각에서는 $p^{e-1}$이 홀수인 소수 $p$로 나누어떨어지면 안 되므로 $e = 1$이어야 하고, 남은 $p - 1$이 $2$의 거듭제곱이어야 합니다. $p - 1 = 2^m$은 $p = 2^m + 1$이라는 뜻이고, [[fermat-prime|페르마 소수]]의 (1)에 의해 이런 소수는 정확히 페르마 소수입니다.

말로 하면 (ii)는 "$n$은 $2$의 거듭제곱에 서로 다른 페르마 소수 몇 개를 곱한 수"라는 뜻입니다. 이 항목은 곱을 늘어놓는 대신 $n$을 나누는 홀수인 소수마다 조건을 거는 꼴로 진술합니다. $n = 1$이나 $n = 2^a$처럼 홀수인 소인수가 없으면 (ii)는 따질 것이 없어 참이고, 실제로 $\varphi(1) = 1 = 2^0$, $\varphi(2^a) = 2^{a-1}$입니다.

## 증명

:::idea
(i)에서 (ii)로는, 홀수인 소수 $p$가 $n$을 나누면 $n = p^r m$($p \nmid m$)으로 쓰고 $\varphi(n) = p^{r-1}(p - 1)\varphi(m)$의 약수 $p^{r-1}(p - 1)$이 $2$의 거듭제곱이어야 한다는 데서 $r = 1$과 $p - 1 = 2^i$를 얻는다. (ii)에서 (i)로는, $n$의 소인수 하나를 떼어 낸 몫에 대한 강한 귀납이다.
:::

:::hint
$2^j$의 양의 약수는 $2^i$ 꼴뿐이다([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)). 홀수인 소수는 $2^i$를 나눌 수 없다.
:::

:::hint
(ii)에서 (i)로 갈 때, $n = q^r m$이고 $q \nmid m$이면 $m$도 (ii)를 만족하고 $m < n$이다.
:::

:::proof
아래에서 "거듭제곱의 ($k$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($k$), "피 함수의 ($k$)", "곱셈성의 ($k$)", "소수 거듭제곱의 ($k$)"는 차례로 [[euler-phi-function|오일러 피 함수]], [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]], [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 ($k$)이다. (Z1)–(Z3)은 [[prime-number|소수]]의 진술, (Z5)–(Z7)과 (L1)은 [[well-ordering-principle|정렬 원리]]의 진술의 것이고, 정수끼리의 합·차·곱이 정수라는 것과 모든 정수가 짝수이거나 홀수이며 둘 다인 정수는 없다는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실이다.

먼저 두 가지 작은 사실을 보인다.

- (가) 소수 $q$가 $q \ne 2$이면, 곧 홀수인 소수이면, $q$는 홀수이고 $q \ge 3$이다. $q$가 짝수이면 $q = 2a$인 정수 $a$가 있어 $2 \mid q$이고, $2$는 $q$의 양의 약수이므로 소수의 정의에 의해 $2 = 1$이거나 $2 = q$이다. 둘 다 아니므로 $q$는 짝수가 아니고 홀수이다. 거듭제곱의 (2)에 의해 $q \ge 2$이고 $q \ne 2$이므로 (Z5)에 의해 $q > 2$, (Z1)에 의해 $q \ge 3$이다. 거꾸로 홀수이고 소수인 자연수는 $2 = 2 \cdot 1$이 짝수이므로 $2$가 아니다.
- (나) 홀수인 소수 $p$는 $0$ 이상인 어떤 정수 $i$에 대해서도 $2^i$를 나누지 않는다. $p \mid 2^i$이면 $p$는 $2^i$의 양의 약수이므로 거듭제곱의 (3)을 소수 $2$에 쓰면 $p = 2^{i'}$인 $0$ 이상인 정수 $i'$이 있고, $p$가 소수이므로 거듭제곱의 (6)에 의해 $i' = 1$, 곧 $p = 2$이다. 이것은 $p$가 $2$가 아닌 소수라는 것과 어긋난다.

**1. (i)에서 (ii)로.** $\varphi(n) = 2^j$라 하고, $p$가 $n$을 나누는 홀수인 소수라 하자. 거듭제곱의 (5)에 의해 $n = p^r \cdot m$이고 $p \nmid m$인 $0$ 이상인 정수 $r$과 자연수 $m$이 있고, $p^1 = p \mid n$이므로 같은 (5)에 의해 $r \ge 1$이다. 거듭제곱의 (4)를 $b = m$에 쓰면 $\gcd(p^r, m) = 1$이고, 거듭제곱의 (1)의 (iv)에 의해 $p^r$은 자연수이다. 곱셈성의 (3)과 소수 거듭제곱의 (3)에 의해
$$
\begin{aligned}
2^j = \varphi(n) &= \varphi(p^r)\,\varphi(m) \\
&= p^{r-1}(p - 1)\,\varphi(m)
\end{aligned}
$$
이다. $d = p^{r-1}(p - 1)$로 두면 $\varphi(m)$이 정수이므로 $d \mid 2^j$이다. (가)에 의해 $p - 1 \ge 2$이고 거듭제곱의 (2)에 의해 $p^{r-1} \ge 1$이므로 (Z3)에 의해 $d \ge 2 > 0$이다. 따라서 $d$는 $2^j$의 양의 약수이고, 거듭제곱의 (3)에 의해 $d = 2^i$인 $0$ 이상인 정수 $i$가 있다.

$r \ge 2$라고 하자. 그러면 $r - 1 \ge 1$이므로 거듭제곱의 (2)에 의해 $p \mid p^{r-1}$이고, $d = p^{r-1}(p - 1)$이므로 $p^{r-1} \mid d$이다. [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $p \mid d = 2^i$이고, 이것은 (나)와 어긋난다. 따라서 (Z5), (Z1)과 $r \ge 1$에 의해 $r = 1$이다. 거듭제곱의 (5)에 의해 $p^2 \mid n$인 것은 정확히 $2 \le r$일 때이므로 $p^2 \nmid n$이다.

$r = 1$이므로 $p^{r-1} = p^0 = 1$이고 $p - 1 = d = 2^i$이다. $p - 1 \ge 2 > 1 = 2^0$이므로 $i \ne 0$이고(거듭제곱의 (2)의 "$p^j = p^r$이면 $j = r$"), $i$는 자연수이다. 따라서 $p = 2^i + 1$은 자연수 $i$에 대한 $2^i + 1$ 꼴의 소수이고, [[fermat-prime|페르마 소수]]의 (1)에 의해 페르마 소수이다. $p$는 $n$을 나누는 아무 홀수인 소수였으므로 (ii)가 성립한다.

**1. (ii)에서 (i)로.** 자연수 $n$마다 명제 $R_n$을 "$n$이 (ii)를 만족하면 $\varphi(n) = 2^j$인 $0$ 이상인 정수 $j$가 있다"로 두고, 모든 자연수 $n$에서 $R_n$이 참임을 [[strong-induction|강한 귀납법]]($m = 1$, $r = 0$)으로 보인다.

기초 단계. 피 함수의 (3)에 의해 $\varphi(1) = 1 = 2^0$이므로 $R_1$이 참이다.

귀납 단계. $k \ge 1$이고 $R_1, \dots, R_k$가 모두 참이라 하자. $N = k + 1$로 두고 $N$이 (ii)를 만족한다고 하자. $N \ge 2$이므로 [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)에 의해 $N$을 나누는 소수 $q$가 있다. 거듭제곱의 (5)에 의해 $N = q^r \cdot m$이고 $q \nmid m$인 $0$ 이상인 정수 $r$과 자연수 $m$이 있고, $q \mid N$이므로 $r \ge 1$이다.

- $m < N$이다. 거듭제곱의 (2)에 의해 $q^r \ge q \ge 2$이고 $m \ge 1 > 0$이므로 (Z3)에 의해 $N = q^r m \ge 2m = m + m > m$이다((Z7), (Z6)). 따라서 $1 \le m \le k$이다((Z1)).
- $m$은 (ii)를 만족한다. $p$가 $m$을 나누는 홀수인 소수이면 $m \mid N$이므로 나누어떨어짐의 추이성에 의해 $p \mid N$이고, (ii)에 의해 $p$는 페르마 소수이다. 또 $p^2 \mid m$이면 같은 추이성에 의해 $p^2 \mid N$이 되어 (ii)와 어긋나므로 $p^2 \nmid m$이다.

귀납 가정 $R_m$에 의해 $\varphi(m) = 2^{j'}$인 $0$ 이상인 정수 $j'$이 있다. 거듭제곱의 (4)에 의해 $\gcd(q^r, m) = 1$이므로, 곱셈성의 (3)과 소수 거듭제곱의 (3)에 의해 $\varphi(N) = q^{r-1}(q - 1) \cdot 2^{j'}$이다.

- $q = 2$이면 $\varphi(N) = 2^{r-1} \cdot 1 \cdot 2^{j'} = 2^{r - 1 + j'}$이다(거듭제곱의 (1)의 (ii)).
- $q \ne 2$이면 $q$는 $N$을 나누는 홀수인 소수이다. (ii)에 의해 $q^2 \nmid N$이므로 거듭제곱의 (5)에 의해 $r < 2$이고, $r \ge 1$이므로 $r = 1$이다((Z1), (Z5)). 또 $q$는 페르마 소수이므로 $q = 2^{2^s} + 1$인 $0$ 이상인 정수 $s$가 있고, $q - 1 = 2^{2^s}$이다. 따라서 $\varphi(N) = q^0 \cdot 2^{2^s} \cdot 2^{j'} = 2^{2^s + j'}$이다.

어느 경우에도 $R_N$, 곧 $R_{k+1}$이 참이다. 강한 귀납법에 의해 모든 자연수 $n$에서 $R_n$이 참이다.

**2.** $p$가 소수이면 피 함수의 (4)에 의해 $\varphi(p) = p - 1$이다. $p = 2$이면 $p - 1 = 1 = 2^0$이다. $p$가 페르마 소수이면 $p = 2^{2^k} + 1$인 $0$ 이상인 정수 $k$가 있으므로 $p - 1 = 2^{2^k}$이다. 거꾸로 $p - 1 = 2^j$이고 $p \ne 2$라 하자. (가)에 의해 $p \ge 3$이므로 $2^j = p - 1 \ge 2 > 1 = 2^0$이고, 거듭제곱의 (2)에 의해 $j \ne 0$이어서 $j$는 자연수이다. $p = 2^j + 1$은 소수이므로 페르마 소수의 (1)에 의해 $p$는 페르마 소수이다.
:::

## 예시와 반례

:::example[$n = 60$]
$60 = 2^2 \cdot 3 \cdot 5$입니다. 홀수인 소수 $p$가 $60$을 나누면 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $p$는 $2^2$, $3$, $5$ 가운데 하나를 나누고, 증명의 (나)에 의해 $p \nmid 2^2$이므로 $p$는 소수 $3$이나 $5$의 양의 약수입니다. $p \ne 1$이므로 소수의 정의에 의해 $p = 3$이거나 $p = 5$이고, 따라서 $60$을 나누는 홀수인 소수는 $3$과 $5$입니다. $3$과 $5$는 [[fermat-prime|페르마 소수]]의 (3)에 의해 페르마 소수이고, $60 = 6 \cdot 9 + 6$, $60 = 2 \cdot 25 + 10$이므로 $9 \nmid 60$, $25 \nmid 60$입니다([[quadratic-residue|이차잉여]]의 (8)의 (i)). 따라서 (1)에 의해 $\varphi(60)$은 $2$의 거듭제곱입니다.

직접 세어도 같습니다. $\gcd(4, 15) = 1$, $\gcd(3, 5) = 1$이므로 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)과 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $\varphi(60) = \varphi(4)\,\varphi(3)\,\varphi(5) = 2 \cdot 2 \cdot 4 = 16 = 2^4$입니다.
:::

:::counterexample[$n = 9$와 $n = 7$]
(ii)의 두 조건은 어느 것도 뺄 수 없습니다. $n = 9 = 3^2$에서 $3$은 페르마 소수이지만 $3^2 \mid 9$이고, $\varphi(9) = 3 \cdot 2 = 6$입니다. $n = 7$에서 $7$은 소수이고($3^2 = 9 > 7$, $7 = 3 \cdot 2 + 1$, [[quadratic-residue|이차잉여]]의 (8)) $7^2 \nmid 7$이지만, $7 - 1 = 6$이므로 $\varphi(7) = 6$입니다. $6$은 $2$의 거듭제곱이 아닙니다. $2^2 = 4 < 6 < 8 = 2^3$이고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 $j \le 2$이면 $2^j \le 4$, $j \ge 3$이면 $2^j \ge 8$이기 때문입니다. 그래서 $n = 9$와 $n = 7$은 (i)을 만족하지 않고, $7 \ne 2$이므로 (2)에 의해 $7$은 페르마 소수가 아닙니다.
:::

## 확인 질문

:::check[$n = 85$에서 $\varphi(n)$은 $2$의 거듭제곱인가?]
그렇습니다. $85 = 5 \cdot 17$이고 $5$와 $17$은 페르마 소수입니다([[fermat-prime|페르마 소수]]의 (3)). 소수 $p$가 $85$를 나누면 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid 5$이거나 $p \mid 17$이고, $p \ne 1$이므로 $p = 5$이거나 $p = 17$입니다. 따라서 $85$를 나누는 홀수인 소수는 이 둘뿐이고, $85 = 3 \cdot 25 + 10$이므로 $25 \nmid 85$, $289 > 85$이므로 $17^2 \nmid 85$입니다(양의 약수는 $85$ 이하). (1)에 의해 $\varphi(85)$는 $2$의 거듭제곱이고, 실제로 $\varphi(85) = \varphi(5)\,\varphi(17) = 4 \cdot 16 = 64 = 2^6$입니다.
:::

:::check[$n = 75$에서는 어떤가?]
$2$의 거듭제곱이 아닙니다. $75 = 3 \cdot 5^2$이므로 $5$는 $75$를 나누는 홀수인 소수이고 $5^2 \mid 75$이어서 (ii)가 성립하지 않습니다. (1)에 의해 (i)도 성립하지 않습니다. 실제로 $\varphi(75) = \varphi(3)\,\varphi(25) = 2 \cdot 20 = 40$이고, $40 = 5 \cdot 8$은 홀수인 소수 $5$로 나누어떨어지므로 증명의 (나)에 의해 $2^j$가 될 수 없습니다.
:::
