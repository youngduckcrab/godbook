---
title: 루카스–레머 판정의 충분성
title_en: Sufficiency in the Lucas–Lehmer Test
aliases: [루카스 레머 판정의 충분조건, Lucas-Lehmer sufficiency]
kind: theorem
field: number-theory
msc: ["11Y11", "11A51"]
level: undergrad
summary: p ≥ 2이고 q = 2ᵖ − 1이 루카스–레머 수열의 항 s_{p−2}를 나누면 q는 소수이다. q의 소인수 ℓ을 법으로 한 환에서 2 + ξ의 위수가 2ᵖ이 되는데, 이 환의 가역원은 ℓ² − 1개 이하이므로 q가 합성수일 때의 ℓ² ≤ q와 어긋난다.
requires: [divisibility, prime-number, prime-factorization-exists, prime-power-divisors, finite-products-in-a-commutative-ring, quadratic-residue, field, order-of-an-element, order-divides-group-order, mersenne-numbers, quadratic-extension-ring-modulo-n, lucas-lehmer-sequence]
proof: full
sources:
  - ref: mathlib4-primality
    loc: "Mathlib/NumberTheory/LucasLehmer.lean, two_lt_q LucasLehmer.lean:495–500, ω_pow_eq_neg_one :527–531, ω_pow_eq_one :533–539, order_ω :552–569, order_ineq :571–576, lucas_lehmer_sufficiency :584–596"
    checked: original
    note: "출처는 p > 1 에서 같은 진술을 두고, 2^p − 1 의 가장 작은 소인수 q 에서 ω 의 위수가 2^p 이고 단원군의 원소가 q² 개보다 적다는 것으로 증명한다. 이 사이트의 증명과 같은 길이다. 여기서는 제곱이 2^p − 1 을 넘지 않는 소인수를 잡는다."
  - ref: thery-primality-tests-and-prime-certificate
    loc: "5 Lucas-Lehmer test, Theorem 5.4 (Lucas-Lehmer Test), p.8"
    checked: original
    note: "출처 Theorem 5.4 는 p > 2 이고 M_p 가 S_{p−1} 을 나누면 M_p 가 소수라고 적는다. Definition 5.5 는 S_0 = 4 로 시작하지만 Theorem 5.2 의 증명은 m = 1 에서 S_m 을 4 로 쓴다. 증명은 S_{p−1} ≡ 0 에서 바로 w^{2^{p−2}} + v^{2^{p−2}} = 0 을 얻으므로 이 사이트의 첨자로는 s_{p−2} 이다. 귀류법으로 제곱이 M_p 이하인 약수 n 을 잡아 위수 2^p 과 가역원의 개수 n² − 1 을 견주는 길은 여기와 같다."
  - ref: baker-sesquicentennial-of-m127
    loc: "Proof of Theorem 1, (⇐), p.5"
    checked: original
    note: "출처는 q 의 아무 소인수 ℓ 에서 위수 q + 1 이 F_ℓ(√3) 의 곱셈군의 원소 수 ℓ − 1 이나 ℓ² − 1 을 나눈다는 것을 보이고 'In particular ℓ > q' 라고 적는다. ℓ 은 q 의 약수이므로 ℓ ≤ q 이고, (q + 1) | (ℓ² − 1) 에서 크기로 나오는 것은 ℓ² > q 이다. 모든 소인수가 이것을 만족하면 q 는 소수이다. 이 사이트는 ℓ² ≤ q 인 소인수를 잡아 크기를 견준다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$p \ge 2$가 정수이고 $q = 2^p - 1$이라 하자. 수열 $s_0, s_1, \dots$은 [[lucas-lehmer-sequence|루카스–레머 수열]]이다($s_0 = 4$, $s_{k+1} = s_k^2 - 2$).

1. (위수) $\ell$이 홀수인 [[prime-number|소수]]이고 $\ell \mid s_{p-2}$이면, 환 $R_{\ell,3}$의 가역원의 군 $R_{\ell,3}^{\times}$에서 $\alpha = 2 + \xi$의 [[order-of-an-element|위수]]는 $2^p$이고 $2^p \le \ell^2 - 1$이다.
2. (충분성) $q \mid s_{p-2}$이면 $q$는 소수이다. 이때 $p$도 소수이다.
:::

:::english
Let $p \ge 2$ be an integer and let $q = 2^p - 1$. The sequence $s_0, s_1, \dots$ is the Lucas–Lehmer sequence ($s_0 = 4$, $s_{k+1} = s_k^2 - 2$).

1. (Order) If $\ell$ is an odd prime with $\ell \mid s_{p-2}$, then the order of $\alpha = 2 + \xi$ in the group of units $R_{\ell,3}^{\times}$ of the ring $R_{\ell,3}$ is $2^p$, and $2^p \le \ell^2 - 1$.
2. (Sufficiency) If $q \mid s_{p-2}$, then $q$ is prime. In that case $p$ is also prime.
:::

## 직관

$q$가 합성수라고 하면 제곱이 $q$를 넘지 않는 소인수 $\ell$이 있습니다. 법 $\ell$에 $3$의 제곱근을 붙인 환에는 가역원이 $\ell^2$개보다 적게 있으므로, 거기서 위수가 $\ell^2$ 이상인 원소는 있을 수 없습니다.

그런데 $s_{p-2}$가 $q$로, 따라서 $\ell$로 나누어떨어지면 $\alpha$의 $2^{p-1}$제곱이 $-1$이고 $2^p$제곱이 $1$입니다. $2$의 거듭제곱을 지수로 해서 막 $-1$을 지나 $1$이 되었으므로 위수는 정확히 $2^p = q + 1$입니다. 이 위수는 $\ell^2$보다 커서 들어갈 자리가 없습니다.

[[lucas-primality-test|루카스의 소수 판정]]과 견주면, 거기서는 위수가 $n - 1$인 원소를 법 $n$에서 찾았고 여기서는 위수가 $q + 1$인 원소를 조금 더 큰 환에서 찾습니다. $q - 1$의 소인수는 따로 찾아야 하지만 $q + 1 = 2^p$은 이미 인수분해되어 있다는 것을 이 판정이 씁니다.

## 증명

:::idea
$\alpha^{2^{p-1}} = -1 \ne 1$이고 $\alpha^{2^p} = 1$이므로 위수는 $2^p$이다. $q$가 합성수이면 $\ell^2 \le q < 2^p$인 소인수 $\ell$이 있어 가역원의 개수와 어긋난다.
:::

:::hint
$2^p$의 양의 약수는 $2^j$($0 \le j \le p$)뿐이다. $j \le p - 1$이면 $2^j \mid 2^{p-1}$이다.
:::

:::proof
**(1)** $p - 2 \ge 0$이고 $\ell \mid s_{p-2}$이므로 루카스–레머 수열의 (3)을 $n = \ell$, $k = p - 2$에 쓰면 $R_{\ell,3}$에서 $\alpha^{2^{p-1}} = -1$이다. $\ell$이 홀수이므로 $\ell \nmid 2$이고 [[quadratic-extension-ring-modulo-n|법 n의 정수에 제곱근을 붙인 환]]의 (1)에 의해 $-1 \ne 1$이다. 또 $\alpha^{2^p} = (\alpha^{2^{p-1}})^2 = (-1)^2 = 1$이다.

루카스–레머 수열의 (2)에 의해 $\alpha$는 유한군 $R_{\ell,3}^{\times}$의 원소이다. 그 위수를 $t$라 하자. [[order-of-an-element|원소의 위수]]의 (2)에 의해 $t \mid 2^p$이고 $t \nmid 2^{p-1}$이다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $t = 2^j$($0 \le j \le p$)이고, $j \le p - 1$이면 그 (2)에 의해 $t \mid 2^{p-1}$이므로 $j = p$이다. 곧 $t = 2^p$이다. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $t$는 $|R_{\ell,3}^{\times}|$의 양의 약수이고, 법 n의 정수에 제곱근을 붙인 환의 (4)에 의해
$$2^p \le |R_{\ell,3}^{\times}| \le \ell^2 - 1$$
이다.

**(2)** $q \mid s_{p-2}$이고 $q$가 소수가 아니라 하자. $q \ge 3$이므로 $1 < b < q$인 $q$의 약수가 있고, $q = bc$로 쓸 때 $b \le c$라 해도 된다. 그러면 $b^2 \le bc = q$이다. [[prime-factorization-exists|소인수분해의 존재]]에 의해 $b$를 나누는 소수 $\ell$이 있고 $\ell^2 \le b^2 \le q$이다. $q$가 홀수이므로 $\ell$은 홀수이고, $\ell \mid q$이므로 $\ell \mid s_{p-2}$이다. (1)에 의해
$$2^p \le \ell^2 - 1 \le q - 1 < 2^p$$
이 되어 모순이다. 따라서 $q$는 소수이다. $p \ge 2$이므로 [[mersenne-numbers|2ᵐ − 1 꼴의 수의 소인수]]의 (1)에 의해 $p$도 소수이다.
:::

## 예시와 반례

:::example[$p = 3$과 $p = 5$]
$p = 3$이면 $q = 7$이고 $s_1 = 14$는 $7$로 나누어떨어지므로 $7$은 소수입니다. $p = 5$이면 $q = 31$이고 [[lucas-lehmer-sequence|루카스–레머 수열]]의 예시에서 $31 \mid s_3$을 보았으므로 $31$은 소수입니다. (1)에 의해 $R_{31,3}$에서 $2 + \xi$의 위수는 $32$이고, 이것은 $31^2 - 1 = 960 = 32 \cdot 30$의 약수입니다.
:::

:::counterexample[$2^p - 1$이 아닌 수에 쓴 판정]
$q = 2^p - 1$이라는 관계를 빼고 "$n$이 어떤 $s_k$를 나누면 $n$은 소수"라고 하면 거짓입니다. $s_2 = 194 = 2 \cdot 97$에서 $194$는 $s_2$를 나누지만 소수가 아닙니다. (1)은 이때도 소인수 $97$에 대해 $2 + \xi$의 위수가 $2^4 = 16$임을 말해 줍니다. $16$은 $97^2 - 1$보다 훨씬 작아서 모순이 생기지 않습니다.
:::

## 확인 질문

:::check[$p = 2$일 때 (2)는 무엇을 말하는가?]
아무것도 말하지 않습니다. $q = 3$이고 $s_0 = 4$는 $3$으로 나누어떨어지지 않으므로 가정이 성립하지 않습니다. $3$은 소수이지만 이 판정으로는 알 수 없습니다.
:::

:::check[$p = 9$이면 계산하지 않고도 $2^9 - 1 \nmid s_7$임을 알 수 있다. 왜 그런가?]
$9$가 소수가 아니기 때문입니다. $2^9 - 1 \mid s_7$이라면 (2)에 의해 $9$가 소수여야 합니다.
:::
