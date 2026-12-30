---
title: 불변원과 노름 사상
title_en: Invariants and the Norm Map
aliases: [불변원, G-불변원, 불변 부분군, 노름 사상, 군의 노름, "I_G A", invariants, fixed submodule, coinvariants, norm map, trace map]
kind: definition
field: group-theory
msc: ["20J06"]
level: undergrad
summary: G-가군 A 에서 모든 원소가 고정하는 원소의 부분군과, ga − a 꼴의 원소가 생성하는 부분군 I_G A 를 정한다. 앞의 것은 작용이 자명한 가장 큰 부분가군이고, 뒤의 것으로 나눈 몫은 작용이 자명한 가장 큰 몫이다. G 가 유한하면 모든 ga 를 더하는 노름 사상이 I_G A 를 0 으로 보내고 값이 불변원이다. 순환군에서는 생성원 하나로 계산된다.
requires: [group, g-module, subgroup-generated-by-a-subset, sum-over-a-finite-set-in-an-abelian-group, stabilizer-and-fixed-points, cyclic-subgroup, normal-subgroup, group-algebra, fixed-field, group-basic-properties, order-of-cyclic-subgroup, finite-sums-in-a-ring, homomorphism-through-a-quotient, complex-conjugate]
sources:
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2절 Cohomology, Definition 2.1 뒤의 문단 p.11; 2.1절, 첫머리의 완전열 p.11, Definition 2.2 p.15; 2.4절, Proposition 2.17 의 증명 p.23"
    checked: original
    note: "출처 p.11 은 M^G 를 모든 g 가 고정하는 원소의 집합, M_G 를 M/I_G M 으로 정하고 각각 G 가 고정하는 극대 부분가군, 극대 몫가군이라고 적는다. (1)의 (i)과 (2)의 (ii)이다. 출처의 I_G 는 ℤ[G] 의 아이디얼이고, 이 항목은 I_G A 를 ga − a 가 생성하는 부분군으로 바로 정한다. p.15 의 Definition 2.2 는 Nm_G : M → M 을 g · a 의 합으로 정하고 이것이 M_G 에서 M^G 로 가는 사상을 유도한다고 적는다. (3)의 (ii)가 그 까닭이다. 2.1절 첫머리(p.11)는 짧은 완전열에서 불변원의 열을 H¹ 로 잇는 긴 완전열도 적는데, 이 항목의 (5)는 그 가운데 불변원의 부분만 다룬다. Proposition 2.17 의 증명은 σ 로 생성되는 유한 순환군에서 M^G, M_G 를 σ − 1 의 핵과 여핵으로 놓은 완전열을 쓴다. (4)와 같은 내용이다."
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/FiniteCyclic.lean:69–74 (groupCohomologyIso₀)"
    checked: original
    note: "g 로 생성되는 유한 순환군의 0차 코호몰로지가 ρ(g) − 1 의 핵과 동형이라는 것이다. (4)의 첫 등식에서 G 가 유한군인 경우에 해당한다."
  - ref: chen-brauer-group-of-rational-numbers
    loc: "4.2절, Definition 4.2.3 p.26, Lemma 4.2.4 의 (iv) p.27"
    checked: original
    note: "출처는 갈루아 확대 L/k 에서 체의 노름이 σ(a) 를 모두 곱한 것과 같다고 적는다. 예시 '켤레복소수를 취하는 작용'의 곱셈군 쪽의 노름 사상과 같은 꼴이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $A$가 [[g-module|G-가군]]이라 하자. $G$-부분가군, $G$-준동형, 자명한 $G$-가군, 몫 $A/B$는 그 항목의 것이다. 부분집합이 생성하는 부분군은 [[subgroup-generated-by-a-subset|부분집합이 생성하는 부분군]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**불변원.** 모든 $g \in G$에서 $ga = a$인 $a \in A$를 $A$의 **불변원**(invariant)이라 하고, 불변원 전체의 집합을 $A^G$로 쓴다. 이것은 [[stabilizer-and-fixed-points|안정자와 고정점]]의 고정점의 집합 $X^G$를 $X = A$에 쓴 것이다. $G$에서 $A$로의 함수 전체의 집합은 이 기호로 쓰지 않는다.

**부분군 $I_GA$.** 집합 $\{ga - a : g \in G,\ a \in A\}$가 생성하는 $A$의 부분군을 $I_GA$로 쓴다.

**노름 사상.** $G$가 유한군일 때
$$
\operatorname{Nm}_G(a) = \sum_{g \in G} ga
$$
인 함수 $\operatorname{Nm}_G : A \to A$를 $G$의 **노름 사상**(norm map)이라 한다.

다음이 성립한다.

1. (불변원)
   - (i) $A^G$는 $A$의 $G$-부분가군이고 자명한 $G$-가군이다. $A$의 $G$-부분가군 $B$가 자명한 것은 정확히 $B \subseteq A^G$일 때이다.
   - (ii) $A'$이 $G$-가군이고 $u : A \to A'$이 $G$-준동형이면 $u(A^G) \subseteq A'^G$이다.
2. (자명한 몫)
   - (i) $I_GA$는 $A$의 $G$-부분가군이고, 그 원소는 정확히 $n \ge 0$인 정수와 $g_1, \dots, g_n \in G$, $a_1, \dots, a_n \in A$에 대한 합 $\sum_{k=1}^{n} (g_ka_k - a_k)$이다.
   - (ii) $A$의 $G$-부분가군 $B$에 대하여 $A/B$가 자명한 것은 정확히 $I_GA \subseteq B$일 때이다. 특히 $A/I_GA$는 자명하다.
   - (iii) $A'$이 $G$-가군이고 $u : A \to A'$이 $G$-준동형이면 $u(I_GA) \subseteq I_GA'$이다.
3. (노름 사상) $G$가 유한군이라 하자.
   - (i) $\operatorname{Nm}_G$는 $G$-준동형이고, 모든 $g \in G$, $a \in A$에서 $\operatorname{Nm}_G(ga) = \operatorname{Nm}_G(a) = g\operatorname{Nm}_G(a)$이다.
   - (ii) $\operatorname{Nm}_G(A) \subseteq A^G$이고 $I_GA \subseteq \operatorname{Ker} \operatorname{Nm}_G$이다.
   - (iii) $a \in A^G$이면 $\operatorname{Nm}_G(a) = |G| \cdot a$이다.
   - (iv) $A'$이 $G$-가군이고 $u : A \to A'$이 $G$-준동형이면 모든 $a \in A$에서 $u(\operatorname{Nm}_G(a)) = \operatorname{Nm}_G(u(a))$이다.
4. (순환군) $G$가 [[cyclic-subgroup|순환군]]이고 $\sigma$가 그 생성원이라 하자. 각 $a \in A$를 $\sigma a - a$로 보내는 함수 $\sigma - 1 : A \to A$는 군 준동형이고
   $$
   \begin{aligned}
   A^G &= \operatorname{Ker}(\sigma - 1), \\
   I_GA &= (\sigma - 1)(A)
   \end{aligned}
   $$
   이다. $G$가 유한군이고 $n = |G|$이면 $\operatorname{Nm}_G(a) = \sum_{i=0}^{n-1} \sigma^i a$이다.
5. (왼쪽 완전열) $A$, $B$, $C$가 $G$-가군이고 $u : A \to B$, $v : B \to C$가 $G$-준동형이며 $u$가 단사이고 $u(A) = \operatorname{Ker} v$라 하자. 그러면 $u$와 $v$를 제한한 함수 $A^G \to B^G$와 $B^G \to C^G$에 대하여, 앞의 것은 단사이고 그 상은 뒤의 것의 핵이다. $v : B \to C$가 전사여도 $B^G \to C^G$는 전사가 아닐 수 있다.
6. (정규부분군) $N$이 $G$의 [[normal-subgroup|정규부분군]]이고 $A$를 $N$-가군으로 본 것의 불변원 전체를 $A^N$이라 하자. $A^N$은 $A$의 $G$-부분가군이고, 몫군 $G/N$의 $A^N$ 위의 작용으로서 모든 $g \in G$, $a \in A^N$에서 $(gN)a = ga$인 것이 정확히 하나 있으며, 이 작용으로 $A^N$은 $G/N$-가군이다. 또 $(A^N)^{G/N} = A^G$이다.
7. (군대수와 체에서의 뜻)
   - (i) $G$가 유한군이고 $k$가 체이며 $V$가 왼쪽 $k[G]$-가군이라 하자. [[group-algebra|군대수]]의 (6)의 $N = \sum_{g \in G} g$와 증강 아이디얼 $I_G$에 대하여, 모든 $v \in V$에서 $\operatorname{Nm}_G(v) = Nv$이고, $I_GV$는 $\{xv : x \in I_G,\ v \in V\}$가 생성하는 $V$의 부분군이다.
   - (ii) $L$이 체이고 $G$가 $\operatorname{Aut}(L)$의 부분군이면, $G$-가군 $L$의 불변원 전체는 [[fixed-field|고정체]] $L^G$이고 $G$-가군 $L^{\times}$의 불변원 전체는 $L^G - \{0\}$이다.
:::

:::english
Let $G$ be a group with identity $e$ and let $A$ be a $G$-module. $G$-submodules, $G$-homomorphisms, trivial $G$-modules and quotients $A/B$ are those of the entry on $G$-modules. The subgroup generated by a subset and sums over finite sets are those of their own entries.

**Invariants.** An element $a \in A$ with $ga = a$ for all $g \in G$ is called an **invariant** of $A$, and the set of all invariants is written $A^G$. This is the set $X^G$ of fixed points of the entry on stabilizers and fixed points, for $X = A$. We do not use this symbol for the set of all functions from $G$ to $A$.

**The subgroup $I_GA$.** We write $I_GA$ for the subgroup of $A$ generated by the set $\{ga - a : g \in G,\ a \in A\}$.

**The norm map.** If $G$ is a finite group, the function $\operatorname{Nm}_G : A \to A$ with
$$
\operatorname{Nm}_G(a) = \sum_{g \in G} ga
$$
is called the **norm map** of $G$.

The following hold.

1. (Invariants)
   - (i) $A^G$ is a $G$-submodule of $A$ and a trivial $G$-module. A $G$-submodule $B$ of $A$ is trivial exactly when $B \subseteq A^G$.
   - (ii) If $A'$ is a $G$-module and $u : A \to A'$ is a $G$-homomorphism, then $u(A^G) \subseteq A'^G$.
2. (Trivial quotients)
   - (i) $I_GA$ is a $G$-submodule of $A$, and its elements are exactly the sums $\sum_{k=1}^{n} (g_ka_k - a_k)$ for integers $n \ge 0$, $g_1, \dots, g_n \in G$ and $a_1, \dots, a_n \in A$.
   - (ii) For a $G$-submodule $B$ of $A$, the quotient $A/B$ is trivial exactly when $I_GA \subseteq B$. In particular $A/I_GA$ is trivial.
   - (iii) If $A'$ is a $G$-module and $u : A \to A'$ is a $G$-homomorphism, then $u(I_GA) \subseteq I_GA'$.
3. (The norm map) Let $G$ be a finite group.
   - (i) $\operatorname{Nm}_G$ is a $G$-homomorphism, and $\operatorname{Nm}_G(ga) = \operatorname{Nm}_G(a) = g\operatorname{Nm}_G(a)$ for all $g \in G$, $a \in A$.
   - (ii) $\operatorname{Nm}_G(A) \subseteq A^G$ and $I_GA \subseteq \operatorname{Ker} \operatorname{Nm}_G$.
   - (iii) If $a \in A^G$, then $\operatorname{Nm}_G(a) = |G| \cdot a$.
   - (iv) If $A'$ is a $G$-module and $u : A \to A'$ is a $G$-homomorphism, then $u(\operatorname{Nm}_G(a)) = \operatorname{Nm}_G(u(a))$ for all $a \in A$.
4. (Cyclic groups) Let $G$ be a cyclic group with generator $\sigma$. The function $\sigma - 1 : A \to A$ sending each $a \in A$ to $\sigma a - a$ is a group homomorphism, and
   $$
   \begin{aligned}
   A^G &= \operatorname{Ker}(\sigma - 1), \\
   I_GA &= (\sigma - 1)(A).
   \end{aligned}
   $$
   If $G$ is finite and $n = |G|$, then $\operatorname{Nm}_G(a) = \sum_{i=0}^{n-1} \sigma^i a$.
5. (Left exactness) Let $A$, $B$, $C$ be $G$-modules and let $u : A \to B$, $v : B \to C$ be $G$-homomorphisms with $u$ injective and $u(A) = \operatorname{Ker} v$. For the restrictions $A^G \to B^G$ and $B^G \to C^G$ of $u$ and $v$, the former is injective and its image is the kernel of the latter. Even if $v : B \to C$ is surjective, $B^G \to C^G$ may fail to be surjective.
6. (Normal subgroups) Let $N$ be a normal subgroup of $G$ and let $A^N$ be the set of invariants of $A$ regarded as an $N$-module. Then $A^N$ is a $G$-submodule of $A$, there is exactly one action of the quotient group $G/N$ on $A^N$ with $(gN)a = ga$ for all $g \in G$, $a \in A^N$, and with this action $A^N$ is a $G/N$-module. Moreover $(A^N)^{G/N} = A^G$.
7. (Meaning for group algebras and fields)
   - (i) Let $G$ be a finite group, $k$ a field and $V$ a left $k[G]$-module. For the element $N = \sum_{g \in G} g$ and the augmentation ideal $I_G$ of the entry on group algebras, $\operatorname{Nm}_G(v) = Nv$ for all $v \in V$, and $I_GV$ is the subgroup of $V$ generated by $\{xv : x \in I_G,\ v \in V\}$.
   - (ii) If $L$ is a field and $G$ is a subgroup of $\operatorname{Aut}(L)$, then the set of invariants of the $G$-module $L$ is the fixed field $L^G$, and the set of invariants of the $G$-module $L^{\times}$ is $L^G - \{0\}$.
:::

## 직관

$G$-가군 $A$에서 군이 하는 일을 지워 버리는 방법은 두 가지입니다. 하나는 움직이지 않는 원소만 남기는 것이고, 그 결과가 $A^G$입니다. 다른 하나는 $ga$와 $a$를 같은 것으로 여기는 것이고, 그러려면 차 $ga - a$를 모두 $0$으로 만들어야 하므로 $A/I_GA$를 얻습니다. (1)과 (2)는 이 둘이 각각 작용이 자명한 가장 큰 부분가군과 가장 큰 몫이라고 말합니다.

유한군에서는 두 가지를 잇는 사상이 있습니다. $a$를 움직인 것을 모두 더하면 그 합은 더 움직여도 순서만 바뀌므로 불변원입니다. 또 $ga$와 $a$는 움직인 것의 목록이 같으므로 합도 같습니다. 그래서 노름 사상은 $A/I_GA$에서 $A^G$로 가는 사상을 줍니다. 이 사상이 언제 단사이고 언제 전사인지는 가군마다 다릅니다.

(5)는 불변원을 취하는 일이 부분가군 쪽은 잘 다루지만 몫 쪽은 그렇지 않다고 말합니다. $C$의 불변원에 대응하는 $B$의 원소를 하나 골라도 그 원소는 $\operatorname{Ker} v$만큼 움직일 수 있기 때문입니다.

## 증명

:::idea
모두 정의를 대입하는 계산이다. 노름 사상의 등식은 $G$에서 한 원소를 왼쪽이나 오른쪽에서 곱하는 함수가 전단사라는 것에서 나온다. 순환군에서는 "$ga - a$가 정해진 부분군에 드는 $g$ 전체"가 부분군이라는 것을 쓴다.
:::

:::hint
(4)에서 $I_GA \subseteq (\sigma - 1)(A)$를 보이려면, 모든 $a \in A$에서 $ga - a \in (\sigma - 1)(A)$인 $g$ 전체의 집합이 $\sigma$를 원소로 갖는 부분군임을 보인다.
:::

:::proof
$G$-가군의 (2)의 계산 법칙을 계속 쓴다.

**(1)** (i) $g0 = 0$이므로 $0 \in A^G$이고, $a, b \in A^G$이면 $g(a - b) = ga - gb = a - b$이다. 따라서 $A^G$는 부분군이다. $a \in A^G$이면 $ga = a \in A^G$이므로 $G$-부분가군이고 자명하다. $G$-부분가군 $B$가 자명하다는 것은 모든 $g \in G$, $b \in B$에서 $gb = b$라는 것이고, 이것은 $B \subseteq A^G$라는 것이다.

(ii) $a \in A^G$이면 $g\,u(a) = u(ga) = u(a)$이다.

**(2)** $T = \{ga - a : g \in G,\ a \in A\}$라 하자. $g \in G$, $a \in A$에 대하여 $b = ga$라 하면
$$
-(ga - a) = a - ga = g^{-1}b - b \in T
$$
이다.

(i) 부분집합으로 생성한 부분군의 정의에 의해 $I_GA$의 원소는 항이나 그 역원이 $T$에 속하는 열의 합이고, 방금 본 것에 의해 그런 항은 모두 $T$에 속한다. 거꾸로 $T$의 원소의 합은 $I_GA$에 속한다. 이것이 둘째 주장이다. $h \in G$이면 $h(ga - a) = (hgh^{-1})(ha) - ha \in T$이므로, $h$를 $T$의 원소의 합에 작용시킨 것은 다시 $T$의 원소의 합이다. 따라서 $I_GA$는 $G$-부분가군이다.

(ii) $A/B$가 자명하다는 것은 모든 $g$, $a$에서 $ga + B = a + B$, 곧 $ga - a \in B$라는 것이고, 이것은 $T \subseteq B$라는 것이다. 부분집합으로 생성한 부분군의 (2)에 의해 이것은 $I_GA \subseteq B$와 같다. $B = I_GA$로 두면 끝 문장을 얻는다.

(iii) $u(ga - a) = g\,u(a) - u(a) \in I_GA'$이므로, $T$의 원소의 합의 $u$에 의한 값도 $I_GA'$에 속한다.

**(3)** (i) 아벨군 값의 유한집합 위의 합의 (4)의 (i)에 의해 $\operatorname{Nm}_G(a + b) = \operatorname{Nm}_G(a) + \operatorname{Nm}_G(b)$이다. $h \in G$라 하자. [[group-basic-properties|군의 기본 성질]]의 (10)에 의해 $g$를 $gh$로 보내는 함수와 $g$를 $hg$로 보내는 함수는 $G$에서 $G$로의 전단사이다. 그 합의 (3)에 의해
$$
\begin{aligned}
\operatorname{Nm}_G(ha) &= \sum_{g \in G} (gh)a = \sum_{g \in G} ga, \\
h\operatorname{Nm}_G(a) &= \sum_{g \in G} (hg)a = \sum_{g \in G} ga
\end{aligned}
$$
이다. 따라서 셋은 같고, 특히 $\operatorname{Nm}_G(ha) = h\operatorname{Nm}_G(a)$이므로 $\operatorname{Nm}_G$는 $G$-준동형이다.

(ii) $h\operatorname{Nm}_G(a) = \operatorname{Nm}_G(a)$이므로 값은 불변원이다. $\operatorname{Nm}_G(ga - a) = \operatorname{Nm}_G(ga) - \operatorname{Nm}_G(a) = 0$이므로 $T \subseteq \operatorname{Ker} \operatorname{Nm}_G$이고, 핵은 부분군이므로 $I_GA \subseteq \operatorname{Ker} \operatorname{Nm}_G$이다.

(iii) 모든 항이 $a$인 합이므로 그 합의 (4)의 (iii)에 의해 $|G| \cdot a$이다.

(iv) 그 합의 (5)의 (i)에 의해 $u\bigl(\sum_{g \in G} ga\bigr) = \sum_{g \in G} u(ga) = \sum_{g \in G} g\,u(a)$이다.

**(4)** $\sigma(a + b) - (a + b) = (\sigma a - a) + (\sigma b - b)$이므로 $\sigma - 1$은 군 준동형이다. $B = (\sigma - 1)(A)$라 하면 $B$는 부분군이고 $B \subseteq I_GA$이다.

$a \in A^G$이면 $\sigma a = a$이다. 거꾸로 $\sigma a = a$이면 $a$의 안정자 $G_a = \{g \in G : ga = a\}$는 안정자와 고정점의 (1)에 의해 $\sigma$를 원소로 갖는 부분군이므로, 순환 부분군의 (2)에 의해 $G = \langle \sigma \rangle \subseteq G_a$이고 $a \in A^G$이다.

$H = \{g \in G : \text{모든 } a \in A \text{에서 } ga - a \in B\}$라 하자. $e \in H$이다. $g, h \in H$이면
$$
\begin{aligned}
(gh)a - a &= \bigl(g(ha) - ha\bigr) \\
&\quad + (ha - a) \in B
\end{aligned}
$$
이고, $b = g^{-1}a$라 하면 $g^{-1}a - a = -(gb - b) \in B$이다. 따라서 $H$는 부분군이고 $\sigma \in H$이므로 $H = G$이다. 곧 $T \subseteq B$이고 $I_GA \subseteq B$이다.

$G$가 유한군이고 $n = |G|$이면 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1), (4)에 의해 $1 \le j \le n$인 $j$를 $\sigma^{j-1}$로 보내는 함수는 $\{1, \dots, n\}$에서 $G$로의 전단사, 곧 $G$의 나열이다. 따라서 $\operatorname{Nm}_G(a) = \sum_{j=1}^{n} \sigma^{j-1}a = \sum_{i=0}^{n-1} \sigma^i a$이다([[finite-sums-in-a-ring|환의 유한 합]]의 (5)).

**(5)** (1)의 (ii)에 의해 제한한 함수들이 있다. $u$가 단사이므로 $A^G \to B^G$도 단사이다. $a \in A^G$이면 $v(u(a)) = 0$이다. 거꾸로 $b \in B^G$이고 $v(b) = 0$이면 $b = u(a)$인 $a \in A$가 있고, 모든 $g$에서 $u(ga) = g\,u(a) = gb = b = u(a)$이므로 $ga = a$이다. 곧 $a \in A^G$이다. 마지막 문장은 아래 반례 '몫의 불변원이 올라오지 않는 경우'가 보인다.

**(6)** $a \in A^N$, $g \in G$, $n \in N$이면 $g^{-1}ng \in N$이므로 $n(ga) = g\bigl((g^{-1}ng)a\bigr) = ga$이다. (1)의 (i)을 $N$에 쓰면 $A^N$은 $A$의 부분군이므로, $A^N$은 $A$의 $G$-부분가군이다. $G$-가군의 (1)의 (i)이 $G$-가군 $A^N$에 주는 준동형 $\theta : G \to \operatorname{Aut}(A^N)$의 핵은 $N$을 포함한다. [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)에 의해 $gN$을 $\theta(g)$로 보내는 준동형 $G/N \to \operatorname{Aut}(A^N)$이 있고, $G$-가군의 (1)의 (ii)에 의해 $(gN)a = ga$인 $G/N$-가군 구조가 생긴다. 값이 모두 정해져 있으므로 하나뿐이다. $A^G \subseteq A^N$이고, $a \in A^N$이 모든 $gN$에 고정되는 것은 모든 $g$에 고정되는 것이므로 $(A^N)^{G/N} = A^G$이다.

**(7)** (i) $v \in V$를 고정하면 $x$를 $xv$로 보내는 함수 $k[G] \to V$는 덧셈군의 준동형이므로 $Nv = \sum_{g \in G} gv = \operatorname{Nm}_G(v)$이다. $W$를 $\{xv : x \in I_G,\ v \in V\}$가 생성하는 부분군이라 하자. $e$와 다른 $g \in G$에서 $g - e \in I_G$이므로 $gv - v = (g - e)v \in W$이고, $g = e$이면 $gv - v = 0 \in W$이다. 따라서 $I_GV \subseteq W$이다. 거꾸로 $x \in I_G$이면 군대수의 (6)의 (ii)에 의해 $x$는 $c_g \in k$에 대한 $c_g(g - e)$ 꼴의 합이고, $c_g(g - e)v = g(c_gv) - c_gv \in I_GV$이므로 $xv \in I_GV$이다. 따라서 $W \subseteq I_GV$이다.

(ii) 고정체의 (2)에 의해 $G$-가군 $L$의 불변원 전체는 $L^G$이다. $L^{\times} = L - \{0\}$의 작용은 $L$의 작용을 제한한 것이므로 안정자와 고정점의 (6)의 (ii)에 의해 그 불변원 전체는 $L^G \cap (L - \{0\})$이다.
:::

## 예시와 반례

:::example[정수의 부호를 바꾸는 작용]
$G = \{e, \sigma\}$가 원소가 둘인 군이고 $\mathbb{Z}$에 $\sigma a = -a$로 작용한다고 합시다. $-a = a$인 정수는 $0$뿐이므로 $\mathbb{Z}^G = \{0\}$입니다. $\sigma a - a = -2a$이므로 (4)에 의해 $I_G\mathbb{Z} = 2\mathbb{Z}$이고, 작용이 자명한 가장 큰 몫은 $\mathbb{Z}/2\mathbb{Z}$입니다. $\operatorname{Nm}_G(a) = a + (-a) = 0$이므로 $\operatorname{Ker} \operatorname{Nm}_G = \mathbb{Z}$이고, 이것은 $I_G\mathbb{Z}$보다 큽니다.
:::

:::example[두 좌표를 맞바꾸는 작용]
같은 $G$가 $\mathbb{Z} \oplus \mathbb{Z}$에 $\sigma(a, b) = (b, a)$로 작용한다고 합시다. 불변원은 $(a, a)$ 꼴의 원소입니다. $\sigma(a, b) - (a, b) = (b - a, a - b)$이므로 $I_G(\mathbb{Z} \oplus \mathbb{Z})$는 $(c, -c)$ 꼴의 원소 전체입니다. $\operatorname{Nm}_G(a, b) = (a + b, a + b)$의 값 전체는 불변원 전체이고, 핵은 $a + b = 0$인 원소 전체로 $I_G(\mathbb{Z} \oplus \mathbb{Z})$와 같습니다. 앞의 예와 달리 (3)의 (ii)의 두 포함이 모두 등식입니다.
:::

:::example[켤레복소수를 취하는 작용]
$L = \mathbb{C}$이고 $\sigma$가 [[complex-conjugate|켤레복소수]]를 취하는 함수라 합시다. $\sigma$는 $\mathbb{C}$의 자기동형이고 $\sigma^2$은 항등함수이므로 $G = \{e, \sigma\}$는 $\operatorname{Aut}(\mathbb{C})$의 부분군입니다. 불변원 전체는 $\overline{z} = z$인 복소수, 곧 실수인 복소수 전체입니다. 덧셈군 $\mathbb{C}$에서는 $\operatorname{Nm}_G(z) = z + \overline{z}$가 실수부의 두 배이고, 곱 표기로 쓰는 $\mathbb{C}^{\times}$에서는 노름 사상이 $z$를 $z\overline{z}$, 곧 실수부와 허수부의 제곱의 합으로 보냅니다. 실수에서 복소수로 가는 확대에서 앞의 것은 대각합(trace), 뒤의 것은 노름(norm)이라 불립니다.
:::

:::counterexample[몫의 불변원이 올라오지 않는 경우]
$G = \{e, \sigma\}$가 $B = \mathbb{Z}$에 부호를 바꾸어 작용한다고 합시다. $A = 2\mathbb{Z}$는 $G$-부분가군이고 $C = B/A = \mathbb{Z}/2\mathbb{Z}$입니다. $u : A \to B$는 포함 함수, $v : B \to C$는 표준 준동형입니다. $-1 + 2\mathbb{Z} = 1 + 2\mathbb{Z}$이므로 $C$의 작용은 자명하고 $C^G = C$는 원소가 둘입니다. 그런데 $B^G = \{0\}$이므로 $B^G \to C^G$는 전사가 아닙니다.
:::

:::counterexample[불변원이지만 노름 사상의 값이 아닌 것]
원소가 둘인 군 $G$가 $\mathbb{Z}$에 자명하게 작용하면 $\mathbb{Z}^G = \mathbb{Z}$이지만, (3)의 (iii)에 의해 $\operatorname{Nm}_G(a) = 2a$이므로 노름 사상의 값 전체는 $2\mathbb{Z}$입니다. 불변원 $1$은 값이 아닙니다.
:::

## 확인 질문

:::check[$G = \{e\}$이면 $A^G$, $I_GA$, $\operatorname{Nm}_G$는 무엇인가?]
$ea = a$이므로 $A^G = A$입니다. $ea - a = 0$이므로 $I_GA = \{0\}$이고, 합의 항이 하나이므로 $\operatorname{Nm}_G$는 항등함수입니다.
:::

:::check[원소가 $6$개인 군이 $\mathbb{Z}_4$에 자명하게 작용할 때 노름 사상의 핵과 상은?]
$\operatorname{Nm}_G([a]) = 6 \cdot [a] = [6a] = [2a]$입니다. 핵은 $\{[0], [2]\}$이고 상도 $\{[0], [2]\}$입니다. 작용이 자명하므로 $I_G\mathbb{Z}_4 = \{[0]\}$이고 불변원 전체는 $\mathbb{Z}_4$입니다. (3)의 (ii)의 두 포함이 모두 등식이 아닙니다.
:::
