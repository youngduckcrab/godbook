---
title: 부분 복합체와 뼈대
title_en: Subcomplexes and Skeleta
aliases: [부분 복합체, q-뼈대, 뼈대, 유도된 부분 복합체, 복합체의 합집합, 복합체의 교집합, subcomplex, skeleton, q-skeleton, induced subcomplex, union of complexes, intersection of complexes]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체 K 의 부분집합으로서 그 자체가 단체 복합체인 것을 부분 복합체라 하고, 원소가 q + 1 개 이하인 단체 전체인 q-뼈대 K^{≤q} 와 정수의 집합 W 에 들어가는 단체 전체인 유도된 부분 복합체 K[W] 를 정의한다. 두 복합체의 합집합과 교집합이 복합체이고 꼭짓점 집합과 p-단체의 집합도 각각 합집합과 교집합이 된다는 것, 부분 복합체에 가장자리가 모두 들어 있는 단체 하나를 더해도 부분 복합체라는 것을 보인다.
requires: [set, subset, empty-set-is-subset, set-operations, power-set, function, injective-surjective-bijective, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, number-of-functions, image-of-finite-set, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, maximum-of-finite-set, abstract-simplicial-complex]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Definition 4.1.5, p.53; Definition 4.1.16, p.59"
    checked: original
    note: "출처의 Definition 4.1.5 는 기하적 단체 복합체 K 에서 차원이 p 이하인 단체 전체 K^p 를 p-skeleton 이라 한다. 이 사이트의 q-뼈대 K^{≤q} 는 같은 집합을 추상 단체 복합체에서 정한 것이고, 위첨자를 K^{(p)}(원소가 p + 1 개인 단체 전체)와 구별하려고 ≤ 를 붙였다. Definition 4.1.16(p.59)은 부분 복합체 K_0 의 사슬을 K 의 사슬로 보는 것을 정하며 부분 복합체를 정의 없이 쓴다."
  - ref: mishra-simplicial-homology
    loc: "Computation of Homology Group of Simplicial Complex 절, Definition 'Chain carried by Subcomplex' 와 그 뒤의 예, 5HomologyGroups.tex:1767–1786"
    checked: original
    note: "출처는 부분 복합체 L ⊆ K 를 정의 없이 쓰고, 뒤의 예(1771–1786)에서 삼각형의 둘레 K 와 변 둘과 꼭짓점 셋으로 이루어진 부분 복합체 L 을 적는다. 그 예는 K 와 L 을 적을 때 0-단체 {a_0} 을 세 번 적고 {a_1}, {a_2} 를 적지 않는다."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:144–145"
    checked: original
    note: "출처는 꼭짓점 {a, b, c} 위의 'induced subcomplex' 라는 말을 정의 없이 쓴다. (4)의 K[W] 는 W 에 들어가는 단체 전체로 그 뜻을 정한 것이다."
  - ref: robins-algebraic-topology
    loc: "Basic properties of homology groups 소절, arxiv_version.tex:480–484; Other homology theories 소절의 cellular homology 문단, :572; The fundamental group of a simplicial complex 소절, :816–819"
    checked: original
    note: "출처 480–484 는 공간이 두 부분 복합체 A, B 의 합집합 X = A ∪ B 일 때의 오일러 지표의 포함배제를 적는다. (2)는 두 부분 복합체의 합집합과 교집합이 다시 복합체라는 것을 진술한다. 출처 572 는 세포 복합체의 1-뼈대를 X^{(1)} 로 쓰고, 816–819 는 복합체의 1-뼈대(1-skeleton)를 𝒞^{(1)} 로 쓴다. 이 사이트의 K^{(1)} 은 1-단체 전체이고 1-뼈대는 K^{≤1} 이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처의 부정 주장과 오류 지적을 원문으로 대조"
updated: 2026-12-17
---

:::statement
단체 복합체, 단체, 꼭짓점 집합 $V(K)$, $p$-단체 전체 $K^{(p)}$, 생성하는 단체 복합체와 복합체의 차원은 [[abstract-simplicial-complex|단체 복합체]]의 것이다. 집합의 합집합, 교집합, 차집합은 [[set-operations|집합 연산]]의 것이고, 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

**부분 복합체.** $K$와 $L$이 단체 복합체이고 $L \subseteq K$일 때 $L$을 $K$의 **부분 복합체**(subcomplex)라 한다.

**뼈대.** $K$가 단체 복합체이고 $q$가 정수일 때
$$
K^{\le q} = \{\sigma \in K : |\sigma| \le q + 1\}
$$
을 $K$의 **$q$-뼈대**($q$-skeleton)라 한다.

**유도된 부분 복합체.** $K$가 단체 복합체이고 $W \subseteq \mathbb{Z}$일 때
$$
K[W] = \{\sigma \in K : \sigma \subseteq W\}
$$
를 $W$가 $K$에서 **유도하는 부분 복합체**(induced subcomplex)라 한다.

(3)과 (4)에 의해 $K^{\le q}$와 $K[W]$는 $K$의 부분 복합체이다. 다음이 성립한다. 아래에서 $K$, $K_1$, $K_2$는 단체 복합체이고 $p$, $q$, $q'$은 정수이다.

1. (판정과 기본 성질)
   - (i) $L \subseteq K$일 때, $L$이 $K$의 부분 복합체인 것은 정확히 "$\sigma \in L$이고 $\tau$가 $\sigma$의 공집합이 아닌 부분집합이면 $\tau \in L$"일 때이다. 특히 $\emptyset$과 $K$는 $K$의 부분 복합체이다.
   - (ii) $L$이 $K$의 부분 복합체이면 $V(L) \subseteq V(K)$이고, 모든 정수 $p$에서 $L^{(p)} = L \cap K^{(p)} \subseteq K^{(p)}$이다.
   - (iii) $L'$이 $L$의 부분 복합체이고 $L$이 $K$의 부분 복합체이면 $L'$은 $K$의 부분 복합체이다. $L$과 $L'$이 $K$의 부분 복합체이고 $L \subseteq L'$이면 $L$은 $L'$의 부분 복합체이다.
2. (합집합과 교집합) $K_1 \cup K_2$와 $K_1 \cap K_2$는 단체 복합체이고
   $$
   \begin{aligned}
   V(K_1 \cup K_2) &= V(K_1) \cup V(K_2), \\
   V(K_1 \cap K_2) &= V(K_1) \cap V(K_2)
   \end{aligned}
   $$
   이며, 모든 정수 $p$에서 $(K_1 \cup K_2)^{(p)} = K_1^{(p)} \cup K_2^{(p)}$, $(K_1 \cap K_2)^{(p)} = K_1^{(p)} \cap K_2^{(p)}$이다. $K_1 \cap K_2$는 $K_1$과 $K_2$의 부분 복합체이고, $K_1$과 $K_2$는 $K_1 \cup K_2$의 부분 복합체이다. 특히 $K_1$, $K_2$가 $K$의 부분 복합체이면 $K_1 \cup K_2$와 $K_1 \cap K_2$도 $K$의 부분 복합체이다.
3. (뼈대)
   - (i) $K^{\le q}$는 $K$의 부분 복합체이다. $p \le q$이면 $(K^{\le q})^{(p)} = K^{(p)}$이고, $p > q$이면 $(K^{\le q})^{(p)} = \emptyset$이다.
   - (ii) $q < 0$이면 $K^{\le q} = \emptyset$이다. $q \ge 0$이면 $V(K^{\le q}) = V(K)$이다. $K^{\le 0} = K^{(0)}$이고 $K^{\le 1} = K^{(0)} \cup K^{(1)}$이다.
   - (iii) $q \le q'$이면 $K^{\le q}$는 $K^{\le q'}$의 부분 복합체이다.
   - (iv) $K^{\le q} = K$인 것은 정확히 $p > q$인 모든 정수 $p$에서 $K^{(p)} = \emptyset$일 때이다. $q \ge 0$이면 이것은 $K = \emptyset$이거나 $K$의 차원이 $q$ 이하라는 것과 같다.
4. (유도된 부분 복합체) $W, W' \subseteq \mathbb{Z}$라 하자.
   - (i) $K[W]$는 $K$의 부분 복합체이고, $V(K[W]) = V(K) \cap W$이며, 모든 정수 $p$에서 $K[W]^{(p)} = \{\sigma \in K^{(p)} : \sigma \subseteq W\}$이다.
   - (ii) $K[W] \cap K[W'] = K[W \cap W']$이다. $W \subseteq W'$이면 $K[W] \subseteq K[W']$이다. $K[V(K)] = K$이다.
   - (iii) $L$이 $K$의 부분 복합체이면 $L \subseteq K[V(L)]$이다.
5. (단체 하나 더하기) $L$이 $K$의 부분 복합체이고 $\sigma \in K - L$이며, $\sigma$의 공집합이 아니고 $\sigma$와 다른 부분집합이 모두 $L$에 속한다고 하자. 그러면 $L \cup \{\sigma\}$는 $K$의 부분 복합체이고 $V(L \cup \{\sigma\}) = V(L) \cup \sigma$이다.
6. (생성하는 부분 복합체) $M \subseteq K$이면 $M$이 생성하는 단체 복합체는 $K$의 부분 복합체이고, $M$을 품는 $K$의 부분 복합체 가운데 가장 작은 것이다.
:::

:::english
Simplicial complexes, simplices, the vertex set $V(K)$, the set $K^{(p)}$ of all $p$-simplices, generated simplicial complexes and the dimension of a complex are as in the entry on simplicial complexes. Unions, intersections and differences of sets are as in the entry on set operations, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements.

**Subcomplexes.** If $K$ and $L$ are simplicial complexes with $L \subseteq K$, then $L$ is called a **subcomplex** of $K$.

**Skeleta.** For a simplicial complex $K$ and an integer $q$,
$$
K^{\le q} = \{\sigma \in K : |\sigma| \le q + 1\}
$$
is called the **$q$-skeleton** of $K$.

**Induced subcomplexes.** For a simplicial complex $K$ and $W \subseteq \mathbb{Z}$,
$$
K[W] = \{\sigma \in K : \sigma \subseteq W\}
$$
is called the subcomplex **induced** by $W$ in $K$.

By (3) and (4), $K^{\le q}$ and $K[W]$ are subcomplexes of $K$. The following hold, where $K$, $K_1$, $K_2$ are simplicial complexes and $p$, $q$, $q'$ are integers.

1. (Criterion and basic properties)
   - (i) For $L \subseteq K$, $L$ is a subcomplex of $K$ exactly when "if $\sigma \in L$ and $\tau$ is a nonempty subset of $\sigma$, then $\tau \in L$". In particular $\emptyset$ and $K$ are subcomplexes of $K$.
   - (ii) If $L$ is a subcomplex of $K$, then $V(L) \subseteq V(K)$ and $L^{(p)} = L \cap K^{(p)} \subseteq K^{(p)}$ for every integer $p$.
   - (iii) If $L'$ is a subcomplex of $L$ and $L$ is a subcomplex of $K$, then $L'$ is a subcomplex of $K$. If $L$ and $L'$ are subcomplexes of $K$ with $L \subseteq L'$, then $L$ is a subcomplex of $L'$.
2. (Unions and intersections) $K_1 \cup K_2$ and $K_1 \cap K_2$ are simplicial complexes,
   $$
   \begin{aligned}
   V(K_1 \cup K_2) &= V(K_1) \cup V(K_2), \\
   V(K_1 \cap K_2) &= V(K_1) \cap V(K_2),
   \end{aligned}
   $$
   and $(K_1 \cup K_2)^{(p)} = K_1^{(p)} \cup K_2^{(p)}$ and $(K_1 \cap K_2)^{(p)} = K_1^{(p)} \cap K_2^{(p)}$ for every integer $p$. $K_1 \cap K_2$ is a subcomplex of $K_1$ and of $K_2$, and $K_1$ and $K_2$ are subcomplexes of $K_1 \cup K_2$. In particular, if $K_1$ and $K_2$ are subcomplexes of $K$, then so are $K_1 \cup K_2$ and $K_1 \cap K_2$.
3. (Skeleta)
   - (i) $K^{\le q}$ is a subcomplex of $K$. If $p \le q$, then $(K^{\le q})^{(p)} = K^{(p)}$, and if $p > q$, then $(K^{\le q})^{(p)} = \emptyset$.
   - (ii) If $q < 0$, then $K^{\le q} = \emptyset$. If $q \ge 0$, then $V(K^{\le q}) = V(K)$. $K^{\le 0} = K^{(0)}$ and $K^{\le 1} = K^{(0)} \cup K^{(1)}$.
   - (iii) If $q \le q'$, then $K^{\le q}$ is a subcomplex of $K^{\le q'}$.
   - (iv) $K^{\le q} = K$ exactly when $K^{(p)} = \emptyset$ for every integer $p > q$. For $q \ge 0$ this says that $K = \emptyset$ or the dimension of $K$ is at most $q$.
4. (Induced subcomplexes) Let $W, W' \subseteq \mathbb{Z}$.
   - (i) $K[W]$ is a subcomplex of $K$, $V(K[W]) = V(K) \cap W$, and $K[W]^{(p)} = \{\sigma \in K^{(p)} : \sigma \subseteq W\}$ for every integer $p$.
   - (ii) $K[W] \cap K[W'] = K[W \cap W']$. If $W \subseteq W'$, then $K[W] \subseteq K[W']$. $K[V(K)] = K$.
   - (iii) If $L$ is a subcomplex of $K$, then $L \subseteq K[V(L)]$.
5. (Adding one simplex) Let $L$ be a subcomplex of $K$ and $\sigma \in K - L$, and suppose that every nonempty subset of $\sigma$ different from $\sigma$ belongs to $L$. Then $L \cup \{\sigma\}$ is a subcomplex of $K$ and $V(L \cup \{\sigma\}) = V(L) \cup \sigma$.
6. (Generated subcomplexes) If $M \subseteq K$, then the simplicial complex generated by $M$ is a subcomplex of $K$, and it is the smallest subcomplex of $K$ containing $M$.
:::

## 직관

부분 복합체는 도형에서 조각 몇 개를 골라낸 것인데, 고른 조각의 가장자리도 함께 골라야 합니다. 속 찬 삼각형 $\{1, 2, 3\}$을 고르면 그 변과 꼭짓점도 골라야 하고, 거꾸로 변만 고르고 속을 고르지 않는 것은 괜찮습니다. 그래서 삼각형의 둘레는 속 찬 삼각형의 부분 복합체입니다.

$q$-뼈대는 $q$차원보다 높은 조각을 모두 떼어 낸 것입니다. $0$-뼈대는 꼭짓점만 남긴 점들의 모임이고, $1$-뼈대는 꼭짓점과 선분만 남긴 그래프 모양의 뼈대입니다. 높은 차원의 조각을 떼어도 그 가장자리는 낮은 차원이라 남아 있으므로 뼈대는 늘 부분 복합체입니다. 기호 $K^{(p)}$는 "정확히 $p$차원인 조각들"이고 $K^{\le q}$는 "$q$차원 이하인 조각 전체로 이루어진 복합체"라서 서로 다른 대상입니다.

유도된 부분 복합체 $K[W]$는 꼭짓점을 $W$로 제한하고, 꼭짓점이 모두 $W$에 있는 조각은 하나도 빠뜨리지 않고 남긴 것입니다. 부분 복합체는 꼭짓점이 모두 남아 있어도 조각을 빠뜨릴 수 있으므로 $L \subseteq K[V(L)]$에서 등호는 늘 성립하지는 않습니다. 삼각형의 둘레 $L$은 꼭짓점 $\{1, 2, 3\}$을 모두 갖지만 속 찬 삼각형 $K$에서 $K[\{1, 2, 3\}] = K$는 속을 품습니다.

## 증명

:::idea
모든 주장은 [[abstract-simplicial-complex|단체 복합체]]의 정의의 세 조건을 하나씩 확인하는 것이다. 꼭짓점 집합은 그 항목의 (1)에 의해 "$\{v\}$가 단체인 $v$ 전체"이므로, 합집합과 교집합의 꼭짓점 집합은 정의에서 바로 나온다.
:::

:::hint
부분집합 $L \subseteq K$에서 조건 (i)과 (iii)을 위한 $V$는 $V(K)$의 부분집합 $\{v : \{v\} \in L\}$을 쓰면 됩니다.
:::

:::hint
(5)에서 $L \cup \{\sigma\}$가 조건 (ii)를 만족하는지 볼 때, 새로 확인할 것은 $\sigma$ 자신의 공집합이 아닌 부분집합뿐입니다.
:::

:::proof
아래에서 단체 복합체의 정의의 세 조건을 (i), (ii), (iii)으로, [[abstract-simplicial-complex|단체 복합체]]의 번호 붙은 성질을 "복합체의 (1)" 등으로 부른다.

**(1)의 증명.** (i) $L$이 단체 복합체이면 조건 (ii)가 바로 그 성질이다. 거꾸로 $L \subseteq K$가 그 성질을 갖는다고 하고 $V' = \{v \in \mathbb{Z} : \{v\} \in L\}$로 두자. $v \in V'$이면 $\{v\} \in L \subseteq K$이므로 $v \in V(K)$이고, 따라서 $V' \subseteq V(K)$는 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 1). $\sigma \in L$이고 $v \in \sigma$이면 $\{v\}$는 $\sigma$의 공집합이 아닌 부분집합이므로 $\{v\} \in L$, 곧 $v \in V'$이다. 따라서 $L$의 원소는 $V'$의 공집합이 아닌 부분집합이고(조건 (i)), 조건 (ii)는 가정이며, 조건 (iii)은 $V'$의 정의이다. 그러므로 $L$은 단체 복합체이고 $K$의 부분 복합체이다. $\emptyset$은 원소가 없어 그 성질을 저절로 만족하고, $K$는 단체 복합체이다.

(ii) $v \in V(L)$이면 $\{v\} \in L \subseteq K$이므로 $v \in V(K)$이다. $L^{(p)}$와 $L \cap K^{(p)}$는 둘 다 "$L$의 원소로서 원소를 $p + 1$개 갖는 것" 전체이므로 같다.

(iii) 부분집합 관계 $L' \subseteq L \subseteq K$에서 $L' \subseteq K$이다. 둘째 문장은 정의 그대로이다.

**(2)의 증명.** $V_0 = V(K_1) \cup V(K_2)$로 두면, 복합체의 (1)에 의해 $V(K_1)$과 $V(K_2)$는 유한집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3에 의해 $V_0$은 $\mathbb{Z}$의 유한 부분집합이다. $K_1 \cup K_2$가 $V_0$으로 단체 복합체의 정의의 조건 (i)–(iii)을 만족함을 보인다. $\sigma \in K_i$이면 복합체의 (1)에 의해 $\sigma$는 $V(K_i) \subseteq V_0$의 공집합이 아닌 부분집합이다. $\sigma \in K_i$의 공집합이 아닌 부분집합 $\tau$는 $K_i$의 조건 (ii)에 의해 $\tau \in K_i \subseteq K_1 \cup K_2$이다. $v \in V(K_i)$이면 $\{v\} \in K_i$이다. 따라서 $K_1 \cup K_2$는 단체 복합체이다.

$K_1 \cap K_2$는 $K_1$의 부분집합이고, $\sigma \in K_1 \cap K_2$의 공집합이 아닌 부분집합은 $K_1$과 $K_2$의 조건 (ii)에 의해 두 복합체에 모두 속하므로, (1)의 (i)에 의해 $K_1$의 부분 복합체이고 단체 복합체이다. 같은 이유로 $K_2$의 부분 복합체이다.

꼭짓점 집합은 정의 $V(K) = \{v : \{v\} \in K\}$에서 바로 나온다. $\{v\} \in K_1 \cup K_2$인 것은 정확히 $\{v\} \in K_1$이거나 $\{v\} \in K_2$일 때이고, 교집합도 같다. $p$-단체도 같은 방식으로, 원소를 $p + 1$개 갖는 $K_1 \cup K_2$의 원소는 그런 $K_1$의 원소이거나 그런 $K_2$의 원소이다. $K_i \subseteq K_1 \cup K_2$이므로 $K_i$는 $K_1 \cup K_2$의 부분 복합체이다. $K_1, K_2 \subseteq K$이면 $K_1 \cup K_2 \subseteq K$이고 $K_1 \cap K_2 \subseteq K$이다.

**(3)의 증명.** (i) $K^{\le q} \subseteq K$이다. $\sigma \in K^{\le q}$이고 $\tau$가 $\sigma$의 공집합이 아닌 부분집합이면 $K$의 조건 (ii)에 의해 $\tau \in K$이고, [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $|\tau| \le |\sigma| \le q + 1$이므로 $\tau \in K^{\le q}$이다. (1)의 (i)에 의해 $K^{\le q}$는 $K$의 부분 복합체이다. $p \le q$이면 원소가 $p + 1 \le q + 1$개인 $K$의 단체는 모두 $K^{\le q}$에 들어 있으므로 $(K^{\le q})^{(p)} = K^{(p)}$이고, $p > q$이면 원소가 $p + 1 > q + 1$개인 단체는 $K^{\le q}$에 없다.

(ii) $q < 0$이면 $q + 1 \le 0$이고 모든 단체는 원소를 $1$개 이상 가지므로(복합체의 (1)) $K^{\le q} = \emptyset$이다. $q \ge 0$이면 $\{v\}$는 원소가 $1 \le q + 1$개이므로 $\{v\} \in K$인 것과 $\{v\} \in K^{\le q}$인 것이 같고, 따라서 $V(K^{\le q}) = V(K)$이다. $K^{\le 0}$의 원소는 원소가 $1$개 이하이면서 $1$개 이상인 단체, 곧 $K^{(0)}$의 원소이다. $K^{\le 1}$의 원소는 원소가 $1$개 또는 $2$개인 단체이다.

(iii) $|\sigma| \le q + 1 \le q' + 1$이므로 $K^{\le q} \subseteq K^{\le q'}$이고, 둘 다 $K$의 부분 복합체이므로 (1)의 (iii)에 의해 앞의 것은 뒤의 것의 부분 복합체이다.

(iv) $K^{\le q} = K$이면 (i)에 의해 $p > q$에서 $K^{(p)} = (K^{\le q})^{(p)} = \emptyset$이다. 거꾸로 그렇다면 $\sigma \in K$는 복합체의 (2)에 의해 어떤 $p$에서 $\sigma \in K^{(p)}$이고, $p > q$일 수 없으므로 $|\sigma| = p + 1 \le q + 1$이다. $q \ge 0$일 때의 말바꿈은 복합체의 (4)의 마지막 문장이다.

**(4)의 증명.** (i) $K[W] \subseteq K$이고, $\sigma \in K[W]$의 공집합이 아닌 부분집합 $\tau$는 $K$의 조건 (ii)에 의해 $K$에 속하며 $\tau \subseteq \sigma \subseteq W$이므로 $\tau \in K[W]$이다. (1)의 (i)에 의해 $K[W]$는 $K$의 부분 복합체이다. $\{v\} \in K[W]$인 것은 정확히 $\{v\} \in K$이고 $v \in W$일 때이므로 $V(K[W]) = V(K) \cap W$이다. $p$-단체에 대한 등식은 정의 그대로이다.

(ii) $\sigma \subseteq W$이고 $\sigma \subseteq W'$인 것은 정확히 $\sigma \subseteq W \cap W'$일 때이다. $W \subseteq W'$이면 $\sigma \subseteq W$에서 $\sigma \subseteq W'$이다. 복합체의 (1)에 의해 $K$의 모든 단체는 $V(K)$의 부분집합이므로 $K[V(K)] = K$이다.

(iii) $\sigma \in L$이면 복합체의 (1)을 $L$에 쓰면 $\sigma \subseteq V(L)$이고 $\sigma \in K$이다.

**(5)의 증명.** $L \cup \{\sigma\} \subseteq K$이다. (1)의 (i)의 성질을 확인한다. $\rho \in L$의 공집합이 아닌 부분집합은 $L$이 복합체이므로 $L$에 속한다. $\sigma$의 공집합이 아닌 부분집합은 $\sigma$ 자신이거나 가정에 의해 $L$에 속한다. 따라서 $L \cup \{\sigma\}$는 $K$의 부분 복합체이다. 꼭짓점 집합에 대하여, $v \in \sigma$이면 $\{v\}$는 $\sigma$의 공집합이 아닌 부분집합이므로 $\{v\} \in L \cup \{\sigma\}$이다. 거꾸로 $\{v\} \in L \cup \{\sigma\}$이면 $\{v\} \in L$이거나 $\{v\} = \sigma$이므로 $v \in V(L) \cup \sigma$이다.

**(6)의 증명.** $M \subseteq K \subseteq \mathscr{P}(V(K)) - \{\emptyset\}$이므로 복합체의 (5)를 $V = V(K)$로 쓸 수 있다. 그 (5)의 (i)에 의해 $M$이 생성하는 복합체 $L$은 단체 복합체이고, (ii)를 $L' = K$로 쓰면 $L \subseteq K$이다. $M$을 품는 $K$의 부분 복합체 $L'$은 단체 복합체이므로 같은 (ii)에 의해 $L \subseteq L'$이다.
:::

## 예시와 반례

:::example[속 찬 삼각형의 뼈대와 둘레]
$K$를 $\{0, 1, 2\}$의 공집합이 아닌 부분집합 일곱 개로 이루어진 복합체라 합시다. $K^{\le 0} = \{\{0\}, \{1\}, \{2\}\}$는 점 세 개이고, $K^{\le 1}$은 그 셋에 변 $\{0, 1\}$, $\{0, 2\}$, $\{1, 2\}$를 더한 삼각형의 둘레이며, $K^{\le 2} = K$입니다. 유도된 부분 복합체로는 $K[\{0, 2\}] = \{\{0\}, \{2\}, \{0, 2\}\}$가 변 하나이고, $K[\{5\}] = \emptyset$입니다.
:::

:::example[두 변의 합집합과 교집합]
$K_1 = \{\{0\}, \{1\}, \{0, 1\}\}$과 $K_2 = \{\{1\}, \{2\}, \{1, 2\}\}$의 합집합은 꺾인 선 $\{\{0\}, \{1\}, \{2\}, \{0, 1\}, \{1, 2\}\}$이고, 교집합은 점 하나 $\{\{1\}\}$입니다. (2)대로 $V(K_1 \cap K_2) = \{0, 1\} \cap \{1, 2\} = \{1\}$입니다.
:::

:::counterexample[가장자리가 모자라 부분 복합체가 아닌 부분집합]
속 찬 삼각형 $K$에서 $\{\{0, 1, 2\}\}$나 $\{\{0\}, \{1\}, \{0, 1\}, \{0, 1, 2\}\}$는 $K$의 부분집합이지만 부분 복합체가 아닙니다. 뒤의 것은 $\{0, 1, 2\}$의 부분집합 $\{2\}$, $\{0, 2\}$, $\{1, 2\}$가 빠져 있습니다. 이 마지막 집합에 (5)를 쓰려면 $\sigma = \{0, 1, 2\}$의 공집합이 아니고 $\sigma$와 다른 부분집합 여섯 개가 모두 $L$에 있어야 합니다.
:::

## 확인 질문

:::check[$K$가 차원이 $2$인 복합체일 때 $K^{\le 5}$는 무엇인가?]
$K$ 자신입니다. 복합체의 차원이 $2$이면 $p > 2$에서 $K^{(p)} = \emptyset$이므로 $p > 5$에서도 그렇고, (3)의 (iv)에 의해 $K^{\le 5} = K$입니다.
:::

:::check[$L$이 $K$의 부분 복합체이고 $V(L) = V(K)$이면 $L = K$인가?]
늘 그렇지는 않습니다. 속 찬 삼각형 $K$와 그 $1$-뼈대 $L = K^{\le 1}$은 꼭짓점 집합이 $\{0, 1, 2\}$로 같지만 $\{0, 1, 2\} \in K - L$입니다.
:::
