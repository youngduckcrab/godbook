---
title: 법 n의 원시근
title_en: Primitive Root Modulo n
aliases: [원시근, 정수론의 원시근, primitive root modulo n, primitive root]
kind: definition
field: number-theory
msc: ["11A07"]
level: undergrad
summary: 법 n과 서로소이고 법 n에서의 위수가 φ(n)인 정수를 법 n의 원시근이라 한다. g가 원시근인 것은 [g]가 U(n)의 생성원일 때이고, 원시근이 있는 것은 U(n)이 순환군일 때이다. 원시근 g가 있으면 법 n과 서로소인 모든 정수는 1, g, …, g^(φ(n)−1) 가운데 꼭 하나와 합동이다.
requires: [even-and-odd, divisibility, prime-number, division-theorem, laws-of-exponents-for-integers, congruence-arithmetic, well-ordering-principle, greatest-common-divisor, congruence-modulo-n, congruence-is-an-equivalence-relation, coprime-to-modulus, euler-phi-function, prime-power-divisors, equivalence-classes-equal-iff-related, integers-modulo-n, group, power-in-a-group, cyclic-subgroup, group-of-units-modulo-n, order-of-an-element, order-of-cyclic-subgroup, order-modulo-n]
sources:
  - ref: stein-elementary-number-theory
    loc: "2.5절 The Structure of (Z/pZ)*, Definition 2.5.1 (Primitive Root), p.39, 그 뒤 두 문단과 SAGE Example 2.5.2, p.40; 2.5.2절, Theorem 2.5.8 의 증명 첫 문장, p.42, Example 2.5.9, Example 2.5.10, p.43; Proposition 2.5.12 의 증명, p.43; 2.1.2절, SAGE Example 2.1.17, pp.25–26; 연습문제 2.27 의 답 (p.151); 2.1.2절, Definition 2.1.18 뒤, p.26; 4.1절, Lemma 4.1.4 의 증명, p.71"
    checked: original
    note: "출처 Definition 2.5.1 은 원시근을 '(Z/nZ)* 의 원소로서 위수가 φ(n) 인 것', 곧 잉여류로 정의한다. 이 사이트는 정수 g 로 정의하고, [g] 가 U(n) 의 생성원이라는 것과 같음을 (1)로 증명한다. (1)은 출처 Proposition 2.5.12 의 증명(p.43)이 '법 n 의 원시근은 (Z/nZ)* 의 생성원이다'라고 적는 것과 같은 내용이다. (2)의 '원시근이 있으면 U(n) 은 순환군' 쪽은 출처 p.40 의 첫 문단이 소수 p 에 대해 '(Z/pZ)* 의 위수가 p − 1 이므로 원시근이 있으면 (Z/pZ)* 는 순환군'이라고 적는 것과 같은 논법이다. (5)의 n = 2 는 출처 SAGE Example 2.5.2(p.40)가 p = 2 의 가장 작은 원시근을 1 로 내는 것, Theorem 2.5.8 의 증명 첫 문장(p.42, 'since 1 is a primitive root')과 같은 내용이다. 확인 질문 '$-1$은 법 $3$의 원시근인가?'는 SAGE Example 2.5.2(p.40)가 법 3 의 가장 작은 양의 원시근을 2 로 내는 것과 같은 대상을 다룬다(−1 ≡ 2 (mod 3)). 예시 '법 22에서 7의 거듭제곱'은 출처 Example 2.5.9(p.43, 법 13 에서 2 의 거듭제곱을 차례로 늘어놓아 원시근임을 확인한다)와 SAGE Example 2.1.17(pp.25–26, 법 10 에서 3 의 거듭제곱이 네 개씩 되풀이된다)과 같은 발상이다. 반례 '법 12에서 서로소인 수의 위수'는 출처 Example 2.5.10(p.43, (Z/8Z)* 의 네 원소의 위수가 모두 2 를 나누는데 φ(8) = 4)과 연습문제 2.27 의 답(p.151)과 같은 발상이고 법이 다르다. (3)의 (ii)는 출처 4.1절 Lemma 4.1.4 의 증명(p.71)이 소수 p 의 원시근 g 로 (Z/pZ)* 의 원소를 g, g², …, g^{p−1} = 1 로 늘어놓는 것과 같은 내용을 법 n 에서 진술한 것이다. 반례 '법 12에서 서로소인 수의 위수'의 1, 5, 7, 11 과 φ(12) = 4 는 출처 Definition 2.1.18 뒤(p.26)의 ϕ(12) = #{1, 5, 7, 11} = 4 와 같은 셈이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(약수 법에서의 위수 문장의 반례 확인, 진술 (10) 보강). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$이 자연수라 하자. 동치류 $[g]$는 [[integers-modulo-n|법 n의 정수]], $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], 법 $n$에서의 위수 $\operatorname{ord}_n$은 [[order-modulo-n|법 n에서의 위수]]의 것이다. 생성원, $\langle [g] \rangle$, 순환군은 [[cyclic-subgroup|순환 부분군]]의 것이고, $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $g^k$($g^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다.

정수 $g$가 **법 $n$의 원시근**(primitive root modulo $n$)인 것은 정확히 $\gcd(g, n) = 1$이고 $\operatorname{ord}_n(g) = \varphi(n)$일 때이다. 다음이 성립한다.

1. (생성원) 정수 $g$가 법 $n$의 원시근인 것은 정확히 $\gcd(g, n) = 1$이고 $[g]$가 군 $U(n)$의 생성원일 때, 곧 $\gcd(g, n) = 1$이고 $U(n) = \langle [g] \rangle$일 때이다.
2. (원시근이 있을 조건) 법 $n$의 원시근이 있는 것은 정확히 $U(n)$이 순환군일 때이다.
3. (거듭제곱으로 쓰기) $g$가 법 $n$의 원시근이라 하자.
   - (i) $0$ 이상인 모든 정수 $j$에 대하여 $\gcd(g^j, n) = 1$이다. $0 \le k < l \le \varphi(n) - 1$인 정수 $k$, $l$에 대하여 $g^k \not\equiv g^l \pmod n$이다.
   - (ii) $\gcd(y, n) = 1$인 모든 정수 $y$에 대하여, $y \equiv g^k \pmod n$이고 $0 \le k \le \varphi(n) - 1$인 정수 $k$가 정확히 하나 있다.
   - (iii) (ii)의 $y$와 $k$에 대하여, $0$ 이상인 정수 $j$가 $y \equiv g^j \pmod n$을 만족하는 것은 정확히 $j \equiv k \pmod{\varphi(n)}$일 때이다.
4. (합동인 수) $g$가 법 $n$의 원시근이고 정수 $g'$이 $g' \equiv g \pmod n$을 만족하면 $g'$도 법 $n$의 원시근이다.
5. (법 $1$과 법 $2$) 모든 정수는 법 $1$의 원시근이다. 법 $2$의 원시근은 정확히 홀수이다.
:::

:::english
Let $n$ be a natural number. The classes $[g]$ are those of the entry on integers modulo $n$, $U(n)$ is the group of units modulo $n$, $\varphi$ is Euler's phi function, and the order modulo $n$, $\operatorname{ord}_n$, is that of the entry on the order modulo $n$. Generators, $\langle [g] \rangle$ and cyclic groups are those of the entry on cyclic subgroups, and for an integer $k \ge 0$ the integer power $g^k$ (with $g^0 = 1$) is that of the entry on prime powers and their divisors.

An integer $g$ is a **primitive root modulo $n$** exactly when $\gcd(g, n) = 1$ and $\operatorname{ord}_n(g) = \varphi(n)$. The following hold.

1. (Generators) An integer $g$ is a primitive root modulo $n$ exactly when $\gcd(g, n) = 1$ and $[g]$ is a generator of the group $U(n)$, that is, when $\gcd(g, n) = 1$ and $U(n) = \langle [g] \rangle$.
2. (When primitive roots exist) There is a primitive root modulo $n$ exactly when $U(n)$ is a cyclic group.
3. (Writing as powers) Let $g$ be a primitive root modulo $n$.
   - (i) For every integer $j \ge 0$, $\gcd(g^j, n) = 1$. For integers $k$, $l$ with $0 \le k < l \le \varphi(n) - 1$, $g^k \not\equiv g^l \pmod n$.
   - (ii) For every integer $y$ with $\gcd(y, n) = 1$ there is exactly one integer $k$ with $0 \le k \le \varphi(n) - 1$ and $y \equiv g^k \pmod n$.
   - (iii) For $y$ and $k$ as in (ii), an integer $j \ge 0$ satisfies $y \equiv g^j \pmod n$ exactly when $j \equiv k \pmod{\varphi(n)}$.
4. (Congruent numbers) If $g$ is a primitive root modulo $n$ and an integer $g'$ satisfies $g' \equiv g \pmod n$, then $g'$ is also a primitive root modulo $n$.
5. (Moduli $1$ and $2$) Every integer is a primitive root modulo $1$. The primitive roots modulo $2$ are exactly the odd integers.
:::

## 직관

법 $n$과 서로소인 수의 위수는 $\varphi(n)$을 넘지 못합니다([[order-modulo-n|법 n에서의 위수]]의 (4)). 원시근은 그 위수가 가장 큰 값 $\varphi(n)$에 이르는 수입니다. 그런 $g$의 거듭제곱 $1, g, g^2, \dots, g^{\varphi(n)-1}$은 법 $n$으로 서로 다르고, 법 $n$과 서로소인 잉여류는 모두 $\varphi(n)$개이므로 이 거듭제곱들이 그 잉여류를 빠짐없이 한 번씩 지나갑니다((3)). 군의 말로는 $[g]$ 하나가 $U(n)$ 전체를 만들어 낸다는 것입니다((1)).

시곗바늘이 한 번에 정해진 칸만큼 움직이며 처음 자리로 돌아오기 전에 모든 칸을 한 번씩 들르는 경우에 비유할 수 있습니다. 칸이 법 $n$과 서로소인 잉여류이고, 한 번 움직임이 $g$를 곱하는 것입니다. 법 $n$과 서로소이지만 원시근이 아닌 수는 처음 자리로 돌아오기 전에 일부 칸만 들릅니다.

모든 법에 원시근이 있지는 않습니다. 법 $12$에서는 서로소인 수의 위수가 모두 $2$ 이하인데 $\varphi(12) = 4$입니다(아래 반례). 원시근이 있다는 것은 $U(n)$이 순환군이라는 것과 같은 말입니다((2)).

:::remark[(1)–(5)의 증명]
아래에서 "위수의 ($k$)"는 [[order-modulo-n|법 n에서의 위수]]의 ($k$)이다. 위수의 (10)에 의해 $\gcd(g, n) = 1$인 정수 $g$와 $0$ 이상인 정수 $k$에 대하여 군 $U(n)$에서 $[g]^k = [g^k]$이고, 정수 $y$, $z$에 대하여 $[y] = [z]$인 것은 정확히 $y \equiv z \pmod n$일 때이다. 이 둘을 각각 (가), (나)라 부른다.

**(1)** $\gcd(g, n) = 1$이라 하자. 위수의 정의에 의해 $\operatorname{ord}_n(g) = \operatorname{ord}([g])$이고, [[group-of-units-modulo-n|법 n의 단원군]]의 (5)에 의해 $U(n)$은 유한군이고 $|U(n)| = \varphi(n)$이다. [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 $[g]$가 $U(n)$의 생성원인 것은 정확히 $\operatorname{ord}([g]) = |U(n)|$, 곧 $\operatorname{ord}_n(g) = \varphi(n)$일 때이다.

**(2)** 원시근 $g$가 있으면 (1)에 의해 $U(n) = \langle [g] \rangle$이므로 [[cyclic-subgroup|순환 부분군]]의 (6)에 의해 $U(n)$은 순환군이다. 거꾸로 $U(n)$이 순환군이면 $U(n) = \langle P \rangle$인 $P \in U(n)$이 있고, 단원군의 정의에 의해 $P = [g]$이고 $\gcd(g, n) = 1$인 정수 $g$가 있다. (1)에 의해 $g$는 원시근이다.

**(3)** (i) 위수의 (6)에 의해 $\gcd(g^j, n) = 1$이다. [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)을 $a = [g]$, $\operatorname{ord}([g]) = \varphi(n)$에 쓰면 $0 \le k < l \le \varphi(n) - 1$일 때 $[g]^k \ne [g]^l$이다. (가)에 의해 $[g^k] \ne [g^l]$이고, (나)에 의해 $g^k \not\equiv g^l \pmod n$이다.

(ii) 단원군의 (1)에 의해 $[y] \in U(n)$이고 (1)에 의해 $U(n) = \langle [g] \rangle$이다. 순환 부분군의 크기의 (1)에 의해 $\langle [g] \rangle$의 원소는 $0 \le k \le \varphi(n) - 1$인 정수 $k$에 대한 $[g]^k$이므로, $[y] = [g]^k = [g^k]$인 그런 $k$가 있고((가)) (나)에 의해 $y \equiv g^k \pmod n$이다. 그런 $k$가 둘, $k \ne k'$이라 하자. [[well-ordering-principle|정렬 원리]]의 (Z5)에 의해 $k < k'$이거나 $k' < k$이다. 앞의 경우 합동의 대칭성과 추이성에 의해 $g^k \equiv y \equiv g^{k'} \pmod n$이어서 (i)에 어긋나고, 뒤의 경우도 $k$와 $k'$을 바꾸어 같다. 따라서 $k$는 하나뿐이다.

(iii) 합동의 대칭성과 추이성에 의해 $y \equiv g^j \pmod n$인 것은 정확히 $g^k \equiv g^j \pmod n$일 때이고, 위수의 (3)에 의해 이것은 정확히 $k \equiv j \pmod{\operatorname{ord}_n(g)}$, 곧 $j \equiv k \pmod{\varphi(n)}$일 때이다.

**(4)** 위수의 (5)에 의해 $\gcd(g', n) = 1$이고 $\operatorname{ord}_n(g') = \operatorname{ord}_n(g) = \varphi(n)$이다.

**(5)** 법 $1$. 정수 $g$에 대하여 $1 \ne 0$이므로 $\gcd(g, 1)$이 정해진다. $g$와 $1$의 공약수 $d$는 $1$을 나누므로 $d \le 1$이고([[prime-number|소수]]의 진술은 양의 약수에 대해 말하고, $d \le 0$이면 이미 $d \le 1$이다), [[greatest-common-divisor|최대공약수]]의 (i)과 정렬 원리의 (L2)에 의해 $\gcd(g, 1) = 1$이다. [[euler-phi-function|오일러 피 함수]]의 (3)에 의해 $\varphi(1) = 1$이고, 위수의 (9)에 의해 $\operatorname{ord}_1(g) = 1 = \varphi(1)$이다.

법 $2$. 위수의 (9)의 증명에서처럼 $2$는 소수이므로 오일러 피 함수의 (4)에 의해 $\varphi(2) = 1$이고, $\gcd(g, 2) = 1$인 모든 정수 $g$에서 위수의 (9)에 의해 $\operatorname{ord}_2(g) = 1 = \varphi(2)$이다. 따라서 법 $2$의 원시근은 정확히 $\gcd(g, 2) = 1$인 정수 $g$이다. [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 대로 모든 정수는 짝수이거나 홀수이고 둘 다인 것은 없다. $g$가 짝수이면 $g = 2a$인 정수 $a$가 있어 $2$가 $g$와 $2$의 공약수이므로 $\gcd(g, 2) \ge 2$이다. $g$가 홀수이면 $g = 2a + 1$인 정수 $a$가 있고, $g$와 $2$의 공약수 $d$는 $g - 2a = 1$을 나누므로 $d \le 1$이어서 $\gcd(g, 2) = 1$이다. 따라서 $\gcd(g, 2) = 1$인 것은 정확히 $g$가 홀수일 때이다.
:::

## 예시와 반례

:::example[법 22에서 7의 거듭제곱]
$7$의 거듭제곱을 차례로 $22$로 나눈 나머지를 구하면, 앞의 나머지에 $7$을 곱해 다시 나누는 방법으로
$$
\begin{aligned}
&7^0 \equiv 1,\ 7^1 \equiv 7,\ 7^2 \equiv 5, \\
&7^3 \equiv 13,\ 7^4 \equiv 3,\ 7^5 \equiv 21, \\
&7^6 \equiv 15,\ 7^7 \equiv 17,\ 7^8 \equiv 9, \\
&7^9 \equiv 19,\ 7^{10} \equiv 1
\end{aligned}
$$
입니다(법 $22$). 예를 들어 $7 \cdot 7 = 49 = 22 \cdot 2 + 5$, $5 \cdot 7 = 35 = 22 + 13$, $19 \cdot 7 = 133 = 22 \cdot 6 + 1$입니다. 각 단계는 [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (1) $7^{k+1} = 7^k \cdot 7$과 [[congruence-arithmetic|합동의 계산]]의 (2)입니다.

$7^{10} - 1 = 22q$인 정수 $q$가 있으므로 $7$과 $22$의 양의 공약수는 $1 = 7 \cdot 7^9 - 22q$를 나누어 $1$뿐이고, $\gcd(7, 22) = 1$입니다. $1 \le k \le 9$에서 나머지 $7, 5, 13, \dots, 19$는 $1$이 아니고 $0$ 이상 $21$ 이하이므로 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 $7^k \not\equiv 1 \pmod{22}$입니다. 그래서 $7^m \equiv 1 \pmod{22}$인 자연수 $m$은 $10$ 이상이고, [[order-modulo-n|법 n에서의 위수]]의 (1)에 의해 $\operatorname{ord}_{22}(7) = 10$입니다.

위의 열 나머지 $1, 3, 5, 7, 9, 13, 15, 17, 19, 21$은 $7$의 거듭제곱과 합동이므로 위수의 (6)과 법과 서로소인 수의 성질의 (1)에 의해 $22$와 서로소이고, $1$ 이상 $22$ 이하의 나머지 열두 수(짝수 열하나와 $11$)는 $2$나 $11$을 $22$와 공약수로 가지므로 $22$와 서로소가 아닙니다. 따라서 $P_{22}$는 이 열 수이고 $\varphi(22) = 10$입니다. $\operatorname{ord}_{22}(7) = \varphi(22)$이므로 $7$은 법 $22$의 원시근이고, (3)에 의해 법 $22$와 서로소인 모든 정수는 위의 $7^0, \dots, 7^9$ 가운데 꼭 하나와 합동입니다.
:::

:::counterexample[법 12에서 서로소인 수의 위수]
$1$ 이상 $12$ 이하의 정수 가운데 짝수는 $2$를, $3$과 $9$는 $3$을 $12$와 공약수로 가집니다. 남는 $1, 5, 7, 11$은 제곱이
$$
\begin{aligned}
&1,\quad 25 = 12 \cdot 2 + 1, \\
&49 = 12 \cdot 4 + 1,\quad 121 = 12 \cdot 10 + 1
\end{aligned}
$$
이어서 모두 법 $12$로 $1$과 합동입니다. $r^2 - 1 = 12q$이면 $1 = r \cdot r - 12q$이므로 $r$과 $12$의 양의 공약수는 $1$뿐이고, 네 수는 모두 $12$와 서로소입니다. 따라서 $\varphi(12) = 4$입니다.

$\gcd(x, 12) = 1$인 정수 $x$는 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (4)에 의해 이 네 수 가운데 하나 $r$과 합동이고, [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $x^2 \equiv r^2 \equiv 1 \pmod{12}$입니다. [[order-modulo-n|법 n에서의 위수]]의 (2)에 의해 $\operatorname{ord}_{12}(x) \mid 2$이고, [[prime-number|소수]]의 진술(양의 약수는 그 수 이하)에 의해 $\operatorname{ord}_{12}(x) \le 2 < 4 = \varphi(12)$입니다. 그래서 법 $12$의 원시근은 없고, (2)에 의해 $U(12)$는 순환군이 아닙니다.
:::

## 확인 질문

:::check[$-1$은 법 $3$의 원시근인가?]
그렇습니다. $3$의 양의 약수 $d$는 [[prime-number|소수]]의 진술에 의해 $1 \le d \le 3$이고, $3 = 2 \cdot 1 + 1$이고 $0 \le 1 < 2$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2 \nmid 3$입니다. 그래서 $3$의 양의 약수는 $1$, $3$뿐이고 $3$은 소수이며, [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(3) = 2$입니다. $-1$과 $3$의 공약수 $d$는 $-1 = dc$이면 $1 = d(-c)$이므로 $1$을 나누어 $d \le 1$이고, $\gcd(-1, 3) = 1$입니다.

$(-1)^2 = 1$이므로 $(-1)^2 \equiv 1 \pmod 3$입니다. $-1 \equiv 2 \pmod 3$이고 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 $2 \not\equiv 1 \pmod 3$이므로 $-1 \not\equiv 1 \pmod 3$이고, [[order-modulo-n|법 n에서의 위수]]의 (9)에 의해 $\operatorname{ord}_3(-1) \ne 1$입니다. 위수의 (2)에 의해 $\operatorname{ord}_3(-1)$은 $2$를 나누므로 $1$이나 $2$이고, 따라서 $2 = \varphi(3)$입니다.
:::

:::check[$g$가 법 $n$의 원시근이고 $\varphi(n) = 6$이면, $g^{20}$은 $0 \le k \le 5$인 어느 $g^k$와 법 $n$으로 합동인가?]
$g^2$입니다. $20 - 2 = 18 = 6 \cdot 3$이므로 $20 \equiv 2 \pmod 6$이고, (3)의 (iii)을 $y = g^{20}$에 쓰면 ($y$는 (3)의 (i)에 의해 법 $n$과 서로소입니다) $y \equiv g^j$인 것은 정확히 $j$가 (ii)의 $k$와 법 $6$으로 합동일 때입니다. $j = 20$이 그런 $j$이므로 $k \equiv 20 \equiv 2 \pmod 6$이고, $0 \le k \le 5$에서 그런 $k$는 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 $2$뿐입니다.
:::
