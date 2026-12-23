---
title: 민코프스키 한계
title_en: The Minkowski Bound
aliases: [민코프스키 상계, 민코프스키 경계, 류군의 민코프스키 한계, 노름이 작은 류의 대표, Minkowski bound, Minkowski bound for the class group]
kind: theorem
field: number-theory
msc: ["11R29", "11R04", "11H06"]
level: undergrad
summary: "수체의 모든 아이디얼 류에는 노름이 𝖡_K 이하인 아이디얼이 있다. 따라서 류군의 원소는 모두 노름이 𝖡_K 이하인 소 아이디얼들의 류의 곱이고, 그런 소 아이디얼이 모두 주 아이디얼이면 류수가 1 이다."
requires: [small-elements-in-ideals, class-group-of-a-number-field, ideal-classes-are-finite, factorization-into-prime-ideals, norm-of-a-product-of-ideals, norm-of-an-ideal, norm-and-trace-in-a-number-field, ring-of-integers-of-a-number-field, number-field, discriminant-of-a-number-field, integral-basis-of-cubic-fields, product-of-finitely-many-ideals, product-of-ideals, ideal, maximal-and-prime-ideals, principal-ideal-domain, unique-factorization-domain, finite-product-in-a-group, splitting-fields-in-complex-numbers, prime-number, well-ordering-principle, archimedean-property, image-of-finite-set, trigonometric-values-and-pi-estimates, quadratic-field, discriminant-of-quadratic-field, class-group-of-q-sqrt-minus-5, class-group-examples-small, class-group-bound]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "7.1절 The Class Group, Theorem 7.1.2 와 M_K 의 식 p.78, Example 7.1.3 p.78, Example 7.1.4 pp.78–79, Theorem 7.1.2 의 증명 pp.81–82; 6.3절 Norms of Ideals, Proposition 6.3.6 p.76; 7.2절 Class Number 1, 류수가 1 인 이차 수체의 목록 p.83; 7.3절 More About Computing Class Groups, Lemma 7.3.1 과 Example 7.3.2 p.84, Example 7.3.3 p.85"
    checked: original
    note: "Theorem 7.1.2 가 (1)이고, 출처의 M_K 가 이 항목의 𝖡_K 이다. 출처는 분수 아이디얼 I 의 역에서 노름이 작은 원소 a 를 찾아 aI 를 대표로 삼는다. 이 항목은 분수 아이디얼을 두지 않으므로 역원인 류의 아이디얼 I 에서 α 를 찾고 α𝒪_K = IJ 인 J 를 대표로 삼는다. 출처는 이 정리와, 노름이 주어진 정수보다 작은 아이디얼이 유한 개라는 Proposition 6.3.6 으로 류군이 유한하다는 것을 얻는다. Example 7.1.3 은 ℚ(i) 에서 4/π < 2 로 류군이 자명함을 보이는 것으로 예시 '한계가 2 보다 작은 이차 수체'에 들어 있다. Lemma 7.3.1 은 한계 이하의 소수 위의 소 아이디얼들이 류군을 생성한다는 것으로 (2)에 해당하고, 증명도 대표를 소 아이디얼로 분해하는 것이다. Example 7.3.2 와 7.3.3 은 ℚ(i) 와 ℚ(√5) 에서 한계가 3 보다 작다고만 어림하고 2 를 분해해 류군이 자명함을 얻는다. 7.2절의 목록에는 그 예시의 여덟 체와 반례의 ℚ(√7) 이 판별식으로 적혀 있다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, The class group is finite 절 alg-NT/classgrp.tex:580–659(노름으로 고쳐 쓴 부등식 :621–626, Corollary [Finiteness of class group] 과 증명 :628–659); Computation of class numbers 절, ℚ(√−67) 의 명제와 증명 :672–707, ℤ[i] 의 정리와 증명 :709–724, ℤ[√7] 의 명제와 증명 :728–748; 문제 :1176–1194"
    checked: original
    note: "(1)과 (2)의 근거이다. 출처의 Corollary 의 증명은 노름이 M_K 이하인 아이디얼을 소 아이디얼의 곱으로 쓰고 소 아이디얼마다 그 안의 소수로 묶어 센다. 정수환 ℤ[i] 의 정리는 예시 '한계가 2 보다 작은 이차 수체'에, ℚ(√7) 의 명제는 반례 '한계가 2 이상인데 류수가 1 인 체'에 나오는 체를 다룬다. 문제의 풀이는 ℚ(√−5) 의 류수가 2 라는 것을 민코프스키 한계로 확인하라고 한다. 예시 '소 아이디얼 하나로 정해지는 류군'이 그 체이다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "16장 Computing the Ideal-Class Group in Quadratic Fields, Lemma 95 와 Example 1 p.91, Example 2 pp.91–92, Lemma 95 (iii) 의 증명의 끝 p.99"
    checked: original
    note: "Lemma 95 (iii)이 (1)이다. 증명은 역원인 류의 아이디얼에서 노름이 작은 원소를 찾아 나누는 것으로 이 항목과 같은 길이다. Example 1 은 ℚ(√2) 의 류수가 1 이라는 것이고 예시 '한계가 2 보다 작은 이차 수체'에 들어 있다. Example 2 는 ℚ(√−5) 의 류수가 2 라는 것이고 예시 '소 아이디얼 하나로 정해지는 류군'과 같은 체를 다룬다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/ClassNumber.lean:59–71, minkowskiNormBound, :92–94, classNumber_eq_one_iff, :96–117, exists_ideal_in_class_of_norm_le, :129–143, isPrincipalIdealRing_of_isPrincipal_of_norm_le_of_isPrime, :145–183, isPrincipalIdealRing_of_isPrincipal_of_pow_le_of_mem_primesOver_of_mem_Icc, :211–221, isPrincipalIdealRing_of_abs_discr_lt"
    checked: original
    note: "minkowskiNormBound 가 𝖡_K 이고, exists_ideal_in_class_of_norm_le 가 (1), isPrincipalIdealRing_of_isPrincipal_of_norm_le_of_isPrime 이 (3)의 한 방향이다. classNumber_eq_one_iff 는 류수가 1 인 것과 정수환이 주 아이디얼 정역인 것이 같은 말이라는 정리로, (3)의 마지막 문장이 그 한 방향을 담는다. 그다음 정리는 살펴볼 소 아이디얼을 민코프스키 한계 이하의 소수 위에서 찾는 꼴로, (2)의 (ii)와 이어진다. (3)의 𝖡_K < 2 인 경우를 판별식의 부등식으로 고쳐 쓴 것이 isPrincipalIdealRing_of_abs_discr_lt 이고, 예시 '판별식이 작은 삼차체'는 차수가 3 일 때의 그 부등식이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수는 [[number-field|수체]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]]의 것이고, 아이디얼의 노름 $[\mathcal{O}_K : I]$는 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 것이다. 양수 $\mathsf{B}_K$는 [[small-elements-in-ideals|아이디얼 안의 노름이 작은 원소]]의 것이다. $\{0\}$이 아닌 아이디얼 전체의 집합 $\mathcal{I}_K$와 류 $[I]$는 [[ideal-classes-are-finite|정수환의 아이디얼의 류는 유한 개이다]], 류군 $\operatorname{Cl}_K$와 류수 $|\operatorname{Cl}_K|$는 [[class-group-of-a-number-field|수체의 아이디얼 류군]]의 것이다. 주 아이디얼은 [[ideal|아이디얼]], 두 아이디얼의 곱은 [[product-of-ideals|아이디얼의 곱]], 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]], 주 아이디얼 정역은 [[principal-ideal-domain|주 아이디얼 정역]], 유일 인수분해 정역은 [[unique-factorization-domain|유일 인수분해 정역]], $\iota$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]], 소수는 [[prime-number|소수]]의 것이다. 군의 원소의 열의 곱은 [[finite-product-in-a-group|군의 유한 곱]]의 것이고, 길이가 $0$인 열의 곱은 항등원이다.

$K$가 수체라 하자. 류군에 관해 쓸 때 $\mathsf{B}_K$를 $K$의 **민코프스키 한계**(Minkowski bound)라 한다.

1. (노름이 작은 대표) $\operatorname{Cl}_K$의 모든 원소 $\mathfrak{c}$에 대하여
   $$
   [J] = \mathfrak{c}, \qquad [\mathcal{O}_K : J] \le \mathsf{B}_K
   $$
   인 $J \in \mathcal{I}_K$가 있다. 더 자세히, 모든 $I \in \mathcal{I}_K$에 대하여 $IJ$가 주 아이디얼이고 $[\mathcal{O}_K : J] \le \mathsf{B}_K$인 $J \in \mathcal{I}_K$가 있다.
2. (소 아이디얼의 류로 쓰기) $\{0\}$이 아닌 $\mathcal{O}_K$의 소 아이디얼 가운데 노름이 $\mathsf{B}_K$ 이하인 것 전체의 집합을 $\mathcal{S}$라 하자.
   - (i) $\operatorname{Cl}_K$의 모든 원소는 $\mathcal{S}$의 원소의 어떤 유한 열 $P_1, \dots, P_g$($g \ge 0$)에 대하여 $[P_1] \cdots [P_g]$이다. 이런 뜻에서 $\mathcal{S}$의 원소의 류들이 $\operatorname{Cl}_K$를 생성한다.
   - (ii) $\mathcal{S}$는 유한집합이다. $P \in \mathcal{S}$이면 $\iota(p) \in P$이고 $p \le \mathsf{B}_K$인 소수 $p$가 있다.
3. (류수가 $1$일 조건) $|\operatorname{Cl}_K| = 1$인 것은 정확히 (2)의 $\mathcal{S}$의 원소가 모두 주 아이디얼일 때이다. 특히 $\mathsf{B}_K < 2$이면 $\mathcal{S}$는 공집합이고 $|\operatorname{Cl}_K| = 1$이다. $|\operatorname{Cl}_K| = 1$이면 $\mathcal{O}_K$는 주 아이디얼 정역이고 유일 인수분해 정역이다.
4. (류수의 상한) 노름이 $\mathsf{B}_K$ 이하인 아이디얼 $J \in \mathcal{I}_K$는 유한 개이고, $|\operatorname{Cl}_K|$는 그 개수 이하이다.
5. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이며 $\Delta_d$가 [[discriminant-of-quadratic-field|이차 수체의 판별식]]이라 하자. $\operatorname{Cl}_K$의 모든 원소는, $d > 0$이면 노름이 $\frac{1}{2}\sqrt{\Delta_d}$ 이하이고 $d < 0$이면 노름이 $\frac{2}{\pi}\sqrt{|\Delta_d|}$ 이하인 아이디얼의 류이다.
:::

:::english
Number fields and their degrees, the ring of integers $\mathcal{O}_K$, and the norm $[\mathcal{O}_K : I]$ of an ideal are as in the corresponding entries. The positive number $\mathsf{B}_K$ is that of the entry on elements of small norm in an ideal. The set $\mathcal{I}_K$ of all ideals other than $\{0\}$ and the class $[I]$ are as in the entry on the finiteness of ideal classes, and the class group $\operatorname{Cl}_K$ and the class number $|\operatorname{Cl}_K|$ are as in the entry on the class group of a number field. Principal ideals, products of two ideals, prime ideals, principal ideal domains, unique factorization domains, $\iota$ and prime numbers are as in the corresponding entries. Products of sequences of elements of a group are as in the entry on finite products in a group, and the product of a sequence of length $0$ is the identity.

Let $K$ be a number field. When it is used for the class group, $\mathsf{B}_K$ is called the **Minkowski bound** of $K$.

1. (A representative of small norm) For every element $\mathfrak{c}$ of $\operatorname{Cl}_K$ there is $J \in \mathcal{I}_K$ with
   $$
   [J] = \mathfrak{c}, \qquad [\mathcal{O}_K : J] \le \mathsf{B}_K.
   $$
   More precisely, for every $I \in \mathcal{I}_K$ there is $J \in \mathcal{I}_K$ such that $IJ$ is principal and $[\mathcal{O}_K : J] \le \mathsf{B}_K$.
2. (Writing classes by prime ideals) Let $\mathcal{S}$ be the set of all prime ideals of $\mathcal{O}_K$ other than $\{0\}$ whose norm is at most $\mathsf{B}_K$.
   - (i) Every element of $\operatorname{Cl}_K$ is $[P_1] \cdots [P_g]$ for some finite sequence $P_1, \dots, P_g$ ($g \ge 0$) of elements of $\mathcal{S}$. In this sense the classes of the elements of $\mathcal{S}$ generate $\operatorname{Cl}_K$.
   - (ii) $\mathcal{S}$ is a finite set. If $P \in \mathcal{S}$, then there is a prime number $p$ with $\iota(p) \in P$ and $p \le \mathsf{B}_K$.
3. (When the class number is $1$) $|\operatorname{Cl}_K| = 1$ if and only if all elements of the set $\mathcal{S}$ in (2) are principal ideals. In particular, if $\mathsf{B}_K < 2$, then $\mathcal{S}$ is empty and $|\operatorname{Cl}_K| = 1$. If $|\operatorname{Cl}_K| = 1$, then $\mathcal{O}_K$ is a principal ideal domain and a unique factorization domain.
4. (An upper bound for the class number) There are finitely many ideals $J \in \mathcal{I}_K$ of norm at most $\mathsf{B}_K$, and $|\operatorname{Cl}_K|$ is at most the number of them.
5. (Quadratic fields) Let $d$ be a squarefree integer other than $1$, let $K$ be the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$, and let $\Delta_d$ be the discriminant of the quadratic field. Every element of $\operatorname{Cl}_K$ is the class of an ideal of norm at most $\frac{1}{2}\sqrt{\Delta_d}$ if $d > 0$, and of norm at most $\frac{2}{\pi}\sqrt{|\Delta_d|}$ if $d < 0$.
:::

## 직관

류군이 유한하다는 것을 알아도 류군을 구하려면 어떤 아이디얼을 살펴보아야 하는지 알아야 합니다. 류 하나에는 아이디얼이 무한히 많이 들어 있기 때문입니다. 이 정리는 살펴볼 범위를 수 하나로 줄입니다. 어느 류에나 노름이 $\mathsf{B}_K$ 이하인 아이디얼이 있으므로, 그보다 큰 아이디얼은 보지 않아도 됩니다.

대표를 찾는 방법은 나눗셈입니다. 아이디얼 $I$에서 $0$이 아닌 원소 $\alpha$를 꺼내면 $\alpha\mathcal{O}_K$는 $I$로 나누어지고, 몫 $J$의 류는 $I$의 류의 역원입니다. $J$의 노름은 $|\operatorname{Nm}_K(\alpha)|$를 $I$의 노름으로 나눈 값입니다. 앞에서 노름이 $I$의 노름의 $\mathsf{B}_K$배 이하인 $\alpha$를 찾아 두었으므로, 나누고 나면 $I$의 크기는 사라지고 $\mathsf{B}_K$만 남습니다.

아이디얼을 모두 볼 필요도 없습니다. 노름이 작은 아이디얼을 소 아이디얼로 분해하면 인수의 노름도 작습니다. 그래서 노름이 $\mathsf{B}_K$ 이하인 소 아이디얼의 류만 알면 나머지는 그 곱입니다. 그런 소 아이디얼은 $\mathsf{B}_K$ 이하의 소수를 하나 품으므로, 살펴볼 소수도 유한 개입니다.

## 증명

:::idea
구하는 류의 역원에 드는 아이디얼 $I$에서 노름이 작은 $\alpha$를 찾고 $\alpha\mathcal{O}_K = IJ$로 쓴다. 노름의 곱셈성으로 $J$의 노름이 눌린다. (2)는 $J$를 소 아이디얼로 분해한 것이고, (3)과 (4)는 (1)과 (2)에서 바로 나온다.
:::

:::hint
$|\operatorname{Nm}_K(\alpha)|$는 주 아이디얼 $\alpha\mathcal{O}_K$의 노름이다.
:::

:::hint
$P$가 소 아이디얼일 때 $\iota(m) \in P$인 가장 작은 자연수 $m$은 어떤 수인가?
:::

:::proof
**(1)** $I \in \mathcal{I}_K$라 하자. 아이디얼 안의 노름이 작은 원소의 (1)에 의해 $\alpha \in I$이고 $\alpha \ne 0$이며 $|\operatorname{Nm}_K(\alpha)| \le \mathsf{B}_K\,[\mathcal{O}_K : I]$인 $\alpha$가 있다. 여기서 $\operatorname{Nm}_K$은 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 것이다. 수체의 아이디얼 류군의 (3)에 의해 $\alpha\mathcal{O}_K = IJ$인 $J \in \mathcal{I}_K$가 있고 $[J] = [I]^{-1}$이다. 정수환의 아이디얼과 노름의 (2)의 (ii)와 [[norm-of-a-product-of-ideals|수체의 아이디얼의 노름의 곱셈성]]의 (2)에 의해
$$
\begin{aligned}
[\mathcal{O}_K : I]\,[\mathcal{O}_K : J] &= [\mathcal{O}_K : \alpha\mathcal{O}_K] \\
&= |\operatorname{Nm}_K(\alpha)| \\
&\le \mathsf{B}_K\,[\mathcal{O}_K : I]
\end{aligned}
$$
이다. 양수 $[\mathcal{O}_K : I]$로 나누면 $[\mathcal{O}_K : J] \le \mathsf{B}_K$이다. 이것이 둘째 문장이다.

$\mathfrak{c} \in \operatorname{Cl}_K$이면 $\mathfrak{c}^{-1} = [I]$인 $I \in \mathcal{I}_K$가 있다. 이 $I$에 대한 위의 $J$는 $[J] = [I]^{-1} = \mathfrak{c}$이다.

**(2)** (i) $\mathfrak{c} \in \operatorname{Cl}_K$라 하고 (1)의 $J$를 잡는다. [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]의 (1)에 의해 $\{0\}$이 아닌 소 아이디얼의 열 $P_1, \dots, P_g$($g \ge 0$)가 있어 $J = P_1 \cdots P_g$이다. 모든 $k$에서 $J \subseteq P_k$이므로([[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (6)의 (ii)) 정수환의 아이디얼과 노름의 (3)의 (i)에 의해 $[\mathcal{O}_K : P_k]$는 $[\mathcal{O}_K : J]$를 나눈다. 따라서 $[\mathcal{O}_K : P_k] \le [\mathcal{O}_K : J] \le \mathsf{B}_K$이고 $P_k \in \mathcal{S}$이다. 수체의 아이디얼 류군의 (4)에 의해 $\mathfrak{c} = [J] = [P_1] \cdots [P_g]$이다.

(ii) [[archimedean-property|아르키메데스 성질]]에 의해 $\mathsf{B}_K \le T$인 자연수 $T$가 있다. 정수환의 아이디얼과 노름의 (5)의 (ii)에 의해 노름이 $T$ 이하인 아이디얼은 유한 개이므로, 노름이 $\mathsf{B}_K$ 이하인 아이디얼도 유한 개이고 $\mathcal{S}$는 유한집합이다.

$P \in \mathcal{S}$이고 $N = [\mathcal{O}_K : P]$라 하자. 정수환의 아이디얼과 노름의 (4)의 (i)에 의해 $\iota(N) \in P$이다. [[well-ordering-principle|정렬 원리]]에 의해 $\iota(p) \in P$인 자연수 $p$ 가운데 가장 작은 것이 있다. 이제 $p$는 그 수라 하자. $p \le N \le \mathsf{B}_K$이다. $P \ne \mathcal{O}_K$이므로 $\iota(1) = 1 \notin P$이고 $p \ge 2$이다. $p$가 소수가 아니라면 $p = ab$이고 $1 < a < p$, $1 < b < p$인 자연수 $a$, $b$가 있다. $\iota(a)\iota(b) = \iota(p) \in P$이고 $P$는 소 아이디얼이므로 $\iota(a) \in P$이거나 $\iota(b) \in P$이다. 어느 쪽이든 $p$가 가장 작다는 것과 어긋난다. 따라서 $p$는 소수이다.

**(3)** 수체의 아이디얼 류군의 (2)에 의해 $I \in \mathcal{I}_K$의 류가 항등원인 것은 정확히 $I$가 주 아이디얼일 때이다. $|\operatorname{Cl}_K| = 1$이면 모든 류가 항등원이므로 $\mathcal{S}$의 원소는 모두 주 아이디얼이다. 거꾸로 $\mathcal{S}$의 원소가 모두 주 아이디얼이면 그 류는 모두 항등원이고, (2)의 (i)에 의해 $\operatorname{Cl}_K$의 모든 원소는 항등원들의 곱, 곧 항등원이다.

$\mathsf{B}_K < 2$라 하자. 소 아이디얼은 $\mathcal{O}_K$가 아니므로 $\{0\}$이 아닌 소 아이디얼의 노름은 $1$이 아닌 자연수이고(정수환의 아이디얼과 노름의 (3)의 (ii)) $2$ 이상이다. 따라서 $\mathcal{S}$는 공집합이고, 조건이 성립한다. 마지막 문장은 수체의 아이디얼의 노름의 곱셈성의 (5)이다.

**(4)** 노름이 $\mathsf{B}_K$ 이하인 $J \in \mathcal{I}_K$ 전체의 집합을 $A$라 하자. (2)의 (ii)의 증명에서 본 것처럼 $A$는 유한집합이다. $J$에 $[J]$를 대응시키는 함수 $A \to \operatorname{Cl}_K$는 (1)에 의해 전사이다. [[image-of-finite-set|유한집합의 상]]의 4에 의해 $|\operatorname{Cl}_K| \le |A|$이다.

**(5)** (1)에 아이디얼 안의 노름이 작은 원소의 (4)의 (ii)에 있는 $\mathsf{B}_K$의 값을 넣은 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[한계가 2 보다 작은 이차 수체]
$K = \iota(\mathbb{Q})(\sqrt{d})$라 하겠습니다. $d > 0$이면 $\mathsf{B}_K < 2$는 $\Delta_d < 16$이라는 말입니다. $d = 2, 3, 5, 13$에서 $\Delta_d$는 차례로 $8, 12, 5, 13$입니다. $d < 0$이면 $\mathsf{B}_K < 2$는 $|\Delta_d| < \pi^2$이라는 말이고, $\pi > 3$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)) $|\Delta_d| \le 9$이면 충분합니다. $d = -1, -2, -3, -7$에서 $|\Delta_d|$는 차례로 $4, 8, 3, 7$입니다. (3)에 의해 이 여덟 체의 류수는 모두 $1$이고, 살펴볼 아이디얼이 하나도 없습니다.
:::

:::example[판별식이 작은 삼차체]
$K$의 차수가 $3$이면 $\frac{3!}{3^3} = \frac{2}{9}$입니다. 매장의 유형이 $(3, 0)$이면 $\mathsf{B}_K = \frac{2}{9}\sqrt{|\Delta_K|}$이므로 $|\Delta_K| < 81$일 때 $\mathsf{B}_K < 2$입니다. 유형이 $(1, 1)$이면 $\mathsf{B}_K = \frac{8}{9\pi}\sqrt{|\Delta_K|}$이고, $\pi > 3$이므로 $\sqrt{|\Delta_K|} \le \frac{27}{4}$이면, 곧 $|\Delta_K| \le 45$이면 $\mathsf{B}_K < 2$입니다. 이런 체는 류수가 $1$입니다. [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (2)와 (4)에 있는, 판별식이 $-23$이고 유형이 $(1, 1)$인 체와 판별식이 $49$이고 유형이 $(3, 0)$인 체가 그렇습니다. 여기서 $\Delta_K$는 [[discriminant-of-a-number-field|수체의 판별식]]입니다.
:::

:::example[소 아이디얼 하나로 정해지는 류군]
$K = \iota(\mathbb{Q})(\sqrt{-5})$이면 $\mathsf{B}_K = \frac{2}{\pi}\sqrt{20}$은 약 $2.85$입니다. $P$가 $2$와 $1 + \sqrt{-5}$로 생성된 아이디얼이라 하겠습니다. [[class-group-of-q-sqrt-minus-5|√−5 를 붙인 정수환의 류군]]의 (1)에 의해 $\{0\}$이 아닌 소 아이디얼 가운데 노름이 $2\sqrt{5}$ 이하인 것은 셋이고, $P$의 노름은 $2$, 나머지 둘의 노름은 $3$이므로, (2)의 $\mathcal{S}$는 $\{P\}$입니다. 따라서 $\operatorname{Cl}_K$의 모든 원소는 $[P]$를 몇 번 곱한 것입니다. $P^2$은 $2$가 생성하는 주 아이디얼이므로 류는 많아야 둘이고, $P$는 주 아이디얼이 아니므로 류수는 $2$입니다. 이차 수체의 [[class-group-bound|비둘기집 어림]]을 쓸 때는 노름이 $3$인 두 소 아이디얼의 류도 살펴보아야 했습니다.
:::

:::counterexample[한계가 2 이상인데 류수가 1 인 체]
(3)에서 $\mathsf{B}_K < 2$는 류수가 $1$이기 위한 충분조건일 뿐입니다. $K = \iota(\mathbb{Q})(\sqrt{7})$이면 $\mathsf{B}_K = \frac{1}{2}\sqrt{28} = \sqrt{7}$은 $2$보다 크지만, [[class-group-examples-small|류수가 1 인 이차 수체의 예]]의 (2)에 의해 류수는 $1$입니다. (4)의 상한도 이 체에서는 류수와 같지 않습니다. $\mathcal{O}_K$와 $(3 + \sqrt{7})\mathcal{O}_K$는 노름이 $1$과 $2$로 모두 $\mathsf{B}_K$ 이하이므로, 그런 아이디얼은 둘 이상입니다.
:::

## 확인 질문

:::check[(1)의 증명에서 왜 구하는 류가 아니라 그 역원에 드는 아이디얼에서 α 를 찾았을까요?]
$\alpha\mathcal{O}_K$를 $I$로 나눈 몫 $J$의 류가 $[I]^{-1}$이기 때문입니다. $[J]$가 원하는 류 $\mathfrak{c}$가 되려면 $I$를 $\mathfrak{c}^{-1}$에서 잡아야 합니다. $I$를 $\mathfrak{c}$에서 잡아도 노름이 작은 아이디얼은 나오지만 그 류는 $\mathfrak{c}^{-1}$입니다.
:::

:::check[모든 수체에서 (1)의 상한 𝖡_K 를 1 로 바꿀 수 있을까요?]
없습니다. 노름이 $1$인 아이디얼은 $\mathcal{O}_K$뿐입니다. 상한이 $1$이어도 된다면 모든 류가 항등원이 되어 류수가 언제나 $1$이어야 합니다. 그러나 $\sqrt{-5}$를 붙인 체의 류수는 $2$입니다.
:::

:::check[(4)는 류군이 유한하다는 것을 앞의 결과와 상관없이 다시 증명한 것일까요?]
이 사이트의 순서에서는 아닙니다. (1)의 증명은 $\alpha\mathcal{O}_K = IJ$인 $J$가 있다는 것과 류에 역원이 있다는 것을 썼고, 그 두 가지는 류가 유한 개라는 것에서 얻었습니다. (4)가 새로 주는 것은 유한하다는 사실이 아니라 살펴볼 아이디얼의 범위입니다.
:::
