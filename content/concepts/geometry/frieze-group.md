---
title: 띠무늬군
title_en: Frieze Groups
aliases: [띠무늬의 대칭, 띠무늬군의 기준 자리, 띠무늬군의 닮음 켤레, frieze group, strip pattern group]
kind: definition
field: geometry
msc: ["20H15", "51F15", "52C20"]
level: undergrad
summary: "한 방향으로만 되풀이되는 무늬의 대칭을 띠무늬군이라 한다. 평행이동 계수가 1 인 평면의 이산군이고, 평행이동의 벡터가 0 이 아닌 벡터 하나의 정수배 전체라는 것과 같은 말이다. 크기와 방향을 바꾸면 그 벡터를 (1, 0)으로 놓을 수 있고, 그때 점군은 다섯 가지뿐이다. 무한한 이산군이 띠무늬군인 것은 정확히 어떤 직선을 보존할 때이다."
requires: [equivalence-relation, linear-independence, standard-inner-product, subgroup, rotation-group, discrete-subgroup-has-basis, euclidean-group, plane-isometries-in-matrix-form, discrete-group-of-isometries-of-rn, translation-lattice-and-point-group, plane-discrete-groups-by-rank, rigid-motion-of-rn]
proof: full
sources:
  - ref: kolbe-robins-ribbons
    loc: "2 Definitions and Preliminaries, 2.1 Groups of isometries, p.4, Table 1, p.4"
    checked: original
    note: "출처는 [0, 1] × ℝ 과 위상동형인 타일의 이산인 대칭군으로 있을 수 있는 것이 D₁, D₂, C₂ 와 일곱 띠무늬군이라고 적는다. 여기서는 평행이동 계수로 정의하고, 띠를 보존한다는 것과의 관계를 (4)와 (5)에서 증명한다. 예시 '마주 보는 두 거울'은 Table 1 에서 두 반사 r₁, r₂ 의 곱이 평행이동 t 인 군 p1m1 이고, 예시 '기울어진 띠'는 두 180도 회전 q₁, q₂ 의 곱이 t 인 군 p2 이다. (1)–(5)의 진술과 증명은 여기서 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^2$에 [[standard-inner-product|표준내적]]을 준다. $(A, b)$, $\operatorname{E}(2)$, $\operatorname{lin}$과 평행이동은 [[euclidean-group|유클리드 군]], $\operatorname{O}(2)$는 [[rotation-group|직교군]], 직선과 반사행렬 $\operatorname{Rf}(\varphi)$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], 이산은 [[discrete-group-of-isometries-of-rn|강체 운동의 이산군]], $L_G$, $P_G$와 평행이동 계수는 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 것이다. $e_1 = (1, 0)$, $e_2 = (0, 1)$이고, $a \in \mathbb{R}^2$에 대하여 $\mathbb{Z}a = \{ka : k \in \mathbb{Z}\}$로 쓴다. 또
$$
\begin{aligned}
M &= \operatorname{Rf}(0) = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \\
-M &= \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$
이다.

**띠무늬군.** $\operatorname{E}(2)$의 [[subgroup|부분군]] $G$가 **띠무늬군**(frieze group)인 것은 정확히 $G$가 이산이고 평행이동 계수가 $1$일 때이다.

**닮음 켤레.** $G$, $G'$이 $\operatorname{E}(2)$의 부분군이라 하자. 실수 $c > 0$과 $Q \in \operatorname{O}(2)$와 $s \in \mathbb{R}^2$이 있어, $\psi(x) = cQx + s$로 정한 함수 $\psi : \mathbb{R}^2 \to \mathbb{R}^2$이
$$
G' = \psi G \psi^{-1}
$$
을 만족할 때, 그리고 그때에만 $G$와 $G'$이 **닮음 켤레**라 한다.

**기준 자리.** 띠무늬군 $G$가 $L_G = \mathbb{Z}e_1$을 만족하면 $G$가 **기준 자리**에 있다고 한다.

다음이 성립한다. $G$는 $\operatorname{E}(2)$의 부분군이다.

1. (**판정**) $G$가 띠무늬군인 것은 정확히 $L_G = \mathbb{Z}a$인 $a \ne 0$이 있을 때이다. $G$가 이산이라는 것은 따로 가정하지 않아도 된다.
2. (**기준 자리로 옮기기**) 닮음 켤레라는 관계는 $\operatorname{E}(2)$의 부분군 전체의 집합 위의 [[equivalence-relation|동치관계]]이고, 띠무늬군과 닮음 켤레인 군은 띠무늬군이다. 모든 띠무늬군은 기준 자리에 있는 띠무늬군과 닮음 켤레이다.
3. (**점군**) $G$가 기준 자리에 있는 띠무늬군이면 $P_G$는 다음 다섯 가운데 하나이다.
   $$
   \begin{aligned}
   &\{I\}, \quad \{I, -I\}, \\
   &\{I, M\}, \quad \{I, -M\}, \\
   &\{I, -I, M, -M\}
   \end{aligned}
   $$
4. (**보존되는 직선**) $G$가 띠무늬군이고 $L_G = \mathbb{Z}a$라 하자. $R$은 [[plane-discrete-groups-by-rank|평면의 이산군과 평행이동 계수]]의 (3)의 반사행렬, 곧 $Ra = a$인 반사행렬이다.
   - (i) 모든 $g \in G$에서 $g(W) = W$인 직선 $W$가 있다. 그런 직선은 모두 $\{p + ta : t \in \mathbb{R}\}$의 꼴이다.
   - (ii) $P_G \subseteq \{I, -R\}$이면 $\{p + ta : t \in \mathbb{R}\}$ 꼴의 직선이 모두 (i)의 조건을 만족한다. 그렇지 않으면 (i)의 조건을 만족하는 직선은 하나뿐이다.
5. (**직선으로 본 판정**) $G$가 이산이고 무한군이면, $G$가 띠무늬군인 것은 정확히 모든 $g \in G$에서 $g(W) = W$인 직선 $W$가 있을 때이다.
:::

:::english
Give $\mathbb{R}^2$ the standard inner product. $(A, b)$, $\operatorname{E}(2)$, $\operatorname{lin}$ and translations are as in "Euclidean Group", $\operatorname{O}(2)$ is the orthogonal group, lines and the reflection matrix $\operatorname{Rf}(\varphi)$ are as in "Plane Rigid Motions in Matrix Form", discrete as in "Discrete Groups of Rigid Motions", and $L_G$, $P_G$ and the translation rank as in "Translation Lattice and Point Group". Let $e_1 = (1, 0)$, $e_2 = (0, 1)$, and write $\mathbb{Z}a = \{ka : k \in \mathbb{Z}\}$ for $a \in \mathbb{R}^2$. Also
$$
\begin{aligned}
M &= \operatorname{Rf}(0) = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \\
-M &= \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}.
\end{aligned}
$$

**Frieze groups.** A subgroup $G$ of $\operatorname{E}(2)$ is a **frieze group** exactly when $G$ is discrete and its translation rank is $1$.

**Conjugacy by similarities.** Let $G$, $G'$ be subgroups of $\operatorname{E}(2)$. They are **conjugate by a similarity** if and only if there are a real number $c > 0$, $Q \in \operatorname{O}(2)$ and $s \in \mathbb{R}^2$ such that the map $\psi : \mathbb{R}^2 \to \mathbb{R}^2$, $\psi(x) = cQx + s$, satisfies
$$
G' = \psi G \psi^{-1}.
$$

**Reference position.** A frieze group $G$ is **in reference position** if $L_G = \mathbb{Z}e_1$.

The following hold for a subgroup $G$ of $\operatorname{E}(2)$.

1. (**Criterion**) $G$ is a frieze group exactly when $L_G = \mathbb{Z}a$ for some $a \ne 0$. Discreteness need not be assumed separately.
2. (**Moving to reference position**) Being conjugate by a similarity is an equivalence relation on the set of subgroups of $\operatorname{E}(2)$, and a group conjugate by a similarity to a frieze group is a frieze group. Every frieze group is conjugate by a similarity to one in reference position.
3. (**Point group**) If $G$ is a frieze group in reference position, $P_G$ is one of the following five.
   $$
   \begin{aligned}
   &\{I\}, \quad \{I, -I\}, \\
   &\{I, M\}, \quad \{I, -M\}, \\
   &\{I, -I, M, -M\}
   \end{aligned}
   $$
4. (**Preserved lines**) Let $G$ be a frieze group with $L_G = \mathbb{Z}a$. Let $R$ be the reflection matrix in (3) of "Discrete Groups of the Plane by Translation Rank", that is, the reflection matrix with $Ra = a$.
   - (i) There is a line $W$ with $g(W) = W$ for all $g \in G$. Every such line has the form $\{p + ta : t \in \mathbb{R}\}$.
   - (ii) If $P_G \subseteq \{I, -R\}$, every line of the form $\{p + ta : t \in \mathbb{R}\}$ satisfies the condition in (i). Otherwise exactly one line satisfies the condition in (i).
5. (**Criterion by a line**) If $G$ is discrete and infinite, $G$ is a frieze group exactly when there is a line $W$ with $g(W) = W$ for all $g \in G$.
:::

## 직관

도자기의 목이나 건물의 처마를 두르는 무늬를 떠올려 봅시다. 무늬 한 토막이 정해진 간격으로 되풀이되고, 위아래로는 퍼져 나가지 않습니다. 양 끝이 없다고 상상하면 이 무늬는 한 칸만큼 밀어도 그대로입니다. 되풀이되는 간격이 벡터 $a$이고, 밀어서 포개는 방법은 $a$의 정수배만큼 미는 것뿐입니다. (1)은 이것 하나만으로 띠무늬군이 된다고 말합니다.

띠무늬를 크게 그리거나 기울여 그려도 무늬의 짜임새는 그대로입니다. 그래서 크기와 방향과 자리만 다른 띠무늬군은 같은 것으로 보고 싶습니다. 닮음 켤레가 이 뜻입니다. (2)에 의해 띠를 수평으로 놓고 간격을 $1$로 맞출 수 있으므로, 그 뒤로는 행렬 네 개와 벡터 $e_1$만 다루면 됩니다. $M$은 띠를 위아래로 뒤집고, $-M$은 좌우로 뒤집고, $-I$는 180도 돌립니다.

띠에는 가운데 줄이 있습니다. 위아래를 바꾸는 대칭이 하나라도 있으면 가운데 줄은 저절로 정해집니다. 그런 대칭이 없으면 위와 아래를 견줄 까닭이 없어서 어느 수평선을 가운데라고 해도 됩니다. (4)가 이 관찰입니다. (5)는 거꾸로, 무한한 이산군이 한 줄을 지키면 평행이동은 그 줄 방향으로만 있을 수 있다는 것을 말합니다.

## 증명

:::idea
직교행렬이 $\mathbb{Z}a$를 자기 위로 보내면 $a$를 $\pm a$로, $a$에 수직인 벡터를 그 $\pm 1$배로 보낸다. 그래서 점군은 많아야 원소 넷이고, 두 방향의 부호로 모든 것이 정해진다.
:::

:::hint[(1)]
$A \in P_G$이면 $Aa = ka$인 정수 $k$가 있다. 두 벡터의 노름을 견주어라.
:::

:::hint[(4)]
$a$에 수직인 방향의 성분만 보라. 두 원소가 모두 그 방향을 뒤집으면 둘의 곱은 어떤가?
:::

:::proof
**준비.** $L_G = \mathbb{Z}a$, $a \ne 0$이라 하고, $a'$을 $\langle a, a' \rangle = 0$이고 $\lVert a' \rVert = 1$인 벡터라 하자($a = (a_1, a_2)$이면 $(-a_2, a_1)$을 그 노름으로 나눈 것이 그렇다). $a, a'$은 $\mathbb{R}^2$의 기저이다. $A \in P_G$이면 $AL_G = L_G$이므로([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (2)) $Aa = ka$인 정수 $k$가 있다. 직교행렬은 노름과 내적을 바꾸지 않으므로([[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (3)) $\lVert Aa \rVert = \lVert a \rVert$이고 $k = \pm 1$이다. $\langle Aa', Aa \rangle = \langle a', a \rangle = 0$이므로 $Aa'$은 $a$에 수직이고, $\lVert Aa' \rVert = 1$이므로 $Aa' = \pm a'$이다. 곧
$$
Aa = \varepsilon a, \qquad Aa' = \delta a'
$$
인 $\varepsilon, \delta \in \{1, -1\}$이 있고, 이 두 부호가 $A$를 정한다. 이것을 (가)라 부른다. 특히 $P_G$의 원소는 많아야 넷이고, $A \in P_G$이면 $A^2 = I$이다.

**1의 증명.** $G$가 띠무늬군이면 [[plane-discrete-groups-by-rank|평면의 이산군과 평행이동 계수]]의 (3)에 의해 $L_G = \mathbb{Z}a$인 $a \ne 0$이 있다. 거꾸로 $L_G = \mathbb{Z}a$이고 $a \ne 0$이라 하자. $k \ne 0$이 정수이면 $\lVert ka \rVert = |k|\lVert a \rVert \ge \lVert a \rVert$이므로 $L_G$는 $\mathbb{R}^2$의 이산 부분군이다([[discrete-subgroup-has-basis|이산 부분군의 기저]]의 (1)). (가)에 의해 $P_G$는 유한군이므로 $G$는 이산이다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (7)). $a$는 $L_G$의 길이가 $1$인 $\mathbb{Z}$-기저이므로 평행이동 계수는 $1$이다.

**2의 증명.** $\psi(x) = cQx + s$이면 $\psi^{-1}(x) = c^{-1}Q^{-1}x - c^{-1}Q^{-1}s$이고, $\psi'(x) = c'Q'x + s'$이면 $\psi'(\psi(x)) = c'c\,Q'Qx + c'Q's + s'$이다. 항등함수도 이 꼴이다($c = 1$, $Q = I$, $s = 0$). 따라서 이 꼴의 함수 전체는 역함수와 합성에 대하여 닫혀 있고, 닮음 켤레는 동치관계이다.

$G$가 띠무늬군이고 $L_G = \mathbb{Z}a$라 하자. $S = cQ$이면 $SAS^{-1} = QAQ^{-1} \in \operatorname{O}(2)$이므로 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (6)의 식에 의해 $\psi G \psi^{-1} \subseteq \operatorname{E}(2)$이고, $L_{\psi G \psi^{-1}} = cQL_G = \mathbb{Z}(cQa)$이다. $cQa \ne 0$이므로 (1)에 의해 $\psi G \psi^{-1}$은 띠무늬군이다.

기준 자리로 옮기려면 $cQa = e_1$이면 된다. $c = 1/\lVert a \rVert$, $u = ca$라 하고 $u = (u_1, u_2)$로 적자. $u_1^2 + u_2^2 = 1$이므로 $Q = \begin{pmatrix} u_1 & u_2 \\ -u_2 & u_1 \end{pmatrix}$은 직교행렬이고 $Qu = (1, 0) = e_1$이다. 따라서 $cQa = Qu = e_1$이다.

**3의 증명.** $a = e_1$, $a' = e_2$로 (가)를 쓰면 $P_G$의 원소는 대각성분이 $\pm 1$인 대각행렬, 곧 $I$, $-I$, $M$, $-M$ 가운데 하나이다. $-I$, $M$, $-M$ 가운데 서로 다른 둘의 곱은 나머지 하나이므로, $P_G$가 이 셋 가운데 둘을 가지면 셋을 모두 갖는다. $I \in P_G$이므로 $P_G$는 적은 다섯 가운데 하나이다.

**4의 증명.** 준비의 $a'$을 쓰고 $\eta(x) = \langle x, a' \rangle$이라 하자. $a$와 나란한 직선, 곧 $\{p + ta : t \in \mathbb{R}\}$ 꼴의 직선은 실수 $h$마다 하나인 $W_h = \{x : \eta(x) = h\}$이다. $g = (A, b) \in G$이고 (가)의 부호가 $\varepsilon$, $\delta$이면 $a' = \delta Aa'$이므로
$$
\begin{aligned}
\eta(g(x)) &= \langle Ax, \delta Aa' \rangle + \eta(b) \\
&= \delta\eta(x) + \eta(b)
\end{aligned}
$$
이고, $g(W_h) = W_{\delta h + \eta(b)}$이다.

$\delta = 1$이면 $\eta(b) = 0$이다. 실제로 $A^2 = I$이므로 $g^2 = (I, b + Ab)$이고([[euclidean-group|유클리드 군]]의 (7)) $b + Ab \in \mathbb{Z}a$이다. 따라서 $0 = \eta(b + Ab) = 2\eta(b)$이다. 곧 $\delta = 1$인 원소는 모든 $W_h$를 보존한다.

$g = (A, b)$, $g' = (A', b')$이 모두 $\delta = -1$인 원소이면 $gg' = (AA', Ab' + b)$는 $\delta = 1$인 원소이므로 $0 = \eta(Ab' + b) = -\eta(b') + \eta(b)$이다. 따라서 $\delta = -1$인 모든 원소에서 $\eta(b)$는 같은 수 $\beta$이다. 이 원소들이 $W_h$를 보존하는 것은 정확히 $h = -h + \beta$, 곧 $h = \beta/2$일 때이다.

$\delta = -1$인 원소가 없으면 모든 $W_h$가, 있으면 $W_h$ 가운데 $W_{\beta/2}$만 (i)의 조건을 만족한다. 한편 $W = \{x : \langle x, u \rangle = d\}$($u \ne 0$)가 (i)의 조건을 만족하는 직선이라 하자. $x \in W$이면 $(I, a) \in G$이므로 $x + a \in W$이고 $\langle a, u \rangle = 0$이다. 따라서 $u$는 $a'$의 실수배이고 $W$는 $W_h$ 꼴이다. 이것으로 (i)이 증명되었다.

(ii)를 보자. $R$은 $a$를 고정하는 반사행렬이므로 $Ra' = -a'$이다((가)의 논증을 $R$에 쓰면 $Ra' = \pm a'$이고, $R \ne I$이다). (가)에서 $\delta = 1$인 직교행렬은 $I$와 $-R$이다. 따라서 $\delta = -1$인 원소가 없는 것은 정확히 $P_G \subseteq \{I, -R\}$일 때이다.

**5의 증명.** 띠무늬군이면 (4)의 (i)에 의해 그런 직선이 있다. 거꾸로 $G$가 이산이고 무한군이며 $W = \{x : \langle x, u \rangle = d\}$($u \ne 0$)를 모든 원소가 보존한다고 하자. $b \in L_G$이고 $x \in W$이면 $x + b \in W$이므로 $\langle b, u \rangle = 0$이다. $u$에 수직인 벡터 전체는 한 벡터의 실수배 전체이므로 $L_G$에는 [[linear-independence|일차독립]]인 두 벡터가 없고, 평행이동 계수는 $2$가 아니다([[plane-discrete-groups-by-rank|평면의 이산군과 평행이동 계수]]의 (4)). $G$는 무한군이므로 계수는 $0$도 아니다(같은 항목의 (2)). 계수는 $0$, $1$, $2$ 가운데 하나이므로 $1$이다.
:::

## 예시와 반례

:::example[마주 보는 두 거울]
두 직선 $x_1 = 0$과 $x_1 = 1$에 대한 반사는 $(-M, 0)$과 $(-M, 2e_1)$입니다. 두 반사를 이으면 $(-M, 2e_1)(-M, 0) = (I, 2e_1)$, 곧 거울 사이 거리의 두 배만큼 미는 평행이동입니다. 두 반사가 생성하는 군은
$$
\begin{aligned}
G = &\{(I, 2ke_1) : k \in \mathbb{Z}\} \\
&\cup \{(-M, 2ke_1) : k \in \mathbb{Z}\}
\end{aligned}
$$
입니다. $L_G = \mathbb{Z}(2e_1)$이므로 (1)에 의해 띠무늬군이고, $\psi(x) = \tfrac{1}{2}x$로 기준 자리에 옮겨집니다. $R = M$이고 $P_G = \{I, -M\} = \{I, -R\}$이므로 모든 수평선이 보존됩니다.
:::

:::example[기울어진 띠]
$p = (1, 2)$와 $q = (4, 6)$을 중심으로 하는 두 180도 회전은 $(-I, 2p)$와 $(-I, 2q)$입니다. $(-I, 2q)(-I, 2p) = (I, 2(q - p))$이므로 둘이 생성하는 군에서 $a = 2(q - p) = (6, 8)$, $L_G = \mathbb{Z}a$, $P_G = \{I, -I\}$입니다. $\lVert a \rVert = 10$이고 (2)의 증명에서 $u = (\tfrac{3}{5}, \tfrac{4}{5})$이므로
$$
\begin{aligned}
c &= \frac{1}{10}, \\
Q &= \frac{1}{5}\begin{pmatrix} 3 & 4 \\ -4 & 3 \end{pmatrix}
\end{aligned}
$$
로 기준 자리에 옮길 수 있습니다. $-I \in P_G$이므로 보존되는 직선은 하나뿐이고, 두 중심을 지나는 직선입니다.
:::

:::counterexample[직선을 보존하지만 띠무늬군이 아닌 군]
(5)의 두 가정은 하나씩 빼면 안 됩니다. $\{(I, 0), (M, 0)\}$은 이산이고 첫째 축을 보존하지만 유한군이라 평행이동 계수가 $0$입니다. $\{(I, te_1) : t \in \mathbb{R}\}$은 무한군이고 첫째 축을 보존하지만 이산이 아닙니다. 이 군에서 $L_G = \mathbb{R}e_1$은 한 벡터의 정수배 전체가 아닙니다.
:::

## 확인 질문

:::check[띠무늬군의 무한한 부분군은 언제나 띠무늬군인가?]
그렇습니다. 부분군은 이산이고([[discrete-group-of-isometries-of-rn|강체 운동의 이산군]]의 (3)), 큰 군이 보존하는 직선을 부분군도 보존합니다. 무한군이라고 했으므로 (5)에 의해 띠무늬군입니다. 다만 평행이동의 간격은 더 넓어질 수 있습니다.
:::

:::check[띠무늬군이 서로 만나는 두 직선을 함께 보존할 수 있는가?]
없습니다. (4)의 (i)에 의해 보존되는 직선은 모두 $a$와 나란하므로 서로 다른 두 직선은 만나지 않습니다.
:::
