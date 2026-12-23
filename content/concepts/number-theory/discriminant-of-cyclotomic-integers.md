---
title: 원분다항식의 도함수와 판별식
title_en: Discriminant of the Powers of a Root of Unity
aliases: [원분다항식의 판별식, discriminant of a cyclotomic polynomial, "disc(1, ω, …, ω^{φ(n)−1})"]
kind: theorem
field: number-theory
msc: ["11R18", "11R29"]
level: undergrad
summary: "n번째 원분체에서 ω_n 의 거듭제곱으로 된 기저의 판별식은 n 의 φ(n)제곱의 약수이다. 그래서 n 을 나누지 않는 소수는 이 체에서 분기하지 않는다. n 이 소수의 거듭제곱이면 판별식의 값을 부호까지 구할 수 있다."
requires: [cyclotomic-field, cyclotomic-polynomial, cyclotomic-polynomial-is-irreducible, factorization-of-x-to-the-n-minus-one, galois-group-of-cyclotomic-field, euler-phi-function, euler-phi-of-prime-power, prime-number, prime-power-divisors, euclids-lemma, splitting-fields-in-complex-numbers, number-field, embeddings-of-a-number-field, norm-and-trace-in-a-number-field, discriminant-of-a-basis, discriminant-of-a-power-basis, discriminant-of-a-number-field, ring-of-integers-of-a-number-field, units-of-a-number-field, signature-of-a-number-field, primes-above-a-rational-prime, ramified-primes-and-discriminant, formal-derivative, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, degree-of-a-polynomial, evaluation-homomorphism, quadratic-field, roots-of-unity, lagrange-theorem]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "3장 Extensions of Complex Number Fields, Lemma 11 p.16; 5장 Trace, Norm, and Discriminant, Proposition 20 과 증명 pp.28–29; 14장 Ramification in Cyclotomic Number Fields, Theorem 88 (i) p.81 과 증명 pp.82–83, Theorem 91 p.84, 그 증명 p.85"
    checked: original
    note: "Proposition 20 은 홀수인 소수 p 에서 판별식이 (−1)^{(p−1)/2} p^{p−2} 이라는 것으로, (4)의 (iii)의 앞 문장이다. 증명은 (x^p − 1)/(x − 1) 을 일차식의 곱으로 쓴 식을 미분하고 x = 1 을 넣어 1 − ω^i 의 곱이 p 임을 쓴다. 이 항목도 같은 셈을 하되 X^n − 1 을 미분하고, 부호는 매장의 유형으로 정한다. Theorem 88 의 (i)은 p 와 다른 소수가 p 번째 원분체에서 분기하지 않는다는 것을 프로베니우스 꼴의 합동으로 보이고, 이 항목은 (3)에서 판별식으로 보인다. 일반 m 에 관한 Theorem 91 의 증명은 Marcus 의 책을 가리킨다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/Cyclotomic/Basic.lean:47–48, finrank; :51–73, discr_prime_pow_ne_two', discr_odd_prime', discr_prime_pow'; :75–81, discr_prime_pow_eq_unit_mul_pow'; :328–337, norm_toInteger_sub_one_eq_one; :661–729, discr, natAbs_discr"
    checked: original
    note: "discr_prime_pow_ne_two' 은 ζ − 1 의 거듭제곱의 열의 판별식으로 (4)의 (ii)와 (iii)이다. 출처의 p^{k+1} 과 지수 p^k((p − 1)(k + 1) − 1) 을 이 항목은 p^k 와 p^{k−1}(kp − k − 1) 로 적는다. ζ 와 ζ − 1 의 두 열은 판별식이 같다. discr 은 일반 n 에서 수체의 판별식의 값을 준다. 이 항목은 일반 n 에서는 나누어떨어짐 (2)만 보인다. norm_toInteger_sub_one_eq_one 은 n 이 2 보다 크고 소수의 거듭제곱이 아니면 ζ − 1 의 노름이 1 이라는 것이고, 'n = 12 에서 1 − ω 의 노름'이 그 한 경우이다."
  - ref: chen-napkin
    loc: "More properties of the discriminant 장, Problem [Discriminant of cyclotomic field] alg-NT/discriminant.tex:18–26; The Frobenius element 장, Example: Frobenius elements of cyclotomic fields 절 alg-NT/frobenius.tex:288"
    checked: original
    note: "홀수인 소수 p 에서 p 번째 원분체의 판별식이 (−1)^{(p−1)/2} p^{p−2} 임을 묻는 문제이다. 힌트는 'Direct linear algebra computation.' 이다. frobenius.tex:288 은 같은 판별식을 부호를 정하지 않고 적는다."
  - ref: stein-algebraic-number-theory
    loc: "8.2.2소절 Examples with Various Signatures, p.96"
    checked: original
    note: "n 이 2 보다 크면 n번째 원분체에 실매장이 없고 s = φ(n)/2 라고 적는다. (1)의 유형이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\omega_n$과 $\mu_n$은 [[roots-of-unity|1 의 n제곱근]], 원분다항식 $\Phi_n$은 [[cyclotomic-polynomial|원분다항식]], $n$번째 원분체 $\iota(\mathbb{Q})(\omega_n)$은 [[cyclotomic-field|원분체]], $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다. $\gcd(a, n) = 1$인 정수 $a$에 대한 자기동형 $\sigma_a$는 [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 것이다. $\iota$, $\iota(\mathbb{Q})$, $h^{\iota}$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다. 원시원과 차수는 [[number-field|수체]], $\operatorname{Emb}$는 [[embeddings-of-a-number-field|수체의 매장]], $\operatorname{Nm}$은 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], $\operatorname{disc}$는 [[discriminant-of-a-basis|수체의 원소의 열의 판별식]], $\iota(\mathbb{Z})[\gamma]$는 [[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (6)의 것이다. 정수환 $\mathcal{O}$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 매장의 유형은 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]], "분기한다"는 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]]의 것이다. 도함수는 [[formal-derivative|형식적 도함수]]의 것이고, 지표는 [[lagrange-theorem|라그랑주 정리]]의 것이다.

$n$은 자연수이고 $\omega = \omega_n$, $E = \iota(\mathbb{Q})(\omega)$라 하자. $E$는 차수가 $\varphi(n)$인 수체이고, $\omega \in \mathcal{O}_E$는 $E$의 원시원이며 그 최소다항식은 $\Phi_n$이다.
$$
D = \operatorname{disc}_E(1, \omega, \dots, \omega^{\varphi(n) - 1})
$$
로 둔다. $D$는 $0$이 아닌 정수이다.

1. (매장과 유형) $E$의 매장은 $1 \le a \le n$, $\gcd(a, n) = 1$인 정수 $a$마다 공역을 $\mathbb{C}$로 둔 $\sigma_a$이고, 이 $\varphi(n)$개가 전부이며 서로 다르다. 모든 $\sigma \in \operatorname{Emb}(E)$에서 $\sigma(E) = E$이다. $n \le 2$이면 $E = \iota(\mathbb{Q})$이고 유형은 $(1, 0)$이다. $n \ge 3$이면 $\varphi(n) = 2s$인 자연수 $s$가 있고 유형은 $(0, s)$이다.
2. (도함수)
   - (i) $X^n - 1 = \Phi_n h^{\iota}$인 $h \in \mathbb{Z}[X]$가 있고
     $$
     \iota(n)\,\omega^{n-1} = \Phi_n'(\omega)\,h^{\iota}(\omega)
     $$
     이다.
   - (ii) $|D| = |\operatorname{Nm}_E(\Phi_n'(\omega))|$이고 $D \mid n^{\varphi(n)}$이다.
   - (iii) $n \le 2$이면 $D = 1$이다. $n \ge 3$이고 $\varphi(n) = 2s$이면 $(-1)^s D > 0$이다.
3. ($n$을 나누지 않는 소수) $q$가 $q \nmid n$인 [[prime-number|소수]]이면 $q \nmid D$이고 $q \nmid [\mathcal{O}_E : \iota(\mathbb{Z})[\omega]]$이며, $q$는 $E$에서 분기하지 않는다. 곧 $E$에서 분기하는 소수는 모두 $n$을 나눈다.
4. (소수의 거듭제곱) $p$가 소수이고 $k$가 자연수이며 $n = p^k$라 하자.
   - (i) $\Phi_n = \sum_{j=0}^{p-1} X^{j p^{k-1}}$이고 $\operatorname{Nm}_E(1 - \omega) = p$이다.
   - (ii) $|D| = p^e$이다. 여기서
     $$
     e = p^{k-1}(kp - k - 1)
     $$
     이다.
   - (iii) $p = 2m + 1$이고 $k = 1$이면 $D = (-1)^m p^{p-2}$이다. 더 일반으로 $p^k \ne 2$이면 $\varphi(p^k) = 2s$인 자연수 $s$에 대하여 $D = (-1)^s p^e$이다. $p^k = 2$이면 $e = 0$이고 $D = 1$이다.
5. (이차 수체) $n = 3$이거나 $n = 6$이면 $E$는 [[quadratic-field|이차 수체]] $\iota(\mathbb{Q})(\sqrt{-3})$이고 $D = -3$이다. $n = 4$이면 $E = \iota(\mathbb{Q})(\sqrt{-1})$이고 $D = -4$이다. 세 경우 모두 $D$는 [[discriminant-of-a-number-field|수체의 판별식]] $\Delta_E$와 같고, $1, \omega$는 $E$의 정수 기저이다.
:::

:::english
Here $\omega_n$, $\Phi_n$, the automorphisms $\sigma_a$, $\operatorname{Emb}$, $\operatorname{Nm}$, $\operatorname{disc}$, $\iota(\mathbb{Z})[\gamma]$, the ring of integers, the signature and ramification are as in the corresponding entries, and the prime denotes the formal derivative.

Let $n$ be a natural number, $\omega = \omega_n$ and $E = \iota(\mathbb{Q})(\omega)$. Then $E$ is a number field of degree $\varphi(n)$, and $\omega \in \mathcal{O}_E$ is a primitive element with minimal polynomial $\Phi_n$. Put
$$
D = \operatorname{disc}_E(1, \omega, \dots, \omega^{\varphi(n) - 1}) ,
$$
a nonzero integer.

1. (Embeddings and signature) The embeddings of $E$ are the $\varphi(n)$ distinct maps $\sigma_a$ with $1 \le a \le n$ and $\gcd(a, n) = 1$, regarded as maps to $\mathbb{C}$. Every $\sigma \in \operatorname{Emb}(E)$ satisfies $\sigma(E) = E$. If $n \le 2$, then $E = \iota(\mathbb{Q})$ and the signature is $(1, 0)$. If $n \ge 3$, then $\varphi(n) = 2s$ for a natural number $s$ and the signature is $(0, s)$.
2. (Derivative)
   - (i) There is $h \in \mathbb{Z}[X]$ with $X^n - 1 = \Phi_n h^{\iota}$, and
     $$
     \iota(n)\,\omega^{n-1} = \Phi_n'(\omega)\,h^{\iota}(\omega) .
     $$
   - (ii) $|D| = |\operatorname{Nm}_E(\Phi_n'(\omega))|$ and $D \mid n^{\varphi(n)}$.
   - (iii) If $n \le 2$, then $D = 1$. If $n \ge 3$ and $\varphi(n) = 2s$, then $(-1)^s D > 0$.
3. (Primes not dividing $n$) If $q$ is a prime with $q \nmid n$, then $q \nmid D$, $q \nmid [\mathcal{O}_E : \iota(\mathbb{Z})[\omega]]$, and $q$ does not ramify in $E$. Thus every prime that ramifies in $E$ divides $n$.
4. (Prime powers) Let $n = p^k$ with $p$ prime and $k$ a natural number.
   - (i) $\Phi_n = \sum_{j=0}^{p-1} X^{j p^{k-1}}$ and $\operatorname{Nm}_E(1 - \omega) = p$.
   - (ii) $|D| = p^e$, where
     $$
     e = p^{k-1}(kp - k - 1) .
     $$
   - (iii) If $p = 2m + 1$ and $k = 1$, then $D = (-1)^m p^{p-2}$. More generally, if $p^k \ne 2$, then $D = (-1)^s p^e$ for the natural number $s$ with $\varphi(p^k) = 2s$. If $p^k = 2$, then $e = 0$ and $D = 1$.
5. (Quadratic fields) If $n = 3$ or $n = 6$, then $E$ is the quadratic field $\iota(\mathbb{Q})(\sqrt{-3})$ and $D = -3$. If $n = 4$, then $E = \iota(\mathbb{Q})(\sqrt{-1})$ and $D = -4$. In all three cases $D$ equals the discriminant $\Delta_E$ of the number field, and $1, \omega$ is an integral basis of $E$.
:::

## 직관

거듭제곱 기저의 판별식은 최소다항식의 도함수로 셈할 수 있습니다. 원분다항식 $\Phi_n$은 $n$마다 모양이 제각각이지만, $\Phi_n$을 인수로 갖는 $X^n - 1$은 도함수가 $nX^{n-1}$ 하나뿐입니다. $\omega$가 가역원이므로 $n\omega^{n-1}$의 노름은 $n^{\varphi(n)}$과 부호만 다를 수 있습니다. $\Phi_n'(\omega)$는 이 수를 나누므로, 판별식을 나누는 소수는 $n$을 나눌 수밖에 없습니다.

이것만으로 원분체에서 어떤 소수가 분기할 수 있는지가 좁혀집니다. 후보는 $n$의 소인수뿐입니다. 이 결론을 얻는 데에는 정수환의 기저를 구할 필요가 없었습니다.

$n$이 소수 $p$의 거듭제곱이면 $X^n - 1$을 $\Phi_n$으로 나눈 몫이 $X^{n/p} - 1$로 간단합니다. $\omega$를 넣으면 $1$의 원시 $p$제곱근에서 $1$을 뺀 수가 되고, 그 노름은 $\Phi_p(1) = p$에서 나옵니다. 그래서 판별식의 절댓값을 정확히 구할 수 있습니다. 부호는 따로 셈하지 않아도 됩니다. $n \ge 3$이면 실매장이 없으므로 차수의 절반이 짝수인지만 보면 됩니다.

## 증명

:::idea
$X^n - 1 = \Phi_n h^{\iota}$의 양변을 미분하고 $\omega$를 넣으면 $\Phi_n(\omega) = 0$이라 항이 하나만 남는다. 그 노름이 (2)이다. $n = p^k$이면 $h = X^{p^{k-1}} - 1$이므로 $h^{\iota}(\omega)$의 노름까지 셈한다.
:::

:::hint
$\Phi_p(1) = p$이고 $\Phi_p(1)$은 $1 - \zeta$($\zeta$는 $1$의 원시 $p$제곱근)를 모두 곱한 것이다.
:::

:::hint
$\omega^{p^{k-1}} = \omega_p$이다. $\iota(\mathbb{Q})(\omega_p)$에서의 노름을 $E$에서의 노름으로 옮긴다.
:::

:::proof
$E$의 차수가 $\varphi(n)$인 것은 원분체의 (2)이고, 최소다항식은 [[cyclotomic-polynomial-is-irreducible|원분다항식의 기약성]]의 (1)이다. $\omega^n = 1$이므로 [[units-of-a-number-field|수체의 정수환의 가역원]]의 (2)의 (i)에 의해 $\omega \in \mathcal{O}_E^{\times}$이고, 그 항목의 (1)에 의해 $|\operatorname{Nm}_E(\omega)| = 1$이다. $1, \omega, \dots, \omega^{\varphi(n)-1}$은 $E$의 기저이고 모두 $\mathcal{O}_E$에 속하므로 수체의 원소의 열의 판별식의 (3), (4)에 의해 $D$는 $0$이 아닌 정수이다.

**(1)** 원분체의 갈루아 군의 (2)의 (iii)에 의해 여기 적은 $\sigma_a$는 $E$의 서로 다른 자기동형 $\varphi(n)$개이고, 수체의 매장의 (6)의 (iii)에 의해 공역을 $\mathbb{C}$로 두면 매장이다. $|\operatorname{Emb}(E)| = \varphi(n)$이므로 이것이 전부이고, $\sigma_a(E) = E$이다. $n \le 2$이면 원분체의 (3)의 (ii)에 의해 $E = \iota(\mathbb{Q})$이고, 유형은 매장의 유형과 판별식의 부호의 (5)에 의해 $(1, 0)$이다. $n \ge 3$이면 원분체의 (3)의 (iii)에 의해 $\omega$는 실수인 복소수가 아니므로 $i_E$는 실매장이 아니다. 모든 매장의 상이 $E$이므로 매장의 유형과 판별식의 부호의 (6)의 (ii)에 의해 실매장이 없고, 따라서 그 항목의 (1)의 (i)에 의해 $\varphi(n) = 2s$, 유형은 $(0, s)$이다.

**(2)** $g$가 $\Phi_n$에 대응하는 정수 계수 다항식이면 원분다항식의 기약성의 (2)에 의해 $\mathbb{Z}[X]$에서 $X^n - 1 = gh$인 $h$가 있고, 계수를 $\iota$로 옮기면 $X^n - 1 = \Phi_n h^{\iota}$이다. 형식적 도함수의 (2), (3)에 의해
$$
\begin{aligned}
&\iota(n)\,X^{n-1} \\
&\quad = \Phi_n'\,h^{\iota} + \Phi_n\,(h^{\iota})'
\end{aligned}
$$
이고, $\Phi_n(\omega) = 0$이므로 $\omega$를 넣으면 (i)이다. 거듭제곱 기저의 판별식의 (3)에 의해 $|D| = |\operatorname{Nm}_E(\Phi_n'(\omega))|$이다. $\Phi_n'(\omega) = (g')^{\iota}(\omega)$와 $h^{\iota}(\omega)$는 $\mathcal{O}_E$의 원소이므로 노름이 정수이다. (i)의 양변의 노름을 구하면
$$
\begin{aligned}
&n^{\varphi(n)} \operatorname{Nm}_E(\omega)^{n-1} \\
&\quad = \operatorname{Nm}_E(\Phi_n'(\omega)) \\
&\qquad \cdot \operatorname{Nm}_E(h^{\iota}(\omega))
\end{aligned}
$$
이고, 왼쪽의 절댓값은 $n^{\varphi(n)}$이다. 따라서 $D \mid n^{\varphi(n)}$이다. (iii)에서 $n \le 2$이면 $\varphi(n) = 1$이므로 $D = \operatorname{disc}_E(1) = 1$이고, $n \ge 3$이면 (1)과 매장의 유형과 판별식의 부호의 (3)을 쓴다.

**(3)** $q \mid D$이면 (2)에 의해 $q \mid n^{\varphi(n)}$이고, [[euclids-lemma|유클리드 보조정리]]를 되풀이해 쓰면 $q \mid n$이다. 따라서 $q \nmid n$이면 $q \nmid D$이다. 나머지는 [[ramified-primes-and-discriminant|분기하는 소수와 판별식]]의 (5)의 (ii)를 $\alpha = \omega$에 쓴 것이다.

**(4)** (i) [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $p^k$의 양의 약수는 $p^{k-1}$의 양의 약수와 $p^k$이다. [[factorization-of-x-to-the-n-minus-one|Xⁿ − 1 의 기약 분해]]의 (1)을 $p^k$와 $p^{k-1}$에 쓰면
$$
X^{p^k} - 1 = \bigl(X^{p^{k-1}} - 1\bigr)\,\Phi_{p^k}
$$
이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)에서 $x = X^{p^{k-1}}$, $q = p$로 두면 왼쪽은 $\bigl(X^{p^{k-1}} - 1\bigr)\sum_{j=0}^{p-1} X^{j p^{k-1}}$이기도 하다. [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $\iota(\mathbb{Q})[X]$는 정역이므로 $X^{p^{k-1}} - 1$을 지우면 첫째 등식이다. $1$을 넣으면 $\Phi_n(1) = p$이다. 한편 수체의 노름과 대각합의 (5)의 (i)에 의해 $\Phi_n$은 $\sigma \in \operatorname{Emb}(E)$에 걸친 $X - \sigma(\omega)$의 곱이다. 따라서 $\Phi_n(1)$은 $1 - \sigma(\omega) = \sigma(1 - \omega)$를 모두 곱한 것이고, 이것은 $\iota(\operatorname{Nm}_E(1 - \omega))$이다.

(ii) 위의 등식에 의해 (2)의 $h$는 $X^{p^{k-1}} - 1$이다. 원분체의 (4)의 (i)에 의해 $\omega^{p^{k-1}} = \omega_p$이므로 $h^{\iota}(\omega) = \omega_p - 1$이다. $M = \iota(\mathbb{Q})(\omega_p)$라 하자. $M \subseteq E$이고, [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)과 수체의 (5)의 (i)에 의해
$$
[E : M] = \frac{p^{k-1}(p - 1)}{p - 1} = p^{k-1}
$$
이다. (i)을 $k = 1$에 쓰면 $|\operatorname{Nm}_M(\omega_p - 1)| = p$이고, 수체의 노름과 대각합의 (4)의 (i)에 의해 $|\operatorname{Nm}_E(\omega_p - 1)| = p^{p^{k-1}}$이다. (2)의 노름의 등식에서
$$
|D| \cdot p^{p^{k-1}} = (p^k)^{\varphi(p^k)}
$$
이다. 오른쪽의 지수는 $k p^{k-1}(p - 1)$이고, $p^{k-1}$을 빼면 $p^{k-1}(kp - k - 1) = e$이다.

(iii) $p^k \ne 2$이면 $p^k \ge 3$이므로 (2)의 (iii)과 (ii)를 합친다. $p = 2m + 1$이고 $k = 1$이면 $\varphi(p) = 2m$이므로 $s = m$이고 $e = p - 2$이다. $p^k = 2$이면 $e = 1 \cdot (2 - 1 - 1) = 0$이고, $D = 1$은 (2)의 (iii)이다.

**(5)** $n = 3$이면 (4)의 (i)에 의해 $\omega^2 + \omega + 1 = 0$이므로 $(2\omega + 1)^2 = -3$이고, 이차 수체의 (1)의 (i)에 의해 $2\omega + 1$은 $\sqrt{-3}$이거나 $-\sqrt{-3}$이다. $\omega$와 $\sqrt{-3}$이 서로의 유리수 계수의 일차식이므로 $E = \iota(\mathbb{Q})(\sqrt{-3})$이다. $n = 6$이면 원분체의 (4)의 (ii)에 의해 $E$는 $n = 3$일 때와 같은 체이다. $n = 4$이면 $\omega^2 = -1$이므로 $\omega$는 $\sqrt{-1}$이거나 $-\sqrt{-1}$이고 $E = \iota(\mathbb{Q})(\sqrt{-1})$이다. $\Phi_3 = X^2 + X + 1$, $\Phi_6 = X^2 - X + 1$, $\Phi_4 = X^2 + 1$이므로 거듭제곱 기저의 판별식의 (5)의 (ii)에 의해 $D$는 차례로 $1 - 4 = -3$, $1 - 4 = -3$, $0 - 4 = -4$이다. $-3 \equiv 1$, $-1 \equiv 3 \pmod 4$이므로 수체의 판별식의 (6)에 의해 $\Delta_E$는 $n = 3$, $6$에서 $-3$, $n = 4$에서 $-4$이다. 마지막 문장은 그 항목의 (1)의 (ii)이다.
:::

## 예시와 반례

:::example[n = 7 과 n = 9]
$n = 7$이면 $m = 3$이므로 $D = (-1)^3 \cdot 7^5 = -16807$입니다. $n = 9$이면 $p = 3$, $k = 2$이고 $e = 3 \cdot (6 - 2 - 1) = 9$, $\varphi(9) = 6$이므로 $D = (-1)^3 \cdot 3^9 = -19683$입니다. 두 체는 모두 차수가 $6$이지만 분기할 수 있는 소수는 하나씩이고, 서로 다릅니다.
:::

:::example[n = 12]
$12$는 소수의 거듭제곱이 아니므로 (4)를 쓸 수 없지만 도함수로 셈할 수 있습니다. $\Phi_{12} = X^4 - X^2 + 1$이고 $\Phi_{12}'(\omega) = 2\omega(2\omega^2 - 1)$입니다. $\omega^2 = \omega_6$은 $X^2 - X + 1$의 근이므로 $(2\omega^2 - 1)^2 = -3$입니다. $\operatorname{Nm}_E(-3) = 3^4$이므로 $|\operatorname{Nm}_E(2\omega^2 - 1)| = 9$이고, $|D| = 2^4 \cdot 1 \cdot 9 = 144$입니다. $\varphi(12) = 4$이므로 부호는 $(-1)^2 = 1$이고 $D = 144$입니다. (2)대로 $12^4 = 144^2$의 약수입니다.
:::

:::counterexample[6 을 나누지만 분기하지 않는 소수 2]
(3)의 역은 성립하지 않습니다. $n = 6$이면 $D = -3$이므로 $2 \mid 6$이지만 $2 \nmid D$입니다. $E$는 $n = 3$일 때의 체와 같은 체이고 $\Delta_E = -3$이므로 $2$는 $E$에서 분기하지 않습니다.
:::

:::counterexample[n = 12 에서 1 − ω 의 노름]
(4)의 (i)에서 $n$이 소수의 거듭제곱이라는 가정을 빼면 노름이 소수가 아닐 수 있습니다. $n = 12$이면 $\Phi_{12}(1) = 1 - 1 + 1 = 1$이므로 $\operatorname{Nm}_E(1 - \omega_{12}) = 1$입니다. 그러면 $1 - \omega_{12}$는 $\mathcal{O}_E$의 가역원입니다.
:::

## 확인 질문

:::check[n = 5 와 n = 10 의 D 는 얼마일까요?]
$n = 5$이면 $m = 2$이고 $D = 5^3 = 125$입니다. $\omega_{10}$은 $-1$에 $1$의 원시 $5$제곱근을 곱한 수입니다. 그래서 $\Phi_{10}$의 근은 $\Phi_5$의 근의 부호를 바꾼 것이고, 근의 차의 제곱은 그대로입니다. $n = 10$에서도 $D = 125$입니다. $2$는 $10$을 나누지만 $125$를 나누지 않습니다.
:::

:::check[n 이 3 이상일 때 E 의 0 이 아닌 원소의 노름이 음수일 수 있을까요?]
없습니다. (1)에 의해 실매장이 없으므로 매장이 켤레끼리 짝을 짓고, 짝마다 곱이 양수입니다. $n \le 2$이면 $E = \iota(\mathbb{Q})$이고 $\operatorname{Nm}_E(-1) = -1$입니다.
:::

:::check[D 가 Δ_E 와 같다는 것이 (2)에서 바로 나올까요?]
나오지 않습니다. 일반적으로 $D$는 $\Delta_E$에 지표의 제곱을 곱한 수입니다. (3)은 그 지표를 $n$의 소인수가 아닌 소수가 나누지 않는다는 것까지만 알려 줍니다. $n$의 소인수는 따로 따져야 합니다. (5)의 세 경우에는 이차 수체의 판별식을 이미 알고 있어서 두 수를 견줄 수 있었습니다.
:::
