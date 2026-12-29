---
title: 정이십면체 회전군은 A₅ 와 동형이다
title_en: The Icosahedral Rotation Group Is Isomorphic to A₅
aliases: [정이십면체 회전군과 교대군 A₅, 정이십면체 회전군의 회전극, icosahedral group is A5]
kind: theorem
field: group-theory
msc: ["20H15", "20B35"]
level: undergrad
summary: "정이십면체 회전군의 회전극의 형이 (2, 3, 5) 임을 보이고 위수마다 원소를 센다. 정사면체 회전군의 다섯 잉여류에 작용시키면 자명하지 않은 정규부분군이 끼어들 자리가 없으므로, 이 군은 교대군 A₅ 와 동형이다."
requires: [real-function-space, matrix-vector-product, number-of-elements-is-unique, group, subgroup, order-of-an-element, lagrange-theorem, left-coset, normal-subgroup, index-two-subgroup-is-normal, homomorphism-kernel-and-image, group-isomorphism, symmetric-group, alternating-group, normal-subgroups-of-symmetric-group, core-of-a-subgroup, rotation-about-an-axis, poles-of-a-rotation-group, pole-equation, cyclic-and-dihedral-rotation-groups, tetrahedral-rotation-group, icosahedral-rotation-group]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7c. Klein subgroups, Theorem 7.15 (3)과 증명 (6)–(7), p.166–167"
    checked: original
    note: "출처는 이 군이 A₅ 라고 진술하고 계산을 연습으로 남기며, 정십이면체의 꼭짓점에 든 정육면체 다섯 개로 S₅ 에 넣는 길을 적는다. 여기서는 정사면체 회전군의 잉여류 다섯 개에 작용시키고, 회전극으로 센 원소의 개수로 핵이 자명함을 보인다."
  - ref: judson-abstract-algebra
    loc: "5 Permutation Groups, 5.4 Exercises, 11, p.71; 14 Group Actions, 14.5 Exercises, 7, p.179"
    checked: original
    note: "A₅ 의 원소의 순환 모양을 모두 구하라는 문제와 A₅ 의 류 등식을 적으라는 문제이다. 예시 'A₅ 의 원소와 견주기'가 순환 모양마다의 개수를 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathrm{Is}$, $X_I$, $P$, $B$, $D$, $w_i$, $\gamma$는 [[icosahedral-rotation-group|정이십면체 회전군]]의 것이고 $v_1$과 $\mathrm{Ts}$는 [[tetrahedral-rotation-group|정사면체 회전군]]의 것이다. 회전극과 그 위수, 형은 [[poles-of-a-rotation-group|유한 회전군의 회전극]], $A_5$는 [[alternating-group|교대군]]의 것이다.

1. (**회전극**) $\mathrm{Is}$의 회전극의 형은 $(2, 3, 5)$이다. 위수가 $5$인 궤도는 $\{\tfrac{1}{\sqrt{\gamma + 2}}x : x \in X_I\}$이고, 위수가 $3$인 궤도는 $\tfrac{1}{\sqrt3}v_1$의 궤도로 원소가 $20$개, 위수가 $2$인 궤도는 $e_1$의 궤도로 원소가 $30$개이다.
2. (**원소의 위수**) $\mathrm{Is}$에는 위수가 $2$인 원소가 $15$개, $3$인 원소가 $20$개, $5$인 원소가 $24$개 있고, 나머지는 $I$뿐이다. 위수가 $2$인 두 원소는 $\mathrm{Is}$에서 켤레이고, 위수가 $3$인 두 원소도 $\mathrm{Is}$에서 켤레이다.
3. (**동형**) $\mathrm{Is} \cong A_5$이다.
:::

:::english
$\mathrm{Is}$, $X_I$, $P$, $B$, $D$, $w_i$, $\gamma$ are as in "Icosahedral Rotation Group", and $v_1$ and $\mathrm{Ts}$ are as in "Tetrahedral Rotation Group". Poles, their orders and pole types are as in "Poles of a Finite Rotation Group", and $A_5$ is the alternating group.

1. (**Poles**) The pole type of $\mathrm{Is}$ is $(2, 3, 5)$. The orbit of order $5$ is $\{\tfrac{1}{\sqrt{\gamma + 2}}x : x \in X_I\}$, the orbit of order $3$ is the orbit of $\tfrac{1}{\sqrt3}v_1$, with $20$ elements, and the orbit of order $2$ is the orbit of $e_1$, with $30$ elements.
2. (**Orders of elements**) $\mathrm{Is}$ has $15$ elements of order $2$, $20$ of order $3$ and $24$ of order $5$, and the only other element is $I$. Any two elements of order $2$ are conjugate in $\mathrm{Is}$, and any two elements of order $3$ are conjugate in $\mathrm{Is}$.
3. (**Isomorphism**) $\mathrm{Is} \cong A_5$.
:::

## 직관

정이십면체의 꼭짓점은 $12$개, 면은 $20$개, 모서리는 $30$개입니다. 회전의 축은 꼭짓점을 지나거나, 면의 한가운데를 지나거나, 모서리의 한가운데를 지납니다. 각각 다섯 번, 세 번, 두 번 돌리면 제자리입니다. (1)은 이 그림을 그림 없이 확인합니다.

$A_5$와 동형임을 보이려면 이 군이 다섯 개의 무엇을 옮기게 해야 합니다. 정육면체에서는 네 대각선이 눈에 보였습니다. 여기서는 정사면체 회전군 $\mathrm{Ts}$가 들어 있고 $60 / 12 = 5$이므로, $\mathrm{Ts}$의 잉여류 다섯 개를 옮기게 합니다. 그러면 $S_5$로 가는 준동형이 생깁니다.

걱정은 이 준동형이 무엇인가를 뭉개지 않는가 하는 것입니다. 뭉개지는 원소들은 $\mathrm{Ts}$ 안에 드는 정규부분군을 이룹니다. 정규부분군은 원소 하나를 가지면 그 켤레를 모두 가집니다. 위수가 $2$인 원소는 $15$개가 모두 켤레이고 위수가 $3$인 원소는 $20$개가 모두 켤레이므로, 원소가 $12$개뿐인 $\mathrm{Ts}$ 안에는 자리가 없습니다. 그래서 아무것도 뭉개지지 않습니다.

## 증명

:::idea
회전극의 형을 정하면 위수별 원소의 개수와 켤레가 나온다. $\mathrm{Ts}$의 잉여류에 작용하는 준동형의 핵은 $\mathrm{Ts}$에 든 정규부분군이므로 자명하다.
:::

:::hint[(1)]
$N = 60$인 형은 셋뿐이다. 나머지 두 형이라면 위수가 $3$인 $P$와 위수가 $5$인 $B$가 교환해야 한다. 정말 교환하는가?
:::

:::hint[(3)]
$S_5$의 부분군 가운데 원소가 $60$개인 것은 무엇인가?
:::

:::proof
**1의 증명.** [[pole-equation|회전극의 등식의 풀이]]에 의해 $N = 60$인 형은 $(60, 60)$, $(2, 2, 30)$, $(2, 3, 5)$ 가운데 하나이다. 앞의 둘이라면 [[cyclic-and-dihedral-rotation-groups|공간의 순환 회전군과 이면체 회전군]]의 (5)에 의해 $\mathrm{Is}$는 $\mathrm{Cs}_{60}$이나 $\mathrm{Ds}_{30}$과 켤레이다. $\mathrm{Cs}_{60}$은 순환군이고, $\mathrm{Ds}_{30}$의 원소 가운데 위수가 $2$가 아닌 것은 모두 순환군 $\mathrm{Cs}_{30}$에 든다(같은 항목의 (2)). 어느 쪽이든 위수가 $3$인 원소와 위수가 $5$인 원소는 교환하므로 $PB = BP$이다. 그러면 $B(Pw_1) = P(Bw_1) = Pw_1$이다. 그런데 $Pw_1 = (\gamma, 0, 1) = w_5$이고 $Bw_5 = w_3 \ne w_5$이므로 모순이다. 따라서 형은 $(2, 3, 5)$이고 궤도의 원소는 차례로 $30$, $20$, $12$개이다.

$B$가 $\tfrac{1}{\sqrt{\gamma + 2}}w_1$을 고정하고 위수가 $5$이므로 이것은 회전극이고 그 위수는 $5$의 배수, 곧 $5$이다(회전극의 (4)). $\mathrm{Is}$는 $X_I$를 지키고 $w_1$을 $X_I$의 모든 점으로 옮기므로(정이십면체 회전군의 (4)) 궤도는 진술과 같다. $\tfrac{1}{\sqrt3}v_1$은 위수가 $3$인 $P$가, $e_1$은 위수가 $2$인 $D$가 고정하므로 각각 위수가 $3$과 $2$인 회전극이다. 위수마다 궤도가 하나이므로 나머지가 나온다.

**2의 증명.** $I$가 아닌 원소 $g$는 회전극 $p$, $-p$를 고정하고 $G_p$에 든다($G = \mathrm{Is}$). $p$의 위수 $r$은 $2$, $3$, $5$ 가운데 하나로 소수이므로 $g$의 위수는 $r$이다. 위수가 $r$인 회전극은 $60/r$개이고 $p$와 $-p$가 짝을 이루며, 짝마다 $I$ 아닌 원소가 $r - 1$개이고 다른 짝의 원소와 겹치지 않는다(회전극의 (4)). 따라서 위수가 $r$인 원소는 $\tfrac{30}{r}(r - 1)$개이고, 차례로 $15$, $20$, $24$이다.

$g$와 $g'$의 위수가 $2$이고 각각 회전극 $p$와 $p'$을 고정한다고 하자. 위수가 $2$인 회전극은 궤도 하나를 이루므로 $hp = p'$인 $h \in \mathrm{Is}$가 있다. $hgh^{-1}$은 $G_{p'}$의 $I$ 아닌 원소이고 $G_{p'}$의 원소는 둘이므로 $hgh^{-1} = g'$이다. $g$와 $g'$의 위수가 $3$이면 $g$는 $\operatorname{Rot}(p, \tfrac{2\pi}{3})$이거나 $\operatorname{Rot}(p, -\tfrac{2\pi}{3}) = \operatorname{Rot}(-p, \tfrac{2\pi}{3})$이다([[rotation-about-an-axis|축과 각으로 정한 회전]]의 (5)). $-p$도 회전극이므로 $p$를 바꾸어 $g = \operatorname{Rot}(p, \tfrac{2\pi}{3})$, $g' = \operatorname{Rot}(p', \tfrac{2\pi}{3})$으로 적을 수 있다. $hp = p'$인 $h \in \mathrm{Is}$를 잡으면 $hgh^{-1} = g'$이다(회전극의 (5)).

**3의 증명.** $\mathrm{Ts}$는 $\mathrm{Is}$의 부분군이고 지표는 $60/12 = 5$이다. $\mathrm{Is}$가 왼쪽 잉여류 다섯 개의 집합 $Y = \mathrm{Is}/\mathrm{Ts}$에 왼쪽 곱으로 작용하는 준동형을 $\theta : \mathrm{Is} \to S_Y$라 하고 그 핵을 $K$라 하자. $K$는 $\mathrm{Is}$의 정규부분군이고 $K \subseteq \mathrm{Ts}$이다([[core-of-a-subgroup|부분군에 들어 있는 가장 큰 정규부분군]]의 (1)). $K$가 $I$ 아닌 원소 $g$를 가진다고 하자. $\mathrm{Ts}$의 원소이므로 $g$의 위수는 $2$나 $3$이다. $K$는 정규부분군이므로 $g$의 켤레를 모두 가지고, (2)에 의해 $K$의 원소는 $15$개 이상이다. $|K| \le |\mathrm{Ts}| = 12$이므로 모순이다. 따라서 $K = \{I\}$이고 $\theta$는 단사이다.

$\theta(\mathrm{Is})$는 $S_Y$의 원소가 $60$개인 부분군이고 $|S_Y| = 120$이므로 지표가 $2$이다. 따라서 $S_Y$의 정규부분군이다([[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)). $|Y| = 5$이므로 $S_Y$의 정규부분군은 원소가 $1$개, $60$개, $120$개인 $\{i_Y\}$, $A_Y$, $S_Y$뿐이고([[normal-subgroups-of-symmetric-group|대칭군의 정규부분군]]의 (1)) $\theta(\mathrm{Is}) = A_Y$이다. $Y$의 원소에 $1$부터 $5$까지 번호를 매기면 $A_Y \cong A_5$이므로 $\mathrm{Is} \cong A_5$이다.
:::

## 예시와 반례

:::example[위수가 3 인 회전극의 좌표]
$\sqrt3$을 곱해 적으면 $v_1 = (1, 1, 1)$은 위수가 $3$인 회전극의 방향입니다. $B$로 옮기면 $Bv_1 = (0, \gamma, \gamma - 1)$이고 노름의 제곱은 $(\gamma + 1) + (2 - \gamma) = 3$입니다. $v_1$과 $Bv_1$을 $\mathrm{Ts}$로 옮기고 $-1$배도 모으면 $(\pm1, \pm1, \pm1)$의 여덟과 $(0, \pm\gamma, \pm(\gamma - 1))$, $(\pm(\gamma - 1), 0, \pm\gamma)$, $(\pm\gamma, \pm(\gamma - 1), 0)$의 열둘이 나옵니다. 모두 $20$개이고, 정십이면체의 꼭짓점입니다. 그 가운데 여덟은 정육면체의 꼭짓점입니다.
:::

:::example[A₅ 의 원소와 견주기]
$A_5$에는 $(1\ 2)(3\ 4)$ 꼴이 $15$개, 길이 $3$인 순환치환이 $20$개, 길이 $5$인 순환치환이 $24$개 있습니다. (2)의 개수와 같습니다.
:::

:::counterexample[위수가 5 로 같지만 켤레가 아닌 두 원소]
(2)는 위수가 $5$인 원소에 대해서는 켤레라고 말하지 않습니다. $B$와 $B^2$은 위수가 모두 $5$이지만 켤레가 아닙니다. 켤레인 행렬은 대각합이 같은데, $B$의 대각합은 $\gamma$이고 $B^2$의 대각합은 $1 + 2\cos\tfrac{4\pi}{5}$로 음수입니다.
:::

## 확인 질문

:::check[$\mathrm{Is}$에 지표가 $2$인 부분군이 있는가?]
없습니다. 있다면 정규부분군이고 원소가 $30$개입니다. 몫군의 원소가 둘이므로 위수가 홀수인 원소는 모두 그 부분군에 듭니다. 위수가 $3$과 $5$인 원소만 $44$개이므로 모순입니다.
:::

:::check[같은 방법을 $\mathrm{Os}$의 부분군 $\mathrm{Ts}$에 쓰면 핵은 무엇인가?]
$\mathrm{Ts}$ 자신입니다. 지표가 $2$이므로 $\mathrm{Ts}$는 $\mathrm{Os}$의 정규부분군이고, 잉여류 둘을 모두 제자리에 두는 원소는 $\mathrm{Ts}$의 원소입니다.
:::
