---
title: 단위행렬의 경로 성분과 지수의 곱
title_en: The Identity Component and Products of Exponentials
aliases: [항등원 성분, 단위 성분, 지수의 곱, 연결 행렬군의 생성, identity component, product of exponentials]
kind: theorem
field: lie-groups
msc: ["22E15", "22A05"]
level: undergrad
summary: 닫힌 행렬군에서 단위행렬의 경로 성분은 리 대수의 원소의 지수 유한 개의 곱 전체이고, 열려 있고 닫혀 있는 정규부분군이다. 연결인 닫힌 행렬군은 경로연결이고 그 리 대수로 정해진다.
proof: full
requires: [closed-matrix-group, lie-algebra-of-a-matrix-group, matrix-exponential, path-component, connected-component, left-coset, normal-subgroup, lagrange-theorem, complex-matrix-exponential-laws, closed-subgroup-theorem, neighborhood-generates-connected-matrix-group, matrix-space-metric, continuous-path, path-connected-space, clopen-sets-and-components, partition, compact-space]
sources:
  - ref: hall-groups-and-representations
    loc: "Chapter 2 Matrix Lie Groups, 4절 Connectedness, Definition 2.5 다음의 설명, Proposition 2.6과 증명 (p.16); Chapter 3 Lie Algebras and the Exponential Mapping, 5절 The Lie Algebra of a Matrix Lie Group, 5.5소절 (p.38); 6절 Properties of the Lie Algebra, Proposition 3.14 (p.40); 7절 The Exponential Mapping, Corollary 3.26과 증명 (p.45–46); 10절 Exercises, Exercise 15 (p.52)"
    checked: original
    note: "출처 Proposition 2.6 은 단위행렬 성분이 부분군임을 경로를 곱해 보인다. 정규라는 말은 그 명제에 없다. Proposition 3.14 는 exp(X) 가 단위행렬 성분에 든다는 것이고, Corollary 3.26 은 연결인 G 의 원소가 지수의 유한 곱이라는 것이다. 이 항목은 연결을 가정하지 않고 지수의 곱 전체가 경로 성분과 같음을 보인다. Definition 2.5 다음의 설명은 행렬 리 군에서는 연결과 경로연결이 같다고 적는다((5)의 (가)와 (나)). 예시 '직교군의 두 조각' 은 5.5소절의 첫 문장이 말하는 O(n) 의 단위행렬 성분을, 반례 '지수 하나로는 모자라는 연결인 군' 은 Exercise 15 가 다루는 SL(2; ℝ) 을 쓴다."
  - ref: gorodnik-lie-groups
    loc: "3절 Finite-dimensional representations, Lemma 3.3 (p.18), Lemma 3.7 의 증명의 마지막 문장 (p.20)"
    checked: original
    note: "출처는 연결인 리 군이 공집합이 아닌 모든 열린 부분집합으로 생성된다고 진술한다. p.20 은 이것에서 exp(L(G)) 가 연결인 G 를 생성한다고 말한다. (5)의 (가)이면 (다)라는 것과 같다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "1.2절 Lie subgroups and Lie homomorphisms, Proposition 1.22와 증명, Theorem 1.23 (p.10–11)"
    checked: original
    note: "Proposition 1.22 는 단위원을 포함하는 연결 성분 G⁰ 이 정규인 리 부분군이고 모든 성분이 gG⁰ 꼴이며, 단위원의 열린 근방이 G⁰ 을 생성한다는 것이다. (2)와 (3)에 해당한다. Theorem 1.23 은 부분 리 대수마다 그것을 리 대수로 갖는 연결인 리 부분군이 하나 있다는 것이고, (6)은 그 유일성 부분을 닫힌 행렬군에서 말한 것이다."
  - ref: etingof-lie-groups
    loc: "2.4절 The connected component of 1, Proposition 2.6과 그 앞의 문장 (p.20); 3.4절 Generation of connected Lie groups by a neighborhood of the identity, Proposition 3.15 (i) (p.25)"
    checked: original
    note: "단위원의 연결 성분이 정규부분군이고 g 의 성분이 gG° 이며 G/G° 가 이산이고 셀 수 있다는 것이다. 정규라는 것을 출처는 경로를 켤레하여, 이 항목은 지수를 켤레하여 보인다. Proposition 3.15 의 (i)은 연결인 리 군이 단위원의 아무 근방으로나 생성된다는 것이다((5)의 (가)이면 (다))."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이며, $G$는 $F$ 위의 $n \times n$ [[closed-matrix-group|닫힌 행렬군]]이고 $M_{n \times n}(F)$의 부분공간 위상을 준다. $\operatorname{Lie}(G)$는 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]], $\exp$는 [[matrix-exponential|행렬 지수]], 경로 성분은 [[path-component|경로 성분]], 연결 성분은 [[connected-component|연결 성분]], 왼쪽 잉여류는 [[left-coset|잉여류]]의 것이다. $G$에서 $I_n$을 포함하는 경로 성분을 $G_0$으로 쓴다.

1. (지수의 곱) $A \in G$가 $G_0$의 원소인 것은 정확히, 자연수 $k$와 $X_1, \dots, X_k \in \operatorname{Lie}(G)$가 있어
   $$
   A = \exp(X_1) \cdots \exp(X_k)
   $$
   일 때이다.
2. (정규부분군) $G_0$은 $G$의 [[normal-subgroup|정규부분군]]이고, $G$에서 열린집합이면서 닫힌집합이다. $G_0$은 $G$에서 $I_n$을 포함하는 연결 성분과 같다.
3. (성분과 잉여류) $B \in G$를 포함하는 $G$의 경로 성분과 연결 성분은 모두 왼쪽 잉여류 $BG_0$이다.
4. (단위행렬 성분의 리 대수) $G_0$은 경로연결인 닫힌 행렬군이고 $\operatorname{Lie}(G_0) = \operatorname{Lie}(G)$이다.
5. (연결) 다음 셋은 서로 같은 말이다.
   - (가) $G$는 연결이다.
   - (나) $G$는 경로연결이다.
   - (다) $G$의 모든 원소는 $\operatorname{Lie}(G)$의 원소의 지수 유한 개의 곱이다.
6. (연결인 군은 리 대수로 정해진다) $H$도 $F$ 위의 $n \times n$ 닫힌 행렬군이고 $H$가 연결이라 하자. $H \subseteq G$인 것은 정확히 $\operatorname{Lie}(H) \subseteq \operatorname{Lie}(G)$일 때이다. 따라서 $G$와 $H$가 모두 연결이고 $\operatorname{Lie}(G) = \operatorname{Lie}(H)$이면 $G = H$이다.
7. (콤팩트한 군) $G$가 콤팩트하면 $G_0$의 왼쪽 잉여류는 유한 개이다. 곧 지표 $[G : G_0]$이 유한하다([[lagrange-theorem|라그랑주 정리]]의 지표).
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$, let $n$ be a natural number and let $G$ be an $n \times n$ closed matrix group over $F$ with the subspace topology. Write $G_0$ for the path component of $G$ containing $I_n$.

1. (Products of exponentials) An element $A \in G$ belongs to $G_0$ if and only if there are a natural number $k$ and $X_1, \dots, X_k \in \operatorname{Lie}(G)$ with
   $$
   A = \exp(X_1) \cdots \exp(X_k).
   $$
2. (A normal subgroup) $G_0$ is a normal subgroup of $G$ and is both open and closed in $G$. It equals the connected component of $G$ containing $I_n$.
3. (Components and cosets) For $B \in G$, the path component and the connected component of $G$ containing $B$ are both the left coset $BG_0$.
4. (Its Lie algebra) $G_0$ is a path-connected closed matrix group and $\operatorname{Lie}(G_0) = \operatorname{Lie}(G)$.
5. (Connectedness) The following three are equivalent.
   - (a) $G$ is connected.
   - (b) $G$ is path-connected.
   - (c) Every element of $G$ is a product of finitely many exponentials of elements of $\operatorname{Lie}(G)$.
6. (A connected group is determined by its Lie algebra) Let $H$ be another $n \times n$ closed matrix group over $F$ and suppose that $H$ is connected. Then $H \subseteq G$ if and only if $\operatorname{Lie}(H) \subseteq \operatorname{Lie}(G)$. Hence if $G$ and $H$ are both connected and $\operatorname{Lie}(G) = \operatorname{Lie}(H)$, then $G = H$.
7. (Compact groups) If $G$ is compact then $G_0$ has only finitely many left cosets; that is, the index $[G : G_0]$ is finite.
:::

## 직관

섬 여러 개로 이루어진 나라에서 자동차로 다닌다고 합시다. 자동차로 갈 수 있는 곳은 출발한 섬 안뿐입니다. 자동차의 움직임 하나하나가 "정해진 방향으로 정해진 시간 동안 가기", 곧 $\exp(X)$ 하나를 곱하는 것이면, (1)은 이런 움직임을 유한 번 이어 붙여 출발한 섬의 모든 곳에 갈 수 있다는 말입니다. 움직임 한 번으로 갈 수 있다는 말은 아닙니다.

다른 섬은 어떻게 생겼을까요? 군에서는 모든 섬이 첫 섬과 똑같이 생겼습니다. $B$를 왼쪽에 곱하면 단위행렬이 있는 섬이 $B$가 있는 섬으로 통째로 옮겨지기 때문입니다. (3)이 이 말이고, 크기가 같은 섬이 끝없이 많으면 좁은 바다에 다 들어갈 수 없습니다. $G$가 콤팩트하면 섬의 수가 유한하다는 (7)이 이 말입니다.

(6)은 리 대수가 첫 섬을 완전히 정한다는 것입니다. 다른 섬이 있는지는 리 대수만 보고 알 수 없습니다. $\operatorname{O}(n)$과 $\operatorname{SO}(n)$의 리 대수가 같은 것이 그 예입니다.

## 증명

:::idea
지수의 유한 곱 전체를 $H_0$이라 하면 $H_0$은 부분군이고, 닫힌 부분군 정리에 의해 단위행렬의 근방을 품으므로 열려 있고 닫혀 있다. 따라서 성분들은 $H_0$에 들어간다. 거꾸로 $\exp(tX_1) \cdots \exp(tX_k)$가 단위행렬에서 곱까지 가는 연속 경로이므로 $H_0$은 경로 성분에 들어간다.
:::

:::hint
$\exp(X_1) \cdots \exp(X_k)$의 역행렬과, 이것을 $B \in G$로 켤레한 것은 각각 어떤 지수들의 곱인가?
:::

:::proof
**(1)의 증명.** (1)의 꼴의 곱 전체의 집합을 $H_0$이라 하자. $\operatorname{Lie}(G)$의 원소의 지수는 $G$에 속하므로 $H_0 \subseteq G$이다. $I_n = \exp(O) \in H_0$이고, 두 곱을 이어 붙인 것은 다시 이런 곱이며, $\exp(X)^{-1} = \exp(-X)$이므로([[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (2))
$$
\begin{aligned}
&\bigl(\exp(X_1) \cdots \exp(X_k)\bigr)^{-1} \\
&\quad = \exp(-X_k) \cdots \exp(-X_1)
\end{aligned}
$$
도 $H_0$의 원소이다. 따라서 $H_0$은 $G$의 부분군이다. [[closed-subgroup-theorem|닫힌 부분군 정리]]의 (4)에 의해 $\varepsilon > 0$이 있어 $\lVert A - I_n \rVert_F < \varepsilon$인 모든 $A \in G$가 $H_0$에 속한다. 그러므로 [[neighborhood-generates-connected-matrix-group|연결 행렬군은 단위행렬의 근방으로 생성된다]]의 (1)에 의해 $H_0$은 $G$에서 열린집합이면서 닫힌집합이고, (4)에 의해 $I_n$을 포함하는 $G$의 연결 성분 $C$와 경로 성분 $G_0$은 $H_0$에 포함된다.

거꾸로 $A = \exp(X_1) \cdots \exp(X_k) \in H_0$이라 하자. $t \in [0, 1]$에서의 값이 $\exp(tX_1) \cdots \exp(tX_k)$인 함수는 값이 모두 $G$에 속하고, 행렬 지수와 행렬의 곱이 연속이므로([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)) $I_n$에서 $A$로 가는 $G$의 [[continuous-path|연속 경로]]이다. 따라서 $A \in G_0$이다. 이로써 $H_0 = G_0$이다.

**(2)의 증명.** (1)의 증명에서 $G_0 = H_0$은 $G$의 부분군이고 열린집합이면서 닫힌집합이며 $C \subseteq G_0$이다. 경로 성분은 연결 성분에 포함되므로([[path-component|경로 성분]]의 (9)) $G_0 \subseteq C$이고 $C = G_0$이다. $B \in G$이면
$$
\begin{aligned}
&B\exp(X_1) \cdots \exp(X_k)B^{-1} \\
&\quad = \exp(BX_1B^{-1}) \\
&\qquad \cdots \exp(BX_kB^{-1})
\end{aligned}
$$
이고([[matrix-exponential|행렬 지수]]의 (7)), 행렬군의 리 대수의 (2)에 의해 $BX_jB^{-1} \in \operatorname{Lie}(G)$이므로 이것은 $G_0$의 원소이다. 따라서 $G_0$은 정규부분군이다.

**(3)의 증명.** $A$에서의 값이 $BA$인 함수 $G \to G$는 위상동형사상이고(닫힌 행렬군의 (5)의 (ii)) $I_n$을 $B$로 보낸다. 경로 성분의 (10)에 의해 이 함수는 $G_0$을 $B$를 포함하는 경로 성분으로 옮기고, 그 상은 $BG_0$이다. $BG_0$은 경로연결이므로 연결이고([[path-connected-space|경로연결 공간]]의 (3)), $G_0$을 옮긴 것이므로 $G$에서 열린집합이면서 닫힌집합이다. [[clopen-sets-and-components|열려 있고 닫혀 있는 집합과 연결 성분]]의 (1)에 의해 $B$를 포함하는 연결 성분은 $BG_0$에 포함되고, 연결 성분의 (1)에 의해 $BG_0$은 그 연결 성분에 포함된다.

**(4)의 증명.** $G_0$은 $G$의 부분군이고 $G$에서 닫힌집합이므로 닫힌 행렬군이다(닫힌 행렬군의 (3)의 (ii)). 경로 성분의 (4)에 의해 경로연결이다. 행렬군의 리 대수의 (5)의 (i)에 의해 $\operatorname{Lie}(G_0) \subseteq \operatorname{Lie}(G)$이다. $X \in \operatorname{Lie}(G)$이면 모든 실수 $t$에서 $tX \in \operatorname{Lie}(G)$이므로 (1)에 의해 $\exp(tX) \in G_0$이고, $X \in \operatorname{Lie}(G_0)$이다.

**(5)의 증명.** (나)이면 경로연결 공간의 (3)에 의해 (가)이다. (가)이면 $I_n$을 포함하는 연결 성분이 $G$이므로(연결 성분의 (7), (4)) (2)에 의해 $G_0 = G$이고, (1)에 의해 (다)이다. (다)이면 (1)에 의해 $G = G_0$이고, (4)에 의해 (나)이다.

**(6)의 증명.** $H \subseteq G$이면 행렬군의 리 대수의 (5)의 (i)에 의해 $\operatorname{Lie}(H) \subseteq \operatorname{Lie}(G)$이다. 거꾸로 $\operatorname{Lie}(H) \subseteq \operatorname{Lie}(G)$이면, (5)에 의해 $H$의 원소는 $\operatorname{Lie}(H)$의 원소의 지수 유한 개의 곱이고, 그 지수는 모두 $G$에 속하므로 $H \subseteq G$이다.

**(7)의 증명.** 왼쪽 잉여류 전체의 집합 $G/G_0$은 $G$의 [[partition|분할]]이고(잉여류의 (4)), (3)에 의해 그 원소는 모두 $G$의 열린집합이다. 따라서 $G/G_0$은 $G$의 열린 덮개이고, $G$가 콤팩트하므로 유한 부분덮개 $\mathcal{F} \subseteq G/G_0$이 있다([[compact-space|열린 덮개와 콤팩트 공간]]). $B \in G$이면 $B \in D$인 $D \in \mathcal{F}$가 있고, $BG_0$과 $D$는 만나는 두 잉여류이므로 같다. 그러므로 $\mathcal{F} = G/G_0$이고 $G/G_0$은 유한집합이다.
:::

## 예시와 반례

:::example[직교군의 두 조각]
$G = \operatorname{O}(n)$이면 $G_0 = \operatorname{SO}(n)$입니다. $\operatorname{SO}(n)$은 연결이고 $\operatorname{Lie}(\operatorname{SO}(n)) = \operatorname{Lie}(\operatorname{O}(n))$이므로 (4)와 (6)에서 나옵니다. $[G : G_0] = 2$이고, 다른 잉여류는 행렬식이 $-1$인 직교행렬 전체입니다.
:::

:::example[조각이 끝없이 많은 군]
$G = \{\exp(k)Q : k \in \mathbb{Z}, Q \in \operatorname{SO}(2)\}$은 $GL_2(\mathbb{R})$의 닫힌 부분군입니다. $G$의 원소 $A$는 $\sqrt{\det A}$로 $\exp(k)$가 정해지고, $G_0 = \operatorname{SO}(2)$이며 잉여류 $\exp(k)\operatorname{SO}(2)$는 정수 $k$마다 하나씩 있습니다. $G$는 유계가 아니어서 콤팩트하지 않으므로 (7)과 어긋나지 않습니다.
:::

:::counterexample[지수 하나로는 모자라는 연결인 군]
(5)의 (다)에서 "유한 개의 곱"을 "하나"로 바꿀 수 없습니다. $SL_2(\mathbb{R})$는 연결이지만 $A = \begin{pmatrix} -2 & 0 \\ 0 & -\frac{1}{2} \end{pmatrix}$은 지수 하나로 쓸 수 없습니다. $A = \exp(X)$이면 $B = \exp(\frac{1}{2}X)$는 $B^2 = A$인 실행렬입니다. $B$는 $A$와 교환하고 $A$의 두 대각성분이 다르므로 $B$는 대각행렬인데, 실수의 제곱이 $-2$일 수는 없습니다. 지수 둘의 곱으로는 쓸 수 있습니다. $A = (-I_2)\begin{pmatrix} 2 & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$이고, 두 행렬은 각각 $\begin{pmatrix} 0 & -\pi \\ \pi & 0 \end{pmatrix}$과 대각성분이 $\ln 2$, $-\ln 2$인 대각행렬의 지수입니다.
:::

:::counterexample[리 대수가 같지만 다른 두 군]
(6)에서 연결이라는 가정을 빼면 결론이 깨집니다. $\{I_2\}$와 $\{I_2, -I_2\}$는 리 대수가 모두 $\{O\}$이지만 서로 다릅니다. $\{I_2, -I_2\}$는 연결이 아닙니다.
:::

## 확인 질문

:::check[$G$가 이산이면 $G_0$은 무엇인가?]
$\{I_n\}$입니다. 이산이면 $\operatorname{Lie}(G) = \{O\}$이므로 (1)의 곱은 모두 $\exp(O) \cdots \exp(O) = I_n$입니다. 거꾸로 $G_0 = \{I_n\}$이면 (4)에 의해 $\operatorname{Lie}(G) = \operatorname{Lie}(\{I_n\}) = \{O\}$이므로 $G$는 이산입니다.
:::

:::check[(1)에서 $X_1, \dots, X_k$의 노름이 모두 $\frac{1}{100}$보다 작도록 잡을 수 있는가?]
잡을 수 있습니다. 자연수 $m$에 대하여 $\exp(X_j)$는 $\exp(\frac{1}{m}X_j)$의 $m$제곱이므로, $m$을 크게 잡고 곱하는 개수를 늘리면 됩니다.
:::
