---
title: 원시근의 개수
title_en: Number of Primitive Roots
aliases: [원시근은 φ(φ(n))개, number of primitive roots]
kind: theorem
field: number-theory
msc: ["11A07"]
level: undergrad
summary: 원소가 N개인 순환군의 생성원은 φ(N)개이다. g가 법 n의 원시근이면 gᵏ가 원시근인 것은 정확히 gcd(k, φ(n)) = 1일 때이고, 법 n의 원시근이 있으면 U(n)의 생성원과 1 이상 n 이하의 원시근은 모두 φ(φ(n))개이다.
requires: [subset-of-finite-set, division-theorem, fermats-little-theorem, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, image-of-finite-set, prime-number, well-ordering-principle, divisibility, greatest-common-divisor, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, coprime-to-modulus, euler-phi-function, prime-power-divisors, laws-of-exponents-for-integers, equivalence-classes-equal-iff-related, integers-modulo-n, group, power-in-a-group, cyclic-subgroup, order-of-cyclic-subgroup, order-of-a-power, group-of-units-modulo-n, order-modulo-n, primitive-root-modulo-n]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "2.5.2절, Proposition 2.5.12 (Number of Primitive Roots)와 그 증명, Example 2.5.13, p.43; 2.1.2절, Definition 2.1.18 뒤, p.26; 2.5절, SAGE Example 2.5.2, p.40; 2.5.2절, Theorem 2.5.8 의 증명 첫 문장, p.42"
    checked: original
    note: "출처 Proposition 2.5.12 는 '법 n 의 원시근이 있으면 법 n 의 원시근은 정확히 φ(φ(n)) 개'라고 진술하고, 원시근을 (Z/nZ)* 의 원소로 센다. 출처의 증명은 원시근이 원소 φ(n) 개인 순환군 (Z/nZ)* 의 생성원이고, 그것이 어떤 순환군의 생성원과도 전단사로 대응하므로 Z/φ(n)Z 의 덧셈 위수가 φ(n) 인 원소, 곧 φ(n) 과 서로소인 원소의 개수와 같다고 한다. 이 사이트는 다른 순환군으로 옮기지 않고, 원시근 g 의 거듭제곱 g^k 의 위수를 거듭제곱의 위수 공식으로 직접 계산해 (2)와 (3)을 얻는다. (1)은 출처의 증명이 쓰는 '순환군의 생성원의 개수'를 원소 N 개인 순환군에 대해 진술한 것이다(이 사이트의 ℤ_n 의 생성원의 (3)은 (ℤ_n, +) 의 생성원이 φ(n) 개라는 것이다). 출처는 원시근을 잉여류로 세지만 이 사이트는 정수로 정의하므로, (4)는 U(n) 의 생성원의 개수와 1 이상 n 이하인 원시근의 개수를 둘 다 진술한다. 예시 '법 22의 원시근'은 출처 Example 2.5.13(p.43, 법 17 의 원시근 여덟 개와 법 9 의 원시근 두 개를 늘어놓는다)과 같은 발상이다. 반례 '법 20의 원시근'은 출처 Example 2.5.13 의 끝 문장(법 8 에는 φ(φ(8)) = 2 > 0 인데도 원시근이 없다)과 같은 발상이고 법이 다르다. 확인 질문 '$g$가 법 $n$의 원시근이고 $\\varphi(n) = 12$이면, $g^0, g^1, \\dots, g^{11}$ 가운데 원시근은 어느 것인가?'의 지수 1, 5, 7, 11 은 출처 Definition 2.1.18 뒤(p.26)의 ϕ(12) = #{1, 5, 7, 11} 과 같은 집합이다. 확인 질문 '$1$ 이상 $2$ 이하인 정수 가운데 법 $2$의 원시근은 몇 개이고, 그것은 $\\varphi(\\varphi(2))$와 같은가?'는 출처 SAGE Example 2.5.2(p.40)가 p = 2 의 가장 작은 원시근을 1 로 내는 것, Theorem 2.5.8 의 증명 첫 문장(p.42, 'since 1 is a primitive root')과 같은 대상을 다룬다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(법 23 의 원시근 수와 2 의 위수 11, 법 21 재계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$이 자연수라 하자. 동치류 $[g]$는 [[integers-modulo-n|법 n의 정수]], $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], $\operatorname{ord}_n$은 [[order-modulo-n|법 n에서의 위수]], 법 $n$의 원시근은 [[primitive-root-modulo-n|법 n의 원시근]]의 것이다. 군의 거듭제곱, 생성원, 순환군은 [[power-in-a-group|군의 거듭제곱]]과 [[cyclic-subgroup|순환 부분군]]의 것이고, $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $g^k$($g^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 유한집합과 원소의 개수는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]]의 뜻이다.

1. (유한 순환군의 생성원의 개수) $G$가 원소가 $N$개인 순환군이고 $a$가 $G$의 생성원이라 하자. $b \in G$가 $G$의 생성원인 것은 정확히 $b = a^k$이고 $0 \le k \le N - 1$이며 $\gcd(k, N) = 1$인 정수 $k$가 있을 때이고, 그런 $k$는 $b$마다 하나뿐이다. $G$의 생성원 전체의 집합은 유한집합이고 원소가 $\varphi(N)$개이다.
2. (원시근인 거듭제곱) $g$가 법 $n$의 원시근이고 $k$가 $0$ 이상인 정수이면, $g^k$가 법 $n$의 원시근인 것은 정확히 $\gcd(k, \varphi(n)) = 1$일 때이다.
3. (원시근 전체) $g$가 법 $n$의 원시근이라 하자. 정수 $h$가 법 $n$의 원시근인 것은 정확히 $h \equiv g^k \pmod n$이고 $0 \le k \le \varphi(n) - 1$이며 $\gcd(k, \varphi(n)) = 1$인 정수 $k$가 있을 때이고, 그런 $k$는 $h$마다 하나뿐이다.
4. (원시근의 개수) 법 $n$의 원시근이 있다고 하자. 그러면 $U(n)$의 생성원 전체의 집합은 원소가 $\varphi(\varphi(n))$개이다. 또 $1 \le r \le n$인 정수 $r$ 가운데 법 $n$의 원시근인 것 전체의 집합도 원소가 $\varphi(\varphi(n))$개이다.
:::

:::english
Let $n$ be a natural number. The classes $[g]$ are those of the entry on integers modulo $n$, $U(n)$ is the group of units modulo $n$, $\varphi$ is Euler's phi function, $\operatorname{ord}_n$ is the order modulo $n$, and primitive roots modulo $n$ are those of the entry on primitive roots modulo $n$. Powers in a group, generators and cyclic groups are those of the entries on powers in a group and on cyclic subgroups, and for an integer $k \ge 0$ the integer power $g^k$ (with $g^0 = 1$) is that of the entry on prime powers and their divisors. Finite sets and numbers of elements are as in the entries on finite sets and on the number of elements.

1. (Number of generators of a finite cyclic group) Let $G$ be a cyclic group with $N$ elements and let $a$ be a generator of $G$. An element $b \in G$ is a generator of $G$ exactly when there is an integer $k$ with $b = a^k$, $0 \le k \le N - 1$ and $\gcd(k, N) = 1$, and such a $k$ is unique for each $b$. The set of all generators of $G$ is finite and has $\varphi(N)$ elements.
2. (Powers that are primitive roots) If $g$ is a primitive root modulo $n$ and $k$ is an integer with $k \ge 0$, then $g^k$ is a primitive root modulo $n$ exactly when $\gcd(k, \varphi(n)) = 1$.
3. (All primitive roots) Let $g$ be a primitive root modulo $n$. An integer $h$ is a primitive root modulo $n$ exactly when there is an integer $k$ with $h \equiv g^k \pmod n$, $0 \le k \le \varphi(n) - 1$ and $\gcd(k, \varphi(n)) = 1$, and such a $k$ is unique for each $h$.
4. (Number of primitive roots) Suppose there is a primitive root modulo $n$. Then the set of all generators of $U(n)$ has $\varphi(\varphi(n))$ elements. Also, the set of integers $r$ with $1 \le r \le n$ that are primitive roots modulo $n$ has $\varphi(\varphi(n))$ elements.
:::

## 직관

원시근 $g$ 하나를 알면 법 $n$과 서로소인 수는 모두 $g$의 거듭제곱 $g^k$($0 \le k \le \varphi(n) - 1$)와 합동입니다. 그 가운데 어느 것이 다시 원시근인지는 지수 $k$만 보면 알 수 있습니다. $g^k$의 위수는 $\varphi(n)$을 $\gcd(k, \varphi(n))$으로 나눈 몫이므로, 위수가 줄지 않는 것은 $k$가 $\varphi(n)$과 서로소일 때뿐입니다((2)). 그래서 원시근의 개수는 $0$ 이상 $\varphi(n) - 1$ 이하이고 $\varphi(n)$과 서로소인 정수의 개수, 곧 $\varphi(\varphi(n))$입니다((4)).

시계의 바늘로 말하면, 한 번에 $1$칸씩 움직이는 바늘이 $\varphi(n)$칸을 모두 들를 때 한 번에 $k$칸씩 움직이는 바늘이 모든 칸을 들르는 것은 $k$와 칸의 수가 서로소일 때입니다. "$1$칸씩"이 $g$를 곱하는 것이고 "$k$칸씩"이 $g^k$를 곱하는 것입니다.

이 셈은 원시근이 하나라도 있어야 시작됩니다. 원시근이 없는 법에서도 $\varphi(\varphi(n))$은 자연수이지만 그것이 원시근의 개수는 아닙니다(아래 반례).

## 증명

:::idea
원소가 $N$개인 순환군의 원소는 생성원 $a$의 거듭제곱 $a^k$($0 \le k \le N - 1$)로 한 번씩 나타나고, $a^k$가 생성원인 것은 $\gcd(k, N) = 1$일 때이다. 원시근은 $U(n)$의 생성원이므로 이것을 $G = U(n)$, $N = \varphi(n)$에 쓴다.
:::

:::hint
$0 \le k \le N - 1$이고 $\gcd(k, N) = 1$인 정수 $k$의 집합이 $N \ge 2$이면 $P_N$과 같고, $N = 1$이면 $\{0\}$이라는 것을 먼저 보인다.
:::

:::hint
$1 \le r \le n$인 원시근 $r$에 $[r]$을 대응시키는 함수가 $U(n)$의 생성원 전체로의 전단사임을 보일 때는 $n = 1$을 따로 다룬다.
:::

:::proof
**(1)** [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 $\operatorname{ord}(a) = |G| = N$이다.

먼저 $A = \{k \in \mathbb{Z} : 0 \le k \le N - 1,\ \gcd(k, N) = 1\}$이 원소를 $\varphi(N)$개 갖는다는 것을 보인다. $N = 1$이면 $0 \le k \le 0$인 정수는 $0$뿐이고([[well-ordering-principle|정렬 원리]]의 (L2)), [[greatest-common-divisor|최대공약수]]의 (iv)에 의해 $\gcd(0, 1) = 1$이므로 $A = \{0\}$이다. [[euler-phi-function|오일러 피 함수]]의 (3)에 의해 $\varphi(1) = 1$이고, $\{0\}$은 원소를 $1$개 갖는다. $N \ge 2$이면 $A = P_N$이다. 실제로 $k \in A$이면 최대공약수의 (iv)에 의해 $\gcd(0, N) = N \ne 1$이므로 $k \ne 0$이고, 정렬 원리의 (Z5)와 [[prime-number|소수]]의 (Z1)에 의해 $1 \le k \le N - 1 \le N$이므로 $k \in P_N$이다. 거꾸로 $k \in P_N$이면 $1 \le k \le N$이고, 오일러 피 함수의 (3)에 의해 $N \notin P_N$이므로 $k \ne N$이어서 (Z1)에 의해 $k \le N - 1$이다. 따라서 $k \in A$이다. 오일러 피 함수의 (1)에 의해 $A = P_N$은 원소를 $\varphi(N)$개 갖는다.

$A$의 각 원소 $k$에 $a^k$를 대응시키는 함수를 $h : A \to G$라 하자. 순환 부분군의 크기의 (1)에 의해 $G = \langle a \rangle$의 원소는 정확히 $0 \le k \le N - 1$인 정수 $k$에 대한 $a^k$이고, $0 \le k < l \le N - 1$이면 $a^k \ne a^l$이다. 따라서 $h$는 단사이다(서로 다른 $k$, $l$은 (Z5)에 의해 $k < l$이거나 $l < k$이다). [[order-of-a-power|거듭제곱의 위수]]의 (6)에 의해 $a^k$가 $\langle a \rangle = G$의 생성원인 것은 정확히 $\gcd(k, N) = 1$일 때이다. 그러므로 $b \in G$에 대하여, $b$를 $b = a^k$($0 \le k \le N - 1$)로 쓰면 $b$가 생성원인 것은 정확히 $k \in A$일 때이고, 앞의 단사성에 의해 그런 $k$는 하나뿐이다. 이것이 첫 문장이고, 생성원 전체의 집합은 상 $h(A)$이다. [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $h(A)$는 유한집합이고 $|h(A)| = |A| = \varphi(N)$이다.

**(2)** [[order-modulo-n|법 n에서의 위수]]의 (6)에 의해 $\gcd(g^k, n) = 1$이고, $\operatorname{ord}_n(g^k) = \operatorname{ord}_n(g)$인 것은 정확히 $\gcd(k, \operatorname{ord}_n(g)) = 1$일 때이다. 원시근의 정의에 의해 $\operatorname{ord}_n(g) = \varphi(n)$이므로, $g^k$가 원시근인 것, 곧 $\operatorname{ord}_n(g^k) = \varphi(n)$인 것은 정확히 $\gcd(k, \varphi(n)) = 1$일 때이다.

**(3)** 그런 $k$가 있다고 하자. (2)에 의해 $g^k$는 원시근이고, [[congruence-is-an-equivalence-relation|합동의 대칭성]]에 의해 $g^k \equiv h \pmod n$이므로 [[primitive-root-modulo-n|법 n의 원시근]]의 (4)에 의해 $h$도 원시근이다. 거꾸로 $h$가 원시근이면 $\gcd(h, n) = 1$이므로 원시근의 (3)의 (ii)에 의해 $h \equiv g^k \pmod n$이고 $0 \le k \le \varphi(n) - 1$인 정수 $k$가 정확히 하나 있다. 위와 같이 원시근의 (4)에 의해 $g^k$는 원시근이고, (2)에 의해 $\gcd(k, \varphi(n)) = 1$이다. 그런 $k$가 하나뿐이라는 것은 원시근의 (3)의 (ii)이다.

**(4)** 원시근 $g$가 있으므로 원시근의 (1)에 의해 $U(n) = \langle [g] \rangle$이고 $U(n)$은 순환군이다. [[group-of-units-modulo-n|법 n의 단원군]]의 (5)에 의해 $|U(n)| = \varphi(n)$이므로, (1)을 $G = U(n)$, $a = [g]$, $N = \varphi(n)$에 쓰면 $U(n)$의 생성원 전체의 집합 $T$는 원소가 $\varphi(\varphi(n))$개이다.

$R = \{r \in \mathbb{Z} : 1 \le r \le n,\ r\text{은 법 } n \text{의 원시근}\}$이라 하자. $n = 1$이면 $1 \le r \le 1$인 정수는 $1$뿐이고 원시근의 (5)에 의해 $1$은 법 $1$의 원시근이므로 $R = \{1\}$이다. 오일러 피 함수의 (3)에 의해 $\varphi(\varphi(1)) = \varphi(1) = 1$이므로 $R$은 원소를 $\varphi(\varphi(1))$개 갖는다.

$n \ge 2$라 하자. 원시근의 (1)에 의해 $r \in R$이면 $[r] \in T$이므로, $r$에 $[r]$을 대응시키는 함수 $f : R \to T$가 있다. $r \in R$이면 $\gcd(r, n) = 1$이고 $1 \le r \le n$이므로 $r \in P_n$이고, 오일러 피 함수의 (3)에 의해 $1 \le r \le n - 1$이다. $r, r' \in R$이고 $[r] = [r']$이면 [[integers-modulo-n|법 n의 정수]]의 동치류의 뜻과 [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]에 의해 $r \equiv r' \pmod n$이고, [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 $r = r'$이다. 따라서 $f$는 단사이다. $P \in T$라 하자. 단원군의 정의에 의해 $P = [h]$이고 $\gcd(h, n) = 1$인 정수 $h$가 있고, 원시근의 (1)에 의해 $h$는 원시근이다. $h$를 $n$으로 나눈 나머지를 $r$이라 하면 법과 서로소인 수의 성질의 (4)에 의해 $h \equiv r \pmod n$이고 $1 \le r \le n - 1$이다. 원시근의 (4)에 의해 $r$은 원시근이므로 $r \in R$이고, 두 동치류가 같을 조건에 의해 $f(r) = [r] = [h] = P$이다. 따라서 $f$는 전사이고 전단사이다. [[finite-set|유한집합]]의 (F3)과 (F4)에 의해 $R$도 원소를 $\varphi(\varphi(n))$개 갖는다.
:::

## 예시와 반례

:::example[법 22의 원시근]
$7$의 거듭제곱을 차례로 $22$로 나눈 나머지는($7^{k+1} = 7^k \cdot 7$, [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (1)과 [[congruence-arithmetic|합동의 계산]]의 (2))
$$
\begin{aligned}
&7^1 \equiv 7,\ 7^2 \equiv 5,\ 7^3 \equiv 13, \\
&7^4 \equiv 3,\ 7^5 \equiv 21,\ 7^6 \equiv 15, \\
&7^7 \equiv 17,\ 7^8 \equiv 9,\ 7^9 \equiv 19, \\
&7^{10} \equiv 1
\end{aligned}
$$
입니다(법 $22$). $7^{10} - 1 = 22q$이면 $1 = 7 \cdot 7^9 - 22q$이므로 $\gcd(7, 22) = 1$입니다. $1 \le k \le 9$의 나머지는 $1$이 아니고 $0$ 이상 $21$ 이하이므로 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 $7^k \not\equiv 1$이고, [[order-modulo-n|법 n에서의 위수]]의 (1)에 의해 $\operatorname{ord}_{22}(7) = 10$입니다. 한편 $1$ 이상 $22$ 이하의 짝수와 $11$은 $22$와 공약수 $2$나 $11$을 가지므로, $P_{22}$는 남는 열 수 $1, 3, 5, 7, 9, 13, 15, 17, 19, 21$의 집합의 부분집합이고 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\varphi(22) \le 10$입니다. 위수의 (4)에 의해 $10 = \operatorname{ord}_{22}(7) \le \varphi(22)$이므로 [[well-ordering-principle|정렬 원리]]의 (L2)에 의해 $\varphi(22) = 10$이고, $7$은 법 $22$의 원시근입니다.

$0 \le k \le 9$이고 $\gcd(k, 10) = 1$인 정수는 $1, 3, 7, 9$입니다($0$은 $\gcd(0, 10) = 10$, 짝수는 공약수 $2$, $5$는 공약수 $5$를 가지고, $1 \cdot 1$, $3 \cdot 7 = 21$, $9 \cdot 9 = 81$은 $10$의 배수에 $1$을 더한 것이어서 $1, 3, 7, 9$와 $10$의 양의 공약수는 $1$뿐입니다). 그래서 $\varphi(10) = 4$이고, (3)에 의해 법 $22$의 원시근은 정확히
$$
\begin{aligned}
&7^1 \equiv 7,\quad 7^3 \equiv 13, \\
&7^7 \equiv 17,\quad 7^9 \equiv 19
\end{aligned}
$$
가운데 하나와 합동인 정수입니다. $22$는 $22$와 서로소가 아니므로 $1$ 이상 $22$ 이하의 원시근은 $1$ 이상 $21$ 이하이고, 법과 서로소인 수의 성질의 (5)에 의해 $7, 13, 17, 19$의 네 개입니다. (4)의 $\varphi(\varphi(22)) = \varphi(10) = 4$와 맞습니다.
:::

:::counterexample[법 20의 원시근]
원시근이 없으면 (4)의 셈은 쓸 수 없습니다. $1$ 이상 $20$ 이하에서 $20$과 서로소인 수는 $1, 3, 7, 9, 11, 13, 17, 19$의 여덟 개입니다. 짝수는 $2$를, $5$와 $15$는 $5$를 $20$과 공약수로 갖고, 여덟 수는 $3 \cdot 7 = 21$, $9 \cdot 9 = 81$, $11 \cdot 11 = 121$, $13 \cdot 17 = 221$, $19 \cdot 19 = 361$이 모두 $20$의 배수에 $1$을 더한 것이어서 $20$과의 양의 공약수가 $1$뿐입니다. 그래서 $\varphi(20) = 8$입니다. 같은 방법으로 $\varphi(8) = 4$입니다($1$ 이상 $8$ 이하의 짝수는 공약수 $2$를 갖고, $3 \cdot 3$, $5 \cdot 5$, $7 \cdot 7$은 $8$의 배수에 $1$을 더한 것입니다). 따라서 $\varphi(\varphi(20)) = 4$입니다.

그런데 법 $20$의 원시근은 없습니다. $\gcd(x, 20) = 1$이면 $x$는 홀수이므로 $x = 2a + 1$이고 $x^2 = 4(a^2 + a) + 1 \equiv 1 \pmod 4$이며, $5$의 양의 약수 $d$는 [[prime-number|소수]]의 진술에 의해 $1 \le d \le 5$이고 $5 = 2 \cdot 2 + 1 = 3 \cdot 1 + 2 = 4 \cdot 1 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2$, $3$, $4$는 $5$를 나누지 않아 $5$는 소수입니다. $5 \nmid x$이므로 [[fermats-little-theorem|페르마의 소정리]]의 1에 의해 $x^4 \equiv 1 \pmod 5$입니다. [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (6)에 의해 $x^4 \equiv 1 \pmod 4$이고, $4$와 $5$의 양의 공약수는 $5 - 4 = 1$을 나누므로 $\gcd(4, 5) = 1$이고, $20 = 4 \cdot 5$이므로 [[order-modulo-n|법 n에서의 위수]]의 (8)에 의해 $x^4 \equiv 1 \pmod{20}$입니다. 위수의 (2)에 의해 $\operatorname{ord}_{20}(x) \mid 4$이고, 소수의 진술에 의해 $\operatorname{ord}_{20}(x) \le 4 < 8 = \varphi(20)$입니다. $1$ 이상 $20$ 이하의 원시근은 $0$개이고 $\varphi(\varphi(20)) = 4$가 아닙니다.
:::

## 확인 질문

:::check[$g$가 법 $n$의 원시근이고 $\varphi(n) = 12$이면, $g^0, g^1, \dots, g^{11}$ 가운데 원시근은 어느 것인가?]
$g^1$, $g^5$, $g^7$, $g^{11}$입니다. (2)에 의해 $g^k$가 원시근인 것은 정확히 $\gcd(k, 12) = 1$일 때입니다. $0 \le k \le 11$에서 $k = 0$은 $\gcd(0, 12) = 12$이고, 짝수는 공약수 $2$를, $3$과 $9$는 공약수 $3$을 가집니다. 남는 $1, 5, 7, 11$은 제곱이 $1, 25, 49, 121$로 모두 $12$의 배수에 $1$을 더한 것이므로 $12$와 서로소입니다. 네 개이므로 (1)의 $\varphi(12) = 4$와 맞습니다.
:::

:::check[$1$ 이상 $2$ 이하인 정수 가운데 법 $2$의 원시근은 몇 개이고, 그것은 $\varphi(\varphi(2))$와 같은가?]
$1$개이고 같습니다. [[primitive-root-modulo-n|법 n의 원시근]]의 (5)에 의해 법 $2$의 원시근은 홀수이므로 $1$과 $2$ 가운데 $1$뿐입니다. [[euler-phi-function|오일러 피 함수]]의 (4)와 (3)에 의해 $\varphi(2) = 1$, $\varphi(1) = 1$이므로 $\varphi(\varphi(2)) = 1$입니다. 법 $2$에는 원시근 $1$이 있으므로 (4)가 쓰이는 경우이고, 셈이 맞습니다.
:::
