---
title: 법 n에서의 위수
title_en: Order Modulo n
aliases: [법 n에 대한 위수, 곱셈 위수, order modulo n, multiplicative order]
kind: definition
field: number-theory
msc: ["11A07"]
level: undergrad
summary: 법 n과 서로소인 정수 x에 대하여, 법 n의 단원군 U(n)에서 [x]의 위수를 법 n에서 x의 위수 ordₙ(x)라 한다. 이것은 x의 거듭제곱이 법 n으로 1과 합동이 되는 가장 작은 자연수이고, xᵏ ≡ 1 (mod n)인 것은 정확히 ordₙ(x)가 k를 나눌 때이며, ordₙ(x)는 φ(n)을 나눈다. 법을 n의 약수로 바꾸면 위수는 원래 위수의 약수가 되고, 서로소인 두 법의 곱에서는 xᵏ ≡ 1을 두 법에서 따로 따져도 된다.
requires: [divisibility, divisibility-is-transitive, prime-number, well-ordering-principle, greatest-common-divisor, coprime-divisors-product-divides, congruence-modulo-n, congruence-is-an-equivalence-relation, coprime-to-modulus, euler-phi-function, prime-power-divisors, laws-of-exponents-for-integers, equivalence-classes-equal-iff-related, integers-modulo-n, group, power-in-a-group, group-of-units-modulo-n, order-of-an-element, order-of-a-power, order-divides-group-order]
sources:
  - ref: stein-elementary-number-theory
    loc: "2.1.2절 Euler's Theorem, 첫 문단과 Definition 2.1.16 (Order of an Element), p.25, SAGE Example 2.1.17 (pp.25–26); Theorem 2.1.20 의 증명 첫 문단 (pp.26–27); 2.2.1절 Multiplicative Functions, Lemma 2.2.5 의 증명 (p.31); 2.5.2절 Existence of Primitive Roots, 첫 문단과 Lemma 2.5.7 의 증명, p.42; 2.6절 Exercises, 연습문제 2.11 (p.46); Answers and Hints, 2장의 12번 (p.150)"
    checked: original
    note: "출처 Definition 2.1.16 은 gcd(x, n) = 1 인 정수 x 에 대하여 x^m ≡ 1 (mod n) 인 가장 작은 자연수 m 을 법 n 에서 x 의 위수로 정의하고, 그런 m 이 있다는 것을 x, x², x³, … 의 나머지가 유한 가지뿐이라는 것과 소거(Proposition 2.1.10)로 보인다. 연습문제 2.12 의 답(p.150)도 'one could argue just like after Definition 2.1.16 that a^m = 1 for some m' 이라고 같은 논법을 다시 쓴다. 이 사이트는 U(n) 에서 [x] 의 위수로 정의하고, 출처의 정의와 같다는 것을 (1)로 증명한다. 그런 자연수가 있다는 것은 원소의 위수의 (6)(유한군의 원소는 위수가 유한하다)에서 나온다. 출처 Definition 2.1.16 은 기호 없이 'the order of x modulo n' 이라 쓴다. 출처 6.3.1절 Pollard's (p − 1)-Method, Algorithm 6.3.2 의 증명(p.129), 6.6절 연습문제 6.11 (c)(p.147, ord_ℓ)와 5장 연습문제 9 의 답(p.153)에 나오는 ord_p 는 'ord_p(m) = max({ord_p(n) : 1 ≤ n ≤ B}) = ord_p(p^r)' 처럼 정수가 소수 p 로 몇 번 나누어지는가를 나타내는 데 쓰였고, 이 항목의 ord_n 과 다른 뜻이다. (4)는 출처 2.1.2절 첫 문단(p.25)과 Theorem 2.1.20(Euler's Theorem)의 증명 첫 문단(pp.26–27)이 라그랑주 정리로 '(Z/nZ)* 의 원소의 위수는 (Z/nZ)* 의 위수 φ(n) 을 나눈다'고 적는 것과 같은 내용이다. (8)의 '두 합동이면 법 n 에서도 합동' 쪽은 출처 2.2.1절 Lemma 2.2.5 의 증명(p.31)이 m | c − c′ 이고 n | c − c′ 이면 gcd(m, n) = 1 이므로 mn | c − c′ 라고 하는 것과 같은 논법이다. 출처 Lemma 2.5.7 의 증명(p.42)은 (ab)^{rs} = 1 에서 'the order of ab is a divisor of rs' 라고 써서 (2)의 한 방향을 증명 없이 쓴다. 출처 2.5.2절 첫 문단(p.42)은 유한군의 원소의 위수를 x^m = 1 인 가장 작은 m ≥ 1 로 다시 적는다. 예시 '법 41에서 3의 위수'는 출처 연습문제 2.11(p.46, 법 17 에서 2 의 위수를 묻는다)과 SAGE Example 2.1.17(pp.25–26, 법 10 에서 3 의 위수 4 와 거듭제곱이 4 개씩 되풀이되는 것)과 같은 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(약수 법에서의 위수 문장의 반례 확인, 진술 (10) 보강). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$이 자연수이고 $x$가 $\gcd(x, n) = 1$인 정수라 하자. $\mathbb{Z}_n$과 동치류 $[x]$는 [[integers-modulo-n|법 n의 정수]], $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]], 원소의 위수와 $\operatorname{ord}$는 [[order-of-an-element|원소의 위수]], $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다. $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $x^k$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 곧 $x^0 = 1$이고, $k \ge 1$이면 $x^k$는 모든 자리가 $x$인 길이 $k$인 열의 곱이다.

단원군의 (1)에 의해 $[x] \in U(n)$이다. 단원군의 (5)에 의해 $U(n)$은 유한군이므로, 원소의 위수의 (6)에 의해 군 $U(n)$에서 $[x]$의 위수는 유한하다. 이 자연수 $\operatorname{ord}([x])$를 **법 $n$에서 $x$의 위수**(order of $x$ modulo $n$)라 하고 $\operatorname{ord}_n(x)$로 쓴다. 다음이 성립한다.

1. (가장 작은 지수) $\operatorname{ord}_n(x)$는 자연수이고 $x^{\operatorname{ord}_n(x)} \equiv 1 \pmod n$이며, $x^m \equiv 1 \pmod n$인 모든 자연수 $m$에 대하여 $\operatorname{ord}_n(x) \le m$이다. 거꾸로 자연수 $m$이 $x^m \equiv 1 \pmod n$을 만족하고 $x^{m'} \equiv 1 \pmod n$인 모든 자연수 $m'$에 대하여 $m \le m'$이면 $\operatorname{ord}_n(x) = m$이다. 곧 $\operatorname{ord}_n(x)$는 $x^m \equiv 1 \pmod n$인 자연수 $m$ 가운데 가장 작은 것이다.
2. (거듭제곱이 $1$과 합동일 조건) $0$ 이상인 정수 $k$에 대하여 $x^k \equiv 1 \pmod n$인 것은 정확히 $\operatorname{ord}_n(x) \mid k$일 때이다.
3. (같은 거듭제곱) $0$ 이상인 정수 $k$, $l$에 대하여 $x^k \equiv x^l \pmod n$인 것은 정확히 $k \equiv l \pmod{\operatorname{ord}_n(x)}$일 때이다.
4. (오일러 피 함수) $\operatorname{ord}_n(x) \mid \varphi(n)$이고 $\operatorname{ord}_n(x) \le \varphi(n)$이다.
5. (합동인 수) 정수 $y$가 $y \equiv x \pmod n$을 만족하면 $\gcd(y, n) = 1$이고 $\operatorname{ord}_n(y) = \operatorname{ord}_n(x)$이다.
6. (거듭제곱의 위수) $k$가 $0$ 이상인 정수이고 $d = \gcd(k, \operatorname{ord}_n(x))$, $\operatorname{ord}_n(x) = d \cdot t$라 하자. 그러면 $\gcd(x^k, n) = 1$이고 $\operatorname{ord}_n(x^k) = t$이다. 특히 $\operatorname{ord}_n(x^k) = \operatorname{ord}_n(x)$인 것은 정확히 $\gcd(k, \operatorname{ord}_n(x)) = 1$일 때이다.
7. (법의 약수) $m$이 $m \mid n$인 자연수이면 $\gcd(x, m) = 1$이다. 또 $0$ 이상인 모든 정수 $k$에 대하여 $x^k \equiv 1 \pmod n$이면 $x^k \equiv 1 \pmod m$이고, $\operatorname{ord}_m(x) \mid \operatorname{ord}_n(x)$이다.
8. (서로소인 두 법) $a$, $b$가 $\gcd(a, b) = 1$이고 $n = ab$인 자연수라 하자. 그러면 $\gcd(x, a) = 1$, $\gcd(x, b) = 1$이고, $0$ 이상인 모든 정수 $k$에 대하여 $x^k \equiv 1 \pmod n$인 것은 정확히 $x^k \equiv 1 \pmod a$이고 $x^k \equiv 1 \pmod b$일 때이다.
9. (위수가 $1$) $\operatorname{ord}_n(x) = 1$인 것은 정확히 $x \equiv 1 \pmod n$일 때이다. $n = 1$이거나 $n = 2$이면 $\gcd(x, n) = 1$인 모든 정수 $x$에서 $\operatorname{ord}_n(x) = 1$이다.
10. (군의 거듭제곱과 정수의 거듭제곱) $0$ 이상인 모든 정수 $k$에 대하여 군 $U(n)$에서 $[x]^k = [x^k]$이다. 또 정수 $y$, $z$에 대하여 $[y] = [z]$인 것은 정확히 $y \equiv z \pmod n$일 때이다. 따라서 $0$ 이상인 정수 $k$에 대하여 $[x]^k = [1]$인 것은 정확히 $x^k \equiv 1 \pmod n$일 때이다.
:::

:::english
Let $n$ be a natural number and let $x$ be an integer with $\gcd(x, n) = 1$. The set $\mathbb{Z}_n$ and the classes $[x]$ are those of the entry on integers modulo $n$, $U(n)$ is the group of units modulo $n$, the order of an element and $\operatorname{ord}$ are those of the entry on the order of an element, and $\varphi$ is Euler's phi function. For an integer $k \ge 0$ the integer power $x^k$ is that of the entry on prime powers and their divisors; that is, $x^0 = 1$, and for $k \ge 1$, $x^k$ is the product of the sequence of length $k$ all of whose terms are $x$.

By (1) of the entry on the group of units, $[x] \in U(n)$. By (5) of that entry $U(n)$ is a finite group, so by (6) of the entry on the order of an element the order of $[x]$ in the group $U(n)$ is finite. This natural number $\operatorname{ord}([x])$ is called the **order of $x$ modulo $n$** and is written $\operatorname{ord}_n(x)$. The following hold.

1. (Smallest exponent) $\operatorname{ord}_n(x)$ is a natural number, $x^{\operatorname{ord}_n(x)} \equiv 1 \pmod n$, and $\operatorname{ord}_n(x) \le m$ for every natural number $m$ with $x^m \equiv 1 \pmod n$. Conversely, if a natural number $m$ satisfies $x^m \equiv 1 \pmod n$ and $m \le m'$ for every natural number $m'$ with $x^{m'} \equiv 1 \pmod n$, then $\operatorname{ord}_n(x) = m$. That is, $\operatorname{ord}_n(x)$ is the smallest natural number $m$ with $x^m \equiv 1 \pmod n$.
2. (When a power is congruent to $1$) For an integer $k \ge 0$, $x^k \equiv 1 \pmod n$ exactly when $\operatorname{ord}_n(x) \mid k$.
3. (Equal powers) For integers $k, l \ge 0$, $x^k \equiv x^l \pmod n$ exactly when $k \equiv l \pmod{\operatorname{ord}_n(x)}$.
4. (Euler's phi function) $\operatorname{ord}_n(x) \mid \varphi(n)$ and $\operatorname{ord}_n(x) \le \varphi(n)$.
5. (Congruent numbers) If an integer $y$ satisfies $y \equiv x \pmod n$, then $\gcd(y, n) = 1$ and $\operatorname{ord}_n(y) = \operatorname{ord}_n(x)$.
6. (Order of a power) Let $k$ be an integer with $k \ge 0$, let $d = \gcd(k, \operatorname{ord}_n(x))$ and $\operatorname{ord}_n(x) = d \cdot t$. Then $\gcd(x^k, n) = 1$ and $\operatorname{ord}_n(x^k) = t$. In particular, $\operatorname{ord}_n(x^k) = \operatorname{ord}_n(x)$ exactly when $\gcd(k, \operatorname{ord}_n(x)) = 1$.
7. (A divisor of the modulus) If $m$ is a natural number with $m \mid n$, then $\gcd(x, m) = 1$. Moreover, for every integer $k \ge 0$, if $x^k \equiv 1 \pmod n$ then $x^k \equiv 1 \pmod m$, and $\operatorname{ord}_m(x) \mid \operatorname{ord}_n(x)$.
8. (Two coprime moduli) Let $a$, $b$ be natural numbers with $\gcd(a, b) = 1$ and $n = ab$. Then $\gcd(x, a) = 1$ and $\gcd(x, b) = 1$, and for every integer $k \ge 0$, $x^k \equiv 1 \pmod n$ exactly when $x^k \equiv 1 \pmod a$ and $x^k \equiv 1 \pmod b$.
9. (Order $1$) $\operatorname{ord}_n(x) = 1$ exactly when $x \equiv 1 \pmod n$. If $n = 1$ or $n = 2$, then $\operatorname{ord}_n(x) = 1$ for every integer $x$ with $\gcd(x, n) = 1$.
10. (Powers in the group and integer powers) For every integer $k \ge 0$, $[x]^k = [x^k]$ in the group $U(n)$. Also, for integers $y$, $z$, $[y] = [z]$ exactly when $y \equiv z \pmod n$. Hence for an integer $k \ge 0$, $[x]^k = [1]$ exactly when $x^k \equiv 1 \pmod n$.
:::

## 직관

법 $n$과 서로소인 정수 $x$를 거듭 곱해 $x, x^2, x^3, \dots$을 법 $n$으로 보면, 언젠가 $1$과 합동인 거듭제곱이 나옵니다. 처음으로 나오는 지수가 법 $n$에서 $x$의 위수입니다((1)). 이것은 군 $U(n)$에서 원소 $[x]$를 거듭 곱하다 항등원 $[1]$로 처음 돌아오는 횟수와 같은 것이고, 이 항목은 그것을 정수와 합동의 말로 옮긴 것입니다. 그래서 군에서 원소의 위수에 대해 증명한 성질을 정수의 합동으로 옮길 수 있습니다((2), (3), (6)).

시곗바늘에 비유할 수 있습니다. 한 번에 정해진 칸만큼 움직이는 바늘이 처음 자리로 돌아오는 데 걸리는 횟수가 위수이고, 처음 자리가 "$1$과 합동", 한 번 움직임이 "$x$를 한 번 더 곱하기"입니다. 한 번 돌아오면 같은 자리들이 같은 순서로 되풀이되므로, $x^k \equiv 1$인 것은 $k$가 위수의 배수일 때입니다((2)). 오일러 정리 $x^{\varphi(n)} \equiv 1 \pmod n$은 $\varphi(n)$이 그런 배수 가운데 하나라는 것을 말합니다((4)).

$\gcd(x, n) = 1$이라는 가정이 없으면 위수를 정할 수 없습니다. $x^m \equiv 1 \pmod n$이면 $x \cdot x^{m-1}$이 법 $n$에서 $1$과 합동이므로, $x$와 $n$의 공약수가 $1$을 나누어야 하기 때문입니다(아래 반례). 법을 $n$의 약수 $m$으로 바꾸면 합동이 느슨해지므로, 법 $m$에서의 위수는 법 $n$에서의 위수의 약수가 됩니다((7)).

:::remark[(10)과 (1)–(5)의 증명]
아래에서 "단원군의 ($k$)"는 [[group-of-units-modulo-n|법 n의 단원군]]의 ($k$), "위수의 ($k$)"는 [[order-of-an-element|원소의 위수]]의 ($k$)이다.

**(10)** 첫 문장. $0$ 이상인 정수 $k$를 보자. $k \ge 1$이면 이것은 [[power-in-a-group|군의 거듭제곱]]의 (8)이다. $k = 0$이면 군의 거듭제곱의 정의에 의해 $[x]^0$은 $U(n)$의 항등원이고, 단원군의 (2)에 의해 그것은 $[1]$이다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 $0$제곱의 정의에 의해 $x^0 = 1$이므로 $[x]^0 = [1] = [x^0]$이다.

둘째 문장. [[integers-modulo-n|법 n의 정수]]의 동치류 $[y]$는 [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 동치관계에 대한 동치류이므로, 이것은 [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]의 1, 2이다.

셋째 문장은 앞의 두 문장에서 $[x^k] = [1]$인 것이 정확히 $x^k \equiv 1 \pmod n$일 때라는 것으로 나온다.

**(1)** 위수의 정의에 의해 $\operatorname{ord}([x])$는 자연수이고 $[x]^{\operatorname{ord}([x])} = [1]$이며, $[x]^m = [1]$인 모든 자연수 $m$에 대하여 $\operatorname{ord}([x]) \le m$이다. (10)에 의해 자연수 $m$에 대하여 $[x]^m = [1]$인 것은 정확히 $x^m \equiv 1 \pmod n$일 때이므로 앞 문장은 (1)의 첫 문장이 된다. 거꾸로 문장의 가정에서, (10)에 의해 $[x]^m = [1]$이고 $[x]^{m'} = [1]$인 모든 자연수 $m'$에 대하여 $m \le m'$이므로 위수의 정의의 마지막 문장에 의해 $\operatorname{ord}([x]) = m$이다.

**(2)** 위수의 (2)에 의해 $[x]^k = [1]$인 것은 정확히 $\operatorname{ord}([x]) \mid k$일 때이다. (10)에 의해 앞의 조건은 $x^k \equiv 1 \pmod n$과 같다.

**(3)** 위수의 (3)에 의해 $[x]^k = [x]^l$인 것은 정확히 $k \equiv l \pmod{\operatorname{ord}([x])}$일 때이다. (10)의 첫 문장에 의해 $[x]^k = [x^k]$, $[x]^l = [x^l]$이고, (10)의 둘째 문장에 의해 $[x^k] = [x^l]$인 것은 정확히 $x^k \equiv x^l \pmod n$일 때이다.

**(4)** [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $\operatorname{ord}([x]) \mid |U(n)|$이고, 단원군의 (5)에 의해 $|U(n)| = \varphi(n)$이다. [[euler-phi-function|오일러 피 함수]]의 (2)에 의해 $\varphi(n)$은 자연수이므로 $\operatorname{ord}_n(x)$는 자연수 $\varphi(n)$의 양의 약수이고, [[prime-number|소수]]의 진술에 의해 $\operatorname{ord}_n(x) \le \varphi(n)$이다.

**(5)** [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (1)에 의해 $\gcd(y, n) = 1$이다. (10)의 둘째 문장에 의해 $[y] = [x]$이므로 $\operatorname{ord}_n(y) = \operatorname{ord}([y]) = \operatorname{ord}([x]) = \operatorname{ord}_n(x)$이다.
:::

:::remark[(6)–(9)의 증명]
**(6)** $[x] \in U(n)$이고 $U(n)$은 군이므로 [[power-in-a-group|군의 거듭제곱]]의 (1)에 의해 $[x]^k \in U(n)$이다. (10)에 의해 $[x^k] \in U(n)$이고, 단원군의 (1)에 의해 $\gcd(x^k, n) = 1$이다. [[order-of-a-power|거듭제곱의 위수]]의 (3)을 군 $U(n)$의 원소 $[x]$와 정수 $k$에 쓰면 $\operatorname{ord}([x]^k) = t$이다. 따라서 $\operatorname{ord}_n(x^k) = \operatorname{ord}([x^k]) = \operatorname{ord}([x]^k) = t$이다.

끝 문장. $d = 1$이면 $\operatorname{ord}_n(x) = 1 \cdot t = t = \operatorname{ord}_n(x^k)$이다. 거꾸로 $t = \operatorname{ord}_n(x)$이면 $\operatorname{ord}_n(x) = d \cdot \operatorname{ord}_n(x)$이고 $\operatorname{ord}_n(x) \ne 0$이므로 [[prime-number|소수]]의 (Z4)에 의해 $d = 1$이다.

**(7)** $m \ne 0$이므로 $c = \gcd(x, m)$이 정해진다. $c \mid m$이고 $m \mid n$이므로 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $c \mid n$이고, $c \mid x$이므로 $c$는 $x$와 $n$의 공약수이다. [[greatest-common-divisor|최대공약수]]의 정의의 2에 의해 $c \le \gcd(x, n) = 1$이고, 최대공약수의 (i)에 의해 $c \ge 1$이므로 [[well-ordering-principle|정렬 원리]]의 (L2)에 의해 $c = 1$이다.

$x^k \equiv 1 \pmod n$이면 [[congruence-modulo-n|합동]]의 정의에 의해 $n \mid (x^k - 1)$이고, $m \mid n$이므로 나누어떨어짐의 추이성에 의해 $m \mid (x^k - 1)$, 곧 $x^k \equiv 1 \pmod m$이다. $\gcd(x, m) = 1$이므로 $\operatorname{ord}_m(x)$가 정해진다. (1)에 의해 $x^{\operatorname{ord}_n(x)} \equiv 1 \pmod n$이므로 방금 보인 것에 의해 $x^{\operatorname{ord}_n(x)} \equiv 1 \pmod m$이고, (2)를 법 $m$에 쓰면 $\operatorname{ord}_m(x) \mid \operatorname{ord}_n(x)$이다.

**(8)** $n = a \cdot b = b \cdot a$이므로 $a \mid n$이고 $b \mid n$이다. (7)에 의해 $\gcd(x, a) = 1$, $\gcd(x, b) = 1$이고, $x^k \equiv 1 \pmod n$이면 $x^k \equiv 1 \pmod a$이고 $x^k \equiv 1 \pmod b$이다. 거꾸로 두 합동이 성립하면 합동의 정의에 의해 $a \mid (x^k - 1)$이고 $b \mid (x^k - 1)$이다. $a$, $b$는 자연수이므로 $0$이 아니고 $\gcd(a, b) = 1$이므로, [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]에 의해 $ab \mid (x^k - 1)$, 곧 $x^k \equiv 1 \pmod n$이다.

**(9)** $\operatorname{ord}_n(x) = 1$이면 (1)에 의해 $x^1 \equiv 1 \pmod n$이고, [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (1)에 의해 $x^1 = x$이다. 거꾸로 $x \equiv 1 \pmod n$이면 $x^1 = x \equiv 1 \pmod n$이고, 소수의 (Z1)에 의해 모든 자연수 $m'$은 $1 \le m'$이므로 (1)의 거꾸로 문장에 의해 $\operatorname{ord}_n(x) = 1$이다.

$n = 1$이면 [[euler-phi-function|오일러 피 함수]]의 (3)에 의해 $\varphi(1) = 1$이다. $2$의 양의 약수 $d$는 소수의 진술에 의해 $1 \le d \le 2$이고, (Z1)에 의해 $d = 1$이거나 $d = 2$이므로 $2$는 소수이다. 오일러 피 함수의 (4)에 의해 $\varphi(2) = 2 - 1 = 1$이다. 어느 경우에도 (4)에 의해 $\operatorname{ord}_n(x) \le 1$이고, $\operatorname{ord}_n(x)$는 자연수이므로 (Z1)에 의해 $1 \le \operatorname{ord}_n(x)$이다. 정렬 원리의 (L2)에 의해 $\operatorname{ord}_n(x) = 1$이다.
:::

## 예시와 반례

:::example[법 41에서 3의 위수]
[[laws-of-exponents-for-integers|정수의 지수법칙]]의 (1)–(3)으로 계산하면 $3^2 = 9$, $3^4 = (3^2)^2 = 81$, $3^8 = (3^4)^2$입니다. $81 - (-1) = 82 = 41 \cdot 2$이므로 $3^4 \equiv -1 \pmod{41}$이고, [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $3^8 = (3^4)^2 \equiv (-1)^2 = 1 \pmod{41}$입니다. 그래서 $3^8 - 1 = 41q$인 정수 $q$가 있고 $1 = 3 \cdot 3^7 - 41q$이므로, $3$과 $41$의 양의 공약수는 $1$을 나누어 [[prime-number|소수]]의 진술에 의해 $1$ 이하입니다. 따라서 $\gcd(3, 41) = 1$이고 $\operatorname{ord}_{41}(3)$이 정해집니다.

(2)에 의해 $\operatorname{ord}_{41}(3) \mid 8$입니다. $2$의 양의 약수는 소수의 진술과 (Z1)에 의해 $1$, $2$뿐이므로 $2$는 소수이고, $8 = 2^3$이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $\operatorname{ord}_{41}(3)$은 $1$, $2$, $4$, $8$ 가운데 하나입니다. $3^4 \equiv 1 \pmod{41}$이라면 $-1 \equiv 3^4 \equiv 1$이어서 $41 \mid 2$인데, $2$의 양의 약수는 $2$ 이하이므로 그럴 수 없습니다. 그래서 $3^4 \not\equiv 1 \pmod{41}$이고, (2)에 의해 $\operatorname{ord}_{41}(3) \nmid 4$입니다. $1$, $2$, $4$는 모두 $4$를 나누므로 $\operatorname{ord}_{41}(3) = 8$입니다.

(6)으로 다른 수의 위수도 알 수 있습니다. $\gcd(2, 8) = 2$이고 $8 = 2 \cdot 4$이므로 $\operatorname{ord}_{41}(3^2) = \operatorname{ord}_{41}(9) = 4$이고, $\gcd(3, 8) = 1$이므로 $\operatorname{ord}_{41}(3^3) = \operatorname{ord}_{41}(27) = 8$입니다.
:::

:::counterexample[법 6에서 2의 거듭제곱]
$\gcd(2, 6) = 2$이므로 법 $6$에서 $2$의 위수는 정의되지 않습니다. 실제로 $2^m \equiv 1 \pmod 6$인 자연수 $m$은 없습니다. [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (1)에 의해 $m \ge 2$이면 $2^m = 2^{m-1} \cdot 2$이고, $2^1 = 2$이므로 모든 자연수 $m$에서 $2 \mid 2^m$입니다. $6 \mid (2^m - 1)$이라면 $2 \mid 6$이므로 $2 \mid (2^m - 1)$이고, 두 배수의 차인 $2^m - (2^m - 1) = 1$도 $2$로 나누어떨어져야 합니다. [[prime-number|소수]]의 진술에 의해 $1$의 양의 약수는 $1$ 이하이므로 그럴 수 없습니다. $2$의 거듭제곱을 $6$으로 나눈 나머지는 $2, 4, 2, 4, \dots$로 되풀이되지만 $1$은 나오지 않습니다.
:::

:::counterexample[법 12와 법 4에서 5의 위수]
(7)에서 $\operatorname{ord}_m(x)$는 $\operatorname{ord}_n(x)$를 나누기만 하고 같지 않을 수 있습니다. $5^2 - 1 = 24 = 12 \cdot 2$이므로 $5^2 \equiv 1 \pmod{12}$이고, $1 = 5 \cdot 5 - 12 \cdot 2$이므로 $5$와 $12$의 양의 공약수는 $1$뿐이어서 $\gcd(5, 12) = 1$입니다. $4 \mid 12$이므로 (7)에 의해 $\gcd(5, 4) = 1$이고 두 위수가 정해집니다. $5 - 1 = 4 = 4 \cdot 1$이므로 $5 \equiv 1 \pmod 4$이고, (9)에 의해 $\operatorname{ord}_4(5) = 1$입니다. 한편 $12 \mid 4$라면 $12$가 $4$의 양의 약수여서 [[prime-number|소수]]의 진술에 의해 $12 \le 4$일 텐데 그렇지 않으므로 $12 \nmid 4$이고, $5 \not\equiv 1 \pmod{12}$이어서 (9)에 의해 $\operatorname{ord}_{12}(5) \ne 1$입니다. (2)에 의해 $\operatorname{ord}_{12}(5)$는 $2$의 양의 약수 $1$, $2$ 가운데 $1$이 아닌 $2$입니다. $\operatorname{ord}_4(5) = 1$은 $\operatorname{ord}_{12}(5) = 2$를 나누지만 둘은 다릅니다.
:::

## 확인 질문

:::check[$\operatorname{ord}_5(2) = 4$이고 $\operatorname{ord}_7(2) = 3$일 때 $\operatorname{ord}_{35}(2)$는 무엇인가?]
$12$입니다. 먼저 $\gcd(2, 35) = 1$입니다. (1)에 의해 $2^4 \equiv 1 \pmod 5$, $2^3 \equiv 1 \pmod 7$이고, [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (6)에 의해 $2^{12} \equiv 1$이 법 $5$와 법 $7$에서 모두 성립합니다. $\gcd(5, 7) = 1$이므로 [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]에 의해 $35 \mid (2^{12} - 1)$이고, $2$와 $35$의 양의 공약수는 $1$을 나누므로 $1$뿐입니다.

$35 = 5 \cdot 7$이므로 (8)과 (2)에 의해 $0$ 이상인 정수 $k$에 대하여 $2^k \equiv 1 \pmod{35}$인 것은 정확히 $4 \mid k$이고 $3 \mid k$일 때입니다. $\gcd(4, 3) = 1$이므로 서로소인 두 약수의 곱은 약수라는 것에 의해 이것은 정확히 $12 \mid k$일 때입니다(거꾸로 $12 \mid k$이면 $4 \mid 12$, $3 \mid 12$와 [[divisibility-is-transitive|추이성]]에 의해 $4 \mid k$, $3 \mid k$). (2)를 법 $35$에 쓰면 $\operatorname{ord}_{35}(2) \mid k$인 것도 정확히 $2^k \equiv 1 \pmod{35}$일 때이므로, $k = 12$를 넣으면 $\operatorname{ord}_{35}(2) \mid 12$이고 $k = \operatorname{ord}_{35}(2)$를 넣으면 $12 \mid \operatorname{ord}_{35}(2)$입니다. 두 자연수가 서로를 나누므로 [[prime-number|소수]]의 진술(양의 약수는 그 수 이하)과 [[well-ordering-principle|정렬 원리]]의 (L2)에 의해 같습니다.
:::

:::check[법 $1$에서 $0$의 위수는 무엇인가?]
$1$입니다. $1 \ne 0$이므로 $\gcd(0, 1)$이 정해지고, [[greatest-common-divisor|최대공약수]]의 (iv)에 의해 $\gcd(0, 1) = 1$입니다. 그래서 $\operatorname{ord}_1(0)$이 정의되고, (9)에 의해 $\operatorname{ord}_1(0) = 1$입니다. 실제로 $0^1 - 1 = -1 = 1 \cdot (-1)$이므로 $0^1 \equiv 1 \pmod 1$입니다. 법 $1$에서는 모든 정수가 서로 합동이기 때문입니다.
:::
