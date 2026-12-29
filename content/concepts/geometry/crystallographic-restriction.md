---
title: 결정학적 제한
title_en: Crystallographic Restriction
aliases: [결정학적 제한 정리, 격자를 보존하는 회전의 위수, crystallographic restriction theorem]
kind: theorem
field: geometry
msc: ["20H15", "11H06", "52C05"]
level: undergrad
summary: "평면이나 공간의 격자를 자기 자신으로 옮기는 직교행렬의 위수는 1, 2, 3, 4, 6 가운데 하나이다. 격자의 기저로 적으면 행렬이 정수행렬이 되어 대각합이 정수이고, 회전의 대각합은 각의 코사인으로 정해지기 때문이다. 따라서 평면에서 두 방향으로 되풀이되는 이산군의 점군은 열 가지 가운데 하나와 켤레이고, 열 가지가 모두 나타난다."
requires: [invertible-matrix, similarity-invariants, trace, determinant, standard-inner-product, linear-independence, basis, subgroup, order-of-an-element, order-divides-group-order, rotation-group, orthogonal-matrix, rotation-about-an-axis, euler-rotation-theorem, invertible-matrix-over-a-domain, lattice-in-rn, plane-isometries-in-matrix-form, finite-rotation-groups-of-the-plane, finite-subgroups-of-o2, discrete-group-of-isometries-of-rn, translation-lattice-and-point-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, Theorem 12.20, p.152"
    checked: original
    note: "출처는 평면에서 (6)의 결론을 추상군의 말로 적고 증명은 다른 책에 맡긴다. 여기서는 켤레의 말로 적고 증명을 붙인다. (4)는 공간의 경우이다."
  - ref: ishii-nolla-ueda-dimer-models
    loc: "4 Finite subgroups of GL(2, Z), Proposition 4.1 과 증명, p.11"
    checked: original
    note: "출처는 위수가 m 인 정수행렬의 특성다항식이 m 번째 원분다항식으로 나누어떨어진다는 것으로 m 이 1, 2, 3, 4, 6 임을 얻는다. 여기의 증명은 대각합이 정수라는 것과 (1)을 쓴다. 출처는 이어서 유한 부분군이 O(2)의 부분군과 켤레이므로 순환군이거나 이면체군이라고 적는데, (5)가 이것을 격자와 직교행렬의 말로 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. 회전행렬 $\operatorname{Rt}(\theta)$와 반사행렬 $\operatorname{Rf}(\varphi)$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], $\mathrm{Cp}_m$과 $\mathrm{Dp}_m$은 [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]과 [[finite-subgroups-of-o2|O(2)와 E(2)의 유한 부분군]], $\operatorname{O}(n)$과 $\operatorname{SO}(n)$은 [[rotation-group|직교군과 회전군]]의 것이다. 격자 $L$과 $\mathbb{Z}$-기저는 [[lattice-in-rn|ℝⁿ 의 격자]], $L$의 전체 점군 $\operatorname{O}_L = \{A \in \operatorname{O}(n) : AL = L\}$과 $P_G$, 평행이동 계수는 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], $GL_n(\mathbb{Z})$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬]], $\operatorname{tr}$은 [[trace|대각합]], 위수는 [[order-of-an-element|원소의 위수]]의 것이다.

1. (**회전행렬의 대각합과 위수**) $\theta$가 실수이고 $t = 2\cos\theta$이면 $\operatorname{tr}\operatorname{Rt}(\theta) = t$이고
   $$
   \operatorname{Rt}(\theta)^2 = t\operatorname{Rt}(\theta) - I
   $$
   이다. $\operatorname{Rt}(\theta)$의 위수가 $1$, $2$, $3$, $4$, $6$인 것은 각각 정확히 $t$가 $2$, $-2$, $-1$, $0$, $1$일 때이다. 특히 $2\cos(2\pi/3) = -1$이고 $2\cos(\pi/3) = 1$이다.
2. (**정수행렬**) $L$이 $\mathbb{R}^n$의 격자이고 $A \in \operatorname{O}_L$이며 $B$가 열이 $L$의 $\mathbb{Z}$-기저인 $n \times n$ 행렬이면 $B^{-1}AB \in GL_n(\mathbb{Z})$이다. 따라서 $\operatorname{tr} A$는 정수이다. $A$의 위수는 유한하다.
3. (**평면**) $L$이 $\mathbb{R}^2$의 격자이고 $A \in \operatorname{O}_L$이면 $A$의 위수는 $1$, $2$, $3$, $4$, $6$ 가운데 하나이다. $\det A = -1$이면 위수는 $2$이다.
4. (**공간**) $L$이 $\mathbb{R}^3$의 격자이고 $A \in \operatorname{O}_L$이면 $A$의 위수는 $1$, $2$, $3$, $4$, $6$ 가운데 하나이다. $\det A = 1$이면 $A$의 위수가 $1$, $2$, $3$, $4$, $6$인 것은 각각 정확히 $\operatorname{tr} A$가 $3$, $-1$, $0$, $1$, $2$일 때이다. $\det A = -1$이고 $-A$의 위수가 $1$, $2$, $3$, $4$, $6$이면 $A$의 위수는 각각 $2$, $2$, $6$, $4$, $6$이다.
5. (**격자를 보존하는 군**) $L$이 $\mathbb{R}^2$의 격자이고 $P$가 $\operatorname{O}_L$의 [[subgroup|부분군]]이면, $P$는 유한군이고 $m = |P \cap \operatorname{SO}(2)|$는 $1$, $2$, $3$, $4$, $6$ 가운데 하나이다. $P = \mathrm{Cp}_m$이거나, 실수 $\alpha$가 있어 $\operatorname{Rt}(\alpha)^{-1}P\operatorname{Rt}(\alpha) = \mathrm{Dp}_m$이다.
6. (**점군**) $G$가 평행이동 계수가 $2$인 [[discrete-group-of-isometries-of-rn|강체 운동의 이산군]]이고 $G \subseteq \operatorname{E}(2)$이면 $P_G$는 (5)의 $P$의 조건을 $L = L_G$로 만족한다. 따라서 $P_G$는 열 개의 군 $\mathrm{Cp}_m$, $\mathrm{Dp}_m$($m = 1, 2, 3, 4, 6$) 가운데 정확히 하나와 $\operatorname{O}(2)$에서 켤레이다.
7. (**모두 나타난다**) $\mathrm{Dp}_4$는 $\mathbb{Z}^2$의 전체 점군에 포함되고, $\mathrm{Dp}_6$은 $e_1$과 $\operatorname{Rt}(\pi/3)e_1$이 정하는 격자의 전체 점군에 포함된다. 따라서 (6)의 열 개의 군은 모두 평행이동 계수가 $2$인 어떤 이산군 $G \subseteq \operatorname{E}(2)$의 점군이다.
:::

:::english
Let $n$ be a positive integer. The rotation matrix $\operatorname{Rt}(\theta)$ and the reflection matrix $\operatorname{Rf}(\varphi)$ are as in "Plane Rigid Motions in Matrix Form", $\mathrm{Cp}_m$ and $\mathrm{Dp}_m$ as in "Finite Rotation Groups of the Plane" and "Finite Subgroups of O(2) and E(2)", and $\operatorname{O}(n)$ and $\operatorname{SO}(n)$ are the orthogonal and rotation groups. Lattices $L$ and $\mathbb{Z}$-bases are as in "Lattices in $\mathbb{R}^n$"; the full point group $\operatorname{O}_L = \{A \in \operatorname{O}(n) : AL = L\}$ of $L$, $P_G$ and the translation rank are as in "Translation Lattice and Point Group"; $GL_n(\mathbb{Z})$ is the group of invertible integer matrices, $\operatorname{tr}$ is the trace, and order means the order of an element of a group.

1. (**Trace and order of a rotation matrix**) If $\theta$ is a real number and $t = 2\cos\theta$, then $\operatorname{tr}\operatorname{Rt}(\theta) = t$ and
   $$
   \operatorname{Rt}(\theta)^2 = t\operatorname{Rt}(\theta) - I.
   $$
   The order of $\operatorname{Rt}(\theta)$ is $1$, $2$, $3$, $4$, $6$ exactly when $t$ is $2$, $-2$, $-1$, $0$, $1$, respectively. In particular $2\cos(2\pi/3) = -1$ and $2\cos(\pi/3) = 1$.
2. (**Integer matrices**) If $L$ is a lattice in $\mathbb{R}^n$, $A \in \operatorname{O}_L$, and $B$ is an $n \times n$ matrix whose columns form a $\mathbb{Z}$-basis of $L$, then $B^{-1}AB \in GL_n(\mathbb{Z})$. Hence $\operatorname{tr} A$ is an integer. The order of $A$ is finite.
3. (**The plane**) If $L$ is a lattice in $\mathbb{R}^2$ and $A \in \operatorname{O}_L$, the order of $A$ is one of $1$, $2$, $3$, $4$, $6$. If $\det A = -1$, the order is $2$.
4. (**Space**) If $L$ is a lattice in $\mathbb{R}^3$ and $A \in \operatorname{O}_L$, the order of $A$ is one of $1$, $2$, $3$, $4$, $6$. If $\det A = 1$, the order of $A$ is $1$, $2$, $3$, $4$, $6$ exactly when $\operatorname{tr} A$ is $3$, $-1$, $0$, $1$, $2$, respectively. If $\det A = -1$ and the order of $-A$ is $1$, $2$, $3$, $4$, $6$, the order of $A$ is $2$, $2$, $6$, $4$, $6$, respectively.
5. (**Groups preserving a lattice**) If $L$ is a lattice in $\mathbb{R}^2$ and $P$ is a subgroup of $\operatorname{O}_L$, then $P$ is finite and $m = |P \cap \operatorname{SO}(2)|$ is one of $1$, $2$, $3$, $4$, $6$. Either $P = \mathrm{Cp}_m$, or there is a real number $\alpha$ with $\operatorname{Rt}(\alpha)^{-1}P\operatorname{Rt}(\alpha) = \mathrm{Dp}_m$.
6. (**Point groups**) If $G \subseteq \operatorname{E}(2)$ is a discrete group of rigid motions with translation rank $2$, then $P_G$ satisfies the condition on $P$ in (5) with $L = L_G$. Hence $P_G$ is conjugate in $\operatorname{O}(2)$ to exactly one of the ten groups $\mathrm{Cp}_m$, $\mathrm{Dp}_m$ ($m = 1, 2, 3, 4, 6$).
7. (**All occur**) $\mathrm{Dp}_4$ is contained in the full point group of $\mathbb{Z}^2$, and $\mathrm{Dp}_6$ is contained in the full point group of the lattice determined by $e_1$ and $\operatorname{Rt}(\pi/3)e_1$. Hence each of the ten groups in (6) is the point group of some discrete group $G \subseteq \operatorname{E}(2)$ with translation rank $2$.
:::

## 직관

욕실 바닥에 정사각형, 정삼각형, 정육각형 타일은 빈틈없이 깔 수 있지만 정오각형 타일은 그렇지 않습니다. 이 정리는 타일의 모양보다 더 근본적인 것을 말합니다. 두 방향으로 같은 간격으로 되풀이되는 무늬라면, 무엇을 그려 넣었든 72도 돌려서 포갤 수 없습니다.

까닭은 두 언어의 충돌입니다. 격자의 $\mathbb{Z}$-기저로 좌표를 적으면, 격자를 자기 자신으로 옮기는 행렬은 성분이 모두 정수입니다. 정규직교 기저로 적으면 회전행렬이고 대각합은 $2\cos\theta$입니다. 대각합은 기저를 바꾸어도 그대로이므로 $2\cos\theta$가 정수여야 합니다. $-2$ 이상 $2$ 이하인 정수는 다섯 개뿐입니다. 이 다섯이 위수 $1$, $2$, $3$, $4$, $6$에 하나씩 대응합니다.

공간에서는 대각합이 $1 + 2\cos\theta$로 바뀔 뿐 같은 논증이 통합니다. 네 차원부터는 대각합에 코사인이 둘 섞이므로 하나하나가 정수일 필요가 없습니다. 아래 반례가 그 틈으로 들어온 위수 $5$입니다.

## 증명

:::idea
대각합은 닮은 행렬에서 같다. 정수행렬과 닮았으므로 정수이고, 회전이므로 $2\cos\theta$이다. 남는 다섯 값에서 위수를 $\operatorname{Rt}(\theta)^2 = t\operatorname{Rt}(\theta) - I$로 읽는다.
:::

:::hint[(1)]
$R = \operatorname{Rt}(\theta)$로 두고 $R^3$을 $R$과 $I$의 일차결합으로 적어라.
:::

:::hint[(4)]
$\det A = -1$인 $3 \times 3$ 행렬이면 $A$의 홀수 번째 거듭제곱의 행렬식은 얼마인가?
:::

:::proof
**1의 증명.** $R = \operatorname{Rt}(\theta)$라 하자. 정의에서 $\operatorname{tr} R = 2\cos\theta = t$이고 $R + R^{-1} = R + \operatorname{Rt}(-\theta) = tI$이다. $R$을 곱하면 $R^2 = tR - I$이다. 다시 $R$을 곱하면
$$
\begin{aligned}
R^3 &= tR^2 - R \\
&= (t^2 - 1)R - tI
\end{aligned}
$$
이다.

$R = I$이면 $t = 2$이다. $t = 2$이면 $\cos\theta = 1$, $\sin\theta = 0$이므로 $R = I$이다. 같은 까닭으로 $R = -I$인 것은 정확히 $t = -2$일 때이다. $R \ne \pm I$이면 $\sin\theta \ne 0$이므로 $R$은 $I$의 실수배가 아니다. 이때 실수 $x$, $y$에서 $xR + yI = 0$이면 $x = y = 0$이다. 다음은 $R \ne \pm I$일 때 성립한다.

- $R^2 = \pm I$인 것은 $tR = (1 \pm 1)I$, 곧 $t = 0$이고 부호가 $-$일 때뿐이다. 따라서 위수가 $2$인 것은 없고, $R^2 = -I$인 것은 정확히 $t = 0$일 때이다.
- $R^3 = I$인 것은 정확히 $t^2 = 1$이고 $-t = 1$일 때, 곧 $t = -1$일 때이다.
- $R^3 = -I$인 것은 정확히 $t^2 = 1$이고 $-t = -1$일 때, 곧 $t = 1$일 때이다.

위수가 $2$인 것은 $R \ne I$이고 $R^2 = I$인 것이므로 $R = -I$, 곧 $t = -2$일 때이다. $R$의 위수가 $3$인 것은 정확히 $R \ne I$이고 $R^3 = I$일 때이다. $-I$의 세제곱은 $I$가 아니므로 이것은 $t = -1$일 때이다. 위수가 $4$이면 $R^2$은 위수가 $2$인 회전행렬이므로 $R^2 = -I$이고 $t = 0$이다. 거꾸로 $R^2 = -I$이면 $R^4 = I$이고 $R^2 \ne I$이므로 위수는 $4$이다. 위수가 $6$이면 $R^3$은 위수가 $2$인 회전행렬이므로 $R^3 = -I$이고, $R^2 \ne I$이므로 $R \ne \pm I$이어서 $t = 1$이다. 거꾸로 $t = 1$이면 $R \ne \pm I$이고 $R^3 = -I$, $R^6 = I$이며 $R^2 \ne I$이므로 위수는 $6$이다.

$\operatorname{Rt}(2\pi/3)$과 $\operatorname{Rt}(\pi/3)$의 위수는 $3$과 $6$이므로([[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]의 (1)) 끝 문장이 나온다.

**2의 증명.** $b_1, \dots, b_n$이 $B$의 열이면 $Ab_1, \dots, Ab_n$은 $AL = L$의 $\mathbb{Z}$-기저이다([[lattice-in-rn|ℝⁿ 의 격자]]의 (4)). 이것은 $AB$의 열이므로 $AB = BQ$인 $Q \in GL_n(\mathbb{Z})$가 있고(같은 항목의 (1)의 (ii)) $B^{-1}AB = Q$이다. 닮은 행렬의 대각합은 같으므로([[similarity-invariants|닮은 행렬의 행렬식과 대각합]]의 (1)) $\operatorname{tr} A = \operatorname{tr} Q$는 정수이다. $\operatorname{O}_L$은 유한군이므로([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (4)의 (i)) $A$의 위수는 유한하다([[order-divides-group-order|위수는 군의 위수의 약수]]의 (2)).

**3의 증명.** $\det A = 1$이면 $A = \operatorname{Rt}(\theta)$인 $\theta$가 있고 $t = 2\cos\theta$는 (2)에 의해 $-2$ 이상 $2$ 이하인 정수이다. (1)에 의해 위수는 다섯 값 가운데 하나이다. $\det A = -1$이면 $A = \operatorname{Rf}(\varphi)$이고 $A \ne I$, $A^2 = I$이다([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (1), (2)).

**4의 증명.** $\det A = 1$이면 $A = \operatorname{Rot}(u, \theta)$인 단위벡터 $u$와 실수 $\theta$가 있고([[euler-rotation-theorem|오일러의 회전축 정리]]의 (2)) $\operatorname{tr} A = 1 + 2\cos\theta$이다([[rotation-about-an-axis|축과 각으로 정한 회전]]의 (4)). $t = 2\cos\theta = \operatorname{tr} A - 1$은 (2)에 의해 $-2$ 이상 $2$ 이하인 정수이다. 자연수 $k$에서 $A^k = I$인 것과 $\operatorname{Rt}(\theta)^k = I$인 것은 모두 정확히 $k\theta \in 2\pi\mathbb{Z}$일 때이므로([[rotation-about-an-axis|같은 항목]]의 (5)와 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (1)) $A$와 $\operatorname{Rt}(\theta)$의 위수는 같다. (1)에서 결론이 나온다.

$\det A = -1$이면 $\det(-A) = 1$이고 $-A \in \operatorname{O}_L$이므로 $-A$의 위수 $m$은 앞의 다섯 값 가운데 하나이다. $k$가 자연수이고 $A^k = I$라 하자. $\det(A^k) = (-1)^k$이므로 $k$는 짝수이고, $(-A)^k = A^k = I$이므로 $m \mid k$이다. 거꾸로 $k$가 짝수이고 $m \mid k$이면 $A^k = (-A)^k = I$이다. 따라서 $A$의 위수는 $m$의 배수인 가장 작은 짝수이고, $m = 1, 2, 3, 4, 6$에서 차례로 $2, 2, 6, 4, 6$이다.

**5의 증명.** $P$는 유한군 $\operatorname{O}_L$의 부분군이다. $P \cap \operatorname{SO}(2)$는 원소가 $m$개인 $\operatorname{SO}(2)$의 부분군이므로 $\mathrm{Cp}_m$이고([[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]의 (2)) 위수가 $m$인 $\operatorname{Rt}(2\pi/m)$이 $\operatorname{O}_L$에 든다. (3)에 의해 $m$은 다섯 값 가운데 하나이다. 나머지는 [[finite-subgroups-of-o2|O(2)와 E(2)의 유한 부분군]]의 (2)이다.

**6의 증명.** $L_G$는 격자이고 $P_G$는 $\operatorname{O}_{L_G}$의 부분군이므로([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (4)의 (iv)) (5)를 쓸 수 있다. 열 개의 군은 서로 켤레가 아니므로([[finite-subgroups-of-o2|O(2)와 E(2)의 유한 부분군]]의 (3)) 정확히 하나이다.

**7의 증명.** $M = \operatorname{Rf}(0)$이라 하자. $\operatorname{Rt}(\pi/2)$와 $M$은 성분이 정수이므로 $\mathbb{Z}^2$을 $\mathbb{Z}^2$ 안으로 보내고, 따라서 $\operatorname{O}_{\mathbb{Z}^2}$에 든다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (4)의 (i)). $\mathrm{Dp}_4$의 원소는 이 둘의 거듭제곱의 곱이므로 $\mathrm{Dp}_4 \subseteq \operatorname{O}_{\mathbb{Z}^2}$이다.

$\rho = \operatorname{Rt}(\pi/3)$이라 하면 $\sin(\pi/3) \ne 0$이므로 $e_1$, $\rho e_1$은 기저이고 격자 $L$을 정한다. (1)에서 $\rho^2 = \rho - I$이므로 $\rho(\rho e_1) = \rho e_1 - e_1 \in L$이고 $\rho L \subseteq L$이다. $Me_1 = e_1$이고 $M\rho = \rho^{-1}M$이며 $\rho(I - \rho) = I$에서 $\rho^{-1} = I - \rho$이므로 $M\rho e_1 = \rho^{-1}e_1 = e_1 - \rho e_1 \in L$이다. 따라서 $ML \subseteq L$이다. $\rho$, $M \in \operatorname{O}_L$이므로 $\mathrm{Dp}_6 \subseteq \operatorname{O}_L$이다.

$m = 1, 2, 4$이면 $\mathrm{Cp}_m \subseteq \mathrm{Dp}_m \subseteq \mathrm{Dp}_4$이고 $m = 3, 6$이면 $\mathrm{Cp}_m \subseteq \mathrm{Dp}_m \subseteq \mathrm{Dp}_6$이다. 따라서 열 개의 군 $P$마다 $P \subseteq \operatorname{O}_L$인 격자 $L$이 있다. $G = \{(A, b) : A \in P,\ b \in L\}$이라 하자. $(A, b)(A', b') = (AA', Ab' + b)$이고 $(A, b)^{-1} = (A^{-1}, -A^{-1}b)$이므로 $G$는 부분군이고 $L_G = L$, $P_G = P$이다. $L$은 [[lattice-in-rn|격자]]이므로 그 항목의 (3)에 의해 이산 부분군이고 $P$는 유한군이므로 $G$는 이산이다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (7)). $L$의 $\mathbb{Z}$-기저의 길이가 $2$이므로 평행이동 계수는 $2$이다.
:::

## 예시와 반례

:::example[육각형 격자에서 본 60도 회전]
$\rho = \operatorname{Rt}(\pi/3)$이라 하고 $L$이 $e_1$과 $\rho e_1$이 정하는 격자라 합시다. $\rho$는 $e_1$을 $\rho e_1$로, $\rho e_1$을 $-e_1 + \rho e_1$로 보내므로 이 $\mathbb{Z}$-기저로 적은 행렬은
$$
\begin{pmatrix} 0 & -1 \\ 1 & 1 \end{pmatrix}
$$
입니다. 성분은 정수이고 대각합은 $1 = 2\cos(\pi/3)$입니다. 표준기저로 적은 행렬에는 $\sqrt{3}/2$가 나오지만 대각합은 같습니다.
:::

:::counterexample[네 차원의 위수 5]
$c_1 = \cos(2\pi/5)$, $c_2 = \cos(4\pi/5)$라 하고, $\mathbb{R}^4$의 앞의 두 좌표를 $2\pi/5$만큼, 뒤의 두 좌표를 $4\pi/5$만큼 돌리는 직교행렬을 $R$이라 합시다. $R$의 위수는 $5$입니다. $v_0 = (1, 0, 1, 0)$이고 $v_k = R^kv_0$이라 합시다. $R(v_0 + \cdots + v_4) = v_0 + \cdots + v_4$이고 $R$이 고정하는 벡터는 $0$뿐이므로 $v_0 + \cdots + v_4 = 0$입니다. 첫째 좌표를 읽으면 $1 + 2c_1 + 2c_2 = 0$입니다. 그래서 $\langle v_j, v_j \rangle = 2$이고 $j \ne k$이면 $\langle v_j, v_k \rangle = c_1 + c_2 = -\tfrac{1}{2}$입니다.

$x_1v_1 + \cdots + x_4v_4 = 0$이고 $s = x_1 + \cdots + x_4$이면, $v_k$와 내적하여 $\tfrac{5}{2}x_k = \tfrac{1}{2}s$를 얻습니다. 네 식을 더하면 $\tfrac{5}{2}s = 2s$이므로 $s = 0$이고 $x_k$는 모두 $0$입니다. 따라서 $v_1, \dots, v_4$는 $\mathbb{R}^4$의 기저이고 격자 $L$을 정합니다. $v_0 = -v_1 - v_2 - v_3 - v_4 \in L$이고 $R$은 $v_k$를 $v_{k+1}$로($v_4$는 $v_0$으로) 보내므로 $RL \subseteq L$입니다. 네 차원에서는 위수 $5$가 격자를 보존합니다.
:::

:::counterexample[격자가 없으면 제한도 없다]
$\operatorname{Rt}(2\pi/5)$가 생성하는 $\mathrm{Cp}_5$에서 $\{(A, 0) : A \in \mathrm{Cp}_5\}$는 유한군이므로 이산입니다. 점군은 $\mathrm{Cp}_5$이고 위수가 $5$인 원소가 있습니다. (6)에서 평행이동 계수가 $2$라는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[위수가 $8$인 회전행렬이 보존하는 $\mathbb{R}^2$의 격자가 있는가?]
없습니다. (3)에 의해 위수는 $1$, $2$, $3$, $4$, $6$ 가운데 하나입니다. 각이 $\pi/4$이면 대각합이 $\sqrt{2}$여서 정수가 아닌 것으로도 알 수 있습니다.
:::

:::check[$\operatorname{tr} A$가 정수인 회전행렬 $A$는 언제나 어떤 평면의 격자를 보존하는가?]
그렇습니다. (1)에 의해 $A$의 위수는 $1$, $2$, $3$, $4$, $6$ 가운데 하나이므로 $A$는 $\mathrm{Cp}_4$나 $\mathrm{Cp}_6$에 듭니다. 유한한 부분군은 원소의 개수로 정해지기 때문입니다. (7)의 두 격자 가운데 하나를 $A$가 보존합니다.
:::
