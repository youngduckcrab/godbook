---
title: 플랫의 순서격자
title_en: The Lattice of Flats of a Matroid
aliases: [플랫의 순서격자, 플랫의 격자, lattice of flats]
kind: definition
field: combinatorics
msc: ["05B35", "06C10"]
level: undergrad
summary: 매트로이드의 플랫 전체는 포함 관계로 순서격자를 이룬다. 두 플랫의 하한은 교집합이고 상한은 합집합의 폐포이다. 한 플랫이 다른 플랫을 바로 위에서 덮는 것은 정확히 랭크가 하나 클 때이고, 한 플랫을 바로 위에서 덮는 플랫들은 나머지 원소를 겹치지 않게 나누어 갖는다.
requires: [matroid, rank-function-of-a-matroid, closure-in-a-matroid, loops-and-parallel-elements, minors-of-a-matroid, order-lattice, covering-relation-and-hasse-diagram, order-preserving-map, incidence-algebra, partition, set-operations, family-of-sets, prime-number, well-ordering-principle, order-lattice-examples, mathematical-induction, graphic-matroid]
proof: full
sources:
  - ref: grinberg-broken-circuits-and-matroids
    loc: "8.1–8.2, Proposition 8.12 p.77, Proposition 8.14 p.80, Definition 8.15 p.81"
    checked: original
    note: "Proposition 8.14 는 플랫 전체가 순서격자라는 것이고 Definition 8.15 가 lattice of flats 라는 이름을 준다. (1)에 해당한다. 폐포의 성질은 Proposition 8.12 에 있다. 플랫의 정의는 여기와 다르게 적혀 있으나 같은 집합을 정한다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "3 Matroids, Definition 3.4–3.5 와 그 뒤의 문단, p.8; 5.1 p.15–16 (제한과 축약의 플랫)"
    checked: original
    note: "Definition 3.5 는 (3)의 분할을 플랫의 집합이 만족할 공리로 삼아 매트로이드를 정한다. 이 항목은 그것을 랭크에서 증명한다. 플랫의 순서격자를 쓰는 기호와 이름도 이 쪽에 있다. 5.1 에는 플랫으로 제한한 것과 축약한 것의 플랫의 순서격자가 두 구간이라는 것이 있다((5))."
  - ref: nelson-matroid-lean
    loc: "Matroid/Flat/Lattice.lean:59–94 (flatLattice), 252 (CovBy.closure_insert_eq), 396 (covBy_iff_eRelRk_eq_one), 503–526 (IsFlat.covByPartition)"
    checked: original
    note: "플랫의 순서격자의 상한과 하한, 덮는 플랫이 원소 하나를 더한 것의 폐포라는 것, 덮는 것이 상대적인 랭크가 1 인 것과 같다는 것을 형식 증명한다. 또 덮는 플랫들이 나머지 원소를 나눈다는 것을 분할로 적는다. (1), (2)의 (ii), (3)에 해당한다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.1 p.110, Example 7.1.1 p.111; 4.2 Figure 4.3, p.66"
    checked: original
    note: "플랫 전체에 포함으로 순서를 준 것을 플랫의 순서격자라 한다. Example 7.1.1 과 Figure 4.3 의, 한 평면의 세 벡터와 그 밖의 벡터 하나로 된 배치는 예시 '삼각형에 변 하나를 단 그래프'와 같은 매트로이드를 주고, 플랫 열 개를 모두 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 출처 메모의 번호와 쪽수, 인용 번호를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 균등 매트로이드 $U_{k,n}$, 자유 매트로이드는 [[matroid]], 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 폐포 $\operatorname{cl}_M$과 플랫은 [[closure-in-a-matroid|매트로이드의 폐포와 플랫]], 고리는 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]], 제한 $M|_F$와 축약 $M/F$는 [[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]]의 것이다. 순서격자와 $\vee$, $\wedge$, 최소 원소 $0_L$, 최대 원소 $1_L$은 [[order-lattice|순서격자]], $x \lessdot y$와 $\lessdot$로 이은 열은 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]], 순서동형사상은 [[order-preserving-map|순서를 지키는 함수와 순서동형]], 구간 $[x, y]$는 [[incidence-algebra|입사대수]], 분할은 [[partition]]의 것이다. $A - B$는 [[set-operations|차집합]]이고, 집합을 원소로 하는 집합 $\mathcal{S}$의 합집합 $\bigcup \mathcal{S}$는 [[family-of-sets]]의 것이다. 아래에서 $M$은 매트로이드이고 $E$는 $M$의 바탕 집합이다.

**플랫의 순서격자.** $M$의 플랫 전체의 집합에 포함 $\subseteq$를 순서로 준 것을 $\mathscr{L}(M)$으로 쓴다. 아래 (1)에 의해 순서격자이므로 이것을 $M$의 **플랫의 순서격자**(lattice of flats)라 한다. 유계선형작용소의 공간에 쓰는 같은 글자와는 다른 것이다.

다음이 성립한다. 아래에서 $F$와 $G$는 $M$의 플랫이다.

1. (순서격자)
   - (i) $\mathscr{L}(M)$은 유한집합이고 순서격자이다. $F \wedge G = F \cap G$이고 $F \vee G = \operatorname{cl}_M(F \cup G)$이다. 최소 원소는 $M$의 고리 전체의 집합 $\operatorname{cl}_M(\emptyset)$이고 최대 원소는 $E$이다.
   - (ii) $\mathcal{S} \subseteq \mathscr{L}(M)$이면 $\mathcal{S}$의 상한은 $\operatorname{cl}_M\bigl(\bigcup \mathcal{S}\bigr)$이다. $\mathcal{S} = \emptyset$이면 $\bigcup \mathcal{S} = \emptyset$으로 읽는다.
2. (랭크와 덮는 관계)
   - (i) $F \subseteq G$이고 $F \ne G$이면 $r_M(F) < r_M(G)$이다.
   - (ii) $\mathscr{L}(M)$에서 $F \lessdot G$인 것은 정확히 $F \subseteq G$이고 $r_M(G) = r_M(F) + 1$일 때이다.
3. (바로 위의 플랫들이 나머지를 나눈다) $e \in E - F$이면, $F \lessdot G$이고 $e \in G$인 플랫 $G$는 $\operatorname{cl}_M(F \cup \{e\})$ 하나뿐이다. 따라서 $\{G - F : F \lessdot G\}$는 $E - F$의 분할이다.
4. (열의 길이) $F_0, F_1, \dots, F_k$가 $\mathscr{L}(M)$에서 $\lessdot$로 이은 열이면 $k = r_M(F_k) - r_M(F_0)$이다.
5. (구간과 마이너)
   - (i) $\mathscr{L}(M|_F)$는 $F$의 부분집합인 $M$의 플랫 전체, 곧 $\mathscr{L}(M)$의 구간 $[\operatorname{cl}_M(\emptyset), F]$이다.
   - (ii) $G$에 $G - F$를 대응시키는 함수는 $\mathscr{L}(M)$의 구간 $[F, E]$에서 $\mathscr{L}(M/F)$로의 순서동형사상이다.
6. (예)
   - (i) $M$이 $E$ 위의 자유 매트로이드이면 $\mathscr{L}(M) = \mathscr{P}(E)$이다.
   - (ii) $n \ge 2$이면 $U_{2,n}$의 플랫은 $\emptyset$, $\{1\}, \dots, \{n\}$, $\{1, \dots, n\}$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Matroids, ground sets, the uniform matroids $U_{k,n}$ and free matroids are as in the entry on matroids, the rank $r_M$ as in the entry on the rank function of a matroid, the closure $\operatorname{cl}_M$ and flats as in the entry on closure and flats, loops as in the entry on loops and parallel elements, and the restriction $M|_F$ and the contraction $M/F$ as in the entry on minors of a matroid. Lattices with $\vee$, $\wedge$, the least element $0_L$ and the greatest element $1_L$ are as in the entry on lattices in the sense of order theory, $x \lessdot y$ and sequences linked by $\lessdot$ as in the entry on the covering relation and Hasse diagrams, order isomorphisms as in the entry on order-preserving maps, intervals $[x, y]$ as in the entry on incidence algebras, and partitions as in their entry. $A - B$ is the set difference, and the union $\bigcup \mathcal{S}$ of a set $\mathcal{S}$ whose elements are sets is as in the entry on families of sets. Below, $M$ is a matroid and $E$ is the ground set of $M$.

**The lattice of flats.** Write $\mathscr{L}(M)$ for the set of all flats of $M$ ordered by inclusion $\subseteq$. By (1) below it is a lattice, so it is called the **lattice of flats** of $M$. It is different from the space of bounded linear operators, for which the same letter is used.

The following hold. Below, $F$ and $G$ are flats of $M$.

1. (A lattice)
   - (i) $\mathscr{L}(M)$ is a finite set and a lattice. $F \wedge G = F \cap G$ and $F \vee G = \operatorname{cl}_M(F \cup G)$. The least element is the set $\operatorname{cl}_M(\emptyset)$ of all loops of $M$, and the greatest element is $E$.
   - (ii) If $\mathcal{S} \subseteq \mathscr{L}(M)$, then the supremum of $\mathcal{S}$ is $\operatorname{cl}_M\bigl(\bigcup \mathcal{S}\bigr)$. If $\mathcal{S} = \emptyset$, read $\bigcup \mathcal{S} = \emptyset$.
2. (Rank and the covering relation)
   - (i) If $F \subseteq G$ and $F \ne G$, then $r_M(F) < r_M(G)$.
   - (ii) $F \lessdot G$ in $\mathscr{L}(M)$ if and only if $F \subseteq G$ and $r_M(G) = r_M(F) + 1$.
3. (The flats just above divide the rest) If $e \in E - F$, then $\operatorname{cl}_M(F \cup \{e\})$ is the only flat $G$ with $F \lessdot G$ and $e \in G$. Hence $\{G - F : F \lessdot G\}$ is a partition of $E - F$.
4. (Lengths of sequences) If $F_0, F_1, \dots, F_k$ is a sequence linked by $\lessdot$ in $\mathscr{L}(M)$, then $k = r_M(F_k) - r_M(F_0)$.
5. (Intervals and minors)
   - (i) $\mathscr{L}(M|_F)$ is the set of all flats of $M$ that are subsets of $F$, that is, the interval $[\operatorname{cl}_M(\emptyset), F]$ of $\mathscr{L}(M)$.
   - (ii) The function sending $G$ to $G - F$ is an order isomorphism from the interval $[F, E]$ of $\mathscr{L}(M)$ to $\mathscr{L}(M/F)$.
6. (Examples)
   - (i) If $M$ is the free matroid on $E$, then $\mathscr{L}(M) = \mathscr{P}(E)$.
   - (ii) If $n \ge 2$, the flats of $U_{2,n}$ are $\emptyset$, $\{1\}, \dots, \{n\}$ and $\{1, \dots, n\}$.

For computations and the order of integers, the proof uses (Z1) from the entry on prime numbers and the laws of computation, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the entry on the well-ordering principle.
:::

## 직관

플랫은 "더 넣어도 랭크가 늘지 않는 원소를 이미 다 넣은" 집합입니다. 벡터에서는 원점, 원점을 지나는 직선, 평면처럼 부분공간이 하나 정해질 때 그 위에 놓인 벡터를 모두 모은 것입니다. 부분공간들이 포함 관계로 층층이 놓이듯 플랫들도 층층이 놓이고, 층의 번호가 랭크입니다.

두 플랫의 교집합은 다시 플랫이지만 합집합은 대개 플랫이 아닙니다. 두 직선에 놓인 벡터를 모아도 두 직선이 만드는 평면의 벡터가 다 모이지는 않기 때문입니다. 그래서 상한에는 폐포가 들어갑니다.

(3)은 기하에서 익숙한 사실입니다. 직선 하나를 고정하면, 그 직선 밖의 점은 그 직선을 품는 평면 가운데 정확히 하나에 놓입니다. 매트로이드에서도 플랫 $F$ 밖의 원소는 $F$ 바로 위의 플랫 가운데 정확히 하나에 들어 있습니다.

## 증명

:::idea
교집합에 닫혀 있다는 것에서 순서격자가 나온다. 나머지는 모두 한 가지에서 나온다. 플랫 $F$에 밖의 원소 $e$를 더하면 랭크가 꼭 $1$ 늘고, 그 폐포는 $F$와 $e$를 품는 가장 작은 플랫이다.
:::

:::hint
$F \subseteq G$이고 두 플랫의 랭크가 같으면 $\operatorname{cl}_M(F)$와 $\operatorname{cl}_M(G)$는 어떤 관계입니까?
:::

:::hint
$e \in G - F$일 때 $\operatorname{cl}_M(F \cup \{e\})$는 $F$와 $G$ 사이의 어디에 놓입니까?
:::

:::proof
**(1)의 증명.** (i): [[closure-in-a-matroid|매트로이드의 폐포와 플랫]]의 (4)의 (i)과 (ii)에 의해 $E$는 플랫이고 두 플랫의 교집합은 플랫이다. $\mathscr{P}(E)$가 유한집합이므로 $\mathscr{L}(M)$은 유한집합이다. [[order-lattice-examples|순서격자의 예와 순서격자가 아닌 예]]의 (2)에 의해 $\mathscr{L}(M)$은 순서격자이고 $F \wedge G = F \cap G$이다. $E$는 모든 플랫을 품으므로 최대 원소이다. $F \vee G$와 최소 원소에 관한 말은 (ii)에 $\mathcal{S} = \{F, G\}$와 $\mathcal{S} = \emptyset$을 넣은 것이다. 공집합의 상한은 최소 원소이기 때문이다([[order-lattice|순서격자]]의 (4)의 (ii)). $\operatorname{cl}_M(\emptyset)$이 고리 전체의 집합이라는 것은 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 (1)이다.

(ii): $H = \operatorname{cl}_M\bigl(\bigcup \mathcal{S}\bigr)$라 하자. 폐포와 플랫의 (4)의 (iii)에 의해 $H$는 $\bigcup \mathcal{S}$를 품는 플랫이므로 $\mathcal{S}$의 상계이다. 플랫 $H'$이 $\mathcal{S}$의 상계이면 $\bigcup \mathcal{S} \subseteq H'$이고, 같은 곳에 의해 $H \subseteq H'$이다. 따라서 $H$는 $\mathcal{S}$의 상한이다.

**(2)의 증명.** (i): $r_M(F) \le r_M(G)$이다([[rank-function-of-a-matroid|매트로이드의 랭크 함수]]의 (2)의 (ii)). 두 값이 같다면 폐포와 플랫의 (1)의 (iv)에 의해 $F = \operatorname{cl}_M(F) = \operatorname{cl}_M(G) = G$가 되어 가정에 어긋난다.

(ii): $F \subseteq G$이고 $r_M(G) = r_M(F) + 1$이라 하자. 그러면 $F \ne G$이다. $F$, $G$와 다르고 $F \subseteq H \subseteq G$인 플랫 $H$가 있다면 (i)에 의해 $r_M(F) < r_M(H) < r_M(F) + 1$인데 이런 정수는 없다. 따라서 $F \lessdot G$이다.

거꾸로 $F \lessdot G$라 하고 $e \in G - F$를 잡아 $H = \operatorname{cl}_M(F \cup \{e\})$라 하자. $F \cup \{e\} \subseteq G$이므로 $H \subseteq G$이고, $e \in H$이므로 $F \ne H$이다. $F \lessdot G$이므로 $H = G$이다. 폐포와 플랫의 (1)의 (iv)와 (4)의 (i)에 의해
$$
\begin{aligned}
r_M(G) &= r_M(F \cup \{e\}) \\
&= r_M(F) + 1
\end{aligned}
$$
이다.

**(3)의 증명.** $e \in E - F$이고 $H = \operatorname{cl}_M(F \cup \{e\})$라 하자. $F \subseteq H$이고 $e \in H$이며, 위와 같이 $r_M(H) = r_M(F) + 1$이므로 (2)의 (ii)에 의해 $F \lessdot H$이다. $F \lessdot G$이고 $e \in G$이면 $F \cup \{e\} \subseteq G$이므로 $F \subseteq H \subseteq G$이고 $F \ne H$이다. $F \lessdot G$이므로 $H = G$이다.

$F \lessdot G$이면 $G - F$는 $E - F$의 부분집합이고 공집합이 아니다. $E - F$의 원소마다 그것을 포함하는 $G - F$가 있고, 그런 $G$는 하나뿐이므로 서로 다른 두 $G - F$는 서로소이다. 따라서 이 집합들은 $E - F$의 분할이다. $F = E$이면 $E$를 바로 위에서 덮는 플랫이 없고, 공집합의 분할 $\emptyset$이 된다.

**(4)의 증명.** (2)의 (ii)에 의해 $1 \le i \le k$이면 $r_M(F_i) = r_M(F_{i-1}) + 1$이다. $k$에 관한 [[mathematical-induction|귀납법]]으로 $r_M(F_k) = r_M(F_0) + k$이다.

**(5)의 증명.** (i): $X \subseteq F$이면 [[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]]의 (1)의 (i)에 의해 $X$의 $M|_F$에서의 폐포는 $\operatorname{cl}_M(X) \cap F$이다. $F$가 플랫이므로 $\operatorname{cl}_M(X) \subseteq \operatorname{cl}_M(F) = F$이고, 이 폐포는 $\operatorname{cl}_M(X)$이다. 따라서 $X$가 $M|_F$의 플랫인 것은 정확히 $X$가 $M$의 플랫일 때이다. $\operatorname{cl}_M(\emptyset)$은 $\mathscr{L}(M)$의 최소 원소이므로 $F$의 부분집합인 플랫 전체는 구간 $[\operatorname{cl}_M(\emptyset), F]$이다.

(ii): 같은 항목의 (6)에 의해 $M/F$의 플랫은 $F$를 품는 $M$의 플랫 $G$에 대한 $G - F$이므로, 이 함수는 $[F, E]$에서 $\mathscr{L}(M/F)$로의 전사이다. $F \subseteq G$이고 $F \subseteq G'$이면 $G \subseteq G'$인 것은 정확히 $G - F \subseteq G' - F$일 때이다. 특히 단사이고, 순서동형사상이다.

**(6)의 증명.** (i): 자유 매트로이드에서는 모든 $A \subseteq E$에서 $r_M(A) = |A|$이므로 $e \in E - A$이면 $r_M(A \cup \{e\}) = r_M(A) + 1$이다. 폐포와 플랫의 (4)의 (i)에 의해 모든 $A$가 플랫이다.

(ii): $M = U_{2,n}$이고 $A \subseteq \{1, \dots, n\}$이라 하자. 크기가 $2$ 이하인 집합이 독립집합이므로 $|A| \le 2$이면 $r_M(A) = |A|$이고 $|A| \ge 2$이면 $r_M(A) = 2$이다. $|A| \le 1$이면 밖의 원소를 더할 때마다 랭크가 $1$ 늘어 $A$는 플랫이다. $|A| \ge 2$이고 $A \ne \{1, \dots, n\}$이면 밖의 원소를 더해도 랭크가 그대로이므로 $A$는 플랫이 아니다. 바탕 집합은 플랫이다.
:::

## 예시와 반례

:::example[원소가 셋인 두 매트로이드]
$U_{2,3}$의 플랫은 $\emptyset$, $\{1\}$, $\{2\}$, $\{3\}$, $\{1, 2, 3\}$의 다섯입니다. 이것은 [[order-lattice-examples|순서격자의 예와 순서격자가 아닌 예]]의 $M_3$과 똑같은 집합족입니다. $\{1\} \vee \{2\} = \{1, 2, 3\}$이어서 합집합 $\{1, 2\}$보다 큽니다. 바탕 집합이 같은 자유 매트로이드의 플랫은 여덟 개이고, 거기서는 상한이 늘 합집합입니다.
:::

:::example[삼각형에 변 하나를 단 그래프]
꼭짓점이 $1$, $2$, $3$, $4$이고 변이 $a = \{1, 2\}$, $b = \{2, 3\}$, $c = \{1, 3\}$, $d = \{3, 4\}$인 그래프의 [[graphic-matroid|그래프 매트로이드]]를 봅시다. 랭크는 $3$입니다. 랭크가 $1$인 플랫은 변 하나씩의 네 개이고, 랭크가 $2$인 플랫은 $\{a, b, c\}$, $\{a, d\}$, $\{b, d\}$, $\{c, d\}$의 네 개입니다. $\{a\}$를 바로 위에서 덮는 플랫은 $\{a, b, c\}$와 $\{a, d\}$이고, $\{a\}$를 빼면 $\{b, c\}$와 $\{d\}$가 되어 나머지 세 변을 나눕니다.
:::

:::counterexample[플랫이 아닌 집합 사이에서는 랭크가 같을 수 있다]
$U_{2,3}$에서 $\{1, 2\} \subseteq \{1, 2, 3\}$이고 두 집합은 다르지만 랭크는 모두 $2$입니다. (2)의 (i)은 플랫 사이의 말입니다. $\{1, 2\}$는 플랫이 아닙니다.
:::

## 확인 질문

:::check[바탕 집합이 공집합이거나 모든 원소가 고리이면 플랫의 순서격자는 무엇인가?]
플랫은 $E = \operatorname{cl}_M(\emptyset)$ 하나뿐이고, 원소가 하나인 순서격자입니다. 최소 원소와 최대 원소가 같습니다.
:::

:::check[랭크가 $r$인 매트로이드에서 최소 원소로부터 최대 원소까지 $\lessdot$로 이은 열의 길이는?]
어느 열이든 $r$입니다. (4)에서 $r_M(E) - r_M(\operatorname{cl}_M(\emptyset)) = r - 0$이기 때문입니다.
:::
