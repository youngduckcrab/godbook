---
title: 오일러 판정법
title_en: Euler's Criterion
aliases: [오일러의 판정법, 이차잉여의 오일러 판정법, Euler criterion]
kind: theorem
field: number-theory
msc: ["11A15"]
level: undergrad
summary: 홀수인 소수 p = 2m + 1 과 p 로 나누어떨어지지 않는 정수 a 에 대하여 aᵐ 은 법 p 로 1 이나 −1 과 합동이고, a 가 법 p 의 이차잉여인 것은 정확히 aᵐ ≡ 1 일 때라는 것을, U(p) 가 순환군이라는 것과 페르마의 소정리로 증명한다.
requires: [quadratic-residue, prime-number, divisibility, even-and-odd, well-ordering-principle, integer-cancellation, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, laws-of-exponents-for-integers, fermats-little-theorem, equivalence-classes-equal-iff-related, integers-modulo-n, group-of-units-modulo-n, group, power-in-a-group, laws-of-exponents, order-of-an-element, cyclic-subgroup, field, finite-integral-domain-is-a-field, order-of-a-finite-field, finite-multiplicative-subgroup-is-cyclic]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4.2절 Euler's Criterion, Proposition 4.2.1 (p.73)과 그 증명 (p.74), Corollary 4.2.3 (p.74). 4.1절 Lemma 4.1.4 와 그 증명 (p.71), Remark 4.1.6 (pp.71–72)
    checked: original
    note: "출처 4.2절 첫머리(p.73)는 오일러가 원시근의 존재로 (a/p) ≡ a^((p−1)/2) 를 보였다고 적는다. 출처의 Proposition 4.2.1 은 르장드르 기호로 '(a/p) = 1 인 것은 정확히 a^((p−1)/2) ≡ 1 (mod p) 일 때'라고 진술하고, Corollary 4.2.3 은 x² ≡ a (mod p) 에 해가 없는 것이 정확히 a^((p−1)/2) ≡ −1 일 때라고 진술한다. 이 항목은 르장드르 기호를 쓰지 않고 이차잉여라는 말로 두 진술을 (2)에 모았고, 지수 (p − 1)/2 를 p = 2m + 1 의 m 으로 썼다. 출처의 증명(p.74)은 거듭제곱 사상 ϕ 와 Lemma 4.1.4 의 준동형 ψ 의 핵을 비교하고(핵의 지표가 2 라는 것과 x^((p−1)/2) − 1 의 근의 개수), 거듭제곱 사상이 준동형이라는 것은 연습문제 4.2 로 둔다. 이 항목은 그 길을 따르지 않았다. (2)의 '이차잉여이면 aᵐ ≡ 1' 은 페르마의 소정리로 보였고 — 출처 Remark 4.1.6(pp.71–72)의 'a ≡ b² 이면 a^((p−1)/2) = b^(p−1) ≡ 1' 과 같은 계산이다 — 거꾸로는 (3)의 생성원의 지수의 홀짝으로 보였다. (3)은 출처 Lemma 4.1.4 의 증명(p.71)이 원시근 g 의 거듭제곱을 늘어놓아 '제곱은 짝수 지수의 거듭제곱 전체'라고 한 것과 같은 내용이고, (3)의 끝 문장은 그 증명의 끝 'since g is not a square, ψ(g) = −1' 과 같다. 출처의 증명은 'Since p − 1 is even' 과 목록의 g^(p+1) = g² 로 지수를 줄이고, 이 항목은 지수의 홀짝이 법 p − 1 에서 잘 정해진다는 것을 원소의 위수의 (3)으로 보였다. U(p) 가 순환군이라는 것은 출처 Theorem 2.5.8(p.42)이고 이 항목은 다항식환과 체의 항목을 인용했다. 예시 '법 7에서 a의 세제곱'은 출처 Example 4.2.4(p.74–75, 법 11 에서 a⁵ 을 모두 계산해 이차잉여 {1, 3, 4, 5, 9} 와 맞춘다)와 같은 발상이다. 예시 '법 7의 생성원과 짝수 지수'는 Lemma 4.1.4 의 증명의 목록과 같은 발상이다. 확인 질문 '$3$은 법 $29$의 이차잉여인가?'는 출처 Example 4.2.5(p.75, 3^((p−1)/2) 을 계산해 3 이 법 726377359 의 제곱이 아님을 보인다)와 SAGE Example 4.2.2(p.74, 법 5 에서 a^((p−1)/2) 로 기호를 계산한다)와 같은 발상이다. 확인 질문 '$p = 3$이면 이 판정법은 무엇을 말하는가?'의 결론(2 는 법 3 의 이차비잉여)은 출처 SAGE Example 4.1.3(p.71)의 legendre_symbol(2,3) = −1, legendre_symbol(1,3) = 1 과 같고, '3 으로 나누어떨어지지 않는 수의 제곱은 1 과 합동' 은 출처 연습문제 2.18(p.46)의 답(p.151)이 쓰는 'p² ≡ 1 (mod 3)' 과 같다. (1)은 출처 2.4절 Algorithm 2.4.4(밀러–라빈)의 증명(p.38)이 소수 n 에서 'Proposition 4.2.1 implies that a^(2^(k−1)m) ≡ ±1 (mod n)' 이라고 쓰는 것과 같은 사실이다(2^(k−1)m = (n − 1)/2). 예시 '법 7의 생성원과 짝수 지수'의 생성원 3 은 출처 SAGE Example 2.5.2(p.40)의 표가 법 7 의 가장 작은 원시근으로 내는 수와 같다. 반례 '법 15에서 제곱인 4의 7제곱'의 4² ≡ 1, 4 ≢ ±1 (mod 15) 은 출처 2.5.1절 끝(p.42)이 x² − 1 의 Z/15Z 에서의 근으로 1, 4, 11, 14 를 드는 것과 같은 대상이다. 연습문제 4.8(p.91, 4⁴⁸ 을 97 로 나눈 나머지)의 답(p.152)은 4⁴⁸ = 2⁹⁶ 과 오일러 정리로 1 을 얻는데, (2)의 '이차잉여이면 aᵐ ≡ 1' 의 한 경우이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(출처의 정의 주장 대조, p = 3 경계). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$가 홀수인 [[prime-number|소수]]이고, [[quadratic-residue|이차잉여]]의 (5)에 의해 $p = 2m + 1$인 자연수 $m$이 하나 정해진다고 하자. 정수 $a$의 거듭제곱 $a^m$은 [[congruence-arithmetic|합동의 계산]]의 진술에서 정한 것이고, 이차잉여와 이차비잉여는 [[quadratic-residue|이차잉여]]의 뜻이다. $U(p)$, 동치류 $[a]$는 [[group-of-units-modulo-n|법 n의 단원군]]의 것이고, 군의 거듭제곱 $b^k$, 원소의 위수 $\operatorname{ord}(b)$, $\langle b \rangle$와 생성원은 [[power-in-a-group|군의 거듭제곱]], [[order-of-an-element|원소의 위수]], [[cyclic-subgroup|순환 부분군]]의 것이다. $a$가 $p \nmid a$인 정수라 하자.

1. ($\pm 1$) $a^m \equiv 1 \pmod p$이거나 $a^m \equiv -1 \pmod p$이고, 둘이 함께 성립하지는 않는다.
2. (오일러 판정법) $a$가 법 $p$의 이차잉여인 것은 정확히 $a^m \equiv 1 \pmod p$일 때이다. $a$가 법 $p$의 이차비잉여인 것은 정확히 $a^m \equiv -1 \pmod p$일 때이다.
3. (생성원의 지수) $U(p) = \langle b \rangle$인 $b \in U(p)$가 있고, 그런 $b$는 모두 $\operatorname{ord}(b) = p - 1 = 2m$을 만족한다. 이런 $b$와 $[a] = b^k$인 정수 $k$에 대하여, $a$가 법 $p$의 이차잉여인 것은 정확히 $k$가 짝수일 때이다. 특히 $U(p) = \langle [g] \rangle$인 정수 $g$는 법 $p$의 이차비잉여이다.
:::

:::english
Let $p$ be an odd prime, and let $m$ be the natural number with $p = 2m + 1$, determined by item (5) of the entry on quadratic residues. The power $a^m$ of an integer $a$ is the one defined in the statement of the entry on congruence arithmetic, and quadratic residues and nonresidues are as in the entry on quadratic residues. The group $U(p)$ and the class $[a]$ are as in the entry on the group of units modulo $n$, and the power $b^k$ in a group, the order $\operatorname{ord}(b)$ of an element, $\langle b \rangle$, and generators are as in the entries on powers in a group, the order of an element, and cyclic subgroups. Let $a$ be an integer with $p \nmid a$.

1. ($\pm 1$) Either $a^m \equiv 1 \pmod p$ or $a^m \equiv -1 \pmod p$, and the two do not hold together.
2. (Euler's criterion) $a$ is a quadratic residue modulo $p$ exactly when $a^m \equiv 1 \pmod p$. $a$ is a quadratic nonresidue modulo $p$ exactly when $a^m \equiv -1 \pmod p$.
3. (Exponents of a generator) There is $b \in U(p)$ with $U(p) = \langle b \rangle$, and every such $b$ satisfies $\operatorname{ord}(b) = p - 1 = 2m$. For such $b$ and an integer $k$ with $[a] = b^k$, $a$ is a quadratic residue modulo $p$ exactly when $k$ is even. In particular, an integer $g$ with $U(p) = \langle [g] \rangle$ is a quadratic nonresidue modulo $p$.
:::

## 직관

$U(p)$는 원소 $b$ 하나의 거듭제곱 $b^1, b^2, \dots, b^{2m} = [1]$로 모두 얻어지는 순환군입니다((3)). 이것을 눈금이 $2m$개인 원형 트랙이라 하고, $b^k$를 출발점에서 $k$칸 간 자리라 합시다. 어떤 원소를 제곱하는 것은 간 칸 수를 두 배로 하는 것이므로, 제곱으로 갈 수 있는 자리는 짝수 칸의 자리입니다. 이것이 (3)의 "이차잉여인 것은 정확히 $k$가 짝수일 때"입니다. 비유가 맞지 않는 곳은 칸 수가 하나로 정해지지 않는다는 점입니다. $k$칸과 $k + 2m$칸은 같은 자리이므로, 홀짝이 자리마다 하나로 정해진다는 것은 $2m$이 짝수라는 데서 나옵니다(증명에서 원소의 위수의 (3)으로 봅니다).

$m$제곱은 간 칸 수를 $m$배로 합니다. 짝수 칸 $2c$의 자리는 $2cm$칸, 곧 트랙을 $c$바퀴 돌아 출발점 $[1]$로 돌아옵니다. 홀수 칸의 자리는 $m$제곱하면 출발점으로 돌아오지 않고, 그 자리의 제곱은 출발점이므로 (1)에 의해 $-1$의 자리입니다. 이것이 (2)입니다. 증명은 앞 방향을 원형 트랙 대신 [[fermats-little-theorem|페르마의 소정리]]로 더 짧게 보입니다. $a \equiv x^2$이면 $a^m \equiv x^{2m} = x^{p-1} \equiv 1$입니다.

(1)의 "$1$이거나 $-1$"은 $(a^m)^2 = a^{p-1} \equiv 1$과 [[quadratic-residue|이차잉여]]의 (4)에서 나오고, 법이 소수라는 가정은 이 단계와 페르마의 소정리, $U(p)$가 순환군이라는 사실 등에서 쓰입니다. 법이 홀수인 합성수 $15$이면 $a = 4$에서 (1)이 깨집니다. 반례에서 봅니다. $p$가 홀수라는 가정은 $m$을 정하는 데와, (1)의 두 경우가 겹치지 않는다는 데($1 \not\equiv -1$) 쓰입니다.

## 증명

:::idea
(1)은 페르마의 소정리 $a^{2m} \equiv 1$에 "제곱이 $1$과 합동이면 $\pm 1$"을 쓴다. (3)은 생성원 $b$로 $[a] = b^k$라 쓰고, 이차잉여이면 $[a] = (b^s)^2 = b^{2s}$이므로 $k \equiv 2s \pmod{2m}$이 짝수라는 것이다. (2)의 앞 방향은 페르마의 소정리, 뒤 방향은 $b^{km} = [1]$에서 $2m \mid km$, 곧 $k$가 짝수임을 얻는 것이다.
:::

:::hint
$\mathbb{Z}_p$가 유한체라는 것을 보이면 [[finite-multiplicative-subgroup-is-cyclic|체의 곱셈군의 유한 부분군은 순환군이다]]의 (4)를 쓸 수 있습니다. 그 군 $\mathbb{Z}_p^{\times}$가 $U(p)$와 같다는 것은 [[field|가역원과 체]]의 어느 번호에 있나요?
:::

:::hint
$a^m \equiv 1$에서 $k$가 짝수임을 보이려면 $[a]^m$을 두 가지로 계산합니다. 하나는 [[power-in-a-group|군의 거듭제곱]]의 (8)로 $[a^m]$, 다른 하나는 [[laws-of-exponents|지수법칙]]의 (2)로 $b^{km}$입니다.
:::

:::proof
아래에서 "이차잉여의 ($k$)"는 [[quadratic-residue|이차잉여]]의 ($k$)이다. $p \nmid a$이므로 이차잉여의 (3)에 의해 $[a] \in U(p)$이고, [[group-of-units-modulo-n|법 n의 단원군]]의 (1)에 의해 $\gcd(a, p) = 1$이다. 단원군의 (2)에 의해 $U(p)$의 항등원은 $[1]$이다.

**(1)** [[fermats-little-theorem|페르마의 소정리]]의 (1)에 의해 $a^{p-1} \equiv 1 \pmod p$이다. $p - 1 = 2m$이고, [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (3)에 의해 $(a^m)^2 = a^{2m} = a^{p-1}$이다. 따라서 $(a^m)^2 \equiv 1 \pmod p$이고, 이차잉여의 (4)를 $x = a^m$에 쓰면 $a^m \equiv 1$이거나 $a^m \equiv -1 \pmod p$이다. 둘이 함께 성립하면 [[congruence-is-an-equivalence-relation|합동은 동치관계]]의 대칭성과 추이성에 의해 $1 \equiv -1 \pmod p$가 되는데, 이것은 이차잉여의 (5)에 어긋난다.

**(3)** [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_p$는 체이고 $|\mathbb{Z}_p| = p$이므로 유한집합이다. 곧 [[order-of-a-finite-field|유한체의 원소 개수]]의 뜻으로 $\mathbb{Z}_p$는 유한체이다. [[finite-multiplicative-subgroup-is-cyclic|체의 곱셈군의 유한 부분군은 순환군이다]]의 (4)에 의해 $\mathbb{Z}_p^{\times}$는 순환군이고, $\mathbb{Z}_p^{\times} = \langle b \rangle$인 $b$는 모두 $\operatorname{ord}(b) = |\mathbb{Z}_p| - 1 = p - 1$을 만족한다. $p \ge 2$이므로 [[field|가역원과 체]]의 (2)의 (iii)에 의해 군 $\mathbb{Z}_p^{\times}$는 군 $U(p)$이다. 따라서 $U(p) = \langle b \rangle$인 $b \in U(p)$가 있고, 그런 $b$는 모두 $\operatorname{ord}(b) = p - 1 = 2m$을 만족한다.

이런 $b$와 $[a] = b^k$인 정수 $k$를 잡자. $k$가 짝수이면 $k = 2c$인 정수 $c$가 있고, [[laws-of-exponents|지수법칙]]의 (2)에 의해 $[a] = b^{2c} = b^{c \cdot 2} = (b^c)^2$이다. [[cyclic-subgroup|순환 부분군]]의 정의에 의해 $b^c \in \langle b \rangle = U(p)$이므로, 이차잉여의 (3)에 의해 $a$는 이차잉여이다.

거꾸로 $a$가 이차잉여라 하자. 이차잉여의 (3)에 의해 $[a] = Q^2$인 $Q \in U(p)$가 있고, $U(p) = \langle b \rangle$이므로 $Q = b^s$인 정수 $s$가 있다. 지수법칙의 (2)에 의해 $b^k = [a] = (b^s)^2 = b^{2s}$이다. $b$의 위수는 $2m$으로 유한하므로 [[order-of-an-element|원소의 위수]]의 (3)에 의해 $k \equiv 2s \pmod{2m}$, 곧 $k - 2s = 2m \cdot t$인 정수 $t$가 있다. 그러면 $k = 2(s + mt)$이고 $s + mt$는 정수이므로 $k$는 짝수이다.

끝 문장: $U(p) = \langle [g] \rangle$이면 $[g] \in U(p)$이므로 이차잉여의 (3)에 의해 $p \nmid g$이다. $b = [g]$로 두면 [[power-in-a-group|군의 거듭제곱]]의 (1)에 의해 $[g] = b^1$이고, $1 = 2 \cdot 0 + 1$은 홀수이므로 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 짝수가 아니다. 방금 보인 것에 의해 $g$는 이차잉여가 아니고, $p \nmid g$이므로 이차잉여의 정의의 마지막 문장에 의해 이차비잉여이다.

**(2)** $a$가 이차잉여라 하자. $x^2 \equiv a \pmod p$인 정수 $x$를 잡으면 이차잉여의 (2)에 의해 $p \nmid x$이다. 대칭성과 [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $a^m \equiv (x^2)^m \pmod p$이고, 정수의 지수법칙의 (3)에 의해 $(x^2)^m = x^{2m} = x^{p-1}$이며, 페르마의 소정리의 (1)에 의해 $x^{p-1} \equiv 1 \pmod p$이다. 따라서 $a^m \equiv 1 \pmod p$이다.

거꾸로 $a^m \equiv 1 \pmod p$라 하자. (3)의 $b$를 잡으면 $[a] \in U(p) = \langle b \rangle$이므로 $[a] = b^k$인 정수 $k$가 있다. 군의 거듭제곱의 (8)에 의해 $[a]^m = [a^m]$이고, $a^m \equiv 1$이므로 [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]에 의해 $[a^m] = [1]$이다. 한편 지수법칙의 (2)에 의해 $[a]^m = (b^k)^m = b^{km}$이다. 따라서 $b^{km} = [1]$이고, 원소의 위수의 (2)에 의해 $2m \mid km$이다. $km = 2m \cdot c$인 정수 $c$를 잡으면 $m \cdot k = m \cdot (2c)$이고 $m \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $k = 2c$, 곧 $k$는 짝수이다. (3)에 의해 $a$는 이차잉여이다.

둘째 문장: $p \nmid a$이므로 이차잉여의 정의의 마지막 문장에 의해 $a$가 이차비잉여인 것은 정확히 $a$가 이차잉여가 아닐 때이고, 첫째 문장에 의해 이것은 정확히 $a^m \not\equiv 1$일 때이며, (1)에 의해 이것은 정확히 $a^m \equiv -1 \pmod p$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 7에서 a의 세제곱]
($7 = 2 \cdot 3 + 1$이고 $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $7$은 소수입니다.) $p = 7 = 2 \cdot 3 + 1$이므로 $m = 3$입니다. $a = 1, \dots, 6$의 세제곱은 $1, 8, 27, 64, 125, 216$이고, $8 = 7 + 1$, $27 = 28 - 1$, $64 = 63 + 1$, $125 = 126 - 1$, $216 = 217 - 1$이므로 법 $7$로 차례로 $1, 1, -1, 1, -1, -1$과 합동입니다. (2)에 의해 $1, 2, 4$가 이차잉여이고 $3, 5, 6$이 이차비잉여입니다. 직접 계산한 $1^2 = 1$, $3^2 = 9 \equiv 2$, $2^2 = 4$와 맞습니다.
:::

:::example[법 7의 생성원과 짝수 지수]
($7 = 2 \cdot 3 + 1$이고 $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $7$은 소수입니다.) $3$의 거듭제곱 $3, 9, 27, 81, 243, 729$를 $7$로 나눈 나머지는 $3, 2, 6, 4, 5, 1$입니다($9 = 7 + 2$, $27 = 21 + 6$, $81 = 77 + 4$, $243 = 238 + 5$, $729 = 728 + 1$). 그래서 $b = [3]$은 $U(7)$의 원소 여섯 개를 모두 내고 $U(7) = \langle [3] \rangle$이며, $\operatorname{ord}([3]) = 6 = 2m$입니다. 짝수 지수의 $b^2 = [2]$, $b^4 = [4]$, $b^6 = [1]$이 이차잉여 $2, 4, 1$이고, 홀수 지수의 $b^1 = [3]$, $b^3 = [6]$, $b^5 = [5]$가 이차비잉여입니다((3)). 생성원을 준 $3$ 자신이 이차비잉여입니다.
:::

:::counterexample[법 15에서 제곱인 4의 7제곱]
$15 = 2 \cdot 7 + 1$은 홀수이지만 소수가 아닙니다($15 = 3 \cdot 5$). $4 = 2^2$은 제곱이고 $15 \nmid 4$인데, $4^2 = 16 = 15 + 1 \equiv 1 \pmod{15}$이므로 $4^7 = 4^6 \cdot 4 = (4^2)^3 \cdot 4 \equiv 4 \pmod{15}$입니다. $4 - 1 = 3$과 $4 + 1 = 5$는 $15$의 배수가 아니므로 $4^7$은 $1$과도 $-1$과도 합동이 아닙니다. (1)의 증명에서 "제곱이 $1$과 합동이면 $\pm 1$"([[quadratic-residue|이차잉여]]의 (4))을 쓰는 단계가 법 $15$에서는 깨집니다. $4^2 \equiv 1$이지만 $4 \not\equiv \pm 1 \pmod{15}$입니다.
:::

## 확인 질문

:::check[$3$은 법 $29$의 이차잉여인가?]
($29 = 2 \cdot 14 + 1 = 3 \cdot 9 + 2 = 4 \cdot 7 + 1 = 5 \cdot 5 + 4$이고 $6^2 > 29$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $29$는 소수입니다.) $29 = 2 \cdot 14 + 1$이므로 $3^{14}$을 봅니다. $3^3 = 27 \equiv -2$이고, $3^6 = (3^3)^2 \equiv 4$, $3^{12} = (3^6)^2 \equiv 16$, $3^{14} = 3^{12} \cdot 3^2 \equiv 16 \cdot 9 = 144 = 5 \cdot 29 - 1 \equiv -1 \pmod{29}$입니다. (2)에 의해 $3$은 법 $29$의 이차비잉여입니다.
:::

:::check[$p = 3$이면 이 판정법은 무엇을 말하는가?]
($2^2 > 3$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $3$은 소수입니다.) $3 = 2 \cdot 1 + 1$이므로 $m = 1$이고 $a^1 = a$입니다. (2)는 $3 \nmid a$인 정수 $a$가 법 $3$의 이차잉여인 것이 정확히 $a \equiv 1 \pmod 3$일 때이고, 이차비잉여인 것이 정확히 $a \equiv -1 \equiv 2 \pmod 3$일 때라고 말합니다. 실제로 $1^2 = 1$, $2^2 = 4 \equiv 1 \pmod 3$이어서 $3$으로 나누어떨어지지 않는 수의 제곱은 모두 $1$과 합동이고, $2$는 법 $3$의 이차비잉여입니다.
:::
