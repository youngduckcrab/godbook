---
title: 원분체에서 소수의 분해
title_en: Splitting of Primes in Cyclotomic Fields
aliases: [원분체의 소수 분해, 원분체의 프로베니우스 원소, prime decomposition in cyclotomic fields, cyclotomic Frobenius element]
kind: theorem
field: number-theory
msc: ["11R18", "11S15"]
level: undergrad
summary: "소수 q 가 n 을 나누지 않으면 n번째 원분체에서 q 의 프로베니우스 원소는 1 의 n제곱근을 q제곱하는 자기동형이다. 그래서 q 의 잔류 차수는 법 n 에서 q 의 위수이고, q 가 완전히 갈라지는 것은 정확히 q 를 n 으로 나눈 나머지가 1 일 때이다. q 가 n 을 나눌 때의 분기 지수와 잔류 차수도 구한다."
requires: [cyclotomic-field, galois-group-of-cyclotomic-field, cyclotomic-polynomial, cyclotomic-polynomial-is-irreducible, roots-of-unity, discriminant-of-cyclotomic-integers, ring-of-integers-of-cyclotomic-field, ring-of-integers-of-a-number-field, units-of-a-number-field, number-field, galois-number-field, galois-group-permutes-primes, frobenius-element, frobenius-in-subfields, primes-above-a-rational-prime, dedekind-factorization-theorem, factorization-into-prime-ideals, splitting-fields-in-complex-numbers, automorphism-group-of-extension, group-of-units-modulo-n, group-isomorphism, normal-subgroup, order-modulo-n, primitive-root-modulo-n, euler-phi-function, euler-phi-of-prime-power, euler-phi-is-multiplicative, prime-number, quadratic-residue, evaluation-homomorphism, irreducible-polynomial, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, subfields-of-cyclotomic-field-of-prime-order]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "14장 Ramification in Cyclotomic Number Fields, Theorem 88 (i) p.81, Corollary 89 p.82, 증명과 Lemma 90 pp.82–83; Theorem 91 p.84, 그 증명과 Corollary 92 p.85"
    checked: original
    note: "Theorem 88 의 (i)과 Corollary 89 는 n 이 홀수인 소수일 때의 (3)과 (4)이다. 그 증명은 프로베니우스 원소를 쓰지 않고, 정수환의 모든 원소가 qᶠ제곱과 법 q 로 합동이라는 Lemma 90 과 1 의 거듭제곱근이 잔류체에서 서로 다르다는 것으로 잔류 차수를 두 방향에서 어림한다. 뒤의 사실을 1 − ω^j 의 곱이 p 라는 등식에서 얻는 대목은 (1)의 증명과 같은 논법이다. Theorem 91 은 q 가 n 을 나누는 경우까지 e, f, g 를 모두 적고 증명은 Marcus 의 책을 가리킨다. (3)과 (7)을 합친 것이 이 정리이다. Corollary 92 는 그 따름이고, 첫 줄은 q 가 m 을 나누면 분기한다고 적는데 q = 2 이고 m 이 홀수의 두 배이면 Theorem 91 의 e 는 1 이다."
  - ref: chen-napkin
    loc: "The Frobenius element 장, Example: Frobenius elements of cyclotomic fields 절, Lemma [Cyclotomic Frobenius elements] alg-NT/frobenius.tex:303–324, 이어지는 물음 326–329; 같은 장의 문제 절, 디리클레 정리의 풀이 798–808; Bonus: A Bit on Artin Reciprocity 장 alg-NT/artin.tex:321–335, 743–789"
    checked: original
    note: "소수 번째 원분체에서 (2)와 (4)의 첫 문장이다. 증명은 생성원에서 확인하고 유일성을 쓴다는 두 줄이고, 원본 파일의 주석(313–323행)에 1 의 거듭제곱근이 법 𝔭 로 서로 다르다는 것을 도함수로 보이는 논법이 있다. 804–807행과 artin.tex:321–335 는 아무 m 에서 같은 것을 말한다. artin.tex:743–789 는 15번째와 5번째 원분체의 부분체에 법 15 와 법 5 의 부분군을 맞대어 그린 그림이고, (6)의 S 에 해당한다. 이 항목은 1 − ζ 의 곱이 n 이라는 등식을 쓴다."
  - ref: stein-algebraic-number-theory
    loc: "20장 Exercises, 연습문제 23, p.204; 9.4절 끝의 문단 pp.107–108"
    checked: original
    note: "연습문제 23 은 13번째 원분체에서 작은 소수를 분해해 보고 소 아이디얼의 개수와 법 13 에서의 위수 사이의 관계, 최소다항식의 법 p 인수분해의 차수와 위수 사이의 관계를 짐작하라는 문제이다. (3)과 (5)가 그 답이다. 9.4절의 문단은 원분체의 부분체가 (ℤ/nℤ)* 의 부분군 H 로 정해지고 p 에 H 를 법으로 한 류를 대응시키는 사상이 있다고 적는다. (6)이 이것을 잔류 차수로 읽은 것이다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/Cyclotomic/Ideal.lean:308–318, inertiaDeg_eq_of_not_dvd; :320–330, ramificationIdx_eq_of_not_dvd; :351–400, inertiaDegIn_ramificationIdxIn_aux; :402–416, inertiaDegIn_eq, ramificationIdxIn_eq"
    checked: original
    note: "앞의 둘은 (3)이고, 정수환이 거듭제곱 기저를 갖는다는 것과 원분다항식의 법 p 인수분해로 증명한다. 뒤의 셋은 (7)이다. 부분체인 pᵏ번째 원분체와 m번째 원분체의 분기 지수, 잔류 차수, 소 아이디얼의 개수를 곱해 전체 차수와 견주는 길이 (7)의 증명과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\omega_n$과 $\mu_n$은 [[roots-of-unity|1 의 n제곱근]], $n$번째 원분체는 [[cyclotomic-field|원분체]], $\sigma_a$와 동형사상 $\theta_n$은 [[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]의 것이다. $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]], $\operatorname{Aut}(E/M)$은 [[automorphism-group-of-extension|확대의 자기동형군]]의 것이다. $\varphi$는 [[euler-phi-function|오일러 피 함수]], $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]], $\operatorname{ord}_n$은 [[order-modulo-n|법 n에서의 위수]], 원시근은 [[primitive-root-modulo-n|법 n의 원시근]]의 것이다. 정수환은 [[ring-of-integers-of-a-number-field|수체의 정수환]], $e_Q$, $f_Q$, 아래의 소수, "분기한다", "완전히 갈라진다"는 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]], $q$ 위의 소 아이디얼은 [[galois-group-permutes-primes|갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다]], $\operatorname{Frob}_q$는 [[frobenius-element|프로베니우스 원소]]의 것이다.

$n$은 자연수이고 $\omega = \omega_n$, $E = \iota(\mathbb{Q})(\omega)$이다. $E$는 [[galois-number-field|갈루아 수체]]이고, 그 갈루아 군 $G$는 위수가 $\varphi(n)$인 아벨군이다. $q$는 [[prime-number|소수]]이다.

(1)부터 (6)까지는 $q \nmid n$이라 하자. $Q$는 $q$ 위의 $\mathcal{O}_E$의 소 아이디얼이다.

1. ($1$의 $n$제곱근은 법 $Q$로 서로 다르다) $z, w \in \mu_n$이고 $z \ne w$이면 $z - w \notin Q$이다.
2. (프로베니우스 원소) $q$는 $E$에서 분기하지 않고 $\operatorname{Frob}_q = \sigma_q$이다. 곧 모든 $z \in \mu_n$에서 $\operatorname{Frob}_q(z) = z^q$이다.
3. (분해의 꼴) $f = \operatorname{ord}_n(q)$라 하자. $\varphi(n) = fg$인 자연수 $g$가 있고, $\iota(q)\mathcal{O}_E$는 서로 다른 $g$개의 소 아이디얼의 곱이며 그 각각의 노름은 $q^f$이다.
4. (양 끝) $q$가 $E$에서 완전히 갈라지는 것은 정확히 $q \equiv 1 \pmod n$일 때이다. $\iota(q)\mathcal{O}_E$가 소 아이디얼인 것은 정확히 $q$가 법 $n$의 원시근일 때이다.
5. (원분다항식의 법 $q$ 인수분해) $u \in \mathbb{Z}[X]$가 $\Phi_n$에 대응하는 정수 계수 다항식([[cyclotomic-polynomial-is-irreducible|원분다항식의 기약성]]의 (2))이고 $u^{\rho} \in \mathbb{Z}_q[X]$가 $u$를 법 $q$로 줄인 다항식([[evaluation-homomorphism|대입 준동형]]의 (10))이라 하자. $f$와 $g$가 (3)의 것이면 $u^{\rho}$는 차수가 $f$인 서로 다른 $g$개의 모닉 [[irreducible-polynomial|기약 다항식]]의 곱이다. 특히 $u^{\rho}$가 $\mathbb{Z}_q[X]$에서 기약인 것은 정확히 $q$가 법 $n$의 원시근일 때이고, $u^{\rho}$가 $\mathbb{Z}_q$에서 근을 갖는 것은 정확히 $q \equiv 1 \pmod n$일 때이다.
6. (부분체) $M$이 $E$의 부분체이고 $S = \theta_n(\operatorname{Aut}(E/M))$이라 하자. $M$은 갈루아 수체이고 $q$는 $M$에서 분기하지 않는다. $q$ 위의 $\mathcal{O}_M$의 소 아이디얼의 잔류 차수는 모두 $[q]^j \in S$인 자연수 $j$ 가운데 가장 작은 것이다. 특히 $q$가 $M$에서 완전히 갈라지는 것은 정확히 $[q] \in S$일 때이다.

이제 $q$가 $n$을 나누는 경우를 보자.

7. ($n$을 나누는 소수) $k$와 $l$이 자연수이고 $n = q^k l$, $q \nmid l$이라 하자. $e = \varphi(q^k)$, $f = \operatorname{ord}_l(q)$라 하면 $\varphi(l) = fg$인 자연수 $g$가 있고, $q$ 위의 서로 다른 소 아이디얼 $Q_1, \dots, Q_g$로
   $$
   \iota(q)\mathcal{O}_E = (Q_1 \cdots Q_g)^e
   $$
   이며 모든 $i$에서 $Q_i$의 노름은 $q^f$이다. 이때 $q$가 $E$에서 분기하지 않는 것은 정확히 $q^k = 2$일 때이다.
:::

:::english
Here $\omega_n$, $\mu_n$, the $n$th cyclotomic field, $\sigma_a$, the isomorphism $\theta_n$, $\iota(\mathbb{Q})$, $\operatorname{Aut}(E/M)$, $\varphi$, $U(n)$, $\operatorname{ord}_n$, primitive roots, the ring of integers, $e_Q$, $f_Q$, the prime below a prime ideal, ramification, complete splitting, prime ideals above $q$ and $\operatorname{Frob}_q$ are as in the corresponding entries.

Let $n$ be a natural number, $\omega = \omega_n$, $E = \iota(\mathbb{Q})(\omega)$, and let $G$ be the Galois group of $E$. The group $G$ is abelian of order $\varphi(n)$. Let $q$ be a prime number.

In (1) to (6) assume $q \nmid n$, and let $Q$ be a prime ideal of $\mathcal{O}_E$ above $q$.

1. (The $n$th roots of unity are distinct modulo $Q$) If $z, w \in \mu_n$ and $z \ne w$, then $z - w \notin Q$.
2. (Frobenius element) The prime $q$ does not ramify in $E$, and $\operatorname{Frob}_q = \sigma_q$. That is, $\operatorname{Frob}_q(z) = z^q$ for all $z \in \mu_n$.
3. (Shape of the factorization) Let $f = \operatorname{ord}_n(q)$. There is a natural number $g$ with $\varphi(n) = fg$, and $\iota(q)\mathcal{O}_E$ is a product of $g$ distinct prime ideals, each of norm $q^f$.
4. (The two extremes) The prime $q$ splits completely in $E$ if and only if $q \equiv 1 \pmod n$. The ideal $\iota(q)\mathcal{O}_E$ is prime if and only if $q$ is a primitive root modulo $n$.
5. (Factorization of the cyclotomic polynomial modulo $q$) Let $u \in \mathbb{Z}[X]$ be the polynomial with integer coefficients corresponding to $\Phi_n$, and let $u^{\rho} \in \mathbb{Z}_q[X]$ be its reduction modulo $q$. With $f$ and $g$ as in (3), $u^{\rho}$ is a product of $g$ distinct monic irreducible polynomials of degree $f$. In particular, $u^{\rho}$ is irreducible in $\mathbb{Z}_q[X]$ if and only if $q$ is a primitive root modulo $n$, and $u^{\rho}$ has a root in $\mathbb{Z}_q$ if and only if $q \equiv 1 \pmod n$.
6. (Subfields) Let $M$ be a subfield of $E$ and $S = \theta_n(\operatorname{Aut}(E/M))$. Then $M$ is a Galois number field and $q$ does not ramify in $M$. The residue degree of every prime ideal of $\mathcal{O}_M$ above $q$ is the least natural number $j$ with $[q]^j \in S$. In particular, $q$ splits completely in $M$ if and only if $[q] \in S$.

Now consider the case where $q$ divides $n$.

7. (Primes dividing $n$) Let $k$ and $l$ be natural numbers with $n = q^k l$ and $q \nmid l$. Put $e = \varphi(q^k)$ and $f = \operatorname{ord}_l(q)$. There is a natural number $g$ with $\varphi(l) = fg$, and there are distinct prime ideals $Q_1, \dots, Q_g$ above $q$ with
   $$
   \iota(q)\mathcal{O}_E = (Q_1 \cdots Q_g)^e ,
   $$
   where every $Q_i$ has norm $q^f$. In this case $q$ does not ramify in $E$ if and only if $q^k = 2$.
:::

## 직관

프로베니우스 원소는 $Q$를 법으로 $q$제곱과 똑같이 움직이는 자기동형입니다. 보통은 이것이 무엇인지 찾아야 하지만, 원분체에는 처음부터 $q$제곱이 하나 있습니다. $\sigma_q$는 $1$의 $n$제곱근을 정말로 $q$제곱합니다. 합동이 아니라 등식입니다. 그래서 $\sigma_q$가 답일 수밖에 없고, 확인할 것은 $Q$를 법으로 보아도 $1$의 $n$제곱근들이 서로 뭉개지지 않는다는 것뿐입니다.

그러고 나면 분해의 꼴은 시계 산술이 됩니다. $\sigma_q$를 $j$번 되풀이하면 $1$의 $n$제곱근을 $q^j$제곱하므로, 제자리로 돌아오는 첫 $j$는 $q^j \equiv 1 \pmod n$인 첫 $j$입니다. 이것이 잔류 차수입니다. 최소다항식을 법 $q$로 인수분해하지 않고도, $q$를 $n$으로 나눈 나머지만 알면 $q$가 몇 개의 소 아이디얼로 분해되는지 알 수 있습니다. 나머지가 같은 두 소수는 분해의 꼴이 같습니다.

(5)는 이것을 거꾸로 읽은 것입니다. 원분다항식을 법 $q$로 인수분해하면 어떤 차수의 인수가 몇 개 나오는지를 다항식을 만지지 않고 말해 줍니다.

$q \nmid n$이라는 가정은 무엇보다 (1)에 쓰입니다. $1 - \zeta$ 꼴의 수를 모두 곱하면 $n$이 되므로, 그 가운데 하나가 $Q$에 들면 $q$가 $n$을 나눕니다. $q$가 $n$을 나누는 (7)에서는 $n$을 $q^k$과 $l$로 갈라 봅니다. $q^k$번째 원분체에서 분기 지수가 적어도 $\varphi(q^k)$임을 알고, $l$번째 원분체에서 잔류 차수와 개수의 아래 어림을 얻습니다. 이 셋을 곱하면 벌써 차수 $\varphi(n)$이므로 더 커질 자리가 없습니다.

## 증명

:::idea
(1)은 $\prod(1 - \zeta) = n$에서 나온다. (2)는 $h = X^n - 1$에 프로베니우스 원소의 근으로 알아보기를 쓴 것이고, (3)과 (4)는 $\theta_n$으로 $\sigma_q$의 위수를 읽은 것이다. (5)는 데데킨트의 정리로 (3)을 다항식으로 옮긴다. (6)은 프로베니우스 원소를 부분체로 제한한다. (7)은 두 부분체에서 얻은 $e$, $f$, $g$의 아래 어림의 곱이 이미 $\varphi(n)$이라는 것으로 끝낸다.
:::

:::hint
(1)에서 $z - w = z(1 - z^{-1}w)$이고 $z$는 정수환의 가역원입니다. $1$이 아닌 $\zeta \in \mu_n$마다 $1 - \zeta$를 만들어 모두 곱하면 얼마일까요? $X^n - 1$을 $X - 1$로 나누어 보세요.
:::

:::hint
(7)에서 $q^k$번째 원분체와 $l$번째 원분체는 모두 $E$의 부분체입니다. 앞의 것은 $e$에 대해, 뒤의 것은 $f$와 $g$에 대해 무엇을 말해 주나요? $\varphi(n) = \varphi(q^k)\varphi(l)$입니다.
:::

:::proof
$E$가 차수 $\varphi(n)$인 갈루아 수체이고 $G$가 원분체의 갈루아 군의 $G$라는 것은 [[number-field|수체]]의 (6)의 (i)과 갈루아 수체의 (7)의 (i)이다. $G$가 아벨군이라는 것은 원분체의 갈루아 군의 (1)이다.

(1)–(6)에서 $q \nmid n$이다. $\gcd(q, n)$은 소수 $q$의 양의 약수이고 $q$가 아니므로 $\gcd(q, n) = 1$이다. 따라서 $\sigma_q$와 $\operatorname{ord}_n(q)$가 정해진다.

**(1)** 먼저 $\prod_{\zeta \in \mu_n - \{1\}} (1 - \zeta) = n$임을 보인다. [[cyclotomic-polynomial|원분다항식]]의 (4)의 (ii)에 의해 $\mathbb{C}[X]$에서 $X^n - 1 = \prod_{\zeta \in \mu_n} (X - \zeta)$이고, $1 \in \mu_n$이므로 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (6)의 (iii)에 의해 이것은 $(X - 1)\prod_{\zeta \in \mu_n - \{1\}} (X - \zeta)$이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)에 의해 $X^n - 1 = (X - 1)\sum_{k=0}^{n-1} X^k$이다. $\mathbb{C}[X]$는 정역이고 $X - 1 \ne 0$이므로 두 식에서 $X - 1$을 소거할 수 있고, $1$을 대입하면 원하는 등식이다.

$z, w \in \mu_n$이고 $z \ne w$이며 $z - w \in Q$라고 하자. [[units-of-a-number-field|수체의 정수환의 가역원]]의 (2)의 (i)에 의해 $\mu_n$의 원소는 $\mathcal{O}_E$의 가역원이다. $\zeta_0 = z^{-1}w$라 하면 $\zeta_0 \in \mu_n$, $\zeta_0 \ne 1$이고 $1 - \zeta_0 = z^{-1}(z - w) \in Q$이다. 위의 곱은 $1 - \zeta_0$에 $\mathcal{O}_E$의 원소를 곱한 것이므로 $\iota(n) \in Q$이다. 수체의 정수환에서 소수의 분해의 (1)에 의해 $q \mid n$이 되어 가정에 어긋난다.

**(2)** [[discriminant-of-cyclotomic-integers|원분다항식의 도함수와 판별식]]의 (3)에 의해 $q$는 $E$에서 분기하지 않는다. $h = X^n - 1 \in \mathbb{Z}[X]$는 차수가 $1$ 이상인 모닉 다항식이고, $h^{\iota}$의 근 전체의 집합은 $\mu_n$이며, 원분체의 (1)의 (i)에 의해 $E = \iota(\mathbb{Q})(\mu_n)$이다. (1)에 의해 서로 다른 근의 차는 $Q$에 속하지 않는다. 모든 $z \in \mu_n$에서 $\sigma_q(z) - z^q = 0 \in Q$이므로 프로베니우스 원소의 (6)에 의해 $\sigma_q = \operatorname{Frob}_Q$이고, $G$가 아벨군이므로 이것이 $\operatorname{Frob}_q$이다.

**(3)** 프로베니우스 원소의 (2)에 의해 $f_Q$는 $\sigma_q$의 위수이고 $f_Q g = \varphi(n)$이다. 여기서 $g$는 $q$ 위의 소 아이디얼의 개수이다. $\theta_n$은 $\theta_n(\sigma_q) = [q]$인 동형사상이므로 [[group-isomorphism|군의 동형]]의 (3)의 (v)에 의해 $\sigma_q$의 위수는 $U(n)$에서 $[q]$의 위수, 곧 $\operatorname{ord}_n(q) = f$이다. $q$가 분기하지 않으므로 수체의 정수환에서 소수의 분해의 (5)의 (i)에 의해 $\iota(q)\mathcal{O}_E$는 $q$ 위의 서로 다른 $g$개의 소 아이디얼의 곱이고, 그 항목의 (2)에 의해 각각의 노름은 $q^f$이다.

**(4)** $q$가 완전히 갈라지는 것은 $g = \varphi(n)$인 것, 곧 $f = 1$인 것과 같고, 법 n에서의 위수의 (9)에 의해 이것은 $q \equiv 1 \pmod n$인 것과 같다. 갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다의 (5)의 (iii)에 의해 $\iota(q)\mathcal{O}_E$가 소 아이디얼인 것은 $f = \varphi(n)$인 것과 같고, 이것이 원시근의 정의이다.

**(5)** $u^{\iota} = \Phi_n$은 $E$의 원시원 $\omega \in \mathcal{O}_E$의 최소다항식이고, 원분다항식의 도함수와 판별식의 (3)에 의해 $q \nmid [\mathcal{O}_E : \iota(\mathbb{Z})[\omega]]$이다. 따라서 [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기 (데데킨트)]]를 $\alpha = \omega$에 쓸 수 있다. $u^{\rho} = h_1^{e_1} \cdots h_s^{e_s}$이 그 항목의 분해이면, 그 항목의 (2)와 (3)에 의해 $q$ 위의 소 아이디얼은 서로 다른 $s$개이고 그 분기 지수는 $e_i$, 잔류 차수는 $\deg h_i$이다. (3)에 의해 $s = g$이고 모든 $i$에서 $e_i = 1$, $\deg h_i = f$이다.

$u^{\rho}$가 기약인 것은 $g = 1$인 것, 곧 $\iota(q)\mathcal{O}_E$가 소 아이디얼인 것과 같으므로 (4)에서 나온다. $u^{\rho}$가 $\mathbb{Z}_q$에서 근을 갖는 것은 차수가 $1$인 $h_i$가 있는 것, 곧 $f = 1$인 것과 같고, 이것도 (4)에서 나온다.

**(6)** $G$가 아벨군이므로 [[normal-subgroup|정규부분군]]의 (3)에 의해 $\operatorname{Aut}(E/M)$은 $G$의 정규부분군이고, 갈루아 수체의 (4)에 의해 $M$은 갈루아 수체이다. [[frobenius-in-subfields|부분체의 소 아이디얼과 프로베니우스 원소의 제한]]의 (2)와 (3)에 의해 $q$는 $M$에서 분기하지 않고, $M$의 $\operatorname{Frob}_q$는 $\sigma_q|_M$이다. 프로베니우스 원소의 (2)에 의해 $q$ 위의 $\mathcal{O}_M$의 소 아이디얼의 잔류 차수는 $\sigma_q|_M$의 위수이다. 자연수 $j$에 대하여 $(\sigma_q|_M)^j$은 $\sigma_q^j$의 제한이고, 이것이 항등함수인 것은 $\sigma_q^j \in \operatorname{Aut}(E/M)$인 것과 같다. $\theta_n$이 단사이고 $\theta_n(\sigma_q^j) = [q]^j$이므로 이것은 $[q]^j \in S$인 것과 같다. 따라서 그 위수는 $[q]^j \in S$인 가장 작은 자연수 $j$이다. 프로베니우스 원소의 (3)에 의해 $q$가 $M$에서 완전히 갈라지는 것은 이 위수가 $1$인 것, 곧 $[q] \in S$인 것과 같다.

**(7)** 갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다의 (4)에 의해 $q$ 위의 $\mathcal{O}_E$의 소 아이디얼은 공통의 분기 지수 $e'$과 공통의 잔류 차수 $f'$을 갖고, 그 개수를 $g'$이라 하면 $e'f'g' = \varphi(n)$이다. [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (1)에 의해 $\gcd(l, q^k) = 1$이므로 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)에 의해 $\varphi(n) = \varphi(q^k)\varphi(l) = e\,\varphi(l)$이다. 원분체의 (4)의 (i)에 의해 $L = \iota(\mathbb{Q})(\omega_{q^k})$과 $M = \iota(\mathbb{Q})(\omega_l)$은 $E$의 부분체이다.

*$e \le e'$이다.* $\lambda = 1 - \omega_{q^k}$라 하자. [[ring-of-integers-of-cyclotomic-field|소수의 거듭제곱의 원분체의 정수환]]의 (2)에 의해 $\iota(q)$와 $\lambda^{e}$은 $\mathcal{O}_L$의 연관원이고, $\mathcal{O}_L \subseteq \mathcal{O}_E$이므로 $\mathcal{O}_E$에서도 연관원이다. 따라서 $\iota(q)\mathcal{O}_E = (\lambda\mathcal{O}_E)^{e}$이다. $q$ 위의 소 아이디얼 $Q'$이 이 아이디얼의 분해에 나오는 횟수 $e'$은 [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]의 (3)의 (i)에 의해 $Q'$이 $\lambda\mathcal{O}_E$의 분해에 나오는 횟수의 $e$배이다. $e' \ge 1$이므로 $e' \ge e$이다.

*$f \le f'$이고 $g \le g'$이다.* $q \nmid l$이므로 (3)을 $l$에 쓰면 $q$ 위의 $\mathcal{O}_M$의 소 아이디얼은 $g$개이고 그 잔류 차수는 $f = \operatorname{ord}_l(q)$이며 $fg = \varphi(l)$이다. 부분체의 소 아이디얼과 프로베니우스 원소의 제한의 (1)의 (ii)에 의해 $f$는 $f'$을 나누므로 $f \le f'$이다. 그 항목의 (1)의 (i)과 (iii)에 의해 $q$ 위의 $\mathcal{O}_E$의 소 아이디얼 $Q'$마다 $Q' \cap M$을 대응시키는 함수는 $q$ 위의 $\mathcal{O}_M$의 소 아이디얼 전체의 집합으로 가는 전사이므로 $g \le g'$이다.

이제 $efg = e\,\varphi(l) = \varphi(n) = e'f'g'$이고 $e \le e'$, $f \le f'$, $g \le g'$이며 모두 자연수이므로 $e = e'$, $f = f'$, $g = g'$이다. 분해의 식은 갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다의 (4)이고, 노름은 수체의 정수환에서 소수의 분해의 (2)이다. $q$가 분기하지 않는 것은 $e = q^{k-1}(q - 1) = 1$인 것, 곧 $k = 1$이고 $q = 2$인 것과 같다.
:::

## 예시와 반례

:::example[$15$번째 원분체에서 $2$와 $3$과 $5$]
$\varphi(15) = 8$입니다. $2$의 거듭제곱을 법 $15$로 줄이면 $2, 4, 8, 1$이므로 $\operatorname{ord}_{15}(2) = 4$이고, (3)에 의해 $2$는 노름이 $2^4 = 16$인 서로 다른 두 소 아이디얼의 곱으로 분해됩니다. $\Phi_{15}$에 대응하는 정수 계수 다항식은 $X^8 - X^7 + X^5 - X^4 + X^3 - X + 1$이고, 법 $2$로 줄이면 $(X^4 + X + 1)(X^4 + X^3 + 1)$이 되어 (5)와 맞습니다.

$3$은 $15 = 3 \cdot 5$를 나누므로 (7)을 씁니다. $e = \varphi(3) = 2$이고, $3$은 법 $5$의 원시근이라 $f = \operatorname{ord}_5(3) = 4$이며 $g = 1$입니다. $5$에서는 $e = \varphi(5) = 4$, $f = \operatorname{ord}_3(5) = 2$, $g = 1$입니다.
:::

:::example[$7$번째 원분체 안의 실수 부분체]
$n = 7$이고 $M = \{z \in E : \overline{z} = z\}$라 하면, [[subfields-of-cyclotomic-field-of-prime-order|소수 p 의 원분체의 중간체]]의 (5)와 (2)에 의해 $M$은 차수가 $3$이고 $S = \{[1], [6]\}$입니다. $13 = 7 + 6$이므로 (6)에 의해 $13$은 $M$에서 완전히 갈라집니다. 한편 $13 \not\equiv 1 \pmod 7$이므로 $E$에서는 완전히 갈라지지 않고, $\operatorname{ord}_7(13) = 2$입니다. $2$에서는 $2, 4, 1$ 가운데 처음 $S$에 드는 것이 셋째이므로 $M$에서의 잔류 차수도 $3$입니다.
:::

:::counterexample[$n$을 나누는 소수에서 (1)이 깨지는 모습]
$n = 5$, $q = 5$이면 소수의 거듭제곱의 원분체의 정수환의 (1)에 의해 $1 - \omega$가 $5$ 위의 하나뿐인 소 아이디얼을 생성합니다. 그래서 $1$과 $\omega$는 서로 다르지만 그 차가 $Q$에 속합니다. 이 소 아이디얼을 법으로는 $1$의 $5$제곱근 다섯이 모두 $1$과 합동입니다.
:::

:::counterexample[분기하지 않아도 $1$의 거듭제곱근이 뭉개지는 $n = 6$과 $q = 2$]
$6 = 2 \cdot 3$이고 $\varphi(2) = 1$이므로 (7)에 의해 $2$는 $6$번째 원분체에서 분기하지 않습니다. 그런데 $1, -1 \in \mu_6$이고 $1 - (-1) = 2$는 $2$ 위의 소 아이디얼에 속합니다. (1)에서 $q \nmid n$을 "$q$가 분기하지 않는다"로 바꿀 수 없습니다. $6$번째 원분체는 $3$번째 원분체와 같은 체이므로, $2$의 프로베니우스 원소를 알고 싶으면 $n = 3$으로 놓고 (2)를 쓰면 됩니다.
:::

## 확인 질문

:::check[$n = 1$과 $n = 2$에서 (3)과 (4)는 무엇을 말하는가?]
두 경우 모두 $E = \iota(\mathbb{Q})$이고 $\varphi(n) = 1$입니다. $f = g = 1$이어서 $\iota(q)\mathcal{O}_E$는 노름이 $q$인 소 아이디얼 하나입니다. $q \nmid n$인 모든 $q$에서 $q \equiv 1 \pmod n$이고 $q$는 법 $n$의 원시근이기도 합니다. 차수가 $1$이면 "완전히 갈라진다"와 "소 아이디얼을 생성한다"가 같은 말이 됩니다.
:::

:::check[$31$번째 원분체에서 $2$는 몇 개의 소 아이디얼로 분해되는가?]
$31$은 소수이고($2$, $3$, $4$, $5$로 나눈 나머지가 $1$, $1$, $3$, $1$이고 $6^2 > 31$이므로 [[quadratic-residue|이차잉여]]의 (8)을 쓸 수 있습니다) $2^5 = 32 \equiv 1 \pmod{31}$입니다. 위수는 소수 $5$의 약수이고 $2 \not\equiv 1$이므로 $\operatorname{ord}_{31}(2) = 5$입니다. $\varphi(31) = 30 = 5 \cdot 6$이므로 노름이 $32$인 소 아이디얼 $6$개로 분해됩니다.
:::

:::check[서로 다른 두 소수 $q$, $q'$이 $n$을 나누지 않고 $q \equiv q' \pmod n$이면 무엇이 같은가?]
$\sigma_q = \sigma_{q'}$이므로 두 소수의 프로베니우스 원소가 같습니다. 따라서 잔류 차수와 소 아이디얼의 개수가 $E$에서도, $E$의 모든 부분체에서도 같습니다. 노름은 $q^f$과 ${q'}^f$이므로 다릅니다.
:::
