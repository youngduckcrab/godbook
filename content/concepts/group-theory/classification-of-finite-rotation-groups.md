---
title: 유한 회전군의 분류
title_en: Classification of Finite Rotation Groups
aliases: [SO(3)의 유한 부분군, 공간의 유한 회전군의 분류, 클라인의 정리, finite subgroups of SO(3), classification of finite rotation groups]
kind: theorem
field: group-theory
msc: ["20H15", "51N20"]
level: undergrad
summary: "공간의 유한한 회전군은 켤레까지 순환 회전군, 이면체 회전군, 그리고 정사면체, 정팔면체, 정이십면체 회전군뿐이다. 목록의 군은 어느 둘도 켤레가 아니고, 두 유한 회전군이 켤레인 것은 추상군으로 동형인 것과 같다. 유한한 고유 강체 운동의 군도 이것으로 모두 나온다."
requires: [number-of-elements-is-unique, group, subgroup, order-of-an-element, cyclic-subgroup, integers-modulo-n, external-direct-product, dihedral-group, symmetric-group, alternating-group, group-isomorphism, rotation-group, euclidean-group, finite-isometry-group-fixes-a-point, poles-of-a-rotation-group, pole-equation, cyclic-and-dihedral-rotation-groups, tetrahedral-rotation-group, octahedral-rotation-group, icosahedral-rotation-group, icosahedral-group-is-a5, uniqueness-of-polyhedral-rotation-groups]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7c. Klein subgroups, Theorem 7.17, p.168–170"
    checked: original
    note: "출처는 유한 부분군이 순환군, 이면체군, A₄, S₄, A₅ 라는 목록을 진술하고, 등식의 해마다 군을 가려내는 단계를 연습으로 남긴다. 여기서는 그 단계를 앞의 항목들에서 증명하고, 목록을 켤레까지의 분류로 적는다."
  - ref: buchweitz-faber-ingalls-magic-square
    loc: "3 The magic square of rotations and reflections, 3.5, p.5"
    checked: original
    note: "SO(3)의 두 유한 부분군이 켤레인 것은 추상군으로 동형일 때뿐이라는 (3)의 진술과 동형류의 목록이 있다. 증명은 적혀 있지 않다. (1)–(3)의 증명은 여기서 적은 것이다."
  - ref: martelli-geometric-topology
    loc: "6.2.7 Lie subgroups of SO(3), Proposition 6.2.15 와 증명, p.167–168; 12.2.2 Finite groups of quaternions, p.372"
    checked: original
    note: "SO(3)의 자명하지 않은 진부분군인 리 부분군을 켤레까지 나눈 명제이고, 유한한 것은 여기의 순환, 이면체, 정사면체, 정팔면체, 정이십면체 회전군이다. (1)의 내용이다. 증명은 회전극의 등식을 거치며 여기와 같은 길이고, 몇 경우는 짧게 적는다. p.372 는 유한한 부분군만의 목록을 n ≥ 1 과 m ≥ 2 의 범위와 함께 다시 적는다. 이면체군의 첨자는 원소의 개수이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{SO}(3)$은 [[rotation-group|회전군]], $\mathrm{Cs}_n$과 $\mathrm{Ds}_n$은 [[cyclic-and-dihedral-rotation-groups|공간의 순환 회전군과 이면체 회전군]], $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$는 [[tetrahedral-rotation-group|정사면체 회전군]], [[octahedral-rotation-group|정팔면체 회전군]], [[icosahedral-rotation-group|정이십면체 회전군]]이다. 회전극의 형은 [[poles-of-a-rotation-group|유한 회전군의 회전극]], $(A, b)$와 $\operatorname{E}^{+}(3)$은 [[euclidean-group|유클리드 군]]의 것이다. $\operatorname{O}(3)$의 부분집합 $K$에 대하여
$$
K^{\circ} = \{(A, 0) : A \in K\}
$$
으로 쓴다.

다음을 **표준 회전군**이라 하자: $n \ge 1$인 $\mathrm{Cs}_n$, $n \ge 2$인 $\mathrm{Ds}_n$, $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$. 이들은 모두 $\operatorname{SO}(3)$의 유한한 부분군이고, 원소의 개수와 회전극의 형과 동형인 추상군은 다음과 같다.

| 군 | 원소 | 회전극의 형 | 동형인 군 |
|---|---|---|---|
| $\mathrm{Cs}_1$ | $1$ | 회전극 없음 | 자명군 |
| $\mathrm{Cs}_n$, $n \ge 2$ | $n$ | $(n, n)$ | $\mathbb{Z}_n$ |
| $\mathrm{Ds}_2$ | $4$ | $(2, 2, 2)$ | $\mathbb{Z}_2 \times \mathbb{Z}_2$ |
| $\mathrm{Ds}_n$, $n \ge 3$ | $2n$ | $(2, 2, n)$ | $D_n$ |
| $\mathrm{Ts}$ | $12$ | $(2, 3, 3)$ | $A_4$ |
| $\mathrm{Os}$ | $24$ | $(2, 3, 4)$ | $S_4$ |
| $\mathrm{Is}$ | $60$ | $(2, 3, 5)$ | $A_5$ |

다음이 성립한다.

1. (**빠진 것이 없다**) $G$가 $\operatorname{SO}(3)$의 유한한 부분군이면 $QGQ^{-1}$이 표준 회전군인 $Q \in \operatorname{SO}(3)$이 있다.
2. (**겹치는 것이 없다**) 서로 다른 두 표준 회전군은 동형이 아니다. 따라서 (1)의 표준 회전군은 $G$에 대하여 하나뿐이다.
3. (**켤레와 동형**) $G$와 $G'$이 $\operatorname{SO}(3)$의 유한한 부분군이면, $QGQ^{-1} = G'$인 $Q \in \operatorname{SO}(3)$이 있는 것은 정확히 $G \cong G'$일 때이다.
4. (**고유 강체 운동의 군**) $H$가 $\operatorname{E}^{+}(3)$의 유한한 부분군이면 $fHf^{-1} = K^{\circ}$인 $f \in \operatorname{E}^{+}(3)$과 표준 회전군 $K$가 있고, 이런 $K$는 $H$에 대하여 하나뿐이다.
:::

:::english
$\operatorname{SO}(3)$ is the rotation group, $\mathrm{Cs}_n$ and $\mathrm{Ds}_n$ are as in "Cyclic and Dihedral Rotation Groups in Space", and $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$ are the tetrahedral, octahedral and icosahedral rotation groups. Pole types are as in "Poles of a Finite Rotation Group", and $(A, b)$ and $\operatorname{E}^{+}(3)$ are as in "Euclidean Group". For a subset $K$ of $\operatorname{O}(3)$ write
$$
K^{\circ} = \{(A, 0) : A \in K\}.
$$

Call the following the **standard rotation groups**: $\mathrm{Cs}_n$ with $n \ge 1$, $\mathrm{Ds}_n$ with $n \ge 2$, $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$. They are all finite subgroups of $\operatorname{SO}(3)$, and their numbers of elements, pole types and isomorphic abstract groups are as follows.

| Group | Elements | Pole type | Isomorphic to |
|---|---|---|---|
| $\mathrm{Cs}_1$ | $1$ | no poles | trivial group |
| $\mathrm{Cs}_n$, $n \ge 2$ | $n$ | $(n, n)$ | $\mathbb{Z}_n$ |
| $\mathrm{Ds}_2$ | $4$ | $(2, 2, 2)$ | $\mathbb{Z}_2 \times \mathbb{Z}_2$ |
| $\mathrm{Ds}_n$, $n \ge 3$ | $2n$ | $(2, 2, n)$ | $D_n$ |
| $\mathrm{Ts}$ | $12$ | $(2, 3, 3)$ | $A_4$ |
| $\mathrm{Os}$ | $24$ | $(2, 3, 4)$ | $S_4$ |
| $\mathrm{Is}$ | $60$ | $(2, 3, 5)$ | $A_5$ |

The following hold.

1. (**Nothing is missing**) If $G$ is a finite subgroup of $\operatorname{SO}(3)$, there is $Q \in \operatorname{SO}(3)$ such that $QGQ^{-1}$ is a standard rotation group.
2. (**Nothing is repeated**) Two different standard rotation groups are not isomorphic. Hence the standard rotation group in (1) is unique for $G$.
3. (**Conjugate and isomorphic**) If $G$ and $G'$ are finite subgroups of $\operatorname{SO}(3)$, there is $Q \in \operatorname{SO}(3)$ with $QGQ^{-1} = G'$ exactly when $G \cong G'$.
4. (**Groups of proper rigid motions**) If $H$ is a finite subgroup of $\operatorname{E}^{+}(3)$, there are $f \in \operatorname{E}^{+}(3)$ and a standard rotation group $K$ with $fHf^{-1} = K^{\circ}$, and this $K$ is unique for $H$.
:::

## 직관

평면에서는 유한한 회전군이 원소의 개수마다 하나씩이었습니다. 공간에서는 축을 여럿 가질 수 있으니 훨씬 많을 것 같지만, 회전극을 세는 등식이 거의 모든 가능성을 막습니다. 남는 것은 한 축을 도는 군, 거기에 뒤집기를 더한 군, 그리고 축이 여러 방향으로 고르게 퍼진 세 군뿐입니다. 그 셋이 정다면체의 회전군입니다.

분류는 두 물음에 답해야 끝납니다. 목록에 빠진 것이 없는가, 그리고 겹치는 것이 없는가. 첫째는 등식의 해마다 군이 켤레까지 하나로 정해진다는 앞의 정리들을 모으면 됩니다. 둘째는 원소의 개수와 위수가 가장 큰 원소를 견주면 됩니다.

(3)은 덤으로 얻는 놀라운 사실입니다. 두 군이 켤레라는 것은 좌표축을 돌려 놓으면 같다는 기하의 말이고, 동형이라는 것은 곱셈표가 같다는 대수의 말입니다. 유한한 회전군에서는 두 말이 같습니다. 반사를 허용하면 그렇지 않습니다. 180도 회전 하나의 군과 거울 하나의 군은 동형이지만 켤레가 아닙니다.

## 증명

:::idea
회전극의 형은 다섯 가지이고, 형마다 군이 켤레까지 하나이다. 표준 회전군끼리는 원소의 개수, 순환군인지 여부, 원소의 위수로 구별한다.
:::

:::hint[(2)]
원소가 $12$개인 표준 회전군은 셋이다. $\mathrm{Ds}_6$에는 위수가 $6$인 원소가 있다. $\mathrm{Ts}$에는 있는가?
:::

:::proof
표의 내용은 공간의 순환 회전군과 이면체 회전군의 (2), (3), 정사면체 회전군의 (3), (4), 정팔면체 회전군의 (1), (4), (5), 정이십면체 회전군의 (3)과 [[icosahedral-group-is-a5|정이십면체 회전군은 A₅ 와 동형이다]]의 (1), (3)이다.

**1의 증명.** $N = |G|$라 하자. $N = 1$이면 $G = \mathrm{Cs}_1$이다. $N \ge 2$이면 회전극의 (3)과 [[pole-equation|회전극의 등식의 풀이]]에 의해 $G$의 회전극의 형은 $(N, N)$, $(2, 2, n)$($n \ge 2$), $(2, 3, 3)$, $(2, 3, 4)$, $(2, 3, 5)$ 가운데 하나이다. 여기서 회전극의 위수가 $2$ 이상 $N$ 이하라는 것을 썼다. 앞의 두 경우는 공간의 순환 회전군과 이면체 회전군의 (5)에 의해, 뒤의 세 경우는 [[uniqueness-of-polyhedral-rotation-groups|정다면체 회전군의 유일성]]에 의해 $G$는 차례로 $\mathrm{Cs}_N$, $\mathrm{Ds}_n$, $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$와 켤레이다.

**2의 증명.** 동형인 두 군은 원소의 개수가 같으므로 원소의 개수가 같은 서로 다른 표준 회전군만 견주면 된다. $\mathrm{Cs}_n$은 순환군이다. $\mathrm{Ds}_n$은 순환군이 아니다. $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$의 원소의 위수는 각각 $3$, $4$, $5$ 이하이므로 이 셋도 순환군이 아니다. 따라서 $\mathrm{Cs}_n$은 다른 표준 회전군과 동형이 아니다. $\mathrm{Ds}_n$끼리는 원소의 개수가 다르고, $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$도 서로 그렇다. 남은 것은 $\mathrm{Ds}_6$과 $\mathrm{Ts}$, $\mathrm{Ds}_{12}$와 $\mathrm{Os}$, $\mathrm{Ds}_{30}$과 $\mathrm{Is}$이다. $\mathrm{Ds}_n$에는 위수가 $n$인 원소 $\operatorname{Rot}(e_3, 2\pi/n)$이 있고 $6$, $12$, $30$은 차례로 $3$, $4$, $5$보다 크므로 어느 쌍도 동형이 아니다. $G$가 두 표준 회전군과 켤레이면 그 둘은 서로 동형이므로 같다.

**3의 증명.** 켤레로 보내는 함수는 동형사상이므로 켤레이면 동형이다. 거꾸로 $G \cong G'$이라 하자. (1)에 의해 $G$는 표준 회전군 $K$와, $G'$은 표준 회전군 $K'$과 켤레이다. $K \cong G \cong G' \cong K'$이므로 (2)에 의해 $K = K'$이고, $G$와 $G'$은 같은 군과 켤레이므로 서로 켤레이다.

**4의 증명.** [[finite-isometry-group-fixes-a-point|유한한 강체 운동의 군은 한 점을 고정한다]]의 (3)과 (4)에 의해 모든 $g \in H$가 고정하는 점 $m$이 있고 $(I, m)^{-1}H(I, m) = G^{\circ}$이며, $G$는 $\operatorname{O}(3)$의 유한한 부분군이다. $H \subseteq \operatorname{E}^{+}(3)$이므로 $G \subseteq \operatorname{SO}(3)$이다. (1)의 $Q$를 잡고 $f = (Q, 0)(I, m)^{-1}$로 두면 $f \in \operatorname{E}^{+}(3)$이고 $fHf^{-1} = (QGQ^{-1})^{\circ}$이다. $K^{\circ} \cong K$이므로 $K$는 $H$와 동형인 표준 회전군이고, (2)에 의해 하나뿐이다.
:::

## 예시와 반례

:::example[원소의 개수마다 몇 가지인가]
원소가 $5$개인 유한 회전군은 켤레까지 $\mathrm{Cs}_5$ 하나입니다. 원소의 개수가 홀수이면 언제나 하나뿐입니다. $8$개이면 $\mathrm{Cs}_8$과 $\mathrm{Ds}_4$의 둘, $12$개이면 $\mathrm{Cs}_{12}$, $\mathrm{Ds}_6$, $\mathrm{Ts}$의 셋입니다. $24$개와 $60$개에서도 셋이고, 그 밖의 $4$ 이상인 짝수에서는 둘입니다. $2$개이면 $\mathrm{Cs}_2$ 하나입니다.
:::

:::example[회전군으로 나타나지 않는 군]
$\mathbb{Z}_3 \times \mathbb{Z}_3$은 원소가 $9$개이고 순환군이 아니므로 $\operatorname{SO}(3)$의 부분군과 동형이 아닙니다. $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$도 그렇습니다. 원소가 $8$개인 유한 회전군은 $\mathbb{Z}_8$이나 $D_4$와 동형인데 둘 다 위수가 $4$인 원소를 갖습니다.
:::

:::counterexample[O(3)에서는 동형이어도 켤레가 아니다]
(3)은 $\operatorname{SO}(3)$을 $\operatorname{O}(3)$으로 바꾸면 거짓입니다. $\{I, -I\}$, $\{I, \operatorname{diag}(1, 1, -1)\}$, $\{I, \operatorname{diag}(-1, -1, 1)\}$은 모두 원소가 둘이라 동형이지만, $I$가 아닌 원소의 대각합이 $-3$, $1$, $-1$로 달라 어느 둘도 켤레가 아닙니다.
:::

## 확인 질문

:::check[$\operatorname{SO}(3)$의 유한한 부분군이 위수가 $7$인 원소를 가지면 그 군은 무엇일 수 있는가?]
$7 \mid n$인 $\mathrm{Cs}_n$이나 $\mathrm{Ds}_n$과 켤레입니다. $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$의 원소의 위수는 $5$ 이하이기 때문입니다.
:::

:::check[유한한 회전군이 서로 다른 두 직선을 축으로 하는 위수 $3$인 회전을 모두 가지면 어떤 군인가?]
$\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$ 가운데 하나와 켤레입니다. $\mathrm{Cs}_n$과 $\mathrm{Ds}_n$에서 위수가 $3$인 회전의 축은 셋째 축 하나뿐입니다.
:::
