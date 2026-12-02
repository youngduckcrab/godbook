---
title: 원시근 판정법
title_en: Primitive Root Test
aliases: [위수 판정법, 원시근인지 판정하기, primitive root test, order test]
kind: theorem
field: number-theory
msc: ["11A07"]
level: undergrad
summary: 법 n과 서로소인 정수 g가 gᵉ ≡ 1 (mod n)을 만족할 때, 법 n에서 g의 위수가 e인 것은 e의 모든 소인수 ℓ에 대하여 e = ℓm이라 하면 gᵐ ≢ 1 (mod n)일 때이다. 특히 g가 법 n의 원시근인 것은 φ(n)의 모든 소인수 ℓ에 대하여 φ(n) = ℓm이라 하면 gᵐ ≢ 1 (mod n)일 때이다.
requires: [divisibility, prime-number, well-ordering-principle, finite-product, prime-factorization-exists, integer-cancellation, greatest-common-divisor, euclids-lemma, division-theorem, congruence-modulo-n, congruence-arithmetic, coprime-to-modulus, euler-phi-function, laws-of-exponents-for-integers, subset-of-finite-set, order-modulo-n, primitive-root-modulo-n]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "2.5.4절 Computing Primitive Roots, 첫 문단과 Algorithm 2.5.16 (Primitive Root)과 그 Proof, p.44; 3.2.2절 Realistic Diffie-Hellman Example, Proposition 3.2.4 와 그 증명, 그 뒤 문단, pp.54–55; 2.5절, SAGE Example 2.5.2, p.40"
    checked: original
    note: "출처 Algorithm 2.5.16 은 소수 p 와 p − 1 의 소인수 p_1, …, p_r 에 대하여 '모든 p_i 에서 a^{(p−1)/p_i} ≢ 1 (mod p) 이면 a 는 (Z/pZ)* 의 생성원'이라는 판정으로 가장 작은 원시근을 찾고, 그 Proof 에서 a 의 위수 d = (p − 1)/n 에 대해 a 가 생성원이 아니면 n 의 소인수 p_i 가 있어 a^{(p−1)/p_i} ≡ 1 이 된다고 보이며 역은 한 문장으로 적는다. 이 사이트는 법을 소수에 한정하지 않고 자연수 n 과 φ(n) 으로 진술하고((2)), 그 바탕으로 g^e ≡ 1 인 임의의 지수 e 에 대한 위수 판정 (1)을 둔다. 출처의 'n | p − 1 이고 n > 1 이면 n 의 소인수 p_i 가 있다'는 이 사이트에서 소인수분해의 존재로 보이고, 나눗셈 기호 (p − 1)/p_i 대신 φ(n) = ℓ·m 의 m 을 쓴다. 출처 Proposition 3.2.4(p.54)는 (p − 1)/2 도 소수인 소수 p 에서 원소의 위수가 1, 2, (p − 1)/2, p − 1 가운데 하나라고 하고, 그 뒤 문단(p.55)이 '2 의 위수가 p − 1 이 아니면 (p − 1)/2 이고 −2 의 위수가 p − 1'이라고 적는다. (2)를 φ(n) = 2q (q 소수)에 쓰면 확인할 거듭제곱이 g² 과 g^q 둘이 되는데, 이것은 그 문단과 같은 판정이다. 예시 '법 37에서 2의 위수'와 반례 '법 37에서 6의 위수'는 출처 2.6절 연습문제 2.32(p.47, 2 가 원시근인 소수 p < 1000 의 비율을 구한다)와 같은 종류의 계산이고, 출처의 Algorithm 2.5.16 을 손으로 한 번 돌린 것이다. 확인 질문 '(1)의 가정 $g^e \\equiv 1 \\pmod n$을 빼면 어떤 예에서 결론이 틀리는가?'의 ord_5(2) = 4 는 출처 SAGE Example 2.5.2(p.40)가 법 5 의 가장 작은 원시근을 2 로 내는 것과 같은 사실이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(법 23 의 원시근 수와 2 의 위수 11, 법 21 재계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$이 자연수이고 $g$가 $\gcd(g, n) = 1$인 정수라 하자. $\operatorname{ord}_n$은 [[order-modulo-n|법 n에서의 위수]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], 원시근은 [[primitive-root-modulo-n|법 n의 원시근]]의 것이고, 정수의 거듭제곱 $g^m$($m$은 $0$ 이상인 정수)은 법 n에서의 위수의 것이다. "자연수 $e$의 소인수"는 $e$를 나누는 [[prime-number|소수]]이다. 소수 $\ell$이 자연수 $e$를 나누면 $e = \ell \cdot m$인 정수 $m$은 [[integer-cancellation|소거 법칙]]에 의해 하나뿐이고 자연수이다.

1. (위수 판정) $e$가 자연수이고 $g^e \equiv 1 \pmod n$이라 하자. $\operatorname{ord}_n(g) = e$인 것은 정확히 다음이 성립할 때이다: $e$의 모든 소인수 $\ell$에 대하여, $e = \ell \cdot m$인 자연수 $m$에서 $g^m \not\equiv 1 \pmod n$이다.
2. (원시근 판정) $g$가 법 $n$의 원시근인 것은 정확히 다음이 성립할 때이다: $\varphi(n)$의 모든 소인수 $\ell$에 대하여, $\varphi(n) = \ell \cdot m$인 자연수 $m$에서 $g^m \not\equiv 1 \pmod n$이다.
:::

:::english
Let $n$ be a natural number and let $g$ be an integer with $\gcd(g, n) = 1$. The order $\operatorname{ord}_n$ is that of the entry on the order modulo $n$, $\varphi$ is Euler's phi function, primitive roots are those of the entry on primitive roots modulo $n$, and the integer powers $g^m$ ($m$ an integer with $m \ge 0$) are those of the entry on the order modulo $n$. A "prime factor of a natural number $e$" is a prime dividing $e$. If a prime $\ell$ divides $e$, then the integer $m$ with $e = \ell \cdot m$ is unique by the cancellation law and is a natural number.

1. (Order test) Let $e$ be a natural number with $g^e \equiv 1 \pmod n$. Then $\operatorname{ord}_n(g) = e$ exactly when the following holds: for every prime factor $\ell$ of $e$, the natural number $m$ with $e = \ell \cdot m$ satisfies $g^m \not\equiv 1 \pmod n$.
2. (Primitive root test) $g$ is a primitive root modulo $n$ exactly when the following holds: for every prime factor $\ell$ of $\varphi(n)$, the natural number $m$ with $\varphi(n) = \ell \cdot m$ satisfies $g^m \not\equiv 1 \pmod n$.
:::

## 직관

$g^e \equiv 1$이면 위수는 $e$의 약수입니다. 위수가 $e$보다 작은 약수 $d$라면 $e = d \cdot t$($t \ge 2$)이고, $t$의 소인수 $\ell$ 하나를 잡으면 $d$는 $e$를 $\ell$로 나눈 몫 $m$을 나눕니다. 그러면 $g^m \equiv 1$이 됩니다. 그래서 $e$보다 작은 약수를 하나하나 확인하지 않고, $e$의 소인수 $\ell$마다 거듭제곱 $g^m$ 하나씩만 보면 됩니다((1)). 확인할 거듭제곱의 수는 $e$의 서로 다른 소인수의 수와 같습니다.

자물쇠의 비유를 들 수 있습니다. 위수가 $e$보다 작다는 것은 "$e$에서 소인수 하나를 덜어 낸 어느 지수에서 이미 $1$이 된다"는 것과 같으므로, 소인수마다 문 하나씩을 두드려 보면 충분합니다. 문이 하나라도 열리면($g^m \equiv 1$) 위수는 $e$가 아니고, 모두 닫혀 있으면 위수는 $e$입니다.

원시근은 위수가 $\varphi(n)$인 수이고 $g^{\varphi(n)} \equiv 1$은 늘 성립하므로, (1)에 $e = \varphi(n)$을 넣은 것이 (2)입니다. $n = 1$이나 $n = 2$이면 $\varphi(n) = 1$이어서 소인수가 없어 조건이 저절로 성립하고, 실제로 그때는 $\gcd(g, n) = 1$인 모든 $g$가 원시근입니다.

## 증명

:::idea
위수 $d$가 $e$를 나누므로 $e = d \cdot t$이다. $t = 1$이 아니면 $t$의 소인수 $\ell$이 있고, $e = \ell \cdot m$의 $m$은 $d$의 배수가 되어 $g^m \equiv 1$이다.
:::

:::hint
$t \ge 2$이면 소인수분해의 존재에 의해 $t$를 나누는 소수가 있다. 유한 곱의 각 인수는 곱을 나눈다.
:::

:::proof
아래에서 "위수의 ($k$)"는 [[order-modulo-n|법 n에서의 위수]]의 ($k$)이다. 진술 첫머리의 문장부터 보인다. 소수 $\ell$이 $\ell \mid e$이면 [[divisibility|나누어떨어짐]]의 정의에 의해 $e = \ell \cdot m$인 정수 $m$이 있다. $\ell \ne 0$이므로 $\ell \cdot m = \ell \cdot m'$이면 [[integer-cancellation|소거 법칙]]의 2에 의해 $m = m'$이다. $m \le 0$이면 [[prime-number|소수]]의 (Z2)에 의해 $e = \ell \cdot m \le 0$이어서 $e$가 자연수라는 것에 어긋나므로, [[well-ordering-principle|정렬 원리]]의 (Z5)에 의해 $m > 0$이고 $m$은 자연수이다.

**(1)** $d = \operatorname{ord}_n(g)$라 하자.

($\Rightarrow$) $d = e$라 하자. $e$의 소인수 $\ell$과 $e = \ell \cdot m$에서, 소수의 정의에 의해 $\ell \ge 2$이고 (Z1)에 의해 $m \ge 1$이므로 [[prime-number|소수]]의 (Z3)에 의해 $e = \ell m \ge 2m = m + m \ge m + 1 > m$이다((Z7), [[well-ordering-principle|정렬 원리]]의 (L3), (Z6)). $g^m \equiv 1 \pmod n$이라면 위수의 (1)에 의해 $d \le m$이어서 $e \le m$이 되는데, 이것은 $m < e$와 함께 성립할 수 없다((L1)). 따라서 $g^m \not\equiv 1 \pmod n$이다.

($\Leftarrow$) 조건이 성립한다고 하자. $g^e \equiv 1$이므로 위수의 (2)에 의해 $d \mid e$이고, 위의 문단과 같이 $e = d \cdot t$인 자연수 $t$가 있다. $t \ne 1$이라 하자. (Z1)에 의해 $t \ge 2$이고, [[prime-factorization-exists|소인수분해의 존재]]에 의해 $t = p_1 p_2 \cdots p_k$($k \ge 1$)인 소수 $p_1, \dots, p_k$가 있다. [[finite-product|유한 곱]]의 (P4)에 의해 $\ell = p_1$은 $t$를 나누므로 $t = \ell \cdot s$인 정수 $s$가 있다. 그러면 $e = d \cdot (\ell \cdot s) = \ell \cdot (d s)$이므로 $\ell$은 $e$의 소인수이고, 진술 첫머리의 유일성에 의해 $e = \ell \cdot m$의 $m$은 $ds$이다. $m$이 자연수이므로 $ds > 0$이고, $d > 0$이므로 $s > 0$이다((Z2)와 (Z5)). 위수의 (1)에 의해 $g^d \equiv 1$이고, [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (6)에 의해 $g^m = g^{ds} \equiv 1 \pmod n$이다. 이것은 조건에 어긋나므로 $t = 1$이고, $e = d \cdot 1 = d$이다.

**(2)** [[euler-phi-function|오일러 피 함수]]의 (2)에 의해 $\varphi(n)$은 자연수이다. 위수의 (4)에 의해 $d \mid \varphi(n)$이고 위수의 (2)에 의해 $g^{\varphi(n)} \equiv 1 \pmod n$이다. 원시근의 정의에 의해 $g$가 원시근인 것은 정확히 $\operatorname{ord}_n(g) = \varphi(n)$일 때이고, (1)을 $e = \varphi(n)$에 쓰면 이것은 정확히 (2)의 조건이 성립할 때이다.
:::

## 예시와 반례

:::example[법 37에서 2의 위수]
$2^5 = 32 \equiv -5$, $2^6 = 64 \equiv -10 \pmod{37}$이므로 $2^{12} \equiv 100 = 37 \cdot 2 + 26$, 곧 $2^{12} \equiv 26 \pmod{37}$입니다. 또 $2^{18} = 2^{12} \cdot 2^6 \equiv 26 \cdot (-10) = -260 = 37 \cdot (-7) - 1$이므로 $2^{18} \equiv -1$이고 $2^{36} = (2^{18})^2 \equiv 1 \pmod{37}$입니다. 각 단계는 [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (2), (3)과 [[congruence-arithmetic|합동의 계산]]의 (2), (5)입니다. $2^{36} - 1 = 37q$이면 $1 = 2 \cdot 2^{35} - 37q$이므로 $\gcd(2, 37) = 1$입니다.

$36 = 2 \cdot 2 \cdot 3 \cdot 3$이므로 $36$의 소인수 $\ell$은 [[euclids-lemma|유클리드 보조정리]]의 2에 의해 $2$나 $3$을 나누고, $\ell \ge 2$이고 $\ell$은 그 수의 양의 약수이므로 $\ell = 2$이거나 $\ell = 3$입니다($3 = 2 \cdot 1 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2 \nmid 3$). $36 = 2 \cdot 18 = 3 \cdot 12$이고 $2^{18} \equiv -1 \not\equiv 1$, $2^{12} \equiv 26 \not\equiv 1$이므로([[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)) (1)에 의해 $\operatorname{ord}_{37}(2) = 36$입니다.

[[order-modulo-n|법 n에서의 위수]]의 (4)에 의해 $36 \le \varphi(37)$이고, [[euler-phi-function|오일러 피 함수]]의 (1)과 (3)에 의해 $P_{37} \subseteq \{1, \dots, 36\}$이어서 $\varphi(37) \le 36$입니다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). 따라서 $\varphi(37) = 36$이고 $2$는 법 $37$의 원시근입니다. 이 계산은 $37$이 소수인지를 따로 확인하지 않고 얻은 것입니다.
:::

:::counterexample[법 37에서 6의 위수]
(1)에서 소인수 하나만 확인하면 틀릴 수 있습니다. $6^2 = 36 \equiv -1 \pmod{37}$이므로 $6^{18} = (6^2)^9 \equiv (-1)^9 = -1 \not\equiv 1$입니다. 소인수 $2$의 거듭제곱 $6^{18}$만 보면 $6$이 원시근처럼 보이지만, 소인수 $3$의 거듭제곱은 $6^{12} = (6^2)^6 \equiv (-1)^6 = 1$입니다. $1 = 6 \cdot 6^{11} - 37q$($6^{12} - 1 = 37q$)이므로 $\gcd(6, 37) = 1$이고, (2)의 조건이 $\ell = 3$에서 깨지므로 $6$은 법 $37$의 원시근이 아닙니다. 실제로 $6^4 \equiv 1$이고 $6^2 \not\equiv 1$이어서 $\operatorname{ord}_{37}(6) = 4$입니다.
:::

## 확인 질문

:::check[$\varphi(n) = 16$일 때 $\gcd(g, n) = 1$인 $g$가 법 $n$의 원시근인지 판정하려면 어떤 거듭제곱 하나를 보면 되는가?]
$g^8$입니다. $16 = 2 \cdot 2 \cdot 2 \cdot 2$이므로 [[euclids-lemma|유클리드 보조정리]]의 2에 의해 $16$의 소인수는 $2$뿐이고, $16 = 2 \cdot 8$입니다. (2)에 의해 $g$가 원시근인 것은 정확히 $g^8 \not\equiv 1 \pmod n$일 때입니다.
:::

:::check[(1)의 가정 $g^e \equiv 1 \pmod n$을 빼면 어떤 예에서 결론이 틀리는가?]
$n = 5$, $g = 2$, $e = 3$이 그런 예입니다. $3$의 소인수는 $3$뿐이고 $3 = 3 \cdot 1$이며 $2^1 = 2 \not\equiv 1 \pmod 5$이므로 조건은 성립합니다. 그러나 $2^3 = 8 \equiv 3 \not\equiv 1 \pmod 5$이어서 [[order-modulo-n|법 n에서의 위수]]의 (1)에 의해 $\operatorname{ord}_5(2) \ne 3$입니다(실제로는 $4$).
:::
