---
title: 확대의 동치와 가운데 군의 동형
title_en: "Equivalence of Extensions versus Isomorphism of Groups"
aliases: [확대의 동치와 군의 동형, 확대의 류에 대한 자기동형의 작용, compatible automorphisms, equivalence versus isomorphism of group extensions]
kind: theorem
field: group-theory
msc: ["20J06", "20E22"]
level: undergrad
summary: 핵과 몫군의 자기동형 가운데 작용과 맞는 짝 전체는 2차 코호몰로지 군에 작용한다. 두 확대 사이에 핵을 핵으로 보내는 동형이 있는 것은 정확히 두 류가 한 궤도에 속할 때이다. 원소가 소수 p 개인 두 군의 확대에서는 류가 p 개이지만 가운데 군은 두 가지뿐이다.
requires: [group, g-module, extension-with-abelian-kernel, factor-set-of-an-extension, automorphism-group-of-a-group, external-direct-product, induced-maps-in-group-cohomology, orbit-of-an-action, group-action, prime-number, operations-on-extension-classes, extensions-of-a-finite-cyclic-group, order-divides-group-order, second-cohomology-classifies-extensions, groups-of-order-p-squared-classification, split-extension, first-isomorphism-theorem, homomorphism-through-a-quotient, commutator-pairing-of-a-central-extension, quaternion-group, dihedral-group]
proof: full
sources:
  - ref: mathlib4-group-cohomology
    loc: "GroupTheory/GroupExtension/Defs.lean:152–160 (Equiv); RepresentationTheory/Homological/GroupCohomology/Functoriality.lean:48–59 (cochainsMap), 181–196 (mapIso)"
    checked: original
    note: "출처의 Equiv 는 양 끝의 군에서 항등함수인 동형사상이다. (2)는 양 끝에서 자기동형 β, φ 를 허락한 것이다. 둘째 파일의 맞는 쌍에 대한 코사슬의 사상을 (φ⁻¹, β) 에 쓴 것이 (1)의 작용이다. mapIso 는 군의 동형과 가군의 동형이 코호몰로지의 동형을 준다는 것이고, (1)의 끝 문장에 해당한다."
  - ref: stacks-project-homology
    loc: "Extensions 절(Section 010I), Definition 010J, homology.tex:1262–1291"
    checked: original
    note: "출처는 아벨 범주에서 확대의 준동형을 양 끝이 항등 사상인 것으로 정한다. (2)는 군의 확대에서 양 끝에 자기동형 β, φ 를 허락한 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$Q$가 [[group|군]]이고 $A$가 [[g-module|Q-가군]]이라 하자. $Q$-가군 $A$에 의한 확대, 단면, 확대의 동치는 [[extension-with-abelian-kernel|아벨군을 핵으로 갖는 확대]]의 것이고, 확대의 류는 [[factor-set-of-an-extension|확대의 인자계]]의 (4)의 것이다. $\operatorname{Aut}(A)$와 $\operatorname{Aut}(Q)$는 [[automorphism-group-of-a-group|군의 자기동형군]]의 것이고, 그 직곱은 [[external-direct-product|두 군의 직곱]]의 것이다. $H^2(\varphi, u)$는 [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 것이고, 작용과 [[orbit-of-an-action|궤도]]는 [[group-action|군의 작용]]의 것이다. $\operatorname{Aut}(A) \times \operatorname{Aut}(Q)$의 원소 $(\beta, \varphi)$ 가운데 모든 $q \in Q$, $a \in A$에서
$$
\beta(qa) = \varphi(q)\,\beta(a)
$$
인 것 전체의 집합을 $\Gamma$로 쓰자. 다음이 성립한다.

1. ($H^2$ 위의 작용) $\Gamma$는 $\operatorname{Aut}(A) \times \operatorname{Aut}(Q)$의 부분군이다. $(\beta, \varphi) \in \Gamma$이면 $(\varphi^{-1}, \beta)$는 $(Q, A)$에서 $(Q, A)$로의 맞는 쌍이고,
   $$
   (\beta, \varphi) \cdot \xi = H^2(\varphi^{-1}, \beta)(\xi)
   $$
   는 $\Gamma$의 $H^2(Q, A)$ 위의 작용이다. $f \in Z^2(Q, A)$이면 $(\beta, \varphi) \cdot [f]$는 $(q, r)$을 $\beta\bigl(f(\varphi^{-1}(q), \varphi^{-1}(r))\bigr)$로 보내는 코사이클의 류이다. 각 $(\beta, \varphi)$에서 $\xi$를 $(\beta, \varphi) \cdot \xi$로 보내는 함수는 $H^2(Q, A)$의 자기동형이다.
2. (핵을 핵으로 보내는 동형) $(E, j, \pi)$와 $(E', j', \pi')$이 $Q$의 $Q$-가군 $A$에 의한 확대이고 둘 다 단면을 갖는다고 하자. $Q$가 유한군이면 단면은 언제나 있다.
   - (i) $\theta : E \to E'$이 동형사상이고 $\theta(j(A)) = j'(A)$이면 $\theta \circ j = j' \circ \beta$, $\pi' \circ \theta = \varphi \circ \pi$인 $(\beta, \varphi) \in \operatorname{Aut}(A) \times \operatorname{Aut}(Q)$가 정확히 하나 있고, $(\beta, \varphi) \in \Gamma$이다.
   - (ii) $(\beta, \varphi) \in \Gamma$일 때, $\theta \circ j = j' \circ \beta$, $\pi' \circ \theta = \varphi \circ \pi$인 준동형 $\theta : E \to E'$이 있는 것은 정확히 $(\beta, \varphi) \cdot [E] = [E']$일 때이다. 이런 $\theta$는 언제나 동형사상이다.
   - (iii) 따라서 $\theta(j(A)) = j'(A)$인 동형사상 $\theta : E \to E'$이 있는 것은 정확히 $[E]$와 $[E']$이 $\Gamma$의 한 궤도에 속할 때이다.
3. (원소가 소수 개인 경우) $p$가 [[prime-number|소수]]이고 $|Q| = |A| = p$이며 $A$가 자명한 $Q$-가군이라 하자.
   - (i) $|H^2(Q, A)| = p$이다. 따라서 $Q$의 $Q$-가군 $A$에 의한 확대 $p$개가 있어, 그런 모든 확대는 그 가운데 정확히 하나와 동치이다.
   - (ii) $[E] = 0$이면 $E \cong \mathbb{Z}_p \times \mathbb{Z}_p$이고 $[E] \ne 0$이면 $E \cong \mathbb{Z}_{p^2}$이다.
   - (iii) $[E] \ne 0$이고 $[E'] \ne 0$이면 $\theta(j(A)) = j'(A)$이고 $\pi' \circ \theta = \pi$인 동형사상 $\theta : E \to E'$이 있다. 따라서 $p \ge 3$이면 핵을 핵으로 보내는 동형이 있으면서 동치가 아닌 두 확대가 있다.
4. (군만으로는 핵이 정해지지 않는다) $\mathbb{Z}_2 \times \mathbb{Z}_4$의 두 부분군 $B_1 = \{([0], [0]), ([0], [2])\}$와 $B_2 = \{([0], [0]), ([1], [0])\}$은 둘 다 원소가 $2$개이고, 몫군은 $\mathbb{Z}_2 \times \mathbb{Z}_2$와 $\mathbb{Z}_4$로 동형이 아니다. 따라서 $\theta(B_1) = B_2$인 $\mathbb{Z}_2 \times \mathbb{Z}_4$의 자기동형 $\theta$는 없다.
:::

:::english
Let $Q$ be a group and let $A$ be a $Q$-module. Extensions by the $Q$-module $A$, sections and equivalence of extensions are those of the entry on extensions with abelian kernel, and the class of an extension is that of (4) of the entry on factor sets. $\operatorname{Aut}(A)$ and $\operatorname{Aut}(Q)$ are automorphism groups, and their direct product is that of two groups. $H^2(\varphi, u)$ is that of the entry on induced maps in group cohomology, and actions and orbits are those of the entries on group actions and orbits. Let $\Gamma$ be the set of all $(\beta, \varphi)$ in $\operatorname{Aut}(A) \times \operatorname{Aut}(Q)$ with
$$
\beta(qa) = \varphi(q)\,\beta(a)
$$
for all $q \in Q$, $a \in A$. The following hold.

1. (An action on $H^2$) $\Gamma$ is a subgroup of $\operatorname{Aut}(A) \times \operatorname{Aut}(Q)$. If $(\beta, \varphi) \in \Gamma$, then $(\varphi^{-1}, \beta)$ is a compatible pair from $(Q, A)$ to $(Q, A)$, and
   $$
   (\beta, \varphi) \cdot \xi = H^2(\varphi^{-1}, \beta)(\xi)
   $$
   is an action of $\Gamma$ on $H^2(Q, A)$. If $f \in Z^2(Q, A)$, then $(\beta, \varphi) \cdot [f]$ is the class of the cocycle sending $(q, r)$ to $\beta\bigl(f(\varphi^{-1}(q), \varphi^{-1}(r))\bigr)$. For each $(\beta, \varphi)$, the function sending $\xi$ to $(\beta, \varphi) \cdot \xi$ is an automorphism of $H^2(Q, A)$.
2. (Isomorphisms carrying kernel to kernel) Let $(E, j, \pi)$ and $(E', j', \pi')$ be extensions of $Q$ by the $Q$-module $A$, both having sections. Sections always exist if $Q$ is finite.
   - (i) If $\theta : E \to E'$ is an isomorphism with $\theta(j(A)) = j'(A)$, then there is exactly one $(\beta, \varphi) \in \operatorname{Aut}(A) \times \operatorname{Aut}(Q)$ with $\theta \circ j = j' \circ \beta$ and $\pi' \circ \theta = \varphi \circ \pi$, and $(\beta, \varphi) \in \Gamma$.
   - (ii) For $(\beta, \varphi) \in \Gamma$, a homomorphism $\theta : E \to E'$ with $\theta \circ j = j' \circ \beta$ and $\pi' \circ \theta = \varphi \circ \pi$ exists exactly when $(\beta, \varphi) \cdot [E] = [E']$. Such a $\theta$ is always an isomorphism.
   - (iii) Hence an isomorphism $\theta : E \to E'$ with $\theta(j(A)) = j'(A)$ exists exactly when $[E]$ and $[E']$ lie in one orbit of $\Gamma$.
3. (Prime order) Let $p$ be a prime, let $|Q| = |A| = p$, and let $A$ be a trivial $Q$-module.
   - (i) $|H^2(Q, A)| = p$. Hence there are $p$ extensions of $Q$ by the $Q$-module $A$ such that every such extension is equivalent to exactly one of them.
   - (ii) If $[E] = 0$ then $E \cong \mathbb{Z}_p \times \mathbb{Z}_p$, and if $[E] \ne 0$ then $E \cong \mathbb{Z}_{p^2}$.
   - (iii) If $[E] \ne 0$ and $[E'] \ne 0$, then there is an isomorphism $\theta : E \to E'$ with $\theta(j(A)) = j'(A)$ and $\pi' \circ \theta = \pi$. Hence for $p \ge 3$ there are two extensions that are not equivalent although an isomorphism carries kernel to kernel.
4. (The group alone does not determine the kernel) The two subgroups $B_1 = \{([0], [0]), ([0], [2])\}$ and $B_2 = \{([0], [0]), ([1], [0])\}$ of $\mathbb{Z}_2 \times \mathbb{Z}_4$ both have $2$ elements, and the quotient groups are isomorphic to $\mathbb{Z}_2 \times \mathbb{Z}_2$ and $\mathbb{Z}_4$, which are not isomorphic. Hence there is no automorphism $\theta$ of $\mathbb{Z}_2 \times \mathbb{Z}_4$ with $\theta(B_1) = B_2$.
:::

## 직관

확대를 가려내는 일과 군을 가려내는 일은 다릅니다. $H^2(Q, A)$는 양 끝을 못박아 둔 채 확대를 셉니다. 가운데 군만 알고 싶다면 $A$와 $Q$의 이름표를 바꾸어 붙인 것은 같은 것으로 보아야 합니다. 이름표를 바꾸는 방법이 $\Gamma$의 원소이고, 그래서 $H^2(Q, A)$의 원소가 아니라 $\Gamma$의 궤도를 보게 됩니다.

$\beta$와 $\varphi$를 아무렇게나 짝지을 수는 없습니다. $A$의 이름을 $\beta$로 바꾸면 작용의 모습도 바뀌는데, 그것이 $Q$의 이름을 $\varphi$로 바꾼 것과 맞아야 합니다. $\Gamma$를 정하는 등식이 그 조건입니다. 작용이 자명하면 아무 조건도 아니고 $\Gamma = \operatorname{Aut}(A) \times \operatorname{Aut}(Q)$입니다.

궤도가 말해 주는 것은 핵을 핵으로 보내는 동형이 있는지입니다. 가운데 군이 동형이기만 하면 한 궤도에 든다고는 말하지 않습니다. (4)는 한 군의 서로 동형인 두 부분군이 군의 자기동형으로 옮겨지지 않을 수 있음을 보여 줍니다.

## 증명

:::idea
핵을 핵으로 보내는 동형은 양 끝에 자기동형을 하나씩 준다. 양 끝의 자기동형을 정해 두면, 그것을 잇는 준동형이 있는지는 확대 사이의 준동형에 관한 류의 등식 $\beta_*[E] = \varphi^*[E']$으로 정해진다.
:::

:::hint
(2)의 (ii)는 [[operations-on-extension-classes|당긴 확대, 민 확대, 바에르 합]]의 (1)에 $u = \beta$를 넣고, 등식의 양변에 $\varphi^{-1}$이 유도하는 사상을 씌운다.
:::

:::hint
(3)은 [[extensions-of-a-finite-cyclic-group|유한 순환군의 확대]]의 (4)로 류를 $\mathbb{Z}_p$의 원소로 바꾸고, $t^p = j(c)$에서 $t$의 위수를 본다.
:::

:::proof
**(1)** $(i_A, i_Q) \in \Gamma$이다. $(\beta, \varphi), (\beta', \varphi') \in \Gamma$이면
$$
\begin{aligned}
\beta(\beta'(qa)) &= \beta(\varphi'(q)\,\beta'(a)) \\
&= \varphi(\varphi'(q))\,\beta(\beta'(a))
\end{aligned}
$$
이므로 곱도 $\Gamma$에 속한다. 또 $\beta\bigl(\varphi^{-1}(q)\,\beta^{-1}(a)\bigr) = q\,a$이므로 $\beta^{-1}(qa) = \varphi^{-1}(q)\,\beta^{-1}(a)$이고 $(\beta^{-1}, \varphi^{-1}) \in \Gamma$이다. 따라서 $\Gamma$는 부분군이다.

$\beta(\varphi^{-1}(q)a) = q\,\beta(a)$이므로 $(\varphi^{-1}, \beta)$는 $(Q, A)$에서 $(Q, A)$로의 맞는 쌍이다. 군 코호몰로지의 유도 사상의 (2)에 의해 $(i_A, i_Q)$는 항등함수로 작용하고
$$
\begin{aligned}
&H^2(\varphi^{-1}, \beta) \circ H^2(\varphi'^{-1}, \beta') \\
&\quad = H^2(\varphi'^{-1} \circ \varphi^{-1},\ \beta \circ \beta') \\
&\quad = H^2((\varphi \circ \varphi')^{-1},\ \beta \circ \beta')
\end{aligned}
$$
이므로 작용의 조건이 성립한다. 코사이클로 적은 식은 군 코호몰로지의 유도 사상의 (1)이고, 각 원소가 자기동형으로 작용하는 것은 같은 항목의 (4)이다.

**(2)** (i) $j'$이 단사이고 $\theta(j(A)) = j'(A)$이므로, 각 $a \in A$에 대하여 $\theta(j(a)) = j'(b)$인 $b \in A$가 정확히 하나 있다. $\beta(a) = b$로 두면 $\beta$는 $\theta \circ j = j' \circ \beta$인 하나뿐인 함수이고, 단사인 준동형이며 $\theta(j(A)) = j'(A)$이므로 전사이다. $x, y \in E$라 하자. $\pi(x) = \pi(y)$라는 것은 $x^{-1}y \in j(A)$라는 것과 같다. $\theta$가 전단사이고 $\theta(j(A)) = j'(A)$이므로 이것은 $\theta(x)^{-1}\theta(y) \in j'(A)$와 같고, 곧 $\pi'(\theta(x)) = \pi'(\theta(y))$와 같다. $\pi$가 전사이므로 $\varphi(\pi(x)) = \pi'(\theta(x))$인 함수 $\varphi : Q \to Q$가 정확히 하나 있고, 이것은 단사이다. $\pi$와 $\pi' \circ \theta$가 전사인 준동형이므로 $\varphi$도 전사인 준동형이다. 끝으로 $x \in E$, $a \in A$이면
$$
\begin{aligned}
j'\bigl(\beta(\pi(x)a)\bigr) &= \theta\bigl(x\,j(a)\,x^{-1}\bigr) \\
&= \theta(x)\,j'(\beta(a))\,\theta(x)^{-1} \\
&= j'\bigl(\varphi(\pi(x))\,\beta(a)\bigr)
\end{aligned}
$$
이므로 $(\beta, \varphi) \in \Gamma$이다.

(ii) $(\beta, \varphi) \in \Gamma$이므로 $\beta : A \to \varphi^*A$는 $Q$-준동형이다. 당긴 확대, 민 확대, 바에르 합의 (1)에 의해 이런 준동형 $\theta$가 있는 것은 정확히 $H^2(Q, \varphi^*A)$에서 $\beta_*[E] = \varphi^*[E']$일 때이다. 군 코호몰로지의 유도 사상의 (4)에 의해 $\varphi^* = H^2(\varphi, i_A)$는 동형사상이고 그 역함수는 $H^2(\varphi^{-1}, i_A)$이다. 이것을 양변에 씌우면 같은 항목의 (2)에 의해 등식은
$$
\begin{aligned}
[E'] &= H^2(\varphi^{-1}, i_A)\bigl(H^2(i_Q, \beta)([E])\bigr) \\
&= H^2(\varphi^{-1}, \beta)([E])
\end{aligned}
$$
와 같다.

$\theta$가 이런 준동형이라 하자. $\theta(x) = e$이면 $\varphi(\pi(x)) = e$이므로 $\pi(x) = e$이고 $x = j(a)$이다. $j'(\beta(a)) = e$이므로 $a = 0$이고 $x = e$이다. $y \in E'$이면 $\varphi(\pi(x)) = \pi'(y)$인 $x \in E$가 있고, $y = j'(b)\theta(x)$인 $b \in A$가 있으며, $b = \beta(a)$인 $a$를 잡으면 $y = \theta(j(a)x)$이다. 따라서 $\theta$는 동형사상이다.

(iii) $\theta$가 (ii)의 준동형이면 $\theta(j(A)) = j'(\beta(A)) = j'(A)$이다. 따라서 (i)과 (ii)에 의해, $\theta(j(A)) = j'(A)$인 동형사상이 있는 것은 정확히 $(\beta, \varphi) \cdot [E] = [E']$인 $(\beta, \varphi) \in \Gamma$가 있을 때이다.

**(3)** [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)와 (3)에 의해 $Q$는 순환군이고 모든 $a \in A$에서 $p \cdot a = 0$이다. $Q$의 생성원 $\sigma$를 하나 잡자.

(i) 유한 순환군의 확대의 (6)에 의해 $H^2(Q, A) \cong A/pA = A/\{0\}$이고 원소가 $p$개이다. 둘째 문장은 [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (5)이다.

(ii) $\pi(t) = \sigma$인 $t \in E$를 잡고 $t^p = j(c)$라 하자. 유한 순환군의 확대의 (4)에 의해 $[E] = 0$인 것은 정확히 $c \in \operatorname{Nm}_Q(A) = pA = \{0\}$일 때이다. [[split-extension|군의 짧은 완전열과 갈라짐]]의 (1)에 의해 $|E| = p^2$이다. $c \ne 0$이면 $t^p \ne e$이고 $t^{p^2} = j(p \cdot c) = e$이므로 $\operatorname{ord}(t)$는 $p^2$의 약수이면서 $p$의 약수가 아니다. 따라서 $\operatorname{ord}(t) = p^2$이고 $E$는 순환군이며, [[groups-of-order-p-squared-classification|위수 p²인 군의 분류]]의 (1)에 의해 $E \cong \mathbb{Z}_{p^2}$이다. $c = 0$이면 2차 코호몰로지와 확대의 분류의 (3)에 의해 $E$는 $A \rtimes Q$와 동형이고, 작용이 자명하므로 $(a, x)^p = (p \cdot a, x^p) = (0, e)$이다. 위수가 $p^2$인 원소가 없으므로 $E$는 순환군이 아니고, 같은 (1)에 의해 $E \cong \mathbb{Z}_p \times \mathbb{Z}_p$이다.

(iii) (ii)처럼 $c$를, $(E', j', \pi')$에서 $\pi'(t') = \sigma$, $t'^p = j'(c')$인 $c'$을 잡으면 $c \ne 0$, $c' \ne 0$이다. $c$는 $A$의 생성원이므로 $c' = k \cdot c$인 정수 $k$가 있고 $p \nmid k$이다. $\beta(a) = k \cdot a$는 $A$에서 $A$로의 준동형이고, $k \cdot a = 0$이면 $p \nmid k$이고 $\operatorname{ord}(a)$는 $1$이나 $p$이므로 $a = 0$이다. $A$가 유한집합이므로 $\beta \in \operatorname{Aut}(A)$이다. 작용이 자명하므로 $(\beta, i_Q) \in \Gamma$이고, $\beta \circ \gamma_c = \gamma_{k \cdot c}$이므로
$$
(\beta, i_Q) \cdot [E] = [\gamma_{c'}] = [E']
$$
이다. (2)의 (ii)에 의해 구하는 동형사상이 있다. $p \ge 3$이면 $0$이 아닌 류가 $p - 1 \ge 2$개 있으므로 류가 서로 다른 두 확대가 있고, 2차 코호몰로지와 확대의 분류의 (1)에 의해 둘은 동치가 아니다.

**(4)** $x$, $y$가 정수일 때 $([x], [y]) \in \mathbb{Z}_2 \times \mathbb{Z}_4$를 $([x], [y]) \in \mathbb{Z}_2 \times \mathbb{Z}_2$로 보내는 함수는 $2 \mid 4$이므로 정해지고, 전사인 준동형이고 핵이 $B_1$이다. $([x], [y])$를 $[y]$로 보내는 $\mathbb{Z}_2 \times \mathbb{Z}_4 \to \mathbb{Z}_4$는 전사인 준동형이고 핵이 $B_2$이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 두 몫군은 $\mathbb{Z}_2 \times \mathbb{Z}_2$와 $\mathbb{Z}_4$와 동형이고, 위수 p²인 군의 분류의 (3)에 의해 이 둘은 동형이 아니다. $\theta(B_1) = B_2$인 자기동형 $\theta$가 있으면 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (4)를 $\theta$와 $\theta^{-1}$에 써서 서로 역함수인 두 준동형을 얻으므로 두 몫군이 동형이 되어 모순이다.
:::

## 예시와 반례

:::example[몫과 핵이 모두 원소가 넷인 순환군인 경우]
$Q = \langle \sigma \rangle$가 원소가 $4$개인 순환군이고 $A = \mathbb{Z}_4$에 자명하게 작용하면, 유한 순환군의 확대의 (6)에 의해 $H^2(Q, A)$의 원소는 $c \in \mathbb{Z}_4$에 대한 $[\gamma_c]$로 $4$개입니다. $\beta(a) = -a$이면 $(\beta, i_Q) \cdot [\gamma_c] = [\gamma_{-c}]$이므로 $[\gamma_{[1]}]$과 $[\gamma_{[3]}]$은 한 궤도에 있습니다.

세 류 $[\gamma_{[0]}]$, $[\gamma_{[1]}]$, $[\gamma_{[2]}]$는 서로 다른 궤도에 있습니다. [[commutator-pairing-of-a-central-extension|중심 확대의 교환자 쌍]]의 (2)에 의해 $c_E$의 값은 모두 $c_E(\sigma, \sigma) = 0$의 배수이므로 가운데 군은 모두 아벨군이고, $\pi(t) = \sigma$, $t^4 = j(c)$인 $t$를 보면 원소의 위수의 최댓값이 서로 다르기 때문입니다. $c = [0]$이면 $A \times Q$이고 모든 원소의 $4$제곱이 $e$입니다. $c = [2]$이면 $t$의 위수가 $8$이고 모든 원소의 $8$제곱이 $e$입니다. $c = [1]$이면 $t$의 위수가 $16$입니다. 따라서 궤도는 $3$개이고, 동치로 세면 $4$가지인 확대가 가운데 군으로는 $3$가지입니다.
:::

:::example[원소가 여덟인 두 군]
$Q = \{e, \sigma\}$가 $\mathbb{Z}_4$에 $\sigma a = -a$로 작용할 때 $H^2(Q, \mathbb{Z}_4)$의 두 원소는 [[dihedral-group|이면체군]] $D_4$와 [[quaternion-group|사원수군]] $Q_8$에 해당합니다. $D_4$와 $Q_8$은 동형이 아니므로 두 류는 $\Gamma$의 서로 다른 궤도에 있습니다. 여기서는 $\Gamma$의 모든 원소가 $H^2(Q, \mathbb{Z}_4)$를 움직이지 않습니다. 자기동형은 $0$을 $0$으로 보내고 $0$이 아닌 원소는 하나뿐이기 때문입니다.
:::

:::counterexample[작용과 맞지 않는 짝]
$Q = \{e, \sigma\} \times \{e, \tau\}$가 $A = \mathbb{Z}_4$에 $(\sigma, e)a = -a$, $(e, \tau)a = a$로 작용한다고 합시다. $\varphi$가 $Q$의 두 성분을 맞바꾸는 자기동형, 곧 $(\sigma, e)$를 $(e, \tau)$로, $(e, \tau)$를 $(\sigma, e)$로 보내는 것이면, 어떤 $\beta \in \operatorname{Aut}(A)$에서도 $(\beta, \varphi) \notin \Gamma$입니다. $\Gamma$에 속한다면 $\beta(-a) = \varphi((\sigma, e))\beta(a) = \beta(a)$이므로 모든 $a$에서 $-a = a$가 되기 때문입니다.
:::

## 확인 질문

:::check[$p = 2$이면 (3)에서 동치와 가운데 군의 동형은 같은 말인가?]
그렇습니다. 류가 $2$개이고, $0$이면 $\mathbb{Z}_2 \times \mathbb{Z}_2$, $0$이 아니면 $\mathbb{Z}_4$이므로 류가 다르면 가운데 군도 다릅니다. $p \ge 3$이면 류는 $p$개인데 군은 두 가지입니다.
:::

:::check[류가 $0$인 확대와 $0$이 아닌 확대가 $\Gamma$의 한 궤도에 들 수 있는가?]
들 수 없습니다. (1)에 의해 $\Gamma$의 원소는 자기동형으로 작용하므로 $0$을 $0$으로 보냅니다. $\{0\}$은 언제나 그 자체로 궤도입니다.
:::
