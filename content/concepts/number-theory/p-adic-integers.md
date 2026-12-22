---
title: p진 정수환
title_en: The Ring of p-adic Integers
aliases: [p진 정수, 법 pⁿ 으로 줄이기, p-adic integer, ring of p-adic integers, reduction modulo p^n]
kind: definition
field: number-theory
msc: ["11S99", "13J10"]
level: undergrad
summary: p진 절댓값이 1 이하인 p진수를 p진 정수라 한다. p진 정수 전체는 p진수체의 부분환이고 맞물린 잉여류의 열의 환과 동형이며, 절댓값이 1 인 것이 가역원이다. p진 정수마다 법 pⁿ 의 동치류가 하나씩 정해지고 이것은 핵이 pⁿ 의 배수 전체인 환 준동형이다. 분모가 p 로 나누어떨어지지 않는 유리수가 유리수인 p진 정수이고, p진 정수환은 정수 전체의 폐포이며 완비이다.
requires: [set, function, image-and-preimage, prime-number, congruence-modulo-n, congruence-is-an-equivalence-relation, inverse-modulo-n, euler-phi-of-prime-power, integers-modulo-n, group-of-units-modulo-n, group-homomorphism, real-power, ring, subring, integral-domain, field, ideal, ring-homomorphism, universal-property-of-field-of-fractions, open-ball, open-ball-is-open, interior-and-closure, closed-set-and-limits, cauchy-sequence-in-metric-space, complete-metric-space, closed-subset-of-complete-space, absolute-value-on-a-field, continuity-of-field-operations, non-archimedean-absolute-value, p-adic-absolute-value, compatible-residue-sequences, p-adic-numbers, completeness-of-p-adic-numbers]
sources:
  - ref: semmes-p-adic-numbers
    loc: "p.6, 식 (38)–(40)과 그 앞뒤; p.6–7, 식 (41)–(44)"
    checked: original
    note: "출처의 식 (39)는 이 항목과 같이 p진 정수를 절댓값이 1 이하인 p진수로 정의한다. 출처는 그 집합이 ℤ 의 ℚ_p 안의 폐포라는 것을 (7)의 (i)과 같은 뜻으로 증명하는데, 유리수로 어림한 뒤 유리수를 다시 정수로 어림하는 두 단계를 거친다. 유리수를 정수로 어림하는 데에는 등비급수를 쓴다. 이 항목은 앞 항목의 정수 어림을 쓴다. 식 (40)과 (42)는 p 의 거듭제곱의 배수 전체를 절댓값으로 나타낸 것으로 (3)의 (i)의 일부이고, 식 (44)의 cell 이 (3)의 (i)의 a 가 있는 닫힌 공이다. p진 정수가 부분환이고 p 의 배수 전체가 아이디얼이라는 것은 p.6 에 있다. 출처는 법 pʲ 의 정수의 환과 ℤ_p 를 pʲℤ_p 로 나눈 몫환이 동형이라는 것으로 적고, (5)의 사상은 식 (41) 뒤에서 말한 역함수와 같은 내용이다. 출처의 ℤ_p 가 이 항목의 p진 정수환이다. p.6 의 둘째 문단은 b 가 p 로 나누어떨어지지 않는 정수이면 a/b 가 p진 거리로 정수의 수열의 극한이라고 적는다. (6)의 (i)과 같은 분수를 다룬다."
  - ref: caruso-p-adic-computations
    loc: "1.1.1절 Down-to-earth definition (p.4); 1.1.2절 Second definition: projective limits, Proposition 1.1 과 증명, 그 뒤의 문단 (p.5–6); 1.1.3절 Valuation and norm 의 마지막 두 문단 (p.6–7); 1.1.4절 Completeness, Proposition 1.2 의 증명의 마지막 문단 (p.7)"
    checked: original
    note: "출처는 p진 정수를 자릿수의 무한한 형식적 합으로 정의하고, 법 pⁿ 으로 줄이는 환 준동형 π_n 을 처음 n 개의 자릿수로 정한다. (5)의 사상과 같은 것이다. 가역원의 판정 (5)의 (iv)는 Proposition 1.1 의 (a)이고, 절댓값으로 말한 (2)의 (i)은 1.1.3절의 마지막 문단에 있다. 그 문단은 p진 정수 전체가 닫힌 단위 공이고 덧셈에 닫혀 있다는 것이 실수의 경우와 다르다고 적는다. 반례 '실수의 닫힌 구간 [−1, 1]'이 같은 대비이다. 정수 전체가 p진 정수환에서 조밀하다는 (7)의 (i)의 내용은 Proposition 1.2 의 증명 안에 있고, 출처는 자릿수로 만든 부분합을 쓴다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Algebraic perspective 절, Definition of ℤ_p 소절의 정의 [Introducing ℤ_p] 와 Constructing ℚ_p 소절의 명제 [Non-multiples of p are all invertible], tex/calculus/p-adic.tex:117–127, 199–216; 주의 [½ is an integer for p > 2], 234–243; Analytic perspective 절, Completeness 소절의 마지막 문장, 469–473"
    checked: original
    note: "출처의 ℤ_p 는 맞물린 열의 환이고, (1)의 (ii)에 의해 이 항목의 환과 동형이다. 가역원의 판정은 첫째 성분으로 말한다. 234–243행의 주의는 1/2 이 3진 정수라는 것이고 (6)의 (i)의 한 경우이다. 469–473행은 ℚ_p 를 완비화로 먼저 정하는 경우 ℤ_p 를 절댓값이 1 이하인 원소의 집합으로 정한다고 적는다. 이 항목의 정의와 같은 식이다."
  - ref: stein-algebraic-number-theory
    loc: "14.2.1절 p-adic Numbers 의 첫 문단 (p.148)"
    checked: original
    note: "출처는 p진 정수를 주는 것이 소수의 거듭제곱마다 맞물린 동치류를 주는 것과 같다고 적는다. (1)의 (ii)가 이것이다. 증명은 적혀 있지 않다."
  - ref: mathlib4-p-adic-numbers
    loc: "NumberTheory/Padics/PadicIntegers.lean:62 (subring), :386 (isUnit_iff), :441 (isUnit_den), :486 (norm_le_pow_iff_mem_span_pow), :585 (isFractionRing); NumberTheory/Padics/RingHoms.lean:447 (toZModPow), :459 (ker_toZModPow), :478 (zmod_cast_comp_toZModPow), :512 (denseRange_intCast)"
    checked: original
    note: "차례로 (1)의 (i), (2)의 (i), 절댓값이 1 이하인 유리수의 분모가 가역원이라는 것, (3)의 (i)의 일부, (1)의 (iii), (5)의 사상과 그 핵, 큰 n 에서 작은 n 으로 줄이는 것과의 관계, 정수의 조밀성에 해당하는 정의와 정리이다. 출처는 p진 정수환을 이 항목과 같이 절댓값이 1 이하인 p진수의 부분환으로 정의한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진수체 $\mathbb{Q}_p$, $p$진 절댓값 $|\cdot|_p$, $p$진수에서 $p$의 지수, 환 준동형 $j_p : \mathbb{Q} \to \mathbb{Q}_p$와 유리수를 $\mathbb{Q}_p$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이다. $[a]_m$은 정수 $a$의 법 $m$의 동치류([[compatible-residue-sequences|맞물린 잉여류의 열]])이다.

**p진 정수환.**
$$
\widehat{\mathbb{Z}}_p = \{x \in \mathbb{Q}_p : |x|_p \le 1\}
$$
로 정하고 **$p$진 정수환**(ring of $p$-adic integers)이라 한다. 그 원소를 **$p$진 정수**($p$-adic integer)라 한다. 많은 책이 이 환을 $\mathbb{Z}_p$로 쓴다. 이 사이트에서 $\mathbb{Z}_n$은 [[integers-modulo-n|법 n의 정수]]의 환이고 $\mathbb{Z}_p$는 원소가 $p$개인 체이므로, 모자를 씌워 구별한다.

정수 $n$에 대하여 $p^n\widehat{\mathbb{Z}}_p = \{p^n y : y \in \widehat{\mathbb{Z}}_p\}$로 쓰고, $a \in \mathbb{Q}_p$에 대하여 $a + p^n\widehat{\mathbb{Z}}_p = \{a + z : z \in p^n\widehat{\mathbb{Z}}_p\}$로 쓴다. $n$은 음수여도 된다.

다음이 성립한다.

1. (환)
   - (i) $\widehat{\mathbb{Z}}_p$는 $1$을 포함하는 $\mathbb{Q}_p$의 [[subring|부분환]]이고 [[integral-domain|정역]]이다. 모든 정수는 $\widehat{\mathbb{Z}}_p$의 원소이다.
   - (ii) 맞물린 열의 환 $\mathsf{S}_p$에서 $\widehat{\mathbb{Z}}_p$로의 환 동형사상 $\iota$가 있어, 모든 $z \in \mathsf{S}_p$와 자연수 $n$, 정수 $a$에 대하여 $z(n) = [a]_{p^n}$인 것이 정확히 $|\iota(z) - a|_p \le p^{-n}$인 것이다.
   - (iii) 모든 $x \in \mathbb{Q}_p$에 대하여 $p^n x \in \widehat{\mathbb{Z}}_p$인 정수 $n \ge 0$이 있다. $\mathbb{Q}_p$와 포함 함수 $\widehat{\mathbb{Z}}_p \to \mathbb{Q}_p$의 쌍은 $\widehat{\mathbb{Z}}_p$의 [[universal-property-of-field-of-fractions|분수체 꼴의 쌍]]이다.
2. (가역원) $\widehat{\mathbb{Z}}_p^{\times}$는 $\widehat{\mathbb{Z}}_p$의 [[field|가역원]] 전체의 군이다.
   - (i) $\widehat{\mathbb{Z}}_p^{\times} = \{x \in \mathbb{Q}_p : |x|_p = 1\}$이다. $x \in \widehat{\mathbb{Z}}_p$가 가역원인 것은 정확히 $x \notin p\widehat{\mathbb{Z}}_p$일 때이다.
   - (ii) $x \in \mathbb{Q}_p$이고 $x \ne 0$이면 $x = p^k u$인 정수 $k$와 $u \in \widehat{\mathbb{Z}}_p^{\times}$의 쌍 $(k, u)$가 정확히 하나 있고, $k$는 $x$에서 $p$의 지수이다. $x \in \widehat{\mathbb{Z}}_p$인 것은 정확히 $k \ge 0$일 때이다.
   - (iii) $x \in \mathbb{Q}_p$이고 $x \notin \widehat{\mathbb{Z}}_p$이면 $x \ne 0$이고 $x^{-1} \in p\widehat{\mathbb{Z}}_p$이다.
   - (iv) 정수 $a$에 대하여 $a \in \widehat{\mathbb{Z}}_p^{\times}$인 것은 정확히 $p \nmid a$일 때이다.
3. ($p^n$의 배수와 공) $n$은 정수이다.
   - (i) $p^n\widehat{\mathbb{Z}}_p = \{x \in \mathbb{Q}_p : |x|_p \le p^{-n}\}$이고, 이것은 $\mathbb{Q}_p$의 닫힌 공 $C(0, p^{-n})$이면서 [[open-ball|열린 공]] $B(0, p^{-n+1})$이다. 더 일반적으로 $a \in \mathbb{Q}_p$이면 $a + p^n\widehat{\mathbb{Z}}_p = C(a, p^{-n}) = B(a, p^{-n+1})$이다.
   - (ii) $m \ge n$인 정수 $m$에 대하여 $p^m\widehat{\mathbb{Z}}_p \subseteq p^n\widehat{\mathbb{Z}}_p$이다.
   - (iii) $n \ge 0$이면 $p^n\widehat{\mathbb{Z}}_p$는 환 $\widehat{\mathbb{Z}}_p$의 [[ideal|아이디얼]]이다.

**합동.** $n$이 $0$ 이상인 정수이고 $x, y \in \widehat{\mathbb{Z}}_p$일 때 $x \equiv y \pmod{p^n}$은 $x - y \in p^n\widehat{\mathbb{Z}}_p$라는 뜻이다. (3)의 (i)에 의해 이것은 $|x - y|_p \le p^{-n}$과 같은 말이다.

4. (합동의 성질) $n$은 $0$ 이상인 정수이고 $x$, $x'$, $y$, $y'$은 $\widehat{\mathbb{Z}}_p$의 원소이다.
   - (i) $x$, $y$가 정수이면 이 합동은 [[congruence-modulo-n|정수의 합동]] $x \equiv y \pmod{p^n}$과 같은 말이다.
   - (ii) $\equiv$는 $\widehat{\mathbb{Z}}_p$ 위의 동치관계이다. $x \equiv x'$이고 $y \equiv y' \pmod{p^n}$이면 $x + y \equiv x' + y'$, $x - y \equiv x' - y'$, $xy \equiv x'y' \pmod{p^n}$이다. $m \le n$인 정수 $m \ge 0$에 대하여 $x \equiv y \pmod{p^n}$이면 $x \equiv y \pmod{p^m}$이다.
   - (iii) 모든 자연수 $n$에서 $x \equiv y \pmod{p^n}$이면 $x = y$이다.
   - (iv) (맞물린 수열) $(x_n)$이 $\widehat{\mathbb{Z}}_p$의 수열이고 모든 자연수 $n$에서 $x_{n+1} \equiv x_n \pmod{p^n}$이면, 모든 자연수 $n$에서 $x \equiv x_n \pmod{p^n}$인 $x \in \widehat{\mathbb{Z}}_p$가 정확히 하나 있다. $(x_n)$은 이 $x$로 수렴한다.
5. (법 $p^n$으로 줄이기) $n$은 자연수이다. $x \in \widehat{\mathbb{Z}}_p$에 대하여
   $$
   \begin{aligned}
   &\operatorname{red}_n(x) \\
   &\quad = \{b \in \mathbb{Z} : x \equiv b \ (\mathrm{mod}\ p^n)\}
   \end{aligned}
   $$
   으로 정한다.
   - (i) $\operatorname{red}_n(x)$는 $\mathbb{Z}_{p^n}$의 원소이다. 정수 $a$에 대하여 $\operatorname{red}_n(x) = [a]_{p^n}$인 것은 정확히 $x \equiv a \pmod{p^n}$일 때이다. 특히 $\operatorname{red}_n(a) = [a]_{p^n}$이다.
   - (ii) $\operatorname{red}_n : \widehat{\mathbb{Z}}_p \to \mathbb{Z}_{p^n}$은 $1$을 $[1]_{p^n}$으로 보내는 전사인 [[ring-homomorphism|환 준동형]]이고 그 핵은 $p^n\widehat{\mathbb{Z}}_p$이다. $\operatorname{red}_n(x) = \operatorname{red}_n(y)$인 것은 정확히 $x \equiv y \pmod{p^n}$일 때이다.
   - (iii) $m \le n$인 자연수 $m$과 정수 $a$에 대하여 $\operatorname{red}_n(x) = [a]_{p^n}$이면 $\operatorname{red}_m(x) = [a]_{p^m}$이다.
   - (iv) $x \in \widehat{\mathbb{Z}}_p$에 대하여 다음 세 조건은 서로 동치이다: $x \in \widehat{\mathbb{Z}}_p^{\times}$이다, $\operatorname{red}_1(x) \ne [0]_p$이다, $\operatorname{red}_n(x) \in U(p^n)$이다. $\operatorname{red}_n$을 제한한 함수 $\widehat{\mathbb{Z}}_p^{\times} \to U(p^n)$은 전사인 군 준동형이다. 법 $p^n$의 단원군 $U(p^n)$은 [[group-of-units-modulo-n|법 n의 단원군]]의 것이다.
6. (유리수인 $p$진 정수)
   - (i) 유리수 $r$가 $\widehat{\mathbb{Z}}_p$의 원소인 것은 정확히 $r = a/b$이고 $p \nmid b$인 정수 $a$, $b$가 있을 때이다.
   - (ii) $a$, $b$가 정수이고 $p \nmid b$이며 $n$이 자연수이고 $c$가 $bc \equiv 1 \pmod{p^n}$인 정수이면 $\operatorname{red}_n(a/b) = [ac]_{p^n}$이다.
7. (정수의 폐포와 완비성)
   - (i) $\widehat{\mathbb{Z}}_p$는 $\mathbb{Q}_p$에서 닫힌집합이고, 정수 전체의 집합 $j_p(\mathbb{Z})$의 $\mathbb{Q}_p$ 안의 폐포이다.
   - (ii) $\widehat{\mathbb{Z}}_p$는 $|\cdot|_p$가 정하는 거리로 완비이다. $\mathbb{Q}_p$의 수열의 모든 항이 $\widehat{\mathbb{Z}}_p$에 속하고 그 수열이 수렴하면 극한도 $\widehat{\mathbb{Z}}_p$에 속한다.
:::

:::english
Let $p$ be a prime. The field $\mathbb{Q}_p$ of $p$-adic numbers, the $p$-adic absolute value $|\cdot|_p$, the exponent of $p$ in a $p$-adic number, the ring homomorphism $j_p : \mathbb{Q} \to \mathbb{Q}_p$ and the convention for reading a rational number as an element of $\mathbb{Q}_p$ are those of the entry on the field of $p$-adic numbers. $[a]_m$ is the class of the integer $a$ modulo $m$.

**The ring of p-adic integers.** Put
$$
\widehat{\mathbb{Z}}_p = \{x \in \mathbb{Q}_p : |x|_p \le 1\}
$$
and call it the **ring of $p$-adic integers**. Its elements are called **$p$-adic integers**. Many books write $\mathbb{Z}_p$ for this ring. On this site $\mathbb{Z}_n$ is the ring of integers modulo $n$, and $\mathbb{Z}_p$ is the field with $p$ elements, so we add a hat to tell them apart.

For an integer $n$ we write $p^n\widehat{\mathbb{Z}}_p = \{p^n y : y \in \widehat{\mathbb{Z}}_p\}$, and for $a \in \mathbb{Q}_p$ we write $a + p^n\widehat{\mathbb{Z}}_p = \{a + z : z \in p^n\widehat{\mathbb{Z}}_p\}$. Here $n$ may be negative.

The following hold.

1. (Ring)
   - (i) $\widehat{\mathbb{Z}}_p$ is a subring of $\mathbb{Q}_p$ containing $1$, and is an integral domain. Every integer is an element of $\widehat{\mathbb{Z}}_p$.
   - (ii) There is a ring isomorphism $\iota$ from the ring $\mathsf{S}_p$ of compatible sequences to $\widehat{\mathbb{Z}}_p$ such that, for all $z \in \mathsf{S}_p$, natural numbers $n$ and integers $a$, we have $z(n) = [a]_{p^n}$ exactly when $|\iota(z) - a|_p \le p^{-n}$.
   - (iii) For every $x \in \mathbb{Q}_p$ there is an integer $n \ge 0$ with $p^n x \in \widehat{\mathbb{Z}}_p$. The pair of $\mathbb{Q}_p$ and the inclusion $\widehat{\mathbb{Z}}_p \to \mathbb{Q}_p$ is a pair of the form of a field of fractions of $\widehat{\mathbb{Z}}_p$.
2. (Units) $\widehat{\mathbb{Z}}_p^{\times}$ is the group of units of $\widehat{\mathbb{Z}}_p$.
   - (i) $\widehat{\mathbb{Z}}_p^{\times} = \{x \in \mathbb{Q}_p : |x|_p = 1\}$. An element $x \in \widehat{\mathbb{Z}}_p$ is a unit exactly when $x \notin p\widehat{\mathbb{Z}}_p$.
   - (ii) If $x \in \mathbb{Q}_p$ and $x \ne 0$, there is exactly one pair $(k, u)$ of an integer $k$ and $u \in \widehat{\mathbb{Z}}_p^{\times}$ with $x = p^k u$, and $k$ is the exponent of $p$ in $x$. We have $x \in \widehat{\mathbb{Z}}_p$ exactly when $k \ge 0$.
   - (iii) If $x \in \mathbb{Q}_p$ and $x \notin \widehat{\mathbb{Z}}_p$, then $x \ne 0$ and $x^{-1} \in p\widehat{\mathbb{Z}}_p$.
   - (iv) For an integer $a$ we have $a \in \widehat{\mathbb{Z}}_p^{\times}$ exactly when $p \nmid a$.
3. (Multiples of $p^n$ and balls) Let $n$ be an integer.
   - (i) $p^n\widehat{\mathbb{Z}}_p = \{x \in \mathbb{Q}_p : |x|_p \le p^{-n}\}$, and this is both the closed ball $C(0, p^{-n})$ and the open ball $B(0, p^{-n+1})$ of $\mathbb{Q}_p$. More generally, if $a \in \mathbb{Q}_p$ then $a + p^n\widehat{\mathbb{Z}}_p = C(a, p^{-n}) = B(a, p^{-n+1})$.
   - (ii) For an integer $m \ge n$ we have $p^m\widehat{\mathbb{Z}}_p \subseteq p^n\widehat{\mathbb{Z}}_p$.
   - (iii) If $n \ge 0$, then $p^n\widehat{\mathbb{Z}}_p$ is an ideal of the ring $\widehat{\mathbb{Z}}_p$.

**Congruence.** For an integer $n \ge 0$ and $x, y \in \widehat{\mathbb{Z}}_p$, $x \equiv y \pmod{p^n}$ means $x - y \in p^n\widehat{\mathbb{Z}}_p$. By (3)(i) this is the same as $|x - y|_p \le p^{-n}$.

4. (Properties of congruence) Let $n$ be a nonnegative integer and $x$, $x'$, $y$, $y'$ elements of $\widehat{\mathbb{Z}}_p$.
   - (i) If $x$, $y$ are integers, this congruence is the same as the congruence $x \equiv y \pmod{p^n}$ of integers.
   - (ii) $\equiv$ is an equivalence relation on $\widehat{\mathbb{Z}}_p$. If $x \equiv x'$ and $y \equiv y' \pmod{p^n}$, then $x + y \equiv x' + y'$, $x - y \equiv x' - y'$ and $xy \equiv x'y' \pmod{p^n}$. For an integer $m \ge 0$ with $m \le n$, if $x \equiv y \pmod{p^n}$ then $x \equiv y \pmod{p^m}$.
   - (iii) If $x \equiv y \pmod{p^n}$ for every natural number $n$, then $x = y$.
   - (iv) (Compatible sequences) If $(x_n)$ is a sequence in $\widehat{\mathbb{Z}}_p$ with $x_{n+1} \equiv x_n \pmod{p^n}$ for every natural number $n$, there is exactly one $x \in \widehat{\mathbb{Z}}_p$ with $x \equiv x_n \pmod{p^n}$ for every natural number $n$. The sequence $(x_n)$ converges to this $x$.
5. (Reduction modulo $p^n$) Let $n$ be a natural number. For $x \in \widehat{\mathbb{Z}}_p$ put
   $$
   \begin{aligned}
   &\operatorname{red}_n(x) \\
   &\quad = \{b \in \mathbb{Z} : x \equiv b \ (\mathrm{mod}\ p^n)\}.
   \end{aligned}
   $$
   - (i) $\operatorname{red}_n(x)$ is an element of $\mathbb{Z}_{p^n}$. For an integer $a$ we have $\operatorname{red}_n(x) = [a]_{p^n}$ exactly when $x \equiv a \pmod{p^n}$. In particular $\operatorname{red}_n(a) = [a]_{p^n}$.
   - (ii) $\operatorname{red}_n : \widehat{\mathbb{Z}}_p \to \mathbb{Z}_{p^n}$ is a surjective ring homomorphism taking $1$ to $[1]_{p^n}$, and its kernel is $p^n\widehat{\mathbb{Z}}_p$. We have $\operatorname{red}_n(x) = \operatorname{red}_n(y)$ exactly when $x \equiv y \pmod{p^n}$.
   - (iii) For a natural number $m \le n$ and an integer $a$, if $\operatorname{red}_n(x) = [a]_{p^n}$ then $\operatorname{red}_m(x) = [a]_{p^m}$.
   - (iv) For $x \in \widehat{\mathbb{Z}}_p$ the following three conditions are equivalent: $x \in \widehat{\mathbb{Z}}_p^{\times}$; $\operatorname{red}_1(x) \ne [0]_p$; $\operatorname{red}_n(x) \in U(p^n)$. The restriction $\widehat{\mathbb{Z}}_p^{\times} \to U(p^n)$ of $\operatorname{red}_n$ is a surjective group homomorphism. Here $U(p^n)$ is the group of units modulo $p^n$.
6. (Rational $p$-adic integers)
   - (i) A rational number $r$ is an element of $\widehat{\mathbb{Z}}_p$ exactly when there are integers $a$, $b$ with $r = a/b$ and $p \nmid b$.
   - (ii) If $a$, $b$ are integers with $p \nmid b$, $n$ is a natural number and $c$ is an integer with $bc \equiv 1 \pmod{p^n}$, then $\operatorname{red}_n(a/b) = [ac]_{p^n}$.
7. (Closure of the integers and completeness)
   - (i) $\widehat{\mathbb{Z}}_p$ is a closed set in $\mathbb{Q}_p$, and it is the closure in $\mathbb{Q}_p$ of the set $j_p(\mathbb{Z})$ of all integers.
   - (ii) $\widehat{\mathbb{Z}}_p$ is complete with respect to the metric determined by $|\cdot|_p$. If all terms of a sequence in $\mathbb{Q}_p$ belong to $\widehat{\mathbb{Z}}_p$ and the sequence converges, its limit also belongs to $\widehat{\mathbb{Z}}_p$.
:::

## 직관

$p$진수체를 만들 때 쓴 맞물린 열의 환이 $p$진수체 안에서는 "절댓값이 $1$ 이하인 것"으로 보입니다. 이제부터는 열을 떠올리지 않아도 됩니다. $p$진 정수는 크기가 $1$을 넘지 않는 $p$진수이고, 열이 하던 일은 (5)의 $\operatorname{red}_n$이 맡습니다. $p$진 정수 하나를 법 $p$, 법 $p^2$, 법 $p^3$으로 차례로 줄여 보면 그 수를 점점 자세히 보게 됩니다.

(4)의 합동은 정수의 합동을 그대로 넓힌 것이고, 동시에 거리가 $p^{-n}$ 이내라는 말입니다. 그래서 합동식을 계산하는 것과 어림하는 것이 같은 일입니다. (4)의 (iv)는 이 강의에서 $p$진 정수를 만들어 내는 주된 방법입니다. 법 $p$에서 답 하나, 그것을 법 $p^2$에서 다듬은 답 하나, 이렇게 앞의 것과 어긋나지 않게 이어 가면 그 끝에 $p$진 정수가 정확히 하나 있습니다.

$p$진 정수환에서 나눌 수 없게 막는 것은 $p$ 하나뿐입니다. 그래서 $\dfrac{1}{2}$은 $p$가 홀수이면 $p$진 정수입니다. "정수"라는 이름은 $\mathbb{Z}$의 원소처럼 띄엄띄엄 놓였다는 뜻이 아니라, $p$를 분모에 두지 않는다는 뜻입니다.

(7)은 $p$진 정수가 정수에서 얼마나 떨어져 있는지를 말합니다. 어떤 $p$진 정수도 정수로 얼마든지 가까이 갈 수 있고, 정수의 수열로 도달할 수 있는 $p$진수는 모두 $p$진 정수입니다.

## 성질의 증명

:::proof
[[p-adic-numbers|p진수체]]의 (5)의 (iii)에 의해 유리수 $r$에 대하여 $|r|_p$는 $\mathbb{Q}$에서 읽으나 $\mathbb{Q}_p$에서 읽으나 같다. $\mathbb{Q}_p$의 원소 $p^n$의 절댓값은 $p^{-n}$이다(같은 항목의 (3)의 (ii)).

**(3)의 (i)과 (ii)의 증명.** $x \in p^n\widehat{\mathbb{Z}}_p$인 것은 정확히 $p^{-n}x \in \widehat{\mathbb{Z}}_p$, 곧 $|p^{-n}x|_p = p^n|x|_p \le 1$일 때이고, 이것은 $|x|_p \le p^{-n}$과 같은 말이다. [[p-adic-numbers|p진수체]]의 (3)의 (iii)을 $k = n - 1$에 쓰면 이 조건은 $|x|_p < p^{-n+1}$과도 같다. $x \in a + p^n\widehat{\mathbb{Z}}_p$인 것은 $x - a \in p^n\widehat{\mathbb{Z}}_p$인 것이므로 $a$가 있는 경우도 나온다. $m \ge n$이면 $p > 1$이므로 $p^{-m} \le p^{-n}$이고([[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)) (ii)가 성립한다.

**(1)의 증명.** (i) $\widehat{\mathbb{Z}}_p$는 $|\cdot|_p$의 정수환이므로 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (4)의 (i)에 의해 $1$을 포함하는 부분환이다. 체 $\mathbb{Q}_p$는 정역이므로([[field|가역원과 체]]의 (3)) $\widehat{\mathbb{Z}}_p$도 정역이다([[integral-domain|영인자와 정역]]의 (4)). 정수 $a$에 대하여 $|a|_p \le 1$이다([[p-adic-absolute-value|p진 절댓값]]의 (3)의 (i)).

(ii) [[p-adic-numbers|p진수체]]의 단사인 환 준동형 $\iota : \mathsf{S}_p \to \mathbb{Q}_p$의 상은 그 항목의 (4)의 (i)에 의해 $\widehat{\mathbb{Z}}_p$이다. 따라서 공역을 $\widehat{\mathbb{Z}}_p$로 선언하면 환 동형사상이다([[ring-homomorphism|환 준동형]]의 (3)의 (iii)). 정수 $a$는 $\mathbb{Q}_p$에서 $\iota(\theta(a))$이고 $\theta(a)(n) = [a]_{p^n}$이므로, 뒤의 문장은 그 항목의 (4)의 (ii)이다.

(iii) $x = 0$이면 $n = 0$으로 충분하다. $x \ne 0$이고 $p$의 지수가 $k$이면 $n + k \ge 0$인 정수 $n \ge 0$에 대하여 $|p^n x|_p = p^{-(n+k)} \le 1$이다. 이때 $x = (p^n x)(p^n)^{-1}$이고 $p^n x$와 $p^n$은 $\widehat{\mathbb{Z}}_p$의 원소이며 $p^n \ne 0$이다.

**(2)의 증명.** (i) 첫 등식은 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (4)의 (ii)이다. $x \in \widehat{\mathbb{Z}}_p$이면 가역원이 아닌 것은 $|x|_p < 1$인 것이고, (3)의 (i)을 $n = 1$에 쓰면 $x \in p\widehat{\mathbb{Z}}_p$인 것이다. (ii) (1)의 (ii)의 $\iota$는 $\mathsf{S}_p^{\times}$를 $\widehat{\mathbb{Z}}_p^{\times}$로 전단사로 옮기므로 첫 문장은 [[p-adic-numbers|p진수체]]의 (1)의 (i)이다. $|x|_p = p^{-k} \le 1$인 것은 정확히 $k \ge 0$일 때이다. (iii) $|x|_p > 1$이므로 $x \ne 0$이고 $|x^{-1}|_p = |x|_p^{-1} < 1$이다. (3)의 (i)을 $n = 1$에 쓴다. (iv) [[p-adic-absolute-value|p진 절댓값]]의 (3)의 (iii)에 의해 $|a|_p = 1$인 것은 정확히 $p \nmid a$일 때이다.

**(3)의 (iii)의 증명.** $n \ge 0$이면 $p^n \in \widehat{\mathbb{Z}}_p$이므로 $p^n\widehat{\mathbb{Z}}_p$는 [[ideal|아이디얼]]의 (6)의 주 아이디얼이다.

**(4)의 증명.** (i) [[p-adic-absolute-value|p진 절댓값]]의 (5)이다.

(ii) $I = p^n\widehat{\mathbb{Z}}_p$는 아이디얼이므로 $0 \in I$이고, $I$는 덧셈, 뺄셈과 $\widehat{\mathbb{Z}}_p$의 원소를 곱하는 것에 닫혀 있다. 동치관계라는 것과 합, 차에 관한 문장은 여기서 나온다. 곱은
$$
xy - x'y' = x(y - y') + y'(x - x')
$$
에서 나온다. 마지막 문장은 (3)의 (ii)이다.

(iii) $x \ne y$이면 $x - y \in \widehat{\mathbb{Z}}_p$에서 $p$의 지수 $k$는 $0$ 이상이고, $|x - y|_p = p^{-k} > p^{-(k+1)}$이므로 $x \not\equiv y \pmod{p^{k+1}}$이다.

(iv) $m \ge n$인 자연수 $m$, $n$에 대하여 $x_m \equiv x_n \pmod{p^n}$임을 $m$에 대한 귀납으로 보인다. $m = n$이면 분명하고, $x_m \equiv x_n \pmod{p^n}$이면 $x_{m+1} \equiv x_m \pmod{p^m}$과 (ii)에서 $x_{m+1} \equiv x_n \pmod{p^n}$이다. $|p|_p < 1$이므로 [[continuity-of-field-operations|절댓값과 극한]]의 (5)와 (1)에 의해 $n$번째 항이 $|p^n|_p = p^{-n}$인 실수열은 $0$으로 수렴한다. $\varepsilon$이 양의 실수이면 $p^{-n} < \varepsilon$인 자연수 $n$이 있고, $m, l \ge n$이면 $|x_m - x_l|_p \le p^{-n} < \varepsilon$이다. 따라서 $(x_n)$은 코시 수열이고, [[completeness-of-p-adic-numbers|p진수체는 유리수체의 완비화이다]]의 (1)에 의해 어떤 $x \in \mathbb{Q}_p$로 수렴한다. 자연수 $n$에 대하여 $m \ge n$이고 $|x - x_m|_p \le p^{-n}$인 $m$을 잡으면
$$
\begin{aligned}
&|x - x_n|_p \\
&\quad \le \max\{|x - x_m|_p, |x_m - x_n|_p\} \\
&\quad \le p^{-n}
\end{aligned}
$$
이다. $n = 1$에서 $|x|_p \le \max\{|x - x_1|_p, |x_1|_p\} \le 1$이므로 $x \in \widehat{\mathbb{Z}}_p$이고, 모든 $n$에서 $x \equiv x_n \pmod{p^n}$이다. $x'$도 같은 조건을 만족하면 (ii)에 의해 모든 $n$에서 $x \equiv x' \pmod{p^n}$이고 (iii)에 의해 $x = x'$이다.

**(5)의 증명.** (i) [[completeness-of-p-adic-numbers|p진수체는 유리수체의 완비화이다]]의 (2)의 (i)에 의해 $x \equiv a_0 \pmod{p^n}$인 정수 $a_0$이 있고, 정수 $b$에 대하여 $x \equiv b \pmod{p^n}$인 것은 정확히 $b \equiv a_0 \pmod{p^n}$일 때이다. 곧 $\operatorname{red}_n(x) = [a_0]_{p^n}$이다. $[a_0]_{p^n} = [a]_{p^n}$인 것은 정확히 $a \equiv a_0 \pmod{p^n}$일 때이므로 둘째 문장이 나온다.

(ii) $\operatorname{red}_n(x) = [a]_{p^n}$, $\operatorname{red}_n(y) = [b]_{p^n}$이면 (4)의 (i)과 (ii)에 의해 $x + y \equiv a + b$이고 $xy \equiv ab \pmod{p^n}$이다. 따라서 $\operatorname{red}_n(x + y) = [a + b]_{p^n}$이고 $\operatorname{red}_n(xy) = [ab]_{p^n}$이다. $\operatorname{red}_n(a) = [a]_{p^n}$이므로 전사이고 $1$은 $[1]_{p^n}$으로 간다. $\operatorname{red}_n(x) = [0]_{p^n}$인 것은 $x \equiv 0 \pmod{p^n}$인 것이므로 핵은 $p^n\widehat{\mathbb{Z}}_p$이다. 마지막 문장은 [[ring-homomorphism|환 준동형]]의 (1)에서 나온다.

(iii) $x \equiv a \pmod{p^n}$이면 $x \equiv a \pmod{p^m}$이다.

(iv) $\operatorname{red}_1$의 핵이 $p\widehat{\mathbb{Z}}_p$이므로 앞의 두 조건은 (2)의 (i)에 의해 동치이다. $\operatorname{red}_n(x) = [a]_{p^n}$인 정수 $a$를 잡으면 (iii)에 의해 $\operatorname{red}_1(x) = [a]_p$이다. 이것이 $[0]_p$가 아닌 것은 정확히 $p \nmid a$일 때이고, [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (1)에 의해 정확히 $\gcd(a, p^n) = 1$일 때, 곧 [[group-of-units-modulo-n|법 n의 단원군]]의 (1)에 의해 $\operatorname{red}_n(x) \in U(p^n)$일 때이다. $\operatorname{red}_n$은 곱을 보존하므로 제한은 군 준동형이다. $U(p^n)$의 원소는 $p \nmid a$인 정수 $a$의 동치류이고, (2)의 (iv)에 의해 $a \in \widehat{\mathbb{Z}}_p^{\times}$이며 $\operatorname{red}_n(a) = [a]_{p^n}$이므로 제한은 전사이다.

**(6)의 증명.** (i) [[p-adic-absolute-value|p진 절댓값]]의 (4)의 (ii)이다. (ii) $x = a/b$라 하면 $bx = a$이므로 $[b]_{p^n}\operatorname{red}_n(x) = [a]_{p^n}$이다. 양변에 $[c]_{p^n}$을 곱하면 $[bc]_{p^n} = [1]_{p^n}$이므로 $\operatorname{red}_n(x) = [ac]_{p^n}$이다.

**(7)의 증명.** $\widehat{\mathbb{Z}}_p = C(0, 1)$이므로 [[open-ball-is-open|열린 공은 열린집합이다]]의 (2)에 의해 닫힌집합이고, [[closed-subset-of-complete-space|완비 거리공간의 닫힌 부분집합]]의 (3)의 (ii)에 의해 완비이다. (ii)의 둘째 문장은 [[closed-set-and-limits|닫힌집합은 수렴하는 수열의 극한을 포함한다]]의 (3)이다. $\widehat{\mathbb{Z}}_p$는 $j_p(\mathbb{Z})$를 포함하는 닫힌집합이므로 폐포를 포함한다([[interior-and-closure|내부와 폐포]]). 거꾸로 $x \in \widehat{\mathbb{Z}}_p$이면 [[completeness-of-p-adic-numbers|p진수체는 유리수체의 완비화이다]]의 (2)의 (ii)에 의해 $x$로 수렴하는 정수의 수열이 있으므로, [[closed-set-and-limits|닫힌집합은 수렴하는 수열의 극한을 포함한다]]의 (2)에 의해 $x$는 폐포에 속한다. $\blacksquare$
:::

## 예시와 반례

:::example[5진 정수 3/4 을 법 5 와 법 25 로 줄이기]
$5 \nmid 4$이므로 $\dfrac{3}{4} \in \widehat{\mathbb{Z}}_5$입니다. $4 \cdot 19 = 76 \equiv 1 \pmod{25}$이므로 (6)의 (ii)에 의해 $\operatorname{red}_2(3/4) = [3 \cdot 19]_{25} = [57]_{25} = [7]_{25}$입니다. $4 \cdot 7 = 28 \equiv 3 \pmod{25}$로 확인할 수 있습니다. (5)의 (iii)에 의해 $\operatorname{red}_1(3/4) = [7]_5 = [2]_5$입니다. 이것이 $[0]_5$가 아니므로 $\dfrac{3}{4}$은 가역원이고, 역원 $\dfrac{4}{3}$도 $5$진 정수입니다.
:::

:::example[맞물린 정수의 수열이 정하는 3진 정수]
$x_n = 3^n - 2$로 정한 정수의 수열은 $x_{n+1} - x_n = 2 \cdot 3^n$이므로 (4)의 (iv)의 조건을 만족합니다. 모든 $n$에서 $-2 \equiv x_n \pmod{3^n}$이므로 이 수열이 정하는 $3$진 정수는 $-2$입니다. 양의 정수로만 다가가도 음의 정수에 닿습니다.
:::

:::counterexample[실수의 닫힌 구간 [−1, 1]]
$\mathbb{R}$에서 보통 절댓값이 $1$ 이하인 수의 집합은 덧셈에 닫혀 있지 않습니다. $1 + 1 = 2$이기 때문입니다. $\mathbb{Q}_p$에서 같은 꼴의 집합이 환이 되는 것은 강한 삼각부등식 덕분입니다.
:::

:::counterexample[법 p 로 줄이기는 p진수체 전체로 넓어지지 않는다]
$1$을 $[1]_p$로 보내는 환 준동형 $\varphi : \mathbb{Q}_p \to \mathbb{Z}_p$는 없습니다. 있다면 $\varphi(p) = p \cdot [1]_p = [0]_p$이므로
$$
\begin{aligned}
[1]_p &= \varphi(p \cdot p^{-1}) \\
&= [0]_p\,\varphi(p^{-1}) = [0]_p
\end{aligned}
$$
이 되어 모순입니다. $\operatorname{red}_n$의 정의역이 $\widehat{\mathbb{Z}}_p$인 까닭입니다.
:::

## 확인 질문

:::check[1/6 은 어떤 소수 p 에서 p진 정수인가?]
(6)의 (i)에 의해 $p \nmid 6$일 때, 곧 $p \ne 2$이고 $p \ne 3$일 때 $p$진 정수입니다. $p = 2$이면 $\left|\dfrac{1}{6}\right|_2 = 2$이고 $p = 3$이면 $\left|\dfrac{1}{6}\right|_3 = 3$입니다. (6)의 (i)은 $p \nmid b$인 꼴이 하나라도 있으면 된다는 말이므로, $\dfrac{5}{10}$처럼 분모가 $5$로 나누어떨어지게 적혀 있어도 $\dfrac{1}{2}$로 고쳐 쓰면 $5$진 정수임을 알 수 있습니다.
:::

:::check[y 가 p진 정수이면 1 + py 는 언제 가역원인가?]
언제나 가역원입니다. $\operatorname{red}_1(1 + py) = [1]_p + [0]_p = [1]_p \ne [0]_p$이므로 (5)의 (iv)를 쓰면 됩니다. 예를 들어 $p = 7$, $y = -2$이면 $1 + py = -13$이고 $-\dfrac{1}{13}$은 $7$진 정수입니다.
:::
