---
title: O(2)와 E(2)의 유한 부분군
title_en: Finite Subgroups of O(2) and E(2)
aliases: [평면의 유한한 대칭의 분류, 평면의 이면체 대칭군, O(2)의 유한 부분군, finite subgroups of O(2), finite symmetry groups in the plane]
kind: theorem
field: geometry
msc: ["20H15", "51F15", "51N20"]
level: undergrad
summary: "평면의 강체 운동으로 이루어진 유한군은, 좌표를 옮겨 적으면 n 개의 회전으로 된 순환 회전군이거나 거기에 n 개의 반사를 더한 군이다. 이 목록의 군은 서로 켤레가 아니다. 추상군으로는 순환군과 이면체군이고, 켤레가 아니면서 동형인 짝은 180도 회전의 군과 반사 하나의 군뿐이다."
requires: [matrix-product, determinant, determinant-of-product, orthogonal-matrix, number-of-elements-is-unique, group, subgroup, subgroup-criteria, group-isomorphism, order-of-an-element, cyclic-subgroup, integers-modulo-n, external-direct-product, dihedral-group, recognizing-dihedral-group, groups-of-small-order, rotation-group, euclidean-group, plane-isometries-in-matrix-form, finite-isometry-group-fixes-a-point, finite-rotation-groups-of-the-plane]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7a. Rotation groups, Theorem 7.7 (2)와 증명, p.158–159"
    checked: original
    note: "출처는 O₂ 의 유한 부분군이 순환군과 이면체군이라고 진술한다. 회전 부분이 Zₙ 이고 S 가 회전이 아닌 원소이면 군이 Zₙ 과 SZₙ 의 합집합이라는 논증은 (2)의 증명과 같고, 그 군이 Dₙ 과 곱셈표가 같다고 적어 동형을 얻는다. 여기서는 회전으로 켤레하여 하나의 표준 모양으로 옮기고, (3)과 (5)를 덧붙여 증명한다."
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, Theorem 12.15 와 증명, p.149–150, Table 12.22, p.153"
    checked: original
    note: "평면의 유한한 대칭군은 Zₙ 과 Dₙ 뿐이라는 정리이다. 원점을 고정한다고 두고 O(2)의 유한 부분군을 행렬식의 핵으로 나누어 다룬다. (4)는 E(2)의 유한 부분군을 켤레로 원점을 고정하는 것으로 옮긴다. 출처가 p.153 의 표에서 점군으로 쓰는 D₁ 과 D₂ 는 여기의 n = 1, 2 인 경우이다."
  - ref: martelli-geometric-topology
    loc: "6.2.4 Orbifolds, p.162"
    checked: original
    note: "O(2)의 유한 부분군이 반사 하나가 생성하는 Z₂, 회전이 생성하는 Zₙ, 반사와 회전을 모두 갖는 이면체군이라고 증명 없이 적는다. 반사 하나로 된 군은 여기의 n = 1 인 이면체 대칭군이다. 이면체군의 첨자는 원소의 개수를 뜻한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
회전행렬 $\operatorname{Rt}(\theta)$와 반사행렬 $\operatorname{Rf}(\varphi)$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], $\mathrm{Cp}_n$은 [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]], $\operatorname{O}(2)$와 $\operatorname{SO}(2)$는 [[rotation-group|직교군과 회전군]], $(A, b)$와 $\operatorname{E}(2)$는 [[euclidean-group|유클리드 군]]의 것이다. $\mathbb{Z}_n$은 [[integers-modulo-n|법 n의 정수]]의 덧셈군, $D_n$($n \ge 3$)은 [[dihedral-group|이면체군]]이고, $\cong$는 [[group-isomorphism|군의 동형]]이다. $n$은 자연수이다.

**평면의 이면체 대칭군.** $M = \operatorname{Rf}(0) = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이라 하고
$$
\begin{aligned}
\mathrm{Dp}_n &= \mathrm{Cp}_n \cup \{AM : A \in \mathrm{Cp}_n\} \\
&= \{\operatorname{Rt}(2\pi k/n) : k \in \mathbb{Z}\} \\
&\quad \cup \{\operatorname{Rf}(2\pi k/n) : k \in \mathbb{Z}\}
\end{aligned}
$$
로 둔다. 특히 $\mathrm{Dp}_1 = \{I, M\}$이고 $\mathrm{Dp}_2 = \{I, -I, M, -M\}$이다.

다음이 성립한다.

1. (**원소**) $\mathrm{Dp}_n$은 원소가 $2n$개인 $\operatorname{O}(2)$의 [[subgroup|부분군]]이고 $\mathrm{Dp}_n \cap \operatorname{SO}(2) = \mathrm{Cp}_n$이다. $\mathrm{Dp}_n$의 원소 가운데 행렬식이 $-1$인 것은 $\operatorname{Rf}(2\pi k/n)$, $0 \le k \le n - 1$의 $n$개이고, 이들은 각이 $\pi k/n$인 방향의 원점을 지나는 직선에 대한 반사이다.
2. (**O(2)의 유한 부분군**) $G$가 $\operatorname{O}(2)$의 유한한 부분군이고 $G \cap \operatorname{SO}(2)$의 원소가 $n$개이면 다음 가운데 정확히 하나가 성립한다.
   - (i) $G = \mathrm{Cp}_n$이다.
   - (ii) 실수 $\varphi$가 있어
     $$
     \begin{aligned}
     &G = \{\operatorname{Rt}(2\pi k/n) : k \in \mathbb{Z}\} \\
     &\ \cup \{\operatorname{Rf}(\varphi + 2\pi k/n) : \\
     &\qquad k \in \mathbb{Z}\}
     \end{aligned}
     $$
     이다. 이때 $\operatorname{Rt}(\varphi/2)^{-1}\,G\,\operatorname{Rt}(\varphi/2) = \mathrm{Dp}_n$이다. $\varphi$로는 $\operatorname{Rf}(\varphi) \in G$인 것을 아무것이나 잡을 수 있다.
3. (**서로 켤레가 아니다**) $\mathrm{Cp}_1, \mathrm{Cp}_2, \dots$와 $\mathrm{Dp}_1, \mathrm{Dp}_2, \dots$ 가운데 서로 다른 둘은 $\operatorname{O}(2)$에서 켤레가 아니다.
4. (**E(2)의 유한 부분군**) $G$가 $\operatorname{E}(2)$의 유한한 부분군이면, $n$과 $K = \mathrm{Cp}_n$ 또는 $K = \mathrm{Dp}_n$과 $h \in \operatorname{E}(2)$가 있어
   $$
   hGh^{-1} = \{(A, 0) : A \in K\}
   $$
   이다. 이 $K$는 $G$로 하나로 정해진다. $G$의 원소 가운데 $\det \operatorname{lin}(g) = 1$인 것의 개수가 $n$이고, $K = \mathrm{Dp}_n$인 것은 정확히 $\det \operatorname{lin}(g) = -1$인 $g \in G$가 있을 때이다.
5. (**추상군으로는**) $\mathrm{Cp}_n \cong \mathbb{Z}_n$이다. $\mathrm{Dp}_1 \cong \mathbb{Z}_2$이고 $\mathrm{Dp}_2 \cong \mathbb{Z}_2 \times \mathbb{Z}_2$이며, $n \ge 3$이면 $\mathrm{Dp}_n \cong D_n$이다. (3)의 목록에서 서로 다르면서 동형인 것은 $\mathrm{Cp}_2$와 $\mathrm{Dp}_1$ 한 짝뿐이다.
:::

:::english
The rotation matrices $\operatorname{Rt}(\theta)$ and reflection matrices $\operatorname{Rf}(\varphi)$ are as in "Rigid Motions of the Plane in Matrix Form", $\mathrm{Cp}_n$ as in "Finite Rotation Groups of the Plane", $\operatorname{O}(2)$ and $\operatorname{SO}(2)$ as in "Orthogonal and Rotation Groups", and $(A, b)$, $\operatorname{E}(2)$ as in "Euclidean Group". $\mathbb{Z}_n$ is the additive group of integers modulo $n$, $D_n$ for $n \ge 3$ is the dihedral group, and $\cong$ means isomorphic as groups. Let $n$ be a positive integer.

**Dihedral symmetry groups of the plane.** Put $M = \operatorname{Rf}(0) = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ and
$$
\begin{aligned}
\mathrm{Dp}_n &= \mathrm{Cp}_n \cup \{AM : A \in \mathrm{Cp}_n\} \\
&= \{\operatorname{Rt}(2\pi k/n) : k \in \mathbb{Z}\} \\
&\quad \cup \{\operatorname{Rf}(2\pi k/n) : k \in \mathbb{Z}\}.
\end{aligned}
$$
In particular $\mathrm{Dp}_1 = \{I, M\}$ and $\mathrm{Dp}_2 = \{I, -I, M, -M\}$.

The following hold.

1. (**Elements**) $\mathrm{Dp}_n$ is a subgroup of $\operatorname{O}(2)$ with $2n$ elements, and $\mathrm{Dp}_n \cap \operatorname{SO}(2) = \mathrm{Cp}_n$. The elements of $\mathrm{Dp}_n$ with determinant $-1$ are the $n$ matrices $\operatorname{Rf}(2\pi k/n)$, $0 \le k \le n - 1$; they are the reflections in the lines through the origin with direction of angle $\pi k/n$.
2. (**Finite subgroups of O(2)**) If $G$ is a finite subgroup of $\operatorname{O}(2)$ and $G \cap \operatorname{SO}(2)$ has $n$ elements, then exactly one of the following holds.
   - (i) $G = \mathrm{Cp}_n$.
   - (ii) There is a real number $\varphi$ with
     $$
     \begin{aligned}
     &G = \{\operatorname{Rt}(2\pi k/n) : k \in \mathbb{Z}\} \\
     &\ \cup \{\operatorname{Rf}(\varphi + 2\pi k/n) : \\
     &\qquad k \in \mathbb{Z}\}.
     \end{aligned}
     $$
     In this case $\operatorname{Rt}(\varphi/2)^{-1}\,G\,\operatorname{Rt}(\varphi/2) = \mathrm{Dp}_n$. Any $\varphi$ with $\operatorname{Rf}(\varphi) \in G$ can be used.
3. (**Not conjugate**) No two different groups among $\mathrm{Cp}_1, \mathrm{Cp}_2, \dots$ and $\mathrm{Dp}_1, \mathrm{Dp}_2, \dots$ are conjugate in $\operatorname{O}(2)$.
4. (**Finite subgroups of E(2)**) If $G$ is a finite subgroup of $\operatorname{E}(2)$, there are $n$, a group $K = \mathrm{Cp}_n$ or $K = \mathrm{Dp}_n$, and $h \in \operatorname{E}(2)$ with
   $$
   hGh^{-1} = \{(A, 0) : A \in K\}.
   $$
   This $K$ is determined by $G$. The number of $g \in G$ with $\det \operatorname{lin}(g) = 1$ is $n$, and $K = \mathrm{Dp}_n$ exactly when there is $g \in G$ with $\det \operatorname{lin}(g) = -1$.
5. (**As abstract groups**) $\mathrm{Cp}_n \cong \mathbb{Z}_n$. We have $\mathrm{Dp}_1 \cong \mathbb{Z}_2$ and $\mathrm{Dp}_2 \cong \mathbb{Z}_2 \times \mathbb{Z}_2$, and $\mathrm{Dp}_n \cong D_n$ if $n \ge 3$. The only two different groups in the list of (3) that are isomorphic are $\mathrm{Cp}_2$ and $\mathrm{Dp}_1$.
:::

## 직관

눈송이나 꽃처럼 가운데가 있는 무늬를 떠올려 봅시다. 돌려서 겹치는 방법이 $n$가지라면 앞 항목에 의해 그 각은 고르게 퍼져 있습니다. 이제 뒤집어서 겹치는 방법이 하나라도 있는지 묻습니다. 없으면 바람개비 같은 무늬이고 군은 $\mathrm{Cp}_n$입니다. 하나라도 있으면 그것에 $n$가지 회전을 이어서 뒤집는 방법이 $n$가지 생기고, 그보다 많을 수는 없습니다. 뒤집는 방법 둘을 이으면 회전이 되기 때문입니다. 그래서 거울은 없거나 정확히 $n$개이고, $n$개일 때는 이웃한 거울이 이루는 각이 모두 $\pi/n$입니다.

거울 하나를 첫째 축에 맞추어 놓으면 나머지 거울의 자리도 모두 정해집니다. 그래서 거울이 있는 무늬의 군은 $n$마다 한 가지 모양뿐입니다. 유한한 대칭이 이 두 줄의 목록으로 끝난다는 것이 이 정리의 내용입니다.

$\mathrm{Cp}_2$와 $\mathrm{Dp}_1$은 조심해서 구별해야 합니다. 둘 다 원소가 둘인 군이어서 곱셈표로는 구별되지 않습니다. 그러나 하나는 180도 돌리기이고 다른 하나는 거울에 비추기입니다. 도형의 대칭을 나눌 때 추상군의 동형 대신 켤레를 쓰는 까닭입니다.

## 증명

:::idea
$G$에서 회전만 모으면 $\mathrm{Cp}_n$이다. 회전이 아닌 원소 $s$가 있으면 $G$는 $\mathrm{Cp}_n$과 $\mathrm{Cp}_n s$의 합집합이고, $s$의 거울을 첫째 축으로 돌려 놓으면 $\mathrm{Dp}_n$이 된다. $\operatorname{E}(2)$에서는 먼저 고정점을 원점으로 옮긴다.
:::

:::hint[(2)]
$s, t \in G$의 행렬식이 모두 $-1$이면 $ts^{-1}$의 행렬식은 무엇인가?
:::

:::hint[(5)]
$a = \operatorname{Rt}(2\pi/n)$, $b = M$이 이면체군의 판정의 조건을 만족하는지 보라.
:::

:::proof
아래에서 "(R1)–(R3)"은 행렬로 적은 평면의 강체 운동의 (1)–(3), "(C1)" 등은 평면의 유한 회전군의 (1) 등을 가리킨다.

**1의 증명.** (R2)에 의해 $\operatorname{Rt}(2\pi k/n)M = \operatorname{Rf}(2\pi k/n)$이므로 정의의 두 식은 같다. 다시 (R2)에 의해 각이 $2\pi/n$의 정수배인 회전행렬과 반사행렬의 곱은 그런 행렬이고, $\operatorname{Rt}(\theta)^{-1} = \operatorname{Rt}(-\theta)$, $\operatorname{Rf}(\varphi)^{-1} = \operatorname{Rf}(\varphi)$이므로 $\mathrm{Dp}_n$은 부분군이다. $\operatorname{Rt}$의 행렬식은 $1$, $\operatorname{Rf}$의 행렬식은 $-1$이므로 $\mathrm{Dp}_n \cap \operatorname{SO}(2) = \mathrm{Cp}_n$이다. $A$를 $AM$으로 보내는 함수는 단사이므로 행렬식이 $-1$인 원소도 $n$개이다((C1)). $\operatorname{Rf}(2\pi k/n)$이 고정하는 벡터 전체는 각이 $\pi k/n$인 방향의 직선이다((R3)).

**2의 증명.** $G \cap \operatorname{SO}(2)$는 원소가 $n$개인 $\operatorname{SO}(2)$의 부분군이므로 $\mathrm{Cp}_n$이다((C2)). $G \subseteq \operatorname{SO}(2)$이면 (i)이다. 아니면 $G$에 행렬식이 $-1$인 원소가 있고, (R1)에 의해 그것은 $\operatorname{Rf}(\varphi)$ 꼴이다. 그런 $\varphi$를 하나 잡고 $s = \operatorname{Rf}(\varphi)$라 하자. $t \in G$의 행렬식이 $-1$이면 $ts^{-1}$은 행렬식이 $1$인 $G$의 원소이므로 $\mathrm{Cp}_n$에 들고, $t = (ts^{-1})s$이다. 거꾸로 $A \in \mathrm{Cp}_n$이면 $As \in G$이고 행렬식은 $-1$이다. 따라서 행렬식이 $-1$인 원소 전체는 $\{\operatorname{Rt}(2\pi k/n)\operatorname{Rf}(\varphi) : k \in \mathbb{Z}\} = \{\operatorname{Rf}(\varphi + 2\pi k/n) : k \in \mathbb{Z}\}$이고 (ii)의 식이다.

(R2)에서 $\operatorname{Rt}(-\varphi/2)\operatorname{Rf}(\varphi + 2\pi k/n)\operatorname{Rt}(\varphi/2) = \operatorname{Rf}(2\pi k/n)$이고, 회전행렬끼리는 교환되므로 $\operatorname{Rt}(\varphi/2)^{-1}G\operatorname{Rt}(\varphi/2) = \mathrm{Dp}_n$이다. (i)에는 행렬식이 $-1$인 원소가 없고 (ii)에는 있으므로 둘이 함께 성립하지 않는다.

**3의 증명.** $A$와 $BAB^{-1}$의 행렬식은 같으므로, 켤레인 두 군에서는 행렬식이 $1$인 원소의 개수가 같고 행렬식이 $-1$인 원소가 있는지도 같다. 목록의 군에서 앞의 개수는 아래첨자이고, 뒤의 원소는 $\mathrm{Dp}_n$에만 있다.

**4의 증명.** [[finite-isometry-group-fixes-a-point|유한한 강체 운동의 군은 한 점을 고정한다]]의 (3), (4)에 의해, $G$의 모든 원소가 고정하는 점 $m$에 대하여 $(I, m)^{-1}G(I, m) = \{(A, 0) : A \in \operatorname{lin}(G)\}$이고 $\operatorname{lin}(G)$는 $\operatorname{O}(2)$의 유한한 부분군이다. (2)에 의해 $B\operatorname{lin}(G)B^{-1} = K$인 회전행렬 $B$가 있고($K = \mathrm{Cp}_n$이면 $B = I$), $h = (B, 0)(I, m)^{-1}$로 두면 된다. $g \in G$에 대하여 $\operatorname{lin}(hgh^{-1})$과 $\operatorname{lin}(g)$의 행렬식은 같으므로, 행렬식에 관한 두 말은 (1)과 (C1)에서 나온다. 이 두 말이 $n$과 $K$를 $G$로 정한다.

**5의 증명.** $\mathrm{Cp}_n$은 원소가 $n$개인 순환군이고, $[k]$를 $\operatorname{Rt}(2\pi k/n)$로 보내는 함수는 (C1)에 의해 잘 정해지고 단사이며 전사인 준동형이다. $\mathrm{Dp}_1$은 원소가 $2$개인 군이고, $\mathrm{Dp}_2$는 원소가 $4$개이고 항등원이 아닌 세 원소 $-I$, $M$, $-M$의 위수가 모두 $2$이다. [[groups-of-small-order|위수가 작은 군의 분류]]의 (2)와 (4)에 의해 앞의 것은 $\mathbb{Z}_2$, 뒤의 것은 $\mathbb{Z}_2 \times \mathbb{Z}_2$와 동형이다. $n \ge 3$이라 하고 $a = \operatorname{Rt}(2\pi/n)$, $b = M$으로 두자. $a$의 위수는 $n$이고, $\langle a \rangle = \mathrm{Cp}_n$은 $M$을 원소로 갖지 않으며, $M^2 = I$이고 $MaM^{-1} = a^{-1}$이다((R2)). $|\mathrm{Dp}_n| = 2n$이므로 [[recognizing-dihedral-group|이면체군의 판정]]의 (4)에 의해 $\mathrm{Dp}_n \cong D_n$이다.

목록의 서로 다른 두 군이 동형이라 하자. 원소의 개수가 같으므로 둘은 $\mathrm{Cp}_{2n}$과 $\mathrm{Dp}_n$이다. $n \ge 3$이면 앞의 것은 아벨군이고 뒤의 것은 아니다([[dihedral-group|이면체군]]의 (7)). $n = 2$이면 앞의 것에는 위수가 $4$인 원소가 있고 뒤의 것에는 없다. $n = 1$이면 둘 다 $\mathbb{Z}_2$와 동형이다.
:::

## 예시와 반례

:::example[거울이 하나인 군과 둘인 군]
$\mathrm{Dp}_1 = \{I, M\}$은 첫째 축에 대한 반사 하나로 된 군입니다. $\mathrm{Dp}_2$에는 두 축에 대한 반사 $M$과 $-M$이 있고, 둘을 이으면 180도 회전 $-I$입니다. $\mathrm{Dp}_1$에는 항등함수가 아닌 회전이 없습니다. (2)의 $n$은 거울의 수이면서 회전의 수인데, 회전의 수에는 항등함수도 들어갑니다.
:::

:::example[원점이 아닌 곳에 중심이 있는 군]
$f(x) = (4 - x_1, x_2)$와 $g(x) = (x_1, 2 - x_2)$는 직선 $x_1 = 2$와 $x_2 = 1$에 대한 반사입니다. 둘을 이으면 $(4 - x_1, 2 - x_2)$, 곧 $(2, 1)$ 둘레의 180도 회전입니다. 네 운동의 군을 $(2, 1)$이 원점이 되도록 옮기면 $\mathrm{Dp}_2$입니다.
:::

:::example[군 안에서 본 거울]
$\mathrm{Dp}_n$의 회전으로 켤레하면 $\operatorname{Rf}(2\pi j/n)$은 $\operatorname{Rf}(2\pi(j + 2k)/n)$이 됩니다. $n$이 홀수이면 모든 거울이 이렇게 서로 옮겨집니다. $n$이 짝수이면 $j$의 홀짝이 바뀌지 않으므로 거울이 두 무리로 나뉩니다. 정사각형에서는 대각선인 거울과 변의 중점을 잇는 거울이 두 무리입니다.
:::

:::counterexample[동형이지만 켤레가 아닌 두 군]
$\{I, -I\}$와 $\{I, M\}$은 둘 다 $\mathbb{Z}_2$와 동형입니다. 그러나 $-I$의 고정점은 한 점이고 $M$의 고정점은 직선 하나이므로, 좌표를 어떻게 옮겨도 하나가 다른 하나로 되지 않습니다.
:::

## 확인 질문

:::check[원소가 $6$개인 $\operatorname{O}(2)$의 부분군은 켤레인 것끼리 묶으면 몇 가지인가?]
$\mathrm{Cp}_6$과 $\mathrm{Dp}_3$ 두 가지입니다. 앞의 것은 순환군이고 뒤의 것은 $D_3$과 동형이어서 아벨군이 아닙니다.
:::

:::check[$\operatorname{O}(2)$의 유한한 부분군이 거울을 정확히 $5$개 가지면 회전은 몇 개인가?]
항등함수를 넣어 $5$개입니다. 거울이 있으면 (2)의 (ii)이고 회전의 수와 거울의 수가 같습니다.
:::
