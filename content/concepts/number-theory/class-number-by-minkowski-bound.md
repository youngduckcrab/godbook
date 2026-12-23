---
title: 민코프스키 한계로 류군 구하기
title_en: Computing Class Groups with the Minkowski Bound
aliases: [민코프스키 한계로 류수 계산, 삼차체의 류수, 세제곱근 7을 붙인 체의 류군, computing class numbers, class group of a cubic field, class number of a pure cubic field]
kind: proposition
field: number-theory
msc: ["11R29", "11R16", "11R04"]
level: undergrad
summary: "민코프스키 한계 이하의 소수를 분해해 류군을 구한다. X³ − 3X + 1, X³ − 2, X³ − X − 3 의 근을 붙인 삼차체의 류수는 1 이고, X³ − 7 의 근을 붙인 삼차체의 류수는 3 이다. √−6 과 √10 을 붙인 이차 수체에서는 앞에서 구한 류수 2 를 다시 확인한다."
requires: [minkowski-bound, small-elements-in-ideals, class-group-of-a-number-field, norm-of-a-product-of-ideals, factorization-into-prime-ideals, primes-above-a-rational-prime, dedekind-factorization-theorem, factorization-of-primes-examples, norm-of-an-ideal, norm-and-trace-in-a-number-field, ring-of-integers-of-a-number-field, number-field, discriminant-of-a-number-field, discriminant-and-index, discriminant-of-a-power-basis, integral-basis, integral-basis-of-cubic-fields, signature-of-a-number-field, splitting-fields-in-complex-numbers, algebraic-integer, maximal-and-prime-ideals, ideal, product-of-finitely-many-ideals, principal-ideal-domain, unique-factorization-domain, gauss-lemma, irreducible-polynomial, prime-number, trigonometric-values-and-pi-estimates, quadratic-field, discriminant-of-quadratic-field, class-group-of-q-sqrt-minus-5, class-group-of-q-sqrt-minus-6, class-group-of-q-sqrt-10]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "7.3절 More About Computing Class Groups, Lemma 7.3.1 과 계산 순서 p.84, Example 7.3.4 p.85; 7.1절 The Class Group, Example 7.1.4 pp.78–79; 20장 Exercises, 연습 22 p.204"
    checked: original
    note: "이 항목의 계산 순서는 출처가 Lemma 7.3.1 뒤에 적은 순서와 같다. 출처는 민코프스키 한계 이하의 소수를 분해해 나오는 소 아이디얼을 모두 늘어놓고, 그 류가 생성하는 군을 찾는다. (4)의 두 체는 Example 7.3.4 와 Example 7.1.4 의 체이다. 출처는 √−6 의 체에서 두 소 아이디얼의 곱이 √−6 이 생성하는 아이디얼임을, √10 의 체에서 3 위의 두 소 아이디얼의 류가 같음을 보여 류수 2 를 얻는다. 연습 22 는 세제곱근 2 를 붙인 체에서 2, 3, 5 를 분해하라는 문제이고, (2)의 (ii)가 그 가운데 2 와 3 의 분해를 쓴다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, Computation of class numbers 절 alg-NT/classgrp.tex:661–834(ℚ(√−67) 의 명제와 증명 :672–707, ℚ(√−17) 의 명제와 증명 :773–819); 장 끝의 문제 :1135–1140"
    checked: original
    note: "소수의 분해로 류군을 구하는 이차 수체의 예들이다. ℚ(√−67) 에서는 한계 이하의 소수 2, 3, 5 가 모두 소 아이디얼을 생성해 류수가 1 이고, (2)의 (i)은 삼차체에서 같은 일이 생기는 예이다. ℚ(√−17) 에서는 노름이 2 와 3 인 소 아이디얼이 주 아이디얼이 아니라는 데서 시작해 류군이 위수 4 인 순환군임을 얻는다. 장 끝의 문제는 ℚ(√−31) 의 류군을 구하라는 것이고 힌트에 원소가 셋인 군이라고 적혀 있다. (3)의 류군도 원소가 셋이다."
  - ref: chen-napkin
    loc: "The ring of integers 장, Norms and traces 절, Example [Norm of a + b∛2 + c∛4] alg-NT/norm-trace.tex:83–94"
    checked: original
    note: "출처는 세제곱근 2 를 붙인 체에서 원소의 노름을 a³ + 2b³ + 4c³ − 6abc 로 적는다. (3)의 (ii)의 식은 2 를 7 로 바꾼 것이다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "16장 Computing the Ideal-Class Group in Quadratic Fields, Example 3 pp.92–94"
    checked: original
    note: "출처는 ℚ(√−23) 의 류수가 3 임을 보인다. 노름이 2 와 3 인 소 아이디얼이 주 아이디얼이 아니라는 것을 노름의 식으로 보이고, 노름이 6 인 원소로 두 소 아이디얼의 류를 잇는다. (3)은 삼차체에서 같은 두 가지 일을 한다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/ClassNumber.lean:145–183, isPrincipalIdealRing_of_isPrincipal_of_pow_le_of_mem_primesOver_of_mem_Icc"
    checked: original
    note: "민코프스키 한계 이하의 소수 p 마다, p 위의 소 아이디얼 가운데 p^f 가 한계 이하인 것이 모두 주 아이디얼이면 정수환이 주 아이디얼 정역이라는 정리이다. (2)의 세 경우가 이 꼴의 논법이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 원시원, 최소다항식은 [[number-field|수체]]의 것이고, 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], $\operatorname{Nm}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], 아이디얼의 노름 $[\mathcal{O}_K : I]$는 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 것이다. $\iota$, $\iota(\mathbb{Q})$와 $g^{\iota}$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이고, $\iota(\mathbb{Z})$는 [[algebraic-integer|대수적 정수]], $\iota(\mathbb{Z})[\gamma]$는 [[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (6)의 것이다. $\Delta_K$는 [[discriminant-of-a-number-field|수체의 판별식]], 매장의 유형은 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]], $\mathsf{B}_K$는 [[small-elements-in-ideals|아이디얼 안의 노름이 작은 원소]]의 것이고, 류군에 관해 쓸 때 $\mathsf{B}_K$를 민코프스키 한계라 한다([[minkowski-bound|민코프스키 한계]]). 류 $[I]$, 류군 $\operatorname{Cl}_K$, 류수 $|\operatorname{Cl}_K|$는 [[class-group-of-a-number-field|수체의 아이디얼 류군]]의 것이다. 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]], 주 아이디얼과 아이디얼의 합은 [[ideal|아이디얼]], 아이디얼의 거듭제곱은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것이고, 주 아이디얼 정역은 [[principal-ideal-domain|주 아이디얼 정역]], 유일 인수분해 정역은 [[unique-factorization-domain|유일 인수분해 정역]]의 것이다. 소수는 [[prime-number|소수]]이고, 소 아이디얼은 모두 $\{0\}$이 아닌 것만 말한다.

1. (정수를 뺀 원소) $K$가 차수가 $n$인 수체이고 $\gamma \in \mathcal{O}_K$가 $K$의 원시원이며, $\gamma$의 최소다항식이 $g^{\iota}$($g \in \mathbb{Z}[X]$는 모닉)라 하자. $r$은 정수이다.
   - (i) $\operatorname{Nm}_K(\gamma - \iota(r)) = (-1)^n g(r)$이다.
   - (ii) $|g(r)|$가 소수 $p$이면 $(\gamma - \iota(r))\mathcal{O}_K$는 노름이 $p$인 소 아이디얼이고, $\iota(p)\mathcal{O}_K + (\gamma - \iota(r))\mathcal{O}_K$와 같다.
2. (류수가 $1$인 삼차체) $g$가 아래의 다항식이고 $\gamma$가 $g^{\iota}$의 아무 복소수 근이며 $K = \iota(\mathbb{Q})(\gamma)$라 하자. 어느 경우에나 $K$는 차수가 $3$인 수체이고 $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이며 $|\operatorname{Cl}_K| = 1$이다. 따라서 $\mathcal{O}_K$는 주 아이디얼 정역이고 유일 인수분해 정역이다.
   - (i) $g = X^3 - 3X + 1$. 이때 $\mathsf{B}_K = 2$이고, $\iota(2)\mathcal{O}_K$는 노름이 $8$인 소 아이디얼이다.
   - (ii) $g = X^3 - 2$. 이때 $\mathsf{B}_K < 4$이고, 노름이 $4$보다 작은 소 아이디얼은 노름이 $2$인 $\gamma\mathcal{O}_K$와 노름이 $3$인 $(\gamma + 1)\mathcal{O}_K$뿐이다.
   - (iii) $g = X^3 - X - 3$. 이때 $\Delta_K = -239$이고 매장의 유형은 $(1, 1)$이며 $\mathsf{B}_K < 5$이다. 노름이 $5$보다 작은 소 아이디얼은 $\gamma\mathcal{O}_K$, $(\gamma - 1)\mathcal{O}_K$, $(\gamma + 1)\mathcal{O}_K$ 셋뿐이고, 이 셋은 서로 다르며 노름은 모두 $3$이다.
3. (류수가 $3$인 삼차체) $\gamma$가 $X^3 - 7$을 옮긴 다항식의 아무 복소수 근이고 $K = \iota(\mathbb{Q})(\gamma)$라 하자.
   - (i) $K$는 차수가 $3$인 수체이고 $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이며, $\Delta_K = -1323$이고 매장의 유형은 $(1, 1)$이다. $\mathsf{B}_K < 11$이다.
   - (ii) $a, b, c$가 정수이고 $\alpha = \iota(a) + \iota(b)\gamma + \iota(c)\gamma^2$이면
     $$
     \begin{aligned}
     \operatorname{Nm}_K(\alpha) = {}& a^3 + 7b^3 + 49c^3 \\
     &- 21abc
     \end{aligned}
     $$
     이다. $\mathcal{O}_K$에는 노름의 절댓값이 $2, 3, 4, 5$ 가운데 하나인 원소가 없다.
   - (iii) (노름이 작은 소 아이디얼)
     $$
     \begin{aligned}
     P_2 &= \iota(2)\mathcal{O}_K \\
     &\quad + (\gamma - 1)\mathcal{O}_K, \\
     Q &= \iota(2)\mathcal{O}_K \\
     &\quad + (\gamma^2 + \gamma + 1)\mathcal{O}_K, \\
     P_3 &= \iota(3)\mathcal{O}_K \\
     &\quad + (\gamma - 1)\mathcal{O}_K, \\
     P_5 &= \iota(5)\mathcal{O}_K \\
     &\quad + (\gamma - \iota(3))\mathcal{O}_K
     \end{aligned}
     $$
     라 하자. 노름이 $11$보다 작은 소 아이디얼은 $P_2$, $Q$, $P_3$, $P_5$, $\gamma\mathcal{O}_K$ 다섯뿐이고, 그 노름은 차례로 $2, 4, 3, 5, 7$이다.
   - (iv) 다음이 성립한다.
     $$
     \begin{aligned}
     P_2\,Q &= \iota(2)\mathcal{O}_K, \\
     P_2\,P_3 &= (\gamma - 1)\mathcal{O}_K, \\
     P_2^{\,3} &= (\gamma + 1)\mathcal{O}_K, \\
     P_2^{\,2}\,P_5 &= (\gamma - \iota(3))\mathcal{O}_K
     \end{aligned}
     $$
   - (v) $\operatorname{Cl}_K = \{[\mathcal{O}_K], [P_2], [P_2]^2\}$이고 이 셋은 서로 다르다. $[P_5] = [P_2]$이고 $[Q] = [P_3] = [P_2]^2$이다. 따라서 $|\operatorname{Cl}_K| = 3$이고, $\mathcal{O}_K$는 주 아이디얼 정역도 유일 인수분해 정역도 아니다.
4. (이차 수체 둘) $\sqrt{d}$와 $\iota(\mathbb{Q})(\sqrt{d})$는 [[quadratic-field|이차 수체]]의 것이다.
   - (i) $K = \iota(\mathbb{Q})(\sqrt{-6})$이면 $3 < \mathsf{B}_K < 4$이다. 노름이 $\mathsf{B}_K$ 이하인 소 아이디얼은 노름이 $2$인 $\iota(2)\mathcal{O}_K + \sqrt{-6}\,\mathcal{O}_K$와 노름이 $3$인 $\iota(3)\mathcal{O}_K + \sqrt{-6}\,\mathcal{O}_K$뿐이다. 두 아이디얼의 류는 같고 항등원이 아니며, $|\operatorname{Cl}_K| = 2$이다.
   - (ii) $K = \iota(\mathbb{Q})(\sqrt{10})$이면 $\mathsf{B}_K = \sqrt{10}$이다. 노름이 $\mathsf{B}_K$ 이하인 소 아이디얼은 셋이고 그 노름은 $2, 3, 3$이다. 세 아이디얼의 류는 모두 같고 항등원이 아니며, $|\operatorname{Cl}_K| = 2$이다.
:::

:::english
Number fields and their degrees, primitive elements, minimal polynomials, the ring of integers $\mathcal{O}_K$, the norm $\operatorname{Nm}_K$, and the norm $[\mathcal{O}_K : I]$ of an ideal are as in the corresponding entries. So are $\iota$, $\iota(\mathbb{Q})$, $g^{\iota}$, $\iota(\mathbb{Z})$ and $\iota(\mathbb{Z})[\gamma]$. The discriminant $\Delta_K$, the signature, and the number $\mathsf{B}_K$ are as in the corresponding entries, and $\mathsf{B}_K$ is called the Minkowski bound when it is used for the class group. The class $[I]$, the class group $\operatorname{Cl}_K$ and the class number $|\operatorname{Cl}_K|$ are those of the entry on the class group of a number field. Prime ideals, principal ideals, sums and powers of ideals, principal ideal domains and unique factorization domains are as in the corresponding entries. Prime numbers are as in the corresponding entry, and all prime ideals mentioned are different from $\{0\}$.

1. (Subtracting an integer) Let $K$ be a number field of degree $n$, let $\gamma \in \mathcal{O}_K$ be a primitive element of $K$, and let $g^{\iota}$ be its minimal polynomial, where $g \in \mathbb{Z}[X]$ is monic. Let $r$ be an integer.
   - (i) $\operatorname{Nm}_K(\gamma - \iota(r)) = (-1)^n g(r)$.
   - (ii) If $|g(r)|$ is a prime number $p$, then $(\gamma - \iota(r))\mathcal{O}_K$ is a prime ideal of norm $p$, and it equals $\iota(p)\mathcal{O}_K + (\gamma - \iota(r))\mathcal{O}_K$.
2. (Cubic fields of class number $1$) Let $g$ be one of the polynomials below, let $\gamma$ be any complex root of $g^{\iota}$, and let $K = \iota(\mathbb{Q})(\gamma)$. In every case $K$ is a number field of degree $3$, $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$, and $|\operatorname{Cl}_K| = 1$. Hence $\mathcal{O}_K$ is a principal ideal domain and a unique factorization domain.
   - (i) $g = X^3 - 3X + 1$. Here $\mathsf{B}_K = 2$, and $\iota(2)\mathcal{O}_K$ is a prime ideal of norm $8$.
   - (ii) $g = X^3 - 2$. Here $\mathsf{B}_K < 4$, and the only prime ideals of norm less than $4$ are $\gamma\mathcal{O}_K$, of norm $2$, and $(\gamma + 1)\mathcal{O}_K$, of norm $3$.
   - (iii) $g = X^3 - X - 3$. Here $\Delta_K = -239$, the signature is $(1, 1)$, and $\mathsf{B}_K < 5$. The only prime ideals of norm less than $5$ are $\gamma\mathcal{O}_K$, $(\gamma - 1)\mathcal{O}_K$ and $(\gamma + 1)\mathcal{O}_K$; these three are distinct and all have norm $3$.
3. (A cubic field of class number $3$) Let $\gamma$ be any complex root of the polynomial obtained from $X^3 - 7$, and let $K = \iota(\mathbb{Q})(\gamma)$.
   - (i) $K$ is a number field of degree $3$, $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$, $\Delta_K = -1323$, and the signature is $(1, 1)$. Moreover $\mathsf{B}_K < 11$.
   - (ii) If $a, b, c$ are integers and $\alpha = \iota(a) + \iota(b)\gamma + \iota(c)\gamma^2$, then
     $$
     \begin{aligned}
     \operatorname{Nm}_K(\alpha) = {}& a^3 + 7b^3 + 49c^3 \\
     &- 21abc.
     \end{aligned}
     $$
     No element of $\mathcal{O}_K$ has a norm whose absolute value is one of $2, 3, 4, 5$.
   - (iii) (Prime ideals of small norm) Let
     $$
     \begin{aligned}
     P_2 &= \iota(2)\mathcal{O}_K \\
     &\quad + (\gamma - 1)\mathcal{O}_K, \\
     Q &= \iota(2)\mathcal{O}_K \\
     &\quad + (\gamma^2 + \gamma + 1)\mathcal{O}_K, \\
     P_3 &= \iota(3)\mathcal{O}_K \\
     &\quad + (\gamma - 1)\mathcal{O}_K, \\
     P_5 &= \iota(5)\mathcal{O}_K \\
     &\quad + (\gamma - \iota(3))\mathcal{O}_K
     \end{aligned}
     $$
     The only prime ideals of norm less than $11$ are the five ideals $P_2$, $Q$, $P_3$, $P_5$ and $\gamma\mathcal{O}_K$, and their norms are $2, 4, 3, 5, 7$ in this order.
   - (iv) The following hold.
     $$
     \begin{aligned}
     P_2\,Q &= \iota(2)\mathcal{O}_K, \\
     P_2\,P_3 &= (\gamma - 1)\mathcal{O}_K, \\
     P_2^{\,3} &= (\gamma + 1)\mathcal{O}_K, \\
     P_2^{\,2}\,P_5 &= (\gamma - \iota(3))\mathcal{O}_K
     \end{aligned}
     $$
   - (v) $\operatorname{Cl}_K = \{[\mathcal{O}_K], [P_2], [P_2]^2\}$, and these three are distinct. Also $[P_5] = [P_2]$ and $[Q] = [P_3] = [P_2]^2$. Hence $|\operatorname{Cl}_K| = 3$, and $\mathcal{O}_K$ is neither a principal ideal domain nor a unique factorization domain.
4. (Two quadratic fields) Here $\sqrt{d}$ and $\iota(\mathbb{Q})(\sqrt{d})$ are as in the entry on quadratic fields.
   - (i) If $K = \iota(\mathbb{Q})(\sqrt{-6})$, then $3 < \mathsf{B}_K < 4$. The only prime ideals of norm at most $\mathsf{B}_K$ are $\iota(2)\mathcal{O}_K + \sqrt{-6}\,\mathcal{O}_K$, of norm $2$, and $\iota(3)\mathcal{O}_K + \sqrt{-6}\,\mathcal{O}_K$, of norm $3$. Their classes are equal and different from the identity, and $|\operatorname{Cl}_K| = 2$.
   - (ii) If $K = \iota(\mathbb{Q})(\sqrt{10})$, then $\mathsf{B}_K = \sqrt{10}$. There are exactly three prime ideals of norm at most $\mathsf{B}_K$, and their norms are $2, 3, 3$. The classes of the three are all equal and different from the identity, and $|\operatorname{Cl}_K| = 2$.
:::

## 직관

류군을 구하는 일은 네 단계로 나뉩니다. 정수 기저와 판별식을 구하고, 민코프스키 한계 $\mathsf{B}_K$를 어림하고, 그 이하의 소수를 분해해 노름이 작은 소 아이디얼을 모두 찾고, 끝으로 그 류들 사이의 관계를 찾습니다. 앞의 세 단계는 정해진 계산입니다. 한계는 넉넉하게 어림해도 됩니다. 필요한 것보다 소 아이디얼을 몇 개 더 살펴보게 될 뿐입니다.

마지막 단계에서는 노름이 작은 원소가 일을 합니다. 원소 $\beta$의 노름을 소인수분해하면 주 아이디얼 $\beta\mathcal{O}_K$에 어떤 소 아이디얼이 들어 있는지 거의 드러납니다. 노름의 절댓값이 소수이면 그 소 아이디얼이 바로 주 아이디얼이고, 소수 몇 개의 곱이면 그 소 아이디얼들의 류 사이의 관계식이 하나 나옵니다. $\gamma$에서 정수 $r$을 뺀 원소의 노름은 $g(r)$이나 $-g(r)$이므로, $g$에 작은 정수를 넣어 보는 것이 가장 쉬운 시작입니다.

관계식은 류군이 얼마나 작은지를 말해 줍니다. 류수가 $1$보다 크다고 말하려면 다른 근거가 있어야 합니다. 어떤 소 아이디얼이 주 아이디얼이 아니라는 것을 증명해야 하고, 그러려면 노름이 그 값인 원소가 없다는 것을 보이면 됩니다. (3)의 체에서는 정수환의 원소의 노름을 $7$로 나눈 나머지가 어떤 세제곱수의 나머지와 같습니다. 세제곱수를 $7$로 나눈 나머지는 $0, 1, 6$뿐이어서 $2, 3, 4, 5$는 나올 수 없고, 부호를 바꾼 수도 마찬가지입니다.

## 증명

:::idea
(1)은 노름이 매장의 값의 곱이라는 것과, 노름이 소수인 아이디얼이 소 아이디얼이라는 것이다. (2)는 한계보다 노름이 작은 소 아이디얼마다 생성원을 찾는다. (3)은 노름이 작은 원소 넷을 소 아이디얼로 분해해 관계를 얻고, 노름의 식을 법 $7$로 보아 $P_2$가 주 아이디얼이 아님을 보인다. (4)는 이차 수체에서 이미 구한 류군에 한계를 맞추어 본 것이다.
:::

:::hint
$\gamma^3 = \gamma + 3$이면 $\gamma(\gamma - 1)(\gamma + 1)$은 얼마인가?
:::

:::hint
(3)에서 $\gamma - 1$, $\gamma + 1$, $\gamma - 3$의 노름은 $6$, $8$, $-20$ 또는 그 부호를 바꾼 수이다. $X + 1$은 법 $2$로 $X^2 + X + 1$의 배수인가?
:::

:::proof
**(1)** (i) $\iota(r)$은 매장으로 움직이지 않으므로 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 (1)에 의해 $\iota(\operatorname{Nm}_K(\gamma - \iota(r)))$는 매장 $\sigma$ 전체에 걸친 $\sigma(\gamma) - \iota(r)$의 곱이다. 매장은 $n$개이고 같은 항목의 (5)의 (i)에 의해 $\prod_{\sigma} (X - \sigma(\gamma)) = g^{\iota}$이므로, 이 곱은 $(-1)^n g^{\iota}(\iota(r)) = \iota((-1)^n g(r))$이다.

(ii) $I = (\gamma - \iota(r))\mathcal{O}_K$라 하자. (i)과 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 (2)의 (ii)에 의해 $[\mathcal{O}_K : I] = |g(r)| = p$이다. 그 항목의 (6)의 (ii)에 의해 $I$는 소 아이디얼이고, (4)의 (i)에 의해 $\iota(p) \in I$이다. 따라서 $\iota(p)\mathcal{O}_K + I = I$이다.

**노름이 작은 소 아이디얼을 찾는 법** $K$가 수체이고 $T$가 실수라 하자. 노름이 $T$보다 작은 소 아이디얼 $P$에 대하여 $P$ 아래의 소수를 $p$라 하면, [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]]의 (2)에 의해 $P$의 노름은 $p^{f_P}$이고 $f_P \ge 1$이므로 $p < T$이다. 그러므로 $T$보다 작은 소수 $p$마다 아래의 소수가 $p$인 소 아이디얼을 모두 찾고 그 노름을 보면 된다. (2)와 (3)에서는 $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이므로 모든 소수에 [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기]]를 쓸 수 있다(그 항목의 (5)). $\mathbb{Z}_p[X]$에서 정수 계수로 적은 식은 법 $p$로 줄인 것을 뜻한다. $\mathbb{Z}_p$ 위의 차수가 $2$나 $3$인 다항식은 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $\mathbb{Z}_p$에 근이 없으면 기약이다. 또 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $3 < \pi < \frac{16}{5}$이다.

차수가 $3$일 때 $\frac{3!}{3^3} = \frac{2}{9}$이므로 $\mathsf{B}_K$는 유형이 $(3, 0)$이면 $\frac{2}{9}\sqrt{|\Delta_K|}$이고, $(1, 1)$이면
$$
\begin{aligned}
\mathsf{B}_K &= \frac{8}{9\pi}\sqrt{|\Delta_K|} \\
&< \frac{8}{27}\sqrt{|\Delta_K|}
\end{aligned}
$$
이다.

**(2)** 세 경우 모두 노름이 $\mathsf{B}_K$ 이하인 소 아이디얼이 주 아이디얼임을 보이면 [[minkowski-bound|민코프스키 한계]]의 (3)에 의해 류수가 $1$이고 마지막 문장도 나온다.

(i) [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (5)에 의해 $K$의 차수는 $3$이고 $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이며, $\Delta_K = 81$이고 유형은 $(3, 0)$이다. 따라서 $\mathsf{B}_K = \frac{2}{9} \cdot 9 = 2$이다. $g(0) = 1$, $g(1) = -1$은 홀수이므로 $g$는 $\mathbb{Z}_2$ 위에서 기약이고, 최소다항식으로 소수를 분해하기의 (4)의 (iii)에 의해 $\iota(2)\mathcal{O}_K$는 소 아이디얼이다. 그 노름은 $2^3 = 8$이다. 노름이 $2$ 이하인 소 아이디얼이 있다면 그 아래의 소수는 $2$이고, 그런 소 아이디얼은 노름이 $8$인 $\iota(2)\mathcal{O}_K$뿐이다. 그러므로 노름이 $2$ 이하인 소 아이디얼은 없다.

(ii) 삼차체의 정수 기저의 (3)에 의해 $K$의 차수는 $3$이고 $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이며, $\Delta_K = -108$이고 유형은 $(1, 1)$이다. $108 < 10.4^2 = 108.16$이므로 $\mathsf{B}_K < \frac{83.2}{27} < 4$이다. $4$보다 작은 소수는 $2$와 $3$이고, [[factorization-of-primes-examples|삼차체에서 소수를 분해한 예]]의 (2)의 (i)과 (ii)에 의해 그 위의 소 아이디얼은 $\gamma\mathcal{O}_K$와 $(\gamma + 1)\mathcal{O}_K$ 하나씩이며 노름은 $2$와 $3$이다. 둘 다 주 아이디얼이다.

(iii) $g$의 유리수 근은 [[gauss-lemma|가우스 보조정리]]의 (3)에 의해 $\pm 1$, $\pm 3$ 가운데 있다. $g(1) = g(-1) = -3$, $g(3) = 21$, $g(-3) = -27$이므로 근이 없고, 기약 다항식의 (5)에 의해 $g$는 $\mathbb{Q}$ 위에서 기약이다. ℂ 안의 분해체의 (2)의 (ii)에 의해 $g^{\iota}$는 $\iota(\mathbb{Q})$ 위에서 기약이므로 $\gamma$의 최소다항식이며, $K$는 차수가 $3$인 수체이고 $\gamma$는 $\mathcal{O}_K$에 속하는 원시원이다. 거듭제곱 기저의 판별식의 (5)의 (iii)에 의해 $1, \gamma, \gamma^2$의 판별식은
$$
-4(-1)^3 - 27(-3)^2 = -239
$$
이다. $239 < 16^2$이고 $239$는 $2, 3, 5, 7, 11, 13$으로 나누어떨어지지 않으므로 소수이다. [[discriminant-and-index|판별식과 지표]]의 (3)에 의해 $1, \gamma, \gamma^2$은 정수 기저([[integral-basis|정수 기저의 존재]])이고 $\Delta_K = -239$이며, $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이다. $\Delta_K < 0$이므로 매장의 유형과 판별식의 부호의 (1)과 (3)에 의해 유형은 $(1, 1)$이다. $239 < 15.5^2 = 240.25$이므로 $\mathsf{B}_K < \frac{124}{27} < 5$이다.

$5$보다 작은 소수는 $2$와 $3$이다. $g(0) = g(1) = -3$은 홀수이므로 $g$는 $\mathbb{Z}_2$ 위에서 기약이고, $2$ 위의 소 아이디얼은 노름이 $8$인 $\iota(2)\mathcal{O}_K$뿐이다. $\mathbb{Z}_3[X]$에서는 $g = X^3 - X = X(X - 1)(X + 1)$이다. 최소다항식으로 소수를 분해하기의 (2)와 (3)에 의해 $3$ 위의 소 아이디얼은 서로 다른 셋이고 노름은 모두 $3$이며, 그 항목의 (4)의 (iv)에 의해 $\iota(3)\mathcal{O}_K + (\gamma - \iota(r))\mathcal{O}_K$($r = 0, 1, -1$)이다. $g(0) = g(1) = g(-1) = -3$이므로 (1)의 (ii)에 의해 이 셋은 차례로 $\gamma\mathcal{O}_K$, $(\gamma - 1)\mathcal{O}_K$, $(\gamma + 1)\mathcal{O}_K$이다. 모두 주 아이디얼이다.

**(3)** $g = X^3 - 7$이다.

(i) 삼차체의 정수 기저의 (1)을 $p = 7$에 쓰면 $K$는 차수가 $3$인 수체이고 $\gamma \in \mathcal{O}_K$이며 $g^{\iota}$는 $\gamma$의 최소다항식이고, $m = [\mathcal{O}_K : \iota(\mathbb{Z})[\gamma]]$은 $7$로 나누어떨어지지 않는다. $1, \gamma, \gamma^2$의 판별식은 거듭제곱 기저의 판별식의 (5)의 (iii)에 의해 $-27 \cdot 7^2 = -1323 = -3^3 \cdot 7^2$이다. 판별식과 지표의 (3)에 의해 $m$을 나누는 소수는 제곱이 $1323$을 나누므로 $3$이나 $7$이다. $\gamma - 1$은
$$
\begin{aligned}
&(X + 1)^3 - 7 \\
&\quad = X^3 + 3X^2 + 3X - 6
\end{aligned}
$$
을 옮긴 다항식의 근이고 $K = \iota(\mathbb{Q})(\gamma - 1)$이다. $9 \nmid 6$이므로 삼차체의 정수 기저의 (1)에 의해 $3$은 $[\mathcal{O}_K : \iota(\mathbb{Z})[\gamma - 1]]$을 나누지 않는다. $\gamma$와 $\gamma - 1$은 서로의 정수 계수 다항식의 값이므로 $\iota(\mathbb{Z})[\gamma - 1] = \iota(\mathbb{Z})[\gamma]$이고, 따라서 $3 \nmid m$이다. 그러므로 $m = 1$이고, 판별식과 지표의 (2)에 의해 $1, \gamma, \gamma^2$은 정수 기저이며 $\Delta_K = -1323$이다. $\Delta_K < 0$이므로 유형은 $(1, 1)$이다. $1323 < 36.4^2 = 1324.96$이므로 $\mathsf{B}_K < \frac{291.2}{27} < 11$이다.

(ii) $\gamma^3 = \iota(7)$이므로
$$
\begin{aligned}
\alpha\gamma &= \iota(7c) + \iota(a)\gamma + \iota(b)\gamma^2, \\
\alpha\gamma^2 &= \iota(7b) + \iota(7c)\gamma + \iota(a)\gamma^2
\end{aligned}
$$
이다. 따라서 $1, \gamma, \gamma^2$에 관한 $\alpha$의 곱셈 사상의 행렬식은
$$
\begin{aligned}
&\det \begin{pmatrix} a & 7c & 7b \\ b & a & 7c \\ c & b & a \end{pmatrix} \\
&\quad = a(a^2 - 7bc) - 7c(ab - 7c^2) \\
&\qquad + 7b(b^2 - ac) \\
&\quad = a^3 + 7b^3 + 49c^3 - 21abc
\end{aligned}
$$
를 $\iota$로 옮긴 것이고, 노름의 정의에 의해 주장한 식이 나온다. (i)에 의해 $\mathcal{O}_K$의 모든 원소가 이 꼴이고, 그 노름은 법 $7$로 $a^3$과 합동이다. $a$가 법 $7$로 $0, 1, 2, 3, 4, 5, 6$과 합동이면 $a^3$은 차례로 $0, 1, 1, 6, 1, 6, 6$과 합동이다. 그러므로 노름은 법 $7$로 $0, 1, 6$ 가운데 하나와 합동이다. $2, 3, 4, 5$와 $-2, -3, -4, -5$는 어느 것도 그렇지 않다.

(iii) $11$보다 작은 소수는 $2, 3, 5, 7$이다. 최소다항식으로 소수를 분해하기의 (2)와 (3)을 쓴다.

$\mathbb{Z}_2[X]$에서 $g = X^3 - 1 = (X - 1)(X^2 + X + 1)$이고, $X^2 + X + 1$의 $0$과 $1$에서의 값은 $1$과 $3$이므로 이차 인수는 기약이다. $2$ 위의 소 아이디얼은 노름이 $2$인 $P_2$와 노름이 $4$인 $Q$이고 $\iota(2)\mathcal{O}_K = P_2\,Q$이다.

$\mathbb{Z}_3[X]$에서 $g = X^3 - 1 = (X - 1)^3$이므로 $3$ 위의 소 아이디얼은 노름이 $3$인 $P_3$뿐이다.

$\mathbb{Z}_5[X]$에서
$$
\begin{aligned}
&(X - 3)(X^2 + 3X + 4) \\
&\quad = X^3 - 5X - 12 = X^3 - 7
\end{aligned}
$$
이다. $X^2 + 3X + 4$의 $0, 1, 2, 3, 4$에서의 값 $4, 8, 14, 22, 32$는 $5$의 배수가 아니므로 이차 인수는 기약이다. $5$ 위의 소 아이디얼은 노름이 $5$인 $P_5$와 노름이 $25$인 것 하나이다.

$\mathbb{Z}_7[X]$에서 $g = X^3$이므로 $7$ 위의 소 아이디얼은 노름이 $7$인 것 하나이고, $g(0) = -7$이므로 (1)의 (ii)에 의해 $\gamma\mathcal{O}_K$이다.

(iv) 첫째 식은 (iii)에서 보았다. $\beta \in \mathcal{O}_K$가 $0$이 아니면 [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]의 (1)에 의해 $\beta\mathcal{O}_K$는 소 아이디얼의 곱이다. [[norm-of-a-product-of-ideals|수체의 아이디얼의 노름의 곱셈성]]의 (2)에 의해 그 노름 $|\operatorname{Nm}_K(\beta)|$는 인수의 노름의 곱이다. 인수의 노름은 저마다 그 아래의 소수의 거듭제곱이다.

(1)의 (i)에 의해 $\gamma - 1$의 노름의 절댓값은 $|g(1)| = 6$이다. 인수 가운데 $2$ 위의 것의 노름의 곱은 $2$이고 $3$ 위의 것의 노름의 곱은 $3$이며 다른 소수 위의 것은 없다. 따라서 인수는 $P_2$와 $P_3$ 하나씩이다.

$\gamma + 1$의 노름의 절댓값은 $|g(-1)| = 8$이므로 인수는 모두 $P_2$이거나 $Q$이다. $X^2 + X + 1$은 $\mathbb{Z}_2[X]$에서 일차식 $X + 1$을 나누지 않으므로, 최소다항식으로 소수를 분해하기의 (2)에 의해 $\gamma + 1 \notin Q$이다. 인수는 $(\gamma + 1)\mathcal{O}_K$를 포함하므로 $Q$는 인수가 아니고, 인수는 모두 $P_2$이다. 노름의 곱이 $8 = 2^3$이므로 $(\gamma + 1)\mathcal{O}_K = P_2^{\,3}$이다.

$\gamma - \iota(3)$의 노름의 절댓값은 $|g(3)| = 20$이다. 인수 가운데 $5$ 위의 것의 노름의 곱은 $5$이므로 그것은 $P_5$ 하나이다. $2$ 위의 것의 노름의 곱은 $4$이다. $\mathbb{Z}_2[X]$에서 $X - 3 = X + 1$이므로 앞에서와 같이 $\gamma - \iota(3) \notin Q$이고, $2$ 위의 인수는 $P_2$ 둘이다. 따라서 $(\gamma - \iota(3))\mathcal{O}_K = P_2^{\,2}\,P_5$이다.

(v) 수체의 아이디얼 류군의 (2)에 의해 주 아이디얼의 류는 항등원이므로, (iv)에서
$$
\begin{aligned}
[Q] = [P_3] &= [P_2]^{-1}, \\
[P_2]^3 &= [\mathcal{O}_K], \\
[P_5] &= [P_2]^{-2}
\end{aligned}
$$
이다. $[P_2]^3$이 항등원이므로 $[P_2]^{-1} = [P_2]^2$이고 $[P_2]^{-2} = [P_2]$이다. $\mathsf{B}_K < 11$이므로 노름이 $\mathsf{B}_K$ 이하인 소 아이디얼은 (iii)의 다섯 가운데 있고, 민코프스키 한계의 (2)의 (i)에 의해 $\operatorname{Cl}_K$의 모든 원소는 이들의 류의 곱, 곧 $[P_2]$의 거듭제곱이다. 따라서 $\operatorname{Cl}_K = \{[\mathcal{O}_K], [P_2], [P_2]^2\}$이다.

$P_2$가 주 아이디얼 $\beta\mathcal{O}_K$라면 $|\operatorname{Nm}_K(\beta)| = 2$이고, 이것은 (ii)와 어긋난다. 따라서 $[P_2] \ne [\mathcal{O}_K]$이다. $[P_2]^2 = [\mathcal{O}_K]$이거나 $[P_2]^2 = [P_2]$라면 각각 $[P_2]^3 = [\mathcal{O}_K]$와 함께, 또는 바로 $[P_2] = [\mathcal{O}_K]$를 얻어 어긋난다. 그러므로 셋은 서로 다르고 $|\operatorname{Cl}_K| = 3$이다. 끝 문장은 수체의 아이디얼의 노름의 곱셈성의 (5)이다.

**(4)** 이차 수체의 류군은 수체의 아이디얼 류군의 (7)에 의해 이차 수체의 정수환의 류군과 같고, 아이디얼의 노름도 정수환의 아이디얼과 노름의 (8)에 의해 같다. [[discriminant-of-quadratic-field|이차 수체의 판별식]]은 $d = -6$일 때 $-24$, $d = 10$일 때 $40$이다.

(i) 아이디얼 안의 노름이 작은 원소의 (4)의 (ii)에 의해 $\mathsf{B}_K = \frac{2}{\pi}\sqrt{24}$이다. $4.8^2 = 23.04 < 24 < 25$이므로
$$
\begin{aligned}
3 = \frac{2 \cdot 5}{16} \cdot 4.8 &< \mathsf{B}_K \\
&< \frac{2}{3} \cdot 5 < 4
\end{aligned}
$$
이다. [[class-group-of-q-sqrt-minus-6|√−6 을 붙인 정수환의 류군]]의 (1)에 의해 노름이 $2\sqrt{6}$ 이하인 소 아이디얼은 주장의 두 아이디얼뿐이고 노름은 $2$와 $3$이다. $4 < 2\sqrt{6}$이므로 노름이 $\mathsf{B}_K$ 이하인 것도 이 둘뿐이다. 류에 관한 것은 그 항목의 (4)이다.

(ii) 같은 진술에 의해 $\mathsf{B}_K = \frac{1}{2}\sqrt{40} = \sqrt{10}$이다. 나머지는 [[class-group-of-q-sqrt-10|√10 을 붙인 정수환의 류군]]의 (1)과 (4)이다.
:::

## 예시와 반례

:::example[류군을 구하는 차례를 다른 체에서 따라 하기]
$X^3 - 4X - 1$을 옮긴 다항식의 근 $\gamma$를 붙인 체 $K$의 류수도 $1$입니다. 이 다항식 $g$의 $1$과 $-1$에서의 값은 $-4$와 $2$이므로 유리수 근이 없고 기약입니다. 판별식은 $256 - 27 = 229$이고, $229 < 16^2$이며 $2, 3, 5, 7, 11, 13$으로 나누어떨어지지 않아 소수입니다. 그래서 $1, \gamma, \gamma^2$이 정수 기저이고 $\Delta_K = 229$입니다. 판별식이 양수이므로 유형은 $(3, 0)$이고, $229 < 15.2^2 = 231.04$이므로 $\mathsf{B}_K < \frac{2}{9} \cdot 15.2 < 4$입니다.

법 $2$로 $g = (X + 1)(X^2 + X + 1)$이므로 $2$ 위의 소 아이디얼은 노름이 $2$인 것과 $4$인 것 하나씩입니다. 노름이 $4$인 것은 살펴볼 필요가 없고, 노름이 $2$인 것은 $g(-1) = 2$이므로 $(\gamma + 1)\mathcal{O}_K$입니다. $g(0) = -1$, $g(1) = -4$, $g(2) = -1$은 $3$의 배수가 아니므로 $3$ 위의 소 아이디얼은 노름이 $27$인 $\iota(3)\mathcal{O}_K$뿐입니다. 노름이 $\mathsf{B}_K$ 이하인 소 아이디얼은 주 아이디얼 하나이고, 류수는 $1$입니다.
:::

:::example[류수가 1 인 것에서 나오는 생성원]
(2)의 (ii)의 체에서 $5$ 위의 소 아이디얼 $P = \iota(5)\mathcal{O}_K + (\gamma - \iota(3))\mathcal{O}_K$의 노름은 $5$입니다. $g(r) = r^3 - 2$가 $5$나 $-5$가 되는 정수 $r$은 없으므로 이 $\gamma$에 (1)의 (ii)를 써서는 생성원을 찾을 수 없습니다. 그러나 류수가 $1$이므로 생성원은 반드시 있습니다. $\gamma^2 + 1$이 그것입니다. 법 $5$로 $3^2 + 1 = 10$은 $0$이므로 $\gamma^2 + 1 \in P$입니다. 또 $1, \gamma, \gamma^2$에 $\gamma^2 + 1$을 곱하면 $\gamma^2 + 1$, $\gamma + 2$, $\gamma^2 + 2\gamma$이고, 계수의 행렬식은 $5$이므로 $\gamma^2 + 1$의 노름은 $5$입니다. $(\gamma^2 + 1)\mathcal{O}_K$는 $P$에 포함되고 노름이 같으므로 둘은 같습니다.
:::

:::counterexample[한계의 크기로 류수를 견주면]
민코프스키 한계는 살펴볼 범위이지 류수의 크기가 아닙니다. $K = \iota(\mathbb{Q})(\sqrt{-5})$에서는 $\mathsf{B}_K = \frac{2}{\pi}\sqrt{20} < \frac{2}{3} \cdot 4.5 = 3$이지만 류수가 $2$입니다([[class-group-of-q-sqrt-minus-5|√−5 를 붙인 정수환의 류군]]의 (3)). (2)의 (iii)의 체에서는 $15.4^2 = 237.16 < 239$이고 $\pi < \frac{16}{5}$이므로 $\mathsf{B}_K > \frac{8 \cdot 5}{9 \cdot 16} \cdot 15.4 > 4$이지만 류수가 $1$입니다. 노름이 한계 이하인 소 아이디얼의 개수도 앞의 체에서는 하나(노름이 $3$인 둘은 한계를 넘습니다), 뒤의 체에서는 셋입니다. 류수를 정하는 것은 그 소 아이디얼들이 주 아이디얼인지, 류 사이에 어떤 관계가 있는지입니다.
:::

:::counterexample[7 을 5 로 바꾸면 같은 논법이 통할까]
(3)의 (ii)는 $7$을 법으로 한 세제곱수가 적다는 데 기댑니다. $X^3 - 5$의 근을 붙인 체에서도 정수 $a, b, c$로 쓴 원소의 노름은 법 $5$로 $a^3$과 합동입니다. 그러나 $0, 1, 2, 3, 4$의 세제곱을 $5$로 나눈 나머지는 $0, 1, 3, 2, 4$로 모든 나머지가 나옵니다. 이 합동식은 어떤 노름도 물리치지 못합니다. 이것은 논법이 통하지 않는다는 말일 뿐이고, 류수가 $1$이라는 말도 $1$이 아니라는 말도 아닙니다.
:::

## 확인 질문

:::check[(3)의 체에서 P₅Q 는 주 아이디얼일까요? 그렇다면 생성원은 무엇일까요?]
$[P_5][Q] = [P_2][P_2]^2 = [P_2]^3$은 항등원이므로 주 아이디얼입니다. 생성원의 노름의 절댓값은 $5 \cdot 4 = 20$이어야 합니다. (ii)의 식에 $a = 1$, $b = 1$, $c = -1$을 넣으면 $1 + 7 - 49 + 21 = -20$입니다. $\beta = 1 + \gamma - \gamma^2$은 법 $2$로 $X^2 + X + 1$이 되므로 $Q$에 들고, 법 $5$로 $1 + 3 - 9 = -5$가 $0$이므로 $P_5$에도 듭니다. 그래서 $\beta\mathcal{O}_K$의 분해에는 $P_5$와 $Q$가 나오고, 노름을 견주면 다른 인수는 없습니다. 따라서 $P_5\,Q = \beta\mathcal{O}_K$입니다.
:::

:::check[생성원을 열심히 찾았는데 나오지 않으면 그 아이디얼은 주 아이디얼이 아니라고 해도 될까요?]
안 됩니다. (2)의 (ii)의 체의 $5$에서 보았듯이 처음 넣어 본 꼴에 없을 뿐일 수 있습니다. 주 아이디얼이 아니라고 하려면 그 노름을 갖는 원소가 없다는 것처럼 모든 원소에 관한 근거가 있어야 합니다. (3)의 (ii)의 합동식이 그런 근거입니다.
:::

:::check[(3)에서 𝖡_K 를 11 보다 작다고 어림하는 대신 30 보다 작다고만 알았다면 무엇이 달라질까요?]
류군은 그대로이고 할 일만 늘어납니다. 노름이 $30$보다 작은 소 아이디얼을 모두 찾아야 하므로 $29$까지의 소수를 분해하고, 새로 나온 소 아이디얼의 류가 $[P_2]$의 거듭제곱인지 하나씩 확인해야 합니다. 류군의 모든 원소가 노름이 $\mathsf{B}_K$ 이하인 소 아이디얼의 류의 곱이라는 것은 변하지 않으므로 결과는 같습니다.
:::
