---
title: 군의 짧은 완전열과 갈라짐
title_en: Short Exact Sequences of Groups and Splittings
aliases: [군의 짧은 완전열, 군의 확대, 군의 짧은 완전열의 갈라짐, group extension, split extension, short exact sequence of groups, splitting of a group extension]
kind: theorem
field: group-theory
msc: ["20E22", "20E05"]
level: undergrad
summary: 군 E 가 N 의 사본을 정규부분군으로 품고 그것으로 나눈 몫이 Q 이면 E 를 Q 의 N 에 의한 확대라 한다. Q 에서 E 로 돌아가는 준동형인 갈라짐이 있는 것은 N 의 사본이 여부분군을 갖는 것과 같고, 그때 E 는 반직곱이다. Q 가 무한 순환군이면 늘 갈라지고, 자유 기저를 가지면 기저의 원상이 주어질 때 갈라진다. 원소가 4개인 순환군과 사원수군은 갈라지지 않는 예를 준다.
requires: [group, lagrange-theorem, left-coset, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, normal-subgroup, semidirect-product, internal-semidirect-product, injective-surjective-bijective, function-composition, inverse-function, exact-sequence-of-modules, module-homomorphism, modules-vector-spaces-and-abelian-groups, number-groups, cyclic-subgroup, order-of-an-element, free-basis-of-a-group, finite-preimages-lemma, quaternion-group, automorphism-group-of-a-group, first-isomorphism-theorem, quotient-group, canonical-homomorphism, external-direct-product, symmetric-group, alternating-group, finite-set, integers-modulo-n, sign-of-a-permutation]
proof: full
sources:
  - ref: mathlib4-group-theory
    loc: "GroupTheory/GroupExtension/Defs.lean:71–83 (GroupExtension), 146–149 (inl_conjAct_comm), 239–288 (Section, Splitting), 321–347 (반직곱이 주는 확대와 그 갈라짐)"
    checked: original
    note: "출처의 GroupExtension N E G 는 단사 준동형 inl, 전사 준동형 rightHom 과 inl 의 상이 rightHom 의 핵이라는 조건으로 이루어지고 Splitting 은 준동형인 오른쪽 역함수이다. 이 항목의 j, π, s 가 그것이다."
  - ref: judson-abstract-algebra
    loc: "12.4절 Exercises, 연습문제 15 (b), (c) (p.156)"
    checked: original
    note: "출처의 (b)는 사원수군 Q₈ 을 자명하지 않은 반직곱으로 쓸 수 없음을 보이게 하는 문제이다((5)의 (iii))."
  - ref: vendramin-blurbs
    loc: "schur_zassenhaus.tex:24–34"
    checked: original
    note: "출처는 원소가 넷인 순환군에서 원소가 둘인 부분군이 여부분군을 갖지 않는다는 것을 예로 든다((5)의 (i))."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$, $E$, $Q$가 [[group|군]]이고 $j : N \to E$와 $\pi : E \to Q$가 [[group-homomorphism|준동형]]이라 하자. $j$가 단사이고 $\pi$가 전사이며 $j(N) = \operatorname{Ker} \pi$이면([[homomorphism-kernel-and-image|준동형의 핵과 상]])
$$
1 \to N \xrightarrow{\ j\ } E \xrightarrow{\ \pi\ } Q \to 1
$$
을 **군의 짧은 완전열**(short exact sequence of groups)이라 하고, $E$를 $j$와 $\pi$가 주는 $Q$의 $N$에 의한 **확대**(group extension)라 한다. 양 끝의 $1$은 원소가 하나인 군을 나타내는 표기이다.

$\pi \circ s = i_Q$인 준동형 $s : Q \to E$를 이 짧은 완전열의 **갈라짐**(splitting)이라 하고, 갈라짐이 있으면 이 짧은 완전열이 **갈라진다**(split)고 한다. 여기서 $i_Q$는 $Q$의 항등함수이다. 여부분군은 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 것이고, $N \rtimes_\alpha Q$, $\iota_1$, $\iota_2$, $p_2$는 [[semidirect-product|반직곱]]의 것이다. 항등원은 모두 $e$로 쓴다.

위의 짧은 완전열이 주어졌다고 하자. 다음이 성립한다.

1. (기본 사실) $j(N)$은 $E$의 [[normal-subgroup|정규부분군]]이고 $E/j(N) \cong Q$이다. $E$가 유한군인 것은 정확히 $N$과 $Q$가 유한군일 때이고, 그때 $|E| = |N| \cdot |Q|$이다. $N$, $E$, $Q$가 [[number-groups|덧셈 표기]]로 쓰는 아벨군이면, 군의 짧은 완전열이라는 것은 세 군을 $\mathbb{Z}$-가군으로 보았을 때 $j$와 $\pi$가 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 짧은 완전열을 준다는 것과 같다.
2. (갈라짐과 여부분군) $s$가 갈라짐이면 $s$는 단사이고 $s(Q)$는 $E$에서 $j(N)$의 여부분군이다. 갈라짐 $s$에 $s(Q)$를 대응시키는 것은 갈라짐 전체의 집합에서 $j(N)$의 여부분군 전체의 집합으로의 전단사이다. 특히 이 짧은 완전열이 갈라지는 것은 정확히 $j(N)$이 $E$에서 여부분군을 가질 때이다.
3. (갈라짐과 반직곱)
   - (i) $\alpha : Q \to \operatorname{Aut}(N)$이 준동형이면 $1 \to N \xrightarrow{\iota_1} N \rtimes_\alpha Q \xrightarrow{p_2} Q \to 1$은 군의 짧은 완전열이고, $\iota_2$는 그 갈라짐이다.
   - (ii) $s$가 주어진 짧은 완전열의 갈라짐이면, 모든 $q \in Q$, $n \in N$에서
     $$
     \begin{aligned}
     &j(\alpha(q)(n)) \\
     &\qquad = s(q)\,j(n)\,s(q)^{-1}
     \end{aligned}
     $$
     인 준동형 $\alpha : Q \to \operatorname{Aut}(N)$이 정확히 하나 있다. 이 $\alpha$에 대하여 $\Phi(n, q) = j(n)s(q)$로 정한 $\Phi : N \rtimes_\alpha Q \to E$는 동형사상이고
     $$
     \begin{gathered}
     \Phi \circ \iota_1 = j, \quad \Phi \circ \iota_2 = s, \\
     \pi \circ \Phi = p_2
     \end{gathered}
     $$
     이다.
4. (갈라지는 경우)
   - (i) $B$가 $Q$의 [[free-basis-of-a-group|자유 기저]]이고, 모든 $b \in B$에서 $\pi(\xi(b)) = b$인 함수 $\xi : B \to E$가 주어지면, 모든 $b \in B$에서 $s(b) = \xi(b)$인 갈라짐 $s$가 정확히 하나 있다.
   - (ii) $Q$가 유한집합인 자유 기저를 가지면 이 짧은 완전열은 갈라진다. 특히 $Q$가 무한군인 [[cyclic-subgroup|순환군]]이면 갈라진다.
5. (갈라지지 않는 경우)
   - (i) $j([x]) = [2x]$, $\pi([x]) = [x]$로 정한 $1 \to \mathbb{Z}_2 \xrightarrow{j} \mathbb{Z}_4 \xrightarrow{\pi} \mathbb{Z}_2 \to 1$은 군의 짧은 완전열이고 갈라지지 않는다.
   - (ii) $j(x) = 2x$, $\pi(x) = [x]$로 정한 $1 \to \mathbb{Z} \xrightarrow{j} \mathbb{Z} \xrightarrow{\pi} \mathbb{Z}_2 \to 1$은 군의 짧은 완전열이고 갈라지지 않는다.
   - (iii) $E$가 [[quaternion-group|사원수군]] $Q_8$이면, 주어진 짧은 완전열이 갈라지는 것은 정확히 $N$이나 $Q$의 원소가 하나일 때이다. 따라서 $Q_8$은 원소가 둘 이상인 두 군의 반직곱과 동형이 아니다.
6. (양 끝은 가운데를 정하지 않는다) $E \not\cong E'$인 두 군 $E$, $E'$이 같은 $N$, $Q$에 대하여 군의 짧은 완전열 $1 \to N \to E \to Q \to 1$과 $1 \to N \to E' \to Q \to 1$의 가운데에 올 수 있다. $N = Q = \mathbb{Z}_2$일 때 $\mathbb{Z}_4$와 $\mathbb{Z}_2 \times \mathbb{Z}_2$가 그렇고, $N = \mathbb{Z}_3$, $Q = \mathbb{Z}_2$일 때 $S_3$과 $\mathbb{Z}_6$이 그렇다. 뒤의 두 짧은 완전열은 둘 다 갈라진다.
:::

:::english
Let $N$, $E$, $Q$ be groups and let $j : N \to E$ and $\pi : E \to Q$ be homomorphisms. If $j$ is injective, $\pi$ is surjective and $j(N) = \operatorname{Ker} \pi$, then $1 \to N \xrightarrow{j} E \xrightarrow{\pi} Q \to 1$ is called a **short exact sequence of groups**, and $E$ is called the **extension** of $Q$ by $N$ given by $j$ and $\pi$. The symbol $1$ at each end denotes a group with one element.

A homomorphism $s : Q \to E$ with $\pi \circ s = i_Q$ is called a **splitting** of the sequence, and the sequence **splits** if it has a splitting. Complements and $N \rtimes_\alpha Q$, $\iota_1$, $\iota_2$, $p_2$ are as in the corresponding entries. All identities are written $e$.

Let such a sequence be given. The following hold.

1. (Basic facts) $j(N)$ is a normal subgroup of $E$ and $E/j(N) \cong Q$. The group $E$ is finite if and only if $N$ and $Q$ are finite, and then $|E| = |N| \cdot |Q|$. If $N$, $E$, $Q$ are abelian groups written additively, then being a short exact sequence of groups is the same as $j$ and $\pi$ giving a short exact sequence of modules, the groups being regarded as $\mathbb{Z}$-modules.
2. (Splittings and complements) If $s$ is a splitting, then $s$ is injective and $s(Q)$ is a complement of $j(N)$ in $E$. Assigning $s(Q)$ to $s$ is a bijection from the set of splittings to the set of complements of $j(N)$. In particular the sequence splits if and only if $j(N)$ has a complement in $E$.
3. (Splittings and semidirect products)
   - (i) If $\alpha : Q \to \operatorname{Aut}(N)$ is a homomorphism, then $1 \to N \xrightarrow{\iota_1} N \rtimes_\alpha Q \xrightarrow{p_2} Q \to 1$ is a short exact sequence of groups with splitting $\iota_2$.
   - (ii) If $s$ is a splitting of the given sequence, there is exactly one homomorphism $\alpha : Q \to \operatorname{Aut}(N)$ with $j(\alpha(q)(n)) = s(q)j(n)s(q)^{-1}$ for all $q \in Q$, $n \in N$. For this $\alpha$, the map $\Phi(n, q) = j(n)s(q)$ is an isomorphism $N \rtimes_\alpha Q \to E$ with $\Phi \circ \iota_1 = j$, $\Phi \circ \iota_2 = s$ and $\pi \circ \Phi = p_2$.
4. (Cases that split)
   - (i) If $B$ is a free basis of $Q$ and a function $\xi : B \to E$ with $\pi(\xi(b)) = b$ for all $b \in B$ is given, there is exactly one splitting $s$ with $s(b) = \xi(b)$ for all $b \in B$.
   - (ii) If $Q$ has a finite free basis, the sequence splits. In particular it splits if $Q$ is an infinite cyclic group.
5. (Cases that do not split)
   - (i) $1 \to \mathbb{Z}_2 \xrightarrow{j} \mathbb{Z}_4 \xrightarrow{\pi} \mathbb{Z}_2 \to 1$ with $j([x]) = [2x]$ and $\pi([x]) = [x]$ is a short exact sequence of groups that does not split.
   - (ii) $1 \to \mathbb{Z} \xrightarrow{j} \mathbb{Z} \xrightarrow{\pi} \mathbb{Z}_2 \to 1$ with $j(x) = 2x$ and $\pi(x) = [x]$ is a short exact sequence of groups that does not split.
   - (iii) If $E$ is the quaternion group $Q_8$, the given sequence splits if and only if $N$ or $Q$ has one element. Hence $Q_8$ is not isomorphic to a semidirect product of two groups each with at least two elements.
6. (The ends do not determine the middle) Two groups $E \not\cong E'$ can both occur in the middle of short exact sequences of groups with the same $N$ and $Q$. This happens for $\mathbb{Z}_4$ and $\mathbb{Z}_2 \times \mathbb{Z}_2$ with $N = Q = \mathbb{Z}_2$, and for $S_3$ and $\mathbb{Z}_6$ with $N = \mathbb{Z}_3$, $Q = \mathbb{Z}_2$. The latter two sequences both split.
:::

## 직관

군 $E$ 안에 정규부분군 $N$이 있으면 $E$를 $N$과 $E/N$이라는 두 조각으로 볼 수 있습니다. 짧은 완전열은 이 사정을 화살표로 적은 것입니다. $j$는 $N$을 $E$ 안에 넣고, $\pi$는 $N$의 사본을 뭉개어 $Q$를 만듭니다. (6)이 말하듯 두 조각을 안다고 $E$를 아는 것은 아닙니다. 두 조각을 어떻게 이어 붙였는지를 더 알아야 합니다.

갈라짐은 가장 다루기 쉬운 이어 붙이기입니다. $\pi$는 전사이므로 $Q$의 원소마다 $E$에 원상이 있습니다. 그 원상들을 곱셈과 맞게 정할 수 있으면 $E$ 안에 $Q$의 사본이 생기고, 그것이 $N$의 여부분군입니다. 그때 $E$는 반직곱이어서, $Q$의 사본이 $N$을 켤레로 어떻게 움직이는지만 알면 됩니다.

$\mathbb{Z}_4$에서는 이것이 안 됩니다. $\mathbb{Z}_2$의 $[1]$은 두 번 더하면 $[0]$이 되지만, $\mathbb{Z}_4$에서 그 원상인 $[1]$과 $[3]$은 두 번 더하면 $[2]$가 되기 때문입니다. $Q$에 "두 번 더하면 $0$" 같은 관계가 하나도 없으면 이런 문제가 생기지 않습니다. (4)는 이 생각을 자유 기저로 쓴 것입니다. 기저의 원상을 아무렇게나 정해도 준동형으로 이어집니다.

## 증명

:::idea
갈라짐 $s$가 있으면 $E$의 원소 $x$를 $x\,s(\pi(x))^{-1}$과 $s(\pi(x))$의 곱으로 쓸 수 있고, 앞의 것은 $\operatorname{Ker} \pi$에 든다. 여부분군 $H$가 있으면 $\pi$를 $H$로 제한한 것이 동형사상이므로 그 역함수가 갈라짐이다.
:::

:::hint
(2)에서 두 갈라짐의 상이 같으면, $s(q)$는 그 상의 원소 가운데 $\pi$로 $q$에 가는 하나뿐인 것입니다.
:::

:::hint
(4)의 (i)에서 만든 준동형 $s$에 대하여 $\pi \circ s$와 $i_Q$를 $B$에서 견주어 보십시오.
:::

:::hint
(5)의 (iii)에는 $Q_8$의 부분군의 목록이 필요합니다. $\{e\}$가 아닌 부분군에는 모두 $a^2$이 들어 있습니다.
:::

:::proof
**(1)** 핵은 정규부분군이고, [[first-isomorphism-theorem|제1 동형 정리]]에 의해 $E/\operatorname{Ker} \pi \cong Q$이다. $j(N) \cong N$이다. $E$가 유한군이면 부분군 $j(N)$과 상 $Q$는 유한군이고, [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|E| = |j(N)| \cdot [E : j(N)] = |N| \cdot |Q|$이다. 거꾸로 $N$과 $Q$가 유한군이면 $E$는 원소가 $|N|$개씩인 유한개의 [[left-coset|잉여류]]로 나뉘므로 유한군이다. 아벨군일 때, 두 아벨군 사이의 함수가 $\mathbb{Z}$-준동형인 것은 정확히 군 준동형일 때이다([[module-homomorphism|가군 준동형과 동형사상]]의 (7)의 (i)). 가군의 짧은 완전열이라는 것은 $j$가 단사, $\pi$가 전사이고 $j$의 상이 $\pi$의 핵이라는 것과 같다(가군의 완전열의 (3)).

**(2)** $s$가 갈라짐이라 하자. $s(q) = s(q')$이면 $q = \pi(s(q)) = \pi(s(q')) = q'$이므로 $s$는 단사이다. $s(Q)$는 부분군이다. $x \in j(N) \cap s(Q)$이면 $x = s(q)$이고 $e = \pi(x) = q$이므로 $x = e$이다. $x \in E$이면 $\pi\bigl(x\,s(\pi(x))^{-1}\bigr) = \pi(x)\pi(x)^{-1} = e$이므로 $x\,s(\pi(x))^{-1} \in j(N)$이고
$$
\begin{aligned}
x &= \bigl(x\,s(\pi(x))^{-1}\bigr)\,s(\pi(x)) \\
&\in j(N)s(Q)
\end{aligned}
$$
이다. 따라서 $s(Q)$는 $j(N)$의 여부분군이다.

*단사.* 갈라짐 $s$와 $q \in Q$에 대하여 $x \in s(Q)$이고 $\pi(x) = q$이면, $x = s(q')$에서 $q' = \pi(x) = q$이므로 $x = s(q)$이다. 곧 $s(q)$는 집합 $s(Q)$로 정해진다. 따라서 $s(Q) = s'(Q)$이면 $s = s'$이다.

*전사.* $H$가 $j(N)$의 여부분군이라 하자. $\pi|_H : H \to Q$의 핵은 $H \cap j(N) = \{e\}$이고, $\pi(H) = \pi(j(N)H) = \pi(E) = Q$이다. 따라서 $\pi|_H$는 동형사상이다. 그 역함수와 포함 함수 $H \to E$의 합성을 $s$라 하면 $s$는 준동형이고 $\pi \circ s = i_Q$이며 $s(Q) = H$이다.

**(3)** *(i).* 반직곱의 (2)에 의해 $\iota_1$은 단사, $p_2$는 전사이고 $\iota_1(N) = N \times \{e\} = \operatorname{Ker} p_2$이다. $\iota_2$는 준동형이고 $p_2(\iota_2(q)) = q$이다.

*(ii).* $j$를 $j(N)$으로 가는 동형사상으로 본 것을 $j_0 : N \to j(N)$이라 하자. $j(N)$은 정규부분군이므로 $q \in Q$마다 각 $y \in j(N)$에 $s(q)ys(q)^{-1}$을 대응시키는 함수 $\gamma(q)$는 $\operatorname{Aut}(j(N))$의 원소이고, $\gamma : Q \to \operatorname{Aut}(j(N))$은 준동형 $s : Q \to s(Q)$와 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 (1)의 (i)의 준동형 $s(Q) \to \operatorname{Aut}(j(N))$의 합성이므로 준동형이다. $\alpha(q) = j_0^{-1} \circ \gamma(q) \circ j_0$으로 두면 군의 자기동형군의 (5)에 의해 $\alpha$는 $\operatorname{Aut}(N)$으로 가는 준동형이고, 문제의 등식을 만족한다. $j$가 단사이므로 등식이 $\alpha(q)(n)$을 정하고 $\alpha$는 하나뿐이다.

등식은 $f = j$, $g = s$일 때 반직곱의 (7)의 (i)의 조건이므로 $\Phi$는 준동형이고 $\Phi \circ \iota_1 = j$, $\Phi \circ \iota_2 = s$이다. $j$와 $s$는 단사이고 (2)에 의해 $j(N) \cap s(Q) = \{e\}$, $j(N)s(Q) = E$이므로, 반직곱의 (7)의 (ii)에 의해 $\Phi$는 단사이고 전사이다. 끝으로 $\pi(\Phi(n, q)) = \pi(j(n))\pi(s(q)) = q$이다.

**(4)** *(i).* 자유 기저의 (4)의 (나)에 의해, 모든 $b \in B$에서 $s(b) = \xi(b)$인 준동형 $s : Q \to E$가 정확히 하나 있다. $\pi \circ s$와 $i_Q$는 $B$에서 값이 같은 두 준동형 $Q \to Q$이므로, 같은 (나)의 유일성에 의해 같다. 따라서 $s$는 갈라짐이다.

*(ii).* $B$가 유한집합인 자유 기저라 하자. $\pi$는 전사이므로 각 $b \in B$에 대하여 $\pi(x) = b$인 $x \in E$가 있다. $B$가 유한집합이므로 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)에 의해, 모든 $b \in B$에서 $\pi(\xi(b)) = b$인 함수 $\xi : B \to E$가 있다. (i)을 쓴다. $Q$가 무한군인 순환군이고 $q_0$이 그 생성원이면 $q_0$의 위수는 무한하므로, 자유 기저의 (2)의 (iii)과 (1)의 (ii)에 의해 $\{q_0\}$은 $Q$의 자유 기저이다.

**(5)** *(i).* $[x] = [x']$이 $\mathbb{Z}_2$에서 성립하면 $x - x'$은 짝수이고 $2x - 2x'$은 $4$의 배수이므로 $j$의 정의는 대표와 무관하다. $4 \mid x - x'$이면 $2 \mid x - x'$이므로 $\pi$도 그렇다. 두 함수는 준동형이고, $j$는 단사, $\pi$는 전사이며 $j(\mathbb{Z}_2) = \{[0], [2]\} = \operatorname{Ker} \pi$이다. 갈라짐 $s$가 있으면 $s([1])$은 $\pi$의 값이 $[1]$인 원소이므로 $[1]$이거나 $[3]$이다. 그런데 $s([1]) + s([1]) = s([0]) = [0]$이고 $[1] + [1] = [3] + [3] = [2] \ne [0]$이다.

*(ii).* $j$는 단사, $\pi$는 전사인 준동형이고 $j(\mathbb{Z})$는 짝수 전체로 $\operatorname{Ker} \pi$와 같다. 갈라짐 $s$가 있으면 $y = s([1])$은 $2y = s([0]) = 0$인 정수이므로 $y = 0$이고, $\pi(y) = [0] \ne [1]$이다.

*(iii).* $N$의 원소가 하나이면 $\pi$는 동형사상이고 $\pi^{-1}$이 갈라짐이다. $Q$의 원소가 하나이면 자명한 준동형이 갈라짐이다. $N$과 $Q$의 원소가 모두 둘 이상이고 갈라짐 $s$가 있다고 하자. $j(N)$과 $s(Q)$는 $\{e\}$가 아닌 $Q_8$의 부분군이므로 사원수군의 (6)에 의해 둘 다 $a^2$을 원소로 갖는다. $a^2 \ne e$이므로 $j(N) \cap s(Q) = \{e\}$라는 (2)와 어긋난다. 원소가 둘 이상인 두 군의 반직곱에서 $Q_8$로의 동형사상 $\Phi$가 있으면, $\Phi \circ \iota_1$과 $p_2 \circ \Phi^{-1}$이 $Q_8$을 가운데로 하는 짧은 완전열이고 $\Phi \circ \iota_2$가 그 갈라짐이므로 역시 어긋난다.

**(6)** (5)의 (i)은 $\mathbb{Z}_4$를 가운데로 하고, (3)의 (i)에서 $\alpha$를 자명한 준동형으로 두면 $\mathbb{Z}_2 \times \mathbb{Z}_2$를 가운데로 하는 짧은 완전열을 얻는다. $\mathbb{Z}_4$에는 $[1] + [1] \ne [0]$인 원소가 있고 $\mathbb{Z}_2 \times \mathbb{Z}_2$에는 그런 원소가 없으므로 두 군은 동형이 아니다.

$[x]$에 $(1\ 2\ 3)^x$를 대응시키는 단사 준동형 $\mathbb{Z}_3 \to S_3$의 상은 $A_3$이다. $S_3/A_3$은 원소가 $2$개인 군이므로 $\mathbb{Z}_2$와 동형이고, [[canonical-homomorphism|표준 준동형]]과 이 동형사상의 합성은 핵이 $A_3$인 전사 준동형 $S_3 \to \mathbb{Z}_2$이다. 이 짧은 완전열은 $[1]$을 $(1\ 2)$로 보내는 준동형으로 갈라진다. $(1\ 2)$는 $A_3$에 속하지 않으므로 $[1]$로 가기 때문이다.

$\mathbb{Z}_6$에서는 $j([x]) = [2x]$, $\pi([x]) = [x]$로 둔다. (i)과 같은 계산으로 $j : \mathbb{Z}_3 \to \mathbb{Z}_6$과 $\pi : \mathbb{Z}_6 \to \mathbb{Z}_2$는 짧은 완전열을 주고, $[3] + [3] = [0]$이므로 $s([1]) = [3]$인 갈라짐이 있다. $S_3$은 아벨군이 아니고 $\mathbb{Z}_6$은 아벨군이므로 동형이 아니다.
:::

## 예시와 반례

:::example[부호가 주는 짧은 완전열]
[[sign-of-a-permutation|치환의 부호]] $\operatorname{sgn} : S_4 \to \{1, -1\}$은 전사 준동형이고 핵은 $A_4$입니다. 포함 함수 $A_4 \to S_4$와 함께 군의 짧은 완전열을 이룹니다. $s(1) = i$, $s(-1) = (1\ 2)$로 정하면 $s$는 갈라짐입니다. $s(-1)$을 $(3\ 4)$로 바꾸어도 갈라짐입니다. $(1\ 2)(3\ 4)$는 부호가 $1$이므로 $s(-1)$이 될 수 없고, $(1\ 2\ 3\ 4)$는 부호가 $-1$이지만 제곱이 $i$가 아니므로 $s(-1)$이 될 수 없습니다.
:::

:::example[ℤ를 끝에 둔 짧은 완전열]
$E = \mathbb{Z} \times \mathbb{Z}$에서 $\pi(x, y) = 2x + 3y$로 정한 $\pi : E \to \mathbb{Z}$는 $\pi(-1, 1) = 1$이므로 전사입니다. (4)의 (ii)에 의해 갈라지고, 실제로 $s(k) = (-k, k)$가 갈라짐입니다. $\operatorname{Ker} \pi$는 $(3, -2)$의 배수 전체이므로 $(x, y)$는 $(3m, -2m) + (-k, k)$ 꼴로 하나로 쓰입니다. 예컨대 $(1, 0)$에서는 $k = 2$, $m = 1$입니다.
:::

:::counterexample[원상은 있지만 준동형으로 이어지지 않는 경우]
(5)의 (i)에서 $[0]$을 $[0]$으로, $[1]$을 $[1]$로 보내는 함수 $t : \mathbb{Z}_2 \to \mathbb{Z}_4$는 $\pi \circ t = i_{\mathbb{Z}_2}$를 만족합니다. 그러나 $t([1]) + t([1]) = [2]$이고 $t([1] + [1]) = [0]$이므로 $t$는 준동형이 아닙니다. 갈라짐의 정의에서 "준동형"이라는 말을 빼면 $\mathbb{Z}_4$의 짧은 완전열도 갈라진다고 하게 됩니다.
:::

## 확인 질문

:::check[짧은 완전열 하나의 두 갈라짐이 서로 다른 $\alpha$를 줄 수 있는가?]
그럴 수 있습니다. $E = S_3 \times \mathbb{Z}_2$, $j(\sigma) = (\sigma, [0])$, $\pi(\sigma, x) = x$라 합시다. $s([1]) = (i, [1])$인 갈라짐에서는 $\alpha$가 자명한 준동형입니다. $s'([1]) = ((1\ 2), [1])$인 갈라짐에서는 $\alpha([1])$이 $\sigma$를 $(1\ 2)\sigma(1\ 2)^{-1}$로 보내므로 자명하지 않습니다. (3)의 (ii)에 의해 두 반직곱은 모두 $E$와 동형입니다.
:::

:::check[$N$이 아벨군이면 앞의 일이 일어나는가?]
일어나지 않습니다. $s$와 $s'$이 갈라짐이면 $\pi(s'(q)s(q)^{-1}) = e$이므로 $s'(q) = j(m)s(q)$인 $m \in N$이 있습니다. $N$이 아벨군이면 $j(m)$으로 만든 켤레는 $j(N)$의 원소를 움직이지 않으므로 $s'(q)$와 $s(q)$로 만든 켤레는 $j(N)$에서 같고, 두 $\alpha$가 같습니다.
:::
