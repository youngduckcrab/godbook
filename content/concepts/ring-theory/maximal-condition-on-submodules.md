---
title: 극대 조건을 갖는 가군과 환
title_en: Modules and Rings with the Maximal Condition
aliases: [극대 조건, 부분가군에 관한 극대 조건, 아이디얼에 관한 극대 조건, maximal condition, 뇌터 귀납법, Noetherian induction]
kind: definition
field: ring-theory
msc: ["13E05"]
level: undergrad
summary: "가군의 부분가군으로 이루어진 공집합이 아닌 모든 집합이 포함관계에 관한 극대 원소를 가질 때 그 가군은 극대 조건을 갖는다고 한다. 이때 모든 부분가군은 유한생성이고 오름차순 열은 멈춘다. 체, 유클리드 정역, 유한환이 극대 조건을 갖는다."
requires: [set, subset, power-set, function, injective-surjective-bijective, image-and-preimage, finite-set, subset-of-finite-set, mathematical-induction, well-ordering-principle, proof-by-contradiction, partial-order, bounds-in-a-partially-ordered-set, ring, ring-homomorphism, field, ideal, correspondence-theorem-for-rings, maximal-and-prime-ideals, polynomial-ring, euclidean-domain, euclidean-domain-is-a-pid, noetherian-ring, non-noetherian-ring-example, rational-numbers-field, module, submodule, sum-and-intersection-of-submodules, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, modules-vector-spaces-and-abelian-groups]
sources:
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Noetherian/Defs.lean:149–153 (set_has_maximal_iff_noetherian), 155–158 (monotone_stabilizes_iff_noetherian); Mathlib/RingTheory/Noetherian/Basic.lean:70–75 (isNoetherian_of_surjective), 242–245 (IsNoetherian.induction), 343–345 (isNoetherianRing_of_surjective)"
    checked: original
    note: "출처의 IsNoetherian 은 '모든 부분가군이 유한생성'이다. 정리 set_has_maximal_iff_noetherian 은 부분가군으로 이루어진 공집합이 아닌 모든 집합에 극대인 부분가군이 있다는 것과 IsNoetherian 이 동치라고 한다. 앞의 조건이 이 항목의 정의이다. 이 항목은 극대 조건에서 유한생성으로 가는 쪽만 (1)에서 증명한다. (2)는 monotone_stabilizes_iff_noetherian 의 한쪽에, (5)는 IsNoetherian.induction 에 해당한다. (7)의 (i)은 isNoetherian_of_surjective 를 이 조건으로 옮긴 것이고, (7)의 (ii)는 isNoetherianRing_of_surjective 에 해당한다."
  - ref: stacks-project-algebra
    loc: "Noetherian rings 절(태그 00FM), algebra.tex:5991–5992; The spectrum of a ring 절, lemma-Zariski-topology(태그 00E0)의 (2)와 (8), algebra.tex:2993–3109"
    checked: original
    note: "출처는 모든 아이디얼이 유한생성인 환을 Noetherian 이라 하고, 이것이 아이디얼의 ascending chain condition 과 'clearly equivalent' 라고 적는다. 이 사이트의 뇌터 환도 모든 아이디얼이 유한생성인 환이다. 이 항목의 극대 조건은 이름과 진술을 따로 둔 조건이고, (1)이 극대 조건을 갖는 환은 뇌터 환임을 말한다. 출처의 환은 영환을 포함하고 이 항목의 환은 1 ≠ 0 이다. (4)는 lemma-Zariski-topology 의 (2)(영환이 아닌 환에는 극대 아이디얼이 있다)와 (8)(V(I) 가 공집합인 것은 정확히 I 가 환 전체일 때이다)에 견줄 수 있다. 출처는 환에 조건을 두지 않고 초른의 보조정리를 쓰며, 이 항목은 극대 조건을 가정한다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 계산과 출처 위치를 다시 확인하고 빠진 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1$을 갖는 [[ring|가환환]]이고 $M$이 [[module|가군]]의 뜻에서 $R$-가군이라 하자. 부분가군은 [[submodule|부분가군]]의 뜻이다. $R$은 가군의 (3)의 (i)로 $R$-가군으로 보며, 이때 그 부분가군은 부분가군의 (6)에 의해 정확히 $R$의 [[ideal|아이디얼]]이다. 부분가군으로 이루어진 집합 $\mathcal{S}$는 [[partial-order|부분순서와 전순서]]의 (6)의 (iii)에 의해 포함관계 $\subseteq$로 부분순서집합이고, 그 극대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다. 곧 $N$이 $\mathcal{S}$의 극대 원소인 것은 정확히 $N \in \mathcal{S}$이고, $N \subseteq L$인 $L \in \mathcal{S}$는 $N$뿐일 때이다.

**정의.** $M$이 **극대 조건**(maximal condition)을 갖는 것은 정확히 $M$의 부분가군으로 이루어진 공집합이 아닌 모든 집합 $\mathcal{S}$가 포함관계에 관한 극대 원소를 가질 때이다. 환 $R$이 극대 조건을 갖는 것은 정확히 $R$-가군 $R$이 극대 조건을 가질 때, 곧 $R$의 아이디얼로 이루어진 공집합이 아닌 모든 집합이 극대 원소를 가질 때이다.

다음이 성립한다.

1. (유한생성) $M$이 극대 조건을 가지면 $M$의 모든 부분가군은 [[generated-submodule|유한생성]]이다. 특히 $M$은 유한생성 가군이다. 따라서 극대 조건을 갖는 환은 [[noetherian-ring|뇌터 환]]이다.
2. (오름차순 열) $M$이 극대 조건을 갖고, $m$이 정수이며, $m$ 이상인 정수 $n$마다 $M$의 부분가군 $M_n$이 정해져 있고 $m$ 이상인 모든 $n$에서 $M_n \subseteq M_{n+1}$이라 하자. 그러면 정수 $k \ge m$이 있어 $n \ge k$인 모든 정수 $n$에서 $M_n = M_k$이다.
3. (예)
   - (i) 원소가 유한 개인 $R$-가군은 극대 조건을 갖는다. 특히 영가군과, 원소가 유한 개인 환은 극대 조건을 갖는다.
   - (ii) [[euclidean-domain|유클리드 정역]]은 극대 조건을 갖는다. 특히 환 $\mathbb{Z}$가 그렇고, $F$가 [[field|체]]이면 $F$와 [[polynomial-ring|다항식환]] $F[X]$가 그렇다.
4. (극대 아이디얼) $R$이 극대 조건을 갖고 $I$가 $R$의 진아이디얼이면, $I$를 포함하는 $R$의 [[maximal-and-prime-ideals|극대 아이디얼]]이 있다. 특히 $R$에는 극대 아이디얼이 있다.
5. (뇌터 귀납법) $M$이 극대 조건을 갖고, $M$의 부분가군에 관한 어떤 성질이 다음을 만족한다고 하자.
   - $N$이 $M$의 부분가군이고, $N \subseteq L$, $N \ne L$인 $M$의 모든 부분가군 $L$이 그 성질을 가지면 $N$도 그 성질을 갖는다.

   그러면 $M$의 모든 부분가군이 그 성질을 갖는다. $M = R$이면 이것은 아이디얼에 관한 성질에 대한 진술이다.
6. (원소 위의 극대 원소) $M$이 극대 조건을 갖고, $\mathcal{S}$가 $M$의 부분가군으로 이루어진 집합이며 $N \in \mathcal{S}$이면, $N \subseteq L$인 $\mathcal{S}$의 극대 원소 $L$이 있다.
7. (전사 준동형과 동형)
   - (i) $M'$이 $R$-가군이고 $\varphi : M \to M'$이 전사인 $R$-[[module-homomorphism|준동형]]이라 하자. $M$이 극대 조건을 가지면 $M'$도 극대 조건을 갖는다. 따라서 $M \cong M'$이면, $M$이 극대 조건을 갖는 것은 정확히 $M'$이 극대 조건을 가질 때이다.
   - (ii) $R'$이 단위원을 갖는 가환환이고 $\varphi : R \to R'$이 전사인 [[ring-homomorphism|환 준동형]]이라 하자. $R$이 극대 조건을 가지면 $R'$도 극대 조건을 갖는다. 따라서 동형인 두 환은 하나가 극대 조건을 가지면 다른 하나도 갖는다.
:::

:::english
Let $R$ be a commutative ring with identity $1$ and let $M$ be an $R$-module. Regard $R$ as an $R$-module over itself; its submodules are then exactly the ideals of $R$. A set $\mathcal{S}$ of submodules is partially ordered by inclusion $\subseteq$, and maximal elements are taken in the sense of the entry on bounds in a partially ordered set: $N$ is a maximal element of $\mathcal{S}$ if and only if $N \in \mathcal{S}$ and the only $L \in \mathcal{S}$ with $N \subseteq L$ is $N$.

**Definition.** $M$ has the **maximal condition** if and only if every nonempty set $\mathcal{S}$ of submodules of $M$ has a maximal element with respect to inclusion. The ring $R$ has the maximal condition if and only if the $R$-module $R$ does, that is, every nonempty set of ideals of $R$ has a maximal element.

The following hold.

1. (Finite generation) If $M$ has the maximal condition, then every submodule of $M$ is finitely generated. In particular $M$ is a finitely generated module. Hence a ring with the maximal condition is a Noetherian ring.
2. (Ascending chains) Suppose $M$ has the maximal condition, $m$ is an integer, and for each integer $n \ge m$ a submodule $M_n$ of $M$ is given, with $M_n \subseteq M_{n+1}$ for all $n \ge m$. Then there is an integer $k \ge m$ such that $M_n = M_k$ for all integers $n \ge k$.
3. (Examples)
   - (i) An $R$-module with finitely many elements has the maximal condition. In particular the zero module and rings with finitely many elements have the maximal condition.
   - (ii) A Euclidean domain has the maximal condition. In particular this holds for the ring $\mathbb{Z}$ and, if $F$ is a field, for $F$ and the polynomial ring $F[X]$.
4. (Maximal ideals) If $R$ has the maximal condition and $I$ is a proper ideal of $R$, then there is a maximal ideal of $R$ containing $I$. In particular $R$ has a maximal ideal.
5. (Noetherian induction) Suppose $M$ has the maximal condition and a property of submodules of $M$ satisfies the following.
   - If $N$ is a submodule of $M$ and every submodule $L$ of $M$ with $N \subseteq L$ and $N \ne L$ has the property, then $N$ has the property.

   Then every submodule of $M$ has the property. For $M = R$ this is a statement about properties of ideals.
6. (Maximal elements above an element) If $M$ has the maximal condition, $\mathcal{S}$ is a set of submodules of $M$ and $N \in \mathcal{S}$, then $\mathcal{S}$ has a maximal element $L$ with $N \subseteq L$.
7. (Surjective homomorphisms and isomorphism)
   - (i) Let $M'$ be an $R$-module and $\varphi : M \to M'$ a surjective $R$-homomorphism. If $M$ has the maximal condition, so does $M'$. Hence if $M \cong M'$, then $M$ has the maximal condition if and only if $M'$ does.
   - (ii) Let $R'$ be a commutative ring with identity and $\varphi : R \to R'$ a surjective ring homomorphism. If $R$ has the maximal condition, so does $R'$. Hence if one of two isomorphic rings has the maximal condition, so does the other.
:::

## 직관

건물의 방을 넓혀 가는 일을 생각해 봅시다. 어떤 조건을 만족하는 방들의 모음이 있으면, 그 가운데 "조건을 지키면서는 더 넓힐 수 없는 방"이 하나쯤 있기를 바랍니다. 방이 부분가군, 모음이 집합 $\mathcal{S}$, 더 넓힐 수 없는 방이 극대 원소입니다. 극대 조건은 비어 있지 않은 어떤 모음을 가져와도 그런 방이 있다는 약속입니다. 더 넓힐 수 없는 방은 가장 넓은 방과 다릅니다. 서로 포함하지 않는 여러 방이 모두 더 넓힐 수 없는 방일 수 있습니다(예시 '정수의 환에서 고른 네 아이디얼').

쓰는 방법은 거의 늘 같습니다. 어떤 성질이 모든 부분가군에서 성립함을 보이고 싶으면, 성립하지 않는 부분가군의 모음을 생각합니다. 이 모음이 공집합이 아니라면 극대인 $N$이 있고, $N$을 포함하는 다른 부분가군에서는 성질이 모두 성립합니다. 여기서 $N$에서도 성립한다는 것을 끌어내면 모순입니다. 이것이 (5)의 뇌터 귀납법이고, 자연수에서 "가장 작은 반례"를 잡는 논법을 위아래로 뒤집은 것입니다.

환론 2 강의의 [[noetherian-ring|뇌터 환]]은 모든 아이디얼이 유한생성인 환이었습니다. (1)은 극대 조건에서 그것이 나온다고 말합니다. 유한생성인 것 가운데 극대인 것을 잡으면 원소를 하나 더 넣어도 커지지 않으므로 이미 전체이기 때문입니다. 그 강의의 오름차순 열에 관한 정리는 열이 처음부터 주어져 있을 때 멈춘다고 말하고, 극대 조건은 열이 아니라 집합에 대해 말합니다. 이 강의의 증명은 극대 원소를 바로 쓰기 때문에 극대 조건을 정의로 삼았습니다. 뇌터 환이면 극대 조건을 갖는지는 이 항목에서 다루지 않습니다.

(3)의 유클리드 정역에서는 $\{0\}$이 아닌 아이디얼마다 $0$이 아닌 원소의 유클리드 함수 값의 최솟값을 재어 봅니다. 아이디얼이 커지면 이 값은 커질 수 없고, 모음에서 이 값이 가장 작은 아이디얼은 그 모음 안에서 더 커질 수 없습니다.

:::remark[(1)–(7)의 증명]
(1) $N$이 $M$의 부분가군이라 하자. $N$에 포함되는 $M$의 유한생성 부분가군 전체의 집합을 $\mathcal{S}$라 하자. [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (2)의 (i)에 의해 $\{0_M\} \in \mathcal{S}$이므로 $\mathcal{S}$는 공집합이 아니고, 극대 원소 $K$를 갖는다. $x \in N$이라 하자. $K$를 생성하는 열에 $x$를 덧붙인 열은 생성한 부분가군과 유한생성 가군의 (2)의 (ii)와 (3)의 (ii)에 의해 $K + Rx$를 생성하므로 $K + Rx$는 유한생성이고, $K \subseteq N$, $Rx \subseteq N$이므로 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (1)의 (ii)에 의해 $K \subseteq K + Rx \subseteq N$이다. 따라서 $K + Rx \in \mathcal{S}$이고 $K$가 극대이므로 $K + Rx = K$이며, $x \in Rx \subseteq K$이다. 그러므로 $N = K$이고 $N$은 유한생성이다. $N = M$으로 두면 $M$이 유한생성이다. $M = R$이면 생성한 부분가군과 유한생성 가군의 (5)의 (i)에 의해 $R$의 모든 아이디얼이 유한생성 아이디얼이므로 $R$은 [[noetherian-ring|뇌터 환]]이다.

(2) $\mathcal{S} = \{M_n : n \in \mathbb{Z},\ n \ge m\}$은 $M_m$을 원소로 가지므로 공집합이 아니고, 극대 원소를 갖는다. 그것을 $M_k$라 하자($k \ge m$). $k$에서 시작하는 [[mathematical-induction|수학적 귀납법]]으로 $n \ge k$인 모든 정수 $n$에서 $M_k \subseteq M_n$이다. $M_n \in \mathcal{S}$이고 $M_k$가 극대이므로 $M_n = M_k$이다.

(3) (i) $M$이 원소를 유한 개 갖는다고 하고, $\mathcal{S}$가 $M$의 부분가군으로 이루어진 공집합이 아닌 집합이라 하자. [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $N \in \mathcal{S}$의 원소의 개수 $|N|$은 $|M|$ 이하이다. 정수의 집합 $\{|N| : N \in \mathcal{S}\}$는 공집합이 아니고 위로 유계이므로 [[well-ordering-principle|정렬 원리]]의 (나)에 의해 최대 원소를 갖는다. $|N|$이 그 최대 원소인 $N \in \mathcal{S}$를 하나 잡는다. $N \subseteq L \in \mathcal{S}$이면 $|L| \le |N|$이고, 유한집합의 부분집합의 (1)에 의해 $|N| \le |L|$이므로 $|N| = |L|$이며, 그 (2)에 의해 $N = L$이다. 따라서 $N$은 극대이다. 영가군은 원소가 하나이고, 원소가 유한 개인 환은 $M = R$인 경우이다.

(ii) $D$가 유클리드 정역이고 $\nu$가 그 유클리드 함수라 하자. $\mathcal{S}$가 $D$의 아이디얼로 이루어진 공집합이 아닌 집합이라 하자. $\mathcal{S} = \{\{0\}\}$이면 $\{0\}$이 극대이다. 그렇지 않으면 $0$이 아닌 원소를 갖는 아이디얼이 $\mathcal{S}$에 있다. 어떤 $J \in \mathcal{S}$에 속하고 $0$이 아닌 $x$에서의 값 $\nu(x)$ 전체의 집합은 $0$ 이상인 정수로 이루어진 공집합이 아닌 집합이므로, 정렬 원리의 (가)에 의해 최소 원소를 갖는다. 그 최소 원소가 $\nu(a)$인 $I \in \mathcal{S}$와 $a \in I$, $a \ne 0$을 하나씩 잡는다. $I \subseteq J \in \mathcal{S}$라 하자. $a \in J$이고, $0$이 아닌 모든 $x \in J$에서 $\nu(a) \le \nu(x)$이므로 [[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역이다]]의 (1)에 의해 $J = aD$이다. $a \in I$이므로 $J = aD \subseteq I$이고 $I = J$이다. 따라서 $I$는 극대이다. [[euclidean-domain|유클리드 정역]]의 (2), (4), (3)에 의해 $\mathbb{Z}$, 체 $F$, $F[X]$는 유클리드 정역이다.

(4) $I \subseteq J$인 $R$의 진아이디얼 $J$ 전체의 집합 $\mathcal{S}$는 $I$를 원소로 가지므로 극대 원소 $P$를 갖는다. $P$는 진아이디얼이다. $J$가 $P \subseteq J$, $P \ne J$인 $R$의 아이디얼이면 $I \subseteq J$이고, $P$가 극대이므로 $J \notin \mathcal{S}$이다. 따라서 $J$는 진아이디얼이 아니고 $J = R$이다. 곧 $P$는 $I$를 포함하는 [[maximal-and-prime-ideals|극대 아이디얼]]이다. $R$에서 $0 \ne 1$이므로 $\{0\}$은 진아이디얼이고, $I = \{0\}$으로 두면 둘째 문장을 얻는다.

(5) 그 성질을 갖지 않는 부분가군 전체의 집합 $\mathcal{S}$가 공집합이 아니라고 하고 극대 원소 $N$을 잡자. $N \subseteq L$이고 $N \ne L$인 부분가군 $L$은 $\mathcal{S}$에 속하지 않으므로 그 성질을 갖는다. 가정에 의해 $N$도 그 성질을 갖고, 이것은 $N \in \mathcal{S}$에 어긋난다. 따라서 $\mathcal{S}$는 공집합이다.

(6) $\mathcal{S}' = \{L \in \mathcal{S} : N \subseteq L\}$은 $N$을 원소로 가지므로 극대 원소 $L$을 갖는다. $L \subseteq L' \in \mathcal{S}$이면 $N \subseteq L'$이므로 $L' \in \mathcal{S}'$이고 $L' = L$이다. 따라서 $L$은 $\mathcal{S}$의 극대 원소이다.

(7) (i) $\mathcal{S}'$이 $M'$의 부분가군으로 이루어진 공집합이 아닌 집합이라 하자. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (2)에 의해 $\{\varphi^{-1}(L) : L \in \mathcal{S}'\}$은 $M$의 부분가군으로 이루어진 공집합이 아닌 집합이므로, 어떤 $L \in \mathcal{S}'$에 대한 $\varphi^{-1}(L)$을 극대 원소로 갖는다. $L \subseteq L' \in \mathcal{S}'$이면 $\varphi^{-1}(L) \subseteq \varphi^{-1}(L')$이므로 $\varphi^{-1}(L) = \varphi^{-1}(L')$이다. $\varphi$가 전사이므로 $L'$의 원소 $y$는 $y = \varphi(x)$ 꼴이고, $x \in \varphi^{-1}(L') = \varphi^{-1}(L)$이므로 $y \in L$이다. 따라서 $L = L'$이고 $L$은 $\mathcal{S}'$의 극대 원소이다. $M \cong M'$이면 [[module-homomorphism|가군 준동형]]의 (4)의 (i)에 의해 양쪽 방향으로 전사 준동형이 있으므로 둘째 문장이 나온다.

(ii) [[correspondence-theorem-for-rings|환의 대응 정리]]의 (1)의 (ii)에 의해 $R'$의 아이디얼의 역상은 $R$의 아이디얼이므로, (i)의 증명에서 부분가군을 아이디얼로 바꾸면 그대로 성립한다. 환 동형사상의 역함수는 [[ring-homomorphism|환 준동형]]의 (6)의 (iii)에 의해 환 동형사상이므로 둘째 문장이 나온다.
:::

## 예시와 반례

:::example[정수의 환에서 고른 네 아이디얼]
$\mathcal{S} = \{12\mathbb{Z},\ 18\mathbb{Z},\ 4\mathbb{Z},\ 5\mathbb{Z}\}$라 합시다. $m\mathbb{Z} \subseteq n\mathbb{Z}$인 것은 정확히 $m \in n\mathbb{Z}$, 곧 $n$이 $m$을 나눌 때입니다. $4$는 $12$를 나누므로 $12\mathbb{Z} \subseteq 4\mathbb{Z}$이고 $12\mathbb{Z}$는 극대가 아닙니다. 다른 포함관계는 없습니다. $12$는 $18$, $4$, $5$를 나누지 않고, $18$은 $12$, $4$, $5$를 나누지 않으며, $4$는 $18$과 $5$를, $5$는 $12$, $18$, $4$를 나누지 않기 때문입니다. 따라서 극대 원소는 $18\mathbb{Z}$, $4\mathbb{Z}$, $5\mathbb{Z}$ 셋이고, 최대 원소는 없습니다.

(3)의 증명처럼 $0$이 아닌 원소의 절댓값의 최솟값을 재면 차례로 $12$, $18$, $4$, $5$이고, 가장 작은 $4$를 주는 $4\mathbb{Z}$가 실제로 극대입니다. 나머지 두 극대 원소는 이 방법으로는 나오지 않습니다. 극대 원소가 하나 있다는 것만 보이면 되므로 그래도 괜찮습니다.
:::

:::example[12의 배수를 모두 품는 극대 아이디얼]
$R = \mathbb{Z}$, $I = 12\mathbb{Z}$에 (4)를 써 봅시다. $12\mathbb{Z}$를 포함하는 진아이디얼은 $12$의 약수 가운데 $1$보다 큰 $n$에 대한 $n\mathbb{Z}$, 곧 $2\mathbb{Z}$, $3\mathbb{Z}$, $4\mathbb{Z}$, $6\mathbb{Z}$, $12\mathbb{Z}$입니다. 이 가운데 극대인 것은 $2\mathbb{Z}$와 $3\mathbb{Z}$이고, 둘 다 $\mathbb{Z}$의 극대 아이디얼입니다. (4)는 이런 것이 적어도 하나 있다고만 말하고, 하나뿐이라고는 말하지 않습니다.
:::

:::counterexample[유리수 전체로 이루어진 정수 위의 가군]
덧셈군 $(\mathbb{Q}, +)$를 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 봅시다. $0$ 이상인 정수 $n$마다 $M_n = \mathbb{Z}\frac{1}{2^n}$으로 두면 $\frac{1}{2^n} = 2 \cdot \frac{1}{2^{n+1}}$이므로 $M_n \subseteq M_{n+1}$입니다. $M_n = M_{n+1}$이라면 $\frac{1}{2^{n+1}} = \frac{k}{2^n}$인 정수 $k$가 있어 $1 = 2k$가 되는데, 그런 정수는 없습니다. 따라서 이 열은 멈추지 않고, (2)에 의해 $\mathbb{Z}$-가군 $\mathbb{Q}$는 극대 조건을 갖지 않습니다. 스칼라의 환 $\mathbb{Z}$가 극대 조건을 가져도 그 위의 가군은 갖지 않을 수 있습니다.
:::

:::counterexample[상수항이 정수인 유리수 계수 다항식의 환]
[[non-noetherian-ring-example|뇌터 환이 아닌 환]]의 환 $R = \{f \in \mathbb{Q}[X] : \operatorname{coef}_0(f) \in \mathbb{Z}\}$는 그 (2)에 의해 뇌터 환이 아니므로, (1)에 의해 극대 조건을 갖지 않습니다. 극대 원소가 없는 집합도 바로 보입니다. $u_k = (1/2^k)X$일 때 같은 항목의 (3)에 의해 모든 $k \ge 0$에서 $u_kR \subseteq u_{k+1}R$이고 둘은 다르므로, 집합 $\{u_kR : k \ge 0\}$에는 극대 원소가 없습니다.
:::

## 확인 질문

:::check[극대 조건을 갖는 환에서 아이디얼의 모음은 늘 극소 원소도 갖는가?]
아닙니다. $\mathbb{Z}$에서 $\mathcal{S} = \{2^n\mathbb{Z} : n \ge 0\}$을 봅시다. 모든 $n$에서 $2^{n+1}\mathbb{Z} \subseteq 2^n\mathbb{Z}$이고 둘은 다르므로 극소 원소가 없습니다. 극대 원소는 $2^0\mathbb{Z} = \mathbb{Z}$로 있습니다. 극대 조건은 커지는 쪽만 막습니다.
:::

:::check[뇌터 귀납법에서 M 자신이 성질을 갖는다는 것은 따로 확인하지 않아도 되는가?]
가정을 확인할 때 함께 확인하게 됩니다. $N = M$이면 $N \subseteq L$, $N \ne L$인 부분가군 $L$이 없으므로 "그런 모든 $L$이 성질을 가진다"는 조건은 저절로 참입니다. 그래서 (5)의 가정은 $M$이 아무 도움 없이 성질을 가질 것을 요구합니다. 자연수의 귀납법에서 첫 자연수의 경우에 해당합니다.
:::

:::check[(6)은 정의보다 더 강한 말인가?]
아닙니다. 정의를 $\mathcal{S}$의 일부분 $\{L \in \mathcal{S} : N \subseteq L\}$에 쓴 것입니다. 정의가 주는 극대 원소는 $\mathcal{S}$의 어디에 있을지 모르지만, 이렇게 쓰면 미리 정한 $N$을 포함하는 것을 얻습니다. (4)는 $\mathcal{S}$가 진아이디얼 전체의 집합이고 $N = I$인 경우입니다.
:::
