---
title: 정칙 소수에 대한 페르마 방정식의 첫째 경우
title_en: The First Case of Fermat's Equation for Regular Primes
aliases: [쿰머의 정리의 첫째 경우, 페르마의 마지막 정리의 첫째 경우, 정칙 소수와 페르마 방정식, first case of Fermat's last theorem, Kummer first case, Fermat equation for regular primes]
kind: theorem
field: number-theory
msc: ["11D41", "11R18"]
level: undergrad
summary: "p 가 정칙 소수이고 xᵖ + yᵖ = zᵖ 인 정수 x, y, z 가 있으면 셋 가운데 적어도 하나는 p 로 나누어떨어진다. 곧 페르마 방정식의 첫째 경우의 해가 없다. p 가 3 이면 법 9 의 합동만으로 같은 결론을 얻는다. 셋 가운데 하나가 p 로 나누어떨어지는 경우는 다루지 않는다."
requires: [roots-of-unity, cyclotomic-field, ring-of-integers-of-a-number-field, units-of-a-number-field, regular-prime, comaximal-ideals, greatest-common-divisor, congruence-modulo-n, complex-field, prime-number, ring-of-integers-of-cyclotomic-field, cyclotomic-polynomial, factorization-into-prime-ideals, bezout-identity, norm-of-an-ideal, fermats-little-theorem, units-of-prime-cyclotomic-fields, euclids-lemma, well-ordering-principle, prime-factorization-exists]
proof: full
sources:
  - ref: best-et-al-flt-regular-primes
    loc: "1절 Introduction, Theorem 1 p.36:1, Theorem 2 와 그 앞뒤의 문단 p.36:2; 2절 Cyclotomic fields 의 첫 문단 p.36:2; 3절 About the proof of case I, Lemma 3 과 정리 caseI p.36:5; 5절 Future work, Theorem 4 p.36:7"
    checked: original
    note: "Theorem 2 (Case I) 가 (4)의 (i)과 같은 내용이다. 출처는 이 경우의 증명을 형식화한 일을 이야기하고 증명은 저장소와 계획서에 맡긴다. 2절은 xᵖ + yᵖ 을 ζ_p 를 쓴 일차식의 곱으로 적는데 (1)의 (i)과 같은 식이다. 3절에서 번호를 붙여 진술한 보조정리는 가역원의 꼴에 관한 Lemma 3 이다. (1)–(4)의 증명은 아래 Wright 의 줄거리를 따라 이 사이트가 썼다. Theorem 1 은 xyz ≠ 0 인 해가 없다는 더 강한 정리이고, 출처는 xyz 가 p 로 나누어떨어지는 나머지 경우를 Case II 라 하며 Kummer's lemma 가 필요하다고 적는다(진술은 Theorem 4). p.36:1 은 지수가 홀수인 소수인 경우로 줄일 수 있다고 적는데, (5)와 같은 생각이다. 이 항목은 그 경우를 다루지 않는다. p.36:5 는 p = 3 인 경우가 이런 도구 없이 된다고 적는다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "1장 Motivation for Algebraic Number Theory: Fermat's Last Theorem pp.5–6"
    checked: original
    note: "출처는 원분체의 정수환이 유일 인수분해 정역이라는 더 강한 가정 아래 첫째 경우의 증명의 줄거리를 적는다. x + yω 가 가역원과 p제곱의 곱이라는 것과 거기서 x ≡ y 를 얻는 것은 쿰머가 보였다고만 적고, x^p + (−z)^p = (−y)^p 에 같은 논법을 써서 x ≡ −z 를 얻어 3x^p ≡ 0 으로 끝낸다. (4)의 (i)의 증명은 이 줄거리를 따르고, 유일 인수분해 정역이라는 가정을 정칙 소수로 바꾸었다. p.5 에는 (4)의 (ii)의 법 9 의 계산이 있다. p.6 은 유일 인수분해 정역이 아닌 경우의 논의를 다른 책에 맡긴다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/FLT/Three.lean:57–81, cube_of_castHom_ne_zero, cube_of_not_dvd, fermatLastTheoremThree_case_1"
    checked: original
    note: "(4)의 (ii)의 형식 증명이다. 3 의 배수가 아닌 정수의 세제곱이 법 9 로 1 이나 8 이라는 것을 잉여류를 모두 계산해 확인한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\omega_p$는 [[roots-of-unity|1 의 n제곱근]], $p$번째 원분체는 [[cyclotomic-field|원분체]], 정수환 $\mathcal{O}_E$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 가역원군 $\mathcal{O}_E^{\times}$는 [[units-of-a-number-field|수체의 정수환의 가역원]]의 것이다. 정칙 소수는 [[regular-prime|정칙 소수]], 쌍마다 서로소인 아이디얼의 열은 [[comaximal-ideals|서로소인 아이디얼]], $\gcd$는 [[greatest-common-divisor|최대공약수]], 합동은 [[congruence-modulo-n|합동]]의 것이다. 정수 $k$를 복소수 자리에 쓰면 $\iota(k)$를 뜻한다([[complex-field|복소수체]]의 (3)).

**설정.** $p$는 홀수인 [[prime-number|소수]]이고 $\omega = \omega_p$, $E = \iota(\mathbb{Q})(\omega)$이다. $x$, $y$, $z$는 정수이다. $x^p + y^p = z^p$이고 $p \nmid x$, $p \nmid y$, $p \nmid z$인 정수의 세쌍 $(x, y, z)$를 지수 $p$의 페르마 방정식의 **첫째 경우**(first case)의 해라 한다.

다음이 성립한다.

1. (인수분해와 서로소)
   - (i) $x^p + y^p$은 $E$에서
     $$
     \begin{aligned}
     &(x + y)(x + \omega y) \\
     &\quad \cdots (x + \omega^{p-1}y)
     \end{aligned}
     $$
     와 같다.
   - (ii) $\gcd(x, y) = 1$이고 $p \nmid x + y$이면, $0 \le i \le p - 1$인 모든 $i$에서 $x + \omega^i y \ne 0$이고, 아이디얼 $(x + \omega^i y)\mathcal{O}_E$($0 \le i \le p - 1$)는 쌍마다 서로소이다.
2. (인수는 가역원과 $p$제곱의 곱) $p$가 정칙 소수이고 $\gcd(x, y) = 1$, $p \nmid z$, $x^p + y^p = z^p$이면, 모든 $i$에서 $x + \omega^i y = u\alpha^p$인 $u \in \mathcal{O}_E^{\times}$와 $\alpha \in \mathcal{O}_E$가 있다.
3. (계수의 비교) $p \nmid x$이고 $p \nmid y$이며 $x + \omega y = u\alpha^p$인 $u \in \mathcal{O}_E^{\times}$와 $\alpha \in \mathcal{O}_E$가 있으면 $x \equiv y \pmod p$이다. 여기서는 $p$가 정칙 소수라고 가정하지 않는다.
4. (첫째 경우)
   - (i) $p$가 정칙 소수이면 지수 $p$의 페르마 방정식의 첫째 경우의 해는 없다. 곧 $x^p + y^p = z^p$이면 $x$, $y$, $z$ 가운데 적어도 하나는 $p$로 나누어떨어진다.
   - (ii) $3 \nmid x$, $3 \nmid y$, $3 \nmid z$이면 $x^3 + y^3 \not\equiv z^3 \pmod 9$이다.
5. ($p$의 배수인 지수) $p$가 정칙 소수이고 $n$이 $p$로 나누어떨어지는 자연수이며 $x^n + y^n = z^n$이면, $x$, $y$, $z$ 가운데 적어도 하나는 $p$로 나누어떨어진다.
6. (작은 소수) $p$가 $3$, $5$, $7$, $11$ 가운데 하나이면 지수 $p$의 페르마 방정식의 첫째 경우의 해는 없다.
:::

:::english
The numbers $\omega_p$, cyclotomic fields, rings of integers, unit groups, regular primes, pairwise coprime ideals, greatest common divisors, and congruences are as in the corresponding entries. An integer $k$ written where a complex number is expected means $\iota(k)$.

**Setting.** Let $p$ be an odd prime, $\omega = \omega_p$, and $E = \iota(\mathbb{Q})(\omega)$. Let $x$, $y$, $z$ be integers. A triple $(x, y, z)$ of integers with $x^p + y^p = z^p$, $p \nmid x$, $p \nmid y$, and $p \nmid z$ is called a solution of the **first case** of the Fermat equation with exponent $p$.

The following hold.

1. (Factorization and coprimality)
   - (i) In $E$ the number $x^p + y^p$ equals
     $$
     \begin{aligned}
     &(x + y)(x + \omega y) \\
     &\quad \cdots (x + \omega^{p-1}y).
     \end{aligned}
     $$
   - (ii) If $\gcd(x, y) = 1$ and $p \nmid x + y$, then $x + \omega^i y \ne 0$ for all $i$ with $0 \le i \le p - 1$, and the ideals $(x + \omega^i y)\mathcal{O}_E$ ($0 \le i \le p - 1$) are pairwise coprime.
2. (Each factor is a unit times a $p$th power) If $p$ is a regular prime, $\gcd(x, y) = 1$, $p \nmid z$, and $x^p + y^p = z^p$, then for every $i$ there are $u \in \mathcal{O}_E^{\times}$ and $\alpha \in \mathcal{O}_E$ with $x + \omega^i y = u\alpha^p$.
3. (Comparison of coefficients) If $p \nmid x$, $p \nmid y$, and $x + \omega y = u\alpha^p$ for some $u \in \mathcal{O}_E^{\times}$ and $\alpha \in \mathcal{O}_E$, then $x \equiv y \pmod p$. Here $p$ is not assumed to be regular.
4. (The first case)
   - (i) If $p$ is a regular prime, the Fermat equation with exponent $p$ has no solution of the first case. That is, if $x^p + y^p = z^p$, then at least one of $x$, $y$, $z$ is divisible by $p$.
   - (ii) If $3 \nmid x$, $3 \nmid y$, and $3 \nmid z$, then $x^3 + y^3 \not\equiv z^3 \pmod 9$.
5. (Exponents divisible by $p$) If $p$ is a regular prime, $n$ is a positive integer divisible by $p$, and $x^n + y^n = z^n$, then at least one of $x$, $y$, $z$ is divisible by $p$.
6. (Small primes) If $p$ is one of $3$, $5$, $7$, $11$, the Fermat equation with exponent $p$ has no solution of the first case.
:::

## 직관

$x^p + y^p = z^p$의 왼쪽은 정수 안에서는 $(x + y)$와 나머지로만 나뉩니다. $1$의 $p$제곱근을 붙이면 일차식 $p$개로 끝까지 나뉩니다. 인수들이 쌍마다 서로소이고 곱이 $p$제곱이면 인수 하나하나가 $p$제곱이라고 말하고 싶습니다. 이 단원의 도구는 그 말을 정확하게 만듭니다.

- 서로소라는 것은 원소가 아니라 아이디얼로 말합니다. 두 인수를 함께 품는 소 아이디얼은 $p$ 위의 하나뿐인 소 아이디얼이어야 하고, $p \nmid z$라는 가정이 그것을 막습니다.
- 아이디얼의 유일 인수분해가 각 인수의 아이디얼을 $p$제곱으로 만들고, 정칙 소수라는 가정이 그 $p$제곱근을 주 아이디얼로 만듭니다.
- 그래도 가역원 하나가 남습니다. 원분체의 가역원은 켤레와 $\omega^j$만큼만 다르다는 것으로 이 가역원을 다룹니다.

마지막 걸음은 뜻밖에 간단합니다. $x + \omega y$가 가역원과 $p$제곱의 곱이면, 그 켤레 $x + \omega^{-1}y$를 $\omega^j$만큼 돌린 것과 법 $p$로 같습니다. 양쪽을 $\omega$의 거듭제곱으로 적고 계수를 비교하면 $j$는 $1$이어야 하고 $x \equiv y$입니다. 방정식에서 $x$, $y$, $-z$는 자리를 바꿀 수 있으므로 $x \equiv y \equiv -z$입니다. 그런데 셋의 합은 $p$의 배수이므로 $3x$가 $p$의 배수입니다. $p$가 $3$보다 크면 모순입니다.

$p = 3$에서는 이 마지막 문장이 아무 말도 하지 않습니다. 대신 세제곱을 법 $9$로 보면 바로 끝나고, 류군도 원분체도 필요 없습니다.

이 정리가 말하지 않는 것도 분명히 해 둡시다. $x$, $y$, $z$ 가운데 하나가 $p$의 배수인 해가 있는지는 답하지 않습니다. $z$가 $p$의 배수이면 $p$ 위의 소 아이디얼이 모든 인수를 함께 품어 첫걸음부터 막히고, $x$나 $y$가 $p$의 배수이면 마지막의 계수 비교가 막힙니다. 출처 Best 외는 그 경우에 가역원에 관한 더 깊은 보조정리가 필요하다고 적습니다. 이 사이트는 그 경우를 증명하지 않습니다.

## 증명

:::idea
$z^p$을 $\mathcal{O}_E$에서 일차식의 곱으로 나눈다. $p \nmid z$이면 인수의 아이디얼이 쌍마다 서로소이고, $p$가 정칙 소수이면 인수마다 가역원과 $p$제곱의 곱이다. 이런 원소는 켤레와 $\omega^j$만큼만 법 $p$로 다르므로, $1, \omega, \dots, \omega^{p-1}$의 계수를 비교해 $x \equiv y$를 얻는다. 방정식을 옮겨 적어 $x \equiv -z$도 얻고 셋을 합친다.
:::

:::hint
소 아이디얼 $P$가 $x + \omega^i y$와 $x + \omega^k y$를 모두 품으면, $P$는 $(\omega^i - \omega^k)x$와 $(\omega^i - \omega^k)y$도 품는다.
:::

:::hint
$x + \omega y - \omega^j(x + \omega^{-1}y)$를 $1, \omega, \dots, \omega^{p-1}$의 정수 계수 일차결합으로 적는다. 이것이 $p$의 배수이려면 $p$개의 계수가 모두 법 $p$로 합동이어야 한다. $j$가 $0$, $1$, $2$일 때를 따로 본다.
:::

:::hint
$x^p + (-z)^p = (-y)^p$도 첫째 경우의 해를 준다.
:::

:::proof
$\lambda = 1 - \omega$로 둔다. [[ring-of-integers-of-cyclotomic-field|소수의 거듭제곱의 원분체의 정수환]]의 번호를 $p^k = p$에 쓰고 "정수환의 (1)"처럼 가리킨다. $\lambda\mathcal{O}_E$는 소 아이디얼이고(정수환의 (1)), 정수 $c$에 대하여 $\iota(c) \in \lambda\mathcal{O}_E$인 것은 정확히 $p \mid c$일 때이다(정수환의 (4)의 (i)).

**(1)** (i) $y = 0$이면 두 쪽이 모두 $x^p$이다. $y \ne 0$이라 하자. [[cyclotomic-polynomial|원분다항식]]의 (4)의 (ii)와 1 의 n제곱근의 (1), (2)에 의해 모든 복소수 $t$에서
$$
\begin{aligned}
&t^p - 1 \\
&\quad = (t - 1)(t - \omega) \cdots (t - \omega^{p-1})
\end{aligned}
$$
이다. $t = -xy^{-1}$로 두고 양변에 $(-y)^p$을 곱한다. 왼쪽은 $x^p - (-y)^p$이고, $p$가 홀수이므로 $x^p + y^p$이다. 오른쪽은 $p$개의 인수마다 $-y$를 곱한 것이고 $(-y)(t - \omega^i) = x + \omega^i y$이다.

(ii) $0 \le i \le p - 1$이고 $\gamma_i = x + \omega^i y$라 하자. 정수환의 (4)의 (i)에 의해 $\gamma_i - \iota(x + y) \in \lambda\mathcal{O}_E$이고 $p \nmid x + y$이므로 $\gamma_i \notin \lambda\mathcal{O}_E$이다. 특히 $\gamma_i \ne 0$이다.

$0 \le i < k \le p - 1$이고 $\gamma_i\mathcal{O}_E$와 $\gamma_k\mathcal{O}_E$가 서로소가 아니라 하자. [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]의 (5)에 의해 두 아이디얼을 모두 포함하는 $\{0\}$이 아닌 소 아이디얼 $P$가 있다. $P$는
$$
\begin{aligned}
\gamma_i - \gamma_k &= (\omega^i - \omega^k)y, \\
\omega^i\gamma_k - \omega^k\gamma_i &= (\omega^i - \omega^k)x
\end{aligned}
$$
를 품는다. [[bezout-identity|베주 항등식]]에 의해 $ax + by = 1$인 정수 $a$, $b$가 있으므로 $\omega^i - \omega^k \in P$이다. 정수환의 (5)의 (iii)에 의해 $\omega^i - \omega^k$은 $\lambda$의 연관원이므로 $\lambda \in P$, 곧 $\lambda\mathcal{O}_E \subseteq P$이다. [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 (6)의 (i)에 의해 $\lambda\mathcal{O}_E$는 극대 아이디얼이므로 $P = \lambda\mathcal{O}_E$이다. 그러면 $\gamma_i \in \lambda\mathcal{O}_E$가 되어 앞 문단에 어긋난다.

**(2)** [[fermats-little-theorem|페르마의 소정리]]의 2에 의해 $x + y \equiv x^p + y^p = z^p \equiv z \pmod p$이다. $p \nmid z$이므로 $p \nmid x + y$이고, (1)의 (ii)에 의해 $\gamma_0, \dots, \gamma_{p-1}$은 $0$이 아니며 그 주 아이디얼은 쌍마다 서로소이다. (1)의 (i)에 의해 이들의 곱은 $\iota(z)^p$이므로, 정칙 소수의 (2)를 $r = p$, $v = 1$, $\gamma = \iota(z)$에 쓴다.

**(3)** $\gamma = x + \omega y = u\alpha^p$라 하자. [[units-of-prime-cyclotomic-fields|p 번째 원분체의 가역원]]의 (4)의 (ii)에 의해 $\gamma - \omega^j\,\overline{\gamma} \in \iota(p)\mathcal{O}_E$인 정수 $j$가 있다. $j$를 $p$로 나눈 나머지로 바꾸어도 $\omega^j$은 그대로이므로 $0 \le j \le p - 1$이라 하자. $\overline{\omega} = \omega^{-1}$이므로
$$
\begin{aligned}
\gamma - \omega^j\,\overline{\gamma} &= x + y\,\omega \\
&\quad - x\,\omega^j - y\,\omega^{j-1}
\end{aligned}
$$
이다. $j = 0$이면 $\omega^{j-1} = \omega^{p-1}$이다. 이 수를 $0$ 이상 $p - 1$ 이하인 지수만 써서 $\sum_{t=0}^{p-1} \iota(c_t)\,\omega^t$으로 적자. 지수가 같은 항은 계수를 더한다. 정수환의 (6)의 (ii)에 의해 $c_0, \dots, c_{p-1}$은 모두 법 $p$로 합동이다. $p \ge 3$임에 주의하고 $j$에 따라 나눈다.

- $j = 0$이면 지수는 $0$, $1$, $0$, $p - 1$이고 $p - 1$은 $0$도 $1$도 아니다. $c_0 = x - x = 0$이고 $c_1 = y$이므로 $p \mid y$이다. 가정에 어긋난다.
- $j = 2$이면 지수는 $0$, $1$, $2$, $1$이다. $c_1 = y - y = 0$이고 $c_0 = x$이므로 $p \mid x$이다. 가정에 어긋난다.
- $j \ge 3$이면 네 지수 $0$, $1$, $j$, $j - 1$은 서로 다르다. $c_0 = x$이고 $c_j = -x$이므로 $p \mid 2x$이고, $p$가 홀수이므로 [[euclids-lemma|유클리드 보조정리]]에 의해 $p \mid x$이다. 가정에 어긋난다.
- $j = 1$이면 지수는 $0$, $1$, $1$, $0$이다. $c_0 = x - y$이고 $c_1 = y - x$이므로 $p \mid 2(x - y)$이고, 같은 까닭으로 $x \equiv y \pmod p$이다.

따라서 $j = 1$이고 $x \equiv y \pmod p$이다.

**(4)** (ii) $3$으로 나누어떨어지지 않는 정수는 정수 $k$로 $3k + 1$이나 $3k - 1$로 써진다.
$$
\begin{aligned}
(3k + 1)^3 &= 9(3k^3 + 3k^2 + k) + 1, \\
(3k - 1)^3 &= 9(3k^3 - 3k^2 + k) - 1
\end{aligned}
$$
이므로 그 세제곱은 법 $9$로 $1$이나 $-1$과 합동이다. 따라서 $x^3 + y^3 - z^3$은 법 $9$로 $1$이나 $-1$인 수 셋의 합과 합동이고, 그런 합은 $3$, $1$, $-1$, $-3$ 가운데 하나이다. 어느 것도 $9$로 나누어떨어지지 않는다.

(i) $p = 3$이면 (ii)에서 따라 나온다. $p \ge 5$라 하고, 첫째 경우의 해가 있다고 하자. $x \ne 0$이므로 $|x|$는 자연수이다. [[well-ordering-principle|정렬 원리]]의 (2)에 의해 $|x|$가 가장 작은 첫째 경우의 해 $(x, y, z)$를 잡는다.

먼저 $\gcd(x, y) = 1$이다. 그렇지 않으면 [[prime-factorization-exists|소인수분해의 존재]]에 의해 $\gcd(x, y)$를 나누는 소수 $q$가 있다. $q \mid x^p + y^p = z^p$이므로 유클리드 보조정리에 의해 $q \mid z$이다. $x = qx'$, $y = qy'$, $z = qz'$으로 쓰면 $x'^p + y'^p = z'^p$이고 $x'$, $y'$, $z'$은 $p$로 나누어떨어지지 않는다. 그러면 $(x', y', z')$도 첫째 경우의 해이고 $|x'| < |x|$이므로 모순이다.

(2)를 $i = 1$에 쓰고 (3)을 쓰면 $x \equiv y \pmod p$이다.

$x$와 $z$의 공약수인 소수 $q$가 있으면 $q \mid z^p - x^p = y^p$이므로 $q \mid y$가 되어 $\gcd(x, y) = 1$에 어긋난다. 따라서 $\gcd(x, -z) = 1$이다. $p$가 홀수이므로
$$
x^p + (-z)^p = (-y)^p
$$
이고 $x$, $-z$, $-y$는 모두 $p$로 나누어떨어지지 않는다. 앞에서와 같이 (2)와 (3)을 $(x, -z, -y)$에 쓰면 $x \equiv -z \pmod p$이다.

페르마의 소정리의 2에 의해
$$
\begin{aligned}
x + y - z &\equiv x^p + y^p - z^p \\
&= 0 \pmod p
\end{aligned}
$$
이다. $y \equiv x$, $-z \equiv x$이므로 $p \mid 3x$이다. $p \ge 5$이면 $p \nmid 3$이므로 유클리드 보조정리에 의해 $p \mid x$이다. 이것은 $p \nmid x$에 어긋난다.

**(5)** $n = pk$인 자연수 $k$를 잡으면 $(x^k)^p + (y^k)^p = (z^k)^p$이다. (4)의 (i)에 의해 $x^k$, $y^k$, $z^k$ 가운데 하나는 $p$로 나누어떨어지고, 유클리드 보조정리에 의해 $x$, $y$, $z$ 가운데 하나가 $p$로 나누어떨어진다.

**(6)** 정칙 소수의 (3)에 의해 네 소수는 모두 정칙 소수이므로 (4)의 (i)을 쓴다.
:::

## 예시와 반례

:::example[p 가 5 일 때 1 과 2 의 5제곱의 합]
$p = 5$, $x = 1$, $y = 2$이면 $1^5 + 2^5 = 33$이고 $x + y = 3$은 $5$로 나누어떨어지지 않습니다. (1)에 의해 $33$은 쌍마다 서로소인 다섯 인수 $1 + 2\omega^i$의 곱입니다. $i = 0$인 인수가 $3$이고 나머지 네 인수의 곱이 $11$입니다. 네 인수는 서로 매장으로 옮겨지므로 $1 + 2\omega$의 노름이 $11$입니다. (3)을 거꾸로 읽으면 $1 \not\equiv 2 \pmod 5$이므로 $1 + 2\omega$는 가역원과 $5$제곱의 곱이 아닙니다.
:::

:::example[p 가 3 이고 가역원과 세제곱의 곱인 경우]
$p = 3$이고 $\omega = \omega_3$이면 $(3 + \omega)^3 = 19 + 18\omega$입니다. 여기에 $-\omega^2$을 곱하면 $1 + 19\omega$입니다. 그래서 $x = 1$, $y = 19$는 (3)의 가정을 만족하고, 실제로 $1 \equiv 19 \pmod 3$입니다.
:::

:::counterexample[y 가 p 로 나누어떨어지는 19 + 18ω]
(3)에서 $p \nmid y$라는 가정을 빼면 결론이 성립하지 않을 수 있습니다. $p = 3$일 때 $19 + 18\omega = (3 + \omega)^3$은 세제곱이지만 $19 \equiv 1$이고 $18 \equiv 0 \pmod 3$입니다. 더 간단히 $x = 1$, $y = 0$이면 $x + \omega y = 1$은 어느 $p$에서나 $p$제곱입니다. 첫째 경우라는 가정은 (2)에서 $p \nmid z$로, (3)에서 $p \nmid x$와 $p \nmid y$로 쓰입니다.
:::

:::counterexample[x + y 가 p 로 나누어떨어지면 인수가 서로소가 아니다]
$p = 5$, $x = 1$, $y = 4$이면 $x + y = 5$입니다. $1 + 4\omega^i$의 계수의 합은 언제나 $5$이므로 다섯 인수가 모두 $(1 - \omega)\mathcal{O}_E$에 속하고, 어느 두 주 아이디얼도 서로소가 아닙니다. $1^5 + 4^5 = 1025$는 $25$로 나누어떨어집니다. $z$가 $p$로 나누어떨어지는 경우에 (1)의 (ii)를 쓸 수 없는 까닭입니다.
:::

## 확인 질문

:::check[p 가 3 일 때 (4)의 (i)의 p ≥ 5 인 증명은 어디서 막힐까요?]
(1), (2), (3)은 $p = 3$에서도 성립하고 $3$은 정칙 소수입니다. $x \equiv y \equiv -z \pmod 3$까지는 갑니다. 그러나 마지막에 얻는 $3 \mid 3x$는 언제나 참이라 모순이 아닙니다. 실제로 $x = y = 1$, $z = 2$는 법 $3$으로 $x + y \equiv z$와 $x \equiv y \equiv -z$를 모두 만족합니다. 그래서 $p = 3$은 법 $9$로 따로 증명했습니다.
:::

:::check[x, y, z 가 모두 0 이 아닌 해가 있다고 하면 (4)의 (i)만으로 모순을 얻을 수 있을까요?]
얻을 수 없습니다. (4)의 (i)이 주는 것은 셋 가운데 하나가 $p$의 배수라는 것뿐입니다. 셋 가운데 하나가 $p$의 배수인 경우에 해가 없다는 것은 이 항목이 다루지 않습니다.
:::

:::check[정칙 소수라는 가정은 증명의 어느 줄에서 쓰일까요?]
(2) 한 곳입니다. $(x + \omega^i y)\mathcal{O}_E = J^p$에서 $J$가 주 아이디얼이라는 것에 씁니다. (1)과 (3)은 모든 홀수인 소수에서 성립합니다.
:::
