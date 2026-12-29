---
title: 평탄 가군
title_en: Flat Modules
aliases: [평탄성, 평탄한 가군, 플랫 가군, 완전열을 보존하는 가군, flat module, flatness, exactness of tensoring]
kind: definition
field: ring-theory
msc: ["13C11", "13B30"]
level: undergrad
summary: "텐서곱해도 단사 준동형이 단사로 남는 가군을 평탄 가군이라 한다. 평탄 가군과의 텐서곱은 모든 완전열을 보존한다. 자유 가군과 사영 가군, 분수환은 평탄하고, 평탄성은 직합, 텐서곱, 스칼라의 확대에서 지켜진다. 평탄 가군에서는 영인자가 아닌 스칼라가 원소를 없애지 않으므로 법 n 의 정수는 정수환 위에서 평탄하지 않다."
requires: [injective-surjective-bijective, integers-modulo-n, field, integral-domain, ideal, polynomial-ring-in-several-variables, module, submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, restriction-of-scalars, quotient-module, direct-sum-of-modules, internal-direct-sum-of-submodules, independence-and-basis-of-modules, free-module, free-module-on-a-set, monic-relation-of-an-endomorphism, exact-sequence-of-modules, ring-of-fractions, module-of-fractions, finitely-generated-projective-module, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-with-a-quotient-ring, tensor-product-of-modules-examples, symmetry-and-associativity-of-tensor-product, tensor-product-and-direct-sums, right-exactness-of-tensor-product, extension-of-scalars, tensor-product-and-fractions]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Flat modules and flat ring maps 절(Section 00H9), Definition 00HB, algebra.tex:8627–8645; Lemma 0BBY, algebra.tex:8650–8664; Lemma 05UT, algebra.tex:8666–8676; Lemma 00HC, algebra.tex:8678–8712; Lemma 00HI, algebra.tex:8895–8907; Lemma 00HT 의 (1)과 (2), algebra.tex:9202–9208"
    checked: original
    note: "출처는 모든 완전열을 보존한다는 (1)의 (ii)를 정의로 삼고, 단사를 보존한다는 조건이 이것과 같음은 Lemma 00HD 의 증명에서 보인다. 00HI 가 (6)의 (i), 00HC 가 (6)의 (ii), 00HT 의 (1)과 (2)가 (7)의 (i)과 (ii), 0BBY 가 (8)의 (ii)에 해당한다. 05UT 는 평탄 가군들의 유향계의 쌍극한이 평탄하다는 것으로, 부분가군의 합집합에서는 (5)와 겹친다. 출처는 쌍극한의 완전성을 쓰지만 (1)의 (iv)의 증명은 텐서 하나가 0 이 되는 유한 증거만 쓴다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "8장 1절, 보기 1), p.446; 보기 2), 3), 5), p.447; 직합에 관한 문장, p.448; Fact 1.6, p.448; Theorem 1.11, Corollary 1.12, Corollary 1.14, p.451; Corollary 1.15, p.452; Exercise 16, p.476–477"
    checked: original
    note: "출처는 원소 사이의 관계식으로 평탄 가군을 정의하고 Theorem 1.11 에서 단사와 완전열의 보존이 그것과 같음을 보인다. 보기 1)은 유한한 기저가 있는 경우의 (3), 보기 2)는 (5)에서 평탄한 부분가군들 가운데 어느 둘도 그 가운데 하나에 함께 들어가는 경우, 보기 3)은 (8)의 (iii), 보기 5)는 (9)의 두 부정원이 생성한 아이디얼이다. Fact 1.6 이 (7)의 (i)과 (iii), Theorem 1.11 의 조건 3 이 (8)의 (i)의 동형, Corollary 1.12 가 (4), Corollary 1.14 가 (8)의 (ii)의 일반형, Corollary 1.15 가 (6)의 (i)이다. Exercise 16 은 임의의 집합을 번호로 쓰는 직합을 만들며 (3)과 (4)의 무한 직합에 해당한다."
  - ref: mathlib4-modules
    loc: "Mathlib/RingTheory/Flat/Basic.lean:92–122"
    checked: original
    note: "이 파일은 (1)의 (iv), 곧 유한생성 가군의 유한생성 부분가군만 보는 조건을 정의로 삼는다. 임의의 단사 준동형을 유한생성인 경우로 줄이는 보조정리가 그 앞에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. 부분가군은 [[submodule|부분가군]]의 뜻이고, $R$-준동형, 동형사상, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것, 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. 완전하다는 말과 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다. 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]의 것, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다.

**평탄 가군.** $R$-가군 $M$이 **평탄 가군**(flat module)인 것, 또는 $M$이 $R$ 위에서 **평탄하다**는 것은 정확히, 모든 $R$-가군 $N'$, $N$과 모든 [[injective-surjective-bijective|단사]] $R$-준동형 $\varphi : N' \to N$에 대하여
$$
\varphi \otimes i_M : N' \otimes_R M \to N \otimes_R M
$$
이 단사인 것이다. $N'$과 $N$은 유한생성이 아니어도 된다. $M$이 왼쪽 자리에 있는 $i_M \otimes \varphi$로 정해도 같은 뜻이다.

다음이 성립한다. $M$과 $M'$은 $R$-가군이다.

1. (같은 말) 다음 넷은 서로 같다.
   - (i) $M$은 평탄 가군이다.
   - (ii) $N' \xrightarrow{\varphi} N \xrightarrow{\psi} N''$이 $N$에서 완전한 $R$-가군과 $R$-준동형의 열이면, $N' \otimes_R M \xrightarrow{\varphi \otimes i_M} N \otimes_R M \xrightarrow{\psi \otimes i_M} N'' \otimes_R M$은 가운데에서 완전하다.
   - (iii) $0 \to N' \xrightarrow{\varphi} N \xrightarrow{\psi} N'' \to 0$이 짧은 완전열이면 $0 \to N' \otimes_R M \to N \otimes_R M \to N'' \otimes_R M \to 0$도 짧은 완전열이다.
   - (iv) $N$이 유한생성 $R$-가군이고 $N'$이 $N$의 유한생성 부분가군이면, 포함 함수 $j : N' \to N$에 대하여 $j \otimes i_M$은 단사이다.
2. (동형과 유한 직합) $M$이 평탄하고 $M \cong M'$이면 $M'$도 평탄하다. $n \ge 0$이고 $M_1, \dots, M_n$이 $R$-가군의 열이면, $\bigoplus_{k=1}^{n} M_k$가 평탄한 것은 정확히 모든 $M_k$가 평탄할 때이다. 직합은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다. 따라서 $M$이 두 부분가군의 [[internal-direct-sum-of-submodules|내부 직합]]이면, $M$이 평탄한 것은 정확히 두 부분가군이 모두 평탄할 때이다.
3. (자유 가군과 사영 가군) $X$가 집합이면 [[free-module-on-a-set|집합 위의 자유 가군]] $R^{(X)}$는 평탄하다. $X$는 무한집합이어도 된다. 특히 $R$와 영가군, 길이가 유한한 [[independence-and-basis-of-modules|기저]]가 있는 가군은 평탄하다. [[finitely-generated-projective-module|사영 가군]]은 평탄하다.
4. (텐서곱) $M$과 $M'$이 평탄하면 $M \otimes_R M'$도 평탄하다. $M$이 평탄하고 $X$가 집합이면 [[tensor-product-and-direct-sums|텐서곱과 직합]]의 $M^{(X)}$도 평탄하다.
5. (평탄한 부분가군으로 덮기) $M$의 모든 유한생성 부분가군 $A$에 대하여 $A \subseteq P$이고 평탄한 $M$의 부분가군 $P$가 있으면 $M$은 평탄하다. 특히 $M$의 모든 유한생성 부분가군이 평탄하면 $M$은 평탄하다.
6. (환 바꾸기) $S$도 단위원을 갖는 가환환이고 $\eta : R \to S$가 $\eta(1) = 1$인 환 준동형이라 하자. $S$-가군은 $\eta$를 따라 [[restriction-of-scalars|스칼라를 제한하여]] $R$-가군으로도 본다.
   - (i) $M$이 $R$ 위에서 평탄하면 [[extension-of-scalars|스칼라의 확대]] $S \otimes_R M$은 $S$ 위에서 평탄하다.
   - (ii) (추이) $S$가 $R$-가군으로 평탄하고 $P$가 $S$ 위에서 평탄한 $S$-가군이면 $P$는 $R$ 위에서 평탄하다.
   - (iii) $I$가 $R$의 진[[ideal|아이디얼]]이고 $M$이 평탄하면 $M/IM$은 $R/I$ 위에서 평탄하다.
   - (iv) $P$가 사영 $R$-가군이면 $S \otimes_R P$는 사영 $S$-가군이다.
7. (분수가군) $U$가 $0 \notin U$인 $R$의 [[ring-of-fractions|곱셈에 닫힌 집합]]이라 하자.
   - (i) $U^{-1}R$는 $R$-가군으로 평탄하다.
   - (ii) $L$이 $U^{-1}R$-가군이면, $L$이 $R$ 위에서 평탄한 것은 정확히 $U^{-1}R$ 위에서 평탄할 때이다.
   - (iii) $M$이 $R$ 위에서 평탄하면 [[module-of-fractions|분수가군]] $U^{-1}M$은 $U^{-1}R$ 위에서도 $R$ 위에서도 평탄하다.
8. (아이디얼) $M$이 평탄하고 $I$, $J$가 $R$의 아이디얼이라 하자. $IM$은 [[monic-relation-of-an-endomorphism|아이디얼과 가군의 곱]]이다.
   - (i) $a \otimes x$를 $ax$로 보내는 $R$-준동형 $I \otimes_R M \to IM$은 동형사상이다.
   - (ii) $(I \cap J)M = IM \cap JM$이다.
   - (iii) $a \in R$이고 $ra = 0$인 $r \in R$이 $0$뿐이면, $ax = 0_M$인 $x \in M$은 $0_M$뿐이다. 특히 $R$가 [[integral-domain|정역]]이고 $a \ne 0$이면 $ax = 0_M$에서 $x = 0_M$이 나온다.
9. (평탄하지 않은 가군) $n \ge 2$이면 $\mathbb{Z}$-가군 [[integers-modulo-n|법 n의 정수]] $\mathbb{Z}_n$은 평탄하지 않다. $F$가 [[field|체]]이고 $R = F[X, Y]$([[polynomial-ring-in-several-variables|여러 변수의 다항식환]])이면, $X$와 $Y$가 생성한 아이디얼 $I = \{Xp + Yq : p, q \in R\}$은 $R$-가군으로 평탄하지 않다. 따라서 평탄 가군의 몫가군과 부분가군은 평탄하지 않을 수 있다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules. Submodules are those of submodules, $R$-homomorphisms, isomorphisms and the identity function $i_M$ are those of module homomorphisms, and finite generation is that of generated submodules and finitely generated modules. Exactness and short exact sequences are those of exact sequences of modules. Tensor products are those of the tensor product of modules, and the tensor product of homomorphisms is that of the tensor product of module homomorphisms.

**Flat modules.** An $R$-module $M$ is a **flat module**, or $M$ is **flat** over $R$, if and only if for all $R$-modules $N'$, $N$ and every injective $R$-homomorphism $\varphi : N' \to N$ the homomorphism
$$
\varphi \otimes i_M : N' \otimes_R M \to N \otimes_R M
$$
is injective. $N'$ and $N$ need not be finitely generated. Defining it by $i_M \otimes \varphi$, with $M$ in the left place, gives the same meaning.

The following hold. $M$ and $M'$ are $R$-modules.

1. (Equivalent conditions) The following four are equivalent.
   - (i) $M$ is a flat module.
   - (ii) If $N' \xrightarrow{\varphi} N \xrightarrow{\psi} N''$ is a sequence of $R$-modules and $R$-homomorphisms exact at $N$, then $N' \otimes_R M \xrightarrow{\varphi \otimes i_M} N \otimes_R M \xrightarrow{\psi \otimes i_M} N'' \otimes_R M$ is exact in the middle.
   - (iii) If $0 \to N' \xrightarrow{\varphi} N \xrightarrow{\psi} N'' \to 0$ is a short exact sequence, then so is $0 \to N' \otimes_R M \to N \otimes_R M \to N'' \otimes_R M \to 0$.
   - (iv) If $N$ is a finitely generated $R$-module and $N'$ is a finitely generated submodule of $N$, then $j \otimes i_M$ is injective for the inclusion $j : N' \to N$.
2. (Isomorphisms and finite direct sums) If $M$ is flat and $M \cong M'$, then $M'$ is flat. If $n \ge 0$ and $M_1, \dots, M_n$ is a sequence of $R$-modules, then $\bigoplus_{k=1}^{n} M_k$ is flat if and only if every $M_k$ is flat. Direct sums are those of finite direct sums of modules. Hence if $M$ is the internal direct sum of two submodules, $M$ is flat if and only if both submodules are flat.
3. (Free modules and projective modules) If $X$ is a set, the free module $R^{(X)}$ on the set is flat. $X$ may be infinite. In particular $R$, the zero module and modules with a basis of finite length are flat. Projective modules are flat.
4. (Tensor products) If $M$ and $M'$ are flat, so is $M \otimes_R M'$. If $M$ is flat and $X$ is a set, then the module $M^{(X)}$ of tensor products and direct sums is flat.
5. (Covering by flat submodules) If for every finitely generated submodule $A$ of $M$ there is a flat submodule $P$ of $M$ with $A \subseteq P$, then $M$ is flat. In particular, if every finitely generated submodule of $M$ is flat, then $M$ is flat.
6. (Change of rings) Let $S$ also be a commutative ring with identity and $\eta : R \to S$ a ring homomorphism with $\eta(1) = 1$. $S$-modules are also regarded as $R$-modules by restriction of scalars along $\eta$.
   - (i) If $M$ is flat over $R$, the extension of scalars $S \otimes_R M$ is flat over $S$.
   - (ii) (Transitivity) If $S$ is flat as an $R$-module and $P$ is an $S$-module flat over $S$, then $P$ is flat over $R$.
   - (iii) If $I$ is a proper ideal of $R$ and $M$ is flat, then $M/IM$ is flat over $R/I$.
   - (iv) If $P$ is a projective $R$-module, then $S \otimes_R P$ is a projective $S$-module.
7. (Modules of fractions) Let $U$ be a multiplicatively closed subset of $R$ with $0 \notin U$.
   - (i) $U^{-1}R$ is flat as an $R$-module.
   - (ii) If $L$ is a $U^{-1}R$-module, then $L$ is flat over $R$ if and only if it is flat over $U^{-1}R$.
   - (iii) If $M$ is flat over $R$, the module of fractions $U^{-1}M$ is flat both over $U^{-1}R$ and over $R$.
8. (Ideals) Let $M$ be flat and let $I$, $J$ be ideals of $R$. $IM$ is the product of an ideal and a module.
   - (i) The $R$-homomorphism $I \otimes_R M \to IM$ sending $a \otimes x$ to $ax$ is an isomorphism.
   - (ii) $(I \cap J)M = IM \cap JM$.
   - (iii) If $a \in R$ and $0$ is the only $r \in R$ with $ra = 0$, then $0_M$ is the only $x \in M$ with $ax = 0_M$. In particular, if $R$ is an integral domain and $a \ne 0$, then $ax = 0_M$ implies $x = 0_M$.
9. (Modules that are not flat) If $n \ge 2$, the $\mathbb{Z}$-module $\mathbb{Z}_n$ of integers modulo $n$ is not flat. If $F$ is a field and $R = F[X, Y]$ (the polynomial ring in several variables), the ideal $I = \{Xp + Yq : p, q \in R\}$ generated by $X$ and $Y$ is not flat as an $R$-module. Hence quotient modules and submodules of flat modules may fail to be flat.
:::

## 직관

텐서곱은 완전열의 오른쪽 부분을 지키지만 왼쪽 끝의 단사는 깨뜨릴 수 있습니다. $2\mathbb{Z} \to \mathbb{Z}$에 $\mathbb{Z}_2$를 텐서곱하면 영 준동형이 되는 것이 그 예입니다. 어떤 가군은 이런 일을 일으키지 않습니다. 그런 가군이 평탄 가군입니다.

단사가 깨진다는 것은 $N'$ 안에서는 $0$이 아니던 텐서가 더 큰 $N$ 안에서 $0$이 된다는 뜻입니다. $N$에는 $N'$에 없는 원소가 있어서 텐서를 고쳐 쓰는 방법이 더 많기 때문입니다. $M$이 평탄하면 $N$에서 $0$이 되는 것은 $N'$에서 이미 $0$입니다. 그래서 평탄한 $M$과의 텐서곱에서는 어느 가군 안에서 계산하는지를 덜 걱정해도 됩니다.

정의는 모든 가군 $N'$, $N$에 대한 말입니다. (1)의 (iv)는 유한생성인 것만 보면 된다고 말합니다. 텐서 하나가 $0$이 되는 데는 원소와 관계식이 유한 개만 쓰이기 때문입니다.

정역에서 평탄성은 원소가 스칼라에 의해 사라지지 않는 성질을 포함합니다((8)의 (iii)). 하지만 (9)의 아이디얼 $I$는 정역의 부분가군이라 그런 원소가 없는데도 평탄하지 않습니다. 스칼라 하나의 문제가 아니라 여러 원소 사이의 관계식의 문제가 남아 있습니다.

## 증명

:::idea
(1)은 텐서곱의 오른쪽 완전성에 단사 하나를 보태는 것과, 텐서가 $0$이 되는 유한 증거로 이루어진다. 나머지는 $\varphi \otimes i_M$을 이미 아는 동형사상으로 옮겨 단사인지 읽는 것이다.
:::

:::hint
(1)의 (ii)에서 $\psi$를 전사 $N \to \operatorname{Ran} \psi$와 포함 함수 $\operatorname{Ran} \psi \to N''$의 합성으로 나누어 보라.
:::

:::hint
(6)의 (ii)에서 $N \otimes_R P$는 스칼라의 확대의 (8)에 의해 $(S \otimes_R N) \otimes_S P$와 같다.
:::

:::hint
(8)의 (ii)에서 $r$을 $(r + I, r + J)$로 보내는 $R \to R/I \oplus R/J$의 핵은 $I \cap J$이다.
:::

:::proof
자리를 바꾸어도 뜻이 같다는 것은 [[symmetry-and-associativity-of-tensor-product|텐서곱의 교환과 결합]]의 (1)의 동형사상들이 $\varphi \otimes i_M$을 $i_M \otimes \varphi$로 옮긴다는 데서 나온다. $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이다.

**(1)** (i) ⇒ (ii). $C = \operatorname{Ran} \psi$라 하고 $\psi$를 전사 $\psi_0 : N \to C$와 포함 함수 $l : C \to N''$의 합성으로 쓴다. $N' \to N \xrightarrow{\psi_0} C \to 0$은 완전하므로 [[right-exactness-of-tensor-product|텐서곱의 오른쪽 완전성]]의 (1)에 의해 $\operatorname{Ran}(\varphi \otimes i_M) = \operatorname{Ker}(\psi_0 \otimes i_M)$이다. $\psi \otimes i_M = (l \otimes i_M) \circ (\psi_0 \otimes i_M)$이고 $l \otimes i_M$은 (i)에 의해 단사이므로 $\operatorname{Ker}(\psi \otimes i_M) = \operatorname{Ker}(\psi_0 \otimes i_M)$이다.

(ii) ⇒ (iii). $0 \to N' \to N$이 $N'$에서 완전하고 영가군과의 텐서곱은 영가군이므로 $\varphi \otimes i_M$은 단사이다. 나머지는 오른쪽 완전성이다.

(iii) ⇒ (i). $\varphi : N' \to N$이 단사이면 $0 \to N' \to N \to N/\operatorname{Ran} \varphi \to 0$은 짧은 완전열이다. $N/\operatorname{Ran} \varphi$는 [[quotient-module|몫가군]]이다. 따라서 $\varphi \otimes i_M$은 단사이다.

(i) ⇒ (iv)는 분명하다. (iv) ⇒ (i). $\varphi : N' \to N$이 단사이고 $t = \sum_{k=1}^{n} z_k \otimes x_k \in N' \otimes_R M$이 $(\varphi \otimes i_M)(t) = \sum_k \varphi(z_k) \otimes x_k = 0$을 만족한다고 하자. 가군의 텐서곱의 (7)의 (ii)에 의해 모든 $\varphi(z_k)$를 품는 $N$의 유한생성 부분가군 $N_1$이 있어 $N_1 \otimes_R M$에서 $\sum_k \varphi(z_k) \otimes x_k = 0$이다. $N_0 = \operatorname{span}_R(\varphi(z_1), \dots, \varphi(z_n))$은 $N_1$의 유한생성 부분가군이므로 (iv)에 의해 $N_0 \otimes_R M$에서 이미 $\sum_k \varphi(z_k) \otimes x_k = 0$이다. $\varphi$는 단사이므로 $N_0$의 원소 $\varphi(z)$를 $z$로 보내는 $R$-준동형 $\chi : N_0 \to N'$이 있다. $\chi \otimes i_M$을 쓰면 $t = \sum_k z_k \otimes x_k = 0$이다.

**(2)** $\theta : M \to M'$이 동형사상이면 $\varphi \otimes i_{M'} = (i_N \otimes \theta) \circ (\varphi \otimes i_M) \circ (i_{N'} \otimes \theta^{-1})$이고 양쪽의 $i \otimes \theta$, $i \otimes \theta^{-1}$은 동형사상이다. 직합은 텐서곱과 직합의 (2)에서 직합을 오른쪽 자리에 둔 것이다. 거기에 따르면 $\varphi$와 $\bigoplus_k M_k$의 항등함수의 텐서곱이 단사인 것은 정확히 모든 $\varphi \otimes i_{M_k}$가 단사일 때이다. 모든 $k$에서 $M_k$가 평탄하면 직합이 평탄하고, 직합이 평탄하면 단사인 $\varphi$마다 모든 $\varphi \otimes i_{M_k}$가 단사이므로 모든 $M_k$가 평탄하다. 두 부분가군의 내부 직합은 그 둘의 직합과 동형이다.

**(3)** $R^{(X)}$는 텐서곱과 직합의 (4)이다. 길이 $n$인 기저가 있는 가군은 $R^n$과 동형이고([[free-module|자유 가군과 기저의 보편 성질]]의 (1)), $R^n$은 $X = \{1, \dots, n\}$인 경우이다. $R$는 $R^1$과 동형이고 영가군은 $R^0$이다. $P$가 사영 가군이면 유한생성 사영 가군의 (1)에 의해 $P \oplus Q \cong R^n$인 $Q$와 $n$이 있으므로 (2)에 의해 $P$는 평탄하다.

**(4)** $\varphi : N' \to N$이 단사이면 $\varphi \otimes i_M$이 단사이고, 따라서 $(\varphi \otimes i_M) \otimes i_{M'}$도 단사이다. 텐서곱의 교환과 결합의 (3)의 동형사상들은 이것을 $\varphi \otimes i_{M \otimes_R M'}$으로 옮긴다. 텐서곱과 직합의 (3)에 의해 $M^{(X)} \cong R^{(X)} \otimes_R M$이므로 둘째 문장은 (3)과 첫 문장에서 나온다.

**(5)** $\varphi : N' \to N$이 단사이고 $N \otimes_R M$에서 $\sum_{k=1}^{n} \varphi(z_k) \otimes x_k = 0$이라 하자($z_k \in N'$, $x_k \in M$). 가군의 텐서곱의 (7)의 (ii)에 의해 모든 $x_k$를 품는 $M$의 유한생성 부분가군 $A$가 있어 $N \otimes_R A$에서 $\sum_k \varphi(z_k) \otimes x_k = 0$이다. $A \subseteq P$인 평탄한 부분가군 $P$를 잡으면 $N \otimes_R P$에서도 이 합은 $0$이다. $P$가 평탄하므로 $N' \otimes_R P$에서 $\sum_k z_k \otimes x_k = 0$이고, 포함 함수 $P \to M$으로 옮기면 $N' \otimes_R M$에서도 $0$이다.

**(6)** (i) $\theta : P' \to P$가 단사 $S$-준동형이라 하자. 스칼라의 확대의 (8)에서 $\varphi = i_M$으로 두면, 그 동형사상들은 $i_{S \otimes_R M} \otimes \theta : (S \otimes_R M) \otimes_S P' \to (S \otimes_R M) \otimes_S P$를 $i_M \otimes \theta : M \otimes_R P' \to M \otimes_R P$로 옮긴다. $\theta$는 단사인 $R$-준동형이고 $M$은 $R$ 위에서 평탄하므로 뒤의 것은 단사이고, 앞의 것도 단사이다.

(ii) $\varphi : N' \to N$이 단사 $R$-준동형이면 $i_S \otimes \varphi : S \otimes_R N' \to S \otimes_R N$은 단사이고 $S$-준동형이다. $P$가 $S$ 위에서 평탄하므로 $(i_S \otimes \varphi) \otimes i_P$는 단사이다. 스칼라의 확대의 (8)의 동형사상들은 이것을 $\varphi \otimes i_P : N' \otimes_R P \to N \otimes_R P$로 옮긴다.

(iii) $S = R/I$이면 스칼라의 확대의 (7)의 (ii)에 의해 $S \otimes_R M \cong M/IM$이 $R/I$-가군의 동형이다. (i)과 (2)를 쓴다.

(iv) $P \oplus Q \cong R^n$이면 스칼라의 확대의 (2)의 (ii), (4), (5)에 의해 $(S \otimes_R P) \oplus (S \otimes_R Q) \cong S^n$이다. 유한생성 사영 가군의 (1)에 의해 $S \otimes_R P$는 사영 $S$-가군이다.

**(7)** (i) [[tensor-product-and-fractions|텐서곱과 분수가군]]의 (2)이다. (ii) $L$이 $U^{-1}R$ 위에서 평탄하면 (i)과 (6)의 (ii)에 의해 $R$ 위에서 평탄하다. 거꾸로 $L$이 $R$ 위에서 평탄하면 (6)의 (i)에 의해 $U^{-1}R \otimes_R L$은 $U^{-1}R$ 위에서 평탄하고, 텐서곱과 분수가군의 (4)의 (ii)에 의해 $L$은 이 $U^{-1}R$-가군과 동형이다. (iii) 텐서곱과 분수가군의 (1)에 의해 $U^{-1}M \cong U^{-1}R \otimes_R M$이므로 (6)의 (i)에 의해 $U^{-1}R$ 위에서 평탄하고, (ii)에 의해 $R$ 위에서도 평탄하다.

**(8)** $r \otimes x$를 $rx$로 보내는 동형사상 $R \otimes_R M \to M$([[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (1))을 $\varepsilon$이라 하자.

(i) $\mu : I \otimes_R M \to IM$은 R/I 와의 텐서곱의 (6)에 의해 전사이다. 포함 함수 $k : I \to R$에 대하여 $\varepsilon \circ (k \otimes i_M)$은 $a \otimes x$를 $ax$로 보내므로 $\mu$에 포함 함수 $IM \to M$을 합성한 것이다. $k \otimes i_M$이 단사이므로 $\mu$는 단사이다.

(ii) $r$을 $(r + I, r + J)$로 보내는 $R$-준동형 $f : R \to R/I \oplus R/J$의 핵은 $I \cap J$이다. 따라서 $I \cap J \to R \xrightarrow{f} R/I \oplus R/J$는 $R$에서 완전하고, (1)의 (ii)에 의해 $M$을 텐서곱한 열은 가운데에서 완전하다. $\varepsilon$으로 $R \otimes_R M$을 $M$으로 바꾸고, 텐서곱과 직합의 (2)와 R/I 와의 텐서곱의 (2)로 오른쪽을 $M/IM \oplus M/JM$으로 바꾸면 둘째 준동형은 $x$를 $(x + IM, x + JM)$으로 보낸다. 그 핵은 $IM \cap JM$이다. 첫째 준동형의 상은 $a \in I \cap J$, $x \in M$인 $ax$의 유한 합 전체, 곧 $(I \cap J)M$이다.

(iii) $r$을 $ra$로 보내는 $R$-준동형 $m_a : R \to R$는 가정에 의해 단사이므로 $m_a \otimes i_M$은 단사이다. $\varepsilon \circ (m_a \otimes i_M) \circ \varepsilon^{-1}$은 $x$를 $ax$로 보낸다.

**(9)** $\mathbb{Z}$에서 $rn = 0$이면 $r = 0$이지만, $\mathbb{Z}_n$에서 $n[1] = [0]$이고 $[1] \ne [0]$이다. (8)의 (iii)에 의해 $\mathbb{Z}_n$은 평탄하지 않다. $I$에 대해서는 [[tensor-product-of-modules-examples|가군의 텐서곱의 예]]의 (3)의 (iii)에 의해 포함 함수 $k : I \to R$에 대하여 $k \otimes i_I$가 단사가 아니다. $\mathbb{Z}_n$은 평탄 가군 $\mathbb{Z}$의 몫가군 $\mathbb{Z}/n\mathbb{Z}$이고 $I$는 평탄 가군 $R$의 부분가군이다.
:::

## 예시와 반례

:::example[$\mathbb{Q}$는 $\mathbb{Z}$ 위에서 평탄하다]
$\mathbb{Q}$는 $\mathbb{Z}$의 분수환이므로 (7)의 (i)에 의해 $\mathbb{Z}$ 위에서 평탄합니다. 그러나 $\mathbb{Q}$는 유한생성 $\mathbb{Z}$-가군이 아니므로 이 강의의 뜻에서 사영 가군이 아니고, 길이가 유한한 기저도 없습니다. 평탄 가군은 사영 가군보다 넓은 말입니다. 유한생성 부분가군으로도 볼 수 있습니다. 분수 $\frac{a_1}{b_1}, \dots, \frac{a_n}{b_n}$은 모두 $\frac{1}{b_1 \cdots b_n}$의 정수배이고, $\mathbb{Z}\frac{1}{b}$는 $\mathbb{Z}$와 동형이므로 (5)의 조건이 성립합니다.
:::

:::example[자유 가군이 아닌 평탄 가군]
$R = \mathbb{Z}_6$이면 $\{[0], [2], [4]\}$와 $\{[0], [3]\}$은 $\mathbb{Z}_6$의 내부 직합 인자이므로 (2)와 (3)에 의해 $\mathbb{Z}_6$ 위에서 평탄합니다. 뒤의 것은 $\mathbb{Z}_2$와 원소의 개수가 같은 덧셈군입니다. 같은 덧셈군이 $\mathbb{Z}$ 위에서는 평탄하지 않습니다. 평탄성은 어느 환 위의 가군으로 보는지에 달려 있습니다. $\mathbb{Z}_6$에서는 $[2][3] = [0]$이므로 $[2]$가 (8)의 (iii)의 가정을 만족하지 않아 모순이 없습니다.
:::

:::counterexample[(8)의 (ii)에서 평탄하다는 가정을 뺄 수 없다]
$F$가 체이고 $R = F[X, Y]$, $I = XR$, $J = YR$이며 $M$이 (9)의 아이디얼 $\{Xp + Yq\}$라 합시다. $XY \in XM \cap YM$이므로 $XY \in IM \cap JM$입니다. 그런데 $I \cap J = XYR$이므로 $(I \cap J)M = XYM$이고, $M$의 원소는 상수항이 $0$이므로 $XY \cdot 1$은 $XYM$에 속하지 않습니다. $M$이 평탄하지 않다는 것이 여기서도 보입니다.
:::

## 확인 질문

:::check[$M$이 평탄하고 $N_1$이 $R$-가군 $N$의 부분가군이면 $N_1 \otimes_R M$을 $N \otimes_R M$의 부분가군으로 보아도 되는가?]
됩니다. 포함 함수 $N_1 \to N$에 $i_M$을 텐서곱한 것이 단사이므로 $N_1 \otimes_R M$은 그 상과 동형입니다. $M$이 평탄하지 않으면 안 될 수 있습니다. $2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$는 영가군이 아니지만 $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$에서의 상은 $0$입니다.
:::

:::check[영가군이 아닌 평탄 가군에 영가군이 아닌 가군을 텐서곱하면 영가군이 아닌가?]
영가군일 수 있습니다. $\mathbb{Q}$는 $\mathbb{Z}$ 위에서 평탄하고 $\mathbb{Z}_2$는 영가군이 아니지만 $\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Z}_2 = 0$입니다. 평탄성은 단사를 지킨다는 말이지 $0$이 아닌 가군을 $0$이 아닌 가군으로 보낸다는 말이 아닙니다.
:::
