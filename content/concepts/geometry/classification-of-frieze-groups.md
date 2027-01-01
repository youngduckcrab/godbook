---
title: 띠무늬군의 분류
title_en: Classification of Frieze Groups
aliases: [일곱 가지 띠무늬, 띠무늬군 일곱 종, p1 p11g p11m p1m1 p2 p2mg p2mm, seven frieze groups, classification of frieze groups]
kind: theorem
field: geometry
msc: ["20H15", "51F15", "52C20"]
level: undergrad
summary: "크기와 방향과 자리만 다른 것을 같게 보면 띠무늬군은 정확히 일곱 가지이다. 간격을 1 로 맞추고 원점을 알맞게 옮기면 모든 원소를 표 하나로 적을 수 있다. 일곱 가지는 네 가지 물음으로 구별된다. 180도 회전이 있는가, 좌우로 뒤집는 반사가 있는가, 위아래로 뒤집는 원소가 있는가, 그 가운데 반사가 있는가이다. 닮음 대신 아핀변환으로 옮겨도 분류는 같다."
requires: [determinant-of-product, invertible-matrix, order-of-an-element, group-isomorphism, subgroup-criteria, euclidean-group, plane-isometries-in-matrix-form, translation-lattice-and-point-group, plane-discrete-groups-by-rank, frieze-group]
proof: full
sources:
  - ref: kolbe-robins-ribbons
    loc: "2 Definitions and Preliminaries, 2.1 Groups of isometries, Table 1, p.4"
    checked: original
    note: "출처는 일곱 띠무늬군의 이름, 평행이동이 생성하는 부분군의 지표, 표시를 표로 적고 분류는 알려진 것으로 쓴다. 표의 이름을 그대로 썼다. 표의 지표 1, 2, 2, 2, 2, 4, 4 는 (1)의 점군의 원소의 개수와 같다. 원소를 적은 표와 (1)–(4)의 증명은 여기서 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
$(A, b)$, $\operatorname{E}(2)$, $\operatorname{lin}$은 [[euclidean-group|유클리드 군]], 회전, 반사, 미끄럼 반사는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (4)의 것이다. $L_G$와 $P_G$는 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], 띠무늬군과 닮음 켤레와 기준 자리, $\mathbb{Z}a$, $M$, $-M$은 [[frieze-group|띠무늬군]]의 것이다. $e_1 = (1, 0)$이다.

**일곱 군.** 아래 표의 각 줄은 $\operatorname{E}(2)$의 부분집합 하나를 정한다. $A$의 칸에 적힌 것이 $k$이면 모든 정수 $k$에 대한 $(A, ke_1)$이, $k + \frac{1}{2}$이면 모든 정수 $k$에 대한 $(A, (k + \frac{1}{2})e_1)$이 그 집합의 원소이다. 줄표는 직교행렬 부분이 $A$인 원소가 없다는 뜻이다.

| 이름 | $I$ | $-I$ | $M$ | $-M$ |
|---|---|---|---|---|
| $\mathrm{p1}$ | $k$ | — | — | — |
| $\mathrm{p11g}$ | $k$ | — | $k + \frac{1}{2}$ | — |
| $\mathrm{p11m}$ | $k$ | — | $k$ | — |
| $\mathrm{p1m1}$ | $k$ | — | — | $k$ |
| $\mathrm{p2}$ | $k$ | $k$ | — | — |
| $\mathrm{p2mg}$ | $k$ | $k$ | $k + \frac{1}{2}$ | $k + \frac{1}{2}$ |
| $\mathrm{p2mm}$ | $k$ | $k$ | $k$ | $k$ |

**네 물음.** $G$가 띠무늬군이고 $L_G = \mathbb{Z}a$라 하자. $R$은 $Ra = a$인 반사행렬이다([[plane-discrete-groups-by-rank|평면의 이산군과 평행이동 계수]]의 (3)). $a$ 대신 $-a$를 써도 $R$은 같다. $G$에 대하여 다음 넷을 묻는다.
- (가) $-I \in P_G$인가? 곧 $G$에 각이 180도인 회전이 있는가?
- (나) $-R \in P_G$인가?
- (다) $R \in P_G$인가?
- (라) $\operatorname{lin}(g) = R$인 반사 $g \in G$가 있는가?

다음이 성립한다.

1. (**일곱 군은 띠무늬군이다**) 표의 일곱 집합은 모두 기준 자리에 있는 띠무늬군이다. 점군은 줄표가 아닌 칸의 행렬 전체이다.
2. (**분류**) 모든 띠무늬군은 표의 일곱 군 가운데 정확히 하나와 닮음 켤레이다. 그 군의 이름을 띠무늬군의 **종류**라 한다.
3. (**종류를 알아보는 법**) 띠무늬군의 종류와 네 물음의 답은 다음과 같이 서로를 정한다. ○는 "예", ×는 "아니오"이다.

   | 종류 | 가 | 나 | 다 | 라 |
   |---|---|---|---|---|
   | $\mathrm{p1}$ | × | × | × | × |
   | $\mathrm{p11g}$ | × | × | ○ | × |
   | $\mathrm{p11m}$ | × | × | ○ | ○ |
   | $\mathrm{p1m1}$ | × | ○ | × | × |
   | $\mathrm{p2}$ | ○ | × | × | × |
   | $\mathrm{p2mg}$ | ○ | ○ | ○ | × |
   | $\mathrm{p2mm}$ | ○ | ○ | ○ | ○ |

   또 직교행렬 부분이 $-R$인 $G$의 원소는 모두 $a$에 수직인 직선에 대한 반사이다.
4. (**아핀 켤레로 나누어도 같다**) $G$, $G'$이 띠무늬군이면 다음은 서로 동치이다.
   - (i) $G$와 $G'$은 닮음 켤레이다.
   - (ii) [[invertible-matrix|가역]]인 $2 \times 2$ 행렬 $S$와 $s \in \mathbb{R}^2$이 있어, $\psi(x) = Sx + s$이면 $G' = \psi G \psi^{-1}$이다.
   - (iii) $G$와 $G'$의 종류가 같다.
:::

:::english
$(A, b)$, $\operatorname{E}(2)$, $\operatorname{lin}$ are as in "Euclidean Group"; rotations, reflections and glide reflections as in (4) of "Plane Rigid Motions in Matrix Form"; $L_G$ and $P_G$ as in "Translation Lattice and Point Group"; frieze groups, conjugacy by similarities, reference position, $\mathbb{Z}a$, $M$ and $-M$ as in "Frieze Groups". Let $e_1 = (1, 0)$.

**Seven groups.** Each row of the table below defines a subset of $\operatorname{E}(2)$. If the entry under $A$ is $k$, the elements $(A, ke_1)$ for all integers $k$ belong to it; if the entry is $k + \frac{1}{2}$, the elements $(A, (k + \frac{1}{2})e_1)$ for all integers $k$ belong to it. A dash means that no element has orthogonal part $A$.

| Name | $I$ | $-I$ | $M$ | $-M$ |
|---|---|---|---|---|
| $\mathrm{p1}$ | $k$ | — | — | — |
| $\mathrm{p11g}$ | $k$ | — | $k + \frac{1}{2}$ | — |
| $\mathrm{p11m}$ | $k$ | — | $k$ | — |
| $\mathrm{p1m1}$ | $k$ | — | — | $k$ |
| $\mathrm{p2}$ | $k$ | $k$ | — | — |
| $\mathrm{p2mg}$ | $k$ | $k$ | $k + \frac{1}{2}$ | $k + \frac{1}{2}$ |
| $\mathrm{p2mm}$ | $k$ | $k$ | $k$ | $k$ |

**Four questions.** Let $G$ be a frieze group with $L_G = \mathbb{Z}a$, and let $R$ be the reflection matrix with $Ra = a$. Replacing $a$ by $-a$ gives the same $R$. Ask the following about $G$.
- (가) Is $-I \in P_G$? That is, does $G$ contain a rotation through 180 degrees?
- (나) Is $-R \in P_G$?
- (다) Is $R \in P_G$?
- (라) Is there a reflection $g \in G$ with $\operatorname{lin}(g) = R$?

The following hold.

1. (**The seven are frieze groups**) All seven sets in the table are frieze groups in reference position. The point group consists of the matrices whose entry is not a dash.
2. (**Classification**) Every frieze group is conjugate by a similarity to exactly one of the seven groups in the table. The name of that group is called the **type** of the frieze group.
3. (**Recognizing the type**) The type of a frieze group and the answers to the four questions determine each other as follows.

   | Type | 가 | 나 | 다 | 라 |
   |---|---|---|---|---|
   | $\mathrm{p1}$ | no | no | no | no |
   | $\mathrm{p11g}$ | no | no | yes | no |
   | $\mathrm{p11m}$ | no | no | yes | yes |
   | $\mathrm{p1m1}$ | no | yes | no | no |
   | $\mathrm{p2}$ | yes | no | no | no |
   | $\mathrm{p2mg}$ | yes | yes | yes | no |
   | $\mathrm{p2mm}$ | yes | yes | yes | yes |

   Moreover, every element of $G$ with orthogonal part $-R$ is a reflection in a line perpendicular to $a$.
4. (**Affine conjugacy gives the same classes**) For frieze groups $G$, $G'$ the following are equivalent.
   - (i) $G$ and $G'$ are conjugate by a similarity.
   - (ii) There are an invertible $2 \times 2$ matrix $S$ and $s \in \mathbb{R}^2$ such that $G' = \psi G \psi^{-1}$ for $\psi(x) = Sx + s$.
   - (iii) $G$ and $G'$ have the same type.
:::

## 직관

띠를 수평으로 놓고 간격을 $1$로 맞추면 남는 자유는 둘뿐입니다. 하나는 점군이 다섯 가운데 어느 것인가이고, 다른 하나는 점군의 행렬마다 딸린 벡터가 무엇인가입니다. 벡터 쪽은 원점을 옮겨 거의 없앨 수 있습니다. 180도 회전이 있으면 그 중심을, 좌우로 뒤집는 거울이 있으면 거울 위의 점을 원점으로 삼으면 됩니다. 없앨 수 없는 것은 $M$에 딸린 가로 방향 성분 하나입니다. 두 번 하면 정수 칸만큼의 평행이동이 되어야 하므로 이 성분은 반 칸의 정수배이고, 정수이거나 정수에 반을 더한 것입니다. 앞의 것이면 거울이 있고, 뒤의 것이면 발자국처럼 반 칸 밀며 뒤집는 미끄럼 반사만 있습니다. 이 갈림이 $M$이 든 점군 둘에서 한 번씩 일어나 $5 + 2 = 7$이 됩니다.

이름은 표와 견주어 읽으면 외우기 쉽습니다. $\mathrm{p}$ 다음의 $2$는 180도 회전이 있다는 뜻으로 읽습니다. 셋째 자리의 $\mathrm{m}$은 띠에 수직인 거울이 있다는 뜻이고, 넷째 자리의 $\mathrm{m}$은 띠와 나란한 거울이, $\mathrm{g}$는 거울 없이 미끄럼 반사만 있다는 뜻입니다. $1$은 그 자리에 해당하는 것이 없다는 뜻입니다. $\mathrm{p1}$과 $\mathrm{p2}$에는 뒤의 두 자리가 없습니다. 벽지처럼 두 방향으로 되풀이되는 무늬의 군에도 $\mathrm{p1}$, $\mathrm{p2}$라는 이름을 쓰는 일이 많으므로, 섞일 만한 곳에서는 띠무늬군 $\mathrm{p1}$처럼 앞에 말을 붙여야 합니다.

여기서 같다는 말의 기준은 닮음 켤레입니다. 무늬의 크기, 방향, 자리만 다르면 같다고 봅니다. 군으로서 동형이라는 것은 훨씬 느슨한 기준이고, 그것으로 나누면 가짓수가 줄어듭니다. 두 방향으로 평행이동이 있는 벽지 무늬에서는 군으로서 동형인 것과 (4)의 (ii)의 뜻으로 켤레인 것이 같은 말이 됩니다(여기서 증명하지는 않습니다). 띠무늬군과 벽지군의 분류를 견줄 때에는 이 기준의 차이를 기억해야 합니다.

:::figure{name="classification-of-frieze-groups" alt="깃발 무늬로 그린 일곱 개의 띠. 위에서부터 p1, p11g, p11m, p1m1, p2, p2mg, p2mm이고, 거울은 주황 점선, 미끄럼 반사의 축은 초록 일점쇄선, 180도 회전의 중심은 둥근 점으로 표시되어 있다."}
깃발 하나를 표의 일곱 군으로 각각 옮긴 무늬입니다. 속이 빈 깃발은 직교행렬 부분이 $M$이나 $-M$인 원소로 옮긴 것입니다. 띠와 나란한 거울이 있는 $\mathrm{p11m}$과 $\mathrm{p2mm}$에서는 그 거울이 미끄럼 반사의 축이기도 하지만 거울로만 표시했습니다.
:::

## 증명

:::idea
기준 자리로 옮긴 다음 원점을 한 번 옮겨 벡터를 표의 꼴로 만든다. 겹치지 않는다는 것은 네 물음의 답이 켤레로 바뀌지 않는다는 데서 나온다. $a$는 부호를 빼고 정해지므로 $R$은 군이 정한다.
:::

:::hint[(2)의 있음]
$(A, b) \in G$이고 $A^2 = I$이면 $(A, b)^2$은 평행이동이다. 이것이 $b$에 어떤 조건을 주는가?
:::

:::hint[(2)의 하나뿐임]
$\psi(x) = Sx + s$로 옮기면 $a$는 어디로 가는가? $SRS^{-1}$은 그 벡터를 어떻게 하는가?
:::

:::proof
$A \in \{I, -I, M, -M\}$이면 $A$는 대각성분이 $\pm 1$인 대각행렬이다. 첫째 대각성분을 $\varepsilon_A$로 쓰면 $Ae_1 = \varepsilon_A e_1$이고, $A^2 = I$이다. 실수 $u$, $v$에 대하여
$$
\begin{aligned}
&(A, ue_1)(B, ve_1) \\
&\quad = (AB, (u + \varepsilon_A v)e_1), \\
&(A, ue_1)^{-1} = (A, -\varepsilon_A ue_1)
\end{aligned}
$$
이다([[euclidean-group|유클리드 군]]의 (1)). 이것을 (곱)이라 부른다.

**1의 증명.** 표의 한 줄을 $G$라 하고, 줄표가 아닌 칸의 행렬 전체를 $P$라 하자. $P$는 $\{I\}$, $\{I, M\}$, $\{I, -M\}$, $\{I, -I\}$, $\{I, -I, M, -M\}$ 가운데 하나이고 곱에 대하여 닫혀 있다. $A \in P$의 칸이 $k$이면 $\tau_A = 0$, $k + \frac{1}{2}$이면 $\tau_A = \frac{1}{2}$이라 하자. $G$는 $A \in P$이고 $u - \tau_A \in \mathbb{Z}$인 $(A, ue_1)$ 전체이다.

$A, B \in P$이면 $\tau_A + \tau_B - \tau_{AB} \in \mathbb{Z}$이다. $\tau$가 모두 $0$인 줄에서는 분명하다. 남은 두 줄 $\mathrm{p11g}$와 $\mathrm{p2mg}$에서 $\tau_A = \frac{1}{2}$인 것은 정확히 $\det A = -1$일 때이고, $\det(AB) = \det A \det B$이므로([[determinant-of-product|곱의 행렬식]]) $A$, $B$, $AB$ 가운데 행렬식이 $-1$인 것은 없거나 둘이다. 앞의 경우 세 수는 모두 $0$이고, 뒤의 경우 $\tau_A + \tau_B - \tau_{AB}$는 $1$이거나 $0$이다.

$(A, ue_1), (B, ve_1) \in G$라 하자. $\varepsilon_A v - v$는 $0$이거나 $-2v$이고 $2v \in \mathbb{Z}$이므로 $u + \varepsilon_A v - \tau_{AB}$는 정수 $(u - \tau_A) + (v - \tau_B) + (\varepsilon_A v - v) + (\tau_A + \tau_B - \tau_{AB})$이다. 또 $-\varepsilon_A u - \tau_A$는 $-u - \tau_A = -(u - \tau_A) - 2\tau_A$이거나 $u - \tau_A$이므로 정수이다. (곱)에 의해 $G$는 곱과 역원에 대하여 닫혀 있고 $(I, 0) \in G$이므로 부분군이다([[subgroup-criteria|부분군의 판정]]의 (1)). $I$의 칸은 언제나 $k$이므로 $L_G = \mathbb{Z}e_1$이고, [[frieze-group|띠무늬군]]의 (1)에 의해 $G$는 기준 자리에 있는 띠무늬군이다. $P_G = P$이다.

**2의 증명: 있음.** [[frieze-group|띠무늬군]]의 (2)에 의해 $G$가 기준 자리에 있다고 해도 된다. 그러면 $P_G$는 그 항목의 (3)의 다섯 가운데 하나이다. $A \in P_G$이고 $(A, b) \in G$이면, 직교행렬 부분이 $A$인 $G$의 원소 전체는 $\{(A, b + ke_1) : k \in \mathbb{Z}\}$이다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (5)). 그러므로 $G$는 $P_G$의 행렬마다 원소를 하나씩 알면 정해진다. $s \in \mathbb{R}^2$에 대하여 $(I, s)$로 켤레한 군은 다시 기준 자리에 있고 점군이 같으며(같은 항목의 (6)), $(A, b)$는 $(A, b + s - As)$로 옮겨진다([[euclidean-group|유클리드 군]]의 (4)). $s = (s_1, s_2)$이면
$$
\begin{aligned}
s - (-I)s &= (2s_1, 2s_2), \\
s - Ms &= (0, 2s_2), \\
s - (-M)s &= (2s_1, 0)
\end{aligned}
$$
이다. 이제 $b = (x, y)$로 적는다.

$P_G = \{I\}$: $G = \mathrm{p1}$이다.

$P_G = \{I, M\}$: $(M, b) \in G$를 하나 잡자. $(M, b)^2 = (I, b + Mb) = (I, (2x, 0))$이므로 $2x \in \mathbb{Z}$이다. $s = (0, -\frac{y}{2})$로 옮기면 $(M, b)$는 $(M, xe_1)$이 된다. $x \in \mathbb{Z}$이면 옮긴 군은 $\mathrm{p11m}$이고, 아니면 $x - \frac{1}{2} \in \mathbb{Z}$이므로 $\mathrm{p11g}$이다.

$P_G = \{I, -M\}$: $(-M, b) \in G$를 하나 잡자. $(-M, b)^2 = (I, (0, 2y))$이고 $(0, 2y) \in \mathbb{Z}e_1$이므로 $y = 0$이다. $s = (-\frac{x}{2}, 0)$으로 옮기면 $(-M, b)$는 $(-M, 0)$이 되고 옮긴 군은 $\mathrm{p1m1}$이다.

$P_G = \{I, -I\}$: $(-I, b) \in G$를 하나 잡고 $s = -\frac{1}{2}b$로 옮기면 $(-I, b)$는 $(-I, 0)$이 된다. 옮긴 군은 $\mathrm{p2}$이다.

$P_G = \{I, -I, M, -M\}$: 앞의 경우처럼 옮겨 $(-I, 0) \in G$라 해도 된다. 그 뒤로는 원점을 더 옮기지 않는다. $(M, b) \in G$를 하나 잡으면 앞에서처럼 $2x \in \mathbb{Z}$이다. $(-I, 0)(M, b) = (-M, -b) \in G$이므로, $P_G = \{I, -M\}$인 경우와 같은 계산에서 $-b$의 둘째 성분은 $0$이고 $y = 0$이다. 따라서 $(-I, 0)$, $(M, xe_1)$, $(-M, -xe_1)$이 $G$의 원소이다. $x \in \mathbb{Z}$이면 $G = \mathrm{p2mm}$이다. 아니면 $x - \frac{1}{2}$과 $-x - \frac{1}{2} = -(x - \frac{1}{2}) - 1$이 모두 정수이므로 $G = \mathrm{p2mg}$이다.

**네 물음의 답은 켤레로 바뀌지 않는다.** $G$가 띠무늬군이고 $L_G = \mathbb{Z}a$라 하자. $L_G = \mathbb{Z}a'$이면 $a' = \pm a$이므로([[plane-discrete-groups-by-rank|평면의 이산군과 평행이동 계수]]의 (3)) $R$은 $G$로 정해진다. 그 항목의 (3)에서 $P_G$의 원소는 $I$, $-I$, $R$, $-R$ 가운데 하나이고, 이 가운데 행렬식이 $-1$인 것은 $R$과 $-R$이며, 앞의 것은 $a$를 $a$로, 뒤의 것은 $-a$로 보낸다.

$S$가 가역행렬이고 $\psi(x) = Sx + s$이며 $G' = \psi G \psi^{-1} \subseteq \operatorname{E}(2)$라 하자. $L_{G'} = SL_G = \mathbb{Z}(Sa)$이고 $Sa \ne 0$이므로 $G'$은 띠무늬군이고, $g \in G$에 대하여 $\operatorname{lin}(\psi g \psi^{-1}) = S\operatorname{lin}(g)S^{-1}$이다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (6)). $G'$의 반사행렬을 $R'$이라 하면 $R'Sa = Sa$이다. $\operatorname{lin}(g) = -I$이면 $S(-I)S^{-1} = -I$이다. $\operatorname{lin}(g) = R$이면 $SRS^{-1}$은 행렬식이 $-1$인 $P_{G'}$의 원소이고 $Sa$를 고정하므로 $R'$이다. $\operatorname{lin}(g) = -R$이면 $S(-R)S^{-1}$은 행렬식이 $-1$인 $P_{G'}$의 원소이고 $Sa$를 $-Sa$로 보내므로 $-R'$이다. 끝으로 $g$를 $\psi g \psi^{-1}$로 보내는 함수는 $G$에서 $G'$으로의 [[group-isomorphism|동형사상]]이므로 두 원소의 [[order-of-an-element|위수]]는 같고, 행렬식이 $-1$인 직교행렬 부분을 갖는 원소가 반사인 것은 정확히 위수가 $2$일 때이다([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (6)). 그러므로 $G$에서 답이 "예"인 물음은 $G'$에서도 "예"이다. $\psi^{-1}$에 같은 논증을 쓰면 거꾸로도 성립하므로 네 물음의 답은 $G$와 $G'$에서 같다.

**3의 증명과 2의 하나뿐임.** 표의 일곱 군에서는 $a = e_1$, $R = M$이다. (가), (나), (다)의 답은 첫째 표에서 $-I$, $-M$, $M$의 칸이 줄표인지로 정해진다. $M(ue_1) = ue_1$이므로 $(M, ue_1)$이 반사인 것은 $ue_1 = -ue_1$, 곧 $u = 0$일 때뿐이다(같은 항목의 (6)). $k + \frac{1}{2}$은 $0$이 아니므로 (라)의 답은 $M$의 칸이 $k$인 $\mathrm{p11m}$과 $\mathrm{p2mm}$에서만 "예"이다. 이것이 둘째 표이다. 둘째 표의 일곱 줄은 서로 다르고 답은 닮음 켤레로 바뀌지 않으므로, 일곱 군 가운데 서로 다른 둘은 닮음 켤레가 아니다. 닮음 켤레는 동치관계이므로 띠무늬군과 닮음 켤레인 군은 표에서 하나뿐이고, 답은 그 군의 것과 같다.

$(A, b) \in G$이고 $A = -R$이라 하자. $(A, b)^2 = (I, b + Ab)$이므로 $b + Ab = ka$인 정수 $k$가 있다. $A(b + Ab) = Ab + b$이므로 $ka = A(ka) = -ka$이고 $k = 0$이다. 곧 $Ab = -b$이고 $(A, b)$는 반사이다. $p$, $q$가 그 고정점이고 $x = q - p$이면 $Ax = x$이므로 $\langle x, a \rangle = \langle Ax, Aa \rangle = -\langle x, a \rangle$, 곧 $\langle x, a \rangle = 0$이다. 따라서 고정점 전체인 직선은 $a$에 수직이다.

**4의 증명.** (i)이면 $S = cQ$로 (ii)이다. (ii)이면 네 물음의 답이 같으므로 (3)에 의해 (iii)이다. (iii)이면 $G$와 $G'$은 표의 같은 군과 닮음 켤레이고, 닮음 켤레는 동치관계이므로 (i)이다.
:::

## 예시와 반례

:::example[거울을 원점에 둔 p2mg]
표의 $\mathrm{p2mg}$는 회전의 중심을 원점에 두고 적은 것입니다. $s = \frac{1}{4}e_1$로 원점을 옮기는 켤레를 하면 $s - (-I)s = s - (-M)s = \frac{1}{2}e_1$이고 $s - Ms = 0$이므로, 네 칸은 차례로
$$
k, \quad k + \tfrac{1}{2}, \quad k + \tfrac{1}{2}, \quad k
$$
가 됩니다. 이번에는 띠에 수직인 거울이 원점을 지나고 회전의 중심이 $\frac{1}{4}e_1$로 물러났습니다. 모양이 달라 보여도 같은 종류입니다. 회전의 중심과 거울을 함께 원점에 둘 수는 없습니다. 둘을 이으면 $(M, 0)$이 되어 (라)의 답이 바뀌기 때문입니다.
:::

:::counterexample[점군이 같아도 종류가 다르다]
$\mathrm{p11m}$과 $\mathrm{p11g}$는 평행이동 벡터의 군도 점군도 같습니다. 그런데 앞의 것에는 반사 $(M, 0)$이 있고, 뒤의 것에서 직교행렬 부분이 $M$인 원소는 모두 미끄럼 반사입니다. 평행이동과 점군만으로는 띠무늬군이 정해지지 않습니다.
:::

:::counterexample[점군끼리 켤레라는 것으로는 모자란다]
$\mathrm{p11m}$의 점군 $\{I, M\}$을 90도 회전 $Q$로 켤레하면 $QMQ^{-1} = -M$이므로 $\mathrm{p1m1}$의 점군 $\{I, -M\}$이 됩니다. 그러나 두 군은 닮음 켤레가 아닙니다. $Q$는 평행이동의 방향까지 돌려 놓기 때문입니다. 거울이 띠와 나란한지 수직인지는 점군만이 아니라 점군과 $L_G$의 짝에서 읽어야 합니다.
:::

## 확인 질문

:::check[$\mathrm{p2mg}$에서 행렬식이 1 인 직교행렬 부분을 갖는 원소만 모으면 어떤 종류의 띠무늬군인가?]
$I$와 $-I$의 칸만 남으므로 $\mathrm{p2}$입니다. $\mathrm{p2mm}$에서 시작해도 같은 군이 나옵니다.
:::

:::check[$\{(I, 3ke_1) : k \in \mathbb{Z}\} \cup \{(-M, (3k + 1)e_1) : k \in \mathbb{Z}\}$의 종류는 무엇인가?]
이 집합은 $(I, 3e_1)$과 $(-M, e_1)$이 생성하는 군이고 $L_G = \mathbb{Z}(3e_1)$입니다. $a = 3e_1$, $R = M$이므로 (나)의 답만 "예"이고, 종류는 $\mathrm{p1m1}$입니다. $k + \frac{1}{3}$ 같은 새 꼴이 생기지 않는 까닭은 원점을 거울 $x_1 = \frac{1}{2}$ 위로 옮기면 사라지기 때문입니다.
:::
