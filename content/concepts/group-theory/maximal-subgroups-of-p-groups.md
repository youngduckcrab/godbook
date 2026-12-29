---
title: p-군의 극대 부분군의 개수
title_en: The Number of Maximal Subgroups of a p-Group
aliases: [p-군의 극대 부분군, 극대 부분군의 개수, 지표가 p인 부분군의 개수, number of maximal subgroups of a p-group, subgroups of index p]
kind: proposition
field: group-theory
msc: ["20D15", "20D25", "20D60"]
level: undergrad
summary: 자명하지 않은 p-군의 극대 부분군은 지표가 p인 부분군이고, 프라티니 부분군으로 나눈 벡터공간의 차원이 하나 작은 부분공간과 짝지어진다. 그 개수는 이 벡터공간의 차원만으로 정해지고 p로 나눈 나머지가 1이다. 극대 부분군이 하나뿐인 p-군은 순환군이고, 교환자 부분군으로 나눈 몫이 순환군인 p-군도 순환군이다.
requires: [prime-number, finite-set, group, number-groups, subgroup, normal-subgroup, quotient-group, canonical-homomorphism, group-homomorphism, homomorphism-kernel-and-image, injective-surjective-bijective, group-isomorphism, first-isomorphism-theorem, third-isomorphism-theorem, lagrange-theorem, order-divides-group-order, prime-power-divisors, cyclic-subgroup, classification-of-cyclic-groups, subgroup-generated-by-a-subset, commutator-subgroup, p-group, subgroups-of-a-quotient-group, elementary-abelian-group, dimension-over-a-field, number-of-elements-of-finite-vector-space, dual-space, linear-maps-over-a-field, counting-by-fibres, subgroups-of-dihedral-group, quaternion-group, symmetric-group, alternating-group, dihedral-group, maximal-subgroup, normalizers-in-nilpotent-groups, frattini-subgroup, burnside-basis-theorem]
proof: full
sources:
  - ref: mathcomp-solvable
    loc: "p_maximal_normal, p_maximal_index, p_index_maximal, Phi_quotient_cyclic, maximal.v:125–143, 145–154, 235–241"
    checked: original
    note: "p_maximal_index(134)와 p_index_maximal(145)은 p-군에서 극대 부분군이 지표가 p 인 부분군과 같다는 것으로 (1)에서 쓰는 사실이다. Phi_quotient_cyclic(235)은 아무 유한군에서 G/Φ(G) 가 순환군이면 G 가 순환군이라는 것이고, (3)에서 (iv)이면 (i)이라는 방향이다."
  - ref: judson-abstract-algebra
    loc: "15.4절 Exercises, 연습문제 12 (p.187)"
    checked: original
    note: "출처 연습문제 12 는 원소가 pʳ 개인 군에 원소가 p^{r−1} 개인 정규부분군이 있음을 보이게 한다. 이 항목의 (2)는 그런 부분군의 개수를 준다."
  - ref: mathlib4-group-theory
    loc: "GroupTheory/Nilpotent.lean:1049–1057(isCoatom_iff_index_eq_prime), 1059–1066(not_isCyclic_iff_exists_ne_index_eq_prime)"
    checked: original
    note: "뒤의 정리는 진부분군이 모두 극대 부분군에 들어 있는 멱영 p-군이 순환군이 아닌 것과 지표가 p 인 서로 다른 두 부분군이 있는 것이 같다는 것이다. 유한군이면 (3)의 (i)과 (iii)이 동치라는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$p$가 [[prime-number|소수]]이고 $G$가 [[p-group|p-군]]이며 $G \ne \{e\}$라 하자. $e$는 $G$의 항등원이다. $\operatorname{Frat}(G)$는 [[frattini-subgroup|프라티니 부분군]], 극대 부분군은 [[maximal-subgroup|극대 부분군]]의 것이다. [[burnside-basis-theorem|번사이드 기저 정리]]의 (2)에 의해 $V = G/\operatorname{Frat}(G)$는 $\mathbb{Z}_p$ 위의 유한차원 벡터공간이고, 그 정리에서와 같이 $d = \dim_{\mathbb{Z}_p} V$로 둔다. 그러면 $d \ge 1$이다.

1. (부분공간과의 대응) $G$의 극대 부분군은 정확히 지표가 $p$인 $G$의 부분군이다. $G$의 극대 부분군 $M$에 $M/\operatorname{Frat}(G)$를 대응시키는 것은 $G$의 극대 부분군 전체에서 $V$의 $d - 1$차원 부분공간 전체로의 [[injective-surjective-bijective|전단사]]이다.
2. (개수) $G$의 극대 부분군의 개수를 $N$이라 하면
   $$(p - 1)N = p^d - 1$$
   이다. 따라서 $N \equiv 1 \pmod p$이고, $d \ge 2$이면 $N \ge p + 1$이다.
3. (순환군의 판정) 다음 다섯 조건은 서로 동치이다.
   - (i) $G$는 [[cyclic-subgroup|순환군]]이다.
   - (ii) $d = 1$이다.
   - (iii) $G$의 극대 부분군은 하나뿐이다.
   - (iv) $G/\operatorname{Frat}(G)$는 순환군이다.
   - (v) $G/\langle \operatorname{Comm}(G) \rangle$는 순환군이다. 여기서 $\langle \operatorname{Comm}(G) \rangle$는 [[commutator-subgroup|교환자 부분군]]이다.
4. (비아벨군) $G$가 아벨군이 아니면 $d \ge 2$이고 $p^2$은 $|G/\langle \operatorname{Comm}(G) \rangle|$를 나눈다.
:::

:::english
Let $p$ be a prime and let $G$ be a $p$-group with $G \ne \{e\}$, where $e$ is the identity of $G$. The Frattini subgroup $\operatorname{Frat}(G)$ and maximal subgroups are those of the corresponding entries. By (2) of the Burnside basis theorem, $V = G/\operatorname{Frat}(G)$ is a finite-dimensional vector space over $\mathbb{Z}_p$, and as in that theorem we put $d = \dim_{\mathbb{Z}_p} V$. Then $d \ge 1$.

1. (Correspondence with subspaces) The maximal subgroups of $G$ are exactly the subgroups of $G$ of index $p$. Assigning $M/\operatorname{Frat}(G)$ to a maximal subgroup $M$ of $G$ gives a bijection from the set of all maximal subgroups of $G$ onto the set of all $(d - 1)$-dimensional subspaces of $V$.
2. (Number) If $N$ is the number of maximal subgroups of $G$, then
   $$(p - 1)N = p^d - 1.$$
   Hence $N \equiv 1 \pmod p$, and $N \ge p + 1$ if $d \ge 2$.
3. (Criterion for cyclic groups) The following five conditions are equivalent.
   - (i) $G$ is cyclic.
   - (ii) $d = 1$.
   - (iii) $G$ has exactly one maximal subgroup.
   - (iv) $G/\operatorname{Frat}(G)$ is cyclic.
   - (v) $G/\langle \operatorname{Comm}(G) \rangle$ is cyclic. Here $\langle \operatorname{Comm}(G) \rangle$ is the commutator subgroup.
4. (Nonabelian groups) If $G$ is not abelian, then $d \ge 2$ and $p^2$ divides $|G/\langle \operatorname{Comm}(G) \rangle|$.
:::

## 직관

극대 부분군은 모두 프라티니 부분군을 품으므로, 프라티니 부분군으로 나누어도 극대 부분군은 하나도 사라지지 않습니다. 그래서 $p$-군의 극대 부분군을 세는 일은 벡터공간 $V$에서 차원이 하나 작은 부분공간을 세는 일과 같습니다. 개수는 $G$의 크기나 복잡함과 상관없이 $d$만으로 정해집니다.

차원이 하나 작은 부분공간은 영이 아닌 선형사상 $V \to \mathbb{Z}_p$의 핵입니다. 이런 선형사상은 $p^d - 1$개 있고, 핵이 같은 것은 서로의 영이 아닌 스칼라배인 $p - 1$개씩입니다. (2)의 등식은 이것을 두 가지로 센 것입니다. 예컨대 $d = 2$이면 $N = p + 1$이고, $d = 3$이면 $N = p^2 + p + 1$입니다.

(3)은 교환자를 모두 없앤 아벨군만 보고도 원래 군이 순환군인지를 알 수 있다고 말합니다. $p$-군이 아니면 그렇지 않습니다.

## 증명

:::idea
극대 부분군을 $V$로 옮기고, $V$에서 $\mathbb{Z}_p$로 가는 자명하지 않은 준동형을 그 핵에 따라 나누어 센다.
:::

:::hint
$U$가 $V$의 $d - 1$차원 부분공간이고 $a \notin U$라 하십시오. 핵이 $U$인 준동형은 $a$에서의 값으로 정해집니다.
:::

:::proof
$G \ne \{e\}$이므로 프라티니 부분군의 (6)에 의해 $\operatorname{Frat}(G) \ne G$이고 $|V| = p^d \ne 1$이다. 따라서 $d \ge 1$이다.

**(1)** 첫 문장은 [[normalizers-in-nilpotent-groups|멱영군의 정규화 부분군과 극대 부분군]]의 (5)이다. $G$의 극대 부분군은 모두 $\operatorname{Frat}(G)$를 품으므로, [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (3)과 극대 부분군의 (6)에 의해 $M$에 $M/\operatorname{Frat}(G)$를 대응시키는 것은 $V$의 극대 부분군 전체로의 전단사이다. $V$도 $p$-군이므로 첫 문장에 의해 $V$의 극대 부분군은 원소가 $p^{d-1}$개인 부분군이다. [[elementary-abelian-group|기본 아벨군]]의 (2)의 (i)과 (3)에 의해 이것은 정확히 $V$의 $d - 1$차원 부분공간이다.

**(2)** $\mathcal{A}$를 $V$에서 $(\mathbb{Z}_p, +)$로의 준동형 가운데 모든 원소를 $[0]$으로 보내지는 않는 것 전체의 집합이라 하자. 기본 아벨군의 (2)의 (ii)에 의해 준동형 $V \to \mathbb{Z}_p$는 $\mathbb{Z}_p$-선형사상과 같으므로, 그 전체는 [[dual-space|쌍대공간]] $V^\vee$이다. 쌍대공간의 (3)에 의해 $\dim_{\mathbb{Z}_p} V^\vee = d$이고, [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (3)에 의해 $|V^\vee| = p^d$이다. 따라서 $|\mathcal{A}| = p^d - 1$이다.

$f \in \mathcal{A}$이면 $f(V)$는 $\{[0]\}$이 아닌 $\mathbb{Z}_p$의 부분군이므로 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 $f(V) = \mathbb{Z}_p$이다. [[first-isomorphism-theorem|제1 동형 정리]]에 의해 $[V : \operatorname{Ker} f] = p$이므로 (1)의 첫 문장에 의해 $\operatorname{Ker} f$는 $V$의 극대 부분군이다.

이제 $U$가 $V$의 극대 부분군이면 $\operatorname{Ker} f = U$인 $f \in \mathcal{A}$가 정확히 $p - 1$개임을 보인다. $|V/U| = p$이므로 $V/U$는 순환군이고 [[classification-of-cyclic-groups|순환군의 분류]]의 (2)에 의해 동형사상 $V/U \to \mathbb{Z}_p$가 있다. 이것과 표준 준동형 $V \to V/U$의 합성을 $f_0$이라 하면 $\operatorname{Ker} f_0 = U$이다. $a \in V - U$를 하나 잡으면 $f_0(a) \ne [0]$이다. 핵이 $U$인 각 $f \in \mathcal{A}$에 $f(a) \in \mathbb{Z}_p - \{[0]\}$을 대응시키자. $\langle U \cup \{a\} \rangle$는 $U$를 품고 $U$와 다르므로 $V$이다. 따라서 $f(a) = f'(a)$이면 $f$와 $f'$은 $U \cup \{a\}$에서 값이 같고, [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (7)에 의해 $f = f'$이다. 또 $c \in \mathbb{Z}_p$, $c \ne [0]$이면, 체 $\mathbb{Z}_p$에서 $u = c \cdot f_0(a)^{-1}$로 둔 선형사상 $uf_0$은 핵이 $U$이고 $a$에서의 값이 $c$이다. 그러므로 이 대응은 원소가 $p - 1$개인 집합 $\mathbb{Z}_p - \{[0]\}$으로의 전단사이다.

각 $f \in \mathcal{A}$에 $\operatorname{Ker} f$를 대응시키는 함수에 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)을 쓰면, (1)에 의해 $V$의 극대 부분군은 $N$개이므로 $p^d - 1 = N(p - 1)$이다. 이 등식에서 $N = 1 + p(N - p^{d-1})$이므로 $N \equiv 1 \pmod p$이다. $d \ge 2$이면 $(p - 1)N = p^d - 1 \ge p^2 - 1 = (p - 1)(p + 1)$이므로 $N \ge p + 1$이다.

**(3)** (i)이면 [[quotient-group|몫군]]의 (4)에 의해 (iv)와 (v)이다. (iv)이면 기본 아벨군의 (5)에 의해 $|V|$는 $1$이거나 $p$이고 $d \ge 1$이므로 (ii)이다. (ii)이면 번사이드 기저 정리의 (4)에 의해 원소가 하나인 $G$의 생성 집합이 있으므로 (i)이다. (2)에 의해 $N = 1$인 것은 $p^d - 1 = p - 1$, 곧 $d = 1$인 것과 같으므로 (ii)와 (iii)은 동치이다. 끝으로 (v)이면, 번사이드 기저 정리의 (1)에 의해 $\langle \operatorname{Comm}(G) \rangle \subseteq \operatorname{Frat}(G)$이고 [[third-isomorphism-theorem|제3 동형 정리]]의 (2)에 의해 $V$는 $G/\langle \operatorname{Comm}(G) \rangle$의 몫군과 동형이다. 순환군의 몫군은 몫군의 (4)에 의해 순환군이므로 (iv)이다.

**(4)** $G$가 아벨군이 아니면 순환군이 아니므로 (3)에 의해 $d \ne 1$이고 $d \ge 2$이다. 또 $G/\langle \operatorname{Comm}(G) \rangle$는 순환군이 아니고, 원소의 개수는 $p$-군의 몫군이므로 $p$의 거듭제곱이다. 원소가 하나인 군과 $p$개인 군은 순환군이므로 그 개수는 $p^k$, $k \ge 2$이고 $p^2$으로 나누어떨어진다.
:::

## 예시와 반례

:::example[$D_4$와 $Q_8$]
두 군은 원소가 $8$개인 비아벨군이므로 (4)에 의해 $d \ge 2$입니다. $d = 3$이면 프라티니 부분군이 자명하여 군이 기본 아벨군이 되므로 $d = 2$이고, (2)에 의해 극대 부분군은 $3$개입니다. [[subgroups-of-dihedral-group|이면체군의 부분군]]의 (6)과 [[quaternion-group|사원수군]]의 (6)의 목록에도 원소가 $4$개인 부분군이 셋씩 있습니다.
:::

:::example[원소가 $27$개인 비아벨군]
$|G| = 27$이고 $G$가 아벨군이 아니면 같은 까닭으로 $d = 2$이고, 지표가 $3$인 부분군은 $3 + 1 = 4$개입니다. 이 셈은 $G$의 곱셈을 몰라도 됩니다.
:::

:::counterexample[$S_3$에서 (3)과 (4)가 깨지는 모습]
$S_3$은 $p$-군이 아닙니다. $\langle \operatorname{Comm}(S_3) \rangle = A_3$이므로 $S_3/\langle \operatorname{Comm}(S_3) \rangle$는 원소가 $2$개인 순환군이지만, $S_3$은 순환군이 아닙니다. 이 몫의 원소의 개수 $2$는 어떤 소수의 제곱으로도 나누어떨어지지 않습니다.
:::

## 확인 질문

:::check[$p$-군의 지표가 $p$인 부분군이 정확히 $p$개일 수 있는가?]
없습니다. (2)에 의해 그 개수는 $p$로 나눈 나머지가 $1$입니다. 실제로 하나이거나 $p + 1$개 이상입니다.
:::

:::check[원소가 $2^n$개인 군의 극대 부분군이 $7$개이면, 이 군을 생성하는 데 원소가 적어도 몇 개 필요한가?]
$3$개입니다. $(2 - 1) \cdot 7 = 2^d - 1$이므로 $d = 3$이고, [[burnside-basis-theorem|번사이드 기저 정리]]의 (4)의 (i)에 의해 원소가 $3$개보다 적은 생성 집합은 없고 $3$개인 것은 있습니다.
:::
