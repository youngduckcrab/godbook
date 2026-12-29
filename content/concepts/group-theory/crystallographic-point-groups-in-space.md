---
title: 공간의 결정학적 점군은 서른둘이다
title_en: The Thirty-Two Crystallographic Point Groups in Space
aliases: [결정학적 점군, 32개의 점군, 결정족, crystallographic point groups, 32 crystal classes]
kind: theorem
field: group-theory
msc: ["20H15", "82D25"]
level: undergrad
summary: "공간의 어떤 격자를 자기 자신으로 옮기는 직교행렬로 이루어진 군을 결정학적 점군이라 한다. 켤레를 빼면 이런 군이 정확히 32개임을, 빠진 것이 없고 모두 어떤 격자에서 나타나며 서로 겹치지 않는다는 세 가지로 나누어 증명한다."
requires: [lattice-in-rn, translation-lattice-and-point-group, cyclic-and-dihedral-rotation-groups, tetrahedral-rotation-group, octahedral-rotation-group, finite-subgroups-of-o3, subgroup, discrete-group-of-isometries-of-rn, discrete-subgroup-has-basis, linear-combination-and-span, classification-of-finite-rotation-groups, crystallographic-restriction, icosahedral-rotation-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, p.152; Historical Note, p.154"
    checked: original
    note: "출처는 공간군의 점군과 평면의 결정학적 점군을 다루고, 역사 글에서 3차원의 공간군이 230가지라고 적는다. 여기의 정의는 격자를 지키는 직교행렬의 군으로 적은 것이고, 32개의 목록과 증명은 여기서 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[lattice-in-rn|ℝ³ 의 격자]] $L$의 전체 점군 $\operatorname{O}_L = \{A \in \operatorname{O}(3) : AL = L\}$과 이산군 $G$의 점군 $P_G$, 평행이동 계수는 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 것이다. $\mathrm{Cs}_n$과 $\mathrm{Ds}_n$은 [[cyclic-and-dihedral-rotation-groups|공간의 순환 회전군과 이면체 회전군]], $\mathrm{Ts}$와 $\mathrm{Os}$는 [[tetrahedral-rotation-group|정사면체 회전군]]과 [[octahedral-rotation-group|정팔면체 회전군]]이다. $K^{\pm}$, $\operatorname{Mx}(K, L')$, 딸린 회전군, $\operatorname{O}(3)$에서의 켤레는 [[finite-subgroups-of-o3|O(3)의 유한 부분군의 분류]]의 것이다.

**결정학적 점군.** $\operatorname{O}(3)$의 [[subgroup|부분군]] $H$가 **결정학적 점군**(crystallographic point group)인 것은 정확히 $H \subseteq \operatorname{O}_L$인 $\mathbb{R}^3$의 격자 $L$이 있을 때이다.

다음이 성립한다. $H$는 $\operatorname{O}(3)$의 부분군이다.

1. (**이산군의 점군**) $H$가 결정학적 점군인 것은 정확히 $H = P_G$이고 평행이동 계수가 $3$인 [[discrete-group-of-isometries-of-rn|강체 운동의 이산군]] $G \subseteq \operatorname{E}(3)$이 있을 때이다. 결정학적 점군은 유한군이다.
2. (**켤레와 딸린 회전군**) 결정학적 점군과 $\operatorname{O}(3)$에서 켤레인 부분군은 결정학적 점군이다. $H$가 유한하고 $K$가 $H$에 딸린 회전군이면, $H$가 결정학적 점군인 것은 정확히 $K$가 결정학적 점군일 때이다.
3. (**회전만 있는 것**) $\operatorname{SO}(3)$에 포함되는 결정학적 점군은 모두 다음 열한 개의 군 가운데 정확히 하나와 $\operatorname{SO}(3)$에서 켤레이고, 이 열한 개는 모두 결정학적 점군이다.
   $$
   \begin{aligned}
   &\mathrm{Cs}_1,\ \mathrm{Cs}_2,\ \mathrm{Cs}_3,\ \mathrm{Cs}_4,\ \mathrm{Cs}_6, \\
   &\mathrm{Ds}_2,\ \mathrm{Ds}_3,\ \mathrm{Ds}_4,\ \mathrm{Ds}_6, \\
   &\mathrm{Ts},\ \mathrm{Os}
   \end{aligned}
   $$
4. (**서른둘**) 결정학적 점군은 모두 다음 $32$개의 군 가운데 정확히 하나와 $\operatorname{O}(3)$에서 켤레이고, 이 $32$개는 모두 결정학적 점군이다.
   - (가) (3)의 군 $K$의 $11$개.
   - (나) (3)의 군 $K$에 대한 $K^{\pm}$의 $11$개.
   - (다) 다음 $10$개.
     $$
     \begin{aligned}
     &\operatorname{Mx}(\mathrm{Cs}_2, \mathrm{Cs}_1), \\
     &\operatorname{Mx}(\mathrm{Cs}_4, \mathrm{Cs}_2), \\
     &\operatorname{Mx}(\mathrm{Cs}_6, \mathrm{Cs}_3), \\
     &\operatorname{Mx}(\mathrm{Ds}_2, \mathrm{Cs}_2), \\
     &\operatorname{Mx}(\mathrm{Ds}_3, \mathrm{Cs}_3), \\
     &\operatorname{Mx}(\mathrm{Ds}_4, \mathrm{Cs}_4), \\
     &\operatorname{Mx}(\mathrm{Ds}_6, \mathrm{Cs}_6), \\
     &\operatorname{Mx}(\mathrm{Ds}_4, \mathrm{Ds}_2), \\
     &\operatorname{Mx}(\mathrm{Ds}_6, \mathrm{Ds}_3), \\
     &\operatorname{Mx}(\mathrm{Os}, \mathrm{Ts})
     \end{aligned}
     $$
5. (**두 격자로 충분하다**) $\Lambda = \{(x, t) : x \in \Lambda_0,\ t \in \mathbb{Z}\}$라 하자. 여기서 $\Lambda_0 \subseteq \mathbb{R}^2$는 $e_1$과 $\operatorname{Rt}(\pi/3)e_1$이 정하는 격자이다. (4)의 군은 모두 $\operatorname{O}_{\mathbb{Z}^3}$이나 $\operatorname{O}_{\Lambda}$에 포함된다.
:::

:::english
For a lattice $L$ in $\mathbb{R}^3$, the full point group $\operatorname{O}_L = \{A \in \operatorname{O}(3) : AL = L\}$, and for a discrete group $G$ the point group $P_G$ and the translation rank, are as in the item on translation vectors and point groups. $\mathrm{Cs}_n$ and $\mathrm{Ds}_n$ are the cyclic and dihedral rotation groups in space, and $\mathrm{Ts}$ and $\mathrm{Os}$ are the tetrahedral and octahedral rotation groups. $K^{\pm}$, $\operatorname{Mx}(K, L')$, the associated rotation group and conjugacy in $\operatorname{O}(3)$ are as in the classification of the finite subgroups of $\operatorname{O}(3)$.

**Crystallographic point groups.** A subgroup $H$ of $\operatorname{O}(3)$ is a **crystallographic point group** if and only if there is a lattice $L$ in $\mathbb{R}^3$ with $H \subseteq \operatorname{O}_L$.

The following hold. $H$ is a subgroup of $\operatorname{O}(3)$.

1. (**Point groups of discrete groups**) $H$ is a crystallographic point group if and only if $H = P_G$ for some discrete group of rigid motions $G \subseteq \operatorname{E}(3)$ of translation rank $3$. A crystallographic point group is finite.
2. (**Conjugates and associated rotation groups**) A subgroup conjugate in $\operatorname{O}(3)$ to a crystallographic point group is a crystallographic point group. If $H$ is finite and $K$ is the rotation group associated with $H$, then $H$ is a crystallographic point group if and only if $K$ is one.
3. (**Rotations only**) Every crystallographic point group contained in $\operatorname{SO}(3)$ is conjugate in $\operatorname{SO}(3)$ to exactly one of the eleven groups $\mathrm{Cs}_1$, $\mathrm{Cs}_2$, $\mathrm{Cs}_3$, $\mathrm{Cs}_4$, $\mathrm{Cs}_6$, $\mathrm{Ds}_2$, $\mathrm{Ds}_3$, $\mathrm{Ds}_4$, $\mathrm{Ds}_6$, $\mathrm{Ts}$, $\mathrm{Os}$, and all these eleven are crystallographic point groups.
4. (**Thirty-two**) Every crystallographic point group is conjugate in $\operatorname{O}(3)$ to exactly one of the following $32$ groups, and all these $32$ are crystallographic point groups.
   - (a) The $11$ groups $K$ of (3).
   - (b) The $11$ groups $K^{\pm}$ for the groups $K$ of (3).
   - (c) The $10$ groups $\operatorname{Mx}(\mathrm{Cs}_2, \mathrm{Cs}_1)$, $\operatorname{Mx}(\mathrm{Cs}_4, \mathrm{Cs}_2)$, $\operatorname{Mx}(\mathrm{Cs}_6, \mathrm{Cs}_3)$, $\operatorname{Mx}(\mathrm{Ds}_2, \mathrm{Cs}_2)$, $\operatorname{Mx}(\mathrm{Ds}_3, \mathrm{Cs}_3)$, $\operatorname{Mx}(\mathrm{Ds}_4, \mathrm{Cs}_4)$, $\operatorname{Mx}(\mathrm{Ds}_6, \mathrm{Cs}_6)$, $\operatorname{Mx}(\mathrm{Ds}_4, \mathrm{Ds}_2)$, $\operatorname{Mx}(\mathrm{Ds}_6, \mathrm{Ds}_3)$, $\operatorname{Mx}(\mathrm{Os}, \mathrm{Ts})$.
5. (**Two lattices suffice**) Let $\Lambda = \{(x, t) : x \in \Lambda_0,\ t \in \mathbb{Z}\}$, where $\Lambda_0 \subseteq \mathbb{R}^2$ is the lattice determined by $e_1$ and $\operatorname{Rt}(\pi/3)e_1$. Every group of (4) is contained in $\operatorname{O}_{\mathbb{Z}^3}$ or in $\operatorname{O}_{\Lambda}$.
:::

## 직관

결정은 원자가 공간에 되풀이하여 놓인 것입니다. 되풀이의 벡터가 격자를 이루고, 결정의 대칭에서 얼마나 옮겼는지를 잊고 방향만 남긴 것이 점군입니다. 점군은 격자를 지켜야 하므로 아무 군이나 될 수 없습니다. 회전의 위수가 $1$, $2$, $3$, $4$, $6$뿐이라는 결정학적 제한이 그 조건입니다.

이 조건을 유한 회전군의 목록에 대면 남는 것이 열하나입니다. 5겹 회전이 있는 정이십면체의 군은 여기서 빠집니다. 거울과 점대칭을 넣을 때는 새로 따질 것이 거의 없습니다. 격자는 언제나 $-1$배를 해도 그대로이므로, 행렬에 $-1$을 곱하는 것은 격자를 지키는지에 아무 영향을 주지 않습니다. 그래서 부호를 뗀 회전군만 보면 되고, 남은 일은 앞에서 만든 목록에서 열한 개의 회전군에 딸린 것을 세는 것입니다.

나타나는 격자를 찾는 일도 간단합니다. 정육면체를 쌓은 격자와, 정삼각형 격자를 층층이 쌓은 격자의 둘이면 충분합니다.

## 증명

:::idea
$-I$가 모든 격자를 지키므로 $H$ 대신 딸린 회전군을 본다. 결정학적 제한으로 회전군을 열하나로 줄이고, $\operatorname{O}(3)$의 유한 부분군의 목록에서 센다.
:::

:::hint[(4)]
(다)의 짝 $(K, L')$에서 첫째 군 $K$가 (3)의 열한 개 가운데 하나인 것을 모두 적어 보라.
:::

:::proof
**1의 증명.** $G$가 이산이고 평행이동 계수가 $3$이면 평행이동 벡터의 군과 점군의 (4)의 (iv)에 의해 $L_G$는 격자이고 $P_G \subseteq \operatorname{O}_{L_G}$이다. 거꾸로 $H \subseteq \operatorname{O}_L$이라 하자. $\operatorname{O}_L$은 유한군이므로(같은 항목의 (4)의 (i)) $H$도 유한하다. $G = \{(A, b) : A \in H,\ b \in L\}$로 두면 $(A, b)(A', b') = (AA', Ab' + b)$이고 $(A, b)^{-1} = (A^{-1}, -A^{-1}b)$이며 $AL = L$이므로 $G$는 $\operatorname{E}(3)$의 부분군이다. $L_G = L$, $P_G = H$이다. $L$은 유계집합과 유한 개의 점에서만 만나므로([[lattice-in-rn|ℝⁿ 의 격자]]의 (3)) $\mathbb{R}^3$의 [[discrete-subgroup-has-basis|이산 부분군]]이다. 같은 항목의 (7)에 의해 $G$는 이산이고, $L$이 $\mathbb{R}^3$을 [[linear-combination-and-span|생성]]하므로 평행이동 계수는 $3$이다.

**2의 증명.** $H \subseteq \operatorname{O}_L$이고 $Q \in \operatorname{O}(3)$이면 $QHQ^{-1} \subseteq Q\operatorname{O}_LQ^{-1} = \operatorname{O}_{QL}$이다(같은 항목의 (4)의 (ii)). $H$가 유한하면 $K = \{(\det A)A : A \in H\}$이다. $-I \in \operatorname{O}_L$이므로 $A \in \operatorname{O}_L$인 것은 정확히 $-A \in \operatorname{O}_L$일 때이다. 따라서 $H \subseteq \operatorname{O}_L$인 것은 정확히 $K \subseteq \operatorname{O}_L$일 때이다.

**3과 5의 증명.** $K \subseteq \operatorname{SO}(3)$이 결정학적 점군이라 하자. (1)에 의해 유한군이므로 [[classification-of-finite-rotation-groups|유한 회전군의 분류]]의 (1), (2)에 의해 표준 회전군 정확히 하나와 $\operatorname{SO}(3)$에서 켤레이고, (2)에 의해 그 표준 회전군도 결정학적 점군이다. [[crystallographic-restriction|결정학적 제한]]의 (4)에 의해 그 원소의 위수는 $1$, $2$, $3$, $4$, $6$ 가운데 하나이다. $\mathrm{Cs}_n$과 $\mathrm{Ds}_n$에는 위수가 $n$인 원소가 있고 [[icosahedral-rotation-group|정이십면체 회전군]]에는 위수가 $5$인 원소가 있으므로(그 항목의 (2)), 남는 것은 진술의 열한 개이다.

열한 개가 나타나는 것을 보인다. $\mathrm{Os}$의 원소는 표준기저를 서로 바꾸고 부호를 바꾸므로(정팔면체 회전군의 (1)) $\mathbb{Z}^3$을 지킨다. 따라서 $\mathrm{Os} \subseteq \operatorname{O}_{\mathbb{Z}^3}$이고 $\mathrm{Ts} \subseteq \mathrm{Os}$도 그렇다. $\mathrm{Ds}_4$는 $\operatorname{Rot}(e_3, \pi/2)$와 $\operatorname{Rot}(e_1, \pi)$의 곱들로 이루어지고 둘 다 $\mathrm{Os}$의 원소이므로 $\mathrm{Ds}_4 \subseteq \mathrm{Os}$이다. 공간의 순환 회전군과 이면체 회전군의 (6)에 의해 $\mathrm{Cs}_1$, $\mathrm{Cs}_2$, $\mathrm{Cs}_4$, $\mathrm{Ds}_2$도 $\mathrm{Ds}_4$에 포함된다.

$\Lambda$는 $(e_1, 0)$, $(\operatorname{Rt}(\pi/3)e_1, 0)$, $e_3$이 정하는 격자이다. 결정학적 제한의 (7)에 의해 $A \in \mathrm{Dp}_6$은 $\Lambda_0$을 지키고, $A^{\uparrow}(x, t) = (Ax, (\det A)t)$이므로 $A^{\uparrow}$는 $\Lambda$를 지킨다. 따라서 $\mathrm{Ds}_6 = \mathrm{Dp}_6^{\uparrow} \subseteq \operatorname{O}_{\Lambda}$이고, $\mathrm{Cs}_3$, $\mathrm{Cs}_6$, $\mathrm{Ds}_3$도 $\mathrm{Ds}_6$에 포함된다. 이로써 (3)이 증명되었다.

(4)의 군 $H$에 딸린 회전군은 (3)의 열한 개 가운데 하나이고, 그것은 $\operatorname{O}_{\mathbb{Z}^3}$이나 $\operatorname{O}_{\Lambda}$에 포함된다. (2)의 증명에 의해 $H$도 같은 군에 포함된다. 이것이 (5)이다.

**4의 증명.** *빠진 것이 없다.* $H$가 결정학적 점군이면 유한군이므로 $\operatorname{O}(3)$의 유한 부분군의 분류의 (5)에 의해 그 목록의 군 정확히 하나와 켤레이고, (2)에 의해 그 군도 결정학적 점군이다. (2)와 (3)에 의해 그 군에 딸린 표준 회전군은 (3)의 열한 개 가운데 하나이다. 목록의 (가)와 (나)에서는 $K$와 $K^{\pm}$이 각각 $11$개이다. (다)에서는 짝의 첫째 군이 열한 개 가운데 하나여야 한다. $(\mathrm{Cs}_{2n}, \mathrm{Cs}_n)$에서 $2n \in \{2, 4, 6\}$의 $3$개, $(\mathrm{Ds}_n, \mathrm{Cs}_n)$에서 $n \in \{2, 3, 4, 6\}$의 $4$개, $(\mathrm{Ds}_{2n}, \mathrm{Ds}_n)$에서 $n \ge 2$이고 $2n \in \{4, 6\}$인 $2$개, $(\mathrm{Os}, \mathrm{Ts})$의 $1$개로 모두 $10$개이다. 이것이 진술의 $32$개이다.

*모두 나타난다.* (5)이다.

*겹치지 않는다.* $32$개는 모두 $\operatorname{O}(3)$의 유한 부분군의 분류의 (5)의 목록에서 서로 다른 자리에 있으므로 서로 켤레가 아니다.
:::

## 예시와 반례

:::example[정육면체 격자의 전체 점군]
$\operatorname{O}_{\mathbb{Z}^3} = \mathrm{Os}^{\pm}$이고 원소는 $48$개입니다. $\mathbb{Z}^3$에서 노름이 $1$인 점은 $\pm e_1$, $\pm e_2$, $\pm e_3$뿐이므로, 격자를 지키는 직교행렬은 이 여섯 점을 지키고, 그런 행렬이 바로 $48$개의 부호 붙은 순열행렬입니다.
:::

:::example[삼각뿔 모양의 군]
$\operatorname{Mx}(\mathrm{Ds}_3, \mathrm{Cs}_3)$은 120도 회전과 축을 품는 거울 셋으로 이루어진 원소 $6$개의 군이고, 정사면체가 아닌 정삼각뿔의 대칭입니다. $\Lambda$를 지키지만 축과 거울의 자리를 바꾸면 $\mathbb{Z}^3$도 지킵니다. $(1, 1, 1)$을 축으로 하는 120도 회전은 세 성분을 돌리고, 거울은 두 성분을 맞바꿉니다. 한 점군이 서로 다른 격자에서 나타날 수 있습니다.
:::

:::counterexample[정이십면체의 군]
$\mathrm{Is}$와 $\mathrm{Is}^{\pm}$은 $\operatorname{O}(3)$의 유한한 부분군이지만 결정학적 점군이 아닙니다. 위수가 $5$인 회전은 어떤 격자도 지키지 않습니다. 정십이면체 모양의 분자나 도형은 있을 수 있지만, 그 대칭을 모두 가진 채 세 방향으로 되풀이되는 무늬는 없습니다.
:::

:::counterexample[동형인 점군]
$\mathbb{Z}_2$와 동형인 결정학적 점군은 $\mathrm{Cs}_2$, $\mathrm{Cs}_1^{\pm}$, $\operatorname{Mx}(\mathrm{Cs}_2, \mathrm{Cs}_1)$의 셋입니다. $32$는 켤레를 빼고 센 수이고, 추상군으로서 동형인 것까지 같다고 보면 이보다 적습니다.
:::

## 확인 질문

:::check[평면에서 같은 방법으로 세면 결정학적 점군은 몇 가지인가?]
열 가지입니다. $\mathrm{Cp}_m$과 $\mathrm{Dp}_m$, $m \in \{1, 2, 3, 4, 6\}$입니다. 평면에서는 $-I$가 회전이어서 (나)에 해당하는 것이 따로 생기지 않습니다.
:::

:::check[$\operatorname{Mx}(\mathrm{Cs}_{10}, \mathrm{Cs}_5)$는 왜 목록에 없는가?]
딸린 회전군이 $\mathrm{Cs}_{10}$이고 여기에 위수가 $10$인 회전이 있기 때문입니다. 이 군은 5겹 회전도 갖고 있으므로 어떤 격자도 지키지 않습니다.
:::
