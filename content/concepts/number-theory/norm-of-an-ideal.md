---
title: 정수환의 아이디얼과 노름
title_en: Norm of an Ideal of a Ring of Integers
aliases: [수체의 아이디얼 노름, 절대 노름, ideal norm, absolute norm, index of an ideal in the ring of integers]
kind: definition
field: number-theory
msc: ["11R04", "11R29"]
level: undergrad
summary: "수체 K 의 정수환 𝒪_K 의 영이 아닌 아이디얼 I 의 노름은 덧셈군의 지표 [𝒪_K : I], 곧 몫환 𝒪_K/I 의 원소의 개수이다. 이 수는 유한하고 ℤ-기저를 정수 기저로 쓴 행렬의 행렬식의 절댓값과 같으며, 주 아이디얼에서는 생성원의 노름의 절댓값이다. 노름이 주어진 수 이하인 아이디얼은 유한 개이고, 영이 아닌 소 아이디얼은 모두 극대 아이디얼이다."
requires: [number-field, embeddings-of-a-number-field, norm-and-trace-in-a-number-field, ring-of-integers-of-a-number-field, integral-basis, discriminant-of-a-basis, discriminant-of-a-number-field, discriminant-and-index, generated-submodule, determinant-over-a-field, determinant-over-a-commutative-ring, splitting-fields-in-complex-numbers, algebraic-integer, ring-homomorphism, ideal, product-of-ideals, quotient-ring, maximal-and-prime-ideals, third-isomorphism-theorem-for-rings, finite-integral-domain-is-a-field, integral-domain, lagrange-theorem, quotient-group, order-divides-group-order, finite-set, subset-of-finite-set, number-of-elements-is-unique, number-of-functions, divisibility, prime-number, product-over-a-finite-set-in-a-commutative-ring, quadratic-field, ring-of-integers-of-quadratic-field, norm-of-an-ideal-in-quadratic-ring, integral-basis-of-cubic-fields]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "9장 Ideals in a Number Ring, Proposition 46 p.49, Proposition 49 와 증명 pp.50–51, Lemma 51 과 증명 pp.52–53; 13장 Ramification and Degree, Lemma 76 과 증명 p.72; 16장 Computing the Ideal-Class Group in Quadratic Fields, Definition p.90, Lemma 95 (ii) p.91"
    checked: original
    note: "p.90 의 정의는 아이디얼 I 의 노름을 R/I 의 원소의 개수로 정하고, 영이 아닌 아이디얼이면 Lemma 76 에 의해 유한하다고 적는다. Lemma 76 은 I 에 드는 자연수 a 를 잡아 R/(a) 의 원소가 a 의 n제곱 개임을 대표계로 보인다. 이 항목은 행렬식으로 유한성을 얻고, 그 개수는 (2)의 (iii)이다. Lemma 95 (ii)는 주 아이디얼의 노름이 생성원의 노름의 절댓값이라는 것이다. Proposition 49 는 소 아이디얼과 극대 아이디얼이 같다는 것을 아이디얼의 원소의 거듭제곱에 비둘기집 원리를 써서 보인다. 출처의 소 아이디얼과 극대 아이디얼의 정의는 {0} 을 뺀다. Lemma 51 은 자연수 a 를 품는 아이디얼이 많아야 a 의 n² 제곱 개라는 것으로, (5)의 (i)에 해당한다."
  - ref: stein-algebraic-number-theory
    loc: "3.1절 Dedekind Domains, Proposition 3.1.5 와 증명 p.43; 6.3절 Norms of Ideals, Definition 6.3.2 와 Lemma 6.3.3 p.75, Proposition 6.3.6 과 증명 p.76; 20장 Exercises, 10 p.202, 18 p.203"
    checked: original
    note: "Definition 6.3.2 는 분수 아이디얼 I 의 노름을 지표 [O_K : I] 로 정하고 I = 0 이면 0 이라 한다. 이 항목은 분수 아이디얼을 두지 않고 영 아이디얼에는 노름을 정하지 않는다. Lemma 6.3.3 은 (2)의 (i)과 같은 등식을 K 의 원소 a 에 대해 적은 것이고, 곱셈 사상의 행렬식으로 보인다. Proposition 6.3.6 은 (5)의 (ii)이고, 지표가 n 을 나누는 부분군이 nG 를 품는다는 것으로 증명한다. Proposition 3.1.5 의 증명은 영이 아닌 소 아이디얼로 나눈 몫환이 유한한 정역이라 체라는 논법으로, (6)의 (i)의 증명과 같은 길이다. 연습문제 10 은 유한한 정역이 체임을, 18 은 소수 p 가 생성한 아이디얼로 나눈 몫환의 원소의 개수를 묻는다. 뒤의 것은 (2)의 (iii)의 한 경우이다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, Dedekind domains 절, Theorem [Important: prime ideals divide rational primes] alg-NT/dedekind.tex:234–275; The ideal norm 절, Definition :632–636, 예 :637–651, ques :657–659, Lemma [Properties of the absolute norm] :664–674 와 그 뒤의 문장 :675–676, exercise :697–700; 끝의 문제 절, Problem :718–722; Minkowski bound and class groups 장, Computation of class numbers 절, Lemma [Ideals divide their norms] alg-NT/classgrp.tex:753–765"
    checked: original
    note: "Lemma [Properties of the absolute norm] 은 유한성, 곱셈성, 주 아이디얼의 노름을 적는다. 증명은 적지 않고, 유한성은 정수환이 데데킨트 정역임을 보일 때 이미 보였다고 말한다. 그 증명(234–275행)은 소 아이디얼 P 가 소수 p 를 품으므로 몫환의 원소가 p 의 n제곱 개 이하이고, 유한한 정역은 체이므로 P 가 극대라는 것이다. (6)의 (i)과 같은 길이다. 657–659행의 질문은 노름이 1 인 아이디얼을 묻고, 그 답이 (3)의 (ii)이다. exercise 는 a𝒪_K 의 지표가 a 를 곱하는 사상의 행렬식의 절댓값임을 확인하라는 것이다. classgrp.tex 의 보조정리는 (4)의 (i)이고 라그랑주 정리로 보인다. 637–651행의 예는 가우스 정수에서 5 가 생성한 아이디얼의 노름 25 와, 2 + i 와 2 − i 가 생성한 두 아이디얼의 노름 5 를 셈한다. (2)의 (iii)의 한 경우이고, 뒤의 것은 '노름이 같은 서로 다른 두 아이디얼'과 같은 발상이다. 718–722행의 문제는 2 의 세제곱근을 붙인 체에서 5 가 생성한 아이디얼을 분해하라는 것으로, '삼차체에서 노름이 5 인 아이디얼'과 같은 체와 같은 소수를 다룬다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/RingTheory/Ideal/Norm/AbsNorm.lean: cardQuot :65–69, finite_setOfPred_mem :217–222, finite_cardQuot_le :226–228, absNorm_dvd_absNorm_of_le :340–341, isPrime_of_irreducible_absNorm :363–366, absNorm_mem :374–378, natAbs_det_basis_change :512–518, absNorm_span_singleton :520–530, absNorm_span_natCast :532–533, absNorm_dvd_norm_of_mem :535–538"
    checked: original
    note: "차례로 노름의 정의(지표가 무한하면 0 으로 둔다), (5)의 (i), (5)의 (ii), (3)의 (i), (6)의 (ii), (4)의 (i), (1)의 (i), (2)의 (ii), (2)의 (iii), (4)의 (ii)에 해당한다. 출처의 (3)의 (i)과 (6)의 (ii)는 아이디얼의 유일 인수분해나 나눗셈을 써서 얻고, 이 항목은 몫환의 원소의 개수만으로 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 기저는 [[number-field|수체]]의 것이고, 매장과 $\operatorname{Emb}(K)$는 [[embeddings-of-a-number-field|수체의 매장]], $\operatorname{Nm}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]]의 것이다. 정수 기저와 $\mathbb{Z}$-기저는 [[integral-basis|정수 기저의 존재]], $\operatorname{disc}_K$는 [[discriminant-of-a-basis|수체의 원소의 열의 판별식]], $\Delta_K$는 [[discriminant-of-a-number-field|수체의 판별식]]의 것이다. 아이디얼과 주 아이디얼은 [[ideal|아이디얼]], 두 아이디얼의 곱은 [[product-of-ideals|아이디얼의 곱]], 몫환은 [[quotient-ring|몫환]], 소 아이디얼과 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것이다. 부분군의 지표는 [[lagrange-theorem|라그랑주 정리]]의 것이고, $\iota$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]와 [[algebraic-integer|대수적 정수]]의 것이다. $\gamma \in \mathcal{O}_K$이고 $X \subseteq \mathcal{O}_K$이면 $\gamma X = \{\gamma x : x \in X\}$로 쓴다.

**정의.** $K$가 수체이고 $I$가 $\mathcal{O}_K$의 아이디얼이며 $I \ne \{0\}$이라 하자. 덧셈군 $\mathcal{O}_K$에서 부분군 $I$의 지표
$$
[\mathcal{O}_K : I] = |\mathcal{O}_K / I|
$$
를 $I$의 **노름**(norm)이라 한다. 지표가 유한하다는 것은 아래 (1)이다. 아이디얼 $\{0\}$에는 노름을 정하지 않는다.

다음이 성립한다. 아래에서 $K$는 차수가 $n$인 수체이고, $I$와 $J$는 $\{0\}$이 아닌 $\mathcal{O}_K$의 아이디얼이다.

1. (유한성과 행렬식) $w_1, \dots, w_n$이 $K$의 정수 기저이고 $\beta_1, \dots, \beta_n$이 $I$의 $\mathbb{Z}$-기저이며, $\beta_k = \sum_{j=1}^{n} \iota(b_{j,k})\,w_j$인 정수 $b_{j,k}$를 $(j, k)$ 성분으로 하는 행렬을 $B$라 하자.
   - (i) $I$의 지표는 유한하고 $[\mathcal{O}_K : I] = |\det B|$이다.
   - (ii) $\operatorname{disc}_K(\beta_1, \dots, \beta_n) = [\mathcal{O}_K : I]^2\,\Delta_K$이다.
2. (원소를 곱한 아이디얼과 주 아이디얼) $\gamma \in \mathcal{O}_K$이고 $\gamma \ne 0$이라 하자.
   - (i) $\gamma I$는 $\{0\}$이 아닌 아이디얼이고 $[\mathcal{O}_K : \gamma I] = |\operatorname{Nm}_K(\gamma)|\,[\mathcal{O}_K : I]$이다.
   - (ii) 특히 $[\mathcal{O}_K : \gamma\mathcal{O}_K] = |\operatorname{Nm}_K(\gamma)|$이다.
   - (iii) $m$이 자연수이면 $[\mathcal{O}_K : \iota(m)\mathcal{O}_K] = m^n$이다.
   - (iv) $(\gamma\mathcal{O}_K)I = \gamma I$이고 $(\gamma I)J = \gamma(IJ)$이다. $\gamma I \subseteq \gamma J$인 것은 정확히 $I \subseteq J$일 때이고, $\gamma I = \gamma J$인 것은 정확히 $I = J$일 때이다.
3. (포함) $I \subseteq J$라 하자.
   - (i) $J/I = \{x + I : x \in J\}$로 두면 $J/I$는 유한집합이고 $[\mathcal{O}_K : I] = [\mathcal{O}_K : J] \cdot |J/I|$이다. 따라서 $[\mathcal{O}_K : J]$는 $[\mathcal{O}_K : I]$를 나눈다. 두 노름이 같은 것은 정확히 $I = J$일 때이다.
   - (ii) 특히 $[\mathcal{O}_K : I] = 1$인 것은 정확히 $I = \mathcal{O}_K$일 때이다.
4. (아이디얼에 드는 원소) $N = [\mathcal{O}_K : I]$라 하자.
   - (i) $\iota(N) \in I$이다.
   - (ii) $\alpha \in I$이고 $\alpha \ne 0$이면 $N$은 $\operatorname{Nm}_K(\alpha)$를 나눈다. 따라서 $N \le |\operatorname{Nm}_K(\alpha)|$이다.
5. (유한 개)
   - (i) $m$이 자연수이면 $\iota(m) \in I$인 아이디얼 $I$는 유한 개이다.
   - (ii) $T$가 자연수이면 $[\mathcal{O}_K : I] \le T$인 아이디얼 $I$는 유한 개이다.
6. (소 아이디얼)
   - (i) $I$가 소 아이디얼인 것은 정확히 $I$가 극대 아이디얼일 때이다. 이때 $\mathcal{O}_K / I$는 원소가 $[\mathcal{O}_K : I]$개인 체이다.
   - (ii) $[\mathcal{O}_K : I]$가 소수이면 $I$는 소 아이디얼이다.
7. (매장의 상) $\sigma \in \operatorname{Emb}(K)$이고 $\sigma(I) = \{\sigma(x) : x \in I\}$라 하자.
   - (i) $\sigma(I)$는 $\{0\}$이 아닌 $\mathcal{O}_{\sigma(K)}$의 아이디얼이고 $[\mathcal{O}_{\sigma(K)} : \sigma(I)] = [\mathcal{O}_K : I]$이다.
   - (ii) $\sigma(I)$가 소 아이디얼인 것은 정확히 $I$가 소 아이디얼일 때이다.
   - (iii) $\sigma(IJ) = \sigma(I)\sigma(J)$이고, $I \subseteq J$인 것은 정확히 $\sigma(I) \subseteq \sigma(J)$일 때이다.
8. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면, 이 항목의 노름은 [[norm-of-an-ideal-in-quadratic-ring|이차 수체의 정수환의 아이디얼의 노름]] $[\mathcal{O}_d : I]$와 같다.
:::

:::english
Number fields, embeddings, $\operatorname{Nm}_K$, the ring of integers $\mathcal{O}_K$, integral bases, $\mathbb{Z}$-bases, $\operatorname{disc}_K$, $\Delta_K$, ideals, products of ideals, quotient rings, prime and maximal ideals, and the index of a subgroup are as in the corresponding entries. For $\gamma \in \mathcal{O}_K$ and $X \subseteq \mathcal{O}_K$ write $\gamma X = \{\gamma x : x \in X\}$.

**Definition.** Let $K$ be a number field and $I \ne \{0\}$ an ideal of $\mathcal{O}_K$. The index
$$
[\mathcal{O}_K : I] = |\mathcal{O}_K / I|
$$
of the subgroup $I$ in the additive group $\mathcal{O}_K$ is the **norm** of $I$. It is finite by (1) below. No norm is assigned to the ideal $\{0\}$.

Let $K$ be a number field of degree $n$, and let $I$ and $J$ be nonzero ideals of $\mathcal{O}_K$.

1. (Finiteness and the determinant) Let $w_1, \dots, w_n$ be an integral basis of $K$ and $\beta_1, \dots, \beta_n$ a $\mathbb{Z}$-basis of $I$, and let $B$ be the matrix whose $(j, k)$ entry is the integer $b_{j,k}$ with $\beta_k = \sum_{j=1}^{n} \iota(b_{j,k})\,w_j$.
   - (i) The index of $I$ is finite and $[\mathcal{O}_K : I] = |\det B|$.
   - (ii) $\operatorname{disc}_K(\beta_1, \dots, \beta_n) = [\mathcal{O}_K : I]^2\,\Delta_K$.
2. (Multiples and principal ideals) Let $\gamma \in \mathcal{O}_K$ with $\gamma \ne 0$.
   - (i) $\gamma I$ is a nonzero ideal and $[\mathcal{O}_K : \gamma I] = |\operatorname{Nm}_K(\gamma)|\,[\mathcal{O}_K : I]$.
   - (ii) In particular $[\mathcal{O}_K : \gamma\mathcal{O}_K] = |\operatorname{Nm}_K(\gamma)|$.
   - (iii) If $m$ is a positive integer, then $[\mathcal{O}_K : \iota(m)\mathcal{O}_K] = m^n$.
   - (iv) $(\gamma\mathcal{O}_K)I = \gamma I$ and $(\gamma I)J = \gamma(IJ)$. Moreover $\gamma I \subseteq \gamma J$ exactly when $I \subseteq J$, and $\gamma I = \gamma J$ exactly when $I = J$.
3. (Inclusion) Let $I \subseteq J$.
   - (i) Put $J/I = \{x + I : x \in J\}$. This set is finite and $[\mathcal{O}_K : I] = [\mathcal{O}_K : J] \cdot |J/I|$. Hence $[\mathcal{O}_K : J]$ divides $[\mathcal{O}_K : I]$, and the two norms are equal exactly when $I = J$.
   - (ii) In particular $[\mathcal{O}_K : I] = 1$ exactly when $I = \mathcal{O}_K$.
4. (Elements of an ideal) Let $N = [\mathcal{O}_K : I]$.
   - (i) $\iota(N) \in I$.
   - (ii) If $\alpha \in I$ and $\alpha \ne 0$, then $N$ divides $\operatorname{Nm}_K(\alpha)$. Hence $N \le |\operatorname{Nm}_K(\alpha)|$.
5. (Finitely many)
   - (i) If $m$ is a positive integer, there are finitely many ideals $I$ with $\iota(m) \in I$.
   - (ii) If $T$ is a positive integer, there are finitely many ideals $I$ with $[\mathcal{O}_K : I] \le T$.
6. (Prime ideals)
   - (i) $I$ is a prime ideal exactly when $I$ is a maximal ideal. In that case $\mathcal{O}_K / I$ is a field with $[\mathcal{O}_K : I]$ elements.
   - (ii) If $[\mathcal{O}_K : I]$ is a prime number, then $I$ is a prime ideal.
7. (Images under embeddings) Let $\sigma \in \operatorname{Emb}(K)$ and $\sigma(I) = \{\sigma(x) : x \in I\}$.
   - (i) $\sigma(I)$ is a nonzero ideal of $\mathcal{O}_{\sigma(K)}$ and $[\mathcal{O}_{\sigma(K)} : \sigma(I)] = [\mathcal{O}_K : I]$.
   - (ii) $\sigma(I)$ is a prime ideal exactly when $I$ is a prime ideal.
   - (iii) $\sigma(IJ) = \sigma(I)\sigma(J)$, and $I \subseteq J$ exactly when $\sigma(I) \subseteq \sigma(J)$.
8. (Quadratic fields) If $d$ is a squarefree integer other than $1$ and $K$ is the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$, then the norm of this entry is the norm $[\mathcal{O}_d : I]$ of an ideal of the quadratic ring of integers.
:::

## 직관

아이디얼 $I$를 정수환 안에 박힌 성긴 격자로 생각해 봅시다. $I$를 정수환의 원소만큼 옮긴 조각들이 정수환을 빈틈없이 덮습니다. 필요한 조각의 개수가 노름입니다. 그러니 노름이 클수록 $I$는 성기고, 노름이 $1$이면 $I$는 정수환 전체입니다. 포함 관계와 방향이 반대라는 점에 주의합시다. 작은 아이디얼의 노름이 더 큽니다.

원소 하나로 만든 아이디얼 $\gamma\mathcal{O}_K$는 정수환 전체를 $\gamma$배한 것입니다. $\gamma$를 곱하는 사상이 부피를 몇 배로 늘리는지 재는 수가 그 행렬식이고, 행렬식이 바로 원소의 노름 $\operatorname{Nm}_K(\gamma)$입니다. 그래서 원소의 노름과 아이디얼의 노름은 절댓값을 붙이면 맞아떨어집니다.

노름이 유한하다는 사실 하나에서 많은 것이 나옵니다. 몫환 $\mathcal{O}_K / I$가 유한한 환이 되기 때문입니다. 유한한 정역은 체이므로 $\{0\}$이 아닌 소 아이디얼은 저절로 극대 아이디얼입니다. 또 $\iota(m)$을 품는 아이디얼은 유한한 환 $\mathcal{O}_K / \iota(m)\mathcal{O}_K$의 부분집합 하나로 정해지므로 유한 개입니다.

## 증명

:::idea
$I$의 $\mathbb{Z}$-기저와 정수 기저 사이의 바꿈 행렬에 앞 단원의 "지표는 행렬식의 절댓값"을 쓰면 (1)이 바로 나옵니다. $\gamma I$의 바꿈 행렬은 $\gamma$를 곱하는 사상의 행렬과 $I$의 바꿈 행렬의 곱이므로 (2)도 나옵니다. (3)부터는 몫환이 유한하다는 것만 씁니다. 포함 관계는 환의 제3 동형 정리와 라그랑주 정리로, 유한 개라는 것은 유한집합의 멱집합이 유한하다는 것으로, 소 아이디얼이 극대라는 것은 유한 정역이 체라는 것으로 보입니다.
:::

:::hint
$\gamma I$의 $\mathbb{Z}$-기저로 $\gamma\beta_1, \dots, \gamma\beta_n$을 잡아 보세요. 이것을 정수 기저로 쓴 행렬은 무엇과 무엇의 곱일까요?
:::

:::hint
$\iota(m) \in I$이면 $I$는 $\iota(m)\mathcal{O}_K$를 포함합니다. $I$에 드는 잉여류들의 집합을 알면 $I$를 되찾을 수 있을까요?
:::

:::proof
$\mathcal{O} = \mathcal{O}_K$로 쓴다. 정수 $m$과 $x \in \mathcal{O}$에 대하여 덧셈군의 정수배 $m \cdot x$는 $\iota(m)x$이다. 라그랑주 정리의 정의에 의해 지표가 유한하다는 것은 잉여류 전체의 집합 $\mathcal{O}/I$가 유한집합이라는 것이고, 그때 지표는 $|\mathcal{O}/I|$이다.

**(1)** 정수 기저의 존재의 (4)의 (ii)에 의해 $w_1, \dots, w_n$은 $K$의 기저이고 $\operatorname{span}_{\mathbb{Z}}(w_1, \dots, w_n) = \mathcal{O}$이다. 같은 항목의 (5)에 의해 $I$에는 $\mathbb{Z}$-기저가 있고, 그 길이는 $n$이며, $\beta_1, \dots, \beta_n$은 $K$의 기저이다. [[discriminant-and-index|판별식과 지표]]의 (1)을 $b_j = w_j$, $h_k = \beta_k$에 쓰자. $\beta_1, \dots, \beta_n$이 $K$의 기저이므로 그 (i)에 의해 $\det B \ne 0$이고 지표는 유한하다. 그 (ii)에 의해 $[\mathcal{O} : I] = |\det B|$이고
$$
\begin{aligned}
&\operatorname{disc}_K(\beta_1, \dots, \beta_n) \\
&\quad = [\mathcal{O} : I]^2 \operatorname{disc}_K(w_1, \dots, w_n) \\
&\quad = [\mathcal{O} : I]^2\,\Delta_K
\end{aligned}
$$
이다. 마지막 등식은 $\Delta_K$의 정의이다.

**(2)** (i) $x, y \in I$이고 $r \in \mathcal{O}$이면 $\gamma x - \gamma y = \gamma(x - y)$이고 $r(\gamma x) = \gamma(rx)$이므로 $\gamma I$는 아이디얼이다. $\mathcal{O}$는 정역이므로 $\gamma I \ne \{0\}$이다. (1)의 $w_j$, $\beta_k$, $B$를 잡자. $\gamma w_k \in \mathcal{O}$이므로 $\gamma w_k = \sum_{j=1}^{n} \iota(a_{j,k})\,w_j$인 정수 $a_{j,k}$가 있다. 이것을 성분으로 하는 행렬을 $A$라 하면, $\iota$로 성분마다 옮긴 $\iota(A)$는 기저 $w_1, \dots, w_n$에 관한 $\gamma$의 곱셈 사상의 행렬이다. 수체의 노름과 대각합의 정의와 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)에 의해
$$
\iota(\operatorname{Nm}_K(\gamma)) = \det \iota(A) = \iota(\det A)
$$
이므로 $\det A = \operatorname{Nm}_K(\gamma)$이다. 또
$$
\begin{aligned}
\gamma\beta_k &= \sum_{l=1}^{n} \iota(b_{l,k})\,\gamma w_l \\
&= \sum_{j=1}^{n} \iota\Bigl(\sum_{l=1}^{n} a_{j,l} b_{l,k}\Bigr) w_j
\end{aligned}
$$
이므로, 열 $\gamma\beta_1, \dots, \gamma\beta_n$을 $w_1, \dots, w_n$으로 쓴 행렬은 $AB$이다. $x \in I$에 $\gamma x$를 대응시키는 함수는 $I$에서 $\gamma I$로의 전단사이고 합과 정수배를 지키므로 $\gamma\beta_1, \dots, \gamma\beta_n$은 $\gamma I$의 $\mathbb{Z}$-기저이다. (1)의 (i)에 의해
$$
\begin{aligned}
[\mathcal{O} : \gamma I] &= |\det(AB)| \\
&= |\det A|\,|\det B| \\
&= |\operatorname{Nm}_K(\gamma)|\,[\mathcal{O} : I]
\end{aligned}
$$
이다. 가운데 등식은 정수를 유리수로 보고 [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3)을 쓴 것이다.

(ii) (i)에서 $I = \mathcal{O}$로 둔다. $[\mathcal{O} : \mathcal{O}] = 1$이다(라그랑주 정리의 (2)).

(iii) 수체의 노름과 대각합의 (2)의 (i)에 의해 $\operatorname{Nm}_K(\iota(m)) = m^n$이므로 (ii)에서 나온다.

(iv) 아이디얼의 곱의 (1)에 의해 $(\gamma\mathcal{O})I$는 $r \in \mathcal{O}$, $x \in I$인 모든 $\gamma r x$를 품는 가장 작은 아이디얼이다. $\gamma I$는 이 원소들을 모두 품는 아이디얼이고, 그 원소는 모두 $\gamma \cdot 1 \cdot x$ 꼴이다. 따라서 $(\gamma\mathcal{O})I = \gamma I$이다. 아이디얼의 곱의 (4)의 (iii)에 의해 $(\gamma I)J = (\gamma\mathcal{O})(IJ) = \gamma(IJ)$이다. $\gamma I \subseteq \gamma J$이고 $x \in I$이면 $\gamma x = \gamma y$인 $y \in J$가 있고, $\mathcal{O}$는 정역이므로 $x = y \in J$이다. 역은 분명하고, 등호는 두 포함을 합친 것이다.

**(3)** (i) [[third-isomorphism-theorem-for-rings|환의 제3 동형 정리]]의 (1)에 의해 $J/I = \{x + I : x \in J\}$는 환 $\mathcal{O}/I$의 아이디얼이고, 따라서 덧셈군 $\mathcal{O}/I$의 부분군이다. 이 군은 (1)에 의해 유한군이다. 같은 정리의 (2)에 의해 그 잉여류 전체의 집합 $(\mathcal{O}/I)/(J/I)$에서 $\mathcal{O}/J$로의 전단사가 있으므로, 라그랑주 정리의 (1)에 의해
$$
[\mathcal{O} : I] = [\mathcal{O} : J] \cdot |J/I|
$$
이고 $J/I$는 유한군 $\mathcal{O}/I$의 부분집합이므로 유한집합이다. 그러므로 $[\mathcal{O} : J]$는 $[\mathcal{O} : I]$를 나눈다. 노름은 모두 자연수이므로 두 노름이 같은 것은 정확히 $|J/I| = 1$일 때이다. $J/I$는 $0 + I$를 품으므로 이것은 모든 $x \in J$에서 $x + I = 0 + I$라는 것이고, 몫환의 (3)에 의해 $J \subseteq I$라는 것이다. $I \subseteq J$이므로 $J = I$와 같은 말이다.

(ii) $J = \mathcal{O}$로 둔다.

**(4)** (i) 덧셈군 $\mathcal{O}/I$는 원소가 $N$개인 유한군이므로 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 $N \cdot (1 + I) = 0 + I$이다. 몫환의 (3)에 의해 왼쪽은 $\iota(N) + I$이므로 $\iota(N) \in I$이다.

(ii) $I$는 아이디얼이므로 $\alpha\mathcal{O} \subseteq I$이다. (3)의 (i)과 (2)의 (ii)에 의해 $N$은 $|\operatorname{Nm}_K(\alpha)|$를 나누고, 따라서 $\operatorname{Nm}_K(\alpha)$를 나눈다. 수체의 노름과 대각합의 (3)에 의해 $\operatorname{Nm}_K(\alpha) \ne 0$이므로 $N \le |\operatorname{Nm}_K(\alpha)|$이다.

**(5)** (i) $A = \iota(m)\mathcal{O}$로 두자. (2)의 (iii)에 의해 $\mathcal{O}/A$는 유한집합이고, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 그 멱집합 $\mathscr{P}(\mathcal{O}/A)$도 유한집합이다. $\iota(m) \in I$인 아이디얼 $I$에 $I/A = \{x + A : x \in I\}$를 대응시키자. $I/A = J/A$이고 $x \in I$이면 $x + A = y + A$인 $y \in J$가 있고, $x - y \in A \subseteq J$이므로 $x \in J$이다. 따라서 $I \subseteq J$이고 같은 까닭으로 $J \subseteq I$이다. 곧 이 대응은 단사이고, 그런 아이디얼 전체의 집합은 유한집합 $\mathscr{P}(\mathcal{O}/A)$의 어떤 부분집합과 전단사로 대응한다. [[subset-of-finite-set|유한집합의 부분집합]]의 1과 [[finite-set|유한집합]]의 (F4)에 의해 유한 개이다.

(ii) $1$부터 $T$까지의 정수를 모두 곱한 자연수를 $m$이라 하자. $[\mathcal{O} : I] \le T$이면 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (9)에 의해 $N = [\mathcal{O} : I]$는 $m$을 나눈다. (4)의 (i)에 의해 $\iota(N) \in I$이므로 $\iota(m) \in I$이다. 따라서 그런 $I$는 모두 (i)의 유한집합에 속하고, 유한집합의 부분집합의 1에 의해 유한 개이다.

**(6)** (i) 극대 아이디얼은 소 아이디얼이다(극대 아이디얼과 소 아이디얼의 (4)). 거꾸로 $I$가 소 아이디얼이면 그 항목의 (3)에 의해 $\mathcal{O}/I$는 정역이고, (1)에 의해 유한집합이다. [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (1)에 의해 $\mathcal{O}/I$는 체이므로, 극대 아이디얼과 소 아이디얼의 (2)에 의해 $I$는 극대 아이디얼이다. 원소의 개수는 노름의 정의이다.

(ii) $p = [\mathcal{O} : I]$가 소수라 하자. $p \ne 1$이므로 (3)의 (ii)에 의해 $I$는 진아이디얼이다. $J$가 $I \subseteq J$인 아이디얼이면 $J \ne \{0\}$이고, (3)의 (i)에 의해 $[\mathcal{O} : J]$는 $p$를 나누므로 $1$이거나 $p$이다. 앞의 경우에는 (3)의 (ii)에 의해 $J = \mathcal{O}$이고, 뒤의 경우에는 (3)의 (i)에 의해 $J = I$이다. 따라서 $I$는 극대 아이디얼이고, (i)에 의해 소 아이디얼이다.

**(7)** 수체의 정수환의 (6)에 의해 $\sigma(\mathcal{O}_K) = \mathcal{O}_{\sigma(K)}$이고, 수체의 매장의 (1)의 (i)에 의해 $\sigma$는 단사이다. 따라서 공역을 $\mathcal{O}' = \mathcal{O}_{\sigma(K)}$로 둔 $\sigma : \mathcal{O} \to \mathcal{O}'$은 $\sigma(1) = 1$인 환 동형사상이고, 그 역함수도 환 동형사상이다([[ring-homomorphism|환 준동형]]의 (6)의 (iii)).

(i) $x, y \in I$이고 $r \in \mathcal{O}$이면 $\sigma(x) - \sigma(y) = \sigma(x - y)$이고 $\sigma(r)\sigma(x) = \sigma(rx)$이다. $\mathcal{O}'$의 원소는 모두 $\sigma(r)$ 꼴이므로 $\sigma(I)$는 $\mathcal{O}'$의 아이디얼이고, $\sigma$가 단사이므로 $\{0\}$이 아니다. $x, y \in \mathcal{O}$에 대하여 $x - y \in I$인 것은 정확히 $\sigma(x) - \sigma(y) \in \sigma(I)$일 때이다. 따라서 $x + I$에 $\sigma(x) + \sigma(I)$를 대응시키는 함수 $\mathcal{O}/I \to \mathcal{O}'/\sigma(I)$가 있고, 이것은 전단사이다. 그러므로 두 노름은 같다.

(ii) $I$가 소 아이디얼이라 하자. (i)과 (3)의 (ii)에 의해 $\sigma(I)$는 진아이디얼이다. $\sigma(x)\sigma(y) \in \sigma(I)$이면 $xy \in I$이므로 $x \in I$이거나 $y \in I$이고, $\sigma(x) \in \sigma(I)$이거나 $\sigma(y) \in \sigma(I)$이다. 곧 $\sigma(I)$는 소 아이디얼이다. 역은 같은 논법을 $\sigma$의 역함수에 쓴 것이다.

(iii) $\sigma$가 전단사이므로 $I \subseteq J$인 것은 정확히 $\sigma(I) \subseteq \sigma(J)$일 때이다. 아이디얼의 곱의 (1)에 의해 $IJ$는 $x \in I$, $y \in J$인 모든 $xy$를 품는 가장 작은 아이디얼이다. (i)에서 본 대로 $\sigma$와 그 역함수는 두 환의 아이디얼을 포함 관계를 지키며 서로 옮기므로, $\sigma(IJ)$는 모든 $\sigma(x)\sigma(y)$를 품는 $\mathcal{O}'$의 가장 작은 아이디얼이다. 이것은 $\sigma(I)\sigma(J)$이다.

**(8)** 수체의 정수환의 (9)에 의해 $\mathcal{O}_K$와 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]] $\mathcal{O}_d$는 같은 환이고, 두 노름은 모두 그 덧셈군에서의 $I$의 지표이다.
:::

## 예시와 반례

:::example[차수가 1 일 때]
$K = \iota(\mathbb{Q})$이면 $\mathcal{O}_K = \iota(\mathbb{Z})$이고, $\{0\}$이 아닌 아이디얼은 자연수 $m$에 대한 $\iota(m\mathbb{Z})$입니다. 그 노름은 $m$입니다. (6)은 $\iota(m\mathbb{Z})$가 소 아이디얼인 것과 극대 아이디얼인 것과 $m$이 소수인 것이 같은 말이라는 익숙한 사실이 됩니다.
:::

:::example[삼차체에서 노름이 5 인 아이디얼]
$\gamma = \iota(\sqrt[3]{2})$, $K = \iota(\mathbb{Q})(\gamma)$이면 $1, \gamma, \gamma^2$은 정수 기저입니다([[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (3)). $3^3 = 27$을 $5$로 나눈 나머지가 $2$이므로, $\gamma$ 자리에 $3$을 넣어 법 $5$로 읽는 것은 정수환에서 $\mathbb{Z}_5$로의 환 준동형입니다. 그 핵을 $I$라 합시다. $I$는
$$
\iota(x) + \iota(y)\gamma + \iota(z)\gamma^2
$$
가운데 $x + 3y + 9z$가 $5$의 배수인 것 전체이고, $\iota(5)$, $\gamma - 3$, $\gamma^2 - 9$가 그 $\mathbb{Z}$-기저입니다. 바꿈 행렬의 행렬식은
$$
\det \begin{pmatrix} 5 & -3 & -9 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} = 5
$$
이므로 $I$의 노름은 $5$이고, (6)의 (ii)에 의해 $I$는 소 아이디얼입니다. $1 + \gamma^2$은 $1 + 9 = 10$이므로 $I$에 듭니다. 매장의 값은 $4$의 세 세제곱근 $t$에 대한 $1 + t$이고 그 곱은 $1 + 4 = 5$이므로 노름은 $5$입니다. $(1 + \gamma^2)\mathcal{O}_K \subseteq I$이고 두 노름이 같으므로 (3)에 의해 $I = (1 + \gamma^2)\mathcal{O}_K$입니다.
:::

:::counterexample[노름이 같은 서로 다른 두 아이디얼]
(3)에서 노름이 같으면 두 아이디얼이 같다고 한 것은 한쪽이 다른 쪽에 포함될 때입니다. $K = \iota(\mathbb{Q})(i)$에서 $(3 + 2i)\mathcal{O}_K$와 $(3 - 2i)\mathcal{O}_K$는 노름이 모두 $13$입니다. 두 아이디얼이 같다면 그 아이디얼은 합 $6$과 $\iota(13)$을 품으므로 $13 - 2 \cdot 6 = 1$도 품게 되는데, 노름이 $1$이 아니므로 그럴 수 없습니다.
:::

:::counterexample[노름이 소수가 아닌 소 아이디얼]
(6)의 (ii)의 역은 성립하지 않습니다. $K = \iota(\mathbb{Q})(i)$에서 $\iota(3)\mathcal{O}_K$의 노름은 $3^2 = 9$입니다. $x$, $y$가 정수이고 $3$이 둘 다 나누지는 않으면 $x^2 + y^2$은 $3$의 배수가 아닙니다. 제곱수를 $3$으로 나눈 나머지는 $0$이거나 $1$이기 때문입니다. 그러면 $c(x^2 + y^2) \equiv 1 \pmod 3$인 정수 $c$가 있고, $x + yi$의 잉여류는 $c(x - yi)$의 잉여류를 역원으로 갖습니다. 따라서 $\mathcal{O}_K / \iota(3)\mathcal{O}_K$는 원소가 $9$개인 체이고 $\iota(3)\mathcal{O}_K$는 소 아이디얼입니다.
:::

## 확인 질문

:::check[아이디얼 {0} 에 노름을 정하지 않는 까닭은 무엇일까요?]
$\mathcal{O}_K / \{0\}$의 원소는 $\mathcal{O}_K$의 원소와 하나씩 대응하고, $\mathcal{O}_K$는 $\iota(\mathbb{Z})$를 품으므로 유한집합이 아닙니다. 지표가 유한하지 않으니 $[\mathcal{O}_K : \{0\}]$이라는 자연수가 없습니다. (6)의 (i)도 $\{0\}$에는 쓸 수 없습니다. $\{0\}$은 $\mathcal{O}_K$가 정역이므로 소 아이디얼이지만, $\mathcal{O}_K$가 체가 아니므로 극대 아이디얼은 아닙니다.
:::

:::check[아이디얼 I 가 ι(4) 와 ι(9) 를 모두 품으면 I 의 노름은 얼마일까요?]
$9 - 2 \cdot 4 = 1$이므로 $1 \in I$이고 $I = \mathcal{O}_K$입니다. 노름은 $1$입니다. (4)의 (ii)로도 알 수 있습니다. 노름은 $4^n$과 $9^n$을 모두 나누는데, 이 두 수의 양의 공약수는 $1$뿐입니다.
:::

:::check[차수가 3 인 수체에서 노름이 4 인 원소 α 를 품는 아이디얼의 노름은 무엇일 수 있을까요?]
(4)의 (ii)에 의해 노름은 $4$를 나누므로 $1$, $2$, $4$ 가운데 하나입니다. $4$이면 (3)에 의해 그 아이디얼은 $\alpha\mathcal{O}_K$입니다. $1$이면 $\mathcal{O}_K$입니다. 노름이 $2$인 아이디얼이 실제로 있는지는 $\alpha$와 수체에 따라 다릅니다. 있다면 (6)의 (ii)에 의해 소 아이디얼입니다.
:::
