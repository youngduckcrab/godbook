---
title: p 번째 원분체의 가역원
title_en: Units of Prime Cyclotomic Fields
aliases: [원분체의 가역원, 원분체의 단수, 쿠머의 가역원 보조정리, 원분체 안의 1의 거듭제곱근, units of cyclotomic fields, real units of a cyclotomic field]
kind: theorem
field: number-theory
msc: ["11R18", "11R27"]
level: undergrad
summary: "p 가 홀수인 소수일 때 p 번째 원분체의 정수환의 가역원은 모두 1의 p제곱근과 실수인 가역원의 곱이다. 정수환의 원소의 p제곱은 법 p 로 정수와 합동이고, 켤레로 고정되는 부분체의 기본 가역원계는 원분체 전체의 기본 가역원계이기도 하다."
requires: [roots-of-unity, cyclotomic-field, splitting-fields-in-complex-numbers, ring-of-integers-of-a-number-field, units-of-a-number-field, roots-of-unity-in-a-number-field, signature-of-a-number-field, dirichlet-unit-theorem, complex-conjugate, ideal, prime-number, fundamental-unit-of-real-quadratic-field, ring-of-integers-of-cyclotomic-field, galois-group-of-cyclotomic-field, discriminant-of-cyclotomic-integers, prime-factorization-exists, euler-phi-of-prime-power, euler-phi-is-multiplicative, modulus-of-complex-number, euclids-lemma, quotient-ring, characteristic-of-a-ring, binomial-theorem, fermats-little-theorem, embeddings-of-a-number-field, quadratic-field]
proof: full
sources:
  - ref: best-et-al-flt-regular-primes
    loc: "3절 About the proof of case I, Lemma 3 p.36:5"
    checked: original
    note: "Lemma 3 이 (3)의 (i)과 같은 내용이다. 출처는 'every unit u ∈ Z[ζ_p]^× can be written as u = xζ_p^n for some n ∈ Z and x ∈ Z[ζ_p]^× such that x ∈ R' 라고 적고, 증명은 형식화한 저장소에 맡긴다. 출처의 형식 진술은 x 가 실수라는 것을 켤레로 고정된다는 조건으로 적는데, 이 항목도 그 조건으로 쓴다. 이 항목은 k 와 x 가 어디까지 정해지는지를 (3)의 (ii)에 더했다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "17장 Structure of the Group of Units in a Number Ring, (2) Cyclotomic number fields p.103, Proposition 99 와 그 뒤의 N.B. 와 문단 p.104"
    checked: original
    note: "Proposition 99 의 (i)은 p = 3 일 때 가역원이 1 의 6제곱근 여섯 개라는 것이고 (6)의 p = 3 인 경우와 같다. (ii)는 5 이상인 소수 p 에서 원분체의 모든 가역원이 1의 거듭제곱근 하나와 실수인 양의 가역원 (p − 3)/2 개의 정수 거듭제곱의 곱으로 꼭 한 가지로 써진다고 진술하고, 증명은 다른 책을 가리킨다. (5)의 (ii), (iii)과 이어진다. (5)의 (ii)의 m − 1 이 (p − 3)/2 이다. 뒤의 문단은 (1)의 1의 거듭제곱근 2p 개를 역시 다른 책을 가리켜 적는다. 출처는 e^{πi/p} = ω^{(p+1)/2} 라고 적는데, ω^{(p+1)/2} 은 e^{πi/p} 에 −1 을 곱한 수이다. p = 3 이면 왼쪽은 원시 6제곱근이고 ω² 은 원시 3제곱근이다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/Cyclotomic/Basic.lean:900–937, IsCyclotomicExtension.Rat.torsionOrder_eq"
    checked: original
    note: "모든 자연수 n 에서 n번째 원분체 안의 1의 거듭제곱근의 개수가 n 이 짝수이면 n, 홀수이면 2n 이라는 정리이다. (1)은 n 이 홀수인 소수인 경우이다. 출처는 1의 거듭제곱근을 더 붙여도 원분체의 차수가 같다는 것에서 오일러 피 함수의 값을 비교한다."
  - ref: stein-algebraic-number-theory
    loc: "8.2.2절 Examples with Various Signatures, pp.96–97; 20장 Exercises, 35 p.206"
    checked: original
    note: "96쪽은 Q(ζ₁₁) 의 유형이 (0, 5)이고 가역원군이 원소 22개인 순환군과 ℤ 네 개의 곱이라는 것을 Sage 로 계산한다. (1), (5)의 (ii)의 p = 11 인 경우이고, 'p 가 11 일 때 E 의 기본 가역원계의 길이는 얼마일까요?'와 같은 체이다. 97쪽은 Q(ζ₂₉) 의 가역원군의 생성원을 늘어놓고, 가역원군의 유한 생성 부분군을 주는 cyclotomic units 를 다른 책에 맡긴다. 연습문제 35 는 Q(ζ₅) 의 가역원군의 생성원을 구하라고 한다. (6)의 p = 5 인 경우이고, 'p 가 5 일 때 1 + ω 를 돌려 실수로 만들기'와 같은 체이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\omega_n$과 $\mu_n$은 [[roots-of-unity|1 의 n제곱근]], $p$번째 원분체는 [[cyclotomic-field|원분체]], $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다. 정수환 $\mathcal{O}_E$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 가역원군 $\mathcal{O}_E^{\times}$는 [[units-of-a-number-field|수체의 정수환의 가역원]], $\mu(E)$는 [[roots-of-unity-in-a-number-field|수체 안의 1의 거듭제곱근]], 매장의 유형은 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]], 기본 가역원계와 기본 가역원은 [[dirichlet-unit-theorem|디리클레의 가역원 정리]]의 것이다. 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 주 아이디얼은 [[ideal|아이디얼]]의 것이다.

**설정.** $p$는 홀수인 [[prime-number|소수]]이고 $p = 2m + 1$인 자연수가 $m$이다. $\omega = \omega_p$, $E = \iota(\mathbb{Q})(\omega)$이고
$$
\lambda = 1 - \omega
$$
이다. $u \in \mathcal{O}_E^{\times}$가 $\overline{u} = u$를 만족할 때, 곧 실수인 복소수일 때 $u$를 **실수인 가역원**이라 한다.

다음이 성립한다.

1. ($1$의 거듭제곱근) $\mu(E) = \mu_{2p}$이다. 이 집합은 $0 \le j \le p - 1$인 $j$에 대한 $\omega^j$과 $-\omega^j$의 $2p$개로 이루어지고, 이 $2p$개는 서로 다르다.
2. (켤레와의 비교) $u \in \mathcal{O}_E^{\times}$이면 $\overline{u} \in \mathcal{O}_E^{\times}$이고
   $$
   u = \omega^j\,\overline{u}
   $$
   인 정수 $j$가 있다. 정수 $j'$도 $u = \omega^{j'}\,\overline{u}$를 만족하는 것은 정확히 $j' \equiv j \pmod p$일 때이다.
3. (가역원의 꼴) $u \in \mathcal{O}_E^{\times}$라 하자.
   - (i) $u = \omega^k x$인 정수 $k$와 실수인 가역원 $x$가 있다. 이때 (2)의 $j$는 $2k$로 잡을 수 있다.
   - (ii) $u = \omega^k x = \omega^{k'} x'$이고 $x$, $x'$이 실수인 가역원이면 $k \equiv k' \pmod p$이고 $x = x'$이다.
4. (법 $p$로 본 $p$제곱) $\alpha \in \mathcal{O}_E$라 하자.
   - (i) $\alpha - \iota(a) \in \lambda\mathcal{O}_E$인 정수 $a$가 있고, 그런 모든 $a$에서 $\alpha^p - \iota(a) \in \iota(p)\mathcal{O}_E$이다.
   - (ii) $u \in \mathcal{O}_E^{\times}$이고 $\gamma = u\alpha^p$이며 $j$가 (2)의 정수이면
     $$
     \gamma - \omega^j\,\overline{\gamma} \in \iota(p)\mathcal{O}_E
     $$
     이다.
5. (켤레로 고정되는 부분체) $M = \{z \in E : \overline{z} = z\}$라 하자.
   - (i) $M = \iota(\mathbb{Q})(\omega + \omega^{-1})$은 차수가 $m$이고 매장의 유형이 $(m, 0)$인 수체이다. $\mathcal{O}_M^{\times}$는 실수인 가역원 전체의 집합이다.
   - (ii) $M$의 기본 가역원계와 $E$의 기본 가역원계는 모두 길이가 $m - 1$이다.
   - (iii) $M$의 기본 가역원계는 $E$의 기본 가역원계이기도 하다.
6. (작은 경우) $p = 3$이면 $\mathcal{O}_E^{\times} = \mu_6$이다. $p = 5$이면 $M = \iota(\mathbb{Q})(\sqrt{5})$이고, [[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]] $\varepsilon_5$는 $E$의 기본 가역원이다.
:::

:::english
The numbers $\omega_n$, the groups $\mu_n$, cyclotomic fields, rings of integers, unit groups, the group $\mu(E)$ of roots of unity in $E$, signatures, fundamental systems of units and fundamental units, and complex conjugates are as in the corresponding entries.

**Setting.** Let $p$ be an odd prime and let $m$ be the positive integer with $p = 2m + 1$. Put $\omega = \omega_p$, $E = \iota(\mathbb{Q})(\omega)$, and
$$
\lambda = 1 - \omega.
$$
A unit $u \in \mathcal{O}_E^{\times}$ with $\overline{u} = u$ is called a **real unit**.

The following hold.

1. (Roots of unity) $\mu(E) = \mu_{2p}$. This set consists of the $2p$ distinct numbers $\omega^j$ and $-\omega^j$ with $0 \le j \le p - 1$.
2. (Comparison with the conjugate) If $u \in \mathcal{O}_E^{\times}$, then $\overline{u} \in \mathcal{O}_E^{\times}$ and
   $$
   u = \omega^j\,\overline{u}
   $$
   for some integer $j$. An integer $j'$ also satisfies $u = \omega^{j'}\,\overline{u}$ exactly when $j' \equiv j \pmod p$.
3. (Form of a unit) Let $u \in \mathcal{O}_E^{\times}$.
   - (i) There are an integer $k$ and a real unit $x$ with $u = \omega^k x$. In that case $j = 2k$ is a possible choice in (2).
   - (ii) If $u = \omega^k x = \omega^{k'} x'$ with real units $x$ and $x'$, then $k \equiv k' \pmod p$ and $x = x'$.
4. ($p$th powers modulo $p$) Let $\alpha \in \mathcal{O}_E$.
   - (i) There is an integer $a$ with $\alpha - \iota(a) \in \lambda\mathcal{O}_E$, and every such $a$ satisfies $\alpha^p - \iota(a) \in \iota(p)\mathcal{O}_E$.
   - (ii) If $u \in \mathcal{O}_E^{\times}$, $\gamma = u\alpha^p$, and $j$ is the integer in (2), then
     $$
     \gamma - \omega^j\,\overline{\gamma} \in \iota(p)\mathcal{O}_E.
     $$
5. (The subfield fixed by conjugation) Let $M = \{z \in E : \overline{z} = z\}$.
   - (i) $M = \iota(\mathbb{Q})(\omega + \omega^{-1})$ is a number field of degree $m$ and signature $(m, 0)$, and $\mathcal{O}_M^{\times}$ is the set of all real units.
   - (ii) Every fundamental system of units of $M$ and every fundamental system of units of $E$ has length $m - 1$.
   - (iii) Every fundamental system of units of $M$ is also a fundamental system of units of $E$.
6. (Small cases) If $p = 3$, then $\mathcal{O}_E^{\times} = \mu_6$. If $p = 5$, then $M = \iota(\mathbb{Q})(\sqrt{5})$, and the fundamental unit $\varepsilon_5$ of the real quadratic field is a fundamental unit of $E$.
:::

## 직관

원분체의 가역원은 $p$가 커질수록 많고 복잡합니다. 그런데 어떤 가역원이든 $\omega$를 몇 번 곱해 돌리면 실수가 됩니다. 이것이 (3)입니다. 복소평면에서 보면 가역원의 방향, 곧 원점에서 본 각은 $\omega$의 거듭제곱과 부호가 다 떠맡고, 나머지는 실수축 위의 수 하나입니다.

왜 그럴까요? 가역원 $u$와 그 켤레 $\overline{u}$는 절댓값이 같습니다. 원분체에서는 켤레를 취하는 것과 다른 자기동형을 취하는 것의 순서를 바꿀 수 있어서, 모든 매장에서 두 값의 절댓값이 같습니다. 그런 두 가역원은 $1$의 거듭제곱근만큼만 다릅니다. 그래서 $u$는 $\overline{u}$에 $\omega^j$이나 $-\omega^j$을 곱한 것입니다. 음의 부호가 나올 수 없다는 것은 법 $\lambda$로 봅니다. 법 $\lambda$로는 $\omega$가 $1$과 같고 $\overline{u}$도 $u$와 같으므로, 음의 부호가 붙으면 $u$와 $-u$가 같아져 버립니다.

(4)는 $p$제곱이 법 $p$로 단순해진다는 것입니다. 법 $p$에서는 합의 $p$제곱이 $p$제곱의 합이고, $\omega$의 $p$제곱은 $1$입니다. 그래서 $\omega$로 적은 원소를 $p$제곱하면 $\omega$가 모두 사라지고 정수만 남습니다. (ii)는 두 사실을 합친 것입니다. 가역원에 $p$제곱을 곱한 수는, 그 켤레를 $\omega^j$만큼 돌린 것과 법 $p$로 같습니다. 뒤에서 페르마 방정식을 다룰 때 쓰는 것이 바로 이 관계입니다.

(5)는 가역원을 찾는 일을 반으로 줄여 줍니다. $E$의 기본 가역원계를 찾으려면 차수가 절반인 $M$에서 찾으면 됩니다.

## 증명

:::idea
$E$의 자기동형은 서로 교환하고 켤레도 그 가운데 하나이다. 따라서 가역원 $u$와 $\overline{u}$는 모든 매장에서 절댓값이 같고, 둘의 비는 $1$의 거듭제곱근이다. 부호는 소 아이디얼 $\lambda\mathcal{O}_E$로 가른다. $p$가 홀수이므로 $\omega^j$은 $\omega$의 어떤 거듭제곱의 제곱이고, 그것으로 $u$를 돌리면 실수가 된다.
:::

:::hint
$w = |\mu(E)|$는 $2p$의 배수이고 $\varphi(w)$는 $p - 1$의 약수이다. $w$를 $2p$로 나눈 몫에 소인수가 있으면 어떻게 될까?
:::

:::hint
$\sigma \in \operatorname{Aut}(E)$에 대하여 $\sigma(\overline{u})$와 $\overline{\sigma(u)}$를 비교한다.
:::

:::hint
$\alpha = \sum_j \iota(c_j)\,\omega^j$을 $p$제곱한 것을 몫환 $\mathcal{O}_E / \iota(p)\mathcal{O}_E$에서 계산한다.
:::

:::proof
[[ring-of-integers-of-cyclotomic-field|소수의 거듭제곱의 원분체의 정수환]]의 번호를 $p^k = p$에 쓰고 "정수환의 (1)"처럼 가리킨다. 그 항목의 $\omega$, $E$, $\lambda$는 여기의 것과 같다. [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 군을 $G$, $\gcd(a, p) = 1$인 정수 $a$에 대한 그 원소를 $\sigma_a$라 한다. [[discriminant-of-cyclotomic-integers|원분다항식의 도함수와 판별식]]의 (1)에 의해 $E$의 매장은 공역을 $\mathbb{C}$로 둔 $\sigma_a$ 전부이다. $E$로 제한한 켤레는 원분체의 갈루아 군의 (5)에 의해 $\sigma_{p-1}$이다.

**(1)** $w = |\mu(E)|$라 하자. 수체 안의 1의 거듭제곱근의 (1)에 의해 $\mu(E) = \mu_w$이다. 원분체의 (4)의 (ii)에 의해 $\omega_{2p} = -\omega^{m+1} \in E$이므로 수체 안의 1의 거듭제곱근의 (2)에 의해 $2p \mid w$이다. $w = 2pt$라 하고 $t \ge 2$라 가정하자. [[prime-factorization-exists|소인수분해의 존재]]에 의해 $t$를 나누는 소수 $q$가 있다. $n'$을 다음과 같이 두면 어느 경우에나 $n' \mid w$이다. 따라서 수체 안의 1의 거듭제곱근의 (2)와 (4)에 의해 $\omega_{n'} \in E$이고 $\varphi(n') \mid p - 1$이다. $\varphi(n')$은 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)과 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)으로 계산한다.

- $q = 2$이면 $4p \mid w$이다. $n' = 4p$로 두면 $\varphi(n') = 2(p - 1)$이다.
- $q = p$이면 $2p^2 \mid w$이다. $n' = p^2$으로 두면 $\varphi(n') = p(p - 1)$이다.
- $q \ne 2$이고 $q \ne p$이면 $2pq \mid w$이다. $n' = pq$로 두면 $\varphi(n') = (p - 1)(q - 1)$이고 $q - 1 \ge 2$이다.

세 경우 모두 $\varphi(n') > p - 1$이므로 $\varphi(n') \mid p - 1$에 어긋난다. 따라서 $t = 1$이고 $w = 2p$이다.

$\omega^j$과 $-\omega^j$은 $2p$제곱하면 $1$이므로 $\mu_{2p}$에 속한다. 1 의 n제곱근의 (1)에 의해 $\omega^0, \dots, \omega^{p-1}$은 서로 다르고, 따라서 $-\omega^0, \dots, -\omega^{p-1}$도 서로 다르다. $\omega^i = -\omega^j$이면 $p$가 홀수이므로 양변을 $p$제곱해 $1 = -1$을 얻어 모순이다. 그러므로 이 $2p$개는 서로 다르고, $|\mu_{2p}| = 2p$이므로 $\mu_{2p}$ 전체이다.

**(2)** $\overline{u} = \sigma_{p-1}(u)$이므로 수체의 정수환의 가역원의 (2)의 (ii)에 의해 $\overline{u} \in \mathcal{O}_E^{\times}$이다. 원분체의 갈루아 군의 (1)에 의해 $G$는 아벨군이므로, 모든 $\sigma_a$에서
$$
\sigma_a(\overline{u}) = \sigma_{p-1}(\sigma_a(u)) = \overline{\sigma_a(u)}
$$
이고, [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $|\sigma_a(\overline{u})| = |\sigma_a(u)|$이다. $E$의 매장은 $\sigma_a$ 전부이므로 수체 안의 1의 거듭제곱근의 (3)의 (ii)에 의해 $u = \zeta\,\overline{u}$인 $\zeta \in \mu(E)$가 있다. (1)에 의해 $\zeta = \omega^j$이거나 $\zeta = -\omega^j$인 정수 $j$가 있다.

$\zeta = -\omega^j$이라 하자. 정수환의 (4)에 의해 $\overline{u} - u \in \lambda\mathcal{O}_E$이고 $\omega^j - 1 \in \lambda\mathcal{O}_E$이다. 따라서
$$
\begin{aligned}
2u &= u - \omega^j\,\overline{u} \\
&= (u - \overline{u}) - (\omega^j - 1)\,\overline{u}
\end{aligned}
$$
는 $\lambda\mathcal{O}_E$에 속하고, $u^{-1} \in \mathcal{O}_E$를 곱하면 $\iota(2) \in \lambda\mathcal{O}_E$이다. 정수환의 (4)의 (i)에 의해 $p \mid 2$인데, $p$는 홀수인 소수이므로 모순이다. 따라서 $\zeta = \omega^j$이다.

$\overline{u} \ne 0$이므로 $\omega^{j'}\,\overline{u} = \omega^j\,\overline{u}$인 것은 정확히 $\omega^{j'} = \omega^j$일 때이고, 1 의 n제곱근의 (1), (2)에 의해 정확히 $j' \equiv j \pmod p$일 때이다.

**(3)** (i) (2)의 $j$를 잡고 $k = (m + 1)j$로 두자. $2k = (p + 1)j \equiv j \pmod p$이므로 $\omega^{2k} = \omega^j$이다. $x = \omega^{-k}u$는 $\mathcal{O}_E^{\times}$의 원소이고, 원분체의 (3)의 (i)에 의해 $\overline{\omega} = \omega^{-1}$이므로
$$
\begin{aligned}
\overline{x} &= \omega^{k}\,\overline{u} = \omega^{k}\omega^{-j}u \\
&= \omega^{-k}u = x
\end{aligned}
$$
이다. 곧 $x$는 실수인 가역원이고 $u = \omega^k x$이다. 일반으로 $u = \omega^k x$이고 $x$가 실수인 가역원이면 $\omega^{2k}\,\overline{u} = \omega^{2k}\omega^{-k}x = u$이므로 (2)의 $j$를 $2k$로 잡을 수 있다.

(ii) (i)의 마지막 문장과 (2)에 의해 $2k \equiv 2k' \pmod p$이다. 곧 $p \mid 2(k - k')$이고, $p \nmid 2$이므로 [[euclids-lemma|유클리드 보조정리]]에 의해 $k \equiv k' \pmod p$이다. 따라서 $\omega^k = \omega^{k'}$이고 $x = x'$이다.

**(4)** (i) 그런 $a$가 있다는 것은 정수환의 (4)의 (i)이다. 정수환의 (3)의 (i)에 의해 $\alpha = \sum_{j=0}^{l} \iota(c_j)\,\omega^j$인 정수 $c_0, \dots, c_l$을 잡고 $c = c_0 + \cdots + c_l$로 둔다.

$\iota(p) \in \lambda\mathcal{O}_E$이고 $\lambda\mathcal{O}_E$는 소 아이디얼이므로 $\iota(p)\mathcal{O}_E$는 진아이디얼이다. 따라서 [[quotient-ring|몫환]] $A = \mathcal{O}_E / \iota(p)\mathcal{O}_E$는 단위원을 갖는 가환환이고, $A$에서 $p \cdot 1 = 0$이므로 [[characteristic-of-a-ring|환의 표수]]의 (6)에 의해 $A$의 표수는 $p$이다. [[binomial-theorem|이항정리]]의 (2)에 의해 $A$에서는 두 원소의 합의 $p$제곱이 $p$제곱의 합이고, 항의 개수에 대한 귀납으로 유한 합에서도 그렇다. $\omega^{jp} = 1$이므로 $\alpha^p$의 $A$에서의 잉여류는
$$
\sum_{j=0}^{l} \iota(c_j)^p\,\omega^{jp} = \iota\Bigl(\sum_{j=0}^{l} c_j^{\,p}\Bigr)
$$
의 잉여류와 같다. [[fermats-little-theorem|페르마의 소정리]]의 2에 의해 $c_j^{\,p} \equiv c_j \pmod p$이므로 $\alpha^p - \iota(c) \in \iota(p)\mathcal{O}_E$이다.

$a$가 $\alpha - \iota(a) \in \lambda\mathcal{O}_E$인 정수라 하자. 정수환의 (4)의 (i)에 의해 $\alpha - \iota(c) \in \lambda\mathcal{O}_E$이므로 $\iota(c - a) \in \lambda\mathcal{O}_E$이고 $p \mid c - a$이다. 따라서 $\iota(c - a) \in \iota(p)\mathcal{O}_E$이고 $\alpha^p - \iota(a) \in \iota(p)\mathcal{O}_E$이다.

(ii) (i)의 $a$를 잡으면 $\alpha^p - \iota(a) = \iota(p)\beta$인 $\beta \in \mathcal{O}_E$가 있다. 켤레를 취하면 $\overline{\alpha}^{\,p} - \iota(a) = \iota(p)\overline{\beta}$이고 $\overline{\beta} \in \mathcal{O}_E$이다. 그러므로
$$
\begin{aligned}
\gamma &= \iota(a)\,u + \iota(p)\,u\beta, \\
\omega^j\,\overline{\gamma} &= \iota(a)\,\omega^j\,\overline{u} + \iota(p)\,\omega^j\,\overline{u}\,\overline{\beta}
\end{aligned}
$$
이다. $\omega^j\,\overline{u} = u$이므로 두 식의 차는 $\iota(p)\mathcal{O}_E$에 속한다.

**(5)** (i) 원분체의 갈루아 군의 (5)의 (ii)에 의해 $M = \iota(\mathbb{Q})(\omega + \omega^{-1})$은 $\iota(\mathbb{Q})$를 포함하는 $E$의 부분체이고 $2\,[M : \iota(\mathbb{Q})] = p - 1 = 2m$이다. 따라서 $M$은 차수가 $m$인 수체이다. [[embeddings-of-a-number-field|수체의 매장]]의 (4)에 의해 $M$의 매장은 모두 $\sigma_a$를 $M$으로 제한한 것이다. $z \in M$이면 (2)의 증명에서처럼 $\overline{\sigma_a(z)} = \sigma_a(\overline{z}) = \sigma_a(z)$이므로 $M$의 매장은 모두 실매장이고 유형은 $(m, 0)$이다. 수체의 정수환의 가역원의 (2)의 (ii)에 의해 $\mathcal{O}_M^{\times} = \mathcal{O}_E^{\times} \cap M$이고, 이것은 실수인 가역원 전체의 집합이다.

(ii) 원분다항식의 도함수와 판별식의 (1)에 의해 $E$의 매장의 유형은 $\varphi(p) = 2m$의 반인 $m$으로 $(0, m)$이다. $m + 0 - 1 = 0 + m - 1$이므로 디리클레의 가역원 정리의 (3)에서 두 길이가 모두 $m - 1$이다.

(iii) $\eta_1, \dots, \eta_{m-1}$이 $M$의 기본 가역원계라 하자. $M$에는 실매장이 있으므로 수체 안의 1의 거듭제곱근의 (5)에 의해 $\mu(M) = \{1, -1\}$이다. $u \in \mathcal{O}_E^{\times}$라 하고 (3)대로 $u = \omega^k x$라 쓰자. $x \in \mathcal{O}_M^{\times}$이므로 $1$이거나 $-1$인 $e$와 정수 $a_1, \dots, a_{m-1}$이 있어 $x = e\,\eta_1^{a_1} \cdots \eta_{m-1}^{a_{m-1}}$이다. 따라서 $\zeta = e\omega^k \in \mu(E)$에 대하여 $u = \zeta\,\eta_1^{a_1} \cdots \eta_{m-1}^{a_{m-1}}$이다.

이런 표현이 하나뿐임을 보이자. $\zeta, \zeta' \in \mu(E)$이고
$$
\begin{aligned}
&\zeta\,\eta_1^{a_1} \cdots \eta_{m-1}^{a_{m-1}} \\
&\quad = \zeta'\,\eta_1^{b_1} \cdots \eta_{m-1}^{b_{m-1}}
\end{aligned}
$$
이면 $\zeta'\zeta^{-1}$은 $\mathcal{O}_M^{\times}$의 원소의 곱으로 써지므로 $M \cap \mu(E) = \mu(M)$에 속한다. 그러면 위 등식의 양변에 $\zeta^{-1}$을 곱한 것은 $M$의 한 가역원을 $M$의 기본 가역원계로 나타낸 두 표현이다. 따라서 $\zeta'\zeta^{-1} = 1$이고 모든 $i$에서 $a_i = b_i$이다. 그러므로 $\eta_1, \dots, \eta_{m-1}$은 $E$의 기본 가역원계이다.

**(6)** $p = 3$이면 $m - 1 = 0$이므로 (5)의 (ii)와 디리클레의 가역원 정리의 (5)에 의해 $\mathcal{O}_E^{\times} = \mu(E)$이고, (1)에 의해 이것은 $\mu_6$이다.

$p = 5$라 하자. $t = \omega + \omega^{-1}$로 두면 $t^2 = \omega^2 + 2 + \omega^{-2}$이고, 정수환의 (6)의 (i)에 의해 $\omega^{-2} + \omega^{-1} + 1 + \omega + \omega^2 = 0$이므로 $t^2 + t - 1 = 0$이다. 따라서 $(2t + 1)^2 = 5$이고, [[quadratic-field|이차 수체]]의 (1)의 (i)에 의해 $2t + 1$은 $\sqrt{5}$이거나 $-\sqrt{5}$이다. 그러므로 $M = \iota(\mathbb{Q})(t) = \iota(\mathbb{Q})(\sqrt{5})$이다. 디리클레의 가역원 정리의 (7)에 의해 $\varepsilon_5$는 $M$의 기본 가역원이고, (5)의 (iii)에 의해 $E$의 기본 가역원이다.
:::

## 예시와 반례

:::example[p 가 5 일 때 1 + ω 를 돌려 실수로 만들기]
$p = 5$이고 $u = 1 + \omega$라 합시다. $(1 + \omega)(1 + \omega^2 + \omega^4) = 1$이므로 $u$는 가역원입니다. $\overline{u} = 1 + \omega^{-1}$이고 $\omega\,\overline{u} = \omega + 1 = u$이므로 (2)의 $j$는 $1$입니다. $2k \equiv 1 \pmod 5$인 $k$로 $3$을 잡으면
$$
\begin{aligned}
1 + \omega &= \omega^3(\omega^{-3} + \omega^{-2}) \\
&= \omega^3(\omega^2 + \omega^{-2})
\end{aligned}
$$
입니다. 괄호 안은 켤레로 고정되는 가역원입니다. $t = \omega + \omega^{-1}$로 쓰면 $\omega^2 + \omega^{-2} = t^2 - 2 = -1 - t$이고, $t = \frac{-1 + \sqrt{5}}{2}$이므로 그 값은 $-\frac{1 + \sqrt{5}}{2} = -\varepsilon_5$입니다. 그래서 $1 + \omega = -\omega^3\varepsilon_5$입니다. 여기서 $t$의 부호는 $t = 2\cos(2\pi/5) > 0$으로 정했습니다.
:::

:::example[p 가 7 일 때 1 + ω + ω² 은 k 가 1 이다]
$p = 7$이면 $1 + \omega + \omega^2 = \omega(\omega^{-1} + 1 + \omega)$입니다. 왼쪽은 $(1 - \omega^3)(1 - \omega)^{-1}$이므로 정수환의 가역원이고, 괄호 안은 켤레로 고정됩니다. $k = 1$, $j = 2$입니다. 가운데 항을 앞으로 빼내면 남는 것이 좌우로 대칭이 되기 때문입니다.
:::

:::example[p 가 3 일 때 2 + ω 의 세제곱]
$p = 3$이고 $\alpha = 2 + \omega$이면 계수의 합은 $3$입니다. $\omega^2 = -1 - \omega$로 계산하면 $\alpha^2 = 3 + 3\omega$이고 $\alpha^3 = 3(1 + \omega)(2 + \omega) = 3(1 + 2\omega)$입니다. (4)의 (i)대로 $\alpha^3 - 3$은 $3$의 배수입니다. $\alpha$ 자신은 $3$의 배수가 아니고, $\alpha - 3 = -\lambda$는 $\lambda$의 배수일 뿐입니다. 세제곱을 하면서 법이 $\lambda$에서 $3$으로 좋아졌습니다.
:::

:::counterexample[가역원이 아닌 1 − ω 의 부호]
(2)에서 가역원이라는 가정을 빼면 음의 부호가 나올 수 있습니다. $\overline{\lambda} = 1 - \omega^{-1} = -\omega^{-1}\lambda$이므로 $\lambda = -\omega\,\overline{\lambda}$입니다. $\lambda = \omega^j\,\overline{\lambda}$인 정수 $j$는 없습니다. 그런 $j$가 있으면 $\omega^j = -\omega$가 되어 (1)에 어긋납니다. (2)의 증명에서는 $u^{-1}$을 곱하는 곳이 깨집니다. $2\lambda \in \lambda\mathcal{O}_E$는 언제나 참이고 $2$에 대해 아무것도 말해 주지 않습니다.
:::

:::counterexample[p 를 2 로 바꾸면 깨지는 곳]
$p = 2$이면 $\omega = -1$이고 원분체는 $\iota(\mathbb{Q})$입니다. 이때 $\mu(\iota(\mathbb{Q})) = \{1, -1\}$은 원소가 둘이어서 $2p = 4$와 다릅니다. (1)에서 $\omega^j$과 $-\omega^j$이 서로 다르다는 것이 $p = 2$에서는 거짓이기 때문입니다.
:::

## 확인 질문

:::check[u 가 가역원이고 켤레와의 비가 1 이면 u 는 어떤 수일까요?]
$u = \overline{u}$이므로 실수인 가역원입니다. (3)의 (ii)에 의해 $u = \omega^k x$로 쓸 때 $k$는 $p$의 배수뿐이고 $x = u$입니다.
:::

:::check[p 가 11 일 때 E 의 기본 가역원계의 길이는 얼마일까요?]
$11 = 2 \cdot 5 + 1$이므로 $m = 5$이고 길이는 $4$입니다. 켤레로 고정되는 차수 $5$인 부분체에서 가역원 네 개를 찾으면 됩니다.
:::

:::check[p제곱이 아닌 수도 (4)의 (i)의 결론을 만족할까요?]
그렇기도 하고 아니기도 합니다. 정수를 옮긴 $\iota(a)$는 $p$제곱이 아니어도 자기 자신과의 차가 $0$이므로 만족합니다. 그러나 $\omega$는 만족하지 않습니다. $\omega - \iota(a) \in \iota(p)\mathcal{O}_E$라면 $\omega - \iota(a)$를 $1, \omega, \dots, \omega^{p-1}$로 적은 계수 $-a, 1, 0, \dots, 0$이 모두 법 $p$로 합동이어야 하는데, $1$과 $0$은 그렇지 않습니다. 그러므로 (4)의 (i)에 의해 $\omega$는 $\mathcal{O}_E$의 원소의 $p$제곱이 아닙니다.
:::
