---
title: 루카스–레머 판정
title_en: Lucas–Lehmer Test
aliases: [루카스 레머 판정법, 루카스–레머 정리, 메르센 소수 판정, Lucas-Lehmer primality test]
kind: theorem
field: number-theory
msc: ["11Y11", "11A51"]
level: undergrad
summary: p ≥ 3일 때 q = 2ᵖ − 1이 소수인 것은 q가 루카스–레머 수열의 항 s_{p−2}를 나눌 때이다. 4에서 시작해 제곱하고 2를 빼어 q로 나눈 나머지를 취하기를 p − 2번 되풀이해 0이 나오는지 보면 된다. 필요성은 3이 법 q의 이차비잉여이고 2가 이차잉여라는 것에서 나온다.
requires: [divisibility, prime-number, even-and-odd, congruence-modulo-n, euler-criterion, quadratic-residue, field, finite-products-in-a-commutative-ring, prime-power-divisors, mersenne-numbers, quadratic-extension-ring-modulo-n, lucas-lehmer-sequence, lucas-lehmer-sufficiency]
proof: full
sources:
  - ref: mathlib4-primality
    loc: "Mathlib/NumberTheory/LucasLehmer.lean, one_add_α_sq LucasLehmer.lean:393–395, one_add_α_pow_q_succ :421–425, two_mul_ω_pow :427–435, pow_ω :437–456, ω_pow_trace :458–470, lucas_lehmer_necessity :598–613"
    checked: original
    note: "출처는 p ≥ 3 에서 (1)을 증명한다. (1 + α)² = 2ω, (1 + α)^{q+1} = −2, 2^{(q+1)/2} = 2 를 차례로 써서 ω^{(q+1)/2} = −1 을 얻는 길이 이 사이트의 증명과 같다. 출처의 α = √3 은 여기의 ξ 이고 ω 는 여기의 α 이다."
  - ref: baker-sesquicentennial-of-m127
    loc: "첫 문단, p.1; Lucas's proof that M127 is prime, pp.1–3; The Lucas–Lehmer test, 레머를 언급한 문단과 Theorem 1 (Lucas–Lehmer), p.3; Proof of Theorem 1, (⇒), pp.4–5"
    checked: original
    note: "출처 Theorem 1 은 p 가 3 이상인 소수일 때 (2)와 같은 진술이다. 출처의 (⇒) 증명은 노름이 1 인 원소의 순환군에서 2 + √3 이 제곱이 아니라는 것을 보이는 길이고, 이 사이트는 (1 + ξ)² = 2(2 + ξ) 를 쓰는 다른 계산을 따른다. 역사 문장의 근거이기도 하다. 1876년과 39자리는 p.1, 체스판과 레머가 다듬었다는 것은 p.3 에 있다."
  - ref: stein-elementary-number-theory
    loc: "2.4절 Primality Testing, SAGE Example 2.4.5 의 뒷부분(메르센 소수의 표와 is_prime_lucas_lehmer), p.39"
    checked: original
    note: "출처는 증명 없이 판정을 소개하고, 4 에서 시작해 제곱하고 2 를 빼기를 p − 2 번 되풀이하는 프로그램을 적는다. (3)의 계산과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$p \ge 3$이 정수이고 $q = 2^p - 1$이라 하자. 수열 $s_0, s_1, \dots$은 [[lucas-lehmer-sequence|루카스–레머 수열]]이다($s_0 = 4$, $s_{k+1} = s_k^2 - 2$).

1. (필요성) $q$가 [[prime-number|소수]]이면 $q \mid s_{p-2}$이다.
2. (루카스–레머 판정) $q$가 소수인 것은 정확히 $q \mid s_{p-2}$일 때이다.
3. (나머지로 하는 판정) 정수 $r_0, r_1, \dots, r_{p-2}$가 $r_0 = 4$이고 $0 \le j < p - 2$인 모든 정수 $j$에서 $r_{j+1} \equiv r_j^2 - 2 \pmod q$를 만족한다고 하자. $q$가 소수인 것은 정확히 $r_{p-2} \equiv 0 \pmod q$일 때이다.
:::

:::english
Let $p \ge 3$ be an integer and let $q = 2^p - 1$. The sequence $s_0, s_1, \dots$ is the Lucas–Lehmer sequence ($s_0 = 4$, $s_{k+1} = s_k^2 - 2$).

1. (Necessity) If $q$ is prime, then $q \mid s_{p-2}$.
2. (Lucas–Lehmer test) $q$ is prime exactly when $q \mid s_{p-2}$.
3. (The test with remainders) Let $r_0, r_1, \dots, r_{p-2}$ be integers with $r_0 = 4$ and $r_{j+1} \equiv r_j^2 - 2 \pmod q$ for every integer $j$ with $0 \le j < p - 2$. Then $q$ is prime exactly when $r_{p-2} \equiv 0 \pmod q$.
:::

## 직관

$q$가 소수이고 $p \ge 3$이면 $3$은 법 $q$의 이차비잉여입니다. 그래서 $3$의 제곱근 $\xi$를 붙인 환이 원소 $q^2$개의 체가 되고, 이 체에서 $q + 1$제곱은 원소와 그 켤레의 곱입니다. 켤레의 곱은 손으로 바로 계산되는 정수이므로, $q + 1 = 2^p$이라는 큰 지수의 거듭제곱을 공짜로 알게 됩니다.

우리가 알고 싶은 것은 $\alpha = 2 + \xi$의 $2^{p-1}$제곱, 곧 $q + 1$의 절반 제곱입니다. $\alpha$를 두 배 한 것이 $1 + \xi$의 제곱이라는 우연한 등식이 이것을 풀어 줍니다. $1 + \xi$의 $q + 1$제곱은 $1 - 3 = -2$이고, 여기서 $2$의 거듭제곱을 덜어 내면 $\alpha^{2^{p-1}} = -1$이 남습니다. 덜어 낼 때 $2$가 법 $q$의 이차잉여라는 것을 씁니다. 충분성 쪽에서는 $q$의 소인수를 다루었지만, 여기서는 $q$ 자신이 소수라 체 하나에서 계산이 끝납니다.

판정은 $p - 2$번의 "제곱하고 $2$ 빼고 나머지 취하기"입니다. $q$의 약수를 찾지도, 아무 수나 골라 시험하지도 않습니다. $q$가 소수가 아닐 때 마지막 값은 $0$이 아닌 어떤 나머지이고, 그 값이 인수를 알려 주지는 않습니다.

## 증명

:::idea
체 $R_{q,3}$에서 $(1 + \xi)^2 = 2\alpha$이고 $(1 + \xi)^{q+1} = -2$이다. $q + 1 = 2 \cdot 2^{p-1}$이므로 $(2\alpha)^{2^{p-1}} = -2$이고, $2^{2^{p-1}} \equiv 2 \pmod q$로 나누면 $\alpha^{2^{p-1}} = -1$이다.
:::

:::hint
$q = 2m + 1$이면 $2^{p-1} = m + 1$이다. 오일러 판정법으로 $2^m$을 구하라.
:::

:::hint
$\alpha^{2^{p-1}} = -1$이면 루카스–레머 수열의 (3)이 $k = p - 2$에서 결론을 준다.
:::

:::proof
**(1)** $q$가 소수라 하자. [[mersenne-numbers|2ᵐ − 1 꼴의 수의 소인수]]의 (1)에 의해 $p$는 소수이고, $p \ge 3$이므로 $2$가 아닌 소수, 곧 홀수이다. 그 (3)에 의해 $2$는 법 $q$의 이차잉여이고 $3$은 법 $q$의 이차비잉여이다. $q$는 홀수인 소수이므로 [[quadratic-extension-ring-modulo-n|법 n의 정수에 제곱근을 붙인 환]]의 (6)에 의해 $R_{q,3}$은 체이고 모든 원소 $z$에서 $z^{q+1} = z\bar{z}$이다.

$z = 1 + \xi$라 하자. $z\bar{z} = 1^2 - 3 \cdot 1^2 = -2$이므로 $z^{q+1} = -2$이고, $z^2 = 1 + 2\xi + 3 = 2(2 + \xi) = 2\alpha$이다. $q + 1 = 2^p = 2 \cdot 2^{p-1}$이므로 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)에 의해
$$
\begin{aligned}
-2 = z^{q+1} &= (z^2)^{2^{p-1}} \\
&= (2\alpha)^{2^{p-1}} = 2^{2^{p-1}}\,\alpha^{2^{p-1}}
\end{aligned}
$$
이다. $m = 2^{p-1} - 1$이라 하면 $q = 2m + 1$이다. $2$가 법 $q$의 이차잉여이므로 [[euler-criterion|오일러 판정법]]의 (2)에 의해 $2^m \equiv 1 \pmod q$이고, $2^{2^{p-1}} = 2^{m+1} = 2 \cdot 2^m \equiv 2 \pmod q$이다. 따라서 $R_{q,3}$에서 $-2 = 2\alpha^{2^{p-1}}$이다. $q$가 홀수이므로 $2 \ne 0$이고 체에서 $2$는 가역원이므로 $\alpha^{2^{p-1}} = -1$이다. [[lucas-lehmer-sequence|루카스–레머 수열]]의 (3)을 $n = q$, $k = p - 2$에 쓰면 $q \mid s_{p-2}$이다.

**(2)** $q$가 소수이면 (1)에 의해 $q \mid s_{p-2}$이다. 거꾸로는 [[lucas-lehmer-sufficiency|루카스–레머 판정의 충분성]]의 (2)이다.

**(3)** 루카스–레머 수열의 (4)에 의해 $r_{p-2} \equiv s_{p-2} \pmod q$이므로 (2)와 같은 조건이다.
:::

## 예시와 반례

:::example[$p = 7$, $q = 127$]
$127$로 나눈 나머지로 다섯 번 계산합니다. $4$, $14$, $194 - 127 = 67$이고, $67^2 - 2 = 4487 = 127 \cdot 35 + 42$에서 $42$, $42^2 - 2 = 1762 = 127 \cdot 13 + 111$에서 $111$입니다. $111 \equiv -16$이므로 $111^2 - 2 \equiv 256 - 2 = 254 = 127 \cdot 2 \equiv 0$입니다. $r_5 \equiv 0$이므로 (3)에 의해 $127$은 소수입니다.
:::

:::counterexample[$p = 2$에서 깨지는 필요성]
$p = 2$이면 $q = 3$은 소수이지만 $s_0 = 4$는 $3$으로 나누어떨어지지 않습니다. 증명에서 깨지는 곳은 $3$이 이차비잉여라는 단계입니다. 법 $3$에서 $3 \equiv 0$이므로 $3$은 이차잉여도 이차비잉여도 아니고, $R_{3,3}$은 $\xi^2 = 0$이어서 체가 아닙니다.
:::

## 역사와 맥락

베이커의 해설은 루카스가 1876년에 39자리 수 $2^{127} - 1$이 소수임을 보였고, $127 \times 127$ 체스판에 말을 놓아 이진법으로 제곱하고 나머지를 취하는 계산을 했다고 적습니다. 그 해설에 따르면 루카스가 쓴 수열은 $3$에서 시작해 제곱하고 $2$를 빼는 것이었고, $4$에서 시작하는 지금의 판정은 레머가 다듬은 것입니다.

## 확인 질문

:::check[$p$가 소수인지 모르는 채 (3)을 계산해 $r_{p-2} \equiv 0 \pmod q$를 얻었다. $p$에 대하여 무엇을 알 수 있는가?]
$p$도 소수입니다. (3)에 의해 $q = 2^p - 1$이 소수이고, [[mersenne-numbers|2ᵐ − 1 꼴의 수의 소인수]]의 (1)에 의해 $p$가 소수입니다.
:::

:::check[$q$가 소수이고 $p \ge 4$일 때, $r_{p-3}^2$은 법 $q$에서 얼마와 합동인가?]
$2$와 합동입니다. $r_{p-3}^2 - 2 \equiv r_{p-2} \equiv 0 \pmod q$이기 때문입니다. 위의 예시에서는 $r_4 = 111 \equiv -16$이고 $16^2 = 256 \equiv 2 \pmod{127}$입니다.
:::
