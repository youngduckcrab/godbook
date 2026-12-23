---
title: 최소다항식으로 소수를 분해하기 (데데킨트)
title_en: Dedekind's Theorem on Factoring Primes
aliases: [데데킨트의 분해 정리, 데데킨트–쿰머 정리, Dedekind–Kummer theorem, Kummer–Dedekind theorem, factoring algorithm]
kind: theorem
field: number-theory
msc: ["11R04", "11R09"]
level: undergrad
summary: "수체 K 의 정수환의 원소 α 가 원시원이고 소수 p 가 지표 [𝒪_K : ι(ℤ)[α]] 를 나누지 않으면, p 가 생성하는 아이디얼의 소 아이디얼 분해는 α 의 최소다항식을 법 p 로 인수분해한 꼴과 같다. 기약 인수의 차수가 잔류 차수이고 지수가 분기 지수이다."
requires: [number-field, ring-of-integers-of-a-number-field, discriminant-of-a-power-basis, discriminant-and-index, norm-of-an-ideal, factorization-into-prime-ideals, norm-of-a-product-of-ideals, primes-above-a-rational-prime, splitting-fields-in-complex-numbers, evaluation-homomorphism, polynomial-ring, degree-of-a-polynomial, division-algorithm-for-polynomials, factor-theorem-for-polynomials, unique-factorization-of-polynomials, irreducible-polynomial, irreducible-polynomial-and-maximal-ideal, integers-modulo-n, ideal, product-of-ideals, product-of-finitely-many-ideals, quotient-ring, first-isomorphism-theorem-for-rings, homomorphism-through-a-quotient-ring, maximal-and-prime-ideals, ring-homomorphism, bezout-identity, number-of-functions, quadratic-field, integral-basis-of-quadratic-field, splitting-of-primes, integral-basis-of-cubic-fields]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "4.2절 A Method for Factoring Primes that Often Works, Lemma 4.2.1 과 증명 p.53, Theorem 4.2.3 pp.53–54, 그 뒤의 예 pp.54–55; 4.3.1소절 Inessential Discriminant Divisors, p.55; 6.2절, Example 6.2.8 p.74; 9.2.1소절 Quadratic Extensions, p.103; 20장 Exercises, 연습문제 25 p.204"
    checked: original
    note: "Theorem 4.2.3 이 이 정리이다. 출처는 그 앞에서 법 p 의 체의 대수적 폐포로 가는 준동형으로 소 아이디얼이 (p, fᵢ(a)) 꼴임을 설명하고, 지수가 eᵢ 라는 것은 'we will not prove that the powers are eᵢ here' 라고 적는다. 연습문제 25 가 그 지수가 eᵢ 임을 증명하라는 문제이다. 이 항목은 (3)에서 지수까지 증명하고 대수적 폐포를 쓰지 않는다. Lemma 4.2.1 은 p 가 지표를 나누지 않으면 ℤ[a]/pℤ[a] 와 O_K/pO_K 가 동형이라는 것으로, (1)의 앞 단계에 해당한다. p.103 은 ℤ[√5] 의 지표가 2 이므로 2 가 아닌 소수에서 x² − 5 를 인수분해해 분해를 정할 수 있다고 적는다. 반례 '지표를 나누는 소수에 정리를 쓰면'은 남은 소수 2 를 다룬다. Example 6.2.8 도 같은 부분환의 지표를 판별식으로 셈한다. pp.54–55 의 예는 차수가 5 인 체에서 생성원 a 를 7a 로 바꾸면 5 를 여전히 분해할 수 있고 5a 로 바꾸면 지표가 5 로 나누어떨어져 방법이 실패한다는 것을 보인다. 반례 '지표가 $p$로 나누어떨어져도 다른 원소로는 되는 경우'와 같은 발상이다. 4.3절의 첫머리는 어떤 원소로도 2 를 분해할 수 없는 데데킨트의 체를 알리며, (6)의 둘째 문장의 결론이 그 체에서 성립한다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, The factoring algorithm 절, Theorem [Factoring algorithm / Dedekind-Kummer theorem] alg-NT/dedekind.tex:499–515, ques :519–523, 아이디얼을 구하는 순서 :530–549, 주석 :551–560; 같은 장 끝의 문제 절, 문제 prob:prove_factoring_algorithm :765–817; Ramification theory 장 alg-NT/ramification.tex:4–9, 37–45, 53–63"
    checked: original
    note: "499–515행의 정리는 정수환이 원소 하나로 생성되는 경우의 이 정리이다. 원본 파일의 주석(551–560행)은 지표를 나누지 않는 소수에도 같은 방법을 쓸 수 있다고 적는다. 765–817행의 문제는 증명을 세 단계(소 아이디얼이다, 곱을 나눈다, 노름이 같다)로 나누고 풀이를 준다. 이 항목의 (2), (3)도 그 순서로 간다. 519–523행의 질문은 fᵢ 를 다르게 골라도 아이디얼이 같은 까닭을 묻고, (2)의 끝 문장이 그 답이다. ramification.tex:53–63 은 최소다항식이 법 p 로 중근을 가질 때 분기한다는 것으로 (4)의 (i)에 해당하고, 4–9행과 37–45행의 가우스 정수에서의 3 과 5 는 예시 '가우스 정수에서 5와 3'과 같은 분해이다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/KummerDedekind.lean: normalizedFactorsMapEquivNormalizedFactorsMinPolyMk :103–117, emultiplicity_factors_map_eq_emultiplicity :119–131, Ideal.irreducible_map_of_irreducible_minpoly :176"
    checked: original
    note: "차례로 소 아이디얼과 기약 인수 사이의 대응, 지수가 같다는 것, 최소다항식이 법 p 로 기약이면 소 아이디얼로 남는다는 것이다. 출처는 지표 대신 부분환의 도체가 주어진 아이디얼과 서로소라는 가정을 둔다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 원시원, 최소다항식은 [[number-field|수체]]의 것이고, 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 부분환 $\iota(\mathbb{Z})[\alpha]$는 [[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (6), 아이디얼의 노름은 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 것이다. 아래의 소수, 잔류체, $f_P$, $e_P$, "분기한다", "완전히 갈라진다"는 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]]의 것이다. $u \in \mathbb{Z}[X]$에 대한 $u^{\iota}$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이고, 법 $p$로 줄인 다항식 $u^{\rho} \in \mathbb{Z}_p[X]$는 [[evaluation-homomorphism|대입 준동형]]의 (10)의 것이다. $\mathbb{Z}_p$는 [[integers-modulo-n|법 n의 정수]]이고, 기약 다항식은 [[irreducible-polynomial|기약 다항식]]의 뜻이다.

**설정.** $K$는 차수가 $n$인 수체이고 $\alpha \in \mathcal{O}_K$는 $K$의 원시원이다. 수체의 정수환의 (4)에 의해 $\alpha$의 최소다항식은 모닉 다항식 $g \in \mathbb{Z}[X]$의 $g^{\iota}$이고 $\deg g = n$이다. $p$는 소수이고
$$
p \nmid [\mathcal{O}_K : \iota(\mathbb{Z})[\alpha]]
$$
라고 가정한다. $\mathbb{Z}_p[X]$에서
$$
g^{\rho} = h_1^{e_1} \cdots h_s^{e_s}
$$
라 하자. 여기서 $h_1, \dots, h_s$는 서로 다른 모닉 기약 다항식이고 $e_1, \dots, e_s$는 자연수이다. $i$마다 $G_i^{\rho} = h_i$인 $G_i \in \mathbb{Z}[X]$를 잡는다.

1. (법 $p$로 줄이기) 모든 $u \in \mathbb{Z}[X]$에서
   $$
   \Theta(u^{\iota}(\alpha)) = u^{\rho} + g^{\rho}\,\mathbb{Z}_p[X]
   $$
   인 환 준동형 $\Theta : \mathcal{O}_K \to \mathbb{Z}_p[X]/g^{\rho}\,\mathbb{Z}_p[X]$가 정확히 하나 있다. $\Theta$는 전사이고 그 핵은 $\iota(p)\mathcal{O}_K$이다.
2. (소 아이디얼) $i \in \{1, \dots, s\}$마다
   $$
   P_i = \iota(p)\mathcal{O}_K + G_i^{\iota}(\alpha)\mathcal{O}_K
   $$
   는 $\{0\}$이 아닌 소 아이디얼이고, $\mathcal{O}_K / P_i$는 환 $\mathbb{Z}_p[X]/h_i\mathbb{Z}_p[X]$와 동형이다. $P_i$ 아래의 소수는 $p$이고 $f_{P_i} = \deg h_i$, 곧 $[\mathcal{O}_K : P_i] = p^{\deg h_i}$이다. $u \in \mathbb{Z}[X]$에 대하여 $u^{\iota}(\alpha) \in P_i$인 것은 정확히 $h_i \mid u^{\rho}$일 때이다. $P_i$는 $h_i$로 정해지고 $G_i$를 어떻게 잡는지와 무관하다.
3. (분해) $P_1, \dots, P_s$는 서로 다르고, 아래의 소수가 $p$인 소 아이디얼은 이것이 전부이며, $e_{P_i} = e_i$이다. 곧
   $$
   \iota(p)\mathcal{O}_K = P_1^{e_1} \cdots P_s^{e_s}
   $$
   이다.
4. (분해를 읽기)
   - (i) $p$가 $K$에서 분기하는 것은 정확히 $e_i \ge 2$인 $i$가 있을 때이다.
   - (ii) $p$가 $K$에서 완전히 갈라지는 것은 정확히 $g^{\rho}$가 $\mathbb{Z}_p$에서 서로 다른 근을 $n$개 가질 때이다.
   - (iii) $\iota(p)\mathcal{O}_K$가 소 아이디얼인 것은 정확히 $g^{\rho}$가 $\mathbb{Z}_p[X]$에서 기약일 때이다.
   - (iv) 아래의 소수가 $p$이고 $f_P = 1$인 소 아이디얼 $P$의 개수는 $\mathbb{Z}_p$에서 $g^{\rho}$의 근의 개수와 같다. 정수 $r$이 $p \mid g(r)$을 만족하면 그 근 $[r]$에 해당하는 $P$는 $\iota(p)\mathcal{O}_K + (\alpha - \iota(r))\mathcal{O}_K$이다.
5. (가정이 성립하는 경우) $\mathcal{O}_K = \iota(\mathbb{Z})[\alpha]$이면 모든 소수 $p$가 가정을 만족한다. 또 $p^2 \nmid \operatorname{disc}_K(1, \alpha, \dots, \alpha^{n-1})$이면 $p$는 가정을 만족한다.
6. (작은 소수가 완전히 갈라질 때) $q$가 소수이고 $q < n$이며 $q$가 $K$에서 완전히 갈라지면, $K$의 원시원인 모든 $\beta \in \mathcal{O}_K$에서 $q \mid [\mathcal{O}_K : \iota(\mathbb{Z})[\beta]]$이다. 따라서 이때 $\mathcal{O}_K = \{u^{\iota}(\beta) : u \in \mathbb{Z}[X]\}$인 $\beta \in \mathcal{O}_K$는 없다.
7. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$라 하자. $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 $\alpha = \sqrt{d}$, $d \equiv 1 \pmod 4$이면 $\alpha = \frac{1 + \sqrt{d}}{2}$로 두면 모든 소수가 가정을 만족하고, $g$는 차례로 $X^2 - d$와 $X^2 - X - \frac{d - 1}{4}$이다. 정수 $r$이 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 법 $p$ 근인 것은 정확히 $[r]$이 $g^{\rho}$의 근일 때이고, 그때 (4)의 (iv)의 $P$는 그 항목의 아이디얼 $(p, \eta_r)$이다. (3)의 분해는 그 항목의 (4)의 분해와 같다.
:::

:::english
Number fields, primitive elements, minimal polynomials, the ring of integers $\mathcal{O}_K$, the subring $\iota(\mathbb{Z})[\alpha]$, norms of ideals, the prime below a prime ideal, the numbers $f_P$ and $e_P$, ramification and complete splitting are as in the corresponding entries. For $u \in \mathbb{Z}[X]$, $u^{\iota}$ is the polynomial with coefficients moved into $\mathbb{C}$ and $u^{\rho} \in \mathbb{Z}_p[X]$ is the reduction of $u$ modulo $p$.

**Setting.** Let $K$ be a number field of degree $n$ and let $\alpha \in \mathcal{O}_K$ be a primitive element of $K$. Its minimal polynomial is $g^{\iota}$ for a monic $g \in \mathbb{Z}[X]$ of degree $n$. Let $p$ be a prime number and assume
$$
p \nmid [\mathcal{O}_K : \iota(\mathbb{Z})[\alpha]].
$$
Write
$$
g^{\rho} = h_1^{e_1} \cdots h_s^{e_s}
$$
in $\mathbb{Z}_p[X]$ with distinct monic irreducible polynomials $h_1, \dots, h_s$ and positive integers $e_1, \dots, e_s$. For each $i$ choose $G_i \in \mathbb{Z}[X]$ with $G_i^{\rho} = h_i$.

1. (Reduction modulo $p$) There is exactly one ring homomorphism $\Theta : \mathcal{O}_K \to \mathbb{Z}_p[X]/g^{\rho}\,\mathbb{Z}_p[X]$ with
   $$
   \Theta(u^{\iota}(\alpha)) = u^{\rho} + g^{\rho}\,\mathbb{Z}_p[X]
   $$
   for every $u \in \mathbb{Z}[X]$. It is surjective and its kernel is $\iota(p)\mathcal{O}_K$.
2. (Prime ideals) For each $i \in \{1, \dots, s\}$,
   $$
   P_i = \iota(p)\mathcal{O}_K + G_i^{\iota}(\alpha)\mathcal{O}_K
   $$
   is a nonzero prime ideal, and $\mathcal{O}_K / P_i$ is isomorphic to the ring $\mathbb{Z}_p[X]/h_i\mathbb{Z}_p[X]$. The prime below $P_i$ is $p$ and $f_{P_i} = \deg h_i$, that is, $[\mathcal{O}_K : P_i] = p^{\deg h_i}$. For $u \in \mathbb{Z}[X]$ we have $u^{\iota}(\alpha) \in P_i$ exactly when $h_i \mid u^{\rho}$. The ideal $P_i$ is determined by $h_i$ and does not depend on the choice of $G_i$.
3. (Factorization) The ideals $P_1, \dots, P_s$ are distinct, they are all the prime ideals whose prime below is $p$, and $e_{P_i} = e_i$. That is,
   $$
   \iota(p)\mathcal{O}_K = P_1^{e_1} \cdots P_s^{e_s}.
   $$
4. (Reading the factorization)
   - (i) $p$ ramifies in $K$ exactly when $e_i \ge 2$ for some $i$.
   - (ii) $p$ splits completely in $K$ exactly when $g^{\rho}$ has $n$ distinct roots in $\mathbb{Z}_p$.
   - (iii) $\iota(p)\mathcal{O}_K$ is a prime ideal exactly when $g^{\rho}$ is irreducible in $\mathbb{Z}_p[X]$.
   - (iv) The number of prime ideals $P$ with prime below $p$ and $f_P = 1$ equals the number of roots of $g^{\rho}$ in $\mathbb{Z}_p$. If an integer $r$ satisfies $p \mid g(r)$, the ideal corresponding to the root $[r]$ is $\iota(p)\mathcal{O}_K + (\alpha - \iota(r))\mathcal{O}_K$.
5. (When the assumption holds) If $\mathcal{O}_K = \iota(\mathbb{Z})[\alpha]$, every prime number $p$ satisfies the assumption. Also, $p$ satisfies the assumption if $p^2 \nmid \operatorname{disc}_K(1, \alpha, \dots, \alpha^{n-1})$.
6. (Small primes that split completely) If $q$ is a prime number with $q < n$ and $q$ splits completely in $K$, then $q \mid [\mathcal{O}_K : \iota(\mathbb{Z})[\beta]]$ for every $\beta \in \mathcal{O}_K$ that is a primitive element of $K$. Hence in this case there is no $\beta \in \mathcal{O}_K$ with $\mathcal{O}_K = \{u^{\iota}(\beta) : u \in \mathbb{Z}[X]\}$.
7. (Quadratic fields) Let $d$ be a squarefree integer other than $1$ and $K = \iota(\mathbb{Q})(\sqrt{d})$. Put $\alpha = \sqrt{d}$ if $d \equiv 2$ or $d \equiv 3 \pmod 4$, and $\alpha = \frac{1 + \sqrt{d}}{2}$ if $d \equiv 1 \pmod 4$. Then every prime number satisfies the assumption, and $g$ is $X^2 - d$ and $X^2 - X - \frac{d-1}{4}$ respectively. An integer $r$ is a root modulo $p$ in the sense of the entry on primes in quadratic rings of integers exactly when $[r]$ is a root of $g^{\rho}$, and then the ideal $P$ in (4)(iv) is the ideal $(p, \eta_r)$ of that entry. The factorization in (3) is the one in (4) of that entry.
:::

## 직관

정수환 $\mathcal{O}_K$가 $\alpha$의 정수 계수 다항식으로만 이루어져 있다면, $\mathcal{O}_K$는 문자 $X$로 만든 정수 계수 다항식에 $g(X) = 0$이라는 규칙 하나를 더한 것과 같습니다. 여기에 "$p$는 $0$이다"라는 규칙을 또 더하면 어떻게 될까요? 규칙을 더하는 순서는 결과에 영향을 주지 않습니다. 먼저 $p$를 $0$으로 만들면 계수가 $\mathbb{Z}_p$인 다항식이 되고, 그다음 $g^{\rho} = 0$이라는 규칙이 남습니다. (1)이 이 말입니다.

그러니 $\iota(p)\mathcal{O}_K$를 품는 소 아이디얼을 찾는 일은 $\mathbb{Z}_p[X]$에서 $g^{\rho}$의 기약 인수를 찾는 일이 됩니다. 기약 인수 $h_i$를 $0$으로 만드는 규칙 하나가 소 아이디얼 $P_i$ 하나이고, 남는 체의 크기 $p^{\deg h_i}$가 $P_i$의 노름입니다. 무한한 환 속의 문제가 유한한 체 위의 다항식 하나를 인수분해하는 계산으로 바뀐 것입니다.

$\mathcal{O}_K$가 $\iota(\mathbb{Z})[\alpha]$보다 크면 이 설명은 그대로 쓸 수 없습니다. 하지만 모자란 부분의 크기, 곧 지표가 $p$로 나누어떨어지지 않으면 법 $p$에서는 모자란 것이 보이지 않습니다. 가정은 바로 그 말이고, 증명에서는 $\Theta$를 정의하고 핵을 셈하는 (1)에만 쓰입니다.

## 증명

:::idea
$\iota(\mathbb{Z})[\alpha]$의 원소만으로 $\iota(p)\mathcal{O}_K$를 법으로 한 모든 류를 나타낼 수 있다. 그러면 $\mathcal{O}_K/\iota(p)\mathcal{O}_K$와 $\mathbb{Z}_p[X]/g^{\rho}\mathbb{Z}_p[X]$는 전사로 이어지고, 원소의 개수가 $p^n$으로 같아 동형이다. 지수는 두 아이디얼의 포함과 노름의 비교로 얻는다.
:::

:::hint
지표 $m$이 $p$와 서로소이면 $um + vp = 1$이다. $\iota(m)x \in \iota(\mathbb{Z})[\alpha]$를 쓴다.
:::

:::hint
(3)에서는 $P_1^{e_1} \cdots P_s^{e_s} \subseteq \iota(p)\mathcal{O}_K$만 보이면 된다. 두 아이디얼의 노름이 같기 때문이다.
:::

:::proof
$A = \iota(\mathbb{Z})[\alpha]$, $m = [\mathcal{O}_K : A]$, $R = \mathbb{Z}_p[X]/g^{\rho}\,\mathbb{Z}_p[X]$라 하자. 거듭제곱 기저의 판별식의 (6)에 의해 $A = \{u^{\iota}(\alpha) : u \in \mathbb{Z}[X]\}$이고 $A = \operatorname{span}_{\mathbb{Z}}(1, \alpha, \dots, \alpha^{n-1})$이다. $w \in \mathbb{Z}[X]$이고 $w^{\rho} = 0$이면 대입 준동형의 (10)에 의해 $p$가 $w$의 모든 계수를 나누므로
$$
w^{\iota}(\alpha) \in \iota(p)\mathcal{O}_K \qquad (*)
$$
이다.

**(1)** $x \in \mathcal{O}_K$라 하자. $p \nmid m$이므로 [[bezout-identity|베주 항등식]]에 의해 $am + bp = 1$인 정수 $a$, $b$가 있고, [[discriminant-and-index|판별식과 지표]]의 (2)의 (iii)에 의해 $\iota(m)x \in A$이므로
$$
\begin{aligned}
x &= \iota(a)\,\iota(m)x + \iota(p)\,\iota(b)x \\
&\in A + \iota(p)\mathcal{O}_K
\end{aligned}
$$
이다. 따라서 $u$에서의 값이 $u^{\iota}(\alpha) + \iota(p)\mathcal{O}_K$인 환 준동형 $\Phi : \mathbb{Z}[X] \to \mathcal{O}_K/\iota(p)\mathcal{O}_K$는 전사이다.

$u$에서의 값이 $u^{\rho} + g^{\rho}\,\mathbb{Z}_p[X]$인 함수 $\Pi : \mathbb{Z}[X] \to R$는 대입 준동형의 (10)과 [[quotient-ring|몫환]]의 (5)에 의해 전사인 환 준동형이다. $u \in \operatorname{Ker} \Pi$이면 $u^{\rho} = g^{\rho} t$인 $t \in \mathbb{Z}_p[X]$가 있다. $v^{\rho} = t$인 $v \in \mathbb{Z}[X]$를 잡으면 $(u - gv)^{\rho} = 0$이고 $g^{\iota}(\alpha) = 0$이므로, $(*)$에 의해 $u^{\iota}(\alpha) = (u - gv)^{\iota}(\alpha) \in \iota(p)\mathcal{O}_K$이다. 곧 $\operatorname{Ker} \Pi \subseteq \operatorname{Ker} \Phi$이다. [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]로 $R$를 $\mathbb{Z}[X]/\operatorname{Ker} \Pi$와 같게 보면, [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (1), (2)에 의해 모든 $u$에서 $\Psi(\Pi(u)) = \Phi(u)$인 전사 환 준동형 $\Psi : R \to \mathcal{O}_K/\iota(p)\mathcal{O}_K$가 있다.

$g^{\rho}$는 차수가 $n$인 모닉 다항식이므로 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (1)에 의해 $R$의 원소마다 차수가 $n$보다 작거나 $0$인 대표가 하나씩 있다. 그런 다항식은 $\mathbb{Z}_p$의 원소의 길이 $n$인 열로 정해지므로 [[number-of-functions|함수의 개수]]의 (3)에 의해 $|R| = p^n$이다. 정수환의 아이디얼과 노름의 (2)의 (iii)에 의해 $|\mathcal{O}_K/\iota(p)\mathcal{O}_K| = p^n$이다. 원소의 개수가 같은 두 유한집합 사이의 전사 $\Psi$는 전단사이므로 환 동형사상이다. $x$에서의 값이 $\Psi^{-1}(x + \iota(p)\mathcal{O}_K)$인 함수를 $\Theta$라 하면 $\Theta$는 전사인 환 준동형이고 핵이 $\iota(p)\mathcal{O}_K$이며, $\Theta(u^{\iota}(\alpha)) = \Psi^{-1}(\Phi(u)) = \Pi(u)$이다.

$\Theta'$도 조건을 만족하면, $\Theta'(\iota(p)) = \Pi(p) = 0$이므로 $\Theta'$은 $\iota(p)\mathcal{O}_K$에서 $0$이고, $A$에서 $\Theta$와 같다. $\mathcal{O}_K = A + \iota(p)\mathcal{O}_K$이므로 $\Theta' = \Theta$이다.

**(2)** $h_i \mid g^{\rho}$이므로 몫환을 거치는 환 준동형의 (5)에 의해 $w + g^{\rho}\,\mathbb{Z}_p[X]$를 $w + h_i\mathbb{Z}_p[X]$로 보내는 전사 환 준동형이 있다. 이것을 $\Theta$에 이은 것을 $\theta_i : \mathcal{O}_K \to \mathbb{Z}_p[X]/h_i\mathbb{Z}_p[X]$라 하자. $\theta_i$는 전사이고 $\theta_i(u^{\iota}(\alpha)) = u^{\rho} + h_i\mathbb{Z}_p[X]$이므로, $u^{\iota}(\alpha) \in \operatorname{Ker} \theta_i$인 것은 정확히 $h_i \mid u^{\rho}$일 때이다.

$\operatorname{Ker} \theta_i = P_i$임을 보이자. $\theta_i(\iota(p)) = 0$이고 $\theta_i(G_i^{\iota}(\alpha)) = h_i + h_i\mathbb{Z}_p[X] = 0$이므로 $P_i \subseteq \operatorname{Ker} \theta_i$이다. 거꾸로 $x \in \operatorname{Ker} \theta_i$이면 (1)의 증명에 의해 $x - u^{\iota}(\alpha) \in \iota(p)\mathcal{O}_K$인 $u \in \mathbb{Z}[X]$가 있고, $\theta_i(u^{\iota}(\alpha)) = 0$이므로 $u^{\rho} = h_i v^{\rho}$인 $v \in \mathbb{Z}[X]$가 있다. $(u - G_i v)^{\rho} = 0$이므로 $(*)$에 의해 $u^{\iota}(\alpha) \in \iota(p)\mathcal{O}_K + G_i^{\iota}(\alpha)\mathcal{O}_K = P_i$이고, $x \in P_i$이다.

그러므로 $\mathcal{O}_K/P_i$는 $\mathbb{Z}_p[X]/h_i\mathbb{Z}_p[X]$와 동형이고, $h_i$가 기약이므로 [[irreducible-polynomial-and-maximal-ideal|기약 다항식과 극대 아이디얼]]의 (3)에 의해 이 환은 체이다. 따라서 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]에 의해 $P_i$는 극대 아이디얼이고 소 아이디얼이며, $\iota(p) \in P_i$이므로 $P_i \ne \{0\}$이고 $P_i$ 아래의 소수는 $p$이다. (1)에서와 같이 나머지를 세면 $[\mathcal{O}_K : P_i] = p^{\deg h_i}$이고, 따라서 $f_{P_i} = \deg h_i$이다. $\theta_i$는 $h_i$로 정해지므로 $P_i = \operatorname{Ker} \theta_i$는 $G_i$에 무관하다.

**(3)** $i \ne j$라 하자. $h_i$와 $h_j$는 서로 다른 모닉 기약 다항식이므로 [[unique-factorization-of-polynomials|다항식의 인수분해의 유일성]]에 의해 $h_i \nmid h_j$이다. (2)에 의해 $G_j^{\iota}(\alpha)$는 $P_j$에 속하지만 $P_i$에는 속하지 않으므로 $P_i \ne P_j$이다. 그러므로 $P_1, \dots, P_s$는 서로 다르다.

$x, y \in \mathcal{O}_K$이면
$$
\begin{aligned}
&(\iota(p)\mathcal{O}_K + x\mathcal{O}_K)(\iota(p)\mathcal{O}_K + y\mathcal{O}_K) \\
&\quad \subseteq \iota(p)\mathcal{O}_K + xy\,\mathcal{O}_K
\end{aligned}
$$
이다. 이것을 되풀이하면 $G = G_1^{e_1} \cdots G_s^{e_s}$에 대하여
$$
\begin{aligned}
&P_1^{e_1} \cdots P_s^{e_s} \\
&\quad \subseteq \iota(p)\mathcal{O}_K + G^{\iota}(\alpha)\mathcal{O}_K
\end{aligned}
$$
이다. $G^{\rho} = h_1^{e_1} \cdots h_s^{e_s} = g^{\rho}$이므로 $(G - g)^{\rho} = 0$이고, $(*)$와 $g^{\iota}(\alpha) = 0$에 의해 $G^{\iota}(\alpha) \in \iota(p)\mathcal{O}_K$이다. 따라서 $P_1^{e_1} \cdots P_s^{e_s} \subseteq \iota(p)\mathcal{O}_K$이다. [[norm-of-a-product-of-ideals|수체의 아이디얼의 노름의 곱셈성]]의 (3)과 (2)에 의해 왼쪽의 노름은 $e_1 \deg h_1 + \cdots + e_s \deg h_s = \deg g^{\rho} = n$을 지수로 하는 $p$의 거듭제곱 $p^n$이고, 이것은 오른쪽의 노름과 같다. 정수환의 아이디얼과 노름의 (3)의 (i)에 의해 두 아이디얼은 같다. [[factorization-into-prime-ideals|아이디얼의 유일 인수분해]]의 (3)의 (iv)에 의해 $P_1, \dots, P_s$는 $\iota(p)\mathcal{O}_K$를 포함하는 $\{0\}$이 아닌 소 아이디얼 전체이고 $e_i$는 나오는 횟수 $e_{P_i}$이다.

**(4)** (i)은 (3)과 정의에서 나온다. (iv) (2)에 의해 $f_{P_i} = 1$인 것은 정확히 $h_i$가 일차식 $X - [r]$일 때이고, [[factor-theorem-for-polynomials|인수 정리]]에 의해 $g^{\rho}$의 모닉 일차 인수 $X - [r]$은 $\mathbb{Z}_p$에서의 근 $[r]$과 하나씩 대응한다. 대입 준동형의 (10)에 의해 $g^{\rho}([r]) = [g(r)]$이므로 $[r]$이 근인 것은 $p \mid g(r)$인 것과 같고, 이때 $G_i = X - r$로 잡으면 $P_i = \iota(p)\mathcal{O}_K + (\alpha - \iota(r))\mathcal{O}_K$이다.

(ii) $p$가 완전히 갈라지면 $s = n$이고 모든 $f_{P_i}$가 $1$이므로 (iv)에 의해 근이 $n$개이다. 거꾸로 서로 다른 근이 $n$개이면 (iv)에 의해 $p$ 위의 소 아이디얼이 $n$개 이상이고, 수체의 정수환에서 소수의 분해의 (4)에 의해 정확히 $n$개이다.

(iii) 수체의 정수환에서 소수의 분해의 (5)의 (iii)에 의해 $\iota(p)\mathcal{O}_K$가 소 아이디얼인 것은 $s = 1$, $e_1 = 1$인 것과 같다. 이것은 $g^{\rho} = h_1$인 것, 곧 모닉 다항식 $g^{\rho}$가 기약인 것과 같다.

**(5)** 첫 문장에서는 지표가 $1$이다. 둘째 문장은 판별식과 지표의 (3)이다.

**(6)** $q \nmid [\mathcal{O}_K : \iota(\mathbb{Z})[\beta]]$인 원시원 $\beta \in \mathcal{O}_K$가 있다고 하자. 그 최소다항식과 $q$에 (4)의 (ii)를 쓰면 $\mathbb{Z}_q$에 서로 다른 원소가 $n$개 있다. $|\mathbb{Z}_q| = q < n$이므로 모순이다. 둘째 문장을 보자. $\mathcal{O}_K$의 모든 원소가 $u^{\iota}(\beta)$ 꼴이면 $\mathcal{O}_K \subseteq \iota(\mathbb{Q})(\beta)$이고, $\mathcal{O}_K$는 $K$의 기저를 품으므로(수체의 정수환의 (3)의 (ii)) $\beta$는 원시원이다. 이때 지표 $[\mathcal{O}_K : \iota(\mathbb{Z})[\beta]]$는 $1$인데 $q \nmid 1$이므로 첫 문장과 어긋난다.

**(7)** [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]에 의해 $\mathcal{O}_K = \iota(\mathbb{Z})[\alpha]$이다. $\alpha$는 주어진 $g$에 대하여 $g^{\iota}$의 근이고 $\iota(\mathbb{Q})$에 속하지 않으므로 $g^{\iota}$가 그 최소다항식이다. $\eta_r = \alpha - \iota(r)$이고, 이차 수체의 정수환에서 소수의 분해의 (1)에 의해 $\operatorname{Nm}_d(\eta_r)$은 $r^2 - d$이거나 $r^2 - r - \frac{d-1}{4}$이므로 어느 경우에나 $g(r)$이다. 따라서 $r$이 법 $p$ 근인 것은 $p \mid g(r)$인 것과 같고, 이때 (4)의 (iv)의 $P$는 $\iota(p)\mathcal{O}_K + \eta_r\mathcal{O}_K$, 곧 아이디얼 $(p, \eta_r)$이다. 두 항목의 분해는 모두 $\iota(p)\mathcal{O}_K$의 소 아이디얼 분해이므로 유일성에 의해 같다.
:::

## 예시와 반례

:::example[가우스 정수에서 5와 3]
$\alpha = i$, $g = X^2 + 1$입니다. $\mathbb{Z}_5[X]$에서 $X^2 + 1 = (X - 2)(X - 3)$이므로 $5$는 완전히 갈라지고, 두 소 아이디얼은 $\iota(5)\mathcal{O}_K + (i - \iota(2))\mathcal{O}_K$와 $\iota(5)\mathcal{O}_K + (i - \iota(3))\mathcal{O}_K$입니다. $\mathbb{Z}_3$에서는 $0, 1, 2$ 가운데 제곱이 $-1$인 것이 없으므로 $X^2 + 1$은 기약이고 $\iota(3)\mathcal{O}_K$는 소 아이디얼입니다.
:::

:::example[법 23으로 두 종류의 인수가 나오는 삼차식]
$g = X^3 - X - 1$이고 $\gamma$가 $g^{\iota}$의 근이면 [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (2)에 의해 $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$입니다. $\mathbb{Z}_{23}[X]$에서 $g^{\rho} = (X - 3)(X - 10)^2$입니다. 그러므로
$$
\begin{aligned}
&\iota(23)\mathcal{O}_K = P\,Q^2, \\
&P = \iota(23)\mathcal{O}_K + (\gamma - \iota(3))\mathcal{O}_K, \\
&Q = \iota(23)\mathcal{O}_K + (\gamma - \iota(10))\mathcal{O}_K
\end{aligned}
$$
이고 $e_P = 1$, $e_Q = 2$, $f_P = f_Q = 1$입니다. 한 소수 위에서도 분기 지수가 다를 수 있습니다.
:::

:::counterexample[지표를 나누는 소수에 정리를 쓰면]
$K = \iota(\mathbb{Q})(\sqrt{5})$에서 $\alpha = \sqrt{5}$로 잡으면 지표는 $2$입니다. $\mathbb{Z}_2[X]$에서 $X^2 - 5 = (X + 1)^2$이므로 정리를 잘못 쓰면 $2$가 분기한다고 하게 됩니다. 실제로는 $\alpha' = \frac{1 + \sqrt{5}}{2}$의 최소다항식이 $X^2 - X - 1$에서 나오고, 이것은 $\mathbb{Z}_2$에 근이 없어 기약이므로 $\iota(2)\mathcal{O}_K$는 소 아이디얼입니다. $\iota(2)\mathcal{O}_K + (\alpha + 1)\mathcal{O}_K$를 셈해 보면 $\alpha + 1 = \iota(2)\alpha'$이므로 $\iota(2)\mathcal{O}_K$ 자신이고, 노름은 $2$가 아니라 $4$입니다.
:::

:::counterexample[지표가 $p$로 나누어떨어져도 다른 원소로는 되는 경우]
가정은 소수 $p$만이 아니라 $\alpha$에도 달려 있습니다. 위에서 $p = 2$는 $\alpha = \sqrt{5}$로는 가정을 만족하지 않지만 $\alpha' = \frac{1 + \sqrt{5}}{2}$로는 만족합니다. 그러나 모든 $p$에 알맞은 $\alpha$가 있는 것은 아닙니다. (6)의 $q$에는 가정을 만족하게 하는 원시원이 $\mathcal{O}_K$에 하나도 없습니다.
:::

## 확인 질문

:::check[$g = X^3 - 2$와 $p = 31$에서 $\iota(31)\mathcal{O}_K$는 어떻게 분해되는가?]
$4^3 = 64 = 62 + 2$, $7^3 = 343 = 341 + 2$이므로 $4$와 $7$은 법 $31$로 근입니다. 세 근의 합은 $X^2$의 계수에서 $0$이므로 나머지 근은 $-11 \equiv 20$입니다. 서로 다른 근이 셋이므로 $31$은 완전히 갈라지고, 세 소 아이디얼은 $r = 4, 7, 20$에 대한 $\iota(31)\mathcal{O}_K + (\gamma - \iota(r))\mathcal{O}_K$입니다. 여기서도 $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$입니다.
:::

:::check[$g^{\rho}$가 $\mathbb{Z}_p$에서 근을 갖지 않으면 $\iota(p)\mathcal{O}_K$는 소 아이디얼인가?]
$n = 2$나 $n = 3$이면 그렇습니다. 그때는 근이 없는 것과 기약인 것이 같기 때문입니다. $n = 4$이면 아닐 수 있습니다. $g^{\rho}$가 두 이차 기약 다항식의 곱이면 근이 없지만, 소 아이디얼은 둘이고 잔류 차수는 모두 $2$입니다. 두 이차식이 같으면 소 아이디얼은 하나이고 분기 지수가 $2$입니다.
:::
