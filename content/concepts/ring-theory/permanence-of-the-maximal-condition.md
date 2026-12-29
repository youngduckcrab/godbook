---
title: 극대 조건의 유전
title_en: Permanence of the Maximal Condition
aliases: [부분가군과 몫가군의 극대 조건, 극대 조건을 갖는 환 위의 유한생성 가군, permanence of the maximal condition]
kind: theorem
field: ring-theory
msc: ["13E05"]
level: undergrad
summary: "극대 조건은 부분가군과 몫가군으로 내려가고, 부분가군과 그 몫가군이 가지면 전체 가군도 갖는다. 따라서 극대 조건을 갖는 환 위의 유한생성 가군, 그 환의 몫환, 그 환 위에서 가군으로 유한생성인 환이 모두 극대 조건을 갖는다."
requires: [set, function, injective-surjective-bijective, image-and-preimage, mathematical-induction, ring, ring-homomorphism, subring, ideal, polynomial-ring, quotient-ring, module, submodule, sum-and-intersection-of-submodules, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, restriction-of-scalars, direct-sum-of-modules, finitely-generated-module-is-quotient-of-free, modules-vector-spaces-and-abelian-groups, gaussian-integers, non-noetherian-ring-example, maximal-condition-on-submodules]
proof: full
sources:
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Noetherian/Basic.lean:197–211 (isNoetherian_of_range_eq_ker), 213–217 (isNoetherian_iff_submodule_quotient), 313–315 (isNoetherian_of_submodule_of_noetherian), 317–321 (isNoetherian_of_tower), 323–327 (isNoetherian_of_isNoetherianRing_of_finite), 339–341 (IsNoetherianRing.of_finite), 343–345 (isNoetherianRing_of_surjective)"
    checked: original
    note: "출처의 정리들은 IsNoetherian(모든 부분가군이 유한생성)에 대한 것이고, 출처에서 이것은 극대 조건과 동치이다. (1)과 (2)는 isNoetherian_iff_submodule_quotient, (3)은 isNoetherian_of_isNoetherianRing_of_finite, (4)는 isNoetherianRing_of_surjective, (5)는 IsNoetherianRing.of_finite, (6)의 앞부분은 isNoetherian_of_tower 에 해당한다. 출처는 (2)를 완전열에서 부분가군의 순서가 정초적이라는 일반 정리(wellFounded_gt_exact_sequence)로 얻는다. 이 항목은 극대 원소를 두 번 잡는 증명을 정의에서 바로 적는다."
  - ref: stacks-project-algebra
    loc: "Noetherian rings 절, lemma-Noetherian-permanence(태그 00FN), algebra.tex:5997–6032"
    checked: original
    note: "(4)를 뇌터 환에 대해 말한 것이 이 증명의 앞부분(algebra.tex:6011–6014)에 있다. 출처는 R/I 의 아이디얼이 J/I 꼴이라는 것에서 유한생성을 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 계산과 출처 위치를 다시 확인하고 빠진 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이고 $M$이 $R$-[[module|가군]]이라 하자. **극대 조건**은 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 뜻이다. [[submodule|부분가군]]은 제한한 연산으로 $R$-가군으로 보고, 몫가군 $M/N$과 표준 준동형 $\pi_N$은 [[quotient-module|몫가군]]의 것이다. 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다.

1. (부분가군과 몫가군) $M$이 극대 조건을 갖고 $N$이 $M$의 부분가군이면, $N$과 $M/N$도 극대 조건을 갖는다.
2. (확장) $N$이 $M$의 부분가군이고 $N$과 $M/N$이 극대 조건을 가지면, $M$도 극대 조건을 갖는다.
3. (직합과 유한생성 가군)
   - (i) $n$이 $0$ 이상인 정수이고 $M_1, \dots, M_n$이 모두 극대 조건을 갖는 $R$-가군의 열이면, 그 [[direct-sum-of-modules|직합]] $\bigoplus_{i=1}^{n} M_i$는 극대 조건을 갖는다.
   - (ii) $R$이 극대 조건을 가지면, $0$ 이상인 모든 정수 $n$에서 $R^n$이 극대 조건을 갖고, 모든 유한생성 $R$-가군이 극대 조건을 갖는다. 특히 유한생성 $R$-가군의 모든 부분가군은 유한생성이다.
4. (몫환) $R$이 극대 조건을 갖고 $I$가 $R$의 진[[ideal|아이디얼]]이면, [[quotient-ring|몫환]] $R/I$는 극대 조건을 갖는다.
5. (가군으로 유한생성인 환) $B$가 단위원을 갖는 가환환이고 $\psi : R \to B$가 $\psi(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. $R$이 극대 조건을 갖고, $\psi$를 따라 [[restriction-of-scalars|스칼라를 제한한]] $R$-가군 $B$가 유한생성이면, 환 $B$는 극대 조건을 갖는다. 특히 $R$이 $1 \in R$인 $B$의 [[subring|부분환]]이고 $B$가 $R$-가군으로 유한생성이며 $R$이 극대 조건을 가지면, $B$도 극대 조건을 갖는다.
6. (스칼라의 제한) $B$와 $\psi$가 (5)의 앞 문장과 같고 $L$이 $B$-가군이라 하자. $\psi$를 따라 본 $R$-가군 $L$이 극대 조건을 가지면 $B$-가군 $L$도 극대 조건을 갖는다. $\psi : R \to B$가 전사이면 거꾸로도 성립한다.
:::

:::english
Let $R$ be a commutative ring with identity and $M$ an $R$-module. The **maximal condition** is that of the entry on modules and rings with the maximal condition. Submodules are regarded as $R$-modules by restriction; $M/N$ is the quotient module with canonical homomorphism $\pi_N$.

1. (Submodules and quotients) If $M$ has the maximal condition and $N$ is a submodule of $M$, then $N$ and $M/N$ have the maximal condition.
2. (Extensions) If $N$ is a submodule of $M$ and both $N$ and $M/N$ have the maximal condition, then $M$ has the maximal condition.
3. (Direct sums and finitely generated modules)
   - (i) If $n \ge 0$ is an integer and $M_1, \dots, M_n$ is a sequence of $R$-modules all having the maximal condition, then the direct sum $\bigoplus_{i=1}^{n} M_i$ has the maximal condition.
   - (ii) If $R$ has the maximal condition, then $R^n$ has the maximal condition for every integer $n \ge 0$, and every finitely generated $R$-module has the maximal condition. In particular every submodule of a finitely generated $R$-module is finitely generated.
4. (Quotient rings) If $R$ has the maximal condition and $I$ is a proper ideal of $R$, then the quotient ring $R/I$ has the maximal condition.
5. (Rings finitely generated as modules) Let $B$ be a commutative ring with identity and $\psi : R \to B$ a ring homomorphism with $\psi(1) = 1$. If $R$ has the maximal condition and $B$, viewed as an $R$-module along $\psi$, is finitely generated, then the ring $B$ has the maximal condition. In particular, if $R$ is a subring of $B$ with $1 \in R$, $B$ is finitely generated as an $R$-module and $R$ has the maximal condition, then so does $B$.
6. (Restriction of scalars) Let $B$ and $\psi$ be as in the first sentence of (5) and let $L$ be a $B$-module. If $L$, viewed as an $R$-module along $\psi$, has the maximal condition, then so does the $B$-module $L$. If $\psi : R \to B$ is surjective, the converse also holds.
:::

## 직관

가군 $M$을 부분가군 $N$으로 자르면 두 조각 $N$과 $M/N$이 생깁니다. $M$의 부분가군 $L$을 두 조각에서 보면, $N$에 남긴 자국 $L \cap N$과 $M/N$에 드리운 그림자 $\pi_N(L)$이 됩니다. 핵심은 포함관계에 있는 두 부분가군이 자국도 같고 그림자도 같으면 서로 같다는 것입니다. $L \subseteq L'$이고 그림자가 같으면 $L'$의 원소를 $L$의 원소로 $N$의 원소만큼의 차이를 두고 맞출 수 있고, 그 차이는 $L'$의 자국에 들므로 $L$의 자국에도 들기 때문입니다. 포함관계가 없으면 이 말은 거짓입니다(반례 '자국과 그림자가 같은 두 직선').

그래서 (2)에서 극대 원소를 찾을 때는 먼저 자국이 극대인 것만 남기고, 그 가운데 그림자가 극대인 것을 잡습니다. 두 번 고르는 순서를 바꾸어도 같은 방법이 됩니다. 두 조각을 다시 붙이는 일을 $n$번 하면 $R^n$이 되고, 유한생성 가군은 $R^n$의 상이므로 (3)이 나옵니다.

(5)와 (6)은 스칼라가 많아지면 부분가군이 줄어든다는 관찰입니다. $B$로 곱해도 닫힌 부분집합은 $R$로 곱해도 닫혀 있으므로, $R$-부분가군의 모음에 극대 원소가 있으면 $B$-부분가군의 모음에도 있습니다.

## 증명

:::idea
(2)에서는 부분가군의 집합 $\mathcal{S}$에서 $L \cap N$이 극대가 되는 $L$만 남기고, 그 가운데 $\pi_N(L)$이 극대인 $L$을 잡는다. 나머지는 (1)과 (2), 그리고 전사 준동형의 상이 극대 조건을 물려받는다는 것에서 나온다.
:::

:::hint
$L \subseteq L'$, $L \cap N = L' \cap N$, $\pi_N(L) = \pi_N(L')$이면 $L = L'$이다. $x \in L'$에서 시작해 보라.
:::

:::hint
두 가군의 직합 $M_1 \oplus M_2$에서 둘째 사영의 핵은 $M_1$과 동형이고, 그 핵으로 나눈 몫가군은 $M_2$와 동형이다.
:::

:::proof
**1.** $N$의 부분가군은 [[submodule|부분가군]]의 (5)에 의해 $M$의 부분가군이다. 따라서 $N$의 부분가군으로 이루어진 공집합이 아닌 집합은 $M$의 부분가군으로 이루어진 집합이고 극대 원소를 갖는다. [[quotient-module|몫가군]]의 (3)에 의해 $\pi_N : M \to M/N$은 전사인 $R$-준동형이므로, [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (7)의 (i)에 의해 $M/N$은 극대 조건을 갖는다.

**2.** *첫째 단계.* $L$, $L'$이 $M$의 부분가군이고 $L \subseteq L'$, $L \cap N = L' \cap N$, $\pi_N(L) = \pi_N(L')$이면 $L = L'$임을 보인다. $x \in L'$이라 하자. $\pi_N(x) \in \pi_N(L') = \pi_N(L)$이므로 $x + N = l + N$인 $l \in L$이 있다. 몫가군의 (2)에 의해 $x - l \in N$이고, $l \in L \subseteq L'$이므로 $x - l \in L' \cap N = L \cap N$이다. 따라서 $x = l + (x - l) \in L$이다.

*둘째 단계.* $\mathcal{S}$가 $M$의 부분가군으로 이루어진 공집합이 아닌 집합이라 하자. [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (1)의 (i)에 의해 $\{L \cap N : L \in \mathcal{S}\}$는 $N$의 부분가군으로 이루어진 공집합이 아닌 집합이므로 극대 원소 $K$를 갖는다. $\mathcal{S}_1 = \{L \in \mathcal{S} : L \cap N = K\}$는 공집합이 아니다. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (2)에 의해 $\{\pi_N(L) : L \in \mathcal{S}_1\}$은 $M/N$의 부분가군으로 이루어진 공집합이 아닌 집합이므로 극대 원소 $Q$를 갖는다. $\pi_N(L) = Q$인 $L \in \mathcal{S}_1$을 하나 잡는다.

$L$이 $\mathcal{S}$의 극대 원소임을 보인다. $L \subseteq L' \in \mathcal{S}$라 하자. $K = L \cap N \subseteq L' \cap N$이고 $K$가 극대이므로 $L' \cap N = K$, 곧 $L' \in \mathcal{S}_1$이다. $Q = \pi_N(L) \subseteq \pi_N(L')$이고 $Q$가 극대이므로 $\pi_N(L') = Q$이다. 첫째 단계에 의해 $L = L'$이다.

**3.** (i) $n$에 관한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $n = 0$이면 [[direct-sum-of-modules|가군의 유한 직합]]의 (2)에 의해 직합은 영가군이고, 극대 조건을 갖는 가군과 환의 (3)의 (i)에 의해 극대 조건을 갖는다. $n$에서 성립한다고 하고 $M_1, \dots, M_{n+1}$이 모두 극대 조건을 갖는다고 하자. $A = \bigoplus_{i=1}^{n} M_i$는 귀납법의 가정에 의해 극대 조건을 갖고, 가군의 유한 직합의 (9)의 (i)에 의해 $\bigoplus_{i=1}^{n+1} M_i \cong A \oplus M_{n+1}$이다. $C = A \oplus M_{n+1}$로 두고 $N = \operatorname{Ker} \operatorname{pr}_2$로 두자. $N$은 둘째 성분이 영원인 원소 전체, 곧 첫째 포함 $\iota_1 : A \to C$의 상이고, 가군의 유한 직합의 (4)에 의해 $\iota_1$은 단사이므로 가군 준동형의 핵과 상의 (6)의 (i)에 의해 $A \cong N$이다. 같은 (4)에 의해 $\operatorname{pr}_2 : C \to M_{n+1}$은 전사이므로 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (3)에 의해 $C/N \cong M_{n+1}$이다. 극대 조건을 갖는 가군과 환의 (7)의 (i)에 의해 $N$과 $C/N$은 극대 조건을 갖고, (2)에 의해 $C$가, 다시 (7)의 (i)에 의해 $\bigoplus_{i=1}^{n+1} M_i$가 극대 조건을 갖는다.

(ii) $R$이 극대 조건을 갖는다고 하자. 가군의 유한 직합의 (3)에 의해 $R^n$은 모든 항이 $R$인 열의 직합이므로 (i)에 의해 극대 조건을 갖는다. $M$이 유한생성 $R$-가군이면 [[finitely-generated-module-is-quotient-of-free|유한생성 가군은 Rⁿ의 몫이다]]의 (2)에 의해 어떤 $n \ge 0$에서 전사인 $R$-준동형 $R^n \to M$이 있으므로, 극대 조건을 갖는 가군과 환의 (7)의 (i)에 의해 $M$은 극대 조건을 갖는다. 마지막 문장은 극대 조건을 갖는 가군과 환의 (1)이다.

**6.** [[restriction-of-scalars|스칼라의 제한]]의 (2)의 (i)에 의해 $L$의 $B$-부분가군은 $\psi$를 따라 본 $R$-가군 $L$의 부분가군이다. 따라서 $R$-가군 $L$이 극대 조건을 가지면, $B$-부분가군으로 이루어진 공집합이 아닌 집합은 극대 원소를 갖는다. $\psi : R \to B$가 전사이면 같은 (2)의 (i)에 의해 두 쪽의 부분가군이 같으므로, 한쪽이 극대 조건을 갖는 것은 정확히 다른 쪽이 가질 때이다.

**4.** [[quotient-ring|몫환]]의 (4)에 의해 $R/I$는 단위원을 갖는 가환환이고, 그 (5)에 의해 표준 준동형 $R \to R/I$는 전사인 환 준동형이다. 극대 조건을 갖는 가군과 환의 (7)의 (ii)에 의해 $R/I$는 극대 조건을 갖는다.

**5.** (3)의 (ii)에 의해 $\psi$를 따라 본 $R$-가군 $B$는 극대 조건을 갖는다. (6)을 $L = B$에 쓰면 $B$-가군 $B$, 곧 환 $B$가 극대 조건을 갖는다. $R$이 $1 \in R$인 $B$의 부분환이면 포함 함수가 $\psi$이다.
:::

## 예시와 반례

:::example[ℤ²의 부분가군]
$\mathbb{Z}$는 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (3)에 의해 극대 조건을 갖습니다. (3)의 (ii)에 의해 $\mathbb{Z}^2$도 그렇고, $\mathbb{Z}^2$의 모든 부분가군은 유한생성입니다. 증명의 자국과 그림자를 $N = \{(a, 0) : a \in \mathbb{Z}\}$으로 계산해 봅시다. $L = \operatorname{span}_{\mathbb{Z}}((2, 0), (1, 3))$이면 $L$의 원소는 $(2s + t, 3t)$ 꼴입니다. 둘째 성분이 $0$인 것은 $t = 0$일 때이므로 자국 $L \cap N$은 첫째 성분이 짝수인 것 전체이고, 그림자는 둘째 성분만 본 $3\mathbb{Z}$입니다. $L' = \mathbb{Z}^2$에서는 자국이 $N$ 전체, 그림자가 $\mathbb{Z}$로 둘 다 커집니다.
:::

:::example[가우스 정수의 환]
[[gaussian-integers|가우스 정수]]의 (5)의 $\iota : \mathbb{Z} \to \mathbb{Z}[i]$는 $1$을 $1$로 보내는 환 준동형이고, $\iota$를 따라 본 $\mathbb{Z}$-가군 $\mathbb{Z}[i]$는 정의에 의해 $1$과 $i$로 생성됩니다. $\mathbb{Z}$가 극대 조건을 가지므로 (5)에 의해 $\mathbb{Z}[i]$도 극대 조건을 갖습니다. $\mathbb{Z}[i]$가 유클리드 정역이라는 것을 쓰지 않은 증명입니다. 같은 논법이 유클리드 정역이 아닌 환에도 통합니다.
:::

:::counterexample[자국과 그림자가 같은 두 직선]
$M = \mathbb{Z}^2$, $N = \{(a, 0) : a \in \mathbb{Z}\}$이라 합시다. $L = \operatorname{span}_{\mathbb{Z}}((0, 1))$과 $L' = \operatorname{span}_{\mathbb{Z}}((1, 1))$은 둘 다 $N$과의 교집합이 $\{(0, 0)\}$이고, $\pi_N$에 의한 상은 둘 다 $M/N$ 전체입니다. 그런데 $L \ne L'$입니다. 증명의 첫째 단계에서 $L \subseteq L'$이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[극대 조건은 부분환으로 내려가지 않는다]
[[non-noetherian-ring-example|뇌터 환이 아닌 환]]의 $R$은 $1$을 포함하는 $\mathbb{Q}[X]$의 부분환입니다. [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (3)에 의해 $\mathbb{Q}[X]$는 극대 조건을 갖지만, $R$은 뇌터 환이 아니므로 같은 항목의 (1)에 의해 극대 조건을 갖지 않습니다. (1)은 부분가군에 대한 말이고 부분환에 대한 말이 아닙니다. $R$은 $\mathbb{Q}[X]$의 $\mathbb{Q}[X]$-부분가군이 아닙니다.
:::

## 확인 질문

:::check[(2)에서 N만 극대 조건을 가지면 M도 그런가?]
아닙니다. $\mathbb{Z}$-가군 $M = \mathbb{Q}$와 $N = \mathbb{Z}$를 봅시다. $N$은 극대 조건을 갖지만 $\mathbb{Q}$는 갖지 않습니다([[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 반례 '유리수 전체로 이루어진 정수 위의 가군'). (2)에 의해 몫가군 $\mathbb{Q}/\mathbb{Z}$도 극대 조건을 갖지 않는다는 것까지 알 수 있습니다. 가졌다면 $\mathbb{Q}$가 가졌을 것이기 때문입니다.
:::

:::check[(4)에서 I = R이면 왜 말이 되지 않는가?]
$R/R$은 원소가 하나뿐인 환이라 단위원을 갖는 환이 아니고, 이 강의에서 환의 극대 조건은 $1 \ne 0$인 환에 대해서만 말합니다. 가군으로서의 $R/R$은 영가군이고 극대 조건을 갖습니다. 그래서 (1)에는 $N \ne M$이라는 가정이 없습니다.
:::
