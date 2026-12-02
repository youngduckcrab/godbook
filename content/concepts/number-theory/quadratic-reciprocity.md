---
title: 이차 상호법칙
title_en: Law of Quadratic Reciprocity
aliases: [가우스의 이차 상호법칙, 상호법칙, quadratic reciprocity, quadratic reciprocity law]
kind: theorem
field: number-theory
msc: ["11A15"]
level: undergrad
summary: 서로 다른 두 홀수 소수 p = 2m + 1, q = 2m′ + 1 에 대하여 (p/q)(q/p) = (−1)^(mm′) 임을, 표수가 q 인 유한체 위의 가우스 합에 프로베니우스 사상을 써서 먼저 (q/p) = (p*/q) 를 보이는 길로 증명한다.
requires: [prime-number, divisibility, even-and-odd, well-ordering-principle, congruence-modulo-n, prime-power-divisors, quadratic-residue, legendre-symbol, legendre-symbol-of-minus-one, group-homomorphism, ring, ring-basic-properties, ring-homomorphism, integral-domain, field, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, frobenius-map, field-with-element-of-prime-order, gauss-sum, square-of-gauss-sum]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4.1절 Statement of the Quadratic Reciprocity Law, 표 4.1, Theorem 4.1.7 과 그 앞 문단 (p.72), Example 4.1.8 (p.73). 4.2절 Example 4.2.4 (pp.74–75). 4.4절 A Proof of Quadratic Reciprocity Using Gauss Sums, 4.4.1절 Proof of Quadratic Reciprocity (pp.85–86). 4.6절 Exercises, 연습문제 4.3 (p.89), 4.4 (p.90)
    checked: original
    note: "출처 Theorem 4.1.7(p.72)은 서로 다른 홀수 소수 p, q 에 대하여 (p/q) = (−1)^(((p−1)/2)·((q−1)/2)) (q/p) 라고 진술한다. 이 항목의 (3)은 (p − 1)/2, (q − 1)/2 를 m, m′ 으로 쓰고 양변에 (q/p) 를 곱한 꼴이다. 출처는 4.3절에서 구간의 격자점을 세는 첫째 증명을, 4.4.1절(pp.85–86)에서 가우스 합으로 둘째 증명을 한다. 이 항목은 둘째 증명의 줄기를 따르되 다음을 바꿨다. (가) 출처는 복소수 ζ 의 가우스 합 g = g₁ 에 대하여 합동 g^q ≡ g (p*/q) (mod q) 를 환 ℤ[ζ] 에서 차가 q 의 배수라는 뜻으로 쓰고, 환 ℤ[ζ]/(q) 의 표수가 q 라는 것으로 g^q ≡ g_q 를 얻는다(p.86, PDF 93쪽 그림으로 확인). 이 항목은 처음부터 표수가 q 인 유한체에서 가우스 합을 만들고 프로베니우스 사상으로 𝔤₁^q = 𝔤_q 를 등식으로 얻는다. (나) 출처는 'Since g² = p* and p ≠ q, we can cancel g' 라는 한 문장으로 g 를 약분한다(g² 이 법 q 로 가역인 정수 p* 라는 것이 그 근거이다). 이 항목에서는 체에서 𝔤₁ ≠ 0(가우스 합의 제곱의 (4))이라 정역의 소거를 쓴다. (다) 출처는 'Since both residue symbols are ±1 and q is odd, it follows that (q/p) = (p*/q)' 로 ℤ[ζ] 의 합동에서 정수의 등식으로 내려오는데, 그러려면 ℤ[ζ] 에서 q 의 배수인 정수가 ℤ 에서 q 의 배수라는 것이 필요하고 그 증명 안에서는 이것을 보이지 않는다. 이 항목에서는 체의 원소 k·1 사이의 등식이 위수가 소수인 원소를 갖는 유한체의 (3)에 의해 곧바로 법 q 의 합동이 되므로 그 단계가 필요 없다. (1)은 그 마지막 단계의 정수 사실을 진술에 올린 것이다. (라) 출처는 마지막에 Corollary 4.2.3 으로 (p*/q) = (−1)^((q−1)/2·(p−1)/2) (p/q) 를 한 줄로 적고, 이 항목은 m 의 홀짝으로 나누어 보였다. 출처는 4.1절 Theorem 4.1.7 앞 문단(p.72)에서 가우스가 1796년 4월 8일, 19세에 이 정리를 증명했다고 적는다. 예시 '법 7과 법 11'의 (7/11) = −1 은 출처 Example 4.2.4(pp.74–75)의 법 11 의 a⁵ 표(7⁵ ≡ −1)에서도 읽힌다. 확인 질문 '$\\left(\\frac{3}{23}\\right)$을 상호법칙으로 구하라.'는 출처 Example 4.1.8(p.73)이 (3/389) 를 (389/3) = (2/3) 으로 바꾸는 것과 같은 발상이고, 출처 연습문제 4.3(p.89, p ≥ 5 이면 (3/p) 는 p 를 12 로 나눈 나머지로 정해진다)의 한 경우(23 ≡ 11 (mod 12))이다. 확인 질문 '$\\left(\\frac{5}{29}\\right)$을 상호법칙으로 구하라.'는 출처 p.73 이 Theorem 4.1.7 로 (5/p) 를 p 를 5 로 나눈 나머지로 정하는 것과 같은 대상이고, 답 (5/29) = 1 은 출처 표 4.1(p.72)의 칸과 같은 값이다. 반례 'p* 대신 p를 쓴 (2)'의 (−3/7) = 1 은 출처 연습문제 4.4(p.90, p ≡ 1 (mod 3) 이면 (−3/p) = 1)의 한 경우(7 ≡ 1 (mod 3))이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(이차 상호법칙 증명 통독: 프로베니우스 계산, 오일러 판정법을 법 q 에, 소거와 ±1 의 합동). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$와 $q$가 서로 다른 홀수인 [[prime-number|소수]]이고, [[quadratic-residue|이차잉여]]의 (5)에 의해 $p = 2m + 1$, $q = 2m' + 1$인 자연수 $m$, $m'$이 하나씩 정해진다고 하자. $\left(\frac{a}{p}\right)$, $\left(\frac{a}{q}\right)$는 [[legendre-symbol|르장드르 기호]]이고 분수가 아니라 정수이다. 정수 $(-1)^k$ ($k \ge 0$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 정수의 거듭제곱이고, $p^* = (-1)^m p$는 [[square-of-gauss-sum|가우스 합의 제곱]]의 것이다.

1. ($\pm 1$의 합동) $u$, $v$가 각각 $1$이거나 $-1$인 정수이고 $u \equiv v \pmod q$이면 $u = v$이다.
2. (가우스 합으로 얻는 등식) $\left(\frac{q}{p}\right) = \left(\frac{p^*}{q}\right)$이다.
3. (이차 상호법칙) 
   $$
   \left(\frac{p}{q}\right)\left(\frac{q}{p}\right) = (-1)^{mm'}
   $$
   이다. 따라서 $p \equiv 1 \pmod 4$이거나 $q \equiv 1 \pmod 4$이면 $\left(\frac{p}{q}\right) = \left(\frac{q}{p}\right)$이고, $p \equiv q \equiv 3 \pmod 4$이면 $\left(\frac{p}{q}\right) = -\left(\frac{q}{p}\right)$이다.
:::

:::english
Let $p$ and $q$ be distinct odd primes, and let $m$, $m'$ be the natural numbers with $p = 2m + 1$ and $q = 2m' + 1$, determined by item (5) of the entry on quadratic residues. $\left(\frac{a}{p}\right)$ and $\left(\frac{a}{q}\right)$ are Legendre symbols; they are integers, not fractions. For $k \ge 0$ the integer $(-1)^k$ is the integer power of the entry on prime powers and their divisors, and $p^* = (-1)^m p$ is as in the entry on the square of a Gauss sum.

1. (Congruence of $\pm 1$) If $u$ and $v$ are integers each equal to $1$ or $-1$ and $u \equiv v \pmod q$, then $u = v$.
2. (The identity obtained from Gauss sums) $\left(\frac{q}{p}\right) = \left(\frac{p^*}{q}\right)$.
3. (Law of quadratic reciprocity)
   $$
   \left(\frac{p}{q}\right)\left(\frac{q}{p}\right) = (-1)^{mm'}.
   $$
   Hence if $p \equiv 1 \pmod 4$ or $q \equiv 1 \pmod 4$, then $\left(\frac{p}{q}\right) = \left(\frac{q}{p}\right)$, and if $p \equiv q \equiv 3 \pmod 4$, then $\left(\frac{p}{q}\right) = -\left(\frac{q}{p}\right)$.
:::

## 직관

$\left(\frac{p}{q}\right)$는 "$p$가 법 $q$의 제곱인가"이고 $\left(\frac{q}{p}\right)$는 "$q$가 법 $p$의 제곱인가"입니다. 두 물음은 법이 달라 서로 상관이 없어 보이지만, 상호법칙은 두 답이 같거나 정확히 반대이며 어느 쪽인지가 $p$와 $q$를 $4$로 나눈 나머지만으로 정해진다고 말합니다. 그래서 큰 수의 기호를 작은 수의 기호로 바꾸어 계산할 수 있습니다.

증명은 한 원소 $\mathfrak{g}_1^q$를 두 가지로 계산합니다. 표수가 $q$인 체에서 $q$제곱은 덧셈을 지키므로, $\mathfrak{g}_1$의 각 항을 $q$제곱하면 $\zeta^n$이 $\zeta^{qn}$으로 바뀌어 $\mathfrak{g}_1^q = \mathfrak{g}_q = \left(\frac{q}{p}\right) \cdot \mathfrak{g}_1$이 됩니다. 한편 $\mathfrak{g}_1^2 = p^* \cdot 1$이므로 $\mathfrak{g}_1^q = (p^* \cdot 1)^{m'} \mathfrak{g}_1$이고, 오일러 판정법이 $(p^*)^{m'}$을 법 $q$로 $\left(\frac{p^*}{q}\right)$로 바꿉니다. 두 결과에서 $\mathfrak{g}_1$을 소거하면 (2)입니다. 앞의 계산에는 $q$의 표수가, 뒤의 계산에는 법 $q$의 오일러 판정법이 쓰이고, 둘을 잇는 것이 "$k \cdot 1 = l \cdot 1$은 $k \equiv l \pmod q$"입니다.

$q$가 홀수라는 가정은 $q = 2m' + 1$로 써서 $\mathfrak{g}_1^q$를 $\mathfrak{g}_1^2$의 거듭제곱과 $\mathfrak{g}_1$로 나누는 데와, 법 $q$의 르장드르 기호(홀수인 소수에만 정의했습니다)를 쓰는 데와, (1)에서 $q \nmid 2$인 데 쓰입니다. $p \ne q$라는 가정은 표수가 $q$인 체에 위수가 $p$인 원소를 만드는 데와 $p \nmid q$, $q \nmid p^*$인 데 쓰입니다. (3)은 (2)의 $p^*$의 부호 $(-1)^m$을 르장드르 기호로 옮긴 것입니다.

## 증명

:::idea
위수가 소수인 원소를 갖는 유한체의 (1)로 표수가 $q$이고 위수가 $p$인 $\zeta$를 갖는 체를 잡는다. 프로베니우스 사상으로 $\mathfrak{g}_1^q = \left(\frac{q}{p}\right) \cdot \mathfrak{g}_1$이고, $\mathfrak{g}_1^2 = p^* \cdot 1$과 법 $q$의 오일러 판정법으로 $\mathfrak{g}_1^q = \left(\frac{p^*}{q}\right) \cdot \mathfrak{g}_1$이다. $\mathfrak{g}_1 \ne 0$을 소거하면 $\left(\frac{q}{p}\right) \cdot 1 = \left(\frac{p^*}{q}\right) \cdot 1$이 되고, 이것은 법 $q$의 합동이며 (1)로 정수의 등식이 된다.
:::

:::hint
[[frobenius-map|프로베니우스 사상]]의 (1)은 $q$제곱이 환 준동형이고 $k \cdot 1$을 그대로 둔다고 말합니다. $\left(\frac{n}{p}\right) \cdot \zeta^n$의 $q$제곱은 무엇인가요?
:::

:::hint
$q = 2m' + 1$이면 $\mathfrak{g}_1^q = (\mathfrak{g}_1^2)^{m'}\mathfrak{g}_1$입니다. [[legendre-symbol|르장드르 기호]]의 (3)을 법 $q$에 쓰면 $(p^*)^{m'}$은 법 $q$로 무엇과 합동인가요?
:::

:::proof
아래에서 "원소 항목의 ($k$)"는 [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 ($k$), "가우스 합의 ($k$)"는 [[gauss-sum|가우스 합]]의 ($k$), "제곱의 ($k$)"는 [[square-of-gauss-sum|가우스 합의 제곱]]의 ($k$), "기호의 ($k$)"는 [[legendre-symbol|르장드르 기호]]의 ($k$), "−1의 기호의 ($k$)"는 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 ($k$), "곱의 ($k$)"는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 ($k$)이다. 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것이고, 그 항목에서 받아들인 사실에 의해 모든 정수는 짝수이거나 홀수이며 둘 다인 정수는 없다. (L1)은 [[well-ordering-principle|정렬 원리]]의 진술에서 증명한 것이다. 이차잉여의 (5)에 의해 $p \ge 3$, $q \ge 3$이다.

**(1)** $u \ne v$라 하자. $u$, $v$는 $1$, $-1$ 가운데 서로 다른 둘이므로 $u - v$는 $2$이거나 $-2$이다. 합동의 정의에 의해 $q \mid u - v$이므로, 어느 경우든 $q \mid 2$이다($-2 = q c$이면 $2 = q(-c)$). 소수의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $q \le 2$가 되어 $q \ge 3$에 어긋난다((L1)). 따라서 $u = v$이다.

**(2)** *체와 가우스 합.* $p \ne q$이므로 원소 항목의 (1)에 의해 $\operatorname{char} F = q$인 유한체 $F$와 $\operatorname{ord}(\zeta) = p$인 $\zeta \in F^{\times}$가 있다. 이 $\zeta$에 관한 가우스 합 $\mathfrak{g}_a$를 쓴다. 제곱의 (3), (4)에 의해 $\mathfrak{g}_1^2 = p^* \cdot 1$이고 $\mathfrak{g}_1 \ne 0$이다.

*두 기호의 값.* $p \mid q$이면 $p$는 소수 $q$의 양의 약수이고 $p \ne 1$이므로 $p = q$가 되어 어긋나므로 $p \nmid q$이다. 기호의 (1)에 의해 $\left(\frac{q}{p}\right)$는 $1$이거나 $-1$이다. $q \mid p^*$라 하자. −1의 기호의 (1)에 의해 $(-1)^m$은 $\pm 1$이고 $(-1)^m(-1)^m = (-1)^{2m} = 1$이므로 $p = (-1)^m p^*$이고, 따라서 $q \mid p$이다. 위와 같은 까닭으로 $q = p$가 되어 어긋나므로 $q \nmid p^*$이고, 기호의 (1)에 의해 $\left(\frac{p^*}{q}\right)$도 $1$이거나 $-1$이다.

*프로베니우스 사상으로 계산하기.* $q$는 소수이고 $F$는 단위원을 갖는 가환환이며 $\operatorname{char} F = q$이다. [[frobenius-map|프로베니우스 사상]]의 (1)을 그 항목의 $n = 1$, 곧 $q^1 = q$에 쓰면, $\operatorname{Fr}_q(x) = x^q$인 $\operatorname{Fr}_q : F \to F$는 환 준동형이고 모든 정수 $k$에서 $\operatorname{Fr}_q(k \cdot 1) = k \cdot 1$이다. [[ring-homomorphism|환 준동형]]의 정의에 의해 $\operatorname{Fr}_q$는 덧셈을 지키므로 [[group-homomorphism|군 준동형]]의 (6)에 의해 $(F, +)$에서 $(F, +)$로의 준동형이고, [[finite-sums-in-a-ring|환의 유한 합]]의 (7)과 가우스 합의 정의에 의해
$$
\mathfrak{g}_1^q = \sum_{n=1}^{p-1} \operatorname{Fr}_q\Bigl(\left(\frac{n}{p}\right) \cdot \zeta^{n}\Bigr)
$$
이다($1 \cdot n = n$). $1 \le n \le p - 1$인 $n$마다 $k_n = \left(\frac{n}{p}\right)$이라 하자. [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 $k_n \cdot \zeta^n = (k_n \cdot 1)\zeta^n$이고, $\operatorname{Fr}_q$가 곱을 지키고 $\operatorname{Fr}_q(k_n \cdot 1) = k_n \cdot 1$이므로 $\operatorname{Fr}_q(k_n \cdot \zeta^n) = (k_n \cdot 1)(\zeta^n)^q$이다. 원소 항목의 (2)의 (i)에 의해 $\zeta^n \in F^{\times}$이므로 곱의 (8)에 의해 $(\zeta^n)^q$는 군 $F^{\times}$에서의 거듭제곱과 같고, 원소 항목의 (2)의 (ii)에 의해 $(\zeta^n)^q = \zeta^{nq} = \zeta^{qn}$이다. 다시 환의 기본 성질의 (6)에 의해 $\operatorname{Fr}_q(k_n \cdot \zeta^n) = k_n \cdot \zeta^{qn}$이다. 환의 유한 합의 (3)과 가우스 합의 정의, 가우스 합의 (4)에 의해
$$
\mathfrak{g}_1^q = \mathfrak{g}_q = \left(\frac{q}{p}\right) \cdot \mathfrak{g}_1
$$
이다.

*제곱으로 계산하기.* $q = 2m' + 1$이므로 곱의 (6)의 (ii), (iii)에 의해 $\mathfrak{g}_1^q = \mathfrak{g}_1^{2m'} \mathfrak{g}_1^{1} = (\mathfrak{g}_1^2)^{m'} \mathfrak{g}_1$이다(곱의 (6)의 (i)에 의해 $\mathfrak{g}_1^1 = \mathfrak{g}_1$). 원소 항목의 (3)에 의해
$$
(\mathfrak{g}_1^2)^{m'} = (p^* \cdot 1)^{m'} = \bigl((p^*)^{m'}\bigr) \cdot 1
$$
이다. $m'$은 자연수이므로 소수의 거듭제곱과 그 약수의 진술 첫머리에 의해 $(p^*)^{m'}$은 [[legendre-symbol|르장드르 기호]]의 진술의 거듭제곱과 같고, 기호의 (3)을 홀수인 소수 $q = 2m' + 1$에 쓰면 $\left(\frac{p^*}{q}\right) \equiv (p^*)^{m'} \pmod q$이다. $\operatorname{char} F = q$이므로 원소 항목의 (3)에 의해 $\bigl((p^*)^{m'}\bigr) \cdot 1 = \left(\frac{p^*}{q}\right) \cdot 1$이다. 따라서 $\mathfrak{g}_1^q = \bigl(\left(\frac{p^*}{q}\right) \cdot 1\bigr)\mathfrak{g}_1$이다.

*소거하기.* 환의 기본 성질의 (6)에 의해 $\left(\frac{q}{p}\right) \cdot \mathfrak{g}_1 = \bigl(\left(\frac{q}{p}\right) \cdot 1\bigr)\mathfrak{g}_1$이므로, 두 계산과 $F$의 곱셈의 교환법칙에 의해
$$
\mathfrak{g}_1 \Bigl(\left(\frac{q}{p}\right) \cdot 1\Bigr) = \mathfrak{g}_1 \Bigl(\left(\frac{p^*}{q}\right) \cdot 1\Bigr)
$$
이다. [[field|가역원과 체]]의 (3)에 의해 $F$는 정역이고 $\mathfrak{g}_1 \ne 0$이므로, [[integral-domain|영인자와 정역]]의 (1)에 의해 $\left(\frac{q}{p}\right) \cdot 1 = \left(\frac{p^*}{q}\right) \cdot 1$이다. 원소 항목의 (3)에 의해 $\left(\frac{q}{p}\right) \equiv \left(\frac{p^*}{q}\right) \pmod q$이고, 두 기호가 $\pm 1$이므로 (1)에 의해 $\left(\frac{q}{p}\right) = \left(\frac{p^*}{q}\right)$이다.

**(3)** 기호의 (4)를 법 $q$에서 쓰면 $\left(\frac{p^*}{q}\right) = \left(\frac{(-1)^m}{q}\right)\left(\frac{p}{q}\right)$이다. $d = \left(\frac{(-1)^m}{q}\right)$이라 하고 $d = (-1)^{mm'}$임을 보인다.

$m$이 짝수이면 $m = 2s$인 정수 $s$가 있다. −1의 기호의 (1)에 의해 $(-1)^m = 1$이고 기호의 (5)에 의해 $d = \left(\frac{1}{q}\right) = 1$이다. $mm' = 2(sm')$은 짝수이므로 −1의 기호의 (1)에 의해 $(-1)^{mm'} = 1 = d$이다.

$m$이 홀수이면 $m = 2s + 1$인 정수 $s$가 있다. −1의 기호의 (1)에 의해 $(-1)^m = -1$이고, −1의 기호의 (2)를 홀수인 소수 $q$에 쓰면 $d = \left(\frac{-1}{q}\right) = (-1)^{m'}$이다. $mm' = 2(sm') + m'$이고 $s \ge 0$이므로(그렇지 않으면 $m \le -1$) $2(sm') \ge 0$은 짝수이고, −1의 기호의 (1)에 의해 $(-1)^{mm'} = (-1)^{2(sm')}(-1)^{m'} = (-1)^{m'} = d$이다.

어느 경우든 (2)에 의해 $\left(\frac{q}{p}\right) = (-1)^{mm'}\left(\frac{p}{q}\right)$이다. 위에서 본 것과 같이 $q \nmid p$이므로 기호의 (1)에 의해 $\left(\frac{p}{q}\right)$는 $\pm 1$이고 $\left(\frac{p}{q}\right)\left(\frac{p}{q}\right) = 1$이다. 양변에 $\left(\frac{p}{q}\right)$를 곱하면 $\left(\frac{p}{q}\right)\left(\frac{q}{p}\right) = (-1)^{mm'}$이다.

마지막 문장: −1의 기호의 (3)과 (2)에 의해 $p \equiv 1 \pmod 4$인 것은 정확히 $(-1)^m = 1$일 때이고, (1)에 의해 이것은 정확히 $m$이 짝수일 때이다. $q$, $m'$도 같다. $p \equiv 1$이나 $q \equiv 1 \pmod 4$이면 $m$이나 $m'$이 짝수이므로 $mm'$은 짝수이고($m = 2s$이면 $mm' = 2(sm')$), $(-1)^{mm'} = 1$이다. $p \equiv q \equiv 3 \pmod 4$이면 −1의 기호의 (3)에 의해 $p$, $q$ 모두 법 $4$로 $1$과 합동이 아니므로, 앞 문장의 동치에 의해 $m$, $m'$은 짝수가 아니어서 홀수이다. 곧 $m = 2s + 1$, $m' = 2s' + 1$인 정수 $s$, $s'$이 있고, $mm' = 2(2ss' + s + s') + 1$은 홀수이며 $mm' \ge 0$이므로 $(-1)^{mm'} = -1$이다. 앞의 경우 $\left(\frac{p}{q}\right)\left(\frac{q}{p}\right) = 1$의 양변에, 뒤의 경우 $= -1$의 양변에 $\left(\frac{q}{p}\right)$를 곱하면, $\left(\frac{q}{p}\right)\left(\frac{q}{p}\right) = 1$이므로 각각 $\left(\frac{p}{q}\right) = \left(\frac{q}{p}\right)$, $\left(\frac{p}{q}\right) = -\left(\frac{q}{p}\right)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 7과 법 11]
($7 = 2 \cdot 3 + 1$이고 $3^2 > 7$, $11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$이고 $4^2 > 11$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 둘 다 소수입니다.) $7 = 4 \cdot 1 + 3$, $11 = 4 \cdot 2 + 3$이므로 (3)에 의해 $\left(\frac{7}{11}\right) = -\left(\frac{11}{7}\right)$입니다. $11 \equiv 4 = 2^2 \pmod 7$이고 $7 \nmid 2$이므로 [[legendre-symbol|르장드르 기호]]의 (2)와 (5)에 의해 $\left(\frac{11}{7}\right) = \left(\frac{4}{7}\right) = 1$이고, 따라서 $\left(\frac{7}{11}\right) = -1$입니다. 직접 확인하면, 이차잉여의 (6)의 (ii)에 의해 법 $11$의 이차잉여는 $1^2, \dots, 5^2$, 곧 $1, 4, 9, 16, 25$와 합동인 $1, 4, 9, 5, 3$뿐이고 $7$은 그 가운데 없습니다.
:::

:::example[법 13과 법 17]
($13 = 2 \cdot 6 + 1 = 3 \cdot 4 + 1$이고 $4^2 > 13$, $17 = 2 \cdot 8 + 1 = 3 \cdot 5 + 2 = 4 \cdot 4 + 1$이고 $5^2 > 17$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 둘 다 소수입니다.) $13 = 4 \cdot 3 + 1$이므로 (3)에 의해 $\left(\frac{13}{17}\right) = \left(\frac{17}{13}\right)$이고, $17 \equiv 4 = 2^2 \pmod{13}$이므로 [[legendre-symbol|르장드르 기호]]의 (2)와 (5)에 의해 이 값은 $1$입니다. 실제로 $8^2 = 64 = 3 \cdot 17 + 13$이므로 $8^2 \equiv 13 \pmod{17}$입니다.
:::

:::counterexample[p* 대신 p를 쓴 (2)]
(2)의 $p^*$를 $p$로 바꾸면 성립하지 않을 수 있습니다. $p = 3$, $q = 7$이면 ($3$과 $7$이 소수라는 것은 [[quadratic-residue|이차잉여]]의 (8)로 $2^2 > 3$과 $7 = 2 \cdot 3 + 1$, $3^2 > 7$에서 나옵니다) $7 \equiv 1 = 1^2 \pmod 3$이므로 [[legendre-symbol|르장드르 기호]]의 (2)와 (5)에 의해 $\left(\frac{7}{3}\right) = 1$입니다. 한편 이차잉여의 (6)의 (ii)에 의해 법 $7$의 이차잉여는 $1^2, 2^2, 3^2$과 합동인 $1, 4, 2$뿐이므로 $3$은 이차비잉여이고 $\left(\frac{3}{7}\right) = -1$입니다. 곧 $\left(\frac{7}{3}\right) \ne \left(\frac{3}{7}\right)$입니다. $m = 1$이어서 $p^* = -3$이고, $-3 \equiv 4 \pmod 7$이므로 $\left(\frac{-3}{7}\right) = \left(\frac{4}{7}\right) = 1$이 되어 (2)대로 $\left(\frac{7}{3}\right)$과 같습니다.
:::

## 역사와 맥락

출처는 표 4.1 의 $\left(\frac{5}{p}\right)$에서 보이는 것과 같은 관찰로 18세기의 여러 수학자가 추측을 세웠고, 1796년 4월 8일 19세의 가우스가 이 정리를 증명했다고 적고 있습니다. 출처는 이 정리를 두 가지로 증명합니다. 하나는 구간 안의 정수점을 세는 증명이고, 다른 하나는 가우스 합을 쓰는 증명입니다. 이 항목의 증명은 뒤의 것을 표수가 $q$인 유한체에서 한 것입니다.

## 확인 질문

:::check[$\left(\frac{3}{23}\right)$을 상호법칙으로 구하라.]
($23 = 2 \cdot 11 + 1 = 3 \cdot 7 + 2 = 4 \cdot 5 + 3$이고 $5^2 > 23$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $23$은 소수이고, $2^2 > 3$이므로 $3$도 소수입니다.) $3 = 4 \cdot 0 + 3$, $23 = 4 \cdot 5 + 3$이므로 (3)에 의해 $\left(\frac{3}{23}\right) = -\left(\frac{23}{3}\right)$입니다. $23 \equiv 2 \pmod 3$이고, 이차잉여의 (6)의 (ii)에 의해 법 $3$의 이차잉여는 $1^2$과 합동인 $1$뿐이므로 $2$는 이차비잉여입니다. [[legendre-symbol|르장드르 기호]]의 (2)와 (1)에 의해 $\left(\frac{23}{3}\right) = -1$이고, 따라서 $\left(\frac{3}{23}\right) = 1$입니다. 실제로 $7^2 = 49 = 2 \cdot 23 + 3$입니다.
:::

:::check[$\left(\frac{5}{29}\right)$을 상호법칙으로 구하라.]
($29 = 2 \cdot 14 + 1 = 3 \cdot 9 + 2 = 4 \cdot 7 + 1 = 5 \cdot 5 + 4$이고 $6^2 > 29$, $5 = 2 \cdot 2 + 1$이고 $3^2 > 5$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 둘 다 소수입니다.) $29 = 4 \cdot 7 + 1$이므로 (3)에 의해 $\left(\frac{5}{29}\right) = \left(\frac{29}{5}\right)$이고, $29 \equiv 4 = 2^2 \pmod 5$이므로 [[legendre-symbol|르장드르 기호]]의 (2)와 (5)에 의해 $1$입니다. 실제로 $11^2 = 121 = 4 \cdot 29 + 5$입니다.
:::
