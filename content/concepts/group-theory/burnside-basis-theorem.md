---
title: 번사이드 기저 정리
title_en: The Burnside Basis Theorem
aliases: [번사이드의 기저 정리, p-군의 생성 집합, Burnside basis theorem, Burnside's basis theorem, minimal generating set of a p-group]
kind: theorem
field: group-theory
msc: ["20D15", "20D25", "20F05"]
level: undergrad
summary: p-군의 프라티니 부분군은 교환자와 p제곱이 생성하는 부분군이고, 그것으로 나눈 몫군은 원소가 p개인 체 위의 벡터공간이 된다. p-군의 원소들이 군을 생성하는 것은 정확히 이 벡터공간에서 그 상이 공간 전체를 생성할 때이다. 따라서 더 줄일 수 없는 생성 집합은 모두 원소의 개수가 같다.
requires: [prime-number, finite-set, subset-of-finite-set, group, power-in-a-group, subgroup, normal-subgroup, quotient-group, canonical-homomorphism, homomorphism-kernel-and-image, lagrange-theorem, order-divides-group-order, cyclic-subgroup, subgroup-generated-by-a-subset, product-of-subsets-of-a-group, commutator-subgroup, p-group, subgroups-of-a-quotient-group, elementary-abelian-group, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, finite-preimages-lemma, number-groups, quaternion-group, maximal-subgroup, normalizers-in-nilpotent-groups, subgroups-and-quotients-of-nilpotent-groups, frattini-subgroup]
proof: full
sources:
  - ref: mathcomp-solvable
    loc: "trivg_Phi, Phi_quotient_abelem, Phi_joing, PhiS, Phi_min, maximal.v:245–274, 283–284, 286–307, 319–323, 337–343"
    checked: original
    note: "Phi_joing(286)은 (1)의 등식이고, trivg_Phi(245)는 p-군의 프라티니 부분군이 자명한 것이 기본 아벨군인 것과 같다는 말로 (2)의 (ii)에서 N = {e} 인 경우이다. Phi_quotient_abelem(283)은 (2)의 (i), Phi_min(338)은 (2)의 (ii)의 한 방향, PhiS(319)는 (6)이다. (1)의 증명은 출처와 같이 기본 아벨군의 프라티니 부분군이 자명하다는 것으로 돌리지만, 그 사실은 여부분군 대신 벡터공간의 기저로 보인다."
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 The Frattini subgroup 절, 원본에 주석으로 남은 예, schur_zassenhaus.tex:201–213"
    checked: original
    note: "인쇄되지 않는 이 예는 기본 아벨 p-군의 프라티니 부분군이 자명하다는 것을, 직곱의 생성원 하나를 빼면 생성하지 못한다는 것과 비생성원의 판정으로 보인다. 이 항목의 (1)의 증명이 쓰는 보조 사실과 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$p$가 [[prime-number|소수]]이고 $G$가 [[p-group|p-군]]이며 $e$가 그 항등원이라 하자. $\operatorname{Frat}(G)$는 [[frattini-subgroup|프라티니 부분군]], $\operatorname{Comm}(G)$는 [[commutator-subgroup|교환자 부분군]], $\langle S \rangle$와 생성 집합은 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 것이다. 기본 아벨 $p$-군과 그것을 $\mathbb{Z}_p$ 위의 벡터공간으로 보는 방법은 [[elementary-abelian-group|기본 아벨군]]의 것이다. $\pi : G \to G/\operatorname{Frat}(G)$는 [[canonical-homomorphism|표준 준동형]]이다.

1. (프라티니 부분군의 생성) $\operatorname{Frat}(G) = \langle \operatorname{Comm}(G) \cup \{x^p : x \in G\} \rangle$이다.
2. (기본 아벨군인 몫)
   - (i) $G/\operatorname{Frat}(G)$는 기본 아벨 $p$-군이다.
   - (ii) $N$이 $G$의 [[normal-subgroup|정규부분군]]일 때, $G/N$이 기본 아벨 $p$-군인 것은 정확히 $\operatorname{Frat}(G) \subseteq N$일 때이다.

(2)에 의해 $V = G/\operatorname{Frat}(G)$는 $\mathbb{Z}_p$ 위의 유한차원 벡터공간이다. $d = \dim_{\mathbb{Z}_p} V$로 둔다. $|V| = p^d$이다.

3. (생성 집합의 판정) $S \subseteq G$라 하자. $\langle S \rangle = G$인 것은 정확히 $\langle \pi(S) \rangle = V$일 때이다. 또 $x_1, \dots, x_k$($k \ge 0$)가 $G$의 원소의 열이면, $\{x_1, \dots, x_k\}$가 $G$를 생성하는 것은 정확히 벡터의 열 $\pi(x_1), \dots, \pi(x_k)$가 $V$를 생성할 때이다.
4. (번사이드 기저 정리) $G$의 생성 집합 $S$가 **극소**라는 것은 $S' \subseteq S$이고 $S' \ne S$인 모든 $S'$에서 $\langle S' \rangle \ne G$라는 뜻이라 하자.
   - (i) $G$의 생성 집합 $S$가 극소인 것은 정확히 $|S| = d$일 때이다. 원소가 $d$개보다 적은 $G$의 생성 집합은 없다.
   - (ii) $G$의 모든 생성 집합은 극소인 생성 집합을 품는다.
   - (iii) $x \in G$가 어떤 극소인 생성 집합에 속하는 것은 정확히 $x \notin \operatorname{Frat}(G)$일 때이다.
5. (전사 준동형) $H$가 군이고 $\varphi : G \to H$가 전사인 준동형이면, $H$는 $p$-군이고 $\dim_{\mathbb{Z}_p} H/\operatorname{Frat}(H) \le d$이다.
6. (부분군) $H$가 $G$의 [[subgroup|부분군]]이면 $\operatorname{Frat}(H) \subseteq \operatorname{Frat}(G)$이다.
7. ($p = 2$) $p = 2$이면 $\operatorname{Frat}(G) = \langle \{x^2 : x \in G\} \rangle$이다.
:::

:::english
Let $p$ be a prime and let $G$ be a $p$-group with identity $e$. The Frattini subgroup $\operatorname{Frat}(G)$, the set of commutators $\operatorname{Comm}(G)$, the subgroup $\langle S \rangle$ and generating sets are those of the corresponding entries. Elementary abelian $p$-groups, and the way they are regarded as vector spaces over $\mathbb{Z}_p$, are those of the entry on elementary abelian groups. Let $\pi : G \to G/\operatorname{Frat}(G)$ be the canonical homomorphism.

1. (Generation of the Frattini subgroup) $\operatorname{Frat}(G) = \langle \operatorname{Comm}(G) \cup \{x^p : x \in G\} \rangle$.
2. (Elementary abelian quotients)
   - (i) $G/\operatorname{Frat}(G)$ is an elementary abelian $p$-group.
   - (ii) For a normal subgroup $N$ of $G$, the group $G/N$ is an elementary abelian $p$-group if and only if $\operatorname{Frat}(G) \subseteq N$.

By (2), $V = G/\operatorname{Frat}(G)$ is a finite-dimensional vector space over $\mathbb{Z}_p$. Put $d = \dim_{\mathbb{Z}_p} V$. Then $|V| = p^d$.

3. (Criterion for generating sets) Let $S \subseteq G$. Then $\langle S \rangle = G$ if and only if $\langle \pi(S) \rangle = V$. Also, if $x_1, \dots, x_k$ ($k \ge 0$) is a sequence of elements of $G$, then $\{x_1, \dots, x_k\}$ generates $G$ if and only if the sequence of vectors $\pi(x_1), \dots, \pi(x_k)$ spans $V$.
4. (Burnside basis theorem) Call a generating set $S$ of $G$ **minimal** when $\langle S' \rangle \ne G$ for every $S' \subseteq S$ with $S' \ne S$.
   - (i) A generating set $S$ of $G$ is minimal if and only if $|S| = d$. No generating set of $G$ has fewer than $d$ elements.
   - (ii) Every generating set of $G$ contains a minimal generating set.
   - (iii) An element $x \in G$ belongs to some minimal generating set if and only if $x \notin \operatorname{Frat}(G)$.
5. (Surjective homomorphisms) If $H$ is a group and $\varphi : G \to H$ is a surjective homomorphism, then $H$ is a $p$-group and $\dim_{\mathbb{Z}_p} H/\operatorname{Frat}(H) \le d$.
6. (Subgroups) If $H$ is a subgroup of $G$, then $\operatorname{Frat}(H) \subseteq \operatorname{Frat}(G)$.
7. ($p = 2$) If $p = 2$, then $\operatorname{Frat}(G) = \langle \{x^2 : x \in G\} \rangle$.
:::

## 직관

벡터공간에서는 생성하는 집합에서 필요 없는 것을 버려 나가면 언제나 같은 개수에서 멈춥니다. 그 개수가 차원입니다. 일반적인 군에서는 그렇지 않습니다. 원소가 $6$개인 순환군 $\mathbb{Z}_6$은 원소 하나로 생성되지만, 둘 가운데 어느 것도 뺄 수 없는 생성 집합 $\{[2], [3]\}$도 있습니다.

번사이드 기저 정리는 $p$-군에서는 벡터공간과 같은 일이 일어난다고 말합니다. 프라티니 부분군의 원소는 생성에 도움이 되지 않으므로, 생성 집합인지는 $\operatorname{Frat}(G)$로 나눈 몫에서 확인하면 됩니다. 그런데 $p$-군에서는 그 몫이 정말로 벡터공간입니다.

몫이 벡터공간인 까닭은 (1)에 있습니다. $p$-군의 극대 부분군은 모두 정규이고 지표가 $p$입니다. 그러니 교환자도 $p$제곱도 모든 극대 부분군에 들어가고, 이들을 모두 없앤 몫에서는 곱이 교환되고 $p$제곱이 항등원입니다.

## 증명

:::idea
교환자와 $p$제곱이 생성하는 부분군을 $W$라 하자. 극대 부분군이 $W$를 품는다는 것에서 $W \subseteq \operatorname{Frat}(G)$를 얻고, $G/W$가 벡터공간이고 벡터공간의 프라티니 부분군이 영벡터뿐이라는 것에서 반대쪽을 얻는다. 나머지는 벡터공간의 기저에 관한 사실을 $\pi$로 되돌린 것이다.
:::

:::hint
기본 아벨 $p$-군에서 $v \ne e$이면 $v$를 첫 항으로 하는 기저를 잡고, 나머지 기저가 생성하는 부분공간의 지표를 구하십시오.
:::

:::hint
(4)에서는 생성하는 열의 부분열 가운데 기저가 있다는 사실을 쓰십시오.
:::

:::proof
**보조 사실.** $E$가 기본 아벨 $p$-군이면 $\operatorname{Frat}(E)$는 원소가 하나이다. $v \in E$가 항등원이 아니라 하자. [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)에 의해 $v$ 하나로 된 열은 일차독립이고, [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)에 의해 $v = b_1, b_2, \dots, b_n$이 $E$의 기저인 벡터들이 있다. $U = \operatorname{span}_{\mathbb{Z}_p}(b_2, \dots, b_n)$은 [[elementary-abelian-group|기본 아벨군]]의 (2)의 (i)에 의해 $E$의 부분군이고, 그 (3)에 의해 $|E| = p^n$, $|U| = p^{n-1}$이다. 따라서 $[E : U] = p$이고 [[maximal-subgroup|극대 부분군]]의 (2)에 의해 $U$는 $E$의 극대 부분군이다. 기저의 일차독립에서 $v \notin U$이므로 $v \notin \operatorname{Frat}(E)$이다.

**(1)** $W = \langle \operatorname{Comm}(G) \cup \{x^p : x \in G\} \rangle$로 두자. $M$이 $G$의 극대 부분군이면 $G$는 [[subgroups-and-quotients-of-nilpotent-groups|멱영군의 부분군, 몫군, 직곱]]의 (5)에 의해 멱영군이므로, [[normalizers-in-nilpotent-groups|멱영군의 정규화 부분군과 극대 부분군]]의 (2)와 (5)에 의해 $M$은 $\operatorname{Comm}(G)$를 품는 정규부분군이고 $|G/M| = p$이다. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 모든 $x \in G$에서 $(xM)^p = M$, 곧 $x^p \in M$이다. 따라서 $W \subseteq M$이고 $W \subseteq \operatorname{Frat}(G)$이다.

교환자의 켤레는 교환자이고([[commutator-subgroup|교환자 부분군]]의 (2)) $gx^pg^{-1} = (gxg^{-1})^p$이므로, 부분집합으로 생성한 부분군의 (9)에 의해 $W$는 $G$의 정규부분군이다. $G/W$는 교환자 부분군의 (3)에 의해 아벨군이고, 유한군이며, 모든 $x$에서 $(xW)^p = x^pW = W$이므로 기본 아벨 $p$-군이다. 보조 사실과 [[frattini-subgroup|프라티니 부분군]]의 (4)의 (i)에 의해, $\operatorname{Frat}(G)$의 원소 $x$는 $xW \in \operatorname{Frat}(G/W) = \{W\}$를 만족하므로 $x \in W$이다.

**(2)** $G/N$은 유한군이다. $G/N$이 기본 아벨 $p$-군인 것은 정확히 $\operatorname{Comm}(G) \subseteq N$이고 모든 $x \in G$에서 $x^p \in N$일 때이고, $N$이 부분군이므로 이것은 $W \subseteq N$과 같다. (1)에 의해 (ii)를 얻고, $N = \operatorname{Frat}(G)$로 두면 (i)이다. $|V| = p^d$는 기본 아벨군의 (3)이다.

**(3)** 부분집합으로 생성한 부분군의 (6)에 의해 $\pi(\langle S \rangle) = \langle \pi(S) \rangle$이다. $\langle S \rangle = G$이면 $\langle \pi(S) \rangle = V$이다. 거꾸로 $\pi(\langle S \rangle) = V$이면 모든 $g \in G$에 $\pi(g) = \pi(s)$인 $s \in \langle S \rangle$가 있어 $g \in s\operatorname{Frat}(G)$이다. 곧 $\langle S \rangle \operatorname{Frat}(G) = G$이고, 프라티니 부분군의 (2)에 의해 $\langle S \rangle = G$이다.

$S = \{x_1, \dots, x_k\}$이면 $\langle \pi(S) \rangle$는 $\pi(x_1), \dots, \pi(x_k)$를 품는 $V$의 가장 작은 부분군이고, 기본 아벨군의 (2)의 (i)에 의해 $V$의 부분군은 부분공간과 같다. 체 위의 생성과 일차독립의 (2)에 의해 $\operatorname{span}_{\mathbb{Z}_p}(\pi(x_1), \dots, \pi(x_k))$는 이 벡터들을 품는 가장 작은 부분공간이므로 둘은 같다.

**(4)** $S$가 $G$의 생성 집합이라 하자. $G$는 유한군이므로 $S$는 유한집합이다. $S$의 원소를 되풀이 없이 $x_1, \dots, x_k$로 적으면 (3)에 의해 $\pi(x_1), \dots, \pi(x_k)$는 $V$를 생성하고, [[dimension-over-a-field|체 위의 차원]]의 (5)의 (ii)에 의해 $d \le k$이다. 기저로 늘리기와 줄이기의 (1)에 의해 이 열에는 $V$의 기저인 길이 $d$인 부분열이 있다. 그 자리에 놓인 $x_j$들의 집합을 $S'$이라 하면 $|S'| = d$이고 (3)에 의해 $S'$은 $G$를 생성한다.

$S$가 극소이면 $S' = S$이므로 $|S| = d$이다. 거꾸로 $|S| = d$이면, $S'' \subseteq S$이고 $S'' \ne S$인 $S''$은 원소가 $d$개보다 적으므로 $G$를 생성하지 못한다. 따라서 (i)이다. 앞 문단의 $S'$은 (i)에 의해 극소이므로 (ii)이다.

(iii) $x \in \operatorname{Frat}(G)$이고 $x$가 생성 집합 $S$에 속하면, 프라티니 부분군의 (3)을 $S - \{x\}$에 써서 $\langle S - \{x\} \rangle = G$를 얻으므로 $S$는 극소가 아니다. $x \notin \operatorname{Frat}(G)$이면 $\pi(x)$는 영벡터가 아니므로 $\pi(x) = v_1, v_2, \dots, v_d$가 $V$의 기저인 벡터들이 있다. [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (3)의 (i)에 의해 $2 \le j \le d$에서 $\pi(x_j) = v_j$인 $x_j \in G$들이 있다. $x_1 = x$로 두면 $x_1, \dots, x_d$는 상이 서로 다르므로 서로 다르고, (3)에 의해 $\{x_1, \dots, x_d\}$는 $G$를 생성하며, (i)에 의해 극소이다.

**(5)** p-군의 (7)에 의해 $H = \varphi(G)$는 $p$-군이다. (4)에 의해 $|S| = d$인 $G$의 생성 집합 $S$가 있고, $\varphi(S)$는 원소가 $d$개 이하이며 $H$를 생성한다. (4)의 (i)을 $H$에 쓰면 $\dim_{\mathbb{Z}_p} H/\operatorname{Frat}(H) \le d$이다.

**(6)** p-군의 (4)에 의해 $H$는 $p$-군이고, $\operatorname{Comm}(H) \cup \{x^p : x \in H\} \subseteq \operatorname{Comm}(G) \cup \{x^p : x \in G\}$이다. (1)을 $H$와 $G$에 쓰면 된다.

**(7)** $Q = \langle \{x^2 : x \in G\} \rangle$는 (1)의 증명과 같은 까닭으로 $G$의 정규부분군이고 (1)에 의해 $Q \subseteq \operatorname{Frat}(G)$이다. $G/Q$의 모든 원소 $u$는 $u^2$이 항등원이므로 $u = u^{-1}$이고, 두 원소 $u$, $w$에서 $uw = (uw)^{-1} = w^{-1}u^{-1} = wu$이다. 따라서 $G/Q$는 기본 아벨 $2$-군이고 (2)의 (ii)에 의해 $\operatorname{Frat}(G) \subseteq Q$이다.
:::

## 예시와 반례

:::example[$Q_8$의 생성 집합]
[[quaternion-group|사원수군]]의 (4)에 의해 $Q_8$의 원소의 제곱은 $e$이거나 $a^2$이므로 (7)에 의해 $\operatorname{Frat}(Q_8) = \{e, a^2\}$이고 $d = 2$입니다. 따라서 $\{e, a^2\}$ 밖의 두 원소 $x$, $y$가 $Q_8$을 생성하는 것은 정확히 $\pi(x)$와 $\pi(y)$가 일차독립일 때, 곧 $\pi(x) \ne \pi(y)$일 때입니다. $a$와 $b$는 $Q_8$을 생성하고, $a$와 $a^3$은 생성하지 못합니다.
:::

:::example[자명한 군]
$G = \{e\}$이면 $\operatorname{Frat}(G) = G$이고 $V$는 원소가 하나이므로 $d = 0$입니다. 극소인 생성 집합은 $\emptyset$ 하나입니다. $\{e\}$도 $G$를 생성하지만 $e$를 뺄 수 있으므로 극소가 아닙니다.
:::

:::counterexample[원소가 $6$개인 순환군]
$\mathbb{Z}_6$은 어느 소수 $p$에 대해서도 $p$-군이 아닙니다. $\{[1]\}$은 극소인 생성 집합입니다. $\{[2], [3]\}$도 $[3] - [2] = [1]$이므로 $\mathbb{Z}_6$을 생성하고, $[2]$는 원소가 $3$개인 부분군을, $[3]$은 원소가 $2$개인 부분군을 생성하므로 극소입니다. 두 집합은 원소의 개수가 다릅니다. $p$-군이라는 가정이 없으면 (4)의 (i)이 깨집니다.
:::

## 확인 질문

:::check[원소가 $p^n$개인 $p$-군의 극소인 생성 집합은 원소를 몇 개까지 가질 수 있는가?]
$n$개까지입니다. $p^d = |G/\operatorname{Frat}(G)|$는 $p^n$을 나누므로 $d \le n$입니다. $d = n$인 것은 $\operatorname{Frat}(G) = \{e\}$일 때이고, (2)의 (ii)에 의해 이것은 $G$가 기본 아벨 $p$-군이라는 것과 같습니다.
:::

:::check[$G$의 생성 집합의 원소 하나에 $\operatorname{Frat}(G)$의 원소를 곱해 바꾸어도 여전히 생성 집합인가?]
그렇습니다. $u \in \operatorname{Frat}(G)$이면 $\pi(xu) = \pi(x)$이므로 $\pi$로 옮긴 집합이 바뀌지 않고, (3)에 의해 바꾼 집합도 $G$를 생성합니다. 원소 여러 개를 이렇게 바꾸어도 마찬가지입니다.
:::
