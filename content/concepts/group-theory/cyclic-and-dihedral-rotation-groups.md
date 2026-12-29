---
title: 공간의 순환 회전군과 이면체 회전군
title_en: Cyclic and Dihedral Rotation Groups in Space
aliases: [공간의 순환 회전군, 이면체 회전군, 한 직선을 지키는 유한 회전군, cyclic rotation groups in space, dihedral rotation groups]
kind: theorem
field: group-theory
msc: ["20H15", "51N20"]
level: undergrad
summary: "평면의 유한한 직교행렬의 군을 공간의 회전군으로 세우면 순환 회전군과 이면체 회전군이 된다. 한 직선을 자기 자신으로 보내는 유한 회전군은 이 둘뿐이고, 회전극의 형이 (N, N) 이거나 (2, 2, n) 인 회전군이 바로 이것들이다. 이면체 회전군에서는 거울 대신 반바퀴 회전이 뒤집는 일을 한다."
requires: [real-function-space, matrix-vector-product, matrix-product, determinant, standard-inner-product, standard-basis, orthogonal-matrix, positively-oriented-orthonormal-basis, number-of-elements-is-unique, group, subgroup, cyclic-subgroup, order-of-an-element, group-homomorphism, group-isomorphism, integers-modulo-n, external-direct-product, dihedral-group, stabilizer-and-fixed-points, rotation-group, rotation-about-an-axis, plane-isometries-in-matrix-form, finite-rotation-groups-of-the-plane, finite-subgroups-of-o2, poles-of-a-rotation-group, pole-equation]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7c. Klein subgroups, Theorem 7.17 과 증명의 (1), (6), (7), p.168–170"
    checked: original
    note: "출처는 O₂ 를 SO₃ 에 넣는 사상을 det U 를 마지막 자리에 두는 식으로 적고 순환군과 이면체군이 이렇게 나타난다고 한다. 진술의 A^↑ 이 이 사상이다. 등식의 해 가운데 궤도가 둘인 것이 순환군이라고 적고, (2, 2, n) 인 군이 이면체군이라는 단계는 연습으로 남긴다. (3)–(6)의 증명은 여기서 적은 것이다."
  - ref: martelli-geometric-topology
    loc: "6.2.7 Lie subgroups of SO(3), Proposition 6.2.15 와 증명, p.167–168"
    checked: original
    note: "출처는 궤도가 둘이면 두 회전극이 마주 보는 점이고 군이 순환군이며, 안정자의 위수가 (2, 2, n)이면 지표가 2 인 순환 부분군이 있어 각기둥의 대칭군이 된다고 짧게 적는다. (5)의 두 경우이다. 리 부분군 전체를 켤레로 나눈 목록에는 한 축의 회전 전체 SO(2)와 거기에 수직인 축의 반바퀴 회전을 더한 군도 있고, 반례 '무한한 회전군'의 두 군이 이것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{O}(2)$, $\operatorname{SO}(3)$은 [[rotation-group|직교군과 회전군]], $\operatorname{Rot}(u, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]], $\operatorname{Rt}$와 $\operatorname{Rf}$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], $\mathrm{Cp}_n$은 [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]], $\mathrm{Dp}_n$은 [[finite-subgroups-of-o2|O(2)와 E(2)의 유한 부분군]]의 것이다. 회전극, 그 위수, 회전극의 형, $G_p$는 [[poles-of-a-rotation-group|유한 회전군의 회전극]]의 것이다. $e_1$, $e_2$, $e_3$은 [[standard-basis|표준기저]]이고 $\cong$는 [[group-isomorphism|군의 동형]]이다.

**평면의 행렬을 공간에 세우기.** $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \operatorname{O}(2)$에 대하여
$$
A^{\uparrow} = \begin{pmatrix} a & b & 0 \\ c & d & 0 \\ 0 & 0 & \det A \end{pmatrix}
$$
로 둔다. $\operatorname{O}(2)$의 부분집합 $K$에 대하여 $K^{\uparrow} = \{A^{\uparrow} : A \in K\}$로 쓴다.

**두 회전군.** 자연수 $n$과 정수 $k$에 대하여 $a_k = (\cos\tfrac{\pi k}{n}, \sin\tfrac{\pi k}{n}, 0)$이라 하고
$$
\begin{aligned}
\mathrm{Cs}_n &= \{\operatorname{Rot}(e_3, 2\pi k/n) : k \in \mathbb{Z}\}, \\
\mathrm{Ds}_n &= \mathrm{Cs}_n \cup \{\operatorname{Rot}(a_k, \pi) : k \in \mathbb{Z}\}
\end{aligned}
$$
로 둔다. $\mathrm{Ds}_n$은 $n \ge 2$에서만 쓴다. $\mathrm{Cs}_n$을 공간의 **순환 회전군**, $\mathrm{Ds}_n$을 **이면체 회전군**이라 한다.

다음이 성립한다.

1. (**세우기의 성질**) $A$에서의 값이 $A^{\uparrow}$인 함수는 $\operatorname{O}(2)$에서 $\operatorname{SO}(3)$으로의 단사인 [[group-homomorphism|준동형]]이고, 그 상은 $ge_3 \in \{e_3, -e_3\}$인 $g \in \operatorname{SO}(3)$ 전체이다. 실수 $\theta$, $\varphi$에서 $\operatorname{Rt}(\theta)^{\uparrow} = \operatorname{Rot}(e_3, \theta)$이고, $a = (\cos\tfrac{\varphi}{2}, \sin\tfrac{\varphi}{2}, 0)$이면 $\operatorname{Rf}(\varphi)^{\uparrow} = \operatorname{Rot}(a, \pi)$이다.
2. (**원소와 동형**) $\mathrm{Cs}_n = \mathrm{Cp}_n^{\uparrow}$은 원소가 $n$개인 순환군이다. $n \ge 2$이면 $\mathrm{Ds}_n = \mathrm{Dp}_n^{\uparrow}$은 원소가 $2n$개인 군이고, $\mathrm{Cs}_n$에 들지 않는 원소는 위수가 $2$인 $\operatorname{Rot}(a_k, \pi)$($0 \le k \le n - 1$)의 $n$개이다. $\mathrm{Ds}_2 \cong \mathbb{Z}_2 \times \mathbb{Z}_2$이고 $n \ge 3$이면 $\mathrm{Ds}_n \cong D_n$([[dihedral-group|이면체군]])이다. $\mathrm{Ds}_n$은 순환군이 아니다. 또
   $$
   \begin{aligned}
   \mathrm{Ds}_2 = \{&I,\ \operatorname{diag}(1, -1, -1), \\
   &\operatorname{diag}(-1, 1, -1), \\
   &\operatorname{diag}(-1, -1, 1)\}
   \end{aligned}
   $$
   이다.
3. (**회전극**) $n \ge 2$이면 $\mathrm{Cs}_n$의 회전극은 $e_3$과 $-e_3$이고 형은 $(n, n)$이다. $n \ge 2$이면 $\mathrm{Ds}_n$의 회전극의 형은 $(2, 2, n)$이고, 궤도는 위수가 $n$인 $\{e_3, -e_3\}$과 위수가 $2$인 $\{a_k : k\text{는 짝수}\}$, $\{a_k : k\text{는 홀수}\}$이다. 뒤의 두 궤도의 원소는 $n$개씩이다.
4. (**한 직선을 지키는 군**) $G$가 $\operatorname{SO}(3)$의 유한한 부분군이고 $p$가 단위벡터이며 모든 $g \in G$에서 $gp$가 $p$이거나 $-p$라 하자. $n = |G_p|$라 하자.
   - (i) $G = G_p$이면, $Qp = e_3$인 모든 $Q \in \operatorname{SO}(3)$에서 $QGQ^{-1} = \mathrm{Cs}_n$이다. 이런 $Q$는 있다.
   - (ii) $G \ne G_p$이고 $n \ge 2$이면, $Qp = e_3$이고 $QGQ^{-1} = \mathrm{Ds}_n$인 $Q \in \operatorname{SO}(3)$이 있다.
   - (iii) $G \ne G_p$이고 $n = 1$이면, $QGQ^{-1} = \mathrm{Cs}_2$인 $Q \in \operatorname{SO}(3)$이 있다.
5. (**회전극의 형으로 가리기**) $G$가 $\operatorname{SO}(3)$의 유한한 부분군이고 $N = |G|$라 하자. $N = 1$이면 $G = \mathrm{Cs}_1$이다. $N \ge 2$이고 회전극의 형이 $(N, N)$이면 $G$는 $\operatorname{SO}(3)$에서 $\mathrm{Cs}_N$과 켤레이다. $n \ge 2$이고 회전극의 형이 $(2, 2, n)$이면 $N = 2n$이고 $G$는 $\operatorname{SO}(3)$에서 $\mathrm{Ds}_n$과 켤레이다.
6. (**포함과 반 칸 돌리기**) $m \mid n$이면 $\mathrm{Cs}_m \subseteq \mathrm{Cs}_n$이고, 이에 더해 $m \ge 2$이면 $\mathrm{Ds}_m \subseteq \mathrm{Ds}_n$이다. $n \ge 2$이고 $R = \operatorname{Rot}(e_3, \pi/n)$이면 $R\,\mathrm{Ds}_n R^{-1} = \mathrm{Ds}_n$이고, 모든 정수 $k$에서 $R \operatorname{Rot}(a_k, \pi) R^{-1} = \operatorname{Rot}(a_{k+1}, \pi)$이다.
:::

:::english
$\operatorname{O}(2)$, $\operatorname{SO}(3)$ are as in "Orthogonal and Rotation Groups", $\operatorname{Rot}(u, \theta)$ as in "Rotations Given by Axis and Angle", $\operatorname{Rt}$ and $\operatorname{Rf}$ as in "Rigid Motions of the Plane in Matrix Form", $\mathrm{Cp}_n$ as in "Finite Rotation Groups of the Plane", and $\mathrm{Dp}_n$ as in "Finite Subgroups of O(2) and E(2)". Poles, their orders, pole types and $G_p$ are as in "Poles of a Finite Rotation Group". $e_1$, $e_2$, $e_3$ is the standard basis and $\cong$ means isomorphic as groups.

**Standing a plane matrix up in space.** For $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \operatorname{O}(2)$ put
$$
A^{\uparrow} = \begin{pmatrix} a & b & 0 \\ c & d & 0 \\ 0 & 0 & \det A \end{pmatrix}.
$$
For a subset $K$ of $\operatorname{O}(2)$ write $K^{\uparrow} = \{A^{\uparrow} : A \in K\}$.

**Two rotation groups.** For a positive integer $n$ and an integer $k$ let $a_k = (\cos\tfrac{\pi k}{n}, \sin\tfrac{\pi k}{n}, 0)$ and put
$$
\begin{aligned}
\mathrm{Cs}_n &= \{\operatorname{Rot}(e_3, 2\pi k/n) : k \in \mathbb{Z}\}, \\
\mathrm{Ds}_n &= \mathrm{Cs}_n \cup \{\operatorname{Rot}(a_k, \pi) : k \in \mathbb{Z}\}.
\end{aligned}
$$
$\mathrm{Ds}_n$ is used only for $n \ge 2$. $\mathrm{Cs}_n$ is called a **cyclic rotation group** in space and $\mathrm{Ds}_n$ a **dihedral rotation group**.

The following hold.

1. (**Properties**) The function with value $A^{\uparrow}$ at $A$ is an injective homomorphism from $\operatorname{O}(2)$ to $\operatorname{SO}(3)$, and its image consists of all $g \in \operatorname{SO}(3)$ with $ge_3 \in \{e_3, -e_3\}$. For real $\theta$, $\varphi$ we have $\operatorname{Rt}(\theta)^{\uparrow} = \operatorname{Rot}(e_3, \theta)$, and $\operatorname{Rf}(\varphi)^{\uparrow} = \operatorname{Rot}(a, \pi)$ with $a = (\cos\tfrac{\varphi}{2}, \sin\tfrac{\varphi}{2}, 0)$.
2. (**Elements and isomorphism**) $\mathrm{Cs}_n = \mathrm{Cp}_n^{\uparrow}$ is a cyclic group with $n$ elements. If $n \ge 2$, then $\mathrm{Ds}_n = \mathrm{Dp}_n^{\uparrow}$ is a group with $2n$ elements, and its elements outside $\mathrm{Cs}_n$ are the $n$ rotations $\operatorname{Rot}(a_k, \pi)$, $0 \le k \le n - 1$, of order $2$. We have $\mathrm{Ds}_2 \cong \mathbb{Z}_2 \times \mathbb{Z}_2$, and $\mathrm{Ds}_n \cong D_n$ (the dihedral group) if $n \ge 3$. $\mathrm{Ds}_n$ is not cyclic. Also
   $$
   \begin{aligned}
   \mathrm{Ds}_2 = \{&I,\ \operatorname{diag}(1, -1, -1), \\
   &\operatorname{diag}(-1, 1, -1), \\
   &\operatorname{diag}(-1, -1, 1)\}.
   \end{aligned}
   $$
3. (**Poles**) If $n \ge 2$, the poles of $\mathrm{Cs}_n$ are $e_3$ and $-e_3$, and its pole type is $(n, n)$. If $n \ge 2$, the pole type of $\mathrm{Ds}_n$ is $(2, 2, n)$, and the orbits are $\{e_3, -e_3\}$, of order $n$, and $\{a_k : k \text{ even}\}$, $\{a_k : k \text{ odd}\}$, of order $2$. Each of the last two orbits has $n$ elements.
4. (**Groups preserving a line**) Let $G$ be a finite subgroup of $\operatorname{SO}(3)$ and $p$ a unit vector such that $gp$ is $p$ or $-p$ for every $g \in G$. Let $n = |G_p|$.
   - (i) If $G = G_p$, then $QGQ^{-1} = \mathrm{Cs}_n$ for every $Q \in \operatorname{SO}(3)$ with $Qp = e_3$. Such $Q$ exist.
   - (ii) If $G \ne G_p$ and $n \ge 2$, there is $Q \in \operatorname{SO}(3)$ with $Qp = e_3$ and $QGQ^{-1} = \mathrm{Ds}_n$.
   - (iii) If $G \ne G_p$ and $n = 1$, there is $Q \in \operatorname{SO}(3)$ with $QGQ^{-1} = \mathrm{Cs}_2$.
5. (**Recognition by pole type**) Let $G$ be a finite subgroup of $\operatorname{SO}(3)$ and $N = |G|$. If $N = 1$, then $G = \mathrm{Cs}_1$. If $N \ge 2$ and the pole type is $(N, N)$, then $G$ is conjugate to $\mathrm{Cs}_N$ in $\operatorname{SO}(3)$. If $n \ge 2$ and the pole type is $(2, 2, n)$, then $N = 2n$ and $G$ is conjugate to $\mathrm{Ds}_n$ in $\operatorname{SO}(3)$.
6. (**Inclusions and half steps**) If $m \mid n$, then $\mathrm{Cs}_m \subseteq \mathrm{Cs}_n$, and if moreover $m \ge 2$, then $\mathrm{Ds}_m \subseteq \mathrm{Ds}_n$. If $n \ge 2$ and $R = \operatorname{Rot}(e_3, \pi/n)$, then $R\,\mathrm{Ds}_n R^{-1} = \mathrm{Ds}_n$, and $R \operatorname{Rot}(a_k, \pi) R^{-1} = \operatorname{Rot}(a_{k+1}, \pi)$ for every integer $k$.
:::

## 직관

종이에 정삼각형을 그려 책상 위에 놓았다고 합시다. 종이를 책상에 붙인 채로는 거울에 비춘 모양을 만들 수 없습니다. 그러나 종이를 들어 올려 뒤집으면 됩니다. 평면의 반사는 공간에서 보면 거울 직선을 축으로 한 반바퀴 회전입니다. 뒤집으면 위를 보던 면이 아래를 봅니다. 그래서 $A$를 공간에 세울 때 셋째 자리에 $\det A$를 둡니다. 회전이면 $1$, 반사이면 $-1$입니다.

이렇게 세우면 평면에서 얻은 분류가 그대로 공간의 결과가 됩니다. 공간의 회전군이 한 직선을 자기 자신으로 보내면, 그 직선을 셋째 축으로 돌려 놓았을 때 군의 원소는 모두 $A^{\uparrow}$ 꼴입니다. 평면의 유한군은 회전만 있거나 회전과 같은 수의 반사가 있는 것뿐이었으므로, 여기서도 $\mathrm{Cs}_n$과 $\mathrm{Ds}_n$ 둘뿐입니다.

$n = 1$에서는 조심할 것이 있습니다. 평면에서 $\mathrm{Dp}_1$은 거울 하나의 군이고 $\mathrm{Cp}_2$는 반바퀴 회전의 군이어서 서로 달랐습니다. 공간에 세우면 둘 다 반바퀴 회전 하나의 군이 되고, 축만 다릅니다. 그래서 $\mathrm{Ds}_1$을 따로 두지 않습니다.

## 증명

:::idea
셋째 축을 지키는 회전은 평면의 직교행렬을 세운 것이다. 유한한 평면의 군의 분류를 그대로 옮긴다. 회전극의 형이 주어지면 원소가 하나나 둘인 궤도가 지켜지는 직선을 알려 준다.
:::

:::hint[(4)]
$p$를 $e_3$으로 보내는 회전으로 켤레하면 군은 $K^{\uparrow}$ 꼴이다. $K$는 $\operatorname{O}(2)$의 어떤 부분군인가?
:::

:::hint[(5)]
형이 $(2, 2, n)$이면 위수가 $n$인 궤도의 원소는 몇 개인가? 그 가운데 하나를 고정하는 원소는 나머지 하나를 어디로 보내는가?
:::

:::proof
**1의 증명.** 행렬의 곱을 성분으로 계산하면 $(AB)^{\uparrow} = A^{\uparrow}B^{\uparrow}$이다. 마지막 성분에서는 $\det(AB) = \det A \det B$를 쓴다. $A^{\uparrow}$의 세 열은 정규직교 열이고 $\det A^{\uparrow} = (\det A)^2 = 1$이므로 $A^{\uparrow} \in \operatorname{SO}(3)$이다([[orthogonal-matrix|직교행렬]]의 (2)). $A^{\uparrow}$는 $A$를 정하므로 단사이다. $A^{\uparrow}e_3 = (\det A)e_3$이다. 거꾸로 $g \in \operatorname{SO}(3)$이고 $ge_3 = \varepsilon e_3$, $\varepsilon \in \{1, -1\}$이라 하자. $g$의 셋째 열은 $\varepsilon e_3$이다. $g^{T} = g^{-1}$도 $e_3$을 $\varepsilon e_3$으로 보내므로 $g$의 셋째 행도 $(0, 0, \varepsilon)$이다. 따라서 $g$는 왼쪽 위의 $2 \times 2$ 행렬 $A$와 $\varepsilon$으로 이루어지고, $g^Tg = I$에서 $A^TA = I_2$이며, $1 = \det g = \varepsilon\det A$에서 $\varepsilon = \det A$이다. 곧 $g = A^{\uparrow}$이다.

$\operatorname{Rt}(\theta)^{\uparrow} = \operatorname{Rot}(e_3, \theta)$는 축과 각으로 정한 회전의 (7)이다. $w = (-\sin\tfrac{\varphi}{2}, \cos\tfrac{\varphi}{2}, 0)$이라 하면 $a, w, e_3$은 양의 방향 정규직교 기저이고($a \times w = e_3$), 행렬로 적은 평면의 강체 운동의 (3)에 의해 $\operatorname{Rf}(\varphi)^{\uparrow}$는 $a$를 $a$로, $w$를 $-w$로, $e_3$을 $-e_3$으로 보낸다. 축과 각으로 정한 회전의 (3)에 의해 이것은 $\operatorname{Rot}(a, \pi)$이다.

**2의 증명.** $\operatorname{Rt}(2\pi k/n)^{\uparrow} = \operatorname{Rot}(e_3, 2\pi k/n)$이고 $\operatorname{Rf}(2\pi k/n)^{\uparrow} = \operatorname{Rot}(a_k, \pi)$이므로 $\mathrm{Cs}_n = \mathrm{Cp}_n^{\uparrow}$, $\mathrm{Ds}_n = \mathrm{Dp}_n^{\uparrow}$이다. 단사인 준동형이므로 $\mathrm{Cs}_n \cong \mathrm{Cp}_n$이고 $\mathrm{Ds}_n \cong \mathrm{Dp}_n$이다. 원소의 개수와 동형은 평면의 유한 회전군의 (1)과 O(2)와 E(2)의 유한 부분군의 (1), (5)에서 나온다. $\operatorname{Rot}(a_k, \pi)$의 제곱은 $I$이고 자신은 $I$가 아니므로 위수는 $2$이다. $\mathbb{Z}_2 \times \mathbb{Z}_2$에는 위수가 $4$인 원소가 없고 $D_n$은 아벨군이 아니므로([[dihedral-group|이면체군]]의 (7)) $\mathrm{Ds}_n$은 순환군이 아니다. $n = 2$이면 $\mathrm{Dp}_2 = \{I, -I, M, -M\}$, $M = \operatorname{diag}(1, -1)$이고, 이들을 세운 것이 차례로 $I$, $\operatorname{diag}(-1, -1, 1)$, $\operatorname{diag}(1, -1, -1)$, $\operatorname{diag}(-1, 1, -1)$이다.

**3의 증명.** $\mathrm{Cs}_n$의 $I$ 아닌 원소는 $e_3$과 $-e_3$만 고정하므로 앞의 말이 성립한다. $\mathrm{Ds}_n$의 회전극은 $e_3$, $-e_3$과, $\operatorname{Rot}(a_k, \pi)$가 고정하는 $a_k$, $-a_k = a_{k+n}$이다. $\mathrm{Ds}_n$에서 $e_3$의 안정자는 $\mathrm{Cs}_n$이고 $\operatorname{Rot}(a_0, \pi)e_3 = -e_3$이므로 $\{e_3, -e_3\}$은 위수가 $n$인 궤도이다. $a_k$의 궤도를 보자. $\operatorname{Rot}(e_3, 2\pi j/n)a_k = a_{k + 2j}$이고, $\operatorname{Rf}(2\pi j/n)$은 각이 $\tfrac{\pi k}{n}$인 벡터를 각이 $\tfrac{2\pi j}{n} - \tfrac{\pi k}{n}$인 벡터로 보내므로 $\operatorname{Rot}(a_j, \pi)a_k = a_{2j - k}$이다. 따라서 $a_k$의 궤도는 $l$과 $k$의 홀짝이 같은 $a_l$ 전체이다. $a_k = a_l$인 것은 정확히 $2n \mid k - l$일 때이므로 짝수 번호와 홀수 번호의 $a_k$는 서로 다르고 $n$개씩이다. 궤도의 원소가 $n$개이므로 위수는 $2n/n = 2$이다(회전극의 (2)).

**4의 증명.** 축과 각으로 정한 회전의 (3)에 의해 $p, v, w$가 양의 방향 정규직교 기저인 $v$, $w$가 있고, 그러면 $v, w, p$도 양의 방향이다. $v$, $w$, $p$를 차례로 $e_1$, $e_2$, $e_3$으로 보내는 $Q_0 \in \operatorname{SO}(3)$이 있다([[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]의 (5)와 (7)). 이제 $Qp = e_3$인 $Q \in \operatorname{SO}(3)$을 아무것이나 잡자. $QGQ^{-1}$의 원소는 $e_3$을 $e_3$이나 $-e_3$으로 보내므로 (1)에 의해 $QGQ^{-1} = K^{\uparrow}$이고, $K$는 $\operatorname{O}(2)$의 유한한 부분군이다. $QG_pQ^{-1}$은 $K^{\uparrow}$에서 $e_3$의 안정자이고 $(K \cap \operatorname{SO}(2))^{\uparrow}$와 같으므로 $K \cap \operatorname{SO}(2)$의 원소는 $n$개이다. O(2)와 E(2)의 유한 부분군의 (2)를 쓴다.

$G = G_p$이면 $K = \mathrm{Cp}_n$이고 (i)이다. $G \ne G_p$이면 어떤 실수 $\varphi$에서 $\operatorname{Rt}(\varphi/2)^{-1}K\operatorname{Rt}(\varphi/2) = \mathrm{Dp}_n$이다. $Q' = (\operatorname{Rt}(\varphi/2)^{-1})^{\uparrow}Q$로 두면 $Q'p = e_3$이고 $Q'GQ'^{-1} = \mathrm{Dp}_n^{\uparrow}$이다. $n \ge 2$이면 이것이 (ii)이다. $n = 1$이면 $\mathrm{Dp}_1^{\uparrow} = \{I, \operatorname{Rot}(e_1, \pi)\}$이다. $S = \operatorname{Rot}(e_2, -\pi/2)$는 $e_1$을 $e_3$으로 보내므로(축과 각으로 정한 회전의 (7)) $S\,\mathrm{Dp}_1^{\uparrow}S^{-1} = \{I, \operatorname{Rot}(e_3, \pi)\} = \mathrm{Cs}_2$이고(같은 항목의 (6)) (iii)이다.

**5의 증명.** 형이 $(N, N)$이면 위수가 $N$인 회전극 $p$가 있고 $|G_p| = N = |G|$이므로 $G = G_p$이다. (4)의 (i)을 쓴다. 형이 $(2, 2, n)$이면 [[pole-equation|회전극의 등식의 풀이]]에 의해 $N = 2n$이고, 위수가 $n$인 궤도 가운데 하나를 $\{p, q\}$라 하자. 원소는 $N/n = 2$개이다. $n \ge 2$이므로 $I$가 아닌 $g \in G_p$가 있다. $g$는 $\{p, q\}$를 자기 자신으로 보내고 $p$를 고정하므로 $q$도 고정한다. $g$가 고정하는 단위벡터는 $p$와 $-p$뿐이므로 $q = -p$이다(회전극의 (4)). 따라서 모든 $g \in G$에서 $gp \in \{p, -p\}$이고, $|G_p| = n < 2n$이므로 (4)의 (ii)에 의해 $G$는 $\mathrm{Ds}_n$과 켤레이다.

**6의 증명.** $n = mq$이면 $2\pi k/m = 2\pi kq/n$이고 $\pi k/m = \pi kq/n$이므로 포함 관계가 나온다. $R$은 $\mathrm{Cs}_n$의 원소와 교환하고 $Ra_k = a_{k+1}$이다. 축과 각으로 정한 회전의 (6)에 의해 $R\operatorname{Rot}(a_k, \pi)R^{-1} = \operatorname{Rot}(a_{k+1}, \pi)$이고, $k$가 정수 전체를 움직이면 $k + 1$도 그렇다.
:::

## 예시와 반례

:::example[원소가 6개인 두 회전군]
$\mathrm{Cs}_6$은 셋째 축을 60도씩 도는 회전 여섯입니다. $\mathrm{Ds}_3$은 셋째 축을 120도씩 도는 회전 셋과, 수평으로 놓인 세 축의 반바퀴 회전 셋입니다. 세 축의 방향은 각이 0도, 60도, 120도입니다. 앞의 군의 회전극은 둘이고 뒤의 군의 회전극은 여덟입니다. 원소의 개수는 같지만 켤레가 아닙니다.
:::

:::example[Ds₂ 의 세 축은 서로 바뀔 수 있다]
$\mathrm{Ds}_2$에서는 세 좌표축이 똑같은 자격을 갖습니다. $(x_1, x_2, x_3)$을 $(x_3, x_1, x_2)$로 보내는 회전으로 켤레하면 $\mathrm{Ds}_2$는 자기 자신이 되고 세 축은 돌아가며 바뀝니다. $n \ge 3$인 $\mathrm{Ds}_n$에서는 위수가 $n$인 회전극이 $\pm e_3$뿐이므로 셋째 축만 특별합니다.
:::

:::counterexample[무한한 회전군]
유한하다는 조건을 빼면 한 직선을 지키는 회전군은 이 두 가지로 끝나지 않습니다. $\{\operatorname{Rot}(e_3, \theta) : \theta \in \mathbb{R}\}$은 $e_3$을 고정하는 군이지만 원소가 무한히 많습니다. 여기에 수평인 축의 반바퀴 회전을 모두 더한 $\operatorname{O}(2)^{\uparrow}$도 그렇습니다.
:::

## 확인 질문

:::check[$\{I, \operatorname{Rot}(e_1, \pi)\}$와 $\mathrm{Cs}_2$는 $\operatorname{SO}(3)$에서 켤레인가? 평면의 $\mathrm{Dp}_1$과 $\mathrm{Cp}_2$는 어떠했는가?]
켤레입니다. $e_1$을 $e_3$으로 보내는 회전으로 켤레하면 됩니다. 평면의 $\mathrm{Dp}_1$과 $\mathrm{Cp}_2$는 행렬식이 달라 켤레가 아니었습니다. 세운 뒤에는 행렬식이 모두 $1$이 되어 그 차이가 사라집니다.
:::

:::check[$\mathrm{Ds}_4$에서 위수가 $2$인 원소는 몇 개인가?]
다섯입니다. 수평인 축의 반바퀴 회전이 넷이고, $\mathrm{Cs}_4$의 원소 가운데 $\operatorname{Rot}(e_3, \pi)$가 하나 더 있습니다.
:::
