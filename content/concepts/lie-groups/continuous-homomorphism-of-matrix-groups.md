---
title: 행렬군의 연속 준동형
title_en: Continuous Homomorphisms of Matrix Groups
aliases: [연속 준동형, 행렬군의 동형, 행렬군의 동형사상, continuous homomorphism, isomorphism of matrix groups, Lie group homomorphism]
kind: definition
field: lie-groups
msc: ["22E15", "22A05"]
level: undergrad
summary: 닫힌 행렬군 사이의 연속인 군 준동형과, 역함수도 연속인 행렬군의 동형사상을 정의한다. 단위행렬에서만 연속이면 충분하다는 것, 핵이 닫힌 행렬군이라는 것, 콤팩트한 군에서 상이 닫힌 행렬군이고 전단사인 연속 준동형이 동형사상이라는 것, 핵을 지나 나뉘는 준동형도 연속이라는 것을 보인다.
requires: [closed-matrix-group, matrix-space-metric, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, normal-subgroup, continuous-map, continuity-criteria, composition-of-continuous-maps, subspace-and-continuity, subspace-topology, homeomorphism, closed-subset-of-compact, continuous-image-of-compact, compactness-of-matrix-groups, metric-space-is-hausdorff, special-linear-group, realification-of-complex-matrices, matrix-over-a-ring, matrix-product-over-a-ring, special-unitary-group, rotation-group, conjugation-by-unit-quaternions, su2-to-so3, matrix-group-examples, natural-logarithm, sqrt2-is-irrational, addition-law-of-complex-exponential, continuity-of-complex-exponential]
sources:
  - ref: hall-groups-and-representations
    loc: "1장 Groups, 4.1소절 Examples 와 5절 Exercises, 연습문제 7, p.6; 2장 Matrix Lie Groups, 6절 Homomorphisms and Isomorphisms, Definition 2.13과 그 다음 두 문단, p.19; 6.1소절 Example: SU(2) and SO(3), p.20; 8절 Exercises, 연습문제 1, p.22; 3장 Lie Algebras and the Exponential Mapping, 10절 Exercises, 연습문제 10, p.51"
    checked: original
    note: "Definition 2.13 은 연속인 군 준동형을 'Lie group homomorphism', 전단사이고 역함수도 연속인 것을 'Lie group isomorphism' 이라 부른다. 이 항목은 리 군이라는 말을 정의하지 않으므로 행렬군의 연속 준동형, 행렬군의 동형사상이라 한다. 다음 문단은 연속이라는 조건을 기술적인 것으로 여기라고 하면서, 연속이 아닌 준동형의 예를 드는 것이 아주 어렵다고 적는다. 6.1소절은 SU(2) 에서 SO(3) 로 가는 둘 대 하나인 준동형을 만든다((5)의 (iv)). 3장 연습문제 10 의 덧붙임은 SO(3) 이 SU(2)/{I, −I} 와 동형이라고 적는다. 1장 4.1소절의 예에는 자명한 준동형과 항등함수, 핵이 SL(n; ℝ) 인 행렬식이 있고((3)의 (i), (5)의 (i)), 1장 연습문제 7 은 h 를 ghg⁻¹ 로 보내는 것이 군의 자기동형임을 묻는다((3)의 (iv)와 관련된다). 반례 '상이 닫힌 행렬군이 아닌 연속 준동형' 의 상은 연습문제 1 의 군과 같은 꼴이다."
  - ref: gorodnik-lie-groups
    loc: "1.3절 Lie-group homomorphisms, Theorem 1.12 의 첫 문장, p.10"
    checked: original
    note: "출처도 닫힌 행렬군 사이의 연속인 준동형을 다룬다. 핵과 상에 관한 진술은 이 정리에 없다."
  - ref: etingof-lie-groups
    loc: "3.2절 Coverings of Lie groups, Exercise 3.9, p.24; 3.3절 Closed Lie subgroups, Example 3.14 의 2, p.25; 4.2절 Lie subgroups, Example 4.6 의 1 과 Proposition 4.7, p.28"
    checked: original
    note: "리 군의 준동형의 핵은 닫힌 정규 리 부분군이고, 상은 리 부분군이며 그것이 닫힌 것은 정확히 매장된 부분다양체일 때라는 명제이다. (2)와 (4)의 (i)에 해당하는 부분이 있다. 출처는 뒤의 절에서 증명한다. 이 항목은 다양체를 쓰지 않고 콤팩트한 군의 상만 다룬다. Exercise 3.9 는 SU(2) 에서 SO(3) 로 가는 전사 준동형과 그 핵이다((5)의 (iv)). Example 3.14 의 2 와 Example 4.6 의 1 은 x 를 (e^{ix}, e^{ix√2}) 로 보내는 준동형의 상이 닫힌 리 부분군이 아니라는 예로, 반례 '상이 닫힌 행렬군이 아닌 연속 준동형' 의 상과 같은 꼴이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$와 $F'$은 각각 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$, $m$은 자연수이다. $G$는 $F$ 위의 $n \times n$ [[closed-matrix-group|닫힌 행렬군]], $H$는 $F'$ 위의 $m \times m$ 닫힌 행렬군이다. 두 군에는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 거리를 제한한 거리와 그 위상을 준다. $F$와 $F'$, $n$과 $m$은 달라도 된다. 준동형은 [[group-homomorphism|군 준동형]], 핵 $\operatorname{Ker} \varphi$는 [[homomorphism-kernel-and-image|준동형의 핵과 상]], 연속은 [[continuous-map|위상공간 사이의 연속함수]], 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이다.

**연속 준동형.** 함수 $\varphi : G \to H$가 군 준동형이고 연속일 때 $\varphi$를 (행렬군의) **연속 준동형**(continuous homomorphism)이라 한다.

**행렬군의 동형사상.** 연속 준동형 $\varphi : G \to H$가 전단사이고 역함수 $\varphi^{-1} : H \to G$도 연속일 때 $\varphi$를 **행렬군의 동형사상**(isomorphism of matrix groups)이라 한다. 곧 $\varphi$가 [[group-isomorphism|군의 동형사상]]이면서 위상동형사상이라는 말이다. $G$에서 $H$로의 행렬군의 동형사상이 있을 때 $G$와 $H$가 **행렬군으로서 동형**이라 한다.

다음이 성립한다.

1. (한 점에서의 연속) 군 준동형 $\varphi : G \to H$가 $I_n$에서 연속이면 $\varphi$는 연속이다.
2. (핵) $\varphi : G \to H$가 연속 준동형이면 $\operatorname{Ker} \varphi$는 $F$ 위의 닫힌 행렬군이고 $G$의 [[normal-subgroup|정규부분군]]이다.
3. (만드는 법) $K$도 닫힌 행렬군이고 $\varphi : G \to H$, $\psi : H \to K$가 연속 준동형이라 하자.
   - (i) $\psi \circ \varphi : G \to K$는 연속 준동형이다. 항등함수 $i_G$와 자명한 준동형 $G \to H$는 연속 준동형이다.
   - (ii) $\varphi$와 $\psi$가 행렬군의 동형사상이면 $\psi \circ \varphi$와 $\varphi^{-1}$도 행렬군의 동형사상이다.
   - (iii) $G_1 \subseteq G$와 $H_1 \subseteq H$가 닫힌 행렬군이고 모든 $A \in G_1$에서 $\varphi(A) \in H_1$이면, $\varphi$를 $G_1$로 제한하고 공역을 $H_1$로 둔 함수 $G_1 \to H_1$은 연속 준동형이다. 특히 포함 함수 $G_1 \to G$는 연속 준동형이다.
   - (iv) $P \in GL_n(F)$이면 $A$에서의 값이 $PAP^{-1}$인 함수 $G \to PGP^{-1}$은 행렬군의 동형사상이다.
4. (콤팩트한 군에서 나가는 준동형) $G$가 콤팩트이고 $\varphi : G \to H$가 연속 준동형이라 하자.
   - (i) $G_1 \subseteq G$가 닫힌 행렬군이면 $\varphi(G_1)$은 콤팩트이고 $F'$ 위의 닫힌 행렬군이다. 특히 상 $\varphi(G)$가 그렇다.
   - (ii) $\varphi$가 전단사이면 $\varphi$는 행렬군의 동형사상이다. $\varphi$가 단사이면 $\varphi$를 $G$에서 $\varphi(G)$로의 함수로 본 것은 행렬군의 동형사상이다.
   - (iii) (나뉘는 준동형) $\varphi$가 전사이고, $K$가 닫힌 행렬군이며 $\psi : G \to K$가 $\operatorname{Ker} \varphi \subseteq \operatorname{Ker} \psi$인 연속 준동형이라 하자. 그러면 $\psi = \overline{\psi} \circ \varphi$인 함수 $\overline{\psi} : H \to K$가 정확히 하나 있고, $\overline{\psi}$는 연속 준동형이다.
5. (예)
   - (i) $A$에서의 값이 $1 \times 1$ 행렬 $(\det A)$인 함수 $G \to GL_1(F)$는 연속 준동형이다.
   - (ii) $F = \mathbb{C}$이면 [[realification-of-complex-matrices|복소 행렬을 실행렬로 옮기기]]의 $\mathsf{R}_n$을 제한한 $G \to \mathsf{R}_n(G)$는 행렬군의 동형사상이다. $F = \mathbb{R}$이면 $A$에서의 값이 [[matrix-over-a-ring|환 위의 행렬]]의 $\iota(A)$인 함수 $G \to \iota(G)$는 행렬군의 동형사상이다.
   - (iii) $\mathsf{R}_1$을 제한한 함수 $\operatorname{U}(1) \to \operatorname{SO}(2)$는 행렬군의 동형사상이다. $\operatorname{U}(1)$은 [[special-unitary-group|유니터리 군과 특수 유니터리 군]], $\operatorname{SO}(2)$는 [[rotation-group|직교군과 회전군]]의 것이다.
   - (iv) [[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]의 $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$은 전사인 연속 준동형이고 핵은 $\{I_2, -I_2\}$이다. 단사가 아니므로 행렬군의 동형사상이 아니다.
:::

:::english
Let each of $F$ and $F'$ be $\mathbb{R}$ or $\mathbb{C}$ and let $n$, $m$ be natural numbers. Let $G$ be an $n \times n$ closed matrix group over $F$ and let $H$ be an $m \times m$ closed matrix group over $F'$, both with the metric restricted from the matrix space and its topology. The fields and the sizes may differ.

**Continuous homomorphisms.** A function $\varphi : G \to H$ is a **continuous homomorphism** (of matrix groups) if it is a group homomorphism and is continuous.

**Isomorphisms of matrix groups.** A continuous homomorphism $\varphi : G \to H$ is an **isomorphism of matrix groups** if it is bijective and its inverse function $\varphi^{-1} : H \to G$ is also continuous; that is, $\varphi$ is both a group isomorphism and a homeomorphism. If there is such a map from $G$ to $H$, then $G$ and $H$ are **isomorphic as matrix groups**.

The following hold.

1. (Continuity at one point) If a group homomorphism $\varphi : G \to H$ is continuous at $I_n$, then $\varphi$ is continuous.
2. (Kernel) If $\varphi : G \to H$ is a continuous homomorphism, then $\operatorname{Ker} \varphi$ is a closed matrix group over $F$ and a normal subgroup of $G$.
3. (Constructions) Let $K$ be another closed matrix group and let $\varphi : G \to H$ and $\psi : H \to K$ be continuous homomorphisms.
   - (i) $\psi \circ \varphi : G \to K$ is a continuous homomorphism. The identity function $i_G$ and the trivial homomorphism $G \to H$ are continuous homomorphisms.
   - (ii) If $\varphi$ and $\psi$ are isomorphisms of matrix groups, then so are $\psi \circ \varphi$ and $\varphi^{-1}$.
   - (iii) If $G_1 \subseteq G$ and $H_1 \subseteq H$ are closed matrix groups and $\varphi(A) \in H_1$ for every $A \in G_1$, then $\varphi$ restricted to $G_1$, with codomain $H_1$, is a continuous homomorphism $G_1 \to H_1$. In particular the inclusion $G_1 \to G$ is a continuous homomorphism.
   - (iv) If $P \in GL_n(F)$, the function $G \to PGP^{-1}$ with value $PAP^{-1}$ at $A$ is an isomorphism of matrix groups.
4. (Homomorphisms out of a compact group) Let $G$ be compact and let $\varphi : G \to H$ be a continuous homomorphism.
   - (i) If $G_1 \subseteq G$ is a closed matrix group, then $\varphi(G_1)$ is compact and is a closed matrix group over $F'$. In particular this holds for the image $\varphi(G)$.
   - (ii) If $\varphi$ is bijective, then $\varphi$ is an isomorphism of matrix groups. If $\varphi$ is injective, then $\varphi$ regarded as a function from $G$ to $\varphi(G)$ is an isomorphism of matrix groups.
   - (iii) (Factoring) Let $\varphi$ be surjective, let $K$ be a closed matrix group and let $\psi : G \to K$ be a continuous homomorphism with $\operatorname{Ker} \varphi \subseteq \operatorname{Ker} \psi$. Then there is exactly one function $\overline{\psi} : H \to K$ with $\psi = \overline{\psi} \circ \varphi$, and $\overline{\psi}$ is a continuous homomorphism.
5. (Examples)
   - (i) The function $G \to GL_1(F)$ whose value at $A$ is the $1 \times 1$ matrix $(\det A)$ is a continuous homomorphism.
   - (ii) If $F = \mathbb{C}$, the restriction $G \to \mathsf{R}_n(G)$ of $\mathsf{R}_n$ is an isomorphism of matrix groups. If $F = \mathbb{R}$, the function $G \to \iota(G)$ with value $\iota(A)$ at $A$ is an isomorphism of matrix groups.
   - (iii) The restriction $\operatorname{U}(1) \to \operatorname{SO}(2)$ of $\mathsf{R}_1$ is an isomorphism of matrix groups.
   - (iv) The map $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$ is a surjective continuous homomorphism with kernel $\{I_2, -I_2\}$. Since it is not injective, it is not an isomorphism of matrix groups.
:::

## 직관

시계의 시침과, 시계 옆에 놓인 자동차 바퀴를 떠올려 보세요. 시침을 돌리면 바퀴가 따라 돌도록 톱니로 이어 두었다고 합시다. "두 번 이어 돌린 것에는 두 번 이어 돌린 것이 대응한다"가 준동형이고, "조금 돌리면 조금 돈다"가 연속입니다. 행렬군은 군이면서 거리가 있는 공간이므로 둘 사이의 함수에도 두 가지를 모두 요구합니다.

(1)은 두 요구가 서로 돕는다는 것을 보여 줍니다. 준동형은 단위행렬 근처에서 하는 일을 다른 곳으로 그대로 옮겨서 하므로, 단위행렬에서만 튀지 않으면 어디서도 튀지 않습니다.

동형사상의 정의에는 역함수의 연속도 들어 있습니다. $G$가 콤팩트하면 (4)의 (ii)에 의해 이것은 따로 확인하지 않아도 됩니다. (4)의 (iii)은 $\varphi$가 같은 값을 주는 두 원소에 $\psi$도 같은 값을 줄 때 $\psi$가 $\varphi$를 거쳐 간다는 것입니다. $\operatorname{SU}(2)$에서 정의된 준동형 가운데 어느 것이 $\operatorname{SO}(3)$에서 정의된 것인지를 가를 때 쓸 수 있습니다.

## 성질의 증명

:::proof
"군의 ($n$)"은 [[closed-matrix-group|닫힌 행렬군]]의 번호이다.

**(1)의 증명.** $P \in G$라 하자. 모든 $A \in G$에서 $\varphi(A) = \varphi(P)\varphi(P^{-1}A)$이다. $A$에서의 값이 $P^{-1}A$인 함수 $G \to G$는 연속이고 $P$를 $I_n$으로 보내며, $B$에서의 값이 $\varphi(P)B$인 함수 $H \to H$는 연속이다(군의 (5)의 (ii)). $\varphi$는 $I_n$에서 연속이므로, 세 함수의 합성인 $\varphi$는 $P$에서 연속이다([[composition-of-continuous-maps|연속함수의 합성]]의 (2)). 모든 점에서 연속인 함수는 연속이다([[continuity-criteria|연속의 판정]]의 (2)).

**(2)의 증명.** $\{I_m\}$은 닫힌 행렬군이므로(군의 (2)) $GL_m(F')$에서 닫혀 있고, 따라서 $H$에서도 닫혀 있다([[subspace-topology]]의 (2)). 연속함수에 의한 닫힌집합의 역상 $\operatorname{Ker} \varphi$는 $G$에서 닫힌집합이다(연속의 판정의 (1)). $\operatorname{Ker} \varphi$는 $G$의 부분군이므로([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (1)) 군의 (3)의 (ii)에 의해 닫힌 행렬군이다. 정규부분군인 것은 [[normal-subgroup|정규부분군]]의 (4)이다.

**(3)의 증명.** (i) 준동형의 합성, 항등함수, 자명한 준동형은 준동형이고([[group-homomorphism|군 준동형]]의 (4)), 연속함수의 합성, 항등함수, 상수함수는 연속이다(연속함수의 합성의 (1), [[continuous-map|위상공간 사이의 연속함수]]의 (1), (2)).

(ii) 군의 동형사상의 합성과 역함수는 군의 동형사상이고([[group-isomorphism|군의 동형]]의 (1), (2)), 위상동형사상의 합성과 역함수는 위상동형사상이다([[homeomorphism|위상동형사상]]의 (3)).

(iii) $G_1$은 $G$에 포함되는 군이고 연산이 같으므로 $G$의 부분군이며, $H_1$도 $H$의 부분군이다. 제한하고 공역을 줄인 함수는 준동형이고(군 준동형의 (5)), 연속함수를 제한하고 공역을 줄인 것은 연속이다([[subspace-and-continuity|부분공간 위상과 연속]]의 (2), (3)의 (i)). $\varphi = i_G$, $H_1 = G$로 두면 포함 함수이다.

(iv) $PGP^{-1}$은 닫힌 행렬군이다(군의 (3)의 (iii)). $A$에서의 값이 $PAP^{-1}$인 함수 $GL_n(F) \to GL_n(F)$는 위상동형사상이고(군의 (5)의 (ii)) $(PAP^{-1})(PBP^{-1}) = PABP^{-1}$이므로 준동형이다. 그 역함수는 $B$에서의 값이 $P^{-1}BP$인 함수이다. 두 함수를 $G$와 $PGP^{-1}$로 제한하면 (iii)에 의해 연속 준동형이고 서로 역함수이다.

**(4)의 증명.** (i) $G_1$은 $GL_n(F)$에서 닫혀 있으므로 $G$에서도 닫혀 있고, 콤팩트 공간의 닫힌집합이므로 콤팩트이다([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (1)). 그 연속 상 $\varphi(G_1)$은 콤팩트이고([[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (1)) $H$의 부분군이므로(준동형의 핵과 상의 (4)) $GL_m(F')$의 부분군이다. 콤팩트인 부분군은 닫힌 행렬군이다([[compactness-of-matrix-groups|행렬군의 콤팩트성]]의 (1)).

(ii) $H$는 거리공간이므로 하우스도르프 공간이다([[metric-space-is-hausdorff|거리공간과 하우스도르프 공간]]의 (1)). 콤팩트 공간의 연속 상의 (3)의 (i)에 의해 콤팩트 공간에서 하우스도르프 공간으로 가는 연속인 전단사는 위상동형사상이다. $\varphi$가 단사이면 (i)에 의해 $\varphi(G)$가 닫힌 행렬군이므로 (3)의 (iii)으로 공역을 줄인 $\varphi : G \to \varphi(G)$에 이것을 쓴다.

(iii) $\varphi$가 전사이므로 $B \in H$마다 $\varphi(A) = B$인 $A \in G$가 있다. $\varphi(A) = \varphi(A')$이면 $A^{-1}A' \in \operatorname{Ker} \varphi \subseteq \operatorname{Ker} \psi$이므로 $\psi(A) = \psi(A')$이다(준동형의 핵과 상의 (2)). 따라서 $\overline{\psi} = \{(\varphi(A), \psi(A)) : A \in G\}$는 $H$에서 $K$로의 함수이고 $\psi = \overline{\psi} \circ \varphi$이다. $\varphi$가 전사이므로 이런 함수는 이것뿐이다. $A, A' \in G$이면
$$
\begin{aligned}
&\overline{\psi}(\varphi(A)\varphi(A')) = \overline{\psi}(\varphi(AA')) \\
&\quad = \psi(AA') = \psi(A)\psi(A')
\end{aligned}
$$
이므로 $\overline{\psi}$는 준동형이다.

$C$가 $K$의 닫힌집합이라 하자. $\psi^{-1}(C)$는 $G$의 닫힌집합이다. $\varphi$는 콤팩트 공간에서 하우스도르프 공간으로 가는 연속함수이므로 닫힌 사상이고(콤팩트 공간의 연속 상의 (2)), $\varphi(\psi^{-1}(C))$는 $H$의 닫힌집합이다. 이 집합은 $\overline{\psi}^{-1}(C)$이다. $\psi(A) \in C$이면 $\overline{\psi}(\varphi(A)) = \psi(A) \in C$이고, 거꾸로 $\overline{\psi}(B) \in C$이면 $B = \varphi(A)$인 $A$에 대하여 $\psi(A) = \overline{\psi}(B) \in C$이기 때문이다. 연속의 판정의 (1)에 의해 $\overline{\psi}$는 연속이다.

**(5)의 증명.** (i) $A$에서의 값이 $\det A$인 함수는 $GL_n(F)$에서 $F^{\times}$로의 준동형이고([[special-linear-group|특수선형군]]의 (2)) 연속이다([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)). $(a)(b) = (ab)$이고, $1 \times 1$ 행렬을 값으로 하는 함수는 그 성분이 연속이면 연속이다(같은 항목의 (3)의 (ii)).

(ii) 군의 (4)와 (6)이다.

(iii) [[special-unitary-group|유니터리 군과 특수 유니터리 군]]의 (3)의 함수의 역함수에 [[rotation-group|직교군과 회전군]]의 (4)의 (i)의 함수를 합성한 것은 $(a + bi)$를 $\begin{pmatrix} a & -b \\ b & a \end{pmatrix} = \mathsf{R}_1((a + bi))$로 보낸다. 두 함수가 모두 군의 동형사상이면서 위상동형사상이다.

(iv) [[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]의 (5)와 [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (2), (3)이다.
:::

## 예시와 반례

:::example[행렬식으로 유니터리 군에서 원으로]
(5)의 (i)에서 $G = \operatorname{U}(n)$으로 두고 (3)의 (iii)으로 공역을 줄이면 $\operatorname{U}(n)$에서 $\operatorname{U}(1)$로의 연속 준동형을 얻습니다. 핵은 $\operatorname{SU}(n)$이고, (2)는 $\operatorname{SU}(n)$이 닫힌 행렬군이라는 것을 다시 알려 줍니다.
:::

:::example[크기가 다른 두 군의 동형]
$A \in GL_n(F)$에 $\begin{pmatrix} A & 0 \\ 0 & 1 \end{pmatrix}$을 대응시키는 함수는 $GL_n(F)$에서 이런 행렬 전체의 군으로의 행렬군의 동형사상입니다. 이런 행렬의 곱은 왼쪽 위의 자리끼리 곱한 것이고, 이런 행렬 전체는 정해진 자리의 성분이 $0$이나 $1$이라는 조건으로 정해지므로 $GL_{n+1}(F)$에서 닫혀 있습니다. 함수와 그 역함수의 성분은 모두 성분이거나 상수라서 연속입니다. 행렬군으로서 동형인 두 군은 행렬의 크기가 같을 필요가 없습니다.
:::

:::counterexample[준동형이 아닌 연속함수]
$A$에서의 값이 [[matrix-product-over-a-ring|전치행렬]] $A^T$인 함수 $GL_2(\mathbb{R}) \to GL_2(\mathbb{R})$는 연속이고 역함수(자기 자신)도 연속이지만 준동형이 아닙니다. $(AB)^T = B^TA^T$이고, $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$이면 $(AB)^T = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$, $A^TB^T = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$입니다. 순서를 되돌리려고 역행렬을 한 번 더 취한 $(A^T)^{-1}$은 준동형입니다.
:::

:::counterexample[상이 닫힌 행렬군이 아닌 연속 준동형]
$P = \{(x) : x \in \mathbb{R},\ x > 0\}$은 $GL_1(\mathbb{R})$의 닫힌 부분군이고 콤팩트가 아닙니다. $(x)$에 대각성분이 $\exp(i \ln x)$, $\exp(i\sqrt{2} \ln x)$인 대각행렬을 대응시키는 함수 $P \to GL_2(\mathbb{C})$는 연속 준동형입니다. [[natural-logarithm|자연로그]] $\ln x$는 모든 실수를 값으로 가지므로 그 상은 [[matrix-group-examples|닫힌 행렬군인 것과 아닌 것]]의 (5)의 $H_{\sqrt{2}}$이고, $\sqrt{2}$가 [[sqrt2-is-irrational|무리수]]이므로 닫힌 행렬군이 아닙니다. (4)의 (i)에서 $G$가 콤팩트라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\operatorname{O}(1)$에서 $\operatorname{O}(3)$으로 가는 군 준동형은 모두 연속인가?]
모두 연속입니다. $\operatorname{O}(1) = \{(1), (-1)\}$에서 $(1)$과의 거리가 $1$보다 작은 원소는 $(1)$뿐이므로, 어떤 함수든 $(1)$에서 연속이고 (1)을 쓸 수 있습니다. $(-1)$의 값은 제곱하면 $I_3$이 되는 직교행렬이면 무엇이든 됩니다.
:::

:::check[$\psi : \operatorname{SU}(2) \to K$가 연속 준동형이고 $\psi(-I_2) = I$이면 $\operatorname{SO}(3)$에서 $K$로 가는 연속 준동형을 얻을 수 있는가?]
얻을 수 있습니다($I$는 $K$의 항등원입니다). $\operatorname{SU}(2)$는 콤팩트이고 $\Phi_{\mathrm{rot}}$는 전사이며 핵이 $\{I_2, -I_2\} \subseteq \operatorname{Ker} \psi$이므로, (4)의 (iii)에서 $\psi = \overline{\psi} \circ \Phi_{\mathrm{rot}}$인 연속 준동형 $\overline{\psi} : \operatorname{SO}(3) \to K$가 하나 있습니다. $\psi(-I_2) \ne I$이면 그런 함수는 없습니다. $\Phi_{\mathrm{rot}}(-I_2) = \Phi_{\mathrm{rot}}(I_2)$이기 때문입니다.
:::
