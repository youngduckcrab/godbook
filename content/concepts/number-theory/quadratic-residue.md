---
title: 이차잉여
title_en: Quadratic Residue
aliases: [이차비잉여, 이차 잉여, 법 p의 이차잉여, quadratic residue, quadratic nonresidue]
kind: definition
field: number-theory
msc: ["11A15"]
level: undergrad
summary: 소수 p 로 나누어떨어지지 않는 정수 a 가 법 p 에서 어떤 정수의 제곱과 합동이면 이차잉여, 그렇지 않으면 이차비잉여라 하고, 제곱이 합동인 두 수가 ±로만 다르다는 것과 홀수인 소수 p = 2m + 1 에서 1부터 p − 1 까지 이차잉여와 이차비잉여가 m 개씩이라는 것을 보인다.
requires: [prime-number, divisibility, division-theorem, even-and-odd, well-ordering-principle, integer-cancellation, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, euclids-lemma, residues-modulo-n, equivalence-classes-equal-iff-related, integers-modulo-n, group-of-units-modulo-n, power-in-a-group, function, finite-set, number-of-elements-is-unique, image-of-finite-set, disjoint-union-count]
sources:
  - ref: stein-elementary-number-theory
    loc: 4.1절 Statement of the Quadratic Reciprocity Law, Definition 4.1.1 과 그 뒤의 예 (p.70)
    checked: original
    note: "출처는 p 로 나누어떨어지지 않는 정수 a 가 'a square modulo p' 이면 이차잉여, 아니면 이차비잉여라 하고(p.70), 'a square modulo p' 를 따로 정의하지 않는다. 이 항목은 그것을 'x² ≡ a (mod p) 인 정수 x 가 있다'로 정하고 (3)에서 U(p) 의 제곱과 같은 말임을 보였다. 출처의 정의는 p = 2 를 막지 않으며 (7)은 그 경우를 적은 것이다. 출처는 정의 뒤에 법 5 의 제곱 1² , …, 4² 를 늘어놓아 1, 4 가 이차잉여, 2, 3 이 이차비잉여임을 보인다(p.70) — 예시 '법 7의 이차잉여와 이차비잉여'는 같은 발상으로 법 7 에서 한 것이다. 그 예시의 '5 는 법 7 의 이차비잉여' 와 확인 질문 '$\\{1, \\dots, 16\\}$ 안에서 법 $17$의 이차비잉여를 모두 찾고, 개수가 (6)의 (iii)과 맞는지 보라.'의 '5 는 법 17 의 이차비잉여' 는 출처 표 4.1(p.72)의 (5/7) = −1, (5/17) = −1 과 같은 값이다. (4)의 특별한 꼴 'x² ≡ 1 (mod p) 이면 x ≡ ±1' 은 출처가 2.4절 Algorithm 2.4.4(밀러–라빈)의 증명(p.38)에서 Proposition 2.5.3 으로 같은 결론을 얻고, 3.4절 RSA 공격의 설명(p.64)에서 'Proposition 2.5.3 implies that if x² ≡ 1 (mod p) then x = ±1 (mod p)' 라고 적고, Corollary 4.2.3 의 증명(p.74)에서 'x² − 1 has no roots besides +1 and −1' 이라고 쓴다. 출처는 다항식의 근의 개수(Proposition 2.5.3, 2.5.5)로 말하고, 이 항목은 유클리드 보조정리로 증명했다. (6)의 이차잉여가 (p − 1)/2 개라는 것에 대해 출처는 Lemma 4.1.4 의 증명(p.71)에서 제곱이 원시근의 짝수 지수의 거듭제곱 g², g⁴, …, g^(p−1) 이라고 적고, Remark 4.1.5(p.71)에서 제곱 전체의 부분군 H 가 지표 2 라고 적으며, Lemma 4.4.9 의 증명(p.84)에서 'half the elements' 라고 쓴다. 이 항목은 1², …, m² 이 서로 합동이 아님을 보여 셌다. 반례 '법 8에서 제곱이 1과 합동인 3'은 출처 2.5.1절 Polynomials over Z/pZ 첫 문장(p.40, 'x² − 1 has four roots in Z/8Z, namely 1, 3, 5, and 7')과 같은 대상, 같은 결론이고, 연습문제 2.23(법 35 에서 x² − 1 ≡ 0 의 네 해, p.47)과 2.26(x² − 1 의 근이 b 개 이상인 법, p.47)과 같은 발상이다(합성수 법에서 x² ≡ 1 의 해가 ±1 밖에도 있다). 출처 2.5.1절 끝(p.42)도 같은 발상으로 x² − 1 이 Z/15Z 에서 근 1, 4, 11, 14 를 갖는다고 적는다. 확인 질문 '$\\{1, \\dots, 16\\}$ 안에서 법 $17$의 이차비잉여를 모두 찾고, 개수가 (6)의 (iii)과 맞는지 보라.'가 얻는 이차비잉여 3, 5, 6, 7, 10, 11, 12, 14 는 출처 Example 2.5.13(p.43)이 적는 법 17 의 원시근 여덟 개와 같은 수들이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(출처의 정의 주장 대조, p = 3 경계). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$가 [[prime-number|소수]]라 하자. 합동 $a \equiv b \pmod p$는 [[congruence-modulo-n|합동]]의 것이고, 정수 $x$의 제곱 $x^2 = x \cdot x$는 [[congruence-arithmetic|합동의 계산]]의 진술에서 정한 거듭제곱이다.

정수 $a$가 **법 $p$의 이차잉여**(quadratic residue modulo $p$)인 것은 정확히 $p \nmid a$이고 $x^2 \equiv a \pmod p$인 정수 $x$가 있을 때이다. 정수 $a$가 **법 $p$의 이차비잉여**(quadratic nonresidue modulo $p$)인 것은 정확히 $p \nmid a$이고 $x^2 \equiv a \pmod p$인 정수 $x$가 없을 때이다. $p \mid a$인 정수 $a$는 어느 쪽도 아니다. 따라서 모든 정수 $a$는 "$p \mid a$이다", "법 $p$의 이차잉여이다", "법 $p$의 이차비잉여이다" 가운데 정확히 하나를 만족한다.

다음이 성립한다. 아래에서 $a$, $b$, $x$, $y$는 정수이다.

1. (합동인 수) $a \equiv b \pmod p$이면, $p \mid a$인 것은 정확히 $p \mid b$일 때이고, $a$가 법 $p$의 이차잉여인 것은 정확히 $b$가 법 $p$의 이차잉여일 때이며, $a$가 법 $p$의 이차비잉여인 것은 정확히 $b$가 법 $p$의 이차비잉여일 때이다.
2. (제곱) $p \nmid x$이면 $p \nmid x^2$이고 $x^2$은 법 $p$의 이차잉여이다. 또 $p \nmid a$이고 $x^2 \equiv a \pmod p$이면 $p \nmid x$이다.
3. ($U(p)$의 제곱) 동치류 $[a]$와 군 $U(p)$는 [[group-of-units-modulo-n|법 n의 단원군]]의 것이고, $Q \in U(p)$에 대하여 $Q^2$은 군 $U(p)$에서의 [[power-in-a-group|거듭제곱]]이다. $[a] \in U(p)$인 것은 정확히 $p \nmid a$일 때이다. $p \nmid a$이면, $a$가 법 $p$의 이차잉여인 것은 정확히 $[a] = Q^2$인 $Q \in U(p)$가 있을 때이다.
4. (제곱이 합동인 두 수) $x^2 \equiv y^2 \pmod p$인 것은 정확히 $x \equiv y \pmod p$이거나 $x \equiv -y \pmod p$일 때이다. 특히 $x^2 \equiv 1 \pmod p$인 것은 정확히 $x \equiv 1 \pmod p$이거나 $x \equiv -1 \pmod p$일 때이다.
5. (홀수인 소수) $p$가 홀수이면 $p \ge 3$이고, $p = 2m + 1$인 정수 $m$이 정확히 하나 있으며, 이 $m$은 자연수이고 $m < p$이다. 또 이때 $-1$, $0$, $1$ 가운데 서로 다른 두 수는 법 $p$로 합동이 아니다.
6. (이차잉여의 개수) $p$가 홀수이고 $p = 2m + 1$이라 하자.
   - (i) $1 \le k < l \le m$인 정수 $k$, $l$에 대하여 $k^2 \not\equiv l^2 \pmod p$이다.
   - (ii) $p \nmid a$이면, $a$가 법 $p$의 이차잉여인 것은 정확히 $a \equiv k^2 \pmod p$인 $k \in \{1, \dots, m\}$이 있을 때이다.
   - (iii) $\{1, \dots, p - 1\}$의 원소 가운데 법 $p$의 이차잉여 전체의 집합과 법 $p$의 이차비잉여 전체의 집합은 둘 다 원소를 $m$개 갖는다. 특히 $\{1, \dots, p - 1\}$ 안에 법 $p$의 이차비잉여가 있다.
7. ($p = 2$) 홀수인 정수는 모두 법 $2$의 이차잉여이고, 법 $2$의 이차비잉여는 없다.

아래 (8)은 소수 $p$에 대한 위의 가정과 상관없이 정수 $n$, $k$, $a$, $q$, $r$에 대하여 성립하며, 예에서 쓰는 수가 소수임을 확인하는 데 쓴다.

8. (작은 수의 소수 판정) $n \ge 2$와 $k$가 자연수이고 $(k + 1)^2 > n$이라 하자.
   - (i) $2 \le a$인 정수 $a$와 정수 $q$, $r$이 $n = qa + r$, $0 < r < a$를 만족하면 $a \nmid n$이다.
   - (ii) $2 \le a \le k$인 정수 $a$가 모두 $a \nmid n$을 만족하면 $n$은 소수이다. 특히 $k = 1$이면($n = 2$, $3$) 조건이 없으므로 $n$은 소수이다.
:::

:::english
Let $p$ be a prime. Congruence $a \equiv b \pmod p$ is as in the entry on congruence, and the square $x^2 = x \cdot x$ of an integer $x$ is the power defined in the statement of the entry on congruence arithmetic.

An integer $a$ is a **quadratic residue modulo $p$** exactly when $p \nmid a$ and there is an integer $x$ with $x^2 \equiv a \pmod p$. An integer $a$ is a **quadratic nonresidue modulo $p$** exactly when $p \nmid a$ and there is no integer $x$ with $x^2 \equiv a \pmod p$. An integer $a$ with $p \mid a$ is neither. Hence every integer $a$ satisfies exactly one of "$p \mid a$", "$a$ is a quadratic residue modulo $p$", and "$a$ is a quadratic nonresidue modulo $p$".

The following hold. Below, $a$, $b$, $x$, $y$ are integers.

1. (Congruent numbers) If $a \equiv b \pmod p$, then $p \mid a$ exactly when $p \mid b$, $a$ is a quadratic residue modulo $p$ exactly when $b$ is a quadratic residue modulo $p$, and $a$ is a quadratic nonresidue modulo $p$ exactly when $b$ is a quadratic nonresidue modulo $p$.
2. (Squares) If $p \nmid x$, then $p \nmid x^2$ and $x^2$ is a quadratic residue modulo $p$. Also, if $p \nmid a$ and $x^2 \equiv a \pmod p$, then $p \nmid x$.
3. (Squares in $U(p)$) The class $[a]$ and the group $U(p)$ are as in the entry on the group of units modulo $n$, and for $Q \in U(p)$, $Q^2$ is the power in the group $U(p)$. Then $[a] \in U(p)$ exactly when $p \nmid a$. If $p \nmid a$, then $a$ is a quadratic residue modulo $p$ exactly when $[a] = Q^2$ for some $Q \in U(p)$.
4. (Two numbers with congruent squares) $x^2 \equiv y^2 \pmod p$ exactly when $x \equiv y \pmod p$ or $x \equiv -y \pmod p$. In particular, $x^2 \equiv 1 \pmod p$ exactly when $x \equiv 1 \pmod p$ or $x \equiv -1 \pmod p$.
5. (Odd primes) If $p$ is odd, then $p \ge 3$, there is exactly one integer $m$ with $p = 2m + 1$, and this $m$ is a natural number with $m < p$. Moreover, no two different numbers among $-1$, $0$, $1$ are congruent modulo $p$.
6. (Number of quadratic residues) Let $p$ be odd and $p = 2m + 1$.
   - (i) For integers $k$, $l$ with $1 \le k < l \le m$, we have $k^2 \not\equiv l^2 \pmod p$.
   - (ii) If $p \nmid a$, then $a$ is a quadratic residue modulo $p$ exactly when $a \equiv k^2 \pmod p$ for some $k \in \{1, \dots, m\}$.
   - (iii) Among the elements of $\{1, \dots, p - 1\}$, the set of all quadratic residues modulo $p$ and the set of all quadratic nonresidues modulo $p$ both have $m$ elements. In particular, $\{1, \dots, p - 1\}$ contains a quadratic nonresidue modulo $p$.
7. ($p = 2$) Every odd integer is a quadratic residue modulo $2$, and there is no quadratic nonresidue modulo $2$.

Item (8) below holds for integers $n$, $k$, $a$, $q$, $r$ regardless of the assumption on the prime $p$ above, and is used to check that numbers appearing in examples are prime.

8. (Primality of small numbers) Let $n \ge 2$ and $k$ be natural numbers with $(k + 1)^2 > n$.
   - (i) If an integer $a \ge 2$ and integers $q$, $r$ satisfy $n = qa + r$ and $0 < r < a$, then $a \nmid n$.
   - (ii) If $a \nmid n$ for every integer $a$ with $2 \le a \le k$, then $n$ is prime. In particular, if $k = 1$ (so $n = 2$ or $3$), there is no condition and $n$ is prime.
:::

## 직관

시계의 눈금이 $p$칸이라 하고, 모든 정수 $x$를 제곱해서 그 눈금에 찍어 봅니다. 찍히는 눈금(0 은 빼고)이 이차잉여이고, $0$이 아니면서 한 번도 찍히지 않는 눈금이 이차비잉여입니다. "찍힌다"가 정의의 "$x^2 \equiv a$인 $x$가 있다"에 해당하고, 눈금이 같은 정수끼리는 함께 찍히거나 함께 빠지므로((1)) 눈금 하나만 보면 됩니다. 비유가 맞지 않는 곳은 $0$의 눈금입니다. $0 = 0^2$이 찍히지만 정의는 $p \mid a$인 수를 이차잉여에서 뺍니다.

$x$와 $-x$는 제곱이 같습니다. 법이 소수이면 제곱이 같은 것은 이 경우뿐이라는 것이 (4)입니다. $p$가 $(x - y)(x + y)$를 나누면 [[euclids-lemma|유클리드 보조정리]]에 의해 두 인수 가운데 하나를 나누기 때문입니다. 그래서 홀수인 소수 $p = 2m + 1$에서 $1, \dots, p - 1$을 $1, \dots, m$과 그 음수 쪽으로 짝지으면, 제곱이 서로 다른 것은 $1^2, \dots, m^2$의 $m$개뿐이고 이차잉여와 이차비잉여가 반씩 나뉩니다((6)). 법이 소수가 아니면 $(x - y)(x + y)$를 나누어도 두 인수를 나누지 않을 수 있습니다. 반례에서 법 $8$로 봅니다.

$p = 2$에서는 $1 \equiv -1 \pmod 2$이어서 짝이 하나로 겹치고, $0$이 아닌 눈금은 $1$ 하나뿐이며 그것은 $1^2$입니다((7)). 그래서 이차비잉여는 홀수인 소수에서만 생깁니다.

:::remark[정의의 마지막 문장과 (1)–(4)의 증명]
**정의의 마지막 문장.** $p \mid a$이거나 $p \nmid a$이고, 이 둘은 함께 성립하지 않는다. $p \nmid a$이면 $x^2 \equiv a \pmod p$인 정수 $x$가 있거나 없고, 둘이 함께 성립하지 않는다. 앞의 경우가 이차잉여, 뒤의 경우가 이차비잉여이다. 두 정의가 모두 $p \nmid a$를 요구하므로 $p \mid a$인 $a$는 어느 쪽도 아니다.

**(1)** 합동의 정의에 의해 $a - b = pc$인 정수 $c$가 있다. $p \mid a$이면 $a = pd$인 정수 $d$가 있고 $b = a - (a - b) = p(d - c)$이므로 $p \mid b$이다. $p \mid b$이면 $b = pd$이고 $a = b + (a - b) = p(d + c)$이므로 $p \mid a$이다. 따라서 $p \nmid a$인 것은 정확히 $p \nmid b$일 때이다. $x^2 \equiv a \pmod p$이면 [[congruence-is-an-equivalence-relation|합동은 동치관계]]의 추이성에 의해 $x^2 \equiv b \pmod p$이고, 거꾸로 $x^2 \equiv b$이면 대칭성과 추이성에 의해 $x^2 \equiv a$이다. 곧 $x^2 \equiv a$인 정수 $x$가 있는 것은 정확히 $x^2 \equiv b$인 정수 $x$가 있을 때이다. 두 정의의 두 조건이 $a$와 $b$에서 서로 같으므로 이차잉여끼리, 이차비잉여끼리 같다.

**(2)** $p \mid x^2 = x \cdot x$이면 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid x$이다. 따라서 $p \nmid x$이면 $p \nmid x^2$이다. 이때 $x^2 \equiv x^2 \pmod p$(반사성)이므로 $x^2$은 이차잉여의 두 조건을 만족한다. 뒤 문장: $p \mid x$이면 $x = pd$이고 $x^2 = p(dx)$이므로 $p \mid x^2$이며, $x^2 \equiv a$에 (1)을 쓰면 $p \mid a$가 되어 가정에 어긋난다.

**(3)** [[group-of-units-modulo-n|법 n의 단원군]]의 (6)에 의해 $U(p) = \mathbb{Z}_p - \{[0]\}$이다. [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]과 합동의 정의에 의해 $[a] = [0]$인 것은 정확히 $p \mid a - 0 = a$일 때이다. 따라서 $[a] \in U(p)$인 것은 정확히 $p \nmid a$일 때이다.

$p \nmid a$이고 $a$가 이차잉여라 하자. $x^2 \equiv a \pmod p$인 정수 $x$를 잡으면 (2)에 의해 $p \nmid x$이므로 $Q = [x] \in U(p)$이다. 단원군의 (1)에 의해 $\gcd(x, p) = 1$이고, [[power-in-a-group|군의 거듭제곱]]의 (8)에 의해 $Q^2 = [x]^2 = [x^2]$이다. $x^2 \equiv a$이므로 두 동치류가 같을 조건에 의해 $[x^2] = [a]$이고, 따라서 $[a] = Q^2$이다.

거꾸로 $[a] = Q^2$인 $Q \in U(p)$가 있다고 하자. [[integers-modulo-n|법 n의 정수]]의 정의에 의해 $\mathbb{Z}_p$의 원소는 정수의 동치류이므로 $Q = [y]$인 정수 $y$가 있다. 단원군의 (1)에 의해 $\gcd(y, p) = 1$이고, 거듭제곱의 (8)에 의해 $Q^2 = [y^2]$이다. 따라서 $[a] = [y^2]$이고 두 동치류가 같을 조건에 의해 $y^2 \equiv a \pmod p$이다(대칭성). $p \nmid a$이므로 $a$는 이차잉여이다.

**(4)** 정수의 계산으로 $x^2 - y^2 = (x - y)(x + y)$이고 $x + y = x - (-y)$이다. $x^2 \equiv y^2 \pmod p$이면 $p \mid (x - y)(x + y)$이고, 유클리드 보조정리의 (1)에 의해 $p \mid x - y$이거나 $p \mid x - (-y)$이다. 합동의 정의에 의해 $x \equiv y$이거나 $x \equiv -y \pmod p$이다. 거꾸로 $x \equiv y$이면 [[congruence-arithmetic|합동의 계산]]의 (2)에 의해 $x \cdot x \equiv y \cdot y$이고, $x \equiv -y$이면 같은 (2)에 의해 $x \cdot x \equiv (-y)(-y) = y \cdot y$이다. 둘째 문장은 $y = 1$로 둔 것이다($1^2 = 1$).
:::

:::remark[(5)–(8)의 증명]
아래에서 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z7)과 (L1)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이다. 또 [[prime-number|소수]]의 진술에 의해 자연수 $n$의 양의 약수 $d$는 $d \le n$을 만족한다. 이것을 "약수의 크기"라 부른다.

**(5)** $p$는 자연수이고 소수의 진술에 의해 $1$은 소수가 아니므로 $p \ne 1$이며, (Z5)와 (Z1)에 의해 $p \ge 2$이다. $2 = 2 \cdot 1$은 짝수이고 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 짝수이면서 홀수인 정수는 없으므로 $p \ne 2$이고, 다시 (Z5)와 (Z1)에 의해 $p \ge 3$이다. 홀수의 정의에 의해 $p = 2m + 1$인 정수 $m$이 있다. $2m' + 1 = 2m + 1$이면 $2m' = 2m$이고 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $m' = m$이므로 그런 $m$은 하나뿐이다. $m \le 0$이라 하면 (Z2)에 의해 $2m \le 0$이고 $p = 2m + 1 \le 1$이 되어 $p \ge 3$에 어긋나므로((Z7), (L1)) $m > 0$이고, $m$은 자연수이다. $p - m = m + 1 > 0$이므로 $m < p$이다((Z7)).

$-1$, $0$, $1$ 가운데 두 수가 법 $p$로 합동이면 합동의 정의와 대칭성에 의해 $p \mid 1 - 0$, $p \mid 0 - (-1)$, $p \mid 1 - (-1)$ 가운데 하나가 성립한다. 곧 $p \mid 1$이거나 $p \mid 2$이다. 그러면 약수의 크기에 의해 $p \le 1$이거나 $p \le 2$인데, $p \ge 3$이므로 (L1)에 의해 어느 것도 성립하지 않는다.

**(6)의 (i)** $k^2 \equiv l^2$이라 하자. (4)에 의해 $k \equiv l$이거나 $k \equiv -l \pmod p$이다. 앞의 경우 합동의 대칭성에 의해 $p \mid l - k$이고, $k < l$이므로 $l - k$는 자연수이며((Z7)) 약수의 크기에 의해 $p \le l - k$이다. 그런데 $l - k < l \le m < p$이므로 (L1)에 어긋난다. 뒤의 경우 $p \mid k - (-l) = k + l$이고 $k + l \ge 2$는 자연수이므로 $p \le k + l$이다. 그런데 $k + l \le 2m < 2m + 1 = p$이므로 (L1)에 어긋난다. 따라서 $k^2 \not\equiv l^2$이다.

**(6)의 (ii)** $a \equiv k^2$이면 대칭성에 의해 $k^2 \equiv a$이고, $p \nmid a$이므로 $a$는 이차잉여이다. 거꾸로 $a$가 이차잉여라 하고 $x^2 \equiv a$인 $x$를 잡자. $x$를 $p$로 나눈 나머지를 $r$이라 하면 [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 $x \equiv r \pmod p$이고 $0 \le r \le p - 1 = 2m$이다. (2)에 의해 $p \nmid x$이므로 (1)에 의해 $p \nmid r$이고, $p \mid 0$이므로 $r \ne 0$, 곧 $1 \le r$이다. 합동의 계산의 (2)에 의해 $r^2 \equiv x^2 \equiv a$이다. $r \le m$이면 $k = r$로 둔다. $r \ge m + 1$이면 $k = p - r$로 둔다. 그러면 $1 = p - 2m \le k \le p - (m + 1) = m$이고, $k - (-r) = p$이므로 $k \equiv -r$이어서 (4)에 의해 $k^2 \equiv r^2 \equiv a$이다. 어느 경우에도 $k \in \{1, \dots, m\}$이고 대칭성에 의해 $a \equiv k^2$이다.

**(6)의 (iii)** $T = \{1, \dots, p - 1\}$, $A$를 $T$의 원소 가운데 이차잉여 전체, $B$를 $T$의 원소 가운데 이차비잉여 전체의 집합이라 하자. $T$의 원소 $t$는 $1 \le t < p$이므로 $p \mid t$이면 약수의 크기에 의해 $p \le t$가 되어 (L1)에 어긋난다. 따라서 $T$의 모든 원소는 $p$로 나누어떨어지지 않고, 정의의 마지막 문장에 의해 $A$와 $B$ 가운데 정확히 하나에 속한다. 곧 $A \subseteq T$이고 $B = T - A$이다.

각 $k \in \{1, \dots, m\}$에 $k^2$을 $p$로 나눈 나머지 $f(k)$를 대응시키면 함수 $f : \{1, \dots, m\} \to T$가 된다. 실제로 $1 \le k \le m < p$이므로 위와 같이 $p \nmid k$이고, (2)에 의해 $k^2$은 이차잉여이며 $p \nmid k^2$이다. 나머지의 (1)에 의해 $k^2 \equiv f(k)$이고 $0 \le f(k) \le p - 1$이며, (1)에 의해 $p \nmid f(k)$이므로 $f(k) \ne 0$, 곧 $f(k) \in T$이고 $f(k)$는 이차잉여이다. 따라서 $f$의 [[image-of-finite-set|상]] $f(\{1, \dots, m\})$은 $A$에 포함된다. 거꾸로 $a \in A$이면 (ii)에 의해 $a \equiv k^2$인 $k \in \{1, \dots, m\}$이 있고, $k^2 \equiv f(k)$와 함께 $a \equiv f(k)$이다. $0 \le a, f(k) \le p - 1$이므로 나머지의 (1)의 유일성에 의해 $a = f(k)$이다. 따라서 $f(\{1, \dots, m\}) = A$이다.

$f$는 단사이다. $k, l \in \{1, \dots, m\}$이고 $k \ne l$이면 (Z5)에 의해 $k < l$이거나 $l < k$이고, (i)에 의해 $k^2 \not\equiv l^2$이다. 나머지의 (2)에 의해 $k^2$과 $l^2$을 $p$로 나눈 나머지가 다르므로 $f(k) \ne f(l)$이다. [[finite-set|유한집합]]의 (F2)에 의해 $\{1, \dots, m\}$은 원소를 $m$개 갖고, [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|A| = |f(\{1, \dots, m\})| = m$이다. $T$는 원소를 $p - 1 = 2m$개 가지므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|B| = |T - A| = 2m - m = m$이다. $B$가 원소를 $m$개 가지므로 유한집합의 정의에 의해 전단사 $h : \{1, \dots, m\} \to B$가 있고, $m \ge 1$이므로 $1 \in \{1, \dots, m\}$이며 $h(1)$은 $B$의 원소이다. 따라서 $B$는 공집합이 아니다.

**(7)** 홀수인 정수 $a$는 $a = 2t + 1$인 정수 $t$가 있으므로 $a - 1 = 2t$이고 $a \equiv 1 = 1^2 \pmod 2$이다. 짝수이면서 홀수인 정수는 없으므로 $a$는 짝수가 아니고 $2 \nmid a$이다. 따라서 $a$는 법 $2$의 이차잉여이다. 법 $2$의 이차비잉여 $a$가 있다면 $2 \nmid a$이므로 $a$는 짝수가 아니고, 모든 정수가 짝수이거나 홀수이므로 $a$는 홀수이다. 그러면 방금 본 것에 의해 $a$는 이차잉여이고 이차비잉여가 아니어서 모순이다.

**(8)의 (i)** $a \mid n$이면 $n = ca$인 정수 $c$가 있고 $n = ca + 0$, $0 \le 0 < a$이다. [[division-theorem|나눗셈 정리]]의 유일성에 의해 $r = 0$인데 $0 < r$이므로 (Z5)에 어긋난다.

**(8)의 (ii)** $n$이 소수가 아니라 하자. $n \ge 2$이므로 [[prime-number|소수]]의 진술에 의해 $1$도 $n$도 아닌 양의 약수 $d$가 있고, $n = de$인 정수 $e$가 있다. $e \le 0$이면 (Z2)에 의해 $n = de \le 0$이 되므로 $e > 0$이다. $d \ge 1$((Z1))이고 $d \ne 1$이므로 $d \ge 2$이다. $e = 1$이면 $d = n$이 되어 어긋나므로 같은 까닭으로 $e \ge 2$이고, $n = ed$이므로 $e$도 $n$의 양의 약수이다. (Z5)에 의해 $d \le e$이거나 $e < d$이다. 둘 가운데 작은 쪽을 $a$, 다른 쪽을 $b$라 하면 $a \le b$, $2 \le a$, $a \mid n$이고 (Z3)에 의해 $a \cdot a \le a \cdot b = n$이다. $a \ge k + 1$이면 (Z3)을 두 번 써서 $(k + 1)(k + 1) \le a(k + 1) \le a \cdot a \le n$이 되어 $(k + 1)^2 > n$에 어긋나므로((L1), (Z6)), (Z5)와 (Z1)에 의해 $a \le k$이다. 곧 $2 \le a \le k$이고 $a \mid n$이어서 가정에 어긋난다. $k = 1$이면 $2 \le a \le 1$인 정수가 없다. $(k + 1)^2 = 4 > n$이고 $n \ge 2$이므로 $n$은 $2$이거나 $3$이다.
:::

## 예시와 반례

:::example[법 7의 이차잉여와 이차비잉여]
($7 = 2 \cdot 3 + 1$이고 $3^2 > 7$이므로 (8)에 의해 $7$은 소수입니다.) $p = 7 = 2 \cdot 3 + 1$이므로 $m = 3$입니다. $1^2 = 1$, $2^2 = 4$, $3^2 = 9 = 7 + 2$이므로 (6)의 (ii)에 의해 법 $7$로 $1$, $4$, $2$와 합동인 수가 이차잉여이고, $\{1, \dots, 6\}$ 안의 이차잉여는 $1, 2, 4$, 이차비잉여는 $3, 5, 6$으로 셋씩입니다((6)의 (iii)). 음수도 (1)로 판정됩니다. $-3 - 4 = -7$이므로 $-3 \equiv 4 \pmod 7$이고, $-3$은 $2^2 \equiv -3$인 이차잉여입니다. $14 = 7 \cdot 2$는 $7$로 나누어떨어지므로 이차잉여도 이차비잉여도 아닙니다.
:::

:::counterexample[법 8에서 제곱이 1과 합동인 3]
(4)는 법이 소수일 때의 이야기입니다. 법 $8$에서는 $3^2 = 9$이고 $9 - 1 = 8$이므로 $3^2 \equiv 1 \pmod 8$인데, $3 - 1 = 2$와 $3 - (-1) = 4$는 $8$의 배수가 아니므로 $3 \not\equiv 1$이고 $3 \not\equiv -1 \pmod 8$입니다. $8$은 $(3 - 1)(3 + 1) = 8$을 나누지만 $2$도 $4$도 나누지 않습니다. (4)의 증명에서 유클리드 보조정리를 쓰는 단계가 여기서 막힙니다.
:::

## 확인 질문

:::check[$-2$는 법 $19$의 이차잉여인가?]
($19 = 2 \cdot 9 + 1 = 3 \cdot 6 + 1 = 4 \cdot 4 + 3$이고 $5^2 > 19$이므로 (8)에 의해 $19$는 소수입니다.) $19 = 2 \cdot 9 + 1$이고 $19 \nmid -2$입니다. $-2 \equiv 17 \pmod{19}$이고, $6^2 = 36 = 19 + 17$이므로 $6^2 \equiv 17 \equiv -2 \pmod{19}$입니다. 따라서 $-2$는 법 $19$의 이차잉여입니다. (정의를 그대로 쓰면 $x = 6$이 $x^2 \equiv -2$를 만족합니다.)
:::

:::check[$\{1, \dots, 16\}$ 안에서 법 $17$의 이차비잉여를 모두 찾고, 개수가 (6)의 (iii)과 맞는지 보라.]
($17 = 2 \cdot 8 + 1 = 3 \cdot 5 + 2 = 4 \cdot 4 + 1$이고 $5^2 > 17$이므로 (8)에 의해 $17$은 소수입니다.) $17 = 2 \cdot 8 + 1$이므로 $m = 8$입니다. $1^2, \dots, 8^2$은 $1, 4, 9, 16, 25, 36, 49, 64$이고, $17$로 나눈 나머지는 $1, 4, 9, 16, 8, 2, 15, 13$입니다($25 = 17 + 8$, $36 = 34 + 2$, $49 = 34 + 15$, $64 = 51 + 13$). 이 여덟 수가 $\{1, \dots, 16\}$ 안의 이차잉여이고 서로 다릅니다. 나머지 $3, 5, 6, 7, 10, 11, 12, 14$의 여덟 개가 이차비잉여이며, 개수 $8 = m$이 (6)의 (iii)과 맞습니다.
:::
