---
title: 2의 거듭제곱 법의 원시근
title_en: Primitive Roots Modulo Powers of Two
aliases: [법 2ⁿ에는 원시근이 없다, 법 8의 원시근, 법 4의 원시근, no primitive root modulo 2^n]
kind: theorem
field: number-theory
msc: ["11A07"]
level: undergrad
summary: 법 2ⁿ과 서로소인 수는 정확히 홀수이고 φ(2ⁿ) = 2ⁿ⁻¹이다. n ≥ 3이면 모든 홀수의 법 2ⁿ에서의 위수가 2ⁿ⁻²를 나누므로 법 2ⁿ의 원시근은 없고, 위수 2ⁿ⁻²는 5에서 이루어진다. 법 1과 법 2에서는 모든 홀수가, 법 4에서는 4로 나눈 나머지가 3인 수가 원시근이다.
requires: [even-and-odd, prime-number, well-ordering-principle, divisibility, division-theorem, greatest-common-divisor, congruence-modulo-n, congruence-is-an-equivalence-relation, prime-power-divisors, euler-phi-function, group-of-units-modulo-n, order-modulo-n, primitive-root-modulo-n, euler-phi-of-prime-power, binomial-lifting-modulo-prime-powers]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "2.5절 The Structure of (Z/pZ)*, Definition 2.5.1 뒤 둘째 문단, p.40; 2.5.2절 Existence of Primitive Roots, Example 2.5.10, Example 2.5.13 의 끝 문장, p.43; 2.6절, 연습문제 2.27, p.47; Answers and Hints, 2장의 27번, p.151; 2.5.1절 Polynomials over Z/pZ, 첫 문장, p.40"
    checked: original
    note: "출처 p.40 은 'there is no primitive root modulo the prime power 2³, and hence none mod 2ⁿ for n ≥ 3 (see Exercise 2.27)' 이라고 적고, Example 2.5.10(p.43)은 '(Z/8Z)* 의 네 원소는 모두 위수가 2 를 나누는데 ϕ(8) = 4' 로 법 8 을 보인다. 2.5.1절 첫 문장(p.40)도 x² − 1 이 Z/8Z 에서 네 근 1, 3, 5, 7 을 갖는다고 적는다. Example 2.5.13(p.43)의 끝 문장은 ϕ(ϕ(8)) = 2 > 0 인데도 법 8 의 원시근이 없다고 적는다. 일반 n 은 연습문제 2.27 (a)(p.47)로 두고, 그 답(p.151)은 법 8 을 다시 적은 뒤 'Prove that if ζ is a primitive root modulo 2ⁿ, for n ≥ 3, then the reduction of ζ mod 8 is a primitive root, a contradiction' 이라는 힌트만 준다. 이 힌트의 '법 8 로 줄인 것이 원시근' 은 법 2ⁿ 과 서로소인 수를 법 8 로 줄이는 것이 법 8 과 서로소인 수를 모두 내놓는다(줄이는 사상이 전사이다)는 것을 필요로 하는데, 답은 그것을 보이지 않는다. 이 사이트는 그 길을 따르지 않고 '법 pⁿ으로 올리는 보조정리' (6)의 x^{2^{n−2}} ≡ 1 (mod 2ⁿ) 로 위수의 상한을 바로 얻는다. (3)의 법 4 는 출처 Example 2.5.10(p.43)이 Theorem 2.5.8 이 거짓이 되는 법을 'a power of 2 bigger than 4' 라고 적는 것, 연습문제 2.29 의 답(p.151)이 원시근이 있는 법에 n = 4 를 넣는 것과 같은 경계를 다룬다. 반례 '법 4의 원시근'도 같은 경계이다. 출처 연습문제 2.27 (b)(p.47)는 (Z/2ⁿZ)* 가 −1 과 5 로 생성된다는 것을 묻는다. (2)의 ord_{2ⁿ}(5) = 2^{n−2} 는 그 5 를 다룬다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(예의 원시근 재계산, 출처의 n = 1, 2 누락 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $2^k$($2^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이고, $\varphi$는 [[euler-phi-function|오일러 피 함수]], $\operatorname{ord}_m$은 [[order-modulo-n|법 n에서의 위수]], 법 $m$의 원시근은 [[primitive-root-modulo-n|법 n의 원시근]], $U(m)$은 [[group-of-units-modulo-n|법 n의 단원군]]의 것이다. $2$는 소수이다(증명에서 보인다).

1. (서로소인 수) $n$이 자연수이면, 정수 $x$에 대하여 $\gcd(x, 2^n) = 1$인 것은 정확히 $x$가 홀수일 때이고, $\varphi(2^n) = 2^{n-1}$이다.
2. (원시근이 없다) $n \ge 3$인 정수 $n$과 홀수 $x$에 대하여 $\operatorname{ord}_{2^n}(x) \mid 2^{n-2}$이고 $\operatorname{ord}_{2^n}(x) \le 2^{n-2} < 2^{n-1} = \varphi(2^n)$이다. 따라서 법 $2^n$의 원시근은 없고 $U(2^n)$은 순환군이 아니다. 또 $\operatorname{ord}_{2^n}(5) = 2^{n-2}$이다.
3. (법 $1$, $2$, $4$) 모든 정수는 법 $1$의 원시근이고, 법 $2$의 원시근은 정확히 홀수이다. 정수 $g$가 법 $4$의 원시근인 것은 정확히 $g \equiv 3 \pmod 4$일 때이다. 따라서 $U(1)$, $U(2)$, $U(4)$는 순환군이다.
:::

:::english
For an integer $k \ge 0$ the integer power $2^k$ ($2^0 = 1$) is that of the entry on prime powers and their divisors; $\varphi$ is Euler's phi function, $\operatorname{ord}_m$ is the order modulo $m$, primitive roots modulo $m$ are those of the entry on primitive roots modulo $n$, and $U(m)$ is the group of units modulo $m$. The number $2$ is prime (shown in the proof).

1. (Coprime integers) If $n$ is a natural number, then for an integer $x$, $\gcd(x, 2^n) = 1$ exactly when $x$ is odd, and $\varphi(2^n) = 2^{n-1}$.
2. (No primitive root) For an integer $n \ge 3$ and an odd integer $x$, $\operatorname{ord}_{2^n}(x) \mid 2^{n-2}$ and $\operatorname{ord}_{2^n}(x) \le 2^{n-2} < 2^{n-1} = \varphi(2^n)$. Hence there is no primitive root modulo $2^n$, and $U(2^n)$ is not cyclic. Moreover, $\operatorname{ord}_{2^n}(5) = 2^{n-2}$.
3. (Moduli $1$, $2$, $4$) Every integer is a primitive root modulo $1$, and the primitive roots modulo $2$ are exactly the odd integers. An integer $g$ is a primitive root modulo $4$ exactly when $g \equiv 3 \pmod 4$. Hence $U(1)$, $U(2)$ and $U(4)$ are cyclic.
:::

## 직관

법 $2^n$과 서로소인 수는 홀수이고 그 수는 $2^{n-1}$개입니다. 원시근이 있으려면 어떤 홀수의 위수가 $2^{n-1}$이어야 합니다. 그런데 $n \ge 3$이면 모든 홀수가 $2^{n-2}$제곱에서 이미 $1$과 합동이 됩니다. 홀수의 제곱이 법 $8$로 $1$과 합동이고, 그 뒤 제곱할 때마다 법이 두 배로 늘어나도 $1$과의 합동이 이어지기 때문입니다. 그래서 위수는 많아야 $\varphi(2^n)$의 절반이고 원시근이 없습니다((2)).

칸이 $2^{n-1}$개인 둥근 길에 비유할 수 있습니다. 칸은 법 $2^n$으로 본 홀수, 출발점은 $1$, 한 걸음은 "$x$를 한 번 더 곱하기"입니다. 원시근은 출발점으로 돌아오기 전에 모든 칸을 밟는 걸음, 곧 $2^{n-1}$걸음 만에 처음 돌아오는 $x$입니다. $n \ge 3$이면 어떤 $x$로 걸어도 $2^{n-2}$걸음 안에 출발점으로 돌아오므로 그런 $x$가 없고, $x = 5$로 걸으면 정확히 $2^{n-2}$걸음이 걸립니다.

$n \ge 3$이라는 가정은 위수의 상한 $2^{n-2}$를 주는 올리는 보조정리의 (6)에서 쓰입니다. $n = 1, 2$에서는 $\varphi(2^n)$이 $1, 2$이고 원시근이 있습니다((3)).

## 증명

:::idea
홀수의 $2^{n-2}$제곱이 법 $2^n$으로 $1$과 합동이라는 올리는 보조정리의 (6)에서, 위수가 $2^{n-2}$를 나누어 $\varphi(2^n) = 2^{n-1}$보다 작음을 얻는다.
:::

:::hint
법 $2^n$과 서로소인 것은 $2$로 나누어떨어지지 않는 것, 곧 홀수이다.
:::

:::hint
법 $4$에서 위수는 $\varphi(4) = 2$를 나누므로 $1$이거나 $2$이다.
:::

:::proof
아래에서 (Z1)–(Z3)은 [[prime-number|소수]]의 진술, (Z5)–(Z7)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술의 것이고, 자연수 $k$의 양의 약수 $d$가 $1 \le d \le k$를 만족한다는 것은 소수의 진술에 있다. "위수의 ($k$)"는 [[order-modulo-n|법 n에서의 위수]]의 ($k$), "원시근의 ($k$)"는 [[primitive-root-modulo-n|법 n의 원시근]]의 ($k$), "거듭제곱의 ($k$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($k$)이다.

$2$의 양의 약수 $d$는 $1 \le d \le 2$이고 $d \ne 1$이면 (Z5)와 (Z1)에 의해 $d \ge 2$이므로 (L2)에 의해 $d = 2$이다. 따라서 $2$의 양의 약수는 $1$과 $2$뿐이고 $2$는 소수이다.

**(1)** [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (1)을 소수 $2$에 쓰면 $\gcd(x, 2^n) = 1$인 것은 정확히 $2 \nmid x$일 때이다. [[divisibility|나누어떨어짐]]과 [[even-and-odd|짝수와 홀수]]의 정의에 의해 $2 \mid x$인 것은 정확히 $x$가 짝수일 때이고, 짝수와 홀수에서 받아들인 사실(모든 정수는 짝수이거나 홀수이고 둘 다인 정수는 없다)에 의해 $2 \nmid x$인 것은 정확히 $x$가 홀수일 때이다. 소수의 거듭제곱의 오일러 피 함수의 (3)에 의해 $\varphi(2^n) = 2^{n-1}(2 - 1) = 2^{n-1}$이다.

**(2)** $x$가 홀수이므로 (1)에 의해 $\gcd(x, 2^n) = 1$이고 $\operatorname{ord}_{2^n}(x)$가 정해진다. [[binomial-lifting-modulo-prime-powers|법 pⁿ으로 올리는 보조정리]]의 (6)에 의해 $x^{2^{n-2}} \equiv 1 \pmod{2^n}$이므로 위수의 (2)에 의해 $\operatorname{ord}_{2^n}(x) \mid 2^{n-2}$이다. 거듭제곱의 (1)의 (iv)에 의해 $2^{n-2}$는 자연수이므로 $\operatorname{ord}_{2^n}(x)$는 그 양의 약수이고 $\operatorname{ord}_{2^n}(x) \le 2^{n-2}$이다. $n - 2 < n - 1$이므로 거듭제곱의 (2)에 의해 $2^{n-2} < 2^{n-1}$이고, (Z6)에 의해 $\operatorname{ord}_{2^n}(x) < \varphi(2^n)$이다.

정수 $g$가 법 $2^n$의 원시근이라면 원시근의 정의에 의해 $\gcd(g, 2^n) = 1$이고 $\operatorname{ord}_{2^n}(g) = \varphi(2^n)$이다. (1)에 의해 $g$는 홀수이므로 위 문단에 의해 $\operatorname{ord}_{2^n}(g) < \varphi(2^n)$이고, (Z5)에 어긋난다. 따라서 법 $2^n$의 원시근은 없고, 원시근의 (2)에 의해 $U(2^n)$은 순환군이 아니다. $\operatorname{ord}_{2^n}(5) = 2^{n-2}$는 올리는 보조정리의 (5)의 (ii)이다.

**(3)** 앞의 두 문장은 원시근의 (5)이다. 법 $4$를 본다. $4 = 2^2$이므로 (1)에 의해 $\gcd(g, 4) = 1$인 것은 정확히 $g$가 홀수일 때이고 $\varphi(4) = 2$이다.

$g \equiv 3 \pmod 4$라 하자. $g - 3 = 4c$인 정수 $c$가 있어 $g = 2(2c + 1) + 1$은 홀수이고 $\gcd(g, 4) = 1$이다. 위수의 (4)에 의해 $\operatorname{ord}_4(g) \mid 2$이므로 $\operatorname{ord}_4(g)$는 $1$이거나 $2$이다. $\operatorname{ord}_4(g) = 1$이라면 위수의 (9)에 의해 $g \equiv 1 \pmod 4$이고, [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 대칭성과 추이성에 의해 $3 \equiv 1 \pmod 4$, 곧 $4 \mid 2$가 되어 $4 \le 2$인데 이것은 성립하지 않는다((L1)). 따라서 $\operatorname{ord}_4(g) = 2 = \varphi(4)$이고 $g$는 법 $4$의 원시근이다.

거꾸로 $g$가 법 $4$의 원시근이라 하자. $\gcd(g, 4) = 1$이므로 $g$는 홀수이고, $g = 2a + 1$인 정수 $a$가 있다. $a$가 짝수, 곧 $a = 2b$이면 $g = 4b + 1 \equiv 1 \pmod 4$이므로 위수의 (9)에 의해 $\operatorname{ord}_4(g) = 1 \ne 2 = \varphi(4)$가 되어 원시근이 아니다. 따라서 짝수와 홀수에서 받아들인 사실에 의해 $a$는 홀수, 곧 $a = 2b + 1$이고 $g = 4b + 3$이므로 $g \equiv 3 \pmod 4$이다.

$1$은 법 $1$과 법 $2$의 원시근이고 $3$은 법 $4$의 원시근이므로, 원시근의 (2)에 의해 $U(1)$, $U(2)$, $U(4)$는 순환군이다.
:::

## 예시와 반례

:::example[법 32에서 3의 위수]
$n = 5$이면 (2)에 의해 홀수의 위수는 $2^3 = 8$을 나누고 $\varphi(32) = 16$입니다. $3$으로 확인하면 $3^2 = 9$, $3^4 = 81 = 32 \cdot 2 + 17$, $3^8 \equiv 17^2 = 289 = 32 \cdot 9 + 1$이므로 $3^8 \equiv 1 \pmod{32}$입니다. $17 - 1 = 16 = 32 \cdot 0 + 16$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $32 \nmid 16$이고 $3^4 \not\equiv 1$입니다. 위수는 $8$의 양의 약수 $1, 2, 4, 8$ 가운데 하나이고([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)), $1, 2, 4$이면 $4$를 나누어 $3^4 \equiv 1$이 되므로 위수는 $8$, 곧 $\operatorname{ord}_{32}(3) = 8$입니다. $3$도 (2)의 상한 $2^{n-2}$에 이르지만 $\varphi(32)$에는 이르지 않습니다.
:::

:::counterexample[법 4의 원시근]
(2)는 $n \ge 3$에서만 말합니다. $n = 2$이면 $2^{n-2} = 1$인데, $3$은 $3 \not\equiv 1 \pmod 4$이고 $3^2 = 9 = 4 \cdot 2 + 1$이어서 $\operatorname{ord}_4(3) = 2$입니다. 위수가 $2^{n-2} = 1$을 나누지 않고, (3)에 의해 $3$은 법 $4$의 원시근입니다.
:::

## 확인 질문

:::check[법 $256$에서 홀수의 위수 가운데 가장 큰 것은 무엇인가?]
$64$입니다. $256 = 2^8$이므로 (2)에 의해 모든 홀수의 위수는 $2^6 = 64$ 이하이고, $\operatorname{ord}_{256}(5) = 2^6 = 64$입니다.
:::

:::check[$g$가 홀수이고 $g \equiv 1 \pmod 4$이면 $g$는 법 $2^n$($n \ge 1$)의 원시근일 수 있는가?]
$n = 1$일 때만 그렇습니다. $n = 1$이면 (3)에 의해 모든 홀수가 법 $2$의 원시근입니다. $n = 2$이면 (3)에 의해 법 $4$의 원시근은 $3$과 합동인 수인데 $g \equiv 1$이므로 원시근이 아니고($1 \not\equiv 3 \pmod 4$), $n \ge 3$이면 (2)에 의해 원시근이 없습니다.
:::
