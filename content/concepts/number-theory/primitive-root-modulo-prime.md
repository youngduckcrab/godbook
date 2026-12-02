---
title: 소수 법의 원시근
title_en: Primitive Roots Modulo a Prime
aliases: [소수를 법으로 하는 원시근의 존재, U(p)는 순환군, primitive roots modulo a prime, existence of primitive roots]
kind: theorem
field: number-theory
msc: ["11A07"]
level: undergrad
summary: 소수 p를 법으로 하는 원시근이 있고 U(p)는 순환군이다. p − 1의 양의 약수 d마다 1 이상 p − 1 이하의 정수 가운데 xᵈ ≡ 1 (mod p)인 것은 정확히 d개이고, 법 p에서의 위수가 d인 것은 정확히 φ(d)개이다.
requires: [division-theorem, fermats-little-theorem, common-divisor-divides-gcd, subset, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, prime-number, well-ordering-principle, divisibility, greatest-common-divisor, congruence-modulo-n, coprime-to-modulus, euler-phi-function, prime-power-divisors, equivalence-classes-equal-iff-related, integers-modulo-n, group, subgroup, power-in-a-group, cyclic-subgroup, order-of-an-element, order-of-cyclic-subgroup, subgroups-of-finite-cyclic-group, group-of-units-modulo-n, field, finite-integral-domain-is-a-field, finite-multiplicative-subgroup-is-cyclic, order-modulo-n, primitive-root-modulo-n, number-of-primitive-roots]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "2.5절 The Structure of (Z/pZ)*, 첫 문단과 그 뒤 두 문단, pp.39–40; 2.5.1절 Polynomials over Z/pZ, Proposition 2.5.5 와 그 증명, SAGE Example 2.5.6, p.41, 그 뒤 문단, p.42; 2.5.2절 Existence of Primitive Roots, Theorem 2.5.8 (Primitive Roots)와 그 증명, pp.42–43, Example 2.5.9, Example 2.5.13, p.43; 2.6절, 연습문제 2.11, p.46; 2.5.1절 첫 문장, p.40; 2.6절, 연습문제 2.23, 2.26, p.47; Answers and Hints, 2장의 23번, p.151"
    checked: original
    note: "출처 Theorem 2.5.8 은 '모든 소수 p 를 법으로 하는 원시근이 있다. 특히 (Z/pZ)* 는 순환군이다'라고 진술하고, p − 1 을 서로 다른 소수의 거듭제곱의 곱으로 쓴 뒤 Proposition 2.5.5(x^d − 1 의 근이 정확히 d 개)로 위수가 q_i^{n_i} 인 a_i 를 각 i 마다 고르고, Lemma 2.5.7(위수가 서로소인 두 원소의 곱)을 되풀이해 곱 a_1 ⋯ a_r 의 위수가 p − 1 임을 보인다. 이 사이트는 이 증명을 따르지 않고, 다항식환과 체 강의에서 이미 증명한 '유한체의 곱셈군은 순환군이다'(그 항목은 유한 아벨군의 기본정리 없이 증명했다)를 ℤ_p 에 써서 (1)을 얻는다. (2)는 출처 Proposition 2.5.5(p.41)의 내용을 1 이상 p − 1 이하의 정수의 개수로 진술한 것이다. 출처는 그것을 x^{p−1} − 1 = (x^d − 1)g(x) 의 근의 개수로 증명하지만, 이 사이트는 (1)을 먼저 얻은 뒤 순환군에서 x^d = e 의 해가 정확히 d 개라는 것으로 증명한다(출처와 순서가 거꾸로이다). (3)의 d 가 p − 1 의 소수의 거듭제곱인 약수인 경우는 출처 Theorem 2.5.8 의 증명(pp.42–43)이 'a^{q_i^{n_i}} = 1 이지만 a^{q_i^{n_i − 1}} ≠ 1 인 a 가 q_i^{n_i} − q_i^{n_i−1} 개 있고, 그 원소들의 위수는 q_i^{n_i}'라고 세는 것과 같은 셈이다. 출처 p.42 의 문단은 x² − 1 이 Z/15Z[x] 에서 네 근 1, 4, 11, 14 를 갖는다는 것으로 Proposition 2.5.5 가 합성수 법에서 거짓임을 보인다. 반례 '법 33에서 제곱이 1과 합동인 수'는 그것과 같은 발상이고 법이 다르다. 출처 2.5.1절 첫 문장(p.40)은 x² − 1 이 Z/8Z 에서 네 근 1, 3, 5, 7 을 갖는다고 적고, 연습문제 2.23(p.47, 법 35 에서 x² − 1 ≡ 0 의 네 해를 구하라. 답 p.151 은 1, 6, 29, 34)과 연습문제 2.26(p.47, x² − 1 ∈ (Z/nZ)[x] 가 근을 b 개 이상 갖는 n 이 있다)도 같은 발상이다. 예시 '법 17에서 네제곱이 1과 합동인 수'는 출처 Example 2.5.9(p.43, p = 13 에서 x⁴ − 1, x² − 1, x³ − 1 의 근을 늘어놓는다)와 SAGE Example 2.5.6(p.41, 법 13 에서 x⁶ + 1 의 근)과 같은 발상이고, 출처 연습문제 2.11(p.46)은 같은 법 17 에서 2 의 위수를 묻는다. 확인 질문 '$p - 1 = 12$인 소수 $p$에서 $1$ 이상 $p - 1$ 이하의 원시근은 몇 개인가?'는 출처 Example 2.5.13(p.43, φ(φ(17)) = 8 개의 원시근)과 같은 셈이고, p = 13 이면 출처 Example 2.5.9 와 같은 법이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(법 23 의 원시근 수와 2 의 위수 11, 법 21 재계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$가 [[prime-number|소수]]라 하자. 동치류 $[x]$는 [[integers-modulo-n|법 n의 정수]], $U(p)$는 [[group-of-units-modulo-n|법 n의 단원군]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], $\operatorname{ord}_p$는 [[order-modulo-n|법 n에서의 위수]], 원시근은 [[primitive-root-modulo-n|법 n의 원시근]]의 것이다. 거듭제곱 $x^d$는 정수의 거듭제곱이고, 원소의 개수는 [[number-of-elements-is-unique|원소의 개수]]의 뜻이다. 오일러 피 함수의 (4)에 의해 $1 \le x \le p - 1$인 모든 정수 $x$는 $\gcd(x, p) = 1$을 만족하므로 $\operatorname{ord}_p(x)$가 정해진다.

1. (원시근의 존재) 법 $p$의 원시근이 있다. 곧 군 $U(p)$는 순환군이다.
2. ($x^d \equiv 1$의 해의 개수) $d$가 $d \mid p - 1$인 자연수이면, $1 \le x \le p - 1$이고 $x^d \equiv 1 \pmod p$인 정수 $x$ 전체의 집합은 원소가 $d$개이다.
3. (위수가 $d$인 수의 개수) $d$가 $d \mid p - 1$인 자연수이면, $1 \le x \le p - 1$이고 $\operatorname{ord}_p(x) = d$인 정수 $x$ 전체의 집합은 원소가 $\varphi(d)$개이다.
:::

:::english
Let $p$ be a prime. The classes $[x]$ are those of the entry on integers modulo $n$, $U(p)$ is the group of units, $\varphi$ is Euler's phi function, $\operatorname{ord}_p$ is the order modulo $p$, and primitive roots are those of the entry on primitive roots modulo $n$. The power $x^d$ is the integer power, and numbers of elements are as in the entry on the number of elements. By (4) of the entry on Euler's phi function every integer $x$ with $1 \le x \le p - 1$ satisfies $\gcd(x, p) = 1$, so $\operatorname{ord}_p(x)$ is defined.

1. (Existence of primitive roots) There is a primitive root modulo $p$. That is, the group $U(p)$ is cyclic.
2. (Number of solutions of $x^d \equiv 1$) If $d$ is a natural number with $d \mid p - 1$, then the set of integers $x$ with $1 \le x \le p - 1$ and $x^d \equiv 1 \pmod p$ has $d$ elements.
3. (Number of residues of order $d$) If $d$ is a natural number with $d \mid p - 1$, then the set of integers $x$ with $1 \le x \le p - 1$ and $\operatorname{ord}_p(x) = d$ has $\varphi(d)$ elements.
:::

## 직관

법이 소수 $p$이면 $\mathbb{Z}_p$는 체이고, $0$이 아닌 원소 전체 $U(p)$는 그 곱셈군입니다. 체의 곱셈군의 유한 부분군은 늘 순환군이므로 $U(p)$는 순환군이고, 그 생성원이 원시근입니다((1)). 그래서 법 $p$와 서로소인 수는 모두 한 원시근 $g$의 거듭제곱 $g^0, g^1, \dots, g^{p-2}$ 가운데 꼭 하나와 합동입니다.

순환군에서는 방정식 $x^d = e$의 해가 $d$가 군의 원소 개수를 나눌 때 정확히 $d$개입니다. $U(p)$가 순환군이므로 합동식 $x^d \equiv 1 \pmod p$는 $p - 1$의 약수 $d$에 대해 법 $p$로 서로 다른 해를 정확히 $d$개 갖습니다((2)). 법이 소수가 아니면 이 셈이 맞지 않을 수 있습니다(아래 반례). 위수가 정확히 $d$인 수는 그 $d$개 가운데 원소 $d$개인 순환군의 생성원에 해당하는 것이므로 $\varphi(d)$개이고, $d = p - 1$이면 원시근의 개수 $\varphi(p - 1)$이 됩니다((3)).

## 증명

:::idea
$\mathbb{Z}_p$가 체이고 그 가역원의 군이 $U(p)$이므로, 유한체의 곱셈군이 순환군이라는 정리에서 (1)이 나온다. (2)와 (3)은 순환군 $U(p)$의 부분군에 대한 셈을, $1$ 이상 $p - 1$ 이하의 정수 $x$에 $[x]$를 대응시키는 전단사로 정수의 셈으로 옮긴 것이다.
:::

:::hint
$1$ 이상 $p - 1$ 이하의 정수 $x$에 $[x] \in U(p)$를 대응시키는 함수가 전단사임을 먼저 보인다.
:::

:::hint
(3)에서 위수가 $d$인 $U(p)$의 원소는 원소가 $d$개인 하나뿐인 부분군의 생성원과 같다.
:::

:::proof
아래에서 "위수의 ($k$)"는 [[order-modulo-n|법 n에서의 위수]]의 ($k$)이다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 $p \ge 2$이다.

**(1)** [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_p$는 체이고 유한집합이다. [[field|가역원과 체]]의 (2)의 (iii)에 의해 $\mathbb{Z}_p^{\times} = U(p)$이고 군 $\mathbb{Z}_p^{\times}$는 군 $U(p)$이다. [[finite-multiplicative-subgroup-is-cyclic|체의 곱셈군의 유한 부분군은 순환군이다]]의 (4)에 의해 $\mathbb{Z}_p^{\times}$는 순환군이므로 $U(p)$는 순환군이고, [[primitive-root-modulo-n|법 n의 원시근]]의 (2)에 의해 법 $p$의 원시근이 있다.

**전단사.** $S = \{1, \dots, p - 1\}$이라 하자. [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $P_p = S$이고 $\varphi(p) = p - 1$이다. [[group-of-units-modulo-n|법 n의 단원군]]의 (1)에 의해 $x \in S$이면 $[x] \in U(p)$이므로, $x$에 $[x]$를 대응시키는 함수 $\beta : S \to U(p)$가 있다. $x, y \in S$이고 $[x] = [y]$이면 위수의 (10)에 의해 $x \equiv y \pmod p$이고, $0 \le x, y \le p - 1$이므로 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 $x = y$이다. 따라서 $\beta$는 단사이다. [[finite-set|유한집합]]의 (F2)에 의해 $S$는 원소를 $p - 1$개 갖고, [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|\beta(S)| = p - 1$이다. 단원군의 (5)에 의해 $|U(p)| = \varphi(p) = p - 1$이므로, $\beta(S) \subseteq U(p)$와 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\beta(S) = U(p)$이다. 따라서 $\beta$는 전단사이다.

이제 $T \subseteq U(p)$이고 $A = \{x \in S : \beta(x) \in T\}$이면 $|A| = |T|$이다. 실제로 $A \subseteq S$이므로 유한집합의 부분집합의 (1)에 의해 $A$는 유한집합이고, $\beta$는 $A$ 위에서 단사이므로 유한집합의 상의 (2)에 의해 $|\beta(A)| = |A|$이다. $\beta(A) \subseteq T$이고, $X \in T$이면 $\beta$가 전사이므로 $\beta(x) = X$인 $x \in S$가 있고 그 $x$는 $A$에 속하므로 $T \subseteq \beta(A)$이다. 따라서 $\beta(A) = T$이고 $|A| = |T|$이다. 이것을 (가)라 하자.

**(2)** (1)에 의해 $U(p) = \langle a \rangle$인 $a$가 있고, $|U(p)| = p - 1$이다. $d \mid p - 1$이므로 [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (4)와 (2)에 의해 $T = \{X \in U(p) : X^d = [1]\}$은 그 항목의 $H_d$이고 원소가 $d$개이다. $x \in S$에 대하여 위수의 (10)에 의해 $\beta(x)^d = [x]^d = [1]$인 것은 정확히 $x^d \equiv 1 \pmod p$일 때이므로, (2)의 집합은 (가)의 $A$이다. (가)에 의해 그 원소는 $d$개이다.

**(3)** (2)의 $T = H_d$를 쓴다. $U(p)$의 원소 $X$가 $\operatorname{ord}(X) = d$를 만족하는 것이 정확히 $X$가 군 $H_d$의 생성원일 때임을 보인다. $\operatorname{ord}(X) = d$이면 [[order-of-an-element|원소의 위수]]의 정의에 의해 $X^d = [1]$이므로 $X \in H_d$이다. $H_d$는 $U(p)$의 부분군이므로 [[cyclic-subgroup|순환 부분군]]의 (2)에 의해 $\langle X \rangle \subseteq H_d$이고, [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $|\langle X \rangle| = d = |H_d|$이다. 유한집합의 부분집합의 (2)에 의해 $\langle X \rangle = H_d$이므로 $X$는 $H_d$의 생성원이다. 거꾸로 $X$가 $H_d$의 생성원이면 순환 부분군의 크기의 (4)에 의해 군 $H_d$에서의 위수가 $|H_d| = d$이고, 원소의 위수의 (9)에 의해 $U(p)$에서도 $\operatorname{ord}(X) = d$이다.

$H_d = \langle a^{n'} \rangle$(유한 순환군의 부분군의 기호)이므로 순환 부분군의 (6)에 의해 $H_d$는 원소가 $d$개인 순환군이다. [[number-of-primitive-roots|원시근의 개수]]의 (1)에 의해 $H_d$의 생성원 전체의 집합 $T'$은 원소가 $\varphi(d)$개이다. 위수의 정의에 의해 $x \in S$에 대하여 $\operatorname{ord}_p(x) = \operatorname{ord}(\beta(x))$이므로, (3)의 집합은 $\{x \in S : \beta(x) \in T'\}$이다. (가)에 의해 그 원소는 $\varphi(d)$개이다.
:::

## 예시와 반례

:::example[법 17에서 네제곱이 1과 합동인 수]
$17$은 소수입니다. $17 = dc$이고 $2 \le d \le 16$이면 $c \ge 2$이고, $d$와 $c$가 둘 다 $5$ 이상이면 $dc \ge 25$이므로 둘 가운데 하나는 $2$, $3$, $4$ 가운데 하나여야 합니다. 그런데 $17 = 2 \cdot 8 + 1 = 3 \cdot 5 + 2 = 4 \cdot 4 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2$, $3$, $4$는 $17$을 나누지 않습니다. $4 \mid 16$이므로 (2)에 의해 $1 \le x \le 16$이고 $x^4 \equiv 1 \pmod{17}$인 $x$는 정확히 $4$개입니다.

$4^2 = 16 \equiv -1 \pmod{17}$이므로 $4^4 \equiv 1$이고, $4^2 \equiv -1 \not\equiv 1$(법 $17$에서 $2 \not\equiv 0$)이므로 [[order-modulo-n|법 n에서의 위수]]의 (2)에 의해 $\operatorname{ord}_{17}(4)$는 $4$를 나누고 $2$를 나누지 않아 $4$입니다(4의 양의 약수는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $1, 2, 4$). 위수의 (2)에 의해 $4^k$($k \ge 0$)는 모두 해이고, $4^0, 4^1, 4^2, 4^3$의 나머지 $1, 4, 16, 13$은 서로 다르므로($4^3 = 64 = 17 \cdot 3 + 13$) 이 넷이 해의 전부입니다. (3)에 의해 그 가운데 위수가 $4$인 것은 $\varphi(4) = 2$개입니다. $1$은 위수가 $1$, $16 \equiv -1$은 $(-1)^2 = 1$이고 $-1 \not\equiv 1$이어서 위수가 $2$이므로, 위수가 $4$인 것은 $4$와 $13$입니다.
:::

:::counterexample[법 33에서 제곱이 1과 합동인 수]
(2)는 법이 소수일 때의 셈이고, 법 $33$에 그대로 옮기면 틀립니다. $1^2 = 1$, $10^2 = 100 = 33 \cdot 3 + 1$, $23^2 = 529 = 33 \cdot 16 + 1$, $32^2 = 1024 = 33 \cdot 31 + 1$이므로 $1$ 이상 $32$ 이하의 서로 다른 네 수 $1, 10, 23, 32$가 모두 $x^2 \equiv 1 \pmod{33}$을 만족합니다. "$x^2 \equiv 1$의 해가 $2$개"가 아니라 적어도 $4$개입니다.
:::

## 확인 질문

:::check[법 $7$에서 $x^4 \equiv 1$인 $1 \le x \le 6$은 몇 개인가?]
$2$개입니다. $4$는 $6$을 나누지 않으므로 (2)를 바로 쓸 수 없습니다. $7$은 소수입니다($7 = dc$이고 $2 \le d \le 6$이면 $c \ge 2$이고 둘 다 $3$ 이상이면 $dc \ge 9$인데, $7 = 2 \cdot 3 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2 \nmid 7$입니다). [[fermats-little-theorem|페르마의 소정리]]의 1에 의해 $x^6 \equiv 1 \pmod 7$입니다. $x^4 \equiv 1$이면 [[order-modulo-n|법 n에서의 위수]]의 (2)에 의해 $\operatorname{ord}_7(x)$는 $4$와 $6$의 공약수이고, [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]에 의해 $\gcd(4, 6) = 2$를 나누므로($4$와 $6$의 공약수는 $6 - 4 = 2$를 나누고 $2$는 공약수이므로 $\gcd(4, 6) = 2$) 다시 위수의 (2)에 의해 $x^2 \equiv 1$입니다. 거꾸로 $x^2 \equiv 1$이면 $x^4 = (x^2)^2 \equiv 1$입니다. 그래서 답은 $x^2 \equiv 1$인 $x$의 개수이고, $2 \mid 6$이므로 (2)에 의해 $2$개입니다($1$과 $6$. $6^2 = 36 = 7 \cdot 5 + 1$).
:::

:::check[$p - 1 = 12$인 소수 $p$에서 $1$ 이상 $p - 1$ 이하의 원시근은 몇 개인가?]
$4$개입니다. 원시근은 위수가 $\varphi(p) = p - 1 = 12$인 수이므로, (3)을 $d = 12$에 쓰면 $\varphi(12)$개입니다. $1$ 이상 $12$ 이하에서 짝수는 공약수 $2$를, $3$과 $9$는 공약수 $3$을 $12$와 가지고, $1, 5, 7, 11$은 제곱이 $12$의 배수에 $1$을 더한 것이어서 $12$와 서로소이므로 $\varphi(12) = 4$입니다.
:::
