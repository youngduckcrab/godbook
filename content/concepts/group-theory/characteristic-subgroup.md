---
title: 특성부분군
title_en: Characteristic Subgroups
aliases: [특성 부분군, characteristic subgroup]
kind: definition
field: group-theory
msc: ["20D45", "20E07"]
level: undergrad
summary: 모든 자기동형이 자기 자신으로 보내는 부분군을 특성부분군이라 한다. 특성부분군은 정규부분군이고, 정규부분군의 특성부분군은 전체 군의 정규부분군이다. 중심, 교환자 부분군, 유도열의 항, 아벨군의 꼬임 부분군이 특성부분군이고, 원소의 개수가 같은 다른 부분군이 없는 부분군도 그렇다.
requires: [group, automorphism-group-of-a-group, homomorphism-kernel-and-image, subgroup, normal-subgroup, subgroup-examples, commutator-subgroup, derived-series, torsion-subsets-of-abelian-groups, cyclic-subgroup, sylow-subgroup, subgroup-generated-by-a-subset, family-of-sets, group-isomorphism, subgroups-of-finite-cyclic-group, third-sylow-theorem, second-isomorphism-theorem, quotient-group, subgroups-of-a-quotient-group, lagrange-theorem, common-divisor-divides-gcd, subset-of-finite-set, subgroup-criteria, alternating-group, external-direct-product, index-two-subgroup-is-normal]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록의 January 2019 절, Section I: Group Theory 의 Problem 1, source/main.ptx:27678–27710"
    checked: original
    note: "출처(main.ptx:27681–27683)는 특성부분군을 모든 자기동형 α 에서 α(H) = H 인 부분군으로 정의하고, 정규부분군 N 의 특성부분군 H 가 G 의 정규부분군이라는 것((3)의 (i))을 증명하는 시험 문제이다. 출처의 풀이는 끝에서(27705줄) 'a_g(h)=ghg⁻¹=h' 라 적는데, 특성부분군의 정의는 집합 H 가 옮겨지지 않는다는 것이고 H 의 원소 하나하나가 고정된다는 것이 아니다. 풀이가 a_g 가 N 위에서 전단사라는 근거로 든 'As |N|=|N|' 은 N 이 유한집합일 때의 논법이다. 이 항목은 켤레의 역함수로 보인다."
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 The Frattini subgroup 절, Lemma (lem:minimal_normal)의 증명, schur_zassenhaus.tex:44–52; The Fitting subgroup and Baer's theorem, fitting.tex:146–147, 184; schur_zassenhaus.tex:513"
    checked: original
    note: "여기 적은 두 노트는 특성부분군이라는 말을 정의 없이 쓴다. schur_zassenhaus.tex:46–47 은 정규부분군 M 의 교환자 부분군이 M 의 특성부분군이므로 G 의 정규부분군이라 하고, 49–51줄은 아벨군 M 의 {x ∈ M : x^p = 1} 에 같은 논법을 쓴다. fitting.tex:146–147 은 정규부분군 N 의 정규인 실로우 p-부분군에 같은 논법을 쓴다. 이 항목의 (3)의 (i)과 (4), (5)의 (iii)이 여기서 쓰는 사실이다. schur_zassenhaus.tex:513 은 정규부분군 N 의 중심이 N 의 특성부분군이라 하며, 확인 질문 '$H$가 $G$의 정규부분군이면 $H$의 중심 $Z(H)$는 $G$의 정규부분군인가?'와 겹친다."
  - ref: judson-abstract-algebra
    loc: "10.4절 Exercises, 연습문제 11 (p.131); 11.4절 Exercises, 연습문제 12 (p.139); 15.4절 Exercises, 연습문제 19 (p.187)"
    checked: original
    note: "출처 10.4절의 연습문제 11 과 11.4절의 연습문제 12 는 같은 문제로, 원소가 k 개인 부분군이 정확히 하나이면 그 부분군이 정규부분군이라는 것을 증명하게 한다. 이 항목의 (5)의 (i)은 같은 가정에서 특성부분군이라는 결론이다. 15.4절의 연습문제 19 는 정규인 실로우 p-부분군 P 가 모든 내부자기동형으로 옮겨지지 않는다는 문제이고, (5)의 (iii)은 모든 자기동형에 대한 말이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. $\operatorname{Aut}(G)$와 $c_g$는 [[automorphism-group-of-a-group|군의 자기동형군]]의 것이고, $\varphi(H) = \{\varphi(h) : h \in H\}$는 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 것이다.

$G$의 [[subgroup|부분군]] $H$가 $G$의 **특성부분군**(characteristic subgroup)인 것은 정확히 모든 $\varphi \in \operatorname{Aut}(G)$에서 $\varphi(H) = H$일 때이다.

다음이 성립한다.

1. (한쪽 포함) $G$의 부분군 $H$가 $G$의 특성부분군인 것은 정확히 모든 $\varphi \in \operatorname{Aut}(G)$에서 $\varphi(H) \subseteq H$일 때이다.
2. (정규부분군) $G$의 특성부분군은 $G$의 [[normal-subgroup|정규부분군]]이다.
3. (특성부분군의 특성부분군) $H$가 $G$의 부분군이고 $K$가 군 $H$의 특성부분군이라 하자.
   - (i) $H$가 $G$의 정규부분군이면 $K$는 $G$의 정규부분군이다.
   - (ii) $H$가 $G$의 특성부분군이면 $K$는 $G$의 특성부분군이다.
4. (예) 다음은 $G$의 특성부분군이다.
   - (i) $\{e\}$와 $G$.
   - (ii) 중심 $Z(G)$([[subgroup-examples|부분군의 예]]의 (5)).
   - (iii) [[commutator-subgroup|교환자 부분군]] $\langle \operatorname{Comm}(G) \rangle$와, $0$ 이상인 모든 정수 $k$에 대한 [[derived-series|유도열]]의 항 $G^{(k)}$.
   - (iv) $G$가 아벨군일 때, 모든 자연수 $m$에 대한 $T_m(G) = \{x \in G : x^m = e\}$와 $P_m(G) = \{x^m : x \in G\}$([[torsion-subsets-of-abelian-groups|꼬임 부분군과 거듭제곱 부분군]]).
5. (개수로 정해지는 부분군)
   - (i) $d$가 자연수이고 $H$가 원소를 $d$개 갖는 $G$의 부분군이며, 원소를 $d$개 갖는 $G$의 부분군이 $H$뿐이면 $H$는 $G$의 특성부분군이다.
   - (ii) $G$가 유한군인 [[cyclic-subgroup|순환군]]이면 $G$의 모든 부분군은 $G$의 특성부분군이다.
   - (iii) $G$가 유한군이고 $p$가 소수이며 $P$가 $G$의 [[sylow-subgroup|실로우 p-부분군]]이면, $P$가 $G$의 특성부분군인 것은 정확히 $P$가 $G$의 정규부분군일 때이다.
   - (iv) $G$가 유한군이고 $N$이 $G$의 정규부분군이며 $\gcd(|N|, [G : N]) = 1$이면, 원소가 $|N|$개인 $G$의 부분군은 $N$뿐이고 $N$은 $G$의 특성부분군이다.
6. (생성한 부분군) $S \subseteq G$이고 모든 $\varphi \in \operatorname{Aut}(G)$에서 $\varphi(S) \subseteq S$이면, [[subgroup-generated-by-a-subset|생성한 부분군]] $\langle S \rangle$는 $G$의 특성부분군이다.
7. (교집합) $\mathcal{A}$가 $G$의 [[family-of-sets|집합족]]이고 $\mathcal{A}$의 모든 원소가 $G$의 특성부분군이면 $\bigcap \mathcal{A}$는 $G$의 특성부분군이다. $\mathcal{A} = \emptyset$이면 $\bigcap \mathcal{A} = G$이다.
:::

:::english
Let $G$ be a group with identity $e$. $\operatorname{Aut}(G)$ and $c_g$ are those of the entry on the automorphism group of a group, and $\varphi(H) = \{\varphi(h) : h \in H\}$ is that of the entry on the kernel and image of a homomorphism.

A subgroup $H$ of $G$ is a **characteristic subgroup** of $G$ exactly when $\varphi(H) = H$ for every $\varphi \in \operatorname{Aut}(G)$.

The following hold.

1. (One inclusion) A subgroup $H$ of $G$ is a characteristic subgroup of $G$ exactly when $\varphi(H) \subseteq H$ for every $\varphi \in \operatorname{Aut}(G)$.
2. (Normality) A characteristic subgroup of $G$ is a normal subgroup of $G$.
3. (Characteristic subgroups of characteristic subgroups) Let $H$ be a subgroup of $G$ and let $K$ be a characteristic subgroup of the group $H$.
   - (i) If $H$ is a normal subgroup of $G$, then $K$ is a normal subgroup of $G$.
   - (ii) If $H$ is a characteristic subgroup of $G$, then $K$ is a characteristic subgroup of $G$.
4. (Examples) The following are characteristic subgroups of $G$.
   - (i) $\{e\}$ and $G$.
   - (ii) The center $Z(G)$ (item (5) of the examples of subgroups).
   - (iii) The commutator subgroup $\langle \operatorname{Comm}(G) \rangle$, and the term $G^{(k)}$ of the derived series for every integer $k \ge 0$.
   - (iv) If $G$ is abelian, $T_m(G) = \{x \in G : x^m = e\}$ and $P_m(G) = \{x^m : x \in G\}$ for every positive integer $m$ (the entry on torsion subgroups and subgroups of powers).
5. (Subgroups determined by their number of elements)
   - (i) If $d$ is a positive integer, $H$ is a subgroup of $G$ with $d$ elements, and $H$ is the only subgroup of $G$ with $d$ elements, then $H$ is a characteristic subgroup of $G$.
   - (ii) If $G$ is a finite cyclic group, then every subgroup of $G$ is a characteristic subgroup of $G$.
   - (iii) If $G$ is a finite group, $p$ is a prime and $P$ is a Sylow $p$-subgroup of $G$, then $P$ is a characteristic subgroup of $G$ exactly when $P$ is a normal subgroup of $G$.
   - (iv) If $G$ is a finite group and $N$ is a normal subgroup of $G$ with $\gcd(|N|, [G : N]) = 1$, then $N$ is the only subgroup of $G$ with $|N|$ elements, and $N$ is a characteristic subgroup of $G$.
6. (Generated subgroups) If $S \subseteq G$ and $\varphi(S) \subseteq S$ for every $\varphi \in \operatorname{Aut}(G)$, then the generated subgroup $\langle S \rangle$ is a characteristic subgroup of $G$.
7. (Intersections) If $\mathcal{A}$ is a family of subsets of $G$ and every element of $\mathcal{A}$ is a characteristic subgroup of $G$, then $\bigcap \mathcal{A}$ is a characteristic subgroup of $G$. If $\mathcal{A} = \emptyset$, then $\bigcap \mathcal{A} = G$.
:::

## 직관

정규부분군은 켤레로 옮기는 함수 $c_g$, 곧 내부자기동형으로 움직이지 않는 부분군입니다. 특성부분군은 그보다 많은 함수, 곧 모든 자기동형으로 움직이지 않을 것을 요구합니다. 여기서 "움직이지 않는다"는 부분군이 집합으로서 자기 자신으로 간다는 뜻이고, 원소 하나하나가 고정된다는 뜻이 아닙니다.

이 더 강한 조건이 필요한 까닭은 (3)의 (i)에 있습니다. 정규부분군의 정규부분군은 전체 군의 정규부분군이 아닐 수 있습니다. $H$가 정규부분군이면 $c_g$를 $H$로 제한한 것은 $H$의 자기동형이지만, $g$가 $H$ 밖에 있으면 $H$의 내부자기동형이라는 보장이 없기 때문입니다. $K$가 $H$의 모든 자기동형에 견디면 이 틈이 메워집니다.

어떤 부분군이 특성부분군인지는 "그 부분군을 군의 구조만으로 가리킬 수 있는가"로 짐작할 수 있습니다. 중심이나 교환자 부분군, "원소가 $d$개인 하나뿐인 부분군"은 특정한 원소의 이름을 쓰지 않고 정해지므로 이름을 바꾸는 자기동형으로 움직이지 않습니다((4), (5)).

## 증명

:::idea
(1)은 $\varphi^{-1}$도 자기동형이라는 것에서 나오고, 나머지는 (1)로 한쪽 포함만 확인한다. (3)은 자기동형이나 켤레를 $H$로 제한하면 $H$의 자기동형이 된다는 것이다.
:::

:::hint
(3)의 (i): $g \in G$일 때 $c_g(H) = H$이므로 $c_g$를 $H$로 제한한 것은 $H$에서 $H$로의 동형사상이다.
:::

:::hint
(5)의 (iv): $L$이 원소가 $|N|$개인 부분군이면 $LN/N$의 원소의 개수는 $|L|$도 나누고 $[G : N]$도 나눈다.
:::

:::proof
**(1)** 특성부분군이면 $\varphi(H) = H \subseteq H$이다. 거꾸로 모든 자기동형에서 $\varphi(H) \subseteq H$라 하고 $\varphi \in \operatorname{Aut}(G)$라 하자. [[automorphism-group-of-a-group|군의 자기동형군]]의 (1)에 의해 역함수 $\varphi^{-1}$도 $\operatorname{Aut}(G)$의 원소이므로, $h \in H$이면 $\varphi^{-1}(h) \in H$이고 $h = \varphi(\varphi^{-1}(h)) \in \varphi(H)$이다. 따라서 $H \subseteq \varphi(H)$이고 $\varphi(H) = H$이다.

**(2)** $g \in G$이면 군의 자기동형군의 (2)에 의해 $c_g \in \operatorname{Aut}(G)$이므로 $gHg^{-1} = c_g(H) = H$이다. [[normal-subgroup|정규부분군]]의 (1)에 의해 $H$는 $G$의 정규부분군이다.

**(3)** [[subgroup|부분군]]의 (6)에 의해 $K$는 $G$의 부분군이다. $\varphi \in \operatorname{Aut}(G)$이고 $\varphi(H) = H$이면, [[group-isomorphism|군의 동형]]의 (3)의 (iv)에 의해 $\varphi$를 $H$로 제한하여 $\varphi|_H : H \to H$로 선언한 것은 $\operatorname{Aut}(H)$의 원소이다. $K$는 군 $H$의 특성부분군이므로 $\varphi(K) = \varphi|_H(K) = K$이다.

(i) $H$가 정규부분군이면 모든 $g \in G$에서 $c_g(H) = gHg^{-1} = H$이므로 위에서 $\varphi = c_g$로 두어 $gKg^{-1} = K$를 얻는다. 따라서 $K$는 $G$의 정규부분군이다. (ii) $H$가 특성부분군이면 모든 $\varphi \in \operatorname{Aut}(G)$에서 $\varphi(H) = H$이므로 $\varphi(K) = K$이다.

**(4)** $\varphi \in \operatorname{Aut}(G)$라 하자.

(i) $\varphi(\{e\}) = \{\varphi(e)\} = \{e\}$이고, $\varphi$는 전사이므로 $\varphi(G) = G$이다.

(ii) $z \in Z(G)$이고 $y \in G$라 하자. $x = \varphi^{-1}(y)$로 두면 $\varphi(z)y = \varphi(zx) = \varphi(xz) = y\varphi(z)$이므로 $\varphi(z) \in Z(G)$이다. (1)에 의해 $Z(G)$는 특성부분군이다.

(iii) [[commutator-subgroup|교환자 부분군]]의 (5)와 $\varphi(G) = G$에 의해 $\varphi(\langle \operatorname{Comm}(G) \rangle) = \langle \operatorname{Comm}(G) \rangle$이다. $G^{(k)}$는 $k$에 대한 귀납으로 보인다. $G^{(0)} = G$는 (i)이다. $G^{(k)}$가 $G$의 특성부분군이라 하자. [[derived-series|유도열]]의 (2)에 의해 $G^{(k+1)}$은 군 $G^{(k)}$의 교환자 부분군이므로, 방금 보인 것을 군 $G^{(k)}$에 쓰면 $G^{(k+1)}$은 $G^{(k)}$의 특성부분군이다. (3)의 (ii)에 의해 $G^{(k+1)}$은 $G$의 특성부분군이다.

(iv) [[torsion-subsets-of-abelian-groups|꼬임 부분군과 거듭제곱 부분군]]의 (4)를 $G' = G$와 동형사상 $\varphi$에 쓰면 $\varphi(T_m(G)) = T_m(G)$이고 $\varphi(P_m(G)) = P_m(G)$이다.

**(5)** (i) $\varphi \in \operatorname{Aut}(G)$이면 군의 동형의 (3)의 (iv)에 의해 $\varphi(H)$는 원소가 $d$개인 $G$의 부분군이므로 $\varphi(H) = H$이다.

(ii) $H$가 유한 순환군 $G$의 부분군이면 [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (1), (2)에 의해 원소가 $|H|$개인 $G$의 부분군은 $H$뿐이다. (i)에 의해 $H$는 특성부분군이다.

(iii) 특성부분군이면 (2)에 의해 정규부분군이다. 거꾸로 $P$가 정규부분군이면 [[third-sylow-theorem|실로우 제3 정리]]의 (3)에 의해 $\operatorname{Syl}_p(G) = \{P\}$이고, 이것은 원소가 $|P|$개인 $G$의 부분군이 $P$뿐이라는 뜻이다. (i)에 의해 $P$는 특성부분군이다.

(iv) $L$이 $G$의 부분군이고 $|L| = |N|$이라 하자. [[second-isomorphism-theorem|제2 동형 정리]]의 (1), (2)에 의해 $LN$은 $N$을 포함하는 $G$의 부분군이고 $LN/N \cong L/(L \cap N)$이다. $m = |LN/N|$이라 하면 [[quotient-group|몫군]]의 (5)에 의해 $m$은 $|L| = |N|$을 나눈다. 또 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (1)에 의해 $LN/N$은 $G/N$의 부분군이므로 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $m$은 $|G/N| = [G : N]$을 나눈다. [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]에 의해 $m \mid 1$이고 $m = 1$이다. 따라서 모든 $l \in L$에서 $lN = N$, 곧 $l \in N$이고($L \subseteq LN$이다) $L \subseteq N$이다. $|L| = |N|$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $L = N$이다. (i)에 의해 $N$은 특성부분군이다.

**(6)** [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (6), (4)에 의해 $\varphi(\langle S \rangle) = \langle \varphi(S) \rangle \subseteq \langle S \rangle$이다. (1)에 의해 $\langle S \rangle$는 특성부분군이다.

**(7)** $D = \bigcap \mathcal{A}$라 하자. $\mathcal{A} = \emptyset$이면 [[family-of-sets|집합족]]의 약속에 의해 $D = G$이다. 일반적으로 모든 $A \in \mathcal{A}$가 부분군이므로 $e \in D$이고, $a, b \in D$이면 모든 $A \in \mathcal{A}$에서 $ab \in A$이고 $a^{-1} \in A$이므로 $ab \in D$이고 $a^{-1} \in D$이다. [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $D$는 $G$의 부분군이다. $\varphi \in \operatorname{Aut}(G)$이고 $x \in D$이면 모든 $A \in \mathcal{A}$에서 $\varphi(x) \in \varphi(A) = A$이므로 $\varphi(x) \in D$이다. (1)에 의해 $D$는 특성부분군이다.
:::

## 예시와 반례

:::example[$S_3$의 부분군 $A_3$]
$A_3$은 원소가 $3$개인 $S_3$의 부분군이고 $S_3$의 정규부분군입니다([[alternating-group|교대군]]의 (1), (4)). $|S_3| = 6$이므로 $[S_3 : A_3] = 2$이고 $\gcd(3, 2) = 1$입니다. (5)의 (iv)에 의해 $A_3$은 원소가 $3$개인 하나뿐인 부분군이고 $S_3$의 특성부분군입니다.

$A_3$이 특성부분군이라고 해서 $A_3$의 원소가 고정되는 것은 아닙니다. $g = (1\ 2)$이면 $c_g((1\ 2\ 3)) = (2\ 1\ 3) = (1\ 3\ 2)$입니다.
:::

:::counterexample[$\mathbb{Z}_2 \times \mathbb{Z}_2$의 원소가 둘인 부분군]
$G = \mathbb{Z}_2 \times \mathbb{Z}_2$([[external-direct-product|두 군의 직곱]])는 아벨군이므로 $H = \{([0], [0]), ([1], [0])\}$은 $G$의 정규부분군입니다. 두 성분을 바꾸는 함수 $\varphi(x, y) = (y, x)$는 전단사이고 성분마다 더한 값을 지키므로 $G$의 자기동형입니다. 그런데 $\varphi(H) = \{([0], [0]), ([0], [1])\} \ne H$이므로 $H$는 특성부분군이 아닙니다. 아벨군 안에서도 정규부분군과 특성부분군은 다른 조건입니다.
:::

:::counterexample[$A_4$ 안에서 본 정규부분군의 정규부분군]
[[alternating-group|교대군]]의 (6)의 $V = \{i, (1\ 2)(3\ 4), (1\ 3)(2\ 4), (1\ 4)(2\ 3)\}$은 $A_4$의 부분군입니다. 그 항목의 (5)에 의해 $V$의 $i$ 아닌 세 원소는 $A_4$에서 위수가 $2$인 원소 전체이고, 자기동형은 원소의 위수를 지키므로([[group-isomorphism|군의 동형]]의 (3)의 (v)) (1)에 의해 $V$는 $A_4$의 특성부분군이고 정규부분군입니다.

$K = \{i, (1\ 2)(3\ 4)\}$는 $V$에서 지표가 $2$인 부분군이므로 $V$의 정규부분군입니다([[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]). 그러나 $g = (1\ 2\ 3)$이면
$$g\,(1\ 2)(3\ 4)\,g^{-1} = (2\ 3)(1\ 4) \notin K$$
이므로 $K$는 $A_4$의 정규부분군이 아닙니다. (3)의 (i)과 맞추어 보면 $K$는 $V$의 특성부분군이 아니라는 것도 알 수 있습니다.
:::

## 확인 질문

:::check[$H$가 $G$의 정규부분군이면 $H$의 중심 $Z(H)$는 $G$의 정규부분군인가?]
그렇습니다. (4)의 (ii)를 군 $H$에 쓰면 $Z(H)$는 $H$의 특성부분군이고, (3)의 (i)에 의해 $G$의 정규부분군입니다.
:::

:::check[$K \subseteq H \subseteq G$이고 $H$와 $K$가 $G$의 특성부분군이면 $K$는 $H$의 특성부분군인가?]
아닐 수 있습니다. $G = \mathbb{Z}_2 \times \mathbb{Z}_4$, $K = P_2(G)$, $H = T_2(G)$라 합시다. (4)의 (iv)에 의해 둘 다 $G$의 특성부분군입니다. 덧셈 표기로 계산하면 $K = \{([0], [0]), ([0], [2])\}$이고 $H = \{(x, y) : y = [0] \text{이거나 } y = [2]\}$로 원소가 $4$개이며 $K \subseteq H$입니다.

$H$의 네 원소 $o = ([0], [0])$, $a = ([1], [0])$, $b = ([0], [2])$, $a + b$에서 $a$와 $b$를 맞바꾸고 $o$와 $a + b$를 그대로 두는 함수는 $H$의 자기동형입니다. $H$의 모든 원소는 두 번 더하면 $o$가 되고, 서로 다른 $o$ 아닌 두 원소의 합은 나머지 하나이기 때문입니다. 이 함수는 $K = \{o, b\}$를 $\{o, a\}$로 보내므로 $K$는 $H$의 특성부분군이 아닙니다. $H$의 자기동형이 모두 $G$의 자기동형을 제한한 것은 아니라서 생기는 일입니다.
:::
