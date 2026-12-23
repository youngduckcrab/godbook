---
title: 소수의 거듭제곱의 원분체의 정수환
title_en: Ring of Integers of a Prime-Power Cyclotomic Field
aliases: [원분체의 정수환, ring of integers of a cyclotomic field, cyclotomic integers, "ℤ[ζ_p]"]
kind: theorem
field: number-theory
msc: ["11R18", "11R04"]
level: undergrad
summary: "p 가 소수이고 n 이 p 의 거듭제곱이면 n번째 원분체의 정수환은 ω_n 의 정수 계수 다항식의 값 전체이다. 1 − ω_n 이 생성하는 아이디얼은 p 위의 하나뿐인 소 아이디얼이고, 그 φ(n)제곱이 p 가 생성하는 아이디얼이다."
requires: [discriminant-of-cyclotomic-integers, cyclotomic-field, galois-group-of-cyclotomic-field, euler-phi-function, euler-phi-of-prime-power, prime-number, prime-power-divisors, splitting-fields-in-complex-numbers, algebraic-integer, number-field, embeddings-of-a-number-field, norm-and-trace-in-a-number-field, ring-of-integers-of-a-number-field, units-of-a-number-field, divisibility-in-integral-domains, integral-basis, discriminant-of-a-number-field, discriminant-and-index, discriminant-of-a-power-basis, norm-of-an-ideal, product-of-finitely-many-ideals, factorization-into-prime-ideals, norm-of-a-product-of-ideals, primes-above-a-rational-prime, ideal, finite-products-in-a-commutative-ring, finite-sums-in-a-ring, automorphism-group-of-extension, well-ordering-principle, quadratic-field, ring-of-integers-of-quadratic-field, roots-of-unity]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "7장 Integral Bases, Proposition 33, Lemma 34 와 증명 pp.39–43, Proposition 36, Proposition 37 p.43; 14장 Ramification in Cyclotomic Number Fields, Theorem 88 (ii) p.81 과 증명 pp.83–84"
    checked: original
    note: "Proposition 33 은 홀수인 소수 p 에서 1, ω, …, ω^{p−2} 가 정수 기저라는 것이고, Proposition 36 은 그때의 판별식이다. Lemma 34 는 λ = 1 − ω 의 거듭제곱이 정수 기저라는 것이다. 증명은 분모가 p 인 정수를 λ 의 거듭제곱으로 적고 λ 의 낮은 거듭제곱부터 지워 b/λ 가 대수적 정수가 되는 정수 b 를 얻은 뒤, b/λ 의 최소다항식을 아이젠슈타인 판정법으로 찾아 모순을 얻는다. 이 항목의 (3)의 증명도 가장 낮은 거듭제곱을 보는 것은 같고, 마지막은 λ𝒪_E 의 원소인 정수가 p 의 배수라는 것으로 끝낸다. Theorem 88 의 (ii)가 k = 1 일 때의 (1), (2)이고, 그 증명의 u_i 가 (5)의 (i)의 가역원이다. Proposition 37 은 3 이상인 모든 m 에서 거듭제곱의 열이 정수 기저라고 적고 증명은 Marcus 의 책을 가리킨다. 이 항목은 소수의 거듭제곱만 다룬다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/Cyclotomic/Basic.lean:83–126, isIntegralClosure_adjoin_singleton_of_prime_pow; :305–310, zeta_sub_one_prime; :342–348, norm_toInteger_pow_sub_one_of_prime_pow_ne_two; :614–634, discr_prime_pow; Mathlib/NumberTheory/NumberField/Cyclotomic/Ideal.lean:70–74, zeta_sub_one_dvd_intCast_iff; :92–95, inertiaDeg_span_zeta_sub_one; :103–119, map_eq_span_zeta_sub_one_pow; :146–153, eq_span_zeta_sub_one_of_liesOver; :199–202, associated_sub_one_of_isPrimitiveRoot"
    checked: original
    note: "차례로 (3)의 (i), λ 가 소원이라는 것, 1 − ω^j 의 노름, 판별식, 정수가 λ 로 나누어떨어지는 것과 p 로 나누어떨어지는 것이 같다는 것, 잔류 차수가 1 이라는 것, p 의 분해, p 위의 소 아이디얼이 하나뿐이라는 것, k = 1 일 때의 (5)의 (i)이다. 정수환의 증명은 ζ − 1 의 최소다항식이 아이젠슈타인 다항식임을 쓴다. 이 항목은 소 아이디얼 λ𝒪_E 로 증명한다."
  - ref: chen-napkin
    loc: "The ring of integers 장, Problem [Cyclotomic Field] alg-NT/norm-trace.tex:504–517, On monogenic extensions 절 :430–434; Example: Frobenius elements of cyclotomic fields 절의 첫머리 alg-NT/frobenius.tex:283–299"
    checked: original
    note: "홀수인 소수 p 에서 정수환이 ℤ[ζ_p] 임을 증명하라는 문제이고, p 가 소수가 아니어도 성립한다고 괄호 안에 적는다. 힌트는 α(1 − ζ_p) 의 대각합이 p 로 나누어떨어진다는 것을 쓰는 다른 길이다. frobenius.tex 의 문단은 판별식, 정수환, 자기동형을 함께 되짚는다. norm-trace.tex:430–434 는 원분체를 정수환이 원소 하나로 생성되는 예로 든다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\omega_n$과 $\mu_n$은 [[roots-of-unity|1 의 n제곱근]], $n$번째 원분체는 [[cyclotomic-field|원분체]], $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다. $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]], $\iota(\mathbb{Z})$는 [[algebraic-integer|대수적 정수]], $\operatorname{Aut}(E)$는 [[automorphism-group-of-extension|확대의 자기동형군]]의 것이다. $\operatorname{Nm}_E$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], 정수환 $\mathcal{O}_E$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 정수 기저는 [[integral-basis|정수 기저의 존재]], $\Delta_E$는 [[discriminant-of-a-number-field|수체의 판별식]], $\iota(\mathbb{Z})[\gamma]$는 [[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (6)의 것이다. 가역원군 $\mathcal{O}_E^{\times}$은 [[units-of-a-number-field|수체의 정수환의 가역원]], 연관원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다. 주 아이디얼은 [[ideal|아이디얼]], 아이디얼의 거듭제곱은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]], 아이디얼의 노름은 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 것이다. 아래의 소수, $e_P$, $f_P$, "분기한다"는 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]]의 것이다.

$p$는 [[prime-number|소수]]이고 $k$는 자연수이며 $n = p^k$이다. $\omega = \omega_n$, $E = \iota(\mathbb{Q})(\omega)$라 하고
$$
\lambda = 1 - \omega
$$
로 둔다. $E$의 차수는 $\varphi(n) = p^{k-1}(p - 1)$이다.

1. ($p$ 위의 소 아이디얼) $\operatorname{Nm}_E(\lambda) = p$이고, $\lambda\mathcal{O}_E$는 노름이 $p$인 소 아이디얼이다. $\lambda\mathcal{O}_E$는 아래의 소수가 $p$인 하나뿐인 소 아이디얼이고 $e_{\lambda\mathcal{O}_E} = \varphi(n)$, $f_{\lambda\mathcal{O}_E} = 1$이다.
2. ($p$의 분해) $\iota(p)$와 $\lambda^{\varphi(n)}$은 $\mathcal{O}_E$의 연관원이고
   $$
   \iota(p)\mathcal{O}_E = (\lambda\mathcal{O}_E)^{\varphi(n)}
   $$
   이다.
3. (정수환)
   - (i) $\mathcal{O}_E = \iota(\mathbb{Z})[\omega] = \iota(\mathbb{Z})[\lambda]$이다.
   - (ii) $1, \omega, \dots, \omega^{\varphi(n)-1}$과 $1, \lambda, \dots, \lambda^{\varphi(n)-1}$은 $E$의 정수 기저이다.
   - (iii) $p^k = 2$이면 $\Delta_E = 1$이다. $p^k \ne 2$이면 $\varphi(n) = 2s$인 자연수 $s$에 대하여
     $$
     \Delta_E = (-1)^s\,p^{\,p^{k-1}(kp - k - 1)}
     $$
     이다. $p^k \ne 2$이면 $E$에서 분기하는 소수는 $p$ 하나이고, $p^k = 2$이면 분기하는 소수가 없다.
4. (법 $\lambda$)
   - (i) $\alpha \in \mathcal{O}_E$이면 $\alpha - \iota(m) \in \lambda\mathcal{O}_E$인 정수 $m$이 있다. 정수 $c_0, \dots, c_l$에 대하여 $\alpha = \sum_{j=0}^{l} \iota(c_j)\,\omega^j$이면 $m = c_0 + \cdots + c_l$로 잡을 수 있다. 정수 $m$에 대하여 $\iota(m) \in \lambda\mathcal{O}_E$인 것은 정확히 $p \mid m$일 때이다.
   - (ii) $\sigma \in \operatorname{Aut}(E)$이면 $\sigma(\lambda\mathcal{O}_E) = \lambda\mathcal{O}_E$이고, 모든 $\alpha \in \mathcal{O}_E$에서 $\sigma(\alpha) - \alpha \in \lambda\mathcal{O}_E$이다.
5. (거듭제곱의 차)
   - (i) $j$가 $p \nmid j$인 정수이면 $1 - \omega^j$과 $\lambda$는 연관원이다. 곧 $(1 - \omega^j)(1 - \omega)^{-1} \in \mathcal{O}_E^{\times}$이다.
   - (ii) $j$가 $1 \le j < n$인 정수이고 $j = p^a b$, $p \nmid b$이면($a$는 $0$ 이상인 정수) $a < k$이고
     $$
     \begin{aligned}
     &(1 - \omega^j)\mathcal{O}_E \\
     &\quad = (\lambda\mathcal{O}_E)^{p^a}, \\
     &\operatorname{Nm}_E(1 - \omega^j) = p^{p^a}
     \end{aligned}
     $$
     이다.
   - (iii) $i$, $j$가 $p \nmid i - j$인 정수이면 $\omega^i - \omega^j$과 $\lambda$는 연관원이다. $k = 1$이면 $\omega^i \ne \omega^j$인 모든 정수 $i$, $j$에서 그렇다.
6. ($n = p$일 때) $k = 1$이라 하자.
   - (i) $\sum_{j=0}^{p-1} \omega^j = 0$이다. 길이 $p$인 열 $1, \omega, \dots, \omega^{p-1}$에서 항 하나를 뺀 길이 $p - 1$인 열은 어느 것이나 $E$의 정수 기저이다.
   - (ii) $c_0, \dots, c_{p-1}$이 정수이고 $\alpha = \sum_{j=0}^{p-1} \iota(c_j)\,\omega^j$이라 하자. $\alpha = 0$인 것은 정확히 $c_0, \dots, c_{p-1}$이 모두 같을 때이다. $\alpha \in \iota(p)\mathcal{O}_E$인 것은 정확히 $c_0, \dots, c_{p-1}$이 모두 법 $p$로 합동일 때이다.
7. (작은 경우) $p^k = 2$이면 $E = \iota(\mathbb{Q})$, $\mathcal{O}_E = \iota(\mathbb{Z})$이고 $\lambda = 2$이다. $p^k = 3$이면 $\mathcal{O}_E$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]] $\mathcal{O}_{-3}$이고, $p^k = 4$이면 $\mathcal{O}_{-1}$이다.
:::

:::english
Here $\omega_n$, the norm $\operatorname{Nm}_E$, the ring of integers $\mathcal{O}_E$, integral bases, $\Delta_E$, $\iota(\mathbb{Z})[\gamma]$, the unit group $\mathcal{O}_E^{\times}$, associates, the norm of an ideal, the prime below $P$, $e_P$, $f_P$ and ramification are as in the corresponding entries.

Let $p$ be a prime, $k$ a natural number and $n = p^k$. Let $\omega = \omega_n$, $E = \iota(\mathbb{Q})(\omega)$ and
$$
\lambda = 1 - \omega .
$$
The degree of $E$ is $\varphi(n) = p^{k-1}(p - 1)$.

1. (The prime ideal above $p$) $\operatorname{Nm}_E(\lambda) = p$, and $\lambda\mathcal{O}_E$ is a prime ideal of norm $p$. It is the only prime ideal above $p$, with $e_{\lambda\mathcal{O}_E} = \varphi(n)$ and $f_{\lambda\mathcal{O}_E} = 1$.
2. (Factorization of $p$) $\iota(p)$ and $\lambda^{\varphi(n)}$ are associates in $\mathcal{O}_E$, and
   $$
   \iota(p)\mathcal{O}_E = (\lambda\mathcal{O}_E)^{\varphi(n)} .
   $$
3. (Ring of integers)
   - (i) $\mathcal{O}_E = \iota(\mathbb{Z})[\omega] = \iota(\mathbb{Z})[\lambda]$.
   - (ii) Both $1, \omega, \dots, \omega^{\varphi(n)-1}$ and $1, \lambda, \dots, \lambda^{\varphi(n)-1}$ are integral bases of $E$.
   - (iii) If $p^k = 2$, then $\Delta_E = 1$. If $p^k \ne 2$, then for the natural number $s$ with $\varphi(n) = 2s$,
     $$
     \Delta_E = (-1)^s\,p^{\,p^{k-1}(kp - k - 1)} .
     $$
     If $p^k \ne 2$, then $p$ is the only prime that ramifies in $E$; if $p^k = 2$, no prime ramifies.
4. (Modulo $\lambda$)
   - (i) For $\alpha \in \mathcal{O}_E$ there is an integer $m$ with $\alpha - \iota(m) \in \lambda\mathcal{O}_E$. If $\alpha = \sum_{j=0}^{l} \iota(c_j)\,\omega^j$ with integers $c_0, \dots, c_l$, one may take $m = c_0 + \cdots + c_l$. For an integer $m$, $\iota(m) \in \lambda\mathcal{O}_E$ if and only if $p \mid m$.
   - (ii) If $\sigma \in \operatorname{Aut}(E)$, then $\sigma(\lambda\mathcal{O}_E) = \lambda\mathcal{O}_E$, and $\sigma(\alpha) - \alpha \in \lambda\mathcal{O}_E$ for all $\alpha \in \mathcal{O}_E$.
5. (Differences of powers)
   - (i) If $j$ is an integer with $p \nmid j$, then $1 - \omega^j$ and $\lambda$ are associates, that is, $(1 - \omega^j)(1 - \omega)^{-1} \in \mathcal{O}_E^{\times}$.
   - (ii) If $1 \le j < n$ and $j = p^a b$ with $p \nmid b$ and an integer $a \ge 0$, then $a < k$ and
     $$
     \begin{aligned}
     &(1 - \omega^j)\mathcal{O}_E \\
     &\quad = (\lambda\mathcal{O}_E)^{p^a}, \\
     &\operatorname{Nm}_E(1 - \omega^j) = p^{p^a} .
     \end{aligned}
     $$
   - (iii) If $i$, $j$ are integers with $p \nmid i - j$, then $\omega^i - \omega^j$ and $\lambda$ are associates. If $k = 1$, this holds for all integers $i$, $j$ with $\omega^i \ne \omega^j$.
6. (The case $n = p$) Let $k = 1$.
   - (i) $\sum_{j=0}^{p-1} \omega^j = 0$. Omitting any one term from the list $1, \omega, \dots, \omega^{p-1}$ of length $p$ leaves an integral basis of $E$.
   - (ii) Let $c_0, \dots, c_{p-1}$ be integers and $\alpha = \sum_{j=0}^{p-1} \iota(c_j)\,\omega^j$. Then $\alpha = 0$ if and only if $c_0, \dots, c_{p-1}$ are all equal, and $\alpha \in \iota(p)\mathcal{O}_E$ if and only if $c_0, \dots, c_{p-1}$ are all congruent modulo $p$.
7. (Small cases) If $p^k = 2$, then $E = \iota(\mathbb{Q})$, $\mathcal{O}_E = \iota(\mathbb{Z})$ and $\lambda = 2$. If $p^k = 3$, then $\mathcal{O}_E$ is the ring $\mathcal{O}_{-3}$ of integers of the quadratic field; if $p^k = 4$, it is $\mathcal{O}_{-1}$.
:::

## 직관

수체의 정수환을 찾는 일은 보통 두 단계입니다. 먼저 눈에 보이는 정수들로 부분환을 만들고, 그다음 빠진 정수가 있는지 살핍니다. 여기서는 $\omega$의 정수 계수 다항식의 값 전체 $\iota(\mathbb{Z})[\omega]$가 그 부분환입니다. 판별식이 $p$의 거듭제곱과 부호만 다를 수 있으므로, 빠진 것이 있다면 분모에 $p$가 있는 정수뿐입니다.

$p$를 분모로 하는 정수가 없다는 것은 $1 - \omega$가 알려 줍니다. $p$는 $E$ 안에서 $1 - \omega$를 $\varphi(n)$번 곱한 수와 가역원만큼만 다릅니다. $\omega$ 대신 $\lambda = 1 - \omega$의 거듭제곱으로 원소를 적고 계수를 $0$ 이상 $p$ 미만으로 두면, $0$이 아닌 가장 낮은 항이 $\lambda$로 몇 번 나누어떨어지는지가 바로 보입니다. $p$의 배수가 아닌 정수는 $\lambda$로 한 번도 나누어떨어지지 않으므로, 계수 가운데 $p$의 배수가 아닌 것이 하나라도 있으면 전체도 $p$로 나누어떨어질 수 없습니다.

법 $\lambda$로 보면 $\omega$는 $1$과 같습니다. 그래서 $\omega$로 적은 정수를 $\lambda\mathcal{O}_E$로 나눈 나머지는 계수를 모두 더한 수를 $p$로 나눈 나머지입니다.

이 항목은 $n$이 소수의 거듭제곱일 때만 다룹니다. 모든 자연수 $n$에서 $n$번째 원분체의 정수환이 $\iota(\mathbb{Z})[\omega_n]$이라는 정리도 있습니다. 여기서는 그 정리를 증명하지 않고, 쓰지도 않습니다.

## 증명

:::idea
$\lambda$의 노름이 소수 $p$이므로 $\lambda\mathcal{O}_E$는 소 아이디얼이다. $\lambda$의 매장의 값은 모두 $\lambda$의 연관원이므로 그 곱 $\iota(p)$는 $\lambda^{\varphi(n)}$의 연관원이다. 정수환에 빠진 원소가 있으면 $p$가 지표를 나누어야 하고, 그때 생기는 등식에서 $\lambda$의 가장 낮은 거듭제곱을 보면 모순이다.
:::

:::hint
$1 - \omega^j = (1 - \omega)(1 + \omega + \cdots + \omega^{j-1})$이고 두 수의 노름은 같다.
:::

:::hint
$p$가 $\iota(\mathbb{Z})[\lambda]$의 지표를 나누면, $0 \le c_i < p$이고 모두 $0$은 아닌 정수 $c_i$가 있어 $\sum_i \iota(c_i)\lambda^i \in \iota(p)\mathcal{O}_E$이다. $c_t \ne 0$인 가장 작은 $t$를 본다.
:::

:::proof
$E$의 차수는 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $p^{k-1}(p - 1)$이다. [[discriminant-of-cyclotomic-integers|원분다항식의 도함수와 판별식]]의 번호를 "판별식의 (1)"처럼 가리킨다. $\omega \in \mathcal{O}_E^{\times}$이고 $\lambda \in \mathcal{O}_E$이다. $\gcd(a, n) = 1$인 정수 $a$에 대한 [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 자기동형 $\sigma_a$는 $\omega$를 $\omega^a$으로 보내고, 판별식의 (1)에 의해 $E$의 매장은 모두 이런 $\sigma_a$이다. $\operatorname{Aut}(E)$의 원소도 공역을 $\mathbb{C}$로 두면 매장이므로 모두 $\sigma_a$이다.

**(1)의 앞부분과 (5)의 (i)** 판별식의 (4)의 (i)에 의해 $\operatorname{Nm}_E(\lambda) = p$이다. 정수환의 아이디얼과 노름의 (2)의 (ii), (6)의 (ii)에 의해 $\lambda\mathcal{O}_E$는 노름이 $p$인 소 아이디얼이다.

$p \nmid j$라 하자. $j$를 $n$으로 나눈 나머지로 바꾸어도 $\omega^j$과 가정은 그대로이므로 $1 \le j < n$이라 해도 된다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)에 의해
$$
1 - \omega^j = \lambda \sum_{t=0}^{j-1} \omega^t
$$
이므로 $\mathcal{O}_E$에서 $\lambda \mid 1 - \omega^j$이다. 또 $\gcd(j, n) = 1$이고 $1 - \omega^j = \sigma_j(\lambda)$이므로 수체의 노름과 대각합의 (4)의 (ii)에 의해 노름이 $\lambda$와 같다. 수체의 정수환의 가역원의 (3)의 (iv)에 의해 둘은 연관원이다.

**(2)와 (1)의 나머지** $\iota(p) = \iota(\operatorname{Nm}_E(\lambda))$는 $\varphi(n)$개의 매장에 걸친 $\sigma(\lambda)$의 곱이고, (5)의 (i)에 의해 각 $\sigma(\lambda)$는 $\lambda$에 가역원을 곱한 것이다. 따라서 $\iota(p) = v\lambda^{\varphi(n)}$인 $v \in \mathcal{O}_E^{\times}$가 있다. 아이디얼의 유한 곱과 거듭제곱의 (8)의 (iv)에 의해 $\iota(p)\mathcal{O}_E = \lambda^{\varphi(n)}\mathcal{O}_E = (\lambda\mathcal{O}_E)^{\varphi(n)}$이다. [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]의 (3)의 (iv)에 의해 $\iota(p)\mathcal{O}_E$의 분해에 나오는 소 아이디얼은 $\lambda\mathcal{O}_E$ 하나이고 $\varphi(n)$번 나온다. 수체의 정수환에서 소수의 분해의 (3)에 의해 $p$ 위의 소 아이디얼은 이것뿐이고 $e_{\lambda\mathcal{O}_E} = \varphi(n)$이다. 노름이 $p$이므로 그 항목의 (2)에 의해 $f_{\lambda\mathcal{O}_E} = 1$이다.

**(3)** $A = \iota(\mathbb{Z})[\lambda]$라 하자. $\lambda = 1 - \omega$이고 $\omega = 1 - \lambda$이므로 거듭제곱 기저의 판별식의 (6)에 의해 $A = \iota(\mathbb{Z})[\omega]$이고, $1, \lambda, \dots, \lambda^{\varphi(n)-1}$과 $1, \omega, \dots, \omega^{\varphi(n)-1}$은 둘 다 $A$의 $\mathbb{Z}$-기저이다. $M = [\mathcal{O}_E : A]$로 두고 $M = 1$임을 보인다. [[discriminant-and-index|판별식과 지표]]의 (2)의 (i)과 판별식의 (4)의 (ii)에 의해 $M^2$은 $p$의 거듭제곱의 약수이므로, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $M = 1$이거나 $p \mid M$이다.

$p \mid M$이라 하자. 판별식과 지표의 (4)에 의해, $0 \le c_i < p$이고 모두 $0$은 아닌 정수 $c_0, \dots, c_{\varphi(n)-1}$이 있어
$$
\sum_{i=0}^{\varphi(n)-1} \iota(c_i)\,\lambda^i \in \iota(p)\mathcal{O}_E
$$
이다. $c_t \ne 0$인 가장 작은 $t$를 잡는다. $t + 1 \le \varphi(n)$이므로 (2)에 의해 $\iota(p)\mathcal{O}_E \subseteq \lambda^{t+1}\mathcal{O}_E$이고, $i > t$인 항도 모두 $\lambda^{t+1}\mathcal{O}_E$에 속한다. 따라서 $\iota(c_t)\,\lambda^t \in \lambda^{t+1}\mathcal{O}_E$이고, $\lambda^t \ne 0$을 지우면 $\iota(c_t) \in \lambda\mathcal{O}_E$이다. $\lambda\mathcal{O}_E$ 아래의 소수가 $p$이므로 수체의 정수환에서 소수의 분해의 (1)에 의해 $p \mid c_t$이다. 이것은 $0 < c_t < p$에 어긋난다. 따라서 $M = 1$이고 (i), (ii)가 성립한다.

(iii) 판별식과 지표의 (2)의 (i)에서 $\Delta_E$는 $1, \omega, \dots, \omega^{\varphi(n)-1}$의 판별식이므로 첫 두 문장은 판별식의 (4)이다. 판별식의 (3)에 의해 분기하는 소수는 $n = p^k$을 나누므로 $p$뿐이다. (1)에 의해 $p$가 분기하는 것은 정확히 $\varphi(n) \ge 2$일 때이고, [[cyclotomic-field|원분체]]의 (3)의 (ii), (iii)에 의해 정확히 $p^k \ne 2$일 때이다.

**(4)** (i) $\omega - 1 \in \lambda\mathcal{O}_E$이므로 $0$ 이상인 모든 $j$에서 $\omega^j - 1 \in \lambda\mathcal{O}_E$이다. 따라서 $\alpha = \sum_j \iota(c_j)\,\omega^j$에서 $\iota(c_0 + \cdots + c_l)$을 뺀 것은 $\lambda\mathcal{O}_E$에 속한다. (3)에 의해 모든 $\alpha$가 이런 꼴이다. 마지막 문장은 수체의 정수환에서 소수의 분해의 (1)이다.

(ii) $\sigma = \sigma_a$이면 $\sigma(\mathcal{O}_E) = \mathcal{O}_E$이고 $\sigma(\lambda) = 1 - \omega^a$은 $\lambda$의 연관원이므로 $\sigma(\lambda\mathcal{O}_E) = \lambda\mathcal{O}_E$이다. $\alpha - \iota(m) \in \lambda\mathcal{O}_E$이면 $\sigma(\alpha) - \iota(m) \in \lambda\mathcal{O}_E$이고, 두 원소의 차가 $\sigma(\alpha) - \alpha$이다.

**(5)** (ii) $p^a \mid j$이고 $1 \le j < p^k$이므로 $p^a \le j < p^k$이고 $a < k$이다. $q = p^{k-a}$, $M_q = \iota(\mathbb{Q})(\omega_q)$라 하자. 원분체의 (4)의 (i)에 의해 $\omega_q = \omega^{p^a}$이고 $M_q \subseteq E$이며 $\omega^j = \omega_q^{\,b}$이다. $\gcd(b, q) = 1$이므로 $1 - \omega^j$은 $1 - \omega_q$의 매장의 값이고, (1)을 $q$에 쓰면 $\operatorname{Nm}_{M_q}(1 - \omega^j) = p$이다. [[number-field|수체]]의 (5)의 (i)에 의해 $M_q$ 위의 차수는
$$
\begin{aligned}
[E : M_q] &= \frac{p^{k-1}(p - 1)}{p^{k-a-1}(p - 1)} \\
&= p^a
\end{aligned}
$$
이므로 수체의 노름과 대각합의 (4)의 (i)에 의해 $\operatorname{Nm}_E(1 - \omega^j) = p^{p^a}$이다. $J = (1 - \omega^j)\mathcal{O}_E$의 노름은 $p^{p^a}$이다. $Q$가 $J$의 분해에 나오는 소 아이디얼이면 $J \subseteq Q$이므로 $Q$의 노름은 $p^{p^a}$의 $1$이 아닌 약수이고, 따라서 $Q$ 아래의 소수는 $p$이며 (1)에 의해 $Q = \lambda\mathcal{O}_E$이다. 그러므로 $J = (\lambda\mathcal{O}_E)^r$인 $r$이 있고, [[norm-of-a-product-of-ideals|수체의 아이디얼의 노름의 곱셈성]]의 (2)에 의해 $p^r = p^{p^a}$, 곧 $r = p^a$이다.

(iii) $\omega^i - \omega^j = \omega^i(1 - \omega^{j-i})$이고 $\omega^i$은 가역원이므로 (i)을 쓴다. $k = 1$이면 1 의 n제곱근의 (1)에 의해 $\omega^i \ne \omega^j$인 것은 정확히 $p \nmid i - j$일 때이다.

**(6)** (i) 등식은 1 의 n제곱근의 (6)이다. $j$번째 거듭제곱 $\omega^j$을 뺀 열을 생각하자. 뺀 항은 나머지 항의 합에 $-1$을 곱한 것이므로, 나머지 $p - 1$개의 정수 계수 일차결합은 (3)의 (ii)의 정수 기저의 항을 모두 포함하고 따라서 $\mathcal{O}_E$ 전체이다. 이 $p - 1$개는 차수가 $p - 1$인 $E$를 $\iota(\mathbb{Q})$ 위에서 생성하므로 $E$의 기저이고, 판별식과 지표의 (2)의 (ii)에 의해 정수 기저이다.

(ii) $\iota(c_{p-1})\sum_{j=0}^{p-1} \omega^j = 0$을 빼면
$$
\alpha = \sum_{j=0}^{p-2} \iota(c_j - c_{p-1})\,\omega^j
$$
이다. $1, \omega, \dots, \omega^{p-2}$가 정수 기저이므로 $\alpha = 0$인 것은 정확히 이 계수가 모두 $0$일 때이다. $\alpha \in \iota(p)\mathcal{O}_E$인 것은 정확히 $\iota\bigl(\frac{1}{p}\bigr)\alpha \in \mathcal{O}_E$일 때이고, 정수 기저의 존재의 (4)의 (ii)에 의해 정확히 $c_j - c_{p-1}$이 모두 $p$의 배수일 때이다.

**(7)** $\omega_2 = -1$이므로 $p^k = 2$이면 $E = \iota(\mathbb{Q})$, $\lambda = 2$이고, 수체의 정수환의 (2)에 의해 $\mathcal{O}_E = \iota(\mathbb{Z})$이다. $p^k = 3$, $4$이면 판별식의 (5)에 의해 $E$는 차례로 [[quadratic-field|이차 수체]] $\iota(\mathbb{Q})(\sqrt{-3})$, $\iota(\mathbb{Q})(\sqrt{-1})$이므로 수체의 정수환의 (9)를 쓴다.
:::

## 예시와 반례

:::example[3 과 1 − ω₃]
$p^k = 3$이면 $\lambda^2 = 1 - 2\omega + \omega^2$이고 $\omega^2 = -1 - \omega$이므로 $\lambda^2 = -3\omega$입니다. 따라서 $3 = -\omega^2\lambda^2$이고 $-\omega^2$은 가역원입니다. $3$이 생성하는 아이디얼은 $\lambda\mathcal{O}_E$의 제곱이고, $\Delta_E = -3$입니다.
:::

:::example[n = 5 에서 가역원 찾기]
$p^k = 5$이고 $j = 2$이면 $(1 - \omega^2)(1 - \omega)^{-1} = 1 + \omega$입니다. (5)의 (i)에 의해 이것은 가역원입니다. 역원도 직접 구할 수 있습니다. $\omega^6 = \omega$이므로 $1 - \omega = 1 - (\omega^2)^3 = (1 - \omega^2)(1 + \omega^2 + \omega^4)$이고, 역원은 $1 + \omega^2 + \omega^4$입니다. 실제로 $(1 + \omega)(1 + \omega^2 + \omega^4)$를 펼치면 $1 + \omega + \omega^2 + \omega^3 + \omega^4 + \omega^5 = \omega^5 = 1$입니다.
:::

:::counterexample[n = 8 에서 p 가 지수를 나누는 경우]
$p^k = 8$이면 $\operatorname{Nm}_E(1 - \omega) = 2$이지만, $1 - \omega^2$의 노름은 $2^2 = 4$이고 $1 - \omega^4 = 2$의 노름은 $2^4 = 16$입니다. (5)의 (ii)에서 $a = 1$, $a = 2$인 경우입니다. 세 수 가운데 어느 둘도 연관원이 아닙니다. (5)의 (i)에서 $p \nmid j$를 "$\omega^j \ne 1$"로 바꾸면 거짓이 됩니다.
:::

:::counterexample[n = 6 에서 1 − ω 가 생성하는 아이디얼]
$n$이 소수의 거듭제곱이 아니면 (1)이 깨질 수 있습니다. $\omega_6^2 - \omega_6 + 1 = 0$이므로 $1 - \omega_6 = -\omega_6^2$입니다. 이것은 가역원이고, 생성하는 아이디얼은 정수환 전체여서 소 아이디얼이 아닙니다.
:::

## 확인 질문

:::check[p 가 5 일 때 3 + 2ω − ω² 은 법 λ 로 어떤 정수와 같을까요?]
계수를 더하면 $3 + 2 - 1 = 4$입니다. 따라서 $3 + 2\omega - \omega^2 - 4 \in \lambda\mathcal{O}_E$입니다. $5 \nmid 4$이므로 $3 + 2\omega - \omega^2$은 $\lambda$로 나누어떨어지지 않습니다.
:::

:::check[p 가 5 일 때 2 + 7ω + 2ω² − 3ω³ + 12ω⁴ 은 5 로 나누어떨어질까요?]
네. 계수 $2, 7, 2, -3, 12$는 모두 법 $5$로 $2$와 합동입니다. (6)의 (ii)에 의해 이 수는 $\iota(5)\mathcal{O}_E$에 속합니다. 계수 하나하나는 $5$의 배수가 아니지만, $1, \omega, \dots, \omega^4$은 다섯 개라 정수 기저가 아니므로 이상한 일이 아닙니다.
:::

:::check[(3)의 증명에서 ω 의 거듭제곱 대신 λ 의 거듭제곱을 쓴 까닭은 무엇일까요?]
$\omega$는 가역원이라 $\omega^i$이 나누어떨어지는 정도로는 항을 구별할 수 없습니다. $\lambda^i$은 $i$가 커질수록 $\lambda$로 더 많이 나누어떨어지므로, 가장 낮은 항 하나만 남길 수 있습니다. 두 열이 만드는 부분환은 같으니 바꾸어 적어도 됩니다.
:::
