---
title: 정다면체 회전군의 유일성
title_en: Uniqueness of the Polyhedral Rotation Groups
aliases: [회전극의 형이 정하는 회전군, 정다면체 회전군은 켤레까지 하나뿐이다, uniqueness of tetrahedral octahedral and icosahedral groups]
kind: theorem
field: group-theory
msc: ["20H15", "51M20"]
level: undergrad
summary: "회전극의 형이 (2, 3, 3), (2, 3, 4), (2, 3, 5) 인 유한 회전군은 차례로 정사면체, 정팔면체, 정이십면체 회전군과 켤레이다. 위수가 가장 큰 회전극의 궤도에서 점 사이의 내적이 하나로 정해진다는 것으로 증명한다."
requires: [real-function-space, matrix-vector-product, standard-inner-product, norm-in-inner-product-space, linear-map-determined-by-basis, orthogonal-matrix, orthogonal-map, cross-product, positively-oriented-orthonormal-basis, number-of-elements-is-unique, group, subgroup, orbit-of-an-action, stabilizer-and-fixed-points, orbit-stabilizer-theorem, rotation-group, rotation-about-an-axis, definition-of-pi, poles-of-a-rotation-group, tetrahedral-rotation-group, octahedral-rotation-group, icosahedral-rotation-group, icosahedral-group-is-a5]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7c. Klein subgroups, Theorem 7.17 의 증명 (7), p.170"
    checked: original
    note: "출처는 등식의 네 해를 적은 뒤 각 경우에 어떤 군이 나오는지 살피는 일을 연습으로 남긴다. 켤레까지 하나뿐이라는 것은 따로 말하지 않는다. 내적으로 점의 자리를 정하는 세 경우의 증명은 여기서 적은 것이다."
  - ref: martelli-geometric-topology
    loc: "6.2.7 Lie subgroups of SO(3), Proposition 6.2.15 와 증명, p.167–168"
    checked: original
    note: "출처의 명제는 켤레까지의 분류이다. 증명은 (2, 3, 3)인 경우에 원소가 넷인 궤도에서 한 점의 안정자가 나머지 세 점을 돌린다는 것으로 네 점이 정사면체의 꼭짓점이라고 하고, 나머지 두 경우는 같은 방법이라고만 적는다. (1)의 증명의 첫 단계가 이것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{SO}(3)$은 [[rotation-group|회전군]]이고, 회전극과 그 형은 [[poles-of-a-rotation-group|유한 회전군의 회전극]]의 것이다. $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$는 [[tetrahedral-rotation-group|정사면체 회전군]], [[octahedral-rotation-group|정팔면체 회전군]], [[icosahedral-rotation-group|정이십면체 회전군]]이다. $G$는 $\operatorname{SO}(3)$의 유한한 [[subgroup|부분군]]이다.

1. 회전극의 형이 $(2, 3, 3)$이면 $QGQ^{-1} = \mathrm{Ts}$인 $Q \in \operatorname{SO}(3)$이 있다.
2. 회전극의 형이 $(2, 3, 4)$이면 $QGQ^{-1} = \mathrm{Os}$인 $Q \in \operatorname{SO}(3)$이 있다.
3. 회전극의 형이 $(2, 3, 5)$이면 $QGQ^{-1} = \mathrm{Is}$인 $Q \in \operatorname{SO}(3)$이 있다. 이때 위수가 $5$인 회전극 가운데 서로 다르고 서로의 $-1$배도 아닌 둘의 내적은 $\tfrac{1}{\sqrt5}$이거나 $-\tfrac{1}{\sqrt5}$이다.
:::

:::english
$\operatorname{SO}(3)$ is the rotation group, and poles and pole types are as in "Poles of a Finite Rotation Group". $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$ are the tetrahedral, octahedral and icosahedral rotation groups. Let $G$ be a finite subgroup of $\operatorname{SO}(3)$.

1. If the pole type is $(2, 3, 3)$, there is $Q \in \operatorname{SO}(3)$ with $QGQ^{-1} = \mathrm{Ts}$.
2. If the pole type is $(2, 3, 4)$, there is $Q \in \operatorname{SO}(3)$ with $QGQ^{-1} = \mathrm{Os}$.
3. If the pole type is $(2, 3, 5)$, there is $Q \in \operatorname{SO}(3)$ with $QGQ^{-1} = \mathrm{Is}$. In this case the inner product of two poles of order $5$ that are different and not negatives of each other is $\tfrac{1}{\sqrt5}$ or $-\tfrac{1}{\sqrt5}$.
:::

## 직관

회전극의 형은 숫자 몇 개일 뿐입니다. 그런데 이 숫자가 점들의 배치까지 정해 버립니다. 방법은 셋 다 같습니다. 위수가 가장 큰 회전극의 궤도를 하나 잡고, 그 가운데 한 점 $p$에서 나머지를 바라봅니다. $p$를 축으로 도는 회전들이 나머지 점을 몇 무리로 나누고, 한 무리의 점들은 $p$에서 같은 높이에 고르게 놓입니다.

점이 넷이면 나머지 셋이 한 무리입니다. 넷 가운데 어느 둘도 똑같이 떨어져 있으므로 정사면체입니다. 점이 여섯이면 나머지 다섯은 $4 + 1$로 갈라집니다. 혼자 남은 하나는 $p$의 반대쪽이고, 넷은 적도에 있어야 해서 정팔면체가 됩니다. 점이 열둘이면 나머지는 $5 + 5 + 1$로 갈라집니다. 북극 쪽 다섯과 남극 쪽 다섯의 높이가 문제인데, 북극과 이웃의 사이가 이웃끼리의 사이와 같다는 조건이 높이를 하나로 정합니다.

점의 배치가 같아지면 끝난 것이나 다름없습니다. 한 군의 점들을 표준 점들로 옮기는 회전으로 켤레하면, 옮긴 군은 표준 점들을 지키므로 표준 군에 들어갑니다. 원소의 개수가 같으니 두 군은 같습니다.

## 증명

:::idea
위수가 가장 큰 회전극의 궤도 하나를 표준 모형의 점집합으로 옮기는 회전을 찾는다. 그 회전으로 켤레한 군은 모형의 군에 들고 원소의 개수가 같다.
:::

:::hint[(1), (2)]
$p$가 궤도의 점일 때 $G_p$는 나머지 점들에 작용한다. $p$도 $-p$도 아닌 점을 고정하는 원소는 $I$뿐이다. 나머지 점들의 궤도의 크기는 무엇인가?
:::

:::hint[(3)]
$q$가 $p$에서 높이 $h$에 있는 점이면 $q$를 $p$ 둘레로 72도 돌린 점과 $q$의 내적을 $h$로 적어라. 이 내적은 $h$나 $-h$여야 한다.
:::

:::proof
먼저 세 경우에 함께 쓰는 말을 적는다. $X$가 $G$의 회전극의 한 궤도이고 그 위수가 $r$이라 하자. $p \in X$이면 $G_p$는 $X - \{p\}$에 작용한다. $q$가 $p$도 $-p$도 아닌 단위벡터이면 $G_p$의 원소 가운데 $q$를 고정하는 것은 $I$뿐이므로(회전극의 (4)) $q$의 $G_p$에 관한 궤도의 원소는 $r$개이다. $-p$는 $G_p$의 모든 원소가 고정한다. 곧 (가) $X - \{p\}$는 원소가 $r$개인 $G_p$-궤도들과, $-p \in X$일 때 하나 더 있는 $\{-p\}$로 갈라진다. $g \in G_p$이면 $\langle p, gq \rangle = \langle gp, gq \rangle = \langle p, q \rangle$이므로 (나) 한 $G_p$-궤도의 점들은 $p$와의 내적이 모두 같다.

**1의 증명.** $|G| = 12$이다. 위수가 $3$인 두 궤도 가운데 하나를 $X$라 하자. 원소는 $4$개이다. $p \in X$이면 $X - \{p\}$의 원소는 $3$개이다. $-p \in X$이면 (가)에 의해 남은 두 점이 원소가 $3$개인 궤도들로 갈라져야 하므로 모순이다. 따라서 $X - \{p\}$는 $G_p$-궤도 하나이고, (나)에 의해 $p$와의 내적이 모두 같다. 그 값을 $c_p$라 하자. 서로 다른 $p, q \in X$에서 $c_p = \langle p, q \rangle = c_q$이므로 이 값은 $p$에 관계없는 수 $c$이다.

$X$의 네 점의 합을 $s$라 하면 모든 $g \in G$에서 $gs = s$이다. $s \ne 0$이면 단위벡터 $\lVert s \rVert^{-1}s$의 안정자가 $G$이고, 이것은 위수가 $12$인 회전극이 되어 형에 어긋난다. 따라서 $s = 0$이고 $0 = \langle s, p \rangle = 1 + 3c$에서 $c = -\tfrac13$이다.

$X = \{x_1, x_2, x_3, x_4\}$라 하자. 정사면체 회전군의 (1)에 의해 $u_i = \tfrac{1}{\sqrt3}v_i$들도 노름이 $1$이고 서로의 내적이 $-\tfrac13$이며 합이 $0$이고, $u_1, u_2, u_3$은 기저이다. $S u_i = x_i$($i = 1, 2, 3$)인 $3 \times 3$ 행렬 $S$를 잡으면, 기저의 벡터들 사이의 내적을 지키므로 $S$는 직교행렬이다. 합이 $0$이므로 $Su_4 = x_4$이다. $\det S = -1$이면 $S$를 $SA_{(1\ 2)}$로 바꾼다. $A_{(1\ 2)}$는 네 $u_i$를 자기들끼리 옮기고 행렬식이 $-1$이므로(정사면체 회전군의 (2)) 바꾼 $S$는 $\operatorname{SO}(3)$의 원소이고 여전히 $\{u_1, \dots, u_4\}$를 $X$로 보낸다. $Q = S^{-1}$로 두면 $QGQ^{-1}$의 원소는 $\{u_1, \dots, u_4\}$를 지키므로 $X_T$를 지키고, $QGQ^{-1} \subseteq \mathrm{Ts}$이다. 두 군의 원소는 모두 $12$개이므로 $QGQ^{-1} = \mathrm{Ts}$이다.

**2의 증명.** $|G| = 24$이다. 위수가 $4$인 궤도를 $X$라 하자. 원소는 $6$개이다. $p \in X$이면 $X - \{p\}$의 원소는 $5$개이고 (가)에 의해 $4 + 1$로 갈라진다. 따라서 $-p \in X$이고 $Y = X - \{p, -p\}$는 원소가 $4$개인 $G_p$-궤도이다. (나)에 의해 $Y$의 점들은 $p$와의 내적이 모두 같은 수 $h$이다. $p$가 $X$의 아무 점이어도 $-p \in X$이므로 $q \in Y$이면 $-q \in X$이고, $-q$는 $p$도 $-p$도 아니므로 $-q \in Y$이다. 따라서 $h = -h$이고 $h = 0$이다. 곧 $X$의 두 점은 서로 같거나, 서로의 $-1$배이거나, 직교한다.

$q \in Y$를 잡고 $Y$의 나머지 두 점을 $t$, $-t$라 하자. $t$는 $p$와도 $q$와도 직교하는 단위벡터이므로 $p \times q$이거나 $-(p \times q)$이다. 곧 $X = \{\pm p, \pm q, \pm (p \times q)\}$이다. $p, q, p \times q$는 양의 방향 정규직교 기저이므로 이들을 차례로 $e_1, e_2, e_3$으로 보내는 $Q \in \operatorname{SO}(3)$이 있다([[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]의 (7)). $QGQ^{-1}$은 $X_O$를 지키므로 $\mathrm{Os}$에 들고, 원소가 모두 $24$개이므로 $QGQ^{-1} = \mathrm{Os}$이다.

**3의 증명.** $|G| = 60$이다. 위수가 $5$인 궤도를 $X$라 하자. 원소는 $12$개이다. $p \in X$를 하나 잡는다. $X - \{p\}$의 원소는 $11$개이고 $11$은 $5$의 배수가 아니므로 (가)에 의해 $5 + 5 + 1$로 갈라진다. 곧 $-p \in X$이고 $X = \{p, -p\} \cup Y_1 \cup Y_2$이며 $Y_1$, $Y_2$는 원소가 $5$개인 $G_p$-궤도이다. $p$는 $X$의 아무 점이어도 되므로 $X$는 $-1$을 곱해도 그대로이다. $g(-y) = -gy$이므로 $-Y_1$도 $G_p$-궤도이고 $Y_1$이거나 $Y_2$이다. $-Y_1 = Y_1$이면 $Y_1$이 $y$와 $-y$의 짝으로 갈라져 원소가 짝수 개가 되므로 모순이다. 따라서 $Y_2 = -Y_1$이다. (나)에 의해 $Y_1$의 점과 $p$의 내적은 하나의 수 $h$이고 $Y_2$의 점과 $p$의 내적은 $-h$이다. 필요하면 $Y_1$과 $Y_2$의 이름을 바꾸어 $h \ge 0$이라 하자.

$x, y \in X$가 서로 다르고 $y \ne -x$라 하자. $gx = p$인 $g \in G$를 잡으면 $gy \in Y_1 \cup Y_2$이므로 (다) $\langle x, y \rangle = \langle p, gy \rangle$는 $h$이거나 $-h$이다.

$\rho = \operatorname{Rot}(p, \tfrac{2\pi}{5})$라 하면 $G_p$는 $\rho$가 생성한다(회전극의 (1)). $q \in Y_1$을 잡으면 $Y_1 = \{\rho^kq : 0 \le k \le 4\}$이고
$$
X = \{\pm p\} \cup \{\pm\rho^kq : 0 \le k \le 4\}
$$
이다. 이 식을 (라)라 하자. $c = \cos\tfrac{2\pi}{5}$라 하자. $0 < \tfrac{2\pi}{5} < \tfrac{\pi}{2}$이므로 $0 < c < 1$이다. $\langle q, p \times q \rangle = 0$이므로 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (2)에 의해
$$
\langle q, \rho q \rangle = c + (1 - c)h^2 > 0
$$
이다. $\rho q$와 $q$는 $Y_1$의 서로 다른 점이고 $-q \in Y_2$이므로 $\rho q \ne -q$이다. (다)에 의해 이 내적은 $h$나 $-h$인데 양수이고 $h \ge 0$이므로 $h$이다. 따라서
$$
\begin{aligned}
0 &= (1 - c)h^2 - h + c \\
&= (h - 1)\bigl((1 - c)h - c\bigr)
\end{aligned}
$$
이다. $h = 1$이면 $\lVert p - q \rVert^2 = 2 - 2h = 0$이 되어 $p = q$이므로 모순이다. 따라서
$$
h = \frac{c}{1 - c}
$$
이다. 이 값은 $G$와 관계가 없다.

$\mathrm{Is}$의 회전극의 형도 $(2, 3, 5)$이므로([[icosahedral-group-is-a5|정이십면체 회전군은 A₅ 와 동형이다]]의 (1)) 지금까지의 논증을 $\mathrm{Is}$에도 쓸 수 있다. $\mathrm{Is}$의 위수가 $5$인 궤도를 $X_0$이라 하면 $X_0 = \{\tfrac{1}{\sqrt{\gamma + 2}}x : x \in X_I\}$이고, $\langle p_0, q_0 \rangle = h$인 $p_0, q_0 \in X_0$이 있어 $X_0$은 (라)에서 $p$, $q$를 $p_0$, $q_0$으로, $\rho$를 $\rho_0 = \operatorname{Rot}(p_0, \tfrac{2\pi}{5})$로 바꾼 집합이다. $X_I$의 서로 다르고 서로의 $-1$배가 아닌 두 점의 내적은 $\pm\gamma$이고 $h > 0$이므로
$$
h = \frac{\gamma}{\gamma + 2} = \frac{1 + \sqrt5}{5 + \sqrt5} = \frac{1}{\sqrt5}
$$
이다. (다)와 함께 이것이 진술의 뒤의 말이다.

$q' = \tfrac{1}{\sqrt{1 - h^2}}(q - hp)$는 $p$와 직교하는 단위벡터이고 $q = hp + \sqrt{1 - h^2}\,q'$이다. $p_0$, $q_0$에서 같은 식으로 $q_0'$을 정한다. 양의 방향 정규직교 기저 $p, q', p \times q'$을 $p_0, q_0', p_0 \times q_0'$으로 보내는 $Q \in \operatorname{SO}(3)$을 잡으면 $Qp = p_0$이고 $Qq = q_0$이다. $Q\rho Q^{-1} = \operatorname{Rot}(Qp, \tfrac{2\pi}{5}) = \rho_0$이므로(축과 각으로 정한 회전의 (6)) $Q\rho^kq = \rho_0^kq_0$이고, (라)에 의해 $Q$는 $X$를 $X_0$으로 보낸다. $QGQ^{-1}$은 $X_0$을 지키므로 $X_I$를 지키고 $\mathrm{Is}$에 든다. 원소가 모두 $60$개이므로 $QGQ^{-1} = \mathrm{Is}$이다.
:::

## 예시와 반례

:::example[정사면체 회전군의 두 궤도]
(1)의 증명에서 위수가 $3$인 두 궤도 가운데 어느 것을 잡아도 됩니다. $G = \mathrm{Ts}$이고 $X = \{-\tfrac{1}{\sqrt3}v_i\}$를 잡으면, 증명은 $X_T$ 쪽을 $-X_T$ 쪽으로 보내는 회전을 하나 줍니다. $\operatorname{Rot}(e_3, \pi/2)$가 그런 회전입니다. 이것은 $\mathrm{Ts}$의 원소가 아니지만 $\mathrm{Ts}$를 켤레로 자기 자신에게 보냅니다.
:::

:::example[높이의 확인]
$c = \tfrac{-1 + \sqrt5}{4}$를 넣으면 $1 - c = \tfrac{5 - \sqrt5}{4}$이고 $\tfrac{c}{1 - c} = \tfrac{\sqrt5 - 1}{\sqrt5(\sqrt5 - 1)} = \tfrac{1}{\sqrt5}$입니다. 증명에서 $X_I$의 내적으로 얻은 값과 같습니다.
:::

:::counterexample[형이 없으면 원소의 개수로는 부족하다]
원소의 개수만으로는 군이 정해지지 않습니다. $\mathrm{Cs}_{12}$, $\mathrm{Ds}_6$, $\mathrm{Ts}$는 원소가 모두 $12$개이지만 회전극의 형이 $(12, 12)$, $(2, 2, 6)$, $(2, 3, 3)$으로 달라 어느 둘도 켤레가 아닙니다.
:::

## 확인 질문

:::check[(2)의 증명에서 위수가 $4$인 궤도 대신 위수가 $3$인 궤도를 잡으면 나머지 점들은 어떻게 갈라지는가?]
궤도의 원소가 $8$개이므로 나머지는 $7$개이고 $3 + 3 + 1$로 갈라집니다. 정육면체의 한 꼭짓점에서 보면 이웃한 셋, 면의 대각선 끝의 셋, 반대쪽 꼭짓점 하나입니다. 높이가 둘이라 계산이 더 길어집니다.
:::

:::check[$QGQ^{-1} = \mathrm{Ts}$인 $Q \in \operatorname{SO}(3)$은 하나뿐인가?]
아닙니다. $h \in \mathrm{Ts}$이면 $hQ$도 그런 회전입니다. 위의 첫 예시처럼 $h \in \mathrm{Os}$이어도 됩니다. $\mathrm{Ts}$는 $\mathrm{Os}$에서 지표가 $2$라 정규부분군이기 때문입니다.
:::
